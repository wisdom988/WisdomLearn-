import type { ExtraSubjectTopic } from '../../types';

export const HIS_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-his-2',
    levelId: 'sss',
    subjectId: 'ng-history',
    term: 'Second Term',
    order: 9,
    title: 'Oyo Empire & Alaafin Administration',
    summary:
      'Oranmiyan at Oyo-Ile (Katunga), Alaafin vs Oyo Mesi constitutional checks (Bashorun), Ogboni cult arbitration, Eso military (Are-Ona-Kakanfo), Ajele provinces, and 19th-century Afonja collapse.',
    readMinutes: 17,
    notes: [],
    introduction:
      'At its 17th–18th-century zenith, Old Oyo (Oyo-Ile) fielded thunderous cavalry across grasslands all the way to Dahomey—yet NO Alaafin could rule as an unchecked tyrant! Why? Because Oyo engineered one of West Africa’s most ingenious unwritten constitutional check-and-balance systems linking the sacred Alaafin, the seven-man Oyo Mesi parliament led by the Bashorun, the Ogboni elders’ tribunal, and the supreme Eso war-chief, Are-Ona-Kakanfo.',
    definitions: [
      { term: 'Oyo Empire (Oyo-Ile / Katunga)', meaning: 'Foremost savanna-edge Yoruba empire founded by Prince Oranmiyan around 14th century, dominating trade and cavalry politics across southwest Nigeria.' },
      { term: 'Alaafin', meaning: 'Sacred sovereign Emperor of Old Oyo ("Owner of the Palace"), revered spiritually yet constitutionally restrained from autocracy.' },
      { term: 'Oyo Mesi & Bashorun', meaning: 'Seven noble hereditary kingmakers and cabinet ministers led by the Bashorun (Prime Minister), empowered to impeach tyrannical Alaafins.' },
      { term: 'Ogboni Society', meaning: 'Venerable council of Earth-priesthood elders checking BOTH Alaafin and Bashorun to prevent reckless palace coups.' },
      { term: 'Are-Ona-Kakanfo & Eso', meaning: 'Supreme commander (Field Marshal) leading Oyo’s 70 elite Eso cavalry officers—bound by oath to conquer or die/never return defeated inside 3 months!' },
    ],
    formulas: [
      { label: 'Three-Way Constitutional Check', expression: 'Sacred Alaafin  <==Check==>  Oyo Mesi (Bashorun / Empty Calabash)  <==Veto==>  Ogboni Council', notes: 'Wait: Even the Bashorun could NOT present an empty calabash to the Alaafin capriciously without Ogboni approval!' },
      { label: 'Provincial & Cavalry Structure', expression: 'Alaafin  -->  Ilari / Ajele (Provincial Tribute Residents)  +  Ilaro / Oyo Bere Vassals (e.g., Dahomey Tribute)', notes: 'Importing Saharan horses southward let Oyo patrol open savanna frontiers rapidly!' },
    ],
    sections: [
      {
        heading: 'Executive Restraint: Alaafin, Oyo Mesi, and Ogboni Checks',
        paragraphs: [
          'Although court tradition hailed the Alaafin as "Ekeji Orisa" (companion of the gods), daily public administration belonged heavily to the seven Oyo Mesi chiefs chaired by the Bashorun—alongside loyal palace officials (Ona Efa judge, Otun Efa shrine head, Osi Efa tax/diplomacy minister) and powerful royal mothers ("Iya Oba", "Iya Kere").',
          'Whenever an Alaafin crossed into brutal tyranny, the Bashorun—after consulting Ogboni judges—presented an Empty Calabash (or parrot eggs), declaring the king rejected by ancestors and earth, forcing noble suicide. Conversely, during greedy dictatorships like Bashorun Gaha’s 18th-century coup spree, Alaafin Abiodun allied with loyal provinces and restored legitimate balance!',
        ],
      },
      {
        heading: 'Cavalry Expansion, Provincial Ajele, and Fall of Old Oyo',
        paragraphs: [
          'Protected from coastal forest tsetse flies along open Guinea savanna plains, Oyo mastered swift horse cavalry—compelling Dahomey to pay annual tribute while routing Atlantic trade down through Badagry and Porto-Novo ports via Egbado corridors.',
          'Sadly, bloody palace intrigues eroded unity after Alaafin Abiodun (~1789): Are-Ona-Kakanfo Afonja in Ilorin allied dangerously with Fulani cleric Alimi to break away from Alaafin Aole; Ilorin switched into a Sokoto-aligned Emirate, Old Oyo was abandoned southwards to modern Oyo (Ago d’Oyo), and warring successor states (Ibadan, Ijaye, Egba) fought the Yoruba Civil Wars.',
        ],
      },
    ],
    typesList: [
      { name: 'Palace & Executive Organs', description: 'Alaafin + Ilari royal messengers + Three Eunuchs (Ona/Otun/Osi Efa) + Iya Kere (palace treasurer).', example: 'Ilari wore distinctive half-shaved heads as diplomats.' },
      { name: 'Legislature & Judiciary Checks', description: 'Oyo Mesi (7 kingmakers) + Ogboni Earth Elders guarding constitutional fairness.', example: 'Bashorun Gaha tested & broke constitutional balance until Abiodun purged him (1774).' },
      { name: 'Provincial & Military System', description: 'Ajele resident monitors in vassal towns + 70 Eso cavalry knights led by Are-Ona-Kakanfo.', example: 'Stationed at strategic frontier posts like Ilorin!' },
    ],
    characteristics: [
      'Unwritten constitution separating spiritual sovereignty (Alaafin) from executive-cabinet checks (Oyo Mesi).',
      'Savanna cavalry mobility made Oyo uniquely dominant over coastal forest rivals.',
      'Ajele political residents collected annual Bere festival tributes faithfully across vassals.',
      'Strict warrior honor bound the Are-Ona-Kakanfo never to return home defeated.',
    ],
    advantages: [
      'Three-tier checks prevented lifelong one-man tyranny across golden centuries.',
      'Safe savanna/coast trade highways yielded vast coral, cloth, and salt revenues.',
      'Ibadan and New Oyo carried strong constitutional traditions forward after 1835.',
    ],
    disadvantages: [
      'Bashorun Gaha’s abuse of the empty calabash showed weak checks if Ogboni faltered.',
      'Tsetse flies halted Oyo horses near thick rainforest edges toward Benin and Ijebu.',
      'Afonja’s 1796 revolt & Fulani Ilorin alliance fatally fractured Old Oyo.',
    ],
    table: {
      title: 'Key Institutions of Old Oyo Government',
      headers: ['Office / Council', 'Composition / Title', 'Primary Constitutional Power'],
      rows: [
        ['Alaafin', 'Supreme Royal Sovereign', 'Spiritual authority, foreign diplomacy, appoints Are-Ona-Kakanfo'],
        ['Oyo Mesi', '7 Kingmakers chaired by Bashorun', 'Selects new Alaafin; checks policy; initiates empty-calabash impeachment'],
        ['Ogboni', 'Senior Earth-cult Judges & Chiefs', 'Arbitrates disputes between Alaafin & Bashorun; checks abuse'],
        ['Are-Ona-Kakanfo', 'Head of 70 Eso Knights', 'Leads imperial frontier wars; stationed outside capital to curb palace coups'],
        ['Ajele & Ilari', 'Royal Agents & Ambassadors', 'Collects Bere tribute & monitors provincial loyalty'],
      ],
    },
    diagram: {
      title: 'Old Oyo Constitutional Equilibrium',
      ascii: `      [ALAAFIN + Ilari Agents] <---(Checks Policy)---> [OYO MESI (Bashorun)]\n                 \\                                          /\n                  +---------> [OGBONI ELDERS] <------------+\n                             (Supreme Arbiter)`,
      description: 'Mutual checks among Alaafin, Oyo Mesi, and Ogboni elders prevented unchecked dictatorship while keeping military command separated outside Oyo-Ile.',
    },
    workedExamples: [
      {
        problem: 'Explain why Old Oyo strictly stationed its highest army general (the Are-Ona-Kakanfo) in a distant frontier town rather than inside Oyo-Ile capital.',
        steps: [
          'Step 1 (Coup Prevention): If a victorious field marshal with loyal cavalry troops lived permanently beside the palace, he could easily overthrow the Alaafin and Bashorun overnight.',
          'Step 2 (Frontier Security): Stationing him near border danger zones (like Afonja in Ilorin) guarded northern/western approaches while preventing palace military coups!',
        ],
        answer: 'To deter military coups inside the capital while keeping top cavalry defenses right on vulnerable empire borders.',
      },
      {
        problem: 'Trace three clear connected causes leading to the fall of Old Oyo between 1774 and 1836.',
        steps: [
          'Cause 1: Institutional crisis caused by Bashorun Gaha’s usurpations weakened army morale and palace trust.',
          'Cause 2: Afonja’s rebellion in Ilorin (~1796) against Alaafin Aole, inviting Fulani cleric Alimi who later seized Ilorin under Sokoto banner.',
          'Cause 3: Provincial rebellions (Egba independence under Lishabi, Owu war) starved Oyo-Ile of taxes until final evacuation southwards (~1835).',
        ],
        answer: 'Palace coups (Gaha crisis), Afonja’s Ilorin revolt turning into an Emirate, and Egba/vassal breakaways forced Oyo-Ile’s evacuation.',
      },
    ],
    keyPoints: [
      'Old Oyo (Oyo-Ile) built West Africa’s finest unwritten constitutional checks linking Alaafin, Oyo Mesi, and Ogboni.',
      'Savanna horses gave Oyo unstoppable cavalry speed across western grasslands toward Dahomey.',
      'The Bashorun could impeach tyrannical Alaafins using the Empty Calabash—checked by Ogboni elders.',
      'Are-Ona-Kakanfo commanded 70 Eso knights from frontier posts away from palace politics.',
      'Afonja’s Ilorin rebellion, internal coups, and vassal breakaways doomed Old Oyo in the early 1830s.',
    ],
    topicSummary:
      'Old Oyo united savanna cavalry supremacy with intricate constitutional checks among Alaafin, Oyo Mesi, Ogboni, and Eso commanders before 19th-century civil fractures shattered Oyo-Ile.',
    practiceQuestions: [
      { question: 'Name the four major political institutions sharing power inside Old Oyo’s constitution.', answer: 'The Alaafin, the Oyo Mesi (chaired by Bashorun), the Ogboni Society, and the Eso military led by Are-Ona-Kakanfo.', explanation: 'Balanced executive, parliamentary, judicial, and defense roles.' },
      { question: 'What did presenting an "Empty Calabash" (or parrot eggs) to an Alaafin signify?', answer: 'Formal constitutional rejection/impeachment by the Oyo Mesi and ancestors, compelling the king to step aside (take his own life) honourably.', explanation: 'Required broad consensus and Ogboni backing to curb abuse.' },
      { question: 'Explain the roles of Ajele and Ilari officials in Oyo provincial rule.', answer: 'Ajele served as resident royal supervisors overseeing tribute in vassal towns; Ilari acted as palace messengers, tax inspectors, and sacred ambassadors.', explanation: 'Kept distant provinces tightly linked to Oyo-Ile.' },
      { question: 'Why could Old Oyo conquer Dahomey easily yet struggle against forested Benin?', answer: 'Oyo’s war-horses galloped fast over open Dahomey/western savannahs, whereas thick coastal rainforests and tsetse flies crippled cavalry effectiveness toward Benin.', explanation: 'Geography shaped military frontiers directly.' },
      { question: 'How did Bashorun Gaha disrupt Oyo’s constitution, and which Alaafin ended his tyranny?', answer: 'Gaha deposed four consecutive Alaafins arbitrarily; Alaafin Abiodun allied secretly with provincial forces and defeated Gaha in 1774.', explanation: 'Abiodun’s reign marked Oyo’s final golden peace.' },
      { question: 'Summarize how Afonja’s revolt in Ilorin triggered Old Oyo’s collapse.', answer: 'Seeking independence from Alaafin Aole, Afonja enlisted Fulani cleric Alimi’s fighters—who subsequently overthrew Afonja and turned Ilorin into a launching pad dismantling Oyo-Ile.', explanation: 'Followed by Oyo migration southward and Yoruba Civil Wars.' },
    ],
  },
  {
    id: 'ng-history-t2-s1',
    levelId: 'sss',
    subjectId: 'ng-history',
    term: 'Second Term',
    order: 10,
    title: 'Igbo Segmentary Democracy',
    summary:
      'Village-republic egalitarian governance ("Igbo enwe eze"), Umunna lineage assemblies, Oha-na-Eze consensus, Ozo title prestige, Age-Grades, Umuada women’s authority, and Arochukwu network.',
    readMinutes: 16,
    notes: [],
    introduction:
      'British colonial officers marching inland across eastern Nigeria were totally baffled: where was the single paramount king to sign treaties and bully into collecting taxes?! Instead they met fiercely proud egalitarian Village Republics ("Igbo enwe eze"—the Igbo have no absolute single monarch!) where adult men, Ozo elders, vigorous youth Age-Grades, AND formidable Umuada daughters governed jointly by open consensus!',
    definitions: [
      { term: 'Segmentary (Acephalous) Democracy', meaning: 'Decentralized self-governing political system lacking one autocratic king over an entire ethnic nation, resting instead on autonomous village consensus.' },
      { term: 'Ohanaeze / Amala Village Assembly', meaning: 'Open outdoor village-square parliament where every adult citizen could speak freely before unanimous Ofo-backed laws were enacted.' },
      { term: 'Okpara & Ofo Staff', meaning: 'Eldest male lineage head (Okpara) holding the sacred wooden Ofo staff—emblem of ancestral truth, justice, and moral oath-keeping.' },
      { term: 'Umuada (Daughters of the Lineage)', meaning: 'Organized council of married and unmarried women born into a village whose collective moral boycott or arbitration settled stubborn domestic/land wars!' },
      { term: 'Ozo Society & Arochukwu Confederacy', meaning: 'Ozo is a high integrity-title guild earned through wealth and honest character; Arochukwu priests & traders linked Igboland via the Ibini Ukpabi oracle.' },
    ],
    formulas: [
      { label: 'Igbo Multi-Organ Village Republic', expression: 'Lineage Okpara (Ofo)  +  Amala Open Assembly  +  Age-Grades (Police/Works)  +  Ozo Elders  +  Umuada Women', notes: 'Wait: Note key exceptions like Onitsha (Obi), Oguta, and Nri (Eze Nri) along the Niger/Anambra which kept sacred kingship alongside Igbo democracy!' },
      { label: 'Decision-Making Standard', expression: 'Open Public Debate  -->  Persuasion (Not Imposition)  -->  Ofo Proclamation ("Ihaa!")  -->  Age-Grade Enforcement', notes: 'No single chief could levy unilateral taxes or seize land without open village assembly agreement!' },
    ],
    sections: [
      {
        heading: 'How Village Assemblies, Age-Grades, and Umuada Kept Order',
        paragraphs: [
          'Every Igbo community nested cleanly from Nuclear Family ("Ezi") -> Extended Compound ("Obi") -> Patrilineage ("Umunna") -> Village Group ("Obodo"). When disputes or security alerts arose, the town crier ("Onye Ogene") beat his iron gong calling Amala citizens under the village silk-cotton shade tree.',
          'Everyone spoke openly, then Age-Grades ("Otu Ogbo")—younger adults acting as road builders, night watchmen, and fine-collectors—enforced collective decisions fairly. Meanwhile, if men deadlocked over land or mistreated wives, the feared Umuada (returning patrilineal daughters!) intervened decisively—imposing boycotts nobody dared ignore!',
        ],
      },
      {
        heading: 'Ozo Moral Prestige, Arochukwu Trade, and British Clash',
        paragraphs: [
          'Leadership could NOT merely be inherited lazily: earning the coveted Ozo title demanded public integrity tests ("Eziokwu bu ndu"), ritual cleansing, and lavish hospitality feasts—proving industry and peaceful arbitration.',
          'Across eastern Nigeria, Aro traders and Nri peace-priests knitted autonomous villages into one shared market web (Eke, Orie, Afo, Nkwo four-day rotating market calendar). When Britain forced corrupt "Warrant Chiefs" over democratic villages, proud Igbo women sparked the historic 1929 Aba Women’s War!',
        ],
      },
    ],
    typesList: [
      { name: 'Republican Segmentary Towns', description: 'Mbaise, Ngwa, Umuahia, Ohafia villages governed cleanly by Amala assemblies & Age-Grades.', example: 'Direct grassroots democracy resembling ancient Athens.' },
      { name: 'Riverine / Sacred Kingship Towns', description: 'Onitsha (Obi), Nri (Eze Nri), Osomari, Arochukwu.', example: 'Blended Niger/Benin royal regalia with strict council checks.' },
      { name: 'Secret & Spiritual Societies', description: 'Ekpe / Okonko (Cross River/Ngwa law enforcement), Mmanwu (Masquerade justice), Oracle shrines.', example: 'Imposed fines & protected market peace cleanly.' },
    ],
    characteristics: [
      'Direct participatory democracy where every free adult had speaking voice at Amala square.',
      'Absence of divine unilateral taxation or standing royal prison tyranny.',
      'Dual-gender political balance uniting Umunna men, Umuada daughters, and Ndi Iyom wives.',
      'Meritocratic achievement ethos rewarding farming, smithing, and Ozo integrity over mere birth.',
    ],
    advantages: [
      'Blocked centralized tyranny and arbitrary palace coups permanently.',
      'Fast community mobilization via Age-Grades built roads, bridges, and markets swiftly.',
      'Strong female political participation through Umuada kept families protected.',
    ],
    disadvantages: [
      'Achieving unanimous consensus across fierce debaters occasionally delayed crisis decisions.',
      'Tiny fragmented village defenses struggled to coordinate one united army against British Maxim guns.',
      'Manipulating Warrant Chiefs over acephalous towns sparked violent 1929 resistance.',
    ],
    table: {
      title: 'Pillars of Pre-Colonial Igbo Village Government',
      headers: ['Institution', 'Members', 'Primary Civic Function'],
      rows: [
        ['Amala / Ohanaeze', 'All adult village citizens', 'Supreme legislative debate & open consensus decisions'],
        ['Okpara & Ozo Elders', 'Lineage heads & titled moral leaders', 'Hold sacred Ofo truth-staff; mediate disputes & guide laws'],
        ['Age-Grades (Otu Ogbo)', 'Peers born within 2–5 year cohorts', 'Clear paths, guard village nights, enforce assembly fines'],
        ['Umuada & Ndi Iyom', 'Patrilineal daughters & married wives', 'Protect women’s/market rights; enforce boycotts & peace'],
      ],
    },
    diagram: {
      title: 'Nested Grassroots Structure of Igbo Democracy',
      ascii: `[EZI (Household)] -> [UMUNNA (Extended Lineage)] -> [AMALA (Village Square Assembly)]\n                                                           |\n                     Enforced Jointly By: [AGE-GRADES] + [UMUADA] + [OZO / OKPARA]`,
      description: 'Power flowed upward from households and lineages to open assemblies rather than downward from an absolute throne.',
    },
    workedExamples: [
      {
        problem: 'Why did British Colonial Indirect Rule (appointing local "Warrant Chiefs") fail violently across Eastern Nigeria—culminating in the 1929 Aba Women’s War?',
        steps: [
          'Step 1 (Mismatch with System): British administrators wrongly assumed every Nigerian community obeyed a lone king like Northern Emirs or Benin Obas.',
          'Step 2 (Illegitimate Imposition): Appointing single corrupt Warrant Chiefs to tax households broke Igbo consensus norms—prompting thousands of organized Igbo and Ibibio women (drawing on Umuada/Ndi Iyom solidarity!) to protest against arbitrary taxes and Warrant Chief abuse in 1929.',
        ],
        answer: 'Warrant Chiefs violated consensus village democracy—triggering organized women’s networks to dismantle the system during the 1929 Aba Women’s War.',
      },
      {
        problem: 'Compare Age-Grades in Igbo democracy with the Eso soldiers in Old Oyo.',
        steps: [
          'Step 1 (Eso in Oyo): Full-time aristocratic cavalry officers loyal directly to the Alaafin and Are-Ona-Kakanfo for imperial expansion.',
          'Step 2 (Igbo Age-Grades): Citizen cohorts encompassing EVERY young adult locally—performing civic construction, night-watch policing, and fine collection directly under village Amala authority.',
        ],
        answer: 'Oyo’s Eso formed a specialized royal military caste, while Igbo Age-Grades were universal civic work, policing, and defense cohorts.',
      },
    ],
    keyPoints: [
      'Most pre-colonial Igbo towns operated decentralized egalitarian village republics ("Igbo enwe eze").',
      'Core organs combined Amala/Ohanaeze assembly, Okpara (Ofo holders), Ozo titled elders, Age-Grades, and Umuada.',
      'Exceptions like Onitsha (Obi) and Nri (Eze Nri) blended sacred kingship with council checks.',
      'Umuada exercised formidable women’s judicial and boycott authority across villages.',
      'British imposition of unilateral Warrant Chiefs failed and sparked the 1929 Aba Women’s War.',
    ],
    topicSummary:
      'Igbo segmentary democracy governed autonomous communities through open Amala assembly consensus, Ofo moral accountability, Age-Grade public service, and Umuada women’s solidarity.',
    practiceQuestions: [
      { question: 'Explain the proverb "Igbo enwe eze" and name two Nigerian towns that were notable exceptions.', answer: '"The Igbo have no autocratic king"—meaning governance relied on open village consensus; notable exceptions with sacred kingship include Onitsha (Obi) and Nri (Eze Nri).', explanation: 'Diversity existed alongside broad republican culture.' },
      { question: 'State three roles performed by Age-Grades (Otu Ogbo) in pre-colonial Igbo villages.', answer: 'Clearing roads/springs, policing markets and arresting thieves, and enforcing assembly fines or defending village borders.', explanation: 'Kept public infrastructure thriving without state taxation.' },
      { question: 'Who were the Umuada, and why did village men respect their rulings deeply?', answer: 'Daughters of the lineage married across neighbouring towns; their sacred ritual solidarity and collective market/kitchen strikes forced stubborn disputants to accept peace.', explanation: 'Women wielded decisive institutional leverage.' },
      { question: 'What is the Ofo staff, and what ethical principle does it symbolize?', answer: 'Sacred branch emblem held by Okpara elders symbolizing ancestral truth, innocence, and impartial justice.', explanation: 'Lying while swearing on Ofo invited spiritual shame.' },
      { question: 'How did the Arochukwu network unite distant autonomous Igbo, Ibibio, and Cross River towns?', answer: 'Through fortified Aro trade settlements, shared four-day market cycles, Ekpe society ties, and pilgrimages to the Ibini Ukpabi oracle.', explanation: 'Created long-distance commercial cohesion without a single king.' },
      { question: 'Contrast centralized Benin/Oyo monarchy with Igbo segmentary democracy in three short points.', answer: 'Centralized states had hereditary monarchs, royal tribute taxes, and standing cavalry/palace chiefs; Igbo republics relied on adult assemblies, merit Ozo titles, and universal Age-Grades.', explanation: 'Both achieved durable law and thriving trade.' },
    ],
  },
  {
    id: 'ng-history-t2-s2',
    levelId: 'sss',
    subjectId: 'ng-history',
    term: 'Second Term',
    order: 11,
    title: 'Niger Delta City-States (Bonny, Calabar)',
    summary:
      'Transition from fishing lineages to Canoe-House (Wari) trading corporations (Ijaw Bonny, Opobo, Brass, Kalabari; Efik Old Calabar), Ekpe society, King Jaja of Opobo, and Nana Olomu of Itsekiri.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Surrounded by salty mangrove creeks where giant farmland was scarce, Ijaw, Efik, Kalabari, and Itsekiri communities invented one of Africa’s most dynamic business democracies—the Canoe House! Anyone—even a hardworking adopted apprentice like Jubo Jubogha (King Jaja of Opobo!)—who commanded a war-canoe crew and mastered palm-oil trade could rise to govern a wealthy Niger Delta city-state!',
    definitions: [
      { term: 'Canoe House ("Wari" / Royal House)', meaning: 'Unique Niger Delta social, commercial, and military corporation organized around armed giant trade canoes bridging lineage, profit, and social welfare.' },
      { term: 'Old Calabar & Ekpe Society', meaning: 'Efik creek federation (Duke Town, Creek Town, Henshaw Town) using the graded Ekpe (Leopard) secret society and indigenous Nsibidi script to enforce debt repayment!' },
      { term: 'King Jaja of Opobo (1821–1891)', meaning: 'Brilliant trader who rose from servitude to lead Anna Pepple House in Bonny, founded independent Opobo (1869), and resisted British middleman takeover until 1887 exile.' },
      { term: 'Nana Olomu of Itsekiri', meaning: 'Merchant Governor of Benin River (Ebrohimi) who controlled massive Urhobo palm-oil fleets until British bombardment in 1894.' },
      { term: 'King William Dappa Pepple', meaning: 'Influential 19th-century Amanyanabo of Bonny navigating treaties during the tense switch from slaves to palm oil.' },
    ],
    formulas: [
      { label: 'Niger Delta Middleman Monopoly', expression: 'Igbo/Urhobo Palm-Oil Hinterland  --Canoe Credit ("Trust")-->  Bonny/Opobo/Itsekiri Houses  -->  European Hulks', notes: 'Wait: Delta Houses fought fiercely to STOP British steamers bypassing them directly up the Niger River!' },
      { label: 'Canoe House Meritocracy', expression: 'Hard Work + Commercial Shrewdness  -->  Lead Trade Canoe + House Votes  -->  Become House Head / King', notes: 'Meritocratic mobility let former enslaved youths lead major Bonny houses!' },
    ],
    sections: [
      {
        heading: 'From Mangrove Fishing Villages to Merchant Canoe Houses',
        paragraphs: [
          'Eastern Delta Ijaw states (Bonny, Elem Kalabari, Nembe-Brass, Okrika) began as salt-boiling and fishing lineages governed by an elected Amanyanabo. As Atlantic trade boomed (first captives, then vast yellow "Oil Rivers" palm oil powering European soap and railways!), fishing clans mutated into armed trading corporations called Canoe Houses.',
          'Each Canoe House fielded a huge 40-paddler trade-and-gunboat canoe, ran banking credit ("Trust") with interior Igbo and Ibibio farmers, fed orphaned members, and elected capable leaders by merit rather than narrow royal birth!',
        ],
      },
      {
        heading: 'Old Calabar’s Ekpe Law, Jaja of Opobo, and British Takeover',
        paragraphs: [
          'Across Cross River, Efik traders in Old Calabar kept commercial contracts enforceable using the prestigious Ekpe (Mgbe) leopard society—whose uniformed runners could lock an entire European or African debtor’s storehouse until bills cleared! Efik leaders even pioneered early bilingual English diaries (like Antera Duke’s famous 1785 diary) and indigenous Nsibidi ideograms.',
          'When British Consul Harry Johnston backed white merchants trying to smash African middlemen in 1887, King Jaja of Opobo held out heroically—controlling oil markets so smoothly that Johnston lured him aboard a British warship under false "peace talks" flag, arresting and exiling Jaja to St. Vincent!',
        ],
      },
    ],
    typesList: [
      { name: 'Eastern Ijaw Monarchies', description: 'Bonny (Pepple vs Manilla Pepple), Elem Kalabari, Nembe (King Koko), Opobo (King Jaja).', example: 'Monopolized oil exits into Atlantic hulks.' },
      { name: 'Efik Federal Wards (Old Calabar)', description: 'Duke Town, Creek Town, Old Town united under Ekpe legislative & banking discipline.', example: 'Hosted Scottish Presbyterian mission & Hope Waddell.' },
      { name: 'Western Delta / Itsekiri', description: 'Olu of Warri & Governor Nana Olomu guarding Benin River oil trade at Ebrohimi.', example: 'Fierce 1894 siege defending trade sovereignty.' },
    ],
    characteristics: [
      'Meritocratic Canoe-House system allowed talented non-royal apprentices to rise into house heads.',
      'Middleman geography controlled creek choke-points between inland palm belts and European ships.',
      'Ekpe society operated across Calabar and interior Cross River as impartial court, debt collector, and parliament.',
      'Early commercial literacy (pidgin, English trade books, Efik Nsibidi symbols) thrived across Delta ports.',
    ],
    advantages: [
      'Generated immense coastal wealth funding European textiles, salt, hardware, and early coastal schools.',
      'Meritocratic leadership rewarded financial integrity and bravery over lazy birth privilege.',
      'Ekpe credit enforcement fostered reliable cross-ethnic trust between Efik and inland suppliers.',
    ],
    disadvantages: [
      'Fierce house civil wars (e.g., Bonny 1869 Manilla Pepple vs Anna Pepple) disrupted river peace.',
      'Over-dependence on single-commodity oil middleman tolls left cities vulnerable to British steamboats.',
      'Gunboat diplomacy easily tricked/exiled patriotic rulers like Jaja (1887) and Nana (1894).',
    ],
    table: {
      title: 'Leading Niger Delta City-States & Defiant Heroes',
      headers: ['City-State', 'Dominant Group', 'Key Governance / Trade Organ', 'Famous Heroic Leader'],
      rows: [
        ['Bonny & Opobo', 'Ibani Ijaw', 'Amanyanabo + Royal Canoe Houses', 'King Jaja of Opobo (exiled 1887)'],
        ['Old Calabar', 'Efik', 'Obong + Graded Ekpe (Leopard) Society', 'King Eyamba V / Duke Ephraim'],
        ['Nembe-Brass', 'Nembe Ijaw', 'Amanyanabo + War Canoes', 'King Frederick William Koko (1895 Akassa raid)'],
        ['Warri / Benin River', 'Itsekiri', 'Olu & Governor of Benin River', 'Nana Olomu of Ebrohimi (exiled 1894)'],
      ],
    },
    diagram: {
      title: 'Niger Delta Middleman Credit ("Trust") Corridor',
      ascii: `[Igbo/Ibibio/Urhobo Palm Producers] <---(Salt/Cloth Credit)---> [DELTA CANOE HOUSE]\n                                                                          |\n                                                       (Palm Oil Barrels v / European Goods ^)\n                                                                          v\n                                                             [ATLANTIC EUROPEAN SHIPS]`,
      description: 'Delta Houses risked capital extending goods inland on "Trust", collecting palm oil casks back along guarded mangrove rivers.',
    },
    workedExamples: [
      {
        problem: 'Explain TWO reasons why British traders felt desperate to break King Jaja of Opobo and Nana Olomu—leading to the 1887 and 1894 betrayals.',
        steps: [
          'Reason 1 (Direct Profit): British companies hated paying middleman "comey" duties and fixed oil prices to Jaja and Nana—wanting to buy palm oil directly upcountry at rock-bottom farm prices.',
          'Reason 2 (Sovereignty & Competition): Both Jaja (even shipping his own palm oil directly to Liverpool!) and Nana built rival fleets and treaties protecting African markets, defying Consul monopoly.',
        ],
        answer: 'Britain sought to eliminate African middleman profits ("comey") and break Jaja’s and Nana’s sovereign control over inland palm-oil commerce.',
      },
      {
        problem: 'How did Old Calabar’s Ekpe society enable reliable banking credit before formal Nigerian banks existed?',
        steps: [
          'Step 1: Wealthy British and Efik traders extended thousands of bars of cloth/iron upfront on "Trust" expecting palm oil repayment months later.',
          'Step 2: Both African and European members joined top Ekpe grades; if any trader defaulted, Ekpe masked runners sealed his compound and confiscated property cleanly until debt cleared!',
        ],
        answer: 'Ekpe functioned as a cross-cultural supreme commercial court sealing defaulters’ property to guarantee multi-month Trust contracts.',
      },
    ],
    keyPoints: [
      'Niger Delta city-states (Bonny, Opobo, Kalabari, Nembe, Old Calabar, Warri) prospered through Canoe Houses.',
      'Meritocratic Canoe-House promotion allowed capable apprentices like King Jaja to rise to kingship.',
      'Old Calabar’s Ekpe society enforced commercial Trust contracts and Nsibidi writing across Cross River.',
      'Heroic rulers—Jaja of Opobo (1887), Nana Olomu (1894), King Koko (1895)—defended sovereignty fiercely.',
      'British gunboat betrayal and direct steamer intrusion annexed the Oil Rivers Protectorate.',
    ],
    topicSummary:
      'Innovating meritocratic Canoe Houses and Ekpe credit enforcement, Niger Delta city-states commanded Nigeria’s Atlantic gateways until late-19th-century British gunboat conquest.',
    practiceQuestions: [
      { question: 'What was a Canoe House ("Wari") in Niger Delta history, and why was it socially unique?', answer: 'An armed corporate trade-and-family unit centered around giant war canoes where non-royal talent could advance to House Head.', explanation: 'Rewarded enterprise and commercial skill above mere birth.' },
      { question: 'How did the Ekpe society regulate trade and law in Old Calabar?', answer: 'It served as cross-clan legislature, supreme debt-recovery bailiff (sealing defaulters’ warehouses), and guardian of Nsibidi script.', explanation: 'Trusted by both Efik chiefs and foreign ship captains.' },
      { question: 'Summarize King Jaja of Opobo’s rise and the treacherous 1887 plot against him.', answer: 'Born into slavery in Amaigbo, Jaja led Bonny’s Anna Pepple house, founded rich independent Opobo (1869), and shipped oil directly until Consul Harry Johnston lured him onto a gunboat under false truce guarantees and exiled him.', explanation: 'Stands among Nigeria’s great anti-imperial heroes.' },
      { question: 'Who was Nana Olomu, and why did British gunboats attack Ebrohimi in 1894?', answer: 'Wealthy Itsekiri Governor of Benin River whose tightly guarded oil monopoly blocked Royal Niger/British interior access, leading to fierce 1894 siege and his Gold Coast exile.', explanation: 'Similar commercial clash to Opobo.' },
      { question: 'What sparked King Koko of Nembe-Brass’s famous 1895 Akassa Raid?', answer: 'The Royal Niger Company’s punitive trade barriers starved Nembe families of traditional hinterland food and palm markets.', explanation: 'Protested chartered monopoly cruelty.' },
      { question: 'Explain the "Trust System" used between inland farmers, Delta houses, and European ship captains.', answer: 'Advancing manufactured cloth, salt, and tools upfront on credit to be repaid months later with fixed barrels of palm oil.', explanation: 'Required strong legal enforcement like Ekpe and House courts.' },
    ],
  },
  {
    id: 'ng-history-t2-s3',
    levelId: 'sss',
    subjectId: 'ng-history',
    term: 'Second Term',
    order: 12,
    title: 'Sokoto Caliphate & Usman dan Fodio',
    summary:
      '1804 Fulani/Hausa reform Jihad, Sheikh Usman dan Fodio (Degel -> Gudu Hijrah), Abdullahi & Muhammad Bello intellectual leadership, Emirate administration, and lasting Northern legacy.',
    readMinutes: 17,
    notes: [],
    introduction:
      'What could transform fifteen quarrelling, corrupt Hausa city-states into the largest, most literate unified federal empire in 19th-century West Africa within barely six years?! Fired by brilliant preaching against oppressive taxes and pagan syncretism, Sheikh Usman dan Fodio launched the 1804 Sokoto Reform Movement—creating an intellectual Caliphate spanning northern Nigeria cleanly up to the Niger-Benue confluence!',
    definitions: [
      { term: 'Sheikh Usman dan Fodio (1754–1817)', meaning: 'Scholar-reformer at Degel whose peaceful sermons, Arabic/Fulfulde/Hausa poetry, and 1804 Hijrah to Gudu launched the Sokoto Caliphate.' },
      { term: 'Gobir Conflict & Hijrah (1804)', meaning: 'Confrontation with Sarkin Gobir Yunfa who revoked Muslim freedoms and attacked Degel, prompting Dan Fodio’s defensive migration ("Hijrah") to Gudu in Feb 1804.' },
      { term: 'Sokoto Caliphate & Flag-Bearers', meaning: 'Federal Islamic empire led spiritually from Sokoto (Sultan/Caliph) and Gwandu, appointing pious local Flag-Bearer Emirs ("Modibbo/Emirs") across Kano, Zaria, Katsina, Adamawa, Nupe, and Ilorin.' },
      { term: 'Muhammad Bello & Nana Asma’u', meaning: 'Dan Fodio’s scholarly son (second Caliph building Sokoto city & administration) and brilliant poet-daughter Nana Asma’u (pioneering women’s Yan Taru mass education!).' },
      { term: 'Qadiriyya Literary Awakening', meaning: 'Burst of 300+ original Arabic, Hausa (Ajami), and Fulfulde books on justice, medicine, poetry, and economics written by Sokoto leaders.' },
    ],
    formulas: [
      { label: 'Core Causes of the 1804 Jihad', expression: 'Religious Mixing ("Bori")  +  Illegal Bribery & Jangali Over-Taxation  +  Gobir Military Attack  =  Mass Peasant & Scholar Revolt', notes: 'Wait: Oppressed HAUSA farmers ("Talakawa") rallied alongside Fulani herders against cruel Gobir/Hausa kings—proving it was social-religious reform, NOT purely ethnic!' },
      { label: 'Caliphate Dual Administration', expression: 'Sultan at Sokoto (Eastern Emirates: Kano, Katsina, Zaria, Bauchi, Adamawa)  |  Emir of Gwandu (Western Emirates: Nupe, Ilorin, Kebbi)', notes: 'Appointed Waziri supervisors toured Emirates yearly ensuring Sharia courts and Zakat charity stayed honest!' },
    ],
    sections: [
      {
        heading: 'From Peaceful Degel Preaching to 1804 Revolution',
        paragraphs: [
          'For thirty years in Degel (Gobir), Sheikh Usman dan Fodio—backed closely by his younger brother Abdullahi and scholarly son Muhammad Bello—taught Quran, Fiqh, and anti-corruption ethics, denouncing illegal market bribes, unjust conscription of Muslims, and mixed pagan palace rituals.',
          'Alarmed by Usman’s surging popularity, Sarkin Gobir Yunfa banned public conversions, ordered Muslim turbans removed, and marched against Degel. Emulating Prophet Muhammad’s Medina migration, Usman led followers on Hijrah to Gudu (February 21, 1804), got elected Commander of the Faithful (Amir al-Mu’minin), and defeated Gobir’s armoured forces at Tabkin Kwatto despite being outgunned!',
        ],
      },
      {
        heading: 'Federal Emirate Structure, Nana Asma’u, and Economic Boom',
        paragraphs: [
          'Instead of ruling directly from one overcrowded throne, Dan Fodio issued consecrated Flags to fourteen regional leaders—Yakubu in Bauchi, Ibrahim Dabo/Suleiman in Kano, Malam Musa in Zaria, Modibbo Adama in Adamawa, Dendo in Nupe—creating autonomous Emirates linked federally via Sokoto and Gwandu.',
          'Remarkably, Nana Asma’u launched the "Yan Taru" network of roaming female teachers educating rural Hausa wives in poetry and literacy! Safe Sharia highways revived cotton weaving, indigo dyeing, and leather trade across northern Nigeria until British conquest at Burmi in 1903.',
        ],
      },
    ],
    typesList: [
      { name: 'Scholarly Triumvirate', description: 'Usman dan Fodio (spiritual guide), Abdullahi (Gwandu jurist), Muhammad Bello (architect of Sokoto city & 100+ books).', example: 'Bello’s "Infaq al-Maysur" records West African history.' },
      { name: 'Women’s Literacy Movement', description: 'Nana Asma’u’s Yan Taru traveling women educators ("Jajis").', example: 'Composed teaching poems in 3 languages (Arabic, Fulfulde, Hausa).' },
      { name: 'Emirate Judicial & Tax Reform', description: 'Alkali Sharia magistrates, Bayt al-Mal public treasury, fortified "Ribat" frontier towns.', example: 'Abolished arbitrary pre-jihad peasant confiscations.' },
    ],
    characteristics: [
      'Combined social-economic justice (curbing oppressive taxes/bribery) with pure Sunni Islamic revival.',
      'Federalized Flag-Bearer autonomy respected local Emirate leadership while uniting foreign defense.',
      'Unmatched West African literary renaissance (~300 scholarly Arabic/Ajami treatises).',
      'Repelled only by Shehu Al-Kanemi in Borno, leaving Lake Chad independent.',
    ],
    advantages: [
      'Ended centuries of destructive Kano-vs-Katsina-vs-Gobir warfare, unleashing stable commercial peace.',
      'Greatly expanded literacy across northern Nigeria—including rural women via Nana Asma’u.',
      'Established clean administrative districts still mirrored today in Northern Emirate councils.',
    ],
    disadvantages: [
      'Prolonged wars with Kebbi, Ningi, and Middle Belt towns triggered heavy raiding and slavery tensions.',
      'Some later-generation Emirs slipped gently back toward the very taxes Dan Fodio had condemned.',
      'British Maxim guns exploited isolated Emirate defense lines one by one (Bida, Kano, Sokoto 1900–1903).',
    ],
    table: {
      title: 'Before vs After the 1804 Sokoto Reform Movement',
      headers: ['Aspect', 'Pre-1804 Hausa States', 'Sokoto Caliphate Era'],
      rows: [
        ['Political Map', '15 warring disunited city-states', 'Unified federal Caliphate of ~30 peaceful Emirates'],
        ['Law & Taxation', 'Arbitrary bribes, heavy peasant taxes & bori sync', 'Sharia Alkali courts, Zakat/Kharaj, Bayt al-Mal treasury'],
        ['Literacy & Women', 'Narrow court scribes only', 'Mass Ajami literacy + Nana Asma’u’s Yan Taru women schools'],
        ['Regional Trade', 'Interrupted by frequent inter-city tolls/wars', 'Unified highway security boosting Kano textiles & crafts'],
      ],
    },
    diagram: {
      title: 'Federal Governance of the Sokoto Caliphate',
      ascii: `         [AMIR AL-MU'MININ / CALIPH AT SOKOTO] <--- [WAZIRI INSPECTORS]\n                /                                 \\\n[EASTERN EMIRATES (Sokoto Branch)]      [WESTERN EMIRATES (Gwandu Branch)]\nKano | Katsina | Zaria | Bauchi | Adama   Nupe (Bida) | Ilorin | Kebbi`,
      description: 'Splitting direct oversight between Sokoto (East) and Gwandu (West) allowed vast territory to function smoothly without communications overload.',
    },
    workedExamples: [
      {
        problem: 'Debate: Was the 1804 Jihad purely a "Fulani tribal conquest" or a multi-ethnic religious and social revolution? Give THREE historical proofs.',
        steps: [
          'Proof 1 (Cross-Ethnic Ranks): Poor Hausa peasants (Talakawa), Tuareg allies, and non-Fulani clerics joined Usman’s army because they hated Yunfa’s illegal taxes and forced enslavement—while several non-Muslim pastoralist Fulani fought ON Gobir’s side!',
          'Proof 2 (Bauchi Flag-Bearer): Emir Yakubu of Bauchi was NOT ethnic Fulani—proving piety and scholarship mattered more than tribe.',
          'Proof 3 (Manifesto Books): Dan Fodio’s "Kitab al-Farq" explicitly condemned unjust Hausa taxation and bribery rather than targeting ethnic identity.',
        ],
        answer: 'It was primarily a religious and social anti-oppression revolution—attracting suffering Hausa peasants, Bauchi’s non-Fulani Emir Yakubu, and scholars across tribes.',
      },
      {
        problem: 'Highlight the significance of Nana Asma’u’s "Yan Taru" system in early 19th-century Nigerian education history.',
        steps: [
          'Step 1: Rather than restricting schooling to palace sons, Nana Asma’u trained trusted village women ("Jajis") wearing broad straw hats.',
          'Step 2: Jajis travelled safely across villages guiding groups of married rural women directly to Sokoto/regional circles to memorize poetry, hygiene, ethics, and Quranic basics in familiar Hausa and Fulfulde.',
        ],
        answer: 'Nana Asma’u pioneered large-scale rural women’s literacy and teacher-training networks across West Africa.',
      },
    ],
    keyPoints: [
      'Sheikh Usman dan Fodio launched the 1804 Sokoto Jihad after Gobir’s persecution forced the Hijrah to Gudu.',
      'Social complaints (unjust Jangali taxes, bribery, forced slavery) united Hausa farmers and Fulani scholars.',
      'Dan Fodio’s Flag-Bearers unified northern Nigeria federally from Sokoto (East) and Gwandu (West).',
      'Muhammad Bello built Sokoto’s statecraft; Nana Asma’u pioneered women’s Yan Taru mass education.',
      'Caliphate rule endured roughly a century until British conquest (1900–1903 Battle of Burmi).',
    ],
    topicSummary:
      'Triggered by oppression and religious compromise in Gobir, the 1804 Sokoto Jihad forged a literate, federally governed Islamic Caliphate reshaping northern Nigeria’s culture, courts, and cities.',
    practiceQuestions: [
      { question: 'State four major political, economic, and religious causes of the 1804 Sokoto Jihad.', answer: 'Oppressive illegal taxes (Jangali/market tolls), corrupt judges, mixing Islam with pagan bori customs, and Sarkin Gobir Yunfa’s persecution of Degel Muslims.', explanation: 'Combined grievances mobilized wide public backing.' },
      { question: 'Explain the significance of the Hijrah to Gudu (February 1804) and the Battle of Tabkin Kwatto.', answer: 'Following Gobir hostility, Hijrah united believers safely at Gudu under Usman as Amir al-Mu’minin, and surprising victory over Gobir’s heavy cavalry at Tabkin Kwatto convinced wavering Hausa masses.', explanation: 'Marked the decisive military turning point.' },
      { question: 'How were Sokoto Caliphate Emirates organized administratively between Sokoto and Gwandu?', answer: 'Sokoto supervised eastern Emirates (Kano, Katsina, Zaria, Bauchi, Adamawa) while Abdullahi at Gwandu supervised western Emirates (Nupe, Ilorin), monitored by travelling Waziri inspectors.', explanation: 'Balanced regional autonomy with spiritual unity.' },
      { question: 'Describe Nana Asma’u’s contribution to education and scholarship in the Caliphate.', answer: 'She authored dozens of multilingual poems and established the "Yan Taru" roaming women’s literacy movement bringing education to rural wives.', explanation: 'Refutes myths that classical West African scholarship excluded women.' },
      { question: 'Why was Bauchi Emirate under Yakubu important proof against claims of a purely ethnic conquest?', answer: 'Yakubu was a non-Fulani scholar entrusted with a prestigious Jihad flag—showing devotion and justice outweighed tribal descent.', explanation: 'Pious multi-ethnic scholars formed the leadership backbone.' },
      { question: 'In what year and final battle did British forces break Caliphate independence?', answer: '1903, culminating at the Battle of Burmi where Sultan Attahiru I fell fighting heroically.', explanation: 'Afterward, Lugard co-opted surviving Emirate structures into Indirect Rule.' },
    ],
  },
  {
    id: 'ng-history-t2-s4',
    levelId: 'sss',
    subjectId: 'ng-history',
    term: 'Second Term',
    order: 13,
    title: 'Trans-Saharan Trade Routes',
    summary:
      'Ancient desert caravan network linking Nigerian Kano/Katsina/Borno to Tripoli, Fez, and Cairo; Salt-for-Gold/Leather/Kola exchange, Tuareg guides, and spread of Islam & literacy.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Before Portuguese wooden ships ever sighted Nigeria’s Atlantic surf, the mighty Sahara Desert was NOT a barrier—it was an inland "sea" navigated calmly by towering Tuareg-led camel fleets ("Ships of the Desert") carrying gleaming Bilma salt slabs southward and crimson Kano leather northward to Mediterranean markets!',
    definitions: [
      { term: 'Trans-Saharan Trade', meaning: 'Centuries-long overland caravan commerce linking West African savannah hubs (Kano, Katsina, Bornu, Timbuktu) across the Sahara Desert to North Africa.' },
      { term: 'Bornu–Fezzan–Tripoli Route', meaning: 'Direct central-eastern Nigerian highway running from Ngazargamu/Kukawa through Kawar/Bilma salt oases straight north to Tripoli!' },
      { term: 'Tuareg Caravan Guides', meaning: 'Blue-veiled Saharan desert nomads serving as expert star-navigators, camel breeders, oasis protectors, and tariff brokers.' },
      { term: 'Kawar / Taghaza Salt', meaning: 'Pristine desert rock-salt slabs mined at Saharan oases—vital for tropical cooking, livestock nutrition, and leather preservation!' },
      { term: 'Ajami Literacy', meaning: 'Using Arabic script adapted cleanly with diacritics to write native Nigerian languages like Hausa, Kanuri, Yoruba, and Fulfulde.' },
    ],
    formulas: [
      { label: 'Classic Desert Barter Equilibrium', expression: 'North Africa Sends: Rock Salt, Horses, Books, Glass Beads, Firearms  <==Oasis==>  Nigeria Sends: Leather, Kola, Textiles, Ivory, Gold/Captives', notes: 'Wait: Desert salt tasted literally "worth its weight in gold" inside salt-scarce tropical interior plains!' },
      { label: 'Impact on Northern Nigeria', expression: 'Caravan Prosperity  +  Muslim Merchant Quarters (Zango)  +  Quranic Manuscripts  =  Kano, Katsina & Borno Golden Ages', notes: 'Spread of Arabic writing let Kano and Borno keep permanent court archives centuries before European arrival!' },
    ],
    sections: [
      {
        heading: 'Camel Revolutions, Major Routes, and Desert Perils',
        paragraphs: [
          'Crossing 1,600 kilometres of blazing dunes became truly practical around 300–500 AD after Berber/Tuareg herders adopted the one-humped Arabian Camel—capable of marching ten days without drinking while hauling 200 kg loads over broad padded hooves!',
          'Two vital highways touched Nigeria: (1) Western-Central Kano/Katsina -> Air -> Ghat -> Tripoli/Ghadames; and (2) Eastern Bornu -> Bilma (Kawar) -> Murzuk -> Tripoli/Cairo. Caravans travelled strictly in cool autumn/winter months under armed Tuareg escorts—still braving blinding sandstorms ("harmattan/haboob"), poisoned desert wells, and caravan raiders.',
        ],
      },
      {
        heading: 'Cultural, Economic, and Political Legacy Across Nigeria',
        paragraphs: [
          'Trans-Saharan caravans carried far more than salt and red Kano hides: scholar-merchants brought Maliki Sharia jurisprudence, paper libraries, astronomy texts, and North African mud architecture styles into Katsina, Kano, and Bornu!',
          'Cavalry horses imported across the desert empowered Borno and Hausa military empires. Only after 16th–19th-century European ocean steamers offered vastly cheaper Atlantic bulk transport did trans-Saharan camel routes slowly decline.',
        ],
      },
    ],
    typesList: [
      { name: 'Bornu–Kawar–Tripoli Highway', description: 'Oldest direct Nigerian corridor exporting Borno leather/feathers for Barbary horses & Turkish muskets.', example: 'Enriched Mai Idris Alooma’s Bornu.' },
      { name: 'Kano–Air–Ghadames Route', description: 'Moved dyed indigo Kano cloth, kola nuts, and famous "Moroccan" red goatskin.', example: 'Linked Hausa markets directly to Cairo & Fez.' },
      { name: 'Southern Caravan Link (Kola Relay)', description: 'Donkey caravans carrying Asante/Yoruba kola nuts & natron into Kano & Katsina.', example: 'Kano served as Africa’s grand inland transfer hub!' },
    ],
    characteristics: [
      'One-humped camel ("Ship of the Desert") enabled heavy bulk crossings across scorching sand.',
      'Kawar/Bilma oasis salt formed the indispensable southward backbone alongside North African horses.',
      'Islam, Arabic literacy, paper manuscripts, and Ajami writing entered peaceably via literate merchants.',
      'Caravans halted strictly at desert oases to water animals and pay protection tolls to Tuareg guides.',
    ],
    advantages: [
      'Integrated Nigerian crafts, hides, and kola nuts directly into Mediterranean and Middle Eastern markets.',
      'Stimulated urban growth of Kano, Katsina, Ngazargamu, and Kukawa into cosmopolitan cities.',
      'Transplanted libraries, Sharia justice, and advanced architecture across northern Nigeria.',
    ],
    disadvantages: [
      'Exhausting 2-to-3-month crossings risked thirst, blinding dunes, and Tuareg bandits.',
      'Also carried unfortunate trans-Saharan enslaved captives northward through harsh desert heat.',
      'Atlantic Ocean shipping eventually undercut camel transport costs, shifting trade power southwards.',
    ],
    table: {
      title: 'Commodities Traded Along Nigerian Trans-Saharan Routes',
      headers: ['Direction', 'Key Commodities', 'Origin / Destination'],
      rows: [
        ['North -> South (Into Nigeria)', 'Bilma rock salt, Barbary horses, Arabic books, copperware, textiles, muskets', 'Tripoli, Cairo, Kawar Oasis -> Borno, Kano, Katsina'],
        ['South -> North (From Nigeria)', 'Dyed red Kano leather, indigo cloth, kola nuts, ostrich feathers, ivory, captives', 'Kano, Zaria, Borno, Forest belt -> Mediterranean ports'],
      ],
    },
    diagram: {
      title: 'Major Saharan Gateways Into Northern Nigeria',
      ascii: `     [TRIPOLI / FEZ / CAIRO] (Mediterranean Gateways)\n         /                  \\\n  [GHADAMES / AIR]      [MURZUK / KAWAR (Salt)]\n         |                      |\n   [KANO / KATSINA]      [BORNO (Ngazargamu)]\n          \\                    /\n    [SOUTHERN NIGERIAN FORESTS (Kola / Ivory)]`,
      description: 'Kano, Katsina, and Bornu served as bustling inland ports catching desert camels from the north and donkey/canoe routes from the south.',
    },
    workedExamples: [
      {
        problem: 'Give THREE specific reasons why the introduction of the Arabian Camel revolutionized ancient Trans-Saharan commerce.',
        steps: [
          '1. Water & Fat Reserve: Camels survive up to 7–10 days across arid stretches using fat stored inside humps and water-conserving kidneys.',
          '2. Sand-Adapted Anatomy: Wide split padded feet stop sinking in soft dunes, while double eyelashes and closable nostrils shield against Saharan sandstorms.',
          '3. Heavy Payload: One healthy camel carried ~150–200 kg steadily—several times what donkeys could haul across dry wastes.',
        ],
        answer: 'Long dehydration endurance, sand-storm anatomical shields with broad cushioned feet, and heavy cargo payload enabled regular desert crossings.',
      },
      {
        problem: 'Why did Trans-Saharan caravan traffic gradually lose dominance between the 16th and 19th centuries?',
        steps: [
          'Step 1 (Ocean Cheaper): European Atlantic ships docking directly at Lagos, Bonny, and Calabar carried far heavier cargoes faster and cheaper than 2-month desert camel walks.',
          'Step 2 (Shifting Trade Magnetism): Southern coastal palm oil and Atlantic imports pulled West Africa’s economic center of gravity gradually southward.',
        ],
        answer: 'Cheaper, higher-capacity European Atlantic shipping redirected West African commerce toward coastal ports.',
      },
    ],
    keyPoints: [
      'Trans-Saharan trade connected Kano, Katsina, and Bornu directly to Tripoli, Fez, and Cairo.',
      'Camel transport, Tuareg guides, and Kawar/Bilma oasis salt anchored desert logistics.',
      'Key Nigerian exports included dyed red Kano leather, indigo textiles, kola nuts, and ostrich feathers.',
      'The trade imported Islam, Sharia courts, cavalry horses, books, and Ajami script peaceably.',
      'Atlantic Ocean shipping gradually eclipsed desert camel caravans by the late 19th century.',
    ],
    topicSummary:
      'For over a millennium, Trans-Saharan camel caravans united Nigeria’s savannah hubs with North Africa—exchanging rock salt, horses, leather, textiles, and Islamic literacy.',
    practiceQuestions: [
      { question: 'Name two major Trans-Saharan trade routes entering Northern Nigeria and their desert oasis stops.', answer: 'Bornu -> Kawar/Bilma -> Murzuk -> Tripoli route, and Kano/Katsina -> Air -> Ghadames -> Tripoli/Fez route.', explanation: 'Kawar supplied vital desert rock salt.' },
      { question: 'List three items brought southward into Nigeria and three Nigerian items sent northward.', answer: 'Southward: rock salt, Barbary horses, Arabic books/muskets; Northward: red Kano leather, dyed indigo textiles, ivory/kola nuts.', explanation: 'Created enduring Kano and Bornu commercial prosperity.' },
      { question: 'Why is the camel fondly called "the Ship of the Desert"?', answer: 'Because camels endure days without water, haul heavy loads (~200 kg), walk steadily atop soft sand with padded hooves, and shield eyes/nostrils against sandstorms.', explanation: 'No pre-railway vehicle crossed the Sahara reliably without camels.' },
      { question: 'Who were the Tuaregs, and what vital functions kept caravans alive?', answer: 'Saharan desert nomads acting as star navigators, oasis water guides, camel suppliers, and toll-paid escorts.', explanation: 'Without Tuareg expertise, caravans perished in dunes.' },
      { question: 'Explain three lasting cultural and intellectual impacts of Trans-Saharan trade on Nigeria.', answer: 'Peaceful introduction of Islam, Arabic literacy & Ajami Hausa/Kanuri books, and Sharia commercial/court institutions.', explanation: 'Turned Katsina, Kano, and Ngazargamu into centres of learning.' },
      { question: 'What global transport shift weakened Trans-Saharan caravan traffic after the 1500s?', answer: 'Opening of cheaper, bulk Atlantic maritime ocean routes along West Africa’s coast.', explanation: 'Ships shifted trade magnetism toward coastal ports.' },
    ],
  },
  {
    id: 'ng-history-t2-s5',
    levelId: 'sss',
    subjectId: 'ng-history',
    term: 'Second Term',
    order: 14,
    title: 'Early European Contact & Portugal',
    summary:
      'Portuguese maritime exploration (Prince Henry, Ruy de Sequeira 1472, João Afonso d’Aveiro 1485), Benin/Warri diplomatic embassies, spicy pepper trade, and Catholic mission efforts.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Think Europeans arrived in Nigeria wielding colonial flags from day one?! Think again! When Portuguese caravels dropped anchor off Benin and Warri in the 1470s–1480s, African kings negotiated strictly as sovereign equals—demanding European copper manillas, trading hot pepper and ivory on royal palace terms, sending Edo ambassadors to Lisbon, and even corresponding fluently with Rome!',
    definitions: [
      { term: 'Caravel Exploration', meaning: '15th-century agile Portuguese triangular-sailed ships built under Prince Henry the Navigator to bypass Mediterranean Muslim spice tolls by sailing around Africa.' },
      { term: 'Ruy de Sequeira & João Afonso d’Aveiro', meaning: 'Portuguese captains reaching Lagos/Benin waters around 1472 and entering Benin City in 1485–1486 during Oba Ozolua/Esigie’s era.' },
      { term: 'Ohen-Okun / Benin-Lisbon Embassy', meaning: 'Landmark sovereign diplomacy whereby Oba Ozolua sent the Chief of Ughoton as ambassador to Portugal (~1486), exchanging gifts and scholars!' },
      { term: 'Olu Sebastian (Warri) & Domingos', meaning: 'Late-16th-century Itsekiri royal conversion where Warri Crown Prince Domingos studied ten years in Lisbon universities, returning fluent in Portuguese.' },
      { term: 'Coastal Malaria Barrier ("White Man’s Grave")', meaning: 'Tropical mosquitoes and lethal malaria halting European interior conquest for nearly 400 years until 19th-century quinine medicine arrived!' },
    ],
    formulas: [
      { label: 'Three Motives of Early Portuguese Voyages', expression: 'Gold/Pepper Wealth  +  Christian Prester-John Alliance  +  Direct Sea Route to Indian Spices', notes: 'Wait: Initial 1480s–1510s Benin trade centered cleanly on BENIN PEPPER (pimenta del rabo), ivory, and woven Edo cloth—NOT massive slave exports yet!' },
      { label: 'Early Contact Power Dynamic', expression: 'Sovereign African Oba / Olu Controls Ports (Ughoton / Warri)  <==Equal Diplomacy==>  Portuguese Crown Agents', notes: 'Whenever European captains broke Benin trade rules, Oba Esigie banned pepper exports immediately!' },
    ],
    sections: [
      {
        heading: 'Portuguese Motives and Equal Diplomacy With Benin and Warri',
        paragraphs: [
          'Determined to outflank Arab/Venetian spice monopolies in the Mediterranean, Portugal crept down Africa’s Atlantic shoreline—reaching Elmina (1471), Eko/Lagos (naming the lagoon "Lago de Curamo"), and Benin’s river port Ughoton under d’Aveiro around 1485.',
          'Benin treated Lisbon peer-to-peer: Oba Ozolua dispatched Ughoton’s chief as official Ambassador to King John II; Portugal sent priests, textiles, and firearms/advisors when Oba Esigie fought Idah (~1515), while Benin sold pungent Benin pepper, ivory tusks, and prized cotton cloths exported onward to Gold Coast buyers!',
        ],
      },
      {
        heading: 'Why 16th-Century Christianity Had Limited Impact and Coastal Confinement',
        paragraphs: [
          'Although Oba Esigie permitted churches in Benin and Warri’s Olu sent his son Prince Domingos to Lisbon (where Warri maintained Catholic royal sympathies for 200+ years!), mass conversion stalled because priests tied baptism to banning ancestral Benin sacred festivals and polygamy—plus deadly malaria wiped out European missionaries rapidly.',
          'Consequently, for nearly four centuries (1480s–1850s), European ships remained strictly confined to coastal anchorages, trading purely through sovereign African rulers.',
        ],
      },
    ],
    typesList: [
      { name: 'Benin Pepper & Cloth Trade', description: 'Early legal commodities (1485–1520s): Benin pepper, ivory carvings, Edo woven cloths swapped for brass manillas & coral beads.', example: 'Brass manillas supplied Benin’s glowing bronze plaques!' },
      { name: 'Sovereign Diplomatic Ties', description: 'Reciprocal Lisbon-Benin embassies, Portuguese royal letters, bilingual palace interpreters.', example: 'Benin bronze plaques even portray bearded Portuguese soldiers!' },
      { name: 'Early Warri Catholicism', description: 'Olu of Warri hosting Capuchin priests & sending Prince Domingos to Lisbon (~1600).', example: 'Longest pre-colonial Christian royal presence on Nigeria’s coast.' },
    ],
    characteristics: [
      'Early European contact in Nigeria was led overwhelmingly by Portugal (1470s–1590s), later challenged by Dutch, French, and British vessels.',
      'African Obas and Olus retained 100% territorial sovereignty and dictated market customs.',
      'Fatal malaria confined Europeans strictly to ocean ships and coastal trading hulks until 1850s.',
      'Imported Portuguese coral beads and brass manillas enriched Benin court regalia.',
    ],
    advantages: [
      'Expanded Nigerian coastal crops (maize, cassava, sweet potatoes, pineapples arriving gradually from Americas!).',
      'Introduced European literacy, Portuguese diplomacy, and abundant zinc-brass metals for Benin plaques.',
      'Demonstrated dignified mutual African-European sovereign diplomacy in 1500.',
    ],
    disadvantages: [
      'Portugal soon discovered profitable sugar plantations in Sao Tome & Brazil—shifting tragically from pepper to human captives.',
      'Early gun imports quietly raised stakes during neighbouring coastal wars.',
      'Monopolistic trade jealousies provoked Dutch-Portuguese naval friction along Delta mouths.',
    ],
    table: {
      title: 'Early Benin/Warri–Portuguese Exchanges (Late 15th–17th c.)',
      headers: ['Category', 'Nigeria Exported / Offered', 'Portugal Supplied / Introduced'],
      rows: [
        ['Trade Goods', 'Benin pepper, ivory carvings, striped cotton cloth', 'Brass/copper manillas, red coral beads, velvets, mirrors'],
        ['Diplomacy & Learning', 'Ughoton Ambassador (~1486), Prince Domingos of Warri', 'Catholic priests, Lisbon education, diplomatic letters'],
        ['New Food Crops', 'Indigenous yams, palm oil, sorghum', 'Cassava, maize, pawpaw, guava, sweet potato (Columbian exchange)'],
      ],
    },
    diagram: {
      title: 'Early Contact Trade Power Balance (c. 1500 AD)',
      ascii: `[OBA OF BENIN / OLU OF WARRI]  --Controls Ports & Taxes-->  [UGHOTON / ODE-ITSEKIRI]\n              ^                                                       |\n    (Sovereign Choice: Close/Open Market)               (Pepper, Ivory, Brass Trade)\n              |                                                       v\n                                                          [PORTUGUESE CARAVELS]`,
      description: 'Before 19th-century quinine and gunboats, coastal European traders operated strictly at sovereign African kings’ coastal permission.',
    },
    workedExamples: [
      {
        problem: 'Explain THREE reasons why early Portuguese Catholic missions in 16th-century Benin did NOT sweep mass conversions across Edo society.',
        steps: [
          '1. Sacred Kingship Clash: Oba divinity and ancestral palace rituals formed the constitutional glue of Benin—converting fully meant abandoning core civic festivals.',
          '2. Language & Scarcity of Priests: Few missionaries spoke Edo fluently, and harsh malaria deaths left parishes empty for decades.',
          '3. Portuguese Commercial Pivot: Portugal shifted greedily toward Sao Tome sugar and Brazil slave profits—losing interest when Benin restricted male captive exports!',
        ],
        answer: 'Clash with sacred ancestral monarchy, deadly malaria depleting priests, and Portugal’s shift away from Benin toward slave-supplying islands.',
      },
      {
        problem: 'How did 16th-century Portuguese voyages accidentally transform modern Nigerian family diets forever?',
        steps: [
          'Step 1: While connecting West Africa across the Atlantic to Brazil/Americas, Portuguese ships carried sturdy South/Central American food crops.',
          'Step 2: Crops like Cassava (garri/fufu!), Maize (corn), Pineapple, Pawpaw, and Sweet Potatoes adapted brilliantly to Nigerian farms and became daily national staples!',
        ],
        answer: 'Columbian crop exchange via coastal ports introduced cassava, maize, pawpaw, pineapple, and sweet potatoes into Nigerian agriculture.',
      },
    ],
    keyPoints: [
      'Portuguese explorers reached Nigeria’s coast in the 1470s–1480s (d’Aveiro in Benin c. 1485).',
      'Early exchanges focused lawfully on Benin pepper, ivory, and local cloth for brass manillas & coral.',
      'Benin and Warri maintained sovereign equal diplomacy—sending ambassadors and Prince Domingos to Lisbon.',
      'Malaria and local sovereignty confined Europeans strictly to the coastline until mid-19th century.',
      'New-World crops like cassava and maize entered Nigeria via early Atlantic shipping.',
    ],
    topicSummary:
      'Early 15th–16th century Nigerian-Portuguese contact ran on sovereign equality, pepper-for-brass exchange, Lisbon diplomatic embassies, and transformative crop introductions before slave demands scarred the coast.',
    practiceQuestions: [
      { question: 'Name two early Portuguese navigators who visited Benin or Lagos waters in the 1470s–1480s.', answer: 'Ruy de Sequeira (reaching Lagos/Benin coast ~1472) and João Afonso d’Aveiro (entering Benin ~1485).', explanation: 'Initiated four decades of peaceful pepper and brass diplomacy.' },
      { question: 'What non-human commodities dominated earliest 1485–1520 Benin–Portuguese trade?', answer: 'Benin pepper, elephant ivory, and woven cotton cloth traded for copper/brass manillas and coral beads.', explanation: 'Brass manillas fed Benin’s famous royal bronze foundries.' },
      { question: 'Why could 16th-century Europeans NOT march armies inland from Benin or Warri to colonize Nigeria?', answer: 'Deadly coastal malaria decimated unimmunized Europeans, while disciplined African armies and royal port controls held absolute sovereignty.', explanation: 'Only 1850s quinine + steam gunboats shifted that balance centuries later.' },
      { question: 'Describe Warri’s unique 16th–17th century relationship with Portuguese Catholicism.', answer: 'Crown Prince Domingos studied a decade in Lisbon, bringing Catholic devotion back to Ode-Itsekiri where Warri Olus preserved royal chapels across generations.', explanation: 'Rare enduring early coastal Christianity before 19th-century missions.' },
      { question: 'Name four staple crops grown across modern Nigeria today that arrived via early Atlantic contacts.', answer: 'Cassava, maize (corn), sweet potato, and pawpaw/pineapple.', explanation: 'Rapidly adopted by enterprising Nigerian farmers.' },
      { question: 'How did Benin bronzes themselves document early Portuguese contact?', answer: 'Igun court plaques sculpted bearded Portuguese soldiers wearing steel helmets, holding crossbows/matchlocks, and carrying brass manilla rings!', explanation: 'Visual primary historical records cast directly in metal.' },
    ],
  },
  {
    id: 'ng-history-t2-s6',
    levelId: 'sss',
    subjectId: 'ng-history',
    term: 'Second Term',
    order: 15,
    title: 'Atlantic Slave Trade & Abolition',
    summary:
      'Shift from pepper to Middle Passage human trafficking (Bights of Benin & Biafra), firearms-and-war cycle, Olaudah Equiano, 1807 British Abolition, Royal Navy Squadron, and Freetown/Saro returnees.',
    readMinutes: 17,
    notes: [],
    introduction:
      'How did friendly 1485 pepper diplomacy darken into three agonizing centuries of chained coastal barracoons and cramped Middle Passage hulls?! Hungry Caribbean sugar and American cotton plantations craved cheap forced labour—triggering tragic firearms-for-captives cycles across the Bights of Benin and Biafra until heroic Black abolitionists and economic shifts finally forced abolition.',
    definitions: [
      { term: 'Trans-Atlantic Slave Trade (Middle Passage)', meaning: 'Triangular commerce shipping European guns/cloth to West Africa, millions of enslaved Africans across the gruesome Atlantic "Middle Passage" to Americas, and sugar/cotton/rum back to Europe.' },
      { term: 'Bight of Benin & Bight of Biafra', meaning: 'Nigeria’s two huge Atlantic bays—Lagos/Badagry ("Slave Coast" edge) and Bonny/Elem Kalabari/Old Calabar—serving as tragic embarkation zones.' },
      { term: 'Olaudah Equiano (Gustavus Vassa)', meaning: 'Famous Igbo author kidnapped at ~11 in 18th-century eastern Nigeria whose bestselling 1789 autobiography exposed Middle Passage horrors and fueled British abolition!' },
      { term: '1807 Abolition Act & West Africa Squadron', meaning: 'British parliamentary ban forbidding British subjects from slave trading (1807), policed by Royal Navy warships patrolling West African shores freeing "Recaptives" in Freetown.' },
      { term: 'Saro & Aguda Returnees', meaning: 'Freed Yoruba/Igbo recaptives educated in Sierra Leone ("Saro"—like Samuel Ajayi Crowther!) and emancipated Afro-Brazilians ("Aguda") returning to Lagos and Abeokuta.' },
    ],
    formulas: [
      { label: 'Vicious Gun-Slave Cycle', expression: 'Coastal Chiefs Receive European Guns  -->  Raiding Neighbours for Captives  -->  Buy More Guns to Avoid Being Captured!', notes: 'Wait: Even reluctant kings felt trapped buying European firearms solely to defend their own borders against armed rivals!' },
      { label: 'Why Abolition Succeeded (Dual Force)', expression: 'Humanitarian & Black Abolitionists (Equiano, Sharp, Wilberforce)  +  Industrial Revolution Need for Palm Oil & Markets  =  1807 Abolition', notes: 'Industrial machines in Britain needed palm-oil lubricants and consumers—making mass slave export economically obsolete!' },
    ],
    sections: [
      {
        heading: 'Dynamics and Devastating Impact on Nigerian Societies',
        paragraphs: [
          'As European sugar estates exploded in Brazil, Barbados, and Cuba during the 1600s–1700s, Portuguese, Dutch, British, and French captains shifted greedily from pepper to human lives. Notice Benin’s Oba initially banned selling male subjects cleanly around 1516, forcing smugglers toward Allada, Badagry, Lagos, Bonny, and Calabar!',
          'The trade drained millions of Nigeria’s healthiest young farmers, blacksmiths, and weavers—depopulating interior farmbelts, sparking relentless kidnappings along Abeokuta/Oyo wars, eroding ancient moral justice (turning minor debts/accusations into exile), and stalling indigenous manufacturing behind cheap European imports.',
        ],
      },
      {
        heading: 'Struggle for Abolition and Rise of the Saro Generation',
        paragraphs: [
          'Resisted constantly by ship mutinies, runaways, and brave writers like Igbo survivor Olaudah Equiano (1789), Britain outlawed slave trading in 1807 and slavery itself in 1833. The Royal Navy West Africa Squadron intercepted rogue ships—landing rescued captives like young Ajayi (future Bishop Samuel Ajayi Crowther!) in Freetown, Sierra Leone.',
          'Trained as teachers, pastors, printers, and merchants in Sierra Leone, liberated Saro returnees sailed home to Badagry, Abeokuta, Lagos, and Onitsha in the 1840s–1860s alongside skilled Aguda carpenters from Brazil—bringing printing presses, modern Yoruba orthography, and early anti-colonial journalism!',
        ],
      },
    ],
    typesList: [
      { name: 'Triangular Trade Legs', description: 'Leg 1: Europe -> Africa (guns, rum, cloth); Leg 2: Africa -> Americas (Middle Passage captives); Leg 3: Americas -> Europe (sugar, tobacco, cotton).', example: 'Enriched Liverpool, Bristol & Nantes banks.' },
      { name: 'Heroic Resistance & Abolition', description: 'Olaudah Equiano, Ottobah Cugoano, Granville Sharp, Thomas Clarkson, William Wilberforce.', example: 'Equiano’s 1789 memoir shook London politics.' },
      { name: 'Recaptive Homecoming (Saro/Aguda)', description: 'Sierra Leone "Saro" educators & Afro-Brazilian "Aguda" architects returning to Lagos/Abeokuta.', example: 'Samuel Ajayi Crowther translated the Yoruba Bible!' },
    ],
    characteristics: [
      'Peak Nigerian impact hit the Bights of Benin and Biafra throughout the 18th and early 19th centuries.',
      'Abolition combined moral campaigns with British Industrial Revolution economic shifts.',
      '1807 banned the trade; 1833 emancipated enslaved people across British colonies; illegal smuggling continued into the 1850s (Lagos bombarded 1851 over King Kosoko!).',
      'Freed Freetown recaptives became Nigeria’s first Western-educated clergy, journalists, and nationalists.',
    ],
    advantages: [
      'Abolition ended legal transatlantic human trafficking permanently and liberated thousands via Freetown.',
      'Saro & Aguda returnees introduced early bilingual literacy, Nigerian orthography, and classic Brazilian-style Lagos architecture.',
      'Global Black resilience survived across Brazil (Candomblé/Yoruba), Cuba (Lucumi), Haiti, and North America.',
    ],
    disadvantages: [
      'Robbed West Africa of millions of able-bodied youths at peak productive ages.',
      'Deepened communal distrust, kidnapping raids, and destructive 19th-century Yorubaland wars.',
      'Flooded Nigerian markets with European cloth/iron, undercutting local artisan guilds.',
    ],
    table: {
      title: 'Key Milestones of the Slave Trade & Abolition in Nigeria',
      headers: ['Date / Era', 'Milestone', 'Historical Consequence'],
      rows: [
        ['1789', 'Olaudah Equiano publishes his Narrative in London', 'Firsthand Igbo survivor horror exposed Middle Passage cruelty'],
        ['1807', 'British Abolition of Slave Trade Act', 'West Africa Squadron began capturing illegal slave ships'],
        ['1833 / 1840s', 'Emancipation Act & Saro homecoming begins', 'Crowther & Saro educators settled in Badagry, Abeokuta, Lagos'],
        ['1851 / 1861', 'British bombardment of Lagos -> Annexation', 'Britain justified interfering directly inside coastal politics'],
      ],
    },
    diagram: {
      title: 'Atlantic Triangular Trade & Saro Return Loop',
      ascii: `[EUROPE: Guns/Cloth] ---Leg 1---> [WEST AFRICA (Bights of Benin & Biafra)]\n         ^                                     |\n       Leg 3                                 Leg 2 (Middle Passage)\n         |                                     v\n   [AMERICAS: Sugar/Cotton] <------------------+  ==> Post-1807: Recaptives -> Freetown -> [SARO HOME TO NIGERIA!]`,
      description: 'Every leg shifted immense wealth to Atlantic ports while depleting Nigerian populations—until post-1807 recaptives returned carrying vital literacy.',
    },
    workedExamples: [
      {
        problem: 'Explain clearly why BOTH humanitarian ideals AND British Industrial Revolution economics worked together to bring about 1807 abolition.',
        steps: [
          'Humanitarian Engine: Equiano’s vivid survivor testimonies, Quakers, Granville Sharp, and Wilberforce’s parliamentary bills turned British public conscience fiercely against captive ships.',
          'Economic Shift Engine: Britain’s new steam factories needed steady West African PALM OIL to grease spinning machines and clean workers (soap)—meaning live African farmers producing palm oil at home became worth far more to industrialists than plantation slavery!',
        ],
        answer: 'Morality (Equiano/Wilberforce) converged neatly with Industrial capitalism needing West African palm oil lubricants and markets.',
      },
      {
        problem: 'Identify who the "Saro" were and explain TWO concrete ways they reshaped 19th-century Nigeria.',
        steps: [
          'Who: Liberated captives rescued at sea by the Royal Navy, educated in Sierra Leone ("Freetown"), and returning home to Badagry, Abeokuta, and Lagos from 1839 onward.',
          'Impact 1 (Education/Language): Bishop Samuel Ajayi Crowther pioneered standard Yoruba orthography, dictionary/Bible translation, and the Niger Mission up to Lokoja/Onitsha.',
          'Impact 2 (Press & Civic Politics): Saro merchants and professionals launched Lagos’s earliest newspapers and constitutional petitions demanding racial fairness!',
        ],
        answer: 'Freetown-educated Nigerian returnees who launched mother-tongue literacy (Crowther), early schools, print journalism, and pioneer constitutional advocacy.',
      },
    ],
    keyPoints: [
      'Trans-Atlantic slave demand distorted peaceful Nigerian coastal trade into vicious gun-for-captive raiding cycles.',
      'Igbo survivor Olaudah Equiano’s 1789 autobiography became a decisive moral weapon for abolition.',
      'Britain abolished slave trading in 1807, launching Royal Navy patrols and liberating captives in Sierra Leone.',
      'Abolition merged humanitarian pressure with industrial Britain’s shift toward palm oil profits.',
      'Educated Saro (Freetown) and Aguda (Brazil) returnees helped pioneer Nigerian literacy, schools, and journalism.',
    ],
    topicSummary:
      'After devastating Nigerian societies through gun-raiding cycles, the Atlantic slave trade collapsed under abolitionist pressure and industrial shifts—leaving educated Saro returnees to seed modern Nigerian literacy.',
    practiceQuestions: [
      { question: 'Trace the three directional legs of the Trans-Atlantic Triangular Trade.', answer: 'Europe -> West Africa (guns, cloth, alcohol); West Africa -> Americas (enslaved Africans across Middle Passage); Americas -> Europe (sugar, cotton, tobacco).', explanation: 'European shipping merchants profited on every leg.' },
      { question: 'Who was Olaudah Equiano, and how did his 1789 book advance abolition?', answer: 'An Igbo-born survivor enslaved in childhood whose bestselling London memoir exposed kidnapping and Middle Passage brutality, persuading voters and MPs to support abolition.', explanation: 'Refuted racist myths claiming captives lacked humanity.' },
      { question: 'Explain the "Gun-Slave Cycle" trapping 18th-century kingdoms.', answer: 'Kingdoms bought European firearms to avoid defeat, needing more captives to pay for gunpowder—perpetuating endless raiding wars.', explanation: 'Made disarmament nearly impossible unilaterally.' },
      { question: 'Why did British factory owners begin favouring abolition around 1800?', answer: 'Industrial machinery and growing cities craved West African palm oil lubricants/soap and free cash consumers more than slave-grown sugar estates.', explanation: 'Economic self-interest aligned with abolitionists.' },
      { question: 'Distinguish the "Saro" from the "Aguda" in 19th-century Lagos and Abeokuta history.', answer: 'Saro were liberated West Africans educated in Sierra Leone; Aguda were emancipated Afro-Brazilian returnees bringing skilled masonry and architecture.', explanation: 'Both shaped modern southern Nigerian urban culture.' },
      { question: 'Name three destructive long-term impacts of the Atlantic slave trade on Nigeria.', answer: 'Loss of millions of productive youths, prolonged insecurity/civil wars weakening states, and decline of local craft industries.', explanation: 'Set back demographic and industrial growth severely.' },
    ],
  },
  {
    id: 'ng-history-t2-s7',
    levelId: 'sss',
    subjectId: 'ng-history',
    term: 'Second Term',
    order: 16,
    title: 'Legitimate Trade (Palm Oil & Cocoa)',
    summary:
      'Transition from human trafficking to raw commodity export ("Oil Rivers" palm oil, Yorubaland cocoa, rubber, groundnuts), Credit Trust friction, Goldie’s Royal Niger Company monopoly, and scramble trigger.',
    readMinutes: 16,
    notes: [],
    introduction:
      'When Britain banned British slave ships in 1807, sailors didn’t sail away peacefully from Nigeria’s rivers—they hungered immediately for "Legitimate Commerce"! What fueled Europe’s roaring steam trains, soap bars, candles, and chocolate bars? Nigerian PALM OIL from the Delta ("Oil Rivers"), COCOA from Abeokuta/Ibadan, and GROUNDNUTS—yet European greed to cut out African middlemen sparked the violent colonization of Nigeria!',
    definitions: [
      { term: 'Legitimate Trade (Commerce)', meaning: '19th-century post-abolition export of peaceful raw cash commodities—primarily palm oil, palm kernels, cocoa, groundnuts, ivory, and cotton—replacing human captives.' },
      { term: 'Oil Rivers', meaning: '19th-century European nickname for the Niger Delta creeks (Bonny, Opobo, Brass, Calabar, Benin River) exporting vast quantities of industrial palm oil.' },
      { term: 'Court of Equity (1854)', meaning: 'Joint Bonny/Delta arbitration panel pairing African kings and European captains to settle commercial Trust contract disputes peacefully before gunboats took over.' },
      { term: 'Sir George Taubman Goldie & RNC', meaning: 'British imperialist who merged rival British river companies in 1879/1886 into the chartered Royal Niger Company, crushing African competition along the Niger!' },
      { term: 'Quinine Prophylaxis (1854 Pleiad)', meaning: 'Dr. William Baikie’s 1854 steam expedition proving daily quinine halted fatal malaria—unlocking direct European steamer trade straight up the Niger River!' },
    ],
    formulas: [
      { label: 'Why Legitimate Trade Led Directly to Colonization', expression: 'Quinine Steamers Reach Interior  +  European Monopoly Greed (Goldie)  +  Middleman Resistance (Jaja/Nana)  ==>  British Gunboat Conquest!', notes: 'Wait: "Legitimate" trade did NOT preserve African freedom—falling 1870s European depression pushed firms to crush African middlemen and seize inland territory!' },
      { label: 'Regional Cash-Crop Shift', expression: 'East/Delta: Palm Oil & Kernels  |  West: Cocoa (Agege/Ibadan 1880s+) & Rubber  |  North (Rail Era): Groundnut Pyramids & Cotton', notes: 'Cash crops shifted Nigerian farmers partly away from pure food yams/millet toward global export markets!' },
    ],
    sections: [
      {
        heading: 'From Slaves to Oil Rivers Palm Oil, Cocoa, and Quinine Breakthroughs',
        paragraphs: [
          'Surprisingly, small inland farmers actually thrived more under palm oil than slave raiding—ANY hardworking Igbo, Ibibio, or Urhobo household could harvest palm bunches, press oil into puncheon casks, and earn brass rods or cloth! Later in the 1870s–1890s, Agege/Lagos pioneers like J.K. Coker and Abeokuta/Ibadan farmers launched thriving COCOA plantations.',
          'Meanwhile in 1854, Dr. William Baikie steered the iron steamer "Pleiad" up the Niger and Benue rivers WITHOUT a single European malaria death thanks to daily quinine doses—proving European steamboats could finally bypass coastal middlemen!',
        ],
      },
      {
        heading: 'George Goldie’s Royal Niger Company and Fall of Coastal Middlemen',
        paragraphs: [
          'Peaceful "Courts of Equity" briefly managed disputes cleanly—until the 1870s European price slump! Sir George Goldie fused cutthroat British river merchants into the United African Company (1879), crushed French rivals, signed hundreds of dubious X-marked "treaties" along the Niger, and won a Royal Charter in 1886 as the Royal Niger Company (RNC).',
          'Using private gunboats and heavy tariffs, the RNC bankrupted Brass traders (triggering King Koko’s 1895 raid), helped smash King Jaja (1887), Nana Olomu (1894), and Bida/Ilorin (1897)—handing Britain formal protectorate control in 1900 for £865,000 buyout!',
        ],
      },
    ],
    typesList: [
      { name: 'Oil Rivers Palm Trade', description: 'Industrial grease, soap & candles harvested by Igbo/Ibibio/Urhobo families & shipped via Delta Houses.', example: 'Made Bonny & Opobo global oil capitals.' },
      { name: 'Western Cocoa Revolution', description: 'Introduced via Fernando Po / Agege Planters’ Union (1880s+), booming across Ibadan, Ife, Ondo, Ekiti.', example: 'Funded later Western Region free schools!' },
      { name: 'Chartered RNC Monopoly', description: 'George Goldie’s private company wielding army, courts, flag, and custom duties (1886–1899).', example: 'Directly paved way for British Northern/Southern Nigeria!' },
    ],
    characteristics: [
      'Lowered barrier to wealth: peasant families harvested palm trees instead of relying on warlord capture.',
      '1854 Pleiad quinine voyage opened interior Niger-Benue waterways safely to European steamers.',
      'Coercion remained: domestic slavery surged temporarily inside Nigeria to porter/paddle heavy oil casks!',
      'Ended in bitter British monopoly clashes leading directly to military annexation.',
    ],
    advantages: [
      'Halt of overseas human export let Nigerian villages rebuild population stability.',
      'Democratized export cash earnings down to industrious rural palm and cocoa farmers.',
      'Expanded early steam transport, mission schools, and commercial banking along Nigerian coasts.',
    ],
    disadvantages: [
      'Tragically triggered internal household/plantation labour slavery for heavy oil porterage.',
      'Unfair European monopoly price-fixing (RNC) starved African middlemen like Brass and Opobo.',
      'Directly opened Nigeria’s interior to European partition and British colonial conquest.',
    ],
    table: {
      title: 'Atlantic Slave Trade vs 19th-Century Legitimate Commerce',
      headers: ['Feature', 'Slave Trade Era', 'Legitimate Trade Era'],
      rows: [
        ['Primary Exports', 'Enslaved men, women, youths', 'Palm oil, palm kernels, cocoa, ivory, rubber'],
        ['Who Controlled Wealth', 'Warlords & armed coastal kings', 'Widened to rural smallholder oil/cocoa farmers + Houses'],
        ['European Presence', 'Confined strictly on coastal hulks (malaria)', 'Post-1854 quinine steamers pushed deep up Niger/Benue'],
        ['Political Outcome', 'Internal gun-raiding insecurity', 'Monopoly clashes -> 1885 Berlin Partition & Conquest'],
      ],
    },
    diagram: {
      title: 'How Legitimate Trade Paved the Road to Colonization',
      ascii: `[1807 Abolition] -> [Palm Oil Boom] -> [1854 Quinine Steamers Bypass Coast]\n        |\n[1886 RNC Chartered Monopoly] -> [Jaja/Nana/Brass Crushed] -> [1900 British Protectorates]`,
      description: 'Rather than protecting sovereignty, rising palm-oil stakes and quinine river steamers drove European firms to demand direct colonial rule.',
    },
    workedExamples: [
      {
        problem: 'Explain the great irony of "Legitimate Trade": why did stopping slave exports actually lead to INCREASED domestic slavery inside some Nigerian palm belts AND accelerate colonial conquest?',
        steps: [
          'Irony 1 (Domestic Labour): Without roads or trucks, carrying heavy 300-kg palm-oil puncheons from interior groves to rivers and paddling giant Delta canoes demanded intense manual labour—raising demand for captive farm/canoe labourers internally.',
          'Irony 2 (Conquest Trigger): Once British firms relied on palm oil and mastered quinine steamers (1854), price crashes pushed Goldie and consuls to destroy protective middlemen (Jaja, Nana, Benin) and annex territories outright.',
        ],
        answer: 'Heavy palm-oil transport briefly expanded internal labour captivity while European monopoly greed over oil triggered armed annexation.',
      },
      {
        problem: 'State TWO vital roles Sir George Goldie’s Royal Niger Company (1886–1899) played in turning central/northern Nigeria into a British colony.',
        steps: [
          'Role 1 (Diplomatic Barrier): Goldie’s hundreds of river treaties blocked rival French and German claims at the 1884–85 Berlin Conference, winning the Niger Basin for Britain.',
          'Role 2 (Military Precedent): The RNC Constabulary fought Nupe (Bida) and Ilorin in 1897, holding territory directly until Britain bought out Goldie’s charter on Jan 1, 1900.',
        ],
        answer: 'Secured British monopoly against France/Germany via Berlin-era treaties and fielded a private army conquering Nupe/Ilorin before the 1900 Crown takeover.',
      },
    ],
    keyPoints: [
      'Legitimate Trade replaced human captives with palm oil, kernels, cocoa, groundnuts, ivory, and rubber.',
      'Niger Delta creeks became Europe’s vital "Oil Rivers", democratizing income to peasant oil farmers.',
      'Dr. William Baikie’s 1854 Pleiad voyage proved daily quinine defeated malaria—opening interior rivers.',
      'Sir George Goldie’s Royal Niger Company (1886) monopolized Niger trade and excluded French/African rivals.',
      'Conflict between European firms and Delta middlemen directly catalyzed British colonial conquest.',
    ],
    topicSummary:
      'Driven by industrial demand for palm oil and unlocked by 1854 quinine river steamers, 19th-century Legitimate Trade enriched rural cash-crop farmers while pulling Nigeria directly into European imperial rivalry.',
    practiceQuestions: [
      { question: 'Define "Legitimate Trade" and list four major Nigerian commodities exported during that era.', answer: 'Post-1807 peaceful trade in natural commodities replacing slave exports—primarily palm oil, palm kernels, cocoa, and groundnuts/rubber/ivory.', explanation: 'Fueled European industrial soap, lubricants, and food industries.' },
      { question: 'Why was Dr. William Baikie’s 1854 "Pleiad" expedition a major turning point in Nigerian history?', answer: 'Consistent quinine prophylaxis kept all crew alive without malaria deaths—breaking the 400-year coastal barrier so European steamers entered the Niger/Benue safely.', explanation: 'Enabled Lokoja and Onitsha inland trading stations.' },
      { question: 'Compare how ordinary village farmers benefited more from palm oil export than from the old slave trade.', answer: 'Any household could harvest palm fruit and sell oil safely for cloth/salt, unlike slave raiding which enriched only violent warlords and kings.', explanation: 'Encouraged peaceful rural enterprise.' },
      { question: 'What were Courts of Equity (from 1854), and why did they later break down?', answer: 'Joint African-European merchant councils arbitrating Trust debt disputes in Delta ports; they collapsed when British consuls and firms backed monopoly force over mutual compromise.', explanation: 'Early experiment in joint commercial law.' },
      { question: 'Who was Sir George Taubman Goldie, and how did the Royal Niger Company aid British colonization?', answer: 'British financier who consolidated rival firms into the RNC (chartered 1886), signed treaties excluding France/Germany, enforced monopolies, and conquered Bida/Ilorin before the 1900 Crown takeover.', explanation: 'Acted essentially as a private colonial government.' },
      { question: 'Which Nigerian region launched the rapid Cocoa boom during the 1880s–1920s?', answer: 'Western Nigeria (led by Lagos/Agege planters like J.K. Coker spreading into Abeokuta, Ibadan, Ife, and Ondo).', explanation: 'Became Western Nigeria’s flagship export pillar.' },
    ],
  },
];
