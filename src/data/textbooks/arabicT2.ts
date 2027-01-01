import type { ExtraSubjectTopic } from '../../types';

export const ARABIC_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-arabic-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'Second Term',
    order: 9,
    title: 'Numbers & Parts of Speech (Nahw)',
    summary: 'Three Fundamental Arabic Parts of Speech (Ism, Fi’l, Harf), Arabic Cardinals 1–20, and the Famous Gender Reversal Rule for Numbers 3–10.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Arabic grammar (Nahw) enjoys astonishing mathematical clarity: every single word in the entire Arabic dictionary belongs to ONE of just three parts of speech—Ism (Noun/Adjective/Pronoun), Fi’l (Verb), or Harf (Particle)! Meanwhile, counting objects in Arabic reveals one of the language’s coolest gender surprises from 3 to 10.',
    definitions: [
      { term: 'Ism (اِسْم — Noun / Nominal)', meaning: 'Any word naming a person, place, object, idea, adjective, or pronoun that carries meaning independently WITHOUT time tense (e.g., كِتَابٌ book, زَيْدٌ Zayd).' },
      { term: 'Fi’l (فِعْل — Verb)', meaning: 'Action or state word tied directly to Past, Present/Future, or Command time (e.g., كَتَبَ he wrote, يَكْتُبُ he writes).' },
      { term: 'Harf (حَرْف — Particle)', meaning: 'Connector word (preposition, conjunction, question marker) carrying complete meaning ONLY when attached beside an Ism or Fi’l (e.g., فِي in, وَ and).' },
      { term: 'Al-‘Adad (الْعَدَد — Number)', meaning: 'The numeral word expressing quantity (one, two, three, etc.).' },
      { term: 'Al-Ma‘dud (الْمَعْدُود — Counted Noun)', meaning: 'The object being counted right after the numeral—its gender decides how numbers 3–10 behave!' },
    ],
    formulas: [
      { label: 'Universal Tri-Partite Grammar Equation', expression: 'EVERY Arabic Word = ISM (Noun/Adj)  |  FI‘L (Tense Verb)  |  HARF (Connector)', notes: 'Master this 3-way filter before analyzing any sentence!' },
      { label: 'Arabic Number-Gender Rule (3 to 10)', expression: 'Numeral (3–10) = OPPOSITE Gender of Singular Counted Noun!  +  Counted Noun becomes PLURAL Genitive (-in)', notes: 'Example: 3 Books (كِتَاب masculine sing.) -> ثَلَاثَةُ كُتُبٍ (feminine-looking "3" + plural books!).' },
    ],
    sections: [
      {
        heading: 'Identifying Ism, Fi’l, and Harf Instantly',
        paragraphs: [
          'Spot an **Ism** fast using four diagnostic badges: it accepts **Al- (الْـ)** ("the"), ends in **Tanwin (ـٌ / ـً / ـٍ)**, follows a preposition (**فِي بَيْتٍ**), or ends with round **Taa Marbutah (ة)**. Notice English separates adjectives, adverbs, and pronouns cleanly into different drawers, whereas classical **Nahw** groups them all neatly inside **Ism**!',
          'Spot a **Fi’l** by time markers: Past actions take suffixes (**كَتَبْتُ** = I wrote), Present actions begin with **أ ن ي ت** prefixes (**يَكْتُبُ** = he writes), and Commands instruct directly (**اُكْتُبْ!** = write!). Anything left acting as glue (**فِي**, **عَلَى**, **مِنْ**, **وَ**, **هَلْ**) is a **Harf**.',
        ],
      },
      {
        heading: 'Arabic Numbers 1–10 & The Famous 3–10 Polarity Flip',
        paragraphs: [
          'Numbers **1 (وَاحِدٌ / وَاحِدَةٌ)** and **2 (اِثْنَانِ / اِثْنَتَانِ)** behave as polite adjectives—matching the noun’s gender exactly (**قَلَمٌ وَاحِدٌ** one pen; **سَيَّارَةٌ وَاحِدَةٌ** one car).',
          'From **3 to 10** (**ثَلَاثَة، أَرْبَعَة، خَمْسَة، سِتَّة، سَبْعَة، ثَمَانِيَة، تِسْعَة، عَشَرَة**), polarity flips dramatically! Check the **SINGULAR** form of the counted item first: if the singular is masculine (**طَالِبٌ** male student), give the number the **ة** (**خَمْسَةُ طُلَّابٍ** = five male students). If the singular is feminine (**طَالِبَةٌ** female student), DROP **ة** from the number (**خَمْسُ طَالِبَاتٍ** = five female students)!',
        ],
      },
    ],
    typesList: [
      { name: 'Ism (Nominal Family)', description: 'Nouns, adjectives, pronouns, adverbs of time/place.', example: 'مُدَرِّسٌ (teacher), جَمِيلٌ (beautiful), هُوَ (he).' },
      { name: 'Fi’l (Verbal Family)', description: 'Past (Madi), Present/Future (Mudari‘), Imperative (Amr).', example: 'ذَهَبَ (went), يَذْهَبُ (goes), اِذْهَبْ (go!).' },
      { name: 'Harf (Particles)', description: 'Prepositions, conjunctions, negation & question particles.', example: 'مِنْ (from), إِلَى (to), هَلْ (is/do...?).' },
    ],
    characteristics: [
      'Only 3 parts of speech cover the entire Arabic language—simplifying dictionary lookup.',
      'Numbers 1 & 2 match noun gender directly and usually follow the noun as emphasis.',
      'Numbers 3–10 take OPPOSITE gender to the singular noun and force the counted noun into plural genitive.',
      'Arabic numeral digits (٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩) are read LEFT-TO-RIGHT even inside right-to-left sentences!',
    ],
    advantages: [
      'Classifying any unknown word into Ism, Fi’l, or Harf halves translation guesswork.',
      'Mastering 3–10 polarity immediately earns high WAEC/NECO Arabic grammar accuracy marks.',
      'Recognising Tanwin and Al- reliably distinguishes nouns from verbs even in unvocalized print.',
    ],
    disadvantages: [
      'Applying English plural instinct ("3 *masculine* books -> *masculine* 3") triggers errors unless checking the singular root gender.',
      'Mixed digit direction (R-to-L text vs L-to-R numbers like ٢٥ = 25) confuses careless readers initially.',
      'Teen numbers (11–19) switch counted nouns back to singular accusative (-an), adding an extra layer to remember.',
    ],
    table: {
      title: 'Arabic Numbers 1–10 with Gender Polarity Examples',
      headers: ['Number', 'With Masculine Noun (كِتَاب - Book)', 'With Feminine Noun (سَيَّارَة - Car)', 'Rule Applied'],
      rows: [
        ['1', 'كِتَابٌ وَاحِدٌ', 'سَيَّارَةٌ وَاحِدَةٌ', 'Matches gender directly'],
        ['2', 'كِتَابَانِ اِثْنَانِ', 'سَيَّارَتَانِ اِثْنَتَانِ', 'Dual + matches gender'],
        ['3', 'ثَلَاثَةُ كُتُبٍ', 'ثَلَاثُ سَيَّارَاتٍ', 'Opposite gender + plural noun'],
        ['5', 'خَمْسَةُ كُتُبٍ', 'خَمْسُ سَيَّارَاتٍ', 'Opposite gender + plural noun'],
        ['7', 'سَبْعَةُ كُتُبٍ', 'سَبْعُ سَيَّارَاتٍ', 'Opposite gender + plural noun'],
        ['10', 'عَشَرَةُ كُتُبٍ', 'عَشْرُ سَيَّارَاتٍ', 'Opposite gender + plural noun'],
      ],
    },
    diagram: {
      title: 'Three-Way Nahw Classification Decision Tree',
      ascii:
        '            [ ANY ARABIC WORD ]\n' +
        '          /          |          \\\n' +
        '   Accepts Al-/Tanwin?   Shows Time?   Linker Only?\n' +
        '         |                   |               |\n' +
        '     [ ISM ]             [ FI‘L ]        [ HARF ]\n' +
        '   (قَلَمٌ, هُوَ)        (كَتَبَ, يَقْرَأُ)   (فِي, إِلَى, وَ)',
      description: 'Every Arabic sentence combines these three building blocks systematically.',
    },
    workedExamples: [
      {
        problem: 'Classify each word in the sentence: ذَهَبَ أَحْمَدُ إِلَى الْمَدْرَسَةِ ("Ahmad went to the school") into Ism, Fi’l, or Harf.',
        steps: [
          '1. ذَهَبَ ("went"): expresses past action tied to time -> Fi’l (Verb).',
          '2. أَحْمَدُ ("Ahmad"): proper name of a person -> Ism (Noun).',
          '3. إِلَى ("to"): spatial directional preposition with no independent time -> Harf (Particle).',
          '4. الْمَدْرَسَةِ ("the school"): begins with الْـ (Al-) and ends with ة -> Ism (Noun).',
        ],
        answer: 'ذَهَبَ = Fi’l; أَحْمَدُ = Ism; إِلَى = Harf; الْمَدْرَسَةِ = Ism.',
      },
      {
        problem: 'Translate correctly into Arabic: "four male teachers" (teacher = مُعَلِّمٌ) and "four female teachers" (female teacher = مُعَلِّمَةٌ).',
        steps: [
          '1. Check singular gender of مُعَلِّمٌ: masculine -> give number 4 (أَرْبَعَة) the feminine ة, pluralize teachers -> أَرْبَعَةُ مُعَلِّمِينَ.',
          '2. Check singular gender of مُعَلِّمَةٌ: feminine -> DROP ة from number 4 (أَرْبَعُ), pluralize teachers -> أَرْبَعُ مُعَلِّمَاتٍ.',
        ],
        answer: 'أَرْبَعَةُ مُعَلِّمِينَ (4 male teachers); أَرْبَعُ مُعَلِّمَاتٍ (4 female teachers).',
      },
    ],
    keyPoints: [
      'Every Arabic word is either an Ism (noun/adjective/pronoun), Fi’l (tense verb), or Harf (particle).',
      'Words starting with Al- (الْـ) or ending in Tanwin (ٌ / ً / ٍ) are ALWAYS Ism.',
      'Numbers 1 and 2 agree strictly in gender with the noun they qualify.',
      'Numbers 3–10 take the OPPOSITE gender of the singular noun and put the counted noun into plural genitive.',
      'Numbers 11–19 switch the counted noun to singular accusative (-an)!',
    ],
    topicSummary:
      'Arabic grammar classifies every vocabulary item cleanly into Ism, Fi’l, or Harf, while counting from 3 to 10 follows the hallmark gender-reversal rule paired with plural genitive counted nouns.',
    practiceQuestions: [
      { question: 'Name the three parts of speech in classical Arabic grammar (Nahw).', answer: 'Ism (Noun), Fi’l (Verb), and Harf (Particle).', explanation: 'Known as Aqsam al-Kalimah.' },
      { question: 'State two instant visual clues that prove a word is an Ism.', answer: 'Presence of Al- (الْـ) at the beginning or Tanwin (ٌ / ً / ٍ) at the end.', explanation: 'Verbs never take Al- or Tanwin.' },
      { question: 'How does the gender of numbers 3–10 relate to the counted noun?', answer: 'It takes the OPPOSITE gender to the SINGULAR form of the counted noun.', explanation: 'Masc. singular noun -> fem. number; fem. singular noun -> masc. number.' },
      { question: 'Translate correctly: "six pens" (pen = قَلَمٌ m., pl. أَقْلَامٌ).', answer: 'سِتَّةُ أَقْلَامٍ (sittatu aqlamin).', explanation: 'Singular قَلَمٌ is masculine, so "six" carries ة.' },
      { question: 'Translate correctly: "three rooms" (room = غُرْفَةٌ f., pl. غُرَفٌ).', answer: 'ثَلَاثُ غُرَفٍ (thalathu ghurafin).', explanation: 'Singular غُرْفَةٌ is feminine, so "three" drops ة.' },
      { question: 'Which part of speech is فِي ("in") and why?', answer: 'Harf (particle), because it expresses spatial relation only when paired with a noun and shows no time tense.', explanation: 'Specifically Harf Jarr (preposition).' },
    ],
  },
  {
    id: 'sss-arabic-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'Second Term',
    order: 10,
    title: 'Past Tense Verbs (Al-Fi’l al-Madi)',
    summary: '3-Letter Root Triliteral Verb Pattern (Fa-‘A-La), Conjugating Al-Fi’l al-Madi for I, You, He, She, We, and They via Subject Suffixes.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Think of every Arabic Past Tense verb (Al-Fi’l al-Madi) as a neat Lego core! Over 90% of Arabic verbs rest on a 3-consonant skeleton represented by **ف-ع-ل** (**فَعَلَ** = he did). To say *I wrote, you wrote, she wrote, we wrote*, you never insert separate pronouns—just snap short vowel-consonant tails onto the end of that 3-letter root!',
    definitions: [
      { term: 'Al-Fi’l al-Madi (الْفِعْلُ الْمَاضِي)', meaning: 'Past tense verb denoting an action fully completed before the time of speaking (e.g., كَتَبَ = he wrote).' },
      { term: 'Root / Triliteral (الثُّلَاثِي)', meaning: 'The bare 3-consonant dictionary skeleton carrying core meaning, such as ك-ت-ب (writing) or د-ر-س (studying).' },
      { term: 'Damir Muttasil (Attached Subject Pronoun)', meaning: 'Suffix attached onto the end of the past verb telling WHO performed the action (-تُ I, -تَ you m., -تِ you f., -نَا we, -وا they m.).' },
      { term: 'Taa at-Ta’nith (تَاءُ التَّأْنِيث)', meaning: 'Silent suffix **ـتْ** placed after the verb ONLY for 3rd-person singular "she" (كَتَبَتْ = she wrote).' },
      { term: 'Alif al-Fariqah (أَلِفُ الْفَارِقَة)', meaning: 'Silent trailing Alif written directly after plural **ـوا** on verbs (كَتَبُوا = they wrote) to distinguish verbs from nouns.' },
    ],
    formulas: [
      { label: 'Past Tense Suffix Conjugation Formula', expression: '3-Letter Stem + Attached Subject Suffix  |  كَتَبَ (He) -> كَتَبْتُ (I) / كَتَبْتَ (You m.) / كَتَبَتْ (She) / كَتَبْنَا (We) / كَتَبُوا (They)', notes: 'Notice how the 3rd consonant becomes SILENT (Sukun ْ) before suffixes starting with -تُ, -تَ, -تِ, -نَا!' },
      { label: 'Basic Verbal Sentence Word Order (VSO)', expression: 'PAST VERB + SUBJECT (Nominative -u) + OBJECT (Accusative -a)  |  كَتَبَ الطَّالِبُ الدَّرْسَ (Wrote the-student the-lesson)', notes: 'In classical Arabic, putting the verb FIRST is the natural style!' },
    ],
    sections: [
      {
        heading: 'How the 3-Letter Base Represents "He Did"',
        paragraphs: [
          'Arabic dictionaries do NOT list verbs as "to write"—they list the bare 3rd-person masculine singular Past form: **كَتَبَ** ("he wrote"), **قَرَأَ** ("he read"), **ذَهَبَ** ("he went"), **شَرِبَ** ("he drank"). Watch the middle vowel carefully: most roots use **فَعَلَ** (*a-a-a*, e.g., **كَتَبَ**), some use **فَعِلَ** (*a-i-a*, e.g., **شَرِبَ** = drank, **فَهِمَ** = understood), and a few use **فَعُلَ** (*a-u-a*, e.g., **كَبُرَ** = grew big).',
          'Because **كَتَبَ** has NO extra prefix or suffix, even a single lone word **كَتَبَ** already counts as a complete two-part sentence ("He wrote")!',
        ],
      },
      {
        heading: 'Attaching Subject Suffixes (All Key Persons)',
        paragraphs: [
          'Look closely at the third root letter (**ب** in **كَتَبَ**) when you add speaker/listener endings: **ب** drops its vowel into a **Sukun (بْ)**! Thus: **كَتَبْتُ** (*katabtu* = I wrote), **كَتَبْتَ** (*katabta* = you m. wrote), **كَتَبْتِ** (*katabti* = you f. wrote), **كَتَبْنَا** (*katabna* = we wrote).',
          'For 3rd person: **كَتَبَ** (*kataba* = he wrote), **كَتَبَتْ** (*katabat* = she wrote — keeps Fathah before silent **تْ**!), and **كَتَبُوا** (*katabu* = they m. wrote — Dammah + Waw + silent protective Alif!). Note: whenever **كَتَبَ / كَتَبَتْ** stands BEFORE an explicit named plural subject (**كَتَبَ الطُّلَّابُ** = the students wrote), keep the verb SINGULAR in number!',
        ],
      },
    ],
    typesList: [
      { name: 'Pattern فَعَلَ (Fa-‘a-la)', description: 'All three consonants carry Fathah; commonest active transitive verbs.', example: 'كَتَبَ (wrote), فَتَحَ (opened), جَلَسَ (sat).' },
      { name: 'Pattern فَعِلَ (Fa-‘i-la)', description: 'Middle letter takes Kasrah; often states, feelings, or eating/drinking.', example: 'شَرِبَ (drank), عَلِمَ (knew), فَهِمَ (understood).' },
      { name: 'Negated Past (مَا + Madi)', description: 'Place simple negative particle مَا before any past verb to mean "did not".', example: 'مَا ذَهَبَ أَحْمَدُ (Ahmad did not go).' },
    ],
    characteristics: [
      'Past tense ALWAYS marks person/number/gender strictly via SUFFIXES (never prefixes).',
      'Root letters never vanish inside standard regular triliteral past conjugation.',
      'Verb before explicit plural noun stays singular in number (كَتَبَ الطُّلَّابُ, NOT *كَتَبُوا الطُّلَّابُ*).',
      'Only three middle vowels exist in base triliteral roots: -a-, -i-, or -u-.',
    ],
    advantages: [
      'Memorizing 7 suffixes unlocks past tense across THOUSANDS of Arabic verbs effortlessly.',
      'Suffixes pack subject pronouns cleanly inside the verb without repeating أَنَا / أَنْتَ.',
      'Clear distinction between singular "I" (-tu) and "you m." (-ta) / "you f." (-ti) via crisp vowel endings.',
    ],
    disadvantages: [
      'Leaving out Sukun on the 3rd consonant before -tu/-ta/-na distorts pronunciation.',
      'Forgetting the silent Alif at the end of plural verbs (-وا) counts as an orthographic error in WAEC exams.',
      'Translating "the boys went" word-for-word in VSO order traps beginners into pluralizing the leading verb incorrectly.',
    ],
    table: {
      title: 'Past Tense Suffix Conjugation Chart (Root: ك-ت-ب "to write")',
      headers: ['Person / Pronoun', 'Suffix', 'Conjugated Verb', 'Transliteration & Meaning'],
      rows: [
        ['أَنَا (I)', 'ـتُ', 'كَتَبْتُ', 'katabtu (I wrote)'],
        ['أَنْتَ (You m.s.)', 'ـتَ', 'كَتَبْتَ', 'katabta (You wrote)'],
        ['أَنْتِ (You f.s.)', 'ـتِ', 'كَتَبْتِ', 'katabti (You wrote)'],
        ['هُوَ (He)', 'ـَ (bare)', 'كَتَبَ', 'kataba (He wrote)'],
        ['هِيَ (She)', 'ـَتْ', 'كَتَبَتْ', 'katabat (She wrote)'],
        ['نَحْنُ (We)', 'ـنَا', 'كَتَبْنَا', 'katabna (We wrote)'],
        ['هُمْ (They m.p.)', 'ـُوا', 'كَتَبُوا', 'katabu (They wrote)'],
      ],
    },
    diagram: {
      title: 'Past Verb Anatomy Diagram: كَتَبْتُ ("I wrote")',
      ascii:
        '   [ كَـتَـبْ ]   +   [ ـتُ ]\n' +
        '    Root Stem         Subject Suffix\n' +
        '   ("wrote")            ("I")\n' +
        '   (3rd letter carries Sukun ْ before -تُ / -تَ / -تِ / -نَا)',
      description: 'Every triliteral past verb splits cleanly into 3-letter root + attached pronoun tail.',
    },
    workedExamples: [
      {
        problem: 'Conjugate the verb فَهِمَ ("he understood") for: (a) I, (b) You (female), (c) She, (d) We.',
        steps: [
          '(a) I (أَنَا): Keep root فَهِـ + put Sukun on م + add ـتُ -> فَهِمْتُ (fahimtu = I understood).',
          '(b) You f. (أَنْتِ): Add ـتِ -> فَهِمْتِ (fahimti = You understood).',
          '(c) She (هِيَ): Keep Fathah on م + add silent ـتْ -> فَهِمَتْ (fahimat = She understood).',
          '(d) We (نَحْنُ): Put Sukun on م + add ـنَا -> فَهِمْنَا (fahimna = We understood).',
        ],
        answer: '(a) فَهِمْتُ ; (b) فَهِمْتِ ; (c) فَهِمَتْ ; (d) فَهِمْنَا.',
      },
      {
        problem: 'Translate into clean VSO Arabic: "Fatimah drank the milk" (drink = شَرِبَ, milk = اللَّبَنَ).',
        steps: [
          '1. Place verb first matching subject’s gender (Fatimah = feminine -> شَرِبَتْ).',
          '2. Subject in Nominative (-u): فَاطِمَةُ.',
          '3. Object in Accusative (-a): اللَّبَنَ.',
        ],
        answer: 'شَرِبَتْ فَاطِمَةُ اللَّبَنَ.',
      },
    ],
    keyPoints: [
      'Arabic dictionary verbs are anchored in the 3rd-person masculine singular Past (e.g., كَتَبَ = he wrote).',
      'Past tense encodes WHO did the action purely via SUFFIXES attached to the right-to-left end.',
      'Before -تُ (I), -تَ (you m.), -تِ (you f.), and -نَا (we), the final root consonant ALWAYS takes Sukun (ْ).',
      'In VSO sentences, a verb placed BEFORE an explicit plural noun stays singular (only matching gender!).',
      'Negate any past tense sentence simply by placing مَا before the verb.',
    ],
    topicSummary:
      'Al-Fi’l al-Madi anchors completed past actions around a 3-consonant root, encoding subject person, gender, and number seamlessly through standardized attached suffixes.',
    practiceQuestions: [
      { question: 'What is the dictionary base form of any Arabic verb?', answer: '3rd-person masculine singular Past Tense (e.g., كَتَبَ = "he wrote").', explanation: 'Contains bare 3 consonants with no affixes.' },
      { question: 'Distinguish between كَتَبْتُ, كَتَبْتَ, and كَتَبْتِ.', answer: 'كَتَبْتُ = I wrote; كَتَبْتَ = you (male) wrote; كَتَبْتِ = you (female) wrote.', explanation: 'Three different vowels on final ت change meaning completely.' },
      { question: 'Translate into Arabic: "We went to the market" (went = ذَهَبَ, market = السُّوقِ).', answer: 'ذَهَبْنَا إِلَى السُّوقِ.', explanation: '-نَا attaches with Sukun on ب.' },
      { question: 'Why is the Alif written at the end of دَخَلُوا ("they entered")?', answer: 'It is Alif al-Fariqah, a silent spelling marker distinguishing plural verbs ending in ـوا from nouns.', explanation: 'Never pronounced.' },
      { question: 'Correct the error: ذَهَبُوا التَّلَامِيذُ إِلَى الْمَدْرَسَةِ.', answer: 'ذَهَبَ التَّلَامِيذُ إِلَى الْمَدْرَسَةِ.', explanation: 'Verb preceding explicit plural noun must remain singular!' },
      { question: 'How do you say "He did not read the book" using مَا?', answer: 'مَا قَرَأَ الْكِتَابَ.', explanation: 'Place مَا directly before the past verb.' },
    ],
  },
  {
    id: 'sss-arabic-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'Second Term',
    order: 11,
    title: 'Present Tense Verbs (Al-Mudari’)',
    summary: '4 Present-Tense Prefixes (أ ن ي ت — "Anaytu"), Present/Ongoing vs Future Tense with Sa-/Sawfa, and Conjugation Across Persons.',
    readMinutes: 17,
    notes: [],
    introduction:
      'While the Past tense bolts endings onto the BACK of a verb, the Present & Ongoing tense (**Al-Fi’l al-Mudari‘**) places one of four magic **Front Badges**—memorized across Africa and the Middle East by the catchy mnemonic **أَنَيْتُ (A-N-Y-T)**! Better still, adding one tiny letter **سَـ (sa-)** turns present tense effortlessly into the future!',
    definitions: [
      { term: 'Al-Fi’l al-Mudari‘ (الْفِعْلُ الْمُضَارِع)', meaning: 'Arabic imperfect verb expressing ongoing present actions ("he is writing") OR habitual present ("he writes"), default ending in Dammah (-u).' },
      { term: 'Huruf al-Mudara‘ah (أ ن ي ت)', meaning: 'The 4 obligatory prefixes launching every present-tense verb: أَ (I), نَـ (We), يَـ (He/They m.), تَـ (She/You).' },
      { term: 'Sa- / Sawfa (سَـ / سَوْفَ)', meaning: 'Future particles placed straight before a Mudari‘ verb: سَـ for near future ("soon"), سَوْفَ for distant future ("will").' },
      { term: 'Lam / Lan (لَمْ / لَنْ)', meaning: 'Negation particles before Mudari‘: لَا negates present ("does not"), لَنْ negates future ("will never"), لَمْ negates past meaning!' },
      { term: 'Raf‘ (Default Nominative Mood)', meaning: 'Regular singular Mudari‘ verbs naturally end in Dammah (يَكْتُبُ = he writes) unless changed by particles.' },
    ],
    formulas: [
      { label: 'Present Tense Frame (A-N-Y-T Prefixes)', expression: 'أَ (I)  |  نَـ (We)  |  يَـ (He)  |  تَـ (She / You m.)   +  Sukun on 1st Root Letter  +  -u Ending!', notes: 'Look at كَتَبَ -> يَكْتُبُ (First root letter ك gets Sukun ْ, end gets Dammah ُ!).' },
      { label: 'Near & Distant Future Shortcut', expression: 'سَـ + Present Verb (Near Future)   OR   سَوْفَ + Present Verb (Distant Future)  |  سَيَذْهَبُ = He will go soon', notes: 'No separate "future conjugation table" exists—just attach سَـ!' },
    ],
    sections: [
      {
        heading: 'Mastering the 4 Prefixes (أَنَيْتُ — Anaytu)',
        paragraphs: [
          'Compare Past vs Present cleanly on **كَتَبَ** (*kataba* = he wrote): slap **يَـ** in front, silence the first root letter **كْ**, and end in Dammah -> **يَكْتُبُ** (*yaktubu* = he writes / is writing). Swap the front badge cleanly across subjects: **أَكْتُبُ** (*aktubu* = I write), **نَكْتُبُ** (*naktubu* = we write), **تَكْتُبُ** (*taktubu* = she writes OR you [male] write)!',
          'How do listeners avoid mixing up "she writes" (**تَكْتُبُ**) with "you (male) write" (**تَكْتُبُ**)? Context or explicit pronouns (**هِيَ تَكْتُبُ** vs **أَنْتَ تَكْتُبُ**) remove all doubt instantly! Meanwhile, **you (female)** adds both **تَـ** in front AND **ـِينَ** at the end (**تَكْتُبِينَ**), while **they (male)** takes **يَـ** + **ـُونَ** (**يَكْتُبُونَ**).',
        ],
      },
      {
        heading: 'Present, Future & Negation Made Simple',
        paragraphs: [
          'Arabic handles both simple present ("Ahmad reads daily") and continuous present ("Ahmad is reading right now") using ONE identical **Mudari‘** form (**يَقْرَأُ**), adding **الْآنَ** (*al-an* = now) or **كُلَّ يَوْمٍ** (every day) whenever you want to specify!',
          'Need future tense? Glue **سَـ** straight onto the verb (**سَأَكْتُبُ** = I will write soon) or place **سَوْفَ** before it (**سَوْفَ نُسَافِرُ** = we shall travel). To negate present facts cleanly, place **لَا** directly before the verb (**لَا أَفْهَمُ** = I do not understand).',
        ],
      },
    ],
    typesList: [
      { name: 'Present Simple & Continuous', description: 'Unmodified Mudari‘ ending in Dammah (-u).', example: 'يَدْرُسُ الطَّالِبُ الْآنَ (The student is studying now).' },
      { name: 'Near Future (سَـ)', description: 'Attached single-letter prefix indicating upcoming action.', example: 'سَأَزُورُ جَدِّي غَدًا (I will visit my grandfather tomorrow).' },
      { name: 'Present Negation (لَا + Mudari‘)', description: 'Simple present/habitual negation leaving the final Dammah unchanged.', example: 'لَا يَشْرَبُ الْقَهْوَةَ (He does not drink coffee).' },
    ],
    characteristics: [
      'Prefix vowels are ALWAYS Fathah (أَ نَ يَ تَ) for basic 3-letter root verbs (becomes Dammah يُ only on 4-letter causative roots!).',
      'First root letter almost ALWAYS carries Sukun (ْ) immediately after the A-N-Y-T prefix (يَذْهَبُ, يَفْتَحُ).',
      'Unchanged singular Mudari‘ ALWAYS ends in Dammah (-u) unless affected by subjunctive/jussive particles.',
      'Context distinguishes identical 3rd-fem.-sing. (هِيَ تَكْتُبُ) and 2nd-masc.-sing. (أَنْتَ تَكْتُبُ).',
    ],
    advantages: [
      'One single tense covers BOTH English simple present ("writes") and continuous ("is writing").',
      'Future tense requires learning zero new endings—just add سَـ or سَوْفَ.',
      'Mnemonic "أَنَيْتُ" guarantees you never forget the 4 allowed present prefixes.',
    ],
    disadvantages: [
      'The middle vowel of the Mudari‘ (e.g., يَكْتُبُ with u, يَجْلِسُ with i, يَفْتَحُ with a) cannot be guessed blindly—it must be learned from dictionaries.',
      'Forgetting the extra ـِينَ ending for feminine "you" leads to using masculine تَكْتُبُ for women incorrectly.',
      'Confusing present negation (لَا) with future emphatic negation (لَنْ) drops grammar marks.',
    ],
    table: {
      title: 'Present Tense Conjugation Chart (Root: د-ر-س "to study")',
      headers: ['Pronoun', 'Prefix + Suffix', 'Conjugated Verb', 'Meaning'],
      rows: [
        ['أَنَا (I)', 'أَـ ... ُ', 'أَدْرُسُ', 'I study / am studying'],
        ['أَنْتَ (You m.)', 'تَـ ... ُ', 'تَدْرُسُ', 'You (m.) study'],
        ['أَنْتِ (You f.)', 'تَـ ... ـِينَ', 'تَدْرُسِينَ', 'You (f.) study'],
        ['هُوَ (He)', 'يَـ ... ُ', 'يَدْرُسُ', 'He studies'],
        ['هِيَ (She)', 'تَـ ... ُ', 'تَدْرُسُ', 'She studies'],
        ['نَحْنُ (We)', 'نَـ ... ُ', 'نَدْرُسُ', 'We study'],
        ['هُمْ (They m.)', 'يَـ ... ـُونَ', 'يَدْرُسُونَ', 'They (m.) study'],
      ],
    },
    diagram: {
      title: 'Mudari‘ Prefix Wheel: أَنَيْتُ (A-N-Y-T)',
      ascii:
        '       أَ  = I           (أَكْتُبُ)\n' +
        '       نَـ = We          (نَكْتُبُ)\n' +
        '       يَـ = He / They   (يَكْتُبُ / يَكْتُبُونَ)\n' +
        '       تَـ = She / You   (تَكْتُبُ / تَكْتُبِينَ)',
      description: 'Every single Mudari‘ verb starts exclusively with one of these 4 letters.',
    },
    workedExamples: [
      {
        problem: 'Convert Past Tense ذَهَبَ ("he went") -> Present ("he goes", middle vowel "a") for: (a) I, (b) We, (c) You (female), (d) Future "He will go soon".',
        steps: [
          'Base 3rd sing. Present: يَذْهَبُ (first root ذ takes Sukun, middle ه takes a, end takes u).',
          '(a) I: Swap يَـ for أَ -> أَذْهَبُ.',
          '(b) We: Swap يَـ for نَـ -> نَذْهَبُ.',
          '(c) You (female): Use تَـ ... ـِينَ -> تَذْهَبِينَ.',
          '(d) Future: Attach سَـ directly -> سَيَذْهَبُ.',
        ],
        answer: '(a) أَذْهَبُ ; (b) نَذْهَبُ ; (c) تَذْهَبِينَ ; (d) سَيَذْهَبُ.',
      },
      {
        problem: 'Negate the sentence يَشْرَبُ عَلِيٌّ الشَّايَ ("Ali drinks tea") cleanly in the present.',
        steps: [
          '1. Place present negative particle لَا straight before the Mudari‘ verb.',
          '2. Final Dammah (-u) remains untouched.',
        ],
        answer: 'لَا يَشْرَبُ عَلِيٌّ الشَّايَ (Ali does not drink tea).',
      },
    ],
    keyPoints: [
      'Every Arabic Present verb (Al-Mudari‘) begins strictly with أَ, نَـ, يَـ, or تَـ (أَنَيْتُ).',
      'First root letter after the prefix almost always takes Sukun (ْ).',
      'Regular singular Mudari‘ ends in Dammah (-u); "you (f.)" adds -ِينَ; "they (m.)" adds -ُونَ.',
      'Prefixing سَـ or placing سَوْفَ before Mudari‘ cleanly expresses future tense.',
      'Use لَا before Mudari‘ to negate present habitual or ongoing actions.',
    ],
    topicSummary:
      'Al-Fi’l al-Mudari‘ expresses ongoing, habitual, and future actions through the four ANAYTU prefixes, unified inflection endings, and instant future/negation particles.',
    practiceQuestions: [
      { question: 'List the four letters summed up by the mnemonic أَنَيْتُ and state which pronoun each represents.', answer: 'أَ (I), نَـ (We), يَـ (He/They m.), تَـ (She/You).', explanation: 'Known as Huruf al-Mudara‘ah.' },
      { question: 'Translate: نَقْرَأُ الْقُرْآنَ كُلَّ صَبَاحٍ.', answer: 'We read the Qur’an every morning.', explanation: 'نَـ prefix = We.' },
      { question: 'How do you convert يَكْتُبُ ("he writes") into "he will write soon"?', answer: 'سَيَكْتُبُ (sayaktubu).', explanation: 'Just attach سَـ.' },
      { question: 'Which two English sentences can تَشْرَبُ المَاءَ mean depending on context?', answer: '"She is drinking / drinks water" OR "You (male) are drinking / drink water".', explanation: '3rd feminine and 2nd masculine singular share تَـ prefix.' },
      { question: 'How do you say "You (female) study Arabic" using د-ر-س?', answer: 'أَنْتِ تَدْرُسِينَ اللُّغَةَ الْعَرَبِيَّةَ.', explanation: 'Feminine 2nd person requires تَـ prefix + ـِينَ suffix.' },
      { question: 'Negate in present tense: أَفْهَمُ هَذَا السُّؤَالَ ("I understand this question").', answer: 'لَا أَفْهَمُ هَذَا السُّؤَالَ.', explanation: 'Place لَا directly in front.' },
    ],
  },
  {
    id: 'sss-arabic-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'Second Term',
    order: 12,
    title: 'Imperative & Prohibition Forms',
    summary: 'Deriving Direct Commands (Al-Amr) from the Present Verb via Hamzat al-Wasl and Issuing Negative Prohibitions (An-Nahy) with La + Sukun.',
    readMinutes: 16,
    notes: [],
    introduction:
      '"Open your book!" "Sit down!" "Do not speak loudly!" Commanding and forbidding in Arabic follow a wonderfully logical step-by-step recipe. Instead of memorizing separate irregular commands, simply take the Present "you" verb (**تَكْتُبُ**), chop off its front **تَـ**, drop the final vowel into a crisp **Sukun**, and watch how neatly **Al-Amr** springs to life!',
    definitions: [
      { term: 'Fi’l al-Amr (فِعْلُ الْأَمْر)', meaning: 'The Imperative Command verb addressed strictly to the 2nd person ("you"), demanding future action (e.g., اُكْتُبْ = Write!).' },
      { term: 'Hamzat al-Wasl (ا — Prosthetic Alif)', meaning: 'Supporting starter vowel placed ONLY when chopping off تَـ leaves an unpronounceable silent Sukun consonant (e.g., تَـكْتُبُ -> كْتُبْ needs اُ -> اُكْتُبْ!).' },
      { term: 'An-Nahy (النَّهْي — Prohibition)', meaning: 'Negative command meaning "Do NOT ...!", formed by placing لَا + Jussive verb ending in Sukun (لَا تَكْتُبْ! = Do not write!).' },
      { term: 'Jussive Mood (Al-Jazm)', meaning: 'Verb mood marked by a final Sukun (ْ) on singular verbs or dropping trailing Nun (ن) on plurals/feminine "you".' },
      { term: 'Vocative Particle (يَا)', meaning: 'Polite "O..." call placed directly before a name when giving instructions (يَا مُحَمَّدُ، اِقْرَأْ! = O Muhammad, read!).' },
    ],
    formulas: [
      { label: '3-Step Imperative (Al-Amr) Derivation Recipe', expression: 'Start with تَـ + Present ("You"):  تَكْتُبُ -> Drop تَـ -> كْتُبُ -> End in Sukun (ْ) -> Add اُ / اِ! -> اُكْتُبْ!', notes: 'Prosthetic Alif takes DAMMAH (اُ) ONLY if the middle root vowel is Dammah (يَكْتُبُ -> اُكْتُبْ!); otherwise it ALWAYS takes KASRAH (اِ) (يَفْتَحُ -> اِفْتَحْ! / يَجْلِسُ -> اِجْلِسْ!)!' },
      { label: 'Prohibition Formula (An-Nahy: "Do NOT!")', expression: 'لَا  +  Present "You" Verb  +  Final SUKUN (ْ)  |  لَا تَجْلِسْ! (Do not sit!)', notes: 'Contrast carefully: لَا تَكْتُبُ (-u) = statement ("You are not writing"); لَا تَكْتُبْ (-ْ) = command ("Do NOT write!").' },
    ],
    sections: [
      {
        heading: 'How to Build Any Regular Command (Al-Amr) Step by Step',
        paragraphs: [
          'Arabic dislikes starting words with a silent consonant cluster (**كْتُبْ** is impossible to pronounce cleanly!). Therefore, once you slice off **تَـ** from **تَدْخُلُ** ("you enter") and freeze the end into **Sukun** (**دْخُلْ**), look at the middle vowel of the verb: is it **Dammah (ُ)** as in **دْخُلْ** or **كْتُبْ**? Then put **Dammah** on your helper Alif: **اُدْخُلْ!** (Enter!), **اُكْتُبْ!** (Write!).',
          'Is the middle vowel **Fathah (َ)** (**تَفْتَحُ**, **تَقْرَأُ**, **تَذْهَبُ**) or **Kasrah (ِ)** (**تَجْلِسُ**, **تَغْسِلُ**)? Then put **Kasrah** underneath your helper Alif: **اِفْتَحْ!** (Open!), **اِقْرَأْ!** (Read!), **اِجْلِسْ!** (Sit!). Watch when addressing a girl (**أَنْتِ**): simply attach **ـي** onto the command (**اُكْتُبِي!** = Write, f.!), or **ـوا** for a group (**اُكْتُبُوا!** = Write, plural!).',
        ],
      },
      {
        heading: 'How Prohibition (An-Nahy) Works Without Dropping تَـ',
        paragraphs: [
          'Giving a negative order ("Don’t open the window!") is even easier: keep the full Present "you" verb (**تَفْتَحُ**), keep **تَـ** intact, place **لَا** in front, and chop the final Dammah into **Sukun**: **لَا تَفْتَحْ!** (**Do not open!**).',
          'For a female listener (**تَفْتَحِينَ**), drop the final **ن** leaving **لَا تَفْتَحِي!**; for a plural class (**تَفْتَحُونَ**), drop **ن** and add silent Alif: **لَا تَفْتَحُوا!** (Do not open, all of you!). Notice the tiny vowel difference separating calm statement **لَا تَكْذِبُ** ("You aren’t lying") from stern rule **لَا تَكْذِبْ!** ("Do not lie!").',
        ],
      },
    ],
    typesList: [
      { name: 'Amr with Helper اُ (Dammah)', description: 'Used strictly when middle root letter carries Dammah in Present tense.', example: 'تَشْكُرُ -> اُشْكُرْ (Be grateful!), تَنْظُرُ -> اُنْظُرْ (Look!).' },
      { name: 'Amr with Helper اِ (Kasrah)', description: 'Used whenever middle root letter carries Fathah OR Kasrah in Present tense.', example: 'تَسْمَعُ -> اِسْمَعْ (Listen!), تَغْسِلُ -> اِغْسِلْ (Wash!).' },
      { name: 'An-Nahy (Negative Command)', description: 'Particle لَا + Jussive 2nd-person Mudari‘ ending in Sukun or dropped Nun.', example: 'لَا تَلْعَبْ فِي الصَّفِّ! (Do not play in class!).' },
    ],
    characteristics: [
      'True imperatives (Al-Amr) are NEVER issued to 1st or 3rd persons directly—strictly 2nd person ("you").',
      'Helper Alif in basic Form I commands NEVER takes Fathah—ONLY اُ or اِ!',
      'Feminine singular commands drop trailing ن -> end in ـي (اِقْرَئِي / لَا تَقْرَئِي).',
      'When joining words rapidly in speech, Hamzat al-Wasl’s short vowel blends silently (يَا أَحْمَدُ اقْرَأْ!).',
    ],
    advantages: [
      'Deriving commands mechanically from the Present tense avoids guessing irregular forms.',
      'Crisp single-word commands make classroom Arabic interaction lively and effortless.',
      'Matching Jussive rules unite both commands and prohibitions under one coherent grammar family.',
    ],
    disadvantages: [
      'Misreading middle Fathah verbs like اِفْتَحْ as *اَفْتَحْ* (which means "I open"!) causes embarrassing mix-ups.',
      'Forgetting to switch final Dammah to Sukun turns a strict prohibition into a flat descriptive statement.',
      'Hollow weak verbs (e.g., قُلْ "Say!" from يَقُولُ) shrink slightly, surprising novices at first.',
    ],
    table: {
      title: 'Present Verb -> Command (Amr) -> Prohibition (Nahy) Transformer',
      headers: ['Present ("You m.")', 'Middle Vowel', 'Command (Do!)', 'Prohibition (Do NOT!)'],
      rows: [
        ['تَكْتُبُ (write)', 'u (Dammah)', 'اُكْتُبْ', 'لَا تَكْتُبْ'],
        ['تَشْكُرُ (thank)', 'u (Dammah)', 'اُشْكُرْ', 'لَا تَشْكُرْ'],
        ['تَجْلِسُ (sit)', 'i (Kasrah)', 'اِجْلِسْ', 'لَا تَجْلِسْ'],
        ['تَغْسِلُ (wash)', 'i (Kasrah)', 'اِغْسِلْ', 'لَا تَغْسِلْ'],
        ['تَفْتَحُ (open)', 'a (Fathah)', 'اِفْتَحْ', 'لَا تَفْتَحْ'],
        ['تَقْرَأُ (read)', 'a (Fathah)', 'اِقْرَأْ', 'لَا تَقْرَأْ'],
      ],
    },
    diagram: {
      title: 'Command Helper Vowel Decision Check',
      ascii:
        '   Present: تَـ [1st] [2nd] [3rd]\n' +
        '                      ^\n' +
        '           Check 2nd Root Vowel!\n' +
        '             /                \\\n' +
        '       Is it U (ُ)?        Is it A (َ) or I (ِ)?\n' +
        '           |                        |\n' +
        '    Start with اُ             Start with اِ\n' +
        '   (اُدْخُلْ, اُكْتُبْ)        (اِفْتَحْ, اِجْلِسْ)',
      description: 'Never put Fathah (اَ) on a basic 3-letter imperative helper Alif!',
    },
    workedExamples: [
      {
        problem: 'Convert these three Present verbs into singular male Commands: (a) تَسْمَعُ ("you hear"); (b) تَدْخُلُ ("you enter"); (c) تَنْزِلُ ("you descend").',
        steps: [
          '(a) تَسْمَعُ -> drop تَـ -> سْمَعْ -> middle vowel on م is Fathah (َ) -> helper takes Kasrah (اِ) -> اِسْمَعْ!',
          '(b) تَدْخُلُ -> drop تَـ -> دْخُلْ -> middle vowel on خ is Dammah (ُ) -> helper takes Dammah (اُ) -> اُدْخُلْ!',
          '(c) تَنْزِلُ -> drop تَـ -> نْزِلْ -> middle vowel on ز is Kasrah (ِ) -> helper takes Kasrah (اِ) -> اِنْزِلْ!',
        ],
        answer: '(a) اِسْمَعْ ; (b) اُدْخُلْ ; (c) اِنْزِلْ.',
      },
      {
        problem: 'Give the Prohibition ("Do not...") to a group of students (plural) for: (a) تَلْعَبُونَ ("you play"), (b) تَخْرُجُونَ ("you go out").',
        steps: [
          '1. Place لَا in front.',
          '2. Drop final ن and place protective silent Alif after ـوا.',
        ],
        answer: '(a) لَا تَلْعَبُوا! (Do not play!); (b) لَا تَخْرُجُوا! (Do not go out!).',
      },
    ],
    keyPoints: [
      'Form basic 3-letter commands by dropping تَـ from the Present "you" verb and ending in Sukun (ْ).',
      'Helper Alif takes Dammah (اُ) ONLY when the middle root consonant carries Dammah; otherwise it takes Kasrah (اِ).',
      'Feminine commands drop final ن -> ـي (اُكْتُبِي); plural commands drop final ن -> ـوا (اُكْتُبُوا).',
      'Form Prohibitions (An-Nahy) by placing لَا before the Present "you" verb and silencing the end into Sukun (لَا تَجْلِسْ).',
      'Negative statement لَا تَكْتُبُ ("you don’t write") keeps Dammah, whereas negative command لَا تَكْتُبْ ("don’t write!") takes Sukun.',
    ],
    topicSummary:
      'Imperative commands (Al-Amr) and Prohibitions (An-Nahy) both derive cleanly from the Present tense using predictable prosthetic vowel rules and Jussive endings.',
    practiceQuestions: [
      { question: 'Why does اِفْتَحْ take Kasrah under Alif whereas اُكْتُبْ takes Dammah on Alif?', answer: 'Because يَفْتَحُ has Fathah on the middle letter ت, while يَكْتُبُ has Dammah on the middle letter ت.', explanation: 'Middle vowel dictates helper Alif vowel.' },
      { question: 'Translate: "Read your book, O Zaynab!" (to female).', answer: 'اِقْرَئِي كِتَابَكِ يَا زَيْنَبُ!', explanation: 'Female singular command adds ـي and possessive -كِ.' },
      { question: 'State the structural difference between لَا تَخْرُجُ and لَا تَخْرُجْ.', answer: 'لَا تَخْرُجُ = "You do not go out" (statement); لَا تَخْرُجْ = "Do not go out!" (command).', explanation: 'La of negation vs La of prohibition.' },
      { question: 'Form the singular male command from تَشْرَبُ ("you drink").', answer: 'اِشْرَبْ! (Drink!).', explanation: 'Middle letter ر carries Fathah -> helper takes Kasrah اِ.' },
      { question: 'Form the plural prohibition for تَسْرِقُونَ ("you steal").', answer: 'لَا تَسْرِقُوا! (Do not steal!).', explanation: 'Jussive drops final ن and adds silent Alif.' },
      { question: 'Which Arabic verb form NEVER accepts a Fathah on a Form I helper Alif?', answer: 'Basic triliteral Imperative commands (Al-Amr)—they take ONLY اُ or اِ.', explanation: 'Putting اَ turns it into 1st-person Present "I...".' },
    ],
  },
  {
    id: 'sss-arabic-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'Second Term',
    order: 13,
    title: 'Prepositions (Huruf al-Jarr)',
    summary: 'The Major Arabic Prepositions (Min, Ila, ‘An, ‘Ala, Fi, Bi-, Ka-, Li-) and the Invariable Genitive Kasrah Case Rule (Ism Majrur).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Want an instant grammar superpower that boosts your reading accuracy immediately? Meet **Huruf al-Jarr** (Arabic Prepositions)! Whenever words like **فِي** (in), **عَلَى** (on), **مِنْ** (from), or **إِلَى** (to) walk ahead of ANY regular Arabic noun, they pull that noun’s final vowel cleanly downward into a **Kasrah (-i)** or **Kasratayn (-in)**—a rock-solid rule with zero exceptions!',
    definitions: [
      { term: 'Huruf al-Jarr (حُرُوفُ الْجَرّ)', meaning: 'Prepositional particles meaning "in, on, from, to, with, like, for" that place the immediately following noun into the Genitive case.' },
      { term: 'Al-Ism al-Majrur (الْاِسْمُ الْمَجْرُور)', meaning: 'The noun following a preposition, marked clearly at its tail by a single Kasrah (-i with Al-) or double Kasrah (-in without Al-).' },
      { term: 'Stand-Alone Prepositions', meaning: 'Full separate prepositions written with a space before the noun: مِنْ (from), إِلَى (to), عَنْ (about), عَلَى (on), فِي (in).' },
      { term: 'Attached One-Letter Prepositions', meaning: 'Single-letter prepositions glued directly onto the front of the noun: بِـ (by/with), كَـ (like/as), لِـ (for/belonging to).' },
      { term: 'Al-Jarr bil-Ya’ (ـيْنِ / ـينَ)', meaning: 'In dual (-ayn) and sound masculine plural (-ina) nouns, prepositions replace the Kasrah with the letter Ya (ي) cleanly!' },
    ],
    formulas: [
      { label: 'Universal Preposition Case Rule', expression: 'PREPOSITION  +  الـ Noun  ───▶  Ends in KASRAH (-ِ)   |   PREPOSITION  +  Indefinite Noun  ───▶  Ends in KASRATAYN (-ٍ)', notes: 'Example: فِي الْمَسْجِدِ (in the mosque)  vs  فِي مَسْجِدٍ (in a mosque).' },
      { label: 'Secret Drop-Alif Rule with Prefix لِـ ("For")', expression: 'لِـ (for) + الْـمُدَرِّسُ  ───▶  لِلْمُدَرِّسِ (Drops the Alif ا completely and links ل straight into ل!)', notes: 'Also: لِـ + اللّٰهُ -> لِلّٰهِ (Praise be to God = الْحَمْدُ لِلّٰهِ!).' },
    ],
    sections: [
      {
        heading: 'The Big Eight Prepositions & Meanings',
        paragraphs: [
          'Five prepositions stand nicely apart before their noun: **مِنْ** (*min* = from/of), **إِلَى** (*ila* = to/toward), **عَنْ** (*‘an* = about/away from), **عَلَى** (*‘ala* = on/upon), and **فِي** (*fi* = in/inside). Watch out for tiny pronunciation shifts when connecting: **مِنْ** before **الْـ** gains a temporary Fathah (**مِنَ الْبَيْتِ** = from the house!) so two Sukuns never collide!',
          'Three nimble prepositions consist of ONE single letter glued right onto the noun: **بِـ** (*bi-* = by/with/at, e.g., **بِالْقَلَمِ** = with the pen), **كَـ** (*ka-* = like/as, e.g., **كَالْأَسَدِ** = like the lion), and **لِـ** (*li-* = for/to, e.g., **لِلْوَلَدِ** = for the boy).',
        ],
      },
      {
        heading: 'Combining Prepositions with Pronouns & Reading Accurately',
        paragraphs: [
          'Prepositions snap onto attached pronouns just like nouns: **لِي** (for me), **لَكَ** (for you m.), **فِيهِ** (in it/him), **مِنْهُ** (from him), **عَلَيْكُمْ** (upon you all—as in *As-Salamu ‘alaykum*!). Notice **إِلَى** and **عَلَى** turn their ending Alif Maqsurah **ى** back into dotted **يْ** before pronouns (**عَلَيْهِ**, **إِلَيْهِ**)!',
          'Because prepositions never precede verbs, spotting **فِي** or **مِنْ** or **عَلَى** in an unvocalized Arabic passage guarantees 100% that the very next word is a NOUN ending mentally in **-i / -in**!',
        ],
      },
    ],
    typesList: [
      { name: 'Spatial Prepositions', description: 'Place position, movement source, and destination.', example: 'فِي الْفَصْلِ (in the classroom), مِنَ السُّوقِ إِلَى الدَّارِ (from market to home).' },
      { name: 'Instrumental & Simile Prefixes', description: 'Tools/means (بِـ) and direct comparison (كَـ).', example: 'أَكْتُبُ بِالْقَلَمِ (I write with the pen); أَنْتَ كَالْبَدْرِ (You are like the full moon).' },
      { name: 'Possession & Beneficiary Prefix (لِـ)', description: 'Ownership, purpose, and receiving ("belonging to / for").', example: 'هَذَا الْكِتَابُ لِلطَّالِبِ (This book belongs to the student).' },
    ],
    characteristics: [
      'Prepositions ONLY govern Nouns (Ism)—never Verbs (Fi’l).',
      'Always pull singular & broken plural nouns into Genitive (-i / -in).',
      'Attached **لِـ** deletes the connecting **ا** of **الْـ** completely (الْوَلَد -> لِلْوَلَدِ).',
      '**مِنْ** switches its Sukun to Fathah (**مِنَ**) specifically before **الْـ** to ease reading flow.',
    ],
    advantages: [
      'Eliminates guessing end-vowels—every noun right after a preposition takes Kasrah (-i/-in).',
      'Short 1-letter prepositions (بِـ, كَـ, لِـ) pack crisp meanings cleanly into single words.',
      'Prepositional phrases ("In the house...") build descriptive, natural Arabic essays swiftly.',
    ],
    disadvantages: [
      'Choosing the wrong Arabic preposition due to literal English translation (e.g., saying *غَضِبَ عَلَى* vs *غَضِبَ مِنْ* — Arabic pairs specific verbs with fixed prepositions!).',
      'Leaving the Alif inside **لِالْـ** instead of writing **لِلْـ** costs spelling points.',
      'Forgetting that **عَلَى** changes **ى** -> **ي** before pronouns (writing *عَلَىهُ* instead of **عَلَيْهِ**).',
    ],
    table: {
      title: 'Essential Huruf al-Jarr Reference Guide',
      headers: ['Preposition', 'Core Meaning', 'With Noun Example', 'English Translation'],
      rows: [
        ['مِنْ / مِنَ', 'From / of', 'خَرَجْتُ مِنَ الْبَيْتِ', 'I went out from the house'],
        ['إِلَى', 'To / toward', 'ذَهَبْتُ إِلَى الْمَسْجِدِ', 'I went to the mosque'],
        ['فِي', 'In / inside', 'الْكِتَابُ فِي الْحَقِيبَةِ', 'The book is in the bag'],
        ['عَلَى', 'On / upon', 'الْقَلَمُ عَلَى الْمَكْتَبِ', 'The pen is on the desk'],
        ['عَنْ', 'About / from', 'سَأَلْتُ عَنِ الْاِمْتِحَانِ', 'I asked about the exam'],
        ['بِـ', 'With / by', 'سَافَرَ بِالسَّيَّارَةِ', 'He travelled by car'],
        ['لِـ', 'For / belongs to', 'الشُّكْرُ لِلْمُعَلِّمِ', 'Thanks to the teacher'],
        ['كَـ', 'Like / as', 'هُوَ شُجَاعٌ كَالْأَسَدِ', 'He is brave like the lion'],
      ],
    },
    diagram: {
      title: 'How لِـ Merges cleanly with الْـ ("The")',
      ascii:
        '   لِـ ("for")  +  الْكِتَابُ ("the book")\n' +
        '         |\n' +
        '   [ Drop silent Alif ا ! ]\n' +
        '         ▼\n' +
        '   لِـ + لْكِتَابِ  =  لِلْكِتَابِ  (for the book)',
      description: 'Never write an Alif between Li- and the Lam of Al-!',
    },
    workedExamples: [
      {
        problem: 'Supply the correct ending vowel mark on the bracketed noun and translate: (a) الْعُصْفُورُ عَلَى [الشَّجَرَة] ; (b) ذَهَبَ يَعْقُوبُ إِلَى [سُوق].',
        steps: [
          '(a) Preceded by عَلَى and has الْـ -> single Kasrah (-ِ): الشَّجَرَةِ ("The bird is on the tree").',
          '(b) Preceded by إِلَى and indefinite (no الْـ) -> double Kasrah (-ٍ): سُوقٍ ("Ya‘qub went to a market").',
        ],
        answer: '(a) الشَّجَرَةِ (on the tree); (b) سُوقٍ (to a market).',
      },
      {
        problem: 'Join prefix لِـ ("for") cleanly onto: (a) الْبِنْتُ ("the girl"); (b) الْمُدِيرُ ("the principal").',
        steps: [
          '1. Drop Alif from الْـ completely.',
          '2. Join لِـ directly onto لْـ and put Kasrah (-ِ) on the final letter.',
        ],
        answer: '(a) لِلْبِنْتِ ; (b) لِلْمُدِيرِ.',
      },
    ],
    keyPoints: [
      'Huruf al-Jarr pull the immediately following noun into the Genitive case (-i / -in).',
      'Separate prepositions include مِنْ, إِلَى, عَنْ, عَلَى, فِي; attached prefixes are بِـ, كَـ, لِـ.',
      'Attaching لِـ to الْـ deletes the Alif completely (لِـ + الْـ -> لِلْـ).',
      'مِنْ becomes مِنَ before الْـ so two consecutive Sukuns do not clash.',
      'إِلَى and عَلَى convert trailing ى into يْ before attached pronouns (إِلَيْكَ, عَلَيْنَا).',
    ],
    topicSummary:
      'Huruf al-Jarr connect nouns spatially, instrumentally, and purposefully within Arabic clauses while strictly assigning Kasrah genitive endings.',
    practiceQuestions: [
      { question: 'What exact effect does a Harf Jarr have on the vowel ending of a following regular noun?', answer: 'It makes it Majrur (Genitive), giving it single Kasrah (-i) if definite or double Kasrah (-in) if indefinite.', explanation: 'Rule holds with zero exceptions for sound singular/broken plural nouns.' },
      { question: 'Combine لِـ + الْأُمُّ ("for the mother") cleanly.', answer: 'لِلْأُمِّ.', explanation: 'Drop Alif of Al-, end in Kasrah.' },
      { question: 'Why is مِنْ written مِنَ in مِنَ الْمَدْرَسَةِ?', answer: 'A temporary Fathah prevents two adjacent silent Sukuns (نْ + لْ) from colliding.', explanation: 'Called Iltaqa’ as-Sakinayn resolution.' },
      { question: 'Translate: أَكْتُبُ الرِّسَالَةَ بِالْقَلَمِ الْأَزْرَقِ.', answer: 'I write the letter with the blue pen.', explanation: 'بِـ expresses instrument ("with").' },
      { question: 'Join عَلَى + كُمْ ("upon you all") cleanly.', answer: 'عَلَيْكُمْ.', explanation: 'Alif Maqsurah ى turns into يْ.' },
      { question: 'Which three Arabic prepositions consist of a single attached letter?', answer: 'بِـ (with/by), كَـ (like), and لِـ (for/to).', explanation: 'Always connected directly to the noun.' },
    ],
  },
  {
    id: 'sss-arabic-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'Second Term',
    order: 14,
    title: 'Possessive Construction (Idafah)',
    summary: 'Linking Two Nouns as "X of Y" (Mudaf & Mudaf Ilayhi), Strict No-Al / No-Tanwin Rule on the First Noun, and Genitive Second Noun.',
    readMinutes: 16,
    notes: [],
    introduction:
      'How do you say **"the teacher’s book"**, **"door of the classroom"**, or **"Nigeria’s flag"** in Arabic without needing ANY word for *"of"*? Welcome to **Al-Idafah**—one of Arabic’s neatest structural shortcuts! Just place two nouns side-by-side, strip **Al-** and **Tanwin** cleanly off the FIRST noun (**Mudaf**), and drop the SECOND noun (**Mudaf Ilayhi**) into Genitive **-i / -in**!',
    definitions: [
      { term: 'Al-Idafah (الْإِضَافَة)', meaning: 'Genitive possessive annexation joining two nouns cleanly ("X of Y" / "Y’s X") without any separate preposition word.' },
      { term: 'Al-Mudaf (الْمُضَاف — First Noun)', meaning: 'The owned/possessed item sitting FIRST (e.g., كِتَابُ in كِتَابُ الطَّالِبِ). It NEVER takes الْـ (Al-) and NEVER takes Tanwin!' },
      { term: 'Al-Mudaf Ilayhi (الْمُضَافُ إِلَيْهِ — Second Noun)', meaning: 'The owner/possessor sitting SECOND (e.g., الطَّالِبِ). It is ALWAYS Genitive (Majrur: ending in -i or -in)!' },
      { term: 'Definiteness Inheritance Rule', meaning: 'If the Mudaf Ilayhi is definite (has Al- or is a proper name), the entire phrase automatically means "THE ... of ..." even though Mudaf has no Al-!' },
      { term: 'Taa Marbutah Pronunciation in Idafah', meaning: 'Round feminine ة on the first noun (سَيَّارَةُ) MUST be pronounced with crisp "-t-" when reading an Idafah aloud ("Sayyaratu-l-mudir")!' },
    ],
    formulas: [
      { label: 'Golden Idafah Structure Formula', expression: '[ MUDAF: NO Al- / NO Tanwin ]  +  [ MUDAF ILAYHI: ALWAYS Genitive (-i / -in) ]', notes: 'Example: بَابُ الْبَيْتِ (Babu al-bayti = the door of the house). Never say *الْبَابُ الْبَيْتِ* or *بَابٌ الْبَيْتِ*!' },
      { label: 'Adjective Placement Escape Hatch', expression: 'Since NOTHING can split Mudaf from Mudaf Ilayhi, put Mudaf’s Adjective AFTER the entire chain!  |  بَابُ الْبَيْتِ الْجَدِيدُ = the house’s NEW door', notes: 'Match the adjective’s vowel to the word it actually describes: الْجَدِيدُ (-u) describes بَابُ (-u), whereas الْجَدِيدِ (-i) would describe الْبَيْتِ (-i)!' },
    ],
    sections: [
      {
        heading: 'Mastering the Two Ironclad Rules of Al-Idafah',
        paragraphs: [
          'Picture the **Mudaf** (first noun) as a polite host holding a doorway open: to look forward smoothly into its partner noun, it MUST shed two burdens—no **الْـ** at its head, and no **Tanwin** at its tail! Wait—its vowel ending still reflects its job in the bigger sentence: **كَتَابُ الْوَلَدِ** (*the boy’s book* as subject = **-u**), **قَرَأْتُ كِتَابَ الْوَلَدِ** (*I read the boy’s book* as object = **-a**), **فِي كِتَابِ الْوَلَدِ** (*in the boy’s book* after preposition = **-i**)!',
          'Meanwhile, the **Mudaf Ilayhi** (second noun) stays anchored permanently in the **Genitive case** (**-i** if definite/proper-type, **-in** if indefinite): **مِفْتَاحُ سَيَّارَةٍ** (*a car’s key*), **مِفْتَاحُ السَّيَّارَةِ** (*the car’s key*), **بِنْتُ مُحَمَّدٍ** (*Muhammad’s daughter*). Even attaching a possessive pronoun (**كِتَابُهُ** = his book, **بَيْتُنَا** = our house) is secretly a mini Idafah!',
        ],
      },
      {
        heading: 'Multi-Word Idafah Chains & Adjective Placement',
        paragraphs: [
          'Arabic lets you link 3 or 4 nouns cleanly in one unbroken **Idafah chain**: **مِفْتَاحُ بَابِ غُرْفَةِ الْمُدِيرِ** (*the key of the door of the office of the principal*!). Notice EVERY inner noun sheds **Al-** and **Tanwin** while carrying Genitive **-i** as Mudaf Ilayhi to the left AND Mudaf to the right—ONLY the final anchor **الْمُدِيرِ** carries **Al-**!',
          'Rule to protect your marks: **never wedge an adjective between Mudaf and Mudaf Ilayhi!** Instead of breaking *كِتَابُ الطَّالِبِ*, place "the new" at the very end and let vowel harmony identify WHICH noun is new: **كِتَابُ الطَّالِبِ الْجَدِيدُ** (**-u** = the student’s *new* book) vs **كِتَابُ الطَّالِبِ الْجَدِيدِ** (**-i** = the *new* student’s book)!',
        ],
      },
    ],
    typesList: [
      { name: 'Definite Idafah ("THE X of THE Y")', description: 'Second noun has Al-, proper name, or pronoun -> whole phrase is definite.', example: 'عَلَمُ نِيجِيرْيَا (The flag of Nigeria).' },
      { name: 'Indefinite Idafah ("A X of A Y")', description: 'Second noun is indefinite with Tanwin (-ٍ) -> whole phrase stays indefinite.', example: 'كُوبُ مَاءٍ (A glass of water).' },
      { name: 'Pronominal Idafah (Noun + Suffix)', description: 'Noun annexed straight to -ي / -كَ / -هُ / -هَا / -نَا.', example: 'مَدْرَسَتُنَا (Our school — still drops Al- and Tanwin!).' },
    ],
    characteristics: [
      'Mudaf NEVER carries Al- (الْـ) AND NEVER carries Tanwin.',
      'Mudaf Ilayhi ALWAYS sits in the Genitive case (ending in -i, -in, or -yn/-ina).',
      'Dual/masculine-sound-plural Mudaf drops trailing ن before Mudaf Ilayhi (e.g., مُعَلِّمُو الْمَدْرَسَةِ = the school’s teachers!).',
      'Pronoun suffixes attached to nouns count grammatically as Mudaf Ilayhi.',
    ],
    advantages: [
      'Eliminates extra filler words like "of" completely, yielding sleek concise expressions.',
      'Case endings let ONE trailing adjective point unmistakably to either Mudaf or Mudaf Ilayhi.',
      'Multi-noun chains explain complex titles ("Ministry of Education of Nigeria") cleanly.',
    ],
    disadvantages: [
      'Putting الْـ onto the first noun (writing *الْكِتَابُ الْمُدَرِّسِ*) is the #1 beginner Idafah mistake.',
      'Confusing Idafah ("the new book of the boy") with Noun-Adjective ("the new book") misplaces Al-!',
      'Dropping the "-t-" sound of ة on a feminine Mudaf (saying *madrasa Ahmad* instead of *madrasatu Ahmad*) sounds ungrammatical.',
    ],
    table: {
      title: 'Idafah Construction vs Noun-Adjective Comparison',
      headers: ['Feature', 'Idafah ("The boy’s book")', 'Adjective Phrase ("The big book")'],
      rows: [
        ['Arabic Example', 'كِتَابُ الْوَلَدِ', 'الْكِتَابُ الْكَبِيرُ'],
        ['First Noun takes Al-?', 'NEVER!', 'YES (when definite)'],
        ['First Noun takes Tanwin?', 'NEVER!', 'YES (when indefinite)'],
        ['Second Word Case', 'ALWAYS Genitive (-i / -in)', 'Matches 1st word’s case (-u / -a / -i)'],
        ['Gender Agreement?', 'Independent (e.g., حَقِيبَةُ الْوَلَدِ)', 'Must match strictly!'],
      ],
    },
    diagram: {
      title: 'Idafah Twin Rules Blueprint',
      ascii:
        '   [ كِتَابُ ]            +        [ الطَّالِبِ ]\n' +
        '    1. NO Al- (الْـ)                  ALWAYS Genitive (-ِ / -ٍ)\n' +
        '    2. NO Tanwin (-ٌ)                Controls Definiteness!\n' +
        '   ─── MUDAF ───                   ─── MUDAF ILAYHI ───',
      description: 'First noun drops Al-/Tanwin; second noun stays permanently Genitive.',
    },
    workedExamples: [
      {
        problem: 'Join these noun pairs into clean Idafah phrases: (a) حَقِيبَة + الْمُعَلِّمَة ("the female teacher’s bag"); (b) مَدِينَة + كَانُو ("the city of Kano").',
        steps: [
          '(a) Strip Tanwin off حَقِيبَة -> حَقِيبَةُ (no Al-, no Tanwin) + put Kasrah on الْمُعَلِّمَة -> حَقِيبَةُ الْمُعَلِّمَةِ.',
          '(b) Strip Tanwin off مَدِينَة -> مَدِينَةُ + proper name كَانُو (ends cleanly in Waw; diptote/invariant) -> مَدِينَةُ كَانُو.',
        ],
        answer: '(a) حَقِيبَةُ الْمُعَلِّمَةِ ; (b) مَدِينَةُ كَانُو.',
      },
      {
        problem: 'Spot and fix the TWO errors in: الْقَلَمٌ الْوَلَدُ ("the boy’s pen").',
        steps: [
          '1. Mudaf (الْقَلَمٌ) wrongly carries BOTH Al- and Tanwin -> strip both to get قَلَمُ.',
          '2. Mudaf Ilayhi (الْوَلَدُ) sits in Nominative (-u) instead of Genitive (-i) -> change to الْوَلَدِ.',
        ],
        answer: 'قَلَمُ الْوَلَدِ (qalamu l-waladi).',
      },
    ],
    keyPoints: [
      'Al-Idafah expresses possession ("X of Y" / "Y’s X") by placing two nouns directly side-by-side.',
      'The first noun (Mudaf) MUST NEVER carry Al- (الْـ) or Tanwin.',
      'The second noun (Mudaf Ilayhi) ALWAYS stays in the Genitive case (-i or -in).',
      'Any adjective describing the Mudaf sits strictly AFTER the entire Idafah phrase and matches the Mudaf’s case & gender.',
      'Attaching possessive pronouns (-هُ, -هَا, -كَ, -نَا) onto a noun automatically forms an Idafah.',
    ],
    topicSummary:
      'Al-Idafah builds concise possessive chains across Arabic prose by pairing a bare, article-free Mudaf with a permanently genitive Mudaf Ilayhi.',
    practiceQuestions: [
      { question: 'Name the two elements of an Arabic Idafah construction.', answer: 'Al-Mudaf (possessed first noun) and Al-Mudaf Ilayhi (possessor second noun).', explanation: 'Meaning "Mudaf of Mudaf Ilayhi".' },
      { question: 'State the two things forbidden on the Mudaf.', answer: 'Al- (الْـ) and Tanwin (ـٌ / ـً / ـٍ).', explanation: 'Only exception to double endings: non-final links in chains also have no Al-.' },
      { question: 'Translate into Arabic Idafah: "the door of the mosque".', answer: 'بَابُ الْمَسْجِدِ.', explanation: 'No Al- on بَابُ; Kasrah on الْمَسْجِدِ.' },
      { question: 'Explain why سَيَّارَةُ الطَّبِيبِ الْجَمِيلَةُ means "the doctor’s beautiful car" rather than "the beautiful doctor’s car".', answer: 'The adjective الْجَمِيلَةُ is feminine and Nominative (-u), matching feminine سَيَّارَةُ (-u) instead of masculine الطَّبِيبِ (-i).', explanation: 'Gender and case harmony disambiguate cleanly.' },
      { question: 'Correct the error: كِتَابٌ الْمُدَرِّسُ.', answer: 'كِتَابُ الْمُدَرِّسِ.', explanation: 'Remove Tanwin from Mudaf and make Mudaf Ilayhi Genitive (-i).' },
      { question: 'Form a 3-noun chain for "son of the king of the city" (son = اِبْنُ, king = مَلِك, city = الْمَدِينَة).', answer: 'اِبْنُ مَلِكِ الْمَدِينَةِ.', explanation: 'Middle noun مَلِكِ has neither Al- nor Tanwin and takes Genitive -i.' },
    ],
  },
  {
    id: 'sss-arabic-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'Second Term',
    order: 15,
    title: 'Adjectives & Agreement Rules',
    summary: 'How Arabic Adjectives Follow Their Nouns (Na‘t & Man‘ut) and Match in Four Strict Categories: Definiteness, Gender, Number, and Case — Plus Non-Human Plurals!',
    readMinutes: 16,
    notes: [],
    introduction:
      'In English, we say *"a big house"* (adjective FIRST!). In Arabic, flip the camera cleanly: put the **Noun FIRST** (**Man‘ut**) and trail the **Adjective SECOND** (**Na‘t**): **بَيْتٌ كَبِيرٌ** ("a house big")! Even better, Arabic adjectives act like loyal twins—mirroring their noun in **FOUR** exact traits unless the noun is a *non-human plural*!',
    definitions: [
      { term: 'Al-Man‘ut (الْمَنْعُوت — Qualified Noun)', meaning: 'The core noun sitting FIRST that gets described (e.g., طَالِبٌ in طَالِبٌ مُجْتَهِدٌ).' },
      { term: 'An-Na‘t / As-Sifah (النَّعْت — Adjective)', meaning: 'Describing word placed AFTER the noun that mirrors its parent noun strictly in 4 traits.' },
      { term: 'Four-Fold Agreement (المُطَابَقَة)', meaning: 'Mandatory match between Na‘t and Man‘ut in: (1) Definiteness (Al-/Tanwin), (2) Gender (M/F), (3) Number (Sing/Dual/Pl), and (4) Case (-u/-a/-i).' },
      { term: 'Jum‘ Ghayr ‘Aqil (Non-Human Plural Rule)', meaning: 'Crucial Arabic rule: PLURAL objects/animals/ideas (**كُتُبٌ** books, **سَيَّارَاتٌ** cars) take **FEMININE SINGULAR** adjectives (**كُتُبٌ جَدِيدَةٌ** = new books)!' },
      { term: 'Nominal Sentence vs Adjective Phrase', meaning: 'Match definiteness ("الْوَلَدُ الذَّكِيُّ" = the clever boy [phrase]) vs drop Al- on predicate ("الْوَلَدُ ذَكِيٌّ" = The boy IS clever [full sentence!]).' },
    ],
    formulas: [
      { label: 'Four-Point Twin Mirror Rule', expression: 'Na‘t MUST Match Man‘ut in:  1. Definiteness (الـ / No الـ)  +  2. Gender (M/F)  +  3. Number (1/2/3+)  +  4. Case (-u/-a/-i)', notes: 'Missing ANY one of the 4 breaks the phrase or changes it into a full sentence!' },
      { label: 'Non-Human Plural Shortcut ("Every Things-Plural = SHE")', expression: 'Non-Human Plural Noun (كُتُبٌ / بُيُوتٌ / أَقْلَامٌ)  +  FEMININE SINGULAR Adjective (-ةٌ)', notes: 'Example: أَقْلَامٌ جَمِيلَةٌ (beautiful pens) — NEVER *أَقْلَامٌ جَمِيلُونَ*!' },
    ],
    sections: [
      {
        heading: 'Adjective Phrase ("The Tall Boy") vs Full Sentence ("The Boy IS Tall")',
        paragraphs: [
          'Compare these two look-alike pairs carefully—one missing **الْـ** shifts everything! First, **الْبَيْتُ الْكَبِيرُ** (*al-baytu l-kabiru*): BOTH carry **الْـ**, so it is merely a noun phrase meaning **"the big house"** (waiting for a verb or predicate: *"The big house is clean"*).',
          'Now drop **الْـ** ONLY from the second word: **الْبَيْتُ كَبِيرٌ** (*al-baytu kabirun* = **"The house IS big"**)! Because the first carries **الْـ** (Subject / Mubtada’) and the second drops **الْـ** (Predicate / Khabar), Arabic automatically supplies the invisible word **"IS"** cleanly!',
        ],
      },
      {
        heading: 'Mastering All 4 Agreement Rules & Non-Human Plurals',
        paragraphs: [
          'Check every adjective you write against the 4 mirrors: **طَالِبَةٌ ذَكِيَّةٌ** (indefinite, feminine, singular, nominative = *a smart female student*); **فِي الْمَدْرَسَةِ الْكَبِيرَةِ** (definite, feminine, singular, genitive **-i** = *in the big school*); **طَالِبَانِ مُجْتَهِدَانِ** (dual masculine = *two hardworking students*).',
          'Now watch Arabic’s cleanest surprise: what happens when you describe **كُتُبٌ** (books — masculine plural *inanimate* things) or **أَشْجَارٌ** (trees)? All **non-human plurals** act grammatically as **FEMININE SINGULAR**! Therefore say **الْكُتُبُ الْمُفِيدَةُ** (*the useful books*), **بُيُوتٌ كَبِيرَةٌ** (*big houses*), **سَيَّارَاتٌ سَرِيعَةٌ** (*fast cars*). Human plurals (**طُلَّابٌ** male students), of course, still take full human plural adjectives (**طُلَّابٌ مُجْتَهِدُونَ**)!',
        ],
      },
    ],
    typesList: [
      { name: 'Indefinite Adjective Phrase', description: 'Both words carry Tanwin and NO Al-.', example: 'قَلَمٌ أَحْمَرُ / مَدِينَةٌ جَمِيلَةٌ (a beautiful city).' },
      { name: 'Definite Adjective Phrase', description: 'Both words start with Al- and match in gender/number/case.', example: 'الطَّالِبُ النَّشِيطُ (the active student).' },
      { name: 'Non-Human Plural Pairing', description: 'Plural things/animals paired with feminine singular adjective (-ة).', example: 'الدُّرُوسُ السَّهْلَةُ (the easy lessons).' },
    ],
    characteristics: [
      'Arabic adjectives ALWAYS follow behind the noun they describe (never in front).',
      'Matching all 4 traits turns words into a single noun phrase; mismatching definiteness creates a full "is/are" sentence.',
      'Non-human plurals take feminine singular adjectives without exception.',
      'Broken plural human adjectives (e.g., كِبَارٌ, جُدُدٌ) are frequently used alongside sound plurals (-ونَ / -اتٌ).',
    ],
    advantages: [
      'Strict 4-way agreement prevents ambiguity when multiple nouns appear in the same clause.',
      'Nominal "is" sentences require zero extra linking verbs—just drop Al- off the adjective!',
      'Non-human plural = feminine singular dramatically cuts down plural adjective memorization.',
    ],
    disadvantages: [
      'Putting the adjective BEFORE the noun (*كَبِيرٌ بَيْتٌ*) due to English habit breaks Arabic syntax.',
      'Applying masculine plural endings (-ونَ) to non-human nouns (*كُتُبٌ جَدِيدُونَ*) is a classic error.',
      'Forgetting to carry Genitive Kasrah (-i) onto the adjective after a preposition (**فِي غُرْفَةٍ نَظِيفَةٍ**).',
    ],
    table: {
      title: '4-Trait Agreement Examples Across Cases & Numbers',
      headers: ['English Meaning', 'Arabic Phrase', 'Definiteness', 'Gender / Number / Case'],
      rows: [
        ['A small boy', 'وَلَدٌ صَغِيرٌ', 'Indefinite', 'Masc / Sing / Nom (-ٌ)'],
        ['The small girl', 'الْبِنْتُ الصَّغِيرَةُ', 'Definite', 'Fem / Sing / Nom (-ُ)'],
        ['In a clean room', 'فِي غُرْفَةٍ نَظِيفَةٍ', 'Indefinite', 'Fem / Sing / Gen (-ٍ)'],
        ['I saw the new teacher', 'رَأَيْتُ الْمُعَلِّمَ الْجَدِيدَ', 'Definite', 'Masc / Sing / Acc (-َ)'],
        ['Two tall men', 'رَجُلَانِ طَوِيلَانِ', 'Indefinite', 'Masc / Dual / Nom (-انِ)'],
        ['The new cars (non-human)', 'السَّيَّارَاتُ الْجَدِيدَةُ', 'Definite', 'Non-Human Pl + Fem Sing Adj'],
      ],
    },
    diagram: {
      title: 'Phrase vs Complete Sentence Switch',
      ascii:
        '   الْـمَاءُ  الْـبَارِدُ   (Both carry الْـ)  =  "The cold water" (Phrase)\n' +
        '   الْـمَاءُ  بَارِدٌ      (2nd drops الْـ)   =  "The water IS cold!" (Sentence)',
      description: 'Deleting Al- from the adjective magically generates the English verb "IS"!',
    },
    workedExamples: [
      {
        problem: 'Supply the right adjective form matching ALL 4 traits: (a) فِي الْمَدِينَةِ [كَبِير] ; (b) هَذِهِ أَقْلَامٌ [جَمِيل] ; (c) قَرَأْتُ قِصَّةً [مُمْتِع].',
        steps: [
          '(a) الْمَدِينَةِ is Definite, Feminine, Singular, Genitive (-i) -> الْكَبِيرَةِ.',
          '(b) أَقْلَامٌ ("pens") is Non-Human Plural, Indefinite, Nominative -> Feminine Singular -> جَمِيلَةٌ.',
          '(c) قِصَّةً ("a story") is Indefinite, Feminine, Singular, Accusative (-an) -> مُمْتِعَةً.',
        ],
        answer: '(a) الْكَبِيرَةِ ; (b) جَمِيلَةٌ ; (c) مُمْتِعَةً.',
      },
      {
        problem: 'Translate both carefully: (a) الشَّارِعُ الطَّوِيلُ ; (b) الشَّارِعُ طَوِيلٌ.',
        steps: [
          '(a) Both carry الْـ -> Definite Noun Phrase ("the long street").',
          '(b) First carries الْـ, second drops الْـ -> Complete Nominal Sentence ("The street IS long").',
        ],
        answer: '(a) The long street; (b) The street is long.',
      },
    ],
    keyPoints: [
      'Arabic adjectives (Na‘t) follow strictly AFTER the noun (Man‘ut).',
      'An adjective phrase matches its noun in 4 traits: Definiteness, Gender, Number, and Case.',
      'Definite noun + Indefinite adjective turns the pair into a complete "IS / ARE" nominal sentence.',
      'Non-human plural nouns (books, houses, mountains) take FEMININE SINGULAR adjectives.',
      'Remember to carry Preposition (-i) or Object (-a) endings onto the adjective too!',
    ],
    topicSummary:
      'Arabic adjectives sit after their parent nouns and mirror them seamlessly across definiteness, gender, number, and case—with non-human plurals governed uniformly by feminine singular agreement.',
    practiceQuestions: [
      { question: 'List the four categories in which an Arabic adjective must agree with its noun.', answer: 'Definiteness, Gender, Number, and Grammatical Case.', explanation: 'Known as Al-Mutabaqah.' },
      { question: 'Translate: "a wide classroom" (classroom = فَصْلٌ m., wide = وَاسِع).', answer: 'فَصْلٌ وَاسِعٌ.', explanation: 'Indefinite masc. singular nominative.' },
      { question: 'Translate: "the easy lessons" (lessons = الدُّرُوسُ non-human pl., easy = سَهْل).', answer: 'الدُّرُوسُ السَّهْلَةُ.', explanation: 'Non-human plural takes feminine singular adjective.' },
      { question: 'Correct the phrase: رَأَيْتُ سَيَّارَةً جَدِيدَةٌ.', answer: 'رَأَيْتُ سَيَّارَةً جَدِيدَةً.', explanation: 'Adjective must match Accusative (-ً) of direct object سَيَّارَةً.' },
      { question: 'Explain the difference between الْقَلَمُ الْقَصِيرُ and الْقَلَمُ قَصِيرٌ.', answer: 'The first is a phrase ("the short pen"); the second is a full sentence ("The pen is short").', explanation: 'Predicate drops Al-.' },
      { question: 'How do you say "two hardworking female students" (student = طَالِبَة, hardworking = مُجْتَهِد)?', answer: 'طَالِبَتَانِ مُجْتَهِدَتَانِ.', explanation: 'Feminine dual -تَانِ agreement.' },
    ],
  },
  {
    id: 'sss-arabic-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'Second Term',
    order: 16,
    title: 'Family, School & Home Vocabulary',
    summary: 'Essential Everyday Arabic Lexicon Covering Immediate/Extended Family, Classroom Furniture, Subjects, Rooms of the House, and Natural Dialogue.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Grammar gives you the skeleton of Arabic, while everyday vocabulary gives it living flesh and heartbeat! Whether introducing your parents in Sokoto, describing classroom subjects in Ilorin, or showing visitors around your home in Arabic oral exams, knowing high-frequency **Family, School, and Home** terms builds instant spoken confidence.',
    definitions: [
      { term: 'Al-Usrah / Al-‘A’ilah (الْأُسْرَة / الْعَائِلَة)', meaning: 'The family unit—covering parents, siblings, grandparents, uncles, and aunts.' },
      { term: 'Al-Madrasah (الْمَدْرَسَة — School)', meaning: 'Educational institution comprising classrooms (فُصُول), library (مَكْتَبَة), teachers (مُعَلِّمُونَ), and pupils (تَلَامِيذ).' },
      { term: 'Al-Bayt / Al-Manzil (الْبَيْت / الْمَنْزِل — Home)', meaning: 'Dwelling containing rooms (غُرَف), kitchen (مَطْبَخ), living room (صَالَة), and courtyard (فِنَاء).' },
      { term: 'Al-‘Amm vs Al-Khal (الْعَمّ vs الْخَال)', meaning: 'Rich Arabic distinction: الْعَمّ = Paternal Uncle (father’s brother); الْخَال = Maternal Uncle (mother’s brother)!' },
      { term: 'As-Sabbura & Al-Mimhah (السَّبُّورَة وَالْمِمْحَاة)', meaning: 'Chalkboard/whiteboard and duster/eraser—staples of daily classroom instruction.' },
    ],
    formulas: [
      { label: 'Introducing Your Family Naturally', expression: 'اسْمِي [Name]  |  أَبِي مُعَلِّمٌ وَأُمِّي طَبِيبَةٌ  |  لِي أَخَوَانِ وَأُخْتٌ وَاحِدَةٌ', notes: '"My name is ...; my father is a teacher and my mother is a doctor; I have two brothers and one sister."' },
      { label: 'Expressing "I Have" with Li- / ‘Inda', expression: 'لِي أَخٌ (Family ties: "To me is a brother")   vs   عِنْدِي كِتَابٌ (Objects: "With me is a book")', notes: 'Arabic has no single verb "to have"—it uses preposition لِـ (for family) or عِنْدَ (for belongings)!' },
    ],
    sections: [
      {
        heading: 'Kinship Precision: Immediate & Extended Family',
        paragraphs: [
          'Start at the core: **أَبٌ** (*ab* = father), **أُمٌّ** (*umm* = mother), **أَخٌ** (*akh* = brother), **أُخْتٌ** (*ukht* = sister), **اِبْنٌ** (*ibn* = son), **بِنْتٌ** (*bint* = daughter). When adding **"my"** (**ـي**), notice **أَبِي** (my father), **أُمِّي** (my mother), **أَخِي** (my brother), **أُخْتِي** (my sister).',
          'Arabic excels at exact aunt/uncle naming where English lumps everything into "uncle/aunt": **عَمٌّ / عَمَّةٌ** mean your **father’s** brother/sister, whereas **خَالٌ / خَالَةٌ** mean your **mother’s** brother/sister! Grandparents are neatly symmetrical too: **جَدٌّ** (grandfather) and **جَدَّةٌ** (grandmother).',
        ],
      },
      {
        heading: 'Around the School & Inside the House',
        paragraphs: [
          'Inside **الْمَدْرَسَة** (school), you meet **الْمُدِير** (principal), **الْمُعَلِّم** (teacher), and **الطَّالِب** (student) inside **الْفَصْل** (classroom) sitting at **الْمَقْعَد** (bench/desk) near **السَّبُّورَة** (board) with **الْحَقِيبَة** (bag), **الْكِتَاب** (book), **الدَّفْتَر** (notebook), **الْقَلَم** (pen), and **الْمِسْطَرَة** (ruler).',
          'Back inside **الْبَيْت** (the house), move room to room: **غُرْفَةُ النَّوْم** (bedroom — furnished with **سَرِير** bed and **وِسَادَة** pillow), **غُرْفَةُ الْجُلُوس** (sitting room — with **كُرْسِيّ** chair and **طَاوِلَة** table), **الْمَطْبَخ** (kitchen — with **ثَلَّاجَة** fridge and **فُرْن** stove), and **الْحَمَّام** (bathroom)!',
        ],
      },
    ],
    typesList: [
      { name: 'Family Members (الْأُسْرَة)', description: 'Parents, siblings, paternal/maternal aunts and uncles.', example: 'أَب، أُمّ، أَخ، أُخْت، جَدّ، جَدَّة، عَمّ، خَال.' },
      { name: 'School Essentials (الْمَدْرَسَة)', description: 'People, rooms, stationery, and subjects.', example: 'فَصْل، مَكْتَبَة، كِتَاب، دَفْتَر، طَبَاشِير (chalk), مِمْحَاة.' },
      { name: 'Home Rooms & Furniture (الْمَنْزِل)', description: 'Living spaces and everyday domestic fixtures.', example: 'مَطْبَخ، غُرْفَة نَوْم، بَاب، نَافِذَة (window), مِصْبَاح (lamp).' },
    ],
    characteristics: [
      'Nearly all Arabic kinship terms neatly pair masculine & feminine counterparts via ة (جَدّ / جَدَّة, عَمّ / عَمَّة).',
      'Compound room names use the **Idafah** rule (غُرْفَةُ النَّوْمِ = room of sleeping = bedroom!).',
      'No separate verb "to have" exists; **عِنْدِي** (I possess an object) and **لِي** (I have family) express ownership naturally.',
      'Stationery nouns often form predictable broken plurals (كِتَاب -> كُتُب, قَلَم -> أَقْلَام, دَفْتَر -> دَفَاتِر).',
    ],
    advantages: [
      'Enables instant real-life self-introduction and descriptive essays in WAEC/NECO Paper 1.',
      'Reinforces practical Idafah and adjective rules using concrete daily objects.',
      'Exact uncle/aunt vocabulary mirrors Nigerian cultural family clarity accurately.',
    ],
    disadvantages: [
      'Confusing **الْخَال** (maternal uncle) with **الْعَمّ** (paternal uncle) trips up family tree translations.',
      'Mixing up **مَكْتَب** (desk/office) with **مَكْتَبَة** (library/bookshop)!',
      'Forgetting broken plurals like **إِخْوَة** (brothers) or **بُيُوت** (houses).',
    ],
    table: {
      title: 'High-Frequency Vocabulary Bank: Family, School & Home',
      headers: ['Domain', 'Arabic Singular', 'Arabic Plural', 'English Meaning'],
      rows: [
        ['Family', 'أَبٌ / أُمٌّ', 'آبَاءٌ / أُمَّهَاتٌ', 'Father / Mother'],
        ['Family', 'أَخٌ / أُخْتٌ', 'إِخْوَةٌ / أَخَوَاتٌ', 'Brother / Sister'],
        ['Family', 'عَمٌّ / خَالٌ', 'أَعْمَامٌ / أَخْوَالٌ', 'Paternal Uncle / Maternal Uncle'],
        ['School', 'فَصْلٌ / مَكْتَبَةٌ', 'فُصُولٌ / مَكْتَبَاتٌ', 'Classroom / Library'],
        ['School', 'كِتَابٌ / دَفْتَرٌ', 'كُتُبٌ / دَفَاتِرُ', 'Book / Exercise Notebook'],
        ['Home', 'غُرْفَةٌ / مَطْبَخٌ', 'غُرَفٌ / مَطَابِخُ', 'Room / Kitchen'],
        ['Home', 'بَابٌ / نَافِذَةٌ', 'أَبْوَابٌ / نَوَافِذُ', 'Door / Window'],
      ],
    },
    diagram: {
      title: 'Home Floorplan Labeled in Arabic',
      ascii:
        '   ┌─────────────────── الْبَيْتُ (THE HOUSE) ───────────────────┐\n' +
        '   │  [ غُرْفَةُ النَّوْمِ ]       [ غُرْفَةُ الْجُلُوسِ ]             │\n' +
        '   │    (Bedroom: سَرِير)         (Parlour: كُرْسِيّ, طَاوِلَة)   │\n' +
        '   │                                                            │\n' +
        '   │  [ الْمَطْبَخُ ] (Kitchen)    [ الْحَمَّامُ ] (Bathroom)     │\n' +
        '   └──────────────────────── [ الْبَابُ ] ──────────────────────┘',
      description: 'Daily home vocabulary organized by room function.',
    },
    workedExamples: [
      {
        problem: 'Translate into clear Arabic using today’s vocabulary: "My father is in the sitting room, and my mother is in the kitchen."',
        steps: [
          '1. "My father" = أَبِي ; "is in the sitting room" = فِي غُرْفَةِ الْجُلُوسِ.',
          '2. "and my mother" = وَأُمِّي ; "is in the kitchen" = فِي الْمَطْبَخِ.',
        ],
        answer: 'أَبِي فِي غُرْفَةِ الْجُلُوسِ، وَأُمِّي فِي الْمَطْبَخِ.',
      },
      {
        problem: 'Distinguish cleanly between: (a) عَمِّي and خَالِي ; (b) مَكْتَبٌ and مَكْتَبَةٌ.',
        steps: [
          '(a) عَمِّي = my paternal uncle (father’s brother); خَالِي = my maternal uncle (mother’s brother).',
          '(b) مَكْتَبٌ = desk or office; مَكْتَبَةٌ = library or bookshop.',
        ],
        answer: 'Clear kinship (paternal vs maternal) and school-place distinctions established.',
      },
    ],
    keyPoints: [
      'Arabic distinguishes paternal uncles/aunts (عَمّ / عَمَّة) cleanly from maternal ones (خَال / خَالَة).',
      'Use لِي ("to me") for family relationships and عِنْدِي ("with me") for objects possessed.',
      'School staples include مَدْرَسَة (school), فَصْل (classroom), سَبُّورَة (board), دَفْتَر (notebook), and مَكْتَبَة (library).',
      'Room names like غُرْفَةُ النَّوْمِ (bedroom) apply the Idafah genitive structure automatically.',
      'Learn singular AND broken plural pairs together (e.g., كِتَاب / كُتُب, غُرْفَة / غُرَف).',
    ],
    topicSummary:
      'Mastering core family, school, and home vocabulary empowers students to describe their lives, write descriptive compositions, and converse naturally in Arabic.',
    practiceQuestions: [
      { question: 'What is the Arabic word for "my maternal aunt" (mother’s sister)?', answer: 'خَالَتِي (khalati).', explanation: 'Mother’s side uses خَال / خَالَة.' },
      { question: 'Translate: أَضَعُ دَفْتَرِي وَقَلَمِي فِي الْحَقِيبَةِ.', answer: 'I put my notebook and my pen in the bag.', explanation: 'أَضَعُ = I place; دَفْتَر = notebook; حَقِيبَة = bag.' },
      { question: 'Contrast مَكْتَبٌ and مَكْتَبَةٌ in meaning.', answer: 'مَكْتَبٌ = desk / office; مَكْتَبَةٌ = library / bookstore.', explanation: 'Trailing ة changes workspace into book repository.' },
      { question: 'Write the Arabic for "two windows" and "three rooms" (window = نَافِذَة, room = غُرْفَة).', answer: 'نَافِذَتَانِ (two windows); ثَلَاثُ غُرَفٍ (three rooms).', explanation: 'Dual + 3-10 opposite-gender number rule.' },
      { question: 'Translate: "I have a large family" (family = أُسْرَة).', answer: 'لِي أُسْرَةٌ كَبِيرَةٌ (or عِنْدِي أُسْرَةٌ كَبِيرَةٌ).', explanation: 'لِي fits family ties naturally.' },
      { question: 'Name three items commonly found inside الْمَطْبَخُ (the kitchen).', answer: 'ثَلَّاجَةٌ (fridge), فُرْنٌ (stove/oven), كُوبٌ / صَحْنٌ (cup / plate).', explanation: 'Core domestic nouns.' },
    ],
  },
];
