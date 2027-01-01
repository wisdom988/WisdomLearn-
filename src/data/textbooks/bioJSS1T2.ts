import type {LessonTopic} from '../../types';

export const BIO_JSS1_T2_TOPICS: LessonTopic[] = [
  {
    id: 'jss1-biology-t2-s1',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'biology',
    order: 1,
    title: 'Classes of Food & Functions',
    summary: 'Exploring the seven essential food nutrients (carbohydrates, proteins, fats, vitamins, minerals, water, roughage), local Nigerian sources, and roles.',
    readMinutes: 12,
    notes: [
      'Body-building = **Proteins**; Energy-giving = **Carbohydrates & Fats**; Protective = **Vitamins & Minerals**!',
      '**Water and Roughage (fibre)** supply zero calories yet keep digestion, blood, and cooling running smoothly!',
    ],
    introduction:
      'A plate of rice, beans, fish, palm oil, steamed spinach, and cool water fuels every heartbeat, jump, and exam thought! Knowing the **seven classes of food** lets you pick smart meals for strength, growth, and disease resistance.',
    definitions: [
      {term: 'Carbohydrates', meaning: 'Main quick-energy nutrients made of C, H, O (**yam, rice, maize, cassava, plantain**).'},
      {term: 'Proteins', meaning: 'Body-building nutrients made of amino acids containing C, H, O, **N** (**beans, fish, eggs, meat, groundnuts, soya**).'},
      {term: 'Fats & Oils (Lipids)', meaning: 'Concentrated stored energy (~**2× energy of carbs!**), insulation, and organ cushioning (**palm oil, groundnut oil, butter**).'},
      {term: 'Roughage (Dietary Fibre)', meaning: 'Indigestible plant cellulose adding bulk that pushes food smoothly along the gut (**vegetables, fruits, whole grains**).'},
    ],
    formulas: [
      {label: 'Food Test Quick Trio', expression: 'Starch + Iodine → Blue-Black  |  Protein + Biuret → Purple  |  Fat + Paper → Translucent Spot', notes: 'Easy practical questions appearing from JSS1 straight to SS3 WAEC!'},
    ],
    sections: [
      {
        heading: 'Vitamins, Minerals & Water',
        paragraphs: [
          '**Vitamins** protect health in tiny amounts: **A** (eyes), **B** (nerves), **C** (gums/healing), **D** (strong bones). **Minerals**: **Calcium** (bones/teeth), **Iron** (red blood haemoglobin), **Iodine** (thyroid). **Water** (~65–70% of body mass) dissolves wastes, cools sweat, and transports blood.',
        ],
      },
    ],
    typesList: [
      {name: 'Energy-Giving', description: 'Carbohydrates & Lipids.', example: 'Garri, yam, palm oil.'},
      {name: 'Body-Building', description: 'Proteins.', example: 'Beans, eggs, chicken, fish.'},
      {name: 'Protective & Regulatory', description: 'Vitamins, Minerals, Water, Fibre.', example: 'Oranges, ugu leaves, water.'},
    ],
    characteristics: [
      'Proteins contain **nitrogen (N)** — carbohydrates and fats do NOT.',
      'Excess carbohydrates convert smoothly to stored glycogen and body fat.',
      'Boiling vegetables too long destroys heat-sensitive **Vitamin C**!',
    ],
    advantages: [
      'Varied Nigerian staples easily supply all seven nutrient classes affordably.',
    ],
    disadvantages: [
      'Relying solely on starchy staples (*garri/rice* without beans, fish, or greens) causes hidden malnutrition.',
    ],
    table: {
      title: 'Summary of the Seven Classes of Food',
      headers: ['Nutrient', 'Main Function', 'Nigerian Food Sources'],
      rows: [
        ['Carbohydrates', 'Primary quick energy', 'Yam, rice, maize, garri'],
        ['Proteins', 'Growth & tissue repair', 'Beans, fish, eggs, groundnut'],
        ['Fats & Oils', 'Stored energy & warmth', 'Palm oil, groundnut oil, avocado'],
        ['Vitamins / Minerals', 'Protect against disease', 'Oranges, carrots, ugu, milk'],
        ['Water / Roughage', 'Transport / prevent constipation', 'Clean water, leafy greens, mango'],
      ],
    },
    diagram: {
      title: 'Three Functional Food Groups',
      ascii: '  [Carbs + Fats] -> ENERGY  |  [Proteins] -> BUILD & REPAIR  |  [Vitamins/Minerals/Water/Fibre] -> PROTECT',
      description: 'Combining all three pillars on one plate ensures complete nutrition.',
    },
    workedExamples: [
      {
        problem: 'Classify each nutrient inside a Nigerian meal of **beans porridge with palm oil and sliced oranges**.',
        steps: [
          'Beans → **Protein** (+ carbohydrate & fibre).',
          'Palm oil → **Fat/Oil** (+ Vitamin A!).',
          'Oranges → **Vitamin C**, **water**, natural sugar, and **roughage**.',
        ],
        answer: 'Complete mix of protein, carbs, fats, vitamins, water, and roughage.',
      },
    ],
    keyPoints: [
      'Carbs give quick energy; fats give concentrated energy & insulation.',
      'Proteins build and repair growing cells (contain nitrogen).',
      'Fibre prevents constipation; water runs transport and cooling.',
      'Iodine turns starch blue-black; greasy spot flags fats/oils.',
    ],
    topicSummary: 'The seven classes of food supply energy, growth materials, disease defence, and smooth digestion.',
    practiceQuestions: [
      {question: 'Name the seven classes of food.', answer: 'Carbohydrates, proteins, fats & oils, vitamins, mineral salts, water, and roughage (fibre).'},
      {question: 'Which extra chemical element distinguishes proteins from carbohydrates and fats?', answer: 'Nitrogen (N) (sometimes sulphur/phosphorus).'},
      {question: 'State the role of roughage (dietary fibre) in the human digestive tract.', answer: 'Adds bulk stimulating peristalsis, preventing constipation.'},
      {question: 'List two good Nigerian plant sources of protein.', answer: 'Cowpea/beans, soya beans, groundnuts, egusi/melon seeds.'},
      {question: 'Which nutrient produces a permanent translucent greasy mark on white paper?', answer: 'Fats and oils (lipids).'},
      {question: 'Give two major functions of water in the human body.', answer: 'Solvent for chemical reactions/blood transport, temperature cooling via sweat, excretion of urea in urine.'},
    ],
  },
  {
    id: 'jss1-biology-t2-s2',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'biology',
    order: 2,
    title: 'Balanced Diet & Deficiency Signs',
    summary: 'Planning balanced daily plates and diagnosing classic deficiency diseases (kwashiorkor, marasmus, scurvy, rickets, goitre, anaemia, night blindness).',
    readMinutes: 12,
    notes: [
      'A **balanced diet** holds **all 7 food classes in the RIGHT proportions** matching age, sex, and activity!',
      'Memorise **kwashiorkor** (protein lack), **scurvy** (Vit C), **rickets** (Vit D/Ca), **goitre** (iodine), **anaemia** (iron)!',
    ],
    introduction:
      'Eating mountains of food does **NOT** guarantee good health if key nutrients go missing! A **balanced diet** prevents painful **deficiency diseases** that stunt growth, weaken bones, and drain classroom focus.',
    definitions: [
      {term: 'Balanced Diet', meaning: 'Daily meal plan supplying all **seven classes of food** in proper quantities for good health.'},
      {term: 'Malnutrition', meaning: 'Poor health caused by **too little**, **too much**, or **imbalanced** nutrients (*undernutrition* or *obesity*).'},
      {term: 'Kwashiorkor', meaning: 'Severe **protein deficiency** in toddlers showing **swollen belly (oedema), thin limbs, reddish-brittle hair, stunted growth**.'},
      {term: 'Anaemia', meaning: 'Low red blood cell haemoglobin from **iron deficiency**, causing fatigue, pale gums/palms, and dizziness.'},
    ],
    formulas: [
      {label: 'Healthy Plate Balance Rule', expression: '½ Vegetables & Fruits  +  ¼ Whole Carbs (Rice/Yam)  +  ¼ Protein (Beans/Fish/Egg)  +  Clean Water', notes: 'Growing teens, pregnant women, and manual workers need extra protein/energy!'},
    ],
    sections: [
      {
        heading: 'Sunshine & Strong Bones (Vitamin D)',
        paragraphs: [
          'Brief safe morning sunlight lets human skin manufacture **Vitamin D**, helping the gut absorb **calcium** for rock-strong teeth and straight leg bones — preventing **rickets**!',
        ],
      },
    ],
    typesList: [
      {name: 'Kwashiorkor vs Marasmus', description: 'Kwashiorkor = low protein; Marasmus = severe lack of BOTH protein & calories (extreme wasting).', example: 'Prevented by balanced weaning meals.'},
      {name: 'Vitamin Deficiencies', description: 'A → night blindness; B₁ → beriberi; C → scurvy; D → rickets.', example: 'Cured rapidly by targeted foods.'},
      {name: 'Mineral Deficiencies', description: 'Iron → anaemia; Iodine → goitre; Calcium → weak bones.', example: 'Use iodised salt!'},
    ],
    characteristics: [
      'Even wealthy people can suffer malnutrition (obesity, diabetes) from sugary junk food.',
      'Boiling oranges/vegetables destroys Vitamin C — eat fresh fruits daily!',
      'Adding **iodised salt** to cooking practically eliminates goitre.',
    ],
    advantages: [
      'Balanced eating sharpens memory, immunity, stamina, and healthy teenage growth.',
    ],
    disadvantages: [
      'Skipping iron/protein causes chronic fatigue and poor school concentration.',
    ],
    table: {
      title: 'Classic Deficiency Diseases Diagnostic Table',
      headers: ['Missing Nutrient', 'Deficiency Disease', 'Main Visible Sign'],
      rows: [
        ['Protein', 'Kwashiorkor', 'Swollen belly, reddish thin hair, slow growth'],
        ['Vitamin A', 'Night blindness', 'Poor vision in dim light'],
        ['Vitamin C', 'Scurvy', 'Bleeding spongy gums, slow wound healing'],
        ['Vitamin D / Calcium', 'Rickets', 'Soft bowed legs, weak bones'],
        ['Iron', 'Anaemia', 'Tiredness, pale lips/palms'],
        ['Iodine', 'Goitre', 'Swollen thyroid gland in neck'],
      ],
    },
    diagram: {
      title: 'Balanced Meal Plate Guide',
      ascii: '        . - - - - - .\n      /  Fruits &   |  Grains/Yam  \\\n     |   Vegetables |   (1/4)       |\n     |     (1/2)    +---------------|\n      \\             |  Protein(1/4)/\n        \' - - - - - \'    + Clean Water!',
      description: 'Filling half the plate with vegetables and fruits packs protective vitamins and fibre.',
    },
    workedExamples: [
      {
        problem: 'A boy develops **bleeding gums** and slow-healing cuts, while his sister shows a **swollen neck**. Diagnose both missing nutrients and suggest Nigerian food fixes.',
        steps: [
          'Bleeding gums = **Scurvy** → missing **Vitamin C** → eat **oranges, pawpaw, mango, guava**.',
          'Swollen neck = **Goitre** → missing **Iodine** → cook with **iodised salt & seafood**.',
        ],
        answer: 'Boy: Vitamin C (oranges/guava). Sister: Iodine (iodised salt/fish).',
      },
    ],
    keyPoints: [
      'Balanced diet = all 7 classes in right proportions for age/activity.',
      'Protein → kwashiorkor; Iron → anaemia; Iodine → goitre.',
      'Vit A → night blindness; Vit C → scurvy; Vit D → rickets.',
      'Too much fatty/sugary food also counts as malnutrition (obesity).',
    ],
    topicSummary: 'Balancing daily plates across all seven nutrients prevents deficiency diseases and supports strong growth.',
    practiceQuestions: [
      {question: 'Define a balanced diet clearly.', answer: 'A diet containing all seven classes of food in the correct proportions needed for good health, energy, and growth.'},
      {question: 'Which deficiency disease causes bleeding gums, and which fruit helps cure it?', answer: 'Scurvy (Vitamin C deficiency); cured by citrus fruits like oranges, lemons, guava, or pawpaw.'},
      {question: 'Distinguish between kwashiorkor and rickets by cause and symptom.', answer: 'Kwashiorkor: protein lack (swollen belly, stunted growth, reddish hair). Rickets: Vitamin D/calcium lack (soft bowed leg bones).'},
      {question: 'Why does Nigeria encourage families to use iodised table salt?', answer: 'To supply trace iodine that prevents goitre (swollen thyroid gland) and supports healthy brain growth.'},
      {question: 'Name two iron-rich foods that help prevent anaemia.', answer: 'Liver, red meat, beans, spinach/ugu leaves, eggs, fish.'},
      {question: 'Explain why eating only plain white rice every day leads to malnutrition even if your stomach feels full.', answer: 'It supplies mainly carbohydrate energy while missing adequate protein, fats, vitamins, minerals, and fibre.'},
    ],
  },
  {
    id: 'jss1-biology-t2-s3',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'biology',
    order: 3,
    title: 'Human Digestive System Overview',
    summary: 'Tracing food along the alimentary canal (mouth → oesophagus → stomach → small & large intestines → anus) and key enzyme break-downs.',
    readMinutes: 12,
    notes: [
      '**Chemical digestion** uses **enzymes** to turn giant insoluble food into tiny soluble molecules ready for blood absorption!',
      'Final end-products: **Carbs → Glucose**, **Proteins → Amino Acids**, **Fats → Fatty Acids + Glycerol**!',
    ],
    introduction:
      'A piece of pounded yam cannot squeeze through microscopic blood vessel walls! Your **9-metre-long digestive system** slices, churns, bathes in acid and enzymes, and absorbs pure fuel straight into your bloodstream.',
    definitions: [
      {term: 'Digestion', meaning: 'Breaking large insoluble food chunks into small soluble molecules absorbed into blood.'},
      {term: 'Peristalsis', meaning: 'Wave-like rhythmic squeezing of gut muscles pushing food forward (even upside down!).'},
      {term: 'Enzyme', meaning: 'Biological protein catalyst speeding up chemical breakdown of food molecules.'},
      {term: 'Villi', meaning: 'Tiny finger-like folds lining the **small intestine (ileum)** boosting absorption area.'},
    ],
    formulas: [
      {label: 'End-Products of Digestion Trio', expression: 'Starch → Glucose   |   Protein → Amino Acids   |   Fats → Fatty Acids + Glycerol', notes: 'Small intestine completes **both digestion AND absorption**!'},
    ],
    sections: [
      {
        heading: 'Journey of Food Step by Step',
        paragraphs: [
          '1. **Mouth**: Teeth chew + **salivary amylase** starts starch → maltose. 2. **Oesophagus**: Peristalsis pushes ball (*bolus*). 3. **Stomach**: **HCl** kills germs + **pepsin** starts protein breakdown. 4. **Small Intestine**: **Bile** (from liver) emulsifies fats; **pancreatic & intestinal juices** finish all nutrients → absorbed via **villi**. 5. **Large Intestine (Colon)**: Reabsorbs **water** → forms faeces → stored in rectum → egested via anus.',
        ],
      },
    ],
    typesList: [
      {name: 'Mechanical Digestion', description: 'Chewing by teeth & churning by stomach.', example: 'Bigger surface area.'},
      {name: 'Chemical Digestion', description: 'Enzymes breaking large molecules apart.', example: 'Amylase, pepsin, lipase.'},
    ],
    characteristics: [
      '**Liver** makes **bile** (stored in gall bladder) — **not an enzyme**, it physically breaks fat drops smaller (*emulsification*).',
      'Stomach lining coats itself in protective **mucus** against strong HCl acid.',
      'Diarrhoea happens when the colon fails to reabsorb enough water.',
    ],
    advantages: [
      'Complete breakdown feeds trillions of body cells efficiently from ordinary meals.',
    ],
    disadvantages: [
      'Skipping meals + heavy stress irritates stomach mucus causing painful **ulcers**.',
    ],
    table: {
      title: 'Quick Digestive Organ Roles Table',
      headers: ['Organ', 'Juice / Secretion', 'Main Action'],
      rows: [
        ['Mouth', 'Saliva (amylase)', 'Chewing + starch → maltose'],
        ['Stomach', 'Gastric juice (HCl + pepsin)', 'Kills germs + protein digestion'],
        ['Liver / Gall Bladder', 'Bile (no enzyme)', 'Emulsifies fats into droplets'],
        ['Small Intestine', 'Pancreatic + intestinal enzymes', 'Finishes digestion + villi absorption'],
        ['Large Intestine', 'None', 'Absorbs water; forms faeces'],
      ],
    },
    diagram: {
      title: 'Linear Path of the Alimentary Canal',
      ascii: '  [Mouth] -> [Oesophagus] -> [Stomach] -> [Small Intestine (Absorb!)] -> [Large Intestine] -> [Anus]',
      description: 'Accessory glands (liver, gall bladder, pancreas) pour juices cleanly into the small intestine.',
    },
    workedExamples: [
      {
        problem: 'Trace where a bite of **fried egg** (protein + fat) gets chemically digested and name its final absorbed units.',
        steps: [
          '**Protein** begins digestion in **stomach** (pepsin), finishes in **small intestine** → absorbed as **amino acids**.',
          '**Fat** is emulsified by **bile** and digested by **lipase** in **small intestine** → absorbed as **fatty acids + glycerol**.',
        ],
        answer: 'Digested across stomach & small intestine; absorbed as amino acids, fatty acids, and glycerol.',
      },
    ],
    keyPoints: [
      'Peristalsis pushes food steadily down the entire canal.',
      'Stomach acid kills swallowed germs and activates pepsin.',
      'Bile emulsifies fats (physical, not an enzyme).',
      'Small intestine absorbs digested food via villi; large intestine absorbs water.',
    ],
    topicSummary: 'Coordinated chewing, acid, bile, enzymes, and villi transform solid meals into absorbable cell fuel.',
    practiceQuestions: [
      {question: 'Name the wave-like muscle movement that pushes food down the oesophagus.', answer: 'Peristalsis.'},
      {question: 'State the final digested products of carbohydrates, proteins, and fats.', answer: 'Glucose (carbs), amino acids (proteins), fatty acids & glycerol (fats).'},
      {question: 'Give two functions of hydrochloric acid inside the human stomach.', answer: 'Kills harmful swallowed bacteria and provides acidic medium needed for pepsin to digest proteins.'},
      {question: 'Which organ produces bile and what is bile’s job?', answer: 'Produced by the liver (stored in gall bladder); emulsifies large fat globules into tiny droplets.'},
      {question: 'Distinguish between the main absorption role of the small intestine vs the large intestine.', answer: 'Small intestine absorbs digested nutrients (glucose, amino acids, lipids); large intestine mainly absorbs water.'},
      {question: 'What are villi and how do they help absorption?', answer: 'Tiny finger-like projections inside the small intestine that hugely expand surface area for fast absorption into blood.'},
    ],
  },
  {
    id: 'jss1-biology-t2-s4',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'biology',
    order: 4,
    title: 'Respiratory System & Breathing',
    summary: 'Tracing air from nostrils to alveoli, inhalation vs exhalation rib/diaphragm mechanics, inspired vs expired air, and lung health.',
    readMinutes: 12,
    notes: [
      '**Inhalation**: diaphragm **contracts & FLATTENS** + ribs lift **UP/OUT** → chest volume ↑ → air rushes **IN**!',
      'Exhaled air holds **MORE CO₂ (~4%)** and **less O₂ (~16%)** than inhaled air (**0.04% CO₂, 21% O₂**)!',
    ],
    introduction:
      'You take roughly **20,000 breaths every single day** without thinking! Inside your chest, millions of delicate air sacs (**alveoli**) swap fresh life-giving **oxygen** for waste **carbon dioxide** every single heartbeat.',
    definitions: [
      {term: 'Breathing (Ventilation)', meaning: 'Physical pumping of air into (**inhalation**) and out of (**exhalation**) the lungs.'},
      {term: 'Cellular Respiration', meaning: 'Chemical breakdown of **glucose inside cells** releasing energy (ATP), CO₂, and water.'},
      {term: 'Alveoli (Air Sacs)', meaning: 'Millions of grape-like microscopic lung sacs where **gas exchange** diffuses into blood capillaries.'},
      {term: 'Diaphragm', meaning: 'Dome-shaped sheet of muscle below the lungs separating chest from abdomen.'},
    ],
    formulas: [
      {label: 'Aerobic Cellular Respiration', expression: 'Glucose + Oxygen  →  Carbon Dioxide + Water + ENERGY (ATP)', notes: 'Exact opposite of photosynthesis!'},
    ],
    sections: [
      {
        heading: 'Airway Path Step by Step',
        paragraphs: [
          '**Nostrils** (warm, filter dust) → **Pharynx / Larynx** (voice box) → **Trachea** (windpipe ringed with tough cartilage) → **Bronchi** (left/right forks) → **Bronchioles** → **Alveoli** (gas exchange!).',
        ],
      },
      {
        heading: 'Protecting Your Lungs',
        paragraphs: [
          'Avoid **cigarette smoke, generator exhaust, heavy Harmattan dust, and indoor charcoal fumes** — tar clogs cilia, triggers chronic cough, asthma, and lung cancer.',
        ],
      },
    ],
    typesList: [
      {name: 'Inhalation (Breathing In)', description: 'Diaphragm flattens down; ribs move up & out.', example: 'Pressure drops below outside air.'},
      {name: 'Exhalation (Breathing Out)', description: 'Diaphragm relaxes up (dome); ribs drop down & in.', example: 'Pressure pushes CO₂ air out.'},
    ],
    characteristics: [
      'Rings of **C-shaped cartilage** keep the trachea open so it never collapses.',
      'Alveoli are **thin-walled (1 cell thick), moist, vast in area, and packed with blood capillaries**.',
      'Exhaled air turns **clear limewater milky** (confirming CO₂!).',
    ],
    advantages: [
      'Steady oxygen delivery fuels muscles, heart, and sharp brain concentration.',
    ],
    disadvantages: [
      'Smoking destroys delicate alveolar walls permanently (emphysema).',
    ],
    table: {
      title: 'Inhaled Air vs Exhaled Air Composition',
      headers: ['Gas', 'Inhaled Air', 'Exhaled Air'],
      rows: [
        ['Oxygen (O₂)', '~21%', '~16%'],
        ['Carbon Dioxide (CO₂)', '~0.04%', '~4%'],
        ['Nitrogen (N₂)', '~78%', '~78% (unused)'],
        ['Water Vapour', 'Variable (less)', 'Saturated (more)'],
      ],
    },
    diagram: {
      title: 'Airway Branching to Alveoli',
      ascii: '  [Nose] -> [Trachea (cartilage rings)] -> [Bronchi] -> [Bronchioles] -> (Alveoli <-> Blood)',
      description: 'Oxygen diffuses into red blood cells while carbon dioxide diffuses out to be exhaled.',
    },
    workedExamples: [
      {
        problem: 'Explain why **nitrogen stays unchanged at ~78%** in both inhaled and exhaled air.',
        steps: [
          'Body cells cannot chemically use atmospheric nitrogen gas (`N₂`).',
          'So the exact same amount breathed in simply flows straight back out unused.',
        ],
        answer: 'Humans do not absorb or metabolise atmospheric nitrogen gas.',
      },
    ],
    keyPoints: [
      'Inhale = diaphragm flattens, ribs up/out, volume ↑. Exhale = opposite.',
      'Alveoli exchange O₂ into blood and CO₂ out by diffusion.',
      'Exhaled air contains ~16% O₂, ~4% CO₂, and more water vapour.',
      'Always avoid smoke, exhaust fumes, and indoor charcoal gas.',
    ],
    topicSummary: 'Muscular rib-diaphragm breathing supplies oxygen to millions of thin alveoli and clears toxic CO₂ continuously.',
    practiceQuestions: [
      {question: 'Trace the pathway of inhaled air from the nostrils to the alveoli.', answer: 'Nostrils → pharynx/larynx → trachea → bronchi → bronchioles → alveoli.'},
      {question: 'What happens to the diaphragm and rib cage during inhalation?', answer: 'Diaphragm contracts and flattens downward; ribs move upward and outward, expanding chest volume.'},
      {question: 'Why does exhaled air turn clear limewater milky?', answer: 'Exhaled air contains elevated carbon dioxide (~4%), reacting with limewater to form milky CaCO₃.'},
      {question: 'State the role of cartilage rings surrounding the trachea.', answer: 'Keep the windpipe permanently open so air flows smoothly without collapsing.'},
      {question: 'Give two structural features that make alveoli ideal for gas exchange.', answer: 'Huge total surface area, very thin (one-cell-thick) walls, moist lining, rich capillary blood supply.'},
      {question: 'State two dangers of tobacco smoking to the respiratory system.', answer: 'Tar damages cilia/causes lung cancer; carbon monoxide cuts blood oxygen; irritation triggers chronic bronchitis/asthma.'},
    ],
  },
  {
    id: 'jss1-biology-t2-s5',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'biology',
    order: 5,
    title: 'Circulatory System Basics',
    summary: 'Exploring heart pumping, arteries vs veins vs capillaries, and the four blood components (RBC, WBC, platelets, plasma).',
    readMinutes: 12,
    notes: [
      '**Arteries** carry blood **A**way from heart (**thick elastic walls**); **Veins** return blood **to** heart (**valves!**)!',
      '**RBC** = O₂ carrier; **WBC** = fights germs; **Platelets** = clotting; **Plasma** = liquid carrier!',
    ],
    introduction:
      'Imagine a nonstop delivery network inside your chest pushing blood around **~100,000 km of vessels** every single day! Your **heart, blood vessels, and blood** deliver oxygen, food, and immunity while clearing waste non-stop.',
    definitions: [
      {term: 'Heart', meaning: 'Four-chambered muscular pump (**left/right atria & ventricles**) circulating blood continuously.'},
      {term: 'Artery / Vein / Capillary', meaning: '**Artery**: away from heart (high pressure); **Vein**: toward heart (low pressure + valves); **Capillary**: microscopic exchange wall.'},
      {term: 'Haemoglobin', meaning: 'Iron-containing red pigment inside **red blood cells** binding oxygen tightly.'},
    ],
    formulas: [
      {label: 'Healthy Pulse Check', expression: 'Normal resting heart rate ≈ 60 – 100 beats/minute', notes: 'Pulse speeds up rapidly during running or fever to supply extra O₂!'},
    ],
    sections: [
      {
        heading: 'Four Parts of Human Blood',
        paragraphs: [
          '**Plasma (55%, pale yellow liquid)**: carries glucose, urea, hormones, CO₂, water. **Red Blood Cells (RBCs)**: disc-shaped, no nucleus, carry O₂ via haemoglobin. **White Blood Cells (WBCs)**: engulf microbes & make antibodies. **Platelets**: cell fragments clotting cuts to halt bleeding!',
        ],
      },
    ],
    typesList: [
      {name: 'Arteries', description: 'Thick muscular walls, narrow lumen, high pressure.', example: 'Aorta (largest artery).'},
      {name: 'Veins', description: 'Thinner walls, wide lumen, **valves** prevent backflow.', example: 'Vena cava.'},
      {name: 'Capillaries', description: 'One-cell-thick leaky walls connecting arteries→veins.', example: 'Tissue exchange beds.'},
    ],
    characteristics: [
      'The **left ventricle wall** is thickest because it pumps blood to the whole body.',
      'Valves act like one-way doors stopping blood flowing backwards.',
      'Regular exercise strengthens the heart muscle and cuts disease risk.',
    ],
    advantages: [
      'Rapid closed transport distributes heat, nutrients, O₂, and white blood cells everywhere instantly.',
    ],
    disadvantages: [
      'High-salt, fatty diets clog arteries raising hypertension and heart-attack risk.',
    ],
    table: {
      title: 'Arteries vs Veins vs Capillaries',
      headers: ['Vessel', 'Direction', 'Wall Thickness', 'Valves?'],
      rows: [
        ['Artery', 'Away from heart', 'Thick & elastic', 'No (high pressure)'],
        ['Vein', 'Toward heart', 'Thin & softer', 'YES (stop backflow)'],
        ['Capillary', 'Links artery → vein', '1 cell thick', 'No'],
      ],
    },
    diagram: {
      title: 'Closed Double-Loop Blood Flow',
      ascii: '  [Heart Right] -> [Lungs (gain O2)] -> [Heart Left] -> [Body Tissues] -> [Heart Right]',
      description: 'Blood passes through the heart twice per complete trip (pulmonary + systemic circuits).',
    },
    workedExamples: [
      {
        problem: 'Explain what happens when you **accidentally scrape your knee**, matching the two blood cells involved in protection.',
        steps: [
          '**Platelets** rush to the cut and form a mesh **blood clot** stopping blood loss.',
          '**White blood cells (WBCs)** engulf invading bacteria entering the wound, stopping infection.',
        ],
        answer: 'Platelets clot the cut to stop bleeding; white blood cells destroy invading germs.',
      },
    ],
    keyPoints: [
      'Arteries = Away (thick wall); Veins = to heart (valves); Capillaries = exchange.',
      'RBC = oxygen (haemoglobin); WBC = defence; Platelets = clotting; Plasma = liquid transport.',
      'Left ventricle pumps strongest across the entire body.',
      'Exercise and low-salt balanced meals protect heart health.',
    ],
    topicSummary: 'The heart, blood vessels, and four blood components run non-stop transport, clotting, and immune defence.',
    practiceQuestions: [
      {question: 'Name the four components of human blood and state one main function of each.', answer: 'Plasma (transports water/nutrients/urea), RBC (carries O₂), WBC (fights disease), Platelets (blood clotting).'},
      {question: 'Give three differences between arteries and veins.', answer: 'Arteries: away from heart, thick walls, narrow lumen, no valves. Veins: toward heart, thinner walls, wide lumen, have valves.'},
      {question: 'Why do capillaries have walls only one cell thick?', answer: 'To minimise diffusion distance so oxygen, glucose, and CO₂ pass swiftly between blood and body cells.'},
      {question: 'State the role of iron-rich haemoglobin inside red blood cells.', answer: 'Combines reversibly with oxygen in the lungs and releases it to active body tissues.'},
      {question: 'Why are valves necessary inside leg veins but not inside most arteries?', answer: 'Venous blood travels under low pressure upward against gravity; valves prevent backflow.'},
      {question: 'Name the largest artery leaving the left ventricle of the human heart.', answer: 'The aorta.'},
    ],
  },
  {
    id: 'jss1-biology-t2-s6',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'biology',
    order: 6,
    title: 'Skeletal System & Movement',
    summary: 'Functions of the 206-bone human skeleton, axial vs appendicular divisions, movable joints (hinge, ball-and-socket), and antagonistic biceps/triceps muscles.',
    readMinutes: 12,
    notes: [
      'Adult humans have **`206 bones`**! **Tendons** link **muscle → bone**; **Ligaments** link **bone → bone**!',
      'Muscles **ONLY PULL** — they never push! That is why **biceps & triceps** work in **antagonistic pairs**!',
    ],
    introduction:
      'Without a rigid framework inside you, you would collapse like a jellyfish on the floor! Your **skeleton, joints, and opposing muscles** protect delicate organs, make blood cells inside marrow, and power every sprint and jump.',
    definitions: [
      {term: 'Skeleton', meaning: 'Internal framework of rigid bones & cartilage giving **support, protection, shape, movement, and blood cell production**.'},
      {term: 'Joint', meaning: 'Place where **two or more bones meet** (fixed skull, slightly movable spine, freely movable limb).'},
      {term: 'Ligament vs Tendon', meaning: '**Ligament** joins **bone to bone**; **Tendon** joins **muscle to bone**.'},
      {term: 'Antagonistic Muscles', meaning: 'Pair of opposing muscles: when one contracts (**biceps bends arm**), the other relaxes (**triceps**).'},
    ],
    formulas: [
      {label: 'Bone-Connection Memory Key', expression: 'Ligament = Bone–Bone  |  Tendon = Muscle–Bone  |  Cartilage = Smooth Cushion', notes: 'Easy guaranteed exam distinction!'},
    ],
    sections: [
      {
        heading: 'Two Main Divisions of the Skeleton',
        paragraphs: [
          '1. **Axial Skeleton** (central core): **skull** (protects brain), **vertebral column/spine** (protects spinal cord), **rib cage & sternum** (protects heart & lungs). 2. **Appendicular Skeleton**: **limbs** (arms, legs) + **pectoral/pelvic girdles**.',
        ],
      },
    ],
    typesList: [
      {name: 'Hinge Joint', description: 'Swings back-and-forth in 1 plane (180°).', example: 'Elbow, knee, fingers.'},
      {name: 'Ball-and-Socket Joint', description: 'Spins freely in all directions (360°).', example: 'Shoulder, hip.'},
      {name: 'Immovable (Fixed) Joint', description: 'Locked tight with sutures.', example: 'Adult skull bones.'},
    ],
    characteristics: [
      '**Synovial fluid** lubricates movable joints to slash painful bone-on-bone friction.',
      'Red bone marrow inside long bones (femur) manufactures **new red and white blood cells**.',
      'Sit upright with straight spine to protect discs and posture.',
    ],
    advantages: [
      'Internal endoskeleton grows alongside the body smoothly without moulting.',
    ],
    disadvantages: [
      'Sprains tear ligaments; fractures crack bones — always immobilise and visit a clinic!',
    ],
    table: {
      title: 'Hinge vs Ball-and-Socket Joints',
      headers: ['Joint Type', 'Range of Motion', 'Body Examples'],
      rows: [
        ['Hinge', '1 plane (bend/straighten)', 'Elbow, knee'],
        ['Ball-and-socket', 'All planes (rotation)', 'Shoulder, hip'],
        ['Fixed / Suture', 'None (protective)', 'Skull cranium'],
      ],
    },
    diagram: {
      title: 'Antagonistic Muscle Pair (Bending Arm)',
      ascii: '   Biceps (CONTRACTS/shortens) ===> pulls forearm UP!\n   Triceps (RELAXES/lengthens)  ===> stretches smoothly!\n   (Swap actions to straighten the arm cleanly!)',
      description: 'Because muscles only pull, every joint needs opposing partners.',
    },
    workedExamples: [
      {
        problem: 'Explain what happens to your **biceps and triceps** when you **straighten your arm** to push a door open.',
        steps: [
          'Straightening (extending) the elbow pulls the forearm downward/straight.',
          '**Triceps contracts (shortens)** while **biceps relaxes (lengthens)**.',
        ],
        answer: 'Triceps contracts; biceps relaxes.',
      },
    ],
    keyPoints: [
      '5 skeleton jobs: support, protection, shape, movement, blood cell production.',
      'Ligament = bone-to-bone; Tendon = muscle-to-bone; Cartilage = friction pad.',
      'Elbow/knee = hinge joint; Shoulder/hip = ball-and-socket.',
      'Muscles only pull — working in antagonistic pairs.',
    ],
    topicSummary: 'The 206-bone skeleton, lubricated joints, and antagonistic muscles shield organs and produce smooth movement.',
    practiceQuestions: [
      {question: 'State four major functions of the human skeletal system.', answer: 'Support/shape, protection of internal organs, movement (with muscles), and blood cell production in bone marrow.'},
      {question: 'Distinguish clearly between a ligament and a tendon.', answer: 'Ligament binds bone to bone across a joint; tendon attaches skeletal muscle to bone.'},
      {question: 'Give two examples each of hinge joints and ball-and-socket joints.', answer: 'Hinge: elbow, knee. Ball-and-socket: shoulder, hip.'},
      {question: 'Explain why skeletal muscles must work in antagonistic pairs.', answer: 'Because a muscle can only pull (contract) and cannot push; an opposing partner must contract to pull the bone back.'},
      {question: 'Name the fluid inside movable joints that reduces friction.', answer: 'Synovial fluid (assisted by smooth cartilage pads).'},
      {question: 'Which parts of the skeleton protect (a) the brain, (b) the heart and lungs?', answer: '(a) Skull (cranium). (b) Rib cage and sternum (+ spine).'},
    ],
  },
  {
    id: 'jss1-biology-t2-s7',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'biology',
    order: 7,
    title: 'Excretion & Personal Cleanliness',
    summary: 'Naming human excretory organs (kidneys, lungs, skin, liver), wastes removed, and daily personal hygiene practices preventing infection.',
    readMinutes: 11,
    notes: [
      'Four major human excretory organs: **Kidneys** (urine/urea), **Lungs** (CO₂ + vapour), **Skin** (sweat), **Liver** (bile pigments/urea prep)!',
      'Passing faeces is **egestion**, NOT excretion!',
    ],
    introduction:
      'Every running engine releases exhaust fumes — and living cells release toxic chemical wastes too! Removing wastes inside via **excretion** and keeping skin, hair, nails, and clothes spotless via **personal hygiene** keeps your whole body fresh and healthy.',
    definitions: [
      {term: 'Excretion', meaning: 'Removing **metabolic waste products** produced inside cells (`urea, CO₂, sweat salts`).'},
      {term: 'Sweat', meaning: 'Watery waste containing tiny amounts of salt & urea released by skin glands to **cool the body**.'},
      {term: 'Personal Hygiene', meaning: 'Daily cleanliness habits (**bathing, handwashing, brushing teeth, clean clothes, trimmed nails**) preventing germs.'},
    ],
    formulas: [
      {label: '20-Second Handwash Rule', expression: 'Wet → Soap Lather (palms, backs, nails, thumbs) → Scrub 20s → Rinse Clean → Air/Towel Dry', notes: 'Wash **BEFORE eating** and **AFTER using the toilet** every single time!'},
    ],
    sections: [
      {
        heading: 'Why Sweat Smells (And How Bathing Stops It)',
        paragraphs: [
          'Fresh sweat is nearly **odourless**! Unpleasant body odour happens when skin **bacteria** break down stale sweat — bathing daily with soap, wearing fresh washed cotton clothes, and cleaning underarms keep skin healthy and odour-free.',
        ],
      },
    ],
    typesList: [
      {name: 'Kidneys', description: 'Excrete urea, excess water, and mineral salts as urine.', example: 'Drink clean water daily!'},
      {name: 'Lungs', description: 'Excrete carbon dioxide & water vapour.', example: 'Every exhalation.'},
      {name: 'Skin', description: 'Excretes sweat (water + salts + trace urea).', example: 'Cooling during sports.'},
    ],
    characteristics: [
      'Trim fingernails short so dirt and worm eggs cannot hide underneath.',
      'Never share razors, toothbrushes, towels, or combs (prevents ringworm/skin diseases!).',
      'Drink clean water so kidneys flush urea cleanly (pale yellow urine = well hydrated!).',
    ],
    advantages: [
      'Daily hygiene stops diarrhoea, cholera, scabies, ringworm, and body odour effortlessly.',
    ],
    disadvantages: [
      'Holding urine constantly or staying dehydrated strains kidneys and triggers urinary infections.',
    ],
    table: {
      title: 'Human Excretory Organs & Wastes',
      headers: ['Organ', 'Waste Products Removed', 'Exit Form'],
      rows: [
        ['Kidneys', 'Urea, excess water, mineral salts', 'Urine'],
        ['Lungs', 'Carbon dioxide, water vapour', 'Exhaled breath'],
        ['Skin', 'Water, mineral salts, trace urea', 'Sweat'],
        ['Liver', 'Prepares urea & bile pigments', 'Sent to kidney / gut'],
      ],
    },
    diagram: {
      title: 'Clean Hygiene Chain Blocking Disease',
      ascii: '  [Bathing + Soap] + [20s Handwash] + [Clean Clothes] + [Trim Nails]  ===>  Healthy Life!',
      description: 'Simple daily habits block microbes long before they cause costly hospital visits.',
    },
    workedExamples: [
      {
        problem: 'Explain **why dark yellow urine** after afternoon sports tells a student to drink clean water right away.',
        steps: [
          'Sweating lost water while kidneys kept removing the same **urea**.',
          'Urine becomes **highly concentrated** (dark yellow). Drinking water restores healthy hydration.',
        ],
        answer: 'Dark urine signals dehydration; drinking clean water helps kidneys dilute and flush urea safely.',
      },
    ],
    keyPoints: [
      'Kidneys = urine/urea; Lungs = CO₂; Skin = sweat; Liver = urea prep.',
      'Egestion (faeces) ≠ excretion (metabolic waste).',
      'Wash hands with soap before eating and after toilet use.',
      'Never share personal items like combs, towels, or toothbrushes.',
    ],
    topicSummary: 'Internal excretion clears toxic cellular wastes while daily cleanliness blocks skin and foodborne infections.',
    practiceQuestions: [
      {question: 'Name three human excretory organs and one waste product removed by each.', answer: 'Kidneys (urea/urine), lungs (CO₂), skin (sweat/salts).'},
      {question: 'Explain why passing undigested faeces is called egestion instead of excretion.', answer: 'Faeces consist of undigested food that never entered body cells; excretion removes chemical wastes made by cells.'},
      {question: 'State the two most critical times to wash hands with soap and clean water.', answer: 'Before handling/eating food and immediately after using the toilet.'},
      {question: 'Why should students avoid sharing combs, towels, and underwear?', answer: 'Sharing spreads skin/fungal infections such as ringworm, dandruff, and lice.'},
      {question: 'What actually causes unpleasant underarm body odour after sweating?', answer: 'Bacteria on warm damp skin decomposing stale sweat.'},
      {question: 'Give one simple sign that tells you your kidneys are well hydrated.', answer: 'Passing regular pale-yellow (dilute) urine.'},
    ],
  },
  {
    id: 'jss1-biology-t2-s8',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'biology',
    order: 8,
    title: 'Sense Organs & Protection',
    summary: 'Connecting the five human sense organs (eye, ear, nose, tongue, skin) to their stimuli, core parts, and smart everyday protection habits.',
    readMinutes: 12,
    notes: [
      'Every sense organ sends electrical messages straight to the **brain** along sensory **nerves**!',
      'NEVER insert sharp sticks/cotton buds deep into ears or rub eyes with dirty fingers!',
    ],
    introduction:
      'Crossing a busy road safely, tasting ripe mango, smelling smoke early, and reading this page all depend on your **five remarkable sense organs** constantly scanning the world around you.',
    definitions: [
      {term: 'Sense Organ', meaning: 'Specialised organ packed with **receptor cells** detecting specific stimuli and alerting the brain.'},
      {term: 'Stimulus', meaning: 'Change inside or outside the body triggering a response (*light, sound, smell, taste, touch/heat*).'},
      {term: 'Retina & Eardrum', meaning: '**Retina** detects light at back of eye; **eardrum** vibrates with sound waves inside ear.'},
    ],
    formulas: [
      {label: 'Stimulus → Response Link', expression: 'Stimulus  →  Sense Organ (Receptor)  →  Sensory Nerve  →  Brain  →  Response', notes: 'Works in milliseconds to keep you safe!'},
    ],
    sections: [
      {
        heading: 'Caring Safely for Each Sense Organ',
        paragraphs: [
          '**Eyes**: read in bright steady light, keep distance from phone screens, wash dust with clean water, never stare at the sun. **Ears**: keep headphone volume moderate, never poke objects inside ear canal. **Nose/Tongue/Skin**: avoid harsh chemical fumes, scorching hot drinks, and midday sunburn; wash daily.',
        ],
      },
    ],
    typesList: [
      {name: 'Eye (Sight)', description: 'Detects light, colour, distance.', example: 'Cornea, iris, lens, retina.'},
      {name: 'Ear (Hearing & Balance)', description: 'Detects sound vibrations & body balance.', example: 'Pinna, eardrum, cochlea.'},
      {name: 'Nose / Tongue / Skin', description: 'Chemicals (air/food) & touch/pain/temp.', example: 'Smell, taste buds, pressure.'},
    ],
    characteristics: [
      'Your **ear** does TWO jobs: **hearing** AND **keeping body balance** (semicircular canals)!',
      'Four basic tongue tastes: **sweet, sour, salty, bitter** (plus savoury *umami*).',
      'Skin is the **largest organ** of the entire human body.',
    ],
    advantages: [
      'Sharp senses warn immediately against speeding vehicles, fire, spoilt food, and sharp objects.',
    ],
    disadvantages: [
      'Loud headphone music and poking ear canals can cause **permanent deafness**.',
    ],
    table: {
      title: 'The Five Human Sense Organs',
      headers: ['Sense Organ', 'Stimulus Detected', 'Key Care Habit'],
      rows: [
        ['Eye', 'Light', 'Read in good light; never stare at sun'],
        ['Ear', 'Sound & balance', 'Lower volume; never poke sticks inside'],
        ['Nose', 'Airborne chemical odours', 'Avoid toxic fumes; blow gently'],
        ['Tongue', 'Dissolved food chemicals', 'Avoid scalding drinks; brush gently'],
        ['Skin', 'Touch, pressure, heat, pain', 'Bathe daily; shield from burns/cuts'],
      ],
    },
    diagram: {
      title: 'Sense Detection Pathway to the Brain',
      ascii: '  [Light / Sound / Heat] ---> [Sense Organ] ---(Nerve)---> [BRAIN Interprets!]',
      description: 'Eyes see and ears hear, yet it is the brain that actually makes sense of every signal.',
    },
    workedExamples: [
      {
        problem: 'Name the **two distinct jobs** performed by the human ear and state why loud headphone volume damages hearing.',
        steps: [
          'Jobs: **1) Hearing sound waves** and **2) Maintaining body balance**.',
          'Loud noise permanently kills delicate hair cells inside the **cochlea**, causing irreversible hearing loss.',
        ],
        answer: 'Hearing and balance; loud sound damages inner-ear cochlea receptors permanently.',
      },
    ],
    keyPoints: [
      'Five sense organs detect light, sound, odour, taste, and touch/heat/pain.',
      'Ears handle both **hearing** and **balance**.',
      'Skin is the largest human organ.',
      'Never poke sharp objects into ears or stare directly at the sun.',
    ],
    topicSummary: 'Five sensitive organs keep the brain informed continuously — and gentle everyday habits guard them for life.',
    practiceQuestions: [
      {question: 'List the five human sense organs and the stimulus each detects.', answer: 'Eye (light), ear (sound/balance), nose (smell/chemicals), tongue (taste/chemicals), skin (touch, pressure, heat, pain).'},
      {question: 'Besides hearing, what other vital job does the human ear perform?', answer: 'Maintaining body balance (equilibrium).'},
      {question: 'Name the light-sensitive back layer inside the human eye.', answer: 'The retina.'},
      {question: 'Why should cotton buds or hairpins never be pushed deep into the ear canal?', answer: 'They push wax deeper and can puncture the delicate eardrum, causing infection or deafness.'},
      {question: 'Give two ways to protect your eyesight while studying at night.', answer: 'Use steady bright lighting (avoid dim squinting), rest eyes every 30 minutes, keep books ~30 cm away.'},
      {question: 'Name the largest sense organ on the human body.', answer: 'The skin.'},
    ],
  },
];
