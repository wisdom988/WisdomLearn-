import type {ExtraSubjectTopic} from '../../types';

export const PHE_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-phe-t3-s17',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'Third Term',
    order: 17,
    title: 'Disease Prevention & Mental Health',
    summary: 'Connecting healthy preventive lifestyles—clean habits, sleep, exercise, vaccination—with emotional resilience and strong mental well-being.',
    readMinutes: 9,
    introduction:
      'Preventing illness is far cheaper, kinder, and smarter than waiting until hospital beds fill up! Combining **hygiene and immunization** with **peaceful mental wellness** keeps students energetic, cheerful, and thriving.',
    definitions: [
      { term: 'Disease Prevention', meaning: 'Daily choices and public health actions that **stop sickness before it starts** (vaccines, handwashing, nets, balanced meals).' },
      { term: 'Immunity', meaning: 'The body’s natural defence shield fighting off harmful viruses, bacteria, and parasites.' },
      { term: 'Vaccination (Immunization)', meaning: 'Safe medical dose training your immune system in advance to fight dangerous diseases quickly.' },
      { term: 'Mental Health', meaning: 'Emotional, psychological, and social well-being affecting how we think, handle stress, and relate to others.' },
      { term: 'Vector', meaning: 'Living carrier (e.g., mosquito, housefly, rat) transmitting disease germs from one host to another.' },
      { term: 'Stigma', meaning: 'Unfair shame or teasing directed at someone facing illness or mental distress—always wrong and harmful!' },
    ],
    formulas: [
      { label: 'Prevention Beats Cure Shield', expression: 'Clean Water  +  Vaccines  +  Daily Sleep & Sport  +  Supportive Friendships  =  Strong Wellness', notes: 'Physical health and mental calm reinforce one another directly!' },
    ],
    notes: [
      'Asking a trusted parent, school counsellor, or teacher for help when feeling overwhelmed is **courageous and smart**—never weakness!',
    ],
    sections: [
      {
        heading: 'Three Lines of Disease Prevention',
        paragraphs: [
          '1) **Hygiene & Sanitation**: wash hands, boil/treat dubious water, cover food from flies. 2) **Vector Control**: sleep under **insecticide-treated mosquito nets** and drain puddles. 3) **Medical Defence**: complete childhood vaccinations and seek early clinic care.',
        ],
      },
      {
        heading: 'Caring for Teenage Mental Health',
        paragraphs: [
          'Mood swings, exam worry, and friendship conflicts happen to everyone. Protect your mind with **8–9 hours of sleep**, daily outdoor exercise, honest talks with trusted adults, calm deep breathing, and taking breaks from negative social media.',
        ],
      },
    ],
    typesList: [
      { name: 'Primary Prevention', description: 'Stopping illness altogether: handwashing, vaccines, nets, safe food.' },
      { name: 'Vector Control', description: 'Eliminating mosquito breeding water and screening windows.' },
      { name: 'Mental Self-Care', description: 'Adequate rest, journaling, prayer/reflection, music, trusted support.' },
      { name: 'Anti-Stigma Kindness', description: 'Welcoming recovering classmates warmly instead of gossiping.' },
    ],
    characteristics: [
      'Proactive daily habits cost far less than emergency hospital bills.',
      'Mental illness is a real health issue—never a reason for mockery.',
      'Exercise releases natural feel-good chemicals reducing anxiety.',
      'Vaccines safeguard both the individual and the whole community.',
    ],
    advantages: [
      'Slashes missed school days and keeps exam preparation steady.',
      'Builds resilient, compassionate, balanced young adults.',
      'Saves national healthcare budgets for severe emergencies.',
    ],
    disadvantages: [
      'Ignoring early sadness or stress can quietly deepen into burnout.',
      'Health myths and rumours scare families away from safe vaccines.',
    ],
    table: {
      title: 'Physical vs Mental Preventive Habits',
      headers: ['Focus Area', 'Daily Habit', 'Result'],
      rows: [
        ['Hygiene', 'Soap handwashing & clean water', 'Stops cholera, typhoid & flu'],
        ['Vector Control', 'Treated bed nets & clear gutters', 'Cuts malaria sharply'],
        ['Immunity', 'Timely vaccines & balanced diet', 'Rapid germ defence'],
        ['Mental Health', '8–9 hrs sleep + talk to trusted adult', 'Calm focus & resilience'],
      ],
    },
    diagram: {
      title: 'Three Pillars of Strong Prevention',
      ascii: '   [HYGIENE & NETS] ---> Block germs & mosquitoes\n   [VACCINES & DIET] ---> Strengthen immune shield\n   [SLEEP, SPORT & TALK] ---> Protect calm mental health',
      description: 'Physical defences and emotional care work side by side to keep students thriving.',
    },
    workedExamples: [
      {
        problem: 'A friend feels panicked about upcoming JSS exams, sleeps only 3 hours a night, and stops eating lunch. Give 3 supportive preventive steps.',
        steps: [
          'Encourage **steady 8-hour sleep** and regular nourishing meals—tired brains freeze easily.',
          'Suggest breaking revision into calm **40-minute blocks with short outdoor walks**.',
          'Listen kindly without judging and encourage talking to a **school counsellor or parent**.',
        ],
        answer: 'Restore sleep & meals, study in calm spaced blocks with walks, and involve a trusted adult/counsellor.',
      },
    ],
    keyPoints: [
      'Prevention (vaccines, clean water, bed nets, soap) beats costly cure.',
      'Mental health matters just as much as physical health.',
      'Never tease classmates facing illness or emotional stress; encourage trusted help.',
    ],
    topicSummary: 'Daily hygiene, vaccination, vector control, rest, exercise, and kind support safeguard both body and mind.',
    practiceQuestions: [
      { question: 'What is the body’s natural system defending against germs?', options: ['Immune system', 'Skeletal joint', 'Digestive acid only', 'Posture'], answer: 'Immune system', explanation: 'Immunity detects and destroys viruses, bacteria, and parasites.' },
      { question: 'Living carriers like mosquitoes and houseflies that spread disease are:', options: ['Vitamins', 'Vectors', 'Proteins', 'Sprains'], answer: 'Vectors', explanation: 'Vectors transfer pathogens between hosts.' },
      { question: 'Unfairly shaming someone for health or mental struggles is called:', options: ['First aid', 'Stigma', 'Sportsmanship', 'Hygiene'], answer: 'Stigma', explanation: 'Stigma stops people from seeking timely helpful care.' },
      { question: 'How many hours of sleep should teenagers generally aim for nightly?', options: ['3 hours', '5 hours', '8–9 hours', '15 hours'], answer: '8–9 hours', explanation: 'Quality sleep restores both growing bodies and calm memory.' },
      { question: 'Training the immune system ahead of time safely uses:', options: ['Vaccination', 'Junk food', 'Skipping sleep', 'Stagnant water'], answer: 'Vaccination', explanation: 'Vaccines prime antibody memory before real infection arrives.' },
      { question: 'Who is the BEST person to tell if you feel persistently sad or overwhelmed?', options: ['Strangers online', 'Nobody ever', 'A trusted parent, teacher, or school counsellor', 'Bullies'], answer: 'A trusted parent, teacher, or school counsellor', explanation: 'Safe supportive adults provide guidance and professional help.' },
    ],
  },
  {
    id: 'ng-phe-t3-s18',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'Third Term',
    order: 18,
    title: 'Water Safety & Swimming Strokes Intro',
    summary: 'Understanding vital drowning-prevention rules around pools, rivers, and wells—plus introductory breathing, floating, and the four swimming strokes.',
    readMinutes: 9,
    introduction:
      'Water cools hot Nigerian afternoons and provides joyful full-body exercise—yet careless jumps into deep rivers or unguarded pools claim lives silently every year! **Water safety rules** ALWAYS come before swimming speed.',
    definitions: [
      { term: 'Water Safety', meaning: 'Rules and skills preventing drowning, slips, and panic around pools, rivers, lakes, floods, and wells.' },
      { term: 'Buoyancy (Floating)', meaning: 'Natural upward lift of water supporting a calm relaxed swimmer on their back or stomach.' },
      { term: 'Freestyle (Front Crawl)', meaning: 'Fastest competitive stroke using alternating arm pulls, flutter kick, and side breathing.' },
      { term: 'Breaststroke', meaning: 'Gentle frog-kick stroke with symmetrical gliding arm sweep—great for seeing ahead.' },
      { term: 'Backstroke', meaning: 'Swimming face-up on the back with easy continuous breathing and flutter kick.' },
      { term: 'Butterfly Stroke', meaning: 'Powerful advanced stroke combining simultaneous double-arm pull and undulating dolphin kick.' },
    ],
    formulas: [
      { label: 'Safe Water Rescue Motto', expression: '“REACH  or  THROW  —  DO NOT GO!”', notes: 'Throw a life ring, rope, or plastic jerrycan to a struggling person instead of jumping in blindly!' },
    ],
    notes: [
      'A silent danger: real **drowning people rarely scream loudly** or splash dramatically—they slip quietly upright trying to breathe! Never swim alone without a **trained lifeguard/adult**.',
    ],
    sections: [
      {
        heading: 'Vital Water Safety Rules Around Rivers & Pools',
        paragraphs: [
          'Always **swim with a buddy under adult supervision**; never dive headfirst into **murky shallow rivers** (hidden rocks break necks!); avoid **flooded drains and fast currents**; keep **home wells and water drums tightly covered**; and **walk—never run—on wet pool decks**.',
        ],
      },
      {
        heading: 'First Steps for Beginners Learning to Swim',
        paragraphs: [
          'Start in shallow waist-deep water learning **bubble-blowing exhalation** (exhale smoothly underwater, inhale softly above), **front/back star floating**, **gliding with kickboard**, and gentle **flutter kicking** before combining arm pulls.',
        ],
      },
    ],
    typesList: [
      { name: 'Freestyle (Front Crawl)', description: 'Fastest stroke; alternating arms, quick flutter kick, rhythmic side breath.' },
      { name: 'Backstroke', description: 'Easy face-up breathing; relaxed horizontal body position.' },
      { name: 'Breaststroke', description: 'Smooth frog kick and symmetrical chest glide—conserves energy.' },
      { name: 'Butterfly', description: 'Double-arm over-water recovery plus dolphin kick (most demanding).' },
    ],
    characteristics: [
      'Swimming exercises nearly every muscle with zero jarring joint impact.',
      'Panic wastes oxygen fast—calm floating saves lives!',
      'Clean chlorinated pool water prevents ear, eye, and skin infections.',
      'Tight life jackets are essential during boat or canoe crossings.',
    ],
    advantages: [
      'Life-saving skill guarding against floods and boat mishaps.',
      'Low-impact full-body stamina and lung-capacity builder.',
      'Refreshing stress relief and confidence in water.',
    ],
    disadvantages: [
      'Swimming unattended in murky rivers risks sudden currents or cramps.',
      'Untreated stagnant ponds spread parasites such as bilharzia.',
    ],
    table: {
      title: 'Introductory Guide to the Four Competitive Strokes',
      headers: ['Stroke', 'Body Position', 'Leg Kick', 'Speed / Feel'],
      rows: [
        ['Freestyle', 'Face down (side breath)', 'Flutter kick', 'Fastest'],
        ['Backstroke', 'Face up on back', 'Flutter kick', 'Relaxed, easy breath'],
        ['Breaststroke', 'Face down glide', 'Frog kick', 'Energy-saving'],
        ['Butterfly', 'Face down wave', 'Dolphin kick', 'Most powerful/tiring'],
      ],
    },
    diagram: {
      title: 'Safe Rescue Ladder for Non-Lifeguards',
      ascii: '1. SHOUT for adult / lifeguard help immediately!\n2. REACH with a long pole, stick, or towel from firm bank.\n3. THROW a floating jerrycan, tyre tube, or rope.\n   (NEVER jump in untrained — victim may pull you under!)',
      description: 'Staying anchored on solid land rescues victims without risking a double drowning tragedy.',
    },
    workedExamples: [
      {
        problem: 'Two friends spot a classmate splashing weakly far from a deep river bank. Neither is a trained lifeguard. What exact steps should they take?',
        steps: [
          '**Do NOT jump in** — a panicking swimmer can accidentally pull a rescuer underwater.',
          '**Shout loudly for adults** nearby immediately.',
          'Grab a **long bamboo pole** (**Reach**) or toss a sealed **empty floating plastic gallon/rope** (**Throw**) from safe firm bank.',
        ],
        answer: 'Call adults immediately, stay on safe ground, and REACH with a pole or THROW a sealed floating object.',
      },
    ],
    keyPoints: [
      'Never swim alone; always wear life jackets in boats and cover wells/drums.',
      '“Reach or Throw — Don’t Go!” protects untrained helpers from drowning too.',
      'Four competitive strokes: Freestyle, Backstroke, Breaststroke, and Butterfly.',
    ],
    topicSummary: 'Water safety vigilance, calm floating, life-jacket habits, and the four basic swimming strokes turn water from a hazard into a lifelong skill.',
    practiceQuestions: [
      { question: 'What is the safest rescue rule for an untrained student seeing someone drowning?', options: ['Jump straight in alone', 'Reach or Throw — Don’t Go!', 'Turn away quietly', 'Dive headfirst'], answer: 'Reach or Throw — Don’t Go!', explanation: 'Extend a pole or throw a floating object from safe ground while calling adults.' },
      { question: 'Which swimming stroke is generally the FASTEST?', options: ['Breaststroke', 'Backstroke', 'Freestyle (Front Crawl)', 'Floating'], answer: 'Freestyle (Front Crawl)', explanation: 'Alternating pulls and rapid flutter kicks make freestyle quickest.' },
      { question: 'Which stroke allows you to swim face-up with effortless breathing?', options: ['Butterfly', 'Backstroke', 'Breaststroke', 'Front Crawl'], answer: 'Backstroke', explanation: 'Face stays out of water throughout backstroke.' },
      { question: 'Why should you NEVER dive headfirst into unfamiliar murky rivers?', options: ['Water is cold', 'Hidden rocks or shallow beds can break the neck', 'Fish bite', 'Hair gets wet'], answer: 'Hidden rocks or shallow beds can break the neck', explanation: 'Cloudy water conceals deadly rocks and depth drops.' },
      { question: 'Which kick belongs to the Breaststroke?', options: ['Frog kick', 'Flutter kick', 'Scissors only', 'No kick'], answer: 'Frog kick', explanation: 'Breaststroke sweeps feet out and together like a frog.' },
      { question: 'What safety item MUST passengers wear when boarding open wooden boats/canoes?', options: ['Heavy boots', 'Fitted life jacket', 'Jeans', 'Sunglasses'], answer: 'Fitted life jacket', explanation: 'Life jackets float unconscious or non-swimming passengers safely.' },
    ],
  },
  {
    id: 'ng-phe-t3-s19',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'Third Term',
    order: 19,
    title: 'Communicable Diseases (Malaria, Cholera)',
    summary: 'Understanding how infectious pathogens spread through vectors, water, air, or contact—and how to prevent malaria, cholera, typhoid, TB, and HIV.',
    readMinutes: 10,
    introduction:
      'Infectious (**communicable**) diseases jump from one person or animal to another through tiny microbes—bacteria, viruses, fungi, or parasites. Knowing **exact transmission routes** lets us break the chain and stop outbreaks cold!',
    definitions: [
      { term: 'Communicable Disease', meaning: 'Illness caused by harmful **pathogens** that can spread from an infected person, animal, or source to a healthy person.' },
      { term: 'Pathogen', meaning: 'Microscopic disease-causing germ: **virus, bacterium, protozoan, or fungus**.' },
      { term: 'Malaria', meaning: 'Parasitic disease (**Plasmodium**) transmitted by the bite of an infected female **Anopheles mosquito**.' },
      { term: 'Cholera', meaning: 'Acute bacterial diarrhoeal infection (**Vibrio cholerae**) spread by drinking water or eating food contaminated by faeces.' },
      { term: 'Typhoid Fever', meaning: 'Bacterial fever (**Salmonella Typhi**) spread through unsafe water/food and flies.' },
      { term: 'ORS (Oral Rehydration Salt)', meaning: 'Life-saving clean water + salt + sugar mix reversing deadly dehydration during cholera/diarrhoea.' },
    ],
    formulas: [
      { label: 'Chain of Infection', expression: 'Pathogen  →  Source/Host  →  Exit  →  Transmission Mode  →  Entry  →  New Host', notes: 'Breaking ANY single link stops the disease completely!' },
    ],
    notes: [
      'Remember **Cholera kills mainly through rapid DEHYDRATION**—start **ORS immediately** and rush to a clinic/hospital without delay!',
    ],
    sections: [
      {
        heading: 'Four Major Transmission Routes',
        paragraphs: [
          '1) **Vector-borne** (mosquitoes → malaria). 2) **Water/Food-borne** (dirty water, unwashed fruit, flies → cholera, typhoid). 3) **Airborne droplets** (coughing/sneezing → flu, TB, measles). 4) **Blood/Body fluid contact** (unsterilized blades/needles → HIV, Hepatitis B).',
        ],
      },
      {
        heading: 'Smart Community Prevention',
        paragraphs: [
          'Sleep nightly under **ITNs (insecticide-treated nets)**, drain puddles, **boil/filter dubious drinking water**, cover leftovers from flies, wash hands with soap after toilets, cover coughs inside elbows, and **never share razor blades or toothbrushes**.',
        ],
      },
    ],
    typesList: [
      { name: 'Malaria (Protozoan)', description: 'Spread by female Anopheles mosquito; chills, high fever, headache, vomiting.' },
      { name: 'Cholera (Bacterium)', description: 'Severe “rice-water” diarrhoea & dehydration from contaminated water.' },
      { name: 'Tuberculosis (Bacterium)', description: 'Airborne persistent cough (>2 weeks) treated completely with clinic antibiotics.' },
      { name: 'HIV / Hepatitis B (Viruses)', description: 'Spread via infected blood/body fluids—NOT by shaking hands, hugging, or sharing spoons!' },
    ],
    characteristics: [
      'Always caused by living/infectious microbes (unlike diabetes or cancer).',
      'Often preventable through low-cost hygiene, nets, and vaccines.',
      'Requires full prescribed clinic drug courses (never stop antibiotics halfway!).',
      'Early detection protects both patient recovery and classmates.',
    ],
    advantages: [
      'Knowing real transmission facts ends fear and false stigma.',
      'Clean sanitation wipes out cholera and typhoid rapidly.',
      'ITN bed nets slash childhood malaria deaths massively.',
    ],
    disadvantages: [
      'Self-medicating or stopping antimalarials early builds drug resistance.',
      'Open defecation triggers explosive rainy-season cholera outbreaks.',
    ],
    table: {
      title: 'Common Communicable Diseases Summary',
      headers: ['Disease', 'Pathogen', 'Spread By', 'Top Prevention'],
      rows: [
        ['Malaria', 'Plasmodium (protozoan)', 'Female Anopheles bite', 'Treated net + drain puddles'],
        ['Cholera', 'Vibrio cholerae (bact.)', 'Contaminated water/food', 'Safe water, soap, toilets'],
        ['Typhoid', 'Salmonella (bact.)', 'Unsafe water/flies', 'Wash food, cover meals'],
        ['TB', 'Mycobacterium (bact.)', 'Airborne cough droplets', 'Ventilation, BCG, clinic meds'],
        ['HIV', 'Virus', 'Blood / sharp objects / unsafe fluids', 'No shared blades; safe choices'],
      ],
    },
    diagram: {
      title: 'Breaking Malaria & Cholera Chains',
      ascii: 'Malaria:  Mosquito --(X: ITN Net + No Puddles)--> Healthy Child\nCholera:  Dirty H2O --(X: Boil/Filter + Soap)---> Healthy Family',
      description: 'Targeted shields cut off the exact route each pathogen relies on to spread.',
    },
    workedExamples: [
      {
        problem: 'During heavy floods, three neighbours develop sudden watery diarrhoea and dizziness. What immediate home step and next step are crucial?',
        steps: [
          'Suspect **waterborne cholera / acute diarrhoea** causing dangerous fluid loss.',
          'Begin safe clean **ORS sips immediately** to fight dehydration.',
          'Rush patients to the **nearest clinic/hospital immediately** and boil/treat all household drinking water.',
        ],
        answer: 'Start ORS right away, seek urgent hospital care, and boil/chlorinate drinking water plus wash hands with soap.',
      },
    ],
    keyPoints: [
      'Malaria spreads via female Anopheles mosquitoes; Cholera via contaminated water/food.',
      'ORS combats dangerous dehydration fast while heading to clinic care.',
      'HIV cannot spread via shaking hands, hugging, mosquito bites, or shared plates.',
    ],
    topicSummary: 'Identifying pathogens and transmission routes enables fast, practical shields against malaria, cholera, typhoid, TB, and bloodborne viruses.',
    practiceQuestions: [
      { question: 'Which mosquito transmits Malaria parasites to humans?', options: ['Male Culex', 'Female Anopheles mosquito', 'Housefly', 'Tsetse fly'], answer: 'Female Anopheles mosquito', explanation: 'Only the female Anopheles feeds on blood and transmits Plasmodium.' },
      { question: 'Cholera spreads mainly through:', options: ['Mosquito bites', 'Contaminated drinking water and food', 'Shaking hands', 'Cold wind'], answer: 'Contaminated drinking water and food', explanation: 'Cholera bacteria enter through unsafe water or poorly handled food.' },
      { question: 'What life-saving solution replaces lost fluids and salts in acute diarrhoea?', options: ['Carbonated soda', 'ORS (Oral Rehydration Salt)', 'Strong tea', 'Dry bread'], answer: 'ORS (Oral Rehydration Salt)', explanation: 'ORS rapidly reverses deadly dehydration.' },
      { question: 'Which of the following does NOT transmit HIV?', options: ['Shared unsterilized razor blade', 'Shaking hands or hugging', 'Contaminated blood', 'Unsterilized needle'], answer: 'Shaking hands or hugging', explanation: 'Casual touch, sharing desks, or mosquito bites never spread HIV.' },
      { question: 'Why must you finish a FULL prescribed course of antibiotics or antimalarials?', options: ['Waste tablets', 'Prevent germ survival and drug resistance', 'Sleep longer', 'Lower appetite'], answer: 'Prevent germ survival and drug resistance', explanation: 'Stopping early leaves tough microbes alive that resist future treatment.' },
      { question: 'Typhoid and Cholera are caused by which pathogen group?', options: ['Bacteria', 'Fungi', 'Dust', 'Sprains'], answer: 'Bacteria', explanation: 'Both are bacterial infections of the digestive tract.' },
    ],
  },
  {
    id: 'ng-phe-t3-s20',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'Third Term',
    order: 20,
    title: 'Non-Communicable Diseases Prevention',
    summary: 'Understanding lifestyle and genetic non-communicable diseases (hypertension, diabetes, asthma, cancer, sickle cell) and daily habits that lower risk.',
    readMinutes: 9,
    introduction:
      'You cannot “catch” **diabetes, high blood pressure, asthma, or sickle cell** by sitting next to a classmate—yet these **non-communicable diseases (NCDs)** account for rising illness in modern cities when people eat too much sugar/salt and stop moving!',
    definitions: [
      { term: 'Non-Communicable Disease (NCD)', meaning: 'Medical condition **NOT caused by spreading germs**; develops from genetics, environment, ageing, or lifestyle habits.' },
      { term: 'Hypertension', meaning: 'Persistently **high blood pressure** straining the heart, brain, and kidneys (“silent killer”).' },
      { term: 'Diabetes Mellitus', meaning: 'Condition where blood **sugar (glucose)** stays too high due to low or ineffective insulin.' },
      { term: 'Asthma', meaning: 'Chronic airway inflammation causing wheezing and tight chest triggered by dust, smoke, or cold air.' },
      { term: 'Sickle Cell Disorder', meaning: 'Inherited genetic blood condition producing crescent-shaped red blood cells causing pain crises (know your genotype!).' },
      { term: 'Obesity', meaning: 'Excessive unhealthy body fat buildup raising risks of heart disease, stroke, and Type 2 diabetes.' },
    ],
    formulas: [
      { label: 'Lifestyle Shield Against NCDs', expression: 'Whole Foods (Less Salt/Sugar)  +  60 min Daily Activity  +  No Tobacco / Alcohol  =  Low Risk', notes: 'Many adult NCD risks begin quietly with teenage habits!' },
    ],
    notes: [
      'Remember **zero stigma**! Always **know your blood genotype (AA, AS, SS)** before adulthood so informed families help prevent sickle cell complications wisely.',
    ],
    sections: [
      {
        heading: 'Modifiable vs Non-Modifiable Risk Factors',
        paragraphs: [
          'You cannot change **age or genetics** (non-modifiable), so focus strongly on **modifiable choices**: cutting salty seasoning cubes/junk soda, eating leafy vegetables & fruits, walking/playing daily, keeping smoke-free lungs, and attending regular check-ups.',
        ],
      },
      {
        heading: 'Supporting Classmates With Asthma or Sickle Cell',
        paragraphs: [
          'Avoid chalk dust clouds around **asthmatic** friends and let them carry rescue **inhalers** freely. Keep **sickle cell** classmates warmly dressed in cold weather, well hydrated with clean water, and rested promptly during pain crises.',
        ],
      },
    ],
    typesList: [
      { name: 'Cardiovascular Diseases', description: 'Hypertension, stroke, heart attack linked to high salt, fat, smoking, inactivity.' },
      { name: 'Type 2 Diabetes', description: 'High blood sugar linked strongly to excess sugary drinks and low exercise.' },
      { name: 'Chronic Lung Conditions', description: 'Asthma triggered by smoke/dust/allergens; bronchitis linked to tobacco.' },
      { name: 'Inherited Conditions', description: 'Sickle cell disorder passed genetically—not contagious!' },
    ],
    characteristics: [
      'Cannot jump from person to person through coughs, water, or touch.',
      'Often develop slowly and silently over years (regular screening helps!).',
      'Huge fraction of adult heart/diabetes cases are lifestyle-preventable.',
      'Early healthy teenage habits build lifelong protection.',
    ],
    advantages: [
      'Healthy diet and sport give energy today AND protect heart health decades later.',
      'Regular BP and blood-sugar checks catch problems early while easy to manage.',
      'Genotype awareness empowers wise future family planning.',
    ],
    disadvantages: [
      'Sedentary screen-heavy living drives rising youth obesity.',
      'Late detection of hypertension risks sudden stroke or kidney harm.',
    ],
    table: {
      title: 'Communicable vs Non-Communicable Diseases',
      headers: ['Feature', 'Communicable Disease', 'Non-Communicable Disease'],
      rows: [
        ['Caused By', 'Pathogens (germs/parasites)', 'Lifestyle, genetics, environment'],
        ['Contagious?', 'YES — spreads host to host', 'NO — never catches by contact'],
        ['Examples', 'Malaria, cholera, TB, flu', 'Hypertension, diabetes, asthma, sickle cell'],
        ['Main Shield', 'Hygiene, nets, vaccines', 'Healthy diet, exercise, no smoke, screening'],
      ],
    },
    diagram: {
      title: 'Four Keys to NCD Prevention',
      ascii: ' [EAT WISELY]      (less salt, less sugar, more fruit/veg)\n [MOVE DAILY]      (60 min play, walk, sport)\n [STAY SMOKE-FREE] (zero tobacco & vaping)\n [CHECK REGULARLY] (BP, sugar & genotype awareness)',
      description: 'Four practical daily decisions prevent the majority of modern lifestyle illnesses.',
    },
    workedExamples: [
      {
        problem: 'A student avoids sitting beside a classmate who has sickle cell disorder, afraid of “catching it.” How would you politely correct this misunderstanding?',
        steps: [
          'Explain gently that sickle cell is **inherited genetically at birth**, NOT caused by bacteria or viruses.',
          'You can safely **share desks, eat together, hug, and play**—just encourage good water intake and warmth!',
        ],
        answer: 'Sickle cell is genetic and completely non-contagious; show warmth and inclusion, never fear or avoidance.',
      },
    ],
    keyPoints: [
      'NCDs (diabetes, hypertension, asthma, sickle cell) do NOT spread from person to person.',
      'Cut excess salt, sugar, and tobacco while exercising daily to lower NCD risk.',
      'Regular health checks catch silent hypertension early.',
    ],
    topicSummary: 'Understanding lifestyle and genetic non-communicable diseases replaces fear with smart daily diet, movement, smoke-free living, and check-ups.',
    practiceQuestions: [
      { question: 'Which of the following is a NON-communicable disease?', options: ['Cholera', 'Malaria', 'Hypertension (high BP)', 'Tuberculosis'], answer: 'Hypertension (high BP)', explanation: 'Hypertension is non-contagious and linked to lifestyle/genetics.' },
      { question: 'Why is Hypertension often nicknamed the “silent killer”?', options: ['It makes people shout', 'It shows few clear symptoms until severe harm occurs', 'It spreads by cough', 'Only affects fish'], answer: 'It shows few clear symptoms until severe harm occurs', explanation: 'Many people feel fine until sudden stroke or heart strain strikes.' },
      { question: 'Which daily habit BEST helps prevent Type 2 diabetes?', options: ['Drinking 5 sodas daily', 'Cutting sugary drinks and exercising regularly', 'Skipping all water', 'Sleeping 2 hours'], answer: 'Cutting sugary drinks and exercising regularly', explanation: 'Balanced whole foods and movement keep blood sugar steady.' },
      { question: 'Sickle cell disorder is transmitted by:', options: ['Mosquitoes', 'Dirty water', 'Inherited genes from parents', 'Sharing spoons'], answer: 'Inherited genes from parents', explanation: 'Sickle cell is strictly inherited genetically, never contagious.' },
      { question: 'Which trigger commonly sparks an asthma wheezing attack?', options: ['Clean fresh air', 'Chalk dust, smoke, or strong fumes', 'Drinking water', 'Reading'], answer: 'Chalk dust, smoke, or strong fumes', explanation: 'Smoke and dust irritate sensitive asthmatic airways.' },
      { question: 'Which risk factor for heart disease IS modifiable (you can change it)?', options: ['Your birth age', 'Inherited family genes', 'Daily diet and exercise habits', 'Your blood genotype'], answer: 'Daily diet and exercise habits', explanation: 'Lifestyle habits can be improved immediately at any age.' },
    ],
  },
  {
    id: 'ng-phe-t3-s21',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'Third Term',
    order: 21,
    title: 'Substance Abuse & Sports Doping',
    summary: 'Examining the dangers of drug misuse, smoking, alcohol, peer pressure, and banned performance-enhancing doping—plus assertive refusal skills.',
    readMinutes: 9,
    introduction:
      'True champions earn medals through **sweat, skill, sleep, and clean fuel**—never illegal pills or harmful substances! Knowing how **drug abuse and sports doping** hijack the brain and heart protects your future dreams.',
    definitions: [
      { term: 'Drug Abuse', meaning: 'Using illegal drugs OR misusing prescribed medicines **without a doctor’s guidance**, harming body, mind, or society.' },
      { term: 'Substance Addiction', meaning: 'Compulsive loss of control where the brain craves a harmful substance despite dangerous damage.' },
      { term: 'Self-Medication', meaning: 'Swallowing random unprescribed tablets (e.g., antibiotics or painkillers) without qualified medical advice.' },
      { term: 'Sports Doping', meaning: 'Illegal use of banned **performance-enhancing drugs** (anabolic steroids, stimulants) to cheat fairly in sport.' },
      { term: 'Peer Pressure', meaning: 'Social push from friends or older youths daring you to try risky harmful habits just to “fit in.”' },
      { term: 'NDLEA & WADA', meaning: '**NDLEA** fights drug abuse/trafficking in Nigeria; **WADA** polices fair clean anti-doping in world sports.' },
    ],
    formulas: [
      { label: 'Assertive Refusal Formula (S.A.F.E.)', expression: 'Firm “NO!”  +  Clear Reason  +  Walk Away  +  Tell Trusted Adult', notes: 'True friends respect your “No” and never push poison into your hand!' },
    ],
    notes: [
      'A strict warning: **fake vapes, tramadol, codeine syrup, shisha, and “energy” pills** offered at parties can cause sudden heart failure, seizures, addiction, and ruined careers!',
    ],
    sections: [
      {
        heading: 'Harmful Effects of Drugs, Tobacco & Alcohol',
        paragraphs: [
          'Smoking/shisha **blackens lungs** and causes cancer; excess alcohol damages the **liver and decision-making brain**; illegal stimulants/opioids wreck **memory, academic dreams, heart rhythm, and mental stability**—often pushing victims toward crime and debt.',
        ],
      },
      {
        heading: 'Why Doping Destroys Athletes',
        paragraphs: [
          'Anabolic steroids cause **severe liver injury, stunted teen growth, aggressive rage, and heart attacks**—plus **lifetime sports bans**, stripped medals, and ruined reputation when caught by WADA urine/blood tests!',
        ],
      },
    ],
    typesList: [
      { name: 'Prescribed Drug Misuse', description: 'Taking excess painkillers, tramadol, or cough syrups without doctor dosing.' },
      { name: 'Illicit Narcotics / Stimulants', description: 'Cannabis, cocaine, methamphetamine—severely addictive and illegal.' },
      { name: 'Gateway Legal Substances', description: 'Alcohol, cigarettes, shisha, unregulated energy mixtures.' },
      { name: 'Banned Sports Doping', description: 'Anabolic steroids, EPO, illegal stimulants cheating fair competition.' },
    ],
    characteristics: [
      'Brain addiction rewires judgment quickly—even “just trying once” risks hooks.',
      'True confidence says NO firmly without needing excuses.',
      'Clean training builds lasting strength that never gets stripped away.',
      'Recovery clinics and counselling help addicted victims heal.',
    ],
    advantages: [
      'Staying drug-free keeps minds razor-sharp, wallets safe, and futures open.',
      'Clean sportsmanship preserves honest pride in every medal won.',
      'Refusing peer pressure inspires younger students bravely.',
    ],
    disadvantages: [
      'Abuse traps youths in dropout, accidents, illness, and legal trouble.',
      'Doping steals trust from entire national sports teams.',
    ],
    table: {
      title: 'Common Abused Substances & Key Dangers',
      headers: ['Substance', 'Main Body Harm', 'Life / Sport Impact'],
      rows: [
        ['Tobacco / Shisha / Vape', 'Lung cancer, weak stamina', 'Shortness of breath during runs'],
        ['Alcohol', 'Liver & brain damage', 'Drunk crashes, poor focus'],
        ['Tramadol / Codeine misuse', 'Seizures, addiction, breathing stop', 'Dropout, hospital emergencies'],
        ['Anabolic Steroids (Doping)', 'Heart & liver failure, stunted growth', 'Medals stripped & competition ban'],
      ],
    },
    diagram: {
      title: 'Peer Pressure Response Fork',
      ascii: '[Offered Harmful Pill / Drink]\n       /                  \\\n  (Say “Sure once”)     (Firm “NO, I’m good!” + Leave)\n      |                          |\n [Risk Addiction/Harm]    [Sharp Mind + Clean Future]',
      description: 'One calm confident refusal protects years of hard work, health, and family pride.',
    },
    workedExamples: [
      {
        problem: 'Before an inter-school sprint, an older guy whispers: “Take this magic tablet—it will double your speed and nobody will know!” What should you do?',
        steps: [
          'Recognize dangerous **sports doping** risking severe heart harm and disqualification.',
          'Refuse **firmly and walk away immediately** back to teammates.',
          'Report the offer quietly to your **coach, PE teacher, or parent** so other athletes stay safe.',
        ],
        answer: 'Refuse firmly, walk away, never swallow unknown pills, and report the offer to a trusted coach/teacher.',
      },
    ],
    keyPoints: [
      'Drug abuse harms brain, lungs, liver, heart, and academic dreams.',
      'Sports doping cheats fairness, causes serious organ damage, and ends careers.',
      'Use firm polite refusal skills and seek trusted adult help around peer pressure.',
    ],
    topicSummary: 'Clean living, assertive refusal of peer pressure, and respect for anti-doping rules protect both lifelong health and genuine sporting glory.',
    practiceQuestions: [
      { question: 'Which agency fights illegal drug abuse and trafficking in Nigeria?', options: ['FRSC', 'NDLEA', 'SON', 'NEMA'], answer: 'NDLEA', explanation: 'The National Drug Law Enforcement Agency (NDLEA) leads drug control.' },
      { question: 'Using banned steroids to unfairly boost athletic speed is called:', options: ['Warm-up', 'Sports doping', 'Hydration', 'Fair play'], answer: 'Sports doping', explanation: 'Doping cheats sport rules and threatens organ health.' },
      { question: 'Swallowing unprescribed leftover medicines without doctor advice is:', options: ['First aid', 'Self-medication / drug misuse', 'Nutrition', 'Vaccination'], answer: 'Self-medication / drug misuse', explanation: 'Incorrect dosing risks poisoning, allergies, or addiction.' },
      { question: 'Which organ is most severely damaged by heavy alcohol abuse?', options: ['Liver (and brain)', 'Toenails', 'Hair', 'Teeth enamel only'], answer: 'Liver (and brain)', explanation: 'Long-term alcohol toxicity scars the liver and harms brain cells.' },
      { question: 'What is the BEST immediate action when a friend pushes cigarettes or pills on you?', options: ['Try half to stay polite', 'Say a firm NO and walk away', 'Hide it in your pocket', 'Keep hanging out silently'], answer: 'Say a firm NO and walk away', explanation: 'Firm assertive refusal + leaving stops peer pressure cleanly.' },
      { question: 'Shisha smoking and vaping are:', options: ['100% harmless fruit air', 'Harmful nicotine/chemical habits hurting lungs', 'Required for football', 'Recommended vitamins'], answer: 'Harmful nicotine/chemical habits hurting lungs', explanation: 'Both deliver addictive nicotine and lung-damaging toxins.' },
    ],
  },
  {
    id: 'ng-phe-t3-s22',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'Third Term',
    order: 22,
    title: 'Mental Health, Rest & Stress Care',
    summary: 'Practising practical teenage stress relief, deep breathing, restful sleep, digital balance, gratitude, and healthy emotional expression.',
    readMinutes: 8,
    introduction:
      'Phones need charging overnight—and **human brains need daily rest even more!** Learning healthy ways to handle **school pressure, disappointment, and worry** turns stressful seasons into calm steady growth.',
    definitions: [
      { term: 'Stress', meaning: 'The body and mind’s natural response to challenging demands, deadlines, or sudden changes.' },
      { term: 'Rest & Sleep', meaning: 'Quiet recovery periods repairing muscle tissue, consolidating memory, and resetting emotional balance.' },
      { term: 'Burnout', meaning: 'Severe exhaustion, irritability, and loss of motivation caused by relentless stress without rest breaks.' },
      { term: 'Resilience', meaning: 'Inner strength to **bounce back**, learn from setbacks, and keep moving forward calmly.' },
      { term: 'Healthy Coping', meaning: 'Safe calming habits like exercise, music, deep breathing, journaling, prayer, or talking with trusted people.' },
      { term: 'Digital Balance', meaning: 'Limiting late-night screen scrolling so sleep, real friendships, and focus stay sharp.' },
    ],
    formulas: [
      { label: '4–4–4 Calm Breathing Reset', expression: 'Breathe IN slowly (4 sec)  →  Hold gently (4 sec)  →  Exhale fully (4 sec)', notes: 'Repeat 4 times whenever exam nerves or anger flare up!' },
    ],
    notes: [
      'Avoid doom-scrolling bright phones **1 hour before bed**—blue light tricks your brain into staying awake and shrinks deep restful sleep!',
    ],
    sections: [
      {
        heading: 'Warning Signs You Need Rest',
        paragraphs: [
          'Frequent **headaches, snapping angrily at loved ones, forgetting simple homework, racing heartbeat, or heavy fatigue** tell you it is time to pause, hydrate, sleep properly, and lighten the load.',
        ],
      },
      {
        heading: 'Building Everyday Emotional Strength',
        paragraphs: [
          'Break huge intimidating tasks into **tiny manageable steps**, celebrate small wins, keep a short **gratitude list**, play outdoors with friends, and remember: **one bad test score NEVER defines your worth!**',
        ],
      },
    ],
    typesList: [
      { name: 'Positive Eustress', description: 'Helpful mild excitement before a match or debate sharpening focus.' },
      { name: 'Harmful Distress', description: 'Overwhelming panic or nonstop pressure causing headaches and sleeplessness.' },
      { name: 'Active Rest', description: 'Light walking, drawing, music, gentle stretching recharging tired minds.' },
      { name: 'Passive Rest', description: 'Deep uninterrupted nighttime sleep (8–9 hours for teens).' },
    ],
    characteristics: [
      'Healthy minds feel ALL emotions—joy, anger, grief—without hiding forever.',
      'Structured timetables slash last-minute panic dramatically.',
      'Real-life friendships buffer loneliness far better than online likes.',
      'Seeking early support prevents small worries from snowballing.',
    ],
    advantages: [
      'Sharper exam recall and calmer decision-making under pressure.',
      'Stronger immunity and fewer tension headaches.',
      'Happier, kinder relationships at home and school.',
    ],
    disadvantages: [
      'All-night cramming destroys memory recall the very next morning.',
      'Bottling anger or sadness inside erupts painfully later.',
    ],
    table: {
      title: 'Healthy Coping vs Unhealthy Coping',
      headers: ['Healthy Coping Habits', 'Unhealthy Habits to Avoid'],
      rows: [
        ['8–9 hrs sleep & calm timetable', 'All-night cramming & skipping meals'],
        ['4–4–4 deep breathing & sports', 'Fighting, yelling, or blaming others'],
        ['Talking to parent/teacher/friend', 'Bottling pain silently in isolation'],
        ['Taking short screen-free breaks', 'Endless late-night phone scrolling'],
      ],
    },
    diagram: {
      title: 'Daily Energy & Recharge Cycle',
      ascii: '[FOCUSED STUDY / PLAY] ---> [SHORT BREAK + WATER]\n           ^                         |\n           |                         v\n [SHARP FRESH MIND] <--- [8–9 HRS DEEP SLEEP]',
      description: 'Steady alternating cycles of effort and genuine rest outperform nonstop exhaustion every time.',
    },
    workedExamples: [
      {
        problem: 'Titi sits frozen the night before Mathematics exams feeling panic and wanting to stay awake reading till 4:00 AM. What plan serves her better?',
        steps: [
          'Do 4 cycles of **calm 4–4–4 breathing** and drink water.',
          'Review **key formulas gently for 45 minutes**, pack her bag, and **sleep early (at least 7–8 hrs)** so her brain locks in memory cleanly.',
        ],
        answer: 'Pause with deep breathing, review key formulas calmly for 45 min, and sleep properly instead of cramming all night.',
      },
    ],
    keyPoints: [
      '8–9 hours of sleep locks memory into place and restores emotional calm.',
      'Use 4–4–4 breathing, short walks, and talking to trusted adults to defuse stress.',
      'Limit late-night phone screens so deep restful sleep stays protected.',
    ],
    topicSummary: 'Consistent sleep, calm breathing, balanced timetables, active play, and honest conversations build resilient teenage mental health.',
    practiceQuestions: [
      { question: 'Deep exhaustion from relentless unrelieved stress is called:', options: ['Flexibility', 'Burnout', 'Agility', 'Resilience'], answer: 'Burnout', explanation: 'Burnout drains energy, mood, and motivation until rest is restored.' },
      { question: 'Why should students avoid bright phones right before bedtime?', options: ['Saves shoes', 'Blue screen light disrupts brain sleep signals', 'Phones explode', 'Makes room cold'], answer: 'Blue screen light disrupts brain sleep signals', explanation: 'Screens suppress sleepy melatonin hormones and delay deep rest.' },
      { question: 'The ability to bounce back calmly from setbacks is known as:', options: ['Resilience', 'Distress', 'Stigma', 'Fatigue'], answer: 'Resilience', explanation: 'Resilience turns mistakes into growth instead of despair.' },
      { question: 'Which coping habit is HEALTHIEST before an important exam?', options: ['All-night cramming', 'Calm breathing, light revision, and solid sleep', 'Skipping all food', 'Panic scrolling'], answer: 'Calm breathing, light revision, and solid sleep', explanation: 'Rested minds recall facts far more accurately than exhausted ones.' },
      { question: 'How many hours of sleep support healthy teen learning best?', options: ['3–4 hrs', '5 hrs', '8–9 hrs', '16 hrs'], answer: '8–9 hrs', explanation: 'Adequate nightly sleep repairs muscles and consolidates memory.' },
      { question: 'Helpful motivating excitement before a big game is sometimes called:', options: ['Eustress', 'Burnout', 'Exhaustion', 'Anxiety disorder'], answer: 'Eustress', explanation: 'Positive eustress sharpens alertness and enthusiasm.' },
    ],
  },
  {
    id: 'ng-phe-t3-s23',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'Third Term',
    order: 23,
    title: 'Environmental Health & Waste Disposal',
    summary: 'Connecting clean air, safe water, the 3Rs (Reduce, Reuse, Recycle), composting, and proper sewage/refuse disposal to healthy Nigerian communities.',
    readMinutes: 9,
    introduction:
      'Every plastic sachet dropped into a gutter comes straight back during rainy season as **flooded streets, mosquitoes, and polluted water**! **Environmental health** protects the shared air, soil, and rivers keeping every Nigerian alive.',
    definitions: [
      { term: 'Environmental Health', meaning: 'Maintaining clean air, safe water, sanitary soil, and safe homes to prevent environmental disease.' },
      { term: 'Pollution', meaning: 'Introducing harmful smoke, chemicals, noise, or waste into air, water, or land.' },
      { term: 'The 3Rs', meaning: '**Reduce** waste first, **Reuse** durable items, **Recycle** glass/plastic/paper into new products.' },
      { term: 'Biodegradable Waste', meaning: 'Natural organic waste (peels, leaves, leftover food) that rots harmlessly into rich **compost**.' },
      { term: 'Non-Biodegradable Waste', meaning: 'Man-made waste (plastics, nylon, cans, glass) taking **hundreds of years** to break down—must be reused or recycled!' },
      { term: 'Composting', meaning: 'Controlled rotting of organic kitchen/garden waste into nutrient-rich dark fertilizer.' },
    ],
    formulas: [
      { label: 'Waste Hierarchy Priority', expression: 'REDUCE (best!)  →  REUSE  →  RECYCLE / COMPOST  →  Safe Sanitary Landfill', notes: 'Burning open plastic piles releases **toxic choking fumes** harming lungs!' },
    ],
    notes: [
      'A classic environmental rule: **never pour used engine oil, batteries, or plastic into street drains**—it poisons underground borehole water!',
    ],
    sections: [
      {
        heading: 'Sorting Household Waste Cleanly',
        paragraphs: [
          'Keep **two simple bins**: **Green Bin** for biodegradable food scraps and leaves (ready for composting!) and **Blue/Yellow Bin** for dry clean recyclables (PET bottles, cardboard, cans) sold cleanly to recycling hubs.',
        ],
      },
      {
        heading: 'Safe Sewage and Water Protection',
        paragraphs: [
          'Build **flush toilets / septic tanks or ventilated improved pit (VIP) latrines** at least **15–30 metres away** from wells or boreholes so sewage never seeps into drinking water.',
        ],
      },
    ],
    typesList: [
      { name: 'Air Pollution', description: 'Generator smoke, bush burning, open plastic fires, old vehicle exhaust.' },
      { name: 'Water Pollution', description: 'Open defecation, soap runoff, oil spills, industrial dyes entering rivers.' },
      { name: 'Land / Litter Pollution', description: 'Single-use sachets, plastic bottles, dumped broken electronics.' },
      { name: 'Noise Pollution', description: 'Relentless loud speakers and horns damaging hearing and calm sleep.' },
    ],
    characteristics: [
      'Clean surroundings slash flooding and vector-borne diseases.',
      'Tree planting cools hot streets and absorbs carbon dioxide.',
      'Simple daily sorting makes recycling profitable for local youth.',
      'Zero open burning safeguards asthmatic and children’s lungs.',
    ],
    advantages: [
      'Cuts cholera, malaria, asthma, and rainy-season flash floods.',
      'Creates compost enriching school farms organically.',
      'Earns small recycling income from clean collected plastics.',
    ],
    disadvantages: [
      'Uncontrolled plastic dumping chokes drains and wildlife.',
      'Lack of nearby waste trucks tempts residents into illegal dumping.',
    ],
    table: {
      title: 'Biodegradable vs Non-Biodegradable Waste',
      headers: ['Waste Type', 'Breaks Down?', 'Examples', 'Best Safe Disposal'],
      rows: [
        ['Biodegradable', 'YES (weeks–months)', 'Banana peels, leaves, yam skins', 'Compost pit / organic bin'],
        ['Non-Biodegradable', 'NO (decades–centuries)', 'Plastic sachets, glass, aluminium cans', 'Wash, reuse, or recycle hub'],
        ['Hazardous', 'Toxic!', 'Used batteries, chemicals, blades', 'Sealed special disposal'],
      ],
    },
    diagram: {
      title: 'The 3Rs + Compost Circular Loop',
      ascii: '   [REDUCE] ---> buy fewer single-use plastics\n   [REUSE]  ---> refill bottles & cloth shopping bags\n   [RECYCLE / COMPOST] ---> bottles -> new goods | peels -> soil!',
      description: 'Shifting from “throw away” to circular reuse keeps Nigerian towns cleaner and healthier.',
    },
    workedExamples: [
      {
        problem: 'A school compound accumulates yam peels, fallen mango leaves, and empty plastic water bottles daily. How should the eco-club manage both?',
        steps: [
          'Separate **organic waste** (yam peels + leaves) into a **compost pit** to create rich school-garden manure.',
          'Rinse and crush **plastic bottles** into clean sacks for local **plastic recyclers** (zero burning!).',
        ],
        answer: 'Compost peels & leaves; sort/send plastic bottles to recycling — never burn plastics openly.',
      },
    ],
    keyPoints: [
      'Practice the 3Rs: Reduce first, Reuse second, Recycle third.',
      'Never burn plastics openly or dump garbage inside rainwater gutters.',
      'Keep septic tanks/latrines safely far from drinking wells and boreholes.',
    ],
    topicSummary: 'Sorting biodegradable and recyclable waste, stopping open plastic burning, and safeguarding water protect shared community health.',
    practiceQuestions: [
      { question: 'What do the environmental “3Rs” stand for?', options: ['Run, Rest, Read', 'Reduce, Reuse, Recycle', 'Rip, Roll, Refuse', 'Rain, River, Road'], answer: 'Reduce, Reuse, Recycle', explanation: 'Reducing waste first creates the biggest environmental benefit.' },
      { question: 'Which item is BIODEGRADABLE?', options: ['Plastic water bottle', 'Banana peel', 'Aluminium can', 'Broken glass'], answer: 'Banana peel', explanation: 'Natural organic plant scraps decay cleanly into compost.' },
      { question: 'Why is burning plastic heaps openly dangerous?', options: ['Makes soil richer', 'Releases toxic poisonous smoke harming lungs', 'Stops flooding', 'Cleans air'], answer: 'Releases toxic poisonous smoke harming lungs', explanation: 'Plastic fumes contain dangerous carcinogens and respiratory irritants.' },
      { question: 'Plastic sachets clogging street drains directly worsen:', options: ['Fresh air', 'Urban flooding and mosquito breeding', 'Exam marks', 'Soil depth'], answer: 'Urban flooding and mosquito breeding', explanation: 'Blocked drains trap stagnant rainwater across roads.' },
      { question: 'Turning food scraps and leaves into dark natural fertilizer is:', options: ['Composting', 'Incinerating', 'Deforestation', 'Polluting'], answer: 'Composting', explanation: 'Composting recycles nutrients safely back into garden soil.' },
      { question: 'Where should pit latrines/septic tanks sit relative to drinking wells?', options: ['Right beside them (1 m)', 'Safely downhill and 15–30 m away', 'Above the water tank', 'Inside kitchens'], answer: 'Safely downhill and 15–30 m away', explanation: 'Proper separation stops sewage bacteria from seeping into drinking water.' },
    ],
  },
  {
    id: 'ng-phe-t3-s24',
    levelId: 'jss',
    subjectId: 'ng-phe',
    term: 'Third Term',
    order: 24,
    title: 'Human Reproduction & Healthy Choices',
    summary: 'Understanding puberty changes respectfully, menstrual hygiene, personal boundaries, consent, abstinence, and smart adolescent health choices.',
    readMinutes: 9,
    introduction:
      'Growing from childhood into young adulthood brings exciting physical and emotional changes called **puberty**. Honest accurate science—paired with **self-respect, hygiene, and firm boundaries**—helps every student grow up safe, dignified, and confident.',
    definitions: [
      { term: 'Puberty', meaning: 'Natural developmental stage (usually ages 9–16) when hormones mature the body toward adult reproductive capability.' },
      { term: 'Menstruation', meaning: 'Normal healthy monthly shedding of the uterine lining in females—NEVER shameful or dirty!' },
      { term: 'Consent & Personal Boundaries', meaning: 'Every person’s absolute right to decide who touches their body or invades their space—**No means No!**' },
      { term: 'Abstinence', meaning: 'Wise healthy choice to delay sexual activity until mature adulthood/marriage, preventing unplanned pregnancy and STIs.' },
      { term: 'STI (Sexually Transmitted Infection)', meaning: 'Infections passed primarily through sexual contact (e.g., HIV, syphilis, gonorrhoea, chlamydia).' },
      { term: 'Self-Esteem', meaning: 'Healthy respect for your own dignity, value, goals, and future.' },
    ],
    formulas: [
      { label: 'Healthy Adolescent Growth Formula', expression: 'Accurate Knowledge  +  Daily Hygiene  +  Respectful Boundaries  +  Trusted Guidance  =  Safe Future', notes: 'Everyone matures on a slightly different clock—never mock classmates’ height, voice, or body!' },
    ],
    notes: [
      'If **ANYONE**—stranger, peer, or even someone known—makes you feel unsafe, threatens you, or crosses your body boundaries, **run to safety and tell a trusted parent, teacher, or guardian immediately!** It is NEVER your fault.',
    ],
    sections: [
      {
        heading: 'Normal Changes During Puberty',
        paragraphs: [
          'Boys experience **deeper voices, broader shoulders, facial/body hair, and growth spurts**; girls develop **curved hips, breast growth, and monthly menstruation**. Both experience **sweat-gland activity (use clean bathing + mild deodorant!) and occasional pimples** (wash gently—do not pop!).',
        ],
      },
      {
        heading: 'Dignified Menstrual Hygiene & Respect',
        paragraphs: [
          'Girls should change **clean sanitary pads every 4–6 hours**, wrap used pads neatly into waste bins (**never flush!**), bathe daily, and eat **iron-rich greens/beans** to stay strong. Boys and classmates must **always treat menstruation with kindness and zero teasing**.',
        ],
      },
    ],
    typesList: [
      { name: 'Physical Changes', description: 'Rapid height spurts, voice deepening, breast development, body hair, sweating.' },
      { name: 'Emotional Changes', description: 'New feelings, desire for independence, sensitivity—normal and temporary.' },
      { name: 'Healthy Protection', description: 'Abstinence, firm refusal of manipulation/gifts for favours, trusted mentoring.' },
      { name: 'Body Safety Rights', description: 'No one may touch private areas or demand secret photos—report immediately.' },
    ],
    characteristics: [
      'Puberty happens at slightly different healthy ages for every teen.',
      'Daily hygiene controls sweat odour and keeps skin fresh.',
      'Honest parent/counsellor questions beat unreliable social media myths.',
      'Mutual respect and consent define every healthy friendship.',
    ],
    advantages: [
      'Prevents myths, embarrassment, and risky impulsive choices.',
      'Protects teenage schooling from unplanned pregnancy or STIs.',
      'Builds deep confidence and respect for oneself and others.',
    ],
    disadvantages: [
      'Listening to street rumours spreads dangerous misinformation.',
      'Keeping secrets about unwanted touching isolates victims from help.',
    ],
    table: {
      title: 'Healthy Adolescent Choices vs Risky Choices',
      headers: ['Healthy Safe Choice', 'Risky Choice to Avoid'],
      rows: [
        ['Ask parents / health teacher accurate questions', 'Rely on misleading rumours or strangers'],
        ['Bathe daily & hygienic pad care', 'Ignore sweat hygiene or share blades'],
        ['Firm boundaries & abstinence focus on goals', 'Yielding to pressure, gifts, or coercion'],
        ['Report unsafe touch immediately', 'Hiding abuse out of fear or shame'],
      ],
    },
    diagram: {
      title: 'Personal Safety & Boundary Rule',
      ascii: '  [My Body = My Right]\n    -> Feels unsafe or wrong?\n       1. Say FIRM “NO!”\n       2. Get away to safe public place\n       3. TELL a trusted adult (repeat until heard!)',
      description: 'Safe boundaries protect dignity both offline and against strangers requesting private photos online.',
    },
    workedExamples: [
      {
        problem: 'An older teenager online asks a 13-year-old student to keep their chats secret and send private photos in exchange for airtime. What must the student do?',
        steps: [
          'Recognize dangerous **online grooming / exploitation** crossing firm boundaries.',
          'Do **NOT** send any photo or reply further; **block/preserve evidence**.',
          'Tell a **trusted parent, guardian, or school counsellor immediately**.',
        ],
        answer: 'Refuse completely, send nothing, block the account, and report immediately to a trusted parent or teacher.',
      },
    ],
    keyPoints: [
      'Puberty and menstruation are healthy, natural stages deserving respect—zero teasing!',
      'Abstinence and firm personal boundaries protect your schooling, health, and future.',
      'Report any unwanted touching or secret online requests straight to a trusted adult.',
    ],
    topicSummary: 'Accurate puberty knowledge, dignified hygiene, firm boundaries, and trusted guidance empower teenagers to thrive safely.',
    practiceQuestions: [
      { question: 'The natural transition stage maturing children toward adulthood is called:', options: ['Posture', 'Puberty', 'Endurance', 'Recovery'], answer: 'Puberty', explanation: 'Hormonal changes drive healthy physical and emotional maturation.' },
      { question: 'How should classmates treat a girl experiencing menstruation?', options: ['Mock and tease her', 'With normal kindness, dignity, and zero stigma', 'Ban her from class', 'Call it sickness'], answer: 'With normal kindness, dignity, and zero stigma', explanation: 'Menstruation is a healthy normal biological cycle.' },
      { question: 'How often should sanitary pads generally be changed for clean hygiene?', options: ['Once a week', 'Every 4–6 hours', 'Only once per day', 'Never during school'], answer: 'Every 4–6 hours', explanation: 'Regular changes keep skin comfortable and prevent infections.' },
      { question: 'Delaying sexual activity to protect health, dignity, and future goals is:', options: ['Abstinence', 'Doping', 'Stigma', 'Exhaustion'], answer: 'Abstinence', explanation: 'Abstinence guarantees 100% protection against unplanned pregnancy and STIs.' },
      { question: 'What should you do if an adult or peer pressures you into unwanted secret touching?', options: ['Stay silent forever', 'Say NO, move to safety, and tell a trusted adult immediately', 'Accept gifts quietly', 'Blame yourself'], answer: 'Say NO, move to safety, and tell a trusted adult immediately', explanation: 'Personal safety requires firm boundaries and prompt adult reporting.' },
      { question: 'Used sanitary pads should be wrapped neatly and placed into:', options: ['Flushed down the toilet', 'A covered waste bin', 'Classroom floor', 'Open street gutter'], answer: 'A covered waste bin', explanation: 'Wrapping and binning prevents blocked pipes and keeps toilets hygienic.' },
    ],
  },
];
