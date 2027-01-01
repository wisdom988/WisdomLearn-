import type {ExtraSubjectTopic} from '../../types';

export const SECURITY_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-security-t2-s9',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'Second Term',
    order: 9,
    title: 'Security Agencies & Emergency Response',
    summary: 'Connecting Nigeria’s wider security ecosystem—police, civil defence, armed forces, fire, emergency, and health responders—into calm coordinated action.',
    readMinutes: 9,
    introduction:
      'When a flood hits a town, a fire sweeps a market, or a major highway crash blocks traffic, **no single uniform solves everything alone**. Smooth **emergency response** links specialized agencies, hospitals, and alert citizens quickly.',
    definitions: [
      { term: 'Security Agency', meaning: 'Lawfully established government body mandated to safeguard citizens, borders, resources, or public peace.' },
      { term: 'Emergency Response', meaning: 'Fast, organized action during sudden crises to **save lives, limit damage, and restore order**.' },
      { term: 'First Responder', meaning: 'Trained professional (police, FRSC, paramedic, firefighter) arriving first on the crisis scene.' },
      { term: 'Emergency Call Centre', meaning: 'Unified dispatch hub (**112**) routing urgent distress calls immediately to the nearest response unit.' },
      { term: 'Triage', meaning: 'Medical sorting during mass emergencies prioritizing **most life-threatening injuries first**.' },
      { term: 'Prank Call', meaning: 'Fake joke call to **112** wasting precious dispatcher time and risking real lives—strictly illegal!' },
    ],
    formulas: [
      { label: 'Clear 112 Emergency Call Script', expression: 'Exact Location/Landmark  +  Type of Emergency  +  Number Hurt / Trapped  +  Stay on Line', notes: 'Give clear calm facts—never hang up before the dispatcher confirms!' },
    ],
    notes: [
      'NEVER make **prank/joke calls to 112**—while a phone line handles a fake joke, someone experiencing a real fire or heart attack could lose rescue minutes!',
    ],
    sections: [
      {
        heading: 'How Agencies Divide Responsibilities',
        paragraphs: [
          '**NPF** handles everyday crime; **NSCDC** guards infrastructure; **FRSC** clears highway crashes; **Fire Service** fights flames; **NEMA/SEMA** coordinates disaster relief; **Armed Forces** defend sovereignty; **DSS** gathers internal intelligence; and **Immigration/Customs** monitor borders.',
        ],
      },
      {
        heading: 'Role of Alert Ordinary Citizens',
        paragraphs: [
          'Bystanders should **keep rescue lanes wide clear** (never crowd around filming victims for social media!), share clear truthful landmarks with **112**, protect fallen people from traffic, and cooperate with uniformed officers.',
        ],
      },
    ],
    typesList: [
      { name: 'Internal Law & Order', description: 'NPF, DSS (intelligence), NSCDC (infrastructure), NDLEA (drugs).' },
      { name: 'Border & Economic Security', description: 'Nigerian Customs Service, Immigration Service, EFCC.' },
      { name: 'External Defence', description: 'Nigerian Army, Nigerian Navy, Nigerian Air Force.' },
      { name: 'Disaster & Rescue', description: 'NEMA, SEMA, Fire Service, FRSC, Ambulance / Red Cross.' },
    ],
    characteristics: [
      'Every agency works inside clear constitutional boundaries.',
      'Unified communication saves crucial “golden hour” rescue time.',
      'Accurate calm reporting beats chaotic screaming.',
      'Zero room for filming helpless victims instead of helping safely.',
    ],
    advantages: [
      'Faster rescue multiplies survival rates after crashes and fires.',
      'Prevents overlapping confusion across responders.',
      'Strengthens citizen confidence in lawful national protection.',
    ],
    disadvantages: [
      'Curiosity crowds filming accidents block ambulances fatally.',
      'False social media rumours trigger dangerous panic.',
    ],
    table: {
      title: 'Quick Reference: Nigeria’s Core Security & Rescue Agencies',
      headers: ['Acronym', 'Primary Focus'],
      rows: [
        ['NPF', 'Crime prevention, arrests & internal peace'],
        ['NSCDC', 'Critical infrastructure & private guard regulation'],
        ['FRSC', 'Road safety, licences & crash rescue'],
        ['NEMA / SEMA', 'Flood, fire & disaster relief coordination'],
        ['EFCC / NDLEA', 'Financial/cyber fraud  |  Illegal drugs'],
        ['Immigration / Customs', 'Passports/borders  |  Goods tariffs & anti-smuggling'],
      ],
    },
    diagram: {
      title: 'Emergency Dispatch Flow via 112',
      ascii: '[Alert Citizen sees crisis] --(Calls 112)--> [Emergency Hub]\n                                                   |\n                 +-----------------+---------------+----------------+\n                 v                 v                                v\n            [Fire Service]    [FRSC / Med]                    [NPF / NSCDC]',
      description: 'One easy-to-remember free number dispatches multiple tailored rescue teams simultaneously.',
    },
    workedExamples: [
      {
        problem: 'A classmate faints and stops responding on a busy bridge, while two strangers pull out phones to livestream it. What right actions should you take?',
        steps: [
          'Ask onlookers firmly to **step back to allow fresh air and clear space**.',
          'Call **112 / adult nearby** giving exact bridge landmark and condition.',
          'Check gently for breathing while waiting for trained medics/ambulance.',
        ],
        answer: 'Clear the crowd for air, dial 112 with exact location details, alert adults, and avoid filming victims.',
      },
    ],
    keyPoints: [
      'Dial 112 calmly giving location, crisis type, and people hurt—never make prank calls.',
      'Never crowd or film accident victims; keep clear lanes for ambulances and fire trucks.',
      'Nigeria’s security agencies work together under distinct legal mandates.',
    ],
    topicSummary: 'Coordinated security agencies, alert citizens, and calm accurate 112 calls save lives when sudden emergencies strike.',
    practiceQuestions: [
      { question: 'What is the MOST important first detail to tell a 112 emergency dispatcher?', options: ['Your favourite food', 'Exact location and landmark of the emergency', 'Class timetable', 'Phone wallpaper'], answer: 'Exact location and landmark of the emergency', explanation: 'Responders cannot arrive quickly without exact location.' },
      { question: 'Which agency monitors goods entering/leaving borders and collects import duties?', options: ['Nigeria Customs Service', 'FRSC', 'NEMA', 'NAFDAC'], answer: 'Nigeria Customs Service', explanation: 'Customs manages cross-border goods and anti-smuggling.' },
      { question: 'Why is crowding around crash scenes to film videos harmful?', options: ['Drains battery', 'Blocks ambulances and wastes life-saving rescue seconds', 'Breaks shoes', 'Helps traffic'], answer: 'Blocks ambulances and wastes life-saving rescue seconds', explanation: 'Open clear space lets trained rescuers work rapidly.' },
      { question: 'Making fake joke calls to 112 is:', options: ['Funny hobby', 'Dangerous and illegal because it blocks real emergencies', 'Recommended test', 'Encouraged'], answer: 'Dangerous and illegal because it blocks real emergencies', explanation: 'Tying up emergency lines puts real lives in grave danger.' },
      { question: 'Which agency handles passports, visas, and international entry checkpoints?', options: ['Nigeria Immigration Service', 'Fire Service', 'SON', 'NDLEA'], answer: 'Nigeria Immigration Service', explanation: 'Immigration regulates lawful movement of persons across borders.' },
      { question: 'Sorting mass-casualty injuries so the most critical get care first is:', options: ['Triage', 'Recidivism', 'Bail', 'Treason'], answer: 'Triage', explanation: 'Medical triage maximizes lives saved during major disasters.' },
    ],
  },
  {
    id: 'ng-security-t2-s10',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'Second Term',
    order: 10,
    title: 'Armed Forces & National Defence',
    summary: 'Understanding the constitutional mandate of the Nigerian Armed Forces—Army, Navy, and Air Force—defending territorial integrity by land, sea, and air.',
    readMinutes: 9,
    introduction:
      'Every independent nation relies on disciplined men and women guarding its borders on **land, sea, and sky**. Nigeria’s **Armed Forces** protect national sovereignty and support international peacekeeping around the world!',
    definitions: [
      { term: 'Armed Forces', meaning: 'Nigeria’s military defence services defending sovereignty: **Army, Navy, and Air Force**.' },
      { term: 'Commander-in-Chief', meaning: 'Under the Nigerian Constitution, the **elected President** serves as Commander-in-Chief of the Armed Forces.' },
      { term: 'Territorial Integrity', meaning: 'Keeping Nigeria’s land borders, coastal waters, and airspace secure from foreign attack or illegal occupation.' },
      { term: 'Peacekeeping', meaning: 'International missions (UN, AU, ECOWAS) where Nigerian troops help restore peace in war-torn nations.' },
      { term: 'Civilian Supremacy', meaning: 'Democratic principle that the military obeys elected **civilian government** and the Constitution.' },
      { term: 'Nigerian Defence Academy (NDA)', meaning: 'Premier military university in Kaduna training young officers for the Army, Navy, and Air Force.' },
    ],
    formulas: [
      { label: 'Three Branches of Defence', expression: 'Army (Land)  +  Navy (Sea & Rivers)  +  Air Force (Sky / Airspace)  =  Total Sovereignty', notes: 'All three coordinate under the Chief of Defence Staff (CDS).' },
    ],
    notes: [
      'A proud Nigerian heritage: Nigerian troops served bravely as **peacekeepers** across Sierra Leone, Liberia, Congo, and Darfur under **ECOMOG, AU, and UN** banners!',
    ],
    sections: [
      {
        heading: 'Distinct Missions of Each Military Branch',
        paragraphs: [
          'The **Nigerian Army** defends land borders, defeats insurgency, and restores calm when lawfully summoned. The **Nigerian Navy** patrols coastal waters, fights sea piracy, and guards maritime oil assets. The **Nigerian Air Force** defends airspace, delivers rapid airlift relief, and conducts reconnaissance.',
        ],
      },
      {
        heading: 'Respecting Democracy and Ordinary Citizens',
        paragraphs: [
          'In healthy democracies, **soldiers serve the Constitution**—never seizing power illegally. Respecting human rights, protecting innocent civilians during operations, and obeying civilian courts earn lasting public honour.',
        ],
      },
    ],
    typesList: [
      { name: 'Nigerian Army', description: 'Land defence led by the Chief of Army Staff (COAS).' },
      { name: 'Nigerian Navy', description: 'Maritime/sea defence led by the Chief of Naval Staff (CNS).' },
      { name: 'Nigerian Air Force (NAF)', description: 'Airspace defence & airlift led by the Chief of Air Staff (CAS).' },
      { name: 'Defence Headquarters', description: 'Coordinates joint operations under the Chief of Defence Staff (CDS).' },
    ],
    characteristics: [
      'Sworn strictly to defend Nigeria’s Constitution and elected government.',
      'Highly disciplined chain of command and specialized training.',
      'Supports civil authorities during extreme floods or insurrections.',
      'Zero ethnic favouritism—recruits represent every Nigerian state.',
    ],
    advantages: [
      'Protects national independence, trade sea-lanes, and peaceful skies.',
      'Delivers rapid emergency relief helicopters during severe floods.',
      'Promotes proud Nigerian unity through national peacekeeping service.',
    ],
    disadvantages: [
      'Maintaining modern defence equipment demands huge national budgets.',
      'Soldiers must avoid heavy-handed conduct around unarmed civilians.',
    ],
    table: {
      title: 'Three Arms of the Nigerian Armed Forces',
      headers: ['Branch', 'Domain', 'Head Title', 'Core Duties'],
      rows: [
        ['Nigerian Army', 'Land', 'Chief of Army Staff (COAS)', 'Land borders, anti-insurgency, peacekeeping'],
        ['Nigerian Navy', 'Sea / Rivers', 'Chief of Naval Staff (CNS)', 'Coastline patrol, anti-piracy, maritime security'],
        ['Nigerian Air Force', 'Airspace', 'Chief of Air Staff (CAS)', 'Sky defence, airlift relief, surveillance'],
      ],
    },
    diagram: {
      title: 'Democratic Command Chain',
      ascii: '[President — Commander-in-Chief (Civilian)]\n                     |\n           [Chief of Defence Staff]\n        /            |            \\\n     [ARMY]        [NAVY]      [AIR FORCE]\n     (Land)        (Sea)         (Air)',
      description: 'Civilian leadership guides all three specialized defence branches under constitutional law.',
    },
    workedExamples: [
      {
        problem: 'Oil tankers off the Niger Delta coast face threats from sea pirates. Which branch of the Armed Forces holds primary responsibility?',
        steps: [
          'Check domain: **coastal ocean waters and maritime shipping lanes**.',
          'The **Nigerian Navy** specializes in guarding sea lanes and defeating piracy.',
        ],
        answer: 'The Nigerian Navy (supported jointly by Air Force aerial surveillance when needed).',
      },
    ],
    keyPoints: [
      'Nigeria’s Armed Forces consist of the Army (land), Navy (sea), and Air Force (air).',
      'The elected President serves constitutionally as Commander-in-Chief.',
      'Military defence obeys civilian democracy and aids peacekeeping and disaster airlift.',
    ],
    topicSummary: 'The Army, Navy, and Air Force defend Nigeria’s land, sea, and skies under constitutional civilian leadership.',
    practiceQuestions: [
      { question: 'Who serves as Commander-in-Chief of the Nigerian Armed Forces?', options: ['Chief Justice', 'The President of Nigeria', 'Inspector-General of Police', 'Senate Clerk'], answer: 'The President of Nigeria', explanation: 'The Constitution vests supreme command in the elected President.' },
      { question: 'Which branch defends Nigeria’s coastal waters against sea piracy?', options: ['Nigerian Army', 'Nigerian Navy', 'FRSC', 'NSCDC'], answer: 'Nigerian Navy', explanation: 'The Navy patrols oceans, waterways, and maritime trade lanes.' },
      { question: 'The officer coordinating Army, Navy, and Air Force jointly is the:', options: ['DPO', 'Chief of Defence Staff (CDS)', 'Corps Marshal', 'Governor'], answer: 'Chief of Defence Staff (CDS)', explanation: 'The CDS oversees joint Defence Headquarters operations.' },
      { question: 'Where is Nigeria’s premier officer-training military university (NDA) located?', options: ['Kaduna', 'Warri', 'Uyo', 'Akure'], answer: 'Kaduna', explanation: 'The Nigerian Defence Academy is based in Kaduna.' },
      { question: 'Nigerian troops helping restore peace abroad under UN/AU missions perform:', options: ['Piracy', 'Peacekeeping', 'Smuggling', 'Vandalism'], answer: 'Peacekeeping', explanation: 'Nigeria has a proud legacy in international peacekeeping.' },
      { question: 'Under democracy, the Armed Forces must always obey:', options: ['Street gangs', 'The Constitution and elected civilian authority', 'Fake social posts', 'Foreign firms'], answer: 'The Constitution and elected civilian authority', explanation: 'Civilian supremacy upholds democratic freedom.' },
    ],
  },
  {
    id: 'ng-security-t2-s11',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'Second Term',
    order: 11,
    title: 'Emergency Management (NEMA & SEMA)',
    summary: 'Understanding how NEMA, SEMA, and local communities prepare for, respond to, and recover from floods, fires, epidemics, and building collapses.',
    readMinutes: 9,
    introduction:
      'Every rainy season, rising river waters displace families—yet smart **preparedness saves thousands of lives!** **NEMA** (national) and **SEMA** (state) coordinate relief food, rescue boats, safe shelters, and early-warning alerts across Nigeria.',
    definitions: [
      { term: 'Disaster', meaning: 'Serious natural or human-made disruption (flood, building collapse, drought, inferno) overwhelming normal local coping capacity.' },
      { term: 'NEMA', meaning: '**National Emergency Management Agency**—federal body coordinating disaster preparedness, rescue, and relief nationwide.' },
      { term: 'SEMA', meaning: '**State Emergency Management Agency**—state-level counterpart acting rapidly within each Nigerian state.' },
      { term: 'Evacuation', meaning: 'Orderly safe movement of residents **away from danger zones** (flooded riverbanks, burning halls) to designated safe shelters.' },
      { term: 'Early Warning', meaning: 'Timely official forecasts (e.g., **NiMet** rain alerts or dam release warnings) giving families time to relocate safely.' },
      { term: 'Go-Bag / Emergency Kit', meaning: 'Ready small waterproof pack holding drinking water, torch, whistle, spare clothes, medicines, and copies of IDs.' },
    ],
    formulas: [
      { label: 'Four-Phase Disaster Management Cycle', expression: 'Mitigation (Reduce Risk)  →  Preparedness (Plan/Drill)  →  Response (Rescue)  →  Recovery (Rebuild)', notes: 'Preparing BEFORE disaster strikes saves far more lives than scrambling afterward!' },
    ],
    notes: [
      'A strict flood rule: **“Turn Around, Don’t Drown!”** Never walk or drive through rushing murky floodwater—even knee-deep fast currents sweep people away!',
    ],
    sections: [
      {
        heading: 'Natural vs Human-Made Disasters',
        paragraphs: [
          '**Natural disasters** include river floods, heavy windstorms, droughts, and coastal erosion. **Human-made disasters** include market fires from bad wiring, **building collapses** from poor cement, tanker explosions, and oil spills.',
        ],
      },
      {
        heading: 'What to Do During a Flood Alert',
        paragraphs: [
          'Move important school certificates and electronics to **higher shelves**, turn off **main electricity breakers** before water enters sockets, pack a lightweight **go-bag**, obey official **evacuation routes**, and boil/treat dubious post-flood water.',
        ],
      },
    ],
    typesList: [
      { name: 'Mitigation', description: 'Dredging drains, enforcing building codes, avoiding flood-plain construction.' },
      { name: 'Preparedness', description: 'School drills, packed go-bags, NiMet weather alerts, stocked relief hubs.' },
      { name: 'Emergency Response', description: 'Boats, search-and-rescue, first aid, IDP shelter camps, clean water trucks.' },
      { name: 'Recovery', description: 'Rebuilding damaged clinics/schools, trauma support, restoring power.' },
    ],
    characteristics: [
      'NEMA coordinates nationally; SEMA leads inside each state; LEMA at LGAs.',
      'Partners closely with **Nigerian Red Cross**, Fire Service, and Armed Forces.',
      'Focuses on vulnerable groups first—children, elders, pregnant mothers, disabled.',
      'Transparent relief distribution stops hoarding or diversion.',
    ],
    advantages: [
      'Cuts preventable deaths during seasonal floods and collapses.',
      'Restores shelter, food, and clean drinking water quickly to displaced families.',
      'Teaches communities lifelong resilience habits.',
    ],
    disadvantages: [
      'Ignoring early warnings delays evacuation until roads disappear.',
      'Dumping waste into gutters multiplies flood severity.',
    ],
    table: {
      title: 'Disaster Management Levels in Nigeria',
      headers: ['Level', 'Agency', 'Key Role'],
      rows: [
        ['Federal', 'NEMA', 'National policy, major disasters, relief stock'],
        ['State', 'SEMA', 'Statewide rapid alerts, shelters & evacuation'],
        ['Local Govt', 'LEMA', 'Community ward awareness & first local aid'],
        ['Weather Partner', 'NiMet', 'Forecasts heavy rainfall & storm warnings'],
      ],
    },
    diagram: {
      title: 'The Continuous Disaster Cycle',
      ascii: '     [MITIGATION] --------> [PREPAREDNESS]\n          ^                       |\n          |                       v\n      [RECOVERY] <----------- [RESPONSE]',
      description: 'Every recovery teaches smarter lessons that reduce harm before the next emergency.',
    },
    workedExamples: [
      {
        problem: 'Heavy rainfall warnings predict flash flooding in a low-lying street tonight. List 3 smart family preparations BEFORE darkness falls.',
        steps: [
          'Elevate **important documents, drugs, and chargers** in sealed waterproof bags high off the floor.',
          'Switch off **lower floor electrical appliances/breakers** if water approaches.',
          'Pack a small **go-bag** (torch, water, whistle, dry clothes) and plan an **uphill evacuation route**.',
        ],
        answer: 'Waterproof/elevate documents, shut off main power safely if flooding starts, and prepare a go-bag plus uphill exit route.',
      },
    ],
    keyPoints: [
      'NEMA manages emergencies nationally; SEMA manages them at state level.',
      'Four disaster phases: Mitigation, Preparedness, Response, Recovery.',
      'Never walk or drive into fast murky floodwater — “Turn Around, Don’t Drown!”',
    ],
    topicSummary: 'Proactive mitigation, early warnings, packed go-bags, and NEMA/SEMA coordination turn sudden disasters into survivable emergencies.',
    practiceQuestions: [
      { question: 'What does NEMA stand for?', options: ['National Education Monitoring Act', 'National Emergency Management Agency', 'Nigerian Electrical Maintenance Authority', 'Northern Export Market Association'], answer: 'National Emergency Management Agency', explanation: 'NEMA leads national disaster preparedness, relief, and response.' },
      { question: 'Which agency serves as NEMA’s counterpart inside each Nigerian state?', options: ['SEMA', 'CBN', 'NAFDAC', 'SON'], answer: 'SEMA', explanation: 'State Emergency Management Agencies act directly inside states.' },
      { question: 'Building collapses caused by substandard cement are classed as:', options: ['Natural disasters', 'Human-made disasters', 'Sports accidents', 'Harmless wear'], answer: 'Human-made disasters', explanation: 'Poor construction and neglect create preventable human-made hazards.' },
      { question: 'Which habit is SAFEST during flash floods?', options: ['Wade quickly through fast deep murky water', 'Move to higher ground and avoid flowing water', 'Plug in wet sockets', 'Stand near cracked mud walls'], answer: 'Move to higher ground and avoid flowing water', explanation: 'Even shallow fast floodwater sweeps cars and hides open drains.' },
      { question: 'Which four phases form the complete Disaster Management Cycle?', options: ['Buy, Sell, Tax, Save', 'Mitigation, Preparedness, Response, Recovery', 'Sleep, Eat, Run, Rest', 'Start, Rush, Stop, Hide'], answer: 'Mitigation, Preparedness, Response, Recovery', explanation: 'Each phase prepares safer communities before, during, and after crisis.' },
      { question: 'A small waterproof emergency pack holding torch, water, whistle, and IDs is a:', options: ['Go-bag / Emergency kit', 'Ledger', 'Invoice', 'Passport book'], answer: 'Go-bag / Emergency kit', explanation: 'Go-bags speed up calm evacuation within seconds.' },
    ],
  },
  {
    id: 'ng-security-t2-s12',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'Second Term',
    order: 12,
    title: 'Crowd Safety & Stampede Prevention',
    summary: 'Practising smart survival habits in dense stadiums, markets, concerts, and religious gatherings to avoid crushes and deadly stampedes.',
    readMinutes: 8,
    introduction:
      'Joyful concerts, packed football stadiums, and festive food distributions turn tragic in **seconds** if panicked crowds shove toward one narrow gate! Knowing **crowd safety rules** protects your breath, feet, and exit options.',
    definitions: [
      { term: 'Stampede (Crowd Crush)', meaning: 'Deadly surge where frightened or pushing crowds press densely against exits or fallen people, blocking breathing.' },
      { term: 'Crowd Density', meaning: 'Number of people packed into one square metre—once people touch shoulder-to-shoulder continuously, **crush danger is HIGH**!' },
      { term: 'Bottleneck', meaning: 'Narrow doorway, staircase, or single half-locked gate trapping thousands moving out at once.' },
      { term: 'Exit Reconnaissance', meaning: 'Calm habit of spotting **at least TWO separate exits** upon entering any hall, stadium, or market.' },
      { term: 'Boxer Stance', meaning: 'Holding **forearms raised defensively in front of your chest** to keep vital breathing room around lungs during dense pushing.' },
      { term: 'Crowd Marshal / Steward', meaning: 'Trained staff guiding smooth calm queues, keeping aisles clear, and unlocking every emergency exit.' },
    ],
    formulas: [
      { label: 'Survival Rule Inside Surging Crowds', expression: 'Move Diagonally Toward Edges  +  Keep Hands Up Protecting Chest  +  Stay On Your Feet!', notes: 'NEVER bend down to pick up a dropped shoe or phone inside a rushing crowd!' },
    ],
    notes: [
      'A life-saving reminder: **leave BEFORE the very last minute rush** when stadiums or concerts end—even waiting 10 calm minutes inside or exiting early avoids narrow bottlenecks!',
    ],
    sections: [
      {
        heading: 'How to Stay Safe in Packed Events',
        paragraphs: [
          'Wear **closed sturdy lace-up shoes** (never loose slippers!), **stay near outer edges** rather than the centre crush, agree on a **family meeting landmark** in case phones lose signal, and **leave immediately** if people start gasping or losing balance.',
        ],
      },
      {
        heading: 'Organizers’ Duties Against Stampedes',
        paragraphs: [
          'Event hosts must **cap ticket numbers**, unlock **ALL wide outward-opening exits**, keep aisles completely free of chairs/generators, provide **barriers & calm queue marshals**, and place visible **first-aid tents** with clean water.',
        ],
      },
    ],
    typesList: [
      { name: 'Pre-Event Precautions', description: 'Sturdy shoes, full phone charge, agreed meeting spot, spotting 2 exits.' },
      { name: 'During Dense Crowd', description: 'Hands up guarding chest (boxer stance), step with the flow, edge diagonally out.' },
      { name: 'If Someone Falls', description: 'If able safely, pull them up immediately; if you fall, curl tightly on your side protecting head/chest.' },
      { name: 'Venue Safety Signs', description: 'Clear glowing green EXIT arrows, unlocked panic bars, trained ushers.' },
    ],
    characteristics: [
      'Most stampedes kill by **chest compression (suffocation)**, not just trampling.',
      'Moving **diagonally outward** beats pushing backward against the surge.',
      'Clear calm announcements halt panic far faster than shouting.',
      'One unlocked spare gate cuts exit time dramatically.',
    ],
    advantages: [
      'Lets families enjoy concerts, markets, and matches confidently.',
      'Stops preventable mass-casualty tragedies during public queues.',
      'Promotes orderly respectful queuing habits nationwide.',
    ],
    disadvantages: [
      'Pushing to be “first at the gate” sparks deadly domino falls.',
      'Loose slippers trip wearers instantly inside dense exits.',
    ],
    table: {
      title: 'Stampede Danger Signs vs Smart Actions',
      headers: ['Situation', 'Smart Safe Action', 'Fatal Mistake'],
      rows: [
        ['Entering crowded hall', 'Note 2+ wide exits immediately', 'Walk straight to centre blind'],
        ['People start pushing', 'Hands up protecting chest; move diagonally out', 'Push backward fighting the wave'],
        ['Phone/shoe drops', 'Leave it — keep moving upright!', 'Bend down into rushing feet'],
        ['After event ends', 'Exit slightly early or wait calmly for rush to clear', 'Sprint into jammed narrow gate'],
      ],
    },
    diagram: {
      title: 'Escaping a Crowd Surge Diagonally',
      ascii: '   [Exit / Safe Side] <-- Move DIAGONALLY out!\n         ^\n        /  (Boxer stance arms guarding ribs)\n   >>> >>> CROWD PUSH FLOW >>> >>>',
      description: 'Never fight straight backward—drift calmly sideways and forward toward the outer wall or nearest exit.',
    },
    workedExamples: [
      {
        problem: 'While exiting a packed stadium match, Musa’s sandal slips off and the crowd behind presses heavily forward. What should Musa do?',
        steps: [
          '**DO NOT bend down** to grab the sandal—bending in dense surges leads to instant trampling or crush.',
          'Raise forearms across chest (**boxer stance**) to protect lung space.',
          'Drift calmly **diagonally toward the open outer rail/exit** and report loss after reaching safety.',
        ],
        answer: 'Abandon the sandal, keep upright with arms guarding your chest, and angle diagonally out of the crowd flow.',
      },
    ],
    keyPoints: [
      'Always spot at least two exits on arrival and wear sturdy closed shoes.',
      'In heavy pushing, protect your chest with raised arms and angle diagonally to the edge.',
      'NEVER bend down for dropped items inside a rushing crowd.',
    ],
    topicSummary: 'Spotting exits early, steady boxer-stance breathing, sturdy shoes, and diagonal escape prevent deadly crowd crushes and stampedes.',
    practiceQuestions: [
      { question: 'What should you ALWAYS locate right after entering a crowded stadium or hall?', options: ['Loudest speaker', 'At least two separate exit gates', 'Darkest corner', 'Slippery stairs'], answer: 'At least two separate exit gates', explanation: 'Knowing alternate exits avoids getting trapped in one bottleneck.' },
      { question: 'Why should you NEVER bend down to pick up a dropped phone inside a rushing crowd?', options: ['Battery drains', 'You will be knocked down and crushed/trampled', 'Screen cracks', 'Security fines you'], answer: 'You will be knocked down and crushed/trampled', explanation: 'Staying upright saves your life—property can always be replaced.' },
      { question: 'Holding forearms raised in front of your chest during a dense surge helps:', options: ['Look angry', 'Protect breathing room for your lungs and ribs', 'Push faster', 'Stop sweating'], answer: 'Protect breathing room for your lungs and ribs', explanation: 'Crowd crushes suffocate victims if ribs cannot expand.' },
      { question: 'Which direction should you move inside a pressing crowd?', options: ['Straight backward against everyone', 'Diagonally sideways toward outer edges/exits', 'Spin in circles', 'Sit flat on floor'], answer: 'Diagonally sideways toward outer edges/exits', explanation: 'Drifting with the flow diagonally clears dense pressure safely.' },
      { question: 'Which footwear is SAFEST for attending packed outdoor festivals?', options: ['Loose worn flip-flops', 'Sturdy laced closed shoes/trainers', 'High slippery heels', 'Barefoot'], answer: 'Sturdy laced closed shoes/trainers', explanation: 'Secure closed shoes prevent tripping and toe crushes.' },
      { question: 'A narrow doorway forcing huge crowds slowly through one spot is a:', options: ['Assembly point', 'Bottleneck', 'Marshal', 'Triage'], answer: 'Bottleneck', explanation: 'Bottlenecks create dangerous compression during rapid exits.' },
    ],
  },
  {
    id: 'ng-security-t2-s13',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'Second Term',
    order: 13,
    title: 'Observing & Reporting Crimes Safely',
    summary: 'Training calm factual observation (5W+1H, suspect/vehicle clues) and confidential safe crime reporting without playing hero.',
    readMinutes: 9,
    introduction:
      'Think like a sharp detective—**from a safe distance!** One calm witness who notes a **licence plate, shirt colour, and escape direction** helps police solve crimes far faster than twenty panicked onlookers guessing wildly.',
    definitions: [
      { term: 'Observation', meaning: 'Paying calm, sharp, factual attention to details (time, place, clothing, vehicle) without intervening dangerously.' },
      { term: 'Eyewitness Report', meaning: 'Accurate account shared with trusted authorities describing **only what you truly saw or heard**.' },
      { term: '5W + 1H Rule', meaning: 'Complete report facts: **Who, What, Where, When, Why (if clear), and How**.' },
      { term: 'Anonymous Tip', meaning: 'Sharing crime clues confidentially (e.g., via trusted hotline) without revealing your name publicly.' },
      { term: 'Chain of Evidence', meaning: 'Preserving untouched crime scenes and clues so police and courts trust their accuracy.' },
      { term: 'False Accusation', meaning: 'Blaming an innocent person without real proof—unlawful and deeply destructive!' },
    ],
    formulas: [
      { label: 'Complete Witness Clue Checklist', expression: 'Time & Exact Place  +  Vehicle (Make / Colour / Plate)  +  Suspect Features  +  Direction Fled', notes: 'Write notes down quietly **right away** while memory is fresh!' },
    ],
    notes: [
      'Your **safety ALWAYS comes first!** **Never chase armed robbers, grab weapons, or confront dangerous gangs alone**—observe discreetly and report promptly!',
    ],
    sections: [
      {
        heading: 'How to Describe People & Vehicles Clearly',
        paragraphs: [
          'Observe top-to-bottom calmly: **height & build**, **distinctive clothing** (cap, jacket colour, shoes), **voice/accent**, **scars or tattoos**; for cars: **colour, body type (saloon/bus/okada), plate number, stickers, dents**, and **escape road**.',
        ],
      },
      {
        heading: 'Protecting Physical Evidence',
        paragraphs: [
          'Do **NOT** touch dropped tools, broken locks, or footprints before police arrive—your fingerprints can spoil investigations! Keep bystanders respectfully back outside the scene.',
        ],
      },
    ],
    typesList: [
      { name: 'Emergency Live Report', description: 'Immediate **112** or station call while danger unfolds.' },
      { name: 'Written Station Statement', description: 'Calm signed factual summary given with parent/guardian present for minors.' },
      { name: 'Anonymous / Confidential Tip', description: 'Passing patterns discreetly to protect witness safety.' },
      { name: 'Digital Evidence', description: 'Unedited screenshots, timestamps, or CCTV clips handed cleanly to investigators.' },
    ],
    characteristics: [
      'Separates solid facts from rumours or exaggerated gossip.',
      'Minors give formal statements **with a parent or guardian present**.',
      'Quick notes prevent memory fading or mixing details later.',
      'Prioritizes witness survival above heroic confrontation.',
    ],
    advantages: [
      'Helps law enforcement catch real culprits and recover stolen goods.',
      'Protects innocent suspects from mistaken mob accusations.',
      'Strengthens safer, more watchful communities.',
    ],
    disadvantages: [
      'Spreading witness details on loud social media alerts criminals to flee.',
      'Exaggerating guesses corrupts court credibility.',
    ],
    table: {
      title: 'Sharp Factual Clues vs Vague Useless Reports',
      headers: ['Detail Type', 'Vague Report (Weak)', 'Clear Factual Report (Strong)'],
      rows: [
        ['Location', '“Near one market”', '“Outside Unity Bank ATM, Ring Road”'],
        ['Vehicle', '“One big fast car”', '“Silver Toyota Corolla, cracked rear light, plate KJA…”'],
        ['Direction', '“They ran away”', '“Escaped north toward Junction Bridge”'],
        ['Clothing', '“Normal dress”', '“Red polo shirt, dark jeans, black cap”'],
      ],
    },
    diagram: {
      title: 'Safe Witness Action Flow',
      ascii: '[Spot Crime] -> [Stay Hidden & SAFE — Don’t Chase!]\n                          |\n             [Note 5W+1H, Clothing, Plate, Time]\n                          |\n           [Report Quietly to Adult / 112 / Police]',
      description: 'Safe distance plus crisp notes turn alert citizens into invaluable partners for justice.',
    },
    workedExamples: [
      {
        problem: 'A student sees two men forcing open a parked car across the street during evening dusk. List the exact right actions.',
        steps: [
          'Stay safely inside a lit shop/gate—**do NOT shout or confront them**.',
          'Quietly note **exact location, time, men’s clothing colours, car make/plate**, and escape direction.',
          'Call **112 / alert a trusted adult/estate guard immediately** and keep details confidential.',
        ],
        answer: 'Stay safely hidden, quietly record key 5W+1H/vehicle details, and alert adults/112 immediately without confronting.',
      },
    ],
    keyPoints: [
      'Never chase armed suspects—observe safely from a distance.',
      'Use 5W+1H plus distinctive clothing, vehicle plates, and escape direction.',
      'Leave crime scenes untouched so genuine evidence stays preserved.',
    ],
    topicSummary: 'Calm observation, exact 5W+1H notes, untouched evidence, and confidential reporting help solve crimes safely.',
    practiceQuestions: [
      { question: 'What is the #1 rule when witnessing a dangerous crime in progress?', options: ['Chase the robber barefoot', 'Keep yourself safe and never confront armed suspects', 'Block their getaway car', 'Go livestream closely'], answer: 'Keep yourself safe and never confront armed suspects', explanation: 'Personal safety always outweighs chasing criminals.' },
      { question: 'Which formula lists complete core facts for a crime report?', options: ['DEAD CLIC', '5W + 1H (Who, What, Where, When, Why, How)', 'R.I.C.E.', 'ABC PRS'], answer: '5W + 1H (Who, What, Where, When, Why, How)', explanation: '5W+1H ensures investigators receive exact actionable facts.' },
      { question: 'Why should witnesses avoid touching dropped items at a crime scene?', options: ['Items are heavy', 'Preserves fingerprints and court evidence', 'Clothes get dusty', 'Saves time'], answer: 'Preserves fingerprints and court evidence', explanation: 'Touching objects contaminates forensic clues.' },
      { question: 'Which clue is MOST useful for police tracing a getaway vehicle?', options: ['“It moved fast”', '“Blue sedan with partial plate, heading west”', '“I heard loud horns”', '“It looked old”'], answer: '“Blue sedan with partial plate, heading west”', explanation: 'Colour, body type, plate characters, and escape road narrow searches.' },
      { question: 'Sharing clues confidentially without giving your name publicly is an:', options: ['Anonymous tip', 'Arrest warrant', 'Prank call', 'Public rant'], answer: 'Anonymous tip', explanation: 'Confidential channels protect honest witnesses from retaliation.' },
      { question: 'Who should accompany a minor giving a formal police statement?', options: ['Nobody ever', 'A parent, guardian, or trusted school authority', 'Strangers from outside', 'A rival classmate'], answer: 'A parent, guardian, or trusted school authority', explanation: 'Minors deserve adult protection and support during legal processes.' },
    ],
  },
  {
    id: 'ng-security-t2-s14',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'Second Term',
    order: 14,
    title: 'Preventing Kidnapping & Trafficking',
    summary: 'Recognizing lures used by abductors and human traffickers (fake jobs, gifts, online grooming), safety codes, and NAPTIP reporting channels.',
    readMinutes: 10,
    introduction:
      'Traffickers and kidnappers rarely wear scary masks—often they smile warmly offering **“a dream job abroad,” free transport, or expensive phone gifts!** Knowing their exact **tricks** keeps you and your loved ones firmly safe.',
    definitions: [
      { term: 'Kidnapping (Abduction)', meaning: 'Illegally seizing, transporting, or holding someone **against their will**—often demanding ransom or causing harm.' },
      { term: 'Human Trafficking', meaning: 'Recruiting, moving, or harbouring people through **lies, threats, or force** for unpaid labour, domestic abuse, or exploitation.' },
      { term: 'Luring / Grooming', meaning: 'Patiently winning a young person’s trust using flattery, fake love, money, or fake promises before trapping them.' },
      { term: 'NAPTIP', meaning: '**National Agency for the Prohibition of Trafficking in Persons**—Nigeria’s specialist agency rescuing victims and prosecuting traffickers.' },
      { term: 'Family Safety Code', meaning: 'Secret agreed **code word** parents give trusted relatives picking children up—if they don’t know the code, **DO NOT GO!**' },
      { term: 'Online Exploitation', meaning: 'Using fake social profiles to trap teens into secret meetups, private photos, or trafficking.' },
    ],
    formulas: [
      { label: 'Three Golden Anti-Trafficking Rules', expression: 'Verify Job / Travel Offers  +  Use Family Code Word  +  Zero Secret Meetups With Strangers', notes: 'If someone says *“Don’t tell your parents!”*, STOP IMMEDIATELY — tell your parents!' },
    ],
    notes: [
      'A classic **trafficking red flag**: anyone rushing you to **hand over your passport/phone**, promising huge pay for **zero skills**, or demanding **total secrecy from your family**!',
    ],
    sections: [
      {
        heading: 'How to Lower Kidnapping Risks Daily',
        paragraphs: [
          'Vary predictable walking routes occasionally when safe, **avoid isolated unlit roads**, always tell parents **exact destination + arrival time**, sit in safe registered transport parks (**never “one-chance” roadside unmarked cars!**), and avoid oversharing family wealth online.',
        ],
      },
      {
        heading: 'Common Traps Used by Traffickers',
        paragraphs: [
          '“My rich cousin needs a bright girl in Abuja/Europe to study while helping slightly,” fake **football trial agents** demanding travel fees, or online strangers gifting airtime and asking for **alone meetups**. Report suspicions straight to **NAPTIP** or police!',
        ],
      },
    ],
    typesList: [
      { name: 'Ransom Kidnapping', description: 'Abductions demanding urgent cash payments from frightened families.' },
      { name: 'Child Labour Trafficking', description: 'Deceiving rural/poor families with schooling lies then forcing unpaid hawking.' },
      { name: 'False Job / Travel Scams', description: 'Confiscating victims’ passports abroad to trap them in debt bondage.' },
      { name: '“One-Chance” Transport Traps', description: 'Criminal gangs posing as commercial buses robbing or abducting commuters.' },
    ],
    characteristics: [
      'Exploits hope, impatience, loneliness, or financial pressure.',
      'Isolates victims quickly from parents, phones, and documents.',
      'Strict secrecy is the trafficker’s sharpest weapon.',
      'Strictly punishable with long prison sentences under Nigerian law.',
    ],
    advantages: [
      'Awareness instantly exposes sweet-sounding lies before departure.',
      'Family code words neutralize fake pickup excuses.',
      'Using official parks and sharing routes slashes “one-chance” traps.',
    ],
    disadvantages: [
      'Victims rescued from trafficking face severe physical and emotional trauma.',
      'Shame sometimes stops families from reporting early missing persons.',
    ],
    table: {
      title: 'Trafficker Tricks vs Smart Protection',
      headers: ['Dangerous Trap', 'Red Flag', 'Safe Action'],
      rows: [
        ['Fake “Pickup” Stranger', 'Claims “Dad sent me” without code', 'Refuse! Stay at school; call Dad directly'],
        ['Too-Good-to-Be-True Job', 'High pay, no skills, “keep secret”', 'Verify independently with parents & NAPTIP'],
        ['Roadside Unmarked Taxi', 'No park number; strange route turn', 'Board ONLY registered parks; share plate'],
        ['Online Gift / Meetup', 'Asks for private alone meetup', 'Block immediately & alert trusted adult'],
      ],
    },
    diagram: {
      title: 'Family Code Word Safety Gate',
      ascii: '[Stranger offers ride claiming “Mum sent me”]\n                      |\n          “What is our secret code word?”\n             /                    \\\n       (Doesn’t know!)       (Knows & confirmed)\n            |                       |\n   [SCREAM / RUN TO GATE     [Safe Verified\n    & CALL MUM!]               Pickup]',
      description: 'One simple private word defeats clever pickup impersonation instantly.',
    },
    workedExamples: [
      {
        problem: 'A smooth-talking recruiter approaches a JSS family promising their daughter a “₦600,000/month restaurant job in Europe—just send her passport today without telling neighbours.” Spot 3 red flags.',
        steps: [
          'Unrealistic **huge salary** with zero qualifications required.',
          'Urgent demand to **surrender passport** (traps victims helplessly!).',
          'Pressure for **secrecy** (“don’t tell anyone”). Report discreetly to **NAPTIP / community leaders**.',
        ],
        answer: '3 red flags: unrealistic pay, seizing passport, and demanding secrecy. Refuse completely and verify/report to NAPTIP.',
      },
    ],
    keyPoints: [
      'NAPTIP rescues trafficking victims and prosecutes traffickers in Nigeria.',
      'Use a secret family code word and board vehicles ONLY from verified parks.',
      'Whenever anyone demands secrecy from your parents, run and tell your parents immediately!',
    ],
    topicSummary: 'Skeptical verification of sweet promises, family code words, safe park transport, and NAPTIP reporting protect students from abduction and trafficking.',
    practiceQuestions: [
      { question: 'Which Nigerian agency specifically fights human trafficking and rescues victims?', options: ['NAPTIP', 'FRSC', 'CBN', 'SON'], answer: 'NAPTIP', explanation: 'NAPTIP investigates, rescues, rehabilitates, and prosecutes trafficking.' },
      { question: 'Which request from a recruiter is a classic human-trafficking RED FLAG?', options: ['Written school recommendation', '“Give me your passport and keep it secret from family”', 'Interview inside public office with parents', 'Normal legal wage'], answer: '“Give me your passport and keep it secret from family”', explanation: 'Confiscating travel documents traps victims under traffickers’ control.' },
      { question: 'What stops a stranger pretending “Your parents asked me to pick you up”?', options: ['Accepting sweets', 'Asking for the secret family safety code word & verifying', 'Sharing your address', 'Walking outside the gate'], answer: 'Asking for the secret family safety code word & verifying', explanation: 'Impostors cannot guess a private family code word.' },
      { question: 'Commercial buses operated by robbers posing as drivers are nicknamed:', options: ['Express coaches', '“One-chance” buses', 'School shuttles', 'Triage vans'], answer: '“One-chance” buses', explanation: 'Board vehicles from verified parks with clear plate records.' },
      { question: 'Holding someone illegally against their will for ransom money is:', options: ['Kidnapping', 'Tourism', 'Mentorship', 'Bail'], answer: 'Kidnapping', explanation: 'Kidnapping is a grave violent felony carrying severe penalties.' },
      { question: 'What should you do if an online stranger offers airtime for a secret alone meetup?', options: ['Sneak out silently', 'Refuse, block them, and tell parents immediately', 'Give home directions', 'Ask friends to wait far'], answer: 'Refuse, block them, and tell parents immediately', explanation: 'Secret meetups expose teens directly to grooming and abduction.' },
    ],
  },
  {
    id: 'ng-security-t2-s15',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'Second Term',
    order: 15,
    title: 'Fire Safety & Extinguisher Classes',
    summary: 'Understanding the Fire Triangle, home/school fire prevention, safe evacuation (“Stop, Drop & Roll”), and matching A/B/C/D/F extinguishers using PASS.',
    readMinutes: 10,
    introduction:
      'One tiny candle near a curtain or a sparkling kitchen oil pan turns an entire home to ash in **three minutes**! Knowing the **Fire Triangle** and which **extinguisher** matches each blaze turns panic into life-saving speed.',
    definitions: [
      { term: 'Fire Triangle', meaning: 'Three elements fire MUST have to keep burning: **Fuel + Oxygen + Heat**. Remove ANY one and fire dies!' },
      { term: 'Fire Extinguisher', meaning: 'Pressurized portable cylinder spraying water, foam, CO₂, or dry powder to extinguish small starting fires.' },
      { term: 'PASS Technique', meaning: 'How to operate an extinguisher: **P**ull pin → **A**im at **base** → **S**queeze lever → **S**weep side to side.' },
      { term: 'Stop, Drop & Roll', meaning: 'Instant action if **clothes catch fire**: **STOP** running, **DROP** flat, **ROLL** covering face to smother flames!' },
      { term: 'Smoke Inhalation', meaning: 'Deadly danger in burning rooms—stay **low on hands and knees** where cooler cleaner air hugs the floor!' },
      { term: 'Fire Blanket', meaning: 'Fireproof woven sheet gently laid over small **kitchen cooking-oil fires** to cut off oxygen.' },
    ],
    formulas: [
      { label: 'Fire Triangle Equation', expression: 'Fire  =  HEAT  +  FUEL  +  OXYGEN   (Remove ANY single leg to extinguish!)', notes: 'NEVER pour **WATER** onto an **electrical fire** or a **burning cooking-oil pan**!' },
    ],
    notes: [
      'A life-saving warning: throwing **water onto blazing palm/vegetable oil** explodes into a massive fireball—turn off heat and smother with a **metal lid or fire blanket**!',
    ],
    sections: [
      {
        heading: 'Matching Fire Classes to Safe Extinguishers',
        paragraphs: [
          '**Class A** = solids (wood, paper, cloth) → **Water / Foam**. **Class B** = flammable liquids (petrol, diesel, kerosene) → **Foam / CO₂ / Dry Powder**. **Class C** = gases (LPG cooking gas) → **Dry Powder** (shut valve!). **Electrical fires** → **CO₂ / Dry Powder** (NEVER water!). **Class F/K** = cooking oils → **Wet Chemical / Fire Blanket**.',
        ],
      },
      {
        heading: 'Evacuating a Burning Building Safely',
        paragraphs: [
          'Sound the **alarm immediately**, crawl **low under toxic smoke**, touch closed doors with the **back of your hand** (hot = fire behind!), **use stairs—NEVER lifts**, gather at the **open assembly point**, and **NEVER rush back inside for bags or phones!**',
        ],
      },
    ],
    typesList: [
      { name: 'Water (Red label)', description: 'Paper, wood, cloth ONLY (Class A) — DANGEROUS on oil or electricity!' },
      { name: 'Foam (Cream label)', description: 'Solids (A) and flammable petrol/diesel liquids (B).' },
      { name: 'CO₂ (Black label)', description: 'Live **electrical** fires & liquids (B); leaves zero messy powder!' },
      { name: 'Dry Powder / ABC (Blue)', description: 'Versatile multi-purpose (A, B, C & electrical).' },
    ],
    characteristics: [
      'Aim extinguisher nozzle straight at the **BASE of flames**, never the top smoke!',
      'Keep your back clear toward an **open escape door** while fighting tiny fires.',
      'Only fight small starting fires—evacuate immediately if smoke fills the ceiling.',
      'Service extinguishers annually and check the pressure gauge stays green.',
    ],
    advantages: [
      'Extinguishes small sparks rapidly before buildings ignite.',
      'Prevents fatal electrocution or grease-fire explosions.',
      'Saves lungs during escape by crawling beneath toxic smoke.',
    ],
    disadvantages: [
      'Wrong extinguisher (water on live socket) causes electrocution.',
      'Running wildly with burning clothes fans flames higher.',
    ],
    table: {
      title: 'Fire Classes & Safe Extinguisher Guide',
      headers: ['Class', 'Fuel Type', 'Safe Choice', 'NEVER Use'],
      rows: [
        ['Class A', 'Wood, paper, cloth', 'Water, Foam, ABC Powder', '—'],
        ['Class B', 'Petrol, kerosene, paint', 'Foam, CO₂, Dry Powder', 'Direct water jet'],
        ['Class C', 'LPG / cooking gas', 'Dry Powder (+ shut valve)', 'Water jet'],
        ['Electrical', 'Sockets, laptops, wiring', 'CO₂, Dry Powder', 'WATER / Foam!'],
        ['Class F / K', 'Hot frying oil / fat', 'Fire blanket, metal lid, Wet Chem', 'WATER (explodes!)'],
      ],
    },
    diagram: {
      title: 'The Fire Triangle & PASS Rule',
      ascii: '        HEAT\n         /\\\n        /  \\        PASS:\n       /FIRE\\       P - Pull safety pin\n      /______\\      A - Aim nozzle at BASE\n   FUEL     OXYGEN  S - Squeeze lever | S - Sweep',
      description: 'Cutting any single side of the triangle collapses combustion immediately.',
    },
    workedExamples: [
      {
        problem: 'A frying pan full of hot groundnut oil bursts into flames on the kitchen stove. Should you throw a bucket of cold water over it? Explain the right steps.',
        steps: [
          '**NO!** Water sinks under blazing hot oil, flashes instantly into steam, and **launches burning oil everywhere**.',
          'Calmly **switch off the gas burner**, slide a snug **metal lid or fire blanket** over the pan to cut off oxygen, and stand back until completely cool.',
        ],
        answer: 'Never pour water! Turn off heat and smother the flames gently with a metal lid or fire blanket.',
      },
    ],
    keyPoints: [
      'Fire needs Heat + Fuel + Oxygen (Fire Triangle).',
      'Remember PASS (Pull, Aim at base, Squeeze, Sweep) and Stop-Drop-Roll for burning clothes.',
      'NEVER throw water on electrical fires or blazing cooking-oil pans!',
    ],
    topicSummary: 'Removing heat/fuel/oxygen safely, matching extinguisher classes properly, and evacuating low beneath smoke save lives in fires.',
    practiceQuestions: [
      { question: 'Which three elements make up the Fire Triangle?', options: ['Water, Sand, Air', 'Heat, Fuel, Oxygen', 'Smoke, Ash, Wire', 'Wood, Steel, Gas'], answer: 'Heat, Fuel, Oxygen', explanation: 'Removing any one stops combustion immediately.' },
      { question: 'Which extinguisher is BEST for a live electrical socket fire?', options: ['Water', 'CO₂ (Carbon dioxide) or Dry Powder', 'Bucket of soap water', 'Petrol'], answer: 'CO₂ (Carbon dioxide) or Dry Powder', explanation: 'CO₂ does not conduct electricity and leaves no residue.' },
      { question: 'What should someone do IMMEDIATELY if their clothes catch fire?', options: ['Run fast outdoors', 'Stop, Drop, and Roll covering face', 'Wave arms high', 'Jump in cupboard'], answer: 'Stop, Drop, and Roll covering face', explanation: 'Running feeds oxygen; rolling smothers flames quickly.' },
      { question: 'In the PASS extinguisher method, where must you AIM?', options: ['High smoke cloud', 'Top flame tips', 'Base of the fire', 'Window glass'], answer: 'Base of the fire', explanation: 'Attacking the fuel base kills combustion.' },
      { question: 'Why crawl LOW along the floor when escaping a smoky room?', options: ['Faster running', 'Cleaner cooler breathable air stays near the floor', 'Hide from flames', 'Less noise'], answer: 'Cleaner cooler breathable air stays near the floor', explanation: 'Hot toxic smoke rises straight toward the ceiling.' },
      { question: 'Pouring cold water onto a blazing hot frying-oil pan causes:', options: ['Instant safe cooling', 'Explosive fireball splashing burning oil', 'More oil', 'Clean stove'], answer: 'Explosive fireball splashing burning oil', explanation: 'Flash-boiling water scatters blazing grease violently.' },
    ],
  },
  {
    id: 'ng-security-t2-s16',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'Second Term',
    order: 16,
    title: 'Road Safety for Students & Cyclists',
    summary: 'Mastering pedestrian kerb drills, zebra crossings, bright visibility, safe cycling helmets/brakes, okada precautions, and traffic sign recognition.',
    readMinutes: 9,
    introduction:
      'Every morning millions of Nigerian students walk, cycle, or ride buses across busy highways to school! Mastering **road safety habits**—and refusing distracted crossings—protects your life on every single commute.',
    definitions: [
      { term: 'Road Safety', meaning: 'Rules, road signs, vehicle care, and alert user habits protecting pedestrians, cyclists, riders, and drivers.' },
      { term: 'Pedestrian', meaning: 'Any person **walking on foot** along or across a road.' },
      { term: 'Kerb Drill', meaning: 'Safe crossing ritual in Nigeria (right-hand traffic): **Stop at kerb → Look LEFT, Look RIGHT, Look LEFT again → Listen → Cross briskly (never run blind!)**.' },
      { term: 'Zebra Crossing', meaning: 'Black-and-white striped pedestrian path giving foot walkers safe priority across roads.' },
      { term: 'Blind Spot', meaning: 'Hidden zone around large trucks and buses where the driver **CANNOT see** you in mirrors!' },
      { term: 'Road Sign Shapes', meaning: '**Triangles** = Warnings; **Circles** = Orders/Mandatory or Prohibitory; **Rectangles** = Information.' },
    ],
    formulas: [
      { label: 'Side-of-Road Walking Rule', expression: 'Walk on Footpath  —  No Path? Walk FACING Oncoming Traffic (Single File!)', notes: 'Facing traffic lets you see dangerous approaching vehicles early!' },
    ],
    notes: [
      'Take out **earphones and pocket your phone** BEFORE stepping off any kerb—many pedestrian tragedies happen when music hides speeding horns!',
    ],
    sections: [
      {
        heading: 'Safe Cycling & Motorcycle (Okada) Rules',
        paragraphs: [
          'Cyclists MUST wear a **fitted helmet**, test **front & rear brakes**, ride **with traffic flow** in single file, use clear **hand signals** before turning, and wear **bright/reflective gear** at dusk. Never ride motorcycles without a strapped **crash helmet**, and avoid overloading 3–4 passengers!',
        ],
      },
      {
        heading: 'Bus & Express Highway Precautions',
        paragraphs: [
          'Use **pedestrian overhead bridges** wherever built—NEVER sprint under them across speeding expressways! Wait completely off the road until school buses **halt fully**, and **never hang out of moving doorways** or cross straight in front of parked buses.',
        ],
      },
    ],
    typesList: [
      { name: 'Regulatory / Order Signs (Circles)', description: 'Red ring = Prohibition (No U-turn, Speed Limit); Blue circle = Mandatory.' },
      { name: 'Warning Signs (Triangles)', description: 'Red-bordered triangles alerting to zebra crossing, curve, school zone, bump.' },
      { name: 'Informatory Signs (Rectangles)', description: 'Blue/green rectangles showing hospitals, bus stops, directions.' },
      { name: 'Traffic Light Colours', description: 'Red = STOP; Amber = Get ready / Caution; Green = GO (still check!).' },
    ],
    characteristics: [
      'Pedestrians hold zero metal protection—always double-check drivers yield!',
      'Bright white/yellow clothes double visibility in rain and dusk.',
      'Large trailers swing wide and hide pedestrians inside blind spots.',
      'Respecting FRSC/traffic wardens keeps school junctions flowing.',
    ],
    advantages: [
      'Drastically slashes avoidable child pedestrian and cyclist deaths.',
      'Creates calm predictable junctions for everyone.',
      'Builds responsible lifelong future drivers.',
    ],
    disadvantages: [
      'Dashing unexpectedly behind parked buses hides kids from overtaking cars.',
      'Riding bikes at night without lights/reflectors makes cyclists nearly invisible.',
    ],
    table: {
      title: 'Quick Guide to Road Sign Shapes & Lights',
      headers: ['Visual Sign', 'General Meaning', 'Example'],
      rows: [
        ['Red Triangle', 'Warning / Hazard ahead', 'School children crossing, sharp bend'],
        ['Red Circle', 'Prohibition (Do NOT)', 'No entry, Speed limit 50, No horn'],
        ['Blue Circle', 'Mandatory instruction', 'Keep left, Turn right only'],
        ['Rectangle', 'Information / Direction', 'Hospital ahead, Bus stop, Town km'],
        ['Amber Traffic Light', 'Caution / Prepare to stop', 'Do NOT accelerate dangerously!'],
      ],
    },
    diagram: {
      title: 'Classic Pedestrian Kerb Drill',
      ascii: ' [STOP at Kerb] -> [Look LEFT -> RIGHT -> LEFT]\n         |                     |\n  [No phones/earbuds]   [Clear? Cross briskly in straight line!]',
      description: 'In Nigeria (vehicles drive on the right), checking left last confirms no sudden vehicle appears in the nearest lane as you step out.',
    },
    workedExamples: [
      {
        problem: 'A group of JSS students leaves school where there is NO sidewalk beside a busy road. How should they walk safely home?',
        steps: [
          'Walk strictly in **single file** on the verge/shoulder **off the tarred lane**.',
          'Walk on the **side FACING oncoming traffic** so every student spots approaching cars/trucks early.',
          'Keep phones/earphones tucked away and wear bright visible bags/uniforms.',
        ],
        answer: 'Walk single-file well off the lane FACING oncoming traffic with zero distracting earphones.',
      },
    ],
    keyPoints: [
      'Always use zebra crossings and overhead bridges; remove earphones at kerbs.',
      'Walk single-file FACING oncoming traffic where no footpath exists.',
      'Wear fitted helmets on bicycles/motorcycles; keep clear of large-truck blind spots.',
    ],
    topicSummary: 'Alert kerb drills, sign literacy, bright visibility, helmets, and respecting overhead bridges keep students safe on every Nigerian road.',
    practiceQuestions: [
      { question: 'Where there is no sidewalk/footpath, pedestrians should walk:', options: ['In the middle of the lane', 'Single file facing oncoming traffic', 'With backs to cars in groups of four', 'Zigzagging'], answer: 'Single file facing oncoming traffic', explanation: 'Facing vehicles lets pedestrians step aside immediately if danger nears.' },
      { question: 'What do TRIANGULAR road signs generally communicate?', options: ['Hospital location', 'Warning / Hazard ahead', 'Parking fee', 'Food shop'], answer: 'Warning / Hazard ahead', explanation: 'Red-bordered triangles alert road users to upcoming hazards.' },
      { question: 'What is the safe crossing check order in the Kerb Drill (right-hand driving Nigeria)?', options: ['Close eyes and sprint', 'Look Left → Right → Left (check closest lane last)', 'Look only upward', 'Check phone only'], answer: 'Look Left → Right → Left (check closest lane last)', explanation: 'In Nigeria (vehicles drive on the right), oncoming nearest traffic approaches from your LEFT first—always check both directions thoroughly twice!' },
      { question: 'Why MUST cyclists avoid riding right beside a massive turning trailer?', options: ['Dust blows', 'Driver blind spots hide cyclists completely', 'Tires squeak', 'Slows Wi-Fi'], answer: 'Driver blind spots hide cyclists completely', explanation: 'Truck mirrors cannot cover side/front blind zones during wide turns.' },
      { question: 'Which protective item reduces fatal head injuries during bicycle or motorcycle falls?', options: ['Baseball cap', 'Strapped fitted crash helmet', 'Thick scarf', 'Wristwatch'], answer: 'Strapped fitted crash helmet', explanation: 'Certified helmets absorb impact energy protecting the skull and brain.' },
      { question: 'Where an overhead pedestrian bridge crosses a fast expressway, you should:', options: ['Duck through the wire fence below', 'Always walk across the overhead bridge', 'Wait on the central divider', 'Wave cars to stop'], answer: 'Always walk across the overhead bridge', explanation: 'Bridges separate foot traffic completely from high-speed vehicles.' },
    ],
  },
];
