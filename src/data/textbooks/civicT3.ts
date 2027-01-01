import type { ExtraSubjectTopic } from '../../types';

export const CIVIC_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-civic-3',
    levelId: 'sss',
    subjectId: 'ng-civic',
    term: 'Third Term',
    order: 17,
    title: 'Democracy, INEC, NAPTIP and Fighting Drug Abuse',
    summary:
      'Representative democracy in Nigeria, pillars of democracy, INEC electoral duties, NAPTIP anti-trafficking mandate, and NDLEA drug abuse prevention.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Healthy democracy requires much more than holding an election once every four years—it demands free electoral umpires, protected citizens free from modern slavery, and clear-headed youths free from narcotics! In Nigeria, three statutory agencies anchor civic security: INEC safeguards honest ballots, NAPTIP rescues human trafficking victims, and NDLEA dismantles illicit drug cartels.',
    definitions: [
      { term: 'Representative Democracy', meaning: 'System where citizens regularly elect representatives through free, fair, and periodic elections to govern under constitutional law.' },
      { term: 'INEC', meaning: 'Independent National Electoral Commission—the federal body registering political parties, updating voter rolls, and conducting general elections.' },
      { term: 'Human Trafficking', meaning: 'Illegal recruitment, transport, harbouring, or sale of persons by force, fraud, or coercion for forced labour or sexual exploitation.' },
      { term: 'NAPTIP', meaning: 'National Agency for the Prohibition of Trafficking in Persons—established in 2003 to investigate, prosecute traffickers, and rehabilitate survivors.' },
      { term: 'Drug Abuse vs Drug Trafficking', meaning: 'Drug abuse is non-medical or excessive self-administration of psychoactive substances; trafficking is unlawful cultivation, manufacture, smuggling, or sale of controlled drugs.' },
    ],
    formulas: [
      { label: 'Democratic Accountability Loop', expression: 'Informed Voters  -->  INEC Credible Ballot  -->  Elected Leaders  -->  Public Scrutiny', notes: 'Wait: Weakening ANY link—vote-buying, rigging, or citizen apathy—collapses democratic accountability!' },
      { label: 'Youth Protection Triad', expression: 'INEC (Ballot Integrity)  +  NAPTIP (Human Dignity)  +  NDLEA (Drug-Free Minds)', notes: 'Each body operates under distinct federal Acts of the National Assembly.' },
    ],
    sections: [
      {
        heading: 'Pillars of Democracy and INEC’s Constitutional Mandate',
        paragraphs: [
          'True democracy stands on majority rule alongside guaranteed minority rights, multiparty competition, an independent judiciary, free press, and transparent elections. Under the 1999 Constitution and Electoral Act 2022, INEC deploys the Bimodal Voter Accreditation System (BVAS) to authenticate Permanent Voter Cards (PVCs) via fingerprints or facial biometrics before issuing ballots.',
          'INEC also registers political parties, monitors campaign finance ceilings, delineates federal constituencies, conducts civic voter education, and declares lawful winners without bowing to executive interference.',
        ],
      },
      {
        heading: 'Combating Human Trafficking (NAPTIP) and Drug Abuse (NDLEA)',
        paragraphs: [
          'Human traffickers exploit poverty, unemployment, and fake overseas scholarship promises to lure Nigerian teenagers into domestic servitude, forced prostitution, or organ harvesting. NAPTIP runs toll-free rescue hotlines, shelters, vocational training for survivors, and Special Prosecutor teams securing prison sentences for traffickers.',
          'Similarly, abuse of tramadol, codeine syrup, cannabis, cocaine, methamphetamine ("mkpuru mmiri"), and inhalants damages brain synapses, sparks psychosis, and fuels cult violence. NDLEA enforces border interdiction, arrests barons, destroys illicit farms, and counsels recovering addicts.',
        ],
      },
    ],
    typesList: [
      { name: 'Direct vs Representative Democracy', description: 'Ancient small-town direct votes vs modern Nigerian multi-tier elected legislatures.', example: 'National Assembly & State Houses of Assembly.' },
      { name: 'External & Internal Trafficking', description: 'Cross-border smuggling (Libya/Europe routes) vs domestic child-hawking exploitation.', example: 'Both carry severe prison terms under NAPTIP Act.' },
      { name: 'Depressants, Stimulants & Hallucinogens', description: 'Sedative opioids (codeine/tramadol), hyper-stimulants (meth), and perception-altering cannabis.', example: 'Non-medical intake destroys liver, heart, and cognition.' },
    ],
    characteristics: [
      'Free elections require secret ballot booths, accredited party agents, and unbiased security.',
      'Poverty, greed, broken homes, and peer pressure drive trafficking and substance abuse.',
      'NAPTIP shields rescued minors’ identities and funds educational reintegration.',
      'Drug addiction causes school dropout, depression, road crashes, and liver/kidney failure.',
    ],
    advantages: [
      'Credible INEC polls allow peaceful leadership transitions without bloodshed.',
      'NAPTIP rescues vulnerable children and reunites shattered families.',
      'NDLEA drug-free school clubs protect academic focus and national productivity.',
    ],
    disadvantages: [
      'Vote-buying ("stomach infrastructure") lets corrupt candidates loot public funds.',
      'Social stigma makes trafficking survivors hide instead of seeking NAPTIP care.',
      'Porous rural borders allow syndicates to smuggle banned pharmaceuticals.',
    ],
    table: {
      title: 'Three Key Nigerian Civic Protection Agencies Compared',
      headers: ['Agency', 'Core Legal Mandate', 'Primary Citizens Protected', 'Citizen Action Needed'],
      rows: [
        ['INEC', 'Conducts transparent national & state elections; registers voters & parties', 'All eligible voters aged 18+', 'Collect PVC, reject vote-buying, vote peacefully'],
        ['NAPTIP', 'Prevents human trafficking, prosecutes syndicates, rehabilitates victims', 'Women, children, desperate job seekers', 'Verify overseas offers; report suspicious recruitment'],
        ['NDLEA', 'Controls illicit narcotics, arrests dealers, educates & counsels youth', 'Students, families, road users', 'Refuse peer-pushed pills; report drug peddlers'],
      ],
    },
    diagram: {
      title: 'Cycle of Civic Protection in Nigeria',
      ascii: `  [VOTERS (18+)] --PVC/BVAS--> [INEC] --Honest Mandate--> [LAWMAKERS]\n        ^                                                      |\n   Safe Youth                                            Fund & Empower\n        |                                                      v\n  [FAMILIES & SCHOOLS] <--Rescue/Counsel-- [NAPTIP & NDLEA] <---+`,
      description: 'Accountable lawmakers elected cleanly via INEC fund NAPTIP and NDLEA, safeguarding schools and families so informed citizens keep voting responsibly.',
    },
    workedExamples: [
      {
        problem: 'An unverified agent demands ₦150,000 processing fee from a 19-year-old SSS graduate, promises immediate European hotel work without a formal embassy visa interview, and insists on holding her original international passport during transit. Identify 3 red flags and the rightful agency to alert.',
        steps: [
          'Red Flag 1: Bypassing official embassy biometric visa interviews signals irregular smuggling.',
          'Red Flag 2: Confiscating a traveller’s original passport removes freedom of movement—a classic debt-bondage trafficking tactic.',
          'Red Flag 3: Vague cash demands without registered corporate employment contracts indicate fraud.',
          'Rightful Agency: Report immediately to NAPTIP (via official hotline/nearest zonal command) or the Nigeria Police Force before making payment.',
        ],
        answer: 'Reject the offer immediately, keep original passport custody, and report suspicious recruiter details to NAPTIP.',
      },
      {
        problem: 'During a local ward election, polling officers deny accredited party agents entry while party thugs snatch ballot boxes. Explain why INEC must cancel results from that unit.',
        steps: [
          'Step 1: Secret ballot integrity and transparent observation by accredited agents are statutory requirements under the Electoral Act.',
          'Step 2: Once ballot boxes are snatched or stuffed under duress, recorded totals cannot exceed or reflect accredited BVAS voter counts.',
          'Step 3: Section 47/51 principles require zero-result declaration or re-run when over-voting or violent disruption invalidates free choice.',
        ],
        answer: 'Results from disrupted/snatched units are void because violence and lack of BVAS accreditation destroy democratic legitimacy.',
      },
    ],
    keyPoints: [
      'INEC is constitutionally independent to run Presidential, National Assembly, Governorship, and State Assembly polls.',
      'Citizenship voting age is 18+, requiring valid INEC PVC registration and BVAS verification.',
      'NAPTIP tackles forced labour, child trafficking, and sexual exploitation nationwide.',
      'NDLEA fights trafficking and non-medical abuse of codeine, tramadol, cannabis, and methamphetamine.',
      'Saying NO to vote-selling, dubious travel agents, and unprescribed pills secures future liberty.',
    ],
    topicSummary:
      'Democracy thrives when INEC conducts credible elections, NAPTIP shields citizens from human trafficking, and NDLEA safeguards youth from drug addiction.',
    practiceQuestions: [
      { question: 'State the full meaning of INEC, NAPTIP, and NDLEA.', answer: 'INEC: Independent National Electoral Commission; NAPTIP: National Agency for the Prohibition of Trafficking in Persons; NDLEA: National Drug Law Enforcement Agency.', explanation: 'Each operates under specific Acts to protect ballots, human dignity, and public health.' },
      { question: 'Explain two ways BVAS strengthens electoral credibility in Nigeria.', answer: 'Verifies voters biometrically via fingerprint/face and prevents multiple voting or fictitious ghost ballots.', explanation: 'Accredited counts can be audited transparently against issued ballots.' },
      { question: 'List three warning signs of a human trafficking recruitment trap.', answer: 'Withholding travel passports, refusing official embassy visa interviews, and vague/unverifiable high-pay foreign job promises.', explanation: 'Traffickers use isolation and debt bondage once victims cross borders.' },
      { question: 'Distinguish drug abuse from lawful medical drug use.', answer: 'Lawful use follows qualified doctor dosage for illness; drug abuse uses unprescribed, excessive, or banned substances for intoxication.', explanation: 'Even legal painkillers like tramadol become harmful abuse when self-medicated recreationally.' },
      { question: 'Why is vote-buying harmful even to voters who collect the cash?', answer: 'Corrupt leaders recover bribe costs by embezzling public funds meant for schools, water, clinics, and roads.', explanation: 'Short-term cash buys years of poor governance and broken infrastructure.' },
      { question: 'State three healthy ways communities help drug-abuse recovery without stigma.', answer: 'Medical rehabilitation referral, supportive family counselling, and skill-acquisition youth engagement.', explanation: 'Treatment and social reintegration restore productive citizenship.' },
    ],
  },
  {
    id: 'ng-civic-t3-s1',
    levelId: 'sss',
    subjectId: 'ng-civic',
    term: 'Third Term',
    order: 18,
    title: 'Voter Registration & Honest Voting',
    summary:
      'Continuous Voter Registration (CVR), PVC collection, voting age eligibility, Electoral Act safeguards against rigging, and rejecting political apathy.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Every time citizens complain about potholes, darkness, or underfunded hospitals yet stay home on election morning, political apathy hands victory to the lowest turnout! Honest voting begins months BEFORE election Saturday—with registering accurately during Continuous Voter Registration (CVR), picking up your Permanent Voter Card (PVC), studying candidates’ track records, and casting an unbribed secret ballot.',
    definitions: [
      { term: 'Franchise (Suffrage)', meaning: 'Constitutional right of adult citizens aged 18+ to register and vote in public elections.' },
      { term: 'CVR (Continuous Voter Registration)', meaning: 'Ongoing INEC registration exercise enrolling new 18-year-olds, transferring polling units, and replacing damaged/lost PVCs.' },
      { term: 'PVC (Permanent Voter Card)', meaning: 'Microchip-embedded smart identity card issued by INEC proving rightful voter registration at an assigned polling unit.' },
      { term: 'Political Apathy', meaning: 'Indifference, withdrawal, or refusal by eligible citizens to participate in voting, campaigns, or civic oversight.' },
      { term: 'Ballot Secrecy', meaning: 'Constitutional safeguard ensuring nobody inside or outside the voting booth knows which candidate a voter marked.' },
    ],
    formulas: [
      { label: 'Valid Vote Path', expression: 'Age >= 18  +  Single INEC Registration  +  PVC Biometric Match  +  Clean Thumbprint in Box', notes: 'Wait: Multiple registration at two units is a criminal electoral offence detected by AFIS biometric deduplication!' },
      { label: 'Voter Turnout (%)', expression: '(Total Accredited Voters / Total Registered Voters) × 100', notes: 'Higher informed turnout drastically shrinks the margin available for rigging or bribery.' },
    ],
    sections: [
      {
        heading: 'Qualifying for Registration and Avoiding Electoral Offences',
        paragraphs: [
          'Under Section 77 and 117 of the 1999 Constitution, any Nigerian citizen aged 18 or older residing in or originating from a ward may register ONCE at one polling unit. Students moving for university or NYSC can apply online via INEC’s portal to transfer their polling unit rather than registering a second time.',
          'Remember: double registration, selling your PVC, buying another person’s card, tearing ballots, or taking phone snapshots inside the voting cubicle to prove a bribe violate the Electoral Act 2022 and attract fines or imprisonment.',
        ],
      },
      {
        heading: 'Overcoming Political Apathy and Casting Void-Free Ballots',
        paragraphs: [
          'Many valid Nigerian votes get wasted simply because ink smears across two party boxes ("rejected/void ballot"). Folding the ballot paper vertically inward after thumbprinting keeps ink neatly inside your chosen party square!',
          'Fighting political apathy means asking aspirants tough policy questions during town halls, ignoring ethnic hate speech, verifying candidates’ past stewardship, and staying patiently to witness transparent open counting ("sort and count") at your polling unit.',
        ],
      },
    ],
    typesList: [
      { name: 'New Voter Enrollment', description: 'First-time registration upon turning 18.', example: 'Requires physical biometric capture at INEC LGA desk.' },
      { name: 'Polling Unit Transfer', description: 'Moving voting location after relocating residence.', example: 'Prevents illegal double registration.' },
      { name: 'Replacement / Review', description: 'Reissuing lost/damaged PVCs or correcting spelling errors.', example: 'Completed during CVR window before roll closure.' },
    ],
    characteristics: [
      'Universal adult suffrage gives every citizen aged 18+ one equal vote regardless of wealth or gender.',
      'AFIS (Automated Fingerprint Identification System) catches duplicate registrations automatically.',
      'Blind or visually impaired voters may use Braille ballot guides provided by INEC.',
      'Disabled, pregnant, and elderly voters receive priority queue access at polling units.',
    ],
    advantages: [
      'Mass honest turnout forces politicians to deliver real roads, schools, and jobs.',
      'Secret voting shields tenants and employees from landlord or employer intimidation.',
      'Peaceful PVC voting resolves leadership disputes without violent street riots.',
    ],
    disadvantages: [
      'Low voter education leads to smudged ink and avoidable void ballots.',
      'Queue delays or logistics hiccups can discourage tired first-time voters.',
      'Vote-trading weakens citizen moral authority to demand accountability afterward.',
    ],
    table: {
      title: 'Valid vs Void / Illegal Polling Conduct',
      headers: ['Action at Polling Unit', 'Legal Status', 'Consequence'],
      rows: [
        ['Clear ink thumbprint strictly inside one party box', 'Valid Vote', 'Counted toward candidate score'],
        ['Ink straddling two adjacent party boxes or blank ballot', 'Rejected / Void Vote', 'Discarded—does not help any candidate'],
        ['Photographing marked ballot for cash payment', 'Electoral Crime', 'Arrest/prosecution for vote trading'],
        ['Registering at home ward AND university campus', 'Double Registration', 'Deletion by INEC AFIS & possible prosecution'],
      ],
    },
    diagram: {
      title: 'Election-Day Polling Unit Flow',
      ascii: `Arrive 8:30am -> [1. BVAS Accreditation & PVC Check] -> [2. Receive Stamped Ballot]\n       -> [3. Secret Cubicle Thumbprint] -> [4. Fold Inward & Drop in Box]\n       -> [5. Open Count & Form EC8A Posting] -> Track Honest Result!`,
      description: 'Five clear stages protect voter identity during marking while keeping tallying completely open at the close of polls.',
    },
    workedExamples: [
      {
        problem: 'Polling Unit 009 has 800 registered voters. On election day, 340 voters are accredited by BVAS, 326 cast valid ballots, and 14 ballots are rejected due to smudged ink. Calculate (a) accredited turnout %, and (b) percentage of accredited ballots that were valid.',
        steps: [
          'Step 1 (Turnout %): (Accredited Voters / Registered Voters) × 100 = (340 / 800) × 100 = 42.5%.',
          'Step 2 (Valid Share %): (Valid Ballots / Total Cast Ballots) × 100 = (326 / 340) × 100 ≈ 95.88%.',
        ],
        answer: '(a) 42.5% voter turnout; (b) 95.88% valid votes (showing urgent need for folding education to stop the 4.12% spoilage!).',
      },
      {
        problem: 'Chinedu registered in Enugu at age 19, then relocated permanently to Abuja for work at age 23. His neighbour advises registering fresh in Abuja so he gets a second card. What is the lawful procedure?',
        steps: [
          'Step 1: Registering afresh while retaining an active record violates Electoral Act rules against multiple registration.',
          'Step 2: During CVR, Chinedu should apply for a Polling Unit TRANSFER from Enugu to his Abuja ward.',
          'Step 3: INEC cancels the old Enugu unit entry cleanly and issues an updated Abuja PVC.',
        ],
        answer: 'Apply for an official INEC Polling Unit Transfer during CVR—never register twice.',
      },
    ],
    keyPoints: [
      'Nigerian citizens gain voting franchise at age 18 upon single INEC registration.',
      'Hold your own PVC safely; never lend, sell, or surrender it to politicians.',
      'Fold stamped ballots vertically inward so ink never smears across neighbouring boxes.',
      'Never photograph your ballot paper inside the voting cubicle.',
      'Civic duty continues AFTER election day by tracking budgets and attending constituency briefings.',
    ],
    topicSummary:
      'Informed voter registration, clean unbribed secret voting, and rejection of apathy empower Nigerian citizens to hold elected leaders genuinely accountable.',
    practiceQuestions: [
      { question: 'Define political apathy and list three common causes in Nigeria.', answer: 'Citizen withdrawal/indifference toward voting and governance, caused by fear of violence, past unfulfilled promises, and tedious registration logistics.', explanation: 'Voter education, safe policing, and BVAS transparency help rebuild confidence.' },
      { question: 'What is the minimum voting age in Nigeria, and how does AFIS prevent double voting?', answer: '18 years; AFIS compares biometric fingerprints across the entire national register to detect and delete duplicate entries.', explanation: 'One citizen is legally entitled to only one active voter record.' },
      { question: 'Explain two actions that make a thumbprinted ballot paper rejected as void.', answer: 'Thumbprinting across two party borders so intent is unclear, or leaving the ballot totally blank/torn.', explanation: 'Proper vertical folding prevents ink smudging.' },
      { question: 'How should a relocated citizen move their voting unit lawfully?', answer: 'Request an official INEC Polling Unit Transfer via CVR rather than registering a second time.', explanation: 'Transfers preserve a clean single-voter national register.' },
      { question: 'Why is ballot secrecy vital for factory workers and tenants?', answer: 'It ensures no boss, landlord, or local strongman can punish them for voting according to their conscience.', explanation: 'Secret cubicles protect true freedom of political choice.' },
      { question: 'Calculate turnout % if 275 voters get accredited out of 550 registered voters.', answer: '(275 / 550) × 100 = 50%.', explanation: 'Turnout compares accredited participating voters against total registered roll.' },
    ],
  },
  {
    id: 'ng-civic-t3-s2',
    levelId: 'sss',
    subjectId: 'ng-civic',
    term: 'Third Term',
    order: 19,
    title: 'Role of Media & Press Freedom',
    summary:
      'Section 22 constitutional watchdog mandate, types of mass media, Freedom of Information Act, defamation vs fair critique, and spotting fake news/hate speech.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Why do democratic scholars call journalism the "Fourth Estate of the Realm" right alongside Legislature, Executive, and Judiciary? Because even the finest Constitution sleeps if nobody exposes stolen school funds, alerts flood victims, or amplifies citizens’ voices! Yet digital speed also floods social media with deepfakes and ethnic rumours—requiring BOTH free press protection and sharp citizen media literacy.',
    definitions: [
      { term: 'Press Freedom', meaning: 'Legal protection letting journalists investigate, publish, and broadcast truthful public-interest reports without arbitrary censorship or arrest.' },
      { term: 'Fourth Estate', meaning: 'Informal constitutional nickname highlighting mass media’s vital check-and-balance watchdog role over government power.' },
      { term: 'Libel vs Slander', meaning: 'Forms of unlawful defamation: Libel is false reputation-harming statements published permanently (print, video, social posts); Slander is spoken false defamation.' },
      { term: 'Freedom of Information (FOI) Act', meaning: '2011 Nigerian federal law empowering citizens and reporters to request public records from government Ministries, Departments, and Agencies.' },
      { term: 'Disinformation vs Misinformation', meaning: 'Misinformation is false content shared accidentally; Disinformation is fabricated lies deliberately engineered to deceive voters or spark conflict.' },
    ],
    formulas: [
      { label: 'Journalistic Verification Rule', expression: 'Claim  +  Two Independent Primary Sources  +  Document/Data Check  =  Publishable Fact', notes: 'Wait: Sharing viral WhatsApp voice notes without verifying date, location, and original source spreads dangerous panic!' },
      { label: 'Constitutional Mandate (Section 22)', expression: 'Press, Radio, TV & Media  ==>  Uphold Objectives + Hold Government Accountable to the People', notes: 'Read alongside Section 39 (Freedom of Expression) and Section 45 (reasonable public-order limits).' },
    ],
    sections: [
      {
        heading: 'Watchdog Duties of Print, Broadcast, and Digital Media',
        paragraphs: [
          'Traditional print newspapers, community radio stations broadcasting in Yoruba, Hausa, Igbo, and Pidgin, television channels, and verified online newsrooms perform four core democratic jobs: informing citizens accurately, educating voters on complex policies, entertaining culturally, and acting as an investigative watchdog against corruption.',
          'Under Nigeria’s 2011 FOI Act, any citizen can legally write to a public hospital or Ministry requesting contract budgets—obliging officials to respond within 7 days unless narrow national-security exemptions apply.',
        ],
      },
      {
        heading: 'Press Ethics, Legal Limits, and Fighting Fake News Online',
        paragraphs: [
          'Press freedom never means reckless license to invent lies, publish private medical secrets, incite ethnic violence ("hate speech"), or ruin an innocent trader’s name (defamation/libel). Ethical journalists grant accused parties right of reply, verify photographs via reverse image search, and separate news reporting from opinion editorials.',
          'Smart Nigerian students pause before forwarding scary chain messages: check official agency handles, compare across 2–3 reputable newsrooms, watch out for cropped old disaster photos recycled as "today", and refuse to monetize clickbait fear.',
        ],
      },
    ],
    typesList: [
      { name: 'Print Media', description: 'National dailies, magazines, journals giving deep long-form investigative records.', example: 'Guardian, Punch, Daily Trust, Vanguard.' },
      { name: 'Broadcast Media (Radio/TV)', description: 'Instant mass audio-visual reach across literate and non-literate rural areas.', example: 'FRCN/Radio Nigeria, Channels, NTA, Wazobia.' },
      { name: 'Digital / Social Media', description: 'Interactive two-way citizen journalism requiring strict fact-checking.', example: 'Verified news portals, podcasts, X/WhatsApp.' },
    ],
    characteristics: [
      'Credible journalism cites named eyewitnesses, official datasets, or verified documents.',
      'Fair reporting always interviews both sides before going to press.',
      'Fake news often uses ALL-CAPS panic ("SHARE IMMEDIATELY BEFORE DELETED!") with zero verifiable date.',
      'NBC regulates broadcast licensing while the Nigerian Press Council upholds print ethics.',
    ],
    advantages: [
      'Investigative media exposes ghost contracts and forces swift policy corrections.',
      'Multilingual local radio delivers vital health, flood, and exam alerts to remote villages.',
      'Public live debates let citizens test leaders’ competence before casting votes.',
    ],
    disadvantages: [
      'Corporate or state ownership bias ("he who pays the piper") suppresses critical coverage.',
      'Unchecked social media rumours trigger deadly ethno-religious riots or bank runs.',
      'Harassment or unlawful detention of journalists creates chilling self-censorship.',
    ],
    table: {
      title: 'Ethical Journalism vs Reckless / Fake News Habits',
      headers: ['Feature', 'Ethical Press Practice', 'Disinformation / Reckless Posting'],
      rows: [
        ['Source Check', 'Cross-checks 2+ primary witnesses & official records', 'Copies anonymous forwarded message blindly'],
        ['Right of Reply', 'Contacts accused person/agency for response', 'Publishes one-sided accusation immediately'],
        ['Images / Video', 'Confirms original date, place & context', 'Recycles old foreign protest photos as local news'],
        ['Correction', 'Prints transparent retraction if an error slips in', 'Quietly deletes or doubles down on the lie'],
      ],
    },
    diagram: {
      title: '3-Step Citizen Fact-Check Filter (STOP -> CHECK -> DECIDE)',
      ascii: `Viral Post Arrives --> [1. S-T-O-P: Does it trigger sudden anger/fear?]\n                           |\n                           v\n[2. CHECK: Named reporter? Current date? Verified official or 2 reputable outlets?]\n                           |\n              +------------+------------+\n              | Verified                | Unverified / Fabricated\n              v                         v\n        [Share Responsibly]      [STOP IT HERE — Do NOT Forward!]`,
      description: 'Pausing 30 seconds to verify sources breaks fake-news chains before panic or communal violence erupts.',
    },
    workedExamples: [
      {
        problem: 'A WhatsApp message with zero official letterhead claims "WAEC has cancelled tomorrow’s Mathematics paper nationwide due to rain! Forward to 10 groups!" List 3 verification checks before sharing.',
        steps: [
          'Check 1 (Urgency Manipulation): Demands to "forward to 10 groups" mirror classic clickbait hoaxes, not official exam board notices.',
          'Check 2 (Primary Source): Check WAEC Nigeria’s verified official website/handle directly—never rely on unattributed screenshots.',
          'Check 3 (Corroboration): Verify whether credible national broadcast/print desks (NTA, FRCN, Punch) carry the official WAEC press release.',
        ],
        answer: 'Do not forward! Verify directly on WAEC’s official portal and established national newsrooms first.',
      },
      {
        problem: 'Newspaper A writes: "According to the State Auditor-General’s 2025 report, ₦40 million for Clinic X remains unaccounted for." Blog B writes: "Contractor Y is a thief who poisoned Clinic X patients" with zero proof. Distinguish their legal positions.',
        steps: [
          'Step 1: Newspaper A relies fairly on an official public audit document ("truth" & "fair comment/qualified privilege" defences apply).',
          'Step 2: Blog B publishes unverified criminal accusations harming reputation in permanent text—exposing the blogger to civil LIBEL damages.',
        ],
        answer: 'Newspaper A exercises protected watchdog journalism; Blog B commits actionable libel.',
      },
    ],
    keyPoints: [
      'Section 22 empowers Nigerian mass media to hold government accountable to citizens.',
      'The Freedom of Information (FOI) Act 2011 lets citizens legally inspect public agency records.',
      'Libel (written/posted) and Slander (spoken) are unlawful defamations—not protected speech.',
      'Balanced journalism verifies facts, names sources, and grants accused parties right of reply.',
      'Responsible digital citizens stop fake news and hate speech by refusing to forward unverified posts.',
    ],
    topicSummary:
      'Press freedom anchors democratic accountability when journalists act ethically and citizens verify information carefully before sharing.',
    practiceQuestions: [
      { question: 'Why is the press called the Fourth Estate of the Realm?', answer: 'Because independent media scrutinizes Legislature, Executive, and Judiciary on citizens’ behalf.', explanation: 'Section 22 of the 1999 Constitution explicitly charges the media to uphold accountability.' },
      { question: 'Distinguish libel from slander with examples.', answer: 'Libel is permanent published false defamation (e.g., false newspaper article or social post); slander is spoken false defamation.', explanation: 'Press freedom protects verified public truth, never deliberate character destruction.' },
      { question: 'How does the Freedom of Information (FOI) Act assist investigative reporters?', answer: 'It grants statutory legal access to non-classified government budgets, contracts, and public records within days.', explanation: 'Transparency shrinks room for hidden embezzlement.' },
      { question: 'Differentiate misinformation from disinformation.', answer: 'Misinformation is false info shared mistakenly; disinformation is false info crafted deliberately to deceive.', explanation: 'Both harm communities when shared carelessly.' },
      { question: 'State three signs of a fake social-media news post.', answer: 'No credible named author/date, manipulative "forward fast" urgency, and absence from reputable newsrooms.', explanation: 'Always cross-check primary institutional sources.' },
      { question: 'Mention two challenges threatening independent journalism in Nigeria.', answer: 'Proprietor/political interference and intimidation or unlawful arrest of investigative reporters.', explanation: 'Strong rule of law and diverse ownership protect balanced reporting.' },
    ],
  },
  {
    id: 'ng-civic-t3-s3',
    levelId: 'sss',
    subjectId: 'ng-civic',
    term: 'Third Term',
    order: 20,
    title: 'Youth Empowerment & Skill Acquisition',
    summary:
      'Definition and categories of youth empowerment skills (life-coping, manipulative, intellectual, communicative, artistic), entrepreneurship, and self-reliance.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Holding a school certificate without a practical problem-solving skill leaves thousands of graduates chasing scarce white-collar desks! Youth Empowerment flips that dependency—equipping young Nigerians with practical trades, digital crafts, financial discipline, and life-coping confidence to create honest jobs rather than waiting idly or slipping into crime.',
    definitions: [
      { term: 'Youth Empowerment', meaning: 'Attitudinal, structural, and skill-building process enabling young people to make informed decisions, earn lawful livelihoods, and lead community growth.' },
      { term: 'Skill Acquisition', meaning: 'Systematic hands-on training in technical, vocational, digital, or artistic tasks (e.g., solar installation, tailoring, coding, fish farming).' },
      { term: 'Manipulative Skills', meaning: 'Practical hands-on coordination abilities using tools, machines, or equipment cleanly (e.g., carpentry, auto diagnostics, baking, tailoring).' },
      { term: 'Life-Coping Skills', meaning: 'Emotional intelligence, conflict resolution, budgeting, stress management, and ethical refusal habits keeping youths resilient.' },
      { term: 'Self-Reliance', meaning: 'Capacity of an empowered individual to sustain personal needs and create economic value without chronic dependency or crime.' },
    ],
    formulas: [
      { label: 'Wealth Creation Formula', expression: 'Marketable Practical Skill  +  Integrity & Reliability  +  Basic Accounting  =  Sustainable Enterprise', notes: 'Wait: Skill without integrity ("cheating clients on spare parts or deadlines") destroys repeat referrals fast!' },
      { label: 'Net Monthly Craft Profit', expression: 'Net Profit  =  Total Sales Revenue  -  (Materials + Transport + Rent/Power + Helper Pay)', notes: 'Always separate business working capital from personal pocket spending!' },
    ],
    sections: [
      {
        heading: 'Five Categories of Youth Empowerment Skills',
        paragraphs: [
          'Civic Education groups empowerment into five complementary pillars: (1) Manipulative skills (solar wiring, tailoring, plumbing, phone repair); (2) Intellectual skills (data analysis, software coding, bookkeeping, scientific research); (3) Communicative skills (persuasive marketing, multilingual speaking, crisp customer service); (4) Artistic skills (graphic design, leatherwork, photography, pottery); and (5) Life-coping skills (anger control, resisting peer pressure, saving habits).',
          'Pairing a trade with digital marketing and bookkeeping multiplies income: a shoemaker in Aba who tracks unit material costs and markets clean designs online beats competitors stuck in manual guesswork.',
        ],
      },
      {
        heading: 'National Programmes and Civic Benefits of Empowered Youth',
        paragraphs: [
          'Nigeria supports youth enterprise through NDE (National Directorate of Employment), SMEDAN, Bank of Industry youth funds, NYSC SAED (Skill Acquisition and Entrepreneurship Development), and technical trade colleges.',
          'When youths earn honest income, youth restiveness, Yahoo-Yahoo cybercrime, cultism, and illegal migration drop sharply—boosting national tax revenue, local manufacturing ("Made-in-Nigeria"), and household peace.',
        ],
      },
    ],
    typesList: [
      { name: 'Technical / Vocational Crafts', description: 'Solar PV wiring, electrical installation, masonry, carpentry, welding, plumbing.', example: 'Always in high local construction demand.' },
      { name: 'Agro-Allied & Food Trades', description: 'Poultry, catfish farming, snailery, pastry/confectionery, cassava processing.', example: 'Turns agricultural produce into higher-margin food products.' },
      { name: 'Digital & Creative Trades', description: 'Web development, UI/UX, video editing, phone/laptop hardware repair, graphic design.', example: 'Enables remote global client earning cleanly.' },
    ],
    characteristics: [
      'Apprenticeship combines theory with disciplined supervised practical practice.',
      'Successful young entrepreneurs reinvest early profits rather than splurging on show-off luxury.',
      'Reputable craftsmanship respects delivery deadlines, safety gear, and honest measurements.',
      'Continuous upgrading keeps skills relevant as machines and software evolve.',
    ],
    advantages: [
      'Slashes youth unemployment and boosts independent household income.',
      'Diverts restless energy away from cyberfraud, armed robbery, and drug peddling.',
      'Trains future employers who apprentice and mentor younger teenagers locally.',
    ],
    disadvantages: [
      'Erratic grid electricity raises generator fuel costs for workshops.',
      'High commercial loan interest rates hinder fresh graduates buying starter equipment.',
      'Snobbish social bias ("vocational work is for dropouts") discourages bright youths needlessly.',
    ],
    table: {
      title: 'Five Youth Empowerment Skill Pillars Compared',
      headers: ['Skill Category', 'Core Focus', 'Practical Nigerian Examples'],
      rows: [
        ['Manipulative Skills', 'Manual tool dexterity & equipment operation', 'Tailoring, auto repair, solar panel installation, carpentry'],
        ['Intellectual Skills', 'Critical analysis, design & numeric problem-solving', 'Software coding, bookkeeping, civil engineering drafting'],
        ['Communicative Skills', 'Clear speaking, active listening & negotiation', 'Sales pitching, broadcast presenting, conflict mediation'],
        ['Artistic Skills', 'Aesthetic creativity & craft design', 'Adire textile dyeing, graphic branding, digital photography'],
        ['Life-Coping Skills', 'Emotional balance, ethics & self-discipline', 'Budgeting, saying NO to crime, stress management'],
      ],
    },
    diagram: {
      title: 'Apprentice-to-Employer Empowerment Ladder',
      ascii: `[School Theory] -> [Trade / Digital Apprenticeship] -> [Quality Portfolio]\n      -> [Reinvested Seed Savings] -> [Micro-Enterprise] -> [Train Others!]`,
      description: 'Structured learning, disciplined saving, and quality service move youths steadily from dependent learners to job-creating entrepreneurs.',
    },
    workedExamples: [
      {
        problem: 'A trained SSS student runs weekend home tailoring. In one month she earns ₦85,000 total fees, spends ₦32,000 on fabric/zippers/thread, ₦8,000 on electricity/pressing fuel, and ₦5,000 on transport. Compute (a) monthly net profit and (b) her equipment fund if she saves 40% of net profit.',
        steps: [
          'Step 1 (Total Expenses): ₦32,000 + ₦8,000 + ₦5,000 = ₦45,000.',
          'Step 2 (Net Profit): ₦85,000 - ₦45,000 = ₦40,000.',
          'Step 3 (40% Reinvestment): 0.40 × ₦40,000 = ₦16,000 saved monthly toward an industrial sewing machine.',
        ],
        answer: 'Net profit = ₦40,000/month; saving 40% builds ₦16,000/month (₦192,000/year) for business expansion.',
      },
      {
        problem: 'An NYSC corps member wants free skill training during camp plus later micro-credit registration. Which two Nigerian bodies match these stages?',
        steps: [
          'Step 1: During NYSC orientation & service year, SAED (Skill Acquisition and Entrepreneurship Development) delivers structured craft & digital tracks.',
          'Step 2: Post-camp business registration, mentorship, and SME linkage connect through SMEDAN / Bank of Industry / NDE.',
        ],
        answer: 'NYSC SAED for service-year training; SMEDAN / NDE / Bank of Industry for post-training SME growth.',
      },
    ],
    keyPoints: [
      'Youth empowerment builds self-reliance across manipulative, intellectual, communicative, artistic, and life-coping skills.',
      'Empowerment eliminates idleness, poverty traps, cybercrime, and political thuggery.',
      'NDE, SMEDAN, Bank of Industry, and NYSC SAED institutionalize Nigerian skill development.',
      'Honest workmanship, timekeeping, and separate accounting keep micro-businesses alive.',
      'Every SSS student benefits from mastering at least one digital or vocational trade alongside academics.',
    ],
    topicSummary:
      'Practical skill acquisition paired with strong life-coping ethics transforms Nigerian youths into confident, self-reliant job creators and stable citizens.',
    practiceQuestions: [
      { question: 'Define youth empowerment and state two national economic benefits.', answer: 'Equipping youths with practical, mental, and moral capabilities for self-reliance; benefits include reduced unemployment and higher local GDP output.', explanation: 'Empowered youths shift from dependents to taxpayers and employers.' },
      { question: 'Distinguish manipulative skills from life-coping skills with examples.', answer: 'Manipulative skills involve physical tool/machine control (e.g., welding, tailoring); life-coping skills manage emotions, peer pressure, and finance.', explanation: 'Both must work together so technical talent is not ruined by indiscipline.' },
      { question: 'Name three Nigerian government bodies promoting youth skill acquisition.', answer: 'National Directorate of Employment (NDE), SMEDAN, and NYSC SAED.', explanation: 'These offer training centres, cooperative links, and micro-enterprise support.' },
      { question: 'Why should an empowered young artisan separate business cash from personal pocket money?', answer: 'To ensure material restocking funds are never eaten up, keeping the enterprise liquid and scalable.', explanation: 'Mixing cash causes sudden business collapse even when customers keep coming.' },
      { question: 'Explain how youth empowerment reduces cultism and cybercrime.', answer: 'Honest income, structured mentorship, and pride in legitimate skills remove financial desperation and idle boredom.', explanation: 'Productive work builds genuine long-term dignity.' },
      { question: 'If a young baker earns ₦60,000 sales and spends ₦36,000 on flour, gas, and packaging, calculate net profit.', answer: '₦60,000 - ₦36,000 = ₦24,000 net profit.', explanation: 'Profit equals revenue minus all direct production costs.' },
    ],
  },
  {
    id: 'ng-civic-t3-s4',
    levelId: 'sss',
    subjectId: 'ng-civic',
    term: 'Third Term',
    order: 21,
    title: 'Rejecting Cultism in Schools',
    summary:
      'Origin and nature of campus secret cults in Nigeria, recruitment lies used by cultists, destructive consequences, and institutional preventive strategies.',
    readMinutes: 15,
    notes: [],
    introduction:
      'What started peacefully at University College Ibadan in 1952 as the anti-colonial Pyrates Confraternity tragically mutated decades later into armed rival street and campus cults marked by midnight oaths, extortion, and fatal clashes! Saying a firm, early NO to secret cult pressure is one of the smartest life-saving decisions any Nigerian secondary or tertiary student can make.',
    definitions: [
      { term: 'Cultism', meaning: 'Membership in a secretive group whose initiation oaths, rituals, symbols, and violent codes remain hidden from school authorities and public law.' },
      { term: 'Initiation Oath', meaning: 'Intimidating midnight ritual using threats, physical beating, or blood-mixing meant to trap new recruits into permanent silent obedience.' },
      { term: 'Peer Intimidation', meaning: 'Psychological bullying, isolation, or false fear-mongering ("join us for protection") used to lure insecure newcomers.' },
      { term: 'Rustication / Expulsion', meaning: 'Temporary suspension (rustication) or permanent dismissal (expulsion) imposed by school panels on students proven guilty of cult activity.' },
      { term: 'Anti-Cultism Security Unit', meaning: 'Confidential school counselling, Man O’ War, and police campus liaison desk supporting whistleblowers and target victims safely.' },
    ],
    formulas: [
      { label: 'The Cult Recruitment Trap', expression: 'Fake Promise ("Protection, Grades & Big-Boy Status")  ==>  Brutal Initiation  ==>  Permanent Blackmail & Violence', notes: 'Wait: Once inside, "leaving freely" is blocked by threats—proving it was NEVER freedom or brotherhood!' },
      { label: 'Safety Response Rule', expression: 'Decline Early  +  Avoid Night Isolation  +  Report Privately to Principal/Parents  =  Clean Escape', notes: 'Never try fighting violent gangs alone; inform trusted adults and lawful security quietly.' },
    ],
    sections: [
      {
        heading: 'How Secret Cults Recruit and Destroy Student Futures',
        paragraphs: [
          'Recruiters target lonely freshers, students seeking high exam grades without studying, youths craving flashy intimidation power, or teenagers from broken, unsupervised homes. They dangle bogus guarantees: "Nobody will fail you; no senior will bully you; lecturers fear us."',
          'In reality, initiates endure terrifying midnight beatings, drug intoxication, extortion of pocket money by "capones", disrupted classes during rival axe/gun reprisals, expulsion without certificates, maiming, or early graves.',
        ],
      },
      {
        heading: 'Stopping Cultism Permanently at Secondary and Tertiary Levels',
        paragraphs: [
          'Secondary schools prevent cult spill-overs through strict dress-code checks, active Man O’ War/Scouts/Red Cross societies, regular Guidance & Counselling sessions, anonymous report boxes, and swift expulsion of external gang recruiters.',
          'At home, attentive parents monitor sudden unexplained scars, secret late-night slang, missing pocket money, or new aggressive friendships early—replacing harsh silence with caring supervision.',
        ],
      },
    ],
    typesList: [
      { name: 'Campus Confraternities', description: 'Violent rival gangs fighting over territory, extortion fees, and student union offices.', example: 'Responsible for campus curfews and expulsions.' },
      { name: 'Secondary-School Feeder Cliques', description: 'Mimic groups adopting secret handshakes, coded caps, and bullying near school gates.', example: 'Strictly banned by State Ministries of Education.' },
      { name: 'Healthy Approved Societies', description: 'Open, faculty-advised clubs building leadership peacefully.', example: 'JETS Club, Press Club, Red Cross, Boys’/Girls’ Brigade.' },
    ],
    characteristics: [
      'Activities, meeting hours, and membership oaths operate in strict secrecy.',
      'Recruiters exploit fear, academic laziness, or desire for revenge.',
      'Often tied directly to tramadol/cannabis abuse and illegal possession of weapons.',
      'Violates Nigerian Criminal Code provisions against unlawful secret societies.',
    ],
    advantages: [
      'Rejecting cultism guarantees uninterrupted graduation with authentic, respected certificates.',
      'Peaceful campuses attract employers, scholarships, and calm laboratory study.',
      'Protects physical safety, mental peace, and family pride.',
    ],
    disadvantages: [
      'Cult clashes cause fatal shootings, amputations, and sudden indefinite campus closures.',
      'Expelled cultists carry criminal records that block visa approvals and corporate jobs.',
      'Terrorized teachers and exam invigilators fear grading fairly when threatened.',
    ],
    table: {
      title: 'Cult Recruiters’ Myths vs Real-Life Consequences',
      headers: ['Recruiter Promise', 'Hidden Reality', 'Lawful / Healthy Alternative'],
      rows: [
        ['"We protect you from bullies"', 'Rival gangs hunt members relentlessly day & night', 'Report bullying immediately to Principal & School Counsellor'],
        ['"Lecturers fear us & pass us"', 'Expulsion ruins transcripts completely; exams demand real study', 'Join serious study groups & consult teachers early'],
        ['"Instant respect & brotherhood"', 'Endless extortion dues & brutal punishment if you try quitting', 'Build true friendships in Sports, Choir, JETS, or Red Cross'],
      ],
    },
    diagram: {
      title: 'Three-Layer Anti-Cultism Shield',
      ascii: `  [HOME: Caring Parenting + Moral Values]\n                |\n  [SCHOOL: Guidance Counselling + Open Clubs + Strict Discipline]\n                |\n  [STATE LAW: Criminal Code Arrests + Zero Exam/Grade Immunity]`,
      description: 'Loving parental oversight, active positive school clubs, and firm lawful policing dismantle cult recruitment before oaths ever trap youths.',
    },
    workedExamples: [
      {
        problem: 'Two senior SSS students invite Musa to a "secret protective big-boys meeting" inside an unlit bush path at 9:00 PM, promising nobody will steal his provisions again if he "takes a small oath". Outline 3 safe steps Musa must take.',
        steps: [
          'Step 1: Decline calmly and firmly on the spot—never attend "just to watch out of curiosity" at night.',
          'Step 2: Move immediately into lit populated dormitory/staff areas and avoid isolated shortcuts.',
          'Step 3: Report the exact approach confidentially to the Housemaster/Principal and his parents the next morning so school authorities monitor the recruiters.',
        ],
        answer: 'Refuse attendance immediately, stay in safe populated areas, and alert school authorities and parents privately.',
      },
      {
        problem: 'A newly transferred student begins wearing uniform collars weirdly, demanding cash from juniors for "protection levy", and meeting outsiders behind the perimeter fence. What civic action prevents escalation?',
        steps: [
          'Step 1: Do not confront suspected gang affiliates physically alone.',
          'Step 2: Document dates, uniform anomalies, and fence breaches objectively and submit privately to the Vice Principal (Administration) / Guidance Counsellor.',
          'Step 3: Encourage targeted juniors to speak up together under staff protection.',
        ],
        answer: 'Report observed extortion and fence breaches confidentially to school management and counselling staff promptly.',
      },
    ],
    keyPoints: [
      'Secret cults operate illegally behind intimidation, blood/fear oaths, and violence.',
      'No cult offers genuine protection; members become targets for rival attacks and police arrest.',
      'Expulsion, death, maiming, and criminal records ruin promising careers permanently.',
      'Join open, recognized school clubs (Red Cross, JETS, Debate, Scouts) for genuine belonging.',
      'Report suspicious secret initiation approaches promptly to trusted parents, counsellors, or police.',
    ],
    topicSummary:
      'Understanding cultists’ deceitful recruitment tactics empowers Nigerian students to reject secret oaths decisively and choose peaceful, lawful academic success.',
    practiceQuestions: [
      { question: 'Define cultism and explain why secrecy is its clearest warning sign.', answer: 'A hidden group using secret oaths, symbols, and unlawful intimidation; genuine mentorship clubs operate openly under school approval.', explanation: 'Good societies never require midnight bush oaths or threats.' },
      { question: 'State four reasons why some youths fall into secret cults.', answer: 'Fear of bullying, desire for unearned grades/power, bad peer company, and poor parental supervision.', explanation: 'Early guidance counselling neutralizes each vulnerability.' },
      { question: 'List three destructive consequences of campus cultism to society.', answer: 'Loss of innocent lives, prolonged campus shutdowns delaying graduation, and spread of illegal firearms/drugs.', explanation: 'Society loses trained professionals and peace.' },
      { question: 'Why is curiosity ("let me just attend once to see") dangerous?', answer: 'Initiators use physical threat, intoxication, and photographic blackmail during first meetings to trap observers.', explanation: 'Total avoidance from day one is safest.' },
      { question: 'Name three approved positive student organizations that replace cult belonging safely.', answer: 'Nigerian Red Cross Society, JETS Club, and Man O’ War / Scouts.', explanation: 'They foster leadership, courage, and community service lawfully.' },
      { question: 'Describe how parents help prevent cultism at home.', answer: 'By monitoring friends, pocket money use, sudden behavioural shifts, and maintaining open affectionate communication.', explanation: 'Supportive families catch warning signs early.' },
    ],
  },
  {
    id: 'ng-civic-t3-s5',
    levelId: 'sss',
    subjectId: 'ng-civic',
    term: 'Third Term',
    order: 22,
    title: 'Rejecting Examination Malpractice',
    summary:
      'Forms of examination malpractice (leakages, impersonation, micro-chips, miracle centres), Exam Malpractice Act penalties, and earning credible certificates.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Imagine boarding an aircraft flown by a pilot who cheated on flight navigation exams, or entering surgery under a doctor who bought "expo" answers! Examination malpractice does not just cheat WAEC or JAMB—it poisons hospitals, collapses bridges, and destroys a young person’s own confidence forever. Earning genuine grades through steady preparation builds unshakeable self-respect.',
    definitions: [
      { term: 'Examination Malpractice', meaning: 'Any dishonest act committed before, during, or after an exam to secure undeserved marks or unfair advantage.' },
      { term: 'Impersonation', meaning: 'Criminal offence where a hired mercenary writes an examination pretending to be the registered candidate.' },
      { term: 'Collusion / "Giraffing"', meaning: 'Secretly exchanging written notes, whispering answers, or stretching one’s neck to copy another candidate’s script.' },
      { term: 'Examination Leakage', meaning: 'Unauthorized premature release or sale of sealed question papers ("expo") prior to official test start.' },
      { term: 'Centre Derecognition', meaning: 'Penalty cancelling an entire school’s WAEC/NECO approval for hosting organized "miracle centre" cheating.' },
    ],
    formulas: [
      { label: 'Genuine Exam Readiness', expression: 'Consistent Daily Study  +  Timed Past-Question Practice  +  Rest  =  Fearless Performance', notes: 'Wait: Cramming all night on the final day causes blank-outs; spaced 45-minute daily blocks lock concepts reliably!' },
      { label: 'Risk vs Reward Reality', expression: 'Fake High Grade  +  Zero Real Knowledge  ==>  Result Cancellation + University Expulsion / Workplace Failure', notes: 'Even uncancelled fake grades fail swiftly during unassisted university screenings and job interviews!' },
    ],
    sections: [
      {
        heading: 'Common Forms and Root Causes of Exam Cheating',
        paragraphs: [
          'Malpractice takes many shapes: smuggling concealed "micro-chips" (tiny notes inside shoes or calculators), smuggling smartphones into exam halls, hiring adult impersonators, swapping script booklets, "giraffing", bribing corrupt invigilators, and enrolling at dishonest "miracle centres".',
          'Root causes include chronic laziness during term time, desperate parental pressure for prestige courses ("medicine or nothing"), poor study habits, teacher absenteeism, and corrupt exam syndicates.',
        ],
      },
      {
        heading: 'Legal Penalties and How to Conquer Exam Fear Honestly',
        paragraphs: [
          'Under Nigeria’s Examination Malpractices Act (Cap E15 LFN), convictions carry stiff fines and up to 3–5 years imprisonment—plus WAEC/NECO result withholding/cancellation, JAMB profile blacklisting, and school derecognition affecting even innocent classmates!',
          'Honest students beat exam panic using structured timetables, active recall summaries, teacher clinics on weak topics, timed mock papers, and calm breathing inside the hall.',
        ],
      },
    ],
    typesList: [
      { name: 'Pre-Exam Malpractice', description: 'Buying leaked papers online ("WhatsApp expo"), registering proxy candidates.', example: 'Frequently pure scams stealing students’ cash!' },
      { name: 'In-Hall Malpractice', description: 'Micro-chips, wrist-writing, phones, giraffing, swapping answer sheets.', example: 'Triggers instant script seizure and cancellation.' },
      { name: 'Post-Exam Malpractice', description: 'Bribing markers/clerks or falsifying printed result slips/certificates.', example: 'Instant NYSC/employer verification exposes forged grades!' },
    ],
    characteristics: [
      'Honest candidates arrive early with only transparent pouches, pencils, rulers, and approved calculators.',
      'Electronic smartwatches, hidden phones, and scribbled thighs breach standard exam hall rules.',
      'National exam portals verify authentic results online instantly for universities and employers.',
      'Consistent 30-minute daily revision beats panicked last-minute cramming.',
    ],
    advantages: [
      'Builds genuine technical mastery needed to survive university courses and clinical/engineering work.',
      'Gives lifelong peace of mind with zero fear of future certificate audits.',
      'Raises national global respect for Nigerian degrees and WAEC/NECO diplomas.',
    ],
    disadvantages: [
      'Cheating breeds incompetent doctors, engineers, teachers, and accountants—endangering lives.',
      'One hall’s "miracle cheating" triggers blanket result cancellation punishing honest peers too.',
      'Fake WhatsApp "expo" groups defraud desperate students of scarce pocket money.',
    ],
    table: {
      title: 'Exam Malpractice Acts vs Lawful / Civic Remedies',
      headers: ['Malpractice Act', 'Root Cause', 'Legal / Academic Penalty', 'Honest Solution'],
      rows: [
        ['Smuggling micro-chips / phones', 'Late preparation & fear of failure', 'Entire subject/all subjects cancelled', 'Follow 8-week termly revision schedule'],
        ['Hiring an impersonator', 'Lack of confidence / absentee study', 'Criminal prosecution + multi-year exam ban', 'Attend extra tutorials & mock drills early'],
        ['Bribing invigilators ("Miracle centre")', 'Desperation for shortcuts & corrupt parents', 'Centre derecognition & suspended principals', 'Choose disciplined schools with honest mocks'],
      ],
    },
    diagram: {
      title: 'Two Paths After Secondary School',
      ascii: `Path A (Cheating):  "Expo" Paper --> High Paper Grade --> Unprepared at Uni --> Expulsion / Failure\nPath B (Honest):    Daily Study  --> True Mastery     --> Confident Screening --> Lifelong Career`,
      description: 'Short-term cheating collapses at university tests and real jobs; steady honest study builds durable mastery.',
    },
    workedExamples: [
      {
        problem: 'Two days before WAEC Biology, a Telegram channel asks students to pay ₦5,000 for "guaranteed leaked answers at 2 AM". Give 3 civic and practical reasons to refuse.',
        steps: [
          'Reason 1 (Legality & Risk): Buying leaked scripts violates the Exam Malpractice Act; wrong decoy answers sold by scammers routinely make buyers fail.',
          'Reason 2 (Sleep Deprivation): Staying awake at 2 AM chasing Telegram scams wrecks memory recall for morning exams.',
          'Reason 3 (Competence): Reviewing your genuine Biology diagrams and definitions calmly yields reliable permanent marks.',
        ],
        answer: 'Refuse payment, protect sleep, and complete calm self-revision using honest textbooks.',
      },
      {
        problem: 'An SS3 student has 60 minutes daily after chores to prepare for 4 weak topics across the week. Design a distraction-free honest study cycle.',
        steps: [
          'Step 1: Assign 40 minutes to active reading + closed-book self-summary on 1 topic per evening (Mon–Thu).',
          'Step 2: Spend 20 minutes solving 5 past questions without peeking at solutions, then check answers immediately.',
          'Step 3: Use Friday/Saturday mornings for timed mixed review and ask teachers about missed steps on Monday.',
        ],
        answer: 'Consistent 40-min study + 20-min active past-paper testing daily beats last-minute panic and eliminates cheating temptation.',
      },
    ],
    keyPoints: [
      'Exam malpractice includes leakage, impersonation, collusion, smuggling notes/phones, and score alteration.',
      'Nigeria’s Examination Malpractices Act imposes heavy fines, jail terms, and certificate cancellation.',
      'Miracle centres harm society by unleashing incompetent professionals into hospitals and buildings.',
      'Modern digital result verification instantly exposes forged certificates.',
      'Steady spaced revision, past-paper practice, and honest confidence produce proud, lasting credentials.',
    ],
    topicSummary:
      'Rejecting examination malpractice protects personal integrity, stops academic fraud, and prepares truly competent Nigerian doctors, engineers, and leaders.',
    practiceQuestions: [
      { question: 'Define examination malpractice and name four distinct forms.', answer: 'Any dishonest act seeking unearned exam marks—including impersonation, smuggling micro-chips/phones, giraffing/collusion, and leaked papers.', explanation: 'All forms violate exam board regulations and Nigerian law.' },
      { question: 'Why do "miracle centres" endanger even students who did not pay bribes?', answer: 'When WAEC/NECO detects organized cheating at a centre, entire school results risk withholding or total derecognition.', explanation: 'Collective cheating damages institutional credibility.' },
      { question: 'List three serious consequences of buying leaked "expo" papers.', answer: 'Financial scam loss, result cancellation/ban if caught, and inability to pass independent university/job screenings.', explanation: 'Stolen grades never build real problem-solving ability.' },
      { question: 'How does incompetent cheating in WAEC affect public safety later?', answer: 'Unqualified graduates slip into nursing, engineering, or teaching, causing medical errors and structural collapses.', explanation: 'Real civic duty starts with honest school testing.' },
      { question: 'Mention three practical study habits that eliminate exam panic.', answer: 'Early termly timetables, active self-testing with past questions, and consulting teachers early on weak areas.', explanation: 'Preparation replaces fear with calm mastery.' },
      { question: 'State one penalty imposed by Nigeria’s Examination Malpractices Act on convicted impersonators.', answer: 'Fines and imprisonment alongside cancellation/ban from public examinations.', explanation: 'The law treats impersonation as a serious criminal fraud.' },
    ],
  },
  {
    id: 'ng-civic-t3-s6',
    levelId: 'sss',
    subjectId: 'ng-civic',
    term: 'Third Term',
    order: 23,
    title: 'Community Service & Volunteering',
    summary:
      'Meaning of community service, civic volunteering traditions in Nigeria (NYSC CDS, Red Cross, town sanitation), benefits to communities and youth CVs.',
    readMinutes: 14,
    notes: [],
    introduction:
      'Notice how quickly a street transforms when neighbours spend Saturday morning clearing blocked drains, painting a primary-school chalkboard, or coaching junior pupils to read! Community service turns polite textbook theories into visible care—proving that citizenship is NOT merely demanding what Nigeria gives you, but rolling up your sleeves to strengthen your own backyard.',
    definitions: [
      { term: 'Community Service', meaning: 'Voluntary unpaid practical action performed by individuals or groups to improve local public spaces, environment, or vulnerable neighbours.' },
      { term: 'Volunteering', meaning: 'Freely giving time, energy, or professional skill toward worthy charitable, educational, health, or civic causes without expecting salary.' },
      { term: 'NYSC CDS (Community Development Service)', meaning: 'Mandatory weekly community project programme during Nigeria’s National Youth Service Corps building schools, clinics, blood drives, and literacy.' },
      { term: 'Self-Help Project', meaning: 'Grassroots infrastructure work (boreholes, culverts, town halls) funded and built collectively by local citizens and town unions.' },
      { term: 'Empathy', meaning: 'Ability to feel genuine concern for struggling neighbours and step forward practically to ease their burden.' },
    ],
    formulas: [
      { label: 'Community Impact Equation', expression: 'Small Shared Hours  ×  Coordinated Neighbours  =  Big Visible Transformation', notes: 'Wait: Even 20 students working 2 hours equals 40 labour-hours—enough to clear a whole blocked school gutter before rainy season!' },
      { label: 'Civic Leadership Cycle', expression: 'Spot Local Problem  -->  Plan Safe Solution  -->  Mobilize Team  -->  Maintain Results', notes: 'True community projects stay clean because locals take ownership!' },
    ],
    sections: [
      {
        heading: 'Forms of Community Service in Nigerian Schools and Towns',
        paragraphs: [
          'Community service has deep African roots—from traditional age-grade path clearing and cooperative farm help ("aro/owe") to modern Red Cross blood drives, tree-planting clubs, peer tutoring for slower readers, hospital visitation, and monthly environmental sanitation.',
          'At higher level, Nigeria’s NYSC Community Development Service (CDS) sends thousands of young graduates every Thursday to drill rural boreholes, construct roadside zebra crossings, plant shade trees, and teach free computer literacy.',
        ],
      },
      {
        heading: 'Personal, Social, and Career Rewards of Volunteering',
        paragraphs: [
          'Volunteering is never wasted time: teenagers gain hands-on teamwork, budgeting, public speaking, and leadership experience that shines brightly on university scholarship essays and job CVs!',
          'Communities meanwhile enjoy lower malaria mosquitoes from cleared gutters, warmer care for lonely elders and orphanages, stronger inter-tribal friendships, and safer cleaner public parks.',
        ],
      },
    ],
    typesList: [
      { name: 'Environmental & Sanitation Service', description: 'Drainage clearing, tree planting, plastic recycling drives, solar street awareness.', example: 'Reduces urban flooding & malaria breeding pools.' },
      { name: 'Educational & Literacy Tutoring', description: 'Free weekend reading/maths clubs for primary pupils or adult literacy.', example: 'Bridges learning gaps in low-income neighbourhoods.' },
      { name: 'Health & Humanitarian Relief', description: 'Red Cross first aid, visiting orphanages/elderly homes, voluntary blood donation.', example: 'Saves critical hospital lives calmly.' },
    ],
    characteristics: [
      'Voluntary participation driven by civic compassion rather than cash wages.',
      'Requires safe teamwork tools (gloves, boots, brooms, reflective vests on roads).',
      'Fosters unity across ethnic, religious, and income backgrounds.',
      'Documents verifiable community hours and tangible measurable outcomes.',
    ],
    advantages: [
      'Beautifies local schools, markets, and drainage channels at minimal public expense.',
      'Builds real organizational, teamwork, and empathy skills in young volunteers.',
      'Strengthens neighbourhood security because neighbours know and trust one another.',
    ],
    disadvantages: [
      'Lack of basic protective gloves or waste trucks can make cleanup tiresome.',
      'One-off "photo-op volunteering" without maintenance leaves gutters blocked weeks later.',
      'Civic apathy ("let government do everything") discourages hardworking volunteers unless appreciated.',
    ],
    table: {
      title: 'School & Neighbourhood Volunteer Project Ideas',
      headers: ['Local Problem', 'Student Volunteer Action', 'Measurable Civic Outcome'],
      rows: [
        ['Plastic bottles littering compound', 'Set up colour-coded school recycling bins & weekly audit', 'Cleaner grounds & recycled craft/fundraiser cash'],
        ['Junior pupils struggling with reading', 'Organize 45-min Friday peer-reading buddies', 'Improved reading fluency & friendly mentorship'],
        ['Missing zebra crossing / faded sign', 'Partner PTA & FRSC to paint safe school crossing', 'Safer road crossing for young pupils'],
      ],
    },
    diagram: {
      title: '4-Step Student Community Project Blueprint',
      ascii: `[1. Survey Need: Ask Principal/Elders] -> [2. Plan Safety: Gloves, Time, Permissions]\n                                                       |\n[4. Sustain Habit: Monthly Check] <--- [3. Execute Together with Clear Roles]`,
      description: 'Safe permissions, protective gear, clear team tasks, and regular upkeep turn student enthusiasm into durable civic improvements.',
    },
    workedExamples: [
      {
        problem: 'A civic club of 30 students spends 2.5 hours clearing weeds and plastics along their school fence. How many total volunteer labour-hours were contributed, and what safety rule applies?',
        steps: [
          'Step 1 (Labour Hours): 30 volunteers × 2.5 hours = 75 volunteer labour-hours.',
          'Step 2 (Safety Rule): Wear sturdy closed shoes, thick work gloves, and keep sharp cutlasses/sticks away from crowded swings—disposing bagged waste into covered bins, never burning plastics nearby.',
        ],
        answer: '75 volunteer hours contributed; enforce gloves, closed shoes, safe spacing, and proper bin disposal.',
      },
      {
        problem: 'After cleaning a market drain once, traders dump nylon bags back in within three days. Suggest two permanent follow-up civic steps.',
        steps: [
          'Step 1: Place labelled refuse drums at strategic market stalls via town union/market-leader partnership.',
          'Step 2: Run polite Pidgin/local-language sensitization explaining how clogged gutters flood their own stalls and raise cholera risk.',
        ],
        answer: 'Combine waste-bin placement with trader leadership sensitization so clean habits stick permanently.',
      },
    ],
    keyPoints: [
      'Community service is unpaid voluntary work improving public welfare and local surroundings.',
      'Traditional Nigerian age-grade service and modern NYSC CDS exemplify active citizenship.',
      'Volunteering builds empathy, leadership, teamwork, and respected scholarship/job credentials.',
      'Always wear safety gear (gloves, boots) and get parental/school permission for off-campus drives.',
      'Sustainable projects pair cleanup action with community awareness and maintenance.',
    ],
    topicSummary:
      'Volunteering turns caring words into visible community upgrades while building confident, empathetic Nigerian leaders.',
    practiceQuestions: [
      { question: 'Define community service and give two Nigerian school examples.', answer: 'Voluntary unpaid work benefiting local society—such as peer tutoring for younger pupils and campus tree-planting/sanitation.', explanation: 'Students gain practical civic stewardship early.' },
      { question: 'What does NYSC CDS stand for, and what does it accomplish?', answer: 'National Youth Service Corps Community Development Service; corps members run weekly local health, literacy, and infrastructure projects nationwide.', explanation: 'It unites educated graduates with rural and urban hosts.' },
      { question: 'State three personal career benefits students gain from regular volunteering.', answer: 'Teamwork experience, proven leadership references for scholarships/jobs, and practical project budgeting skills.', explanation: 'Employers value demonstrable civic initiative.' },
      { question: 'Mention two safety precautions required during drainage or road cleanup.', answer: 'Wear thick protective gloves/closed boots and use reflective vests/cones near traffic.', explanation: 'Preventing tetanus cuts and traffic accidents is essential.' },
      { question: 'Why is community sensitization needed alongside physical drain cleaning?', answer: 'Without changing waste-dumping habits and providing bins, cleared gutters quickly clog again.', explanation: 'Education locks in lasting cleanliness.' },
      { question: 'How many total volunteer-hours do 24 scouts contribute in a 3-hour library repair drive?', answer: '24 × 3 = 72 volunteer-hours.', explanation: 'Small individual hours multiply rapidly in coordinated teams.' },
    ],
  },
  {
    id: 'ng-civic-t3-s7',
    levelId: 'sss',
    subjectId: 'ng-civic',
    term: 'Third Term',
    order: 24,
    title: 'Civic Revision & BECE/WAEC Prep',
    summary:
      'Comprehensive synthesis across Values, Nigerian Constitution, Rule of Law, Federalism, INEC, NAPTIP, NDLEA, Road Safety (FRSC), and exam essay mastery.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Success in BECE, WAEC, and NECO Civic Education demands far more than memorizing random acronyms—examiners test whether you can link Nigerian values, constitutional sections, real-life scenarios, and agency mandates cleanly into sharp, well-structured essays! This capstone synthesis pulls every thread from First, Second, and Third Term together.',
    definitions: [
      { term: 'Civic Synthesis', meaning: 'Connecting personal moral values, constitutional duties, democratic governance, and specialized protection agencies into one cohesive civic worldview.' },
      { term: 'Constitutional Supremacy', meaning: 'Section 1 rule that the 1999 Constitution overrides every conflicting state law, edict, or executive order in Nigeria.' },
      { term: 'Separation of Powers', meaning: 'Division of authority among Legislature (law-making), Executive (enforcement), and Judiciary (interpretation) reinforced by mutual checks and balances.' },
      { term: 'Social Protection Agencies', meaning: 'Specialized Nigerian statutory institutions—FRSC (roads), EFCC/ICPC (graft), NAPTIP (trafficking), NDLEA (drugs), NHRC (rights), INEC (elections).' },
      { term: 'Structured Exam Essay', meaning: 'Clear civic answer combining a precise definition first, numbered analytical points with topic headings, and relevant Nigerian examples.' },
    ],
    formulas: [
      { label: 'WAEC/BECE 15-Mark Essay Blueprint', expression: '2-Line Definition (3 marks)  +  5 Numbered Bold Points Explained with Examples (10 marks)  +  Brief Conclusion (2 marks)', notes: 'Wait: Listing 5 one-line bullets WITHOUT explaining each costs half your marks—always write 2–3 clear sentences per point!' },
      { label: 'Master Agency Map', expression: 'INEC (Votes) | NAPTIP (Trafficking) | NDLEA (Drugs) | FRSC (Highways) | EFCC/ICPC (Corruption) | NHRC (Rights)', notes: 'Know full meanings, core offences tackled, and one real-world citizen duty for every agency!' },
    ],
    sections: [
      {
        heading: 'Core Syllabus Recap: From Values to Constitutional Federalism',
        paragraphs: [
          'Term 1 anchored personal virtues: honesty, discipline, contentment, cooperation, patriotism, national symbols (Green-White-Green flag, Coat of Arms eagle/horses/shield/cactus, National Anthem & Pledge), and healthy self-control against negative peer pressure.',
          'Term 2 built legal machinery: Citizenship by Birth/Registration/Naturalization (15 years residency), Chapter IV Fundamental Human Rights, A.V. Dicey’s Rule of Law, Federal-State-Local three-tier sharing, traffic discipline under FRSC, and EFCC/ICPC anti-corruption laws.',
        ],
      },
      {
        heading: 'Mastering Scenario and Agency Questions Under Exam Conditions',
        paragraphs: [
          'Term 3 sealed democratic action: credible INEC elections via PVC & BVAS, rejecting vote-buying and apathy, FOI Act press accountability vs fake news, youth skill acquisition (NDE/SMEDAN/SAED), anti-cultism, anti-exam-malpractice, and community service.',
          'Watch carefully for similar acronyms in objective MCQs: INEC ≠ ICPC, NAPTIP ≠ NDLEA (trafficking in persons vs narcotics!), and Citizen by BIRTH ≠ Registration/Naturalization regarding dual citizenship rights.',
        ],
      },
    ],
    typesList: [
      { name: 'Acronym & Mandate Recall', description: 'Distinguishing EFCC, ICPC, NAPTIP, NDLEA, INEC, FRSC, NHRC cleanly.', example: 'NAPTIP handles human trafficking; NDLEA handles illicit drugs.' },
      { name: 'Constitutional Analysis', description: 'Applying Chapter III citizenship and Chapter IV rights to everyday disputes.', example: 'Right to fair hearing within 24–48h court arraignment limits.' },
      { name: 'Scenario Civic Problem-Solving', description: 'Choosing lawful citizen actions against cultism, fake news, bribes, and polling chaos.', example: 'Reporting extortion quietly rather than vigilante retaliation.' },
    ],
    characteristics: [
      'Definition questions reward crisp accurate keywords rather than rambling stories.',
      'Scenario essays expect naming the right agency plus concrete preventative steps.',
      'Knowing both rights AND duties balances civic essays automatically.',
      'Clean numbering and underlined subheadings make marking fast and rewarding.',
    ],
    advantages: [
      'Unified review eliminates confusion among overlapping federal agencies.',
      'Structured essay drills double writing speed and clarity inside timed exam halls.',
      'Prepares students for real adult life: tax, driving, voting, working, and guarding rights.',
    ],
    disadvantages: [
      'Mixing up NAPTIP and NDLEA or EFCC and INEC loses easy objective marks unnecessarily.',
      'Writing bullet-only answers without full sentences limits essay grades severely.',
      'Neglecting Term 1 values while over-cramming Term 3 causes blind spots in Paper 1.',
    ],
    table: {
      title: 'Quick-Check Nigerian Civic Agencies Master Table',
      headers: ['Acronym', 'Full Name', 'Focus Problem', 'Citizen Action'],
      rows: [
        ['INEC', 'Independent National Electoral Commission', 'Voter rolls & elections', 'Register once, collect PVC, vote cleanly'],
        ['NAPTIP', 'Nat. Agency for Prohibition of Trafficking in Persons', 'Human trafficking & child abuse', 'Verify travel jobs, report recruiters'],
        ['NDLEA', 'National Drug Law Enforcement Agency', 'Illicit drugs & substance abuse', 'Refuse peer pills, report peddlers'],
        ['EFCC / ICPC', 'Economic & Financial Crimes / Corrupt Practices Commissions', 'Fraud, bribery, embezzlement', 'Reject bribes, keep clean records'],
        ['FRSC', 'Federal Road Safety Corps', 'Highway crashes & traffic laws', 'Obey seatbelts, speed limits, signs'],
      ],
    },
    diagram: {
      title: 'Three Pillars of an Exemplary Nigerian Citizen',
      ascii: `      [EXEMPLARY NIGERIAN CITIZEN]\n         /          |           \\\n[PERSONAL VIRTUES] [LAW & RIGHTS] [ACTIVE DEMOCRACY]\nHonesty, Hardwork  Constitution,  PVC Voting, Skills,\nTolerance, Service Rule of Law    Anti-Cult/Malpractice`,
      description: 'Character virtues, legal literacy, and active peaceful participation unite to build a strong, prosperous Nigeria.',
    },
    workedExamples: [
      {
        problem: 'Question: "Explain FIVE ways youth empowerment can curb cultism and political thuggery in Nigeria" (15 marks). Outline a full-mark response strategy.',
        steps: [
          'Step 1 (Intro/Definition — 2 marks): Briefly define Youth Empowerment as equipping youths with practical trades, digital skills, and self-reliance.',
          'Step 2 (5 Developed Points — 10 marks): Give 5 headings—(1) Steady Honest Income, (2) Positive Mentorship & Time Structure, (3) Reduced Financial Vulnerability to Thug Sponsors, (4) High Self-Esteem Without Weapon Intimidation, (5) Creation of Peer Apprenticeships—explaining each in 2–3 crisp sentences.',
          'Step 3 (Conclusion — 3 marks): Conclude linking empowerment directly to safer schools, lower crime, and national development.',
        ],
        answer: 'Definition + 5 well-explained named headings with examples + concise conclusion captures top exam bands.',
      },
      {
        problem: 'An MCQ asks which federal agency investigates fake overseas domestic-work recruiters, offering (A) NDLEA, (B) FRSC, (C) NAPTIP, (D) INEC. Pick and justify.',
        steps: [
          'Eliminate (A) NDLEA: handles narcotics/drugs, not human smuggling.',
          'Eliminate (B) FRSC: handles highway traffic safety.',
          'Eliminate (D) INEC: runs elections.',
          'Select (C) NAPTIP: "Trafficking in Persons" directly matches illegal recruitment/exploitation of persons.',
        ],
        answer: '(C) NAPTIP.',
      },
    ],
    keyPoints: [
      'Term 1 builds character (honesty, discipline, cooperation, patriotism, national symbols).',
      'Term 2 builds constitutional order (citizenship, human rights, Rule of Law, federalism, FRSC, EFCC/ICPC).',
      'Term 3 builds civic action (INEC voting, NAPTIP, NDLEA, FOI media literacy, youth skills, anti-cult/anti-malpractice, volunteering).',
      'Explain every essay point in full sentences with clear Nigerian agency examples.',
      'True civic success lasts long after BECE/WAEC—in how honestly we live, work, and vote.',
    ],
    topicSummary:
      'Mastering Nigerian values, constitutional rights, federal agencies, and structured essay technique guarantees both top Civic Education exam grades and exemplary citizenship.',
    practiceQuestions: [
      { question: 'Differentiate the roles of EFCC/ICPC from NAPTIP and NDLEA.', answer: 'EFCC/ICPC fight financial fraud and public bribery; NAPTIP fights human trafficking; NDLEA fights illicit drugs.', explanation: 'Knowing distinct statutory mandates stops acronym mix-ups.' },
      { question: 'State A.V. Dicey’s three pillars of the Rule of Law.', answer: 'Supremacy of law, Equality before the law, and Protection of fundamental human rights.', explanation: 'No official or citizen stands above regular court justice.' },
      { question: 'How does Dual Citizenship rule under Section 28 treat Citizens by Birth vs Naturalized Citizens?', answer: 'Nigerian citizens by Birth may retain dual nationality freely, whereas Naturalized citizens generally must renounce prior non-Nigerian citizenship.', explanation: 'Birth confers permanent constitutional immunity from revocation.' },
      { question: 'Explain three ways fake social-media news threatens peaceful Nigerian elections.', answer: 'Sparks false result rumours, incites ethnic panic at collation centres, and deceives voters on polling dates or rules.', explanation: 'Always cross-check INEC and reputable newsrooms first.' },
      { question: 'Why should an essay answer define key terms before listing points?', answer: 'Examiners award dedicated definition marks upfront and it anchors the rest of your explanation cleanly.', explanation: 'Clear structure prevents drifting off-question.' },
      { question: 'Combine one First Term virtue, one Second Term constitutional duty, and one Third Term civic action.', answer: 'First Term: Honesty; Second Term: Paying lawful taxes/obeying traffic laws; Third Term: Voting cleanly with a PVC without selling votes.', explanation: 'All three terms reinforce responsible nation-building.' },
    ],
  },
];
