import type { ExtraSubjectTopic } from '../../types';

export const CIVIC_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-civic-2',
    levelId: 'sss',
    subjectId: 'ng-civic',
    term: 'Second Term',
    order: 9,
    title: 'Citizenship, Rights, Duties and Obligations',
    summary:
      'Acquisition of Nigerian citizenship (Birth, Registration, Naturalization), Dual Citizenship rules, Chapter IV Fundamental Human Rights, Civic Duties, and Rule of Law.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Walking freely from Lagos to Kano, owning titled land, carrying a green Nigerian passport, and voting for President all flow from one precious legal bond—Citizenship! Under Chapter III and Chapter IV of the 1999 Constitution of the Federal Republic of Nigeria, citizenship shields you with enforceable human rights while binding you symmetrically to obey laws, pay honest taxes, and defend the Republic.',
    definitions: [
      { term: 'Citizen vs Alien', meaning: 'A Citizen holds full constitutional membership, political voting rights, and diplomatic protection; an Alien is a resident foreign national lacking full political franchise.' },
      { term: 'Citizenship by Birth', meaning: 'Automatic Nigerian citizenship for anyone born in Nigeria (with at least one Nigerian parent/grandparent from an indigenous community) or born abroad to Nigerian citizen parents.' },
      { term: 'Registration vs Naturalization', meaning: 'Registration grants citizenship upon qualifying application (e.g., foreign spouse of a Nigerian); Naturalization requires 15+ years lawful residence, character proof, language, and Oath of Allegiance.' },
      { term: 'Fundamental Human Rights', meaning: 'Inalienable legal freedoms enshrined in Chapter IV (Sections 33–44) enforceable in High Courts against unlawful abuse.' },
      { term: 'Rule of Law (A.V. Dicey)', meaning: 'Threefold constitutional doctrine: Supremacy of regular law, Equality of all citizens before the law, and Constitutional guarantee of personal rights.' },
    ],
    formulas: [
      { label: 'Symmetry of Citizenship', expression: 'Constitutional Rights (Entitlements)  <===>  Civic Duties & Obligations (Responsibilities)', notes: 'Dual Citizenship is permitted under the 1999 Constitution ONLY for Citizens by BIRTH (Wait: Naturalized citizens generally must renounce prior nationalities!).' },
      { label: 'Naturalization Checklist (Section 27)', expression: 'Full Age + Good Character + 15 Years Residence + Nigerian Language + Local Assimilation + Oath of Allegiance', notes: '15-year continuous residency rule (or aggregate 15 out of 20 years)!' },
    ],
    sections: [
      {
        heading: 'Acquiring, Losing, and Denying Nigerian Citizenship',
        paragraphs: [
          'Under the 1999 Constitution, Birth confers unshakeable permanent citizenship—even the President cannot strip Citizenship by Birth! By contrast, Naturalized or Registered citizens can lose citizenship if convicted of treason, aiding an enemy nation in war, or gaining citizenship through forged documents.',
          'Wait on Dual Citizenship: if a Nigerian born to Igbo or Hausa parents is also born in London or Houston, Section 28 allows holding BOTH Nigerian and UK/US passports cleanly—whereas an adult foreigner naturalizing as Nigerian must renounce foreign citizenship within 12 months!',
        ],
      },
      {
        heading: 'Balancing Human Rights with Civic Duties and Rule of Law',
        paragraphs: [
          'No right is absolute without limits: Freedom of Expression never permits libel, hate speech, or fraud; Right to Liberty pauses lawfully upon criminal conviction or emergency quarantine; Right to Life yields in self-defence or lawful court execution.',
          'A.V. Dicey’s Rule of Law ensures governors, generals, and market vendors stand before the SAME impartial courts—requiring an independent Judiciary, free Press, and citizens dutifully voting, paying taxes, and obeying traffic laws.',
        ],
      },
    ],
    typesList: [
      { name: 'Citizenship by Birth (Sec. 25)', description: 'Inherited automatically via indigenous Nigerian parent/grandparent lineage.', example: 'Cannot be revoked by government!' },
      { name: 'Citizenship by Registration (Sec. 26)', description: 'Spouses married to Nigerians or diaspora descendants abroad.', example: 'Requires Presidential approval & Oath of Allegiance.' },
      { name: 'Citizenship by Naturalization (Sec. 27)', description: '15+ years lawful stay, local Governor acceptance, and local language proficiency.', example: 'Can lose status upon treason conviction.' },
    ],
    characteristics: [
      'Naturalization requires 15 years lawful residence in Nigeria plus local community acceptance.',
      'Voting age in Nigeria is 18 years and above.',
      'Right to Fair Hearing guarantees legal representation and presumption of innocence until proven guilty.',
      'Rule of Law forbids arbitrary indefinite detention without judicial charge.',
    ],
    advantages: [
      'Protects minority tribes and ordinary workers equally against oppressive officials.',
      'Secures diplomatic Nigerian embassy rescue whenever citizens face emergencies abroad.',
      'Clarifies exact voter, land-ownership, and tax obligations peacefully.',
    ],
    disadvantages: [
      'Citizenship rights fail practically when impoverished detainees cannot afford legal counsel (solved partly by Legal Aid Council).',
      'Disobeying tax and traffic duties cripples public hospitals and roads.',
      'States of emergency or military coups temporarily suspend Chapter IV freedoms.',
    ],
    table: {
      title: 'Three Routes to Nigerian Citizenship Compared',
      headers: ['Mode', 'Who Qualifies', 'Residency Needed', 'Can Hold Dual Citizenship?'],
      rows: [
        ['By Birth (Sec. 25)', 'Born to Nigerian parent/grandparent (in Nigeria or abroad)', 'None', 'YES (Protected)'],
        ['By Registration (Sec. 26)', 'Foreign woman married to Nigerian man / adult grandchild abroad', 'Must demonstrate loyalty/ties', 'Limited (must renounce acquired foreign)'],
        ['By Naturalization (Sec. 27)', 'Foreigners of good character integrated into local Nigerian life', '15 years lawful residence', 'NO (Must renounce prior foreign nationality)'],
      ],
    },
    diagram: {
      title: 'A.V. Dicey’s Three Pillars of the Rule of Law',
      ascii: '            [THE RULE OF LAW]\n       /            |             \\\n[Supremacy of]  [Equality]   [Protected]\n[ Regular Law]  [Before Law]  [Rights]',
      description: 'No official may punish arbitrarily outside clear court statutes, and every rank obeys identical courts.',
    },
    workedExamples: [
      {
        problem: 'Chinedu was born in London to Nigerian parents from Anambra State, holding both UK and Nigerian passports. Later he runs for public office. Is Chinedu allowed to hold Dual Citizenship under Nigeria’s 1999 Constitution?',
        steps: [
          'Check Mode of Citizenship: Chinedu is a Nigerian Citizen BY BIRTH under Section 25 (Nigerian parents).',
          'Check Section 28 Rule: Dual citizenship forfeiture applies strictly to Registered/Naturalized citizens—NOT Citizens by Birth!',
          'Therefore, Chinedu lawfully retains BOTH passports peacefully.',
        ],
        answer: 'Yes—Section 28 explicitly allows Nigerian Citizens by Birth to hold dual citizenship',
      },
      {
        problem: 'State three practical limitations to Freedom of Movement and Freedom of Speech even in a democratic Nigeria.',
        steps: [
          '1. Public Health & Emergency Curfews: Quarantine orders or dusk-to-dawn security curfews lawfully pause movement temporarily.',
          '2. Criminal Imprisonment & Contempt: Convicted offenders or subpoenaed witnesses face lawful court restrictions.',
          '3. Defamation / Hate Speech Laws: Free speech never allows spreading false malicious libel or inciting riots.',
        ],
        answer: 'Emergency curfews/quarantine, lawful court sentences, and defamation/incitement laws',
      },
    ],
    keyPoints: [
      'Three paths to Nigerian citizenship: Birth, Registration, Naturalization (15+ years stay).',
      'Only Citizenship by Birth enjoys full constitutional dual citizenship protection.',
      'Dicey’s Rule of Law: Supremacy of Law, Equality Before Law, Fundamental Rights.',
      'Chapter IV guarantees life, fair hearing, speech, religion, movement, and non-discrimination.',
      'Every right pairs with matching civic duties: taxes, voting at 18+, obeying law.',
    ],
    topicSummary:
      'Citizenship links individuals to constitutional rights and civic duties equally under the Rule of Law across Birth, Registration, and Naturalization.',
    practiceQuestions: [
      { question: 'Name the three constitutional modes of acquiring Nigerian citizenship.', answer: 'By Birth, by Registration, and by Naturalization', explanation: 'Detailed in Sections 25–27 of the 1999 Constitution.' },
      { question: 'How many years must a foreigner reside lawfully in Nigeria before qualifying to Naturalize?', answer: 'At least 15 years', explanation: 'Plus good character, Nigerian language, and Oath of Allegiance.' },
      { question: 'Can the Nigerian Government revoke the citizenship of someone born a Citizen by Birth?', answer: 'No—Citizenship by Birth cannot be forfeited involuntarily', explanation: 'Only Registered or Naturalized status can be withdrawn for treason or fraud.' },
      { question: 'State A.V. Dicey’s three principles of the Rule of Law.', answer: 'Supremacy of the law, Equality before the law, and Guarantee of personal human rights', explanation: 'Ensures officials obey the same rules as ordinary citizens.' },
      { question: 'At what minimum age can a Nigerian citizen register and vote in INEC elections?', answer: '18 years old', explanation: 'Universal adult suffrage in Nigeria begins at age 18.' },
      { question: 'Give two exceptions where police or courts can lawfully restrict Freedom of Movement.', answer: 'Serving a lawful prison sentence or during declared emergency curfews / quarantine', explanation: 'Rights balance against public safety and criminal justice.' },
    ],
  },
  {
    id: 'ng-civic-t2-s1',
    levelId: 'sss',
    subjectId: 'ng-civic',
    term: 'Second Term',
    order: 10,
    title: 'The 1999 Nigerian Constitution Overview',
    summary:
      'Supremacy of the 1999 Constitution, Nigerian constitutional milestones (1922 Clifford to 1999), Federal Presidential structure, Fundamental Objectives (Ch. II), and Amendment hurdles.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every football match needs a clear rulebook so players and referees agree when a tackle is a foul! A nation’s rulebook is its Constitution. Nigeria’s 1999 Constitution (with Fourth and Fifth Alterations) stands above every President, Governor, Act of Parliament, and Traditional Custom—defining how powers split, how rights hold, and how citizens live peacefully together in one Federal Republic.',
    definitions: [
      { term: 'Constitution', meaning: 'Supreme fundamental body of laws, rules, and principles determining how a country is governed and protecting citizen rights.' },
      { term: 'Constitutional Supremacy (Section 1)', meaning: 'Principle declaring the Constitution binding on ALL authorities and persons across Nigeria; any conflicting law is NULL AND VOID to the extent of inconsistency.' },
      { term: 'Written & Rigid Constitution', meaning: 'A single formal document (1999 Constitution) whose core clauses require special difficult supermajority voting (2/3 National Assembly + 2/3 State Houses) to amend.' },
      { term: 'Chapter II (Fundamental Objectives)', meaning: 'Non-justiciable guiding ideals obligating governments to provide education, clean hospitals, fair economy, and security—though generally unenforceable directly in court unless domesticated.' },
      { term: 'Elective Principle (1922 Clifford)', meaning: 'Historic colonial breakthrough introducing Nigeria’s earliest elected African legislative seats (3 in Lagos, 1 in Calabar).' },
    ],
    formulas: [
      { label: 'Normal Constitutional Amendment Formula (Section 9)', expression: '2/3 Majority in BOTH Senate & House of Reps   +   Approval by at least 24 out of 36 State Houses of Assembly', notes: 'Wait: Changing Chapter IV Rights or Creating New States demands an even tougher 4/5 National Assembly + Referendum!' },
      { label: 'Key Pre-1999 Constitutional Timeline', expression: '1922 Clifford (Elective) -> 1946 Richards (Regionalism) -> 1954 Lyttelton (True Federalism) -> 1960 Indep. -> 1963 Republic -> 1979 Presidential -> 1999', notes: '1979 switched Nigeria from British Parliamentary PM to US-style Executive President!' },
    ],
    sections: [
      {
        heading: 'Unique Features of the 1999 Nigerian Constitution',
        paragraphs: [
          'The 1999 Constitution (Promulgated under Decree 24 taking effect 29 May 1999) establishes a Federal Presidential Republic comprising 36 States, the Federal Capital Territory (Abuja), and 774 Local Government Areas! Its core hallmarks include: Written & Rigid structure, Constitutional Supremacy (Sec. 1), Separation of Powers among Legislature/Executive/Judiciary, Bicameral National Assembly (109 Senators + 360 Reps), Chapter IV Human Rights, and Independent Judiciary with Supreme Court apex!',
        ],
      },
      {
        heading: 'Why Constitutional Rigidity Matters and Recent Reforms',
        paragraphs: [
          'Making amendments require BOTH two-thirds of federal lawmakers AND two-thirds (24+) of State Assemblies stops any impulsive President or temporary simple majority from cancelling human rights or extending term limits overnight!',
          'Even so, steady democratic Fourth/Fifth Alterations empowered younger Nigerians ("Not Too Young To Run" 2018 lowering Presidency age from 40 to 35 and Reps/Assembly from 30 to 25!), granted State Assembly/Judiciary financial autonomy, and permitted states to generate/distribute independent electricity!',
        ],
      },
    ],
    typesList: [
      { name: 'Written vs Unwritten Constitution', description: 'Codified in one document (Nigeria, USA) vs scattered customs/statutes (United Kingdom).', example: '1999 Constitution sits cleanly in 8 Chapters & 7 Schedules.' },
      { name: 'Rigid vs Flexible Constitution', description: 'Requires supermajority + state ratification (Nigeria) vs simple parliamentary vote (UK).', example: 'Protects minority states against hasty central changes.' },
      { name: 'Federal vs Unitary Constitution', description: 'Splits sovereignty constitutionally between Centre and States (Nigeria) vs central-only delegation (Ghana/France).', example: 'Exclusive, Concurrent, and Residual legislative lists.' },
    ],
    characteristics: [
      'Section 1(1) & 1(3) declare Constitutional Supremacy over every decree, bye-law, or custom.',
      'Section 1(2) outlaws seizing Nigeria’s governance by military coup or unconstitutional force.',
      'Recognizes 36 States + Abuja FCT + 774 listed LGAs in First Schedule.',
      'Forbids adoption of any single State Religion (Sec. 10 — Secular Federal Republic).',
    ],
    advantages: [
      'Clarity of written chapters lets judges and citizens verify government limits easily.',
      'Rigidity prevents dictatorship and protects minority states inside the Federation.',
      'Recent alterations modernized youth age eligibility and state power grids.',
    ],
    disadvantages: [
      'Slow costly 2/3 federal + 24-state amendment hurdle delays urgent structural reforms.',
      'Chapter II socio-economic rights (free jobs/education) remain largely non-justiciable directives.',
      'Drafted originally under military transition (1999) rather than a full citizen referendum.',
    ],
    table: {
      title: 'Milestone Nigerian Constitutions Compared',
      headers: ['Constitution Year', 'Signature Landmark Feature'],
      rows: [
        ['1922 Clifford', 'Introduced Elective Principle (Lagos 3 seats, Calabar 1); sparked NNDP party'],
        ['1954 Lyttelton', 'Established true Federal System with Exclusive/Concurrent lists & Regional Premiers'],
        ['1960 Independence & 1963 Republican', 'Ended British rule (1960) and replaced Queen with ceremonial President Azikiwe (1963)'],
        ['1979 & 1999 Constitutions', 'Adopted Executive Presidential system, 2-term 4-year limits, and Chapter IV Rights'],
      ],
    },
    diagram: {
      title: 'Hierarchy of Laws Under Section 1 Constitutional Supremacy',
      ascii: '   [1999 CONSTITUTION]  (Supreme Law — Section 1)\n           |\n   [Acts of National Assembly]  (Federal Laws)\n           |\n   [State House of Assembly Laws] -> [Local Govt Bye-Laws]',
      description: 'Every lower federal act, state statute, or local bye-law conflicting with the Constitution is immediately void.',
    },
    workedExamples: [
      {
        problem: 'Suppose a State House of Assembly passes a simple-majority law banning citizens from peaceful worship on Sundays. Explain using Section 1 and Section 38 how a court rules on that law.',
        steps: [
          '1. Check Section 38 (Chapter IV): Every Nigerian enjoys Fundamental Freedom of Thought, Conscience, and Religion.',
          '2. Apply Section 1(3) (Constitutional Supremacy): Any law inconsistent with the 1999 Constitution is NULL AND VOID to the extent of its inconsistency.',
          '3. Therefore, a High Court strikes down the State law completely as unconstitutional!',
        ],
        answer: 'Struck down as null and void under Section 1(3) Supremacy & Section 38 Religious Freedom',
      },
      {
        problem: 'Why did Nigeria switch from the 1963 Parliamentary system to the 1979/1999 Executive Presidential system?',
        steps: [
          '1. Parliamentary split between Ceremonial President (Azikiwe) and Executive Prime Minister (Balewa) triggered fatal 1964–66 leadership friction.',
          '2. Executive Presidency elects ONE national leader directly across 2/3 of States—promoting broad national unity while ensuring fixed 4-year stability and clear Separation of Powers!',
        ],
        answer: 'Eliminates split executive clashes and demands nationwide 2/3-state voter support for unity',
      },
    ],
    keyPoints: [
      'Section 1 makes the 1999 Constitution supreme over every authority, custom, and law.',
      'It is Written, Rigid, Federal, Secular (Sec. 10), and Presidential.',
      'Standard amendment requires 2/3 of Senate, 2/3 of House of Reps, AND 24 of 36 State Assemblies.',
      '1922 Clifford introduced elections; 1954 Lyttelton created federalism; 1979 launched Presidentialism.',
      '"Not Too Young To Run" (2018) cut Presidential eligibility age from 40 to 35.',
    ],
    topicSummary:
      'Nigeria’s 1999 Constitution serves as the rigid, written supreme law separating national powers, anchoring federalism, and safeguarding Chapter IV freedoms.',
    practiceQuestions: [
      { question: 'What happens under Section 1(3) if an Act of the National Assembly contradicts a clause of the 1999 Constitution?', answer: 'That contradicting Act is declared null and void to the extent of inconsistency', explanation: 'Constitutional Supremacy overrides ordinary statutes.' },
      { question: 'State the two legislative votes required to amend an ordinary section of Nigeria’s 1999 Constitution.', answer: '2/3 majority of BOTH Senate and House of Representatives PLUS approval by 2/3 (24) of State Houses of Assembly', explanation: 'Protects states from unilateral federal alterations.' },
      { question: 'Which colonial constitution introduced true Federalism into Nigeria in 1954?', answer: '1954 Lyttelton Constitution', explanation: 'Defined Exclusive and Concurrent legislative lists cleanly.' },
      { question: 'How many Senators and House of Representatives members sit in Nigeria’s National Assembly?', answer: '109 Senators (3 per state + 1 FCT) and 360 House of Representatives members', explanation: 'Senate gives equal state representation; House reflects population.' },
      { question: 'What does Section 10 of the 1999 Constitution establish regarding Religion?', answer: 'Nigeria shall NOT adopt any religion as a State Religion (Secular Federation)', explanation: 'Guarantees religious neutrality.' },
      { question: 'How did the 2018 "Not Too Young To Run" Alteration reform age rules?', answer: 'Lowered President minimum age from 40 to 35, and House/State Assembly from 30 to 25', explanation: 'Expanded youth political participation.' },
    ],
  },
  {
    id: 'ng-civic-t2-s2',
    levelId: 'sss',
    subjectId: 'ng-civic',
    term: 'Second Term',
    order: 11,
    title: 'Three Arms of Government & Separation',
    summary:
      'Functions & structure of Nigeria’s Legislature, Executive, and Judiciary; Montesquieu’s Separation of Powers; and Checks and Balances preventing tyranny.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Imagine if the exact same person who writes football rules on Tuesday also plays as captain on Wednesday AND referees penalties on Thursday—nobody would trust the final score! Baron de Montesquieu formulated Separation of Powers for the exact same reason: splitting Law-Making, Law-Execution, and Law-Judging across three independent branches guarded by mutual Checks and Balances.',
    definitions: [
      { term: 'Legislature (National & State Assemblies)', meaning: 'Law-making arm comprising Nigeria’s bicameral National Assembly (109 Senate + 360 House of Reps) and 36 State Houses of Assembly.' },
      { term: 'Executive Arm', meaning: 'Law-implementing and policy arm led federally by the Executive President, Vice President, Ministers, Armed Forces, Police, and Civil Service.' },
      { term: 'Judiciary Arm', meaning: 'Law-interpreting arm of independent Judges spanning Supreme Court, Court of Appeal, Federal/State High Courts, and Magistrate/Customary courts.' },
      { term: 'Separation of Powers', meaning: 'Constitutional principle keeping personnel and core powers of Legislature, Executive, and Judiciary distinct so no one branch monopolizes rule.' },
      { term: 'Checks and Balances', meaning: 'Cross-overs allowing each arm to restrain abuse by the other two (e.g., Presidential Veto vs 2/3 Legislative Override; Judicial Review).' },
    ],
    formulas: [
      { label: 'How a Federal Bill Becomes Nigerian Law', expression: 'First Reading -> Second Reading -> Committee Stage -> Report/Third Reading -> Identical Second Chamber -> Presidential Assent (30 Days)', notes: 'Wait: If President withholds assent, 2/3 joint override by National Assembly STILL passes the Bill into law!' },
      { label: 'Three Branches Core Verbs', expression: 'LEGISLATURE = Makes Laws;   EXECUTIVE = Implements Laws & Budgets;   JUDICIARY = Interprets Laws & Settles Disputes', notes: 'Wait: Ministers CANNOT simultaneously sit inside Nigeria’s Senate/House (unlike UK Parliament)!' },
    ],
    sections: [
      {
        heading: 'Comparing the Three Arms Under Nigeria’s Presidential System',
        paragraphs: [
          'The Legislature passes Acts, approves national budgets ("Power of the Purse"), vets Presidential Minister/Ambassador nominations (Senate), and conducts oversight probes or Impeachment trials. Notice Nigeria uses Bicameralism federally (Senate + House) to check hasty bills and guard state equality, whereas States use Unicameral Houses of Assembly!',
          'The Executive drafts national policy, commands the military, signs treaties, prepares annual budgets, and enforces laws via ministries and police. The Judiciary settles citizen-vs-citizen and citizen-vs-government disputes without fear or bias.',
        ],
      },
      {
        heading: 'Why Checks and Balances Are Essential Alongside Separation',
        paragraphs: [
          'Strict walls without Checks would freeze government; pure unchecked branches create tyrants! So Nigeria embeds mutual Locks: President appoints Judges ONLY on National Judicial Council (NJC) recommendation + Senate confirmation; Judiciary exercises Judicial Review to void illegal Executive orders or unconstitutional National Assembly Acts; and the National Assembly can impeach a corrupt President via strict constitutional trial!',
        ],
      },
    ],
    typesList: [
      { name: 'Legislature (Law-Maker)', description: 'Senate (Upper House) + House of Representatives (Lower House) headed by Senate President & Speaker.', example: 'Passes annual Appropriation Act (Budget).' },
      { name: 'Executive (Law-Enforcer)', description: 'President + Federal Executive Council (Ministers) + Ministries, Departments & Agencies (MDAs).', example: 'NEPA/power grid policies, diplomacy, defence.' },
      { name: 'Judiciary (Law-Interpreter)', description: 'Supreme Court (CJN), Court of Appeal, High Courts, Sharia/Customary Courts of Appeal.', example: 'Resolves Presidential Election Petitions.' },
    ],
    characteristics: [
      'Ministers in Nigeria’s Presidential system MUST resign parliamentary seats upon appointment (strict personnel separation).',
      'Judges enjoy security of tenure and Consolidated Revenue Fund salaries to shield rulings from Executive intimidation.',
      'Presidential Veto can be overridden cleanly by a 2/3 majority vote of the National Assembly.',
      'Public defenders and Judicial Independence uphold equality before the law.',
    ],
    advantages: [
      'Prevents absolute dictatorship and arbitrary arrests by dividing state power.',
      'Increases technical efficiency as each arm specializes cleanly in drafting, execution, or judging.',
      'Allows courts to rescue citizens unlawfully detained by executive police.',
    ],
    disadvantages: [
      'Budget standoffs between President and National Assembly can delay national projects for months.',
      'Executive control of police or appointment funds can weaken judicial bravery unless protected.',
      'Bicameral legislative review takes longer during rapid emergencies.',
    ],
    table: {
      title: 'Checks and Balances Across Nigeria’s Three Arms',
      headers: ['Branch Acting', 'Check Placed ON Legislature', 'Check Placed ON Executive', 'Check Placed ON Judiciary'],
      rows: [
        ['Legislature', '— (Two chambers check each other)', 'Budget approval, Senate vetting, Oversight & Impeachment', 'Confirms CJN/Justices; sets court jurisdiction laws'],
        ['Executive', '30-day Assent/Veto power on Bills', '—', 'Appoints Judges (on NJC advice); Prerogative of Mercy'],
        ['Judiciary', 'Judicial Review voids unconstitutional Acts', 'Voids ultra vires Executive orders & frees detainees', '— (Self-regulated via NJC & Appeal hierarchy)'],
      ],
    },
    diagram: {
      title: 'Triangular Checks & Balances Architecture',
      ascii: '           [LEGISLATURE (Makes Laws)]\n             /                     \\\n  (Budget/Impeach)             (Judicial Review)\n           v                         v\n[EXECUTIVE (Enforces)] <===(Appoint/Appeal)===> [JUDICIARY (Interprets)]',
      description: 'Every arm holds constitutional counterweights stopping the other two from sliding into tyranny.',
    },
    workedExamples: [
      {
        problem: 'The National Assembly passes a Tax Reform Bill and sends it to the President, who refuses to sign it within 30 days because he disagrees. Can the Bill still become Nigerian law?',
        steps: [
          '1. Presidential Veto: Under Section 58, the President has 30 days to sign (assent) or withhold assent.',
          '2. Legislative Override Check: If both the Senate AND House of Representatives pass the exact same Bill again by a TWO-THIRDS (2/3) majority in each chamber, it becomes binding Law IMMEDIATELY without the President’s signature!',
        ],
        answer: 'Yes—via a 2/3 majority veto override in both Senate and House of Representatives',
      },
      {
        problem: 'Explain three safeguards protecting Judicial Independence in Nigeria.',
        steps: [
          '1. Independent Merit Selection: Nominated by the National Judicial Council (NJC) rather than partisan party whim alone.',
          '2. Security of Tenure & Pay: Judges cannot be fired casually by Governors/Presidents—requiring NJC + 2/3 legislative removal—and salaries charge directly to the Consolidated Revenue Fund.',
          '3. Judicial Immunity: Judges cannot be sued personally for honest rulings delivered inside court.',
        ],
        answer: 'NJC merit screening, secure tenure/protected salaries, and judicial immunity',
      },
    ],
    keyPoints: [
      'Legislature makes laws; Executive enforces laws; Judiciary interprets laws.',
      'Montesquieu championed Separation of Powers to prevent tyranny.',
      'Checks and Balances let branches veto, budget-check, impeach, or judicially strike down abuses.',
      'Nigeria’s National Assembly is Bicameral (109 Senators, 360 Reps); State Assemblies are Unicameral.',
      'Supreme Court of Nigeria (headed by CJN) sits as final apex court.',
    ],
    topicSummary:
      'Separating legislative, executive, and judicial authority across three accountable branches guarded by mutual Checks and Balances keeps democratic power honest and balanced.',
    practiceQuestions: [
      { question: 'Who championed the modern doctrine of Separation of Powers?', answer: 'Baron de Montesquieu (French philosopher, 1748 Spirit of the Laws)', explanation: 'Warned that uniting lawmaker and judge ends liberty.' },
      { question: 'Explain the Legislative check popularly called "Power of the Purse".', answer: 'Executive cannot lawfully spend public Treasury money until Legislature passes the annual Appropriation Act (Budget)', explanation: 'Curtails runaway executive spending.' },
      { question: 'What does "Judicial Review" empower courts to do?', answer: 'Declare any Executive order or Legislative Act contradicting the Constitution null and void', explanation: 'Upholds Section 1 Constitutional Supremacy.' },
      { question: 'Contrast Bicameral vs Unicameral legislatures using Nigeria’s federal and state tiers.', answer: 'Federal National Assembly is Bicameral (Senate + House of Reps); State Houses of Assembly are Unicameral (single chamber)', explanation: 'States do not need separate state senates.' },
      { question: 'How many Senators represent each Nigerian State and the FCT Abuja respectively?', answer: '3 Senators per State and 1 Senator for FCT Abuja (total 109)', explanation: '36 × 3 + 1 = 109.' },
      { question: 'Give one reason why Judges enjoy Security of Tenure and protected salaries.', answer: 'So they can deliver brave fair rulings against powerful politicians without fear of being fired or starved', explanation: 'Protects rule of law.' },
    ],
  },
  {
    id: 'ng-civic-t2-s3',
    levelId: 'sss',
    subjectId: 'ng-civic',
    term: 'Second Term',
    order: 12,
    title: 'Federal, State & Local Government Roles',
    summary:
      'Three tiers of Nigerian Federalism (Federal, 36 States + FCT, 774 LGAs), Legislative Lists (Exclusive, Concurrent, Residual), FAAC allocation, and grassroots Local Councils.',
    readMinutes: 16,
    notes: [],
    introduction:
      'If a primary health clinic roof leaks in Ogbomoso or refuse piles up in Aba market, citizens should NOT wait for an Abuja Minister to fly in—Nigeria uses Three-Tier Federalism specifically so local councils handle street markets and primary schools, State Governors run regional highways and general hospitals, and the Federal Government guards national currency, defence, and foreign embassies!',
    definitions: [
      { term: 'Federalism', meaning: 'Constitutional system splitting governing powers between a central Federal Government and constituent State/Regional governments so neither rules the other completely.' },
      { term: 'Exclusive Legislative List', meaning: '68 critical national powers reserved STRICTLY for the Federal Government alone (Defence, Currency, Foreign Affairs, Passports, Aviation, Customs, Railways).' },
      { term: 'Concurrent Legislative List', meaning: 'Shared areas where BOTH Federal and State assemblies can legislate—Education, Health, Agriculture, Roads, Electricity (Federal law prevails if conflicting!).' },
      { term: 'Residual List', meaning: 'Local powers omitted from both Exclusive and Concurrent lists—reserved primarily for State Governments (Chieftaincy, Local markets, Rural feeder roads).' },
      { term: 'Local Government Area (LGA)', meaning: 'Third grassroots tier closest to ordinary people (Nigeria has 774 LGAs listed in the Constitution), handling markets, sanitation, birth/death registries, and primary education support.' },
    ],
    formulas: [
      { label: 'Conflict Rule on Concurrent List', expression: 'Valid Federal Act  VS  Valid State Law (on Concurrent subject)  ==>  Federal Law PREVAILS ("Doctrine of Covering the Field")', notes: 'Wait: States STILL control Residual subjects exclusively!' },
      { label: 'Three Tiers of Nigerian Federation', expression: '1st Tier: Federal (Abuja) -> 2nd Tier: 36 States (+ FCT) -> 3rd Tier: 774 Local Government Areas', notes: 'All three tiers share monthly oil/tax proceeds via FAAC!' },
    ],
    sections: [
      {
        heading: 'Why Nigeria Adopted Federalism and Legislative Lists',
        paragraphs: [
          'With over 250 ethnic nations, vast land area, and diverse regional priorities, Nigeria chose Federalism to balance National Unity with Local Autonomy! Rather than Abuja dictating every market stall fee in Calabar or Sokoto, the Second Schedule divides responsibilities cleanly across Exclusive (Federal-only), Concurrent (Shared), and Residual (State-only) items.',
        ],
      },
      {
        heading: 'Grassroots Functions and Challenges of Local Governments',
        paragraphs: [
          'Under the Fourth Schedule, Local Government Councils construct and maintain rural feeder roads, clean drains, run motor parks, markets, cemeteries, and primary health centres, register births/marriages/deaths, and help fund primary schools! Yet LGAs often struggle with State interference in Joint Accounts (prompting Nigeria’s 2024 Supreme Court ruling affirming direct LGA financial autonomy!), weak local tax collection, and delayed council elections.',
        ],
      },
    ],
    typesList: [
      { name: 'Federal Tier (Exclusive Focus)', description: 'Defence, Naira currency (CBN), Immigration, Customs, Police, External Affairs, Oil Mining.', example: 'Only Abuja can print Naira or sign international treaties.' },
      { name: 'State Tier (Concurrent + Residual)', description: 'State Universities, General Hospitals, State Roads, Chieftaincy, Housing, Agriculture.', example: 'Lagos BRT / State Traffic Agencies & State Internal Revenue.' },
      { name: 'Local Government Tier (774 LGAs)', description: 'Motor parks, open markets, street naming, refuse sanitation, birth certificates, primary clinics.', example: 'Headed by an elected LGA Chairman and Legislative Councillors.' },
    ],
    characteristics: [
      'Both Federal and State powers flow directly from the Constitution—States are NOT mere local branches of Abuja.',
      'Revenue generated by Oil, VAT, and Customs shares monthly across Federal, State, and LGA accounts via FAAC.',
      'Supreme Court arbitrates disputes cleanly whenever Federal and State governments clash (e.g., VAT or LGA Autonomy suits).',
      'Nigeria’s 774 LGAs stand closest to rural farmers and artisans.',
    ],
    advantages: [
      'Brings clinics, roads, and birth registration close to rural villages.',
      'Protects regional cultural autonomy while keeping one strong external defence and Naira currency.',
      'Reduces administrative overload at the Federal Capital Territory.',
    ],
    disadvantages: [
      'Overlapping Exclusive/Concurrent agencies create duplication and costly bureaucracy.',
      'Oil-revenue dependence leaves many states lazy about generating local agriculture/industry taxes.',
      'Weak local democracy (appointed Caretaker Committees instead of elected Chairmen) hurts grassroots accountability.',
    ],
    table: {
      title: 'Legislative Powers & Tier Responsibilities in Nigeria',
      headers: ['Tier / List', 'Who Legislates?', 'Concrete Examples'],
      rows: [
        ['Exclusive List (Federal Only)', 'National Assembly ONLY', 'Army, CBN Currency, Foreign Affairs, Immigration, Customs, Aviation'],
        ['Concurrent List (Shared)', 'Both National & State Assemblies', 'Universities, Hospitals, Industrial Power, Agricultural Extension'],
        ['Residual List (State Only)', 'State House of Assembly', 'Traditional Chieftaincy titles, Local Market regulation'],
        ['Local Government (Fourth Sch.)', 'LGA Legislative Council Bye-Laws', 'Street naming, abattoirs, motor parks, birth registration, refuse'],
      ],
    },
    diagram: {
      title: 'Nigeria’s Three-Tier Federal Architecture',
      ascii: '     [TIER 1: FEDERAL GOVERNMENT]  (Defence, Currency, Foreign Policy)\n                |\n     [TIER 2: 36 STATES + FCT]     (Hospitals, State Roads, Schools)\n                |\n     [TIER 3: 774 LOCAL GOVTS]     (Markets, Sanitation, Birth Registry)',
      description: 'Powers decentralize downward across three constitutional levels serving national security down to neighbourhood sanitation.',
    },
    workedExamples: [
      {
        problem: 'Sort these 6 public items into Exclusive (Federal), Concurrent (Shared), or Local Government duties: (1) Printing ₦1,000 Notes, (2) Cleaning Market Gutters, (3) Building a State University, (4) Issuing Nigerian Passports, (5) Collecting Radio/TV/Shop Permits, (6) Generating Industrial Electricity.',
        steps: [
          'Exclusive Federal-Only: (1) Printing Naira Currency, (4) Issuing International Passports.',
          'Concurrent Shared (Federal & State): (3) University Education, (6) Electricity Generation/Distribution.',
          'Local Government Fourth Schedule: (2) Cleaning Market Sanitation, (5) Radio/TV/Shop/Kiosk Permits & Street Rates.',
        ],
        answer: 'Federal Exclusive: (1, 4); Concurrent: (3, 6); Local Govt: (2, 5)',
      },
      {
        problem: 'Explain three ways State Interference historically weakened Nigeria’s 774 Local Governments—and how Direct LGA Financial Autonomy fixes them.',
        steps: [
          '1. Joint Account Diversion: State Governors withheld/trimmed LGA FAAC funds inside State-Local Joint Accounts, leaving councils starved.',
          '2. Caretaker Appointments: Dissolving elected Chairmen for appointed cronies broke voter accountability.',
          '3. Direct Autonomy Fix: Paying FAAC directly to democratically elected LGA accounts lets local residents see exact money received and demand clean roads and clinics locally!',
        ],
        answer: 'Ends fund diversion and caretaker imposition by restoring direct funds to elected local councils',
      },
    ],
    keyPoints: [
      'Nigeria operates Three-Tier Federalism: Federal, 36 States (+ FCT), and 774 LGAs.',
      'Exclusive List belongs solely to Federal; Concurrent is shared; Residual belongs to States.',
      'If Federal and State laws clash on Concurrent items, Federal Law prevails.',
      'Local Governments handle markets, motor parks, street sanitation, birth certificates, and feeder roads.',
      'True local democracy requires elected LGA Chairmen and transparent budgets.',
    ],
    topicSummary:
      'Three-tier Nigerian federalism divides Exclusive national powers, Concurrent regional development, and Fourth-Schedule Local Government services cleanly to match vast diversity.',
    practiceQuestions: [
      { question: 'How many States and Local Government Areas (LGAs) are recognized in Nigeria’s 1999 Constitution?', answer: '36 States (plus FCT Abuja) and 774 Local Government Areas', explanation: 'Listed explicitly in the First Schedule.' },
      { question: 'Which Legislative List contains Defence, Immigration, and Currency?', answer: 'The Exclusive Legislative List (Federal Government only)', explanation: 'No single state can print its own currency or keep an independent army.' },
      { question: 'What happens if a State law directly conflicts with a valid Federal Act on a Concurrent topic like Higher Education?', answer: 'The Federal Act prevails (State law is void to the extent of inconsistency)', explanation: 'Constitutional supremacy on Concurrent conflicts.' },
      { question: 'List four practical duties assigned to Local Government Councils in Nigeria.', answer: 'Markets & motor parks, birth/death/marriage registries, local sanitation/refuse, and rural feeder roads', explanation: 'Closest daily civic services to households.' },
      { question: 'State two strong reasons why Federalism suits Nigeria better than a Unitary system.', answer: 'Nigeria’s vast size and 250+ diverse ethnic/cultural groups require local autonomy alongside national unity', explanation: 'Prevents over-centralized domination fears.' },
      { question: 'What does FAAC stand for in Nigerian inter-governmental finance?', answer: 'Federation Account Allocation Committee', explanation: 'Distributes monthly national oil, VAT, and customs revenues across Federal, State, and LGA tiers.' },
    ],
  },
  {
    id: 'ng-civic-t2-s4',
    levelId: 'sss',
    subjectId: 'ng-civic',
    term: 'Second Term',
    order: 13,
    title: 'Protection of Fundamental Human Rights',
    summary:
      'Full Chapter IV Rights (Sections 33–44), Emergency Derogations (Sec. 45), Enforcing Rights via High Courts/Habeas Corpus, NHRC, Legal Aid Council, and Civil Society.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Beautiful rights printed inside a thick Constitution mean ZERO if a poor market trader illegally detained at a station cannot get help! Protecting Fundamental Human Rights requires BOTH knowing every freedom guaranteed in Chapter IV (Sections 33–44) AND knowing the exact courts, writs (Habeas Corpus), and human-rights bodies (NHRC, Legal Aid Council) ready to rescue victims lawfully.',
    definitions: [
      { term: 'Inalienable Human Rights', meaning: 'Universal moral and legal freedoms belonging inherently to every human being by virtue of humanity—not favours granted by politicians.' },
      { term: 'Writ of Habeas Corpus', meaning: 'Urgent court order commanding police or jailers to produce a detained person physically before a judge immediately and prove lawful charges—or release them!' },
      { term: 'National Human Rights Commission (NHRC)', meaning: 'Nigeria’s statutory independent body investigating abuses, visiting detention cells, and securing compensation for rights violations.' },
      { term: 'Legal Aid Council & Public Complaints Commission (Ombudsman)', meaning: 'State agencies providing FREE lawyers to indigent defendants (Legal Aid) and investigating civil-service unfairness (PCC Ombudsman).' },
      { term: 'Emergency Derogation (Section 45)', meaning: 'Strict constitutional conditions under which speech, privacy, or movement may be narrowed temporarily during declared War or State of Emergency—never permitting torture!' },
    ],
    formulas: [
      { label: 'Chapter IV Rights Rapid Map (Sections 33–44)', expression: '33 Life | 34 Dignity (No Torture) | 35 Personal Liberty | 36 Fair Hearing | 37 Privacy | 38 Religion | 39 Expression | 40 Assembly | 41 Movement | 42 Non-Discrimination | 43–44 Property', notes: 'Section 46 grants ANY victim direct access to a State/Federal High Court for enforcement!' },
      { label: 'Court Enforcement Remedy Tools', expression: 'Habeas Corpus (Free Illegal Detainee) + Injunction (Stop Illegal Act) + Damages (Compensate Victim)', notes: 'Pro Bono NGOs (FIDA, SERAP, NBA) also represent indigent citizens freely!' },
    ],
    sections: [
      {
        heading: 'Core Protections Inside Chapter IV (Sections 33–44)',
        paragraphs: [
          'Notice how practical Chapter IV is in everyday life! Section 34 forbids torture, slavery, or inhuman police beating; Section 35 requires bringing arrested suspects before a court promptly (24 hours where a court sits within 40 km, or 48 hours maximum!) AND entitles anyone unlawfully arrested to compensation and public apology! Section 36 guarantees Fair Hearing, presumption of innocence, and silence against self-incrimination.',
          'Section 42 forbids discriminating against ANY citizen based on state of origin, ethnic group, sex, religion, or political opinion—critical for admissions, jobs, and housing nationwide!',
        ],
      },
      {
        heading: 'Agencies & Legal Writs Enforcing Citizen Freedoms',
        paragraphs: [
          'When abuse strikes, citizens do NOT take laws into their own hands with mobs—they approach: (1) High Courts under Section 46 Fundamental Rights Enforcement Rules (seeking Habeas Corpus or Injunctions); (2) National Human Rights Commission (NHRC); (3) Public Complaints Commission (Ombudsman for ministry/landlord-bureaucratic injustice); (4) Legal Aid Council (free criminal/civil representation for low-income citizens); and (5) Civil Society Groups (NBA, FIDA for women/children, Amnesty, CLEEN)!',
        ],
      },
    ],
    typesList: [
      { name: 'Civil & Personal Freedoms', description: 'Right to Life, Dignity (anti-torture), Personal Liberty (24/48h arraignment limit), Fair Hearing, Privacy.', example: 'No forced confession extracted by torture holds in court!' },
      { name: 'Civic & Social Liberties', description: 'Thought/Religion, Expression/Press, Peaceful Assembly/Union, Movement, Non-Discrimination, Property.', example: 'Right to hold peaceful rallies or join trade unions.' },
      { name: 'Remedial Institutions', description: 'High Courts (Habeas Corpus), NHRC, Legal Aid Council, Public Complaints Commission (PCC), NGOs.', example: 'Section 46 fast-track High Court applications bypass slow civil queues.' },
    ],
    characteristics: [
      'Presumption of innocence lasts until a competent court proves guilt beyond reasonable doubt.',
      'Even during War or Emergency (Sec. 45), Right to Dignity/No Torture (Sec. 34) can NEVER be suspended!',
      'Suspects enjoy explicit constitutional right to remain silent until consulting a lawyer.',
      'Free Press acts as society’s watchdog exposing hidden detentions and corruption.',
    ],
    advantages: [
      'Stops arbitrary secret police detentions via strict 24/48-hour arraignment deadlines and Habeas Corpus.',
      'Gives low-income citizens access to justice through Legal Aid Council and Pro Bono NGOs.',
      'Protects journalists, whistleblowers, and religious minorities equally.',
    ],
    disadvantages: [
      'Court delays ("awaiting trial" overcrowding) leave poor suspects waiting months unless Legal Aid intervenes.',
      'Low legal literacy prevents rural victims from reporting abuse to NHRC.',
      'Weak enforcement against wealthy offenders undermines equality unless courts stay bold.',
    ],
    table: {
      title: 'Nigerian Rights Protection Agencies & Exact Roles',
      headers: ['Institution / Writ', 'Exact Role in Protecting Human Rights'],
      rows: [
        ['High Court (Section 46 & Habeas Corpus)', 'Issues binding orders freeing illegal detainees and paying monetary damages'],
        ['NHRC (National Human Rights Commission)', 'Investigates rights violations, inspects prisons, educates citizens & advises Govt'],
        ['Legal Aid Council of Nigeria', 'Provides FREE defence lawyers to poor citizens earning below minimum thresholds'],
        ['Public Complaints Commission (Ombudsman)', 'Investigates administrative unfairness by ministries, parastatals, and agencies free'],
        ['FIDA / NBA / SERAP / Civil NGOs', 'Volunteer lawyers defending women, children, prisoners & public accountability'],
      ],
    },
    diagram: {
      title: 'Lawful Citizen Recourse When Rights Are Violated',
      ascii: '[Rights Violation] ---> (Document Evidence / Witnesses)\n         |\n         +---> [NHRC / PCC Complaint] (Free Investigation)\n         +---> [Legal Aid / FIDA] ---> [High Court Sec. 46 / Habeas Corpus] -> Relief!',
      description: 'Combining factual documentation with NHRC, Legal Aid, and Section 46 High Court applications delivers lawful redress.',
    },
    workedExamples: [
      {
        problem: 'A shopkeeper is arrested over a neighbour’s false accusation and locked inside a station cell for 11 days without being charged to any court or allowed a family phone call. Identify three constitutional rights violated and the exact court remedy.',
        steps: [
          'Violations: (1) Section 35(4) Personal Liberty (detained past 24/48h without court arraignment); (2) Section 35(2) Right to remain silent & consult a legal practitioner; (3) Section 36 Fair Hearing delay.',
          'Remedy: Family or Legal Aid lawyer files a Section 46 Fundamental Rights application + Writ of Habeas Corpus at the High Court demanding immediate production, unconditional bail/release, and monetary damages + apology under Section 35(6)!',
        ],
        answer: 'Violates Sec. 35(2), Sec. 35(4) & Sec. 36; Remedy via Habeas Corpus & Sec. 46 High Court damages',
      },
      {
        problem: 'What single right inside Chapter IV remains 100% NON-DEROGABLE even during a declared State of Emergency or War?',
        steps: [
          'Check Section 45 of the 1999 Constitution: Emergency decrees may restrict movement, assembly, or expression when reasonably justifiable—and Sec. 33 life ONLY for lawful combat deaths.',
          'HOWEVER, Section 34 (Freedom from Torture, Slavery, and Inhuman/Degrading Treatment) and Section 36 fair-hearing core protections remain strictly protected—soldiers/police may NEVER torture prisoners even in wartime!',
        ],
        answer: 'Freedom from Torture, Slavery, and Inhuman Treatment (Section 34)',
      },
    ],
    keyPoints: [
      'Chapter IV (Secs. 33–44) guarantees Life, Dignity, Liberty, Fair Hearing, Speech, Religion, Assembly, Movement, Non-Discrimination, Property.',
      'Section 35 demands arraignment in court within 24–48 hours—not weeks!',
      'Writ of Habeas Corpus orders authorities to produce detainees before a judge or release them.',
      'NHRC, Legal Aid Council, Public Complaints Commission, and FIDA champion human rights for all.',
      'Section 34 (No Torture) holds strictly even during emergency declarations.',
    ],
    topicSummary:
      'Enforceable Chapter IV rights, Habeas Corpus court writs, and watchdog institutions like NHRC and Legal Aid Council shield citizens practically against unlawful state or private abuse.',
    practiceQuestions: [
      { question: 'What does the Latin legal writ "Habeas Corpus" literally command?', answer: '"Produce the body"—ordering officials to bring a detainee physically before a judge immediately to prove lawful detention', explanation: 'Prevents secret indefinite disappearances.' },
      { question: 'Within how many hours must police charge a suspect before a court when a court lies within 40 km?', answer: 'Within 24 hours (or 48 hours maximum if farther)', explanation: 'Enforced by Section 35(5) of the 1999 Constitution.' },
      { question: 'Name the Nigerian agency providing FREE legal defence lawyers to indigent poor citizens.', answer: 'Legal Aid Council of Nigeria', explanation: 'Guarantees fair hearing regardless of wealth.' },
      { question: 'What is another name for the Public Complaints Commission (PCC) and what does it do?', answer: 'The Ombudsman—investigates citizens’ complaints against unfair government ministry/official actions free of charge', explanation: 'Settles administrative wrongs peacefully without expensive trials.' },
      { question: 'State Section 42’s protection for every Nigerian citizen nationwide.', answer: 'Freedom from discrimination based on ethnicity, place of origin, sex, religion, or political opinion', explanation: 'Guards merit and equal opportunity.' },
      { question: 'Under Section 45, when can government temporarily restrict Freedom of Movement or Assembly?', answer: 'During declared war, public emergency, public health epidemics, or national security defence (reasonably justifiable laws)', explanation: 'Never justifies torture or indefinite secrecy.' },
    ],
  },
  {
    id: 'ng-civic-t2-s5',
    levelId: 'sss',
    subjectId: 'ng-civic',
    term: 'Second Term',
    order: 14,
    title: 'Duties & Tax Obligations of Citizens',
    summary:
      'Constitutional Duties (Section 24), Taxes (PAYE, CIT, VAT 7.5%), FIRS vs State IRS, why honest tax compliance builds public roads/power, and non-tax civic obligations.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Everyone cheers when the government builds tarred expressways, equips general hospitals, and hires brave teachers and police officers—yet paved roads and doctors’ salaries do not fall out of thin air! Section 24 of the 1999 Constitution places six crystal-clear Civic Duties on every Nigerian, led directly by honest Tax Compliance alongside voting, jury/witness cooperation, and protecting shared national property.',
    definitions: [
      { term: 'Tax', meaning: 'Compulsory non-quid-pro-quo financial levy imposed by lawful government authority on incomes, company profits, property, and consumption to fund public infrastructure and services.' },
      { term: 'Tax Avoidance vs Tax Evasion', meaning: 'Tax Avoidance is LEGAL planning minimizing tax using lawful allowances/reliefs; Tax Evasion is ILLEGAL hiding of income or fake receipts punishable by fines and prison!' },
      { term: 'PAYE & VAT (7.5%)', meaning: 'Pay-As-You-Earn deducts personal income tax monthly at source from salaries; Value Added Tax (7.5% in Nigeria) charges consumption value added across goods/services.' },
      { term: 'FIRS & State IRS', meaning: 'Federal Inland Revenue Service collects federal CIT, VAT, Petroleum Tax; State Internal Revenue Services (e.g., LIRS) collect personal PAYE, business premises, and land levies.' },
      { term: 'Section 24 Constitutional Duties', meaning: 'Six core obligations binding every Nigerian: obey Constitution/symbols, defend Nigeria, respect neighbours’ rights, help national integration, pay taxes honestly, and educate children.' },
    ],
    formulas: [
      { label: 'Fiscal Social Contract', expression: 'Honest Citizen Taxes + Transparent Public Budgets = Tarred Roads, Clinics, Schools & Security', notes: 'Wait: Direct taxes tax Income/Profit (PAYE, CIT); Indirect taxes tax Spending (VAT, Customs)!' },
      { label: '7.5% Nigerian VAT Calculation', expression: 'VAT Amount = 0.075 × Net Price;   Total Invoice Price = 1.075 × Net Price', notes: 'Basic unprocessed food items, medical drugs, and textbooks enjoy VAT exemptions!' },
    ],
    sections: [
      {
        heading: 'Section 24 Obligations Beyond Taxation',
        paragraphs: [
          'Taxation is vital, yet Section 24 lists six equally essential citizen duties: (a) abide by the Constitution and respect Flag, Anthem, Pledge, and constituted authorities; (b) uphold Nigeria’s good name and assist national unity; (c) respect the dignity and rights of fellow citizens; (d) make positive useful contributions to community advancement; (e) render assistance to lawful agencies in maintaining law and order (serving as truthful court witnesses!); and (f) declare income honestly and pay taxes promptly!',
        ],
      },
      {
        heading: 'Direct vs Indirect Taxes and Fighting Tax Evasion',
        paragraphs: [
          'Personal Income Tax (PAYE under PITA) is Progressive—high earners pay higher rates while minimum-wage earners pay minimal tax—and flows directly to State Governments via LIRS/State IRS. Company Income Tax (CIT), Petroleum Profit Tax, and 7.5% VAT flow through FIRS and split via FAAC across Federal, State, and Local budgets!',
          'Digital Tax Identification Numbers (TIN) and e-receipts curb rampant tax evasion by wealthy firms, while transparent e-procurement encourages ordinary citizens to pay joyfully seeing real clinics built!',
        ],
      },
    ],
    typesList: [
      { name: 'Direct Taxes', description: 'Paid straight by the bearer’s income/profit: PAYE Personal Income Tax, Company Income Tax (CIT), Capital Gains Tax.', example: 'Salary PAYE deducted monthly before pay-cheque.' },
      { name: 'Indirect Taxes', description: 'Collected through sellers/importers inside retail prices: 7.5% VAT, Excise Duty (tobacco/alcohol), Customs Import Tariffs.', example: '7.5% VAT shown on supermarket receipts.' },
      { name: 'Non-Tax Civic Obligations', description: 'Voting honestly, obeying traffic signs, guarding public infrastructure, testifying truthfully in court.', example: 'Reporting crime peacefully to security officers.' },
    ],
    characteristics: [
      'Direct taxes cannot easily pass onward to someone else; Indirect taxes pass onto final consumers.',
      'Tax Avoidance is legal optimization; Tax Evasion is criminal fraud.',
      'Essential basic foods, baby food, books, and medical pharmaceuticals are VAT-exempt to shield poor families.',
      'Section 24 links citizen honour directly to tax honesty and defence of Nigeria.',
    ],
    advantages: [
      'Predictable tax collections free Nigeria from risky foreign debt traps and oil-price crashes.',
      'Forces active civic accountability—citizens who pay taxes boldly demand clean roads and schools!',
      'Customs duties protect infant domestic Nigerian farms and factories from foreign dumping.',
    ],
    disadvantages: [
      'Multiple overlapping levies from state/local touts ("agbero"/area-boy stickers) hurt small SMEs.',
      'Regressive indirect taxes (like VAT) take a larger % of a poor shopper’s income unless basics stay exempt.',
      'Public embezzlement destroys taxpayer trust and fuels widespread evasion.',
    ],
    table: {
      title: 'Major Nigerian Taxes, Collectors & Classification',
      headers: ['Tax Name', 'Direct or Indirect', 'Primary Collecting Body', 'Who Pays It?'],
      rows: [
        ['Personal Income Tax (PAYE)', 'Direct (Progressive)', 'State IRS (e.g., LIRS)', 'Salaried workers & sole business owners'],
        ['Company Income Tax (CIT)', 'Direct', 'Federal Inland Revenue (FIRS)', 'Registered limited companies (PLC/Ltd)'],
        ['Value Added Tax (VAT 7.5%)', 'Indirect', 'FIRS (remitted by vendors)', 'Final retail buyers of non-exempt goods/services'],
        ['Customs & Excise Duties', 'Indirect', 'Nigeria Customs Service', 'Importers & domestic luxury/alcohol makers'],
      ],
    },
    diagram: {
      title: 'Circular Fiscal Social Contract',
      ascii: '  [Citizens & Businesses] ---(Honest Taxes + Civic Vigilance)---> [Treasury / FAAC]\n            ^                                                          |\n            +---(Roads, Clinics, Schools, Police, Audit Reports) <-----+',
      description: 'Honest taxation funds essential infrastructure while transparent audits keep officials accountable.',
    },
    workedExamples: [
      {
        problem: 'A phone retailer sells a smartphone priced at ₦200,000 before tax. Compute (a) the 7.5% VAT added by law, and (b) the total invoice price paid by the buyer.',
        steps: [
          '(a) VAT = 7.5% of ₦200,000 = 0.075 × 200,000 = ₦15,000.',
          '(b) Total Invoice Price = ₦200,000 + ₦15,000 = ₦215,000 (the shop keeps ₦200k and remits ₦15k net VAT to FIRS!).',
        ],
        answer: '(a) VAT = ₦15,000; (b) Total Price = ₦215,000',
      },
      {
        problem: 'Explain clearly why a wealthy citizen using legal pension/mortgage deductions engages in Tax Avoidance, whereas hiding offshore cash sales engages in Tax Evasion.',
        steps: [
          'Tax Avoidance arranges affairs openly using explicit reliefs written into Nigeria’s Tax Act (e.g., Pension contributions, National Housing Fund, Life Insurance)—100% legal.',
          'Tax Evasion deliberately conceals cash earnings, burns invoices, or falsifies expenses to cheat FIRS/State IRS—a criminal offence carrying heavy penalties and jail!',
        ],
        answer: 'Avoidance uses legal statutory reliefs; Evasion illegally hides taxable income',
      },
    ],
    keyPoints: [
      'Section 24 of the 1999 Constitution outlines six core Nigerian citizen duties.',
      'Direct Taxes (PAYE, CIT) tax income/profits; Indirect Taxes (7.5% VAT, Customs) tax spending.',
      'Tax Avoidance is lawful planning; Tax Evasion is criminal fraud.',
      'FIRS collects CIT and VAT; State IRS collects PAYE personal taxes.',
      'Honest tax compliance and transparent budgets anchor national self-reliance.',
    ],
    topicSummary:
      'Citizens’ constitutional duties—anchored by honest direct/indirect taxation, community upkeep, and civic vigilance—supply the lifeblood funding public schools, roads, security, and justice.',
    practiceQuestions: [
      { question: 'Differentiate between Tax Avoidance and Tax Evasion.', answer: 'Tax Avoidance legally lowers tax via statutory allowances; Tax Evasion illegally conceals income or falsifies returns', explanation: 'Avoidance is smart planning; evasion is a crime.' },
      { question: 'State Nigeria’s standard Value Added Tax (VAT) rate and name two VAT-exempt items.', answer: '7.5%; basic unprocessed food, medical pharmaceuticals, and educational books', explanation: 'Exemptions protect essential household living.' },
      { question: 'Name three duties listed under Section 24 of the 1999 Constitution.', answer: 'Abiding by the Constitution/symbols, declaring honest income & paying taxes, and assisting law enforcement lawfully', explanation: 'Balances rights with national service.' },
      { question: 'Which agency collects Company Income Tax (CIT) and VAT federally in Nigeria?', answer: 'Federal Inland Revenue Service (FIRS)', explanation: 'While State IRS collects PAYE personal income taxes.' },
      { question: 'Calculate 7.5% VAT on a ₦80,000 laptop repair invoice.', answer: '₦6,000 (Total bill = ₦86,000)', explanation: '0.075 × 80,000 = ₦6,000.' },
      { question: 'Why is a citizen who refuses to pay tax harming ordinary neighbours?', answer: 'Forces hospitals, classrooms, and rural roads to crumble or pushes heavier debt onto honest taxpayers', explanation: 'Public infrastructure relies on collective tax revenue.' },
    ],
  },
  {
    id: 'ng-civic-t2-s6',
    levelId: 'sss',
    subjectId: 'ng-civic',
    term: 'Second Term',
    order: 15,
    title: 'Traffic Regulations & Road Courtesy',
    summary:
      'FRSC (Federal Road Safety Corps) roles, Three Traffic Sign Classes (Regulatory, Warning, Informative), Pedestrian/Cyclist safety, and curbing Road Rage/Drunk Driving.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Every single day across Nigerian highways, speeding drivers ignoring double-yellow curves, broken brakes, wrong-way ("One-Way") driving, and careless pedestrians crossing expressways without overhead bridges claim preventable lives! Traffic Regulations—enforced patriotically by the Federal Road Safety Corps (FRSC) and State traffic marshals—exist strictly so every traveller reaches home alive.',
    definitions: [
      { term: 'Traffic Regulations', meaning: 'Legal rules, speed limits, lane markings, and road signs governing motorists, motorcyclists, and pedestrians safely on public highways.' },
      { term: 'FRSC (Federal Road Safety Corps)', meaning: 'Nigerian federal agency established in 1988 to prevent road crashes, enforce traffic laws, issue Driver’s Licences, and rescue accident victims rapidly.' },
      { term: 'Regulatory Road Signs', meaning: 'Mandatory command signs—typically CIRCULAR with Red Borders (STOP octagon, No Entry, Speed Limit 60)—strictly punishable if disobeyed.' },
      { term: 'Warning Road Signs', meaning: 'Alert signs—typically TRIANGULAR with Red Borders—cautioning drivers ahead of sharp bends, school crossings, or narrow bridges.' },
      { term: 'Informative Signs & Highway Code', meaning: 'RECTANGULAR green/blue/white guide signs giving directions, hospital proximity, fuel stations, and the official Highway Code safety manual.' },
    ],
    formulas: [
      { label: 'Shape-by-Shape Road Sign Decoder', expression: 'CIRCLE / OCTAGON = Mandatory ORDER (Regulatory);   TRIANGLE = Caution AHEAD (Warning);   RECTANGLE = Helpful INFO (Informative)', notes: 'Memorize shapes cleanly—colour blindness never hides Circle vs Triangle vs Rectangle!' },
      { label: 'Traffic Light Trio', expression: 'RED = Complete STOP behind white line;   AMBER = Prepare to Stop (or Clear);   GREEN = Proceed ONLY if clear', notes: 'Never jump an Amber light accelerating wildly!' },
    ],
    sections: [
      {
        heading: 'Decoding Road Signs, Speed Limits, and Highway Courtesy',
        paragraphs: [
          'Knowing sign shapes saves lives in split seconds: Circular Red signs ("No U-Turn", "No Overtaking", "Speed 50") and the unique Red Octagon ("STOP") give non-negotiable legal orders! Triangular signs warn early ("Sharp Bend Right", "Children Crossing", "Slippery Road") so drivers ease off the accelerator cleanly. Rectangular signs guide travellers cleanly toward Abuja/Lagos exits, hospitals ("H"), and filling stations.',
          'Meanwhile, simple Courtesy prevents crashes before laws even intervene: dimming high-beam headlights for oncoming cars at night, signalling early before lane changes, yielding at pedestrian zebra crossings, and using overhead footbridges rather than dodging 100 km/h expressway cars!',
        ],
      },
      {
        heading: 'Roles of FRSC, VIO, and Stopping Deadliest Highway Errors',
        paragraphs: [
          'Founded in 1988 under founding Chairman Prof. Wole Soyinka, the FRSC works alongside Vehicle Inspection Officers (VIO) and State Traffic Agencies (LASTMA in Lagos, KAROTA in Kano) to enforce seatbelts, motorcycle crash helmets, speed-limiting devices on trucks/buses, zero drink-driving (<0.05% BAC), zero phone-texting while steering, and emergency ambulance rescue!',
        ],
      },
    ],
    typesList: [
      { name: 'Regulatory (Mandatory / Prohibitory)', description: 'Orders drivers must strictly obey: STOP, Yield Triangle, Speed Limit, No Entry.', example: 'Red-bordered circle with "80" limits max speed to 80 km/h.' },
      { name: 'Warning (Hazard Alert)', description: 'Red-bordered equilateral triangles pointing upward alerting upcoming road hazards.', example: 'Zebra crossing ahead, Narrow bridge, Loose gravel.' },
      { name: 'Informative (Directional)', description: 'Blue or green rectangles guiding routes, parks, hospitals, and distances.', example: 'Green highway board: "Ibadan 128 km".' },
    ],
    characteristics: [
      'Regulatory signs use Circles (plus Octagonal STOP and Inverted Give-Way Triangle).',
      'Warning signs use upward-pointing Red Triangles.',
      'Informative signs use Rectangles.',
      'Pedestrians walking along roads without pavements should walk FACING ONCOMING TRAFFIC cleanly on the right-hand shoulder!',
    ],
    advantages: [
      'Saves thousands of families from tragic crashes, paralysis, and grief.',
      'Maintains smooth traffic flow preventing hours of gridlock.',
      'Emergency corridors speed ambulances safely to trauma centres.',
    ],
    disadvantages: [
      'Driving against traffic ("One-Way") or drunk driving kills innocent pedestrians instantly.',
      'Bribe-taking at checkpoints undermines speed-limit and worn-tyre enforcement.',
      'Stolen manhole covers and missing night streetlights endanger compliant drivers.',
    ],
    table: {
      title: 'Three Official Road Sign Categories',
      headers: ['Category', 'Standard Shape', 'Colour Scheme', 'Common Examples'],
      rows: [
        ['Regulatory (Command)', 'Circle (or Red Octagon STOP)', 'Red border / White face (or Blue mandatory)', 'STOP, No Overtaking, Speed 60, No Entry'],
        ['Warning (Caution)', 'Equilateral Triangle (apex up)', 'Red border / White interior / Black icon', 'Sharp Curve, Pedestrian/School Zone, Roundabout Ahead'],
        ['Informative (Guide)', 'Rectangle / Square', 'Blue / Green / White', 'Hospital (H), Parking (P), Express City Distances'],
      ],
    },
    diagram: {
      title: 'Instant Shape Recognition for Nigerian Road Signs',
      ascii: '   ( 60 )  <-- Circle = REGULATORY (Obey strictly!)\n    /!\\    <-- Triangle = WARNING (Slow & watch hazard!)\n  [ HOSP ] <-- Rectangle = INFORMATIVE (Route & facility guide)',
      description: 'Distinct geometric borders let drivers interpret commands, hazards, and directions instantaneously at highway speeds.',
    },
    workedExamples: [
      {
        problem: 'Explain three critical safety habits for pedestrians and school learners walking beside busy trunk roads without overhead bridges.',
        steps: [
          '1. Walk Facing Oncoming Traffic: Stay cleanly on the far outer shoulder facing approaching cars so you NEVER get blindsided from behind!',
          '2. Look Right-Left-Right Strictly: Cross ONLY at designated Zebra crossings or straight clear sections—never dart out between parked buses!',
          '3. Use Pedestrian Footbridges & Bright Clothing: Always climb overhead bridges where built, and wear bright/reflective colours at dusk.',
        ],
        answer: 'Face oncoming cars, check Right-Left-Right at clear/zebra crossings, and always use overhead bridges',
      },
      {
        problem: 'State four major causes of fatal road traffic crashes across Nigerian expressways and two FRSC countermeasures.',
        steps: [
          'Causes: (1) Excessive speeding & blind hill overtaking; (2) Driving tired, drunk, or texting; (3) Worn smooth tyres ("tokunbo" blowouts) & faulty brakes; (4) Wrong-way "One-Way" driving & unlit broken-down trucks.',
          'FRSC Countermeasures: (1) Mandatory speed-limiter devices in commercial buses/tankers + mobile radar traps; (2) Strict vehicle roadworthiness/tyre checks + highway emergency rescue ambulances.',
        ],
        answer: 'Speeding, drunk/distracted driving, bad tyres, One-Way driving — fought by speed limiters & radar/rescue patrols',
      },
    ],
    keyPoints: [
      'FRSC (established 1988) coordinates road safety, Driver’s Licences, and crash rescue nationwide.',
      'Circles/Octagons = Regulatory orders; Triangles = Warning alerts; Rectangles = Information.',
      'Pedestrians on open roads walk FACING oncoming traffic on the verge.',
      'Seatbelts, helmets, and zero phone texting cut fatal crash injuries dramatically.',
      'Always use overhead pedestrian bridges and Zebra crossings patiently.',
    ],
    topicSummary:
      'Understanding FRSC laws, sign shapes (Regulatory, Warning, Informative), pedestrian discipline, and calm driving courtesy keeps Nigerian roads safe for every traveller.',
    practiceQuestions: [
      { question: 'In what year was Nigeria’s Federal Road Safety Corps (FRSC) established, and who was its pioneer Chairman?', answer: '1988; Professor Wole Soyinka', explanation: 'Created to slash skyrocketing highway fatalities.' },
      { question: 'Match Circular, Triangular, and Rectangular road signs to their official categories.', answer: 'Circle = Regulatory; Triangle = Warning; Rectangle = Informative', explanation: 'Universal geometric standard.' },
      { question: 'Which side of a rural road without a sidewalk should pedestrians walk along?', answer: 'The side FACING oncoming traffic', explanation: 'Lets walkers spot approaching vehicles early and step clear.' },
      { question: 'What does an Amber (Yellow) traffic light instruct a driver approaching a junction?', answer: 'Prepare to STOP cleanly behind the white line unless already too close to stop safely', explanation: 'Never race faster to beat changing lights.' },
      { question: 'Give three causes of road crashes preventable by simple vehicle maintenance.', answer: 'Bald/expired tyres, worn brake pads, and broken headlights/brake lamps', explanation: 'Routine VIO/driver checks catch defects early.' },
      { question: 'State two duties performed by State traffic agencies like LASTMA or FRSC marshals.', answer: 'Clearing accident wrecks/gridlock and prosecuting One-Way / red-light violators', explanation: 'Keeps intersections flowing safely.' },
    ],
  },
  {
    id: 'ng-civic-t2-s7',
    levelId: 'sss',
    subjectId: 'ng-civic',
    term: 'Second Term',
    order: 16,
    title: 'Anti-Corruption Bodies (EFCC & ICPC)',
    summary:
      'Forms of Corruption (Bribery, Embezzlement, Nepotism, Advance Fee Fraud), mandates & distinctions of ICPC (2000) vs EFCC (2003) & CCB, and citizen whistleblowing.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Why do newly funded village boreholes stay dry while contractors cruise luxury SUVs, or why do honest graduates lose jobs to unqualified cousins? Corruption—abusing entrusted public or private power for selfish personal gain—steals hospitals, classrooms, and electricity straight out of citizens’ pockets! To crush bribery, embezzlement, and cyber-fraud, Nigeria established dedicated statutory watchdogs led by ICPC and EFCC.',
    definitions: [
      { term: 'Corruption', meaning: 'Dishonest abuse of entrusted public or corporate office for private illegal enrichment—through bribery, embezzlement, kickbacks, or nepotism.' },
      { term: 'ICPC (Independent Corrupt Practices Commission)', meaning: 'Anti-graft agency established in 2000 focusing heavily on public-sector bribery, contract inflation, system corruption reviews, and civic ethics education.' },
      { term: 'EFCC (Economic and Financial Crimes Commission)', meaning: 'Law enforcement agency created in 2003 tackling money laundering, bank fraud, oil theft, advance-fee fraud (419 / Yahoo-Yahoo), and stolen asset recovery.' },
      { term: 'Code of Conduct Bureau (CCB) & Tribunal', meaning: 'Constitutional body requiring public officers to declare Assets before and after office to spot unexplained illicit wealth.' },
      { term: 'Whistleblowing', meaning: 'Confidential, legally protected reporting of fraud, ghost workers, or looted funds to EFCC, ICPC, or auditors by honest insiders.' },
    ],
    formulas: [
      { label: 'Robert Klitgaard’s Corruption Equation', expression: 'Corruption = Monopoly Power + Unchecked Discretion − Accountability', notes: 'Digital transparent procurement + free press + active EFCC/ICPC slash unchecked discretion!' },
      { label: 'ICPC vs EFCC Rapid Distinction', expression: 'ICPC (2000): Focuses Public Sector Bribery, Graft Prevention & Ethics\nEFCC (2003): Focuses Financial Crimes, Money Laundering, Bank/Cyber Fraud (419) & Asset Seizure', notes: 'Both arrest, investigate, and prosecute suspects before competent High Courts!' },
    ],
    sections: [
      {
        heading: 'How Bribery, Ghost Workers, and 419 Scam Nigeria',
        paragraphs: [
          'Corruption wears many ugly masks: Bribery ("dash"/kickbacks to pass inspections or speed files), Embezzlement (stealing Treasury/school/club funds), Nepotism/Cronies (hiring unqualified relatives over top exam scorers), Contract Inflation (billing ₦100M for a ₦15M culvert), Ghost Workers (collecting salaries for dead or imaginary staff), and Cyber Advance-Fee Fraud (419) tarnishing Nigerian passports worldwide!',
        ],
      },
      {
        heading: 'Mandates of ICPC, EFCC, Code of Conduct Bureau, and Citizens',
        paragraphs: [
          'Under Nigerian law, ICPC audits leaky ministry payrolls and runs Anti-Corruption & Transparency Units (ACTUs) in schools and offices, while EFCC tracks digital bank trails, freezes looted estates, and collaborates with FBI/Interpol against international cyber syndicates. Simultaneously, the Code of Conduct Bureau verifies asset declarations of Governors, Ministers, and civil servants!',
          'Yet laws fail without honest citizens: paying bribes "just to hurry" feeds the monster! Say NO to sorting grades, report extortion cleanly, demand transparent community project budgets, and support electronic payments (TSA / BVN / NIN) that eliminate hidden cash pockets.',
        ],
      },
    ],
    typesList: [
      { name: 'Bribery & Extortion', description: 'Offering or demanding illegal cash/gifts to bend rules or award undeserved marks/contracts.', example: 'Sex-for-grades or cash-for-grades ("sorting").' },
      { name: 'Embezzlement & Ghost Payrolls', description: 'Direct theft of public funds or fabricating fake salaries.', example: 'BVN/IPPIS biometric payroll audits catching thousands of ghost names.' },
      { name: 'Financial & Cyber Fraud (419)', description: 'Advance-fee scams, phishing bank links, crypto rug-pulls, and money laundering.', example: 'Prosecuted aggressively by EFCC.' },
    ],
    characteristics: [
      'Both EFCC and ICPC prosecute suspects in Courts—never holding dictatorial summary jail without trial.',
      'Treasury Single Account (TSA) and BVN drastically shrunk hidden ministry slush accounts.',
      'Asset Recovery seizes stolen mansions/cash back into federal coffers.',
      'Civic education ACTU school clubs build anti-corruption integrity early.',
    ],
    advantages: [
      'Recovers billions of stolen naira back into schools, security, and budgets.',
      'Deters bank fraud, fake contract inflation, and public payroll padding.',
      'Improves Nigeria’s international credit reputation when cybercriminals face swift prosecution.',
    ],
    disadvantages: [
      'Court delays and endless technical injunctions can drag high-profile trials out for years.',
      'Selective political targeting undermines public faith unless ALL parties face equal scrutiny.',
      'Fear of retaliation deters insiders from whistleblowing unless identities stay strictly shielded.',
    ],
    table: {
      title: 'Nigeria’s Anti-Corruption Architecture Compared',
      headers: ['Agency', 'Year', 'Primary Statutory Mandate'],
      rows: [
        ['Code of Conduct Bureau (CCB)', '1979 / 1999 Const.', 'Verifies Asset Declarations & conflicts of interest of public officers'],
        ['ICPC', '2000', 'Fights public-office bribery/gratification, reviews leaky systems & teaches public ethics'],
        ['EFCC', '2003', 'Investigates/prosecutes money laundering, bank fraud, 419 cybercrime & oil theft'],
        ['BPP (Bureau of Public Procurement)', '2007', 'Enforces open competitive bidding stopping wildly inflated government contracts'],
      ],
    },
    diagram: {
      title: 'Transparency Remedies Breaking the Corruption Cycle',
      ascii: '[Hidden Cash / Discretion] ---> (TSA / BVN / Open Bidding / Audit)\n            |                                    |\n     [Bribery & Poverty]              [Accountable Funds -> Clinics & Roads!]',
      description: 'Combining digital traceability (TSA/BVN), open procurement, and impartial EFCC/ICPC prosecution turns graft into public infrastructure.',
    },
    workedExamples: [
      {
        problem: 'Explain three distinct practical steps through which Nigeria’s Treasury Single Account (TSA) and Biometric Verification Number (BVN) reduce corruption.',
        steps: [
          '1. Stops Secret Idle Accounts (TSA): Pooling all federal agency accounts under one CBN view prevents directors hiding spare cash in high-interest private bank accounts.',
          '2. Kills Ghost Workers (BVN + IPPIS): Linking every salary strictly to unique fingerprints and BVN exposes duplicate names and dead retirees overnight.',
          '3. Instant Audit Trail: Electronic transfers record exact timestamps and recipients cleanly for EFCC/Auditor-General tracking.',
        ],
        answer: 'Eliminates hidden ministry slush funds, catches ghost workers via biometrics, and leaves clear digital trails',
      },
      {
        problem: 'Match three crimes directly to the right Nigerian agency: (a) A lecturer demands cash to pass a student; (b) Youths clone foreign bank emails stealing ₦40m; (c) A newly sworn-in Commissioner refuses to declare his private mansions.',
        steps: [
          '(a) Public-university gratification/extortion -> ICPC (plus university senate discipline!).',
          '(b) Cyber advance-fee fraud / money laundering -> EFCC.',
          '(c) Refusal to declare assets upon taking public office -> Code of Conduct Bureau (CCB / CCT).',
        ],
        answer: '(a) ICPC; (b) EFCC; (c) Code of Conduct Bureau (CCB)',
      },
    ],
    keyPoints: [
      'Corruption includes bribery, embezzlement, nepotism, ghost workers, and cyber fraud.',
      'ICPC (2000) focuses on public-office bribery, system reform, and ethics education.',
      'EFCC (2003) targets money laundering, 419/cyber fraud, bank fraud, and asset recovery.',
      'Code of Conduct Bureau (CCB) audits public officials’ Assets Declarations.',
      'Digital tools (TSA, BVN, open bidding) + citizen whistleblowing defeat corruption effectively.',
    ],
    topicSummary:
      'Corruption cripples national infrastructure and trust; Nigeria combats it through ICPC, EFCC, CCB, open e-procurement, digital traceability, and brave citizen whistleblowing.',
    practiceQuestions: [
      { question: 'Differentiate the primary statutory focus of ICPC (2000) from EFCC (2003).', answer: 'ICPC focuses on public-sector bribery, system reviews, and ethics education; EFCC focuses on financial crimes, money laundering, bank fraud, and cybercrime (419)', explanation: 'Both complement each other inside Nigeria’s anti-graft framework.' },
      { question: 'What constitutional agency collects and verifies Asset Declarations of Governors and Ministers?', answer: 'Code of Conduct Bureau (CCB)', explanation: 'Defaults are tried at the Code of Conduct Tribunal (CCT).' },
      { question: 'Give three devastating consequences of Corruption for ordinary Nigerian citizens.', answer: 'Collapsed poorly-built roads/buildings, dry hospitals lacking drugs, and lost jobs due to nepotism', explanation: 'Corruption steals public services from the poor first.' },
      { question: 'Explain the term "Ghost Worker" and name one tool Nigeria uses to eliminate it.', answer: 'Non-existent or deceased names kept on payroll so fraudsters pocket salaries; eliminated via BVN and biometric IPPIS verification', explanation: 'Saves billions annually.' },
      { question: 'What does "Whistleblowing" mean in anti-corruption enforcement?', answer: 'Protected confidential reporting of fraud or stolen public funds by insiders/witnesses to EFCC, ICPC, or auditors', explanation: 'Breaks silent cover-ups inside offices.' },
      { question: 'Why is "sorting" (paying cash or gifts for unearned exam grades) dangerous even for the paying student?', answer: 'Creates incompetent graduates who fail real job tests and destroys institutional integrity', explanation: 'Honest mastery builds lasting skill.' },
    ],
  },
];
