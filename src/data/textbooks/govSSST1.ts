import type { ExtraSubjectTopic } from '../../types';

export const GOV_SSS_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'gov-1',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'First Term',
    order: 1,
    title: 'Meaning, Scope, Systems of Government and Arms of Government',
    summary:
      'Government as institution, process, and academic field; Legislature, Executive, and Judiciary; Separation of Powers; Presidential vs Parliamentary and Federal vs Unitary systems.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every modern state needs recognized machinery to pass laws, maintain peace, defend borders, raise taxes, and deliver schools, roads, and healthcare. Government studies both those formal institutions and the daily political processes through which public policy is formulated and enforced.',
    definitions: [
      { term: 'Government (Institution)', meaning: 'The machinery of the state—Legislature, Executive, and Judiciary—charged with lawmaking, execution, and adjudication.' },
      { term: 'Government (Process)', meaning: 'The continuous activity of administering public policy, collecting revenue, and resolving social conflicts.' },
      { term: 'State', meaning: 'A sovereign political community possessing permanent population, defined territory, government, and sovereignty.' },
      { term: 'Separation of Powers', meaning: 'Montesquieu’s doctrine dividing lawmaking, execution, and judicial interpretation into distinct branches to prevent tyranny.' },
      { term: 'Checks and Balances', meaning: 'Constitutional mechanisms enabling each arm of government to restrain abuses by the other two.' },
    ],
    formulas: [
      { label: 'Four Attributes of a State', expression: 'State = Population + Territory + Government + Sovereignty', notes: 'Sovereignty distinguishes a sovereign state from a subordinate colony or province.' },
      { label: 'Nigerian Federal Lists', expression: 'Exclusive (Federal) | Concurrent (Both) | Residual (State)', notes: 'Federal law prevails wherever Concurrent enactments clash.' },
    ],
    sections: [
      {
        heading: 'The Three Arms of Government and Mutual Checks',
        paragraphs: [
          'The Legislature (Nigeria’s bicameral National Assembly: Senate + House of Representatives) debates and enacts statutes, approves annual budgets, and conducts oversight probes. The Executive (President, Governors, Ministers, Armed Forces, Civil Service) enforces laws, directs ministries, and manages foreign affairs. The Judiciary (Supreme Court down to Magistrate Courts) interprets statutes and the Constitution.',
          'Checks and balances stop concentration of power: the President may veto bills, the National Assembly can override a veto by two-thirds majority or impeach for gross misconduct, and the Judiciary exercises judicial review to nullify unconstitutional acts.',
        ],
      },
      {
        heading: 'Presidential vs Parliamentary and Unitary vs Federal Systems',
        paragraphs: [
          'In a Presidential system (Nigeria, USA), the directly elected President serves simultaneously as Head of State and Head of Government with a fixed four-year term and strict separation from the Legislature. In a Parliamentary system (UK, Nigeria’s First Republic), the Prime Minister and Cabinet sit inside Parliament and can be removed anytime by a vote of no confidence.',
          'Unitary states (Ghana, France, UK) vest supreme authority in one central government; Federal states (Nigeria, USA, India) divide powers constitutionally between federal and sub-national governments.',
        ],
      },
    ],
    typesList: [
      { name: 'Presidential System', description: 'Single elected Chief Executive separate from legislature with fixed tenure.', example: 'Nigeria (1979–present civilian republics), USA.' },
      { name: 'Parliamentary System', description: 'Dual executive (ceremonial Head of State + Prime Minister from majority party).', example: 'United Kingdom, Nigeria 1960–1966.' },
      { name: 'Federal System', description: 'Written rigid constitution allocating powers across two tiers.', example: 'Nigeria (36 States + FCT), Canada.' },
    ],
    characteristics: [
      'Legislature appropriates funds; Executive cannot legally spend without budget approval',
      'Judiciary must enjoy security of tenure and independent remuneration to decide impartially',
      'Federalism thrives under written, rigid constitutions and an independent Supreme Court',
      'Confederations leave primary sovereignty with member states rather than the centre',
    ],
    advantages: [
      'Separation of powers blocks dictatorship and protects civil liberties',
      'Federalism accommodates ethnic, religious, and linguistic diversity',
      'Checks and balances promote transparent public spending',
    ],
    disadvantages: [
      'Federal structures duplicate ministries and salaries across tiers, raising administrative costs',
      'Executive–legislative deadlock can stall urgent national budgets',
      'Parliamentary coalition governments suffer frequent instability',
    ],
    table: {
      title: 'Presidential vs Parliamentary System',
      headers: ['Feature', 'Presidential (Nigeria)', 'Parliamentary (UK)'],
      rows: [
        ['Head of State & Gov.', 'Fused in one President', 'Split (Monarch/President vs PM)'],
        ['Legislature–Executive Link', 'Strict separation', 'Fused (Ministers sit in Parliament)'],
        ['Removal Before Term End', 'Difficult (Impeachment)', 'Vote of No Confidence'],
        ['Party Discipline', 'Flexible / cross-voting common', 'Very strict (whip system)'],
      ],
    },
    diagram: {
      title: 'Triangular Checks & Balances',
      ascii: `         LEGISLATURE (Makes Laws / Approves Budget)
           /                                    \\
   Screens nominees & Impeaches         Nullifies unconstitutional Acts
         /                                        \\
    EXECUTIVE ◄─── Appoints Judges ────► JUDICIARY
    (Enforces Laws)                      (Interprets Laws)`,
      description: 'Each arm restrains the other two so no single branch exercises unchecked sovereignty.',
    },
    workedExamples: [
      {
        problem: 'Identify three ways Nigeria’s National Assembly checks the Executive arm.',
        steps: [
          'Budget Power: Executive cannot withdraw from the Consolidated Revenue Fund without an Appropriation Act.',
          'Confirmation: Senate screens Ministerial, Ambassadorial, and Supreme Court nominees.',
          'Oversight & Impeachment: Standing committees investigate ministries and may impeach a President/Vice-President for gross misconduct.',
        ],
        answer: 'Budget approval, Senate screening, oversight probes, and impeachment authority.',
      },
      {
        problem: 'Distinguish between Nigeria’s Exclusive, Concurrent, and Residual legislative lists.',
        steps: [
          'Exclusive List: Reserved solely for the Federal Government (defence, currency, aviation, foreign affairs).',
          'Concurrent List: Shared by Federal and State legislatures (education, health, agriculture); federal law overrides conflict.',
          'Residual List: Unlisted local matters left strictly to State Houses of Assembly (e.g., chieftaincy, markets).',
        ],
        answer: 'Exclusive = Federal only; Concurrent = Shared; Residual = State only.',
      },
    ],
    keyPoints: [
      'Four essentials of a State: Population, Territory, Government, Sovereignty',
      'Montesquieu popularized Separation of Powers across Legislature, Executive, and Judiciary',
      'Presidential executive has fixed tenure; Parliamentary cabinet falls on No Confidence',
      'Exclusive = Federal; Concurrent = Federal & State; Residual = State',
      'Confederation is a loose union of sovereign states; Federation binds one sovereign nation',
    ],
    topicSummary:
      'Government organizes legislative, executive, and judicial authority through checks and balances and federal or unitary structures to preserve order and liberty.',
    practiceQuestions: [
      { question: 'Who propounded the modern theory of Separation of Powers?', answer: 'Baron de Montesquieu.', explanation: 'Published in The Spirit of the Laws (1748).' },
      { question: 'List the four essential features of a State.', answer: 'Population, defined territory, government, and sovereignty.', explanation: 'All four distinguish a sovereign state from clubs or provinces.' },
      { question: 'What happens if a State law conflicts with a Federal law on the Concurrent List?', answer: 'The Federal law prevails.', explanation: 'Under the constitutional doctrine of covering the field.' },
      { question: 'Which system of government combines Head of State and Head of Government in one individual?', answer: 'Presidential system.', explanation: 'The President performs both ceremonial and executive duties.' },
      { question: 'Give two examples of items on Nigeria’s Exclusive Legislative List.', answer: 'Currency/central banking and national defence (also aviation, immigration).', explanation: 'Uniform national sovereignty requires single central control.' },
      { question: 'What is a Vote of No Confidence?', answer: 'A parliamentary vote forcing the Prime Minister and Cabinet to resign or call elections.', explanation: 'Characteristic accountability tool of Cabinet government.' },
    ],
  },
  {
    id: 'sss-government-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'First Term',
    order: 2,
    title: 'Meaning of Power, Authority & Legitimacy',
    summary:
      'Distinguishing political power, Max Weber’s three types of authority (Traditional, Charismatic, Legal-Rational), legitimacy, sovereignty, and political socialization.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Why do millions of citizens obey tax collectors, traffic officers, and court judges without soldiers pointing rifles at every door? Political science answers this through the interplay of raw Power, rightful Authority, and popular Legitimacy.',
    definitions: [
      { term: 'Power', meaning: 'The capacity to compel another person or group to act against or beyond their will, backed ultimately by sanctions.' },
      { term: 'Authority', meaning: 'The institutionalized, recognized RIGHT to command and be obeyed legitimately within a society.' },
      { term: 'Legitimacy', meaning: 'Widespread popular acceptance and moral belief that a government has the rightful title to rule.' },
      { term: 'Sovereignty', meaning: 'Supreme, indivisible legal authority of an independent state internally over all persons and externally free from foreign control.' },
      { term: 'Political Socialization', meaning: 'Lifelong process by which family, schools, media, and peers transmit political values, symbols, and civic attitudes.' },
    ],
    formulas: [
      { label: 'Legitimate Rule Equation', expression: 'Stable Governance = Legal Authority + Popular Legitimacy', notes: 'Military coups wield coercive Power without constitutional Legitimacy initially.' },
      { label: 'Weber’s Authority Trio', expression: 'Authority = Traditional | Charismatic | Legal-Rational', notes: 'Modern democracies rest primarily on Legal-Rational authority.' },
    ],
    sections: [
      {
        heading: 'Power vs Authority vs Legitimacy',
        paragraphs: [
          'An armed robber holding a pistol exercises raw POWER—you obey purely out of fear of violence, yet the robber holds zero Authority or Legitimacy. By contrast, a High Court judge ordering a bank freeze exercises Legal Authority derived from the Constitution, backed by state enforcement.',
          'Legitimacy grows through free and fair elections, honest delivery of public welfare, respect for constitutional limits, and protection of human rights. Corrupt or rigged regimes lose legitimacy rapidly even if they retain military power.',
        ],
      },
      {
        heading: 'Max Weber’s Three Sources of Authority & Dimensions of Sovereignty',
        paragraphs: [
          'Traditional authority rests on long-standing customs and sacred inheritance (e.g., Emir of Kano, Oba of Benin, Obi of Onitsha). Charismatic authority springs from extraordinary personal magnetism and heroism (e.g., Nelson Mandela, Obafemi Awolowo, Nnamdi Azikiwe). Legal-Rational authority derives strictly from impersonal written laws and elected office.',
          'Sovereignty operates Internally (parliamentary/constitutional supremacy over citizens and clubs) and Externally (equality among sovereign UN states). Modern globalization, international treaties, and AU/ECOWAS protocols place voluntary practical limits on absolute state sovereignty.',
        ],
      },
    ],
    typesList: [
      { name: 'Traditional Authority', description: 'Inherited custom and ancestral reverence.', example: 'Traditional rulers (Oba, Emir, Eze).' },
      { name: 'Charismatic Authority', description: 'Personal inspiration, vision, and mass devotion.', example: 'Dr. Nnamdi Azikiwe, Nelson Mandela.' },
      { name: 'Legal-Rational Authority', description: 'Written constitutions, statutes, and office rules.', example: 'Nigeria’s President, Inspector-General of Police.' },
    ],
    characteristics: [
      'Power relies on coercion/sanctions; Authority relies on lawful consent',
      'Sovereignty is traditionally described as permanent, indivisible, and inalienable',
      'Political culture encompasses citizens’ cognitive, affective, and evaluative beliefs toward politics',
      'Agents of political socialization include family, school, mass media, religious bodies, and political parties',
    ],
    advantages: [
      'Legitimate governments govern smoothly with high voluntary tax and law compliance',
      'Legal-rational rules ensure continuity when individual officeholders leave office',
      'Civic socialization builds national unity and informed voting habits',
    ],
    disadvantages: [
      'Power stripped of legitimacy breeds civil disobedience, strikes, and rebellion',
      'Charismatic movements often collapse after the founder dies or retires',
      'Weak political culture enables vote-buying and ethnic manipulation',
    ],
    table: {
      title: 'Comparing Power, Authority and Legitimacy',
      headers: ['Concept', 'Foundation', 'Key Question Answered'],
      rows: [
        ['Power', 'Force, wealth, coercion, influence', 'Can the ruler force obedience?'],
        ['Authority', 'Law, custom, office hierarchy', 'Does the ruler have the formal right to command?'],
        ['Legitimacy', 'Citizen consent, fairness, elections', 'Do citizens morally accept the regime as rightful?'],
      ],
    },
    diagram: {
      title: 'Transition from Raw Coercion to Legitimate Authority',
      ascii: `  Coercive Power alone ──► Obeyed only while watched (Unstable)
         + Lawful Rules ──► Authority (Institutionalized Right)
         + Public Consent ─► Legitimacy (Voluntary Compliance & Stability)`,
      description: 'Combining legal authority with genuine public consent transforms force into stable democratic governance.',
    },
    workedExamples: [
      {
        problem: 'Give four factors that strengthen a government’s legitimacy in Nigeria.',
        steps: [
          'Free, fair, and credible elections conducted transparently by INEC.',
          'Respect for fundamental human rights and obedience to Supreme Court judgments.',
          'Good governance delivering steady security, infrastructure, and economic welfare.',
          'Zero-tolerance accountability against public corruption.',
        ],
        answer: 'Credible elections, rule of law, effective welfare delivery, and public accountability.',
      },
      {
        problem: 'Contrast De Jure Sovereignty with De Facto Sovereignty using a historical Nigerian example.',
        steps: [
          'De Jure Sovereignty is lawful supremacy recognized strictly by the Constitution.',
          'De Facto Sovereignty is actual effective physical control exercised on the ground—such as military regimes taking power via decrees after suspending the 1979 Constitution.',
        ],
        answer: 'De jure rests on constitutional law; de facto rests on effective physical control.',
      },
    ],
    keyPoints: [
      'Power is capacity to compel; Authority is rightful power; Legitimacy is popular moral acceptance',
      'Max Weber identified Traditional, Charismatic, and Legal-Rational authority',
      'Jean Bodin is associated with classical Sovereignty theory',
      'Internal vs External sovereignty separates domestic supremacy from foreign non-interference',
      'Family and schools act as primary agents of political socialization',
    ],
    topicSummary:
      'Power compels compliance, authority institutionalizes lawful command, and legitimacy secures voluntary citizen consent through fair governance and legal-rational rules.',
    practiceQuestions: [
      { question: 'Who classified authority into Traditional, Charismatic, and Legal-Rational types?', answer: 'Max Weber.', explanation: 'Foundational German sociologist of political authority.' },
      { question: 'State the difference between power and authority.', answer: 'Power is the ability to compel obedience (even by force); authority is the legitimate right to command.', explanation: 'Authority carries recognized legal/moral backing.' },
      { question: 'Mention three agents of political socialization.', answer: 'The family, schools, and mass media (also peer groups and political parties).', explanation: 'Institutions shaping political attitudes.' },
      { question: 'What is external sovereignty?', answer: 'Independence of a state from foreign domination and its equal legal status among nations.', explanation: 'No outside state dictates domestic laws.' },
      { question: 'Give one weakness of charismatic authority.', answer: 'It often creates a succession crisis when the charismatic leader dies.', explanation: 'Loyalty is tied to the person rather than impersonal rules.' },
      { question: 'Name two factors that weaken a government’s legitimacy.', answer: 'Election rigging and widespread corruption (or human rights abuses).', explanation: 'Both destroy citizens’ trust and moral consent.' },
    ],
  },
  {
    id: 'sss-government-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'First Term',
    order: 3,
    title: 'Democracy, Oligarchy & Authoritarianism',
    summary:
      'Direct vs representative democracy, conditions for democratic success, oligarchy/aristocracy/plutocracy, fascism, totalitarianism, and military dictatorship.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Human societies have experimented with many ways of answering "Who should rule?": one absolute dictator, a small elite of wealth or military generals, or the entire adult citizenry. Comparing Democracy with Oligarchy and Authoritarianism exposes the institutional guardrails needed to preserve freedom.',
    definitions: [
      { term: 'Democracy', meaning: 'Government of the people, by the people, for the people (Abraham Lincoln), resting on majority rule and minority rights.' },
      { term: 'Representative (Indirect) Democracy', meaning: 'Citizens elect lawmakers and executives periodically to govern on their behalf (used in modern large states).' },
      { term: 'Oligarchy', meaning: 'Rule by a small privileged clique—appearing as Aristocracy (nobles), Plutocracy (the wealthy), or Technocracy (experts).' },
      { term: 'Authoritarianism / Dictatorship', meaning: 'Concentrated unchecked rule by one person or junta restricting press freedom, opposition parties, and judicial independence.' },
      { term: 'Totalitarianism & Fascism', meaning: 'Extreme dictatorship (e.g., Nazi Germany, Fascist Italy) controlling not just politics but education, religion, press, and private thought.' },
    ],
    formulas: [
      { label: 'Core Pillars of Democracy', expression: 'Free Elections + Rule of Law + Multi-Party Opposition + Free Press', notes: 'Removing opposition turns "elections" into authoritarian ritual.' },
      { label: 'Greek Root Taxonomy', expression: 'Monarchy (One) | Oligarchy (Few) | Democracy (Many)', notes: 'Classical Aristotle typology of regimes.' },
    ],
    sections: [
      {
        heading: 'Direct vs Representative Democracy & Pillars of Democratic Success',
        paragraphs: [
          'Ancient Athens practised Direct Democracy where free adult citizens gathered physically to vote on laws—still echoed today in Swiss referendums and constitutional recall votes. Modern states of millions use Representative Democracy via periodic secret-ballot elections.',
          'Democracy thrives only where key pillars exist: an independent electoral body, tolerance for peaceful opposition, an independent judiciary, educated/vigilant citizens, free investigative journalism, and peaceful transfer of power upon electoral defeat.',
        ],
      },
      {
        heading: 'Oligarchy, Military Rule & Totalitarian Ideologies',
        paragraphs: [
          'Oligarchies limit state power to an exclusive circle—aristocracy (inherited title), plutocracy (billionaires/landlords), or theocracy (clergy). Authoritarian military regimes suspend the constitution, rule by decrees, fuse legislative and executive powers in a ruling military council, and ban political parties.',
          'Totalitarianism (both Fascism on the far right and Stalinist Communism on the far left) goes further by mobilizing secret police, propaganda ministries, and single mass parties to erase private autonomy completely.',
        ],
      },
    ],
    typesList: [
      { name: 'Direct Democracy', description: 'Citizens vote directly on laws via assemblies or referendums.', example: 'Ancient Athens, modern Swiss cantons.' },
      { name: 'Plutocracy / Aristocracy', description: 'Variants of oligarchy ruled by richest class or hereditary nobles.', example: 'Pre-reform European landed estates.' },
      { name: 'Totalitarian Dictatorship', description: 'One-party monopoly controlling politics, press, and daily life.', example: 'Mussolini’s Italy, Hitler’s Germany.' },
    ],
    characteristics: [
      'Democracy guarantees periodic elections, multi-party choice, and peaceful alternation of power',
      'Majority rules in democracy, while constitutional rights protect minorities from majority tyranny',
      'Authoritarian regimes tolerate zero genuine electoral competition or independent press',
      'Military rule governs via Decrees (federal) and Edicts (state) after ousting elected assemblies',
    ],
    advantages: [
      'Democracy grants peaceful turnover of bad leaders via the ballot box rather than bloodshed',
      'Equality before the law promotes civic dignity and human rights',
      'Free press and opposition uncover corruption early',
    ],
    disadvantages: [
      'Democratic consensus building and campaigns are slow and financially expensive',
      'Illiteracy, poverty, and vote-buying undermine genuine democratic choice',
      'Authoritarianism invites human-rights abuse, economic cronyism, and violent succession crises',
    ],
    table: {
      title: 'Democracy vs Oligarchy vs Authoritarianism',
      headers: ['Dimension', 'Democracy', 'Oligarchy', 'Authoritarianism'],
      rows: [
        ['Who Rules?', 'Elected majority of citizens', 'Small privileged elite', 'Single dictator or junta'],
        ['Opposition Parties', 'Legally protected & active', 'Restricted to elite factions', 'Banned or suppressed'],
        ['Press & Courts', 'Independent & free', 'Aligned with ruling elite', 'Censored & controlled'],
        ['Power Transfer', 'Periodic secret ballot', 'Elite rotation / inheritance', 'Coup, death, or revolution'],
      ],
    },
    diagram: {
      title: 'Spectrum of Political Participation',
      ascii: `  Totalitarianism ────► Authoritarianism ────► Oligarchy ────► Democracy
   (Total control,       (Power monopoly,      (Few rule)     (Popular consent,
    one ideology)         weak press)                          free ballot)`,
      description: 'As citizen participation, press freedom, and legal checks grow, regimes move from dictatorship toward democracy.',
    },
    workedExamples: [
      {
        problem: 'Explain four features distinguishing military rule from civilian democracy in Nigeria’s political history.',
        steps: [
          'Suspension of Constitution: Military rulers suspend the constitution and rule by Decrees/Edicts.',
          'Fusion of Powers: Armed Forces Ruling Council performs both legislative and executive functions.',
          'Ban on Politics: Political parties, assemblies, and elections are prohibited.',
          'Curtailment of Rights: Press censorship and ouster clauses block courts from challenging decrees.',
        ],
        answer: 'Rule by decrees, fused legislative/executive powers, ban on parties, and ouster clauses curbing judicial review.',
      },
      {
        problem: 'How can a "referendum" introduce direct democracy inside a modern representative republic?',
        steps: [
          'Instead of letting MPs alone amend a vital clause, voters cast Yes/No ballots directly on the policy or constitutional draft.',
          'Examples include Brexit (UK) or regional creation plebiscites.',
        ],
        answer: 'It lets citizens vote directly Yes/No on a specific law or constitutional question.',
      },
    ],
    keyPoints: [
      'Democracy requires majority rule paired with constitutional minority protections',
      'Direct democracy uses assemblies/referendums; Representative uses elected officials',
      'Oligarchy = rule by few (Aristocracy = nobles, Plutocracy = rich, Theocracy = clergy)',
      'Totalitarianism seeks total control over public and private life via single party and terror',
      'Rule of law, free press, and independent electoral bodies sustain democracy',
    ],
    topicSummary:
      'Regime types span from accountable majority democracy to elite oligarchy and unchecked authoritarian or totalitarian dictatorship.',
    practiceQuestions: [
      { question: 'Define democracy in Abraham Lincoln’s classic phrasing.', answer: 'Government of the people, by the people, for the people.', explanation: 'Emphasizes popular sovereignty and public welfare.' },
      { question: 'What is a plutocracy?', answer: 'Government controlled by the wealthy class.', explanation: 'A wealth-based form of oligarchy.' },
      { question: 'What legal instruments replace Acts of Parliament during military rule in Nigeria?', answer: 'Decrees (federal) and Edicts (state).', explanation: 'Issued by military councils without parliamentary debate.' },
      { question: 'Differentiate between authoritarianism and totalitarianism.', answer: 'Authoritarianism monopolizes political power while leaving some social autonomy; totalitarianism controls every sphere including schools, press, and beliefs.', explanation: 'Totalitarianism leaves zero independent civil space.' },
      { question: 'State two demerits of representative democracy.', answer: 'High cost of elections/campaigns and slow decision-making during emergencies.', explanation: 'Multi-stage debate and campaigning require money and time.' },
      { question: 'What is a referendum (plebiscite)?', answer: 'A direct vote by the entire electorate on a specific constitutional or policy question.', explanation: 'Direct democracy tool inside representative systems.' },
    ],
  },
  {
    id: 'sss-government-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'First Term',
    order: 4,
    title: 'Constitutions: Written vs Unwritten',
    summary:
      'Sources of constitutions, Written vs Unwritten, Rigid vs Flexible, Federal vs Unitary constitutions, and amendment procedures under Nigeria’s 1999 Constitution.',
    readMinutes: 16,
    notes: [],
    introduction:
      'A constitution is the supreme birth-certificate and rulebook of a country—declaring who governs, how laws are made, and which human rights no ruler may violate. Knowing why Nigeria needs a written rigid constitution while Britain succeeds with an unwritten flexible one is a classic WAEC comparative staple.',
    definitions: [
      { term: 'Constitution', meaning: 'The fundamental body of rules, laws, and conventions governing how state power is structured, exercised, and limited.' },
      { term: 'Written Constitution', meaning: 'Fundamental laws codified neatly into one single accessible document (e.g., Nigeria 1999, USA 1787).' },
      { term: 'Unwritten Constitution', meaning: 'Rules NOT compiled in one book, scattered across statutes, court rulings, charters, and long conventions (e.g., United Kingdom).' },
      { term: 'Rigid Constitution', meaning: 'Requires special cumbersome procedures—such as two-thirds legislative majorities and state assembly ratification—to amend.' },
      { term: 'Constitutionalism', meaning: 'Strict adherence in practice to the limits and spirit of the constitution—so leaders cannot act arbitrarily.' },
    ],
    formulas: [
      { label: '1999 Nigerian Amendment Bar (Ordinary Clauses)', expression: '2/3 National Assembly (both Houses) + 2/3 of 36 State Assemblies (= 24 States)', notes: 'Fundamental rights/new state creation demands an even stricter 4/5 National Assembly + referendum!' },
      { label: 'Sources Formula', expression: 'Constitution = Statutes + Judicial Precedents + Conventions + History/Treaties', notes: 'Even written constitutions rely on unwritten conventions and Supreme Court rulings.' },
    ],
    sections: [
      {
        heading: 'Written vs Unwritten and Rigid vs Flexible Constitutions',
        paragraphs: [
          'Written constitutions offer certainty: any citizen or judge can open Nigeria’s 1999 Constitution and cite Section 33 (Right to Life) or Section 4 (Legislative Powers). Unwritten constitutions like Britain’s (Magna Carta 1215, Bill of Rights 1689, Parliament Acts, common-law rulings, and cabinet conventions) are NOT "non-existent"—simply uncodified in a single text.',
          'Written constitutions are usually RIGID (protecting federal states and minorities against hasty manipulation), whereas unwritten constitutions are usually FLEXIBLE (Parliament amends constitutional laws by simple majority just like ordinary traffic statutes).',
        ],
      },
      {
        heading: 'Constitutionalism vs Having a Constitution on Paper',
        paragraphs: [
          'Many dictatorships keep impressive written constitutions on bookshelves while ignoring every clause—showing a country can have a constitution WITHOUT practising constitutionalism! True constitutionalism demands an independent judiciary willing to strike down unlawful executive acts, free press scrutiny, and peaceful respect for term limits.',
        ],
      },
    ],
    typesList: [
      { name: 'Written & Rigid', description: 'Single document requiring supermajority + state ratification.', example: 'Nigeria (1999), USA.' },
      { name: 'Unwritten & Flexible', description: 'Scattered sources amended by ordinary parliamentary majority.', example: 'United Kingdom, New Zealand.' },
      { name: 'Federal vs Unitary Constitution', description: 'Federal shares supreme powers across tiers; Unitary concentrates supreme lawmaking centrally.', example: 'Nigeria (Federal) vs Ghana (Unitary).' },
    ],
    characteristics: [
      'A constitution sits supreme above Presidents, Governors, Parliament, and ordinary Acts',
      'Written rigid constitutions are essential in diverse federations to reassure component states',
      'Conventions are legally unenforceable in court yet socially binding political habits (e.g., UK Monarch signing bills)',
      'Judicial review enforces supremacy by voiding statutes inconsistent with constitutional clauses',
    ],
    advantages: [
      'Written rigid constitutions protect minority rights and federal balance against sudden party dominance',
      'Clear written text reduces disputes over tier jurisdictions and office tenures',
      'Flexible constitutions adapt swiftly during wars or rapid economic crises',
    ],
    disadvantages: [
      'Rigid constitutions can lock outdated provisions in place when consensus across states stalls',
      'Unwritten flexible constitutions risk rapid erosion of liberties by a single reckless majority',
      'Without constitutionalism, parchment guarantees fail to protect citizens',
    ],
    table: {
      title: 'Written Rigid vs Unwritten Flexible Constitution',
      headers: ['Attribute', 'Written & Rigid (Nigeria/USA)', 'Unwritten & Flexible (UK)'],
      rows: [
        ['Codification', 'Single authoritative book', 'Statutes + common law + conventions'],
        ['Amendment Process', 'Special supermajorities / states', 'Ordinary parliamentary majority'],
        ['Best Suited For', 'Federal, multi-ethnic nations', 'Homogeneous, unitary nations'],
        ['Risk', 'Slow reform during change', 'Uncertainty & executive dominance'],
      ],
    },
    diagram: {
      title: 'Amending Nigeria’s 1999 Constitution (Section 9)',
      ascii: `  Bill Proposed ──► 2/3 Senate + 2/3 House of Reps
                          │
                          ▼
               Ratified by ≥ 24 State Assemblies (2/3 of 36)
                          │
                          ▼
                  Presidential Assent ──► Constitutional Amendment Law`,
      description: 'Double-lock supermajorities at both federal and state levels guarantee rigidity.',
    },
    workedExamples: [
      {
        problem: 'Explain four major sources of a country’s constitution.',
        steps: [
          'Past Historical Documents & Constitutional Conferences (e.g., 1957/58 London Conferences, 1999 Constitution).',
          'Acts of Parliament / Statutory Laws (e.g., Electoral Act, UK Bill of Rights 1689).',
          'Judicial Precedents (landmark Supreme Court interpretations defining vague clauses).',
          'Constitutional Conventions & Customs (unwritten practices accepted over decades) plus International Treaties.',
        ],
        answer: 'Statutes/history, judicial precedents, conventions, and international treaties/customs.',
      },
      {
        problem: 'Why is a rigid constitution strongly preferred for Nigeria’s federal system?',
        steps: [
          'Nigeria is a multi-ethnic federation of 36 states plus FCT.',
          'A rigid amendment bar prevents one federal party from unilaterally abolishing state powers, altering revenue sharing, or deleting minority safeguards.',
        ],
        answer: 'It protects federal state autonomy and minority rights against unilateral central manipulation.',
      },
    ],
    keyPoints: [
      '"Unwritten" means NOT compiled in a single book—not zero written laws',
      'Written constitutions tend to be rigid; unwritten tend to be flexible',
      'Federal states require written rigid constitutions to protect shared powers',
      'Constitutionalism means obeying constitutional limits in practice, not merely on paper',
      'Amending Nigeria’s 1999 Constitution normally needs 2/3 National Assembly + 24 State Houses',
    ],
    topicSummary:
      'Constitutions codify state structure and rights in written/rigid or unwritten/flexible forms, relying on judicial supremacy and constitutionalism for real authority.',
    practiceQuestions: [
      { question: 'Give one country operating an unwritten flexible constitution.', answer: 'United Kingdom (also New Zealand / Israel).', explanation: 'Constitutional rules reside across separate statutes, rulings, and conventions.' },
      { question: 'What does constitutionalism mean?', answer: 'Strict adherence in practice to constitutional limits by rulers and institutions.', explanation: 'Prevents arbitrary government despite having a written text.' },
      { question: 'How many State Houses of Assembly must approve a standard constitutional amendment in Nigeria?', answer: 'At least 24 out of 36 (two-thirds).', explanation: 'Mandated by Section 9(2) of the 1999 Constitution.' },
      { question: 'Identify two sources of an unwritten constitution.', answer: 'Acts of Parliament (statutes), judicial precedents, and political conventions.', explanation: 'All form binding constitutional practice in Britain.' },
      { question: 'State one disadvantage of a rigid constitution.', answer: 'Amendment is slow and difficult even when outdated clauses urgently need reform.', explanation: 'Supermajorities can block timely updates.' },
      { question: 'Which body settles constitutional disputes between Federal and State governments in Nigeria?', answer: 'The Supreme Court.', explanation: 'Exercises original jurisdiction under the 1999 Constitution.' },
    ],
  },
  {
    id: 'sss-government-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'First Term',
    order: 5,
    title: 'Rule of Law & Fundamental Human Rights',
    summary:
      'A.V. Dicey’s three principles of Rule of Law, practical limitations (immunity, state of emergency, tribunals), Chapter IV rights, and legal safeguards.',
    readMinutes: 16,
    notes: [],
    introduction:
      'No democracy survives if kings, governors, or police officers invent punishments on a whim while citizens fear speaking up. A.V. Dicey’s Rule of Law ensures that supreme regular law—not human arbitrariness—governs both President and peasant equally, guarding Fundamental Human Rights in Chapter IV of Nigeria’s Constitution.',
    definitions: [
      { term: 'Rule of Law (A.V. Dicey, 1885)', meaning: 'Absolute supremacy of regular law over arbitrary power, equality before the law, and judicial protection of individual rights.' },
      { term: 'Fundamental Human Rights', meaning: 'Inalienable moral and constitutional freedoms every human possesses (life, dignity, liberty, fair hearing, speech, religion).' },
      { term: 'Habeas Corpus', meaning: 'Judicial writ ordering authorities holding a detainee to bring the person before a court immediately to justify detention legally.' },
      { term: 'Diplomatic & Executive Immunity', meaning: 'Legal exemptions shielding sitting Presidents/Governors (Section 308) and foreign diplomats from ordinary civil/criminal suits while in office.' },
      { term: 'Prerogative of Mercy', meaning: 'Constitutional power of President or Governor to pardon or commute criminal sentences—an exception to strict judicial finality.' },
    ],
    formulas: [
      { label: 'Dicey’s Three Pillars', expression: 'Rule of Law = Supremacy of Law + Equality Before Law + Judicial Protection of Rights', notes: 'Wait: NO detention without trial and NO double punishment for same offence.' },
      { label: 'Legal Redress Writ', expression: 'Unlawful Detention ⇒ Writ of Habeas Corpus  |  Unlawful Refusal of Duty ⇒ Mandamus', notes: 'Courts enforce Chapter IV rights actively via prerogative writs.' },
    ],
    sections: [
      {
        heading: 'A.V. Dicey’s Three Principles & Chapter IV Rights in Nigeria',
        paragraphs: [
          'First, Supremacy of Regular Law means no citizen may be arrested or fined except for a clear breach of existing statute proved before an ordinary court (banning retroactive laws and arbitrary detention). Second, Equality Before the Law means ministers, billionaires, and street hawkers face the SAME ordinary courts and penalties. Third, Fundamental Rights derive from judicial enforcement rather than empty slogans.',
          'Nigeria’s 1999 Constitution (Chapter IV, Sections 33–46) entrenches Rights to Life, Dignity (no torture/slavery), Personal Liberty, Fair Hearing within reasonable time, Privacy, Freedom of Thought/Conscience/Religion, Expression, Peaceful Assembly/Association, Freedom of Movement, and Protection from Discrimination.',
        ],
      },
      {
        heading: 'Limitations to Rule of Law & Conditions for Curbing Rights',
        paragraphs: [
          'Even democracies permit carefully bounded exceptions: Section 308 grants criminal/civil immunity to the sitting President, Vice-President, Governors, and Deputies while in office (though impeached or former leaders face trial!). Foreign diplomats enjoy diplomatic immunity; military personnel face Courts-Martial; and emergencies (wars, epidemics) permit curfews.',
          'Human rights are never absolute: Right to Expression ends at libel, slander, and hate speech; Right to Movement yields during lockdowns or lawful imprisonment; Right to Life yields in self-defence or lawful court sentencing.',
        ],
      },
    ],
    typesList: [
      { name: 'Civil & Political Rights', description: 'Protect individual liberty and political voice.', example: 'Life, fair hearing, free speech, voting.' },
      { name: 'Economic & Social Rights', description: 'Welfare entitlements (often Directive Principles under Chapter II in Nigeria).', example: 'Education, healthcare, fair wages.' },
      { name: 'Prerogative Writs', description: 'Court tools defending rights instantly.', example: 'Habeas Corpus, Certiorari, Injunction.' },
    ],
    characteristics: [
      'Presumption of innocence until proven guilty by a competent court',
      'No retroactive criminal legislation (acts cannot be criminalized after occurrence)',
      'Independent judiciary, Legal Aid Council, and free press sustain rule of law practically',
      'Immunity suspends prosecution during tenure—it does NOT erase crimes permanently',
    ],
    advantages: [
      'Protects ordinary citizens from unlawful police brutality, seizure, and political persecution',
      'Builds investor confidence through predictable contract enforcement',
      'Guarantees fair trial standards regardless of ethnic or economic background',
    ],
    disadvantages: [
      'Slow court dockets ("justice delayed is justice denied") erode practical rights',
      'Executive immunity can shield corrupt incumbents until tenure expires',
      'Poverty prevents poor citizens from hiring lawyers without Legal Aid support',
    ],
    table: {
      title: 'Human Rights vs Lawful Limitations',
      headers: ['Right (1999 Constitution)', 'Lawful Restriction / Exception'],
      rows: [
        ['Right to Life (Sec. 33)', 'Lawful self-defence, quelling riot, death penalty after valid trial'],
        ['Personal Liberty (Sec. 35)', 'Court remand, infectious quarantine, arrest on reasonable suspicion'],
        ['Freedom of Expression (Sec. 39)', 'Defamation (libel/slander), official secrets, incitement to violence'],
        ['Freedom of Movement (Sec. 41)', 'State of emergency curfew, lawful prison sentence, quarantine'],
      ],
    },
    diagram: {
      title: 'Chain Defending Rule of Law',
      ascii: `  Written Constitution ──► Independent Judiciary ──► Writ of Habeas Corpus / Legal Aid
         │                        │                           │
    (Clear Laws)          (Impartial Courts)         (Citizens Enforce Rights)`,
      description: 'Statutes require impartial judges and accessible legal remedies to make rights real.',
    },
    workedExamples: [
      {
        problem: 'Explain three ways the Nigerian State protects citizens’ Fundamental Human Rights in practice.',
        steps: [
          'Constitutional Entrenchment: Chapter IV (Sections 33–46) locks rights inside a rigid constitution requiring a 4/5 National Assembly supermajority to alter.',
          'Independent Courts & Writs: Any aggrieved citizen can sue directly at a High Court via Habeas Corpus or Fundamental Rights Enforcement Rules.',
          'Institutional Watchdogs: National Human Rights Commission (NHRC), Public Complaints Commission (Ombudsman), and Legal Aid Council assist victims freely.',
        ],
        answer: 'Rigid Chapter IV entrenchment, High Court enforcement/writs, NHRC, Ombudsman, and Legal Aid.',
      },
      {
        problem: 'Identify three practical limitations to Equality Before the Law in modern states.',
        steps: [
          'Executive Immunity (Section 308 shields sitting President and State Governors from suits during office).',
          'Diplomatic Immunity (foreign ambassadors/envoys cannot be prosecuted in host domestic courts).',
          'Parliamentary Immunity (MPs cannot be sued for defamation over statements made during floor debate).',
        ],
        answer: 'Executive immunity, diplomatic immunity, and parliamentary privilege.',
      },
    ],
    keyPoints: [
      'A.V. Dicey formulated the three Rule of Law pillars in 1885',
      'Equality before law means no one is above ordinary statutes—subject only to narrow legal immunities',
      'Chapter IV (Sections 33–46) protects core Fundamental Human Rights in Nigeria',
      'Habeas Corpus stops unlawful detention without trial',
      'All rights carry reciprocal duties and lawful limits like defamation and public safety',
    ],
    topicSummary:
      'Rule of law upholds legal supremacy and equality before impartial courts while balancing constitutional Chapter IV freedoms against public safety and narrow legal immunities.',
    practiceQuestions: [
      { question: 'Who popularized the modern doctrine of the Rule of Law?', answer: 'Professor A.V. Dicey (1885).', explanation: 'Outlined supremacy, equality, and judicial rights protection.' },
      { question: 'What does a Writ of Habeas Corpus accomplish?', answer: 'Orders authorities to produce a detained person in court to prove lawful grounds for detention.', explanation: 'Prevents secret indefinite imprisonment.' },
      { question: 'Give two conditions under which a citizen’s freedom of movement may be curtailed lawfully.', answer: 'During a declared state of emergency curfew or while serving a lawful prison sentence.', explanation: 'Public order and lawful court sentences permit narrow restrictions.' },
      { question: 'Explain Parliamentary Immunity.', answer: 'Protection shielding lawmakers from libel or arrest over words spoken during official legislative debate.', explanation: 'Ensures fearless parliamentary scrutiny.' },
      { question: 'Which Nigerian body serves as the national Ombudsman investigating administrative injustice?', answer: 'Public Complaints Commission (PCC) and National Human Rights Commission (NHRC).', explanation: 'Both defend citizens outside costly litigation.' },
      { question: 'Why does high legal cost threaten the Rule of Law?', answer: 'Poor citizens cannot hire counsel to contest unlawful arrests or rights abuses unless Legal Aid steps in.', explanation: 'Unequal wealth creates unequal access to justice.' },
    ],
  },
  {
    id: 'sss-government-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'First Term',
    order: 6,
    title: 'Citizenship, Duties & Franchise',
    summary:
      'Acquiring Nigerian citizenship (Birth, Registration, Naturalization), losing citizenship, civic obligations vs duties, and Universal Adult Suffrage vs restricted franchise.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Who qualifies as a legal Nigerian citizen, when can a foreigner earn a Nigerian passport, and who holds the legal right to step into a voting booth? Chapter III of the 1999 Constitution defines Citizenship clearly, pairing constitutional protection with civic duties and Universal Adult Suffrage (age 18+).',
    definitions: [
      { term: 'Citizen', meaning: 'A full legal member of a state entitled to constitutional protections, passports, and political participation in return for allegiance.' },
      { term: 'Citizenship by Birth (Jus Sanguinis / Jus Soli)', meaning: 'In Nigeria, born in Nigeria before Oct 1, 1960 or anytime IF EITHER parent or grandparent is/was a Nigerian belonging to an indigenous community.' },
      { term: 'Naturalization', meaning: 'Legal grant of citizenship to an adult foreigner meeting statutory residency (15 years in Nigeria), good character, language/community acceptance, and oath of allegiance.' },
      { term: 'Franchise (Suffrage)', meaning: 'Constitutional right of qualified citizens to vote in public elections.' },
      { term: 'Disenfranchisement', meaning: 'Depriving specific persons (minors under 18, certified insane persons, prisoners in some jurisdictions) of the right to vote.' },
    ],
    formulas: [
      { label: 'Three Paths to Nigerian Citizenship', expression: 'Birth (Ch. III Sec. 25) | Registration (Sec. 26) | Naturalization (Sec. 27)', notes: 'Only Birth citizens enjoy absolute protection from deprivation!' },
      { label: 'Dual Citizenship Rule', expression: 'Birth Citizen: Allowed  |  Registered/Naturalized: Must generally renounce prior nationality', notes: 'Wait: Birth citizens cannot be stripped of Nigerian citizenship for holding dual passports.' },
    ],
    sections: [
      {
        heading: 'Acquisition, Dual Status & Loss of Citizenship',
        paragraphs: [
          'Nigeria’s 1999 Constitution recognizes three routes: (1) Birth—requiring parent or grandparent lineage from an indigenous Nigerian community (mere birth on Nigerian soil to two foreign tourists does NOT confer automatic Nigerian citizenship!); (2) Registration—available to foreign women married to Nigerian men and persons of full age born abroad with a Nigerian grandparent; (3) Naturalization—for foreigners living continuously in Nigeria for 15 years (or 12 of previous 15 years), fluent in a local community’s culture, and swearing allegiance.',
          'Citizenship by Birth can NEVER be forcibly revoked by government. However, naturalized citizens may lose citizenship if convicted of treason/sedition within 7 years, assisting an enemy during war, or obtaining certificates by fraud.',
        ],
      },
      {
        heading: 'Civic Obligations and Types of Franchise',
        paragraphs: [
          'Legal duties (compulsory under law) include obeying laws, paying honest taxes, respecting courts, and defending Nigeria against invasion. Civic moral obligations include voting, guarding public infrastructure, reporting crime, and respecting national symbols.',
          'Limited Franchise once restricted voting to property owners, males, or literate taxpayers. Today Nigeria and modern democracies practise Universal Adult Suffrage—one person, one vote regardless of gender, wealth, religion, or ethnicity from age 18 upward.',
        ],
      },
    ],
    typesList: [
      { name: 'Citizenship by Birth vs Registration', description: 'Birth is automatic via Nigerian parent/grandparent; Registration covers foreign spouses of Nigerians.', example: 'Foreign wife of a Nigerian man registers at Interior Ministry.' },
      { name: 'Universal Adult Suffrage', description: 'Every sane adult citizen (18+ in Nigeria) votes equally.', example: 'Used in all Nigerian General Elections.' },
      { name: 'Limited / Restricted Franchise', description: 'Voting tied to property, tax paid, literacy, or gender (historical/elitist).', example: '1922 Clifford Constitution restricted Lagos/Calabar votes by £100 annual income.' },
    ],
    characteristics: [
      'Naturalization in Nigeria normally requires 15 years residence and acceptance by the local community',
      'Citizens by birth cannot be deported or stripped of citizenship involuntarily',
      'Universal Adult Suffrage embodies political equality: one citizen, one vote',
      'Aliens enjoy human rights (life, fair trial) yet cannot vote or hold top state offices',
    ],
    advantages: [
      'Universal suffrage maximizes government legitimacy and peaceful representation for women and youth',
      'Taxation and civic duties fund roads, schools, and defence sustainably',
      'Clear naturalization rules integrate committed immigrants smoothly',
    ],
    disadvantages: [
      'Universal suffrage in low-literacy regions can be exploited via vote-buying and ethnic propaganda',
      'Limited franchise breeds resentment and excludes poor taxpayers unfairly',
      'Statelessness leaves individuals unprotected by any passport or embassy',
    ],
    table: {
      title: 'Routes to Nigerian Citizenship (1999 Constitution)',
      headers: ['Route', 'Who Qualifies?', 'Can Government Revoke?'],
      rows: [
        ['Birth (Sec. 25)', 'Born to Nigerian parent/grandparent of indigenous community', 'NO (Inalienable)'],
        ['Registration (Sec. 26)', 'Foreign woman married to Nigerian citizen / foreign-born grandchild', 'Yes (if treason/fraud)'],
        ['Naturalization (Sec. 27)', 'Foreigner resident ≥15 yrs, good character, community tie, oath', 'Yes (treason/disloyalty)'],
      ],
    },
    diagram: {
      title: 'Citizen Rights vs Reciprocal Duties Scale',
      ascii: `  Rights (Life, Vote, Passport, Protection)
  ◄═══════════════════▲═══════════════════►
         Balanced by Duties (Taxes, Obey Law, Vote, Defend State)`,
      description: 'Durable citizenship balances constitutional entitlements with lawful obligations.',
    },
    workedExamples: [
      {
        problem: 'State four statutory conditions a foreigner must satisfy to naturalize as a Nigerian citizen.',
        steps: [
          'Be of full age and capacity with good character.',
          'Show clear intention to remain domiciled in Nigeria.',
          'Reside continuously in Nigeria for 15 years (or 12 years within prior 15 years with prior 12 months continuous) and be acceptable to the local community as verified by the State Governor.',
          'Make useful contribution to Nigeria’s progress and swear the Oath of Allegiance.',
        ],
        answer: 'Full age & good character, 15-year residency, local community assimilation, useful contribution, and Oath of Allegiance.',
      },
      {
        problem: 'Distinguish between Universal Adult Suffrage and Property/Income Franchise.',
        steps: [
          'Universal Adult Suffrage grants voting rights to ALL sane adult citizens aged 18+ regardless of gender or wealth.',
          'Property/Income Franchise limits voting strictly to wealthy citizens paying specified minimum taxes or owning property (e.g., Nigeria’s 1922 £100-income rule).',
        ],
        answer: 'Universal grants all adults 18+ equal votes; restricted limits voting by wealth/property.',
      },
    ],
    keyPoints: [
      'Nigeria’s citizenship routes: Birth, Registration, and Naturalization',
      'Citizenship by Birth requires Nigerian parent/grandparent lineage and cannot be revoked',
      'Naturalization requires 15 years residence and local community acceptance',
      'Universal Adult Suffrage sets Nigeria’s voting age at 18 without gender/wealth barriers',
      'Citizen ≠ Alien: aliens obey local laws but lack voting rights and top political offices',
    ],
    topicSummary:
      'Citizenship defines legal state membership (birth, registration, naturalization), pairing constitutional protection with civic duties and Universal Adult Suffrage.',
    practiceQuestions: [
      { question: 'Name the three constitutional modes of acquiring Nigerian citizenship.', answer: 'Birth, Registration, and Naturalization.', explanation: 'Sections 25, 26, and 27 of the 1999 Constitution.' },
      { question: 'At what age does a Nigerian citizen qualify to register and vote?', answer: '18 years.', explanation: 'Universal Adult Suffrage age benchmark in Nigeria.' },
      { question: 'Can the Nigerian government revoke the citizenship of a Nigerian by birth?', answer: 'No.', explanation: 'Only registered or naturalized citizens can lose citizenship for treason or fraud.' },
      { question: 'Give two grounds for disenfranchising an adult in Nigeria.', answer: 'Certified insanity (unsound mind) or failure to register on the official voters’ roll (plus age under 18).', explanation: 'Constitutional voting disqualifications.' },
      { question: 'What is "Jus Soli"?', answer: 'Acquisition of citizenship simply by being born inside a country’s territory (e.g., USA).', explanation: 'Contrasts with Nigeria’s lineage-based Jus Sanguinis.' },
      { question: 'State three legal duties of a responsible citizen.', answer: 'Paying taxes promptly, obeying laws, and assisting law enforcement / defending the nation.', explanation: 'Compulsory legal obligations backing state capacity.' },
    ],
  },
  {
    id: 'sss-government-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'First Term',
    order: 7,
    title: 'Political Parties & Party Systems',
    summary:
      'Functions of political parties, party manifestos and structures, One-Party, Two-Party, and Multi-Party systems, and Zero-Party elections.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Without organized political parties, millions of voters would face thousands of disorganized independent candidates with no coherent national budget plan or legislative majority. Political parties recruit leaders, aggregate diverse interests into manifestos, and give voters a clear way to reward good governance or vote out failure.',
    definitions: [
      { term: 'Political Party', meaning: 'An organized association of citizens sharing similar political ideology whose primary aim is winning elections to control government power.' },
      { term: 'Party Manifesto', meaning: 'Published official policy blueprint outlining what a party promises to do in education, economy, health, and security if elected.' },
      { term: 'Two-Party System', meaning: 'Political arena dominated by two major parties alternating in power, though minor parties may legally exist (e.g., USA, UK, Nigeria’s SDP/NRC in 1993).' },
      { term: 'Multi-Party System', meaning: 'Three or more distinct registered parties competing freely in elections (e.g., Nigeria’s current Fourth Republic).' },
      { term: 'One-Party System', meaning: 'De jure (legal ban on opposition) or de facto monopoly where a single party holds power permanently.' },
    ],
    formulas: [
      { label: 'Core Party Goal', expression: 'Political Party = Ideology + Organization + Contest Elections to Govern', notes: 'Unlike Pressure Groups, Parties seek to CAPTURE executive office directly!' },
      { label: 'Zero-Party Option', expression: 'No party labels: Candidates run strictly on personal merit', notes: 'Sometimes used in local councils, though coordination in large parliaments suffers.' },
    ],
    sections: [
      {
        heading: 'Functions and Types of Political Parties',
        paragraphs: [
          'Parties perform five vital roles: (1) Recruiting and nominating candidates via primaries; (2) Drafting manifestos that educate voters on national choices; (3) Integrating diverse ethnic/regional voters into national coalitions; (4) Offering organized Shadow Cabinets/opposition checks on ruling governments; and (5) Forming the bridge between citizens and elected ministries.',
          'Parties classify into Mass Parties (wide grassroots membership regardless of class, e.g., NCNC), Elite/Cadre Parties (selective leadership by notables/intellectuals), Ideological Parties (communist/socialist doctrine), and Broker Parties (bridging middle-ground factions to win broad national majorities).',
        ],
      },
      {
        heading: 'Comparing One-Party, Two-Party & Multi-Party Systems',
        paragraphs: [
          'A Two-Party system (USA: Democrats vs Republicans) simplifies voter choice, promotes stable single-party majorities without fragile coalitions, and keeps a strong alternative government ready. Critics note it limits niche ideological voices.',
          'Multi-Party systems (Nigeria Fourth Republic, Germany) mirror diverse ethnic and economic voices accurately and forbid monopoly, though fragmented parliaments often force unstable coalition bargaining. One-party systems claim faster national unity yet routinely slide into dictatorship and corruption due to zero opposition.',
        ],
      },
    ],
    typesList: [
      { name: 'Mass Party', description: 'Open membership nationwide funded by small dues.', example: 'NCNC in First Republic Nigeria.' },
      { name: 'One-Party System', description: 'Single legal or dominant party suppressing rivals.', example: 'Nkrumah’s CPP (1964), CCP in China.' },
      { name: 'Coalition Government', description: 'Alliance of two or more parties needed when no party wins >50% seats in a multi-party legislature.', example: 'NPC–NCNC First Republic federal coalition.' },
    ],
    characteristics: [
      'Political parties openly contest elections to win executive and legislative control',
      'Two-party system guarantees a clear, ready Shadow Government in opposition',
      'Multi-party democracy preserves minority voices in plural societies like Nigeria',
      'Party whips maintain voting discipline inside legislatures',
    ],
    advantages: [
      'Two-party systems produce clear majorities and high accountability ("blame cannot hide behind coalition partners")',
      'Multi-party systems broaden political choice across ethnic, youth, and ideological groups',
      'Manifestos educate voters on competing economic policies before Election Day',
    ],
    disadvantages: [
      'One-party dominance breeds arrogance, election rigging, and suppression of dissent',
      'Multi-party fragmentation spawns unstable coalitions and confusing ballot papers',
      'Ethnic-based parties deepen tribal suspicion rather than national unity',
    ],
    table: {
      title: 'Comparison of Party Systems',
      headers: ['System', 'Typical Strength', 'Major Risk', 'Example'],
      rows: [
        ['One-Party', 'Quick policy decisions, zero party clash', 'Dictatorship & zero opposition check', 'China, Nkrumah’s Ghana'],
        ['Two-Party', 'Stable majorities, clear accountability', 'Squeezes third-party minority views', 'USA, Nigeria 1993 (SDP/NRC)'],
        ['Multi-Party', 'Rich diversity & broad representation', 'Hung parliaments & fragile coalitions', 'Nigeria 1999–present, Germany'],
      ],
    },
    diagram: {
      title: 'Interest Aggregation Through Political Parties',
      ascii: `  Farmers' Needs ─┐
  Teachers' Pay  ─┼──► Political Party Manifesto ──► Election Mandate ──► National Laws
  Youth Jobs     ─┘`,
      description: 'Parties filter scattered citizen demands into ranked national legislative programs.',
    },
    workedExamples: [
      {
        problem: 'Differentiate between a Mass Party and an Elite (Cadre) Party.',
        steps: [
          'Mass Party: Actively recruits millions of ordinary workers, farmers, and youths nationwide, relying on low dues and rallies (e.g., NCNC, APC/PDP mass mobilization).',
          'Elite/Cadre Party: Restricts leadership and membership primarily to wealthy notables, traditional chiefs, or prominent intellectuals (e.g., early Nigerian National Democratic Party NNDP, NPC early structure).',
        ],
        answer: 'Mass parties recruit broad grassroots numbers; Elite parties centre on wealthy/notable leaders.',
      },
      {
        problem: 'Why did Nigeria’s 1999 Constitution require parties to maintain offices in at least two-thirds of States + FCT?',
        steps: [
          'First and Second Republic parties often clustered around single regions/tribes.',
          'Requiring national spread prevents purely sectional/tribal parties and promotes national unity.',
        ],
        answer: 'To prevent tribal/regional parties and compel cross-national integration.',
      },
    ],
    keyPoints: [
      'Political parties aim to WIN elections and control government; pressure groups only influence it',
      'A Manifesto states a party’s official promises and policy goals',
      'Two-party system offers stability and clear opposition; Multi-party reflects plural diversity',
      'Coalition governments form when no single party wins a legislative majority',
      'One-party rule removes peaceful democratic alternation',
    ],
    topicSummary:
      'Political parties recruit leaders, aggregate public demands into manifestos, and structure competition across one-party, two-party, or multi-party systems.',
    practiceQuestions: [
      { question: 'What is the fundamental aim distinguishing a political party from a pressure group?', answer: 'A political party seeks to contest elections and capture control of government.', explanation: 'Pressure groups influence rulers without seeking public office directly.' },
      { question: 'Define a party manifesto.', answer: 'A written public statement of a party’s policies and pledges to voters before an election.', explanation: 'Basis for voter choice and post-election accountability.' },
      { question: 'Name the two government-created parties in Nigeria’s aborted Third Republic (1993).', answer: 'Social Democratic Party (SDP) and National Republican Convention (NRC).', explanation: 'Nigeria’s brief experiment with a statutory two-party system.' },
      { question: 'When does a coalition government arise?', answer: 'When no single party wins an outright majority in a multi-party legislature.', explanation: 'Parties merge seats to form a working majority.' },
      { question: 'State one merit of a two-party system.', answer: 'Produces stable single-party governments and clear responsibility for performance.', explanation: 'Voters know clearly whom to reward or vote out.' },
      { question: 'What is "cross-carpeting" (defection) in legislative politics?', answer: 'An elected lawmaker leaving the political party on whose platform they were elected to join a rival party.', explanation: 'Under Nigeria’s 1999 Constitution, defection without party division risks losing the seat.' },
    ],
  },
  {
    id: 'sss-government-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'First Term',
    order: 8,
    title: 'Pressure Groups & Public Opinion',
    summary:
      'Economic, occupational, promotional, and anomic pressure groups; lobbying, strikes, and boycotts; measuring and shaping Public Opinion.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Citizens do not wait four years between elections to express dissatisfaction over fuel prices, teacher salaries, or polluted rivers. Organized Pressure Groups—such as the Nigeria Labour Congress (NLC), NBA, and NMA—and shifting Public Opinion constantly steer government decisions every week of the year.',
    definitions: [
      { term: 'Pressure (Interest) Group', meaning: 'An organized non-governmental association seeking to influence public policy and laws in members’ favour WITHOUT seeking to form the government.' },
      { term: 'Lobbying', meaning: 'Direct persuasion of lawmakers, ministers, and committee chairs through briefs, petitions, and meetings before bills are voted.' },
      { term: 'Strike & Work-to-Rule', meaning: 'Strike stops work completely until demands are met; Work-to-rule slows output by obeying every minor administrative regulation strictly.' },
      { term: 'Public Opinion', meaning: 'Aggregate shared attitudes and views held by the majority (or politically active public) on a national issue at a given moment.' },
      { term: 'Opinion Poll', meaning: 'Scientific sample survey measuring public opinion proportions accurately before or between elections.' },
    ],
    formulas: [
      { label: 'Parties vs Pressure Groups', expression: 'Political Party: Contest Election to Rule  |  Pressure Group: Influence Rulers', notes: 'Parties appeal to ALL citizens broadly; Pressure Groups champion specific niches/professions.' },
      { label: 'Measuring Public Opinion', expression: 'Tools = Opinion Polls + Elections + Press Editorials + Protests/Referendums', notes: 'No single headline represents true public opinion—scientific polls track majority shares.' },
    ],
    sections: [
      {
        heading: 'Categories & Tactics of Pressure Groups',
        paragraphs: [
          'Pressure groups classify cleanly into: (1) Economic/Occupational Associations defending wages and trade interests (NLC, ASUU, Nigerian Medical Association NMA, Nigerian Bar Association NBA, MAN); (2) Promotional/Cause Groups advocating broad public ideals (SERAP, Red Cross, environmental NGOs); (3) Religious/Social Groups (CAN, NSCIA); and (4) Anomic Groups (spontaneous street protests erupting suddenly without formal headquarters).',
          'To persuade government, peaceful groups use Lobbying legislators, presenting expert position papers, holding press conferences, filing public-interest lawsuits, organizing consumer boycotts, or calling industrial strikes and peaceful demonstrations.',
        ],
      },
      {
        heading: 'Formation, Measurement & Role of Public Opinion',
        paragraphs: [
          'Public opinion is shaped by mass media, social platforms, religious sermons, school curricula, respected elders, and opposition parties. Governments gauge it via scientific sample polls, bye-elections, town-hall consultations, letters/petitions, and peaceful rallies.',
          'Healthy public opinion forces rulers to withdraw unpopular taxes or probe scandals promptly; suppressed or illiterate societies allow officials to ignore citizen pain.',
        ],
      },
    ],
    typesList: [
      { name: 'Occupational / Professional Group', description: 'Protects members’ salaries, ethics, and licensing.', example: 'NMA (Doctors), NBA (Lawyers), NUT (Teachers), ASUU.' },
      { name: 'Promotional / Advocacy Group', description: 'Open to anyone supporting a humanitarian or civic cause.', example: 'Amnesty International, SERAP, Red Cross.' },
      { name: 'Anomic Pressure Group', description: 'Unplanned spontaneous street mob/demonstration lacking permanent structure.', example: 'Sudden spontaneous fuel-hike protests.' },
    ],
    characteristics: [
      'Pressure groups seek influence, NEVER direct capture of Aso Rock or State House',
      'Trade unions rely heavily on strikes and collective bargaining; professional bodies use lobbying and standards',
      'Public opinion is dynamic—shifting rapidly with economic conditions and media coverage',
      'Scientific opinion polling relies on random representative sampling, not loud minorities',
    ],
    advantages: [
      'Gives minority professions, students, and workers daily representation between elections',
      'Supplies lawmakers with specialized technical data from doctors, engineers, and manufacturers',
      'Public opinion acts as an informal referendum preventing unpopular executive decrees',
    ],
    disadvantages: [
      'Prolonged strikes by doctors or lecturers disrupt hospitals and university calendars severely',
      'Wealthy corporate lobbies can drown out poor rural citizens’ needs',
      'Biased media propaganda can manufacture distorted "fake" public opinion',
    ],
    table: {
      title: 'Political Parties vs Pressure Groups',
      headers: ['Dimension', 'Political Party', 'Pressure Group'],
      rows: [
        ['Primary Objective', 'Win elections and run government', 'Influence government policies'],
        ['Membership Scope', 'Broad public across all trades', 'Specific trade, cause, or interest'],
        ['Policy Breadth', 'Comprehensive national manifesto', 'Focused issues (wages, rights, trade)'],
        ['Accountability', 'Accountable to general electorate', 'Accountable mainly to own members'],
      ],
    },
    diagram: {
      title: 'Channels Connecting Citizens to Lawmakers',
      ascii: `  Citizens ──┬──► Political Parties (Elections every 4 years)
             └──► Pressure Groups & Public Opinion (Daily feedback via
                  Lobbying, Media, Polls, Court Suits, Peaceful Strikes)`,
      description: 'Pressure groups and public opinion supply continuous mid-term accountability between elections.',
    },
    workedExamples: [
      {
        problem: 'Explain four peaceful methods Nigerian pressure groups use to influence government policy.',
        steps: [
          'Lobbying: Meeting National Assembly committee chairs and submitting written memoranda on bills.',
          'Media Campaigns & Press Releases: Explaining policy harm on radio, TV, and social platforms to rally public opinion.',
          'Public-Interest Litigation: Filing constitutional suits in High Courts to halt unlawful charges.',
          'Collective Bargaining / Peaceful Strike / Boycott: Withholding labour or customer purchases lawfully.',
        ],
        answer: 'Lobbying, media/public campaigns, litigation, collective bargaining, boycotts, and strikes.',
      },
      {
        problem: 'State three reliable ways a government measures genuine public opinion.',
        steps: [
          'Scientific Opinion Polls conducted with representative random samples across regions.',
          'General Elections, Bye-Elections, and Constitutional Referendums.',
          'Monitoring independent media editorials, radio call-ins, and legislative constituency feedback.',
        ],
        answer: 'Scientific opinion polls, election/referendum results, and independent media/constituency feedback.',
      },
    ],
    keyPoints: [
      'Pressure groups seek to influence policy without contesting elections to rule',
      'Major types: Economic/Occupational (NLC, NBA), Promotional (NGOs), Religious, and Anomic',
      'Lobbying targets lawmakers directly before bills pass',
      'Strikes halt work; work-to-rule slows pace by hyper-strict rule compliance',
      'Public opinion is measured accurately via polls, elections, referendums, and free media',
    ],
    topicSummary:
      'Pressure groups and public opinion supply continuous citizen feedback through lobbying, advocacy, polls, and strikes without seeking executive office directly.',
    practiceQuestions: [
      { question: 'Give two Nigerian examples of professional/occupational pressure groups.', answer: 'Nigerian Bar Association (NBA) and Nigerian Medical Association (NMA) (also NUT, NLC, ASUU).', explanation: 'Defend professional interests and influence sector policies.' },
      { question: 'What is "lobbying"?', answer: 'Direct persuasion of legislators or officials by interest groups to pass or amend favourable policies.', explanation: 'Takes place before committee votes.' },
      { question: 'Differentiate a "strike" from "work-to-rule".', answer: 'A strike stops work completely; work-to-rule slows output strictly by following every minute rule to the letter.', explanation: 'Work-to-rule pressures management without full walkout.' },
      { question: 'Define an "anomic" pressure group.', answer: 'A spontaneous, unorganized protest or riot erupting suddenly without permanent leadership.', explanation: 'Contrast with institutional groups like NLC.' },
      { question: 'List three instruments for measuring public opinion.', answer: 'Opinion polls, elections/referendums, and mass media/petitions.', explanation: 'Reflect collective citizen sentiment.' },
      { question: 'State one danger of unchecked pressure-group strikes.', answer: 'Severe disruption of essential services such as hospitals, schools, and power supply.', explanation: 'Public welfare can suffer during prolonged deadlocks.' },
    ],
  },
];
