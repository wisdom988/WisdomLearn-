import type {ExtraSubjectTopic} from '../../types';

export const BUSINESS_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-business-t2-s9',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'Second Term',
    order: 9,
    title: 'Bookkeeping & Double Entry',
    summary: 'Understanding how bookkeeping records daily financial transactions systematically using the golden double-entry rule of debit and credit.',
    readMinutes: 10,
    introduction:
      'Without neat records, a shopkeeper cannot tell whether the business is gaining profit or quietly losing money to debt and theft. **Bookkeeping** uses the **double-entry system** so every single Naira entering or leaving the business is recorded twice and stays perfectly balanced.',
    definitions: [
      { term: 'Bookkeeping', meaning: 'The systematic daily recording of financial transactions in monetary terms inside books of account.' },
      { term: 'Double Entry System', meaning: 'The accounting principle stating that every financial transaction has two equal and opposite aspects: a **debit (receiving)** and a **credit (giving)**.' },
      { term: 'Debit (Dr)', meaning: 'The left-hand side of a ledger account, recording value received (assets acquired, expenses paid, or debtors).' },
      { term: 'Credit (Cr)', meaning: 'The right-hand side of a ledger account, recording value given out (income earned, liabilities, capital, or cash paid).' },
      { term: 'Ledger', meaning: 'The main book of final entry containing individual **T-accounts** for each asset, liability, income, and expense.' },
      { term: 'Transaction', meaning: 'Any exchange of goods, services, or money between two parties that can be measured in currency.' },
    ],
    formulas: [
      { label: 'Accounting Equation', expression: 'Assets  =  Capital (Equity)  +  Liabilities', notes: 'Every double-entry posting preserves this equality.' },
      { label: 'Golden Rule of Bookkeeping', expression: 'Total Debits (Dr)  =  Total Credits (Cr)', notes: 'Debit the receiver / asset increase; credit the giver / liability or income increase.' },
    ],
    notes: [
      'Bookkeeping records **financial** events only; hiring a polite receptionist without paying cash is not recorded until salary becomes due.',
    ],
    sections: [
      {
        heading: 'Classification of Ledger Accounts',
        paragraphs: [
          'Accounts fall into **Personal Accounts** (people and firms like Ade Ltd, Access Bank) and **Impersonal Accounts**, split into **Real Accounts** (tangible assets like furniture, vehicles, cash) and **Nominal Accounts** (expenses like rent and wages, plus income like sales and commission).',
        ],
      },
      {
        heading: 'Why Small Nigerian Businesses Need Bookkeeping',
        paragraphs: [
          'Accurate books calculate true profit or loss, track who owes the shop (debtors) and whom the shop owes (creditors), support bank loan applications, prevent fraud, and make tax filing straightforward.',
        ],
      },
    ],
    typesList: [
      { name: 'Single-Entry System', description: 'Incomplete record keeping (often cash-only notes) prone to errors; unsuitable for growing businesses.' },
      { name: 'Double-Entry System', description: 'Complete dual recording of every debit and credit allowing easy error detection via a Trial Balance.' },
      { name: 'Manual Bookkeeping', description: 'Using paper journals, cash books, and ruled ledger books in small shops.' },
      { name: 'Computerised Bookkeeping', description: 'Using spreadsheets or accounting software to post entries automatically and generate instant reports.' },
    ],
    characteristics: [
      'Every transaction affects at least two separate accounts.',
      'Values are recorded strictly in Naira and Kobo (monetary units).',
      'Entries follow chronological order supported by source documents.',
      'Left side is always Debit (Dr); right side is always Credit (Cr).',
    ],
    advantages: [
      'Provides a complete, accurate record of income, expenses, assets, and debts.',
      'Makes profit calculation and Trial Balance checking reliable.',
      'Reduces employee theft and cash discrepancies.',
    ],
    disadvantages: [
      'Requires trained staff and steady daily discipline to maintain.',
      'Paper-based ledgers can be damaged by fire, water, or insects if not backed up.',
    ],
    table: {
      title: 'Debit and Credit Rules by Account Type',
      headers: ['Account Type', 'Examples', 'To Increase', 'To Decrease'],
      rows: [
        ['Asset', 'Cash, Bank, Furniture, Stock', 'Debit (Dr)', 'Credit (Cr)'],
        ['Expense', 'Rent, Wages, Electricity', 'Debit (Dr)', 'Credit (Cr)'],
        ['Liability', 'Bank Loan, Creditors', 'Credit (Cr)', 'Debit (Dr)'],
        ['Capital', 'Owner Investment', 'Credit (Cr)', 'Debit (Dr)'],
        ['Income / Revenue', 'Sales, Commission Received', 'Credit (Cr)', 'Debit (Dr)'],
      ],
    },
    diagram: {
      title: 'Standard T-Account Format',
      ascii: 'Dr              CASH ACCOUNT              Cr\n--------------------------------------------\nDate | Details    | ₦   || Date | Details | ₦\n-----+------------+-----++------+---------+---\nMay1 | Capital    |50000|| May3 | Rent    |8000\n     | (Received) |     ||      | (Paid)  |',
      description: 'Cash increases are entered on the left (Dr) side, while cash payments are entered on the right (Cr) side.',
    },
    workedExamples: [
      {
        problem: 'Amaka starts a shop with ₦100,000 cash, then buys goods for resale costing ₦35,000 in cash. Identify the Dr and Cr entries.',
        steps: [
          'Transaction 1 (Capital invested): Cash account receives ₦100,000 → **Dr Cash ₦100,000**. Owner Capital gives value → **Cr Capital ₦100,000**.',
          'Transaction 2 (Cash purchases): Purchases (expense) increases → **Dr Purchases ₦35,000**. Cash pays out ₦35,000 → **Cr Cash ₦35,000**.',
          'Check totals: Total Debits = ₦100,000 + ₦35,000 = ₦135,000; Total Credits = ₦100,000 + ₦35,000 = ₦135,000.',
        ],
        answer: 'Dr Cash / Cr Capital (₦100,000); Dr Purchases / Cr Cash (₦35,000). Cash balance remaining = ₦65,000.',
      },
    ],
    keyPoints: [
      'Every transaction has a debit entry and an equal credit entry.',
      'Assets and expenses increase with debits; liabilities, capital, and income increase with credits.',
      'Double entry keeps the accounting equation balanced at all times.',
    ],
    topicSummary: 'Double-entry bookkeeping records both the receiving and giving aspects of every business transaction so accounts stay balanced and accurate.',
    practiceQuestions: [
      { question: 'Which side of a ledger account is called the Debit side?', options: ['Right side', 'Left side', 'Top row', 'Bottom line'], answer: 'Left side', explanation: 'By universal accounting convention, the left-hand side is Debit (Dr) and the right-hand side is Credit (Cr).' },
      { question: 'What is the fundamental accounting equation?', options: ['Assets = Liabilities − Capital', 'Assets = Capital + Liabilities', 'Profit = Assets + Debts', 'Sales = Expenses + Cash'], answer: 'Assets = Capital + Liabilities', explanation: 'Everything the business owns (Assets) is financed by the owner (Capital) and outsiders (Liabilities).' },
      { question: 'When a trader pays shop rent by cash, which account is debited?', options: ['Cash Account', 'Capital Account', 'Rent Account', 'Sales Account'], answer: 'Rent Account', explanation: 'Rent is an expense, so it is debited while Cash (asset decreasing) is credited.' },
      { question: 'Which of the following is a real account?', options: ['Rent paid', 'Commission earned', 'Office furniture', 'Ade & Sons'], answer: 'Office furniture', explanation: 'Office furniture is a tangible physical asset and therefore a real account.' },
      { question: 'The main book containing all individual T-accounts is called the:', options: ['Invoice book', 'Receipt pad', 'Ledger', 'Memo file'], answer: 'Ledger', explanation: 'The ledger holds all classified accounts for final entry.' },
      { question: 'Double entry means:', options: ['Writing receipts twice for customers', 'Recording every transaction as both a debit and an equal credit', 'Charging every buyer double price', 'Keeping two secret bank accounts'], answer: 'Recording every transaction as both a debit and an equal credit', explanation: 'Double entry captures both sides of each transaction equally.' },
    ],
  },
  {
    id: 'ng-business-t2-s10',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'Second Term',
    order: 10,
    title: 'Home Trade: Wholesale & Retail',
    summary: 'Exploring how goods travel from Nigerian factories and farms through wholesalers and retailers to final households within the country.',
    readMinutes: 9,
    introduction:
      'Have you wondered how a bag of rice harvested in Kebbi or cement bagged in Ogun reaches your neighbourhood corner kiosk? That smooth domestic journey is **Home Trade**—buying and selling within one country through **wholesalers** and **retailers**.',
    definitions: [
      { term: 'Home Trade (Domestic Trade)', meaning: 'Buying and selling of goods and services within the geographical boundaries of a single country using local currency.' },
      { term: 'Wholesaler', meaning: 'A middleman who buys goods in large bulk directly from producers and resells them in smaller quantities to retailers.' },
      { term: 'Retailer', meaning: 'A trader who buys goods in small quantities from wholesalers and sells directly in single units to final consumers.' },
      { term: 'Chain of Distribution', meaning: 'The pathway goods follow from **Producer → Wholesaler → Retailer → Consumer**.' },
      { term: 'Breaking Bulk', meaning: 'Splitting large factory shipments (crates, cartons, tonnes) into smaller packs retailers and households can afford.' },
      { term: 'Middleman', meaning: 'Any intermediary (wholesaler, retailer, or agent) linking producers and final buyers.' },
    ],
    formulas: [
      { label: 'Classic Home Trade Chain', expression: 'Producer  →  Wholesaler  →  Retailer  →  Final Consumer', notes: 'Large supermarkets sometimes buy directly from producers to cut out the wholesaler.' },
    ],
    notes: [
      'Home trade requires **no customs duties or foreign exchange** because buyers and sellers use the Naira under the same national laws.',
    ],
    sections: [
      {
        heading: 'Functions of the Wholesaler',
        paragraphs: [
          'Wholesalers finance producers by paying promptly for bulk orders, **store goods** in large warehouses to keep prices steady, **transport** products across states, **grade and repackage** items, and bear risks such as fire or unsold stock.',
        ],
      },
      {
        heading: 'Functions of the Retailer',
        paragraphs: [
          'Retailers locate shops close to households, sell in tiny affordable units (even a single sachet or cup), advise buyers on product use, display varieties side by side, and sometimes allow trusted neighbours to buy on short-term credit.',
        ],
      },
    ],
    typesList: [
      { name: 'Small-Scale Retailers', description: 'Hawkers, kiosks, roadside stalls, and local provision shops requiring modest capital.' },
      { name: 'Large-Scale Retailers', description: 'Supermarkets, department stores, chain stores, and hypermarkets offering self-service and wide choices.' },
      { name: 'Merchant Wholesaler', description: 'Buys and takes full ownership of goods before reselling to retailers.' },
      { name: 'Agent / Broker', description: 'Connects buyers and sellers for a commission without owning the goods.' },
    ],
    characteristics: [
      'Conducted using one national currency (Naira in Nigeria).',
      'Subject to uniform local laws, weights, and measures.',
      'Shorter distances and faster delivery than international trade.',
      'Lower transport and documentation costs compared to foreign trade.',
    ],
    advantages: [
      'Ensures goods remain available year-round across towns and villages.',
      'Creates millions of jobs in logistics, warehousing, and shopkeeping.',
      'Saves households the trouble of travelling to factories for single items.',
    ],
    disadvantages: [
      'Too many middlemen can push up the final retail price.',
      'Hoarding by dishonest wholesalers creates artificial scarcity.',
    ],
    table: {
      title: 'Wholesaler vs Retailer',
      headers: ['Feature', 'Wholesaler', 'Retailer'],
      rows: [
        ['Buys From', 'Manufacturers / Farmers', 'Wholesalers (sometimes producers)'],
        ['Sells To', 'Retailers / Institutions', 'Final Consumers'],
        ['Quantity', 'Large bulk cartons/tonnes', 'Small packs or single units'],
        ['Capital Needed', 'Very high (warehouses & trucks)', 'Low to moderate'],
        ['Shop Location', 'Industrial/market hubs', 'Residential neighbourhoods'],
      ],
    },
    diagram: {
      title: 'Distribution Flow in Home Trade',
      ascii: '[Factory / Farm] --(Bulk)--> [Wholesaler Warehouse]\n                                    |\n                               (Cartons)\n                                    v\n[Final Consumer] <--(Units)-- [Retail Shop / Kiosk]',
      description: 'Each stage breaks bulk further so consumers can buy convenient single quantities near home.',
    },
    workedExamples: [
      {
        problem: 'A distributor buys 200 cartons of soap from a Lagos factory at ₦4,000 per carton, sells to retailers at ₦4,500 per carton, and each carton has 20 bars sold at ₦280 per bar. Calculate the wholesaler profit per carton and retailer profit per carton.',
        steps: [
          'Wholesaler profit per carton = Selling price − Cost = ₦4,500 − ₦4,000 = **₦500**.',
          'Retailer revenue per carton = 20 bars × ₦280 = **₦5,600**.',
          'Retailer profit per carton = ₦5,600 − ₦4,500 = **₦1,100**.',
        ],
        answer: 'Wholesaler earns ₦500/carton (₦100,000 total); Retailer earns ₦1,100/carton.',
      },
    ],
    keyPoints: [
      'Home trade occurs strictly within one country using its local currency.',
      'Wholesalers buy in bulk and break bulk for retailers.',
      'Retailers bring convenient single units close to final consumers.',
    ],
    topicSummary: 'Home trade links local producers to households through wholesale bulk distribution and accessible retail outlets.',
    practiceQuestions: [
      { question: 'Trade carried on within the borders of Nigeria is called:', options: ['Foreign trade', 'Entrepôt trade', 'Home trade', 'Export trade'], answer: 'Home trade', explanation: 'Domestic buying and selling inside one nation is home trade.' },
      { question: 'Which trader directly serves final household consumers?', options: ['Wholesaler', 'Retailer', 'Exporter', 'Customs officer'], answer: 'Retailer', explanation: 'Retailers sell in single units directly to consumers.' },
      { question: 'Splitting large factory crates into smaller packs is called:', options: ['Dumping', 'Breaking bulk', 'Smuggling', 'Auditing'], answer: 'Breaking bulk', explanation: 'Wholesalers and retailers break bulk so items are affordable.' },
      { question: 'Which is NOT a function of a wholesaler?', options: ['Warehousing goods', 'Financing producers', 'Selling single cups directly to families', 'Transporting bulk orders'], answer: 'Selling single cups directly to families', explanation: 'Selling single units to households is the retailer’s role.' },
      { question: 'A supermarket offering self-service across many product aisles is a:', options: ['Hawker', 'Large-scale retailer', 'Broker', 'Farmer'], answer: 'Large-scale retailer', explanation: 'Supermarkets operate on a large retail scale with self-service.' },
      { question: 'Having too many middlemen in distribution mainly causes:', options: ['Lower prices', 'Higher prices for consumers', 'Faster factory output', 'Zero taxes'], answer: 'Higher prices for consumers', explanation: 'Each extra middleman adds a profit margin and handling cost.' },
    ],
  },
  {
    id: 'ng-business-t2-s11',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'Second Term',
    order: 11,
    title: 'Foreign Trade: Import & Export',
    summary: 'Examining how nations exchange goods across borders through imports, exports, entrepôt trade, customs duties, and balance of trade.',
    readMinutes: 10,
    introduction:
      'No single country produces every phone, medicine, machine, and crop its citizens enjoy. Nigeria exports crude oil, cocoa, cashew nuts, and sesame seeds while importing machinery, vehicles, and specialized equipment through **Foreign (International) Trade**.',
    definitions: [
      { term: 'Foreign Trade', meaning: 'Exchange of goods and services between two or more independent countries across international borders.' },
      { term: 'Import Trade', meaning: 'Buying goods and services from another country into one’s own country (money flows out).' },
      { term: 'Export Trade', meaning: 'Selling locally produced goods and services to buyers in other countries (foreign exchange flows in).' },
      { term: 'Entrepôt Trade', meaning: 'Importing goods from one country temporarily only to **re-export** them to a third country without consuming them locally.' },
      { term: 'Customs Duty (Tariff)', meaning: 'Tax charged by government through Customs on imported or exported goods.' },
      { term: 'Balance of Trade', meaning: 'Difference between the total value of a country’s visible **exports** and visible **imports** over a year.' },
    ],
    formulas: [
      { label: 'Balance of Trade (BOT)', expression: 'BOT  =  Total Value of Exports  −  Total Value of Imports', notes: 'Positive BOT = Trade Surplus (favourable); Negative BOT = Trade Deficit (unfavourable).' },
    ],
    notes: [
      'Visible trade involves **physical goods** (cocoa, cars); invisible trade involves **services** (shipping, banking, tourism, software consulting).',
    ],
    sections: [
      {
        heading: 'Why Countries Engage in Foreign Trade',
        paragraphs: [
          'Different climates, natural resources, skills, and technology mean each country produces certain goods more cheaply. Trade gives citizens wider variety, lets factories reach bigger global markets, brings in foreign exchange, and encourages friendly international ties.',
        ],
      },
      {
        heading: 'Barriers to Foreign Trade',
        paragraphs: [
          'International trade faces extra hurdles: **language differences**, **multiple currencies** (Naira vs US Dollar/Euro), **tariffs and import quotas**, long shipping times, strict health/quality certificates, and political restrictions.',
        ],
      },
    ],
    typesList: [
      { name: 'Visible Imports / Exports', description: 'Physical goods you can inspect at seaports and airports (crude oil, rice, tractors).' },
      { name: 'Invisible Imports / Exports', description: 'Cross-border services like aviation, insurance, tuition abroad, and Nollywood streaming fees.' },
      { name: 'Bilateral Trade', description: 'Direct trade agreement between two countries (e.g., Nigeria and Ghana).' },
      { name: 'Multilateral Trade', description: 'Open trade network involving many nations across regions.' },
    ],
    characteristics: [
      'Involves different national currencies and exchange rates.',
      'Requires shipping documents like Bill of Lading and Certificate of Origin.',
      'Controlled by customs authorities and government trade policies.',
      'Often relies on sea freight and air cargo for long-distance transport.',
    ],
    advantages: [
      'Earns foreign exchange needed for infrastructure and technology.',
      'Provides goods and medicines that cannot be produced locally.',
      'Encourages specialization, efficiency, and lower production costs.',
    ],
    disadvantages: [
      'Over-dependence on imports weakens local industries and jobs.',
      'Exporting only raw materials leaves a country exposed to global price drops.',
      'Risk of low-quality or banned goods being dumped into local markets.',
    ],
    table: {
      title: 'Home Trade vs Foreign Trade',
      headers: ['Feature', 'Home Trade', 'Foreign Trade'],
      rows: [
        ['Borders', 'Inside one country', 'Across international borders'],
        ['Currency', 'Single local currency (₦)', 'Foreign exchange ($, €, £)'],
        ['Language / Laws', 'Common legal system', 'Multiple languages & trade treaties'],
        ['Customs Duties', 'None', 'Tariffs, quotas & inspections'],
        ['Key Documents', 'Invoice, Receipt, Waybill', 'Bill of Lading, Consular Invoice'],
      ],
    },
    diagram: {
      title: 'Three Branches of Foreign Trade',
      ascii: '            [FOREIGN TRADE]\n           /       |       \\\n     [IMPORT]  [EXPORT]  [ENTREPOT]\n   Buy from     Sell to   Import then\n    abroad      abroad     re-export',
      description: 'Foreign trade covers bringing goods in, shipping local goods out, and re-exporting through hub ports.',
    },
    workedExamples: [
      {
        problem: 'In one year, a country exports ₦8.4 trillion of goods and imports ₦6.9 trillion of goods. Calculate the Balance of Trade and state whether it is favourable or unfavourable.',
        steps: [
          'Apply formula: BOT = Exports − Imports.',
          'Substitute values: ₦8.4 trillion − ₦6.9 trillion = **+₦1.5 trillion**.',
          'Because exports exceed imports, the result is positive.',
        ],
        answer: 'Balance of Trade = +₦1.5 trillion (Trade Surplus / Favourable balance).',
      },
    ],
    keyPoints: [
      'Imports bring goods in; exports sell local goods abroad to earn foreign exchange.',
      'Entrepôt trade re-exports imported goods to a third country.',
      'Exporting more than importing produces a favourable trade surplus.',
    ],
    topicSummary: 'Foreign trade enables nations to exchange surplus goods and services globally while balancing tariffs, currencies, and local industry growth.',
    practiceQuestions: [
      { question: 'Selling Nigerian cocoa beans to buyers in Europe is:', options: ['Import trade', 'Export trade', 'Home trade', 'Retail trade'], answer: 'Export trade', explanation: 'Selling locally produced goods to foreign buyers is export trade.' },
      { question: 'Buying goods from abroad solely to re-export to another nation is:', options: ['Barter', 'Entrepôt trade', 'Wholesale', 'Petty trade'], answer: 'Entrepôt trade', explanation: 'Entrepôt trade uses a country as a re-export transit hub.' },
      { question: 'If exports are ₦500bn and imports are ₦650bn, the country has a:', options: ['Trade surplus of ₦150bn', 'Trade deficit of ₦150bn', 'Zero balance', 'Balanced surplus'], answer: 'Trade deficit of ₦150bn', explanation: 'BOT = 500 − 650 = −₦150bn, which is a trade deficit.' },
      { question: 'Which of the following is an example of invisible trade?', options: ['Crude oil', 'Tractors', 'International tourism services', 'Cashew nuts'], answer: 'International tourism services', explanation: 'Tourism is a service, not a physical product.' },
      { question: 'Taxes charged on imported goods at seaports are called:', options: ['Excise stamps', 'Customs duties (tariffs)', 'Dividends', 'Petty fees'], answer: 'Customs duties (tariffs)', explanation: 'Customs duties are government taxes on cross-border goods.' },
      { question: 'Which problem is unique to foreign trade?', options: ['Finding customers', 'Exchange rate differences', 'Keeping ledgers', 'Pricing goods'], answer: 'Exchange rate differences', explanation: 'Multiple national currencies introduce exchange rate risk in foreign trade.' },
    ],
  },
  {
    id: 'ng-business-t2-s12',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'Second Term',
    order: 12,
    title: 'Market, Consumer Rights & Protection',
    summary: 'Understanding market structures, the eight fundamental rights of consumers, and Nigerian agencies safeguarding buyers from unsafe or fake goods.',
    readMinutes: 9,
    introduction:
      'Every time you buy bottled water, medicine, or a phone charger, you act as a **consumer**. Knowing both how **markets** operate and what **consumer rights** protect you stops dishonest sellers from cheating you with expired, fake, or overpriced items.',
    definitions: [
      { term: 'Market', meaning: 'Any arrangement—physical stall or online platform—where buyers and sellers interact to exchange goods or services at agreed prices.' },
      { term: 'Consumer', meaning: 'The final user who buys goods or services for personal satisfaction, not for resale.' },
      { term: 'Consumer Rights', meaning: 'Legal and ethical entitlements protecting buyers from unsafe products, false adverts, and unfair pricing.' },
      { term: 'Consumerism', meaning: 'Organized effort by citizens, NGOs, and government to promote and enforce fair treatment of buyers.' },
      { term: 'Redress', meaning: 'Compensation, refund, repair, or replacement given to a buyer harmed by a faulty product or service.' },
      { term: 'NAFDAC & FCCPC', meaning: 'Nigerian regulators: **NAFDAC** checks food/drug safety; **FCCPC** protects fair competition and consumer rights.' },
    ],
    formulas: [
      { label: 'Core Principle of Fair Market', expression: 'Transparent Price  +  Verified Quality  +  Safe Product  =  Consumer Trust', notes: 'Always check expiry date, NAFDAC/SON mark, and sealed packaging before paying.' },
    ],
    notes: [
      'A consumer also has **responsibilities**: read labels carefully, keep receipts as proof of purchase, report fake goods, and use products safely.',
    ],
    sections: [
      {
        heading: 'The Eight Fundamental Consumer Rights',
        paragraphs: [
          'Globally recognized rights include the right to **Basic Needs**, **Safety**, **Information**, **Choice**, **Be Heard**, **Redress**, **Consumer Education**, and a **Healthy Environment**.',
        ],
      },
      {
        heading: 'Key Consumer Protection Agencies in Nigeria',
        paragraphs: [
          '**FCCPC** (Federal Competition and Consumer Protection Commission) handles unfair billing and complaints; **NAFDAC** regulates food, water, cosmetics, and drugs; **SON** (Standards Organisation of Nigeria) certifies manufactured goods with the MANCAP/NIS mark; and **CPC / Price Inspectors** curb deceptive measures.',
        ],
      },
    ],
    typesList: [
      { name: 'Commodity Market', description: 'Physical markets trading food crops, textiles, and daily household items.' },
      { name: 'Money / Capital Market', description: 'Financial markets trading short-term funds, treasury bills, shares, and bonds.' },
      { name: 'Online / Digital Market', description: 'E-commerce apps and websites where buyers order goods electronically.' },
      { name: 'Labour Market', description: 'Arrangement where workers offer skills to employers for wages and salaries.' },
    ],
    characteristics: [
      'A market requires buyers, sellers, a product/service, and a price.',
      'Fair markets provide accurate labelling, weights, and expiry dates.',
      'Consumer protection laws penalize false advertising and counterfeit production.',
      'Official receipts prove ownership when requesting refunds or repairs.',
    ],
    advantages: [
      'Saves lives by keeping expired or toxic food and medicine off shelves.',
      'Builds honest competition where quality businesses thrive.',
      'Empowers shoppers to demand refunds instead of accepting defective items.',
    ],
    disadvantages: [
      'Weak awareness causes many buyers not to keep receipts or report fraud.',
      'Counterfeit sellers try to imitate genuine logos in informal markets.',
    ],
    table: {
      title: 'Nigerian Consumer Protection Agencies',
      headers: ['Agency', 'Main Focus', 'What to Check'],
      rows: [
        ['NAFDAC', 'Foods, drugs, bottled water, cosmetics', 'NAFDAC Reg. No. & expiry date'],
        ['SON', 'Industrial & electrical products', 'NIS / MANCAP quality mark'],
        ['FCCPC', 'Consumer complaints & fair pricing', 'Clear pricing & return policy'],
        ['Weights & Measures', 'Accurate scales, litres & metres', 'Verified calibrated scales'],
      ],
    },
    diagram: {
      title: 'Steps to Seek Consumer Redress',
      ascii: '[Defective Item] -> [Keep Receipt & Photo] -> [Report to Seller]\n                                                    |\n                          (If unresolved) ----------+\n                                 v\n                [Escalate to FCCPC / NAFDAC / SON]',
      description: 'Calm documentation and keeping receipts turn complaints into fast refunds or official investigations.',
    },
    workedExamples: [
      {
        problem: 'Tunde buys a pack of juice and discovers at home that the expiry date was already three months past. What three actions should he take?',
        steps: [
          'Do **not** open or drink the juice (protect right to safety).',
          'Keep the **receipt and intact pack** as evidence of purchase.',
          'Return to the shop to request a **refund or fresh replacement** (right to redress) and report repeated violations to **NAFDAC/FCCPC**.',
        ],
        answer: 'Do not consume, keep proof of purchase, request refund/replacement, and report unsafe stock.',
      },
    ],
    keyPoints: [
      'A market exists wherever buyers and sellers agree on price—online or offline.',
      'Consumers have rights to safety, truth, choice, hearing, and redress.',
      'NAFDAC, SON, and FCCPC enforce product safety and fair trade in Nigeria.',
    ],
    topicSummary: 'Consumer rights and regulatory agencies work together to keep Nigerian markets honest, safe, and accountable to everyday buyers.',
    practiceQuestions: [
      { question: 'Which agency regulates bottled water and medicines in Nigeria?', options: ['FRSC', 'NAFDAC', 'NECO', 'INEC'], answer: 'NAFDAC', explanation: 'NAFDAC oversees food, water, drugs, and cosmetics safety.' },
      { question: 'Receiving a refund for a faulty blender demonstrates the right to:', options: ['Choice', 'Redress', 'Healthy air', 'Credit'], answer: 'Redress', explanation: 'Redress covers refund, repair, or replacement for defective purchases.' },
      { question: 'Which mark certifies industrial goods meet Nigerian quality standards?', options: ['NIS / MANCAP (SON)', 'WAEC seal', 'Passbook', 'Cheque stub'], answer: 'NIS / MANCAP (SON)', explanation: 'The Standards Organisation of Nigeria (SON) issues NIS/MANCAP certification.' },
      { question: 'The final user who buys bread to eat is called a:', options: ['Wholesaler', 'Consumer', 'Broker', 'Importer'], answer: 'Consumer', explanation: 'Consumers use goods for personal satisfaction rather than resale.' },
      { question: 'Which document is most helpful when asking a shop for a refund?', options: ['Empty bag', 'Official receipt', 'Newspaper advert', 'Bus ticket'], answer: 'Official receipt', explanation: 'A receipt proves date, price, and seller of the transaction.' },
      { question: 'Checking expiry dates before paying shows consumer:', options: ['Carelessness', 'Responsibility', 'Monopoly', 'Taxation'], answer: 'Responsibility', explanation: 'Responsible consumers inspect labels and safety marks before purchase.' },
    ],
  },
  {
    id: 'ng-business-t2-s13',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'Second Term',
    order: 13,
    title: 'Forms of Business Ownership',
    summary: 'Comparing sole proprietorships, partnerships, limited liability companies, and cooperatives in terms of ownership, control, capital, and risk.',
    readMinutes: 10,
    introduction:
      'A tailoring kiosk run by one lady, a law firm owned by four friends, a nationwide bank with thousands of shareholders, and a farmers’ cooperative all run businesses—yet they differ completely in **ownership, profits, and legal risk**.',
    definitions: [
      { term: 'Sole Proprietorship', meaning: 'A business owned, financed, and managed by **one person** who takes all profits and bears all risks.' },
      { term: 'Partnership', meaning: 'A business owned by **2 to 20 persons** (up to 10 in banking historically; check current CAMA rules) who pool capital and share profits under a **Partnership Deed**.' },
      { term: 'Limited Liability Company', meaning: 'A registered legal entity separate from its owners (**shareholders**) whose losses are limited to the shares they bought.' },
      { term: 'Cooperative Society', meaning: 'A voluntary association of people with common goals pooling savings to serve members fairly rather than chase maximum profit.' },
      { term: 'Public Corporation', meaning: 'A business enterprise established by Act of Parliament and owned by government to supply essential public services.' },
      { term: 'Unlimited Liability', meaning: 'When business debts are so large that owners may have to sell personal property (house, car) to pay creditors.' },
    ],
    formulas: [
      { label: 'Shareholder Liability Rule', expression: 'Maximum Loss in a Limited Company  =  Amount Invested in Shares', notes: 'Personal homes and savings stay legally protected from company debts.' },
    ],
    notes: [
      'In Nigeria, businesses are formally registered with the **Corporate Affairs Commission (CAC)** under the Companies and Allied Matters Act (CAMA).',
    ],
    sections: [
      {
        heading: 'Choosing the Right Business Structure',
        paragraphs: [
          'A **sole trader** enjoys speed and privacy but struggles to raise huge capital and faces unlimited liability. A **partnership** brings extra skills and funds, though disagreements can slow decisions. **Limited companies** raise massive capital via shares and live indefinitely even if one owner passes away.',
        ],
      },
      {
        heading: 'Role of Cooperative Societies',
        paragraphs: [
          'Staff thrift cooperatives, cocoa farmers’ groups, and women’s trading societies allow members to borrow at low interest, buy inputs cheaply in bulk, and vote democratically on a **one member, one vote** basis.',
        ],
      },
    ],
    typesList: [
      { name: 'Sole Proprietorship', description: 'One owner; easy to start; total control; unlimited liability.' },
      { name: 'Partnership', description: 'Multiple partners governed by a Partnership Deed sharing profit and losses.' },
      { name: 'Private Limited Company (Ltd)', description: 'Shares sold privately to invited investors; not listed on the stock exchange.' },
      { name: 'Public Limited Company (Plc)', description: 'Shares traded openly to the general public on the Nigerian Exchange Group (NGX).' },
    ],
    characteristics: [
      'Registration with CAC gives legal recognition to companies.',
      'Partnerships rely on a written Partnership Deed to prevent disputes.',
      'Companies have perpetual succession (continue beyond founders’ lifetimes).',
      'Cooperatives apply democratic control: one member equals one vote.',
    ],
    advantages: [
      'Sole traders make instant decisions and keep 100% of profit.',
      'Partnerships share workload, specialist knowledge, and financial risk.',
      'Limited companies protect personal assets and attract large investment.',
    ],
    disadvantages: [
      'Sole traders suffer limited capital and halt easily during illness.',
      'Partnerships may dissolve if a partner quits or disputes erupt.',
      'Public companies face heavy regulation, audits, and complex setup costs.',
    ],
    table: {
      title: 'Comparison of Major Business Units',
      headers: ['Feature', 'Sole Trader', 'Partnership', 'Private Ltd', 'Public Plc'],
      rows: [
        ['Owners', '1 person', '2–20 persons', '1–50 shareholders', 'No upper limit'],
        ['Liability', 'Unlimited', 'Usually unlimited', 'Limited to shares', 'Limited to shares'],
        ['Capital', 'Small', 'Moderate', 'Large', 'Very large (NGX)'],
        ['Continuity', 'Stops on death', 'Often ends on exit', 'Perpetual', 'Perpetual'],
      ],
    },
    diagram: {
      title: 'Business Size & Legal Protection Ladder',
      ascii: '[Sole Trader] -> [Partnership] -> [Private Ltd] -> [Public Plc]\n  Small capital    Shared skills   Limited risk    Public shares\n  Easy setup       Deed needed     CAC filings     NGX trading',
      description: 'As a business grows from solo shop to Plc, capital access and legal protection rise alongside formal rules.',
    },
    workedExamples: [
      {
        problem: 'Bola and Chidi are partners sharing profits in the ratio 3:2. If their annual profit is ₦1,500,000, calculate each partner’s share.',
        steps: [
          'Total ratio parts = 3 + 2 = **5 parts**.',
          'Value of 1 part = ₦1,500,000 ÷ 5 = **₦300,000**.',
          'Bola (3 parts) = 3 × ₦300,000 = **₦900,000**; Chidi (2 parts) = 2 × ₦300,000 = **₦600,000**.',
        ],
        answer: 'Bola receives ₦900,000; Chidi receives ₦600,000.',
      },
    ],
    keyPoints: [
      'Sole traders own alone and keep all profits but carry unlimited risk.',
      'Partnerships share capital, ideas, and profits under a written deed.',
      'Limited companies separate business debts from owners’ personal assets.',
    ],
    topicSummary: 'Each business ownership form balances setup simplicity, capital strength, decision speed, and liability protection.',
    practiceQuestions: [
      { question: 'Which business unit is owned and controlled by one person?', options: ['Public Plc', 'Sole proprietorship', 'Cooperative', 'Partnership'], answer: 'Sole proprietorship', explanation: 'A sole proprietorship has a single owner.' },
      { question: 'The written agreement guiding partners is called a:', options: ['Cheque stub', 'Partnership Deed', 'Waybill', 'Invoice'], answer: 'Partnership Deed', explanation: 'A Partnership Deed states capital, duties, and profit-sharing ratios.' },
      { question: 'What does “Ltd” after a company name signify?', options: ['Low tax duty', 'Limited liability', 'Local trade department', 'Long term debt'], answer: 'Limited liability', explanation: 'Ltd means owners’ liability is limited to their share investment.' },
      { question: 'Which government body registers businesses in Nigeria?', options: ['FRSC', 'CAC', 'NEMA', 'NAFDAC'], answer: 'CAC', explanation: 'The Corporate Affairs Commission (CAC) handles business registration.' },
      { question: 'Which business form uses “one member, one vote”?', options: ['Cooperative society', 'Sole trader', 'Private company', 'Partnership'], answer: 'Cooperative society', explanation: 'Cooperatives operate democratically regardless of savings size.' },
      { question: 'A Public Limited Company (Plc) raises capital by:', options: ['Secret cash loans only', 'Offering shares to the public', 'Taxing neighbours', 'Bartering goods'], answer: 'Offering shares to the public', explanation: 'Plcs can list and sell shares openly to the general public.' },
    ],
  },
  {
    id: 'ng-business-t2-s14',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'Second Term',
    order: 14,
    title: 'Banking Services & Cheques',
    summary: 'Exploring commercial bank accounts, modern e-banking channels, cheque parts, crossings, and safe reasons a cheque can be dishonoured.',
    readMinutes: 10,
    introduction:
      'Commercial banks keep money safe, move huge payments smoothly without hauling bags of cash, and lend funds to builders, farmers, and entrepreneurs. Learning how **accounts and cheques** work protects you from costly banking mistakes.',
    definitions: [
      { term: 'Commercial Bank', meaning: 'A licensed financial institution that accepts public deposits, processes payments, and gives loans for profit.' },
      { term: 'Savings Account', meaning: 'An account designed for personal saving that earns modest interest and restricts cheque use.' },
      { term: 'Current Account', meaning: 'A business account allowing frequent withdrawals, **cheque books**, and overdraft facilities.' },
      { term: 'Fixed Deposit Account', meaning: 'Money locked for an agreed period (e.g., 90 days) in return for a **higher interest rate**.' },
      { term: 'Cheque', meaning: 'A written unconditional order directing a bank to pay a stated sum of money to a named person (**payee**).' },
      { term: 'Dishonoured Cheque', meaning: 'A cheque rejected (bounced) by a bank due to insufficient funds, stale date, wrong signature, or mismatched words and figures.' },
    ],
    formulas: [
      { label: 'Three Parties to a Cheque', expression: 'Drawer (writes cheque)  →  Drawee (the Bank)  →  Payee (receives money)', notes: 'Always match words and figures strictly—e.g. "Fifty Thousand Naira Only" = ₦50,000.00.' },
    ],
    notes: [
      'A cheque becomes **stale** 6 months after the date written on it and will not be honoured by Nigerian banks.',
    ],
    sections: [
      {
        heading: 'Open vs Crossed Cheques',
        paragraphs: [
          'An **open cheque** can be cashed directly over the bank counter. A **crossed cheque** has two parallel lines drawn across its top-left corner—it **cannot** be cashed at the counter and must be paid into a bank account, leaving a clear security trail against theft.',
        ],
      },
      {
        heading: 'Modern Digital Banking Channels',
        paragraphs: [
          'Alongside cheques, banks provide **ATM cards**, **POS terminals**, **USSD codes**, **mobile banking apps**, and **NIP instant transfers**—all requiring strict PIN secrecy and verification of recipient account names.',
        ],
      },
    ],
    typesList: [
      { name: 'General Crossing', description: 'Two parallel lines (optionally with "& Co." or "A/C Payee Only") requiring deposit into any bank account.' },
      { name: 'Special Crossing', description: 'Names a specific bank between the parallel lines so only that bank may collect the payment.' },
      { name: 'Post-Dated Cheque', description: 'Carries a future date and cannot be cashed until that date arrives.' },
      { name: 'Certified / Bank Draft', description: 'Guaranteed payment issued by a bank itself for high-value transactions like tuition or land.' },
    ],
    characteristics: [
      'Every cheque shows date, payee name, amount in words & figures, and drawer signature.',
      'Drawer’s signature must exactly match the specimen held by the bank.',
      'Overdrafts apply only to approved current accounts, not ordinary savings.',
      'The Central Bank of Nigeria (CBN) regulates and supervises all banks.',
    ],
    advantages: [
      'Safer than carrying large bundles of physical banknotes.',
      'Creates verifiable audit trails for business accounting.',
      'Enables instant nationwide transfers and access to business credit.',
    ],
    disadvantages: [
      'Dishonoured cheques attract bank charges and damage reputation.',
      'Careless disclosure of PINs or OTP codes exposes accounts to fraud.',
    ],
    table: {
      title: 'Common Bank Account Comparison',
      headers: ['Account Type', 'Cheque Book?', 'Interest Earned', 'Best Suited For'],
      rows: [
        ['Savings', 'No', 'Low–Moderate', 'Students & personal savers'],
        ['Current', 'Yes', 'None / Minimal', 'Businesses & daily traders'],
        ['Fixed Deposit', 'No', 'High', 'Idle funds locked for months'],
      ],
    },
    diagram: {
      title: 'Annotated Anatomy of a Crossed Cheque',
      ascii: '+------------------------------------------------------+\n| // (Crossed)                        Date: 12/05/2026 |\n| PAY: Grace Enterprises Ltd.                  OR BEARER|\n| SUM: Fifty Thousand Naira Only          [₦50,000.00] |\n|                                    Sig: _A._Musa_    |\n+------------------------------------------------------+',
      description: 'Parallel crossing lines route payment safely into Grace Enterprises’ bank account rather than cash over the counter.',
    },
    workedExamples: [
      {
        problem: 'Kola receives a cheque dated 10/02/2026 for “Ten Thousand Naira Only” in words, but “₦100,000” in figures. Will the bank pay it? Why?',
        steps: [
          'Compare words (“Ten Thousand”) with figures (“₦100,000”).',
          'They clearly disagree, creating ambiguity about the drawer’s true instruction.',
          'The bank must **dishonour (return)** the cheque marked **“Words and Figures Differ”**.',
        ],
        answer: 'No — the cheque will be dishonoured because the amount in words and figures do not match.',
      },
    ],
    keyPoints: [
      'Current accounts support cheque books and business overdrafts.',
      'Crossing a cheque forces payment through a bank account for security.',
      'Never share ATM PINs, card CVV numbers, or OTP codes with anyone.',
    ],
    topicSummary: 'Banking accounts, crossed cheques, and digital channels move funds securely while requiring careful signature and detail checks.',
    practiceQuestions: [
      { question: 'The person who writes and signs a cheque is the:', options: ['Payee', 'Drawer', 'Drawee', 'Auditor'], answer: 'Drawer', explanation: 'The drawer owns the account and issues the payment instruction.' },
      { question: 'Two parallel lines drawn across a cheque mean it is:', options: ['Cancelled', 'Crossed (deposit to account only)', 'Cashable by anyone', 'Post-dated'], answer: 'Crossed (deposit to account only)', explanation: 'Crossing prohibits cash payment over the counter.' },
      { question: 'Which account earns the highest interest over a locked period?', options: ['Current account', 'Fixed deposit account', 'Petty cash', 'Cash box'], answer: 'Fixed deposit account', explanation: 'Banks pay higher rates for deposits kept untouched for fixed terms.' },
      { question: 'A cheque presented more than 6 months after its date is:', options: ['Certified', 'Stale', 'Crossed', 'Bearer'], answer: 'Stale', explanation: 'Stale cheques are rejected because they have expired.' },
      { question: 'Which bank regulates commercial banks in Nigeria?', options: ['CBN', 'SON', 'FRSC', 'NEMA'], answer: 'CBN', explanation: 'The Central Bank of Nigeria (CBN) supervises banking stability.' },
      { question: 'Who receives the money written on a cheque?', options: ['Drawee', 'Payee', 'Cashier', 'Broker'], answer: 'Payee', explanation: 'The payee is the named beneficiary receiving funds.' },
    ],
  },
  {
    id: 'ng-business-t2-s15',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'Second Term',
    order: 15,
    title: 'Insurance Principles & Types',
    summary: 'Learning how insurance pools risks to protect families and businesses from sudden disasters, plus core principles like indemnity and utmost good faith.',
    readMinutes: 9,
    introduction:
      'Fire can wipe out a thriving warehouse overnight, a truck can crash on the expressway, or a breadwinner can fall ill. **Insurance** converts a crushing unexpected loss into a small, predictable annual payment (**premium**).',
    definitions: [
      { term: 'Insurance', meaning: 'A legal contract where an **insurer** agrees to compensate the **insured** for a specified loss in return for regular **premiums**.' },
      { term: 'Premium', meaning: 'The agreed periodic sum paid by the insured to keep the insurance policy active.' },
      { term: 'Indemnity', meaning: 'Principle of restoring the insured back to the exact financial position held **just before** the loss—never making a profit from tragedy.' },
      { term: 'Utmost Good Faith', meaning: 'Duty of both insurer and insured to honestly disclose every material fact truthfully (no hiding illnesses or defects).' },
      { term: 'Insurable Interest', meaning: 'Rule that you can only insure something whose loss would cause you direct personal financial harm.' },
      { term: 'Policy', meaning: 'The formal written contract listing risks covered, exclusions, limits, and premium terms.' },
    ],
    formulas: [
      { label: 'Core Risk-Pooling Idea', expression: 'Many Small Premiums  →  Common Pool  →  Compensates the Unlucky Few', notes: 'Insurance transfers unbearable individual loss onto a large shared pool.' },
    ],
    notes: [
      'Not every risk is insurable: **gambling losses, natural wear-and-tear, and intentional damage** cannot be insured.',
    ],
    sections: [
      {
        heading: 'Six Core Principles of Insurance',
        paragraphs: [
          'Sound insurance rests on **Insurable Interest**, **Utmost Good Faith**, **Indemnity**, **Subrogation** (once paid, the insurer takes rights to recover from a guilty third party), **Contribution** (two insurers share one claim rather than double-paying), and **Proximate Cause** (the main direct trigger must be covered).',
        ],
      },
      {
        heading: 'Common Policies in Nigeria',
        paragraphs: [
          'Nigerian law requires at least **Third-Party Motor Insurance** for vehicles on public roads. Businesses also rely on **Fire & Burglary**, **Marine Cargo**, **Health (HMO)**, **Group Life**, and **Fidelity Guarantee** (protection against staff fraud).',
        ],
      },
    ],
    typesList: [
      { name: 'Life Assurance', description: 'Covers human life (death or maturity after fixed years); pays an agreed sum assured.' },
      { name: 'Motor Insurance', description: 'Covers accidents involving vehicles—Third-Party (legal minimum) or Comprehensive.' },
      { name: 'Fire & Burglary', description: 'Protects shops, homes, and factories against fire damage or forced break-ins.' },
      { name: 'Marine & Transit Insurance', description: 'Protects ships, cargoes, and road goods from storm, sinking, or theft.' },
    ],
    characteristics: [
      'Regulated in Nigeria by the National Insurance Commission (**NAICOM**).',
      'Requires honest disclosure of facts when applying.',
      'Life assurance uses “assurance” because death is certain; general insurance covers events that *might* happen.',
      'Claim payouts never exceed the actual loss under indemnity policies.',
    ],
    advantages: [
      'Prevents families and firms from going bankrupt after sudden disasters.',
      'Encourages banks to lend money when assets are insured.',
      'Promotes peace of mind and safer workplace habits.',
    ],
    disadvantages: [
      'No refund of premiums for general insurance if no accident happens.',
      'Hidden exclusions or dishonest applications can cause claim rejection.',
    ],
    table: {
      title: 'Third-Party vs Comprehensive Motor Insurance',
      headers: ['Coverage Area', 'Third-Party', 'Comprehensive'],
      rows: [
        ['Injury/Damage to Others', 'Yes', 'Yes'],
        ['Own Car Repair / Theft', 'No', 'Yes'],
        ['Legal Minimum in Nigeria', 'Yes', 'Exceeds minimum'],
        ['Annual Premium Cost', 'Lower', 'Higher'],
      ],
    },
    diagram: {
      title: 'How the Insurance Pool Works',
      ascii: '[1,000 Shop Owners pay small premiums]\n                  |\n                  v\n       [INSURANCE COMPANY POOL]\n                  |\n     (1 warehouse burns down)\n                  v\n[Owner compensated to rebuild fast]',
      description: 'Shared regular premiums cushion rare catastrophic losses without bankrupting any single trader.',
    },
    workedExamples: [
      {
        problem: 'A shop worth ₦4,000,000 is insured against fire with two companies for ₦4,000,000 each. Fire destroys ₦1,000,000 of stock. How much total compensation will the owner receive?',
        steps: [
          'Apply the **principle of indemnity**: the owner cannot profit from a loss.',
          'Apply the **principle of contribution**: both insurers split the actual loss equally.',
          'Each company pays ₦500,000 → Total payout = **₦1,000,000** (not ₦2,000,000).',
        ],
        answer: '₦1,000,000 total (₦500,000 from each insurer).',
      },
    ],
    keyPoints: [
      'Premium is the payment; policy is the contract; indemnity prevents profiting from loss.',
      'Utmost good faith demands complete honesty from both parties.',
      'Third-party motor insurance is legally required for road vehicles in Nigeria.',
    ],
    topicSummary: 'Insurance protects people and enterprises from devastating surprises by pooling modest premiums under strict principles of honesty and fairness.',
    practiceQuestions: [
      { question: 'The regular payment made by the insured to an insurance company is:', options: ['Dividend', 'Premium', 'Commission', 'Tariff'], answer: 'Premium', explanation: 'A premium keeps an insurance policy active.' },
      { question: 'Which principle forbids making a profit from an insured loss?', options: ['Monopoly', 'Indemnity', 'Profit margin', 'Taxation'], answer: 'Indemnity', explanation: 'Indemnity restores only the pre-loss financial position.' },
      { question: 'Which body regulates insurance companies in Nigeria?', options: ['NAICOM', 'CBN', 'NAFDAC', 'SON'], answer: 'NAICOM', explanation: 'The National Insurance Commission (NAICOM) oversees insurers.' },
      { question: 'Hiding a known defect when applying for a policy breaks:', options: ['Utmost good faith', 'Indemnity', 'Barter', 'Contribution'], answer: 'Utmost good faith', explanation: 'Applicants must disclose all material facts honestly.' },
      { question: 'Which motor policy covers damage to your OWN stolen car?', options: ['Third-party only', 'Comprehensive', 'Marine cargo', 'Fire only'], answer: 'Comprehensive', explanation: 'Comprehensive insurance covers both third parties and the owner’s vehicle.' },
      { question: 'Insuring a neighbour’s house you have no financial stake in breaks:', options: ['Subrogation', 'Insurable interest', 'Tax law', 'Proximate cause'], answer: 'Insurable interest', explanation: 'You must suffer direct financial loss to have insurable interest.' },
    ],
  },
  {
    id: 'ng-business-t2-s16',
    levelId: 'jss',
    subjectId: 'ng-business',
    term: 'Second Term',
    order: 16,
    title: 'Source Documents (Invoice, Receipt)',
    summary: 'Identifying original business documents—invoices, receipts, credit notes, debit notes, and vouchers—that prove transactions before ledger posting.',
    readMinutes: 9,
    introduction:
      'Accountants never guess numbers from memory—every figure written in a journal or cash book must be backed by a real paper or digital proof called a **source document**. Without source documents, audits fail and fraud hides easily.',
    definitions: [
      { term: 'Source Document', meaning: 'The original written evidence confirming that a business transaction genuinely took place.' },
      { term: 'Invoice', meaning: 'Document sent by the **seller** to a credit buyer listing goods supplied, unit prices, discounts, and total amount payable.' },
      { term: 'Receipt', meaning: 'Written acknowledgement confirming that cash or transfer **payment has been received**.' },
      { term: 'Credit Note', meaning: 'Document sent by the seller to **reduce** what the buyer owes (e.g., returned damaged goods or overcharge).' },
      { term: 'Debit Note', meaning: 'Document sent by the seller to **increase** the amount owed by the buyer (e.g., undercharge or omitted freight).' },
      { term: 'Payment Voucher', meaning: 'Internal authorization form signed by a manager approving cash payout for office expenses.' },
    ],
    formulas: [
      { label: 'Net Amount on Invoice', expression: 'Gross Total  −  Trade Discount  =  Net Invoice Amount Payable', notes: 'Trade discount is deducted straight on the invoice before ledger entry.' },
    ],
    notes: [
      'A classic exam tip: **Credit Note reduces the buyer’s debt** (often printed in red ink), while a **Debit Note increases it**.',
    ],
    sections: [
      {
        heading: 'From Inquiry to Final Receipt',
        paragraphs: [
          'A typical credit order flows step by step: buyer sends a **Letter of Inquiry**, seller replies with a **Quotation**, buyer issues a **Purchase Order**, goods travel with a **Delivery Note**, seller bills via an **Invoice**, adjustments use a **Credit/Debit Note**, and settlement finishes with a **Receipt**.',
        ],
      },
      {
        heading: 'Why Filing Source Documents Matters',
        paragraphs: [
          'Neat numbered files support tax inspections, stop duplicate payments, settle customer price disputes instantly, and give auditors clear proof linking every Naira back to its original sale or purchase.',
        ],
      },
    ],
    typesList: [
      { name: 'Sales / Purchase Invoice', description: 'Evidence for credit sales (to seller) and credit purchases (to buyer).' },
      { name: 'Official Receipt / Till Slip', description: 'Confirms cash or POS payments made immediately.' },
      { name: 'Bank Pay-in Slip / Counterfoil', description: 'Proves deposits lodged into a bank account or cheques written out.' },
      { name: 'Waybill / Delivery Note', description: 'Accompanies goods in transit and is signed by the buyer on arrival.' },
    ],
    characteristics: [
      'Always carries a unique serial number and transaction date.',
      'Names both buyer and seller with accurate addresses.',
      'Breaks down item quantities, unit prices, discounts, and totals.',
      'Retained securely for years to meet statutory tax and audit rules.',
    ],
    advantages: [
      'Prevents guesswork and fraud in daily bookkeeping.',
      'Solves billing disagreements swiftly with signed proof.',
      'Makes writing journals and cash books fast and error-free.',
    ],
    disadvantages: [
      'Poor filing or faded thermal receipts cause missing audit evidence.',
      'Forged invoices can trick careless accounts departments.',
    ],
    table: {
      title: 'Key Source Documents and Their Purpose',
      headers: ['Document', 'Issued By', 'Purpose', 'Books Updated'],
      rows: [
        ['Invoice', 'Seller', 'Requests payment for credit sale', 'Sales / Purchases Journal'],
        ['Receipt', 'Seller', 'Confirms money received', 'Cash Book'],
        ['Credit Note', 'Seller', 'Reduces debt (returns/overcharge)', 'Returns Inward / Outward'],
        ['Debit Note', 'Seller', 'Increases debt (undercharge)', 'Sales / Purchases Journal'],
        ['Payment Voucher', 'Business', 'Approves internal cash payout', 'Cash Book / Petty Cash'],
      ],
    },
    diagram: {
      title: 'Paper Trail of a Credit Sale',
      ascii: '[Purchase Order] -> [Delivery Note] -> [Invoice]\n                                           |\n            (if returned) -> [Credit Note] |\n                                           v\n                         [Cheque / Transfer + Receipt]',
      description: 'Every stage creates a verifiable document that feeds directly into the books of original entry.',
    },
    workedExamples: [
      {
        problem: 'A stationery supplier invoices a school for 40 packs of paper at ₦2,500 each, minus 10% trade discount. Calculate the net invoice amount.',
        steps: [
          'Gross total = 40 × ₦2,500 = **₦100,000**.',
          'Trade discount = 10% of ₦100,000 = 0.10 × ₦100,000 = **₦10,000**.',
          'Net amount payable = ₦100,000 − ₦10,000 = **₦90,000**.',
        ],
        answer: 'Net invoice total = ₦90,000.',
      },
    ],
    keyPoints: [
      'Source documents are original proof recorded before posting to ledgers.',
      'Invoices cover credit trades; receipts confirm cash or bank payments.',
      'Credit notes lower what the buyer owes; debit notes raise it.',
    ],
    topicSummary: 'Source documents supply the reliable paper and digital proof behind every accurate accounting entry.',
    practiceQuestions: [
      { question: 'Which document proves cash has been received for goods sold?', options: ['Invoice', 'Receipt', 'Quotation', 'Waybill'], answer: 'Receipt', explanation: 'A receipt acknowledges actual payment received.' },
      { question: 'A seller sends a buyer a document to reduce the bill for damaged goods. It is a:', options: ['Debit note', 'Credit note', 'Cheque', 'Voucher'], answer: 'Credit note', explanation: 'A credit note reduces the amount payable by the customer.' },
      { question: 'If a seller accidentally undercharged a customer on an invoice, they issue a:', options: ['Credit note', 'Debit note', 'Receipt', 'Petty slip'], answer: 'Debit note', explanation: 'A debit note corrects an undercharge by adding the omitted amount.' },
      { question: 'Which document lists goods ordered on credit and total amount owed?', options: ['Invoice', 'Passbook', 'Memo', 'Letterhead'], answer: 'Invoice', explanation: 'An invoice bills the buyer for credit goods delivered.' },
      { question: 'An internal form authorizing petty cash or expense payout is a:', options: ['Payment voucher', 'Waybill', 'Quotation', 'Statement'], answer: 'Payment voucher', explanation: 'Managers sign payment vouchers before cash leaves the office.' },
      { question: 'Which document is signed by the receiver when goods arrive by truck?', options: ['Delivery note / Waybill', 'Bank draft', 'Credit note', 'Ledger'], answer: 'Delivery note / Waybill', explanation: 'A signed delivery note confirms goods arrived safely.' },
    ],
  },
];
