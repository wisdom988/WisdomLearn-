import type { ExtraSubjectTopic } from '../../types';

export const HAUSA_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-hau-1',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'First Term',
    order: 1,
    title: 'Haruffan Hausa (Letters, Hooked b/d/k/y & Vowels)',
    summary:
      'Complete Boko Standard Hausa alphabet ("Baƙaƙe" consonants, hooked implosive/ejective letters ɓ, ɗ, ƙ, ’y, digraphs sh/ts, and 5 short/long vowels plus diphthongs ai/au).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Notice those distinctive little hooks on ɓ, ɗ, ƙ, and ’y when reading Northern Nigerian newspapers or road signs in Kano, Sokoto, and Abuja? Those four special letters—called "Haruffa Masu Lanƙwasa"—hold the secret to crisp, unmistakable Standard Boko Hausa spelling, separating words like "kafa" (establish) from "ƙafa" (foot/leg)!',
    definitions: [
      { term: 'Haruffan Boko (Standard Hausa Alphabet)', meaning: 'Romanized Hausa writing system using standard Latin letters minus p, q, v, x, PLUS four hooked letters (ɓ, ɗ, ƙ, ’y) and digraphs (sh, ts).' },
      { term: 'Masu Lanƙwasa (Hooked Letters: Ɓ, Ɗ, Ƙ, ’Y)', meaning: 'Special Hausa consonants produced with distinct glottal air/cheek pulses: ɓ (implosive b), ɗ (implosive d), ƙ (ejective k), and ’y (glottalized y).' },
      { term: 'Wasula (5 Vowels: a, e, i, o, u)', meaning: 'Five pure Hausa vowel sounds appearing both SHORT and LONG—where length changes meaning ("fari" vs "faari")!' },
      { term: 'Tagwayen Wasula (Diphthongs: ai, au)', meaning: 'Smooth vowel glides inside syllables—e.g., "kai" (head/you), "yau" (today), "hausa".' },
      { term: 'Baƙaƙe Tagwaye (Digraphs: sh, ts)', meaning: 'Combined consonant letters representing unique single sounds: "sh" (like English ship in "shiga") and ejective "ts" (in "tsuntsu" = bird).' },
    ],
    formulas: [
      { label: 'Special Hooked Letters Meaning Test', expression: 'kafa (plain k = establish)  vs  ƙafa (hooked ƙ = leg/foot!)   ||   bata (plain b = spoil) vs ɓata (hooked ɓ = waste/lose!)', notes: 'NEVER swap plain b, d, k for hooked ɓ, ɗ, ƙ in Hausa exams!' },
      { label: 'Short vs Long Vowel Contrast', expression: 'Short Vowel (1 beat): fari (white / start?) vs Long Vowel (2 beats): rāga (net) vs raga (reduce)', notes: 'Hausa ALSO distinguishes High vs Low vs Falling pitch tones in pronunciation (though everyday print leaves tones unmarked)!' },
    ],
    sections: [
      {
        heading: 'How to Pronounce Hooked Letters Ɓ, Ɗ, Ƙ, and ’Y Cleanly',
        paragraphs: [
          'Ordinary English lacks Hausa’s four hooked letters, yet learning them takes two fun minutes! Say ɓ ("ɓaure" = fig, "ɓarawo" = thief) by pulling lips slightly inward before releasing air; say ɗ ("ɗaki" = room, "ɗan" = son) with gentle inward tongue-tip pop; say ƙ ("ƙofa" = door, "ƙasa" = land/floor) with a sharp throat pop; and pronounce ’y ("’ya’ya" = children, "’yanci" = freedom) with a tiny glottal catch before "y".',
          'Also note the ejective digraph "ts" as in "tsuntsu" (bird) or "tsawo" (height), and palatalized sounds written "ky, gy, ƙy, kw, gw, ƙw"—making Standard Boko Hausa remarkably faithful to spoken Northern speech!',
        ],
      },
      {
        heading: 'Standard Boko Consonants, Absent Letters, and Vowels',
        paragraphs: [
          'Notice which English letters do NOT belong to native Hausa spelling: P, Q, V, and X! Hausa speakers pronounce words borrowed with "p" or "f" cleanly using "f" (e.g., "fensir" = pencil, "feji" = page, though modern Hausa papers occasionally use "p" in foreign names).',
          'Every Hausa vowel (a, e, i, o, u) has a short and long version, plus glides "ai" ("aiki" = work) and "au" ("sauro" = mosquito). Remember standard word order too: double consonants like "ll" ("Allah", "kullum") are held twice as long!',
        ],
      },
    ],
    typesList: [
      { name: 'Baƙaƙe Masu Lanƙwasa (Hooked)', description: 'ɓ, ɗ, ƙ, ’y — glottalized consonants essential for spelling accuracy.', example: 'ɗaki (room), ƙofa (door), ɓarawo (thief), ’yanci (freedom).' },
      { name: 'Wasula Biyar (5 Vowels + 2 Glides)', description: 'a, e, i, o, u (short/long) plus ai and au.', example: 'gari (town), rana (sun/day), aiki (work), yau (today).' },
      { name: 'Digraphs (sh, ts, kw, gw, ƙw)', description: 'Combined letters representing unified sounds.', example: 'shanu (cattle), tsuntsu (bird), ƙwallo (ball).' },
    ],
    characteristics: [
      'Four unique hooked/glottalized consonant letters: ɓ, ɗ, ƙ, ’y.',
      'Both vowel length (short vs long) AND syllable pitch (tone) distinguish word meanings.',
      'Four English letters absent from native Hausa words: P, Q, V, X.',
      'Two main official scripts in Hausa history: Boko (Latin) and Ajami (adapted Arabic script).',
    ],
    advantages: [
      'Near-phonetic Boko spelling makes reading Hausa newspapers ("Gaskiya Ta Fi Kwabo") smooth.',
      'Hooked letters prevent mix-ups between dozens of minimal pairs like kafa/ƙafa.',
      'Shared vocabulary patterns speed literacy across Northern Nigeria and Niger Republic.',
    ],
    disadvantages: [
      'Standard English keyboards omit ɓ, ɗ, ƙ unless Hausa keyboard layouts are enabled.',
      'Everyday print omits vowel length and tone marks, requiring context to split look-alikes ("fari" = white vs locusts vs beginning).',
      'Students speaking English first sometimes merge "p" and "f" inconsistently.',
    ],
    table: {
      title: 'Minimal Pairs Separated by Hausa Hooked Letters',
      headers: ['Plain Letter Word', 'Meaning', 'Hooked Letter Word', 'Meaning'],
      rows: [
        ['bata', 'spoil / trouble', 'ɓata', 'lose / waste / ruin'],
        ['da', 'with / old / son?', 'ɗa (ɗan)', 'son / child of'],
        ['kafa', 'establish / set up', 'ƙafa', 'foot / leg'],
        ['kasa', 'fail / pile up', 'ƙasa', 'land / earth / floor'],
        ['yanci', '(incorrect spelling)', '’yanci', 'freedom / independence'],
      ],
    },
    diagram: {
      title: 'Building Blocks of Standard Hausa Boko',
      ascii:
        '                [ HARUFFAN HAUSA (BOKO) ]\n' +
        '       /                    |                    \\\n' +
        '  [ 5 Wasula ]      [ Plain Baƙaƙe ]      [ Hooked & Digraphs ]\n' +
        '  a, e, i, o, u     (no P, Q, V, X)       ɓ, ɗ, ƙ, ’y, sh, ts\n' +
        '   + ai, au',
      description: 'Three letter groups organizing Standard Romanized Hausa.',
    },
    workedExamples: [
      {
        problem: 'Spot and correct TWO missing hooked letters in this sentence: "Yaro ya bude kofa a daki."',
        steps: [
          '"bude" (open) requires hooked ɓ → "buɗe" (actually ɗ! wait: "buɗe" = plain b + hooked ɗ!).',
          '"kofa" (door) requires hooked ƙ → "ƙofa".',
          '"daki" (room) requires hooked ɗ → "ɗaki".',
          'Full corrected sentence: "Yaro ya buɗe ƙofa a ɗaki." (Three hooked fixes!)',
        ],
        answer: '"Yaro ya buɗe ƙofa a ɗaki." (buɗe, ƙofa, ɗaki).',
      },
      {
        problem: 'Which four English alphabet letters are NOT native to Standard Boko Hausa words?',
        steps: [
          'Review native Hausa consonant inventory.',
          'Identify missing Latin letters: P (replaced by F), Q, V, and X.',
        ],
        answer: 'P, Q, V, and X.',
      },
    ],
    keyPoints: [
      'Four special hooked letters in Hausa: ɓ, ɗ, ƙ, ’y.',
      'Five vowels (a, e, i, o, u) plus diphthongs ai and au.',
      'P, Q, V, X do not belong to native Hausa spelling.',
      'Hooked letters change meanings sharply (kafa = establish vs ƙafa = foot; kasa = fail vs ƙasa = land).',
      'Boko uses Latin script while Ajami adapts Arabic script.',
    ],
    topicSummary:
      'Haruffan Hausa (Boko) combines 5 vowels, two diphthongs, regular consonants, digraphs (sh, ts), and four vital hooked letters (ɓ, ɗ, ƙ, ’y) for crisp phonetic writing.',
    practiceQuestions: [
      { question: 'Which set lists ALL four hooked/glottalized letters in Standard Hausa?', options: ['c, q, v, x', 'ɓ, ɗ, ƙ, ’y', 'sh, ts, kw, gw', 'a, e, i, o'], answer: 'ɓ, ɗ, ƙ, ’y', explanation: 'Those four are Masu Lanƙwasa.' },
      { question: 'What does "ƙafa" (with hooked ƙ) mean compared to "kafa"?', options: ['Foot / leg', 'Establish', 'Cloud', 'Book'], answer: 'Foot / leg', explanation: 'ƙafa = foot/leg; kafa = establish/found.' },
      { question: 'Which English letter pair is replaced/absent in native Hausa words?', options: ['M and N', 'P and V (along with Q, X)', 'S and T', 'B and D'], answer: 'P and V (along with Q, X)', explanation: 'Native Hausa spelling lacks P, Q, V, X.' },
      { question: 'Translate "ɗaki" (starting with hooked ɗ).', options: ['Road', 'Room', 'River', 'Bird'], answer: 'Room', explanation: 'ɗaki means room inside a house/compound.' },
      { question: 'What is "Boko" in Hausa literacy?', options: ['Arabic-derived script', 'Roman/Latin alphabet Hausa orthography', 'Traditional drum', 'Morning greeting'], answer: 'Roman/Latin alphabet Hausa orthography', explanation: 'Boko uses the Roman alphabet; Ajami uses Arabic-derived letters.' },
      { question: 'Which word means "land / earth / country"?', options: ['kasa', 'ƙasa', 'yau', 'shanu'], answer: 'ƙasa', explanation: 'ƙasa (with hooked ƙ) means land, ground, or country.' },
    ],
  },
  {
    id: 'ng-hausa-t1-s2',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'First Term',
    order: 2,
    title: 'Gaisuwa (Greetings & Polite Respect)',
    summary:
      'Essential Hausa greetings across day times ("Ina kwana?", "Barka da rana", "Barka da yamma"), gender-aware replies ("Lafiya lau"), elder titles ("Baba / Mama / Malam"), work/travel ("Sannu da aiki", "Allah ya kiyaye"), and courtesy.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Step into a lively Kano street or a Sokoto classroom, and warm, melodious Hausa greetings—"Ina kwana?", "Lafiya lau!", "Sannu da aiki!"—immediately melt shyness! Notice something super thoughtful about Hausa grammar too: greeting responses and family inquiries politely adjust for men ("ka"), women ("ki"), and elders ("ku")!',
    definitions: [
      { term: 'Gaisuwa (Greeting)', meaning: 'Warm social and respectful salutation inquiring after health, sleep, family, and work—cornerstone of Hausa politeness ("Ladabi").' },
      { term: 'Ina Kwana? (Good Morning)', meaning: 'Literally "How did you spend the night?"—answered warmly with "Lafiya lau!" (Very well, in complete peace!).' },
      { term: 'Sannu (Warm Hello / Sympathy)', meaning: 'Versatile respectful word welcoming arrivals ("Sannu da zuwa!"), praising workers ("Sannu da aiki!"), or soothing pain ("Sannu!").' },
      { term: 'Barka (Blessing Greeting)', meaning: 'Happy festive/time greeting: "Barka da rana" (Good afternoon), "Barka da yamma" (Good evening), "Barka da Sallah" (Happy Eid!).' },
      { term: 'Ladabi da Biyayya (Respect & Deference)', meaning: 'Crouching or bowing lightly before elders ("Tsuguno"), removing shoes when appropriate, and calling seniors Baba, Mama, Malam, or Alhaji.' },
    ],
    formulas: [
      { label: 'Time-of-Day Greeting Cycle', expression: 'Morning: "Ina kwana?" → "Lafiya lau!"  |  Afternoon: "Barka da rana!"  |  Evening: "Barka da yamma!"  |  Night: "Mu kwana lafiya!"', notes: 'Wait: Reply to "Sannu da zuwa" or "Barka da..." warmly with "Yauwa, sannu!" or "Barka kadai!"' },
      { label: 'Gender-Smart Follow-Up Question', expression: 'To a Man: "Yaya aiki? / Kana lafiya?"  |  To a Woman: "Yaya gida? / Kina lafiya?"  |  To Elders/Group: "Kuna lafiya?"', notes: 'Notice how "-ka-" (masc.), "-ki-" (fem.), and "-ku-" (plural/elder respect) keep conversation extra polite!' },
    ],
    sections: [
      {
        heading: 'Morning to Night Greetings and Gendered "Lafiya" Inquiries',
        paragraphs: [
          'In Hausa culture, asking thoroughly about someone’s well-being shows genuine care! After morning "Ina kwana?" ("Lafiya lau!"), people often exchange two or three cheerful follow-ups: "Ina gajiya?" ("Babu gajiya!" = How’s tiredness? / No tiredness!), "Yaya iyali?" (How’s the family? — "Suna lafiya!").',
          'Notice grammatical polish: ask a boy/man "Kana lafiya?", ask a girl/woman "Kina lafiya?", and address respected elders or groups with plural "Kuna lafiya?" or polite "Rankai ya daɗe" / "Malam / Hajiya".',
        ],
      },
      {
        heading: 'The Magic of "Sannu", Work Praise, Travel, and Parting Blessings',
        paragraphs: [
          'One word—"Sannu"—works miracles across Hausa society: tell an arriving friend "Sannu da zuwa!" (Welcome!), praise someone studying or sweeping with "Sannu da aiki!" or "Sannu da ƙoƙari!" (Well done for the effort!), and comfort anyone who stumbles with gentle "Sannu!" (Take heart!).',
          'Thanking someone uses "Na gode!" (I thank you) or "Mun gode!" (We thank you), answered gracefully with "Ba komai!" (No problem!). Travelling gets "Allah ya kiyaye hanya!" (May God protect the road!) and casual goodbyes say "Sai an jima!" (See you later!) or "Sai gobe!" (Until tomorrow!).',
        ],
      },
    ],
    typesList: [
      { name: 'Gaisuwar Lokaci (Time Greetings)', description: 'Ina kwana (morning), Barka da rana (noon), Barka da yamma (evening).', example: 'Ina kwana? — Lafiya lau!' },
      { name: 'Gaisuwar Aiki & Tafiya', description: 'Sannu da aiki (work), Sannu da zuwa (welcome), Allah ya kiyaye (travel).', example: 'Sannu da ƙoƙari, malam!' },
      { name: 'Gaisuwar Murna & Ta’aziya', description: 'Festivals (Barka da Sallah) vs comforting grief (Allah ya jiƙan rai / Hakuri).', example: 'Sannu! (sympathy) / Na gode (thanks).' },
    ],
    characteristics: [
      'Uses gender-distinct second-person forms ("ka" masc. vs "ki" fem.) and plural/honorific "ku".',
      'Younger individuals initiate greetings politely, often crouching slightly ("Tsuguno") before elders.',
      'Extended warm inquiries about sleep, family, and fatigue strengthen social bonds.',
      'Uses right hand ("hannun dama") strictly for handshakes and passing items.',
    ],
    advantages: [
      'Creates immediate warmth and mutual respect across Northern markets, schools, and offices.',
      'Versatile "Sannu da..." fits nearly any everyday moment smoothly.',
      'Encourages community solidarity through shared religious and cultural blessings.',
    ],
    disadvantages: [
      'Non-native speakers sometimes mix up masculine "ka" and feminine "ki" initially.',
      'Passing elders silently without greeting feels deeply disrespectful in Hausa towns.',
      'Fast multi-line greeting exchanges take patience to memorize cleanly.',
    ],
    table: {
      title: 'High-Frequency Hausa Greetings & Responses',
      headers: ['Occasion', 'Hausa Greeting', 'Polite Response', 'English Meaning'],
      rows: [
        ['Morning Greeting', 'Ina kwana? (Ina gajiya?)', 'Lafiya lau! (Babu gajiya!)', 'Good morning! / Very well!'],
        ['Afternoon / Evening', 'Barka da rana / yamma.', 'Yauwa, barka kadai.', 'Good afternoon / evening.'],
        ['Welcoming Guest', 'Sannu da zuwa!', 'Yauwa, sannu!', 'Welcome!'],
        ['Someone Working', 'Sannu da aiki!', 'Yauwa, na gode.', 'Well done at work!'],
        ['Saying Thank You', 'Na gode (sosai)!', 'Ba komai / Allah ya sa.', 'Thank you (very much)! / No problem.'],
        ['Safe Journey', 'Allah ya kiyaye!', 'Amin!', 'Safe travels (God guard you)!'],
      ],
    },
    diagram: {
      title: 'Gender & Respect Switch in Hausa Greetings',
      ascii:
        '           ┌─ To Male Peer ──▶ "Kana lafiya?"  ("Yaya aiki?")\n' +
        '  Ask? ────┼─ To Female Peer ─▶ "Kina lafiya?"  ("Yaya gida?")\n' +
        '           └─ To Elder / Group ─▶ "Kuna lafiya?" (+ Slight Bow/Tsuguno)',
      description: 'Selecting -ka-, -ki-, or -ku- shows instant grammatical polish and respect.',
    },
    workedExamples: [
      {
        problem: 'How should Musa greet his female teacher Madam Fatima at 8:00 AM and thank her for marking his notebook?',
        steps: [
          'Morning greeting with respectful title: "Malama Fatima, ina kwana? Kina lafiya?"',
          'Thanking her politely: "Na gode sosai, Malama!"',
        ],
        answer: '"Malama Fatima, ina kwana? Kina lafiya?" followed by "Na gode sosai, Malama!"',
      },
      {
        problem: 'Distinguish between "Sannu da zuwa" and "Sannu da aiki".',
        steps: [
          '"Sannu da zuwa" welcomes someone who just arrived ("Welcome!").',
          '"Sannu da aiki" encourages someone busy working ("Well done with your work!").',
        ],
        answer: 'Sannu da zuwa = Welcome; Sannu da aiki = Well done at work.',
      },
    ],
    keyPoints: [
      'Ina kwana? (Morning) → Lafiya lau!; Barka da rana (Afternoon); Barka da yamma (Evening).',
      'Sannu da zuwa (Welcome), Sannu da aiki (Well done), Sannu (Sorry/care).',
      'Use "ka" for males, "ki" for females, and "ku" for elders/groups.',
      'Na gode = Thank you; Don Allah = Please; Ba komai = You are welcome.',
      'Sai an jima (See you later) and Mu kwana lafiya (Goodnight) close conversations warmly.',
    ],
    topicSummary:
      'Hausa greetings build warmth and politeness through time-specific salutations, gender-aware inquiries ("ka/ki/ku"), versatile "Sannu" blessings, and respectful deference.',
    practiceQuestions: [
      { question: 'What is the standard cheerful reply to "Ina kwana?"', options: ['Ba komai', 'Lafiya lau!', 'Sai gobe', 'Na gode'], answer: 'Lafiya lau!', explanation: 'Lafiya lau means completely well/peaceful.' },
      { question: 'Which Hausa phrase welcomes a visitor arriving at your home?', options: ['Sannu da zuwa!', 'Barka da yamma', 'Ina gajiya?', 'Sai an jima'], answer: 'Sannu da zuwa!', explanation: 'Zuwa = coming/arrival → Sannu da zuwa = Welcome.' },
      { question: 'How do you ask a female friend "Are you well?" politely in Hausa?', options: ['Kana lafiya?', 'Kina lafiya?', 'Yana lafiya?', 'Muna lafiya?'], answer: 'Kina lafiya?', explanation: '"Ki-" addresses females; "Ka-" addresses males.' },
      { question: 'Translate "Na gode sosai."', options: ['Where are you going?', 'Thank you very much', 'Goodnight', 'Come inside'], answer: 'Thank you very much', explanation: 'Na gode = I thank you; sosai = very much.' },
      { question: 'Which greeting suits afternoon time?', options: ['Ina kwana?', 'Barka da rana', 'Mu kwana lafiya', 'Sannu da zuwa'], answer: 'Barka da rana', explanation: 'Rana = afternoon/daytime.' },
      { question: 'What does "Don Allah" mean in polite requests?', options: ['Goodbye', 'Please (For God’s sake)', 'Tomorrow', 'No problem'], answer: 'Please (For God’s sake)', explanation: '"Don Allah" introduces polite requests like English "Please".' },
    ],
  },
  {
    id: 'ng-hausa-t1-s3',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'First Term',
    order: 3,
    title: 'Kidaya (Counting 1–100+)',
    summary:
      'Hausa numerals ("Ƙidaya") from ɗaya (1) to goma (10), sha ɗaya (11–17), ashirin (20) through casa’in (90), ɗari (100), dubu (1,000), and telling prices/ordinals.',
    readMinutes: 16,
    notes: [],
    introduction:
      'From bargaining Naira prices in Sabon Gari Market to reading scores in class, Hausa counting ("Ƙidaya") has a clear base-10 rhythm—with one cool quirk around 18/19 and 28/29 where elders count "two/one short of the next ten" ("goma sha takwas" vs "ashirin ba biyu") alongside modern regular forms!',
    definitions: [
      { term: 'Ƙidaya (Counting / Numerals)', meaning: 'Standardized Hausa number words from zero ("sifili") and one ("ɗaya") up to millions ("miliyan").' },
      { term: 'Ɗaya zuwa Goma (1 to 10)', meaning: 'Core digits: ɗaya (1), biyu (2), uku (3), huɗu (4), biyar (5), shida (6), bakwai (7), takwas (8), tara (9), goma (10).' },
      { term: 'Sha (Teens Connector 11–19)', meaning: 'Glue linking 10 to units cleanly: "goma sha ɗaya" (11) or short "sha ɗaya", "sha biyar" (15), "sha tara" (19).' },
      { term: 'Ashirin zuwa Casa’in (20–90)', meaning: 'Distinct tens roots adapted cleanly: ashirin (20), talatin (30), arba’in (40), hamsin (50), sittin (60), saba’in (70), tamanin (80), casa’in (90).' },
      { term: 'Ɗari (100) & Dubu (1,000)', meaning: 'Hundreds and thousands multipliers joined to tens/units with "da" (and)—e.g., ɗari biyu da talatin (230), dubu ɗaya (1,000).' },
    ],
    formulas: [
      { label: 'Two-Digit Building Formula (21–99)', expression: '[Tens Name: Ashirin..Casa’in]  +  da  +  [Unit: Ɗaya..Tara]', notes: 'Examples: 24 = ashirin da huɗu; 55 = hamsin da biyar; 87 = tamanin da bakwai! (And teens 11–19 use "goma sha + unit"!)' },
      { label: 'Traditional Subtracting Form ("Goma / Ba") Watch-Out', expression: 'Standard 19: goma sha tara   |   Traditional: ashirin babu ɗaya (20 minus 1 = 19!)', notes: 'Both appear in exams and market speech, though "tens + da + unit" is always crisp and clear!' },
    ],
    sections: [
      {
        heading: 'Units (1–10), Teens ("Sha"), and Tens (20–90)',
        paragraphs: [
          'Drill 1 to 10 aloud—noting hooked letters on ɗaya (1) and huɗu (4)!: 1 = ɗaya, 2 = biyu, 3 = uku, 4 = huɗu, 5 = biyar, 6 = shida, 7 = bakwai, 8 = takwas, 9 = tara, 10 = goma. (Zero = sifili!).',
          'For 11–19, use "goma sha" (often shortened to "sha"): 11 = goma sha ɗaya, 13 = goma sha uku, 16 = goma sha shida. Then from 20–90, notice classic decimal multiples: ashirin (20), talatin (30), arba’in (40), hamsin (50), sittin (60), saba’in (70), tamanin (80), casa’in (90). Joining any unit simply uses "da" (and): 42 = arba’in da biyu!',
        ],
      },
      {
        heading: 'Hundreds (Ɗari), Thousands (Dubu), and Ordinals',
        paragraphs: [
          'Note hooked ɗ on ɗari (100)! Multiples follow immediately: ɗari biyu (200), ɗari biyar (500). Same for Dubu (1,000): dubu uku (3,000), dubu goma (10,000). Link hundreds, tens, and units smoothly with "da": 365 = ɗari uku da sittin da biyar.',
          'Ordinals ("first, second, third") add "na" (for masculine noun) or "ta" (for feminine noun): na farko / ta farko (1st — unique root "farko"!), na biyu (2nd), na uku (3rd), na goma (10th). Remember numbers ALWAYS follow the counted noun: "littattafai biyar" (five books)!',
        ],
      },
    ],
    typesList: [
      { name: 'Ƙidaya 1–19', description: 'Core units plus "goma sha" teens.', example: 'ɗaya (1), goma sha biyar (15).' },
      { name: 'Gomai & Ɗaruruwa (20–999)', description: 'Ashirin..Casa’in + Ɗari joined cleanly via "da".', example: 'ɗari biyu da hamsin (250).' },
      { name: 'Dubbai & Jerin Matsayi (1,000+ & Ordinals)', description: 'Dubu, Miliyan, plus na/ta farko, na/ta biyu.', example: 'dubu biyu da ashirin da shida (2,026).' },
    ],
    characteristics: [
      'Uses "sha" (11–19) and "da" (21+) cleanly across decimal units.',
      'Hooked "ɗ" appears crucially on "ɗaya" (1), "huɗu" (4), and "ɗari" (100).',
      'Ordinals agree with grammatical gender ("na biyu" masc. vs "ta biyu" fem., and 1st = "farko").',
      'Counted nouns precede cardinal numbers ("yara uku" = three children).',
    ],
    advantages: [
      'Consistent decimal logic up to billions ("biliyan").',
      'Essential for Naira cash counting in markets ("Naira dubu biyar" = ₦5,000).',
      'Easy to pair with clock time ("ƙarfe biyu" = 2 o’clock).',
    ],
    disadvantages: [
      'Distinct names for 20–90 (ashirin..casa’in) must be memorized cleanly.',
      'Traditional "goma sha takwas" vs subtracting "ashirin ba biyu" confuses beginners at 18/19/28/29.',
      'Forgetting hooked "ɗ" on ɗaya/huɗu/ɗari lowers spelling accuracy.',
    ],
    table: {
      title: 'Standard Hausa Numerals Chart (1 to 2,026)',
      headers: ['Number', 'Hausa Numeral', 'Ordinal (Masc. / Fem.)', 'Dot / Hook Check'],
      rows: [
        ['1', 'ɗaya', 'na farko / ta farko', 'Hooked ɗ on ɗaya'],
        ['4', 'huɗu', 'na huɗu / ta huɗu', 'Hooked ɗ on huɗu'],
        ['15', 'goma sha biyar', 'na goma sha biyar', 'Uses "sha" connector'],
        ['45', 'arba’in da biyar', 'na arba’in da biyar', 'Glottal ’ in arba’in'],
        ['100', 'ɗari (ɗari ɗaya)', 'na ɗari', 'Hooked ɗ on ɗari'],
        ['2,026', 'dubu biyu da ashirin da shida', '—', 'Joined cleanly with "da"'],
      ],
    },
    diagram: {
      title: 'Hausa Number Assembly Line',
      ascii:
        '  [ DUBU × N ]  + da +  [ ƊARI × N ]  + da +  [ TENS (Ashirin..Casa’in) ]  + da +  [ UNIT ]\n' +
        '   dubu biyu            ɗari uku               arba’in                       biyar\n' +
        '                                                                      ⟹  2,345',
      description: 'Clean left-to-right assembly chaining Hausa powers of ten with "da".',
    },
    workedExamples: [
      {
        problem: 'Write in Standard Hausa: (a) 38, (b) 409, (c) "the third house" (gida = masculine noun).',
        steps: [
          '(a) 38 = 30 + 8 → talatin da takwas.',
          '(b) 409 = 400 + 9 → ɗari huɗu da tara.',
          '(c) Masculine noun "gida" + masculine ordinal marker "na" + uku → gida na uku.',
        ],
        answer: '(a) talatin da takwas; (b) ɗari huɗu da tara; (c) gida na uku.',
      },
      {
        problem: 'Convert "Naira dubu uku da ɗari biyar da hamsin" into Naira digits.',
        steps: [
          'dubu uku = 3,000.',
          'ɗari biyar = 500.',
          'hamsin = 50.',
          'Total = ₦3,550.',
        ],
        answer: '₦3,550.',
      },
    ],
    keyPoints: [
      '1–10: ɗaya, biyu, uku, huɗu, biyar, shida, bakwai, takwas, tara, goma.',
      'Teens (11–19) connect via "goma sha": goma sha biyu (12).',
      'Tens (20–90): ashirin, talatin, arba’in, hamsin, sittin, saba’in, tamanin, casa’in.',
      '100 = ɗari; 1,000 = dubu; 1,000,000 = miliyan.',
      'Hooked "ɗ" is mandatory on ɗaya, huɗu, and ɗari.',
    ],
    topicSummary:
      'Hausa Ƙidaya chains units, "goma sha" teens, distinct tens (ashirin–casa’in), ɗari (100), and dubu (1,000) smoothly via "da" with clean gender-marked ordinals.',
    practiceQuestions: [
      { question: 'How do you say "67" in Standard Hausa?', options: ['saba’in da shida', 'sittin da bakwai', 'hamsin da bakwai', 'arba’in da shida'], answer: 'sittin da bakwai', explanation: 'sittin (60) + da + bakwai (7) = 67.' },
      { question: 'Which word stands for 100 in Hausa?', options: ['dubu', 'ɗari', 'goma', 'talatin'], answer: 'ɗari', explanation: 'ɗari = 100; dubu = 1,000.' },
      { question: 'Translate "goma sha huɗu" into digits.', options: ['40', '44', '14', '24'], answer: '14', explanation: 'goma sha (10+) + huɗu (4) = 14.' },
      { question: 'Which ordinal means "the first" for a masculine noun?', options: ['na ɗaya', 'na farko', 'ta biyu', 'na biyar'], answer: 'na farko', explanation: 'Hausa uses "na farko" (masc.) / "ta farko" (fem.) for 1st.' },
      { question: 'Convert "dubu biyu da ɗari biyar" into numbers.', options: ['250', '520', '2,500', '5,200'], answer: '2,500', explanation: 'dubu biyu (2,000) + ɗari biyar (500) = 2,500.' },
      { question: 'Which letter must carry a hook in "ɗaya, huɗu, ɗari"?', options: ['k → ƙ', 'b → ɓ', 'd → ɗ', 'y → ’y'], answer: 'd → ɗ', explanation: 'All three numerals spell hooked implosive "ɗ".' },
    ],
  },
  {
    id: 'ng-hausa-t1-s4',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'First Term',
    order: 4,
    title: 'Sunaye da Wakilan Suna (Nouns & Pronouns)',
    summary:
      'Hausa nouns ("Sunaye"—grammatical gender masculine vs feminine endings "-a", singular vs plural patterns "-ai / -una / -oci") and personal/subject/possessive pronouns ("Wakilan Suna": Ni, Kai, Ke, Shi, Ita, Mu, Ku, Su).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Here is one exciting feature that makes Hausa grammar feel like a clever puzzle: EVERY Hausa noun has grammatical gender—either Masculine ("Namiji") or Feminine ("Mace")! Even a book ("littafi" = masc.) or a room ("ɗaki" = masc.) vs a house/town ("gona / ƙasa" = fem.) picks matching pronouns ("ya" vs "ta") and linkers ("na" vs "ta")!',
    definitions: [
      { term: 'Suna (Noun)', meaning: 'Naming word for people, places, objects, or ideas—every singular Hausa noun belongs to Masculine (Namiji) or Feminine (Mace) gender.' },
      { term: 'Jinsi (Masculine vs Feminine Gender)', meaning: 'Classification rule: singular nouns ending in "-a" (like "mota", "makaranta", "ƙofa") are usually Feminine; nouns ending in "-i, -u, -e, -o" (like "gida", wait "gida" ends in -a? Exception! Masc.!) — most "-a" except exceptions like gida/ruwa/suna are Feminine!' },
      { term: 'Wakilan Suna Masu Zaman Kansu (Independent Pronouns)', meaning: 'Standalone pronouns: Ni (I), Kai (You masc.), Ke (You fem.), Shi (He), Ita (She), Mu (We), Ku (You pl.), Su (They).' },
      { term: 'Wakilan Suna Na Aiki (Subject + Tense Pronouns)', meaning: 'Pre-verbal pronouns showing person AND past/continuous tense—e.g., "Na tafi" (I went), "Ya ci" (He ate), "Ta rubuta" (She wrote), "Suna karatu" (They are reading).' },
      { term: 'Mallaka (Possessive Endings)', meaning: 'Suffixes attached with gender linker "-na/-ta": littafina (my book — masc. "-na"), motata (my car — fem. "-ta"), gidansu (their house).' },
    ],
    formulas: [
      { label: 'Complete Subject Pronoun Chart (Past Completed)', expression: 'Ni → Na  |  Kai → Ka  |  Ke → Kin  |  Shi → Ya  |  Ita → Ta   ||   Mu → Mun  |  Ku → Kun  |  Su → Sun', notes: 'Notice how crisp that is! "Ya ci abinci" (He/It-masc. ate food) vs "Ta dafa tuwo" (She/It-fem. cooked tuwo)!' },
      { label: 'Possessive Gender-Linker Rule (-na vs -ta)', expression: 'Masculine Noun + "-n-" + Owner (gida-n-sa = his house)   vs   Feminine Noun + "-r-/-t-" + Owner (mota-r-sa = his car)!', notes: 'Wait: For "MY", Masculine takes "-na" (littafina = my book), Feminine takes "-ta" (ƙofata = my door)!' },
    ],
    sections: [
      {
        heading: 'How to Spot Noun Gender and Common Plural Patterns',
        paragraphs: [
          'Quick 85% Gender Rule: Look at the noun’s final vowel! Nouns ending in "-a" ("mota" car, "hula" cap, "ƙofa" door, "hanya" road, "yarinya" girl) are almost always Feminine—taking "ta / ita". Nouns ending in "-i, -u, -e, -o" ("littafi" book, "tebur" table, "yaro" boy, "ɗaki" room) are almost always Masculine—taking "ya / shi". (Watch five famous "-a" Masculine exceptions: "gida" house, "ruwa" water, "wata" moon/month, "suna" name, "baba" father!).',
          'Unlike English simple "-s", Hausa forms rich rhythmic plurals ("Jam’i"): e.g. "littafi → littattafai", "ɗaki → ɗakuna", "gida → gidaje", "mota → motoci", "yaro → yara".',
        ],
      },
      {
        heading: 'Using Subject, Independent, and Possessive Pronouns Cleanly',
        paragraphs: [
          'Independent pronouns ("Ni, Kai, Ke, Shi, Ita, Mu, Ku, Su") stand alone for emphasis or after "ne/ce": "Ni ne Musa" (I am Musa), "Ita ce Amina" (She is Amina). Notice even copula "is" changes by gender: "ne" (masculine/plural) vs "ce" (feminine)!',
          'Before verbs, use Subject Aspect Pronouns: Completed past uses Na/Ka/Kin/Ya/Ta/Mun/Kun/Sun ("Mun gama" = We finished). Ongoing present adds "-na": Ina/Kana/Kina/Yana/Tana/Muna/Kuna/Suna ("Suna wasa" = They are playing)!',
        ],
      },
    ],
    typesList: [
      { name: 'Sunayen Namiji da Mace', description: 'Grammatical gender controlling pronouns, possessives, and "ne/ce".', example: 'gida (masc. — exception!) vs mota (fem.).' },
      { name: 'Wakilan Suna (Past & Continuous)', description: 'Na/Ka/Kin/Ya/Ta/Mun/Kun/Sun vs Ina/Kana/Kina/Yana/Tana/Muna/Kuna/Suna.', example: 'Ya rubuta (He wrote) / Tana karatu (She is reading).' },
      { name: 'Mallaka (-na / -ta / -nka / -rki)', description: 'Possessive suffixes matching noun gender.', example: 'gidana (my house) vs motata (my car).' },
    ],
    characteristics: [
      'Grammatical gender affects BOTH people AND inanimate objects (car = fem., book = masc.).',
      'Copula "is/are" matches subject gender: "ne" (masc./plural) vs "ce" (feminine).',
      'Singular nouns show varied rhythmic plural patterns (-ai, -una, -oci, -je).',
      'Notice ALL plurals behave uniformly regardless of gender ("Su sun zo" / "littattafaina").',
    ],
    advantages: [
      'Gendered pronouns ("ya/ta", "ka/kin") eliminate ambiguity about who acted in stories.',
      'Pre-verbal aspect markers ("Na" vs "Ina") bundle person + tense in one syllable!',
      'Clear "ne" vs "ce" makes sentence structure musical and crisp.',
    ],
    disadvantages: [
      'Irregular masculine nouns ending in "-a" (gida, ruwa, wata, suna) trap beginners initially.',
      'Broken plural patterns (-una, -oci, -je) require steady vocabulary reading.',
      'Switching between "-n-" (masc.) and "-r-" (fem.) possessives demands practice.',
    ],
    table: {
      title: 'Hausa Pronoun System Across Contexts',
      headers: ['Person', 'Standalone', 'Past Subject', 'Continuous Subject', 'Possessive (Masc. / Fem.)'],
      rows: [
        ['I', 'Ni', 'Na', 'Ina', '-na / -ta (gidana / motata)'],
        ['You (m.)', 'Kai', 'Ka', 'Kana', '-nka / -rka'],
        ['You (f.)', 'Ke', 'Kin', 'Kina', '-nki / -rki'],
        ['He / It (m.)', 'Shi', 'Ya', 'Yana', '-nsa / -rsa'],
        ['She / It (f.)', 'Ita', 'Ta', 'Tana', '-nta / -rta'],
        ['We / You(pl) / They', 'Mu / Ku / Su', 'Mun / Kun / Sun', 'Muna / Kuna / Suna', '-nmu, -nku, -nsu'],
      ],
    },
    diagram: {
      title: 'Gender Agreement Chain in Hausa',
      ascii:
        '  MASCULINE ("littafi"):  Littafi-NA  sabon  NE   (Ya faɗi)\n' +
        '  FEMININE  ("ƙofa"):     Ƙofa-TA     sabuwa CE   (Ta buɗe)',
      description: 'How one noun’s gender governs possessive ending, adjective, copula, and verb pronoun.',
    },
    workedExamples: [
      {
        problem: 'Choose "ne" or "ce" and "Ya" or "Ta" for: (a) "Mota sabuwa ___", (b) "Gida babba ___".',
        steps: [
          '(a) "Mota" ends in "-a" and is Feminine → takes "ce" ("Mota sabuwa ce") and pronoun "Ta".',
          '(b) "Gida" (house) is one of the famous Masculine "-a" exceptions → takes "ne" ("Gida babba ne") and pronoun "Ya".',
        ],
        answer: '(a) mota sabuwa ce / Ta; (b) gida babba ne / Ya.',
      },
      {
        problem: 'Translate into Hausa: "We finished work, and they are reading books."',
        steps: [
          '"We finished work" = Mun gama aiki (1st plural past "Mun").',
          '"and they are reading books" = kuma suna karanta littattafai (3rd plural continuous "Suna").',
        ],
        answer: 'Mun gama aiki, kuma suna karanta littattafai.',
      },
    ],
    keyPoints: [
      'Nouns ending in "-a" are mostly Feminine (except key masculines: gida, ruwa, wata, suna).',
      'Use "ne" for masculine/plural subjects and "ce" for feminine singular subjects.',
      'Past pronouns: Na, Ka, Kin, Ya, Ta, Mun, Kun, Sun.',
      'Continuous pronouns: Ina, Kana, Kina, Yana, Tana, Muna, Kuna, Suna.',
      'Possessives attach "-n-" to masculine nouns (gidana) and "-t-/-r-" to feminine nouns (ƙofata).',
    ],
    topicSummary:
      'Hausa nouns and pronouns connect grammatical gender, rhythmic plurals, and aspect-carrying pronouns ("Na" vs "Ina") smoothly across every clause.',
    practiceQuestions: [
      { question: 'Which pronoun correctly fits a Feminine singular subject in past tense?', options: ['Ya', 'Ta', 'Ka', 'Sun'], answer: 'Ta', explanation: 'Ta = she / feminine singular subject in past tense.' },
      { question: 'Choose the correct copula ("is") for "Yarinya ƙarama ___."', options: ['ne', 'ce', 'na', 'su'], answer: 'ce', explanation: 'Yarinya (girl) is feminine singular, requiring "ce".' },
      { question: 'Which "-a"-ending noun is an EXCEPTION (Masculine gender)?', options: ['Mota', 'Gida (house)', 'Ƙofa', 'Makaranta'], answer: 'Gida (house)', explanation: 'Gida, ruwa, wata, and suna are key masculine nouns ending in -a.' },
      { question: 'Translate "They are writing" into Hausa.', options: ['Sun rubuta', 'Suna rubutu', 'Ta rubuta', 'Mun rubuta'], answer: 'Suna rubutu', explanation: 'Suna + verbal noun marks continuous present ("They are writing").' },
      { question: 'What is the plural of "littafi" (book)?', options: ['littafis', 'littattafai', 'littafuna', 'littafioci'], answer: 'littattafai', explanation: 'Hausa forms the broken/reduplicated plural "littattafai".' },
      { question: 'Which suffix translates "my" after feminine noun "mota"?', options: ['motana', 'motata', 'motansa', 'motanmu'], answer: 'motata', explanation: 'First-person singular possessive uses "-ta" on feminine nouns.' },
    ],
  },
  {
    id: 'ng-hausa-t1-s5',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'First Term',
    order: 5,
    title: 'Aikatau da Siffa (Verbs & Adjectives)',
    summary:
      'Hausa verbs ("Aikatau"—past, continuous verbal nouns, future "za-", negative "ba...ba / ba ya..."), plus gender/plural agreeing adjectives ("Siffa": fari/fara, babba/manya, sabo/sabuwa/sabbi).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Want to say "She will buy a new white dress" in crisp Hausa? Watch two grammatical gears click together cleanly: Future marker "Za ta saya..." (Verb Aikatau!) paired with Feminine-agreeing adjectives "...riga fara sabuwa" (Adjective Siffa!). Unlike English static adjectives, Hausa adjectives dance in tune with the noun’s gender and number!',
    definitions: [
      { term: 'Aikatau (Verb)', meaning: 'Action or state word whose form and tense marker ("Na" past, "Ina" continuous, "Za ni" future) show when an action happens.' },
      { term: 'Kalmomin Aiki Na Gaba (Future "Za-")', meaning: 'Placing "za" before the person pronoun: zan (I will), za ka (you m.), za ki (you f.), zai (he will), za ta (she will), za mu, za ku, za su!' },
      { term: 'Korewa (Negation "Ba ... Ba")', meaning: 'Wrapping past/future statements in double "ba ... ba": "Ban tafi ba" (I did not go), "Ba zai zo ba" (He will not come).' },
      { term: 'Siffa (Adjective)', meaning: 'Describing word agreeing strictly with Masculine, Feminine, or Plural nouns—e.g., sabo (m.), sabuwa (f.), sabbi (pl.).' },
      { term: 'Matsayin Siffa (Adjective Position)', meaning: 'Flexible position: before noun with linker ("sabon littafi / sabuwar mota") OR after noun ("littafi sabo / mota sabuwa").' },
    ],
    formulas: [
      { label: 'Complete Hausa Tense Kit (Verb: "karanta" = read)', expression: 'Past: Ya karanta  |  Now: Yana karantawa  |  Future: Zai karanta  |  Negative Past: Bai karanta ba', notes: 'Notice how Future 1s contracts "za + ni → zan" and 3ms contracts "za + ya → zai"!' },
      { label: '3-Way Siffa (Adjective) Agreement Triangle', expression: 'Masculine (Sabo / Fari / Babba)  |  Feminine (Sabuwa / Fara / Babba)  |  Plural (Sabbi / Farare / Manya)', notes: 'Notice "babba" stays babba for both masc./fem. singular ("yaro babba / mota babba"), then changes completely to "manya" in plural!' },
    ],
    sections: [
      {
        heading: 'How Hausa Tenses Work Across Past, Continuous, Future & Negation',
        paragraphs: [
          'Good news: Hausa verbs stay surprisingly steady across persons because tense sits in the pre-verbal marker! Past completed: "Na ci" (I ate), "Ta dafa" (She cooked), "Sun zo" (They came). Continuous present attaches "-wa" or uses verbal nouns after Ina/Yana/Tana: "Tana dafa abinci" or "Yana rubutu".',
          'Future tense puts "za" up front: zan (I will), za ka, za ki, zai (he will), za ta (she will), za mu, za ku, za su ("Za mu tafi makaranta" = We will go to school). To negate Past or Future cleanly, wrap in "ba ... ba": "Ban gani ba" (I didn’t see), "Ba za su zo ba" (They won’t come).',
        ],
      },
      {
        heading: 'Adjective Agreement (Siffa) Before vs After Nouns',
        paragraphs: [
          'Every adjective adapts neatly to noun gender and plural: fari (white m.), fara (f.), farare (pl.); baƙi (black m.), baƙa (f.), baƙaƙe (pl.); ƙarami (small m.), ƙarama (f.), ƙanana (pl.); dogo (tall m.), doguwa (f.), dogaye (pl.).',
          'Even better—you can place adjectives BEFORE a noun using "-n" (masc.) or "-r" (fem.) linkers ("babban gida" = big house; "farar riga" = white gown) OR cleanly AFTER the noun ("gida babba"; "riga fara")!',
        ],
      },
    ],
    typesList: [
      { name: 'Past, Continuous & Future Verbs', description: 'Na/Ya/Ta (past), Ina/Yana/Tana (now), Zan/Zai/Za ta (future).', example: 'Zai rubuta wasiƙa gobe.' },
      { name: 'Negative Framing ("Ba ... Ba")', description: 'Double negative markers enclosing negated clauses cleanly.', example: 'Bai ci abinci ba.' },
      { name: 'Agreeing Siffa (Adjectives)', description: 'Three forms covering Masc., Fem., and Plural nouns.', example: 'sabon littafi / sabuwar riga / sabbin kaya.' },
    ],
    characteristics: [
      'Future contractions: zan (I will) and zai (he will) replace full "za ni / za ya".',
      'Negative past merges "ba" + pronoun: ban (I didn’t), bai (he didn’t), ba ta (she didn’t), ba su (they didn’t) + "... ba".',
      'Continuous negation omits the second "ba" ("Ba ya zuwa" or uses single "ba" — Wait: modern Standard also writes "Ba ya karatu"!).',
      'Adjectives placed BEFORE nouns take linker "-n" (m./pl.) or "-r" (fem.).',
    ],
    advantages: [
      'Uniform pre-verbal pronoun markers prevent irregular verb-ending conjugation tables.',
      'Pre-noun linked adjectives ("babban birni", "sabuwar mota") create crisp journalistic style.',
      'Gender agreement keeps spoken descriptions crystal clear.',
    ],
    disadvantages: [
      'Broken plural adjectives (babba → manya; ƙarami → ƙanana) require memorization.',
      'Omitting the closing "ba" in past/future negatives sounds incomplete.',
      'Verb grades (ending vowels shifting before objects vs pronouns) add subtle nuance at higher levels.',
    ],
    table: {
      title: 'Common Hausa Adjectives (Siffa) Across Gender & Plural',
      headers: ['English Meaning', 'Masculine Sg.', 'Feminine Sg.', 'Plural (All Genders)', 'Pre-Noun Linked Example'],
      rows: [
        ['New', 'sabo', 'sabuwa', 'sabbi', 'sabon littafi / sabuwar mota'],
        ['White', 'fari', 'fara', 'farare', 'farin tufafi / farar takarda'],
        ['Black', 'baƙi', 'baƙa', 'baƙaƙe', 'baƙin tebur / baƙar hula'],
        ['Big', 'babba', 'babba', 'manya', 'babban birni / manyan birane'],
        ['Small', 'ƙarami', 'ƙarama', 'ƙanana', 'ƙaramin yaro / ƙaramar yarinya'],
      ],
    },
    diagram: {
      title: 'Hausa Verb Timeline & Negative Frame',
      ascii:
        '  PAST:       [ Ya zo ]            Neg: [ Bai zo ba ]\n' +
        '  NOW:        [ Yana zuwa ]        Neg: [ Ba ya zuwa ]\n' +
        '  FUTURE:     [ Zai zo ]           Neg: [ Ba zai zo ba ]',
      description: 'How tense markers and "ba ... ba" framing operate on one verb root ("zo" = come).',
    },
    workedExamples: [
      {
        problem: 'Change "Ya rubuta wasiƙa" (He wrote a letter) into: (a) Future tense, (b) Negative Past tense.',
        steps: [
          '(a) Replace past "Ya" with contracted Future "Zai" → "Zai rubuta wasiƙa."',
          '(b) Wrap in negative past "Bai ... ba" → "Bai rubuta wasiƙa ba."',
        ],
        answer: '(a) Zai rubuta wasiƙa; (b) Bai rubuta wasiƙa ba.',
      },
      {
        problem: 'Give the correct Feminine and Plural forms of "ƙarami" (small) and "sabo" (new).',
        steps: [
          'ƙarami (masc.) → Feminine: ƙarama; Plural: ƙanana.',
          'sabo (masc.) → Feminine: sabuwa; Plural: sabbi.',
        ],
        answer: 'ƙarami: ƙarama (f.), ƙanana (pl.); sabo: sabuwa (f.), sabbi (pl.).',
      },
    ],
    keyPoints: [
      'Aikatau = verb; Siffa = adjective.',
      'Future contracts "za + ni → zan" and "za + ya → zai".',
      'Negative past/future closes cleanly with "ba" ("Bai tafi ba", "Ba za mu je ba").',
      'Adjectives agree in gender and number: sabo / sabuwa / sabbi; babba / babba / manya.',
      'Pre-noun adjectives attach "-n" (masculine/plural) or "-r" (feminine).',
    ],
    topicSummary:
      'Hausa verbs signal tense cleanly through pre-verbal pronouns and "za-" / "ba...ba" frames, while adjectives inflect for masculine, feminine, and plural agreement.',
    practiceQuestions: [
      { question: 'Which future marker translates "He will come"?', options: ['Za ta zo', 'Zai zo', 'Zan zo', 'Za su zo'], answer: 'Zai zo', explanation: 'za + ya contracts to "Zai" for masculine singular.' },
      { question: 'Complete the negative sentence: "______ tafi makaranta jiya ______." (I did not go)', options: ['Ban ... ba', 'Zan ... ba', 'Ina ... ba', 'Sun ... ba'], answer: 'Ban ... ba', explanation: '"Ban ... ba" encloses 1st-person singular past negation.' },
      { question: 'What is the plural of the adjective "babba" (big)?', options: ['babbas', 'manya', 'ƙanana', 'sabbi'], answer: 'manya', explanation: 'Hausa uses suppletive plural "manya" for big/great things or elders.' },
      { question: 'Choose the correct feminine linked form of "farar / farin" before "hula" (cap, fem.).', options: ['farin hula', 'farar hula', 'farare hula', 'fari hula'], answer: 'farar hula', explanation: 'Feminine adjective "fara" takes "-r" linker → "farar hula".' },
      { question: 'What is the grammatical term for "Verb" in Hausa?', options: ['Siffa', 'Aikatau', 'Suna', 'Ƙidaya'], answer: 'Aikatau', explanation: 'Aikatau = verb; Siffa = adjective; Suna = noun.' },
      { question: 'Translate "Za mu ci abinci."', options: ['We ate food', 'We did not eat', 'We will eat food', 'They are eating'], answer: 'We will eat food', explanation: '"Za mu" marks future plural "we will".' },
    ],
  },
  {
    id: 'ng-hausa-t1-s6',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'First Term',
    order: 6,
    title: 'Iyali (Family & Kinship Terms)',
    summary:
      'Hausa family structure ("Iyali"), nuclear and extended kinship terms (Uba/Baba, Uwa/Inna, Ɗan’uwa/’Yar’uwa, Kaka, Kawu, Gwaggo), respect hierarchy, and domestic harmony.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Step inside a warm Hausa family compound ("Gida") and notice how kinship words immediately reveal both love and exact lineage! Calling a mother’s brother "Kawu" while calling a father’s sister "Gwaggo" keeps everyone’s exact family relationship clear across sprawling three-generation households!',
    definitions: [
      { term: 'Iyali (Family / Household)', meaning: 'Parents, children, grandparents, and close dependants living together in mutual care, faith, and respect.' },
      { term: 'Uba / Baba & Uwa / Inna', meaning: 'Formal vs affectionate Hausa terms for Father (Uba / Baba / Abba) and Mother (Uwa / Inna / Mama / Umma).' },
      { term: 'Ɗa / ’Ya & Yara (Son / Daughter / Children)', meaning: 'Singular child words with hooked letters ("ɗa" = son, "’ya" = daughter) and plural "yara" or "’ya’ya".' },
      { term: 'Yaya / Wa & Ƙane / Ƙanwa', meaning: 'Older brother/sister (Yaya / Wa), younger brother (Ƙane), and younger sister (Ƙanwa)—showing built-in age respect!' },
      { term: 'Kaka, Kawu & Gwaggo', meaning: 'Grandparent ("Kaka"), maternal uncle ("Kawu"), and paternal aunt ("Gwaggo" / "Inna"), honoured elders across the extended family.' },
    ],
    formulas: [
      { label: 'Core Age-Rank Sibling Formula', expression: 'Wa / Yaya (Elder Sibling)  ──▶  [Speaker]  ──▶  Ƙane (Younger Bro) / Ƙanwa (Younger Sis)', notes: 'In Hausa homes, younger siblings politely call older ones "Yaya" rather than bare first names!' },
      { label: 'Extended Aunt/Uncle Precision', expression: 'Kawu = Mother’s Brother  |  Baffa = Father’s Younger Brother  |  Gwaggo = Father’s Sister  |  Inna = Mother’s Sister', notes: 'English lumps all four under "uncle/aunt"—Hausa preserves exact paternal vs maternal respect!' },
    ],
    sections: [
      {
        heading: 'Nuclear Household Terms, Respect Titles, and Hooked Spelling',
        paragraphs: [
          'Every student should spell nuclear Hausa kinship terms accurately with hooked letters: Uba / Baba (father), Uwa / Mama (mother), Miji (husband), Mata (wife), Ɗa (son), ’Ya (daughter), and ’Ya’ya (children). Notice "ɗan’uwa" (brother/fellow human — literally "son of mother") vs "’yar’uwa" (sister)!',
          'Showing respect ("Biye wa iyaye / Ladabi") means running errands cheerfully, never interrupting parents ("Uba da Uwa"), using "Yaya" for elder siblings, and supporting younger ones ("Ƙane da Ƙanwa") with schoolwork and chores.',
        ],
      },
      {
        heading: 'The Protective Strength of Extended Hausa Kinship ("Zumunci")',
        paragraphs: [
          '"Zumunci" (warm family solidarity and visiting relatives) anchors Hausa social life: grandparents ("Kaka namiji / Kaka mace") pass down proverbs and bedtime stories ("Tatsuniya"), while paternal uncles ("Baffa") and maternal uncles ("Kawu") advise youths on marriage, trades, and education.',
          'Even neighbours and elders outside blood relation are warmly honoured as "Baba", "Mama", "Kawu", or "Yaya" to uphold respectful community harmony.',
        ],
      },
    ],
    typesList: [
      { name: 'Iyali (Nuclear Family)', description: 'Uba, Uwa, and ’Ya’ya sharing daily life and values.', example: 'Baba yana kula da iyali.' },
      { name: 'Dangi / Zumunci (Extended)', description: 'Grandparents (Kaka), uncles (Kawu/Baffa), aunts (Gwaggo), cousins.', example: 'Ziyartar dangi da Sallah.' },
      { name: 'Surukai (In-Laws)', description: 'In-law family ties treated with deep shyness and reverence ("Kunya").', example: 'Suruki (father/bro-in-law), Suruka (mother/sis-in-law).' },
    ],
    characteristics: [
      'Explicit age words distinguishing elder sibling ("Wa / Yaya") from younger ("Ƙane / Ƙanwa").',
      'Exact parental-side terms separating maternal uncle ("Kawu") from paternal uncle ("Baffa").',
      'Deep custom of "Zumunci" (maintaining close family bonds through regular visits and gifts).',
      'Respectful avoidance/modesty ("Kunya") shown traditionally toward in-laws ("Surukai") and firstborn names.',
    ],
    advantages: [
      'Clarifies family relationships instantly without vague "cousin/uncle" guesswork.',
      'Provides shared childcare, elderly care, and educational backing across relatives.',
      'Builds polite respect for age and parental sacrifices early in childhood.',
    ],
    disadvantages: [
      'Misspelling hooked letters on "ɗa", "’ya’ya", or "ƙane" causes exam spelling losses.',
      'Large extended demands can strain single wage earners financially.',
      'Urban work schedules reduce frequent "Zumunci" visits unless planned carefully.',
    ],
    table: {
      title: 'Hausa Kinship & Family Vocabulary Reference',
      headers: ['Hausa Term', 'English Meaning', 'Gender / Line Note'],
      rows: [
        ['Uba / Baba', 'Father', 'Masculine; Baba is affectionate'],
        ['Uwa / Mama / Inna', 'Mother', 'Feminine'],
        ['Ɗa / ’Ya', 'Son / Daughter', 'Note hooked ɗ and glottal ’y!'],
        ['Wa (Yaya) / Ƙane / Ƙanwa', 'Older Bro / Younger Bro / Younger Sis', 'Built-in age hierarchy'],
        ['Kaka', 'Grandfather / Grandmother', 'Add namiji (m.) / mace (f.) if needed'],
        ['Kawu / Gwaggo', 'Maternal Uncle / Paternal Aunt', 'Exact lineage distinction'],
      ],
    },
    diagram: {
      title: 'Three-Generation Hausa Household Tree',
      ascii:
        '            [ KAKA (Grandfather & Grandmother) ]\n' +
        '                            │\n' +
        '       [ Baffa/Gwaggo ] ── [ UBA + UWA ] ── [ Kawu/Inna ]\n' +
        '                            │\n' +
        '             [ Yaya/Wa ]  [ Ƙane ]  [ Ƙanwa ]',
      description: 'Nuclear core connected directly to grandparents and paternal/maternal uncles and aunts.',
    },
    workedExamples: [
      {
        problem: 'Explain the exact difference between "Kawu" and "Baffa", and between "Ƙane" and "Ƙanwa".',
        steps: [
          '"Kawu" is mother’s brother (maternal uncle), whereas "Baffa" is father’s younger brother (paternal uncle).',
          '"Ƙane" is younger brother (masc.), whereas "Ƙanwa" is younger sister (fem.).',
        ],
        answer: 'Kawu = mother’s brother; Baffa = father’s younger brother; Ƙane = younger brother; Ƙanwa = younger sister.',
      },
      {
        problem: 'Translate into Hausa using proper hooked letters: "My son and my daughter respect their grandfather."',
        steps: [
          '"My son" (masc.) = Ɗana.',
          '"and my daughter" (fem.) = da ’yata.',
          '"respect their grandfather" = suna girmama kakansu.',
        ],
        answer: 'Ɗana da ’yata suna girmama kakansu.',
      },
    ],
    keyPoints: [
      'Iyali = family; Zumunci = keeping warm family ties.',
      'Uba/Baba (father), Uwa/Mama (mother), Ɗa (son), ’Ya (daughter), Miji (husband), Mata (wife).',
      'Wa/Yaya = older sibling; Ƙane = younger brother; Ƙanwa = younger sister.',
      'Kawu (maternal uncle), Baffa (paternal uncle), Gwaggo (paternal aunt), Kaka (grandparent).',
      'Always keep hooked letters crisp on ɗa, ’ya, ƙane, and ƙanwa.',
    ],
    topicSummary:
      'Hausa kinship vocabulary (Iyali) maps parental lineage, age respect, and community "Zumunci" bonds clearly across generations.',
    practiceQuestions: [
      { question: 'What is "younger sister" in Hausa?', options: ['Ƙane', 'Ƙanwa', 'Kawu', 'Kaka'], answer: 'Ƙanwa', explanation: 'Ƙanwa = younger sister; Ƙane = younger brother.' },
      { question: 'Who is "Kawu" in Hausa kinship?', options: ['Grandfather', 'Mother’s brother (maternal uncle)', 'Son-in-law', 'Elder brother'], answer: 'Mother’s brother (maternal uncle)', explanation: 'Kawu refers specifically to maternal uncle.' },
      { question: 'Translate "Zumunci".', options: ['Market haggling', 'Cordial kinship bonds & visiting relatives', 'Dry-season farming', 'Exam script'], answer: 'Cordial kinship bonds & visiting relatives', explanation: 'Zumunci celebrates active care among relatives.' },
      { question: 'How do Hausa speakers spell "son" and "daughter"?', options: ['da / ya', 'ɗa / ’ya', 'ka / ki', 'ta / na'], answer: 'ɗa / ’ya', explanation: 'Both require glottal/hooked consonants ɗ and ’y.' },
      { question: 'Who is "Suruki / Suruka"?', options: ['Neighbour', 'In-law', 'Teacher', 'Grandchild'], answer: 'In-law', explanation: 'Surukai denotes respected marriage in-laws.' },
      { question: 'What does "Kaka" refer to?', options: ['Cousin', 'Grandparent (grandfather or grandmother)', 'Younger brother', 'Nurse'], answer: 'Grandparent (grandfather or grandmother)', explanation: 'Kaka means grandparent (male or female).' },
    ],
  },
  {
    id: 'ng-hausa-t1-s7',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'First Term',
    order: 7,
    title: 'Jikin Mutum (Parts of the Body)',
    summary:
      'Essential Hausa vocabulary for body parts ("Jikin Mutum": Kai, Ido, Kunne, Hanci, Baki, Hannu, Ƙafa, Zuciya, Ciki), gender notes, health complaints ("Ciwo"), and clean hygiene.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Whether playing football ("Ƙafa" = foot!), writing notes ("Hannu" = hand!), or telling a doctor exactly where hurts ("Kaina yana ciwo" = My head hurts!), knowing Jikin Mutum in Hausa is super practical—and reveals how body nouns split into Masculine ("kai", "ido", "baki") and Feminine ("ƙafa", "zuciya") genders!',
    definitions: [
      { term: 'Jikin Mutum (Human Body)', meaning: 'The physical body from head ("Kai") to toes ("’yan yatsun ƙafa"), cared for through daily cleanliness and health.' },
      { term: 'Sassan Kai (Head Parts)', meaning: 'Head (Kai), hair (Gashi), face (Fuska), eye (Ido — pl. Idanu), ear (Kunne), nose (Hanci), mouth (Baki), teeth (Haƙori — pl. Haƙora), tongue (Harshe).' },
      { term: 'Gaɓoɓin Jiki (Limbs)', meaning: 'Hand/arm (Hannu — pl. Hannaye), fingers (’Yan yatsu), foot/leg (Ƙafa — pl. Ƙafafu, fem.!), knee (Gwiwa), and nails (Farce).' },
      { term: 'Sassan Cikin Jiki (Internal Organs)', meaning: 'Heart (Zuciya, fem.), stomach/belly (Ciki), chest (Ƙirji), blood (Jini), and bone (Ƙashi).' },
      { term: 'Ciwo (Pain / Illness Phrase)', meaning: 'Describing aches cleanly using "[Body Part + Poss.] + yana/tana ciwo": "Cikina yana ciwo" (My stomach aches!).' },
    ],
    formulas: [
      { label: 'Hospital Pain-Reporting Formula', expression: 'Masculine Part: "[Part]-na yana ciwo" (Kaina yana ciwo)   |   Feminine Part: "[Part]-ta tana ciwo" (Ƙafata tana ciwo)', notes: 'Notice gender agreement even at the clinic! "Ƙafa" is Feminine → "ƙafata tana ciwo"!' },
      { label: 'Right vs Left Side Formula', expression: 'Hannun Dama (Right Hand — eating/greeting)   vs   Hannun Hagu (Left Hand)', notes: 'Just like Yoruba & Igbo, Hausa etiquette uses the right hand ("hannun dama") for food and gifts!' },
    ],
    sections: [
      {
        heading: 'From Kai to Ƙafa: Head, Trunk, Limbs, and Plurals',
        paragraphs: [
          'Review head-to-chest vocabulary aloud: Kai (head), Gashi (hair), Fuska (face), Ido (eye — plural Idanu!), Kunne (ear — pl. Kunnuwa!), Hanci (nose), Baki (mouth), Haƙori (tooth — hooked ƙ!), Harshe (tongue), and Wuya (neck).',
          'Down the trunk and limbs: Kafaɗa (shoulder), Ƙirji (chest — hooked ƙ!), Baya (back), Ciki (belly), Zuciya (heart), Hannu (hand/arm — pl. Hannaye), Yatsa (finger — pl. ’Yan yatsu), Ƙafa (foot/leg — pl. Ƙafafu), and Gwiwa (knee). Notice plural patterns help identify pairs cleanly!',
        ],
      },
      {
        heading: 'Body Idioms, Senses, and Clinic Conversation',
        paragraphs: [
          'Hausa links body parts smoothly to senses and idioms: "Ido" sees ("gani"); "Kunne" hears ("ji"); "Hanci" smells ("sansana"); "Harshe" tastes ("ɗanɗana"). Everyday idioms include "Mai zuciya mai kyau" (kind-hearted), "Baki ɗaya" (all together / united!), and "Ƙarfin gwiwa" (encouragement/courage — literally knee strength!).',
          'Daily cleanliness ("Tsaftar Jiki") prevents illness: washing hands ("Wanke hannaye da sabulu") before meals, brushing teeth ("Wanke haƙora"), and keeping nails trimmed ("Yanke farce").',
        ],
      },
    ],
    typesList: [
      { name: 'Sassan Kai (Head)', description: 'Kai, ido, kunne, hanci, baki, haƙori, harshe.', example: 'Idanu biyu (two eyes).' },
      { name: 'Jiki & Ciki (Trunk/Organs)', description: 'Ƙirji, baya, ciki, zuciya, jini, ƙashi.', example: 'Jini (blood), ƙashi (bone).' },
      { name: 'Hannu & Ƙafa (Limbs)', description: 'Hannu (masc.) vs Ƙafa (fem.), yatsu, farce, gwiwa.', example: 'Hannun dama (right hand).' },
    ],
    characteristics: [
      'Most body-part nouns ending in "-a" (ƙafa, zuciya, fuska, kafaɗa, gwiwa) are Feminine.',
      'Hooked "ƙ" features prominently in ƙafa (leg), ƙirji (chest), haƙori (tooth), and ƙashi (bone).',
      'Right hand ("hannun dama") carries cultural courtesy rules.',
      'Body parts produce vivid proverbs and encouragement idioms ("ƙarfin gwiwa").',
    ],
    advantages: [
      'Allows quick, clear communication with nurses and doctors in Northern clinics.',
      'Unlocks rich cultural idioms like "baki ɗaya" (unanimously) and "ƙarfin gwiwa".',
      'Reinforces noun gender and plural formation naturally.',
    ],
    disadvantages: [
      'Unique plurals (ido → idanu; hannu → hannaye; haƙori → haƙora) require practice.',
      'Dropping hooked "ƙ" turns "ƙafa" (leg) wrongly into "kafa" (establish).',
      'Confusing "hannu" gender (masc. despite ending in -u) vs "ƙafa" (fem.) shifts clinic verb agreement.',
    ],
    table: {
      title: 'Key Hausa Body Parts, Gender & Plurals',
      headers: ['Hausa Singular', 'English', 'Gender', 'Plural Form'],
      rows: [
        ['kai', 'head', 'Masculine', 'kawuna'],
        ['ido', 'eye', 'Masculine', 'idanu'],
        ['kunne', 'ear', 'Masculine', 'kunnuwa'],
        ['haƙori', 'tooth', 'Masculine', 'haƙora'],
        ['hannu', 'hand / arm', 'Masculine', 'hannaye'],
        ['ƙafa', 'leg / foot', 'Feminine', 'ƙafafu'],
      ],
    },
    diagram: {
      title: 'Top-to-Bottom Jikin Mutum Map',
      ascii:
        '       ( Kai: Head ) — Fuska, Ido, Kunne, Hanci, Baki, Haƙori\n' +
        '             │ Wuya (Neck)\n' +
        '  Hannu ─── [ Ƙirji (Chest) / Zuciya / Ciki (Belly) ] ─── Hannu\n' +
        ' (Yatsu)                   │                           (Farce)\n' +
        '                      /         \\\n' +
        '                Ƙafa (Leg)    Ƙafa (Leg)\n' +
        '                 (Gwiwa: Knee  →  Ƙafafu pl.)',
      description: 'Clean anatomy guide highlighting hooked ƙ words and gender awareness.',
    },
    workedExamples: [
      {
        problem: 'Translate into accurate Hausa: "My leg hurts, and my head also hurts."',
        steps: [
          '"My leg" (ƙafa = fem.) → ƙafata; hurts → tana ciwo.',
          '"and my head" (kai = masc.) → kaina kuma; hurts → yana ciwo.',
          'Combine cleanly: "Ƙafata tana ciwo, kuma kaina yana ciwo."',
        ],
        answer: 'Ƙafata tana ciwo, kuma kaina yana ciwo.',
      },
      {
        problem: 'Give the Hausa plurals of: (a) Ido, (b) Kunne, (c) Ƙafa.',
        steps: [
          '(a) Ido → Idanu.',
          '(b) Kunne → Kunnuwa.',
          '(c) Ƙafa → Ƙafafu.',
        ],
        answer: '(a) Idanu, (b) Kunnuwa, (c) Ƙafafu.',
      },
    ],
    keyPoints: [
      'Kai (head), ido (eye), kunne (ear), hanci (nose), baki (mouth), haƙori (tooth), harshe (tongue).',
      'Hannu (hand/arm, masc.) vs Ƙafa (foot/leg, fem.).',
      'Zuciya (heart), ciki (stomach), ƙirji (chest), jini (blood), ƙashi (bone).',
      'Use "hannun dama" (right hand) politely for eating and greetings.',
      'Report pain cleanly: "[Masc]-na yana ciwo" or "[Fem]-ta tana ciwo".',
    ],
    topicSummary:
      'Knowing Hausa body-part nouns, their exact hooked spellings, plurals, and gender links supports healthy communication and idiomatic understanding.',
    practiceQuestions: [
      { question: 'What is "eye" in Hausa (and its plural)?', options: ['Kunne / kunnuwa', 'Ido / idanu', 'Hanci / hantuna', 'Baki / bakuna'], answer: 'Ido / idanu', explanation: 'Ido = eye; idanu = eyes.' },
      { question: 'Which Hausa body part is Feminine and requires hooked ƙ?', options: ['Kai', 'Hannu', 'Ƙafa (leg/foot)', 'Hanci'], answer: 'Ƙafa (leg/foot)', explanation: 'Ƙafa ends in -a (feminine) and spells hooked ƙ.' },
      { question: 'Translate "Hannun dama".', options: ['Left foot', 'Right hand', 'Big head', 'Heart'], answer: 'Right hand', explanation: 'Hannu = hand; dama = right.' },
      { question: 'How do you tell a nurse "My stomach hurts"?', options: ['Kaina yana ciwo', 'Cikina yana ciwo', 'Idona yana ciwo', 'Hannuna yana ciwo'], answer: 'Cikina yana ciwo', explanation: 'Ciki = stomach/belly.' },
      { question: 'What does "Haƙori" mean?', options: ['Tongue', 'Tooth', 'Hair', 'Knee'], answer: 'Tooth', explanation: 'Haƙori = tooth (plural: haƙora).' },
      { question: 'Which idiom literally means "knee strength" (meaning courage/encouragement)?', options: ['Baki ɗaya', 'Ƙarfin gwiwa', 'Tsaftar jiki', 'Farar zuciya'], answer: 'Ƙarfin gwiwa', explanation: 'Ƙarfin gwiwa encourages others to stay strong and hopeful.' },
    ],
  },
  {
    id: 'ng-hausa-t1-s8',
    levelId: 'sss',
    subjectId: 'ng-hausa',
    term: 'First Term',
    order: 8,
    title: 'Kwanakin Mako da Watanni (Days & Months)',
    summary:
      'Seven Hausa days of the week ("Kwanakin Mako": Lahadi–Asabar), twelve Gregorian/Hijri-adapted months ("Watannin Shekara": Janairu–Disamba), time words (yau, jiya, gobe), and writing full Hausa dates.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Planning a weekend trip, setting exam timetables, or dating an official Hausa letter ("Wasiƙa") starts with Kwanakin Mako da Watanni! Notice how Hausa week days (Lahadi through Asabar) echo peaceful historic trade connections across West and North Africa—making them rhythmic and unforgettable!',
    definitions: [
      { term: 'Kwanakin Mako (Days of the Week)', meaning: 'The seven days in Standard Hausa: Lahadi (Sun), Litinin (Mon), Talata (Tue), Laraba (Wed), Alhamis (Thu), Juma’a (Fri), Asabar (Sat).' },
      { term: 'Mako / Sati (Week)', meaning: 'Seven-day period used for school timetables, markets, and weekly schedules.' },
      { term: 'Watannin Shekara (Months of the Year)', meaning: 'Twelve standardized Hausa calendar months: Janairu, Fabrairu, Maris, Afrilu, Mayu, Yuni, Yuli, Agusta, Satumba, Oktoba, Nuwamba, Disamba.' },
      { term: 'Kalmomin Lokaci (Time Anchors)', meaning: 'Essential time words: Jiya (yesterday), Yau (today), Gobe (tomorrow), Jibi (day after tomorrow), Shekara (year).' },
      { term: 'Kwanan Wata (Calendar Date)', meaning: 'Written date format: "Ranar [Day], [Number] ga watan [Month], [Year]"—e.g., "Ranar Litinin, 12 ga watan Maris, 2026".' },
    ],
    formulas: [
      { label: '7-Day Hausa Week Order', expression: 'Lahadi (Sun) → Litinin (Mon) → Talata (Tue) → Laraba (Wed) → Alhamis (Thu) → Juma’a (Fri) → Asabar (Sat)', notes: 'Wait: Notice "Alhamis" (Thu) & "Juma’a" (Fri) & "Laraba" (Wed) match classic rhythmic weekday sounds!' },
      { label: 'Standard Hausa Date Format', expression: 'Ranar + [Day Name] + , + [Day Number] + ga watan + [Month Name] + , + [Year]', notes: 'Example: Ranar Juma’a, 15 ga watan Mayu, 2026 (Friday, 15th May, 2026)!' },
    ],
    sections: [
      {
        heading: 'Seven Days of the Week and Daily Time Expressions',
        paragraphs: [
          'Recite all seven days smoothly: Lahadi (Sunday), Litinin (Monday), Talata (Tuesday), Laraba (Wednesday), Alhamis (Thursday), Juma’a (Friday), and Asabar (Saturday). Notice Sunday ("Lahadi") opens the school/traditional sequence before Monday ("Litinin"), while Friday ("Juma’a") marks noon congregational prayers and community gathering!',
          'Pair days effortlessly with time anchors: "Yau Laraba ce" (Today is Wednesday—note ALL days ending in -a/-i? Wait: day names like Talata/Laraba/Lahadi are Feminine in Hausa, taking "ce"!), "Jiya Talata ce" (Yesterday was Tuesday), "Gobe Alhamis ce" (Tomorrow is Thursday!).',
        ],
      },
      {
        heading: 'Twelve Months of the Year and Writing Authentic Dates',
        paragraphs: [
          'Standard Hausa adapts the twelve solar months cleanly using native Hausa phonology (no P, Q, V, X!): Janairu, Fabrairu, Maris, Afrilu, Mayu, Yuni, Yuli, Agusta, Satumba, Oktoba, Nuwamba, Disamba. (Students also encounter Hijri lunar months like Muharram and Ramadan in cultural/religious calendars!).',
          'Watch carefully how "Afrilu" (April) replaces "p" with "f", and "Nuwamba" (November) replaces "v" with "w"—proving how Boko spelling rules reshape every word cleanly!',
        ],
      },
    ],
    typesList: [
      { name: 'Kwanakin Mako (7 Days)', description: 'Lahadi through Asabar organizing school and market schedules.', example: 'Ranar Juma’a / Ranar Asabar.' },
      { name: 'Watannin Bature (12 Months)', description: 'Janairu through Disamba adapted without P, Q, V, X.', example: 'Afrilu (April), Nuwamba (November).' },
      { name: 'Lokutan Rana (Times of Day)', description: 'Safe (morning), Rana/Tsakar rana (noon), Yamma (evening), Dare (night).', example: 'Da safe (in the morning).' },
    ],
    characteristics: [
      'Days of the week generally behave grammatically as Feminine ("Yau Litinin ce").',
      'Clean phonetic adaptation: April → Afrilu, November → Nuwamba.',
      'Uses connector phrase "ga watan..." ("of the month of...") between day number and month.',
      'Supports both civic 12-month calendar and cultural lunar festivals seamlessly.',
    ],
    advantages: [
      'Easy for Nigerian students to pronounce and spell reliably in exams.',
      'Writing full Hausa dates on letters ("Wasiƙa") earns quick layout credit.',
      'Reinforces native Boko sound laws (f instead of p, w instead of v).',
    ],
    disadvantages: [
      'Learners occasionally slip English "April / November" spelling instead of Hausa "Afrilu / Nuwamba".',
      'Forgetting glottal apostrophe inside "Juma’a" drops spelling precision.',
      'Mixing up "Jiya" (yesterday) and "Jibi" (day after tomorrow) causes time mix-ups.',
    ],
    table: {
      title: 'Hausa Days of the Week & Key Months',
      headers: ['English', 'Hausa Day / Month', 'Spelling Cue', 'Sample Sentence'],
      rows: [
        ['Sunday / Monday', 'Lahadi / Litinin', 'Both Feminine ("ce")', 'Yau Lahadi ce.'],
        ['Wednesday / Thursday', 'Laraba / Alhamis', 'Wed = Laraba; Thu = Alhamis', 'Gobe Alhamis ce.'],
        ['Friday / Saturday', 'Juma’a / Asabar', 'Apostrophe in Juma’a', 'Ranar Asabar babbar kasuwa ce.'],
        ['April / November', 'Afrilu / Nuwamba', 'Uses F and W (no P/V!)', '10 ga watan Afrilu / Nuwamba.'],
        ['Today / Tomorrow / Yesterday', 'Yau / Gobe / Jiya', 'Distinguish Jiya vs Jibi!', 'Jiya mun je makaranta.'],
      ],
    },
    diagram: {
      title: 'Three-Day Sliding Time Window',
      ascii:
        '  [ JIYA (Yesterday) ]  ◀──  [ YAU (Today) ]  ──▶  [ GOBE (Tomorrow) ]  ──▶  [ JIBI (+2 Days) ]\n' +
        '    (e.g. Talata)             (e.g. Laraba)          (e.g. Alhamis)           (e.g. Juma’a)',
      description: 'Sliding day anchors relative to today ("Yau") in Hausa conversation.',
    },
    workedExamples: [
      {
        problem: 'If today ("Yau") is Talata (Tuesday), state in Hausa what day was Jiya and what day is Jibi (+2 days).',
        steps: [
          'Jiya (yesterday, 1 day before Talata) = Litinin (Monday).',
          'Jibi (day after tomorrow, 2 days after Talata) = Alhamis (Thursday).',
        ],
        answer: 'Jiya Litinin ce; Jibi Alhamis ce.',
      },
      {
        problem: 'Write "Friday, 1st October, 2026" in proper Standard Hausa date format.',
        steps: [
          'Friday = Ranar Juma’a.',
          '1st of October = 1 ga watan Oktoba.',
          'Combine cleanly with year: Ranar Juma’a, 1 ga watan Oktoba, 2026.',
        ],
        answer: 'Ranar Juma’a, 1 ga watan Oktoba, 2026.',
      },
    ],
    keyPoints: [
      'Days: Lahadi, Litinin, Talata, Laraba, Alhamis, Juma’a, Asabar.',
      'Months: Janairu, Fabrairu, Maris, Afrilu, Mayu, Yuni, Yuli, Agusta, Satumba, Oktoba, Nuwamba, Disamba.',
      'Jiya = yesterday, Yau = today, Gobe = tomorrow, Jibi = day after tomorrow.',
      'Spell Afrilu (with F) and Nuwamba (with W) cleanly—no P or V!',
      'Use "ga watan" when writing dates ("15 ga watan Mayu").',
    ],
    topicSummary:
      'Hausa days (Lahadi–Asabar), adapted months (Janairu–Disamba), and time anchors (jiya, yau, gobe, jibi) make scheduling and formal letter dating clear and consistent.',
    practiceQuestions: [
      { question: 'Which Hausa day corresponds to Wednesday?', options: ['Talata', 'Laraba', 'Alhamis', 'Asabar'], answer: 'Laraba', explanation: 'Talata = Tue, Laraba = Wed, Alhamis = Thu.' },
      { question: 'What is the correct Hausa spelling of "April"?', options: ['Aprilu', 'Afrilu', 'Apirilu', 'Abrilu'], answer: 'Afrilu', explanation: 'Hausa replaces English "p" cleanly with "f" → Afrilu.' },
      { question: 'Which word means "the day after tomorrow"?', options: ['Jiya', 'Yau', 'Gobe', 'Jibi'], answer: 'Jibi', explanation: 'Jiya = yesterday, Gobe = tomorrow, Jibi = day after tomorrow.' },
      { question: 'If Yau is Juma’a (Friday), what day is Gobe?', options: ['Alhamis', 'Asabar', 'Lahadi', 'Litinin'], answer: 'Asabar', explanation: 'Asabar (Saturday) follows Juma’a (Friday).' },
      { question: 'Which month is "Nuwamba"?', options: ['September', 'October', 'November', 'December'], answer: 'November', explanation: 'Nuwamba replaces "v" with "w" for November.' },
      { question: 'Which connector joins day number to month name in a date ("10 ___ Maris")?', options: ['da watan', 'ga watan', 'na watan', 'ba watan'], answer: 'ga watan', explanation: 'Hausa dates write "[Number] ga watan [Month]".' },
    ],
  },
];
