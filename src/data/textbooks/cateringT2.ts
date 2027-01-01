import type {ExtraSubjectTopic} from '../../types';

export const CATERING_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-catering-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'Second Term',
    order: 1,
    title: 'Bakery and Confectionery: Principles and Ingredients',
    summary: 'Role of flour, fats, sugar, liquids, and leavening agents in baking, along with flour types and gluten formation.',
    readMinutes: 14,
    definitions: [
      { term: 'Baking', meaning: 'Cooking food by dry heat acting by convection inside an oven.' },
      { term: 'Leavening Agent', meaning: 'A substance used in doughs and batters to cause expansion through gas release (yeast, baking powder, steam).' },
      { term: 'Gluten', meaning: 'The elastic protein network formed when wheat proteins (gliadin and glutenin) mix with water.' },
      { term: 'Creaming', meaning: 'Beating fat and sugar together to incorporate trapped air cells for tender texture.' },
      { term: 'Baking Powder', meaning: 'A chemical leavening agent consisting of sodium bicarbonate and an acid salt.' }
    ],
    notes: [
      'Baking is an exact science where accurate weighing (baker’s percentages) determines success.',
      'Gluten development gives bread its chewy structure, while pastry requires minimal gluten.'
    ],
    sections: [
      {
        heading: 'Key Ingredients in Baking and Their Functions',
        paragraphs: [
          'Flour provides structural framework through gluten. Sugar adds sweetness, tenderizes gluten, and aids crust browning. Fats shorten gluten strands, yielding tender, flaky textures.',
          'Liquids hydrate protein and starch, activate chemical leaveners, and generate steam during baking. Leaveners produce carbon dioxide or steam to rise the product.'
        ]
      },
      {
        heading: 'Types of Leavening Agents',
        paragraphs: [
          'Leavening agents are biological (yeast producing CO₂ and alcohol through fermentation), chemical (baking powder and baking soda reacting with moisture and acid), or physical (steam and trapped air).'
        ]
      }
    ],
    typesList: [
      { name: 'Strong Flour (Bread Flour)', description: 'High protein content (12-14%) ideal for yeast breads requiring strong gluten.' },
      { name: 'Soft Flour (Cake/Pastry Flour)', description: 'Low protein content (8-9%) yielding tender, crumbly cakes and pastries.' },
      { name: 'All-Purpose Flour', description: 'Medium protein blend suitable for general baking and thickening.' }
    ],
    characteristics: [
      'Precise measurement requirements using weight (grams) rather than volume.',
      'Exact temperature control during mixing, proofing, and baking.',
      'Scientific transformation of batters and doughs into risen, aromatic baked goods.'
    ],
    advantages: [
      'Produces delicious breads, cakes, pastries, and biscuits with high consumer appeal.',
      'Extended shelf life of dry baked goods compared to fresh moist dishes.',
      'Lucrative commercial baking and confectionery business opportunities.'
    ],
    disadvantages: [
      'Inaccurate weighing or incorrect oven temperatures lead to complete recipe failure.',
      'Requires specialized heavy equipment (ovens, proofers, mixers).'
    ],
    table: {
      title: 'Comparison of Leavening Agents',
      headers: ['Leavening Agent', 'Type', 'Action Mechanism', 'Typical Product'],
      rows: [
        ['Yeast', 'Biological', 'Fermentation produces CO₂ gas', 'Breads, buns, doughnuts'],
        ['Baking Powder', 'Chemical', 'Acid + Alkali reaction producing CO₂', 'Cakes, scones, muffins'],
        ['Baking Soda', 'Chemical', 'Requires acid ingredient to activate CO₂', 'Gingerbread, cookies'],
        ['Steam / Air', 'Physical', 'Expansion of water vapor and trapped air', 'Puff pastry, choux pastry, soufflés']
      ]
    },
    diagram: {
      title: 'Baker’s Percentage Formula Structure',
      ascii:
        '   [Flour Weight = 100% (Base)]\n' +
        '     ├── Liquid % (e.g., 60%)\n' +
        '     ├── Fat %    (e.g., 50%)\n' +
        '     └── Sugar %  (e.g., 40%)',
      description: 'Baker’s percentage system where all ingredient ratios are calculated relative to total flour weight.'
    },
    workedExamples: [
      {
        problem: 'In a bread recipe using baker’s percentages, if flour weight is 1000g and water hydration is 65%, calculate the required weight of water in grams.',
        steps: [
          'Identify formula: Water Weight = (Flour Weight × Water %) / 100.',
          'Substitute values: (1000 × 65) / 100.',
          'Calculate: 650g.'
        ],
        answer: '650g of water.'
      }
    ],
    keyPoints: [
      'Baking requires precise measurements by weight.',
      'Flour protein content determines whether flour is suitable for bread or cakes.',
      'Leavening agents produce gas or steam to make baked goods rise.'
    ],
    topicSummary: 'Foundational principles of baking chemistry, ingredient functions, flour types, and leaveners.',
    practiceQuestions: [
      {
        question: 'Which flour is best suited for baking chewy yeast bread?',
        options: ['Cake flour', 'Strong bread flour', 'Corn flour', 'Cassava flour'],
        answer: 'Strong bread flour',
        explanation: 'Strong bread flour has high protein content for strong gluten development.'
      },
      {
        question: 'What is the primary gas produced by yeast during bread fermentation?',
        options: ['Oxygen', 'Carbon dioxide', 'Hydrogen', 'Nitrogen'],
        answer: 'Carbon dioxide',
        explanation: 'Yeast consumes sugars and releases carbon dioxide gas and alcohol.'
      },
      {
        question: 'Baking powder is a chemical leavening agent composed of:',
        options: ['Pure salt and sugar', 'Sodium bicarbonate and an acid salt', 'Yeast and water', 'Starch and oil'],
        answer: 'Sodium bicarbonate and an acid salt',
        explanation: 'Baking powder contains both an alkaline base and an acid that react when moistened.'
      },
      {
        question: 'In baker’s percentages, what is always established as 100%?',
        options: ['Total liquid', 'Total flour', 'Total sugar', 'Total fat'],
        answer: 'Total flour',
        explanation: 'All ingredient proportions in baker’s percentage are relative to flour weight.'
      },
      {
        question: 'What is the function of fat in pastry making?',
        options: ['To develop maximum gluten elasticity', 'To shorten gluten strands and create a tender, flaky texture', 'To make bread rise rapidly', 'To add green color'],
        answer: 'To shorten gluten strands and create a tender, flaky texture',
        explanation: 'Fats coat flour particles, preventing excessive gluten development.'
      },
      {
        question: 'Which of the following is a physical leavening agent?',
        options: ['Yeast', 'Baking soda', 'Steam', 'Ammonium carbonate'],
        answer: 'Steam',
        explanation: 'Steam and trapped air act as physical leaveners in puff pastries and choux.'
      }
    ]
  },
  {
    id: 'sss-catering-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'Second Term',
    order: 2,
    title: 'Bread Making and Yeast Cookery',
    summary: 'Stages of yeast bread production: scaling, mixing, kneading, fermentation (proofing), knocking back, shaping, and baking.',
    readMinutes: 14,
    definitions: [
      { term: 'Kneading', meaning: 'Working dough with hands or machine to stretch gluten strands and develop elasticity.' },
      { term: 'Fermentation', meaning: 'The chemical breakdown of substances by bacteria, yeasts, or other microorganisms.' },
      { term: 'Knocking Back', meaning: 'Punching down fermented dough to expel excess gas and redistribute yeast.' },
      { term: 'Proofing', meaning: 'The final warm rest period allowing shaped dough to rise before baking.' },
      { term: 'Oven Spring', meaning: 'The rapid expansion of gas bubbles in dough during the first few minutes of baking.' }
    ],
    notes: [
      'Yeast is a living organism killed at temperatures above 60°C and dormant below 4°C.',
      'Proper kneading creates a smooth, elastic dough capable of holding trapped fermentation gas.'
    ],
    sections: [
      {
        heading: 'Twelve Steps of Yeast Dough Production',
        paragraphs: [
          'Yeast dough production follows 12 classical steps: scaling ingredients, mixing, bulk fermentation (first rise), punching/knocking back, dividing, rounding, bench rest, shaping, final proofing, baking, cooling, and storing.',
          'Temperature control during proofing (around 27°C - 32°C) is critical for optimal yeast activity.'
        ]
      },
      {
        heading: 'Faults in Bread Making and Their Causes',
        paragraphs: [
          'Common bread faults include dense heavy loaves (insufficient yeast, old yeast, or under-proofing), coarse crumb (excessive proofing temperature), and collapsing loaves (over-proofing).'
        ]
      }
    ],
    typesList: [
      { name: 'Lean Doughs', description: 'Basic bread dough containing flour, water, yeast, and salt (baguettes, crusty rolls).' },
      { name: 'Rich Doughs', description: 'Doughs containing added sugar, butter, eggs, and milk (brioche, challah, sweet buns).' }
    ],
    characteristics: [
      'Golden crust and soft porous internal crumb.',
      'Distinctive yeasty aroma.',
      'Sustained shelf life when stored correctly.'
    ],
    advantages: [
      'High nutritional value and dietary satisfaction.',
      'Utilizes simple, affordable base ingredients.',
      'High demand staple food worldwide.'
    ],
    disadvantages: [
      'Time-consuming process requiring patience during fermentation stages.',
      'Sensitive to ambient temperature and humidity fluctuations.'
    ],
    table: {
      title: 'Common Bread Making Faults and Causes',
      headers: ['Bread Fault', 'Observed Symptom', 'Primary Cause'],
      rows: [
        ['Dense / Heavy Loaf', 'Low volume, compact crumb', 'Dead yeast, under-proofing, or insufficient kneading'],
        ['Coarse Crumb', 'Large irregular holes', 'Excessive proofing time or uneven mixing'],
        ['Collapsed Loaf', 'Sunken top, wrinkled crust', 'Over-proofing (yeast exhausted gluten structure)'],
        ['Pale Crust', 'Lack of golden browning', 'Insufficient sugar or low baking temperature']
      ]
    },
    diagram: {
      title: 'Stages of Bread Fermentation and Baking',
      ascii:
        '   Mixing ──► Bulk Fermentation (Rise 1) ──► Knock Back ──► Shaping ──► Final Proof ──► Oven Spring (Baking)',
      description: 'Chronological stages of yeast dough processing.'
    },
    workedExamples: [
      {
        problem: 'If active dry yeast requires water between 38°C and 43°C to activate without killing the organism, what is the temperature in Fahrenheit?',
        steps: [
          'Convert 40°C to Fahrenheit using formula: (°C × 9/5) + 32.',
          'Calculate: (40 × 9/5) = 72.',
          'Add 32: 72 + 32 = 104°F.'
        ],
        answer: '104°F (approx. 40°C).'
      }
    ],
    keyPoints: [
      'Kneading develops the elastic gluten network in bread dough.',
      'Yeast ferments sugars into carbon dioxide and alcohol, causing dough to rise.',
      'Oven spring is the rapid final rise during the first minutes of baking.'
    ],
    topicSummary: 'Comprehensive guide to yeast bread production steps, fermentation science, and fault correction.',
    practiceQuestions: [
      {
        question: 'What is the purpose of "knocking back" fermented dough?',
        options: ['To kill the yeast permanently', 'To expel excess gas and redistribute yeast and nutrients', 'To add more salt', 'To cool the dough down rapidly'],
        answer: 'To expel excess gas and redistribute yeast and nutrients',
        explanation: 'Knocking back evens out gas pockets and feeds fresh oxygen and nutrients to yeast.'
      },
      {
        question: 'What is "oven spring"?',
        options: ['The cooling rack mechanism', 'The rapid expansion of dough in the first minutes of baking', 'The mechanical kneading action', 'The spring-loaded baking pan'],
        answer: 'The rapid expansion of dough in the first minutes of baking',
        explanation: 'Oven spring is the sudden final puff caused by expanding gases in the hot oven.'
      },
      {
        question: 'At what approximate temperature is yeast killed?',
        options: ['30°C', '45°C', 'Above 60°C', '0°C'],
        answer: 'Above 60°C',
        explanation: 'Yeast cells die when exposed to temperatures exceeding 60°C.'
      },
      {
        question: 'Lean dough differs from rich dough because lean dough lacks:',
        options: ['Flour and water', 'High amounts of fat, sugar, and eggs', 'Yeast', 'Salt'],
        answer: 'High amounts of fat, sugar, and eggs',
        explanation: 'Lean doughs contain only flour, water, yeast, and salt.'
      },
      {
        question: 'What causes a loaf of bread to collapse during baking?',
        options: ['Under-kneading', 'Over-proofing', 'Using cold water', 'Baking too fast'],
        answer: 'Over-proofing',
        explanation: 'Over-proofing stretches gluten beyond its limit, causing the structure to collapse.'
      },
      {
        question: 'The ideal temperature range for bulk yeast fermentation is around:',
        options: ['0°C - 5°C', '27°C - 32°C', '80°C - 90°C', '100°C'],
        answer: '27°C - 32°C',
        explanation: 'Yeast thrives and ferments steadily in warm, cozy temperatures around 27°C - 32°C.'
      }
    ]
  },
  {
    id: 'sss-catering-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'Second Term',
    order: 3,
    title: 'Cakes and Biscuit Making Methods',
    summary: 'Cake making methods (creaming, whisking, melting, rubbing-in), biscuit preparation, and fault analysis.',
    readMinutes: 14,
    definitions: [
      { term: 'Creaming Method', meaning: 'Beating fat and sugar together until light and fluffy before adding eggs and flour.' },
      { term: 'Whisking Method', meaning: 'Whisking eggs and sugar together until thick and ribbon-like trapping air, used for sponge cakes.' },
      { term: 'Rubbing-In Method', meaning: 'Rubbing fat into flour with fingertips until the mixture resembles fine breadcrumbs.' },
      { term: 'All-in-One Method', meaning: 'Placing all cake ingredients into a bowl simultaneously and mixing with an electric mixer.' },
      { term: 'Sponge Cake', meaning: 'A light cake made without fat, leavened primarily by whisked eggs trapping air.' }
    ],
    notes: [
      'The choice of cake making method depends on the proportion of fat, sugar, and eggs.',
      'Sponge cakes require gentle folding of flour to avoid knocking out trapped air.'
    ],
    sections: [
      {
        heading: 'Four Principal Cake Making Methods',
        paragraphs: [
          'Creaming method is used for butter cakes (Victoria sponge) where fat and sugar trap air. Whisking method is used for fatless sponges (Swiss roll) utilizing whisked eggs.',
          'Rubbing-in method is used for rock buns and scones where fat is rubbed into flour. Melting method is used for gingerbread and fruitcakes where fat and sugar are melted together.'
        ]
      },
      {
        heading: 'Common Cake Faults and Remedies',
        paragraphs: [
          'Sunken cakes result from too much sugar, too much baking powder, or opening the oven door too early. Heavy close-textured cakes result from under-creaming or insufficient leavening.'
        ]
      }
    ],
    typesList: [
      { name: 'Victoria Sponge', description: 'Creaming method cake filled with jam and cream.' },
      { name: 'Sponge Cake', description: 'Whisking method fatless cake (Genoise sponge).' },
      { name: 'Rock Buns / Scones', description: 'Rubbing-in method baked goods.' },
      { name: 'Cookies and Biscuits', description: 'Shortbread, drop cookies, rolled and cut biscuits.' }
    ],
    characteristics: [
      'Sweet, aromatic flavor profiles suitable for celebrations and tea-time snacks.',
      'Varied textures ranging from crisp biscuits to soft, moist cakes.',
      'Attractive visual decoration using icing and frostings.'
    ],
    advantages: [
      'High popularity and profitability in commercial bakeries.',
      'Versatile adaptation for birthdays, weddings, and events.',
      'Long shelf life for biscuits and dry cookies.'
    ],
    disadvantages: [
      'High sugar and fat content requires careful dietary moderation.',
      'Baking is sensitive to oven heat distribution.'
    ],
    table: {
      title: 'Cake Making Methods and Typical Products',
      headers: ['Making Method', 'Key Principle', 'Typical Product'],
      rows: [
        ['Creaming', 'Beat fat & sugar together', 'Victoria sandwich cake, pound cake'],
        ['Whisking', 'Whisk eggs & sugar to ribbon stage', 'Swiss roll, sponge flan, Genoise'],
        ['Rubbing-In', 'Rub fat into flour with fingertips', 'Rock buns, scones, pastry crusts'],
        ['Melting', 'Melt fat, sugar, and syrup together', 'Gingerbread, flapjacks, fruitcakes']
      ]
    },
    diagram: {
      title: 'Whisking Method Ribbon Stage',
      ascii:
        '   [Eggs + Sugar Whisked] ──► Dribbles back in a thick ribbon that holds shape for 5 seconds before sinking.',
      description: 'The ribbon stage indicating sufficient air incorporation in sponge whisking.'
    },
    workedExamples: [
      {
        problem: 'In a creaming method cake recipe calling for 200g of flour, what is the standard balanced weight of fat, sugar, and eggs in a pound cake ratio?',
        steps: [
          'Recall classical pound cake ratio: Equal parts flour, fat, sugar, and eggs (1:1:1:1 by weight).',
          'Flour = 200g.',
          'Therefore, Fat = 200g, Sugar = 200g, Eggs = 200g.'
        ],
        answer: '200g each of fat, sugar, and eggs.'
      }
    ],
    keyPoints: [
      'The four main cake making methods are creaming, whisking, rubbing-in, and melting.',
      'Sponge cakes rely on whisked eggs for aeration without added fat.',
      'Do not open the oven door prematurely during baking to prevent cake sinking.'
    ],
    topicSummary: 'Mastery of cake and biscuit making methods, ingredient ratios, and fault troubleshooting.',
    practiceQuestions: [
      {
        question: 'Which cake making method is used to make a traditional Victoria sandwich cake?',
        options: ['Whisking method', 'Creaming method', 'Rubbing-in method', 'Melting method'],
        answer: 'Creaming method',
        explanation: 'Victoria sandwich cakes are made by creaming butter and sugar together.'
      },
      {
        question: 'A Swiss roll is typically made using which method?',
        options: ['Creaming method', 'Whisking method', 'Rubbing-in method', 'Melting method'],
        answer: 'Whisking method',
        explanation: 'Swiss rolls are fatless sponge cakes made by whisking eggs and sugar.'
      },
      {
        question: 'What causes a cake to sink in the middle during baking?',
        options: ['Too little sugar', 'Opening the oven door too early', 'Baking at too high temperature', 'Using fresh eggs'],
        answer: 'Opening the oven door too early',
        explanation: 'A rush of cold air collapses the delicate un-set air structure, causing a sunken center.'
      },
      {
        question: 'Rock buns and scones are produced using which method?',
        options: ['Rubbing-in method', 'Whisking method', 'Melting method', 'Creaming method'],
        answer: 'Rubbing-in method',
        explanation: 'Rubbing fat into flour produces crumbly scones and rock buns.'
      },
      {
        question: 'What is the classic ratio of ingredients in a traditional pound cake?',
        options: ['Equal parts flour, fat, sugar, and eggs', 'Double flour to fat', 'More sugar than flour', 'No eggs required'],
        answer: 'Equal parts flour, fat, sugar, and eggs',
        explanation: 'A pound cake traditionally contains a pound of each key ingredient.'
      },
      {
        question: 'Gingerbread is typically made using which method?',
        options: ['Melting method', 'Whisking method', 'Rubbing-in method', 'Creaming method'],
        answer: 'Melting method',
        explanation: 'Melting fat, sugar, and golden syrup together is characteristic of gingerbread.'
      }
    ]
  },
  {
    id: 'sss-catering-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'Second Term',
    order: 4,
    title: 'Pastry Making: Shortcrust, Puff and Choux',
    summary: 'Classification of pastries (shortcrust, puff, flaky, choux), rules for lamination, and baking principles.',
    readMinutes: 14,
    definitions: [
      { term: 'Pastry', meaning: 'A dough of flour, fat, and water used as a base for baked tarts, pies, and pastries.' },
      { term: 'Lamination', meaning: 'The process of folding and rolling butter into dough repeatedly to create thin alternating layers.' },
      { term: 'Shortcrust Pastry', meaning: 'A crumbly pastry made by rubbing fat into flour (2:1 flour to fat ratio).' },
      { term: 'Choux Pastry', meaning: 'A cooked paste made on a stovetop with water, butter, flour, and beaten eggs.' },
      { term: 'Blind Baking', meaning: 'Baking a pastry crust unfilled with weights (beans or ceramic beads) prior to adding wet filling.' }
    ],
    notes: [
      'Keeping ingredients cool and handling pastry with light fingertips prevents fat from melting prematurely.',
      'Puff pastry relies on trapped water turning to steam between butter layers to rise.'
    ],
    sections: [
      {
        heading: 'Classification and Characteristics of Pastries',
        paragraphs: [
          'Shortcrust pastry is crumbly and used for meat pies and fruit tarts. Puff and flaky pastries utilize lamination to create hundreds of crisp, buttery layers.',
          'Choux pastry is uniquely cooked on a stovetop first, then beaten with eggs, allowing it to puff up hollow in the oven for éclairs and cream puffs.'
        ]
      },
      {
        heading: 'Rules for Successful Pastry Making',
        paragraphs: [
          'Always use cold water and chilled fats. Handle dough gently to avoid toughness caused by gluten overdevelopment. Rest pastry in the refrigerator before rolling and baking to relax gluten strands.'
        ]
      }
    ],
    typesList: [
      { name: 'Shortcrust Pastry', description: 'Used for meat pies, quiches, and fruit tarts (2:1 flour to fat ratio).' },
      { name: 'Puff Pastry', description: 'Laminated dough with multiple butter layers for vol-au-vents and mille-feuille.' },
      { name: 'Choux Pastry', description: 'Eclairs, profiteroles, and gougères.' },
      { name: 'Rough Puff / Flaky Pastry', description: 'Simplified lamination for sausage rolls and turnovers.' }
    ],
    characteristics: [
      'Crisp, crumbly, or flaky textures with rich buttery flavor.',
      'Delicate golden-brown appearance.',
      'Requires precise temperature control during rolling.'
    ],
    advantages: [
      'Essential base for gourmet savory pies and sweet confectionery.',
      'High perceived value in catering and hospitality.',
      'Freezer-friendly raw dough storage.'
    ],
    disadvantages: [
      'Labor-intensive preparation requiring skill and patience.',
      'Fails if fat melts during rolling, destroying flaky layers.'
    ],
    table: {
      title: 'Comparison of Pastry Types',
      headers: ['Pastry Type', 'Fat to Flour Ratio', 'Leavening Mechanism', 'Primary Uses'],
      rows: [
        ['Shortcrust', '1 part fat : 2 parts flour', 'Steam / Air (Shortened)', 'Meat pies, tarts, quiche'],
        ['Puff Pastry', '1 part fat : 1 part flour', 'Steam between laminated butter layers', 'Vol-au-vents, sausage rolls'],
        ['Choux Pastry', 'Cooked paste + eggs', 'Steam trapped in hollow cavity', 'Éclairs, profiteroles'],
        ['Flaky Pastry', 'Chunky fat folded in', 'Steam from coarse fat pockets', 'Pastry turnovers']
      ]
    },
    diagram: {
      title: 'Lamination Principle in Puff Pastry',
      ascii:
        '   [Dough Layer] ──► [Butter Layer] ──► [Dough Layer]\n' +
        '       (Repeated rolling and folding creates 700+ microscopic layers)',
      description: 'Layered structure of dough and butter in puff pastry.'
    },
    workedExamples: [
      {
        problem: 'If a shortcrust pastry recipe uses 400g of flour, calculate the required weight of fat using the standard shortcrust ratio (2 parts flour to 1 part fat).',
        steps: [
          'Identify ratio: Flour : Fat = 2 : 1.',
          'Fat weight = Flour weight / 2.',
          'Fat weight = 400g / 2 = 200g.'
        ],
        answer: '200g of fat.'
      }
    ],
    keyPoints: [
      'Shortcrust pastry has a 2:1 flour to fat ratio and is rubbed in.',
      'Puff pastry relies on lamination and steam for its flaky rise.',
      'Always keep pastry ingredients cold to prevent fat melting.'
    ],
    topicSummary: 'Comprehensive study of shortcrust, puff, and choux pastries, lamination rules, and baking techniques.',
    practiceQuestions: [
      {
        question: 'What is the standard flour to fat ratio for shortcrust pastry?',
        options: ['1 part flour to 1 part fat', '2 parts flour to 1 part fat', '4 parts flour to 1 part fat', 'Equal parts all'],
        answer: '2 parts flour to 1 part fat',
        explanation: 'Shortcrust traditionally uses twice as much flour as fat by weight.'
      },
      {
        question: 'Why is choux pastry uniquely different from other pastries?',
        options: ['It is deep-fried only', 'It is cooked on a stovetop before baking', 'It uses yeast fermentation', 'It contains no flour'],
        answer: 'It is cooked on a stovetop before baking',
        explanation: 'Choux paste is cooked in a saucepan on the stove before eggs are beaten in.'
      },
      {
        question: 'What is the primary leavening agent in puff pastry?',
        options: ['Yeast', 'Baking powder', 'Steam trapped between butter layers', 'Beaten egg whites'],
        answer: 'Steam trapped between butter layers',
        explanation: 'Water in butter turns to steam in the hot oven, forcing laminated layers apart.'
      },
      {
        question: 'What is "blind baking"?',
        options: ['Baking with eyes closed', 'Baking a pastry crust with weights before adding wet filling', 'Baking in a dark oven', 'Baking without preheating'],
        answer: 'Baking a pastry crust with weights before adding wet filling',
        explanation: 'Blind baking prevents the pastry base from becoming soggy when filled with custard or fruit.'
      },
      {
        question: 'Why must pastry dough be kept cold during preparation?',
        options: ['To make it freeze solid', 'To prevent the fat from melting into the flour', 'To activate the yeast', 'To develop maximum gluten'],
        answer: 'To prevent the fat from melting into the flour',
        explanation: 'Cold fat creates pockets of steam and flaky texture when baked.'
      },
      {
        question: 'Which pastry is used to make éclairs and profiteroles?',
        options: ['Shortcrust', 'Puff', 'Choux', 'Flaky'],
        answer: 'Choux',
        explanation: 'Choux pastry puffs up hollow, perfect for filling with cream.'
      }
    ]
  },
  {
    id: 'sss-catering-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'Second Term',
    order: 5,
    title: 'Meal Planning and Menu Compilation',
    summary: 'Principles of menu planning, nutritional balance, cost control, aesthetic appeal, and seasonal availability.',
    readMinutes: 12,
    definitions: [
      { term: 'Menu', meaning: 'A detailed list of food and beverage items available or served in a food establishment.' },
      { term: 'A la Carte', meaning: 'A menu where each item is priced individually.' },
      { term: 'Table d’hôte', meaning: 'A menu offering a complete multi-course meal at a fixed single price.' },
      { term: 'Balanced Diet', meaning: 'A meal containing all essential nutrients in correct proportions for health.' },
      { term: 'Cycle Menu', meaning: 'A series of menus planned for a set period (e.g., 3 weeks) that repeat.' }
    ],
    notes: [
      'A well-planned menu balances nutrition, color, texture, flavor, and financial cost.',
      'Menus must reflect the target customer demographic and kitchen equipment capabilities.'
    ],
    sections: [
      {
        heading: 'Factors to Consider When Planning Menus',
        paragraphs: [
          'Menu planning must consider nutritional adequacy, customer preferences, seasonal food availability, kitchen skill levels, equipment capacity, and financial food cost budgets.',
          'Repetition of colors, textures (e.g., serving mashed potatoes with mashed yam), and flavors should be avoided within the same meal.'
        ]
      },
      {
        heading: 'Types of Menus: A la Carte vs Table d’hôte',
        paragraphs: [
          'A la carte menus offer independent pricing allowing custom dining. Table d’hôte menus offer fixed courses at a set price, ensuring easy kitchen production planning and cost control.'
        ]
      }
    ],
    typesList: [
      { name: 'A la Carte', description: 'Individual dishes priced separately for maximum customer choice.' },
      { name: 'Table d’hôte', description: 'Fixed price multi-course meal (e.g., 3-course set menu).' },
      { name: 'Cycle Menu', description: 'Rotating menus used in hospitals, schools, and institutional catering.' },
      { name: 'Static Menu', description: 'Fixed restaurant menu unchanged for long periods.' }
    ],
    characteristics: [
      'Clear, appetizing layout and accurate food descriptions.',
      'Logical progression from light starters to heavy mains and desserts.',
      'Cost-effective balance yielding target gross profit margins.'
    ],
    advantages: [
      'Guides efficient purchasing and kitchen preparation.',
      'Ensures balanced nutrition and culinary satisfaction for diners.',
      'Maximizes revenue and minimizes food waste.'
    ],
    disadvantages: [
      'Poorly planned menus lead to high food waste and customer dissatisfaction.',
      'Inflexible menus alienate diners with dietary restrictions.'
    ],
    table: {
      title: 'Comparison of A la Carte and Table d’hôte Menus',
      headers: ['Feature', 'A la Carte', 'Table d’hôte'],
      rows: [
        ['Pricing', 'Each item priced separately', 'Single fixed price for all courses'],
        ['Choice', 'Extensive selection', 'Limited, fixed options per course'],
        ['Preparation', 'Cooked to order (longer wait)', 'Dishes pre-prepared for quick service'],
        ['Common Use', 'Fine dining restaurants', 'Banquets, hotels, institutional dining']
      ]
    },
    diagram: {
      title: 'Classical Multi-Course Menu Sequence',
      ascii:
        '   1. Appetizer / Soup ──► 2. Fish ──► 3. Main Entrée ──► 4. Sorbet (Cleanser) ──► 5. Roast ──► 6. Dessert',
      description: 'Traditional sequence of courses in classical formal dining.'
    },
    workedExamples: [
      {
        problem: 'If a restaurant targets a 40% food cost percentage on a dish whose ingredients cost ₦1,200, calculate the selling price.',
        steps: [
          'Identify formula: Selling Price = Food Cost / Food Cost Percentage.',
          'Substitute values: ₦1,200 / 0.40.',
          'Calculate: ₦3,000.'
        ],
        answer: '₦3,000 selling price.'
      }
    ],
    keyPoints: [
      'Menus must balance nutrition, color, texture, and flavor.',
      'A la carte items are priced individually; table d’hôte offers fixed multi-course pricing.',
      'Menu planning controls food costs and kitchen workload.'
    ],
    topicSummary: 'Principles of menu planning, nutritional balance, pricing strategy, and menu types.',
    practiceQuestions: [
      {
        question: 'What is a "Table d’hôte" menu?',
        options: ['A menu where every dish has a separate price', 'A fixed-price multi-course menu', 'A menu written on a blackboard', 'A children-only menu'],
        answer: 'A fixed-price multi-course menu',
        explanation: 'Table d’hôte offers a complete meal for a single set price.'
      },
      {
        question: 'Which of the following should be avoided when planning a menu?',
        options: ['Balancing colors and textures', 'Repeating the same cooking method and ingredient in multiple courses', 'Considering customer dietary needs', 'Accounting for seasonal ingredients'],
        answer: 'Repeating the same cooking method and ingredient in multiple courses',
        explanation: 'Menus should offer variety in flavors, colors, and cooking techniques.'
      },
      {
        question: 'What does "A la carte" mean?',
        options: ['Fixed price for three courses', 'Dishes individually priced', 'Buffet style self-service', 'Chef’s surprise selection'],
        answer: 'Dishes individually priced',
        explanation: 'A la carte allows diners to select and pay for individual dishes separately.'
      },
      {
        question: 'Which establishment is most likely to use a cycle menu?',
        options: ['Exclusive night club', 'Hospital or school cafeteria', 'Roadside snack bar', 'Gourmet steakhouse'],
        answer: 'Hospital or school cafeteria',
        explanation: 'Cycle menus rotate periodically to feed captive institutional audiences efficiently.'
      },
      {
        question: 'If ingredient cost is ₦2,000 and target food cost percentage is 50%, what is the menu selling price?',
        options: ['₦2,500', '₦4,000', '₦1,000', '₦5,000'],
        answer: '₦4,000',
        explanation: 'Selling price = Cost / Percentage = 2000 / 0.50 = ₦4,000.'
      },
      {
        question: 'What is the purpose of a sorbet in a classical multi-course meal?',
        options: ['To sweeten the main course', 'To cleanse the palate between heavy courses', 'To act as a soup thickener', 'To aid dishwashing'],
        answer: 'To cleanse the palate between heavy courses',
        explanation: 'A tart sorbet refreshes taste buds before the roast course.'
      }
    ]
  },
  {
    id: 'sss-catering-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'Second Term',
    order: 6,
    title: 'Food Purchasing, Storage and Cost Control',
    summary: 'Purchasing specifications, inventory control (FIFO), dry and cold storage, and food cost calculations.',
    readMinutes: 14,
    definitions: [
      { term: 'FIFO', meaning: 'First-In, First-Out; an inventory rotation method ensuring older stock is used first.' },
      { term: 'Par Stock', meaning: 'The minimum inventory level of an item that must be maintained on hand.' },
      { term: 'Perishables', meaning: 'Food items that spoil quickly if not kept at proper cold temperatures (meat, dairy, produce).' },
      { term: 'Food Cost Percentage', meaning: 'The ratio of cost of food sold to food sales revenue.' },
      { term: 'Standard Purchase Specification (SPS)', meaning: 'Exact description of quality, size, and grade required for purchased food.' }
    ],
    notes: [
      'Proper inventory control prevents spoilage, theft, and financial loss.',
      'FIFO is mandatory in all commercial kitchens to maintain food safety and freshness.'
    ],
    sections: [
      {
        heading: 'Purchasing and Receiving Procedures',
        paragraphs: [
          'Purchasing requires clear Standard Purchase Specifications (SPS) detailing exact weights, grades, and packaging. Receiving staff must inspect deliveries against invoices for temperature, weight, and quality.',
          'Rotten or temperature-abused items must be rejected immediately.'
        ]
      },
      {
        heading: 'Storage Management and FIFO',
        paragraphs: [
          'Dry stores require cool, dark, well-ventilated rooms with items off the floor on shelves. Cold storage requires refrigerators (1°C - 4°C) and freezers (-18°C).',
          'FIFO (First-In, First-Out) ensures new stock is placed behind older stock, preventing spoilage.'
        ]
      }
    ],
    typesList: [
      { name: 'Dry Storage', description: 'Grains, flour, sugar, canned goods stored at 10°C - 21°C.' },
      { name: 'Chilled Storage', description: 'Dairy, meat, vegetables stored at 1°C - 4°C.' },
      { name: 'Frozen Storage', description: 'Meat, poultry, fish, ice cream stored at -18°C or below.' }
    ],
    characteristics: [
      'Systematic record-keeping and stock-taking routines.',
      'Strict temperature monitoring logs.',
      'Secure storage areas preventing unauthorized access.'
    ],
    advantages: [
      'Minimizes food waste and financial shrinkage.',
      'Ensures fresh, high-quality ingredients for all recipes.',
      'Accurate control of food cost percentages and profit margins.'
    ],
    disadvantages: [
      'Requires diligent administrative effort and auditing.',
      'Overstocking ties up working capital and risks spoilage.'
    ],
    table: {
      title: 'Storage Temperatures for Food Categories',
      headers: ['Storage Type', 'Temperature Range', 'Target Food Items'],
      rows: [
        ['Dry Store', '10°C to 21°C', 'Flour, rice, pasta, canned goods, spices'],
        ['Refrigerator', '1°C to 4°C', 'Fresh meat, dairy, eggs, vegetables'],
        ['Freezer', '-18°C or lower', 'Frozen meat, fish, poultry, pastry dough'],
        ['Warm Holding', 'Above 65°C', 'Cooked food awaiting service']
      ]
    },
    diagram: {
      title: 'FIFO Inventory Rotation Principle',
      ascii:
        '   [Incoming New Stock] ──► Placed BEHIND older stock\n' +
        '   [Older Stock]        ──► Pulled FIRST for kitchen use (FIFO)',
      description: 'First-In, First-Out stock rotation flow.'
    },
    workedExamples: [
      {
        problem: 'Calculate food cost percentage if opening inventory is ₦50,000, purchases during month are ₦200,000, closing inventory is ₦40,000, and total food sales revenue is ₦500,000.',
        steps: [
          'Find Cost of Goods Sold (COGS) = Opening Inventory + Purchases - Closing Inventory.',
          'COGS = 50,000 + 200,000 - 40,000 = ₦210,000.',
          'Calculate Food Cost % = (COGS / Sales Revenue) × 100.',
          'Food Cost % = (210,000 / 500,000) × 100 = 42%.'
        ],
        answer: '₦210,000 COGS (42% Food Cost).'
      }
    ],
    keyPoints: [
      'FIFO ensures older stock is used first to prevent spoilage.',
      'Refrigerators must operate between 1°C and 4°C; freezers at -18°C or lower.',
      'Standard Purchase Specifications ensure consistent ingredient quality.'
    ],
    topicSummary: 'Comprehensive study of food purchasing, inventory management, FIFO rotation, and cost control.',
    practiceQuestions: [
      {
        question: 'What does FIFO stand for in inventory management?',
        options: ['First-In, Finished-Out', 'First-In, First-Out', 'Fast Inventory, Fast Output', 'Food Inspection and Food Order'],
        answer: 'First-In, First-Out',
        explanation: 'FIFO ensures older inventory is used before newly delivered stock.'
      },
      {
        question: 'What is the correct temperature range for commercial refrigeration?',
        options: ['-20°C to -10°C', '1°C to 4°C', '20°C to 30°C', '50°C to 60°C'],
        answer: '1°C to 4°C',
        explanation: 'Refrigeration must keep perishables between 1°C and 4°C.'
      },
      {
        question: 'What is an SPS in food purchasing?',
        options: ['Standard Purchase Specification', 'Sales Profit Statement', 'Safe Packaging System', 'Storage Price Schedule'],
        answer: 'Standard Purchase Specification',
        explanation: 'SPS details exact quality, grade, and weight required for items purchased.'
      },
      {
        question: 'If opening stock is ₦20,000, purchases ₦100,000, and closing stock ₦30,000, what is COGS?',
        options: ['₦150,000', '₦90,000', '₦120,000', '₦50,000'],
        answer: '₦90,000',
        explanation: 'COGS = Opening (20k) + Purchases (100k) - Closing (30k) = ₦90,000.'
      },
      {
        question: 'Frozen foods must be stored at or below what temperature?',
        options: ['0°C', '-5°C', '-18°C', '10°C'],
        answer: '-18°C',
        explanation: 'Freezers must maintain -18°C or lower to preserve frozen items.'
      },
      {
        question: 'Dry storage rooms should be kept at what temperature range?',
        options: ['10°C to 21°C', '30°C to 40°C', '-5°C to 0°C', '60°C to 70°C'],
        answer: '10°C to 21°C',
        explanation: 'Dry stores require cool, dry conditions between 10°C and 21°C.'
      }
    ]
  },
  {
    id: 'sss-catering-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'Second Term',
    order: 7,
    title: 'Food Preservation and Storage Principles',
    summary: 'Causes of food spoilage, principles of preservation (freezing, canning, drying, salting, smoking, fermentation), and packaging.',
    readMinutes: 14,
    definitions: [
      { term: 'Food Spoilage', meaning: 'The process where food deteriorates to the point where it is unpalatable or unsafe for consumption.' },
      { term: 'Pasteurization', meaning: 'Heating milk or liquids to a specific temperature for a set time to destroy pathogens without ruining flavor.' },
      { term: 'Dehydration', meaning: 'Removing moisture from food to inhibit growth of bacteria, yeasts, and molds.' },
      { term: 'Sterilization', meaning: 'The complete destruction of all micro-organisms and spores in or on food.' },
      { term: 'Freeze-Drying', meaning: 'Dehydrating frozen food under vacuum so ice sublimes directly to vapor.' }
    ],
    notes: [
      'Micro-organisms (bacteria, yeasts, molds), enzymes, and insects are the primary agents of food spoilage.',
      'Preservation methods extend shelf life, prevent waste, and ensure seasonal food availability.'
    ],
    sections: [
      {
        heading: 'Causes of Food Spoilage and Preservation Principles',
        paragraphs: [
          'Food spoils due to microbial action (bacteria, molds), enzymatic self-decomposition, oxidation, and insect infestation. Preservation aims to kill or inhibit micro-organisms and inactivate enzymes.',
          'Methods include low temperature (chilling/freezing), high temperature (pasteurization/sterilization/canning), removal of moisture (drying/dehydration), and addition of chemical preservatives (salt, sugar, vinegar, smoke).'
        ]
      },
      {
        heading: 'Modern Food Packaging Technologies',
        paragraphs: [
          'Packaging protects food from contamination, moisture, and light. Modified Atmosphere Packaging (MAP) replaces oxygen inside packaging with nitrogen or carbon dioxide, extending shelf life significantly.'
        ]
      }
    ],
    typesList: [
      { name: 'Thermal Preservation', description: 'Pasteurization, canning, boiling, UHT.' },
      { name: 'Low Temperature', description: 'Chilling (1-4°C) and freezing (-18°C).' },
      { name: 'Dehydration / Drying', description: 'Sun drying, solar drying, mechanical and freeze drying.' },
      { name: 'Chemical / Additives', description: 'Salting, sugaring (jam), pickling (vinegar), smoking.' }
    ],
    characteristics: [
      'Inhibits microbial growth and enzymatic activity.',
      'Retains nutritional value and eating quality during storage.',
      'Complies with food safety regulations.'
    ],
    advantages: [
      'Reduces food wastage and post-harvest losses.',
      'Ensures availability of seasonal foods year-round.',
      'Facilitates international trade and long-distance transport.'
    ],
    disadvantages: [
      'Some preservation methods alter natural texture and flavor.',
      'High energy costs for commercial canning and freezing.'
    ],
    table: {
      title: 'Food Preservation Methods and Mechanisms',
      headers: ['Preservation Method', 'Underlying Mechanism', 'Typical Foods Preserved'],
      rows: [
        ['Freezing', 'Stops microbial growth by low temperature', 'Meat, fish, vegetables, pastry'],
        ['Dehydration', 'Removes water required by bacteria/molds', 'Grains, chili, fish, herbs'],
        ['Canning / Bottling', 'Heat sterilizes and seals out air', 'Tomatoes, baked beans, sardines'],
        ['Salting / Curing', 'Draws out moisture via osmosis', 'Fish, beef (kilishi), pork']
      ]
    },
    diagram: {
      title: 'Osmosis in Salting / Sugaring Preservation',
      ascii:
        '   [High Salt / Sugar Environment Outside Food]\n' +
        '                     │\n' +
        '      Osmosis draws moisture OUT of microbial cells\n' +
        '                     │\n' +
        '                     ▼\n' +
        '        [Micro-organisms dehydrated & inactivated]',
      description: 'How high concentrations of salt or sugar preserve food by osmosis.'
    },
    workedExamples: [
      {
        problem: 'If milk is pasteurized at 72°C for 15 seconds (High Temperature Short Time - HTST), calculate the temperature in Fahrenheit.',
        steps: [
          'Identify formula: °F = (°C × 9/5) + 32.',
          'Substitute °C = 72.',
          'Calculate: (72 × 9/5) = 129.6.',
          'Add 32: 129.6 + 32 = 161.6°F.'
        ],
        answer: '161.6°F (approx. 72°C).'
      }
    ],
    keyPoints: [
      'Food spoilage is caused by microbes, enzymes, and insects.',
      'Preservation methods inhibit microbes through heat, cold, drying, salt, or sugar.',
      'Modified Atmosphere Packaging (MAP) extends shelf life by altering internal gas ratios.'
    ],
    topicSummary: 'Comprehensive study of food spoilage causes, preservation principles, and packaging technologies.',
    practiceQuestions: [
      {
        question: 'Which of the following is NOT a primary cause of food spoilage?',
        options: ['Micro-organisms (bacteria and molds)', 'Enzymatic action', 'Proper refrigeration storage', 'Insect infestation'],
        answer: 'Proper refrigeration storage',
        explanation: 'Proper refrigeration preserves food rather than causing spoilage.'
      },
      {
        question: 'How does high concentration of salt preserve food?',
        options: ['By adding extra vitamins', 'By drawing out moisture via osmosis and dehydrating microbes', 'By freezing the food instantly', 'By raising the food temperature'],
        answer: 'By drawing out moisture via osmosis and dehydrating microbes',
        explanation: 'Salt creates a hypertonic environment that draws moisture out of bacteria.'
      },
      {
        question: 'What is pasteurization?',
        options: ['Complete sterilization killing all spores', 'Heating liquids to a set temperature to destroy pathogens', 'Freezing food to -18°C', 'Drying food in the sun'],
        answer: 'Heating liquids to a set temperature to destroy pathogens',
        explanation: 'Pasteurization destroys disease-causing pathogens without destroying food flavor.'
      },
      {
        question: 'Freeze-drying involves dehydrating food by:',
        options: ['Boiling away water', 'Sublimation of ice under vacuum', 'Smoking over wood fire', 'Soaking in concentrated brine'],
        answer: 'Sublimation of ice under vacuum',
        explanation: 'Freeze-drying sublimates frozen water directly from ice to vapor under vacuum.'
      },
      {
        question: 'What does MAP stand for in modern food packaging?',
        options: ['Maximum Allowed Protein', 'Modified Atmosphere Packaging', 'Mechanical Appliance Production', 'Microbial Action Prevention'],
        answer: 'Modified Atmosphere Packaging',
        explanation: 'MAP alters internal packaging gases to extend shelf life.'
      },
      {
        question: 'Dehydration preserves food primarily by removing:',
        options: ['Protein', 'Moisture (water)', 'Minerals', 'Fat content'],
        answer: 'Moisture (water)',
        explanation: 'Removing water deprives bacteria and molds of the moisture needed to grow.'
      }
    ]
  },
  {
    id: 'sss-catering-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-catering',
    term: 'Second Term',
    order: 8,
    title: 'Nigerian and West African Cookery',
    summary: 'Traditional West African staples, soups and stews (egusi, ogbono, ewedu), swallowing foods (fufu, eba, amala), and cooking techniques.',
    readMinutes: 14,
    definitions: [
      { term: 'Swallow', meaning: 'Generic West African term for starchy dough staples eaten with rich soups and stews.' },
      { term: 'Garri', meaning: 'Granulated flour produced from processed fermented cassava tubers.' },
      { term: 'Egusi', meaning: 'Protein-rich melon seeds (Citrullus colocynthis) used to thicken Nigerian soups.' },
      { term: 'Palm Oil', meaning: 'Red edible vegetable oil extracted from the fruit of the oil palm (Elaeis guineensis).' },
      { term: 'Banga Soup', meaning: 'Traditional palm fruit extract soup popular in Southern and Delta Nigeria.' }
    ],
    notes: [
      'Nigerian cookery is renowned for bold aromatic spices, fermented condiments (locust beans / iru), and rich palm oil.',
      'Swallow meals are typically eaten by pinching a morsel, indenting with the thumb, and dipping into soup.'
    ],
    sections: [
      {
        heading: 'Traditional West African Staple Foods and Swallows',
        paragraphs: [
          'Staple foods in Nigeria include yam, cassava, plantain, rice, sorghum, millet, and maize. Swallows are prepared by cooking starchy flours in boiling water into smooth, pliable doughs (eba from garri, amala from yam flour, pounded yam, fufu from fermented cassava, tuwo shinkafa from rice flour).',
          'These are accompanied by nutrient-dense soups and stews loaded with meats, fish, and green vegetables.'
        ]
      },
      {
        heading: 'Soups, Stews and Flavor Enhancers',
        paragraphs: [
          'Nigerian soups are classified into seed soups (egusi, ogbono), vegetable soups (efo riro, edikaikong, afang), and water/broth soups (banga, pepper soup).',
          'Traditional flavor enhancers include fermented locust beans (iru / dawadawa), ogiri, crayfish, and smoked fish, adding deep umami flavor.'
        ]
      }
    ],
    typesList: [
      { name: 'Seed Soups', description: 'Egusi (melon seed), Ogbono (draw seed soup).' },
      { name: 'Vegetable Soups', description: 'Efo Riro, Edikaikong, Afang, Okra soup.' },
      { name: 'Swallow Staples', description: 'Pounded Yam, Amala, Eba, Fufu, Semovita, Tuwo Shinkafa.' },
      { name: 'Rice Dishes', description: 'Nigerian Jollof rice, Fried rice, Ofada rice with banga or Ayamase stew.' }
    ],
    characteristics: [
      'Vibrant colors from palm oil, tomatoes, peppers, and green leafy vegetables.',
      'Complex umami flavors from smoked fish, crayfish, and fermented seeds.',
      'High carbohydrate and protein content providing sustained energy.'
    ],
    advantages: [
      'Celebrates rich cultural heritage and indigenous agricultural produce.',
      'Exceptional nutritional balance combining complex carbs, leafy greens, and quality proteins.',
      'High commercial viability in local and international catering markets.'
    ],
    disadvantages: [
      'Preparation from scratch (peeling yams, pounding, grinding melon seeds) is labor-intensive.',
      'High palm oil content requires moderation for cardiovascular health.'
    ],
    table: {
      title: 'Traditional Nigerian Swallows and Source Ingredients',
      headers: ['Swallow Name', 'Source Ingredient / Tuber', 'Preparation Method'],
      rows: [
        ['Pounded Yam (Iyan)', 'White Yam (Dioscorea rotundata)', 'Boiled yam pounded smooth in mortar or machine'],
        ['Amala', 'Yam Peel Flour (Elu)', 'Stirred into boiling water until thick and smooth'],
        ['Eba', 'Garri (Processed Cassava)', 'Stirred briskly into boiling water'],
        ['Tuwo Shinkafa', 'Rice / Rice Flour', 'Mashed soft rice cooked into pliable dough']
      ]
    },
    diagram: {
      title: 'Traditional West African Meal Structure',
      ascii:
        '   [Swallow Ball (Eba/Pounded Yam)] ──► Dipped into ──► [Rich Soup (Egusi/Efo) + Meat/Fish]',
      description: 'Structural pairing of swallow staples and nutrient-dense soups in West African dining.'
    },
    workedExamples: [
      {
        problem: 'If 1kg of garri absorbs 1.5 liters of boiling water during eba preparation, calculate the total weight of the prepared eba swallow.',
        steps: [
          'Identify formula: Total Weight = Dry Garri Weight + Water Weight.',
          'Garri = 1kg, Water = 1.5kg (1.5 liters).',
          'Total Weight = 1kg + 1.5kg = 2.5kg.'
        ],
        answer: '2.5 kg of eba.'
      }
    ],
    keyPoints: [
      'Nigerian cuisine features starchy swallows paired with rich soups and stews.',
      'Fermented locust beans (iru) and crayfish provide traditional umami flavor.',
      'Egusi and ogbono serve as protein-rich thickening agents for soups.'
    ],
    topicSummary: 'Comprehensive exploration of West African staples, traditional swallows, soups, and indigenous culinary techniques.',
    practiceQuestions: [
      {
        question: 'Which of the following is a traditional Nigerian swallow made from processed fermented cassava?',
        options: ['Amala', 'Pounded Yam', 'Eba (from garri)', 'Tuwo Shinkafa'],
        answer: 'Eba (from garri)',
        explanation: 'Eba is prepared by stirring garri (cassava flakes) into boiling water.'
      },
      {
        question: 'What is "Egusi" derived from?',
        options: ['A leafy vegetable root', 'Melon seeds', 'A fermented bean', 'Pounded yam tuber'],
        answer: 'Melon seeds',
        explanation: 'Egusi is protein-rich melon seed ground to thicken soups.'
      },
      {
        question: 'Amala is traditionally produced from:',
        options: ['Cassava starch', 'Dried yam peel flour (Elu)', 'Milled guinea corn', 'Ground rice grains'],
        answer: 'Dried yam peel flour (Elu)',
        explanation: 'Amala is made from sun-dried yam peel flour yielding a dark brown swallow.'
      },
      {
        question: 'What is the traditional Nigerian term for fermented locust beans used as a seasoning?',
        options: ['Iru / Dawadawa', 'Ogiri', 'Crayfish powder', 'Thyme leaves'],
        answer: 'Iru / Dawadawa',
        explanation: 'Iru (locust beans) adds deep umami flavor to traditional soups.'
      },
      {
        question: 'Which soup uses ground ogbono seeds as its primary thickener?',
        options: ['Egusi soup', 'Ogbono soup', 'Banga soup', 'Pepper soup'],
        answer: 'Ogbono soup',
        explanation: 'Ogbono seeds produce a mucilaginous "draw" soup when cooked.'
      },
      {
        question: 'Pounded yam is prepared primarily from which raw ingredient?',
        options: ['Cassava tuber', 'White yam (Dioscorea rotundata)', 'Sweet potato', 'Cocoyam'],
        answer: 'White yam (Dioscorea rotundata)',
        explanation: 'Pounded yam is made by boiling and pounding white yams until smooth.'
      }
    ]
  }
];
