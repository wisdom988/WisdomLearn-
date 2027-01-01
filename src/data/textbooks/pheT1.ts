import type {ExtraSubjectTopic} from '../../types';

export const PHE_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-phe-t1-s1',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'First Term',
    order: 1,
    title: 'Physical Fitness & Athletics',
    summary: 'Connecting active movement, stamina, strength, and basic track-and-field athletics to lifelong energy, growth, and mental sharpness.',
    readMinutes: 9,
    introduction:
      'Your body was built to run, jump, lift, stretch, and play—not sit glued to a screen all day! **Physical fitness and athletics** strengthen your heart, sharpen your brain during exams, and build unstoppable confidence on and off the field.',
    definitions: [
      { term: 'Physical Fitness', meaning: 'The body’s ability to carry out daily work and play vigorously **without tiring unduly**, leaving energy for emergencies.' },
      { term: 'Athletics', meaning: 'Organized competitive sports grouped into **Track Events** (running/walking) and **Field Events** (jumping and throwing).' },
      { term: 'Warm-Up', meaning: '5–10 minutes of light jogging and dynamic movement raising heart rate and muscle temperature **before** vigorous sport.' },
      { term: 'Cool-Down', meaning: 'Gentle walking and static stretching **after** exercise to restore normal breathing and prevent muscle soreness.' },
      { term: 'Stamina (Endurance)', meaning: 'Ability of the heart, lungs, and muscles to keep working steadily over a long period.' },
      { term: 'Flexibility', meaning: 'Ability of joints and muscles to bend and stretch smoothly across their full range of motion.' },
    ],
    formulas: [
      { label: 'Safe Workout Formula', expression: 'Warm-Up (5–10 min)  →  Main Activity / Athletics  →  Cool-Down & Water (5 min)', notes: 'Skipping warm-up is the #1 cause of pulled hamstrings and ankle sprains!' },
    ],
    notes: [
      'Even **60 minutes** of joyful daily movement (football, skipping rope, brisk walking, dancing) dramatically boosts mood, sleep, and memory!',
    ],
    sections: [
      {
        heading: 'How Track and Field Events Differ',
        paragraphs: [
          '**Track events** run against the clock on a marked oval track (100 m sprint, relays, 800 m, hurdles). **Field events** measure **height or distance**—jumps like Long Jump & High Jump, and throws like Shot Put, Discus, & Javelin.',
        ],
      },
      {
        heading: 'Why Students Need Physical Fitness',
        paragraphs: [
          'Regular movement strengthens bones during teenage growth spurts, pumps extra oxygen to the brain for better concentration, prevents early obesity and heart disease, and releases stress-relieving endorphins.',
        ],
      },
    ],
    typesList: [
      { name: 'Sprint Track Events', description: 'Short explosive speed races: 100 m, 200 m, 400 m, and 4×100 m relay.' },
      { name: 'Middle & Long Distance', description: 'Paced endurance runs: 800 m, 1,500 m, 3,000 m, and cross-country.' },
      { name: 'Jumping Field Events', description: 'Horizontal (Long Jump, Triple Jump) and vertical (High Jump, Pole Vault).' },
      { name: 'Throwing Field Events', description: 'Shot Put, Discus Throw, and Javelin Throw demanding power plus technique.' },
    ],
    characteristics: [
      'Improves heart efficiency, lung capacity, and muscle tone together.',
      'Balances explosive power with steady aerobic pacing.',
      'Always preceded by warm-up and hydration.',
      'Teaches fair play, honest measurement, and respect for referees.',
    ],
    advantages: [
      'Boosts immune resistance, sleep quality, and classroom alertness.',
      'Lowers lifelong risk of hypertension, diabetes, and depression.',
      'Opens pathways to sports scholarships and athletics careers.',
    ],
    disadvantages: [
      'Overtraining without rest days causes fatigue and overuse injuries.',
      'Training in peak midday heat without water risks dehydration.',
    ],
    table: {
      title: 'Track Events vs Field Events',
      headers: ['Category', 'What Is Measured?', 'Sample Events'],
      rows: [
        ['Track Events', 'Time (fastest wins)', '100 m, 400 m, 4×100 m relay, 1,500 m'],
        ['Field — Jumps', 'Distance or Height', 'Long Jump, Triple Jump, High Jump'],
        ['Field — Throws', 'Distance thrown', 'Shot Put, Discus, Javelin'],
      ],
    },
    diagram: {
      title: 'Three-Phase Safe Exercise Session',
      ascii: '[1. WARM-UP] ---> [2. MAIN SPORT / DRILLS] ---> [3. COOL-DOWN]\n Light jog +       Sprints, jumps, games        Slow walk +\n joint circles     + clean hydration sips       gentle stretch',
      description: 'Gradual ramping up and slowing down keep the heart and joints protected before and after exertion.',
    },
    workedExamples: [
      {
        problem: 'Emeka sprints straight onto the field for a 100 m race right after stepping off the school bus without warming up. What risk does he face and what should he do instead?',
        steps: [
          'Cold stiff muscles tear far more easily during sudden explosive sprints → high risk of **hamstring strain or pulled calf**.',
          'Better routine: jog lightly for **5 minutes**, perform dynamic leg swings/high knees, then accelerate gradually before racing.',
        ],
        answer: 'High risk of muscle pull/sprain; do 5–10 minutes of light jogging and dynamic warm-up first.',
      },
    ],
    keyPoints: [
      'Physical fitness lets you stay active vigorously without undue tiredness.',
      'Track events measure time; field events measure jumping/throwing distance or height.',
      'Always warm up before sport, drink clean water, and cool down afterward.',
    ],
    topicSummary: 'Physical fitness and athletics strengthen hearts, muscles, minds, and character when practised safely with warm-ups and rest.',
    practiceQuestions: [
      { question: 'Which of the following is a TRACK event?', options: ['Shot Put', 'Long Jump', '400 m race', 'Discus'], answer: '400 m race', explanation: 'Track events involve running/walking races timed on the oval track.' },
      { question: 'Why is a warm-up important before running fast?', options: ['Makes you tired', 'Warms muscles and reduces injury risk', 'Lowers heart rate', 'Replaces water'], answer: 'Warms muscles and reduces injury risk', explanation: 'Gradual warm-ups loosen joints and increase blood flow to muscles.' },
      { question: 'Which event measures horizontal JUMP distance into a sand pit?', options: ['High Jump', 'Long Jump', 'Javelin', '100 m'], answer: 'Long Jump', explanation: 'Long Jump measures distance from the take-off board to the landing mark.' },
      { question: 'The heart and lungs sustaining activity for a long time defines:', options: ['Flexibility', 'Stamina / Endurance', 'Reaction time', 'Agility'], answer: 'Stamina / Endurance', explanation: 'Endurance supports prolonged steady movement.' },
      { question: 'Gentle walking and static stretches right AFTER exercise form the:', options: ['Sprint start', 'Cool-down', 'False start', 'Timeout'], answer: 'Cool-down', explanation: 'Cool-downs help heart rate settle smoothly and ease stiffness.' },
      { question: 'Shot Put, Discus, and Javelin are grouped as:', options: ['Relay events', 'Throwing field events', 'Aquatic sports', 'Track sprints'], answer: 'Throwing field events', explanation: 'All three measure throwing distance across a marked sector.' },
    ],
  },
  {
    id: 'ng-phe-t1-s2',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'First Term',
    order: 2,
    title: 'Meaning & Benefits of PHE',
    summary: 'Understanding how Physical and Health Education develops the whole person—body, mind, social character, and lifelong wellness habits.',
    readMinutes: 8,
    introduction:
      'Have you ever wondered why **Physical and Health Education (PHE)** combines PE games on the pitch with health lessons in class? Because strong muscles alone cannot thrive if poor hygiene, unsafe water, or junk food ruins your health!',
    definitions: [
      { term: 'Physical Education (PE)', meaning: 'Education **through movement** developing fitness, motor skills, teamwork, and sportsmanship.' },
      { term: 'Health Education', meaning: 'Teaching accurate knowledge, attitudes, and daily habits that **prevent disease and promote wellness**.' },
      { term: 'Holistic Wellness', meaning: 'Balanced health covering **physical, mental, emotional, and social** well-being.' },
      { term: 'Sportsmanship', meaning: 'Playing fairly by rules, respecting officials, shaking hands kindly, and staying humble in victory or defeat.' },
      { term: 'WHO Definition of Health', meaning: 'Complete state of **physical, mental, and social well-being**—not merely the absence of disease!' },
      { term: 'Motor Skills', meaning: 'Coordinated body movements such as throwing, catching, kicking, balancing, and skipping.' },
    ],
    formulas: [
      { label: 'Core Formula of PHE', expression: 'PHE  =  Physical Education (Active Body)  +  Health Education (Smart Habits)', notes: 'Together they protect both fitness today and longevity tomorrow.' },
    ],
    notes: [
      'A classic exam definition: remember the **WHO** definition—health is NOT merely “not feeling sick”; it covers **physical + mental + social** harmony!',
    ],
    sections: [
      {
        heading: 'Four Dimensions Developed by PHE',
        paragraphs: [
          '1) **Physical**: strength, stamina, coordination. 2) **Mental**: strategy, quick decisions, sharp focus. 3) **Social**: teamwork, respect, fair leadership. 4) **Emotional**: handling wins calmly, bouncing back from loss, relieving exam stress.',
        ],
      },
      {
        heading: 'Scope of PHE in Daily Life',
        paragraphs: [
          'PHE reaches far beyond football: it covers **first aid, posture, nutrition, sanitation, mental wellness, substance-abuse refusal, water safety, and disease prevention** across homes, schools, and communities.',
        ],
      },
    ],
    typesList: [
      { name: 'Physical Benefits', description: 'Stronger heart, bones, lungs, healthy weight, sharper posture.' },
      { name: 'Mental Benefits', description: 'Improved concentration, memory, sleep quality, and reaction speed.' },
      { name: 'Social Benefits', description: 'Cooperation, friendships, communication, and community spirit.' },
      { name: 'Health Literacy', description: 'Smart everyday choices on hygiene, clean water, nutrition, and safety.' },
    ],
    characteristics: [
      'Blends active outdoor practicals with practical classroom health science.',
      'Welcomes every student regardless of natural athletic speed.',
      'Emphasizes safety, fair play, and lifelong healthy habits.',
      'Grounded directly in WHO wellness principles.',
    ],
    advantages: [
      'Reduces preventable sickness and doctor visits through smart habits.',
      'Cuts stress and improves academic performance.',
      'Builds respected athletes, coaches, nurses, and physiotherapists.',
    ],
    disadvantages: [
      'Treating PHE only as “free play” misses vital first aid and health lessons.',
      'Unsafe unmaintained pitches undermine participation.',
    ],
    table: {
      title: 'Physical Education vs Health Education',
      headers: ['Aspect', 'Physical Education', 'Health Education'],
      rows: [
        ['Main Focus', 'Movement, fitness & sports skills', 'Hygiene, nutrition & disease prevention'],
        ['Typical Setting', 'Field, track, court, gym', 'Classroom, clinic, home, community'],
        ['Key Outcome', 'Agile, strong, fair-playing body', 'Informed, healthy daily lifestyle'],
      ],
    },
    diagram: {
      title: 'WHO Triangle of Complete Health',
      ascii: '             [PHYSICAL HEALTH]\n               /           \\\n              /   COMPLETE  \\\n             /    WELLNESS   \\\n  [MENTAL HEALTH] ------- [SOCIAL HEALTH]',
      description: 'True health requires balanced strength across body, mind, and supportive relationships.',
    },
    workedExamples: [
      {
        problem: 'Bola says: “I have no fever or cough today, so I am 100% healthy even though I refuse to speak to anyone and stay miserable.” Is she correct according to WHO?',
        steps: [
          'Check WHO definition: complete **physical, mental, AND social** well-being.',
          'Bola is physically symptom-free, but struggling **socially and emotionally**.',
        ],
        answer: 'No — true health includes mental and social well-being, not merely the absence of physical sickness.',
      },
    ],
    keyPoints: [
      'PHE combines active Physical Education with preventive Health Education.',
      'WHO defines health as complete physical, mental, and social well-being.',
      'Sportsmanship means respecting rules, opponents, and officials in win or loss.',
    ],
    topicSummary: 'PHE equips students with active fitness, fair sportsmanship, and practical health literacy for complete physical, mental, and social wellness.',
    practiceQuestions: [
      { question: 'According to WHO, health is complete well-being in which three areas?', options: ['Rich, tall, fast', 'Physical, mental, and social', 'School, home, road', 'Muscles, teeth, hair'], answer: 'Physical, mental, and social', explanation: 'WHO stresses complete physical, mental, and social well-being.' },
      { question: 'Shaking an opponent’s hand respectfully after losing a match shows:', options: ['Cheating', 'Sportsmanship', 'Fatigue', 'Aggression'], answer: 'Sportsmanship', explanation: 'Sportsmanship honours fairness and respect regardless of score.' },
      { question: 'Which topic belongs mainly to Health Education?', options: ['Offside rule', 'Personal hygiene and clean water', 'Baton exchange', 'Triple jump'], answer: 'Personal hygiene and clean water', explanation: 'Hygiene and sanitation prevent illness in daily living.' },
      { question: 'PHE stands for:', options: ['Primary History Exam', 'Physical and Health Education', 'Public Highway Engineering', 'Personal Home Economics'], answer: 'Physical and Health Education', explanation: 'PHE integrates active physical training with health education.' },
      { question: 'Coordinated movements like catching, throwing, and kicking are:', options: ['Motor skills', 'Postural defects', 'Diseases', 'Sedentary habits'], answer: 'Motor skills', explanation: 'Motor skills coordinate brain signals with muscular action.' },
      { question: 'How does regular exercise affect classroom learning?', options: ['Reduces memory', 'Boosts oxygen flow, focus, and mood', 'Stops sleep', 'Weakens bones'], answer: 'Boosts oxygen flow, focus, and mood', explanation: 'Physical activity enhances alertness, memory, and emotional calm.' },
    ],
  },
  {
    id: 'ng-phe-t1-s3',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'First Term',
    order: 3,
    title: 'Components of Physical Fitness',
    summary: 'Distinguishing health-related components (cardiorespiratory endurance, strength, flexibility, body composition) from skill-related agility, speed, and power.',
    readMinutes: 9,
    introduction:
      'A marathon runner, a weightlifter, a gymnast, and a goalkeeper are ALL extraordinarily fit—yet in completely different ways! Sports scientists split fitness into **Health-Related** and **Skill-Related (Performance)** components.',
    definitions: [
      { term: 'Health-Related Fitness', meaning: 'Qualities vital for **everyday health and disease prevention**: Endurance, Strength, Flexibility, Muscular Endurance, Body Composition.' },
      { term: 'Skill-Related Fitness', meaning: 'Qualities enhancing **sports excellence**: Agility, Balance, Coordination, Power, Speed, Reaction Time.' },
      { term: 'Agility', meaning: 'Ability to **change body direction quickly and smoothly** while maintaining control (e.g., dodging a defender).' },
      { term: 'Muscular Power', meaning: 'Combining **strength + speed** in one explosive burst (vertical jump, shot put).' },
      { term: 'Coordination', meaning: 'Using eyes, hands, and feet smoothly together (e.g., table tennis rally, catching a cricket ball).' },
      { term: 'Reaction Time', meaning: 'How fast you respond to a stimulus such as a **starter’s whistle or sudden ball**.' },
    ],
    formulas: [
      { label: 'Explosive Power Formula', expression: 'Power  =  Strength  ×  Speed', notes: 'Slow heavy lifting = strength; fast explosive leap = power!' },
    ],
    notes: [
      'A classic memory aid for Skill-Related components: **ABC PRS** — **A**gility, **B**alance, **C**oordination, **P**ower, **R**eaction time, **S**peed!',
    ],
    sections: [
      {
        heading: 'The Five Health-Related Components',
        paragraphs: [
          '1) **Cardiorespiratory Endurance** (jogging, swimming). 2) **Muscular Strength** (maximal push/lift). 3) **Muscular Endurance** (repeated push-ups). 4) **Flexibility** (reaching toes safely). 5) **Body Composition** (healthy ratio of muscle/bone to body fat).',
        ],
      },
      {
        heading: 'Matching Sports Tests to Fitness Components',
        paragraphs: [
          'Schools measure endurance via **12-minute run / beep test**, flexibility via **sit-and-reach**, explosive power via **standing broad jump**, agility via **shuttle run**, and upper-body endurance via **push-up or sit-up test**.',
        ],
      },
    ],
    typesList: [
      { name: 'Cardiorespiratory Endurance', description: 'Heart & lungs delivering oxygen continuously during jogging or cycling.' },
      { name: 'Muscular Strength vs Endurance', description: 'Strength = one big force; Endurance = many repetitions without tiring.' },
      { name: 'Balance (Static & Dynamic)', description: 'Staying steady while standing on one leg or landing a sprint.' },
      { name: 'Speed & Agility', description: 'Fast straight-line running versus rapid zigzag direction shifts.' },
    ],
    characteristics: [
      'Every sport demands a tailored mix of multiple components.',
      'Health-related traits benefit non-athletes just as much as champions.',
      'Balanced weekly workouts prevent lopsided strength or stiffness.',
      'Progress improves safely through steady gradual overload.',
    ],
    advantages: [
      'Helps students design balanced personal fitness routines.',
      'Improves injury resistance through stronger joints and flexibility.',
      'Clarifies strengths for selecting favourite school sports.',
    ],
    disadvantages: [
      'Focusing ONLY on lifting heavy weights can reduce flexibility if stretching is skipped.',
      'Comparing teenagers harshly hurts enjoyment of healthy movement.',
    ],
    table: {
      title: 'Health-Related vs Skill-Related Fitness',
      headers: ['Health-Related (5)', 'Skill-Related (6 — ABC PRS)'],
      rows: [
        ['Cardiorespiratory Endurance', 'Agility (rapid direction shift)'],
        ['Muscular Strength', 'Balance (steady equilibrium)'],
        ['Muscular Endurance', 'Coordination (eye–hand–foot)'],
        ['Flexibility', 'Power (Strength × Speed)'],
        ['Body Composition', 'Reaction Time & Speed'],
      ],
    },
    diagram: {
      title: 'Two Pillars of Total Physical Fitness',
      ascii: '               [PHYSICAL FITNESS]\n               /                \\\n   [HEALTH-RELATED]          [SKILL-RELATED]\n   Heart, Strength,          Agility, Balance,\n   Endurance, Flex,          Coord, Power,\n   Body Composition          Reaction, Speed',
      description: 'Health-related traits guard daily wellness; skill-related traits sharpen athletic agility and precision.',
    },
    workedExamples: [
      {
        problem: 'A goalkeeper dives instantaneously when a striker shoots past a defender. Which TWO skill-related fitness components matter most?',
        steps: [
          'Spotting the ball and launching instantly → **Reaction Time**.',
          'Extending hands to intercept the moving ball accurately → **Hand–Eye Coordination** (plus explosive **Power**!).',
        ],
        answer: 'Reaction time and hand–eye coordination (supported by explosive power).',
      },
    ],
    keyPoints: [
      'Health-related fitness (5 traits) protects lifelong health and daily energy.',
      'Skill-related fitness (ABC PRS — 6 traits) boosts sport performance.',
      'Muscular power combines strength multiplied by speed.',
    ],
    topicSummary: 'Understanding health-related and skill-related fitness helps every student train smarter for both daily vitality and sport.',
    practiceQuestions: [
      { question: 'Which of the following is a HEALTH-related fitness component?', options: ['Agility', 'Flexibility', 'Reaction time', 'Power'], answer: 'Flexibility', explanation: 'Flexibility keeps joints healthy for everyday movement.' },
      { question: 'Changing direction quickly while dribbling a football demonstrates:', options: ['Agility', 'Body composition', 'Flexibility', 'Resting pulse'], answer: 'Agility', explanation: 'Agility controls sharp rapid directional shifts.' },
      { question: 'Strength multiplied by Speed defines:', options: ['Endurance', 'Power', 'Balance', 'Flexibility'], answer: 'Power', explanation: 'Explosive power delivers big force at high speed.' },
      { question: 'Doing 30 continuous sit-ups mainly tests:', options: ['Reaction time', 'Muscular endurance', 'Speed', 'Balance'], answer: 'Muscular endurance', explanation: 'Repeating contractions over time measures muscular endurance.' },
      { question: 'Responding rapidly to the starter’s gun in a 100 m sprint tests:', options: ['Reaction time', 'Flexibility', 'Body fat', 'Endurance'], answer: 'Reaction time', explanation: 'Reaction time measures delay between signal and movement.' },
      { question: 'Which fitness test measures hamstring and lower-back flexibility?', options: ['Sit-and-reach test', '100 m dash', 'Shot put', 'Beep test'], answer: 'Sit-and-reach test', explanation: 'Sit-and-reach directly evaluates joint flexibility.' },
    ],
  },
  {
    id: 'ng-phe-t1-s4',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'First Term',
    order: 4,
    title: 'Personal, School & Community Health',
    summary: 'Connecting daily personal grooming, clean school sanitation, and shared community hygiene to stop germs and preventable outbreaks.',
    readMinutes: 9,
    introduction:
      'One clean student washing hands before lunch protects themselves—a **clean school and community** with safe toilets, covered dustbins, and drained gutters protects **thousands of families** from cholera, typhoid, and malaria!',
    definitions: [
      { term: 'Personal Health', meaning: 'Daily self-care practices keeping one’s own body clean, rested, nourished, and free from infection.' },
      { term: 'School Health', meaning: 'Policies, safe toilets, clean water, ventilation, first aid, and lighting safeguarding learners during school hours.' },
      { term: 'Community Health', meaning: 'Collective public efforts—drainage, refuse collection, immunization, clean clinics—protecting everyone in a town.' },
      { term: 'Sanitation', meaning: 'Safe disposal of sewage, wastewater, and solid garbage so pathogens never contaminate food or drinking water.' },
      { term: 'Oral Hygiene', meaning: 'Brushing teeth **twice daily** with fluoride toothpaste and avoiding excess sticky sugar to stop cavities.' },
      { term: 'Refuse / Sewage', meaning: '**Refuse** = solid rubbish (wrappers, peels); **Sewage** = liquid human/toilet wastewater.' },
    ],
    formulas: [
      { label: 'Chain of Hygiene Impact', expression: 'Personal Cleanliness  +  Safe School Sanitation  +  Clean Community  =  Disease-Free Society', notes: 'Germs ignore fences—if neighbours dump garbage openly, everyone suffers!' },
    ],
    notes: [
      'Wash hands with **running water and soap for at least 20 seconds**—before eating, after toilet use, after sneezing, and after handling rubbish or animals!',
    ],
    sections: [
      {
        heading: 'Core Pillars of Personal Grooming',
        paragraphs: [
          'Bathe daily with clean water and soap, trim fingernails neatly (dirt hides under long nails!), wash uniforms and socks often, brush teeth morning and **night before bed**, and sleep **8–9 hours** so growing bodies repair themselves.',
        ],
      },
      {
        heading: 'School Health Services',
        paragraphs: [
          'Healthy Nigerian schools provide **cross-ventilated sunlit classrooms**, **functional gender-separate toilets with soap**, **safe drinking water**, shaded playgrounds, **deworming/health checks**, and a stocked **sick bay / first-aid box**.',
        ],
      },
    ],
    typesList: [
      { name: 'Personal Hygiene', description: 'Bathing, brushing teeth, handwashing, trimmed nails, clean clothes.' },
      { name: 'School Sanitation', description: 'Covered bins, swept classrooms, working toilets, safe food vendors.' },
      { name: 'Community Sanitation', description: 'Unblocked gutters, borehole protection, refuse dumps away from homes.' },
      { name: 'Preventive Immunization', description: 'Vaccines protecting communities against polio, measles, and tetanus.' },
    ],
    characteristics: [
      'Requires consistent daily habits, not once-a-month rushing.',
      'Links clean water directly to sharp drops in diarrhoeal disease.',
      'Eliminates stagnant puddles where malaria mosquitoes breed.',
      'Saves families huge hospital bills and missed school days.',
    ],
    advantages: [
      'Prevents malaria, cholera, typhoid, skin rashes, and tooth decay.',
      'Boosts self-esteem and pleasant classroom comfort.',
      'Strengthens civic responsibility toward shared public spaces.',
    ],
    disadvantages: [
      'Blocked community gutters breed mosquitoes and flood streets.',
      'Open defecation quickly poisons nearby streams and wells.',
    ],
    table: {
      title: 'Three Levels of Health Responsibility',
      headers: ['Level', 'Who Leads It?', 'Key Daily Actions'],
      rows: [
        ['Personal Health', 'Each individual', 'Bathing, brushing 2×, handwashing, sleep'],
        ['School Health', 'Principal, staff & pupils', 'Swept rooms, clean toilets, safe vendors'],
        ['Community Health', 'Citizens & local govt', 'Clear drains, waste pickup, immunization'],
      ],
    },
    diagram: {
      title: 'How Hygiene Breaks the Disease Cycle',
      ascii: '[Germs in Waste / Dirty Hands] --(X)--> [SOAP + CLEAN WATER]\n                                                 |\n                                    [Food & Drinking Water SAFE]',
      description: 'Soap, running water, covered bins, and clean toilets cut off infection pathways before germs reach mouths.',
    },
    workedExamples: [
      {
        problem: 'After heavy rain, water collects inside empty tyres and choked gutters outside a school gate. Which disease risk rises and what should students do?',
        steps: [
          'Stagnant rainwater breeds **Anopheles mosquitoes** → sharp rise in **malaria**.',
          'Inform school leadership and arrange safe gloved **drain clearing** plus tipping/removing empty tyres and tins.',
        ],
        answer: 'Malaria risk increases; safely drain stagnant water and remove open tyres/tins so mosquitoes cannot breed.',
      },
    ],
    keyPoints: [
      'Wash hands with soap and clean running water for at least 20 seconds.',
      'Brush teeth twice daily—morning and night before sleep.',
      'Clear drains and cover bins to stop mosquitoes, flies, cholera, and malaria.',
    ],
    topicSummary: 'Personal, school, and community hygiene work together as a powerful shield against preventable infections and outbreaks.',
    practiceQuestions: [
      { question: 'How long should you scrub your hands with soap and running water?', options: ['2 seconds', 'At least 20 seconds', '1 minute only on Fridays', 'No soap needed'], answer: 'At least 20 seconds', explanation: '20 seconds lifts bacteria and viruses thoroughly off palms and nails.' },
      { question: 'Solid rubbish such as wrappers and food peels is called:', options: ['Sewage', 'Refuse', 'Ventilation', 'Hygiene'], answer: 'Refuse', explanation: 'Refuse is solid waste; sewage is liquid toilet/drain wastewater.' },
      { question: 'Which insect breeds inside stagnant rainwater in empty tyres?', options: ['Housefly', 'Anopheles mosquito', 'Butterfly', 'Honeybee'], answer: 'Anopheles mosquito', explanation: 'Standing water lets mosquito larvae hatch rapidly.' },
      { question: 'When is brushing teeth especially vital to stop cavities overnight?', options: ['Right before sleeping at night', 'Only on Sundays', 'After swimming', 'Never at night'], answer: 'Right before sleeping at night', explanation: 'Saliva drops during sleep, letting leftover sugar feed decay bacteria.' },
      { question: 'Keeping toilets clean and providing safe drinking water at school is:', options: ['School health', 'Road safety', 'Athletic training', 'Keyboarding'], answer: 'School health', explanation: 'School health safeguards pupils’ daily learning environment.' },
      { question: 'Dumping human waste openly near streams mainly risks spreading:', options: ['Sprains', 'Cholera and typhoid', 'Asthma', 'Fractures'], answer: 'Cholera and typhoid', explanation: 'Contaminated water spreads deadly waterborne bacterial diseases.' },
    ],
  },
  {
    id: 'ng-phe-t1-s5',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'First Term',
    order: 5,
    title: 'Posture & Common Postural Defects',
    summary: 'Practising balanced sitting, standing, walking, and bag-carrying posture—plus spotting and preventing kyphosis, lordosis, scoliosis, and flat feet.',
    readMinutes: 9,
    introduction:
      'Think of your **spine** like a stacked pillar supporting your head, ribs, and backpack! Slouching over phones or hauling a heavy bag on **one shoulder** bends those curves painfully—good **posture** protects your spine for life.',
    definitions: [
      { term: 'Posture', meaning: 'Natural, balanced alignment of head, spine, shoulders, hips, and feet while **standing, sitting, walking, or lifting**.' },
      { term: 'Postural Defect', meaning: 'Abnormal bend or misalignment of the spine, shoulders, or feet caused by poor habits, weak muscles, or bone defects.' },
      { term: 'Kyphosis (Round Back)', meaning: 'Excessive **outward rounding** of the upper back/shoulders (slouched hunchback posture).' },
      { term: 'Lordosis (Hollow Back)', meaning: 'Excessive **inward curve** of the lower back making the tummy poke forward.' },
      { term: 'Scoliosis', meaning: 'Abnormal **sideways (S- or C-shaped)** curve of the spine often raising one shoulder higher than the other.' },
      { term: 'Flat Foot (Pes Planus)', meaning: 'Collapse of the foot’s natural curved arch so the entire sole touches the ground flatly.' },
    ],
    formulas: [
      { label: 'Safe Heavy Lifting Rule', expression: 'Bend Knees (NOT Waist!)  →  Keep Load Close to Chest  →  Stand Up With Leg Power', notes: 'Bending straight over with locked knees strains lower-back discs severely!' },
    ],
    notes: [
      'Wear **both shoulder straps** of your school backpack snug against your back—carrying over only one shoulder invites **scoliosis / uneven shoulders**!',
    ],
    sections: [
      {
        heading: 'How to Sit and Stand Properly',
        paragraphs: [
          'When **standing**: ears, shoulders, hips, and ankles stack neatly in one vertical line, chin level, chest relaxed. When **sitting**: feet flat on floor, back supported firmly by the chair, knees bent ~90°, book/screen lifted so your neck avoids drooping down.',
        ],
      },
      {
        heading: 'Causes of Postural Defects',
        paragraphs: [
          'Long hours slouched over desks or phones, **overloaded one-shoulder bags**, poorly sized chairs, weak core muscles, **rickets** (vitamin D/calcium shortage causing bow legs/knock knees), and ill-fitting shoes.',
        ],
      },
    ],
    typesList: [
      { name: 'Kyphosis', description: 'Hunched rounded upper back from constant desk/phone slouching.' },
      { name: 'Lordosis', description: 'Deep inward sway of the lower back causing protruding stomach.' },
      { name: 'Scoliosis', description: 'Side-to-side S-curve twisting shoulders or hips unevenly.' },
      { name: 'Bow Legs & Knock Knees', description: 'Leg alignments often linked to childhood calcium/Vitamin D deficiency (rickets).' },
    ],
    characteristics: [
      'Good posture uses minimal muscle energy and breathes deeply.',
      'Slouched shoulders squeeze the lungs and lower alert energy.',
      'Teenage bones remain flexible—early corrections work amazingly well!',
      'Supportive flat shoes protect natural foot arches.',
    ],
    advantages: [
      'Prevents chronic back pain, neck stiffness, and headaches.',
      'Projects poised confidence and helps sports agility.',
      'Allows lungs to expand fully during running and singing.',
    ],
    disadvantages: [
      'Ignoring severe spinal curves can worsen permanently during growth.',
      'One-sided heavy bags distort shoulders within months.',
    ],
    table: {
      title: 'Common Postural Defects Quick Guide',
      headers: ['Defect', 'Direction of Curve', 'Key Visible Sign'],
      rows: [
        ['Kyphosis', 'Upper back curves OUTWARD', 'Rounded/hunched shoulders'],
        ['Lordosis', 'Lower back curves INWARD', 'Deep hollow lower back, belly out'],
        ['Scoliosis', 'Spine bends SIDEWAYS', 'One shoulder/hip higher (S-curve)'],
        ['Flat Foot', 'Foot arch flattens', 'No gap under inner sole'],
      ],
    },
    diagram: {
      title: 'Spinal Alignment vs Common Curves',
      ascii: 'Normal:      |     (gentle balanced S from side, straight from back)\nKyphosis:    )     (upper back hunches outward)\nLordosis:    (     (lower back hollows inward)\nScoliosis:   S     (sideways bend seen from behind)',
      description: 'Side-view defects affect front-back curves; scoliosis bends left-to-right when viewed from behind.',
    },
    workedExamples: [
      {
        problem: 'Chidi carries a 10 kg textbook bag strictly over his LEFT shoulder every morning. Which postural risk grows and what simple fix stops it?',
        steps: [
          'Constant uneven pull on the left shoulder tilts the spine sideways → risks **scoliosis / uneven shoulders**.',
          'Fix: pack only today’s needed books, adjust **BOTH padded straps** evenly, and stand tall.',
        ],
        answer: 'Risks uneven shoulders / scoliosis; lighten the bag and wear both shoulder straps evenly.',
      },
    ],
    keyPoints: [
      'Kyphosis = round upper back; Lordosis = hollow lower back; Scoliosis = sideways curve.',
      'Lift heavy loads with bent knees and legs—never curving your waist.',
      'Wear both backpack straps snugly and sit with feet flat on the floor.',
    ],
    topicSummary: 'Balanced posture protects growing spines, breathing, and confidence while preventing kyphosis, lordosis, scoliosis, and back strain.',
    practiceQuestions: [
      { question: 'Abnormal SIDEWAYS curvature of the spine is called:', options: ['Kyphosis', 'Scoliosis', 'Lordosis', 'Flat foot'], answer: 'Scoliosis', explanation: 'Scoliosis bends the spine laterally into a C or S shape.' },
      { question: 'Excessive outward rounding of the upper back (hunchback) is:', options: ['Kyphosis', 'Lordosis', 'Rickets', 'Sprain'], answer: 'Kyphosis', explanation: 'Slouching forward heavily produces rounded upper-back kyphosis.' },
      { question: 'When lifting a heavy box off the ground, you should bend your:', options: ['Waist only', 'Knees and hips (back straight)', 'Neck', 'Shoulders'], answer: 'Knees and hips (back straight)', explanation: 'Strong leg muscles lift safely without straining spinal discs.' },
      { question: 'Which vitamin deficiency causes rickets leading to bow legs in children?', options: ['Vitamin C', 'Vitamin D', 'Vitamin B1', 'Vitamin K'], answer: 'Vitamin D', explanation: 'Vitamin D helps bones absorb calcium for rigid strength.' },
      { question: 'How should students carry a loaded school backpack?', options: ['Hanging off one shoulder', 'Using both straps adjusted snugly', 'Balanced on the neck', 'Dragged sideways'], answer: 'Using both straps adjusted snugly', explanation: 'Even weight distribution keeps the spine centered.' },
      { question: 'Excessive inward hollowing of the lower back is known as:', options: ['Lordosis', 'Scoliosis', 'Kyphosis', 'Flat foot'], answer: 'Lordosis', explanation: 'Lordosis exaggerates the lumbar inward curve.' },
    ],
  },
  {
    id: 'ng-phe-t1-s6',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'First Term',
    order: 6,
    title: 'Nutrition & Sports Performance',
    summary: 'Connecting the six food nutrients, balanced Nigerian meals, pre-game fuelling, and smart hydration to peak energy and recovery.',
    readMinutes: 9,
    introduction:
      'Think of your body like a racing car—**food is its fuel**! Trying to run a 400 m race or ace a football match on sugary fizzy drinks alone is like pouring soda into a petrol tank.',
    definitions: [
      { term: 'Nutrition', meaning: 'Study of how the body absorbs and uses food nutrients for **energy, growth, repair, and protection**.' },
      { term: 'Balanced Diet', meaning: 'Meals supplying **all six nutrient classes** in the right proportions for age, sex, and activity level.' },
      { term: 'Carbohydrates', meaning: 'Body’s **primary fast energy fuel** (yam, rice, garri, maize, plantain, bread, pasta).' },
      { term: 'Proteins', meaning: '**Body-building and muscle-repair** nutrients (beans, eggs, fish, chicken, meat, milk, groundnuts, soya).' },
      { term: 'Hydration', meaning: 'Drinking sufficient clean water **before, during, and after** exercise to replace sweat and regulate heat.' },
      { term: 'Deficiency Disease', meaning: 'Illness caused by lacking an essential nutrient (e.g., **kwashiorkor** lacks protein; **scurvy** lacks Vitamin C).' },
    ],
    formulas: [
      { label: 'Six Classes of Food Nutrients', expression: 'Carbohydrates  +  Proteins  +  Fats & Oils  +  Vitamins  +  Minerals  +  Water', notes: 'Add dietary fibre (roughage) from fruits/vegetables to keep digestion smooth!' },
    ],
    notes: [
      'Drink clean water **before you feel intensely thirsty**—thirst means mild dehydration has ALREADY begun slowing down performance!',
    ],
    sections: [
      {
        heading: 'Fuelling Before and After Sports',
        paragraphs: [
          'Eat a light **carbohydrate-rich meal 2–3 hours before** a match (rice & stew, toast & banana, boiled yam). Right **after** sport, pair **protein + water + fruit** (e.g., eggs/beans + orange + water) to repair tired muscles fast.',
        ],
      },
      {
        heading: 'Why Heavy Fried Foods Slow Athletes Down',
        paragraphs: [
          'Greasy fried meals right before kickoff sit heavily in the stomach, causing sluggishness and painful side **stitches**. Save treats for occasional rest days.',
        ],
      },
    ],
    typesList: [
      { name: 'Energy-Giving Foods', description: 'Carbohydrates (yam, rice, maize) and healthy Fats (groundnut oil, avocado).' },
      { name: 'Body-Building Foods', description: 'Proteins (beans, fish, eggs, milk, soya) repairing torn muscle fibres.' },
      { name: 'Protective Foods', description: 'Vitamins & Minerals (oranges, fluted pumpkin/ugwu, tomatoes, carrots).' },
      { name: 'Water & Electrolytes', description: 'Clean water regulating body temperature through sweat.' },
    ],
    characteristics: [
      'Active teenagers need extra energy and protein for both growth and training.',
      'Local Nigerian whole foods deliver rich cheap nutrition.',
      'Water makes up roughly 60–70% of healthy body weight.',
      'Colourful plates naturally pack diverse vitamins and antioxidants.',
    ],
    advantages: [
      'Maximizes stamina, speed, and rapid muscle recovery.',
      'Prevents dizziness, heat cramps, and iron-deficiency fatigue.',
      'Strengthens bones (calcium) and immunity (Vitamin C).',
    ],
    disadvantages: [
      'Skipping breakfast leaves athletes dizzy and weak before PE.',
      'Sugary energy drinks cause sharp sugar spikes followed by energy crashes.',
    ],
    table: {
      title: 'Six Nutrient Classes & Nigerian Food Sources',
      headers: ['Nutrient', 'Main Job', 'Local Nigerian Sources'],
      rows: [
        ['Carbohydrates', 'Main energy fuel', 'Rice, yam, garri, plantain, maize'],
        ['Proteins', 'Growth & muscle repair', 'Beans, fish, eggs, soya, chicken'],
        ['Fats & Oils', 'Stored energy & warmth', 'Palm oil, groundnuts, avocado'],
        ['Vitamins', 'Immunity & regulation', 'Oranges, pawpaw, ugwu, tomatoes'],
        ['Minerals', 'Strong bones & blood', 'Milk/fish bones (Ca), liver/spinach (Fe)'],
        ['Water', 'Cooling & transport', 'Safe clean drinking water'],
      ],
    },
    diagram: {
      title: 'Simple Balanced Athlete’s Plate',
      ascii: '+--------------------+\n| 1/2 Veg & Fruit    |  <- Vitamins, fibre & minerals\n| (Ugwu, orange)     |\n+---------+----------+\n| 1/4 Carb| 1/4 Prot |\n| (Rice)  | (Fish)   |  <- Steady fuel + muscle repair\n+---------+----------+\n    + Clean Water!',
      description: 'Filling half the plate with produce and splitting the rest between carbs and protein fuels active bodies cleanly.',
    },
    workedExamples: [
      {
        problem: 'A JSS football team has a knockout match at 3:00 PM. Design one smart pre-match lunch at 12:30 PM and one post-match recovery snack at 4:45 PM.',
        steps: [
          'Pre-match (2.5 hrs before): easily digested **carbs + lean protein + water** → e.g., **boiled rice, light tomato stew, grilled fish, and water**.',
          'Post-match recovery: replace fluid + repair muscles → e.g., **fresh orange + boiled eggs / moi-moi + plenty of clean water**.',
        ],
        answer: 'Lunch: rice, light stew, fish + water. Recovery: moi-moi/eggs, orange + clean water.',
      },
    ],
    keyPoints: [
      'A balanced diet includes all 6 nutrients in suitable proportions.',
      'Carbohydrates fuel sport; proteins repair muscles; water prevents overheating.',
      'Eat lightly 2–3 hours before matches and rehydrate steadily afterward.',
    ],
    topicSummary: 'Balanced Nigerian whole foods and smart hydration power peak athletic energy, sharp focus, and fast recovery.',
    practiceQuestions: [
      { question: 'Which nutrient serves as the body’s PRIMARY fuel for running?', options: ['Carbohydrates', 'Water', 'Minerals', 'Vitamins'], answer: 'Carbohydrates', explanation: 'Carbohydrates break down cleanly into glucose powering muscles.' },
      { question: 'Beans, fish, eggs, and soya are rich sources of:', options: ['Fats only', 'Proteins', 'Vitamins only', 'Roughage'], answer: 'Proteins', explanation: 'Proteins build and repair body tissues and muscles.' },
      { question: 'Severe protein deficiency in young children causes:', options: ['Scurvy', 'Kwashiorkor', 'Sprain', 'Rickets'], answer: 'Kwashiorkor', explanation: 'Kwashiorkor develops from inadequate protein intake.' },
      { question: 'Which nutrient helps regulate body heat through sweating?', options: ['Water', 'Starch', 'Sugar', 'Iron'], answer: 'Water', explanation: 'Evaporating sweat cools the body safely during exercise.' },
      { question: 'Roughly how long before a match should you eat a moderate meal?', options: ['5 minutes', '2–3 hours', '2 days', 'Immediately at whistle'], answer: '2–3 hours', explanation: 'Allowing 2–3 hours digests food cleanly without cramps.' },
      { question: 'Scurvy (bleeding gums) is prevented by eating citrus fruits rich in:', options: ['Vitamin C', 'Vitamin D', 'Sodium', 'Fat'], answer: 'Vitamin C', explanation: 'Oranges, guava, and pawpaw supply essential Vitamin C.' },
    ],
  },
  {
    id: 'ng-phe-t1-s7',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'First Term',
    order: 7,
    title: 'First Aid Principles & Kit Items',
    summary: 'Learning immediate, calm, life-saving first aid steps (DRABC, R.I.C.E., bleeding control) and essential items inside a school first-aid box.',
    readMinutes: 10,
    introduction:
      'When a friend falls on concrete with a bleeding knee or twists an ankle during recess, the **first five minutes** matter hugely! **First aid** is NOT replacing the doctor—it is giving calm, immediate help until professional medical care arrives.',
    definitions: [
      { term: 'First Aid', meaning: 'Immediate, temporary care given to an injured or suddenly ill person **before a doctor or ambulance arrives**.' },
      { term: 'Three Ps of First Aid', meaning: '**P**reserve life, **P**revent the condition from worsening, **P**romote recovery.' },
      { term: 'DRABC Check', meaning: '**D**anger → **R**esponse → **A**irway → **B**reathing → **C**irculation (call for help!).' },
      { term: 'R.I.C.E. Method', meaning: 'Care for sprains/strains: **R**est, **I**ce (wrapped!), **C**ompression bandage, **E**levation above heart.' },
      { term: 'Sprain vs Fracture', meaning: '**Sprain** = stretched/torn joint ligament. **Fracture** = cracked or broken bone.' },
      { term: 'Antiseptic', meaning: 'Skin-safe liquid/cream (e.g., dilute chlorhexidine/saline) cleaning minor cuts to stop infection.' },
    ],
    formulas: [
      { label: 'Ankle Sprain Care — R.I.C.E.', expression: 'R (Rest)  +  I (Ice wrapped 15 min)  +  C (Gentle Compression)  +  E (Elevate)', notes: 'NEVER put bare ice directly on bare skin—wrap it inside a clean cloth!' },
    ],
    notes: [
      'Protect yourself first! Always wear **disposable gloves** before touching anyone else’s blood to prevent bloodborne infections.',
    ],
    sections: [
      {
        heading: 'Safe First Aid Do’s and Don’ts',
        paragraphs: [
          'For **minor burns**: cool under clean **running cool water for 10–20 minutes**—NEVER smear butter, toothpaste, or oil! For **nosebleeds**: lean slightly **FORWARD** and pinch the soft lower nose for 10 minutes—do NOT tilt the head back! For **suspected fractures**: keep still and call adults—never pull bones straight.',
        ],
      },
      {
        heading: 'Stocking a School First-Aid Box',
        paragraphs: [
          'Must include **sterile gauze pads, adhesive plasters, crepe & triangular bandages, disposable gloves, blunt scissors, tweezers, antiseptic solution, clean saline, cotton wool, ice pack, safety pins, thermometer, and emergency phone numbers**.',
        ],
      },
    ],
    typesList: [
      { name: 'Wounds & Bleeding', description: 'Put on gloves, press firmly with sterile gauze, elevate limb slightly.' },
      { name: 'Minor Burns', description: 'Cool under gentle running water 10–20 minutes; cover loosely with clean cloth.' },
      { name: 'Sprains & Strains', description: 'Follow R.I.C.E. and keep weight off the sore joint.' },
      { name: 'Fainting', description: 'Lay person flat in cool shade, loosen tight collars, raise legs gently.' },
    ],
    characteristics: [
      'First aider stays calm, reassures the victim, and calls an adult promptly.',
      'Check scene safety first—do NOT rush into live wires or traffic.',
      'Kits are stored cleanly out of toddlers’ reach yet unlocked for staff.',
      'Expired items are checked and replaced each term.',
    ],
    advantages: [
      'Saves lives during choking, severe bleeding, or heat collapse.',
      'Cuts infection risk and speeds healing dramatically.',
      'Builds calm leadership during stressful emergencies.',
    ],
    disadvantages: [
      'Incorrect folk myths (butter on burns, tilting nosebleeds back) worsen injuries.',
      'Lack of gloves exposes helpers to infectious body fluids.',
    ],
    table: {
      title: 'Essential First-Aid Box Items & Uses',
      headers: ['Item', 'Primary Use'],
      rows: [
        ['Disposable Gloves', 'Protects helper & victim from infection'],
        ['Sterile Gauze & Bandage', 'Stops bleeding & covers wounds cleanly'],
        ['Antiseptic / Saline', 'Rinses dirt & germs from minor cuts'],
        ['Crepe Bandage', 'Gentle compression for sprains'],
        ['Triangular Bandage', 'Slings for injured arms/shoulders'],
        ['Blunt-Tip Scissors', 'Cuts bandages safely without poking skin'],
      ],
    },
    diagram: {
      title: 'Emergency Check Flow (DRABC)',
      ascii: '[D] Danger? -> Check wires/traffic first!\n[R] Response? -> Gently tap & shout “Are you okay?”\n[A] Airway? -> Clear & open gently\n[B] Breathing? -> Look/listen for chest rise\n[C] Call Adults / Hospital & Control Bleeding',
      description: 'Checking Danger before rushing in protects you from becoming a second casualty.',
    },
    workedExamples: [
      {
        problem: 'A classmate gets a sudden nosebleed during hot morning assembly. List the exact right steps.',
        steps: [
          'Move calmly into cool shade and have them sit upright leaning slightly **FORWARD**.',
          'Pinch the **soft lower part of the nose** steadily for **10 minutes** while breathing through the mouth.',
          'Place a cool cloth on the forehead; seek clinic help if bleeding lasts past 20 minutes.',
        ],
        answer: 'Sit leaning forward, pinch soft part of nose for 10 min, move to shade, never tilt head backward.',
      },
    ],
    keyPoints: [
      'Remember the 3 Ps: Preserve life, Prevent worsening, Promote recovery.',
      'Use R.I.C.E. for sprains; cool water (not oil/toothpaste) for minor burns.',
      'Lean FORWARD for nosebleeds and wear gloves around blood.',
    ],
    topicSummary: 'Calm, accurate first aid—backed by a well-stocked kit and DRABC safety checks—saves lives before doctors take over.',
    practiceQuestions: [
      { question: 'What is the very FIRST letter “D” in the DRABC safety check?', options: ['Doctor', 'Danger (check scene safety)', 'Drink water', 'Dance'], answer: 'Danger (check scene safety)', explanation: 'Always check for live wires, fire, or traffic before approaching.' },
      { question: 'In R.I.C.E. care for a sprained ankle, what does “E” stand for?', options: ['Exercise', 'Elevation', 'Eating', 'Exit'], answer: 'Elevation', explanation: 'Raising the injured limb reduces painful swelling.' },
      { question: 'What should you apply to a fresh minor kitchen burn?', options: ['Butter', 'Toothpaste', 'Cool running clean water (10–20 min)', 'Petrol'], answer: 'Cool running clean water (10–20 min)', explanation: 'Cool running water pulls trapped heat out safely without causing infection.' },
      { question: 'For a nosebleed, the injured person should sit leaning:', options: ['Far backward', 'Slightly forward', 'Upside down', 'Flat on stomach'], answer: 'Slightly forward', explanation: 'Leaning forward stops blood from trickling down the throat.' },
      { question: 'Why wear disposable gloves when treating bleeding wounds?', options: ['Warm hands', 'Prevent cross-infection from bloodborne germs', 'Look stylish', 'Stop swelling'], answer: 'Prevent cross-infection from bloodborne germs', explanation: 'Gloves shield both helper and patient from infectious fluids.' },
      { question: 'Which item holds an injured arm comfortably against the chest?', options: ['Plaster', 'Triangular bandage sling', 'Thermometer', 'Tweezers'], answer: 'Triangular bandage sling', explanation: 'A triangular bandage folds cleanly into a supportive arm sling.' },
    ],
  },
  {
    id: 'ng-phe-t1-s8',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'First Term',
    order: 8,
    title: 'Safety in Sports & Playgrounds',
    summary: 'Preventing playground and pitch injuries through hazard inspections, safe sportswear, fair rules, hydration breaks, and adult supervision.',
    readMinutes: 8,
    introduction:
      'Sports should bring laughter, medals, and fitness—never broken glass cuts or preventable collisions! Simple **safety habits** before the whistle blows keep pitches, courts, and school playgrounds joyful for every student.',
    definitions: [
      { term: 'Safety Education', meaning: 'Teaching foresight and sensible habits to **prevent accidents before they occur**.' },
      { term: 'Hazard', meaning: 'Any dangerous condition or object capable of causing injury (broken bottles, potholes, rusty goalposts, wet tiles).' },
      { term: 'Protective Gear', meaning: 'Equipment absorbing impact and shielding vulnerable spots (shin guards, sports shoes, mouthguards, helmets).' },
      { term: 'Officiating', meaning: 'Enforcing fair rules through referees/umpires to stop reckless dangerous tackles.' },
      { term: 'Heat Exhaustion', meaning: 'Dizziness, heavy sweating, and weakness from exercising too hard in hot sun without water or shade.' },
      { term: 'Emergency Action Plan', meaning: 'Clear school procedure knowing who brings the kit, calls parents, and arranges clinic transport.' },
    ],
    formulas: [
      { label: 'Pre-Play Safety Check', expression: 'Inspect Pitch  +  Proper Footwear / Gear  +  Warm-Up  +  Fair Rules  =  Safe Game', notes: 'Remove every stone, nail, glass shard, or loose net BEFORE starting play!' },
    ],
    notes: [
      'Never play football barefoot on stony grounds or wear heavy watches, dangling earrings, or sharp rings during contact games!',
    ],
    sections: [
      {
        heading: 'Checking Facilities and Equipment',
        paragraphs: [
          'Inspect football fields for **potholes, broken glass, exposed iron pegs, and swaying goalposts**. Keep sand pits raked and free of sticks in Long Jump, and verify **wooden benches/swings** have no splintered boards or rusted chains.',
        ],
      },
      {
        heading: 'Smart Rules During Hot Weather',
        paragraphs: [
          'In sunny Nigerian afternoons, schedule strenuous PE in **cooler morning/late-afternoon hours**, enforce mandatory **water breaks every 20 minutes**, and move dizzy players into shade instantly.',
        ],
      },
    ],
    typesList: [
      { name: 'Environmental Safety', description: 'Flat grass, drained puddles, shaded rest benches, clear boundary lines.' },
      { name: 'Equipment Safety', description: 'Properly inflated balls, anchored goalposts, padded landing mats.' },
      { name: 'Personal Readiness', description: 'Proper laced trainers, shin guards, no jewellery, good warm-up.' },
      { name: 'Behavioural Safety', description: 'Respecting referee whistles, zero pushing on stairs/swings, fair play.' },
    ],
    characteristics: [
      'Proactive inspection spots danger before anyone gets hurt.',
      'Adult supervision responds swiftly when mishaps arise.',
      'Clear player spacing prevents collisions on crowded courts.',
      'Stop immediately if lightning thunder approaches open fields!',
    ],
    advantages: [
      'Sharply reduces cuts, sprains, concussions, and heat collapse.',
      'Helps nervous beginners participate confidently.',
      'Extends the lifespan of costly school sports facilities.',
    ],
    disadvantages: [
      'Neglected rusty equipment silently invites tetanus and fractures.',
      'Ignoring lightning storms on open pitches risks fatal strikes.',
    ],
    table: {
      title: 'Common Playground Hazards & Fixes',
      headers: ['Hazard Spotted', 'Injury Risk', 'Instant Safe Fix'],
      rows: [
        ['Broken glass / nails on pitch', 'Deep cuts & tetanus', 'Sweep & remove before kickoff'],
        ['Unanchored metal goalpost', 'Crushing fall injury', 'Bolt/sandbag securely before play'],
        ['Wet slippery concrete court', 'Falls & head bumps', 'Dry thoroughly / pause game'],
        ['Lightning & thunder nearby', 'Electrocution', 'Clear field straight indoors'],
      ],
    },
    diagram: {
      title: '4-Step Safe Play Checklist',
      ascii: '[1. Clear Pitch] -> [2. Proper Shoes & No Jewellery]\n        |                          |\n        v                          v\n[4. Hydrate & Fair Play] <- [3. Warm-Up & Teacher Present]',
      description: 'Running these four quick checks takes 3 minutes and prevents the vast majority of school sports injuries.',
    },
    workedExamples: [
      {
        problem: 'Dark clouds roll overhead and you hear loud thunder while playing inter-house football on an open grass field. What must everyone do?',
        steps: [
          'Open flat grass and metal goalposts attract **lightning strikes**.',
          'Blow the whistle immediately, **halt the match**, and escort players swiftly **indoors away from tall isolated trees**.',
        ],
        answer: 'Pause the match immediately and move everyone safely indoors—never shelter under single tall trees.',
      },
    ],
    keyPoints: [
      'Always clear glass, stones, and potholes before starting any game.',
      'Remove jewellery, wear proper laced sports shoes, and use shin guards in football.',
      'Clear open pitches immediately during lightning storms and take shade/water breaks in heat.',
    ],
    topicSummary: 'Routine pitch inspections, sensible gear, fair officiating, hydration, and lightning awareness keep sports safe and joyful.',
    practiceQuestions: [
      { question: 'Why must players remove watches, rings, and earrings before contact games?', options: ['To look plain', 'To avoid cuts, scratches, and snagging injuries', 'Rules hate gold', 'To run slower'], answer: 'To avoid cuts, scratches, and snagging injuries', explanation: 'Hard jewellery easily cuts faces or tears ears/fingers in play.' },
      { question: 'What should you do FIRST if you spot broken glass on the football field?', options: ['Kick around it', 'Alert staff and safely clear it before playing', 'Cover it with leaves', 'Play barefoot'], answer: 'Alert staff and safely clear it before playing', explanation: 'Removing hazards completely prevents serious lacerations.' },
      { question: 'If thunder and lightning start during an outdoor match, players should:', options: ['Stand under the tallest lone tree', 'Hold the metal goalpost', 'Stop play and go indoors safely', 'Keep playing faster'], answer: 'Stop play and go indoors safely', explanation: 'Indoors shields players from dangerous open-field lightning strikes.' },
      { question: 'Which protective item shields lower legs during football tackles?', options: ['Shin guards', 'Sunglasses', 'Tie', 'Wristwatch'], answer: 'Shin guards', explanation: 'Shin guards absorb kicks and prevent bone bruises/fractures.' },
      { question: 'Exercising hard in fierce midday sun without water risks:', options: ['Better vision', 'Heat exhaustion / dehydration', 'Stronger bones', 'Faster healing'], answer: 'Heat exhaustion / dehydration', explanation: 'Regular shade and water breaks keep body temperature safe.' },
      { question: 'Unanchored portable goalposts pose a serious risk of:', options: ['Improving shots', 'Tipping over and crushing players', 'Dry grass', 'Flat balls'], answer: 'Tipping over and crushing players', explanation: 'Goalposts must always be firmly secured to the ground.' },
    ],
  },
];
