import type {ExtraSubjectTopic} from '../../types';

export const SOCIAL_STUDIES_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-social-studies-t1-s1',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'First Term',
    order: 1,
    title: 'The Family, Marriage and Socialization',
    summary: 'Types of families in Nigeria (nuclear, extended), marriage forms, functions of the family, and primary socialization shaping responsible citizens.',
    readMinutes: 10,
    introduction:
      'Long before entering a classroom, every Nigerian child learns language, greetings, sharing, honesty, and respect inside the **family**! Understanding family structures, healthy marriage, and socialization builds strong homes and peaceful communities.',
    definitions: [
      { term: 'Family', meaning: 'Basic unit of society made of people related by blood, marriage, or adoption living and caring together.' },
      { term: 'Nuclear Family', meaning: 'Father, mother, and their biological or adopted children living together.' },
      { term: 'Extended Family', meaning: 'Nuclear family PLUS grandparents, uncles, aunts, cousins, and other kin supporting one another.' },
      { term: 'Marriage', meaning: 'Socially and legally recognized union between a man and a woman forming a new family.' },
      { term: 'Socialization', meaning: 'Lifelong learning process teaching individuals their society’s values, language, manners, and laws.' },
      { term: 'Agents of Socialization', meaning: 'Family (first!), school, peer group, religious centres, and mass media.' },
    ],
    formulas: [
      { label: 'Core Building Block of Society', expression: 'Strong Healthy Family  →  Caring Neighbourhood  →  Peaceful Prosperous Nation!', notes: 'Children who learn love, discipline, and honesty at home rarely struggle with civic duties later.' },
    ],
    notes: [
      'Nigeria recognizes **three main marriage types**: Traditional/Customary, Religious (Christian/Islamic), and Statutory/Court Registry marriage.',
    ],
    sections: [
      {
        heading: 'Functions of the Family',
        paragraphs: [
          'Families nurture newborns, provide food/shelter/clothes, pass down culture and mother-tongue languages, offer emotional comfort in hard times, and teach right from wrong (**primary socialization**).',
        ],
      },
      {
        heading: 'Strengths of Nigeria’s Extended Family Network',
        paragraphs: [
          'Across Igbo, Yoruba, Hausa, Tiv, Efik, and other cultures, grandparents share folk wisdom, aunts and uncles help raise orphans or pay school fees, and celebrations unite generations tightly!',
        ],
      },
    ],
    typesList: [
      { name: 'Nuclear Family', description: 'Parents + children; smaller, easier budgeting.' },
      { name: 'Extended Family', description: 'Wide loving support web across generations.' },
      { name: 'Agents of Socialization', description: 'Home → School → Mosque/Church → Peers → Media.' },
    ],
    characteristics: [
      'Healthy families communicate respectfully, share chores fairly, and forgive quickly.',
      'Extended kin provide social insurance during illness, bereavement, and schooling.',
    ],
    advantages: [
      'Strong socialization nurtures honest, empathetic, hard-working Nigerian youth.',
    ],
    disadvantages: [
      'Poor parenting or bad peer pressure can teach negative habits like bullying or dishonesty.',
    ],
    table: {
      title: 'Nuclear vs Extended Family',
      headers: ['Feature', 'Nuclear Family', 'Extended Family'],
      rows: [
        ['Members', 'Father, mother, children', 'Includes grandparents, aunts, uncles, cousins'],
        ['Support Network', 'Smaller, compact', 'Broad safety net across relatives'],
        ['Living Costs', 'More predictable', 'Higher shared hosting costs'],
        ['Cultural Transmission', 'Moderate', 'Very rich elder storytelling & heritage'],
      ],
    },
    diagram: {
      title: 'Circles of Socialization',
      ascii:
        '     [  Mass Media / Society  ]\n' +
        '       [ School / Religion ]\n' +
        '          [   Family   ]  ← First & deepest teacher!',
      description: 'The family plants core character values first before school and wider society reinforce them.',
    },
    workedExamples: [
      {
        problem: 'Explain why the **family** is called the "PRIMARY agent of socialization", while the **school** is called a "SECONDARY agent".',
        steps: [
          'The family teaches infants first—speech, greetings, toilet habits, sharing, and respect before age 4.',
          'Schools, churches, mosques, peers, and media build later upon that early home foundation.',
        ],
        answer: 'Family teaches life’s earliest foundational habits; school expands them later.',
      },
    ],
    keyPoints: [
      'Family is the basic unit of society (nuclear or extended).',
      'Nigeria recognizes traditional, religious, and statutory registry marriages.',
      'Socialization teaches language, values, and manners through family, school, peers, faith, and media.',
    ],
    topicSummary: 'Supportive families, recognized marriages, and positive socialization shape caring responsible Nigerian citizens.',
    practiceQuestions: [
      { question: 'Which family type consists ONLY of a father, mother, and their children?', options: ['Extended family', 'Nuclear family', 'Clan', 'Age grade'], answer: 'Nuclear family', explanation: 'Smallest complete household unit.' },
      { question: 'What lifelong process teaches children language, greetings, respect, and societal laws?', options: ['Urbanization', 'Socialization', 'Inflation', 'Migration'], answer: 'Socialization', explanation: 'Starts at birth inside the family home.' },
      { question: 'Which is the VERY FIRST (primary) agent of socialization in a child’s life?', options: ['Television', 'The family', 'Office', 'Internet'], answer: 'The family', explanation: 'Shapes core values long before school begins.' },
      { question: 'Which three marriage forms are widely recognized across Nigeria?', options: ['Online, SMS, postal', 'Traditional/customary, religious, and statutory court registry', 'School, club, market', 'Secret only'], answer: 'Traditional/customary, religious, and statutory court registry', explanation: 'Each carries respected social or legal status.' },
      { question: 'One major strength of Nigeria’s extended family system is:', options: ['Less respect for elders', 'Wide community support network caring for children and elders', 'Isolation', 'Zero festivals'], answer: 'Wide community support network caring for children and elders', explanation: 'Kin share burdens in hard and joyful seasons.' },
      { question: 'Grandparents, uncles, aunts, and cousins together with parents and children form an:', options: ['Extended family', 'Nuclear family', 'Peer group', 'Club'], answer: 'Extended family', explanation: 'Multi-generational kinship unit.' },
    ],
  },
  {
    id: 'ng-social-studies-t1-s2',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'First Term',
    order: 2,
    title: 'Meaning & Objectives of Social Studies',
    summary: 'Definition of Social Studies, study of man and environment, key Nigerian curriculum goals, national unity, and citizenship skills.',
    readMinutes: 9,
    introduction:
      'Why study Social Studies? Unlike memorizing dates alone, **Social Studies** studies **how human beings live, interact, solve problems, and survive together** inside their physical and social environments across Nigeria and the world!',
    definitions: [
      { term: 'Social Studies', meaning: 'Integrated study of **man** and how he influences and adapts to his **physical, social, economic, and political environment**.' },
      { term: 'Environment', meaning: 'Everything surrounding human beings—rivers, trees, buildings, weather, people, rules, and culture.' },
      { term: 'Integration', meaning: 'Blending useful insights from History, Geography, Economics, Sociology, and Civic Education into one practical subject.' },
      { term: 'Tolerance', meaning: 'Respecting people whose language, tribe, or religion differs peacefully from your own.' },
      { term: 'Self-Reliance', meaning: 'Using skills, honesty, and effort to solve community problems and earn a decent living.' },
      { term: 'Patriotism', meaning: 'Love, loyalty, and constructive service toward building a better Nigeria.' },
    ],
    formulas: [
      { label: 'Classic Social Studies Equation', expression: 'Man  ↔  Physical Environment + Social Environment  =  Culture & Progress', notes: 'Humans shape land with bridges and farms; land also shapes what foods we eat and clothes we wear!' },
    ],
    notes: [
      'A core objective of Social Studies in Nigeria is uniting our **250+ ethnic groups** into one proud harmonious nation built on fairness and mutual respect!',
    ],
    sections: [
      {
        heading: 'Core Objectives in Nigerian Schools',
        paragraphs: [
          '1) Build proud, law-abiding **patriotic citizens**. 2) Promote **tolerance** across ethnic and religious lines. 3) Develop critical problem-solving skills. 4) Encourage **honesty, cooperation, and care for nature**.',
        ],
      },
      {
        heading: 'Real-World Value',
        paragraphs: [
          'Social Studies prepares youth to resist tribalism, cyber-fraud, drug abuse, and violence—choosing dialogue, teamwork, and smart decision-making instead!',
        ],
      },
    ],
    typesList: [
      { name: 'Physical Environment', description: 'Rivers, mountains, climate, soil, rainfall.' },
      { name: 'Social Environment', description: 'Family, schools, markets, laws, festivals, neighbours.' },
      { name: 'Integrated Subject', description: 'Combines History + Geography + Civics + Economics.' },
    ],
    characteristics: [
      'Focuses on practical daily living and real Nigerian community challenges.',
      'Encourages active peaceful debate rather than rote memorization.',
    ],
    advantages: [
      'Equips young Nigerians to live peacefully anywhere across all 36 states and the FCT.',
    ],
    disadvantages: [
      'Ignoring Social Studies values fuels selfishness, division, and weak civic care.',
    ],
    table: {
      title: 'Objectives of Social Studies & Daily Actions',
      headers: ['Objective', 'Student Action in Daily Life'],
      rows: [
        ['National Unity', 'Make friends freely across different tribes & states'],
        ['Good Citizenship', 'Obey school rules & keep gutters litter-free'],
        ['Tolerance', 'Respect classmates’ prayers and cultural festivals'],
        ['Problem-Solving', 'Resolve arguments calmly through dialogue, not fights'],
      ],
    },
    diagram: {
      title: 'Integrated Nature of Social Studies',
      ascii:
        '   History ─┐\n' +
        '   Geo     ─┼──► [ SOCIAL STUDIES ] ──► Responsible Nigerian Citizen!\n' +
        '   Civics  ─┘    (Man + Environment)',
      description: 'Multiple disciplines unite to explain real human life and community problem-solving.',
    },
    workedExamples: [
      {
        problem: 'Give TWO clear ways humans adapt to—and also change—their Nigerian physical environment.',
        steps: [
          'Adapting: wearing light cotton clothes in hot weather; building pitched roofs for heavy rain.',
          'Changing: constructing dams (Kainji), paved highways, bridges, and irrigated dry-season farms.',
        ],
        answer: 'Adapt via clothing/roofs; change via dams, roads, and farming.',
      },
    ],
    keyPoints: [
      'Social Studies examines man interacting with physical and social environments.',
      'It blends History, Geography, Economics, and Civics into practical life wisdom.',
      'Core goals include patriotism, tolerance, unity, and responsible problem-solving.',
    ],
    topicSummary: 'Social Studies equips students to understand their environment, cherish diversity, and build peaceful communities.',
    practiceQuestions: [
      { question: 'Social Studies is best defined as the integrated study of:', options: ['Only rocks and stars', 'Man and how he interacts with his physical and social environment', 'Only algebra equations', 'Foreign wars alone'], answer: 'Man and how he interacts with his physical and social environment', explanation: 'Connects people, places, and problem-solving.' },
      { question: 'Which of these belongs to the PHYSICAL environment?', options: ['School rules', 'Rivers, climate, and soil', 'Market friendship', 'Wedding ceremony'], answer: 'Rivers, climate, and soil', explanation: 'Natural geographic features surrounding people.' },
      { question: 'Respecting a classmate who speaks a different language or follows a different religion shows:', options: ['Tribalism', 'Tolerance', 'Greed', 'Laziness'], answer: 'Tolerance', explanation: 'Essential pillar of peaceful unity in Nigeria.' },
      { question: 'Why is Social Studies called an "integrated" subject?', options: ['Only taught on Fridays', 'Combines ideas from History, Geography, Civics, and Economics', 'Has no exams', 'Taught only online'], answer: 'Combines ideas from History, Geography, Civics, and Economics', explanation: 'Real human problems cut across single topics.' },
      { question: 'Love, loyalty, and dedicated service to help Nigeria grow peacefully is called:', options: ['Selfishness', 'Patriotism', 'Corruption', 'Bullying'], answer: 'Patriotism', explanation: 'Active care for one’s homeland.' },
      { question: 'Which core objective directly helps prevent ethnic fights among diverse Nigerian youths?', options: ['Promoting intolerance', 'Teaching unity in diversity and peaceful conflict dialogue', 'Ignoring neighbours', 'Spreading rumours'], answer: 'Teaching unity in diversity and peaceful conflict dialogue', explanation: 'Builds bridges across communities.' },
    ],
  },
  {
    id: 'ng-social-studies-t1-s3',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'First Term',
    order: 3,
    title: 'Physical Environment (Rivers, Climate, Land)',
    summary: 'Nigeria’s landforms, major rivers (Niger, Benue, Lokoja confluence), rainy vs dry/Harmattan seasons, vegetation belts, and human adaptation.',
    readMinutes: 11,
    introduction:
      'From misty Obudu plateaus and southern mangrove swamps to sweeping northern savannah plains and dry Harmattan breezes, Nigeria’s rich **physical environment** shapes our farms, fish markets, houses, and clothes!',
    definitions: [
      { term: 'Physical Environment', meaning: 'Natural surroundings created by nature: landforms, rivers, lakes, rainfall, temperature, and vegetation.' },
      { term: 'Confluence', meaning: 'Meeting point where two rivers join—Nigeria’s most famous is **Lokoja**, where **River Niger meets River Benue**!' },
      { term: 'Harmattan', meaning: 'Cool, dry, dusty north-easterly wind blowing down from the Sahara Desert around **November–February**.' },
      { term: 'Rainy vs Dry Season', meaning: 'Two major Nigerian tropical seasons driven by moist Atlantic SW winds (rain) and dry NE winds (Harmattan).' },
      { term: 'Vegetation Belts', meaning: 'Mangrove/Swamp (coast) → Tropical Rainforest (south) → Guinea/Sudan/Sahel Savannah (middle & north).' },
      { term: 'Highlands & Plateaus', meaning: 'Elevated cool regions like **Jos Plateau**, **Obudu**, and **Mambilla** ideal for cattle and temperate crops.' },
    ],
    formulas: [
      { label: 'Nigeria’s Famous "Y" River Map', expression: 'River Niger (NW)  +  River Benue (NE)  ──►  Meet at LOKOJA  ──►  Atlantic Ocean (Delta)', notes: 'That iconic "Y" literally inspired the silver Y-shape on **Nigeria’s Coat of Arms**!' },
    ],
    notes: [
      'During dusty Harmattan mornings, keep water bottles handy, cover dry food from dust, moisturize cracked lips, and watch carefully for **bush-fire hazards** in dry savannah grass!',
    ],
    sections: [
      {
        heading: 'How Environment Shapes Nigerian Food & Trade',
        paragraphs: [
          'Wet southern forests grow **oil palm, cocoa, cassava, and yam**; riverine deltas thrive on **fishing and oil**; sunny northern savannahs cultivate **groundnuts, millet, sorghum, onions, tomatoes, and cattle**—feeding the entire nation through north-south trade!',
        ],
      },
      {
        heading: 'Caring for Our Natural Environment',
        paragraphs: [
          'Avoid dumping refuse into rivers, stop reckless tree-cutting (deforestation fuels desert encroachment and erosion!), and plant shade trees around schools and compounds.',
        ],
      },
    ],
    typesList: [
      { name: 'Coastal Mangrove & Rainforest', description: 'Heavy rain, lush green trees, yam/cocoa/oil palm/fish.' },
      { name: 'Savannah Grasslands', description: 'Open plains, grains, groundnuts, cotton, livestock.' },
      { name: 'Rivers & Lakes', description: 'Niger, Benue, Ogun, Cross River, Lake Chad (water, power, fish).' },
    ],
    characteristics: [
      'Southern Nigeria enjoys longer heavy rainy seasons; northern states experience longer hot/dry seasons.',
      'Highlands like Jos and Obudu stay refreshingly cooler than low coastal plains.',
    ],
    advantages: [
      'Diverse climate zones let Nigeria grow almost every tropical crop locally.',
    ],
    disadvantages: [
      'Flooding affects low riverbanks while drought and dust challenge far-northern farms.',
    ],
    table: {
      title: 'Nigeria’s Two Main Winds & Seasons',
      headers: ['Feature', 'Rainy Season (Apr–Oct)', 'Dry / Harmattan (Nov–Mar)'],
      rows: [
        ['Prevailing Wind', 'South-West Monsoon (Atlantic)', 'North-East Trade Wind (Sahara)'],
        ['Moisture Feel', 'Humid, wet, thunderstorms', 'Dry, dusty, chilly mornings'],
        ['Key Farm Activity', 'Planting & lush crop growth', 'Harvesting & dry-season irrigation'],
      ],
    },
    diagram: {
      title: 'Nigeria’s Great River Confluence',
      ascii:
        '   River Niger (NW) ╲          ╱ River Benue (NE)\n' +
        '                     ╲        ╱\n' +
        '                      ▼      ▼\n' +
        '                   [  LOKOJA  ]  ← Confluence Town!\n' +
        '                        │\n' +
        '                   Niger Delta → Atlantic Ocean',
      description: 'Rivers Niger and Benue join at Lokoja forming the iconic Y-shape on our Coat of Arms.',
    },
    workedExamples: [
      {
        problem: 'Explain why **northern Nigeria** grows plenty of groundnuts, onions, and millet while **southern Nigeria** dominates cocoa, oil palm, and cassava.',
        steps: [
          'Southern regions receive heavy long rainfall and humid forest soils ideal for tree crops and roots.',
          'Northern savannahs receive abundant sunshine and shorter rain ideal for dry-tolerant grains, legumes, and grazing.',
        ],
        answer: 'Climate, rainfall, and vegetation belts guide natural crop strengths.',
      },
    ],
    keyPoints: [
      'Rivers Niger and Benue meet at Lokoja forming the Y-shape on Nigeria’s Coat of Arms.',
      'SW moist Atlantic winds bring rain; NE dry Sahara winds bring dusty Harmattan.',
      'Protect trees and keep rivers clean to curb erosion, flooding, and desert spread.',
    ],
    topicSummary: 'Diverse rivers, winds, highlands, and vegetation zones shape Nigeria’s rich farming, trade, and daily ways of life.',
    practiceQuestions: [
      { question: 'At which famous Nigerian town do the River Niger and River Benue meet?', options: ['Ibadan', 'Lokoja', 'Enugu', 'Kano'], answer: 'Lokoja', explanation: 'Known across Nigeria as the Confluence City.' },
      { question: 'Which dry dusty wind blows across Nigeria from the Sahara Desert between November and February?', options: ['Atlantic Monsoon', 'Harmattan', 'Sea breeze', 'Hurricane'], answer: 'Harmattan', explanation: 'Dry NE trade wind lowering humidity sharply.' },
      { question: 'Which iconic Nigerian national symbol displays the Y-shaped joining of Rivers Niger and Benue?', options: ['Traffic light', 'Nigerian Coat of Arms', 'Football jersey', 'School bell'], answer: 'Nigerian Coat of Arms', explanation: 'The silver wavy Y honours our two great rivers.' },
      { question: 'Which vegetation zone covers far-southern coastal creeks supporting fishing and mangrove trees?', options: ['Desert dunes', 'Mangrove swamp forest', 'Sahel savannah', 'Ice cap'], answer: 'Mangrove swamp forest', explanation: 'Thrives in salty brackish tidal deltas.' },
      { question: 'Which farming region is famous for cool plateaus suited to cattle, Irish potatoes, and tomatoes?', options: ['Ocean floor', 'Jos Plateau & Mambilla Highlands', 'Lagos Marina', 'Mangrove swamp'], answer: 'Jos Plateau & Mambilla Highlands', explanation: 'High altitude lowers temperatures naturally.' },
      { question: 'Cutting down forests recklessly without replanting trees mainly increases:', options: ['Fresh cool shade', 'Soil erosion and desert encroachment', 'Clean river fish', 'Cooler cities'], answer: 'Soil erosion and desert encroachment', explanation: 'Roots hold soil steady against wind and flood runoff.' },
    ],
  },
  {
    id: 'ng-social-studies-t1-s4',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'First Term',
    order: 4,
    title: 'Social Environment & Community Life',
    summary: 'How humans live together in villages, towns, and cities: social institutions, age grades, CDAs, cooperation, rules, and caring for shared community assets.',
    readMinutes: 10,
    introduction:
      'Nobody survives alone on an island! From morning greetings in compound courtyards to **Community Development Associations (CDAs)** fixing street drains, Nigeria thrives on vibrant **social environments** built on sharing and teamwork.',
    definitions: [
      { term: 'Social Environment', meaning: 'Human relationships, customs, languages, rules, schools, markets, and community groups around us.' },
      { term: 'Community', meaning: 'Group of people living in a shared area or united by common values, goals, and identity.' },
      { term: 'Cooperation', meaning: 'Working together peacefully so tasks too big for one person succeed faster.' },
      { term: 'Community Development Association (CDA)', meaning: 'Local residents organizing road grading, solar streetlights, cleanups, and security together.' },
      { term: 'Age Grade', meaning: 'Traditional Nigerian group of peers born in the same years helping build halls, clear paths, and keep discipline.' },
      { term: 'Public / Shared Property', meaning: 'Boreholes, classrooms, desks, clinics, parks, and roads belonging to **ALL citizens**—protect them!' },
    ],
    formulas: [
      { label: 'Core Community Spirit Rule', expression: 'Selfish Neglect = Broken Roads  |  Shared Cooperation = Thriving Safe Town!', notes: 'If everyone expects "only government" to fix every tiny drain outside their gate, streets flood.' },
    ],
    notes: [
      'A classic **vandalism myth**: breaking a public school desk doesn’t "hurt the principal"—it hurts **your own younger brothers and sisters** who sit there next term!',
    ],
    sections: [
      {
        heading: 'Five Main Social Institutions',
        paragraphs: [
          '1) **Family** (nurturing). 2) **Education** (skills & literacy). 3) **Religion** (moral compass). 4) **Economy** (markets, jobs, farms). 5) **Government** (laws, roads, protection).',
        ],
      },
      {
        heading: 'Traditional & Modern Community Helpers',
        paragraphs: [
          'Traditional rulers (Oba, Emir, Obi, Igwe, Tor), youth clubs, market women associations, PTAs, and modern neighbourhood CDAs unite people smoothly to settle disputes and launch local projects.',
        ],
      },
    ],
    typesList: [
      { name: 'Rural Community (Village)', description: 'Closer kinship ties, farming focus, calm pace.' },
      { name: 'Urban Community (City)', description: 'Dense diverse populations, industries, banks, universities.' },
      { name: 'Civic Groups', description: 'PTA, Red Cross, Boys/Girls Brigade, CDAs.' },
    ],
    characteristics: [
      'Healthy communities greet elders politely, keep streets clean, and look out for children.',
      'Written and unwritten laws keep noise, waste, and traffic peaceful.',
    ],
    advantages: [
      'Collective self-help builds clinics, town halls, and boreholes faster through unity.',
    ],
    disadvantages: [
      'Indifference and vandalism quickly turn shared neighbourhoods unsafe and run-down.',
    ],
    table: {
      title: 'Rural vs Urban Social Environment',
      headers: ['Feature', 'Rural Community', 'Urban Community'],
      rows: [
        ['Population Size', 'Smaller, everyone knows neighbours', 'Very large, fast-moving diversity'],
        ['Main Livelihoods', 'Farming, fishing, crafts', 'Trade, offices, factories, tech'],
        ['Infrastructure', 'Quieter, fewer big hospitals', 'Broad roads, universities, malls'],
        ['Social Bond', 'Very tight extended kinship', 'Mixed professional & estate CDAs'],
      ],
    },
    diagram: {
      title: 'Five Pillars of Every Community',
      ascii:
        '   [Family] + [School] + [Faith] + [Economy] + [Government]\n' +
        '                          ▼\n' +
        '              Balanced Peaceful Society!',
      description: 'Each social institution performs an irreplaceable duty keeping society stable.',
    },
    workedExamples: [
      {
        problem: 'Your school compound drainage gets clogged with water sachets before rainy season. Give 3 cooperative actions students can organize.',
        steps: [
          '1. Organize a supervised Friday sanitation cleanup wearing gloves and rakes.',
          '2. Place labeled waste bins beside the tuck-shop to catch sachets early.',
          '3. Run quick assembly posters reminding students to bin litter instead of tossing in gutters.',
        ],
        answer: 'Joint cleanup, positioned bins, and peer awareness posters.',
      },
    ],
    keyPoints: [
      'Social environment covers relationships, culture, laws, institutions, and community groups.',
      'Five key institutions: Family, Education, Religion, Economy, Government.',
      'Protect shared public desks, boreholes, and streets as your own.',
    ],
    topicSummary: 'Cooperation, shared respect, strong institutions, and caring for public assets turn houses into thriving communities.',
    practiceQuestions: [
      { question: 'Which of these is a clear example of a SOCIAL environment element?', options: ['Mountain rock', 'River current', 'School rules, markets, and community festivals', 'Harmattan wind'], answer: 'School rules, markets, and community festivals', explanation: 'Created by human living and relationships.' },
      { question: 'What is the main duty of a Community Development Association (CDA)?', options: ['Start quarrels', 'Unite residents to improve local roads, drains, lighting, and safety', 'Close schools', 'Dump trash'], answer: 'Unite residents to improve local roads, drains, lighting, and safety', explanation: 'Grassroots cooperative self-help.' },
      { question: 'Which social institution carries the primary task of buying, selling, producing goods, and jobs?', options: ['Economy', 'Peer club', 'Sports team', 'Library'], answer: 'Economy', explanation: 'Meets society’s material needs.' },
      { question: 'Why should students protect school desks, tap boreholes, and public streetlights?', options: ['They belong to one teacher only', 'They are shared public property serving all citizens and younger students', 'Too heavy to break', 'Free forever'], answer: 'They are shared public property serving all citizens and younger students', explanation: 'Vandalism hurts the whole community.' },
      { question: 'Traditional Nigerian peer groups born around the same years who build town halls and maintain order are:', options: ['Age grades', 'Tourists', 'Airlines', 'Cartels'], answer: 'Age grades', explanation: 'Time-tested African civic tradition.' },
      { question: 'One major difference between urban cities and rural villages is that urban centres usually have:', options: ['Zero schools', 'Larger diverse populations, industries, and bigger commercial services', 'Only farmers', 'No roads'], answer: 'Larger diverse populations, industries, and bigger commercial services', explanation: 'Centres of trade, jobs, and higher education.' },
    ],
  },
  {
    id: 'ng-social-studies-t1-s5',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'First Term',
    order: 5,
    title: 'Friendship, Honesty & Good Company',
    summary: 'Traits of trustworthy friends, positive vs negative peer pressure, resisting risky gangs/bullying, honesty in daily school life, and standing firm politely.',
    readMinutes: 9,
    introduction:
      'An old wise proverb says: **"Show me your friends, and I will tell you your future!"** Choosing honest, encouraging classmates lifts your grades and character, while negative peer pressure quietly drags bright students into regret.',
    definitions: [
      { term: 'Friendship', meaning: 'Mutual bond of trust, loyalty, kindness, and honest encouragement between people.' },
      { term: 'Honesty / Integrity', meaning: 'Speaking truth, refusing to cheat or steal, and doing the right thing even when **nobody is watching**!' },
      { term: 'Peer Pressure', meaning: 'Influence exerted by classmates/friends pushing you to copy their choices—either **positive** (studying) or **negative** (truancy/drugs).' },
      { term: 'Assertiveness', meaning: 'Saying a firm, calm, polite **"NO, thank you"** to wrong ideas without rudeness or fighting.' },
      { term: 'Bad Company', meaning: 'Friends who mock hard work, pressure you to lie, steal, bully, skip school, or join dangerous groups.' },
      { term: 'Empathy', meaning: 'Understanding and caring genuinely when a friend feels sad, sick, or left out.' },
    ],
    formulas: [
      { label: 'Three-Step Refusal Strategy', expression: '1. Say NO Firmly  →  2. Suggest a Better Idea  →  3. Walk Away Calmly if Pushed!', notes: 'Real friends respect your boundaries immediately—fake friends mock you when you refuse harm.' },
    ],
    notes: [
      'A friend who dares you to **cheat in an exam, hide stolen items, or try secret drugs** is NOT your friend—they want company if trouble hits!',
    ],
    sections: [
      {
        heading: 'Spotting Positive vs Negative Peers',
        paragraphs: [
          'Good friends celebrate your test scores, remind you of homework, tell you the truth kindly when you’re wrong, and defend you from bullies. Negative peers pressure you to keep harmful secrets from parents.',
        ],
      },
      {
        heading: 'Why Honesty Builds Lasting Respect',
        paragraphs: [
          'Returning a lost wallet or admitting a mistake takes brief courage, yet wins lifelong trust from teachers, parents, and future employers—money can never buy a clean good name!',
        ],
      },
    ],
    typesList: [
      { name: 'Positive Peer Pressure', description: 'Study circles, sports discipline, neat uniforms, charity.' },
      { name: 'Negative Peer Pressure', description: 'Examination malpractice, truancy, bullying, substance abuse.' },
      { name: 'True Friend Traits', description: 'Loyal, honest, kind, respectful, forgiving, trustworthy.' },
    ],
    characteristics: [
      'Good friends listen patiently and keep private harmless confidences safely.',
      'True honesty stays steady online and offline (no cyber-bullying or lies!).',
    ],
    advantages: [
      'Strong upright friendships boost academic focus, confidence, and mental joy.',
    ],
    disadvantages: [
      'Desiring "popularity at any cost" traps teenagers in regretful scandals.',
    ],
    table: {
      title: 'Good Company vs Bad Company',
      headers: ['Area', 'Good Friend', 'Bad Influence'],
      rows: [
        ['Academics', 'Shares notes & encourages reading', 'Mocks studying; pushes exam cheating'],
        ['Honesty', 'Returns lost items; speaks truth', 'Encourages lying to parents/teachers'],
        ['Safety', 'Warns you away from danger', 'Dares you into fights, drugs, or theft'],
        ['When You Succeed', 'Genuinely happy for you', 'Jealous or spreads mean rumours'],
      ],
    },
    diagram: {
      title: 'Choosing Your Inner Circle',
      ascii:
        '   Bad Influence ─► Secrets / Lies / Regret\n' +
        '   Good Company  ─► Study / Trust / Bright Future!',
      description: 'Daily company quietly shapes habits, reputation, and long-term destiny.',
    },
    workedExamples: [
      {
        problem: 'A popular classmate slips a stolen phone into your bag and says, "True friends keep secrets—hide this till after school." What should you do?',
        steps: [
          'Refuse calmly and firmly—hiding stolen goods makes you an accomplice!',
          'Return/hand it straight off safely and report privately to a trusted teacher or parent immediately.',
        ],
        answer: 'Refuse firmly and report privately to a trusted adult right away.',
      },
    ],
    keyPoints: [
      'Integrity means doing right even when nobody is watching.',
      'Use firm polite assertiveness ("NO") against negative peer pressure.',
      'True friends lift your safety, character, and schoolwork upward.',
    ],
    topicSummary: 'Choosing honest loyal friends and standing firm against negative peer pressure protects character and bright futures.',
    practiceQuestions: [
      { question: 'Doing the right, honest thing even when nobody is watching is called:', options: ['Flattery', 'Integrity', 'Tribalism', 'Jealousy'], answer: 'Integrity', explanation: 'Deep inner honesty and moral strength.' },
      { question: 'Which of these is a clear example of POSITIVE peer pressure?', options: ['Encouraging friends to skip class', 'Forming a lively study group to revise before exams', 'Daring someone to steal sweets', 'Mocking smaller kids'], answer: 'Forming a lively study group to revise before exams', explanation: 'Pushes classmates toward healthy success.' },
      { question: 'How should a confident student answer a friend daring them to cheat during a test?', options: ['Cheat quietly', 'Say a firm polite "NO", refuse, and keep distance if pushed', 'Punch the friend', 'Copy everything'], answer: 'Say a firm polite "NO", refuse, and keep distance if pushed', explanation: 'Healthy assertiveness protects honour.' },
      { question: 'Which quality marks a REAL trustworthy friend?', options: ['Spreads your secrets', 'Encourages lying to parents', 'Genuinely rejoices when you succeed and tells you kind truth', 'Pushes you into fights'], answer: 'Genuinely rejoices when you succeed and tells you kind truth', explanation: 'Mutual care and trust define real friendship.' },
      { question: 'What dangerous trap happens when a student agrees to "keep secret" someone’s theft or drug use?', options: ['Becomes school prefect', 'Shares guilt and endangers themselves and others', 'Wins honesty prize', 'Improves grades'], answer: 'Shares guilt and endangers themselves and others', explanation: 'Harmful secrets should always go to a trusted adult.' },
      { question: 'Understanding and caring kindly when a classmate feels lonely or sad is called:', options: ['Empathy', 'Gossip', 'Bullying', 'Pride'], answer: 'Empathy', explanation: 'Heart of kindness and healthy community life.' },
    ],
  },
  {
    id: 'ng-social-studies-t1-s6',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'First Term',
    order: 6,
    title: 'Respect for Parents & Siblings',
    summary: 'Nigerian cultural respect traditions, obeying fair guidance, kind communication at home, resolving sibling rivalry peacefully, and appreciating sacrifices.',
    readMinutes: 9,
    introduction:
      'Every Nigerian culture—from Yoruba *dobale/ikunle* greetings and Igbo polite deference to Hausa *gaisuwa*—treasures **respect for parents, elders, and siblings**! Homes filled with courteous words and patience feel warm and peaceful.',
    definitions: [
      { term: 'Respect', meaning: 'Showing sincere regard, polite language, gratitude, and thoughtfulness toward another person’s dignity.' },
      { term: 'Obedience', meaning: 'Listening willingly and carrying out fair helpful instructions from parents and guardians.' },
      { term: 'Sibling Rivalry', meaning: 'Natural competition or occasional arguments between brothers and sisters over attention, toys, or chores.' },
      { term: 'Gratitude', meaning: 'Recognizing and thanking parents warmly for food, shelter, fees, prayers, and daily care.' },
      { term: 'Courteous Tone', meaning: 'Speaking calmly with "Please," "Thank you," "Sorry," and "Good morning"—even when tired or frustrated!' },
      { term: 'Conflict De-escalation', meaning: 'Cooling heated home arguments calmly with listening and taking turns rather than shouting or slamming doors.' },
    ],
    formulas: [
      { label: 'Peaceful Home Communication', expression: 'Pause  →  Listen Fully  →  Speak Calmly  →  Apologize Swiftly When Wrong', notes: 'Shouting back during arguments only pours petrol onto tiny sparks!' },
    ],
    notes: [
      'True respect combines **polite posture AND sincere action**—greeting sweetly while secretly refusing to help around the house rings hollow!',
    ],
    sections: [
      {
        heading: 'Respecting Siblings Older AND Younger',
        paragraphs: [
          'Older siblings model kindness, help with homework, and protect younger ones—never bossing or bullying! Younger siblings listen politely, borrow items ONLY after asking permission, and return things tidy.',
        ],
      },
      {
        heading: 'When You Disagree Respectfully',
        paragraphs: [
          'Teenagers sometimes see things differently from parents. Express your honest view politely once chores are done ("Mum, may I share my thoughts?"), and accept fair family safety rules graciously.',
        ],
      },
    ],
    typesList: [
      { name: 'Greeting Elders', description: 'Morning/afternoon greetings standing politely off phones.' },
      { name: 'Active Listening', description: 'Looking up when parents speak instead of staring at screens.' },
      { name: 'Helping Without Grumbling', description: 'Carrying groceries, running errands, comforting sick relatives.' },
    ],
    characteristics: [
      'Use "Please", "Thank you", "Excuse me", and "I am sorry" daily.',
      'Knock before entering parents’ or siblings’ bedrooms.',
    ],
    advantages: [
      'Respectful peaceful homes nurture emotional calm, academic focus, and lifelong family bonds.',
    ],
    disadvantages: [
      'Rudeness, eyerolling, and selfish sibling quarrels drain joy from the entire household.',
    ],
    table: {
      title: 'Respectful vs Disrespectful Home Habits',
      headers: ['Moment', 'Disrespectful Habit', 'Respectful Choice'],
      rows: [
        ['Parent calls you', 'Ignoring or shouting "Wait!"', 'Respond promptly: "Yes, Mum/Dad"'],
        ['Borrowing sibling’s item', 'Taking secretly without asking', 'Ask first & return clean intact'],
        ['Disagreement', 'Slamming door & sulking', 'Calm polite talk after cooling down'],
        ['Receiving meals/fees', 'Complaining every day', 'Heartfelt "Thank you" & care'],
      ],
    },
    diagram: {
      title: 'Home Respect Cycle',
      ascii:
        '   Polite Words + Helpful Hands + Gratitude\n' +
        '                     ▼\n' +
        '         Trust, Peace & Warm Home!',
      description: 'Daily kindness and polite listening strengthen trust between parents and children.',
    },
    workedExamples: [
      {
        problem: 'Your younger brother accidentally spills water over your neat Social Studies notebook. How do you handle it respectfully without hurting the home peace?',
        steps: [
          'Take a deep calm breath before reacting—screaming or hitting scares him and worsens damage.',
          'Blot dry gently with paper towels right away, calmly explain why drinks belong away from books, and forgive once he apologizes.',
        ],
        answer: 'Stay calm, blot dry, explain gently, and forgive.',
      },
    ],
    keyPoints: [
      'Respect combines courteous greetings, listening off screens, and cheerful obedience.',
      'Ask before borrowing siblings’ things and model patience for younger ones.',
      'Resolve disagreements calmly using polite words and quick apologies.',
    ],
    topicSummary: 'Warm greetings, gratitude, sibling fairness, and calm speaking fill Nigerian homes with lasting love and peace.',
    practiceQuestions: [
      { question: 'What is the BEST respectful response when a parent speaks to you while you are holding a phone?', options: ['Keep scrolling loudly', 'Put the phone down, look up, and listen attentively', 'Walk away immediately', 'Turn volume higher'], answer: 'Put the phone down, look up, and listen attentively', explanation: 'Shows sincere attention and dignity.' },
      { question: 'Taking your older sister’s charger or clothes secretly without asking damages home trust because it lacks:', options: ['Money', 'Permission and mutual respect', 'Sunlight', 'Speed'], answer: 'Permission and mutual respect', explanation: 'Always ask first and return items clean.' },
      { question: 'Natural minor arguments between brothers and sisters over attention or toys are called:', options: ['Civil war', 'Sibling rivalry', 'Inflation', 'Migration'], answer: 'Sibling rivalry', explanation: 'Managed smoothly through fairness and calm talk.' },
      { question: 'Saying "Thank you" warmly after parents cook dinner or pay school fees expresses:', options: ['Pride', 'Gratitude', 'Jealousy', 'Fear'], answer: 'Gratitude', explanation: 'Honours daily hard work and sacrifices.' },
      { question: 'How should an older sibling treat a younger brother or sister struggling with school homework?', options: ['Mock them harshly', 'Help patiently and encourage kindly without bullying', 'Hide their books', 'Ignore them'], answer: 'Help patiently and encourage kindly without bullying', explanation: 'Builds sibling love and confidence.' },
      { question: 'What should you do if you accidentally lose your temper and snap rudely at a sibling?', options: ['Blame them forever', 'Cool down and offer a sincere apology right away', 'Break their toy', 'Refuse to greet'], answer: 'Cool down and offer a sincere apology right away', explanation: 'Repairs trust swiftly.' },
    ],
  },
  {
    id: 'ng-social-studies-t1-s7',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'First Term',
    order: 7,
    title: 'Home Chores & Responsibility',
    summary: 'Sharing household duties fairly across boys AND girls, time management balancing chores and study, pride in self-reliance, and safety during chores.',
    readMinutes: 9,
    introduction:
      'Every capable adult—**boy or girl, doctor or engineer**—must know how to wash a plate, sweep a floor, iron a shirt, and cook a simple meal! Sharing home chores teaches **teamwork, independence, and pride in caring for your space**.',
    definitions: [
      { term: 'Responsibility', meaning: 'Owning assigned duties reliably **without needing repeated nagging or threats**.' },
      { term: 'Home Chores', meaning: 'Daily upkeep tasks: sweeping, washing dishes, fetching water, laundry, tidying beds, helping cook.' },
      { term: 'Gender Equality in Chores', meaning: 'Both **boys and girls** share sweeping, cooking, washing, and yard care—life skills belong to every human!' },
      { term: 'Self-Reliance', meaning: 'Ability to live cleanly and care for yourself confidently in boarding school, university, and adulthood.' },
      { term: 'Time-Tabling', meaning: 'Balancing afternoon chores, homework revision, outdoor play, and healthy sleep smoothly.' },
      { term: 'Chore Safety', meaning: 'Safe knife handling, keeping bleach away from kids, turning gas knobs OFF cleanly, and watching wet tiled floors.' },
    ],
    formulas: [
      { label: 'Balanced After-School Routine', expression: 'Freshen Up  →  Light Meal  →  Assigned Chore  →  Homework  →  Rest / Play', notes: 'Finishing chores early clears your mind for stress-free evening study!' },
    ],
    notes: [
      'A boy who learns to cook, wash shirts, and clean neatly becomes an **independent confident man**—there is zero shame in life skills!',
    ],
    sections: [
      {
        heading: 'Fair Duty Rosters at Home',
        paragraphs: [
          'Rotating chores weekly (washing dishes, sweeping veranda, taking out sorted bins, watering plants) stops resentment and guarantees everyone masters every household skill.',
        ],
      },
      {
        heading: 'Pride in Finishing Thoroughly',
        paragraphs: [
          'Never sweep dirt underneath sofas or rinse greasy plates half-clean! Doing small jobs properly builds the **exact discipline** employers reward in future careers.',
        ],
      },
    ],
    typesList: [
      { name: 'Morning Chores', description: 'Making bed cleanly, light dusting, wiping shoes.' },
      { name: 'After-School Chores', description: 'Washing uniforms, dishes, prepping ingredients, emptying bins.' },
      { name: 'Weekend Chores', description: 'Scrubbing bathrooms, laundry, compound weeding.' },
    ],
    characteristics: [
      'Ask parents for safe kitchen steps before handling boiling pots or gas stoves.',
      'Check chores complete WITHOUT leaving soap puddles on slippery tiles.',
    ],
    advantages: [
      'Transforms children into organized, punctual, self-reliant young adults ready for life.',
    ],
    disadvantages: [
      'Avoiding chores leaves students helpless when living alone at university or hostel.',
    ],
    table: {
      title: 'Weekly Balanced Chore Example',
      headers: ['Day', 'Morning (10 min)', 'Afternoon/Weekend'],
      rows: [
        ['Mon–Wed', 'Make bed, lay table', 'Sweep room + wash dishes'],
        ['Thu–Fri', 'Make bed, tidy desk', 'Sort bin + wipe kitchen counters'],
        ['Saturday', 'Air mattresses', 'Laundry, scrubbing, yard sweep'],
      ],
    },
    diagram: {
      title: 'Habit Chain of Responsibility',
      ascii:
        '   Fair Home Chores ─► Discipline & Life Skills ─► Independent Confident Adult!',
      description: 'Small daily duties quietly train time management and reliability.',
    },
    workedExamples: [
      {
        problem: 'Create a simple fair rotation for 2 siblings (a boy and a girl) over Week 1 and Week 2 covering: (1) Washing dinner plates, (2) Taking out compound trash & sweeping veranda.',
        steps: [
          'Week 1: Sibling A washes plates; Sibling B sweeps & empties trash.',
          'Week 2: Swap roles completely so BOTH learn every duty equally!',
        ],
        answer: 'Rotate chores weekly so both siblings gain equal life skills.',
      },
    ],
    keyPoints: [
      'Household chores are essential life skills for BOTH boys and girls.',
      'Responsibility means completing duties well without constant nagging.',
      'Use a simple daily timetable to balance chores cleanly with homework and rest.',
    ],
    topicSummary: 'Sharing chores fairly builds discipline, self-reliance, safety awareness, and happy cooperative households.',
    practiceQuestions: [
      { question: 'Who should learn and share everyday home chores like cooking, sweeping, and washing clothes?', options: ['Only girls', 'Only boys', 'Both boys and girls fairly as essential life skills', 'Only grandparents'], answer: 'Both boys and girls fairly as essential life skills', explanation: 'Every independent adult needs household skills.' },
      { question: 'Completing your assigned chores neatly WITHOUT needing repeated nagging demonstrates:', options: ['Laziness', 'Responsibility', 'Pride', 'Fear'], answer: 'Responsibility', explanation: 'Hallmark of growing maturity.' },
      { question: 'Which bad shortcut destroys trust when sweeping a living room?', options: ['Moving chairs gently', 'Sweeping dust underneath carpets and sofas', 'Using a dustpan', 'Emptying bin'], answer: 'Sweeping dust underneath carpets and sofas', explanation: 'Leaves hidden dirt attracting pests.' },
      { question: 'One practical advantage of learning chores early shows brightly when a student moves into:', options: ['A dream', 'Boarding school, university hostel, or own apartment', 'A traffic jam', 'An exam hall'], answer: 'Boarding school, university hostel, or own apartment', explanation: 'Confident self-reliance makes life easy.' },
      { question: 'Which safety rule protects younger siblings when helping wash bathrooms or floors?', options: ['Leave thick soapy puddles across tiles', 'Rinse and dry slippery tiles well and store bleach high out of reach', 'Mix random chemicals', 'Run fast wet'], answer: 'Rinse and dry slippery tiles well and store bleach high out of reach', explanation: 'Prevents falls and chemical burns.' },
      { question: 'What simple tool stops afternoon chores from eating into evening homework time?', options: ['Staying awake all night', 'A balanced daily study-and-chore timetable', 'Skipping school', 'Hiding textbooks'], answer: 'A balanced daily study-and-chore timetable', explanation: 'Clear schedules balance duty, study, and play.' },
    ],
  },
  {
    id: 'ng-social-studies-t1-s8',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'First Term',
    order: 8,
    title: 'Personal Cleanliness & Sanitation',
    summary: 'Daily personal hygiene (bathing, oral care, handwashing, uniforms), household & environmental sanitation, safe waste disposal, and malaria/cholera prevention.',
    readMinutes: 10,
    introduction:
      'Good health starts with **soap, clean water, and tidy surroundings**! Simple daily personal cleanliness and community sanitation slash malaria, cholera, typhoid, and skin infections across Nigeria dramatically—keeping students bright and energetic in class!',
    definitions: [
      { term: 'Personal Hygiene', meaning: 'Daily care keeping our own body clean: bathing twice daily, brushing teeth, trimming nails, clean underwear & socks.' },
      { term: 'Environmental Sanitation', meaning: 'Keeping homes, classrooms, gutters, toilets, and markets clean, dry, and free of stagnant water or rubbish.' },
      { term: 'Handwashing (20 Seconds)', meaning: 'Scrubbing palms, backs, fingers, thumbs, and under nails with **soap + running water** after toilet & before meals!' },
      { term: 'Vector Control', meaning: 'Eliminating breeding spots of disease carriers (**mosquitoes** in stagnant puddles/tyres; **flies/rats** in open trash).' },
      { term: 'Waste Sorting', meaning: 'Separating **biodegradable food scraps** (compost) from **plastics/cans/glass** (recycle!) inside covered bins.' },
      { term: 'Oral Hygiene', meaning: 'Brushing teeth morning and night with fluoride toothpaste to prevent painful cavities and bad breath.' },
    ],
    formulas: [
      { label: 'Core Disease Prevention Shield', expression: 'Clean Hands + Covered Food + Dry Gutters + Sleeping Under ITN Net  =  Strong Health!', notes: 'Prevention costs pennies compared to expensive hospital malaria/typhoid bills!' },
    ],
    notes: [
      'Always **flush and wash hands with soap** after using the toilet—invisible diarrhoeal germs like cholera travel rapidly from unwashed fingers straight to shared snacks!',
    ],
    sections: [
      {
        heading: 'Weekly & Monthly Sanitation Habits',
        paragraphs: [
          'Wash school uniforms, socks, and bedsheets cleanly every week; air pillows in bright sunshine; clear tall grass and empty tin cans holding stagnant rainwater around compounds so mosquitoes cannot breed!',
        ],
      },
      {
        heading: 'Defeating Malaria & Cholera Together',
        paragraphs: [
          'Sleep under **insecticide-treated mosquito nets (ITNs)**, keep drinking water covered/boiled or filtered safely, cover cooked foods from houseflies, and dispose refuse inside **lidded bins**—never open street heaps!',
        ],
      },
    ],
    typesList: [
      { name: 'Body & Oral Care', description: 'Daily baths (esp. hot humid days), fluoride brushing, short clean nails.' },
      { name: 'Food & Water Hygiene', description: 'Wash raw fruits thoroughly; cover cooked dishes against flies.' },
      { name: 'Compound Sanitation', description: 'Flowing drains, cleared weeds, lidded waste bins.' },
    ],
    characteristics: [
      'Never share toothbrushes, razor blades, or combs (prevents infections & ringworm!).',
      'Always cover coughs/sneezes into your **elbow**, not bare palms.',
    ],
    advantages: [
      'Fresh clean students feel confident, smell pleasant, concentrate sharper, and miss far fewer school days.',
    ],
    disadvantages: [
      'Open defecation and choked gutters contaminate drinking boreholes causing deadly cholera outbreaks.',
    ],
    table: {
      title: 'Preventing Common Nigerian Diseases via Hygiene',
      headers: ['Disease', 'Main Spread Route', 'Simple Clean Shield'],
      rows: [
        ['Malaria', 'Female Anopheles mosquito', 'Drain stagnant water + sleep under ITN net'],
        ['Cholera / Typhoid', 'Dirty water / unwashed hands / flies', 'Soap handwash + covered food + safe water'],
        ['Tooth Decay', 'Sugary plaque left overnight', 'Brush morning & night (fluoride paste)'],
        ['Ringworm / Scabies', 'Shared combs/towels & dirt', 'Personal towels + regular bathing'],
      ],
    },
    diagram: {
      title: 'Five Key Moments for Soap Handwashing',
      ascii:
        '   After Toilet ──┐\n' +
        '   After Play   ──┼──► 20s SOAP + RUNNING WATER ──► Safe Healthy Hands!\n' +
        '   Before Food  ──┘   (Scrub palms, backs, nails!)',
      description: 'Consistent soap handwashing breaks the chain of diarrhoeal germs instantly.',
    },
    workedExamples: [
      {
        problem: 'After heavy rains, identify 3 hidden places around a school compound that silently breed malaria mosquitoes—and how to clear them.',
        steps: [
          '1. Old discarded tyres trapping rainwater → remove/store dry.',
          '2. Plastic bottles, broken pots, and empty milk tins → clear into covered bins.',
          '3. Blocked concrete gutters holding stagnant pools → sweep debris so water drains away cleanly.',
        ],
        answer: 'Old tyres, open cans/bottles, and blocked stagnant gutters.',
      },
    ],
    keyPoints: [
      'Wash hands 20 seconds with soap and running water before eating and after toilets.',
      'Brush teeth morning/night, bathe daily, and never share toothbrushes, blades, or towels.',
      'Clear stagnant water, keep bins covered, and use mosquito nets to stop malaria and cholera.',
    ],
    topicSummary: 'Daily personal grooming, soap handwashing, covered food, and clean draining compounds keep communities vibrant and disease-free.',
    practiceQuestions: [
      { question: 'What is the MOST effective everyday habit for blocking cholera and typhoid germs entering the mouth?', options: ['Wearing dark sunglasses', 'Washing hands with soap and running water after toilets and before eating', 'Skipping lunch', 'Painting walls'], answer: 'Washing hands with soap and running water after toilets and before eating', explanation: 'Destroys invisible faecal-oral pathogens.' },
      { question: 'Why should communities remove empty tins, broken pots, and old tyres from yards during rainy season?', options: ['Looks colourful', 'Eliminates stagnant rainwater pools where malaria mosquitoes breed', 'Stops lightning', 'Attracts birds'], answer: 'Eliminates stagnant rainwater pools where malaria mosquitoes breed', explanation: 'Cuts mosquito population sharply.' },
      { question: 'Which personal care items should NEVER be shared between friends or siblings?', options: ['Storybooks', 'Toothbrushes, combs, towels, and razor blades', 'Footballs', 'Erasers'], answer: 'Toothbrushes, combs, towels, and razor blades', explanation: 'Prevents fungal, skin, and blood-borne infections.' },
      { question: 'Where should you cough or sneeze suddenly inside a crowded classroom?', options: ['Straight into open palms', 'Into your bent elbow or tissue, then wash hands', 'Toward a classmate’s lunch', 'At the chalkboard'], answer: 'Into your bent elbow or tissue, then wash hands', explanation: 'Stops airborne droplets spreading colds and flu.' },
      { question: 'How many times daily should students brush their teeth with fluoride toothpaste to prevent painful cavities?', options: ['Once weekly', 'Morning and before bed at night (twice daily)', 'Only on Sundays', 'After soda only'], answer: 'Morning and before bed at night (twice daily)', explanation: 'Removes sugary bacteria overnight.' },
      { question: 'Keeping homes, schools, gutters, and public markets clean and waste-free is called:', options: ['Personal pride', 'Environmental sanitation', 'Inflation', 'Urbanization'], answer: 'Environmental sanitation', explanation: 'Protects shared community health.' },
    ],
  },
];
