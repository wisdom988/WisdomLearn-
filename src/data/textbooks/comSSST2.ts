import type { ExtraSubjectTopic } from '../../types';

export const COM_SSS_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'com-2',
    levelId: 'sss',
    subjectId: 'sss-commerce',
    term: 'Second Term',
    order: 9,
    title: 'Second Term: Business Units & Warehousing',
    summary:
      'Overview of commercial business units (sole traders, partnerships, limited companies, cooperatives, public corporations) and warehousing integration.',
    readMinutes: 16,
    notes: [],
    introduction:
      'As commercial enterprises expand from roadside tables into nationwide wholesalers and multi-storey logistics depots, owners must select the right legal business unit to mobilize capital, manage tax liability, and protect personal family property. Pairing the right organizational structure with strategic warehousing decisions determines whether a growing venture scales safely or collapses under bad debts.',
    definitions: [
      { term: 'Business Unit', meaning: 'The legal ownership structure under which capital is contributed, risks are borne, decisions are made, and profits are distributed.' },
      { term: 'Limited Liability', meaning: 'A legal safeguard limiting each shareholder’s maximum loss in business insolvency strictly to the amount invested in shares—protecting private houses and savings.' },
      { term: 'Unlimited Liability', meaning: 'Legal exposure allowing business creditors to seize an owner’s personal property if enterprise assets fail to clear company debts.' },
      { term: 'Public Corporation', meaning: 'A statutory enterprise established by Act of Parliament and owned by the state to run essential public utilities or strategic infrastructure.' },
      { term: 'Cooperative Society', meaning: 'A voluntary democratic association formed by members pooling small resources for mutual purchasing, credit, or marketing benefit.' },
    ],
    formulas: [
      { label: 'Capital Scaling Principle', expression: 'Sole Trader (Smallest Capital) < Partnership < Private Ltd < Public Ltd (Plc — Largest Capital)', notes: 'Ability to raise share capital grows alongside formal legal separation and audit duties.' },
      { label: 'Stockholding Cost Balance', expression: 'Total Warehouse Cost = Holding/Spoilage Cost + Shortage Lost-Sales Cost', notes: 'Warehousing matches optimal stock levels to the size and credit strength of the business unit.' },
    ],
    sections: [
      {
        heading: 'Matching Business Ownership Structure to Commercial Scale',
        paragraphs: [
          'Sole traders enjoy complete speed and keep 100% of profit, yet face unlimited liability and tiny bank credit limits—forcing most to rely on public rented warehouses or tiny storerooms. Partnerships combine 2 to 20 partners’ capital and specialized skills (e.g., one handles sales while another runs accounts).',
          'Converting into a Private Limited Company (Ltd) or Public Limited Company (Plc) creates an independent artificial legal person with perpetual succession and limited liability, allowing massive investment in regional automated warehouses and freight fleets.',
        ],
      },
      {
        heading: 'Integrating Business Units with Modern Storage Logistics',
        paragraphs: [
          'Choosing whether to own a private warehouse or lease space inside a public logistics hub depends on capital structure and seasonal predictability. Public companies running high-volume steady throughput construct dedicated company depots with ERP barcoding; agile cooperatives rent regional shared silos and cold rooms collectively so small farmers gain bulk storage muscle.',
        ],
      },
    ],
    typesList: [
      { name: 'Unincorporated Enterprises', description: 'Sole proprietorships and general partnerships where owner and business share one legal identity.', example: 'Mama Ngozi Provisions; two-partner law chamber.' },
      { name: 'Incorporated Companies (Ltd & Plc)', description: 'Registered corporate entities possessing distinct legal personality and limited shareholder liability.', example: 'Dangote Cement Plc; private logistics Ltd.' },
      { name: 'Public & Cooperative Units', description: 'State-owned utilities and member-owned mutual enterprises prioritizing service over pure private profit.', example: 'Nigerian Railway Corporation; Farmers Produce Cooperative.' },
    ],
    characteristics: [
      'Unincorporated businesses carry unlimited liability and automatically dissolve upon death unless re-formed.',
      'Incorporated companies survive owner death ("perpetual succession") and can sue or own warehouses in the corporate name.',
      'Cooperatives apply "one member, one vote" regardless of extra shares held.',
      'Business scale governs whether firms lease public warehousing or construct proprietary automated hubs.',
    ],
    advantages: [
      'Matching ownership form cleanly unlocks safer credit expansion without exposing family homes unnecessarily.',
      'Collective warehousing inside cooperatives cuts per-tonne storage rates for small traders.',
      'Corporate governance widens investor trust via audited annual accounts.',
    ],
    disadvantages: [
      'Sole traders suffer premature collapse when founders fall ill or retire ("lack of continuity").',
      'Public corporations often struggle with bureaucratic red tape and political interference.',
      'Private company shares cannot be advertised freely on the public stock exchange.',
    ],
    table: {
      title: 'Ownership Scale vs. Capital & Liability Comparison',
      headers: ['Business Unit', 'Membership Limit', 'Liability Type', 'Warehousing / Growth Capacity'],
      rows: [
        ['Sole Proprietorship', '1 owner', 'Unlimited', 'Small shop store / rented space'],
        ['Ordinary Partnership', '2–20 (2–10 banks)', 'Unlimited (joint)', 'Medium urban depot'],
        ['Private Limited (Ltd)', '2–50 shareholders', 'Limited to shares', 'Regional private depots'],
        ['Public Limited (Plc)', '7 to unlimited', 'Limited to shares', 'Nationwide automated logistics hubs'],
        ['Cooperative Society', 'Minimum ~10 members', 'Usually limited', 'Shared agricultural silos / bulk depots'],
      ],
    },
    diagram: {
      title: 'Corporate Liability Shield vs. Unlimited Owner Risk',
      ascii: `UNLIMITED LIABILITY (Sole / Partnership):
   Business Debt Crisis ──(No Shield)──► Seizes Business Stock + Owner's House & Car

LIMITED LIABILITY (Ltd / Plc):
   Business Debt Crisis ──║ LEGAL SHIELD ║──► Seizes Company Assets ONLY (Private Home Safe!)`,
      description: 'Legal diagram illustrating how incorporation walls off owners’ private property from company insolvency.',
    },
    workedExamples: [
      {
        problem: 'Two brothers run a successful wholesale rice depot as partners with ₦40 million capital, but now need ₦500 million to build an automated regional warehouse while protecting their family homes. Advise them.',
        steps: [
          'Diagnose limitation: Ordinary partnership carries unlimited liability and caps membership at 20.',
          'Recommendation: Convert and incorporate as a Limited Liability Company (Private Ltd first, or Plc if raising public stock).',
          'Explain twin payoff: (1) Limited liability protects family houses; (2) Share equity and corporate debentures attract ₦500M expansion capital cleanly.',
        ],
        answer: 'Incorporate into a Limited Liability Company (Ltd or Plc) to gain personal asset protection and institutional expansion capital.',
      },
      {
        problem: 'Why do fifty rural maize farmers often form a Marketing Cooperative rather than fifty separate sole-trader accounts?',
        steps: [
          'Individual sole traders lack credit strength to hire big trucks or secure cold/dry silo space.',
          'Pooling harvest inside one cooperative allows joint bulk storage, stronger price bargaining, and lower input costs shared fairly via patronage rebates.',
        ],
        answer: 'Collective bargaining lowers transport/warehouse costs and prevents middlemen from exploiting isolated smallholders.',
      },
    ],
    keyPoints: [
      'Unincorporated businesses (sole trader, partnership) carry unlimited liability and weak continuity.',
      'Incorporated companies (Ltd, Plc) enjoy distinct legal personality, perpetual succession, and limited liability.',
      'Limited liability caps investor loss strictly at unpaid share value.',
      'Cooperatives vote democratically (one member, one vote) and share surpluses by patronage.',
      'Warehousing strategy scales directly with capital structure—from public space rental to proprietary automated depots.',
    ],
    topicSummary:
      'Selecting the appropriate business unit—from agile sole proprietorships to limited-liability corporations and cooperatives—determines capital growth, risk protection, and commercial warehousing scale.',
    practiceQuestions: [
      { question: 'What does "Unlimited Liability" mean for a sole proprietor whose firm goes bankrupt?', answer: 'Creditors can lawfully claim the owner’s personal property (houses, land, savings) beyond business assets until debts are paid.', explanation: 'Owner and business are legally inseparable.' },
      { question: 'State the statutory membership limits for a Private Limited Company (Ltd).', answer: 'Minimum of 2 and maximum of 50 shareholders (excluding employees).', explanation: 'Shares cannot be offered to the general public.' },
      { question: 'How does voting power differ between a Public Limited Company (Plc) and a Cooperative Society?', answer: 'In a Plc, voting follows number of shares ("one share, one vote"); in a Cooperative, voting follows "one member, one vote".', explanation: 'Cooperatives prioritize democratic member equality over capital size.' },
      { question: 'Define "Perpetual Succession" cleanly.', answer: 'The legal continuity whereby an incorporated company continues existing uninterrupted even if founders or shareholders die or sell shares.', explanation: 'Corporate personality exists separately from living individuals.' },
      { question: 'Give one reason why small agricultural traders lease Public Warehouses instead of building Private Warehouses.', answer: 'Avoids tying up scarce working capital in land and concrete buildings while paying strictly for storage space used.', explanation: 'Preserves cash liquidity for inventory turnover.' },
      { question: 'Name one way Public Corporations differ from Private Plc companies.', answer: 'Public corporations are owned by government via statute primarily to deliver public services rather than maximize private shareholder dividends.', explanation: 'Public accountability vs private equity profit.' },
    ],
  },
  {
    id: 'sss-commerce-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-commerce',
    term: 'Second Term',
    order: 10,
    title: 'Banking & Payment Instruments',
    summary:
      'Commercial banks vs Central Bank (CBN), current/savings/fixed accounts, cheques (open vs crossed, dishonour reasons), standing orders, and electronic payments.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Safe settlement is the lifeblood of trade: few distributors relish stuffing fifty million naira inside sacks on highway buses. Banking enables merchants to hold deposits safely, earn business loans, transfer funds instantly across borders, and honour recurring bills automatically. Mastering account types, cheque crossings, clearing rules, and CBN supervision equips students for both exams and real-world commerce.',
    definitions: [
      { term: 'Commercial Bank', meaning: 'A profit-seeking financial institution accepting public deposits, offering cheques and transfers, and lending working-capital loans to individuals and firms.' },
      { term: 'Central Bank (CBN)', meaning: 'The apex monetary authority managing national currency issue, regulating commercial banks, acting as banker to government, and stabilizing inflation.' },
      { term: 'Cheque', meaning: 'An unconditional written order signed by a current-account drawer directing his bank to pay a stated sum on demand to a named payee or bearer.' },
      { term: 'Crossed Cheque', meaning: 'A cheque marked across its face with two parallel transverse lines ensuring payment ONLY through a bank account rather than instant cash over the counter.' },
      { term: 'Standing Order', meaning: 'A written instruction from a bank customer authorizing the bank to pay a fixed sum regularly on specified dates (e.g., monthly shop rent).' },
    ],
    formulas: [
      { label: 'Parties to Every Cheque', expression: 'Drawer (Account Owner Writing Cheque) → Drawee (The Paying Bank) → Payee (Recipient)', notes: 'Always distinguish Drawee (bank) from Drawer (payer)!' },
      { label: 'Direct Debit vs Standing Order', expression: 'Standing Order = Fixed Sum (Payer sets) | Direct Debit = Variable Sum (Biller collects with consent)', notes: 'Standing orders suit fixed rent; direct debits suit fluctuating monthly electricity bills.' },
    ],
    sections: [
      {
        heading: 'Functions of Commercial Banks vs. the Central Bank (CBN)',
        paragraphs: [
          'Commercial banks serve businesses daily via three core deposit accounts: Current Accounts (cheque access, overdraft eligibility, little/no interest, slight ledger charges), Savings Accounts (passbook/ATM access, earns interest, limits cheque withdrawals), and Fixed Deposit Accounts (locked lump sums earning top interest for 3–12 months). They also issue Bank Drafts, Travellers’ Cheques, Letters of Credit, and business overdrafts.',
          'The Central Bank of Nigeria (CBN) sits above commercial banks—never opening ordinary personal retail accounts. CBN prints Naira notes, supervises bank capital ratios, acts as Lender of Last Resort during liquidity scares, clears interbank cheques, and controls interest rates (MPR) plus Cash Reserve Ratios.',
        ],
      },
      {
        heading: 'Cheques, Crossings, Dishonour Reasons & Electronic Commerce Payments',
        paragraphs: [
          'An Open Cheque pays cash immediately across the teller counter, risking theft if dropped. Drawing two parallel lines turns it into a Crossed Cheque ("General" or "Special" naming one specific bank, plus "Account Payee Only" blocking third-party endorsement), creating an ironclad audit trail.',
          'Banks dishonour (bounce) cheques marked "R/D" (Refer to Drawer = insufficient funds), stale date (over 6 months old), post-dated future dates, mismatched words vs figures, torn/mutilated paper, or irregular signature. Today, NIBSS NIP transfers, POS terminals, USSD codes, and QR payments settle most retail transactions in seconds.',
        ],
      },
    ],
    typesList: [
      { name: 'Bank Draft vs. Personal Cheque', description: 'A bank draft is a bank’s own guaranteed cheque backed directly by bank funds rather than risky private account balance.', example: 'Used for university tuition or government land fees.' },
      { name: 'Overdraft vs. Term Loan', description: 'Overdraft permits drawing current account temporarily below zero (interest charged strictly on daily overdrawn amount); a loan credits a fixed lump sum for long-term repayment.', example: '₦2M overdraft covering 10-day payroll gap.' },
      { name: 'Special Crossing ("& Co. / GTBank")', description: 'Directs collection strictly into an account held specifically at the named bank between the parallel lines.', example: 'Two parallel lines enclosing "First Bank Only — A/C Payee".' },
    ],
    characteristics: [
      'Current accounts alone authorize chequebooks and overdraft facilities.',
      'General crossing allows deposit into ANY bank account; Special crossing restricts collection to the NAMED bank.',
      'A post-dated cheque bears a future date and cannot be cashed early; a stale cheque (exceeding 6 months in Nigeria) expires.',
      'E-banking channels (NIP/POS/cards) eliminate physical clearing delays while raising cybersecurity vigilance.',
    ],
    advantages: [
      'Eliminates highway robbery risks tied to moving bulky physical cash.',
      'Bank statements provide clear tax and audit records for business expansion loans.',
      'Standing orders and direct debits automate rent, insurance, and utility bills without late penalties.',
    ],
    disadvantages: [
      'Dishonoured personal cheques damage supplier trust and disrupt cash planning.',
      'Bank maintenance charges, stamp duties, and high commercial lending rates squeeze small traders.',
      'Network downtime and phishing scams temporarily disrupt digital payment confidence.',
    ],
    table: {
      title: 'Current vs. Savings vs. Fixed Deposit Account',
      headers: ['Feature', 'Current Account', 'Savings Account', 'Fixed Deposit Account'],
      rows: [
        ['Target User', 'Businesses & active professionals', 'Small savers & students', 'Investors holding surplus cash'],
        ['Cheque Book?', 'Yes', 'No', 'No'],
        ['Overdraft Eligible?', 'Yes (by arrangement)', 'No', 'No (may serve as loan collateral)'],
        ['Interest Paid', 'Zero or negligible', 'Modest regular interest', 'Highest fixed interest rate'],
        ['Withdrawal Notice', 'On demand anytime', 'On demand (ATM/counter)', 'Locked until maturity (penalty if broken)'],
      ],
    },
    diagram: {
      title: 'Cheque Crossing Security Progression',
      ascii: `[OPEN CHEQUE] ──► (Add 2 Parallel Lines) ──► [GENERAL CROSSING] (Bank account only)
                                                       │
                                       (Add Bank Name + "A/C Payee Only")
                                                       ▼
                                         [NON-NEGOTIABLE SPECIAL CROSSING]`,
      description: 'Escalating cheque security steps from risky bearer cash payment to non-negotiable bank-specific deposit.',
    },
    workedExamples: [
      {
        problem: 'Identify the Drawer, Drawee, and Payee when Chief Okonkwo signs a Zenith Bank cheque paying ₦450,000 to Amaka Textiles Ltd.',
        steps: [
          'Drawer = person writing/signing cheque from his account -> Chief Okonkwo.',
          'Drawee = bank ordered to pay cash out -> Zenith Bank.',
          'Payee = recipient receiving ₦450,000 -> Amaka Textiles Ltd.',
        ],
        answer: 'Drawer: Chief Okonkwo; Drawee: Zenith Bank; Payee: Amaka Textiles Ltd.',
      },
      {
        problem: 'State four valid reasons why a commercial bank will stamp "Refer to Drawer" or bounce a presented cheque.',
        steps: [
          '1. Insufficient cleared funds (NSF) in the drawer’s account.',
          '2. Words and numeric figures contradict ("Fifty Thousand" vs "₦55,000").',
          '3. Irregular/forged signature or unauthorized alteration lacking full counter-signature.',
          '4. Stale cheque (older than 6 months) or future post-dated cheque presented early.',
        ],
        answer: 'Insufficient funds, words-vs-figures mismatch, signature mismatch/unaltered erasure, or stale/post-dated date.',
      },
    ],
    keyPoints: [
      'Current accounts allow cheques and overdrafts; Fixed Deposits lock money for top interest.',
      'CBN issues currency, regulates commercial banks, and acts as Government’s Banker and Lender of Last Resort.',
      'Drawer writes the cheque; Drawee is the bank; Payee receives the funds.',
      'Crossed cheques prevent instant counter cash-outs, ensuring deposit traceability.',
      'Standing orders cover fixed recurring sums; Direct debits allow varying bill collections.',
    ],
    topicSummary:
      'Commercial banks, supervised by the Central Bank, power trade via tailored deposit accounts, overdrafts, securely crossed cheques, automated transfers, and instant digital settlements.',
    practiceQuestions: [
      { question: 'Name the three parties involved on a cheque and define each role.', answer: 'Drawer (account holder signing cheque), Drawee (the paying bank), and Payee (person named to receive payment).', explanation: 'Core banking terminology frequently reversed by students.' },
      { question: 'Why is a Bank Draft preferred over a personal cheque for high-stakes payments?', answer: 'Because a bank draft is drawn on the bank’s own verified funds upfront, guaranteeing payment unlike an individual cheque that might bounce.', explanation: 'Eliminates insufficient-funds dishonour risk.' },
      { question: 'Distinguish between a Standing Order and a Direct Debit.', answer: 'A standing order pays a fixed amount set by the payer; a direct debit lets a creditor collect varying amounts with customer mandate.', explanation: 'Rent uses standing order; fluctuating electricity bills use direct debit.' },
      { question: 'How does marking a cheque "Account Payee Only" tighten security?', answer: 'It forbids endorsing the cheque to any third party, forcing funds strictly into the named payee’s own bank account.', explanation: 'Stops stolen cheques from being cashed through middle accounts.' },
      { question: 'State three roles of the Central Bank of Nigeria (CBN) that ordinary commercial banks do NOT perform.', answer: 'Issuing legal tender currency (Naira), serving as Lender of Last Resort to commercial banks, and regulating national monetary policy.', explanation: 'Central banks supervise and stabilize the financial system.' },
      { question: 'When does a cheque become "stale" under standard Nigerian banking rules?', answer: 'Six months after the date written on the cheque.', explanation: 'Banks reject stale cheques unless re-dated or replaced by the drawer.' },
    ],
  },
  {
    id: 'sss-commerce-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-commerce',
    term: 'Second Term',
    order: 11,
    title: 'Insurance Principles (Indemnity, Utmost Good Faith)',
    summary:
      'Risk pooling vs gambling, insurable vs non-insurable risks, and the seven core insurance principles including subrogation, contribution, and proximate cause.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Fires gut markets overnight, cargo ships vanish in storms, and delivery vans crash without warning. No single small merchant could survive catastrophic wipeout alone—so Insurance pools small annual premiums from thousands of traders to compensate the unlucky few hit by disaster. Because insurance contracts depend deeply on mutual trust and anti-fraud rules, seven strict legal principles govern every policy.',
    definitions: [
      { term: 'Insurance', meaning: 'A risk-transfer contract wherein an insurer undertakes, in return for a regular premium, to compensate the insured financially upon occurrence of a specified insurable loss.' },
      { term: 'Insurable Interest', meaning: 'Legal requirement that the policyholder must stand to benefit financially from the insured object’s safety and suffer direct financial loss if it is damaged.' },
      { term: 'Utmost Good Faith (Uberrimae Fidei)', meaning: 'Binding duty compelling both insurer and applicant to disclose every material fact honestly before signing, voiding policies if vital risks are hidden.' },
      { term: 'Indemnity', meaning: 'Principle restoring the insured exactly to the financial position held just before the loss occurred—never permitting profit from disaster (excludes life/personal accident policies).' },
      { term: 'Subrogation', meaning: 'Legal right transferring ownership of salvaged wreckage and all recovery claims against guilty third parties to the insurer once full compensation is paid.' },
    ],
    formulas: [
      { label: 'Average Clause (Under-Insurance Penalty)', expression: 'Claim Payable = (Sum Insured ÷ Actual Market Value) × Actual Loss', notes: 'Wait: prevents traders insuring a ₦10M shop for ₦5M and expecting full payouts on ₦4M fire damage!' },
      { label: 'Contribution Rule Across Co-Insurers', expression: 'Insurer A Pays = [Policy A ÷ (Policy A + Policy B)] × Actual Loss', notes: 'Stops double-insuring one shop to collect 200% profit!' },
    ],
    sections: [
      {
        heading: 'Insurable vs. Non-Insurable Risks and Gambling Distinction',
        paragraphs: [
          'Insurance covers ONLY statistical "insurable risks" whose probability can be estimated actuarially from past data—such as fire, motor accidents, burglary, and marine perils. It rejects "non-insurable risks" driven by unpredictable market shifts (bad fashion guesses, business incompetence, inflation losses, or gambling stakes).',
          'Unlike gambling—which manufactures artificial risk over football scores for pure gain—insurance protects pre-existing economic value purely against accidental financial ruin.',
        ],
      },
      {
        heading: 'All Seven Legal Principles of Insurance Explained',
        paragraphs: [
          '1. Insurable Interest: You can insure your own warehouse or debtor, never a neighbour’s house just hoping for fire. 2. Utmost Good Faith: Concealing asthma or wooden fire-trap walls voids cover cleanly. 3. Indemnity: Compensates actual cash value depreciated just before loss—preventing profit. 4. Contribution: Prevents collecting twice across two separate insurers by splitting one fair payout pro-rata.',
          '5. Subrogation: After paying full value for a crushed delivery van, the insurer takes ownership of the scrap metal and sues the reckless truck driver. 6. Proximate Cause: Payout triggers strictly when the immediate dominant cause matches the insured peril (fire policy rejects pure flood damage unless fire broke out directly). 7. Abandonment: Mainly marine—surrendering wrecked vessel completely to claim constructive total loss.',
        ],
      },
    ],
    typesList: [
      { name: 'Proximate Cause', description: 'Determines whether the direct efficient cause triggering damage is an insured peril or excluded peril.', example: 'Fire policy covers smoke damage caused during firefighting, yet rejects unrelated robbery weeks later.' },
      { name: 'Contribution', description: 'Co-insurers share fair proportional payouts so total compensation never exceeds 100% of true loss.', example: 'Two policies of ₦6M and ₦4M share a ₦5M loss as ₦3M and ₦2M.' },
      { name: 'Reinsurance', description: 'Insurers offloading giant aviation, oil-rig, or skyscraper risks onto larger specialized reinsurance corporations.', example: 'Nigerian insurer re-insuring part of a ₦50B refinery policy.' },
    ],
    characteristics: [
      'Indemnity NEVER applies strictly to Life Assurance or Personal Accident because human life cannot be priced financially.',
      'Insurable interest in Life Assurance is checked at policy inception; in Property Insurance it must exist both at start and at claim time.',
      'Under-insurance triggers the Average Clause, forcing owners to share losses proportionately as self-insurers.',
      'Prompt premium payment keeps policies valid; lapsed policies reject claims immediately.',
    ],
    advantages: [
      'Encourages bold investment in costly factories and ships by neutralizing catastrophic ruin.',
      'Life policies act as long-term family savings and loan collateral for business owners.',
      'Insurers promote fire extinguishers, sprinklers, and road safety training to cut national accidents.',
    ],
    disadvantages: [
      'Slow claims investigation and strict policy fine print ("exclusions") frustrate small traders.',
      'Moral hazard tempts dishonest claimants toward staged burglaries or reckless neglect.',
      'Non-insurable economic recessions and changing customer tastes remain totally unprotected.',
    ],
    table: {
      title: 'Quick Audit of the Seven Insurance Principles',
      headers: ['Principle', 'Core Legal Meaning', 'Practical Fraud Prevented'],
      rows: [
        ['Insurable Interest', 'Must suffer financial loss if item is harmed', 'Stops betting on strangers’ property or lives'],
        ['Utmost Good Faith', 'Full honest disclosure of all material risks', 'Stops hiding faulty wiring or terminal illness'],
        ['Indemnity', 'Restore exact pre-loss value—no profit', 'Stops arson for big new replacement payouts'],
        ['Contribution', 'Dual insurers split one fair payout pro-rata', 'Stops collecting 200% across two insurers'],
        ['Subrogation', 'Insurer claims wreck & sues guilty party', 'Stops claimant collecting both payout and court cash'],
        ['Proximate Cause', 'Immediate direct cause must be covered peril', 'Stops claiming excluded flood under fire cover'],
      ],
    },
    diagram: {
      title: 'How Insurance Risk Pooling Works',
      ascii: `5,000 Shopkeepers ──(Pay Small Annual Premiums)──► [INSURANCE POOL / RESERVE]
                                                              │
                                   (Full Fair Indemnity Paid Out)
                                                              ▼
                                                3 Traders Hit by Accidental Fire`,
      description: 'Mutual pooling mechanism spreading catastrophic individual losses thinly across thousands of contributors.',
    },
    workedExamples: [
      {
        problem: 'A trader insures a warehouse worth ₦20,000,000 for only ₦12,000,000 under a fire policy containing an Average Clause. Fire causes ₦5,000,000 partial damage. Calculate his claim payout.',
        steps: [
          'Notice under-insurance: Sum Insured (₦12M) < Actual Market Value (₦20M).',
          'Apply Average Clause formula: Claim = (Sum Insured / Actual Value) × Actual Loss.',
          'Compute: (12,000,000 / 20,000,000) × 5,000,000 = 0.6 × 5,000,000 = ₦3,000,000.',
        ],
        answer: '₦3,000,000 (the trader bears the remaining ₦2,000,000 due to 40% under-insurance).',
      },
      {
        problem: 'Mr. Bala insures the same shop with Company A (₦6M) and Company B (₦3M). Fire damages goods worth ₦3,000,000. How much does each insurer pay?',
        steps: [
          'Apply Principle of Contribution (cannot collect ₦3M twice!).',
          'Total policies = ₦6M + ₦3M = ₦9M.',
          'Company A share = (6/9) × ₦3M = ₦2,000,000; Company B share = (3/9) × ₦3M = ₦1,000,000.',
        ],
        answer: 'Company A pays ₦2,000,000; Company B pays ₦1,000,000 (total ₦3,000,000 indemnity).',
      },
    ],
    keyPoints: [
      'Insurance transfers pure accidental statistical risks (insurable), never speculative business losses (non-insurable).',
      'Utmost Good Faith demands honest full disclosure of material risks from both sides.',
      'Indemnity restores pre-loss cash value without profit; Life & Personal Accident are NOT indemnity contracts.',
      'Contribution splits dual-insured claims pro-rata; Subrogation gives paid insurers scrap rights & third-party lawsuits.',
      'Average Clause penalizes deliberate under-insurance proportionally.',
    ],
    topicSummary:
      'Insurance protects commerce against catastrophic accidental ruin by pooling statistical premiums under strict principles of insurable interest, utmost good faith, indemnity, contribution, subrogation, and proximate cause.',
    practiceQuestions: [
      { question: 'Why does the Principle of Indemnity NOT apply strictly to Life Assurance policies?', answer: 'Because human life cannot be valued precisely in money or restored physically after death; beneficiaries receive the full agreed Sum Assured.', explanation: 'Indemnity applies to replaceable property, not human life.' },
      { question: 'Give two clear examples of Non-Insurable Business Risks.', answer: 'Losses from poor fashion judgment/changing consumer taste and general economic inflation or bad management.', explanation: 'Speculative commercial risks cannot be calculated via actuarial probability.' },
      { question: 'After Insurer X pays ₦4M total loss on a smashed car, what prevents the owner from selling the scrap engine for ₦600k privately?', answer: 'The Principle of Subrogation—ownership of salvage passes legally to the paying insurer.', explanation: 'Preventing double recovery preserves pure indemnity.' },
      { question: 'Define "Uberrimae Fidei" and give one example of breaching it.', answer: 'Utmost Good Faith; concealing a history of serious warehouse fires or heart disease when applying for cover.', explanation: 'Non-disclosure of material facts makes policies voidable.' },
      { question: 'Under an Average Clause, a ₦10M building insured for ₦5M suffers ₦2M fire damage. Calculate the payout.', answer: '(5M / 10M) × ₦2M = ₦1,000,000.', explanation: 'Insured bears half the damage personally due to 50% under-insurance.' },
      { question: 'Differentiate briefly between Insurance and Assurance.', answer: 'Insurance covers contingencies that MAY never happen (fire, burglary); Assurance covers an event certain to happen eventually (death or fixed endowment maturity).', explanation: 'Uncertainty vs certainty of occurrence (timing uncertain).' },
    ],
  },
  {
    id: 'sss-commerce-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-commerce',
    term: 'Second Term',
    order: 12,
    title: 'Types of Insurance Policies',
    summary:
      'Life assurance (whole-life, endowment), motor (third-party vs comprehensive), marine (hull, cargo, voyage, time), fire, fidelity guarantee, and burglary cover.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Commercial risks vary dramatically across sectors: an exporter worries about storms sinking containers mid-ocean, a supermarket owner fears cashier embezzlement or arson, a haulage contractor dreads highway collisions, and parents seek long-term school-fees certainty if breadwinners die prematurely. Insurance companies design tailored policy contracts across Life Assurance and Non-Life General Insurance to safeguard each exposure precisely.',
    definitions: [
      { term: 'Whole-Life Assurance', meaning: 'A life policy paying an agreed lump sum strictly to beneficiaries upon the policyholder’s death regardless of when it occurs.' },
      { term: 'Endowment Policy', meaning: 'A dual protection-and-savings life policy paying the sum assured either upon survival to a fixed maturity date or earlier upon premature death.' },
      { term: 'Comprehensive Motor Insurance', meaning: 'Full vehicle policy compensating BOTH injured third parties AND accidental damage, fire, or theft sustained by the policyholder’s own car.' },
      { term: 'Third-Party Motor Insurance', meaning: 'Statutorily compulsory minimum vehicle policy compensating injured outsiders or damaged third-party property ONLY—zero payout for the owner’s wrecked vehicle.' },
      { term: 'Fidelity Guarantee Insurance', meaning: 'Commercial policy indemnifying employers against direct cash or stock embezzlement committed by dishonest employees handling money.' },
    ],
    formulas: [
      { label: 'Marine Loss Categories', expression: 'General Average (Voluntary sacrifice shared by ALL) vs. Particular Average (Accidental damage borne by ONE owner)', notes: 'Classic maritime exam question—memorize "Voluntary Sacrifice = General Average"!' },
      { label: 'Motor Cover Hierarchy', expression: 'Third-Party (Legal Minimum) < Third-Party Fire & Theft < Comprehensive (Full Cover)', notes: 'Compulsory in Nigeria under Motor Vehicles (Third Party Insurance) Act.' },
    ],
    sections: [
      {
        heading: 'Life Assurance vs. Commercial Fire, Burglary, and Fidelity Covers',
        paragraphs: [
          'Life Assurance splits chiefly into Term Assurance (pure cheap death cover for a short loan/travel window with zero refund if survived), Whole-Life Assurance (guaranteed estate payout at death), and Endowment Assurance (popular education or retirement savings combining investment growth with death protection).',
          'Commercial general policies guard business operations: Fire Insurance covers flames, lightning, and firefighting water damage; Burglary Insurance covers forced break-in theft; Public Liability protects firms against injured store visitors; Employers’ Liability (Workmen’s Compensation) covers factory staff injuries; while Fidelity Guarantee reimburses firms robbed internally by cashiers or accountants.',
        ],
      },
      {
        heading: 'Marine and Aviation Insurance Contracts',
        paragraphs: [
          'International trade relies heavily on four Marine policies: Hull (insuring the ship vessel itself), Cargo (insuring freight goods onboard), Freight (protecting shipping fees lost if cargo sinks unpaid), and Shipowners’ Liability. Time policies insure ships for fixed months (e.g., 12 months), whereas Voyage policies cover specific trips ("Apapa to Rotterdam").',
          'Vital distinction at sea: if a captain deliberately jettisons 200 containers overboard during a hurricane to keep the ship afloat, that voluntary loss saving everyone is General Average—shipowner and every cargo owner share the loss proportionately! Conversely, seawater spoiling one leaky hold accidentally is Particular Average borne by that single cargo policy.',
        ],
      },
    ],
    typesList: [
      { name: 'Marine Time vs. Voyage Policy', description: 'Time policy protects hulls for a fixed calendar period; Voyage policy covers specific port-to-port cargo journeys.', example: '1-year hull policy vs Lagos–Liverpool cocoa voyage cover.' },
      { name: 'Consequential Loss (Loss of Profits)', description: 'Optional business-interruption cover paying ongoing rent and lost profits while a burnt factory undergoes months of rebuilding.', example: 'Covers 6-month revenue gap after bakery fire.' },
      { name: 'Export Credit & Bad-Debt Insurance', description: 'Shields exporters against foreign buyer insolvency or sudden currency blockage.', example: 'NEXIM export credit guarantee cover.' },
    ],
    characteristics: [
      'Third-Party motor cover is mandatory by law before driving on Nigerian highways.',
      'An Endowment policy pays out whether the assured survives to maturity OR dies early.',
      'General Average requires shared contribution because one cargo sacrifice preserved ship and fellow cargoes.',
      'Surrender value is the partial cash payout returned if a policyholder cancels a long-term life policy early.',
    ],
    advantages: [
      'Endowment assurance builds disciplined long-term capital alongside family security.',
      'Fidelity guarantee and consequential loss shield businesses from hidden employee fraud and post-fire shutdowns.',
      'Marine cargo insurance unlocks international bank Letters of Credit smoothly.',
    ],
    disadvantages: [
      'Comprehensive motor and consequential loss policies carry significantly higher premiums than basic statutory tiers.',
      'Terminating life policies within the first few years loses substantial surrender value.',
      'Acts of war and gross willful arson are commonly excluded unless separate riot/war riders are purchased.',
    ],
    table: {
      title: 'Summary of Major Business & Personal Insurance Policies',
      headers: ['Policy Type', 'Core Peril Covered', 'Main Beneficiary / Use'],
      rows: [
        ['Endowment Assurance', 'Premature death OR fixed maturity date', 'Tuition savings, retirement, loan security'],
        ['Third-Party Motor', 'Injury/damage caused to outsiders only', 'Mandatory legal highway compliance'],
        ['Comprehensive Motor', 'Third parties + own car crash/fire/theft', 'Company fleets & private cars'],
        ['Fidelity Guarantee', 'Employee cash/stock embezzlement', 'Banks, cashiers, supermarkets'],
        ['Marine Cargo (All Risks)', 'Storm, sinking, jettison, port handling', 'Exporters, importers, CIF shipments'],
        ['Public Liability', 'Visitor injury or property damage on site', 'Hotels, shopping malls, builders'],
      ],
    },
    diagram: {
      title: 'Marine Loss Split: General Average vs. Particular Average',
      ascii: `STORM CRISIS AT SEA
  ├──► Voluntary Jettison Saves Ship & Cargo  ══► [GENERAL AVERAGE] (ALL owners share loss!)
  └──► Accidental Leak Ruins One Hold Only   ══► [PARTICULAR AVERAGE] (Single owner bears loss)`,
      description: 'Maritime decision tree differentiating shared voluntary sacrifice (General Average) from accidental single-party damage.',
    },
    workedExamples: [
      {
        problem: 'Distinguish between General Average and Particular Average using a maritime shipping scenario.',
        steps: [
          'Scenario A (General Average): During a gale, the captain deliberately dumps ₦50M of steel coils to lighten the sinking hull so ₦500M of cocoa and the vessel reach port safely -> ALL surviving parties share the ₦50M loss proportionally.',
          'Scenario B (Particular Average): Rain leaks into one container spoiling ₦5M of sugar without threatening the ship -> ONLY the sugar cargo owner/insurer bears that ₦5M.',
        ],
        answer: 'General Average is voluntary sacrifice for common safety shared by all; Particular Average is accidental loss falling strictly on the affected owner.',
      },
      {
        problem: 'A retail chain’s chief cashier alters daily sales summaries and steals ₦8 million over six months. Which specific policy reimburses the firm?',
        steps: [
          'Fire or Burglary covers external break-in or flames, not trusted internal staff theft.',
          'Internal dishonesty by staff entrusted with cash/stock is covered specifically by Fidelity Guarantee Insurance.',
        ],
        answer: 'Fidelity Guarantee Insurance.',
      },
    ],
    keyPoints: [
      'Whole-Life pays only at death; Endowment pays at maturity OR earlier death.',
      'Third-Party Motor covers outsiders only (legally compulsory); Comprehensive adds own-vehicle damage and theft.',
      'Fidelity Guarantee insures employers against embezzlement by trusted staff.',
      'Marine insurance splits into Hull, Cargo, Freight, and Shipowners’ Liability across Time or Voyage policies.',
      'General Average shares voluntary life-saving sacrifices; Particular Average covers localized accidental damage.',
    ],
    topicSummary:
      'Life assurance, statutory/comprehensive motor policies, fire/burglary/fidelity covers, and marine hull-and-cargo contracts protect every stage of household and commercial risk.',
    practiceQuestions: [
      { question: 'Explain the key advantage of an Endowment Policy over a Whole-Life Policy for a living parent.', answer: 'An Endowment Policy pays the maturity sum directly to the policyholder if they survive to the fixed date, funding retirement or school fees rather than paying strictly after death.', explanation: 'Combines savings maturity with life protection.' },
      { question: 'Which motor insurance policy is compulsory by law on Nigerian roads and what does it NOT cover?', answer: 'Third-Party Motor Insurance; it does NOT cover repair or theft of the policyholder’s own vehicle.', explanation: 'Protects innocent injured pedestrians and other road users.' },
      { question: 'Which specialized policy compensates a supermarket owner when a store manager embezzles funds?', answer: 'Fidelity Guarantee Insurance.', explanation: 'Covers internal dishonesty by bonded employees.' },
      { question: 'What is "Consequential Loss Insurance"?', answer: 'Business-interruption insurance covering lost ongoing profits and standing wages while a fire-damaged building undergoes repairs.', explanation: 'Bridges financial ruin beyond physical brick-and-mortar replacement.' },
      { question: 'In marine shipping, why must a cocoa exporter contribute toward a steel importer’s jettisoned containers?', answer: 'Under General Average, because throwing the steel overboard saved the ship and the exporter’s cocoa from sinking together.', explanation: 'Maritime law shares voluntary rescue sacrifices fairly.' },
      { question: 'What does "Surrender Value" mean in Life Assurance?', answer: 'The reduced cash refund an insurer pays if a policyholder voluntarily cancels a permanent life policy early before maturity.', explanation: 'Reflects accumulated savings minus administrative deductions.' },
    ],
  },
  {
    id: 'sss-commerce-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-commerce',
    term: 'Second Term',
    order: 13,
    title: 'Communication Tools in Commerce',
    summary:
      'Traditional vs modern communication (letters, couriers, telecoms, internet, videoconferencing), NIPOST/courier services, and barriers to commercial communication.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Every purchase order, customs invoice, bank confirmation, and customer complaint travels through communication channels. Slow or misunderstood messages leave containers idling in demurrage at seaports and lose urgent export contracts to sharper rivals. Examining how commercial communication evolved from village town-criers and registered mail to courier dispatch, smartphones, VoIP, and cloud EDI reveals how speed compresses global markets.',
    definitions: [
      { term: 'Communication', meaning: 'The two-way exchange of commercial information, instructions, inquiries, and agreements between sender and receiver resulting in shared understanding.' },
      { term: 'Registered Mail', meaning: 'A secure postal service providing tracked receipt proof and financial compensation if valuable legal documents or parcels get lost in transit.' },
      { term: 'Courier Service', meaning: 'Fast, door-to-door private delivery firm (e.g., DHL, FedEx, GIG Logistics) offering time-definite guaranteed parcel and contract shipping.' },
      { term: 'Teleconferencing / Videoconferencing', meaning: 'Real-time voice or live video meetings linking executives across cities or continents via internet networks, cutting flight time and expenses.' },
      { term: 'Electronic Data Interchange (EDI)', meaning: 'Direct computer-to-computer exchange of standardized invoices, purchase orders, and shipping manifests between trading partners without paper re-typing.' },
    ],
    formulas: [
      { label: 'Complete Communication Loop', expression: 'Sender → Encoding → Medium/Channel → Decoding → Receiver → Feedback', notes: 'Wait: without Feedback, a supplier never confirms whether an order was received cleanly!' },
      { label: 'Mail Security Options', expression: 'Ordinary Post < Registered Post (Receipt + Indemnity) < Courier Express (Door-to-Door Tracking)', notes: 'Match document urgency and confidentiality to dispatch tier.' },
    ],
    sections: [
      {
        heading: 'Postal Services, Couriers, and Traditional African Channels',
        paragraphs: [
          'Traditional Nigerian societies relied on talking drums, metal gongs, village town-criers, and trusted foot messengers to summon markets or proclaim harvest bans. Formal postal systems (NIPOST) standardized nationwide letters, Speedpost (EMS), postal/money orders, and private post-office boxes (P.O. Box / PMB) for firms lacking reliable street numbers.',
          'Private express couriers expanded rapidly whenever commercial deadlines outpaced ordinary mail—guaranteeing real-time barcode tracking and signed doorstep proof within 24 to 72 hours globally.',
        ],
      },
      {
        heading: 'Telecommunications, Satellites, and Digital Business Platforms',
        paragraphs: [
          'Modern enterprises combine voice/GSM calls, WhatsApp Business, official emails, Zoom/Teams videoconferencing, cloud CRMs, and EDI portals. Instead of flying directors from Lagos to London for a two-hour price review, live video calls slash travel bills while sharing spreadsheets instantly.',
          'Commercial benefits are immense: wider global supplier sourcing, instant exchange-rate updates, zero inventory surprises via shared dashboards, and automated customer receipts—balanced only by noise, power/data blackouts, and phishing interception risks.',
        ],
      },
    ],
    typesList: [
      { name: 'Written Commercial Media', description: 'Business letters, official emails, telex/memos, and PDF contracts providing permanent legal records.', example: 'Signed pro-forma invoice emailed before shipment.' },
      { name: 'Oral / Audio-Visual Media', description: 'Phone calls, intercoms, radio alerts, and live video meetings enabling rapid clarification and persuasion.', example: 'Negotiating bulk discount via Zoom call.' },
      { name: 'Express Logistics / Courier', description: 'Guaranteed rapid physical transit for original Bills of Lading, passports, and e-commerce parcels.', example: 'DHL delivering signed trade documents within 48 hours.' },
    ],
    characteristics: [
      'Written contracts outrank verbal promises legally whenever multi-million-naira disputes reach court.',
      'Feedback completes communication; one-way announcements risk costly shipping blunders.',
      'P.O. Box (rented inside post offices) suits individuals/small firms; Private Mail Bag (PMB) suits large high-volume institutions.',
      'Digital encryption and official domain emails protect firms against invoice-diversion fraud.',
    ],
    advantages: [
      'Cuts negotiation turnaround from weeks of sea mail down to instant seconds.',
      'Enables remote management of nationwide retail branches and field sales teams.',
      'Broadens market intelligence through live commodity price feeds and digital ads.',
    ],
    disadvantages: [
      'Email hacking and impersonation ("BEC fraud") trick staff into wiring cash to fraudsters.',
      'Poor rural network coverage and erratic grid power delay courier tracking and bank alerts.',
      'Information overload and ambiguous slang trigger costly misunderstandings across borders.',
    ],
    table: {
      title: 'Comparing Business Communication Channels',
      headers: ['Channel', 'Best Advantage', 'Main Weakness', 'Common Business Use'],
      rows: [
        ['Official Business Email', 'Permanent audit record + instant attachments', 'Phishing / spam overload', 'Quotations, purchase orders, receipts'],
        ['Telephone / GSM Call', 'Immediate two-way clarification & warmth', 'No automatic written proof', 'Urgent stock checks & personal follow-ups'],
        ['Courier (DHL / Express)', 'Fast physical delivery + signature tracking', 'High per-parcel shipping fee', 'Original Bills of Lading, samples, parcels'],
        ['Videoconferencing', 'Live visuals + screen sharing; cuts travel', 'Needs stable broadband power', 'Board reviews & foreign supplier talks'],
        ['Registered NIPOST Mail', 'Cheap legal receipt & parcel insurance', 'Slower than private express air courier', 'Legal notices & official certificates'],
      ],
    },
    diagram: {
      title: 'Two-Way Business Communication & Noise Filter',
      ascii: `[Buyer: Encodes Order] ──(Email / EDI Channel)──► [Supplier: Decodes Spec]
         ▲                   ▲ Noise (Bad Net/Ambiguity)        │
         └────── [Confirmed Pro-Forma Invoice: Feedback] ◄──────┘`,
      description: 'Interactive communication loop highlighting noise interference and mandatory confirmation feedback.',
    },
    workedExamples: [
      {
        problem: 'An exporter in Lagos must send three original signed Bills of Lading urgently to a German buyer’s bank within 48 hours so containers clear port without demurrage. Compare Ordinary Post, Email PDF, and International Courier.',
        steps: [
          'Ordinary Post: Too slow (weeks) and lacks tight delivery time guarantee -> Rejected.',
          'Email PDF alone: Fast, yet customs/banks legally demand physical ink-signed original Bills of Lading -> Helpful backup only, insufficient legally.',
          'International Air Courier (e.g., DHL/FedEx): Reaches Frankfurt inside 48 hours with signed recipient proof -> Optimal choice.',
        ],
        answer: 'International Air Courier for original physical titles, backed by scanned PDF email notice.',
      },
      {
        problem: 'Distinguish between a Post Office Box (P.O. Box) and a Private Mail Bag (PMB) for business mail.',
        steps: [
          'P.O. Box: A locked numbered metal drawer inside a post office where the owner unlocks small mail quantities directly.',
          'Private Mail Bag (PMB): Heavy locked canvas bag service designed for banks, universities, or large firms receiving massive daily mail volumes sorted directly by postal clerks.',
        ],
        answer: 'P.O. Box uses small locked post-office pigeonholes; PMB handles high-volume institutional mail inside sealed bags.',
      },
    ],
    keyPoints: [
      'Commercial communication turns production into trade by transmitting inquiries, orders, prices, and confirmations.',
      'Feedback closes the communication loop and prevents costly fulfillment mistakes.',
      'Registered mail adds tracking/indemnity; Couriers guarantee rapid door-to-door physical delivery.',
      'Videoconferencing and EDI drastically slash international travel and paper processing delays.',
      'Always follow urgent phone agreements with written email or PDF confirmation for legal safety.',
    ],
    topicSummary:
      'Efficient communication—spanning postal/courier logistics, mobile telecoms, email, videoconferencing, and EDI—accelerates decision-making, shrinks geography, and anchors contractual trust.',
    practiceQuestions: [
      { question: 'Why is "Feedback" essential before a supplier dispatches an emailed order?', answer: 'Feedback confirms the message was received intact and interpreted accurately, preventing wrong deliveries or missed deadlines.', explanation: 'Eliminates costly ambiguity across supply chains.' },
      { question: 'Differentiate between Registered Post and Express Courier Services.', answer: 'Registered post offers insured, logged postal security at low cost; express couriers provide rapid time-definite door-to-door pickup and tracking.', explanation: 'Couriers prioritize speed and doorstep proof.' },
      { question: 'What is Electronic Data Interchange (EDI)?', answer: 'Automated computer-to-computer exchange of standard commercial documents like invoices and orders without manual re-entry.', explanation: 'Reduces typing errors across large supermarket-supplier networks.' },
      { question: 'State two economic savings businesses gain by using Videoconferencing.', answer: 'Eliminates costly executive flights/hotels and saves travel days while uniting distant branch teams live.', explanation: 'High productivity gains with lower travel budgets.' },
      { question: 'Who benefits more from renting a Private Mail Bag (PMB) than an ordinary P.O. Box?', answer: 'Large organizations like universities, banks, or government ministries receiving bulky sacks of daily correspondence.', explanation: 'PMBs scale far beyond small pigeonhole boxes.' },
      { question: 'Name two common barriers to smooth commercial communication in developing markets.', answer: 'Unstable telecom/power infrastructure and deceptive language or cyber-fraud interception.', explanation: 'Technical blackouts and unclear coding delay deals.' },
    ],
  },
  {
    id: 'sss-commerce-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-commerce',
    term: 'Second Term',
    order: 14,
    title: 'Business Documents & Trade Terms',
    summary:
      'Chronological flow of business documents (Letter of Inquiry to Receipt), Debit vs Credit Notes, E&OE, Trade vs Cash Discount, and delivery terms (FOB, CIF, Ex-Works).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Commercial transactions rarely rely on casual handshake promises. Every serious order triggers an exact paper-or-digital trail starting from inquiry and price quotation down to invoice, delivery note, adjustment notes, and final receipt. Simultaneously, standard shorthand abbreviations—such as C.O.D., C.I.F., F.O.B., and E.&O.E.—pack massive legal meaning over who pays shipping freight, customs insurance, or invoice arithmetic slips.',
    definitions: [
      { term: 'Pro-Forma Invoice', meaning: 'A preliminary conditional invoice sent BEFORE dispatch requiring advance payment or supporting customs/import-licence valuation—not yet a demand for shipped debt.' },
      { term: 'Commercial Invoice', meaning: 'A formal itemized bill issued AFTER dispatch stating goods supplied, unit prices, discounts, tax, and exact balance owed by the buyer.' },
      { term: 'Debit Note', meaning: 'A corrective document sent by seller to buyer INCREASING the buyer’s debt because goods were accidentally undercharged or extra items shipped.' },
      { term: 'Credit Note', meaning: 'A corrective document (often printed in red ink) sent by seller to buyer REDUCING the buyer’s bill due to overcharging, damaged stock, or returned containers.' },
      { term: 'E.&O.E. (Errors & Omissions Excepted)', meaning: 'A legal disclaimer printed at invoice foot reserving the seller’s right to correct honest arithmetic or clerical billing slips later.' },
    ],
    formulas: [
      { label: 'Two-Stage Invoice Discount Rule', expression: 'Net Cash Payable = (List Price − Trade Discount%) − Cash Discount%', notes: 'WAIT: Always deduct Trade Discount FIRST from List Price, then Cash Discount for prompt settlement!' },
      { label: 'International Shipping Terms Ladder', expression: 'Ex-Works (Buyer pays ALL) < F.O.B. (Seller loads ship) < C&F (Seller pays freight) < C.I.F. (Seller pays Cost+Insurance+Freight)', notes: 'Each step shifts more transit cost and responsibility onto the Seller.' },
    ],
    sections: [
      {
        heading: 'Chronological Sequence of Home Trade Documents',
        paragraphs: [
          'A complete credit deal unfolds across seven clean stages: (1) Buyer sends Letter of Inquiry asking prices/terms -> (2) Seller replies with Quotation / Price List / Catalogue -> (3) Buyer submits formal Purchase Order -> (4) Driver brings Delivery Note / Advice Note alongside physical cartons (buyer signs as delivery proof) -> (5) Seller issues formal Invoice detailing net debt -> (6) Any billing mistake triggers a Debit Note (+debt) or Credit Note (−debt) -> (7) Settlement completes with Statement of Account and signed Receipt.',
        ],
      },
      {
        heading: 'Trade vs. Cash Discount and Key Incoterms / Price Abbreviations',
        paragraphs: [
          'Trade Discount is deducted off printed catalogue prices exclusively for fellow traders/wholesalers based on bulk order size—regardless of whether cash pays immediately or later. Cash Discount is an extra reward deducted ONLY if the buyer pays within a tight deadline (e.g., "5% 14 days, Net 30").',
          'Standard price quotations protect budgets: Ex-Works prices cover factory gate pickup only (buyer pays every truck/ship bill); F.O.B. (Free On Board) requires the seller to haul and crane goods safely aboard the vessel; C.I.F. (Cost, Insurance, and Freight) includes ocean freight and marine insurance straight to destination port; while C.O.D. (Cash On Delivery) collects money right at doorstep handoff.',
        ],
      },
    ],
    typesList: [
      { name: 'Consignment Note vs. Delivery Note', description: 'Delivery notes accompany a seller’s own delivery van; Consignment notes accompany goods carried by independent hired transport firms.', example: 'Waybill issued by ABC Haulage.' },
      { name: 'Statement of Account', description: 'Monthly summary listing opening balance, all invoices, credit notes, payments, and net amount still due.', example: 'Sent 1st of every month to retail debtors.' },
      { name: 'F.O.B. vs. C.I.F. Quotations', description: 'F.O.B. ends seller cost at export ship rail; C.I.F. includes ocean freight and marine insurance up to destination port.', example: 'F.O.B. Apapa vs C.I.F. London.' },
    ],
    characteristics: [
      'Credit Notes traditionally print in red ink to alert clerks immediately that receivables are decreasing.',
      'A Pro-Forma Invoice imposes zero legal debt unless goods actually ship later.',
      'Cash Discount cannot apply if the buyer pays past the stated prompt-settlement window.',
      'Signed Delivery Notes prevent buyers from falsely claiming later that cartons never arrived.',
    ],
    advantages: [
      'Written documents resolve quantity, price, and damage disputes cleanly before courts.',
      'Standard Incoterms (Ex-Works, FOB, CIF) eliminate global currency and freight confusion instantly.',
      'Clear discount tiers motivate both bulk trade purchasing and fast debt collection.',
    ],
    disadvantages: [
      'Heavy paper documentation slows micro-retail transactions unless digitized.',
      'Forgetting E.&O.E. exposes sellers to losing money on accidental under-billed invoices.',
      'Misreading F.O.B. as including marine insurance leaves imported cargo dangerously uninsured.',
    ],
    table: {
      title: 'Adjustment Documents & Essential Trade Abbreviations',
      headers: ['Term / Document', 'Issued By', 'Financial Effect / Meaning'],
      rows: [
        ['Debit Note', 'Seller to Buyer', 'Increases buyer’s bill (corrects undercharge / extra goods)'],
        ['Credit Note', 'Seller to Buyer', 'Reduces buyer’s bill (damaged goods / returned empties / overcharge)'],
        ['Pro-Forma Invoice', 'Seller to Buyer', 'Draft bill ahead of payment/customs clearance; not a final debt'],
        ['C.W.O. / C.O.D.', 'Terms of Payment', 'Cash With Order (pay upfront) vs Cash On Delivery (pay at doorstep)'],
        ['F.O.B. / C.I.F.', 'Shipping Terms', 'Free On Board (to ship rail) vs Cost, Insurance & Freight (to buyer port)'],
      ],
    },
    diagram: {
      title: 'Step-by-Step Commercial Document Trail',
      ascii: `1. Letter of Inquiry (Buyer) ──► 2. Quotation / Catalogue (Seller) ──► 3. Purchase Order (Buyer)
                                                                                │
6. Credit/Debit Note (Fixes) ◄── 5. Invoice (Bill) ◄── 4. Delivery Note (Goods) ◄┘
         │
         ▼
7. Statement of Account & Final Receipt (Settled!)`,
      description: 'Seven-step chronological sequence tracking paperwork from initial inquiry through final paid receipt.',
    },
    workedExamples: [
      {
        problem: 'A wholesaler buys 100 bags of flour listed at ₦40,000 each with 20% Trade Discount and an extra 5% Cash Discount if settled within 10 days. He pays after 6 days. Calculate exact net cash paid.',
        steps: [
          'Gross List Price = 100 × ₦40,000 = ₦4,000,000.',
          'Step 1 (Deduct 20% Trade Discount FIRST): 20% of ₦4,000,000 = ₦800,000 -> Trade Invoice Amount = ₦3,200,000.',
          'Step 2 (Paid within 6 days <= 10 days, so deduct 5% Cash Discount off ₦3,200,000!): 5% of ₦3,200,000 = ₦160,000.',
          'Net Cash Paid = ₦3,200,000 − ₦160,000 = ₦3,040,000.',
        ],
        answer: '₦3,040,000 (Never add 20% + 5% = 25% directly!).',
      },
      {
        problem: 'A merchant receives 50 crates of soft drinks invoiced at ₦250,000, returns 10 empty wooden crates worth ₦15,000, and spots an arithmetic undercharge of ₦8,000. Which adjustment note fixes each item?',
        steps: [
          '10 returned empty crates reduce what the buyer owes -> Seller issues a Credit Note for ₦15,000.',
          'Arithmetic undercharge means the buyer was billed too little -> Seller issues a Debit Note for ₦8,000.',
        ],
        answer: '₦15,000 Credit Note for returned crates; ₦8,000 Debit Note for the undercharge.',
      },
    ],
    keyPoints: [
      'Always deduct Trade Discount FIRST from List Price before calculating Cash Discount.',
      'Debit Note increases the buyer’s debt (undercharge); Credit Note reduces it (overcharge / returns).',
      'Pro-forma invoices support customs valuation or advance payment—never demanding shipped debt.',
      'E.&O.E. protects sellers against clerical arithmetic mistakes on issued invoices.',
      'C.I.F. includes Cost, Marine Insurance, and Ocean Freight to destination port; F.O.B. stops once goods load onto ship.',
    ],
    topicSummary:
      'Business documents create a precise chronological audit trail across quotes, orders, deliveries, adjustment notes, and receipts while discounts and Incoterms define net pricing and freight liability.',
    practiceQuestions: [
      { question: 'Differentiate between a Trade Discount and a Cash Discount.', answer: 'Trade discount is a deduction from list price granted to trade buyers based on quantity; cash discount rewards prompt invoice settlement within a stated deadline.', explanation: 'Always apply Trade Discount before Cash Discount.' },
      { question: 'Why might an exporter send a Pro-Forma Invoice instead of an ordinary Invoice?', answer: 'When requiring cash upfront before shipment or enabling the buyer to apply for foreign-exchange import approval.', explanation: 'A pro-forma invoice acts as an official quotation rather than a demand for shipped debt.' },
      { question: 'Which note does a seller issue when goods were accidentally undercharged on an invoice?', answer: 'A Debit Note.', explanation: 'Increases the debtor’s balance upward to exact price.' },
      { question: 'Expand "E.&O.E." and state why invoices carry it at the bottom.', answer: 'Errors and Omissions Excepted; reserves the seller’s legal right to amend genuine clerical or calculation mistakes.', explanation: 'Prevents unintended arithmetic typos from binding permanently.' },
      { question: 'If a Lagos supplier quotes goods at "₦800,000 F.O.B. Apapa", who pays marine insurance to London?', answer: 'The overseas buyer (importer).', explanation: 'Under F.O.B., seller obligations end once cargo clears ship rail at the loading port.' },
      { question: 'Calculate net payment on ₦500,000 list goods carrying 10% trade discount and 5% cash discount if paid after 45 days (cash deadline 14 days).', answer: '₦450,000 (10% trade discount applies, 5% cash discount is forfeited for paying late).', explanation: 'Late settlement loses Cash Discount while keeping Trade Discount.' },
    ],
  },
  {
    id: 'sss-commerce-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-commerce',
    term: 'Second Term',
    order: 15,
    title: 'Credit Instruments & Hire Purchase',
    summary:
      'Forms of commercial credit (open account, bills of exchange, promissory notes), Hire Purchase vs Credit Sale (Deferred Payment), factoring, and leasing.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Modern commerce rarely expands on cash-and-carry coins alone. Wholesalers grant thirty days’ stock credit so corner stores sell before paying, heavy manufacturers borrow via Bills of Exchange, and families ride motorcycles or furnish living rooms immediately through Hire Purchase instalments. Yet easy credit breeds defaults unless merchants clearly grasp legal ownership distinctions between Hire Purchase and Deferred Credit Sale.',
    definitions: [
      { term: 'Commercial Credit', meaning: 'Obtaining present goods, equipment, or working funds on trust based on a binding promise to repay money at an agreed future date.' },
      { term: 'Hire Purchase', meaning: 'An instalment purchase agreement under which the hirer takes possession immediately while legal ownership remains strictly with the seller until the final instalment clears.' },
      { term: 'Credit Sale (Deferred Payment)', meaning: 'An instalment arrangement where legal ownership passes immediately to the buyer upon initial deposit, leaving unpaid balances purely as civil debt.' },
      { term: 'Bill of Exchange', meaning: 'An unconditional signed written order drawn by a creditor directing a debtor to pay a fixed sum at sight or on a determinable future date.' },
      { term: 'Debt Factoring', meaning: 'Selling a firm’s unpaid customer invoices to a specialized financial factor at a slight discount in return for immediate cash liquidity.' },
    ],
    formulas: [
      { label: 'Hire Purchase Cost Premium', expression: 'Hire Purchase Total Price = Deposit + (Monthly Instalment × Months) = Cash Price + Finance Interest', notes: 'Total HP cost always exceeds cash price to compensate interest & default risk.' },
      { label: 'Ownership Transfer Threshold', expression: 'Hire Purchase: Ownership passes on LAST kobo | Deferred Sale: Ownership passes on DAY ONE', notes: 'Critically alters whether seller can repossess goods upon default!' },
    ],
    sections: [
      {
        heading: 'Hire Purchase vs. Credit Sale (Deferred Payment)',
        paragraphs: [
          'Though customers pay monthly instalments in both systems, their legal teeth differ sharply. Under Hire Purchase (used for delivery vans, tractors, fridges, and generators), the buyer is legally a hirer paying rent-to-own: if instalments stop halfway, the seller may lawfully repossess the machine (subject to Hire Purchase Act court-protection thresholds once substantial payments have cleared), and the hirer cannot validly resell the van beforehand!',
          'Under Credit Sale / Deferred Payment (used for fast-wearing shoes, clothes, or non-durable goods lacking resale value), ownership transfers on Day One: even if the buyer stops paying, the seller CANNOT seize the clothes back—he can only sue in civil court for the unpaid cash balance.',
        ],
      },
      {
        heading: 'Trade Credit Instruments, Factoring, and Leasing',
        paragraphs: [
          'Beyond informal open-account ledger trust, firms trade securely using Bills of Exchange (drawn by seller, stamped "Accepted" by buyer, and discountable early at a bank for instant cash) and Promissory Notes (written unconditional IOU signed by the debtor). Meanwhile, Equipment Leasing lets factories rent heavy earthmovers permanently without borrowing huge capital, while Invoice Factoring unlocks trapped debtor cash within 48 hours.',
        ],
      },
    ],
    typesList: [
      { name: 'Hire Purchase', description: 'Durable goods bought via deposit + instalments; seller keeps title until final payment.', example: 'Buying a commercial delivery bus over 24 monthly instalments.' },
      { name: 'Equipment Leasing', description: 'Long-term rental of expensive machinery from a leasing firm without buying ownership.', example: 'Construction firm leasing cranes for a 2-year bridge project.' },
      { name: 'Trade Credit (Open Book)', description: 'Manufacturers giving trusted retail chains 30–60 days after delivery to settle invoices.', example: 'Net 30 credit on wholesale beverages.' },
    ],
    characteristics: [
      'Hirers cannot legally pledge or resell Hire Purchase goods before completing every instalment.',
      'Deferred credit buyers own goods immediately, leaving sellers purely with unsecured debt lawsuits if unpaid.',
      'Discounting a Bill of Exchange exchanges future receivable money for immediate slightly discounted cash at a bank.',
      'Collateral security lowers interest rates on formal credit facilities.',
    ],
    advantages: [
      'Allows lower-income households and growing startups to acquire essential productive vans and machines immediately.',
      'Drives higher retail sales turnover across durable consumer electronics and furniture.',
      'Bills of Exchange and factoring prevent seasonal cash crunches for manufacturers.',
    ],
    disadvantages: [
      'Compound interest and admin charges make total Hire Purchase price noticeably costlier than upfront cash.',
      'Widespread default and poor national credit scoring bankrupt generous wholesale traders.',
      'Impulse credit traps households in unsustainable monthly debt repayments.',
    ],
    table: {
      title: 'Hire Purchase vs. Credit Sale (Deferred Payment)',
      headers: ['Legal / Commercial Aspect', 'Hire Purchase', 'Credit Sale (Deferred Payment)'],
      rows: [
        ['When Ownership Passes', 'After LAST instalment is paid', 'Immediately upon initial agreement'],
        ['Right to Repossess on Default', 'Yes (legally seller’s asset until paid)', 'No (seller can only sue for cash debt)'],
        ['Buyer’s Right to Resell Early', 'Illegal (theft/conversion)', 'Legal (buyer already owns item)'],
        ['Suitable Goods', 'Durables (cars, generators, tractors)', 'Non-durables / fast-depreciating clothes'],
      ],
    },
    diagram: {
      title: 'Factoring & Bill Discounting Liquidity Conversion',
      ascii: `[Firm Holds Unpaid 90-Day Invoices: ₦10M] ──► [Sells to Factor / Discounts Bill at Bank]
                                                          │
[Buyer Pays Factor Full ₦10M Later] ◄─── (Fee Deducted) ──► [Firm Gets ₦9.5M Cash TODAY!]`,
      description: 'Cash-acceleration diagram illustrating how factoring converts 90-day receivables into immediate working capital.',
    },
    workedExamples: [
      {
        problem: 'A delivery tricycle sells for ₦1,200,000 cash OR under Hire Purchase requiring 25% deposit plus 12 monthly payments of ₦95,000. Compute total Hire Purchase price and extra finance charge.',
        steps: [
          'Deposit = 25% of ₦1,200,000 = ₦300,000.',
          'Total Monthly Instalments = 12 × ₦95,000 = ₦1,140,000.',
          'Total Hire Purchase Price = ₦300,000 + ₦1,140,000 = ₦1,440,000.',
          'Extra Finance / Interest Charge = ₦1,440,000 − ₦1,200,000 = ₦240,000 (20% above cash price).',
        ],
        answer: 'Total HP Price = ₦1,440,000; Finance Charge = ₦240,000.',
      },
      {
        problem: 'Chidi buys a wedding suit on Deferred Credit Sale, wears it twice, and loses his job after paying one-third. Can the tailor seize the suit forcefully?',
        steps: [
          'Identify contract: Credit Sale (Deferred Payment), suitable for non-durable tailored clothes.',
          'Ownership rule: Legal title passed to Chidi at initial sale.',
          'Consequence: Seller CANNOT repossess the suit; seller must recover unpaid instalments through civil debt claim.',
        ],
        answer: 'No—ownership transferred immediately upon sale, leaving only civil legal action for unpaid balance.',
      },
    ],
    keyPoints: [
      'Under Hire Purchase, ownership stays with the seller until the LAST instalment; repossession is allowed on default.',
      'Under Credit Sale (Deferred Payment), ownership passes immediately; seller sues for cash debt rather than repossessing.',
      'Bills of Exchange are creditor orders accepted by debtors and discountable at banks.',
      'Debt Factoring unlocks instant cash by selling trade invoices at a small discount.',
      'Total instalment price exceeds cash price due to interest and default risk.',
    ],
    topicSummary:
      'Commercial credit accelerates sales and equipment acquisition through open accounts, Bills of Exchange, factoring, leasing, Deferred Payment, and legally protected Hire Purchase.',
    practiceQuestions: [
      { question: 'State the most critical legal difference between Hire Purchase and Credit Sale.', answer: 'In Hire Purchase, ownership transfers only after the final instalment, permitting repossession; in Credit Sale, ownership passes immediately upon contract, limiting sellers to suing for debt.', explanation: 'Title transfer governs repossession and resale rights.' },
      { question: 'Why is Hire Purchase rarely offered for groceries or custom tailored clothes?', answer: 'Because consumable or worn items lose resale value rapidly, making repossession commercially worthless upon default.', explanation: 'HP suits durable assets like vehicles and machinery.' },
      { question: 'Define a Bill of Exchange cleanly.', answer: 'An unconditional written order addressed by one person (drawer/creditor) to another (drawee/debtor) demanding payment of a fixed sum on demand or at a fixed future date.', explanation: 'Must be accepted before maturity.' },
      { question: 'How does Debt Factoring assist a cash-strapped wholesaler waiting 90 days for supermarket payments?', answer: 'A factoring firm pays up to 80–95% cash immediately against those invoices and collects full money directly from buyers later.', explanation: 'Turns slow receivables into instant payroll/stock cash.' },
      { question: 'Calculate total HP price for a fridge costing ₦400,000 cash offered at ₦100,000 deposit plus 10 months at ₦38,000.', answer: '₦100,000 + (10 × ₦38,000) = ₦480,000 (finance charge ₦80,000).', explanation: 'Sum deposit and all instalments.' },
      { question: 'State one major disadvantage of excessive consumer credit for households.', answer: 'Heavy interest charges and monthly repayment stress leading to debt traps if income drops.', explanation: 'Over-borrowing reduces future disposable income.' },
    ],
  },
  {
    id: 'sss-commerce-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-commerce',
    term: 'Second Term',
    order: 16,
    title: 'Foreign Trade & Customs Duties',
    summary:
      'Balance of Trade vs Balance of Payments, visible/invisible trade, tariffs vs quotas, customs & excise roles, and key international export paperwork.',
    readMinutes: 17,
    notes: [],
    introduction:
      'No modern nation produces every smartphone chip, medicine, crude refinery part, and winter grain locally at low cost. International trade allows Nigeria to export abundant crude oil, natural gas, cocoa, sesame, and leather while importing specialized industrial machinery and pharmaceuticals. Managing cross-border commerce requires mastering Balance of Payments, Customs duties, non-tariff barriers, and shipping documents.',
    definitions: [
      { term: 'Balance of Trade (BOT)', meaning: 'The annual monetary difference between a country’s VISIBLE merchandise exports and VISIBLE merchandise imports.' },
      { term: 'Balance of Payments (BOP)', meaning: 'A comprehensive national financial statement recording ALL economic receipts and payments (both visible goods AND invisible services plus capital flows) with the rest of the world in one year.' },
      { term: 'Invisible Trade', meaning: 'International buying and selling of intangible services—shipping freight, banking fees, tourism, aviation, software, and insurance premiums—rather than physical crates.' },
      { term: 'Customs Duty (Tariff)', meaning: 'Government tax imposed on imported (or occasionally exported) goods crossing national borders, charged either ad valorem (% of value) or specific (per tonne/litre).' },
      { term: 'Quota / Embargo', meaning: 'A Quota caps physical import quantity allowed yearly; an Embargo enforces a total government ban prohibiting trade with a product or nation.' },
    ],
    formulas: [
      { label: 'Visible Trade vs Total Payments', expression: 'BOT = Visible Exports − Visible Imports  |  BOP = Current Account (Visible + Invisible) + Capital/Financial Account', notes: 'Wait: a country can show a trade surplus (BOT > 0) yet suffer a BOP deficit due to heavy invisible freight/debt outflows!' },
      { label: 'Terms of Trade (TOT)', expression: 'TOT Index = (Price Index of Exports ÷ Price Index of Imports) × 100', notes: 'Falls whenever export cocoa/oil prices drop relative to imported factory equipment.' },
    ],
    sections: [
      {
        heading: 'Reasons for Foreign Trade, Protectionism, and Customs Roles',
        paragraphs: [
          'Countries trade internationally due to uneven natural mineral deposits (crude oil, cobalt), climatic differences (tropical cocoa vs temperate apples), comparative cost advantage, and economies of scale. Yet governments restrict completely free imports through tariffs, import quotas, foreign-exchange controls, and health bans (1) to shield infant local factories from giant foreign dumping, (2) to raise customs revenue, (3) to protect domestic jobs, and (4) to cure Balance of Payments deficits.',
          'Nigeria Customs Service collects import tariffs and domestic Excise duties (taxes on locally brewed beer, cigarettes, and spirits), checks smuggling, enforces health/arms prohibitions, and compiles foreign-trade statistics.',
        ],
      },
      {
        heading: 'Key Foreign Trade Documentation',
        paragraphs: [
          'Cross-border shipment demands meticulous paperwork: Indent (foreign order specifying price/packing—either Open Indent leaving brand choice to agent, or Closed Indent naming exact brands), Certificate of Origin (proving goods qualify for ECOWAS/AfCFTA zero-tariff origin), Consular Invoice (verified by buyer’s embassy confirming truthful value), Bill of Lading (negotiable ocean receipt), Export Licence, and Irrevocable Letter of Credit guaranteeing bank payout upon document compliance.',
        ],
      },
    ],
    typesList: [
      { name: 'Ad Valorem vs. Specific Tariff', description: 'Ad valorem levies a percentage of cargo value (e.g., 20% on cars); Specific levies a fixed fee per physical weight/volume (e.g., ₦500 per kg).', example: '15% ad valorem duty on electronics.' },
      { name: 'Open vs. Closed Indent', description: 'Open indent allows an overseas buying agent discretion over supplier; Closed indent specifies the exact manufacturer and model.', example: 'Closed indent ordering named German turbines.' },
      { name: 'Irrevocable Letter of Credit', description: 'Guarantee issued by the importer’s bank assuring payment to the exporter once compliant shipping documents present cleanly.', example: 'Eliminates exporter fear of non-payment abroad.' },
    ],
    characteristics: [
      'A country shows a Favourable (Surplus) Balance of Trade when Visible Exports exceed Visible Imports.',
      'Shipping, insurance, tourism spending, and consultancy form Invisible Trade—vital inside the Current Account.',
      'Excise duties tax specified goods produced AND consumed domestically inside Nigeria; Customs duties tax cross-border imports.',
      'Dumping sells surplus foreign goods below home production cost intentionally to crush rival factories abroad.',
    ],
    advantages: [
      'Lets countries enjoy year-round diverse goods produced more cheaply elsewhere.',
      'Generates foreign exchange earnings funding domestic hospitals, highways, and machines.',
      'Competition from imports encourages local industries to raise product quality and efficiency.',
    ],
    disadvantages: [
      'Unchecked dumping wipes out infant local textile, shoe, and assembly factories.',
      'Volatile global commodity prices destabilize monoculture exporters dependent on one crude resource.',
      'Retaliatory trade wars (escalating tariffs) shrink global output and raise consumer inflation.',
    ],
    table: {
      title: 'Balance of Trade vs. Balance of Payments & Key Trade Barriers',
      headers: ['Concept', 'Scope / Definition', 'Example / Effect'],
      rows: [
        ['Balance of Trade', 'Visible merchandise goods ONLY', 'Exports ₦30T cocoa/oil minus Imports ₦22T cars/machinery'],
        ['Balance of Payments', 'ALL visible, invisible & capital flows', 'Includes shipping freight, diaspora remittances, loans, dividends'],
        ['Import Tariff', 'Border tax raising imported price', 'Protects local rice mills while raising Treasury revenue'],
        ['Import Quota', 'Strict physical volume ceiling', 'Caps foreign sugar imports to fixed tonnes annually'],
        ['Excise Duty', 'Tax on domestic factory output', 'Levied on domestic breweries & tobacco plants'],
      ],
    },
    diagram: {
      title: 'Irrevocable Letter of Credit Settlement Chain',
      ascii: `[Importer] ──(1. Applies for L/C)──► [Importer's Bank] ──(2. Guarantees Payment)──► [Exporter's Bank]
     ▲                                                                                      │
(4. Receives Cargo via Bill of Lading) ◄────── (3. Shipped & Docs Verified!) ◄───── [Exporter]`,
      description: 'Bank-intermediated guarantee ensuring neither exporter nor importer faces unilateral fraud abroad.',
    },
    workedExamples: [
      {
        problem: 'In a given year, Country Z records Visible Exports = $45B, Visible Imports = $40B, Invisible Service Exports = $4B, Invisible Service Imports = $14B, and Net Capital Outflow = $2B. Compute (a) Balance of Trade and (b) Current Account Balance.',
        steps: [
          '(a) Balance of Trade = Visible Exports − Visible Imports = $45B − $40B = +$5B (Favourable Visible Surplus).',
          '(b) Invisible Balance = $4B − $14B = −$10B (Deficit on freight/tourism/insurance).',
          'Current Account Balance = BOT + Invisible Balance = +$5B + (−$10B) = −$5B Deficit!',
        ],
        answer: '(a) +$5 Billion Surplus BOT; (b) −$5 Billion Current Account Deficit (total BOP = −$7B).',
      },
      {
        problem: 'Why do ECOWAS customs posts demand a "Certificate of Origin" before granting duty-free entry to Ghanaian chocolate bars entering Nigeria?',
        steps: [
          'ECOWAS Trade Liberalisation Scheme (ETLS) waives import tariffs strictly on goods genuinely produced inside West African member states.',
          'Without a signed Certificate of Origin, Asian or European chocolate could evade Nigerian tariffs by transshipping illegally through Cotonou.',
        ],
        answer: 'To prove goods genuinely originated inside an ECOWAS member state and prevent third-party tariff evasion.',
      },
    ],
    keyPoints: [
      'Balance of Trade tracks visible goods only; Balance of Payments tracks visible, invisible services, and capital flows.',
      'Invisible trade covers freight, insurance, tourism, banking, and software royalties.',
      'Customs duty taxes border imports; Excise duty taxes selected domestically manufactured goods.',
      'Quotas cap physical volumes; Embargoes impose total bans; Infant-industry protection guards young factories against dumping.',
      'Key export documents: Indent, Certificate of Origin, Consular Invoice, Bill of Lading, and Letter of Credit.',
    ],
    topicSummary:
      'Foreign trade expands national welfare via specialization and exchange, governed by Balance of Payments accounting, protective tariffs/quotas, customs administration, and secure international shipping documents.',
    practiceQuestions: [
      { question: 'Distinguish between Visible Trade and Invisible Trade with one example each.', answer: 'Visible trade covers physical goods (crude oil exports); invisible trade covers services (marine insurance, tourism, airline passenger fees).', explanation: 'Tangibility separates visible vs invisible accounts.' },
      { question: 'Explain how a country can record a favourable Balance of Trade yet still suffer an unfavourable Balance of Payments.', answer: 'When a modest visible merchandise surplus is wiped out by massive invisible outflows for foreign shipping, debt interest, or capital flight.', explanation: 'BOT forms only one subset of total BOP.' },
      { question: 'What is "Dumping" in international trade and why do governments fight it?', answer: 'Selling surplus exports abroad below domestic cost (or below production cost) to destroy foreign competitors and seize monopoly market share.', explanation: 'Tariffs shield vulnerable local firms.' },
      { question: 'Differentiate between an Import Tariff and an Import Quota.', answer: 'A tariff taxes import value/weight while allowing unlimited quantity if tax is paid; a quota legally caps maximum physical volume allowed into the country.', explanation: 'Price barrier vs quantitative ceiling.' },
      { question: 'What legal role does a "Consular Invoice" serve?', answer: 'Signed by the buyer country’s embassy/consul in the exporting port to verify truthful cargo pricing and prevent tariff under-invoicing.', explanation: 'Protects customs tax integrity.' },
      { question: 'Compare Customs Duty and Excise Duty clearly.', answer: 'Customs duty taxes imported/exported goods crossing national borders; Excise duty taxes specified commodities produced and consumed domestically.', explanation: 'Both are indirect taxes collected by Customs & Excise.' },
    ],
  },
];
