import type { ExtraSubjectTopic } from '../../types';

export const FRENCH_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-fr-1',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'First Term',
    order: 1,
    title: 'French Alphabet & Accents (é, è, ê, ç)',
    summary:
      'Complete 26-letter L’Alphabet Français, silent final consonants (CaReFuL rule), vowel nasalization, and the five essential French diacritics (accent aigu é, grave è/à/ù, circonflexe ê, tréma ï, cédille ç).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Ever wondered why Paris smells like warm bread ("pain") while Benin, Togo, Niger, and Cameroon—Nigeria’s four French-speaking neighbours—speak French every day?! Mastering the 26 French letters plus five tiny accent marks (é, è, ê, ë, ç) instantly unlocks crisp pronunciation so you never mistake "a" (has) for "à" (to/at) or "ou" (or) for "où" (where)!',
    definitions: [
      { term: 'L’Alphabet Français (26 Letters)', meaning: 'Same 26 Latin letters as English (A–Z), pronounced differently—especially E ("euh"), G ("zhay"), H ("ash", usually silent!), J ("zhee"), R ("airr"), U ("oo" with rounded lips), and Y ("ee-grek").' },
      { term: 'Accent Aigu (é — Acute Accent)', meaning: 'Upward slant appearing ONLY on letter "e" ("é"), giving crisp English "ay" sound—e.g., "école" (school), "été" (summer).' },
      { term: 'Accent Grave (è, à, ù)', meaning: 'Downward slant opening "è" into wide "eh" ("père" = father, "mère" = mother) and separating look-alikes on "à" (at/to) vs "a" (has) and "où" (where) vs "ou" (or).' },
      { term: 'Accent Circonflexe (â, ê, î, ô, û)', meaning: 'Pointed hat mark often marking a lost historical "s" (e.g., "hôpital" = hospital, "fête" = feast/festival, "forêt" = forest)!' },
      { term: 'Cédille (ç) & Tréma (ë, ï, ü)', meaning: 'Little hook under "c" ("ç") softening hard "c" before a/o/u into "s" ("garçon" = boy, "français"), plus two dots ("tréma") pronouncing adjacent vowels separately ("Noël" = Christmas, "maïs" = corn).' },
    ],
    formulas: [
      { label: 'Silent Final Consonant Trick ("CaReFuL")', expression: 'Final C, R, F, L are USUALLY PRONOUNCED (sac, bonjour, actif, hôtel) — other final consonants (-s, -t, -d, -p, -x, -z) stay SILENT!', notes: 'Exceptions exist, yet "CaReFuL" predicts French endings accurately ~85% of the time (e.g., "parle" / "petit" / "trois" drop final t/s)!' },
      { label: 'Cédille Sound Guard Rule', expression: 'c + a/o/u = hard /k/ ("car")   ⟹   ç + a/o/u = soft /s/ ("ça va!", "garçon", "reçu")!', notes: 'Wait: NEVER put a cédille before e or i ("ceci", "merci")—French "c" is ALREADY soft before e and i!' },
    ],
    sections: [
      {
        heading: 'Pronouncing Vowels, Nasal Sounds, and Silent Final Letters',
        paragraphs: [
          'Notice three trademark French sound habits: first, round your lips tightly to say "u" ("tu" = you, "salut" = hi) differently from "ou" ("vous" = you pl./formal, "bonjour"); second, initial "h" stays silent ("l’hôtel", "heure"); third, final "-s, -t, -d, -x" stay silent in everyday words like "salut" (sah-loo) and "petit" (puh-tee).',
          'Also note French "Liaison": when a normally silent final "-s" or "-n" meets a vowel starting the next word, it gently links across as /z/ or /n/—e.g., "les amis" sounds like "lay-zah-mee"!',
        ],
      },
      {
        heading: 'Why Those Five French Accents Never Are Optional Decoration',
        paragraphs: [
          'Leaving off French accents changes grammar, sound, and meaning! "é" sounds sharp ("café", "étudiant"), while "è" opens wide ("frère" = brother, "élève" = pupil). Notice too how the circonflexe hat ("^") reveals English word cousins hiding an ancient "s": fête (feast), île (island), forêt (forest), hôpital (hospital)!',
          'Finally, "tréma" double dots split two vowels cleanly ("Noël" = Noh-ell, not blended), while "ç" turns "garcon" cleanly into soft "garçon"!',
        ],
      },
    ],
    typesList: [
      { name: 'Accents on E (é, è, ê, ë)', description: 'Change vowel openness and separate vowel pairs.', example: 'école, mère, fête, Noël.' },
      { name: 'Meaning Distinguishing Graves (à, ù)', description: 'Do not change sound, only separate homophones.', example: 'a (has) vs à (to); ou (or) vs où (where).' },
      { name: 'Cédille (ç) & Nasal Vowels', description: 'Soft /s/ before a/o/u plus nasalized -an/-en/-in/-on.', example: 'français, garçon, bonjour, matin.' },
    ],
    characteristics: [
      'Accent aigu appears ONLY over letter "e" (é), never a/i/o/u.',
      'Cédille appears ONLY under "c" before a, o, or u (never before e or i).',
      'Final consonants beyond C, R, F, L are usually silent unless linked by Liaison.',
      'Letter "h" is never sounded like English "house" in standard French.',
    ],
    advantages: [
      'Consistent phonetic rules let students read almost any French sentence once accents are known.',
      'Spotting historical circonflexe links (fête/feast, hôpital/hospital) unlocks instant English cognates.',
      'Mastering ECOWAS neighbour language opens West African careers in trade, diplomacy, and journalism.',
    ],
    disadvantages: [
      'English keyboards hide é, è, ê, ç without international shortcuts.',
      'Silent endings make listening comprehension tricky until Liaison habits click.',
      'Dropping accents in WAEC/BECE French forfeits spelling accuracy marks.',
    ],
    table: {
      title: 'Five French Accents & Diacritics Reference Table',
      headers: ['Accent Name', 'Symbol(s)', 'Sound / Meaning Effect', 'Classic Examples'],
      rows: [
        ['Accent Aigu', 'é (only on e)', 'Crisp closed "ay" sound', 'école, café, étudiant'],
        ['Accent Grave', 'è, à, ù', 'Open "eh" on è; distinguishes à/où homophones', 'père, frère, à Paris, où?'],
        ['Accent Circonflexe', 'â, ê, î, ô, û', 'Slightly longer vowel; often marks ancient lost "s"', 'fête (feast), hôpital, être'],
        ['Tréma', 'ë, ï, ü', 'Pronounce second vowel separately cleanly', 'Noël, maïs, haïr'],
        ['Cédille', 'ç (before a/o/u)', 'Forces soft /s/ sound instead of hard /k/', 'garçon, français, leçon'],
      ],
    },
    diagram: {
      title: 'Quick Pronunciation & Accent Decision Map',
      ascii:
        '  See "c" ──▶ Before e/i? ──▶ Always /s/ ("merci", "ici")\n' +
        '          └── Before a/o/u? ─▶ Plain "c" = /k/ ("sac")  |  Hooked "ç" = /s/ ("garçon")\n\n' +
        '  Final Consonant? ──▶ In CaReFuL (C,R,F,L)? ─▶ Pronounce ("bonjour")\n' +
        '                   └── Otherwise (-s,-t,-d) ─▶ Stay SILENT ("salut", "petit")',
      description: 'Two fast pronunciation rules solving most beginner French reading traps.',
    },
    workedExamples: [
      {
        problem: 'Explain why "cédille" is needed in "français" and "garçon", yet WRONG in "merci".',
        steps: [
          'French letter "c" sounds hard (/k/) before a, o, u—so "ç" is needed to make /s/ in "français" (c before a) and "garçon" (c before o).',
          'Before "i" (or "e"), French "c" ALREADY sounds like soft /s/ automatically—so "merci" never takes a cédille!',
        ],
        answer: '"français" (before a) and "garçon" (before o) need ç for soft /s/; "merci" (before i) is already soft /s/.',
      },
      {
        problem: 'Choose the right accented word: (a) "Tu vas ___ l’école?" (où / ou), (b) "Il ___ un stylo" (a / à).',
        steps: [
          '(a) Question asks "Where are you going?" → Where = où (accent grave!).',
          '(b) Statement says "He has a pen" → Verb has = a (no accent!).',
        ],
        answer: '(a) où; (b) a.',
      },
    ],
    keyPoints: [
      'French uses the 26-letter alphabet with five key diacritics: aigu (é), grave (è/à/ù), circonflexe (ê), tréma (ë/ï), cédille (ç).',
      'Accent aigu (é) appears ONLY over e; cédille (ç) appears ONLY before a, o, u.',
      'CaReFuL final letters (c, r, f, l) are usually sounded; final -s, -t, -d stay silent.',
      'Homophones "a/à" and "ou/où" separate solely via accent grave.',
      'French letter "h" stays silent in pronunciation.',
    ],
    topicSummary:
      'Understanding L’Alphabet Français, silent CaReFuL endings, and the five diacritics (é, è, ê, ë, ç) builds accurate French reading, spelling, and listening fluency.',
    practiceQuestions: [
      { question: 'Over which single vowel can the Accent Aigu (´) appear in French?', options: ['a', 'e (é)', 'o', 'u'], answer: 'e (é)', explanation: 'Accent aigu occurs exclusively on letter "e" (é).' },
      { question: 'Before which vowels do you use "ç" (cédille) to produce soft /s/?', options: ['e and i', 'a, o, and u', 'y only', 'h only'], answer: 'a, o, and u', explanation: 'Before e/i, plain "c" is already soft; before a/o/u, "ç" prevents /k/.' },
      { question: 'Which word means "where" in French?', options: ['ou', 'où', 'a', 'à'], answer: 'où', explanation: 'où (with accent grave) = where; ou = or.' },
      { question: 'In "salut" (hi), which letter is silent according to standard pronunciation?', options: ['s', 'a', 'l', 'Final t'], answer: 'Final t', explanation: 'Final "t" falls outside CaReFuL and stays silent.' },
      { question: 'What English word link does the circonflexe in "fête" and "hôte/hôpital" hint at?', options: ['Dropped historical "s" (feast / hospital)', 'Silent "z"', 'Doubled "m"', 'Arabic root'], answer: 'Dropped historical "s" (feast / hospital)', explanation: 'Circonflexe frequently replaces an older French "s" preserved in English cognates.' },
      { question: 'What does the tréma (two dots) in "Noël" instruct the reader to do?', options: ['Drop the "o"', 'Pronounce "o" and "e" cleanly as two separate syllables', 'Make "l" silent', 'Whisper quietly'], answer: 'Pronounce "o" and "e" cleanly as two separate syllables', explanation: 'Tréma prevents two adjacent vowels from blending into one sound.' },
    ],
  },
  {
    id: 'ng-fr-t1-s2',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'First Term',
    order: 2,
    title: 'Greetings & Polite Expressions (Bonjour, Merci)',
    summary:
      'Essential French greetings ("Bonjour", "Bonsoir", "Salut"), formal "Vous" vs friendly "Tu" politeness rules ("Comment allez-vous?" vs "Ça va?"), courtesy phrases ("S’il vous plaît", "Merci", "Excusez-moi"), and farewells.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Step into a bakery in Cotonou or greet a French teacher in Lagos, and ONE polite greeting changes the entire room! Unlike English’s single "you", French splits politeness warmly between casual "Tu" (friends, family, children) and respectful "Vous" (teachers, elders, strangers)—making "Bonjour, Madame!" and "S’il vous plaît" golden keys of courtesy!',
    definitions: [
      { term: 'Bonjour & Bonsoir (Hello / Good Evening)', meaning: 'Polite daytime greeting ("Bonjour" used from morning until late afternoon) and evening greeting ("Bonsoir" used from dusk onward).' },
      { term: 'Salut! & Coucou! (Casual Hi)', meaning: 'Relaxed friendly greetings reserved strictly for classmates, close friends, and young siblings (NEVER use "Salut" with principals or elders!).' },
      { term: 'Tu vs Vous (Informal vs Formal You)', meaning: '"Tu" addresses one close peer/child warmly ("Comment vas-tu?"); "Vous" addresses elders, teachers, strangers, OR two or more people politely ("Comment allez-vous?").' },
      { term: 'Les Formules de Politesse (Magic Courtesy Words)', meaning: 'S’il vous plaît / S’il te plaît (Please), Merci beaucoup (Thank you very much), De rien / Je vous en prie (You’re welcome), Pardon / Excusez-moi (Excuse me / Sorry).' },
      { term: 'Au revoir & À bientôt (Farewells)', meaning: 'Polite goodbyes: Au revoir (Goodbye), À demain (See you tomorrow), À bientôt (See you soon), Bonne nuit (Goodnight—used only before sleeping!).' },
    ],
    formulas: [
      { label: 'Two-Track Greeting Formula (Formal vs Casual)', expression: 'FORMAL (Teacher/Elder): "Bonjour Monsieur/Madame! Comment allez-vous?" → "Très bien, merci. Et vous?"\nCASUAL (Friend): "Salut! Ça va?" → "Ça va bien, merci! Et toi?"', notes: 'Notice "Et vous?" mirrors formal politely, while "Et toi?" mirrors casual cleanly!' },
      { label: 'Polite Request & Thanks Loop', expression: '"Excusez-moi... S’il vous plaît!"  ──▶  "Merci beaucoup!"  ──▶  "De rien / Je vous en prie!"', notes: 'Wait: ALWAYS add "Monsieur", "Madame", or "Mademoiselle" right after "Bonjour/Merci" in formal Francophone etiquette!' },
    ],
    sections: [
      {
        heading: 'Choosing Between "Tu" and "Vous" Without Awkward Mistakes',
        paragraphs: [
          'Francophone etiquette values greeting elders BEFORE asking any question! Walk into an office or shop and say "Bonjour Monsieur/Madame" immediately. With a classmate named Paul or Amina, say "Salut Paul! Comment vas-tu?" or simply "Ça va?" ("Ça va bien, merci!").',
          'With your teacher, Principal, parent’s friend, or any stranger—or whenever speaking to TWO+ people at once—switch cleanly to "Vous": "Comment allez-vous?", "S’il vous plaît", "Excusez-moi"!',
        ],
      },
      {
        heading: 'Saying Goodbye at Different Hours: Bonsoir vs Bonne Nuit',
        paragraphs: [
          'Learners frequently mix up "Bonsoir" and "Bonne nuit"! Use "Bonsoir" when ARRIVING or greeting people in the evening (5 PM–9 PM). Use "Bonne nuit" strictly when parting to go to sleep at night! Other handy farewells include "Bonne journée!" (Have a nice day!), "À tout à l’heure!" (See you in a bit!), and "Bon week-end!".',
          'When sneezing or bumping someone accidentally, say softly "Pardon!" or "Désolé(e)!" (I’m sorry).',
        ],
      },
    ],
    typesList: [
      { name: 'Salutations (Greetings)', description: 'Bonjour (day), Bonsoir (evening), Salut (casual friends).', example: 'Bonjour Madame! Comment allez-vous?' },
      { name: 'Politesse (Courtesy Phrases)', description: 'S’il vous/te plaît, Merci beaucoup, De rien, Excusez-moi.', example: 'Merci beaucoup, Monsieur!' },
      { name: 'Congé (Farewells)', description: 'Au revoir, À demain, À bientôt, Bonne journée, Bonne nuit.', example: 'Au revoir! À demain!' },
    ],
    characteristics: [
      'Always separates formal/plural "Vous" from singular casual "Tu".',
      'Pairs "Bonjour/Merci" warmly with "Monsieur" or "Madame".',
      'Distinguishes "Bonsoir" (evening arrival) from "Bonne nuit" (bedtime farewell).',
      '"Ça va?" serves universally as both question ("How’s it going?") and answer ("Ça va bien!").',
    ],
    advantages: [
      'Immediate conversational polish when visiting Benin, Togo, Cameroon, France, or airports.',
      'Simple memorized chunks build instant speaking confidence from Week 1.',
      'Prevents cultural rudeness by respecting elder "Vous" boundaries.',
    ],
    disadvantages: [
      'Using casual "Tu / Salut" toward an adult stranger sounds abrupt or disrespectful.',
      'Forgetting the cédille in "Ça va?" spells "Ca va" wrongly.',
      'Saying "Bonne nuit" upon meeting someone at 7 PM sounds funny instead of "Bonsoir"!',
    ],
    table: {
      title: 'Essential French Greetings, Politeness & Farewells',
      headers: ['French Expression', 'Register', 'Polite Reply', 'English Meaning'],
      rows: [
        ['Bonjour, Monsieur/Madame!', 'Formal (Daytime)', 'Bonjour!', 'Hello / Good morning, Sir/Ma’am!'],
        ['Bonsoir!', 'Formal/Casual (Evening)', 'Bonsoir!', 'Good evening!'],
        ['Salut! Ça va?', 'Casual (Friends)', 'Ça va bien, merci! Et toi?', 'Hi! How is it going?'],
        ['Comment allez-vous?', 'Formal / Plural', 'Très bien, merci. Et vous?', 'How are you?'],
        ['S’il vous plaît / Merci', 'Formal Request/Thanks', 'Je vous en prie / De rien', 'Please / Thank you — You’re welcome'],
        ['Au revoir! À demain!', 'Universal Farewell', 'Au revoir! Bonne journée!', 'Goodbye! See you tomorrow!'],
      ],
    },
    diagram: {
      title: 'Tu vs Vous Etiquette Decision Tree',
      ascii:
        '  Speaking to someone? ──▶ 2+ people? ────────────────────▶ ALWAYS "VOUS"\n' +
        '                       └── 1 person ──▶ Elder/Teacher? ───▶ "VOUS" (Bonjour, S’il vous plaît)\n' +
        '                                    └── Close Friend/Child? ▶ "TU" (Salut, S’il te plaît)',
      description: 'Simple two-question filter picking "Tu" vs "Vous" cleanly every time.',
    },
    workedExamples: [
      {
        problem: 'Write a polite 4-line French greeting exchange between student Chidi and his female teacher Madame Diallo at 9:00 AM.',
        steps: [
          'Chidi uses daytime formal greeting + title + Vous: "Bonjour Madame Diallo! Comment allez-vous?"',
          'Madame Diallo answers warmly: "Bonjour Chidi! Je vais très bien, merci. Et toi?"',
          'Chidi replies: "Ça va très bien, merci Madame!"',
        ],
        answer: 'Chidi: "Bonjour Madame! Comment allez-vous?" | Teacher: "Bonjour Chidi! Très bien, merci. Et toi?" | Chidi: "Ça va bien, merci!"',
      },
      {
        problem: 'Choose the right phrase: (a) Meeting someone at 8:00 PM ("Bonsoir / Bonne nuit"), (b) Asking a friend "please" ("S’il te plaît / S’il vous plaît").',
        steps: [
          '(a) Arriving/greeting at 8:00 PM uses "Bonsoir!" (Bonne nuit is ONLY for parting to bed!).',
          '(b) Asking a close friend uses casual "tu/te" → "S’il te plaît!"',
        ],
        answer: '(a) Bonsoir!; (b) S’il te plaît!',
      },
    ],
    keyPoints: [
      'Use "Bonjour" (day), "Bonsoir" (evening arrival), and "Bonne nuit" (bedtime farewell ONLY).',
      'Reserve "Tu / Salut" for friends, family, and children; use "Vous" for elders, teachers, strangers, and groups.',
      'Magic courtesy: S’il vous plaît (Please), Merci beaucoup (Thank you), De rien / Je vous en prie (You’re welcome).',
      '"Ça va?" (with cédille!) works as both informal question and reply.',
      'Au revoir (Goodbye), À bientôt (See you soon), À demain (See you tomorrow).',
    ],
    topicSummary:
      'Mastering French greetings and "Tu vs Vous" courtesy opens respectful, natural communication across classrooms, Francophone West Africa, and everyday hospitality.',
    practiceQuestions: [
      { question: 'Which greeting should you say to your school Principal at 10:00 AM?', options: ['Salut!', 'Bonjour, Monsieur/Madame!', 'Bonne nuit!', 'De rien!'], answer: 'Bonjour, Monsieur/Madame!', explanation: 'Formal daytime respect requires "Bonjour" plus title.' },
      { question: 'When should you say "Bonne nuit"?', options: ['Arriving at 6 PM', 'Going to sleep at night', 'Saying thank you', 'Greeting a friend at lunch'], answer: 'Going to sleep at night', explanation: 'Use "Bonsoir" upon meeting in the evening; "Bonne nuit" only at bedtime.' },
      { question: 'Translate "S’il vous plaît."', options: ['Thank you', 'Please (formal/plural)', 'Goodbye', 'Where is it?'], answer: 'Please (formal/plural)', explanation: 'S’il vous plaît = please (formal/plural); S’il te plaît = casual.' },
      { question: 'What is the polite reply to "Merci beaucoup!"?', options: ['Bonjour!', 'De rien / Je vous en prie!', 'Pardon!', 'Salut!'], answer: 'De rien / Je vous en prie!', explanation: 'Both mean "You are welcome / Don’t mention it."' },
      { question: 'Which pronoun do you use when speaking to THREE friends together?', options: ['Tu', 'Vous', 'Je', 'Il'], answer: 'Vous', explanation: 'Plural "you" ALWAYS takes "Vous", even among close friends!' },
      { question: 'What does "À demain!" mean?', options: ['See you soon', 'Good evening', 'See you tomorrow', 'I am fine'], answer: 'See you tomorrow', explanation: 'Demain = tomorrow; À demain = See you tomorrow.' },
    ],
  },
  {
    id: 'ng-fr-t1-s3',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'First Term',
    order: 3,
    title: 'Introducing Yourself (Se Présenter)',
    summary:
      'Complete French self-introduction ("Je m’appelle...", "J’ai quinze ans", "J’habite à...", "Je suis nigérian/nigériane", "J’aime..."), asking others ("Comment t’appelles-tu?"), and reflexive "s’appeler".',
    readMinutes: 16,
    notes: [],
    introduction:
      'Imagine joining an international student camp in Lomé or Cotonou: in just FIVE crisp French sentences ("Je m’appelle...", "J’ai ... ans", "Je suis nigérian(e)", "J’habite à...", "J’aime..."), you can introduce your name, age, nationality, home city, and favourite hobby smoothly! Watch one surprising French trap too: in French, you don’t "be" 15 years old—you HAVE 15 years ("J’ai quinze ans" using verb Avoir)!',
    definitions: [
      { term: 'Se Présenter (Introducing Oneself)', meaning: 'Stating key personal identity details: name, age, nationality, residence, school, and interests.' },
      { term: 'Je M’appelle... (My Name Is...)', meaning: 'Literally "I call myself..." using reflexive verb "s’appeler"—paired with question "Comment t’appelles-tu?" (casual) or "Comment vous appelez-vous?" (formal).' },
      { term: 'J’ai ... Ans (Stating Age with Avoir!)', meaning: 'French expresses age with AVOIR (have), NEVER Être (be): "J’ai quatorze ans" (I am 14 years old), "Quel âge as-tu?" (How old are you?).' },
      { term: 'Nationalité (Masculine vs Feminine)', meaning: 'Adjectives of nationality agree with speaker gender and stay lowercase in French: "nigérian" (m.) vs "nigériane" (f.), "béninois/béninoise", "français/française"!' },
      { term: 'J’habite à... (Where I Live)', meaning: 'Expressing town/city residence cleanly using "habiter à + city" (silent h!): "J’habite à Abuja" vs country "au Nigéria".' },
    ],
    formulas: [
      { label: 'Five-Line French Self-Introduction Blueprint', expression: '1. Je m’appelle [Name].\n2. J’ai [Age] ans.\n3. Je suis nigérian (m.) / nigériane (f.).\n4. J’habite à [City], au Nigéria.\n5. J’aime [Hobby/Subject, e.g. le football et la lecture]!', notes: 'Memorize these five frames and swap details cleanly for ANY oral or written exam prompt!' },
      { label: 'CRITICAL Age Verb Rule (Avoir vs Être)', expression: 'RIGHT: "J’ai quinze ans." (I HAVE 15 years)   |   WRONG: "Je suis quinze ans!" (NEVER use "suis" for age!)', notes: 'Always pair age with "J’ai / Tu as / Il a..." + "ans"!' },
    ],
    sections: [
      {
        heading: 'Asking and Answering Name, Age, Nationality, and Residence',
        paragraphs: [
          'Notice how questions pair cleanly in casual vs formal forms: "Comment t’appelles-tu?" / "Comment tu t’appelles?" → "Je m’appelle Tunde." "Quel âge as-tu?" → "J’ai treize ans." "Où habites-tu?" → "J’habite à Enugu." "Quelle est ta nationalité?" → "Je suis nigérian" (boy) / "Je suis nigériane" (girl)!',
          'Watch two neat French capitalization and preposition details: French nationalities ("nigérian, français, ghanéen") take LOWERCASE letters when describing yourself ("Je suis nigériane"), and cities ALWAYS take "à" ("à Lagos, à Kano"), while masculine country "le Nigéria" takes "au" ("au Nigéria")!',
        ],
      },
      {
        heading: 'Sharing Hobbies and Presenting a Friend (Il / Elle)',
        paragraphs: [
          'Add personality easily with "J’aime..." (I like) or "J’adore..." (I love): "J’aime les mathématiques et la musique." When introducing a classmate instead of yourself, switch cleanly to Il/Elle: "Voici mon ami Musa. Il s’appelle Musa. Il a quinze ans. Il habite à Kano. Il aime le football."',
          'For a female friend: "Voici mon amie Ngozi. Elle s’appelle Ngozi. Elle a quinze ans. Elle est nigériane. Elle aime danser."',
        ],
      },
    ],
    typesList: [
      { name: 'Identité (Name & Origin)', description: 'Je m’appelle..., Je suis nigérian(e), J’habite à...', example: 'Je m’appelle Amina; j’habite à Kaduna.' },
      { name: 'Âge (Age with Avoir)', description: 'J’ai + [number] + ans (NEVER suis!).', example: 'J’ai seize ans.' },
      { name: 'Goûts (Likes & School)', description: 'Je suis élève à..., J’aime / Je n’aime pas...', example: 'J’aime la biologie et le sport.' },
    ],
    characteristics: [
      'Uses reflexive verb "s’appeler" (double l in je m’appelle, tu t’appelles, il s’appelle!).',
      'Always uses verb "avoir" (j’ai... ans) for age—never "être".',
      'Nationality adjectives stay lowercase and add "-e" for females ("nigérian → nigériane").',
      'Preposition "à" precedes cities ("à Ibadan"), whereas "au" precedes "Nigéria" ("au Nigéria").',
    ],
    advantages: [
      'Gives beginners an immediate, fluent 30-second spoken monologue.',
      'Teaches three core verbs naturally: s’appeler, avoir, être, habiter, aimer.',
      'Prepares students cleanly for French oral interviews and pen-pal letters.',
    ],
    disadvantages: [
      'English speakers frequently write "Je suis 14 ans" by translating "I am 14" word-for-word!',
      'Capitalizing "Nigérian" when used as an adjective breaks French capitalization rules.',
      'Forgetting double "l" in "appelle" or accent on "à" ("j’habite à") loses spelling points.',
    ],
    table: {
      title: 'Essential Questions & Answers for Se Présenter',
      headers: ['Question (Casual / Formal)', 'Meaning', 'Sample Answer'],
      rows: [
        ['Comment t’appelles-tu? / vous appelez-vous?', 'What is your name?', 'Je m’appelle Zainab.'],
        ['Quel âge as-tu? / avez-vous?', 'How old are you?', 'J’ai quinze ans.'],
        ['Quelle est ta nationalité?', 'What is your nationality?', 'Je suis nigérian (m.) / nigériane (f.).'],
        ['Où habites-tu? / habitez-vous?', 'Where do you live?', 'J’habite à Port Harcourt, au Nigéria.'],
        ['Qu’est-ce que tu aimes?', 'What do you like?', 'J’aime lire et jouer au football.'],
      ],
    },
    diagram: {
      title: '5-Step French Introduction Profile Card',
      ascii:
        '  ┌───────── MON PROFIL ─────────┐\n' +
        '  │ Nom:        Je m’appelle ... │\n' +
        '  │ Âge:        J’ai ... ans     │  ◀── Verb AVOIR!\n' +
        '  │ Pays:       Je suis nigérian(e) │\n' +
        '  │ Ville:      J’habite à ...   │\n' +
        '  │ Passions:   J’aime ...       │\n' +
        '  └──────────────────────────────┘',
      description: 'Five compact templates building any fluent French self-introduction.',
    },
    workedExamples: [
      {
        problem: 'Spot and fix TWO classic beginner errors in: "Je suis quatorze ans et j’habite a Lagos, Nigéria."',
        steps: [
          '1. Age in French uses AVOIR ("J’ai"), never "Je suis" → "J’ai quatorze ans".',
          '2. Preposition "à" before a city MUST take an accent grave ("à Lagos"), and country Nigeria takes "au" ("au Nigéria").',
        ],
        answer: '"J’ai quatorze ans et j’habite à Lagos, au Nigéria."',
      },
      {
        problem: 'Introduce your female friend Ngozi (age 16, Nigerian, lives in Owerri, likes music) in 4 French sentences.',
        steps: [
          'Name: Elle s’appelle Ngozi.',
          'Age: Elle a seize ans.',
          'Nationality (feminine -e): Elle est nigériane.',
          'City & Hobby: Elle habite à Owerri et elle aime la musique.',
        ],
        answer: 'Elle s’appelle Ngozi. Elle a seize ans. Elle est nigériane. Elle habite à Owerri et elle aime la musique.',
      },
    ],
    keyPoints: [
      '"Je m’appelle..." (with double l!) states your name; "Comment t’appelles-tu?" asks casually.',
      'ALWAYS use verb "avoir" for age: "J’ai quinze ans" (NEVER "Je suis").',
      'Nationality adjectives stay lowercase and add "-e" for feminine ("nigérian / nigériane").',
      'Use "à" before city names ("à Kano") and "au" before "Nigéria" ("au Nigéria").',
      '"J’aime..." shares hobbies cleanly with classmates or pen-pals.',
    ],
    topicSummary:
      'Se Présenter equips learners to share name, age (with avoir), nationality, residence, and interests fluently in natural French sentences.',
    practiceQuestions: [
      { question: 'Which verb MUST be used to state your age in French?', options: ['Être (Je suis)', 'Avoir (J’ai)', 'Aller (Je vais)', 'Parler (Je parle)'], answer: 'Avoir (J’ai)', explanation: 'French expresses age with avoir: "J’ai seize ans."' },
      { question: 'Which spelling is correct for a female Nigerian introducing herself?', options: ['Je suis Nigérian', 'Je suis nigérian', 'Je suis nigériane', 'J’ai nigériane'], answer: 'Je suis nigériane', explanation: 'Adjectives of nationality stay lowercase and take "-e" for feminine.' },
      { question: 'Choose the right preposition: "J’habite ___ Ibadan, ___ Nigéria."', options: ['au / à', 'à / au', 'en / à', 'de / au'], answer: 'à / au', explanation: 'Cities take "à" (à Ibadan) and masculine "le Nigéria" takes "au" (au Nigéria).' },
      { question: 'How do you ask a classmate "What is your name?"', options: ['Quel âge as-tu?', 'Comment t’appelles-tu?', 'Où vas-tu?', 'Ça va?'], answer: 'Comment t’appelles-tu?', explanation: 'Comment t’appelles-tu? asks a peer’s name casually.' },
      { question: 'Spot the missing letter: "Il s’apele Musa."', options: ['Needs double p', 'Needs double l ("s’appelle")', 'Needs cédille', 'Needs accent aigu'], answer: 'Needs double l ("s’appelle")', explanation: 'S’appeler doubles the "l" in present singular (s’appelle).' },
      { question: 'Translate "Quel âge avez-vous?"', options: ['Where do you live?', 'How old are you? (formal/plural)', 'What is your job?', 'When is your birthday?'], answer: 'How old are you? (formal/plural)', explanation: '"Vous avez" addresses elders, teachers, or groups formally.' },
    ],
  },
  {
    id: 'ng-fr-t1-s4',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'First Term',
    order: 4,
    title: 'Numbers 1 to 100 (Les Nombres)',
    summary:
      'French counting from zéro (0) to cent (100)—0–20 foundations, regular tens 30–60 ("trente, quarante, cinquante, soixante"), and iconic base-20 multiples 70 (60+10), 80 (4×20), and 90 (4×20+10)!',
    readMinutes: 17,
    notes: [],
    introduction:
      'Ready for one of the most famous math puzzles in any world language?! Counting 1 to 69 in French works just like English—then suddenly at 70, French turns into quick mental arithmetic: 70 is "sixty-ten" (soixante-dix), 80 is "four twenties" (quatre-vingts), and 99 is "four twenties nineteen" (quatre-vingt-dix-neuf)! Learn that trick once and you’ll NEVER forget French numbers!',
    definitions: [
      { term: 'Les Chiffres 0–20 (Core Base)', meaning: 'zéro, un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix, onze, douze, treize, quatorze, quinze, seize, dix-sept, dix-huit, dix-neuf, vingt.' },
      { term: 'Les Dizaines Régulières (30–60)', meaning: 'Smooth tens ending in "-ante": trente (30), quarante (40), cinquante (50), soixante (60).' },
      { term: 'Soixante-Dix (70s = 60 + 10..19)', meaning: 'Seventy through 79 build straight onto "soixante" using 10–19: soixante-dix (70), soixante et onze (71), soixante-douze (72)... soixante-dix-neuf (79)!' },
      { term: 'Quatre-Vingts (80s = 4 × 20 + 1..9)', meaning: 'Eighty literally means "four twenties" (quatre-vingts — with "-s" at 80 alone!), dropping the "-s" cleanly from 81–89 (quatre-vingt-un = 81).' },
      { term: 'Quatre-Vingt-Dix (90s = 80 + 10..19)', meaning: 'Ninety through 99 attach teens 10–19 right onto "quatre-vingt": quatre-vingt-dix (90), quatre-vingt-onze (91)... quatre-vingt-dix-neuf (99); then Cent (100)!' },
    ],
    formulas: [
      { label: 'The "et" +1 Rule (21, 31, 41, 51, 61, 71!)', expression: '21 = vingt et un  |  31 = trente et un  |  41 = quarante et un  |  61 = soixante et un  |  71 = soixante et onze!\nWatch Out: 81 drops "et" → quatre-vingt-un!  |  91 drops "et" → quatre-vingt-onze!', notes: 'Only 21–71 use "et"; 81 and 91 use hyphens cleanly without "et"!' },
      { label: 'Base-20 French Math Shortcuts (70–99)', expression: '70–79 = 60 + (10..19)   |   80–89 = 4×20 + (0..9)   |   90–99 = 4×20 + (10..19)   |   100 = Cent (Mille = 1,000)', notes: 'Notice "Cent" and "Mille" NEVER say "un cent" or "un mille"—just "cent" (100) and "mille" (1,000)!' },
    ],
    sections: [
      {
        heading: 'Zero to Sixty-Nine: Patterns and Silent Letter Watch-Outs',
        paragraphs: [
          'Drill 1–16 rhythmically: notice 11–16 all end in "-ze" (onze, douze, treize, quatorze, quinze, seize), then 17–19 simply add "dix-" in front (dix-sept, dix-huit, dix-neuf)! For pronunciation: drop the "p" in "sept" (set), sound final "-t" in "huit" (weet), and soften "x" in "six / dix" to /s/ (sees / dees) alone—or silent before nouns ("six livres" = see leevr)!',
          'Tens 20–60 join units 2–9 with hyphens ("vingt-deux", "quarante-cinq"), while "-1" takes "et" ("vingt et un", "cinquante et un").',
        ],
      },
      {
        heading: 'Conquering 70–100 Like Mental Arithmetic Champions',
        paragraphs: [
          'Whenever you hear "soixante..." wait half a second before writing 60! If a small unit (1–9) follows—"soixante-quatre"—it’s 64. If a 10–19 teen follows—"soixante-quatorze"—add 60 + 14 = 74!',
          'Same golden pause on "quatre-vingt..." (80): small unit (1–9) = 80s ("quatre-vingt-cinq" = 85), whereas teen (10–19) = 90s ("quatre-vingt-quinze" = 80 + 15 = 95)! Remember 80 takes "-s" ("quatre-vingts"), and drops "-s" whenever another number follows ("quatre-vingt-deux").',
        ],
      },
    ],
    typesList: [
      { name: '0–20 & "et" Ones (21–71)', description: 'Irregular teens ending in "-ze" (11–16) and "et" connector on 21..71.', example: 'trente et un (31), soixante et onze (71).' },
      { name: '60+10 Teens (70–79)', description: 'Soixante joined to 10–19.', example: 'soixante-treize (73), soixante-dix-huit (78).' },
      { name: '4×20 System (80–100)', description: 'Quatre-vingts (80), quatre-vingt-un..dix-neuf (81–99), cent (100).', example: 'quatre-vingt-douze (92).' },
    ],
    characteristics: [
      'Numbers 11–16 end uniformly in "-ze" (onze through seize).',
      'Word "et" appears in 21, 31, 41, 51, 61, and 71—dropped completely in 81 and 91.',
      '"Quatre-vingts" carries plural "-s" ONLY when ending at exact 80 (80, 180) without trailing digits.',
      '"Cent" (100) and "Mille" (1,000) never take "un" before them.',
    ],
    advantages: [
      'Clear 20s-based arithmetic rhythm turns 70–99 into fun, logical building blocks.',
      'Directly unlocks prices, ages, phone digits, calendar days, and exam scores.',
      'Builds instant French listening sharpness around the "60 vs 70" and "80 vs 90" forks.',
    ],
    disadvantages: [
      'Listening hurriedly mistakes "soixante-douze" (72) for 62 if you stop listening early!',
      'Keeping or dropping "-s" on "quatre-vingts" vs "quatre-vingt-un" trips careless spellers.',
      'Remembering "et" on 71 ("soixante et onze") vs hyphen on 81/91 takes practice.',
    ],
    table: {
      title: 'French Numbers 1 to 100 Key Milestones',
      headers: ['Digit', 'French Spelling', 'Logic / Spelling Cue', 'Compare Pair'],
      rows: [
        ['15 / 18', 'quinze / dix-huit', 'Ends in -ze (15) vs dix+8 (18)', 'cinq (5) vs quinze (15)'],
        ['21 / 35', 'vingt et un / trente-cinq', '"et" for 21; hyphen for 22–29', 'vingt-deux (22)'],
        ['64 / 74', 'soixante-quatre / soixante-quatorze', '60+4 = 64 vs 60+14 = 74!', 'Listen past "soixante"!'],
        ['80 / 81', 'quatre-vingts / quatre-vingt-un', 'Drops -s AND no "et" on 81', 'quatre-vingt-deux (82)'],
        ['95 / 100', 'quatre-vingt-quinze / cent', '80+15 = 95; Cent (never un cent!)', 'mille = 1,000'],
      ],
    },
    diagram: {
      title: 'Listening Fork for French 60s–90s',
      ascii:
        '  Hear "SOIXANTE..." ──▶ Followed by 1..9?  ──▶  61–69 ("soixante-trois" = 63)\n' +
        '                     └── Followed by 10..19? ─▶  70–79 ("soixante-treize" = 73)\n\n' +
        '  Hear "QUATRE-VINGT..." ▶ Followed by 1..9? ─▶  81–89 ("quatre-vingt-six" = 86)\n' +
        '                       └── Followed by 10..19? ▶  90–99 ("quatre-vingt-seize" = 96)',
      description: 'Wait for the second word after soixante or quatre-vingt before locking the tens digit!',
    },
    workedExamples: [
      {
        problem: 'Write these numbers in French: (a) 47, (b) 71, (c) 80, (d) 98.',
        steps: [
          '(a) 47 = 40 + 7 → quarante-sept.',
          '(b) 71 = 60 + 11 (uses "et"!) → soixante et onze.',
          '(c) 80 = 4 × 20 (keeps trailing "-s") → quatre-vingts.',
          '(d) 98 = 80 + 18 → quatre-vingt-dix-huit.',
        ],
        answer: '(a) quarante-sept; (b) soixante et onze; (c) quatre-vingts; (d) quatre-vingt-dix-huit.',
      },
      {
        problem: 'Calculate and write the French total: "soixante-douze + vingt et un = ?" (in digits and French).',
        steps: [
          'soixante-douze = 60 + 12 = 72.',
          'vingt et un = 21.',
          'Add: 72 + 21 = 93.',
          '93 in French = 80 + 13 → quatre-vingt-treize.',
        ],
        answer: '93 (quatre-vingt-treize).',
      },
    ],
    keyPoints: [
      '0–20 foundations: pay close attention to 11–16 (-ze) and silent "p" in sept.',
      'Tens 30–60: trente, quarante, cinquante, soixante.',
      '70–79 = soixante + 10..19 ("soixante et onze" = 71).',
      '80 = quatre-vingts (-s!); 81–99 drop "-s" and omit "et" (quatre-vingt-un = 81; quatre-vingt-quinze = 95).',
      '100 = cent (never "un cent") and 1,000 = mille.',
    ],
    topicSummary:
      'French numbers combine regular tens (20–60) with structured base-20 building blocks (70–99) and clean "et"/hyphen rules up to cent (100).',
    practiceQuestions: [
      { question: 'How do you write 75 in French?', options: ['soixante-cinq', 'soixante-quinze', 'quatre-vingt-cinq', 'septante-cinq'], answer: 'soixante-quinze', explanation: '60 (soixante) + 15 (quinze) = 75.' },
      { question: 'Which option spells 81 accurately?', options: ['quatre-vingts et un', 'quatre-vingt et un', 'quatre-vingt-un', 'huitante-un'], answer: 'quatre-vingt-un', explanation: '81 drops both the "-s" on vingt and the word "et".' },
      { question: 'Convert "quatre-vingt-quatorze" into digits.', options: ['84', '94', '74', '64'], answer: '94', explanation: 'quatre-vingt (80) + quatorze (14) = 94.' },
      { question: 'Which number keeps the plural "-s" on "vingts"?', options: ['80 (quatre-vingts)', '81', '85', '90'], answer: '80 (quatre-vingts)', explanation: 'Exact 80 keeps "-s" because no smaller number follows it.' },
      { question: 'How do you say "100" in Standard French?', options: ['un cent', 'cent', 'dix-dix', 'mille'], answer: 'cent', explanation: 'Say simply "cent" for 100 and "mille" for 1,000.' },
      { question: 'Translate "cinquante et un".', options: ['41', '51', '61', '71'], answer: '51', explanation: 'cinquante (50) + et + un (1) = 51.' },
    ],
  },
  {
    id: 'ng-fr-t1-s5',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'First Term',
    order: 5,
    title: 'Days, Months & Telling Date',
    summary:
      'French days of the week ("Les jours": lundi–dimanche) and 12 months ("Les mois": janvier–décembre), lowercase rules, and full French date formula ("Le + [1er / number] + [month]", "C’est quel jour?").',
    readMinutes: 16,
    notes: [],
    introduction:
      'Catch two quick surprises about French calendars before writing your diary: FIRST, French days and months are NEVER capitalized inside sentences ("lundi, mars", NOT "Lundi, Mars"!) and SECOND, French weeks start on Monday ("lundi") and NEVER use "on" before days—just write "lundi" for "On Monday"!',
    definitions: [
      { term: 'Les Jours de la Semaine (7 Days)', meaning: 'lundi (Mon), mardi (Tue), mercredi (Wed), jeudi (Thu), vendredi (Fri), samedi (Sat), dimanche (Sun)—all masculine and lowercase!' },
      { term: 'Les Mois de l’Année (12 Months)', meaning: 'janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre—all lowercase and masculine!' },
      { term: 'La Date Complète (Full Date Formula)', meaning: '"C’est + le + [Day Number] + [Month]" (using "le 1er" / "le premier" ONLY for the 1st of a month, and cardinal numbers 2–31 for every other day!).' },
      { term: 'Le + Jour (Habitual "Every...")', meaning: 'Putting "le" before a day changes "Monday" into "On Mondays / Every Monday": "Le dimanche, je vais à l’église" vs bare "Dimanche, je vais..." (This Sunday!).' },
      { term: 'En + Mois (In a Month)', meaning: 'Saying "in April / in October" always uses preposition "en" (or "au mois de"): "en avril", "en octobre", "en décembre".' },
    ],
    formulas: [
      { label: 'French Date Formula ("Quelle est la date?")', expression: 'Aujourd’hui, c’est + [Day] + le + [1er OR Cardinal 2–31] + [lowercase Month] + [Year]!', notes: 'Example: "Aujourd’hui, c’est mardi, le 14 juillet 2026" — Notice: NO "of" ("de"), NO "-th", NO capitals on mardi/juillet!' },
      { label: '1st vs 2nd–31st of the Month Rule', expression: '1st of Month = "le premier" ("le 1er mai")   |   2nd to 31st = Regular Numbers ("le deux mai", "le vingt-cinq décembre")!', notes: 'English says "2nd, 3rd, 15th" ordinals; French uses regular numbers for 2–31!' },
    ],
    sections: [
      {
        heading: 'Seven Days & Twelve Months: Lowercase & Spelling Traps',
        paragraphs: [
          'Compare English and French carefully: English capitalizes Monday and January; French keeps lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche AND janvier through décembre strictly LOWERCASE unless starting a sentence! Notice too four accents in months: "février" (acute é), "août" (circonflexe û — pronounced "oo"!), and "décembre" (acute é)!',
          'Remember week order: French school planners begin on "lundi" (Monday) and place "samedi / dimanche" together as "le week-end"!',
        ],
      },
      {
        heading: 'Writing Dates, Birthdays, and "On + Day" Cleanly',
        paragraphs: [
          'Asking the day uses "Quel jour sommes-nous?" ("Nous sommes mercredi" or "C’est mercredi"). Asking the date uses "Quelle est la date aujourd’hui?" → "C’est le 1er octobre" (October 1st — Nigeria’s Independence Day!) or "Mon anniversaire est le quinze mars" (March 15th).',
          'Never insert English "sur" for "on Monday": say simply "Lundi, j’ai cours de français" (On Monday, I have French class) vs "Le lundi, j’ai cours" (Every Monday, I have class)!',
        ],
      },
    ],
    typesList: [
      { name: 'Les Jours (Days)', description: 'lundi–dimanche (lowercase; all masculine).', example: 'Quel jour sommes-nous? — Jeudi.' },
      { name: 'Les Mois (Months)', description: 'janvier–décembre (lowercase; watch février, août, décembre accents!).', example: 'Mon anniversaire est en août.' },
      { name: 'La Date (le + number + month)', description: 'Uses "premier (1er)" only for day 1; regular numbers for 2–31.', example: 'C’est le 1er octobre / le 25 décembre.' },
    ],
    characteristics: [
      'Days and months ALWAYS stay lowercase in standard French.',
      'Only the 1st of any month takes ordinal "premier (1er)"; days 2–31 use plain cardinals.',
      'Preposition "en" precedes months ("en janvier") while zero preposition precedes a specific single day ("lundi").',
      'Time words: "hier" (yesterday), "aujourd’hui" (today), "demain" (tomorrow).',
    ],
    advantages: [
      'Close Latin cognates (septembre, octobre, novembre, décembre) make months fast to learn.',
      'Using cardinal numbers 2–31 for dates removes tricky ordinal spelling.',
      'Distinguishing "lundi" (this Monday) vs "le lundi" (every Monday) adds crisp precision.',
    ],
    disadvantages: [
      'English interference tempts students to capitalize Lundi / Janvier or add "-th" ("le 15e").',
      'Pronouncing "août" (/u/) or silent "r" in "février" surprises beginners.',
      'Mixing up "mardi" (Tuesday) and "mercredi" (Wednesday) happens if unpractised.',
    ],
    table: {
      title: 'French Days, Accented Months & Time Words',
      headers: ['Category', 'French Words', 'Key Rule / Pronunciation'],
      rows: [
        ['Mon – Thu', 'lundi, mardi, mercredi, jeudi', 'Always lowercase; mardi=Tue, mercredi=Wed'],
        ['Fri – Sun', 'vendredi, samedi, dimanche', 'Le samedi = every Saturday'],
        ['Accented Months', 'février, août, décembre', 'é on février/décembre; û on août ("oo")'],
        ['1st vs 14th Date', 'le 1er janvier / le 14 juillet', 'Ordinal "1er" ONLY for the 1st!'],
        ['Time Anchors', 'hier / aujourd’hui / demain', 'Yesterday / Today / Tomorrow'],
      ],
    },
    diagram: {
      title: 'French Date & Preposition Switch',
      ascii:
        '  1st of Month?  ──▶  "le 1er" + month   (le premier mai)\n' +
        '  2nd–31st?      ──▶  "le" + number + month (le vingt mars)\n\n' +
        '  Single Day?    ──▶  NO article  ("Mardi, je joue" = This Tuesday)\n' +
        '  Every Week?    ──▶  Add "le"    ("Le mardi, je joue" = Every Tuesday)',
      description: 'Visual summary preventing capitalization, ordinal, and "on + day" errors.',
    },
    workedExamples: [
      {
        problem: 'Write these two dates in natural Standard French: (a) May 1st, 2026, (b) October 22nd, 2026.',
        steps: [
          '(a) 1st of month takes "le 1er" and lowercase "mai" → "le 1er mai 2026" (or le premier mai 2026).',
          '(b) 22nd takes regular cardinal "22" and lowercase "octobre" → "le 22 octobre 2026" (le vingt-deux octobre 2026).',
        ],
        answer: '(a) le 1er mai 2026; (b) le 22 octobre 2026.',
      },
      {
        problem: 'Spot and fix TWO mistakes in: "Le Lundi, Je vais à l’école en Mars."',
        steps: [
          '1. Days and months are NEVER capitalized mid-sentence in French → lowercase "lundi" and "mars".',
          '2. (Note: "Je" mid-sentence stays lowercase "je"; "en mars" is good; "Le lundi" means "Every Monday", which is grammatical once lowercased!).',
        ],
        answer: '"Le lundi, je vais à l’école en mars."',
      },
    ],
    keyPoints: [
      'Days: lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche (always lowercase!).',
      'Months: janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre (always lowercase!).',
      'Dates use "le 1er" (premier) ONLY for the 1st, and cardinal numbers 2–31 for all other days.',
      '"lundi" = on Monday; "le lundi" = every Monday; "en + month" = in [month].',
      'Hier (yesterday), aujourd’hui (today), demain (tomorrow).',
    ],
    topicSummary:
      'French calendar rules pair lowercase days and months with cardinal date expressions ("le + number + month") and clear "en / le" prepositions.',
    practiceQuestions: [
      { question: 'Which day of the week is "mercredi"?', options: ['Monday', 'Tuesday', 'Wednesday', 'Friday'], answer: 'Wednesday', explanation: 'lundi (Mon), mardi (Tue), mercredi (Wed).' },
      { question: 'How do you correctly write "March 1st" in French?', options: ['le 1 Mars', 'le 1er mars', 'le un mars', 'en 1er Mars'], answer: 'le 1er mars', explanation: 'First day uses "1er" (premier) and lowercase "mars".' },
      { question: 'Which month requires an accent circonflexe (û)?', options: ['janvier', 'août (August)', 'avril', 'juin'], answer: 'août (August)', explanation: 'août carries circonflexe on u.' },
      { question: 'What does "Le dimanche, nous allons à l’église" mean?', options: ['Last Sunday only', 'Every Sunday / On Sundays', 'Next Sunday', 'Never on Sunday'], answer: 'Every Sunday / On Sundays', explanation: 'Adding "le" before a day indicates habitual weekly action.' },
      { question: 'Which sentence obeys French capitalization rules?', options: ['Aujourd’hui, c’est Vendredi en Juillet.', 'Aujourd’hui, c’est vendredi en juillet.', 'Aujourd’hui, c’est vendredi en Juillet.', 'Aujourd’hui, C’est Vendredi.'], answer: 'Aujourd’hui, c’est vendredi en juillet.', explanation: 'Days and months remain lowercase in French.' },
      { question: 'Translate "demain".', options: ['Yesterday', 'Today', 'Tomorrow', 'Last month'], answer: 'Tomorrow', explanation: 'hier = yesterday; aujourd’hui = today; demain = tomorrow.' },
    ],
  },
  {
    id: 'ng-fr-t1-s6',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'First Term',
    order: 6,
    title: 'Definite & Indefinite Articles (Le, La, Les, Un, Une)',
    summary:
      'French gender markers ("Les Articles Définis": le, la, l’, les = the) and indefinite articles ("Les Articles Indéfinis": un, une, des = a/an/some), elision before vowels/silent h, and common noun gender clues.',
    readMinutes: 16,
    notes: [],
    introduction:
      'English uses just one lazy word—"the"—for everything from a boy to a school to five books! French, however, wraps EVERY noun in a gender-and-number badge: masculine ("le / un"), feminine ("la / une"), vowel-friendly ("l’"), or plural ("les / des")! Learning articles alongside every new noun unlocks the rest of French grammar effortlessly.',
    definitions: [
      { term: 'Articles Définis (The: Le, La, L’, Les)', meaning: 'Definite articles specifying known or general nouns: le (masc. sg.), la (fem. sg.), l’ (before vowel or silent h!), and les (all plurals!).' },
      { term: 'Articles Indéfinis (A / An / Some: Un, Une, Des)', meaning: 'Indefinite articles introducing unspecific items: un (masc. sg.), une (fem. sg.), and obligatory plural "des" (some / several—never dropped in French!).' },
      { term: 'L’Élision (Le/La → L’)', meaning: 'Dropping "-e" or "-a" before a vowel (a, e, i, o, u, y) or silent "h" so words glide smoothly: "l’école", "l’ami", "l’hôtel"!' },
      { term: 'Genre des Noms (Noun Gender)', meaning: 'Every French noun is inherently Masculine or Feminine—remember memorize "le stylo" / "la table" as ONE unit rather than bare words!' },
      { term: 'Pluriel Obligatoire "Des"', meaning: 'Where English drops "a" in plurals ("I have books"), French MUST use "des": "J’ai des livres" (never bare "J’ai livres"!).' },
    ],
    formulas: [
      { label: 'Complete French Article Grid', expression: 'DEFINITE (The):   Masc = le  |  Fem = la  |  Vowel/h = l’  |  Plural = les\nINDEFINITE (A/Some): Masc = un  |  Fem = une  |  Plural = des', notes: 'Notice "l’" works for BOTH masculine ("l’homme", "l’ordinateur") AND feminine ("l’amie", "l’école")!' },
      { label: 'Mandatory Plural Article Rule', expression: 'Singular: "J’ai un crayon" (1 pencil)   ⟹   Plural: "J’ai DES crayons" (NOT bare "J’ai crayons"!)', notes: 'Wait: Note how "un/une" stays distinct from "le/la" after verbs: "un" = a/one; "des" = some/plural!' },
    ],
    sections: [
      {
        heading: 'How Le, La, L’, Les and Un, Une, Des Work Together',
        paragraphs: [
          'Always learn each new French noun glued to its article: "le livre" (book), "le cahier" (notebook), "le garçon" (boy) vs "la gomme" (eraser), "la chaise" (chair), "la fille" (girl). That way you automatically know whether "un" or "une" fits!',
          'Whenever a singular noun begins with a vowel (a, e, i, o, u) or silent "h", definite "le" or "la" immediately contracts into "l’": "le ami" → "l’ami"; "la école" → "l’école"; "le hôtel" → "l’hôtel". Notice indefinite "un/une" NEVER contracts ("un ami", "une école")!',
        ],
      },
      {
        heading: 'Quick Gender Clues and Never-Drop Plural "Des"',
        paragraphs: [
          'Handy 75% Ending Clues: Nouns ending in "-e" (la table, la porte, la voiture, la maison? Wait "maison" has no -e, and "le livre / le père / le problème" end in -e and are Masculine!) tend toward Feminine—especially "-tion/-sion" ("la nation", "la télévision") and "-té" ("la liberté")! Meanwhile "-age, -ment, -eau" ("le village, le monument, le tableau") are usually Masculine.',
          'And remember: English says "I eat apples"; French ALWAYS inserts an article—"Je mange des pommes" (or "les pommes" when speaking of apples in general with "aimer"!).',
        ],
      },
    ],
    typesList: [
      { name: 'Articles Définis (le, la, l’, les)', description: 'Known items or general likes ("J’aime le sport").', example: 'le stylo, la règle, l’école, les amis.' },
      { name: 'Articles Indéfinis (un, une, des)', description: 'Uncounted/new items ("Voici un sac et des cahiers").', example: 'un frère, une sœur, des élèves.' },
      { name: 'Élision & Liaison (l’ / les_)', description: 'Gliding vowel transitions before a, e, i, o, u, silent h.', example: 'l’élève (sg.), les élèves (/lay-zay-lev/ pl.).' },
    ],
    characteristics: [
      'Indefinite "un / une" NEVER elide to "u’" before vowels ("un élève", "une orange").',
      'Definite "le / la" ALWAYS elide to "l’" before singular vowels or silent "h".',
      'Plural indefinite "des" is mandatory in positive sentences (becomes "de / d’" after "ne...pas"!).',
      'General preference verbs ("aimer, adorer, détester") take definite articles ("J’aime la musique").',
    ],
    advantages: [
      'Reveals noun gender immediately so adjectives agree effortlessly later.',
      'Smooths pronunciation via elision ("l’eau") and plural liaison ("les_enfants").',
      'Builds clean rhythm preventing awkward bare nouns.',
    ],
    disadvantages: [
      'Famous exceptions like "le livre" (book) and "le problème" ending in "-e" catch learners guessing solely by ending.',
      'Remembering "des" when translating English plural nouns ("books") takes conscious habit early on.',
      '"L’" hides whether a vowel-initial noun is masc. ("l’avion") or fem. ("l’école") until checked with "un/une"!',
    ],
    table: {
      title: 'French Articles Matrix with Examples',
      headers: ['Gender / Number', 'Definite ("The")', 'Indefinite ("A / Some")', 'Sample Noun Pair'],
      rows: [
        ['Masculine Singular (Consonant)', 'le', 'un', 'le garçon / un crayon'],
        ['Feminine Singular (Consonant)', 'la', 'une', 'la table / une fille'],
        ['Singular before Vowel / Silent H', 'l’', 'un / une (NO apostrophe!)', 'l’école (une école) / l’hôtel (un hôtel)'],
        ['All Plurals (Masc. & Fem.)', 'les', 'des', 'les livres / des oranges'],
      ],
    },
    diagram: {
      title: 'Choosing the Exact French Article',
      ascii:
        '               Plural? ──▶ YES ──▶ "les" (Def)  /  "des" (Indef)\n' +
        '                  │\n' +
        '                  NO\n' +
        '                  ▼\n' +
        '  Starts w/ Vowel/H (Def)? ──▶ YES ──▶ "l’" (l’ami, l’école)\n' +
        '                           └── NO  ──▶ Masc: "le / un"  |  Fem: "la / une"',
      description: 'Three-step flowchart choosing le, la, l’, les, un, une, or des accurately.',
    },
    workedExamples: [
      {
        problem: 'Supply the right DEFINITE article (le, la, l’, les) for: (a) ___ amie, (b) ___ stylos, (c) ___ gomme, (d) ___ cahier.',
        steps: [
          '(a) "amie" begins with vowel "a" and is singular → l’amie.',
          '(b) "stylos" ends in "-s" (plural) → les stylos.',
          '(c) "gomme" (eraser) is feminine singular starting with g → la gomme.',
          '(d) "cahier" (notebook) is masculine singular starting with c → le cahier.',
        ],
        answer: '(a) l’amie, (b) les stylos, (c) la gomme, (d) le cahier.',
      },
      {
        problem: 'Translate into grammatical French: "I have a pen, a ruler, and notebooks."',
        steps: [
          '"a pen" (stylo = masc.) → un stylo.',
          '"a ruler" (règle = fem.) → une règle.',
          '"notebooks" (plural — MUST insert "des"!) → des cahiers.',
        ],
        answer: 'J’ai un stylo, une règle et des cahiers.',
      },
    ],
    keyPoints: [
      'Definite ("the"): le (m.), la (f.), l’ (before singular vowel/h), les (all plurals).',
      'Indefinite ("a/an/some"): un (m.), une (f.), des (all plurals).',
      'NEVER skip plural "des" where English uses bare plural nouns ("des amis").',
      'ONLY definite le/la shorten to "l’"; un/une stay whole ("un élève", "une école").',
      'Learn nouns together with "le / la" or "un / une" so gender sticks automatically.',
    ],
    topicSummary:
      'French definite (le, la, l’, les) and indefinite (un, une, des) articles mark every noun’s gender and number while smoothing pronunciation through elision.',
    practiceQuestions: [
      { question: 'Which definite article precedes singular feminine "école" (school)?', options: ['le', 'la', 'l’', 'les'], answer: 'l’', explanation: 'Singular nouns starting with a vowel elide le/la into l’ ("l’école").' },
      { question: 'How do you translate "some books" (indefinite plural of "livre")?', options: ['le livres', 'un livres', 'des livres', 'l’livres'], answer: 'des livres', explanation: 'French always uses "des" for indefinite plural nouns.' },
      { question: 'Which option is grammatically CORRECT for "a friend (masc.)"?', options: ['l’un ami', 'un ami', 'u’ami', 'des ami'], answer: 'un ami', explanation: 'Indefinite "un" NEVER elides before a vowel.' },
      { question: 'Pick the definite plural article for BOTH masculine and feminine nouns.', options: ['le', 'la', 'les', 'des'], answer: 'les', explanation: '"les" serves all definite plurals regardless of gender.' },
      { question: 'Why is "la hôtel" incorrect?', options: ['Hôtel is feminine', 'Silent "h" forces elision to "l’hôtel"', 'Hôtel is plural', 'French lacks h'], answer: 'Silent "h" forces elision to "l’hôtel"', explanation: 'Silent h triggers vowel elision just like a vowel: l’hôtel.' },
      { question: 'Which ending clue usually indicates a Feminine French noun?', options: ['-ment', '-tion (e.g., la nation)', '-eau', '-age'], answer: '-tion (e.g., la nation)', explanation: 'Nouns ending in -tion/-sion and -té are consistently feminine.' },
    ],
  },
  {
    id: 'ng-fr-t1-s7',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'First Term',
    order: 7,
    title: 'Subject Pronouns & Verb Être (To Be)',
    summary:
      'All French subject pronouns ("Je, Tu, Il/Elle/On, Nous, Vous, Ils/Elles"), full irregular conjugation of verb ÊTRE ("je suis, tu es, il est, nous sommes, vous êtes, ils sont"), and everyday nationality/job descriptions.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Notice how English verb "to be" bends into three shapes (am, is, are)—well French verb "ÊTRE" (to be) bends into SIX crystal-clear forms matching all six subject boxes! Even cooler: French omits "a/an" before professions after "être" ("Il est médecin" = He is a doctor, NOT "Il est un médecin"!), saving you from a super common exam trap!',
    definitions: [
      { term: 'Les Pronoms Sujets (Subject Pronouns)', meaning: 'Je (I), Tu (You sg. casual), Il (He/It m.), Elle (She/It f.), On (We/One informal), Nous (We), Vous (You formal/plural), Ils (They masc./mixed), Elles (They all-female).' },
      { term: 'Le Verbe ÊTRE (To Be)', meaning: 'The #1 foundational irregular French verb linking subjects to identity, nationality, location, and mood.' },
      { term: 'Ils vs Elles (Mixed Group Rule)', meaning: 'All-female plural uses "Elles"; all-male OR even 99 girls + 1 boy mixed group uses masculine "Ils"!' },
      { term: 'On = Nous (Informal "We")', meaning: 'Super popular spoken pronoun taking 3rd-person singular verb ("On est prêts!" = We’re ready!), though "Nous sommes" anchors formal writing.' },
      { term: 'Profession Zero-Article Rule', meaning: 'Drop "un/une" right after "être" when stating a simple job or religion: "Elle est professeur" (She is a teacher).' },
    ],
    formulas: [
      { label: 'Complete Conjugation of ÊTRE (Memorize Cold!)', expression: 'Je suis (I am)  |  Tu es (You are)  |  Il / Elle / On est (He/She/We is)\nNous sommes (We are)  |  Vous êtes (You are)  |  Ils / Elles sont (They are)', notes: 'Notice Liaison on "Vous_êtes" (/voo-zet/) and silent "-s/-t" on "suis, es, est, sommes, sont"!' },
      { label: 'Job / Profession Pattern with Être', expression: 'RIGHT: "Mon père est ingénieur." (NO "un"!)   |   WITH ADJECTIVE: "Mon père est UN BON ingénieur." (Bring "un" back when modified!)', notes: 'That single rule wins easy WAEC grammar marks!' },
    ],
    sections: [
      {
        heading: 'Mastering All French Subject Pronouns Including "On" and "Ils/Elles"',
        paragraphs: [
          'Pronoun "Je" means I (always lowercase unless first word of sentence—unlike English "I"!), contracting to "J’" before a vowel ("J’ai", NEVER before consonant "suis"!). "Tu" is singular informal you; "Vous" is formal singular OR plural you for 2+ people.',
          'Watch third-person plural carefully: "Ils" (with silent -s!) translates "they" for boys OR any mixed group of boys and girls; "Elles" applies ONLY when every person/thing in the group is feminine! Meanwhile "On est..." behaves grammatically like "Il/Elle est..." while meaning "one / people / we" in everyday speech.',
        ],
      },
      {
        heading: 'Conjugating ÊTRE Smoothly in Real Sentences',
        paragraphs: [
          'Practice saying all six aloud in rhythm: Je suis, Tu es, Il est, Elle est, Nous sommes, Vous êtes, Ils sont, Elles sont! Check pronunciation: "es" (eh) and "est" (eh) sound identical—don’t confuse "Tu es" (-s!) with "Il est" (-t!) when writing!',
          'Use Être daily for personality ("Tu es gentil"), profession ("Elle est médecin"—no "une"!), location ("Nous sommes à l’école"), and origin ("Vous êtes d’Abuja?"). Remember: NEVER use Être for age ("J’ai 15 ans") or hunger ("J’ai faim")!',
        ],
      },
    ],
    typesList: [
      { name: 'Singulier (Je, Tu, Il/Elle/On)', description: 'Je suis, Tu es, Il/Elle/On est.', example: 'Je suis élève; tu es content.' },
      { name: 'Pluriel (Nous, Vous, Ils/Elles)', description: 'Nous sommes, Vous êtes, Ils/Elles sont.', example: 'Nous sommes amis; elles sont intelligentes.' },
      { name: 'Job Zero-Article Rule', description: 'Omit un/une before unmodified professions after être.', example: 'Il est avocat (He is a lawyer).' },
    ],
    characteristics: [
      'Lowercase "je" inside sentences (unlike capitalized English "I").',
      'Verb endings match person cleanly: "Tu es" (-s) vs "Il est" (-t).',
      'Unmodified professions after être take ZERO indefinite article ("Elle est infirmière").',
      'Mixed-gender groups default to masculine "Ils".',
    ],
    advantages: [
      'Immediately unlocks hundreds of descriptive sentences about people, jobs, and feelings.',
      'Six compact memorized forms power future compound tenses too (passé composé!).',
      'Clear subject-verb distinction removes confusion between 2nd and 3rd singular in writing.',
    ],
    disadvantages: [
      '"Tu es" and "Il est" sound identical orally—easy spelling slip unless checked.',
      'English speakers frequently slip "un/une" before professions ("Il est un docteur" ✗).',
      'Mixed-group rule ("99 girls + 1 boy = Ils") takes getting used to.',
    ],
    table: {
      title: 'Subject Pronouns & ÊTRE Conjugation Chart',
      headers: ['Subject', 'Meaning', 'ÊTRE Form', 'Example Sentence'],
      rows: [
        ['Je', 'I (lowercase mid-sentence)', 'suis', 'Je suis nigérian / à l’école.'],
        ['Tu', 'You (singular friendly)', 'es', 'Tu es mon meilleur ami.'],
        ['Il / Elle / On', 'He / She / One (We)', 'est', 'Elle est médecin (NO "une"!).'],
        ['Nous', 'We', 'sommes', 'Nous sommes contents aujourd’hui.'],
        ['Vous', 'You (formal / plural)', 'êtes', 'Vous êtes très gentils, Monsieur.'],
        ['Ils / Elles', 'They (m./mixed vs all f.)', 'sont', 'Ils sont frères; elles sont sœurs.'],
      ],
    },
    diagram: {
      title: 'Pronoun Plural Gender Switch (Ils vs Elles)',
      ascii:
        '  Group of Boys Only         ──▶  ILS sont...\n' +
        '  Mixed (e.g. 5 Girls + 1 Boy) ─▶  ILS sont...\n' +
        '  All Girls Only             ──▶  ELLES sont...',
      description: 'Choosing cleanly between French third-person plural pronouns.',
    },
    workedExamples: [
      {
        problem: 'Fill in the correct form of ÊTRE: (a) Nous ___ élèves, (b) Tu ___ calme, (c) Kofi et Amina ___ à Lagos.',
        steps: [
          '(a) Nous → sommes ("Nous sommes élèves" — no article!).',
          '(b) Tu → es ("Tu es calme" — notice "-s"!).',
          '(c) "Kofi et Amina" = 1 boy + 1 girl = "Ils" → sont ("Kofi et Amina sont à Lagos").',
        ],
        answer: '(a) sommes; (b) es; (c) sont.',
      },
      {
        problem: 'Translate into grammatical French: "My aunt is a teacher, and she is a good teacher."',
        steps: [
          '"My aunt is a teacher" (unmodified profession after être → NO "une"!) → Ma tante est professeur.',
          '"and she is a good teacher" (modified by adjective "bonne" → MUST restore "une"!) → et elle est une bonne professeur (or professeure).',
        ],
        answer: 'Ma tante est professeur, et elle est une bonne professeure.',
      },
    ],
    keyPoints: [
      'ÊTRE: je suis, tu es, il/elle/on est, nous sommes, vous êtes, ils/elles sont.',
      'Spell "tu es" (-s) vs "il est" (-t) carefully.',
      '"Ils" covers all-male and mixed groups; "Elles" covers strictly all-female groups.',
      'Drop "un/une" before unmodified professions after être ("Il est médecin").',
      'Lowercase "je" mid-sentence; keep circumflex on "êtes" ("Vous êtes").',
    ],
    topicSummary:
      'French subject pronouns and irregular verb ÊTRE express identity, origin, mood, and professions cleanly once pronoun gender rules and zero-article jobs are mastered.',
    practiceQuestions: [
      { question: 'Conjugate ÊTRE for "Nous" (We).', options: ['es', 'est', 'sommes', 'sont'], answer: 'sommes', explanation: 'Nous sommes = We are.' },
      { question: 'Which French sentence correctly says "She is a doctor"?', options: ['Elle est une médecin.', 'Elle est médecin.', 'Elle es médecin.', 'Elle a médecin.'], answer: 'Elle est médecin.', explanation: 'Omit "un/une" before simple unmodified professions after être.' },
      { question: 'Which pronoun replaces "Paul, Fatima, Mariam et Ngozi" (1 boy + 3 girls)?', options: ['Elles', 'Ils', 'Vous', 'Nous'], answer: 'Ils', explanation: 'Any mixed-gender group takes masculine plural "Ils".' },
      { question: 'Spot the correct spelling for "You are" (formal/plural).', options: ['Vous etes', 'Vous êtes', 'Vous sont', 'Vous es'], answer: 'Vous êtes', explanation: '"Vous êtes" carries accent circonflexe over the first e.' },
      { question: 'Fill the blank: "___ est très gentil." (He)', options: ['Tu', 'Il', 'Je', 'Ils'], answer: 'Il', explanation: '"est" (with -t) matches 3rd-person singular Il/Elle/On.' },
      { question: 'Should you use "Être" to say "I am 15 years old"?', options: ['Yes: Je suis 15 ans', 'No—use AVOIR: J’ai quinze ans', 'Use Être only on Fridays', 'Use Aller'], answer: 'No—use AVOIR: J’ai quinze ans', explanation: 'Age ALWAYS uses verb avoir in French.' },
    ],
  },
  {
    id: 'ng-fr-t1-s8',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'First Term',
    order: 8,
    title: 'Verb Avoir & Talking About Family',
    summary:
      'Conjugation of irregular verb AVOIR ("j’ai, tu as, il a, nous avons, vous avez, ils ont"), Avoir idioms (avoir faim/soif/chaud/froid/peur), family members ("La Famille"), and possessive adjectives ("mon, ma, mes").',
    readMinutes: 17,
    notes: [],
    introduction:
      'Verb "AVOIR" (to have) does double duty in French: not only does it show ownership ("J’ai deux sœurs" = I have two sisters), it ALSO handles age ("J’ai quinze ans"), hunger ("J’ai faim"), thirst ("J’ai soif"), and even heat or cold ("J’ai chaud / froid")! Pair Avoir with French family nouns and possessive adjectives (mon, ma, mes) to describe your whole household smoothly.',
    definitions: [
      { term: 'Le Verbe AVOIR (To Have)', meaning: 'Irregular high-frequency verb: j’ai (elided "j’"!), tu as, il/elle/on a, nous avons, vous avez, ils/elles ont.' },
      { term: 'Expressions avec Avoir (Avoir Idioms)', meaning: 'Vital daily expressions using avoir instead of être: avoir... ans (be years old), avoir faim (be hungry), avoir soif (be thirsty), avoir chaud/froid (feel hot/cold), avoir peur (be afraid).' },
      { term: 'La Famille (Family Members)', meaning: 'le père (father), la mère (mother), le frère (brother), la sœur (sister), le grand-père, la grand-mère, l’oncle, la tante, le cousin / la cousine, les parents.' },
      { term: 'Adjectifs Possessifs (Mon, Ma, Mes / Ton, Ta, Tes)', meaning: 'My = mon (masc. OR fem. vowel!), ma (fem. consonant!), mes (all plurals!); Your = ton, ta, tes; His/Her = son, sa, ses; Our = notre/nos.' },
      { term: 'Mon + Feminine Vowel Rule', meaning: 'To keep smooth sound, French swaps "ma" for "mon" before feminine nouns starting with a vowel/silent h: "mon amie" (my female friend!), "mon école"!' },
    ],
    formulas: [
      { label: 'Complete Conjugation of AVOIR', expression: 'J’ai (I have)  |  Tu as (You have)  |  Il / Elle / On a (He/She/We has)\nNous avons (We have)  |  Vous avez (You have)  |  Ils / Elles ont (They have)', notes: 'Listen carefully: "Ils_ont" (/eel-zon/ = They HAVE) vs "Ils sont" (/eel-son/ = They ARE) — keep Liaison z vs s crisp!' },
      { label: 'French Possessive Agreement Rule (CRITICAL!)', expression: 'Possessive agrees with the THING OWNED, NOT the owner’s gender!\n"son père" = HIS father OR HER father!  |  "sa mère" = HIS mother OR HER mother!', notes: 'Example: Boy Paul says "sa mère"? No—Paul says "ma mère" (my mother); talking about Paul’s mother is "sa mère", and talking about Amina’s father is "son père"!' },
    ],
    sections: [
      {
        heading: 'Mastering AVOIR, Liaison (Ils_ont vs Ils sont), and Avoir Idioms',
        paragraphs: [
          'Notice how "Je + ai" immediately elides into "J’ai" (one crisp syllable!). Remember the famous sound trap: "Nous_avons" (/noo-zav-on/), "Vous_avez" (/voo-zav-ay/), and "Ils_ont" (/eel-zon/) all link with /z/ Liaison—whereas "Ils sont" (from être) starts with hissing /s/!',
          'Never translate English "I am hungry / I am hot" with "Je suis"! Use AVOIR: "J’ai faim" (hungry), "J’ai soif" (thirsty), "J’ai chaud" (hot), "J’ai froid" (cold), "J’ai sommeil" (sleepy), and "J’ai raison / tort" (right/wrong)!',
        ],
      },
      {
        heading: 'Describing La Famille with Mon, Ma, Mes and Son, Sa, Ses',
        paragraphs: [
          'Put family words together smoothly: "Dans ma famille, il y a cinq personnes: mon père, ma mère, mes deux frères et moi." ("Il y a" = There is / There are—super useful phrase!). Notice "les parents" means parents (or relatives in formal contexts), while "grand-père / grand-mère" hyphenate cleanly.',
          'Two golden possessive rules: 1) Choose mon/ma/mes based on the family member’s gender ("mon frère", "ma sœur", "mes cousins"); 2) Swap ma/ta/sa to mon/ton/son before any vowel ("mon amie", "son histoire"). 3) Plural owners use notre/nos (our), votre/vos (your pl.), leur/leurs (their)!',
        ],
      },
    ],
    typesList: [
      { name: 'AVOIR (Possession & Idioms)', description: 'J’ai, tu as, il a, nous avons, vous avez, ils ont + age/faim/soif.', example: 'Nous avons faim; j’ai quinze ans.' },
      { name: 'La Famille (Kinship Nouns)', description: 'Père, mère, frère, sœur, oncle, tante, grand-parents, cousin(e).', example: 'J’ai un frère et deux sœurs.' },
      { name: 'Possessifs (Mon/Ma/Mes, Son/Sa/Ses)', description: 'Agree with the possessed noun’s gender & number.', example: 'sa voiture (his/her car); mon école (fem. vowel!).' },
    ],
    characteristics: [
      '"Je + ai" always contracts to "J’ai".',
      '"Ils ont" (they have) uses /z/ Liaison; "Ils sont" (they are) uses /s/.',
      'Possessives match the noun owned ("son stylo" = his OR her pen), never the owner’s gender.',
      'Feminine vowel-initial singular nouns borrow masculine "mon/ton/son" ("mon école").',
    ],
    advantages: [
      'Covers age, family size, and daily bodily sensations (hunger/thirst/heat) in one verb.',
      'High-frequency "Il y a..." ("There is/are") pairs naturally with Avoir.',
      'Understanding "mon amie" avoids awkward double-vowel clashes.',
    ],
    disadvantages: [
      'English speakers often confuse "son père" (his/her father) vs "sa mère" (his/her mother).',
      'Writing "ma amie" instead of "mon amie" breaks French phonetic rules.',
      'Mixing up "Ils ont" (have) and "Ils sont" (are) reverses sentence meanings.',
    ],
    table: {
      title: 'AVOIR Conjugation, Idioms & Possessives Guide',
      headers: ['Topic', 'Forms', 'Key Rule / Example'],
      rows: [
        ['AVOIR', 'j’ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont', 'Ils_ont (/z/ have) vs Ils sont (/s/ are)'],
        ['Avoir Idioms', 'avoir faim, soif, chaud, froid, peur, sommeil, ... ans', 'NEVER use être for these!'],
        ['My / Your(sg) / His-Her', 'mon, ma, mes / ton, ta, tes / son, sa, ses', 'Agrees with noun owned!'],
        ['Our / Your(pl) / Their', 'notre (nos) / votre (vos) / leur (leurs)', 'No masc./fem. split in plural owners'],
        ['Vowel Swap Rule', 'mon / ton / son before fem. vowel/h', 'mon école (NOT ma école!)'],
      ],
    },
    diagram: {
      title: 'Choosing Mon / Ma / Mes (My)',
      ascii:
        '  Plural Nouns (2+)?  ──▶  "MES" (mes parents, mes sœurs)\n' +
        '         │\n' +
        '     Singular\n' +
        '         ├── Masculine OR starts with Vowel/H? ──▶ "MON" (mon père, mon amie, mon école)\n' +
        '         └── Feminine starting with Consonant? ──▶ "MA"  (ma mère, ma tante, ma sœur)',
      description: 'Quick decision tree selecting mon, ma, or mes accurately.',
    },
    workedExamples: [
      {
        problem: 'Choose "mon, ma, mes" cleanly: (a) ___ cousine, (b) ___ frères, (c) ___ amie (female!), (d) ___ oncle.',
        steps: [
          '(a) "cousine" = fem. sg. starting with consonant c → ma cousine.',
          '(b) "frères" = plural → mes frères.',
          '(c) "amie" = fem. sg. BUT starts with vowel "a" → swaps to mon amie!',
          '(d) "oncle" = masc. sg. → mon oncle.',
        ],
        answer: '(a) ma cousine, (b) mes frères, (c) mon amie, (d) mon oncle.',
      },
      {
        problem: 'Translate into accurate French: "Amina is hungry, and her brothers have two dogs."',
        steps: [
          '"Amina is hungry" uses AVOIR → Amina a faim.',
          '"and her brothers" (plural!) → et ses frères.',
          '"have two dogs" (3rd plural Avoir!) → ont deux chiens.',
        ],
        answer: 'Amina a faim, et ses frères ont deux chiens.',
      },
    ],
    keyPoints: [
      'AVOIR: j’ai, tu as, il/elle/on a, nous avons, vous avez, ils/elles ont.',
      'Use AVOIR for age, faim (hunger), soif (thirst), chaud (heat), froid (cold), peur (fear).',
      'Possessives (mon/ma/mes, ton/ta/tes, son/sa/ses) agree with the NOUN OWNED, not the owner.',
      'Swap ma/ta/sa to mon/ton/son before singular nouns starting with vowel or silent h ("mon école").',
      '"Il y a..." means "There is / There are".',
    ],
    topicSummary:
      'Mastering verb AVOIR and possessive adjectives equips learners to express possession, age, daily needs, and complete family portraits accurately.',
    practiceQuestions: [
      { question: 'How do you translate "We are thirsty" into French?', options: ['Nous sommes soif', 'Nous avons soif', 'Nous avons chaud', 'Vous avez soif'], answer: 'Nous avons soif', explanation: 'Thirst uses avoir ("avoir soif"), never être.' },
      { question: 'Choose the right possessive before "école" (school, feminine starting with vowel).', options: ['ma école', 'mon école', 'mes école', 'la mon école'], answer: 'mon école', explanation: 'Feminine vowel-initial singular nouns take "mon/ton/son" for smooth sound.' },
      { question: 'Translate "They (all girls) have three sisters."', options: ['Elles sont trois sœurs.', 'Elles ont trois sœurs.', 'Ils avons trois sœurs.', 'Elles a trois sœurs.'], answer: 'Elles ont trois sœurs.', explanation: '3rd-person plural AVOIR is "ont".' },
      { question: 'Which phrase means "his mother" OR "her mother"?', options: ['son mère', 'sa mère', 'ses mère', 'ma mère'], answer: 'sa mère', explanation: '"sa" matches feminine "mère", whether the owner is male or female.' },
      { question: 'What does "Il y a six personnes dans ma famille" mean?', options: ['He has six dogs', 'There are six people in my family', 'Six people left', 'My family is late'], answer: 'There are six people in my family', explanation: '"Il y a" translates to "There is / There are".' },
      { question: 'Conjugate AVOIR for "Vous".', options: ['vous êtes', 'vous avez', 'vous avons', 'vous ont'], answer: 'vous avez', explanation: 'Vous avez = You (formal/plural) have.' },
    ],
  },
];
