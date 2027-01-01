import type { ExtraSubjectTopic } from '../../types';

export const COM_SSS_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'com-3',
    levelId: 'sss',
    subjectId: 'sss-commerce',
    term: 'Third Term',
    order: 17,
    title: 'Third Term: Banking, Cheques & Transport',
    summary:
      'Integrated logistics & financial clearing cycle: linking cargo transport documents, letters of credit, crossed cheques, and settlement verification.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Real-world commerce succeeds when physical haulage and financial settlement move in tight synchronization. A shipment leaving Kano or Rotterdam carries risk until banks honour documents, insurers underwrite transit, and hauliers clear customs smoothly. Synthesizing banking instruments, cheque clearing safeguards, and transport choice rules prevents cargo bottlenecks and non-payment disputes.',
    definitions: [
      { term: 'Clearing House', meaning: 'Central banking mechanism (coordinated by CBN/NIBSS in Nigeria) settling daily interbank cheque and electronic balances without moving physical cash.' },
      { term: 'Endorsement', meaning: 'Signing the back of an order cheque or negotiable bill to transfer payment rights lawfully to another named party or bank.' },
      { term: 'Demurrage', meaning: 'Penalty fees charged by port operators or shipping lines whenever importers delay clearing containers beyond free port days.' },
      { term: 'Documentary Credit', meaning: 'Conditional bank payment guarantee tied strictly to presentation of compliant shipping transport and insurance paperwork.' },
      { term: 'Waybill', meaning: 'Transport consignment document accompanying road, rail, or domestic courier goods listing sender, consignee, weight, and delivery terms.' },
    ],
    formulas: [
      { label: 'Total Landed Cost of Goods', expression: 'Landed Cost = Factory Cost + Freight + Marine Insurance + Customs Duty + Clearing Charges + Demurrage', notes: 'Wait: fast cheque/electronic clearing avoids port demurrage penalties!' },
      { label: 'Three Documentary Controls', expression: 'Bill of Lading (Possession/Title) + Insurance Certificate (Risk) + Crossed Bank Transfer (Payment)', notes: 'Core triangle protecting long-distance sellers.' },
    ],
    sections: [
      {
        heading: 'Integrating Banking Settlement with Haulage Milestones',
        paragraphs: [
          'Suppose an Aba shoe manufacturer ships 1,000 cartons to a wholesaler in Abuja. Rather than entrusting highway drivers with millions in raw Naira, the wholesaler pays via a Special Crossed Cheque ("Account Payee Only") or instant corporate bank transfer upon inspecting the signed Waybill. Where international shipping occurs, banks bridge trust via Documentary Letters of Credit paying the exporter the moment clean Bills of Lading hit the clearing desk.',
        ],
      },
      {
        heading: 'Preventing Transit Delays, Dishonoured Cheques, and Demurrage',
        paragraphs: [
          'Port demurrage and dishonoured cheques destroy thin commercial margins. Wise logistics managers verify buyer creditworthiness upfront, require Bank Drafts or NIBSS instant credit alerts before releasing warehouse gates, pre-file customs PAAR paperwork ahead of vessel docking, and select optimal transport modes matching delivery deadlines.',
        ],
      },
    ],
    typesList: [
      { name: 'Order vs. Bearer Cheque', description: 'Bearer cheques pay whoever holds the slip unless crossed; Order cheques demand named payee endorsement.', example: 'Safer corporate payments strictly strike out "or bearer".' },
      { name: 'Interbank Clearing Cycle', description: 'T+1 / T+2 clearing settlement reconciling cheques drawn across separate commercial banks.', example: 'First Bank cheque deposited into UBA clearing account.' },
      { name: 'Multimodal Freight Documentation', description: 'Combining road waybills, rail consignment notes, and ocean Bills of Lading into seamless door-to-port chains.', example: 'Factory truck -> Apapa rail spur -> Atlantic container vessel.' },
    ],
    characteristics: [
      'Transport delays freeze bank working capital; banking clearing delays stall port release and trigger demurrage.',
      'Striking out "or bearer" and adding "A/C Payee Only" eliminates theft risk on posted cheques.',
      'Bank drafts guarantee clearance far more reliably than unverified personal cheques.',
      'Electronic freight tracking plus instant NIP settlement cut domestic order-to-cash cycles below 24 hours.',
    ],
    advantages: [
      'Eliminates armed robbery exposure associated with highway cash carriage.',
      'Clear documentary trails link transport manifests directly to audited bank ledgers.',
      'Fast digital settlement cuts costly warehouse holding and port demurrage charges.',
    ],
    disadvantages: [
      'Manual paper errors on commercial invoices halt customs clearance and multiply port demurrage daily.',
      'Dishonoured cheques ("R/D") force sellers to chase costly civil debt claims after cargo already left.',
      'Poor road-rail port access traps loaded trucks in week-long gridlock.',
    ],
    table: {
      title: 'Commercial Risk Safeguards Across Banking & Transport',
      headers: ['Operational Risk', 'Banking Control', 'Transport / Document Control'],
      rows: [
        ['Stolen cheque cashed by thief', 'Two parallel crossing lines + "A/C Payee Only"', 'Courier tracking on sent financial instruments'],
        ['Insufficient funds (R/D bounce)', 'Require Bank Draft or NIP cleared alert first', 'Hold Consignment release until payment clears'],
        ['Cargo damaged in transit', 'Letter of Credit requires All-Risks Insurance', 'Sealed containerisation + signed Delivery Note'],
        ['Heavy port demurrage penalties', 'Fast pre-arrival FX / L/C approval', 'Pre-filed Consular Invoice & Certificate of Origin'],
      ],
    },
    diagram: {
      title: 'Synchronized Cargo & Settlement Cycle',
      ascii: `[Buyer Bank Draft / Transfer] ──────► [Seller Account Cleared]
                                                │
[Buyer Signs Delivery Note] ◄── [Truck / Rail Haulage + Insurance] ◄──┘`,
      description: 'Clean payment-first dispatch cycle preventing both non-payment defaults and transit disputes.',
    },
    workedExamples: [
      {
        problem: 'A Kano groundnut oil mill sells ₦15M stock to a first-time Lagos buyer asking to pay via an open personal cheque upon truck loading. Design a safe settlement and haulage workflow.',
        steps: [
          'Reject open personal cheque from an unverified first-time customer (high R/D bounce + theft risk).',
          'Require either a Certified Bank Draft or confirmed NIBSS Instant Transfer before releasing trucks.',
          'Issue serialized Road Waybill, insure transit cargo under Goods-in-Transit cover, and obtain buyer’s signed Delivery Note.',
        ],
        answer: 'Demand confirmed instant transfer or Bank Draft upfront, carry Goods-in-Transit insurance, and secure signed waybill/delivery receipt.',
      },
      {
        problem: 'Explain how cheque clearing works when Buyer pays Seller a Zenith Bank cheque and Seller banks with Access Bank.',
        steps: [
          'Seller deposits crossed cheque into his Access Bank branch.',
          'Access Bank scans image electronically to Nigeria Clearing System (CBN/NIBSS clearing house).',
          'Zenith Bank verifies drawer’s signature and funds, settles Access Bank via CBN settlement balances, and credits Seller.',
        ],
        answer: 'Electronic interbank clearing routes cheque images through CBN/NIBSS settlement balances without moving physical vault cash.',
      },
    ],
    keyPoints: [
      'Banking clearing turns cheques and e-transfers into interbank settlements via CBN/NIBSS.',
      'Crossed "A/C Payee Only" cheques protect funds; Bank Drafts eliminate insufficient-funds defaults.',
      'Cargo release should align strictly with verified settlement or irrevocable bank Letters of Credit.',
      'Port demurrage escalates landed cost whenever shipping and bank clearance fall out of sync.',
      'Road waybills, Air Waybills, and Bills of Lading anchor legal accountability during transport.',
    ],
    topicSummary:
      'Coordinating secure bank settlement instruments with insured multimodal freight paperwork eliminates credit defaults, cheque theft, and costly port delays.',
    practiceQuestions: [
      { question: 'Define "Demurrage" in maritime and port commerce.', answer: 'A penalty charge payable to shipowners or port terminals when importers fail to clear cargo within permitted free days.', explanation: 'Delayed customs or payment paperwork triggers daily storage fines.' },
      { question: 'Why should an exporter strike out "or bearer" on a commercial cheque?', answer: 'To convert it into an Order cheque payable only to the named recipient rather than anyone holding the paper.', explanation: 'Prevents opportunistic cashing of dropped cheques.' },
      { question: 'Which institution manages final daily net settlement among Nigerian commercial banks?', answer: 'The Central Bank of Nigeria (CBN) via the NIBSS clearing system.', explanation: 'Commercial banks hold settlement accounts at CBN.' },
      { question: 'State one critical safeguard before handing keys or waybills to a new wholesale credit buyer.', answer: 'Require verified bank draft, irrevocable bank guarantee, or confirmed cleared electronic funds transfer.', explanation: 'Never release high-value stock on unverified personal cheques.' },
      { question: 'How does Goods-in-Transit insurance complement road haulage?', answer: 'It indemnifies cargo owners against highway accidents, fire, or armed hijacking occurring between factory gate and buyer depot.', explanation: 'Road freight carries highest domestic accident exposure.' },
      { question: 'What components make up total "Landed Cost" of an imported machine?', answer: 'Invoice cost (FOB), ocean freight, marine insurance, customs duty, port clearing charges, and local haulage.', explanation: 'True unit cost includes every logistic tax and handling bill.' },
    ],
  },
  {
    id: 'sss-commerce-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-commerce',
    term: 'Third Term',
    order: 18,
    title: 'Business Environment & Social Duty',
    summary:
      'Internal vs external (PESTEL) business environment, Corporate Social Responsibility (CSR), ethical consumerism, and environmental stewardship.',
    readMinutes: 15,
    notes: [],
    introduction:
      'No shop, bank, or factory operates inside an isolated bubble. Interest rate hikes from the CBN, sudden fuel subsidy shifts, rainy floods, smartphone habits, and community protests over factory smoke shape survival daily. Modern executives systematically scan both internal strengths and the wider political, economic, social, technological, legal, and ecological environment while fulfilling Corporate Social Responsibility (CSR).',
    definitions: [
      { term: 'Business Environment', meaning: 'The total internal and external forces—economic, political, social, legal, technological, and physical—that constrain or support an enterprise’s operations.' },
      { term: 'Corporate Social Responsibility (CSR)', meaning: 'Voluntary ethical commitment by businesses to go beyond minimum profit compliance by improving employee welfare, community amenities, and environmental health.' },
      { term: 'PESTEL Framework', meaning: 'Strategic scanning tool auditing Political, Economic, Social, Technological, Environmental, and Legal external business drivers.' },
      { term: 'Stakeholders', meaning: 'All groups holding a legitimate interest in business outcomes—owners, employees, customers, suppliers, creditors, host communities, and government.' },
      { term: 'Sustainable Business', meaning: 'Commercial operations structured to earn profits today without depleting ecosystems or harming future generations’ health.' },
    ],
    formulas: [
      { label: 'Triple Bottom Line', expression: 'Business Success = Profit (Economic) + People (Social CSR) + Planet (Ecological Health)', notes: 'Replaces narrow "shareholder profit at any human cost" thinking.' },
      { label: 'Internal vs External Control', expression: 'Internal (Staff, Cash, Equipment = Controllable) vs External PESTEL (Taxes, Weather, Laws = Uncontrollable -> Adapt!)', notes: 'Strategic plans adapt external threats using controllable internal strengths.' },
    ],
    sections: [
      {
        heading: 'Internal vs. External (Macro) Business Environments',
        paragraphs: [
          'The internal environment covers factors inside management’s direct command: company culture, staff training, machinery reliability, product pricing, and cash reserves. The immediate task/micro environment includes direct rivals, landlords, trade unions, and regular suppliers.',
          'The macro environment (PESTEL) sweeps wider: Political stability and government budgets; Economic inflation, exchange rates, and interest charges; Social demographics, youth culture, and religious norms; Technological automation, mobile apps, and AI tools; Environmental waste/climate laws; and Legal tax, labour, and trademark statutes.',
        ],
      },
      {
        heading: 'Corporate Social Responsibility (CSR) Toward Every Stakeholder',
        paragraphs: [
          'Firms thrive long-term when stakeholders prosper alongside shareholders: paying living wages and enforcing factory helmets for workers; providing safe genuine goods without deceptive weights for consumers; clearing honest taxes for government; paying suppliers promptly; and funding boreholes, scholarships, primary clinics, and non-toxic effluent treatment for host towns.',
          'Wait: short-sighted firms dumping chemical sludge into village rivers save modest money today only to face community shutdowns, boycotts, and crushing environmental fines tomorrow.',
        ],
      },
    ],
    typesList: [
      { name: 'Economic CSR', description: 'Generating reliable local jobs, fair tax compliance, and sustainable supplier partnerships.', example: 'Factory training local apprentice mechanics.' },
      { name: 'Environmental Responsibility', description: 'Filtering smoke stacks, recycling packaging plastics, and treating industrial wastewater before discharge.', example: 'Bottling plant running PET plastic recycling hubs.' },
      { name: 'Philanthropic / Community CSR', description: 'Building public boreholes, school classrooms, clinics, or youth ICT hubs voluntarily.', example: 'Telecom foundation equipping rural solar libraries.' },
    ],
    characteristics: [
      'Macro external PESTEL forces cannot be dictated by one small trader—firms must anticipate and adapt.',
      'Genuine CSR differs from cosmetic "greenwashing" publicity stunts by measurable community benefit.',
      'Diverse stakeholder interests sometimes clash (e.g., higher staff wages vs lower dividend payout), requiring wise executive balance.',
      'Technological disruption renders stubborn traditional businesses obsolete overnight (e.g., physical music CD shops vs streaming).',
    ],
    advantages: [
      'Strong CSR earns deep community goodwill, protecting factories against host-community unrest and boycotts.',
      'PESTEL scanning prevents sudden shocks from new import tariffs or digital payment shifts.',
      'Ethical labour and pollution care attracts loyal global investors and top local talent.',
    ],
    disadvantages: [
      'CSR infrastructure budgets reduce short-term net distributable profit for small cash-tight firms.',
      'Rapid unpredictable policy reversals create costly planning uncertainty in external environments.',
      'Fake CSR ("greenwashing") damages reputation worse than staying quiet once exposed.',
    ],
    table: {
      title: 'PESTEL Analysis Applied to a Nigerian Retail Pharmacy Chain',
      headers: ['PESTEL Dimension', 'Real-World Pressure / Opportunity', 'Strategic Business Response'],
      rows: [
        ['Political', 'Customs health rules & import duty changes', 'Source locally certified pharmaceuticals where possible'],
        ['Economic', 'Exchange-rate volatility & household inflation', 'Stock affordable NAFDAC-approved generics alongside brands'],
        ['Social', 'Growing urban preventive wellness awareness', 'Offer free blood-pressure screening corners'],
        ['Technological', 'E-prescription apps & instant NIBSS transfers', 'Launch WhatsApp refill ordering & bike dispatch'],
        ['Environmental', 'Unsafe dumping of expired syrups', 'Operate sealed expired-drug take-back disposal bins'],
        ['Legal', 'PCN licensing, minimum wage & consumer warranty laws', 'Maintain full licensed pharmacist coverage on shifts'],
      ],
    },
    diagram: {
      title: 'Concentric Rings of the Business Environment',
      ascii: `┌──────────────────── MACRO ENVIRONMENT (PESTEL) ────────────────────┐
│  ┌───────────── TASK ENVIRONMENT (Rivals, Suppliers) ───────────┐  │
│  │  ┌──────── INTERNAL FIRM (Staff, Capital, Culture) ────────┐ │  │
│  │  │            ► Strategic Management Decisions ◄           │ │  │
│  │  └─────────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────┘`,
      description: 'Three nested environmental layers showing controllable internal levers inside uncontrollable macro currents.',
    },
    workedExamples: [
      {
        problem: 'A cement factory expands output while coal dust settles over nearby farms, sparking youth blockades at factory gates. Propose three concrete CSR measures linking business survival to stakeholder harmony.',
        steps: [
          '1. Environmental fix (Planet): Install modern electrostatic baghouse dust filters and pave haulage roads to halt crop/lung damage.',
          '2. Social/Economic fix (People): Hire qualified host-community youths in logistics/security and award engineering scholarships.',
          '3. Community clinic/water: Build funded healthcare post and clean borehole compensating affected farmers fairly.',
        ],
        answer: 'Install emission dust filters, create host-youth jobs/scholarships, and provide clean water and medical clinic support.',
      },
      {
        problem: 'Classify each pressure cleanly under PESTEL: (a) CBN raises lending interest rate to 26%; (b) NASS passes stricter consumer warranty law; (c) Consumers switch rapidly to smartphone shopping apps.',
        steps: [
          '(a) Borrowing interest rates -> Economic environment.',
          '(b) Statutory parliament legislation -> Legal / Political environment.',
          '(c) Digital app adoption -> Technological & Social environment.',
        ],
        answer: '(a) Economic; (b) Legal; (c) Technological / Social.',
      },
    ],
    keyPoints: [
      'Internal environment is controllable by managers; External PESTEL forces must be monitored and adapted to.',
      'PESTEL covers Political, Economic, Social, Technological, Environmental, and Legal forces.',
      'Stakeholders encompass employees, customers, host towns, suppliers, owners, and regulators.',
      'CSR aligns corporate ethics with Triple Bottom Line success: Profit, People, and Planet.',
      'Neglecting pollution or worker safety invites regulatory fines, community blockades, and lost sales.',
    ],
    topicSummary:
      'Sustainable businesses monitor controllable internal strengths alongside uncontrollable PESTEL external forces while upholding ethical Corporate Social Responsibility toward every stakeholder.',
    practiceQuestions: [
      { question: 'What does the acronym PESTEL represent in commercial strategy?', answer: 'Political, Economic, Social, Technological, Environmental, and Legal external factors.', explanation: 'Comprehensive macro-environment scanning framework.' },
      { question: 'Define Corporate Social Responsibility (CSR) cleanly.', answer: 'A firm’s voluntary commitment to act ethically and contribute positively to employees, host communities, and environmental protection beyond bare legal minimums.', explanation: 'Balances commercial profit with community wellbeing.' },
      { question: 'Distinguish between a Shareholder and a Stakeholder.', answer: 'Shareholders specifically own equity shares in the company; stakeholders include ALL parties affected by or affecting the business (staff, customers, suppliers, communities, government, plus shareholders).', explanation: 'Shareholders are one subset of broader stakeholders.' },
      { question: 'State two CSR duties a manufacturing plant owes specifically to its local host community.', answer: 'Preventing toxic air/water pollution and contributing local jobs, scholarships, or safe social infrastructure.', explanation: 'Secures long-term peaceful community license to operate.' },
      { question: 'Name the three elements of the "Triple Bottom Line" business standard.', answer: 'Profit (Economic viability), People (Social welfare), and Planet (Environmental sustainability).', explanation: 'Evaluates holistic enterprise performance.' },
      { question: 'Which environment layer encompasses factors like factory machinery maintenance and staff morale?', answer: 'The Internal business environment.', explanation: 'Management directly controls internal resources and workplace culture.' },
    ],
  },
  {
    id: 'sss-commerce-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-commerce',
    term: 'Third Term',
    order: 19,
    title: 'Sole Proprietorship & Partnerships',
    summary:
      'Formation, Partnership Deed clauses, General vs Limited Partners, active/sleeping/nominal partners, dissolution triggers, and profit-sharing rules.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Across Nigerian cities and towns, sole proprietorships and partnerships power everyday retail, clinics, law chambers, pharmacies, and haulage startups. Yet informal trust frequently breaks down into bitter court battles whenever partners fall ill, withdraw cash secretly, or quarrel over workloads without a written Partnership Deed. Mastering formation rules, partner categories, and dissolution procedures turns small startups into resilient ventures.',
    definitions: [
      { term: 'Sole Proprietorship', meaning: 'A one-person unincorporated enterprise owned, financed, managed, and controlled entirely by a single entrepreneur who keeps all profits and bears unlimited liability.' },
      { term: 'Partnership', meaning: 'An unincorporated commercial relationship formed by 2 to 20 persons (maximum 10 for banking) carrying on a lawful business in common with a view to profit.' },
      { term: 'Partnership Deed', meaning: 'A formal written agreement signed by partners specifying capital contributions, profit-sharing ratios, salaries, interest rates, duties, and dissolution rules.' },
      { term: 'Sleeping (Dormant) Partner', meaning: 'A partner who contributes capital and shares profits/losses while taking NO active part in daily operational management—yet still carries unlimited liability in an ordinary partnership.' },
      { term: 'Nominal (Quasi) Partner', meaning: 'An influential or respected individual who contributes ZERO capital and takes no active role, merely lending their famous name to boost the firm’s credit prestige.' },
    ],
    formulas: [
      { label: 'Default Statutory Rules (If NO Partnership Deed Exists)', expression: 'Equal Profit/Loss Split | 0% Interest on Capital | 0% Partner Salaries | 5% Interest on Partner Loans', notes: 'Wait: even if one partner injected 90% capital, Partnership Act splits profits 50:50 without a signed Deed!' },
      { label: 'Limited Partnership Requirement', expression: 'At least ONE General Partner (Unlimited Liability) + Limited Partner(s) (Cannot Manage Day-to-Day)', notes: 'If a limited partner meddles in daily management, they lose limited liability protection!' },
    ],
    sections: [
      {
        heading: 'Sole Proprietorship: Speed vs. Vulnerability',
        paragraphs: [
          'Starting a sole trading shop requires negligible legal cost—just business-name registration if trading under a brand like "Tunde Agro Ventures". The owner responds instantly to customer trends, guards business secrets closely, works tirelessly because every kobo of profit stays personal, and dissolves anytime cleanly.',
          'Its fatal weaknesses are thin expansion capital, solitary managerial blind spots, lack of legal continuity upon death or illness, and dangerous unlimited liability exposing family land to business creditors.',
        ],
      },
      {
        heading: 'Partnership Formation, Types of Partners, and Dissolution',
        paragraphs: [
          'Partnerships unite complementary capital and diverse talents (common among accountants, doctors, architects, and wholesalers). A smart Partnership Deed prevents disputes by stipulating capital shares, profit/loss ratio, drawing limits, partner salaries, and admission/retirement buyout formulas.',
          'Partners divide into Active (managing daily work), Sleeping/Dormant (financing quietly), Nominal (lending respected name—liable to third parties relying on that reputation!), and Limited Partners (protected liability strictly in registered Limited Partnerships provided they abstain from management). Partnerships dissolve upon expiry of agreed term, completion of specific venture, mutual consent, partner death/bankruptcy (unless Deed saves continuity), illegality, or court decree for insanity/irreconcilable deadlock.',
        ],
      },
    ],
    typesList: [
      { name: 'Active vs. Sleeping Partner', description: 'Active partners manage daily store operations; sleeping partners inject cash quietly without working inside the office.', example: 'Retired uncle investing ₦5M while two nephews run daily pharmacy shifts.' },
      { name: 'Limited Partnership', description: 'Registered structure combining at least one unlimited General Partner with limited partners capped at invested capital.', example: 'Specialist venture equity partnership.' },
      { name: 'LLP (Limited Liability Partnership)', description: 'Modern corporate hybrid giving professional partners limited liability alongside flexible internal management.', example: 'Audit and legal consulting LLPs.' },
    ],
    characteristics: [
      'Every ordinary partner acts as an implied agent binding co-partners on normal commercial contracts.',
      'Without a written Partnership Deed, profits and losses split EQUALLY regardless of unequal capital.',
      'Nominal partners incur real legal liability toward creditors misled into trusting the firm on the strength of their name.',
      'Ordinary partnership membership caps at 20 people (10 in banking); professions like law/accounting can sometimes obtain statutory exemptions.',
    ],
    advantages: [
      'Sole traders enjoy complete secrecy, rapid decisions, and 100% personal profit motivation.',
      'Partnerships pool larger capital, share crushing workload, and diversify specialist expertise.',
      'Both face light regulatory compliance compared with public limited companies.',
    ],
    disadvantages: [
      'Unlimited personal liability threatens private property under both sole firms and ordinary partnerships.',
      'Quarrels, distrust, or unilateral mistakes by one careless partner ruin every partner financially.',
      'Death or insanity of any general partner legally dissolves an ordinary partnership unless covered in a Deed.',
    ],
    table: {
      title: 'Sole Proprietorship vs. Ordinary Partnership',
      headers: ['Feature', 'Sole Proprietorship', 'Ordinary Partnership'],
      rows: [
        ['Number of Owners', 'Exactly 1', '2 to 20 (max 10 in banking)'],
        ['Governing Document', 'None required (optional Business Name reg.)', 'Partnership Deed (strongly advised)'],
        ['Liability', 'Unlimited personally', 'Joint and several unlimited liability'],
        ['Decision Speed', 'Instantaneous', 'Slower (requires partner consultation)'],
        ['Continuity', 'Ends immediately on owner’s death', 'Dissolves on partner death/exit unless Deed preserves'],
      ],
    },
    diagram: {
      title: 'Partner Roles & Legal Liability Matrix',
      ascii: `GENERAL / ACTIVE PARTNER ──► Manages Daily + Contributes Cash + Unlimited Liability
SLEEPING / DORMANT       ──► Silent Cash Investor Only        + Unlimited Liability
NOMINAL / QUASI          ──► Lends Famous Name Only           + Liable to Misled Creditors
LIMITED PARTNER          ──► Cash Investor (No Mgmt Role!)    + LIMITED Liability`,
      description: 'Quick classification reference matching management rights, capital, and creditor liability across partner types.',
    },
    workedExamples: [
      {
        problem: 'Amaka contributes ₦8M and Tolu contributes ₦2M to launch a wholesale bakery WITHOUT signing a Partnership Deed. First-year net profit is ₦5M. Tolu demands a ₦1M extra salary for baking daily while Amaka demands 80% of profits. Settle their dispute strictly by law.',
        steps: [
          'Check for written Partnership Deed -> None signed!',
          'Apply statutory default rules (Partnership Act):',
          '1. Zero partner salaries apply without express agreement -> Tolu’s ₦1M salary demand fails.',
          '2. Profits and losses split strictly EQUALLY regardless of 80%/20% capital -> Each receives 50% × ₦5M = ₦2,500,000.',
        ],
        answer: '₦2,500,000 each with zero salary—proving why a written Partnership Deed is vital!',
      },
      {
        problem: 'Why is a Sleeping Partner in an ordinary partnership STILL exposed to losing his personal house if the firm collapses?',
        steps: [
          'Check status: "Sleeping" refers only to internal inactivity in daily management, NOT limited liability.',
          'Unless registered formally as a Limited Partner under a statutory Limited Partnership, creditors can seize his personal assets just like active partners.',
        ],
        answer: 'Because sleeping status only omits active management—only formal Limited Partner registration restricts financial liability.',
      },
    ],
    keyPoints: [
      'Sole proprietorships prioritize speed, privacy, and 100% personal reward at the cost of thin capital and unlimited risk.',
      'Partnerships permit 2–20 partners (10 max for banks); every partner acts as legal agent for the firm.',
      'Absent a Partnership Deed, profits share equally with zero salaries and zero interest on capital.',
      'Sleeping partners supply capital silently; Nominal partners lend reputation without cash; Limited partners trade management rights for liability protection.',
      'Death, mutual agreement, fixed expiry, bankruptcy, illegality, or court deadlock dissolve ordinary partnerships.',
    ],
    topicSummary:
      'Sole proprietorships and partnerships power accessible entrepreneurial startups whose survival hinges on drafting clear Partnership Deeds and managing unlimited personal liability.',
    practiceQuestions: [
      { question: 'What is the maximum legal number of partners permitted in a non-banking general partnership?', answer: 'Twenty (20) partners (10 for banking businesses).', explanation: 'Exceeding statutory limits traditionally requires incorporation as a company.' },
      { question: 'If partners omit a Partnership Deed, how must annual profits be shared regardless of unequal capital deposits?', answer: 'Equally among all partners.', explanation: 'Default partnership law treats partners equally unless written terms state otherwise.' },
      { question: 'Distinguish between a Sleeping Partner and a Nominal Partner.', answer: 'A sleeping partner invests real capital and shares profits silently without managing; a nominal partner invests zero capital and lends only their respected name/reputation.', explanation: 'Cash investor vs reputational guarantor.' },
      { question: 'What happens legally if a Limited Partner steps in to sign daily supplier contracts and direct staff?', answer: 'They forfeit limited liability status for those periods and become personally liable like a general partner.', explanation: 'Management participation triggers unlimited general liability.' },
      { question: 'List four events that trigger dissolution of an ordinary partnership.', answer: 'Death or bankruptcy of a partner, expiry of fixed partnership term, mutual consent of all partners, or court order due to permanent incapacity/deadlock.', explanation: 'Unincorporated firms lack perpetual succession.' },
      { question: 'State two core advantages a sole trader loses upon admitting partners.', answer: 'Complete freedom to decide instantly without consultation and keeping 100% of business profits exclusively.', explanation: 'Collaboration trades solitary speed and profit retention for capital and shared workload.' },
    ],
  },
  {
    id: 'sss-commerce-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-commerce',
    term: 'Third Term',
    order: 20,
    title: 'Limited Companies & Cooperatives',
    summary:
      'Incorporation (CAC), Memorandum vs Articles of Association, Prospectus, Ordinary vs Preference shares, Debentures, and Cooperative societies.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Building a national cement plant, airline, or telecommunications network demands billions in patient long-term capital beyond any twenty partners’ savings. Company incorporation creates an independent legal giant able to issue shares to thousands of limited-liability investors—while Cooperative societies apply similar corporate survival peacefully so everyday farmers, teachers, and consumers pool savings on democratic "one member, one vote" principles.',
    definitions: [
      { term: 'Memorandum of Association', meaning: 'The supreme external corporate charter filed at registration (CAC) defining a company’s name, registered office, object clause, share capital, and limited liability.' },
      { term: 'Articles of Association', meaning: 'Internal corporate rulebook governing director appointments, board meetings, voting procedures, dividend rules, and share transfers.' },
      { term: 'Prospectus', meaning: 'An official formal invitation published strictly by a Public Limited Company (Plc) inviting the general public to subscribe for its shares or debentures.' },
      { term: 'Debenture', meaning: 'A long-term corporate loan certificate paying fixed contractual interest to bondholders who act as CREDITOR lenders rather than shareholder owners.' },
      { term: 'Cooperative Society', meaning: 'An autonomous association of people united voluntarily on democratic equality ("one member, one vote") to satisfy shared economic needs via patronage rebates.' },
    ],
    formulas: [
      { label: 'Corporate Incorporation Trio', expression: 'Memorandum (External Powers) + Articles (Internal Rules) + CAC Registration ──► Certificate of Incorporation', notes: 'Wait: a Public Plc also needs a Certificate of Trading before starting business!' },
      { label: 'Shareholder Return vs Creditor Interest', expression: 'Debenture Holders (Fixed Interest FIRST) → Preference Shares (Fixed Dividend NEXT) → Ordinary Equity (Residual Profit + Vote)', notes: 'Debentures carry lowest risk and zero AGM votes; Ordinary shareholders absorb highest risk and control votes.' },
    ],
    sections: [
      {
        heading: 'Formation, Private (Ltd) vs. Public (Plc), Shares & Debentures',
        paragraphs: [
          'Promoters register companies via the Corporate Affairs Commission (CAC) submitting the Memorandum of Association (external boundary with public), Articles of Association (internal rules), Statement of Capital, and Directors’ consents to receive the Certificate of Incorporation—legally birthing a separate artificial person.',
          'Private Limited Companies (Ltd, 2–50 members) keep control tightly inside families or founders and CANNOT sell shares publicly or omit "Ltd". Public Limited Companies (Plc, min 7, unlimited ceiling) publish a Prospectus, trade shares freely on the Nigerian Exchange (NGX), and publish audited annual accounts openly. To raise money without diluting ownership, companies issue Debentures—fixed-interest debt certificates ranked ahead of all shareholders if liquidated.',
        ],
      },
      {
        heading: 'Cooperative Principles and Types',
        paragraphs: [
          'Cooperatives rescue low-income producers, artisans, and households from loan sharks and exploitative middlemen. Guided by strict Rochdale Principles—open voluntary membership, democratic one-member-one-vote control, limited fixed return on capital, and surplus distribution strictly proportional to member purchases/deliveries (patronage rebate)—they flourish as Consumer Cooperatives, Producers’ Marketing Cooperatives, Thrift & Credit Cooperatives, and Multipurpose Housing Unions.',
        ],
      },
    ],
    typesList: [
      { name: 'Ordinary vs. Preference Shares', description: 'Ordinary (equity) shares carry AGM voting rights and variable residual dividends; Preference shares receive fixed priority dividends ahead of ordinary stock without normal votes.', example: 'Cumulative 8% Preference Share vs Voting Ordinary Share.' },
      { name: 'Mortgage vs. Naked Debenture', description: 'Mortgage debentures tie specific factory land/buildings as security; Naked (simple) debentures carry no physical collateral charge.', example: '₦10B secured factory expansion debenture.' },
      { name: 'Credit & Thrift vs. Producer Cooperative', description: 'Thrift cooperatives pool monthly member salaries for low-interest loans; Producer cooperatives jointly process and sell members’ farm crops.', example: 'Teachers’ Cooperative Thrift Society.' },
    ],
    characteristics: [
      'Certificate of Incorporation creates a separate legal entity (Salomon v. Salomon principle) able to sue and own property.',
      'Private companies begin trading immediately upon receiving Certificate of Incorporation; Public Plc waits for Certificate of Trading.',
      'Preference dividends may be Cumulative (unpaid arrears carry forward to profitable years) or Non-Cumulative.',
      'Cooperatives limit dividend per share so rewards flow mainly through patronage rebates based on member trade volume.',
    ],
    advantages: [
      'Plc companies mobilize vast national/global investment capital safely via transferable stock exchange shares.',
      'Limited liability shields ordinary teachers and savers buying blue-chip stock from company bankruptcy.',
      'Credit cooperatives deliver low-interest loans far cheaper than commercial bank rates.',
    ],
    disadvantages: [
      'Double compliance costs, mandatory external audits, and strict statutory filings burden limited companies.',
      'Separation of ownership and control risks directors pursuing giant bonuses over shareholder value.',
      'Weak managerial training and committee infighting plague many community cooperatives.',
    ],
    table: {
      title: 'Private Limited (Ltd) vs. Public Limited (Plc)',
      headers: ['Feature', 'Private Limited (Ltd)', 'Public Limited (Plc)'],
      rows: [
        ['Shareholders Range', '2 to 50 max (excl. staff)', 'Minimum 7 (or 2+ modern law), NO maximum'],
        ['Public Share Offers / Prospectus', 'Strictly prohibited', 'Permitted openly via Prospectus & Stock Exchange'],
        ['Share Transferability', 'Restricted (board consent needed)', 'Freely transferable on NGX market'],
        ['Statutory Accounts Publicity', 'Confidential among owners/tax', 'Must publish audited reports publicly'],
        ['Trading Launch', 'Immediately on Incorporation', 'Needs Certificate of Trading too'],
      ],
    },
    diagram: {
      title: 'Liquidation & Profit Payout Priority Ladder',
      ascii: `[Company Net Earnings / Liquidation Cash]
   1st Paid ──► Secured & Unsecured DEBENTURE Holders (Creditors: Fixed Interest)
   2nd Paid ──► PREFERENCE Shareholders (Fixed % Dividend; arrears if Cumulative)
   3rd Paid ──► ORDINARY Shareholders (Residual Profit + Full AGM Voting Control!)`,
      description: 'Priority waterfall clarifying risk and reward hierarchy among debentures, preference stock, and ordinary equity.',
    },
    workedExamples: [
      {
        problem: 'Contrast a holder of ₦1,000,000 10% Debentures in Zenith Cement Plc against a holder of ₦1,000,000 Ordinary Shares during a terrible recession year where the firm posts zero profit.',
        steps: [
          'Debenture Holder = Creditor: Company MUST pay exact 10% (₦100,000) contractual interest even in zero-profit years, or face liquidation lawsuit!',
          'Ordinary Shareholder = Part-Owner: Receives ₦0 dividend during zero-profit loss years, yet exercises full voting rights at the Annual General Meeting (AGM) to replace failing directors.',
        ],
        answer: 'Debenture holder is a creditor guaranteed ₦100,000 interest with zero votes; Ordinary shareholder owns equity, receives ₦0 in loss years, and votes at AGMs.',
      },
      {
        problem: 'Explain the difference between Memorandum of Association and Articles of Association.',
        steps: [
          'Memorandum = External charter governing relationships with OUTSIDE world (company name, objects, capital limit, liability shield).',
          'Articles = Internal rules governing INSIDE governance (director elections, quorum, dividend declaration, meetings).',
        ],
        answer: 'Memorandum defines external identity, objects, and capital limits; Articles regulate internal corporate administration.',
      },
    ],
    keyPoints: [
      'Certificate of Incorporation establishes distinct corporate personality and limited liability via CAC.',
      'Memorandum handles external powers/objects; Articles regulate internal management; Prospectus invites public investors.',
      'Ltd restricts share transfers (max 50 members); Plc invites public stock subscription freely.',
      'Debentures are debt loans earning fixed interest; Ordinary shares carry AGM votes and variable residual dividends.',
      'Cooperatives apply open membership, one-member-one-vote democracy, and patronage surplus sharing.',
    ],
    topicSummary:
      'Limited liability companies scale vast capital through corporate shares and debentures registered via Memorandum and Articles, while cooperative societies empower members through democratic self-help and patronage rebates.',
    practiceQuestions: [
      { question: 'Which founding corporate document defines a company’s external objects clause and maximum authorized share capital?', answer: 'Memorandum of Association.', explanation: 'Sets boundaries for external investors and creditors.' },
      { question: 'Why is a Debenture holder strictly NOT an owner of the company?', answer: 'Because a debenture is a loan certificate making the holder a creditor paid fixed contractual interest rather than residual profit dividends.', explanation: 'Bondholders/debenture holders have zero ordinary AGM ownership votes.' },
      { question: 'Which statutory document may a Plc issue that a Private Limited Company (Ltd) is forbidden from issuing?', answer: 'A Prospectus inviting the general public to buy shares.', explanation: 'Private companies cannot solicit funds from general public markets.' },
      { question: 'Explain what "Cumulative Preference Shares" guarantee during profitable recovery years.', answer: 'Any skipped fixed dividends from prior unprofitable years accumulate as arrears that MUST be paid before Ordinary shareholders receive a single kobo.', explanation: 'Protects income stability for conservative investors.' },
      { question: 'How does a Consumer Cooperative distribute annual surplus earnings differently from a Plc?', answer: 'Via Patronage Rebates proportional to how much each member purchased from the cooperative shop rather than share-capital holdings.', explanation: 'Rewards active participation rather than wealth size.' },
      { question: 'What legal milestone grants a Private Limited Company immediate authority to start commercial operations?', answer: 'Issuance of the Certificate of Incorporation by the Registrar/CAC.', explanation: 'Confirms birth of separate artificial corporate personality.' },
    ],
  },
  {
    id: 'sss-commerce-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-commerce',
    term: 'Third Term',
    order: 21,
    title: 'Privatization & Commercialization',
    summary:
      'Distinguishing privatization, commercialization, nationalization, indigenization, and deregulation in Nigeria’s Bureau of Public Enterprises reforms.',
    readMinutes: 15,
    notes: [],
    introduction:
      'For decades after independence, Nigerian federal and state governments ran telephone monopolies, steel mills, hotels, cement factories, airways, and power utilities directly—yet chronic losses, bloated payrolls, political cronyism, and erratic service drained billions in public subsidies annually. Understanding how governments reform struggling state corporations through Commercialization versus Privatization (and earlier Indigenization vs Nationalization) is central to WAEC Commerce.',
    definitions: [
      { term: 'Privatization', meaning: 'Government transfer of full or partial equity ownership AND management control of state-owned enterprises to private individuals or corporate investors.' },
      { term: 'Commercialization', meaning: 'Restructuring a state-owned corporation so it operates on strict profit-seeking business discipline and zero annual treasury subsidies—while remaining government-owned.' },
      { term: 'Nationalization', meaning: 'State acquisition and transfer of privately or foreign-owned strategic industries into permanent government ownership in the national interest.' },
      { term: 'Indigenization', meaning: 'Government legislation (e.g., Nigeria’s 1972/1977 Enterprises Promotion Decrees) reserving specified equity shares or whole retail sectors exclusively for Nigerian citizens.' },
      { term: 'Deregulation', meaning: 'Removing statutory entry barriers, licensing monopolies, and artificial price caps so competing private businesses set competitive prices freely.' },
    ],
    formulas: [
      { label: 'Reform Contrast Formula', expression: 'Commercialization = Private PROFIT Discipline + PUBLIC Ownership | Privatization = Private PROFIT + PRIVATE Ownership', notes: 'Wait: ALWAYS ask "Who owns the shares afterward?" to separate Commercialization from Privatization!' },
      { label: 'Competition vs Ownership', expression: 'Deregulation (Opens Market Rivals) + Privatization (Sells State Equity) ──► Consumer Choice & Efficiency', notes: 'Turning a public monopoly into an unregulated private monopoly fails consumers unless deregulated too!' },
    ],
    sections: [
      {
        heading: 'Why Public Corporations Were Reformed (BPE Era)',
        paragraphs: [
          'Traditional public corporations (like defunct NITEL or Nigerian Airways) were founded to prevent private monopolies, supply strategic defence/power needs, and invest where private cash hesitated. Sadly, political board appointments, inflated contracts, zero profit accountability, and delayed tariff reviews trapped citizens with broken phones and grounded planes.',
          'Under the Bureau of Public Enterprises (BPE), Nigeria applied both Commercialization (e.g., transforming NNPC toward commercial corporate discipline so managers fund operations from revenue) and full/partial Privatization (selling stakes in banks, cement factories, Eleme Petrochemicals, and power distribution utilities to private operators).',
        ],
      },
      {
        heading: 'Weighing Gains and Risks Against Deregulation & Indigenization',
        paragraphs: [
          'Successful reforms (such as telecom deregulation alongside GSM licensing in 2001) replaced months-long NITEL landline waiting lists with instant nationwide mobile networks owned by competing operators. Conversely, hasty privatization without anti-monopoly regulation risks private price gouging, mass worker layoffs, and foreign stripping of vital national infrastructure—proving why strong independent regulators (like NCC, NERC) must police private operators.',
        ],
      },
    ],
    typesList: [
      { name: 'Full vs. Partial Privatization', description: 'Full privatization divests 100% state equity; Partial retains minority/joint government stake alongside private core technical managers.', example: '100% sale of state hotels vs 40%/60% joint refinery stake.' },
      { name: 'Full vs. Partial Commercialization', description: 'Fully commercialized enterprises cover all operating AND capital loan expenses independently; partial firms cover operating costs while retaining occasional capital grants.', example: 'Commercialized postal or railway freight division.' },
      { name: 'Indigenization Policy', description: 'Reserving retail trade and strategic minority equity for domestic citizens without necessarily making enterprises state-owned.', example: 'Nigerian Enterprises Promotion Acts of 1972/1977.' },
    ],
    characteristics: [
      'Commercialized managers gain autonomy to hire, fire, and set realistic commercial rates without ministry delays.',
      'Privatization raises upfront budget revenue for government while ending recurring annual bailouts.',
      'Nationalization flows opposite to privatization—moving assets from private hands into state ownership.',
      'Deregulation without fair competition oversight risks abusive private cartels.',
    ],
    advantages: [
      'Eliminates heavy annual taxpayer bailouts wasted on loss-making state factories.',
      'Boosts service speed, modern technology adoption, and customer responsiveness (e.g., telecom boom).',
      'Deepens domestic capital markets (NGX) as citizens purchase divested public shares.',
    ],
    disadvantages: [
      'Private cost-cutting triggers painful short-term staff retrenchment and unemployment.',
      'Tariff hikes on electricity or transport strain poor rural families once subsidies disappear.',
      'Unprofitable remote rural routes get abandoned by pure profit-driven private firms.',
    ],
    table: {
      title: 'Comparing Economic Ownership & Reform Policies',
      headers: ['Policy', 'Direction of Ownership', 'Main Purpose'],
      rows: [
        ['Privatization', 'Government → Private Investors', 'Cut losses, inject private capital & efficiency'],
        ['Commercialization', 'Remains Government-Owned', 'Enforce self-funding profit management without subsidies'],
        ['Nationalization', 'Private / Foreign → Government', 'Retain strategic control & prevent private extortion'],
        ['Indigenization', 'Foreign Private → Citizen Private', 'Build domestic ownership & local business class'],
        ['Deregulation', 'Removes Legal Monopoly Rules', 'Invite competing private entrants & market pricing'],
      ],
    },
    diagram: {
      title: 'Public Enterprise Reform Decision Tree',
      ascii: `[Struggling Loss-Making State Corporation]
   ├── Keep State Ownership + Cut Subsidies & Enforce Profit? ──► [COMMERCIALIZATION]
   └── Sell Majority Equity + Hand Over Management?           ──► [PRIVATIZATION]`,
      description: 'Clean diagnostic split separating Commercialization from Privatization by post-reform share ownership.',
    },
    workedExamples: [
      {
        problem: 'Distinguish carefully between Commercialization and Privatization using one practical Nigerian corporate example each.',
        steps: [
          'Ownership Check: Under Commercialization, government retains 100% ownership while cutting treasury handouts and mandating self-sustaining commercial tariffs (e.g., Nigerian Ports / NNPC commercial restructuring).',
          'Under Privatization, government sells equity shares outright to private consortia or stock-market buyers (e.g., state-owned cement plants or power distribution utilities).',
        ],
        answer: 'Commercialization reforms management for profit while staying state-owned; Privatization transfers ownership equity and control to private buyers.',
      },
      {
        problem: 'Why did GSM Telecom Deregulation succeed far faster for Nigerian consumers than merely privatizing one monopoly?',
        steps: [
          'Selling a monopoly unchanged replaces a slow public monopoly with an arrogant private monopoly charging high fees.',
          'Licensing multiple competing networks (MTN, Airtel, Glo) under NCC oversight triggered price wars, SIM democratization, and millions of tech jobs.',
        ],
        answer: 'Competition unleashed by deregulation forced rapid expansion and lower call tariffs—unlike transferring an unchallenged monopoly.',
      },
    ],
    keyPoints: [
      'Privatization transfers ownership and control from state to private investors.',
      'Commercialization imposes strict self-funding profit management while keeping enterprise ownership inside public hands.',
      'Nationalization shifts private industries into state ownership; Indigenization shifts foreign equity into citizen private hands.',
      'Deregulation scraps state monopolies and price ceilings to invite competing private firms.',
      'Effective regulatory bodies (NCC, NERC) must supervise newly privatized utilities to protect consumers.',
    ],
    topicSummary:
      'Privatization, commercialization, deregulation, nationalization, and indigenization reshape who owns and manages strategic enterprises—balancing fiscal relief and service efficiency against worker and poor-consumer safeguards.',
    practiceQuestions: [
      { question: 'State the single decisive difference between Privatization and Commercialization.', answer: 'Privatization transfers ownership shares to private investors, whereas Commercialization maintains government ownership while requiring self-sustaining profit operation.', explanation: 'Ownership transfer vs management reform.' },
      { question: 'Define "Indigenization" clearly.', answer: 'A national policy legally transferring partial or full ownership and management of specified foreign-owned enterprises into private citizens’ hands.', explanation: 'Shifts ownership from foreign nationals to domestic citizens—not necessarily the state.' },
      { question: 'Why might turning a state power utility into an unregulated private monopoly fail households?', answer: 'Without deregulation or strong tariff oversight, private monopolies maximize profit by raising prices and neglecting poor rural maintenance.', explanation: 'Competition or strict regulation prevents monopoly extortion.' },
      { question: 'State two genuine benefits Nigeria gained after deregulating telecommunications in 2001.', answer: 'Explosive nationwide mobile access replacing long waitlist queues and thousands of direct tech/agent jobs alongside mobile banking.', explanation: 'Competition unlocked rapid private telecom investment.' },
      { question: 'Mention two valid criticisms frequently raised against privatization of essential public utilities.', answer: 'Massive staff layoffs during restructuring and sharp price hikes making power or transport costly for low-income families.', explanation: 'Social welfare goals clash with strict private shareholder dividends.' },
      { question: 'Which policy describes a government taking over a privately owned strategic oil refinery or airline permanently?', answer: 'Nationalization.', explanation: 'Opposite direction from privatization.' },
    ],
  },
  {
    id: 'sss-commerce-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-commerce',
    term: 'Third Term',
    order: 22,
    title: 'Consumer Protection & Standards (SON/NAFDAC)',
    summary:
      'Why consumers need protection, fundamental consumer rights, Caveat Emptor vs statutory remedies, and agencies (FCCPC, NAFDAC, SON, Price Control).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Supermarket shelves carry sealed syrups, compressed brake pads, packaged sachet water, and digital loan offers whose chemical safety or hidden defects no busy shopper can test personally at checkout. Left unregulated, profit-hungry counterfeiters adulterate drugs, tamper with petrol pumps, and sell underweight rice bags. Consumerism and government regulatory agencies enforce honest weights, certified quality, and legal redress.',
    definitions: [
      { term: 'Consumer Protection', meaning: 'Legal statutes, consumer associations, and regulatory agencies safeguarding buyers against hazardous goods, fake weights, deceptive ads, and monopoly exploitation.' },
      { term: 'Caveat Emptor', meaning: 'A traditional common-law warning meaning "Let the buyer beware"—urging shoppers to inspect quality carefully, now balanced by statutory implied warranties.' },
      { term: 'NAFDAC', meaning: 'National Agency for Food and Drug Administration and Control—policing manufacture, import, expiry dates, and safety registration of Nigerian foods, drugs, water, and cosmetics.' },
      { term: 'SON (Standards Organisation of Nigeria)', meaning: 'Federal quality regulator setting MANCAP / SONCAP engineering benchmarks for cement, cables, gas cylinders, tyres, and manufactured consumer durables.' },
      { term: 'FCCPC', meaning: 'Federal Competition and Consumer Protection Commission—enforcing consumer warranty rights, halting unfair trade practices, and penalizing price cartels.' },
    ],
    formulas: [
      { label: 'Buyer Protection Balance', expression: 'Consumer Vigilance (Caveat Emptor) + Implied Sale-of-Goods Warranties + Regulators (NAFDAC/SON/FCCPC)', notes: 'Statutory laws override pure "buyer beware" whenever hidden dangerous defects exist!' },
      { label: 'Four Key Product Marks', expression: 'NAFDAC Reg No. (Food/Drug) + Expiry Date + SON MANCAP Seal (Hardware/Cement) + Net Weight Stamp', notes: 'Always check all four before purchasing packaged retail stock!' },
    ],
    sections: [
      {
        heading: 'Why Consumers Need Protection and the Eight Consumer Rights',
        paragraphs: [
          'Modern shoppers face intense information asymmetry: factory food additives, fake brake fluid, deceptive "50% off" mark-ups, uncalibrated weighing scales, hoarding during scarcity, and fine-print bank fees cannot be battled individually against billion-naira corporations.',
          'International consumer law asserts eight core rights: (1) Satisfaction of basic needs; (2) Safety from hazardous products; (3) Honest information (clear ingredients, price, expiry dates); (4) Free choice without monopoly coercion; (5) Right to be heard and lodge complaints; (6) Right to fair redress/refunds for defective buys; (7) Consumer education; and (8) A healthy sustainable environment.',
        ],
      },
      {
        heading: 'Nigerian Statutory Laws and Enforcement Agencies',
        paragraphs: [
          'Legal relief flows through the Sale of Goods Act (mandating goods remain "merchantable" and fit for stated purpose—invalidating bogus "no refunds ever" shop signs on faulty appliances), Food & Drugs Act, Trade Descriptions Act, Weights and Measures checks, and Hire Purchase Act.',
          'Practically, NAFDAC seizes fake medicines and unlicensed bottled water; SON destroys substandard electrical wires and exploding gas cylinders via MANCAP certification; FCCPC adjudicates defective product refunds and anti-competitive airline/bank abuses; and independent civic Consumer Associations run price surveys and public boycotts.',
        ],
      },
    ],
    typesList: [
      { name: 'NAFDAC (Foods, Drugs & Cosmetics)', description: 'Registers consumable products, verifies clean factory hygiene, and raids counterfeit medicine markets.', example: 'Enforcing NAFDAC numbers and batch expiry dates on syrups.' },
      { name: 'SON (Industrial & Hardware Standards)', description: 'Inspects electric cables, iron rods, tyres, cement bags, and imported durables under SONCAP/MANCAP.', example: 'Confiscating thin fake copper wires that spark house fires.' },
      { name: 'FCCPC (Market Competition & Redress)', description: 'Stops deceptive adverts, price gouging cartels, and enforces mandatory warranty replacement for faulty gadgets.', example: 'Forcing electronics dealer to refund a defective brand-new TV.' },
    ],
    characteristics: [
      'Consumer Associations are voluntary non-governmental groups educating citizens and shaming exploitative sellers via media/boycotts.',
      'Weights and Measures officers inspect market bowls, butcher scales, and petrol station dispensers regularly.',
      'A shopkeeper’s printed notice "No Cash Refunds Once Sold" CANNOT legally defeat Sale of Goods Act fitness warranties when an item arrives broken inside sealed packaging.',
      'Price Control attempts cap essentials (fuel/kerosene), though rigid caps sometimes trigger black-market hoarding.',
    ],
    advantages: [
      'Saves human lives by eliminating toxic fake pharmaceuticals, exploding cylinders, and adulterated food.',
      'Builds export credibility as certified Nigerian MANCAP and NAFDAC brands gain global trust.',
      'Deters dishonest short-weighting and fake promotional discounts.',
    ],
    disadvantages: [
      'Underfunded inspection teams struggle to police porous land borders flooded with smuggled fakes.',
      'Corrupt official collusion weakens enforcement at informal open markets.',
      'Slow court dockets discourage poor buyers from suing over low-value defective goods.',
    ],
    table: {
      title: 'Nigerian Consumer Protection Agencies & Core Mandates',
      headers: ['Agency / Tool', 'Target Products / Focus', 'Concrete Protection Action'],
      rows: [
        ['NAFDAC', 'Foods, bottled water, medicines, cosmetics', 'Batch registration, lab testing, counterfeit raids'],
        ['SON (MANCAP / SONCAP)', 'Cables, steel rods, cement, electronics, tyres', 'Factory audits & destruction of substandard materials'],
        ['FCCPC', 'All retail goods, utilities, airlines, banks', 'Resolving complaints, busting cartels, warranty refunds'],
        ['Weights & Measures', 'Market tins, fuel pumps, industrial scales', 'Calibrating petrol dispensers & punishing short weights'],
        ['Consumer Associations', 'Citizen awareness & boycott campaigns', 'Independent product tests & public advocacy'],
      ],
    },
    diagram: {
      title: 'Four-Gate Safety Shield Around the Consumer',
      ascii: `         [NAFDAC: Safe Drugs/Food]       [SON: Certified Wires/Cement]
                         \\                         /
                          ▼                       ▼
  [Consumer Associations] ══► [PROTECTED CONSUMER] ◄══ [FCCPC / Sale of Goods Act]
     (Boycotts/Education)                                 (Redress & Fair Prices)`,
      description: 'Protective institutional shield balancing product safety, quality hardware standards, fair competition, and civic awareness.',
    },
    workedExamples: [
      {
        problem: 'Bola buys a sealed electric kettle stamped "No Exchange, No Refund" on the shop receipt. When plugged in at home, the kettle trips breakers immediately. Can the retailer legally refuse replacement?',
        steps: [
          'Apply the Sale of Goods Act / FCCPC implied condition of "merchantable quality and fitness for purpose".',
          'A kettle that trips power safely out-of-the-box fails basic merchantable fitness.',
          'Statutory consumer rights override unfair unilateral shop-receipt disclaimers ("No Refund").',
        ],
        answer: 'No—under statutory Sale of Goods and FCCPC protections, Bola is entitled to repair, replacement, or full refund.',
      },
      {
        problem: 'Match each hazard to the exact Nigerian regulator best equipped to intervene: (a) Mislabelled expired malaria tablets; (b) Under-gauge electrical cables causing house fires; (c) Supermarkets hoarding rice to triple festival prices through secret collusion.',
        steps: [
          '(a) Consumable pharmaceuticals -> NAFDAC.',
          '(b) Manufactured electrical engineering standards -> SON (Standards Organisation of Nigeria).',
          '(c) Anti-competitive cartel pricing & unfair trade -> FCCPC.',
        ],
        answer: '(a) NAFDAC; (b) SON; (c) FCCPC.',
      },
    ],
    keyPoints: [
      'Caveat Emptor ("let the buyer beware") warns vigilance yet no longer excuses manufacturers selling dangerous or defective goods.',
      'Eight Consumer Rights prioritize safety, honest information, free choice, redress, and healthy environments.',
      'NAFDAC regulates foods, drinks, drugs, and cosmetics; SON regulates manufactured building/electrical standards.',
      'FCCPC prosecutes market cartels and enforces fair consumer warranty remedies.',
      'Voluntary Consumer Associations complement regulators through boycotts, education, and product comparisons.',
    ],
    topicSummary:
      'Consumer protection defends buyer health and wallets against dangerous counterfeits, short measures, and monopoly abuse through statutory rights, civic boycotts, and specialized agencies like NAFDAC, SON, and FCCPC.',
    practiceQuestions: [
      { question: 'Translate "Caveat Emptor" and explain why statute law limits it today.', answer: '"Let the buyer beware"; modern buyers cannot chemically test sealed drugs or inspect internal electronics at checkout, so Sale of Goods warranties hold sellers strictly responsible for hidden defects.', explanation: 'Protects non-expert modern shoppers.' },
      { question: 'Distinguish carefully between the mandates of NAFDAC and SON.', answer: 'NAFDAC regulates consumable foods, drugs, water, and cosmetics; SON sets engineering and industrial quality benchmarks for hardware, cement, cables, and manufactured appliances.', explanation: 'Consumable health safety vs industrial/material standards.' },
      { question: 'List four fundamental Rights of the Consumer.', answer: 'Right to safety, right to honest product information, right to choose among competitors, and right to fair redress/refund.', explanation: 'Anchored globally by UN/FCCPC consumer guidelines.' },
      { question: 'How can ordinary citizens participate through voluntary Consumer Associations?', answer: 'By reporting adulterated goods, joining organized price-gouging boycotts, and sharing independent price/quality comparisons.', explanation: 'Organized consumer voice disciplines greedy suppliers.' },
      { question: 'Is a store receipt stating "Goods bought in good condition cannot be returned for electrical faults" valid against an internal manufacturing short-circuit?', answer: 'No—statutory fitness-for-purpose protections override deceptive shop disclaimers.', explanation: 'Latent manufacturing defects entitle buyers to remedy.' },
      { question: 'Which agency investigates cartel collusion and deceptive telecom/banking charges in Nigeria?', answer: 'Federal Competition and Consumer Protection Commission (FCCPC).', explanation: 'Merged consumer redress and anti-trust powers.' },
    ],
  },
  {
    id: 'sss-commerce-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-commerce',
    term: 'Third Term',
    order: 23,
    title: 'Tourism & Hospitality in Commerce',
    summary:
      'Tourism as an Aid to Trade and invisible export: eco-tourism, cultural festivals, hotels, economic multipliers, conservation challenges, and Nigerian landmarks.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Tourists travelling to witness Abuja’s cultural festivals, climb Obudu’s misty plateau, explore Yankari’s wildlife springs, or attend Lagos tech conferences immediately inject spending across airlines, hotels, taxi fleets, art markets, and farms. Far more than holiday sightseeing, Tourism ranks as both one of Commerce’s seven vital Aids to Trade and a major source of foreign-exchange invisible exports.',
    definitions: [
      { term: 'Tourism', meaning: 'Temporary commercial travel and stay by individuals outside their normal home environment for leisure, culture, health, religion, or business conferences.' },
      { term: 'Hospitality Industry', meaning: 'Service sector encompassing hotels, resorts, guest houses, catering restaurants, tour guides, and convention venues serving travellers.' },
      { term: 'Eco-Tourism', meaning: 'Responsible nature tourism into conserved wildlife parks, waterfalls, and forests designed to educate visitors while funding environmental preservation.' },
      { term: 'Invisible Export (Tourism)', meaning: 'Foreign currency spent locally by inbound international visitors on hotels, crafts, and tours—counting identically as export revenue in the Balance of Payments!' },
      { term: 'Cultural / Heritage Tourism', meaning: 'Travel motivated by historic monuments, traditional art, palaces, museums, and iconic festivals (such as Argungu Fishing, Durbar, Osun-Osogbo, or Eyo).' },
    ],
    formulas: [
      { label: 'Tourism Multiplier Effect', expression: '₦1 Hotel Spending → Staff Wages + Farm Produce Purchases + Craft Artisan Income + Transport Fares = ×2–3 Total Local GDP', notes: 'Tourism cash circulates swiftly across hotels, farms, artisans, and local drivers.' },
      { label: 'Inbound vs Outbound BOP Impact', expression: 'Inbound Tourists (Foreign Cash IN = Invisible Export) vs Outbound Residents (Cash OUT = Invisible Import)', notes: 'Developing domestic landmarks preserves scarce foreign exchange.' },
    ],
    sections: [
      {
        heading: 'How Tourism Fuels Commerce and Nigerian Landmarks',
        paragraphs: [
          'As an Aid to Trade, business conferences, trade fairs, and diplomatic summits draw foreign investors directly into local cities where hotel stays often mature into import-export partnerships. Simultaneously, leisure tourism diversifies economies away from crude oil dependency.',
          'Nigeria boasts remarkable attractions: Yankari National Park & Wikki Warm Springs (Bauchi), Obudu Mountain Resort (Cross River), Olumo Rock (Abeokuta), Idanre Hills (Ondo), Ikogosi Warm & Cold Springs (Ekiti), Sukur Cultural Landscape, Benin Bronze heritage, plus vibrant Osun-Osogbo, Calabar Carnival, New Yam, and Argungu Fishing festivals.',
        ],
      },
      {
        heading: 'Requirements for Commercial Growth and Challenges Ahead',
        paragraphs: [
          'Vibrant hospitality requires secure highways and peaceful destinations, reliable airports, steady electricity/Wi-Fi, polite trained tour guides, sanitary hotels, and simple visa issuance. Obstacles currently holding back Nigeria’s tourism potential include highway insecurity, dilapidated approach roads, high jet-fuel airfares, epileptic grid power raising hotel costs, and poor international marketing.',
        ],
      },
    ],
    typesList: [
      { name: 'Business & MICE Tourism', description: 'Meetings, Incentives, Conferences, and Exhibitions uniting corporate buyers, exhibitors, and investors.', example: 'Lagos International Trade Fair & banking summits.' },
      { name: 'Eco- & Wildlife Tourism', description: 'Guided visits to natural parks, springs, canopies, and mountain reserves under strict conservation limits.', example: 'Lekki Conservation Centre canopy walk; Yankari safari.' },
      { name: 'Cultural & Religious Tourism', description: 'Pilgrimages, historic palaces, museums, and colourful annual community festivals.', example: 'Osun-Osogbo festival, Kano Durbar, Argungu Fishing.' },
    ],
    characteristics: [
      'Tourism services are consumed strictly on-site—tourists must travel physically to the host region.',
      'Foreign tourist receipts count cleanly as Invisible Exports improving Balance of Payments.',
      'Demand fluctuates strongly across holiday peaks, dry seasons, and festival months ("seasonality").',
      'Heavy labour intensity creates rapid jobs for cooks, waiters, guides, drivers, and souvenir weavers.',
    ],
    advantages: [
      'Generates foreign exchange, government hotel taxes, and diverse grassroots artisan jobs.',
      'Provides financial incentives for communities to preserve wildlife parks and ancient monuments.',
      'Stimulates road paving, airport upgrades, and local farm markets supplying fresh hotel food.',
    ],
    disadvantages: [
      'Over-crowded mass tourism damages fragile coral reefs, trails, and traditional cultural sacredness.',
      'Heavy dependence on seasonal foreign tourists leaves hotels empty during off-peaks or security scares.',
      'Luxury resort leaks profit abroad if all food, alcohol, and hotel chains are foreign-owned.',
    ],
    table: {
      title: 'Selected Nigerian Tourism Assets & Commercial Categories',
      headers: ['Destination / Event', 'Location', 'Tourism Category'],
      rows: [
        ['Yankari National Park (Wikki Springs)', 'Bauchi State', 'Eco-tourism & Wildlife Safari'],
        ['Obudu Mountain Resort', 'Cross River State', 'Highland Climate & Cable-Car Resort'],
        ['Ikogosi Warm & Cold Springs', 'Ekiti State', 'Geological / Nature Heritage'],
        ['Osun-Osogbo Sacred Grove', 'Osun State', 'UNESCO Cultural / Religious Heritage'],
        ['Argungu International Fishing Festival', 'Kebbi State', 'Cultural & Sporting Festival'],
      ],
    },
    diagram: {
      title: 'Commercial Multiplier of One Tourist Trip',
      ascii: `[Inbound Tourist Arrives] ──► Pays Hotel Room & Tour Package
         │
         ├──► Hotel Chef Buys Local Yams, Tomatoes & Fish (Farmers Earn)
         ├──► Receptionist & Cleaner Spend Monthly Wages (Retailers Earn)
         └──► Tourist Buys Tie-Dye Adire & Wood Carvings (Artisans Earn)`,
      description: 'Ripple diagram showing how visitor hotel spending spreads quickly through local agriculture, crafts, and retail.',
    },
    workedExamples: [
      {
        problem: 'Explain why attracting 100,000 foreign visitors to Cross River’s annual carnival improves Nigeria’s Balance of Payments similarly to exporting extra cocoa.',
        steps: [
          'Foreign tourists exchange Dollars/Euros into Naira to buy local hotels, flights, craft souvenirs, and meals.',
          'Although no cargo crate left Apapa port, foreign currency flowed INWARD into Nigerian reserves.',
          'Economically, inbound tourism registers identically as an Invisible Export.',
        ],
        answer: 'Inbound tourism brings foreign exchange directly into the domestic economy as an Invisible Export.',
      },
      {
        problem: 'Propose three practical steps a state government can take to convert a scenic waterfall into a profitable commercial tourist site.',
        steps: [
          '1. Upgrade safe paved access roads, clean walkways, warning guardrails, and visitor restrooms.',
          '2. Partner private hospitality investors to run safe eco-lodges, craft stalls, and trained local tour guides.',
          '3. Ensure visible security patrols plus digital marketing videos showcasing nearby festival dates.',
        ],
        answer: 'Invest in access roads/safety infrastructure, private-sector eco-lodging with trained local guides, and reliable security plus promotion.',
      },
    ],
    keyPoints: [
      'Tourism acts both as an Aid to Trade (networking & trade fairs) and a high-growth service industry.',
      'Inbound foreign visitors create Invisible Exports strengthening national Balance of Payments.',
      'Tourism spans Eco-tourism, Cultural/Heritage festivals, MICE business conferences, and Leisure resorts.',
      'Multiplier effects create widespread jobs across transport, farming, crafts, and catering.',
      'Security, paved roads, steady electricity, and hospitable sanitation are essential prerequisites.',
    ],
    topicSummary:
      'Tourism and hospitality convert natural wonders, cultural festivals, and business conventions into powerful invisible exports, grassroots artisan incomes, and diverse commercial linkages.',
    practiceQuestions: [
      { question: 'Why is inbound international tourism classified as an Invisible Export in Commerce?', answer: 'Because foreign tourists spend foreign currency inside the host country for intangible hotel, tour, and dining services rather than shipping crates abroad.', explanation: 'Generates foreign-exchange inflows identically to physical exports.' },
      { question: 'State two ways Business/MICE tourism directly helps general commerce.', answer: 'Attracts trade-fair investors who forge distributorship contracts and boosts occupancy for local airlines, hotels, and catering suppliers.', explanation: 'Networking drives direct commercial trade.' },
      { question: 'Name three prominent tourist attractions in Nigeria and identify their states.', answer: 'Yankari National Park (Bauchi), Obudu Mountain Resort (Cross River), and Ikogosi Warm Springs (Ekiti).', explanation: 'Core Nigerian regional heritage examples.' },
      { question: 'Explain the "Multiplier Effect" in hospitality spending.', answer: 'Money paid initially by a tourist to a hotel cascades onward as wages to staff, orders to farmers, and fares to local drivers—multiplying total economic impact.', explanation: 'Initial tourist naira circulates repeatedly.' },
      { question: 'Identify two persistent problems restricting Nigeria’s tourism expansion.', answer: 'Highway security concerns and inadequate road/power infrastructure around remote heritage sites.', explanation: 'Visitors demand safe, reliable travel access.' },
      { question: 'What distinguishes Eco-tourism from mass amusement resort tourism?', answer: 'Eco-tourism focuses on low-impact appreciation of conserved nature and wildlife while funding local environmental protection.', explanation: 'Sustainability defines authentic eco-tourism.' },
    ],
  },
  {
    id: 'sss-commerce-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-commerce',
    term: 'Third Term',
    order: 24,
    title: 'E-Commerce & Digital Marketplaces',
    summary:
      'B2B, B2C, C2C, and G2C models; digital payment gateways; last-mile fulfillment; cybersecurity threats; and transforming SME retail online.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Twenty-first-century commerce moved rapidly beyond brick-and-mortar market stalls onto smartphones, social-media storefronts, online marketplaces, and cloud logistics hubs. A fashion designer in Aba now sells leather shoes effortlessly to buyers in Abuja or Accra through Instagram catalogues, instant payment links, and bike dispatch riders—redefining traditional wholesaling and opening vast opportunities alongside acute cybersecurity duties.',
    definitions: [
      { term: 'E-Commerce (Electronic Commerce)', meaning: 'Buying, selling, ordering, invoicing, and paying electronically for goods and services over the internet and digital mobile networks.' },
      { term: 'B2C (Business-to-Consumer)', meaning: 'Online commercial transactions where registered companies or retail portals sell products directly to everyday personal shoppers (e.g., Jumia, Konga, brand webstores).' },
      { term: 'B2B (Business-to-Business)', meaning: 'Digital procurement portals connecting factories, wholesalers, and corporate buyers ordering raw materials or bulk stock online.' },
      { term: 'Escrow Payment Protection', meaning: 'Digital safeguard holding a buyer’s transferred money inside a neutral trust vault until courier confirmation proves the genuine item arrived intact.' },
      { term: 'Phishing / Chargeback Fraud', meaning: 'Cyber-scams deceiving users via fake login links to steal bank passwords/OTPs or reversing fraudulent card transactions after collecting goods.' },
    ],
    formulas: [
      { label: 'Four Major E-Commerce Models', expression: 'B2B (Firm↔Firm) | B2C (Firm→Shopper) | C2C (User↔User Classifieds) | G2C/B2G (Tax/E-Procurement)', notes: 'Always identify BOTH sides of the transaction to classify models cleanly!' },
      { label: 'Online Conversion & Fulfillment Rule', expression: 'Storefront Discovery + Secure Checkout (SSL/OTP) + Reliable Last-Mile Dispatch = Profitable E-Commerce', notes: 'Wait: broken delivery logistics destroys the cleanest website within weeks.' },
    ],
    sections: [
      {
        heading: 'Core E-Commerce Business Models and Infrastructure',
        paragraphs: [
          'E-commerce spans four core lanes: B2B handles massive corporate invoicing and inventory re-orders online; B2C delivers retail clothes, electronics, groceries, and digital e-books straight to household doors; C2C marketplaces (like Jiji or peer platforms) enable private individuals to resell used phones, cars, and furniture directly; while G2C/B2G powers electronic tax filings, CAC registrations, and government e-tenders.',
          'Behind every clean "Buy Now" button sits essential infrastructure: SSL/TLS encrypted web carts, payment gateways (Paystack, Flutterwave, Interswitch, NIP/USSD) supporting cards and transfers, digital inventory databases, and fast last-mile dispatch riders bridging traffic.',
        ],
      },
      {
        heading: 'Opportunities, Trust Barriers, and Digital Hygiene',
        paragraphs: [
          'Digital storefronts erase pricey high-street shop rents, keep stores open 24/7 globally, cut middlemen tiers, and provide rich analytics on buyer clicks. Yet growth confronts real threats: buyer fear of receiving empty boxes or wrong sizes ("what I ordered vs what I got"), high urban courier fees, erratic broadband outside cities, and sophisticated cyber-fraud.',
          'Leading African marketplaces counter distrust through Verified Merchant badges, Payment-on-Delivery (POD) POS checks, transparent 7-day return policies, and Escrow accounts holding funds until delivery codes verify receipt.',
        ],
      },
    ],
    typesList: [
      { name: 'Online Retail Marketplace (B2C)', description: 'Multi-vendor digital mall listing thousands of sellers alongside shared checkout and delivery logistics.', example: 'Jumia, Konga.' },
      { name: 'Social Commerce', description: 'Direct selling conducted inside Instagram, WhatsApp Business catalogues, and TikTok shops via chat links.', example: 'Tailor taking custom orders via WhatsApp Catalogue + Paystack.' },
      { name: 'Peer-to-Peer Classifieds (C2C)', description: 'Digital noticeboard matching private owners selling pre-owned laptops, cars, or apartments with individual buyers.', example: 'Jiji marketplace listings.' },
    ],
    characteristics: [
      'Operates continuously 24 hours daily, 365 days yearly across geographical borders.',
      'Replaces paper price catalogues with dynamic stock counts, customer star ratings, and instant search.',
      'Relies heavily on reverse logistics—handling unhappy size swaps and defective item returns smoothly.',
      'Payment gateways bridge multiple banks securely using two-factor authentication (2FA / OTP).',
    ],
    advantages: [
      'Dramatically lowers startup rental costs—turning bedrooms or small workshops into nationwide storefronts.',
      'Lets consumers compare competing models, verified reviews, and prices within seconds.',
      'Automates digital receipts, sales tax tracking, and customer loyalty history effortlessly.',
    ],
    disadvantages: [
      'Shoppers cannot physically touch fabrics, smell perfumes, or verify fresh produce before dispatch.',
      'Online phishing scams, fake vendor accounts, and card fraud deter cautious elderly buyers.',
      'Poor street addressing systems and urban congestion make last-mile delivery expensive and slow.',
    ],
    table: {
      title: 'Classification of Digital Commerce Models',
      headers: ['Model', 'Seller → Buyer', 'Transaction Scale & Characteristic', 'Example'],
      rows: [
        ['B2B', 'Business → Business', 'Large bulk recurring wholesale orders & contracts', 'Pharmacy portal ordering drugs direct from distributor'],
        ['B2C', 'Business → Consumer', 'Individual retail carts & courier dispatch', 'Buying sneakers online from a brand app'],
        ['C2C', 'Consumer → Consumer', 'Peer resale of used/personal items', 'Selling a pre-owned laptop via Jiji'],
        ['B2G / G2C', 'Gov ↔ Citizens/Firms', 'Electronic permits, taxes, CAC registration', 'Online passport fee & CAC portal filings'],
      ],
    },
    diagram: {
      title: 'End-to-End Secure E-Commerce Order Flow',
      ascii: `[Buyer Browses Storefront] ──► [Encrypted Gateway Checkout (Escrow/2FA)]
                                           │
[Escrow Releases Funds!] ◄── [Signed PIN Delivery Proof] ◄── [Warehouse Pick + Courier Dispatch]`,
      description: 'End-to-end digital transaction flow integrating encrypted payment protection with courier delivery verification.',
    },
    workedExamples: [
      {
        problem: 'A startup selling organic shea butter online struggles with two problems: (1) cautious buyers fear fake scam pages; (2) Payment-on-Delivery riders frequently return with rejected unpaid orders. Design two commercial solutions.',
        steps: [
          'Trust fix (1): Register corporate CAC name, publish transparent return policy + customer video reviews, and route payments through reputable Escrow/certified gateways rather than random personal accounts.',
          'POD rejection fix (2): Offer a small 5% prepaid discount OR collect small non-refundable delivery commitment deposit upfront while guaranteeing 7-day defect refund.',
        ],
        answer: 'Use registered business Escrow checkouts + verifiable social proof to cure distrust, and incentivize prepayment via small delivery deposits/discounts.',
      },
      {
        problem: 'Classify each digital transaction: (a) Dangote Distributor ordering 500 tonnes via corporate B2B portal; (b) University student selling her used calculator to a freshman on a campus marketplace; (c) Shopper buying headphones on Konga.',
        steps: [
          '(a) Business ordering bulk from Manufacturer -> B2B.',
          '(b) Individual student selling personal item to another student -> C2C.',
          '(c) Retail firm selling new electronics to end consumer -> B2C.',
        ],
        answer: '(a) B2B; (b) C2C; (c) B2C.',
      },
    ],
    keyPoints: [
      'E-commerce replaces physical shop-floor friction with digital catalogues, gateways, and courier delivery.',
      'Core lanes: B2B (bulk firm-to-firm), B2C (firm-to-shopper), C2C (peer-to-peer), and G2C/B2G (e-government).',
      'Escrow accounts, 2FA/OTP security, and verified vendor checks build vital online buyer trust.',
      'Last-mile logistics and reverse returns remain make-or-break operational pillars.',
      'Social commerce empowers small African artisans to reach national buyers via mobile apps.',
    ],
    topicSummary:
      'E-commerce transforms distribution through B2B, B2C, C2C, and social marketplaces powered by encrypted payment gateways, escrow trust, and fast courier fulfillment.',
    practiceQuestions: [
      { question: 'Differentiate between B2B and B2C e-commerce with one clear example each.', answer: 'B2B connects two firms digitally (e.g., supermarket chain ordering 1,000 wholesale cartons online); B2C sells directly to end consumers (e.g., student buying a phone on Jumia).', explanation: 'Wholesale enterprise scale vs individual household retail.' },
      { question: 'How does an Escrow payment service protect wary online shoppers?', answer: 'It holds the buyer’s cash safely in a neutral third-party trust account and releases funds to the seller only after confirmed satisfactory delivery.', explanation: 'Eliminates unilateral non-delivery scams.' },
      { question: 'State two real operational advantages an online store enjoys over a physical market shop.', answer: 'Operates 24/7 across wider geographic reach and eliminates expensive commercial showroom rents.', explanation: 'Lowers fixed occupancy overheads dramatically.' },
      { question: 'Mention two persistent obstacles slowing e-commerce growth in developing regions.', answer: 'Fear of cyber-scams/counterfeit quality ("what I ordered vs what I got") and poor street addressing / high courier costs.', explanation: 'Trust and last-mile logistics barriers.' },
      { question: 'Which e-commerce model covers a private citizen selling an old bicycle to another individual on an app?', answer: 'C2C (Consumer-to-Consumer).', explanation: 'Peer-to-peer resale platform.' },
      { question: 'What is "Reverse Logistics" in online fashion retail?', answer: 'The courier, warehouse inspection, and refund pipeline that picks up wrongly sized or defective items back from unsatisfied buyers.', explanation: 'Essential for high-return categories like shoes and clothing.' },
    ],
  },
];
