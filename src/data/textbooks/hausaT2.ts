import type { ExtraSubjectTopic } from '../../types';

export const HAUSA_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-hau-2',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'Second Term',
    order: 9,
    title: 'Abincin Hausa (Traditional Hausa Foods)',
    summary:
      'Signature Northern Nigerian Hausa staples (Tuwon Shinkafa, Tuwon Masara, Fura da Nono, Masa/Waina, Ɗan Wake, Kosai) and nourishing soups (Miyar Kuka, Miyar Kubewa, Miyar Taushe, Kilishi, Suya).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Catch the smoky spice of sizzling Tsire/Suya at dusk in Kaduna, ladle silky green Miyar Kuka over piping-hot Tuwon Shinkafa, or cool an afternoon thirst with chilled creamy Fura da Nono! Hausa culinary heritage blends millet, sorghum, rice, cowpeas, groundnuts, and rich aromatic spices into deeply nourishing meals.',
    definitions: [
      { term: 'Tuwo (Grain Swallow)', meaning: 'Soft moulded starch staple cooked from mashed rice ("Tuwon Shinkafa"), maize ("Tuwon Masara"), or guinea corn ("Tuwon Dawa"), eaten cleanly with rich soups.' },
      { term: 'Miya (Traditional Hausa Soup)', meaning: 'Nutritious accompaniments such as Miyar Kuka (baobab-leaf soup), Miyar Kubewa (okra), Miyar Taushe (pumpkin-peanut soup), and Miyar Wake.' },
      { term: 'Fura da Nono (Millet & Sour Milk)', meaning: 'Iconic Northern beverage combining spiced pounded millet balls ("Fura") mashed smoothly into fresh fermented cow’s milk ("Nono")!' },
      { term: 'Masa / Waina & Ɗan Wake', meaning: 'Golden fermented rice cakes ("Masa/Waina") fried in clay dimple pans, and hearty bean-cassava dumplings ("Ɗan Wake") tossed in yaji pepper and groundnut oil.' },
      { term: 'Suya / Tsire & Kilishi', meaning: 'World-famous Hausa grilled spiced beef skewers ("Tsire/Suya") coated in groundnut "Kuli-kuli" spice ("Yaji") and thin sun-dried spiced beef jerky ("Kilishi").' },
    ],
    formulas: [
      { label: 'Classic Balanced Northern Plate', expression: 'Tuwon Shinkafa / Masara (Grain Energy)  +  Miyar Taushe / Kuka (Vitamins & Greens)  +  Nama / Kifi (Protein)', notes: 'Wait: Note how Miyar Taushe blends sweet pumpkin ("kabewa") + groundnut paste + spinach ("alayyaho") + locust beans ("dadawa")!' },
      { label: 'Iconic Refreshing Duo', expression: 'Spiced Millet Balls ("Fura")  +  Chilled Fermented Milk ("Nono")  =  Probiotic Calcium & Energy Meal!', notes: 'Sold cleanly across markets in traditional decorated gourds ("ƙwarya")!' },
    ],
    sections: [
      {
        heading: 'Grain Staples, Soups (Miya), and Street Delicacies',
        paragraphs: [
          'Northern Nigeria’s savannah soils yield abundant rice ("shinkafa"), millet ("gero"), sorghum/guinea corn ("dawa"), maize ("masara"), and groundnuts ("gyada"). Rice is boiled until tender and mashed into velvety "Tuwon Shinkafa"; roasted peanuts are pressed for golden cooking oil ("man gyada") and rolled into crunchy "Kuli-kuli" snacks!',
          'Soups pair brilliantly with Tuwo: "Miyar Kuka" uses powdered dried baobab leaves rich in calcium and vitamin C; "Miyar Kubewa" blends okra and smoked fish/meat; "Miyar Taushe" pairs pumpkin with roasted groundnut paste and tangy sorrel leaves ("yakuwa").',
        ],
      },
      {
        heading: 'Fura da Nono, Masa, Kunun Gyada, and Dining Etiquette',
        paragraphs: [
          'Breakfasts shine with warm fermented bean cakes ("Kosai") alongside spicy millet porridge ("Koko" or rice-peanut gruel "Kunun Gyada"), fluffy fermented rice "Masa", or steamed cowpea "Alale / Moinmoin".',
          'At table, Hausa hospitality begins cleanly with "Bismillah" (washing right hands first), eating neatly from one’s own edge of a shared tray ("faranti") using the right hand ("hannun dama") only, and thanking hosts warmly ("An ci lafiya! / Mun gode!").',
        ],
      },
    ],
    typesList: [
      { name: 'Tuwo & Miya (Main Swallow Meals)', description: 'Tuwon Shinkafa/Masara/Dawa paired with Miyar Kuka, Taushe, or Kubewa.', example: 'Tuwon shinkafa da miyar taushe.' },
      { name: 'Fura, Koko & Kunu (Drinks/Gruels)', description: 'Nutritious grain beverages and fermented milk.', example: 'Fura da nono, Kunun aya (tiger-nut milk), Kunun zaki.' },
      { name: 'Suya, Kilishi & Snacks', description: 'Spiced meats and fried/steamed bean/rice treats.', example: 'Tsire/Suya, Kilishi, Masa, Ɗan Wake, Kosai.' },
    ],
    characteristics: [
      'Extensive creative use of savannah grains (gero, dawa, shinkafa, masara) and groundnuts.',
      'Signature fermented locust-bean seasoning ("Dadawa") and aromatic ginger-clove-peanut "Yaji" spice.',
      'Natural dairy pairings ("Nono", "Kindirmo") thanks to pastoral cattle heritage.',
      'Strict right-hand ("hannun dama") dining courtesy around shared bowls.',
    ],
    advantages: [
      'Baobab-leaf Miyar Kuka, tiger-nut Kunun Aya, and Nono provide high calcium, fibre, and probiotics.',
      'Kilishi and Kuli-kuli preserve meat and peanuts cleanly for months without refrigerators.',
      'Street-food crafts (Masa, Kosai, Suya) generate vital daily family income.',
    ],
    disadvantages: [
      'Poorly stored grains or groundnuts risk mould/aflatoxin unless sun-dried well.',
      'Unpasteurized milk ("Nono") must come from healthy cows and clean vessels to avoid stomach infection.',
      'Over-salting yaji or excessive deep-frying raises grease intake.',
    ],
    table: {
      title: 'Famous Hausa Dishes & Core Ingredients',
      headers: ['Dish Name', 'Main Ingredients', 'Signature Taste / Pairing'],
      rows: [
        ['Tuwon Shinkafa', 'Short-grain rice mashed smooth', 'Soft white swallow paired with Miyar Taushe/Kuka'],
        ['Miyar Kuka', 'Dried baobab-leaf powder + dadawa', 'Velvety, smooth dark-green traditional soup'],
        ['Fura da Nono', 'Spiced millet balls + fermented cow milk', 'Cool creamy lunch drink'],
        ['Masa / Waina', 'Fermented rice batter in clay pan', 'Crisp-edged pillowy cakes with yaji or honey'],
        ['Kilishi', 'Sun-dried spiced lean beef slices', 'Long-keeping chewy savoury jerky with groundnut paste'],
      ],
    },
    diagram: {
      title: 'From Savannah Farm to Hausa Table',
      ascii:
        '  Gero (Millet) ────────▶ Fura da Nono / Koko\n' +
        '  Shinkafa (Rice) ──────▶ Tuwon Shinkafa / Masa\n' +
        '  Gyada (Groundnut) ────▶ Man Gyada Oil / Kuli-Kuli / Yaji Spice\n' +
        '  Kuka (Baobab Leaf) ───▶ Miyar Kuka Soup',
      description: 'Four iconic Northern crops transforming into staple foods, oils, and soups.',
    },
    workedExamples: [
      {
        problem: 'Explain the difference between "Tsire (Suya)" and "Kilishi", and identify the main nutty spice mix used on both.',
        steps: [
          'Tsire (Suya) is skewered fresh beef coated in spice and roasted directly over hot charcoal embers for immediate eating.',
          'Kilishi is thinly sliced lean beef marinated in spiced groundnut paste and dried in bright sun before brief grilling so it stores for weeks!',
          'Both rely on aromatic peanut-pepper spice mix called "Yaji".',
        ],
        answer: 'Tsire is freshly charcoal-grilled skewers; Kilishi is sun-dried spiced jerky—both seasoned with Yaji spice.',
      },
      {
        problem: 'Identify what plant produces "Miyar Kuka" and what dairy ingredient pairs with "Fura".',
        steps: [
          'Kuka = dried, powdered leaves of the Baobab tree.',
          'Fura (spiced millet) pairs traditionally with Nono (fresh fermented cow’s milk).',
        ],
        answer: 'Miyar Kuka uses Baobab leaves; Fura pairs with Nono (fermented milk).',
      },
    ],
    keyPoints: [
      'Tuwon Shinkafa, Tuwon Masara, and Tuwon Dawa are cornerstone grain swallows.',
      'Miyar Kuka (baobab), Miyar Taushe (pumpkin/peanut), and Miyar Kubewa (okra) are classic soups.',
      'Fura da Nono unites spiced millet with fresh fermented cow’s milk.',
      'Masa/Waina, Ɗan Wake, Kosai, Kuli-kuli, Tsire/Suya, and Kilishi showcase rich Hausa snacks.',
      'Eat neatly from your side of shared dishes using only the right hand ("hannun dama").',
    ],
    topicSummary:
      'Hausa traditional cuisine transforms savannah grains, groundnuts, baobab leaves, and fresh dairy into balanced, flavourful dishes like Tuwo, Miyar Kuka, Fura da Nono, Masa, and Kilishi.',
    practiceQuestions: [
      { question: 'Which tree leaves are dried and powdered to cook "Miyar Kuka"?', options: ['Mango leaves', 'Baobab tree leaves (Kuka)', 'Palm fronds', 'Bitterleaf'], answer: 'Baobab tree leaves (Kuka)', explanation: 'Kuka is the Hausa name for the baobab tree.' },
      { question: 'What two main items make up "Fura da Nono"?', options: ['Rice & beans', 'Spiced millet balls & fermented cow milk', 'Yam & palm oil', 'Wheat & honey'], answer: 'Spiced millet balls & fermented cow milk', explanation: 'Fura is pounded spiced millet; Nono is fermented cow milk.' },
      { question: 'How does "Kilishi" differ from regular roasted "Tsire/Suya"?', options: ['Kilishi is boiled fish', 'Kilishi is thin-sliced beef marinated and sun-dried for long storage', 'Kilishi uses zero spice', 'Tsire is raw fruit'], answer: 'Kilishi is thin-sliced beef marinated and sun-dried for long storage', explanation: 'Sun-drying preserves Kilishi for weeks.' },
      { question: 'Which dish consists of fermented rice cakes cooked in round clay moulds?', options: ['Ɗan Wake', 'Masa / Waina', 'Miyar Kubewa', 'Kuli-kuli'], answer: 'Masa / Waina', explanation: 'Masa (or Waina) is golden pan-cooked fermented rice cake.' },
      { question: 'What is "Dadawa" in traditional Hausa soups?', options: ['Cane sugar', 'Fermented locust bean seasoning', 'Cooking spoon', 'Lemon juice'], answer: 'Fermented locust bean seasoning', explanation: 'Dadawa gives deep savoury aroma to Miya soups.' },
      { question: 'Which hand must always be used at table according to Hausa dining etiquette?', options: ['Left hand', 'Right hand (Hannun dama)', 'Either hand randomly', 'Both elbows'], answer: 'Right hand (Hannun dama)', explanation: 'Eating with the right hand shows clean hygiene and manners.' },
    ],
  },
  {
    id: 'ng-hausa-t2-s2',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'Second Term',
    order: 10,
    title: 'Tufafi (Traditional Hausa Clothing)',
    summary:
      'Regal Hausa men’s attire ("Babban Riga", "Kaftani", "Wando", "Hula Zanna Bukar", "Rawani" turban) and graceful women’s dress ("Atamfa / Zani", "Riga", "Gyale / Hijabi", "Lalle" henna art).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Watch an Emir’s Durbar procession in Kano or a joyful Eid celebration in Zaria—billowing hand-embroidered "Babban Riga" gowns glistening beside tall "Zanna Bukar" caps, royal "Rawani" turbans, and ladies’ sweeping "Zani" and "Gyale" shawls! Hausa clothing ("Tufafi") expresses dignity, modesty, and centuries of world-class embroidery craft.',
    definitions: [
      { term: 'Babban Riga (Grand Flowing Gown)', meaning: 'Iconic wide three-piece Hausa men’s outer robe featuring heavy hand- or machine-stitched embroidery ("Aska Biyu / Aska Takwas") across chest and back.' },
      { term: 'Kaftani & Wando (Tunic & Trousers)', meaning: 'Tailored long-sleeved inner tunic ("Kaftani" / "’Yar Shara") worn over comfortable drawstring trousers ("Wando").' },
      { term: 'Hula & Rawani (Caps & Royal Turban)', meaning: 'Distinct embroidered Hausa skullcaps—famous "Hular Zanna Bukar" and "Dara"—or wrapped cloth turban ("Rawani") worn by emirs, scholars, and titleholders.' },
      { term: 'Zani, Riga da Gyale (Women’s Attire)', meaning: 'Modest graceful female outfit pairing patterned wrapper ("Zani") and tailored blouse ("Riga") draped with sheer shoulder veil ("Gyale") or "Hijabi".' },
      { term: 'Lalle (Traditional Henna Art)', meaning: 'Natural reddish-brown plant-paste patterns ("Kunshi / Lalle") decorating brides’ and women’s palms and feet for Eid and weddings.' },
    ],
    formulas: [
      { label: 'Complete Men’s Ceremonial Outfit Formula', expression: 'Wando (Trousers) + Kaftani / Riga (Inner) + Babban Riga (Embroidered Gown) + Hular Zanna Bukar / Rawani', notes: 'Wait: Note classic Kano dye pits ("Karofi") have dyed Hausa indigo robes ("Saki / Turkudi") for over 500 years!' },
      { label: 'Complete Women’s Festive Outfit Formula', expression: 'Zani (Wrapper) + Riga (Top) + Dankwali (Headtie) + Gyale / Mayafi (Veil/Shawl) + Lalle (Henna)', notes: 'Respectful modesty ("Suturta jiki") and spotless neatness remain top values across all Hausa fashion!' },
    ],
    sections: [
      {
        heading: 'Hand Embroidery, Kano Indigo Pits, and Royal Turbans',
        paragraphs: [
          'Northern Nigerian cities—especially Kano ("Kofar Mata" dye pits), Katsina, and Sokoto—rank among West Africa’s oldest textile workshops! Traditional cloth woven on narrow looms ("Fari" / "Saki") and dyed shiny indigo ("Turkudi") was sewn into majestic Babban Riga adorned with geometric knot embroidery ("Dinkin Hannu / Aska").',
          'Men’s caps tell stories too: stiff geometric "Hular Zanna Bukar" (originally associated with Borno-Hausa craft) tops modern Kaftani outfits across Nigeria, while wrapping a long fine "Rawani" turban honours traditional emirate leaders ("Sarakuna") and religious scholars ("Malamai").',
        ],
      },
      {
        heading: 'Women’s Grace: Atamfa, Gyale, and Bridal Lalle Tradition',
        paragraphs: [
          'Hausa women favour crisp vibrant cotton "Atamfa" (wax prints), flowing lace, or shimmering "Shadda" brocade sewn cleanly into long fitted "Riga" blouses and sweeping "Zani" wrappers, complemented by an artfully draped "Gyale" (veil shawl) or modest "Hijabi".',
          'Before weddings ("Auren Gargajiya") and Sallah feasts, skilled female artists apply crushed green henna leaves ("Lalle") to dye lace-like crimson patterns across hands and feet—celebrated as joyous beauty and blessing!',
        ],
      },
    ],
    typesList: [
      { name: 'Babban Riga & Kaftani', description: 'Layered breathable men’s robes suited for warm savannah breezes.', example: 'Embroidered white Shadda Babban Riga.' },
      { name: 'Hula & Rawani (Headgear)', description: 'Embroidered Zanna Bukar caps and wrapped ceremonial turbans.', example: 'Hular Zanna Bukar, Rawani.' },
      { name: 'Zani, Gyale & Lalle', description: 'Women’s wrapper, blouse, veil shawl, and henna hand-art.', example: 'Atamfa + Gyale + Kunshin Lalle.' },
    ],
    characteristics: [
      'Loose, airy ventilation ideal for dry tropical sunshine and Harmattan cool nights.',
      'Intricate geometric embroidery motifs ("Aska Biyu", "Dara") concentrated on chest pockets and necklines.',
      'Modest, dignified coverage across both male and female outfits.',
      'Deep historic ties to Kano’s centuries-old indigo dye pits ("Kofar Mata").',
    ],
    advantages: [
      'Employs thousands of tailors ("Teloli"), cap-weavers, embroiderers, and henna artists across Nigeria.',
      'Looks effortlessly dignified at weddings, Friday prayers, and national ceremonies.',
      'Natural breathable cotton and Shadda damask feel comfortable in warm climates.',
    ],
    disadvantages: [
      'Heavy starched Babban Riga takes extra laundering care ("wanki da guga").',
      'Authentic hand-embroidered Shadda gowns cost far more than plain machine-sewn Kaftani.',
      'Cheap synthetic printed imitations undercut slow artisan Zanna cap weavers.',
    ],
    table: {
      title: 'Signature Pieces of Hausa Traditional Attire',
      headers: ['Hausa Name', 'English Description', 'Worn By / Occasion'],
      rows: [
        ['Babban Riga', 'Wide embroidered flowing outer robe', 'Men — formal feasts, Sallah, weddings'],
        ['Kaftani', 'Tailored mid-length tunic + Wando trousers', 'Men — daily & office elegance'],
        ['Hular Zanna Bukar', 'Geometric hand-stitched stiff cap', 'Men — worn tilted slightly with Kaftani'],
        ['Rawani', 'Long wrapped cloth turban', 'Emirs, chiefs, scholars, grooms'],
        ['Zani & Gyale', 'Patterned wrapper & graceful shoulder veil', 'Women — daily dignity & celebrations'],
        ['Lalle (Kunshi)', 'Natural plant henna skin patterns', 'Brides & women at festivals'],
      ],
    },
    diagram: {
      title: 'Layered Men’s & Women’s Hausa Ensemble',
      ascii:
        '      MEN (SALLAH / DURBAR)               WOMEN (FESTIVE)\n' +
        '     [ Hular Zanna / Rawani ]           [ Dankwali + Gyale / Hijabi ]\n' +
        '   /   [ Babban Riga Gown ]  \\             [ Riga (Fitted Top) ]\n' +
        '       [ Kaftani (Inner) ]                 [ Zani (Long Wrapper) ]\n' +
        '       [ Wando (Trousers) ]             [ Takalmi + Lalle Art ]',
      description: 'Traditional garment layering balancing airflow, modesty, and embroidery craft.',
    },
    workedExamples: [
      {
        problem: 'Differentiate between "Babban Riga", "Kaftani", and "Rawani" in men’s Hausa attire.',
        steps: [
          'Babban Riga is the wide, billowing outer ceremonial robe with heavy chest embroidery.',
          'Kaftani is the sleeker long-sleeved tunic worn daily or underneath a Babban Riga.',
          'Rawani is the long cloth wrapped ceremonially as a royal/scholarly turban.',
        ],
        answer: 'Babban Riga = wide embroidered outer gown; Kaftani = sleeker tailored tunic; Rawani = wrapped turban.',
      },
      {
        problem: 'What is "Lalle" and which historic Kano site is famed for cloth dyeing?',
        steps: [
          'Lalle is natural henna paste applied on hands and feet for weddings and Eid.',
          'Kofar Mata Dye Pits in Kano are celebrated across West Africa for centuries-old indigo dyeing.',
        ],
        answer: 'Lalle = natural henna body art; Kofar Mata Dye Pits (Kano).',
      },
    ],
    keyPoints: [
      'Men wear Wando, Kaftani, Babban Riga, and Hular Zanna Bukar or Rawani turban.',
      'Women wear Zani (wrapper), Riga (top), Dankwali, and Gyale/Hijabi veil.',
      'Lalle (henna) beautifies hands and feet naturally during weddings and Sallah.',
      'Kano’s Kofar Mata pits represent centuries of Hausa indigo dyeing heritage.',
      'Modesty, neatness ("tsafta"), and fine embroidery define Hausa fashion.',
    ],
    topicSummary:
      'Traditional Hausa clothing blends airy modesty and exquisite embroidery—from men’s Babban Riga and Zanna caps to women’s Zani, Gyale, and Lalle art.',
    practiceQuestions: [
      { question: 'What is the wide, heavily embroidered outer gown worn by Hausa men?', options: ['Wando', 'Babban Riga', 'Gyale', 'Lalle'], answer: 'Babban Riga', explanation: 'Babban Riga ("big gown") is the grand ceremonial outer robe.' },
      { question: 'Which famous geometric stiff cap accompanies Hausa Kaftani wear?', options: ['Abẹ́tí-ajá', 'Hular Zanna Bukar', 'Gèlè', 'Okpu Mmee'], answer: 'Hular Zanna Bukar', explanation: 'Zanna Bukar is the iconic stitched Northern Nigerian cap.' },
      { question: 'What does "Rawani" refer to?', options: ['Leather sandal', 'Wrapped royal or scholarly turban', 'Henna leaf', 'Embroidered trouser'], answer: 'Wrapped royal or scholarly turban', explanation: 'Emirs and elders wrap long cloth into a dignified Rawani turban.' },
      { question: 'What is "Gyale" in women’s Hausa dressing?', options: ['Shoulder shawl / sheer veil', 'Wooden necklace', 'Shoe lace', 'Market basket'], answer: 'Shoulder shawl / sheer veil', explanation: 'Gyale drapes gracefully over the head/shoulders with Zani and Riga.' },
      { question: 'Which natural dye adorns hands and feet before Hausa weddings and Sallah?', options: ['Chalk', 'Lalle (henna)', 'Indigo mud', 'Palm oil'], answer: 'Lalle (henna)', explanation: 'Crushed Lalle leaves stain intricate reddish-brown patterns.' },
      { question: 'Which historic site in Kano is renowned for traditional indigo cloth dyeing?', options: ['Kofar Mata Dye Pits', 'Zuma Rock', 'Yankari Gate', 'Ogbunike Cave'], answer: 'Kofar Mata Dye Pits', explanation: 'Kofar Mata has operated indigo dye pits for over five centuries.' },
    ],
  },
  {
    id: 'ng-hausa-t2-s3',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'Second Term',
    order: 11,
    title: 'Kasuwa da Ciniki (Market Trading & Bargaining)',
    summary:
      'Famous Northern Hausa markets (Kasuwar Kurmi Kano, Central Market Kaduna, Monday Market), polite bargaining dialogue ("Nawa ne?", "A rage mini"), Naira counting, and honest commerce ethics.',
    readMinutes: 16,
    notes: [],
    introduction:
      'For over 500 years, Kano’s Kasuwar Kurmi welcomed caravans carrying leather, woven cloth, kola nuts, and grains across West Africa! Today, bargaining politely ("Ciniki") in any Hausa market remains an art of friendliness—starting with warm "Sannu!" and fair give-and-take rather than rude arguments.',
    definitions: [
      { term: 'Kasuwa & Ciniki (Market & Bargaining)', meaning: 'Organized buying and selling hub ("Kasuwa") alongside respectful price negotiation ("Ciniki" / "Sayarwa da Saya").' },
      { term: 'Mai Saye & Mai Sayarwa (Buyer & Seller)', meaning: 'Customer purchasing goods ("Mai saye" / "Abokin ciniki") and trader selling wares ("Mai sayarwa" / "Ɗan kasuwa").' },
      { term: 'Nawa Ne? (How Much Is It?)', meaning: 'Universal polite opening question to ask the price of grains, cloth, meat, or vegetables ("Nawa ne wannan?").' },
      { term: 'Rage Farashi (Lowering Price)', meaning: 'Courteous bargaining request: "Don Allah a rage mini!" ("Please reduce it for me!") vs seller’s "Farashin ƙarshe" (final price).' },
      { term: 'Mudun / Tiya (Local Market Measures)', meaning: 'Standard Northern dry-grain measuring bowls ("Mudu" small measure and larger "Tiya") used cleanly for millet, rice, and beans.' },
    ],
    formulas: [
      { label: 'Polite Hausa Market Conversation Flow', expression: '"Sannu da aiki!" → "Nawa ne mudun shinkafa?" → "Yayi tsada! A rage mini zuwa ₦800!" → "Ga kuɗinka, na gode!"', notes: 'Notice "Sannu" opens goodwill immediately before asking "Nawa ne?"!' },
      { label: 'Profit & Fairness Rule ("Riba da Gaskiya")', expression: 'Ciniki mai gaskiya (Honest Mudu + Fair Price)  ⟹  Riba (Profit) + Aminta (Customer Trust)!', notes: 'Wait: Hausa proverbs praise honest trade: "Ciniki da gaskiya yana kawo albarka" (Honest business brings blessing)!' },
    ],
    sections: [
      {
        heading: 'How Polite Ciniki Works Inside Nigerian Hausa Markets',
        paragraphs: [
          'In vibrant hubs like Kasuwar Kurmi (Kano), Sabon Gari, or Jos/Kaduna markets, bargaining follows mutual respect: Buyer asks cheerfully, "Sannu Malam! Nawa ne wannan hular?" (How much is this cap?). Seller replies, "Naira dubu uku ce" (₦3,000). Buyer smiles gently, "Kai, yayi tsada! Don Allah ka rage mini zuwa dubu biyu da ɗari biyar" (Ah, it’s pricey! Please lower to ₦2,500).',
          'Even if prices don’t match yet, buyer wishes politely "Allah ya kawo kasuwa!" (May God bring buyers!)—never insulting wares!',
        ],
      },
      {
        heading: 'Measures (Mudu & Tiya), Currency, and Commercial Ethics',
        paragraphs: [
          'Dry grains ("hatsi") like millet, sorghum, beans ("wake"), and maize are traditionally measured in level bowls called "Mudu" or larger "Tiya". Strict honesty ("Gaskiya") forbids denting the bottom of a Mudu bowl to cheat buyers ("ha’inci")!',
          'Count cash cleanly too: "Kuɗi" (money), "Canji" (change), "Riba" (profit), "Faɗuwa / Asara" (loss). Friendly repeat customers become valued "Abokan ciniki" (trade friends)!',
        ],
      },
    ],
    typesList: [
      { name: 'Kasuwar Kullum (Daily City Market)', description: 'Major permanent urban trade centres open every day.', example: 'Kasuwar Kurmi (Kano), Kasuwar Kaduna.' },
      { name: 'Kasuwar Mako-Mako (Weekly Market)', description: 'Town markets rotating weekly on specific days (e.g. Kasuwar Juma’a / Asabar).', example: 'Livestock, grains, and farm produce days.' },
      { name: 'Cinikin Gaskiya (Ethical Trade)', description: 'Full honest Mudu bowls, fresh goods, and transparent prices.', example: 'Avoiding rigged scales or hidden spoiled items.' },
    ],
    characteristics: [
      'Greeting ("Sannu da aiki / kasuwa") precedes bargaining.',
      'Polite softening phrases ("Don Allah", "A rage mini") replace aggressive demands.',
      'Dry crops use standardized local bowls ("Mudu" / "Tiya") alongside modern kg scales.',
      'Strong long-term customer loyalty ("Abokin ciniki").',
    ],
    advantages: [
      'Flexible pricing accommodates both wholesale buyers and small daily budgets.',
      'Builds friendly neighbourhood trust between farmers and city families.',
      'Gives students real mental practice in Hausa numbers and currency.',
    ],
    disadvantages: [
      'Unfamiliar shoppers may receive inflated initial quotes before bargaining.',
      'Dishonest traders occasionally use shallow "Mudu" measures unless inspected by market leaders ("Sarkin Kasuwa").',
      'Heavy bargaining slows down rush-hour shopping.',
    ],
    table: {
      title: 'Essential Hausa Market Phrases & Words',
      headers: ['Hausa Phrase / Term', 'English Meaning', 'Usage Context'],
      rows: [
        ['Nawa ne wannan?', 'How much is this?', 'Asking item price'],
        ['Yayi tsada sosai!', 'It is very expensive!', 'Opening friendly counter-offer'],
        ['Don Allah, a rage mini.', 'Please lower the price for me.', 'Bargaining courteously'],
        ['Ga kuɗinka; ina canji na?', 'Here is your money; where is my change?', 'Paying cash cleanly'],
        ['Riba / Asara', 'Profit / Loss', 'Business accounting'],
      ],
    },
    diagram: {
      title: 'Five-Step Friendly Hausa Ciniki',
      ascii:
        '  1. Greet ("Sannu da kasuwa!")  ──▶  2. Ask Price ("Nawa ne?")\n' +
        '                                           │\n' +
        '  5. Thank & Part  ◀──  4. Agree  ◀──  3. Counter Gently ("A rage mini")',
      description: 'Polite trading cycle keeping market relationships warm and respectful.',
    },
    workedExamples: [
      {
        problem: 'Translate into polite Hausa: "Hello sister! How much is one mudu of beans? Please reduce it to ₦1,200."',
        steps: [
          '"Hello sister" → Sannu ’yar’uwa (or Malama)!',
          '"How much is one mudu of beans?" → Nawa ne mudun wake guda?',
          '"Please reduce it to ₦1,200." → Don Allah a rage mini zuwa Naira dubu ɗaya da ɗari biyu.',
        ],
        answer: '"Sannu Malama! Nawa ne mudun wake guda? Don Allah a rage mini zuwa Naira dubu ɗaya da ɗari biyu."',
      },
      {
        problem: 'Explain the role of "Sarkin Kasuwa" and "Mudu" in traditional Northern markets.',
        steps: [
          'Mudu is the standard local grain measuring bowl ensuring fair volume.',
          'Sarkin Kasuwa (market leader) settles trader-buyer disputes and checks that measuring bowls stay accurate and honest.',
        ],
        answer: 'Mudu standardizes grain quantity; Sarkin Kasuwa enforces honest measures and peaceful market order.',
      },
    ],
    keyPoints: [
      'Kasuwa = market; Ciniki = bargaining/trade; Kuɗi = money; Canji = change.',
      'Ask prices cleanly with "Nawa ne?" and bargain politely with "Don Allah a rage mini".',
      'Mudu and Tiya measure dry grains; Sarkin Kasuwa oversees fairness.',
      'Kasuwar Kurmi (Kano) has been a major trans-Saharan/West African trade hub for centuries.',
      'Honesty ("gaskiya") builds lasting profit ("riba") and customer friendship.',
    ],
    topicSummary:
      'Hausa market trading (Ciniki) balances friendly greetings, courteous bargaining, standardized Mudu measures, and principled commercial honesty.',
    practiceQuestions: [
      { question: 'What does "Nawa ne?" ask in a Hausa market?', options: ['Where is the exit?', 'How much does it cost?', 'Who is the chief?', 'Is it sweet?'], answer: 'How much does it cost?', explanation: 'Nawa ne? asks the price of an item.' },
      { question: 'Translate "Don Allah, a rage mini."', options: ['Add more pepper', 'Please lower the price for me', 'Give me two bags', 'Count faster'], answer: 'Please lower the price for me', explanation: '"Rage" means reduce/decrease.' },
      { question: 'Which famous historic market in Kano spans over 500 years of trade?', options: ['Ariaria', 'Kasuwar Kurmi', 'Bodija', 'Balogun'], answer: 'Kasuwar Kurmi', explanation: 'Kasuwar Kurmi has served Kano since the 15th century.' },
      { question: 'What is a "Mudu" used for in Northern Nigerian markets?', options: ['Weighing gold only', 'Measuring grains like beans, rice, and millet', 'Sewing caps', 'Playing music'], answer: 'Measuring grains like beans, rice, and millet', explanation: 'Mudu is the classic grain-measuring bowl.' },
      { question: 'What is the Hausa word for "Profit"?', options: ['Asara', 'Riba', 'Canji', 'Wake'], answer: 'Riba', explanation: 'Riba = profit; Asara = loss.' },
      { question: 'What should a buyer say politely even if deciding NOT to buy an item?', options: ['Throw it down', 'Allah ya kawo kasuwa / Na gode!', 'Shout loudly', 'Hide the mudu'], answer: 'Allah ya kawo kasuwa / Na gode!', explanation: 'Wishing the trader good sales keeps market goodwill.' },
    ],
  },
  {
    id: 'ng-hausa-t2-s4',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'Second Term',
    order: 12,
    title: 'Karin Magana (Hausa Proverbs)',
    summary:
      'Power of Hausa proverbs ("Karin Magana") in persuasion, diplomacy, and essays—classic gems ("Gaskiya ta fi kwabo", "Da rarrafe yaro kan tashi", "Hannu ɗaya ba ya ɗaukar jinka", "Sannu-sannu ba ta hana zuwa").',
    readMinutes: 16,
    notes: [],
    introduction:
      '"Magana zarar bunu ce; idan ta fita ba ta komawa!" ("Spoken words are like pulling thatch from a roof—once out, they cannot slip back!"). In Hausa palaces, courts, and classrooms, Karin Magana ("folded/layered speech") packs vivid savannah wisdom into crisp, unforgettable lines.',
    definitions: [
      { term: 'Karin Magana (Hausa Proverb)', meaning: 'Literally "folded or double-meaning speech"—ancestral poetic sayings offering moral warning, encouragement, or gentle social correction.' },
      { term: 'Ma’anar Zahiri (Surface Meaning)', meaning: 'The concrete everyday picture inside the proverb—like crawling babies, thatch roofs, or lifting house beams.' },
      { term: 'Ma’anar Baɗini (Deep Moral Meaning)', meaning: 'The practical life wisdom and civic lesson hidden inside the metaphor.' },
      { term: 'Karin Maganar Haɗin Kai (Unity Proverbs)', meaning: 'Sayings celebrating teamwork—e.g., "Hannu ɗaya ba ya ɗaukar jinka" (One hand cannot lift a thatched roof!).' },
      { term: 'Karin Maganar Haƙuri (Patience & Progress)', meaning: 'Sayings praising steady effort—e.g., "Sannu-sannu ba ta hana zuwa" (Going slowly does not stop you from arriving!).' },
    ],
    formulas: [
      { label: 'Core Exam Analysis Pattern', expression: '1. Quote accurately (check hooked ɓ, ɗ, ƙ!) → 2. Surface Image → 3. Deep Lesson (Ma’anar Baɗini) → 4. Practical Example', notes: 'Famous Kano newspaper motto: "Gaskiya ta fi kwabo" (Truth is worth more than a penny/money)!' },
      { label: 'Teamwork vs Patience Pair', expression: 'Teamwork: "Hannu ɗaya ba ya ɗaukar jinka."  |  Patience: "Da rarrafe yaro kan tashi." (Through crawling, a child learns to stand!)', notes: 'Great quotes for expository and debate Insha’i essays!' },
    ],
    sections: [
      {
        heading: 'Eight Timeless Hausa Proverbs and What They Really Teach',
        paragraphs: [
          '1. "Gaskiya ta fi kwabo" — Truth beats a penny (Integrity outweighs money). 2. "Hannu ɗaya ba ya ɗaukar jinka" — One hand cannot lift a roof (We need teamwork!). 3. "Sannu-sannu ba ta hana zuwa" — Steady slow pace still reaches the destination (Patience wins!).',
          '4. "Da rarrafe yaro kan tashi" — A child crawls before walking (Every expert started as a beginner!). 5. "Kome nisan jifa, ƙasa za ta faɗo" — No matter how high a stone is thrown, it falls back down (Pride and excesses eventually meet reality). 6. "Idan bera yana da sata, daddawa ma tana da wari" — If the rat steals, the locust-bean pot also smells tempting (Both parties share blame when carelessness invites trouble!).',
        ],
      },
      {
        heading: 'Using Karin Magana Diplomatically in Speech and Essays',
        paragraphs: [
          'Instead of barking bluntly at a noisy friend, a wise speaker says calmly: "Magana zarar bunu ce..." (Watch your words—you can’t unsay them!). In formal essays ("Insha’i"), ONE apt proverb placed inside an argument shows mature cultural mastery.',
          'Always verify hooked letters in quotes: "ƙasa" (ground), "ɗaukar" (lifting), "ɗaya" (one), "ƙarfi" (strength)!',
        ],
      },
    ],
    typesList: [
      { name: 'Karin Maganar Haɗin Kai (Unity)', description: 'Emphasizes community help over selfish isolation.', example: 'Hannu ɗaya ba ya ɗaukar jinka.' },
      { name: 'Karin Maganar Gaskiya (Honesty)', description: 'Places truth and careful speech above greed.', example: 'Gaskiya ta fi kwabo.' },
      { name: 'Karin Maganar Juriya (Perseverance)', description: 'Encourages beginners to stay patient and steady.', example: 'Sannu-sannu ba ta hana zuwa.' },
    ],
    characteristics: [
      'Concise rhythmic contrast grounded in rural Hausa life (roofs, thatch, farming, animals).',
      'Diplomatic indirect advice preventing needless public embarrassment.',
      'Dual meaning layers: literal surface image ("Zahiri") and ethical truth ("Baɗini").',
      'Timeless relevance for youth, leaders, and courts.',
    ],
    advantages: [
      'Delivers rich ethical guidance in a single memorable sentence.',
      'Elevates essays, debates, and public speeches effortlessly.',
      'Builds critical thinking about cause, effect, and humility.',
    ],
    disadvantages: [
      'Literal English translation confuses listeners unless the moral is explained.',
      'Dropping hooked letters (ɗaya, ɗaukar) alters key proverb words.',
      'Overstuffing essays with unrelated proverbs distracts from clear points.',
    ],
    table: {
      title: 'Six Essential Karin Magana & Moral Lessons',
      headers: ['Hausa Proverb', 'Literal Image', 'Deep Moral Lesson'],
      rows: [
        ['Gaskiya ta fi kwabo.', 'Truth surpasses a penny.', 'Honesty and integrity are priceless.'],
        ['Hannu ɗaya ba ya ɗaukar jinka.', 'One hand cannot lift a roof.', 'Cooperation and unity achieve big tasks.'],
        ['Da rarrafe yaro kan tashi.', 'By crawling a child stands up.', 'Every big achievement starts with small steps.'],
        ['Sannu-sannu ba ta hana zuwa.', 'Slowly does not prevent arriving.', 'Steady patience reaches success safely.'],
        ['Magana zarar bunu ce.', 'Speech is like pulled roof thatch.', 'Think carefully before speaking harsh words.'],
        ['Kome nisan jifa, ƙasa za ta faɗo.', 'However far thrown, a stone drops.', 'Arrogance ends; actions bring consequences.'],
      ],
    },
    diagram: {
      title: 'Two Layers of Every Karin Magana',
      ascii:
        '  [ Spoken Quote ]  "Da rarrafe yaro kan tashi"\n' +
        '         ├─▶ Zahiri (Surface): Toddler learning to crawl before walking\n' +
        '         └─▶ Baɗini (Moral):   Beginners grow into experts step by step',
      description: 'Connecting everyday surface imagery cleanly to practical life wisdom.',
    },
    workedExamples: [
      {
        problem: 'Explain "Hannu ɗaya ba ya ɗaukar jinka" to a class preparing a group school project.',
        steps: [
          'Literal meaning: A single hand cannot lift a wide thatched house roof into place.',
          'Lesson: Big shared goals succeed smoothly when classmates divide tasks and cooperate rather than acting selfishly alone.',
        ],
        answer: 'Teamwork and cooperation accomplish heavy tasks that no individual can finish alone.',
      },
      {
        problem: 'Which Hausa proverb reminds a discouraged student who failed early practice tests not to quit?',
        steps: [
          'Look for patience/small-beginnings wisdom.',
          'Choose "Da rarrafe yaro kan tashi" (A child stands by crawling first) OR "Sannu-sannu ba ta hana zuwa" (Slowly does not prevent arriving).',
        ],
        answer: '"Da rarrafe yaro kan tashi" or "Sannu-sannu ba ta hana zuwa"—steady small steps still reach mastery.',
      },
    ],
    keyPoints: [
      'Karin Magana means "folded speech"—rich with literal (Zahiri) and moral (Baɗini) meaning.',
      '"Gaskiya ta fi kwabo" teaches that truth beats money.',
      '"Hannu ɗaya ba ya ɗaukar jinka" promotes unity and teamwork.',
      '"Da rarrafe yaro kan tashi" & "Sannu-sannu ba ta hana zuwa" encourage patient steady effort.',
      '"Magana zarar bunu ce" warns us to guard our spoken words.',
    ],
    topicSummary:
      'Karin Magana encapsulates Hausa ethical wisdom on honesty, teamwork, careful speech, and steady perseverance through vivid everyday metaphors.',
    practiceQuestions: [
      { question: 'What does "Gaskiya ta fi kwabo" teach?', options: ['Coins shine brighter', 'Truth is more valuable than money', 'Run faster at noon', 'Silence is lazy'], answer: 'Truth is more valuable than money', explanation: 'Gaskiya = truth; kwabo = penny/money.' },
      { question: 'Complete the unity proverb: "Hannu ɗaya ba ya ɗaukar ______."', options: ['ruwa', 'jinka (thatch roof)', 'hula', 'mota'], answer: 'jinka (thatch roof)', explanation: 'Lifting a house roof requires many hands cooperating.' },
      { question: 'Which proverb encourages patience during slow steady progress?', options: ['Sannu-sannu ba ta hana zuwa', 'Magana zarar bunu ce', 'Zaki ya tsufa', 'Bera ya gudu'], answer: 'Sannu-sannu ba ta hana zuwa', explanation: 'Moving steadily ("sannu-sannu") still gets you to the goal.' },
      { question: 'What does "Magana zarar bunu ce" warn against?', options: ['Building weak roofs', 'Speaking carelessly without thinking, since words cannot be unsaid', 'Eating cold tuwo', 'Sleeping too long'], answer: 'Speaking carelessly without thinking, since words cannot be unsaid', explanation: 'Once pulled out like roof straw, careless words stay out.' },
      { question: 'Translate the deep lesson of "Da rarrafe yaro kan tashi."', options: ['Babies stay small forever', 'Mastery starts with small beginner steps', 'Never stand up', 'Stop crawling'], answer: 'Mastery starts with small beginner steps', explanation: 'Crawling comes naturally before walking.' },
      { question: 'What is "Ma’anar Baɗini" in proverb analysis?', options: ['Literal dictionary count', 'Deeper hidden moral lesson', 'Spelling mistake', 'Song chorus'], answer: 'Deeper hidden moral lesson', explanation: 'Zahiri = surface picture; Baɗini = deeper ethical lesson.' },
    ],
  },
  {
    id: 'ng-hausa-t2-s5',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'Second Term',
    order: 13,
    title: 'Tatsuniya (Folktales & Moral Lessons)',
    summary:
      'Traditional Hausa evening folktales ("Tatsuniya")—ritual opening ("Ga ta nan, ga ta nanku!"), trickster Gizo (Spider) & Koki, talking animals (Zaki, Kura, Zomo), closing formula, and moral teaching ("Darasi").',
    readMinutes: 16,
    notes: [],
    introduction:
      'As cool evening breeze settles over a Hausa compound after dinner, grandmother calls cheerfully: "Ga ta nan, ga ta nanku!" — and children clap back "Ta zo mu ji ta!" Straightaway, clever Gizo the Spider ("Gizo da Koki") and sly Hyena ("Kura") come alive in Tatsuniya—teaching honesty, kindness, and sharp wit!',
    definitions: [
      { term: 'Tatsuniya (Hausa Folktale)', meaning: 'Imaginative oral stories narrated primarily by elders/grandmothers at night to entertain and teach good character.' },
      { term: 'Gizo & Koki (Spider Trickster & Wife)', meaning: 'The iconic cunning yet greedy spider hero of Hausa folklore whose clever traps often backfire cleanly against honesty.' },
      { term: 'Kura, Zaki & Zomo (Hyena, Lion & Hare)', meaning: 'Recurring animal cast: foolish/greedy Hyena ("Kura"), mighty Lion ("Zaki"), and gentle clever Hare ("Zomo").' },
      { term: 'Kalmar Buɗewa da Rufewa (Opening & Closing)', meaning: 'Interactive opening ("Ga ta nan, ga ta nanku!" → "Ta zo mu ji ta!") and humorous closing ("Ƙurunƙus!" / "Ka yi gaskiya!").' },
      { term: 'Darasi (Moral Lesson)', meaning: 'Clear practical guidance drawn from the story—warning against greed ("kwaɗayi"), betrayal, or disobedience.' },
    ],
    formulas: [
      { label: 'Classic Tatsuniya Call-and-Response Ritual', expression: 'Teller: "Ga ta nan, ga ta nanku!"  ──▶  Listeners: "Ta zo mu ji ta!"  |  Ending: "Ƙurunƙus!" (or "Ka ci moriyar gaskiya!")', notes: 'Listening attentively at night after chores ("da daddare") kept focus sharp without daytime distraction!' },
      { label: 'Typical Gizo Trickster Plot', expression: 'Famine / Royal Challenge → Gizo’s Sly Plan → Greed Oversteps Fairness → Gizo Exposed & Humiliated → Moral Lesson ("Darasi")!', notes: 'Just like Yoruba Ìjàpá and Igbo Mbe, Gizo uses wit—yet greed always catches him!' },
    ],
    sections: [
      {
        heading: 'Star Cast of Tatsuniya: Gizo, Zomo, Kura, and Patient Orphans',
        paragraphs: [
          'Every Nigerian language treasures its clever trickster: Hausa folklore stars "Gizo" (Spider) alongside his patient wife "Koki"! When mighty Lion ("Zaki") or foolish Hyena ("Kura") bullies smaller animals, clever Hare ("Zomo") or Gizo flips the tables using brains over brute force—yet whenever Gizo turns greedy himself, justice humbles him!',
          'Alongside animal tales, touching human Tatsuniya contrast an obedient humble stepchild/orphan ("Maraya") who helps an old woman respectfully and receives blessings, against an arrogant lazy peer whose rudeness earns thorns.',
        ],
      },
      {
        heading: 'Songs, Performance Style, and Preservation Today',
        paragraphs: [
          'Storytellers ("Mai Tatsuniya") act dramatically—imitating Hyena’s gruff growl, Gizo’s nasal voice, and lively chorus songs ("Waƙar Tatsuniya") that keep kids wide awake!',
          'Because television and smartphones now compete for evening attention, schools and Hausa radio drama clubs preserve Tatsuniya in printed anthologies ("Magana Jari Ce" echoes classic oral craft!) and podcasts so new generations retain moral wisdom.',
        ],
      },
    ],
    typesList: [
      { name: 'Tatsuniyar Gizo (Spider Trickster)', description: 'Outsmarting bullies while warning against Gizo’s own greed.', example: 'Gizo da Koki da Kura.' },
      { name: 'Tatsuniyar Dabbobi (Animal Fables)', description: 'Lion, Hyena, Hare, and Jackal mirroring human strengths and flaws.', example: 'Zomo (brains) defeating Zaki/Kura (brute force).' },
      { name: 'Tatsuniyar Mutane (Ethical Tales)', description: 'Polite youths rewarded while cruel/proud peers learn humility.', example: 'The polite orphan and the magic calabash.' },
    ],
    characteristics: [
      'Fixed interactive opening ("Ga ta nan..." → "Ta zo mu ji ta!") and crisp closing ("Ƙurunƙus!").',
      'Gizo often speaks with characteristic stylized comic nasal voice.',
      'Embedded chorus songs reinforce emotional moments and audience participation.',
      'Clear ethical takeaway praising honesty, generosity, and humility.',
    ],
    advantages: [
      'Develops vivid imagination, listening concentration, and confident Hausa vocabulary.',
      'Teaches delicate moral truths playfully without harsh scolding.',
      'Bonds grandparents ("Kaka") and grandchildren during peaceful evening gatherings.',
    ],
    disadvantages: [
      'Busy urban schedules and mobile screens threaten regular evening storytelling.',
      'Written versions lose expressive voice-acting and rhythm.',
      'If told without stating the final "Darasi", kids might admire Gizo’s tricks rather than seeing his downfall.',
    ],
    table: {
      title: 'Iconic Tatsuniya Characters & Symbolic Roles',
      headers: ['Hausa Name', 'Animal / Person', 'Typical Folklore Role'],
      rows: [
        ['Gizo (da Koki)', 'Spider (& wife)', 'Cunning trickster whose greed eventually exposes him'],
        ['Kura', 'Hyena', 'Greedy, gullible bully easily outsmarted'],
        ['Zomo', 'Hare / Rabbit', 'Quick-witted small hero using wisdom over strength'],
        ['Zaki', 'Lion', 'Powerful yet sometimes vain king of animals'],
        ['Maraya', 'Orphan / Polite Child', 'Patient humble hero rewarded for kindness'],
      ],
    },
    diagram: {
      title: 'Interactive Tatsuniya Storytelling Circle',
      ascii:
        '  Kaka / Elder: "Ga ta nan, ga ta nanku!"\n' +
        '         │\n' +
        '  Children:     "Ta zo mu ji ta!"\n' +
        '         ▼\n' +
        '  [ Animal / Gizo Adventure ]  ⇄  [ Group Chorus Song ]\n' +
        '         ▼\n' +
        '  Closing: "Ƙurunƙus!"  ──▶  [ Darasi: Honesty > Greed! ]',
      description: 'Traditional interactive evening story structure from greeting call to moral takeaway.',
    },
    workedExamples: [
      {
        problem: 'Compare the trickster figures across Nigeria’s three major folklore traditions: Hausa, Yoruba, and Igbo.',
        steps: [
          'In Hausa Tatsuniya, the cunning trickster is Gizo (the Spider).',
          'In Yoruba Àlọ́ Onítàn, the trickster is Ìjàpá (the Tortoise).',
          'In Igbo Akụkọ Ifo, the trickster is Mbe / Mbekwu (the Tortoise).',
          'All three warn audiences that cleverness mixed with greed eventually fails against truth!',
        ],
        answer: 'Hausa = Gizo (Spider); Yoruba = Ìjàpá (Tortoise); Igbo = Mbe (Tortoise).',
      },
      {
        problem: 'Write the exact opening call-and-response used to start a traditional Hausa Tatsuniya.',
        steps: [
          'Storyteller calls: "Ga ta nan, ga ta nanku!" (Here it is, here it comes for you!).',
          'Audience responds warmly: "Ta zo mu ji ta!" (Let it come so we may hear it!).',
        ],
        answer: '"Ga ta nan, ga ta nanku!" → "Ta zo mu ji ta!"',
      },
    ],
    keyPoints: [
      'Tatsuniya opens with "Ga ta nan, ga ta nanku!" → "Ta zo mu ji ta!" and often closes with "Ƙurunƙus!".',
      'Gizo (Spider) and his wife Koki are the central trickster figures.',
      'Kura (Hyena) represents greed/gullibility; Zomo (Hare) represents smart wisdom.',
      'Songs inside Tatsuniya keep listeners actively engaged.',
      'Every Tatsuniya delivers a clear moral lesson ("Darasi").',
    ],
    topicSummary:
      'Tatsuniya blends imaginative adventures of Gizo, Zomo, and Kura with chorus songs and clear moral lessons that shape listening skills and character.',
    practiceQuestions: [
      { question: 'Who is the famous trickster spider in Hausa Tatsuniya?', options: ['Zaki', 'Gizo', 'Kura', 'Zomo'], answer: 'Gizo', explanation: 'Gizo (with wife Koki) stars in countless Hausa trickster stories.' },
      { question: 'How do listeners reply when the storyteller calls "Ga ta nan, ga ta nanku!"?', options: ['Lafiya lau!', 'Ta zo mu ji ta!', 'Na gode!', 'Sai gobe!'], answer: 'Ta zo mu ji ta!', explanation: 'Listeners invite the story warmly with "Ta zo mu ji ta!".' },
      { question: 'Which animal usually symbolizes a foolish greedy bully in Hausa fables?', options: ['Zomo (Hare)', 'Kura (Hyena)', 'Tsuntsu (Bird)', 'Tunkiya (Sheep)'], answer: 'Kura (Hyena)', explanation: 'Kura’s greed frequently gets her outsmarted by Zomo or Gizo.' },
      { question: 'What is "Ƙurunƙus" at the end of a Tatsuniya?', options: ['An opening prayer', 'A traditional closing exclamation ending the tale', 'Gizo’s hat', 'A soup pot'], answer: 'A traditional closing exclamation ending the tale', explanation: 'Storytellers signal the tale’s playful finish with "Ƙurunƙus!".' },
      { question: 'Who is Gizo’s calm, sensible wife in folklore?', options: ['Maraya', 'Koki', 'Inna', 'Kura'], answer: 'Koki', explanation: 'Koki often warns or cooks patiently beside Gizo.' },
      { question: 'What is the main educational aim ("Darasi") of Tatsuniya?', options: ['Teaching greed pays off', 'Instilling honesty, humility, kindness, and wisdom', 'Encouraging daytime laziness', 'Memorizing foreign dates'], answer: 'Instilling honesty, humility, kindness, and wisdom', explanation: 'Tatsuniya teaches children core ethics through memorable stories.' },
    ],
  },
  {
    id: 'ng-hausa-t2-s6',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'Second Term',
    order: 14,
    title: 'Al’adu: Sallah & Durbar',
    summary:
      'Grand Northern Nigerian celebrations ("Bukukuwan Sallah": Ƙaramar Sallah / Eid-el-Fitr & Babbar Sallah / Eid-el-Kabir), majestic royal Hawan Daushe / Durbar horse processions, charity ("Zakka/Sadaka"), and community joy.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Picture thousands of gleaming horses draped in velvet, royal trumpeters blowing long silver "Kakaki" horns across Kano or Katsina palace squares, new embroidered Babban Riga shimmering in morning sunlight, and families sharing sweet meats and warm "Barka da Sallah!" smiles! That is the unforgettable splendour of Sallah and Hawan Durbar!',
    definitions: [
      { term: 'Ƙaramar Sallah (Eid-el-Fitr)', meaning: 'Joyous festival celebrating the completion of Ramadan fasting—marked by morning Eid prayer ("Masallacin Idi"), food gifts ("Zakatul Fitr"), and family visits.' },
      { term: 'Babbar Sallah (Eid-el-Kabir)', meaning: 'Major Feast of Sacrifice commemorating Prophet Ibrahim’s obedience—honoured by sharing ram/cow meat ("Layya") generously with neighbours and the poor.' },
      { term: 'Hawan Durbar / Hawan Daushe', meaning: 'Spectacular centuries-old emirate cavalry parade where district heads ride richly adorned horses in full salute before the Emir ("Sarki")!' },
      { term: 'Kakaki & Algaita (Royal Palace Music)', meaning: 'Long brass royal trumpet ("Kakaki") and double-reed oboe horn ("Algaita") sounding royal majesty beside "Kalangu" talking drums.' },
      { term: 'Zumunci da Sadaka (Sharing & Kinship)', meaning: 'Core Sallah spirit: cooking extra meals for neighbours, giving gifts to children ("Goron Sallah"), and reconciling quarrels cleanly.' },
    ],
    formulas: [
      { label: 'Two Sallah Feasts Compared', expression: 'Ƙaramar Sallah (End of Ramadan Fast + Zakatul Fitr)   |   Babbar Sallah (10th Dhul-Hijjah + Layya Sacrifice & Hawan Durbar)', notes: 'Both celebrate devotion, gratitude, smart new Tufafi, and generous sharing with the needy!' },
      { label: 'Durbar Parade Sequence', expression: 'Hawan Sallah (Morning Prayer Return)  →  Hawan Daushe (Grand Horse Salutes before Sarki)  →  Jafi (Full-Gallop Sword/Spear Salute Halt!)', notes: 'Watching skilled riders halt full-speed horses inches before the Emir without losing balance ("Jafi") thrills spectators worldwide!' },
    ],
    sections: [
      {
        heading: 'The Spirit of Ƙaramar Sallah and Babbar Sallah',
        paragraphs: [
          'Long before fireworks or feasts, both Sallah holidays prioritize spiritual gratitude and social compassion: during Ƙaramar Sallah, families donate grains/food ("Zakatul Fitr") beforehand so even the poorest neighbour celebrates happily; during Babbar Sallah, households able to offer "Layya" (ram sacrifice) share meat into thirds—for family, friends/neighbours, and people in need!',
          'Children shine in crisp new "Tufafi", Lalle henna hands, and cheerfully collect little holiday treats ("Goron Sallah") while visiting relatives ("Zumunci") across town.',
        ],
      },
      {
        heading: 'Royal Splendour of Hawan Durbar (Kano, Zazzau, Katsina, Ilorin)',
        paragraphs: [
          'Originating centuries ago to showcase emirate cavalry readiness and peace, modern Hawan Durbar (famous especially in Kano, Katsina, Zaria, Bauchi, and Bida) dazzles international tourists! District heads ("Hakimai"), royal bodyguards ("Dogari") in red-and-green robes, traditional archers, and musicians parade colourfully on caparisoned horses.',
          'Echoes of long brass "Kakaki" horns, piercing "Algaita", and booming "Tambari" royal kettle drums announce the Emir’s stately passage beneath ornate royal umbrellas ("Lema"), culminating in dramatic "Jafi" cavalry charges!',
        ],
      },
    ],
    typesList: [
      { name: 'Ƙaramar & Babbar Sallah', description: 'Eid-el-Fitr (post-Ramadan) and Eid-el-Kabir (Layya sacrifice).', example: '"Barka da Sallah!" greetings & shared meat.' },
      { name: 'Hawan Sallah & Daushe', description: 'Grand horse-riding emirate festivals showcasing chivalry and craft.', example: 'Kano & Katsina UNESCO-honoured Durbar!' },
      { name: 'Kayan Kiɗan Sarauta (Palace Music)', description: 'Kakaki, Algaita, Tambari drum, and praise singers ("Maroka").', example: 'Royal Kakaki trumpet salutes.' },
    ],
    characteristics: [
      'Deep blend of faith, hospitality ("Zumunci"), charity ("Sadaka"), and civic art.',
      'Spectacular horsemanship ("Hawan Doki") dressed in embroidered horse armour and velvet.',
      'Distinct royal musical instruments (Kakaki, Algaita, Tambari).',
      'Strong boost for Northern tourism, hospitality, and traditional leather/saddlery crafts.',
    ],
    advantages: [
      'Promotes forgiveness, reconciliation, and generosity toward less-privileged neighbours.',
      'Preserves historic Northern cavalry heritage, leatherwork, and royal brass crafts.',
      'Draws thousands of visitors, boosting hotels, weavers, and tailors annually.',
    ],
    disadvantages: [
      'Thick crowds and fast horses demand strict barricades and crowd safety.',
      'Pressure to buy expensive new outfits ("Dinkin Sallah") strains low-income households if excessive.',
      'Reckless street driving by young celebrants risks road accidents unless policed responsibly.',
    ],
    table: {
      title: 'Sallah & Durbar Cultural Symbols Guide',
      headers: ['Hausa Term', 'Meaning', 'Cultural Role'],
      rows: [
        ['Ƙaramar Sallah', 'Eid-el-Fitr', 'Celebrates end of Ramadan fast with gratitude & charity'],
        ['Babbar Sallah', 'Eid-el-Kabir', 'Commemorates sacrifice & shares Layya meat generously'],
        ['Hawan Durbar', 'Grand Emirate Horse Parade', 'Salute of district riders, Dogari guards, and horses'],
        ['Kakaki & Algaita', 'Brass trumpet & reed horn', 'Sound majestic royal welcomes for the Emir'],
        ['Goron Sallah', 'Holiday gift / pocket treat', 'Joyful Sallah present given warmly to children & guests'],
      ],
    },
    diagram: {
      title: 'Flow of a Traditional Hausa Sallah Celebration',
      ascii:
        '  [ Morning Idi Prayer ]  ──▶  [ Layya / Charity & Feast ]  ──▶  [ Zumunci Visits ]\n' +
        '                                                                         │\n' +
        '  [ Kakaki Music + Jafi Salute ]  ◀──  [ Afternoon Hawan Durbar Parade ] ◀┘',
      description: 'Combining worship, charity, family reunion, and royal cultural pageantry.',
    },
    workedExamples: [
      {
        problem: 'Distinguish clearly between "Ƙaramar Sallah" and "Babbar Sallah".',
        steps: [
          'Ƙaramar Sallah (Eid-el-Fitr) follows immediately after the fasting month of Ramadan.',
          'Babbar Sallah (Eid-el-Kabir) marks the major annual sacrifice ("Layya") two months and ten days later.',
        ],
        answer: 'Ƙaramar Sallah ends Ramadan fasting; Babbar Sallah celebrates Layya sacrifice and hosts grand Hawan Durbar.',
      },
      {
        problem: 'What is "Jafi" during Hawan Durbar, and which red-clad guards flank the Emir?',
        steps: [
          'Jafi is the thrilling horseback gallop salute where riders charge toward the Emir’s stand and halt abruptly in disciplined line.',
          'The traditional Emirate palace bodyguards dressed in bright red-and-green robes are called Dogari.',
        ],
        answer: 'Jafi = disciplined high-speed horse-halt salute; Palace guards = Dogari.',
      },
    ],
    keyPoints: [
      'Ƙaramar Sallah (Eid-el-Fitr) follows Ramadan; Babbar Sallah (Eid-el-Kabir) celebrates Layya sacrifice.',
      'Hawan Durbar / Hawan Daushe showcases colourful horsemanship before Northern Emirs.',
      'Kakaki (long brass trumpet), Algaita, and Tambari create royal palace fanfare.',
      'Dogari are traditional palace guards accompanying the Emir.',
      'Sallah emphasizes charity ("Sadaka"), peace, and visiting family ("Zumunci").',
    ],
    topicSummary:
      'Sallah festivals and Hawan Durbar unite spiritual gratitude, generous sharing with neighbours, and magnificent centuries-old Nigerian cavalry and musical arts.',
    practiceQuestions: [
      { question: 'Which festival marks the completion of Ramadan fasting?', options: ['Babbar Sallah', 'Ƙaramar Sallah (Eid-el-Fitr)', 'Hawan Daushe alone', 'Argungu'], answer: 'Ƙaramar Sallah (Eid-el-Fitr)', explanation: 'Ƙaramar Sallah celebrates finishing Ramadan.' },
      { question: 'What is the long brass royal trumpet blown at Hausa emirate palaces?', options: ['Oja', 'Kakaki', 'Udu', 'Sẹ̀kẹ̀rẹ̀'], answer: 'Kakaki', explanation: 'Kakaki is the iconic long metal trumpet of Northern palaces.' },
      { question: 'Who are the "Dogari" seen during Hawan Durbar?', options: ['Blacksmiths', 'Traditional Emirate palace guards in red/green attire', 'Fishermen', 'Tailors'], answer: 'Traditional Emirate palace guards in red/green attire', explanation: 'Dogari serve as ceremonial palace guards and escorts.' },
      { question: 'What is "Goron Sallah"?', options: ['A leather bridle', 'Holiday gift or cash treat shared warmly during Sallah', 'A type of ram', 'Rainstorm'], answer: 'Holiday gift or cash treat shared warmly during Sallah', explanation: 'Elders and hosts give festive gifts ("Goron Sallah") to children and friends.' },
      { question: 'What happens during the exciting "Jafi" moment of Durbar?', options: ['Soup cooking', 'Riders gallop cleanly toward the Emir and halt sharply in salute', 'Lalle dyeing', 'Market closing'], answer: 'Riders gallop cleanly toward the Emir and halt sharply in salute', explanation: 'Jafi demonstrates mastery over spirited horses.' },
      { question: 'What charitable principle guides "Layya" meat sharing at Babbar Sallah?', options: ['Hiding all meat indoors', 'Sharing generously with family, neighbours, and people in need', 'Throwing bones in rivers', 'Selling raw wool'], answer: 'Sharing generously with family, neighbours, and people in need', explanation: 'Compassionate sharing lies at the core of Eid-el-Kabir.' },
    ],
  },
  {
    id: 'ng-hausa-t2-s7',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'Second Term',
    order: 15,
    title: 'Rubutun Wasika (Simple Letter Writing)',
    summary:
      'Formats of Wasikar Abota / Iyali (Informal Letter) vs Wasikar Aiki / Hukuma (Formal Letter)—sender address, Hausa date ("ga watan..."), salutations, clear paragraphs, and proper endings.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Whether sending warm hostel news home to your parents in Bauchi or submitting a neat formal application to your school Principal—writing Rubutun Wasiƙa in Standard Boko Hausa secures easy exam format marks! Every block—from top-right address and "ga watan" date down to "Naka na gaskiya"—has strict, easy-to-follow rules.',
    definitions: [
      { term: 'Wasiƙa (Letter)', meaning: 'Written message sent across distance following structured informal or formal layout conventions.' },
      { term: 'Wasiƙar Iyali / Abota (Informal Letter)', meaning: 'Friendly personal letter to parents, siblings, or friends carrying ONE address (top right), warm greetings, and first-name ending.' },
      { term: 'Wasiƙar Hukuma / Aiki (Formal Letter)', meaning: 'Official letter to principals, chairmen, or editors carrying TWO addresses, underlined Subject Heading ("Kanu"), formal tone, and signature + full name.' },
      { term: 'Adireshi da Kwanan Wata (Address & Date)', meaning: 'Top-right location block ending cleanly with proper Hausa date: e.g., "12 ga watan Oktoba, 2026".' },
      { term: 'Rufewa / Kammala Wasiƙa (Closing)', meaning: 'Sign-off matching relationship—e.g., "Ni ne naka, Sadiq" (informal male) / "Ni ce taki, Zainab" (fem.) vs "Ni ne naku na gaskiya," + signature + full name (formal).' },
    ],
    formulas: [
      { label: 'Informal Hausa Letter Formula', expression: 'Sender Address + Hausa Date (Right) → "Abokina / Mahaifiyata..." → Warm Body → "Ni ne naka / Ni ce taki," + First Name ONLY', notes: 'Wait: Notice gender even in sign-off! Boys write "Ni ne..." while girls write "Ni ce..."!' },
      { label: 'Formal Hausa Letter Formula', expression: 'Sender Address + Date (Right) → Recipient Address (Left) → "Malam Shugaban Makaranta," → "KANU: ..." → Direct Body → "Ni ne naku," + Signature + Full Name', notes: 'Formal letters ALWAYS include Recipient Address (left) AND concise underlined Subject Title!' },
    ],
    sections: [
      {
        heading: 'Informal vs Formal Wasiƙa: Five Golden Rules for Full Marks',
        paragraphs: [
          '1. Informal letters take ONLY ONE address (top-right) with NO subject heading. Warmly greet family ("Gaisuwa mai yawa tare da fatan alheri..." = Warm greetings with good wishes), ask about siblings, share main news in 2–3 tidy paragraphs, and end simply with first name ("Ɗanka, Bello" or "Ƙawarki, Amina").',
          '2. Formal letters take TWO addresses (sender top-right, official recipient lower-left), polite crisp greeting ("Malam / Shugaba,"), capitalized or underlined Subject Title ("NEMAN IZININ HUTAWA / GYARAN ƊAKIN KARATU"), polite direct body free of slang, and BOTH handwritten signature + full surname & first name!',
        ],
      },
      {
        heading: 'Model Friendly Hausa Letter Opening & Body',
        paragraphs: [
          'Top Right: Makarantar Sakandaren Gwamnati, / Zariya, / Jihar Kaduna. / 14 ga watan Yuni, 2026.',
          'Sample Text: "Mahaifina mai daraja, / Ina gaishe ka tare da fatan kana lafiya da dukan ’yan’uwana a gida. Dalilin rubuta maka wannan wasiƙa shi ne don na sanar da kai cewa mun fara jarabawar ƙarshen zango lafiya, ina kuma karatu tuƙuru..." Closing: "Ni ne ɗanka mai biyayya, / Ibrahim."',
        ],
      },
    ],
    typesList: [
      { name: 'Wasiƙar Aboki / Iyali', description: '1 address, affectionate greeting, first name sign-off matching gender.', example: 'To parents or close classmate.' },
      { name: 'Wasiƙar Hukuma / Neman Aiki', description: '2 addresses, Kanu title, respectful formal prose, full signature + surname.', example: 'To Principal, LGA Chairman, or Editor.' },
      { name: 'Wasiƙar Jarida (To Editor)', description: 'Formal layout addressing "Editan Jaridar Gaskiya Ta Fi Kwabo".', example: 'Raising awareness on street sanitation.' },
    ],
    characteristics: [
      'Dates written strictly using Hausa months ("10 ga watan Nuwamba, 2026").',
      'Gender agreement maintained cleanly: "Ni ne" (male writer) vs "Ni ce" (female writer); "naka" (to male) vs "naki" (to female).',
      'Punctuation marks neatly placed after every address line and greeting.',
      'Hooked letters ɓ, ɗ, ƙ, ’y double-checked across names, dates, and body.',
    ],
    advantages: [
      'Clear template reliably locks in layout marks before essay grading begins.',
      'Trains accurate gender agreement and formal politeness.',
      'Prepares students practically for scholarships, civic requests, and family correspondence.',
    ],
    disadvantages: [
      'Mixing "Ni ne" and "Ni ce" or omitting the second address in formal letters forfeits easy format marks.',
      'Writing English months ("November") instead of Hausa ("Nuwamba") lowers language score.',
      'Adding a formal Subject Title inside an informal letter breaks convention.',
    ],
    table: {
      title: 'Informal vs Formal Wasiƙa Comparison Table',
      headers: ['Element', 'Wasiƙar Abota / Iyali (Informal)', 'Wasiƙar Hukuma (Formal)'],
      rows: [
        ['Number of Addresses', '1 (Top Right)', '2 (Sender Right + Recipient Left)'],
        ['Subject Heading (Kanu)', 'NO heading', 'YES — brief & underlined'],
        ['Salutation', 'Abokina Yusuf, / Mama mai ƙauna,', 'Malam Shugaba, / Edita mai girma,'],
        ['Closing Gender Match', 'Ni ne naka (m→m) / Ni ce taki (f→f)', 'Ni ne / Ni ce naku cikin girmamawa,'],
        ['Name at End', 'First Name ONLY (e.g., Sadiq)', 'Handwritten Signature + Full Name'],
      ],
    },
    diagram: {
      title: 'Formal Hausa Wasiƙa Blueprint',
      ascii:
        '                          [ Adireshin Mai Rubutu + Kwanan Wata ]\n' +
        '  [ Adireshin Mai Karɓa ]\n' +
        '  Malam Shugaban Makaranta,\n' +
        '           [ KANU / BATUN WASIƘA (Underlined) ]\n' +
        '  P1: Dalilin Rubutu → P2–P3: Bayani → P4: Godiya\n' +
        '                          Ni ne naku na gaskiya,\n' +
        '                          (Sa hannu / Signature)\n' +
        '                          Musa Abdullahi',
      description: 'Exact spatial layout needed for full formal-letter format marks.',
    },
    workedExamples: [
      {
        problem: 'Spot TWO mistakes if Amina signs a formal letter to the Principal as "Ni ce kawarki, Amina" (without recipient address or surname).',
        steps: [
          'Mistake 1: A formal letter to the Principal MUST include the recipient’s official address on the left and an underlined Subject Heading (Kanu).',
          'Mistake 2: Closing "kawarki, Amina" is informal peer language—change to polite formal "Ni ce taku cikin girmamawa," plus handwritten signature and full name ("Amina Bello").',
        ],
        answer: 'Missing recipient address + informal peer closing instead of formal sign-off, signature, and full name.',
      },
      {
        problem: 'How should a boy named Umar write the closing to his close male friend Kabiru?',
        steps: [
          'Sender is male ("Ni ne") and recipient is male ("abokinka / naka").',
          'Sign with First Name only.',
        ],
        answer: '"Ni ne abokinka na gaskiya, / Umar."',
      },
    ],
    keyPoints: [
      'Informal Wasiƙa: 1 address (right), warm greeting, NO Kanu, first name only.',
      'Formal Wasiƙa: 2 addresses, underlined Kanu title, signature + full name.',
      'Always write Hausa dates: "[Day] ga watan [Hausa Month], [Year]".',
      'Keep "Ni ne" (male writer) vs "Ni ce" (female writer) consistent.',
      'Proofread hooked letters (ɓ, ɗ, ƙ, ’y) cleanly before submitting.',
    ],
    topicSummary:
      'Rubutun Wasiƙa distinguishes affectionate informal letters from official two-address formal letters, uniting accurate Hausa dates, gender agreement, and crisp structure.',
    practiceQuestions: [
      { question: 'How many addresses appear on a formal Hausa letter (Wasiƙar Hukuma)?', options: ['None', 'One', 'Two', 'Three'], answer: 'Two', explanation: 'Sender’s address sits top-right and official recipient’s sits lower-left.' },
      { question: 'Which closing suits a female student writing formally ("I am yours...")?', options: ['Ni ne naka', 'Ni ce taku cikin girmamawa', 'Abokina', 'Kwanan wata'], answer: 'Ni ce taku cikin girmamawa', explanation: '"Ni ce" matches a female writer and formal plural "taku".' },
      { question: 'How is "10th April, 2026" written cleanly in Standard Hausa?', options: ['April 10, 2026', '10 ga watan Afrilu, 2026', '10/04 only', 'Lahadi 2026'], answer: '10 ga watan Afrilu, 2026', explanation: 'Uses "ga watan" and Hausa spelling "Afrilu".' },
      { question: 'Which letter type forbids putting a formal underlined Subject Heading?', options: ['Application letter', 'Friendly letter to a brother/friend', 'Letter to Editor', 'Complaint to Chairman'], answer: 'Friendly letter to a brother/friend', explanation: 'Informal personal letters omit subject titles.' },
      { question: 'What is "Sa hannu" at the bottom of a formal letter?', options: ['Envelope colour', 'Handwritten signature', 'House number', 'Proverb'], answer: 'Handwritten signature', explanation: 'Sa hannu literally means putting one’s hand/signature.' },
      { question: 'Which sign-off belongs ONLY at the end of an informal letter?', options: ['Full Surname + Title', 'First Name only (e.g., Sadiq)', 'Official stamp', 'Recipient address'], answer: 'First Name only (e.g., Sadiq)', explanation: 'Informal letters end warmly with first name alone.' },
    ],
  },
  {
    id: 'ng-hausa-t2-s8',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'Second Term',
    order: 16,
    title: 'Second Term Reading & Orthography',
    summary:
      'Second Term comprehension ("Fahimtar Karatu"), Boko orthography mastery (hooked ɓ, ɗ, ƙ, ’y, geminate consonants, word division "da/na/ta"), gender concord audit, and revision drills.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Reading Hausa fluently—whether in "Gaskiya Ta Fi Kwabo", exam passages, or classic novels like "Magana Jari Ce"—depends on sharp eyes for hooked letters (ɓ, ɗ, ƙ, ’y), clean gender agreement ("ne/ce", "ya/ta"), and spotting clues inside context! Let’s polish Second Term comprehension and spelling perfection.',
    definitions: [
      { term: 'Fahimtar Karatu (Reading Comprehension)', meaning: 'Reading an unseen Hausa passage attentively to extract key facts, cause/effect, word meanings, and proverb morals.' },
      { term: 'Daidaiton Rubutun Boko (Orthography)', meaning: 'Standardized Boko spelling rules—hooked letters (ɓ, ɗ, ƙ, ’y), doubled consonants (ll, tt, nn), and correct word spacing.' },
      { term: 'Jinsi da Daidaito (Gender Concord)', meaning: 'Keeping noun gender consistent across adjectives (-n/-r), copula ("ne/ce"), possessives (-na/-ta), and subject pronouns ("ya/ta").' },
      { term: 'Ma’anar Kalma A Cikin Jumla', meaning: 'Determining exact word meaning from sentence context—especially when long vs short vowels look identical in plain print.' },
      { term: 'Gyaran Kuskure (Proofreading / Error Spotting)', meaning: 'Detecting missing hooks, wrong "ne/ce", or broken negative "ba...ba" frames in draft sentences.' },
    ],
    formulas: [
      { label: 'Three-Pass Hausa Proofreading Filter', expression: 'Pass 1: Hunt Missing Hooks (ɓ, ɗ, ƙ, ’y)  →  Pass 2: Check Gender ("ne/ce", "ya/ta", "-n/-r")  →  Pass 3: Verify "Ba ... Ba" Negatives!', notes: 'This single audit catches the vast majority of WAEC/BECE orthography errors!' },
      { label: 'Word-Boundary Spacing Rule', expression: 'Separate: "ya tafi", "ba zai zo ba", "muna karatu"   |   Join: "gidansa", "motarta", "ƙarfinsa"!', notes: 'Pre-verbal pronouns ("ya", "muna") stand separate from verbs, while possessive suffixes ("-nsa/-rta") attach directly to nouns!' },
    ],
    sections: [
      {
        heading: 'Guided Reading Passage: Kasuwar Ranar Asabar',
        paragraphs: [
          'Read carefully: "A ranar Asabar da ta wuce, Malam Audu da ’yarsa Zainab sun tafi Kasuwar Kurmi domin su sayi shinkafa da wake. A kasuwa, Zainab ta ga sabuwar hular Zanna Bukar, amma da suka tambayi farashi, sai mai sayarwa ya ce dubu biyu ne. Audu ya roƙi a rage musu, aka sayar musu da ita a kan dubu ɗaya da ɗari biyar."',
          'Check every comprehension clue: Day = Asabar (Saturday); Companion = ’yarsa (his daughter, glottal ’y!); Market = Kasuwar Kurmi; Initial price = ₦2,000; Negotiated price = ₦1,500; Gender concord = "sabuwar hular" (fem. -r!), "Zainab ta ga" (fem. "ta"!).',
        ],
      },
      {
        heading: 'Top Five Orthography Traps & Term 2 Recap',
        paragraphs: [
          'Watch out for: 1) Dropping hooks in "ɗaki" (room), "ƙafa" (leg), "ɓoye" (hide), "’yanci" (freedom). 2) Confusing feminine "ce" with masculine "ne" ("Mota ce", NOT "Mota ne"!). 3) Writing "ban tafi" without closing "ba" ("Ban tafi ba" ✓). 4) Writing "p" instead of "f" in standard adapted nouns ("Afrilu", "fensir"). 5) Misreading "gida" as feminine when it is Masculine ("gidanmu", "gida ne")!',
          'Term 2 combined Foods (Tuwo, Kuka, Fura), Clothing (Babban Riga, Zanna), Markets (Ciniki, Mudu), Karin Magana, Tatsuniya (Gizo), Sallah/Durbar, and Wasiƙa letters!',
        ],
      },
    ],
    typesList: [
      { name: 'Fahimtar Karatu (Comprehension)', description: 'Answering who, when, price, and moral questions accurately from prose.', example: 'Extracting ₦1,500 negotiated price from passage.' },
      { name: 'Daidaiton Boko (Hooks & Spacing)', description: 'Correct ɓ/ɗ/ƙ/’y placement and word boundaries.', example: 'Separate "sun zo"; join "gidansa".' },
      { name: 'Gyaran Jinsi (Gender Harmony)', description: 'Aligning noun gender with adjectives, copula, and verbs.', example: 'Mota sabuwa ce (Ta zo).' },
    ],
    characteristics: [
      'Pre-verbal aspect pronouns stand as separate words ("sun tafi", "za mu je").',
      'Possessive and pre-noun adjective linkers attach directly ("sabon gida", "sabuwar riga").',
      'Doubled consonants like "kullum" or "ƙwallo" show geminate length cleanly.',
      'Context separates short/long vowel homographs in normal un-macroned text.',
    ],
    advantages: [
      'Sharpens attention to tiny spelling details that decide distinction grades.',
      'Builds fluid reading speed across Hausa stories, news, and letters.',
      'Consolidates Term 2 vocabulary and grammar seamlessly.',
    ],
    disadvantages: [
      'Rushing through drafts leaves hooked letters un-hooked.',
      'Assuming every "-a" noun is feminine traps writers on "gida, ruwa, wata, suna".',
      'Translating comprehension answers clumsily word-for-word weakens expression.',
    ],
    table: {
      title: 'Common Hausa Orthography Slips vs Standard Corrections',
      headers: ['Faulty Draft', 'Issue Found', 'Corrected Standard Hausa'],
      rows: [
        ['kafa ta tana ciwo', 'Missing hook ƙ & separate "ta"!', 'Ƙafata tana ciwo'],
        ['Makaranta babba ne', 'Wrong copula gender (fem. noun)', 'Makaranta babba ce'],
        ['Ban ga littafin', 'Missing closing "ba" in past negative', 'Ban ga littafin ba'],
        ['’yanci / daki / bata (lose)', 'Missing hooks ’y, ɗ, ɓ', '’yanci / ɗaki / ɓata'],
        ['Sabuwar gida', 'Gida is Masculine exception!', 'Sabon gida'],
      ],
    },
    diagram: {
      title: 'Three-Check Orthography Audit',
      ascii:
        '  [ Draft Sentence ]\n' +
        '     ├─▶ Check 1 (Hooks):   ɓ, ɗ, ƙ, ’y present everywhere needed?\n' +
        '     ├─▶ Check 2 (Gender):  Masc (ne/ya/-n) vs Fem (ce/ta/-r)?\n' +
        '     └─▶ Check 3 (Spacing): Possessives attached? Verbs spaced? "ba...ba" complete?',
      description: 'Quick three-step edit eliminating common spelling and concord errors.',
    },
    workedExamples: [
      {
        problem: 'Spot and fix THREE errors in this sentence: "Sabuwar gida ne, amma ban bude kofa."',
        steps: [
          '1. "Gida" is Masculine (exception ending in -a!), so change "Sabuwar" → "Sabon".',
          '2. Hook missing on "bude" and "kofa" → "buɗe ƙofa".',
          '3. Negative past "ban..." MUST close with "ba" → "...buɗe ƙofa ba."',
        ],
        answer: 'Sabon gida ne, amma ban buɗe ƙofa ba.',
      },
      {
        problem: 'From the Kasuwar Kurmi passage above, how much discount did Malam Audu negotiate on the Zanna cap?',
        steps: [
          'Opening seller quote: ₦2,000 (dubu biyu).',
          'Final agreed purchase price: ₦1,500 (dubu ɗaya da ɗari biyar).',
          'Discount = ₦2,000 − ₦1,500 = ₦500 (ɗari biyar).',
        ],
        answer: '₦500 (Naira ɗari biyar).',
      },
    ],
    keyPoints: [
      'Always separate pronouns from verbs ("sun tafi") while attaching possessives directly ("gidansa").',
      'Keep hooked consonants ɓ, ɗ, ƙ, ’y exact across every word.',
      'Check masculine "-a" exceptions ("gida, ruwa, wata, suna") with "ne" and "-n".',
      'Always close negative past/future sentences with trailing "ba".',
      'Read comprehension passages carefully for prices, names, and moral clues.',
    ],
    topicSummary:
      'Second Term comprehension and orthography practice locks in Standard Boko spacing, hooked consonants, gender agreement, and attentive reading skills.',
    practiceQuestions: [
      { question: 'Which sentence correctly uses Masculine gender agreement for "gida" (house)?', options: ['Sabuwar gida ce', 'Sabon gida ne', 'Gidata tana da kyau', 'Sabon gida ce'], answer: 'Sabon gida ne', explanation: 'Gida is a famous Masculine exception ending in -a.' },
      { question: 'Fix the missing element in "Bai rubuta wasiƙar." (He did not write the letter)', options: ['Change Bai to Yai', 'Add closing "ba" → "Bai rubuta wasiƙar ba"', 'Delete wasiƙar', 'Add ne'], answer: 'Add closing "ba" → "Bai rubuta wasiƙar ba"', explanation: 'Hausa past negation requires enclosing "ba ... ba".' },
      { question: 'Which spacing rule is CORRECT in Standard Hausa?', options: ['yaje gida', 'ya je gida', 'gida na (my house)', 'muna karatu ba'], answer: 'ya je gida', explanation: 'Pre-verbal pronoun "ya" separates cleanly from verb "je"; "gidana" attaches.' },
      { question: 'Spot the missing hooked letters in "daki" (room) and "kofa" (door).', options: ['ɓaki, kofa', 'ɗaki, ƙofa', 'ɗaki, kofa', 'daki, ’yofa'], answer: 'ɗaki, ƙofa', explanation: 'Room = ɗaki; Door = ƙofa.' },
      { question: 'Choose the right copula for "Hular Zanna Bukar kyakkyawa ___."', options: ['ne', 'ce', 'su', 'na'], answer: 'ce', explanation: 'Hula (cap) is Feminine singular, taking "ce".' },
      { question: 'What does "Fahimtar Karatu" test in exams?', options: ['Drumming skill', 'Understanding written passages and answering questions cleanly', 'Counting cows', 'Plaiting hair'], answer: 'Understanding written passages and answering questions cleanly', explanation: 'Fahimtar Karatu means reading comprehension.' },
    ],
  },
];
