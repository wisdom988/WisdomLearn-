import type {ExtraSubjectTopic} from '../../types';

export const CATERING_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-catering-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'First Term',
    order: 1,
    title: 'Introduction to Catering and Hospitality Industry',
    summary: 'Overview of commercial and domestic catering, scope of the hospitality industry, professional ethics, and career opportunities.',
    readMinutes: 12,
    definitions: [
      { term: 'Catering', meaning: 'The business or act of providing food and drink services to people at various functions or establishments.' },
      { term: 'Hospitality', meaning: 'The friendly and generous reception and entertainment of guests, visitors, or customers.' },
      { term: 'Commercial Catering', meaning: 'Food service operations established primarily to generate profit (hotels, restaurants, fast food).' },
      { term: 'Welfare Catering', meaning: 'Catering services provided by institutions (hospitals, schools, prisons) for social welfare without primary profit motive.' },
      { term: 'Brigade System', meaning: 'A hierarchical system of organization in commercial kitchens establishing clear roles and responsibilities.' }
    ],
    notes: [
      'The catering industry is a major pillar of global tourism and national economic growth.',
      'Professionalism in catering demands immaculate personal hygiene, punctuality, and culinary dedication.'
    ],
    sections: [
      {
        heading: 'Scope and Sectors of the Catering Industry',
        paragraphs: [
          'The catering industry is broadly classified into commercial catering and welfare (non-commercial) catering. Commercial caterers operate in competitive markets aiming for financial profit through restaurants, hotels, cruise ships, and catering events.',
          'Welfare catering focuses on nourishing specific communities such as school children, hospital patients, armed forces personnel, and industrial workers, funded either privately or publicly.'
        ]
      },
      {
        heading: 'Personal Qualities and Professional Ethics of a Caterer',
        paragraphs: [
          'A successful caterer must possess physical stamina, creativity, organizational ability, and rigorous personal hygiene. Professional ethics require honesty in financial dealings, respect for colleagues, strict adherence to food safety laws, and customer satisfaction priority.'
        ]
      }
    ],
    typesList: [
      { name: 'Hotel & Restaurant Catering', description: 'Providing luxurious or casual dining experiences to traveling guests and local diners.' },
      { name: 'Industrial Catering', description: 'Feeding factory workers, mining camps, and corporate office staff.' },
      { name: 'Outdoor/Event Catering', description: 'Preparing and serving meals at weddings, conferences, and festivals away from base kitchens.' },
      { name: 'Institutional Catering', description: 'Catering for schools, universities, hospitals, and correctional facilities.' }
    ],
    characteristics: [
      'High customer interaction requiring excellent communication skills.',
      'Strict time management and pressure handling during peak service hours.',
      'Interdisciplinary teamwork involving kitchen staff, servers, and management.'
    ],
    advantages: [
      'Abundant global employment and entrepreneurship opportunities.',
      'Creative fulfillment through recipe development and food presentation.',
      'Dynamic work environment with daily variety.'
    ],
    disadvantages: [
      'Extremely long and irregular working hours including weekends and holidays.',
      'Physically demanding tasks requiring prolonged standing and lifting heavy loads.',
      'High stress levels during rush periods and banquet preparations.'
    ],
    table: {
      title: 'Comparison of Commercial vs. Welfare Catering',
      headers: ['Feature', 'Commercial Catering', 'Welfare Catering'],
      rows: [
        ['Primary Objective', 'Profit maximization', 'Nutritional welfare & service'],
        ['Customer Base', 'General public / Tourists', 'Specific captive audience'],
        ['Menu Variety', 'Extensive, varied a la carte', 'Standardized, rotating cycles'],
        ['Pricing', 'Market competitive rates', 'Subsidized or free of charge']
      ]
    },
    diagram: {
      title: 'Kitchen Brigade Hierarchy',
      ascii:
        '   [Executive Chef / Head Chef]\n' +
        '              │\n' +
        '     [Sous Chef (Deputy)]\n' +
        '        ┌─────┴─────┐\n' +
        '     [Section Chefs (Chef de Partie)]\n' +
        '        │           │\n' +
        '     [Commis]    [Kitchen Assistants]',
      description: 'Standard hierarchical structure of professional kitchen brigade.'
    },
    workedExamples: [
      {
        problem: 'Calculate the gross profit percentage for a catering event if total food sales revenue is ₦500,000 and total cost of food sold is ₦180,000.',
        steps: [
          'Identify formula: Gross Profit = Sales Revenue - Cost of Goods Sold (COGS).',
          'Calculate Gross Profit: ₦500,000 - ₦180,000 = ₦320,000.',
          'Calculate Gross Profit Margin % = (Gross Profit / Sales Revenue) × 100.',
          'Substitute values: (320,000 / 500,000) × 100 = 64%.'
        ],
        answer: '₦320,000 (64% Gross Profit Margin).'
      }
    ],
    keyPoints: [
      'Catering is divided into commercial and welfare sectors.',
      'Personal hygiene and food safety are paramount in all food operations.',
      'Kitchen brigade system ensures organized and efficient food production.'
    ],
    topicSummary: 'An introduction to catering operations, industry sectors, professional ethics, and kitchen organization.',
    practiceQuestions: [
      {
        question: 'Which of the following is an example of commercial catering?',
        options: ['Hospital kitchen', 'School hostel cafeteria', 'Five-star hotel restaurant', 'Prison mess hall'],
        answer: 'Five-star hotel restaurant',
        explanation: 'Hotels operate primarily to generate financial profit.'
      },
      {
        question: 'The head of a professional kitchen brigade is called:',
        options: ['Sous Chef', 'Executive Chef', 'Commis', 'Saucier'],
        answer: 'Executive Chef',
        explanation: 'The Executive Chef oversees overall kitchen management and menu planning.'
      },
      {
        question: 'Welfare catering is primarily characterized by:',
        options: ['Maximizing luxury profits', 'Providing subsidized meals to specific communities', 'Operating exclusive night clubs', 'Running roadside fast-food chains'],
        answer: 'Providing subsidized meals to specific communities',
        explanation: 'Welfare catering serves institutions like hospitals and schools.'
      },
      {
        question: 'Which personal quality is least required for a caterer?',
        options: ['Good hygiene', 'Physical stamina', 'Aversion to teamwork', 'Creativity'],
        answer: 'Aversion to teamwork',
        explanation: 'Catering requires strong collaboration with kitchen and front-of-house teams.'
      },
      {
        question: 'What does COGS stand for in catering financial management?',
        options: ['Cost of Good Service', 'Cost of Goods Sold', 'Customer Order General System', 'Certified Organization of Gastronomy'],
        answer: 'Cost of Goods Sold',
        explanation: 'COGS measures the direct cost of ingredients used in production.'
      },
      {
        question: 'An advantage of working in commercial catering is:',
        options: ['Zero weekend shifts', 'Abundant entrepreneurship opportunities', 'Guaranteed static routine', 'Absence of customers'],
        answer: 'Abundant entrepreneurship opportunities',
        explanation: 'Catering offers vast pathways to establish independent food businesses.'
      }
    ]
  },
  {
    id: 'sss-catering-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'First Term',
    order: 2,
    title: 'Kitchen Safety, Hygiene and Sanitation',
    summary: 'Personal hygiene standards, food contamination vectors, kitchen safety equipment, fire prevention, and HACCP principles.',
    readMinutes: 14,
    definitions: [
      { term: 'Sanitation', meaning: 'The creation and maintenance of hygienic and healthy conditions for food handling.' },
      { term: 'Cross-Contamination', meaning: 'The transfer of harmful bacteria or allergens from one food surface or item to another.' },
      { term: 'HACCP', meaning: 'Hazard Analysis Critical Control Point; a systematic preventive approach to food safety.' },
      { term: 'Food Poisoning', meaning: 'Illness caused by consuming contaminated, spoiled, or toxic food.' },
      { term: 'Pathogen', meaning: 'A bacterium, virus, or other microorganism that can cause disease.' }
    ],
    notes: [
      'Food safety is the absolute priority of every food handler to protect consumers from illness.',
      'Regular handwashing and correct temperature control prevent 90% of kitchen foodborne outbreaks.'
    ],
    sections: [
      {
        heading: 'Personal and Kitchen Hygiene Standards',
        paragraphs: [
          'Food handlers must wear clean uniforms, hairnets or caps, sensible closed shoes, and aprons. Hands must be thoroughly washed with soap and hot water before handling food, after handling raw meat, and after using restrooms.',
          'Open cuts or sores must be covered with waterproof brightly colored bandages. Smoking, coughing over food, and wearing loose jewelry in the kitchen are strictly prohibited.'
        ]
      },
      {
        heading: 'Causes and Prevention of Food Contamination',
        paragraphs: [
          'Contamination can be biological (bacteria, fungi, viruses), chemical (cleaning agents, pesticides), or physical (glass, hair, metal shards). Cross-contamination often happens when using the same cutting board for raw poultry and ready-to-eat vegetables without sanitizing.',
          'Temperature danger zone (5°C to 60°C) is where bacteria multiply rapidly. Foods must be kept refrigerated below 4°C or held piping hot above 65°C.'
        ]
      }
    ],
    typesList: [
      { name: 'Biological Contamination', description: 'Salmonella, E. coli, Staphylococci transmitted via poor hygiene or undercooking.' },
      { name: 'Chemical Contamination', description: 'Accidental mixing of sanitizers, insecticides, or heavy metals with food.' },
      { name: 'Physical Contamination', description: 'Foreign objects like fingernails, jewelry fragments, or packaging material falling into food.' }
    ],
    characteristics: [
      'Proactive hygiene protocols enforced across all food preparation stages.',
      'Routine sanitization of work surfaces, utensils, and equipment.',
      'Strict adherence to safe food temperature thresholds.'
    ],
    advantages: [
      'Eliminates outbreaks of foodborne illnesses.',
      'Protects business reputation and complies with public health laws.',
      'Ensures longer shelf life and optimal quality of food items.'
    ],
    disadvantages: [
      'Requires continuous monitoring and rigorous discipline among staff.',
      'Adds time and material costs for sanitizing agents and protective gear.'
    ],
    table: {
      title: 'Cutting Board Color Coding for Food Safety',
      headers: ['Color', 'Food Category', 'Prevention Purpose'],
      rows: [
        ['Red', 'Raw Meat', 'Prevents meat juice cross-contamination'],
        ['Yellow', 'Raw Poultry', 'Isolates high-risk campylobacter bacteria'],
        ['Blue', 'Raw Fish & Seafood', 'Separates seafood allergens and odors'],
        ['Green', 'Salads & Fruit', 'Ensures ready-to-eat vegetables stay germ-free']
      ]
    },
    diagram: {
      title: 'The Temperature Danger Zone',
      ascii:
        '   +---------------------------------------+\n' +
        '   | 100°C : Boiling Point (Kills Bacteria)| \n' +
        '   +---------------------------------------+\n' +
        '   |  65°C : Hot Holding Safe Minimum      |\n' +
        '   +=======================================+\n' +
        '   |  60°C \n' +
        '   |       TEMERATURE DANGER ZONE          |\n' +
        '   |       (Rapid Bacterial Growth)        |\n' +
        '   |   5°C \n' +
        '   +=======================================+\n' +
        '   |   4°C : Refrigeration Safe Maximum    |\n' +
        '   +---------------------------------------+\n' +
        '   | -18°C : Freezer Storage               |\n' +
        '   +---------------------------------------+',
      description: 'Temperature ranges for safe storage vs rapid bacterial multiplication.'
    },
    workedExamples: [
      {
        problem: 'A refrigerator holding raw chicken must be kept at or below what maximum temperature to prevent rapid bacterial growth?',
        steps: [
          'Recall safe refrigeration temperature limits for perishable proteins.',
          'The danger zone begins above 5°C.',
          'Refrigerators should operate between 1°C and 4°C.'
        ],
        answer: '4°C (or 40°F).'
      }
    ],
    keyPoints: [
      'Handwashing is the single most effective defense against food contamination.',
      'Keep perishable foods out of the Temperature Danger Zone (5°C - 60°C).',
      'Use color-coded cutting boards to prevent cross-contamination.'
    ],
    topicSummary: 'Essential safety practices, hygiene regulations, contamination prevention, and HACCP standards in catering.',
    practiceQuestions: [
      {
        question: 'What is the temperature range known as the Temperature Danger Zone?',
        options: ['0°C to 10°C', '5°C to 60°C', '70°C to 100°C', '-18°C to 0°C'],
        answer: '5°C to 60°C',
        explanation: 'Bacteria multiply most rapidly in temperatures between 5°C and 60°C.'
      },
      {
        question: 'Which cutting board color is universally assigned to raw poultry?',
        options: ['Green', 'Blue', 'Yellow', 'White'],
        answer: 'Yellow',
        explanation: 'Yellow boards are designated for raw poultry to prevent salmonella contamination.'
      },
      {
        question: 'Cross-contamination refers to:',
        options: ['Cooking food at high heat', 'Transferring bacteria from raw to ready-to-eat food', 'Freezing vegetables rapidly', 'Weighing ingredients accurately'],
        answer: 'Transferring bacteria from raw to ready-to-eat food',
        explanation: 'Cross-contamination spreads pathogens between foods.'
      },
      {
        question: 'What does HACCP stand for in food safety?',
        options: ['Hospital Accident Control and Care Protocol', 'Hazard Analysis Critical Control Point', 'Highest Approved Culinary Cleaning Practice', 'Hygiene And Clean Cooking Program'],
        answer: 'Hazard Analysis Critical Control Point',
        explanation: 'HACCP is a structured food safety management framework.'
      },
      {
        question: 'An open cut on a kitchen worker’s finger should be covered with:',
        options: ['A dirty cloth', 'A waterproof brightly colored bandage', 'Nothing if it is small', 'Paper tape'],
        answer: 'A waterproof brightly colored bandage',
        explanation: 'Waterproof bandages prevent blood or bacterial transfer to food and are visible if they fall off.'
      },
      {
        question: 'Which of the following is a physical contaminant?',
        options: ['Salmonella bacteria', 'Bleach residue', 'A piece of broken glass', 'Botulinum toxin'],
        answer: 'A piece of broken glass',
        explanation: 'Glass, hair, and metal are physical contaminants.'
      }
    ]
  },
  {
    id: 'sss-catering-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'First Term',
    order: 3,
    title: 'Kitchen Equipment and Utensils: Identification and Care',
    summary: 'Classification of heavy-duty equipment, small tools, knives, cleaning methods, and preventive maintenance.',
    readMinutes: 12,
    definitions: [
      { term: 'Heavy Equipment', meaning: 'Large stationary appliances used in professional kitchens (ranges, ovens, refrigerators, mixers).' },
      { term: 'Utensils', meaning: 'Handheld tools and implements used for food preparation (whisks, spatulas, peelers).' },
      { term: 'Chef’s Knife', meaning: 'A versatile all-purpose cutting tool with an 8 to 10-inch blade used for slicing, chopping, and dicing.' },
      { term: 'Mise en Place', meaning: 'French culinary term meaning "everything in its place" before cooking begins.' },
      { term: 'Sanitization', meaning: 'Reducing microorganisms to safe public health levels using heat or chemical solutions.' }
    ],
    notes: [
      'Proper maintenance and sharpening of kitchen knives ensure safety and precision.',
      'Electrical equipment must be handled with dry hands and serviced regularly by qualified electricians.'
    ],
    sections: [
      {
        heading: 'Classification of Kitchen Tools and Equipment',
        paragraphs: [
          'Kitchen equipment is categorized into heavy equipment (cooking ranges, steam cookers, deep fat fryers, refrigerators), mechanical equipment (food processors, slicers, dough mixers), and small utensils (knives, whisks, ladles, palette knives).',
          'Every tool has a specific purpose. Using a chef’s knife to pry open cans or chop bones ruins the blade and risks injury.'
        ]
      },
      {
        heading: 'Care, Maintenance and Storage',
        paragraphs: [
          'Knives should be washed by hand in warm soapy water (never left soaking in sinks where blades can cut unsuspecting staff) and stored in knife blocks or magnetic racks. Cutting boards must be sanitized after every use.',
          'Mechanical equipment must be unplugged before dismantling and cleaning. Regular greasing of moving parts extends lifespan.'
        ]
      }
    ],
    typesList: [
      { name: 'Cutting Tools', description: 'Chef’s knife, paring knife, bread knife, boning knife, vegetable peeler.' },
      { name: 'Measuring Tools', description: 'Liquid measuring cups, dry measuring cups, weighing scales, thermometers.' },
      { name: 'Cooking Vessels', description: 'Saucepans, frying pans (skillets), stockpots, roasting pans, double boilers.' }
    ],
    characteristics: [
      'Constructed from durable, food-grade materials like stainless steel and heavy aluminum.',
      'Designed for ergonomic handling and ease of cleaning.',
      'Heat-resistant handles for safety during hot cooking processes.'
    ],
    advantages: [
      'Increases kitchen productivity and consistency.',
      'Ensures precise cuts and accurate ingredient proportions.',
      'Reduces physical strain on culinary staff.'
    ],
    disadvantages: [
      'High initial capital investment for commercial-grade equipment.',
      'Requires routine maintenance and professional repairs.'
    ],
    table: {
      title: 'Common Kitchen Knives and Uses',
      headers: ['Knife Type', 'Blade Length', 'Primary Kitchen Use'],
      rows: [
        ['Chef’s Knife', '20 - 25 cm', 'General chopping, slicing, and dicing vegetables and meat'],
        ['Paring Knife', '7 - 10 cm', 'Intricate peeling, coring, and trimming fruits and vegetables'],
        ['Boning Knife', '12 - 15 cm', 'Separating meat from bones and trimming fat'],
        ['Bread Knife', '20 - 30 cm', 'Slicing crusty bread and soft cakes without crushing']
      ]
    },
    diagram: {
      title: 'Parts of a Chef’s Knife',
      ascii:
        '   Tip ──► ╭───────────\n' +
        '           │           \\___ Spine\n' +
        '   Edge ──►╰───────────────┐\n' +
        '                           ├─ Bolster\n' +
        '                           │  Handle ──► [======]\n' +
        '                           └───────────┘\n' +
        '                                     Pommel',
      description: 'Anatomy of a professional chef’s knife.'
    },
    workedExamples: [
      {
        problem: 'If a commercial electric oven consumes 4 kW of power and operates for 3 hours during baking, calculate total energy consumed in kilowatt-hours (kWh).',
        steps: [
          'Identify formula: Energy (kWh) = Power (kW) × Time (hours).',
          'Substitute values: Power = 4 kW, Time = 3 hours.',
          'Energy = 4 × 3 = 12 kWh.'
        ],
        answer: '12 kWh.'
      }
    ],
    keyPoints: [
      'Maintain sharp knives to ensure safety and precision cuts.',
      'Clean and sanitize all utensils immediately after use.',
      'Never leave knives soaking in sinks.'
    ],
    topicSummary: 'Identification, usage, maintenance, and safety rules for professional kitchen equipment and hand tools.',
    practiceQuestions: [
      {
        question: 'Which knife is best suited for peeling potatoes and apples?',
        options: ['Boning knife', 'Paring knife', 'Bread knife', 'Cleaver'],
        answer: 'Paring knife',
        explanation: 'Paring knives have short blades ideal for intricate peeling and trimming.'
      },
      {
        question: 'What does the French term "Mise en place" mean?',
        options: ['Cooking at high speed', 'Everything in its place before cooking', 'Cleaning up after service', 'Mixing flour and water'],
        answer: 'Everything in its place before cooking',
        explanation: 'Mise en place refers to organizing ingredients and tools before starting preparation.'
      },
      {
        question: 'Why should knives never be left soaking in a sink of water?',
        options: ['They will rust instantly', 'Someone might reach in and get cut', 'Water ruins the metal temper', 'It makes the water dirty'],
        answer: 'Someone might reach in and get cut',
        explanation: 'Hidden knives in soapy water pose severe laceration hazards.'
      },
      {
        question: 'Which material is preferred for professional kitchen sinks and prep tables?',
        options: ['Untreated wood', 'Stainless steel', 'Plaster', 'Soft plastic'],
        answer: 'Stainless steel',
        explanation: 'Stainless steel is durable, non-porous, corrosion-resistant, and easy to sanitize.'
      },
      {
        question: 'A bread knife is characterized by having a:',
        options: ['Straight razor-sharp edge', 'Serrated (toothed) edge', 'Flexible curved tip', 'Heavy square cleaver blade'],
        answer: 'Serrated (toothed) edge',
        explanation: 'Serrated edges slice through crusty bread without squashing the soft interior.'
      },
      {
        question: 'What is the purpose of a knife bolster?',
        options: ['To decorate the handle', 'To provide balance and protect fingers from slipping onto the blade', 'To make the knife lighter', 'To sharpen the edge automatically'],
        answer: 'To provide balance and protect fingers from slipping onto the blade',
        explanation: 'The bolster adds weight for balance and acts as a finger guard.'
      }
    ]
  },
  {
    id: 'sss-catering-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'First Term',
    order: 4,
    title: 'Basic Culinary Terms and Methods of Cooking',
    summary: 'Dry heat, moist heat, and combination cooking methods, along with fundamental culinary terminology.',
    readMinutes: 14,
    definitions: [
      { term: 'Culinary', meaning: 'Of or relating to cooking or the kitchen.' },
      { term: 'Braising', meaning: 'A combination cooking method using searing followed by slow simmering in a covered pot with liquid.' },
      { term: 'Blanching', meaning: 'Plunging food briefly into boiling water and then into ice water to stop cooking.' },
      { term: 'Sautéeing', meaning: 'Cooking food quickly in a small amount of hot fat in a shallow pan.' },
      { term: 'Poaching', meaning: 'Cooking delicate food gently in simmering liquid just below boiling point (71°C - 82°C).' }
    ],
    notes: [
      'Different foods require specific cooking methods to maximize flavor, texture, and nutrient retention.',
      'Understanding heat transfer (conduction, convection, radiation) is fundamental to cooking science.'
    ],
    sections: [
      {
        heading: 'Classification of Cooking Methods',
        paragraphs: [
          'Cooking methods are divided into dry heat cooking (roasting, baking, grilling, frying, sautéeing), moist heat cooking (boiling, poaching, steaming, stewing), and combination cooking (braising, pot-roasting).',
          'Dry heat methods utilize air or fat, developing rich caramelized crusts. Moist heat methods use water or steam, resulting in tender, succulent textures without browning.'
        ]
      },
      {
        heading: 'Fundamental Culinary Terms',
        paragraphs: [
          'Students must master terms such as julienne (matchstick vegetable cuts), brunoise (fine dice), chiffonade (shredded leafy greens), reduction (boiling liquid down to thicken), and deglazing (loosening food particles from pan bottom with liquid).'
        ]
      }
    ],
    typesList: [
      { name: 'Dry Heat Cooking', description: 'Roasting, grilling, baking, deep-frying, pan-frying.' },
      { name: 'Moist Heat Cooking', description: 'Boiling, steaming, poaching, simmering.' },
      { name: 'Combination Cooking', description: 'Braising and stewing combining searing and moist simmering.' }
    ],
    characteristics: [
      'Transforms raw, indigestible ingredients into palatable, safe dishes.',
      'Kills harmful microorganisms through thermal destruction.',
      'Enhances aromas, colors, and textures.'
    ],
    advantages: [
      'Improves food digestibility and palatability.',
      'Extends shelf life of perishable items.',
      'Provides infinite variety in culinary presentation.'
    ],
    disadvantages: [
      'Improper cooking times can destroy heat-sensitive vitamins (Vitamin C, B complex).',
      'Excessive frying can add unwanted dietary fats.'
    ],
    table: {
      title: 'Culinary Vegetable Cut Dimensions',
      headers: ['Cut Name', 'Dimensions / Description', 'Common Usage'],
      rows: [
        ['Julienne', '3mm × 3mm × 4cm (matchsticks)', 'Garnishes, stir-fries, coleslaw'],
        ['Brunoise', '3mm cube (dice from julienne)', 'Soups, sauces, fine garnishes'],
        ['Macedoine', '8mm cube', 'Fruit salads, vegetable medleys'],
        ['Chiffonade', 'Fine ribbons of leafy greens', 'Herb garnishes, shredded cabbage']
      ]
    },
    diagram: {
      title: 'Heat Transfer Methods in Cooking',
      ascii:
        '   Conduction: [Pan on burner directly touching heat]\n' +
        '   Convection: [Hot air/water circulating in oven or pot]\n' +
        '   Radiation:  [Infrared heat waves from grill or broiler]',
      description: 'Primary physical mechanisms of heat transfer in food preparation.'
    },
    workedExamples: [
      {
        problem: 'Convert water boiling temperature from Celsius to Fahrenheit if Celsius is 100°C.',
        steps: [
          'Identify formula: °F = (°C × 9/5) + 32.',
          'Substitute °C = 100.',
          'Calculate: (100 × 9/5) = 180.',
          'Add 32: 180 + 32 = 212°F.'
        ],
        answer: '212°F.'
      }
    ],
    keyPoints: [
      'Cooking methods are categorized into dry heat, moist heat, and combination.',
      'Knife cuts like julienne and brunoise ensure uniform cooking and professional appearance.',
      'Temperature control prevents burning and nutrient loss.'
    ],
    topicSummary: 'Comprehensive overview of culinary heat transfer methods, knife cuts, and terminology.',
    practiceQuestions: [
      {
        question: 'Which cooking method involves cooking food submerged in hot oil?',
        options: ['Poaching', 'Deep-frying', 'Steaming', 'Braising'],
        answer: 'Deep-frying',
        explanation: 'Deep-frying cooks food by completely immersing it in hot oil.'
      },
      {
        question: 'A julienne cut produces vegetable pieces resembling:',
        options: ['Cubes', 'Matchsticks', 'Rings', 'Slices'],
        answer: 'Matchsticks',
        explanation: 'Julienne is a fine matchstick cut measuring roughly 3mm × 3mm × 4cm.'
      },
      {
        question: 'Braising is best described as:',
        options: ['Boiling in plain water', 'Searing followed by slow simmering in covered liquid', 'Frying in shallow oil', 'Baking in a dry oven'],
        answer: 'Searing followed by slow simmering in covered liquid',
        explanation: 'Braising combines dry heat browning with moist heat simmering.'
      },
      {
        question: 'What is the temperature range for poaching?',
        options: ['100°C and above', '71°C - 82°C', '40°C - 50°C', 'Zero degrees'],
        answer: '71°C - 82°C',
        explanation: 'Poaching occurs gently just below simmering point.'
      },
      {
        question: 'Deglazing a pan involves:',
        options: ['Scraping off the pan coating', 'Adding liquid to dissolve cooked food particles stuck to the bottom', 'Freezing the pan quickly', 'Washing with soap'],
        answer: 'Adding liquid to dissolve cooked food particles stuck to the bottom',
        explanation: 'Deglazing releases flavorful browned bits (fond) to create sauces.'
      },
      {
        question: 'Which cut is a 3mm cube derived from julienne?',
        options: ['Macedoine', 'Brunoise', 'Chiffonade', 'Jardiniere'],
        answer: 'Brunoise',
        explanation: 'Brunoise is a fine cube cut made from julienne strips.'
      }
    ]
  },
  {
    id: 'sss-catering-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'First Term',
    order: 5,
    title: 'Stocks, Soups and Sauces',
    summary: 'Classification of stocks, thickening agents (roux, slurries), clear and thick soups, and grand sauces (mother sauces).',
    readMinutes: 14,
    definitions: [
      { term: 'Stock', meaning: 'A flavorful liquid extracted by simmering bones, vegetables, and aromatics in water.' },
      { term: 'Mother Sauce', meaning: 'One of five foundational sauces in classical cuisine from which derivative sauces are made.' },
      { term: 'Roux', meaning: 'A cooked mixture of equal parts flour and fat used to thicken sauces and soups.' },
      { term: 'Consommé', meaning: 'A rich, perfectly clarified clear soup.' },
      { term: 'Velouté', meaning: 'A mother sauce made from white stock thickened with a blond roux.' }
    ],
    notes: [
      'Stocks form the foundational flavor base of professional soups and sauces.',
      'A correct roux must be cooked to the desired stage (white, blond, or brown) before adding liquid to prevent raw flour taste.'
    ],
    sections: [
      {
        heading: 'Preparation and Types of Stocks',
        paragraphs: [
          'Stocks are classified into white stock (made from unroasted bones, mirepoix, and bouquet garni), brown stock (made from roasted bones and caramelized mirepoix), fish fumet, and vegetable stock.',
          'Mirepoix is a aromatic vegetable combination of 2 parts onions, 1 part carrots, and 1 part celery.'
        ]
      },
      {
        heading: 'The Five Classical Mother Sauces',
        paragraphs: [
          'Escoffier established five French mother sauces: Béchamel (milk + white roux), Velouté (white stock + blond roux), Espagnole (brown stock + brown roux), Tomato (tomatoes + aromatics + stock), and Hollandaise (egg yolks + clarified butter + acid).'
        ]
      }
    ],
    typesList: [
      { name: 'Béchamel', description: 'Milk thickened with white roux, seasoned with onion piquet and nutmeg.' },
      { name: 'Velouté', description: 'White stock ( veal, chicken, or fish) thickened with blond roux.' },
      { name: 'Espagnole', description: 'Rich brown stock thickened with brown roux and tomato puree.' },
      { name: 'Tomato Sauce', description: 'Tomatoes simmered with pork, vegetables, and herbs.' },
      { name: 'Hollandaise', description: 'Warm emulsion of egg yolks, clarified butter, and lemon juice.' }
    ],
    characteristics: [
      'Smooth velvety textures without lumps.',
      'Balanced flavor profiles complementing accompanying dishes.',
      'Glossy appearance and correct coating consistency (nappe).'
    ],
    advantages: [
      'Enhances flavors and moisture of main dishes.',
      'Utilizes kitchen trim and bones efficiently.',
      'Versatile foundation for numerous derivative sauces.'
    ],
    disadvantages: [
      'Requires time and patience to simmer stocks and avoid scorching sauces.',
      'Dairy-based sauces can curdle if overheated.'
    ],
    table: {
      title: 'The Five Classical Mother Sauces Summary',
      headers: ['Mother Sauce', 'Liquid Base', 'Thickening Agent', 'Derivative Example'],
      rows: [
        ['Béchamel', 'Milk', 'White Roux', 'Mornay Sauce (with cheese)'],
        ['Velouté', 'White Stock (Chicken/Veal/Fish)', 'Blond Roux', 'Supreme Sauce'],
        ['Espagnole', 'Brown Stock', 'Brown Roux', 'Demi-Glace'],
        ['Tomato', 'Tomatoes + Stock', 'Reduction / Roux', 'Marinara / Creole Sauce'],
        ['Hollandaise', 'Clarified Butter', 'Egg Yolks (Emulsion)', 'Béarnaise Sauce']
      ]
    },
    diagram: {
      title: 'Stages of Roux Cooking',
      ascii:
        '   White Roux ──► [Cooked 2-3 mins, pale color, no browning]\n' +
        '   Blond Roux ──► [Cooked 5-6 mins, golden sandy hue]\n' +
        '   Brown Roux ──► [Cooked 10-15 mins, nutty aroma, deep amber]',
      description: 'Color and cooking time stages of flour and fat roux.'
    },
    workedExamples: [
      {
        problem: 'If a recipe requires 50g of butter to make a roux, how many grams of flour should be added according to standard classical proportions (equal parts)?',
        steps: [
          'Recall standard roux ratio: Equal parts fat and flour by weight (1:1).',
          'Butter weight = 50g.',
          'Therefore, flour weight = 50g.'
        ],
        answer: '50g of flour.'
      }
    ],
    keyPoints: [
      'Mirepoix consists of onions, carrots, and celery in a 2:1:1 ratio.',
      'There are five classical mother sauces in culinary arts.',
      'Roux must be cooked properly to eliminate raw starch taste.'
    ],
    topicSummary: 'Mastery of stocks, mirepoix, thickening agents, and the five classical mother sauces.',
    practiceQuestions: [
      {
        question: 'What is the standard ratio of vegetables in a mirepoix?',
        options: ['1 part onion, 2 parts carrot, 1 part celery', '2 parts onion, 1 part carrot, 1 part celery', 'Equal parts all vegetables', '3 parts onion, 3 parts carrot, 1 part celery'],
        answer: '2 parts onion, 1 part carrot, 1 part celery',
        explanation: 'Mirepoix is traditionally 2 parts onion, 1 part carrot, and 1 part celery.'
      },
      {
        question: 'Which of the following is a classical mother sauce?',
        options: ['Mayonnaise', 'Béchamel', 'Barbecue sauce', 'Vinaigrette'],
        answer: 'Béchamel',
        explanation: 'Béchamel is one of the five French mother sauces.'
      },
      {
        question: 'What is a roux composed of?',
        options: ['Equal parts flour and fat', 'Water and cornstarch', 'Milk and butter', 'Egg yolks and oil'],
        answer: 'Equal parts flour and fat',
        explanation: 'Roux is a cooked blend of equal parts flour and fat by weight.'
      },
      {
        question: 'Hollandaise sauce is thickened primarily by:',
        options: ['Brown roux', 'Cornstarch slurry', 'Egg yolk emulsion', 'Bread crumbs'],
        answer: 'Egg yolk emulsion',
        explanation: 'Hollandaise is an emulsion stabilized by egg yolks and warm butter.'
      },
      {
        question: 'Which stock is made from unroasted bones and white mirepoix?',
        options: ['Brown stock', 'White stock', 'Fish fumet', 'Game stock'],
        answer: 'White stock',
        explanation: 'White stock uses raw bones simmered without browning.'
      },
      {
        question: 'What is a consommé?',
        options: ['A thick creamy soup', 'A clarified clear soup', 'A spicy vegetable stew', 'A cold fruit soup'],
        answer: 'A clarified clear soup',
        explanation: 'Consommé is a rich, perfectly clear broth clarified with egg whites.'
      }
    ]
  },
  {
    id: 'sss-catering-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'First Term',
    order: 6,
    title: 'Cereals, Grains and Pasta Cookery',
    summary: 'Structure of cereal grains, rice varieties, milling, pasta types, and principles of starch cookery.',
    readMinutes: 12,
    definitions: [
      { term: 'Endosperm', meaning: 'The starchy central portion of a cereal grain containing mostly carbohydrates and protein.' },
      { term: 'Gelatinization', meaning: 'The swelling and thickening of starch granules when heated in the presence of water.' },
      { term: 'Al Dente', meaning: 'Italian term meaning "to the tooth," describing pasta cooked so it is firm to the bite.' },
      { term: 'Semolina', meaning: 'Coarse flour milled from hard durum wheat used to make quality pasta.' },
      { term: 'Gluten', meaning: 'A network of proteins giving elasticity and structure to dough.' }
    ],
    notes: [
      'Rice and grains are dietary staples providing essential energy worldwide.',
      'Overcooking pasta causes it to become mushy and lose structural integrity.'
    ],
    sections: [
      {
        heading: 'Structure of Cereal Grains and Milling',
        paragraphs: [
          'A cereal grain consists of three main parts: the bran (outer protective layer rich in fiber and minerals), the germ (embryo rich in vitamins and oils), and the endosperm (starchy food store).',
          'Milling separates these layers. Refined grains retain mostly the endosperm, whereas whole grains retain bran and germ.'
        ]
      },
      {
        heading: 'Pasta Cookery and Starch Gelatinization',
        paragraphs: [
          'Pasta should be boiled in a large volume of salted water (about 1 liter per 100g of pasta). Rapid boiling prevents sticking. Cooking to al dente ensures optimal texture and low glycemic impact.',
          'Starch gelatinization occurs when starch granules absorb water upon heating, thickening liquids and softening grains.'
        ]
      }
    ],
    typesList: [
      { name: 'Rice Varieties', description: 'Long-grain (fluffy), short-grain (sticky/risotto), basmati (aromatic), brown (whole grain).' },
      { name: 'Pasta Shapes', description: 'Spaghetti, macaroni, penne, fusilli, lasagna sheets.' },
      { name: 'Other Grains', description: 'Maize (corn), millet, sorghum, oats, barley, wheat.' }
    ],
    characteristics: [
      'High carbohydrate content supplying sustained dietary energy.',
      'Versatile absorption of flavors from sauces and broths.',
      'Long ambient shelf life when stored dry.'
    ],
    advantages: [
      'Affordable and accessible energy source for mass catering.',
      'Easy to store, portion, and cook in large quantities.',
      'Complements almost all proteins and vegetables.'
    ],
    disadvantages: [
      'Refined grains lack fiber and certain B vitamins unless fortified.',
      'Starchy items burn or stick easily if left unattended during boiling.'
    ],
    table: {
      title: 'Comparison of Rice Varieties and Cooking Ratios',
      headers: ['Rice Variety', 'Grain Length', 'Water Ratio (Rice : Water)', 'Ideal Culinary Use'],
      rows: [
        ['Basmati', 'Long & Slender', '1 : 2', 'Jollof rice, fried rice, pilaf'],
        ['Short-Grain', 'Short & Plump', '1 : 2.5', 'Sushi, pudding, sticky dishes'],
        ['Brown Rice', 'Whole Grain', '1 : 3', 'Health bowls, fiber-rich diets'],
        ['Local Nigerian Rice', 'Medium / Mixed', '1 : 2.2', 'Traditional stews and local dishes']
      ]
    },
    diagram: {
      title: 'Anatomy of a Cereal Grain',
      ascii:
        '   ┌───────────────────────────────┐\n' +
        '   │ [Bran Outer Layer - Fiber]    │\n' +
        '   │   ┌───────────────────────┐   │\n' +
        '   │   │ [Endosperm - Starch]  │   │\n' +
        '   │   │   ┌───────────────┐   │   │\n' +
        '   │   │   │ [Germ - Oils] │   │   │\n' +
        '   │   │   └───────────────┘   │   │\n' +
        '   │   └───────────────────────┘   │\n' +
        '   └───────────────────────────────┘',
      description: 'Cross-section of a cereal grain showing bran, endosperm, and germ.'
    },
    workedExamples: [
      {
        problem: 'If 250g of dry pasta is cooked and absorbs water, weighing 625g cooked, calculate the percentage weight increase.',
        steps: [
          'Find weight increase: Cooked weight - Dry weight = 625g - 250g = 375g.',
          'Calculate percentage increase: (Weight Increase / Dry Weight) × 100.',
          'Substitute values: (375 / 250) × 100 = 150%.'
        ],
        answer: '150% weight increase.'
      }
    ],
    keyPoints: [
      'Grains consist of bran, germ, and endosperm.',
      'Al dente means pasta is cooked firm to the bite.',
      'Starch gelatinizes when heated in water.'
    ],
    topicSummary: 'Understanding cereal grain structure, rice varieties, pasta cookery, and starch science.',
    practiceQuestions: [
      {
        question: 'What does the Italian term "Al dente" mean in pasta cookery?',
        options: ['Cooked until very mushy', 'Firm to the bite', 'Served cold with ice', 'Fried in olive oil'],
        answer: 'Firm to the bite',
        explanation: 'Al dente indicates pasta cooked so it offers slight resistance when bitten.'
      },
      {
        question: 'Which part of the cereal grain is richest in dietary fiber?',
        options: ['Endosperm', 'Bran', 'Germ', 'Starch core'],
        answer: 'Bran',
        explanation: 'The outer bran layer contains the highest concentration of dietary fiber.'
      },
      {
        question: 'What is the primary ingredient in high-quality Italian pasta?',
        options: ['Cassava flour', 'Durum wheat semolina', 'White yam flour', 'Rice starch'],
        answer: 'Durum wheat semolina',
        explanation: 'Durum wheat semolina provides the strong gluten structure required for quality pasta.'
      },
      {
        question: 'The swelling of starch granules when heated with water is called:',
        options: ['Fermentation', 'Gelatinization', 'Caramelization', 'Emulsification'],
        answer: 'Gelatinization',
        explanation: 'Gelatinization is the swelling of starch molecules in hot water.'
      },
      {
        question: 'Which rice variety is known for long grains and aromatic fragrance?',
        options: ['Short-grain sticky rice', 'Basmati rice', 'Brokentype rice', 'Glutinous rice'],
        answer: 'Basmati rice',
        explanation: 'Basmati rice is renowned for its slender grains and distinctive fragrance.'
      },
      {
        question: 'Why is pasta boiled in a large volume of water?',
        options: ['To make the water boil faster', 'To prevent pieces from sticking together as starch is released', 'To cool the kitchen down', 'To add extra sodium'],
        answer: 'To prevent pieces from sticking together as starch is released',
        explanation: 'Plenty of boiling water dilutes released starches so pasta does not clump.'
      }
    ]
  },
  {
    id: 'sss-catering-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'First Term',
    order: 7,
    title: 'Vegetables and Fruits Cookery',
    summary: 'Classification of vegetables and fruits, plant pigments, nutrient retention, enzymatic browning, and cooking methods.',
    readMinutes: 14,
    definitions: [
      { term: 'Chlorophyll', meaning: 'The green pigment in plants responsible for photosynthesis, sensitive to acid.' },
      { term: 'Carotenoid', meaning: 'Yellow, orange, and red plant pigments stable in heat and acids.' },
      { term: 'Flavonoid', meaning: 'Water-soluble red, blue, and white plant pigments (anthocyanins and anthoxanthins).' },
      { term: 'Enzymatic Browning', meaning: 'The browning of cut fruits and vegetables caused by polyphenol oxidase enzyme reacting with oxygen.' },
      { term: 'Mirepoix', meaning: 'Aromatic vegetable blend of onions, carrots, and celery.' }
    ],
    notes: [
      'Vegetables add essential vitamins, minerals, fiber, color, and texture to menus.',
      'Overcooking green vegetables in acidic water turns them drab olive-green.'
    ],
    sections: [
      {
        heading: 'Classification and Plant Pigments',
        paragraphs: [
          'Vegetables are classified by parts eaten: roots (carrot), tubers (yam), bulbs (onion), stems (celery), leaves (spinach), flowers (cauliflower), fruits (tomato, pepper), and seeds (peas, beans).',
          'Plant colors depend on pigments. Chlorophyll (green) turns olive-brown in acid; carotenoids (yellow/orange) are stable; anthocyanins (red/purple) turn bright red in acid and blue/green in alkali.'
        ]
      },
      {
        heading: 'Prevention of Enzymatic Browning and Nutrient Loss',
        paragraphs: [
          'When apples, yams, or potatoes are peeled and cut, enzymes react with air, causing browning. This is prevented by dipping in acidulated water (lemon juice/citric acid), ascorbic acid, or blanching.',
          'To retain water-soluble vitamins (Vitamin C and B), vegetables should be cooked in minimal water for the shortest possible time.'
        ]
      }
    ],
    typesList: [
      { name: 'Root & Tuber Vegetables', description: 'Yam, cassava, sweet potato, carrot, beetroot, turnip.' },
      { name: 'Leafy Green Vegetables', description: 'Spinach, fluted pumpkin (ugu), bitter leaf, cabbage, lettuce.' },
      { name: 'Fruit Vegetables', description: 'Tomato, garden egg, bell pepper, cucumber, okra.' },
      { name: 'Citrus & Pome Fruits', description: 'Oranges, lemons, apples, pears.' }
    ],
    characteristics: [
      'High water content and rich in dietary fiber and micronutrients.',
      'Perishable nature requiring proper cool storage.',
      'Vibrant natural colors enhancing culinary appeal.'
    ],
    advantages: [
      'Promotes digestive health and prevents chronic diseases.',
      'Provides visual beauty and textural contrast in meals.',
      'Versatile for raw salads, soups, and side dishes.'
    ],
    disadvantages: [
      'Rapid spoilage and wilting if left at room temperature.',
      'Nutrient leaching if boiled in excessive water.'
    ],
    table: {
      title: 'Plant Pigments and Chemical Behavior',
      headers: ['Pigment Class', 'Color', 'Effect of Acid', 'Effect of Alkali'],
      rows: [
        ['Chlorophyll', 'Green', 'Turns olive-brown (pheophytin)', 'Bright green (mushy texture)'],
        ['Carotenoid', 'Yellow / Orange', 'Stable', 'Stable'],
        ['Anthocyanin', 'Red / Purple', 'Brightens to red', 'Turns blue / green'],
        ['Anthoxanthin', 'White / Pale', 'Stays white', 'Turns yellow']
      ]
    },
    diagram: {
      title: 'Enzymatic Browning Reaction',
      ascii:
        '   [Cut Fruit / Vegetable] + [Oxygen (O₂)]\n' +
        '                   │\n' +
        '     [Enzyme: Polyphenol Oxidase]\n' +
        '                   ▼\n' +
        '   [Melanin Pigments ──► Brown Discoloration]',
      description: 'Chemical pathway of enzymatic browning when produce is exposed to air.'
    },
    workedExamples: [
      {
        problem: 'Calculate vitamin C retention percentage if 80mg of vitamin C remains in a vegetable after cooking out of an initial 100mg.',
        steps: [
          'Identify formula: Retention % = (Final Vitamin C / Initial Vitamin C) × 100.',
          'Substitute values: (80 / 100) × 100.',
          'Calculate: 80%.'
        ],
        answer: '80% vitamin retention.'
      }
    ],
    keyPoints: [
      'Vegetable pigments react differently to acids and alkalis during cooking.',
      'Acidulated water prevents enzymatic browning in cut fruits and tubers.',
      'Minimize cooking water and time to preserve water-soluble vitamins.'
    ],
    topicSummary: 'Comprehensive study of vegetable classification, pigments, browning prevention, and nutrient preservation.',
    practiceQuestions: [
      {
        question: 'What causes cut yams and potatoes to turn brown when exposed to air?',
        options: ['Bacterial infection', 'Enzymatic browning by polyphenol oxidase', 'Oxidation of chlorophyll', 'Excess starch crystallization'],
        answer: 'Enzymatic browning by polyphenol oxidase',
        explanation: 'Enzymes react with atmospheric oxygen to produce dark melanin pigments.'
      },
      {
        question: 'Which plant pigment is responsible for the bright red color of tomatoes?',
        options: ['Chlorophyll', 'Carotenoid (Lycopene)', 'Anthocyanin', 'Anthoxanthin'],
        answer: 'Carotenoid (Lycopene)',
        explanation: 'Lycopene is a stable carotenoid pigment found in tomatoes.'
      },
      {
        question: 'What happens to green chlorophyll when cooked in an acidic environment?',
        options: ['Turns bright emerald green', 'Turns olive-brown (pheophytin)', 'Dissolves completely', 'Turns deep blue'],
        answer: 'Turns olive-brown (pheophytin)',
        explanation: 'Acid replaces the magnesium ion in chlorophyll, turning it olive-brown.'
      },
      {
        question: 'How can enzymatic browning in sliced apples be prevented?',
        options: ['Sprinkling with sugar only', 'Dipping in acidulated water (lemon juice)', 'Freezing immediately without peeling', 'Soaking in boiling oil'],
        answer: 'Dipping in acidulated water (lemon juice)',
        explanation: 'Acid lowers pH and inactivates polyphenol oxidase enzymes.'
      },
      {
        question: 'Which of the following is classified as a tuber vegetable?',
        options: ['Carrot', 'Yam', 'Spinach', 'Onion'],
        answer: 'Yam',
        explanation: 'Yams are underground storage tubers.'
      },
      {
        question: 'To preserve water-soluble vitamins in vegetables, one should:',
        options: ['Boil in huge amounts of water for hours', 'Cook quickly in minimal water', 'Add baking soda to soften them', 'Leave uncovered in the sun'],
        answer: 'Cook quickly in minimal water',
        explanation: 'Short cooking times and minimal water reduce nutrient leaching.'
      }
    ]
  },
  {
    id: 'sss-catering-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'First Term',
    order: 8,
    title: 'Meat, Poultry and Fish Cookery',
    summary: 'Structure of meat (muscle, connective tissue), tenderizing methods, poultry classification, and fish freshness identification.',
    readMinutes: 14,
    definitions: [
      { term: 'Collagen', meaning: 'A tough protein in connective tissue that breaks down into gelatin when cooked slowly with moisture.' },
      { term: 'Elastin', meaning: 'A tough, yellowish connective tissue that does not soften with cooking and must be trimmed.' },
      { term: 'Rigor Mortis', meaning: 'The stiffening of muscles after slaughter before meat relaxes and ages.' },
      { term: 'Finfish', meaning: 'True fish with backbones, classified as round or flat fish.' },
      { term: 'Shellfish', meaning: 'Aquatic invertebrates with shells, classified as crustaceans (crabs, prawns) and mollusks (clams, snails).' }
    ],
    notes: [
      'Meat inspection and proper temperature control are vital to prevent foodborne illness.',
      'Tough cuts with high connective tissue require slow, moist heat cooking.'
    ],
    sections: [
      {
        heading: 'Structure of Meat and Connective Tissues',
        paragraphs: [
          'Meat consists of muscle fibers held together by connective tissue (collagen and elastin). Tender cuts come from muscles receiving little exercise (loin, ribs) and suit dry-heat cooking.',
          'Tough cuts come from heavily exercised muscles (neck, shank) with high collagen. Slow moist-heat cooking (braising, stewing) melts collagen into tender gelatin.'
        ]
      },
      {
        heading: 'Fish Freshness and Poultry Classification',
        paragraphs: [
          'Fresh fish is identified by bright bulging clear eyes, red gills, firm elastic flesh, and a fresh sea smell (not ammoniacal).',
          'Poultry is classified by age and weight (broilers, fryers, roasters, hens, turkeys, ducks).'
        ]
      }
    ],
    typesList: [
      { name: 'Red Meats', description: 'Beef, lamb, pork, veal.' },
      { name: 'Poultry', description: 'Chicken, turkey, duck, guinea fowl, pigeon.' },
      { name: 'Finfish', description: 'Tilapia, catfish, mackerel, salmon (round and flat).' },
      { name: 'Shellfish', description: 'Prawns, lobsters, crabs, periwinkles, oysters.' }
    ],
    characteristics: [
      'High biological value complete proteins containing all essential amino acids.',
      'Highly perishable requiring immediate refrigeration or freezing.',
      'Rich source of B-vitamins, iron, and zinc.'
    ],
    advantages: [
      'Provides complete protein essential for body growth and repair.',
      'Exceptional culinary versatility for roasting, frying, and stews.',
      'High satiety value.'
    ],
    disadvantages: [
      'Prone to rapid bacterial spoilage if temperature abused.',
      'Expensive component of food cost budgets.'
    ],
    table: {
      title: 'Characteristics of Fresh vs. Stale Fish',
      headers: ['Quality Indicator', 'Fresh Fish', 'Stale / Spoiled Fish'],
      rows: [
        ['Eyes', 'Bright, clear, and bulging', 'Sunken, cloudy, and dull'],
        ['Gills', 'Bright cherry red and clean', 'Pale grey, brown, or slimy'],
        ['Flesh', 'Firm and elastic (springs back)', 'Soft, flabby, leaves fingerprint indentation'],
        ['Odor', 'Fresh sea scent / seaweed', 'Strong ammonia / foul fishy odor']
      ]
    },
    diagram: {
      title: 'Muscle Fiber and Connective Tissue Structure',
      ascii:
        '   [Muscle Fibers] ── bundled together by ──► [Collagen Sheath]\n' +
        '                                                  │\n' +
        '     (Cooking with moist heat melts collagen into gelatin)',
      description: 'Structural breakdown of meat proteins during slow moist cooking.'
    },
    workedExamples: [
      {
        problem: 'Calculate edible portion (EP) weight if 2kg of whole fish has 25% waste (scales, gills, viscera).',
        steps: [
          'Calculate waste weight: 2kg × 0.25 = 0.5kg.',
          'Calculate Edible Portion (EP): As Purchased (AP) - Waste.',
          'EP = 2.0kg - 0.5kg = 1.5kg.'
        ],
        answer: '1.5 kg edible fish.'
      }
    ],
    keyPoints: [
      'Collagen softens into gelatin during slow moist cooking.',
      'Fresh fish features bulging clear eyes, red gills, and firm flesh.',
      'Meat requires strict temperature control to prevent bacterial multiplication.'
    ],
    topicSummary: 'Comprehensive guide to meat structure, connective tissue tenderizing, poultry, and fish freshness criteria.',
    practiceQuestions: [
      {
        question: 'Which connective tissue in meat does NOT soften when cooked?',
        options: ['Collagen', 'Elastin', 'Myoglobin', 'Albumin'],
        answer: 'Elastin',
        explanation: 'Elastin is tough yellow connective tissue that remains rigid and must be trimmed.'
      },
      {
        question: 'What is a reliable sign of a fresh fish?',
        options: ['Sunken cloudy eyes', 'Grey slimy gills', 'Bright bulging clear eyes', 'Soft flabby flesh'],
        answer: 'Bright bulging clear eyes',
        explanation: 'Fresh fish have clear, bulging eyes and bright red gills.'
      },
      {
        question: 'Tough cuts of meat with abundant connective tissue are best cooked by:',
        options: ['Quick flash frying', 'Slow moist-heat braising or stewing', 'Microwaving on high', 'Direct open flame grilling'],
        answer: 'Slow moist-heat braising or stewing',
        explanation: 'Slow moist heat breaks down tough collagen into tender gelatin.'
      },
      {
        question: 'Crustaceans and mollusks belong to which food category?',
        options: ['Poultry', 'Shellfish', 'Red meat', 'Game'],
        answer: 'Shellfish',
        explanation: 'Shellfish includes crustaceans (crabs, prawns) and mollusks (clams, snails).'
      },
      {
        question: 'What happens to collagen when simmered slowly in water?',
        options: ['It turns into tough rubber', 'It melts into tender gelatin', 'It evaporates completely', 'It turns green'],
        answer: 'It melts into tender gelatin',
        explanation: 'Collagen dissolves into gelatin, yielding tender, succulent braised meat.'
      },
      {
        question: 'Which nutrient is most abundantly supplied by meat and fish?',
        options: ['Complete protein', 'Vitamin C', 'Dietary fiber', 'Complex starch'],
        answer: 'Complete protein',
        explanation: 'Meat and fish are primary sources of high biological value complete protein.'
      }
    ]
  }
];
