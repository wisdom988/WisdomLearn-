import type {ExtraSubjectTopic} from '../../types';

export const SOCIAL_STUDIES_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-social-studies-t3-s1',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'Third Term',
    order: 17,
    title: 'Conflict Resolution, Peace, Safety and Social Problems',
    summary: 'Causes of conflict, peaceful resolution tools (dialogue, mediation, negotiation, arbitration), peacebuilding, and recognizing key Nigerian social challenges.',
    readMinutes: 10,
    introduction:
      'Wherever two humans share a desk, street, or nation, disagreements occasionally pop up! **Conflict is natural—violence is a choice.** Choosing calm dialogue and fair mediation turns tension into stronger mutual trust and lasting peace.',
    definitions: [
      { term: 'Conflict', meaning: 'Disagreement or clash between individuals or groups over goals, resources, beliefs, or fairness.' },
      { term: 'Peace', meaning: 'Condition of harmony, justice, safety, and mutual respect—NOT merely silence caused by fear!' },
      { term: 'Negotiation', meaning: 'Two disagreeing parties talking calmly face-to-face to reach a fair **win–win** compromise.' },
      { term: 'Mediation', meaning: 'Bringing in a neutral trusted third person (teacher, elder, counsellor) to guide peaceful agreement.' },
      { term: 'Arbitration', meaning: 'Independent judge/panel hearing both sides and issuing a binding fair ruling (e.g., law courts).' },
      { term: 'Social Problems', meaning: 'Shared community challenges harming citizens: poverty, corruption, drug abuse, cultism, pollution, bullying, fraud.' },
    ],
    formulas: [
      { label: 'Escalation Ladder of Peaceful Resolution', expression: 'Self-Calm Negotiation  →  Trusted Mediation  →  Formal Arbitration / Court (NEVER Mob Violence!)', notes: 'Revenge fighting turns a 2-minute misunderstanding into permanent injury or jail!' },
    ],
    notes: [
      'A **mob/jungle justice** attack hurts innocent people and is a serious crime! Report theft or violence peacefully to parents, teachers, or **Nigeria Police**.',
    ],
    sections: [
      {
        heading: 'Common Causes of Youth & Community Conflicts',
        paragraphs: [
          'Unfair sharing of chores/money, rumours and gossip, tribal/religious intolerance, land boundary disputes, stubborn pride refusing to apologize, and poor communication.',
        ],
      },
      {
        heading: 'I-Statements Cool Heated Talks',
        paragraphs: [
          'Instead of blaming *"You always steal my pen!"*, say *"I feel frustrated when my pen disappears before tests—please ask first."* Calm I-statements invite apologies instead of shouting matches!',
        ],
      },
    ],
    typesList: [
      { name: 'Interpersonal Conflict', description: 'Disputes between classmates, siblings, or neighbours.' },
      { name: 'Inter-Group / Community Conflict', description: 'Land, grazing, or ethnic disagreements requiring elders/mediation.' },
      { name: 'Peacebuilding Habits', description: 'Listening first, fair rules, forgiveness, empathy.' },
    ],
    characteristics: [
      'Aim for **win–win** outcomes where both sides feel heard and respected.',
      'Cool off with a short walk or quiet breath before answering in anger.',
    ],
    advantages: [
      'Peaceful towns attract schools, clinics, investors, and joyful safe childhoods.',
    ],
    disadvantages: [
      'Violent retaliation destroys markets, closes classrooms, and wastes young lives.',
    ],
    table: {
      title: 'Peaceful Conflict Resolution Methods',
      headers: ['Method', 'Who Decides?', 'Example'],
      rows: [
        ['Negotiation', 'The two parties themselves', 'Classmates agree seat/desk sharing'],
        ['Mediation', 'Both parties guided by neutral helper', 'Form teacher helps settle quarrel'],
        ['Arbitration / Court', 'Independent judge/panel ruling', 'Magistrate decides stolen property case'],
      ],
    },
    diagram: {
      title: 'Healthy Conflict-to-Peace Path',
      ascii:
        '   Spark / Clash ─► Pause & Breathe ─► Listen Both Sides ─► Fair Solution = Peace!',
      description: 'Pausing before reacting stops tiny sparks from turning into destructive fires.',
    },
    workedExamples: [
      {
        problem: 'Two clubs in school argue loudly over who should use the football pitch on Thursday afternoon. Suggest a fair **win–win** mediated resolution.',
        steps: [
          'Games master acts as neutral mediator letting both captains speak calmly.',
          'Compromise options: split the 60-minute pitch into 30 min each, OR rotate Club A (Week 1) / Club B (Week 2) — or play a friendly match together!',
        ],
        answer: 'Neutral games-master mediation with rotating or shared pitch time.',
      },
    ],
    keyPoints: [
      'Disagreements are normal; choose calm dialogue, negotiation, or mediation—never violence.',
      'Use calm "I-statements" and focus on solving the problem, not insulting the person.',
      'Never join jungle justice mobs—let lawful authorities handle crimes.',
    ],
    topicSummary: 'Dialogue, neutral mediation, empathy, and lawful fairness turn conflicts into stronger peaceful communities.',
    practiceQuestions: [
      { question: 'What is the process called when a neutral trusted teacher helps two quarrelling students talk calmly and reach agreement?', options: ['Mob justice', 'Mediation', 'Retaliation', 'Tribalism'], answer: 'Mediation', explanation: 'Neutral third party guides both sides fairly.' },
      { question: 'Which approach aims to leave BOTH disagreeing sides feeling respected and satisfied?', options: ['Win–win compromise', 'Shouting loudest', 'Physical fight', 'Silent hatred'], answer: 'Win–win compromise', explanation: 'Builds lasting durable peace.' },
      { question: 'Why is "jungle justice" (mob beating suspects in the street) dangerous and unacceptable?', options: ['Too slow', 'Illegal, cruel, and often kills completely innocent victims without fair trial', 'Saves police fuel', 'Teaches kindness'], answer: 'Illegal, cruel, and often kills completely innocent victims without fair trial', explanation: 'Only lawful courts determine guilt fairly.' },
      { question: 'When an independent judge listens to evidence and delivers a binding legal decision, this is:', options: ['Gossip', 'Arbitration / court adjudication', 'Bullying', 'Avoidance'], answer: 'Arbitration / court adjudication', explanation: 'Formal peaceful settlement.' },
      { question: 'Which communication habit quickly cools a heated classroom disagreement?', options: ['Insulting their parents', 'Pausing, listening carefully, and using calm "I-statements"', 'Slamming desks', 'Spreading rumours'], answer: 'Pausing, listening carefully, and using calm "I-statements"', explanation: 'Lowers defensiveness instantly.' },
      { question: 'Which of these is a clear example of a Nigerian social problem needing joint civic solutions?', options: ['Clean school gardens', 'Drug abuse, corruption, and cultism', 'Reading books', 'Honest trade'], answer: 'Drug abuse, corruption, and cultism', explanation: 'Harms safety, youth futures, and development.' },
    ],
  },
  {
    id: 'ng-social-studies-t3-s2',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'Third Term',
    order: 18,
    title: 'Environmental Pollution & Flooding',
    summary: 'Air, water, land, and noise pollution in Nigeria, oil spills, causes of urban flooding, health impacts, and practical eco-action (3Rs + tree planting).',
    readMinutes: 10,
    introduction:
      'Every rainy season, blocked gutters turn busy Nigerian streets into muddy rivers destroying homes and closing schools! Understanding **pollution** and **flooding** empowers youth to keep our air breathable, rivers drinkable, and streets dry.',
    definitions: [
      { term: 'Pollution', meaning: 'Introducing harmful substances or excessive noise into air, water, or land making it unsafe for living things.' },
      { term: 'Air Pollution', meaning: 'Harmful smoke from generators, exhaust pipes, open trash burning, bush fires, and industrial fumes.' },
      { term: 'Water Pollution', meaning: 'Contaminating rivers/boreholes with sewage, oil spills (Niger Delta), plastics, and factory chemicals.' },
      { term: 'Land Pollution', meaning: 'Open dumping of nylon sachets, cans, glass, batteries, and chemical waste over soil.' },
      { term: 'Noise Pollution', meaning: 'Excessive loud horns, generators, and loudspeakers damaging ears, sleep, and classroom focus.' },
      { term: 'The 3 Rs', meaning: '**Reduce** waste → **Reuse** bottles/bags → **Recycle** plastics, cans, and paper!' },
    ],
    formulas: [
      { label: 'Main Man-Made Flooding Formula', expression: 'Plastic-Clogged Drains + Houses Built Inside River Channels + Deforestation  =  Severe Urban Floods!', notes: 'Rainwater itself is natural—blocking its escape path creates deadly street floods!' },
    ],
    notes: [
      'A single plastic sachet tossed carelessly during rainy season floats straight into drainage grates—**one million "harmless" tosses choke an entire city!**',
    ],
    sections: [
      {
        heading: 'Dangers of Oil Spills & Open Burning',
        paragraphs: [
          'Oil spills destroy fish habitats and farms across coastal deltas; open burning of rubbish releases poisonous lung-damaging smoke affecting children with asthma most sharply.',
        ],
      },
      {
        heading: 'Smart Flood Preparedness',
        paragraphs: [
          'Keep street gutters clear year-round, plant shade trees whose roots grip soil and soak rainwater, **never wade or drive fast through moving floodwater** (hides deep manholes & live fallen cables!), and obey flood warnings!',
        ],
      },
    ],
    typesList: [
      { name: 'Air & Noise', description: 'Generator fumes, exhaust, burning tyres, loud horns.' },
      { name: 'Water & Land', description: 'Oil spills, sewage, plastic dumps, battery acids.' },
      { name: 'Eco Solutions', description: '3Rs, lidded bins, tree planting, clean solar power.' },
    ],
    characteristics: [
      'Check drain grates right outside homes before heavy seasonal rains.',
      'Turn off unused generators and switch cleanly to solar/inverter backups where possible.',
    ],
    advantages: [
      'Clean environments slash malaria, asthma, cholera, and billions in flood property loss.',
    ],
    disadvantages: [
      'Building illegal structures inside natural drainage paths traps whole neighbourhoods underwater.',
    ],
    table: {
      title: 'Four Pollution Types & Simple Fixes',
      headers: ['Type', 'Major Nigerian Source', 'Practical Prevention'],
      rows: [
        ['Air', 'Generators, cars, open burning', 'Solar power, tune engines, stop burning trash'],
        ['Water', 'Sewage, oil spills, gutter dumping', 'Treat sewage, clean oil quickly, keep rivers clean'],
        ['Land', 'Pure-water sachets, plastic dumps', '3Rs: Reduce, Reuse, Recycle + lidded bins'],
        ['Noise', 'Loud horns, generators, speakers', 'Quiet hours, mufflers, courteous volume'],
      ],
    },
    diagram: {
      title: 'The 3 Rs Waste Loop',
      ascii:
        '   [REDUCE] (buy less plastic) ─► [REUSE] (refill bags/jars) ─► [RECYCLE] (new goods!)',
      description: 'Keeping plastic out of gutters stops urban flooding right at the source.',
    },
    workedExamples: [
      {
        problem: 'Explain why **walking barefoot through deep muddy floodwater** in a Nigerian city street is extremely dangerous.',
        steps: [
          '1. Murky water hides open manholes, sharp broken glass, and deep drainage gullies.',
          '2. Floodwater often carries sewage germs causing cholera/skin infections—AND hidden live snapped electric wires can electrocute instantly!',
        ],
        answer: 'Hidden open drains, sharp debris, sewage germs, and electrocution risk.',
      },
    ],
    keyPoints: [
      'Four major pollutions: Air, Water, Land, and Noise.',
      'Dumping plastic into drains and building inside river paths trigger severe city floods.',
      'Practise Reduce–Reuse–Recycle, plant trees, and never wade through moving floodwater.',
    ],
    topicSummary: 'Keeping drains clear, practising the 3Rs, and cutting toxic smoke protect Nigerian cities from pollution and flooding.',
    practiceQuestions: [
      { question: 'Which human habit contributes MOST directly to sudden street flooding during Nigerian rainy seasons?', options: ['Planting mango trees', 'Dumping pure-water sachets and plastics into drainage gutters', 'Sweeping dry dust', 'Using LED bulbs'], answer: 'Dumping pure-water sachets and plastics into drainage gutters', explanation: 'Choked gutters force rainwater across homes and roads.' },
      { question: 'What do the "3 Rs" of smart eco-friendly waste management stand for?', options: ['Run, Rest, Read', 'Reduce, Reuse, Recycle', 'Rip, Ruin, Repeat', 'Rise, Roam, Return'], answer: 'Reduce, Reuse, Recycle', explanation: 'Cuts landfill waste and gutter blockages sharply.' },
      { question: 'What hidden invisible killer lurks sometimes inside deep flooded urban streets after storms?', options: ['Rainbow light', 'Live fallen electric cables energizing murky water', 'Soft sand', 'Fresh fruit'], answer: 'Live fallen electric cables energizing murky water', explanation: 'Stay clear of flooded streets near power poles!' },
      { question: 'Burning old tyres and plastic garbage openly in backyards mainly causes:', options: ['Fresh forest air', 'Toxic air pollution harming lungs and triggering asthma', 'Clean rivers', 'Higher rainfall'], answer: 'Toxic air pollution harming lungs and triggering asthma', explanation: 'Releases carcinogenic smoke and dioxins.' },
      { question: 'Excessive loud horns, unmuffled generators, and blaring speakers cause:', options: ['Water pollution', 'Noise pollution', 'Land erosion', 'Flooding'], answer: 'Noise pollution', explanation: 'Damages hearing, sleep, and concentration.' },
      { question: 'Why does planting trees along bare slopes reduce both flooding and erosion?', options: ['Trees drink zero water', 'Roots grip soil tightly while slowing heavy rain runoff', 'Blocks sunshine completely', 'Hardens plastic'], answer: 'Roots grip soil tightly while slowing heavy rain runoff', explanation: 'Natural living sponge holding land together.' },
    ],
  },
  {
    id: 'ng-social-studies-t3-s3',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'Third Term',
    order: 19,
    title: 'Drug Abuse & Trafficking Risks',
    summary: 'Legal medicine vs drug abuse, harmful substances (marijuana, tramadol, codeine, tobacco, alcohol, hard drugs), consequences, NDLEA/NAFDAC, and saying NO.',
    readMinutes: 10,
    introduction:
      'Proper medicines prescribed by doctors **save lives**—swallowing unprescribed pills, street mixtures, or hard drugs **destroys brains, dreams, and families**! Knowing the truth equips young Nigerians to protect their bright minds firmly.',
    definitions: [
      { term: 'Drug Abuse / Misuse', meaning: 'Taking any drug **without a doctor’s prescription**, taking wrong doses, or using illegal harmful substances for "highs".' },
      { term: 'Addiction / Dependence', meaning: 'Trap where brain and body crave a harmful substance compulsively despite knowing it ruins health and life.' },
      { term: 'Drug Trafficking', meaning: 'Illegal buying, hiding, smuggling, or selling banned drugs—punishable by **heavy prison terms**!' },
      { term: 'NDLEA', meaning: '**National Drug Law Enforcement Agency**—stops illegal drug trafficking and educates youths against abuse.' },
      { term: 'Common Abused Substances', meaning: 'Excess alcohol, tobacco/vapes, cannabis (Indian hemp), unprescribed **tramadol/codeine**, methamphetamine (*mkpuru mmiri*), cocaine, heroin.' },
      { term: 'Self-Medication', meaning: 'Guessing strong drugs from roadside hawkers instead of seeing a qualified doctor or pharmacist.' },
    ],
    formulas: [
      { label: 'Clear Smart Boundary Rule', expression: 'Doctor/Pharmacist Prescription = Healing Medicine  |  Peer Dare / Street Peddler = Danger!', notes: 'NEVER swallow unlabelled drinks, sweets, or cookies offered by strangers at parties!' },
    ],
    notes: [
      'A single fake "exam energy pill" or *mkpuru mmiri* trial can trigger **permanent psychosis, kidney failure, violent behaviour, or sudden fatal overdose**!',
    ],
    sections: [
      {
        heading: 'How Drug Abuse Wrecks Youth Futures',
        paragraphs: [
          'Destroys memory & drops school grades, triggers severe heart/liver/mental illness, fuels violent crime and road crashes, empties family savings in hospitals, and lands traffickers inside harsh prisons.',
        ],
      },
      {
        heading: 'Where to Get Real Help (No Shame!)',
        paragraphs: [
          'If a friend or sibling gets trapped in addiction, **early counselling and medical rehab** save lives! Speak confidentially with trusted parents, school counsellors, doctors, or **NDLEA** helplines.',
        ],
      },
    ],
    typesList: [
      { name: 'Legal Prescribed Medicines', description: 'Safe ONLY at doctor-ordered dose and time.' },
      { name: 'Psychoactive Illegal Drugs', description: 'Cannabis, cocaine, heroin, meth (*mkpuru mmiri*).' },
      { name: 'Abused Pain/Cough Meds', description: 'Codeine & tramadol misused outside hospitals.' },
    ],
    characteristics: [
      'Warning signs: sudden secretiveness, bloodshot eyes, dropped grades, stolen home cash, aggressive mood swings.',
      'True courage is walking away from peer dares offering "just one puff".',
    ],
    advantages: [
      'Drug-free youth enjoy sharper minds, stronger sports stamina, clean records, and joyful families.',
    ],
    disadvantages: [
      'Drug couriers ("mules") promised quick cash often die from burst stomachs or face decades in foreign jails.',
    ],
    table: {
      title: 'Medicine Use vs Drug Abuse',
      headers: ['Aspect', 'Safe Medicine Use', 'Drug Abuse'],
      rows: [
        ['Source', 'Doctor / licensed pharmacy', 'Street hawker, peer dare, illicit dealer'],
        ['Dose', 'Exact measured label dose', 'Overdosed / mixed dangerously'],
        ['Result', 'Recovers health smoothly', 'Addiction, organ damage, crime, death'],
      ],
    },
    diagram: {
      title: 'Refusing Peer Pressure to Try Drugs',
      ascii:
        '   Peer Offer ─► [1. Firm "NO!"] ─► [2. Walk Away Fast] ─► [3. Tell Trusted Adult]',
      description: 'Never linger debating with pushers—leave the spot calmly right away.',
    },
    workedExamples: [
      {
        problem: 'A neighbour whispers that carrying a "secret sealed parcel" inside your schoolbag across town will earn you easy ₦50,000. What dangerous crime might this be, and what do you do?',
        steps: [
          'Could easily be **drug trafficking**—carrying banned items makes YOU legally liable for prison!',
          'Refuse firmly immediately, never touch the parcel, leave straight away, and tell your parents/trusted guardian.',
        ],
        answer: 'Likely illegal drug trafficking courier trap—refuse and report to parents.',
      },
    ],
    keyPoints: [
      'Take medicines ONLY when prescribed by a qualified doctor or licensed pharmacist.',
      'NDLEA fights illegal drug trafficking and supports prevention/rehab.',
      'Never accept open drinks, mystery sweets, or secret "paid parcels" from strangers.',
    ],
    topicSummary: 'Staying strictly drug-free protects brain clarity, health, clean freedom, and lifelong dreams.',
    practiceQuestions: [
      { question: 'Which Nigerian federal agency leads the fight against illegal drug trafficking and abuse?', options: ['FRSC', 'NDLEA', 'WAEC', 'CBN'], answer: 'NDLEA', explanation: 'National Drug Law Enforcement Agency.' },
      { question: 'Taking strong painkillers like tramadol or codeine syrup purely "to feel high" without a doctor’s order is:', options: ['Healthy fitness', 'Drug abuse', 'Smart studying', 'First aid'], answer: 'Drug abuse', explanation: 'Causes severe addiction, seizures, and organ damage.' },
      { question: 'Which dangerous substance trap leads students into losing memory, dropping out, and violent outbursts?', options: ['Drinking clean water', 'Hard drugs like cannabis and meth (*mkpuru mmiri*)', 'Eating oranges', 'Sleeping early'], answer: 'Hard drugs like cannabis and meth (*mkpuru mmiri*)', explanation: 'Damages developing teenage brains severely.' },
      { question: 'What is the SAFEST response if someone offers you a mysterious unlabelled sweet or open drink at a party?', options: ['Drink it quickly', 'Politely refuse and keep your own sealed drink in sight', 'Dare a friend to drink it', 'Hide it in your bag'], answer: 'Politely refuse and keep your own sealed drink in sight', explanation: 'Prevents dangerous spiking.' },
      { question: 'Buying random antibiotics or sleeping pills from roadside hawkers without seeing a doctor is called:', options: ['Self-medication (unsafe!)', 'Vaccination', 'Sanitation', 'First aid'], answer: 'Self-medication (unsafe!)', explanation: 'Risks fake drugs, wrong doses, and resistant infections.' },
      { question: 'If a classmate begins struggling deeply with substance addiction, the BEST compassionate response is:', options: ['Mock them loudly', 'Encourage confidential help from parents, counsellor, doctor, or rehab', 'Buy more for them', 'Ignore danger'], answer: 'Encourage confidential help from parents, counsellor, doctor, or rehab', explanation: 'Professional care saves young lives.' },
    ],
  },
  {
    id: 'ng-social-studies-t3-s4',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'Third Term',
    order: 20,
    title: 'Cultism & Gang Violence Prevention',
    summary: 'What cultism is, why teens get lured (false protection, peer pressure, fear), brutal consequences, warning signs, and building safe cult-free schools.',
    readMinutes: 9,
    introduction:
      'Secret violent cults destroy promising secondary and university students every year! Knowing **how recruiters trap lonely youths with fake promises** empowers you to stand bold, smart, and completely free.',
    definitions: [
      { term: 'Cultism', meaning: 'Joining a secretive oath-bound group whose hidden rites, symbols, and violent activities break school rules and Nigerian laws.' },
      { term: 'Recruitment Traps', meaning: 'False lures promising *"power, protection, passing exams without reading, money, or cool respect"*.' },
      { term: 'Gang Violence', meaning: 'Armed clashes between rival groups injuring or killing both members AND innocent bystanders!' },
      { term: 'Expulsion & Prosecution', meaning: 'Caught cultists face **permanent school expulsion**, destroyed future visas/jobs, **arrest, and harsh prison sentences**.' },
      { term: 'Positive Clubs', meaning: 'Healthy transparent alternatives: Sports teams, Debate, Red Cross, Boys/Girls Brigade, Coding & Music clubs!' },
    ],
    formulas: [
      { label: 'The Truth About Cult "Protection"', expression: 'False Promise = "Power & Safety"   |   Real Life = Constant Fear, Violence, Expulsion & Regret!', notes: 'Nobody needs secret blood oaths to be respected—character, talent, and grades win real respect!' },
    ],
    notes: [
      'A secret group that hides its meetings at midnight, beats people, and demands blind loyalty is **NOT a friendship club**—report suspicious threats early to trusted principals, parents, or security!',
    ],
    sections: [
      {
        heading: 'Why Students Get Lured—And How to Stay Immune',
        paragraphs: [
          'Recruiters target insecure freshmen feeling lonely, craving flashy clothes, or scared of bullies. Building **strong grades, honest study friends, sports hobbies, and open communication with parents** makes you immune!',
        ],
      },
      {
        heading: 'Early Reporting Saves Lives',
        paragraphs: [
          'Keeping quiet when someone tries to force secret initiations endangers the whole school! Telling a trusted parent, school counsellor, or principal confidentially stops violence BEFORE anyone gets hurt.',
        ],
      },
    ],
    typesList: [
      { name: 'Danger Signs', description: 'Midnight meetings, secret blood oaths, hidden weapons, bullying extortion.' },
      { name: 'Consequences', description: 'Expulsion, family shame, mental trauma, arrest, death.' },
      { name: 'Safe Alternatives', description: 'Football, press club, drama, JETS science, Red Cross.' },
    ],
    characteristics: [
      'Cults survive on secrecy, fear, and intimidation—healthy clubs invite parents and teachers proudly!',
      'Zero cult ever gave a student an honest engineering degree or clean dream career.',
    ],
    advantages: [
      'Cult-free schools produce joyful campuses, high exam scores, and confident leaders.',
    ],
    disadvantages: [
      'Even one violent initiation scar ruins relationships and future employment forever.',
    ],
    table: {
      title: 'Healthy School Club vs Secret Cult',
      headers: ['Feature', 'Healthy School Club', 'Secret Cult / Gang'],
      rows: [
        ['Meetings', 'Open daytime, school-approved', 'Hidden midnight / bush secrecy'],
        ['Leadership', 'Teacher patron + elected student', 'Violent intimidation / threats'],
        ['Entry', 'Free voluntary signup', 'Forced oaths / beatings / fear'],
        ['Result', 'Skills, medals, proud parents', 'Expulsion, violence, prison'],
      ],
    },
    diagram: {
      title: 'Three Shields Against Cultism',
      ascii:
        '   [Open Family Talk] + [Positive Clubs/Friends] + [Early Reporting]\n' +
        '                                ▼\n' +
        '                 Safe, Proud, Cult-Free Campus!',
      description: 'Staying connected with caring adults and healthy teams shuts recruiters out completely.',
    },
    workedExamples: [
      {
        problem: 'A senior student tells a new JSS1 boy: "Join our secret evening squad tonight so nobody bullies you and you’ll pass Maths easily!" Explain TWO lies inside that pitch.',
        steps: [
          'Lie 1: Cults do NOT bring safety—they pull you straight into terrifying violent rival clashes!',
          'Lie 2: Secret oaths never teach Maths—only honest study, practice, and teachers build real passing grades.',
        ],
        answer: 'Cults multiply danger instead of safety and ruin grades instead of helping.',
      },
    ],
    keyPoints: [
      'Cults operate in violent illegal secrecy; healthy clubs welcome teachers and parents openly.',
      'Recruiters lure lonely youth with false promises of protection, cash, and easy grades.',
      'Say NO firmly, join positive clubs, and report threats early to trusted adults.',
    ],
    topicSummary: 'Recognizing deceptive cult lures, choosing open healthy clubs, and reporting early keep Nigerian schools safe and thriving.',
    practiceQuestions: [
      { question: 'Which clear clue separates a healthy school club (like Red Cross or JETS) from a dangerous secret cult?', options: ['Wears uniforms', 'Open school-approved meetings guided by teachers rather than secret violent oaths', 'Has a club captain', 'Meets on weekdays'], answer: 'Open school-approved meetings guided by teachers rather than secret violent oaths', explanation: 'Transparency separates good clubs from illegal cults.' },
      { question: 'What is the BIGGEST lie cult recruiters tell lonely new students to lure them in?', options: ['You will study harder', 'False promise of protection, easy grades, and respect', 'You must tell your parents', 'You will earn scholarships'], answer: 'False promise of protection, easy grades, and respect', explanation: 'In reality cultism brings constant fear and ruin.' },
      { question: 'What happens to students caught engaging in secret cult violence in Nigerian schools?', options: ['Awarded scholarships', 'Permanent expulsion, criminal arrest, and ruined futures', 'Made school prefect', 'Free holidays'], answer: 'Permanent expulsion, criminal arrest, and ruined futures', explanation: 'Strict anti-cultism laws carry heavy prison terms.' },
      { question: 'If a group pressures you to attend a secret late-night initiation, the BEST immediate action is:', options: ['Go secretly to check', 'Refuse firmly, avoid going alone, and report confidentially to parents/principal', 'Keep silent forever', 'Bring friends along'], answer: 'Refuse firmly, avoid going alone, and report confidentially to parents/principal', explanation: 'Courageous early reporting saves lives.' },
      { question: 'Which healthy campus alternative builds real confidence, teamwork, and lifelong friendships?', options: ['Secret gang oaths', 'Sports teams, Debate, Drama, Music, or Red Cross clubs', 'Skipping classes', 'Extorting lunch money'], answer: 'Sports teams, Debate, Drama, Music, or Red Cross clubs', explanation: 'Safe joyful growth without fear.' },
      { question: 'True respect from classmates and teachers is earned primarily through:', options: ['Fear and weapons', 'Good character, kindness, honesty, and steady hard work', 'Secret nicknames', 'Bullying'], answer: 'Good character, kindness, honesty, and steady hard work', explanation: 'Lasting honour needs zero violence.' },
    ],
  },
  {
    id: 'ng-social-studies-t3-s5',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'Third Term',
    order: 21,
    title: 'HIV/AIDS Awareness & Empathy',
    summary: 'Scientific facts vs myths about HIV transmission, safe prevention, testing & ARV treatment, and rejecting cruel stigma/discrimination against people living with HIV.',
    readMinutes: 10,
    introduction:
      'Fear and ignorance hurt twice as hard as any virus! Knowing the **exact medical facts** about HIV protects young Nigerians completely—while **warm empathy** ends cruel stigma against people living full, healthy lives on modern treatment.',
    definitions: [
      { term: 'HIV', meaning: '**Human Immunodeficiency Virus**—attacks the body’s immune defence cells slowly if left untreated.' },
      { term: 'AIDS', meaning: '**Acquired Immune Deficiency Syndrome**—late severe stage occurring ONLY if HIV goes untreated for years.' },
      { term: 'Real Transmission Routes', meaning: '1) Unprotected blood/fluid contact (sexual). 2) **Unsterilized shared sharp blades/needles/syringes**. 3) Mother-to-child during birth/nursing (largely preventable with care!).' },
      { term: 'NO Transmission Myths!', meaning: 'You **CANNOT** catch HIV from **hugging, shaking hands, sharing desks/plates, mosquito bites, toilets, or coughing**!' },
      { term: 'ARV Treatment (Antiretrovirals)', meaning: 'Free/accessible daily pills keeping HIV suppressed so people live **long, strong, normal lives**!' },
      { term: 'Stigma & Discrimination', meaning: 'Cruel unfair shunning or gossiping against people living with HIV—**wrong, harmful, and unlawful!**' },
    ],
    formulas: [
      { label: 'Core ABC Prevention Rule', expression: 'Abstinence (for teens!)  +  NO Shared Blades/Needles  +  Screen Blood & Test Safely', notes: 'Always use your **own personal razor, clipper blade, and toothbrush** at barbers and home!' },
    ],
    notes: [
      'A person living with HIV taking daily **ARV medicine** can study, play football, work, marry safely, and raise healthy HIV-negative children—**show love, NEVER fear!**',
    ],
    sections: [
      {
        heading: 'Destroying Harmful Myths',
        paragraphs: [
          'Sitting next to an HIV-positive classmate, eating food they cooked, sharing pencils, or hugging them carries **ZERO risk**! Myths only isolate innocent people from clinics and support.',
        ],
      },
      {
        heading: 'Practical Sharp-Object Safety',
        paragraphs: [
          'At barbing salons, always demand a **brand-new disposable blade** (or carry your own personal clippers!), never share earrings/piercing needles, and wear clean gloves when handling bleeding wounds.',
        ],
      },
    ],
    typesList: [
      { name: 'Safe Everyday Contact (0% Risk)', description: 'Hugging, shaking hands, swimming, sharing meals/desks.' },
      { name: 'Real Risk Paths', description: 'Unprotected sex, unscreened blood, shared sharp blades/needles.' },
      { name: 'Modern Care & Support', description: 'Confidential testing, free ARV clinics, family love.' },
    ],
    characteristics: [
      'You can NEVER tell someone’s HIV status merely by looking at their face or body.',
      'Voluntary confidential counselling and testing gives peace of mind.',
    ],
    advantages: [
      'Accurate science eliminates irrational panic while protecting every student cleanly.',
    ],
    disadvantages: [
      'Shame and stigma stop people from taking life-saving tests and daily medication early.',
    ],
    table: {
      title: 'HIV Transmission: Fact vs Myth',
      headers: ['Situation', 'Can It Spread HIV?', 'Truth'],
      rows: [
        ['Hugging / shaking hands / playing', 'NO', 'Zero skin transfer'],
        ['Mosquito bites', 'NO', 'Mosquitoes do NOT transmit HIV'],
        ['Sharing school desk / cup / toilet', 'NO', 'Virus dies outside body fast'],
        ['Sharing unsterilized razor/needle', 'YES', 'Direct blood-to-blood risk!'],
      ],
    },
    diagram: {
      title: 'Knowledge + Empathy Shield',
      ascii:
        '   Medical Facts + Personal Blades + Kind Empathy  =  Safe Stigma-Free Society!',
      description: 'Fight the virus with facts and care—never fight people living with it.',
    },
    workedExamples: [
      {
        problem: 'A classmate spreads a mean rumour saying, "Don’t sit near Chidi—you can catch HIV from his desk and cough!" How should a smart informed student respond?',
        steps: [
          'Correct the myth politely: HIV CANNOT spread via desks, air, coughing, or handshakes!',
          'Stand warmly beside Chidi—refuse bullying and protect classmates’ dignity.',
        ],
        answer: 'Correct the myth calmly and refuse cruel stigma or shunning.',
      },
    ],
    keyPoints: [
      'HIV cannot spread via hugs, desks, food, toilets, coughing, or mosquitoes.',
      'Never share razor blades, barber blades, needles, or toothbrushes.',
      'Modern ARV treatment lets people living with HIV live long full healthy lives—end stigma!',
    ],
    topicSummary: 'Clear transmission facts, personal sharp-item safety, accessible ARV care, and warm empathy protect health and dignity.',
    practiceQuestions: [
      { question: 'Which of these everyday actions can **transmit** HIV from one person to another?', options: ['Shaking hands', 'Mosquito bite', 'Sharing unsterilized razor blades or needles', 'Sharing a classroom bench'], answer: 'Sharing unsterilized razor blades or needles', explanation: 'Direct blood-to-blood exposure carries risk.' },
      { question: 'Can HIV spread through hugging, coughing, sharing meals, or sitting on the same toilet?', options: ['Yes easily', 'NO — zero transmission via casual everyday contact', 'Only on rainy days', 'Only with cold food'], answer: 'NO — zero transmission via casual everyday contact', explanation: 'Scientific medical consensus worldwide.' },
      { question: 'What simple habit protects students from blood-borne infections at a local barbing salon?', options: ['Never wash hair', 'Insist on a brand-new sealed blade or use personal clippers', 'Share towels', 'Use rusty scissors'], answer: 'Insist on a brand-new sealed blade or use personal clippers', explanation: 'Eliminates blood-transfer risk immediately.' },
      { question: 'How do modern daily **ARV** medicines help people diagnosed with HIV?', options: ['Make them sicker', 'Suppress the virus so they stay healthy and live long normal lives', 'Cause mosquito bites', 'Replace food'], answer: 'Suppress the virus so they stay healthy and live long normal lives', explanation: 'Early testing + ARVs save millions of lives.' },
      { question: 'Unfairly shunning, gossiping about, or refusing to sit near someone living with HIV is called:', options: ['Empathy', 'First aid', 'Stigma and discrimination (WRONG!)', 'Sanitation'], answer: 'Stigma and discrimination (WRONG!)', explanation: 'Cruel and harmful to both victim and public health.' },
      { question: 'Can you reliably tell whether someone has HIV simply by looking at their weight or skin?', options: ['Yes always', 'NO — only an authorized confidential blood test shows HIV status', 'Only by height', 'Only in sunlight'], answer: 'NO — only an authorized confidential blood test shows HIV status', explanation: 'Many healthy-looking people carry HIV for years unaware.' },
    ],
  },
  {
    id: 'ng-social-studies-t3-s6',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'Third Term',
    order: 22,
    title: 'Peacekeeping & Global Cooperation (ECOWAS)',
    summary: 'Nigeria’s proud leadership role in ECOWAS, AU, UN, and Commonwealth: free trade/travel, ECOMOG peacekeeping, health cooperation, and global friendship.',
    readMinutes: 10,
    introduction:
      'No nation is an island—even giant Nigeria needs peaceful neighbours to thrive! Through **ECOWAS** (headquartered right in **Abuja!**), the **African Union (AU)**, and the **United Nations (UN)**, Nigeria champions trade, democracy, and peacekeeping!',
    definitions: [
      { term: 'ECOWAS', meaning: '**Economic Community of West African States** (founded **1975**; HQ in **Abuja, Nigeria**) uniting West African nations for trade and free movement.' },
      { term: 'ECOMOG', meaning: 'ECOWAS peacekeeping force famously led by Nigeria to restore peace in Liberia and Sierra Leone civil wars!' },
      { term: 'African Union (AU)', meaning: 'Continental union of African countries (HQ: Addis Ababa, Ethiopia) promoting unity, security, and African trade.' },
      { term: 'United Nations (UN)', meaning: 'Worldwide body of ~193 nations (HQ: New York) defending peace, children’s health (UNICEF/WHO), and human rights.' },
      { term: 'Commonwealth of Nations', meaning: 'Association of mostly former British-linked countries cooperating in education, sports (Commonwealth Games), and trade.' },
      { term: 'International Peacekeeping', meaning: 'Neutral multinational soldiers/police protecting civilians and helping war-torn regions rebuild calmly.' },
    ],
    formulas: [
      { label: 'Three Concentric Rings of Cooperation', expression: 'West Africa (ECOWAS, Abuja)  ─►  Africa (AU, Addis Ababa)  ─►  World (UN, New York)', notes: 'Nigeria plays a respected "Big Brother" diplomatic and peacekeeping role across all three!' },
    ],
    notes: [
      'Your **ECOWAS Passport** lets Nigerian citizens travel visa-free to neighbouring West African states like Ghana, Benin, Togo, and Senegal!',
    ],
    sections: [
      {
        heading: 'How Global Agencies Help Everyday Nigerians',
        paragraphs: [
          '**UNICEF & WHO** support childhood vaccines, clean boreholes, and schools; **ECOWAS** eases cross-border trade and travel; **UN Peacekeeping** trains soldiers worldwide to stop wars peacefully before they spill across borders!',
        ],
      },
      {
        heading: 'Nigeria’s Proud Founding Role',
        paragraphs: [
          'General Yakubu Gowon (alongside Togo’s leadership) helped birth **ECOWAS** in Lagos in 1975, cementing Nigeria’s lasting voice for African solidarity and peaceful dispute resolution.',
        ],
      },
    ],
    typesList: [
      { name: 'ECOWAS (Regional)', description: 'West African free trade, passport travel, ECOMOG peace.' },
      { name: 'AU (Continental)', description: 'Uniting Africa’s nations against poverty and conflict.' },
      { name: 'UN (Global)', description: 'UNICEF, WHO, UNESCO, Security Council peace efforts.' },
    ],
    characteristics: [
      'Dialogue, treaties, and fair trade replace colonial wars and border hostility.',
      'Joint science fights epidemics like Ebola and polio across borders fast.',
    ],
    advantages: [
      'Bigger shared markets create jobs, smooth student exchanges, and stronger regional security.',
    ],
    disadvantages: [
      'Border smuggling, coups, and unpaid member dues sometimes slow collective progress.',
    ],
    table: {
      title: 'Key International Bodies Nigeria Belongs To',
      headers: ['Organization', 'Scope', 'Headquarters', 'Key Mission'],
      rows: [
        ['ECOWAS', 'West Africa', 'Abuja, Nigeria', 'Trade, visa-free travel, peace'],
        ['African Union (AU)', 'All Africa', 'Addis Ababa, Ethiopia', 'Continental unity & security'],
        ['United Nations (UN)', 'Global', 'New York, USA', 'World peace, health (WHO/UNICEF)'],
        ['Commonwealth', 'Cross-continental', 'London, UK', 'Education, youth, Games, trade'],
      ],
    },
    diagram: {
      title: 'Nigeria’s Global Cooperation Network',
      ascii:
        '   [ NIGERIA ] ──► [ECOWAS: Abuja] ──► [AU: Addis Ababa] ──► [UN: New York]',
      description: 'Regional, continental, and global partnerships amplify trade, health, and peace.',
    },
    workedExamples: [
      {
        problem: 'Match each specialized UN agency to the practical help it brings to Nigerian children: (a) UNICEF, (b) WHO, (c) UNESCO.',
        steps: [
          '(a) **UNICEF** → protects children’s education, clean water, nutrition, and safety.',
          '(b) **WHO** → coordinates vaccines, malaria/disease control, and hospital health standards.',
          '(c) **UNESCO** → champions education, science, and World Heritage sites (like Osun-Osogbo!).',
        ],
        answer: 'UNICEF (children), WHO (global health), UNESCO (education & heritage).',
      },
    ],
    keyPoints: [
      'ECOWAS (HQ: Abuja) promotes West African trade, visa-free travel, and regional peace.',
      'Nigeria led ECOMOG peacekeeping missions restoring stability across West Africa.',
      'AU (Africa) and UN (worldwide) unite nations for health, education, and human rights.',
    ],
    topicSummary: 'Regional and global cooperation through ECOWAS, AU, UN, and Commonwealth boosts peace, trade, health, and opportunity.',
    practiceQuestions: [
      { question: 'Where is the permanent Headquarters (Secretariat) of **ECOWAS** located?', options: ['Accra, Ghana', 'Abuja, Nigeria', 'London, UK', 'New York, USA'], answer: 'Abuja, Nigeria', explanation: 'Nigeria is a founding pillar of ECOWAS (1975).' },
      { question: 'Which West African regional peacekeeping force saw proud Nigerian leadership restoring calm in Liberia and Sierra Leone?', options: ['NATO', 'ECOMOG', 'FIFA', 'OPEC'], answer: 'ECOMOG', explanation: 'ECOWAS Monitoring Group.' },
      { question: 'Which specialized UN agency specifically champions children’s vaccines, schools, and welfare worldwide?', options: ['UNICEF', 'OPEC', 'CBN', 'INEC'], answer: 'UNICEF', explanation: 'United Nations Children’s Fund.' },
      { question: 'In which city is the Headquarters of the **African Union (AU)** situated?', options: ['Lagos', 'Addis Ababa, Ethiopia', 'Cairo', 'Nairobi'], answer: 'Addis Ababa, Ethiopia', explanation: 'Historic heart of continental African unity.' },
      { question: 'One everyday benefit Nigerian citizens enjoy from the **ECOWAS protocol** is:', options: ['Free cars', 'Easier regional travel and cross-border trade with ECOWAS passport', 'Zero school exams', 'Free flights globally'], answer: 'Easier regional travel and cross-border trade with ECOWAS passport', explanation: 'Promotes free movement across West Africa.' },
      { question: 'Which UN agency fights global epidemics like polio, malaria, and Ebola through health guidance?', options: ['UNESCO', 'WHO (World Health Organization)', 'WTO', 'FIFA'], answer: 'WHO (World Health Organization)', explanation: 'Coordinates global medical standards.' },
    ],
  },
  {
    id: 'ng-social-studies-t3-s7',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'Third Term',
    order: 23,
    title: 'Human Rights & Child Protection',
    summary: 'Fundamental human rights in Nigeria’s Constitution, Child Rights Act protections (education, shelter, zero abuse/child labour), trafficking risks, and reporting lines.',
    readMinutes: 10,
    introduction:
      'Every single human being—**boy or girl, rich or poor, child or elder**—is born with equal **dignity and fundamental human rights**! Knowing Nigeria’s Child Rights Act shields young people from abuse, forced hawking, and exploitation.',
    definitions: [
      { term: 'Fundamental Human Rights', meaning: 'Basic legal freedoms guaranteed to every citizen by Nigeria’s Constitution (life, dignity, speech, fair hearing, religion, movement).' },
      { term: 'Child Rights Act (2003)', meaning: 'Nigerian law protecting children under 18: right to **name, education, health, play, shelter**, and freedom from abuse/exploitation!' },
      { term: 'Child Labour', meaning: 'Forcing young children out of school into dangerous street hawking, mining, or exhausting adult work.' },
      { term: 'Human Trafficking', meaning: 'Deceiving or kidnapping children/youth with fake city jobs or travel lies to exploit them illegally.' },
      { term: 'NAPTIP', meaning: '**National Agency for the Prohibition of Trafficking in Persons**—rescues victims and jails traffickers!' },
      { term: 'Rights + Duties Balance', meaning: 'Every **right** pairs with a **duty** (your right to free speech never lets you slander or bully others!).' },
    ],
    formulas: [
      { label: 'Core Child Safety Rule', expression: 'Your Body Belongs to YOU  ─►  Say NO to Unsafe Touches  ─►  Tell a Trusted Adult Immediately!', notes: 'Safe adults NEVER ask children to keep scary/uncomfortable secrets!' },
    ],
    notes: [
      'A **right to education** means boys AND girls equally deserve classrooms—early forced marriage and street hawking rob children of bright futures!',
    ],
    sections: [
      {
        heading: 'Core Fundamental Rights (Nigerian Constitution)',
        paragraphs: [
          'Right to **Life**, **Dignity** (no torture/slavery!), **Personal Liberty**, **Fair Hearing**, **Freedom of Thought/Religion/Expression**, **Movement**, and **Non-Discrimination**.',
        ],
      },
      {
        heading: 'Spotting Fake "Uncle/Aunty" Trafficking Offers',
        paragraphs: [
          'Traffickers visit villages promising *"free schooling or rich restaurant jobs in Lagos/Europe"* to trap teens into unpaid domestic abuse. Always verify thoroughly with school authorities, community chiefs, or **NAPTIP**!',
        ],
      },
    ],
    typesList: [
      { name: 'Survival & Care Rights', description: 'Food, safe home, clean water, medical treatment.' },
      { name: 'Development Rights', description: 'Schooling, play, cultural heritage, rest.' },
      { name: 'Protection Rights', description: 'Safe from bullying, beating, trafficking, forced labour.' },
    ],
    characteristics: [
      'Rights apply universally to EVERY child—disabled, orphan, rural, or urban.',
      'Citizens ALSO owe duties: obey laws, respect others’ rights, pay fair taxes, vote responsibly.',
    ],
    advantages: [
      'Enforced child rights build educated, confident, healthy future leaders across Nigeria.',
    ],
    disadvantages: [
      'Silence around abuse allows traffickers and predators to harm innocent children repeatedly.',
    ],
    table: {
      title: 'Child Rights Paired with Student Duties',
      headers: ['Your Protected Right', 'Your Matching Responsibility'],
      rows: [
        ['Right to Education', 'Attend punctually, study hard & respect teachers'],
        ['Right to Safe Home', 'Obey safety rules & help with fair chores'],
        ['Right to Expression', 'Speak politely without lies or bullying'],
        ['Right to Protection', 'Report danger/abuse early to trusted adults'],
      ],
    },
    diagram: {
      title: 'Child Protection Safety Net',
      ascii:
        '   [Child] ─► Trusted Parent / Teacher / Counsellor ─► [NAPTIP / Police / NHRC]',
      description: 'Never suffer abuse or trafficking threats silently—help exists across Nigeria.',
    },
    workedExamples: [
      {
        problem: 'A distant stranger offers to take a 12-year-old girl from her village to a big city promising "easy nanny money" and warns her NOT to tell her schoolteacher. What crime is likely happening, and who fights it?',
        steps: [
          'Warning secrecy + luring a young minor away from school for work screams **human trafficking & child labour**!',
          'Refuse completely, alert parents/principal/local ruler, and contact **NAPTIP**!',
        ],
        answer: 'Human trafficking trap—fought by NAPTIP.',
      },
    ],
    keyPoints: [
      'Nigeria’s Constitution and Child Rights Act protect life, dignity, schooling, and safety.',
      'NAPTIP rescues victims and prosecutes human traffickers.',
      'Every right pairs closely with personal duties and respect for others’ dignity.',
    ],
    topicSummary: 'Knowing human rights, balancing duties, refusing trafficking traps, and speaking up protect every Nigerian child.',
    practiceQuestions: [
      { question: 'Which Nigerian agency is specially established to rescue victims and prosecute human traffickers?', options: ['FRSC', 'NAPTIP', 'CBN', 'NFF'], answer: 'NAPTIP', explanation: 'National Agency for the Prohibition of Trafficking in Persons.' },
      { question: 'Forcing a 10-year-old out of school to hawk goods on dangerous busy highways violates the:', options: ['Traffic colour', 'Child Rights Act (right to education & protection from child labour)', 'Bank PIN rule', 'Weather forecast'], answer: 'Child Rights Act (right to education & protection from child labour)', explanation: 'Children belong safely in school learning.' },
      { question: 'Which of these is a clear pairing of a **Right** with its matching **Responsibility**?', options: ['Right to food → waste food', 'Right to education → attend class and study diligently', 'Right to speech → insult elders', 'Right to safety → bully others'], answer: 'Right to education → attend class and study diligently', explanation: 'Rights always travel alongside civic duties.' },
      { question: 'What should a child do immediately if any adult makes them feel scared or demands they keep an uncomfortable touch secret?', options: ['Hide quietly forever', 'Say NO loudly, get to a safe spot, and tell a trusted parent/teacher immediately', 'Accept gifts', 'Blame themselves'], answer: 'Say NO loudly, get to a safe spot, and tell a trusted parent/teacher immediately', explanation: 'Safe adults protect children—never hide scary secrets.' },
      { question: 'Which fundamental right stops innocent citizens from being tortured or jailed secretly without trial?', options: ['Right to drive fast', 'Right to dignity and fair hearing in court', 'Right to pollute', 'Right to skip chores'], answer: 'Right to dignity and fair hearing in court', explanation: 'Core constitutional pillar.' },
      { question: 'Deceiving teens with fake city jobs to exploit them illegally as unpaid labour is called:', options: ['Tourism', 'Human trafficking', 'Socialization', 'Diplomacy'], answer: 'Human trafficking', explanation: 'Serious crime carrying heavy prison sentences.' },
    ],
  },
  {
    id: 'ng-social-studies-t3-s8',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'Third Term',
    order: 24,
    title: 'Third Term Social Studies BECE Review',
    summary: 'Comprehensive BECE exam synthesis across family/culture, Nigerian geography, unity, transport, saving, conflict peace, pollution, drugs, ECOWAS, and child rights.',
    readMinutes: 12,
    introduction:
      'Congratulations on completing the full JSS Social Studies syllabus! This rapid **BECE master review** connects every major pillar—from family values and Lokoja’s confluence right through NAFDAC, ECOWAS, and Child Rights—so you enter exams calm and confident!',
    definitions: [
      { term: 'Key Nigerian Acronyms', meaning: '**NYSC** (youth unity), **CDA** (local self-help), **NAFDAC** (food/drugs), **SON** (goods quality), **NDLEA** (anti-drug), **NAPTIP** (anti-trafficking), **ECOWAS** (West Africa HQ Abuja), **NESREA** (environment).' },
      { term: 'Key Geography Facts', meaning: 'Confluence = **Lokoja** (Niger + Benue); Rainy wind = **SW Monsoon**; Dry dusty wind = **NE Harmattan**; UNESCO = **Sukur & Osun-Osogbo**.' },
      { term: 'Key Peace & Values Terms', meaning: '**Socialization** (primary = family), **Integrity** (honest always), **Tolerance** (respect diversity), **Mediation** (neutral peace helper).' },
      { term: 'Key Exam Tip — Objective Questions', meaning: 'Read stems twice, eliminate clearly wrong absurd choices first, watch words like **NOT**, **EXCEPT**, and **MOST**!' },
      { term: 'Key Exam Tip — Theory Essays', meaning: 'Number points cleanly (**1, 2, 3**), write brief clear headings + real Nigerian examples (e.g., Argungu, Kainji, Abuja!).' },
    ],
    formulas: [
      { label: 'BECE Theory Answer Formula', expression: 'Direct Definition  +  3–5 Numbered Points  +  Real Nigerian Example  =  Full Marks!', notes: 'Neat handwriting and clear spacing make examiners smile while grading!' },
    ],
    notes: [
      'Before exam day: sleep 8 solid hours, eat a light balanced breakfast, pack extra blue pens + ID card, and breathe calmly when opening Paper I & II!',
    ],
    sections: [
      {
        heading: 'Fast Cross-Term Concept Map',
        paragraphs: [
          '**Term 1**: Family, Socialization, Niger/Benue, Community CDAs, Friendship, Respect, Chores, Sanitation. **Term 2**: Culture, 250+ Groups, Festivals, Interfaith Tolerance, Transport, Communication, Science/Tech, Saving & NAFDAC/SON. **Term 3**: Mediation, Pollution/Flooding, Drugs/NDLEA, Cultism, HIV Empathy, ECOWAS/AU/UN, Human & Child Rights.',
        ],
      },
      {
        heading: 'Common BECE Traps to Avoid',
        paragraphs: [
          'Do NOT confuse **NDLEA** (drugs) with **NAFDAC** (food/drug safety registration) or **NAPTIP** (human trafficking)! Double-check **ECOWAS** HQ (**Abuja**) vs **AU** HQ (**Addis Ababa**)!',
        ],
      },
    ],
    typesList: [
      { name: 'Anti-Crime & Health Agencies', description: 'NDLEA, NAPTIP, NAFDAC, SON, NESREA.' },
      { name: 'Unity & Global Bodies', description: 'NYSC, ECOWAS, AU, UN (WHO/UNICEF/UNESCO).' },
      { name: 'Safety & Values', description: 'Mediation, 3Rs, ITN nets, personal blades, integrity.' },
    ],
    characteristics: [
      'Use crisp short sentences linking cause → effect → Nigerian example.',
      'Pace time evenly across all required essay sections—never leave blanks!',
    ],
    advantages: [
      'Connecting concepts together turns cramming into effortless lasting civic wisdom.',
    ],
    disadvantages: [
      'Mixing up acronym duties costs easy objective marks every single BECE year.',
    ],
    table: {
      title: 'BECE Acronym Master Cheat-Sheet',
      headers: ['Acronym', 'Core Duty', 'One-Word Memory Hook'],
      rows: [
        ['NAFDAC', 'Safe food, water & medicines', 'Safety Labels'],
        ['SON', 'Quality manufactured goods', 'Standards'],
        ['NDLEA', 'Fights illegal drug abuse/trafficking', 'Narcotics'],
        ['NAPTIP', 'Fights human trafficking', 'Persons'],
        ['NESREA', 'Protects environment/e-waste', 'Environment'],
        ['ECOWAS', 'West African trade & peace (Abuja)', 'West Africa'],
      ],
    },
    diagram: {
      title: 'Full JSS Social Studies Journey',
      ascii:
        '   Term 1: Home, Land & Hygiene ─► Term 2: Culture, Tech & Saving ─► Term 3: Peace, Rights & World!',
      description: 'Every lesson builds outward from your own character to Nigeria and the global family.',
    },
    workedExamples: [
      {
        problem: 'BECE Style Question: Distinguish clearly between **NAFDAC**, **NDLEA**, and **NAPTIP** in one crisp sentence each.',
        steps: [
          '**NAFDAC** regulates and certifies the safety of packaged foods, water, cosmetics, and legal medicines.',
          '**NDLEA** combats illegal drug abuse and smuggling of banned hard narcotics.',
          '**NAPTIP** prevents human trafficking, rescues victims, and prosecutes traffickers.',
        ],
        answer: 'NAFDAC (safe food/meds) | NDLEA (illegal drugs) | NAPTIP (human trafficking).',
      },
    ],
    keyPoints: [
      'Lock down all key Nigerian acronyms: NAFDAC, SON, NDLEA, NAPTIP, NESREA, NYSC, ECOWAS.',
      'Watch tricky exam words: NOT, EXCEPT, FIRST, MOST, PRIMARY.',
      'Support every essay answer with numbered points and vivid real Nigerian examples.',
    ],
    topicSummary: 'Combining family values, Nigerian heritage, civic agencies, peacebuilding, and global awareness ensures BECE excellence.',
    practiceQuestions: [
      { question: 'Which agency specifically rescues victims of illegal child smuggling and **human trafficking**?', options: ['NAFDAC', 'SON', 'NAPTIP', 'NYSC'], answer: 'NAPTIP', explanation: 'Trafficking in Persons — remember the final "P"!' },
      { question: 'Which pair correctly matches each city to its famous Nigerian or African feature?', options: ['Enugu = Confluence', 'Lokoja = Niger/Benue Confluence  |  Abuja = ECOWAS HQ', 'Kano = Atlantic Port', 'Lagos = AU HQ'], answer: 'Lokoja = Niger/Benue Confluence  |  Abuja = ECOWAS HQ', explanation: 'Classic high-frequency BECE facts.' },
      { question: 'Which dry dusty Sahara wind brings chilly Harmattan mornings around November–February?', options: ['SW Monsoon', 'NE Harmattan trade wind', 'Sea breeze', 'Cyclone'], answer: 'NE Harmattan trade wind', explanation: 'SW Atlantic wind brings rainy season.' },
      { question: 'Which of these actions can **NEVER** transmit HIV?', options: ['Shared barber blade', 'Unsterilized needle', 'Hugging, mosquito bites, or sharing school desks', 'Unscreened blood'], answer: 'Hugging, mosquito bites, or sharing school desks', explanation: 'End stigma with accurate medical facts.' },
      { question: 'Which conflict-resolution approach uses a neutral trusted third person guiding both parties to agree calmly?', options: ['Jungle justice', 'Mediation', 'Tribalism', 'Cultism'], answer: 'Mediation', explanation: 'Fair peaceful third-party facilitation.' },
      { question: 'Which Nigerian body tests quality standards on electrical cables, bulbs, and vehicle tyres?', options: ['NDLEA', 'SON (Standards Organisation of Nigeria)', 'NAPTIP', 'INEC'], answer: 'SON (Standards Organisation of Nigeria)', explanation: 'Guards consumers from unsafe fake goods.' },
    ],
  },
];
