import type { ExtraSubjectTopic } from '../../types';

export const FOOD_NUT_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-food-nut-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-food-nut',
    term: 'First Term',
    order: 1,
    title: 'Carbohydrates, Proteins & Fats',
    summary:
      'Macronutrient chemistry (C, H, O and N/S), classification (monosaccharides, disaccharides, polysaccharides; essential/non-essential amino acids & HBV/LBV proteins; saturated/unsaturated fatty acids), Nigerian food sources, caloric energy yields (4–9 kcal/g), deficiency diseases (marasmus, kwashiorkor), and classic food tests (Benedict’s, Iodine, Biuret, Sudan III).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Think about a classic Nigerian plate of pounded yam with egusi and roasted mackerel: inside that delicious meal sit the THREE powerhouse macronutrients fueling every heartbeat, brain impulse, and muscle sprint in your body! Carbohydrates deliver fast brain fuel, Proteins supply nitrogen bricks to build and repair cells, and Fats/Oils pack concentrated long-term energy plus vitamin carriers—while shortages trigger stark conditions like kwashiorkor and marasmus.',
    definitions: [
      { term: 'Carbohydrates (CHO)', meaning: 'Energy-giving organic macronutrients composed of Carbon, Hydrogen, and Oxygen (in 2:1 H:O ratio) grouped into simple sugars (monosaccharides, disaccharides) and complex starches/cellulose (polysaccharides).' },
      { term: 'Proteins (CHON + S/P)', meaning: 'Body-building polymers of amino acids containing Nitrogen—essential for growth, tissue repair, enzymes, antibodies, and hormones (yielding 4 kcal/g).' },
      { term: 'High vs Low Biological Value (HBV / LBV)', meaning: 'HBV proteins (eggs, fish, meat, milk, soybeans) contain ALL essential amino acids in human proportions; LBV proteins (beans, maize, groundnuts) lack one or more unless combined via "mutual supplementation" (e.g., rice + beans!).' },
      { term: 'Fats & Oils (Lipids)', meaning: 'Concentrated energy esters of glycerol and three fatty acids yielding ~9 kcal/g; solid Saturated fats (butter, suet, palm stearin) vs liquid Unsaturated oils (groundnut, olive, fish omega-3).' },
      { term: 'Kwashiorkor vs Marasmus', meaning: 'Protein-Energy Malnutrition (PEM) disorders: Kwashiorkor stems from severe PROTEIN deficiency (oedema/swollen belly, reddish sparse hair, apathy), whereas Marasmus stems from total calorie + protein starvation (extreme muscle wasting, wrinkled "old-man" face).' },
    ],
    formulas: [
      { label: 'Atwater Caloric Energy Equivalents', expression: '• 1 g Carbohydrate = 4 kcal (≈ 17 kJ)\n• 1 g Protein      = 4 kcal (≈ 17 kJ)\n• 1 g Fat / Oil    = 9 kcal (≈ 37 kJ)   [Over DOUBLE carb/protein energy!]', notes: 'Always multiply grams cleanly by 4, 4, and 9 when balancing exam meal-energy totals!' },
      { label: 'Mutual Supplementation Rule (Complementing LBV Proteins)', expression: 'Cereal (Rice/Maize: low Lysine, rich Methionine) + Legume (Beans: rich Lysine, low Methionine)\n= Complete Essential Amino Acid Meal (high net protein quality on a budget!)', notes: 'Classic Nigerian Jollof Rice & Moi-Moi or Waakye naturally implements biochemical protein complementation!' },
    ],
    sections: [
      {
        heading: 'Chemical Structures, Functions, and Protein-Sparing Action',
        paragraphs: [
          'Carbohydrates split into three clear tiers: Monosaccharides (glucose, fructose, galactose — C₆H₁₂O₆, absorbed instantly!), Disaccharides (sucrose cane sugar, lactose milk sugar, maltose malt sugar — C₁₂H₂₂O₁₁), and Polysaccharides (amylose/amylopectin starches in yam, cassava, rice, plus glycogen animal reserve and indigestible dietary cellulose). When enough carbohydrates supply daily energy, your body spares Proteins for true muscle growth ("protein-sparing effect") instead of burning expensive muscle amino acids for fuel!',
          'Proteins link 20 amino acids by peptide bonds—nine are Essential Amino Acids that children and adults MUST eat because human livers cannot synthesize them. Denaturation occurs permanently when heat, acid (lemon/vinegar), or mechanical whisking uncoils protein spirals—turning clear liquid egg white firm white or curdling warm milk!',
        ],
      },
      {
        heading: 'Lipids, Rancidity, Malnutrition, and Laboratory Food Tests',
        paragraphs: [
          'Fats & Oils deliver 9 kcal/g, cushion delicate kidneys, insulate body heat, carry Vitamins A, D, E, K, and boost satiety. Saturated fatty acids carry single C–C bonds (solid at 25 °C; excess raises LDL cholesterol), whereas monounsaturated and polyunsaturated fats (groundnut oil, soy oil, mackerel omega-3) stay liquid and support heart health. Keep oils tightly sealed away from light/moisture to prevent hydrolytic and oxidative RANCIDITY!',
          'Know the four rapid WAEC practical food tests cold: 1) Starch + Iodine solution → Blue-Black; 2) Reducing Sugar (glucose/maltose) + Benedict’s solution heated → Brick-Red precipitate; 3) Protein + Biuret reagent (NaOH + dilute CuSO₄) → Violet/Purple ring; 4) Fat/Oil + Sudan III → Red-stained oil layer (or translucent grease spot on brown paper!).',
        ],
      },
    ],
    typesList: [
      { name: 'Carbohydrates (4 kcal/g)', description: 'Sugars, starches, glycogen; yam, garri, rice, millet, honey.', example: 'Protein-sparing primary fuel; Iodine turns starch blue-black.' },
      { name: 'Proteins (4 kcal/g)', description: 'HBV animal/soy vs LBV plant pairs; eggs, fish, beans, groundnut.', example: 'Biuret reagent yields violet/purple colour; deficiency causes Kwashiorkor.' },
      { name: 'Fats & Oils (9 kcal/g)', description: 'Saturated vs Unsaturated; palm oil, groundnut oil, avocado, mackerel.', example: 'Translucent paper grease spot or Sudan III red ring.' },
    ],
    characteristics: [
      'Carbohydrates and Fats share C, H, O; ONLY Proteins contain Nitrogen (plus S/P).',
      'Fats yield 9 kcal/g—more than twice the caloric density of carbs or proteins (4 kcal/g).',
      'Heating denatures and coagulates egg albumin and meat myosin irreversibly.',
      'Combining cereals + legumes lifts two LBV plant foods into a complete HBV protein profile.',
    ],
    advantages: [
      'Combining affordable beans + maize/rice prevents Kwashiorkor without expensive daily steak.',
      'Unsaturated vegetable oils and oily fish supply essential fatty acids and absorb ADEK vitamins.',
      'Adequate starchy carbs protect dietary protein for growth, healing, and immunity.',
    ],
    disadvantages: [
      'Excess refined sugar and saturated fat drive obesity, dental caries, and heart disease.',
      'Overheating oils past their smoke point forms acrolein smoke and toxic oxidized polymers.',
      'Exclusive cassava/pap diets lacking protein trigger severe childhood Kwashiorkor.',
    ],
    table: {
      title: 'Macronutrient Master Reference Matrix',
      headers: ['Nutrient', 'Elements', 'Energy / g', 'Top Nigerian Sources', 'Deficiency / Lab Test'],
      rows: [
        ['Carbohydrates', 'C, H, O (2:1 H:O)', '4 kcal/g', 'Yam, cassava/garri, rice, maize, plantain', 'Ketosis / Marasmus (w/ protein); Iodine = Blue-Black'],
        ['Proteins', 'C, H, O, N (+S, P)', '4 kcal/g', 'Eggs, fish, meat, cowpeas (beans), groundnut, soy', 'Kwashiorkor (oedema); Biuret = Purple/Violet'],
        ['Fats & Oils', 'C, H, O (low O)', '9 kcal/g', 'Red palm oil, groundnut oil, butter, avocado, melon seed', 'Dry scaly skin / poor ADEK uptake; Sudan III = Red'],
      ],
    },
    diagram: {
      title: 'Laboratory Food-Test Decision Flow',
      ascii:
        '  Food Sample ──┬── + Iodine Drops    ──▶ Blue-Black        = STARCH\n' +
        '                ├── + Benedict + Heat ──▶ Brick-Red Precip. = REDUCING SUGAR\n' +
        '                ├── + NaOH + CuSO₄    ──▶ Purple / Violet   = PROTEIN (Biuret)\n' +
        '                └── + Sudan III / Paper──▶ Red Layer/Grease = FAT / OIL',
      description: 'Quick diagnostic colour reactions separating starch, simple sugars, proteins, and lipids.',
    },
    workedExamples: [
      {
        problem: 'A snack contains 35 g of carbohydrates, 8 g of protein, and 10 g of fat. Calculate its total kilocalories (kcal) AND the percentage of energy coming from fat.',
        steps: [
          'Energy from Carbs = 35 × 4 = 140 kcal.',
          'Energy from Protein = 8 × 4 = 32 kcal.',
          'Energy from Fat = 10 × 9 = 90 kcal.',
          'Total Snack Energy = 140 + 32 + 90 = 262 kcal.',
          'Percentage from Fat = (90 / 262) × 100 ≈ 34.35%.',
        ],
        answer: 'Total Energy = 262 kcal; Fat contributes ~34.4% of total calories.',
      },
      {
        problem: 'A low-income toddler fed almost solely on thin watery corn pap (ogi) develops a swollen belly, swollen ankles (oedema), and pale brittle reddish hair. Identify the condition and prescribe an immediate affordable Nigerian dietary upgrade.',
        steps: [
          'Swollen pitting oedema + hair discolouration + pure starch pap diet = classic KWASHIORKOR (acute protein deficiency).',
          'Upgrade: Enrich pap directly with roasted soybean/groundnut powder ("Tom Brown"), mashed crayfish powder, or smooth peeled-bean akara/moi-moi plus red palm oil!',
        ],
        answer: 'Kwashiorkor (protein deficiency); fortify pap with soy/groundnut paste, crayfish, eggs, or beans.',
      },
    ],
    keyPoints: [
      'Carbohydrates (4 kcal/g) fuel daily energy and spare proteins for tissue building.',
      'Proteins (4 kcal/g, nitrogen-bearing) build cells/enzymes; combine cereals + legumes to upgrade LBV foods.',
      'Fats/Oils (9 kcal/g) carry Vitamins A, D, E, K and store compact energy.',
      'Kwashiorkor = acute protein shortage (oedema); Marasmus = total energy + protein starvation (wasting).',
      'Know food tests: Iodine (starch → blue-black), Benedict’s (sugar → brick-red), Biuret (protein → violet), Sudan III (fat → red).',
    ],
    topicSummary:
      'Carbohydrates, proteins, and lipids furnish body energy, cellular architecture, and metabolic protection—balanced cleanly by pairing energy starches with HBV or complementary plant proteins and healthy oils.',
    practiceQuestions: [
      { question: 'Calculate the total caloric value of a meal supplying 60 g carbohydrate, 20 g protein, and 15 g fat.', answer: '(60×4) + (20×4) + (15×9) = 240 + 80 + 135 = 455 kcal.', explanation: 'Use Atwater factors 4, 4, and 9 kcal/g.' },
      { question: 'Explain what is meant by "Mutual Supplementation" with one common Nigerian dish example.', answer: 'Pairing two Low Biological Value plant foods whose limiting amino acids complement each other—e.g. Rice + Beans (or Corn pap + Moi-moi)—to supply complete essential amino acids.', explanation: 'Legumes supply lysine; cereals supply methionine.' },
      { question: 'Contrast the key clinical signs of Kwashiorkor vs Marasmus.', answer: 'Kwashiorkor shows fluid oedema (swollen belly/feet), reddish-sparse hair, and moon face; Marasmus shows severe muscle/fat wasting ("skin and bone") without oedema.', explanation: 'Kwashiorkor lacks protein primarily; Marasmus lacks total calories + protein.' },
      { question: 'What reagent and positive colour confirm Protein in boiled egg white?', answer: 'Biuret test (Sodium Hydroxide + dilute Copper(II) Sulphate) turning deep Violet/Purple.', explanation: 'Copper ions complex with peptide bonds.' },
      { question: 'Why is Sucrose (cane sugar) classified as a non-reducing sugar until boiled with acid?', answer: 'Its glycosidic bond locks both aldehyde/ketone reducing groups until acid hydrolysis splits it into glucose + fructose.', explanation: 'Wait: Direct Benedict’s stays blue on pure sucrose unless hydrolysed first!' },
      { question: 'State two functions of Lipids (Fats & Oils) besides supplying 9 kcal/g energy.', answer: '1) Solvent carriers for fat-soluble Vitamins A, D, E, and K; 2) Thermal insulation and protective cushioning around kidneys and heart.', explanation: 'Essential structural and protective roles.' },
    ],
  },
  {
    id: 'sss-food-nut-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-food-nut',
    term: 'First Term',
    order: 2,
    title: 'Vitamins & Mineral Elements',
    summary:
      'Micronutrients regulating metabolism and immunity: Fat-soluble Vitamins (A, D, E, K) vs Water-soluble Vitamins (B-complex: B₁, B₂, B₃, B₉, B₁₂; Vitamin C), Major Minerals (Calcium, Phosphorus, Sodium, Potassium) & Trace Minerals (Iron, Iodine, Fluorine, Zinc), cooking retention tips, and classic deficiency diseases (night blindness, rickets, beriberi, pellagra, scurvy, anaemia, goitre).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Though needed in tiny milligrams or micrograms per day, losing just ONE micronutrient shuts down entire biochemical factories inside your body! Why did ancient sailors get bleeding gums and lose teeth on long sea voyages without fresh oranges (Vitamin C → Scurvy)? Why does Nigeria fortify salt with Iodine (preventing neck Goitre) and enrich palm oil with natural Vitamin A (protecting night vision)? Because micronutrients keep enzymes firing cleanly!',
    definitions: [
      { term: 'Fat-Soluble Vitamins (A, D, E, K)', meaning: 'Vitamins stored in liver/adipose tissues requiring dietary fat for absorption: A (Retinol/Beta-carotene), D (Calciferol—sunshine!), E (Tocopherol antioxidant), K (Phylloquinone blood clotting).' },
      { term: 'Water-Soluble Vitamins (B-Complex & C)', meaning: 'Non-stored vitamins flushed daily in urine (need daily intake!) and easily lost into discarded boiling water or destroyed by prolonged heat/baking soda: B₁ Thiamine, B₂ Riboflavin, B₃ Niacin, B₉ Folate, B₁₂, and C Ascorbic Acid.' },
      { term: 'Macro-Minerals (Ca, P, Na, K)', meaning: 'Inorganic elements needed >100 mg/day: Calcium & Phosphorus harden bones/teeth; Sodium & Potassium regulate nerve impulses and fluid balance.' },
      { term: 'Trace Minerals (Fe, I, F, Zn)', meaning: 'Minerals needed in tiny amounts: Iron builds red blood-cell haemoglobin (deficiency → Anaemia); Iodine builds thyroid thyroxine (deficiency → Goitre); Fluorine strengthens tooth enamel.' },
      { term: 'Vitamin C Iron-Absorption Booster', meaning: 'Essential kitchen synergy: eating Vitamin C-rich tomatoes/oranges WITH plant iron (ugu/beans) converts ferric Fe³⁺ to absorbable ferrous Fe²⁺—tripling iron uptake!' },
    ],
    formulas: [
      { label: 'Sunlight → Vitamin D Activation Pathway', expression: '7-Dehydrocholesterol in Skin + Tropical UV Sunlight ──▶ Cholecalciferol (Vitamin D₃) ──▶ Absorbs Calcium & Phosphorus → Strong Bones!', notes: 'Even in sunny Nigeria, keeping infants wrapped completely indoors risks childhood Rickets (bow-legs)!' },
      { label: 'Vitamin C Cooking Preservation Rules', expression: 'NO soaking peeled veg | NO cutting tiny hours early | NO potash/kanwa (alkali!) | YES lid on + little boiling water + short cook!', notes: 'Wait: Adding alkaline kanwa (trona/potash) to green okra/ewedu turns leaves bright green YET destroys Vitamin C & Thiamine!' },
    ],
    sections: [
      {
        heading: 'Fat-Soluble (A, D, E, K) vs Water-Soluble (B-Group & C) Roles',
        paragraphs: [
          'Remember ADEK cleanly as the stored fat-soluble quartet: Vitamin A (found as retinol in liver/eggs and beta-carotene in red palm oil, carrots, mangoes) keeps epithelial lining moist and builds eye rhodopsin—lack causes Night Blindness and xerophthalmia! Vitamin D ("sunshine vitamin" + oily fish/eggs) regulates calcium absorption—lack triggers soft curved leg bones in children (Rickets) and brittle adult bones (Osteomalacia). Vitamin E shields cell membranes from free-radical oxidation, while Vitamin K enables liver prothrombin clotting!',
          'Water-soluble vitamins demand daily replenishment! Thiamine (B₁ in whole grains/pork/yeast) unlocks carb energy—missing B₁ in polished white rice diets sparks Beriberi (nerve paralysis/weakness)! Riboflavin (B₂) stops cracked lip corners (cheilosis); Niacin (B₃) prevents Pellagra ("3 Ds": Dermatitis, Diarrhoea, Dementia); Folate (B₉) prevents spina bifida in unborn babies; Vitamin C (citrus, pawpaw, bell peppers, baobab) cements collagen and heals wounds—lack causes Scurvy (swollen bleeding gums)!',
        ],
      },
      {
        heading: 'Essential Minerals & Protecting Micronutrients in Nigerian Kitchens',
        paragraphs: [
          'Calcium (milk, small bony fish like crayfish/sardines eaten whole, okazi, sesame) pairs 1:1 with Phosphorus (plus Vitamin D!) to mineralize growing teen skeletons and teeth. Iron forms red blood haemoglobin carrying oxygen from lungs—teenage girls and pregnant mothers need steady haeme iron (liver, beef, fish) AND plant iron (ugu, ewedu, beans) boosted by fresh citrus/tomatoes (whereas strong tea polyphenols block iron absorption if drunk during meals!).',
          'Nigeria’s mandatory Universal Salt Iodization protects thyroid hormones from Goitre (swollen neck gland) and cretinism. Remember to protect sensitive vitamins while cooking: wash leafy greens BEFORE chopping, drop straight into minimal boiling water (or steam/stir-fry fast!), skip alkaline kanwa/baking soda in greens, and reuse vegetable pot liquor in soups instead of pouring B and C down the sink!',
        ],
      },
    ],
    typesList: [
      { name: 'Fat-Soluble Quartet (A, D, E, K)', description: 'Stored in liver; immune to mild boiling, sensitive to UV light/rancidity.', example: 'Red palm oil (beta-carotene → Vit A) & sunlight (Vit D).' },
      { name: 'Water-Soluble Group (B-Complex, C)', description: 'Dissolve in cooking water; destroyed easily by heat, oxygen, & alkalis.', example: 'Fresh guava/orange (Vit C) & unpolished brown rice (B₁).' },
      { name: 'Major & Trace Minerals (Ca, Fe, I, F)', description: 'Heat-stable elements (never destroyed by fire, ONLY leached into discarded water!).', example: 'Bony whole sardines (Ca) & iodized salt (I).' },
    ],
    characteristics: [
      'Vitamins are organic regulatory molecules; Minerals are inorganic heat-stable elements.',
      'Water-soluble vitamins leach quickly into soaking/boiling water and oxidize when chopped early.',
      'Excess fat-soluble A or D supplements can build up toxic liver levels; excess C flushes in urine.',
      'Minerals survive high oven temperatures completely unless poured down the drain in stock water.',
    ],
    advantages: [
      'Red palm oil supplies Nigeria with rich natural pro-vitamin A protecting eyesight and immunity.',
      'Eating whole soft-boned sardines/crayfish delivers affordable Calcium + Protein without pricey milk.',
      'Combining citrus/tomatoes with green leafy soups boosts non-haeme plant Iron absorption sharply.',
    ],
    disadvantages: [
      'Adding alkaline kanwa/trona to green vegetables or boiling greens uncovered destroys Vitamin C.',
      'Soaking sliced yams or ugwu leaves overnight leaches out water-soluble B-complex and potassium.',
      'Over-polishing rice strips away the germ/bran holding vital Thiamine (B₁).',
    ],
    table: {
      title: 'Essential Vitamins & Minerals Quick Exam Chart',
      headers: ['Micronutrient', 'Category', 'Key Body Role', 'Top Sources', 'Deficiency Disease'],
      rows: [
        ['Vitamin A (Retinol)', 'Fat-Soluble', 'Night vision, skin/mucosal immunity', 'Red palm oil, liver, carrots, pawpaw', 'Night blindness / Xerophthalmia'],
        ['Vitamin D (Calciferol)', 'Fat-Soluble', 'Calcium uptake for bones & teeth', 'Morning sun, oily fish, fortified milk', 'Rickets (child) / Osteomalacia'],
        ['Vitamin B₁ (Thiamine)', 'Water-Soluble', 'Carbohydrate energy & nerves', 'Whole grains, beans, yeast, pork', 'Beriberi (weakness/nerve pain)'],
        ['Vitamin C (Ascorbic)', 'Water-Soluble', 'Collagen synthesis, healing, Fe uptake', 'Orange, guava, fresh peppers, tomato', 'Scurvy (bleeding gums)'],
        ['Iron (Fe)', 'Trace Mineral', 'Haemoglobin oxygen transport', 'Liver, beef, fish, ugu + Vit C', 'Iron-deficiency Anaemia'],
        ['Iodine (I)', 'Trace Mineral', 'Thyroid thyroxine metabolic hormone', 'Iodized salt, sea fish, prawns', 'Goitre / Childhood Cretinism'],
      ],
    },
    diagram: {
      title: 'Three Kitchen Thieves vs Vitamin C / B Conservation',
      ascii:
        '  THIEVES:   [Water Leaching]  +  [Prolonged Heat / Oxygen]  +  [Alkali (Kanwa/Soda)]\n' +
        '  DEFENCE:   Wash WHOLE first!  ──▶  Drop in minimal boiling water  ──▶  Serve pot liquid!',
      description: 'Three protective kitchen habits stopping water-soluble vitamin loss.',
    },
    workedExamples: [
      {
        problem: 'A cook chops fluted pumpkin (ugu) leaves into tiny strips at 10 a.m., soaks them in salted water for 3 hours, boils them in abundant water with potash (kanwa) for 25 minutes, and pours the green boiling water down the sink. Identify FOUR separate micronutrient errors committed.',
        steps: [
          'Error 1: Chopping hours early exposes cut cells to atmospheric oxygen, destroying Vitamin C by oxidase enzymes.',
          'Error 2: Soaking shredded greens for 3 hours leaches water-soluble B-vitamins, Vitamin C, and minerals right into waste water.',
          'Error 3: Boiling with alkaline potash (kanwa) destroys Vitamin C and Thiamine (B₁) rapidly.',
          'Error 4: Draining the pot water discards remaining dissolved B-vitamins and potassium!',
        ],
        answer: 'Early chopping (oxidation), prolonged soaking (leaching), adding alkaline kanwa (vitamin destruction), and discarding pot liquid.',
      },
      {
        problem: 'Why is a teenage girl eating spinach/beans + tea for lunch at higher risk of tiredness than her classmate eating beans + fresh orange juice?',
        steps: [
          'Tea contains tannins/polyphenols that bind plant non-haeme Iron tightly, blocking gut absorption.',
          'Fresh orange juice supplies Vitamin C (ascorbic acid), reducing Fe³⁺ to absorbable Fe²⁺ and preventing Iron-deficiency Anaemia!',
        ],
        answer: 'Tea tannins inhibit iron absorption, whereas Vitamin C in orange juice triples non-haeme iron uptake.',
      },
    ],
    keyPoints: [
      'Fat-soluble Vitamins A, D, E, K store in body fat/liver; Water-soluble B-complex and C require daily intake.',
      'Deficiencies: A → Night blindness; D → Rickets; B₁ → Beriberi; B₃ → Pellagra; C → Scurvy; Fe → Anaemia; I → Goitre.',
      'Always pair Vitamin C foods with plant Iron sources (and separate tea/coffee from iron-rich meals).',
      'Wash vegetables whole, chop last-minute, cook briefly in minimal covered water, and avoid kanwa in greens.',
      'Minerals are heat-stable—they are ONLY lost when dissolved water is thrown away.',
    ],
    topicSummary:
      'Vitamins and minerals orchestrate enzyme reactions, bone strength, blood oxygenation, and immunity—preserved in food through minimal water, short heat, no alkalis, and smart pairings.',
    practiceQuestions: [
      { question: 'Name the four fat-soluble vitamins and explain why zero-fat crash diets impair them.', answer: 'Vitamins A, D, E, and K; they require dietary fats/bile micelles to dissolve and cross intestinal walls.', explanation: 'Zero dietary oil cuts ADEK uptake sharply.' },
      { question: 'Identify the deficiency conditions linked to lacking: (a) Vitamin B₁, (b) Vitamin B₃ (Niacin), (c) Iodine, (d) Vitamin C.', answer: '(a) Beriberi; (b) Pellagra; (c) Goitre; (d) Scurvy.', explanation: 'Classic clinical micronutrient deficiencies.' },
      { question: 'Why should green leafy vegetables NEVER be soaked after shredding?', answer: 'Water-soluble Vitamin C, B-complex vitamins, and potassium leach directly out of cut edges into soaking water.', explanation: 'Rinse whole leaves rapidly first, then shred just before cooking.' },
      { question: 'State one reason red palm oil is nutritionally valuable in Nigerian diets—and one risk of bleaching it fiercely until smoky.', answer: 'Natural red palm oil is packed with beta-carotene (Pro-Vitamin A); fierce bleaching destroys ALL beta-carotene and Vitamin E while producing toxic smoke compounds.', explanation: 'Gentle warming preserves bright orange antioxidants.' },
      { question: 'Which mineral pair works alongside Vitamin D to build dense bones and prevent Rickets?', answer: 'Calcium and Phosphorus.', explanation: 'Form calcium phosphate hydroxyapatite crystals inside bone.' },
      { question: 'What simple habit converts a bowl of plain iron-rich beans into a much higher iron-absorbing meal?', answer: 'Serve alongside fresh tomatoes, bell peppers, pawpaw, or fresh orange juice (Vitamin C)!', explanation: 'Ascorbic acid keeps plant iron soluble and absorbable.' },
    ],
  },
  {
    id: 'sss-food-nut-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-food-nut',
    term: 'First Term',
    order: 3,
    title: 'Water & Dietary Fibre Roles',
    summary:
      'Functions of water (~60–70% body mass) in digestion, temperature sweating, blood transport, and kidney waste removal; dehydration signs & ORT; Dietary Fibre (NSP — soluble vs insoluble cellulose/pectin), healthy peristalsis, prevention of constipation, diverticular disease, and colon disorders, plus daily sources.',
    readMinutes: 15,
    notes: [],
    introduction:
      'You can survive weeks without food, yet bare days without Water—while stripping brown roughage out of white bread and peeled juices slows your gut into sluggish constipation! Water and Dietary Fibre supply ZERO calories yet run every transport system inside your bloodstream and digestive tube: water acts as life’s universal liquid solvent and coolant, while indigestible plant fibre sweeps your large intestine clean like a gentle natural broom!',
    definitions: [
      { term: 'Body Water (~60–70% Weight)', meaning: 'Vital inorganic nutrient acting as the chemical solvent for digestion/reactions, blood transport medium, synovial joint lubricant, sweat evaporative coolant, and kidney urine carrier.' },
      { term: 'Water Balance & ORT', meaning: 'Matching daily water intake (~2–2.5 L via drinks, soups, fruits, metabolic water) to losses (urine, sweat, breath, faeces); Oral Rehydration Therapy (salt + sugar + clean water) reverses dangerous diarrhoea loss!' },
      { term: 'Dietary Fibre (Roughage / NSP)', meaning: 'Indigestible Non-Starch Polysaccharides from plant cell walls (cellulose, hemicellulose, pectin, lignin) that resist human enzymes yet add soft bulk inside the colon.' },
      { term: 'Insoluble vs Soluble Fibre', meaning: 'Insoluble fibre (wheat bran, bean skins, unpeeled corn, okra/greens) absorbs water to speed stool movement; Soluble fibre (oats, apples, oranges, beans) forms viscous gel lowering blood cholesterol and slowing sugar spikes!' },
      { term: 'Peristalsis & Constipation', meaning: 'Peristalsis is the rhythmic wave-like muscular squeezing pushing food down the gut; low-fibre/low-water diets create hard, slow stools called Constipation.' },
    ],
    formulas: [
      { label: 'Daily Water Balance Equation', expression: 'Intake (Drinking Water + Juicy Foods/Soups + Metabolic Oxidation)  =  Losses (Urine + Sweat + Breath + Faeces)\n[Typical tropical adult need: ~2.0 to 3.0 Litres/day—more during hot harmattan/sports!]', notes: 'Waiting until extreme thirst hits means mild dehydration has already reduced focus and athletic output!' },
      { label: 'WHO Homemade ORT (Diarrhoea First-Aid Mix)', expression: '1 Litre Clean Boiled/Treated Water  +  6 Level Teaspoons Sugar  +  ½ Level Teaspoon Salt', notes: 'Glucose co-transports sodium cleanly across gut walls, pulling life-saving water straight back into blood!' },
    ],
    sections: [
      {
        heading: 'How Water Powers Every Organ and Prevents Heat Dehydration',
        paragraphs: [
          'Every single digestive reaction—hydrolysing starch, protein, and fat—literally consumes water molecules! Inside arteries, water-based blood plasma delivers glucose, oxygen-rich cells, and vitamins straight to organs while hauling metabolic urea safely to the kidneys for urine excretion. In Nigeria’s warm climate, evaporative cooling via sweat prevents deadly heatstroke—meaning athletes and manual workers lose litres quickly and MUST replenish clean water AND electrolytes regularly.',
          'Spot early dehydration warning signs fast: dark concentrated yellow urine, dry cracked lips, headache, dizziness, fatigue, and sluggish constipation. Remember water hides generously inside Nigerian soups (okro, ewedu), juicy watermelons, oranges, cucumbers, and pap—not just plain water bottles!',
        ],
      },
      {
        heading: 'Dietary Fibre: Why Keeping Skins & Whole Grains Protects Gut Health',
        paragraphs: [
          'Modern ultra-refined diets replace whole unpolished millet/brown rice, bean coats, and whole oranges with polished flour and strained bottled juice—throwing away precious Dietary Fibre! Because human digestive juices cannot break plant cellulose, insoluble fibre sweeps into the colon, sponges up water cleanly, swells into soft bulky stools, and gives intestinal muscles firm grip for brisk smooth peristalsis.',
          'Clinical studies prove adequate high-fibre intake prevents painful constipation, haemorrhoids (piles), painful colon pouches (diverticulitis), and supports weight control by making meals feel filling longer! Meanwhile, soluble fibres inside oats, beans, and citrus pith form a thick gel trapping excess bile cholesterol and blunting sharp blood-glucose surges after meals—a massive safeguard against Type 2 diabetes and heart disease!',
        ],
      },
    ],
    typesList: [
      { name: 'Body Water Sources', description: 'Drinking water, soups/stews, watery fruits (watermelon/cucumber), metabolic water.', example: '8–10 glasses/day scaled upward in hot sports/weather.' },
      { name: 'Insoluble Fibre (Bulking)', description: 'Cellulose & bran in whole grains, wheat meal, bean husks, leafy greens.', example: 'Prevents constipation and speeds transit time smoothly.' },
      { name: 'Soluble Fibre (Gel-Forming)', description: 'Pectin & gums in oats, citrus pulp, pawpaw, dried beans.', example: 'Moderates blood sugar and trims LDL cholesterol.' },
    ],
    characteristics: [
      'Both Water and Dietary Fibre supply ZERO kilocalories (0 kcal) yet remain strictly essential.',
      'Fibre needs adequate accompanying WATER to swell softly—eating dry bran without water worsens constipation!',
      'Clear/pale straw-yellow urine reliably indicates proper body hydration.',
      'Boiling or chewing does NOT destroy indigestible plant cellulose roughage.',
    ],
    advantages: [
      'Water regulates core body temperature via sweat and keeps joints/eyes lubricated.',
      'High-fibre Nigerian staples (ofada rice, unpeeled beans, plantain, leafy greens) lower diabetes & bowel risks.',
      'Bulky high-fibre foods aid healthy weight management by delaying stomach emptying.',
    ],
    disadvantages: [
      'Sudden excessive bran without water can trigger uncomfortable bloating, gas, and abdominal cramps.',
      'Very high insoluble phytates/bran in infants can reduce mineral absorption (Iron/Zinc) if overfed.',
      'Contaminated drinking water spreads typhoid, cholera, and dysentery immediately.',
    ],
    table: {
      title: 'Water vs Dietary Fibre Roles & Nigerian Sources',
      headers: ['Component', 'Primary Physiological Roles', 'Rich Nigerian Food Sources', 'Deficiency Effects'],
      rows: [
        ['Body Water', 'Solvent, transport, joint cushion, sweat cooling, urine waste removal', 'Clean sachet/boiled water, watermelon, oranges, light soups', 'Dehydration, dark urine, kidney stones, heat exhaustion'],
        ['Insoluble Fibre', 'Sponges water, adds soft faecal bulk, speeds colon peristalsis', 'Ofada brown rice, wheat bran, corn/millet husk, ugu, okra, garden egg', 'Constipation, piles (haemorrhoids), diverticular disease'],
        ['Soluble Fibre', 'Forms viscous gel lowering cholesterol & slowing glucose absorption', 'Beans, oats, okra mucilage, pawpaw, citrus white pith', 'Sharper post-meal blood-sugar spikes & higher LDL'],
      ],
    },
    diagram: {
      title: 'Water + Fibre Colon Sweep Synergy',
      ascii:
        '  [Dietary Fibre (Bran/Veg/Beans)]  +  [Plenty Clean Water]\n' +
        '                  │                              │\n' +
        '                  └──────────────┬───────────────┘\n' +
        '                                 ▼\n' +
        '        Soft Swollen Bulky Stool ──▶ Brisk Smooth Peristalsis (Zero Constipation!)',
      description: 'Fibre without water forms dry hard plugs; pairing both creates soft effortless colon transit.',
    },
    workedExamples: [
      {
        problem: 'A student eats plenty of dry toasted wheat flakes and roasted corn every day yet still suffers painful hard stools. Explain the simple missing factor and how to fix it immediately.',
        steps: [
          'Dry cereal and roasted corn provide high INSOLUBLE FIBRE—yet fibre acts like a dry sponge!',
          'Without enough fluid water, dry fibre compacts tightly inside the colon and worsens constipation.',
          'Fix: Pair high-fibre whole grains with 2+ litres of clean water daily plus watery soups and fruits (watermelon, pawpaw).',
        ],
        answer: 'Insufficient water intake; drink 8–10 glasses of water daily alongside high-fibre meals so roughage swells softly.',
      },
      {
        problem: 'Compare blending a whole peeled orange (keeping the white pith/pulp) vs straining clear canned orange juice for a pre-diabetic adult.',
        steps: [
          'Whole orange keeps soluble Pectin and insoluble pulp fibre—slowing gastric emptying and absorbing glucose gently into the bloodstream.',
          'Strained bottled juice strips out ALL fibre, releasing rapid free fruit sugars that spike blood glucose steeply!',
        ],
        answer: 'Choose the whole unstrained orange: intact fibre slows glucose rise and boosts fullness.',
      },
    ],
    keyPoints: [
      'Water makes up ~60–70% of human mass, acting as digestive solvent, blood carrier, sweat coolant, and urine remover.',
      'Pale straw-yellow urine confirms healthy hydration; dark yellow signals urgent fluid need.',
      'Dietary Fibre (NSP) is indigestible plant wall material that keeps bowel peristalsis brisk and prevents constipation.',
      'Insoluble fibre prevents colon diseases; Soluble fibre lowers LDL cholesterol and smooths blood sugar.',
      'Always increase Water intake whenever adding high-fibre whole grains (ofada rice, beans, bran, okra).',
    ],
    topicSummary:
      'Zero-calorie yet indispensable, Water sustains biochemical transport and body cooling while Dietary Fibre adds soft intestinal bulk preventing constipation and chronic metabolic disorders.',
    practiceQuestions: [
      { question: 'State four distinct physiological functions of Water in the human body.', answer: '1) Solvent/reactant for digestion; 2) Blood transport of nutrients & oxygen; 3) Sweat evaporative cooling; 4) Kidney excretion of urea and joint/eye lubrication.', explanation: 'No organ functions properly without water.' },
      { question: 'Why is Fibre classified as an essential part of healthy meals even though humans cannot digest or absorb it?', answer: 'Because indigestible fibre absorbs water to add soft stool bulk, stimulating smooth colon peristalsis and preventing constipation and piles.', explanation: 'Soluble fibre also regulates cholesterol and glucose.' },
      { question: 'Contrast eating white polished rice vs Nigerian unpolished Ofada brown rice in terms of micronutrients and fibre.', answer: 'Ofada retains the bran and germ rich in B-complex vitamins (especially B₁ Thiamine) and insoluble fibre; polishing strips both out leaving mostly pure starch.', explanation: 'Whole grains protect both gut transit and nerve health.' },
      { question: 'How do you prepare safe emergency Oral Rehydration Solution (ORT) at home using kitchen measures?', answer: 'Dissolve 6 level teaspoons of sugar and ½ level teaspoon of salt cleanly into 1 litre of safe boiled/treated water.', explanation: 'Replaces water and electrolytes rapidly during acute diarrhoea.' },
      { question: 'Why must increasing bran/fibre intake ALWAYS be accompanied by extra drinking water?', answer: 'Fibre works by absorbing water in the colon; without enough water, dry roughage clogs rather than softens stools.', explanation: 'Water + fibre act as a paired team.' },
      { question: 'Give three examples of rich Nigerian food sources containing high Soluble + Insoluble dietary fibre.', answer: 'Whole beans (cowpeas), unripe/mature plantain, fluted pumpkin (ugu)/okra, whole maize, pawpaw, and ofada rice.', explanation: 'Minimal peeling preserves maximum roughage.' },
    ],
  },
  {
    id: 'sss-food-nut-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-food-nut',
    term: 'First Term',
    order: 4,
    title: 'Digestion & Absorption Pathway',
    summary:
      'Step-by-step mechanical chewing and chemical enzyme breakdown along the human alimentary canal: Mouth (salivary amylase), Oesophagus (peristalsis), Stomach (HCl + pepsin), Duodenum/Small Intestine (pancreatic amylase, trypsin, lipase + bile emulsification + brush-border maltase/peptidases), Villi & Lacteal absorption, and Large Intestine water recovery.',
    readMinutes: 17,
    notes: [],
    introduction:
      'A piece of fried chicken and jollof rice cannot slide straight through microscopic blood vessel walls! Your alimentary canal runs a sophisticated 9-metre biochemical assembly line—mechanically mashing food with teeth and churning stomach walls, then using specific biological catalysts (Enzymes!) tuned to exact acid/alkaline pH steps to snip massive starch, protein, and fat molecules down into tiny water-soluble Glucose, Amino Acids, Fatty Acids, and Glycerol ready for intestinal villi!',
    definitions: [
      { term: 'Digestion (Mechanical & Chemical)', meaning: 'Breaking large insoluble food macromolecules into tiny absorbable soluble monomers via chewing/churning (mechanical) and hydrolytic enzymes (chemical).' },
      { term: 'Digestive Enzyme', meaning: 'Specific protein catalyst accelerating hydrolysis at narrow optimum pH & body temperature (~37 °C): e.g., Amylase splits starch, Proteases split proteins, Lipase splits fats.' },
      { term: 'Bile Emulsification (Liver/Gall Bladder)', meaning: 'Crucial NON-ENZYMATIC action! Bile salts contain NO enzymes—they shatter giant fat globules into millions of microscopic droplets ("emulsion"), vastly multiplying surface area for pancreatic Lipase!' },
      { term: 'Intestinal Villi & Lacteals', meaning: 'Millions of finger-like folds lining the ileum wall with ultra-thin 1-cell walls and rich blood capillaries (absorbing sugars/amino acids) plus central lymphatic Lacteals (absorbing fats!).' },
      { term: 'Assimilation', meaning: 'Incorporation of absorbed nutrients delivered via blood and lymph into living body cells—glucose oxidized/stored as glycogen, amino acids rebuilt into muscle/enzymes.' },
    ],
    formulas: [
      { label: 'Complete Enzyme Breakdown Chain (Macro → Micro End-Products)', expression: '• Starch ──(Amylase)──▶ Maltose ──(Maltase)──▶ GLUCOSE (absorbable!)\n• Protein ──(Pepsin/Trypsin)──▶ Peptides ──(Peptidase)──▶ AMINO ACIDS\n• Fat Drops ──(Bile Emulsify!)──▶ Tiny Droplets ──(Lipase)──▶ FATTY ACIDS + GLYCEROL', notes: 'Wait: Memorize BOTH final end-products AND exact pH sites (Mouth pH ~7, Stomach acidic pH ~2, Duodenum alkaline pH ~8)!' },
      { label: 'Bile Trap Question Check', expression: 'Does Bile contain ANY digestive enzymes?  ──▶  NO! ZERO ENZYMES!\nWhat does Bile actually do?  ──▶  1) Neutralizes stomach HCl;  2) Emulsifies fats physically!', notes: 'Students constantly write "Bile digests fat into fatty acids" ✗—Bile ONLY emulsifies fat droplets; LIPASE does the chemical digestion!' },
    ],
    sections: [
      {
        heading: 'From Mouth and Acid Stomach Into the Alkaline Small Intestine',
        paragraphs: [
          'Digestion starts right in the MOUTH: chewing increases food surface area while Salivary Amylase (Ptyalin) moistens food at neutral pH ~7 and begins snapping cooked starch into sweet maltose (try chewing plain yam slowly for 60 seconds and taste the sweetness appear!). Swallowed food glides down the Oesophagus via rhythmic peristalsis straight into the muscular STOMACH.',
          'Inside the STOMACH, gastric glands pour strong Hydrochloric Acid (pH ~1.5–2.0) to kill swallowed bacteria AND activate Pepsinogen into active PEPSIN, which chops large protein chains into shorter polypeptides (in infants, Rennin curdles milk casein gently!). No starch or fat digests appreciably in the acidic stomach—wait until food squirts out as acidic chyme into the DUODENUM!',
        ],
      },
      {
        heading: 'Pancreatic Juices, Villi Absorption, and Colon Recovery',
        paragraphs: [
          'In the DUODENUM, alkaline sodium bicarbonate from the Pancreas plus green-gold Bile stored in the Gall Bladder neutralizes stomach acid immediately (~pH 8). Bile salts break big grease pools into a milky emulsion so Pancreatic LIPASE rapidly splits lipids into Fatty Acids and Glycerol, while Pancreatic Amylase finishes remaining starch and TRYPSIN breaks polypeptides!',
          'Along the ILEUM, final intestinal wall enzymes (maltase, sucrase, lactase, peptidases) liberate single Glucose, Fructose, Galactose, and Amino Acid molecules! Millions of microscopic finger-like Villi maximize surface area: water-soluble monosaccharides, amino acids, minerals, and B/C vitamins cross straight into Villus Blood Capillaries heading up the Hepatic Portal Vein to the Liver for sorting, whereas reassembled fats enter milky Lacteals to join systemic blood safely! Finally, remaining watery cellulose residue enters the LARGE INTESTINE (Colon), where water and salts are recovered before egestion.',
        ],
      },
    ],
    typesList: [
      { name: 'Carbohydrases (Amylase / Maltase)', description: 'Act in Mouth (~pH 7) & Duodenum/Ileum (~pH 8).', example: 'Starch → Maltose → Glucose.' },
      { name: 'Proteases (Pepsin / Trypsin / Peptidase)', description: 'Pepsin needs strong Stomach Acid (pH 2); Trypsin needs Alkaline Duodenum (pH 8).', example: 'Egg albumin → Polypeptides → Amino Acids.' },
      { name: 'Bile + Lipase System', description: 'Bile physically emulsifies fats first; Pancreatic Lipase hydrolyses lipids.', example: 'Palm oil → Emulsion → Fatty Acids + Glycerol.' },
    ],
    characteristics: [
      'Each digestive enzyme functions strictly within a specific optimum pH range.',
      'Bile contains NO enzymes—it neutralizes acid chyme and emulsifies lipids physically.',
      'Most chemical digestion AND nutrient absorption finish inside the Small Intestine (Duodenum + Ileum).',
      'Fat-soluble end-products enter lymphatic Lacteals; water-soluble monomers enter Blood Capillaries.',
    ],
    advantages: [
      'Multi-stage enzyme locks prevent stomach acid from digesting the intestine and keep reactions efficient.',
      'Villi folding + microvilli boost gut surface area hundreds-fold for rapid nutrient capture.',
      'Liver processing via Hepatic Portal Vein detoxifies absorbed compounds and regulates blood sugar.',
    ],
    disadvantages: [
      'Missing lactase enzyme after childhood causes Lactose Intolerance bloating with fresh milk.',
      'Stress, excess painkillers, or H. pylori breach stomach mucus lining, causing painful peptic ulcers.',
      'Gallstones blocking bile ducts impair fat emulsification and trigger fatty floating stools.',
    ],
    table: {
      title: 'Step-by-Step Human Digestion & Enzyme Map',
      headers: ['Region', 'pH Level', 'Secretion / Enzyme(s)', 'Substrate → Product(s)'],
      rows: [
        ['Mouth', '~7 (Neutral)', 'Saliva: Salivary Amylase (Ptyalin)', 'Cooked Starch → Maltose'],
        ['Stomach', '~2 (Acidic HCl)', 'Gastric Juice: Pepsin (+ HCl kills germs)', 'Proteins → Polypeptides'],
        ['Duodenum', '~8 (Alkaline)', 'Bile (no enzymes!) + Pancreatic Amylase, Trypsin, Lipase', 'Emulsifies Fat; Starch → Maltose; Polypeptides → Peptides; Fats → Fatty Acids + Glycerol'],
        ['Ileum', '~8 (Alkaline)', 'Intestinal Juice: Maltase, Sucrase, Lactase, Peptidase', 'Disaccharides → Glucose etc.; Peptides → Amino Acids → ABSORBED!'],
        ['Large Intestine', '~7', 'None (Beneficial gut bacteria make Vit K/B)', 'Reabsorbs remaining Water & Electrolytes'],
      ],
    },
    diagram: {
      title: 'Absorption Split Inside an Intestinal Villus',
      ascii:
        '               ┌─────── Small Intestine Lumen ───────┐\n' +
        '               ▼ (Glucose + Amino Acids)             ▼ (Fatty Acids + Glycerol)\n' +
        '     [Villus Blood Capillaries]              [Central Lymph Lacteal]\n' +
        '               │                                       │\n' +
        '               ▼                                       ▼\n' +
        '    Hepatic Portal Vein ──▶ LIVER            Thoracic Duct ──▶ Bloodstream',
      description: 'Water-soluble nutrients route directly to the Liver via portal blood; lipids travel via lymphatic lacteals.',
    },
    workedExamples: [
      {
        problem: 'Trace the COMPLETE digestive journey of a roasted groundnut-and-yam meal (rich in Starch, Protein, and Oil) from mouth to ileum absorption.',
        steps: [
          '1) Mouth: Teeth grind yam + nuts; Salivary amylase starts breaking yam starch into maltose.',
          '2) Stomach: HCl softens tissues and activates Pepsin, breaking groundnut protein into polypeptides (starch digestion pauses due to pH 2!).',
          '3) Duodenum: Bile emulsifies groundnut oil into fine droplets; Pancreatic amylase finishes starch → maltose, Trypsin splits polypeptides → peptides, Lipase splits emulsified oil → fatty acids + glycerol.',
          '4) Ileum: Maltase gives Glucose; Peptidases give Amino Acids. Glucose + Amino Acids enter villus blood capillaries; Fatty acids + glycerol enter lacteals!',
        ],
        answer: 'Yam starch → Glucose (capillaries); Groundnut protein → Amino Acids (capillaries); Groundnut oil → Fatty Acids & Glycerol (lacteals).',
      },
      {
        problem: 'Why does Pepsin stop working completely once stomach food enters the Duodenum, whereas Trypsin takes over smoothly?',
        steps: [
          'Pepsin’s 3D active site is built strictly for strong stomach acid (pH ~1.5–2).',
          'Alkaline bile and pancreatic bicarbonate raise Duodenum pH to ~8, denaturing Pepsin while activating alkaline-loving Trypsin cleanly!',
        ],
        answer: 'Alkaline duodenal juices (pH ~8) deactivate acid-dependent Pepsin and provide the exact alkaline pH needed for Trypsin.',
      },
    ],
    keyPoints: [
      'Digestion combines mechanical chewing/churning with pH-specific chemical hydrolysis by enzymes.',
      'Mouth amylase starts starch digestion; Stomach HCl + Pepsin start protein digestion.',
      'Bile contains ZERO enzymes—it neutralizes acid and emulsifies fats so Lipase works fast.',
      'Final absorbable monomers: Glucose (carbs), Amino Acids (proteins), Fatty Acids + Glycerol (fats).',
      'Blood capillaries carry sugars/amino acids to the Liver; Lacteals carry lipids via lymph.',
    ],
    topicSummary:
      'Along the alimentary canal, coordinated pH zones and specific enzymes dismantle starches, proteins, and emulsified fats into monomers absorbed across intestinal villi.',
    practiceQuestions: [
      { question: 'What is the chemical end-product of complete digestion of: (a) Carbohydrates, (b) Proteins, (c) Fats?', answer: '(a) Monosaccharides (mainly Glucose); (b) Amino Acids; (c) Fatty Acids and Glycerol.', explanation: 'Only small monomers cross villus walls.' },
      { question: 'Why is it technically WRONG to say "Bile digests fats into fatty acids"?', answer: 'Because Bile contains NO digestive enzymes—it only physically emulsifies large fat drops into tiny droplets for Pancreatic Lipase to digest chemically.', explanation: 'Emulsification increases surface area without breaking ester bonds.' },
      { question: 'State two functions of Hydrochloric Acid (HCl) inside the human stomach.', answer: '1) Activates inactive Pepsinogen into active Pepsin (optimal acidic pH ~2); 2) Kills harmful swallowed bacteria.', explanation: 'Stomach mucus protects stomach walls from self-digestion.' },
      { question: 'Which tiny structures line the Ileum wall, and which specific nutrient group travels through their central Lacteals?', answer: 'Villi; Fatty Acids and Glycerol (lipids + fat-soluble vitamins) travel via central lymphatic Lacteals.', explanation: 'Water-soluble sugars and amino acids enter blood capillaries instead.' },
      { question: 'What happens to Salivary Amylase activity once swallowed yam reaches the stomach?', answer: 'Strong gastric HCl drops pH to ~2, denaturing Salivary Amylase until Pancreatic Amylase restarts starch breakdown in the Duodenum.', explanation: 'Amylase works near neutral-to-mildly alkaline pH.' },
      { question: 'Where in the digestive tract does most water reabsorption occur before faecal egestion?', answer: 'In the Large Intestine (Colon).', explanation: 'Prevents massive fluid loss in waste.' },
    ],
  },
  {
    id: 'sss-food-nut-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-food-nut',
    term: 'First Term',
    order: 5,
    title: 'Meal Planning for Family Groups',
    summary:
      'Core meal-planning principles (balance, seasonal cost, variety in colour/texture/flavour, prep time), reading daily food guides/food groups, and adapting nutritious Nigerian menus specifically for: Infants (weaning 6+ months), Toddlers, Adolescents, Pregnant & Lactating Mothers, Manual Workers vs Sedentary Staff, Elderly Adults, and Convalescents.',
    readMinutes: 17,
    notes: [],
    introduction:
      'You would NEVER serve identical plates of spicy peppered suya-and-yam to a toothless 8-month-old infant, a pregnant mother needing extra iron and folate, a heavy-lifting bricklayer burning 3,600 kcal/day, and an 80-year-old grandfather with chewing sensitivity! Thoughtful Meal Planning tailors macronutrients, micronutrients, portion sizes, spices, and texture precisely to each life stage—using affordable local seasonal foods!',
    definitions: [
      { term: 'Balanced Diet (Meal Planning)', meaning: 'Planning daily menus delivering ALL essential nutrients (Carbs, Protein, Healthy Fats, Vitamins, Minerals, Water, Fibre) in correct individual proportions with attractive colour, texture, and budget.' },
      { term: 'Weaning (Complementary Feeding)', meaning: 'Gradual transition starting around 6 months when breastmilk alone becomes insufficient—introducing smooth, nutrient-dense mashes (fortified pap, mashed banana, fish/egg/bean puree) alongside breastfeeding.' },
      { term: 'Adolescent Growth Spurt Needs', meaning: 'Peak teen demand for Protein (muscle growth), Calcium + Vitamin D (rapid bone mineralization), Iron (especially teen girls starting menstruation), and high energy!' },
      { term: 'Maternal / Lactating Requirements', meaning: 'Extra Folate (preventing neural-tube defects), Iron, Calcium, Protein, and ~300–500 extra kcal/day (plus abundant fluids during breastfeeding!).' },
      { term: 'Manual vs Sedentary Worker Energy', meaning: 'Heavy physical labourers (farmers, masons) require dense high-carbohydrate/fat energy meals, whereas desk-based sedentary adults need LOWER energy calories yet rich vitamins, fibre, and lean protein to avoid weight gain!' },
    ],
    formulas: [
      { label: '5-Factor Practical Meal Planning Filter', expression: 'WHO (Age/Health/Job?)  +  NUTRITION (All 6 classes?)  +  BUDGET (Seasonal foods!)  +  VARIETY (Colour/Texture/Cook Method!)  +  TIME/EQUIPMENT', notes: 'Avoid serving THREE yellow fried foods on one plate! Contrast steamed moi-moi + crispy grilled fish + bright sautéed greens!' },
      { label: 'Life-Stage Priority Nutrient Shortcuts', expression: '• Infant (6–12m): Soft puree, HBV protein, Iron, ZERO whole nuts/excess salt!\n• Teen Girl: Extra Iron + Vit C + Calcium + Protein\n• Pregnant Woman: Folate + Iron + Calcium + Protein\n• Elderly: Soft easy-chew, high-Fibre/Water, Calcium, Vitamin D, LESS salty fat!', notes: 'Memorize those four tailored adjustments—they appear in almost every WAEC Paper 1/2/3!' },
    ],
    sections: [
      {
        heading: 'Core Rules for Balanced, Economical & Attractive Menus',
        paragraphs: [
          'A truly balanced meal avoids repeating identical base ingredients across breakfast, lunch, and dinner (avoid yam porridge, fried yam, and pounded yam all on Tuesday!). Combine at least three diverse groups in each meal: a starchy staple (rice, yam, tuwo, plantain), a body-building HBV or combined plant protein (fish, egg, beans + crayfish), and brightly coloured vegetables/fruits supplying vitamins and roughage.',
          'Smart Nigerian cooks stretch family budgets cleanly without cutting nutrition: shop IN SEASON (cheap juicy mangoes, tomatoes, corn, and garden eggs at harvest peak!), replace expensive steak twice a week with affordable mackerel, eggs, dried crayfish, or rice-and-beans complementation, and cook multi-use batches thoughtfully to save cooking gas and time!',
        ],
      },
      {
        heading: 'Tailoring Menus Across Special Family & Vulnerable Groups',
        paragraphs: [
          'Infants & Toddlers: Exclusive breastmilk feeds babies safely 0–6 months; from 6 months introduce soft smooth fortified cereal + mashed boiled egg yolk, beans/fish puree—never whole round groundnuts (choking hazard!), hot chilli, or excess salt! Adolescents: Pack generous Calcium (milk, small soft-boned sardines), Iron + Vitamin C (ugwu, beans, citrus), and protein to fuel growth spurts and avoid anaemia.',
          'Pregnant & Lactating Mothers: Prioritize dark-green leafy Folate early in pregnancy, Iron for expanded blood volume, Calcium, and extra clean fluids while breastfeeding! Elderly & Convalescents: Metabolism slows while teeth and digestion grow delicate—cut tough gristle, heavy frying, and excess salt; focus on soft poached/steamed fish, vegetable soups, soft fruits, abundant fluids, and gentle fibre!',
        ],
      },
    ],
    typesList: [
      { name: 'Infants (6–24m) & Toddlers', description: 'Soft mashed nutrient-dense bites; frequent tiny meals; zero choking risks.', example: 'Enriched soy-pap + mashed egg yolk + soft ripe pawpaw.' },
      { name: 'Teens & Pregnant Mothers', description: 'Peak Calcium, Iron (+ Vit C), Folate, and high-quality protein demand.', example: 'Ofada rice, bean moi-moi, steamed mackerel, ugu-tomato stew, orange.' },
      { name: 'Elderly & Convalescents', description: 'Lower calories, easy chewing/digestion (steamed/poached), higher fibre & water.', example: 'Soft oatmeal, poached titus fish, soft mashed plantain + light okro soup.' },
    ],
    characteristics: [
      'Meals balance all nutrient groups while varying texture (crisp/soft), colour, and cooking style.',
      'Seasonal in-harvest Nigerian produce supplies maximum vitamins at the lowest market price.',
      'Heavy manual workers scale UP starchy carbs/fats; sedentary/elderly adults scale calories DOWN.',
      'Vulnerable groups (infants, pregnant women, sick/elderly) avoid harsh chilli, excess salt, and greasy fried food.',
    ],
    advantages: [
      'Prevents deficiency disorders (anaemia, rickets, neural-tube defects) across generations.',
      'Saves household money cleanly by buying seasonal staples and complementing plant proteins.',
      'Makes family mealtimes enjoyable and reduces food rejection by picky children or patients.',
    ],
    disadvantages: [
      'Cooking one heavy spicy fried meal for everyone underfeeds babies and strains elderly stomachs.',
      'Serving monotonous colours (e.g. beige yam + beige fish + beige pap) dulls appetite.',
      'Skipping breakfast lowers schoolchildren’s attention, blood glucose, and exam stamina.',
    ],
    table: {
      title: 'Special Family Group Meal Modification Matrix',
      headers: ['Family Group', 'Special Nutrient Priority', 'Foods / Methods to FAVOUR', 'Foods to LIMIT / AVOID'],
      rows: [
        ['Weaning Infant (7–12m)', 'Concentrated calories, Fe, Vit A/C, Protein', 'Enriched pap, mashed fish/egg, bean puree', 'Whole nuts, heavy pepper, excess salt/honey (<1 yr)'],
        ['Adolescent Teen', 'Protein, Calcium, Iron, high Energy', 'Milk/sardines, beans+rice, ugu, meat/eggs, fruit', 'Empty fizzy sodas, skipped breakfasts, junk pastries'],
        ['Pregnant / Lactating', 'Folate, Iron (+Vit C), Calcium, Fluids', 'Leafy greens, liver, beans, citrus, water/milk', 'Alcohol, unwashed raw salads, excess caffeine'],
        ['Manual Labourer', 'Very high Carbohydrates + Fats + Water', 'Pounded yam/eba, tuwo, beans, palm-oil soups, water', 'Tiny low-calorie snacks failing stamina needs'],
        ['Elderly Adult', 'Calcium, Vit D, Fibre, Water, easy Protein', 'Steamed fish, soft beans/pap, pawpaw, water', 'Tough fried meat, salty cubes, rich greasy pastry'],
      ],
    },
    diagram: {
      title: 'Balanced Plate & Seasonal Planning Decision Wheel',
      ascii:
        '       [1/2 Plate: Coloured Veg & Fruit]  ──▶ Vitamins, Minerals, Fibre\n' +
        '       [1/4 Plate: Whole Staples/Grains] ──▶ Energy Carbs (Yam/Ofada/Maize)\n' +
        '       [1/4 Plate: HBV / Paired Protein] ──▶ Fish, Egg, Beans, Meat + Water!',
      description: 'Visual plate partitioning adaptable effortlessly to teen, maternal, or elderly caloric needs.',
    },
    workedExamples: [
      {
        problem: 'Evaluate and fix this lunch planned for a frail 78-year-old convalescing grandmother: "Deep-fried crispy tough suya beef, spicy fried plantain dodo, plain boiled white rice, and chilled fizzy cola."',
        steps: [
          'Critique 1: Tough fried beef & heavy fried dodo strain weak teeth and sensitive digestion.',
          'Critique 2: Plain white rice + fizzy cola add empty refined calories with ZERO vegetables, fibre, or gentle vitamins—risking constipation!',
          'Upgrade: Replace with soft poached/steamed mackerel, smooth steamed vegetable/okro soup (with soft plantain/semo), soft ripe pawpaw dessert, and fresh clean water or warm tea!',
        ],
        answer: 'Replace fried meat/dodo/soda with tender steamed fish, soft fibre-rich greens/okro, ripe pawpaw, and clean water.',
      },
      {
        problem: 'Plan a budget-friendly balanced breakfast and lunch for a 15-year-old athlete using strictly affordable local Nigerian foods.',
        steps: [
          'Breakfast: Fortified hot corn pap enriched with soy/groundnut paste + 2 bean akara balls + fresh orange (carbs + complementary protein + Vit C!).',
          'Lunch: Ofada rice + stewed beans/moi-moi + small whole bony sardines/mackerel + sautéed ugu greens + sliced watermelon (energy + Calcium + Iron + hydration!).',
        ],
        answer: 'Breakfast: Enriched pap + akara + orange; Lunch: Ofada rice & beans + sardines + ugu greens + watermelon.',
      },
    ],
    keyPoints: [
      'Meal planning balances nutrition, individual age/activity/health, seasonal budget, and attractive colour/texture.',
      'Infants start smooth complementary mashes at ~6 months without added salt, harsh spice, or whole nuts.',
      'Adolescents & pregnant mothers need extra Iron (+ Vitamin C), Calcium, Folate, and Protein.',
      'Manual workers need extra caloric staples; sedentary & elderly adults need lighter calories rich in fibre & nutrients.',
      'Vary cooking methods (steaming, grilling, baking, light stewing) instead of deep-frying every course.',
    ],
    topicSummary:
      'Effective family meal planning adapts seasonal Nigerian foods—varying colour, texture, energy density, and key micronutrients—to fit infants, teens, expectant mothers, manual workers, and elders.',
    practiceQuestions: [
      { question: 'Why should fried eggs, fried plantain, and fried puff-puff NEVER appear together on one menu?', answer: 'It lacks variety in colour, texture, and cooking method while overloading the meal with fat.', explanation: 'Good menus contrast crisp, soft, moist, and varied cookery methods.' },
      { question: 'Which three micronutrients deserve top priority when planning menus for a pregnant woman?', answer: 'Folate (Vitamin B₉), Iron (paired with Vitamin C), and Calcium (plus adequate Vitamin D/Protein).', explanation: 'Prevents maternal anaemia, bone loss, and neural-tube defects.' },
      { question: 'Name two common foods strictly avoided in an 8-month-old baby’s weaning bowl and explain why.', answer: '1) Whole roasted groundnuts (severe airway choking hazard); 2) Heavy salt/Bouillon seasoning or hot pepper (strains immature infant kidneys and tender gut).', explanation: 'Always serve smooth unsalted purees.' },
      { question: 'How does the daily meal requirement of a bricklayer differ from an office typist of the same age?', answer: 'The bricklayer requires substantially higher Carbohydrate and Fat calories to fuel heavy physical labour plus extra fluids/salts, whereas the typist needs moderate/lower calories rich in fibre & vitamins.', explanation: 'Energy demand scales with physical activity.' },
      { question: 'Why are whole soft-boned tinned sardines or dried crayfish ideal for budget teen & elderly diets?', answer: 'They deliver high biological value Protein alongside abundant Calcium and Phosphorus at low cost.', explanation: 'Chewing soft bones supplies bone minerals cheaply.' },
      { question: 'Give three practical ways to cut family food bills without dropping nutritional quality.', answer: 'Buy fruits/vegetables strictly in peak harvest season, replace expensive meat portions with beans+cereal complementation or eggs/mackerel, and eliminate plate leftovers/spoilage.', explanation: 'Smart purchasing preserves nutrition cleanly.' },
    ],
  },
  {
    id: 'sss-food-nut-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-food-nut',
    term: 'First Term',
    order: 6,
    title: 'Kitchen Design, Equipment & Safety',
    summary:
      'Ergonomic kitchen layouts (L-shape, U-shape, Galley, Island) anchored by the 3-point Work Triangle (Sink–Cooker–Fridge), lighting/ventilation & non-slip flooring, selecting/caring for large appliances, mechanical gadgets, and cookware (stainless steel, cast iron, aluminium, non-stick PTFE), plus gas/electrical/knife/fire safety & kitchen first aid.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Have you ever cooked in a cramped dark kitchen where the refrigerator sits in another room, hot grease splatters onto slippery ceramic tiles, and knives rattle loose in a messy drawer? A well-planned kitchen transforms cooking from an exhausting obstacle course into smooth, injury-free precision—linking your Fridge (Storage), Sink (Prep), and Cooker (Heat) inside a short effortless Work Triangle backed by smart equipment care and strict fire safety!',
    definitions: [
      { term: 'Kitchen Work Triangle', meaning: 'Ergonomic triangular workflow connecting the THREE busiest centres—Refrigerator/Store, Sink (Washing/Prep), and Cooker/Oven—with total walking perimeter ideally ~4 to 7 metres and ZERO through-traffic cutting across it!' },
      { term: 'Kitchen Layouts (U, L, Galley, Single-Wall)', meaning: 'Counter plans matching room shape: U-shape (three continuous walls—most step-saving!), L-shape (two adjoining walls—great for family rooms), Galley/Corridor (two facing walls), and Single-Wall (compact apartments).' },
      { term: 'Cookware Materials (Steel, Iron, Aluminium, Non-Stick)', meaning: 'Stainless steel (durable, non-reactive yet needs thick copper/alu base); Aluminium (fast cheap heat yet pits with salty/acid tomatoes); Cast iron (heavy slow heat retention; seasons with oil); Non-stick PTFE (low-fat gliding; NEVER use metal forks!).' },
      { term: 'Safety Triangle & Grease Fire Rule', meaning: 'Fire needs Fuel + Oxygen + Heat; NEVER pour WATER on burning hot frying oil (explodes into steam fireballs!)—smother cleanly with a tight metal lid, fire blanket, or baking soda/Class F extinguisher!' },
      { term: 'Mechanical vs Small Electrical Appliances', meaning: 'Manual tools (grater, mortar/pestle, whisk, chef’s knife) vs powered helpers (blender, food processor, microwave, electric kettle—requiring dry hands and intact earthed 3-pin plugs!).' },
    ],
    formulas: [
      { label: 'Work Triangle Walk & Counter Height Standard', expression: 'Triangle Sides (Fridge ↔ Sink ↔ Cooker): Sum ideally 4.0 m to 7.0 m (no leg <1.2 m or >2.7 m)\nStandard Worktop Height ≈ 850–900 mm (just below standing cook’s bent elbow!)', notes: 'Position the Sink below a window for natural daylight/air and keep the Cooker away from flapping window curtains!' },
      { label: 'Grease / Oil Pan Fire Emergency Sequence', expression: '1) TURN OFF Gas/Power Heat Source Safely!   2) SLIDE Tight Metal Pot Lid or Damp (NOT dripping!) Fire Blanket over Flame!\nNEVER POUR WATER ON BURNING OIL!   NEVER CARRY A BLAZING PAN OUTSIDE!', notes: 'Water sinks instantly below hot oil, flashes violently into steam, and blasts blazing oil droplets across the kitchen!' },
    ],
    sections: [
      {
        heading: 'Smart Kitchen Layouts, Ventilation, and Flooring Selection',
        paragraphs: [
          'Good kitchen architecture puts safety FIRST: install matte anti-slip quarry or textured porcelain floor tiles (NEVER glossy marble that turns into an ice rink from one dropped spoon of water!), bright glare-free ceiling lighting over prep counters, cross-ventilation windows or an extractor hood above the stove to pull smoky oil fumes out, and washable tiled splashbacks behind sinks and cookers.',
          'Keep your Work Triangle tight and unobstructed: carry vegetables from Fridge/Store → Sink (wash & peel!) → Worktop/Chopping Board → Cooker → Serving counter in one smooth forward sequence—without crossing family dining traffic or tripping over a low gas cylinder! Place LPG gas cylinders securely outdoors in a ventilated shaded cage piped neatly inside, or check rubber hoses regularly with soapy water bubbles (NEVER use a match to hunt gas leaks!).',
        ],
      },
      {
        heading: 'Choosing, Caring for Cookware & Everyday Workshop Safety',
        paragraphs: [
          'Match pot metals wisely: thick-bottomed Stainless Steel stays rustproof and non-reactive for sour tomato/citrus stews; heavy Cast Iron sears evenly and even boosts dietary iron slightly when oiled dry (never leave iron soaking wet or it rusts!); lightweight Aluminium heats fast yet avoid storing acidic tomato stew inside uncoated aluminium pots overnight! Protect Non-stick PTFE pans strictly with wooden or silicone spatulas and soft sponges.',
          'Enforce four ironclad safety habits every class: 1) Turn ALL pan handles INWARD over the counter (never jutting into walkways where toddlers or elbows knock boiling oil!); 2) Keep chef’s knives razor-sharp (dull blades slip unpredictably!) and wash them individually—NEVER dump sharp knives invisibly inside soapy sink water!; 3) Wipe spills instantly and unplug electrical blenders with bone-dry hands; 4) Lift pot lids away from your face so rising steam vents safely outward.',
        ],
      },
    ],
    typesList: [
      { name: 'U-Shaped & L-Shaped Kitchens', description: 'Three or two adjoining counters framing compact interference-free work triangles.', example: 'Most efficient family layout for 1–2 cooks.' },
      { name: 'Cookware Alloys & Care', description: 'Stainless (non-reactive), Aluminium (fast heat, pits with acid), Non-stick (no metal tools!).', example: 'Sandwich copper-bottom steel pot avoids scorching egusi!' },
      { name: 'Fire & First-Aid Kits', description: 'Fire blanket, dry powder/CO₂/Class F extinguisher, burn cooling water, sterile bandages.', example: 'Cool minor steam burns under cool running tap water 15 min!' },
    ],
    characteristics: [
      'Work Triangle links Fridge, Sink, and Cooker along unobstructed ~4–7 m total path.',
      'Matte textured floors and exhaust ventilation prevent slips and grease buildup.',
      'Sharp knives washed separately in plain sight are safer than dull hidden blades.',
      'LPG gas checks ALWAYS use soapy water bubbles—never open candle/lighter flames.',
    ],
    advantages: [
      'Ergonomic counter order slashes cooking fatigue and walking steps by nearly half.',
      'Proper tool selection & dry care extend expensive blenders, ovens, and non-stick pans by years.',
      'Strict lid-smothering and inward handle rules prevent catastrophic home burns.',
    ],
    disadvantages: [
      'Placing cookers right beneath blowing window curtains or next to low fridges spikes fire & power bills.',
      'Glossy wet floor tiles cause severe back/hip falls carrying boiling pots.',
      'Scrubbing non-stick pans with steel wool flakes damaged PTFE coating into food.',
    ],
    table: {
      title: 'Common Kitchen Cookware Materials Comparison',
      headers: ['Material', 'Heat Conduction', 'Strength', 'Key Limitation / Care Rule'],
      rows: [
        ['Aluminium', 'Very fast & even', 'Light, inexpensive', 'Reacts with acids/alkalis; never store tomato stew inside!'],
        ['Stainless Steel (Clad)', 'Slow alone (needs thick alu/copper base)', 'Strong, shiny, 100% non-reactive', 'Never heat dry empty; buy clad bottoms to avoid hotspots'],
        ['Cast Iron', 'Slow heat-up, holds intense steady heat', 'Ultra-durable, natural non-stick season', 'Heavy; must dry & oil lightly after washing to prevent rust'],
        ['Non-Stick (PTFE)', 'Fast (usually on aluminium core)', 'Needs tiny oil, super easy clean', 'ONLY wooden/silicone spoons; avoid overheating empty!'],
      ],
    },
    diagram: {
      title: 'Ergonomic U-Shaped Kitchen Work Triangle',
      ascii:
        '            ┌──── [ WINDOW + SINK ] ────┐\n' +
        '            │       (Prep / Wash)       │\n' +
        '            │          /     \\          │\n' +
        '      [FRIDGE] ◀──────/───────\\──────▶ [COOKER]\n' +
        '       (Store)        (4–7 m!)          (Heat)',
      description: 'Short unobstructed triangle connecting Storage, Sink Prep, and Cooking Centres.',
    },
    workedExamples: [
      {
        problem: 'A sudden flare-up ignites hot vegetable oil inside a frying pan on a gas stove. List the exact 3-step SAFE response and name TWO dangerous actions to forbid.',
        steps: [
          'Safe Step 1: Turn the gas knob OFF immediately if safely reachable.',
          'Safe Step 2: Slide a tight flat metal lid (or pan cover/fire blanket) horizontally straight across the pan rim to cut off oxygen!',
          'Safe Step 3: Leave covered until completely cool—do NOT lift lid early to peek!',
          'FORBIDDEN: 1) NEVER pour water on oil fire (causes violent steam fireball!); 2) NEVER lift and carry a flaming pan across the room!',
        ],
        answer: 'Gas off → smother horizontally with tight metal lid/fire blanket → leave cool; NEVER add water or run with burning pan.',
      },
      {
        problem: 'You smell faint rotten-egg LPG odour near the kitchen gas regulator. Explain the exact safe leak check and corrective drill.',
        steps: [
          'Immediately open ALL windows and doors wide, extinguish flames, and DO NOT switch electrical lights or phones on/off inside the room (sparks ignite gas!).',
          'Shut cylinder valve clockwise off.',
          'Once aired out, brush thick SOAPY WATER onto hose clamps/valve and open briefly: expanding bubbles pinpoint leaks safely without flame!',
        ],
        answer: 'Ventilate without touching switches, close valve, and test joints strictly with soapy water bubbles.',
      },
    ],
    keyPoints: [
      'Design kitchens around an unobstructed Work Triangle (Storage–Sink–Cooker, 4–7 m perimeter).',
      'Use matte non-slip tiles, bright counter light, good cross-ventilation, and inward-turned pan handles.',
      'NEVER throw water on burning oil—cut heat and smother oxygen with a flat metal lid or fire blanket.',
      'Protect non-stick cookware with wood/silicone tools; never store acidic food inside bare aluminium.',
      'Wash sharp knives one by one visibly—never drop them submerged inside soapy dishwater.',
    ],
    topicSummary:
      'Safe, efficient kitchens combine ergonomic Work Triangle layouts, durable non-slip surfaces, properly cared-for cookware alloys, and disciplined electrical, gas, knife, and grease-fire protocols.',
    practiceQuestions: [
      { question: 'Name the three focal stations forming the Kitchen Work Triangle.', answer: 'Refrigerator/Food Store, Sink (Prep/Clean), and Cooker/Oven.', explanation: 'Keeps walking distance short and logical.' },
      { question: 'Why is throwing a bucket of water onto a burning pot of palm oil extremely dangerous?', answer: 'Water sinks beneath hotter oil, instantly boils into expanding steam, and blasts blazing oil spray across the room and cook.', explanation: 'Always cut oxygen using a tight metal lid or fire blanket.' },
      { question: 'Why should leftover sour tomato stew NEVER be stored overnight inside an uncoated aluminium pot?', answer: 'Food acids slowly corrode/pit aluminium, imparting a metallic taste and unwanted aluminium salts into the stew.', explanation: 'Transfer cooked stews to glass, enamel, or stainless steel bowls.' },
      { question: 'State two essential safety rules regarding kitchen knives during prep and washing up.', answer: '1) Keep blades sharp (dull knives slip easily); 2) Always wash knives individually—never leave them hidden at the bottom of a soapy sink!', explanation: 'Protects fingers during clean-up.' },
      { question: 'Why is a U-shaped kitchen widely regarded as the most efficient layout for a single cook?', answer: 'Three continuous work walls pack Sink, Fridge, and Cooker tightly within short arm’s reach with zero cross-traffic.', explanation: 'Minimizes wasted steps.' },
      { question: 'What is the proper first-aid action immediately after splashing boiling water onto a hand?', answer: 'Hold the burned skin under cool (not ice-cold!) running tap water for at least 15–20 minutes, remove tight rings gently before swelling, and never pop blisters or apply butter/toothpaste!', explanation: 'Butter traps heat inside tissues.' },
    ],
  },
  {
    id: 'sss-food-nut-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-food-nut',
    term: 'First Term',
    order: 7,
    title: 'Food Hygiene & HACCP Basics',
    summary:
      'Food spoilage vs Food Poisoning (bacterial Salmonella, Staphylococcus aureus, Clostridium botulinum, mycotoxin Aflatoxin in damp grains/nuts), the 4Cs of Kitchen Hygiene (Cleaning, Cooking, Chilling, Cross-contamination prevention), FATTOM bacterial Danger Zone (5 °C–63 °C), personal handler hygiene, and the 7 steps of industrial/catering HACCP.',
    readMinutes: 16,
    notes: [],
    introduction:
      'A spotless restaurant kitchen can STILL send fifty wedding guests straight to hospital with cramps and vomiting if boiled chicken cooled slowly on a warm counter for five hours! Bacteria like Salmonella and Staphylococcus double every 20 minutes inside the lukewarm "Danger Zone" (5 °C–63 °C)—and invisible fungal Aflatoxins silently poison damp stored maize and groundnuts! Food Hygiene & HACCP replace guesswork with scientific Hazard Analysis and Critical Control Points!',
    definitions: [
      { term: 'Food Spoilage vs Food Poisoning', meaning: 'Spoilage causes obvious rotten smell/slime/mould warning you NOT to eat it; Food Poisoning is often INVISIBLE/TASTELESS—caused by harmful pathogens (Salmonella, E. coli) or bacterial toxins inside seemingly normal food!' },
      { term: 'Bacterial Danger Zone (5 °C – 63 °C)', meaning: 'Temperature band where food-poisoning bacteria multiply explosively! Safe cold fridges stay ≤4 °C, deep freezers ≤−18 °C, and hot cooking/holding reaches ≥75 °C core!' },
      { term: 'Cross-Contamination', meaning: 'Transferring dangerous microbes from RAW meat, unwashed hands, dirty dishcloths, or pests onto ready-to-eat salads/cooked dishes—stopped cleanly with colour-coded boards (Red raw meat / Green veg)!' },
      { term: 'Aflatoxin (Mould Mycotoxin)', meaning: 'Deadly liver-damaging toxin produced by Aspergillus flavus mould on poorly dried damp maize, groundnuts, and melon seeds—NOT destroyed by normal boiling!' },
      { term: 'HACCP (Hazard Analysis & Critical Control Points)', meaning: 'Preventive 7-principle food-safety management system identifying exact cooking, cooling, and hygiene checkpoints ("CCPs") where food hazards MUST be controlled before illness happens.' },
    ],
    formulas: [
      { label: 'FATTOM — Six Conditions Fueling Bacterial Growth', expression: 'Food (high protein!) + Acidity (neutral) + Time (>2 hrs out!) + Temperature (5–63 °C) + Oxygen + Moisture', notes: 'Wait: Which two FATTOM levers does every home cook control instantly? TIME and TEMPERATURE (cook ≥75 °C, chill fast ≤4 °C)!' },
      { label: 'Temperature Zones to Memorize Cold', expression: 'Freezer (Dormant): ≤ -18 °C   |   Fridge (Slow): 0 to 4 °C   |   DANGER ZONE: 5 °C to 63 °C   |   Kill Core Temp: ≥ 75 °C!', notes: 'Note: Freezing at −18 °C stops bacteria multiplying—it does NOT kill them! Thawed meat MUST cook thoroughly right away!' },
    ],
    sections: [
      {
        heading: 'Dangerous Pathogens, Toxins & Preventing Cross-Contamination',
        paragraphs: [
          'Know the big four food hazards: 1) Salmonella (raw poultry, cracked eggs, unpasteurized milk—causes fever & diarrhoea; killed by cooking core ≥75 °C!); 2) Staphylococcus aureus (lives inside human nostrils, skin boils, coughs! Produces a HEAT-STABLE toxin if handlers touch cooked rice/salad bare-handed without washing or covering cuts with waterproof blue plasters!); 3) Clostridium botulinum (anaerobic spores inside dented/bulging canned foods producing lethal nerve toxin!); 4) Aflatoxin (mouldy groundnuts/maize—discard wrinkled mouldy nuts completely instead of washing and roasting them!).',
          'Stop Cross-Contamination rigidly inside fridges and prep areas: NEVER store dripping raw meat or raw fish on top shelves above cooked stews or salads—lock raw proteins cleanly at the BOTTOM of the fridge inside sealed tubs! Keep separate knives and colour-coded chopping boards strictly for raw meat vs ready-to-eat tomatoes/salads, and wear clean aprons, hairnets, trimmed clean nails, and zero dangling jewellery while cooking.',
        ],
      },
      {
        heading: 'Applying the 7 HACCP Principles in Home & Catering Kitchens',
        paragraphs: [
          'Instead of testing finished wedding rice in a lab AFTER guests eat it, HACCP builds safety right into every kitchen step: 1) Conduct a Hazard Analysis (e.g., raw chicken carries Salmonella); 2) Pinpoint Critical Control Points — CCPs (receiving temperature, cooking core ≥75 °C, rapid chilling); 3) Set strict Critical Limits (chicken core MUST hit ≥75 °C; fridge MUST read ≤4 °C).',
          'Finish with active oversight: 4) Monitor CCPs using sanitized probe thermometers & timers; 5) Establish Corrective Actions (if lukewarm rice sat 4 hours at 35 °C, THROW IT OUT—never re-fry to mask hazards!); 6) Verify system records regularly; 7) Maintain clean daily temperature logs! Mastering those 7 principles prepares students straight for modern hotel & catering certification.',
        ],
      },
    ],
    typesList: [
      { name: 'Infectious Bacteria (Salmonella / E. coli)', description: 'Live bacteria multiply in gut; killed by thorough ≥75 °C cooking.', example: 'Raw poultry juices dripping onto coleslaw.' },
      { name: 'Toxin Producers (Staph / Botulinum / Aflatoxin)', description: 'Leave heat-resistant chemical toxins that normal reheating may NOT destroy!', example: 'Bulging tin cans or damp mouldy groundnuts.' },
      { name: '4Cs Hygiene Shield', description: 'Cleaning, Cooking (≥75 °C), Chilling (≤4 °C), Cross-contamination stop.', example: 'Separate chopping boards + fridge bottom shelf for raw meat.' },
    ],
    characteristics: [
      'Food-poisoning food often smells, looks, and tastes completely normal—never rely on sniffing alone!',
      'Bacteria reproduce fastest between 5 °C and 63 °C (tropical room temp 28–35 °C sits dead centre!).',
      'Freezing at −18 °C pauses bacteria cleanly without killing them; heat ≥75 °C destroys live cells.',
      'Waterproof brightly coloured (blue) plasters protect food from Staphylococcus cuts.',
    ],
    advantages: [
      'Proactive HACCP stops mass food poisoning before serving large school or party crowds.',
      'Colour-coded chopping boards and sealed bottom fridge storage eliminate cross-contamination.',
      'Inspecting dry grains prevents silent liver damage from heat-resistant Aflatoxins.',
    ],
    disadvantages: [
      'Leaving big deep pots of hot soup at room temperature overnight keeps the core in the Danger Zone for 6+ hours!',
      'Reheating Staph-contaminated jollof rice kills bacteria yet leaves their heat-stable vomiting toxin active!',
      'Using worn wooden dishcloths spreads millions of microbes across clean plates.',
    ],
    table: {
      title: 'The 7 HACCP Principles Applied to Cooking Chicken Stew',
      headers: ['HACCP Step', 'Core Action', 'Practical Example for Chicken Stew'],
      rows: [
        ['1. Hazard Analysis', 'Spot biological/chemical/physical risks', 'Raw chicken may carry Salmonella; bone splinters'],
        ['2. Identify CCP', 'Step where hazard MUST be eliminated', 'Cooking / boiling stage & cooling stage'],
        ['3. Critical Limits', 'Measurable pass/fail thresholds', 'Core temp ≥ 75 °C; chill below 5 °C within 90 min'],
        ['4. Monitoring', 'Measure & watch limits actively', 'Check meat core with clean food thermometer; clear juices'],
        ['5. Corrective Action', 'Fix immediately if limit fails', 'Continue simmering until ≥ 75 °C; discard if left out >2–4h'],
        ['6–7. Verification & Logs', 'Review & record compliance', 'Daily fridge temp logbook & thermometer calibration'],
      ],
    },
    diagram: {
      title: 'Food Safety Thermometer Zone Ladder',
      ascii:
        '  ≥ 75 °C  ══▶ SAFE COOKING CORE (Kills Salmonella/E. coli!)\n' +
        '  63 °C    ─── Hot-Hold Lower Limit\n' +
        '  5–63 °C  ░░░ DANGER ZONE! (Double every 20 min — limit <2 hrs!)\n' +
        '  0–4 °C   ─── Safe Chilled Fridge (Raw meat strictly on BOTTOM shelf!)\n' +
        ' ≤ -18 °C  ══▶ Frozen Storage (Dormant only — NOT killed!)',
      description: 'Thermal boundaries separating safe cold/hot zones from rapid bacterial Danger Zone growth.',
    },
    workedExamples: [
      {
        problem: 'A caterer cooks 50 litres of rich beef egusi soup in one giant deep pot at 10 p.m., switches off the burner, puts the lid on, and leaves the whole pot on the warm kitchen floor until 7 a.m. the next morning before cramming it straight into the fridge. Explain why reheating it once at 12 noon can STILL poison guests!',
        steps: [
          'A giant deep pot takes 6–8 hours to cool down through the 5 °C–63 °C Danger Zone at Nigerian night temperatures!',
          'Spores of Clostridium perfringens or Staph toxins multiply explosively inside the warm anaerobic pot overnight.',
          'Even if noon boiling kills live cells, HEAT-STABLE toxins (like Staph enterotoxin) remain deadly!',
          'Correct Safe Habit: Ladle hot soup into shallow stainless pans over ice-water baths first so it cools swiftly under 5 °C within 90 minutes before refrigerating!',
        ],
        answer: 'Overnight room-temp cooling grew heat-stable toxins in the Danger Zone; ALWAYS cool rapidly in shallow pans before chilling.',
      },
      {
        problem: 'Which shopping item inside a market crate MUST be discarded immediately unopened: (a) slightly bruised ripe mango, or (b) visibly swollen/bulging dented tinned tomato/sardine can?',
        steps: [
          '(b) A bulging tin shows internal gas produced by dangerous anaerobic Clostridium botulinum or spoilage microbes—its botulinum neurotoxin is fatal even in tiny doses!',
        ],
        answer: '(b) Discard swollen/bulging tin cans immediately without tasting.',
      },
    ],
    keyPoints: [
      'Never judge food safety by smell alone—pathogenic bacteria often leave taste and odour unchanged.',
      'Keep cold food ≤4 °C, frozen ≤−18 °C, hot food ≥63 °C, and cook meats ≥75 °C core (avoid 5–63 °C Danger Zone!).',
      'Prevent cross-contamination: separate raw/cooked boards & store raw meat on BOTTOM fridge shelves.',
      'Discard mouldy groundnuts/maize (Aflatoxin) and bulging cans (Botulinum)—neither washes/boils safe!',
      'HACCP controls hazards proactively at Critical Control Points via limits, monitoring, and corrective rules.',
    ],
    topicSummary:
      'Clean food handling, strict 5–63 °C Danger Zone control, cross-contamination barriers, mycotoxin/can vigilance, and 7-step HACCP systems keep meals completely safe from farm to fork.',
    practiceQuestions: [
      { question: 'What is the exact temperature range of the bacterial Danger Zone in degrees Celsius?', answer: '5 °C to 63 °C (where harmful bacteria double roughly every 20 minutes).', explanation: 'Chilling below 5 °C or heating above 63 °C slows/kills pathogens.' },
      { question: 'Where inside a domestic refrigerator should raw chicken and raw fish ALWAYS be stored, and why?', answer: 'Strictly inside sealed containers on the BOTTOM shelf, so raw meat blood/juices can never drip down onto cooked foods or salads.', explanation: 'Prevents fatal cross-contamination.' },
      { question: 'Why is picking off visible green mould from damp stored groundnuts before roasting NOT completely safe?', answer: 'Aspergillus moulds produce deep heat-stable Aflatoxin mycotoxins inside the nut that normal roasting/boiling fails to destroy.', explanation: 'Discard damp mouldy grains/groundnuts completely.' },
      { question: 'Why do commercial catering kitchens mandate bright BLUE waterproof plasters for hand cuts?', answer: 'Waterproof barrier blocks Staphylococcus aureus from leaking into food, and bright blue stands out immediately if a plaster drops off!', explanation: 'No natural food is bright blue.' },
      { question: 'In HACCP terminology, define a Critical Control Point (CCP) and give one example.', answer: 'A specific processing step where control is essential to prevent, eliminate, or reduce a food hazard safely—e.g. cooking poultry to ≥75 °C core temperature.', explanation: 'Without passing the CCP, unsafe food reaches plates.' },
      { question: 'Explain the danger of thawing frozen beef on a sunny kitchen table for 6 hours instead of inside the refrigerator.', answer: 'The outer surface warms rapidly into the Danger Zone (5–63 °C) for hours while the frozen centre melts slowly, multiplying surface bacteria massively.', explanation: 'Always thaw overnight inside a bottom fridge tray.' },
    ],
  },
  {
    id: 'sss-food-nut-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-food-nut',
    term: 'First Term',
    order: 8,
    title: 'First Term Nutrition Practical',
    summary:
      'Complete WAEC Paper III Food & Nutrition practical workflow: writing crisp Time-Plans (Order of Work, Dish List, Shopping/Equipment List), cooking a balanced low-cost Nigerian meal on a 2-to-3-hour exam clock, smart garnishing & table presentation, cleaning as you go, and Term 1 nutrient synthesis.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Theory marks alone never earn an A1 in Food & Nutrition—Paper III walks you straight into the test kitchen with a timed Practical Exam! Success under exam conditions depends 50% on sharp culinary skill and 50% on bulletproof planning BEFORE lighting a single burner: drafting a logical Shopping List, organizing an Order of Work ("Time-Plan") that bakes slow dishes first and cleans pots between steps, and plating balanced vibrant nutrition neatly on time!',
    definitions: [
      { term: 'Practical Time-Plan (Order of Work)', meaning: 'Minute-by-minute schedule prepared ahead of exam cooking listing Tasks in exact chronological order, starting with items needing longest cooking/setting/chilling first!' },
      { term: 'Shopping List & Ingredient Breakdown', meaning: 'Categorized market breakdown grouping Total Quantities needed across ALL chosen dishes (Proteins, Dry Stores, Fresh Veg/Fruit, Dairy/Oils) so zero single item is forgotten or double-bought.' },
      { term: 'Mise en Place (Prep Before Heat)', meaning: 'French culinary rule meaning "everything in its place": weighing flour, washing/chopping greens, greasing tins, and gathering bowls cleanly BEFORE turning on ovens or gas!' },
      { term: 'Garnish vs Decoration', meaning: 'Garnish enhances SAVOURY dishes with edible matching fresh accents (e.g., tomato roses, lemon wedges, cucumber fans, chopped spring onions); Decoration finishes SWEET cakes/desserts cleanly (piped icing, fruit glaze).' },
      { term: 'Dovetailing (Parallel Cooking)', meaning: 'Smart time-saving technique running slow passive tasks (e.g., steaming moi-moi or chilling fruit salad) simultaneously while preparing quick active dishes (e.g., pan-searing fish or mixing dough!).' },
    ],
    formulas: [
      { label: 'Practical Exam Priority Sequence Rule', expression: '1) Dishes needing CHILLING/SETTING first (jelly, custard, cold salad) OR LONGEST BAKING/STEAMING (cake, moi-moi)!\n2) Medium Starchy/Stew dishes!\n3) Quick Pan-Fry / Delicate Greens / Fresh Garnish LAST (preserves Vitamin C + crisp colour!)\n4) Constant Wash-Up & Wipe-Down between EVERY stage!', notes: 'Cooking green ugu leaves or frying crisp akara 90 minutes early leaves them soggy, lukewarm, and vitamin-depleted!' },
      { label: 'Balanced Practical Exam Trio Check', expression: '[Energy Staple + HBV/Complement Protein + Cooked Veg/Vitamin Soup]  +  [Fresh Vitamin C Fruit Drink/Dessert]', notes: 'Verify every dish directly answers the exact prompt (e.g. for an Adolescent, Lactating Mother, or Budget Family)!' },
    ],
    sections: [
      {
        heading: 'Drafting a Foolproof Time-Plan, Shopping List & Mise en Place',
        paragraphs: [
          'Paper III Planning Session usually runs a week before practical cooking: read your question carefully—notice WHO you are cooking for (e.g., a pregnant teacher, a manual worker, or a packed school lunch)! Select two or three complementary dishes showcasing varied skills (steaming + baking + fresh fruit prep beats three boiled items!), calculate EVERY total ingredient weight cleanly onto your consolidated Shopping List (combining say 2 eggs for moi-moi + 2 eggs for cake = 4 eggs total!), and verify cookware/utensils.',
          'Build your Order of Work chronologically in crisp 15-minute blocks: open with personal prep & preheating (wash hands, apron on, heat oven/steamer, set fridge chillers), immediately start your slowest steamed/baked dish, then **dovetail** washing vegetables, seasoning proteins, and making fresh juice while the oven or steamer works quietly!',
        ],
      },
      {
        heading: 'Kitchen Execution, Serving Presentation & First Term Synthesis',
        paragraphs: [
          'Practical examiners award massive marks for hygienic method and table manners even BEFORE tasting! Practice "Clean As You Go": keep a tray for vegetable peelings (no messy sink clogs!), wipe spills straight away, taste stews strictly with a clean tasting spoon (NEVER lick and re-dip the stirring ladle!), and use pot holders—not greasy aprons—for hot oven trays.',
          'Serve hot dishes piping hot on warmed plates and cold fruit salads crisp and chilled! Keep garnishes 100% edible, neatly proportioned, and matching the meal’s flavour—and remember all Term 1 science as you plate: pairing Ofada rice + bean moi-moi + steamed mackerel + light ugu-tomato soup + fresh orange-pineapple zobo delivers complete amino acids, Calcium, Vitamin A (palm oil), Vitamin C-boosted Iron, clean Dietary Fibre, and hydration in one glowing distinction-grade spread!',
        ],
      },
    ],
    typesList: [
      { name: 'Planning Paper (Written Prep)', description: 'Reasons for Dish Choice + Consolidated Shopping List + Equipment + Time-Plan.', example: 'Links dishes directly to the target family group’s nutrient needs.' },
      { name: 'Active Kitchen Practical (Execution)', description: 'Hygiene, accurate weighing, dovetailed cooking order, heat control, zero waste.', example: 'Washing up soiled bowls while moi-moi steams cleanly.' },
      { name: 'Table Setting & Evaluation', description: 'Clean pressed tablecloth, logical cutlery placement, balanced garnish, hot/cold temp.', example: 'Knife blade inward right; fork left; soup spoon outer right!' },
    ],
    characteristics: [
      'Shopping Lists sum identical ingredients across all dishes into one clean buy list.',
      'Slow-cooking/chilling dishes always launch first in the Time-Plan; crisp greens & garnishes finish last.',
      'Table cutlery aligns neatly ~25 mm from edge: fork LEFT, knife (blade inward) RIGHT.',
      'Garnishes must ALWAYS be edible, fresh, and appropriate to savoury food (decorations for sweet!).',
    ],
    advantages: [
      'Solid Time-Plans banish kitchen panic and ensure ALL courses finish hot together on time.',
      'Dovetailing active prep with passive oven baking/steaming cuts idle waiting cleanly.',
      'Clean-as-you-go discipline guarantees hygienic work surfaces throughout the practical.',
    ],
    disadvantages: [
      'Starting slow cakes or moi-moi too late leaves examiners waiting over raw batter!',
      'Using bare dirty stirring spoons for repeated tasting costs immediate hygiene penalties.',
      'Overloading plates with inedible plastic or wilted giant garnishes drops presentation scores.',
    ],
    table: {
      title: '2.5-Hour Practical Exam Chronological Blueprint',
      headers: ['Time Block', 'Action Priority', 'Skills & Hygiene Target'],
      rows: [
        ['0:00 – 0:15', 'Apron, wash hands, gather ingredients (Mise en place), heat steamer/oven', 'Zero trips missing salt or tin foil mid-cook'],
        ['0:15 – 0:55', 'Launch slowest dish first (e.g. blend & wrap/tin moi-moi or bake cake); chill fruit drink', 'Accurate measuring & heat setup'],
        ['0:55 – 1:40', 'Dovetail: cook main rice/staple, season & grill/poach fish, wash mixing bowls!', 'Clean-as-you-go keeps counter spotless'],
        ['1:40 – 2:10', 'Wilt fresh greens briefly (<4 min), carve tidy garnishes, lay crisp table setting', 'Maximum Vitamin C & crisp bright green preserved'],
        ['2:10 – 2:30', 'Plate hot dishes neatly, serve balanced tray at exact bell, final tidy sink check', 'Piping hot savoury + crisp cold drink'],
      ],
    },
    diagram: {
      title: 'Standard 1-Person Practical Cover Table Setting',
      ascii:
        '            [Water Glass]   (Sweet Spoon / Fork above plate)\n' +
        '     [Napkin] [Dinner Fork]  [  MAIN PLATE  ]  [Dinner Knife (blade IN)] [Soup Spoon]',
      description: 'Clean formal table layout placing fork on left, knife blade facing plate on right, and glass at tip of knife.',
    },
    workedExamples: [
      {
        problem: 'A candidate chooses THREE dishes for a 2-hour exam: (A) Fresh chilled Watermelon-Pineapple Zobo; (B) Baked Sponge Cake; (C) Stir-fried Vegetable Sauce with steamed yam. Arrange A, B, and C in exact chronological Time-Plan order and justify.',
        steps: [
          '1st: Launch Baked Sponge Cake (B) + Chill Zobo (A): cake needs ~35–40 min undisturbed oven time and cooling before glazing, and Zobo needs maximum fridge chilling time!',
          '2nd: Steam yam cubes while cake bakes (dovetail!).',
          '3rd: Stir-fry vegetables (C) strictly in the LAST 15 minutes so colour stays emerald bright and Vitamin C stays intact!',
        ],
        answer: 'Order: (1) Cake batter into oven + Zobo chilling → (2) Steam yam → (3) Quick vegetable stir-fry & garnish LAST.',
      },
      {
        problem: 'Calculate the Shopping List total eggs needed across a menu requiring: 3 eggs for Rich Fruit Cake, 2 eggs for Moi-Moi enrichment, and 1 egg yolk for Fish Batter.',
        steps: [
          'Sum total whole eggs needed cleanly in one entry: 3 + 2 + 1 = 6 fresh medium eggs (note: 1 white leftover can whip/glaze or enrich batter!).',
        ],
        answer: 'Shopping List Entry: 6 Fresh Medium Eggs.',
      },
    ],
    keyPoints: [
      'Always write Reasons for Choice linking every dish directly to the prompt’s target nutrition group.',
      'Consolidate Shopping Lists by summing identical ingredients across all selected recipes.',
      'Start longest-cooking or fridge-chilling items first; finish quick green veg and edible garnishes LAST.',
      'Dovetail tasks and Clean As You Go using separate tasting spoons—never lick cooking ladles.',
      'Set tidy tables cleanly (fork left, knife blade facing inward right, glass above knife tip).',
    ],
    topicSummary:
      'First Term Food & Nutrition integrates macronutrients, vitamins, minerals, water, fibre, digestion, and HACCP food safety into clean, timed, hygienically plated balanced practical meals.',
    practiceQuestions: [
      { question: 'What is "Dovetailing" in a Food & Nutrition Practical Time-Plan?', answer: 'Overlapping preparation of quick active items during passive cooking/steaming/baking time of slower dishes so everything finishes smoothly together.', explanation: 'Eliminates dead waiting periods on a 2-hour clock.' },
      { question: 'Distinguish a "Garnish" from a "Decoration" in culinary presentation.', answer: 'A Garnish enhances SAVOURY dishes (tomato, cucumber, lemon, parsley); a Decoration finishes SWEET cakes/desserts (icing, glacé cherries, piping).', explanation: 'Use crisp, edible, colour-contrasting pieces.' },
      { question: 'Why should fresh sautéed green vegetables always be cooked at the VERY END of the exam timeline?', answer: 'Brief last-minute cooking prevents dull olive browning and preserves heat-sensitive Vitamin C and crisp texture.', explanation: 'Overcooked wilted greens lose both marks and nutrients.' },
      { question: 'Describe the correct sanitary way to taste a simmering pot of stew during a practical exam.', answer: 'Scoop a tiny drop with the stirring ladle onto a SEPARATE clean tasting spoon, taste, and wash that spoon before tasting again.', explanation: 'Never dip a licked spoon straight back into the cooking pot.' },
      { question: 'On a formal dinner cover, where are the Dinner Fork and Dinner Knife positioned relative to the main plate?', answer: 'Dinner Fork on the LEFT; Dinner Knife on the RIGHT with its sharp blade facing INWARD toward the plate.', explanation: 'Cutlery reads cleanly from outside inward.' },
      { question: 'Why is consolidating a Shopping List across all dishes an essential part of practical preparation?', answer: 'It guarantees exact total quantities are bought in one market trip without accidental shortages or wasted surpluses.', explanation: 'Demonstrates organized budget control.' },
    ],
  },
];
