import type {ExtraSubjectTopic} from '../../types';

export const SECURITY_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-security-t3-s17',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'Third Term',
    order: 17,
    title: 'Cyber Security & School Safety',
    summary: 'Connecting smart digital privacy, phishing defence, and anti-cyberbullying with safe physical campus culture and emergency readiness.',
    readMinutes: 9,
    introduction:
      'Students today live inside **two overlapping worlds**: the physical school courtyard and the glowing digital screen! Staying truly safe means locking **both your backpack AND your online accounts** while treating classmates respectfully everywhere.',
    definitions: [
      { term: 'Digital Footprint', meaning: 'Permanent trail of photos, comments, searches, and posts left online—even “deleted” screenshots live on!' },
      { term: 'Phishing', meaning: 'Disguised fake messages/sites tricking users into handing over passwords, PINs, or account access.' },
      { term: 'Two-Factor Authentication (2FA)', meaning: 'Extra login lock pairing your password with a temporary verification code so hackers fail even with a leaked password.' },
      { term: 'School Safety Audit', meaning: 'Regular inspection checking school gates, locks, fire extinguishers, lab chemicals, toilets, and dark corners.' },
      { term: 'Fake News / Disinformation', meaning: 'Deliberately false viral rumours sparking panic, violence, or mob hatred on WhatsApp and social media.' },
      { term: 'Responsible Digital Citizen', meaning: 'User who verifies facts, respects privacy, protects passwords, and treats others kindly online.' },
    ],
    formulas: [
      { label: 'Double Shield for Modern Students', expression: 'Campus Safety (Gates + Peers + Drills)  +  Cyber Hygiene (2FA + Privacy + Fact-Check)  =  Total Safety', notes: 'Think for 10 seconds before clicking links, sending photos, or forwarding rumours!' },
    ],
    notes: [
      'Before forwarding ANY alarming voice note or panic text on WhatsApp, ask: **“Is this verified by an official trusted news source or authority?”** If not, **DELETE — DO NOT FORWARD!**',
    ],
    sections: [
      {
        heading: 'Smart Habits Protecting School & Online Privacy',
        paragraphs: [
          'Never post **live school schedules, home gate photos, ID card barcodes, or full private addresses** publicly. Lock school Wi-Fi and devices carefully, keep **privacy settings tight**, and never share classmates’ photos online without clear **permission**.',
        ],
      },
      {
        heading: 'Spotting Cyber Threats Inside School Communities',
        paragraphs: [
          'Watch out for fake **“free WAEC/BECE exam leak”** scam groups (illegal AND phishing traps!), impersonated principal accounts asking for airtime/transfers, and cruel anonymous gossip pages damaging mental health.',
        ],
      },
    ],
    typesList: [
      { name: 'Device Security', description: 'Screen locks, trusted app stores only, software updates, safe logout on shared PCs.' },
      { name: 'Account Protection', description: 'Long unique passwords + 2FA enabled on email, WhatsApp, and social profiles.' },
      { name: 'Physical Campus Safety', description: 'Secure gates, bright corridors, buddy restroom trips, unlocked fire exits.' },
      { name: 'Misinformation Shield', description: 'Checking official sources before sharing alarming panic rumours.' },
    ],
    characteristics: [
      'Combines technical safeguards with thoughtful human empathy.',
      'Leaves zero embarrassing permanent digital regrets.',
      'Protects school labs, sports halls, and computer rooms together.',
      'Encourages speaking up early when peers appear threatened online.',
    ],
    advantages: [
      'Prevents hacked accounts, identity theft, and campus panic.',
      'Builds respected digital reputations aiding future university & job applications.',
      'Creates calm focused classrooms both offline and online.',
    ],
    disadvantages: [
      'Posting angry impulsive insults ruins friendships and follows users for years.',
      'Shared unlogged cybercafé computers invite instant account hijacking.',
    ],
    table: {
      title: 'Online Risk vs Smart Safe Choice',
      headers: ['Risk Encountered', 'Smart Digital Defence'],
      rows: [
        ['Fake “WAEC Expo” payment link', 'Ignore & report — exam leaks are illegal scams'],
        ['Friend’s photo shared without consent', 'Refuse to forward; support victim; alert staff'],
        ['Using shared school lab computer', 'Always sign out fully & close browser tabs'],
        ['Scary viral panic voice note', 'Fact-check official source — never blindly forward'],
      ],
    },
    diagram: {
      title: 'Before You Post or Click — T.H.I.N.K.',
      ascii: ' T — Is it TRUE? (Verified?)\n H — Is it HELPFUL?\n I — Is it INSPIRING / Safe?\n N — Is it NECESSARY?\n K — Is it KIND?',
      description: 'Running every post, comment, and forward through T.H.I.N.K. stops cyberbullying, fake news, and regret.',
    },
    workedExamples: [
      {
        problem: 'A message arrives in a school chat promising “Free ₦10,000 student grant—click this link and enter your Gmail password + parent’s ATM card.” What exact actions should you take?',
        steps: [
          'Spot obvious **phishing + credential theft**—genuine grants NEVER ask for email passwords or ATM cards!',
          '**Do NOT click** the link or forward it to friends.',
          'Warn the group briefly (*“Looks like a scam—please don’t click!”*) and alert a **teacher/parent**.',
        ],
        answer: 'Do not click, enter nothing, warn friends calmly not to tap it, and report to a trusted adult/admin.',
      },
    ],
    keyPoints: [
      'Your digital footprint lasts—post only what honours your future self.',
      'Enable 2FA, sign out of shared lab computers, and verify rumours before sharing.',
      'Combine strong campus physical security with respectful online citizenship.',
    ],
    topicSummary: 'Protecting accounts, verifying rumours, respecting classmates’ privacy, and upholding campus drills keep students safe online and offline.',
    practiceQuestions: [
      { question: 'The permanent trail of posts, photos, and comments left online is your:', options: ['Firewall', 'Digital footprint', 'Bottleneck', 'Bail'], answer: 'Digital footprint', explanation: 'Screenshots and archives preserve online activity long after deletion.' },
      { question: 'Adding a one-time verification step after your password is called:', options: ['Phishing', 'Two-Factor Authentication (2FA)', 'Vandalism', 'Arson'], answer: 'Two-Factor Authentication (2FA)', explanation: '2FA stops intruders even when a password leaks.' },
      { question: 'What should you ALWAYS do before leaving a shared school computer lab?', options: ['Stay logged into WhatsApp Web', 'Sign out cleanly from every account', 'Share your password on the desk', 'Turn off monitor only'], answer: 'Sign out cleanly from every account', explanation: 'Signing out stops the next user accessing your private messages.' },
      { question: 'Viral false rumours meant to spark panic or hatred online are:', options: ['Fact-checks', 'Fake news / Disinformation', 'Security audits', 'Triage'], answer: 'Fake news / Disinformation', explanation: 'Unverified rumours trigger dangerous stampedes, fights, and fear.' },
      { question: 'Which online offer is almost certainly a phishing scam?', options: ['Teacher homework PDF', '“Enter Gmail password + ATM PIN for free grant”', 'Library opening hours', 'Weather forecast'], answer: '“Enter Gmail password + ATM PIN for free grant”', explanation: 'Legitimate scholarships never request private passwords or card PINs.' },
      { question: 'Posting a classmate’s embarrassing photo without permission violates:', options: ['Traffic rules', 'Privacy and respectful digital citizenship', 'Fire codes', 'Bookkeeping'], answer: 'Privacy and respectful digital citizenship', explanation: 'Mutual consent and dignity apply online just as much as in person.' },
    ],
  },
  {
    id: 'ng-security-t3-s18',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'Third Term',
    order: 18,
    title: 'Conflict Early Warning Signs',
    summary: 'Spotting escalating tension, hate speech, rumours, and small disputes early—and using dialogue, mediation, and calm de-escalation to keep peace.',
    readMinutes: 9,
    introduction:
      'Huge violent riots rarely explode from zero—they begin as **small unresolved insults, whispered rumours, tribal slurs, or ignored disputes!** Recognizing **early warning signs** lets wise citizens cool tempers **before** fists or weapons ever appear.',
    definitions: [
      { term: 'Conflict', meaning: 'Disagreement or clash of goals, opinions, or interests between individuals or groups (normal if handled peacefully!).' },
      { term: 'Early Warning Sign', meaning: 'Visible clue hinting that tension is heating up toward possible violence (rumours, hate speech, weapons, boycotts).' },
      { term: 'De-Escalation', meaning: 'Calm words, lowered voice, listening, and spacing that **cool anger down** safely instead of pouring petrol on flames.' },
      { term: 'Mediation', meaning: 'Neutral respected third party (elder, teacher, counsellor) guiding disputing sides toward a fair peaceful compromise.' },
      { term: 'Hate Speech', meaning: 'Words mocking, dehumanizing, or stirring violence against another ethnic, religious, or social group.' },
      { term: 'Peacebuilding', meaning: 'Long-term trust, fairness, inclusive sports, and honest dialogue that stop conflict recurring.' },
    ],
    formulas: [
      { label: 'Escalation vs Peace Ladder', expression: 'Rumour → Name-Calling → Threats → Violence   vs   Pause → Listen → Mediate → Compromise', notes: 'Stopping conflict at the **rumour/anger** step takes 5 minutes; rebuilding burned shops takes 10 years!' },
    ],
    notes: [
      'A timeless Nigerian proverb reminds us: **“Soft words break anger faster than hard stones.”** Never shout, push, or forward divisive ethnic jokes!',
    ],
    sections: [
      {
        heading: 'Six Early Warning Signs of Escalating Conflict',
        paragraphs: [
          '1) Sudden **false rumours** blaming one group. 2) Rising **hate speech or slurs**. 3) **Secret hostile gatherings** at odd hours. 4) **Hoarding sticks, bottles, or weapons**. 5) **Refusing to greet/trade** with neighbours. 6) **Inciting viral videos** urging revenge.',
        ],
      },
      {
        heading: 'How to Respond Safely When Tension Rises',
        paragraphs: [
          'Stay **calm and neutral**, **do NOT share inflammatory clips**, report early threats quietly to **community elders, school authorities, police, or peace committees**, and move safely away if crowds turn agitated.',
        ],
      },
    ],
    typesList: [
      { name: 'Interpersonal Conflict', description: 'Disagreements between classmates, siblings, or neighbours over fairness.' },
      { name: 'Communal / Ethnic Conflict', description: 'Disputes over land borders, grazing, or misunderstood rumours.' },
      { name: 'Dialogue & Negotiation', description: 'Two sides talking honestly to find a win-win fair solution.' },
      { name: 'Neutral Mediation', description: 'Trusted elder, principal, or judge listening evenly to both sides.' },
    ],
    characteristics: [
      'Peaceful disagreement can spark positive growth when handled respectfully.',
      'Violent escalation hurts innocent women, children, and schools worst.',
      'Checking facts halts rumour-driven retaliation immediately.',
      'Listening without interrupting cools angry adrenaline fast.',
    ],
    advantages: [
      'Prevents loss of lives, burned markets, and school closures.',
      'Builds deeper trust across diverse ethnic and religious neighbours.',
      'Saves communities massive rebuilding expenses.',
    ],
    disadvantages: [
      '“Taking sides blindly” on rumours turns tiny squabbles into wide brawls.',
      'Suppressing grievances unfairly only delays bigger explosions later.',
    ],
    table: {
      title: 'Escalating Responses vs De-Escalating Peace Responses',
      headers: ['Escalating (Makes Violence Worse)', 'De-Escalating (Builds Peace)'],
      rows: [
        ['Forwarding unverified tribal rumours', 'Verifying facts & refusing to share hate'],
        ['Shouting insults & shoving back', 'Lowering voice & pausing calmly'],
        ['Calling friends to “fight after school”', 'Inviting teacher / elder mediation'],
        ['Spreading mocking memes', 'Listening fairly to understand both sides'],
      ],
    },
    diagram: {
      title: 'Early Warning Cutoff Point',
      ascii: '[Small Dispute] -> [Rumours & Slurs] -> (X CUT HERE: Mediate!)\n                                               :\n                                        (If ignored)\n                                               v\n                                     [Violence & Destruction]',
      description: 'Wise leaders and alert students intervene politely during the rumour stage—long before violence erupts.',
    },
    workedExamples: [
      {
        problem: 'A viral message claims a rival street gang is attacking a nearby school, though no official police or school alert exists. Two boys want to gather sticks to “retaliate.” What should you do?',
        steps: [
          'Spot **early warning signs**: unverified rumour + revenge talk + weapon gathering.',
          '**Refuse to share the rumour** or join stick-gathering.',
          'Alert a **teacher, principal, or local police/community leader immediately** to verify facts calmly.',
        ],
        answer: 'Do not spread rumours or arm up; notify school leadership/police immediately to verify facts and defuse panic.',
      },
    ],
    keyPoints: [
      'Spot early warning signs: rumours, hate speech, threats, secret meetings, weapon gathering.',
      'Use calm voices, active listening, dialogue, and neutral mediation to de-escalate.',
      'Never forward divisive ethnic/religious panic posts online.',
    ],
    topicSummary: 'Recognizing early warning signs and choosing dialogue, fact-checking, and neutral mediation keep schools and communities peaceful.',
    practiceQuestions: [
      { question: 'Which is an early warning sign that conflict may turn violent?', options: ['Joint football match', 'Rising hate speech, rumours, and gathering sticks/weapons', 'Calm town hall', 'Shared market'], answer: 'Rising hate speech, rumours, and gathering sticks/weapons', explanation: 'Hostile slurs and weapon hoarding signal imminent escalation.' },
      { question: 'Cooling down anger using calm speech, listening, and spacing is:', options: ['Arson', 'De-escalation', 'Sabotage', 'Rioting'], answer: 'De-escalation', explanation: 'De-escalation reduces tension before violence begins.' },
      { question: 'A neutral respected person helping two disputing sides reach compromise performs:', options: ['Mediation', 'Bullying', 'Robbery', 'Phishing'], answer: 'Mediation', explanation: 'Mediators listen fairly without taking biased sides.' },
      { question: 'Words stirring hatred or violence against another ethnic or religious group are:', options: ['Peacebuilding', 'Hate speech', 'Dialogue', 'Civic pride'], answer: 'Hate speech', explanation: 'Hate speech fuels prejudice and real-world communal clashes.' },
      { question: 'What should you do upon seeing an alarming unverified video urging revenge?', options: ['Forward immediately to 50 groups', 'Refuse to share and alert trusted authorities', 'Grab a stick', 'Add angry comments'], answer: 'Refuse to share and alert trusted authorities', explanation: 'Breaking the rumour chain cools panic swiftly.' },
      { question: 'Is EVERY disagreement between people automatically harmful violence?', options: ['Yes always', 'No — peaceful conflict handled via dialogue builds understanding', 'Always illegal', 'Always requires prison'], answer: 'No — peaceful conflict handled via dialogue builds understanding', explanation: 'Respectful debate solves problems constructively without harm.' },
    ],
  },
  {
    id: 'ng-security-t3-s19',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'Third Term',
    order: 19,
    title: 'Cultism Prevention in Schools',
    summary: 'Understanding what secret cults are, their deceptive recruitment traps, tragic consequences, and practical ways students stay proudly cult-free.',
    readMinutes: 9,
    introduction:
      'Every year promising Nigerian teenagers lose their freedom, education, or even their lives because someone whispered: **“Join our secret brotherhood—we’ll protect you and pass your exams!”** That promise is a **deadly lie**. Knowing the truth protects your future forever.',
    definitions: [
      { term: 'Cultism', meaning: 'Membership in a **secret, oath-bound unlawful group** holding hidden nocturnal meetings, dangerous initiations, and rival gang violence.' },
      { term: 'Secret Oath', meaning: 'Coerced vow forcing recruits to hide illegal acts, obey reckless leaders blindly, and never leave freely.' },
      { term: 'Initiation', meaning: 'Cruel violent ritual often involving beatings, dangerous substances, or harm used to trap new members in fear.' },
      { term: 'Rival Clash', meaning: 'Bloody revenge fights between competing secret groups injuring students and shutting down schools.' },
      { term: 'Cult Eradication', meaning: 'Joint effort by schools, parents, counsellors, and law enforcement keeping campuses 100% cult-free.' },
      { term: 'Self-Discipline', meaning: 'Courage to choose honest academic study and wholesome friendships over fake shortcuts.' },
    ],
    formulas: [
      { label: 'Why Cult Promises Always Fail', expression: 'Fake “Protection” + Easy Exam Promises  →  Actually Brings Expulsion, Prison & Violence', notes: 'Genuine protection comes from **honest parents, good character, schools, and the law**!' },
    ],
    notes: [
      'A classic **cult trap**: accepting free gifts, drinks, late-night rides, or “exam help” from mysterious older cliques often leads straight to intimidation—**politely decline and keep distance!**',
    ],
    sections: [
      {
        heading: 'Consequences of Joining a Secret Cult',
        paragraphs: [
          'Members suffer **severe injuries or death during violent initiation and rival clashes**, **immediate school expulsion**, **long prison terms**, **drug addiction**, **ruined family reputation**, and **permanent fear**—living every day looking over one’s shoulder.',
        ],
      },
      {
        heading: 'How Smart Students Protect Their Future',
        paragraphs: [
          'Join **positive school clubs** (debate, JETS science, sports, drama, eco-club, music), keep **trusted friends**, avoid **late-night secluded hangouts**, decline unexplained gifts, and **report intimidation discreetly** to school counsellors or parents **early**!',
        ],
      },
    ],
    typesList: [
      { name: 'Deceptive Lures', description: 'Promises of fake wealth, easy exam passes, status, “untouchable” power, or romance.' },
      { name: 'Warning Signs', description: 'Strange coded greetings, late-night bush meetings, sudden aggressive secrecy, weird scars.' },
      { name: 'Legal Penalty', description: 'Strict anti-cultism laws in Nigeria outlaw campus & street cults with heavy jail sentences.' },
      { name: 'Healthy Alternatives', description: 'Sports teams, tech clubs, music bands, Scout/Red Cross, faith & volunteer groups.' },
    ],
    characteristics: [
      'Operates in secrecy—healthy clubs welcome parents and teachers openly!',
      'Recruits vulnerable lonely students seeking belonging or quick status.',
      'Traps members with fear and intimidation so quitting feels hard.',
      'Zero real academic or financial benefit—only destruction.',
    ],
    advantages: [
      'Staying cult-free keeps graduation, family joy, and career dreams wide open.',
      'Early confidential reporting saves classmates from brutal traps.',
      'Vibrant positive school clubs build real brotherhood and leadership.',
    ],
    disadvantages: [
      'Violent cult clashes traumatize whole campuses and halt exams for months.',
      'Silent bystanders afraid to speak let intimidation spread across junior classes.',
    ],
    table: {
      title: 'Healthy School Club vs Secret Cult',
      headers: ['Feature', 'Positive School Club', 'Secret Cult'],
      rows: [
        ['Meetings', 'Open daylight on timetable', 'Hidden secret late-night spots'],
        ['Parents / Teachers', 'Proudly welcomed & aware', 'Strictly hidden from adults'],
        ['Joining Ritual', 'Simple friendly sign-up', 'Violent oaths, fear & coercion'],
        ['Result', 'Skills, friendships & awards', 'Injuries, expulsion, prison or death'],
      ],
    },
    diagram: {
      title: 'Smart Exit From Cult Pressure',
      ascii: '[Peer pressures: “Join us for power & free passes!”]\n                        |\n       [1. Firmly Decline — Avoid isolated spots!]\n       [2. Stay with Positive Club / Friends]\n       [3. Tell Parent / Principal Quietly Immediately]',
      description: 'Never negotiate secretly with recruiters—bring pressure out into open trusted adult daylight immediately.',
    },
    workedExamples: [
      {
        problem: 'A senior student threatens a JSS 3 boy: “Meet us behind the old bush fence at 9 PM to become untouchable—tell nobody!” What MUST the boy do?',
        steps: [
          'Spot blatant **cult recruitment** (secrecy + late-night isolated spot + fake power promise).',
          '**Do NOT go** anywhere near that meeting spot.',
          'Inform **parents and the school principal/counsellor immediately** so authorities protect him safely.',
        ],
        answer: 'Do not attend, stay strictly in safe supervised areas, and report the threat straight to parents and school leadership.',
      },
    ],
    keyPoints: [
      'Cultism is an unlawful secret oath-bound group driving violence, expulsion, and prison.',
      'Healthy clubs meet openly and welcome parents/teachers; cults hide in fear.',
      'Report any recruitment threat immediately to parents, counsellors, or police.',
    ],
    topicSummary: 'Exposing cult recruitment lies, joining open positive clubs, and reporting threats early keep students proud, safe, and free.',
    practiceQuestions: [
      { question: 'What BEST distinguishes a healthy school club from a secret cult?', options: ['Matching shirts', 'Open daylight meetings welcoming teachers/parents', 'Singing songs', 'Having captains'], answer: 'Open daylight meetings welcoming teachers/parents', explanation: 'Transparency and openness prove wholesome clubs; secrecy hides danger.' },
      { question: 'Which promise is a classic cult recruitment LIE?', options: ['“Study together in the library”', '“Join secretly for untouchable power and easy exam passes”', '“Try out for football”', '“Join debate club”'], answer: '“Join secretly for untouchable power and easy exam passes”', explanation: 'Cults actually bring fear, expulsion, clashes, and ruined lives.' },
      { question: 'What is the consequence of engaging in violent campus cultism under Nigerian law?', options: ['Scholarship reward', 'Expulsion, criminal record, and heavy imprisonment', 'Prefect badge', 'Tax exemption'], answer: 'Expulsion, criminal record, and heavy imprisonment', explanation: 'Anti-cultism laws carry strict criminal penalties.' },
      { question: 'What should you do if pressured to attend a secret night initiation?', options: ['Go silently just to watch', 'Refuse completely and alert parents/school authorities immediately', 'Keep it secret forever', 'Bring younger friends'], answer: 'Refuse completely and alert parents/school authorities immediately', explanation: 'Immediate adult intervention breaks intimidation swiftly.' },
      { question: 'Why should students avoid accepting unexplained expensive gifts from strange cliques?', options: ['Gifts break', 'Often used as leverage/debt to trap recruits', 'Too heavy', 'Ruin pockets'], answer: 'Often used as leverage/debt to trap recruits', explanation: 'Strings-attached favours pressure victims into compliance.' },
      { question: 'Which activity builds REAL positive belonging, confidence, and leadership?', options: ['Secret oaths', 'Sports, science, drama, and volunteer clubs', 'Late-night bush loitering', 'Rival fights'], answer: 'Sports, science, drama, and volunteer clubs', explanation: 'Open constructive clubs reward genuine talent and lifelong friendship.' },
    ],
  },
  {
    id: 'ng-security-t3-s20',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'Third Term',
    order: 20,
    title: 'Drug Abuse & Crime Connections',
    summary: 'Understanding how illegal substance addiction fuels theft, violence, cult clashes, and road crashes—plus NDLEA enforcement and rehabilitation hope.',
    readMinutes: 9,
    introduction:
      'Drugs promise fake “confidence” or “escape,” yet across courts and hospitals, **substance abuse links directly to armed robbery, reckless crashes, cult clashes, and shattered families!** Understanding this chain protects every dream you hold.',
    definitions: [
      { term: 'Illicit Drug', meaning: 'Any addictive or mind-altering chemical banned by law (e.g., cannabis, cocaine, heroin, methamphetamine/mkpurummiri).' },
      { term: 'Drug Trafficking', meaning: 'Illegal manufacturing, smuggling, selling, or distributing banned drugs—a serious federal felony.' },
      { term: 'Gateway Link', meaning: 'How early casual misuse (shisha, alcohol, unprescribed pills) lowers judgment and leads into harder addictions.' },
      { term: 'Drug-Driven Crime', meaning: 'Offences committed **under intoxication** (assault, crashes) OR **to fund addiction** (stealing family cash, robbery).' },
      { term: 'NDLEA', meaning: '**National Drug Law Enforcement Agency**—combats drug smuggling, raids pushers, and runs public awareness.' },
      { term: 'Rehabilitation', meaning: 'Medical treatment, counselling, and family support helping addicted individuals **recover cleanly**.' },
    ],
    formulas: [
      { label: 'Vicious Cycle of Addiction & Crime', expression: 'Peer Offer  →  Addiction Craving  →  Money Runs Out  →  Stealing / Violence  →  Arrest / Health Ruin', notes: 'Stopping at the **very FIRST offer** breaks the entire trap effortlessly!' },
    ],
    notes: [
      'A compassionate truth: **Addiction is a treatable health crisis**, NOT hopeless shame—if a loved one struggles, connect them calmly with **doctors, counsellors, or accredited rehab clinics** rather than giving up!',
    ],
    sections: [
      {
        heading: 'Three Direct Ways Drug Abuse Fuels Crime',
        paragraphs: [
          '1) **Impaired judgment & aggression**: intoxicated minds attack friends or drive wildly killing innocent pedestrians. 2) **Funding cravings**: broke addicts sell phones, raid parents’ savings, or join robbery crews. 3) **Syndicate violence**: rival drug pushers fight brutally for street territory.',
        ],
      },
      {
        heading: 'How Youths Stay Clean and Strong',
        paragraphs: [
          'Choose active **drug-free friendships**, never leave **open drinks unattended** at parties (drink spiking!), say **NO confidently**, build proud **skills & sports**, and report drug pushers near school gates discreetly to **parents/school/NDLEA**.',
        ],
      },
    ],
    typesList: [
      { name: 'Opioid / Pill Misuse', description: 'Unprescribed tramadol or codeine causing drowsiness, seizures, and dependency.' },
      { name: 'Stimulants', description: 'Methamphetamine (“mkpurummiri”), cocaine triggering paranoia and sudden rage.' },
      { name: 'Depressants / Alcohol', description: 'Impair coordination, driving reflexes, and impulse control.' },
      { name: 'Trafficking Traps', description: 'Never carry a stranger’s sealed parcel at airports/motor parks — could hold hidden drugs!' },
    ],
    characteristics: [
      'Harms innocent bystanders via reckless crashes and street violence.',
      'Carries severe prison penalties—including abroad for smuggling!',
      'Erodes focus, exam performance, and family trust quickly.',
      'Early medical rehab and counselling restore healthy lives.',
    ],
    advantages: [
      'Drug-free living maximizes sharp memory, fitness, and employer trust.',
      'Refusing strangers’ parcels shields travellers from lifelong prison.',
      'Community reporting clears pushers away from school gates.',
    ],
    disadvantages: [
      'One foolish night intoxicated can cause irreversible injury or murder charges.',
      'Fear of stigma keeps suffering teens from asking parents for early rehab.',
    ],
    table: {
      title: 'Drug Abuse Risk vs Resulting Crime / Harm',
      headers: ['Drug Effect', 'Typical Crime / Tragedy Linked'],
      rows: [
        ['Intense addiction craving & zero cash', 'Home theft, phone snatching, armed robbery'],
        ['Paranoia & rage (stimulants)', 'Assault, domestic abuse, cult violence'],
        ['Slowed reflexes (alcohol/sedatives)', 'Fatal drunk-driving highway crashes'],
        ['Accepting sealed stranger parcels', 'Drug-trafficking arrest & long prison'],
      ],
    },
    diagram: {
      title: 'Drug-to-Crime Trap vs Smart Shield',
      ascii: '[Pusher / Peer Offer] ---> (FIRM “NO”!) ---> [Healthy Free Future]\n          |\n     (Give in)\n          v\n[Addiction -> Cash Loss -> Theft/Violence -> Prison / Clinic]',
      description: 'Saying no cleanly the very first time protects years of freedom, health, and family pride.',
    },
    workedExamples: [
      {
        problem: 'At an interstate motor park, a friendly stranger asks a student to help carry a taped gift carton inside their bus bag “for just ₦5,000.” What MUST the student do?',
        steps: [
          'Never accept unknown sealed parcels—criminals frequently slip **banned drugs** onto innocent “mules.”',
          'Decline politely and **firmly immediately** (*“Sorry, I never carry items I didn’t pack myself”*).',
          'Move away toward **bus officials or police** if pressured.',
        ],
        answer: 'Refuse firmly — never carry unknown sealed parcels for strangers, regardless of payment offered.',
      },
    ],
    keyPoints: [
      'Drug abuse fuels crime through lost self-control, funding addiction, and trafficking gangs.',
      'Never leave drinks unattended or carry strangers’ sealed parcels during travel.',
      'NDLEA enforces anti-drug laws; rehabilitation clinics help victims recover safely.',
    ],
    topicSummary: 'Rejecting illicit drugs and stranger parcels breaks the drug-to-crime cycle and protects freedom, families, and communities.',
    practiceQuestions: [
      { question: 'Which Nigerian agency leads the fight against illegal drug trafficking and abuse?', options: ['NDLEA', 'FRSC', 'SON', 'NEMA'], answer: 'NDLEA', explanation: 'NDLEA enforces drug laws, raids cartels, and runs prevention campaigns.' },
      { question: 'How does severe drug addiction directly fuel theft and robbery?', options: ['Raises bank interest', 'Addicts steal cash/phones to buy expensive daily doses', 'Builds gyms', 'Cuts prices'], answer: 'Addicts steal cash/phones to buy expensive daily doses', explanation: 'Desperate cravings drive addicts into illegal funding crimes.' },
      { question: 'A stranger at a bus park offers ₦10,000 to carry a taped mystery box. You should:', options: ['Accept cheerfully', 'Firmly refuse — could hold hidden illicit drugs', 'Open it alone outside', 'Give it to a child'], answer: 'Firmly refuse — could hold hidden illicit drugs', explanation: 'Unwitting couriers face catastrophic prison penalties.' },
      { question: 'Medical treatment and counselling helping addicts recover cleanly is:', options: ['Trafficking', 'Rehabilitation', 'Arson', 'Recidivism'], answer: 'Rehabilitation', explanation: 'Rehab restores physical stability and healthy coping skills.' },
      { question: 'Why should you NEVER leave an open drink unattended at a crowded party?', options: ['Loses fizz only', 'Risk of secret drug spiking', 'Turns blue', 'Freezes'], answer: 'Risk of secret drug spiking', explanation: 'Spiked drinks knock victims unconscious exposing them to assault or theft.' },
      { question: 'Which crime surges sharply when intoxicated drivers take the wheel?', options: ['Cyber phishing', 'Fatal road traffic crashes', 'Forgery', 'Arson'], answer: 'Fatal road traffic crashes', explanation: 'Alcohol and drugs wreck reaction time and visual judgment.' },
    ],
  },
  {
    id: 'ng-security-t3-s21',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'Third Term',
    order: 21,
    title: 'Community Neighbourhood Watch',
    summary: 'Understanding how lawful citizen vigilantes, street associations, and landlords partner transparently with police to keep local streets watchfully safe.',
    readMinutes: 8,
    introduction:
      'Police officers cannot stand on every single corner of Nigeria simultaneously—that is why alert **neighbours looking out for one another** form the heartbeat of safe estates, villages, and market streets!',
    definitions: [
      { term: 'Neighbourhood Watch', meaning: 'Organized lawful community network of residents observing suspicious movements and **sharing timely tips with police**.' },
      { term: 'Community Policing', meaning: 'Collaborative model uniting uniformed officers, traditional rulers, youths, and landlords to solve local safety risks.' },
      { term: 'Eyes and Ears Rule', meaning: 'Residents **observe and alert** official law enforcement—they do NOT replace courts, torture suspects, or carry illegal guns!' },
      { term: 'Whistle / Estate Alert', meaning: 'Fast agreed signal (whistle, street WhatsApp alert) waking neighbours cleanly if intruders strike.' },
      { term: 'Street Association / CDA', meaning: '**Community Development Association** organizing street lighting, gates, clean drains, and night guards.' },
      { term: 'Vigilantism (Illegal)', meaning: 'Unlawful violent self-help (mob beatings, illegal torture) bypassing police and courts—STRICTLY prohibited!' },
    ],
    formulas: [
      { label: 'Lawful Watch Formula', expression: 'Alert Neighbours (Eyes & Ears)  +  Bright Lights & Clear Gates  +  Swift Police Call  =  Safe Street', notes: 'Always coordinate smoothly with the nearest **DPO / Police Station**!' },
    ],
    notes: [
      'A classic distinction: **Lawful Neighbourhood Watch** = **report & deter peacefully**; **Illegal Mob Violence** = **beating/burning suspects** (a serious crime!).',
    ],
    sections: [
      {
        heading: 'How Neighbourhoods Make Streets Unfriendly to Crime',
        paragraphs: [
          'Know your next-door neighbours by name, trim overgrown bushes, keep **solar streetlamps glowing**, register hired **estate guards properly** through NSCDC-licensed firms, agree on calm **gate closing hours**, and maintain a neat **emergency contact list**.',
        ],
      },
      {
        heading: 'How Students Can Help Safely',
        paragraphs: [
          'Students do NOT patrol dark alleys at night! Instead, help by **greeting neighbours warmly**, **shutting compound gates behind you**, **never leaving bicycles unlocked outside**, and **alerting parents immediately** to unusual strangers loitering near empty homes.',
        ],
      },
    ],
    typesList: [
      { name: 'Street Watch WhatsApp', description: 'Calm verified alert group—zero fake panic gossip or insults.' },
      { name: 'Licensed Estate Guards', description: 'Trained uniformed guards vetted and registered under NSCDC rules.' },
      { name: 'Environmental Design', description: 'Solar lamps, trimmed hedges, numbered houses helping responders locate fast.' },
      { name: 'Youth & Elder Dialogue', description: 'Monthly CDA meetings uniting generations around clean safe streets.' },
    ],
    characteristics: [
      'Strictly lawful, unarmed or properly regulated, and accountable to police.',
      'Welcomes every ethnic and religious resident equally.',
      'Shares rapid verified descriptions—not wild accusations.',
      'Combines theft deterrence with fire, flood, and medical neighbourly aid.',
    ],
    advantages: [
      'Deters burglars who hate alert attentive communities.',
      'Builds warm friendships where lonely elders feel cared for.',
      'Helps ambulances and fire trucks find exact house numbers quickly.',
    ],
    disadvantages: [
      'Unchecked gossip in street groups unfairly frames innocent passers-by.',
      'Rogue violent watch groups easily abuse power without police oversight.',
    ],
    table: {
      title: 'Lawful Neighbourhood Watch vs Illegal Vigilantism',
      headers: ['Feature', 'Lawful Neighbourhood Watch', 'Illegal Mob Vigilantism'],
      rows: [
        ['Main Role', 'Observe, deter & call police', 'Take law into own hands violently'],
        ['Suspects Caught', 'Hand peacefully to NPF / NSCDC', 'Beating, burning, jungle justice'],
        ['Oversight', 'Coordinates with DPO & community leaders', 'Unaccountable angry crowd'],
        ['Legality', 'Lawful & praised', 'Serious criminal offence'],
      ],
    },
    diagram: {
      title: 'Triangle of Safe Neighbourhoods',
      ascii: '             [RESIDENTS / CDA]\n               /           \\\n   (Observe & /             \\ (Lights, Gates\n    Report)  /               \\  & Care)\n            v                 v\n      [POLICE / NSCDC] <--> [TRADITIONAL / ELDERS]',
      description: 'United residents, respected elders, and responsive lawful police weave a strong safety net.',
    },
    workedExamples: [
      {
        problem: 'A new family moves into the street while neighbours notice an unfamiliar man peering repeatedly into locked gates during school hours. What should the Neighbourhood Watch do?',
        steps: [
          'Do **NOT** beat or chase him—he could be an innocent lost visitor or delivery rider!',
          'Two calm adults greet politely asking if he needs help, note details discreetly, and **notify the estate guard/police patrol** if behaviour remains suspicious.',
        ],
        answer: 'Stay calm and lawful, verify politely if safe, note facts discreetly, and alert estate security/police rather than attacking.',
      },
    ],
    keyPoints: [
      'Neighbourhood Watch serves as lawful “eyes and ears” partnering closely with police.',
      'Never beat suspects or spread unverified rumours in community groups.',
      'Simple lights, house numbers, trimmed hedges, and knowing neighbours deter crime.',
    ],
    topicSummary: 'Transparent citizen watches, bright streets, licensed guards, and close police partnership build warm, secure communities.',
    practiceQuestions: [
      { question: 'What is the proper role of a lawful Neighbourhood Watch?', options: ['Replace courts and execute suspects', 'Serve as alert “eyes and ears” reporting promptly to police', 'Demand bribes at gates', 'Ban new residents'], answer: 'Serve as alert “eyes and ears” reporting promptly to police', explanation: 'Residents observe and alert; police arrest and courts judge.' },
      { question: 'Beating a suspected thief instead of handing them to police is:', options: ['Community policing', 'Illegal jungle justice', 'Mediation', 'Triage'], answer: 'Illegal jungle justice', explanation: 'Mob violence breaks criminal law and risks killing innocent people.' },
      { question: 'Why are clearly painted house numbers helpful for neighbourhood safety?', options: ['Look shiny only', 'Help police, fire trucks, and ambulances find emergencies fast', 'Lower taxes', 'Stop rain'], answer: 'Help police, fire trucks, and ambulances find emergencies fast', explanation: 'Responders lose precious minutes searching unmarked dark streets.' },
      { question: 'Which agency properly licenses private estate security guard firms?', options: ['NSCDC', 'FRSC', 'SON', 'NAFDAC'], answer: 'NSCDC', explanation: 'NSCDC vets and supervises registered private guard companies.' },
      { question: 'How can JSS students contribute safely to neighbourhood security?', options: ['Patrol dark bush roads at 2 AM', 'Close gates, lock bikes, and alert parents to unusual risks', 'Fight strangers', 'Share gossip online'], answer: 'Close gates, lock bikes, and alert parents to unusual risks', explanation: 'Everyday vigilance keeps families safe without exposing teens to danger.' },
      { question: 'Street WhatsApp security groups work BEST when members share:', options: ['Angry tribal insults', 'Verified calm factual alerts only', 'Unchecked fake rumours', 'Night memes'], answer: 'Verified calm factual alerts only', explanation: 'Accurate concise alerts guide swift action without sparking panic.' },
    ],
  },
  {
    id: 'ng-security-t3-s22',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'Third Term',
    order: 22,
    title: 'Human Rights During Arrests',
    summary: 'Knowing fundamental Nigerian constitutional protections—presumption of innocence, dignity, right to remain silent, legal counsel, and fair trial—even during arrest.',
    readMinutes: 9,
    introduction:
      'Law protects **everyone**—not just victims, but even citizens stopped or questioned by officers! Under **Chapter IV of Nigeria’s 1999 Constitution**, **arrest does NOT cancel your basic human dignity or right to a fair trial**.',
    definitions: [
      { term: 'Human Rights', meaning: 'Basic inherent freedoms belonging to every human being by birth, protected by the Constitution and courts.' },
      { term: 'Presumption of Innocence', meaning: 'Every accused person is legally **INNOCENT until proven guilty** by a competent independent court!' },
      { term: 'Right to Legal Counsel', meaning: 'Right to contact and consult a **lawyer of your choice** (or public defender) before making major statements.' },
      { term: 'Right to Dignity', meaning: 'Freedom from **torture, beatings, cruel humiliation, or forced confessions** in custody.' },
      { term: 'Right to Know the Offence', meaning: 'Arresting officers must **inform the person promptly** in plain language of the exact reason for arrest.' },
      { term: 'Free Police Bail', meaning: 'Lawful temporary release while awaiting trial—officially **FREE of charge** under Nigeria’s Police Act.' },
    ],
    formulas: [
      { label: 'Core Constitutional Safeguards (Chapter IV)', expression: 'Know Reason  +  Contact Family / Lawyer  +  Zero Torture  +  Innocent Until Proven Guilty', notes: 'Polite calm cooperation protects your safety **while** asserting legal rights firmly!' },
    ],
    notes: [
      'Even if a citizen believes an arrest is unfair, **NEVER fight, slap, or snatch an officer’s weapon**—stay calm, note officer name/badge/station, alert family/lawyer immediately, and challenge it lawfully through **courts, PCRRU, or NHRC**!',
    ],
    sections: [
      {
        heading: 'Core Rights Protected During Arrest & Detention',
        paragraphs: [
          'Suspects must be **informed promptly of the reason for arrest**, allowed to **remain silent until a lawyer arrives**, **never tortured** to force confessions, **brought promptly before a court** (generally within 24–48 hours depending on court proximity), and treated with **respectful human dignity**.',
        ],
      },
      {
        heading: 'Special Protections for Children & Students',
        paragraphs: [
          'Under the **Child’s Rights Act**, minors must **NOT** be handcuffed unnecessarily or locked inside adult criminal cells—parents/guardians and juvenile welfare officers must be contacted immediately!',
        ],
      },
    ],
    typesList: [
      { name: 'Right to Life & Dignity', description: 'Zero extrajudicial killing, flogging, humiliation, or forced confession.' },
      { name: 'Right to Personal Liberty', description: 'No arbitrary illegal detention beyond constitutional time limits without court order.' },
      { name: 'Right to Fair Hearing', description: 'Open impartial trial, chance to defend oneself, presumption of innocence.' },
      { name: 'Redress Channels', description: 'Courts, National Human Rights Commission (NHRC), Public Complaints, PCRRU.' },
    ],
    characteristics: [
      'Applies equally to every citizen—rich, poor, young, or old.',
      'Balances strong crime control with humane rule of law.',
      'Torture-extracted confessions are invalid inside fair Nigerian courts.',
      'Polite respectful tone reduces roadside friction dramatically.',
    ],
    advantages: [
      'Protects innocent citizens from wrongful framing or brutality.',
      'Builds genuine public trust in professional policing.',
      'Upholds Nigeria’s international human-rights commitments.',
    ],
    disadvantages: [
      'Ignorance of rights lets abuses go unreported silently.',
      'Resisting arrest physically escalates harmless stops dangerously.',
    ],
    table: {
      title: 'Constitutional Rights vs Duties During a Police Stop',
      headers: ['Your Legal Right', 'Your Civic Duty'],
      rows: [
        ['Know why you are being stopped/arrested', 'Stay calm, polite & avoid insulting officers'],
        ['Contact family & a lawyer promptly', 'Do NOT fight or flee recklessly'],
        ['Zero torture or degrading beating', 'Carry school/valid ID when travelling'],
        ['Presumed innocent until court verdict', 'Tell truthful facts; never bribe officers'],
      ],
    },
    diagram: {
      title: 'Lawful Pathway After an Arrest',
      ascii: '[Polite Arrest + Reason Stated]\n             |\n   [Contact Family & Lawyer — Zero Torture]\n             |\n   [Bail (FREE) OR Court Within 24–48 hrs]\n             |\n   [Independent Court Decides Fairly!]',
      description: 'Every link keeps state power checked by transparency, family notice, legal defence, and courts.',
    },
    workedExamples: [
      {
        problem: 'A citizen is wrongfully stopped and threatened for a bribe instead of being taken to a station. What safe, lawful action should they take?',
        steps: [
          'Stay **calm and polite**—never argue violently or assault an officer.',
          'Quietly note **time, location, patrol van number, and officer name/badge** if visible.',
          'Alert family/lawyer immediately and report misconduct through **Police Complaint Response Unit (CRU)**, **NHRC**, or court.',
        ],
        answer: 'Remain calm, refuse violence, note officer/vehicle details discreetly, and report via official CRU/NHRC channels.',
      },
    ],
    keyPoints: [
      'Every accused person is presumed **innocent until proven guilty by a court**.',
      'Citizens have rights to know the reason for arrest, remain silent, contact a lawyer, and zero torture.',
      'Stay calm and polite—challenge unfairness through courts and NHRC, never violence.',
    ],
    topicSummary: 'Chapter IV human rights protect dignity, legal counsel, bail, and fair trials for every citizen while citizens uphold calm lawful cooperation.',
    practiceQuestions: [
      { question: 'Under the Nigerian Constitution, an accused person is considered:', options: ['Guilty immediately upon arrest', 'Innocent until proven guilty by a court', 'Beyond all law', 'Denied a lawyer'], answer: 'Innocent until proven guilty by a court', explanation: 'Presumption of innocence underpins fair justice worldwide.' },
      { question: 'Which body investigates human-rights abuses in Nigeria?', options: ['NHRC (National Human Rights Commission)', 'FRSC', 'SON', 'NAICOM'], answer: 'NHRC (National Human Rights Commission)', explanation: 'NHRC protects and investigates violations of fundamental rights.' },
      { question: 'Forcing a suspect to confess through beating or torture is:', options: ['Standard legal method', 'Strictly illegal and violates human dignity', 'Required by bail', 'Good training'], answer: 'Strictly illegal and violates human dignity', explanation: 'Chapter IV prohibits torture and inhuman or degrading treatment.' },
      { question: 'What should a stopped citizen do if they feel treated unfairly?', options: ['Fight the officer violently', 'Stay calm, note details, and seek legal/NHRC redress', 'Offer a bribe', 'Run into highway traffic'], answer: 'Stay calm, note details, and seek legal/NHRC redress', explanation: 'Calm legal reporting keeps citizens safe and upholds the rule of law.' },
      { question: 'Minors/children arrested for an offence must NEVER be:', options: ['Reunited with parents', 'Detained carelessly inside adult criminal cells', 'Offered legal help', 'Treated respectfully'], answer: 'Detained carelessly inside adult criminal cells', explanation: 'Child protection laws mandate separate humane welfare handling.' },
      { question: 'Whom may an arrested citizen lawfully contact right after arrest?', options: ['Nobody for 1 year', 'A lawyer and family member/guardian', 'Only strangers', 'Social media followers'], answer: 'A lawyer and family member/guardian', explanation: 'Access to counsel and family notice safeguards personal liberty.' },
    ],
  },
  {
    id: 'ng-security-t3-s23',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'Third Term',
    order: 23,
    title: 'Protecting Public Infrastructure',
    summary: 'Understanding why roads, transformers, pipelines, water mains, schools, and telecom masts belong to ALL Nigerians—and how stopping vandalism saves lives.',
    readMinutes: 8,
    introduction:
      'When vandals steal one copper wire from a street **transformer** or smash a **traffic light**, it does NOT punish “the government”—it plunges **your family, hospital ICU, water pump, and school exam hall into darkness!**',
    definitions: [
      { term: 'Public Infrastructure', meaning: 'Shared national assets funded by taxpayers for everyone’s benefit: **roads, bridges, power grids, water pipes, schools, rail, telecom masts**.' },
      { term: 'Vandalism', meaning: 'Deliberately destroying, defacing, stripping, or stealing public or private property.' },
      { term: 'Economic Sabotage', meaning: 'Large-scale destruction of pipelines, power towers, or railways crippling national electricity, fuel, and jobs.' },
      { term: 'Manhole Cover Theft', meaning: 'Stealing iron drain covers—turning dark roads into **deadly leg-breaking and car-crashing traps!**' },
      { term: 'Civic Ownership', meaning: 'Mindset treating public desks, clinics, and streetlights **with the same care as your own home!**' },
      { term: 'NSCDC Mandate', meaning: 'Primary federal agency tasked with protecting critical public infrastructure and arresting vandals.' },
    ],
    formulas: [
      { label: 'True Cost of Vandalism', expression: 'One Stolen Cable (₦20k scrap)  →  Town Blackout + Hospital Risk + ₦5M Repair Bill', notes: 'Everyone pays twice through ruined services AND wasted public taxes!' },
    ],
    notes: [
      'Even “small” school vandalism—carving desks, ripping library pages, snapping taps—forces tuition/tax money toward **repairs instead of new science labs and computers!**',
    ],
    sections: [
      {
        heading: 'Deadly Hazards Caused by Vandalism',
        paragraphs: [
          'Tampering with **oil/gas pipelines** triggers blazing infernos burning entire villages. Stripping **bridge railings** plunges night buses into rivers. Cutting **rail tracks** derails trains carrying innocent passengers. Leaving **broken taps** wastes scarce clean water.',
        ],
      },
      {
        heading: 'Everyday Ways Students Protect Shared Assets',
        paragraphs: [
          'Turn off dripping school taps, switch off empty classroom fans/lights, keep **library books clean and intact**, never climb **electric poles or telecom masts**, report exposed live wires immediately (**don’t touch!**), and speak up calmly when peers scratch desks or break locks.',
        ],
      },
    ],
    typesList: [
      { name: 'Power & Energy Assets', description: 'Transformers, pylons, cables, solar streetlights, fuel pipelines.' },
      { name: 'Transport Networks', description: 'Roads, bridges, zebra signs, traffic lights, railways, airport fences.' },
      { name: 'Water & Sanitation', description: 'Public boreholes, water mains, fire hydrants, covered street drains.' },
      { name: 'Education & Health', description: 'Classrooms, labs, clinic beds, ambulances, public telecom fibre.' },
    ],
    characteristics: [
      'Paid for by **collective public taxes**—belongs to ALL citizens equally.',
      'Rebuilding damaged infrastructure drains funds meant for progress.',
      'Scrap buyers purchasing stolen manhole covers fuel vandalism directly!',
      'Healthy pride preserves facilities for younger siblings coming next.',
    ],
    advantages: [
      'Reliable electricity, water, transport, and schools lift living standards.',
      'Safe covered drains and lit bridges cut nighttime crashes sharply.',
      'Attracts factories, tech hubs, and jobs to peaceful towns.',
    ],
    disadvantages: [
      'Vandals and illegal scrap buyers profit tiny pennies while causing billions in harm.',
      'Exposed broken power cables electrocute innocent children walking in rain.',
    ],
    table: {
      title: 'Common Infrastructure Damage & Direct Community Harm',
      headers: ['Asset Vandalized', 'Immediate Harm to Ordinary Families'],
      rows: [
        ['Transformer / power cable', 'Blackouts, spoilt food, dark streets, hospital risk'],
        ['Manhole / drain cover', 'Pedestrians fall injured; broken car axles'],
        ['Fuel / water pipeline', 'Fatal explosions, dry taps, polluted rivers'],
        ['School desks & library', 'Crowded broken learning rooms; wasted fees'],
        ['Traffic light / road sign', 'Severe junction crashes & deadly congestion'],
      ],
    },
    diagram: {
      title: 'Who Really Pays for Vandalism?',
      ascii: '[Vandal steals ₦20k cable]\n          |\n          v\n[Blackout + Dead Water Pump + Closed Clinic]\n          |\n          v\n[Taxpayers pay MILLIONS to replace -> Fewer new schools!]',
      description: 'Public property is shared family wealth—damaging it steals straight from our own future.',
    },
    workedExamples: [
      {
        problem: 'On the way to school, two boys spot a thick snapped electric cable sparking on a wet puddle AND notice a man prying off an iron manhole cover nearby. What should they do?',
        steps: [
          'Stay **FAR BACK from the live cable and wet puddle**—water conducts lethal electricity!',
          'Do **NOT confront** the vandal alone.',
          'Alert the **school authority, parents, utility company, or NSCDC/112** immediately to cordon off both dangers.',
        ],
        answer: 'Stay far clear of wet sparking cables, never confront vandals alone, and alert adults/112/NSCDC immediately.',
      },
    ],
    keyPoints: [
      'Public infrastructure belongs to ALL citizens and improves everyone’s daily life.',
      'Vandalizing cables, pipelines, rails, or manhole covers costs lives and millions.',
      'Care for school desks, taps, and lights—and report exposed wires or vandals to NSCDC/112.',
    ],
    topicSummary: 'Treating shared roads, power grids, water mains, and schools with civic pride protects lives, budgets, and national progress.',
    practiceQuestions: [
      { question: 'Which agency holds a special mandate protecting pipelines and power grids from vandals?', options: ['NSCDC', 'FRSC', 'SON', 'NAFDAC'], answer: 'NSCDC', explanation: 'NSCDC safeguards critical national infrastructure nationwide.' },
      { question: 'Deliberately destroying public streetlights, desks, or traffic signs is:', options: ['Maintenance', 'Vandalism', 'Community policing', 'Mediation'], answer: 'Vandalism', explanation: 'Vandalism damages shared resources paid for by taxpayers.' },
      { question: 'What immediate danger does stealing an iron road manhole cover create?', options: ['Cleaner gutters', 'Fatal fall and vehicle-crash traps', 'Faster internet', 'Cooler streets'], answer: 'Fatal fall and vehicle-crash traps', explanation: 'Uncovered deep holes injure pedestrians and flip vehicles at night.' },
      { question: 'Who ultimately pays to repair vandalized public electricity transformers?', options: ['Only vandals', 'All ordinary citizens via public taxes and blackout losses', 'Foreign tourists', 'Nobody'], answer: 'All ordinary citizens via public taxes and blackout losses', explanation: 'Repair funds come straight from scarce national budgets.' },
      { question: 'What should you do upon spotting a snapped power cable lying inside rainwater?', options: ['Step carefully over it', 'Pick it up with a wet stick', 'Stay far away and warn others while alerting adults/112', 'Splash it'], answer: 'Stay far away and warn others while alerting adults/112', explanation: 'Wet ground around downed live cables carries deadly electrocution voltage.' },
      { question: 'Which simple school habit protects shared infrastructure every day?', options: ['Carving names on desks', 'Turning off dripping taps and reporting broken locks early', 'Ripping library pages', 'Blocking toilets'], answer: 'Turning off dripping taps and reporting broken locks early', explanation: 'Small caring habits preserve school assets for future classes.' },
    ],
  },
  {
    id: 'ng-security-t3-s24',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'Third Term',
    order: 24,
    title: 'Travel Safety & Emergency Contacts',
    summary: 'Planning safe road, rail, water, and holiday journeys with verified parks, route sharing, emergency contacts, and calm breakdown responses.',
    readMinutes: 9,
    introduction:
      'Whether travelling home for festive holidays, heading to a school excursion, or catching a morning bus to exam halls, **smart preparation turns every journey into a smooth, safe arrival!**',
    definitions: [
      { term: 'Travel Safety', meaning: 'Pre-trip planning, verified transport, luggage care, and alert passenger habits protecting travellers door to door.' },
      { term: 'Registered Motor Park', meaning: 'Official licensed transport terminal logging **driver name, vehicle plate, destination, and passenger manifest**.' },
      { term: 'Passenger Manifest', meaning: 'Written trip record listing travellers’ names and **Next-of-Kin phone numbers** for emergency contact.' },
      { term: 'Check-In Sharing', meaning: 'Sending departure time, **vehicle plate number**, park name, and expected arrival hour to trusted family.' },
      { term: 'ICE (In Case of Emergency)', meaning: 'Labelled priority family contact saved clearly inside phones or tucked inside wallet/bag.' },
      { term: 'Next of Kin', meaning: 'Closest trusted parent or relative authorities notify promptly if an emergency occurs.' },
    ],
    formulas: [
      { label: 'Five-Point Safe Departure Checklist', expression: 'Verified Park  +  Fill Manifest  +  Share Plate & ETA  +  Buckle Seatbelt  +  Stay Alert', notes: 'Avoid boarding unlit roadside “one-chance” buses or travelling long highways late at night!' },
    ],
    notes: [
      'Pack one small **handwritten emergency card** (Parent Name + Phone + Home Address + Blood Group) tucked inside your school bag in case your phone battery dies or breaks!',
    ],
    sections: [
      {
        heading: 'Smart Habits on Buses, Trains & Boats',
        paragraphs: [
          'Always **buckle seatbelts** where fitted, refuse to board visibly **overloaded or bald-tyre vehicles** or **reckless speeding drivers** (speak politely or report to FRSC!), wear **certified life jackets** on ALL boat/canoe crossings, and **keep bags zipped on your lap**.',
        ],
      },
      {
        heading: 'Essential Nigerian Emergency Contacts to Memorize',
        paragraphs: [
          '**112** — Nationwide Toll-Free Emergency Number (Police, Fire, Medical, FRSC). Keep local **State Police Command**, **Fire Service**, **nearest hospital**, **NAPTIP (0703-000-0203 / 627 toll-free)**, and **parents’ numbers** saved both digitally AND written on paper.',
        ],
      },
    ],
    typesList: [
      { name: 'Road Travel Safety', description: 'Licensed parks, daylight travel preferred, seatbelts, honest manifests.' },
      { name: 'Water / Boat Safety', description: 'Fitted life jacket mandatory, avoid overloaded wooden boats in storms.' },
      { name: 'Rail / Air Travel', description: 'Valid tickets, strict luggage custody, never accept stranger parcels.' },
      { name: 'Excursion Safety', description: 'School permission slips, teacher headcounts, buddy pairs, stocked first-aid kit.' },
    ],
    characteristics: [
      'Preparation happens calmly **before** stepping outside the front gate.',
      'Written manifests dramatically speed up rescue and family notice.',
      'Declining reckless speeding vehicles shows mature courage.',
      'Reduces stress during battery loss or route detours.',
    ],
    advantages: [
      'Slashes “one-chance” abductions, luggage thefts, and highway tragedies.',
      'Keeps worried parents reassured with timely arrival updates.',
      'Empowers quick calm action during breakdowns or lost baggage.',
    ],
    disadvantages: [
      'Skipping manifests leaves families blind if a crash or detour occurs.',
      'Sleeping deeply beside open windows risks snatching at busy stops.',
    ],
    table: {
      title: 'Safe Trip Habits vs Risky Shortcuts',
      headers: ['Safe Travel Habit', 'Risky Shortcut to Avoid'],
      rows: [
        ['Board at licensed registered parks', 'Hail unmarked lone roadside “one-chance” cars'],
        ['Share plate number & departure time', 'Travel silently telling nobody your route'],
        ['Fill honest passenger manifest & ICE', 'Write fake name or leave blank'],
        ['Travel in safe daylight when possible', 'Start long remote highway trips at midnight'],
        ['Always wear seatbelt / boat life jacket', 'Board overloaded swaying vehicle/canoe'],
      ],
    },
    diagram: {
      title: 'Door-to-Door Safe Journey Loop',
      ascii: '[1. Pack ID + ICE Card + Charged Phone]\n                  |\n[2. Verified Park + Manifest + Share Plate/ETA]\n                  |\n[3. Seatbelt / Life Jacket + Guard Bags + No Stranger Food]\n                  |\n[4. Send “Arrived Safely!” Message Home!]',
      description: 'Consistent habits from packing to final check-in close every gap criminals and accidents exploit.',
    },
    workedExamples: [
      {
        problem: 'A student is boarding an inter-city bus with an aunt to visit Lagos. List the 4 key safety details they should text their parents BEFORE the bus leaves the park.',
        steps: [
          'Name of **verified motor park / transport company**.',
          '**Vehicle colour, make, and full licence plate number**.',
          '**Exact departure time** and estimated arrival time (ETA).',
          'Confirm **manifest signed** and keep phone charged + ICE card in bag.',
        ],
        answer: 'Send: (1) Transport park/company, (2) Vehicle plate & description, (3) Departure time & ETA, (4) Confirm manifest logged.',
      },
    ],
    keyPoints: [
      'Board ONLY at registered parks, fill honest manifests, and share vehicle plate details.',
      'Memorize 112 and keep a handwritten ICE card inside your bag.',
      'Wear seatbelts on roads, life jackets on boats, and refuse speeding/overloaded rides.',
    ],
    topicSummary: 'Thoughtful trip planning, verified transport parks, shared route check-ins, and memorized emergency contacts guarantee safer journeys everywhere.',
    practiceQuestions: [
      { question: 'What does “ICE” stand for on an emergency contact card?', options: ['Internal Car Engine', 'In Case of Emergency', 'International Cash Exchange', 'Insurance Claim Entry'], answer: 'In Case of Emergency', explanation: 'Responders look for ICE contacts first if a traveller is hurt or unresponsive.' },
      { question: 'Why must passengers ALWAYS write honest details on the park manifest?', options: ['Slows departure', 'Enables swift identification and family notice in emergencies', 'Raises ticket cost', 'Required for Wi-Fi'], answer: 'Enables swift identification and family notice in emergencies', explanation: 'Accurate manifests save critical hours notifying next of kin.' },
      { question: 'Which item should you send to family right BEFORE an inter-city bus departs?', options: ['Your secret ATM PIN', 'Vehicle plate number, park name, and departure/arrival time', 'Empty photo', 'Nothing ever'], answer: 'Vehicle plate number, park name, and departure/arrival time', explanation: 'Shared tracking details enable rapid response if delays happen.' },
      { question: 'Why carry a small handwritten emergency card even with a smartphone?', options: ['Looks colourful', 'Phone batteries die or shatter during accidents', 'Phones cannot save names', 'Saves data'], answer: 'Phone batteries die or shatter during accidents', explanation: 'Paper cards never run out of battery or lock behind a PIN.' },
      { question: 'What MUST travellers avoid accepting from strangers inside buses or trains?', options: ['Polite greetings', 'Unsealed drinks, snacks, or mystery parcels', 'Window shade help', 'Directions on map'], answer: 'Unsealed drinks, snacks, or mystery parcels', explanation: 'Unsealed treats risk drugging, and unknown parcels risk contraband.' },
      { question: 'Which toll-free number links callers nationwide to Nigerian emergency services?', options: ['419', '112', '808', '555'], answer: '112', explanation: '112 connects seamlessly across Nigeria for police, fire, medical, and road rescue.' },
    ],
  },
];
