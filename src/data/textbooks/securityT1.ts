import type {ExtraSubjectTopic} from '../../types';

export const SECURITY_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-security-t1-s1',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'First Term',
    order: 1,
    title: 'Personal Security, Common Crimes and Safety Habits',
    summary: 'Building everyday situational awareness, locking routines, safe route choices, and calm response habits that protect students from harm.',
    readMinutes: 9,
    introduction:
      'True security starts long before a police officer arrives—it starts with **everyday alert habits!** Looking up from your phone while crossing streets, locking gates before dark, and walking home with friends dramatically lower your risk of trouble.',
    definitions: [
      { term: 'Security', meaning: 'Freedom from danger, theft, violence, fear, or harm affecting people, property, and communities.' },
      { term: 'Personal Security', meaning: 'Smart daily steps an individual takes to safeguard **body, belongings, privacy, and peace of mind**.' },
      { term: 'Situational Awareness', meaning: 'Staying calmly observant of your surroundings—exits, people, lighting, and unusual sounds—without living in panic.' },
      { term: 'Crime', meaning: 'Any act **forbidden and punishable by law** that harms individuals, property, or public order.' },
      { term: 'Safety Habit', meaning: 'Consistent automatic routine such as locking doors, checking peepholes, and never walking dark shortcuts alone.' },
      { term: 'Emergency Contact', meaning: 'Memorized phone numbers of parents, guardians, school authority, and national emergency lines (**112**).' },
    ],
    formulas: [
      { label: 'Core Personal Safety Equation', expression: 'Awareness (Eyes Up)  +  Smart Prevention  +  Trusted Backup  =  Personal Safety', notes: 'Prevention avoids 9 out of 10 risky situations before danger even starts!' },
    ],
    notes: [
      'Memorize **112** — Nigeria’s free nationwide **toll-free emergency number** linking police, ambulance, and fire responders!',
    ],
    sections: [
      {
        heading: 'Smart Street and Commute Habits',
        paragraphs: [
          'Walk along **well-lit busy streets** rather than lonely bushy shortcuts; stay in **pairs or groups** after school; keep phones tucked safely inside bags in crowded bus stops; and **never accept lifts, snacks, or errands from strangers**.',
        ],
      },
      {
        heading: 'Knowing Your Trusted Escape Points',
        paragraphs: [
          'Whenever visiting a new market, hall, or park, glance quickly for the **nearest exit gate**, **security post**, or **busy open shop**. Knowing where help sits stops panic during sudden emergencies.',
        ],
      },
    ],
    typesList: [
      { name: 'Physical Safety', description: 'Safe walking routes, locked gates, buddy system, avoiding isolated alleys.' },
      { name: 'Property Safety', description: 'Securing bags, labelling school items, keeping cash tucked discreetly.' },
      { name: 'Digital Safety', description: 'Strong passwords, zero location oversharing, ignoring suspicious links.' },
      { name: 'Emotional / Boundary Safety', description: 'Firm “No” to bullying, secret requests, or unsafe dares.' },
    ],
    characteristics: [
      'Calm alertness—NOT constant anxiety or distrust of everyone.',
      'Consistent locking and reporting habits even when feeling rushed.',
      'Strong reliance on trusted parents, teachers, and security posts.',
      'Memorized home address and guardian phone numbers.',
    ],
    advantages: [
      'Reduces vulnerability to petty theft, snatching, and accidents.',
      'Builds quiet confidence when commuting to and from school.',
      'Helps spot fire, theft, or suspicious hazards early enough to act.',
    ],
    disadvantages: [
      'Headphones and staring at phone screens blind students to oncoming threats.',
      'Flaunting expensive gadgets invites opportunistic snatchers.',
    ],
    table: {
      title: 'Safe Habit vs Risky Habit',
      headers: ['Safe Personal Habit', 'Risky Habit to Stop'],
      rows: [
        ['Walk in groups along lit busy roads', 'Take lonely dark bush shortcuts alone'],
        ['Keep phone/cash zipped away calmly', 'Flaunt pricey phones in crowded parks'],
        ['Memorize guardian number & 112', 'Rely only on dead phone contacts'],
        ['Decline lifts/gifts from strangers', 'Follow unknown drivers claiming “Mum sent me”'],
      ],
    },
    diagram: {
      title: 'Personal Safety Decision Loop',
      ascii: '[1. OBSERVE Surroundings] -> [2. SPOT Unusual Risk?]\n                                   /            \\\n                                 (No)           (Yes)\n                                  |               |\n                         [Stay Calm Alert]  [Leave Area + Tell Adult / 112]',
      description: 'Trusting calm observation lets students step smoothly away from danger before trouble escalates.',
    },
    workedExamples: [
      {
        problem: 'After late extra-lessons, rain starts and a stranger pulls up offering a free ride home, saying “I know your dad.” What should the student do?',
        steps: [
          'Do **NOT** enter the vehicle—never verify strangers’ words blindly!',
          'Step quickly back inside the **school gate / brightly lit shop** near known adults.',
          'Call your **parent/guardian** immediately using the school phone or teacher’s phone to confirm safe pickup.',
        ],
        answer: 'Politely refuse, retreat to the lit school gate/adults, and verify directly with your parent.',
      },
    ],
    keyPoints: [
      'Security is freedom from danger, theft, violence, and fear.',
      'Use situational awareness, well-lit group routes, and never accept lifts from strangers.',
      'Memorize guardian phone numbers and Nigeria’s toll-free emergency line: 112.',
    ],
    topicSummary: 'Calm situational awareness, smart route choices, locked habits, and trusted contacts protect students every day.',
    practiceQuestions: [
      { question: 'What is Nigeria’s free nationwide emergency phone number?', options: ['999', '112', '419', '000'], answer: '112', explanation: 'Dialing 112 connects callers nationwide to emergency response centres.' },
      { question: 'Staying calmly observant of exits, lighting, and people around you is called:', options: ['Daydreaming', 'Situational awareness', 'Bullying', 'Vandalism'], answer: 'Situational awareness', explanation: 'Awareness catches hazards early without unnecessary panic.' },
      { question: 'Which after-school habit keeps students SAFEST?', options: ['Walking dark empty alleys alone', 'Using well-lit busy roads with friends', 'Wearing loud headphones across traffic', 'Accepting rides from strangers'], answer: 'Using well-lit busy roads with friends', explanation: 'Groups and visible busy streets deter opportunistic crime.' },
      { question: 'An act forbidden and punishable by law is a:', options: ['Game', 'Crime', 'Chore', 'Hobby'], answer: 'Crime', explanation: 'Crimes violate criminal statutes enforced by the state.' },
      { question: 'If a stranger in a car claims “Your mother sent me,” you should:', options: ['Hop straight inside', 'Refuse, return to trusted adults, and verify with mum directly', 'Run into dark bushes', 'Hand over your bag'], answer: 'Refuse, return to trusted adults, and verify with mum directly', explanation: 'Safe pickup relies on verified pre-agreed family passwords/calls.' },
      { question: 'Why avoid staring at phones while walking in crowded markets?', options: ['Saves screen light', 'Blocks awareness of traffic and bag snatchers', 'Makes shoes wear out', 'Slows Wi-Fi'], answer: 'Blocks awareness of traffic and bag snatchers', explanation: 'Distracted eyes miss oncoming motorcycles and pickpockets.' },
    ],
  },
  {
    id: 'ng-security-t1-s2',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'First Term',
    order: 2,
    title: 'Types of Crimes & Criminal Behaviour',
    summary: 'Classifying personal, property, cyber, financial, and public-order crimes clearly—and recognizing warning signs of harmful criminal behaviour.',
    readMinutes: 9,
    introduction:
      'Knowing what counts as a **crime**—from petty shoplifting and exam malpractice to violent assault and online **419 fraud**—helps citizens protect themselves, refuse bad peer pressure, and uphold the rule of law.',
    definitions: [
      { term: 'Crime', meaning: 'Illegal conduct against established law punishable by fine, community service, or imprisonment.' },
      { term: 'Property Crime', meaning: 'Offences stealing, damaging, or trespassing on belongings (**theft, burglary, vandalism, arson**).' },
      { term: 'Violent / Personal Crime', meaning: 'Offences harming or threatening human bodies (**assault, armed robbery, kidnapping, murder**).' },
      { term: 'White-Collar / Financial Crime', meaning: 'Non-violent fraud abusing trust or systems (**embezzlement, bribery, forgery, advance-fee fraud**).' },
      { term: 'Cybercrime', meaning: 'Illegal activity using phones, computers, or the internet (**phishing, hacking, identity theft, online scams**).' },
      { term: 'Recidivism', meaning: 'Repeatedly returning to criminal behaviour after previous punishment or arrest.' },
    ],
    formulas: [
      { label: 'Three Legal Ingredients of Crime', expression: 'Prohibited Act (Actus Reus)  +  Guilty Mind / Intent (Mens Rea)  +  No Lawful Excuse', notes: 'Genuine unavoidable accidents are treated very differently from deliberate crime!' },
    ],
    notes: [
      'A classic distinction: **Theft** steals quietly without violence; **Robbery** uses force, weapons, or intimidation; **Burglary** breaks into a building illegally to commit a crime!',
    ],
    sections: [
      {
        heading: 'Common Crimes Affecting Nigerian Youth',
        paragraphs: [
          'Students must steer clear of **exam malpractice, school vandalism, cyber-bullying, counterfeit notes, shoplifting, secret cultism, drug trafficking, and “Yahoo-Yahoo” online scams**—every single one destroys future visas, jobs, and freedom!',
        ],
      },
      {
        heading: 'Warning Signs of Criminal Behaviour',
        paragraphs: [
          'Unexplained luxury items with no honest income, constant secrecy, violent bullying, disrespect for authority, hanging around known drug joints, and encouraging friends to lie or cheat are early **red flags**.',
        ],
      },
    ],
    typesList: [
      { name: 'Crimes Against Persons', description: 'Assault, domestic abuse, armed robbery, human trafficking, kidnapping.' },
      { name: 'Crimes Against Property', description: 'Pickpocketing, burglary, car theft, vandalism, deliberate arson.' },
      { name: 'Financial / White-Collar Crimes', description: 'Bribery, embezzlement, cheque forgery, advance-fee fraud (419).' },
      { name: 'Cyber & Public Order Crimes', description: 'Hacking, identity theft, fake news panic, rioting, drug offences.' },
    ],
    characteristics: [
      'Always violates written criminal law, not just rude manners.',
      'Leaves victims facing financial loss, injury, or lasting trauma.',
      'Leaves permanent criminal records blocking careers and travel.',
      'Escalates easily from small dishonesty into serious felonies.',
    ],
    advantages: [
      'Clear crime awareness helps students recognize and reject traps early.',
      'Accurate reporting helps police target real patterns quickly.',
      'Builds respect for honest effort and law-abiding citizenship.',
    ],
    disadvantages: [
      'Small normalized crimes (like exam cheating) weaken entire societies.',
      'Glamorizing scammers on social media misleads desperate youths.',
    ],
    table: {
      title: 'Theft vs Robbery vs Burglary vs Fraud',
      headers: ['Offence', 'How It Happens', 'Example'],
      rows: [
        ['Theft / Larceny', 'Taking property secretly without violence', 'Pickpocketing a wallet in market'],
        ['Robbery', 'Taking property using force/threats', 'Snatching bag at weapon-point'],
        ['Burglary', 'Breaking into a building illegally', 'Forcing a locked shop window at night'],
        ['Fraud (419)', 'Tricking victims through lies/deceit', 'Fake bank alert or prize scam text'],
      ],
    },
    diagram: {
      title: 'Major Categories of Crime',
      ascii: '                   [CRIMINAL OFFENCES]\n          /           |            |           \\\n    [PERSONAL]   [PROPERTY]   [FINANCIAL]    [CYBER]\n     Assault      Burglary       Fraud      Phishing\n    Kidnapping    Vandalism   Bribery (419)  Hacking',
      description: 'Classifying crime types clarifies exact risks and which agency leads investigation.',
    },
    workedExamples: [
      {
        problem: 'Classify each act: (a) smashing school classroom windows intentionally, (b) tricking an elderly woman online with a fake lottery text, (c) snatching a phone while threatening the owner.',
        steps: [
          'Destroying public desks/windows → **Vandalism (Property Crime)**.',
          'Online fake-prize deception → **Cybercrime / Advance-Fee Fraud (419)**.',
          'Taking property using threat/force → **Robbery (Violent Crime)**.',
        ],
        answer: '(a) Vandalism (Property); (b) Online Fraud (Cyber/Financial); (c) Robbery (Personal/Violent).',
      },
    ],
    keyPoints: [
      'Crimes fall into Personal, Property, Financial/White-collar, and Cybercrime categories.',
      'Theft is secret; Robbery uses force/threats; Burglary breaks into buildings.',
      'Honest effort always beats scams—criminal records permanently ruin futures.',
    ],
    topicSummary: 'Recognizing distinct types of crime and early warning red flags equips students to stay lawful, vigilant, and scam-free.',
    practiceQuestions: [
      { question: 'Taking someone’s phone using threats or physical force is:', options: ['Theft', 'Robbery', 'Vandalism', 'Forgery'], answer: 'Robbery', explanation: 'Adding force or intimidation elevates theft to robbery.' },
      { question: 'Deliberately smashing school chairs and laboratory glass is:', options: ['Forgery', 'Vandalism', 'Cybercrime', 'Treason'], answer: 'Vandalism', explanation: 'Vandalism intentionally destroys public or private property.' },
      { question: 'Tricking victims via fake prize texts or phishing links is:', options: ['Burglary', 'Cybercrime / Fraud', 'Arson', 'Trespass'], answer: 'Cybercrime / Fraud', explanation: 'Digital scams exploit phones and internet to steal money or data.' },
      { question: 'Breaking into a locked house at night to steal electronics is:', options: ['Burglary', 'Bribery', 'Pickpocketing', 'Slander'], answer: 'Burglary', explanation: 'Illegal forced entry with criminal intent defines burglary.' },
      { question: 'Intentionally setting fire to a building is called:', options: ['Arson', 'Embezzlement', 'Recidivism', 'Perjury'], answer: 'Arson', explanation: 'Arson is the serious crime of malicious fire-setting.' },
      { question: 'Which is an early warning sign of unlawful behaviour?', options: ['Studying hard', 'Unexplained luxury wealth with constant secrecy', 'Playing football', 'Saving pocket money'], answer: 'Unexplained luxury wealth with constant secrecy', explanation: 'Sudden unexplainable spending often masks theft, drugs, or scams.' },
    ],
  },
  {
    id: 'ng-security-t1-s3',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'First Term',
    order: 3,
    title: 'Causes & Effects of Crime in Society',
    summary: 'Analysing root drivers of crime—poverty, unemployment, bad parenting, drug abuse, greed, peer pressure—and devastating impacts on victims and national growth.',
    readMinutes: 9,
    introduction:
      'Why do some people turn to robbery, kidnapping, or internet fraud? Understanding the **root causes of crime** never excuses harming innocent people—it shows communities how **education, jobs, honest families, and fair justice** stop crime early!',
    definitions: [
      { term: 'Root Cause', meaning: 'Underlying social, economic, or personal pressure raising the risk of unlawful behaviour.' },
      { term: 'Unemployment', meaning: 'Lack of lawful income-earning jobs leaving restless youths vulnerable to temptation.' },
      { term: 'Moral Decadence', meaning: 'Decline of core values like honesty, hard work, patience, and respect for human life.' },
      { term: 'Peer Pressure', meaning: 'Friends pushing someone to steal, cheat, or join bad gangs to seem “tough” or popular.' },
      { term: 'Corruption', meaning: 'Abusing public or private trust/office for selfish bribes or stolen funds.' },
      { term: 'Victim Trauma', meaning: 'Lasting emotional fear, nightmares, injury, and financial loss suffered by crime victims and families.' },
    ],
    formulas: [
      { label: 'Why Strong Communities Stay Safer', expression: 'Quality Education  +  Honest Values  +  Lawful Jobs  +  Swift Fair Justice  =  Low Crime', notes: 'Opportunity plus strong conscience defeats temptation!' },
    ],
    notes: [
      'Remember a vital truth: **Poverty alone NEVER causes crime!** Millions of humble Nigerian families work honestly every day and raise brilliant doctors, teachers, and engineers.',
    ],
    sections: [
      {
        heading: 'Major Drivers of Crime in Nigeria',
        paragraphs: [
          'Key contributors include **youth unemployment**, **poor parental supervision**, **drug and alcohol abuse**, **greed and get-rich-quick obsession**, **corrupt weak enforcement**, **illiteracy/school dropout**, and **glamorizing fraud on social media**.',
        ],
      },
      {
        heading: 'Heavy Costs of Crime on National Progress',
        paragraphs: [
          'Crime steals **human lives and peace of mind**, scares away **foreign investors and tourists**, forces businesses to shut early, drives up **food and transport prices**, drains taxes toward prisons instead of hospitals, and **tarnishes Nigeria’s international image**.',
        ],
      },
    ],
    typesList: [
      { name: 'Economic Causes', description: 'Extreme poverty, inflation, joblessness, uneven opportunities.' },
      { name: 'Social / Family Causes', description: 'Broken homes, neglect, negative peers, cultism, substance abuse.' },
      { name: 'Moral / Personal Causes', description: 'Laziness, envy, greed, anger, impatience, love of flashy wealth.' },
      { name: 'Governance Causes', description: 'Slow courts, corruption, weak policing, lack of streetlights.' },
    ],
    characteristics: [
      'Usually driven by several interacting causes rather than one lone factor.',
      'Affects rich and poor alike—victimizing innocent neighbours most heavily.',
      'High-crime zones lose schools, clinics, and business jobs.',
      'Preventable strongly through mentoring, vocational skills, and integrity.',
    ],
    advantages: [
      'Pinpointing causes guides smart community prevention (skills centres, sports).',
      'Helps students resist glamorized scammer lifestyles consciously.',
      'Builds empathy for victims while promoting fair rehabilitation.',
    ],
    disadvantages: [
      'Blaming poverty alone excuses greedy educated criminals.',
      'Fear of crime destroys trust between honest neighbours.',
    ],
    table: {
      title: 'Root Causes vs Practical Solutions',
      headers: ['Root Cause', 'Effect on Society', 'Preventive Solution'],
      rows: [
        ['Youth unemployment', 'Idle hands lured by gangs', 'Vocational trades, tech skills & SMEs'],
        ['Drug abuse', 'Violent erratic crime', 'NDLEA crackdown + youth sports & rehab'],
        ['Greed / get-rich-quick', 'Cyber fraud & corruption', 'Honest role models & civic ethics'],
        ['Poor parenting / neglect', 'Dropout & bad company', 'Engaged families & school mentoring'],
      ],
    },
    diagram: {
      title: 'Ripple Effect of Crime',
      ascii: '[RISING CRIME]\n     |--> Victims suffer injury, loss & trauma\n     |--> Shops close early -> fewer jobs & higher prices\n     |--> Investors flee -> slower national development',
      description: 'Every single crime sends destructive shockwaves far beyond the immediate victim.',
    },
    workedExamples: [
      {
        problem: 'A community experiences rising evening phone snatching by unemployed out-of-school youths. Suggest two long-term solutions and one immediate safety action.',
        steps: [
          'Immediate action: install **bright solar streetlights** and strengthen lawful **police / neighbourhood patrols**.',
          'Long-term solutions: open **free vocational training** (tailoring, solar, welding, coding) and **sports/mentorship hubs** offering proud lawful income.',
        ],
        answer: 'Immediate: streetlights + legal patrols. Long-term: vocational/job skills + youth mentorship and sports.',
      },
    ],
    keyPoints: [
      'Crime stems from multiple causes—greed, drugs, unemployment, neglect, and weak values.',
      'Poverty never justifies stealing; integrity builds lasting peace and dignity.',
      'Crime harms victims, scares investors, slows growth, and raises everyday prices.',
    ],
    topicSummary: 'Understanding crime’s root causes and severe social costs highlights why education, integrity, skills training, and fair law enforcement matter.',
    practiceQuestions: [
      { question: 'Which factor is a major ECONOMIC driver raising crime risk?', options: ['Honest farming', 'Youth unemployment', 'Reading books', 'Clean gutters'], answer: 'Youth unemployment', explanation: 'Joblessness leaves people financially desperate and idle.' },
      { question: 'Abusing a trusted public office for selfish bribes is:', options: ['Charity', 'Corruption', 'Sportsmanship', 'Redress'], answer: 'Corruption', explanation: 'Corruption steals public funds meant for schools, roads, and clinics.' },
      { question: 'How does widespread violent crime affect foreign investors?', options: ['Attracts double investment', 'Scares businesses away, cutting jobs', 'Lowers food costs', 'Builds free roads'], answer: 'Scares businesses away, cutting jobs', explanation: 'Investors avoid insecure regions where staff and assets face danger.' },
      { question: 'Does poverty force every poor person to commit crime?', options: ['Yes always', 'No — millions choose honesty, work, and dignity', 'Only on weekends', 'Only in cities'], answer: 'No — millions choose honesty, work, and dignity', explanation: 'Personal values and conscience always remain central choices.' },
      { question: 'Which community investment helps keep idle youths away from gangs?', options: ['Closing all schools', 'Vocational skills training and sports centres', 'Turning off streetlights', 'Ignoring bullying'], answer: 'Vocational skills training and sports centres', explanation: 'Practical skills and mentoring provide hopeful lawful futures.' },
      { question: 'Emotional fear and sleeplessness suffered after an attack is:', options: ['Victim trauma', 'Recidivism', 'Bail', 'Hobby'], answer: 'Victim trauma', explanation: 'Crime damages victims psychologically as well as financially.' },
    ],
  },
  {
    id: 'ng-security-t1-s4',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'First Term',
    order: 4,
    title: 'Home & Compound Security Measures',
    summary: 'Hardening houses and compounds safely with strong locks, perimeter lighting, visitor verification, fire readiness, and safe spare-key habits.',
    readMinutes: 9,
    introduction:
      'Most burglars are **opportunists**—they test easy unlocked back doors, dark corners, and empty houses first! Simple, low-cost **home and compound security** habits turn your home into a calm, well-protected sanctuary.',
    definitions: [
      { term: 'Perimeter Security', meaning: 'Physical barriers around a compound boundary—**solid fence, locked gate, security lights, clear trimmed hedges**.' },
      { term: 'Access Control', meaning: 'Verifying **who enters** before unlocking gates or front doors (peephole, intercom, asking name).' },
      { term: 'Target Hardening', meaning: 'Upgrading weak doors, deadbolts, window burgle-proof grilles, and padlocks to deter break-ins.' },
      { term: 'Security Lighting', meaning: 'Bright outdoor dusk-to-dawn or motion-sensor lamps removing dark hiding spots around gates and yards.' },
      { term: 'Home Alone Safety', meaning: 'Rules when parents step out: keep doors locked, **never announce you are home alone**, never open to unannounced strangers!' },
      { term: 'Key Control', meaning: 'Safeguarding house keys carefully—never hiding spare keys under doormats or flowerpots!' },
    ],
    formulas: [
      { label: 'Layered Home Defence (“Onion Principle”)', expression: 'Bright Gate + High Fence  →  Locked Solid Door  →  Window Grilles  →  Alert Family Routine', notes: 'Multiple simple layers frustrate thieves quickly!' },
    ],
    notes: [
      'A classic burglary trap: **never hide spare keys under the doormat, inside shoes, or inside flowerpots**—every thief checks those exact three places first!',
    ],
    sections: [
      {
        heading: 'Closing Doors & Checking Visitors Safely',
        paragraphs: [
          'Always **lock front and back doors** even while watching TV upstairs. Look through a **peephole/window** before unlocking; instruct domestic staff and children **never** to admit unverified “meter readers,” repairmen, or delivery riders without confirming by phone with parents!',
        ],
      },
      {
        heading: 'Protecting Fire, Gas & Family Privacy',
        paragraphs: [
          'Turn off **cooking gas cylinders** firmly before sleeping; unplug faulty overloaded extension sockets; trim overgrown shrubs obscuring gate sightlines; and avoid posting **“We travelled away all week!”** live on public social media.',
        ],
      },
    ],
    typesList: [
      { name: 'Mechanical Barriers', description: 'Heavy deadbolts, iron gates, window protector bars, solid hardwood doors.' },
      { name: 'Natural Surveillance', description: 'Bright solar floodlights, clear sightlines, trimmed compound hedges.' },
      { name: 'Electronic Aids', description: 'Door alarms, motion sensors, solar CCTV cameras, video intercoms.' },
      { name: 'Smart Family Habits', description: 'Trusted neighbour check-ins, locked spare keys, privacy about travel plans.' },
    ],
    characteristics: [
      'Prevents easy silent entry from rear balconies or dark corners.',
      'Balances strong burglary resistance with **fast emergency fire exits**.',
      'Relies on **every family member** locking up consistently.',
      'Combines visible deterrence with polite neighbour cooperation.',
    ],
    advantages: [
      'Slashes break-in odds dramatically at modest cost.',
      'Gives families restful peaceful sleep overnight.',
      'Also prevents gas leaks, electrical fires, and wandering toddlers.',
    ],
    disadvantages: [
      'Permanently locked window grilles without escape keys can trap families in fires!',
      'Complacency (forgetting to padlock the back door) ruins costly fences.',
    ],
    table: {
      title: 'Smart Home Security Checklist',
      headers: ['Area', 'Strong Secure Choice', 'Common Mistake'],
      rows: [
        ['Doors & Gate', 'Deadbolt + lock checked every night', 'Leaving back kitchen door ajar'],
        ['Spare Keys', 'Held by a trusted nearby relative', 'Hidden under doormat or flowerpot'],
        ['Outdoor Yard', 'Bright solar lights + trimmed shrubs', 'Pitch-dark bushes near windows'],
        ['Travel Plans', 'Tell trusted neighbour discreetly', 'Broadcasting empty house on social media'],
      ],
    },
    diagram: {
      title: 'Layered Home Security Ring',
      ascii: '[Outer Ring: Bright Solar Light + Locked Gate]\n   [Middle Ring: Clear Yard + Window Grilles]\n      [Inner Ring: Solid Deadbolt Door + Safe Habit]',
      description: 'Each layer slows intruders down and gives families precious early warning and safety.',
    },
    workedExamples: [
      {
        problem: 'A student is home alone studying when a man knocks claiming he came to fix the electricity meter immediately. What should the student do?',
        steps: [
          'Keep the **door and gate firmly locked**—speak calmly through a closed window/intercom.',
          'Never tell him *“I’m home alone!”* Say politely: **“Please return later / leave your contact—my parents are busy.”**',
          'Call parents immediately to verify whether any technician was actually scheduled.',
        ],
        answer: 'Keep locked, never disclose being home alone, politely decline entry, and verify straight with parents.',
      },
    ],
    keyPoints: [
      'Lock all doors and gates consistently—especially rear doors before sleep.',
      'Keep spare keys with trusted relatives, NEVER under doormats or flowerpots.',
      'Keep outdoor lights bright and verify all visitors with parents before opening.',
    ],
    topicSummary: 'Layered locks, bright solar lighting, trimmed sightlines, verified visitors, and discreet privacy keep Nigerian homes safer day and night.',
    practiceQuestions: [
      { question: 'Where should a spare house key be kept SAFELY?', options: ['Under the front doormat', 'Inside a flowerpot', 'With a trusted nearby relative/neighbour', 'Taped to the gate'], answer: 'With a trusted nearby relative/neighbour', explanation: 'Burglars always check mats, shoes, and flowerpots first.' },
      { question: 'Why should outdoor compound shrubs near windows be kept neatly trimmed?', options: ['Better football pitch', 'Removes dark hiding spots for intruders', 'Saves water', 'Stops wind'], answer: 'Removes dark hiding spots for intruders', explanation: 'Clear sightlines make suspicious movement immediately visible.' },
      { question: 'When home alone, what should you tell an unannounced caller asking for Mum?', options: ['“I am all alone inside!”', '“She is busy and cannot come to the door right now”', '“We travel tomorrow!”', 'Unlock the gate to explain'], answer: '“She is busy and cannot come to the door right now”', explanation: 'Never advertise vulnerability or an empty home.' },
      { question: 'Which low-cost upgrade deters night burglars most effectively?', options: ['Bright outdoor solar/motion lighting', 'Painting doors purple', 'Leaving curtains wide open', 'Posting keys online'], answer: 'Bright outdoor solar/motion lighting', explanation: 'Thieves strongly avoid brightly lit exposed entryways.' },
      { question: 'What fire-safety risk must families remember with iron window security grilles?', options: ['Include an accessible escape latch/key inside for emergencies', 'Weld every exit shut permanently', 'Cover windows with plastic', 'Ignore smoke'], answer: 'Include an accessible escape latch/key inside for emergencies', explanation: 'Families must still be able to exit rapidly if fire blocks the door.' },
      { question: 'Posting “Our whole family flew abroad for 2 weeks!” on public media risks:', options: ['Free souvenirs', 'Alerting burglars that your house is empty', 'Lower electricity bills', 'Faster Wi-Fi'], answer: 'Alerting burglars that your house is empty', explanation: 'Keep travel announcements private until safely back home.' },
    ],
  },
  {
    id: 'ng-security-t1-s5',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'First Term',
    order: 5,
    title: 'School Security & Anti-Bullying',
    summary: 'Promoting safe campuses through gate registers, ID badges, emergency drills, bystander courage, and zero tolerance for physical or cyber bullying.',
    readMinutes: 9,
    introduction:
      'Every child deserves to walk into school feeling **safe, welcomed, and respected**—never trembling past a bully or wondering who wandered onto the compound! **School security and anti-bullying** protect both physical bodies and young hearts.',
    definitions: [
      { term: 'School Security', meaning: 'Rules, perimeter walls, gate checks, staff vigilance, and emergency drills keeping learners and teachers safe.' },
      { term: 'Bullying', meaning: '**Repeated, intentional** hurting, teasing, excluding, or intimidating of someone weaker or unable to defend themselves.' },
      { term: 'Cyberbullying', meaning: 'Cruel mocking, spreading lies, humiliating photos, or threats sent through **phones, WhatsApp, or social media**.' },
      { term: 'Upstander (Active Bystander)', meaning: 'Brave peer who refuses to laugh along with bullying, supports the victim kindly, and **reports to a trusted adult**.' },
      { term: 'Visitor Register', meaning: 'Gate log recording every external guest’s name, phone, purpose, entry time, and escort before entering school.' },
      { term: 'Lockdown / Muster Drill', meaning: 'Rehearsed safety practice calmly gathering students in a safe room or open field during emergencies.' },
    ],
    formulas: [
      { label: 'Stop Bullying Triad', expression: 'Refuse to Join In  +  Befriend the Victim  +  Report Promptly to Trusted Staff', notes: 'Telling a teacher to protect a hurting classmate is **NOT snitching** — it is courage!' },
    ],
    notes: [
      'A strict rule for **Cyberbullying**: **Do NOT reply angrily** — **screenshot the evidence**, **block the bully**, and **show a parent or school counsellor immediately!**',
    ],
    sections: [
      {
        heading: 'Physical Security Inside Nigerian Schools',
        paragraphs: [
          'Safe schools keep a **single controlled main gate** with trained guards, **visitor passes**, student **ID cards**, well-lit corridors/toilets, clear **fire assembly points**, fenced boundaries, and prompt pickup verification for younger students.',
        ],
      },
      {
        heading: 'Four Forms of Bullying to Stop Immediately',
        paragraphs: [
          '1) **Physical** (hitting, tripping, taking lunch). 2) **Verbal** (name-calling, mocking accent/body). 3) **Social/Relational** (gossip, intentional exclusion). 4) **Cyberbullying** (cruel memes, threats online).',
        ],
      },
    ],
    typesList: [
      { name: 'Campus Access Security', description: 'Visitor logbook, ID tags, secure perimeter fence, trained gatekeepers.' },
      { name: 'Emergency Drills', description: 'Calm termly fire evacuation and lockdown practices.' },
      { name: 'Anti-Bullying Reporting', description: 'Anonymous suggestion/report box plus caring school counsellors.' },
      { name: 'Upstander Culture', description: 'Classmates standing kindly beside lonely peers so bullies lose power.' },
    ],
    characteristics: [
      'Bullying involves **power imbalance + repetition + intent to hurt**.',
      'Safe schools inspect toilets, empty labs, and back fences regularly.',
      'Prompt action shows bullies harmful cruelty has clear consequences.',
      'Kindness multiplies fast when popular students defend quiet ones.',
    ],
    advantages: [
      'Boosts attendance, exam scores, and emotional happiness.',
      'Prevents depression, anxiety, and retaliatory fights.',
      'Keeps strangers and banned substances firmly off school grounds.',
    ],
    disadvantages: [
      'Silence lets bullies grow bolder and spread fear across whole classes.',
      'Unchecked open gates expose children to abduction or theft.',
    ],
    table: {
      title: 'Reporting vs “Snitching” (Tattling)',
      headers: ['Feature', 'Tattling / Snitching', 'Responsible Reporting'],
      rows: [
        ['Main Goal', 'Get someone in petty trouble', 'Keep someone SAFE from harm'],
        ['Example', '“He looked at my pencil!”', '“Three boys are beating Tunde behind Block C!”'],
        ['Urgency', 'Harmless annoyance', 'Injury, threat, weapon, or bullying'],
        ['Action', 'Ignore harmless trifles', 'Tell a trusted teacher/principal immediately'],
      ],
    },
    diagram: {
      title: 'Upstander Response to Bullying',
      ascii: '[Witness Bullying] ---> Never laugh or film it!\n        |\n        +--> Stay calm & walk victim away if safe\n        +--> Report promptly to trusted teacher / counsellor',
      description: 'Taking away the bully’s cheering audience and alerting adults breaks cruelty swiftly.',
    },
    workedExamples: [
      {
        problem: 'A student adds fake embarrassing captions to a classmate’s photo and shares it inside a class WhatsApp group. What exact steps should the victim take?',
        steps: [
          'Do **NOT** trade insults back inside the chat.',
          'Take clear **screenshots** of the fake photo, sender number, and messages as proof.',
          'Show the proof to a **parent and school counsellor/principal**, then **block/mute** the sender.',
        ],
        answer: 'Do not retaliate; screenshot evidence, block the bully, and report immediately to parents and school leadership.',
      },
    ],
    keyPoints: [
      'Safe schools enforce single controlled gates, visitor logs, IDs, and regular drills.',
      'Bullying is repeated intentional cruelty—never film, laugh, or stay silent.',
      'Reporting danger to keep someone safe is courageous leadership, not snitching.',
    ],
    topicSummary: 'Controlled campus access, emergency drills, kind upstander habits, and zero tolerance for bullying build joyful, secure schools.',
    practiceQuestions: [
      { question: 'What defines bullying compared to an accidental bump?', options: ['Happens once by mistake', 'Repeated intentional hurting with power imbalance', 'Friendly teasing both enjoy', 'Sharing lunch'], answer: 'Repeated intentional hurting with power imbalance', explanation: 'Bullying intentionally harms weaker targets repeatedly.' },
      { question: 'A brave student who supports a bullied peer and reports to staff is an:', options: ['Accomplice', 'Upstander', 'Cyberbully', 'Intruder'], answer: 'Upstander', explanation: 'Upstanders refuse to join in cruelty and actively protect peers.' },
      { question: 'What is the BEST first step when hit by cruel cyberbullying messages?', options: ['Post meaner insults back', 'Screenshot evidence and show a trusted adult', 'Delete all proof quietly', 'Forward to 20 groups'], answer: 'Screenshot evidence and show a trusted adult', explanation: 'Saved screenshots enable school or parent intervention.' },
      { question: 'Why must schools keep a visitor register at the main gate?', options: ['Slow down buses', 'Track exactly who enters campus for student safety', 'Sell tickets', 'Stop teachers'], answer: 'Track exactly who enters campus for student safety', explanation: 'Access logs stop unauthorized strangers wandering campus.' },
      { question: 'Reporting that a student brought a dangerous weapon or threat is:', options: ['Petty snitching', 'Responsible life-saving reporting', 'Bullying', 'Cowardice'], answer: 'Responsible life-saving reporting', explanation: 'Protecting lives always comes first.' },
      { question: 'Practising calm fire assembly evacuation each term prepares students for:', options: ['Sports day', 'Real emergencies without panic', 'Exams only', 'Holidays'], answer: 'Real emergencies without panic', explanation: 'Muscle memory guides fast orderly escapes during danger.' },
    ],
  },
  {
    id: 'ng-security-t1-s6',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'First Term',
    order: 6,
    title: 'Cybersecurity & Fraud (419) Prevention',
    summary: 'Protecting accounts, BVN, ATM PINs, and OTP codes against phishing, SIM-swap scams, fake bank alerts, and advance-fee (419) fraud.',
    readMinutes: 10,
    introduction:
      'Today’s pickpocket doesn’t always stand in a crowded bus—often they sit behind a glowing screen sending fake **“You won ₦500,000!”** texts or pretending to be your **bank officer asking for an OTP**! Smart **cybersecurity** blocks scammers cold.',
    definitions: [
      { term: 'Cybersecurity', meaning: 'Practices and tools protecting phones, computers, passwords, and personal data from hackers and online thieves.' },
      { term: 'Advance-Fee Fraud (419)', meaning: 'Scam tricking victims into paying a **small “processing fee”** upfront to claim a fake massive prize, job, or loan.' },
      { term: 'Phishing', meaning: 'Fake emails, SMS texts, or lookalike websites disguised as real banks asking for **passwords, PINs, or card numbers**.' },
      { term: 'OTP (One-Time Password)', meaning: 'Secret temporary code texted by your bank to authorize a transfer—**NEVER read it out to ANY caller!**' },
      { term: 'Strong Password & 2FA', meaning: 'Long unique mix of letters/numbers/symbols backed by **Two-Factor Authentication (2FA)** locking hackers out.' },
      { term: 'EFCC', meaning: 'Economic and Financial Crimes Commission—Nigeria’s lead agency investigating 419, money laundering, and cyber fraud.' },
    ],
    formulas: [
      { label: 'Three Golden Never-Share Secrets', expression: 'NEVER Share:  ATM PIN   |   Card CVV (3 digits on back)   |   OTP Code / Password', notes: 'NO genuine bank employee, CBN officer, or telco staff will EVER ask for your PIN or OTP!' },
    ],
    notes: [
      'If an online offer promises **“Double your ₦20,000 in 24 hours!”** or demands a **fee to claim a surprise lottery**, it is **100% a SCAM (Ponzi / 419)**!',
    ],
    sections: [
      {
        heading: 'How to Spot Fake Links and Fake Alerts',
        paragraphs: [
          'Check sender addresses carefully (*fake: `accessbank-promo99.xyz` vs real official app!*), ignore urgent threats (*“Account blocked in 2 hours—click NOW!”*), and remember **merchants must verify credit inside their OWN banking app**—never trust a screenshot or SMS text alert alone!',
        ],
      },
      {
        heading: 'Safe Social Media & Device Hygiene',
        paragraphs: [
          'Set profiles to **private**, avoid free **untrusted public Wi-Fi** for banking, update phone apps regularly, log out of shared cybercafé computers, and **never click unknown APK downloads** sent on WhatsApp.',
        ],
      },
    ],
    typesList: [
      { name: 'Phishing / Vishing', description: 'Fake SMS, email, or urgent voice calls pretending to be your bank.' },
      { name: 'Advance-Fee (419) Scams', description: 'Paying “delivery/clearance fees” for imaginary prizes or abroad jobs.' },
      { name: 'Fake Bank Alert / Ponzi', description: 'Doctored transfer screenshots or “double your money” pyramid schemes.' },
      { name: 'Account Hijack / Romance Scam', description: 'Hacked friend WhatsApp begging urgently for quick cash transfers.' },
    ],
    characteristics: [
      'Scammers rely heavily on **greed, panic, urgency, and secrecy**.',
      'True banks communicate calmly inside official apps/branches.',
      'Two-factor authentication stops stolen passwords from opening accounts.',
      'Cybercrime breaches Nigeria’s Cybercrimes Act carrying heavy prison terms.',
    ],
    advantages: [
      'Protects family savings, grades, photos, and personal identity.',
      'Stops embarrassing hacked-account scams targeting relatives.',
      'Builds responsible lifelong digital citizenship.',
    ],
    disadvantages: [
      'One careless 6-digit OTP read aloud can empty an entire bank balance in seconds.',
      'Stolen BVN/NIN details enable identity impersonation.',
    ],
    table: {
      title: 'Common Scams & Smart Defences',
      headers: ['Scam Trick', 'Red Flag', 'Instant Safe Defence'],
      rows: [
        ['Fake Bank Call', '“Give OTP to stop ATM block”', 'Hang up! Call official bank number on card'],
        ['419 Lottery / Grant', '“Pay ₦5,000 fee to release ₦2M”', 'Delete & block — real prizes never ask fees'],
        ['Hacked Friend Text', 'Urgent plea to transfer to unknown acct', 'Phone-call the friend directly to verify!'],
        ['Fake Transfer Alert', 'SMS arrives but bank app shows ₦0', 'Always check live balance inside official app'],
      ],
    },
    diagram: {
      title: 'Stop–Think–Verify Scam Firewall',
      ascii: '[Urgent SMS / “Free Cash” / Call asking OTP]\n                     |\n           [1. STOP — Don’t click!]\n           [2. THINK — Too good / urgent?]\n           [3. VERIFY — Call official number / parent]\n                     v\n              [SCAM BLOCKED!]',
      description: 'Pausing for 30 seconds defeats the panic and greed scammers count on.',
    },
    workedExamples: [
      {
        problem: 'A caller claims to be from “Bank HQ,” warns that hackers attacked your parent’s account, and begs for the 6-digit SMS code just sent to the phone. What should happen?',
        steps: [
          'Recognize classic **vishing / OTP phishing**—real banks NEVER ask for OTP codes over calls.',
          'Do **NOT** read out a single digit! **End the call immediately.**',
          'Notify your parent to log in independently via the **official bank app** or visit a branch if concerned.',
        ],
        answer: 'Hang up immediately, share zero digits, and let your parent check securely via official bank channels.',
      },
    ],
    keyPoints: [
      'NEVER share your PIN, CVV, password, BVN details, or OTP with anyone.',
      '“Pay a small fee for a big prize” or “double money fast” = 419/Ponzi scam.',
      'Pause, hang up, and verify directly via official apps or phone calls.',
    ],
    topicSummary: 'Protecting secret codes, spotting phishing urgency, rejecting 419 offers, and verifying directly keep money and identity safe online.',
    practiceQuestions: [
      { question: 'Which code must you NEVER read out to ANY phone caller?', options: ['Your school name', 'OTP (One-Time Password)', 'Favourite sport', 'Local government'], answer: 'OTP (One-Time Password)', explanation: 'An OTP authorizes real money transfers or account hijack.' },
      { question: 'Paying ₦10,000 upfront “processing fee” to claim a fake ₦5 million prize is:', options: ['Smart banking', 'Advance-fee fraud (419)', 'Dividend', 'Insurance'], answer: 'Advance-fee fraud (419)', explanation: 'Section 419 fraud steals upfront fees using fake promises.' },
      { question: 'Which Nigerian agency primarily investigates financial and cyber fraud?', options: ['EFCC', 'FRSC', 'NEMA', 'NAFDAC'], answer: 'EFCC', explanation: 'EFCC leads enforcement against economic, 419, and cybercrimes.' },
      { question: 'A friend’s WhatsApp suddenly begs urgently for money into a stranger’s bank account. Best move:', options: ['Transfer instantly', 'Phone-call the friend directly on voice line to verify', 'Share your ATM PIN', 'Forward to everyone'], answer: 'Phone-call the friend directly on voice line to verify', explanation: 'Accounts get hacked often—voice verification stops impersonation.' },
      { question: 'Which password habit keeps accounts STRONGEST?', options: ['“123456” on all apps', 'Long unique passphrases + 2FA enabled', 'Sharing password with class', 'Writing PIN on ATM card'], answer: 'Long unique passphrases + 2FA enabled', explanation: 'Unique complex passwords paired with 2FA stop credential theft.' },
      { question: 'How should a shopkeeper verify a buyer’s bank transfer?', options: ['Trust any screenshot shown', 'Confirm the credit directly inside their own official bank app', 'Believe a verbal promise only', 'Turn off phone'], answer: 'Confirm the credit directly inside their own official bank app', explanation: 'Fake SMS/screenshot apps easily mimic bank credit alerts.' },
    ],
  },
  {
    id: 'ng-security-t1-s7',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'First Term',
    order: 7,
    title: 'Role of Nigeria Police Force (NPF)',
    summary: 'Understanding the constitutional duties of the Nigeria Police Force—preventing crime, protecting lives, investigating offences, and cooperating lawfully with citizens.',
    readMinutes: 9,
    introduction:
      'Every safe neighbourhood needs a visible, lawful guardian keeping peace! Established under Nigeria’s Constitution, the **Nigeria Police Force (NPF)** works daily to **prevent crime, protect lives and property, and enforce the law**.',
    definitions: [
      { term: 'Nigeria Police Force (NPF)', meaning: 'Nigeria’s principal federal **civilian internal security agency** headed by the **Inspector-General of Police (IGP)**.' },
      { term: 'Law Enforcement', meaning: 'Detecting offences, arresting suspects lawfully, gathering evidence, and presenting cases cleanly in court.' },
      { term: 'Crime Prevention', meaning: 'Visible patrols, community policing, and quick tips deterring criminals **before** offences occur.' },
      { term: 'Bail', meaning: 'Temporary lawful release of an accused person while awaiting trial (**remember: police bail is officially FREE in Nigeria!**).' },
      { term: 'Community Policing', meaning: 'Respectful partnership where citizens share honest safety tips with local police officers to keep streets safer.' },
      { term: 'DPO / Area Command', meaning: '**Divisional Police Officer** commanding a local police station serving nearby wards.' },
    ],
    formulas: [
      { label: 'Core Statutory Duties of NPF (Police Act)', expression: 'Prevent & Detect Crime  +  Protect Lives & Property  +  Maintain Law & Order  +  Prosecute', notes: 'Police protect ALL citizens equally under the Nigerian Constitution!' },
    ],
    notes: [
      'A proud civic fact: under the **Nigeria Police Act**, **“Bail is FREE”** at police stations—and citizens have rights to be treated respectfully, informed of why arrested, and contact family/a lawyer!',
    ],
    sections: [
      {
        heading: 'How Citizens Cooperate Safely With Police',
        paragraphs: [
          'Report suspicious activities calmly at the nearest station or via **112**, give clear factual eyewitness statements (**who, what, where, when**), keep calm and polite at checkpoints, and **never spread false panic rumours** online.',
        ],
      },
      {
        heading: 'Structure of the NPF',
        paragraphs: [
          'Led nationally by the **IGP (Abuja)**, followed by **Zonal AIGs**, **State Commissioners of Police (CP)**, **Area Commanders**, and local **Divisional Police Officers (DPO)** closest to your neighbourhood.',
        ],
      },
    ],
    typesList: [
      { name: 'General Duty / Patrol', description: 'Visible neighbourhood patrols maintaining public order and rapid response.' },
      { name: 'Criminal Investigation Dept (CID)', description: 'Detectives interviewing witnesses, analysing clues, and solving major crimes.' },
      { name: 'Traffic Division', description: 'Directing busy urban junctions smoothly alongside FRSC.' },
      { name: 'Police Public Relations (PPRO)', description: 'Communicating accurate safety alerts and citizen feedback channels.' },
    ],
    characteristics: [
      'Operates strictly under the Nigerian Constitution and Police Act.',
      'Primary focus is **internal civilian law and order** (unlike external military defence).',
      'Works alongside citizens through respectful community policing.',
      'Collects evidence for independent **courts**—police do NOT decide guilt themselves!',
    ],
    advantages: [
      'Deters crime through visible patrols and emergency response.',
      'Protects witnesses, restores peace during disputes, and rescues victims.',
      'Supports fair justice by investigating facts carefully.',
    ],
    disadvantages: [
      'Public distrust grows when rogue officers abuse authority or demand bribes.',
      'Under-staffing and poor equipment can slow response in remote areas.',
    ],
    table: {
      title: 'Nigeria Police Force Command Ladder',
      headers: ['Rank / Office', 'Level Covered'],
      rows: [
        ['Inspector-General of Police (IGP)', 'National head (Abuja HQ)'],
        ['Assistant Inspector-General (AIG)', 'Multi-state Zone'],
        ['Commissioner of Police (CP)', 'Single State Command'],
        ['Area Commander', 'Group of Local Divisions'],
        ['Divisional Police Officer (DPO)', 'Local Station / Neighbourhood'],
      ],
    },
    diagram: {
      title: 'Police Role in the Justice Chain',
      ascii: '[Crime Reported] -> [NPF Investigates & Arrests]\n                              |\n                              v\n[Correctional Service] <- [Court Judges Fairly!]',
      description: 'Police investigate and prosecute; independent courts decide guilt or innocence and pass sentences.',
    },
    workedExamples: [
      {
        problem: 'A bicycle shop owner catches a suspect stealing a tyre and neighbours want to beat the suspect in “jungle justice.” What does the law require?',
        steps: [
          '**Jungle justice (mob beating) is a serious CRIME itself**—sometimes innocent people are killed!',
          'Restrain safely without violence if possible and **call/hand the suspect straight to the Nigeria Police Force** for lawful investigation and trial.',
        ],
        answer: 'Stop mob violence completely and hand the suspect lawfully to the NPF so independent courts deliver fair justice.',
      },
    ],
    keyPoints: [
      'The NPF is led by the IGP and handles internal civilian policing and crime detection.',
      'Never practise “jungle justice”—only courts decide guilt and punishment.',
      'Police bail is officially free, and citizens should partner calmly through community policing.',
    ],
    topicSummary: 'The Nigeria Police Force safeguards internal peace, investigates crimes, and relies on law-abiding community cooperation and fair courts.',
    practiceQuestions: [
      { question: 'Who serves as the overall national head of the Nigeria Police Force?', options: ['Chief of Army Staff', 'Inspector-General of Police (IGP)', 'Comptroller of Customs', 'DPO'], answer: 'Inspector-General of Police (IGP)', explanation: 'The IGP commands the NPF nationwide from Force Headquarters.' },
      { question: 'Which body is legally empowered to decide whether an accused person is guilty?', options: ['An angry mob', 'An independent court of law', 'A market union', 'Social media'], answer: 'An independent court of law', explanation: 'Police investigate; only courts judge guilt and pass sentences.' },
      { question: 'Mob beating of suspected criminals (“jungle justice”) is:', options: ['Encouraged', 'Illegal and a dangerous crime', 'Police policy', 'Harmless tradition'], answer: 'Illegal and a dangerous crime', explanation: 'Mob violence breaks the law and frequently harms innocent people.' },
      { question: 'Under Nigerian law, police bail at a station is officially:', options: ['₦100,000 fixed', 'FREE', 'Paid to neighbours', 'Secretly auctioned'], answer: 'FREE', explanation: 'Nigerian law explicitly states police bail is free.' },
      { question: 'Citizens partnering respectfully with local police to report threats is:', options: ['Vandalism', 'Community policing', 'Bribery', 'Sabotage'], answer: 'Community policing', explanation: 'Trusting partnerships keep neighbourhoods dramatically safer.' },
      { question: 'Who commands a single local police station division?', options: ['IGP', 'Divisional Police Officer (DPO)', 'Senate President', 'Ambassador'], answer: 'Divisional Police Officer (DPO)', explanation: 'A DPO oversees daily station policing in a local community.' },
    ],
  },
  {
    id: 'ng-security-t1-s8',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'First Term',
    order: 8,
    title: 'NSCDC, FRSC & Fire Service Duties',
    summary: 'Distinguishing the complementary roles of Nigeria’s specialist civil safety agencies—NSCDC, FRSC, and Federal/State Fire Services.',
    readMinutes: 9,
    introduction:
      'Policing alone cannot guard every oil pipeline, clear every expressway crash, and douse every raging market fire! Nigeria relies on specialized sister agencies—**NSCDC, FRSC, and Fire Service**—working side by side to keep citizens safe.',
    definitions: [
      { term: 'NSCDC', meaning: '**Nigeria Security and Civil Defence Corps**—protects critical public infrastructure (pipelines, power lines, telecom masts), licenses private guards, and aids disaster response.' },
      { term: 'FRSC', meaning: '**Federal Road Safety Corps**—promotes highway safety, issues driver’s licences/number plates, enforces seatbelts/helmets, and rescues crash victims.' },
      { term: 'Fire Service', meaning: 'Federal and State emergency rescue agency **extinguishing fires**, rescuing trapped victims, and enforcing building fire-safety inspections.' },
      { term: 'Critical Infrastructure', meaning: 'Essential national assets everyone depends on: **electricity cables, oil/water pipelines, railways, bridges, and telecom towers**.' },
      { term: 'Road Traffic Rules', meaning: 'Speed limits, seatbelt use, no drunk driving, zero phone texting at the wheel, obeying traffic lights.' },
      { term: 'Inter-Agency Synergy', meaning: 'Sister agencies sharing real-time radio alerts and working cooperatively instead of competing.' },
    ],
    formulas: [
      { label: 'Quick Agency Matcher', expression: 'Pipes & Power Lines → NSCDC  |  Highways & Crash Rescue → FRSC  |  Flames & Trapped Victims → Fire Service', notes: 'All three can be reached rapidly via **112** during emergencies!' },
    ],
    notes: [
      'Make way **immediately** when you hear a Fire Truck, Ambulance, or FRSC rescue siren—every delayed minute can cost a trapped human life!',
    ],
    sections: [
      {
        heading: 'How NSCDC Protects Everyday Communities',
        paragraphs: [
          'Led by the **Commandant-General**, NSCDC stops vandals stripping copper cables or oil pipelines (**anti-vandalism**), monitors registered private guard companies so untrained thugs cannot wear uniforms, supports safe **schools**, and assists **NEMA** during floods.',
        ],
      },
      {
        heading: 'FRSC & Fire Service Life-Saving Duties',
        paragraphs: [
          '**FRSC** (led by the **Corps Marshal**) enforces roadworthiness, conducts speed-limit checks, runs safety clubs inside schools, and rushes highway crash victims to clinics. **Fire Service** deploys water/foam tenders, inspects market extinguishers, and rescues people from collapsed buildings or flooded pits.',
        ],
      },
    ],
    typesList: [
      { name: 'NSCDC (Civil Defence)', description: 'Guards pipelines, transformers, rail lines; regulates private security; civil protection.' },
      { name: 'FRSC (Road Safety)', description: 'Highways, licences, seatbelts, breathalysers, crash clearance & rescue.' },
      { name: 'Federal / State Fire Service', description: 'Firefighting, smoke rescue, hydrant checks, fire-prevention audits.' },
      { name: 'Other Sister Agencies', description: 'NDLEA (drugs), Customs (borders), Immigration (passports), EFCC (fraud).' },
    ],
    characteristics: [
      'Each agency holds a sharp legal specialty avoiding wasteful duplication.',
      'All prioritize saving human lives above chasing blame.',
      'Wear distinct uniforms and badges so citizens identify them easily.',
      'Partner closely during festive holidays and major public emergencies.',
    ],
    advantages: [
      'Specialized training handles fires, crashes, and vandals faster.',
      'Reduces road deaths through consistent seatbelt and speed advocacy.',
      'Protects vital power, water, and transport networks from sabotage.',
    ],
    disadvantages: [
      'Traffic jams blocking fire trucks tragically slow life-saving rescue.',
      'Vandalizing public cables blacks out entire towns and hospitals.',
    ],
    table: {
      title: 'NSCDC vs FRSC vs Fire Service',
      headers: ['Agency', 'Full Name', 'Head Title', 'Core Duties'],
      rows: [
        ['NSCDC', 'Nigeria Security & Civil Defence Corps', 'Commandant-General', 'Protect pipelines/cables, license guards, aid disasters'],
        ['FRSC', 'Federal Road Safety Corps', 'Corps Marshal', 'Highway safety, licences, crash rescue'],
        ['Fire Service', 'Federal / State Fire Service', 'Controller-General', 'Fight fires, rescue trapped victims, safety audits'],
      ],
    },
    diagram: {
      title: 'Teamwork at a Tanker Highway Crash',
      ascii: '     [FRSC] ---- Clear road, redirect traffic & aid injured\n     [FIRE] ---- Spray foam to extinguish/prevent tanker fire\n     [NPF / NSCDC] -> Secure perimeter & stop fuel scooping!',
      description: 'Coordinated sister agencies stop secondary explosions and save maximum lives together.',
    },
    workedExamples: [
      {
        problem: 'Match each emergency to the primary lead agency: (a) a blazing shop inside Balogun Market, (b) vandals cutting electricity transformer cables, (c) a bus collision on the Lagos–Ibadan Expressway.',
        steps: [
          'Blazing market shop → **Fire Service**.',
          'Electricity cable vandalism → **NSCDC** (alongside NPF).',
          'Expressway bus crash → **FRSC** (rescue & traffic control).',
        ],
        answer: '(a) Fire Service; (b) NSCDC; (c) FRSC.',
      },
    ],
    keyPoints: [
      'NSCDC protects critical public infrastructure and licenses private security firms.',
      'FRSC enforces road safety, issues licences, and rescues crash victims.',
      'Fire Service puts out fires, audits safety, and saves trapped lives—never block sirens!',
    ],
    topicSummary: 'NSCDC, FRSC, and Fire Service provide specialized civil protection across infrastructure, highways, and fire rescue.',
    practiceQuestions: [
      { question: 'Which agency specifically protects public pipelines, rail tracks, and power cables from vandalism?', options: ['FRSC', 'NSCDC', 'NAFDAC', 'JAMB'], answer: 'NSCDC', explanation: 'NSCDC’s core mandate includes safeguarding critical national infrastructure.' },
      { question: 'What does FRSC stand for?', options: ['Federal Rescue Ship Corps', 'Federal Road Safety Corps', 'Fire Rescue Service Centre', 'Finance Regulatory Security Council'], answer: 'Federal Road Safety Corps', explanation: 'FRSC leads road safety, licences, and highway rescue in Nigeria.' },
      { question: 'Who heads the Federal Road Safety Corps?', options: ['Inspector-General', 'Corps Marshal', 'Chief Justice', 'Governor'], answer: 'Corps Marshal', explanation: 'The Corps Marshal serves as national chief executive of FRSC.' },
      { question: 'What should motorists do immediately upon hearing a Fire Service siren?', options: ['Race beside it', 'Pull over safely to clear the lane', 'Block the road', 'Park on the junction'], answer: 'Pull over safely to clear the lane', explanation: 'Clearing space saves precious minutes during active fires.' },
      { question: 'Which agency regulates and licenses private security guard companies in Nigeria?', options: ['NSCDC', 'FRSC', 'SON', 'CBN'], answer: 'NSCDC', explanation: 'NSCDC vets, registers, and supervises private guard firms.' },
      { question: 'Why should citizens NEVER scoop fuel from a fallen tanker?', options: ['Fuel stains clothes', 'One tiny spark triggers a fatal inferno explosion', 'Traffic slows down', 'Costs too much'], answer: 'One tiny spark triggers a fatal inferno explosion', explanation: 'Fuel vapours ignite explosively, causing catastrophic mass casualties.' },
    ],
  },
];
