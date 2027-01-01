import type { ExtraSubjectTopic } from '../../types';

export const ARABIC_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-arabic-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'Third Term',
    order: 17,
    title: 'Simple Sentences & Translation',
    summary: 'Distinguishing Nominal Sentences (Jumlah Ismiyyah: Mubtada’ + Khabar) from Verbal Sentences (Jumlah Fi‘liyyah: Fi‘l + Fa‘il + Maf‘ul) and Word-Order Principles.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Step back and marvel at Arabic sentence architecture: unlike English, where virtually every sentence MUST start with a subject followed by an active verb ("The boy reads"), Arabic gives you TWO equally elegant sentence engines—the **Nominal Sentence (Jumlah Ismiyyah)** starting with a noun and needing ZERO verb for "is/are", and the **Verbal Sentence (Jumlah Fi‘liyyah)** launching straight into action!',
    definitions: [
      { term: 'Al-Jumlah al-Ismiyyah (الْجُمْلَةُ الْاِسْمِيَّة)', meaning: 'Nominal sentence beginning with a Noun or Pronoun—composed of Mubtada’ (Subject) + Khabar (Predicate), typically expressing timeless truth or states.' },
      { term: 'Al-Mubtada’ (الْمُبْتَدَأ — Topic/Subject)', meaning: 'The opening definite noun of a nominal sentence, ALWAYS Nominative (-u), e.g., الطَّقْسُ in الطَّقْسُ جَمِيلٌ.' },
      { term: 'Al-Khabar (الْخَبَر — Predicate)', meaning: 'The news/comment describing the Mubtada’, typically indefinite Nominative (-un), e.g., جَمِيلٌ ("is fine").' },
      { term: 'Al-Jumlah al-Fi‘liyyah (الْجُمْلَةُ الْفِعْلِيَّة)', meaning: 'Verbal sentence starting directly with a Verb (Fi‘l) + Doer (Fa‘il, Nominative -u) + optional Direct Object (Maf‘ul Bihi, Accusative -a).' },
      { term: 'Al-Fa‘il vs Al-Maf‘ul Bihi', meaning: 'Fa‘il = the person doing the action (ALWAYS Nominative -u); Maf‘ul Bihi = receiver of the action (ALWAYS Accusative -a)!' },
    ],
    formulas: [
      { label: 'Nominal Sentence Engine (No "Is/Are" Word Needed!)', expression: 'MUBTADA’ (Definite, -u)  +  KHABAR (Indefinite, -un)  =  "The X IS/ARE Y"  |  الْعِلْمُ نُورٌ', notes: 'Wait: Add لَيْسَ (laysa) or كَانَ (kana) later only for negative or past tense!' },
      { label: 'Verbal Sentence Engine (VSO — Action First)', expression: 'FI‘L (Verb)  +  FA‘IL (Subject, -u)  +  MAF‘UL BIHI (Object, -a)  |  قَرَأَ مُحَمَّدٌ الْكِتَابَ', notes: 'Because -u marks the doer and -a marks the receiver, meaning stays crystal clear!' },
    ],
    sections: [
      {
        heading: 'How Case Endings Act as Traffic Signals (-u vs -a)',
        paragraphs: [
          'In English, *"The dog bit the boy"* and *"The boy bit the dog"* depend 100% on word order! In Arabic **Jumlah Fi‘liyyah**, case vowels do the heavy lifting: the doer (**Fa‘il**) ALWAYS wears **Dammah (-u / -un)** while the receiver (**Maf‘ul Bihi**) ALWAYS wears **Fathah (-a / -an)**!',
          'Watch this magic: **سَأَلَ الطَّالِبُ الْمُعَلِّمَ** (*sa’ala t-talib**u** l-mu‘allim**a*** = "The student asked the teacher"). Even if a poet swaps their places for emphasis (**سَأَلَ الْمُعَلِّمَ الطَّالِبُ**), the endings **-a** and **-u** prove unmistakably that **الطَّالِبُ** asked and **الْمُعَلِّمَ** got asked!',
        ],
      },
      {
        heading: 'Converting Smoothly Between Nominal and Verbal Sentences',
        paragraphs: [
          'Any verbal sentence with a visible subject (**يَكْتُبُ أَحْمَدُ الدَّرْسَ** = Ahmad writes the lesson) transforms effortlessly into a nominal sentence simply by sliding the doer in front: **أَحْمَدُ يَكْتُبُ الدَّرْسَ** (*Ahmad [Mubtada’] is writing the lesson [verbal Khabar]*).',
          'Careful on plural subjects! When the verb leads FIRST (**حَضَرَ الطُّلَّابُ** = The students attended), keep the verb **singular**. As soon as the plural subject jumps FIRST (**الطُّلَّابُ حَضَرُوا**), the trailing verb MUST become **plural** to match!',
        ],
      },
    ],
    typesList: [
      { name: 'Nominal with Single-Word Khabar', description: 'Noun + Indefinite Adjective/Noun.', example: 'السَّمَاءُ صَافِيَةٌ (The sky is clear).' },
      { name: 'Nominal with Prepositional Khabar', description: 'Noun + Preposition Phrase ("is in / on / at").', example: 'الْمُدِيرُ فِي الْمَكْتَبِ (The principal is in the office).' },
      { name: 'Verbal Sentence (VSO)', description: 'Verb + Subject (-u) + Object (-a).', example: 'فَتَحَتْ زَيْنَبُ النَّافِذَةَ (Zaynab opened the window).' },
    ],
    characteristics: [
      'Present-tense affirmative nominal sentences NEVER insert a verb for "is / am / are".',
      'Mubtada’ is normally definite; Khabar is normally indefinite (in single-word predicates).',
      'Fa‘il (doer) ALWAYS takes Nominative (-u/-un); Maf‘ul Bihi (object) ALWAYS takes Accusative (-a/-an).',
      'Moving a plural subject BEFORE the verb forces the verb to take plural agreement (-وا / -ونَ).',
    ],
    advantages: [
      'Two complementary sentence frames let writers vary prose rhythm naturally.',
      'Nominative (-u) vs Accusative (-a) vowel endings eliminate subject/object confusion.',
      'Prepositional predicates make describing location ("is at home") instantaneous.',
    ],
    disadvantages: [
      'Translating "is" word-for-word as *يَكُونُ* in simple present Arabic sentences sounds stiff and unnatural.',
      'Mixing up plural verb rules when swapping from VSO (يَدْخُلُ الطُّلَّابُ) to SVO (الطُّلَّابُ يَدْخُلُونَ).',
      'Putting double Dammah on BOTH words of a nominal phrase when the first needs Al- (e.g., *طَالِبٌ نَاجِحٌ* means "a successful student", NOT "The student is successful").',
    ],
    table: {
      title: 'Nominal vs Verbal Sentence Diagnostic Comparison',
      headers: ['Feature', 'Nominal (الْاِسْمِيَّة)', 'Verbal (الْفِعْلِيَّة)'],
      rows: [
        ['Opens With', 'Noun or Pronoun (Mubtada’)', 'Verb (Fi‘l)'],
        ['Core Pillars', 'Mubtada’ + Khabar', 'Fi‘l + Fa‘il (+ Maf‘ul Bihi)'],
        ['Present "Is/Are"?', 'Implied automatically (zero word!)', 'Action verb expresses tense'],
        ['Plural Subject Rule', 'Trailing verb becomes plural (الطُّلَّابُ ذَهَبُوا)', 'Leading verb stays singular (ذَهَبَ الطُّلَّابُ)'],
        ['Example', 'اللّٰهُ رَحِيمٌ (God is Merciful)', 'خَلَقَ اللّٰهُ السَّمَاءَ (God created the sky)'],
      ],
    },
    diagram: {
      title: 'Case-Marker Compass in a Verbal Clause',
      ascii:
        '   [ كَتَبَ ]       [ الطَّالِبُ ]        [ الْوَاجِبَ ]\n' +
        '    Verb (V)        Fa‘il (-u)         Maf‘ul (-a)\n' +
        '    "wrote"        "the student"      "the homework"',
      description: 'Dammah (-u) identifies WHO acted; Fathah (-a) identifies WHAT received the action.',
    },
    workedExamples: [
      {
        problem: 'Identify sentence type (Nominal vs Verbal) and point out Mubtada’/Khabar or Fi‘l/Fa‘il/Maf‘ul: (a) النَّظَافَةُ مِنَ الْإِيمَانِ ; (b) يَزْرَعُ الْفَلَّاحُ الْأَرْضَ.',
        steps: [
          '(a) Begins with noun النَّظَافَةُ -> Nominal Sentence. Mubtada’ = النَّظَافَةُ ("cleanliness"); Khabar = prepositional phrase مِنَ الْإِيمَانِ ("is part of faith").',
          '(b) Begins with verb يَزْرَعُ -> Verbal Sentence. Fi‘l = يَزْرَعُ ("farms"); Fa‘il = الْفَلَّاحُ (-u, "the farmer"); Maf‘ul Bihi = الْأَرْضَ (-a, "the land").',
        ],
        answer: '(a) Nominal (Mubtada’ + prepositional Khabar); (b) Verbal (Fi‘l + Fa‘il + Maf‘ul Bihi).',
      },
      {
        problem: 'Convert the Verbal sentence يَحْفَظُ التَّلَامِيذُ الدَّرْسَ ("The pupils memorize the lesson") into a Nominal sentence.',
        steps: [
          '1. Move plural subject التَّلَامِيذُ to the front as Mubtada’.',
          '2. Pluralize the following verb so it matches التَّلَامِيذُ -> يَحْفَظُونَ.',
        ],
        answer: 'التَّلَامِيذُ يَحْفَظُونَ الدَّرْسَ.',
      },
    ],
    keyPoints: [
      'Nominal sentences (Ismiyyah) open with a Noun/Pronoun (Mubtada’) + Predicate (Khabar) and omit "is/are".',
      'Verbal sentences (Fi‘liyyah) open with a Verb (Fi‘l) + Nominative Doer (Fa‘il, -u) + Accusative Object (Maf‘ul, -a).',
      'Leading verbs before explicit plural nouns remain singular; verbs placed AFTER plural nouns become plural.',
      'Prepositional phrases commonly serve as crisp Khabar ("الْقَلَمُ عَلَى الطَّاوِلَةِ").',
      'Check case vowels (-u vs -a) carefully before translating Arabic clauses.',
    ],
    topicSummary:
      'Understanding Nominal (Mubtada’ + Khabar) and Verbal (Fi‘l + Fa‘il + Maf‘ul) sentence patterns unlocks fluent reading comprehension and accurate English-to-Arabic sentence construction.',
    practiceQuestions: [
      { question: 'Name the two pillars of an Arabic Nominal Sentence (Jumlah Ismiyyah).', answer: 'Al-Mubtada’ (Subject) and Al-Khabar (Predicate).', explanation: 'Usually Nominative.' },
      { question: 'Why is there no word for "is" in أَبِي طَبِيبٌ ("My father is a doctor")?', answer: 'Arabic affirmative present-tense nominal sentences express "is/are" automatically without any linking verb.', explanation: 'Khabar supplies predication.' },
      { question: 'Identify the grammatical role and ending vowel of التُّفَّاحَةَ in أَكَلَ الطِّفْلُ التُّفَّاحَةَ.', answer: 'Maf‘ul Bihi (Direct Object), taking Accusative Fathah (-a).', explanation: 'Receiver of the eating action.' },
      { question: 'Convert into a Verbal sentence: الْمُعَلِّمُونَ يَشْرَحُونَ الدَّرْسَ.', answer: 'يَشْرَحُ الْمُعَلِّمُونَ الدَّرْسَ.', explanation: 'Verb returns to singular when moved first.' },
      { question: 'Translate accurately: الْكِتَابُ مُفِيدٌ جِدًّا.', answer: 'The book is very useful.', explanation: 'Definite Mubtada’ + Indefinite Khabar.' },
      { question: 'Spot the error and fix it: شَرِبَ الْوَلَدَ الْمَاءُ.', answer: 'شَرِبَ الْوَلَدُ الْمَاءَ.', explanation: 'The boy (-u) drank the water (-a), not vice versa!' },
    ],
  },
  {
    id: 'sss-arabic-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'Third Term',
    order: 18,
    title: 'Time, Days & Islamic Months',
    summary: 'Telling the Clock Time with Ordinal Numbers, Seven Days of the Week (Al-Ahad to As-Sabt), Gregorian vs Hijri Lunar Calendar Months, and Date Formats.',
    readMinutes: 16,
    notes: [],
    introduction:
      'From announcing the exact hour of morning assembly (**السَّاعَةُ السَّابِعَةُ وَالنِّصْفُ**) to recording dates cleanly on Islamic and civic letters (**يَوْمُ الْجُمُعَةِ، رَمَضَانُ ١٤٤٨ هـ**), mastering **Time, Days, and Months** equips Arabic learners for daily conversation, journalism, and West African historical scholarship alike!',
    definitions: [
      { term: 'As-Sa‘ah (السَّاعَة — Hour / Clock)', meaning: 'Arabic expression for clock time, ALWAYS using FEMININE ORDINAL numbers (الْوَاحِدَة 1st, الثَّانِيَة 2nd, etc.) to agree with feminine السَّاعَة!' },
      { term: 'Wa / Illa (وَ = Past / إِلَّا = To)', meaning: 'Time connectors: السَّاعَةُ الثَّالِثَةُ وَالنِّصْفُ ("3 plus half" = 3:30); السَّاعَةُ الرَّابِعَةُ إِلَّا الرُّبْعَ ("4 minus quarter" = 3:45)!' },
      { term: 'Sabahan / Masa’an (صَبَاحًا / مَسَاءً)', meaning: 'Adverbs marking A.M. (صَبَاحًا morning / ظُهْرًا noon) and P.M. (عَصْرًا afternoon / مَسَاءً evening / لَيْلًا night).' },
      { term: 'At-Taqwim al-Hijri (التَّقْوِيمُ الْهِجْرِي)', meaning: '12-month lunar Islamic calendar starting with Muharram (مُحَرَّم) and anchored at 622 CE Hijrah (marked by abbreviation **هـ**).' },
      { term: 'At-Taqwim al-Miladi (التَّقْوِيمُ الْمِيلَادِي)', meaning: '12-month solar Gregorian calendar (يَنَايِر January through دِيسَمْبِر December, marked **م**).' },
    ],
    formulas: [
      { label: 'Clock-Telling Pattern ("It is ...")', expression: 'السَّاعَةُ [Feminine Ordinal 1st–12th]  +  (وَ النِّصْفُ :30 / الرُّبْعُ :15 / الثُّلُثُ :20)  +  [صَبَاحًا / مَسَاءً]', notes: 'Watch Hour 1: السَّاعَةُ الْوَاحِدَةُ ("The First Hour" = 1:00 — NOT *الْأُولَى* for clock time!).' },
      { label: 'Seven Days Numerical Clue (Sunday = Day 1!)', expression: 'الْأَحَد (Sun=1) -> الْإِثْنَيْن (Mon=2) -> الثُّلَاثَاء (Tue=3) -> الْأَرْبِعَاء (Wed=4) -> الْخَمِيس (Thu=5) -> الْجُمُعَة (Fri=Congregation!) -> السَّبْت (Sat=Sabbath)', notes: 'Days 1–5 literally count "The First, Second, Third, Fourth, Fifth"!' },
    ],
    sections: [
      {
        heading: 'How Days & Clocks Follow Clean Numerical Logic',
        paragraphs: [
          'Arabic makes memorizing days of the week wonderfully painless because Sunday through Thursday follow numbers 1 to 5: **يَوْمُ الْأَحَد** (Sunday = day 1), **يَوْمُ الْإِثْنَيْن** (Monday = day 2), **يَوْمُ الثُّلَاثَاء** (Tuesday = day 3), **يَوْمُ الْأَرْبِعَاء** (Wednesday = day 4), **يَوْمُ الْخَمِيس** (Thursday = day 5)! Only Friday (**الْجُمُعَة** = gathering day) and Saturday (**السَّبْت** = rest) break away from counting.',
          'To ask **"What time is it?"**, say **كَمِ السَّاعَةُ الْآنَ؟** (*Kami s-sa‘atu l-an?*). Answer using **السَّاعَةُ** + **feminine ordinal**: **السَّاعَةُ الثَّامِنَةُ تَمَامًا** (8:00 sharp), **السَّاعَةُ الْعَاشِرَةُ وَالرُّبْعُ** (10:15 — "ten and a quarter"), **السَّاعَةُ الثَّانِيَةَ عَشْرَةَ وَالنِّصْفُ** (12:30), or **السَّاعَةُ السَّادِسَةُ إِلَّا الرُّبْعَ** (5:45 — "six minus a quarter")!',
        ],
      },
      {
        heading: 'The Twelve Hijri Months & Dual-Dating Culture',
        paragraphs: [
          'Across Nigerian Arabic schools, Islamic courts, and classical manuscripts, dates appear in the **Hijri (Lunar)** cycle (**مُحَرَّم، صَفَر، رَبِيعُ الْأَوَّل، رَبِيعُ الثَّانِي، جُمَادَى الْأُولَى، جُمَادَى الثَّانِيَة، رَجَب، شَعْبَان، رَمَضَان، شَوَّال، ذُو الْقَعْدَة، ذُو الْحِجَّة**). Highlight key months: **Ramadan** (9th — fasting), **Shawwal** (10th — Eid al-Fitr), and **Dhul-Hijjah** (12th — Hajj & Eid al-Adha).',
          'Modern newspapers and school timetables pair BOTH dates cleanly side by side, using **هـ** (for Hijri) and **م** (for Miladi / Gregorian: **يَنَايِر، فَبْرَايِر، مَارِس، أَبْرِيل، مَايُو، يُونْيُو، يُولْيُو، أَغُسْطُس، سِبْتَمْبِر، أُكْتُوبَر، نُوفَمْبِر، دِيسَمْبِر**).',
        ],
      },
    ],
    typesList: [
      { name: 'Clock Fractions', description: 'النِّصْف (half = 30m), الرُّبْع (quarter = 15m), الثُّلُث (third = 20m), تَمَامًا (o’clock sharp).', example: 'التَّاسِعَةُ وَالنِّصْفُ صَبَاحًا (9:30 A.M.).' },
      { name: 'Days of the Week', description: 'Al-Ahad through As-Sabt, often preceded by يَوْم (Day of) in Accusative (-a) meaning "ON Friday".', example: 'أَسْتَرِيحُ يَوْمَ السَّبْتِ (I rest on Saturday).' },
      { name: 'Hijri Months (12 Lunar Months)', description: 'Muharram (1st) through Dhul-Hijjah (12th), ~354 days per lunar year.', example: 'شَهْرُ رَمَضَانَ (The month of Ramadan).' },
    ],
    characteristics: [
      'Clock hours ALWAYS use feminine ordinals (السَّاعَةُ السَّابِعَةُ = 7:00), never cardinal numbers (*سَبْعَة*).',
      'Minutes past the hour use وَ ("and"); minutes before the next hour use إِلَّا ("except/minus").',
      'Saying "ON Sunday / ON Monday" places يَوْمَ in Accusative (-a) without needing فِي!',
      'Hijri lunar years are roughly 11 days shorter than Gregorian solar years, so Ramadan shifts gradually across seasons.',
    ],
    advantages: [
      'Numerical day names (Sunday = 1 to Thursday = 5) cut memory load by over 70%.',
      'Dual familiarity with Hijri and Gregorian calendars lets learners read both traditional chronicles and modern news.',
      'Time adverbs (صَبَاحًا / مَسَاءً / لَيْلًا) stay cleanly invariable with trailing -an.',
    ],
    disadvantages: [
      'Using cardinal numbers (*السَّاعَةُ خَمْسَةٌ*) instead of ordinals (**السَّاعَةُ الْخَامِسَةُ**) is an easy mistake.',
      'Translating "quarter to five" literally without raising the hour ("five minus a quarter" = الْخَامِسَةُ إِلَّا الرُّبْعَ -> 4:45!).',
      'Mixing up similar month pairs: Rabī‘ al-Awwal vs Rabī‘ ath-Thānī, Jumādā al-Ūlā vs Jumādā ath-Thāniyah.',
    ],
    table: {
      title: 'Quick Reference: Days of the Week & Key Clock Times',
      headers: ['Day / Clock', 'Arabic Expression', 'Pronunciation / Meaning'],
      rows: [
        ['Sunday / Monday', 'يَوْمُ الْأَحَدِ / يَوْمُ الْإِثْنَيْنِ', 'Yawm al-Ahad (1) / al-Ithnayn (2)'],
        ['Tuesday / Wednesday', 'يَوْمُ الثُّلَاثَاءِ / يَوْمُ الْأَرْبِعَاءِ', 'Yawm ath-Thulatha’ (3) / al-Arbi‘a’ (4)'],
        ['Thursday / Friday / Sat', 'الْخَمِيسُ / الْجُمُعَةُ / السَّبْتُ', 'Al-Khamis (5) / Al-Jumu‘ah / As-Sabt'],
        ['7:00 A.M. sharp', 'السَّاعَةُ السَّابِعَةُ صَبَاحًا', '7 o’clock in the morning'],
        ['2:15 P.M.', 'السَّاعَةُ الثَّانِيَةُ وَالرُّبْعُ مَسَاءً', '2 and a quarter P.M.'],
        ['4:45 (Quarter to 5)', 'السَّاعَةُ الْخَامِسَةُ إِلَّا الرُّبْعَ', '5 minus a quarter (4:45)'],
      ],
    },
    diagram: {
      title: 'Arabic Clock Face Fractions Diagram',
      ascii:
        '            12 (تَمَامًا - O’clock)\n' +
        '       11       |       1\n' +
        '  10 (إِلَّا الثُّلُث)  |   (وَالْعَشْر) 2\n' +
        '  9  (إِلَّا الرُّبْع) ─┼─  (وَالرُّبْع) 3\n' +
        '   8             |       4 (وَالثُّلُث)\n' +
        '       7        |       5\n' +
        '             6 (وَالنِّصْف)',
      description: 'Right half adds fractions with وَ (and); left half subtracts from the upcoming hour with إِلَّا (to/minus).',
    },
    workedExamples: [
      {
        problem: 'Read and write these two times cleanly in Arabic words: (a) 8:30 A.M.; (b) 10:45 P.M.',
        steps: [
          '(a) 8th feminine ordinal = الثَّامِنَةُ + half = وَالنِّصْفُ + A.M. = صَبَاحًا.',
          '(b) 10:45 = "quarter to 11" -> 11th feminine ordinal = الْحَادِيَةَ عَشْرَةَ + minus quarter = إِلَّا الرُّبْعَ + P.M. = لَيْلًا / مَسَاءً.',
        ],
        answer: '(a) السَّاعَةُ الثَّامِنَةُ وَالنِّصْفُ صَبَاحًا ; (b) السَّاعَةُ الْحَادِيَةَ عَشْرَةَ إِلَّا الرُّبْعَ مَسَاءً.',
      },
      {
        problem: 'Identify the 1st, 9th, and 12th months of the Islamic Hijri calendar.',
        steps: [
          '1st Month (New Year begins): مُحَرَّم (Muharram).',
          '9th Month (Fasting): رَمَضَان (Ramadan).',
          '12th Month (Pilgrimage & Eid al-Adha): ذُو الْحِجَّة (Dhul-Hijjah).',
        ],
        answer: '1st: Muharram; 9th: Ramadan; 12th: Dhul-Hijjah.',
      },
    ],
    keyPoints: [
      'Always use feminine ordinal numbers (الْوَاحِدَةُ to الثَّانِيَةَ عَشْرَةَ) when stating clock hours.',
      'Use وَ ("and") for minutes past the hour and إِلَّا ("minus") for minutes before the next hour.',
      'Days Sunday–Thursday mirror Arabic numbers 1 through 5 (الأحد -> الخميس).',
      'Hijri dates mark 12 lunar months ending in هـ; Gregorian dates mark 12 solar months ending in م.',
      'Specify time of day cleanly using صَبَاحًا (A.M.), ظُهْرًا (noon), عَصْرًا (afternoon), مَسَاءً (evening).',
    ],
    topicSummary:
      'Arabic tells clock time smoothly using feminine ordinals with fractions, organizes weekdays numerically from Sunday, and preserves dual Hijri lunar and Gregorian solar calendars.',
    practiceQuestions: [
      { question: 'How do you ask politely in Arabic: "What time is it now?"', answer: 'كَمِ السَّاعَةُ الْآنَ؟', explanation: 'Kam as-sa‘ah al-an.' },
      { question: 'Write 6:15 A.M. in full Arabic words.', answer: 'السَّاعَةُ السَّادِسَةُ وَالرُّبْعُ صَبَاحًا.', explanation: '6th feminine ordinal + quarter + morning.' },
      { question: 'Translate into English: أَزُورُ جَدَّتِي يَوْمَ الْخَمِيسِ.', answer: 'I visit my grandmother on Thursday.', explanation: 'Al-Khamis = day 5 (Thursday).' },
      { question: 'What clock time does السَّاعَةُ التَّاسِعَةُ إِلَّا الرُّبْعَ mean?', answer: '8:45 (quarter to nine).', explanation: 'Nine minus a quarter.' },
      { question: 'Which month precedes رَمَضَانَ and which month immediately follows it?', answer: 'شَعْبَانُ precedes it (8th); شَوَّالُ follows it (10th).', explanation: 'Core Hijri sequence.' },
      { question: 'What do the date abbreviations "هـ" and "م" stand for after Arabic years?', answer: 'هـ = Hijri (هِجْرِيّ); م = Miladi / Gregorian (مِيلَادِيّ).', explanation: 'Used across official letters and newspapers.' },
    ],
  },
  {
    id: 'sss-arabic-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'Third Term',
    order: 19,
    title: 'Market, Travel & Food Expressions',
    summary: 'Practical Conversational Arabic Dialogues for Bargaining at the Market (As-Suq), Buying Travel Tickets, and Ordering Traditional Meals & Drinks Politely.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Real language fluency shines outside silent worksheets—when greeting a vendor at Kano or Cairo market (**السُّوق**), asking *"How much does this cost?"* (**بِكَمْ هَذَا؟**), confirming bus or airport departure gates (**السَّفَر**), or welcoming guests gracefully at a dining table (**الطَّعَام وَالشَّرَاب**)!',
    definitions: [
      { term: 'Bikam Hadha? (بِكَمْ هَذَا؟)', meaning: '"How much is this?"—the universal Arabic market inquiry combining بِـ (for) + كَمْ (how much).' },
      { term: 'Al-Bā’i‘ vs Al-Mushtarī (الْبَائِع vs الْمُشْتَرِي)', meaning: 'The Seller/Shopkeeper vs the Buyer/Customer inside commercial dialogue.' },
      { term: 'Al-Matār & Al-Mahattah (الْمَطَار / الْمَحَطَّة)', meaning: 'The Airport vs Bus/Train Station—essential travel hubs accompanied by تَذْكِرَة (ticket) and جَوَاز السَّفَر (passport).' },
      { term: 'Min Fadlika / Law Samaht (مِنْ فَضْلِكَ / لَوْ سَمَحْتَ)', meaning: 'Courteous phrases meaning "Please / Excuse me" (adding -كِ when speaking politely to a female!).' },
      { term: 'Bil-Hana’ wash-Shifa’ / Saha (بِالْهَنَاءِ وَالشِّفَاء)', meaning: 'Warm hospitality blessing meaning "Bon appétit / Enjoy your meal in health!"' },
    ],
    formulas: [
      { label: 'Essential Buying & Price Dialogue Pattern', expression: 'مَاذَا تُرِيدُ؟ (What do you want?)  ─▶  أُرِيدُ كِيلُو بُرْتُقَالٍ  ─▶  بِكَمِ الْكِيلُو؟  ─▶  غَالٍ قَلِيلًا، خَفِّضِ السِّعْرَ!', notes: 'Politely noting "It’s a bit pricey, lower the price!" unlocks authentic friendly bargaining!' },
      { label: 'Ordering Meals & Paying Politely', expression: 'أُرِيدُ [Dish] مِنْ فَضْلِكَ  +  كَمِ الْحِسَابُ؟ (How much is the bill?)  +  تَفَضَّلْ! (Here you go!)', notes: 'Always greet first with السَّلَامُ عَلَيْكُمْ before starting requests!' },
    ],
    sections: [
      {
        heading: 'Navigating the Market (فِي السُّوقِ)',
        paragraphs: [
          'Every successful market chat starts courteously: **السَّلَامُ عَلَيْكُمْ** (*Peace be upon you*) -> **وَعَلَيْكُمُ السَّلَامُ، أَهْلًا وَسَهْلًا!** (*Welcome!*). Express what you want smoothly using **أُرِيدُ ...** ("I want ...") or **هَلْ عِنْدَكَ ...؟** ("Do you have ...?"): **هَلْ عِنْدَكَ أَرُزٌّ وَتَمْرٌ؟** (*Do you have rice and dates?*).',
          'Check price clearly: **بِكَمْ هَذَا الْكِتَابُ؟** (*How much is this book?*). Notice practical reactions: **رَخِيصٌ!** (*Cheap/affordable!*), **غَالٍ جِدًّا!** (*Very expensive!*), **هَلْ هُنَاكَ تَخْفِيضٌ؟** (*Is there a discount?*), **تَفَضَّلِ النُّقُودَ!** (*Here is the money!*).',
        ],
      },
      {
        heading: 'Travel Essentials & Dining Hospitality',
        paragraphs: [
          'At **الْمَطَار** (airport) or **مَحَطَّةِ الْحَافِلَات** (bus park), stay fluent with key travel phrases: **أَيْنَ مَكْتَبُ التَّذَاكِرِ؟** (*Where is the ticket office?*), **أُرِيدُ تَذْكِرَةَ ذَهَابٍ وَإِيَابٍ** (*I want a round-trip ticket*), **مَتَى تُقْلِعُ الطَّائِرَةُ؟** (*When does the plane take off?*), and **أَيْنَ حَقِيبَتِي؟** (*Where is my luggage?*).',
          'At **الْمَطْعَم** (restaurant), order staples cleanly: **لَحْمٌ مَشْوِيٌّ** (grilled meat), **دَجَاجٌ** (chicken), **سَمَكٌ** (fish), **خُبْزٌ** (bread), **مَاءٌ بَارِدٌ** (cold water), **عَصِيرُ الْمَانْجُو** (mango juice), **شَايٌ بِالنَّعْنَاعِ** (mint tea), and finish gracefully with **شُكْرًا جَزِيلًا!** (*Thank you very much!*).',
        ],
      },
    ],
    typesList: [
      { name: 'Market Phrases (فِي السُّوقِ)', description: 'Asking availability, prices, weights, and discounts.', example: 'بِكَمِ الطَّمَاطِمُ؟ / نَعَمْ، طَازَجٌ جِدًّا (Yes, very fresh!).' },
      { name: 'Travel Vocabulary (فِي السَّفَرِ)', description: 'Tickets, destinations, departure times, and passports.', example: 'مَتَى تَصِلُ الْحَافِلَةُ إِلَى أَبُوجَا؟ (When does the bus reach Abuja?).' },
      { name: 'Food & Hospitality (الطَّعَامُ)', description: 'Menu orders, tastes (حُلْو sweet, مَالِح salty, حَارّ spicy), and bills.', example: 'الطَّعَامُ لَذِيذٌ جِدًّا! (The food is very delicious!).' },
    ],
    characteristics: [
      'Arabic conversations open warmly with religious/peace greetings before stating business.',
      'Customer politeness pairs **مِنْ فَضْلِكَ / مِن فَضْلِكِ** with **تَفَضَّلْ / تَفَضَّلِي** ("Please go ahead / Here you go").',
      'Singular noun **أُرِيدُ** (*I want*) takes direct object Accusative (-a / -an): **أُرِيدُ قَهْوَةً**.',
      'Modern transport nouns (طَائِرَة plane, قِطَار train, حَافِلَة bus, جَوَاز سَفَر passport) follow neat classical root patterns.',
    ],
    advantages: [
      'High-frequency phrases yield immediate marks in Arabic Oral & Dialogue Composition exams.',
      'Useful across Nigerian Arabic communities and international travel in Egypt, Morocco, UAE, or Saudi Arabia.',
      'Reinforces everyday accusative and question-particle patterns naturally.',
    ],
    disadvantages: [
      'Using **أُرِيدُ** abruptly without **مِنْ فَضْلِكَ** can sound overly blunt in polite service interactions.',
      'Confusing **تَذْكِرَة ذَهَابٍ فَقَطْ** (one-way ticket) with **ذَهَابٍ وَإِيَابٍ** (return/round-trip ticket).',
      'Regional spoken dialects alter words like *"How much?"* slightly, though Standard Arabic **بِكَمْ هَذَا؟** is universally understood!',
    ],
    table: {
      title: 'Quick Survival Phrases: Market, Travel & Dining',
      headers: ['Situation', 'Arabic Expression', 'English Meaning'],
      rows: [
        ['Market', 'بِكَمْ هَذَا الْقَمِيصُ مِنْ فَضْلِكَ؟', 'How much is this shirt, please?'],
        ['Market', 'هَذَا غَالٍ، هَلْ يُمْكِنُ التَّخْفِيضُ؟', 'This is expensive; can you reduce it?'],
        ['Travel', 'أُرِيدُ تَذْكِرَةً إِلَى كَانُو ذَهَابًا وَإِيَابًا.', 'I want a return ticket to Kano.'],
        ['Travel', 'أَيْنَ جَوَازُ السَّفَرِ وَالْبِطَاقَةُ؟', 'Where is the passport and boarding pass?'],
        ['Food', 'أُرِيدُ سَمَكًا وَأَرُزًّا وَمَاءً بَارِدًا.', 'I want fish, rice, and cold water.'],
        ['Payment', 'كَمِ الْحِسَابُ يَا أَخِي؟ تَفَضَّلْ!', 'How much is the bill, brother? Here you go!'],
      ],
    },
    diagram: {
      title: 'Four-Step Polite Transaction Flow',
      ascii:
        '  1. GREET   : السَّلَامُ عَلَيْكُمْ، كَيْفَ حَالُكَ؟\n' +
        '  2. REQUEST : أُرِيدُ ... مِنْ فَضْلِكَ / هَلْ عِنْدَكَ ...؟\n' +
        '  3. CHECK   : بِكَمْ هَذَا؟ / مَتَى الْمَوْعِدُ؟\n' +
        '  4. CLOSE   : تَفَضَّلْ، شُكْرًا جَزِيلًا، مَعَ السَّلَامَةِ!',
      description: 'Courteous 4-stage conversational cycle works smoothly across shops, stations, and cafes.',
    },
    workedExamples: [
      {
        problem: 'Complete this short restaurant dialogue cleanly in Arabic:\nWaiter: مَاذَا تَطْلُبُ يَا سَيِّدِي؟ ("What would you like to order, sir?")\nCustomer: [Order grilled chicken, bread, and orange juice politely.]\nWaiter: تَفَضَّلْ، بِالْهَنَاءِ وَالشِّفَاءِ!',
        steps: [
          '1. Grilled chicken = دَجَاجًا مَشْوِيًّا; bread = خُبْزًا; orange juice = عَصِيرَ بُرْتُقَالٍ.',
          '2. Add أُرِيدُ ("I want") + مِنْ فَضْلِكَ ("please").',
        ],
        answer: 'أُرِيدُ دَجَاجًا مَشْوِيًّا وَخُبْزًا وَعَصِيرَ بُرْتُقَالٍ، مِنْ فَضْلِكَ.',
      },
      {
        problem: 'Translate into clear travel Arabic: "Where is the airport, and when does the flight depart?"',
        steps: [
          '1. "Where is the airport?" = أَيْنَ الْمَطَارُ؟',
          '2. "and when does the plane/flight depart?" = وَمَتَى تُقْلِعُ الطَّائِرَةُ (or الرِّحْلَةُ)؟',
        ],
        answer: 'أَيْنَ الْمَطَارُ، وَمَتَى تُقْلِعُ الرِّحْلَةُ؟',
      },
    ],
    keyPoints: [
      'Always open dialogues with السَّلَامُ عَلَيْكُمْ and close with شُكْرًا جَزِيلًا / مَعَ السَّلَامَةِ.',
      'بِكَمْ هَذَا؟ asks the price of any item cleanly; رَخِيص (cheap) vs غَالٍ (expensive).',
      'Direct objects requested after أُرِيدُ ("I want") carry Accusative endings (-an / -a).',
      'Key travel terms: مَطَار (airport), مَحَطَّة (station), تَذْكِرَة (ticket), جَوَاز سَفَر (passport), حَقِيبَة (suitcase).',
      'Dining courtesy pairs مِنْ فَضْلِكَ (please), تَفَضَّلْ (here you go), and الْحِسَابُ (the bill).',
    ],
    topicSummary:
      'Conversational mastery across market stalls, travel hubs, and restaurants blends clear Accusative vocabulary with courteous Arabic greetings and price/time inquiries.',
    practiceQuestions: [
      { question: 'What is the Arabic question for "How much is the bill?" at a restaurant?', answer: 'كَمِ الْحِسَابُ؟', explanation: 'Al-Hisab = bill/account.' },
      { question: 'Translate: أَيْنَ مَكْتَبُ حَجْزِ التَّذَاكِرِ؟', answer: 'Where is the ticket booking office?', explanation: 'Hajz = reservation; tadhkirah = ticket.' },
      { question: 'Give the Arabic antonyms for "cheap" and "delicious".', answer: 'Cheap = رَخِيصٌ (antonym غَالٍ expensive); Delicious = لَذِيذٌ (antonym سَيِّئٌ / غَيْرُ طَيِّبٍ).', explanation: 'Practical adjectives.' },
      { question: 'What does جَوَازُ السَّفَرِ mean?', answer: 'Passport (literally "permit of travel").', explanation: 'Essential airport term.' },
      { question: 'Translate into Arabic: "Please, give me a glass of cold water."', answer: 'مِنْ فَضْلِكَ، أَعْطِنِي كُوبَ مَاءٍ بَارِدٍ.', explanation: 'كُوبَ مَاءٍ forms an Idafah.' },
      { question: 'How should a polite customer say "Thank you very much" to a female shopkeeper?', answer: 'شُكْرًا جَزِيلًا يَا أُخْتِي (or يَا سَيِّدَتِي)!', explanation: 'Matches addressee respectfully.' },
    ],
  },
  {
    id: 'sss-arabic-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'Third Term',
    order: 20,
    title: 'Arabic Composition (Short Essays)',
    summary: 'Three-Part Structure of Al-Insha’ (Introduction, Body, Conclusion), Cohesive Linking Words (Adawat ar-Rabt), Punctuation, and a Complete Model Essay on "My School".',
    readMinutes: 17,
    notes: [],
    introduction:
      'Writing your very own Arabic essay (**Al-Insha’**) feels thrilling once you follow a reliable blueprint! Top WAEC and NECO candidates do NOT dump loose disconnected lines—they sculpt a clear **Muqaddimah (Introduction)**, develop two neat **‘Ard (Body)** paragraphs using natural connectors like **وَبِالْإِضَافَةِ إِلَى ذَلِكَ** (*in addition*), and seal everything with a warm **Khatimah (Conclusion)**!',
    definitions: [
      { term: 'Al-Insha’ (الْإِنْشَاء — Composition)', meaning: 'Structured free or guided Arabic essay expressing coherent thoughts across Introduction, Body, and Conclusion.' },
      { term: 'Al-Muqaddimah (الْمُقَدِّمَة — Introduction)', meaning: 'Opening paragraph introducing the topic warmly, defining its importance, and hooking the reader cleanly.' },
      { term: 'Al-‘Ard / Al-Matn (الْعَرْض / الْمَتْن — Body)', meaning: 'Central explanatory paragraphs presenting facts, descriptions, or reasons supported by clear transition words.' },
      { term: 'Al-Khatimah (الْخَاتِمَة — Conclusion)', meaning: 'Closing paragraph summarizing key insights briefly and offering advice, appreciation, or a short prayer/wish.' },
      { term: 'Adawat ar-Rabt (أَدَوَاتُ الرَّبْط — Connectors)', meaning: 'Transition bridges binding paragraphs smoothly: أَوَّلًا (firstly), ثُمَّ (then), لِذَلِكَ (therefore), بِالْإِضَافَةِ إِلَى (in addition to), أَخِيرًا (finally).' },
    ],
    formulas: [
      { label: 'Winning 3-Part Essay Architecture', expression: 'Title (الْعُنْوَان) ─▶ Muqaddimah (Intro) ─▶ ‘Ard (2 Body Ideas + Connectors) ─▶ Khatimah (Summary/Wish)', notes: 'Indent the opening line slightly and observe Arabic comma (،) and period (.) cleanly!' },
      { label: 'Punctuation Precision Note', expression: 'Arabic Comma faces UP:  ،   |   Question Mark faces LEFT:  ؟   |   Semicolon:  ؛', notes: 'Never write English downward `,` or right-facing `?` inside an Arabic composition!' },
    ],
    sections: [
      {
        heading: 'Planning & Linking Paragraphs Like a Native Stylist',
        paragraphs: [
          'Before writing a single line of **Al-Insha’**, jot four quick bullet notes in the margin: *Where/What? Why important? Two vivid details? Closing moral?* Start cleanly with natural Arabic openers such as **مِمَّا لَا شَكَّ فِيهِ أَنَّ...** (*Undoubtedly...*) or simple direct statements (**مَدْرَسَتِي جَمِيلَةٌ وَمُهِمَّةٌ فِي حَيَاتِي** = *My school is beautiful and important in my life*).',
          'Avoid repeating **وَ... وَ... وَ...** (*and... and...*) at the start of every sentence! Elevate your prose cleanly with **أَوَّلًا** (firstly), **ثَانِيًا** (secondly), **كَمَا أَنَّ** (moreover), **لِأَنَّ** (because), **وَمَعَ ذَلِكَ** (however), and **وَفِي الْخِتَامِ** (in conclusion).',
        ],
      },
      {
        heading: 'Complete Model Essay: "مَدْرَسَتِي" (My School)',
        paragraphs: [
          '**مَدْرَسَتِي**: تَقَعُ مَدْرَسَتِي فِي حَيٍّ هَادِئٍ وَجَمِيلٍ، وَهِيَ مَدْرَسَةٌ ثَانَوِيَّةٌ كَبِيرَةٌ تُعَلِّمُ الطُّلَّابَ الْعُلُومَ وَاللُّغَاتِ وَالْأَخْلَاقَ الْحَمِيدَةَ. (My school is located in a calm, beautiful neighbourhood; it is a large secondary school teaching students sciences, languages, and noble character.)',
          'أَوَّلًا، تَضُمُّ الْمَدْرَسَةُ فُصُولًا وَاسِعَةً وَمَكْتَبَةً غَنِيَّةً بِالْكُتُبِ الْمُفِيدَةِ. بِالْإِضَافَةِ إِلَى ذَلِكَ، يَهْتَمُّ الْمُعَلِّمُونَ بِتَوْجِيهِ التَّلَامِيذِ وَتَشْجِيعِهِمْ عَلَى النَّجَاحِ. وَفِي الْخِتَامِ، أُحِبُّ مَدْرَسَتِي حُبًّا شَدِيدًا لِأَنَّهَا بَيْتِي الثَّانِي وَطَرِيقِي إِلَى الْمُسْتَقْبَلِ الْمُشْرِقِ! (Firstly, the school includes spacious classrooms and a rich library. Additionally, teachers guide students toward success. In conclusion, I love my school deeply because it is my second home and path to a bright future!)',
        ],
      },
    ],
    typesList: [
      { name: 'Descriptive Essay (الْإِنْشَاءُ الْوَصْفِي)', description: 'Describing a place, season, person, or school event vividly.', example: 'مَدْرَسَتِي (My School), وَطَنِي نِيجِيرْيَا (My Homeland Nigeria).' },
      { name: 'Narrative Essay (الْإِنْشَاءُ الْقَصَصِي)', description: 'Recounting a journey, holiday, or memorable experience in Past Tense.', example: 'رِحْلَةٌ إِلَى الْمَدِينَةِ (A Trip to the City).' },
      { name: 'Expository / Importance Essay', description: 'Explaining benefits/duties such as reading, honesty, or cleanliness.', example: 'أَهَمِّيَّةُ الْعِلْمِ (The Importance of Knowledge).' },
    ],
    characteristics: [
      'Centered clear Title at the top, followed by visually separated indented paragraphs.',
      'Consistent tense choice: Past Tense (كَتَبْتُ، ذَهَبْنَا) for stories; Present/Nominal for descriptions & values.',
      'Strict right-to-left Arabic punctuation: reversed comma (،) and reversed question mark (؟).',
      'Clean grammatical agreement (Adjectives + Non-Human Plurals + Idafah).',
    ],
    advantages: [
      'Using pre-planned connectors boosts coherence and earns full WAEC style marks.',
      'Simple accurate sentences score far higher than risky translated English idioms.',
      'Every essay reinforces vocabulary, grammar, and calligraphy simultaneously.',
    ],
    disadvantages: [
      'Translating complex English idioms word-for-word (*"It rains cats and dogs"*) produces nonsensical Arabic!',
      'Using English comma `,` or dropping periods until a whole page runs in one giant breath.',
      'Drifting randomly from "I" to "he" or Past to Present mid-paragraph.',
    ],
    table: {
      title: 'Essential Arabic Essay Connectors (أَدَوَاتُ الرَّبْط)',
      headers: ['Function', 'Arabic Connector', 'English Meaning'],
      rows: [
        ['Sequencing', 'أَوَّلًا ... ثَانِيًا ... ثُمَّ', 'Firstly ... Secondly ... Then'],
        ['Adding Points', 'وَبِالْإِضَافَةِ إِلَى ذَلِكَ / كَمَا أَنَّ', 'In addition to that / Moreover'],
        ['Giving Reasons', 'لِأَنَّ / بِسَبَبِ', 'Because / Due to'],
        ['Showing Result', 'لِذَلِكَ / وَبِالتَّالِي', 'Therefore / Consequently'],
        ['Contrasting', 'وَمَعَ ذَلِكَ / لَكِنَّ', 'However / Nevertheless / But'],
        ['Concluding', 'وَفِي الْخِتَامِ / خُلَاصَةُ الْقَوْلِ', 'In conclusion / To sum up'],
      ],
    },
    diagram: {
      title: 'Paragraph Flow Structure for Al-Insha’',
      ascii:
        '   ┌─────────────────────────────────────────────┐\n' +
        '   │ TITLE (الْعُنْوَان)                          │\n' +
        '   ├─────────────────────────────────────────────┤\n' +
        '   │ INTRO (الْمُقَدِّمَة): Hook + Topic Overview   │\n' +
        '   │ BODY  (الْعَرْض):    Point 1 + أَوَّلًا / كَمَا │\n' +
        '   │                     Point 2 + لِذَلِكَ        │\n' +
        '   │ END   (الْخَاتِمَة):  Summary + وَفِي الْخِتَامِ│\n' +
        '   └─────────────────────────────────────────────┘',
      description: 'Three disciplined sections keep every Arabic composition clear, balanced, and logical.',
    },
    workedExamples: [
      {
        problem: 'Join these two simple ideas cleanly using a reason connector and a contrast connector:\n1. "I wake up early." (أَسْتَيْقِظُ مُبَكِّرًا) + "I pray and revise my lessons." (أُصَلِّي وَأُرَاجِعُ دُرُوسِي)\n2. "The exam was long." (كَانَ الْاِمْتِحَانُ طَوِيلًا) + "The questions were easy." (كَانَتِ الْأَسْئِلَةُ سَهْلَةً)',
        steps: [
          '1. Cause/sequence connector: ثُمَّ or لِكَيْ -> أَسْتَيْقِظُ مُبَكِّرًا، ثُمَّ أُصَلِّي وَأُرَاجِعُ دُرُوسِي.',
          '2. Contrast connector: وَلَكِنَّ -> كَانَ الْاِمْتِحَانُ طَوِيلًا، وَلَكِنَّ الْأَسْئِلَةَ كَانَتْ سَهْلَةً.',
        ],
        answer: 'Sentence 1 joined via ثُمَّ; Sentence 2 joined via وَلَكِنَّ (note أَنَّ/لَكِنَّ makes its noun Accusative: الْأَسْئِلَةَ!).',
      },
      {
        problem: 'Write a clean 2-sentence Conclusion (Khatimah) for an essay on "The Importance of Reading" (أَهَمِّيَّةُ الْقِرَاءَةِ).',
        steps: [
          '1. Open with وَفِي الْخِتَامِ ("In conclusion").',
          '2. Summarize advice clearly using clean Present/Command forms.',
        ],
        answer: 'وَفِي الْخِتَامِ، إِنَّ الْقِرَاءَةَ غِذَاءُ الْعَقْلِ وَسَبَبُ التَّقَدُّمِ. لِذَلِكَ، يَجِبُ عَلَيْنَا أَنْ نَقْرَأَ كُلَّ يَوْمٍ!',
      },
    ],
    keyPoints: [
      'Divide every Arabic composition into Title, Muqaddimah (Intro), ‘Ard (Body), and Khatimah (Conclusion).',
      'Replace monotonous "وَ..." repetition with transition words like أَوَّلًا، بِالْإِضَافَةِ إِلَى ذَلِكَ، لِذَلِكَ، وَفِي الْخِتَامِ.',
      'Use official Arabic punctuation marks: upturned comma (،) and left-facing question mark (؟).',
      'Match tense consistently throughout narratives (Past) vs descriptions (Present/Nominal).',
      'Review finished lines specifically for non-human plural adjectives and Idafah accuracy.',
    ],
    topicSummary:
      'Effective Arabic composition blends crisp 3-part essay planning with varied linking expressions, accurate grammar, and native Arabic punctuation.',
    practiceQuestions: [
      { question: 'Name the three standard structural sections of an Arabic composition (Al-Insha’).', answer: 'Al-Muqaddimah (Introduction), Al-‘Ard (Body), and Al-Khatimah (Conclusion).', explanation: 'Mirrors formal essay craft.' },
      { question: 'Give two polite Arabic phrases used to start a Conclusion paragraph.', answer: 'وَفِي الْخِتَامِ (In conclusion) and خُلَاصَةُ الْقَوْلِ (To summarize).', explanation: 'Signals final wrap-up cleanly.' },
      { question: 'Which English punctuation marks flip direction inside Arabic writing?', answer: 'Comma (، instead of ,), Semicolon (؛ instead of ;), and Question mark (؟ instead of ?).', explanation: 'Follow right-to-left eye scan.' },
      { question: 'Why should students avoid writing "لَكِنَّ" followed by a Nominative noun?', answer: 'لَكِنَّ belongs to the Inna sisters, which force their noun subject into Accusative (-a)!', explanation: 'Example: لَكِنَّ الطَّقْسَ بَارِدٌ.' },
      { question: 'Translate: بِالْإِضَافَةِ إِلَى ذَلِكَ، تَحْتَوِي الْمَدِينَةُ عَلَى مُسْتَشْفًى حَدِيثٍ.', answer: 'In addition to that, the city contains a modern hospital.', explanation: 'تَحْتَوِي عَلَى = contains.' },
      { question: 'Why is copying literal English idioms dangerous in Arabic essay writing?', answer: 'Idioms do not translate word-for-word across cultures; clear simple ideas expressed with authentic Arabic grammar earn higher marks.', explanation: 'Write directly in Arabic concepts.' },
    ],
  },
  {
    id: 'sss-arabic-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'Third Term',
    order: 21,
    title: 'Translation: Arabic ↔ English',
    summary: 'Core Principles of Idiomatic Translation (At-Tarjamah), Avoiding Word-for-Word Traps, Switching VSO ↔ SVO, Handling Nominal "Is/Are", and Practical Bilingual Drills.',
    readMinutes: 17,
    notes: [],
    introduction:
      'True translation (**At-Tarjamah**) is NOT swapping words like beads on a string—it is transferring **COMPLETE MEANING** faithfully from one language’s natural rhythm into the other’s! If you translate *"He returned empty-handed"* word-for-word, readers giggle; when you translate meaning using natural Arabic VSO structure and idiomatic phrasing, both English and Arabic sparkle!',
    definitions: [
      { term: 'At-Tarjamah al-Harfiyyah (Literal Translation)', meaning: 'Word-by-word mechanical translation keeping foreign word order—frequently produces stiff, unnatural, or comical errors.' },
      { term: 'At-Tarjamah al-Ma‘nawiyyah (Meaning-Based)', meaning: 'Authentic translation extracting full intended sense and expressing it gracefully inside the target language’s own natural grammar.' },
      { term: 'VSO ↔ SVO Syntax Flip', meaning: 'Switching Arabic Verb-first style (ذَهَبَ عَلِيٌّ) smoothly into English Subject-first ("Ali went"), and vice versa.' },
      { term: 'Copula Restoration ("Is/Are")', meaning: 'Inserting "is / am / are" when translating Arabic Nominal Sentences into English, and OMITTING them when going back into Arabic!' },
      { term: 'Prepositional Verb Collocations', meaning: 'Arabic verbs locked to specific prepositions whose meaning alters from literal English—e.g., حَصَلَ عَلَى = "obtained", بَحَثَ عَنْ = "searched for"!' },
    ],
    formulas: [
      { label: 'Arabic -> English 3-Step Decode', expression: '1. Scan Verb/Subject (Find -u vs -a!)  ─▶  2. Flip VSO to English SVO  ─▶  3. Insert "is/are" if Nominal & Match Idiom', notes: 'Watch out for "جَاءَ بِـ" (came WITH = "brought"!) and "ذَهَبَ بِـ" (went WITH = "took away"!).' },
      { label: 'Verb + Fixed Preposition Traps to Memorize', expression: 'بَحَثَ عَنْ = searched FOR   |   حَصَلَ عَلَى = obtained   |   اِعْتَمَدَ عَلَى = relied ON   |   رَغِبَ فِي = desired   |   رَغِبَ عَنْ = disliked!', notes: 'Look at رَغِبَ: changing ONLY فِي to عَنْ flips love straight into dislike!' },
    ],
    sections: [
      {
        heading: 'Breaking Word-for-Word Habits Both Ways',
        paragraphs: [
          'Spot three classic English-to-Arabic pitfalls immediately: first, never insert a verb for **"is/are"** inside simple present descriptions (*"Education is useful"* becomes **التَّعْلِيمُ مُفِيدٌ**, never *التَّعْلِيمُ يَكُونُ مُفِيدًا*!). Second, remember **"I have"** translates as **عِنْدِي / لَدَيَّ / لِي** rather than inventing a physical verb *أَمْلِكُ* for headaches or brothers! Third, translate **"He must study"** using **يَجِبُ أَنْ يَدْرُسَ** (*"It is necessary that he studies"*).',
          'Going the reverse direction (Arabic -> English), watch out for **Al-Maful al-Mutlaq** (Cognate Object emphasis like **فَرِحْتُ فَرَحًا شَدِيدًا**): translate it naturally as **"I rejoiced greatly"**, NOT *"I rejoiced a strong rejoicing"*!',
        ],
      },
      {
        heading: 'Verb + Preposition Pairs & Cultural Idioms',
        paragraphs: [
          'One tiny preposition turns an ordinary Arabic verb into a brand-new English word! Notice **قَامَ** (*he stood up*), yet **قَامَ بِالْوَاجِبِ** means *"he performed / carried out the duty"*! Similarly, **سَلَّمَ عَلَى** means *"he greeted"* (NOT *climbed on!*), and **دَافَعَ عَنْ** means *"he defended"*.',
          'Idioms translate idea-for-idea: **ضَرَبَ عُصْفُورَيْنِ بِحَجَرٍ وَاحِدٍ** matches English *"killed two birds with one stone"* cleanly! And **الْوَقْتُ كَالسَّيْفِ** captures *"Time waits for no one"* (*Time is like a sword—cut it before it cuts you!*).',
        ],
      },
    ],
    typesList: [
      { name: 'Syntax Adjustments (VSO ↔ SVO)', description: 'Natural realignment of verb, subject, and adjective positions.', example: 'نَجَحَتْ مَرْيَمُ فِي الْاِمْتِحَانِ -> Maryam passed the exam.' },
      { name: 'Prepositional Verb Idioms', description: 'Arabic verb + preposition translated as one clean English transitive verb.', example: 'بَحَثْتُ عَنِ الْمِفْتَاحِ -> I looked for the key (NOT "searched about").' },
      { name: 'Emphasis & Idiom Rendering', description: 'Replacing Arabic cognate nouns (فَرَحًا شَدِيدًا) with natural adverbs.', example: 'سَعِدَ سَعَادَةً عَظِيمَةً -> He was exceedingly happy.' },
    ],
    characteristics: [
      'Natural Arabic-to-English flips Arabic noun-before-adjective back to adjective-before-noun.',
      'Preposition "عَنْ" often translates to English "for / from / about" depending strictly on the pairing verb.',
      'Arabic prefers VSO for narratives whereas English strictly demands SVO.',
      'Good translation preserves BOTH exact factual accuracy AND natural grace in the target language.',
    ],
    advantages: [
      'High-scoring WAEC translation answers showcase genuine bilingual fluency, not dictionary stiffness.',
      'Learning Verb+Preposition pairs prevents embarrassing literal misreadings in comprehension.',
      'Sharpens awareness of deep structural contrasts between Semitic and European grammars.',
    ],
    disadvantages: [
      'Over-reliance on literal bilingual glossaries creates clunky, unreadable English.',
      'Neglecting tiny prepositions (رَغِبَ فِي vs رَغِبَ عَنْ) reverses total sentence meaning.',
      'Misreading silent Unvocalized roots (e.g., كَتَبَ vs كُتُب) alters entire clauses unless grammar context is checked.',
    ],
    table: {
      title: 'High-Yield Arabic Verb + Preposition Translation Chart',
      headers: ['Arabic Verb + Preposition', 'Literal Trap (AVOID!)', 'True Natural English Translation'],
      rows: [
        ['بَحَثَ عَنْ', 'Discussed about', 'Searched for / Looked for'],
        ['حَصَلَ عَلَى', 'Happened on', 'Obtained / Got'],
        ['اِعْتَمَدَ عَلَى', 'Supported on', 'Relied on / Depended upon'],
        ['قَامَ بِـ', 'Stood with', 'Carried out / Performed'],
        ['سَلَّمَ عَلَى', 'Submitted upon', 'Greeted / Shook hands with'],
        ['رَغِبَ فِي / رَغِبَ عَنْ', 'Desired in / from', 'Desired (فِي) / Turned away from (عَنْ)'],
      ],
    },
    diagram: {
      title: 'Meaning-First Translation Bridge',
      ascii:
        '   SOURCE SENTENCE ─▶ [ Extract Deep Meaning + Tense + Tone ]\n' +
        '                                      │\n' +
        '                                      ▼\n' +
        '   TARGET SENTENCE ◀─ [ Rebuild in Native Grammar (SVO / VSO) ]',
      description: 'Never hop directly word-to-word along the surface; cross underneath via pure meaning!',
    },
    workedExamples: [
      {
        problem: 'Translate naturally into idiomatic English: حَصَلَتْ أُخْتِي عَلَى جَائِزَةٍ عَظِيمَةٍ لِأَنَّهَا قَامَتْ بِعَمَلِهَا بِإِخْلَاصٍ.',
        steps: [
          '1. حَصَلَتْ عَلَى = "obtained / won" (sister = أُخْتِي); جَائِزَةٍ عَظِيمَةٍ = "a great prize".',
          '2. قَامَتْ بِعَمَلِهَا = "performed / carried out her work" (NOT *stood with her work!*); بِإِخْلَاصٍ = "sincerely / faithfully".',
        ],
        answer: 'My sister won a great prize because she carried out her work sincerely.',
      },
      {
        problem: 'Translate naturally into clean Arabic: "Youth must seek useful knowledge and avoid bad companions."',
        steps: [
          '1. "must" = يَجِبُ عَلَى الشَّبَابِ أَنْ ... ("It is incumbent upon youth that they...").',
          '2. "seek useful knowledge" = يَطْلُبُوا الْعِلْمَ النَّافِعَ; "avoid bad companions" = وَيَتَجَنَّبُوا أَصْدِقَاءَ السُّوءِ.',
        ],
        answer: 'يَجِبُ عَلَى الشَّبَابِ أَنْ يَطْلُبُوا الْعِلْمَ النَّافِعَ، وَيَتَجَنَّبُوا أَصْدِقَاءَ السُّوءِ.',
      },
    ],
    keyPoints: [
      'Translate whole meanings and ideas, never blind word-by-word glosses.',
      'Convert VSO Arabic prose smoothly into SVO English (and restore SVO -> VSO going back into Arabic).',
      'Memorize critical Arabic Verb + Preposition pairs like بَحَثَ عَنْ (looked for) and قَامَ بِـ (performed).',
      'Translate Arabic Cognate Objects (سَعِدَ سَعَادَةً كَبِيرَةً) cleanly using English adverbs ("rejoiced immensely").',
      'Omit any verb for "is/are" inside simple present affirmative Arabic nominal statements.',
    ],
    topicSummary:
      'Effective bidirectional Arabic-English translation bridges structural grammar differences while preserving idioms, prepositional verb nuances, and natural prose fluency.',
    practiceQuestions: [
      { question: 'Why is literal word-for-word translation ("At-Tarjamah al-Harfiyyah") discouraged?', answer: 'Languages arrange subjects, adjectives, idioms, and prepositions differently; literal translations produce unnatural or distorted meaning.', explanation: 'Meaning-based translation preserves real message.' },
      { question: 'Translate accurately: رَغِبَ الطَّالِبُ فِي السَّفَرِ vs رَغِبَ عَنْهُ.', answer: 'The student desired/wanted to travel vs He disliked/avoided it.', explanation: 'Preposition flips meaning cleanly.' },
      { question: 'Translate into natural Arabic: "Patience is the key to success" (patience = الصَّبْر, key = مِفْتَاح, success = النَّجَاح).', answer: 'الصَّبْرُ مِفْتَاحُ النَّجَاحِ.', explanation: 'Nominal sentence + Idafah; no word for "is".' },
      { question: 'How should قَامَ التَّلَامِيذُ بِتَنْظِيفِ الْفَصْلِ be rendered into smooth English?', answer: 'The pupils cleaned the classroom (or carried out the cleaning of the classroom).', explanation: 'قَامَ بِـ = carried out / performed.' },
      { question: 'Translate into Arabic: "I looked for my pen everywhere."', answer: 'بَحَثْتُ عَنْ قَلَمِي فِي كُلِّ مَكَانٍ.', explanation: 'بَحَثَ pairs strictly with عَنْ.' },
      { question: 'What grammatical trap appears when translating "My mother has three sisters" literally with أَمْلِكُ?', answer: 'أَمْلِكُ implies owning property; family relationships naturally use لِـ ("لِأُمِّي ثَلَاثُ أَخَوَاتٍ").', explanation: 'Idiom-aware ownership rule.' },
    ],
  },
  {
    id: 'sss-arabic-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'Third Term',
    order: 22,
    title: 'Simple Arabic Poetry & Proverbs',
    summary: 'Anatomy of the Classical Arabic Verse (Al-Bayt: Sadr & ‘Ajuz, Weight & Qafiyah Rhyme), Literary Appreciation of Famous Moral Proverbs (Amthal) and Wisdom Poems.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Poetry (**Ash-Shi‘r**) was called *"The Public Register of the Arabs"* (**دِيوَانُ الْعَرَب**)—their history book, music, and moral compass combined! Alongside sparkling one-line wisdom proverbs (**Al-Amthal**), classical Arabic verses delight the ear through musical rhythm (**Wazn**) and balanced twin halves (**Sadr** & **‘Ajuz**), thriving richly across West African scholarship too!',
    definitions: [
      { term: 'Al-Bayt ash-Shi‘ri (الْبَيْتُ الشِّعْرِي — Poetic Line)', meaning: 'A single complete verse of classical Arabic poetry built symmetrically from TWO balanced halves ("hemistichs") separated visually on the page.' },
      { term: 'As-Sadr vs Al-‘Ajuz (الصَّدْر vs الْعَجُز)', meaning: 'Sadr = the opening RIGHT half-line of an Arabic poem verse; ‘Ajuz = the closing LEFT half-line ending in rhyme.' },
      { term: 'Al-Qafiyah (الْقَافِيَة — Unified End Rhyme)', meaning: 'The repeating musical rhyme sound closing the end of EVERY verse down an entire classical poem (Qasidah).' },
      { term: 'Al-Mathal (الْمَثَل — Proverb, pl. Amthal)', meaning: 'Crisp, memorable folk saying encapsulating deep wisdom, morality, or human truth in just a few rhythmic words.' },
      { term: 'At-Tashbih (التَّشْبِيه — Simile)', meaning: 'Literary figure comparing two items explicitly via كَـ ("like") or مِثْلَ ("similar to"), e.g., "Knowledge is like light".' },
    ],
    formulas: [
      { label: 'Symmetrical Layout of One Arabic Verse (Al-Bayt)', expression: '[  الصَّدْر (First Half — Right)  ]      ...      [  الْعَجُز (Second Half — Left + Qafiyah Rhyme!)  ]', notes: 'Classical poets maintain identical rhythmic beat (Bahr / Metre) AND exact Qafiyah end-rhyme throughout!' },
      { label: 'Famous Wisdom Couple (Al-Imam ash-Shafi‘i / Classic Heritage)', expression: 'الْعِلْمُ صَيْدٌ وَالْكِتَابَةُ قَيْدُهُ   ***   قَيِّدْ صُيُودَكَ بِالْحِبَالِ الْوَاثِقَهْ', notes: '"Knowledge is wild game and writing is its rope; tie down your prey with sturdy cords!" (Write down what you learn!)' },
    ],
    sections: [
      {
        heading: 'Inside the Architecture of Arabic Poetry (Ash-Shi‘r)',
        paragraphs: [
          'Picture an Arab tent pitched cleanly on two balanced poles—that is where **"Al-Bayt"** (*literally "the house" = one poetic line!*) takes its name! Its right wing is **As-Sadr** (*the chest/front*) and its left wing is **Al-‘Ajuz** (*the rear*). Every single verse in a classical **Qasidah** chimes cleanly with the exact same final rhyme consonant (**Al-Qafiyah**), turning poems into unforgettable songs.',
          'Take Imam ash-Shafi‘i’s beloved encouragement for students: *"Take care of knowledge through writing, for memory slips!"* Or consider Abu al-Qasim ash-Shabbi’s inspiring West-and-North-African anthem: **إِذَا الشَّعْبُ يَوْمًا أَرَادَ الْحَيَاةَ *** فَلَا بُدَّ أَنْ يَسْتَجِيبَ الْقَدَرْ** (*Whenever a people genuinely resolve upon life, destiny must surely answer!*).',
        ],
      },
      {
        heading: 'Timeless Arabic Proverbs (Al-Amthal) & Practical Morals',
        paragraphs: [
          'Proverbs pack whole essays into four or five crystal words—often featuring balanced rhythm and contrast (**Tibaq**): **مَنْ جَدَّ وَجَدَ** (*Man jadda wajada* = "Whoever strives diligently finds [success]!"). Notice how neatly **جَدَّ** and **وَجَدَ** chime together!',
          'Add four more evergreen proverbs to your notebook: **الصَّدِيقُ وَقْتَ الضِّيقِ** (*A true friend in time of distress* = "A friend in need is a friend indeed"), **رُبَّ أَخٍ لَمْ تَلِدْهُ أُمُّكَ** (*Many a brother your mother did not bear!*), **التَّعَلُّمُ فِي الصِّغَرِ كَالنَّقْشِ عَلَى الْحَجَرِ** (*Learning in youth is like engraving upon stone!*), and **خَيْرُ الْكَلَامِ مَا قَلَّ وَدَلَّ** (*The best speech is brief and meaningful*).',
        ],
      },
    ],
    typesList: [
      { name: 'Ash-Shi‘r al-Hikami (Wisdom Poetry)', description: 'Moral verses celebrating knowledge, patience, generosity, and courage.', example: 'تَعَلَّمْ فَلَيْسَ الْمَرْءُ يُولَدُ عَالِمًا (Learn! For no person is born already wise!).' },
      { name: 'Al-Amthal (Folk Proverbs)', description: 'Ultra-compact traditional sayings passed down unaltered for centuries.', example: 'مَنْ زَرَعَ حَصَدَ (Whoever sows, reaps).' },
      { name: 'Literary Figures (Simile & Contrast)', description: 'Tashbih (like/as) and Tibaq (paired opposites) sharpening poetic impact.', example: 'الصِّغَرِ (youth) vs الْكِبَرِ (old age); النُّورِ (light) vs الظَّلَامِ (darkness).' },
    ],
    characteristics: [
      'Classical Arabic verses split visibly into twin balanced halves: Sadr (right) and ‘Ajuz (left).',
      'Every verse of a traditional Qasidah shares one unified musical metre (Wazn) and end-rhyme (Qafiyah).',
      'Proverbs are quoted strictly in their original wording—even gender/number stays fixed across generations.',
      'Poetry employs rich imagery: lions for bravery, rainclouds for generosity, light for guidance.',
    ],
    advantages: [
      'Quoting an apt Arabic proverb or poetic line elevates any WAEC composition immediately.',
      'Rhythm and rhyme train pronunciation, long vs short vowel precision, and emotional appreciation.',
      'Preserves timeless African & Arab ethical ideals of hard work, hospitality, and lifelong learning.',
    ],
    disadvantages: [
      'Poets occasionally swap normal prose word order ("Taqdim wa Ta’khir") to protect metre, puzzling literal readers.',
      'Archaic desert vocabulary (camel, sword, tent metaphors) needs brief glossary explanation.',
      'Confusing free modern prose-poetry (**Ash-Shi‘r al-Hurr**) with strict metered classical Qasidah.',
    ],
    table: {
      title: 'Six High-Yield Arabic Proverbs & Their Cultural Equivalents',
      headers: ['Arabic Proverb', 'Literal Sense', 'English Equivalent / Lesson'],
      rows: [
        ['مَنْ جَدَّ وَجَدَ', 'Who strives, finds', 'Where there is a will, there is a way / Hard work pays'],
        ['مَنْ زَرَعَ حَصَدَ', 'Who plants, harvests', 'You reap what you sow'],
        ['الصَّدِيقُ وَقْتَ الضِّيقِ', 'The friend at the narrow time', 'A friend in need is a friend indeed'],
        ['فِي التَّأَنِّي السَّلَامَةُ', 'In patience lies safety', 'Haste makes waste / Slow and steady wins'],
        ['الْعَقْلُ السَّلِيمُ فِي الْجِسْمِ السَّلِيمِ', 'Sound mind in sound body', 'Health supports sharp learning'],
        ['طَلَبُ الْعِلْمِ كَالنَّقْشِ عَلَى الْحَجَرِ', 'Youth learning like carving stone', 'Early lessons stay deeply etched for life'],
      ],
    },
    diagram: {
      title: 'Classical Arabic Poetic Verse (Al-Bayt) Layout',
      ascii:
        '   ┌─────────── الصَّدْر (Sadr) ───────────┐   ┌────────── الْعَجُز (‘Ajuz) ──────────┐\n' +
        '   │  تَعَلَّمْ فَلَيْسَ الْمَرْءُ يُولَدُ عَالِمًا │   │ وَلَيْسَ أَخُو عِلْمٍ كَمَنْ هُوَ جَاهِلُ │\n' +
        '   └─────────────────────────────────────┘   └───────────────────────── [ Qafiyah: ـلُ ] ┘',
      description: 'Two rhythmic hemistichs unite into one complete verse ending with the poem’s signature rhyme letter.',
    },
    workedExamples: [
      {
        problem: 'Explain the simile (Tashbih) inside: التَّعَلُّمُ فِي الصِّغَرِ كَالنَّقْشِ عَلَى الْحَجَرِ ("Learning in youth is like carving upon stone").',
        steps: [
          '1. Likened item (Mushabbah): Learning during childhood (التَّعَلُّمُ فِي الصِّغَرِ).',
          '2. Comparison tool: Prefix كَـ ("like").',
          '3. Likened-to item (Mushabbah Bihi): Chiseling marks into solid stone (النَّقْشِ عَلَى الْحَجَرِ) — which wind or rain cannot easily erase!',
        ],
        answer: 'Compares childhood learning to stone-carving because habits and knowledge acquired early remain sharp and permanent throughout life.',
      },
      {
        problem: 'Identify the Sadr, ‘Ajuz, and literary contrast inside: لَيْسَ الْيَتِيمُ مَنْ مَاتَ وَالِدُهُ *** إِنَّ الْيَتِيمَ يَتِيمُ الْعِلْمِ وَالْأَدَبِ.',
        steps: [
          '1. Sadr (1st half): لَيْسَ الْيَتِيمُ مَنْ مَاتَ وَالِدُهُ ("The true orphan is NOT one whose parent died").',
          '2. ‘Ajuz (2nd half): إِنَّ الْيَتِيمَ يَتِيمُ الْعِلْمِ وَالْأَدَبِ ("Truly, the real orphan is one lacking knowledge and good manners!").',
        ],
        answer: 'Contrasts physical orphanhood against intellectual/moral deprivation to stress that education & character sustain a person through life.',
      },
    ],
    keyPoints: [
      'A classical Arabic verse (Al-Bayt) divides symmetrically into Sadr (1st half) and ‘Ajuz (2nd half).',
      'Al-Qafiyah is the consistent end-rhyme anchoring every line of a classical Qasidah.',
      'Arabic proverbs (Al-Amthal) teach practical ethics crisply through rhythm, rhyme, and contrast.',
      'Simile (Tashbih) links ideas vividly using كَـ or مِثْلَ ("like/as").',
      'Memorizing key proverbs such as مَنْ جَدَّ وَجَدَ enriches both essay writing and speech.',
    ],
    topicSummary:
      'Arabic poetry and proverbs harmonize symmetrical form, rhythmic end-rhyme, vivid imagery, and practical wisdom into enduring cultural treasures.',
    practiceQuestions: [
      { question: 'Define As-Sadr and Al-‘Ajuz in classical Arabic poetry.', answer: 'As-Sadr is the opening (right) half of a verse; Al-‘Ajuz is the closing (left) half carrying the final rhyme.', explanation: 'Together they form one Bayt.' },
      { question: 'What is Al-Qafiyah?', answer: 'The unified recurring rhyme sound closing every verse throughout a classical Arabic poem.', explanation: 'Gives Qasidah its musical echo.' },
      { question: 'Give the moral lesson of مَنْ جَدَّ وَجَدَ.', answer: 'Diligence and steady effort inevitably lead to discovery and success.', explanation: 'Encourages perseverance.' },
      { question: 'Explain Ash-Shafi‘i’s metaphor: الْعِلْمُ صَيْدٌ وَالْكِتَابَةُ قَيْدُهُ.', answer: 'Knowledge escapes easily like wild game unless captured securely in writing like tying prey with strong rope.', explanation: 'Always take clear study notes!' },
      { question: 'Identify the comparison tool in وَالْعِلْمُ كَالنُّورِ يَهْدِي السَّالِكِينَ ("Knowledge is like light guiding travellers").', answer: 'Prefix كَـ ("like") creating a direct Tashbih (Simile).', explanation: 'Links knowledge to light.' },
      { question: 'Why was poetry traditionally called دِيوَانُ الْعَرَبِ ("The Register of the Arabs")?', answer: 'Because before printed books, poetry preserved their history, values, battles, wisdom, and purest linguistic standards.', explanation: 'Oral encyclopedia of heritage.' },
    ],
  },
  {
    id: 'sss-arabic-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'Third Term',
    order: 23,
    title: 'Classical Arabic Heritage in Nigeria',
    summary: 'Centuries of Arabic Scholarship Across Kanem-Bornu & Hausaland, Ajami Script Tradition, Pioneers (Shaykh ‘Uthman ibn Fudi, ‘Abdullahi ibn Fudi, Muhammad Bello, Adam al-Ilory), and Preservation Centres.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Long before European ships arrived on the Atlantic coast, **Arabic was already Nigeria’s vibrant literary, diplomatic, and academic language**! From 11th-century Bornu court scribes and Katsina astronomers to the prolific golden library of Sokoto and modern Arabic colleges in Ilorin and Kano, Nigerians produced thousands of original Arabic books—many preserved today at Ibadan, Kaduna, and Sokoto archives!',
    definitions: [
      { term: 'Al-‘Ajamiyyah (الْعَجَمِيَّة — Ajami Script)', meaning: 'Adapting the 28 Arabic letters (with tiny extra dots) to read and write indigenous Nigerian languages—especially Hausa, Fulfulde, Yoruba, and Kanuri!' },
      { term: 'Kanem-Bornu Literary Tradition', meaning: 'Africa’s oldest continuous Nigerian centre of Arabic learning—home to famous court historian Ahmad ibn Furtuwa and praised by Mai Idris Aloma.' },
      { term: 'Sokoto Jihad Triumvirate Authors', meaning: '19th-century scholar-statesmen Shaykh ‘Uthman ibn Fudi, his brother ‘Abdullahi ibn Fudi, and son Sultan Muhammad Bello, who authored over 300 Arabic treatises!' },
      { term: 'Asma’u bint Fudi (Nana Asma’u)', meaning: 'Renowned 19th-century female Nigerian poet and educator fluent in Arabic, Fulfulde, and Hausa, pioneering women’s mass literacy (Yan Taru).' },
      { term: 'Markaz Ta‘lim al-‘Arabi (Al-Ilory)', meaning: 'Landmark modern Arabic training institute founded by Shaykh Adam ‘Abdullahi al-Ilory in Agege, Lagos, transforming modern West African Arabic education.' },
    ],
    formulas: [
      { label: 'Historical Timeline of Arabic Learning in Nigeria', expression: 'Kanem-Bornu (11th c.+)  ─▶  Kano/Katsina Timbuktu Links (15th c.)  ─▶  Sokoto Literary Bloom (1804+)  ─▶  Ilorin/Kano/Lagos Modern Colleges (20th c.+)', notes: 'Arabic served continuously as the language of law, diplomacy, poetry, history, and correspondence!' },
      { label: 'Landmark Nigerian Arabic Books to Remember', expression: 'Ihya’ as-Sunnah (Shaykh ‘Uthman)  |  Diya’ al-Hukkam (‘Abdullahi)  |  Infaq al-Maysur (Muhammad Bello)  |  Al-Islam fi Nayjiriya (Adam al-Ilory)', notes: 'Frequently tested historical names in WAEC/NECO Arabic Heritage questions!' },
    ],
    sections: [
      {
        heading: 'From Bornu Scribes & Kano Scholars to the Sokoto Golden Age',
        paragraphs: [
          'By the 11th century CE, rulers (*Mais*) of **Kanem-Bornu** exchanged polished Arabic letters with Cairo and Tripoli while scholars memorized classical texts in Sangaya schools. By the 15th century, **Kano** and **Katsina** welcomed eminent Timbuktu and North African jurists—most notably **Muhammad ibn ‘Abd al-Karim al-Maghili**, who advised Emir Muhammad Rumfa through the classic governance manual *Taj ad-Din*!',
          'The greatest explosion of original Nigerian Arabic authorship blossomed after 1804 in **Sokoto**: **Shaykh ‘Uthman ibn Fudi** wrote over 100 works (*Ihya’ as-Sunnah*); **‘Abdullahi ibn Fudi** mastered grammar, tafsir, and poetic *Lamiyyah* (*Tazyin al-Waraqat*); **Sultan Muhammad Bello** authored Nigeria’s landmark local history *Infaq al-Maysur*; while **Nana Asma’u** composed multilingual Arabic/Fulfulde/Hausa poems empowering rural women!',
        ],
      },
      {
        heading: 'Ajami Literacy, Ilorin Scholarship & Living Modern Legacy',
        paragraphs: [
          'Wait—even Nigerians who did NOT speak conversational Arabic still used the Arabic alphabet daily through **Ajami**! Traders wrote receipts, poets recorded Hausa and Yoruba histories, and Hausa/Kanuri chroniclers penned newspapers using adapted Arabic script—proving literacy flourished widely long before colonial schools.',
          'In the 20th century, **Ilorin**, **Kano**, **Sokoto**, **Zaria**, and **Lagos** modernized Arabic education through structured institutes—led notably by **Shaykh Adam ‘Abdullahi al-Ilory** (founder of *Markaz Agege* and author of *Al-Islam fi Nayjiriya*) and **Wazir Junaidu of Sokoto**. Today, thousands of priceless manuscripts rest safely in **Arewa House (Kaduna)**, **Centre of Arabic Documentation (University of Ibadan)**, and **Bayero University Kano**!',
        ],
      },
    ],
    typesList: [
      { name: 'Historical Chronicles & Diplomacy', description: 'Eyewitness accounts of kingdoms, wars, and treaties written in Arabic.', example: 'Infaq al-Maysur (Muhammad Bello); Ahmad ibn Furtuwa’s Bornu chronicles.' },
      { name: 'Grammar, Law & Poetry Manuals', description: 'Local Nigerian scholars writing clear Arabic verse teaching grammar & ethics.', example: '‘Abdullahi ibn Fudi’s Tazyin al-Waraqat & verse treatises.' },
      { name: 'Ajami Script Heritage', description: 'Arabic alphabet adapted with extra dots to write Hausa, Fulfulde, Kanuri, and Yoruba.', example: 'Even early Nigerian Naira notes feature Hausa written in Ajami script!' },
    ],
    characteristics: [
      'Over 900 years of unbroken local Arabic composition, copying, and diplomatic correspondence in Nigeria.',
      'Strong female scholarly participation led famously by Nana Asma’u bint Fudi.',
      'Arabic served simultaneously as international academic medium AND foundation for local Ajami literacy.',
      'Modern colleges bridged traditional *Makarantar Ilmi* memorization with graded classrooms, blackboards, and newspapers.',
    ],
    advantages: [
      'Preserves authentic pre-colonial Nigerian history written by Africans themselves.',
      'Inspires proud cultural continuity connecting students to centuries of West African scholarship.',
      'Equips researchers to explore primary manuscripts archived at Ibadan, Kaduna, Jos, and Sokoto.',
    ],
    disadvantages: [
      'Thousands of brittle private family manuscripts face insect, dust, or humidity damage unless digitized urgently.',
      'Neglecting Ajami script leaves rich pre-colonial Hausa, Kanuri, and Yoruba literature unread.',
      'Over-memorizing archaic commentary without functional speaking practice slowed some older traditional schools.',
    ],
    table: {
      title: 'Famous Nigerian Arabic Scholars & Landmark Works',
      headers: ['Scholar', 'Centre / Era', 'Notable Arabic Work', 'Key Contribution'],
      rows: [
        ['Ahmad ibn Furtuwa', 'Bornu (16th c.)', 'Kitab Ghazawat Barnu', 'Early chronicle of Mai Idris Aloma'],
        ['Shaykh ‘Uthman ibn Fudi', 'Sokoto (1754–1817)', 'Ihya’ as-Sunnah', 'Prolific reformer & 100+ scholarly works'],
        ['‘Abdullahi ibn Fudi', 'Gwandu (1766–1829)', 'Tazyin al-Waraqat', 'Master poet, grammarian & jurist'],
        ['Muhammad Bello', 'Sokoto (1781–1837)', 'Infaq al-Maysur', 'Masterpiece history of Sudanic scholarship'],
        ['Nana Asma’u bint Fudi', 'Sokoto (1793–1864)', 'Multilingual Arabic/Ajami Poetry', 'Champion of women’s literacy & education'],
        ['Adam ‘Abdullahi al-Ilory', 'Ilorin/Lagos (1917–1992)', 'Al-Islam fi Nayjiriya', 'Modernized Arabic schooling in Southern Nigeria'],
      ],
    },
    diagram: {
      title: 'Geographic Pillars of Arabic Heritage in Nigeria',
      ascii:
        '     [ SOKOTO ] ◀────── Intellectual Axis ──────▶ [ BORNO / KANO ]\n' +
        '   (Fudi Family Library)                        (11th c. Chronicles)\n' +
        '           \\                                          /\n' +
        '            ▼                                        ▼\n' +
        '         [ ILORIN ]  ──▶  [ LAGOS (Markaz) ] & [ IBADAN CAD Archive ]',
      description: 'An interconnected scholarly network spanning Northern and Southwestern Nigeria.',
    },
    workedExamples: [
      {
        problem: 'Explain what "Ajami" means and identify ONE famous Nigerian currency/cultural place where students can still spot Ajami today.',
        steps: [
          '1. Definition: Ajami means writing non-Arabic African languages (like Hausa, Fulfulde, Kanuri, Yoruba) using modified Arabic letters.',
          '2. Living example: Traditional Nigerian Naira banknotes carry Hausa denomination text printed cleanly in Ajami script alongside Roman English letters!',
        ],
        answer: 'Ajami is writing African languages in Arabic script; clearly visible on classic Nigerian Naira banknotes and Northern manuscripts.',
      },
      {
        problem: 'Match each Nigerian scholar to his/her landmark contribution: (a) Nana Asma’u; (b) Muhammad Bello; (c) Shaykh Adam al-Ilory.',
        steps: [
          '(a) Nana Asma’u -> Trilingual poetry and Yan Taru women’s education movement.',
          '(b) Sultan Muhammad Bello -> Authored Infaq al-Maysur documenting West African history.',
          '(c) Shaykh Adam al-Ilory -> Founded Markaz Agege modern Arabic school & wrote Al-Islam fi Nayjiriya.',
        ],
        answer: 'All three scholars cleanly matched to their signature historical achievements.',
      },
    ],
    keyPoints: [
      'Arabic scholarship flourished in Kanem-Bornu, Kano, and Katsina centuries before colonialism.',
      'The Sokoto scholars (‘Uthman, ‘Abdullahi, Muhammad Bello, Nana Asma’u) produced hundreds of original Arabic texts.',
      'Ajami adapted Arabic script to empower mass literacy in Hausa, Kanuri, Fulfulde, and Yoruba.',
      'Shaykh Adam al-Ilory and Wazir Junaidu pioneered modern Arabic academies and historiography.',
      'Major manuscript archives include Ibadan (CAD), Kaduna (Arewa House), and Sokoto History Bureau.',
    ],
    topicSummary:
      'Nigeria’s centuries-old classical Arabic and Ajami heritage stands among Africa’s richest indigenous literary traditions, uniting historical diplomacy, poetry, education, and modern scholarship.',
    practiceQuestions: [
      { question: 'Define "Ajami" (Al-‘Ajamiyyah) in Nigerian literary history.', answer: 'Using modified Arabic script to read and write indigenous Nigerian languages such as Hausa, Fulfulde, Kanuri, or Yoruba.', explanation: 'Extended literacy far beyond Arabic speakers.' },
      { question: 'Who authored the landmark historical work "Infaq al-Maysur"?', answer: 'Sultan Muhammad Bello (of Sokoto).', explanation: 'Completed around 1812.' },
      { question: 'Name ONE major female figure of classical Arabic scholarship in Nigeria.', answer: 'Nana Asma’u bint Fudi.', explanation: 'Poet, historian, and founder of women’s study circles.' },
      { question: 'Which modern Arabic institute did Shaykh Adam ‘Abdullahi al-Ilory establish?', answer: 'Markaz at-Ta‘lim al-‘Arabi al-Islami in Agege, Lagos.', explanation: 'Transformed modern Arabic pedagogy.' },
      { question: 'Mention TWO cities or archives in Nigeria preserving ancient Arabic manuscripts today.', answer: 'Centre of Arabic Documentation (University of Ibadan) and Arewa House (Kaduna) / Sokoto History Bureau.', explanation: 'Safeguard fragile heritage.' },
      { question: 'Who advised Emir Muhammad Rumfa of Kano in the 15th century with a famous Arabic treatise on governance?', answer: 'Muhammad ibn ‘Abd al-Karim al-Maghili.', explanation: 'Authored Taj ad-Din fi ma yajib ‘ala al-Muluk.' },
    ],
  },
  {
    id: 'sss-arabic-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'Third Term',
    order: 24,
    title: 'Letter Writing Formats in Arabic',
    summary: 'Complete Structural Layout of Informal Family/Friendly Letters (Ar-Risalah al-Akhawiyyah) vs Formal Official Letters (Ar-Risalah ar-Rasmiyyah), Salutations, Closings, and Model Letter.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Whether inviting your best friend to a graduation ceremony (**رِسَالَةٌ أَخَوِيَّةٌ**) or applying politely to a school principal for scholarship support (**رِسَالَةٌ رَسْمِيَّةٌ**), Arabic letters (**Ar-Rasa’il**) follow strict cultural etiquette! Notice how sender’s address sits top-right (sometimes top-left depending on house style), openings glow warmly, and every letter keeps crisp margins and respectful signatures.',
    definitions: [
      { term: 'Ar-Risalah al-Akhawiyyah (Personal Letter)', meaning: 'Warm, affectionate letter exchanged between parents, siblings, relatives, or close friends—allowing informal blessings and personal news.' },
      { term: 'Ar-Risalah ar-Rasmiyyah (Formal / Official Letter)', meaning: 'Concise, dignified correspondence addressed to principals, ministries, or employers—strictly objective, polite, and free of chatty slang.' },
      { term: 'Al-Basmalah / At-Tahiyyah (Opening Salutation)', meaning: 'Traditional religious/courteous greeting opening Arabic letters: بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ or السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ، وَبَعْدُ.' },
      { term: 'Amma Ba‘d / Wa Ba‘d (أَمَّا بَعْدُ / وَبَعْدُ)', meaning: 'Signature transition phrase ("And thereafter...") separating the opening greeting cleanly from the main message body!' },
      { term: 'Al-Khatimah wat-Tawqi‘ (Closing & Signature)', meaning: 'Respectful sign-off: وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الْاِحْتِرَامِ ("Accept utmost respect" — formal) or مُحِبُّكَ / أَخُوكَ ("Your loving friend/brother") + signature.' },
    ],
    formulas: [
      { label: 'Universal Informal Letter Sequence', expression: 'Address & Date ─▶ Salutation (أَخِي الْعَزِيز) ─▶ Greeting & Health Inquiry ─▶ Main Body (أَمَّا بَعْدُ) ─▶ Warm Wishes ─▶ مُخْلِصُكَ / صَدِيقُكَ + Name', notes: 'Matches WAEC/NECO informal Arabic letter rubrics point by point!' },
      { label: 'Official Letter Closing Phrase', expression: 'وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الْاِحْتِرَامِ وَالتَّقْدِيرِ  (Please accept the highest respect and appreciation)', notes: 'Formal equivalent of English "Yours faithfully / Yours sincerely"!' },
    ],
    sections: [
      {
        heading: 'Anatomy of Formal vs Informal Arabic Letters',
        paragraphs: [
          'Place the **Writer’s Address & Date** clearly at the top right (or neatly opposite recipient’s title in formal letters: **سَيِّدِي الْمُدِيرُ الْمُحْتَرَمُ** = *Respected Principal*). Begin informally with warmth: **صَدِيقِي الْحَمِيمَ يُوسُفَ، السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ!** (*My dear friend Yusuf, peace be upon you!*) followed by asking kindly about his health and family (**كَيْفَ حَالُكَ وَحَالُ أُسْرَتِكَ؟**).',
          'Pivot smoothly into your real reason for writing with the golden marker **وَبَعْدُ** or **أَمَّا بَعْدُ** (*Now to proceed...*), e.g., **أَكْتُبُ إِلَيْكَ هَذِهِ الرِّسَالَةَ لِأُخْبِرَكَ بِأَنَّ...** (*I write this letter to inform you that...*). Notice formal letters skip chit-chat altogether—jumping straight from **السَّلَامُ عَلَيْكُمْ، وَبَعْدُ** to **أَرْجُو مِنْ سِيَادَتِكُمْ...** (*I kindly request from your office...*)!',
        ],
      },
      {
        heading: 'Complete Model Informal Letter: Congratulating a Friend',
        paragraphs: [
          '**الْعُنْوَانُ وَالتَّارِيخُ:** كَانُو، ١٥ مَايُو ٢٠٢٦ م.\n**التَّحِيَّةُ:** أَخِي الْعَزِيزَ إِبْرَاهِيمَ، السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ.\n**الْمُقَدِّمَةُ:** كَيْفَ حَالُكَ وَحَالُ الْوَالِدَيْنِ؟ أَرْجُو أَنْ تَكُونُوا جَمِيعًا بِخَيْرٍ وَعَافِيَةٍ.',
          '**الْمَتْنُ:** أَمَّا بَعْدُ، فَقَدْ فَرِحْتُ كَثِيرًا عِنْدَمَا سَمِعْتُ بِخَبَرِ نَجَاحِكَ الْبَاهِرِ فِي اِمْتِحَانِ الشَّهَادَةِ الثَّانَوِيَّةِ! أُهَنِّئُكَ مِنْ صَمِيمِ قَلْبِي عَلَى هَذَا التَّفَوُّقِ، وَأَتَمَنَّى لَكَ دَوَامَ التَّوْفِيقِ فِي الْجَامِعَةِ.\n**الْخَاتِمَةُ:** بَلِّغْ سَلَامِي إِلَى جَمِيعِ أَفْرَادِ الْأُسْرَةِ.\n**صَدِيقُكَ الْمُخْلِصُ،**\nمُوسَى.',
        ],
      },
    ],
    typesList: [
      { name: 'Informal Friendly Letter (أَخَوِيَّة)', description: 'To parents, siblings, classmates—warm blessings, personal tone, family greetings.', example: 'Letter inviting a friend to Eid or congratulating exam success.' },
      { name: 'Official Request Letter (رَسْمِيَّة)', description: 'To principal, ministry, editor—formal titles, subject line (الْمَوْضُوع), crisp conciseness.', example: 'Application for sick leave (طَلَبُ إِجَازَةٍ مَرَضِيَّةٍ) or library cards.' },
      { name: 'Subject Line Header (الْمَوْضُوع)', description: 'One concise bold phrase placed directly below the formal salutation summarizing purpose.', example: 'الْمَوْضُوعُ: طَلَبُ الْمُشَارَكَةِ فِي الْمُسَابَقَةِ (Request to join competition).' },
    ],
    characteristics: [
      'Always opens with clean Arabic salutations (السَّلَامُ عَلَيْكُمْ) and transition bridge (أَمَّا بَعْدُ / وَبَعْدُ).',
      'Vocative address drops Tanwin before proper names (**يَا أَخِي الْعَزِيزَ** / **صَدِيقِي إِبْرَاهِيمَ**).',
      'Informal letters inquire about health and send greetings home (**بَلِّغْ سَلَامِي إِلَى...**).',
      'Formal letters NEVER include slang or jokes—maintaining respectful 2nd-person plural **حَضْرَتُكُمْ / سِيَادَتُكُمْ**.',
    ],
    advantages: [
      'Clear fixed layout guarantees structural marks immediately before examiners read the body.',
      'Polite formal vocabulary (أَرْجُو، تَفَضَّلُوا، الْمَوْضُوع) applies directly to real-life administrative emails.',
      'Reinforces real-world Arabic greetings, dates, and polite requests cleanly.',
    ],
    disadvantages: [
      'Sending greetings to a principal’s children inside an official job application breaks formal tone!',
      'Omitting address, date, or sign-off costs easy structural points.',
      'Mixing masculine & feminine pronouns when writing to a mother vs father (write أُمِّي الْحَبِيبَةَ / مُخْلِصَتُكِ if female!).',
    ],
    table: {
      title: 'Informal vs Formal Arabic Letter Blueprint',
      headers: ['Section', 'Informal Letter (أَخَوِيَّة)', 'Formal Letter (رَسْمِيَّة)'],
      rows: [
        ['Top Section', 'Writer’s City + Date', 'Writer Address + Date + Recipient Title'],
        ['Salutation', 'أَخِي الْعَزِيزَ / أَبِي الْكَرِيمَ + السَّلَامُ عَلَيْكُمْ', 'سَيِّدِي الْمُدِيرَ الْمُحْتَرَمَ + تَحِيَّةً طَيِّبَةً وَبَعْدُ'],
        ['Subject Line', 'Omitted', 'الْمَوْضُوعُ: طَلَبُ ... (Mandatory!)'],
        ['Opening Body', 'Health inquiry + warm feelings', 'Direct purpose: أَتَقَدَّمُ إِلَيْكُمْ بِطَلَبِ ...'],
        ['Sign-off', 'صَدِيقُكَ الْمُخْلِصُ / اِبْنُكَ الْبَارُّ', 'وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الْاِحْتِرَامِ، مُقَدِّمُ الطَّلَبِ'],
      ],
    },
    diagram: {
      title: 'Visual Layout of an Arabic Letter Page',
      ascii:
        '   ┌─────────────────────────────────────────────┐\n' +
        '   │  [ Date & Address / التَّارِيخُ وَالْعُنْوَانُ ] │\n' +
        '   │  سَيِّدِي الْمُدِيرَ الْمُحْتَرَمَ،                 │\n' +
        '   │  السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ، وَبَعْدُ:   │\n' +
        '   │  الْمَوْضُوعُ: ... (Formal Only)              │\n' +
        '   │     [ Clear Concise Body Paragraphs... ]    │\n' +
        '   │              وَتَفَضَّلُوا بِقَبُولِ الْاِحْتِرَامِ  │\n' +
        '   │              [ Signature / التَّوْقِيعُ ]    │\n' +
        '   └─────────────────────────────────────────────┘',
      description: 'Right-aligned Arabic visual balance from header down to formal sign-off.',
    },
    workedExamples: [
      {
        problem: 'Draft ONLY the formal Salutation, Subject Line, and Opening Line for a letter to your School Principal requesting 3 days of medical leave (إِجَازَة مَرَضِيَّة).',
        steps: [
          '1. Formal recipient title + polite greeting + وَبَعْدُ.',
          '2. Subject line: الْمَوْضُوعُ: طَلَبُ إِجَازَةٍ مَرَضِيَّةٍ.',
          '3. Concise polite request starting with أَرْجُو مِنْ سِيَادَتِكُمْ...',
        ],
        answer: 'سَيِّدِي مُدِيرَ الْمَدْرَسَةِ الْمُحْتَرَمَ، السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ، وَبَعْدُ.\nالْمَوْضُوعُ: طَلَبُ إِجَازَةٍ مَرَضِيَّةٍ.\nأَرْجُو مِنْ سِيَادَتِكُمْ الْمُوَافَقَةَ عَلَى مَنْحِي إِجَازَةً مَرَضِيَّةً لِمُدَّةِ ثَلَاثَةِ أَيَّامٍ بِسَبَبِ مَرَضِي.',
      },
      {
        problem: 'Adapt the informal sign-off صَدِيقُكَ الْمُخْلِصُ ("Your sincere friend" — spoken by a boy to a boy) if a GIRL writes to her FEMALE friend Zaynab.',
        steps: [
          '1. Change masculine صَدِيقُكَ ("your [m.] male friend") -> feminine صَدِيقَتُكِ ("your [f.] female friend").',
          '2. Change masculine الْمُخْلِصُ -> feminine الْمُخْلِصَةُ.',
        ],
        answer: 'صَدِيقَتُكِ الْمُخْلِصَةُ (followed by her name).',
      },
    ],
    keyPoints: [
      'Every Arabic letter requires Date/Address, appropriate Salutation, Transition (وَبَعْدُ / أَمَّا بَعْدُ), Body, Closing, and Signature.',
      'Informal letters use warm personal greetings and ask about family health; formal letters stay direct and dignified.',
      'Include a clear الْمَوْضُوعُ (Subject line) at the top of official letters.',
      'Use وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الْاِحْتِرَامِ as the classic polite formal closing.',
      'Match pronoun suffixes (-كَ vs -كِ) and adjectives accurately to BOTH writer and recipient gender!',
    ],
    topicSummary:
      'Mastering Arabic personal and official letter formats equips learners with polished cultural conventions, formal salutations, and structured communication for exams and life.',
    practiceQuestions: [
      { question: 'What is the purpose of the phrase أَمَّا بَعْدُ (or وَبَعْدُ) in an Arabic letter?', answer: 'It acts as a formal bridge separating opening greetings from the core purpose of the letter ("And to proceed...").', explanation: 'Traditional Arabic epistolary style.' },
      { question: 'State one major structural item present in a Formal Letter (رَسْمِيَّة) that is omitted in an Informal Letter.', answer: 'A concise Subject Line header (الْمَوْضُوعُ: ...) summarizing the official request.', explanation: 'Helps administrators sort files rapidly.' },
      { question: 'Translate the formal closing phrase: وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الْاِحْتِرَامِ.', answer: 'And please accept the highest respect / regards.', explanation: 'Standard Arabic formal close.' },
      { question: 'How does a son sign off affectionately at the end of a letter to his mother?', answer: 'اِبْنُكِ الْبَارُّ / اِبْنُكِ الْمُحِبُّ (Your dutiful / loving son — using feminine -كِ for mother!).', explanation: 'Remember -كِ for female recipient.' },
      { question: 'Translate into clean Arabic: "Please convey my greetings to my dear brother."', answer: 'بَلِّغْ سَلَامِي إِلَى أَخِي الْعَزِيزِ.', explanation: 'Standard warm closing line.' },
      { question: 'Why is asking "How is everyone’s health?" inappropriate in a formal scholarship application?', answer: 'Official correspondence requires crisp objectivity and respect without personal family small talk.', explanation: 'Preserve register properly.' },
    ],
  },
];
