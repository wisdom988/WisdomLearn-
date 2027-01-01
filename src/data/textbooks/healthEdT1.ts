import type { ExtraSubjectTopic } from '../../types';

export const HEALTH_ED_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-health-ed-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'First Term',
    order: 1,
    title: 'Personal, School & Community Health',
    summary: 'Three Interlocking Arenas of Health Education (Personal Hygiene Habits, Healthy School Health Services & Environment, Community Primary Healthcare & Sanitation) Supporting Lifelong Wellness.',
    readMinutes: 16,
    notes: [],
    introduction:
      'True wellness never locks itself inside ONE bathroom mirror! Even if you scrub spotless nails and brush twice daily (**Personal Health**), an unventilated classroom swarming with mosquitoes (**School Health**) or blocked neighbourhood drainage leaking sewage into town wells (**Community Health**) pulls every student straight back into sickness! Discover how all three health circles interlock to protect Nigeria’s citizens.',
    definitions: [
      { term: 'Personal Health', meaning: 'Daily self-care routines practiced consistently by an individual—bathing, oral brushing, balanced nutrition, adequate sleep, clean attire, and calm emotional hygiene.' },
      { term: 'School Health Programme', meaning: 'Coordinated school environment promoting student safety and learning via three pillars: **School Health Services (sickbay/immunization checks)**, **Healthful School Environment (safe water/toilets/lighting)**, and **Health Instruction**!' },
      { term: 'Community Health', meaning: 'Organized civic/public-health efforts preventing mass outbreaks and lengthening lifespans through refuse collection, vaccination campaigns, vector drainage, and primary clinics.' },
      { term: 'Herd / Collective Protection', meaning: 'Safety umbrella created when entire neighbourhoods sanitize drains and vaccinate children together—halting infectious chains before they reach vulnerable newborns.' },
      { term: 'Preventive vs Curative Health', meaning: 'Preventive = stopping illness BEFORE pain starts (clean water, vaccines, sleep); Curative = diagnosing and treating patients already fallen ill at hospitals.' },
    ],
    formulas: [
      { label: 'Three Pillars of School Health Education', expression: 'Healthful Environment (Clean VIP Toilets/Light)  +  School Health Services (Sickbay/Screening)  +  Health Instruction', notes: 'Removing clean handwashing taps from school toilets breaks all classroom health teaching immediately!' },
      { label: 'Community Health Triad', expression: 'Personal Responsibility  +  Civic Sanitation Infrastructure  +  Accessible Primary Healthcare Clinics (PHCs)', notes: 'Prevention costs Naira; Emergency ICU curative care costs fortunes!' },
    ],
    sections: [
      {
        heading: 'How Personal, School & Community Health Depend on Each Other',
        paragraphs: [
          'Picture three concentric shields wrapping around every Nigerian student: **1. Personal Health** is the innermost shield—trimmed fingernails, washed hands before lunch, daily showers, and regular teeth brushing stop germs straight on your own skin! Yet no individual lives in an airtight glass jar: once students walk onto campus, **2. School Health** takes over! Bright glare-free windows, screened ventilated classrooms, clean potable water stations, spotless gender-separated toilets with soap, first-aid sickbays, and routine eye/ear screening catch early learning barriers cleanly.',
          '**3. Community Health** wraps outermost around homes and schools alike: monthly environmental sanitation days, covered municipal dumpsters, clean borehole siting well away from septic soakaways, market food inspection by Environmental Health Officers, and immunization drives protect every street simultaneously!',
        ],
      },
      {
        heading: 'Key Services & Civic Roles Sustaining Community Wellness',
        paragraphs: [
          'In Nigeria, **Primary Health Care (PHC)** centres sit closest to families—delivering clean maternal antenatal monitoring, Oral Rehydration Therapy (ORT) corners, malaria rapid tests, and nutrition education long before crowded tertiary teaching hospitals get overwhelmed! Meanwhile, every citizen holds an active duty inside Community Health: refusing to dump nylon sachets into stormwater gutters, sorting household refuse cleanly into lidded bins, reporting burst municipal water pipes quickly, and participating respectfully in civic cleanups.',
        ],
      },
    ],
    typesList: [
      { name: 'Personal Health Habits', description: 'Bathing, handwashing, grooming, rest, posture, mental relaxation, regular checkups.', example: '20-second soap handwashing after toilet use and before eating.' },
      { name: 'School Health Components', description: 'Healthful physical campus, School Health Services (screening/first aid), and Academic Health Instruction.', example: 'School vision chart checks spotting short-sighted students early!' },
      { name: 'Community Sanitation Measures', description: 'Safe waste disposal, pest/vector control, pure public water, food handler inspection, public health campaigns.', example: 'Enforcing covered meat stalls and clean abattoir waste drainage.' },
    ],
    characteristics: [
      'Prevention consistently yields vastly higher human and financial savings than late emergency treatment.',
      'School health services monitor physical growth, vision, hearing, dental decay, and emotional bullying early.',
      'Community health requires BOTH government infrastructure AND daily citizen compliance.',
      'Personal, school, and community spheres fail immediately whenever one breaks (e.g., dirty campus toilets defeat clean home handwashing!).',
    ],
    advantages: [
      'Drops seasonal typhoid, malaria, ringworm, and cholera absenteeism in schools sharply.',
      'Early school vision/hearing screening prevents bright children from failing exams merely because blurred blackboards went unnoticed.',
      'Clean community sanitation boosts tourism pride, worker productivity, and infant life expectancy.',
    ],
    disadvantages: [
      'Overcrowded classrooms lacking clean running water undermine personal hygiene lessons swiftly.',
      'Ignoring broken street sewage gutters near open food stalls sparks recurring community outbreaks.',
      'Relying purely on expensive hospitals while neglecting preventive sanitation drains household & state budgets.',
    ],
    table: {
      title: 'Three Interlocking Spheres of Public & Personal Wellness',
      headers: ['Sphere', 'Responsible Actor', 'Core Action Examples', 'Impact If Neglected'],
      rows: [
        ['Personal Health', 'Individual / Family', 'Bathing, oral care, handwash, clean nails, balanced sleep', 'Skin infections, tooth cavities, parasitic worms'],
        ['School Health', 'Principals, Teachers, School Nurse', 'Clean toilets + soap, safe water, airy seats, eye checks, sickbay', 'Outbreaks of pink-eye/ringworm, poor grades from squint strain'],
        ['Community Health', 'LGAs, Citizens, Health Officers', 'Drainage clearing, refuse haulage, vaccines, food market inspection', 'Cholera, typhoid, Lassa fever & flooded malaria swamps'],
      ],
    },
    diagram: {
      title: 'Concentric Shields of Holistic Health',
      ascii:
        '   ┌────────────────── COMMUNITY HEALTH (Sanitation, Vaccines, PHCs) ──────────────────┐\n' +
        '   │  ┌────────────────── SCHOOL HEALTH (Safe Campus, Sickbay, Screening) ─────────────┐ │\n' +
        '   │  │  ┌──────────── PERSONAL HEALTH (Hygiene, Rest, Balanced Diet) ──────────────┐  │ │\n' +
        '   │  │  │               THRIVING, ALERT, DISEASE-FREE STUDENT!                     │  │ │\n' +
        '   │  │  └──────────────────────────────────────────────────────────────────────────┘  │ │\n' +
        '   │  └────────────────────────────────────────────────────────────────────────────────┘ │\n' +
        '   └─────────────────────────────────────────────────────────────────────────────────────┘',
      description: 'Every outer ring shields the student; individual habits reinforce community cleanliness.',
    },
    workedExamples: [
      {
        problem: 'A boarding school suffers sudden recurring diarrhoea outbreaks every rainy month despite teaching Personal Handwashing in Health classes. Applying the 3 School Health pillars, diagnose TWO structural campus failures likely fueling the problem.',
        steps: [
          '1. Healthful School Environment gap: Pit/flush toilets may lack clean soap & flowing handwashing water nearby, OR poorly sited soakaway pits may seep rainwater into the school’s drinking well!',
          '2. School Health Services gap: Kitchen food handlers may lack routine typhoid carrier screening or clean covered waste bins.',
        ],
        answer: 'Instruction without Environment & Services fails—audit campus water-sanitation separation, provide soap at toilets, and enforce clean kitchen screening.',
      },
      {
        problem: 'Explain why "Prevention is cheaper than Cure" economically using Malaria control as a clear Nigerian household example.',
        steps: [
          '1. Preventive cost: One treated LLIN mosquito bed net + window screen + weekly gutter clearing costs small upfront outlay and lasts years for multiple sleepers.',
          '2. Curative failure cost: Repeated severe malaria brings high diagnostic lab fees, antimalarial drugs/IV drips, missed school/work wages, and chronic anaemia!',
        ],
        answer: 'Preventive nets and drainage cost a fraction of repeated hospital drips, lost exam/work days, and risky complications.',
      },
    ],
    keyPoints: [
      'Health spans three inseparable circles: Personal Health (individual habits), School Health (safe campus & screening), and Community Health (sanitation & PHCs).',
      'School Health integrates three pillars: Healthful School Environment, School Health Services, and Health Instruction.',
      'Preventive measures (vaccines, handwashing, drainage, nets) protect health vastly more cheaply and safely than late emergency treatment.',
      'Primary Health Care (PHC) centres anchor accessible grassroots community health services.',
      'Every citizen contributes directly to Community Health by avoiding gutter littering and keeping surroundings vector-free.',
    ],
    topicSummary:
      'Personal self-care, supportive school health infrastructure, and active community sanitation unite into a seamless preventive shield protecting public wellbeing.',
    practiceQuestions: [
      { question: 'Name the three interconnected components of an effective School Health Programme.', answer: 'Healthful School Environment, School Health Services, and Health Instruction.', explanation: 'Balanced campus wellness.' },
      { question: 'Differentiate between Personal Health and Community Health with one example each.', answer: 'Personal Health covers individual daily habits (e.g., brushing teeth twice daily); Community Health addresses collective population wellness (e.g., municipal drainage sanitation & vaccination drives).', explanation: 'Individual vs civic scale.' },
      { question: 'State three preventive tasks performed by a Primary Health Care (PHC) clinic in Nigerian communities.', answer: 'Childhood immunization drives, maternal antenatal clinics, and Oral Rehydration Therapy / malaria rapid screening & health education.', explanation: 'First point of care.' },
      { question: 'Give two ways high school students strengthen their own School Environment daily.', answer: 'Never litter wrappers or sachet water plastics outdoors, flush/leave toilets spotless with soap handwashing, and report broken window nets promptly.', explanation: 'Shared campus stewardship.' },
      { question: 'Why is early school vision and hearing screening vital for academic success?', answer: 'Detects silent mild near-sightedness or ear wax/infections early before frustrated children mistakenly get labelled "slow learners".', explanation: 'Removes hidden sensory barriers.' },
      { question: 'Explain the proverb "Prevention is better than cure" using one waterborne illness example.', answer: 'Boiling unsafe water & washing hands with soap costs pennies compared to severe dehydration, antibiotics, and lost weeks fighting Cholera or Typhoid.', explanation: 'Economic & life-saving edge.' },
    ],
  },
  {
    id: 'sss-health-ed-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'First Term',
    order: 2,
    title: 'Meaning, Dimensions & Determinants',
    summary: 'WHO Holistic Definition of Health, Five Interconnected Health Dimensions (Physical, Mental, Emotional, Social, Spiritual), Illness-Wellness Continuum & Core Health Determinants (Heredity, Environment, Lifestyle, Healthcare).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Ask ten strangers *"Are you healthy?"* and nine quickly reply *"Yes—I don’t have fever today!"* Yet back in 1948, the **World Health Organization (WHO)** declared that merely missing a fever or cough does NOT equal true health! Real holistic health spans **Physical strength, sharp Mental clarity, balanced Emotional resilience, warm Social ties, and guiding Spiritual purpose**—shaped every day by your genes, surroundings, clinics, and personal daily choices.',
    definitions: [
      { term: 'WHO Definition of Health', meaning: '"A state of complete physical, mental, and social well-being, and NOT merely the absence of disease or infirmity" (World Health Organization, 1948).' },
      { term: 'Physical vs Mental & Emotional Dimensions', meaning: 'Physical = strong efficient heart, muscles & disease-free organs; Mental = sharp clear problem-solving thinking; Emotional = recognizing, calming & expressing grief, anger, and joy constructively.' },
      { term: 'Social & Spiritual Dimensions', meaning: 'Social = building respectful honest friendships, empathy & family cooperation; Spiritual = inner moral compass, peace, faith/values, and life meaning guiding ethical choices.' },
      { term: 'Illness-Wellness Continuum', meaning: 'Dynamic sliding scale stretching from Premature Death -> Disability -> Neutral Point ("No obvious illness") -> High-Level Optimal Wellness!' },
      { term: 'Determinants of Health', meaning: 'Four major root forces shaping wellness outcomes: **Biological Heredity (Genes)**, **Physical/Social Environment**, **Healthcare Access**, and **Personal Lifestyle Choices** (~50% influence!).' },
    ],
    formulas: [
      { label: 'Five-Spoke Holistic Wellness Wheel', expression: 'PHYSICAL (Body)  +  MENTAL (Mind)  +  EMOTIONAL (Feelings)  +  SOCIAL (Relationships)  +  SPIRITUAL (Purpose)', notes: 'Notice how chronic exam loneliness (Social) or bitter stress (Emotional) soon triggers stomach ulcers & poor sleep (Physical)!' },
      { label: 'Lifestyle Mastery Factor', expression: 'Unchangeable: Genes (~20%)   |   Controllable Power: Lifestyle + Environment (~70% Combined Impact!)', notes: 'Even with family hypertension/diabetes genes, regular exercise & low-salt eating slash risks dramatically!' },
    ],
    sections: [
      {
        heading: 'Exploring the Five Dimensions & Illness-Wellness Continuum',
        paragraphs: [
          'Picture wellness like a five-spoked bicycle wheel: pump ONLY **Physical** muscle fitness while letting **Emotional** stress explode into bullying, or letting **Mental** exhaustion starve your sleep—and the entire wheel wobbles off-balance! Look closely at the **Illness-Wellness Continuum**: sitting passively with zero fever puts you merely at the *Neutral Midpoint*—skipping veggies, dodging exercise, and doom-scrolling past midnight gradually slides you left toward burnout and hypertension, whereas joyful hobbies, balanced diets, and kind friendships push you right toward **Optimal Vitality**!',
          'Health Education also emphasizes **Psychosomatic Links**: long-term emotional anxiety floods stress cortisol through the bloodstream, measurably spiking blood pressure, weakening white blood cell immunity, and worsening ulcers—proving mind and body form ONE seamless system!',
        ],
      },
      {
        heading: 'Evaluating the Four Major Determinants of Health',
        paragraphs: [
          'Why do lifespans vary widely across households? **1. Heredity & Biology** passes eye colour, sickle-cell traits (*AS/SS*), or predispositions toward diabetes/asthma down chromosomes (cannot change your DNA, yet premarital **Genotype Screening** prevents heartbreaking *SS* crises!). **2. Physical & Socio-Economic Environment** covers air purity, mosquito density, quiet housing, peaceful schools, and steady clean income.',
          '**3. Healthcare System Quality** supplies early screening, sterile surgeries, and reliable pharmacies. Yet topping all modifiable drivers is **4. Personal Lifestyle Behaviour**: tobacco/alcohol abstinence, balanced nutrition, safe protective choices, regular exercise, seatbelts, and positive stress coping lie **directly inside YOUR hands**!',
        ],
      },
    ],
    typesList: [
      { name: 'Five Dimensions of Health', description: 'Physical, Mental/Intellectual, Emotional, Social, and Spiritual harmony.', example: 'Balancing varsity studies with football exercise, friend support & restful sleep.' },
      { name: 'Modifiable Determinants', description: 'Diet, exercise, sleep hygiene, clean environment, vaccine uptake, drug avoidance.', example: 'Choosing brisk daily walks & fruit snacks over sedentary soda habits.' },
      { name: 'Non-Modifiable Determinants', description: 'Inherited chromosomal genetics (genotype/blood group), chronological age, biological sex.', example: 'Checking AS/AA genotype cleanly early in adult life!' },
    ],
    characteristics: [
      'Health is dynamic—shifting gradually daily along the Wellness Continuum rather than fixed permanently on/off.',
      'All five dimensions constantly influence each other (**Psychosomatic integration**).',
      'Lifestyle habits account for the single largest controllable determinant of preventable adult chronic disease.',
      'Mental and emotional illnesses are real treatable health conditions—never moral weaknesses to mock silently.',
    ],
    advantages: [
      'Holistic perspective encourages schools to nurture mental peace & social belonging alongside sports.',
      'Recognizing modifiable lifestyle factors empowers teenagers to transform hereditary health odds early.',
      'Wellness Continuum shifts medicine from reactive pill-popping to energetic peak living!',
    ],
    disadvantages: [
      'Strict literal reading of WHO’s "COMPLETE physical, mental, social well-being" makes perfection sound unattainable—better treated as an inspiring compass!',
      'Social stigma around mental anxiety or depression stops suffering youth from seeking early compassionate counselling.',
      'Deep poverty & polluted urban slums restrict healthy choices unless public health policies intervene fairly.',
    ],
    table: {
      title: 'Five Health Dimensions & Four Key Determinants Breakdown',
      headers: ['Dimension / Determinant', 'Core Meaning / Role', 'Everyday Positive Habit'],
      rows: [
        ['Physical Dimension', 'Organ vitality, immunity, strength, restful sleep', '8 hrs sleep, balanced plate, 30-min daily activity'],
        ['Mental (Intellectual)', 'Clear critical reasoning, curiosity, memory focus', 'Reading actively, puzzles, stress-managed revision'],
        ['Emotional Dimension', 'Healthy expression & self-regulation of joy/anger/grief', 'Journaling, calm breathing, asking trusted counsel'],
        ['Social Dimension', 'Trustworthy respectful friendships, family harmony, empathy', 'Active listening, teamwork, conflict negotiation'],
        ['Spiritual Dimension', 'Values, integrity, purpose, inner tranquility', 'Practicing honesty, gratitude, service & reflection'],
        ['Lifestyle Determinant', 'Highest controllable personal health lever (~50%!)', 'Zero smoking/drug abuse; regular preventive screening'],
      ],
    },
    diagram: {
      title: 'The Illness-Wellness Continuum Slider',
      ascii:
        '  ◄── Disease Paradigm (Medicine Alone) ──┼── Wellness Paradigm (Growth & Habits) ──►\n' +
        '  [Premature Death] ◀── [Disability] ◀── [NEUTRAL POINT] ──▶ [Awareness] ──▶ [PEAK VITALITY]',
      description: 'Merely lacking symptoms drops you only at zero; healthy lifestyle habits build thriving peak vitality.',
    },
    workedExamples: [
      {
        problem: 'Chinedu scores high grades and has zero fever or infection, yet secretly isolates himself, barely sleeps from fierce exam panic, snaps angrily at classmates, and eats only sugary biscuits all day. Using WHO’s holistic definition, explain why Chinedu is NOT truly healthy!',
        steps: [
          '1. Physical Dimension strain: Sugary empty diets & sleep loss erode physical immunity silently.',
          '2. Emotional & Social breakdown: Unchecked anxiety, anger outbursts, and severe social isolation violate Emotional and Social wellness clearly even while fever-free!',
        ],
        answer: 'True WHO health requires physical, mental, emotional, and social balance—merely lacking an infection misses severe emotional/social/nutritional harm.',
      },
      {
        problem: 'Both of Adaku’s parents have Type-2 Diabetes and Hypertension (Heredity factor). Explain why Adaku is NOT doomed inevitably to fall sick young, naming TWO modifiable determinants she controls.',
        steps: [
          '1. Genes represent biological susceptibility, NOT unbreakable fate—lifestyle & environment carry greater weight.',
          '2. Adaku’s controllable actions: (a) Maintain healthy body weight via daily brisk exercise + high-fibre low-sugar/low-salt diet (Lifestyle); (b) Schedule regular blood pressure/sugar checkups early (Healthcare utilization).',
        ],
        answer: 'Healthy high-fibre diet, regular exercise (Lifestyle), and routine preventive screening (Healthcare) override hereditary risk substantially.',
      },
    ],
    keyPoints: [
      'WHO defines Health holistically as complete physical, mental, and social wellbeing—never merely absence of disease.',
      'Five interconnected dimensions shape true vitality: Physical, Mental, Emotional, Social, and Spiritual health.',
      'The Illness-Wellness Continuum shows neutral symptom-freedom sits only halfway toward optimal peak living.',
      'Health is governed by four key Determinants: Heredity, Environment, Healthcare System, and Lifestyle Behaviour.',
      'Lifestyle choices are the single largest modifiable health determinant squarely within each student’s control!',
    ],
    topicSummary:
      'Viewing health across five interlocking dimensions along the Illness-Wellness Continuum empowers youth to steer controllable lifestyle and environmental determinants wisely.',
    practiceQuestions: [
      { question: 'Quote or state the official World Health Organization (WHO) holistic definition of Health.', answer: 'A state of complete physical, mental, and social well-being and not merely the absence of disease or infirmity.', explanation: 'Establishes multi-dimensional wellness.' },
      { question: 'List the five recognized Dimensions of Holistic Health and give one practical indicator for Social Health.', answer: 'Physical, Mental, Emotional, Social, and Spiritual; Social Health shows in respectful communication, reliable friendships, and peaceful conflict resolution.', explanation: 'Balanced whole person.' },
      { question: 'Explain the "Neutral Point" on the Illness-Wellness Continuum.', answer: 'Simply having no diagnosable medical pain or fever—sitting halfway between worsening illness and thriving optimal high-level vitality.', explanation: 'Health is more than zero illness.' },
      { question: 'Differentiate between Heredity and Lifestyle as Determinants of Health.', answer: 'Heredity consists of unchangeable inherited genetic traits from parents; Lifestyle comprises controllable daily eating, sleep, exercise, hygiene, and safety choices.', explanation: 'Fixed baseline vs daily choices.' },
      { question: 'Explain how chronic unchecked Emotional Stress physically triggers bodily illness ("Psychosomatic effect").', answer: 'Prolonged stress floods adrenaline and cortisol continuously, raising blood pressure, disrupting sleep, raising stomach acidity, and suppressing immune cells.', explanation: 'Mind-body unity.' },
      { question: 'Name one important biological genetic screening young Nigerian adults should complete responsibly before marriage.', answer: 'Haemoglobin Genotype screening (checking AA, AS, AC, SS compatibility) alongside Blood Group/Rhesus check.', explanation: 'Prevents Sickle Cell crises.' },
    ],
  },
  {
    id: 'sss-health-ed-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'First Term',
    order: 3,
    title: 'Cells, Tissues & Body Systems',
    summary: 'Structural Organization Hierarchy (Cell -> Tissue -> Organ -> System -> Organism), Four Primary Tissues, Core Organelle Jobs, and Integrated Overview of the 11 Human Body Systems & Homeostasis.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every sprint down a football pitch, every heartbeat pumping silently during sleep, and every Biology exam thought flashing across your brain starts inside **trillions of microscopic living Cells**! Understanding how specialized **Cells assemble into Tissues, Organs, and coordinated Body Systems**—maintaining rock-steady internal balance called **Homeostasis**—turns human anatomy from dry memorizing into awe-inspiring teamwork.',
    definitions: [
      { term: 'The Cell (Basic Unit of Life)', meaning: 'Smallest structural and functional living unit—bounded by a selectively permeable Plasma Membrane holding Nucleus (DNA boss!), Mitochondria (ATP energy powerhouse!), and Ribosomes (protein builders!).' },
      { term: 'Tissues (Four Primary Types)', meaning: 'Groups of similar specialized cells cooperating neatly on one task: **Epithelial** (protective skin/linings), **Connective** (bone, blood, fat, tendons), **Muscle** (contraction!), and **Nervous** (electrical impulse wiring!).' },
      { term: 'Organs & Organ Systems', meaning: 'Two or more distinct tissues folded into functional Organs (Heart, Stomach, Kidneys) teaming up into 11 coordinated Systems (Circulatory, Respiratory, Digestive, etc.).' },
      { term: 'Homeostasis', meaning: 'Automatic self-regulating bodily balance keeping internal temperature (~37°C), blood sugar, water levels, and pH steady despite wild outdoor weather or heavy sprints!' },
      { term: 'Specialized Human Cells', meaning: 'Tailored cell blueprints: disc-shaped **Red Blood Cells** (no nucleus -> extra oxygen haemoglobin!), branching long **Neurons** (fast electrical wires!), and contractile **Muscle Fibres**.' },
    ],
    formulas: [
      { label: 'Biological Organization Staircase', expression: 'Cell  ─▶  Tissue  ─▶  Organ  ─▶  Body System  ─▶  Complete Human Organism!', notes: 'Example: Cardiac Muscle Cell -> Myocardium Tissue -> Heart Organ -> Circulatory System -> Healthy Athlete!' },
      { label: 'Key Cell Powerhouse vs Blueprint Pair', expression: 'NUCLEUS = DNA Blueprint Boss   |   MITOCHONDRIA = Aerobic ATP Energy Factory   |   RIBOSOMES = Protein Synthesis!', notes: 'Active heart and leg muscle cells pack THOUSANDS of mitochondria compared to quiet skin cells!' },
    ],
    sections: [
      {
        heading: 'From Microscopic Cell Organelles to the Four Body Tissues',
        paragraphs: [
          'Zoom inside a typical animal cell: a thin flexible **Cell Membrane** acts like a smart security gatekeeper—letting glucose and oxygen enter smoothly while locking wastes out! Deep inside **Cytoplasm** floats the **Nucleus** storing genetic instructions, tiny bead **Ribosomes** stitching growth proteins, and folded **Mitochondria** burning glucose with inhaled oxygen to stamp out cellular fuel (**ATP**)!',
          'Nature organizes cells smartly into **4 Primary Tissues**: **1. Epithelial Tissue** carpets outer skin and inner lung/gut tubes cleanly against germs; **2. Connective Tissue** binds, supports, and transports (**Bone, Cartilage, Blood plasma, Adipose fat**); **3. Muscle Tissue** shortens powerfully to pump blood (**Cardiac**), squeeze food (**Smooth involuntary**), or sprint limbs (**Skeletal voluntary**); and **4. Nervous Tissue** fires rapid microsecond signals between brain and fingertips!',
        ],
      },
      {
        heading: 'Systemic Teamwork & Homeostasis Keeping You Alive 24/7',
        paragraphs: [
          'Watch how body systems refuse to work solo! When you jog 400 metres, **Muscular & Skeletal systems** burn ATP rapidly; **Nervous & Endocrine** signals accelerate breathing (**Respiratory system**) and heart pumping (**Circulatory system**), delivering fresh oxygen straight from alveoli to thighs while rushing CO₂ back out! Meanwhile, **Integumentary skin sweat glands** cool body heat down safely to **37°C**, while **Urinary kidneys** conserve precious water cleanly—that seamless coordination is **Homeostasis**!',
        ],
      },
    ],
    typesList: [
      { name: 'Four Primary Animal Tissues', description: 'Epithelial (lining/skin), Connective (bone/blood/ligaments), Muscle (skeletal/cardiac/smooth), Nervous (neurons).', example: 'Blood is a liquid Connective Tissue transporting O₂ & nutrients!' },
      { name: 'Supply & Transport Systems', description: 'Digestive (breaks food), Respiratory (gas exchange O₂/CO₂), Circulatory (pumps nutrients/O₂), Urinary/Excretory (filters urea wastes).', example: 'Villi absorbing amino acids straight into capillaries.' },
      { name: 'Control, Support & Defence', description: 'Nervous (fast electrical nerves), Endocrine (hormonal glands), Skeletal/Muscular (frame & motion), Immune/Lymphatic & Reproductive.', example: 'Adrenaline boosting heart rate before big races.' },
    ],
    characteristics: [
      'Shape ALWAYS follows function in human anatomy (flat alveolar lung walls are 1-cell thick for lightning gas diffusion!).',
      'Skeletal muscle works strictly voluntarily in opposing pairs (Biceps vs Triceps); Cardiac & Smooth gut muscles run automatically 24/7!',
      'Blood qualifies anatomically as a fluid Connective Tissue suspended inside liquid plasma.',
      'Negative feedback loops keep body temperature (~37°C) and fasting blood glucose safely balanced.',
    ],
    advantages: [
      'Cellular specialization allows high speed and efficiency impossible inside simple single-celled organisms.',
      'Homeostasis lets humans survive chilly Harmattan mornings and hot tropical sports fields safely.',
      'Understanding organ cooperation illuminates how smoking harms BOTH Respiratory lungs AND Circulatory heart arteries together!',
    ],
    disadvantages: [
      'High interdependence means failure in one key organ (kidney failure or severe coronary clog) stresses every other system swiftly.',
      'Human neurons inside the brain/spinal cord regenerate ultra-slowly once crushed in bike/road accidents.',
      'Ignoring thirst or chronic dehydration forces kidneys and blood pressure into damaging overdrive.',
    ],
    table: {
      title: 'Quick Reference Map of Major Human Body Systems',
      headers: ['System Name', 'Key Organs', 'Primary Physiological Job'],
      rows: [
        ['Circulatory', 'Heart, arteries, veins, capillaries, blood', 'Transports O₂, nutrients, hormones & carries CO₂/wastes out'],
        ['Respiratory', 'Trachea, bronchi, lungs (alveoli), diaphragm', 'Takes in atmospheric O₂ and expels waste CO₂'],
        ['Digestive', 'Mouth, stomach, small/large intestines, liver', 'Breaks macronutrients mechanically/chemically into blood-ready fuel'],
        ['Excretory / Urinary', 'Kidneys, ureters, bladder, urethra (plus sweat skin)', 'Filters nitrogenous urea & balances blood salt/water pH'],
        ['Nervous & Endocrine', 'Brain, spinal cord, nerves; Pituitary/Thyroid/Pancreas', 'Rapid electrical reflex control + slower chemical hormone balance'],
        ['Musculoskeletal', '206 bones, joints, skeletal/smooth/cardiac muscles', 'Rigid shield/frame (skull protects brain!), blood-cell marrow & movement'],
      ],
    },
    diagram: {
      title: 'Anatomical Complexity Hierarchy Ladder',
      ascii:
        '   [ Cardiac Muscle Cell ] ─▶ [ Muscle Tissue ] ─▶ [ HEART Organ ]\n' +
        '                                                          │\n' +
        '   [ Healthy Athlete ] ◀── [ CIRCULATORY SYSTEM ] ◀───────┘',
      description: 'Specialized cells combine hierarchically upward into integrated life-sustaining systems.',
    },
    workedExamples: [
      {
        problem: 'Explain TWO ways a **Red Blood Cell** is structurally customized for carrying maximum oxygen cleanly compared to a standard cheek epithelial cell.',
        steps: [
          '1. Mature human Red Blood Cells eject their bulky **Nucleus**, creating a sunken **Biconcave Disc** shape holding massive extra Haemoglobin bags AND giving giant surface-to-volume area!',
          '2. Flexible tiny disc shape squeezes smoothly single-file straight through microscopic narrow capillaries!',
        ],
        answer: 'Lack of nucleus + flexible biconcave disc shape pack maximum oxygen-binding haemoglobin and maximize rapid gas diffusion surface.',
      },
      {
        problem: 'Trace how **THREE** different body systems cooperate in under 2 seconds when you step barefoot onto a sharp hot nail and yank your foot back!',
        steps: [
          '1. **Integumentary System** (skin pain receptors) detects sharp puncture/heat immediately.',
          '2. **Nervous System** flashes a spinal-cord reflex arc command straight outward without waiting for conscious thought.',
          '3. **Musculoskeletal System** contracts thigh/leg muscles instantaneously yanking foot clear off danger!',
        ],
        answer: 'Integumentary skin receptors -> Nervous spinal reflex -> Musculoskeletal rapid withdrawal contraction.',
      },
    ],
    keyPoints: [
      'Life organizes hierarchically: Cell -> Tissue -> Organ -> System -> Organism.',
      'Key organelles include Cell Membrane (gatekeeper), Nucleus (DNA control), Mitochondria (ATP energy), and Ribosomes (protein builders).',
      'Four primary tissues build every organ: Epithelial, Connective (including Bone & Blood!), Muscle (Skeletal, Cardiac, Smooth), and Nervous.',
      'All 11 organ systems integrate continuously to maintain internal Homeostasis (~37°C temp, balanced water/glucose/pH).',
      'Form fits function cleanly: alveolar thin walls maximize O₂ transfer, while thick-walled muscular left heart ventricles pump body-wide!',
    ],
    topicSummary:
      'Understanding cellular organelles, the four primary tissue families, and how human organ systems coordinate homeostasis illuminates nutrition, fitness, and disease prevention cleanly.',
    practiceQuestions: [
      { question: 'List the five levels of biological structural organization from smallest living unit up to whole human.', answer: 'Cell -> Tissue -> Organ -> Body System -> Organism.', explanation: 'Fundamental anatomy hierarchy.' },
      { question: 'Name the four primary tissue categories in humans and give one example of Connective Tissue.', answer: 'Epithelial, Connective, Muscle, and Nervous tissues; examples of Connective Tissue include Bone, Blood, Cartilage, and Tendons.', explanation: 'Blood links systems via plasma.' },
      { question: 'Distinguish between the Mitochondrion and the Nucleus inside a human cell.', answer: 'Nucleus houses genetic DNA directing cell instructions; Mitochondrion releases usable ATP cellular energy via aerobic respiration.', explanation: 'Command centre vs power plant.' },
      { question: 'Compare Skeletal, Cardiac, and Smooth muscles in location and voluntary control.', answer: 'Skeletal attaches to bones (voluntary conscious motion); Cardiac forms heart walls (involuntary tireless rhythm); Smooth lines stomach/gut/vessels (involuntary wave squeezing).', explanation: '3 specialized muscle tissues.' },
      { question: 'Define "Homeostasis" and state one visible body response when runners overheat mid-race.', answer: 'Automatic regulation keeping internal body chemistry/temperature steady; overheating triggers sweating evaporation + skin blood-vessel widening (vasodilation) to shed heat down toward 37°C.', explanation: 'Dynamic equilibrium.' },
      { question: 'Which TWO body systems cooperate closely to deliver oxygen from city air all the way into working toe muscles?', answer: 'Respiratory System (inhales O₂ across lung alveoli) and Circulatory System (haemoglobin blood pumped via arteries to muscles).', explanation: 'Gas pickup + transport.' },
    ],
  },
  {
    id: 'sss-health-ed-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'First Term',
    order: 4,
    title: 'Personal Hygiene & Oral Care',
    summary: 'Daily Hygiene Science of Skin Sweat/Sebaceous Glands, Scalp/Hair & Foot Care (Preventing Ringworm & Athlete’s Foot), Tooth Enamel Plaque Chemistry & Proper 2-Minute Brushing, Plus Adolescent Puberty Sweat/Menstrual Hygiene.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Think body odour happens because fresh sweat itself stinks? Surprise biological fact: **fresh human sweat is virtually 100% odourless!** That sharp armpit smell arises ONLY when friendly skin bacteria feast joyfully on stale dried **apocrine sweat and oils** left unwashed on un-aired clothes! Smart **Personal Hygiene & Oral Care** combine simple anatomy with fresh soap-and-water routines protecting skin, smiling teeth, and teen social confidence.',
    definitions: [
      { term: 'Eccrine vs Apocrine Sweat Glands', meaning: 'Eccrine glands cover the entire skin cooling heat cleanly with salty water; Apocrine glands activate at puberty (armpits/groin) releasing milky lipid-rich droplets bacteria ferment into body odour unless washed daily!' },
      { term: 'Dental Plaque & Acid Caries (Tooth Decay)', meaning: 'Sticky invisible biofilm of oral bacteria + food sugars clinging onto teeth—fermenting sweets into **lactic acid** that dissolves hard outer Tooth Enamel into painful cavities!' },
      { term: 'Athlete’s Foot (Tinea pedis) & Ringworm', meaning: 'Contagious fungal skin infections flourishing inside warm damp un-dried toe webs or shared dirty combs/towels.' },
      { term: 'Fluoride Toothpaste Protection', meaning: 'Trace fluoride mineral strengthening outer enamel crystals (**fluoroapatite**) to resist bacterial acid erosion dramatically—NEVER swallow thick globs!' },
      { term: 'Menstrual Hygiene Management', meaning: 'Safe dignified monthly pad/cup changing every 4–6 hours, clean front-to-back gentle water washing (zero harsh scented douches!), and wrapped safe disposal preventing bacterial rashes & toxic shock.' },
    ],
    formulas: [
      { label: 'Tooth Decay Chemistry Equation', expression: 'Oral Plaque Bacteria  +  Sugary/Sticky Snacks  ──▶  ACID  ──▶  Dissolves Tooth Enamel = CAVITY!', notes: 'Wait: Bedtime brushing is MOST CRITICAL because sleeping lowers cleansing saliva flow dramatically for 8 hours!' },
      { label: 'Golden Handwashing 20-Second Formula', expression: 'Wet Hands + Soap ─▶ Scrub Palms, Backs, Between Fingers, Thumb Base & Nail Tips 20 Secs ─▶ Rinse Running Water ─▶ Clean Towel!', notes: 'Roughly singing "Happy Birthday" twice through gives a full germ-busting 20 seconds!' },
    ],
    sections: [
      {
        heading: 'Skin, Hair, Nails & Foot Care in Warm Tropical Climates',
        paragraphs: [
          'Your skin isn’t lifeless leather—it’s a living 2-square-metre fortress dotted with protective **acid-mantle sebum oil** and two sweat networks! Shower thoroughly at least **once to twice daily** in Nigeria’s humid weather using gentle mild soap paying calm attention to **armpits, under-breasts, neck folds, groin, and between toes**—then **dry between toes thoroughly** before slipping into crisp clean dry cotton socks so fungal *Athlete’s Foot* never sets root! Never wear damp unwashed underwear or un-aired synthetic sports socks twice.',
          'Keep **fingernails trimmed neatly curved** and **toenails cut straight across** (cutting round deep down toenail corners invites agonizing *ingrown toenails*!). Never share personal **combs, hair clippers (insist barbers flame-sterilize/alcohol-sanitize blades!), bath sponges, or razors**—blocking scalp ringworm, head lice, and blood-borne Hepatitis B cleanly!',
        ],
      },
      {
        heading: 'Oral Cavity Defence: Enamel, Gums, Flossing & Brushing Craft',
        paragraphs: [
          'Every healthy permanent tooth shines behind rock-hard **Enamel** sheltering softer **Dentine** and living sensitive **Pulp nerves**. Sip sugary drinks or snack sticky biscuits slowly all afternoon, and oral bacteria bathe enamel continuously in dissolving acid! Protect your lifelong smile cleanly with four steps: **1. Brush TWICE daily for a full 2 minutes** (soft/medium toothbrush tilted **45° softly toward gums** sweeping circular/up-down strokes rather than sawing rough horizontal trenches across gums!); **2. Brush gently across your TONGUE** where smelly sulfur bacteria camp; **3. Clean tightly between teeth** daily with dental floss or soft wooden pick; and **4. Swap frayed toothbrushes every 3 months** (or right after throat infections)! Notice traditional Nigerian chewed **Pako / Miswak sticks** work cleanly too when freshly split and soft-brushed respectfully alongside fluoride paste.',
        ],
      },
    ],
    typesList: [
      { name: 'Skin & Sweat Hygiene', description: 'Daily soapy showers, aired clean cotton underwear, mild antiperspirant/deodorant, barbershop clipper sterilization.', example: 'Washing gym jerseys promptly instead of stuffing sweaty gear inside lockers!' },
      { name: 'Oral & Dental Care', description: 'Morning + critical **Bedtime brushing** with fluoride paste, flossing, gentle tongue cleaning, low-sugar snack spacing.', example: 'Rinsing mouth cleanly with plain water right after sweet mangoes or biscuits.' },
      { name: 'Foot, Nail & Menstrual Hygiene', description: 'Dry toe webs, straight-cut toenails, clean ventilated footwear rotation, 4–6 hour clean pad changes.', example: 'Alternating two pairs of school shoes so yesterday’s damp sweat airs dry cleanly.' },
    ],
    characteristics: [
      'Bedtime brushing protects teeth 8 critical sleep hours when natural protective saliva drops sharply.',
      'Gentle 45° circular brushing cleans gum margins cleanly without scrubbing away protective enamel necks.',
      'Trimming fingernails straight/neat blocks invisible dirt & worm eggs (*pinworm/Ascaris*) hiding beneath long tips.',
      'Mild clean soap + fresh flowing water outperforms harsh scented vaginal washes/bleaching creams that trigger irritating infections!',
    ],
    advantages: [
      'Consistent hygiene eliminates painful toothaches, bleeding gingivitis gums, jock itch, and social embarrassment.',
      'Proper handwashing + trimmed clean nails cut childhood worm parasites and diarrhoea sharply.',
      'Rotating aired cotton socks & clean slippers wipes out smelly foot fungus permanently.',
    ],
    disadvantages: [
      'Brushing aggressively sideways with stiff hard bristles wears ugly V-notches straight into tooth roots!',
      'Using bleaching mercury/hydroquinone skin-lightening creams destroys protective melanin pigment causing kidney toxicity and permanent blotchy ochronosis!',
      'Unsterilized shared barbershop clippers or manicure blades silently risk transmitting ringworm and Hepatitis B.',
    ],
    table: {
      title: 'Daily Personal Hygiene & Oral Care Standards Matrix',
      headers: ['Body Zone', 'Best Daily Habit', 'Common Harmful Myth / Error to Drop!'],
      rows: [
        ['Teeth & Gums', '2-min 45° gentle fluoride brush + floss (Morning & **Bedtime!**)', 'Hard horizontal sawing or skipping night brush after supper!'],
        ['Hands & Nails', '20-sec soap wash pre-meals & post-toilet; trim nails clean', 'Quick plain-water splash skipping soap around thumbs/nails'],
        ['Feet & Toes', 'Wash daily, towel bone-dry between toes, clean cotton socks', 'Sliding wet toes straight into damp airtight sneakers!'],
        ['Hair & Scalp', 'Regular wash, clean personal comb, insist sterilized barbers’ clippers', 'Sharing hats/combs/unsterilized salon clippers (ringworm/Hep B!)'],
        ['Skin & Puberty Care', 'Daily shower, clean fresh cotton underwear, gentle deodorant', 'Toxic hydroquinone/mercury bleaching creams harming kidneys!'],
      ],
    },
    diagram: {
      title: 'Why Tooth Cavities Form (Acid Attack Cycle)',
      ascii:
        '   [ Sticky Sugar Snack ] + [ Invisible Plaque Bacteria ] ──▶ [ Lactic Acid (20+ min!) ]\n' +
        '                                                                      │\n' +
        '   [ Painful Toothache! ] ◀── [ Dentine/Pulp Hit ] ◀── [ Enamel Erodes! ]',
      description: 'Fluoride brushing + bedtime cleaning + plain water rinses stop bacterial acid dead early.',
    },
    workedExamples: [
      {
        problem: 'Emeka diligently brushes his teeth every morning after waking, NEVER brushes before bed at night, loves sucking sugary sweets continuously during evening study, and uses extra-hard brush bristles sideways vigorously until his gums bleed slightly. Diagnose THREE clear dental errors!',
        steps: [
          '1. **Skipped Bedtime Brush**: Night sleep cuts saliva flow—leaving sugary plaque chewing through enamel undisturbed for 8 straight hours!',
          '2. **Frequent Grazing on Sticky Sugars**: Continuous sugar exposure keeps oral pH constantly acidic rather than rinsing clean.',
          '3. **Hard Bristle Sideways Scrubbing**: Abrades protective enamel and lacerates delicate gum tissue causing recession & bleeding!',
        ],
        answer: 'Fix all 3: add mandatory 2-minute bedtime brushing, switch to soft/medium brush at gentle 45° circles, and limit sugary snacks strictly to mealtimes followed by water rinse.',
      },
      {
        problem: 'Why MUST toenails always be cut **straight across** rather than deeply rounded down side corners like fingernails?',
        steps: [
          '1. Narrow tight shoe fronts press soft skin right beside big-toe sides upward.',
          '2. Rounding corners cuts sharp buried edges beneath skin folds—as the nail grows forward, jagged corners stab straight into flesh causing painful infected **Ingrown Toenails**!',
        ],
        answer: 'Cutting toenails straight across keeps corners resting cleanly outside surrounding toe skin, preventing painful infected ingrown toenails.',
      },
    ],
    keyPoints: [
      'Body odour forms only when skin bacteria break down stale apocrine sweat—daily soapy bathing + fresh aired cotton clothes stop odour naturally.',
      'Brush teeth gently twice daily (especially BEFORE BEDTIME!) at a 45° gum angle using fluoride paste, cleaning your tongue and flossing cleanly.',
      'Wash hands 20+ seconds with soap before eating and after toilet visits; keep nails trimmed (toenails cut STRAIGHT across!).',
      'Always dry cleanly between toes before wearing socks, insist on sterilized barbershop clippers, and NEVER share personal combs/towels/razors.',
      'Reject toxic mercury/hydroquinone skin-bleaching creams and maintain hygienic 4–6 hourly menstrual pad changes.',
    ],
    topicSummary:
      'Consistent science-backed skin, hand, foot, and bedtime oral hygiene blocks fungal, bacterial, parasitic, and dental diseases cleanly while supporting poised adolescent confidence.',
    practiceQuestions: [
      { question: 'Explain scientifically why fresh human sweat normally has almost no smell until hours later.', answer: 'Fresh sweat is sterile fluid; odour emerges when resident skin bacteria feed on stale apocrine secretions and oils left unwashed on skin/clothing.', explanation: 'Daily bathing & fresh shirts solve it.' },
      { question: 'Why is brushing your teeth right BEFORE sleep even more vital than brushing immediately on waking?', answer: 'Saliva production drops sharply during sleep—leaving unbrushed food sugars and acid plaque undisturbed against tooth enamel for ~8 hours.', explanation: 'Critical nocturnal enamel protection.' },
      { question: 'How does Fluoride inside toothpaste protect against painful dental cavities?', answer: 'Integrates into outer enamel mineral crystals making teeth far more resistant to dissolving bacterial acids and speeds early micro-repair.', explanation: 'Use pea-sized spit-clean dose.' },
      { question: 'State the serious infectious risk of getting haircuts with unsterilized shared barbershop clippers or razors.', answer: 'Can transmit fungal scalp Ringworm (Tinea capitis) plus blood-borne viral infections such as Hepatitis B and HIV if tiny micro-nicks bleed.', explanation: 'Insist spirit/flame-sterilization or personal clippers.' },
      { question: 'Why should toenails be trimmed straight across rather than deeply curved down into side corners?', answer: 'Prevents sharp growing nail corners from piercing downward into tight shoe-pressed side skin ("Ingrown Toenails").', explanation: 'File sharp corners lightly straight.' },
      { question: 'Give two health dangers associated with chemical skin-bleaching creams.', answer: 'Severe irreversible thinning/dark blotchy scarring (exogenous ochronosis) and toxic kidney/liver mercury poisoning.', explanation: 'Natural healthy skin glows safely!' },
    ],
  },
  {
    id: 'sss-health-ed-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'First Term',
    order: 5,
    title: 'Balanced Diet & Deficiency Diseases',
    summary: 'Macronutrients vs Micronutrients & Dietary Fibre; Calculating Healthy Energy Needs; Biochemical & Visible Diagnostic Portraits of Classic Deficiency Diseases (Kwashiorkor, Marasmus, Rickets, Scurvy, Goitre, Anaemia, Night Blindness).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Have you noticed how a child living strictly on big mountains of white garri or plain pap can look puffy-bellied yet critically ill—while a sailor lacking just **one tiny citrus orange** develops bleeding spongy gums?! Health depends NOT merely on filling a stomach full, but delivering **every essential nutrient brick**! Master Nigeria’s **Balanced Diet** alongside exact symptoms, root causes, and crisp cures for classic **Deficiency Diseases**.',
    definitions: [
      { term: 'Macronutrients vs Micronutrients', meaning: 'Macronutrients needed in gram quantities daily for energy & structure (Carbohydrates, Proteins, Fats); Micronutrients needed in tiny milligram/microgram doses catalyzing body chemistry (Vitamins & Minerals!).' },
      { term: 'Water-Soluble vs Fat-Soluble Vitamins', meaning: 'Fat-soluble (A, D, E, K — stored cleanly inside liver/fat!) vs Water-soluble (B-Complex & Vitamin C — flushed cleanly daily through urine, demanding FRESH daily dietary intake!).' },
      { term: 'Protein-Energy Malnutrition (PEM)', meaning: 'Spectrum covering **Kwashiorkor** (severe protein lack -> puffy oedema belly, pale brittle hair) and **Marasmus** (total calorie + protein starvation -> extreme muscle wasting, ribs protruding!).' },
      { term: 'Dietary Fibre (Roughage)', meaning: 'Indigestible plant cellulose sweeping bowels cleanly bulky and soft—preventing sluggish constipation, haemorrhoids, and colon disease.' },
      { term: 'Mineral Deficiency Syndromes', meaning: 'Specific silent collapses: Iron lack -> **Anaemia** (pale eyelids, fatigue); Iodine lack -> **Goitre** (swollen thyroid neck!); Calcium/Vit D lack -> bowed leg **Rickets**!' },
    ],
    formulas: [
      { label: 'Classic Vitamin Memory Anchor ("ADEK Stored in Fat!")', expression: 'FAT-SOLUBLE = Vitamins A, D, E, K (Need tiny dietary palm/groundnut oil to absorb!)   |   WATER-SOLUBLE = B-Complex & C (Daily Fresh Veg/Fruit!)', notes: 'Eating green ugu salad with zero healthy oil reduces Vitamin A/E uptake markedly!' },
      { label: 'Instant Deficiency Pairings Exam Cheat-Sheet', expression: 'Vit A -> Night Blindness  |  Vit B1 -> Beriberi  |  Vit C -> Scurvy  |  Vit D/Ca -> Rickets  |  Iron -> Anaemia  |  Iodine -> Goitre!', notes: 'Memorize BOTH exact disease name AND richest affordable Nigerian cure food!' },
    ],
    sections: [
      {
        heading: 'How Macronutrients, Micronutrients & Water Power Human Cells',
        paragraphs: [
          'Fuel meets architecture across **6 Food Classes + Roughage**: **Carbohydrates** (yam, cassava, rice, millet -> 4 kcal/g quick everyday fuel!) and **Fats/Oils** (red palm oil rich in Vitamin A beta-carotene, avocado, groundnuts -> 9 kcal/g dense warm reserve & organ padding!). **Proteins** (beans, eggs, fish, soy, milk, meat -> 4 kcal/g supplying essential amino acids fixing torn muscles, enzymes, and infection-fighting antibodies!).',
          'Meanwhile, tiny **Vitamins & Minerals** act like spark plugs inside car engines—zero calories, yet without **Iron**, haemoglobin carries zero O₂ causing dizzy pale **Anaemia**; without **Iodine**, thyroid glands swell painfully into **Goitre**; without **Calcium + morning sunlight Vitamin D**, soft child leg bones bow visibly outward into **Rickets**!',
        ],
      },
      {
        heading: 'Diagnosing & Curing Classic Deficiency Diseases in Nigeria',
        paragraphs: [
          'Spot clinical nutritional emergencies rapidly by eye: **1. Night Blindness / Xerophthalmia (Vitamin A lack)** blurs dusk driving/walking first before scarring corneas -> cure cheaply via **red palm oil, liver, carrots, pawpaw, and dark ugwu**! **2. Beriberi (Vitamin B1 Thiamine lack)** hits polished white-rice eaters causing numb tingling weak legs -> restore via unpolished brown rice, beans, groundnuts!',
          '**3. Scurvy (Vitamin C lack)** dissolves blood vessel collagen causing bleeding swollen gums and slow-healing scrapes -> cure easily via fresh oranges, cashew fruit, guava, tomatoes (never boil greens endlessly—heat kills Vit C!). **4. Rickets (Vitamin D / Calcium)** bends soft leg bones bow-legged -> combine morning sunlit playtime + crayfish/dried whole bony fish/milk! **5. Anaemia (Iron)** weakens pale inner eyelids -> boost via beans, liver, ugwu paired with citrus Vitamin C; **6. Endemic Goitre (Iodine)** swells anterior neck thyroid gland -> mandate sealed **Iodized Kitchen Salt** and sea fish!',
        ],
      },
    ],
    typesList: [
      { name: 'Protein-Energy Malnutrition (PEM)', description: 'Kwashiorkor (protein deficit -> fluid oedema & moon-face) vs Marasmus (total calorie starvation -> skeletal wasting).', example: 'Enriching plain maize pap with roasted soy/beans/egg.' },
      { name: 'Vitamin Deficiency Disorders', description: 'Night blindness (Vit A), Beriberi (B1), Pellagra/3Ds (B3), Scurvy (C), Rickets (D), Haemorrhage bleeding (K).', example: 'Swollen bleeding gums rescued promptly with fresh oranges/guava!' },
      { name: 'Mineral Deficiency Syndromes', description: 'Iron-deficiency Anaemia (low Hb fatigue), Iodine-deficiency Goitre (enlarged thyroid), Osteoporosis (adult bone calcium thinning).', example: 'Using sealed iodized table salt against goitre.' },
    ],
    characteristics: [
      'Balanced plates divide roughly half into colourful vegetables & fruit, one-quarter starchy staples, one-quarter complete proteins + modest healthy oils.',
      'Water-soluble Vitamins B & C cannot hoard long inside fat reserves—meaning skipping fruits/veggies for weeks drains reserves rapidly.',
      'Red palm oil is a golden nutritional hero providing beta-carotene (pro-Vitamin A) effortlessly across Nigerian soups.',
      'Morning sunlight triggers human skin cholesterol naturally into precious active Vitamin D!',
    ],
    advantages: [
      'Balanced whole-food plates fortify white blood cells dramatically against tuberculosis, measles, and skin boils.',
      'Inexpensive Nigerian legumes, crayfish, seasonal oranges, and leafy greens cure severe deficiencies completely without imported pills.',
      'Adding dietary fibre prevents painful constipation and slows abrupt blood-sugar spikes.',
    ],
    disadvantages: [
      'Refined "empty calorie" diets (instant white noodles + sugary sodas alone) breed bizarre **Double Burden**: chubby waistlines alongside hidden Iron/Vitamin malnutrition!',
      'Storing iodized salt uncovered beside hot steamy cookpots evaporates delicate iodine leaving goitre risk silently back.',
      'Boiling spinach/pumpkin greens >20 mins washes valuable B/C vitamins straight down sink drains.',
    ],
    table: {
      title: 'Deficiency Diseases Quick Diagnostic & Cure Matrix',
      headers: ['Deficiency Disease', 'Missing Nutrient', 'Telltale Symptoms', 'Richest Local Nigerian Cure'],
      rows: [
        ['Kwashiorkor', 'Severe Protein', 'Puffy swollen belly/ankles (oedema), reddish brittle hair, apathy', 'Soy-pap, beans/moimoi, egg, flaked fish, milk'],
        ['Marasmus', 'Total Calories & Protein', 'Extreme muscle wasting, wrinkled skin, protruding ribs', 'Frequent small calorie+protein feeds (pap + oil + soy/milk)'],
        ['Night Blindness', 'Vitamin A (Retinol)', 'Poor dusk vision, dry rough cornea spots', 'Red palm oil, liver, carrots, pawpaw, dark greens'],
        ['Scurvy', 'Vitamin C (Ascorbic Acid)', 'Bleeding swollen gums, loose teeth, bruise dots, slow wound heal', 'Guava, oranges, pawpaw, fresh lightly-steamed greens'],
        ['Rickets', 'Vitamin D (+ Calcium)', 'Bow legs / knock-knees, beaded rib bumps ("rachitic rosary")', 'Morning sun exposure + whole crayfish/sardines + milk'],
        ['Anaemia / Goitre', 'Iron / Iodine', 'Pale tongue/eyelids + fatigue / Swollen throat thyroid lump', 'Liver, beans, ugu + orange (Iron) / Sealed Iodized salt + sea fish'],
      ],
    },
    diagram: {
      title: 'Healthy Nigerian Balanced Plate Visual Ratio',
      ascii:
        '            ┌──────────────────────────────┐\n' +
        '           /    50% Greens & Fresh Fruit    \\\n' +
        '          │  (Ugu, Okra, Tomato, Orange!)    │\n' +
        '          ├────────────────┬─────────────────┤\n' +
        '          │ 25% Energy     │ 25% Body-Build  │\n' +
        '          │ (Rice/Yam/Pap) │ (Beans/Fish/Egg)│\n' +
        '           \\───────────────┴────────────────/\n' +
        '            └────── (+ Clean Water + Tiny Oil) ─┘',
      description: 'Half plate colourful produce + quarter staple + quarter protein hits every nutrient target cleanly.',
    },
    workedExamples: [
      {
        problem: 'A community clinic screens two young boys from poor harvests: Boy A has swollen puffy feet, shiny stretched fluid belly, and patches of pale reddish hair; Boy B looks paper-thin with ribs sticking sharply through loose skin and bright alert hungry eyes. Name BOTH conditions and explain the subtle difference in cause.',
        steps: [
          '1. Boy A = **Kwashiorkor** (Fluid oedema + hair "flag sign" resulting from extreme **Protein deficit** while still getting tiny watery starch calories!).',
          '2. Boy B = **Marasmus** (Severe muscle/fat wasting without puffy oedema resulting from **Total Calorie + Protein Starvation**!).',
        ],
        answer: 'Boy A has Kwashiorkor (primarily severe protein deficit with oedema); Boy B has Marasmus (total energy and protein starvation without oedema).',
      },
      {
        problem: 'Why MUST freshly squeezed orange or pawpaw accompany an iron-rich bean porridge meal for a girl recovering from mild **Iron-Deficiency Anaemia**, whereas sipping strong dark tea/coffee right at dinner lowers iron benefit?',
        steps: [
          '1. Vitamin C (Ascorbic acid) chemically reduces ferric plant iron into highly absorbable ferrous form inside the small intestine—multiplying iron uptake 3×–4×!',
          '2. Conversely, tannins/polyphenols inside strong tea/coffee bind iron into insoluble complexes sweeping it unabsorbed straight out in stool!',
        ],
        answer: 'Vitamin C boosts gut iron absorption strongly; dark tea/coffee tannins block iron uptake if drunk alongside iron meals.',
      },
    ],
    keyPoints: [
      'Balanced diets unite Carbohydrates, Fats, Proteins, Vitamins (Fat-soluble ADEK vs Water-soluble B/C), Minerals, Water, and Fibre.',
      'Kwashiorkor stems from acute protein deficiency (showing puffy oedema); Marasmus reflects total energy + protein starvation.',
      'Link deficiency signs rapidly: Night Blindness (Vit A), Scurvy bleeding gums (Vit C), Rickets bow-legs (Vit D/Ca), Beriberi (B1), Anaemia (Iron), Goitre (Iodine).',
      'Always keep iodized kitchen salt tightly sealed away from stove steam so active iodine never evaporates.',
      'Pair leafy iron foods and beans with fresh Vitamin C citrus/fruit while steaming vegetables lightly to protect nutrients.',
    ],
    topicSummary:
      'Balancing macronutrients, micronutrients, fibre, and water cleanly across local Nigerian staples protects growing bodies reliably from classic PEM, vitamin, and mineral deficiency diseases.',
    practiceQuestions: [
      { question: 'Group the six classic vitamins strictly into Fat-Soluble and Water-Soluble categories.', answer: 'Fat-Soluble: Vitamins A, D, E, and K; Water-Soluble: Vitamin B-Complex and Vitamin C.', explanation: 'ADEK vs B/C.' },
      { question: 'Identify the specific nutrient lacking in: (a) Scurvy; (b) Endemic Goitre; (c) Night Blindness; (d) Rickets.', answer: '(a) Vitamin C; (b) Iodine; (c) Vitamin A; (d) Vitamin D (paired with Calcium).', explanation: 'Core deficiency pairs.' },
      { question: 'Why can two children suffer Kwashiorkor even while eating full bowls of plain smooth boiled corn pap daily?', answer: 'Corn pap supplies carbohydrate starch calories yet lacks complete muscle- and enzyme-building Proteins—causing oedema fluid retention and liver fatty swelling.', explanation: 'Starch without protein.' },
      { question: 'Name three affordable everyday Nigerian foods rich in natural beta-carotene (pro-Vitamin A).', answer: 'Unbleached red palm oil, fresh carrots/ripe pawpaw, and dark leafy ugwu/spinach greens.', explanation: 'Protects vision & immunity.' },
      { question: 'Explain the role of Dietary Fibre (Roughage) even though human enzymes cannot digest it for calories.', answer: 'Absorbs water creating soft bulky stools that sweep cleanly through intestines via peristalsis, preventing constipation and bowel disease.', explanation: 'Natural digestive broom.' },
      { question: 'Why should indoor-confined infants receive brief gentle morning sunshine alongside calcium-rich weaning food?', answer: 'Gentle ultraviolet sunlight triggers human skin naturally to synthesize essential Vitamin D needed to lock Calcium firmly into growing leg bones—preventing Rickets.', explanation: 'Sun + calcium synergy.' },
    ],
  },
  {
    id: 'sss-health-ed-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'First Term',
    order: 6,
    title: 'Physical Fitness, Rest & Posture',
    summary: 'Health-Related vs Skill-Related Fitness Components, Aerobic vs Anaerobic Conditioning & FITT Training Principles, Biological Restoration During Deep Sleep Stages, and Correct Sitting/Standing/Lifting Spine Biomechanics.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Compare two SSS students: one sprints effortlessly up four stairs carrying books without gasping and stands tall with open shoulders; the other slumps hunched like a question mark over desks, rubs aching necks by noon, and nods drowsily over textbooks after 4-hour late-night screen scrolling! True vitality pairs structured **Physical Fitness**, rejuvenating **Deep Sleep & Rest**, and spine-friendly **Good Posture**.',
    definitions: [
      { term: 'Physical Fitness (Health vs Skill)', meaning: 'Ability to carry out vigorous daily tasks alertly with reserve energy—divided into **Health-Related** (Cardiorespiratory endurance, Muscular strength/endurance, Flexibility, Body composition) and **Skill-Related** (Agility, Balance, Coordination, Power, Speed, Reaction time).' },
      { term: 'Aerobic vs Anaerobic Exercise', meaning: 'Aerobic = steady moderate oxygen-using rhythm sustained 20+ mins (jogging, swimming, brisk skipping -> builds heart/lungs!); Anaerobic = explosive short oxygen-debt bursts (<60 sec 100 m dash/heavy lifts -> builds raw muscle power!).' },
      { term: 'Sleep Cycle (Non-REM Deep vs REM Dream)', meaning: '90-minute biological healing waves during night sleep: deep Slow-Wave Non-REM repairs torn body tissues & releases Growth Hormone, while REM consolidates school memory & sharp focus!' },
      { term: 'Correct Posture (Skeletal Alignment)', meaning: 'Holding head balanced squarely over chest, relaxed dropped shoulders, gently tucked tummy, and natural S-curve lower spine evenly balanced over both feet with minimal ligament strain.' },
      { term: 'Postural Deformities (Kyphosis, Lordosis, Scoliosis)', meaning: 'Spine curve distortions: **Kyphosis** (excess upper round "hunchback" from slumping!); **Lordosis** (excessive sway hollow lower back); **Scoliosis** (S/C-shaped sideways spine bend often worsened by carrying overloaded 1-shoulder schoolbags!).' },
    ],
    formulas: [
      { label: 'Smart Exercise Prescription Rule (FITT Principle)', expression: 'Frequency (3–5 days/wk)  |  Intensity (Sweaty Talk-Test!)  |  Time (30–60 mins)  |  Type (Aerobic + Flexibility + Strength)', notes: 'Wait: Teenagers ages 13–18 should average ~60 mins active movement daily + **8–10 Hours Sleep Nightly!**' },
      { label: 'Safe Heavy Lifting Spine Formula', expression: 'Feet Shoulder-Wide ─▶ Bend Hips & KNEES (Straight Neutral Back!) ─▶ Hug Load Close to Belly ─▶ Drive Up With Thighs!', notes: 'Rounding the lower back forward multiplies disc compression forces dangerously by 5×–10×!' },
    ],
    sections: [
      {
        heading: 'Fitness Conditioning, Warm-Up Safety & Sleep Recovery Science',
        paragraphs: [
          'Every strong exercise session builds smoothly through **3 Safe Phases**: **1. Warm-Up (5–10 mins)** light brisk march & dynamic shoulder/ankle circles raising muscle blood flow cleanly BEFORE straining; **2. Main Workout** pairing rhythmic **Aerobic** heart stamina (brisk jogging, skipping, football) with gentle bodyweight resistance (push-ups, planks, squats) and joint **Flexibility**; **3. Cool-Down & Static Stretch** letting pooling leg blood return smoothly to the heart so runners never faint dizzy right past the finish line!',
          'Remember: **muscles do NOT grow inside gyms—they rebuild and grow stronger ONLY during REST & SLEEP!** Sleep-deprived teens pulling 2 A.M. phone marathons suffer plummeting **Growth Hormone**, muddled short-term memory retention, irritable moods, sluggish reflexes, and cravings for fatty junk snacks! Switch screens off cleanly **45 mins before bed** in cool dark airy rooms targeting **8–9 hours nightly**!',
        ],
      },
      {
        heading: 'Protecting Spine Mechanics & Preventing School Postural Defects',
        paragraphs: [
          'Look sideways at a healthy human spine: gentle **S-curves** absorb walking shock gracefully! Sadly, slumping head-forward over tiny mobile phones ("Text Neck" puts ~20 kg extra torque onto cervical vertebrae!), slouching sideways over low school desks, or hauling **heavy textbook backpacks strapped awkwardly over ONE single shoulder** bends growing spines steadily into **Kyphosis (round hunchback)**, **Lordosis (deep sway belly-out)**, or **Scoliosis (lateral sideways twist)**!',
          'Guard your lifelong frame cleanly right now: adjust study chair height so **feet stay flat on floor, knees 90°, screen/book lifted near eye comfort**, wear **BOTH padded backpack straps** snugly centered high over both shoulders (pack weight < 10–15% of body weight!), alternate seated reading with **5-minute walk/stretch breaks every 50 mins**, and sleep on firm supportive mattresses without stacked mountainous pillows!',
        ],
      },
    ],
    typesList: [
      { name: 'Health-Related Fitness', description: 'Cardiovascular stamina, Muscular strength, Muscular endurance, Joint flexibility, Healthy fat/muscle composition.', example: '30-min steady jog + sit-and-reach hamstring stretch.' },
      { name: 'Rest, Relaxation & Sleep', description: 'Passive deep sleep repair (8–9 hrs/night for teens) plus active recreation (calm walking, stretching, hobbies).', example: 'No blue-light phones 45 mins before bed for deep REM consolidation.' },
      { name: 'Postural Curve Deviations', description: 'Kyphosis (excess upper round), Lordosis (hollow lumbar), Scoliosis (lateral C/S bend), Flat Foot (collapsed arch).', example: 'Switching from 1-strap heavy tote to 2-strap padded school backpack.' },
    ],
    characteristics: [
      'True fitness balances heart-lung stamina, flexible joints, and postural core muscles rather than giant stiff biceps alone.',
      'Deep Non-REM sleep heals cellular damage & immune cells; REM dream sleep cements studied school memory!',
      'Good sitting posture keeps ear-shoulder-hip stacked smoothly vertical while lower back rests supported.',
      'Early postural tilts during teenage growth years reverse nicely through targeted core stretches & habit correction.',
    ],
    advantages: [
      'Regular aerobic fitness slashes future hypertension, obesity, anxiety, and Type-2 diabetes sharply.',
      'Full 8–9 hour sleep boosts classroom memory recall and athletic reaction speed dramatically.',
      'Correct ergonomic sitting and two-strap carrying prevent chronic lifetime sciatica & neck pain.',
    ],
    disadvantages: [
      'Launching explosive sprints cold without warming up tears hamstrings and strains Achilles tendons fast.',
      'Over-training daily without rest days causes stress fractures, fatigue, and lowered immunity ("Burnout").',
      'Ignoring early sideways shoulder asymmetry in growing teens allows structural Scoliosis to stiffen permanently.',
    ],
    table: {
      title: 'Postural Deformities & Exercise-Sleep Balance Chart',
      headers: ['Condition / Concept', 'Visual / Physiological Feature', 'Common Cause & Smart Correction'],
      rows: [
        ['Kyphosis (Round Back)', 'Exaggerated backward upper-spine curve ("hunch")', 'Slumping at low desks / "text neck" -> Pull shoulders back + desk height fix'],
        ['Lordosis (Sway Back)', 'Deep inward hollow lower-spine curve sticking belly out', 'Weak abs + high heels -> Plank core strengthening & flat shoes'],
        ['Scoliosis (Lateral Curve)', 'Sideways S/C spine tilt; uneven shoulder/hip heights', 'Heavy 1-shoulder bags / leaning -> Double-strap backpack + ortho check'],
        ['Aerobic Endurance', 'Steady rhythmic activity using continuous O₂ (20+ mins)', 'Jogging/skipping/swimming 3–5× weekly strengthens heart stroke volume'],
        ['Adequate Sleep (8–9 hrs)', 'Uninterrupted Non-REM tissue repair + REM memory lock', 'Dark cool quiet bedroom; shut bright phones 45 mins prior!'],
      ],
    },
    diagram: {
      title: 'Plumb-Line Good Standing Posture vs Postural Deviations',
      ascii:
        '   IDEAL PLUMB LINE:   Ear ──▶ Shoulder ──▶ Hip ──▶ Ankle (Clean Vertical Stack!)\n' +
        '   KYPHOSIS:           Head & Upper Back Curved Round Forward!\n' +
        '   LORDOSIS:           Lower Back Pushed Deeply Hollow & Belly Out!\n' +
        '   SCOLIOSIS:          Spine Bends Sideways Left/Right Viewed From Behind!',
      description: 'Checking vertical Ear–Shoulder–Hip alignment side-on and level shoulders back-on spots early tilts cleanly.',
    },
    workedExamples: [
      {
        problem: 'During an inter-house 1500m race, Bayo jogs straight to the finish tape and collapses abruptly lying flat still onto hot grass—seconds later turning pale dizzy! Explain physiologically why sudden stopping caused dizziness and what **Cool-Down** protocol prevents it.',
        steps: [
          '1. During vigorous running, dilated wide leg arteries pump massive blood downward; contracting calf muscles act as the secondary **"muscle pump"** squeezing venous blood back up toward the heart!',
          '2. Stopping dead abruptly shuts off the calf squeeze while dilated leg veins remain wide open—blood pools downward briefly (**Venous Pooling**), starving the brain temporarily of blood pressure!',
          '3. Cure: Keep walking gently for **3–5 mins + light static stretches** as Cool-Down so heart rate and vessels taper smoothly!',
        ],
        answer: 'Abrupt stoppage stops leg muscle pumping causing temporary Venous Pooling & low brain blood pressure; walk slowly 3–5 mins to cool down safely.',
      },
      {
        problem: 'Funke weighs 50 kg and stuffs 11 kg of heavy textbooks into a fashionable single-strap shoulder tote slung strictly on her RIGHT shoulder every morning. Identify TWO postural risks and fix her carry rule cleanly.',
        steps: [
          '1. Weight limit breach: 11 kg is **22%** of her 50 kg body weight (safe ergonomic ceiling is strictly **≤ 10–15%**, i.e., max 5–7.5 kg!).',
          '2. Unbalanced single-shoulder pull tilts thoracic vertebrae sideways chronically—inviting **Scoliosis** and chronic neck spasm!',
          '3. Fix: Leave unused texts in lockers, keep pack ≤ 7 kg max, and switch cleanly to a padded **two-strap ergonomic backpack** worn symmetrically!',
        ],
        answer: 'Excess weight (22% vs ≤15% ceiling) + single-strap asymmetry risk Scoliosis; trim pack ≤ 7.5 kg and wear BOTH shoulder straps evenly.',
      },
    ],
    keyPoints: [
      'Physical fitness combines Health-Related traits (stamina, strength, flexibility, composition) and Skill-Related agility/balance/speed.',
      'Follow the FITT principle cleanly (Frequency, Intensity, Time, Type) and ALWAYS include both Warm-Up and Cool-Down walks.',
      'Teens need 8–9 hours of dark screen-free sleep nightly for Growth Hormone muscle repair (Non-REM) and academic memory locking (REM).',
      'Maintain crisp vertical Ear–Shoulder–Hip alignment when standing/sitting and bend knees—not spines!—when lifting loads.',
      'Prevent Kyphosis, Lordosis, and Scoliosis early via ergonomic desk heights and symmetrical two-strap backpacks ≤ 15% of body weight.',
    ],
    topicSummary:
      'Harmonizing structured aerobic/strength conditioning with 8–9 hour restorative sleep and balanced ergonomic posture builds lifelong stamina, sharp exam focus, and a pain-free spine.',
    practiceQuestions: [
      { question: 'Differentiate between Health-Related Physical Fitness and Skill-Related Physical Fitness, giving two components of each.', answer: 'Health-Related promotes disease resilience & daily function (Cardiorespiratory Endurance, Flexibility, Muscular Strength); Skill-Related sharpens sports performance (Agility, Balance, Coordination, Speed, Reaction Time).', explanation: 'Vital distinction.' },
      { question: 'Explain what the four letters in the FITT exercise formula stand for.', answer: 'Frequency (days/week), Intensity (effort level), Time (duration), and Type (mode of exercise).', explanation: 'Structured workout planning.' },
      { question: 'Why is skipping the Cool-Down walk immediately after a hard 800 m sprint risky for athletes?', answer: 'Sudden stopping halts calf venous pumping while leg vessels remain wide open—causing temporary blood pooling downward and dizzy fainting.', explanation: 'Keep moving gently.' },
      { question: 'Compare the primary restorative work done during Non-REM deep sleep versus REM dream sleep.', answer: 'Deep Non-REM sleep triggers physical tissue repair, immune boost, and Growth Hormone release; REM sleep organizes, integrates, and locks learned daily memories.', explanation: 'Both needed nightly.' },
      { question: 'Distinguish cleanly among Kyphosis, Lordosis, and Scoliosis.', answer: 'Kyphosis = excessive upper-back rounding ("hunchback"); Lordosis = deep inward sway curve of lower back; Scoliosis = abnormal sideways S/C bend viewed from behind.', explanation: 'Spinal alignment defects.' },
      { question: 'State the maximum safe ergonomic weight rule for a secondary student’s backpack.', answer: 'No heavier than 10%–15% of the student’s own body weight, worn snugly across BOTH padded shoulder straps.', explanation: 'Protects growing spines.' },
    ],
  },
  {
    id: 'sss-health-ed-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'First Term',
    order: 7,
    title: 'Growth, Puberty & Adolescence',
    summary: 'Distinguishing Quantitative Growth vs Qualitative Development; Endocrine Pituitary-Gonadal Trigger of Puberty; Primary vs Secondary Sex Characteristics in Boys & Girls; Emotional/Social Identity & Safe Reproductive Health Awareness.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Somewhere between ages 9 and 16, voices suddenly crack mid-sentence, jeans shrink 5 cm shorter overnight, hidden acne dots forehead T-zones, and emotions swing faster than Harmattan breezes! This thrilling bridge between childhood and adulthood—**Puberty & Adolescence**—runs automatically on tiny **Pituitary & Gonadal Hormones** turning girls and boys into healthy young adults ready for principled maturity.',
    definitions: [
      { term: 'Growth vs Development', meaning: 'Growth = measurable **quantitative** physical increase in height (cm), weight (kg), and cell numbers; Development = progressive **qualitative** refinement of motor coordination, abstract reasoning, and emotional maturity!' },
      { term: 'Adolescence vs Puberty', meaning: 'Adolescence = entire psychological, social, and physical transition decade roughly ages **10–19**; Puberty = specific biological milestone when endocrine glands mature reproductive organs capable of fertility.' },
      { term: 'Pituitary Gland ("Master Switch")', meaning: 'Pea-sized gland beneath the brain releasing FSH & LH hormones to awaken **Ovaries (Estrogen & Progesterone)** in girls and **Testes (Testosterone)** in boys!' },
      { term: 'Menarche & Menstrual Cycle (~28 days)', meaning: 'First menstrual period signaling healthy uterine readiness (~10–15 yrs); monthly cycle builds nutrient lining, releases an egg (**Ovulation ~Day 14**), and sheds smoothly if unfertilized.' },
      { term: 'Secondary Sex Characteristics', meaning: 'Visible physical changes distinguishing maturing adults—voice deepening, facial hair & broad shoulders (Testosterone); breast budding, wider pelvis & curves (Estrogen); underarm/pubic hair in both!' },
    ],
    formulas: [
      { label: 'Puberty Endocrine Cascade', expression: 'Hypothalamus ─▶ Pituitary (FSH & LH) ─▶  GIRLS: Ovaries (Estrogen)  |  BOYS: Testes (Testosterone)', notes: 'Exact trigger timing varies smoothly across healthy teens (girls commonly sprout 1–2 years earlier than boys!).' },
      { label: 'Three Balanced Pillars of Adolescent Maturity', expression: 'Biological Change (Body)  +  Cognitive Abstract Reason (Mind)  +  Values & Self-Control (Character/Future Goals)', notes: 'Bodies often mature reproductively YEARS before emotional patience and careers are ready—demanding wise boundaries!' },
    ],
    sections: [
      {
        heading: 'How Puberty Transforms Boys and Girls Smoothly',
        paragraphs: [
          'Never panic if classmates sprout taller six months ahead of you—normal puberty onset spans ages **8–14 in girls** and **9–15 in boys**! Triggered cleanly by pituitary hormones, **Girls** typically notice breast budding (*thelarche*), sudden growth spurt, widening hip bones for future healthy childbirth, clear healthy discharge, and **Menarche** (first monthly period—perfectly normal, healthy, and NEVER "dirty" or shameful!). Note early teenage cycles often run mildly irregular for the first 12–18 months before settling cleanly.',
          '**Boys** experience testicular/penile growth, muscular shoulder widening, Adam’s apple larynx growth causing hilarious brief "voice breaks" before deepening nicely, facial & chest hair, and occasional normal involuntary night **Nocturnal Emissions ("Wet Dreams")**! Both sexes activate oily **sebaceous glands** (keep faces gently cleansed twice daily—**NEVER squeeze pimples**, which forces infection deep into permanent scars!) and sweat apocrine glands requiring clean daily showers.',
        ],
      },
      {
        heading: 'Navigating Adolescent Emotions, Peer Pressure & Healthy Boundaries',
        paragraphs: [
          'Puberty reshapes **how teenagers think and feel** just as dramatically as shoe sizes! The brain’s reasoning prefrontal cortex still matures into the early twenties while social peer approval feels intensely magnetic—making teens brilliant idealistic inventors yet sensitive to awkward teasing or risky dares! Practice **Assertive Refusal Skills** calmly around bullying, vaping/substance pressure, and premature sexual risk: *"No thanks, I protect my focus and health."* Seek accurate science answers from parents, school guidance counsellors, and biology clinics rather than scary internet myths!',
        ],
      },
    ],
    typesList: [
      { name: 'Physical Puberty Milestones', description: 'Height growth spurt, body composition shift, primary sex organ maturation, secondary voice/hair/breast changes.', example: 'Girls peaking in height shortly before/around Menarche; boys surging strongly at 13–15.' },
      { name: 'Cognitive & Social Growth', description: 'Abstract hypothetic reasoning, identity quest ("Who am I?"), stronger empathy & peer friendships.', example: 'Debating ethical community solutions fluently in school clubs.' },
      { name: 'Puberty Hygiene & Acne Care', description: 'Gentle non-scrub pH soap on T-zone acne (zero squeezing!), fresh sanitary pads 4–6 hrs, non-shamed privacy.', example: 'Carrying spare discreet pad & clean underwear comfortably in school bag.' },
    ],
    characteristics: [
      'Growth rates surge rapidly in infancy and again cleanly during the Adolescent Growth Spurt.',
      'Girls typically begin their adolescent height surge 1.5–2 years ahead of same-age boys.',
      'Temporary clumsy limb gangliness happens naturally when long arm/leg bones stretch faster than muscle coordination!',
      'Early menstrual cycles and nocturnal emissions are 100% healthy physiological milestones.',
    ],
    advantages: [
      'Accurate scientific puberty education erases needless terror at first menstruation or voice cracks.',
      'Channeling surging teenage physical energy into sports, music, coding, and crafts builds soaring confidence.',
      'Healthy parent-teen trust conversations shield adolescents strongly against abuse, teen pregnancy, and peer coercion.',
    ],
    disadvantages: [
      'Squeezing inflamed teen acne pushes bacteria deeper, scarring permanent dark pockmarks across cheeks!',
      'Uninformed myths shaming menstruating girls cause painful school absenteeism and unsafe unhygienic rag use.',
      'Succumbing to peer pressure around early sexual risks, smoking, or reckless driving creates life-altering regrets.',
    ],
    table: {
      title: 'Physical & Endocrine Changes During Healthy Puberty',
      headers: ['Feature', 'Girls (Estrogen / Progesterone Driven)', 'Boys (Testosterone Driven)'],
      rows: [
        ['Typical Onset Window', 'Ages 8–13 years (Growth spurt earlier!)', 'Ages 9–15 years (Growth spurt slightly later!)'],
        ['Primary Maturation', 'Ovaries, uterus, ova release (Menarche / Periods)', 'Testes sperm production, occasional nocturnal emissions'],
        ['Secondary Frame', 'Breast development, rounded wider pelvic hips', 'Broadened muscular shoulders, Adam’s apple / deeper voice'],
        ['Shared Changes', 'Pubic & underarm hair, active apocrine sweat, oily sebaceous skin (acne)', 'Pubic & underarm hair, facial hair, active sweat/oil glands'],
        ['Core Support Needed', 'Iron/calcium foods, clean sanitary pads, reassurance', 'High protein/calories, sports channel, honest skincare advice'],
      ],
    },
    diagram: {
      title: 'Normal Puberty Endocrine Chain (Hypothalamus -> Pituitary -> Gonads)',
      ascii:
        '   [ Brain Hypothalamus ] ─▶ [ Pituitary Gland (FSH + LH) ]\n' +
        '                                      │\n' +
        '                 ┌────────────────────┴────────────────────┐\n' +
        '                 ▼                                         ▼\n' +
        '      [ Ovaries (Estrogen) ]                    [ Testes (Testosterone) ]\n' +
        '     (Curves, Menarche, Height)                (Deep Voice, Muscle, Height)',
      description: 'Hormonal messengers coordinate timely maturation silently from the base of the brain.',
    },
    workedExamples: [
      {
        problem: 'Distinguish cleanly between **Growth** and **Development** using an adolescent athlete as your example.',
        steps: [
          '1. **Growth (Quantitative physical size)**: Measuring height jumping +9 cm in one year from 158 cm to 167 cm and gaining +5 kg muscular mass.',
          '2. **Development (Qualitative functional skill)**: Learning complex tactical basketball passes, calm teamwork under scoreboard stress, and abstract logical study planning!',
        ],
        answer: 'Growth measures quantitative physical size (cm/kg); Development describes qualitative functional, cognitive, and emotional refinement.',
      },
      {
        problem: 'A 13-year-old student feels deeply embarrassed by forehead pimples and squeezes every white bump hard before school while washing with harsh laundry bar soap. Advise TWO healthier skincare fixes.',
        steps: [
          '1. Explain cause calmly: Hormonal oil surge plus dead cells plug hair pores cleanly—squeezing ruptures walls downward spreading inflammation and permanent dark scars!',
          '2. Fix: Wash gently twice daily with lukewarm water + mild facial soap (no harsh scrubbing or laundry soap!), blot softly dry, use gentle over-the-counter salicylic/benzoyl gel if needed, and keep oily hands off chin!',
        ],
        answer: 'Stop squeezing (prevents scarring infection!) and replace harsh laundry bars with gentle twice-daily mild washing.',
      },
    ],
    keyPoints: [
      'Growth tracks quantitative physical expansion (height/weight); Development reflects qualitative skill, reasoning, and emotional maturity.',
      'Adolescence (~10–19 yrs) spans Puberty—triggered safely by Pituitary FSH/LH awakening Ovaries (Estrogen) and Testes (Testosterone).',
      'Boys and girls develop naturally across broad normal age ranges; girls generally sprout earlier than boys.',
      'Menstruation and occasional nocturnal emissions are healthy normal signs—never causes for fear or stigma.',
      'Care gently for acne without squeezing, practice firm assertive refusal around peer pressure, and consult trusted mentors/clinics cleanly.',
    ],
    topicSummary:
      'Understanding the endocrine biology, physical variability, and emotional transitions of puberty equips adolescents to embrace growth confidently, safeguard reproductive hygiene, and resist harmful peer pressure.',
    practiceQuestions: [
      { question: 'Distinguish cleanly between human Growth and human Development.', answer: 'Growth refers to measurable quantitative physical increases (height, weight, organ size); Development refers to qualitative progression in physical coordination, intellect, and emotional maturity.', explanation: 'Quantity vs quality.' },
      { question: 'Name the master brain endocrine gland that triggers Puberty and the two main hormones produced in female Ovaries vs male Testes.', answer: 'Pituitary gland (releasing FSH & LH); Ovaries produce Estrogen & Progesterone; Testes produce Testosterone.', explanation: 'Hypothalamus-Pituitary-Gonad axis.' },
      { question: 'List three Secondary Sex Characteristics appearing commonly in adolescent boys and three in adolescent girls.', answer: 'Boys: deepening voice/Adam’s apple, facial/chest hair, broadened muscular shoulders; Girls: breast development, widening hips, smoother body contours (both grow underarm/pubic hair).', explanation: 'Hormone-driven shaping.' },
      { question: 'What is "Menarche" and what approximate age window is completely healthy for it to start?', answer: 'A girl’s very first menstrual period; normal healthy onset spans roughly ages 9 to 15 years depending on genetics and nutrition.', explanation: 'Normal variation.' },
      { question: 'Why should adolescents NEVER pick or squeeze facial acne pimples sharply with bare fingernails?', answer: 'Ruptures swollen oil-pore walls beneath skin, pushing bacteria deeper into dark scars and spreading secondary infection.', explanation: 'Gentle mild wash only.' },
      { question: 'Why are teenage years considered high-risk for peer pressure despite growing physical strength?', answer: 'Emotional impulse sensitivity and desire for peer belonging mature ahead of the brain’s calm long-term risk-evaluating prefrontal cortex.', explanation: 'Practice firm boundary refusal.' },
    ],
  },
  {
    id: 'sss-health-ed-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'First Term',
    order: 8,
    title: 'Vision, Hearing & Dental Protection',
    summary: 'Anatomy & Protection of the Eye (Cornea, Lens, Retina, Myopia vs Hypermetropia & Glaucoma/Trachoma Hygiene), Ear Mechanics (Outer/Middle Ossicles/Inner Cochlea, Safe Wax Care & Noise Decibel Protection), and Lifelong Dental Prevention.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Think how silently three tiny bad habits rob millions of eyesight, sharp hearing, and painless smiles: **poking cotton swabs deep inside ear canals**, **squinting over tiny phones under pitch-black bedsheets**, and **cracking hard bones or bottle caps straight between front teeth**! Protecting our delicate **Eyes, Ears, and Permanent Teeth** keeps sensory windows razor-sharp throughout a century of living.',
    definitions: [
      { term: 'Myopia vs Hypermetropia', meaning: 'Myopia (Short-sightedness) focuses distant board text blurrily IN FRONT of retina -> fixed via concave diverging glasses; Hypermetropia (Long-sightedness) focuses near textbook text BEHIND retina -> fixed via convex converging glasses!' },
      { term: 'Trachoma & Glaucoma Awareness', meaning: 'Trachoma = infectious blindness prevented cleanly by regular face washing & zero shared dirty eye towels; Glaucoma = silent rising eye fluid pressure damaging optic nerves invisibly ("thief of sight" -> caught via routine eye exams!).' },
      { term: 'Three Ear Divisions', meaning: 'Outer Ear (Pinna & Canal + Eardrum), Middle Ear (air-filled box holding 3 tiny amplification bones **Malleus, Incus, Stapes** + Eustachian balance tube!), Inner Ear (fluid spiral **Cochlea** for hearing + **Semicircular Canals** for balance!).' },
      { term: 'Eustachian Tube & Cerumen (Earwax)', meaning: 'Earwax traps dust & insects safely moving gradually outward automatically (NEVER dig with matchsticks/pins!); Eustachian tube equalizes air pressure safely between throat & middle ear!' },
      { term: 'Decibel Noise Hazard (NIHL)', meaning: 'Permanent painless destruction of delicate Cochlear hair cells caused by loud blaring speakers or 100%-volume earphones (>85 dB continuously)!' },
    ],
    formulas: [
      { label: 'Corrective Lens Memory Pair ("My Concave Near vs Hyper Convex Far")', expression: 'MYOPIA (Can’t See Far Board!) = CONCAVE (Diverging)   |   HYPERMETROPIA (Can’t Read Near!) = CONVEX (Converging)', notes: 'Always get genuine optometrist prescriptions rather than buying random roadside spectacles!' },
      { label: 'Safe Earphone Rule (60 / 60 Rule)', expression: 'Keep Personal Earbud Volume ≤ 60% Max  for  ≤ 60 Minutes Continuous Stretch (Zero Cotton Buds Inside Canal!)', notes: 'Once tiny cochlear hair cells bend snapped by loud music, they NEVER grow back!' },
    ],
    sections: [
      {
        heading: 'Guarding Sharp Vision: Optics, Hygiene & Eye Trauma Safety',
        paragraphs: [
          'Trace light entering your eye smoothly: clear curved **Cornea** bends light rays gently through the **Pupil** (iris shutter adjusting brightness!) onto the flexible **Lens**, focusing crisp upside-down scenes cleanly back onto light-sensitive **Retina** rods (dim night vision) and cones (vivid daytime colour!), carried via the **Optic Nerve** to your brain!',
          'Defend eyesight daily with five golden habits: **1.** Read exclusively under steady glare-free light (**never** stare closely into bright phones inside pitch-dark rooms!); **2.** Never rub gritty dust/chemicals across your eye (**flush gently upward with copious cool clean water** instead!); **3.** Never share eye handkerchiefs, contact lenses, or eyeliner sticks (**stops sticky bacterial Conjunctivitis / "Apollo" & blinding Trachoma** cleanly!); **4.** Eat rich Vitamin A & green antioxidants (carrots, pawpaw, ugu); and **5.** Wear clear protective **Safety Goggles** cleanly whenever grinding metal, chopping firewood, or mixing harsh lab/bleach liquids!',
        ],
      },
      {
        heading: 'Guarding Delicate Hearing & Protecting Permanent Tooth Enamel',
        paragraphs: [
          'Look inside your **Ear**: sound waves funnel down the canal vibrating the paper-thin **Eardrum (Tympanic Membrane)**, rocking three miniature middle-ear bones (**Hammer/Malleus, Anvil/Incus, Stirrup/Stapes**) against the spiral **Cochlea** fluid where microscopic hair cells translate rhythm straight into music and speech! Watch two common tragedies: **1.** Jamming cotton Q-tips, feather shafts, or hairpins inside ear canals packs sticky **Earwax** deeper right against the eardrum—or **punctures the eardrum violently**! Wipe ONLY the outer visible fold gently with a clean damp cloth (**"Nothing smaller than your elbow belongs inside your ear canal!"**). **2.** Blasting deafening generator/club speakers or high-volume earbuds silently kills cochlear nerves permanently—obey the **60/60 rule** cleanly and treat childhood throat/ear aches swiftly before middle-ear pus swells!',
          'Seal sensory care cleanly with lifelong **Teeth Protection**: permanent adult teeth NEVER grow a third set! Never abuse teeth as pliers—ban cracking hard ice blocks, hard palm-kernel nuts, or steel bottle caps between front incisors, wear mouthguards during contact boxing/rugby, floss cleanly, and schedule painless 6-monthly dental scale-and-polish checkups!',
        ],
      },
    ],
    typesList: [
      { name: 'Refractive & Infectious Eye Protection', description: 'Concave lenses (Myopia), Convex (Hypermetropia), Astigmatism cylinders; zero shared towels stopping Conjunctivitis ("Apollo").', example: 'Sitting closer to board until getting properly measured concave spectacles.' },
      { name: 'Outer/Middle/Inner Ear Care', description: 'Outer canal natural self-cleaning; Eustachian pressure balance (swallowing cleanly on hilly climbs!); Cochlear noise volume limits.', example: 'Obeying 60/60 earphone cap + zero matchstick digging!' },
      { name: 'Mechanical & Chemical Tooth Shield', description: 'No bottle-cap biting, soft fluoride 2-min brushes, dental mouthguards in contact sports.', example: 'Using bottle opener tool instead of chipping front incisor enamel!' },
    ],
    characteristics: [
      'Earwax (Cerumen) is protective antimicrobial self-cleaning lubricant moving slowly outward by jaw chewing motion.',
      'Ringing buzzing noise ("Tinnitus") right after loud concerts warns that fragile cochlear sensory hairs just suffered trauma!',
      'Permanent adult enamel cannot regenerate once cracked or acid-etched into deep cavities.',
      'Routine comprehensive eye pressure exams catch silent Glaucoma years before central reading vision fails.',
    ],
    advantages: [
      'Respecting the 60/60 audio cap and "elbow rule" prevents avoidable adult deafness and perforated eardrums.',
      'Prompt clean water rinsing after lime/detergent eye splashes saves corneas before permanent chemical scarring.',
      'Early dental sealants & painless routine checkups avoid terrifying root-canal extractions.',
    ],
    disadvantages: [
      'Pouring mystery urine, herbal pepper water, or battery fluids into red eyes (harmful folk quackery!) causes instant irreversible blindness!',
      'Ignoring swollen sore throats allows bacteria to climb the short Eustachian tube triggering agonizing *Otitis Media* middle-ear infections!',
      'Untreated periodontal gum tartar loosens even completely cavity-free adult teeth gradually.',
    ],
    table: {
      title: 'Sensory Organs Protection Summary (Eyes, Ears & Teeth)',
      headers: ['Organ / Part', 'Key Function', 'Serious Self-Inflicted Hazard', 'Lifelong Safe Guard'],
      rows: [
        ['Cornea & Lens (Eye)', 'Focuses crisp images onto Retina', 'Dark-room phone strain, toxic eye drops, grinding dust', 'Bright glare-free lamp, clean water eye wash, safety goggles'],
        ['Eardrum & Canal', 'Collects & vibrates sound waves', 'Cotton buds, hairpins, matchsticks puncturing membrane!', 'Wipe ONLY outer ear gently; doctors flush hard wax safely!'],
        ['Cochlea (Inner Ear)', 'Converts fluid wave into nerve sound', '>85 dB loud earbuds, concerts, nearby fireworks', '60/60 rule (≤60% volume, ≤60 mins) + ear protection!'],
        ['Enamel & Dentine', 'Crushes & grinds nutritious food', 'Cracking nuts/bottles, acid sweets, skipped night brush', 'Soft fluoride brush 2×/day, bottle opener tool, sport mouthguard'],
      ],
    },
    diagram: {
      title: 'How Concave vs Convex Lenses Correct Blurry Vision',
      ascii:
        '   MYOPIA (Long Eye: Focuses TOO EARLY!) ─▶ [ Concave )( Lens ] ─▶ Focuses ON Retina!\n' +
        '   HYPERMETROPIA (Short Eye: Too LATE!)   ─▶ [ Convex () Lens ]  ─▶ Focuses ON Retina!',
      description: 'Precision lens curvature redirects incoming rays squarely onto retinal fovea.',
    },
    workedExamples: [
      {
        problem: 'Tunde’s ear feels slightly muffled, so he twists a sharp toothpick wrapped in cotton wool deep inside his ear canal—suddenly feeling stabbing pain and seeing a tiny streak of blood! Identify the structure likely pierced and state the golden medical rule he broke.',
        steps: [
          '1. Structure injured: The paper-thin **Tympanic Membrane (Eardrum)** guarding the end of the short ~2.5 cm ear canal!',
          '2. Golden Rule violated: **Never insert sharp sticks, toothpicks, or cotton swabs inside the ear canal**—swabs shove wax backward like ramrods and risk tearing eardrums permanently! Seek gentle warm medical ear-drop/syringing instead.',
        ],
        answer: 'Pierced/scratched the Eardrum (Tympanic Membrane); obey "nothing smaller than your elbow inside ear canals" and visit clinics for safe wax softening.',
      },
      {
        problem: 'Which lens shape fixes **Myopia (short-sighted student who sees phone text crisp close-up yet blurs distant classroom chalkboards)**—and explain optically WHY it works!',
        steps: [
          '1. In Myopia, the eyeball is slightly too long (or lens too strong), converging distant parallel light rays **IN FRONT of the Retina**.',
          '2. Placing a **Concave (Diverging)** spectacle lens gently spreads incoming rays slightly outward first so the eye’s lens lands them squarely BACK ONTO the Retina!',
        ],
        answer: '**Concave (Diverging) Lens** diverges rays outward slightly before entry so distant board text focuses cleanly onto the retina.',
      },
    ],
    keyPoints: [
      'Protect Eyes from dark-room screen glare, flying workshop sparks (wear goggles!), shared eye cloths ("Apollo"/Trachoma), and dangerous folk quack drops.',
      'Correct Myopia (far blur) with Concave lenses and Hypermetropia (near blur) with Convex lenses prescribed by qualified optometrists.',
      'Keep ALL pins, matchsticks, and cotton swabs strictly OUT of ear canals—wipe outer ear gently and protect Cochlear hairs using the 60/60 earphone cap.',
      'Balance ear pressure across mountain drives/flights smoothly via swallowing/yawning through the Eustachian tube.',
      'Protect non-regenerating adult Teeth by refusing to crack bottle caps/hard nuts, wearing sport mouthguards, and brushing gently at bedtime.',
    ],
    topicSummary:
      'Safeguarding the delicate optics of the eye, the tympanic and cochlear precision of the ear, and permanent tooth enamel shields vital lifelong sensory and nutritional independence.',
    practiceQuestions: [
      { question: 'Differentiate between Myopia and Hypermetropia and name the spectacle lens correcting each.', answer: 'Myopia (short-sightedness: near clear, distant blurred) uses Concave diverging lenses; Hypermetropia (long-sightedness: distant clear, near strained) uses Convex converging lenses.', explanation: 'Shifts focus onto retina.' },
      { question: 'Name the three miniature middle-ear bones (ossicles) connecting the Eardrum smoothly to the Inner Ear Cochlea.', answer: 'Malleus (Hammer), Incus (Anvil), and Stapes (Stirrup).', explanation: 'Tiny mechanical sound amplifiers.' },
      { question: 'Why is cleaning ear canals regularly with cotton swabs or matchsticks strongly discouraged by doctors?', answer: 'Pushes protective earwax deeper into packed rock plugs against the eardrum and risks puncturing the delicate tympanic membrane permanently.', explanation: 'Ears self-clean outward.' },
      { question: 'Explain the "60/60 Rule" for young people listening to music through personal earphones.', answer: 'Keep player volume strictly at or below 60% maximum capacity for no more than 60 continuous minutes before resting ears—preventing permanent cochlear hair damage.', explanation: 'Beats irreversible noise deafness.' },
      { question: 'State three harmful practices that accelerate premature tooth cracking or erosion.', answer: 'Biting open metal bottle caps or cracking hard palm nuts/bones with teeth, constant between-meal sugary grazing, and hard horizontal brushing.', explanation: 'Enamel never regrows.' },
      { question: 'What immediate emergency action saves eyesight best if liquid detergent or lime accidentally splashes straight into a student’s eye?', answer: 'Hold eyelids gently open and flush continuously with copious cool clean flowing water for 15+ minutes while seeking prompt eye clinic care—never rub or add herbal brews!', explanation: 'Dilutes caustic chemical fast.' },
    ],
  },
];
