import type { ExtraSubjectTopic } from '../../types';

export const YORUBA_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-yor-3',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'Third Term',
    order: 17,
    title: 'Oja & Owo (Market Conversations)',
    summary:
      'Polite Yoruba market greetings, currency counting (Naira & Kobo, old Àpò/Ẹgbẹ̀rún units), polite haggling expressions ("Eélòó ni?", "Ẹ dín in kù"), weights/measures, and honest trading ethics.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Step into Oja Oba in Ibadan or Balogun Market in Lagos, and bargain-hunting turns into live conversational art! In Yoruba markets, polite haggling ("Ìdúnàádúrà") relies on smiles, warm greetings ("Ẹ kú ọjà o!"), and smooth price counting—never rude shouting.',
    definitions: [
      { term: 'Ọjà (Market)', meaning: 'Traditional or modern trading hub ("ọjà alẹ́" = night market, "ọjà àárọ̀" = morning market) overseen peacefully by the Ìyálọ́jà.' },
      { term: 'Ìdúnàádúrà (Bargaining / Haggling)', meaning: 'Courteous back-and-forth negotiation between buyer ("Olùrà") and seller ("Olùtà") until reaching a fair agreed price.' },
      { term: 'Náírà & Kọ́bọ̀ (Currency)', meaning: 'Nigerian currency adapted cleanly in Yoruba conversation—plus traditional large-unit words like "Ẹgbẹ̀rún" (1,000) and "Àpò" (200 in older market slang).' },
      { term: 'Ìwọ̀n Ọjà (Market Measures)', meaning: 'Standardized local measuring containers—such as "Kóngò" (milk/grain bowl), "Ọ̀rọ̀ǹbó / Dùrù", and "Àpẹ̀rẹ̀" (basket).' },
      { term: 'Ìyálọ́jà / Bàbálọ́jà', meaning: 'Respected female or male head of a Yoruba market who settles disputes and enforces honest measures.' },
    ],
    formulas: [
      { label: 'Polite Price-Asking Formula', expression: '"Ẹ káàárọ̀ o, mà! Eélòó ni [Ọjà] yìí?"  →  "Ẹ dín in kù fún mi, ẹ jọ̀ọ́!"', notes: 'Wait: NEVER skip greeting before pricing—a polite "Ẹ kú ọjà" immediately wins a fairer starting discount!' },
      { label: 'Naira Counting Quick Guide', expression: 'Náírà Àádọ́ta (₦50)  |  Ọgọ́rùn-ún Náírà (₦100)  |  Igba Náírà (₦200)  |  Ẹ̀ẹ́dẹ́gbẹ̀ta Náírà (₦500)  |  Ẹgbẹ̀rún Kan (₦1,000)', notes: 'Notice how core Yoruba numerals combine seamlessly with "Náírà"!' },
    ],
    sections: [
      {
        heading: 'How Courteous Haggling Works (Àṣà Ìdúnàádúrà)',
        paragraphs: [
          'In Yoruba culture, buying and selling ("Rírà àti títà") builds community friendship. A buyer asks politely: "Ẹ jọ̀ọ́, eélòó ni kóngò gàrí yìí?" (Please, how much is a bowl of garri?). If the seller answers "Ẹgbẹ̀rún kan náírà ni" (It is ₦1,000), the buyer smiles and counters gently: "Ó wọ́n díẹ̀! Ẹ dín in kù fún mi sí ẹ̀ẹ́dẹ́gbẹ̀rin" (It’s a bit pricey! Kindly reduce it to ₦700).',
          'Eventually both settle happily ("Mo gbà á bẹ́ẹ̀" / "Ẹ mú u lọ") with cheerful blessings ("O ṣé o, ẹ bá wa tà á" / "À á rí ire rà").',
        ],
      },
      {
        heading: 'Honest Trade, Measures, and Market Etiquette',
        paragraphs: [
          'Traditional Yoruba ethics strongly condemn deceptive "dented-tin" measuring cups ("kóngò àgàbàgebè") or hiding rotten yams under fresh ones. "Òtítọ́ inú ló ń mú ọjà tà" (Honesty grows loyal customers).',
          'Also remember morning market superstitions—traders value gentle, calm first customers ("ọjà òwúrọ̀") who open the day with respectful speech and clean cash!',
        ],
      },
    ],
    typesList: [
      { name: 'Ọjà Òwúrọ̀ / Ọ̀sán (Day Market)', description: 'Major daily or 4-day market bustling with grains, cloth, and wares.', example: 'Ọjà Oyingbo, Ọjà Bodija.' },
      { name: 'Ọjà Alẹ́ (Night Market)', description: 'Warm evening market lit by lanterns/bulbs selling snacks, cooked food, and oil.', example: 'Evening neighborhood food stalls.' },
      { name: 'Ọjà Pàṣípààrọ̀ (Trade by Barter)', description: 'Historic pre-currency exchange of yams for palm oil, salt, or cloth.', example: 'Cowrie shells ("owó ẹyọ") later standardized pricing.' },
    ],
    characteristics: [
      'Warm greeting ALWAYS precedes price negotiation.',
      'Polite diminutions ("Ẹ dín in kù / Ẹ jọ̀ọ́") replace harsh insults.',
      'Traditional cowrie-based Yoruba vigesimal (20s) numerals underpin market prices.',
      'Market elders (Ìyálọ́jà) arbitrate fair standards peacefully.',
    ],
    advantages: [
      'Allows flexible, mutually agreeable pricing between farmers and buyers.',
      'Strengthens oral counting skills in real everyday life.',
      'Encourages friendly community warmth instead of cold silence.',
    ],
    disadvantages: [
      'First-time visitors unfamiliar with fair market rates may overpay initially.',
      'Unscrupulous sellers may inflate opening prices excessively before bargaining.',
      'Haggling consumes extra time compared to fixed-price supermarkets.',
    ],
    table: {
      title: 'Useful Market Phrases & Yoruba Price Equivalents',
      headers: ['Yoruba Expression', 'English Meaning', 'Speaker'],
      rows: [
        ['Ẹ kú ọjà o!', 'Well done at your stall / greetings!', 'Buyer (Olùrà)'],
        ['Eélòó ni èyí?', 'How much is this?', 'Buyer'],
        ['Ẹ dín in kù díẹ̀, ẹ jọ̀ọ́.', 'Please reduce the price a little.', 'Buyer'],
        ['Owó ìkẹyìn ni ẹ̀ẹ́dẹ́gbẹ̀ta.', 'Last price is ₦500.', 'Seller (Olùtà)'],
        ['Ẹ gbà owó yín; ó dìgbà.', 'Here is your money; goodbye.', 'Buyer'],
      ],
    },
    diagram: {
      title: 'Five-Step Yoruba Bargaining Flow',
      ascii:
        '  1. Greet ("Ẹ kú ọjà!")  ──▶  2. Ask Price ("Eélòó ni?")\n' +
        '                                      │\n' +
        '  5. Pay & Bless  ◀──  4. Agree Fairly ◀──  3. Counter Gently ("Ẹ dín in kù")',
      description: 'Polite sequence turning market haggling into smooth agreement.',
    },
    workedExamples: [
      {
        problem: 'How do you politely ask a seller for a lower price from ₦1,000 to ₦800 in Yoruba?',
        steps: [
          'Say politely: "Ó wọ́n díẹ̀, mà! Ẹ dín in kù fún mi, ẹ jọ̀ọ́." (It is a bit high, ma! Please reduce it for me.)',
          'State your offer: ₦800 = ẹgbẹ̀rin náírà.',
          'Complete: "Ṣé ẹ lè gbà ẹgbẹ̀rin náírà?"',
        ],
        answer: '"Ó wọ́n díẹ̀, mà! Ẹ dín in kù fún mi; ṣé ẹ lè gbà ẹgbẹ̀rin náírà?"',
      },
      {
        problem: 'Translate these prices into English: (a) Ọgọ́rùn-ún náírà, (b) Igba náírà, (c) Ẹgbẹ̀rún kan náírà.',
        steps: [
          'Ọgọ́rùn-ún = 100 → ₦100.',
          'Igba = 200 → ₦200.',
          'Ẹgbẹ̀rún kan = 1,000 → ₦1,000.',
        ],
        answer: '(a) ₦100, (b) ₦200, (c) ₦1,000.',
      },
    ],
    keyPoints: [
      'Always greet ("Ẹ kú ọjà!") before asking "Eélòó ni?".',
      'Olùrà = buyer; Olùtà = seller; Ìdúnàádúrà = bargaining.',
      'Ìyálọ́jà is the female leader maintaining fair rules inside the market.',
      'Practice ₦50 (àádọ́ta), ₦100 (ọgọ́rùn-ún), ₦200 (igba), ₦500 (ẹ̀ẹ́dẹ́gbẹ̀ta), ₦1,000 (ẹgbẹ̀rún kan).',
      'Honest weights and respectful speech anchor good commerce.',
    ],
    topicSummary:
      'Yoruba market life pairs lively bargaining etiquette and vigesimal currency counting with fairness, greetings, and mutual respect.',
    practiceQuestions: [
      { question: 'What does "Eélòó ni?" mean in a Yoruba market?', options: ['Where is the gate?', 'How much is it?', 'Who is the chief?', 'Is it fresh?'], answer: 'How much is it?', explanation: 'Eélòó asks for price or quantity.' },
      { question: 'What is the meaning of "Ìdúnàádúrà"?', options: ['Market sweeping', 'Bargaining / negotiating price', 'Closing the gate', 'Weighing yam'], answer: 'Bargaining / negotiating price', explanation: 'Ìdúnàádúrà describes courteous price negotiation.' },
      { question: 'Which price equals "Igba náírà"?', options: ['₦100', '₦200', '₦400', '₦500'], answer: '₦200', explanation: 'Remember tonal contrast: igba (Mid-Mid) = 200.' },
      { question: 'Who heads women’s and market affairs in a traditional Yoruba town?', options: ['Ọ̀tún', 'Ìyálọ́jà', 'Ààrẹ', 'Olórí ilé-ìwé'], answer: 'Ìyálọ́jà', explanation: 'Ìyálọ́jà leads traders and market discipline.' },
      { question: 'Translate "Ẹ dín in kù" politely.', options: ['Pack it up', 'Wrap it twice', 'Reduce the price', 'Add pepper'], answer: 'Reduce the price', explanation: '"Dín kù" asks the seller kindly to lower the quoted amount.' },
      { question: 'What unit served as money in pre-colonial Yoruba markets alongside barter?', options: ['Paper dollars', 'Owó ẹyọ (cowrie shells)', 'Gold coins only', 'Plastic tokens'], answer: 'Owó ẹyọ (cowrie shells)', explanation: 'Cowrie shells (owó ẹyọ) circulated widely for centuries.' },
    ],
  },
  {
    id: 'ng-yor-t3-s2',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'Third Term',
    order: 18,
    title: 'Odun Ibile (Festivals & Music)',
    summary:
      'Major Yoruba cultural festivals (Ọdún Ọ̀ṣun-Òṣogbo, Ọdún Èyọ̀, Ọdún Ọlọ́jọ́, Ọdún Ògún, Ọdún Iṣu Tuntun) alongside talking drums (Dùndún, Bàtá, Gángan), songs, and heritage preservation.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Hear the crisp speech of a Dùndún talking drum echoing across Osogbo or watch majestic white-robed Èyọ̀ masquerades glide across Lagos Island—Yoruba festivals ("Ọdún Ìbílẹ̀") weave thanksgiving, royal history, vibrant choreography, and sacred music into unforgettable spectacles!',
    definitions: [
      { term: 'Ọdún Ìbílẹ̀ (Cultural Festival)', meaning: 'Annual heritage celebration uniting townsfolk to thank God/ancestors for harvests, peace, and continuity.' },
      { term: 'Ọdún Ọ̀ṣun-Òṣogbo', meaning: 'World-renowned UNESCO heritage river festival in Osogbo celebrating peace, fertility, and the sacred Ọ̀ṣun grove.' },
      { term: 'Ọdún Èyọ̀ (Adamu Orisha Play)', meaning: 'Iconic white-clad Lagos Island pageant carrying tall palm staffs ("ọ̀páńbàtà") to honour respected leaders and history.' },
      { term: 'Ìlù Gángan / Dùndún (Talking Drum)', meaning: 'Hourglass-shaped double-headed Yoruba drum whose leather cords mimic the three exact speech tones (Do-Re-Mi)!' },
      { term: 'Ọdún Ọlọ́jọ́ (Ilé-Ifẹ̀)', meaning: 'Ancient festival in Ile-Ife celebrating creation ("ọjọ́ tí Olódùmarè dá ayé"), featuring the sacred Arẹ̀ crown worn by the Oọ̀ni.' },
    ],
    formulas: [
      { label: 'How a Talking Drum Speaks Yoruba', expression: 'Tighten Leather Straps (Dà á lọ́rùn) = Higher Pitch (Mi)  |  Relax Straps = Lower Pitch (Do)', notes: 'Because Yoruba has 3 musical speech tones, a master "Onílù" can literally pronounce proverbs and greetings through rhythm!' },
      { label: 'Famous Nigerian Yoruba Festivals Map', expression: 'Ilé-Ifẹ̀ → Ọlọ́jọ́  |  Òṣogbo → Ọ̀ṣun  |  Èkó (Lagos) → Èyọ̀  |  Ìjẹ̀bú → Ojúde Ọba  |  Ondo/Ekiti → Ògún & Iṣu', notes: 'Wait: Don’t forget Ojúde Ọba in Ijebu-Ode—colourful horse-riding family parades honouring the Awùjàlẹ̀!' },
    ],
    sections: [
      {
        heading: 'Celebrated Yoruba Heritage Festivals and Tourism Impact',
        paragraphs: [
          'Every Yoruba sub-group preserves signature annual celebrations: Ile-Ife holds Ọlọ́jọ́; Osogbo welcomes international tourists to the sacred forest during Ọ̀ṣun-Òṣogbo; Ijebu-Ode dazzles spectators with age-grade family uniforms and cavalry at Ojúde Ọba; Lagos honours dignity with Èyọ̀.',
          'Meanwhile agricultural feasts like Ọdún Iṣu Tuntun (New Yam Festival) forbid eating freshly dug yams publicly until community elders offer thanksgiving first—enforcing sustainable crop maturity!',
        ],
      },
      {
        heading: 'Music, Drums (Dùndún, Bàtá, Sẹ̀kẹ̀rẹ̀), and Praise Singing (Oríkì)',
        paragraphs: [
          'Yoruba ensembles blend layered percussion cleanly: Ìyá-ìlù (lead talking drum guiding dance steps), Omẹ́lẹ́ (steady rhythm drums), Bàtá (conical fiery-paced drum tied to Ṣàngó celebrations), Sẹ̀kẹ̀rẹ̀ (beaded calabash rattle), and Agogo (metal bell).',
          'Together with Oríkì (family/town praise poetry), music rallies citizens, preserves genealogy, and teaches civic pride across generations.',
        ],
      },
    ],
    typesList: [
      { name: 'Ọdún Ìtàn & Ọba (Royal/Civic)', description: 'Honouring city founders, unity, and royal crowns.', example: 'Ọlọ́jọ́ (Ife), Ojúde Ọba (Ijebu-Ode), Èyọ̀ (Lagos).' },
      { name: 'Ọdún Ìkórè (Harvest Thanks)', description: 'Marking bountiful new yams, kola nuts, or cocoa.', example: 'Ọdún Iṣu Tuntun.' },
      { name: 'Ohun-èlò Orin (Percussion)', description: 'Traditional talking and rhythmic instruments.', example: 'Dùndún/Gángan, Bàtá, Sẹ̀kẹ̀rẹ̀, Agogo.' },
    ],
    characteristics: [
      'Deep blend of choreography, family uniforms ("aṣọ ẹbí"), praise poetry ("oríkì"), and drumming.',
      'Strict cultural etiquette during royal parades (e.g., removing shoes or hats near certain Èyọ̀ processions).',
      'Strong tourism and diaspora homecoming draw every year.',
      'Transmission of oral history across generations through festival songs.',
    ],
    advantages: [
      'Unites diaspora and resident communities in pride, charity, and reunion.',
      'Generates thriving income for hotels, artisans, drummers, and tailors.',
      'Preserves UNESCO-recognized heritage like the Osun-Osogbo Sacred Grove.',
    ],
    disadvantages: [
      'Traffic congestion and heavy crowds can strain city sanitation if poorly managed.',
      'Occasional clashes by unruly youths misrepresent peaceful cultural traditions.',
      'Commercialization risks diluting deeper historical meanings for tourists.',
    ],
    table: {
      title: 'Major Yoruba Festivals, Cities & Highlights',
      headers: ['Festival', 'Key City / Region', 'Signature Highlight'],
      rows: [
        ['Ọdún Ọlọ́jọ́', 'Ilé-Ifẹ̀ (Osun)', 'Oọ̀ni wears the ancient sacred Arẹ̀ crown'],
        ['Ọdún Ọ̀ṣun-Òṣogbo', 'Òṣogbo (Osun)', 'UNESCO sacred river grove & Arugbá procession'],
        ['Ọdún Èyọ̀', 'Ìsàlẹ̀ Èkó (Lagos)', 'White robes, broad hats, and carved Ọ̀páńbàtà staffs'],
        ['Ojúde Ọba', 'Ìjẹ̀bú-Òde (Ogun)', 'Regberegbe age-grades, Aṣọ Òkè, and horse parades'],
      ],
    },
    diagram: {
      title: 'Anatomy of a Talking Drum (Gángan)',
      ascii:
        '     [ Drumhead (Awọ) ]\n' +
        '     | | | | | | | | |  ◀── Leather tension cords (Ọ̀sán)\n' +
        '      \\  Hourglass  /       (Squeezed under arm to pitch Do-Re-Mi!)\n' +
        '     | | | | | | | | |\n' +
        '     [ Bottom Head ]   +  Curved Wooden Stick (Kọ̀ngọ́)',
      description: 'Arm pressure changes cord tension, replicating Yoruba high, mid, and low speech tones.',
    },
    workedExamples: [
      {
        problem: 'Explain technically WHY a Dùndún drum can "speak" Yoruba sentences while most European drums cannot.',
        steps: [
          'Yoruba words rely on three pitch levels (Do-Re-Mi) to convey exact meaning.',
          'The Dùndún drummer squeezes side leather cords ("ọ̀sán") with one arm while striking with a curved stick ("kọ̀ngọ́"), shifting pitch up (Mi), mid (Re), or down (Do) smoothly.',
          'Trained listeners recognize familiar tonal contours of proverbs and praise names!',
        ],
        answer: 'Its squeezable hourglass tension cords imitate Yoruba’s three tonal pitches (Do-Re-Mi) directly.',
      },
      {
        problem: 'Match these festivals to their host towns: (a) Ojúde Ọba, (b) Ọlọ́jọ́, (c) Èyọ̀.',
        steps: [
          'Ojúde Ọba is held annually in Ijebu-Ode.',
          'Ọlọ́jọ́ is celebrated in Ile-Ife.',
          'Èyọ̀ takes place on Lagos Island (Èkó).',
        ],
        answer: '(a) Ìjẹ̀bú-Òde, (b) Ilé-Ifẹ̀, (c) Èkó (Lagos Island).',
      },
    ],
    keyPoints: [
      'Ọdún Ọ̀ṣun-Òṣogbo, Ọlọ́jọ́, Èyọ̀, and Ojúde Ọba are celebrated nationwide.',
      'Dùndún/Gángan talking drums mimic Do-Re-Mi tones via squeezed cords.',
      'Bàtá, Sẹ̀kẹ̀rẹ̀, and Agogo enrich traditional Yoruba ensembles.',
      'Festivals foster tourism, unity, oral history, and artisan jobs.',
      'Peaceful civic conduct keeps heritage proud and welcoming.',
    ],
    topicSummary:
      'Yoruba festivals and talking-drum music preserve royal history, community unity, and vibrant performing arts across towns like Ife, Osogbo, Lagos, and Ijebu-Ode.',
    practiceQuestions: [
      { question: 'Which Yoruba drum produces Do-Re-Mi speech tones by squeezing side cords?', options: ['Agogo', 'Sẹ̀kẹ̀rẹ̀', 'Dùndún / Gángan', 'Kákàkí'], answer: 'Dùndún / Gángan', explanation: 'Arm tension alters pitch to echo spoken Yoruba.' },
      { question: 'Where is the annual Ojúde Ọba festival held?', options: ['Òṣogbo', 'Ìjẹ̀bú-Òde', 'Ìkòròdú', 'Ògbómọ̀ṣọ́'], answer: 'Ìjẹ̀bú-Òde', explanation: 'Ìjẹ̀bú-Òde hosts Ojúde Ọba two days after Eid-el-Kabir.' },
      { question: 'What is the curved wooden stick used to beat a talking drum called?', options: ['Kọ̀ngọ́', 'Ìjàbẹ̀', 'Ọ̀pá', 'Àdá'], answer: 'Kọ̀ngọ́', explanation: 'Kọ̀ngọ́ is the curved striker held by the drummer.' },
      { question: 'Which festival takes place in Ile-Ife featuring the sacred Arẹ̀ crown?', options: ['Ọdún Èyọ̀', 'Ọdún Ọlọ́jọ́', 'Argungu', 'New Yam alone'], answer: 'Ọdún Ọlọ́jọ́', explanation: 'Ọlọ́jọ́ celebrates creation and Oọ̀ni’s sacred crown in Ilé-Ifẹ̀.' },
      { question: 'What material makes up a Sẹ̀kẹ̀rẹ̀?', options: ['Iron bell', 'Hollowed calabash netted with beads/cowries', 'Bamboo flute', 'Goat horn'], answer: 'Hollowed calabash netted with beads/cowries', explanation: 'Shaking and slapping a beaded calabash gives crisp rhythmic rattle.' },
      { question: 'Why is Ọ̀ṣun-Òṣogbo globally significant?', options: ['Largest desert race', 'UNESCO World Heritage sacred grove & tourism festival', 'Only held once every 50 years', 'Silent ceremony'], answer: 'UNESCO World Heritage sacred grove & tourism festival', explanation: 'Its sacred forest and annual festival hold UNESCO World Heritage recognition.' },
    ],
  },
  {
    id: 'ng-yor-t3-s3',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'Third Term',
    order: 19,
    title: 'Ise Ibile (Traditional Crafts)',
    summary:
      'Indigenous Yoruba occupations ("Iṣẹ́ Ìbílẹ̀")—Àgbẹ̀ (farming), Àgbẹ̀dẹ (blacksmithing), Aṣọ-híhun (weaving), Aró-dídá (dyeing), Amọ̀kòkò (pottery), and Gbẹ́nàgbẹ́nà (woodcarving)—with tools and modern relevance.',
    readMinutes: 16,
    notes: [],
    introduction:
      'How did ancient Ife bronze casters, Oyo weavers, Iseyin iron smiths, and Abeokuta indigo dyers create masterpieces admired in museums worldwide? Through disciplined apprenticeship ("Ìkọ́ṣẹ́") in Iṣẹ́ Ìbílẹ̀—the skilled traditional crafts that supplied every tool, bowl, garment, and palace door in Yoruba cities!',
    definitions: [
      { term: 'Iṣẹ́ Ìbílẹ̀ (Traditional Craft/Trade)', meaning: 'Indigenous self-reliant occupations passed down through guilds and family apprenticeships before industrial factories arrived.' },
      { term: 'Àgbẹ̀ (Farmer)', meaning: 'Backbone occupation cultivating yams ("iṣu"), cocoa ("kòkó"), kola nuts ("obì"), oil palm ("ọ̀pẹ"), and vegetables using hoes ("ọkọ́") and cutlasses ("àdá").' },
      { term: 'Àgbẹ̀dẹ (Blacksmith)', meaning: 'Skilled metalworker forging iron hoes, cutlasses, knives, bells, and farm traps inside a bellows-heated smithy ("ilé àgbẹ̀dẹ").' },
      { term: 'Aṣọ-híhun & Aró-dídá (Weaving & Dyeing)', meaning: 'Loom weavers ("oníṣẹ́ òfì") producing Aṣọ Òkè strips and indigo dyers ("alaró") colouring cotton threads and Àdìrẹ cloth.' },
      { term: 'Amọ̀kòkò & Gbẹ́nàgbẹ́nà (Pottery & Carving)', meaning: 'Clay potters shaping water coolers ("àmù") and wood/calabash carvers ("gbẹ́nàgbẹ́nà") crafting mortars, royal doors, and masks.' },
    ],
    formulas: [
      { label: 'Apprenticeship Training Cycle (Ìkọ́ṣẹ́)', expression: 'Ìwọ́sẹ́ (Enrolment) → Ìkọ́ṣẹ́ (3–7 yrs Hands-On Mastery) → Ìwúyè / Ìyọ̀ǹda (Freedom Ceremony)', notes: 'Graduates received tools and blessings from their master ("Ọ̀gá") before opening independent workshops!' },
      { label: 'Artisan-Tool Matching Formula', expression: 'Àgbẹ̀ → Ọkọ́ & Àdá  |  Àgbẹ̀dẹ → Ọwọ́-íná & Ọmọ-owú (Anvil/Hammer)  |  Oníṣẹ́ Òfì → Àṣà & Òfì  |  Amọ̀kòkò → Amọ̀ (Clay)', notes: 'Notice how every craft links to a raw local material—soil, iron ore, cotton, clay, or iroko wood!' },
    ],
    sections: [
      {
        heading: 'How Traditional Trades Built Interdependent Yoruba Economies',
        paragraphs: [
          'Traditional trades operated like an interlocking engine: farmers ("Àgbẹ̀") needed sharp hoes and cutlasses forged by blacksmiths ("Àgbẹ̀dẹ"); blacksmiths relied on palm-kernel charcoal and food grown by farmers; weavers ("Aláṣọ") bought hand-spun cotton ("òwú") and natural indigo dye ("ẹlú").',
          'Many family lineages still carry their proud ancestral trade inside surnames and Oríkì—such as "Ọ̀nà" (carver/artisan) or "Ògún" names linking to ironworking.',
        ],
      },
      {
        heading: 'Why Indigenous Crafts Still Matter in Nigeria’s Modern Economy',
        paragraphs: [
          'Far from vanishing, upgraded traditional crafts thrive in export markets today: Abeokuta Àdìrẹ fashion houses ship worldwide; clay water-coolers ("àmù") inspire eco-friendly ceramics; Iseyin Aṣọ Òkè remains indispensable for weddings; carved iroko panels adorn modern embassies.',
          'Teaching youths respect for skilled manual trades reduces white-collar unemployment and proves "Iṣẹ́ ọwọ́ kì í dáni lẹ́yìn" (Handcraft skills never desert their owner).',
        ],
      },
    ],
    typesList: [
      { name: 'Farming & Hunting (Àgbẹ̀ & Ọdẹ)', description: 'Food, cocoa, palm-oil production, and forest wildlife protection.', example: 'Tools: Ọkọ́, Àdá, Ibọn ọdẹ.' },
      { name: 'Metal & Wood Craft (Àgbẹ̀dẹ & Gbẹ́nàgbẹ́nà)', description: 'Forging iron tools and carving wooden drums, stools, and mortars.', example: 'Tools: Ìwú/bellows, àáké, ìrọ̀n.' },
      { name: 'Textile & Clay Craft (Òfì, Aró & Amọ̀kòkò)', description: 'Weaving Aṣọ Òkè, dyeing Àdìrẹ, and firing clay pots.', example: 'Products: Àmù (water pot), Àdìrẹ.' },
    ],
    characteristics: [
      'Organized through strict guild rules ensuring quality and fair pricing.',
      'Hands-on apprenticeship ("Ìkọ́ṣẹ́") emphasizing patience, honesty, and respect.',
      'Locally sourced, biodegradable raw materials (clay, wood, cotton, natural indigo).',
      'Strong occupational songs and greetings (e.g., "Àròkò / Ọ̀gá ẹ kú iṣẹ́").',
    ],
    advantages: [
      'Fosters genuine youth self-employment ("àìṣọ̀lẹ") without waiting on scarce desk jobs.',
      'Generates foreign exchange through Nigerian fashion, carvings, and pottery exports.',
      'Preserves historic Yoruba engineering and artistic design.',
    ],
    disadvantages: [
      'Slow manual output raises unit cost compared to automated foreign imports.',
      'Youth stigma viewing blue-collar crafts as inferior slows apprenticeship enrolment.',
      'Harsh furnace heat (blacksmithing) or prolonged smoke inhalation requires modern safety gear.',
    ],
    table: {
      title: 'Six Yoruba Crafts, Raw Materials, and Signature Products',
      headers: ['Yoruba Artisan', 'English Craft', 'Primary Material', 'Famous Product'],
      rows: [
        ['Àgbẹ̀', 'Farmer', 'Fertile soil & seeds', 'Yam, cassava, cocoa, palm oil'],
        ['Àgbẹ̀dẹ', 'Blacksmith', 'Iron / scrap steel & charcoal', 'Ọkọ́ (hoe), àdá (cutlass), bells'],
        ['Gbẹ́nàgbẹ́nà', 'Woodcarver', 'Iroko / mahogany wood', 'Odó (mortar), royal doors, drum shells'],
        ['Amọ̀kòkò', 'Potter', 'Clean clay (amọ̀)', 'Àmù (cool water pot), ìkòkò (soup pot)'],
        ['Aláró', 'Dyer', 'Cotton cloth & indigo leaves (ẹlú)', 'Àdìrẹ cloth'],
        ['Oníṣẹ́ Òfì', 'Loom weaver', 'Cotton / silk threads', 'Aṣọ Òkè strips'],
      ],
    },
    diagram: {
      title: 'Interlocking Yoruba Village Craft Economy',
      ascii:
        '      [ ÀGBẸ̀ (Farmer) ]  ──feeds all──▶  [ ÀGBẸ̀DẸ (Smith) ]\n' +
        '            ▲                                    │\n' +
        '    supplies cotton/clay                  forges hoes/axes\n' +
        '            │                                    ▼\n' +
        '   [ ALÁṢỌ & AMỌ̀KÒKÒ ]  ◀──carves looms──  [ GBẸ́NÀGBẸ́NÀ ]',
      description: 'Every Yoruba craft supplies essential tools, clothing, food, or vessels to all others.',
    },
    workedExamples: [
      {
        problem: 'Identify the Yoruba artisan who makes each item: (a) water cooler pot ("àmù"), (b) iron hoe ("ọkọ́"), (c) wooden mortar ("odó").',
        steps: [
          '(a) Àmù is shaped from clay by a potter → Amọ̀kòkò.',
          '(b) Ọkọ́ is forged from iron by a blacksmith → Àgbẹ̀dẹ.',
          '(c) Odó is carved from solid wood by a woodcarver → Gbẹ́nàgbẹ́nà.',
        ],
        answer: '(a) Amọ̀kòkò, (b) Àgbẹ̀dẹ, (c) Gbẹ́nàgbẹ́nà.',
      },
      {
        problem: 'State two modern reasons Nigerian students still benefit from learning Iṣẹ́ Ìbílẹ̀ crafts.',
        steps: [
          '1. Economic independence: Modern Àdìrẹ, Aṣọ Òkè, and pottery attract lucrative local and international buyers.',
          '2. Cultural & ecological value: Traditional crafts use sustainable local materials and preserve heritage.',
        ],
        answer: 'Crafts provide profitable self-employment/export income and preserve sustainable cultural heritage.',
      },
    ],
    keyPoints: [
      'Àgbẹ̀ (farming), Àgbẹ̀dẹ (blacksmithing), Amọ̀kòkò (pottery), Gbẹ́nàgbẹ́nà (carving), Aláró (dyeing), and Oníṣẹ́ Òfì (weaving) are major Yoruba trades.',
      'Apprenticeship ("Ìkọ́ṣẹ́") builds mastery and ends with graduation ("Ìwúyè/Ìyọ̀ǹda").',
      'Ọkọ́ (hoe) and àdá (cutlass) are classic farm tools forged by blacksmiths.',
      'Àmù clay pots keep drinking water cool naturally without electricity.',
      'Upgraded crafts provide strong youth entrepreneurship opportunities.',
    ],
    topicSummary:
      'Indigenous Yoruba crafts built self-reliant communities through structured apprenticeships and continue inspiring vibrant modern entrepreneurship in fashion, ceramics, and carving.',
    practiceQuestions: [
      { question: 'Who carves wooden mortars ("odó") and palace doors?', options: ['Àgbẹ̀dẹ', 'Amọ̀kòkò', 'Gbẹ́nàgbẹ́nà', 'Aláró'], answer: 'Gbẹ́nàgbẹ́nà', explanation: 'Gbẹ́nàgbẹ́nà specializes in sculpting wood (and calabash designs).' },
      { question: 'Which craft produces "Àmù" and "Ìkòkò" from clay?', options: ['Amọ̀kòkò', 'Àgbẹ̀', 'Ọdẹ', 'Oníṣẹ́ Òfì'], answer: 'Amọ̀kòkò', explanation: 'Amọ̀ = clay; Amọ̀kòkò = clay potter.' },
      { question: 'What is the Yoruba word for a blacksmith’s workshop?', options: ['Ọjà', 'Ilé àgbẹ̀dẹ', 'Oko', 'Ilé ìwé'], answer: 'Ilé àgbẹ̀dẹ', explanation: 'Àgbẹ̀dẹ works inside the smithy ("ilé àgbẹ̀dẹ").' },
      { question: 'Which tool pair is most closely associated with Àgbẹ̀ (farming)?', options: ['Kọ̀ngọ́ & Sẹ̀kẹ̀rẹ̀', 'Ọkọ́ & Àdá', 'Needle & Scissors', 'Brush & Paint'], answer: 'Ọkọ́ & Àdá', explanation: 'Hoe (ọkọ́) and cutlass (àdá) are primary farming tools.' },
      { question: 'What raw leaf gives natural blue dye in traditional Aláró work?', options: ['Ewédú', 'Ẹlú (indigo)', 'Ọ̀gẹ̀dẹ̀', 'Tẹ̀tẹ̀'], answer: 'Ẹlú (indigo)', explanation: 'Fermented ẹlú (Lonchocarpus cyanescens) provides classic deep indigo dye.' },
      { question: 'What does "Ìkọ́ṣẹ́" mean in traditional craft guilds?', options: ['Selling abroad', 'Apprenticeship training under a master', 'Retiring from work', 'Borrowing cash'], answer: 'Apprenticeship training under a master', explanation: 'Ìkọ́ṣẹ́ means learning a trade hands-on under an experienced Ọ̀gá.' },
    ],
  },
  {
    id: 'ng-yor-t3-s4',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'Third Term',
    order: 20,
    title: 'Oju Ojo (Seasons: Eerun & Ojo)',
    summary:
      'Tropical Nigerian seasons in Yoruba—Ìgbà Òjò (Wet Season), Ìgbà Ẹ̀ẹ̀rùn (Dry Season), and Ọyẹ́ (Harmattan)—plus weather vocabulary (afẹ́fẹ́, ààrá, mọ̀nàmọ́ná, oòrùn) and seasonal farm cycles.',
    readMinutes: 16,
    notes: [],
    introduction:
      'When dry Sahara dust ("Ọyẹ́") cools January mornings in Oyo and sudden dark thunderclouds ("kùrukùru / ààrá") crack open April afternoons in Ondo, Yoruba weather words paint the whole sky vividly! Farmers, travelers, and exam candidates rely on accurate "Ojú Ọjọ́" vocabulary to describe Nigeria’s climate cleanly.',
    definitions: [
      { term: 'Ojú Ọjọ́ (Weather / Sky Condition)', meaning: 'Daily or seasonal atmospheric state covering sunshine, rain, wind, thunder, and cool dry haze.' },
      { term: 'Ìgbà Òjò (Rainy / Wet Season)', meaning: 'Lush months roughly from April to October marked by steady rainfall ("òjò rírọ̀"), green forests, and planting/weeding cycles.' },
      { term: 'Ìgbà Ẹ̀ẹ̀rùn (Dry Season)', meaning: 'Warm, sunny months roughly from November to March marked by dry soil, clear skies, bright sunshine ("oòrùn"), and bush-clearing/harvest.' },
      { term: 'Ìgbà Ọyẹ́ (Harmattan)', meaning: 'Cool, dusty north-easterly wind arriving inside early Ẹ̀ẹ̀rùn (Dec–Jan), bringing crisp nights, dry lips, and misty mornings.' },
      { term: 'Mọ̀nàmọ́ná & Ààrá (Lightning & Thunder)', meaning: 'Bright sky flash (mọ̀nàmọ́ná) followed by deep rolling thunder (ààrá) during heavy tropical storms.' },
    ],
    formulas: [
      { label: 'Two Main Yoruba Seasons Breakdown', expression: 'Ọdún = Ìgbà Òjò (Rainy: Apr–Oct)  +  Ìgbà Ẹ̀ẹ̀rùn (Dry: Nov–Mar, featuring Ọyẹ́ Dec–Jan)', notes: 'Unlike Europe’s 4 seasons, Nigeria experiences 2 primary tropical seasons!' },
      { label: 'Weather Sentence Builder', expression: 'Òjò ń rọ̀ (It is raining)  |  Oòrùn ń ràn (The sun is shining)  |  Afẹ́fẹ́ ń fẹ́ (Wind is blowing)  |  Ọyẹ́ ń mú (Harmattan is cold)', notes: 'Notice how exact verbs pair uniquely: rọ̀ (rain), ràn (sun), fẹ́ (wind), mú (cold/harmattan)!' },
    ],
    sections: [
      {
        heading: 'Comparing Ìgbà Òjò, Ìgbà Ẹ̀ẹ̀rùn, and Ọyẹ́',
        paragraphs: [
          'During Ìgbà Òjò (Rainy Season), soil softens for planting yams, maize, cassava, and vegetables; rivers swell; and thick green leaves carpet hills—though storms occasionally damage roofs or flood blocked gutters.',
          'During Ìgbà Ẹ̀ẹ̀rùn (Dry Season), sunshine intensifies ("oòrùn ń ràn gan-an"), farmers sun-dry cocoa beans and yam chips for storage, and builders mould mud/concrete blocks easily. Within early Ẹ̀ẹ̀rùn sits Ọyẹ́ (Harmattan), famous for fine dusty air and cracked skin ("ẹnu gbígba") requiring shea butter ("òrí")!',
        ],
      },
      {
        heading: 'Natural Signs, Greetings, and Climate Care',
        paragraphs: [
          'Yoruba greets every weather change warmly: "Ẹ kú òjò!" (rainy day), "Ẹ kú oòrùn!" (hot sun), "Ẹ kú ọyẹ́!" (cold dusty morning). When dark clouds gather, elders urge children indoors safely away from tall trees and open water due to "mọ̀nàmọ́ná" (lightning) and "ààrá" (thunder).',
          'Modern climate awareness teaches protecting trees ("ìṣọ́ igi") and keeping drains clear during Ìgbà Òjò to prevent deadly urban floods.',
        ],
      },
    ],
    typesList: [
      { name: 'Ìgbà Òjò (Wet Season)', description: 'Lush planting season with frequent showers and thunderstorms.', example: 'Àgbàdo gbígbin (maize planting) & rain harvesting.' },
      { name: 'Ìgbà Ẹ̀ẹ̀rùn (Dry Season)', description: 'Warm harvest and crop-drying period with bright sunshine.', example: 'Sun-drying cocoa ("kòkó") and yam chips ("èlùbọ́").' },
      { name: 'Ìgbà Ọyẹ́ (Harmattan Wind)', description: 'Crisp, dusty northern breeze cooling December–January mornings.', example: 'Wearing thick sweaters and applying òrí (shea butter).' },
    ],
    characteristics: [
      'Two main tropical seasons instead of four temperate seasons.',
      'Exact verb pairings: "òjò ń rọ̀" (never "oòrùn ń rọ̀"!) and "oòrùn ń ràn".',
      'Direct influence on traditional festival dates and farming schedules.',
      'Rich weather greetings connecting neighbours empathetically.',
    ],
    advantages: [
      'Reliable rainy season feeds rain-fed Nigerian agriculture without costly artificial irrigation.',
      'Bright dry-season sunlight preserves harvests naturally and provides solar energy.',
      'Cool Harmattan offers natural relief from intense afternoon heat.',
    ],
    disadvantages: [
      'Blocked drains during heavy Ìgbà Òjò trigger destructive flooding.',
      'Severe dry-season heat increases bushfire ("iná igbó") risks if hunters or farmers stay careless.',
      'Harmattan dust triggers coughs, dry skin, and low visibility for flights and highways.',
    ],
    table: {
      title: 'Yoruba Weather Terms & Exact Verbs',
      headers: ['Yoruba Noun', 'English Meaning', 'Correct Verb Pair', 'Full Sentence Example'],
      rows: [
        ['Òjò', 'Rain', 'rọ̀', 'Òjò ń rọ̀ lóòní (It is raining today).'],
        ['Oòrùn', 'Sun / Sunshine', 'ràn', 'Oòrùn ń ràn ní ọ̀sán (The sun shines at noon).'],
        ['Afẹ́fẹ́', 'Wind / Breeze', 'fẹ́', 'Afẹ́fẹ́ tútù ń fẹ́ (A cool breeze blows).'],
        ['Ọyẹ́', 'Harmattan', 'mú', 'Ọyẹ́ ń mú ní oṣù Ọ̀pẹ́ (Harmattan is cold in Dec).'],
        ['Ààrá', 'Thunder', 'sán', 'Ààrá ń sán ní òfuurufú (Thunder rumbles).'],
      ],
    },
    diagram: {
      title: 'Annual Yoruba Seasonal Wheel',
      ascii:
        '      NOV – MAR: ÌGBÀ Ẹ̀Ẹ̀RÙN (Dry Season)\n' +
        '       ├── Dec–Jan: Ọyẹ́ (Cool Dusty Harmattan)\n' +
        '       └── Feb–Mar: Intense Oòrùn (Crop Drying & Land Prep)\n' +
        '                  │\n' +
        '                  ▼\n' +
        '      APR – OCT: ÌGBÀ ÒJÒ (Rainy Season)\n' +
        '       └── Steady Òjò, Ààrá & Planting / Weeding Cycle',
      description: 'How Nigeria’s two primary Yoruba seasons divide the twelve months.',
    },
    workedExamples: [
      {
        problem: 'Choose the correct verb for each weather noun: (a) Òjò ń _____, (b) Oòrùn ń _____, (c) Afẹ́fẹ́ ń _____.',
        steps: [
          'Rain falls → rọ̀ (Òjò ń rọ̀).',
          'Sun shines → ràn (Oòrùn ń ràn).',
          'Wind blows → fẹ́ (Afẹ́fẹ́ ń fẹ́).',
        ],
        answer: '(a) rọ̀, (b) ràn, (c) fẹ́.',
      },
      {
        problem: 'Which Yoruba greeting would you use on a cold, dusty December morning, and what natural lotion protects skin?',
        steps: [
          'December mornings fall inside Harmattan ("Ọyẹ́"), so greet warmly: "Ẹ kú ọyẹ́ o!"',
          'Traditional natural skin moisturizer used during Harmattan is shea butter ("òrí").',
        ],
        answer: 'Greeting: "Ẹ kú ọyẹ́ o!"  |  Skin balm: Òrí (shea butter).',
      },
    ],
    keyPoints: [
      'Ìgbà Òjò (rainy season) and Ìgbà Ẹ̀ẹ̀rùn (dry season) are Nigeria’s two main seasons.',
      'Ọyẹ́ (Harmattan) brings cool, dusty winds around December–January.',
      'Pair weather nouns with exact verbs: òjò/rọ̀, oòrùn/ràn, afẹ́fẹ́/fẹ́, ọyẹ́/mú, ààrá/sán.',
      'Mọ̀nàmọ́ná means lightning and ààrá means thunder.',
      'Clear drains prevent floods during Ìgbà Òjò, while firebreaks prevent dry-season bushfires.',
    ],
    topicSummary:
      'Yoruba weather vocabulary accurately captures Nigeria’s rainy season (Ìgbà Òjò), dry season (Ìgbà Ẹ̀ẹ̀rùn), and Harmattan (Ọyẹ́) using crisp noun-verb pairings.',
    practiceQuestions: [
      { question: 'What is the Yoruba name for the Dry Season?', options: ['Ìgbà Òjò', 'Ìgbà Ẹ̀ẹ̀rùn', 'Ìgbà Ọ̀gẹ̀dẹ̀', 'Ìgbà Ọ̀sán'], answer: 'Ìgbà Ẹ̀ẹ̀rùn', explanation: 'Ìgbà Ẹ̀ẹ̀rùn denotes the dry season.' },
      { question: 'Complete accurately: "Oòrùn ń ______."', options: ['rọ̀', 'fẹ́', 'ràn', 'sán'], answer: 'ràn', explanation: 'The sun shines ("ràn"), whereas rain falls ("rọ̀").' },
      { question: 'Which cool, dusty wind blows mostly in December and January?', options: ['Ọyẹ́ (Harmattan)', 'Mọ̀nàmọ́ná', 'Ààrá', 'Òjò'], answer: 'Ọyẹ́ (Harmattan)', explanation: 'Ọyẹ́ refers specifically to the cool Harmattan breeze.' },
      { question: 'What does "Mọ̀nàmọ́ná" translate to in English?', options: ['Rainbow', 'Lightning', 'Hailstone', 'Sunshine'], answer: 'Lightning', explanation: 'Mọ̀nàmọ́ná is lightning; ààrá is thunder.' },
      { question: 'In which season do Nigerian farmers mainly clear land and sun-dry cocoa?', options: ['Ìgbà Ẹ̀ẹ̀rùn', 'Deep Ìgbà Òjò floods', 'Only at midnight', 'Never'], answer: 'Ìgbà Ẹ̀ẹ̀rùn', explanation: 'Bright sunshine during Ìgbà Ẹ̀ẹ̀rùn dries harvested cocoa and yam chips naturally.' },
      { question: 'What greeting fits a bright, scorching afternoon?', options: ['Ẹ kú òjò', 'Ẹ kú oòrùn', 'Ẹ kú àna', 'Ẹ kú ọdún'], answer: 'Ẹ kú oòrùn', explanation: 'Yoruba greetings acknowledge current weather empathetically ("Ẹ kú oòrùn!").' },
    ],
  },
  {
    id: 'ng-yor-t3-s5',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'Third Term',
    order: 21,
    title: 'Itumo (English ↔ Yoruba Translation)',
    summary:
      'Principles of natural contextual translation ("Ìtumọ̀ Èdè")—avoiding word-for-word traps, handling idioms/proverbs, loanword adaptation ("Gírámà/Fọ́nọ́lọ́jì"), and bilingual exam drills.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Why does translating "I am coming" word-for-word into "Mo ń bọ̀" work—while translating "Kick the bucket" word-for-word into "Gba garawa ní ìpá" makes a Yoruba elder burst out laughing?! True translation ("Ìtumọ̀") captures MEANING, CULTURE, and TONE naturally rather than swapping single dictionary words blindly.',
    definitions: [
      { term: 'Ìtumọ̀ Èdè (Translation)', meaning: 'Rendering the exact meaning, style, and intent of a source sentence accurately into natural target language.' },
      { term: 'Ìtumọ̀ Ọ̀rọ̀-kọ̀ọ̀kan (Literal / Word-for-Word Trap)', meaning: 'Mechanical dictionary substitution that destroys idioms and natural Yoruba word order.' },
      { term: 'Ìtumọ̀ Ìbámu / Ìtumọ̀ Ìjìnlẹ̀ (Idiomatic Translation)', meaning: 'Translating fixed expressions and proverbs into their true cultural equivalents (e.g., "Once in a blue moon" → "Èèkọ̀ọ̀kan" / "Lẹ́ẹ̀kọ̀ọ̀kan").' },
      { term: 'Àyàlò Ọ̀rọ̀ (Loanword Adaptation)', meaning: 'Borrowing modern scientific/English terms seamlessly into Yoruba vowel-ending spelling—e.g., "kọ̀mpútà" (computer), "tẹlifíṣọ̀n" (television).' },
      { term: 'Òǹtúmọ̀ (Translator)', meaning: 'A bilingual writer/speaker skilled in both source and target grammar and culture.' },
    ],
    formulas: [
      { label: 'Three-Step Translation Check', expression: '1. Grasp Full Source Meaning  →  2. Choose Natural Target Structure (Idioms + Honorifics!)  →  3. Verify Dots & Tones', notes: 'Wait: Check adjective order too! English "red house" puts adjective first, Yoruba puts noun FIRST ("ilé pupa")!' },
      { label: 'Loanword Adaptation Rule', expression: 'Break consonant clusters with epenthetic vowels (i/u)  +  End on a vowel  +  Assign natural tones', notes: 'Examples: School → Sùkúrù (or Ilé-ìwé), Table → Tábìlì, Bread → Búrẹ́dì, Motor → Mọ́tò.' },
    ],
    sections: [
      {
        heading: 'Three Big Traps in English ↔ Yoruba Translation',
        paragraphs: [
          'Trap 1 — Word Order Flip: English puts adjectives BEFORE nouns ("my new white book"), whereas Yoruba places possessives and adjectives AFTER nouns ("ìwé funfun mi tuntun"). Translating "new book" as "tuntun ìwé" is ungrammatical!',
          'Trap 2 — Idioms & Courtesy: English "Don’t mention it" after "Thank you" becomes "Kò tọ́pẹ́!" (It does not deserve thanks—no sweat!), NOT "Má dárúkọ rẹ̀"! Meanwhile "Thank you, sir" to an elder requires honorific "Ẹ ṣé gan-an, bàbá / sà".',
        ],
      },
      {
        heading: 'Translating Modern Terms and Native Idioms Cleanly',
        paragraphs: [
          'When native Yoruba words already exist—use them proudly! Write "Ilé-ìwé" instead of "sùkúrù", "ọkọ̀ òfuurufú" (aeroplane), "fọ́tò / àwòrán" (photograph), and "ẹ̀rọ ayára-bí-àṣá" (computer). Only adapt loanwords ("tábìlì", "bútà", "rélùwéè") when clean native equivalents are missing.',
          'For idioms: "He kicked the bucket" translates idiomatically as "Ó kú / Ó ti jáde láyé", while "Àgbàrá kò ní gbé wa lọ" means "We won’t get swept away by trouble / chaos."',
        ],
      },
    ],
    typesList: [
      { name: 'Ìtumọ̀ Gbólóhùn (Sentence Translation)', description: 'Matching tense ("ń", "ti", "yóò") and word order accurately.', example: '"She has eaten" → "Ó ti jẹun."' },
      { name: 'Ìtumọ̀ Àṣà (Cultural/Idiom Match)', description: 'Swapping idioms and proverbs for true native equivalents.', example: '"Charity begins at home" → "Ilé la ti ń kọ́ èṣọ́ ròde."' },
      { name: 'Àyàlò (Phonological Borrowing)', description: 'Reshaping foreign tech/food words cleanly to Yoruba syllable rules.', example: 'Table → Tábìlì; Motor → Mọ́tò.' },
    ],
    characteristics: [
      'Prioritizes natural meaning over rigid word count.',
      'Preserves tense aspect markers: present progressive (ń), past completed (ti), future (yóò/máa).',
      'Matches age/status formality ("Ẹ" vs "O") accurately.',
      'Respects Yoruba Noun + Adjective + Possessive word order.',
    ],
    advantages: [
      'Prevents cross-cultural misunderstandings in law courts, hospitals, and newsrooms.',
      'Expands scientific, medical, and digital knowledge for millions of Yoruba speakers.',
      'Sharpens grammatical mastery of BOTH English and Yoruba simultaneously.',
    ],
    disadvantages: [
      'Word-for-word machine translations often mangle proverbs and tonal minimal pairs.',
      'Some specialized terms require multi-word descriptive phrasing in Yoruba.',
      'Neglecting sub-dots reverses meanings during back-translation.',
    ],
    table: {
      title: 'Literal Traps vs Natural Yoruba Translations',
      headers: ['English Source', 'Literal Trap (WRONG)', 'Natural Idiomatic Yoruba (RIGHT)'],
      rows: [
        ['You are welcome (after thanks)', 'O jẹ́ ìkíni', 'Kò tọ́pẹ́!'],
        ['My white shirt', 'Mi funfun ṣẹ́ẹ̀tì', 'Ẹ̀wù funfun mi'],
        ['She has arrived', 'Ó ní dé', 'Ó ti dé'],
        ['They will go tomorrow', 'Wọ́n yóò lọ ọ̀la', 'Wọ́n yóò lọ ní ọ̀la / lọ́la'],
        ['He kicked the bucket', 'Ó ta garawa ní ìpá', 'Ó ti kú / Ó papòdà (polite)'],
      ],
    },
    diagram: {
      title: 'Bilingual Translation Pipeline',
      ascii:
        '  [ English Text ]  ──▶  Strip Idioms/Tense  ──▶  Flip Noun+Adj Order\n' +
        '                                                          │\n' +
        '  [ Natural Dotted Yoruba Output ]  ◀──  Add Honorifics ("Ẹ"/"O") & Tones',
      description: 'Four checks guaranteeing idiomatic, grammatically accurate bilingual translation.',
    },
    workedExamples: [
      {
        problem: 'Translate into natural, tone-marked Yoruba: "My younger brother bought two big black bags yesterday."',
        steps: [
          'Subject: "My younger brother" → Àbúrò mi ọkùnrin.',
          'Verb + past time: "bought yesterday" → rà ... ní àná (láàná).',
          'Object with Yoruba Noun+Adjective+Number order: "two big black bags" → àpò dúdú ńlá méjì.',
          'Assemble smoothly: "Àbúrò mi ọkùnrin ra àpò dúdú ńlá méjì ní àná." (Note rà drops to ra before object!).',
        ],
        answer: 'Àbúrò mi ọkùnrin ra àpò dúdú ńlá méjì ní àná.',
      },
      {
        problem: 'Adapt these two English words cleanly into Yoruba loanword spelling: "Bread" and "Radio".',
        steps: [
          'Break consonant cluster "br-" and add final vowel "-i": Búrẹ́dì.',
          'Adapt vowels cleanly in "Radio": Rédíò.',
        ],
        answer: 'Bread → Búrẹ́dì; Radio → Rédíò.',
      },
    ],
    keyPoints: [
      'Translate meaning and natural idioms, NEVER mechanical word-for-word order.',
      'Yoruba puts Nouns BEFORE adjectives and numbers (ilé funfun méjì = two white houses).',
      'Verb "rà" (buy) shifts tone to Mid "ra" immediately before a noun object.',
      'Adapt foreign loanwords cleanly so they never end in bare consonants (búrẹ́dì, tábìlì).',
      'Choose "Ẹ" vs "O" accurately based on the speaker’s respect relationship.',
    ],
    topicSummary:
      'Effective English–Yoruba translation preserves true meaning, cultural idioms, Noun-Adjective order, and accurate tonal orthography without literal traps.',
    practiceQuestions: [
      { question: 'Which is the correct Yoruba translation for "big red house"?', options: ['ńlá pupa ilé', 'ilé pupa ńlá', 'pupa ilé ńlá', 'ilé ńlá’s pupa'], answer: 'ilé pupa ńlá', explanation: 'Yoruba puts the head noun FIRST, followed by modifiers.' },
      { question: 'How do you translate "You’re welcome" politely after "O ṣé"?', options: ['O jẹ́ àbọ̀', 'Kò tọ́pẹ́', 'Mo lọ', 'Eélòó ni'], answer: 'Kò tọ́pẹ́', explanation: '"Kò tọ́pẹ́" literally means "It needs no thanks"—natural polite reply.' },
      { question: 'Which borrowed Yoruba spelling follows proper syllable rules for "Table"?', options: ['Tabl', 'Tábìlì', 'Tablee', 'Tàb'], answer: 'Tábìlì', explanation: 'Yoruba breaks the "-bl" cluster with "i" and ends on a vowel.' },
      { question: 'Translate "Wọ́n ti jẹun" into English.', options: ['They are eating', 'They will eat', 'They have eaten', 'Who ate?'], answer: 'They have eaten', explanation: '"ti" marks completed past/perfective action.' },
      { question: 'Why is literal translation risky for idioms like "Once in a blue moon"?', options: ['Moon changes colour', 'Listeners misunderstand completely because idioms carry non-literal meaning', 'Yoruba has no numbers', 'Verbs disappear'], answer: 'Listeners misunderstand completely because idioms carry non-literal meaning', explanation: 'Idioms must be matched with target idioms (e.g. "lẹ́ẹ̀kọ̀ọ̀kan").' },
      { question: 'Identify the future tense marker in "Ọ̀la ni mo máa / yóò lọ."', options: ['ni', 'mo', 'yóò / máa', 'lọ'], answer: 'yóò / máa', explanation: '"yóò" (and "máa" in spoken contexts) marks future action.' },
    ],
  },
  {
    id: 'ng-yor-t3-s6',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'Third Term',
    order: 22,
    title: 'Aroko (Short Composition)',
    summary:
      'Types of Yoruba essays ("Àròkọ")—Àròkọ Oníròyìn (narrative), Àpèjúwe (descriptive), Aláríyànjiyàn (argumentative), and Oníṣẹ́/Ìṣàlàyé (expository)—with outlining, cohesive linkers, and model paragraphs.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Staring at a blank WAEC essay prompt in Yoruba and wondering how to turn five ideas into a vivid, flowing 400-word composition? Mastering Àròkọ (Essay Writing) gives you a clean blueprint—outline ("Ìlà Àròkọ"), spicy proverbs ("Òwe"), cohesive linkers ("Láfikún", "Ṣùgbọ́n", "Ní ìparí"), and punchy conclusions!',
    definitions: [
      { term: 'Àròkọ (Essay / Composition)', meaning: 'Organized multi-paragraph prose exploring a topic, story, description, or debate cleanly in standard Yoruba.' },
      { term: 'Àròkọ Oníròyìn (Narrative Essay)', meaning: 'Storytelling essay recounting a past experience, trip, or moral tale in chronological order ("Lẹ́yìn èyí...").' },
      { term: 'Àròkọ Àpèjúwe (Descriptive Essay)', meaning: 'Sensory essay painting a vivid picture of a person, festival, school, or market using rich adjectives.' },
      { term: 'Àròkọ Aláríyànjiyàn (Argumentative / Debate)', meaning: 'Persuasive essay defending one clear side of a motion ("Mo dúró ní ẹ̀gbẹ́...", "Kò sí àní-àní pé...").' },
      { term: 'Àròkọ Ìṣàlàyé (Expository Essay)', meaning: 'Informative essay explaining how something works or why an issue matters (e.g., causes of road accidents or benefits of farming).' },
    ],
    formulas: [
      { label: 'Universal 5-Paragraph Àròkọ Blueprint', expression: 'Ìfáárà (Intro + Hook/Proverb)  →  Ìpínrọ̀ 2–4 (3 Clear Main Ideas)  →  Ìparí (Summary & Recommendation)', notes: 'Always draft a 5-point scratch outline ("Ìlà Àròkọ") for 3 minutes before writing!' },
      { label: 'High-Scoring Yoruba Transition Linkers', expression: 'Lákọ̀ọ́kọ́ (Firstly)  →  Láfikún / Síwájú sí i (Furthermore)  →  Lóòótọ́ ni... ṣùgbọ́n (Admittedly... however)  →  Ní ìkádìí (In conclusion)', notes: 'Connectors raise organization scores immediately in WAEC/NECO!' },
    ],
    sections: [
      {
        heading: 'Choosing and Structuring Each Àròkọ Type Effectively',
        paragraphs: [
          'In Àròkọ Oníròyìn (e.g., "Ọjọ́ kan tí n kò lè gbàgbé"—A day I can never forget), keep past-tense clarity steady, include realistic dialogue, and end with a lesson learned. In Àròkọ Àpèjúwe (e.g., "Ilé-ìwé mi"—My school), group paragraphs logically by buildings, teachers, uniforms, and sports.',
          'In Àròkọ Aláríyànjiyàn (e.g., "Ìgbéyàwó ìbílẹ̀ sàn ju ti òyìnbó lọ"), greet judges respectfully if written as a debate speech ("Alága, àwọn adájọ́..."), declare your side immediately in Paragraph 1, rebut one weak point of opponents politely, and summarize firmly.',
        ],
      },
      {
        heading: 'Adding Style: Proverbs, Accurate Grammar, and Clean Punctuation',
        paragraphs: [
          'Sprinkle ONE or TWO fitting Yoruba proverbs naturally inside body paragraphs—never dump five unrelated proverbs in Paragraph 1! Keep spelling consistent (remember "n kò" not "mi ò", "pẹ̀lú" not "pelu") and check sub-dots on every ẹ, ọ, and ṣ.',
          'Sample Paragraph Starter (Expository — Importance of Farming): "Lákọ̀ọ́kọ́, iṣẹ́ àgbẹ̀ ni òpó ẹ̀mí ní gbogbo àgbáyé. Àwọn àgbà bọ̀ wọ́n ní ‘Èbi kì í wọlé kí ọ̀rọ̀ míì wọ̀ ọ́’. Láìsí oúnjẹ tí àgbẹ̀ ń gbìn, kò sí akẹ́kọ̀ọ́ tàbí dókítà tí yóò lè ṣiṣẹ́ dáadáa..."',
        ],
      },
    ],
    typesList: [
      { name: 'Oníròyìn (Narrative)', description: 'Recounts personal adventures, trips, or moral stories.', example: 'Àjò mi sí ìlú Èkó.' },
      { name: 'Àpèjúwe (Descriptive)', description: 'Describes places, events, or cherished people vividly.', example: 'Ọjà ìlú mi / Olùkọ́ tí mo fẹ́ràn jù.' },
      { name: 'Aláríyànjiyàn (Argumentative)', description: 'Debates pros/cons firmly with evidence and rebuttals.', example: 'Iṣẹ́ àgbẹ̀ sàn ju iṣẹ́ ọ́fíìsì lọ.' },
    ],
    characteristics: [
      'Centered title ("Àkọlé") written in clear capital or underlined Yoruba.',
      'One distinct central idea developed thoroughly inside each body paragraph.',
      'Smooth cohesive markers ("Lákọ̀ọ́kọ́", "Yàtọ̀ sí èyí", "Ní àṣekágbá").',
      'Zero mixing of English loanwords when clean Yoruba vocabulary exists.',
    ],
    advantages: [
      'Develops structured critical thinking and persuasive Yoruba fluency.',
      'Equips students to write speeches, news articles, and competition essays.',
      'Earns top marks when ideas, proverbs, and spelling reinforce each other.',
    ],
    disadvantages: [
      'Jumping straight in without an outline leads to wandering repetition.',
      'Mixing "Àkàrà-òyìnbó" English words carelessly drops mechanical accuracy marks.',
      'Over-relying on memorized essays that miss the actual prompt costs heavy marks.',
    ],
    table: {
      title: 'Àròkọ Types & Recommended Connectors',
      headers: ['Àròkọ Type', 'Focus', 'Best Yoruba Opening / Linkers'],
      rows: [
        ['Oníròyìn (Narrative)', 'Past event or story', 'Ní ọjọ́ kan... / Lẹ́yìn èyí... / Ní ìparí...'],
        ['Àpèjúwe (Descriptive)', 'Sensory portrait', 'Tí a bá wo... / Lápákan... / Ó kún fún...'],
        ['Aláríyànjiyàn (Debate)', 'Persuasive defence', 'Alága, àwọn adájọ́... / Kò sí àní-àní pé...'],
        ['Ìṣàlàyé (Expository)', 'Cause, effect, facts', 'Lákọ̀ọ́kọ́... / Láfikún... / Ní ìkádìí...'],
      ],
    },
    diagram: {
      title: '5-Paragraph Yoruba Essay Ladder',
      ascii:
        '  [ Àkọlé (Title) ]\n' +
        '    ├── P1: Ìfáárà (Hook + Thesis / Debate Stance)\n' +
        '    ├── P2: Kókó 1 ("Lákọ̀ọ́kọ́..." + Example)\n' +
        '    ├── P3: Kókó 2 ("Láfikún..." + Proverb)\n' +
        '    ├── P4: Kókó 3 ("Síwájú sí i..." / Rebuttal)\n' +
        '    └── P5: Ìparí  ("Ní àṣekágbá..." Summary)',
      description: 'Balanced essay architecture preventing off-topic rambling.',
    },
    workedExamples: [
      {
        problem: 'Create a quick 4-point Yoruba outline for an expository essay on "Àǹfààní Kíkàwé" (Benefits of Reading).',
        steps: [
          '1. Ìfáárà: Meaning of reading ("ìmọ̀ ni agbára") and why students need books.',
          '2. Kókó 1: Improves vocabulary, grammar, and exam results.',
          '3. Kókó 2: Broadens wisdom about history, health, and global opportunities.',
          '4. Ìparí: Encourages limiting distracting screen time and reading daily.',
        ],
        answer: 'Ìfáárà (definition/value) → Exam/vocabulary gains → Life wisdom → Closing call to read daily.',
      },
      {
        problem: 'Translate these essay linkers into English: "Lákọ̀ọ́kọ́", "Láfikún", "Ní ìkádìí".',
        steps: [
          'Lákọ̀ọ́kọ́ = Firstly / First of all.',
          'Láfikún = In addition / Furthermore.',
          'Ní ìkádìí = Finally / In conclusion.',
        ],
        answer: 'Firstly, In addition/Furthermore, In conclusion.',
      },
    ],
    keyPoints: [
      'Four major Àròkọ forms: Narrative (Oníròyìn), Descriptive (Àpèjúwe), Argumentative (Aláríyànjiyàn), Expository (Ìṣàlàyé).',
      'Always plan an outline ("Ìlà Àròkọ") before drafting.',
      'Use clean Yoruba connectors like "Lákọ̀ọ́kọ́", "Láfikún", and "Ní àṣekágbá".',
      'Include 1–2 relevant proverbs naturally, never forced.',
      'Proofread final drafts specifically for sub-dots (ẹ, ọ, ṣ) and tones.',
    ],
    topicSummary:
      'Yoruba composition (Àròkọ) transforms outlined ideas into clear, persuasive paragraphs using authentic vocabulary, proverbs, and cohesive linkers.',
    practiceQuestions: [
      { question: 'Which Àròkọ type defends one clear side of a motion?', options: ['Àròkọ Oníròyìn', 'Àròkọ Àpèjúwe', 'Àròkọ Aláríyànjiyàn', 'Lẹ́tà'], answer: 'Àròkọ Aláríyànjiyàn', explanation: 'Aláríyànjiyàn literally refers to debate/argumentation.' },
      { question: 'What does "Ìfáárà" mean in essay structure?', options: ['Conclusion', 'Introduction', 'Bibliography', 'Signature'], answer: 'Introduction', explanation: 'Ìfáárà introduces the topic cleanly in Paragraph 1.' },
      { question: 'Which linker translates to "In conclusion"?', options: ['Lákọ̀ọ́kọ́', 'Nígbà míì', 'Ní àṣekágbá / Ní ìkádìí', 'Lẹ́ẹ̀kan'], answer: 'Ní àṣekágbá / Ní ìkádìí', explanation: 'Both phrases introduce the concluding paragraph neatly.' },
      { question: 'How many main ideas should fill ONE body paragraph?', options: ['Five unrelated topics', 'One clear, well-developed main idea', 'Zero ideas', 'Only dialogue'], answer: 'One clear, well-developed main idea', explanation: 'Unity of paragraph makes arguments easy to follow.' },
      { question: 'Which essay type suits describing "Ìlú Ìbàdàn"?', options: ['Aláríyànjiyàn', 'Àpèjúwe (Descriptive)', 'Lẹ́tà Àṣẹ', 'Òwe'], answer: 'Àpèjúwe (Descriptive)', explanation: 'Describing places uses Àròkọ Àpèjúwe.' },
      { question: 'Why should students avoid dropping English words randomly inside Yoruba essays?', options: ['English lacks vowels', 'Standard Yoruba exams penalize unnecessary code-mixing', 'Proverbs forbid paper', 'Teachers read only English'], answer: 'Standard Yoruba exams penalize unnecessary code-mixing', explanation: 'Authentic standard Yoruba expressions score highest.' },
    ],
  },
  {
    id: 'ng-yor-t3-s7',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'Third Term',
    order: 23,
    title: 'Imototo (Hygiene & Community Care)',
    summary:
      'Yoruba civic ethics of cleanliness ("Ìmọ́tótó borí àrùn")—personal hygiene, clean home & water care, community sanitation ("ọ̀wẹ̀ / àṣekágbá àyíká"), waste disposal, and disease prevention.',
    readMinutes: 16,
    notes: [],
    introduction:
      '"Ìmọ́tótó ló lè ṣẹ́gun àrùn gbogbo!" ("Cleanliness alone defeats every disease!"). Long before modern germ theory reached schools, Yoruba songs, proverbs, and compound morning sweeping routines ("gbígbálẹ̀ òwúrọ̀") trained every child to guard personal and environmental health passionately.',
    definitions: [
      { term: 'Ìmọ́tótó (Cleanliness & Hygiene)', meaning: 'Habitual care keeping the body, clothing, food, water, home, and public streets spotless and germ-free.' },
      { term: 'Ìmọ́tótó Ara (Personal Hygiene)', meaning: 'Daily bathing ("ìwẹ̀"), brushing teeth ("pákọ́ / fífọ eyín"), cutting fingernails ("èékánná"), washing hands, and wearing clean clothes.' },
      { term: 'Ìmọ́tótó Àyíká (Environmental Sanitation)', meaning: 'Keeping compounds, classrooms, gutters ("ọ̀fọ̀ omi"), toilets, and markets clear of stagnant water and litter.' },
      { term: 'Àrùn Ìdọ̀tí (Filth-Borne Diseases)', meaning: 'Avoidable illnesses—malaria ("ibà"), cholera ("onígbáméjì"), typhoid, and skin infections—spread by dirty water and flies.' },
      { term: 'Àṣà Ọ̀wẹ̀ / Ìtọ́jú Àjùmọ̀ṣe', meaning: 'Traditional community teamwork clearing town paths, market grounds, and springs collectively.' },
    ],
    formulas: [
      { label: 'Classic Yoruba Health Rhyme', expression: 'Ìmọ́tótó ló lè ṣẹ́gun àrùn gbogbo!  |  Ìmọ́tótó ilé, ìmọ́tótó ara, ìmọ́tótó oúnjẹ, ìmọ́tótó àyíká.', notes: 'Every clean child learns this famous 4-part rhyme early in Nigerian classrooms!' },
      { label: 'Malaria & Cholera Prevention Equation', expression: 'Clear Blocked Gutters + Cover Stored Food + Boil/Filter Drinking Water  =  Zero Breeding Mosquitoes & Flies!', notes: 'Prevention costs far less money and pain than hospital treatment!' },
    ],
    sections: [
      {
        heading: 'Personal Habits and Home Food Safety in Yoruba Culture',
        paragraphs: [
          'Every traditional Yoruba morning begins early with "ìgbálẹ̀" (sweeping inside and outside rooms with a palm-frond broom "ọwọ̀"), washing the face and teeth with chewing stick ("pákọ́") or toothbrush, and airing sleeping mats.',
          'Before eating ("oúnjẹ jíjẹ") and after using the toilet ("ilé ìyàgbẹ́"), thorough handwashing with soap ("ọṣẹ") stops cholera and typhoid bacteria. Covering cooked stews, soups, and drinking water pots ("àmù") keeps disease-carrying flies ("eṣinṣin") completely out.',
        ],
      },
      {
        heading: 'Community Sanitation and Environmental Protection',
        paragraphs: [
          'Yoruba civic ethics warn: "Ilé tí a kò bá tọ́jú ni èkúté ti ń jọba" (Neglected homes let pests reign). Dumping refuse into street drains during rain traps stagnant water where Anopheles mosquitoes breed—bringing malaria right back to everyone’s doorstep!',
          'Joining monthly sanitation mornings, planting shade trees, sorting recyclables safely, and protecting town streams keep neighbourhoods healthy, cool, and welcoming.',
        ],
      },
    ],
    typesList: [
      { name: 'Ìmọ́tótó Ara (Body Care)', description: 'Bathing, clean nails, oral hygiene, clean uniforms.', example: 'Pákọ́ (chewing stick) / toothbrush twice daily.' },
      { name: 'Ìmọ́tótó Oúnjẹ (Food Hygiene)', description: 'Washing fruits, boiling suspect water, covering dishes.', example: 'Keeping eṣinṣin (houseflies) off food.' },
      { name: 'Ìmọ́tótó Àyíká (Public Environment)', description: 'Clear gutters, dustbins ("abọ́ ìdọ̀tí"), cut bush around houses.', example: 'Monthly community sanitation day.' },
    ],
    characteristics: [
      'Early morning sweeping ("ìgbálẹ̀") ingrained as daily discipline.',
      'Use of traditional effective hygiene aids like "pákọ́" (bitter chewing sticks) and "ọṣẹ dúdú" (African black soap).',
      'Shared civic responsibility—nobody waits solely for government cleaners.',
      'Direct preventive link between cleanliness and long active life.',
    ],
    advantages: [
      'Drastically slashes hospital bills from malaria, diarrhoea, and skin rashes.',
      'Makes classrooms, homes, and public markets pleasant and odour-free.',
      'Prevents costly neighbourhood flooding caused by litter-choked drains.',
    ],
    disadvantages: [
      'Careless plastic dumping blocks modern city drainage even when houses are swept.',
      'Lack of clean pipe-borne water in some rural spots complicates daily washing.',
      'Open burning of plastic trash creates harmful toxic smoke.',
    ],
    table: {
      title: 'Hygiene Habits & Diseases Prevented',
      headers: ['Yoruba Practice', 'English Meaning', 'Prevents Which Illness?'],
      rows: [
        ['Fífọ ọwọ́ pẹ̀lú ọṣẹ', 'Washing hands with soap', 'Cholera (onígbáméjì) & typhoid'],
        ['Gbígba ọ̀fọ̀ omi mọ́', 'Clearing blocked gutters', 'Malaria (ibà) & neighbourhood floods'],
        ['Bíbo oúnjẹ mọ́', 'Covering cooked food cleanly', 'Diarrhoea spread by flies'],
        ['Wíwẹ̀ & fífọ aṣọ', 'Bathing & washing clothes', 'Ringworm & body odour'],
      ],
    },
    diagram: {
      title: 'Four Shields of Ìmọ́tótó',
      ascii:
        '               [ HEALTHY CITIZEN ]\n' +
        '      /          |            |          \\\n' +
        '  [Ara: Body] [Ilé: Home] [Oúnjẹ: Food] [Àyíká: Streets]',
      description: 'All four shields must work together to block preventable illnesses.',
    },
    workedExamples: [
      {
        problem: 'Give two traditional Yoruba hygiene tools and explain what modern items serve similar purposes.',
        steps: [
          '1. Pákọ́ (chewing stick—e.g. orín) cleans teeth naturally like a modern toothbrush + paste.',
          '2. Ọṣẹ dúdú (African black soap made from plantain ash and palm-kernel oil) cleanses skin like antiseptic bath soap.',
        ],
        answer: 'Pákọ́ (like toothbrush/toothpaste) and Ọṣẹ dúdú (like bath/antiseptic soap).',
      },
      {
        problem: 'Explain in Yoruba/English why dumping sachet-water bags into street gutters harms the whole compound.',
        steps: [
          'Plastic bags block rainwater flow during Ìgbà Òjò.',
          'Stagnant gutter water becomes an ideal breeding ground for mosquitoes ("ẹ̀fọn"), raising malaria cases.',
        ],
        answer: 'Blocked gutters trap stagnant water that triggers neighbourhood floods and breeds malaria-carrying mosquitoes ("ẹ̀fọn").',
      },
    ],
    keyPoints: [
      '"Ìmọ́tótó borí àrùn" means Cleanliness conquers disease.',
      'Four pillars: Personal (Ara), Home (Ilé), Food (Oúnjẹ), Environment (Àyíká).',
      'Always wash hands with soap after toilet visits and before meals.',
      'Clear gutters stop mosquitoes ("ẹ̀fọn") and prevent floods.',
      'Ọṣẹ dúdú, pákọ́, and ọwọ̀ (broom) reflect enduring indigenous hygiene.',
    ],
    topicSummary:
      'Yoruba hygiene principles unite daily personal care, food protection, and community sanitation to prevent malaria, cholera, and environmental flooding.',
    practiceQuestions: [
      { question: 'Complete the famous rhyme: "Ìmọ́tótó ló lè ṣẹ́gun ______."', options: ['owó', 'àrùn gbogbo', 'òjò', 'ìlù'], answer: 'àrùn gbogbo', explanation: 'Cleanliness conquers all diseases.' },
      { question: 'What is the Yoruba name for the mosquito that spreads malaria?', options: ['Eṣinṣin', 'Ẹ̀fọn', 'Èkúté', 'Aláǹtakùn'], answer: 'Ẹ̀fọn', explanation: 'Ẹ̀fọn = mosquito; Eṣinṣin = housefly.' },
      { question: 'Which traditional Yoruba soap comes from roasted cocoa-pod/plantain ash and kernel oil?', options: ['Ọṣẹ dúdú', 'Pákọ́', 'Àmù', 'Irú'], answer: 'Ọṣẹ dúdú', explanation: 'Ọṣẹ dúdú is indigenous African black soap.' },
      { question: 'Which illness is directly linked to contaminated water and uncovered food?', options: ['Short-sightedness', 'Cholera (Onígbáméjì)', 'Bone fracture', 'Sunburn'], answer: 'Cholera (Onígbáméjì)', explanation: 'Flies and polluted water transmit cholera and typhoid.' },
      { question: 'What is "pákọ́" traditionally used for?', options: ['Sweeping compounds', 'Brushing teeth cleanly', 'Drawing water', 'Frying àkàrà'], answer: 'Brushing teeth cleanly', explanation: 'Pákọ́ (natural chewing stick) cleans teeth and gums.' },
      { question: 'Why should plastic bottles go into bins ("abọ́ ìdọ̀tí") instead of drains?', options: ['Drains lose paint', 'Blocked drains cause floods and breed mosquitoes', 'Bins pay interest', 'Plastic floats forever'], answer: 'Blocked drains cause floods and breed mosquitoes', explanation: 'Clean open drains carry storm water safely away.' },
    ],
  },
  {
    id: 'ng-yor-t3-s8',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'Third Term',
    order: 24,
    title: 'Third Term Yoruba Exam Revision',
    summary:
      'Complete annual Yoruba consolidation across Terms 1–3: 25-letter Alifabeti & sub-dots, Do-Re-Mi tones, grammar (Orúkọ, Ọ̀rọ̀-ìṣe, Àpèjúwe), calendar & numbers, proverbs & Àlọ́, letter/essay formats, and WAEC/BECE exam drills.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Congratulations on mastering a full three-term journey through Standard Yoruba! From the 25 dotted letters and musical Do-Re-Mi tones to market haggling, classic proverbs, formal letters, and Ọmọlúàbí ethics, this final revision chapter locks everything cleanly together so you walk into BECE, WAEC, or terminal exams calm and unbeatable.',
    definitions: [
      { term: 'Àtúnyẹ̀wò Àkọ̀tọ́ (Orthography Check)', meaning: 'Final check verifying all sub-dots (ẹ, ọ, ṣ), nasal vowels (an, ẹn, in, ọn, un), and absent letters (C, Q, V, X, Z).' },
      { term: 'Ìdánwò Àkàyé (Comprehension Drill)', meaning: 'Answering main-idea, vocabulary-in-context, and proverb inference questions directly from a Yoruba passage.' },
      { term: 'Òye Gírámà (Grammar Integration)', meaning: 'Applying nouns, pronouns ("Ẹ" vs "O"), verbs, adjectives (after nouns!), and tense markers ("ń", "ti", "yóò") accurately.' },
      { term: 'Àṣà & Lítíréṣọ̀ (Culture & Literature)', meaning: 'Integrating knowledge of food, dress, crafts, festivals, Ọmọlúàbí, Àlọ́, and proverbs seamlessly.' },
      { term: 'Ìṣàkóso Àkókò (Exam Time Strategy)', meaning: 'Dividing exam time smartly: 5 minutes outlining essays/letters, clean careful drafting, and 5 full minutes re-reading specifically for sub-dots and tone marks!' },
    ],
    formulas: [
      { label: 'Three-Term Mastery Formula', expression: 'Term 1 (Letters, Tones, Greetings, Grammar) + Term 2 (Calendar, Food, Dress, Proverbs, Letters) + Term 3 (Market, Festivals, Crafts, Translation, Essays)  =  A1 Fluency!', notes: 'Wait: Always save 5 minutes at the end of EVERY Yoruba paper purely to check missing dots on ẹ, ọ, ṣ!' },
      { label: 'Vigesimal Number & Verb-Tense Check', expression: '20 = Ogún  |  100 = Ọgọ́rùn-ún  |  200 = Igba   ||   Present: "ń"  |  Past Perf: "ti"  |  Future: "yóò"', notes: 'Double-check "kì í" (never/habitual negative) and "kò" (did not / does not)!' },
    ],
    sections: [
      {
        heading: 'High-Yield Error Checklist Before Submitting Any Exam Script',
        paragraphs: [
          '1. Sub-Dots & Nasal Vowels: Scan verbs like "ṣe" (do), "kọ" (write), "fẹ́" (want), and nasals "ọ̀nà", "ìtàn", "ẹ̀bùn". Remember "en" and "on" NEVER exist as standard Yoruba nasal vowels—write "ẹn" and "ọn"!',
          '2. Format Accuracy: Check Informal Letter (1 address, NO Àkọlé, first name only) vs Formal Letter (2 addresses, underlined Àkọlé, signature + surname). Check Essay paragraphs (5-part plan with 1–2 appropriate proverbs).',
        ],
      },
      {
        heading: 'Integrated Passage & Grammar Drill Walkthrough',
        paragraphs: [
          'Sample Passage: "Ní ọjọ́ Àbámẹ́ta, Kúnlé àti àbúrò rẹ̀ lọ sí ọjà láti ra àmàlà láfun àti ewédú. Olùtà náà kí wọn tọ̀yàyà, ó sì dín owó náà kù fún wọn. Nítorí ìwà ọmọlúàbí tí Kúnlé hù, ìyá ọlọ́jà fi ìṣù méjì ṣe ẹ̀bùn fún un."',
          'Notice how EVERY topic connects in five clean lines: Saturday (Àbámẹ́ta), market (ọjà), food (àmàlà, ewédú), haggling (dín owó kù), Ọmọlúàbí character, and accurate tone marks!',
        ],
      },
    ],
    typesList: [
      { name: 'Paper 1: Language & Grammar', description: 'Alifabeti, tones, parts of speech, comprehension, translation.', example: 'Distinguishing igba (200) vs igbá (calabash).' },
      { name: 'Paper 2: Essay & Letter Writing', description: 'Lẹ́tà Ẹlẹ́gbẹ́/Àṣẹ plus Àròkọ (Narrative, Descriptive, Debate, Expository).', example: 'Formal application with two addresses.' },
      { name: 'Paper 3: Culture & Oral Literature', description: 'Proverbs, Àlọ́, festivals, food, attire, crafts, Ọmọlúàbí.', example: 'Aṣọ Òkè types, talking drum tones, market greetings.' },
    ],
    characteristics: [
      'Balanced review uniting phonology, syntax, composition, and cultural ethics.',
      'Emphasis on real contextual reading rather than isolated rote definitions.',
      'Consistent application of honorific "Ẹ" and tone marking.',
      'Clear distinction between native Yoruba idioms and literal English errors.',
    ],
    advantages: [
      'Eliminates surprise gaps across First, Second, and Third Term syllabi.',
      'Instils calm proofreading habits that rescue easy orthographic marks.',
      'Builds genuine bilingual pride usable long after school exams end.',
    ],
    disadvantages: [
      'Cramming everything the night before fails without steady tone reading practice.',
      'Neglecting letter layout rules costs guaranteed baseline marks.',
      'Overconfidence causes students to miss tiny sub-dots under pressure.',
    ],
    table: {
      title: 'Grand 3-Term Yoruba Revision Summary Matrix',
      headers: ['Term', 'Core Language Focus', 'Core Culture & Writing Focus'],
      rows: [
        ['First Term', '25 letters, 7 oral/5 nasal vowels, Do-Re-Mi tones, nouns, pronouns, verbs', 'Greetings (morning/work/festivals) & family kinship titles'],
        ['Second Term', 'Days, 12 months, tonal minimal pairs (igba/oko)', 'Foods, Aṣọ Òkè/Àdìrẹ, proverbs, Àlọ́, Ọmọlúàbí, Letters'],
        ['Third Term', 'Bilingual translation, loanwords, tense/word-order checks', 'Market bargaining, festivals, crafts, weather, Àròkọ, hygiene'],
      ],
    },
    diagram: {
      title: 'Final 5-Minute Proofreading Routine',
      ascii:
        '  [ Finished Script ]\n' +
        '     ├─▶ Pass 1: Check Format (1 vs 2 Addresses? Àkọlé? Signature?)\n' +
        '     ├─▶ Pass 2: Hunt Missing Sub-Dots (ẹ, ọ, ṣ)\n' +
        '     └─▶ Pass 3: Verify Tones on Minimal Pairs & "Ẹ" vs "O" Respect',
      description: 'Three rapid proofreading passes before handing in your exam script.',
    },
    workedExamples: [
      {
        problem: 'Spot and fix THREE standard Yoruba errors in this draft line: "Ni ojo Mọ́ńdè, mo fẹ́ ra eni kan ati igba funfun."',
        steps: [
          '1. Replace English loanword "Mọ́ńdè" with proper Yoruba day name: "Ọjọ́ Ajé".',
          '2. Fix dots/nasals on "Ni ojo", "fẹ́ ra eni", "ati": "Ní ọjọ́ Ajé", "ẹni" → wait if "person" or "mat (ẹní)": "ẹní kan àti igbá funfun" (calabash needs ´ on igbá, since nobody buys a white "200"!).',
          'Rewrite cleanly: "Ní ọjọ́ Ajé, mo fẹ́ ra ẹní kan àti igbá funfun."',
        ],
        answer: 'Ní ọjọ́ Ajé, mo fẹ́ ra ẹní kan àti igbá funfun.',
      },
      {
        problem: 'Combine three syllabus skills: Write a 1-line proverb supporting hard work, state its lesson, and name the festival celebrating Ife creation.',
        steps: [
          'Proverb: "Iṣẹ́ lòògùn ìṣẹ́."',
          'Lesson: Diligent work defeats poverty and builds independence.',
          'Ife festival: Ọdún Ọlọ́jọ́.',
        ],
        answer: 'Proverb: "Iṣẹ́ lòògùn ìṣẹ́" (Hard work cures poverty)  |  Festival: Ọdún Ọlọ́jọ́ (Ilé-Ifẹ̀).',
      },
    ],
    keyPoints: [
      '25 letters (no C, Q, V, X, Z), 7 oral vowels, 5 nasal vowels (an, ẹn, in, ọn, un), 3 tones.',
      'Adjectives, numbers, and possessives follow nouns in Yoruba syntax.',
      'Use "Ẹ / yín" with elders and parents; "O / rẹ" with equal peers.',
      'Formal letters require 2 addresses + Àkọlé + signature/full name; Informal letters require 1 address + first name only.',
      'Proofread sub-dots (ẹ, ọ, ṣ) and tones before submitting any paper.',
    ],
    topicSummary:
      'Complete Third Term revision unifies Yoruba orthography, grammar, translation, essays, letters, and cultural heritage for confident mastery.',
    practiceQuestions: [
      { question: 'Which five English alphabet letters do NOT exist in standard Yoruba?', options: ['A, E, I, O, U', 'C, Q, V, X, Z', 'B, D, G, K, P', 'F, H, J, L, M'], answer: 'C, Q, V, X, Z', explanation: 'Standard Yoruba uses 25 letters excluding C, Q, V, X, Z.' },
      { question: 'Which nasal vowel is INVALID in standard Yoruba spelling?', options: ['an', 'ẹn', 'en', 'un'], answer: 'en', explanation: 'Standard Yoruba uses "ẹn" and "ọn", never "en" or "on".' },
      { question: 'Identify the correct translation of "Three black goats".', options: ['mẹ́ta dúdú ewúrẹ́', 'ewúrẹ́ dúdú mẹ́ta', 'dúdú mẹ́ta ewúrẹ́', 'ewúrẹ́ mẹ́ta’s dúdú'], answer: 'ewúrẹ́ dúdú mẹ́ta', explanation: 'Noun comes first, followed by adjective and number.' },
      { question: 'Which festival showcases the Oọ̀ni wearing the sacred Arẹ̀ crown?', options: ['Èyọ̀', 'Ojúde Ọba', 'Ọlọ́jọ́', 'New Yam'], answer: 'Ọlọ́jọ́', explanation: 'Ọdún Ọlọ́jọ́ takes place in Ilé-Ifẹ̀.' },
      { question: 'What does "Kò tọ́pẹ́" mean in polite conversation?', options: ['You are late', 'No thanks needed / You are welcome', 'How much is it?', 'Goodbye forever'], answer: 'No thanks needed / You are welcome', explanation: 'It is the standard courteous reply to "O ṣé / Ẹ ṣé".' },
      { question: 'What should you ALWAYS verify during your final 5 exam minutes?', options: ['Colour of desk', 'Missing sub-dots (ẹ, ọ, ṣ), tone marks, and letter format', 'Other students’ names', 'Removing headings'], answer: 'Missing sub-dots (ẹ, ọ, ṣ), tone marks, and letter format', explanation: 'Careful proofreading saves easy orthographic and layout marks.' },
    ],
  },
];
