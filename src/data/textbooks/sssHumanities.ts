import type {ExtraSubjectTopic} from '../../types';

export const SSS_HUMANITIES_TEXTBOOK_TOPICS: ExtraSubjectTopic[] = [
  // ==================== COMMERCE ====================
  {
    id: 'com-1',
    levelId: 'sss',
    subjectId: 'sss-commerce',
    term: 'First Term',
    order: 1,
    title: 'Scope of Commerce, Trade and Aids to Trade',
    summary:
      'Complete guide to production, division of labour, home vs foreign trade, and all seven aids to trade.',
    readMinutes: 15,
    introduction:
      'Goods produced on farms or in factories have little value until they reach the final consumer who needs them. Commerce bridges that gap between producers and consumers through trade and supporting services called aids to trade.',
    definitions: [
      {term: 'Commerce', meaning: 'All activities involved in the distribution and exchange of goods and services from producers to final consumers.'},
      {term: 'Trade', meaning: 'The buying and selling of goods and services for profit.'},
      {term: 'Aids to Trade', meaning: 'Support services that make buying, selling, and distribution smooth and safe.'},
      {term: 'Entrepôt Trade', meaning: 'Importing goods into a country solely to re-export them to another country.'},
    ],
    sections: [
      {
        heading: 'The Seven Aids to Trade',
        paragraphs: ['Trade cannot grow fast without these seven essential services:'],
        bullets: [
          '1. Banking — safe keeping of cash, loans, transfers, and letters of credit.',
          '2. Insurance — protecting goods against fire, theft, marine loss, and accidents.',
          '3. Transport — moving goods by road, rail, water, air, or pipeline.',
          '4. Warehousing — storing goods safely until needed (prevents scarcity and waste).',
          '5. Advertising — informing and persuading buyers about available goods.',
          '6. Communication — quick exchange of orders/prices via phone, email, and internet.',
          '7. Tourism — encouraging travel and boosting trade in hotels, crafts, and services.',
        ],
      },
    ],
    table: {
      title: 'Branches of Trade',
      headers: ['Branch', 'Sub-divisions', 'Example'],
      rows: [
        ['Home (Domestic) Trade', 'Wholesale & Retail', 'Buying rice in Kano, selling in Lagos'],
        ['Foreign (External) Trade', 'Import, Export, Entrepôt', 'Nigeria exporting crude oil & cocoa'],
      ],
    },
    advantages: ['Creates jobs, expands markets across borders, stabilizes prices through warehousing, and improves living standards.'],
    disadvantages: ['Middlemen can inflate prices if unregulated; smuggling and counterfeit goods hurt honest traders.'],
    notes: [
      'Commerce = Trade + Aids to Trade.',
      'Warehousing solves time utility; Transport solves place utility; Trade solves possession utility.',
    ],
    workedExamples: [
      {
        problem: 'Explain which aid to trade solves the problem of goods getting spoiled before harvest season ends.',
        steps: ['Storing surplus goods safely until consumers need them = Warehousing.'],
        answer: 'Warehousing (creates time utility and steadies supply).',
      },
    ],
    keyPoints: [
      'Commerce links producers to final consumers.',
      'Seven aids to trade: Banking, Insurance, Transport, Warehousing, Advertising, Communication, Tourism.',
    ],
    topicSummary:
      'Commerce encompasses both trade (home and foreign) and the seven aids to trade that remove barriers of finance, risk, distance, time, information, and communication.',
    practiceQuestions: [
      {question: 'State the simple equation for Commerce.', answer: 'Commerce = Trade + Aids to Trade.'},
      {question: 'What is entrepôt trade?', answer: 'Importing goods into a country to re-export them to another country.'},
      {question: 'List any five aids to trade.', answer: 'Banking, Insurance, Transport, Warehousing, Advertising, Communication, Tourism.'},
    ],
  },

  // ==================== FINANCIAL ACCOUNTING ====================
  {
    id: 'acc-1',
    levelId: 'sss',
    subjectId: 'sss-accounting',
    term: 'First Term',
    order: 1,
    title: 'Accounting Equation, Double Entry and Ledger Rules',
    summary:
      'Master Assets = Capital + Liabilities, Golden Rules of Debit and Credit, Journal entries, and balancing T-accounts.',
    readMinutes: 15,
    introduction:
      'Accounting is called the "language of business." Every shop, school, bank, and company keeps neat records so owners know how much cash they have, who owes them, who they owe, and whether they made a profit or a loss.',
    definitions: [
      {term: 'Assets', meaning: 'Resources owned by a business that bring future value (e.g., cash, building, stock, debtors).'},
      {term: 'Liabilities', meaning: 'Debts or obligations owed by the business to outsiders (e.g., bank loan, creditors).'},
      {term: 'Capital (Owner’s Equity)', meaning: 'Money or assets invested by the owner to start or expand the business.'},
      {term: 'Double Entry Principle', meaning: 'Every financial transaction has two equal and opposite effects: one Debit entry and one Credit entry.'},
    ],
    formulas: [
      {label: 'Accounting Equation', expression: 'Assets = Capital + Liabilities'},
      {label: 'Double Entry Rule', expression: 'DEBIT the receiver / increase in Asset & Expense | CREDIT the giver / increase in Liability, Capital & Income'},
    ],
    sections: [
      {
        heading: 'Three Types of Accounts and Debit/Credit Rules',
        paragraphs: ['Classify every transaction first, then apply its rule calmly:'],
        bullets: [
          'Personal Accounts (people/firms, e.g., Musa, GTBank): Debit the receiver; Credit the giver.',
          'Real Accounts (physical property, e.g., Cash, Van, Machinery): Debit what comes in; Credit what goes out.',
          'Nominal Accounts (expenses, losses, incomes, gains): Debit all expenses and losses; Credit all incomes and gains.',
        ],
      },
    ],
    advantages: ['Prevents fraud, proves arithmetic accuracy via Trial Balance, and supports bank loans and tax filing.'],
    disadvantages: ['Errors of omission or original entry can still escape notice even if the Trial Balance balances.'],
    notes: [
      'Every transaction affects at least two accounts equally.',
      'Assets − Liabilities = Capital.',
    ],
    workedExamples: [
      {
        problem: 'Tobi starts a shop with ₦500,000 cash and buys goods worth ₦150,000 by cash. Record the double entries.',
        steps: [
          'Transaction 1 (Capital introduced): DR Cash ₦500,000 | CR Capital ₦500,000.',
          'Transaction 2 (Cash purchases): DR Purchases ₦150,000 | CR Cash ₦150,000.',
          'Check Cash balance left: ₦500,000 − ₦150,000 = ₦350,000.',
        ],
        answer: 'DR Cash/CR Capital (₦500k); DR Purchases/CR Cash (₦150k). Cash left = ₦350,000.',
      },
    ],
    keyPoints: [
      'Assets = Capital + Liabilities must ALWAYS balance.',
      'Every Debit requires an equal Credit.',
    ],
    topicSummary:
      'Double-entry bookkeeping ensures every business transaction is recorded completely and accurately, anchoring financial statements and protecting business honesty.',
    practiceQuestions: [
      {question: 'If Assets = ₦800,000 and Liabilities = ₦250,000, find Capital.', answer: '₦550,000 (800,000 − 250,000).'},
      {question: 'State the double entry for paying rent in cash.', answer: 'Debit Rent Account (expense); Credit Cash Account (asset going out).'},
      {question: 'What kind of account is "Machinery"?', answer: 'Real Account (tangible asset).'},
    ],
  },

  // ==================== GEOGRAPHY ====================
  {
    id: 'geo-1',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'First Term',
    order: 1,
    title: 'Earth Rotation, Revolution, Latitudes, Longitudes and Nigerian Time',
    summary:
      'Complete guide to day/night, seasons, great circles, calculating distance by latitude, and calculating local time by longitude.',
    readMinutes: 16,
    introduction:
      'Understanding how Earth spins on its axis and orbits the sun explains sunrise, sunset, harmattan, rainy season, climate zones, and why London time differs from Lagos time by one hour.',
    definitions: [
      {term: 'Rotation', meaning: 'Spinning of the Earth on its axis from west to east once every 24 hours, causing day and night.'},
      {term: 'Revolution', meaning: 'Movement of the Earth around the Sun in an elliptical orbit taking 365¼ days (1 year).'},
      {term: 'Latitude', meaning: 'Angular distance north or south of the Equator (0° to 90°).'},
      {term: 'Longitude', meaning: 'Angular distance east or west of the Greenwich Meridian (0° to 180°).'},
    ],
    formulas: [
      {label: 'Distance by Latitude', expression: '1° of Latitude ≈ 111 km'},
      {label: 'Time by Longitude', expression: '15° = 1 hour  |  1° = 4 minutes  (East = Add, West = Subtract)'},
    ],
    sections: [
      {
        heading: 'Effects of Rotation vs Revolution',
        paragraphs: [
          'Rotation causes day and night, deflection of winds/currents (Coriolis effect), apparent rising of sun in the east, and daily tides. Revolution (plus Earth’s 23½° axial tilt) causes the four seasons, varying lengths of day and night, and equinoxes/solstices.',
        ],
      },
    ],
    table: {
      title: 'Rotation vs Revolution',
      headers: ['Feature', 'Rotation', 'Revolution'],
      rows: [
        ['Path', 'Spins on its own axis', 'Orbits around the Sun'],
        ['Duration', '24 hours (1 day)', '365¼ days (1 year; 366 in leap year)'],
        ['Main Effect', 'Day and night, time difference', 'Seasons & changing daylight length'],
      ],
    },
    advantages: ['Knowing longitude/latitude powers GPS navigation, aviation, shipping, and weather forecasting.'],
    disadvantages: ['Time-zone confusion affects international calls and flights if not converted properly.'],
    notes: [
      'Nigeria uses West African Time (WAT), GMT + 1 hour (based on 15°E).',
      'Earth rotates 360° in 24 hours → 15° every hour.',
    ],
    workedExamples: [
      {
        problem: 'If it is 12:00 noon at Greenwich (0°), what is the local time in Maiduguri (13°E)?',
        steps: ['Difference = 13° East.', 'Multiply: 13 × 4 minutes = 52 minutes.', 'Since East is ahead, add 52 minutes to 12:00 noon.'],
        answer: '12:52 p.m.',
      },
      {
        problem: 'Find the approximate straight-line distance between Lagos (6°N) and Kano (12°N).',
        steps: ['Latitude difference = 12° − 6° = 6°.', 'Multiply: 6 × 111 km = 666 km.'],
        answer: '666 km (approx.)',
      },
    ],
    keyPoints: [
      '1° latitude = 111 km; 15° longitude = 1 hour.',
      'East Gain Add (EGA); West Lose Subtract (WLS).',
    ],
    topicSummary:
      'Earth’s daily rotation gives us day, night, and time zones; its yearly revolution gives us seasons. Using latitudes and longitudes lets us calculate distances and exact local times anywhere on Earth.',
    practiceQuestions: [
      {question: 'How long does it take the Earth to rotate 15°?', answer: '1 hour (60 minutes).'},
      {question: 'How many km correspond to 1° of latitude?', answer: 'Approximately 111 km.'},
      {question: 'If it is 10:00 a.m. in London (0°), what time is it in Nigeria (15°E)?', answer: '11:00 a.m.'},
    ],
  },
];
