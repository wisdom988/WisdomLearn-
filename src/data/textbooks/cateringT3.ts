import type {ExtraSubjectTopic} from '../../types';

export const CATERING_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-catering-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'Third Term',
    order: 1,
    title: 'Beverages: Classification, Preparation and Service',
    summary: 'Classification of beverages (non-alcoholic, alcoholic, hot, cold), coffee and tea processing, and service standards.',
    readMinutes: 12,
    definitions: [
      { term: 'Beverage', meaning: 'Any potable liquid consumed for refreshment, nutrition, or stimulation.' },
      { term: 'Infusion', meaning: 'Steeping plant material in hot water to extract soluble flavors and aromas (tea, herbal infusions).' },
      { term: 'Fermentation', meaning: 'Biological conversion of sugars into alcohol by yeast.' },
      { term: 'Distillation', meaning: 'Purifying fermented liquids by heating and condensing to raise alcohol concentration.' },
      { term: 'Barista', meaning: 'A professional specialized in preparing and serving espresso-based coffee drinks.' }
    ],
    notes: [
      'Beverages play a vital role in hospitality, complementing meals and social gatherings.',
      'Water quality is the single most crucial factor in brewing quality tea and coffee.'
    ],
    sections: [
      {
        heading: 'Classification of Beverages',
        paragraphs: [
          'Beverages are broadly classified into non-alcoholic (nourishing like milkshakes, stimulating like tea and coffee, refreshing like fruit juices and mineral waters) and alcoholic (fermented like wine and beer, distilled like spirits and liqueurs).',
          'Hot beverages include tea, coffee, cocoa, and herbal infusions. Cold beverages include squashes, cordials, smoothies, and carbonated soft drinks.'
        ]
      },
      {
        heading: 'Tea and Coffee Production',
        paragraphs: [
          'Tea processing involves plucking, withering, rolling, fermenting (for black tea), and firing. Coffee is harvested from coffee cherries, processed (wet or dry method), roasted, and ground.',
          'Proper brewing water temperature (just below boiling for tea, around 90-95°C for coffee) ensures optimal extraction without bitterness.'
        ]
      }
    ],
    typesList: [
      { name: 'Stimulating Beverages', description: 'Tea, coffee, and cocoa containing caffeine or theobromine.' },
      { name: 'Nourishing Beverages', description: 'Milk, malt drinks, milkshakes, and smoothies.' },
      { name: 'Refreshing Beverages', description: 'Fruit juices, zobo, lemonade, and mineral waters.' },
      { name: 'Alcoholic Beverages', description: 'Wines, beers, ciders, spirits (whisky, gin, vodka), and liqueurs.' }
    ],
    characteristics: [
      'Refreshing and stimulating sensory profiles.',
      'Hygienic preparation and appealing presentation in appropriate glassware or cups.',
      'Correct serving temperatures (chilled or piping hot).'
    ],
    advantages: [
      'Enhances dining satisfaction and hospitality revenue.',
      'Provides hydration, nutrition, and social stimulation.',
      'Infinite variety of cocktails and mocktails.'
    ],
    disadvantages: [
      'Excessive caffeine consumption can cause insomnia and jitteriness.',
      'Alcoholic beverages require strict legal regulation and responsible service.'
    ],
    table: {
      title: 'Comparison of Tea and Coffee Brewing Standards',
      headers: ['Beverage', 'Optimal Water Temperature', 'Steeping / Extraction Time', 'Service Accompaniments'],
      rows: [
        ['Black Tea', '95°C - 100°C (Rolling boil)', '3 to 5 minutes', 'Milk, sugar, lemon slice'],
        ['Green Tea', '80°C - 85°C (Simmering)', '2 to 3 minutes', 'Honey or plain'],
        ['Filter Coffee', '90°C - 95°C', '4 to 6 minutes', 'Hot milk, sugar cubes'],
        ['Espresso', '90°C at 9 bar pressure', '25 to 30 seconds', 'Glass of water, sugar']
      ]
    },
    diagram: {
      title: 'Beverage Classification Tree',
      ascii:
        '   [Beverages]\n' +
        '     ├── [Non-Alcoholic] ──► Stimulating, Nourishing, Refreshing\n' +
        '     └── [Alcoholic]     ──► Fermented, Distilled, Compounded',
      description: 'Hierarchical breakdown of commercial beverage categories.'
    },
    workedExamples: [
      {
        problem: 'Calculate profit margin percentage on a cocktail sold for ₦2,500 if total ingredient cost is ₦750.',
        steps: [
          'Calculate Gross Profit = Selling Price - Cost = ₦2,500 - ₦750 = ₦1,750.',
          'Calculate Profit Margin % = (Gross Profit / Selling Price) × 100.',
          'Substitute values: (1750 / 2500) × 100 = 70%.'
        ],
        answer: '70% profit margin.'
      }
    ],
    keyPoints: [
      'Beverages are classified into non-alcoholic and alcoholic categories.',
      'Water temperature is critical when brewing tea and coffee to avoid bitter extraction.',
      'Baristas specialize in espresso coffee preparation.'
    ],
    topicSummary: 'Comprehensive overview of beverage classification, tea and coffee processing, and hospitality service standards.',
    practiceQuestions: [
      {
        question: 'Which of the following is classified as a stimulating non-alcoholic beverage?',
        options: ['Plain mineral water', 'Coffee', 'Fresh orange juice', 'Palm wine'],
        answer: 'Coffee',
        explanation: 'Coffee contains caffeine, acting as a nervous system stimulant.'
      },
      {
        question: 'What is the ideal water temperature for brewing black tea?',
        options: ['50°C', 'Rolling boil (95°C - 100°C)', 'Freezing cold', 'Lukewarm'],
        answer: 'Rolling boil (95°C - 100°C)',
        explanation: 'Black tea requires boiling water to extract its robust flavors properly.'
      },
      {
        question: 'What is a barista?',
        options: ['A chef specializing in pastries', 'A professional skilled in preparing espresso coffee', 'A sommelier managing wine cellars', 'A kitchen sanitation supervisor'],
        answer: 'A professional skilled in preparing espresso coffee',
        explanation: 'Baristas operate espresso machines and craft coffee beverages.'
      },
      {
        question: 'Which beverage is produced by the biological fermentation of barley malt and hops?',
        options: ['Whisky', 'Beer', 'Gin', 'Vodka'],
        answer: 'Beer',
        explanation: 'Beer is a fermented alcoholic beverage brewed from malted barley and hops.'
      },
      {
        question: 'What is an infusion?',
        options: ['Boiling meat in oil', 'Steeping plant material in hot water to extract flavor', 'Distilling grain spirits', 'Freezing fruit juice'],
        answer: 'Steeping plant material in hot water to extract flavor',
        explanation: 'Tea and herbal drinks are infusions created by steeping in hot water.'
      },
      {
        question: 'Which of the following is a nourishing beverage?',
        options: ['Soda water', 'Milkshake / Smoothie', 'Black coffee without sugar', 'Dry gin'],
        answer: 'Milkshake / Smoothie',
        explanation: 'Milkshakes and smoothies provide significant dietary nourishment and calories.'
      }
    ]
  },
  {
    id: 'sss-catering-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'Third Term',
    order: 2,
    title: 'Table Setting, Service Styles and Dining Etiquette',
    summary: 'Types of table service (plated, silver, buffet, family), cutlery arrangement, napkin folding, and guest relations.',
    readMinutes: 14,
    definitions: [
      { term: 'Cover', meaning: 'The designated space on a dining table set with cutlery, glassware, and crockery for one person.' },
      { term: 'Silver Service', meaning: 'A formal style of service where food is served onto the guest’s plate from a silver platter by the server.' },
      { term: 'A la Carte Service', meaning: 'Plated service where meals are fully plated in the kitchen before being served to guests.' },
      { term: 'Buffet Service', meaning: 'A self-service style where guests serve themselves from a central display table.' },
      { term: 'Sommelier', meaning: 'A wine steward expert in wine selection and service.' }
    ],
    notes: [
      'Cutlery is always placed in the order of use, working from the outside in towards the plate.',
      'Immaculate personal grooming and polite communication are mandatory for front-of-house staff.'
    ],
    sections: [
      {
        heading: 'Styles of Food and Beverage Service',
        paragraphs: [
          'Service styles include Plated (American) service where food is plated in the kitchen; Silver service where servers transfer food from platters to guest plates; Buffet service where guests serve themselves; and Family style where dishes are placed on the table for guests to share.',
          'Russian and French service represent ultra-formal historical dining styles.'
        ]
      },
      {
        heading: 'Table Setting and Cutlery Arrangement',
        paragraphs: [
          'A standard cover places forks to the left of the dinner plate, knives and spoons to the right (cutting edges facing inward). Dessert cutlery is placed above the plate. Glassware is positioned at the top right.',
          'Napkins can be folded in decorative artistic shapes (crown, lotus, pouch) to enhance table aesthetics.'
        ]
      }
    ],
    typesList: [
      { name: 'Plated (American) Service', description: 'Efficient service with food plated in kitchen.' },
      { name: 'Silver Service', description: 'Formal service using silver platters from the left.' },
      { name: 'Buffet Service', description: 'Self-service setup ideal for large banquets.' },
      { name: 'Russian Service', description: 'Platters presented for guests to help themselves.' }
    ],
    characteristics: [
      'Polite, welcoming, and attentive hospitality etiquette.',
      'Immaculately clean tableware, spotless glassware, and pressed linens.',
      'Synchronized service for multi-course meals.'
    ],
    advantages: [
      'Enhances dining experience and customer satisfaction.',
      'Professional image boosts restaurant reputation and profitability.',
      'Organized service flow prevents kitchen and dining bottlenecks.'
    ],
    disadvantages: [
      'Formal silver service requires highly trained, skilled staff.',
      'High labor costs for front-of-house personnel.'
    ],
    table: {
      title: 'Comparison of Service Styles',
      headers: ['Service Style', 'Food Presentation', 'Staff Requirement', 'Ideal Setting'],
      rows: [
        ['Plated Service', 'Plated in kitchen', 'Moderate', 'Casual and fine dining restaurants'],
        ['Silver Service', 'Served from silver platter', 'High skill', 'Banquet and formal dining'],
        ['Buffet Service', 'Central display table', 'Low service staff', 'Large receptions and hotels'],
        ['Family Style', 'Platters placed on dining table', 'Low', 'Casual family restaurants']
      ]
    },
    diagram: {
      title: 'Standard Table Cover Arrangement',
      ascii:
        '         [Water Glass] [Wine Glass]\n' +
        '  [Napkin]  [Fork] [Plate] [Knife] [Spoon]\n' +
        '             (Dessert spoon & fork above plate)',
      description: 'Layout of a standard restaurant dining cover.'
    },
    workedExamples: [
      {
        problem: 'If a banquet hall has 15 round tables, and each table seats 8 guests, calculate the total seating capacity of the hall.',
        steps: [
          'Identify formula: Total Seats = Number of Tables × Seats per Table.',
          'Substitute values: 15 × 8.',
          'Calculate: 120 guests.'
        ],
        answer: '120 guests capacity.'
      }
    ],
    keyPoints: [
      'Cutlery is arranged in order of use, working from outside inwards.',
      'Forks are placed to the left of the plate; knives and spoons to the right.',
      'Silver service involves food being served from platters onto guest plates.'
    ],
    topicSummary: 'Mastery of table service styles, cutlery arrangement, napkin folding, and dining etiquette.',
    practiceQuestions: [
      {
        question: 'In a standard table cover, where are forks placed relative to the dinner plate?',
        options: ['To the right', 'To the left', 'Above the plate', 'Inside the glass'],
        answer: 'To the left',
        explanation: 'Forks are traditionally placed to the left of the dinner plate.'
      },
      {
        question: 'Which service style involves food being served onto the guest’s plate from a silver platter by the waiter?',
        options: ['Plated service', 'Silver service', 'Buffet service', 'Self-service'],
        answer: 'Silver service',
        explanation: 'Silver service requires the server to transfer food from platter to plate.'
      },
      {
        question: 'What is a "cover" in restaurant terminology?',
        options: ['A pot lid', 'The table space set for one diner', 'The restaurant roof', 'The menu book cover'],
        answer: 'The table space set for one diner',
        explanation: 'A cover refers to the complete cutlery, glass, and crockery setup for one guest.'
      },
      {
        question: 'How is cutlery arranged on a table?',
        options: ['Randomly', 'In order of use, working from outside inwards', 'All stacked together', 'To the right only'],
        answer: 'In order of use, working from outside inwards',
        explanation: 'Cutlery is arranged so diners use outermost utensils first for the first course.'
      },
      {
        question: 'What is a Sommelier?',
        options: ['A chef specializing in meat', 'A wine steward expert in wine selection', 'A pastry baker', 'A restaurant cashier'],
        answer: 'A wine steward expert in wine selection',
        explanation: 'A sommelier guides guests on wine pairings and beverage service.'
      },
      {
        question: 'Which service style is characterized by guests serving themselves from a central food display?',
        options: ['Silver service', 'Buffet service', 'Plated service', 'Russian service'],
        answer: 'Buffet service',
        explanation: 'Buffet service features central food displays where guests help themselves.'
      }
    ]
  },
  {
    id: 'sss-catering-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'Third Term',
    order: 3,
    title: 'Kitchen Organization and Commercial Kitchen Design',
    summary: 'Workflow design, kitchen zoning (hot section, cold pantry, wash-up), health regulations, and energy efficiency.',
    readMinutes: 12,
    definitions: [
      { term: 'Workflow', meaning: 'The efficient movement of food supplies, staff, and dishes through kitchen workstations.' },
      { term: 'Hot Kitchen', meaning: 'The section equipped with ranges, ovens, and fryers for cooking hot dishes.' },
      { term: 'Cold Pantry (Garde Manger)', meaning: 'The station responsible for cold starters, salads, dressings, and butchery prep.' },
      { term: 'Scullery', meaning: 'The wash-up area dedicated to cleaning pots, pans, and kitchen utensils.' },
      { term: 'Ergonomics', meaning: 'Designing workplaces to fit human physical efficiency and comfort.' }
    ],
    notes: [
      'A well-designed commercial kitchen minimizes cross-traffic and prevents food contamination.',
      'The work triangle connects storage, preparation, and cooking zones efficiently.'
    ],
    sections: [
      {
        heading: 'Kitchen Zoning and Layout Design',
        paragraphs: [
          'A professional kitchen is divided into distinct zones: receiving/storage, preparation (vegetable prep, butcher), production (hot kitchen, pastry, garde manger), service pass, and wash-up (scullery).',
          'Linear or island layouts ensure raw food never crosses paths with plated finished meals.'
        ]
      },
      {
        heading: 'Sanitation and Ventilation Regulations',
        paragraphs: [
          'Commercial kitchens require powerful extraction hoods above cooking ranges to remove grease, smoke, and heat. Non-slip flooring, washable wall tiles, and floor drains are mandatory for easy cleaning.'
        ]
      }
    ],
    typesList: [
      { name: 'Island Layout', description: 'Cooking ranges clustered in the center with workstations around the perimeter.' },
      { name: 'Zone-Style Layout', description: 'Workstations arranged in linear sequence (Storage ➔ Prep ➔ Cooking ➔ Service).' },
      { name: 'Assembly Line Layout', description: 'Used in fast-food kitchens for rapid, high-volume repetitive plating.' }
    ],
    characteristics: [
      'Smooth, non-porous, fire-resistant surfaces.',
      'Adequate natural and artificial lighting.',
      'Clear separation of clean and dirty utensils.'
    ],
    advantages: [
      'Maximizes kitchen speed and operational safety.',
      'Reduces staff fatigue through ergonomic layout.',
      'Complies fully with public health and fire safety codes.'
    ],
    disadvantages: [
      'High remodeling and installation costs for commercial ventilation and plumbing.',
      'Requires strict adherence to spatial regulations.'
    ],
    table: {
      title: 'Commercial Kitchen Workstations and Functions',
      headers: ['Workstation', 'Primary Function', 'Key Equipment'],
      rows: [
        ['Garde Manger (Cold)', 'Salads, cold appetizers, dressings', 'Refrigerators, slicers, prep tables'],
        ['Hot Kitchen (Saucier)', 'Soups, sauces, sautés, braised dishes', 'Ranges, ovens, stock pots'],
        ['Pastry Section', 'Breads, cakes, desserts, pastries', 'Mixers, proofers, pastry ovens'],
        ['Scullery (Wash-up)', 'Washing pots, pans, and tableware', 'Industrial dishwashers, three-compartment sinks']
      ]
    },
    diagram: {
      title: 'Commercial Kitchen Workflow Triangle',
      ascii:
        '         [Storage Area]\n' +
        '              /\t  \\\n' +
        '            /\t    \\\n' +
        '          /\t      \\\n' +
        '        /\t        \\\n' +
        ' [Preparation] ─────── [Cooking / Service]',
      description: 'The classical kitchen work triangle connecting storage, prep, and cooking zones.'
    },
    workedExamples: [
      {
        problem: 'If a commercial kitchen extraction hood must exchange air at a rate of 20 cubic meters per minute, calculate total air volume exchanged in 1 hour.',
        steps: [
          'Identify formula: Air Volume = Flow Rate (m³/min) × Time (minutes).',
          'Flow rate = 20 m³/min, Time = 60 minutes.',
          'Calculate: 20 × 60 = 1,200 m³.'
        ],
        answer: '1,200 cubic meters of air per hour.'
      }
    ],
    keyPoints: [
      'Kitchen layout must prevent cross-contamination between raw and cooked food.',
      'Key zones include storage, prep, hot kitchen, garde manger, and scullery.',
      'Powerful ventilation hoods are mandatory above cooking ranges.'
    ],
    topicSummary: 'Principles of commercial kitchen design, workflow zoning, ventilation, and sanitation regulations.',
    practiceQuestions: [
      {
        question: 'What is the "Garde Manger" station responsible for in a professional kitchen?',
        options: ['Roasting meats', 'Preparing cold starters, salads, and dressings', 'Baking wedding cakes', 'Washing pots and pans'],
        answer: 'Preparing cold starters, salads, and dressings',
        explanation: 'Garde Manger is the cold pantry station handling salads and cold appetizers.'
      },
      {
        question: 'Why must raw food preparation areas be separated from cooked food plating areas?',
        options: ['To save floor space', 'To prevent cross-contamination of bacteria', 'To make the kitchen look bigger', 'To reduce electricity bills'],
        answer: 'To prevent cross-contamination of bacteria',
        explanation: 'Separation stops pathogens from transferring from raw meat to ready-to-eat food.'
      },
      {
        question: 'What is the function of a commercial kitchen scullery?',
        options: ['Baking bread', 'Washing pots, pans, and tableware', 'Storing dry grains', 'Butchering meat'],
        answer: 'Washing pots, pans, and tableware',
        explanation: 'The scullery is the dedicated wash-up area for kitchen utensils and dishes.'
      },
      {
        question: 'What equipment is mandatory above cooking ranges in a professional kitchen?',
        options: ['Air conditioning unit', 'Grease extraction ventilation hood', 'Fire sprinkler only', 'Ceiling fan'],
        answer: 'Grease extraction ventilation hood',
        explanation: 'Extraction hoods remove heat, steam, smoke, and grease safely.'
      },
      {
        question: 'What does "ergonomics" refer to in kitchen design?',
        options: ['Color decoration', 'Designing workplaces for human efficiency and comfort', 'Buying expensive equipment', 'Accounting financial profits'],
        answer: 'Designing workplaces for human efficiency and comfort',
        explanation: 'Ergonomics optimizes workspace layout to reduce physical strain and speed up work.'
      },
      {
        question: 'Which station handles the production of soups, sauces, and sautés?',
        options: ['Garde Manger', 'Hot Kitchen / Saucier station', 'Pastry section', 'Scullery'],
        answer: 'Hot Kitchen / Saucier station',
        explanation: 'The hot kitchen handles cooking ranges, soups, sauces, and hot entrées.'
      }
    ]
  },
  {
    id: 'sss-catering-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'Third Term',
    order: 4,
    title: 'Garnish, Decoration and Food Presentation',
    summary: 'Principles of plating, garnish vs decoration, color contrast, and aesthetic presentation standards.',
    readMinutes: 12,
    definitions: [
      { term: 'Garnish', meaning: 'An edible item added to a dish to provide color, contrast, or flavor enhancement.' },
      { term: 'Decoration', meaning: 'An ornamental addition to food (sometimes non-edible) enhancing visual appeal.' },
      { term: 'Plating', meaning: 'The art of arranging and decorating food on a plate before service.' },
      { term: 'Focal Point', meaning: 'The visual center of interest on a plated dish.' },
      { term: 'Nappe', meaning: 'The consistency of a sauce that coats the back of a spoon smoothly.' }
    ],
    notes: [
      'Food must look as appetizing as it tastes; presentation influences human appetite significantly.',
      'Garnishes should always be edible and complement the primary flavors of the dish.'
    ],
    sections: [
      {
        heading: 'Principles of Food Presentation and Plating',
        paragraphs: [
          'Effective plating relies on balance, color contrast, texture, portion size, and focal points. Every element on the plate must be edible and purposeful.',
          'Sauces should be pooled or drizzled neatly, proteins placed prominently, and starches arranged cleanly without cluttering.'
        ]
      },
      {
        heading: 'Difference Between Garnish and Decoration',
        paragraphs: [
          'A garnish is strictly edible and enhances the flavor profile of the dish (e.g., chopped parsley on fish, lemon wedges). A decoration may be purely ornamental (e.g., carved plastic flowers or paper frills).'
        ]
      }
    ],
    typesList: [
      { name: 'Vegetable Garnishes', description: 'Carved radishes, tomato roses, herb sprigs.' },
      { name: 'Sauce Drizzles', description: 'Reduction lines, dot patterns, spoon smears.' },
      { name: 'Textural Garnishes', description: 'Crisp onion rings, toasted sesame seeds, croutons.' }
    ],
    characteristics: [
      'Clean plate rims free of smears and drips.',
      'Harmonious color combinations matching the dish profile.',
      'Proper height and structural balance.'
    ],
    advantages: [
      'Elevates perceived dining value and customer anticipation.',
      'Showcases chef creativity and culinary artistry.',
      'Justifies higher menu pricing in fine dining.'
    ],
    disadvantages: [
      'Over-embellishment leads to pretentious and cluttered presentations.',
      'Excessive plating time delays service speed.'
    ],
    table: {
      title: 'Classic Garnishes and Accompaniments',
      headers: ['Primary Dish', 'Traditional Garnish / Accompaniment', 'Flavor Purpose'],
      rows: [
        ['Roast Lamb', 'Mint sauce / Rosemary sprig', 'Cuts richness of lamb fat'],
        ['Grilled Fish', 'Lemon wedge / Parsley', 'Enhances delicate fish flavor'],
        ['Consommé', 'Julienne vegetables / Chervil', 'Adds color and texture'],
        ['Tomato Soup', 'Swirl of cream / Croutons', 'Adds creamy richness and crunch']
      ]
    },
    diagram: {
      title: 'Clock Face Plating Guide',
      ascii:
        '         [12 o’clock: Vegetables / Greens]\n' +
        '   [9 o’clock: Starch]          [3 o’clock: Protein / Main]\n' +
        '         [6 o’clock: Sauce Pool / Drizzle]',
      description: 'Classic plate arrangement positioning for balanced visual appeal.'
    },
    workedExamples: [
      {
        problem: 'If a chef plates 50 dishes for a banquet, spending 45 seconds garnishing each plate, calculate total garnishing time in minutes.',
        steps: [
          'Identify formula: Total Time (seconds) = Number of Plates × Time per Plate.',
          'Total seconds = 50 × 45 = 2,250 seconds.',
          'Convert to minutes: 2,250 / 60 = 37.5 minutes.'
        ],
        answer: '37.5 minutes.'
      }
    ],
    keyPoints: [
      'Garnishes must always be edible and complement the dish’s flavor.',
      'Plate rims must remain impeccably clean and free of food drips.',
      'Visual balance, color contrast, and texture elevate food presentation.'
    ],
    topicSummary: 'Mastery of food plating, garnish principles, color balance, and visual presentation standards.',
    practiceQuestions: [
      {
        question: 'What is the primary rule regarding a food garnish?',
        options: ['It must be brightly colored plastic', 'It must be strictly edible and complement the dish', 'It must be taller than the food', 'It must be removed before eating'],
        answer: 'It must be strictly edible and complement the dish',
        explanation: 'Garnishes are edible additions intended to enhance flavor and appearance.'
      },
      {
        question: 'What does "nappe" mean in culinary plating?',
        options: ['A table napkin', 'The consistency of a sauce that coats the back of a spoon', 'A type of vegetable cut', 'A cooking pan'],
        answer: 'The consistency of a sauce that coats the back of a spoon',
        explanation: 'Nappe describes the perfect coating consistency of a quality sauce.'
      },
      {
        question: 'Why should plate rims be wiped clean before service?',
        options: ['To save washing up liquid', 'To ensure a professional, neat presentation free of smears', 'To cool the plate down', 'To make the food heavier'],
        answer: 'To ensure a professional, neat presentation free of smears',
        explanation: 'Clean rims present a polished, professional culinary appearance.'
      },
      {
        question: 'Which of the following is a classic garnish for roast lamb?',
        options: ['Chocolate syrup', 'Mint sauce', 'Strawberry jam', 'Soy sauce'],
        answer: 'Mint sauce',
        explanation: 'Mint sauce cuts the rich fatty profile of roast lamb perfectly.'
      },
      {
        question: 'What is the purpose of color contrast on a plate?',
        options: ['To confuse the diner', 'To stimulate appetite and visual appeal', 'To hide burnt spots', 'To make the food spicy'],
        answer: 'To stimulate appetite and visual appeal',
        explanation: 'Vibrant color combinations make food visually appetizing.'
      },
      {
        question: 'What is a "focal point" in food plating?',
        options: ['The hottest part of the plate', 'The visual center of interest on the dish', 'The restaurant lighting', 'The kitchen camera'],
        answer: 'The visual center of interest on the dish',
        explanation: 'The focal point draws the diner’s eye to the primary protein or hero element.'
      }
    ]
  },
  {
    id: 'sss-catering-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'Third Term',
    order: 5,
    title: 'Event Catering and Banquet Management',
    summary: 'Planning large-scale banquets, function sheets, timeline scheduling, staffing, and catering logistics.',
    readMinutes: 14,
    definitions: [
      { term: 'Banquet', meaning: 'A formal large-scale meal or feast for many people, often for a ceremony or celebration.' },
      { term: 'Function Sheet (BEO)', meaning: 'Banquet Event Order; a comprehensive document detailing all requirements of a catered event.' },
      { term: 'Mise en Place', meaning: 'Comprehensive preparation and organization prior to event service.' },
      { term: 'Corkage Fee', meaning: 'A charge levied by a venue for bringing one’s own alcoholic drinks.' },
      { term: 'Redundancy', meaning: 'Backup equipment or staff arranged to handle unexpected emergencies.' }
    ],
    notes: [
      'Banquet management demands meticulous logistical planning, timing, and teamwork.',
      'The Banquet Event Order (BEO) is the master contract between client and catering management.'
    ],
    sections: [
      {
        heading: 'Planning and Executing Large-Scale Banquets',
        paragraphs: [
          'Banquet planning begins with client consultation determining guest count, dietary restrictions, budget, and menu selection. The Banquet Event Order (BEO) is generated, detailing timeline, room setup, staffing, and food production schedules.',
          'Timing is critical: courses must be served simultaneously to hundreds of guests without delays.'
        ]
      },
      {
        heading: 'Logistics, Staffing and Equipment Rental',
        paragraphs: [
          'Large events often require renting extra glassware, crockery, tables, and portable kitchen equipment. Staffing ratios (typically 1 server per 10-15 guests for plated service) must be established.'
        ]
      }
    ],
    typesList: [
      { name: 'Standing Buffet Reception', description: 'Cocktail style with finger foods and minimal seating.' },
      { name: 'Formal Plated Banquet', description: 'Multi-course sit-down dinner with synchronized service.' },
      { name: 'Outdoor Festival Catering', description: 'Mobile catering units serving large crowds in open-air venues.' }
    ],
    characteristics: [
      'Meticulous timing schedules down to the minute.',
      'High-volume food production maintaining consistent quality.',
      'Professional front-of-house coordination.'
    ],
    advantages: [
      'High revenue generation through large-volume catering contracts.',
      'Showcases organizational capability and culinary prestige.',
      'Economies of scale in ingredient purchasing.'
    ],
    disadvantages: [
      'High stress levels and zero room for error during live service.',
      'Complex logistical coordination involving transport, power, and sanitation.'
    ],
    table: {
      title: 'Banquet Planning Timeline',
      headers: ['Timeframe prior to Event', 'Key Planning Task'],
      rows: [
        ['6 Months - 1 Year', 'Book venue, establish tentative guest count and budget'],
        ['1 Month', 'Finalize menu, dietary requirements, and signed BEO contract'],
        ['1 Week', 'Confirm final guaranteed guest count with client; order ingredients'],
        ['Day Before', 'Prep mise en place, check equipment, brief kitchen & service staff'],
        ['Event Day', 'Execution, temperature monitoring, synchronized service, cleanup']
      ]
    },
    diagram: {
      title: 'BEO (Banquet Event Order) Information Flow',
      ascii:
        '   [Client Request] ──► [Banquet Manager] ──► [Kitchen Production Schedule]\n' +
        '                                      └──► [Service Staff Briefing]',
      description: 'Information distribution flow from Banquet Event Order.'
    },
    workedExamples: [
      {
        problem: 'If a banquet requires 1 server for every 12 guests, calculate the number of servers needed for 180 guests.',
        steps: [
          'Identify formula: Number of Servers = Total Guests / Guests per Server.',
          'Substitute values: 180 / 12.',
          'Calculate: 15 servers.'
        ],
        answer: '15 servers needed.'
      }
    ],
    keyPoints: [
      'The Banquet Event Order (BEO) is the master blueprint for catered events.',
      'Synchronized service ensures all guests at a table receive their courses simultaneously.',
      'Meticulous timing and contingency planning are vital for banquet success.'
    ],
    topicSummary: 'Comprehensive study of event catering, banquet management, BEO contracts, and logistical planning.',
    practiceQuestions: [
      {
        question: 'What is a BEO in banquet management?',
        options: ['Basic Equipment Order', 'Banquet Event Order', 'Beverage Excise Officer', 'Best Edible Option'],
        answer: 'Banquet Event Order',
        explanation: 'BEO is the master contract detailing all requirements of a catered event.'
      },
      {
        question: 'What is "synchronized service" in formal banqueting?',
        options: ['Servers dancing in rhythm', 'All guests at a table being served their courses simultaneously', 'Cooking all food in a microwave', 'Playing background music'],
        answer: 'All guests at a table being served their courses simultaneously',
        explanation: 'Synchronized service ensures no guest waits while others are already eating.'
      },
      {
        question: 'What is a corkage fee?',
        options: ['A fee for breaking wine glasses', 'A charge for bringing one’s own alcoholic drinks to a venue', 'Payment for opening champagne bottles', 'Storage fee for corks'],
        answer: 'A charge for bringing one’s own alcoholic drinks to a venue',
        explanation: 'Venues charge corkage when clients provide their own alcohol.'
      },
      {
        question: 'If 1 server is required per 15 guests, how many servers are needed for 150 guests?',
        options: ['5', '10', '15', '20'],
        answer: '10',
        explanation: '150 / 15 = 10 servers required.'
      },
      {
        question: 'When should the final guaranteed guest count typically be confirmed with a catering client?',
        options: ['One year before', 'One week before the event', 'During dessert service', 'After the event ends'],
        answer: 'One week before the event',
        explanation: 'Final counts are locked in roughly one week prior to purchase exact food quantities.'
      },
      {
        question: 'What is the primary advantage of event catering economies of scale?',
        options: ['Higher waste', 'Lower ingredient costs per unit when buying in bulk', 'More complicated menus', 'Fewer staff needed'],
        answer: 'Lower ingredient costs per unit when buying in bulk',
        explanation: 'Buying in bulk for large banquets reduces unit ingredient costs.'
      }
    ]
  },
  {
    id: 'sss-catering-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'Third Term',
    order: 6,
    title: 'Entrepreneurship and Catering Business Management',
    summary: 'Starting a catering enterprise, writing a business plan, legal regulations, marketing, and financial accounting.',
    readMinutes: 14,
    definitions: [
      { term: 'Entrepreneurship', meaning: 'The capacity and willingness to develop, organize, and manage a business venture along with any of its risks.' },
      { term: 'Business Plan', meaning: 'A formal written document containing business goals, methods of attaining them, and time-frame.' },
      { term: 'Break-Even Point', meaning: 'The point where total cost and total revenue are equal, meaning zero profit and zero loss.' },
      { term: 'Nafdac Registration', meaning: 'Mandatory statutory registration for food and drug products in Nigeria.' },
      { term: 'Marketing Mix (4Ps)', meaning: 'Product, Price, Place, and Promotion; the foundational pillars of marketing strategy.' }
    ],
    notes: [
      'Successful catering businesses require culinary skill combined with rigorous financial and marketing acumen.',
      'Compliance with public health laws and NAFDAC regulations is mandatory for packaged food items.'
    ],
    sections: [
      {
        heading: 'Starting a Catering Business',
        paragraphs: [
          'Starting a catering enterprise requires identifying a target market, writing a comprehensive business plan, securing startup capital, obtaining health permits and business registration, and setting up compliant kitchen facilities.',
          'Entrepreneurs must master cost accounting, inventory control, and customer service.'
        ]
      },
      {
        heading: 'Marketing and Financial Management',
        paragraphs: [
          'Marketing utilizes the 4Ps: Product (quality food), Price (competitive pricing yielding profit), Place (location/delivery reach), and Promotion (social media, word-of-mouth, tastings).',
          'Financial tracking requires recording daily sales, food costs, labor expenses, and utility overheads.'
        ]
      }
    ],
    typesList: [
      { name: 'Sole Proprietorship', description: 'Business owned and operated by a single individual.' },
      { name: 'Partnership', description: 'Business owned jointly by two or more co-founders.' },
      { name: 'Limited Liability Company (LLC)', description: 'Corporate entity protecting personal owner assets from business debts.' }
    ],
    characteristics: [
      'Clear business vision and strategic planning.',
      'Strict adherence to food safety and tax regulations.',
      'Proactive customer engagement and quality control.'
    ],
    advantages: [
      'Financial independence and unlimited earning potential as a business owner.',
      'Creative freedom in menu design and culinary branding.',
      'Direct contribution to local hospitality employment.'
    ],
    disadvantages: [
      'High financial risk and stress during initial startup years.',
      'Long working hours and intense operational competition.'
    ],
    table: {
      title: 'The Marketing Mix (4Ps) in Catering',
      headers: ['Marketing Element', 'Catering Application'],
      rows: [
        ['Product', 'Quality of food, taste, presentation, menu variety, and packaging'],
        ['Price', 'Menu pricing covering food cost, labor, overheads, and target profit'],
        ['Place', 'Restaurant location, delivery radius, or event venue accessibility'],
        ['Promotion', 'Social media marketing, food tastings, flyers, word-of-mouth referrals']
      ]
    },
    diagram: {
      title: 'Break-Even Point Graph Concept',
      ascii:
        '   Cost/Revenue\n' +
        '     ^         / [Total Revenue Line]\n' +
        '     │       /\n' +
        '     │     / [Break-Even Point: Revenue = Costs]\n' +
        '     │   /----\n' +
        '     │ / [Total Cost Line]\n' +
        '     +───────────────────────────────────► Output / Sales Volume',
      description: 'Graphical representation of the break-even point where revenue equals total costs.'
    },
    workedExamples: [
      {
        problem: 'Calculate break-even units if fixed costs are ₦300,000 per month, selling price per meal is ₦2,000, and variable cost per meal is ₦800.',
        steps: [
          'Identify formula: Contribution Margin per unit = Selling Price - Variable Cost = ₦2,000 - ₦800 = ₦1,200.',
          'Break-Even Units = Fixed Costs / Contribution Margin per unit.',
          'Break-Even Units = ₦300,000 / ₦1,200 = 250 meals.'
        ],
        answer: '250 meals to break even.'
      }
    ],
    keyPoints: [
      'A business plan is essential for securing funding and guiding enterprise growth.',
      'The marketing mix consists of Product, Price, Place, and Promotion (4Ps).',
      'Break-even analysis calculates the exact sales volume needed to cover all business costs.'
    ],
    topicSummary: 'Comprehensive guide to catering entrepreneurship, business planning, marketing, and financial management.',
    practiceQuestions: [
      {
        question: 'What does the "Break-Even Point" represent in business?',
        options: ['Where profits are at their maximum', 'Where total revenue equals total costs (zero profit/loss)', 'Where the business goes bankrupt', 'Where food is sold for free'],
        answer: 'Where total revenue equals total costs (zero profit/loss)',
        explanation: 'At the break-even point, revenues cover all fixed and variable costs precisely.'
      },
      {
        question: 'What are the 4Ps of the marketing mix?',
        options: ['People, Process, Power, Policy', 'Product, Price, Place, Promotion', 'Preparation, Production, Packaging, Profit', 'Purchase, Plate, Profit, Patron'],
        answer: 'Product, Price, Place, Promotion',
        explanation: 'The classic marketing mix consists of Product, Price, Place, and Promotion.'
      },
      {
        question: 'Which statutory body regulates food and drug standards in Nigeria?',
        options: ['WAEC', 'NAFDAC', 'CBN', 'FRSC'],
        answer: 'NAFDAC',
        explanation: 'NAFDAC regulates food and packaged products in Nigeria.'
      },
      {
        question: 'If fixed costs are ₦500,000, selling price is ₦3,000, and variable cost is ₦1,000, what is the break-even quantity?',
        options: ['100 units', '250 units', '500 units', '1,000 units'],
        answer: '250 units',
        explanation: 'Contribution margin = 3000 - 1000 = 2000. 500,000 / 2000 = 250 units.'
      },
      {
        question: 'What is the primary purpose of a business plan?',
        options: ['To decorate the office', 'To outline business goals, strategies, and financial projections', 'To replace food recipes', 'To avoid paying taxes'],
        answer: 'To outline business goals, strategies, and financial projections',
        explanation: 'A business plan provides a roadmap and secures investor funding.'
      },
      {
        question: 'Which legal business structure protects personal owner assets from company debts?',
        options: ['Sole proprietorship', 'Partnership', 'Limited Liability Company (LLC)', 'Informal street stall'],
        answer: 'Limited Liability Company (LLC)',
        explanation: 'An LLC limits owner liability to their invested capital.'
      }
    ]
  },
  {
    id: 'sss-catering-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'Third Term',
    order: 7,
    title: 'Global Cuisines and Intercultural Gastronomy',
    summary: 'Overview of international cuisines (Italian, Chinese, French, Indian, Mexican), signature ingredients, and cooking techniques.',
    readMinutes: 14,
    definitions: [
      { term: 'Gastronomy', meaning: 'The practice or art of choosing, cooking, and eating good food.' },
      { term: 'Umami', meaning: 'The savory delicious taste profile imparted by glutamate found in fermented and aged foods.' },
      { term: 'Wok', meaning: 'A bowl-shaped frying pan originating from China used for high-heat stir-frying.' },
      { term: 'Tandoor', meaning: 'A cylindrical clay oven used in traditional Indian cooking.' },
      { term: 'Mirepoix', meaning: 'French aromatic vegetable blend of onions, carrots, and celery.' }
    ],
    notes: [
      'Exploring global cuisines broadens culinary creativity and palate appreciation.',
      'Each international cuisine is defined by its climate, indigenous agriculture, and signature spices.'
    ],
    sections: [
      {
        heading: 'Characteristics of Major World Cuisines',
        paragraphs: [
          'Italian cuisine emphasizes fresh seasonal produce, olive oil, tomatoes, pasta, and herbs like basil and oregano. Chinese cuisine focuses on balance, knife skills, wok stir-frying, rice, noodles, soy sauce, and ginger.',
          'Indian cuisine is celebrated for intricate spice blends (curries), lentils, rice, tandoori baking, and vegetarian traditions. Mexican cuisine combines corn, beans, chili peppers, avocados, and indigenous herbs.'
        ]
      },
      {
        heading: 'Fusion Cuisine and Intercultural Influence',
        paragraphs: [
          'Global travel and cultural exchange have popularized fusion cuisine, combining culinary techniques and ingredients from different cultures (e.g., Nigerian-Asian fusion dishes).'
        ]
      }
    ],
    typesList: [
      { name: 'Italian Cuisine', description: 'Pasta, risotto, olive oil, parmesan cheese, tomatoes, basil.' },
      { name: 'Chinese Cuisine', description: 'Wok stir-frying, rice, noodles, soy sauce, ginger, garlic.' },
      { name: 'Indian Cuisine', description: 'Curry spices, lentils, rice, naan bread, tandoori cooking.' },
      { name: 'Mexican Cuisine', description: 'Corn tortillas, beans, chilies, salsa, guacamole.' }
    ],
    characteristics: [
      'Distinct regional flavor profiles and spice combinations.',
      'Traditional cooking methods adapted to local climate and fuel sources.',
      'Global popularity and cross-cultural adaptation.'
    ],
    advantages: [
      'Enriches culinary skills and menu diversity in international catering.',
      'Promotes global cultural appreciation through food.',
      'High market demand in cosmopolitan restaurant sectors.'
    ],
    disadvantages: [
      'Authentic ingredients can be expensive or difficult to source locally.',
      'Requires mastery of diverse international cooking techniques.'
    ],
    table: {
      title: 'World Cuisines, Signature Ingredients and Equipment',
      headers: ['Cuisine', 'Signature Ingredients', 'Typical Cooking Equipment'],
      rows: [
        ['Italian', 'Olive oil, tomatoes, basil, pasta, garlic', 'Pasta cooker, stone pizza oven'],
        ['Chinese', 'Soy sauce, ginger, sesame oil, rice, noodles', 'Wok and bamboo steamers'],
        ['Indian', 'Garam masala, turmeric, cumin, lentils, ghee', 'Tandoor clay oven, heavy kadai pan'],
        ['Mexican', 'Corn, black beans, chilies, cilantro, lime', 'Comal griddle, tortilla press']
      ]
    },
    diagram: {
      title: 'Global Flavor Profiles Map',
      ascii:
        '   Italy: [Tomato + Basil + Olive Oil]\n' +
        '   China: [Soy Sauce + Ginger + Garlic]\n' +
        '   India: [Cumin + Coriander + Turmeric]\n' +
        '   Mexico: [Chili + Lime + Cilantro]',
      description: 'Core aromatic flavor bases defining major global cuisines.'
    },
    workedExamples: [
      {
        problem: 'If an international recipe calls for converting 2 cups of flour to grams, given 1 cup of flour weighs approximately 125g, calculate total weight.',
        steps: [
          'Identify formula: Total Weight = Number of Cups × Weight per Cup.',
          'Substitute values: 2 × 125g.',
          'Calculate: 250g.'
        ],
        answer: '250g of flour.'
      }
    ],
    keyPoints: [
      'World cuisines are shaped by indigenous agriculture, climate, and spice traditions.',
      'Italian cuisine emphasizes fresh olive oil, tomatoes, and pasta.',
      'Chinese cuisine utilizes wok stir-frying and aromatic blends of ginger and garlic.'
    ],
    topicSummary: 'Overview of international cuisines, signature ingredients, cooking equipment, and cultural gastronomy.',
    practiceQuestions: [
      {
        question: 'Which cooking equipment is essential in traditional Chinese stir-frying?',
        options: ['Tandoor oven', 'Wok', 'Pasta machine', 'Clay pot only'],
        answer: 'Wok',
        explanation: 'A wok is a bowl-shaped pan designed for high-heat wok cooking.'
      },
      {
        question: 'What is a "Tandoor"?',
        options: ['An Italian pasta boiler', 'A traditional Indian cylindrical clay oven', 'A Mexican corn press', 'A French whisk'],
        answer: 'A traditional Indian cylindrical clay oven',
        explanation: 'A tandoor is a clay oven used to bake naan and roast marinated meats.'
      },
      {
        question: 'Which ingredient is foundational to traditional Mexican cuisine?',
        options: ['Corn and chili peppers', 'Olive oil and parmesan', 'Soy sauce and ginger', 'Coconut milk and yams'],
        answer: 'Corn and chili peppers',
        explanation: 'Corn tortillas and chilies are pillars of Mexican cooking.'
      },
      {
        question: 'What flavor profile does "Umami" describe?',
        options: ['Extreme bitterness', 'Sour citrus tang', 'Savory deliciousness from glutamate', 'Sugary sweetness'],
        answer: 'Savory deliciousness from glutamate',
        explanation: 'Umami represents the savory, rich taste profile found in broths, cheese, and fermented foods.'
      },
      {
        question: 'A classic Italian soffritto or French mirepoix shares which common aromatic vegetable base?',
        options: ['Onions', 'Cabbage', 'Potatoes', 'Cassava'],
        answer: 'Onions',
        explanation: 'Onions form the base aromatic vegetable blend in European mirepoix and soffritto.'
      },
      {
        question: 'What is fusion cuisine?',
        options: ['Freezing food rapidly', 'Combining culinary traditions and ingredients from different cultures', 'Cooking food in a nuclear reactor', 'Boiling water with oil'],
        answer: 'Combining culinary traditions and ingredients from different cultures',
        explanation: 'Fusion cuisine blends techniques and ingredients across cultural boundaries.'
      }
    ]
  },
  {
    id: 'sss-catering-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'Third Term',
    order: 8,
    title: 'Catering Practical Revision and WAEC/JAMB Examination Prep',
    summary: 'Comprehensive revision of catering principles, hygiene, cookery, baking, menu planning, and past examination question practice.',
    readMinutes: 14,
    definitions: [
      { term: 'Revision', meaning: 'The active review and consolidation of previously studied knowledge and practical skills.' },
      { term: 'Examination Strategy', meaning: 'Methodical approach to answering objective and essay questions accurately under time pressure.' },
      { term: 'Practical Examination', meaning: 'Demonstration of hands-on culinary skills, knife work, and recipe execution under examiner observation.' },
      { term: 'Food Costing', meaning: 'Calculating exact ingredient and production costs for menu items.' },
      { term: 'Culinary Standard', meaning: 'Upholding professional excellence in hygiene, taste, presentation, and safety.' }
    ],
    notes: [
      'Thorough revision of all three terms prepares students for success in WAEC and JAMB examinations.',
      'Practice with past questions builds confidence and time-management skills.'
    ],
    sections: [
      {
        heading: 'Summary of Key Catering Modules',
        paragraphs: [
          'Students have mastered kitchen safety and hygiene (HACCP, temperature danger zone), culinary methods (dry and moist heat, knife cuts), stocks and mother sauces, bakery and pastry craft (bread, cakes, lamination), menu planning and cost control, and West African cookery.',
          'Success in WAEC requires clear definitions, detailed explanations with sub-headings, accurate calculations (food cost, baker’s percentages), and diagram descriptions.'
        ]
      },
      {
        heading: 'Examination Techniques and Tips',
        paragraphs: [
          'Read examination instructions carefully. Allocate time wisely between objective questions and structured essay prompts. Use neat handwriting, label diagrams clearly, and support answers with practical culinary examples.'
        ]
      }
    ],
    typesList: [
      { name: 'Objective Questions', description: 'Multiple-choice testing broad factual knowledge across the entire syllabus.' },
      { name: 'Structured Essay Questions', description: 'In-depth questions requiring detailed explanations, examples, and calculations.' },
      { name: 'Practical Assessment', description: 'Live kitchen cooking test evaluating hygiene, knife skills, and dish quality.' }
    ],
    characteristics: [
      'Comprehensive coverage of all syllabus areas.',
      'Rigorous analytical practice with past exam questions.',
      'Strong emphasis on food safety and practical kitchen competence.'
    ],
    advantages: [
      'Ensures excellent grades in WAEC, NECO, and JAMB examinations.',
      'Builds professional confidence for entry into the hospitality industry.',
      'Solidifies theoretical and practical culinary competence.'
    ],
    disadvantages: [
      'Requires dedicated study discipline and revision time.',
      'Pressure during examination periods.'
    ],
    table: {
      title: 'Syllabus Revision Checklist',
      headers: ['Term', 'Core Focus Areas'],
      rows: [
        ['First Term', 'Catering introduction, safety/hygiene, equipment, cooking methods, stocks/sauces, grains, vegetables, meat/fish'],
        ['Second Term', 'Baking principles, bread making, cakes/biscuits, pastry, menu planning, purchasing/storage, preservation, Nigerian cookery'],
        ['Third Term', 'Beverages, table service, kitchen design, garnishing, banquet management, entrepreneurship, global cuisines, exam prep']
      ]
    },
    diagram: {
      title: 'Examination Success Formula',
      ascii:
        '   [Thorough Syllabus Review] + [Past Question Practice] + [Time Management] = [Distinction Grade]',
      description: 'Formula for achieving excellence in catering examinations.'
    },
    workedExamples: [
      {
        problem: 'Review: If total sales revenue is ₦1,000,000 and total food cost is ₦350,000, calculate the food cost percentage and gross profit.',
        steps: [
          'Food Cost % = (Food Cost / Sales Revenue) × 100 = (350,000 / 1,000,000) × 100 = 35%.',
          'Gross Profit = Sales Revenue - Food Cost = ₦1,000,000 - ₦350,000 = ₦650,000.'
        ],
        answer: '35% food cost; ₦650,000 gross profit.'
      }
    ],
    keyPoints: [
      'Mastery of kitchen safety, hygiene, and HACCP is essential for all exams.',
      'Understand baking ratios, mother sauces, and Nigerian culinary staples.',
      'Read exam questions thoroughly and structure answers with clear headings and examples.'
    ],
    topicSummary: 'Comprehensive syllabus revision and examination preparation for WAEC and JAMB catering candidates.',
    practiceQuestions: [
      {
        question: 'Which of the following is the most effective defense against foodborne contamination in a kitchen?',
        options: ['Wearing expensive jewelry', 'Rigorous handwashing and temperature control', 'Cooking everything in a microwave', 'Ignoring cleaning schedules'],
        answer: 'Rigorous handwashing and temperature control',
        explanation: 'Proper hygiene and temperature control prevent nearly all bacterial outbreaks.'
      },
      {
        question: 'What is the primary function of a mirepoix in stocks and sauces?',
        options: ['To add vibrant green color', 'To provide aromatic vegetable flavor base', 'To thicken liquids like starch', 'To preserve meat for years'],
        answer: 'To provide aromatic vegetable flavor base',
        explanation: 'Mirepoix (onions, carrots, celery) provides the foundational aromatic flavor.'
      },
      {
        question: 'Which mother sauce uses milk thickened with white roux as its base?',
        options: ['Velouté', 'Espagnole', 'Béchamel', 'Hollandaise'],
        answer: 'Béchamel',
        explanation: 'Béchamel is milk thickened with a white roux.'
      },
      {
        question: 'What does the term "Al dente" mean when cooking pasta?',
        options: ['Cooked until soft and mushy', 'Firm to the bite', 'Served ice cold', 'Deep-fried in oil'],
        answer: 'Firm to the bite',
        explanation: 'Al dente describes pasta cooked so it remains firm when bitten.'
      },
      {
        question: 'What is the correct temperature range for commercial refrigeration?',
        options: ['-18°C', '1°C to 4°C', '50°C to 60°C', '100°C'],
        answer: '1°C to 4°C',
        explanation: 'Perishables must be stored between 1°C and 4°C in refrigerators.'
      },
      {
        question: 'What does BEO stand for in banquet and event catering?',
        options: ['Basic Equipment Order', 'Banquet Event Order', 'Beverage Excise Officer', 'Best Edible Option'],
        answer: 'Banquet Event Order',
        explanation: 'BEO is the master contract document for catering events.'
      }
    ]
  }
];
