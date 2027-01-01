import type { ExtraSubjectTopic } from '../../types';

export const INSURANCE_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-insurance-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-insurance',
    term: 'Second Term',
    order: 9,
    title: 'Life Assurance Policies',
    summary:
      'Life Assurance basics (certain event vs uncertainty), Core Contracts (Term Assurance, Whole Life, Endowment Policy, Group Life, Education/Child Plan, Annuities), Non-Forfeiture & Surrender Value, Grace Period, Policy Loans, and Suicide/Grace clauses.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Car fires or burglaries MAY never happen—but human death is certain, and outliving your salary without pension savings poses an equal financial dread! Life Assurance ("Assurance" because death is guaranteed someday, only WHEN stays uncertain) empowers breadwinners, school-fee planners, and employers to shield dependents against sudden tragedy while building disciplined tax-friendly savings.',
    definitions: [
      { term: 'Term Assurance', meaning: 'Purest, cheapest Life policy paying Sum Assured ONLY IF the insured dies inside a fixed window (say 10 or 20 years—ideal for covering a bank mortgage or raising young children until graduation; zero cash payout if you survive term!).' },
      { term: 'Whole Life Assurance', meaning: 'Lifelong permanent protection paying Sum Assured (+ any bonuses) strictly upon the insured’s death regardless of how old they live—leaving instant debt-free family inheritance!' },
      { term: 'Endowment Policy', meaning: 'Dual Protection + Savings policy paying full Sum Assured EITHER upon early death inside the term OR upon reaching the agreed Maturity Date alive (popular for children’s university fees!).' },
      { term: 'Surrender Value & Paid-Up Policy', meaning: 'Cash percentage returned if a cash-value Whole Life/Endowment policyholder terminates mid-way after ~2–3 years; PAID-UP option stops future premiums yet keeps a reduced proportion active until maturity/death!' },
      { term: 'Annuity vs Group Life Assurance', meaning: 'ANNUITY converts a retiree’s lump pension sum into guaranteed monthly/annual lifelong payments ("protects against outliving savings!"); GROUP LIFE covers all firm employees together under one master employer contract (compulsory ≥3 staff in Nigeria!).' },
    ],
    formulas: [
      { label: 'Core Life Policy Cost Comparison', expression: 'Cheap Pure Protection: Term Assurance  <<  Whole Life  <<  High-Savings Dual Payout: Endowment!', notes: 'Endowment costs most per ₦1M cover because the insurer MUST definitely pay EITHER at death OR at maturity!' },
      { label: 'Employer Group Life Statutory Rule (Nigeria)', expression: 'Pension Reform Act (2014): Employers MUST maintain Group Life Cover ≥ 3 × Employee Annual Total Emolument!', notes: 'Protects workers’ widows and orphans immediately alongside contributory RSA pension balances!' },
    ],
    sections: [
      {
        heading: 'Comparing Term, Whole Life, Endowment & Annuity Contracts',
        paragraphs: [
          'Choose Life Assurance to match exact family seasons: Young parents carrying tight budgets buy Decreasing or Level Term Assurance so a massive ₦30M safety net costs minimal monthly naira while toddlers grow up; wealthy parents planning seamless estate inheritance pick Whole Life Assurance; disciplined savers targeting SS3-to-University tuition buy 15-Year Endowment policies (accepting higher premiums in exchange for guaranteed maturity cash); and retirees turn lump sums into Lifetime Annuities so savings never hit zero at age 85!',
          'In Nigeria, Group Life Assurance sits legally mandatory for every organization employing 3+ staff—paying dependents at least 3× annual total salary directly if an employee passes away in active service.',
        ],
      },
      {
        heading: 'Living Policy Features: Surrender, Grace, Loans & Suicide Clause',
        paragraphs: [
          'Cash-value Endowment and Whole Life plans build steady Policy Reserves over years—letting families borrow quick low-interest Policy Loans against Surrender Value during crises without losing coverage, OR convert struggling plans into Paid-Up Policies rather than lapsing completely! Notice standard 30-day Grace Periods forgive brief late transfers cleanly.',
          'Meanwhile, standard Suicide Exclusion Clauses void death payouts ONLY during the first 12–24 months ("to stop desperate intentional plots"), whereas honest beneficiary designations ("Beneficiary Nomination") deliver fast payouts outside slow probate court freezes.',
        ],
      },
    ],
    typesList: [
      { name: 'Four Main Individual Life Contracts', description: 'Term Assurance (pure protection, no savings), Whole Life (lifelong death benefit), Endowment (death OR maturity), Annuity (retirement income stream).', example: 'Mortgage lenders often demand Decreasing Term Assurance matching shrinking loan balances!' },
      { name: 'Non-Forfeiture Options on Cash Policies', description: 'Surrender for Cash, Convert to Paid-Up Reduced Sum, Automatic Premium Loan (borrows from cash value to stop lapse).', example: 'Paid-Up keeps valuable protection alive without demanding further naira!' },
      { name: 'Bonus / Profit Structures', description: 'Without-Profit (fixed guaranteed sum) vs With-Profit Policies (receive Reversionary & Terminal bonuses from insurer investment returns!).', example: 'Reversionary bonuses once declared cannot normally be stripped back later.' },
    ],
    characteristics: [
      'Life Assurance is NOT an Indemnity contract—multiple valid policies all pay in full without Contribution or Subrogation.',
      'Insurable Interest need ONLY exist at policy inception (application date).',
      'Term Assurance offers maximum ₦ coverage per premium naira during child-rearing years, paying ₦0 at expiry if healthy.',
      'Endowment policies combine forced savings with protection, carrying higher premiums than Term.',
    ],
    advantages: [
      'Prevents widowed families from being evicted from homes or pulling children out of school after tragedy.',
      'Compulsory Group Life (3× pay) provides rapid relief outside slow estate probate.',
      'Annuities guarantee lifelong retirement paycheques preventing late-life destitution.',
    ],
    disadvantages: [
      'Surrendering an Endowment early inside Years 1–3 recovers painfully little after upfront agent commissions.',
      'High Naira inflation silently shrinks fixed Sum Assured purchasing power over 20 years unless Indexed/Inflation-linked!',
      'Term policies expire with zero cash refund—sometimes leaving unguided buyers feeling "wasted premiums".',
    ],
    table: {
      title: 'Life Assurance Policy Types Compared',
      headers: ['Policy Type', 'When Payout Happens', 'Relative Cost / ₦1M', 'Best Real-World Fit'],
      rows: [
        ['Term Assurance', 'ONLY if death occurs within N-year term', 'Lowest (cheapest pure cover)', 'Covering mortgage debt or raising young kids cheaply'],
        ['Whole Life Assurance', 'Certain payout whenever death occurs', 'Moderate', 'Family estate inheritance & final burial taxes'],
        ['Endowment Policy', 'Early death OR surviving Maturity Date!', 'Highest (dual protection + savings)', 'Saving target school tuition or milestone capital'],
        ['Life Annuity', 'Regular monthly/year income until death', 'Lump-sum purchase', 'Retirees preventing outliving pension savings'],
        ['Group Life (Compulsory)', 'Death of active employee inside firm', 'Low group rate', 'Nigerian employers (≥3 staff: 3× salary rule)'],
      ],
    },
    diagram: {
      title: 'Term vs Whole Life vs Endowment Payout Timelines',
      ascii:
        'TERM (20 Yrs):      [Start] ────(Pays ONLY if Death Here)──── [Yr 20 Expiry: Ends ₦0]\n' +
        'ENDOWMENT (20 Yrs): [Start] ────(Pays if Death OR Alive at Yr 20 Maturity!)───▶ [Payout!]\n' +
        'WHOLE LIFE:         [Start] ────────────────────────────────────▶ [Guaranteed Death Payout]',
      description: 'Endowments double as savings vehicles while Term isolates affordable temporary risk.',
    },
    workedExamples: [
      {
        problem: 'Advise each Nigerian family head on the single best Life Assurance contract: (a) A 32-year-old engineer on a tight budget carrying a ₦30M bank housing mortgage for 15 years; (b) A trader wanting a guaranteed ₦12M lump sum ready in 10 years for her daughter’s university fees even if she dies tomorrow; (c) A 62-year-old retired civil servant holding ₦25M lump pension fearful of running out of monthly living cash at age 85.',
        steps: [
          '(a) 32-yr Engineer -> 15-Year Term Assurance (or Decreasing Term): delivers huge ₦30M mortgage clearance cleanly at minimal annual premium!',
          '(b) Market Trader -> 10-Year Endowment Policy: forces 10-year education savings guaranteed at maturity AND pays full ₦12M immediately if she dies early!',
          '(c) 62-yr Retiree -> Immediate Life Annuity: converts ₦25M into guaranteed monthly lifetime cheques until death!',
        ],
        answer: '(a) Term Assurance; (b) 10-Year Endowment Policy; (c) Immediate Life Annuity.',
      },
      {
        problem: 'An employee earning ₦2,400,000 total annual emolument dies peacefully in active service at a Nigerian manufacturing firm employing 45 workers. Calculate the minimum statutory Group Life Assurance death payout required by the Pension Reform Act.',
        steps: [
          'Statutory Minimum Multiplier (PRA 2014) = 3 × Total Annual Emolument (applies to employers with ≥ 3 staff).',
          'Minimum Group Life Benefit = 3 × ₦2,400,000 = ₦7,200,000 payable cleanly to nominated dependents (separate from accumulated RSA pension)!',
        ],
        answer: 'Minimum statutory Group Life payout = ₦7,200,000 (3× annual emolument).',
      },
    ],
    keyPoints: [
      'Term Assurance covers pure death risk over fixed periods at lowest cost; Whole Life covers lifelong mortality.',
      'Endowment policies guarantee payout either upon early death OR alive at Maturity Date (higher savings premium).',
      'Lifetime Annuities protect retirees against outliving pension lumps.',
      'Cash-value policies provide Non-Forfeiture options (Surrender Value, Paid-Up conversion, Policy Loans) and 30-day Grace Periods.',
      'Nigerian law mandates Group Life cover (≥3× annual emolument) for employers with 3 or more staff.',
    ],
    topicSummary:
      'Selecting cleanly between Term, Whole Life, Endowment, Group Life, and Annuities empowers families and employers to balance income protection, education savings, and retirement security.',
    practiceQuestions: [
      { question: 'Differentiate between Term Assurance and an Endowment Policy on maturity benefits and premium cost.', answer: 'Term Assurance pays ONLY if death occurs within the term (paying ₦0 if survived, making it very cheap); Endowment pays on early death OR full cash upon surviving to maturity (much higher premium).', explanation: 'Pure cover vs dual savings.' },
      { question: 'Why is Life Assurance NOT governed by the strict Principle of Indemnity?', answer: 'Because human life cannot be valued objectively in Naira like bricks or vehicles, and losing a breadwinner admits no simple financial restoration ceiling.', explanation: 'Consequently Contribution and Subrogation never apply to Life.' },
      { question: 'Explain how a Life Annuity protects a 60-year-old retiree differently from keeping cash inside a bedroom bank savings account.', answer: 'An Annuity guarantees steady monthly cheques for AS LONG AS the retiree lives—even to age 100—whereas self-managed bank cash can run out halfway!', explanation: 'Pools longevity risk across retirees.' },
      { question: 'Define "Surrender Value" and "Paid-Up Policy" when a policyholder struggles paying Endowment premiums.', answer: 'Surrender Value is the reduced cash lump refunded upon cancelling early (after ~2–3 years); Paid-Up halts all future premiums while preserving a proportional lower guaranteed benefit until maturity.', explanation: 'Paid-Up preserves protection without total penalty.' },
      { question: 'Calculate minimum mandatory Nigerian Group Life cover for an employee earning ₦1,800,000 total annual emolument.', answer: '₦5,400,000 (3 × ₦1,800,000).', explanation: 'Mandated by Pension Reform Act 2014.' },
      { question: 'Why do Life Assurance contracts include a temporary 12–24 month Suicide Clause?', answer: 'Stops opportunistic self-harm fraud immediately after purchase, while honestly compensating families if genuine mental tragedy strikes years later.', explanation: 'Balances fraud prevention and family care.' },
    ],
  },
  {
    id: 'sss-insurance-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-insurance',
    term: 'Second Term',
    order: 10,
    title: 'Motor Vehicle Insurance (3rd Party/Comp.)',
    summary:
      'Motor Cover Tiers: Act-Only vs Third-Party Only (TPO — statutory minimum!) vs Third-Party Fire & Theft (TPFT) vs Comprehensive Motor Policy; Knock-for-Knock inter-insurer deals, Windscreen/Passenger limits, NIID *565*11# e-verification, and Compulsory Excess.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Driving across Nigeria without at least valid Third-Party Motor Insurance breaks federal law—and worse, one brake failure slamming into a brand-new SUV can saddle an uninsured driver with ₦15 million in hospital and repair bills! Understanding exact coverage boundaries between statutory Third-Party, Third-Party Fire & Theft, and full Comprehensive covers plus NIID anti-fake verification saves drivers from nasty roadside shocks.',
    definitions: [
      { term: 'Third-Party Only (TPO) Motor Cover', meaning: 'Legal MINIMUM statutory cover protecting YOU against legal liability for injuring/killing innocent pedestrians/other road users (unlimited death/injury!) and damaging other people’s cars/shops (statutory property cap—currently raised to ₦3M in Nigeria!). Zero cover for YOUR OWN dented car!' },
      { term: 'Third-Party Fire & Theft (TPFT)', meaning: 'Includes full Third-Party liability PLUS repairs/replacement ONLY if YOUR own insured vehicle burns by fire or is stolen—still zero cover if YOU crash it into a wall!' },
      { term: 'Comprehensive Motor Insurance', meaning: 'Widest protection covering full Third-Party liability PLUS accidental collision damage, overturn, fire, flood, vandalism, and theft of YOUR OWN insured vehicle!' },
      { term: 'Knock-for-Knock Agreement', meaning: 'Quiet industry pact among major motor insurers whereby each insurer pays for repairing its OWN comprehensive policyholder’s car directly after a two-car bump—skipping slow expensive court blame battles!' },
      { term: 'NIID (Nigerian Insurance Industry Database)', meaning: 'Central real-time verification platform hosted by NIA enabling FRSC, Police, and drivers to verify genuine motor policies immediately online or via USSD (`*565*11#`), wiping out fake paper certificates!' },
    ],
    formulas: [
      { label: 'Three Motor Cover Tiers Escalation Ladder', expression: 'Third-Party Only (Cheapest Mandatory: Pays OTHER Victims Only!)\n  ──▶ + Own Fire & Theft (TPFT)\n  ──▶ + Own Crash, Flood & Accidental Collision = COMPREHENSIVE!', notes: 'Note: Drivers on Third-Party ONLY often panic realizing their policy pays ₦0 to fix their own smashed bumper!' },
      { label: 'Nigerian Statutory 3rd-Party Property Minimum Check', expression: 'NAICOM Revised Compulsory 3rd-Party Motor Rate (2023+): Private Cars ₦15,000/yr ─▶ ₦3,000,000 3rd-Party Property Limit + Death/Injury Cover!', notes: 'Wait: Verify current motor tariff limits cleanly with licensed insurers/NIID before assuming old ₦1M legacy caps!' },
    ],
    sections: [
      {
        heading: 'Choosing Between Third-Party, TPFT & Comprehensive Tiers',
        paragraphs: [
          'Who are the three "Parties" in insurance? First Party = YOU (the insured vehicle owner); Second Party = the Insurance Company; Third Party = innocent outside pedestrians, cyclists, lampposts, and other motorists injured or hit by your vehicle! Under Nigeria’s Motor Vehicles (Third Party Insurance) Act, driving ANY motor vehicle on public roads without valid Third-Party cover is a criminal offence.',
          'Smart car owners match cover cleanly to car value: old low-value jalopies frequently buy affordable statutory Third-Party (shielding against crippling third-party lawsuits!), budget mid-value drivers guarded by overnight parking buy Third-Party Fire & Theft, and high-value or bank-financed cars invest in Comprehensive Motor Insurance covering accidental impact, windscreen shatter, flood submergence, theft, and malicious damage—watch out though: driving drunk, unlicensed, overloading passengers, or secretly turning a private car into a paid Uber/taxi voids Comprehensive claims!',
        ],
      },
      {
        heading: 'Claims Speedups, Excesses & Fighting Fake Stickers via NIID',
        paragraphs: [
          'For decades, roadside touts printed counterfeit ₦2,000 "Third-Party Papers" that vanished when real accidents happened! Today NAICOM and the Nigerian Insurers Association (NIA) verify every legitimate motor certificate live on the NIID portal and USSD (`*565*11#`)—zero NIID match means illegal uninsured driving!',
          'Read Comprehensive schedules carefully for Compulsory Youthful Driver Excess (extra self-paid slice if an inexperienced <25-year driver crashes), Windscreen Replacement limits (often protects No-Claim Discount when claimed alone!), Personal Effects limits inside boots, and optional Riot/Flood extensions.',
        ],
      },
    ],
    typesList: [
      { name: 'Four Historical & Active Cover Levels', description: 'Act-Only (injury/death only—obsolete in practice), Third-Party Only (injury + 3rd-party property), TPFT (+ own fire/theft), Comprehensive (all-in own crash + 3rd party).', example: 'ECOWAS Brown Card extends Nigerian Third-Party liability smoothly across Benin, Togo, and Ghana highways!' },
      { name: 'Common Motor Policy Exclusions', description: 'DUI alcohol/drug driving, invalid/expired driver’s licence, mechanical/tyre wear & tear, unlicensed commercial hire on private cover.', example: 'Normal worn brake pads or punctured tyres are wear-and-tear—NEVER insured!' },
      { name: 'Vehicle Fleet & Commercial Upgrades', description: 'Goods-in-Transit cover (protects truck cargo separately!), Commercial Passenger Liability, Agreed-Value Vintage Cover.', example: 'Third-Party motor cover protects external traffic victims—NOT the bags of cement inside the trailer!' },
    ],
    characteristics: [
      'Third-Party covers damage caused BY you TO OTHERS—never damage to YOUR own vehicle’s bodywork.',
      'Comprehensive repairs YOUR own vehicle alongside Third-Party injury and property payouts.',
      'Mechanical engine failure, rusty exhausts, and bald tyre blowouts without impact count as uninsurable wear-and-tear.',
      'Valid genuine Nigerian certificates register instantaneously inside the central NIID verification database.',
    ],
    advantages: [
      'Mandatory Third-Party stops innocent accident victims from dying bankrupt when hit by modest-income motorists.',
      'Comprehensive shields families against devastating total loss from car theft, expressway wrecks, or flash flooding.',
      'Knock-for-Knock agreements settle minor two-car Comprehensive scratches weeks faster without court trials.',
    ],
    disadvantages: [
      'Fake unverified roadside certificates still fool careless motorists until FRSC/Police or crashes expose them.',
      'Comprehensive quotes feel steep against soaring spare-part inflation for imported luxury SUVs.',
      'Using a private-insured saloon commercially on ride-hailing apps without commercial endorsement silently voids cover!',
    ],
    table: {
      title: 'Motor Insurance Coverage Matrix (What Each Policy Pays)',
      headers: ['Loss Event', 'Third-Party Only (TPO)', '3rd-Party Fire & Theft (TPFT)', 'Comprehensive'],
      rows: [
        ['You injure/kill pedestrian or crash other car', '✔ YES (Covered!)', '✔ YES (Covered!)', '✔ YES (Covered!)'],
        ['Thief steals YOUR insured parked car', '✘ NO', '✔ YES (Covered!)', '✔ YES (Covered!)'],
        ['Electrical fire burns YOUR parked car', '✘ NO', '✔ YES (Covered!)', '✔ YES (Covered!)'],
        ['YOU hit a concrete median wrecking YOUR bumper', '✘ NO', '✘ NO', '✔ YES (Covered!)'],
        ['Bald tyre wears out normally / engine sludge', '✘ NO (Wear & Tear)', '✘ NO (Wear & Tear)', '✘ NO (Wear & Tear)'],
      ],
    },
    diagram: {
      title: 'Identifying 1st, 2nd & 3rd Parties at a Road Accident',
      ascii:
        '  [YOU: Insured Driver = 1ST PARTY] ◀─── Policy Contract ───▶ [YOUR INSURER = 2ND PARTY]\n' +
        '                 │\n' +
        '        (Accidental Collision)\n' +
        '                 ▼\n' +
        '  [PEDESTRIAN / OTHER CAR / SHOP WALL = 3RD PARTY!]  ◀── Protected MANDATORILY by Law!',
      description: 'Mandatory Third-Party law protects innocent 3rd Parties first; upgrade to Comprehensive to protect 1st-Party asset value.',
    },
    workedExamples: [
      {
        problem: 'Emeka holds Third-Party Only (TPO) Motor Insurance on his Corolla. While driving validly in Lagos, he sneezes, loses control, smashes into Mr. Bello’s parked Jeep (₦2.2M repair) AND wrecks Emeka’s own Corolla radiator/bonnet (₦1.4M repair). Exactly how much will Emeka’s TPO insurer pay toward (a) Mr. Bello’s Jeep and (b) Emeka’s Corolla?',
        steps: [
          '(a) Mr. Bello’s Jeep = Third-Party Property Liability -> Within statutory ₦3M property limit -> Insurer pays ₦2,200,000 cleanly to fix Mr. Bello’s Jeep!',
          '(b) Emeka’s own Corolla damage -> Under Third-Party Only, 1st-Party own crash damage is completely EXCLUDED -> Insurer pays ₦0 for Emeka’s Corolla!',
        ],
        answer: 'Pays ₦2,200,000 for Mr. Bello’s Jeep (3rd Party); pays ₦0 for Emeka’s own Corolla (requires Comprehensive!).',
      },
      {
        problem: 'Chidi insures his private saloon Comprehensively at private-use rate, then secretly joins Bolt/Uber full-time carrying paying riders daily without informing his underwriter. When a passenger-trip collision wrecks the car, explain why the insurer rejects his claim AND how the third-party pedestrian victim stays protected.',
        steps: [
          'Claim Rejection on Own Car: Secret commercial passenger carrying breaches Utmost Good Faith & the "Private Use Only" Policy Limitation (massive unreported mileage hazard!) -> Chidi’s own car repairs denied!',
          'Third-Party Road Safety Law Protection: Under statutory compulsory Third-Party rules, insurers often compensate innocent injured pedestrians directly FIRST and then sue Chidi cleanly to recover that payout!',
        ],
        answer: 'Own crash claim denied due to unauthorized commercial use; innocent injured pedestrians remain protected by statute (with insurer recovery rights against Chidi).',
      },
    ],
    keyPoints: [
      'Third-Party Only is the legal minimum on Nigerian roads—paying innocent 3rd-party victims/property ONLY, never your own crash.',
      'Third-Party Fire & Theft adds protection if your car catches fire or is stolen, still excluding your own impact collision.',
      'Comprehensive adds accidental crash, overturn, flood, and collision repairs on your own vehicle.',
      'Verify every genuine certificate on the Nigerian Insurance Industry Database (NIID) to avoid fake paper scams.',
      'Exclusions deny claims involving drunk driving, expired licences, mechanical wear-and-tear, or undisclosed commercial taxi use.',
    ],
    topicSummary:
      'Understanding Third-Party, TPFT, and Comprehensive motor distinctions, NIID digital verification, and usage warranties prevents devastating uninsured roadside surprises.',
    practiceQuestions: [
      { question: 'Define "1st Party", "2nd Party", and "3rd Party" inside a Motor Insurance contract.', answer: '1st Party = the insured vehicle owner/driver; 2nd Party = the Insurance Company; 3rd Party = any external pedestrian, passenger, other motorist, or damaged fence/shop.', explanation: 'Statutory law focuses on 3rd-Party protection.' },
      { question: 'State one loss covered by Third-Party Fire & Theft (TPFT) that is NOT covered by Third-Party Only, and one loss still NOT covered.', answer: 'Covered by TPFT (not TPO): Theft or fire destruction of the insured’s own parked car; Still NOT covered: Accidental collision damage to the insured’s own car caused by hitting a pole/car.', explanation: 'Need Comprehensive for own collision damage.' },
      { question: 'How does the NIID (*565*11# / portal) protect Nigerian motorists and FRSC/Police patrols?', answer: 'Provides real-time instant electronic verification confirming whether a motor insurance certificate is authentic and active rather than a forged street photocopy.', explanation: 'Operated by NIA.' },
      { question: 'Explain a "Knock-for-Knock" agreement between two motor insurance companies.', answer: 'Standing agreement whereby after a collision between two comprehensively insured drivers, each insurer repairs its own client’s car immediately regardless of legal fault—cutting costly court delays.', explanation: 'Often preserves innocent driver’s NCD if clearly blameless.' },
      { question: 'Give three standard actions or defects that void a Comprehensive Motor Insurance payout.', answer: 'Driving under alcohol/drug influence, driving without a valid driver’s licence, and secret commercial hire use under private-use premium.', explanation: 'Plus deliberate racing or bald-tyre negligence.' },
      { question: 'Explain the purpose of the ECOWAS Brown Card scheme for Nigerian cross-border hauliers.', answer: 'Provides seamless automatic Third-Party motor liability recognition across neighbouring West African ECOWAS countries without buying fresh border policies at every frontier.', explanation: 'Boosts regional trade transit.' },
    ],
  },
  {
    id: 'sss-insurance-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-insurance',
    term: 'Second Term',
    order: 11,
    title: 'Fire, Burglary & Property Insurance',
    summary:
      'Standard Fire Policy ("Fire, Lightning & Domestic Explosion" + Special Perils like Flood/Storm/Riot), Burglary & Housebreaking (Forcible Entry Requirement vs Sneak Theft!), Business Interruption (Consequential Loss!), Goods-in-Transit, and All-Risks Home/Gadget covers.',
    readMinutes: 16,
    notes: [],
    introduction:
      'When electrical arcs ignite a Kano textile warehouse overnight, two financial nightmares hit simultaneously: first, ₦40 million of burnt inventory and charred roof trusses; second, six dead months without sales revenue while staff salaries and shop loans keep ticking! Property Insurance pairs Fire + Special Perils and Burglary (Forcible Entry!) alongside Consequential Loss (Business Interruption) to rebuild both physical bricks AND lost trading profits.',
    definitions: [
      { term: 'Standard Fire Policy Core Perils', meaning: 'Basic commercial/home fire cover indemnifies direct physical damage from accidental FIRE (actual ignition!), LIGHTNING, and limited domestic gas/boiler EXPLOSION—plus firefighting water/smoke damage!' },
      { term: 'Special Perils Extensions', meaning: 'Optional add-ons attached to Standard Fire covering Storm/Tempest, Flood, Burst Water Pipes, Impact by stray trucks, Malicious Damage, and Strike/Riot!' },
      { term: 'Consequential Loss (Business Interruption)', meaning: 'Vital twin policy paying lost Gross Profit and continuing Fixed Overheads (staff salaries, rent) AFTER an insured Fire halts normal shop/factory trading while rebuilding!' },
      { term: 'Burglary vs Theft (Forcible Entry Rule)', meaning: 'Commercial BURGLARY policies indemnify loss strictly following "Forcible & Violent Breaking Into or Out of Locked Premises" (broken padlock, smashed window)—NOT casual daytime shoplifting or mysterious stock shortages ("walk-in sneak theft")!' },
      { term: 'Proximate Heat Scorching Rule', meaning: 'Mere scorching/melting from an iron left on fabric WITHOUT actual flaming ignition (e.g., cigarette blister without blaze) is NOT "Fire" under strict standard fire definitions!' },
    ],
    formulas: [
      { label: 'Complete Business Fire Protection Formula', expression: 'Standard Fire (Walls/Stock) + Special Perils (Flood/Storm/Riot) + Business Interruption (Lost Sales!) = Total Resilience!', notes: 'Note: Business Interruption pays ONLY if triggered directly by an active material Property Fire/Peril claim!' },
      { label: 'Burglary First-Loss Policy Formula', expression: 'First-Loss Policy lets huge warehouses insure ONLY max realistic single-lorry theft load (say ₦20M out of ₦200M total iron stock) WITHOUT Average Clause penalty!', notes: 'Smart cost saver because thieves cannot steal 200 tonnes of steel beams in one quiet midnight van!' },
    ],
    sections: [
      {
        heading: 'Standard Fire, Special Perils & Business Interruption Synergy',
        paragraphs: [
          'Read Fire policy fine print cleanly: "Fire" legally requires actual accidental flame ignition—meaning clothes ruined slowly inside an over-hot tumble dryer with zero flame aren’t covered, though flame spreading from an electrical short-circuit IS! Note too that Standard Fire ALWAYS includes an Average Clause punishing under-insurance severely—and remember property policies DO NOT restore lost 6-month sales while contractors rebuild walls unless Business Interruption (Consequential Loss) sits alongside!',
          'In Nigeria’s rainy season and unpredictable weather, adding Special Perils (Flood, Windstorm, Falling Trees, Vehicle Impact, and Riot/Strike Civil Commotion) ensures roofs ripped off by storms or goods ruined by flash floods trigger clean payouts alongside Fire.',
        ],
      },
      {
        heading: 'Burglary, Fidelity Guarantee, Money & All-Risks Protections',
        paragraphs: [
          'Storekeepers frequently misunderstand Commercial Burglary Insurance: insurers pay ONLY when crisp physical evidence proves violent forcible breaking in/out (crowbarred door, cut iron burglary-proof bars, roof break-in)! If a cashier simply leaves a door open and a shoplifter walks out unnoticed, commercial Burglary declines ("Inventory shrinkage / walk-in shoplifting")—requiring Fidelity Guarantee Insurance if dishonest employees embezzle cash/stock, Money Insurance for armed cash-in-transit / locked safe holdups, and All-Risks cover for portable laptops and wedding jewellery!',
        ],
      },
    ],
    typesList: [
      { name: 'Property & Pecuniary Policy Suite', description: 'Fire & Special Perils, Business Interruption (Consequential Loss), Burglary (Forcible), Goods-in-Transit (GIT), Fidelity Guarantee, Money-in-Safe.', example: 'Fidelity Guarantee protects companies against trusted bursar/accountant embezzlement!' },
      { name: 'Householder Comprehensive Policy', description: 'Combines Building Fire/Storm + Contents Fire/Theft (+ walk-in domestic theft!) + Family Personal Liability under one neat package.', example: 'Replaces appliances, furniture, and burst pipe ceilings in one domestic contract.' },
      { name: 'Material Proviso on Consequential Loss', description: 'Business Interruption requires a valid underlying Fire/Material Damage Policy paying first so burnt roofs actually get repaired swiftly!', example: 'If landlord has zero fire cover leaving burnt walls closed 3 years, business loss drags endlessly.' },
    ],
    characteristics: [
      'Fire cover requires actual unintended ignition ("flame") outside normal fireplaces/ovens—not mere smoke/scorch without fire.',
      'Standard Fire alone reimburses physical assets only—Business Interruption covers ongoing fixed salaries and lost net profits during rebuilding.',
      'Commercial Burglary requires visible evidence of forcible & violent entry or exit.',
      'First-Loss policies avoid severe Average Clause penalties where thieves physically cannot haul an entire massive factory’s stock away at once.',
    ],
    advantages: [
      'Business Interruption prevents surviving factories from firing loyal technicians and defaulting on loans during 6-month rebuilds.',
      'Goods-in-Transit + Money Insurance protect Nigerian distribution vans against highway armed robbery.',
      'First-Loss Burglary saves giant heavy-metal/timber wholesalers steep premiums fairly.',
    ],
    disadvantages: [
      'Commercial Burglary excludes mysterious shoplifting and unforced daytime till thefts—surprising careless owners.',
      'Leaving property Sum Insured stale amidst rapid construction inflation triggers harsh Average Clause cuts!',
      'Riot/Civil Commotion requires explicit Special Perils endorsement unless added upfront.',
    ],
    table: {
      title: 'Commercial Property & Pecuniary Insurance Portfolio',
      headers: ['Policy Class', 'What Disaster It Indemnifies', 'Key Condition / Exclusion'],
      rows: [
        ['Fire & Special Perils', 'Building/stock ruined by fire, lightning, storm, flood', 'Strictly carries Average Clause; requires actual fire'],
        ['Consequential Loss (BI)', 'Lost Gross Profit & standing staff salaries post-fire', 'Requires active material Fire claim + Indemnity Period'],
        ['Commercial Burglary', 'Stock stolen via violent forcible entry/exit', 'Excludes walk-in shoplifting & employee collusion'],
        ['Fidelity Guarantee', 'Dishonest employee cash/stock embezzlement', 'Requires employer regular accounting audits!'],
        ['Goods-in-Transit (GIT)', 'Highway theft, fire, or truck crash loss of cargo', 'Separate from Vehicle Motor Third-Party policy!'],
      ],
    },
    diagram: {
      title: 'Dual Impact of Fire: Material Damage + Consequential Loss',
      ascii:
        '                 [FACTORY ELECTRICAL FIRE STRIKES!]\n' +
        '                 ╱                                ╲\n' +
        '                ▼                                  ▼\n' +
        '  [1. Physical Burnt Roof & Machines]      [2. 6 Months Zero Sales + Ongoing Staff Pay]\n' +
        '   ──▶ Covered by FIRE POLICY!              ──▶ Covered by CONSEQUENTIAL LOSS POLICY!',
      description: 'Physical fire cover rebuilds assets while Consequential Loss keeps salaries and bank loans paid during repairs.',
    },
    workedExamples: [
      {
        problem: 'After a short-circuit fire shuts down an Ibadan plastics factory for 4 months while machines are replaced: (1) Fire policy pays ₦35M for burnt extruders, yet the owner still loses ₦18M in fixed technician salaries, rent, and missed profit! Name the exact missing policy he should have bought. (2) Separately, two weeks later, a store boy casually forgets to lock the front shop glass, and someone walks in unnoticed taking ₦400k of phones. Will Commercial Burglary pay?',
        steps: [
          '(1) Missing Policy: Consequential Loss (Business Interruption) Insurance—explicitly engineered to replace lost gross profit and pay standing wages during insured post-fire downtime!',
          '(2) Walk-in Store Theft: NO! Commercial Burglary requires clear evidence of FORCIBLE & VIOLENT entry/exit (broken lock/smashed glass). Unforced casual shoplifting or open-door pilferage is excluded!',
        ],
        answer: '(1) Consequential Loss / Business Interruption Insurance; (2) No—Commercial Burglary excludes unforced open-door theft.',
      },
      {
        problem: 'Contrast a standard Full-Value Burglary policy against a "First-Loss Burglary Policy" for a store holding ₦100,000,000 worth of heavy bagged cement.',
        steps: [
          'Full Value Risk: Thieves with one midnight lorry can physically steal max ~₦10M of heavy bags—insuring ₦100M wastes money, yet insuring ₦10M normally triggers a brutal 90% Average Clause penalty!',
          'First-Loss Policy Solution: Insurer agrees explicitly to cover up to ₦10,000,000 "First Loss" WITHOUT applying the Average Clause—charging fair premium on ₦10M realistic burglary exposure!',
        ],
        answer: 'First-Loss waives the Average Clause for bulky stock too heavy for burglars to carry away all at once.',
      },
    ],
    keyPoints: [
      'Standard Fire covers accidental Fire ignition, Lightning, and basic domestic Explosion—expanding via Special Perils for Flood/Storm/Riot.',
      'Pair Fire cover with Consequential Loss (Business Interruption) to pay ongoing wages and lost profit during rebuilding.',
      'Commercial Burglary requires visible evidence of Forcible & Violent Breaking Into or Out of locked premises.',
      'Use Fidelity Guarantee against dishonest staff embezzlement and Goods-in-Transit for moving highway cargo.',
      'First-Loss Burglary policies waive the Average Clause for heavy bulky stock impossible to steal all at once.',
    ],
    topicSummary:
      'Coordinating Fire & Special Perils, Business Interruption, Forcible-Entry Burglary, Fidelity Guarantee, and Goods-in-Transit builds seamless commercial property protection.',
    practiceQuestions: [
      { question: 'Name the three core perils covered automatically under a Standard Fire Insurance policy.', answer: 'Fire (actual accidental ignition), Lightning, and limited domestic Gas/Boiler Explosion.', explanation: 'Storm, flood, and riot require Special Perils extensions.' },
      { question: 'Explain the crucial protection gap filled by Consequential Loss (Business Interruption) Insurance after a warehouse fire.', answer: 'Standard Fire pays ONLY for burnt walls/stock, whereas Business Interruption pays lost net profit and ongoing standing costs (wages, rent, loan interest) while closed for repairs.', explanation: 'Saves profitable firms from cashflow collapse.' },
      { question: 'Why does a Commercial Burglary insurer reject a claim where stock vanished cleanly through an unlocked daytime shop door?', answer: 'Because Commercial Burglary covers ONLY theft accompanied by forcible and violent breaking into or out of securely locked premises—not unforced sneak shoplifting.', explanation: 'Locks must show physical tampering.' },
      { question: 'Differentiate between Fidelity Guarantee Insurance and Money Insurance.', answer: 'Fidelity Guarantee protects employers against internal fraud/embezzlement by trusted staff, whereas Money Insurance covers armed robbery/theft of cash in safes or in transit to banks.', explanation: 'Internal staff dishonesty vs external robbery.' },
      { question: 'What is a "First-Loss Policy" in Burglary insurance, and what type of business benefits most?', answer: 'A policy capping Sum Insured at maximum probable single-raid loss without applying the Average Clause; benefits wholesalers of heavy bulky items (cement, steel bars, timber) thieves cannot carry away completely in one night.', explanation: 'Avoids paying full-value premiums needlessly.' },
      { question: 'Distinguish Goods-in-Transit (GIT) Insurance from Motor Vehicle Insurance.', answer: 'Motor Insurance covers the lorry vehicle and road third parties, whereas Goods-in-Transit specifically insures the commercial merchandise loaded inside that truck against crash, fire, or highway theft.', explanation: 'Truck owners/shippers buy both separately.' },
    ],
  },
  {
    id: 'sss-insurance-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-insurance',
    term: 'Second Term',
    order: 12,
    title: 'Marine & Aviation Insurance',
    summary:
      'Marine Hull, Marine Cargo, Freight & P&I Liability; Voyage vs Time Policies; Institute Cargo Clauses (A: All Risks, B: Intermediate, C: Named Basic); Particular Average (partial individual loss) vs General Average (shared Jettison sacrifice!); Constructive vs Actual Total Loss; and Aviation Hull + Passenger Liability.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Imagine a container ship battling fierce Atlantic swells off Lagos when fire breaks out in Hold 2: the Captain makes an agonizing split-second call to throw Mr. Ade’s 40 heavy containers overboard ("Jettison") so the remaining 500 containers AND the ship don’t sink together! Who pays for Mr. Ade’s sacrificed cargo? Centuries-old Maritime Law settles it brilliantly through General Average—uniting Marine & Aviation insurance in global trade!',
    definitions: [
      { term: 'Marine Insurance Branches (Hull, Cargo, Freight, P&I)', meaning: 'HULL covers the physical ship structure & machinery; CARGO protects imported/exported containers (using Institute Cargo Clauses A, B, or C); FREIGHT protects shipowner shipping fees; P&I (Protection & Indemnity) covers port/oil-spill/crew liabilities!' },
      { term: 'Actual Total Loss (ATL) vs Constructive Total Loss (CTL)', meaning: 'ATL = ship/cargo sinks to the ocean floor or burns completely beyond recovery; CTL = ship sits battered ashore where towing + repair cost EXCEEDS the ship’s entire repaired value (owner issues "Notice of Abandonment" claiming full total loss!).' },
      { term: 'Particular Average vs General Average', meaning: 'PARTICULAR AVERAGE = accidental partial loss falling purely on ONE unlucky owner (saltwater leaks ruining 10 bags of sugar alone); GENERAL AVERAGE = deliberate emergency sacrifice (Jettison/fire-flooding hold) made to save the ENTIRE voyage—shared proportionally by Shipowner + ALL surviving cargo owners!' },
      { term: 'Institute Cargo Clauses (A, B, C)', meaning: 'Global marine cargo grades: Clause A = broadest "All Risks" cover; Clause B = mid-tier (adds earthquake, washing overboard, sea-water entry); Clause C = bare minimal catastrophe cover (fire, sinking, collision—excludes petty rain/pilferage!).' },
      { term: 'Aviation Insurance', meaning: 'High-limit specialized underwriting covering aircraft Hull, Passenger Injury Liability (Montreal Convention), Third-Party ground crash liability, and Airport Hangar keepers.' },
    ],
    formulas: [
      { label: 'Marine Policy Term Types', expression: 'Voyage Policy (One trip: Lagos ─▶ Rotterdam)  │  Time Policy (Fixed 12 months)  │  Floating/Open Cover (Frequent importers!)', notes: 'Notice Marine Cargo requires Insurable Interest strictly AT TIME OF LOSS (handles mid-sea CIF sales cleanly!).' },
      { label: 'Constructive Total Loss (CTL) Financial Test', expression: 'IF (Cost to Salvage + Repair Damaged Vessel)  >  Final Repaired Vessel Market Value  ──▶  Declare CTL!', notes: 'Note: In Marine jargon, "Average" NEVER means mean arithmetic—historic sea term meaning PARTIAL LOSS!' },
    ],
    sections: [
      {
        heading: 'Marine Branches, Institute Cargo Clauses & Voyage vs Time Rules',
        paragraphs: [
          'Nearly 90% of global imports arrive by sea, anchored by four Marine protections: Hull & Machinery (ship + tug engines), Marine Cargo (the exporter/importer’s containers), Freight (earnings lost if cargo fails arrival when payable at destination), and Protection & Indemnity P&I Clubs (mutual ocean pools covering giant oil spills, dock crashes, and crew injuries). Notice too that Marine policies carry crucial implied Warranties—Seaworthiness (hull must start voyage fit for ocean!), Legality (zero smuggling!), and No Unjustified Deviation off charted shipping routes.',
          'When Nigerian importers insure cargo under CIF terms, brokers choose Institute Cargo Clause C (cheapest bare major-disaster perils: sinking, grounding, fire), Clause B (adds earthquake, volcanic/storm seawater & washing overboard), or Clause A ("All Risks"—essential for high-value electronics, delicate machines, and pilferage-prone consumer packs!).',
        ],
      },
      {
        heading: 'General Average Sacrifice, Particular Average & Aviation Risks',
        paragraphs: [
          'Never confuse Marine "Average" with Excel arithmetic! In Marine law, Average means PARTIAL LOSS: Particular Average hits ONE unlucky carton accidentally (say storm spray spoils only YOUR cotton bale—your own Clause A/B cargo policy pays or doesn’t), whereas General Average (GA) invokes sacred York-Antwerp Rules whenever the Captain intentionally sacrifices property or hires emergency tugs solely to save EVERY ship & cargo stake from total peril! Every survivor—even containers untouched by water!—must contribute pro-rata cash into the GA pool before customs releases their containers at Apapa.',
          'Aviation Insurance parallels Marine’s colossal catastrophe scale: commercial airlines insure Boeing/Airbus Hulls worth $100M+ alongside passenger & third-party ground catastrophe limits split worldwide across giant Reinsurance syndicates.',
        ],
      },
    ],
    typesList: [
      { name: 'Marine Policy Formats', description: 'Voyage Policy (port-to-port trip), Time Policy (up to 12 months—standard for Ship Hulls), Mixed Policy, Floating/Open Policy (pre-insures continuous shipments automatically!).', example: 'Big importers love Open Cargo Cover so forgotten individual shipments never sail uninsured!' },
      { name: 'General Average Requirements', description: '1. Real common peril threatening ship+cargo; 2. Intentional voluntary extraordinary sacrifice (e.g., Jettison or flooding fire hold); 3. Sacrifice succeeds in saving venture!', example: 'If the ship still sinks completely anyway, General Average sharing cannot rescue zero saved value!' },
      { name: 'Aviation Cover Sections', description: 'Aircraft Hull (crash/ground/hangar), Passenger Liability (baggage/injury/death), Third-Party Liability (buildings/crowd below), War/Hijack extension.', example: 'Compulsory strict NCAA compliance keeps Nigerian commercial air licences active.' },
    ],
    characteristics: [
      'Marine Cargo Insurable Interest is required strictly AT LOSS TIME only—permitting seamless CIF sale endorsements mid-voyage.',
      'Marine "Average" always denotes Partial Loss (Particular = accidental individual; General = shared intentional rescue sacrifice!).',
      'Deviation off agreed voyage path without storm/rescue emergency breaches implied Marine Warranty, discharging insurer liability.',
      'Institute Cargo Clause A offers widest All-Risks cargo protection; Clause C covers named catastrophic casualties ONLY.',
    ],
    advantages: [
      'Unlocks international bank Letters of Credit (L/C)—banks refuse financing Lagos imports without clean Marine Cargo certificates!',
      'General Average gives ship captains legal freedom to dump burning/heavy cargo immediately to save human crew lives and ship stability.',
      'Floating/Open policies eliminate tedious individual per-shipment paperwork for frequent traders.',
    ],
    disadvantages: [
      'Cargo stuck under a General Average ("GA Bond") hold sits delayed at port until every shipper posts Average Adjuster security guarantees!',
      'Clause C bare minimum import policies shock unwary importers with ₦0 payouts when containers suffer rainwater rust or dock theft.',
      'Global Aviation & Marine Hull rates swing sharply upward after regional war or piracy warnings ("War Risk Surcharges"!).',
    ],
    table: {
      title: 'Particular Average vs General Average vs Total Losses',
      headers: ['Marine Loss Term', 'Cause & Intent', 'Who Bears Financial Loss?'],
      rows: [
        ['Particular Average', 'Accidental partial damage (e.g., leaky pipe wets 1 pallet)', 'That single affected owner/insurer ONLY'],
        ['General Average (GA)', 'Voluntary deliberate sacrifice (Jettison) saving whole ship', 'Shared proportionally by Shipowner + ALL saved cargo owners!'],
        ['Actual Total Loss (ATL)', 'Vessel totally destroyed / sunk unrecoverably', 'Full 100% Sum Insured paid (no salvage needed)'],
        ['Constructive Total Loss (CTL)', 'Repair/rescue cost > repaired value of ship', 'Owner serves Notice of Abandonment -> 100% paid!'],
      ],
    },
    diagram: {
      title: 'How General Average Protects Sacrificed Cargo Owners',
      ascii:
        '  [Storm Crisis: Captain Jettisons Trader A’s ₦20M Cargo to Save ₦400M Ship + Trader B/C Cargo]\n' +
        '                                              │\n' +
        '                                  [All Venture Safely Reaches Apapa!]\n' +
        '                                              │\n' +
        '               ▼                              ▼                              ▼\n' +
        '    [Shipowner Pays Fair %]     [Trader B Cargo Pays Fair %]     [Trader C Cargo Pays Fair %]\n' +
        '                     └──────────────▶  Indemnifies Trader A Fairly!  ◀──────────────┘',
      description: 'Under York-Antwerp Rules, every rescued stakeholder reimburses the sacrificed cargo owner proportionally—backed by their Cargo policies.',
    },
    workedExamples: [
      {
        problem: 'A cargo vessel valued at ₦600M carries Trader X’s machinery (₦200M) and Trader Y’s rice (₦200M)—Total Adventure Value = ₦1,000M. Hit by fire off Cotonou, the Captain deliberately floods Hold 2 ruining Trader Y’s ₦100M rice batch cleanly to save the entire ship and remaining cargo! Calculate each party’s General Average contribution toward Trader Y’s ₦100M sacrifice.',
        steps: [
          'Verify General Average: Intentional extraordinary sacrifice (flooding fire hold) in real common peril that saved the remaining adventure cleanly -> True General Average!',
          'Total Contributory Value (including sacrificed property so Trader Y shares fairly too!) = ₦600M (Ship) + ₦200M (X) + ₦200M (Y) = ₦1,000M.',
          'Contribution Rate = ₦100M ÷ ₦1,000M = 10% across ALL parties!',
          'Shipowner pays 10% × ₦600M = ₦60M; Trader X pays 10% × ₦200M = ₦20M; Trader Y absorbs 10% × ₦200M = ₦20M -> Net payment TO Trader Y = ₦60M + ₦20M = ₦80M (recovering ₦80M leaving same fair 10% share lost as everyone else!).',
        ],
        answer: 'General Average 10% rate: Shipowner pays ₦60M, Trader X pays ₦20M, Trader Y absorbs fair ₦20M (each losing exactly 10%!).',
      },
      {
        problem: 'Contrast Institute Cargo Clause A against Clause C for a Nigerian phone importer, and distinguish ATL from CTL.',
        steps: [
          'Clauses: Clause C covers ONLY extreme perils (ship sinking, collision, fire) leaving container theft or seawater rain unpaid; Clause A ("All Risks") protects high-value electronics against dock pilferage, breakage, and water damage!',
          'ATL vs CTL: ATL means ship literally sank beyond recovery; CTL means battered vessel survives ashore yet towing + rebuild costs MORE than the finished ship is worth!',
        ],
        answer: 'Electronics demand Institute Cargo Clause A (not bare C); ATL = total physical destruction while CTL = uneconomical repair > repaired value.',
      },
    ],
    keyPoints: [
      'Marine insurance splits across Hull (vessel), Cargo (goods—Institute Clauses A, B, C), Freight, and P&I third-party liabilities.',
      'Particular Average falls accidentally on one single owner; General Average spreads deliberate Jettison/rescue sacrifices across ALL saved stakeholders.',
      'Actual Total Loss = irrecoverable destruction; Constructive Total Loss = repair/salvage cost exceeds market repaired value.',
      'Marine implies Seaworthiness, Legality, and No-Deviation warranties alongside Time-of-Loss Insurable Interest.',
      'Aviation insures aircraft Hull, Passenger injuries, and catastrophic third-party ground liabilities.',
    ],
    topicSummary:
      'Understanding Marine Hull/Cargo Clauses, General Average sacrifice sharing, Total Loss thresholds, and Aviation covers anchors safe global import-export trade.',
    practiceQuestions: [
      { question: 'Differentiate cleanly between Particular Average and General Average in Marine Insurance.', answer: 'Particular Average is an accidental partial loss borne solely by the unlucky owner/insurer (e.g., rusted single crate); General Average is an intentional rescue sacrifice (e.g., Jettison) made for common safety and shared proportionally by shipowner and ALL saved cargo owners.', explanation: 'General Average requires intentional rescue in real common peril.' },
      { question: 'Name the four core subdivisions of Marine Insurance.', answer: 'Hull Insurance (vessel), Cargo Insurance (merchandise), Freight Insurance (carriage fee), and P&I Protection & Indemnity Liability.', explanation: 'Often insured across specialized syndicates.' },
      { question: 'Arrange Institute Cargo Clauses A, B, and C from NARROWEST to WIDEST coverage protection.', answer: 'Clause C (narrowest catastrophe perils only) -> Clause B (intermediate) -> Clause A (widest All-Risks coverage).', explanation: 'Match fragile high-value goods to Clause A.' },
      { question: 'Distinguish between Actual Total Loss (ATL) and Constructive Total Loss (CTL) of a ship.', answer: 'ATL means the ship is completely destroyed, sunk, or irretrievably lost; CTL occurs when the vessel could technically be salvaged/repaired yet doing so costs MORE than its repaired market worth.', explanation: 'CTL requires tendering Notice of Abandonment.' },
      { question: 'State two "Implied Warranties" built automatically into every Marine Hull/Voyage policy even without printing.', answer: 'Warranty of Seaworthiness at sailing start, and Warranty of Legality (no smuggling/illegal cargo) — plus Non-Deviation off agreed route.', explanation: 'Breach voids insurer protection cleanly.' },
      { question: 'Why is Aviation Insurance heavily dependent on international Reinsurance syndicates?', answer: 'A single wide-body aircraft crash combines $100M+ hull damage with hundreds of high-limit passenger liability claims—far exceeding any single domestic insurer’s balance sheet.', explanation: 'Classic catastrophic risk pooling worldwide.' },
    ],
  },
  {
    id: 'sss-insurance-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-insurance',
    term: 'Second Term',
    order: 13,
    title: 'Health, Travel & Liability Cover',
    summary:
      'Health Maintenance Organizations (HMOs) & NHIA/NHIS social health schemes, Private Health vs Personal Accident insurance, Travel Insurance (medical evacuation, baggage/delay, Schengen visa mandates), and Third-Party Liability triad (Public, Product & Professional Indemnity).',
    readMinutes: 16,
    notes: [],
    introduction:
      'One emergency appendix surgery in Abuja, one suitcase lost in Heathrow transit, or one collapsing supermarket display injuring a customer can drain years of hard savings overnight! Beyond physical bricks and cars, modern Insurance shields your health (HMOs and Personal Accident), journeys (Travel Insurance), and legal liability against lawsuits (Public, Product, and Professional Indemnity cover).',
    definitions: [
      { term: 'Health Insurance & HMOs (NHIA)', meaning: 'Pre-paid medical pooling where individuals or employers pay predictable monthly/annual premiums so approved HMO hospitals treat malaria, surgery, or maternity cleanly without catastrophic out-of-pocket cash shocks!' },
      { term: 'Personal Accident Insurance', meaning: 'Fixed Benefit policy (NOT Indemnity!) paying pre-agreed lump sums for accidental death, loss of eyes/limbs, permanent disability, or temporary weekly wage replacement—covering accidents ONLY (excludes illness!).' },
      { term: 'Public Liability vs Product Liability', meaning: 'PUBLIC LIABILITY protects businesses against legal lawsuits when visitors/customers get injured/damaged on premises (e.g., wet grocery floor slip!); PRODUCT LIABILITY protects makers/retailers if defective toxic/exploding goods harm buyers AFTER leaving the shop!' },
      { term: 'Professional Indemnity Insurance', meaning: 'Mandatory liability shield for doctors, lawyers, architects, and accountants paying legal defense + compensation if negligent professional advice or surgical error harms clients!' },
      { term: 'Travel Insurance', meaning: 'Short trip-based package bundling urgent foreign hospital/medical evacuation, trip cancellation, delayed flight expenses, and lost baggage/passport protection.' },
    ],
    formulas: [
      { label: 'Core Health vs Personal Accident Distinction', expression: 'Health Insurance / HMO = Pays Hospital Medical Bills for BOTH Illness & Injury!\nPersonal Accident = Fixed Cash Lump Benefit for Sudden External ACCIDENTS ONLY (Zero Malaria/Illness)!', notes: 'Wait: classic exam trap—Personal Accident pays ZERO for sickness like typhoid or cancer!' },
      { label: 'Three Business Liability Shields', expression: 'On-Premises Visitor Falls ─▶ Public Liability  │  Faulty Sold Bottle Hurts Buyer ─▶ Product Liability\nDoctor / Engineer Error ─▶ Professional Indemnity!', notes: 'Wait: Employers’ Liability / NSITF Employee Compensation protects OWN workers injured on the job separately!' },
    ],
    sections: [
      {
        heading: 'Health Plans (NHIA / HMOs), Personal Accident & Travel Cover',
        paragraphs: [
          'Medical inflation pushes sudden hospital emergencies beyond average household savings. Under Nigeria’s National Health Insurance Authority (NHIA Act—expanding compulsory coverage cleanly across formal/informal citizens via accredited HMOs!), enrolled members pick primary clinics paying predictable capitation fees so everyday checkups, maternal care, and covered surgeries proceed without begging friends on social media.',
          'Meanwhile, frequent flyers and Schengen/UK travellers protect international budgets with Travel Insurance—because an un-insured emergency hospital bed in Europe or America easily exceeds $3,000 PER NIGHT alongside air ambulance evacuation fees ($50,000+)! And Personal Accident adds affordable 24/7 bodily fracture, dismemberment, and weekly disability benefits globally.',
        ],
      },
      {
        heading: 'Shielding Businesses Against Public, Product & Professional Lawsuits',
        paragraphs: [
          'Even ultra-careful firms face crippling lawsuits: a leaking chilled freezer floor sends an elderly customer crashing with a fractured hip (Public Liability—compulsory under Nigerian Public Building Occupiers’ rules!); a bottled ginger drink explodes or carries glass shards harming consumers nationwide (Product Liability + recall expense!); or an architectural calculation error cracks a multi-storey concrete beam (Professional Indemnity!).',
          'Smart professionals also verify "Claims-Made" wording on Professional Indemnity: unlike Occurrence motor policies, Professional Indemnity requires keeping an active continuous policy OPEN when the patient or client later discovers the old error and sues!',
        ],
      },
    ],
    typesList: [
      { name: 'Health & Disability Ecosystem', description: 'NHIA / HMO family plans, Private Major Medical, Critical Illness lump sum (cancer/stroke), Personal Accident, Employers’ Workmen Compensation (NSITF).', example: 'Critical Illness pays tax-free cash upon confirmed stroke/heart attack diagnosis!' },
      { name: 'Liability Cover Quartet', description: 'Public Liability (visitors), Product Liability (sold goods), Employers’ Liability / ECA (own staff), Professional Indemnity (specialists).', example: 'Note Nigerian Healthcare Professional Indemnity is STATUTORILY COMPULSORY!' },
      { name: 'Travel Policy Standard Benefits', description: 'Emergency Overseas Medical & Repatriation, Lost/Delayed Checked Luggage, Missed Flight Connections, Travel Cancellation, Personal Liability abroad.', example: 'Mandatory proof when applying for Schengen European visas!' },
    ],
    characteristics: [
      'Health HMOs manage direct hospital billing ("cashless access") using Referral codes for specialist care.',
      'Personal Accident covers external violent visible accidents ONLY—never internal disease.',
      'Public Building Liability and Healthcare Professional Indemnity are statutorily compulsory in Nigeria.',
      'Liability policies pay BOTH claimant legal damages AND expensive courtroom lawyer defense fees!',
    ],
    advantages: [
      'HMOs convert catastrophic unpredictable surgical emergencies into affordable monthly budgets, saving lives promptly.',
      'Travel Insurance prevents stranded overseas visa hospitalizations from bankrupting families back home.',
      'Liability policies protect small clinics, bakeries, and consultants from shutting down over one giant legal judgment.',
    ],
    disadvantages: [
      'HMO pre-authorization approval delays or poor hospital network exclusions occasionally frustrate urgent patients.',
      'Travel and Health policies strictly exclude undisclosed pre-existing medical conditions unless specifically rated.',
      'Extreme adventure sports (skydiving, racing) sit excluded from basic Travel & Personal Accident terms.',
    ],
    table: {
      title: 'Health, Personal Accident, Travel & Liability Quick Matrix',
      headers: ['Policy Class', 'Primary Trigger Covered', 'Key Classic Exclusion'],
      rows: [
        ['HMO / Health Plan', 'Hospital bills from illness, maternity & accident', 'Cosmetic vanity surgery / waiting-period exclusions'],
        ['Personal Accident', 'Bodily injury, dismemberment, accidental death only', 'NO internal illness (malaria, diabetes, cancer)'],
        ['Travel Insurance', 'Overseas emergency medical, lost bag, trip delay', 'Undeclared pre-existing conditions / extreme stunts'],
        ['Public Liability', 'Injury/damage to visiting public inside premises', 'Injuries to own paid staff (handled by NSITF ECA!)'],
        ['Product Liability', 'Injury/poisoning caused after item sells off-site', 'Cost of simply replacing the defective item itself'],
        ['Professional Indemnity', 'Financial/bodily harm from negligent expert advice', 'Intentional criminal fraud or dishonesty'],
      ],
    },
    diagram: {
      title: 'Mapping Business Liability Policies Around a Storefront',
      ascii:
        '  [Staff Worker Falls Off Ladder] ──▶ Employers’ / NSITF Employee Compensation\n' +
        '  [Customer Slips on Wet Aisle]   ──▶ PUBLIC LIABILITY!\n' +
        '  [Sold Kettle Explodes at Home]  ──▶ PRODUCT LIABILITY!\n' +
        '  [Pharmacist Dispenses Wrong Dose] ─▶ PROFESSIONAL INDEMNITY!',
      description: 'Each distinct relationship around a firm requires its exact matching liability boundary.',
    },
    workedExamples: [
      {
        problem: 'Classify each Nigerian business risk under the exact correct Liability Policy: (1) A patient sues a private hospital doctor for misreading an X-ray; (2) A grocery shopper breaks her ankle slipping on leaked cooking oil inside the aisle; (3) A consumer burns his hands when a newly purchased cooking-gas regulator explodes at home.',
        steps: [
          '(1) Doctor misreading X-ray -> Healthcare PROFESSIONAL INDEMNITY Insurance (compulsory in Nigeria!).',
          '(2) Shopper slipping on wet grocery aisle -> PUBLIC LIABILITY Insurance (Occupiers’ Liability on public premises!).',
          '(3) Sold gas regulator exploding at home -> PRODUCT LIABILITY Insurance!',
        ],
        answer: '(1) Professional Indemnity; (2) Public Liability; (3) Product Liability.',
      },
      {
        problem: 'Tunde buys ONLY a Personal Accident Policy, falls terribly ill with typhoid malaria spending ₦380,000 in hospital, and submits a claim. Will the policy pay? Explain what policy he actually needed.',
        steps: [
          'Payout Decision: ₦0 (DECLINED!). Personal Accident strictly covers violent external ACCIDENTAL injuries ONLY—excluding illness and infection completely!',
          'Policy Actually Needed: Medical Health Insurance / HMO plan (covering illness, consultation, drugs, and ward admission!).',
        ],
        answer: 'Declined (₦0)—Personal Accident excludes internal illnesses; he needed Health/HMO Insurance.',
      },
    ],
    keyPoints: [
      'HMOs and Nigeria’s NHIA transform unpredictable sickness and surgery bills into predictable pre-paid budgets.',
      'Personal Accident pays fixed benefits for external accidental injuries ONLY—never illness or disease.',
      'Travel Insurance protects overseas medical emergencies, evacuation, baggage loss, and trip cancellations.',
      'Public Liability protects against visitor/customer premises injuries; Product Liability covers defective sold goods.',
      'Professional Indemnity shields doctors, lawyers, engineers, and consultants against negligent advice lawsuits.',
    ],
    topicSummary:
      'Matching Health/HMO, Personal Accident, Travel, Public, Product, and Professional Indemnity protections safeguards citizens and businesses from medical and litigation ruin.',
    practiceQuestions: [
      { question: 'Differentiate sharply between Health Insurance (HMO) and Personal Accident Insurance.', answer: 'Health/HMO covers hospital treatment for BOTH illness/disease and injury (indemnity/direct service), whereas Personal Accident pays fixed cash benefits ONLY for external accidental injury or accidental death.', explanation: 'Illness claims fail under Personal Accident.' },
      { question: 'Contrast Public Liability Insurance against Product Liability Insurance using a bakery example.', answer: 'Public Liability covers a visiting customer slipping on wet bakery lobby tiles; Product Liability covers consumers sickened at home after eating contaminated bakery meat pies.', explanation: 'On-premises vs off-site post-sale defect.' },
      { question: 'Give three standard perils insured inside an international Travel Insurance policy.', answer: 'Emergency foreign medical care & evacuation, checked baggage loss/delay, and unforeseen flight/trip cancellation.', explanation: 'Often mandatory for Schengen visas.' },
      { question: 'Explain who needs Professional Indemnity Insurance and name one profession where Nigeria makes it compulsory.', answer: 'Specialists giving expert advice or clinical care (lawyers, architects, accountants, engineers); legally compulsory for Healthcare Professionals/Hospitals.', explanation: 'Covers legal defense and negligence damages.' },
      { question: 'What organization oversees national health insurance expansion across Nigeria via accredited HMOs?', answer: 'NHIA — National Health Insurance Authority.', explanation: 'Upgraded former NHIS mandate in 2022.' },
      { question: 'Why doesn’t a Public Liability policy pay compensation when a store’s own paid cashier twists her back lifting cartons?', answer: 'Employees’ on-duty injuries fall outside "Public" third-party claims and are handled instead under statutory Employers’ Liability / NSITF Employees’ Compensation.', explanation: 'Own workers vs visiting public.' },
    ],
  },
  {
    id: 'sss-insurance-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-insurance',
    term: 'Second Term',
    order: 14,
    title: 'Agricultural & Micro-Insurance',
    summary:
      'Why traditional banks refuse uninsured farms, Multi-Peril Crop vs Livestock & Poultry Insurance, Weather-Index Parametric Insurance (payouts triggered by satellite rain/drought!), NIRSAL & NAIC roles in Nigeria, and Micro-Insurance / Takaful for low-income traders & artisans.',
    readMinutes: 17,
    notes: [],
    introduction:
      'One dry-spell drought in Katsina, one flood washing away Kebbi rice paddies, or one Newcastle outbreak wiping out 5,000 Ogun broilers can destroy an entire farming family AND scare rural banks away from lending forever! Meanwhile, millions of tailors, hawkers, and petty traders earn daily cash too small for ₦50,000 corporate policies. Agricultural Insurance (led by NAIC & NIRSAL), Weather-Index triggers, Micro-Insurance, and ethical Takaful bring protective cushions straight to Nigeria’s grassroots!',
    definitions: [
      { term: 'Agricultural Insurance & NAIC', meaning: 'Specialized farm protection covering crops (maize, rice, cocoa), livestock (cattle, poultry, fish), and farm barns against flood, drought, fire, windstorm, pests & epidemic disease—pioneered in Nigeria by NAIC (Nigerian Agricultural Insurance Corporation, 1987)!' },
      { term: 'Weather-Index (Parametric) Crop Insurance', meaning: 'Smart fast-payout cover paying ALL enrolled local farmers AUTOMATICALLY the moment verified satellite or weather-station rainfall drops below an objective threshold—zero waiting months for individual field adjusters!' },
      { term: 'Micro-Insurance', meaning: 'Low-cost, simplified, small-ticket insurance tailored expressly for low-income artisans, market women, farmers, and riders—using tiny weekly/monthly mobile premiums (₦200–₦500), plain Yoruba/Hausa/Igbo/Pidgin wording, and fast 48-hour mobile-money claims!' },
      { term: 'Takaful (Islamic / Ethical Mutual Insurance)', meaning: 'Shariah-compliant mutual risk-sharing pool banning Riba (interest), Gharar (excessive uncertainty), and Maysir (gambling)—participants contribute transparent Tabarru (charitable pooled donations) sharing underwriting surpluses back mutually!' },
      { term: 'Moral Hazard / Basis Risk in Agri-Cover', meaning: 'Moral Hazard = careless neglecting of vaccinated birds expecting payouts; Basis Risk = rare Weather-Index flaw where satellite station records good rain 10 km away while one corner field still suffered dry patches.' },
    ],
    formulas: [
      { label: 'Classic Indemnity vs Weather-Index Trigger', expression: 'Traditional Farm Cover: Measure Actual Field Harvest Loss (Slow Adjuster Cost!) ──▶ Payout\nWeather-Index Parametric: Satellite Rainfall < X mm Threshold? ──▶ INSTANT Automatic Mobile Payout!', notes: 'Parametric triggers cut tiny farm inspection expenses cleanly and remove fake field-fraud claims!' },
      { label: 'Micro-Insurance "4-As" Success Design', expression: 'Affordable (Tiny Naira Tickets) • Accessible (Phone/Agent) • Appropriate (Simple Terms) • Agile (Fast Claims!)', notes: 'Market traders reject 30-page legalese—clarity + fast phone payouts build instant viral trust!' },
    ],
    sections: [
      {
        heading: 'Agricultural Insurance, NAIC, NIRSAL & Index Innovation',
        paragraphs: [
          'Banks dread lending to rural farmers because one freak hailstorm or swine fever wipes out harvest cash—trapping farmers in loan default! Agricultural Insurance unlocks bank credit cleanly by de-risking production across Crops (fire, lightning, flood, windstorm, pests/drought via NAIC multi-peril or NIRSAL Weather-Index subsidies!) and Livestock/Poultry/Aquaculture (death from specified accidental diseases once strict vaccination & biosecurity schedules are obeyed!).',
          'Index/Parametric Crop Insurance solves the high cost of sending human Adjusters onto million tiny half-hectare cassava plots: impartial weather satellites measure cumulative drought days or flood indices cleanly and fire instant automated payouts straight to rural farmers’ mobile wallets or bank accounts within days of a dry-season failure!',
        ],
      },
      {
        heading: 'Grassroots Micro-Insurance & Takaful Mutual Inclusion',
        paragraphs: [
          'More than half of Nigeria’s active workforce earns informally daily—okada/keke riders, Kannywood creatives, seamstresses, market stall sellers—who need ₦100,000 hospital or shop-fire backup far more urgently than billionaires, yet cannot drop ₦80,000 upfront! NAICOM’s Micro-Insurance framework authorizes mobile-enabled ₦250/week covers sold seamlessly via telecom airtime, microfinance banks, and trade cooperatives with minimal paperwork and rapid 2–5 day payouts.',
          'Crucially, millions of faithful Muslims across Northern and Southwestern Nigeria avoid conventional interest-investing insurance on religious grounds: Takaful solves exclusion cleanly via interest-free halal investments and mutual pooled Tabarru solidarity—welcoming ALL ethical citizens regardless of faith!',
        ],
      },
    ],
    typesList: [
      { name: 'Farm & Livestock Covers', description: 'Multi-Peril Crop Insurance (NAIC), Weather-Index Drought/Flood, Poultry/Cattle/Fisheries Epidemic Cover, Farm Machinery & Barn Fire.', example: 'Livestock policies strictly require verified NVRI/vet vaccination proof—never insuring un-vaccinated neglect!' },
      { name: 'Grassroots Micro-Covers', description: 'Micro-Health & Maternity, Market-Stall Fire/Theft Micro-Cover, Credit-Life (clears cooperative loan if borrower dies!), Funeral/Income Shock.', example: 'Protects widows from having market stalls auctioned when a breadwinner passes.' },
      { name: 'Takaful Operating Models', description: 'Mudarabah (investment profit-sharing) & Wakalah (transparent fixed management fee, returning surplus back to policyholders!).', example: 'Zero Riba interest; invests only in halal sukuk and real economy.' },
    ],
    characteristics: [
      'NAIC (Nigerian Agricultural Insurance Corporation) enjoys federal subsidies reducing smallholder farm premium burdens.',
      'Weather-Index Insurance triggers objectively from rainfall/temperature measurements rather than slow physical crop damage counts.',
      'Micro-Insurance shrinks premiums, removes dense legal jargon, and settles small claims fast via mobile wallets.',
      'Takaful strictly bans interest (Riba), excessive ambiguity (Gharar), and gambling (Maysir) via mutual risk sharing.',
    ],
    advantages: [
      'Unlocks commercial bank and Anchor Borrowers agricultural loans for rural growers.',
      'Index payouts reach drought-hit villages weeks before hunger forces distress livestock/land sales.',
      'Micro-Insurance and Takaful expand national financial safety nets cleanly to market women and underserved northern communities.',
    ],
    disadvantages: [
      'Basis Risk inside Weather-Index policies leaves occasional mismatched localized hail/pest farms uncompensated.',
      'High distribution costs collecting thousands of tiny ₦300 weekly micro-premiums unless automated via mobile telecoms.',
      'Deliberate livestock neglect without vaccination triggers justified claim denials that frustrate uninformed rural herders.',
    ],
    table: {
      title: 'Traditional Farm vs Parametric Index vs Micro-Insurance & Takaful',
      headers: ['Model', 'Target Group', 'Trigger / Payout Style', 'Core Nigerian Example / Body'],
      rows: [
        ['Multi-Peril Crop / Livestock', 'Commercial & subsidized smallholders', 'Physical loss adjustment by farm experts', 'NAIC subsidized rice & cattle covers'],
        ['Weather-Index Parametric', 'Dispersed rural arable farmers', 'Automatic satellite/gauge rain threshold!', 'NIRSAL Index Drought/Flood payouts'],
        ['Micro-Insurance', 'Market traders, artisans, riders', 'Low weekly/mobile fee; 48h simple claim', 'Micro-health & shop-fire telecom covers'],
        ['Takaful Mutual', 'Faith/ethical-conscious citizens', 'Halal pooled Tabarru; shares surplus back', 'NAICOM-licensed Family & General Takaful'],
      ],
    },
    diagram: {
      title: 'How Weather-Index Insurance Automates Fast Farm Relief',
      ascii:
        '  [Weather Satellite / Gauge Monitors District Rain] ──▶ [Rain Drops Below Trigger!]\n' +
        '                                                                  │\n' +
        '     [Farmers Plant Next Season Without Selling Land!] ◀── [Instant Mobile Payouts!]',
      description: 'Parametric automation removes slow manual inspection fraud while accelerating vital farm recovery cash.',
    },
    workedExamples: [
      {
        problem: 'Explain TWO big reasons why Weather-Index (Parametric) Crop Insurance works vastly better than sending traditional Claim Adjusters out to inspect 50,000 tiny 1-hectare millet farms across Jigawa State.',
        steps: [
          '1. Slashes Impossible Admin Cost: Flying/driving surveyors to verify 50,000 separate tiny 1-ha plots would cost MORE than the harvest itself—making traditional premiums unaffordable!',
          '2. Kills Moral Hazard & Accelerates Survival Cash: Farmers still strive to maximize yield because payout depends purely on impartial satellite rainfall—AND verified payouts hit mobile accounts within days rather than after 9 months of disputes!',
        ],
        answer: 'Eliminates prohibitive farm-by-farm inspection costs and accelerates dispute-free automatic payouts without rewarding lazy farming.',
      },
      {
        problem: 'Name the three core prohibitions respected by Islamic Takaful insurance and state how Takaful handles underwriting surplus.',
        steps: [
          'Three Prohibitions: (1) Riba (interest-bearing investments), (2) Gharar (unfair hidden uncertainty/obscure contracts), and (3) Maysir (gambling-like profit extraction).',
          'Surplus Handling: After paying claims and transparent Wakalah admin fees, leftover mutual underwriting surplus is shared back to participants (or reinvested/charitably reserved) rather than pocketed solely by shareholders!',
        ],
        answer: 'Bans Riba, Gharar, and Maysir; shares surplus equitably back among contributing participants.',
      },
    ],
    keyPoints: [
      'Agricultural Insurance (pioneered by NAIC & backed by NIRSAL) unlocks rural bank loans by de-risking floods, drought, fire, and livestock epidemics.',
      'Weather-Index Parametric cover triggers instant automated payouts from objective rainfall/temperature indices.',
      'Micro-Insurance delivers low-premium, plain-language, rapid-claim covers via phones/cooperatives to low-income earners.',
      'Takaful provides mutual Shariah-compliant protection completely free of Riba interest, Gharar, and Maysir.',
      'Honest vaccination records and clean mobile technology eliminate rural fraud while expanding protection nationwide.',
    ],
    topicSummary:
      'Innovations like NAIC farm covers, Parametric weather triggers, Micro-Insurance, and ethical Takaful bring affordable disaster resilience straight to farmers, traders, and underserved households.',
    practiceQuestions: [
      { question: 'Name Nigeria’s pioneer federal agricultural insurer (established 1987) and explain how Agri-Insurance unlocks bank credit.', answer: 'NAIC (Nigerian Agricultural Insurance Corporation); banks lend far more confidently to farmers once flood, drought, and fire crop covers guarantee loan repayment even after disaster.', explanation: 'Cuts agricultural loan default fears.' },
      { question: 'Distinguish Weather-Index (Parametric) Crop Insurance from Traditional Multi-Peril Crop Insurance.', answer: 'Traditional inspects actual damaged fields per farm to indemnify loss (slow/costly); Weather-Index pays automatically across a district whenever verified rainfall/weather crosses an objective threshold.', explanation: 'Cuts claim settlement delays cleanly.' },
      { question: 'Identify the exact drawback known as "Basis Risk" inside Parametric Weather Insurance.', answer: 'Risk that an index station measures normal rain while an individual farmer’s specific corner valley still experienced localized dry patches or pest damage (receiving ₦0 index payout).', explanation: 'Dense satellite grids help minimize basis gaps.' },
      { question: 'Give three defining traits of Micro-Insurance built for market women and artisans.', answer: 'Very small affordable premiums (weekly/mobile), simple local-language short terms free of jargon, and super-fast streamlined payouts.', explanation: 'Matches irregular daily cashflow.' },
      { question: 'Define Takaful Insurance and name the three prohibited financial elements it avoids.', answer: 'Cooperative Shariah-compliant mutual risk-sharing pool; avoids Riba (interest), Gharar (excessive ambiguity/uncertainty), and Maysir (gambling).', explanation: 'Licensed actively by NAICOM.' },
      { question: 'Why will a Poultry Livestock insurer likely reject a 5,000-bird mortality claim if farm logs show ZERO Newcastle or Gumboro vaccinations?', answer: 'Unvaccinated flocks represent severe neglect / Material Breach of preventive animal husbandry Warranties required for valid biosecurity cover.', explanation: 'Insurance shares pure unavoidable accidents, not ignored basic care.' },
    ],
  },
  {
    id: 'sss-insurance-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-insurance',
    term: 'Second Term',
    order: 15,
    title: 'Reinsurance & Risk Spreading',
    summary:
      'Concept of Reinsurance ("Insurance for Insurance Companies"), Retention Limit vs Ceding Commission, Facultative (case-by-case mega-risks) vs Treaty Reinsurance (Quota Share proportional vs Surplus vs Excess of Loss non-proportional catastrophe!), Co-insurance, and Nigerian Re / Continental Re roles.',
    readMinutes: 17,
    notes: [],
    introduction:
      'What happens if ONE Nigerian insurance company carrying ₦2 billion capital underwrites a ₦60 billion offshore oil rig or Lekki shopping mall alone—and fire wipes it out tomorrow? That single insurer would collapse instantly, leaving every other ordinary driver’s claim unpaid! Insurers protect themselves cleanly by sharing colossal risks upward via REINSURANCE ("Insurance for Insurers"), keeping single disasters well inside safe Retention caps!',
    definitions: [
      { term: 'Reinsurance', meaning: 'Legal contract whereby a primary (Ceding) insurer transfers a portion of its heavy accepted risks—along with matching premium share—to a specialized Reinsurer (e.g., Nigeria Re, Continental Re, Swiss Re) to limit mega-loss shocks!' },
      { term: 'Cedent, Reinsurer & Retrocession', meaning: 'CEDENT (Ceding Company) = primary insurer transferring risk; REINSURER = company accepting transferred risk; RETROCESSION = when a Reinsurer itself lays off extra mega-risk onto another Reinsurer!' },
      { term: 'Retention Limit', meaning: 'Maximum Naira amount of any single risk (or catastrophe event) a primary insurer safely keeps on its OWN balance sheet before passing excess upward to Reinsurers!' },
      { term: 'Facultative vs Treaty Reinsurance', meaning: 'FACULTATIVE negotiates individual unusual mega-risks one by one (e.g., a rocket satellite or ₦100B refinery—slow yet flexible!); TREATY sets an automatic standing annual contract covering whole portfolios (e.g., ALL Fire policies above ₦50M automatically!).' },
      { term: 'Proportional vs Non-Proportional (Excess of Loss)', meaning: 'PROPORTIONAL (Quota Share & Surplus) shares exact fixed % of Sum Insured, Premiums & EVERY loss; NON-PROPORTIONAL (Excess of Loss XL) lets Reinsurer pay ONLY when ONE loss or storm exceeds a giant high Retention deductible!' },
    ],
    formulas: [
      { label: 'Quota Share Proportional Formula', expression: 'Cedent Keeps say 30% & Cedes 70%  ──▶  Cedent Pays 30% Premium & Reinsurer Pays 70% of EVERY Claim!', notes: 'Wait: even tiny ₦100,000 claims split 30/70 under Quota Share—great for brand-new startups needing capacity!' },
      { label: 'Excess of Loss (Catastrophe XL) Formula', expression: 'Reinsurer Pays = Max(0,  Actual Loss − Cedent Retention Deductible)  up to XL Cover Cap!', notes: 'Under XL, the Cedent keeps ALL small claims completely and Reinsurer steps in ONLY for huge disasters!' },
    ],
    sections: [
      {
        heading: 'Why Reinsurance Keeps National Insurance Markets Safe',
        paragraphs: [
          'Reinsurance performs five irreplaceable miracles across finance: (1) Expands Underwriting Capacity so local Nigerian insurers safely sign ₦50B dams, airlines, and refineries instead of handing 100% abroad; (2) Stabilizes Annual Profits by smoothing freak jumbo catastrophe spikes; (3) Protects Solvency against nationwide floods/riots hitting hundreds of insured buildings simultaneously; (4) Shares Global Actuarial Expertise; and (5) Releases Capital Margin ("Surplus Relief") for fast-growing insurers!',
          'Note the clean distinction from Co-insurance: in Co-insurance, three primary insurers appear visibly TOGETHER right on the customer’s Policy Schedule sharing direct responsibility (`40% Alpha + 35% Beta + 25% Gamma`), whereas in Reinsurance the insured deals STRICTLY with their ONE primary insurer—having zero legal contract directly with the hidden behind-the-scenes Reinsurers!',
        ],
      },
      {
        heading: 'Facultative vs Proportional Treaties vs Excess of Loss',
        paragraphs: [
          'Choose the exact reinsurance structure fitting the portfolio: Facultative deals negotiate bespoke skyscrapers, ships, or oil platforms case-by-case—either party free to accept or decline! Conversely, Automatic Treaties cover an entire class instantly without re-submitting daily files: Quota Share splits every policy at a fixed % (awesome for new young insurers!); Surplus Treaty lets experienced insurers retain 100% of comfortable small policies up to say ₦50M while ceding ONLY giant heavy risks above ₦50M proportionally!',
          'Finally, Non-Proportional Excess of Loss (XL) protects against freak catastrophes ("insurer pays first ₦200M of ANY single flood storm; Reinsurer absorbs the next ₦1.8 Billion above ₦200M!")—keeping 99% of routine premiums inside the primary firm cleanly.',
        ],
      },
    ],
    typesList: [
      { name: 'Four Classic Reinsurance Pillars', description: 'Facultative (single risk bespoke), Quota Share Treaty (fixed % all risks), Surplus Treaty (cedes ONLY sums above Retention line), Excess of Loss (XL catastrophe deductible).', example: 'Nigeria’s "Local Content" rules require exhausting local Nigerian Re/Continental Re capacity BEFORE shipping risks to London!' },
      { name: 'Key Reinsurance Terms', description: 'Retention (amount kept), Cession (amount passed), Ceding Commission (discount paid back to Cedent for originating business), Retrocession (re-reinsurance!).', example: 'Ceding commission helps reimburse the primary insurer’s agent expenses.' },
      { name: 'Co-insurance vs Reinsurance', description: 'Co-insurance = multiple visible primary insurers side-by-side on one policy; Reinsurance = hidden wholesale risk-sharing behind ONE primary insurer.', example: 'Only Co-insurers face the customer directly for their percentage share!' },
    ],
    characteristics: [
      'The primary policyholder has contractual rights strictly against their Primary Insurer—NOT directly against Reinsurers ("No Privity of Contract").',
      'In Facultative contracts, BOTH primary insurer and reinsurer retain choice per individual risk; in Treaties, both bind automatically within limits.',
      'Quota Share splits even tiny claims proportionally; Surplus Treaty cedes ONLY heavy exposures exceeding Retention.',
      'Excess of Loss (XL) triggers strictly on Loss Severity rather than Sum Insured ratios.',
    ],
    advantages: [
      'Lets modest domestic insurance companies safely back mega aviation, refinery, and shipping risks without going bankrupt.',
      'Protects policyholders globally—disasters spread cleanly across continents via Retrocession rather than crushing one city.',
      'Ceding commissions boost fast-growing young insurers’ cash reserves ("Surplus Relief").',
    ],
    disadvantages: [
      'Heavy foreign currency outward reinsurance drains scarce Naira FX reserves when domestic capacity stays underutilized.',
      'Sudden global catastrophe spikes (hurricanes, wars) push worldwide Reinsurance Treaty rates steeply up across Nigerian renewals.',
      'Complex Surplus & XL accounting layers require skilled reinsurance managers and strict treaty reporting.',
    ],
    table: {
      title: 'Facultative vs Proportional vs Non-Proportional Reinsurance',
      headers: ['Structure', 'How Risk Splits', 'Obligation (Free Choice vs Auto)', 'Best Real-World Use'],
      rows: [
        ['Facultative', 'Negotiated cleanly 1 risk at a time', 'Optional per risk for both sides', 'Unique oil platforms, rockets, giant factories'],
        ['Quota Share Treaty', 'Fixed % split on EVERY policy & loss', 'Automatic standing contract', 'Brand-new insurers needing broad capital relief'],
        ['Surplus Treaty', 'Keeps small risks 100%; cedes excess lines', 'Automatic within agreed Lines', 'Mature Fire/Property books keeping good small risks'],
        ['Excess of Loss (XL)', 'Reinsurer pays Loss > Retention threshold', 'Automatic catastrophe trigger', 'Shielding floods, windstorms & jumbo single crashes!'],
      ],
    },
    diagram: {
      title: 'Risk Cascade: Policyholder -> Primary Insurer -> Reinsurer -> Retrocession',
      ascii:
        '[Oil Refinery ₦50B Risk] ──▶ [Primary Nigerian Insurer: Keeps ₦2B Retention!]\n' +
        '                                         │ (Cedes Remaining ₦48B)\n' +
        '                                         ▼\n' +
        '                      [Reinsurer: Nigeria Re / Swiss Re] ──(Retrocession)──▶ [Global Pools]',
      description: 'Cascade risk-spreading ensures a single ₦50B catastrophe never collapses one national insurer.',
    },
    workedExamples: [
      {
        problem: 'Compare payouts under TWO distinct treaties when a ₦40,000,000 fire hits ONE factory insured for ₦100,000,000: (a) A 40%/60% Quota Share Treaty (Cedent keeps 40%, Cedes 60%); (b) A Non-Proportional Excess of Loss (XL) Treaty where Cedent retains the first ₦25,000,000 of ANY loss and Reinsurer covers up to ₦75,000,000 excess of ₦25,000,000!',
        steps: [
          '(a) Under 40/60 Quota Share Treaty: EVERY claim splits strictly 40/60! Cedent pays 40% × ₦40M = ₦16,000,000; Reinsurer pays 60% × ₦40M = ₦24,000,000!',
          '(b) Under Excess of Loss (₦75M xs ₦25M): Cedent pays its full Retention first (₦25,000,000), and Reinsurer pays ONLY the slice above ₦25M = ₦40M − ₦25M = ₦15,000,000!',
          '(Check if a small ₦10M loss hit: Quota Share still makes Reinsurer pay ₦6M, whereas XL makes Reinsurer pay ₦0!).',
        ],
        answer: '(a) Quota Share: Cedent ₦16M / Reinsurer ₦24M; (b) Excess of Loss: Cedent ₦25M / Reinsurer ₦15M.',
      },
      {
        problem: 'Explain the exact legal difference for an insured factory between Co-insurance and Reinsurance if one participating underwriter goes bankrupt.',
        steps: [
          'In Co-insurance: The insured contracts directly with Insurers A (50%) and B (50%) separately on the Schedule; if B goes bankrupt, Insurer A pays ONLY its 50% share cleanly!',
          'In Reinsurance: The insured contracts 100% with Primary Insurer A alone! Even if hidden Reinsurer R fails, Insurer A remains legally liable 100% to pay the customer (and conversely if Primary A fails, the insured cannot normally sue Reinsurer R directly!).',
        ],
        answer: 'Co-insurance splits direct liability visibly across primary insurers; Reinsurance hides wholesale risk-sharing behind Primary Insurer A’s 100% legal liability.',
      },
    ],
    keyPoints: [
      'Reinsurance lets primary insurers safely transfer excessive risk slices above Retention Limits onto specialist Reinsurers.',
      'Boosts national underwriting capacity, stabilizes annual results, shields solvency against catastrophes, and gives Surplus Relief.',
      'Facultative contracts negotiate single mega-risks case-by-case; Treaties bind whole portfolios automatically.',
      'Proportional Treaties (Quota Share, Surplus) split premiums & claims by Sum Insured ratios; Excess of Loss (XL) pays ONLY claims above a Retention deductible.',
      'Retrocession lets Reinsurers spread global super-catastrophes even further worldwide.',
    ],
    topicSummary:
      'Understanding Reinsurance treaties, Retention balancing, Excess of Loss shock absorbers, and Co-insurance distinctions explains how modest local insurers underwrite massive industrial risks safely.',
    practiceQuestions: [
      { question: 'Define Reinsurance and state three crucial benefits it gives primary insurance companies.', answer: 'Transferring excess risk slices from a primary (ceding) insurer to a reinsurer; expands maximum underwriting capacity, smooths shock claim swings, and protects solvency against catastrophes.', explanation: 'Often called "insurance for insurers".' },
      { question: 'Distinguish cleanly between Facultative Reinsurance and Treaty Reinsurance.', answer: 'Facultative evaluates and accepts/declines individual unusual risks case-by-case, whereas a Treaty automatically covers an entire agreed portfolio class for a year within set limits.', explanation: 'Treaty saves huge paperwork on routine books.' },
      { question: 'Differentiate between Quota Share Treaty and Excess of Loss (XL) Reinsurance.', answer: 'Quota Share is proportional—splitting premiums and EVERY single loss (big or small) by fixed %; Excess of Loss is non-proportional—paying ONLY losses exceeding a high fixed Naira deductible.', explanation: 'XL guards specifically against large catastrophes.' },
      { question: 'If a primary insurer retains ₦30M of any claim under an XL treaty, how much does the Reinsurer pay on (i) an ₦18M loss and (ii) a ₦75M loss?', answer: '(i) ₦0 (below retention); (ii) ₦45,000,000 (75M − 30M retention).', explanation: 'Cedent absorbs all routine claims below threshold.' },
      { question: 'Explain the meaning of "Retention Limit" and "Retrocession".', answer: 'Retention Limit = max net exposure a primary insurer keeps safely on its own books; Retrocession = when a Reinsurer itself passes excess mega-risks onward to another Reinsurer.', explanation: 'Spreads catastrophic risks globally.' },
      { question: 'Contrast Co-insurance against Reinsurance from the policyholder’s viewpoint.', answer: 'Co-insurance lists multiple direct insurers visibly sharing policy percentages with the buyer; Reinsurance is a private wholesale backup contract where the buyer deals strictly with ONE primary insurer.', explanation: 'No direct privity between buyer and reinsurer.' },
    ],
  },
  {
    id: 'sss-insurance-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-insurance',
    term: 'Second Term',
    order: 16,
    title: 'Insurance Intermediaries (Brokers/Agents)',
    summary:
      'Insurance Agents (represent INSURER under agency contract!) vs Independent Insurance Brokers (represent THE CLIENT / INSURED + professional negligence liability!), Tied vs Independent Agents, Bancassurance partnerships, Loss Assessors vs Loss Adjusters, and NAICOM/NCRIB licensing.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Should an Abuja hospital hire an Insurance Agent sitting inside one company’s branch or a licensed Insurance Broker shopping 20 insurers cleanly—and when a huge fire happens, whose side is the Loss Adjuster really on? Knowing exact legal loyalty lines separating Agents, Brokers, Bancassurance desks, and Loss Adjusters prevents disastrous commission conflicts and unprotected legal gaps!',
    definitions: [
      { term: 'Insurance Agent', meaning: 'Licensed salesperson representing ONE specific Insurance Company (Tied Agent) or a few approved insurers—legally the INSURER’S agent earning commission directly from that insurer!' },
      { term: 'Insurance Broker (NCRIB Licensed)', meaning: 'Independent expert risk consultant legally representing THE POLICYHOLDER (CLIENT)—searching multiple insurers to negotiate sharpest rates, safest wording, and fierce claims advocacy while still normally paid brokerage commission out of gross premium!' },
      { term: 'Loss Adjuster vs Loss Assessor', meaning: 'LOSS ADJUSTER is an independent qualified specialist hired & paid by the INSURER to investigate claim circumstances, check policy compliance, and recommend fair settlement; LOSS ASSESSOR (Public Adjuster) is hired independently BY THE INSURED to compile large complex damage claims!' },
      { term: 'Bancassurance', meaning: 'Strategic partnership allowing commercial banks (Access, GTCO, Zenith, UBA) to cross-sell licensed partner insurers’ Life, Home, Education, and Motor covers neatly right inside bank branches and banking apps!' },
      { term: 'Principle of Vicarious Agency Liability', meaning: 'Because an Agent represents the Insurer, genuine honest mistakes made by an authorized tied Agent inside scope of duty often bind the Insurance Company—whereas a Broker’s negligent mistakes make the Broker liable under Professional Indemnity!' },
    ],
    formulas: [
      { label: 'Crucial Loyalty & Law Alignment Test', expression: 'Insurance AGENT ──▶ Represents INSURER!    │    Insurance BROKER ──▶ Represents INSURED / CLIENT!\nLoss ADJUSTER ──▶ Appointed by INSURER!  │    Loss ASSESSOR ──▶ Appointed by INSURED!', notes: 'Wait: SINGLE MOST TESTED distinction in Insurance Intermediaries exams!' },
      { label: 'Nigerian Licensing Oversight Pair', expression: 'Brokers Register With: NAICOM + NCRIB   │   Adjusters: NAICOM + ILA (Institute of Loss Adjusters)', notes: 'Always confirm current NAICOM licence seals before handing premiums to ANY middleman!' },
    ],
    sections: [
      {
        heading: 'Insurance Agents vs Independent Insurance Brokers',
        paragraphs: [
          'Never confuse an Agent with a Broker! An Insurance Agent works directly for an Insurance Company on agency agreement—selling ONLY that single company’s policies (like a bank’s dedicated life agent or branch officer). Because they represent the company, they advise clients smoothly yet cannot shop 15 rival insurers for better rates or wider exclusions.',
          'By contrast, a licensed Insurance Broker is an independent fiduciary consultant representing THE INSURED CLIENT! Governed tightly by NAICOM and NCRIB (Nigerian Council of Registered Insurance Brokers) and forced by Nigerian law to carry heavy Professional Indemnity cover, a sharp Broker audits a client’s factory hazards, drafts custom wordings eliminating nasty traps, competitively tenders risks across Nigeria’s strongest insurers, remits collected client premiums swiftly under strict statutory timelines ("No Premium, No Cover"), and fights fiercely beside the client whenever tricky claims hit!',
        ],
      },
      {
        heading: 'Bancassurance, Loss Adjusters & Ethical Remittance Rules',
        paragraphs: [
          'Alongside Brokers and Agents, Bancassurance accelerates massive middle-class penetration: when taking a ₦30M car or housing mortgage at your Nigerian bank, approved Bancassurance desks seamlessly attach Credit-Life, Fire, and Comprehensive Motor cover cleanly inside one loan check. And after any big fire or marine spill, independent chartered Loss Adjusters visit the burned ruin swiftly to establish Proximate Cause, inspect stock invoices, apply any Average Clause accurately, and guide fair payment—while large corporate victims sometimes appoint their own Loss Assessor to double-check giant ₦500M claim math.',
          'Under Nigeria’s Insurance Act, brokers collecting premiums from clients MUST remit cash immediately onto the Insurer’s account—holding collected money unlawfully constitutes serious criminal breach!',
        ],
      },
    ],
    typesList: [
      { name: 'Four Main Distribution Channels', description: 'Direct Online/Staff Sales, Tied Insurance Agents, Independent Licensed Brokers (NCRIB), Bancassurance & Micro-Agencies.', example: 'Mega oil rigs and aviation deals almost exclusively flow through expert Brokers!' },
      { name: 'Broker Mandatory Duties to Clients', description: 'Objective risk survey, selecting financially solvent NAICOM-rated insurers, clear exclusion warnings, swift premium remittance, expert claims handling.', example: 'If a Broker negligently places a client’s cover with an insolvent un-licensed firm, the Broker gets sued personally!' },
      { name: 'Claims Investigation Professionals', description: 'Loss Adjuster (independent expert appointed by Insurer) vs Loss Assessor (claimant’s own hired expert) vs Motor Engineer Assessor.', example: 'Institute of Loss Adjusters of Nigeria (ILAN) governs Adjuster neutrality.' },
    ],
    characteristics: [
      'Legally an Agent acts for the INSURER, whereas a Broker acts as fiduciary expert for the INSURED.',
      'Even though Brokers advise the buyer, standard brokerage commission deducts transparently out of the insurer’s premium (no surprise extra fee on normal retail placements!).',
      'Licensed Nigerian Brokers MUST hold active NAICOM certification AND Professional Indemnity cover.',
      'Agents and Brokers must remit received client premiums promptly so "No Premium, No Cover" never leaves clients stranded!',
    ],
    advantages: [
      'Brokers level the technical playing field—ordinary factories gain expert contract-drafting firepower matching seasoned underwriters!',
      'Bancassurance connects trustworthy everyday bank branches straight to easy Life and Fire protection.',
      'Independent Loss Adjusters guarantee impartial, forensic claim verification speeding fair cash transfers.',
    ],
    disadvantages: [
      'Greedy rogue unlicensed "commission-hunters" push inappropriate high-commission products or pocket premiums illegally!',
      'Delayed middleman premium transfers risk violating "No Premium, No Cover" if fire hits before cash reaches the insurer!',
      'Fee-vs-commission incentives can tempt weak brokers toward highest-paying insurers unless regulated tightly.',
    ],
    table: {
      title: 'Insurance Agent vs Broker & Loss Adjuster vs Assessor',
      headers: ['Role / Professional', 'Who They Legally Represent', 'Professional Body / Mandatory Backing'],
      rows: [
        ['Insurance Agent', 'The Insurance Company (Insurer)', 'NAICOM Agent Certificate; tied to 1 (or few) insurers'],
        ['Insurance Broker', 'The Policyholder / Client (Insured!)', 'NAICOM + NCRIB; must carry Professional Indemnity cover'],
        ['Loss Adjuster', 'Appointed by the INSURER', 'Independent expert (ILAN); assesses fair claim indemnity'],
        ['Loss Assessor', 'Hired by the INSURED Claimant', 'Prepares & negotiates large complex claim files for client'],
      ],
    },
    diagram: {
      title: 'Placement & Claims Interaction Chain',
      ascii:
        'PLACEMENT: [Client] ──(Fiduciary Advice)──▶ [BROKER] ──(Shops Best Terms)──▶ [INSURER]\n' +
        'CLAIMS:    [Burnt Factory] ◀──(Fair Impartial Check by Insurer’s)── [LOSS ADJUSTER]',
      description: 'Clean legal loyalty keeps placement competitive and post-loss adjustments objective.',
    },
    workedExamples: [
      {
        problem: 'A medium Nigerian pharmaceutical factory wants to insure ₦800M of complex imported lab equipment, cold rooms, and nationwide goods-in-transit vans. Advise clearly whether they should hire a Tied Insurance Agent or an Independent NCRIB-licensed Broker, giving three sharp reasons.',
        steps: [
          'Recommendation: Hire an Independent NAICOM/NCRIB-licensed INSURANCE BROKER!',
          'Reason 1 (Market Shopping Power): A Tied Agent only pushes ONE company’s rates, whereas the Broker tenders across 10+ top Nigerian insurers to win sharpest pricing and widest wording!',
          'Reason 2 (Technical Custom Wording & Solvency Check): Brokers inspect financial solvency, eliminate nasty Cold-Room breakdown traps, and carry Professional Indemnity accountability if they advise poorly!',
          'Reason 3 (Claims Muscle): When a ₦200M breakdown strikes, the Broker advocates firmly beside the client against Loss Adjusters!',
        ],
        answer: 'Select an Independent NCRIB/NAICOM Insurance Broker for multi-insurer pricing power, bespoke risk wording, and claims advocacy.',
      },
      {
        problem: 'During an investigation into a ₦40M supermarket fire, distinguish the exact roles of the Loss Adjuster and a Loss Assessor.',
        steps: [
          'Loss Adjuster: Independent specialist appointed and paid by the INSURER to verify Proximate Cause, inspect stock invoices, apply Average Clause if under-insured, and recommend the accurate fair indemnity figure.',
          'Loss Assessor: Expert hired personally BY THE SUPERMARKET OWNER to compile messy burnt invoices and negotiate maximum fair settlement directly opposite the Adjuster!',
        ],
        answer: 'Adjuster investigates fairly on behalf of the insurer; Assessor compiles and champions the claimant’s case on behalf of the insured.',
      },
    ],
    keyPoints: [
      'Insurance Agents represent the Insurance Company; Independent Brokers legally represent the Policyholder Client.',
      'Nigerian Brokers register with NAICOM & NCRIB and carry mandatory Professional Indemnity insurance.',
      'Loss Adjusters work impartially for Insurers to measure valid claim figures; Loss Assessors serve large Claimants.',
      'Bancassurance utilizes trusted bank branches and digital banking apps to widen insurance distribution.',
      'Intermediaries must remit collected premiums instantaneously to uphold Nigeria’s "No Premium, No Cover" statute.',
    ],
    topicSummary:
      'Clarifying the distinct legal loyalties of Agents, NCRIB Brokers, Bancassurance partners, Loss Adjusters, and Assessors equips buyers to secure optimal protection and rapid claim defense.',
    practiceQuestions: [
      { question: 'State the single most important legal difference between an Insurance Agent and an Insurance Broker.', answer: 'An Insurance Agent legally represents the Insurance Company (usually tied to one firm), whereas an Insurance Broker legally acts as independent agent of THE INSURED CLIENT.', explanation: 'Determines fiduciary duty and liability.' },
      { question: 'Name two statutory safeguards governing registered Insurance Brokers in Nigeria.', answer: 'Mandatory licensing by NAICOM alongside NCRIB membership, AND compulsory Professional Indemnity insurance plus strict instant premium-remittance rules.', explanation: 'Protects buyers against negligent advice or vanished cash.' },
      { question: 'Distinguish cleanly between a Loss Adjuster and a Loss Assessor.', answer: 'A Loss Adjuster is an independent specialist appointed/paid by the Insurer to verify and value a claim fairly; a Loss Assessor is hired/paid directly by the Insured claimant to compile and present large claims.', explanation: 'Often reversed mistakenly in casual conversation.' },
      { question: 'What is "Bancassurance", and give one practical benefit to bank borrowers in Nigeria?', answer: 'Alliance allowing licensed commercial banks to sell partner insurers’ policies inside branches/apps; lets home/car borrowers purchase seamless Fire, Credit-Life, or Motor protection in one convenient visit.', explanation: 'Expands mass financial inclusion.' },
      { question: 'Why might an insurance company still compensate a driver even though its Tied Agent negligently wrote an honest disclosed detail wrongly on the form?', answer: 'Because a Tied Agent acts legally on behalf of the Insurer within agency authority ("Vicarious Liability"), binding the company cleanly—unlike an independent Broker whose errors fall on the Broker!', explanation: 'Protects innocent honest applicants.' },
      { question: 'State three practical tasks an Insurance Broker performs AFTER a fire burns a client’s factory.', answer: 'Immediate formal loss notification to insurers, guiding documentary proof gathering (police/fire/invoices), and negotiating fair prompt indemnity alongside Loss Adjusters.', explanation: 'True broker value shines brightest at claims time!' },
    ],
  },
];
