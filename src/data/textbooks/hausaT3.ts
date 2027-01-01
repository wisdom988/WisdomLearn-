import type { ExtraSubjectTopic } from '../../types';

export const HAUSA_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-hau-3',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'Third Term',
    order: 17,
    title: 'Lokaci da Yanayi (Time, Weather & Seasons)',
    summary:
      'Telling clock time in Hausa ("Ƙarfe nawa ne?", "rabi", "minti"), four cultural Hausa sub-seasons (Damina, Kaka, Hunturu, Bazara), weather words (ruwan sama, rana, iska, tsawa, walƙiya), and climate care.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Notice how Northern Nigerian weather divides the year into FOUR vivid sub-seasons rather than just two: lush rainy planting "Damina", golden harvest "Kaka", crisp dusty Harmattan "Hunturu", and scorching pre-rain heat "Bazara"! Pair those with clean clock-time telling ("Ƙarfe takwas da rabi" = 8:30) and you command everyday Hausa time and sky talk effortlessly!',
    definitions: [
      { term: 'Lokaci / Agogo (Clock Time)', meaning: 'Telling hours with "Ƙarfe" (metal/bell Strike!) + number: "Ƙarfe bakwai" (7 o’clock), "da rabi" (half past), "da minti goma" (10 past).' },
      { term: 'Damina (Rainy Season)', meaning: 'Wet lush months (June–September) marked by steady "ruwan sama" (rain), lightning ("walƙiya"), thunder ("tsawa"), and millet/sorghum planting.' },
      { term: 'Kaka (Harvest / Cool Post-Rain)', meaning: 'Pleasant transitional harvest season (October–November) when crops mature and granaries ("rumbu") fill cleanly.' },
      { term: 'Hunturu (Harmattan Cool Season)', meaning: 'Crisp, dusty, cold north-east wind season (December–February) requiring warm blankets, Vaseline/shea butter ("man kaɗanya"), and dust care.' },
      { term: 'Bazara / Rani (Hot Dry Season)', meaning: 'Warm dry sunny season—specifically fiery "Bazara" (March–May) right before the first cooling rains return!' },
    ],
    formulas: [
      { label: 'Clock-Time Telling Formula', expression: 'Exact Hour: Ƙarfe + [Number]   |   Half Past: Ƙarfe [N] da rabi   |   Quarter To: Ƙarfe [Next] saura kwata (minti 15)!', notes: 'Wait: Literally "Ƙarfe" means iron bell strike ("The iron struck eight")! Add "na safe" (AM) or "na yamma/dare" (PM)!' },
      { label: 'Four-Season Hausa Annual Cycle', expression: 'Damina (Wet: Jun–Sep) → Kaka (Harvest: Oct–Nov) → Hunturu (Cold Harmattan: Dec–Feb) → Bazara (Hot Dry: Mar–May)', notes: 'Broader two-part division also contrasts Damina (Wet) vs Rani (Dry)!' },
    ],
    sections: [
      {
        heading: 'How to Tell Time Cleanly on Any Clock ("Agogo")',
        paragraphs: [
          'Ask politely: "Ƙarfe nawa ne yanzu?" (What time is it right now?). For exact hours, reply: "Ƙarfe shida ne na safe" (6:00 AM) or "Ƙarfe biyu ne na rana" (2:00 PM).',
          'For minutes past the hour, attach "da minti..." ("Ƙarfe tara da minti ashirin" = 9:20) or "da rabi" (half past = :30). For minutes BEFORE the next hour ("to"), use "saura" (remaining!): "Ƙarfe goma saura minti goma" = 9:50 (10 to 10!).',
        ],
      },
      {
        heading: 'Four Hausa Seasons and Seasonal Safety Habits',
        paragraphs: [
          'During Damina, black thunderclouds ("gajimare") roll in with bright "walƙiya" (lightning) and booming "tsawa" (thunder) nourishing farmers’ fields ("gona"). Clear gutters prevent urban flooding. During Kaka, farmers thresh grains cleanly and celebrate bountiful harvests.',
          'When Hunturu brings freezing dawn haze ("sanyi da ƙura"), families wear sweaters, moisturize skin with shea butter ("man kaɗanya"), and drive carefully in foggy dust. Then fierce Bazara heat demands drinking plenty of clean water and guarding against dry grass fires before clouds burst back into Damina!',
        ],
      },
    ],
    typesList: [
      { name: 'Lokacin Agogo (Clock)', description: 'Ƙarfe + hour + da minti / da rabi / saura.', example: 'Ƙarfe bakwai da rabi na safe (7:30 AM).' },
      { name: 'Damina & Kaka (Rain & Harvest)', description: 'Planting rains (Jun–Sep) and bountiful grain harvest (Oct–Nov).', example: 'Ruwan sama yana zuba a damina.' },
      { name: 'Hunturu & Bazara (Cold & Heat)', description: 'Dusty cold Harmattan (Dec–Feb) and intense pre-rain heat (Mar–May).', example: 'Sanyin hunturu da zafin bazara.' },
    ],
    characteristics: [
      'Uses vivid 4-season savannah cycle (Damina, Kaka, Hunturu, Bazara) inside the wider Wet/Dry year.',
      'Clock hours always take "Ƙarfe" (with hooked ƙ!).',
      'Minutes past take "da", while minutes to the next hour take "saura".',
      'Distinct natural expressions for thunder ("tsawa"), lightning ("walƙiya"), wind ("iska"), and dust ("ƙura").',
    ],
    advantages: [
      'Precise seasonal vocabulary matches Northern savannah farm schedules cleanly.',
      'Simple "da" (past) vs "saura" (remaining/to) logic handles any clock reading.',
      'Promotes proactive health prep (hydration in Bazara, warmth in Hunturu, drain clearing in Damina).',
    ],
    disadvantages: [
      'Forgetting hooked "ƙ" on "ƙarfe", "ƙura", or "walƙiya" alters spelling accuracy.',
      'Students often confuse "Kaka" (harvest season, Oct–Nov) with "Kaka" (grandparent) outside context!',
      'Using "da" instead of "saura" reverses 9:50 into 10:10.',
    ],
    table: {
      title: 'Hausa Clock Phrases & Four Seasons Guide',
      headers: ['Topic', 'Hausa Term / Phrase', 'English Meaning'],
      rows: [
        ['Exact Time', 'Ƙarfe takwas daidai na safe', '8:00 AM sharp'],
        ['Half / Quarter To', 'Ƙarfe huɗu da rabi / biyar saura kwata', '4:30 / 4:45 (quarter to 5)'],
        ['Wet Season', 'Damina (ruwan sama, walƙiya, tsawa)', 'Rainy planting season (Jun–Sep)'],
        ['Harvest Season', 'Kaka (girbi)', 'Post-rain harvest transition (Oct–Nov)'],
        ['Harmattan / Hot Dry', 'Hunturu (sanyi/ƙura) / Bazara (zafi)', 'Cold dusty winter / fiery pre-rain summer'],
      ],
    },
    diagram: {
      title: 'The Four-Season Hausa Savannah Wheel',
      ascii:
        '            [ DAMINA (Jun–Sep: Rain & Planting) ]\n' +
        '            ↗                                   ↘\n' +
        '  [ BAZARA (Mar–May: Heat) ]           [ KAKA (Oct–Nov: Harvest) ]\n' +
        '            ↖                                   ↙\n' +
        '            [ HUNTURU (Dec–Feb: Cold Harmattan) ]',
      description: 'Clockwise progression of Nigeria’s savannah climate across the calendar year.',
    },
    workedExamples: [
      {
        problem: 'Read these two times into crisp Hausa: (a) 7:30 AM, (b) 11:50 AM (10 minutes to 12).',
        steps: [
          '(a) 7:30 AM = Ƙarfe bakwai + da rabi + na safe → "Ƙarfe bakwai da rabi na safe."',
          '(b) 11:50 AM = 12 minus 10 mins → "Ƙarfe goma sha biyu saura minti goma na rana/safe."',
        ],
        answer: '(a) Ƙarfe bakwai da rabi na safe; (b) Ƙarfe goma sha biyu saura minti goma.',
      },
      {
        problem: 'Name the two seasons when: (1) farmers plant millet during heavy rains, (2) chilly dusty mornings require sweaters.',
        steps: [
          '1. Rainy planting season = Damina.',
          '2. Chilly dusty Harmattan season = Hunturu.',
        ],
        answer: '(1) Damina; (2) Hunturu.',
      },
    ],
    keyPoints: [
      'Tell time using "Ƙarfe" + hour, "da rabi" (:30), "da minti..." (past), and "saura..." (to).',
      'Four Hausa sub-seasons: Damina (wet), Kaka (harvest), Hunturu (cold Harmattan), Bazara (hot dry).',
      'Ruwan sama = rain, Rana = sun, Iska = wind, Walƙiya = lightning, Tsawa = thunder.',
      'Man kaɗanya (shea butter) protects skin during cold dusty Hunturu.',
      'Always keep hooked "ƙ" on ƙarfe, ƙura, and walƙiya.',
    ],
    topicSummary:
      'Hausa time and weather expressions pair clock precision ("Ƙarfe... da/saura...") with the savannah’s vivid four-season cycle (Damina, Kaka, Hunturu, Bazara).',
    practiceQuestions: [
      { question: 'How do you ask "What time is it?" in Hausa?', options: ['Nawa ne?', 'Ƙarfe nawa ne?', 'Ina kwana?', 'Me kake ci?'], answer: 'Ƙarfe nawa ne?', explanation: 'Ƙarfe asks the strike/hour on the clock.' },
      { question: 'Translate "Ƙarfe uku da rabi."', options: ['3:15', '3:30', '2:30', '3:45'], answer: '3:30', explanation: '"da rabi" means half past (30 minutes past).' },
      { question: 'Which Hausa season brings cool, dry, dusty Harmattan winds in Dec–Jan?', options: ['Damina', 'Kaka', 'Hunturu', 'Bazara'], answer: 'Hunturu', explanation: 'Hunturu is the cool dusty Harmattan season.' },
      { question: 'What is "Bazara"?', options: ['Harvest month', 'Intensely hot dry season before rains arrive', 'Flooding storm', 'Midnight breeze'], answer: 'Intensely hot dry season before rains arrive', explanation: 'Bazara (Mar–May) precedes the first Damina showers.' },
      { question: 'Which word translates to "Lightning"?', options: ['Tsawa', 'Walƙiya', 'Ƙura', 'Rana'], answer: 'Walƙiya', explanation: 'Walƙiya = lightning; Tsawa = thunder.' },
      { question: 'What does "saura minti biyar" mean when telling time?', options: ['5 minutes past', '5 minutes to (remaining)', '5 hours long', 'Half past'], answer: '5 minutes to (remaining)', explanation: 'Saura means remaining before the next full hour.' },
    ],
  },
  {
    id: 'ng-hau-t3-s2',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'Third Term',
    order: 18,
    title: 'Kyawawan Dabi’u (Good Character & Ethics)',
    summary:
      'Pillars of noble Hausa ethics ("Kyawawan Ɗabi’u"): Gaskiya (truth), Amana (trustworthiness), Haƙuri (patience), Ladabi (respect), Taimako (generosity), and rejecting fraud, drugs, and cultism.',
    readMinutes: 16,
    notes: [],
    introduction:
      '"Mutunci ya fi kuɗi!" ("Dignity and character outweigh riches!"). Across Northern Nigeria’s timeless ethical heritage, "Kyawawan Ɗabi’u" builds trustworthy citizens around three glowing jewels: Gaskiya (unbending truth), Amana (sacred trust—keeping promises even when nobody checks!), and Kunya/Ladabi (modest courtesy).',
    definitions: [
      { term: 'Kyawawan Ɗabi’u (Noble Character)', meaning: 'Praiseworthy moral conduct blending truthfulness, self-restraint, courtesy, kindness, and clean civic responsibility.' },
      { term: 'Gaskiya da Amana (Truth & Trust)', meaning: 'Refusal to lie ("ƙarya"), cheat, or embezzle—guarding entrusted cash, secrets, or duties faithfully ("Riƙon amana").' },
      { term: 'Ladabi da Biyayya (Courtesy & Obedience)', meaning: 'Respectful humility toward parents, teachers, elders, and fair school laws ("Girmama na gaba").' },
      { term: 'Haƙuri da Juriya (Patience & Endurance)', meaning: 'Calm self-control under provocation and steady persistence during tough studies or hard times.' },
      { term: 'Mummunar Ɗabi’a (Anti-Social Vices)', meaning: 'Shameful behaviours to reject—theft ("sata"), exam malpractice, drug abuse ("shan miyagun ƙwayoyi"), bullying, and cyber fraud.' },
    ],
    formulas: [
      { label: 'Core Hausa Ethical Character Equation', expression: 'Gaskiya (Truth) + Amana (Trust) + Ladabi (Respect) + Haƙuri (Patience) + Taimako (Helpfulness)  =  Mutunci (Lasting Honour)!', notes: 'Wait: Notice "Riƙon Amana" (keeping sacred trust) is praised across ALL Hausa business, family, and public life!' },
      { label: 'Digital & Youth Safety Shield', expression: 'Say NO to Ƙarya (Lies/Fake News) + Sata (Theft/Fraud) + Miyagun Ƙwayoyi (Drugs)  →  Build Clean Future!', notes: 'Remember: "Gaskiya ta fi kwabo"—integrity protects your reputation forever!' },
    ],
    sections: [
      {
        heading: 'Gaskiya, Riƙon Amana, and Kunya/Ladabi in Daily Life',
        paragraphs: [
          'Why does "Riƙon Amana" (faithfulness to trust) hold huge weight in Hausa culture? If a neighbour entrusts you with a phone, market parcel, or shop till, returning it intact without sneaking a single kobo proves you hold true Amana!',
          'Paired with "Ladabi" (polite manners—speaking softly to parents, yielding seats to elders, dressing modestly, and avoiding coarse insults "zagi") and "Haƙuri" (patience that cools hot tempers), noble character turns classrooms and streets peaceful.',
        ],
      },
      {
        heading: 'Rejecting Drugs, Exam Cheating, and Bullying Courageously',
        paragraphs: [
          'Modern youths face dangerous traps—experimenting with cough syrups or illegal pills ("shan miyagun ƙwayoyi"), copying answers in exam halls, bullying juniors, or sharing cruel rumours online. True Hausa ethics calls on courageous students to reject bad company ("abokai masu ɓata hali") cleanly!',
          'Remember the wise saying: "Zama da maɗaukin kanwa shi ke kawo farin kai" (Sitting beside a potash-seller turns your hair dusty white—bad company rubs off on you!). Choose honest, diligent friends instead!',
        ],
      },
    ],
    typesList: [
      { name: 'Gaskiya da Amana (Integrity)', description: 'Speaking truth and keeping entrusted duties and lost property faithfully.', example: 'Returning lost wallet found in class.' },
      { name: 'Ladabi da Haƙuri (Respect & Patience)', description: 'Courteous posture with elders and calm self-control during quarrels.', example: 'Listening respectfully when corrected by teachers.' },
      { name: 'Taimako da Adalci (Compassion/Fairness)', description: 'Helping disabled peers, poorer neighbours, and stopping bullying.', example: 'Sharing notes with an absent sick classmate.' },
    ],
    characteristics: [
      'High regard for sacred trust ("Riƙon amana") in personal and financial dealings.',
      'Gentle modesty ("Kunya") preventing arrogant boasting and rude insults.',
      'Active avoidance of drug abuse, theft, exam fraud, and gossip ("gulma").',
      'Strong sense of community reputation ("Mutunci").',
    ],
    advantages: [
      'Earns deep lifelong respect from parents, employers, and community leaders.',
      'Builds peaceful classrooms and dependable civic institutions free from corruption.',
      'Protects youths from addiction, prison, and disgraced academic records.',
    ],
    disadvantages: [
      'Honest youths sometimes face teasing from peers chasing flashy quick money.',
      'Extreme shyness ("kunya") shouldn’t stop a child from speaking up truthfully when reporting abuse.',
      'Social-media pressure glorifies instant wealth over patient honest growth.',
    ],
    table: {
      title: 'Kyawawan Ɗabi’u (Virtues) vs Mummunar Ɗabi’a (Vices)',
      headers: ['Virtue (Hausa)', 'English Meaning', 'Harmful Opposite to Reject'],
      rows: [
        ['Gaskiya', 'Truthfulness / Honesty', 'Ƙarya (Lying & deceit)'],
        ['Amana', 'Trustworthiness / Fidelity', 'Ha’inci / Cin amana (Betrayal & embezzlement)'],
        ['Ladabi', 'Polite respect & manners', 'Rashin kunya / Zagi (Rudeness & insults)'],
        ['Haƙuri', 'Patience & self-control', 'Fushi / Gaggawa (Explosive anger / haste)'],
        ['Ƙwazo', 'Diligence & hard study', 'Lalaci / Kiwuya (Laziness)'],
      ],
    },
    diagram: {
      title: 'The Shield of Mutunci (Honour)',
      ascii:
        '                 [ MUTUNCI (DIGNITY) ]\n' +
        '        /          |             |          \\\n' +
        '   [Gaskiya]    [Amana]      [Ladabi]    [Haƙuri]\n' +
        '     Truth       Trust        Respect     Patience',
      description: 'Four core virtues defending a young citizen’s character and honour.',
    },
    workedExamples: [
      {
        problem: 'Explain what "Cin Amana" means and give ONE school example of keeping "Riƙon Amana" instead.',
        steps: [
          '"Cin amana" means betraying a trust (literally "eating trust"—stealing or breaking confidence).',
          'School example of Riƙon Amana: Class treasurer collecting ₦500 per student for a science chart and handing over EVERY Naira cleanly with receipts to the teacher!',
        ],
        answer: 'Cin amana = betraying trust; Riƙon amana = faithfully safeguarding and accounting for every kobo entrusted by classmates.',
      },
      {
        problem: 'Translate the warning proverb "Zama da maɗaukin kanwa shi ke kawo farin kai" for choosing school friends.',
        steps: [
          'Literal: Hanging around a white-potash carrier dusts your head white too.',
          'Lesson: Associating with dishonest, drug-using, or cheating friends eventually stains your own character and reputation.',
        ],
        answer: 'Bad company rubs off on you—choose honest, hardworking friends who lift your character.',
      },
    ],
    keyPoints: [
      'Mutunci (character/dignity) outweighs wealth.',
      'Gaskiya (truth), Amana (trustworthiness), Ladabi (respect), and Haƙuri (patience) anchor Hausa ethics.',
      '"Riƙon Amana" keeps entrusted funds, promises, and secrets cleanly.',
      'Reject "ƙarya" (lies), "sata" (theft), "shan miyagun ƙwayoyi" (drug abuse), and exam cheating.',
      'Good company builds good habits.',
    ],
    topicSummary:
      'Kyawawan Ɗabi’u raises principled, trustworthy citizens through truth (Gaskiya), sacred trust (Amana), polite respect (Ladabi), patience (Haƙuri), and firm refusal of social vices.',
    practiceQuestions: [
      { question: 'What does "Riƙon Amana" mean?', options: ['Running fast', 'Safeguarding sacred trust honestly', 'Playing football', 'Cooking tuwo'], answer: 'Safeguarding sacred trust honestly', explanation: 'Amana = trust; Riƙon amana = keeping trust faithfully.' },
      { question: 'Which virtue translates to "Patience"?', options: ['Ƙarya', 'Haƙuri', 'Sata', 'Gulma'], answer: 'Haƙuri', explanation: 'Haƙuri means calm patience and endurance.' },
      { question: 'What is the opposite of "Gaskiya" (truth)?', options: ['Amana', 'Ƙarya (Lie / falsehood)', 'Ladabi', 'Ƙwazo'], answer: 'Ƙarya (Lie / falsehood)', explanation: 'Gaskiya = truth; Ƙarya = lie/falsehood.' },
      { question: 'Which phrase warns students to avoid dangerous drugs?', options: ['Kiyaye shan miyagun ƙwayoyi (Avoid abusing harmful drugs)', 'Sha ruwa', 'Je kasuwa', 'Ci abinci'], answer: 'Kiyaye shan miyagun ƙwayoyi (Avoid abusing harmful drugs)', explanation: 'Miyagun ƙwayoyi literally means harmful/illicit drugs.' },
      { question: 'What lesson does "Zama da maɗaukin kanwa shi ke kawo farin kai" teach?', options: ['Buy potash daily', 'Company shapes character—avoid bad peers', 'Wash hair early', 'Run away from school'], answer: 'Company shapes character—avoid bad peers', explanation: 'Keeping bad company stains your own habits and name.' },
      { question: 'Translate "Ladabi".', options: ['Good manners & polite respect', 'Greedy trading', 'Heavy rain', 'Lazy sleep'], answer: 'Good manners & polite respect', explanation: 'Ladabi denotes respectful, well-mannered conduct.' },
    ],
  },
  {
    id: 'ng-hau-t3-s3',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'Third Term',
    order: 19,
    title: 'Fassara (English ↔ Hausa Translation)',
    summary:
      'Principles of natural contextual translation ("Fassara")—handling Hausa gender ("ne/ce", "ya/ta"), idiomatic feelings ("Ina jin yunwa"), pre-noun "-n/-r" adjectives, adapted loanwords ("Asibiti / Kwamfuta"), and bilingual drills.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Notice why translating "I am hungry" word-for-word as "Ni ne yunwa" sounds funny in Kano—while natural "Ina jin yunwa!" (literally "I am feeling hunger!") sounds 100% fluent! True Fassara (Translation) carries meaning, gender concord, natural idioms, and accurate Boko hooks cleanly between English and Hausa.',
    definitions: [
      { term: 'Fassara (Translation)', meaning: 'Rendering exact ideas, tense, tone, and cultural idioms smoothly between English and Standard Hausa.' },
      { term: 'Fassarar Kalma-da-Kalma (Literal Error)', meaning: 'Rigid word-by-word swapping that ruins idioms and omits gender agreement ("ne/ce").' },
      { term: 'Fassara Mai Ma’ana (Idiomatic Translation)', meaning: 'Using authentic native phrasing—e.g., "Ina jin sanyi" (I feel cold), "Ya cika alkawari" (He kept his promise).' },
      { term: 'Aro / Kalmomin Zamani (Loanwords)', meaning: 'Modern English/tech terms adapted cleanly to Boko sound rules without P/Q/V/X: "asibiti" (hospital), "tebur" (table), "fensir" (pencil), "kwamfuta" (computer).' },
      { term: 'Daidaiton Jinsi a Fassara (Gender Check)', meaning: 'Checking English "it" cleanly against the Hausa noun’s true gender ("mota" → "ta / ce"; "littafi" → "ya / ne")!' },
    ],
    formulas: [
      { label: 'Classic Hausa Sensation Formula ("Ina jin...")', expression: 'Hungry: Ina jin yunwa  |  Thirsty: Ina jin ƙishirwa  |  Cold: Ina jin sanyi  |  Sleepy: Ina jin bacci', notes: 'Wait: Hausa expresses almost every physical feeling cleanly using "ji" (feel/hear) + noun!' },
      { label: 'English "It" → Hausa Gender Check', expression: '"It is clean" = (If book/gida masc.): Yana da tsafta   |   (If room/mota fem.): Tana da tsafta!', notes: 'Always trace English "it" back to the specific Hausa noun’s gender before picking "ya" vs "ta"!' },
    ],
    sections: [
      {
        heading: 'Three Smart Rules That Make English ↔ Hausa Translation Shine',
        paragraphs: [
          'Rule 1 — Unpack English "It": English uses "it" for every non-human thing, whereas Hausa demands Masc. ("shi / ya / ne") or Fem. ("ita / ta / ce")! So "Buy the bag; it is new" becomes "Sayi jakar; sabuwa ce!" (since jaka/bag is Feminine!).',
          'Rule 2 — Prefer Native Idioms Over Raw Literalism: "Don’t mention it / You’re welcome" = "Ba komai!"; "Take your time" = "Bi a hankali!"; "I agree with you" = "Na yarda da kai/ki!" (remembering gender "kai" m. vs "ki" f.!).',
        ],
      },
      {
        heading: 'Adapting Modern Vocabulary Without P, Q, V, or X',
        paragraphs: [
          'Many modern Nigerian civic words live smoothly in Standard Hausa already: Asibiti (hospital), Makaranta (school — or native word!), Banki (bank), Rediyo (radio), Kwamfuta (computer), Mota (car), Jirgin sama (aeroplane — literally sky boat!), Jirgin ƙasa (train — land ship!).',
          'Notice how native compounds like "Jirgin sama" (aeroplane) and "Gidan gona" (farmhouse) shine even cleaner than direct English borrowings whenever available!',
        ],
      },
    ],
    typesList: [
      { name: 'Fassarar Jumloli (Grammar Check)', description: 'Matching past (Na/Ya/Ta), now (Ina), future (Zan/Zai), negative (ba...ba).', example: '"They didn’t eat" → "Ba su ci abinci ba."' },
      { name: 'Fassarar Karimu (Idioms & States)', description: 'Translating hunger, thirst, greetings, and proverbs naturally.', example: '"I feel sleepy" → "Ina jin bacci."' },
      { name: 'Kalmomin Zamani (Modern Terms)', description: 'Clean native compounds + adapted loanwords.', example: 'Jirgin sama (plane), Asibiti (hospital), Fensir (pencil).' },
    ],
    characteristics: [
      'Always resolves ambiguous English "it" into Masculine or Feminine Hausa.',
      'Replaces English "to be hungry/cold" with "jin yunwa / jin sanyi".',
      'Keeps adapted foreign nouns free of P, Q, V, X ("fensir", "tebur").',
      'Preserves polite elder/gender distinctions ("ka" vs "ki" vs "ku").',
    ],
    advantages: [
      'Builds accurate bilingual journalism, civic announcements, and exam translation skills.',
      'Deepens active mastery of noun genders and verb aspect markers.',
      'Prevents embarrassing literal mistakes in conversation.',
    ],
    disadvantages: [
      'Translating English "you" without context misses "ka / ki / ku" specificity.',
      'Machine translators often drop hooked ɓ, ɗ, ƙ or confuse gender concord.',
      'Rich proverbs lose sparkle unless rendered with true Hausa equivalents.',
    ],
    table: {
      title: 'Natural Idiomatic English ↔ Hausa Translations',
      headers: ['English Source', 'Literal Mistake (AVOID)', 'Natural Standard Hausa'],
      rows: [
        ['I am thirsty.', 'Ni ne ƙishirwa.', 'Ina jin ƙishirwa.'],
        ['Good morning, sir!', 'Kyau safiya, bawan!', 'Ina kwana, Malam / Baba?'],
        ['The aeroplane landed.', 'Aeroplane ya sauka.', 'Jirgin sama ya sauka.'],
        ['She did not open the room.', 'Ta ba buɗe ɗaki.', 'Ba ta buɗe ɗakin ba.'],
        ['Wait for me!', 'Jira ni kawai ba!', 'Ka/Ki jira ni!'],
      ],
    },
    diagram: {
      title: 'Four-Check Hausa Translation Pipeline',
      ascii:
        '  [ English Text ]  ──▶  1. Swap Idioms ("hungry" → Ina jin yunwa)\n' +
        '                             │\n' +
        '                             ▼  2. Assign Noun Gender ("it" → ya/ta, ne/ce)\n' +
        '                             │\n' +
        '                             ▼  3. Apply Tense/Negation + Boko Hooks  ──▶ [ Output ]',
      description: 'Four structured checks converting English sentences into fluent Standard Hausa.',
    },
    workedExamples: [
      {
        problem: 'Translate cleanly into Standard Hausa: "My sister went to the hospital yesterday, and she is feeling better today."',
        steps: [
          '"My sister" (fem.) → ’Yar’uwata (or Ƙanwata).',
          '"went to the hospital yesterday" → ta tafi asibiti jiya.',
          '"and she is feeling better today" → kuma tana jin sauƙi yau (literally "feeling relief/ease today"!).',
        ],
        answer: '’Yar’uwata ta tafi asibiti jiya, kuma tana jin sauƙi yau.',
      },
      {
        problem: 'Give the clean native Hausa compound words for: (a) Aeroplane, (b) Train, (c) Umbrella.',
        steps: [
          '(a) Vessel of the sky = Jirgin sama.',
          '(b) Vessel of the land/rails = Jirgin ƙasa (hooked ƙ!).',
          '(c) Umbrella / canopy = Lema (or Rufin rana/ruwa).',
        ],
        answer: '(a) Jirgin sama; (b) Jirgin ƙasa; (c) Lema.',
      },
    ],
    keyPoints: [
      'Use "Ina jin..." for physical feelings (yunwa = hunger, ƙishirwa = thirst, sanyi = cold, bacci = sleep).',
      'Always resolve English "it" cleanly into Masculine ("ya/ne") or Feminine ("ta/ce").',
      'Native compounds shine: Jirgin sama (plane), Jirgin ƙasa (train), Gidan waya (post office).',
      'Loanwords avoid P, Q, V, X ("fensir", "asibiti", "kwamfuta").',
      'Keep negative past/future wrapped in "ba ... ba".',
    ],
    topicSummary:
      'Fassara transfers genuine meaning cleanly between English and Standard Hausa through idiomatic feelings, exact gender agreement, native compounds, and accurate Boko hooks.',
    practiceQuestions: [
      { question: 'How do you naturally translate "I am feeling cold" into Hausa?', options: ['Ni sanyi ne', 'Ina jin sanyi', 'Sanyi ya ci ni', 'Ina sanyi ba'], answer: 'Ina jin sanyi', explanation: 'Sensations pair with "jin" (to feel).' },
      { question: 'What is the native Hausa word for "Train"?', options: ['Tiren', 'Jirgin ƙasa', 'Mota dogo', 'Keke'], answer: 'Jirgin ƙasa', explanation: 'Jirgin sama = plane; Jirgin ƙasa = train; Jirgin ruwa = ship!' },
      { question: 'Translate "The car is new" cleanly (mota = feminine).', options: ['Mota sabo ne', 'Mota sabuwa ce', 'Mota sabbi ne', 'Mota sabo ce'], answer: 'Mota sabuwa ce', explanation: 'Feminine "mota" takes feminine adjective "sabuwa" and copula "ce".' },
      { question: 'Which Hausa spelling correctly adapts "Pencil"?', options: ['Pensil', 'Fensir', 'Vensil', 'Pencir'], answer: 'Fensir', explanation: 'Hausa replaces "p" cleanly with "f" → Fensir.' },
      { question: 'Translate "Tana jin bacci."', options: ['She is running', 'She is feeling sleepy', 'She is angry', 'She went to market'], answer: 'She is feeling sleepy', explanation: 'Bacci = sleep; tana jin bacci = she feels sleepy.' },
      { question: 'What does "Ba komai!" mean after "Na gode!"?', options: ['Pay twice', 'No problem / You are welcome', 'Go away', 'Wait outside'], answer: 'No problem / You are welcome', explanation: '"Ba komai" politely answers thanks.' },
    ],
  },
  {
    id: 'ng-hau-t3-s4',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'Third Term',
    order: 20,
    title: 'Insha’i (Simple Composition)',
    summary:
      'Types of Hausa essays ("Insha’i"—Labari/Narrative, Siffantawa/Descriptive, Muhawara/Argumentative, Bayani/Expository), outline planning ("Tsarin Rubutu"), cohesive linkers, and model paragraphs.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Ready to write vivid, persuasive Hausa essays that win praise from every examiner? Whether spinning a memorable travel story ("Labari"), painting Kano Market ("Siffantawa"), or winning a class debate ("Muhawara"), clean Insha’i follows a tight outline ("Tsari"), crisp transition phrases ("Da farko", "Bugu da ƙari", "A ƙarshe"), and spotless Boko spelling!',
    definitions: [
      { term: 'Insha’i (Composition / Essay)', meaning: 'Structured multi-paragraph prose developing a clear theme, narrative, description, or argument in Standard Hausa.' },
      { term: 'Insha’in Labari (Narrative Essay)', meaning: 'Recounting a real or fictional experience ("Ranar da ba zan manta ba") chronologically in past tense ("Na tafi... muka ga...").' },
      { term: 'Insha’in Siffantawa (Descriptive Essay)', meaning: 'Painting vivid sensory portraits of a school, person, farm, or festival using agreeing adjectives ("Siffa").' },
      { term: 'Insha’in Muhawara (Argumentative / Debate)', meaning: 'Persuading listeners firmly for ONE side of a motion ("Ina goyon bayan..."), backed by examples and polite rebuttals.' },
      { term: 'Insha’in Bayani (Expository Essay)', meaning: 'Explaining causes, effects, and practical benefits cleanly (e.g., importance of farming or preventing road accidents).' },
    ],
    formulas: [
      { label: 'Five-Part Insha’i Blueprint', expression: 'Kanun Magana (Title) → Gabatarwa (Intro + Proverb Hook) → Gangan Jiki (3 Developed Paragraphs) → Kammalawa (Conclusion)', notes: 'Spend 3–4 minutes drafting a clean bullet plan before writing paragraph one!' },
      { label: 'High-Scoring Hausa Cohesive Linkers', expression: 'Da farko (Firstly) → Bugu da ƙari (Furthermore) → Haka kuma (Also) → Sai dai / Amma (However) → A ƙarshe / A taƙaice (Finally)', notes: 'Notice how hooked "ƙ" appears in "ƙari" and "ƙarshe" and "taƙaice"!' },
    ],
    sections: [
      {
        heading: 'Structuring Narrative, Descriptive, Debate, and Expository Essays',
        paragraphs: [
          'In Insha’in Labari (Narrative), state who/when/where cleanly in "Gabatarwa" (Introduction), keep events ordered via "Bayan haka..." (After that), include brief lively speech, and end with what you learned. In Insha’in Siffantawa (Descriptive), move clearly from outside view to inside details so the reader sees colours, sounds, and people clearly.',
          'In Insha’in Muhawara (Debate), greet judges politely ("Shugaban taro, alƙalai, abokan muhawara..."), choose ONE clear side immediately ("Ina tare da masu cewa..." — never sit on the fence!), develop three solid arguments, counter one rival point respectfully ("Sai dai..."), and conclude boldly!',
        ],
      },
      {
        heading: 'Model Expository Paragraph (Benefits of Farming — Amfanin Noma)',
        paragraphs: [
          '"Da farko, noma shi ne ginshiƙin rayuwa a ƙasarmu Nijeriya. Masu iya magana sun ce ‘Noma tushen arziki’ (Farming is the root of wealth!). Ta hanyar noma ne muke samun abinci kamar shinkafa, masara, wake, da doya domin ciyar da iyali. Bugu da ƙari, noma yana samar da aikin yi ga matasa da yawa, yana kuma hana zaman banza."',
          'Observe tidy flow, accurate "ƙasarmu", "a ƙarshe", clear topic focus, and natural Karin Magana integration!',
        ],
      },
    ],
    typesList: [
      { name: 'Insha’in Labari (Narrative)', description: 'Past-tense sequential story or personal trip.', example: 'Tafiyarmu zuwa Gidan Zoo na Kano.' },
      { name: 'Insha’in Siffantawa (Descriptive)', description: 'Vivid sensory picture of places, feasts, or role models.', example: 'Makwabcina mai kirki / Babbar Sallah.' },
      { name: 'Muhawara & Bayani (Debate/Expository)', description: 'Persuasive debate stance or clear factual explanation.', example: 'Amfanin karatun zamani / illar shan ƙwayoyi.' },
    ],
    characteristics: [
      'Clean centered title echoing the exact question.',
      'Logical paragraphing: one main point explained thoroughly per body paragraph.',
      'Strategic insertion of 1–2 relevant Karin Magana proverbs.',
      'Strict Boko hooks (ɓ, ɗ, ƙ, ’y) and zero unadapted English code-mixing.',
    ],
    advantages: [
      'Builds coherent persuasive writing for WAEC, NECO, journalism, and public speaking.',
      'Pre-draft outlining eliminates wandering repetition.',
      'Combines grammar, vocabulary, proverbs, and civic awareness into real mastery.',
    ],
    disadvantages: [
      'Skipping outline planning creates disorganized rambling.',
      'Fence-sitting in Muhawara debates loses persuasive argument marks.',
      'Forgetting hooks on "ƙarshe", "ƙari", "ƙasa" drops mechanical accuracy points.',
    ],
    table: {
      title: 'Insha’i Types & Recommended Hausa Connectors',
      headers: ['Essay Type', 'Purpose', 'Useful Hausa Phrases'],
      rows: [
        ['Labari (Narrative)', 'Tell a past story', 'Wata rana... / Bayan haka... / A ƙarshe...'],
        ['Siffantawa (Descriptive)', 'Describe person/place', 'A tsakiyar... / Yana da kyau... / Idan ka duba...'],
        ['Muhawara (Argumentative)', 'Win a debate side', 'Shugaban taro... / Babu shakka... / Sai dai...'],
        ['Bayani (Expository)', 'Explain facts/benefits', 'Da farko... / Bugu da ƙari... / A taƙaice...'],
      ],
    },
    diagram: {
      title: 'Five-Stage Insha’i Writing Ladder',
      ascii:
        '  [ Kanu (Title) ]\n' +
        '    ├── P1: Gabatarwa (Hook + Clear Thesis / Stance)\n' +
        '    ├── P2: Hujja ta 1 ("Da farko..." + Example)\n' +
        '    ├── P3: Hujja ta 2 ("Bugu da ƙari..." + Proverb)\n' +
        '    ├── P4: Hujja ta 3 ("Haka kuma..." / Polite Rebuttal)\n' +
        '    └── P5: Kammalawa ("A ƙarshe / A taƙaice..." Summary)',
      description: 'Structured five-paragraph model keeping essays crisp and persuasive.',
    },
    workedExamples: [
      {
        problem: 'Draft a quick 4-point Hausa outline for "Illar Yin Sata da Ha’inci" (Harms of Theft & Fraud).',
        steps: [
          '1. Gabatarwa: Meaning of sata (theft) & ha’inci (fraud) and why society condemns them.',
          '2. Da farko: Destroys family trust ("Amana") and brings public disgrace.',
          '3. Bugu da ƙari: Leads to arrest, prison, and ruined education/career.',
          '4. A ƙarshe: Calls youths to embrace "Gaskiya ta fi kwabo" and learn honest trades.',
        ],
        answer: 'Gabatarwa → Loss of trust & shame → Legal/prison ruin → Honest craft & "Gaskiya" conclusion.',
      },
      {
        problem: 'Translate these three essay linkers into English: "Da farko", "Bugu da ƙari", "A taƙaice".',
        steps: [
          'Da farko = First of all / Firstly.',
          'Bugu da ƙari = Moreover / Furthermore.',
          'A taƙaice = In brief / In summary.',
        ],
        answer: 'Firstly; Furthermore; In summary.',
      },
    ],
    keyPoints: [
      'Four Insha’i types: Labari (narrative), Siffantawa (descriptive), Muhawara (debate), Bayani (expository).',
      'Always draft a brief bullet outline before writing.',
      'Use connectors cleanly: Da farko, Bugu da ƙari, Haka kuma, Sai dai, A ƙarshe.',
      'In Muhawara debates, defend ONE side firmly without sitting on the fence.',
      'Check hooked letters ("ƙari", "ƙarshe", "ƙasa") and gender agreement on final review.',
    ],
    topicSummary:
      'Insha’i composition organizes stories, descriptions, debates, and explanations into coherent Standard Hausa paragraphs enriched by transition linkers and proverbs.',
    practiceQuestions: [
      { question: 'Which essay type is "Insha’in Muhawara"?', options: ['Friendly letter', 'Argumentative / Debate essay', 'Poem', 'Recipe'], answer: 'Argumentative / Debate essay', explanation: 'Muhawara defends one persuasive side of a debate motion.' },
      { question: 'Translate "Bugu da ƙari" in essay transitions.', options: ['Long ago', 'Furthermore / In addition', 'Never again', 'Inside the room'], answer: 'Furthermore / In addition', explanation: 'Bugu da ƙari adds a supporting point smoothly.' },
      { question: 'What is "Gabatarwa" in an essay?', options: ['Conclusion', 'Introduction', 'Title', 'Signature'], answer: 'Introduction', explanation: 'Gabatarwa introduces your theme in Paragraph 1.' },
      { question: 'Which phrase cleanly opens your concluding paragraph?', options: ['Da farko', 'A ƙarshe / A taƙaice', 'Wata rana', 'Ina kwana'], answer: 'A ƙarshe / A taƙaice', explanation: 'Both phrases signal conclusion and summary.' },
      { question: 'What famous saying pairs naturally with an essay on agriculture ("Noma")?', options: ['Noma tushen arziki', 'Magana zarar bunu', 'Sannu da zuwa', 'Ƙarfe nawa ne'], answer: 'Noma tushen arziki', explanation: '"Farming is the foundation of wealth".' },
      { question: 'Why is drafting a 3-minute outline helpful before writing?', options: ['Wastes ink', 'Keeps paragraphs focused and prevents repeating points', 'Shortens vocabulary', 'Skips conclusion'], answer: 'Keeps paragraphs focused and prevents repeating points', explanation: 'Planning ensures logical structure and balanced depth.' },
    ],
  },
  {
    id: 'ng-hau-t3-s5',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'Third Term',
    order: 21,
    title: 'Sana’o’in Gargajiya (Traditional Crafts)',
    summary:
      'Historic Northern Nigerian occupations ("Sana’o’in Gargajiya"): Noma (farming), Ƙira (blacksmithing), Rini (indigo dyeing), Jima (leather tanning), Saƙa (weaving), Ginin Tukwane (pottery), and youth self-reliance.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Did you know historic "Moroccan leather" sold across Europe centuries ago actually came from Hausa tanners ("Majema") in Kano, Sokoto, and Katsina?! Alongside farming, blacksmithing ("Ƙira"), Kofar Mata indigo dyeing ("Rini"), and fine embroidery ("Ɗinki"), Sana’o’in Gargajiya built proud, self-reliant Northern cities!',
    definitions: [
      { term: 'Sana’o’in Gargajiya (Traditional Trades)', meaning: 'Skilled indigenous crafts and professions passed carefully across families and guild masters ("Maigida") to meet daily community needs.' },
      { term: 'Noma da Kiwo (Farming & Herding)', meaning: 'Foundational savannah food production growing grains/groundnuts ("Manomi") and rearing cattle, sheep, and goats ("Makiyayi").' },
      { term: 'Ƙira (Blacksmithing)', meaning: 'Forging iron tools—hoes ("fatanya"), cutlasses ("adda"), axes ("gatari"), knives, and horse bits—by master smiths ("Maƙera") using glowing charcoal bellows.' },
      { term: 'Jima da Rini (Tanning & Dyeing)', meaning: 'Transforming goat/cow hides into soft dyed leather ("Majema") for bags and slippers, and dyeing woven cloth in deep indigo pits ("Marini").' },
      { term: 'Saƙa da Ginin Tukwane (Weaving & Pottery)', meaning: 'Loom weavers ("Masaƙa") producing durable cotton strips and potters ("Magina tukwane") moulding cooling clay jars ("randa / tulu").' },
    ],
    formulas: [
      { label: 'Artisan Plural Naming Rule ("Ma- ... -a")', expression: 'Ƙira (Smithing) → Maƙeri / Pl. Maƙera  |  Rini (Dyeing) → Marini / Marina  |  Jima (Tanning) → Majemi / Majema', notes: 'Notice how prefix "Ma-" identifies the person practising almost ANY traditional Hausa craft!' },
      { label: 'Interdependent Village Craft Chain', expression: 'Manomi (Farms Food/Cotton)  ⇄  Maƙeri (Forges Hoes)  ⇄  Masaƙi/Marini (Weaves & Dyes)  ⇄  Majemi (Crafts Leather Goods)', notes: 'Each trade earns honour ("Sana’a tafi dukiyar gado" — A skill outlasts inherited cash!).' },
    ],
    sections: [
      {
        heading: 'Celebrated Crafts: Ƙira, Jima (Leather), Rini, and Pottery',
        paragraphs: [
          'Kano, Sokoto, and Zaria leatherworkers ("Majema") cure goat and sheep skins naturally using acacia pods ("bagaruwa") and plant oils, crafting decorated cushions ("timtim"), horse saddles ("sirdi"), sandals, and stylish handbags prized globally!',
          'Meanwhile, "Maƙera" (blacksmiths) work glowing forge fires ("zugazugi" bellows) beating iron into sharp farming hoes ("garma / fatanya"), sickles ("lauje"), and cooking tripods; "Marina" dip cotton in Kofar Mata pits; and "Magina tukwane" shape clay water coolers ("randa / tulu") keeping drinking water refreshingly cool even in hot Bazara!',
        ],
      },
      {
        heading: 'Why Traditional Crafts Still Empower Modern Nigerian Youths',
        paragraphs: [
          'Hausa wisdom teaches: "Sana’a sa’a ce" and "Zaman banza ba ya kawo arziki" (Idleness brings no prosperity!). Today, upgrading indigenous crafts—turning traditional leather tanning into modern export bags, styling embroidered Kaftani fashion, and firing glazed ceramics—creates profitable self-employment.',
          'Respecting manual artisans removes social stigma and proves skilled hands build sustainable nations.',
        ],
      },
    ],
    typesList: [
      { name: 'Noma, Kiwo & Su (Primary)', description: 'Farming grains, cattle herding, and river fishing ("Masunci").', example: 'Argungu fishing heritage in Kebbi.' },
      { name: 'Ƙira & Sassaƙa (Metal & Wood)', description: 'Blacksmiths forging iron tools and woodcarvers ("Masassaƙa") making mortars ("turmi").', example: 'Turmi da taɓarya (mortar & pestle).' },
      { name: 'Jima, Rini & Tukwane (Artisan)', description: 'Leatherworking, indigo dyeing, cloth weaving, and clay pottery.', example: 'Kano leatherwork & Kofar Mata dyeing.' },
    ],
    characteristics: [
      'Prefix "Ma-" systematically names artisans (Manomi, Maƙeri, Marini, Majemi, Masaƙi).',
      'Organized family/guild workshops passing secrets faithfully to apprentices ("Yaran aiki").',
      'Eco-friendly natural local materials (clay, bagaruwa pods, indigo leaves, charcoal, cotton).',
      'Cultural dignity valuing honest manual trade above begging or idleness.',
    ],
    advantages: [
      'Creates immediate youth employment and micro-export income (leather, fashion, pottery).',
      'Supplies affordable farm tools, coolers, and garments tailored to local climate.',
      'Preserves historic Nigerian engineering and decorative craftsmanship.',
    ],
    disadvantages: [
      'Slow manual output struggles against mass-produced cheap foreign imports.',
      'Unventilated forge smoke and leather-pit chemicals require modern safety masks/gloves.',
      'Youth preference for desk jobs reduces new apprentices in some crafts.',
    ],
    table: {
      title: 'Six Hausa Crafts, Artisans, Tools & Products',
      headers: ['Craft (Hausa)', 'Artisan (Singular)', 'Key Tool / Material', 'Famous Product'],
      rows: [
        ['Noma', 'Manomi (Farmer)', 'Garma / Fatanya (Hoe)', 'Millet, rice, beans, groundnut'],
        ['Ƙira', 'Maƙeri (Blacksmith)', 'Zugazugi (bellows) & uwar maƙera (anvil)', 'Hoes, cutlasses, knives, stirrups'],
        ['Jima', 'Majemi (Tanner)', 'Goat hides & Bagaruwa pods', 'Soft leather bags, sandals, saddles'],
        ['Rini', 'Marini (Dyer)', 'Indigo dye pits ("Karofi")', 'Rich blue Turkudi & Saki cloth'],
        ['Ginin Tukwane', 'Maginin tukwane (Potter)', 'Clean clay ("Yumbu")', 'Randa & Tulu water coolers'],
        ['Sassaƙa', 'Masassaƙi (Carver)', 'Gatari / Gizago (carving adze)', 'Turmi & taɓarya (mortar & pestle)'],
      ],
    },
    diagram: {
      title: 'Hausa Artisan Naming Pattern ("Ma- + Root")',
      ascii:
        '  Root Craft: Ƙira  ───▶  Ma-ƙer-i (Smith)\n' +
        '  Root Craft: Noma  ───▶  Ma-nom-i (Farmer)\n' +
        '  Root Craft: Jima  ───▶  Ma-jem-i (Tanner)\n' +
        '  Root Craft: Rini  ───▶  Ma-rin-i (Dyer)\n' +
        '  Root Craft: Saƙa  ───▶  Ma-saƙ-i (Weaver)',
      description: 'Consistent prefix rule helping students recognize dozens of artisan names instantly.',
    },
    workedExamples: [
      {
        problem: 'Match these Hausa artisans to their English trades: (a) Maƙeri, (b) Majemi, (c) Masunci.',
        steps: [
          '(a) Maƙeri comes from Ƙira (ironworking) → Blacksmith.',
          '(b) Majemi comes from Jima (hide-tanning) → Leather tanner.',
          '(c) Masunci comes from Su (fishing) → Fisherman.',
        ],
        answer: '(a) Blacksmith; (b) Leather tanner; (c) Fisherman.',
      },
      {
        problem: 'Identify what "Turmi da Taɓarya" are and which artisan carves them.',
        steps: [
          'Turmi = wooden pounding mortar; Taɓarya = wooden pestle (essential for pounding Fura and Tuwo!).',
          'Woodcarvers ("Masassaƙa") carve them cleanly from seasoned mahogany/hardwood trunks.',
        ],
        answer: 'Turmi da Taɓarya are the wooden mortar and pestle carved by a Masassaƙi (woodcarver).',
      },
    ],
    keyPoints: [
      'Prefix "Ma-" builds artisan titles cleanly (Manomi, Maƙeri, Majemi, Marini, Masaƙi, Masunci).',
      'Kano and Sokoto leatherworkers ("Majema") earned global fame using bagaruwa pods.',
      'Maƙera forge iron tools (garma, fatanya, adda) using bellows ("zugazugi").',
      'Randa and Tulu clay pots cool drinking water naturally without power.',
      '"Sana’a tafi dukiyar gado"—practical skills protect youths from joblessness.',
    ],
    topicSummary:
      'Sana’o’in Gargajiya built vibrant Northern Nigerian self-reliance through farming, smithing, leatherwork, dyeing, weaving, and pottery—skills still empowering modern entrepreneurs.',
    practiceQuestions: [
      { question: 'Who is a "Maƙeri" in Hausa society?', options: ['Potter', 'Blacksmith', 'Weaver', 'Fisherman'], answer: 'Blacksmith', explanation: 'Ƙira = blacksmithing; Maƙeri = blacksmith.' },
      { question: 'Which artisan works with leather hides ("Jima")?', options: ['Marini', 'Majemi', 'Manomi', 'Masassaƙi'], answer: 'Majemi', explanation: 'Majemi tans hides into fine leather goods.' },
      { question: 'What is "Rini" traditionally practised at Kano’s Kofar Mata pits?', options: ['Iron smelting', 'Cloth dyeing (indigo)', 'Boat building', 'Salt mining'], answer: 'Cloth dyeing (indigo)', explanation: 'Marini dip woven cloth in indigo dye pits ("Karofi").' },
      { question: 'What are "Turmi da Taɓarya"?', options: ['Needle & thread', 'Wooden mortar and pestle', 'Sword & shield', 'Clay pot & lid'], answer: 'Wooden mortar and pestle', explanation: 'Carved by Masassaƙa for pounding fura, yam, or grains.' },
      { question: 'Which craft is "Masunci" engaged in?', options: ['Tailoring', 'Fishing', 'Leatherwork', 'Masonry'], answer: 'Fishing', explanation: 'Su = fishing; Masunci = fisherman.' },
      { question: 'Why does the saying "Sana’a tafi dukiyar gado" praise learning a craft?', options: ['Crafts break fast', 'A practical skill outlasts inherited money that can be spent away', 'Gold is heavy', 'Shops close early'], answer: 'A practical skill outlasts inherited money that can be spent away', explanation: 'Skills generate steady honest income for life.' },
    ],
  },
  {
    id: 'ng-hau-t3-s6',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'Third Term',
    order: 22,
    title: 'Waka da Wasa (Songs & Traditional Games)',
    summary:
      'Traditional Hausa music ("Waƙa": oral praise vs modern written poetry), instruments (Kalangu, Goge, Garaya, Kakaki, Shantu), and traditional games & sports ("Wasannin Gargajiya": Dambe, Kokowa, Langa, Dara, ’Yar Tsana).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Hear the crisp hourglass squeeze of a "Kalangu" talking drum, the soulful bowed hum of "Goge", or joyful evening cheers around a sandy "Kokowa" wrestling ring and "Dara" strategy board! Waƙa da Wasa keeps Hausa communities lively, fit, and quick-thinking from childhood right through adulthood.',
    definitions: [
      { term: 'Waƙa (Song / Poetry)', meaning: 'Musical oral songs ("Waƙar Baka"—work, festival, lullaby, praise) and structured written Hausa poetry ("Waƙar Rubutu") teaching religion, history, or civic morals.' },
      { term: 'Kayan Kiɗan Hausa (Instruments)', meaning: 'Traditional drums and strings: Kalangu (talking drum), Goge (one-string fiddle), Garaya (plucked lute), Shantu (women’s gourd horn), and Tambari/Kakaki.' },
      { term: 'Kokowa & Dambe (Traditional Sports)', meaning: 'Traditional Hausa wrestling ("Kokowa") building balance and fair play, alongside historic traditional boxing ("Dambe") using wrapped lead fist ("kara").' },
      { term: 'Langa & ’Yar Tsana (Youth Games)', meaning: 'Energetic childhood games—Langa (one-legged hopping/balance duel) and ’Yar Tsana (girls’ rhythmic clapping, doll-making, and singing).' },
      { term: 'Dara (Traditional Strategy Board)', meaning: 'Classic carved-grid tactical board game using pebbles/seeds—sharpening mental foresight just like chess or Ayo!' },
    ],
    formulas: [
      { label: 'Hausa Musical Instrument Families', expression: 'Drums (Kalangu, Ganga, Tambari)  |  Strings (Goge fiddle, Garaya, Gurmi)  |  Wind (Algaita, Kakaki, Shantu gourd)', notes: 'Notice "Shantu" is a long tubular calabash struck against a palm/thigh by women during indoor evening relaxation!' },
      { label: 'Oral vs Written Waƙa Structure', expression: 'Waƙar Baka (Improvised Oral + Drum + Chorus)   vs   Waƙar Rubutu (Written Meter + Rhyme + Moral/Historical Verse)', notes: 'Famous Hausa oral masters include Mamman Shata and Dan Maraya Jos (master of tiny Kuntigi lute)!' },
    ],
    sections: [
      {
        heading: 'Oral Music, Masters, and Iconic Instruments',
        paragraphs: [
          'Traditional "Waƙar Baka" accompanies every sphere of Hausa life: farmers weed millet in sync with rhythmic "Kiɗan noma" drums; mothers rock babies to sleep with gentle "Waƙar rarrashi" lullabies; and legendary oral bards like Alhaji Mamman Shata and Dan Maraya Jos sang timeless advice against laziness and gossip!',
          'Instruments span Kalangu (hourglass talking drum echoing speech tones), Goge (horsehair one-string violin), Garaya (hunters’ and praise-singers’ two-string lute), and women’s rhythmic hollow gourd "Shantu".',
        ],
      },
      {
        heading: 'Traditional Sports and Mind Games: Kokowa, Langa, and Dara',
        paragraphs: [
          'After harvest ("Kaka"), villages gather excitedly for "Kokowa" (wrestling) and "Dambe" (traditional boxing), cheering champions cleanly while respecting rules that forbid biting or eye-gouging.',
          'Children build agility and math brains through "Langa" (hopping on one leg while trying to nudge opponents off balance inside a circle), "Gaɗa" (girls’ circle catching/tossing game with singing), and "Dara"—a brilliant 5×6 pit strategy game building sharp logic and patience!',
        ],
      },
    ],
    typesList: [
      { name: 'Waƙar Baka & Rubutu', description: 'Live oral accompanied songs vs structured written moral poetry.', example: 'Mamman Shata / Dan Maraya Jos classics.' },
      { name: 'Wasannin Motsa Jiki (Active Sports)', description: 'Kokowa (wrestling), Dambe (boxing), Langa (hopping balance), Gaɗa.', example: 'Evening village Langa & Kokowa.' },
      { name: 'Wasannin Tunani (Strategy Games)', description: 'Dara board game and Tatsuniya riddles ("Ka-cinci-ka-cinci").', example: 'Carved wooden/sand Dara board.' },
    ],
    characteristics: [
      'Songs directly promote social harmony, hard work, and gentle moral satire.',
      'Distinct separation between women’s indoor instruments ("Shantu") and public palace horns ("Kakaki").',
      'Zero-cost natural game equipment (sand, pebbles, wooden boards, gourds).',
      'Builds cardiovascular fitness, sportsmanship, and strategic planning.',
    ],
    advantages: [
      'Keeps youths active outdoors and off sedentary screen addiction.',
      'Dara and riddles ("Ka-cinci-ka-cinci") sharpen arithmetic and tactical thinking.',
      'Oral songs preserve regional history and inspiring Nigerian heroes.',
    ],
    disadvantages: [
      'Rough unmonitored Dambe boxing bouts can cause hand or facial injuries without strict safety rules.',
      'Modern video games have sidelined traditional Dara and Langa in many cities.',
      'Excessive flatterer begging ("roƙo") by irresponsible praise-singers gives oral poetry a mixed name.',
    ],
    table: {
      title: 'Hausa Music Instruments & Traditional Games Guide',
      headers: ['Name', 'Category', 'Material / How Played'],
      rows: [
        ['Kalangu', 'Talking Drum', 'Hourglass wood + cords squeezed under arm for pitch'],
        ['Goge / Garaya', 'String Instruments', 'Calabash resonator with horsehair bow (Goge) or plucked strings'],
        ['Shantu', 'Women’s Percussion Gourd', 'Long hollow bottle-gourd tapped on thigh & palm indoors'],
        ['Kokowa / Langa', 'Fitness Sports', 'Traditional sand wrestling / single-leg balance contest'],
        ['Dara', 'Board Strategy Game', '5×6 grid with 12 pebbles each aiming to form 3-in-a-row captures'],
      ],
    },
    diagram: {
      title: 'Dara 5×6 Strategy Board Setup',
      ascii:
        '  ┌───┬───┬───┬───┬───┬───┐\n' +
        '  │ ○ │ ● │ ○ │ ● │ ○ │ ● │   Goal: Place pieces without accidental 3-in-row,\n' +
        '  ├───┼───┼───┼───┼───┼───┤         then slide to align 3 & capture!\n' +
        '  │   │   │   │   │   │   │   (Develops sharp foresight like Chess / Ayo)\n' +
        '  └───┴───┴───┴───┴───┴───┘',
      description: 'Traditional Northern Nigerian tactical board game sharpening tactical planning.',
    },
    workedExamples: [
      {
        problem: 'Distinguish between "Kokowa", "Langa", and "Dara" in traditional Hausa recreation.',
        steps: [
          'Kokowa = physical traditional wrestling on sand.',
          'Langa = agile childhood one-legged hopping balance game inside a marked circle.',
          'Dara = quiet mental strategy board game using pebbles on a 5×6 grid.',
        ],
        answer: 'Kokowa = wrestling; Langa = one-leg hopping duel; Dara = 5×6 pebble strategy board game.',
      },
      {
        problem: 'Identify two famous Nigerian Hausa instruments: one hourglass talking drum and one women’s tubular calabash instrument.',
        steps: [
          'Hourglass talking drum = Kalangu.',
          'Women’s tubular indoor calabash = Shantu.',
        ],
        answer: 'Talking drum = Kalangu; Women’s gourd = Shantu.',
      },
    ],
    keyPoints: [
      'Waƙa covers both oral accompanied songs ("Waƙar Baka") and written poems ("Waƙar Rubutu").',
      'Kalangu (talking drum), Goge (fiddle), Garaya (lute), and Shantu (gourd) are iconic Hausa instruments.',
      'Kokowa (wrestling), Dambe (traditional boxing), Langa (hopping), and Gaɗa build athletic agility.',
      'Dara is a celebrated 5×6 tactical board game.',
      'Sportsmanship means winning humbly and losing with calm dignity ("Haƙuri").',
    ],
    topicSummary:
      'Hausa music (Waƙa) and traditional games (Kokowa, Langa, Dara, Gaɗa) nurture physical health, tactical thinking, joy, and cultural continuity.',
    practiceQuestions: [
      { question: 'Which Hausa instrument is a women’s long tubular calabash played indoors?', options: ['Kakaki', 'Shantu', 'Goge', 'Tambari'], answer: 'Shantu', explanation: 'Shantu is traditionally played by women at evening gatherings.' },
      { question: 'What is "Kokowa"?', options: ['A clay bowl', 'Traditional Hausa wrestling', 'Board game', 'Evening lullaby'], answer: 'Traditional Hausa wrestling', explanation: 'Kokowa is traditional wrestling; Dambe is traditional boxing.' },
      { question: 'Which game uses pebbles on a grid like chess/Ayo to align three in a row?', options: ['Langa', 'Dara', 'Dambe', 'Gaɗa'], answer: 'Dara', explanation: 'Dara is a classic tactical board game.' },
      { question: 'What is the Hausa hourglass talking drum called?', options: ['Kalangu', 'Garaya', 'Shantu', 'Algaita'], answer: 'Kalangu', explanation: 'Kalangu mimics Hausa speech tones through squeezed cords.' },
      { question: 'How is "Langa" played by youths?', options: ['Sitting silently with cards', 'Hopping on one leg to push/unbalance opponents fairly', 'Swimming across rivers', 'Blowing brass horns'], answer: 'Hopping on one leg to push/unbalance opponents fairly', explanation: 'Langa builds balance and agility.' },
      { question: 'Which musician became iconic across Northern Nigeria playing the tiny Kuntigi lute?', options: ['Dan Maraya Jos', 'Mozart', 'Fela alone', 'Shakespeare'], answer: 'Dan Maraya Jos', explanation: 'Dan Maraya Jos championed social commentary with his Kuntigi.' },
    ],
  },
  {
    id: 'ng-hau-t3-s7',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'Third Term',
    order: 23,
    title: 'Kiyaye Lafiya da Tsafta (Health & Hygiene)',
    summary:
      'Personal & public hygiene ("Tsaftar Jiki, Abinci, da Muhalli"), clean water protection, preventing malaria ("Zazzaɓin Cizon Sauro") & cholera ("Amai da Gudawa"), balanced nutrition, and civic sanitation.',
    readMinutes: 16,
    notes: [],
    introduction:
      '"Lafiya uwar jiki!" ("Health is the mother of the entire body!"). Even the richest food or finest Babban Riga brings zero comfort if malaria fever ("Zazzaɓi") or stomach infection strikes! Let’s master practical Hausa vocabulary and habits for spotless personal, food, and compound hygiene ("Tsafta").',
    definitions: [
      { term: 'Lafiya (Good Health)', meaning: 'Complete physical and mental wellness enabling students to study, play, and help families happily.' },
      { term: 'Tsaftar Jiki (Personal Hygiene)', meaning: 'Daily bathing ("wanka"), brushing teeth with chewing stick ("aswaki") or brush, trimming nails ("yanke farce"), and wearing clean clothes.' },
      { term: 'Tsaftar Muhalli (Environmental Sanitation)', meaning: 'Sweeping compounds ("shara"), clearing gutters ("magudanar ruwa"), covering dustbins, and cutting overgrown weeds around homes.' },
      { term: 'Cututtukan Dauda (Filth-Borne Illnesses)', meaning: 'Preventable diseases—Zazzaɓin Cizon Sauro (Malaria from mosquitoes), Amai da Gudawa (Cholera from dirty water/flies), and Typhoid.' },
      { term: 'Kariya (Prevention)', meaning: 'Sleeping under treated mosquito nets ("Gidan sauro"), washing hands with soap ("sabulu"), and boiling/filtering suspect drinking water.' },
    ],
    formulas: [
      { label: 'Core Hausa Health Proverb', expression: 'Lafiya uwar jiki!   |   Rigakafi ya fi magani! (Prevention is far better than cure!)', notes: 'Notice how clean "Rigakafi ya fi magani" sums up modern public health in four crisp Hausa words!' },
      { label: 'Four-Part Tsafta Checklist', expression: '1. Tsaftar Jiki (Body)  +  2. Tsaftar Tufafi (Clothes)  +  3. Tsaftar Abinci/Ruwa (Food/Water)  +  4. Tsaftar Muhalli (Surroundings)', notes: 'Skip even one shield—like leaving food uncovered for flies ("ƙuda")—and illness sneaks right back!' },
    ],
    sections: [
      {
        heading: 'Personal Cleanliness, Aswaki, and Safe Food & Water',
        paragraphs: [
          'Every healthy day begins cleanly: wash hands thoroughly with soap ("wanke hannu da sabulu") after visiting the toilet ("banɗaki") and before eating ("cin abinci"); brush teeth morning and night with natural neem/salvadora chewing stick ("aswaki") or toothpaste; and keep fingernails short ("yanke farce") so dirt never hides underneath.',
          'For safe meals ("Tsaftar Abinci"): wash raw fruits/vegetables cleanly, boil or filter questionable well/stream water, and cover leftover Tuwo or Miyar Kuka tightly against houseflies ("ƙuda") that trigger "Amai da gudawa" (cholera/diarrhoea)!',
        ],
      },
      {
        heading: 'Defeating Malaria ("Sauro") and Flood-Borne Illnesses in Communities',
        paragraphs: [
          'Where do mosquitoes ("sauro") breed rapidly during Damina rains? Inside stagnant puddles, discarded tins, old tyres, and plastic-choked street drains ("magudanar ruwa")! Clearing drains together ("Aikin gayya") and slashing tall bushes removes mosquito breeding spots right away.',
          'Additionally, sleeping under insecticide-treated bed nets ("gidan sauro"), taking clean balanced meals, getting routine vaccinations ("allurar rigakafi"), and visiting a hospital ("asibiti") early when fever strikes save countless lives.',
        ],
      },
    ],
    typesList: [
      { name: 'Tsaftar Jiki (Personal)', description: 'Bathing, oral care (aswaki), nail trimming, clean uniforms.', example: 'Wanke hannu da sabulu kullum.' },
      { name: 'Tsaftar Abinci da Ruwa', description: 'Covering food from flies, clean bowls, safe boiling/filtering.', example: 'Rufe abinci don hana ƙuda.' },
      { name: 'Tsaftar Muhalli (Compound/Town)', description: 'Sweeping, clearing drains, disposing rubbish in covered bins.', example: 'Share magudanar ruwa kafin damina.' },
    ],
    characteristics: [
      'Emphasizes preventive community teamwork ("Aikin gayya") over late emergency cures.',
      'Integrates proven traditional oral care ("aswaki") with modern soap, clean toilets, and bed nets.',
      'Links balanced diet (tuwo + leafy miya + milk/beans) directly to strong immunity.',
      'Encourages prompt clinic check-ups ("asibiti") instead of unverified roadside self-medication.',
    ],
    advantages: [
      'Prevents costly hospital bills from malaria, cholera, typhoid, and skin infections.',
      'Creates fresh, welcoming classrooms and odour-free neighbourhoods.',
      'Protects children’s school attendance and growth energy year-round.',
    ],
    disadvantages: [
      'Single household cleaning fails if neighbours keep dumping plastic trash into shared street drains.',
      'Water scarcity in peak dry Bazara complicates daily washing unless conserved carefully.',
      'Ignoring early fever signs delays safe hospital malaria testing.',
    ],
    table: {
      title: 'Hausa Hygiene Practices & Diseases Prevented',
      headers: ['Hausa Habit', 'English Translation', 'Prevents Which Threat?'],
      rows: [
        ['Kwanciya a gidan sauro', 'Sleeping under mosquito net', 'Zazzaɓin cizon sauro (Malaria)'],
        ['Wanke hannu da sabulu', 'Washing hands with soap', 'Amai da gudawa (Cholera) & Typhoid'],
        ['Share magudanar ruwa', 'Clearing drainage gutters', 'Floods & mosquito breeding puddles'],
        ['Rufe abinci da ruwa', 'Covering food & drinking water', 'Fly-borne stomach infections'],
        ['Yanke farce & wanka', 'Trimming nails & daily bathing', 'Ringworm, worms & body odour'],
      ],
    },
    diagram: {
      title: 'Rigakafi Ya Fi Magani (Prevention Shield)',
      ascii:
        '               [ LAFIYA UWAR JIKI (Healthy Citizen) ]\n' +
        '       /              |                  |             \\\n' +
        '  [Sabulu & Ruwa]  [Gidan Sauro]  [Rufe Abinci]  [Tsaftar Muhalli]\n' +
        '   Handwashing      Bed Nets       Food Cover     Clear Gutters',
      description: 'Four daily preventive actions blocking Nigeria’s most common avoidable illnesses.',
    },
    workedExamples: [
      {
        problem: 'Translate into clear English: "Rigakafi ya fi magani; don haka ku wanke hannayenku da sabulu kafin cin abinci."',
        steps: [
          '"Rigakafi ya fi magani" = Prevention is better than cure.',
          '"don haka ku wanke hannayenku da sabulu kafin cin abinci" = therefore wash your hands with soap before eating food.',
        ],
        answer: '"Prevention is better than cure; therefore wash your hands with soap before eating."',
      },
      {
        problem: 'Name the two insects/vectors in Hausa responsible for spreading Malaria and Cholera, and state one barrier against each.',
        steps: [
          'Malaria vector = Sauro (Mosquito) → Barrier: Gidan sauro (treated bed net) & clearing stagnant gutters.',
          'Cholera carrier = Ƙuda (Housefly) → Barrier: Rufe abinci (covering food) & clean enclosed toilets.',
        ],
        answer: 'Malaria = Sauro (use Gidan sauro + clear drains); Cholera = Ƙuda (cover food + wash hands with soap).',
      },
    ],
    keyPoints: [
      '"Lafiya uwar jiki" (Health is body’s mother) and "Rigakafi ya fi magani" (Prevention beats cure).',
      'Wash hands with soap ("sabulu") before eating and after using "banɗaki" (toilet).',
      'Sauro = mosquito (Malaria = Zazzaɓin cizon sauro); Ƙuda = housefly.',
      'Aswaki is traditional chewing stick used for clean oral hygiene.',
      'Keep drains ("magudanar ruwa") clear of litter to prevent floods and mosquitoes.',
    ],
    topicSummary:
      'Tsafta da Lafiya unites clean personal habits, protected food/water, clear community drains, and preventive nets to keep Hausa families healthy and active.',
    practiceQuestions: [
      { question: 'What does "Rigakafi ya fi magani" mean?', options: ['Medicine tastes sweet', 'Prevention is better than cure', 'Water is hot', 'Night is long'], answer: 'Prevention is better than cure', explanation: 'Rigakafi = prevention; magani = medicine/cure.' },
      { question: 'Which Hausa word stands for "Mosquito"?', options: ['Ƙuda', 'Sauro', 'Bera', 'Zomo'], answer: 'Sauro', explanation: 'Sauro = mosquito; Ƙuda = housefly.' },
      { question: 'What is a "Gidan sauro"?', options: ['Kitchen stove', 'Mosquito bed net', 'Market stall', 'Mud fence'], answer: 'Mosquito bed net', explanation: 'Literally "mosquito house/shield"—protective bed net.' },
      { question: 'Which disease does "Amai da gudawa" describe?', options: ['Toothache', 'Vomiting and diarrhoea / Cholera', 'Broken leg', 'Eye pain'], answer: 'Vomiting and diarrhoea / Cholera', explanation: 'Amai = vomiting; gudawa = diarrhoea.' },
      { question: 'What is "Sabulu" used for?', options: ['Painting walls', 'Washing hands, body, and clothes cleanly', 'Seasoning soup', 'Writing letters'], answer: 'Washing hands, body, and clothes cleanly', explanation: 'Sabulu = soap.' },
      { question: 'Why must drains ("magudanar ruwa") stay clear of sachets and cans?', options: ['To hide water', 'Stagnant blocked drains cause floods and breed malaria mosquitoes', 'To attract flies', 'To cool roofs'], answer: 'Stagnant blocked drains cause floods and breed malaria mosquitoes', explanation: 'Flowing drains eliminate standing mosquito water.' },
    ],
  },
  {
    id: 'ng-hau-t3-s8',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'Third Term',
    order: 24,
    title: 'Third Term Hausa Exam Revision',
    summary:
      'Complete three-term Standard Boko Hausa mastery check: hooked letters (ɓ, ɗ, ƙ, ’y), numerals, noun gender ("ne/ce", "ya/ta"), tenses/negation ("za-/ba...ba"), Karin Magana, Tatsuniya, Wasiƙa, Insha’i, and WAEC/BECE drills.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Congratulations on completing all 24 chapters of Standard Hausa! Whether sitting BECE, WAEC, NECO, or class promotion papers, this comprehensive Term 1–3 audit brings hooked letters, gender agreement, tense framing, proverbs, letters, and cultural heritage together into one confident final tune-up.',
    definitions: [
      { term: 'Daidaiton Boko (Hooked Letters Check)', meaning: 'Final check verifying ɓ, ɗ, ƙ, ’y and zero native P, Q, V, X across every exam script.' },
      { term: 'Daidaiton Jinsi (Gender Agreement)', meaning: 'Matching Masc. ("ne/ya/-n/sabo") vs Fem. ("ce/ta/-r/sabuwa") cleanly—remembering "-a" masc. exceptions (gida, ruwa, wata, suna)!' },
      { term: 'Lokutan Aiki (Tense & Negation)', meaning: 'Verifying Past ("Ya/Ta"), Continuous ("Yana/Tana"), Future ("Zai/Za ta"), and enclosed Negation ("Bai ... ba").' },
      { term: 'Al’ada da Adabi (Culture & Literature)', meaning: 'Reviewing Gaisuwa, Tuwo/Miya, Babban Riga/Lalle, Sallah/Durbar, Gizo Tatsuniya, Karin Magana, and Sana’o’i ("Ma-" crafts).' },
      { term: 'Tsarin Rubutu (Letter & Essay Audit)', meaning: 'Verifying 1 vs 2 addresses, "ga watan" date, "Ni ne/Ni ce" closing, and coherent Insha’i connectors.' },
    ],
    formulas: [
      { label: 'Complete Three-Term Hausa Blueprint', expression: 'Term 1 (Boko Hooks, Greetings, Numbers, Gender, Verbs, Family, Body, Calendar) + Term 2 (Food, Dress, Market, Proverbs, Tatsuniya, Sallah, Letters, Reading) + Term 3 (Time/Seasons, Ethics, Translation, Insha’i, Crafts, Music/Games, Health)  =  A1 Mastery!', notes: 'Everything fits together systematically!' },
      { label: 'Final 5-Minute Exam Rescue Audit', expression: '1. Hooks (ɓ, ɗ, ƙ, ’y)  +  2. Gender (ne vs ce, sabon gida!)  +  3. "Ba ... ba" Closures  +  4. Formal 2-Address & Kanu Check!', notes: 'Spending five calm minutes on this audit rescues easy marks reliably!' },
    ],
    sections: [
      {
        heading: 'Ten-Point Rapid Revision Across All Three Terms',
        paragraphs: [
          '1. Alphabet: Four hooked consonants ɓ, ɗ, ƙ, ’y; no native P, Q, V, X. 2. Numbers: 1–10 (ɗaya..goma), 11–19 (goma sha...), 20–90 (ashirin..casa’in), 100 = ɗari, 1,000 = dubu. 3. Gender: Most "-a" nouns are Feminine ("ce / ta / -r") EXCEPT key masculines (gida, ruwa, wata, suna). 4. Tenses: Past (Na/Ya/Ta), Ongoing (Ina/Yana), Future (Zan/Zai/Za ta), Negative Past/Future ("Bai ... ba").',
          '5. Culture & Writing: 4 seasons (Damina, Kaka, Hunturu, Bazara); "Ina jin..." feelings; Ma- craftsmen (Maƙeri, Majemi, Marini, Manomi); Informal vs Formal Wasiƙa; 4 Insha’i essay forms ("Da farko", "Bugu da ƙari", "A ƙarshe").',
        ],
      },
      {
        heading: 'Integrated Revision Passage Walkthrough',
        paragraphs: [
          'Read carefully: "Da ƙarfe takwas na safe a ranar Asabar, Kabir ya tafi Kasuwar Kurmi tare da ƙanwarsa Halima. Sun sayi sabon littafi mai kyau da randa ɗaya mai sanyaya ruwa. A hanya, Halima ta taimaka wa wata tsohuwa ɗaukar kaya. Hakika, ‘Gaskiya da taimako su ne tushen mutunci’."',
          'Spot every skill working harmoniously: time ("ƙarfe takwas"), day ("Asabar"), kinship ("ƙanwarsa"), hooked letters ("ƙarfe, ƙanwarsa, ɗaya, ɗaukar"), gender ("sabon littafi", "Halima ta taimaka"), pottery craft ("randa"), and ethical proverb theme ("mutunci")!',
        ],
      },
    ],
    typesList: [
      { name: 'Harshe da Nahawu (Grammar)', description: 'Boko hooks, numerals, gender concord, verbs, translation.', example: 'Gida sabo ne vs Mota sabuwa ce.' },
      { name: 'Adabi da Al’ada (Lit & Culture)', description: 'Karin Magana, Tatsuniya (Gizo), Waƙa, Sallah/Durbar, Crafts.', example: 'Gaskiya ta fi kwabo; Kakaki; Dara.' },
      { name: 'Rubutu (Letters & Essays)', description: 'Informal/Formal Wasiƙa + 4 Insha’i styles.', example: 'Ni ce taku... + Sa hannu + Full Name.' },
    ],
    characteristics: [
      'Balanced command of Standard Boko orthography, spoken courtesy, and written rhetoric.',
      'Strict adherence to gender agreement across pronouns, adjectives, and "ne/ce".',
      'Seamless cultural literacy connecting Northern Nigerian geography, crafts, and ethics.',
      'Disciplined proofreading catching tiny missing hooks and negative "ba" frames.',
    ],
    advantages: [
      'Prepares students thoroughly for BECE, WAEC, NECO, and senior secondary assessments.',
      'Turns grammar patterns into intuitive reading and writing habits.',
      'Deepens cultural appreciation of Hausa literature and civic values.',
    ],
    disadvantages: [
      'Neglecting hooked consonants (ɓ, ɗ, ƙ, ’y) causes frequent needless spelling deductions.',
      'Cramming isolated lists without reading full passages slows comprehension speed.',
      'Forgetting gender of feminine vs masculine objects confuses pronouns ("ya" vs "ta").',
    ],
    table: {
      title: 'Grand Three-Term Hausa Revision Summary Matrix',
      headers: ['Term', 'Grammar & Language Core', 'Culture, Literature & Writing Core'],
      rows: [
        ['First Term', 'Boko hooks (ɓ, ɗ, ƙ, ’y), Ƙidaya (ɗari/dubu), Gender (ne/ce), Verbs (za-/ba...ba), Siffa', 'Gaisuwa (ka/ki/ku), Iyali (Kawu/Baffa/Ƙane), Jikin Mutum, 7 Days & 12 Months'],
        ['Second Term', 'Gender concord audit, Word spacing, Fahimtar Karatu comprehension', 'Tuwo/Miyar Kuka/Fura, Babban Riga/Zanna/Lalle, Kasuwa/Mudu, Karin Magana, Gizo Tatsuniya, Sallah/Durbar, Wasiƙa'],
        ['Third Term', 'Clock time (Ƙarfe da/saura), Fassara idioms ("Ina jin..."), Loanwords without P/Q/V/X', '4 Seasons (Damina–Bazara), Mutunci/Amana ethics, Insha’i essays, Ma- crafts, Kalangu/Dara/Kokowa, Tsafta health'],
      ],
    },
    diagram: {
      title: 'Exam-Hall Four-Step Quality Check',
      ascii:
        '  [1] Plan Format (1 vs 2 Addresses? Kanu? Insha’i Outline?)\n' +
        '          ▼\n' +
        '  [2] Draft Cleanly (Linkers + Gender Concord + Verbs)\n' +
        '          ▼\n' +
        '  [3] Enrich Naturally (1–2 Karin Magana + Native Compounds)\n' +
        '          ▼\n' +
        '  [4] Hunt Missing Hooks (ɓ, ɗ, ƙ, ’y) & Trailing "ba"',
      description: 'Four final quality checks guaranteeing polished exam scripts.',
    },
    workedExamples: [
      {
        problem: 'Detect and correct THREE errors in this revision sentence: "Zainab ya tafi asibiti da karfe hudu, amma bai ga likita."',
        steps: [
          '1. Zainab is Female → change "ya tafi" to "ta tafi" AND change "bai ga" to "ba ta ga".',
          '2. Missing hooks on "karfe" and "hudu" → "ƙarfe huɗu".',
          '3. Missing trailing "ba" on past negative → "...ba ta ga likita ba."',
        ],
        answer: 'Zainab ta tafi asibiti da ƙarfe huɗu, amma ba ta ga likita ba.',
      },
      {
        problem: 'Identify: (a) 1,000 in Hausa, (b) Blacksmith in Hausa, (c) The cool dusty Harmattan season.',
        steps: [
          '(a) 1,000 = Dubu (ɗaya).',
          '(b) Blacksmith = Maƙeri.',
          '(c) Cool dusty Harmattan = Hunturu.',
        ],
        answer: '(a) Dubu, (b) Maƙeri, (c) Hunturu.',
      },
    ],
    keyPoints: [
      'Four hooked consonants: ɓ, ɗ, ƙ, ’y; avoid P, Q, V, X in native words.',
      'Respect gender concord: Masc. (ne/ya/-n) vs Fem. (ce/ta/-r), noting gida/ruwa/wata/suna exceptions.',
      'Close negative past and future sentences with trailing "ba".',
      'Four seasons: Damina, Kaka, Hunturu, Bazara; Clock uses "Ƙarfe... da/saura...".',
      'Proofread hooks, gender, format, and spacing before handing in any exam paper.',
    ],
    topicSummary:
      'Complete three-term Standard Boko Hausa revision unites hooked orthography, gender concord, tense/negation mastery, translation, composition, and rich Northern cultural heritage.',
    practiceQuestions: [
      { question: 'Which four letters represent Hausa Masu Lanƙwasa (hooked/glottalized consonants)?', options: ['p, q, v, x', 'ɓ, ɗ, ƙ, ’y', 'c, j, y, z', 'sh, ts, kw, gw'], answer: 'ɓ, ɗ, ƙ, ’y', explanation: 'Those four are essential Standard Boko hooked consonants.' },
      { question: 'Which sentence is grammatically accurate for feminine "mota" (car)?', options: ['Mota sabo ne', 'Mota sabuwa ce', 'Mota ya zo', 'Motana mai kyau'], answer: 'Mota sabuwa ce', explanation: 'Feminine "mota" takes feminine "sabuwa" and copula "ce".' },
      { question: 'Translate "2,300" into Hausa.', options: ['ɗari biyu da talatin', 'dubu biyu da ɗari uku', 'ashirin da uku', 'goma sha uku'], answer: 'dubu biyu da ɗari uku', explanation: 'dubu biyu (2,000) + ɗari uku (300).' },
      { question: 'What is "Ina jin ƙishirwa" in English?', options: ['I am sleepy', 'I am thirsty', 'I am hungry', 'I am happy'], answer: 'I am thirsty', explanation: 'Ƙishirwa = thirst; Yunwa = hunger; Bacci = sleep.' },
      { question: 'Who is "Majemi" among traditional Hausa artisans?', options: ['Farmer', 'Leather tanner', 'Dyer', 'Potter'], answer: 'Leather tanner', explanation: 'Jima = leather tanning; Majemi = leather tanner.' },
      { question: 'Which sign-off closes a formal letter from a female student?', options: ['Ni ne naka, + First name', 'Ni ce taku cikin girmamawa, + Signature + Full name', 'Abokina + Surname', 'Kanu only'], answer: 'Ni ce taku cikin girmamawa, + Signature + Full name', explanation: 'Female formal writers use "Ni ce" plus signature and full name.' },
    ],
  },
];
