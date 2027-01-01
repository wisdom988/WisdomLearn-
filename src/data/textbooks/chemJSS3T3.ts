import type {LessonTopic} from '../../types';

export const CHEM_JSS3_T3_TOPICS: LessonTopic[] = [
  {
    id: 'jss3-chemistry-t3-s1',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 1,
    title: 'Hydrocarbons: Alkanes, Alkenes, Alkynes',
    summary:
      'Compare saturated alkanes and unsaturated alkenes/alkynes, their general formulas, homologous series, and chemical tests.',
    readMinutes: 11,
    notes: [
      'Hydrocarbons are organic compounds made of carbon and hydrogen atoms only.',
      'Alkanes (CₙH₂ₙ₊₂) have single C–C bonds and are saturated.',
      'Alkenes (CₙH₂ₙ) have one C=C double bond; alkynes (CₙH₂ₙ₋₂) have one C≡C triple bond.',
      'Unsaturated hydrocarbons decolourise orange-brown bromine water rapidly.',
    ],
    introduction:
      'Crude oil pumped from the Niger Delta is a rich mixture of hydrocarbons powering vehicles, cooking stoves (LPG), and generators. Understanding the three foundational hydrocarbon families—alkanes, alkenes, and alkynes—opens the door to all organic chemistry.',
    definitions: [
      {term: 'Hydrocarbon', meaning: 'An organic compound composed exclusively of carbon and hydrogen atoms.'},
      {term: 'Homologous series', meaning: 'A family of organic compounds sharing the same general formula, similar chemical properties, and differing by –CH₂–.'},
      {term: 'Saturated hydrocarbon', meaning: 'A hydrocarbon with single covalent bonds only between carbon atoms (alkanes).'},
      {term: 'Unsaturated hydrocarbon', meaning: 'A hydrocarbon containing at least one double (C=C) or triple (C≡C) bond between carbon atoms.'},
    ],
    formulas: [
      {label: 'Alkanes general formula', expression: 'CₙH₂ₙ₊₂', notes: 'n = 1 (methane CH₄), n = 2 (ethane C₂H₆), n = 3 (propane C₃H₈).'},
      {label: 'Alkenes general formula', expression: 'CₙH₂ₙ', notes: 'n ≥ 2: ethene C₂H₄, propene C₃H₆.'},
      {label: 'Alkynes general formula', expression: 'CₙH₂ₙ₋₂', notes: 'n ≥ 2: ethyne C₂H₂ (acetylene), propyne C₃H₄.'},
    ],
    sections: [
      {
        heading: 'Properties and Reactions',
        paragraphs: [
          'As chain length (number of carbons) grows, boiling points increase steadily: C₁–C₄ alkanes are gases (LPG cooking gas), C₅–C₁₇ are liquids (petrol, kerosene, diesel), and heavier chains are waxy solids (paraffin wax, bitumen).',
          'Alkanes undergo substitution reactions with halogens in UV sunlight because all bonds are full. Alkenes and alkynes undergo addition reactions directly across their double or triple bonds without needing UV light.',
        ],
        bullets: [
          'Complete combustion of any hydrocarbon produces CO₂ and H₂O plus heat.',
          'Alkenes (like ethene) polymerise into plastics such as polythene bags.',
          'Ethyne (acetylene) burns in pure oxygen at ~3,000 °C for oxy-acetylene metal welding.',
        ],
      },
      {
        heading: 'Testing for Unsaturation',
        paragraphs: [
          'In the school laboratory, alkanes and alkenes look similar—both can be colourless gases or liquids. To tell them apart, shake each sample with reddish-brown bromine water (Br₂(aq)).',
        ],
        bullets: [
          'Alkane + bromine water: stays orange-brown in the dark (no rapid reaction).',
          'Alkene or alkyne + bromine water: turns colourless immediately (addition reaction).',
          'Ethyne (not ethene) also gives a yellow-red precipitate with ammoniacal silver/copper(I) salts.',
        ],
      },
    ],
    typesList: [
      {name: 'Methane (CH₄)', description: 'Simplest alkane; main component of natural gas and biogas.', example: 'Clean domestic and power-plant fuel'},
      {name: 'Ethene (C₂H₄)', description: 'Simplest alkene; promotes fruit ripening and makes plastics.', example: 'Polythene manufacturing'},
      {name: 'Ethyne (C₂H₂)', description: 'Simplest alkyne; burns with a very hot sooty flame in air.', example: 'Welding torches'},
    ],
    characteristics: [
      'Successive members in each series differ by one –CH₂– unit (14 g/mol).',
      'Alkanes are relatively unreactive except combustion and UV substitution.',
      'Alkenes and alkynes are reactive because double/triple bonds open easily for addition.',
      'Higher carbon-to-hydrogen ratio causes sootier flames (alkynes burn sootiest).',
    ],
    advantages: [
      'Alkanes supply dense portable fuel for cooking, transport, and electricity.',
      'Alkenes provide raw materials for plastics, synthetic fibres, and packaging.',
      'Ethyne fuels high-temperature welding and cutting steel.',
    ],
    disadvantages: [
      'Burning fossil hydrocarbons adds CO₂ and drives climate change.',
      'Incomplete combustion yields toxic CO and black soot.',
      'Oil spills devastate mangrove ecosystems and fishing communities.',
    ],
    table: {
      title: 'Summary of Hydrocarbon Families',
      headers: ['Family', 'General Formula', 'Bond Type', 'Reaction Type', 'Bromine Water Test'],
      rows: [
        ['Alkane', 'CₙH₂ₙ₊₂', 'Single (C–C)', 'Substitution', 'Stays orange-brown'],
        ['Alkene', 'CₙH₂ₙ', 'Double (C=C)', 'Addition', 'Decolourises rapidly'],
        ['Alkyne', 'CₙH₂ₙ₋₂', 'Triple (C≡C)', 'Addition', 'Decolourises rapidly'],
      ],
    },
    diagram: {
      title: 'Bond Structures for Two-Carbon Hydrocarbons',
      ascii:
        '   H   H             H   H\n' +
        '   |   |              \\ /\n' +
        ' H-C---C-H            C=C           H-C≡C-H\n' +
        '   |   |              / \\\n' +
        '   H   H             H   H\n' +
        '  Ethane            Ethene          Ethyne\n' +
        ' (C₂H₆, sat.)     (C₂H₄, unsat.)   (C₂H₂, unsat.)',
      description:
        'Carbon always forms exactly 4 bonds. Going from single to double to triple bond reduces the number of attached hydrogens from 6 to 4 to 2.',
    },
    workedExamples: [
      {
        problem: 'Classify C₅H₁₀ and C₄H₁₀ as alkane, alkene, or alkyne.',
        steps: [
          'For C₅H₁₀: n = 5, H = 10 = 2n → matches CₙH₂ₙ (alkene).',
          'For C₄H₁₀: n = 4, H = 10 = 2(4) + 2 → matches CₙH₂ₙ₊₂ (alkane).',
        ],
        answer: 'C₅H₁₀ is an alkene (pentene); C₄H₁₀ is an alkane (butane).',
      },
      {
        problem: 'Find the formula of the alkyne containing 4 carbon atoms.',
        steps: [
          'Alkyne general formula is CₙH₂ₙ₋₂.',
          'Substitute n = 4: H = 2(4) − 2 = 6.',
          'Write formula: C₄H₆ (butyne).',
        ],
        answer: 'C₄H₆ (butyne).',
      },
      {
        problem: 'Write a balanced equation for the complete combustion of methane (CH₄).',
        steps: [
          'Reactants: CH₄ + O₂ → Products: CO₂ + H₂O.',
          'Balance H (4 on left → 2H₂O on right).',
          'Balance O (4 on right → 2O₂ on left): CH₄ + 2O₂ → CO₂ + 2H₂O.',
        ],
        answer: 'CH₄ + 2O₂ → CO₂ + 2H₂O.',
      },
    ],
    keyPoints: [
      'Alkanes = CₙH₂ₙ₊₂, Alkenes = CₙH₂ₙ, Alkynes = CₙH₂ₙ₋₂.',
      'Carbon is tetravalent (always makes 4 covalent bonds).',
      'Bromine water rapidly turns colourless with alkenes and alkynes.',
      'LPG cooking gas is mainly propane and butane.',
      'Ethyne fuels oxy-acetylene welding.',
    ],
    topicSummary:
      'Hydrocarbons contain only carbon and hydrogen and fall into saturated alkanes (single bonds) and unsaturated alkenes (double bond) and alkynes (triple bond). General formulas identify each series, and bromine water tests for unsaturation.',
    practiceQuestions: [
      {question: '1. Define a homologous series.', answer: 'A family of organic compounds sharing the same general formula and similar chemical properties, where adjacent members differ by –CH₂–.'},
      {question: '2. Give the molecular formula of the alkane with 3 carbon atoms.', answer: 'Propane, C₃H₈.'},
      {question: '3. Which bond is present in every alkene?', answer: 'At least one carbon-to-carbon double covalent bond (C=C).'},
      {question: '4. How do you distinguish ethane from ethene chemically?', answer: 'Bubble each into bromine water; ethene decolourises orange-brown bromine water rapidly, whereas ethane leaves it orange-brown.'},
      {question: '5. State one practical use of ethyne.', answer: 'Used in oxy-acetylene torches for welding and cutting metals.'},
      {question: '6. Name the two products of complete combustion of propane.', answer: 'Carbon(IV) oxide (CO₂) and water (H₂O).'},
    ],
  },
  {
    id: 'jss3-chemistry-t3-s2',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 2,
    title: 'Ethanol, Fermentation & Organic Acids',
    summary:
      'Understand alcohols (ethanol), traditional fermentation of palm wine and starch, and common organic (alkanoic) acids like ethanoic acid.',
    readMinutes: 10,
    notes: [
      'Alkanols (alcohols) contain the hydroxyl functional group (–OH); ethanol is C₂H₅OH.',
      'Fermentation uses yeast enzymes (zymase) in warm anaerobic conditions to convert glucose into ethanol and CO₂.',
      'Ethanoic acid (CH₃COOH) contains the carboxyl group (–COOH) and gives vinegar its sour taste.',
      'Ethanol reacts with ethanoic acid to form sweet-smelling esters.',
    ],
    introduction:
      'Fermentation is one of humanity’s oldest biochemical processes—seen locally when fresh palm wine ferments or when bread dough rises. Chemically, ethanol serves far beyond beverages: it is a vital hospital antiseptic, laboratory solvent, and clean renewable biofuel.',
    definitions: [
      {term: 'Functional group', meaning: 'A specific atom or group of atoms that gives an organic family its characteristic reactions.'},
      {term: 'Fermentation', meaning: 'Anaerobic breakdown of sugars by yeast enzymes into ethanol and carbon(IV) oxide.'},
      {term: 'Organic acid (Alkanoic acid)', meaning: 'A weak acid containing the carboxyl group (–COOH), e.g., ethanoic acid.'},
      {term: 'Esterification', meaning: 'The reaction between an alcohol and an organic acid to form a sweet-smelling ester and water.'},
    ],
    formulas: [
      {label: 'Fermentation of glucose', expression: 'C₆H₁₂O₆(aq) → 2C₂H₅OH(aq) + 2CO₂(g)', notes: 'Catalysed by zymase in yeast at ~30–37 °C without air.'},
      {label: 'Complete combustion of ethanol', expression: 'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O', notes: 'Burns cleanly with a pale blue flame.'},
      {label: 'Esterification', expression: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O', notes: 'Produces fruity-smelling ethyl ethanoate.'},
    ],
    sections: [
      {
        heading: 'Making Ethanol: Fermentation vs Hydration',
        paragraphs: [
          'In Nigeria, yeast fermentation naturally converts sugary fruits, cassava starch (after hydrolysis), and palm sap into dilute ethanol. Temperatures must stay warm (30–37 °C); if too cold, enzymes slow down, and if too hot (above 45 °C), the enzyme denatures and stops working. Air is excluded so bacteria do not oxidise ethanol into sour vinegar.',
          'Industrially, pure ethanol can also be made rapidly by reacting ethene with steam over a phosphoric acid catalyst.',
        ],
        bullets: [
          'Ethanol uses: antiseptic hand rubs, dissolving perfumes/medicines, fuel blending (gasohol), methylated spirit.',
          'Alcoholic fermentation stops near 15% ethanol because strong alcohol kills yeast; distillation concentrates it further.',
        ],
      },
      {
        heading: 'Common Organic Acids in Daily Life',
        paragraphs: [
          'Unlike strong mineral acids (HCl, H₂SO₄), organic acids ionise only partially in water, making them weak acids that are safe in food in dilute amounts.',
        ],
        bullets: [
          'Ethanoic acid (CH₃COOH): found in vinegar (preservation and salad dressing).',
          'Citric acid: gives oranges, lemons, and limes their sour flavour.',
          'Lactic acid: found in sour milk, yoghurt, and tired muscles.',
          'Ascorbic acid (Vitamin C): prevents scurvy and boosts immunity.',
        ],
      },
    ],
    typesList: [
      {name: 'Methanol (CH₃OH)', description: 'Simplest alcohol; toxic if swallowed, causes blindness.', example: 'Industrial solvent and antifreeze'},
      {name: 'Ethanol (C₂H₅OH)', description: 'Colourless volatile liquid miscible with water in all ratios.', example: 'Sanitiser, biofuel, perfumes'},
      {name: 'Ethanoic acid (CH₃COOH)', description: 'Pungent sour carboxylic acid.', example: 'Vinegar (about 5% solution)'},
    ],
    characteristics: [
      'Ethanol boils at 78 °C (lower than water at 100 °C), allowing fractional distillation.',
      'Ethanol is neutral to litmus paper; ethanoic acid turns blue litmus red.',
      'Esters are fruity-smelling compounds used in artificial flavourings and perfumes.',
      'Oxidation of ethanol in open air turns alcoholic palm wine sour into ethanoic acid.',
    ],
    advantages: [
      'Fermentation uses renewable crops like cassava and sugarcane.',
      'Ethanol burns cleanly as an alternative motor fuel.',
      'Vinegar safely preserves pickles, meat, and sauces against bacterial growth.',
    ],
    disadvantages: [
      'Excess alcohol consumption harms the liver, brain, judgement, and road safety.',
      'Fermentation is slower and gives lower yield per batch than ethene hydration.',
      'Ethanol is highly flammable and must be kept away from open flames.',
    ],
    table: {
      title: 'Comparing Ethanol and Ethanoic Acid',
      headers: ['Property', 'Ethanol (C₂H₅OH)', 'Ethanoic Acid (CH₃COOH)'],
      rows: [
        ['Functional group', 'Hydroxyl (–OH)', 'Carboxyl (–COOH)'],
        ['Effect on litmus', 'Neutral (no colour change)', 'Weak acid (turns blue → red)'],
        ['Reaction with Na₂CO₃', 'No effervescence', 'Fizzes, releasing CO₂ gas'],
        ['Smell', 'Pleasant spirit odour', 'Sharp vinegar odour'],
        ['Everyday use', 'Antiseptic, fuel, solvent', 'Vinegar, food preservative'],
      ],
    },
    diagram: {
      title: 'Fermentation Laboratory Setup',
      ascii:
        '   +---------------------+       +--------------+\n' +
        '   | Glucose + Yeast     |=====> | Lime water   |\n' +
        '   | (warm, ~35°C)       | CO₂   | (turns milky)|\n' +
        '   +---------------------+       +--------------+\n' +
        '    [Airlock keeps O₂ out!]',
      description:
        'Sealing the flask keeps oxygen out so yeast respires anaerobically to produce ethanol while released CO₂ turns the lime water trap milky.',
    },
    workedExamples: [
      {
        problem: 'Explain why freshly tapped palm wine tastes sweet, becomes fizzy and alcoholic, and later turns sour if left open.',
        steps: [
          'Fresh palm sap contains natural sugars (sweet).',
          'Wild yeast ferments sugar anaerobically into ethanol and CO₂ bubbles (alcoholic & fizzy).',
          'If left open to air, bacteria oxidise ethanol to ethanoic acid (sour vinegar).',
        ],
        answer: 'Sugar → ethanol + CO₂ (fermentation), then ethanol + O₂ → ethanoic acid (oxidation).',
      },
      {
        problem: 'Why is fractional distillation able to separate ethanol from fermented wash?',
        steps: [
          'Ethanol boils at 78 °C while water boils at 100 °C.',
          'Heating gently evaporates ethanol first.',
          'Condensing the vapour collects concentrated ethanol separately.',
        ],
        answer: 'Ethanol has a lower boiling point (78 °C) than water (100 °C).',
      },
      {
        problem: 'Give a simple test to distinguish ethanol from ethanoic acid.',
        steps: [
          'Add a spatula of sodium carbonate (Na₂CO₃) to each liquid.',
          'Ethanoic acid reacts with the carbonate and fizzes, giving off CO₂.',
          'Ethanol shows no fizzing because it is neutral.',
        ],
        answer: 'Ethanoic acid turns blue litmus red and fizzes with Na₂CO₃; ethanol does neither.',
      },
    ],
    keyPoints: [
      'Functional groups: –OH for alkanols; –COOH for alkanoic acids.',
      'Fermentation needs yeast, sugar, warmth (~35 °C), and NO oxygen.',
      'High temperature (>45 °C) kills/denatures yeast enzymes.',
      'Alcohol + organic acid → ester + water (fruity smell).',
      'Ethanol boils at 78 °C and is recovered by fractional distillation.',
    ],
    topicSummary:
      'Ethanol (–OH) is produced traditionally by anaerobic yeast fermentation of sugars and purified by fractional distillation. Ethanoic acid (–COOH) gives vinegar its sour taste, turns blue litmus red, and combines with ethanol to form sweet-smelling esters.',
    practiceQuestions: [
      {question: '1. Name the functional group found in ethanol.', answer: 'The hydroxyl group (–OH).'},
      {question: '2. Why must air be excluded during fermentation of glucose?', answer: 'To prevent aerobic bacteria from oxidising the ethanol produced into sour ethanoic acid.'},
      {question: '3. Which gas is given off during fermentation and how is it tested?', answer: 'Carbon(IV) oxide (CO₂); it turns lime water milky.'},
      {question: '4. What happens to yeast if a fermentation mix is boiled at 100 °C?', answer: 'The yeast dies and its zymase enzyme is denatured, stopping fermentation permanently.'},
      {question: '5. Name the organic acid found in citrus fruits like oranges.', answer: 'Citric acid.'},
      {question: '6. What product is formed when ethanol reacts with ethanoic acid?', answer: 'An ester (ethyl ethanoate) and water.'},
    ],
  },
  {
    id: 'jss3-chemistry-t3-s3',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 3,
    title: 'Soaps, Detergents & Saponification',
    summary:
      'Learn how palm oil and caustic soda react to make soap (saponification), why soap cleans grease, and how detergents work in hard water.',
    readMinutes: 10,
    notes: [
      'Saponification is the alkaline hydrolysis of fats or vegetable oils to produce soap and glycerol.',
      'Soap molecules have a water-loving (hydrophilic) ionic head and an oil-loving (hydrophobic) tail.',
      'Soap forms greasy scum with Ca²⁺ and Mg²⁺ ions in hard water.',
      'Soapless detergents lather well even in hard water without forming scum.',
    ],
    introduction:
      'From local black soap ("ose dudu") made with palm oil and cocoa-pod ash potash to modern laundry bars and powdered detergents, soap-making is practical Nigerian chemistry at its finest. Understanding how soap molecules bridge oil and water explains why plain water alone cannot wash greasy dishes.',
    definitions: [
      {term: 'Saponification', meaning: 'Boiling a fat or vegetable oil with a strong alkali (like NaOH or KOH) to make soap and glycerol.'},
      {term: 'Hard water', meaning: 'Water containing dissolved calcium (Ca²⁺) or magnesium (Mg²⁺) ions that prevent easy lathering with soap.'},
      {term: 'Scum', meaning: 'Insoluble greyish curds formed when soap reacts with Ca²⁺ or Mg²⁺ ions in hard water.'},
      {term: 'Detergent', meaning: 'A synthetic petroleum-based cleansing agent that cleans effectively in both soft and hard water.'},
    ],
    formulas: [
      {label: 'Word equation for saponification', expression: 'Fat / Oil + NaOH(aq) → Soap + Glycerol', notes: 'NaOH gives hard bar soap; KOH gives soft/liquid soap.'},
      {label: 'Salting-out step', expression: 'Soap solution + conc. NaCl(aq) → solid soap floats', notes: 'Adding table salt precipitates soap out of solution.'},
      {label: 'Scum formation', expression: '2C₁₇H₃₅COONa + Ca²⁺ → (C₁₇H₃₅COO)₂Ca↓ + 2Na⁺', notes: 'Wastes soap until Ca²⁺ ions are removed.'},
    ],
    sections: [
      {
        heading: 'How Soap Removes Grease and Dirt',
        paragraphs: [
          'Grease and oil do not dissolve in plain water. Each soap molecule has two opposite ends: a long hydrocarbon tail that hates water (hydrophobic) but dissolves into grease, and a charged ionic head that loves water (hydrophilic).',
          'During scrubbing, tails bury themselves inside grease droplets while heads face outward into water, lifting grease off cloth into tiny suspended spheres (micelles) that rinse away easily.',
        ],
        bullets: [
          'Local black soap uses ash filtrate (rich in potassium carbonate/hydroxide) and palm kernel oil.',
          'Adding excess concentrated NaCl ("salting out") separates solid soap from liquid glycerol.',
        ],
      },
      {
        heading: 'Soap vs Soapless Detergents',
        paragraphs: [
          'In hard borehole water containing dissolved Ca²⁺ and Mg²⁺, regular soap wastes time and money forming grey insoluble scum that stains white uniforms. Soapless detergents form soluble calcium and magnesium salts, so they produce rich foam even in hard or cold water.',
        ],
        bullets: [
          'Soap is biodegradable—bacteria break it down safely in rivers.',
          'Old branched detergents resisted decay and caused foamy polluted rivers; modern biodegradable detergents are safer.',
        ],
      },
    ],
    typesList: [
      {name: 'Hard Bar Soap', description: 'Made by boiling palm/coconut oil with sodium hydroxide (NaOH).', example: 'Bathing and laundry bars'},
      {name: 'Soft / Liquid Soap', description: 'Made using potassium hydroxide (KOH) or wood-ash lye.', example: 'Traditional black soap and liquid handwash'},
      {name: 'Soapless Detergent', description: 'Petroleum-derived cleansing powder or liquid.', example: 'OMO-style washing powders, dish liquids'},
    ],
    characteristics: [
      'Glycerol (by-product) is kept in moisturising soaps and cosmetics.',
      'Boiling oil with NaOH must be stirred carefully and goggles worn (caustic soda burns skin).',
      'Soap lathers freely only in soft water.',
      'Detergents stay active in acidic, cold, and hard water.',
    ],
    advantages: [
      'Soap is made from renewable vegetable oils and is fully biodegradable.',
      'Detergents wash heavily soiled clothes cleanly even in hard borehole water.',
      'Soap-making is a practical small-scale entrepreneurship skill.',
    ],
    disadvantages: [
      'Soap wastes money forming scum in hard water.',
      'Phosphate additives in some detergents trigger river algal blooms.',
      'Caustic soda (NaOH) can cause severe eye and skin burns during manufacture.',
    ],
    table: {
      title: 'Comparing Soaps and Soapless Detergents',
      headers: ['Feature', 'Soap', 'Soapless Detergent'],
      rows: [
        ['Raw materials', 'Vegetable oil/animal fat + NaOH/KOH', 'Petroleum hydrocarbons + H₂SO₄'],
        ['Action in hard water', 'Forms scum; wastes soap', 'No scum; lathers easily'],
        ['Action in acidic water', 'Decomposes (ineffective)', 'Works well'],
        ['Biodegradability', 'Easily biodegradable', 'Only modern straight-chain types'],
        ['By-product', 'Useful glycerol', 'No glycerol'],
      ],
    },
    diagram: {
      title: 'How Soap Lifts a Grease Droplet (Micelle)',
      ascii:
        '       O   O   O        O = water-loving ionic head (in water)\n' +
        '      /  [   ]  \\       / = water-hating hydrocarbon tail (in grease)\n' +
        '    O--[GREASE]--O\n' +
        '      \\  [   ]  /\n' +
        '       O   O   O        --> Rinses away cleanly in water!',
      description:
        'Hydrophobic tails pierce the grease speck while hydrophilic heads surround the outside so water pulls the trapped droplet free from fabric.',
    },
    workedExamples: [
      {
        problem: 'Explain why sodium chloride solution is added after boiling palm oil with NaOH.',
        steps: [
          'After saponification, soap remains mixed with water and glycerol.',
          'Concentrated NaCl lowers the solubility of soap in water.',
          'Solid soap floats to the surface and can be skimmed off cleanly ("salting out").',
        ],
        answer: 'To salt out (precipitate) the soap so it separates cleanly from glycerol and water.',
      },
      {
        problem: 'Why do clothes washed with bar soap in hard borehole water turn slightly dull grey?',
        steps: [
          'Hard water holds dissolved Ca²⁺ and Mg²⁺ ions.',
          'They react with soap molecules to form insoluble greyish scum.',
          'Scum sticks inside fabric fibres, dulling white shirts.',
        ],
        answer: 'Insoluble calcium/magnesium scum deposits onto the fabric.',
      },
      {
        problem: 'Which alkali should a student use to make soft liquid bathing soap?',
        steps: [
          'NaOH makes harder solid soap bars.',
          'KOH produces softer, more water-soluble potassium soap.',
        ],
        answer: 'Potassium hydroxide (KOH).',
      },
    ],
    keyPoints: [
      'Fat/Oil + NaOH → Hard soap + Glycerol (saponification).',
      'Add conc. NaCl to salt out solid soap.',
      'Hydrophobic tails dissolve in grease; hydrophilic heads dissolve in water.',
      'Soap forms scum in hard water; detergents do not.',
      'Traditional soaps are biodegradable and gentle on waterways.',
    ],
    topicSummary:
      'Saponification converts fats or palm oil and alkali into soap and glycerol. Soap molecules form micelles to lift grease off surfaces, though hard water precipitates soap as scum—where soapless detergents hold a practical advantage.',
    practiceQuestions: [
      {question: '1. Define saponification.', answer: 'The alkaline hydrolysis of fats or vegetable oils by boiling with NaOH or KOH to produce soap and glycerol.'},
      {question: '2. Name the useful by-product of soap manufacture.', answer: 'Glycerol.'},
      {question: '3. Which two ions cause hard water?', answer: 'Calcium ions (Ca²⁺) and magnesium ions (Mg²⁺).'},
      {question: '4. Explain the role of the hydrophobic tail in a soap molecule.', answer: 'It repels water and dissolves inside oily grease particles to help loosen them from cloth.'},
      {question: '5. State one advantage of soapless detergents over bar soap.', answer: 'Detergents do not form scum in hard water and lather well even in cold or acidic water.'},
      {question: '6. State one environmental advantage of soap over non-biodegradable detergents.', answer: 'Soap breaks down naturally via bacteria (biodegradable) and does not cause persistent river foam.'},
    ],
  },
  {
    id: 'jss3-chemistry-t3-s4',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 4,
    title: 'Plastics, Polymers & Recycling',
    summary:
      'Discover how small monomers link into giant polymers, contrast thermoplastics and thermosets, and manage plastic waste sustainably.',
    readMinutes: 10,
    notes: [
      'Polymerisation joins many small identical molecules (monomers) into one giant molecule (polymer).',
      'Thermoplastics soften on heating and can be remoulded and recycled.',
      'Thermosets harden permanently after heating and cannot be melted for remoulding.',
      'Most plastics are non-biodegradable, so Reduce–Reuse–Recycle protects drainage and marine life.',
    ],
    introduction:
      'Water sachets, buckets, electrical plug casings, PVC pipes, and synthetic nylon shirts are all polymers. Lightweight and durable, plastics transformed modern living—yet poor disposal blocks city gutters across Nigeria and causes flash flooding. Chemistry teaches both how polymers are built and how to manage them responsibly.',
    definitions: [
      {term: 'Monomer', meaning: 'A small reactive molecule that joins repeatedly with others to form a polymer (e.g., ethene).'},
      {term: 'Polymer', meaning: 'A giant macromolecule built from thousands of linked monomer units (e.g., polythene).'},
      {term: 'Thermoplastic', meaning: 'A plastic that softens when heated, hardens on cooling, and can be remoulded repeatedly.'},
      {term: 'Thermoset', meaning: 'A plastic with strong cross-links that sets permanently on first heating and chars instead of melting.'},
    ],
    formulas: [
      {label: 'Addition polymerisation of ethene', expression: 'n(CH₂=CH₂) → (–CH₂–CH₂–)ₙ', notes: 'Many ethene monomers open their double bonds to link into polythene.'},
      {label: 'PVC polymerisation', expression: 'n(CH₂=CHCl) → (–CH₂–CHCl–)ₙ', notes: 'Forms tough water pipes and cable insulation.'},
    ],
    sections: [
      {
        heading: 'Natural vs Synthetic Polymers',
        paragraphs: [
          'Nature invented polymers long before factories. Cellulose (wood/cotton), starch (yam/cassava), proteins (meat/hair), and natural rubber are all natural polymers built from sugars, amino acids, or isoprene.',
          'Synthetic polymers like polythene, PVC, nylon, polyester, and Bakelite are engineered from crude-oil monomers to resist rot, water, and corrosion.',
        ],
        bullets: [
          'Thermoplastics (flexible chains, no cross-links): polythene, PVC, polystyrene, PET bottles.',
          'Thermosets (rigid 3D cross-links): Bakelite (plug casings, pot handles), melamine (plates).',
        ],
      },
      {
        heading: 'Plastic Pollution and the 3Rs',
        paragraphs: [
          'Because strong carbon-carbon bonds resist bacteria and moisture, plastic sachets and bottles persist in gutters and oceans for centuries. Burning plastics openly releases toxic choking fumes such as HCl (from PVC) and dioxins.',
        ],
        bullets: [
          'Reduce: carry reusable cloth shopping bags and refillable water bottles.',
          'Reuse: repurpose clean jars, drums, and sturdy containers.',
          'Recycle: sort PET bottles and sachet plastics for shredding into pellets, interlocking paving tiles, or new containers.',
        ],
      },
    ],
    typesList: [
      {name: 'Polythene (PE)', description: 'Flexible, waterproof thermoplastic made from ethene.', example: 'Pure-water sachets, carrier bags, bowls'},
      {name: 'PVC (Polyvinyl chloride)', description: 'Tough, weatherproof electrical insulator.', example: 'Plumbing pipes, electrical wire coating'},
      {name: 'Bakelite', description: 'Hard, heat-resistant thermoset plastic.', example: 'Wall sockets, plugs, frying-pan handles'},
      {name: 'Nylon', description: 'Strong synthetic fibre resistant to wear.', example: 'Ropes, fishing nets, sportswear'},
    ],
    characteristics: [
      'Plastics are lightweight, waterproof, corrosion-free, and poor conductors of heat/electricity.',
      'Thermoplastics have no cross-links so chains slide when warmed.',
      'Thermosets contain covalent cross-links locking chains permanently.',
      'Non-biodegradable plastics accumulate in soil, rivers, and marine food webs.',
    ],
    advantages: [
      'Cheap, mouldable into intricate shapes, and does not rust like iron.',
      'PVC insulation prevents lethal electric shocks on wiring.',
      'Safe sterile medical syringes and IV bags protect hospital patients.',
    ],
    disadvantages: [
      'Clogs street drainage channels, worsening seasonal flooding.',
      'Open burning produces poisonous smoke and greenhouse gases.',
      'Fish and livestock mistakenly swallow plastic bags and suffocate.',
    ],
    table: {
      title: 'Thermoplastics vs Thermosetting Plastics',
      headers: ['Property', 'Thermoplastic', 'Thermoset'],
      rows: [
        ['Effect of heat', 'Softens and melts', 'Does not melt; chars if overheated'],
        ['Chain structure', 'Linear/branched, weak forces between', 'Rigid 3D covalent cross-links'],
        ['Remoulding / Recycling', 'Easy to melt and remould', 'Cannot be remoulded'],
        ['Examples', 'Polythene, PVC, PET, polystyrene', 'Bakelite, melamine, epoxy resin'],
        ['Typical uses', 'Bottles, pipes, plastic bags', 'Sockets, pot handles, circuit boards'],
      ],
    },
    diagram: {
      title: 'Addition Polymerisation',
      ascii:
        '  Monomers:    CH₂=CH₂  +  CH₂=CH₂  +  CH₂=CH₂\n' +
        '                          |\n' +
        '                  [Heat / Pressure / Catalyst]\n' +
        '                          v\n' +
        '  Polymer:   ---CH₂-CH₂---CH₂-CH₂---CH₂-CH₂---  (Polythene)',
      description:
        'Double bonds in thousands of ethene monomers open up and link end-to-end into a single long saturated polythene chain.',
    },
    workedExamples: [
      {
        problem: 'Explain why Bakelite is used for electrical plug casings instead of polythene.',
        steps: [
          'Electrical plugs can get warm during heavy current flow.',
          'Polythene is a thermoplastic that softens and melts when heated, exposing live wires.',
          'Bakelite is a thermoset with strong cross-links that stays rigid and insulating even when hot.',
        ],
        answer: 'Bakelite is a heat-resistant thermoset insulator that does not melt under electrical heating.',
      },
      {
        problem: 'Give the monomer that forms poly(chloroethene) (PVC).',
        steps: [
          'Remove the prefix "poly" from poly(chloroethene).',
          'The monomer contains a C=C double bond with one chlorine atom.',
        ],
        answer: 'Chloroethene (vinyl chloride, CH₂=CHCl).',
      },
      {
        problem: 'Why should communities recycle PVC waste instead of burning it in open pits?',
        steps: [
          'PVC contains chlorine atoms.',
          'Open burning emits corrosive hydrogen chloride (HCl) gas and toxic dioxins.',
          'Sorting and recycling prevents air pollution and conserves crude oil.',
        ],
        answer: 'Burning PVC releases poisonous HCl fumes and toxic pollutants.',
      },
    ],
    keyPoints: [
      'Monomers link repeatedly to build giant polymers.',
      'Polythene forms by addition polymerisation of ethene.',
      'Thermoplastics melt and recycle; thermosets stay permanently rigid.',
      'Starch, cellulose, protein, and rubber are natural polymers.',
      'Practise Reduce, Reuse, Recycle to end gutter-blocking plastic waste.',
    ],
    topicSummary:
      'Polymers are giant molecules built from linked monomers. Thermoplastics soften on heating and can be recycled, while cross-linked thermosets handle heat in plugs and cookware. Responsible 3R habits curb non-biodegradable plastic pollution.',
    practiceQuestions: [
      {question: '1. Define polymerisation.', answer: 'The chemical process in which many small monomer molecules join together to form one giant polymer molecule.'},
      {question: '2. Name the monomer used to make polythene.', answer: 'Ethene (CH₂=CH₂).'},
      {question: '3. Give two examples of natural polymers.', answer: 'Starch, cellulose, protein, or natural rubber.'},
      {question: '4. State the main structural difference between thermoplastics and thermosets.', answer: 'Thermoplastics lack cross-links so chains slide when heated; thermosets have rigid covalent cross-links between chains.'},
      {question: '5. Why do discarded water sachets increase urban flooding?', answer: 'They are non-biodegradable and wash into drainage gutters, blocking rainwater flow.'},
      {question: '6. Give one toxic gas released when PVC plastic is burnt openly.', answer: 'Hydrogen chloride (HCl) gas (and toxic dioxins).'},
    ],
  },
  {
    id: 'jss3-chemistry-t3-s5',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 5,
    title: 'Qualitative Tests for Gases & Ions',
    summary:
      'Master practical BECE laboratory tests to identify common gases, flame colours, cations with NaOH/NH₃, and anions (Cl⁻, SO₄²⁻, CO₃²⁻).',
    readMinutes: 12,
    notes: [
      'Qualitative analysis identifies what substances or ions are present without measuring exact mass.',
      'Gas tests rely on splints, litmus paper, lime water, HCl fumes, or acidified K₂Cr₂O₇.',
      'NaOH(aq) and NH₃(aq) identify metal cations by precipitate colour and solubility in excess.',
      'Dilute acid, AgNO₃, and BaCl₂ distinguish carbonate, chloride, and sulphate anions.',
    ],
    introduction:
      'Imagine being handed an unlabelled white salt in a BECE practical exam. How can you prove whether it is copper(II) chloride or iron(II) sulphate without guessing? Chemists use orderly, reliable colour-change, smell, and precipitate tests called qualitative analysis.',
    definitions: [
      {term: 'Qualitative analysis', meaning: 'Experimental tests used to identify the presence of specific gases, elements, or ions in a sample.'},
      {term: 'Precipitate (ppt)', meaning: 'An insoluble solid formed suddenly when two clear aqueous solutions react.'},
      {term: 'Flame test', meaning: 'Heating a metal salt on a clean platinum/nichrome wire to observe its characteristic flame colour.'},
      {term: 'Effervescence', meaning: 'Rapid fizzing or bubbling caused by a gas escaping from a liquid.'},
    ],
    formulas: [
      {label: 'Test for Cl⁻ ion', expression: 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)↓', notes: 'White curdy precipitate insoluble in dilute HNO₃.'},
      {label: 'Test for SO₄²⁻ ion', expression: 'Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)↓', notes: 'White precipitate insoluble in dilute HCl.'},
      {label: 'Test for CO₃²⁻ ion', expression: 'CO₃²⁻(s) + 2H⁺(aq) → H₂O(l) + CO₂(g)↑', notes: 'Gas turns lime water milky.'},
    ],
    sections: [
      {
        heading: 'Core Gas Identification Tests',
        paragraphs: [
          'Always note colour and odour cautiously (waft gas gently towards your nose, never inhale directly). Then perform the decisive splint, litmus, or chemical reagent test.',
        ],
        bullets: [
          'Hydrogen (H₂): lighted splint gives a squeaky "pop".',
          'Oxygen (O₂): relights a glowing splint.',
          'Carbon(IV) oxide (CO₂): turns lime water milky.',
          'Ammonia (NH₃): turns moist red litmus blue; dense white fumes with conc. HCl.',
          'Chlorine (Cl₂): greenish-yellow; turns damp blue litmus red then bleaches it white.',
          'Sulphur(IV) oxide (SO₂): turns orange acidified K₂Cr₂O₇ solution green.',
        ],
      },
      {
        heading: 'Identifying Metal Cations and Anions',
        paragraphs: [
          'Dissolve the unknown salt in distilled water, then add aqueous NaOH drop by drop until in excess. Repeat with aqueous NH₃ if needed. Flame tests confirm sodium (golden yellow), potassium (lilac), calcium (brick red), and copper (blue-green).',
        ],
        bullets: [
          'Cu²⁺ + NaOH → sky-blue ppt (insoluble in excess); dissolves in excess NH₃ to deep blue solution.',
          'Fe²⁺ + NaOH → dirty green ppt (turns brown on standing).',
          'Fe³⁺ + NaOH → reddish-brown ppt (insoluble in excess).',
          'Zn²⁺ + NaOH → white ppt soluble in excess (gives colourless solution); also soluble in excess NH₃.',
        ],
      },
    ],
    typesList: [
      {name: 'Carbonate test (CO₃²⁻)', description: 'Add dilute HCl or HNO₃; effervescence gives CO₂.', example: 'Turns lime water milky'},
      {name: 'Chloride test (Cl⁻)', description: 'Acidify with dilute HNO₃ then add AgNO₃(aq).', example: 'White ppt soluble in aqueous NH₃'},
      {name: 'Sulphate test (SO₄²⁻)', description: 'Acidify with dilute HCl then add BaCl₂(aq).', example: 'White ppt insoluble in excess acid'},
    ],
    characteristics: [
      'Always acidify anion tests first to destroy interfering carbonate ions.',
      'Use dilute HNO₃ (NOT HCl) before AgNO₃ so you do not accidentally add Cl⁻ ions.',
      'Use clean distilled water so dissolved tap ions do not spoil results.',
      'Observe both initial precipitate colour AND whether it dissolves in excess reagent.',
    ],
    advantages: [
      'Quick, low-cost identification of unknown laboratory salts and gases.',
      'Detects dangerous pollutants or heavy metals in drinking water samples.',
      'Builds disciplined observation and recording skills for WAEC and BECE.',
    ],
    disadvantages: [
      'Traces of tap-water impurities can cause false white precipitates.',
      'Mixed salts can mask subtle precipitate colours.',
      'Does not measure exact concentration (quantitative analysis is needed for that).',
    ],
    table: {
      title: 'Quick Cation Identification with Aqueous NaOH',
      headers: ['Cation', 'Colour with Few Drops NaOH', 'In Excess NaOH', 'Flame Test (if applicable)'],
      rows: [
        ['Cu²⁺', 'Light blue ppt', 'Insoluble', 'Blue-green'],
        ['Fe²⁺', 'Dirty green ppt', 'Insoluble (oxidises brown)', '—'],
        ['Fe³⁺', 'Reddish-brown ppt', 'Insoluble', '—'],
        ['Zn²⁺', 'White ppt', 'Soluble (clear solution)', '—'],
        ['Ca²⁺', 'White ppt (faint)', 'Insoluble', 'Brick-red'],
      ],
    },
    diagram: {
      title: 'Anion Testing Decision Tree',
      ascii:
        '  [Unknown Salt Solution]\n' +
        '     |-- + dilute HCl -> Fizzes, lime water milky? --> YES: CO₃²⁻\n' +
        '     |-- + dilute HNO₃ + AgNO₃ -> White ppt?       --> YES: Cl⁻\n' +
        '     |-- + dilute HCl + BaCl₂ -> White ppt?        --> YES: SO₄²⁻',
      description:
        'Acidifying before adding AgNO₃ or BaCl₂ eliminates carbonate interference so every white precipitate gives an unambiguous result.',
    },
    workedExamples: [
      {
        problem: 'A salt gives a golden-yellow flame and forms a white precipitate with acidified AgNO₃. Name the salt.',
        steps: [
          'Golden-yellow flame confirms sodium ion (Na⁺).',
          'White precipitate with HNO₃ + AgNO₃ confirms chloride ion (Cl⁻).',
          'Combine cation and anion: NaCl.',
        ],
        answer: 'Sodium chloride (NaCl).',
      },
      {
        problem: 'A green solution gives a dirty-green precipitate with NaOH and a white precipitate with acidified BaCl₂. Identify the salt.',
        steps: [
          'Dirty-green precipitate with NaOH confirms iron(II) ion (Fe²⁺).',
          'White precipitate with HCl + BaCl₂ confirms sulphate ion (SO₄²⁻).',
          'Combine both: FeSO₄.',
        ],
        answer: 'Iron(II) sulphate (FeSO₄).',
      },
      {
        problem: 'Why must you NOT acidify with dilute HCl when testing for chloride ions with AgNO₃?',
        steps: [
          'HCl already contains chloride ions (Cl⁻).',
          'Adding HCl would always produce a white AgCl precipitate even if the unknown salt had no chloride.',
          'Dilute HNO₃ supplies NO chloride ions, making the test valid.',
        ],
        answer: 'HCl introduces extra Cl⁻ ions and creates a false positive test.',
      },
    ],
    keyPoints: [
      'H₂ pops; O₂ relights glowing splint; CO₂ turns lime water milky.',
      'Na⁺ yellow, K⁺ lilac, Ca²⁺ brick-red, Cu²⁺ blue-green flame.',
      'Cu²⁺ blue ppt, Fe²⁺ dirty green ppt, Fe³⁺ reddish-brown ppt with NaOH.',
      'Always use HNO₃ (not HCl) before AgNO₃ when testing for Cl⁻.',
      'BaCl₂ + HCl tests specifically for SO₄²⁻.',
    ],
    topicSummary:
      'Qualitative analysis identifies gases, cations, and anions by distinctive physical and chemical tests—including splint/litmus reactions, flame colours, hydroxide precipitates, and acidified AgNO₃/BaCl₂ tests for halides and sulphates.',
    practiceQuestions: [
      {question: '1. Describe the splint test for hydrogen gas.', answer: 'Insert a lighted splint into the gas jar; hydrogen burns with a squeaky pop sound.'},
      {question: '2. State the flame test colour for potassium ions (K⁺).', answer: 'Lilac (pale purple).'},
      {question: '3. What do you observe when excess aqueous ammonia is added to Cu²⁺ ions?', answer: 'A light blue precipitate forms first, then dissolves in excess ammonia to form a deep royal-blue solution.'},
      {question: '4. Give the reagent used to test for sulphate ions (SO₄²⁻).', answer: 'Barium chloride (BaCl₂) solution acidified with dilute hydrochloric acid (HCl) gives a white precipitate.'},
      {question: '5. How do you test for oxygen gas?', answer: 'Bring a glowing wooden splint near the gas; oxygen relights the glowing splint.'},
      {question: '6. Name the ion present if a solid fizzes with dilute acid and turns lime water milky.', answer: 'Trioxocarbonate(IV) / carbonate ion (CO₃²⁻) (or hydrogen carbonate HCO₃⁻).'},
    ],
  },
  {
    id: 'jss3-chemistry-t3-s6',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 6,
    title: 'Environmental Chemistry & Sustainability',
    summary:
      'Connect air, water, and soil pollution to green chemistry solutions, waste management, and sustainable Nigerian industrial habits.',
    readMinutes: 10,
    notes: [
      'Air pollutants include CO, SO₂, NOₓ, particulate soot, and greenhouse gases (CO₂, CH₄).',
      'Water pollutants include sewage, oil spills, heavy metals (Pb, Hg), and fertilizer runoff.',
      'Green chemistry designs processes that minimise toxic waste and use renewable resources.',
      'Sustainable development meets present needs without ruining resources for future generations.',
    ],
    introduction:
      'Every factory smokestack, oil pipeline, open rubbish dump, and busy Lagos expressway leaves a chemical fingerprint on our air, rivers, and farmland. Environmental chemistry helps citizens diagnose pollution accurately and design practical, sustainable solutions.',
    definitions: [
      {term: 'Pollution', meaning: 'Introduction of harmful substances or energy into air, water, or soil faster than nature can safely remove them.'},
      {term: 'Eutrophication', meaning: 'Excessive nutrient enrichment (nitrates/phosphates) in water that causes algal blooms, oxygen loss, and fish death.'},
      {term: 'Green chemistry', meaning: 'Designing chemical products and methods to reduce or eliminate hazardous waste and energy use.'},
      {term: 'Biodegradable', meaning: 'Capable of being broken down naturally into harmless substances by bacteria and fungi.'},
    ],
    formulas: [
      {label: 'Ozone natural shield reaction', expression: 'O₂ + O ⇌ O₃', notes: 'Stratospheric ozone absorbs harmful ultraviolet (UV) radiation.'},
      {label: 'Neutralising acid waste', expression: 'H₂SO₄ + Ca(OH)₂ → CaSO₄ + 2H₂O', notes: 'Slaked lime treats acidic factory effluent safely.'},
    ],
    sections: [
      {
        heading: 'Major Air, Water and Soil Pollutants',
        paragraphs: [
          'Human activity multiplies pollutants from three main sources: burning fossil fuels, poor waste disposal, and unregulated industrial discharge.',
        ],
        bullets: [
          'Air: CO (vehicle exhaust/generators), SO₂ & NOₓ (acid rain), CFCs (damage ozone layer), soot (lung disease).',
          'Water: untreated sewage (cholera/typhoid), crude oil spills (destroys Niger Delta fishing), plastics, heavy metals (lead, mercury), fertilizers (eutrophication).',
          'Soil: indiscriminate dumping, oil leaks, excess pesticides, leaching from unlined dumpsites.',
        ],
      },
      {
        heading: 'Practical Green Chemistry & Sustainable Habits',
        paragraphs: [
          'Preventing pollution at source is far cheaper than cleaning up oil-soaked creeks or polluted aquifers later. Both governments and students have concrete roles to play.',
        ],
        bullets: [
          'Catalytic converters in cars turn toxic CO and NOₓ into harmless CO₂ and N₂.',
          'Neutralising acidic industrial effluent and settling toxic metals before discharge.',
          'Composting organic food scraps instead of open burning.',
          'Solar panels, clean LPG cooking gas, tree planting, and recycling metals/plastics.',
        ],
      },
    ],
    typesList: [
      {name: 'Air Pollution', description: 'Gases and soot harming respiratory health and climate.', example: 'Diesel generator fumes and bush burning'},
      {name: 'Water Pollution', description: 'Contamination of rivers, lagoons, and boreholes.', example: 'Oil spills, sewage, and fertilizer runoff'},
      {name: 'Soil Pollution', description: 'Loss of soil fertility from toxic chemicals and plastics.', example: 'Leaking motor oil and unsegregated waste dumps'},
    ],
    characteristics: [
      'Biodegradable wastes (leaves, food peels, paper) recycle naturally via compost.',
      'Non-biodegradable wastes (plastics, glass, heavy metals) persist for decades or centuries.',
      'Bioaccumulation concentrates mercury and lead up the aquatic food chain.',
      'Clean air laws and tree belts buffer urban dust and carbon emissions.',
    ],
    advantages: [
      'Cleaner air lowers asthma, bronchitis, and hospital bills.',
      'Protecting waterways keeps fish stocks healthy and drinking water cheap to treat.',
      'Recycling aluminium, paper, and glass creates green jobs and conserves raw ores.',
    ],
    disadvantages: [
      'Installing scrubbers and waste treatment plants increases short-term factory costs.',
      'Open burning persists where formal waste collection is weak.',
      'Illegal oil refining and flaring severely contaminate local air and soil.',
    ],
    table: {
      title: 'Pollutants, Main Sources and Control Strategies',
      headers: ['Pollutant', 'Primary Source', 'Harmful Effect', 'Control Method'],
      rows: [
        ['CO', 'Incomplete fuel combustion', 'Fatal poisoning', 'Engine tuning, ventilation, catalytic converter'],
        ['SO₂', 'Coal/heavy oil burning', 'Acid rain, asthma', 'Low-sulphur fuel, limestone scrubbers'],
        ['CFCs', 'Old fridges/aerosols', 'Ozone layer depletion', 'Ban CFCs; use safe alternatives'],
        ['Nitrates/PO₄³⁻', 'Fertilizer runoff, detergents', 'Eutrophication, fish kills', 'Controlled dosing, buffer vegetation'],
        ['Crude oil', 'Pipeline leaks, spills', 'Kills marine life & crops', 'Maintenance, skimmers, bioremediation'],
      ],
    },
    diagram: {
      title: 'Waste Hierarchy (Most to Least Preferred)',
      ascii:
        '   [  REDUCE  ]  --> Use less waste from the start\n' +
        '    [  REUSE   ] --> Refill, repair, repurpose\n' +
        '     [ RECYCLE ] --> Process scrap into new items\n' +
        '      [TREAT]    --> Compost / safe neutralisation\n' +
        '       [DISPOSE] --> Engineered sanitary landfill (last resort)',
      description:
        'Preventing waste at the top saves the most energy and resources; dumping in landfills is the final resort only for unavoidable leftovers.',
    },
    workedExamples: [
      {
        problem: 'Explain step by step how fertilizer runoff causes fish to die in a village pond.',
        steps: [
          'Rain washes excess nitrates and phosphates into the pond.',
          'Nutrients trigger explosive surface growth of algae (algal bloom).',
          'Algae die and block light; decomposing bacteria use up dissolved oxygen, suffocating fish.',
        ],
        answer: 'Algal bloom → decay by bacteria → oxygen depletion → fish suffocation (eutrophication).',
      },
      {
        problem: 'Give two ways a factory can treat acidic waste water before releasing it into a river.',
        steps: [
          'Test effluent pH to measure acidity.',
          'Add calculated slaked lime [Ca(OH)₂] or limestone to neutralise acid to near pH 7.',
          'Filter suspended sludge and monitor water quality before discharge.',
        ],
        answer: 'Neutralise with slaked lime/limestone and filter solids before release.',
      },
      {
        problem: 'Why is composting kitchen peels better than burning them in the backyard?',
        steps: [
          'Burning wastes nutrients and creates smoke and CO₂.',
          'Composting breaks down peels naturally via microbes into nutrient-rich humus.',
          'Humus enriches garden soil with zero air pollution.',
        ],
        answer: 'Composting prevents air pollution and recycles nutrients into fertile soil.',
      },
    ],
    keyPoints: [
      'Sustainable development protects resources for future generations.',
      'Eutrophication depletes oxygen in rivers and lakes.',
      'Catalytic converters remove CO and NOₓ from car exhaust.',
      'CFCs destroy stratospheric ozone (O₃).',
      'Reduce → Reuse → Recycle cuts urban pollution dramatically.',
    ],
    topicSummary:
      'Environmental chemistry examines how pollutants like CO, SO₂, oil spills, plastics, and excess fertilizers damage air, water, and soil. Green chemistry and 3R habits—backed by waste neutralisation, catalytic converters, and clean energy—safeguard public health and ecosystems.',
    practiceQuestions: [
      {question: '1. Define biodegradable waste and give two examples.', answer: 'Waste that bacteria and fungi break down naturally into harmless substances. Examples: fruit peels and dry leaves.'},
      {question: '2. Name the pollutant gas responsible for thinning the ozone layer.', answer: 'Chlorofluorocarbons (CFCs).'},
      {question: '3. State the function of a catalytic converter in a car exhaust.', answer: 'It converts harmful gases like CO and NOₓ into less harmful CO₂ and N₂.'},
      {question: '4. What is eutrophication?', answer: 'Over-enrichment of water bodies with nitrates/phosphates leading to algal blooms, decay, oxygen depletion, and death of aquatic life.'},
      {question: '5. Give two simple habits students can adopt to practise green chemistry daily.', answer: 'Using refillable bottles to cut plastic waste and sorting recyclable cans/paper or composting organic waste.'},
      {question: '6. How can acidic industrial waste be made safe before release?', answer: 'By neutralising it with a base such as slaked lime (Ca(OH)₂) until pH approaches 7.'},
    ],
  },
  {
    id: 'jss3-chemistry-t3-s7',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 7,
    title: 'BECE Chemistry Speed Review',
    summary:
      'Rapid-fire revision of core JSS3 Chemistry definitions, equations, gas tests, calculations, periodic trends, and exam traps.',
    readMinutes: 12,
    notes: [
      'Memorise key formulas: Q = I × t, Rate = Δvol / Δt, alkanes CₙH₂ₙ₊₂, alkenes CₙH₂ₙ, alkynes CₙH₂ₙ₋₂.',
      'Check equation balancing and state symbols on every theory question.',
      'Distinguish similar pairs: atom vs molecule, physical vs chemical change, acid vs base, soap vs detergent.',
      'Review lab safety, gas tests, and Nigerian industrial examples (Enugu coal, Niger Delta crude, cement limestone).',
    ],
    introduction:
      'Preparing for the BECE examination requires turning three terms of notes into fast, accurate recall. This speed review consolidates the highest-yield chemistry facts, equations, comparisons, and exam mistakes so you enter the hall calm and confident.',
    definitions: [
      {term: 'Relative atomic mass / Mole link', meaning: 'Atomic mass compares an atom’s mass to 1/12 the mass of a carbon-12 atom.'},
      {term: 'Isotopes', meaning: 'Atoms of the same element with equal proton number but different neutron/mass numbers.'},
      {term: 'Neutralisation', meaning: 'Reaction of an acid with a base to form a salt and water only.'},
      {term: 'Oxidation (electron view)', meaning: 'Loss of electrons (occurs at the anode); reduction is gain of electrons (occurs at the cathode).'},
    ],
    formulas: [
      {label: 'Electric charge', expression: 'Q = I × t', notes: 'Current in A × time in s = coulombs (C).'},
      {label: 'Average reaction rate', expression: 'Rate = Δamount / Δtime', notes: 'cm³/s or g/min.'},
      {label: 'Neutralisation template', expression: 'Acid + Base → Salt + Water', notes: 'e.g. HCl + NaOH → NaCl + H₂O.'},
      {label: 'Hydrocarbon series', expression: 'CₙH₂ₙ₊₂ | CₙH₂ₙ | CₙH₂ₙ₋₂', notes: 'Alkanes | Alkenes | Alkynes.'},
    ],
    sections: [
      {
        heading: 'High-Yield Topics Checklist',
        paragraphs: [
          'BECE markers repeatedly draw objective and theory items from six pillars of JSS3 Chemistry. Ensure you can explain each pillar without peeking at notes.',
        ],
        bullets: [
          'Electrolysis & Rates: anode/cathode products, OIL RIG, collision theory, catalysts (MnO₂, Fe, V₂O₅).',
          'Carbon & Compounds: diamond vs graphite, coal destructive distillation, CO₂ vs CO tests.',
          'Non-metals: Haber process & NPK, SO₂ & acid rain, halogens & water chlorination.',
          'Metals: reactivity series extraction, blast furnace slag, steel/brass/bronze/duralumin.',
          'Organic Chemistry: alkanes/alkenes/alkynes, ethanol fermentation, saponification, plastics/3Rs.',
          'Lab Analysis: H₂, O₂, CO₂, NH₃, Cl₂, SO₂ tests; NaOH cation precipitates; AgNO₃/BaCl₂ anion tests.',
        ],
      },
      {
        heading: 'Common Exam Pitfalls to Avoid',
        paragraphs: [
          'Many marks are lost not from lack of knowledge, but from rushing keywords or confusing paired terms.',
        ],
        bullets: [
          'Do NOT say "hydrogen turns lime water milky" — that is CO₂! Hydrogen pops.',
          'Do NOT dry ammonia with conc. H₂SO₄ — use quicklime (CaO).',
          'Do NOT use HCl before AgNO₃ for Cl⁻ test — use dilute HNO₃.',
          'Do NOT write "catalyst increases total gas formed" — it only speeds up the rate.',
          'Always convert minutes to seconds before using Q = I × t.',
        ],
      },
    ],
    typesList: [
      {name: 'Physical Change', description: 'Reversible; no new substance formed.', example: 'Melting wax, dissolving salt'},
      {name: 'Chemical Change', description: 'Usually irreversible; new substance formed with heat/colour/gas change.', example: 'Rusting iron, burning wood, fermentation'},
      {name: 'Acidic Oxide', description: 'Non-metal oxide dissolving in water to form acid.', example: 'CO₂, SO₂, NO₂'},
      {name: 'Basic Oxide', description: 'Metal oxide that neutralises acid.', example: 'CaO, CuO, MgO'},
    ],
    characteristics: [
      'Balanced equations obey conservation of mass (equal atom counts each side).',
      'pH below 7 = acidic; pH 7 = neutral; pH above 7 = alkaline.',
      'Reactivity decreases down Group VII (halogens) and increases down Group I (alkali metals).',
      'Downward delivery collects dense gases (CO₂, Cl₂, SO₂); upward delivery collects light gases (NH₃, H₂).',
    ],
    advantages: [
      'Rapid active recall highlights weak chapters before the final exam.',
      'Grouping tests into one table cuts exam confusion under pressure.',
      'Working timed calculations sharpens speed and unit accuracy.',
    ],
    disadvantages: [
      'Speed reviews work best after reading full chapters first—never as a substitute.',
      'Skipping worked steps loses method marks on multi-step theory questions.',
    ],
    table: {
      title: 'Master Gas Test Summary Table',
      headers: ['Gas', 'Colour / Odour', 'Confirmatory Test', 'Expected Result'],
      rows: [
        ['H₂', 'Colourless, odourless', 'Lighted splint', 'Squeaky pop sound'],
        ['O₂', 'Colourless, odourless', 'Glowing splint', 'Relights splint'],
        ['CO₂', 'Colourless, odourless', 'Lime water', 'Turns milky'],
        ['NH₃', 'Colourless, choking', 'Moist red litmus / conc. HCl', 'Blue litmus / white fumes'],
        ['Cl₂', 'Greenish-yellow, pungent', 'Damp blue litmus', 'Red then bleached white'],
        ['SO₂', 'Colourless, choking', 'Acidified K₂Cr₂O₇', 'Orange turns green'],
      ],
    },
    diagram: {
      title: 'Reactivity & Extraction Map',
      ascii:
        '  K  Na  Ca  Mg  Al   |   Zn  Fe  Pb  Cu   |   Ag  Au\n' +
        '  <-- Electrolysis -->|<- Carbon/CO red. ->|<- Native ->',
      description:
        'Check where a metal sits relative to carbon: above carbon requires electrolysis; below carbon uses blast furnace or coke reduction; silver and gold occur native.',
    },
    workedExamples: [
      {
        problem: 'How many coulombs pass when 4 A flows for 2.5 minutes during electroplating?',
        steps: [
          'Convert 2.5 minutes to seconds: 2.5 × 60 = 150 s.',
          'Apply Q = I × t = 4 × 150 = 600 C.',
        ],
        answer: '600 C.',
      },
      {
        problem: 'Balance the equation: Fe + O₂ → Fe₂O₃.',
        steps: [
          'Balance oxygen (2 and 3 → LCM is 6): 2Fe₂O₃ and 3O₂.',
          'Now 4 Fe atoms on right → put 4 before Fe on left.',
          'Check: 4 Fe, 6 O on both sides.',
        ],
        answer: '4Fe + 3O₂ → 2Fe₂O₃.',
      },
      {
        problem: 'Identify the hydrocarbon C₄H₈ and state its test.',
        steps: [
          'H = 8 = 2 × 4 → matches alkene general formula CₙH₂ₙ.',
          'Alkenes are unsaturated and react with bromine water.',
        ],
        answer: 'Butene (alkene); decolourises orange-brown bromine water rapidly.',
      },
    ],
    keyPoints: [
      'Convert minutes to seconds in Q = I × t.',
      'Know all 6 gas tests and 4 industrial catalysts (MnO₂, Fe, V₂O₅, yeast zymase).',
      'Always acidify Cl⁻ test with HNO₃, and SO₄²⁻ test with HCl.',
      'Distinguish thermoplastics (recycle) from thermosets (heat-resistant).',
      'Read every BECE question carefully for units and state symbols.',
    ],
    topicSummary:
      'This speed review brings together core JSS3 Chemistry formulas, balancing drills, gas and ion identification tables, industrial processes, and common exam traps to prepare students efficiently for BECE.',
    practiceQuestions: [
      {question: '1. Match each catalyst to its process: Fe, V₂O₅, MnO₂.', answer: 'Fe: Haber process (NH₃). V₂O₅: Contact process (H₂SO₄). MnO₂: decomposition of H₂O₂.'},
      {question: '2. State the general formula for alkenes and give the first member.', answer: 'CₙH₂ₙ; ethene (C₂H₄).'},
      {question: '3. Which gas relights a glowing splint?', answer: 'Oxygen gas (O₂).'},
      {question: '4. Find the reaction rate if 75 cm³ of gas forms in 25 s.', answer: 'Rate = 75 ÷ 25 = 3 cm³/s.'},
      {question: '5. Name the two elements in brass.', answer: 'Copper (Cu) and zinc (Zn).'},
      {question: '6. State one reason CO₂ is used in fire extinguishers.', answer: 'It is denser than air and does not support combustion, so it blankets flames and cuts off oxygen.'},
    ],
  },
  {
    id: 'jss3-chemistry-t3-s8',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'chemistry',
    order: 8,
    title: 'BECE Chemistry Mock Exam',
    summary:
      'Practice BECE-style objective and structured theory questions with step-by-step worked solutions and marking tips.',
    readMinutes: 14,
    notes: [
      'Time yourself honestly: aim for 1 minute per objective question and 8 minutes per structured theory question.',
      'Write balanced equations cleanly and circle final answers with correct units.',
      'Review every missed question immediately against the corresponding JSS3 chapter.',
      'Check significant figures, labels, and logical explanations rather than one-word guesses.',
    ],
    introduction:
      'The best way to beat exam nerves is realistic rehearsal. This BECE Chemistry Mock Exam mixes high-probability multiple-choice concepts, calculations, equation balancing, and qualitative analysis structured just like real junior secondary certificate papers—complete with full marking-scheme answers.',
    definitions: [
      {term: 'Objective section', meaning: 'Multiple-choice questions testing broad syllabus recall, speed, and elimination of distractors.'},
      {term: 'Theory section', meaning: 'Structured written questions awarding method marks for equations, explanations, and step-by-step workings.'},
      {term: 'Method mark', meaning: 'Partial credit given for correct formulas and logical working even if a final arithmetic slip happens.'},
    ],
    formulas: [
      {label: 'Charge calculation', expression: 'Q = I × t', notes: 'Show unit conversion first.'},
      {label: 'Average rate', expression: 'Rate = ΔV / Δt', notes: 'Include unit cm³/s or g/min.'},
      {label: 'Complete combustion', expression: 'Hydrocarbon + O₂ → CO₂ + H₂O', notes: 'Balance C, then H, then O.'},
    ],
    sections: [
      {
        heading: 'Exam Strategy & Time Allocation',
        paragraphs: [
          'Scan the whole paper for 2 minutes before writing. Answer confident questions first to build momentum, then return to tricky calculation or balancing questions with clear focus.',
        ],
        bullets: [
          'Read negative words like NOT, EXCEPT, and INCORRECT twice so you pick the right option.',
          'Show every substitution in Q = I × t and Rate calculations.',
          'State exact colours for precipitate and litmus tests ("turns orange to green", not just "changes colour").',
          'For differences questions, always make paired matching points (e.g., Soap forms scum | Detergent does not).',
        ],
      },
      {
        heading: 'Mock Paper Blueprint (Self-Check)',
        paragraphs: [
          'Test yourself across all three JSS3 Chemistry terms before reading the answers below.',
        ],
        bullets: [
          'Part A: Stoichiometry, Acids/Bases, Electrolysis & Rates.',
          'Part B: Carbon, Nitrogen, Sulphur, Halogens & Metals.',
          'Part C: Hydrocarbons, Ethanol, Soap, Plastics, Qualitative Analysis & Environment.',
        ],
      },
    ],
    typesList: [
      {name: 'Recall Questions', description: 'Direct definitions, formulas, ores, and gas tests (~40% of paper).', example: 'Name the catalyst in the Haber process.'},
      {name: 'Application Questions', description: 'Explaining everyday chemistry using principles (~35% of paper).', example: 'Why does brass resist bending better than pure copper?'},
      {name: 'Calculation & Practical', description: 'Rate, charge, equations, and salt identification (~25% of paper).', example: 'Calculate Q when 3 A flows for 2 minutes.'},
    ],
    characteristics: [
      'Balanced mix of First, Second, and Third Term JSS3 Chemistry.',
      'Full step-by-step marking notes encourage clear presentation.',
      'Encourages neat equation formatting and explicit SI units.',
      'Highlights exact examiner keywords needed for full marks.',
    ],
    advantages: [
      'Builds real exam stamina and confidence under timed conditions.',
      'Pinpoints weak areas so last-minute revision is targeted and efficient.',
      'Improves speed and reduces careless arithmetic or wording errors.',
    ],
    disadvantages: [
      'Mock papers only measure readiness honestly if attempted before checking answers.',
      'Memorising mock answers without understanding concepts will fail on rephrased questions.',
    ],
    table: {
      title: 'Mock Exam Self-Scoring Rubric',
      headers: ['Score Band', 'Exam Readiness', 'Recommended Next Step'],
      rows: [
        ['85% – 100%', 'Distinction ready', 'Revise tricky definitions & practise speed'],
        ['70% – 84%', 'Credit ready', 'Re-read chapters for missed questions'],
        ['50% – 69%', 'Borderline pass', 'Drill gas tests, formulas & worked examples'],
        ['Below 50%', 'Needs steady review', 'Re-study Term 2 & Term 3 core chapters daily'],
      ],
    },
    diagram: {
      title: 'Four-Step Theory Answer Method',
      ascii:
        ' [1. Identify topic] -> [2. Write formula / equation] -> [3. Show steps + units] -> [4. State final answer clearly]',
      description:
        'Following this four-step structure guarantees you pick up method marks on every structured BECE theory question.',
    },
    workedExamples: [
      {
        problem: 'Theory Q1: A student passes a current of 3 A through acidified water for 5 minutes. (a) Calculate the charge passed. (b) Which gas collects at the cathode and in what volume ratio to the anode gas?',
        steps: [
          '(a) Convert t = 5 × 60 = 300 s.',
          'Q = I × t = 3 × 300 = 900 C.',
          '(b) Cathode collects hydrogen (H₂); anode collects oxygen (O₂). Volume ratio H₂ : O₂ = 2 : 1.',
        ],
        answer: '(a) 900 C. (b) Hydrogen gas at cathode; ratio 2 : 1 (H₂ : O₂).',
      },
      {
        problem: 'Theory Q2: Describe how you would show that a colourless solution contains both Fe³⁺ and SO₄²⁻ ions.',
        steps: [
          'Portion 1 (Cation): Add aqueous NaOH dropwise; a reddish-brown precipitate insoluble in excess confirms Fe³⁺.',
          'Portion 2 (Anion): Acidify with dilute HCl then add BaCl₂ solution; a white precipitate insoluble in excess acid confirms SO₄²⁻.',
        ],
        answer: 'NaOH gives reddish-brown ppt (Fe³⁺); HCl + BaCl₂ gives white ppt (SO₄²⁻).',
      },
      {
        problem: 'Theory Q3: Balance the fermentation of glucose and state two conditions required for the reaction.',
        steps: [
          'Equation: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂.',
          'Conditions: yeast enzyme (zymase), warm temperature (30–37 °C), and absence of oxygen (anaerobic).',
        ],
        answer: 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂; needs yeast, warmth (~35 °C), and no air.',
      },
    ],
    keyPoints: [
      'Always read every question completely before selecting an answer.',
      'Convert units before substituting into formulas.',
      'Include colours, smells, and solubility in excess for qualitative tests.',
      'Balance every chemical equation and verify atom counts on both sides.',
      'Stay calm, manage time, and double-check flagged answers at the end.',
    ],
    topicSummary:
      'This full BECE Chemistry Mock Exam pairs realistic objective and theory questions with marking-scheme solutions across electrolysis, rates, carbon, non-metals, metals, organic chemistry, qualitative tests, and environmental sustainability.',
    practiceQuestions: [
      {question: '1. [Obj] Which of these is a crystalline allotrope of carbon? (A) Soot (B) Coke (C) Graphite (D) Charcoal', answer: '(C) Graphite.'},
      {question: '2. [Obj] Which gas is the main reducing agent in the blast furnace? (A) CO₂ (B) CO (C) O₂ (D) N₂', answer: '(B) Carbon(II) oxide (CO).'},
      {question: '3. [Obj] A hydrocarbon has formula C₅H₁₂. It belongs to which homologous series?', answer: 'Alkanes (since 12 = 2×5 + 2).'},
      {question: '4. [Theory] State two differences between soap and soapless detergents.', answer: 'Soap is made from vegetable oil/fat and forms scum in hard water; detergents are petroleum-based and lather freely in hard water without scum.'},
      {question: '5. [Theory] Give two reasons why plastics should be recycled rather than burnt openly.', answer: 'Recycling saves crude oil/reduces drainage-blocking litter, whereas open burning releases toxic gases (e.g. HCl from PVC) and greenhouse CO₂.'},
      {question: '6. [Theory] State the products when CaCO₃ reacts with dilute HCl and describe the test for the gas evolved.', answer: 'Products: CaCl₂, H₂O, and CO₂. Test: bubble the gas through lime water; it turns milky.'},
    ],
  },
];
