import type { ExtraSubjectTopic } from '../../types';

export const GOV_SSS_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'gov-2',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'Second Term',
    order: 9,
    title: 'Federalism, Systems & Political Parties',
    summary:
      'Origins and structure of Nigerian federalism, Federal Character principle, revenue allocation challenges, state creation, and comparative party dynamics.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Governing over 250 ethnic groups across coastal creeks, rain forests, and Sahel savannas within one border requires balancing central unity with regional self-rule. Since the 1954 Lyttelton Constitution, Federalism has remained Nigeria’s core framework for power-sharing, resource distribution, and minority inclusion.',
    definitions: [
      { term: 'Federalism', meaning: 'Constitutional system dividing sovereign powers between one central government and coordinate state/regional governments so neither can abolish the other.' },
      { term: 'Federal Character Principle', meaning: 'Constitutional rule (Section 14(3)) ensuring appointments to federal ministries, military, and agencies reflect Nigeria’s state diversity so no region dominates.' },
      { term: 'Secession', meaning: 'Unilateral withdrawal of a component region from a federation (forbidden under Nigeria’s Constitution, which calls Nigeria "one indivisible and indissoluble sovereign state").' },
      { term: 'Bicameralism', meaning: 'Two-chamber legislature—in Nigeria, the Senate (equal 3 per state + 1 FCT = 109) protecting smaller states, and House of Representatives (360 based on population).' },
      { term: 'Derivative Principle', meaning: 'Revenue-allocation rule returning a fixed share (currently 13%) of natural resource proceeds to the producing state.' },
    ],
    formulas: [
      { label: 'National Assembly Composition', expression: '109 Senators (3×36 + 1 FCT) + 360 Reps = 469 Federal Lawmakers', notes: 'Equal Senate seats protect smaller population states against majoritarian dominance.' },
      { label: 'Reasons for Federalism', expression: 'Fear of Minority Domination + Cultural Diversity + Large Landmass + Economic Synergy', notes: 'Contrast with small homogeneous Unitary states like Ghana.' },
    ],
    sections: [
      {
        heading: 'Evolution of Nigerian Federalism (1954 to 36 States)',
        paragraphs: [
          'Nigeria adopted true federalism under the 1954 Lyttelton Constitution with three regions (North, West, East). To allay fears of ethnic minority domination and prevent any single region from holding an absolute majority (such as Northern Region holding >50% of population and landmass before 1967), Nigeria evolved from 3 regions (1954) → 4 regions (Mid-West, 1963) → 12 states (Gowon, 1967) → 19 states (Murtala, 1976) → 21 (1987) → 30 (1991) → 36 states + FCT (Abacha, 1996).',
          'Because military regimes governed hierarchically from Dodan Barracks/Aso Rock, Nigeria’s federalism retains unusually strong central Exclusive powers (68 items including police, mines, currency) compared to classic US or Swiss federalism.',
        ],
      },
      {
        heading: 'Challenges of Nigerian Federalism & Party Alignment',
        paragraphs: [
          'Recurring federal friction centres on Revenue Allocation (Derivation vs Population vs Landmass), Resource Control demands in the Niger Delta, State Police debates, and balancing Federal Character quotas against pure civil-service merit.',
          'To stop purely ethnic political parties (which wrecked the First Republic’s NPC/NCNC/AG rivalry), modern electoral law mandates multi-state national party offices and requires winning both national plurality AND ≥25% of votes in at least two-thirds (24) of Nigeria’s 36 states + FCT to clinch the Presidency.',
        ],
      },
    ],
    typesList: [
      { name: 'Dual (Classic) Federalism', description: 'Federal and state governments operate strictly within separate constitutional spheres.', example: 'Early United States.' },
      { name: 'Cooperative Federalism', description: 'Joint federal-state execution on health, roads, security, and education.', example: 'Modern Germany, UBEC in Nigeria.' },
      { name: 'Quasi-Federalism', description: 'Federal structure heavily tilted toward central fiscal and security dominance.', example: 'Post-military Nigerian Constitution (68 Exclusive items).' },
    ],
    characteristics: [
      'Two constitutional tiers (Federal & State) plus constitutionally guaranteed Local Government Councils',
      'Bicameral National Assembly balances population (House) with state equality (Senate)',
      'Supremacy of the written 1999 Constitution interpreted by the Supreme Court',
      'Minimum 13% derivation paid to oil/mineral-producing states under Section 162(2)',
    ],
    advantages: [
      'Contains ethnic minority fears while preserving national economic scale and common market',
      'Brings governance closer to grassroots through 36 state capitals',
      'Allows states to pioneer tailored education and agricultural policies',
    ],
    disadvantages: [
      'Expensive overhead across 36 governors, state assemblies, and duplicate parastatals',
      'Federal Character quotas can sideline qualified merit candidates if poorly applied',
      'Over-centralized FAAC dependency discourages states from growing local IGR',
    ],
    table: {
      title: 'Evolution of Nigeria’s Regions and States',
      headers: ['Year', 'Leader / Constitution', 'Units Created'],
      rows: [
        ['1954', 'Lyttelton Constitution', '3 Regions (North, West, East) + Lagos FCT'],
        ['1963', 'First Republic Act', '4 Regions (added Mid-Western Region)'],
        ['1967', 'Gen. Yakubu Gowon', '12 States (first state split before Civil War)'],
        ['1976', 'Gen. Murtala Muhammed', '19 States + Abuja FCT planned'],
        ['1996', 'Gen. Sani Abacha', '36 States + Abuja FCT (current map)'],
      ],
    },
    diagram: {
      title: 'Dual Representation in Nigeria’s National Assembly',
      ascii: `                 NATIONAL ASSEMBLY
                 /               \\
      SENATE (109)               HOUSE OF REPS (360)
  3 per State + 1 FCT         Allocated by Population
  (Protects small states)     (Reflects majority voters)`,
      description: 'Bicameralism prevents large-population states from dominating small states while preserving majority voice.',
    },
    workedExamples: [
      {
        problem: 'Explain four factors that made Federalism necessary in Nigeria.',
        steps: [
          'Cultural/Ethnic Diversity: Over 250 distinct languages, customs, and religions require regional autonomy.',
          'Fear of Domination: Minorities feared majority domination by Hausa-Fulani, Yoruba, or Igbo blocs under a unitary setup.',
          'Large Geographic Size & Population: Huge landmass and 200M+ people cannot be administered efficiently from one desk.',
          'Historical Colonial Regions: North and South were governed separately from 1914 until 1954 integration.',
        ],
        answer: 'Ethnic diversity, minority fears, large size/population, and historical regional structure.',
      },
      {
        problem: 'State the constitutional requirement (Section 134) for winning Nigeria’s Presidential election on the first ballot.',
        steps: [
          'Highest total number of valid votes cast nationwide (plurality).',
          'AND at least 25% (one-quarter) of votes cast in at least two-thirds (24) of the 36 States plus FCT.',
        ],
        answer: 'Highest national votes PLUS ≥25% in at least 24 States and FCT.',
      },
    ],
    keyPoints: [
      '1954 Lyttelton Constitution formally launched Nigerian federalism',
      'Nigeria grew from 3 regions (1954) → 4 (1963) → 12 (1967) → 19 (1976) → 36 states (1996)',
      'Senate (109) guarantees equal state voice; House of Reps (360) reflects population',
      'Federal Character prevents single-region monopoly in federal appointments',
      '1999 Constitution reserves 68 Exclusive Federal powers and 13% mineral derivation',
    ],
    topicSummary:
      'Nigerian federalism manages vast diversity through shared powers, bicameralism, 36 states, Federal Character balancing, and national-spread electoral rules.',
    practiceQuestions: [
      { question: 'Which constitution formally introduced true federalism in Nigeria?', answer: 'The 1954 Lyttelton Constitution.', explanation: 'Established clear exclusive and concurrent federal/regional lists.' },
      { question: 'How many Senators represent each state in Nigeria’s Senate?', answer: '3 Senators per state (plus 1 for FCT = 109).', explanation: 'Equal state representation protects smaller states.' },
      { question: 'What is the purpose of the Federal Character Commission?', answer: 'To ensure equitable spread of federal appointments across all states and FCT.', explanation: 'Prevents ethnic or regional sectional dominance.' },
      { question: 'Which military head of state increased Nigeria from 4 regions to 12 states in 1967?', answer: 'General Yakubu Gowon.', explanation: 'Created 6 Northern and 6 Southern states on May 27, 1967.' },
      { question: 'State one major revenue-allocation problem in Nigerian federalism.', answer: 'Over-reliance of states on monthly FAAC oil allocations and disputes over derivation vs population.', explanation: 'Low local IGR leaves states fiscally dependent on Abuja.' },
      { question: 'Define "secession".', answer: 'The unilateral attempt by a constituent region/state to break away from an existing federation.', explanation: 'Forbidden under Nigeria’s Constitution.' },
    ],
  },
  {
    id: 'sss-government-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'Second Term',
    order: 10,
    title: 'Electoral Systems & INEC in Nigeria',
    summary:
      'Simple plurality (First-Past-The-Post), Absolute Majority, Proportional Representation, delimitation and gerrymandering, and INEC’s statutory duties.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Even in a democracy, HOW votes are counted determines who enters parliament: a party winning 38% of votes can win 60% of seats under one rule or exact 38% under another! Understanding Electoral Systems alongside INEC’s statutory duties explains election outcomes and anti-rigging reforms.',
    definitions: [
      { term: 'Simple Plurality (First-Past-The-Post)', meaning: 'Candidate with the highest single vote count wins the constituency seat—even without scoring >50% of total votes (used in UK & Nigeria NASS).' },
      { term: 'Absolute Majority (Two-Round Runoff)', meaning: 'Winner must exceed 50% of valid votes cast; otherwise top two contenders face a second runoff ballot.' },
      { term: 'Proportional Representation (PR)', meaning: 'Party seats awarded directly in proportion to total vote share percentage rather than winner-take-all single-member districts.' },
      { term: 'Gerrymandering', meaning: 'Deliberately redrawing constituency boundaries in distorted shapes to favour one ruling party artificially.' },
      { term: 'INEC (Independent National Electoral Commission)', meaning: 'Nigeria’s constitutionally established body registering voters/parties, conducting federal/governorship elections, and announcing official results.' },
    ],
    formulas: [
      { label: 'Plurality vs Majority Threshold', expression: 'Plurality = Most Votes (e.g., 35% beats 33%, 32%)  |  Absolute Majority = > 50% of valid votes', notes: 'Wait: Nigeria Presidential requires BOTH plurality AND ≥25% in 24 states + FCT!' },
      { label: 'Electoral Cycle Steps', expression: 'Delimitation → Voter Register → Party Primaries → Accreditation (BVAS) → Vote & Collation → Tribunal', notes: 'Independent Election Tribunals resolve post-election disputes.' },
    ],
    sections: [
      {
        heading: 'Comparing Plurality, Majority & Proportional Representation',
        paragraphs: [
          'First-Past-The-Post (Simple Plurality) is cheap, simple to count, creates a clear local MP per constituency, and fosters stable single-party majorities. Its main flaw is "wasted votes": in a three-way race (36%, 34%, 30%), 64% voted against the winner!',
          'Proportional Representation (used in South Africa and Israel) ensures every 1% of national vote wins ~1% of legislative seats—fair to small parties and women—yet weakens direct MP accountability to one town and creates fragile multi-party coalitions.',
        ],
      },
      {
        heading: 'Functions, Challenges & Reforms of INEC',
        paragraphs: [
          'INEC compiles and updates the National Voters’ Register, registers and monitors political parties’ finances, delimits federal constituencies fairly every census cycle, conducts Presidential/NASS/Gubernatorial/State Assembly polls, and deploys BVAS accreditation and IReV result viewing.',
          'Nigeria’s State Independent Electoral Commissions (SIECs) conduct Local Government elections separately. Persistent electoral threats include vote-buying, thuggery, logistical delays, and delayed funding—requiring true financial independence (first-line charge from Consolidated Revenue Fund) and swift prosecution of electoral offenders.',
        ],
      },
    ],
    typesList: [
      { name: 'Simple Plurality (FPTP)', description: 'Winner needs only 1 vote more than runner-up.', example: 'Senate, House of Reps, UK House of Commons.' },
      { name: 'Proportional Representation (List PR)', description: 'Seats match party vote % closely.', example: 'South Africa National Assembly.' },
      { name: 'Bye-Election vs Run-Off', description: 'Bye-election fills a single vacant seat (death/resignation); Run-off breaks ties or failure to reach required threshold.', example: 'INEC holds bye-election within 30–90 days after seat vacancy.' },
    ],
    characteristics: [
      'Free and fair elections require secret ballots, neutral electoral commission, updated voter roll, and open collation',
      'Delimitation must balance roughly equal population quotas per constituency without gerrymandering',
      'Electoral tribunals examine petitions strictly after declared results',
      'Second Ballot forces consensus >50% so winners hold clear popular mandate',
    ],
    advantages: [
      'Plurality elections are easy for low-literacy voters to grasp and produce decisive majorities',
      'Proportional representation stops dominant parties from crushing 30%-share minorities',
      'Electronic accreditation (BVAS) curtails ghost voting and ballot-box stuffing',
    ],
    disadvantages: [
      'FPTP leaves huge numbers of losing-district voters unrepresented in Parliament',
      'Second-round runoffs double election costs and voter fatigue',
      'Non-independent funding exposes commissions to incumbent executive pressure',
    ],
    table: {
      title: 'Comparison of Major Electoral Systems',
      headers: ['System', 'Win Rule', 'Strength', 'Weakness'],
      rows: [
        ['Simple Plurality (FPTP)', 'Highest single vote', 'Simple, strong local MP link', 'Winner may score <40%; wastes votes'],
        ['Absolute Majority (2-Round)', '>50% of valid votes', 'Winner backed by real majority', 'Expensive second runoff election'],
        ['Proportional Rep (PR)', '% Seats ≈ % Votes', 'Fair to minorities; fewer wasted votes', 'No single local MP; unstable coalitions'],
      ],
    },
    diagram: {
      title: 'Stages of a Credible Election',
      ascii: `  1. Fair Delimitation & Clean Register ──► 2. Party Primaries & Campaigns
                                                      │
  4. Transparent Collation & Tribunals ◄── 3. Secret Voting & BVAS Check`,
      description: 'Election integrity fails if fraud corrupts ANY link from registration through collation.',
    },
    workedExamples: [
      {
        problem: 'In a three-party constituency race: Party A scores 42,000, Party B 38,000, Party C 30,000 (Total 110,000). Who wins under (a) Simple Plurality and (b) Absolute Majority?',
        steps: [
          '(a) Simple Plurality: Party A has the highest score (42,000) and wins immediately!',
          '(b) Absolute Majority requires > 50% of 110,000 = > 55,000 votes.',
          'Since Party A has only 42,000 (38.2%), NO winner emerges on ballot 1; Party C drops out and A vs B face a second runoff.',
        ],
        answer: '(a) Party A wins immediately   (b) Runoff required between Party A and Party B.',
      },
      {
        problem: 'List four statutory functions of INEC under Nigeria’s 1999 Constitution.',
        steps: [
          'Organize, undertake, and supervise all Federal and State elections (Presidential, NASS, Governorship, State Assembly).',
          'Register political parties and audit their annual accounts and campaign spending.',
          'Compile, maintain, and revise the National Voters’ Register.',
          'Divide Nigeria into senatorial districts and federal/state constituencies without gerrymandering.',
        ],
        answer: 'Conduct federal/state polls, register/audit parties, maintain voters’ roll, and delimit constituencies.',
      },
    ],
    keyPoints: [
      'Simple Plurality elects highest single vote even below 50%',
      'Absolute Majority demands >50%, often via second runoff ballot',
      'Proportional Representation allocates seats proportional to party vote shares',
      'Gerrymandering manipulates district lines for unfair partisan advantage',
      'INEC conducts Federal & State polls; SIECs conduct Local Government polls',
    ],
    topicSummary:
      'Electoral rules shape legislative representation while INEC safeguards registration, party monitoring, delimitation, and transparent ballot collation.',
    practiceQuestions: [
      { question: 'Define "gerrymandering".', answer: 'Manipulating constituency boundaries dishonestly to favour a ruling political party.', explanation: 'Distorts fair geographic representation.' },
      { question: 'Differentiate a bye-election from a general election.', answer: 'A bye-election fills a single seat vacated mid-term (by death/resignation); a general election renews the entire legislature/executive periodically.', explanation: 'Bye-elections occur only in affected districts.' },
      { question: 'Which electoral system minimizes wasted votes for smaller political parties?', answer: 'Proportional Representation (PR).', explanation: 'Even small parties crossing the threshold earn matching seats.' },
      { question: 'Which commission conducts Local Government chairmanship elections in Nigeria?', answer: 'State Independent Electoral Commission (SIEC).', explanation: 'INEC handles Federal and State elections.' },
      { question: 'State one major criticism of Simple Plurality (First-Past-The-Post).', answer: 'A candidate opposed by over 60% of split voters can still win the seat.', explanation: 'Vote splitting creates unrepresentative outcomes.' },
      { question: 'What is an electoral tribunal?', answer: 'A special judicial panel established to hear and resolve petitions challenging election results.', explanation: 'Provides peaceful legal settlement after voting.' },
    ],
  },
  {
    id: 'sss-government-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'Second Term',
    order: 11,
    title: 'Civil Service & Public Corporations',
    summary:
      'Characteristics of the Civil Service (anonymity, neutrality, permanence), classes, Ombudsman/Control, Public Corporations vs Privatization/Commercialization.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Ministers and Presidents change every four years, yet schools stay open, visas get stamped, and hospitals treat patients daily. That continuous administrative backbone is the Civil Service, complemented by state-owned Public Corporations built to supply essential utilities like water, ports, and power.',
    definitions: [
      { term: 'Civil Service', meaning: 'The permanent, non-partisan body of career civil servants inside government ministries who advise ministers and implement public policy.' },
      { term: 'Political Neutrality & Anonymity', meaning: 'Civil servants avoid partisan politics so they serve any elected party loyally, while receiving neither public credit nor public blame (Ministers answer to Parliament).' },
      { term: 'Bureaucracy (Red Tape)', meaning: 'Hierarchical file-and-rule administration promoting fairness yet risking slow delays when overly rigid.' },
      { term: 'Public Corporation (Parastatal)', meaning: 'A state-owned enterprise created by special Act of Parliament with legal personality to deliver vital social/economic services (e.g., NPA, NNPC, Water Boards).' },
      { term: 'Privatization vs Commercialization', meaning: 'Privatization transfers public ownership/shares to private investors; Commercialization retains state ownership while forcing the enterprise to cover costs and make profit.' },
    ],
    formulas: [
      { label: 'Classic Civil Service Pillars', expression: 'Permanence + Neutrality + Anonymity + Merit + Impartiality', notes: 'Contrast with political Ministers, who are temporary partisan appointees!' },
      { label: 'Public Enterprise Reform', expression: 'Privatization (Sell Ownership)  vs  Commercialization (Keep Ownership, Charge Market Rates)', notes: 'Managed in Nigeria by the Bureau of Public Enterprises (BPE).' },
    ],
    sections: [
      {
        heading: 'Principles, Structure & Control of the Civil Service',
        paragraphs: [
          'Career civil servants enjoy Permanence of tenure across changing governments, Anonymity (ministers take parliamentary blame/praise), Political Neutrality (cannot contest partisan office while serving), and Merit recruitment via the Civil Service Commission.',
          'Traditional classes include Administrative (policy formulation led by Permanent Secretaries), Executive (day-to-day supervision), Professional/Technical (engineers, doctors, lawyers), Clerical, and Auxiliary staff. Controls over abuse come from Ministerial directives, Treasury/Auditor-General audits, Parliamentary Public Accounts Committees, and the Public Complaints Commission (Ombudsman).',
        ],
      },
      {
        heading: 'Public Corporations: Rationale, Failures & Privatization',
        paragraphs: [
          'Governments set up Public Corporations for utilities requiring massive capital beyond private wallets (railways, dams, ports), natural monopolies (grid power, water), national security, and subsidized citizen welfare.',
          'Unfortunately, many African parastatals suffered political interference, overstaffing, subsidized tariffs, and corruption—prompting Nigeria to embrace Privatization (selling NEPA successor Discos/Gencos, NITEL) or Commercialization (running entities like NTA/FAAN on profit-and-loss discipline).',
        ],
      },
    ],
    typesList: [
      { name: 'Civil Service Ministry', description: 'Non-profit administrative department funded wholly via annual national budget.', example: 'Federal Ministry of Education.' },
      { name: 'Public Corporation', description: 'Autonomous statutory body with separate legal entity and corporate seal.', example: 'Nigerian Ports Authority (NPA), NRC.' },
      { name: 'Regulatory Commission', description: 'Independent public agency licensing and policing private industry standards.', example: 'NCC, NAFDAC, CBN.' },
    ],
    characteristics: [
      'Permanent Secretary is the non-political administrative head and Accounting Officer of a Ministry',
      'Civil servants obey Ministerial Responsibility without claiming personal media credit',
      'Public corporations can sue and be sued in their own corporate names',
      'Ombudsman (Public Complaints Commission) investigates citizen grievances free of legal fees',
    ],
    advantages: [
      'Civil service permanence preserves institutional memory across abrupt transitions',
      'Public corporations prevent private price-gouging on natural monopolies like water',
      'Privatization injects private efficiency, modern tech, and cuts budget bailouts',
    ],
    disadvantages: [
      'Excessive bureaucratic "red tape" slows routine permits and business approvals',
      'Politicized public boards hire unqualified loyalists over competent managers',
      'Full privatization without strong regulators can turn public monopolies into expensive private cartels',
    ],
    table: {
      title: 'Civil Service vs Public Corporation',
      headers: ['Feature', 'Civil Service Ministry', 'Public Corporation'],
      rows: [
        ['Primary Motive', 'Policy implementation & public administration', 'Essential utility service / break-even'],
        ['Created By', 'Executive ministry structure under Constitution', 'Specific Act of Parliament (Statute)'],
        ['Funding & Revenue', 'Annual Budget; pays receipts into Treasury', 'Retains earnings / user fees + subventions'],
        ['Staff Governance', 'Civil Service Commission rules', 'Board of Directors'],
      ],
    },
    diagram: {
      title: 'Ministry Chain of Command & Control',
      ascii: `  Minister (Political Head) ◄── Answers to Parliament & Public
         │
  Permanent Secretary (Administrative & Accounting Head)
         │
  Directors & Career Officers (Anonymous, Neutral, Permanent)`,
      description: 'The Minister carries political accountability while the Permanent Secretary guides career professionals.',
    },
    workedExamples: [
      {
        problem: 'Explain three core principles guiding the Nigerian Civil Service.',
        steps: [
          'Political Neutrality: Officers serve every elected government faithfully without partisan campaigning.',
          'Anonymity: Civil servants work behind the scenes; the Minister defends ministry policies in public and Parliament.',
          'Permanence (Continuity): Career officers remain in post even after elections change Presidents and Ministers.',
        ],
        answer: 'Political neutrality, anonymity, and permanence (plus impartiality and merit).',
      },
      {
        problem: 'Distinguish Privatization from Commercialization using clear examples.',
        steps: [
          'Privatization sells government equity/ownership to private investors so private owners manage and bear profit/loss (e.g., selling power generation/distribution assets).',
          'Commercialization keeps the enterprise 100% government-owned while removing routine bailouts and mandating profit-driven pricing and accounting.',
        ],
        answer: 'Privatization transfers ownership to private buyers; Commercialization retains state ownership under profit efficiency.',
      },
    ],
    keyPoints: [
      'Core Civil Service rules: Permanence, Neutrality, Anonymity, Impartiality, Merit',
      'Permanent Secretary runs the ministry administratively; Minister holds political leadership',
      'Ombudsman (Public Complaints Commission) checks administrative delay and injustice',
      'Public Corporations have separate legal personality and aim at essential service delivery',
      'Privatization transfers ownership; Commercialization demands self-financing profit',
    ],
    topicSummary:
      'Career civil servants supply permanent neutral expertise under ministerial responsibility, while public corporations and privatization reform public utilities.',
    practiceQuestions: [
      { question: 'Who serves as the administrative head of a Federal Ministry in Nigeria?', answer: 'The Permanent Secretary.', explanation: 'Career civil servant coordinating ministry directors.' },
      { question: 'What does "anonymity" mean in the Civil Service?', answer: 'Civil servants avoid public partisan credit or blame while their Minister takes public accountability.', explanation: 'Shields neutral advisers from political attacks.' },
      { question: 'State two functions of the Public Complaints Commission (Ombudsman).', answer: 'Investigates administrative injustice/maladministration by officials and seeks fair redress free for citizens.', explanation: 'Accessible alternative to expensive courts.' },
      { question: 'Why do governments establish Public Corporations?', answer: 'To provide capital-intensive essential services (rail, water, electricity) affordably without private monopoly exploitation.', explanation: 'Social welfare alongside strategic infrastructure.' },
      { question: 'Differentiate commercialization from privatization.', answer: 'Commercialization retains state ownership while requiring profit; privatization sells ownership to private shareholders.', explanation: 'Ownership vs management reform.' },
      { question: 'State two weaknesses hindering public corporations in developing nations.', answer: 'Political interference/nepotism in board appointments and financial corruption/bureaucratic delays.', explanation: 'Often drained national treasuries before BPE reforms.' },
    ],
  },
  {
    id: 'sss-government-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'Second Term',
    order: 12,
    title: 'Local Government Administration in Nigeria',
    summary:
      'Reasons for local government, Nigeria’s 1976 Uniform Local Government Reform, revenue sources, state-local fiscal control (JAAC), and grassroots challenges.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Abuja and State Governors sit miles away from rural boreholes, village feeder roads, birth registries, and local market sanitation. Local Government—Nigeria’s 774 Area Councils guaranteed under Section 7 of the 1999 Constitution—acts as the democratic third tier bringing schools, clinics, and leadership directly to grassroots communities.',
    definitions: [
      { term: 'Local Government', meaning: 'Government at the grassroots level established by law with elected councils to exercise specific powers over local community services.' },
      { term: '1976 Local Government Reform', meaning: 'Landmark federal reform creating a single uniform, multi-purpose Local Government tier across all of Nigeria with direct statutory federal funding.' },
      { term: 'Deconcentration vs Devolution', meaning: 'Deconcentration merely stations central ministry field officers locally; Devolution transfers real elected decision-making and tax powers to local councils.' },
      { term: 'Bye-Laws', meaning: 'Local regulations enacted by elected Local Government legislative councils governing markets, motor parks, sanitation, and street naming.' },
      { term: 'State–Local Joint Account (JAAC)', meaning: 'Constitutional pooled account through which Federal FAAC allocations pass to Local Governments under State oversight (often criticized for deductions).' },
    ],
    formulas: [
      { label: 'Nigeria’s Constitutional LG Count', expression: '768 Local Government Areas + 6 FCT Area Councils = 774 Councils', notes: 'Guaranteed as democratically elected system by Section 7(1).' },
      { label: 'Local Revenue Mix', expression: 'LG Funds = Statutory FAAC Grants + 10% State IGR + Rates/Market/Tenement Fees', notes: 'Property tenement rates are traditionally the strongest independent LG tax.' },
    ],
    sections: [
      {
        heading: 'Functions, 1976 Reform & Revenue Sources',
        paragraphs: [
          'The historic 1976 Local Government Reform abolished fragmented native-authority/divisional setups, standardized council population sizes, excluded traditional rulers from partisan council executive seats (limiting them to Traditional Councils), and recognized Local Government as a distinct third tier with guaranteed revenue.',
          'Fourth Schedule duties include: markets and motor parks, primary education (jointly with states), rural clinics/sanitation, cemeteries, birth/death/marriage registration, street naming, and tenement/shop licensing. Funding combines Federal FAAC allocations (~20.6%), 10% of State Internally Generated Revenue, local property tenement rates, market stall tolls, and commercial ventures.',
        ],
      },
      {
        heading: 'Challenges Facing Nigerian Local Governments & Reforms',
        paragraphs: [
          'Despite clear constitutional status, grassroots performance is crippled by: State Governors replacing elected chairmen with Caretaker Committees, excessive Joint Account (JAAC) deductions starving councils of cash, embezzlement, weak internal auditing, and severe shortage of trained engineers and accountants.',
          'Recent Supreme Court rulings reinforcing direct financial autonomy from FAAC to democratically elected Local Government accounts aim to revive genuine rural development.',
        ],
      },
    ],
    typesList: [
      { name: 'Mayor–Council System', description: 'Elected Executive Chairman plus separate Local Council Legislature passing bye-laws.', example: 'Nigeria’s post-1991 LG model.' },
      { name: 'British Council Committee System', description: 'Council operates primarily through functional committees and a Town Clerk.', example: 'Traditional UK local councils.' },
      { name: 'French Prefectural Model', description: 'Centrally appointed Prefect closely supervises elected communal mayors.', example: 'Centralized unitary oversight.' },
    ],
    characteristics: [
      'Enacts binding community bye-laws enforceable in customary/magistrate courts',
      'Trains future national lawmakers and governors at the grassroots',
      'Must be democratically elected under Section 7 of the 1999 Constitution',
      'Handles closest daily human services: birth registration, waste, primary clinics, and markets',
    ],
    advantages: [
      'Brings decision-making close to villagers who know local potholes and clinic needs best',
      'Serves as a political training school for young community leaders',
      'Relieves Federal and State ministries of minor neighbourhood tasks',
    ],
    disadvantages: [
      'State hijack of JAAC funds and frequent Caretaker appointments kill local autonomy',
      'Rampant ghost workers and weak revenue collection deplete council budgets',
      'Low pay fails to attract qualified town planners and financial auditors',
    ],
    table: {
      title: 'Sources of Local Government Revenue',
      headers: ['Category', 'Specific Sources', 'Reliability Issue'],
      rows: [
        ['Federal Statutory', 'Monthly FAAC share (~20.60%)', 'Often intercepted or delayed via JAAC'],
        ['State Mandatory', '10% of State IGR grant', 'Many states rarely remit full 10%'],
        ['Internal (IGR)', 'Tenement rates, market stalls, liquor/motor park licences', 'Poor digital billing & cash leakages'],
        ['External / Loans', 'Development grants & bank loans', 'Requires state approval & creditworthiness'],
      ],
    },
    diagram: {
      title: 'Three Tiers of Nigerian Governance',
      ascii: `  Federal Government (Abuja: 1)  ──► Exclusive National Matters
         │
  State Governments (36 + FCT)   ──► Education, State Roads, Health
         │
  Local Governments (774 Councils) ─► Markets, Sanitation, Births, Primary Care`,
      description: 'Local governments form the vital foundation delivering frontline civic services.',
    },
    workedExamples: [
      {
        problem: 'Highlight four key achievements of Nigeria’s 1976 Local Government Reform.',
        steps: [
          'Introduced a single uniform Local Government structure across North and South.',
          'Elevated Local Government to an official third tier with direct federal statutory allocations.',
          'Demarcated councils roughly by 150,000–800,000 population bands for administrative viability.',
          'Separated Traditional Rulers into advisory Emirate/Traditional Councils away from partisan council administration.',
        ],
        answer: 'Uniform national structure, 3rd-tier statutory grants, viability boundaries, and advisory traditional councils.',
      },
      {
        problem: 'Explain three persistent causes of poor performance in Nigerian Local Governments and suggest remedies.',
        steps: [
          'JAAC Financial Hijack → Remedy: Direct FAAC remittance straight into elected LG accounts.',
          'Appointment of Caretaker Committees → Remedy: Enforce strict periodic elections via independent electoral oversight.',
          'Weak IGR & Corruption → Remedy: Digitize tenement/market receipts and empower independent auditors.',
        ],
        answer: 'Direct funding, mandatory elections banning caretakers, and digital IGR auditing.',
      },
    ],
    keyPoints: [
      'Nigeria has 774 Local Government Councils (768 LGAs + 6 FCT Area Councils)',
      '1976 Reform standardized Local Government nationwide and granted statutory federal allocations',
      'Local Governments enact community Bye-Laws under Fourth Schedule powers',
      'Main revenue sources: FAAC grants, 10% State IGR, tenement rates, and market/park tolls',
      'Care-taker committees and JAAC deductions undermine grassroots autonomy',
    ],
    topicSummary:
      'Local governments deliver frontline community services and train grassroots democracy, relying on statutory autonomy, clean IGR, and elected accountability.',
    practiceQuestions: [
      { question: 'How many Local Government Areas (including FCT Area Councils) exist constitutionally in Nigeria?', answer: '774.', explanation: '768 State LGAs plus 6 FCT Area Councils.' },
      { question: 'In which year was Nigeria’s uniform Local Government Reform introduced?', answer: '1976 (under Obasanjo military administration).', explanation: 'Architect of modern uniform LG system.' },
      { question: 'What are laws made by Local Government legislative councils called?', answer: 'Bye-laws.', explanation: 'Subordinate local rules covering markets, sanitation, and parking.' },
      { question: 'Mention three Fourth Schedule functions of a Local Government.', answer: 'Maintenance of markets/motor parks, registration of births/deaths/marriages, and public sanitation/cemeteries.', explanation: 'Core community welfare duties.' },
      { question: 'Why are State–Local Joint Accounts (JAAC) frequently criticized?', answer: 'State governments often withhold or deduct funds meant for rural council projects.', explanation: 'Leads to uncompleted rural roads and unpaid primary workers.' },
      { question: 'Distinguish "devolution" from "deconcentration".', answer: 'Devolution transfers autonomous decision-making to elected local bodies; deconcentration merely places central ministry staff in local offices.', explanation: 'Real LG autonomy requires devolution.' },
    ],
  },
  {
    id: 'sss-government-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'Second Term',
    order: 13,
    title: 'Pre-Colonial Political Systems (Hausa/Yoruba/Igbo)',
    summary:
      'Comparing centralized Hausa-Fulani Emirate theocracy, constitutional Oyo-Yoruba checks and balances (Alaafin/Oyomesi/Ogboni), and decentralized Igbo segmentary democracy.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Long before British warships arrived at Lagos in 1861, Nigerian societies operated sophisticated systems of law, taxation, diplomacy, and checks on tyranny. WAEC tests a direct three-way comparison between the centralized Emirate North, the semi-centralized constitutional Yoruba kingdoms, and the republican acephalous Igbo villages.',
    definitions: [
      { term: 'Hausa-Fulani Emirate System', meaning: 'Centralized Islamic theocratic monarchy led by an absolute Emir administering Sharia law through titled officials (Waziri, Galadima, Madawaki, Dogari).' },
      { term: 'Oyo Empire Checks (Alaafin / Oyomesi / Ogboni)', meaning: 'Constitutional Yoruba monarchy balancing Alaafin’s supreme kingship against the 7 kingmakers (Oyomesi led by Bashorun) and sacred Ogboni society.' },
      { term: 'Aro/Empty Calabash (Oyo)', meaning: 'Symbolic rejection presented by the Bashorun commanding a tyrannical Alaafin to commit ritual suicide ("open the calabash") and vacate the throne.' },
      { term: 'Igbo Acephalous (Segmentary) Democracy', meaning: 'Decentralized village republic lacking a central king, governed by consensus across Umunna elders (Ofo holders), Ozo titled men, and Age Grades.' },
      { term: 'Haraji & Jangali', meaning: 'Traditional Northern Emirate direct taxes: Haraji (land/crop tax) and Jangali (cattle tax), enabling British Indirect Rule immediately.' },
    ],
    formulas: [
      { label: 'Three Pre-Colonial Models', expression: 'Hausa-Fulani (Centralized Absolute) | Yoruba (Constitutional Checks) | Igbo (Decentralized Consensus)', notes: 'Classic WAEC comparative triad—explain Indirect Rule success/failure cleanly from this!' },
      { label: 'Igbo Consensus Pillars', expression: 'Oha-na-Eze (Village Assembly) + Council of Elders (Ofo) + Age Grades + Ozo + Oracles', notes: 'Wait: Age grades executed public works, defence, and fines!' },
    ],
    sections: [
      {
        heading: 'Centralized Northern Emirates vs Constitutional Yoruba Monarchy',
        paragraphs: [
          'Following Usman dan Fodio’s 1804 Jihad, the Sokoto Caliphate unified Hausa states under Emirs owing spiritual/political allegiance to Sokoto/Gwandu. The Emir combined executive, legislative (guided by Sharia), and highest judicial authority, aided by the Waziri (Prime Minister), Madawaki (Army Commander), Galadima (Capital Administrator), Sarkin Fada (Palace Head), and Dogari (Police). Alkalis judged Sharia courts independently in districts.',
          'By contrast, Old Oyo pioneered remarkable constitutional Checks and Balances: the Alaafin ruled alongside the Council of Seven Chiefs (Oyomesi) led by the Bashorun. If the Alaafin grew despotic, the Bashorun—backed by the secret Ogboni Earth-cult checking even the Oyomesi!—presented an empty calabash ordering the king to die. Provincial Obas and Baales enjoyed genuine local autonomy.',
        ],
      },
      {
        heading: 'Decentralized Igbo Village Republics & Executive Comparison',
        paragraphs: [
          'Most Igbo communities rejected hereditary kings ("Igbo enwe eze") in favour of direct village democracy inside the Oha-na-Eze assembly. Lineage heads holding the sacred Ofo staff guided debates by persuasion rather than decree; respected Ozo titleholders mediated disputes; Age Grades (Otu Ebiri) cleared roads, guarded markets, and collected fines; and powerful oracles (Ibini Ukpabi at Arochukwu) handled highest appeals.',
          'Notice how cleanly this explains colonial history: Indirect Rule thrived instantly in Northern Emirates (existing Emir + Haraji taxes!), worked partially in Yorubaland (Obas existed, though direct taxation sparked riots like Iseyin/Abeokuta), and collapsed into the 1929 Aba Women’s War in Igboland where appointed "Warrant Chiefs" violated traditional consensus!',
        ],
      },
    ],
    typesList: [
      { name: 'Hausa-Fulani Emirate', description: 'Centralized Islamic hierarchy under Sharia.', example: 'Emir, Waziri, Madawaki, Alkali judges.' },
      { name: 'Yoruba Constitutional Monarchy', description: 'Shared authority balancing crown, council, and secret cult.', example: 'Alaafin, Oyomesi (Bashorun), Ogboni, Aare Ona Kakanfo.' },
      { name: 'Igbo Decentralized Republic', description: 'Non-centralized village democracy by consensus.', example: 'Oha-na-Eze, Ofo elders, Ozo, Age Grades.' },
    ],
    characteristics: [
      'Hausa-Fulani: Direct taxation (Jangali/Haraji) and fused Sharia legal order',
      'Yoruba: Institutionalized impeachment via Bashorun’s empty calabash; Aare Ona Kakanfo (army chief) forbidden to lose a war or enter capital unchecked',
      'Igbo: Age grades functioned as the community’s executive, sanitation, and police arm',
      'Only Hausa-Fulani possessed formal full-time salaried/tribute bureaucratic armies and tax rolls pre-1900',
    ],
    advantages: [
      'Hausa-Fulani centralization maintained uniform law, swift justice, and efficient taxation across huge territories',
      'Oyo’s Oyomesi/Ogboni architecture blocked absolute tyranny creatively',
      'Igbo consensus democracy gave every adult male voice and blocked autocracy',
    ],
    disadvantages: [
      'Absolute Emir power risked abuse without strong Alkali or Sokoto oversight',
      'Oyo palace coups between Alaafin and ambitious Bashoruns (e.g., Bashorun Gaha) destabilized the empire',
      'Igbo consensus decision-making could be very slow during sudden external invasions',
    ],
    table: {
      title: 'Comparative Pre-Colonial Systems in Nigeria',
      headers: ['Dimension', 'Hausa-Fulani', 'Yoruba (Oyo)', 'Igbo'],
      rows: [
        ['Power Structure', 'Highly Centralized Theocracy', 'Semi-Centralized Constitutional', 'Decentralized / Acephalous'],
        ['Head & Source', 'Emir (Islamic/hereditary)', 'Alaafin (Sacred royal lineage)', 'Council of Elders / Village Assembly'],
        ['Check on Leader', 'Sharia & Sultan of Sokoto', 'Oyomesi + Ogboni (Calabash)', 'Direct Village Consensus & Age Grades'],
        ['Law & Judiciary', 'Sharia Law / Alkali Courts', 'Customary / Oba-in-Council', 'Lineage Elders, Ozo & Oracles'],
        ['Taxation System', 'Formal Haraji & Jangali', 'Annual tributes (Isakole)', 'No regular direct tax; levies/fines'],
      ],
    },
    diagram: {
      title: 'Constitutional Checks Inside Old Oyo Empire',
      ascii: `  Alaafin (Monarch) ◄─── Empty Calabash Check ─── Oyomesi (7 Chiefs / Bashorun)
         ▲                                                ▲
         └─────────────── Mediated / Vetted by ───────────┘
                         OGBONI (Sacred Elders)`,
      description: 'Neither Alaafin nor Oyomesi held unchecked supremacy thanks to Ogboni mediation.',
    },
    workedExamples: [
      {
        problem: 'Match five Hausa-Fulani Emirate offices to their exact traditional duties.',
        steps: [
          'Waziri: Prime Minister and chief administrative adviser to the Emir.',
          'Madawaki: Commander-in-chief of the Emirate cavalry/army.',
          'Galadima: Administrator of the capital town.',
          'Sarkin Fada / Maaji: Head of palace officials / State Treasurer respectively.',
          'Alkali / Dogari: Qualified Islamic judge / Traditional Emirate police guard.',
        ],
        answer: 'Waziri (PM), Madawaki (Army), Galadima (Capital), Maaji (Treasurer), Alkali (Judge).',
      },
      {
        problem: 'Explain why British direct taxation provoked the 1929 Aba Women’s War in Igboland but not in Kano.',
        steps: [
          'Northern Emirates already collected structured Haraji and Jangali taxes under recognized Emirs.',
          'Igbo towns had NO prior system of permanent kings or regular direct capitation taxes; British-imposed Warrant Chiefs violated consensus traditions and triggered mass resistance.',
        ],
        answer: 'Igbo lacked pre-colonial autocratic kings and regular direct taxes, unlike centralized Emirates.',
      },
    ],
    keyPoints: [
      'Hausa-Fulani = Centralized Emirate (Sharia, Waziri, Alkali, Haraji/Jangali)',
      'Yoruba Oyo = Constitutional monarchy checking Alaafin via Oyomesi (Bashorun) and Ogboni',
      'Igbo = Acephalous direct village democracy (Oha-na-Eze, Ofo elders, Ozo, Age Grades)',
      'Age Grades served as key executive/enforcement arm in Igboland',
      'Pre-colonial differences directly determined why Indirect Rule succeeded North and failed East',
    ],
    topicSummary:
      'Nigeria’s pre-colonial polities spanned centralized Islamic Emirates, balanced constitutional Yoruba kingdoms, and participatory Igbo village republics.',
    practiceQuestions: [
      { question: 'Who acted as Prime Minister in the Hausa-Fulani Emirate administration?', answer: 'The Waziri.', explanation: 'Supervised district heads and state correspondence for the Emir.' },
      { question: 'What was "Jangali" in pre-colonial Northern Nigeria?', answer: 'Annual tax levied on cattle owners.', explanation: 'Paired with Haraji (land/crop tax).' },
      { question: 'What institution led by the Bashorun could order a tyrannical Alaafin to die?', answer: 'The Oyomesi (seven kingmakers), checked by the Ogboni.', explanation: 'Presented an empty calabash (symbol of rejection).' },
      { question: 'Why is the traditional Igbo political system called "acephalous"?', answer: 'It was decentralized ("headless") without a single hereditary king or central executive.', explanation: 'Power resided collectively in village assemblies and lineage elders.' },
      { question: 'Name the executive arm that enforced laws and cleared community paths in pre-colonial Igboland.', answer: 'The Age Grades (Otu Ebiri).', explanation: 'Executed public works, security, and fine collection.' },
      { question: 'Who commanded Old Oyo’s imperial army?', answer: 'The Aare Ona Kakanfo.', explanation: 'Traditional generalissimo stationed at the frontier.' },
    ],
  },
  {
    id: 'sss-government-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'Second Term',
    order: 14,
    title: 'British Colonial Rule & Indirect Rule',
    summary:
      'Crown Colony vs Protectorates, Lord Lugard’s Indirect Rule rationale, why Indirect Rule succeeded in North/West vs failed in East (1929 Aba Women’s War), and French Assimilation vs Association.',
    readMinutes: 17,
    notes: [],
    introduction:
      'In 1914 Lord Frederick Lugard merged the Northern and Southern Protectorates with Lagos Crown Colony to manage a vast territory with a handful of British officers. Understanding British Indirect Rule alongside French Assimilation explains how modern African borders, dual legal courts, and elite divisions took shape.',
    definitions: [
      { term: 'Indirect Rule', meaning: 'British colonial administrative system governing Africans through their existing traditional rulers (Emirs, Obas) supervised by British Residents and District Officers.' },
      { term: 'Crown Colony vs Protectorate', meaning: 'Crown Colony (Lagos 1861) made residents British subjects directly under Governor-in-Council; Protectorates ruled indirectly through Native Authorities.' },
      { term: 'Warrant Chiefs', meaning: 'Artificial chiefs appointed by British warrants in acephalous Eastern Nigeria—widely despised as corrupt puppets, sparking the 1929 Aba Women’s War.' },
      { term: 'Policy of Assimilation (France)', meaning: 'Early French colonial doctrine treating colonies (Senegal Four Communes) as overseas provinces aiming to turn Africans culturally into "Black Frenchmen".' },
      { term: 'Loi Cadre / Indigénat', meaning: 'Indigénat permitted summary forced labour/jail for non-assimilated "sujets"; 1956 Loi Cadre later granted local territorial assemblies.' },
    ],
    formulas: [
      { label: 'Why Britain Picked Indirect Rule', expression: 'Scarcity of British Staff + Lack of Funds + Bad Roads/Malaria + Existing Emirates', notes: 'Cheapest way to tax and police millions using existing native hierarchies.' },
      { label: 'Indirect Rule Outcome Map', expression: 'North: High Success  |  West: Partial Success  |  East: Failure (1929 Women’s War)', notes: 'Mapped directly onto presence/absence of pre-colonial kings & taxes!' },
    ],
    sections: [
      {
        heading: 'Mechanics, Successes & Failures of British Indirect Rule',
        paragraphs: [
          'Lugard argued Britain lacked British civil servants, budget grants, and tropical-disease immunity to rule Nigeria directly. Under Indirect Rule, Native Treasuries collected direct taxes (splitting proceeds with colonial headquarters), Native Courts applied local custom minus practices deemed "repugnant to natural justice", and British District Officers supervised behind the scenes.',
          'Indirect Rule flourished in Northern Nigeria because Emirs already wielded absolute authority and collected Haraji/Jangali. In Western Nigeria it functioned partially—Obas existed, yet their authority was historically checked by councils (Iseyin/Oke-Iho and Egba revolts protested new taxes!). In Eastern Nigeria, creating autocratic "Warrant Chiefs" where elders ruled by consensus caused mass corruption and erupted into the historic 1929 Aba Women’s War.',
        ],
      },
      {
        heading: 'British Indirect Rule vs French Assimilation & Association',
        paragraphs: [
          'Whereas Britain respected (and froze) local chiefs and kept educated coastal lawyers out of Native Administration, France centralized rule heavily from Paris/Dakar under Assimilation: qualified residents of Senegal’s Four Communes (Dakar, Gorée, Rufisque, Saint-Louis) elected a deputy to the French National Assembly in Paris!',
          'Because mass assimilation proved impractical across millions of inland subjects, France shifted to the more flexible Policy of Association—respecting local chiefs lightly while keeping tight centralized French governors over territorial assemblies.',
        ],
      },
    ],
    typesList: [
      { name: 'British Indirect Rule', description: 'Decentralized administration through Native Authorities and customary courts.', example: 'Kano Native Authority under British Resident.' },
      { name: 'French Assimilation (Pre-1920s)', description: 'Centralized cultural/legal integration into metropolitan France for educated elites.', example: 'Blaise Diagne elected from Senegal to Paris Chamber (1914).' },
      { name: 'French Association', description: 'Pragmatic cooperation with African chiefs under strict French command.', example: 'Replaced pure Assimilation across French West Africa.' },
    ],
    characteristics: [
      'Educated Nigerian elites were marginalized inside Indirect Rule Native Authorities until 1940s reforms',
      'Colonial Governors wielded veto and reserve legislative powers until late 1950s',
      '1929 Aba Women’s War forced Britain to dismantle Warrant Chiefs and study Igbo anthropology',
      'French colonies kept stronger cultural/monetary ties with Paris (CFA Franc) than British Commonwealth ties',
    ],
    advantages: [
      'Indirect rule preserved indigenous languages, traditional arts, and chieftaincy heritage better than Assimilation',
      'Cost-effective administration avoided ruinous local rebellion across Northern Emirates',
      'Native Courts handled everyday land and marriage cases cleanly in familiar customs',
    ],
    disadvantages: [
      'Entrenched autocratic conservatism and slowed Northern Western-style education',
      'Alienated educated African nationalists from early governance, sharpening regional educational gaps',
      'Divide-and-rule between North and South bred post-independence distrust',
    ],
    table: {
      title: 'British Indirect Rule vs French Assimilation',
      headers: ['Feature', 'British Indirect Rule', 'French Assimilation'],
      rows: [
        ['Role of Traditional Chiefs', 'Central pillar (Native Authorities)', 'Sidelined/used merely as minor agents'],
        ['Educated African Elites', 'Excluded early; pushed to nationalism', 'Integrated as French Citizens (Citoyens)'],
        ['Colonial Parliament Link', 'Separate local Legislative Councils', 'Deputies sat inside French Parliament (Paris)'],
        ['Cultural Objective', 'Preserve separate native development', 'Transform Africans into French culture'],
      ],
    },
    diagram: {
      title: 'Colonial Indirect Rule Chain of Command',
      ascii: `  Secretary of State for Colonies (London)
         │
  Governor-General (Lagos) ──► British Residents & District Officers
                                         │ (Supervisory advice)
                               Traditional Rulers (Emir / Oba / Native Authority)`,
      description: 'Real executive power flowed from London through Residents instructing Native Authorities.',
    },
    workedExamples: [
      {
        problem: 'Explain four reasons why British Indirect Rule failed in Eastern Nigeria.',
        steps: [
          'Absence of Central Chiefs: Traditional Igbo society was decentralized (village assemblies), not monarchical.',
          'Corrupt Warrant Chiefs: Appointed loyalists lacked traditional legitimacy and extorted villagers.',
          'Rejection of Direct Taxation: Rumours of taxing women directly sparked the 1929 Aba Women’s War.',
          'Exclusion of Educated Youths & Age Grades: Traditional consensus channels were bypassed completely.',
        ],
        answer: 'Acephalous society, illegitimate Warrant Chiefs, sudden direct taxation (1929 Women’s War), and bypassed village assemblies.',
      },
      {
        problem: 'Identify three causes of French shift from Assimilation to the Policy of Association.',
        steps: [
          'Vast Population & Cost: Educating tens of millions to French citizen equality threatened France’s budget and settler privileges.',
          'Resistance from African Customs & Islam: Millions rejected discarding polygamy, Sharia, and indigenous religions for the French Civil Code.',
          'Fear of Outnumbering Deputies: Full citizenship across Africa would soon give African deputies huge sway in Paris.',
        ],
        answer: 'High financial cost, cultural/religious resistance, and fear of colonial electoral weight in Paris.',
      },
    ],
    keyPoints: [
      'Lord Lugard championed Indirect Rule (1914 Amalgamation Governor-General)',
      'Success pattern: High North → Partial West → Failed East (1929 Aba Women’s War)',
      'Warrant Chiefs were artificial British creations in acephalous Eastern communities',
      'French Assimilation (Senegal Four Communes) later gave way to Association',
      'Indirect rule excluded early educated Nigerian elites, fueling nationalist agitation',
    ],
    topicSummary:
      'Colonial administration contrasted decentralized British Indirect Rule—succeeding in Northern Emirates yet failing via Eastern Warrant Chiefs—with centralized French Assimilation.',
    practiceQuestions: [
      { question: 'Who amalgamated Northern and Southern Nigeria in January 1914?', answer: 'Lord Frederick Lugard.', explanation: 'Balanced Southern customs revenue against Northern administrative deficits.' },
      { question: 'Give two reasons Britain adopted Indirect Rule in Nigeria.', answer: 'Shortage of European personnel and inadequate colonial revenue (plus harsh climate/existing Emirates).', explanation: 'Practical cost-saving necessity.' },
      { question: 'What major historical protest ended the Warrant Chief system in Eastern Nigeria?', answer: 'The 1929 Aba Women’s War (Ogu Umunwanyi).', explanation: 'Protested oppressive Warrant Chiefs and threatened taxation of women.' },
      { question: 'Who were "Warrant Chiefs"?', answer: 'Artificial local chiefs issued British warrants to rule acephalous Eastern communities.', explanation: 'They lacked traditional accountability or legitimacy.' },
      { question: 'Name the four coastal Senegalese towns that enjoyed full French Assimilation rights.', answer: 'Dakar, Gorée, Rufisque, and Saint-Louis (the Four Communes).', explanation: 'Residents held citoyen voting status.' },
      { question: 'What replaced pure French Assimilation when mass integration proved impractical?', answer: 'The Policy of Association.', explanation: 'Devolved limited local administration while preserving central French oversight.' },
    ],
  },
  {
    id: 'sss-government-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'Second Term',
    order: 15,
    title: 'Clifford to Lyttelton Constitutions (1922–54)',
    summary:
      'Tracking Nigeria’s pre-independence constitutional milestones: Clifford (1922), Richards (1946), Macpherson (1951), and Lyttelton (1954) federal breakthrough.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Between 1922 and 1954, four milestone colonial constitutions shifted Nigeria step-by-step from autocratic British rule in Lagos toward an autonomous federal nation with elected Nigerian ministers. WAEC tests exact year-by-year breakthroughs and weaknesses of Clifford, Richards, Macpherson, and Lyttelton.',
    definitions: [
      { term: 'Clifford Constitution (1922)', meaning: 'First constitution introducing the ELECTIVE PRINCIPLE into Nigeria—4 elected seats (3 Lagos, 1 Calabar) inside a 46-member Legislative Council.' },
      { term: 'Richards Constitution (1946)', meaning: 'First constitution bringing Northern and Southern Nigeria into one central Legislative Council while creating three Regional Assemblies (North, West, East).' },
      { term: 'Macpherson Constitution (1951)', meaning: 'First constitution drafted after broad nationwide village/regional consultation (Ibadan 1950 Conference), creating an executive Council of Ministers.' },
      { term: 'Lyttelton Constitution (1954)', meaning: 'Landmark constitution formally establishing true FEDERALISM in Nigeria with Exclusive/Concurrent lists, Regional Premiers, and direct elections.' },
      { term: 'Elective Principle', meaning: 'Right for qualified African citizens to vote elected representatives into legislature—sparking Nigeria’s first political party (NNDP, 1923) and newspapers.' },
    ],
    formulas: [
      { label: 'Constitutional Timeline Mnemonic (C-R-M-L)', expression: '1922 Clifford (Elective) → 1946 Richards (3 Regions) → 1951 Macpherson (Consulted/Ministers) → 1954 Lyttelton (True Federalism)', notes: 'Each crisis forced Britain to yield more self-government within 3–8 years!' },
      { label: '1922 Lagos/Calabar Seats', expression: '4 Elected (3 Lagos + 1 Calabar) out of 46 Members (£100/yr income qualification)', notes: 'Sparked Herbert Macaulay’s NNDP in 1923.' },
    ],
    sections: [
      {
        heading: 'Clifford (1922) and Richards (1946): Integration & First Sparks',
        paragraphs: [
          'Sir Hugh Clifford replaced Lugard’s weak Nigerian Council in 1922, introducing the Elective Principle (3 seats for Lagos, 1 for Calabar) for male adults earning ≥£100 annually. That single breakthrough birthed Herbert Macaulay’s Nigerian National Democratic Party (NNDP) and vocal nationalist newspapers (Lagos Daily News). However, North was excluded completely—the Governor still legislated for the North alone by proclamation!',
          'Sir Arthur Richards (1946) ended Northern isolation by linking North and South inside one central Legislative Council and establishing three Regional Houses of Assembly (North bicameral with Chiefs). Yet nationalists (NCNC) toured Nigeria protesting Richards because he drafted it WITHOUT consulting Nigerians, retained an official-controlled nominated majority, and kept regional assemblies merely advisory.',
        ],
      },
      {
        heading: 'Macpherson (1951) Crisis & Lyttelton (1954) True Federalism',
        paragraphs: [
          'Sir John Macpherson broke with Richards’ secrecy by organizing nationwide village-to-Ibadan (1950) consultations before launching the 1951 quasi-federal constitution: it created a central House of Representatives and a Council of Ministers (12 Nigerians + 6 officials). Yet ministers held NO real portfolio control, regional laws needed central approval, and the 1953 Anthony Enahoro "Self-Government in 1956" motion triggered crisis and Kano riots!',
          'Two London/Lagos Constitutional Conferences (1953–1954) produced the 1954 Lyttelton Constitution—Nigeria’s TRUE Federal Constitution: Exclusive (Federal) and Concurrent lists were separated, regional laws prevailed within residual authority, Regional Premiers emerged (Ahmadu Bello North, Obafemi Awolowo West, Nnamdi Azikiwe East), Federal Supreme Court formed, and Southern Cameroons separated from Eastern Region.',
        ],
      },
    ],
    typesList: [
      { name: 'Clifford (1922)', description: 'Introduced voting in Lagos & Calabar; sparked parties & press.', example: 'Excluded Northern Nigeria from central legislature.' },
      { name: 'Richards (1946)', description: 'Regionalized Nigeria (N, W, E) and united North & South legislatively.', example: 'Rejected by NCNC for zero Nigerian consultation.' },
      { name: 'Macpherson & Lyttelton (1951/1954)', description: 'Quasi-federal consultation (1951) matured into genuine 3-region federalism with Premiers (1954).', example: 'Lagos detached as Federal Territory in 1954.' },
    ],
    characteristics: [
      '1922 Elective Principle gave rise to NNDP (first party) and NYM',
      '1946 Richards embedded regionalism—laying roots of both federalism and tribal competition',
      '1951 Macpherson failed due to central veto over regions, Eastern Crisis, and 1953 Motion crisis',
      '1954 Lyttelton regionalized civil service and judiciary and ended British official dominance in regional cabinets',
    ],
    advantages: [
      'Progressively trained Nigerian ministers, Premiers, and parliamentarians ahead of 1960',
      '1950 Ibadan Conference pioneered participatory Nigerian constitutional drafting',
      '1954 Federal division resolved the 1953 North–South constitutional deadlock peacefully',
    ],
    disadvantages: [
      'Clifford’s £100-income limit disenfranchised ordinary workers and women',
      'Richards’ unilateral drafting provoked deep nationalist hostility',
      'Lyttelton left an unbalanced Northern Region bigger than West and East combined',
    ],
    table: {
      title: 'Pre-Independence Constitutions Comparison (1922–1954)',
      headers: ['Constitution', 'Year', 'Breakthrough Feature', 'Key Weakness'],
      rows: [
        ['Clifford', '1922', 'Elective Principle (4 seats: Lagos/Calabar)', 'Excluded North; restricted income franchise'],
        ['Richards', '1946', 'Integrated North/South; 3 Regional Houses', 'No consultation with Nigerians; advisory assemblies'],
        ['Macpherson', '1951', 'Nationwide consultation; Nigerian Ministers', 'Quasi-federal friction; central veto; 1953 crisis'],
        ['Lyttelton', '1954', 'True Federalism; Exclusive/Concurrent lists; Premiers', 'Imbalance of 3 Regions; no central Prime Minister yet'],
      ],
    },
    diagram: {
      title: 'Stepping Stones to 1954 True Federalism',
      ascii: `  1922 Clifford       1946 Richards         1951 Macpherson         1954 Lyttelton
  (4 Elected Seats) ─► (3 Regions + Unity) ─► (Consultation & Mins.) ─► (TRUE FEDERALISM + Premiers)`,
      description: 'Each constitutional crisis dismantled colonial veto powers bit by bit until federalism arrived in 1954.',
    },
    workedExamples: [
      {
        problem: 'Explain three historic impacts of the 1922 Clifford Constitution Elective Principle.',
        steps: [
          'Birthed Nigeria’s first political party: Herbert Macaulay founded NNDP in 1923 to contest Lagos seats.',
          'Stimulated vibrant nationalist newspapers (Lagos Daily News, later West African Pilot) educating voters.',
          'Triggered civic political consciousness and demands for expanding elected seats nationwide.',
        ],
        answer: 'Formation of NNDP (1923), growth of nationalist press, and broader democratic agitation.',
      },
      {
        problem: 'State three causes of the breakdown of the 1951 Macpherson Constitution.',
        steps: [
          'The 1953 "Self-Government in 1956" motion by Chief Anthony Enahoro sparked fierce North–South division and Kano riots.',
          'Eastern Regional Crisis (1953) over NCNC cabinet sit-tight ministers paralysed the East.',
          'Lack of real departmental control by Ministers and heavy central veto over regional legislation frustrated regional parties.',
        ],
        answer: '1953 Self-Government Motion & Kano Crisis, Eastern Regional Crisis, and quasi-federal central interference.',
      },
    ],
    keyPoints: [
      'Clifford (1922) introduced Elective Principle (3 Lagos + 1 Calabar) → NNDP formed 1923',
      'Richards (1946) created North, West, East regions and united North/South in central council',
      'Macpherson (1951) consulted Nigerians (1950 Ibadan) yet broke down in 1953 crises',
      'Lyttelton (1954) founded true Nigerian Federalism, Regional Premiers, and Federal Supreme Court',
      'Chief Anthony Enahoro moved the famous 1953 Self-Government-in-1956 motion',
    ],
    topicSummary:
      'Nigeria’s pre-independence constitutions progressed from Clifford’s elective principle and Richards’ regionalism to Macpherson’s consultation and Lyttelton’s true federation.',
    practiceQuestions: [
      { question: 'Which Nigerian constitution introduced the elective principle for the first time?', answer: 'Clifford Constitution of 1922.', explanation: 'Granted 3 elected seats to Lagos and 1 to Calabar.' },
      { question: 'Name the first political party formed in Nigeria following the 1922 constitution.', answer: 'Nigerian National Democratic Party (NNDP), founded in 1923 by Herbert Macaulay.', explanation: 'Contested and dominated Lagos legislative elections.' },
      { question: 'Why did NCNC leaders campaign across Nigeria against the 1946 Richards Constitution?', answer: 'It was imposed without consulting Nigerians and gave Regional Assemblies merely advisory powers.', explanation: 'Nationalists demanded full consultation and executive responsibility.' },
      { question: 'Who moved the 1953 House of Representatives motion demanding self-government in 1956?', answer: 'Chief Anthony Enahoro.', explanation: 'His motion accelerated constitutional talks leading to 1954 federalism.' },
      { question: 'Name the three Regional Premiers who emerged under the 1954 Lyttelton Constitution.', answer: 'Sir Ahmadu Bello (North), Chief Obafemi Awolowo (West), and Dr. Nnamdi Azikiwe (East).', explanation: 'Led regional self-governments (West/East 1957, North 1959).' },
      { question: 'What happened to Lagos under the 1954 Lyttelton Constitution?', answer: 'Lagos was excised from the Western Region to serve as Nigeria’s Federal Capital Territory.', explanation: 'Resolved regional disputes over federal port access.' },
    ],
  },
  {
    id: 'sss-government-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'Second Term',
    order: 16,
    title: '1960, 1963, 1979 & 1999 Constitutions',
    summary:
      'Comparing Independence (1960) vs Republican (1963) parliamentary constitutions with Executive Presidential constitutions of 1979 and 1999.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Independence in 1960 did not yet make Nigeria a full Republic—Queen Elizabeth II remained formal Head of State and London’s Privy Council remained Nigeria’s final court until 1963! Later, after military coups wrecked parliamentary politics, the 1979 and 1999 Constitutions rebuilt Nigeria around an American-style Executive President.',
    definitions: [
      { term: '1960 Independence Constitution', meaning: 'Parliamentary constitution granting sovereign independence on Oct 1, 1960 while retaining the British Monarch as Head of State (represented by Governor-General Azikiwe) and Privy Council appeals.' },
      { term: '1963 Republican Constitution', meaning: 'Replaced the Queen with an indigenous ceremonial President (Dr. Nnamdi Azikiwe), abolished Privy Council appeals in favour of Nigeria’s Supreme Court, and created Mid-Western Region.' },
      { term: '1979 Presidential Constitution', meaning: 'Abandoned parliamentary dualism for an Executive President (Alhaji Shehu Shagari), strict Separation of Powers, Federal Character, and one-tier Local Government recognition.' },
      { term: '1999 Fourth Republic Constitution', meaning: 'Retained the 1979 Executive Presidential federal model with 36 States + FCT, 109 Senators, 360 Reps, 774 LGAs, Chapter IV rights, and Section 308 immunity.' },
      { term: 'Bicameral vs Unicameral Regions', meaning: 'First Republic regions had House of Assembly + House of Chiefs (bicameral); Second/Fourth Republic States operate unicameral State Houses of Assembly.' },
    ],
    formulas: [
      { label: '1960 → 1963 Symbolic Shift', expression: 'British Monarch + Privy Council (1960)  ──►  Nigerian Ceremonial President + Supreme Court (1963)', notes: 'First Republic remained PARLIAMENTARY under PM Abubakar Tafawa Balewa in both 1960 and 1963!' },
      { label: '1963 → 1979 Structural Revolution', expression: 'Parliamentary Dual Executive (1963)  ──►  Executive Presidential System + Strict Separation (1979/1999)', notes: 'President became directly elected Head of State AND Head of Government!' },
    ],
    sections: [
      {
        heading: 'Independence (1960) & Republican (1963): First Republic Parliamentary Era',
        paragraphs: [
          'Both 1960 and 1963 operated the Westminster Parliamentary model: Prime Minister Sir Abubakar Tafawa Balewa led the executive from Parliament, while Dr. Nnamdi Azikiwe held ceremonial dignity (Governor-General in 1960, Ceremonial President in 1963). Crucially, 1963 severed Nigeria’s final colonial legal cords—removing Queen Elizabeth II as Head of State and making Nigeria’s Supreme Court final over London’s Judicial Committee of the Privy Council.',
          'First Republic collapse stemmed from Census crises (1962/63), Western Region Action Group split (1962), 1964 Federal Election boycott, and chaotic 1965 Western elections—triggering the January 15, 1966 military coup.',
        ],
      },
      {
        heading: '1979 & 1999 Presidential Constitutions: Features & Reforms',
        paragraphs: [
          'To end Prime-Minister-vs-President personality clashes and build national cross-ethnic cohesion, the 1979 Constitution (crafted by CDC & Constituent Assembly) instituted an Executive President serving maximum two 4-year terms, choosing Ministers from every state outside Parliament (Senate-screened), enforceable Federal Character, and the 25%-in-2/3-of-states Presidential victory rule.',
          'Nigeria’s current 1999 Constitution (with 2010–2023 Alterations) follows the 1979 blueprint closely: 36 states + FCT, Code of Conduct Bureau, INEC, Section 121 financial autonomy for legislatures/judiciaries, and direct age-eligibility ("Not Too Young To Run") reductions.',
        ],
      },
    ],
    typesList: [
      { name: '1960 & 1963 Constitutions', description: 'Parliamentary model with fused legislature/executive and strong regions.', example: 'PM Tafawa Balewa & President Nnamdi Azikiwe (1963).' },
      { name: '1979 Constitution', description: 'Inaugurated Executive Presidency, Code of Conduct Bureau, and national party spread.', example: 'Second Republic (1979–1983).' },
      { name: '1999 Constitution', description: 'Governs Fourth Republic (1999–present) with 36 states and 774 LGAs.', example: 'Amended via First–Fifth Alterations.' },
    ],
    characteristics: [
      '1963 Constitution ended Privy Council appeals and made Supreme Court final arbiter',
      '1979 & 1999 forbid Ministers from sitting simultaneously as National Assembly members',
      '1979/1999 grant Executive President and Governors strict 4-year fixed terms (max 2 terms)',
      '1999 Constitution preserves 68 Exclusive Federal powers and recognizes 774 LGAs',
    ],
    advantages: [
      '1963 completed legal/judicial decolonization peacefully',
      '1979/1999 Executive Presidency removed dual-executive friction between PM and President',
      '25%-in-24-states rule forces Presidential candidates to campaign across ethnic regions',
    ],
    disadvantages: [
      '1960/1963 allowed regional governments almost to rival federal power while minority states felt trapped',
      'Presidential system’s separation of powers has high maintenance cost and triggers occasional budget standoffs',
      '1999’s heavy Exclusive List weakens state policing and fiscal self-reliance',
    ],
    table: {
      title: '1963 Republican vs 1979/1999 Presidential Constitutions',
      headers: ['Feature', '1963 Republican', '1979 / 1999 Presidential'],
      rows: [
        ['System of Government', 'Parliamentary (Cabinet)', 'Executive Presidential'],
        ['Head of State vs Gov.', 'Split (Azikiwe vs Balewa)', 'Fused in Executive President'],
        ['Ministers Inside Parliament?', 'Yes (Must be MPs)', 'No (Must resign legislative seat if picked)'],
        ['State Assemblies', 'Bicameral (Assembly + Chiefs)', 'Unicameral (House of Assembly only)'],
        ['Removal Method', 'Vote of No Confidence', 'Formal Impeachment for gross misconduct'],
      ],
    },
    diagram: {
      title: 'Nigeria’s Constitutional Eras at a Glance',
      ascii: `  1960 Independence (Queen + PM) ──► 1963 Republic (Ceremonial Pres + PM)
                                              │  (1966–79 Military Rule)
  1999 Fourth Republic (36 States) ◄── 1979 Second Republic (Executive Pres)`,
      description: 'Nigeria shifted permanently from Westminster Parliamentary (1960–66) to Executive Presidential (1979, 1999).',
    },
    workedExamples: [
      {
        problem: 'Highlight four key changes introduced by the 1963 Republican Constitution compared to 1960.',
        steps: [
          'Replaced Queen Elizabeth II with an elected Nigerian Ceremonial President (Dr. Nnamdi Azikiwe).',
          'Made the Supreme Court of Nigeria the highest appellate court, abolishing appeals to London’s Privy Council.',
          'Replaced British-style Governor-General title with President of the Federal Republic.',
          'Abolished the Judicial Service Commission (temporary executive judicial appointment) and consolidated creation of the 4th Region (Mid-Western Region).',
        ],
        answer: 'Indigenous President replacing Queen, Supreme Court finality over Privy Council, Mid-Western consolidation.',
      },
      {
        problem: 'Explain three safeguards built into the 1979 Constitution to prevent First Republic sectional crises.',
        steps: [
          'Replaced split Head of State/PM executive with one nationwide Executive President.',
          'Mandated winning ≥25% in 2/3 of States alongside national plurality so sectional winners fail.',
          'Enshrined Federal Character across ministries and required national presence for registered parties.',
        ],
        answer: 'Unified Executive President, 25%-in-2/3-states rule, and Federal Character.',
      },
    ],
    keyPoints: [
      '1960 Constitution kept the British Queen as Head of State & Privy Council as final court',
      '1963 Republican Constitution made Nigeria a full Republic (Azikiwe President, Supreme Court final)',
      'Both 1960 and 1963 used the Parliamentary system under Prime Minister Balewa',
      '1979 Constitution launched Nigeria’s Executive Presidential system and Federal Character',
      '1999 Constitution governs Nigeria’s Fourth Republic with 36 states, 109 Senators, 360 Reps, 774 LGAs',
    ],
    topicSummary:
      'Nigeria’s post-independence constitutions evolved from parliamentary decolonization (1960/1963) to Executive Presidential federalism (1979/1999) designed for national integration.',
    practiceQuestions: [
      { question: 'Who served as Nigeria’s Head of State immediately upon independence in 1960?', answer: 'Queen Elizabeth II (represented by Governor-General Nnamdi Azikiwe).', explanation: 'Nigeria only became a Republic in October 1963.' },
      { question: 'Which British court heard final Nigerian appeals until the 1963 Constitution abolished it?', answer: 'Judicial Committee of the Privy Council (London).', explanation: 'Replaced by the Supreme Court of Nigeria in 1963.' },
      { question: 'State the biggest structural difference between the 1963 and 1979 Constitutions.', answer: '1963 operated a Parliamentary Cabinet system, whereas 1979 introduced an Executive Presidential system.', explanation: 'Shifted from dual executive to unified President.' },
      { question: 'Under the 1999 Constitution, can a Federal Minister remain a sitting Senator?', answer: 'No—must vacate or resign the legislative seat upon appointment.', explanation: 'Enforces strict executive–legislative separation.' },
      { question: 'Which region became Nigeria’s fourth region in 1963?', answer: 'Mid-Western Region.', explanation: 'Carved out of the old Western Region after a 1963 referendum.' },
      { question: 'How many four-year terms may an elected Nigerian President serve under Section 137?', answer: 'A maximum of two four-year terms (8 years total).', explanation: 'Constitutional term-limit safeguard.' },
    ],
  },
];
