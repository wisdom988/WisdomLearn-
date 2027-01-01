import type { ExtraSubjectTopic } from '../../types';

export const INSURANCE_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-insurance-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-insurance',
    term: 'First Term',
    order: 1,
    title: 'Meaning of Risk & Insurance',
    summary:
      'Pure vs Speculative Risk, Peril vs Hazard (Physical & Moral Hazard), Law of Large Numbers ("Pool of Risks"), Insurable vs Uninsurable risks, and how Insurance transfers uncertainty into small predictable premiums.',
    readMinutes: 16,
    notes: [],
    introduction:
      'A single night fire inside Balogun Market or one highway truck crash can wipe out twenty years of a merchant’s savings overnight—yet few traders can lock ₦50 million idle cash inside a bedroom safe just in case! Insurance transforms terrifying uncertain catastrophe into a small affordable annual payment ("premium") shared peacefully across thousands of policyholders via the Pool of Risks.',
    definitions: [
      { term: 'Insurance', meaning: 'Legal and financial risk-transfer mechanism where an Insurer collects modest guaranteed premiums from many exposed policyholders into a common pool to indemnify (compensate) the unlucky few who suffer genuine accidental losses!' },
      { term: 'Pure Risk vs Speculative Risk', meaning: 'PURE RISK offers ONLY loss or break-even (fire, theft, death, car wreck—INSURABLE!); SPECULATIVE RISK offers chance of gain OR loss (stock-market bets, launching shops, gambling—UNINSURABLE!).' },
      { term: 'Peril vs Hazard', meaning: 'PERIL is the actual direct cause of loss (fire, flood, burglary, storm); HAZARD is any condition increasing the chance or severity of that peril striking (exposed frayed wiring = Physical Hazard; careless greed/arson = Moral Hazard!).' },
      { term: 'Insurable vs Uninsurable Risks', meaning: 'INSURABLE risks are pure, accidental, measurable financially, independent, and numerous enough for statistics; UNINSURABLE include speculative trade losses, normal wear-and-tear rust, intentional fraud, and war!' },
      { term: 'Law of Large Numbers (Risk Pooling)', meaning: 'Actuarial probability law stating that as thousands of independent cars or houses join one pool, random chaos shrinks into highly predictable annual claim averages!' },
    ],
    formulas: [
      { label: 'Core Risk Pooling Mechanism', expression: 'Many Pay Small Certain Premiums  ──▶  Common Insurance Fund  ──▶  Compensates Few Unlucky Actual Losses!', notes: 'Wait: Insurance NEVER stops fire or accidents from happening—it absorbs the FINANCIAL shock afterward!' },
      { label: 'Pure Risk Criterion Check', expression: 'Pure Risk (Loss / No-Loss ONLY) = Insurable  │  Speculative (Gain / Loss Possible) = NOT Insurable!', notes: 'Classic exam distinction: you can insure your shop building against FIRE (Pure), NOT against "bad taste losing customers" (Speculative)!' },
    ],
    sections: [
      {
        heading: 'Risk Anatomy: Pure vs Speculative & Peril vs Hazard',
        paragraphs: [
          'Human life holds constant uncertainty, yet Insurers refuse to turn into free business-bailout casinos! They distinguish rigorously between Speculative Risks (buying crypto or stocking seasonal dresses hoping for profit—never insured!) and Pure Risks (either your warehouse burns or stays intact—no profit windfall possible, strictly insurable!).',
          'Underwriters examine two risk drivers separately: the PERIL (the direct destructive event: fire flame, floodwater, highway collision) versus HAZARDS lurking silently beforehand. Physical Hazards lie inside tangible materials (wooden market shacks beside open kerosene stoves, worn bald truck tyres), whereas Moral Hazards come from human carelessness or dishonesty ("Leaving car doors unlocked because hey, insurance will pay!").',
        ],
      },
      {
        heading: 'How the Law of Large Numbers Makes Insurance Affordable',
        paragraphs: [
          'Predicting whether ONE single Lagos taxi will crash this year is pure guesswork. Predicting how many out of 100,000 insured taxis will suffer collisions across Lagos is rock-solid actuarial math! Pooling huge numbers of independent exposures spreads rare ₦20 million tragedies thinly into manageable premiums—freeing entrepreneurs to expand factories, transport fleets, and mortgages boldly instead of hoarding unproductive emergency cash.',
          'Crucially, avoid expecting insurance to cover inevitable wear-and-tear (rusting old roofs), illegal fines, or intentional self-burning—risk MUST be accidental and financially measurable.',
        ],
      },
    ],
    typesList: [
      { name: 'Five Prerequisites of Insurable Risk', description: 'Pure (no profit chance), Accidental/Fortuitous, Measurable in money, Large homogeneous pool, Non-catastrophic/independent.', example: 'Normal wearing down of shoe soles is certain, NOT accidental—hence uninsurable!' },
      { name: 'Hazard Categories', description: 'Physical Hazard (tangible dry bush, oil drums, bald tyres) vs Moral Hazard (dishonest fraud, sloppy care) vs Morale Hazard (subconscious carelessness).', example: 'Installing smoke sprinklers lowers Physical Hazard and wins cheaper premiums!' },
      { name: 'Main Insurance Branches', description: 'Life Assurance (death, endowment, annuity) vs General / Non-Life Insurance (motor, fire, marine, burglary, health).', example: '"Assurance" covers events certain to happen eventually (death); "Insurance" covers events that MAY happen (fire).' },
    ],
    characteristics: [
      'Insurance transfers financial loss—it does NOT magically prevent storms, theft, or sickness (though risk engineers advise prevention!).',
      'Only Pure, accidental, measurable risks qualify cleanly for commercial underwriting.',
      'Insurance relies scientifically on the Law of Large Numbers across wide pools—never on gambling luck.',
      'Insurance differs sharply from Gambling: gambling CREATES new speculative risk out of thin air; Insurance REDUCES pre-existing pure risk!',
    ],
    advantages: [
      'Protects families and SMEs from instant bankruptcy following fire, theft, or breadwinner death.',
      'Unlocks bank loans and mortgages cleanly because collateralized buildings carry Fire Insurance protection.',
      'Aggregates giant long-term premium reserves invested into national bonds, housing, and factories.',
    ],
    disadvantages: [
      'Dishonest inflated claims (Moral Hazard) drive up annual premiums unfairly for honest drivers.',
      'Confusing fine print exclusions or delayed claims settlement breeds public distrust.',
      'Cannot compensate priceless emotional grief of lost loved ones or irreplaceable family heirlooms.',
    ],
    table: {
      title: 'Peril vs Hazard & Pure vs Speculative Risk Comparison',
      headers: ['Concept Pair', 'Side A', 'Side B'],
      rows: [
        ['Pure vs Speculative', 'Fire, theft, car crash (Loss/No-loss -> INSURABLE)', 'Stock trading, opening cafe (Gain/Loss -> NOT Insurable)'],
        ['Peril vs Hazard', 'Direct cause of loss (Fire, Flood, Collision)', 'Risk-raising condition (Faulty wires, bald tyres, arson)'],
        ['Insurance vs Assurance', 'May or may not happen (Fire, Motor crash)', 'Bound to happen someday (Whole Life Death benefit)'],
        ['Insurance vs Gambling', 'Transfers existing pure risk for social peace', 'Manufactures artificial speculative wager'],
      ],
    },
    diagram: {
      title: 'How the Insurance Risk Pool Operates',
      ascii:
        '  10,000 Drivers × ₦25,000 Premium = ₦250,000,000 Common Insurance Pool\n' +
        '                                            │\n' +
        '      ┌─────────────────────────────────────┼────────────────────────────────────┐\n' +
        '      ▼                                     ▼                                    ▼\n' +
        '[80 Crash Claims Paid]             [Admin & Reinsurance]              [Capital Invested in Economy]',
      description: 'Many predictable tiny contributions fund catastrophic unexpected losses without bankrupting victims.',
    },
    workedExamples: [
      {
        problem: 'In a warehouse petrol-lamp fire: identify (a) the Risk Type, (b) the exact Peril, (c) one Physical Hazard, and (d) one Moral Hazard.',
        steps: [
          '(a) Risk Type: Pure Risk (warehouse either burns down or stays untouched—zero upside profit chance).',
          '(b) Direct Peril: Fire outbreak.',
          '(c) Physical Hazard: Storing leaking petrol drums beside loose wooden crates and dry cardboard!',
          '(d) Moral Hazard: Warehouse watchman intentionally disabling smoke alarms or refusing to extinguish a small spark hoping for a fat cash payout!',
        ],
        answer: 'Pure Risk; Peril = Fire; Physical Hazard = petrol stored beside dry wood; Moral Hazard = watchman carelessness/fraud.',
      },
      {
        problem: 'Explain why a Lagos entrepreneur CANNOT buy an insurance policy protecting her boutique against "losing money because customers preferred a rival’s handbag colours".',
        steps: [
          'Trade fashion losses represent SPECULATIVE RISK (opportunity for profit or market loss driven by business skill and taste), NOT a fortuitous Pure Risk!',
          'Insurers cannot underwrite normal commercial competition, or lazy managers would stop innovating completely ("extreme Moral Hazard")!',
        ],
        answer: 'Fashion/profit loss is a Speculative commercial risk, not an accidental Pure risk, and cannot be insured.',
      },
    ],
    keyPoints: [
      'Insurance pools small predictable premiums from many exposed parties to pay heavy unexpected losses of a few.',
      'Only Pure, accidental, measurable risks (fire, theft, motor, life) qualify; Speculative business bets do NOT.',
      'Peril is the direct damaging agent (fire/theft); Hazard (Physical or Moral) raises the odds or severity of damage.',
      'The Law of Large Numbers turns unpredictable single losses into reliable group statistics.',
      'Unlike Gambling, Insurance reduces real pre-existing risk and fuels business credit and investment.',
    ],
    topicSummary:
      'Understanding risk classification, perils, hazards, and statistical pooling reveals how insurance stabilizes households, banks, and trade against ruinous misfortune.',
    practiceQuestions: [
      { question: 'Distinguish sharply between Pure Risk and Speculative Risk with one example each.', answer: 'Pure Risk carries only possibility of loss or break-even and IS insurable (e.g., factory fire); Speculative Risk carries potential gain OR loss and is UNINSURABLE (e.g., buying shares on the NGX).', explanation: 'Core boundary of insurability.' },
      { question: 'Differentiate between a Peril and a Hazard using an office building fire.', answer: 'Peril is the actual destructive event (Fire), while Hazard is any risk-increasing condition (Physical: faulty exposed wiring; Moral: reckless smoking near paper archives).', explanation: 'Sprinklers cut physical hazard.' },
      { question: 'Explain the "Law of Large Numbers" in insurance underwriting.', answer: 'Statistical principle showing that as the number of insured independent exposures grows large, actual loss claims converge predictably close to statistical averages.', explanation: 'Enables accurate premium pricing.' },
      { question: 'State any four characteristics a risk must satisfy to be commercially Insurable.', answer: 'Must be Pure (no gain chance), Accidental/Fortuitous, Measurable in financial terms, and spread across a Large pool of similar exposures.', explanation: 'Excludes guaranteed normal wear-and-tear.' },
      { question: 'Contrast Physical Hazard against Moral Hazard in Motor Vehicle Insurance.', answer: 'Physical Hazard = worn brakes, bald tyres, rainy potholed roads; Moral Hazard = reckless speeding or staging fake crash damage simply because insurance covers bills.', explanation: 'Deductibles/excesses help curb Moral Hazard.' },
      { question: 'Explain why "Insurance" differs morally and economically from "Gambling".', answer: 'Gambling creates an artificial speculative wager where none existed, whereas Insurance transfers an existing unavoidable pure risk to protect financial stability.', explanation: 'Protects families rather than risking savings.' },
    ],
  },
  {
    id: 'sss-insurance-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-insurance',
    term: 'First Term',
    order: 2,
    title: 'History & Growth of Insurance in Nigeria',
    summary:
      'Ancient cooperative risk sharing (Babylonian Bottomry, Lloyd’s Coffee House marine trade), British Colonial agencies -> Royal Exchange Assurance (1921), Nigerian indigenization & NICON (1969), Insurance Act 2003 recapitalization, NIA/CIIN/NCRIB bodies, and compulsory insurances.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Long before sleek Victoria Island skyscrapers held modern insurers, ancient Mesopotamian sea merchants invented marine "Bottomry" loans, London shipowners traded cargo risks over coffee at Edward Lloyd’s 1688 Coffee House, and rural Nigerian villages pooled funeral and farm help through Esusu and Age-Grade solidarity! Tracing how 1921 British trade agencies evolved into today’s well-capitalized NAICOM-regulated Nigerian insurance market shows why trust and strong reserves keep our economy rolling.',
    definitions: [
      { term: 'Bottomry & Edward Lloyd’s Coffee House', meaning: 'Early marine insurance milestones: Babylonian/Greek merchants lent ship cash forgiven if ships sank ("Bottomry"); 1688 London mariners underwrote cargo shares on paper beneath ship names at Lloyd’s Coffee House ("Underwriters"!).' },
      { term: 'Royal Exchange Assurance (1921)', meaning: 'Recognized historically as the FIRST full commercial insurance branch office opened inside Nigeria (Lagos, 1921) to protect British palm oil, cocoa, and shipping exports.' },
      { term: 'NICON (1969) & Nigerian Re (1977)', meaning: 'National Insurance Corporation of Nigeria (NICON, founded 1969 to curb foreign capital drain and insure federal assets) and Nigeria Reinsurance Corporation (1977) building local domestic underwriting capacity!' },
      { term: 'CIIN, NIA & NCRIB', meaning: 'Key Nigerian industry pillars: CIIN (Chartered Insurance Institute of Nigeria—professional training/exams), NIA (Nigerian Insurers Association—trade voice of insurance firms), NCRIB (Nigerian Council of Registered Insurance Brokers)!' },
      { term: 'Compulsory Insurances in Nigeria', meaning: 'Statutory mandatory covers under Nigerian law: Third-Party Motor Vehicle, Group Life for Employers (≥3 staff), Builders’ Liability (structures >2 storeys), Healthcare Professional Indemnity, and Occupiers’ Liability on public buildings!' },
    ],
    formulas: [
      { label: 'Nigerian Insurance Milestone Timeline', expression: 'Pre-Colonial Esusu ─▶ Royal Exchange (1921) ─▶ First Indigenous African Ins. Co. (1958) ─▶\nNICON (1969) ─▶ NAICOM Decree (1997) ─▶ Insurance Act (2003) ─▶ Recapitalization & InsurTech Era!', notes: 'Memorize 1921 (Royal Exchange), 1969 (NICON), and 2003 (Insurance Act) cleanly for WAEC Paper 1!' },
      { label: 'Key Industry Ecosystem Trio', expression: 'NAICOM (Federal Regulator)  +  CIIN (Chartered Professionals)  +  NIA / NCRIB (Companies & Brokers)', notes: 'Wait: NAICOM regulates the entire industry; CIIN sets exams and ethics!' },
    ],
    sections: [
      {
        heading: 'From Ancient Marine Roots to Colonial Agencies in Lagos',
        paragraphs: [
          'Risk-sharing predates steel factories by millennia: Chinese river boatmen split rice bags carefully across multiple sampans so one rapid wrecked just a fraction ("spreading risk"); Babylonian Hammurabi code backed sea Bottomry contracts; and the 1666 Great Fire of London birthed Nicholas Barbon’s pioneer Fire Office. Meanwhile across traditional Nigeria, Esusu savings groups, age grades, and extended family guilds rebuilt fire-damaged huts and shared bereavement expenses long before modern cash policies.',
          'Formal modern insurance arrived alongside colonial Atlantic commerce: foreign shipping houses first used overseas London agents around 1900 until Royal Exchange Assurance opened Nigeria’s earliest resident office in 1921 (followed by Law Union & Rock, BEWAC, and others). Independence sparked indigenous growth—led by African Insurance Company (1958), NICON (1969), and Nigeria Re (1977) keeping premiums invested cleanly inside Nigeria.',
        ],
      },
      {
        heading: 'Modern Regulation, Consolidation & Compulsory Covers',
        paragraphs: [
          'Under-capitalized tiny "briefcase" insurance firms once damaged Nigerian public trust by stalling claims! Decisive reforms—the Insurance Act 2003, NAICOM strict solvency capital minimums, "No Premium, No Cover" rules (banning fake unpaid credit policies that couldn’t pay claims!), and Micro-Insurance / Takaful licensing—transformed insurers into formidable financial institutions paying multi-billion naira EndSARS, refinery, aviation, and life claims reliably.',
          'Notice five legally compulsory Nigerian covers: Motor Third-Party (Motor Vehicles Third Party Act), Group Life Assurance for workers (Pension Reform Act—3× annual emolument!), Public Buildings Occupiers’ Liability, Construction Buildings above 2 storeys, and Hospital Medical Malpractice Indemnity.',
        ],
      },
    ],
    typesList: [
      { name: 'Historical Origin Highlights', description: 'Lloyd’s Coffee House (marine "underwriting"—signing beneath ship text!), 1666 Great Fire of London (fire insurance), 1921 Royal Exchange (Nigeria’s 1st office).', example: 'The word "Underwriter" literally came from merchants signing UNDER cargo details at Lloyd’s!' },
      { name: 'Five Compulsory Nigerian Policies', description: 'Motor 3rd-Party, Group Life (≥3 employees), Public Building Occupiers’ Liability, Builders’ Liability (>2 floors), Healthcare Prof. Indemnity.', example: 'Verify fake motor papers instantly via NIID (Nigerian Insurance Industry Database) *565*11# / portal!' },
      { name: 'Major Nigerian Institutions', description: 'NAICOM (Regulator), CIIN (Exams/Charter), NIA (Insurers), NCRIB (Brokers), ILA (Loss Adjusters).', example: 'NIA built NIID to kill roadside fake motor insurance certificates!' },
    ],
    characteristics: [
      'Traditional African age-grade & Esusu mutual aid expressed identical risk-pooling solidarity long before British trade offices.',
      'Royal Exchange Assurance (1921) marks modern corporate insurance’s starting milestone inside Nigeria.',
      'Under Nigeria’s "No Premium, No Cover" law, insurance risk attaches ONLY after full premium actually reaches the insurer.',
      'Life Assurance and Non-Life General Insurance companies operate separately under NAICOM composite restrictions.',
    ],
    advantages: [
      'Recapitalization wiped out weak fly-by-night operators, lifting genuine multi-billion naira claims settlement.',
      'NIID digital verification slashes forged roadside vehicle certificates.',
      'Compulsory Group Life and Building policies shield innocent Nigerian families and workers from fatal tragedies.',
    ],
    disadvantages: [
      'Deep historical distrust from decades-old slow claim stalls still depresses Nigerian insurance penetration below ~1–2% GDP.',
      'Superstitious or fatalistic myths ("buying life insurance invites death!") hinder voluntary household uptake.',
      'Rampant inflation erodes static low sum-insured payouts rapidly unless periodically updated.',
    ],
    table: {
      title: 'Key Institutions & Historical Milestones in Nigerian Insurance',
      headers: ['Institution / Year', 'Core Identity / Role', 'Significance to Nigerian Market'],
      rows: [
        ['Lloyd’s Coffee House (1688)', 'London marine gathering hub', 'Birthed modern marine insurance & term "Underwriter"'],
        ['Royal Exchange (1921)', 'First resident office in Lagos', 'Pioneered formal corporate insurance operations in Nigeria'],
        ['NICON (1969)', 'Federal state insurer created', 'Kept huge government/energy premiums within Nigeria'],
        ['NAICOM (1997 Act)', 'National regulatory authority', 'Enforces solvency, licensing & policyholder protection'],
        ['CIIN / NIA / NCRIB', 'Institute / Companies / Brokers', 'Training exams, NIID anti-fake database & ethical broking'],
      ],
    },
    diagram: {
      title: 'Evolution of Nigerian Insurance Ecosystem',
      ascii:
        '  [Pre-1921: Esusu / Age-Grade Mutual Aid] ──▶ [1921: Foreign Branch Offices (Royal Exchange)]\n' +
        '                                                         │\n' +
        '  [Present: NAICOM Recapitalized, NIID Digital & Takaful] ◀── [1969–1977: NICON & Indigenization]',
      description: 'Formal statutory capitalization and digital NIID policing modernized colonial export offices into resilient national finance.',
    },
    workedExamples: [
      {
        problem: 'Explain the origin of the title "Underwriter" AND state why Nigerian insurance law introduced the strict "No Premium, No Cover" rule.',
        steps: [
          'Origin of "Underwriter": At Edward Lloyd’s 17th-century London Coffee House, merchants wrote their signatures and pledged risk share amounts directly UNDER the written ship-and-cargo summary on paper!',
          'Purpose of "No Premium, No Cover": Before 2013, brokers and corporate giants bought policies on endless unpaid IOUs, leaving insurers cash-starved when huge claims hit; enforcing upfront payment ensures full liquid funds back every valid claim cleanly!',
        ],
        answer: 'Signers wrote beneath cargo risks at Lloyd’s; No Premium No Cover stops unpaid credit policies so insurers remain liquid to settle real claims.',
      },
      {
        problem: 'List three Nigerian statutory Compulsory Insurance covers and explain what each protects.',
        steps: [
          '1. Motor Third-Party Insurance: Compensates injured pedestrians or damaged other vehicles hit by an insured driver.',
          '2. Group Life Assurance (Pension Act): Pays dependents at least 3× annual salary if an employee dies in active service.',
          '3. Public Building Occupiers’ Liability: Covers innocent shoppers, worshipers, or students injured by fire/collapse inside public buildings.',
        ],
        answer: 'Motor 3rd-Party (road victims), Group Life (employees’ families), Public Buildings Liability (visitors/shoppers).',
      },
    ],
    keyPoints: [
      'Traditional Esusu solidarity and ancient marine Bottomry/Lloyd’s Coffee House laid modern insurance foundations.',
      'Royal Exchange Assurance (1921) opened Nigeria’s earliest commercial insurance branch; NICON (1969) built local state scale.',
      'Key bodies include NAICOM (regulator), CIIN (professional education/charter), NIA (insurers), and NCRIB (brokers).',
      'Nigeria enforces five mandatory compulsory policies including Motor Third-Party, Group Life, and Public/Builders’ Liability.',
      '"No Premium, No Cover" ensures insurers hold paid cash reserves ready to settle honest claims fast.',
    ],
    topicSummary:
      'Tracing Nigerian insurance from colonial marine agencies through indigenization, statutory compulsory covers, and NAICOM/CIIN reform reveals how capital resilience builds public trust.',
    practiceQuestions: [
      { question: 'Name the first foreign commercial insurance office established inside Nigeria and its year.', answer: 'Royal Exchange Assurance in 1921.', explanation: 'Opened initially to underwrite British export/import cargoes.' },
      { question: 'Explain the roles of CIIN and NIA in the Nigerian insurance market.', answer: 'CIIN (Chartered Insurance Institute of Nigeria) conducts professional exams and ethics education; NIA (Nigerian Insurers Association) represents registered insurance companies and manages the NIID anti-fake portal.', explanation: 'Distinct from NAICOM the government regulator.' },
      { question: 'List any four legally Compulsory Insurances currently mandated under Nigerian statutes.', answer: 'Motor Third-Party Insurance, Employers’ Group Life Assurance, Builders’ Liability (buildings >2 storeys), Public Buildings Occupiers’ Liability, and Healthcare Professional Indemnity.', explanation: 'Enforced to protect innocent third parties.' },
      { question: 'What is the "No Premium, No Cover" rule under the Insurance Act?', answer: 'No valid insurance protection attaches unless the policyholder has paid the agreed premium in full prior to loss.', explanation: 'Ended rampant credit defaults that choked claims payouts.' },
      { question: 'State two non-modern traditional Nigerian practices that functioned like early informal risk sharing.', answer: 'Esusu rotating savings/credit clubs and village Age-Grade / clan mutual help during farm fires or bereavement.', explanation: 'Pooled communal solidarity.' },
      { question: 'How did the Great Fire of London (1666) accelerate insurance history?', answer: 'Devastating property loss prompted Nicholas Barbon to establish modern commercial Fire Insurance houses alongside fire brigades.', explanation: 'Demonstrated how crises spark formal risk pooling.' },
    ],
  },
  {
    id: 'sss-insurance-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-insurance',
    term: 'First Term',
    order: 3,
    title: 'Core Principles I: Utmost Good Faith',
    summary:
      'Uberrimae Fidei (Utmost Good Faith) vs ordinary commercial Caveat Emptor, Material Facts test, Proposer & Insurer mutual disclosure duties, Misrepresentation vs Non-Disclosure, Voidable contracts, and Facts NOT needing disclosure.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Buying groundnuts at the market follows Caveat Emptor—you squeeze the nuts yourself! Buying Life or Fire Insurance flips that rule upside down: an underwriter sitting inside an office in Marina, Lagos CANNOT see inside your chest or walk your back storage room filled with fireworks! Insurance law therefore enforces a sacred duty: Uberrimae Fidei (Utmost Good Faith), demanding total honesty from BOTH proposer and insurer.',
    definitions: [
      { term: 'Utmost Good Faith (Uberrimae Fidei)', meaning: 'Legal obligation binding BOTH proposer and insurer to volunteer ALL material facts truthfully and completely—even questions never specifically asked on the form!' },
      { term: 'Material Fact', meaning: 'ANY fact that would influence a prudent insurer’s mind when deciding whether to accept a risk, what exclusions to apply, OR what premium rate to charge!' },
      { term: 'Non-Disclosure vs Concealment', meaning: 'NON-DISCLOSURE is accidental or innocent failure to mention a material fact; CONCEALMENT is intentional secret hiding of a known danger (fraud!).' },
      { term: 'Misrepresentation (Innocent vs Fraudulent)', meaning: 'Stating something false during application: INNOCENT (mistaken age/date—contract voidable + premium refunded) vs FRAUDULENT (deliberately lying about terminal cancer or prior arson—insurer voids policy AND forfeits premium!).' },
      { term: 'Void vs Voidable Policy', meaning: 'VOID means legally nonexistent from Day 1; VOIDABLE means the wronged insurer may CHOOSE either to cancel the policy back to start ("repudiate") OR waive minor oversight and honour it!' },
    ],
    formulas: [
      { label: 'Prudent Underwriter Materiality Test', expression: 'Would a Reasonable Underwriter change Premium, Terms, or Accept/Reject if told Fact X?  ──▶  YES = MATERIAL FACT!', notes: 'Note: Proposer’s own excuse ("I didn’t think smoking or stacked petrol mattered!") fails in court if a prudent underwriter cares!' },
      { label: 'Four Exceptions NOT Needing Disclosure', expression: '1. Public Common Knowledge (Lagos floods)  │  2. Facts Diminishing Risk (Sprinklers installed)\n3. Facts Waived by Insurer  │  4. What Insurer Already Knows / Law Presumes!', notes: 'Wait: classic WAEC Insurance essay question—memorize these exact four clean exceptions!' },
    ],
    sections: [
      {
        heading: 'Why Utmost Good Faith Binds BOTH Parties Mutually',
        paragraphs: [
          'Amateurs assume Uberrimae Fidei applies solely to customers filling forms—wrong! Mutual good faith binds the INSURER just as strictly: an insurer cannot secretly issue a fire policy over an already-burned ship knowing cargo sank yesterday, deceive buyers with fake policy returns, or hide impossible warranty traps.',
          'During application ("Proposal Stage"), duty reaches sharpest intensity: proposers must declare prior rejected insurance, chronic medical conditions (diabetes, heart surgery, heavy smoking in Life policies), speeding bans (Motor), flammable chemical stock (Fire), or armed robbery history (Burglary). Under continuous renewals or mid-policy risk alterations (e.g., turning your quiet residential flat into a welding/petrol shop!), Utmost Good Faith triggers immediately AGAIN!',
        ],
      },
      {
        heading: 'Consequences of Breach & Facts Excluded from Disclosure',
        paragraphs: [
          'Breaking Utmost Good Faith makes the policy VOIDABLE at the aggrieved party’s option! For innocent honest mistakes, insurers usually cancel and refund premiums cleanly (or adjust sum insured proportionally in Age Misstatement); for deliberate fraudulent Concealment/Misrepresentation, insurers reject claims completely, keep paid premiums under fraud rules, and report criminal forgery.',
          'Equally fair, law exempts four obvious classes from disclosure: facts of common public notoriety (Nigeria has rainy season flooding or harmattan dust), facts LOWERING risk (adding burglar alarms or fire doors!), facts expressly waived on forms, and details an insurer already officially possesses.',
        ],
      },
    ],
    typesList: [
      { name: 'Four Ways Breaches Occur', description: 'Innocent Non-Disclosure, Fraudulent Concealment, Innocent Misrepresentation, Fraudulent Misrepresentation.', example: 'Only genuine Fraud allows keeping premiums cleanly upon policy voidance.' },
      { name: 'High-Priority Material Facts Examples', description: 'Medical surgery history (Life), Driving convictions/engine mods (Motor), Hazardous petrol/gas storage (Fire), Prior insurer cancellations (All!).', example: '"Have you ever been declined insurance before?" is ALWAYS material!' },
      { name: 'Insurer Mutual Duties', description: 'Disclose true coverage limits/exclusions clearly, never accept premiums on impossible/already-lost risks, settle fair claims cleanly.', example: 'Selling void coverage knowingly violates Uberrimae Fidei too!' },
    ],
    characteristics: [
      'Goes vastly further than ordinary commercial sales honesty—requires volunteering unasked material truths.',
      'Reciprocal duty applying equally to BOTH proposer/insured AND insurance company/agents.',
      'Duty applies sharply at initial Proposal, during Risk Alterations mid-term, and upon Annual Renewals.',
      'Materiality is judged objectively by what a prudent Underwriter would care about—not the applicant’s personal guess.',
    ],
    advantages: [
      'Lets underwriters calculate fair honest premiums matched accurately to true risk exposure.',
      'Keeps honest low-risk drivers/homeowners from silently subsidizing reckless dishonest fraudsters.',
      'Protects buyers equally from tricky ambiguous insurer policies.',
    ],
    disadvantages: [
      'Strict common-law rules historically let harsh insurers avoid giant claims over tiny trivial medical omissions unrelated to actual death cause!',
      'Dense ambiguous Proposal questions confuse laypersons into accidental innocent non-disclosure.',
      'Mid-term notification duties catch busy small business owners off guard when adding temporary machines.',
    ],
    table: {
      title: 'Innocent vs Fraudulent Breach of Utmost Good Faith',
      headers: ['Breach Type', 'Proposer Intent', 'Legal Effect on Policy & Claim', 'What Happens to Paid Premium?'],
      rows: [
        ['Innocent Non-Disclosure / Misrep.', 'Honest oversight or genuine mistake', 'Voidable by insurer (claim may be declined)', 'Usually refunded to proposer if voided'],
        ['Fraudulent Concealment / Lie', 'Deliberate lie/hiding to cheat rate', 'Policy voided ab initio (from start); claim rejected', 'Insurer retains premium + potential prosecution'],
        ['Risk Alteration Mid-Term Unreported', 'Changed quiet office into paint workshop', 'Insurer may decline fire claim from hazard', 'Handled per material change clause'],
      ],
    },
    diagram: {
      title: 'Decision Tree Testing Uberrimae Fidei Compliance',
      ascii:
        '[Fact Known to Proposer] ──▶ [Does a Prudent Underwriter Care?] ──NO──▶ Not Material (OK)\n' +
        '                                       │\n' +
        '                                      YES\n' +
        '                                       ▼\n' +
        '               [Is it Common Knowledge / Lowers Risk / Waived?] ──YES──▶ Exempt!\n' +
        '                                       │\n' +
        '                                      NO ──▶ MUST DISCLOSE TRUTHFULLY OR POLICY VOIDABLE!',
      description: 'Testing objective materiality against statutory exemptions isolates exactly which facts applicants must reveal.',
    },
    workedExamples: [
      {
        problem: 'Mr. Bala insures his "quiet tailoring shop" against fire without telling the insurer that he secretly stores 600 litres of black-market petrol drums in the back corner—and two months later a petrol fire guts the building! Meanwhile, Mrs. Ada omits mentioning she installed expensive automatic smoke sprinklers on her office ceiling. Decide BOTH cases under Uberrimae Fidei!',
        steps: [
          'Mr. Bala (600L Petrol): Violated Utmost Good Faith via fraudulent Concealment of a massive Physical Hazard (Material Fact)! The insurer cleanly voids the fire policy, rejects his entire claim, and forfeits premiums!',
          'Mrs. Ada (Automatic Sprinklers): Sprinklers DIMINISH fire risk—falling squarely under the statutory Exceptions not requiring disclosure! Her fire cover stays 100% VALID (and she might even ask for a discount!).',
        ],
        answer: 'Mr. Bala’s claim fails cleanly (fraudulent material concealment); Mrs. Ada’s policy stays valid (risk-reducing sprinkler exception).',
      },
      {
        problem: 'Give two distinct ways an INSURANCE COMPANY itself could breach Utmost Good Faith toward a policyholder.',
        steps: [
          '1. Accepting a marine hull premium while secretly knowing from port cables that the ship already sank safely yesterday.',
          '2. Making untrue deceptive statements about guaranteed policy dividends/tax breaks or hiding critical standard exclusions during sales.',
        ],
        answer: 'Accepting premiums on an already-known loss or misrepresenting policy benefits/coverage terms.',
      },
    ],
    keyPoints: [
      'Utmost Good Faith (Uberrimae Fidei) binds BOTH insurer and insured to complete truthful disclosure of all Material Facts.',
      'A Material Fact is anything influencing a prudent underwriter’s acceptance decision or premium rate.',
      'Distinguish innocent Non-Disclosure (voidable + refundable) from intentional Fraudulent Concealment (claim rejected + premium forfeited).',
      'Four exemptions NOT needing disclosure: Common knowledge, Risk-lowering safety measures, Waived questions, and Facts already known.',
      'Duty renews freshly upon policy renewal and whenever risk usage changes mid-term!',
    ],
    topicSummary:
      'Mutual honesty under Uberrimae Fidei empowers accurate risk pricing, prevents moral fraud, and keeps insurance contracts enforceable for both honest buyers and underwriters.',
    practiceQuestions: [
      { question: 'Define the Latin principle "Uberrimae Fidei" and explain why insurance requires it instead of Caveat Emptor.', answer: 'Utmost Good Faith obligating both insurer and proposer to disclose all Material Facts truthfully; essential because underwriters rely heavily on hidden personal medical/hazard details invisible from outside inspection.', explanation: 'Protects risk-pool fairness.' },
      { question: 'State the legal test determining whether a given fact counts as a "Material Fact".', answer: 'Any fact that would influence the judgment of a prudent, reasonable insurer in deciding whether to accept the risk, set special terms, or fix the premium.', explanation: 'Tested objectively rather than by applicant opinion.' },
      { question: 'List all four categories of facts a proposer is NOT legally required to disclose.', answer: '1. Facts of public common knowledge; 2. Facts diminishing/lowering the risk; 3. Facts waived by the insurer; 4. Facts the insurer already knows or is presumed to know.', explanation: 'Fair statutory balance.' },
      { question: 'Distinguish between Innocent Misrepresentation and Fraudulent Concealment.', answer: 'Innocent misrepresentation is an honest mistaken false statement (policy voidable, premium returned); Fraudulent concealment intentionally hides a vital danger (claim voided, premium kept).', explanation: 'Intent controls premium refund.' },
      { question: 'When during the life of a policy does the duty of Utmost Good Faith apply?', answer: 'Strictly during initial Proposal negotiations, whenever mid-term risk changes alter hazards, and upon annual Policy Renewal!', explanation: 'Continuous contracts skip full renewal checks (e.g., Life).' },
      { question: 'Give one concrete example of how a proposer could breach Utmost Good Faith on a (a) Motor form and (b) Life Assurance form.', answer: '(a) Motor: hiding prior DUI convictions or commercial dispatch use under private-car rates; (b) Life: hiding diagnosed heart disease or recent hospital surgery.', explanation: 'Both distort expected claim frequency severely.' },
    ],
  },
  {
    id: 'sss-insurance-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-insurance',
    term: 'First Term',
    order: 4,
    title: 'Core Principles II: Insurable Interest',
    summary:
      'Legal definition of Insurable Interest (preventing gambling & murder/arson hazards), Essential Legal Elements, WHEN Insurable Interest must exist (Life: inception ONLY! vs Marine: loss ONLY! vs Property/Motor: BOTH inception & loss!), and automatic family/business relationships.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Can a stranger buy a ₦50 million Fire policy on a billionaire’s Lagos mansion—hoping loudly it burns down next week—or buy a Life Assurance payout on a total stranger down the street? NEVER! Law bans gambling contracts and sinister arson/murder temptations strictly through the principle of Insurable Interest: you may ONLY insure property or lives where YOU personally suffer genuine legal financial loss if disaster strikes!',
    definitions: [
      { term: 'Insurable Interest', meaning: 'Legal right to insure arising from a recognized financial relationship between the insured and the insured object/person—such that you BENEFIT from its safety and SUFFER direct financial loss if it is damaged or dies!' },
      { term: 'Wager Policy (Gambling Contract)', meaning: 'Illegal null-and-void contract taken out where the buyer holds ZERO true financial stake in the subject matter—unenforceable in Nigerian and English law!' },
      { term: 'Timing Rule in Life Assurance', meaning: 'Insurable Interest MUST exist strictly at POLICY INCEPTION (application time)—NOT necessarily at death! (Wait: a divorced spouse can still collect on an existing ex-spouse Life policy started legitimately during marriage!)' },
      { term: 'Timing Rule in Property / Motor / Fire', meaning: 'Insurable Interest MUST exist BOTH at POLICY INCEPTION AND AT THE EXACT MOMENT OF LOSS! Selling your car cancels your motor cover immediately!' },
      { term: 'Timing Rule in Marine Cargo', meaning: 'Unique exception: Insurable Interest need ONLY exist AT THE TIME OF LOSS (because international export ships frequently change cargo buyers mid-ocean under CIF contracts!).' },
    ],
    formulas: [
      { label: 'CRITICAL Timing Matrix ("When Must Interest Exist?")', expression: 'Life Assurance ──▶ At INCEPTION Only!\nProperty / Fire / Motor ──▶ At INCEPTION AND At LOSS!\nMarine Cargo ──▶ At LOSS Only!', notes: 'HIGHEST-FREQUENCY WAEC Insurance exam trap! Memorize those 3 timing rules cold!' },
      { label: 'Three Essentials of Valid Insurable Interest', expression: '1. Physical Property / Life / Liability Exists  +  2. Recognized Legal Relationship  +  3. Financial Gain if Safe / Loss if Destroyed!', notes: 'Sentimental heartbreak over a neighbour’s puppy WITHOUT financial legal ownership does NOT create Insurable Interest!' },
    ],
    sections: [
      {
        heading: 'Why Insurable Interest Exists & Who Holds Automatic Ties',
        paragraphs: [
          'Two vital social shields anchor Insurable Interest: (1) curbing Moral Hazard (nobody should gain cash profit by burning someone else’s warehouse or poisoning strangers!), and (2) separating honorable risk protection from illegal gambling wagers.',
          'Check classic Nigerian family and business ties: Every adult holds UNLIMITED insurable interest in their OWN life AND on their legal SPOUSE’S life (husband <-> wife mutually!). A Creditor holds interest on a Debtor’s life strictly UP TO loan value + interest; an Employer holds interest on a irreplaceable Key Manager’s life; a Warehouse Keeper/Bailee holds interest on stored customer goods; and a Mortgage Bank holds interest on a mortgaged house—whereas a sibling, uncle, or adult child normally holds ZERO automatic insurable interest on an uncle’s life unless financially dependent legally or contracting education debts!',
        ],
      },
      {
        heading: 'Mastering the Timing Distinction Across Life, Property & Marine',
        paragraphs: [
          'Pay extreme attention to timing differences across policies: in Fire, Motor, and Burglary policies, you MUST have ownership/bailee stake when signing AND still hold stake when fire hits! If Chief Obi sells his Toyota Camry to Mr. Musa on Tuesday morning and Mr. Musa crashes on Tuesday night, Chief Obi collects NOTHING because Obi suffered zero financial loss once paid (and insurance policies are strictly personal—they don’t jump cars automatically without insurer consent!).',
          'Conversely, Life Assurance operates as a long-term investment/protection contract: once valid Insurable Interest existed on application day (e.g., marriage, bank loan), subsequent divorce or loan repayment does NOT void the original Life policy! And Marine Cargo lets importers insure arriving shipments under CIF terms before legal ship ownership finalizes, requiring interest strictly when ocean loss strikes.',
        ],
      },
    ],
    typesList: [
      { name: 'Unlimited Automatic Interests', description: 'Own life (unlimited), Spouse’s life (Husband on Wife / Wife on Husband—unlimited!).', example: 'One cannot buy ₦100M life policy on a casual friend without financial tie.' },
      { name: 'Limited Pecuniary Business Interests', description: 'Creditor on Debtor (capped at debt!), Employer on Key Employee (salary/profit value), Partner on Business Partner, Bailee on held cargo.', example: 'Dry-cleaners hold legal liability/interest in customers’ expensive suits inside their shop.' },
      { name: 'Property Interest Holders', description: 'Full Legal Owners, Joint Co-Owners, Tenants responsible for rent/repairs, Mortgage Banks (lenders).', example: 'Both landlord AND responsible shop tenant hold valid interest in the same store!' },
    ],
    characteristics: [
      'Financial (pecuniary) legal stake is mandatory—mere emotional affection without financial stake creates ZERO Insurable Interest.',
      'Policies lacking required Insurable Interest are legally VOID wagering contracts.',
      'Timing varies strictly by class: Life (Inception), Marine (Loss), General Property/Motor (BOTH Inception & Loss).',
      'Property insurance covers the OWNER’S financial interest—NOT the bare bricks independently—hence cannot transfer silently on car sale without insurer consent!',
    ],
    advantages: [
      'Eliminates sinister gambling and murderous/arson financial incentives across society cleanly.',
      'Allows commercial landlords, tenants, bailees, and mortgage banks to protect shared business stakes smoothly.',
      'Protects legitimate divorced or repaid Life Assurance contracts from unfair retroactive cancellation.',
    ],
    disadvantages: [
      'Rigid strict ties sometimes block adult siblings or parents wanting straightforward modest family burial protection unless structured through the life owner’s own policy!',
      'Buyers selling cars/houses frequently forget transferring or cancelling motor policies immediately, risking gaps.',
      'Miscalculating Creditor-on-Debtor caps causes disputes if debt drops below policy size.',
    ],
    table: {
      title: 'Insurable Interest Timing & Relationship Rules Summary',
      headers: ['Policy Class / Relationship', 'When Interest MUST Exist', 'Valid Limit / Crucial Example'],
      rows: [
        ['Life Assurance (Own / Spouse)', 'At INCEPTION Only', 'Unlimited; remains payable even after later divorce!'],
        ['Creditor on Debtor’s Life', 'At INCEPTION Only', 'Limited strictly to outstanding debt + interest at inception'],
        ['Fire / Motor / Burglary', 'At INCEPTION AND At LOSS', 'Capped at real loss value; expires instantly if sold!'],
        ['Marine Cargo', 'At TIME OF LOSS Only', 'Covers mid-voyage ocean cargo sales cleanly'],
        ['Parent on Child / Brother on Brother', 'Strict Pecuniary Rule (often NONE!)', 'Child must insure own life or prove real financial dependency'],
      ],
    },
    diagram: {
      title: 'Comparing Timing Across Life, Motor/Fire & Marine Policies',
      ascii:
        'Timeline:      [POLICY INCEPTION] ══════════════════════════▶ [MOMENT OF LOSS]\n' +
        'Life:               ✔ MUST EXIST                                (May have ended!)\n' +
        'Fire / Motor:       ✔ MUST EXIST               +               ✔ MUST EXIST!\n' +
        'Marine Cargo:       (Not needed yet)                           ✔ MUST EXIST!',
      description: 'Three distinct timing checkpoints settle almost every classic Insurable Interest legal scenario.',
    },
    workedExamples: [
      {
        problem: 'Rule cleanly on each scenario using Insurable Interest timing: (a) Tunde takes a ₦10M Life policy on his wife’s life; 4 years later they divorce, and 2 years after divorce she sadly dies while Tunde kept paying premiums faithfully. Can Tunde claim? (b) Tunde insures his Hilux van for 1 year, sells and hands keys + money over to Ada in Month 5, and Ada wrecks it in Month 7. Can Tunde claim under his van policy?',
        steps: [
          '(a) Life Assurance Timing = INCEPTION ONLY! Tunde and his wife were legally married when signing inception, so valid Insurable Interest existed at Day 1—later divorce does NOT invalidate it -> YES, Tunde collects cleanly!',
          '(b) Motor Property Timing = BOTH INCEPTION AND LOSS! Once Tunde sold the Hilux in Month 5 and collected full price, he lost ALL ownership and financial stake -> AT MONTH 7 LOSS, Tunde had ZERO Insurable Interest (no financial loss suffered!) -> NO, claim fails completely!',
        ],
        answer: '(a) YES—Life needs interest strictly at Inception; (b) NO—Motor needs interest at BOTH Inception and Loss (ended upon sale).',
      },
      {
        problem: 'Can a commercial bank insure the factory building of a borrower to whom it lent ₦80 million? Explain up to what maximum stake.',
        steps: [
          'Yes! Under recognized financial/mortgage relationship rules, the Mortgagee Bank suffers direct monetary collapse if that factory burns uninsured.',
          'Its Insurable Interest sits capped legitimately at its outstanding debt stake (₦80 million loan principal + accrued interest)!',
        ],
        answer: 'Yes, Mortgage Lenders hold legitimate Insurable Interest capped at the outstanding loan balance + interest.',
      },
    ],
    keyPoints: [
      'Insurable Interest ensures the insured legally benefits from preservation and suffers financial loss upon damage/death.',
      'Prevents illegal wagering policies and protects human lives/property from intentional arson or homicide.',
      'CRITICAL TIMING RULE: Life (Inception only), Property/Fire/Motor (BOTH Inception & Loss), Marine Cargo (Time of Loss only).',
      'Spouses hold unlimited mutual interest; Creditors/Bailees/Tenants hold recognized pecuniary interest up to financial exposure.',
      'Property insurance stays attached to the insured owner’s financial interest—never transferred automatically on sale without insurer consent!',
    ],
    topicSummary:
      'Insurable Interest distinguishes valid financial protection from unlawful wagers through clear pecuniary relationships and class-specific timing checkpoints.',
    practiceQuestions: [
      { question: 'Define Insurable Interest and state its two vital purposes in Insurance Law.', answer: 'A legal financial relationship making the insured gain from an asset’s survival and lose financially from its destruction; prevents illegal gambling and stops deliberate destruction/murder hazards.', explanation: 'Protects society and pool solvency.' },
      { question: 'State EXACTLY when Insurable Interest must exist for: (a) Life Assurance, (b) Motor/Fire Insurance, and (c) Marine Cargo Insurance.', answer: '(a) Life: At inception ONLY; (b) Motor/Fire: BOTH at inception AND at the time of loss; (c) Marine Cargo: At the time of loss ONLY.', explanation: 'Essential exam timing triad.' },
      { question: 'A bank lends Emeka ₦20 million on a Life-backed loan and buys a ₦20M Life policy on Emeka. Three years later Emeka finishes paying back all ₦20M, and dies 6 months later. Can the bank legally claim on that policy?', answer: 'Yes! Because Insurable Interest in Life Assurance is required solely at Inception (when the debt existed), repaying the debt does not invalidate an originally valid Life policy.', explanation: 'Though ethically banks often assign/cancel paid credit policies.' },
      { question: 'List three individuals or businesses—besides the outright legal owner—that hold valid Insurable Interest in a rented shop building.', answer: 'A Mortgage Bank lender, a Tenant legally bound by lease to repair damage, and a Bailee/Dry-cleaner holding customers’ expensive clothing inside!', explanation: 'All suffer direct legal monetary loss if fire strikes.' },
      { question: 'Why are "Wager Policies" strictly unenforceable in court?', answer: 'A Wager Policy lacks any genuine financial stake in the insured property or life, converting risk protection into illegal gambling and tempting sabotage.', explanation: 'Void under statute.' },
      { question: 'If Chief Ade sells his insured truck on Monday and forgets to notify his insurer before the new buyer crashes on Wednesday, can Chief Ade collect?', answer: 'No—Chief Ade lost all Insurable Interest upon transferring ownership/payment Monday, and the new buyer has no contract with the insurer unless endorsed!', explanation: 'New owners MUST buy fresh cover.' },
    ],
  },
  {
    id: 'sss-insurance-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-insurance',
    term: 'First Term',
    order: 5,
    title: 'Core Principles III: Indemnity & Subrogation',
    summary:
      'Indemnity ("place back in the same financial shoes—NO profit!"), Four Indemnity Settlement Methods (Cash, Repair, Replacement, Reinstatement), Average Clause under-insurance penalty formula, Excess vs Franchise, Agreed Value/New-for-Old exceptions, and Subrogation ("stepping into insured’s legal shoes").',
    readMinutes: 18,
    notes: [],
    introduction:
      'If a 6-year-old car worth ₦4 million burns completely, should insurance hand you ₦10 million so you profit ₦6 million cleanly off disasters? Never! That would turn crashes into lucrative hobbies! Two tight interlocking principles stop double-profiting cleanly: INDEMNITY caps your payout strictly at exact pre-loss financial worth (and penalizes sneaky Under-Insurance via the Average Clause!), while SUBROGATION transfers your right to sue guilty third parties straight onto the insurer once paid!',
    definitions: [
      { term: 'Indemnity', meaning: 'Restoring the insured EXACTLY to the same financial position enjoyed immediately BEFORE the loss—NEVER allowing profit from a claim! (Note: Life & Personal Accident are NOT contracts of indemnity—human life has no market price cap!)' },
      { term: 'Subrogation', meaning: 'Corollary of Indemnity empowering the insurer—AFTER fully paying the insured’s claim—to "step into the insured’s legal shoes" and recover that money by suing negligent third parties OR keeping salvaged scrap!' },
      { term: 'Average Clause (Under-Insurance Penalty)', meaning: 'Pro-rata claim cut penalizing owners who deliberately under-insure property cheaply (`Payout = [Sum Insured ÷ True Full Value] × Actual Loss`!)—forcing buyers to insure full realistic market worth!' },
      { term: 'Excess vs Franchise', meaning: 'EXCESS (Deductible): fixed initial slice (say first ₦50,000) the insured ALWAYS pays on EVERY claim, slashing nuisance small claims; FRANCHISE: minimum threshold where claims BELOW it pay ₦0, yet once exceeded the insurer pays 100%!' },
      { term: 'Four Methods of Providing Indemnity', meaning: '1. Cash Payout; 2. Repair (insurer-approved workshop); 3. Replacement (brand-new laptop/windscreen swap); 4. Reinstatement (rebuilding a burnt commercial warehouse physically!).' },
    ],
    formulas: [
      { label: 'Average Clause (Under-Insurance) Formula', expression: 'Claim Payable = (Sum Insured ÷ True Total Market Value) × Actual Loss!\nWait: NEVER pay MORE than Sum Insured itself, and if Sum Insured ≥ Full Value, Average Clause drops away!', notes: 'Insuring a ₦20M house for only ₦10M (50%!) makes you YOUR OWN 50% CO-INSURER on EVERY partial ₦4M roof fire (getting only ₦2M!!).' },
      { label: 'Excess vs Franchise Numeric Test', expression: 'With ₦50,000 Threshold on a ₦120,000 Repair:\n  • Under EXCESS: Insurer pays ₦120,000 − ₦50,000 = ₦70,000!\n  • Under FRANCHISE: Since ₦120k > ₦50k, Insurer pays FULL ₦120,000!', notes: 'Wait: if repair was just ₦40,000 (< ₦50k), BOTH Excess and Franchise pay ₦0!' },
    ],
    sections: [
      {
        heading: 'How Indemnity Works, Life Exceptions & The Average Clause',
        paragraphs: [
          'Property, Fire, Marine, and Liability policies strictly enforce Indemnity: if fire destroys stock valued at ₦3M today inside a shop insured up to ₦5M, you collect strictly ₦3M actual loss—not the ₦5M maximum limit! Remember two classic EXCEPTIONS outside strict Indemnity: Life Assurance and Personal Accident policies are Benefit Contracts (no money can measure human life cleanly, so multiple valid Life sums all pay in full!), plus Agreed-Value vintage art/ship policies and New-for-Old household replacement endorsements.',
          'Meanwhile, cheeky owners sometimes insure a ₦40M supermarket for just ₦10M assuming fires only burn 25% anyway ("under-insuring for tiny premiums"). Fire policies insert the AVERAGE CLAUSE: paying ONLY `(10M ÷ 40M) = 1/4` of ANY partial fire loss! And insurers choose whether to indemnify via Cash, Repair (blocking inflated garage bills!), direct Replacement, or Reinstatement.',
        ],
      },
      {
        heading: 'Subrogation & Salvage Rights Preventing Double Recovery',
        paragraphs: [
          'Imagine a reckless tanker truck slams into your parked ₦8M insured shop wall! After paying your ₦8M claim swiftly, Subrogation forbids you from STILL suing the tanker company to pocket a SECOND ₦8M (turning ₦8M disaster into ₦16M windfall profit!). Instead, Subrogation passes your exact legal suing rights—AND title to any burnt scrap ("Salvage" worth say ₦500k)—cleanly to your insurer so THEY sue the tanker owner!',
          'Remember two sharp rules on Subrogation: (1) It CANNOT apply until AFTER the insurer settles your indemnity claim (though policies add contract wording helping investigate earlier); and (2) It NEVER applies to Life or Personal Accident policies (a widow collecting Life Assurance CAN STILL sue the drunk driver for wrongful death!).',
        ],
      },
    ],
    typesList: [
      { name: 'Four Settlement Methods', description: 'Cash Cheque/Transfer, Garage Repair, Direct Replacement (glass/phones), Physical Reinstatement (rebuilding arson-suspect structures!).', example: 'Reinstatement stops dishonest owners from torching hard-to-sell old warehouses for liquid cash!' },
      { name: 'Three Main Indemnity Modifiers', description: 'Average Clause (penalizes under-insurance), Policy Excess (deductible), Policy Franchise (threshold).', example: 'Excess knocks out petty ₦15,000 scratch claims whose admin cost exceeds the repair!' },
      { name: 'What Subrogation Transfers', description: 'Legal tort/contract claims against negligent third parties + Scrap Salvage proceeds after full total-loss payment.', example: 'Keeps final industry premiums lower when negligent causes repay claims!' },
    ],
    characteristics: [
      'Indemnity puts the insured back in the exact same pre-loss financial state—no profit, no betterment.',
      'Life Assurance and Personal Accident policies are NOT contracts of Indemnity (hence Subrogation and Contribution do NOT apply to Life!).',
      'Under-insuring property triggers the pro-rata Average Clause cut even on tiny partial losses.',
      'Subrogation arises strictly as a natural consequence of Indemnity after claim settlement—preventing double recovery.',
    ],
    advantages: [
      'Indemnity eliminates profit temptation behind deliberate arson and staged car wrecks.',
      'Average Clause ensures pool equity—no cheapskate under-insures 10% value expecting 100% partial bailouts.',
      'Subrogation forces genuinely negligent third-party wreckers/trucks to repay society instead of raising everyone’s premiums.',
    ],
    disadvantages: [
      'Depreciation ("wear-and-tear deduction") on cash settlements frustrates owners replacing worn 5-year-old sofas with expensive new store prices unless New-for-Old cover exists!',
      'Inflation between policy inception and loss triggers painful surprise Average Clause cuts unless Sum Insured updates yearly.',
      'Workshop repair delays under insurer repair garages occasionally frustrate impatient drivers.',
    ],
    table: {
      title: 'Indemnity vs Subrogation vs Life Policy Contrast',
      headers: ['Rule / Question', 'Property / Fire / Motor', 'Life & Personal Accident'],
      rows: [
        ['Is It Strictly Indemnity?', 'YES — strict pre-loss cap, zero profit', 'NO — Benefit Contract (fixed agreed sum)'],
        ['Average Clause Applies?', 'YES — pro-rata cut if Sum Insured < True Value', 'NO — full Sum Assured paid regardless of wealth'],
        ['Subrogation Applies?', 'YES — insurer sues third party & takes salvage', 'NO — family keeps Life payout AND may sue negligent killer!'],
        ['Policy Excess / Franchise?', 'Common to filter small frequent claims', 'Not normally applied on death claims'],
      ],
    },
    diagram: {
      title: 'How Subrogation Prevents Double Profit After Third-Party Crash',
      ascii:
        '  [Negligent Truck Wrecks Shop (₦6M Loss)] ──▶ [Insurer Pays Shop Owner ₦6M Indemnity]\n' +
        '                                                            │\n' +
        '     (Shop Owner Stops Here: Exact Pre-Loss! ✔)            │ SUBROGATION STEPS IN!\n' +
        '                                                            ▼\n' +
        '                                              [Insurer Sues Truck Owner to Recover ₦6M!]',
      description: 'Subrogation keeps the victim whole at ₦6M while holding the truly negligent wrongdoer financially accountable.',
    },
    workedExamples: [
      {
        problem: 'A merchant’s store carries inventory worth ₦20,000,000, yet to save money he buys a Fire Policy with Sum Insured of only ₦12,000,000 (carrying an Average Clause and a ₦200,000 Excess). A partial fire causes ₦5,000,000 proven stock damage. Calculate the EXACT claim payout!',
        steps: [
          'Step 1 — Check Average Clause: Sum Insured (₦12M) < True Full Value (₦20M), so Average Clause triggers!',
          'Pro-Rata Share = (₦12,000,000 ÷ ₦20,000,000) × ₦5,000,000 = 0.60 × ₦5,000,000 = ₦3,000,000!',
          'Step 2 — Apply Policy Excess (deductible borne by insured): ₦3,000,000 − ₦200,000 = ₦2,800,000!',
          '(Note: He suffers ₦2.2M out-of-pocket self-insured loss because he under-insured 40% of real store worth!)',
        ],
        answer: 'Insurer pays ₦2,800,000 (after 60% Average Clause cut and ₦200,000 Excess).',
      },
      {
        problem: 'Drunk driver Dan slams into Tolu’s comprehensively insured car causing ₦3.2M repair damage. After Tolu’s insurer repairs the car fully for ₦3.2M, Dan’s rich uncle quietly offers Tolu ₦2.0M cash to drop police charges. Can Tolu keep that ₦2.0M personally? Explain cleanly.',
        steps: [
          'NO! Because Motor Comprehensive is strictly a contract of Indemnity backed by SUBROGATION!',
          'Once Tolu received ₦3.2M full repair indemnity, all recovery rights against Dan passed exclusively to Tolu’s insurer—pocketing ₦2.0M extra would earn Tolu ₦5.2M profit on a ₦3.2M crash, violating Indemnity and Subrogation!',
        ],
        answer: 'No—under Subrogation, any third-party recovery belongs strictly to the insurer who already indemnified Tolu.',
      },
    ],
    keyPoints: [
      'Indemnity restores policyholders strictly to exact financial value before loss—blocking disaster profit.',
      'Life Assurance and Personal Accident policies sit outside Indemnity (benefit policies with no market cap).',
      'Insurers discharge indemnity via Cash Payment, Repair, Replacement, or Physical Reinstatement.',
      'Average Clause cuts under-insured partial losses proportionally: (Sum Insured ÷ Full Value) × Loss.',
      'Subrogation lets an indemnifying insurer pursue negligent third parties and take salvaged scrap, preventing double payouts.',
    ],
    topicSummary:
      'Indemnity, the Average Clause, Excess/Franchise filters, and Subrogation work together to prevent unjust disaster enrichment while keeping premiums equitable.',
    practiceQuestions: [
      { question: 'Define the Principle of Indemnity and name two insurance classes that are NOT contracts of indemnity.', answer: 'Restoring the insured strictly to the same pre-loss financial position with zero profit; Life Assurance and Personal Accident Insurance are NOT contracts of indemnity.', explanation: 'Human life cannot be priced like bricks.' },
      { question: 'Compute the claim payable on a ₦3,000,000 fire damage if a factory worth ₦15,000,000 was under-insured for ₦10,000,000 under an Average Clause.', answer: '₦2,000,000.', explanation: '(10M ÷ 15M) × 3M = (2/3) × 3M = ₦2,000,000.' },
      { question: 'List all four methods an insurer may use to settle an Indemnity claim.', answer: '1. Cash Payment, 2. Repair, 3. Replacement, and 4. Reinstatement.', explanation: 'Insurer retains option to pick cheapest/safest path.' },
      { question: 'Explain Subrogation and why it is called a direct corollary of Indemnity.', answer: 'Right of an insurer after paying full indemnity to step into the insured’s shoes and sue liable third parties (or claim salvage); strictly prevents double recovery above Indemnity.', explanation: 'Absent in Life Assurance.' },
      { question: 'Contrast a ₦100,000 Policy Excess against a ₦100,000 Franchise on a valid ₦350,000 repair bill.', answer: 'Under Excess, the insurer deducts the first ₦100k and pays ₦250,000; under Franchise, since ₦350k exceeds the ₦100k hurdle, the insurer pays the FULL ₦350,000!', explanation: 'Both pay ₦0 on tiny claims ≤ ₦100k.' },
      { question: 'Why might a Fire insurer insist on Physical Reinstatement rather than handing over raw cash when fraud is suspected?', answer: 'Rebuilding the damaged wall directly prevents arson-tempted owners from converting an unprofitable unsaleable old building into handy liquid cash!', explanation: 'Strong moral-hazard deterrent.' },
    ],
  },
  {
    id: 'sss-insurance-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-insurance',
    term: 'First Term',
    order: 6,
    title: 'Contribution & Proximate Cause',
    summary:
      'Principle of Contribution (stopping double-insuring profit across 2+ companies + exact proportional formula), Conditions for Contribution (common subject, peril, interest & active policies), Proximate Cause ("Causa Proxima"—active efficient dominant chain vs remote trigger), and Concurrent vs Broken causes.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Suppose a sly shopkeeper buys TWO separate ₦5M fire policies on the EXACT SAME ₦5M electronics store from Company A and Company B—expecting ₦10 million if fire hits! Or imagine a small insured fire melts electric cables triggering a delayed gas blast: does a Fire policy pay or reject? Two sharp legal principles settle BOTH puzzles decisively: CONTRIBUTION splits shared losses fairly among insurers (zero double payout!), while PROXIMATE CAUSE traces the active, dominant, unbroken chain of destruction!',
    definitions: [
      { term: 'Principle of Contribution', meaning: 'Corollary of Indemnity enabling an insurer that paid a full claim to force ALL OTHER insurers covering the SAME risk to pay their fair pro-rata share—preventing insureds from collecting twice on overlapping policies!' },
      { term: 'Five Conditions Triggering Contribution', meaning: '1. Two+ Indemnity policies active; 2. Same Insured; 3. Same Subject Matter (same shop); 4. Same Peril causing loss; 5. Valid & enforceable at loss time!' },
      { term: 'Proximate Cause (Causa Proxima)', meaning: 'The active, efficient, dominant cause that sets in motion an unbroken chain of events producing the loss—NOT necessarily the first distant spark or final touch!' },
      { term: 'Insured vs Uninsured vs Excepted Peril', meaning: 'INSURED PERIL = explicitly covered (Fire -> Pays!); UNINSURED PERIL = neither covered nor banned (Rain/Theft -> Pays ONLY if caused directly by insured Fire!); EXCEPTED/EXCLUDED = explicitly banned (War, Riot -> REJECTED if dominant/listed!).' },
      { term: 'Novus Actus Interveniens (Broken Chain)', meaning: 'A brand-new independent intervening event snapping the causal link from the insured peril (e.g., careless hospital fire AFTER a minor car bump breaks Proximate Cause!).' },
    ],
    formulas: [
      { label: 'Proportional Contribution Claim Formula', expression: 'Insurer X Share = [Sum Insured by X ÷ Total Sums Insured Across ALL Policies] × Actual Loss!', notes: 'Wait: total payouts combined across Insurer A + Insurer B NEVER exceed actual loss (capped strictly by Indemnity)!' },
      { label: 'Proximate Cause Chain Verdict Rule', expression: 'Insured Peril ──(Unbroken Direct Chain)──▶ Uninsured Damage  =  COVERED!\nExcepted/Excluded Peril Starts Chain  ──▶  Damage  =  REJECTED!', notes: 'Wait: water used by firemen to extinguish an Insured Fire damages wooden stock -> PROXIMATE CAUSE is FIRE -> PAID cleanly!' },
    ],
    sections: [
      {
        heading: 'Contribution: Splitting Shared Risks Without Double Enrichment',
        paragraphs: [
          'Honest citizens sometimes overlap coverage accidentally (buying home building fire cover individually while their mortgage bank ALSO insures that exact same house!). When fire damages ₦4,000,000, the homeowner CANNOT collect ₦4M twice for ₦8M profit! Under Contribution, the insured claims from ONE company or both proportionally, and the companies split that exact ₦4,000,000 cleanly strictly in ratio to their Sums Insured: `(Policy A ÷ [Policy A + Policy B]) × ₦4M`.',
          'Remember two sharp exceptions just like Subrogation: (1) Life Assurance & Personal Accident policies do NOT trigger Contribution—if a businessman buys three legitimate Life policies with three companies, all three pay 100% cleanly upon death! (2) Two policies covering DIFFERENT insureds on one house (e.g., Landlord’s own policy vs Tenant’s own separate policy—no common insured!) do NOT trigger normal Contribution.',
        ],
      },
      {
        heading: 'Tracing Proximate Cause Across Multi-Step Accidents',
        paragraphs: [
          'Real disasters rarely stay neat single-step events! In the famous legal classic Leyland Shipping case (1918), a torpedoed ship limped into harbour damaged and sank two days later when storm waves battered her weakened hull against the quay. Even though harbour storm water sank her LAST in time, the active dominant cause in efficiency remained the TORPEDO (Excepted War Peril!), NOT harbour storm—so the normal Marine Peril claim failed cleanly!',
          'Conversely, if lightning/short-circuit sparks an INSURED Fire in your kitchen and fire-brigade water hoses soak your shop carpets cleanly putting it out, the Uninsured water soaking resulted in one unbroken chain from the Insured Fire -> Fire Policy pays BOTH flame char AND fire-hose water damage!',
        ],
      },
    ],
    typesList: [
      { name: 'Six Pillars Summary (Complete Principle Map)', description: '1. Utmost Good Faith, 2. Insurable Interest, 3. Indemnity, 4. Subrogation, 5. Contribution, 6. Proximate Cause.', example: 'Contribution & Subrogation exist solely to uphold Indemnity cleanly!' },
      { name: 'Contribution Non-Application Cases', description: 'Life Assurance / Personal Accident policies, policies on DIFFERENT perils, or DIFFERENT named insured interests.', example: 'Bank + Landlord separately insuring own stakes require non-overlapping care.' },
      { name: 'Proximate Cause Chain Types', description: 'Single Cause, Unbroken Chain from Insured Peril (Covered), Broken Independent Chain (Novus Actus), Excluded Peril Dominant (Denied).', example: 'Firefighter axe break-in to stop insured blaze is covered via Fire Proximate Cause!' },
    ],
    characteristics: [
      'Contribution splits ONE actual loss fairly across multiple Indemnity policies—blocking double profit.',
      'All five Contribution conditions (Indemnity, same insured, same property, same peril, active policies) must align.',
      'Proximate Cause tests DOMINANT EFFICIENCY—not just chronological last-second touch!',
      'Smoke, heat-cracked glass, and firefighter water damage during an active insured fire all count as proximately caused by Fire.',
    ],
    advantages: [
      'Contribution preserves Indemnity fairness cleanly even when large industrial complexes split massive risks across 4 co-insurers.',
      'Proximate Cause provides predictable legal logic across complex multi-event accidents and natural disasters.',
      'Protects insured victims fairly when emergency firefighting water or smoke causes unavoidable collateral damage.',
    ],
    disadvantages: [
      'Disputed causation in complex overlapping disasters ("Did storm wind break the wall first or flood surge?") triggers slow expensive court litigation.',
      'Deliberately hiding multiple secret policies to defraud insurers invalidates claims under fraud clauses.',
      'Rateable proportion clauses restrict the insured to claiming ONLY each insurer’s split slice individually, slowing full cash recovery if one insurer stalls.',
    ],
    table: {
      title: 'Contribution Math & Proximate Cause Quick Rulings',
      headers: ['Principle / Case', 'Core Legal Condition', 'Expected Claim Outcome'],
      rows: [
        ['Contribution (Double Fire Cover)', 'Insurer A ₦6M + Insurer B ₦4M on ₦10M shop -> ₦3M Loss', 'A pays (6/10)×3M = ₦1.8M; B pays (4/10)×3M = ₦1.2M (Total ₦3M!)'],
        ['Multiple Life Policies', '₦10M Life A + ₦15M Life B on father’s life', 'BOTH pay full 100% -> ₦25M total (NO Contribution in Life!)'],
        ['Proximate Cause: Fire -> Hose Water', 'Fire policy covers Fire; Water uninsured', 'Fire started unbroken chain -> PAYS Both flame & hose water!'],
        ['Proximate Cause: War -> Harbour Sink', 'Marine policy excludes War; covers Sea Storm', 'Torpedo War was dominant active cause -> REJECTED!'],
      ],
    },
    diagram: {
      title: 'Proximate Cause: Active Dominant Efficiency vs Broken Chain',
      ascii:
        'COVERED CHAIN:  [Insured Fire] ══(Unbroken Chain)══▶ [Smoke + Fireman Hose Water] ──▶ PAYS!\n' +
        '\n' +
        'EXCLUDED START: [Excluded Riot Arson] ══▶ [Gas Blast] ══▶ [Roof Collapse] ───────────▶ DENIED!',
      description: 'Tracing backward to the active dominant peril cleanly resolves multi-event claims.',
    },
    workedExamples: [
      {
        problem: 'A distributor insures her ₦30,000,000 pharmacy inventory against burglary simultaneously with Insurer Alpha (Sum Insured = ₦20,000,000) and Insurer Beta (Sum Insured = ₦10,000,000). Thieves break in cleanly and steal ₦9,000,000 of drugs. Calculate how much Alpha and Beta each pay under Contribution!',
        steps: [
          'Check all 5 Contribution Conditions: Indemnity burglary policies? Yes. Same insured distributor? Yes. Same inventory & same burglary peril? Yes.',
          'Total Sums Insured = ₦20M + ₦10M = ₦30,000,000.',
          'Alpha’s Share = (₦20M ÷ ₦30M) × ₦9,000,000 = (2/3) × ₦9,000,000 = ₦6,000,000.',
          'Beta’s Share = (₦10M ÷ ₦30M) × ₦9,000,000 = (1/3) × ₦9,000,000 = ₦3,000,000.',
          'Total Indemnity Paid = ₦6,000,000 + ₦3,000,000 = ₦9,000,000 (Exact actual loss—zero profit windfall!).',
        ],
        answer: 'Alpha pays ₦6,000,000 and Beta pays ₦3,000,000 (exact ₦9,000,000 total).',
      },
      {
        problem: 'Kola buys a Motor Policy covering Accidental Collision ONLY (Fire and Theft excluded). While speeding in dry brush, Kola’s brakes fail completely, smashing his car violently into a rocky ditch—which immediately ruptures his petrol tank, igniting a fire that burns the car interior! Analyze the Proximate Cause and payout.',
        steps: [
          'Active Dominant Trigger: Accidental Collision smashed the car and ruptured the tank directly in ONE unbroken rapid sequence!',
          'Even though Fire was excluded as an independent peril, Fire resulted directly from the Insured Collision without any separate external intervention -> Proximate Cause = Accidental Collision -> COVERED cleanly!',
          '(Note: If the wreck sat untouched cleanly by road and an unrelated bushfire burnt it three days later, chain broke -> collision repairs ONLY!).',
        ],
        answer: 'Active Proximate Cause is Accidental Collision (unbroken crash-to-spark chain) -> Full collision-triggered damage covered!',
      },
    ],
    keyPoints: [
      'Contribution divides ONE indemnity claim fairly across multiple overlapping insurers so the insured cannot profit twice.',
      'Calculate rateable share: (Insurer’s Sum Insured ÷ Total All Sums Insured) × Actual Loss.',
      'Five conditions must hold: Indemnity policies, Same Insured, Same Subject, Same Peril, Active at loss.',
      'Contribution NEVER applies to Life Assurance or Personal Accident benefit policies.',
      'Proximate Cause isolates the active, efficient, dominant cause—covering direct unbroken fallout from insured perils while rejecting excluded dominant triggers.',
    ],
    topicSummary:
      'Contribution prevents double-insurance windfalls across overlapping indemnity policies, while Proximate Cause determines exact policy liability through dominant causal chains.',
    practiceQuestions: [
      { question: 'Define the Principle of Contribution and state how it reinforces Indemnity.', answer: 'Equitable right of one insurer paying a shared claim to recover proportional shares from other insurers covering the identical risk; prevents the insured from recovering more than 100% actual loss.', explanation: 'Directly mirrors Subrogation as an Indemnity pillar.' },
      { question: 'List all five conditions required for Contribution to apply legally between two policies.', answer: '1. Both policies must be Indemnity contracts; 2. Same Insured person; 3. Same Subject Matter; 4. Same Peril causing loss; 5. Both active/enforceable at loss time.', explanation: 'Missing any single condition defeats Contribution.' },
      { question: 'A warehouse is insured against Fire for ₦12M with Insurer P and ₦6M with Insurer Q. Calculate each insurer’s liability on a ₦4,500,000 fire loss.', answer: 'Insurer P pays ₦3,000,000; Insurer Q pays ₦1,500,000.', explanation: 'Total Sum = 18M; P = (12/18)×4.5M = 3M; Q = (6/18)×4.5M = 1.5M.' },
      { question: 'Define "Proximate Cause" and explain why it does NOT simply mean the very last event in time.', answer: 'The active, efficient, dominant cause setting an unbroken damage chain in motion; an earlier torpedo or covered collision often stays legally dominant even if secondary water or fire finishes the destruction.', explanation: 'Efficiency outweighs mere chronology.' },
      { question: 'Under a standard Fire Policy (excluding Flood), why does the insurer STILL pay for carpets ruined by fire-brigade water?', answer: 'Because the active Proximate Cause putting firemen inside with hoses was the Insured Fire—water damage flowed in one unbroken direct chain from fighting that covered fire.', explanation: 'Protects honest firefighting rescue.' },
      { question: 'True or False: If Mr. Okon holds two separate Life Assurance policies (₦5M and ₦10M), Contribution restricts his widow to collecting only ₦10M total.', answer: 'False—Life Assurance is NOT a contract of Indemnity, so Contribution NEVER applies and his widow collects the full ₦15M combined!', explanation: 'Same rule holds for Personal Accident benefits.' },
    ],
  },
  {
    id: 'sss-insurance-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-insurance',
    term: 'First Term',
    order: 7,
    title: 'Insurance Documents (Proposal, Policy)',
    summary:
      'Complete documentation lifecycle: Proposal Form (offer & Utmost Good Faith), Cover Note (30-day interim proof), Motor Certificate of Insurance, Policy Schedule & Main Policy Document, Endorsement Slip, Renewal Notice, and Claim Form.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Insurance is an invisible financial promise—you cannot carry fire protection home in a nylon bag! Paperwork and verified digital certificates therefore serve as your ONLY legal armour at traffic checkpoints, bank mortgage desks, and claims halls. Understanding every document from the Proposal Form and 30-day Cover Note to the Policy Schedule, Endorsement, and Claim Form protects buyers from forged roadside papers and coverage traps.',
    definitions: [
      { term: 'Proposal Form', meaning: 'Standardized questionnaire completed truthfully by an applicant (proposer) supplying Material Facts so the underwriter calculates risk and premium (contractual Offer when signed!).' },
      { term: 'Cover Note', meaning: 'Temporary binding insurance receipt issued immediately (valid typically 30 days) granting instant temporary cover WHILE the insurer prints the final formal Policy Document (or completes physical checks)!' },
      { term: 'Certificate of Insurance', meaning: 'Short mandatory statutory proof card (especially Motor Third-Party & Marine Cargo) shown to Road Safety/Police officers or Customs confirming legal compliance without carrying the bulky 30-page Policy!' },
      { term: 'Policy Document & Policy Schedule', meaning: 'The formal legal contract setting out Insuring Clause, Conditions, Exclusions, plus the unique PERSONALIZED POLICY SCHEDULE naming specific Insured, Sum Insured, Dates, Excess, and Premium!' },
      { term: 'Endorsement & Claim Form', meaning: 'ENDORSEMENT = attached written slip modifying an existing policy mid-term (adding extra car, changing address/Sum Insured); CLAIM FORM = official incident report initiating loss inspection and payout!' },
    ],
    formulas: [
      { label: 'Policy Formation Sequence', expression: 'Proposal Form (Offer) ─▶ Underwriting + Premium Payment ─▶ Cover Note (Interim) ─▶ Formal Policy Document!', notes: 'Wait: Under Nigeria’s "No Premium, No Cover", even a Cover Note demands verified upfront premium!' },
      { label: 'Endorsement Rule', expression: 'Existing Policy Terms + Signed Endorsement Amendment = Updated Valid Legal Contract!', notes: 'Endorsements OVERRIDE conflicting old clauses inside the main pre-printed policy booklet cleanly!' },
    ],
    sections: [
      {
        heading: 'From Proposal Form & Cover Note to Formal Policy Contract',
        paragraphs: [
          'Every insurance contract begins with the Proposal Form containing three sections: General Details (name, address, occupation), Specific Risk Questions (vehicle value, driver history, prior declines), and a binding Declaration affirming honesty under Uberrimae Fidei. Remember: never let an impatient roadside agent tick "No" hastily on your Proposal Form without reading every line—your signature binds YOU legally!',
          'Once cleared and paid, the insurer immediately issues a Cover Note (and Motor Certificate where required by law) protecting your brand-new car right off the showroom floor for ~30 days while the full customized Policy Document gets issued. Every formal Policy holds five classic parts: Heading, Preamble/Recital, Operative (Insuring) Clause, Exclusions, Conditions, and the bespoke Policy Schedule.',
        ],
      },
      {
        heading: 'Mid-Term Amendments, Renewals & Claim Filing Papers',
        paragraphs: [
          'Life keeps changing mid-year: you sell an old van and buy a newer pickup, raise inventory stock from ₦10M to ₦18M ahead of Christmas, or swap office streets. Rather than tearing up an active policy, insurers issue a neat written Endorsement attaching new details cleanly.',
          'Roughly 30 days before expiry, insurers mail a polite Renewal Notice inviting fresh payment for another year (though annual General policies don’t auto-bind until renewed and paid—remember No Premium, No Cover!). Finally, if fire, theft, or collision strikes, notify the insurer immediately and submit a crisp Claim Form supported by police reports, garage quotes, invoices, or medical death certificates.',
        ],
      },
    ],
    typesList: [
      { name: 'Pre-Contract & Interim Documents', description: 'Proposal Form (risk disclosure offer), Slip (Lloyd’s broker summary), Cover Note (30-day temporary cover).', example: 'Never drive an uninsured brand-new car home assuming "I’ll cover it next Monday"—get an active Cover Note first!' },
      { name: 'Active Statutory & Contract Papers', description: 'Certificate of Insurance (Motor/Marine road/port proof), Policy Booklet + Schedule (full binding rules).', example: 'Police / FRSC inspect the Motor Certificate; claims lawyers examine the full Policy.' },
      { name: 'Post-Issue & Claims Papers', description: 'Endorsement (mid-term change), Renewal Notice (expiry reminder), Claim Form + Loss Adjuster Report.', example: 'No-Claim Bonus (NCB) appears right on your Motor Renewal Notice!' },
    ],
    characteristics: [
      'A Proposal Form does NOT guarantee immediate coverage by itself—acceptance + premium payment does!',
      'A Cover Note lasts temporarily (usually 15–30 days) pending final Policy issuance or inspection.',
      'Typed personalized Endorsements legally take precedence over pre-printed standard Policy booklet text.',
      'Motor Certificates must be verified genuinely via NIID (*565*11# or portal) to avoid criminal fake street stickers.',
    ],
    advantages: [
      'Cover Notes allow instant legal driving out of car showrooms without waiting weeks for printed booklets.',
      'Certificates allow fast roadside/port compliance checks without exposing private financial sums to strangers.',
      'Clear Endorsements keep policies synchronized cleanly as businesses grow or move.',
    ],
    disadvantages: [
      'Signing blank Proposal Forms handed over by dishonest brokers causes devastating later claim refusals!',
      'Leaving expired 30-day Cover Notes unfollowed or forgetting Renewal payment dates leaves sudden uninsured gaps.',
      'Dense legal fine-print exclusions inside bulky Policy booklets confuse lay policyholders unless clearly explained.',
    ],
    table: {
      title: 'Seven Essential Insurance Documents at a Glance',
      headers: ['Document Name', 'Timing Stage', 'Primary Legal Purpose'],
      rows: [
        ['Proposal Form', 'Pre-Contract (Application)', 'Collects Material Facts; proposer’s signed Offer'],
        ['Cover Note', 'Immediate Post-Acceptance (30d)', 'Temporary interim protection before final policy issues'],
        ['Certificate of Insurance', 'Statutory (Motor / Marine)', 'Compact legal proof carried for FRSC/Police/Port checks'],
        ['Policy Document & Schedule', 'Active Full Contract', 'Complete binding terms, exclusions & specific sums'],
        ['Endorsement', 'Mid-Term Amendment', 'Modifies cover, asset, or Sum Insured legally'],
        ['Renewal Notice', '~30 Days Pre-Expiry', 'Reminds insured of expiry & upcoming renewal premium'],
        ['Claim Form', 'Post-Loss Incident', 'Formal written notice & details starting claim payout'],
      ],
    },
    diagram: {
      title: 'Chronological Lifecycle of Policy Paperwork',
      ascii:
        '[1. Proposal Form] ─▶ [2. Paid + Cover Note (30d)] ─▶ [3. Policy + Schedule (+ Certificate)]\n' +
        '                                                                │\n' +
        '         [6. Claim Form (If Loss)] ◀── [5. Renewal Notice] ◀── [4. Endorsement (If Changed)]',
      description: 'Each document locks a distinct legal checkpoint from application through renewal or claims settlement.',
    },
    workedExamples: [
      {
        problem: 'Arrange these four events/documents in exact chronological order for a new Lagos car owner and explain the role of #2: Formal Policy Document, Proposal Form, Claim Form, Cover Note.',
        steps: [
          'Correct Order: 1. Proposal Form -> 2. Cover Note -> 3. Formal Policy Document -> 4. Claim Form (if crash strikes later).',
          'Role of #2 (Cover Note): Grants immediate temporary binding motor cover (~30 days) right after premium payment so the owner drives safely off the dealership lot while the formal Policy Document is processed!',
        ],
        answer: 'Proposal Form -> Cover Note -> Policy Document -> Claim Form; Cover Note bridges immediate 30-day interim cover.',
      },
      {
        problem: 'Halfway through her shop’s 1-year Fire policy, Madam Bose doubles her stock from ₦10M to ₦20M ahead of Christmas and changes her shop’s beneficiary bank. Name the exact insurance document needed and state how it interacts with the old Policy.',
        steps: [
          'Document Needed: Endorsement (written policy amendment slip).',
          'Legal Interaction: Signed Endorsement attached to her active policy (plus pro-rata extra premium paid!) overrides the old ₦10M Sum Insured inside the Schedule cleanly, protecting her from Average Clause penalty!',
        ],
        answer: 'Issue a signed Endorsement (after paying pro-rata extra premium), legally updating her Sum Insured to ₦20M.',
      },
    ],
    keyPoints: [
      'The Proposal Form captures Material Facts cleanly as the proposer’s signed contract Offer.',
      'A Cover Note bridges ~30 days of immediate temporary protection until the formal Policy arrives.',
      'The Certificate of Insurance acts as compact statutory proof for FRSC road checks without revealing full Policy schedules.',
      'The Policy Document (+ Schedule) sets binding Insuring Clauses, Conditions, Exclusions, and exact coverage limits.',
      'Use Endorsements for mid-term updates, track Renewal Notices against gaps, and file timely Claim Forms on loss.',
    ],
    topicSummary:
      'Understanding Proposal Forms, Cover Notes, Statutory Certificates, Policy Schedules, Endorsements, and Claim Forms prevents coverage gaps and protects claim enforceability.',
    practiceQuestions: [
      { question: 'Explain the purpose of an Insurance Cover Note and state its typical validity window.', answer: 'Temporary binding proof issued right upon acceptance/payment granting immediate interim protection (usually 15–30 days) until the formal Policy Document is prepared.', explanation: 'Covers brand-new cars driving immediately.' },
      { question: 'Distinguish between a Motor Certificate of Insurance and a full Motor Policy Document.', answer: 'The Certificate is a tiny mandatory summary card shown to FRSC/Police proving statutory road compliance, whereas the Policy Document holds every detailed contract rule, exclusion, and sum insured.', explanation: 'Never rely solely on a tiny certificate without reading the Policy.' },
      { question: 'What legal hazard occurs if a busy car buyer lets an agent fill and sign false answers inside a Proposal Form?', answer: 'Under Utmost Good Faith, errors bind the policyholder, making the entire policy VOIDABLE when an expensive accident claim arises!', explanation: 'Always check every box personally.' },
      { question: 'Define an "Endorsement" and give two everyday reasons an insurer issues one.', answer: 'Written amendment slip altering an active policy mid-term; e.g., increasing Sum Insured for seasonal stock, swapping cars, or adding a newly hired truck driver.', explanation: 'Overrides prior printed terms.' },
      { question: 'What essential function does the "Policy Schedule" serve inside the main Policy booklet?', answer: 'Personalizes the generic contract—naming the exact Insured, insured property/registration, Policy Period, Sum Insured, Excess, and Premium paid.', explanation: 'Verify every digit on your Schedule upon receipt!' },
      { question: 'State two crucial pieces of supporting evidence normally attached to a Motor or Burglary Claim Form.', answer: 'Police Incident Report and itemized repair proforma invoice/receipts (plus clear scene photographs and driver’s licence).', explanation: 'Speeds Loss Adjuster verification.' },
    ],
  },
  {
    id: 'sss-insurance-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-insurance',
    term: 'First Term',
    order: 8,
    title: 'Underwriting & Premium Factors',
    summary:
      'Role of the Underwriter & Actuary, Six Risk Assessment Factors (Hazard, Exposure Value, Loss History, Territory, Deductibles, Reinsurance), Rate per Mille arithmetic, Bonus-Malus / No-Claim Discount (NCD), Pure vs Gross Premium (Expense Loading), and Loss Ratio!',
    readMinutes: 17,
    notes: [],
    introduction:
      'Why does a careful 35-year-old Lagos sedan driver with 5 accident-free years pay half the comprehensive motor rate of a 19-year-old sports-car driver with two speeding tickets—and why does a thatched wooden stall cost ten times more to fire-insure per million than a brick-and-concrete bank vault with sprinklers? Actuarial Underwriting prices risk mathematically so pools stay solvent AND fair!',
    definitions: [
      { term: 'Underwriting & Actuary', meaning: 'UNDERWRITING evaluates proposed risks to decide Accept/Reject, set protective Conditions/Excesses, and charge fair Premiums; an ACTUARY applies advanced statistics and mortality tables to calculate exact pool rates!' },
      { term: 'Pure Premium vs Gross (Office) Premium', meaning: 'PURE PREMIUM covers expected pure claim payouts ONLY (`Loss Rate × Value`); GROSS PREMIUM adds Expense Loading (staff salaries, broker commission, claims admin, safety reserve & profit margin)!' },
      { term: 'No-Claim Discount (NCD / Bonus-Malus)', meaning: 'Stepped percentage renewal discount rewarding accident-free drivers year after year (e.g., 10% -> 20% -> 30% -> 50% off!), encouraging safe cautious driving cleanly!' },
      { term: 'Short-Period Rate vs Pro-Rata Cancellation', meaning: 'Cancelling a 1-year policy early AT THE INSURED’S REQUEST incurs a steeper Short-Period administrative penalty charge; cancelling AT THE INSURER’S OPTION refunds exact proportional Pro-Rata unused days!' },
      { term: 'Claims / Loss Ratio', meaning: 'Core underwriting health check dividing Total Claims Incurred by Earned Premiums (`Claims ÷ Premiums × 100%`)—Combined Ratio above 100% signals an underwriting loss!' },
    ],
    formulas: [
      { label: 'Basic Premium Calculation ("Rate Per Cent / Per Mille")', expression: 'Annual Base Premium = Sum Insured × Premium Rate (% or ‰)\nExample: ₦10,000,000 Shop @ 0.4% (₦4 per ₦1,000 "4‰")  =  ₦40,000!', notes: 'Note: "‰" (per mille) divides by 1,000; "%" divides by 100—read exam symbols carefully!' },
      { label: 'Adjusted Renewal Motor Premium (With NCD)', expression: 'Net Renewal Premium = Base Gross Premium × (1 − NCD % Discount)   [+ Policy Fee / Levy]', notes: 'Wait: one fault claim resets or drops your NCD tier backward—motivating safe road habits!' },
    ],
    sections: [
      {
        heading: 'How Underwriters Assess Hazards, Decline Risks & Set Rates',
        paragraphs: [
          'Good underwriting protects everyone in the pool by sorting risks cleanly into Preferred (discounts!), Standard, Sub-Standard (accepted ONLY with extra premium Loading, higher Excess deductible, or strict Warranties like "Sprinklers MUST stay pressurized!"), or Uninsurable Declined.',
          'Six primary rating drivers control your final Naira quote: (1) Construction & Physical Hazards (concrete vs wooden roofs, diesel storage); (2) Occupation & Usage (private home trip vs busy commercial danfo bus!); (3) Territory & Crime Rate (calm suburbs vs high-theft port corridors); (4) Personal Age, Health & Past Claims History; (5) Security Mitigations (CCTV, fire extinguishers, tracker chips win generous discounts!); and (6) Chosen Excess / Deductible level.',
        ],
      },
      {
        heading: 'Actuarial Loading, No-Claim Discounts & Loss Ratios',
        paragraphs: [
          'Charged premiums MUST cover more than raw expected losses: Actuaries compute expected Pure Premium from historical claim frequencies, then add Expense Loading (typically 25–40% covering policy printing, agent/broker commissions, Loss Adjuster inspections, NAICOM statutory levies, inflation reserves, and fair shareholder profit) to arrive at the Office Gross Premium.',
          'Meanwhile, No-Claim Discounts (NCD) solve two challenges at once: keeping safe drivers loyal rather than shopping elsewhere AND deterring trivial ₦30,000 fender-bender claims because claiming once sacrifices a massive 30–50% renewal discount across multiple future years!',
        ],
      },
    ],
    typesList: [
      { name: 'Four Underwriting Decisions', description: 'Accept at Standard Rate, Accept with Rate Loading (Sub-standard), Accept with Special Exclusions/Excess/Warranty, or Decline Outright.', example: 'Smokers or diabetics often pay fair medical rate Loading instead of flat Life rejection!' },
      { name: 'Underwriting Risk Surveys (Inspectors)', description: 'Physical pre-cover risk inspection checking fire hydrants, warehouse wiring, roof bolts, and security guards before signing big ₦500M policies!', example: 'Risk surveyors also teach factory owners how to cut hazards and earn lower premiums!' },
      { name: 'Premium Rate Modifiers', description: 'Security Discounts (trackers, alarms, sprinklers), Higher Voluntary Excess Discounts, Age/Sports-Car Loadings, No-Claim Bonus (NCD).', example: 'Installing a car GPS tracker frequently trims Comprehensive Motor theft rates!' },
    ],
    characteristics: [
      'Rate Per Mille (‰) means Naira per ₦1,000 insured (e.g., 2.5‰ = 0.25%).',
      'Gross Office Premium = Pure Loss Risk Premium + Operating/Commission Loading + Profit Reserve.',
      'Voluntary Excess lowers annual premium by shifting tiny nuisance repairs onto the policyholder.',
      'No-Claim Discount transfers fairly with a safe driver ONLY across accident-free renewal years.',
    ],
    advantages: [
      'Risk-based pricing rewards safe fire-proof construction, vehicle trackers, and cautious drivers fairly.',
      'Expense loading keeps insurance offices solvent to pay staff, Adjusters, and prompt claims.',
      'Monitoring Loss Ratios alerts underwriters early whenever inflation spikes repair costs past old tariff rates.',
    ],
    disadvantages: [
      'Strict underwriting leaves ultra-high-risk slum shops or extreme illness patients struggling to afford loaded premiums.',
      'Price-war undercutting by desperate insurers charging below Pure Premium inevitably ends in unpaid claim bankruptcy!',
      'Loss of multi-year NCD discourages honest minor third-party reporting unless Knock-for-Knock agreements settle fairly.',
    ],
    table: {
      title: 'Key Factors Raising or Lowering Insurance Premiums',
      headers: ['Rating Factor', 'Pushes Premium HIGHER (Loading)', 'Lowers Premium (Discount)'],
      rows: [
        ['Building Material (Fire)', 'Timber/thatch walls + paint solvents', 'Reinforced concrete + automatic sprinklers'],
        ['Vehicle Usage (Motor)', 'High-mileage commercial taxi / dispatch bike', 'Low-mileage private family sedan'],
        ['Driver / Claims History', 'Multiple recent crashes / young <23 yrs', '5+ claim-free years (Max 40–50% NCD!)'],
        ['Policy Excess Level', 'Zero Excess (insurer pays every scratch)', 'High Voluntary Excess (insured absorbs first ₦100k)'],
        ['Security Mitigations', 'Unfenced dark lot; zero alarms', '24/7 CCTV, GPS car tracker, burglar locks'],
      ],
    },
    diagram: {
      title: 'How Gross Office Premium Builds Outward From Pure Risk',
      ascii:
        '  [PURE PREMIUM: Statistical Expected Claims]  +  [Commissions + Admin Overheads + Reserve/Profit]\n' +
        '                                      │\n' +
        '                                      ▼\n' +
        '     [GROSS OFFICE BASE PREMIUM]  ──(Minus NCD / Security Discounts)──▶  [FINAL QUOTE!]',
      description: 'Every sound rate keeps pure expected claims covered BEFORE accounting for commissions and discounts.',
    },
    workedExamples: [
      {
        problem: 'A businessman insures his SUV valued at ₦18,000,000 comprehensively at a Gross Base Motor Rate of 4.5% (45‰), then enjoys a 30% No-Claim Discount (NCD) plus a 5% GPS-Tracker discount applied sequentially (tracker first on base OR combined—apply NCD on base then flat ₦15,000 admin fee; calculate using standard simple NCD off Base, then show pure rate math cleanly!). Actually let’s state exact clear sequence: apply 30% NCD off Base Gross Premium, plus ₦10,000 fixed policy stamp fee.',
        steps: [
          'Step 1 — Gross Base Premium = ₦18,000,000 × 4.5% (0.045) = ₦810,000.',
          'Step 2 — Subtract 30% NCD = ₦810,000 × 0.30 = ₦243,000 discount  ──▶  ₦810,000 − ₦243,000 = ₦567,000.',
          'Step 3 — Add fixed Policy Stamp Fee = ₦567,000 + ₦10,000 = ₦577,000 Net Payable Premium!',
        ],
        answer: 'Gross Base = ₦810,000; Less 30% NCD (₦243,000) + ₦10,000 fee = ₦577,000 payable.',
      },
      {
        problem: 'An underwriter checks annual fire portfolio numbers: Earned Premiums = ₦50,000,000; Paid + Outstanding Claims = ₦32,000,000; Commission + Admin Expenses = ₦15,000,000. Compute (a) Loss Ratio %, (b) Expense Ratio %, and (c) Combined Ratio %—stating whether underwriting made a profit or loss!',
        steps: [
          '(a) Loss Ratio = (₦32,000,000 ÷ ₦50,000,000) × 100% = 64.0%.',
          '(b) Expense Ratio = (₦15,000,000 ÷ ₦50,000,000) × 100% = 30.0%.',
          '(c) Combined Ratio = 64.0% + 30.0% = 94.0% (< 100%, leaving +6.0% or ₦3,000,000 pure underwriting profit BEFORE investment income!).',
        ],
        answer: 'Loss Ratio = 64%, Expense Ratio = 30%, Combined Ratio = 94% -> Pure underwriting profit of 6% (₦3M)!',
      },
    ],
    keyPoints: [
      'Underwriters evaluate risks to decide terms, exclusions, and fair premiums; Actuaries calculate statistical rates.',
      'Gross Office Premium adds commissions, admin expenses, and reserves atop expected Pure Claims Premium.',
      'Rate Per Mille (‰) equals Naira charged per ₦1,000 of Sum Insured (`Value × Rate ÷ 1,000`).',
      'No-Claim Discounts (NCD) reward safe claim-free drivers while deterring trivial minor claims.',
      'Keep Combined Ratio (Loss Ratio + Expense Ratio) cleanly below 100% for sustainable underwriting health.',
    ],
    topicSummary:
      'Disciplined underwriting evaluation, actuarial pure-plus-expense loading, security/NCD incentives, and Loss Ratio tracking keep insurance pools equitable and solvent.',
    practiceQuestions: [
      { question: 'Distinguish between the job of an Underwriter and an Actuary inside an insurance company.', answer: 'An Actuary applies probability and mortality math to design overall tariff tables and solvency reserves; an Underwriter inspects individual applicant proposals to accept/decline risks and apply specific rates, loadings, or exclusions.', explanation: 'Macro rate-maker vs individual risk selector.' },
      { question: 'Differentiate between Pure Premium and Gross (Office) Premium.', answer: 'Pure Premium covers ONLY expected statistical claim payouts, whereas Gross Premium adds Expense Loading (commissions, admin salaries, taxes, and safety reserves).', explanation: 'Charging only Pure Premium causes operating losses.' },
      { question: 'Calculate the annual fire premium on a ₦25,000,000 warehouse charged at a rate of 3 per mille (3‰).', answer: '₦75,000.', explanation: '25,000,000 × (3 ÷ 1,000) = ₦75,000.' },
      { question: 'Explain the purpose of a No-Claim Discount (NCD / Bonus) in Motor Insurance.', answer: 'Grants stepped annual premium percentage discounts to drivers who file zero claims, rewarding safe road habits and discouraging petty scratch claims.', explanation: 'Builds loyalty and lowers claim admin burden.' },
      { question: 'Give three physical or security upgrades a factory owner can make to negotiate a lower Fire/Burglary premium.', answer: 'Install automated fire sprinklers & smoke detectors, replace wooden partitions with fire-brick walls, and add 24/7 CCTV + perimeter guards.', explanation: 'Directly lowers Physical Hazard.' },
      { question: 'If Claims Incurred = ₦42M, Expenses = ₦20M, and Earned Premium = ₦60M, calculate the Combined Ratio and interpret it.', answer: '103.3% (70% Loss + 33.3% Expense) — signals a 3.3% pure underwriting loss unless investment interest offsets it!', explanation: '> 100% means claims + expenses exceeded premiums collected.' },
    ],
  },
];
