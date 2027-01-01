import type { ExtraSubjectTopic } from '../../types';

export const IGBO_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-igbo-2',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'Second Term',
    order: 9,
    title: 'Ahụ Mmadụ (Parts of the Body)',
    summary:
      'Complete Igbo vocabulary for external and internal parts of the human body ("Isi, Anya, Ntị, Imi, Ọnụ, Aka, Ụkwụ, Obi, Afọ") plus hygienic care and descriptive idioms.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Did you know Igbo uses one elegant word—"Aka"—for your entire arm AND hand, and "Ụkwụ" for your leg AND foot, specifying "mkpịsị aka" (fingers) and "ọbụ aka" (palm) whenever exactness matters?! Knowing Ahụ Mmadụ cleanly helps you describe health symptoms, play sports, and understand dozens of colourful Igbo idioms!',
    definitions: [
      { term: 'Ahụ Mmadụ (Human Body)', meaning: 'The complete physical frame from crown of head ("isi") down to toes ("mkpịsị ụkwụ"), cared for as the vessel of life.' },
      { term: 'Akụkụ Isi (Head Features)', meaning: 'Head (Isi), hair (ntutu isi), face (ihu), eye (anya), ear (ntị), nose (imi), mouth (ọnụ), teeth (eze), and tongue (ire).' },
      { term: 'Aka na Ụkwụ (Limbs)', meaning: 'Arm/hand (aka), shoulder (ubu), elbow (ikpere aka), fingers (mkpịsị aka), leg/foot (ụkwụ), knee (ikpere ụkwụ), and toes (mkpịsị ụkwụ).' },
      { term: 'Akụkụ Ime Ahụ (Internal Organs)', meaning: 'Vital inner parts including heart/chest (obi), stomach/belly (afọ), blood (ọbara), and bone (ọkpụkpụ).' },
      { term: 'Ọrụ Akụkụ Ahụ (Sense Functions)', meaning: 'Matching organs cleanly to verbs: anya → ịhụ (see), ntị → ịnụ (hear), imi → ịnụ isi (smell), ire → ịnụ ụtọ (taste).' },
    ],
    formulas: [
      { label: 'Body Parts Direction Pair Formula', expression: 'Aka Nri (Right Hand — eating/greeting)  vs  Aka Ekpe (Left Hand)   ||   Mkpịsị Aka (Fingers) vs Mkpịsị Ụkwụ (Toes)', notes: 'Notice "mkpịsị" literally means slender sticks/digits—attach "aka" (hand) or "ụkwụ" (foot)!' },
      { label: 'Five Senses Verb-Organ Map', expression: 'Anya (Eye) = Ịhụ ụzọ  |  Ntị (Ear) = Ịnụ ihe  |  Imi (Nose) = Iku ume / Ịnụ isi  |  Ire (Tongue) = Ịtọ ụtọ  |  Ahụ (Skin) = Ịmetụ aka', notes: 'Great for quick BECE/WAEC matching drills!' },
    ],
    sections: [
      {
        heading: 'Head, Trunk, and Limbs: Mastering Everyday Anatomy',
        paragraphs: [
          'Start cleanly from top to bottom: Isi (head), Ntutu (hair), Ihu (face), Anya (eye), Ntị (ear), Imi (nose), Ọnụ (mouth), Egbugbere ọnụ (lips), Eze (tooth/teeth — note tone contrast with ézé "king"!), Ire (tongue), and Olu (neck).',
          'Moving down the trunk and limbs: Ubu (shoulder), Obi (chest/heart), Azụ (back), Afọ (stomach), Aka (arm/hand), Ọbụ aka (palm), Mkpịsị aka (fingers), Mgbọrọgwụ / Mbọ (nails), Ụkwụ (leg/foot), Ikpere (knee), and Ọkpa / Ọbụ ụkwụ (sole of foot).',
        ],
      },
      {
        heading: 'Body Idioms and Practical Health Communication',
        paragraphs: [
          'Body words build memorable Igbo idioms: "Obi ụtọ" (sweet heart = joy/happiness); "Obi ọjọọ" (wickedness); "Anya ukwu" (big eye = greed/envy!); "Ọnụ ọma" (eloquent goodwill); "Aka ike" (stinginess/strictness).',
          'In clinics, telling a doctor clearly "Isi na-awa m" (My head aches), "Afọ na-arụ m" (My stomach aches), or "Anya m na-egbu mgbu" speeds accurate care!',
        ],
      },
    ],
    typesList: [
      { name: 'Akụkụ Isi (Head Organs)', description: 'Eyes, ears, nose, mouth, teeth, tongue, neck.', example: 'Isi, anya, ntị, imi, ọnụ, eze, olu.' },
      { name: 'Ogwe Ahụ (Trunk & Organs)', description: 'Chest, back, waist, stomach, heart, bones.', example: 'Obi, azụ, ukwu (waist!), afọ, ọkpụkpụ.' },
      { name: 'Aka & Ụkwụ (Hands & Feet)', description: 'Shoulders, palms, fingers, knees, toes, nails.', example: 'Aka nri, mkpịsị aka, ikpere, mbọ.' },
    ],
    characteristics: [
      'Aka covers hand/arm and Ụkwụ covers foot/leg flexibly by context.',
      'Sub-dots distinguish crucial pairs: "ụkwụ" (leg/foot) vs "ukwu" (waist/hip OR big!).',
      'Right hand ("aka nri" — literally food hand!) holds high cultural preference.',
      'Body parts power rich emotional idioms ("obi ọcha" = pure/generous heart).',
    ],
    advantages: [
      'Enables describing sickness or injuries accurately to parents and Igbo-speaking nurses.',
      'Unlocks everyday idioms used in proverbs and literature.',
      'Clean compound naming ("mkpịsị aka", "mkpịsị ụkwụ", "ikpere aka/ụkwụ") cuts rote memory.',
    ],
    disadvantages: [
      'Mixing up "ụkwụ" (leg) and "ukwu" (waist/big) by dropping sub-dots alters sentences comically.',
      'Tone pairs like "ézé" (king) vs "ézè" (tooth/teeth) trap careless readers.',
      'Regional dialects occasionally favour alternate names for waist or cheeks.',
    ],
    table: {
      title: 'Essential Igbo Body Parts & Idiom Uses',
      headers: ['Igbo Name', 'English Part', 'Sample Idiom / Health Phrase'],
      rows: [
        ['Isi', 'Head', 'Isi na-awa m (I have a headache).'],
        ['Anya', 'Eye', 'Anya ukwu (Greed / envy).'],
        ['Ntị', 'Ear', 'Gere ntị! (Listen carefully!).'],
        ['Obi', 'Chest / Heart', 'Obi ụtọ / Obi ọcha (Joy / Generosity).'],
        ['Aka / Ụkwụ', 'Hand-Arm / Foot-Leg', 'Aka nri (Right hand); Ụkwụ m (My leg).'],
      ],
    },
    diagram: {
      title: 'Head-to-Toe Igbo Body Map',
      ascii:
        '       ( Isi: Head ) — Anya, Ntị, Imi, Ọnụ, Eze\n' +
        '            │ Olu (Neck)\n' +
        '   Aka ────[ Obi (Chest) / Afọ (Belly) ]──── Aka\n' +
        ' (Mkpịsị aka)         │ Ukwu (Waist)      (Mbọ)\n' +
        '                  /       \\\n' +
        '            Ụkwụ (Leg)   Ụkwụ (Leg)\n' +
        '            (Ikpere: Knee → Mkpịsị ụkwụ: Toes)',
      description: 'Vertical anatomy map pairing key body terms with sub-dots clearly.',
    },
    workedExamples: [
      {
        problem: 'Explain the spelling and meaning difference between "ụkwụ" (with sub-dots) and "ukwu" (without sub-dots).',
        steps: [
          '"ụkwụ" (Light dotted vowels ụ) = leg / foot.',
          '"ukwu" (Heavy undotted vowels u) = waist / hip OR the adjective "big" (ụlọ ukwu = big house).',
        ],
        answer: 'ụkwụ = leg/foot; ukwu = waist/hip or "big".',
      },
      {
        problem: 'Translate these two idioms: (a) "Obi ọcha", (b) "Anya ukwu".',
        steps: [
          '(a) Literally "white heart" → Clean, generous, welcoming spirit.',
          '(b) Literally "big eye" → Greed, covetousness, or envy.',
        ],
        answer: '(a) Pure-hearted generosity; (b) Greed / covetousness.',
      },
    ],
    keyPoints: [
      'Isi (head), anya (eye), ntị (ear), imi (nose), ọnụ (mouth), eze (tooth), ire (tongue).',
      'Obi (chest/heart), afọ (stomach), azụ (back), ọbara (blood), ọkpụkpụ (bone).',
      'Aka nri = right hand; Aka ekpe = left hand.',
      'Mkpịsị aka = fingers; Mkpịsị ụkwụ = toes; Mbọ = fingernails/toenails.',
      'Body parts form vivid idioms like "obi ụtọ" (joy) and "anya ukwu" (greed).',
    ],
    topicSummary:
      'Mastering Igbo body vocabulary (Ahụ Mmadụ) sharpens daily communication, personal hygiene habits, medical descriptions, and idiomatic fluency.',
    practiceQuestions: [
      { question: 'What is "ear" in Igbo?', options: ['Imi', 'Ntị', 'Anya', 'Ire'], answer: 'Ntị', explanation: 'Ntị = ear ("Gere ntị!" = listen!).' },
      { question: 'Translate "Aka nri" accurately.', options: ['Left leg', 'Right hand', 'Fingernail', 'Big arm'], answer: 'Right hand', explanation: 'Aka = hand; nri = right/food side.' },
      { question: 'Which word with sub-dots means "leg / foot"?', options: ['ukwu', 'ụkwụ', 'ubu', 'obi'], answer: 'ụkwụ', explanation: 'Sub-dotted "ụkwụ" = leg/foot, whereas "ukwu" = waist/big.' },
      { question: 'What does the idiom "Anya ukwu" describe?', options: ['Good eyesight', 'Greed / covetousness', 'Tall height', 'Loud voice'], answer: 'Greed / covetousness', explanation: 'Literally "big eye"—wanting more than one’s fair share.' },
      { question: 'Which organ is "Imi"?', options: ['Tongue', 'Nose', 'Heart', 'Knee'], answer: 'Nose', explanation: 'Imi = nose (used for breathing and smelling).' },
      { question: 'How do you say "I have a headache" in Igbo?', options: ['Afọ na-arụ m', 'Isi na-awa m', 'Ụkwụ na-egbu m', 'Obi dị m ụtọ'], answer: 'Isi na-awa m', explanation: '"Isi" is head; "isi ọwụwa / isi na-awa m" = headache.' },
    ],
  },
  {
    id: 'ng-igbo-t2-s2',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'Second Term',
    order: 10,
    title: 'Nri Ndi Igbo (Traditional Foods)',
    summary:
      'Staple traditional Igbo dishes—Ji (New Yam), Akpụ / Fụfụ, Abacha (African salad), Ọkpa (Bambara nut pudding), Nkwọbi, plus classic soups (Ofe Oha, Ofe Onugbu, Ofe Egwusi, Ofe Nsala, Ofe Owerri).',
    readMinutes: 16,
    notes: [],
    introduction:
      'From steamy golden Ọkpa wrapped in fresh banana leaves on an Enugu morning to festive bowls of snow-white pounded yam dipped in aromatic Ofe Nsala ("white soup"), Igbo cooking celebrates yam royalty ("Eze Ji") and nutrient-rich leafy soups!',
    definitions: [
      { term: 'Ji (Yam — King of Crops)', meaning: 'Revered Igbo staple crop ("Eze Ji") prepared boiled ("ji esiri esi"), pounded ("utaraji / ji asụrụ asụ"), porridge ("ji awai"), or roasted with palm oil ("ji ahụrụ ahụ na mmanụ").' },
      { term: 'Akpụ / Fụfụ (Cassava Swallow)', meaning: 'Smooth fermented cassava dough eaten alongside leafy Igbo soups like Ofe Onugbu or Ofe Oha.' },
      { term: 'Abacha na Ugba (African Salad)', meaning: 'Beloved shredded, soaked dried cassava dish tossed in palm oil, potash ("akanwu"), fermented oil bean ("ugba/ụkpaka"), garden eggs, and dry fish.' },
      { term: 'Ọkpa (Bambara Nut Pudding)', meaning: 'Signature Enugu steamed protein pudding milled from Bambara groundnuts mixed cleanly with red palm oil, uziza/pepper, and wrapped in leaves.' },
      { term: 'Ofe Igbo (Signature Soups)', meaning: 'Celebrated soups including Ofe Oha, Ofe Onugbu (bitterleaf), Ofe Owerri ("ofe eze"), Ofe Egwusi, and peppery Ofe Nsala (yam-thickened white soup).' },
    ],
    formulas: [
      { label: 'Five Famous Igbo Thickeners (Nche / Mgba)', expression: 'Ede (Cocoyam)  |  Achi  |  Ọfọ  |  Ụkpo  |  Ji Asụrụ Asụ (Pounded Yam for Ofe Nsala)', notes: 'Instead of cornstarch, Igbo soups use healthy natural root/seed thickeners!' },
      { label: 'Balanced Igbo Meal Pairing', expression: 'Swallow / Staple (Utaraji / Akpụ / Garị)  +  Leafy/Seed Soup (Ofe Oha / Onugbu / Egwusi)  +  Protein (Anụ / Azụ)', notes: 'Cocoyam thickener + oha greens + stockfish creates iron- and vitamin-rich Ofe Oha!' },
    ],
    sections: [
      {
        heading: 'Staple Foods: Ji, Akpụ, Abacha, and Famous Ọkpa',
        paragraphs: [
          'Yam ("Ji") holds unmatched prestige in Igbo households and annual Iri Ji (New Yam) thanksgiving! Roasted yam slices paired with palm oil, salt, and roasted African pear ("Ube") make a beloved rainy-season treat, while pounded yam ("Utaraji") graces honoured guests.',
          'Cassava gives everyday "Akpụ", crisp "Garị", and iconic "Abacha" (African salad) garnished with crispy "ugba" (oil bean seeds), utazi, and stockfish ("okporoko"). Meanwhile protein-rich "Ọkpa" from Enugu/Nsukka fuels students cleanly with pap ("akamu").',
        ],
      },
      {
        heading: 'Crown Jewels of Igbo Soups: Ofe Oha, Onugbu, Nsala, and Ofe Owerri',
        paragraphs: [
          'Every Igbo state treasures signature soups: Ofe Oha uses tender hand-torn oha leaves, cocoyam ("ede"), and ogiri seasoning; Ofe Onugbu carefully washes bitterleaf until mildly sweet-bitter; Ofe Nsala ("white soup") skips palm oil, relying on utazi/uziza spices, catfish, and pounded yam thickener; luxurious Ofe Owerri packs okazi, ugu, and assorted meats ("ọ dịka eze nri").',
          'Note traditional seasoning: "Ogiri" (fermented melon/castor seeds) adds authentic umami depth without artificial cubes!',
        ],
      },
    ],
    typesList: [
      { name: 'Nri Ọkụ / Swallow', description: 'Soft pounded/turned staples eaten with rich soups.', example: 'Utaraji (pounded yam), Akpụ, Garị.' },
      { name: 'Nri Mfe & Snacks', description: 'Beloved street and party delicacies.', example: 'Abacha na ugba, Ọkpa, Ji ahụrụ ahụ na ube.' },
      { name: 'Ofe Ọdịnala (Soups)', description: 'Natural-thickener leafy and spiced soups.', example: 'Ofe Oha, Ofe Onugbu, Ofe Nsala, Ofe Owerri.' },
    ],
    characteristics: [
      'Natural seed and tuber thickeners (ede, achi, ọfọ, pounded yam) instead of refined flour.',
      'Traditional fermented seasonings like "ogiri" and "ugba".',
      'Right-hand etiquette ("aka nri") and washing hands in water bowls before eating swallow.',
      'Deep cultural pride in yam cultivation and New Yam harvest celebrations.',
    ],
    advantages: [
      'Abundant fresh leafy greens (oha, ugu, uziza, utazi, onugbu) supply vitamins, iron, and fibre.',
      'Abacha, Ọkpa, and local soups sustain flourishing women’s micro-businesses.',
      'Balances complex carbohydrates cleanly with fish, snails ("eju"), or beans.',
    ],
    disadvantages: [
      'Washing bitterleaf thoroughly or pounding cocoyam/yam requires significant kitchen labour.',
      'Uncooked/poorly fermented cassava ("akpụ") retains toxins if soaking time is rushed.',
      'Excessive "akanwu" (potash) in Abacha should be avoided for kidney/hypertension safety.',
    ],
    table: {
      title: 'Iconic Igbo Dishes & Key Ingredients',
      headers: ['Dish / Soup', 'Core Main Ingredient', 'Signature Flavour / Thickener'],
      rows: [
        ['Ofe Oha', 'Hand-torn Oha leaves', 'Cocoyam ("ede") & Ogiri seasoning'],
        ['Ofe Onugbu', 'Washed bitterleaf', 'Cocoyam ("ede") & stockfish/ogiri'],
        ['Ofe Nsala', 'Catfish & spices (uziza/utazi)', 'NO palm oil; thickened with yam paste'],
        ['Abacha na Ugba', 'Dried shredded cassava', 'Palm oil, akanwu, fermented ugba'],
        ['Ọkpa', 'Bambara nut flour', 'Red palm oil, uziza, wrapped & steamed'],
      ],
    },
    diagram: {
      title: 'Anatomy of an Authentic Igbo Soup Pot',
      ascii:
        '  [ Leaf / Veg ]  (Oha / Onugbu / Okazi / Ugu)\n' +
        '        +\n' +
        '  [ Natural Thickener ]  (Ede Cocoyam / Achi / Ọfọ / Yam)\n' +
        '        +\n' +
        '  [ Umami + Protein ]  (Ogiri / Stockfish / Catfish / Meat)',
      description: 'Three traditional pillars giving Igbo soups rich body and flavour.',
    },
    workedExamples: [
      {
        problem: 'Explain what makes "Ofe Nsala" visually and ingredient-wise different from "Ofe Oha".',
        steps: [
          '1. Ofe Nsala omits red palm oil completely ("white soup") and is thickened with pounded yam.',
          '2. Ofe Oha includes red palm oil, tender oha leaves, and boiled cocoyam ("ede") as thickener.',
        ],
        answer: 'Ofe Nsala skips palm oil and thickens with yam, whereas Ofe Oha uses palm oil, oha leaves, and cocoyam ("ede").',
      },
      {
        problem: 'Identify two primary crops used to make "Abacha" and "Ọkpa".',
        steps: [
          'Abacha comes from processed, shredded dried cassava.',
          'Ọkpa is milled from Bambara groundnuts.',
        ],
        answer: 'Abacha = Cassava; Ọkpa = Bambara groundnuts.',
      },
    ],
    keyPoints: [
      'Ji (yam) is revered as the king of Igbo crops ("Eze Ji").',
      'Ofe Oha, Ofe Onugbu, Ofe Nsala, and Ofe Owerri are iconic Igbo soups.',
      'Ede (cocoyam), achi, ọfọ, and pounded yam act as natural soup thickeners.',
      'Abacha na ugba and steamed Ọkpa are prized traditional delicacies.',
      'Wash hands carefully and use the right hand when eating traditional swallows.',
    ],
    topicSummary:
      'Igbo culinary heritage pairs staple yams, cassava, and Bambara nuts with aromatic natural-thickened soups rich in indigenous leaves and spices.',
    practiceQuestions: [
      { question: 'Which crop is steamed inside leaves to make Enugu’s famous "Ọkpa"?', options: ['White rice', 'Bambara groundnut flour', 'Cocoyam peel', 'Millet'], answer: 'Bambara groundnut flour', explanation: 'Ọkpa is steamed Bambara nut pudding.' },
      { question: 'Why is "Ofe Nsala" often called White Soup?', options: ['It uses milk', 'It contains NO red palm oil', 'It is served cold', 'Only white rice thickens it'], answer: 'It contains NO red palm oil', explanation: 'Ofe Nsala omits palm oil and thickens cleanly with pounded yam.' },
      { question: 'Which tuber is commonly boiled and pounded as natural thickener for Ofe Oha?', options: ['Sweet potato', 'Cocoyam (Ede)', 'Carrot', 'Ginger'], answer: 'Cocoyam (Ede)', explanation: 'Boiled pounded cocoyam ("ede") gives Ofe Oha its silky body.' },
      { question: 'What is "Abacha" made from?', options: ['Cassava', 'Wheat flour', 'Plantain skin', 'Melon seed'], answer: 'Cassava', explanation: 'Abacha consists of thin shredded, dried cassava flakes.' },
      { question: 'What is "Ugba" (Ụkpaka)?', options: ['A clay pot', 'Fermented African oil bean slices', 'Bitterleaf broom', 'Roasted yam'], answer: 'Fermented African oil bean slices', explanation: 'Ugba adds rich savoury flavour to Abacha and Nkwọbi.' },
      { question: 'Which crop holds top ritual prestige during Iri Ji festivals?', options: ['Maize', 'Yam (Ji)', 'Groundnut', 'Oats'], answer: 'Yam (Ji)', explanation: 'Yam (Ji) wears the historic title of king of Igbo crops.' },
    ],
  },
  {
    id: 'ng-igbo-t2-s3',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'Second Term',
    order: 11,
    title: 'Uwe na Ejiji (Traditional Dress)',
    summary:
      'Iconic Igbo traditional dressing—Isi Agu ("Lion’s Head") velvet top, Okpu Mmee (red cap), George wrapper ("Jọọjị"), Akwete hand-woven cloth, coral beads ("Aka"), ivory bracelets ("Ọdụ"), and ceremonial etiquette.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Notice a majestic red cap ("Okpu Mmee") paired with velvet lion-patterned Isi Agu—or a graceful queenly bride wrapped in hand-woven Akwete cloth crowned with coral beads ("Aka") and ivory anklets ("Ọdụ")! Igbo traditional dressing ("Uwe na Ejiji") proclaims title, town pride, and regal elegance.',
    definitions: [
      { term: 'Isi Agu (Lion’s Head Tunic)', meaning: 'Iconic tailored Igbo men’s velvet pullover patterned with embroidered golden lion heads, symbolizing courage and nobility.' },
      { term: 'Okpu Mmee / Okpu Nze (Red Cap)', meaning: 'Traditional red felt/woven cap worn proudly by Igbo men (especially titled Ozo/Nze chiefs with eagle feather "Abụba Ugo").' },
      { term: 'Jọọjị & Akwete (Wrappers)', meaning: 'Richly embroidered George wrapper worn by men and women—plus authentic indigenous Akwete hand-woven cloth crafted by Ndoki women in Abia State!' },
      { term: 'Ọdụ & Aka (Ivory & Coral Beads)', meaning: 'Prestigious jewellery: white elephant-tusk bracelets/anklets ("Ọdụ") and deep orange-red coral bead necklaces ("Aka / Jigida").' },
      { term: 'Nzu & Uli (Body Art)', meaning: 'White chalk peace mark ("Nzu") and delicate black plant-stain patterns ("Uli") traditionally decorating arms and faces during feasts.' },
    ],
    formulas: [
      { label: 'Classic Men’s Regal Attire Formula', expression: 'Isi Agu (Velvet Top) + George Wrapper ("Jọọjị") / Trousers + Okpu Mmee (Red Cap) + Coral Beads ("Aka") + Walking Staff ("Mkpọ")', notes: 'Wait: Note an eagle feather ("Abụba Ugo") tucked in Okpu Mmee traditionally honours achieved titles like Nze or Ozo!' },
      { label: 'Classic Women’s Regal Attire Formula', expression: 'Lace/Velvet Blouse + Double George / Akwete Wrappers + Ichafo (Headtie) + Aka Coral Beads + Horse-tail Fan ("Nza")', notes: 'For Maiden traditional dances ("Agbọghọ"), shorter wrapped skirts pair with waist beads ("Jigida") and anklets ("Iyo")!' },
    ],
    sections: [
      {
        heading: 'Akwete Weaving, George Cloth, and the Iconic Isi Agu',
        paragraphs: [
          'Long before imported George silk arrived from India via coastal trade, women master-weavers of Akwete (in Ukwa East, Abia State) created thick, geometrically patterned cotton and silk cloth ("Akwa Akwete") on wide upright vertical looms—featuring intricate tortoise, diamond, and royal motifs.',
          'Meanwhile, the black velvet "Isi Agu" (literally "leopard/lion’s head") emerged from historic royal textiles ("Ukpo/Achị") worn originally by courageous titled men and today celebrated across Igbo weddings, graduations, and New Yam festivals!',
        ],
      },
      {
        heading: 'Etiquette of the Red Cap, Eagle Feather, and Jewellery',
        paragraphs: [
          'Not every accessory is mere casual fashion: in strict traditional Igboland, wearing "Abụba Ugo" (white eagle feather) or triple-beaded chieftaincy caps signifies community service, upright integrity ("Ọfọ"), and earned Nze/Ozo titles.',
          'Similarly, brides ("Nwanyị na-alụ di") shine in coral "Aka" necklaces, intricate coiffures ("Isi owu / threading" or beaded crowns), and delicate "Uli" motifs drawn smoothly with indigo/plant juice.',
        ],
      },
    ],
    typesList: [
      { name: 'Ejiji Ụmụ Nwoke (Men’s Wear)', description: 'Isi Agu or Senator/Etibo shirt, George wrapper, Red Cap, walking stick.', example: 'Isi Agu + Jọọjị + Okpu Mmee.' },
      { name: 'Ejiji Ụmụ Nwanyị (Women’s Wear)', description: 'Embroidered blouse, double Akwete/George wrappers, Ichafo headtie, Aka beads.', example: 'Bridal Traditional Marriage ("Igba Nkwụ") outfit.' },
      { name: 'Akwa Akwete (Indigenous Weave)', description: 'Hand-loomed geometric prestige textile crafted in Abia State.', example: 'Famous "Ikaki" (tortoise) weave motif.' },
    ],
    characteristics: [
      'Bold majestic colours: crimson red ("mmee"), black/gold velvet, emerald green, and royal coral.',
      'Rich heritage of female loom weaving centred in Akwete, Ndoki.',
      'Clear status symbols like Abụba Ugo (eagle feather) and elephant-tusk Ọdụ bracelets.',
      'Harmonious blend of hand-woven indigenous cloth and adapted coastal silk wrappers.',
    ],
    advantages: [
      'Preserves proud identity and employment for Akwete weavers, tailors, and bead makers.',
      'Creates dazzling dignity and elegance at Igba Nkwụ (traditional weddings) and Ofala.',
      'Unites diaspora and home Igbo communities visibly during cultural days.',
    ],
    disadvantages: [
      'Velvet Isi Agu and heavily beaded George wrappers can feel warm outdoors at midday.',
      'Authentic hand-woven Akwete and real coral beads are costly compared to machine prints.',
      'Wearing restricted titled regalia casually without earned honour can draw elder rebukes.',
    ],
    table: {
      title: 'Signature Elements of Igbo Traditional Dressing',
      headers: ['Item', 'Igbo Name', 'Who Wears / Significance'],
      rows: [
        ['Lion-head tunic', 'Isi Agu', 'Men’s signature velvet pullover symbolizing courage'],
        ['Red chieftaincy cap', 'Okpu Mmee', 'Men’s classic cap (titled chiefs add eagle feather)'],
        ['Hand-woven Abia cloth', 'Akwa Akwete', 'Ceremonial wrapper hand-loomed by Akwete women'],
        ['Coral necklace beads', 'Aka', 'Nobility jewellery worn by chiefs, brides & elders'],
        ['White ivory bangle', 'Ọdụ', 'Honoured traditional wrist/ankle ornament for titled women'],
      ],
    },
    diagram: {
      title: 'Men’s & Women’s Ceremonial Igbo Ensemble',
      ascii:
        '     MEN (OFALA / WEDDING)              WOMEN (IGBA NKWỤ)\n' +
        '      [ Okpu Mmee + Ugo ]               [ Ichafo / Beaded Crown ]\n' +
        '      [ Coral Beads (Aka) ]             [ Aka Coral Necklaces ]\n' +
        '      [ Isi Agu Tunic ]                 [ Fitted Lace Blouse ]\n' +
        '      [ George Wrapper (Jọọjị) ]       [ Double Akwete/George ]\n' +
        '      [ Mkpọ (Staff) ]                  [ Nza (Fan) & Ọdụ ]',
      description: 'Side-by-side layout of classic Igbo ceremonial dressing pieces.',
    },
    workedExamples: [
      {
        problem: 'Explain the geographic origin and maker guild behind "Akwa Akwete".',
        steps: [
          'Akwete is a historic town in Ukwa East LGA, Abia State (Ndoki area).',
          'For centuries, skilled Akwete women master-weavers crafted these richly patterned cloths on wide vertical looms.',
        ],
        answer: 'Akwa Akwete is indigenous hand-woven prestige cloth made traditionally by women artisans in Akwete, Abia State.',
      },
      {
        problem: 'What do "Isi Agu" and "Okpu Mmee" literally mean in English?',
        steps: [
          'Isi = head; Agu = lion/leopard → "Lion/Leopard’s Head" (patterned across the chest/back).',
          'Okpu = cap/hat; Mmee = blood/red colour → "Red Cap".',
        ],
        answer: 'Isi Agu = Lion’s Head; Okpu Mmee = Red Cap.',
      },
    ],
    keyPoints: [
      'Isi Agu, George wrapper (Jọọjị), and Okpu Mmee (Red Cap) define classic Igbo men’s wear.',
      'Akwete cloth from Abia State is Igbo’s most celebrated indigenous hand-woven textile.',
      'Coral beads (Aka), ivory bangles (Ọdụ), and waist beads (Jigida) adorn brides and chiefs.',
      'Eagle feather (Abụba Ugo) signifies upright achievement and chieftaincy honour.',
      'Dressing neatly honours both hosts and cultural heritage.',
    ],
    topicSummary:
      'Igbo traditional fashion unites bold velvet Isi Agu, red caps, George and hand-woven Akwete wrappers, and precious coral jewellery to express dignity and heritage.',
    practiceQuestions: [
      { question: 'What does "Isi Agu" literally translate to?', options: ['White chalk', 'Lion/Leopard’s head', 'Red cap', 'Palm frond'], answer: 'Lion/Leopard’s head', explanation: 'Isi = head; Agu = lion/leopard.' },
      { question: 'In which Nigerian state did famous hand-woven Akwete cloth originate?', options: ['Kano', 'Abia State', 'Ogun State', 'Plateau'], answer: 'Abia State', explanation: 'Akwete lies in Ukwa East, Abia State.' },
      { question: 'What is "Okpu Mmee"?', options: ['Ivory bangle', 'Red cap', 'George wrapper', 'Walking stick'], answer: 'Red cap', explanation: 'Okpu = cap; Mmee = red.' },
      { question: 'Which feather tucked into a red cap symbolizes earned honour and nobility?', options: ['Chicken feather', 'Abụba Ugo (Eagle feather)', 'Duck feather', 'Ostrich quill'], answer: 'Abụba Ugo (Eagle feather)', explanation: 'The white eagle feather ("Ugo") marks nobility and merit.' },
      { question: 'What are "Ọdụ" ornaments worn traditionally by titled Igbo women?', options: ['Plastic shoes', 'White ivory wrist/ankle bangles', 'Wooden hats', 'Iron belts'], answer: 'White ivory wrist/ankle bangles', explanation: 'Ọdụ refers to prestige ivory bracelets and anklets.' },
      { question: 'Which plant-dye body art traditionally drew black patterns for Igbo festivals?', options: ['Nzu', 'Uli', 'Abacha', 'Ogiri'], answer: 'Uli', explanation: 'Uli plant juice stains intricate black designs; Nzu is white chalk.' },
    ],
  },
  {
    id: 'ng-igbo-t2-s4',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'Second Term',
    order: 12,
    title: 'Ubochi Izu & Onwa (4 Market Days & Months)',
    summary:
      'Traditional 4-day Igbo week ("Izu": Eke, Orie, Afọ, Nkwọ), modern 7-day civic week ("Ụbọchị Asaa": Ụka–Satọde), and the 12 standardized Igbo months ("Ọnwa Mbụ–Ọnwa Iri na Abụọ").',
    readMinutes: 16,
    notes: [],
    introduction:
      'Ask an Igbo elder when the village big market holds or when the New Yam festival arrives, and they won’t say "Tuesday"—they’ll smile and say "Ọ bụ n’Eke!" or "N’Afọ ukwu!" Igbo timekeeping weaves an ancient sacred 4-day market wheel ("Eke, Orie, Afọ, Nkwọ") harmoniously together with modern 7-day weeks and 12 months!',
    definitions: [
      { term: 'Izu / Ụbọchị Ahịa Anọ (Four Market Days)', meaning: 'The foundational 4-day Igbo market cycle in strict unbreakable order: Eke → Orie → Afọ → Nkwọ!' },
      { term: 'Izu Ụka (Modern 7-Day Week)', meaning: 'Contemporary school/civic week: Ụbọchị Ụka (Sun), Mọnde (Mon), Tuzdee (Tue), Wenezdee (Wed), Tọzdee (Thu), Fraịdee (Fri), Satọde (Sat).' },
      { term: 'Ọnwa Iri na Abụọ (12 Months)', meaning: 'Modern standardized Igbo month names numbered cleanly: Ọnwa Mbụ (Jan), Ọnwa Abụọ (Feb) ... up to Ọnwa Iri na Abụọ (Dec)!' },
      { term: 'Ọnwa Ìrì na Atọ (13 Lunar Moons)', meaning: 'Traditional Igbo agricultural calendar counting thirteen 28-day lunar cycles (7 × 4-day weeks!) tied to planting and harvest.' },
      { term: 'Oge Kpọmkwem (Time Words)', meaning: 'Yesterday (Ụnyahụ), Today (Taa), Tomorrow (Echi), Day after tomorrow (Nwanne echi / Mgbe echi), Year (Afọ).' },
    ],
    formulas: [
      { label: 'Unbreakable 4 Market Days Order', expression: '1. EKE  ──▶  2. ORIE (Oye)  ──▶  3. AFỌ  ──▶  4. NKWỌ  ──▶  (Back to EKE!)', notes: 'Notice traditional names of children born on those days: Nwaeke / Okeke (Eke), Nwaorie / Okorie (Orie), Nwaafọ / Okafor (Afọ), Nwankwọ / Okonkwo (Nkwọ)!' },
      { label: 'Easy 12 Standard Months Formula', expression: 'Ọnwa + [Ordinal Number]  →  Ọnwa Mbụ (Jan), Ọnwa Abụọ (Feb), ..., Ọnwa Iri (Oct), Ọnwa Iri na Otu (Nov), Ọnwa Iri na Abụọ (Dec)', notes: 'How logical is that?! Once you know numbers 1–12, you automatically know all 12 Standard Igbo months!' },
    ],
    sections: [
      {
        heading: 'How Eke, Orie, Afọ, and Nkwọ Govern Markets and Names',
        paragraphs: [
          'In Igboland, adjacent towns rotate market days so traders can visit Eke market today, Orie tomorrow, Afọ the third day, and Nkwọ the fourth day—never overlapping! An Igbo week ("Otu Izu") traditionally meant 4 days, while "Izu Asaa" (7 × 4 = 28 days) made one lunar month ("Otu Ọnwa")!',
          'That is why famous Igbo names carry birthday clues inside them: "Okonkwo" or "Nwankwọ" means born on Nkwọ day; "Okafor" or "Mgbafọ" means born on Afọ day; "Okeke / Nweke" on Eke; and "Okorie / Mgborie" on Orie!',
        ],
      },
      {
        heading: 'Standard 12 Months, Modern Days, and Writing Dates Cleanly',
        paragraphs: [
          'To write dates smoothly in letters and school books without dialect confusion, Standard Igbo pairs "Ọnwa" (month) with ordinal position: January = Ọnwa Mbụ, April = Ọnwa Anọ, August = Ọnwa Asatọ, December = Ọnwa Iri na Abụọ. (Remember older native month names like Ọnwa Ụzọ Alụsị or Ọnwa Ezi also appear in folklore!).',
          'For modern weekdays, Sunday uses native worship word "Ụbọchị Ụka" (Day of Church/Gathering) while Monday–Saturday use clean Igbo-adapted spellings: Mọnde, Tuzdee, Wenezdee, Tọzdee, Fraịdee, Satọde.',
        ],
      },
    ],
    typesList: [
      { name: 'Ụbọchị Ahịa Anọ (4-Day Cycle)', description: 'Eke, Orie, Afọ, Nkwọ driving rural commerce and naming.', example: 'Ahịa Eke (Eke Market), Nwankwọ.' },
      { name: 'Izu Ụbọchị Asaa (Civic Week)', description: 'Ụbọchị Ụka through Satọde used in schools and courts.', example: 'Taa bụ Fraịdee.' },
      { name: 'Ọnwa 12 (Modern Months)', description: 'Ọnwa Mbụ through Ọnwa Iri na Abụọ.', example: 'Ọnwa Iri na Abụọ = December.' },
    ],
    characteristics: [
      'Strict clockwise sequence: Eke → Orie → Afọ → Nkwọ never changes anywhere in Igboland.',
      'Traditional lunar month equals 28 days (7 cycles of the 4-day week).',
      'Day-of-birth personal prefixes: Ok- / Nwa- (boys/all) and Mgb- / Nwa- (girls).',
      'Clean numbered month names eliminate regional confusion across Anambra, Imo, Abia, Ebonyi, and Enugu.',
    ],
    advantages: [
      'Rotational 4-day markets prevent nearby towns from competing on the same day.',
      'Numbered Standard Igbo months ("Ọnwa Mbụ".."Ọnwa Iri na Abụọ") take two minutes to learn.',
      'Surnames preserve ancestral birthday calendars automatically.',
    ],
    disadvantages: [
      'Aligning a 4-day market wheel onto a 7-day Gregorian week shifts which civic weekday Eke lands on every week.',
      'Regional pronunciation differs between "Orie" and "Oye".',
      'Some urban youth forget how to calculate when the next Eke or Nkwọ falls.',
    ],
    table: {
      title: 'Igbo Four Market Days & Birth-Name Links',
      headers: ['Order', 'Market Day', 'Sample Male Name', 'Sample Female Name'],
      rows: [
        ['1st', 'Eke', 'Okeke / Nweke', 'Mgbeke / Nneka? (Adaeke)'],
        ['2nd', 'Orie (Oye)', 'Okorie / Nworie', 'Mgborie / Ugoory'],
        ['3rd', 'Afọ', 'Okafor / Nwafor', 'Mgbafọ / Adaafọ'],
        ['4th', 'Nkwọ', 'Okonkwo / Nwankwọ', 'Mgbonkwo / Adankwọ'],
      ],
    },
    diagram: {
      title: 'The Four-Day Igbo Market Wheel',
      ascii:
        '            [ EKE ]\n' +
        '           ↗       ↘\n' +
        '      [ NKWỌ ]     [ ORIE ]\n' +
        '           ↖       ↙\n' +
        '            [ AFỌ ]',
      description: 'Continuous 4-day market progression anchoring rural Igbo trade and lunar months.',
    },
    workedExamples: [
      {
        problem: 'If today is Orie day, what market day will it be: (a) tomorrow, (b) two days from today?',
        steps: [
          'Recall strict sequence: Eke → Orie → Afọ → Nkwọ → Eke.',
          '(a) Tomorrow (+1 day after Orie) = Afọ.',
          '(b) Two days after Orie = Nkwọ.',
        ],
        answer: '(a) Afọ; (b) Nkwọ.',
      },
      {
        problem: 'Write "August 15" in clear Standard Igbo.',
        steps: [
          'August is the 8th month → Ọnwa Asatọ.',
          '15th day → Ụbọchị iri na ise.',
          'Combine cleanly: Ụbọchị iri na ise n’Ọnwa Asatọ.',
        ],
        answer: 'Ụbọchị iri na ise n’Ọnwa Asatọ.',
      },
    ],
    keyPoints: [
      'Four market days in exact order: Eke, Orie, Afọ, Nkwọ.',
      'Traditional lunar month = 28 days (7 four-day weeks).',
      'Standard Igbo months count neatly from Ọnwa Mbụ (Jan) to Ọnwa Iri na Abụọ (Dec).',
      'Sunday is Ụbọchị Ụka; Taa = today, Echi = tomorrow, Ụnyahụ = yesterday.',
      'Famous names like Okafor, Okeke, Okorie, and Okonkwo encode birth market days.',
    ],
    topicSummary:
      'Igbo calendar time connects the four rotating market days (Eke, Orie, Afọ, Nkwọ) with modern numbered months (Ọnwa Mbụ–Iri na Abụọ) and 7-day civic weekdays.',
    practiceQuestions: [
      { question: 'Which market day immediately follows Afọ?', options: ['Eke', 'Orie', 'Nkwọ', 'Ụka'], answer: 'Nkwọ', explanation: 'Sequence runs Eke → Orie → Afọ → Nkwọ.' },
      { question: 'Which month is "Ọnwa Iri na Otu"?', options: ['October', 'November', 'December', 'January'], answer: 'November', explanation: 'Iri na otu = 11 → 11th month (November).' },
      { question: 'A child named "Okafor" was traditionally born on which market day?', options: ['Eke', 'Orie', 'Afọ', 'Nkwọ'], answer: 'Afọ', explanation: 'Okafor / Nwafor reflects Afọ day.' },
      { question: 'How many days are in ONE traditional Igbo market week ("Otu Izu")?', options: ['4 days', '5 days', '7 days', '10 days'], answer: '4 days', explanation: 'Eke, Orie, Afọ, Nkwọ form a 4-day market week.' },
      { question: 'Translate "Ụbọchị Ụka".', options: ['Monday', 'Friday', 'Sunday', 'Market day'], answer: 'Sunday', explanation: 'Ụbọchị Ụka is Sunday.' },
      { question: 'What does "Echi" mean?', options: ['Yesterday', 'Today', 'Tomorrow', 'Last year'], answer: 'Tomorrow', explanation: 'Ụnyahụ = yesterday, Taa = today, Echi = tomorrow.' },
    ],
  },
  {
    id: 'ng-igbo-t2-s5',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'Second Term',
    order: 13,
    title: 'Ilu Igbo (Proverbs & Wise Sayings)',
    summary:
      'Philosophy of Igbo proverbs ("Ilu bụ mmanụ e ji eri okwu"), interpreting literal images vs moral lessons, classic proverbs (Otu mkpịsị aka, Egbe bere, Igwe bụ ike, Aka aja aja), and essay integration.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Chinua Achebe famously translated the golden Igbo saying: "Ilu bụ mmanụ ndị Igbo ji eri okwu!" ("Proverbs are the palm oil with which words are eaten!"). Just as dry roasted yam needs rich palm oil to glide smoothly down, plain Igbo speech gains colour, tact, and authority from crisp Ilu!',
    definitions: [
      { term: 'Ilu Igbo (Proverb)', meaning: 'Short, poetic ancestral wisdom saying using familiar village imagery to instruct, warn, encourage, or settle disputes gracefully.' },
      { term: 'Ihe E Ji Eri Okwu (Speech Palm Oil)', meaning: 'Metaphor explaining how Ilu softens blunt commands and makes long explanations memorable in one breath.' },
      { term: 'Nkọwa Ilu (Proverb Interpretation)', meaning: 'Explaining BOTH the literal picture and the deeper practical human lesson behind a proverb.' },
      { term: 'Ilu Ịdụ N’Otu (Unity Proverbs)', meaning: 'Proverbs praising teamwork and brotherhood—e.g., "Igwe bụ ike" (Unity/multitude is strength).' },
      { term: 'Ilu Ọrụ & Ndidi (Effort & Patience)', meaning: 'Proverbs celebrating hard work and calm endurance—e.g., "Aka aja aja na-ebute ọnụ mmanụ mmanụ".' },
    ],
    formulas: [
      { label: 'Classic Metaproverb of Igbo Rhetoric', expression: 'Ilu bụ mmanụ ndị Igbo ji eri okwu.', notes: 'Meaning: Without proverbs, speech stays dry; with timely proverbs, listeners savour wisdom!' },
      { label: 'Three-Step Exam Proverb Breakdown', expression: '1. Quote cleanly → 2. Literal Translation → 3. Deep Moral Lesson ("Nkọwa ya")', notes: 'Wait: NEVER give only word-for-word English—explain the life advice clearly!' },
    ],
    sections: [
      {
        heading: 'Ten Essential Igbo Proverbs Every Student Must Master',
        paragraphs: [
          '1. "Aka aja aja na-ebute ọnụ mmanụ mmanụ" (Sandy/muddy hands bring an oily/well-fed mouth → Hard dirty farm/craft work produces rich prosperity). 2. "Otu mkpịsị aka rụta mmanụ, o zue ọha ọnụ" (If one finger touches oil, it soils the rest → One person’s bad act stains the whole family/group!).',
          '3. "Igwe bụ ike / Ụmụnna bụ ike" (Unity is strength). 4. "Egbe bere, ugo bere; nke sị ibe ya ebele, nku kwaa ya" (Live and let live—justice and tolerance). 5. "Gidi gidi bụ ugwu eze" (Strength/prestige of a king lies in united followers). 6. "Onye ajụjụ anaghị efu ụzọ" (Whoever asks questions never gets lost!).',
        ],
      },
      {
        heading: 'How to Weave Ilu Naturally Into Igbo Essays and Speeches',
        paragraphs: [
          'Just like Elders wait for the right moment in town-hall meetings ("Ọgbakọ"), drop ONE apt proverb inside an essay paragraph to summarize a point—never pile five proverbs back-to-back without explanation.',
          'Also note polite diplomacy: an elder might say "Onye nwere obi ọjọọ..." rather than naming a culprit directly, giving wrongdoers space to repent with dignity.',
        ],
      },
    ],
    typesList: [
      { name: 'Ilu Ọrụ & Nkwụsi Ike (Diligence)', description: 'Rewards sweat, study, and steady planning.', example: 'Aka aja aja na-ebute ọnụ mmanụ mmanụ.' },
      { name: 'Ilu Ịdọ Aka Na Ntị (Warning)', description: 'Cautions against collective shame or recklessness.', example: 'Otu mkpịsị aka rụta mmanụ, o zue ọha ọnụ.' },
      { name: 'Ilu Ikpe Ziri Ezi (Fairness & Unity)', description: 'Defends mutual respect and peace.', example: 'Egbe bere, ugo bere!' },
    ],
    characteristics: [
      'Vivid rural metaphors drawn from palms, birds, fingers, streams, and animals.',
      'Polite indirect correction saving listeners from public humiliation.',
      'Reflects communal responsibility ("Otu mkpịsị aka...").',
      'Often structured in balanced parallel halves.',
    ],
    advantages: [
      'Communicates deep ethical lessons in one memorable sentence.',
      'Elevates Igbo essays, debates, and ceremonies immediately.',
      'Cultivates critical metaphorical reasoning.',
    ],
    disadvantages: [
      'Word-for-word translation confuses non-Igbo listeners unless the moral is explained.',
      'Quoting an inappropriate proverb out of context weakens an argument.',
      'Younger urban speakers increasingly forget classic proverbs.',
    ],
    table: {
      title: 'Five High-Frequency Ilu Igbo & Meanings',
      headers: ['Igbo Proverb', 'Literal Meaning', 'Real-Life Moral Lesson'],
      rows: [
        ['Aka aja aja na-ebute ọnụ mmanụ mmanụ.', 'Soil-stained hands bring an oily mouth.', 'Hard work brings prosperity and comfort.'],
        ['Otu mkpịsị aka rụta mmanụ, o zue ọha ọnụ.', 'One oiled finger stains the others.', 'One person’s crime/disgrace affects the whole family.'],
        ['Onye ajụjụ anaghị efu ụzọ.', 'He who asks never misses the road.', 'Humility to seek guidance prevents costly errors.'],
        ['Igwe bụ ike.', 'Multitude / unity is strength.', 'Cooperation achieves what individuals cannot.'],
        ['Nwayọọ nwayọọ ka e ji aracha ofe dị ọkụ.', 'Slowly we lick hot soup.', 'Patience and caution conquer tricky tasks.'],
      ],
    },
    diagram: {
      title: 'Decoding an Igbo Proverb Step by Step',
      ascii:
        '  [ Quote ] "Onye ajụjụ anaghị efu ụzọ"\n' +
        '      │\n' +
        '      ▼  [ Literal Picture ] Traveller asking directions\n' +
        '      │\n' +
        '      ▼  [ Ethical Lesson ] Asking teachers/elders prevents mistakes',
      description: 'Three-step exam method moving cleanly from image to practical truth.',
    },
    workedExamples: [
      {
        problem: 'Explain the moral warning in "Otu mkpịsị aka rụta mmanụ, o zue ọha ọnụ" for school prefects.',
        steps: [
          'Literal meaning: When one single finger dips into red palm oil, the smear spreads onto all the adjacent fingers.',
          'Lesson: Misconduct by one student or family member ruins the shared reputation of the whole class or household.',
        ],
        answer: 'One person’s misconduct damages the collective honour and reputation of everyone associated with them.',
      },
      {
        problem: 'Translate and give a fitting context for "Nwayọọ nwayọọ ka e ji aracha ofe dị ọkụ."',
        steps: [
          'Literal: One licks hot soup slowly, bit by bit.',
          'Context: Reminding impatient classmates to revise steadily or settle conflicts calmly rather than rushing recklessly.',
        ],
        answer: 'Patience and steady care succeed in delicate or challenging situations.',
      },
    ],
    keyPoints: [
      'Ilu is the "palm oil with which words are eaten" ("mmanụ e ji eri okwu").',
      'Always explain BOTH literal imagery and deeper moral meaning.',
      'Aka aja aja... teaches dignity of labour; Otu mkpịsị aka... warns of shared shame.',
      'Onye ajụjụ anaghị efu ụzọ encourages asking questions boldly.',
      'Egbe bere, ugo bere champions fairness and mutual peace.',
    ],
    topicSummary:
      'Ilu Igbo distills ancestral ethics on hard work, humility, unity, patience, and shared reputation into vivid metaphorical sayings.',
    practiceQuestions: [
      { question: 'According to Igbo saying, what is Ilu compared to?', options: ['Rainwater', 'Palm oil with which words are eaten', 'Iron hoe', 'Dry wood'], answer: 'Palm oil with which words are eaten', explanation: '"Ilu bụ mmanụ ndị Igbo ji eri okwu."' },
      { question: 'Which proverb encourages students to ask questions rather than stay confused?', options: ['Onye ajụjụ anaghị efu ụzọ', 'Igwe bụ ike', 'Otu mkpịsị aka', 'Nwayọọ nwayọọ'], answer: 'Onye ajụjụ anaghị efu ụzọ', explanation: 'He who asks does not lose his way.' },
      { question: 'What does "Aka aja aja na-ebute ọnụ mmanụ mmanụ" praise?', options: ['Laziness', 'Hard work bringing reward', 'Silent anger', 'Borrowing money'], answer: 'Hard work bringing reward', explanation: 'Dirty/working hands lead to plentiful food.' },
      { question: 'Which proverb warns that one person’s wrongdoing shames the entire group?', options: ['Igwe bụ ike', 'Otu mkpịsị aka rụta mmanụ, o zue ọha ọnụ', 'Egbe bere ugo bere', 'Ọjị wetara ndụ'], answer: 'Otu mkpịsị aka rụta mmanụ, o zue ọha ọnụ', explanation: 'Oil on one finger spreads to the rest.' },
      { question: 'What lesson lies in "Nwayọọ nwayọọ ka e ji aracha ofe dị ọkụ"?', options: ['Eat fast before it cools', 'Patience and careful steps succeed', 'Never cook soup', 'Throw hot plates'], answer: 'Patience and careful steps succeed', explanation: 'Hot soup must be handled patiently bit by bit.' },
      { question: 'Translate "Igwe bụ ike."', options: ['Rain falls hard', 'Unity / multitude is strength', 'Iron is sharp', 'Night is dark'], answer: 'Unity / multitude is strength', explanation: 'Igwe = crowd/multitude/unity; ike = strength.' },
    ],
  },
  {
    id: 'ng-igbo-t2-s6',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'Second Term',
    order: 14,
    title: 'Akuko Ifo (Folktales & Songs)',
    summary:
      'Evening Igbo moonlight oral literature ("Akụkọ Ifo")—opening ritual ("Otu mgbe..." / "Chakpii! — Woo!"), trickster Mbe (Tortoise) tales, embedded chorus songs, and moral lessons ("Ihe mmụta").',
    readMinutes: 16,
    notes: [],
    introduction:
      'Gather on cool sand under a bright full moon ("ọnwa chi") in an Igbo village square, clap hands as the elder cries "Chakpii!" — "Woo!", and dive straight into the hilarious misadventures of Mbe (Tortoise) or tender orphans rescued by kind spirits! Akụkọ Ifo blends drama, music, and lifelong ethics effortlessly.',
    definitions: [
      { term: 'Akụkọ Ifo (Igbo Folktale)', meaning: 'Imaginative oral stories featuring speaking animals, spirits, kings, and children—told mainly at dusk/night to entertain and teach ethics.' },
      { term: 'Mbe / Mbekwu (Tortoise)', meaning: 'The iconic crafty Igbo trickster character whose greed, clever schemes, or pride usually catch up with him—teaching listeners honesty!' },
      { term: 'Egwu N’ime Akụkọ (Story Chorus Song)', meaning: 'Rhythmic call-and-response refrain sung joyfully by all listeners at emotional peaks inside the tale.' },
      { term: 'Onye Akụkọ & Ndị Nlereanya', meaning: 'The expressive storyteller acting voices and gestures while the audience claps, echoes choruses, and guesses morals.' },
      { term: 'Ihe Mmụta (Moral Takeaway)', meaning: 'Clear practical lesson spoken at the close warning against envy, selfishness, disobedience, or ungratefulness.' },
    ],
    formulas: [
      { label: 'Traditional Akụkọ Ifo Ritual Frame', expression: 'Opening: "Chakpii!" → "Woo!" / "Otu mgbe n’ala ụmụ anụmanụ..."  |  Closing: "Ihe akụkọ a na-akụziri anyị bụ..."', notes: 'Notice why tales open in "the land of animals"—fables criticize real human vices safely using animal characters!' },
      { label: 'Classic Mbe Story Arc', expression: 'Problem (Famine/Feast) → Mbe’s Clever Trick → Greed/Overreach → Exposure & Cracked Shell + Clear Moral!', notes: 'Just like Chinua Achebe’s famous Tortoise-and-Birds feast tale in Things Fall Apart!' },
    ],
    sections: [
      {
        heading: 'How Mbe, Animals, and Stepchildren Teach Timeless Values',
        paragraphs: [
          'Two major threads shine in Akụkọ Ifo: Animal trickster fables starring Mbe (Tortoise), Agụ (Leopard), Enwe (Monkey), and Ụmụ Nnụnụ (Birds)—such as why Tortoise’s shell has patchwork cracks after flying to a sky feast under the name "Unu Niile" (All of You) and tumbling back down!',
          'Human/spirit moral tales also celebrate kindness and patience: e.g., an obedient humble orphan rewarded by riverside elders while a rude selfish peer suffers, teaching children compassion toward stepchildren and strangers.',
        ],
      },
      {
        heading: 'Why Chorus Songs and Moonlight Performance Matter',
        paragraphs: [
          'An Igbo folktale never stays quiet prose: whenever tension rises, the teller launches a haunting or playful song ("Egwu") while every child joins the refrain! Singing builds memory, rhythmic clapping ("ịkụ aka"), and communal warmth between grandparents and youths.',
          'Today, recording elders’ Akụkọ Ifo in books, radio dramas, and classrooms keeps indigenous storytelling vibrant even inside busy cities.',
        ],
      },
    ],
    typesList: [
      { name: 'Akụkọ Mbe (Trickster Fables)', description: 'Cunning tortoise schemes backfiring against fairness.', example: 'Mbe, Ụmụ Nnụnụ & Sky Feast.' },
      { name: 'Akụkọ Ihe Mere Eme / Etiology', description: 'Explaining playfully why nature looks a certain way.', example: 'Why tortoise shell is cracked; why bat flies at night.' },
      { name: 'Akụkọ Omume Ọma (Human Morals)', description: 'Contrasting patient kindness vs greedy jealousy.', example: 'The obedient orphan and the magic river pot.' },
    ],
    characteristics: [
      'Call-and-response opening ("Chakpii! — Woo!") and participatory songs.',
      'Animal characters talking, farming, and holding village meetings like humans.',
      'Clear poetic justice where greed, deceit, or cruelty receives punishment.',
      'Narrated traditionally after evening chores under moonlight.',
    ],
    advantages: [
      'Instils honesty, obedience, hospitality, and sharing playfully without harsh scolding.',
      'Develops listening memory, singing rhythm, and expressive Igbo speaking.',
      'Strengthens family closeness during evening gatherings.',
    ],
    disadvantages: [
      'Late-night screen habits have reduced live grandparent storytelling.',
      'Print transcripts lose vocal drama, facial acting, and drum claps.',
      'Children may misunderstand trickster tales if the moral lesson isn’t emphasized clearly.',
    ],
    table: {
      title: 'Famous Akụkọ Ifo Characters & Symbolic Traits',
      headers: ['Character', 'Igbo Name', 'Common Role in Folktales'],
      rows: [
        ['Tortoise', 'Mbe / Mbekwu', 'Clever, greedy schemer whose lies backfire'],
        ['Leopard / Lion', 'Agụ / Odum', 'Powerful strong ruler sometimes outsmarted by wit'],
        ['Birds', 'Ụmụ Nnụnụ', 'Generous community helpers tricked—later recover dignity'],
        ['Orphan / Stepchild', 'Nwa Enweghị Nne', 'Patient, polite hero rewarded for genuine kindness'],
      ],
    },
    diagram: {
      title: 'Performance Cycle of Akụkọ Ifo',
      ascii:
        '  Teller: "Chakpii!"  ──▶  Listeners: "Woo!"\n' +
        '         │\n' +
        '         ▼  Story Setup ("Otu mgbe...")  ⇄  Interactive Songs (Egwu)\n' +
        '         │\n' +
        '         ▼  Climax & Justice  ──▶  Final Lesson ("Ihe mmụta")',
      description: 'Interactive call, song refrains, and moral resolution inside Igbo storytelling.',
    },
    workedExamples: [
      {
        problem: 'Give TWO lessons youths learn from the famous tale where Mbe borrows feathers from birds and calls himself "Unu Niile" (All of You).',
        steps: [
          '1. Greed and deceit destroy friendships: Mbe ate all the feast alone by claiming "Unu Niile", angering the generous birds.',
          '2. Ingratitude brings ruin: When birds took back their feathers, Mbe fell and cracked his shell forever.',
        ],
        answer: '(1) Greed and deception ruin trust; (2) Ungrateful trickery eventually leads to downfall.',
      },
      {
        problem: 'Explain the role of songs inside Akụkọ Ifo.',
        steps: [
          'Songs break long narratives into joyful interactive moments.',
          'They unite teller and audience ("call and response") and hammer the story’s emotional message into memory.',
        ],
        answer: 'Songs encourage active audience participation, mark turning points, and make moral lessons unforgettable.',
      },
    ],
    keyPoints: [
      'Akụkọ Ifo are traditional Igbo moonlight folktales.',
      '"Chakpii! — Woo!" opens many traditional storytelling sessions.',
      'Mbe (Tortoise) is the classic trickster teaching warnings against greed.',
      'Chorus songs keep children actively participating throughout the tale.',
      'Every Akụkọ Ifo closes with a clear ethical lesson ("Ihe mmụta").',
    ],
    topicSummary:
      'Akụkọ Ifo unites imaginative animal and human fables, participatory songs, and memorable moral lessons as a cornerstone of Igbo oral heritage.',
    practiceQuestions: [
      { question: 'Who is the famous trickster tortoise in Igbo folktales?', options: ['Agụ', 'Mbe / Mbekwu', 'Enwe', 'Atụrụ'], answer: 'Mbe / Mbekwu', explanation: 'Mbe is the iconic crafty tortoise across Igbo stories.' },
      { question: 'What response traditionally answers the storyteller’s call "Chakpii!"?', options: ['Ndo!', 'Woo!', 'Biko!', 'Ka chi fọ!'], answer: 'Woo!', explanation: 'Chakpii! — Woo! focuses everyone eagerly on the tale.' },
      { question: 'Why did Mbe tell the birds to call him "Unu Niile" (All of You)?', options: ['He forgot his name', 'To greedily claim all the feast meant for everyone', 'To learn English', 'To hide from rain'], answer: 'To greedily claim all the feast meant for everyone', explanation: 'When hosts served "all of you", Mbe claimed every dish alone.' },
      { question: 'What does "Ihe mmụta" mean at the end of Akụkọ Ifo?', options: ['Song chorus', 'Moral lesson learned', 'Next riddle', 'Moonlight time'], answer: 'Moral lesson learned', explanation: 'Ihe mmụta summarizes the ethical takeaway.' },
      { question: 'When were Akụkọ Ifo traditionally told?', options: ['During morning harvest', 'In the evening under moonlight after chores', 'Inside silent exams', 'Before dawn cooking'], answer: 'In the evening under moonlight after chores', explanation: 'Daytime belonged to work; moonlight evenings belonged to stories.' },
      { question: 'Why do Igbo tales often use talking animals instead of naming real villagers?', options: ['Animals spoke ancient Igbo', 'To satirize human greed and pride safely without offending neighbours', 'Paper cost too much', 'Elders disliked trees'], answer: 'To satirize human greed and pride safely without offending neighbours', explanation: 'Animal masks let communities laugh at vices objectively.' },
    ],
  },
  {
    id: 'ng-igbo-t2-s7',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'Second Term',
    order: 15,
    title: 'Akwukwo ozi (Simple Letter Writing)',
    summary:
      'Formats for Akwụkwọ ozi Nkitị / Enyi (Informal Letter) vs Akwụkwọ ozi Gọọmentị / Nzụkọ (Formal Letter)—sender’s address, Igbo date, salutations, body, and authentic closings.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Writing a warm letter home to your parents in Umuahia or an official application to your school Principal—all in flawless Standard Igbo—is one of the easiest ways to lock in guaranteed WAEC marks! Every piece of Akwụkwọ Ozi has an exact place, from top-right addresses and Igbo months down to respectful sign-offs.',
    definitions: [
      { term: 'Akwụkwọ Ozi (Letter)', meaning: 'Written correspondence structured by strict layout conventions depending on whether the reader is family/friend or an official.' },
      { term: 'Akwụkwọ Ozi Enyi / Ezinụlọ (Informal)', meaning: 'Friendly personal letter to parents, siblings, or peers using ONE address (top right), NO title heading, and ending with first name only.' },
      { term: 'Akwụkwọ Ozi Gọọmentị / Nke Ọrụ (Formal)', meaning: 'Official letter to principals, commissioners, or editors with TWO addresses, clear subject heading ("Isiokwu"), polite body, and signature + full name.' },
      { term: 'Adreesị Onye Dere Akwụkwọ (Sender Address)', meaning: 'Top-right block listing school/compound, town, state, and proper Igbo date ("Ụbọchị 12 n’Ọnwa Anọ, 2026").' },
      { term: 'Mmechi Akwụkwọ Ozi (Subscription/Closing)', meaning: 'Final farewell formula: e.g., "Ọ bụ m enyi gị, Chidi" (informal) vs "Ọ bụ m nke gị n’eziokwu," + signature + full name (formal).' },
    ],
    formulas: [
      { label: 'Informal Igbo Letter Blueprint', expression: 'Sender Address + Igbo Date (Top Right) → "Enyi m ọma / Nne m ọma," → Warm Body → "Ọ bụ m nwa gị / enyi gị," + First Name ONLY', notes: 'Wait: NEVER add a formal title/subject heading or second address inside an informal letter!' },
      { label: 'Formal Igbo Letter Blueprint', expression: 'Sender Address + Date (Right) → Recipient Address (Left) → "Nna anyị / Maazị Onyeisi," → "ISIOKWU: ..." → Direct Body → "Ọ bụ m nke gị n’eziokwu," + Signature + Full Name', notes: 'Always underline or capitalize ISIOKWU cleanly in formal letters!' },
    ],
    sections: [
      {
        heading: 'Comparing Informal and Formal Igbo Letters Without Confusion',
        paragraphs: [
          'Exam markers spot layout mastery at one glance: Informal letters carry ONE address at the top right with an Igbo date ("Ụbọchị iri na ise n’Ọnwa Ise, 2026"), warm opening greetings asking after family health ("Kedu maka Nna na ụmụnne m?"), natural proverbs, and close cleanly with first name ONLY ("Nwa gị n’eziokwu, / Ngozi.").',
          'Formal letters carry TWO addresses (sender right, official recipient left e.g. "Onyeisi Ụlọ Akwụkwọ..."), formal salutation ("Maazị / Nna anyị,"), crisp underlined Subject Heading ("ARỊRỊỌ IJI HỌRỌ ỌBÁ AKWỤKWỌ"), zero slang or chit-chat, and end with "Ọ bụ m nke gị n’eziokwu," + handwritten signature + FULL surname & first name!',
        ],
      },
      {
        heading: 'Model Friendly Igbo Letter Excerpt',
        paragraphs: [
          'Top Right: Ụlọ Akwụkwọ Sekọndịrị Gọọmentị, / Owerri, / Imo Steeti. / Ụbọchị iri n’Ọnwa Asaa, 2026.',
          'Sample Greeting & Opening: "Nne m ọma, / Eji m obi ụtọ na ahụike na-edeere gị akwụkwọ ozi a. Kedu maka Nna m na ụmụnne m niile? Ihe kpatara m ji dee akwụkwọ ozi a bụ iji gwa gị na ule anyị agaala nke ọma, m ga-alọtakwa n’ụlọ n’izu na-abịa..." Closing: "Ọ bụ m nwa gị hụrụ gị n’anya, / Emeka."',
        ],
      },
    ],
    typesList: [
      { name: 'Ozi Enyi / Ezinụlọ (Informal)', description: '1 address, warm personal news, first name only.', example: 'Letter to mother or close classmate.' },
      { name: 'Ozi Gọọmentị (Formal)', description: '2 addresses, underlined Isiokwu, formal tone, full signature + surname.', example: 'Application to school Principal or Governor.' },
      { name: 'Ozi Mbipụta (Letter to Editor)', description: 'Formal layout addressing "Onye Nchịkọta Akụkọ" on public issues.', example: 'Proposing cleaner school roads or libraries.' },
    ],
    characteristics: [
      'Dates written strictly using Standard Igbo months ("Ọnwa Mbụ".."Ọnwa Iri na Abụọ").',
      'Punctuation: commas at street lines, full stop at state/date end, comma after salutation and closing.',
      'Polite respectful vocabulary ("Biko", "Maazị", "Daalụ") in formal correspondence.',
      'Zero English code-switching inside formal Igbo drafts.',
    ],
    advantages: [
      'Clean layout immediately guarantees structured format marks in BECE/WAEC.',
      'Trains disciplined formal communication for scholarships, jobs, and civic petitions.',
      'Strengthens natural reading/writing connection with family members.',
    ],
    disadvantages: [
      'Mixing informal and formal closings (e.g., adding surname to a friend’s letter) forfeits format marks.',
      'Writing raw English month names ("July 10") instead of "Ọnwa Asaa" violates Igbo exam rules.',
      'Skipping the recipient address on formal letters breaks standard etiquette.',
    ],
    table: {
      title: 'Informal vs Formal Akwụkwọ Ozi Format Rules',
      headers: ['Feature', 'Akwụkwọ Ozi Enyi (Informal)', 'Akwụkwọ Ozi Ọrụ (Formal)'],
      rows: [
        ['Addresses', '1 (Sender top-right)', '2 (Sender right + Recipient left)'],
        ['Subject Heading', 'NONE', 'YES — brief & underlined (ISIOKWU)'],
        ['Salutation', 'Enyi m Kenechi, / Nne m ọma,', 'Maazị, / Nna anyị Onyeisi,'],
        ['Tone / Idioms', 'Warm, affectionate, personal stories', 'Direct, courteous, zero slang'],
        ['Closing & Name', 'Ọ bụ m enyi gị, + First Name', 'Ọ bụ m nke gị n’eziokwu, + Signature + Full Name'],
      ],
    },
    diagram: {
      title: 'Formal Akwụkwọ Ozi Layout Grid',
      ascii:
        '                          [ Adreesị Onye Dere + Ụbọchị Igbo ]\n' +
        '  [ Adreesị Onye A Na-edegara ]\n' +
        '  Maazị Onyeisi,\n' +
        '           [ ISIOKWU AKWỤKWỌ OZI (Underlined) ]\n' +
        '  Body: Purpose → Supporting Details → Polite Closing Request\n' +
        '                          Ọ bụ m nke gị n’eziokwu,\n' +
        '                          (Mbinye aka / Signature)\n' +
        '                          Chidinma Okonkwo',
      description: 'Exact spatial blueprint required for formal Igbo letter questions.',
    },
    workedExamples: [
      {
        problem: 'Spot TWO layout mistakes if Adaobi writes to the Commissioner for Education using only ONE address and English date "14th June, 2026".',
        steps: [
          'Mistake 1: Writing to a Commissioner requires a Formal Letter (2 addresses: sender right + Commissioner’s official address left).',
          'Mistake 2: Standard Igbo letters must use Igbo dates ("Ụbọchị iri na anọ n’Ọnwa Isii, 2026"), NOT English "14th June".',
        ],
        answer: 'Missing recipient’s left-hand official address + using English date instead of Igbo ("Ọnwa Isii").',
      },
      {
        problem: 'Write a clean Igbo salutation and closing for a letter to a friend named Uche.',
        steps: [
          'Salutation: "Enyi m ọma Uche," (or "Enyi m Uche,").',
          'Closing: "Ọ bụ m enyi gị n’eziokwu," + First name only.',
        ],
        answer: 'Salutation: "Enyi m ọma Uche,"  |  Closing: "Ọ bụ m enyi gị n’eziokwu, / Obi."',
      },
    ],
    keyPoints: [
      'Informal letters: 1 address, warm tone, no title, first name only.',
      'Formal letters: 2 addresses, underlined Isiokwu, signature + full name.',
      'Write all dates using Standard Igbo months (Ọnwa Mbụ–Ọnwa Iri na Abụọ).',
      'Always greet politely before stating purpose in personal letters.',
      'Proofread punctuation, hyphens (na-/ga-), and sub-dots carefully.',
    ],
    topicSummary:
      'Igbo letter writing separates warm personal correspondence (1 address, informal close) from formal applications (2 addresses, Isiokwu heading, full signature).',
    practiceQuestions: [
      { question: 'How many addresses must appear in a formal Igbo application letter?', options: ['Zero', 'One', 'Two', 'Three'], answer: 'Two', explanation: 'Sender’s address sits top-right and recipient’s official address sits left.' },
      { question: 'Which letter type includes a capitalized/underlined "Isiokwu" (Subject Heading)?', options: ['Letter to a brother', 'Formal letter to Principal', 'Birthday card', 'Letter to grandmother'], answer: 'Formal letter to Principal', explanation: 'Formal letters require a crisp subject line right after the salutation.' },
      { question: 'How should "10th March, 2026" appear on an Igbo letter?', options: ['March 10, 2026', 'Ụbọchị iri n’Ọnwa Atọ, 2026', '10/03 only', 'Eke 2026'], answer: 'Ụbọchị iri n’Ọnwa Atọ, 2026', explanation: 'March is the 3rd month = Ọnwa Atọ.' },
      { question: 'Which sign-off ends an informal letter to a friend correctly?', options: ['Signature + Surname + Title', 'Ọ bụ m enyi gị, + First Name only', 'Maazị Onyeisi', 'Isiokwu'], answer: 'Ọ bụ m enyi gị, + First Name only', explanation: 'Informal letters end warmly with first name alone.' },
      { question: 'What is "Mbinye aka" at the bottom of a formal letter?', options: ['Postal stamp', 'Handwritten signature', 'Address', 'Proverb'], answer: 'Handwritten signature', explanation: 'Mbinye aka means signature.' },
      { question: 'Should slang expressions appear in a formal letter to an Editor?', options: ['Yes, everywhere', 'No—keep language courteous and standard', 'Only in addresses', 'Only in Isiokwu'], answer: 'No—keep language courteous and standard', explanation: 'Formal letters require polite standard Igbo.' },
    ],
  },
  {
    id: 'ng-igbo-t2-s8',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'Second Term',
    order: 16,
    title: 'Second Term Igbo Reading & Grammar',
    summary:
      'Integrated Second Term reading comprehension ("Ọgụgụ na Aghọtaazaa"), hyphenation & vowel-harmony accuracy drills ("na- / ga-"), tonal minimal checks, and midterm-to-terminal mastery.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Reading an Igbo passage fluently is like riding a smooth bicycle: once vowel harmony, hyphenated verbs ("na-eri", "ga-abịa"), sub-dots (ị, ọ, ụ), and context clues click together, stories come alive without slow stumbling! This consolidation chapter sharpens reading comprehension ("Aghọtaazaa") and grammar precision across Term 2.',
    definitions: [
      { term: 'Aghọtaazaa (Reading Comprehension)', meaning: 'Reading an Igbo passage attentively to answer factual, inferential, proverb, and vocabulary questions accurately.' },
      { term: 'Ndakorịta Ụdaume N’Ahịrịokwu', meaning: 'Maintaining strict Heavy (e, i, o, u) vs Light (a, ị, ọ, ụ) harmony across pronouns, verbs, and prefixes inside sentences.' },
      { term: 'Nkọwa Okwu N’Ebe Ọ Nọ (Contextual Meaning)', meaning: 'Inferring what an unfamiliar Igbo word or proverb means from surrounding sentences inside a passage.' },
      { term: 'Idekọta Na- / Ga- (Standard Hyphenation)', meaning: 'Joining auxiliary markers cleanly with hyphens: "na-arụ", "ga-enye" (NEVER writing "naarụ" or "ga enye").' },
      { term: 'Ntụle Okwu (Grammar Error Spotting)', meaning: 'Detecting and fixing missing dots, swapped adjectives, wrong subject pronouns (O/Ọ), or broken past "-rV" endings.' },
    ],
    formulas: [
      { label: 'Three-Check Igbo Sentence Audit', expression: '1. Sub-dots (ị, ọ, ụ, ṅ)  +  2. Verb Hyphens (na-, ga-)  +  3. Pronoun Harmony (I/O Heavy vs Ị/Ọ Light)', notes: 'Running these three rapid checks eliminates 90% of common student writing mistakes!' },
      { label: 'Comprehension Strategy (SQ3R Igbo)', expression: 'Read Questions First → Scan Passage Carefully → Underline Key Names/Proverbs → Answer Directly in Clean Igbo!', notes: 'Never copy huge unrelated paragraphs blindly—lift only exact answers cleanly!' },
    ],
    sections: [
      {
        heading: 'Guided Passage Analysis: Traditional Feast in Umunna',
        paragraphs: [
          'Read carefully: "N’ụbọchị Eke gara aga, Maazị Okafor kpọrọ ndị ụmụnna ya ka ha bịa rie nri Iri Ji ọhụrụ n’ụlọ ya dị n’Awka. Mgbe ha bịaruru, o nyere ha ọjị Igbo gbara ibe anọ. Ha gọrọ ọjị, rie ji esiri esi na ofe onugbu, ma kpaa nkata n’udo. N’ikpeazụ, onye okenye kwuru sị, ‘Igwe bụ ike’."',
          'Test your eye immediately: Market day = Eke; Lobe count = ibe anọ (4 lobes = peace!); Dish = ji + ofe onugbu; Harmony = "o nyere" (Heavy "nye" picks "O"!) vs "kpọrọ" (Light "-rọ"!) and proverb "Igwe bụ ike" (Unity is strength)!',
        ],
      },
      {
        heading: 'Fixing the Five Most Common Igbo Grammar Slip-Ups',
        paragraphs: [
          'Slip 1: Writing "O zụrụ" instead of "Ọ zụrụ" (Light "ụ" requires "Ọ"). Slip 2: Writing "na abịa" without hyphen instead of "na-abịa". Slip 3: Writing "ọcha uwe" instead of "uwe ọcha" (adjective goes AFTER noun!).',
          'Slip 4: Using "-ghị" wrongly without vowel prefix ("O meghị" ✓ vs "O megi" ✗). Slip 5: Mixing "ụkwụ" (leg) and "ukwu" (big/waist) by dropping dots.',
        ],
      },
    ],
    typesList: [
      { name: 'Aghọtaazaa (Passage Skills)', description: 'Literal recall, proverb explanation, title selection, and inference.', example: 'Why did Okafor present 4-lobe kola?' },
      { name: 'Asụsụ & Ọkpụkpụ Okwu (Syntax & Dots)', description: 'Fixing pronoun harmony, past suffixes, and sub-dots.', example: 'O riri (Heavy) vs Ọ gụrụ (Light).' },
      { name: 'Njikọ Term 2 (Content Review)', description: 'Body parts, Igbo soups, dressing, market days, proverbs, tales, letters.', example: 'Eke–Orie–Afọ–Nkwọ, Isi Agu, Akwete.' },
    ],
    characteristics: [
      'Integration of cultural reading with exact grammatical mechanics.',
      'Strict verification of Standard Onwu orthography hyphens and dots.',
      'Contextual interpretation of embedded Ilu proverbs inside prose.',
      'Active error-correction practice building self-editing confidence.',
    ],
    advantages: [
      'Sharpens reading speed and comprehension accuracy simultaneously.',
      'Turns passive grammar rules into automatic writing habits.',
      'Consolidates all Term 2 culture and vocabulary cleanly before exams.',
    ],
    disadvantages: [
      'Rushing through comprehension questions without re-reading the passage causes missed details.',
      'Ignoring tiny tone or sub-dot cues leads to misreading minimal pairs.',
      'Dialect habits in spoken home Igbo sometimes creep into Standard Igbo scripts unless edited carefully.',
    ],
    table: {
      title: 'Common Igbo Writing Errors vs Corrected Standard Forms',
      headers: ['Faulty Draft', 'Error Type', 'Corrected Standard Igbo'],
      rows: [
        ['O zụrụ akpa', 'Pronoun Harmony mismatch', 'Ọ zụrụ akpa (Light ụ → Ọ)'],
        ['Anyị na agụ akwụkwọ', 'Missing auxiliary hyphen', 'Anyị na-agụ akwụkwọ'],
        ['ọhụrụ ụlọ', 'Adjective before noun', 'ụlọ ọhụrụ'],
        ['Ha biara unyahu', 'Missing sub-dots (ị, ụ)', 'Ha bịara ụnyahụ'],
        ['Ọ nwere ukwu abụọ (feet)', 'Dot omission changes "leg" to "waist"', 'Ọ nwere ụkwụ abụọ'],
      ],
    },
    diagram: {
      title: 'Igbo Grammar & Reading Self-Check Loop',
      ascii:
        '  [ Read Sentence ]\n' +
        '       ├─▶ Check Subject Harmony:  I/O + Heavy?  |  Ị/Ọ + Light?\n' +
        '       ├─▶ Check Verb Mechanics:   na-/ga- hyphen?  |  -rV past echo?\n' +
        '       └─▶ Check Noun & Dots:      Noun first?  |  ị, ọ, ụ, ṅ dotted?',
      description: 'Quick three-step edit ensuring clean Standard Igbo comprehension answers.',
    },
    workedExamples: [
      {
        problem: 'Spot and fix THREE errors in this Igbo sentence: "Ọ riri ofe onugbu n’ụlọ ọma m, ma nwanne m na abịa echi."',
        steps: [
          '1. Check "Ọ riri": Verb "ri" uses Heavy vowel "i", so subject MUST be Heavy "O" → "O riri".',
          '2. Check "na abịa": Continuous auxiliary "na-" MUST carry a hyphen → "na-abịa".',
          '3. Verify "ụlọ ọma m", "ofe onugbu", "echi": All dots and word orders (noun + adj + poss) are correct!',
        ],
        answer: 'Two key fixes needed ("O riri" + "na-abịa") → "O riri ofe onugbu n’ụlọ ọma m, ma nwanne m na-abịa echi."',
      },
      {
        problem: 'From the sample passage above, why did Maazị Okafor celebrate with 4-lobe kola and say "Igwe bụ ike"?',
        steps: [
          'He hosted his paternal kindred (Ụmụnna) for New Yam celebration.',
          '4-lobe kola (ibe anọ) symbolizes peace and the four Igbo market days; "Igwe bụ ike" reinforces kindred unity.',
        ],
        answer: 'He celebrated New Yam peace and family solidarity ("Igwe bụ ike" = unity is strength) with his Ụmụnna.',
      },
    ],
    keyPoints: [
      'Aghọtaazaa tests comprehension of facts, idioms, and proverbs in context.',
      'Always hyphenate "na-" and "ga-" auxiliaries before participle verbs.',
      'Match Heavy verbs with I/O and Light verbs with Ị/Ọ.',
      'Keep nouns strictly before adjectives and possessives ("ụlọ ọhụrụ m").',
      'Always re-check sub-dots on ị, ọ, ụ so meanings never shift.',
    ],
    topicSummary:
      'Second Term consolidation strengthens Igbo reading comprehension alongside strict accuracy in vowel harmony, verb hyphens, word order, and sub-dot orthography.',
    practiceQuestions: [
      { question: 'Which sentence obeys Standard Igbo hyphenation rules?', options: ['Ha na eri ji', 'Ha naeri ji', 'Ha na-eri ji', 'Ha-na eri ji'], answer: 'Ha na-eri ji', explanation: 'Auxiliary "na-" always connects to the main participle via a hyphen.' },
      { question: 'Pick the grammatically harmonious Igbo sentence.', options: ['Ọ riri nri', 'O riri nri', 'Ọ dere akwụkwọ', 'O gụrụ akwụkwọ'], answer: 'O riri nri', explanation: 'Heavy "ri" pairs cleanly with Heavy "O".' },
      { question: 'Correct the word order of "ojii akpa m".', options: ['m ojii akpa', 'akpa ojii m', 'akpa m ojii’s', 'ojii m akpa'], answer: 'akpa ojii m', explanation: 'Head noun → adjective → possessive pronoun ("akpa ojii m").' },
      { question: 'What does "Aghọtaazaa" examine?', options: ['Drumming speed', 'Reading passage comprehension & answering questions', 'Cooking recipes', 'Weaving loom width'], answer: 'Reading passage comprehension & answering questions', explanation: 'Aghọtaazaa literally means "understand and answer".' },
      { question: 'Which word needs a sub-dot to mean "yesterday"?', options: ['unyahu', 'ụnyahụ', 'echi', 'taa'], answer: 'ụnyahụ', explanation: 'Both "u" vowels in ụnyahụ carry sub-dots.' },
      { question: 'Identify the correct past tense of "bịa" (come).', options: ['bịarụ', 'bịara', 'bịere', 'na-abịa'], answer: 'bịara', explanation: 'Stem vowel "a" echoes in "-rV" → bịara.' },
    ],
  },
];
