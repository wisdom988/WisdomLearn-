import type { ExtraSubjectTopic } from '../../types';

export const IGBO_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-igbo-1',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'First Term',
    order: 1,
    title: 'Abiidii Igbo (36 Letters & Vowels)',
    summary:
      'Complete 36-letter Onwu Igbo orthography (A–Z including 8 vowels divided into Árà/Light and Árụ̀/Heavy harmony groups plus 9 consonant digraphs ch, gb, gh, gw, kp, kw, nw, ny, sh).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Ever wondered why Igbo learners smile effortlessly once they grasp ONE magic harmony rule? Unlike erratic English spelling, the 36-letter Abịịdị Igbo (Onwu Orthography of 1961) matches every crisp consonant, double-consonant digraph, and vowel pair—splitting all 8 vowels neatly into two musical families that NEVER clash inside simple Igbo roots!',
    definitions: [
      { term: 'Abịịdị Igbo (36 Official Letters)', meaning: 'The standardized Onwu alphabet: a b ch d e f g gb gh gw h i ị j k kp kw l m n ṅ nw ny o ọ p r s sh t u ụ v w y z.' },
      { term: 'Ụdaume (8 Igbo Vowels)', meaning: 'Four light/dotted vowels (a, ị, ọ, ụ) and four heavy/undotted vowels (e, i, o, u), omitting C, Q, X.' },
      { term: 'Mgbochiume (28 Consonants & 9 Digraphs)', meaning: 'Nineteen single consonants plus nine double-letter consonant sounds (ch, gb, gh, gw, kp, kw, nw, ny, sh) counted as single alphabet letters!' },
      { term: 'Ndakorịta Ụdaume (Vowel Harmony)', meaning: 'Golden rule whereby native Igbo roots select vowels solely from EITHER the Heavy group (e, i, o, u) OR the Light group (a, ị, ọ, ụ)—rarely mixing both!' },
      { term: 'Kpọm / Ntụpọ (Sub-Dot Diacritics)', meaning: 'Sub-dots placed under ị, ọ, ụ (and over ṅ for "ng" sound) changing vowel openness and word meaning completely.' },
    ],
    formulas: [
      { label: 'Onwu Orthography Composition', expression: '8 Vowels (Ụdaume)  +  19 Single Consonants  +  9 Digraph Consonants  =  36 Letters!', notes: 'Wait: Note which English letters drop completely in Igbo: C alone (exists only inside CH), Q, and X! Meanwhile Ṅ carries a top dot!' },
      { label: 'Vowel Harmony Pairs (Ndakorịta)', expression: 'Group A (Heavy/Undotted): e, i, o, u   |   Group B (Light/Dotted): a, ị, ọ, ụ', notes: 'Compare "osisi" (tree — all Group A!) vs "ọkụkọ" (chicken — all Group B!) vs "isi" (head) vs "ịsị" (six/smell)!' },
    ],
    sections: [
      {
        heading: 'Eight Vowels Split by Harmony: Heavy vs Light Families',
        paragraphs: [
          'Pronouncing Igbo vowels cleanly depends on knowing two natural mouth positions: Heavy vowels (e, i, o, u — spoken with relaxed wider pharynx, e.g., "egwu" = dance, "obi" = heart, "ulò/ulo" wait "ụlọ" = house uses Light!) vs Light vowels (a, ị, ọ, ụ — spoken with retracted tongue, e.g., "aka" = hand, "ịnyịnya" = horse, "ọkụ" = fire).',
          'Because of Vowel Harmony ("Ndakorịta Ụdaume"), pronouns and verb prefixes automatically match the verb’s vowel group! Compare "Ọ na-eri nri" (He/She eats food — e/i Heavy!) vs "Ọ na-arụ ọrụ" (He/She does work — a/ụ/ọ Light!).',
        ],
      },
      {
        heading: 'The Nine Digraphs (Myiriụdaume) and Dotted Ṅ',
        paragraphs: [
          'Nine pairs count as ONE standalone consonant letter in Abịịdị Igbo: ch (chi = God/day), gb (igba = drum), gh (agha = war), gw (egwu = song), kp (akpa = bag), kw (akwụkwọ = book), nw (nwa = child), ny (anya = eye), and sh (ishi in dialects). Remember "ṅ" with an over-dot always sounds like "-ng-" in "ṅụọ" (drink)!',
          'Never skip the sub-dot on ị, ọ, ụ: "isi" = head, "ịsị" = six/say, "ozi" = message, "ọzọ" = another/gorilla!',
        ],
      },
    ],
    typesList: [
      { name: 'Ụdaume Mfe (Light Dotted Vowels)', description: 'a, ị, ọ, ụ — retract tongue root cleanly.', example: 'aka (hand), ọkụ (fire), ụlọ (house).' },
      { name: 'Ụdaume Arọ (Heavy Undotted Vowels)', description: 'e, i, o, u — wider throat resonance.', example: 'ego (money), isi (head), udo (peace).' },
      { name: 'Mgbochiume Mkpi (9 Digraphs)', description: 'ch, gb, gh, gw, kp, kw, nw, ny, sh acting as unified consonant phonemes.', example: 'akwụkwọ (book), nwoke (man), ụgbọ (vehicle).' },
    ],
    characteristics: [
      'Thirty-six letters total following the historic 1961 Onwu Committee standard.',
      'Vowel harmony ensures smooth rhythm inside words and verb prefixes ("e-/a-").',
      'Four distinct diacritic marks: three sub-dotted vowels (ị, ọ, ụ) and one over-dotted nasal (ṅ).',
      'Igbo native words NEVER end in raw consonants except syllabic nasals "m" (rarely inside stems like "mmiri").',
    ],
    advantages: [
      'Phonetic 1-to-1 spelling lets students read unfamiliar Igbo words aloud accurately once letters are known.',
      'Vowel harmony helps learners predict verb prefixes automatically ("o riri" vs "ọ rụrụ").',
      'Ended decades of competing pre-1961 missionary orthographies seamlessly.',
    ],
    disadvantages: [
      'Dropping dots on ị, ọ, ụ, ṅ creates severe reading ambiguity in text messages and exams.',
      'Double consonants like "kp" and "gb" require patient oral practice for non-native speakers.',
      'Standard keyboards require special Igbo IME or character shortcuts for sub-dots.',
    ],
    table: {
      title: 'Igbo Vowel Harmony & Digraph Reference Guide',
      headers: ['Category', 'Exact Letters', 'Sample Words', 'Common Pitfall to Avoid'],
      rows: [
        ['Heavy Vowels (Arọ)', 'e, i, o, u', 'eze (king), isi (head), udo (peace)', 'Never mix "i" + "ọ" in a single simple root'],
        ['Light Vowels (Mfe)', 'a, ị, ọ, ụ', 'aka (hand), ọkụ (fire), ụlọ (house)', 'Always dot ị, ọ, ụ clearly!'],
        ['Labio-Velar Digraphs', 'gb, kp, gw, kw', 'igba (drum), akpa (bag), akwụkwọ', 'Speak gb/kp as ONE blended burst'],
        ['Over-Dotted Nasal', 'ṅ (and m/n syllabics)', 'ṅụọ (drink!), aṅụ (bee)', 'Dot sits ABOVE ṅ, not below!'],
      ],
    },
    diagram: {
      title: 'Two-Bowl Igbo Vowel Harmony Filter',
      ascii:
        '   ┌─── HEAVY GROUP (Undotted) ───┐     ┌─── LIGHT GROUP (Dotted + A) ───┐\n' +
        '   │        e   i   o   u         │     │        a   ị   ọ   ụ            │\n' +
        '   │  Ex: o-si-si, e-ze, u-do     │     │  Ex: ọ-kụ-kọ, ụ-lọ, a-kị        │\n' +
        '   └──────────────────────────────┘     └─────────────────────────────────┘',
      description: 'Every pure simple Igbo root draws vowels from only ONE side of the harmony divide.',
    },
    workedExamples: [
      {
        problem: 'Group these four Igbo words by Vowel Harmony (Heavy vs Light): (a) egwu, (b) akwụkwọ, (c) mmiri, (d) ọkụkọ.',
        steps: [
          '(a) egwu contains e + u → Heavy group (e, i, o, u).',
          '(b) akwụkwọ contains a + ụ + ọ → Light group (a, ị, ọ, ụ).',
          '(c) mmiri contains i + i → Heavy group (e, i, o, u).',
          '(d) ọkụkọ contains ọ + ụ + ọ → Light group (a, ị, ọ, ụ).',
        ],
        answer: 'Heavy: egwu, mmiri  |  Light: akwụkwọ, ọkụkọ.',
      },
      {
        problem: 'Count how many official Abịịdị Igbo letters appear in the word "akwụkwọ" (count digraphs as 1 letter each!).',
        steps: [
          'Break "akwụkwọ" into official Abịịdị Igbo letters: a + kw + ụ + kw + ọ.',
          'Notice "kw" counts as ONE digraph consonant letter, NOT k + w separately!',
          'Total letters = 5 Abịịdị units.',
        ],
        answer: '5 Abịịdị letters: a – kw – ụ – kw – ọ.',
      },
    ],
    keyPoints: [
      'Abịịdị Igbo has 36 official letters: 8 vowels + 28 consonants (including 9 digraphs).',
      'Heavy vowels: e, i, o, u; Light vowels: a, ị, ọ, ụ.',
      'Vowel harmony ("Ndakorịta Ụdaume") keeps root vowels inside one group.',
      'Nine digraphs: ch, gb, gh, gw, kp, kw, nw, ny, sh.',
      'Always dot ị, ọ, ụ underneath and ṅ above.',
    ],
    topicSummary:
      'The 36-letter Onwu Abịịdị Igbo pairs 28 crisp consonants (including 9 digraphs) with 8 harmonious vowels for clean phonetic reading and spelling.',
    practiceQuestions: [
      { question: 'How many letters are in the official Abịịdị Igbo (Onwu Orthography)?', options: ['26', '32', '36', '40'], answer: '36', explanation: '36 letters = 8 vowels + 19 single consonants + 9 digraph consonants.' },
      { question: 'Which set lists ONLY Heavy (undotted) Igbo vowels?', options: ['a, e, i, o', 'e, i, o, u', 'a, ị, ọ, ụ', 'i, ị, u, ụ'], answer: 'e, i, o, u', explanation: 'Heavy vowels are e, i, o, u; Light vowels are a, ị, ọ, ụ.' },
      { question: 'Which consonant pair counts as ONE digraph letter in Igbo?', options: ['bl', 'st', 'kp', 'tr'], answer: 'kp', explanation: 'kp is one of the 9 official Igbo digraph consonants.' },
      { question: 'Which word correctly obeys Light Vowel Harmony?', options: ['ọlịsị', 'ụlọ', 'ọbụe', 'ekị'], answer: 'ụlọ', explanation: 'ụlọ (house) uses only ụ and ọ from the Light group.' },
      { question: 'Where is the diacritic dot placed on the Igbo nasal letter "ṅ" (as in ṅụọ)?', options: ['Underneath', 'Above', 'To the right', 'Inside'], answer: 'Above', explanation: 'ṅ takes an over-dot, whereas ị, ọ, ụ take sub-dots underneath.' },
      { question: 'Which single English alphabet letter does NOT appear alone in standard Igbo?', options: ['M', 'V', 'Q', 'Z'], answer: 'Q', explanation: 'Q and X (and standalone C outside "ch") are absent from Abịịdị Igbo.' },
    ],
  },
  {
    id: 'ng-igbo-t1-s2',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'First Term',
    order: 2,
    title: 'Ekele Ndi Igbo (Greetings & Politeness)',
    summary:
      'Igbo greetings across time of day ("Ụtụtụ ọma", "Ehihie ọma", "Mgbede ọma"), work/travel ("Jisie ike", "Ije ọma"), respect for titled elders ("Nna anyị / Nne anyị"), and cultural warmth.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Walk down an Enugu street or enter a grandmother’s compound in Awka, and warm greetings immediately build friendship before any conversation starts! In Igbo culture, polite greeting ("Ekele") shows upbringing, wishes good health ("ndụ"), and honours community harmony.',
    definitions: [
      { term: 'Ekele (Greeting)', meaning: 'Respectful verbal and non-verbal salutation exchanged upon meeting, parting, working, travelling, or celebrating.' },
      { term: 'Ụtụtụ Ọma / Ị bọọla chi?', meaning: 'Morning greeting asking warmly whether someone woke up safely into the new dawn ("Have you broken day well?").' },
      { term: 'Nnọọ / Daalụ (Welcome / Well Done)', meaning: 'Classic hospitality greeting welcoming guests ("Nnọọ!") and appreciating effort or kindness ("Daalụ / Imela!").' },
      { term: 'Jisie Ike (Well Done at Work)', meaning: 'Encouraging salutation spoken to farmers, traders, mechanics, or students working hard ("Hold strength!").' },
      { term: 'Ka Chi Fọ / Ka Emesịa', meaning: 'Graceful parting blessings ("Until dawn / Goodnight" and "See you later / Goodbye").' },
    ],
    formulas: [
      { label: 'Time-of-Day Greeting Cycle', expression: 'Morning: Ụtụtụ ọma / Ị bọọla chi?  →  Noon: Ehihie ọma  →  Evening: Mgbede ọma  →  Night: Ka chi fọ', notes: 'Wait: Reply warmly with "Ọ dị mma, daalụ!" or "Chi abọọla nke ọma!"' },
      { label: 'Guest Hospitality Formula', expression: 'Host: "Nnọọ, biko bata!"  →  Guest: "Daalụ, ụlọ ọ dị mma?"  →  Parting: "Ije ọma!"', notes: 'Traditional Igbo hosts pair "Nnọọ" with water or kola nut ("Ọjị") cleanly!' },
    ],
    sections: [
      {
        heading: 'Morning, Afternoon, Evening, and Everyday Courtesy',
        paragraphs: [
          'Traditional Igbo morning greetings celebrate survival through the night: "Ị bọọla chi?" (singular) or "Unu abọọla chi?" (plural—also respectful!), answered happily with "Ee, anyị abọọla, kedu maka gị?" Modern school usage also embraces "Ụtụtụ ọma" (Good morning), "Ehihie ọma" (Good afternoon), and "Mgbede ọma" (Good evening).',
          'Showing respect to elders uses warm kinship titles: "Nna anyị" (respected elder man), "Nne anyị" (respected elder woman), "Deede / Daada", or "Nze / Igwe" for titled chiefs—accompanied by slight bow, clean right hand (never left hand!), or handshake.',
        ],
      },
      {
        heading: 'Situational Greetings: Work, Travel, Sorrow, and Celebrations',
        paragraphs: [
          'Igbo assigns special greetings to life moments: when someone works tirelessly, say "Jisie ike!" or "Daalụ ọrụ!"; when someone travels, wish "Ije ọma!" (Safe journey!) and welcome returnees with "Nnọọ / Ndeewo!"; when someone returns from sickness, say "Ndo!" (Sorry/take courage); at joyous births or feasts, celebrate "Ekele m unu / Omenala ọma!".',
          'Two golden words carry you everywhere politely: "Biko" (Please) and "Daalụ / Imela" (Thank you).',
        ],
      },
    ],
    typesList: [
      { name: 'Ekele Oge (Time Greetings)', description: 'Morning, afternoon, evening, and bedtime blessings.', example: 'Ị bọọla chi? / Ka chi fọ.' },
      { name: 'Ekele Ọrụ & Njem (Work & Travel)', description: 'Encouraging workers and blessing travellers.', example: 'Jisie ike! / Ije ọma!' },
      { name: 'Ekele Ọmụmụ & Ọnwụ (Life Events)', description: 'Sharing joy at births/weddings and sympathy in grief.', example: 'Ndo! (Sympathy) / Ọ dị mma! (Joy).' },
    ],
    characteristics: [
      'Younger individuals always initiate greetings cheerfully before speaking first.',
      'Plural pronoun "Unu" often elevates politeness when greeting elders or groups.',
      'Right-hand etiquette ("aka nri") applies strictly during handshakes and passing gifts.',
      'Sincere inquiry about family health ("Kedu maka ndị ụlọ?") follows the initial greeting.',
    ],
    advantages: [
      'Builds instant peace, friendliness, and mutual trust in markets and classrooms.',
      'Reinforces empathy during sickness ("Ndo!") and solidarity during hard work ("Jisie ike!").',
      'Preserves respectful communication between youths and community elders.',
    ],
    disadvantages: [
      'Rushing past neighbours silently without greeting is judged sharply as pride or bad manners.',
      'Using bare "gị" casually or stretching the left hand can offend traditional elders.',
      'Direct translations from English sometimes ignore rich native idioms like "Ị bọọla chi?".',
    ],
    table: {
      title: 'Essential Igbo Greetings & Polite Responses',
      headers: ['Occasion', 'Greeting (Igbo)', 'Polite Response', 'English Meaning'],
      rows: [
        ['Meeting Anyone', 'Kedu? / Ị mere aṅaa?', 'Ọ dị mma, daalụ.', 'How are you? / I am fine, thank you.'],
        ['Early Morning', 'Ị bọọla chi? / Ụtụtụ ọma', 'Ee, chi abọọla. Daalụ.', 'Have you woken well? / Good morning.'],
        ['Welcoming a Visitor', 'Nnọọ! Biko bata.', 'Daalụ nke ukwuu.', 'Welcome! Please come in.'],
        ['Someone Working', 'Jisie ike! / Daalụ ọrụ!', 'Daalụ, nwanne m.', 'Keep up the hard work!'],
        ['Safe Journey', 'Ije ọma! / Laa n’udo.', 'Isee / Daalụ!', 'Safe trip! / Go in peace.'],
      ],
    },
    diagram: {
      title: 'Three-Step Igbo Greeting Etiquette',
      ascii:
        '  1. Initiative (Younger greets first + Smile/Slight Bow)\n' +
        '          │\n' +
        '  2. Salutation ("Ụtụtụ ọma / Nna anyị, ị bọọla chi?")\n' +
        '          │\n' +
        '  3. Family Check & Thanks ("Kedu maka ezinaụlọ? — Daalụ!")',
      description: 'Graceful sequence marking polite Igbo social interaction.',
    },
    workedExamples: [
      {
        problem: 'How should Chinedu greet his neighbour sweeping her compound early in the morning and thank her for directions?',
        steps: [
          'Greet first with morning respect: "Nne anyị, ụtụtụ ọma! Ị bọọla chi?"',
          'Appreciate her sweeping effort: "Jisie ike!"',
          'Thank her politely for directions: "Daalụ / Imela nke ukwuu!"',
        ],
        answer: '"Nne anyị, ụtụtụ ọma! Ị bọọla chi? Jisie ike!" followed by "Imela nke ukwuu!"',
      },
      {
        problem: 'Distinguish between "Ndo" and "Nnọọ" in real-life conversation.',
        steps: [
          '"Nnọọ" warmly welcomes an arriving visitor ("Welcome!").',
          '"Ndo" offers gentle sympathy to someone hurt, sick, or facing difficulty ("Sorry / Take heart!").',
        ],
        answer: 'Nnọọ = Welcome to a guest; Ndo = Sympathy/Sorry to someone hurting.',
      },
    ],
    keyPoints: [
      'Ụtụtụ ọma / Ị bọọla chi (morning), Ehihie ọma (afternoon), Mgbede ọma (evening), Ka chi fọ (goodnight).',
      'Kedu? means "How are you?" and answers with "Ọ dị mma" (It is fine).',
      'Use "Biko" (Please) and "Daalụ / Imela" (Thank you) generously.',
      'Jisie ike encourages workers; Ije ọma blesses travellers; Ndo comforts the hurting.',
      'Always use your right hand ("aka nri") for handshakes and gifts.',
    ],
    topicSummary:
      'Igbo greetings convey warmth, time awareness, compassion, and respect—from dawn’s "Ị bọọla chi?" to work-time "Jisie ike!" and parting "Ije ọma!".',
    practiceQuestions: [
      { question: 'How do you say "Good morning" or "Have you woken well?" in Igbo?', options: ['Mgbede ọma', 'Ka chi fọ', 'Ị bọọla chi? / Ụtụtụ ọma', 'Ije ọma'], answer: 'Ị bọọla chi? / Ụtụtụ ọma', explanation: 'Morning greetings ask about waking into the new day safely.' },
      { question: 'Which word means "Please" in Igbo?', options: ['Daalụ', 'Biko', 'Nnọọ', 'Ndo'], answer: 'Biko', explanation: 'Biko politely requests help or permission.' },
      { question: 'What should you say to someone carrying heavy yam tubers on a farm?', options: ['Jisie ike!', 'Ka chi fọ!', 'Ọ dị njọ!', 'Ije ọma!'], answer: 'Jisie ike!', explanation: 'Jisie ike encourages diligent workers.' },
      { question: 'Which greeting expresses sympathy when a friend falls down?', options: ['Nnọọ!', 'Ndo!', 'Imela!', 'Kedu?'], answer: 'Ndo!', explanation: 'Ndo offers compassion and comfort.' },
      { question: 'Translate "Ọ dị mma, daalụ."', options: ['Where are you going?', 'It is fine, thank you.', 'Goodnight, sir.', 'Come inside quickly.'], answer: 'It is fine, thank you.', explanation: 'Standard polite reply to "Kedu?".' },
      { question: 'Which hand must be used when greeting elders or handing over water?', options: ['Left hand', 'Right hand (Aka nri)', 'Either foot', 'Back of hand'], answer: 'Right hand (Aka nri)', explanation: 'Right-hand etiquette ("aka nri") shows deep respect.' },
    ],
  },
  {
    id: 'ng-igbo-t1-s3',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'First Term',
    order: 3,
    title: 'Onuogugu Igbo (Numbers 1–100+)',
    summary:
      'Modern base-10 Standard Igbo counting from Otu (1) to Narị (100), Puku (1,000), and Nde (Million)—plus compounds like iri abụọ na ise (25) and ordinal numbers.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Counting money, telling exam scores, or buying mangoes in Aba market becomes effortless once you learn the clean logic of Modern Standard Igbo numbers (Ọnụọgụgụ)! Unlike the tricky old base-20 cowrie system, Standard Igbo follows pure tens ("iri") + connector "na" + unit—making 1 to 1,000,000 surprisingly easy to build!',
    definitions: [
      { term: 'Ọnụọgụgụ (Counting / Numerals)', meaning: 'Standardized Igbo number words used in schools, commerce, clocks, and banking.' },
      { term: 'Ọfụ / Otu (1) to Iri (10)', meaning: 'The ten foundational root digits: Otu, Abụọ, Atọ, Anọ, Ise, Isii, Asaa, Asatọ, Itoolu, Iri.' },
      { term: 'Iri (Tens Connector)', meaning: 'Base multiplier forming multiples of ten—Iri abụọ (20), Iri atọ (30)... linked cleanly via "na" (and) to single digits.' },
      { term: 'Narị (100) & Puku (1,000)', meaning: 'Modern standardized words replacing archaic 20s-based counting—Narị (100), Puku (1,000), Nde (1,000,000).' },
      { term: 'Ọnụọgụgụ Nke (Ordinals)', meaning: 'Position numbers formed cleanly with "nke" + number—nke mbụ (1st), nke abụọ (2nd), nke atọ (3rd).' },
    ],
    formulas: [
      { label: 'Two-Digit Number Builder (11–99)', expression: '[Iri (× Multiple 1–9)]  +  na  +  [Unit 1–9]', notes: 'Examples: 14 = Iri na anọ; 37 = Iri atọ na asaa; 89 = Iri asatọ na itoolu!' },
      { label: 'Large Scale Multipliers', expression: 'Narị (100) → Narị ise (500)  |  Puku (1,000) → Puku abụọ (2,000)  |  Nde (1,000,000) → Ijeri (1 Billion)', notes: 'Notice how cleanly multiplier follows the base word (Narị atọ = 300, Puku ise = 5,000)!' },
    ],
    sections: [
      {
        heading: 'Mastering Units 1–10 and Building 11–99 Smoothly',
        paragraphs: [
          'Memorize 1–10 rhythmically: 1 = Otu (or Ofu when counting objects like "ofu akwụkwọ"), 2 = Abụọ, 3 = Atọ, 4 = Anọ, 5 = Ise, 6 = Isii, 7 = Asaa, 8 = Asatọ, 9 = Itoolu (also Teghete in some areas), 10 = Iri. Zero = Efù / Nkịtị!',
          'From 11 upward, simply glue "na" (meaning "and"): 11 = Iri na otu, 15 = Iri na ise, 20 = Iri abụọ (two tens!), 26 = Iri abụọ na isii, 50 = Iri ise, 99 = Iri itoolu na itoolu.',
        ],
      },
      {
        heading: 'Hundreds (Narị), Thousands (Puku), and Ordinals',
        paragraphs: [
          'Notice older Igbo elders used "Ogu" (20) and "Nnu" (400 = 20 × 20), which still shows up in cultural ceremonies! However, modern WAEC/BECE Standard Igbo uses base-10: 100 = Narị (Narị otu), 200 = Narị abụọ, 1,000 = Puku (Puku otu), 1,000,000 = Nde.',
          'Ordinal rankings ("first, second, third") add "nke" cleanly: nke mbụ (1st — note "mbụ" replaces "otu" for 1st!), nke abụọ (2nd), nke anọ (4th), nke iri (10th). Notice numbers also follow nouns: "akwụkwọ atọ" = three books (except "otu akwụkwọ" = one book!).',
        ],
      },
    ],
    typesList: [
      { name: 'Ọnụọgụgụ Nkịtị (Cardinals)', description: 'Counting quantities 0, 1, 2, 10, 100, 1000.', example: 'ụmụaka ise (five children).' },
      { name: 'Ọnụọgụgụ Nke (Ordinals)', description: 'Stating rank or position using "nke".', example: 'nke mbụ (1st), nke isii (6th).' },
      { name: 'Ọnụọgụgụ Omenala (Traditional 20s)', description: 'Historic vigesimal units still heard in village rites.', example: 'Ogu (20), Ogu abụọ (40), Nnu (400).' },
    ],
    characteristics: [
      'Pure decimal (base-10) structure from 10 up through billions in Standard Igbo.',
      'Number 1 ("otu") sits BEFORE the noun ("otu nwa"), while 2+ sit AFTER ("ụmụ abụọ").',
      'First ordinal uses unique word "nke mbụ", then "nke" + regular cardinal afterward.',
      'Sub-dots on Abụọ, Atọ, Anọ, Asatọ must stay crisp to avoid spelling errors.',
    ],
    advantages: [
      'Base-10 multiplier logic makes numbers up to millions effortless to construct without memorizing dozens of irregular names.',
      'Eliminates confusion across different regional dialects in national WAEC exams.',
      'Works cleanly with Naira and Kobo pricing ("Naịra narị ise" = ₦500).',
    ],
    disadvantages: [
      'Students occasionally confuse Ogu-based older market words with modern Standard Narị/Puku.',
      'Forgetting that "Otu" precedes nouns while "Abụọ+" follow nouns causes word-order slips.',
      'Omitting sub-dots on atọ, anọ, or asatọ drops spelling accuracy marks.',
    ],
    table: {
      title: 'Standard Igbo Numerals Chart (1 to 1,000,000)',
      headers: ['Number', 'Standard Igbo', 'Breakdown / Formula', 'Ordinal (Rank)'],
      rows: [
        ['1', 'Otu (Ofu)', 'Base unit 1', 'Nke mbụ (1st)'],
        ['4', 'Anọ', 'Base unit 4 (dotted ọ)', 'Nke anọ (4th)'],
        ['8', 'Asatọ', 'Base unit 8 (dotted ọ)', 'Nke asatọ (8th)'],
        ['25', 'Iri abụọ na ise', '2 tens + 5', 'Nke iri abụọ na ise'],
        ['400', 'Narị anọ', '4 × 100 (Traditional: Nnu)', 'Nke narị anọ'],
        ['2,026', 'Puku abụọ na iri abụọ na isii', '2×1000 + 2×10 + 6', '—'],
      ],
    },
    diagram: {
      title: 'Base-10 Igbo Number Pyramid',
      ascii:
        '  NDE (1,000,000)  ──▶  Nde abụọ (2M)\n' +
        '    ▲\n' +
        '  PUKU (1,000)     ──▶  Puku ise (5,000)\n' +
        '    ▲\n' +
        '  NARỊ (100)       ──▶  Narị atọ (300)\n' +
        '    ▲\n' +
        '  IRI (10) + na + [Otu..Itoolu]',
      description: 'Clean multiplicative stack turning 10 root words into every modern Igbo number.',
    },
    workedExamples: [
      {
        problem: 'Write these numbers in Standard Igbo: (a) 48, (b) 315, (c) "second child".',
        steps: [
          '(a) 48 = 4 tens + 8 → Iri anọ na asatọ.',
          '(b) 315 = 3 hundreds + 1 ten + 5 → Narị atọ na iri na ise.',
          '(c) "second child": noun first ("nwa") + ordinal ("nke abụọ") → Nwa nke abụọ.',
        ],
        answer: '(a) Iri anọ na asatọ; (b) Narị atọ na iri na ise; (c) Nwa nke abụọ.',
      },
      {
        problem: 'Convert "Puku atọ na narị abụọ na iri isii na anọ" into digits.',
        steps: [
          'Puku atọ = 3,000.',
          'Narị abụọ = 200.',
          'Iri isii na anọ = 64.',
          'Add cleanly: 3,000 + 200 + 64 = 3,264.',
        ],
        answer: '3,264.',
      },
    ],
    keyPoints: [
      '1–10: Otu, Abụọ, Atọ, Anọ, Ise, Isii, Asaa, Asatọ, Itoolu, Iri.',
      'Join tens and units with "na": Iri atọ na abụọ = 32.',
      '100 = Narị; 1,000 = Puku; 1,000,000 = Nde.',
      'First is "Nke mbụ"; other ordinals use "Nke" + cardinal number.',
      '"Otu" precedes the noun ("otu oche"), whereas 2+ follow it ("oche ise").',
    ],
    topicSummary:
      'Modern Standard Igbo counting constructs every number logically using base-10 blocks—Iri (10), Narị (100), Puku (1,000), and Nde (1,000,000)—linked smoothly with "na".',
    practiceQuestions: [
      { question: 'What is "57" in Standard Igbo?', options: ['Iri asaa na ise', 'Iri ise na asaa', 'Narị ise na asaa', 'Iri anọ na itoolu'], answer: 'Iri ise na asaa', explanation: '5 tens (iri ise) + 7 (asaa) = 57.' },
      { question: 'Which word stands for 1,000 in Standard Igbo?', options: ['Narị', 'Ogu', 'Puku', 'Nde'], answer: 'Puku', explanation: 'Narị = 100; Puku = 1,000; Nde = 1,000,000.' },
      { question: 'How do you say "the first day" in Igbo?', options: ['Ụbọchị nke otu', 'Ụbọchị nke mbụ', 'Otu ụbọchị nke', 'Ụbọchị abụọ'], answer: 'Ụbọchị nke mbụ', explanation: 'The ordinal "first" uniquely uses "nke mbụ".' },
      { question: 'Convert "Narị isii na iri abụọ" into digits.', options: ['260', '620', '602', '126'], answer: '620', explanation: 'Narị isii (600) + iri abụọ (20) = 620.' },
      { question: 'Which phrase correctly translates "four books"?', options: ['anọ akwụkwọ', 'akwụkwọ anọ', 'nke anọ akwụkwọ', 'otu akwụkwọ'], answer: 'akwụkwọ anọ', explanation: 'Numbers 2 and above follow the noun they count.' },
      { question: 'What traditional unit equals 20 in older Igbo counting?', options: ['Ogu', 'Puku', 'Efù', 'Ise'], answer: 'Ogu', explanation: 'Ogu equals 20 in traditional vigesimal counting.' },
    ],
  },
  {
    id: 'ng-igbo-t1-s4',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'First Term',
    order: 4,
    title: 'Akara Udaolu (High, Low & Downstep)',
    summary:
      'Igbo tone marks ("Akara Ụdaolu")—Ụda Elu (High ´), Ụda Ala (Low `), and Nsụda (Downstep ˉ / unstressed mid-step)—plus classic minimal sets like ákwá/àkwá/ákwà/àkwà.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Believe it or not, ONE four-letter Igbo spelling—"akwa"—means FOUR totally unrelated everyday things: crying, cloth, egg, or bed/bridge! What keeps an Igbo speaker from pouring frying oil onto a bed when asking for eggs? Akara Ụdaolu (Tone Marks)—the musical High, Low, and Downstep pitches that distinguish every syllable!',
    definitions: [
      { term: 'Akara Ụdaolu (Tone Marks)', meaning: 'Pitch accents placed on Igbo vowels and syllabic nasals (m/n) to mark High, Low, or Downstep pronunciation.' },
      { term: 'Ụda Elu (High Tone ´)', meaning: 'Elevated sharp pitch marked with an acute accent—e.g., ákwá (cry).' },
      { term: 'Ụda Ala (Low Tone `)', meaning: 'Deep falling pitch marked with a grave accent—e.g., àlà (land), àkwà (bed/bridge).' },
      { term: 'Nsụda (Downstepped High Tone ˉ)', meaning: 'A slightly lowered high tone occurring right after another High tone (never at the start of a word or after a Low tone!), marked by macron (ˉ).' },
      { term: 'Myirịịda (Tonal Minimal Set)', meaning: 'Look-alike words sharing identical letters separated purely by tone—such as ákwá, ákwà, àkwá, àkwà.' },
    ],
    formulas: [
      { label: 'Classic "AKWA" 4-Way Tonal Split', expression: 'ákwá (High-High) = Cry  |  ákwà (High-Low) = Cloth  |  àkwá (Low-High) = Egg  |  àkwà (Low-Low) = Bed/Bridge', notes: 'Wait: Pronounce aloud: Do-Do (àkwà), Do-Mi (àkwá), Mi-Do (ákwà), Mi-Mi (ákwá)!' },
      { label: 'Downstep (Nsụda) Placement Rule', expression: 'Valid: High + Downstep (égo = e-gō, "money" / ụ́lọ̀? No: ígwē = sky/iron!)  |  INVALID: Word-initial Downstep!', notes: 'Wait: Remember Nsụda ONLY steps slightly down from an immediately preceding High tone—never lower than a Low tone!' },
    ],
    sections: [
      {
        heading: 'Three Pitch Movements in Standard Igbo Speech',
        paragraphs: [
          'Unlike Yoruba (which writes High ´ and Low ` while leaving Mid unmarked), Igbo tone marking uses High (´), Low (`), and Downstep (ˉ). In everyday newspapers, tones are sometimes omitted—yet WAEC, university texts, and dictionaries mark them whenever ambiguity threatens!',
          'Practice minimal sets with Green-style musical clarity: High = Mi, Low = Do. Compare "ísí" (head, High-High), "ísì" (smell, High-Low), "ìsì" (blindness, Low-Low), and "ị́sị́" (six—wait "ị́sị̀" = tell/say, "ìsì" = blind). Even body parts vs vegetables shift by one pitch!',
        ],
      },
      {
        heading: 'Other High-Yield Igbo Tonal Sets and Conventions',
        paragraphs: [
          'Learn these exam favourites too: "ọ́kụ́" (fire, High-High) vs "ọ̀kụ̀" (earthenware pot, Low-Low) vs "ọ́kụ̀" (fishing/wealth); "égbè" (gun) vs "égbé" (kite/hawk); "óké" (rat) vs "òkè" (share/portion); "ígwē" (sky/iron—High-Downstep) vs "ígwé" (crowd).',
          'Also note the two major Igbo tone-marking systems you may encounter in textbooks: the full Green & Igwe system (marking Low/Downstep while leaving High unmarked) vs the complete explicit system marking all syllables clearly for learners!',
        ],
      },
    ],
    typesList: [
      { name: 'Ụda Elu (High ´)', description: 'Crisp high voice pitch on vowels or syllabic nasals.', example: 'ákwá (crying), ísí (head).' },
      { name: 'Ụda Ala (Low `)', description: 'Deep low voice pitch dropping firmly downward.', example: 'àlà (land), àkwà (bed), ìmì (nose).' },
      { name: 'Nsụda (Downstep ˉ)', description: 'Moderate step-down occurring strictly after a High tone.', example: 'éwū (goat), ímē (inside), ígwē (sky/iron).' },
    ],
    characteristics: [
      'Both vowels AND syllabic nasals ("m̀", "ǹ") carry tones—e.g., "m̀mírí" (water) or "ǹdụ̀" (life).',
      'Downstep NEVER begins a word in isolation and NEVER follows a Low tone.',
      'Context sentences help clarify untoned print, while explicit tone marks guarantee zero ambiguity.',
      'Compound words frequently trigger tonal downstep or assimilation at word boundaries.',
    ],
    advantages: [
      'Distinguishes hundreds of essential everyday nouns, verbs, and body parts effortlessly.',
      'Improves accurate oral pronunciation and natural Igbo musical cadence.',
      'Directly boosts comprehension and grammar performance in WAEC/BECE.',
    ],
    disadvantages: [
      'Skipping tone marks in daily print slows beginners down when learning new vocabulary.',
      'Different older linguistics books mark tones under slightly varying conventions (all-marked vs High-unmarked).',
      'Typing macrons and acute/grave accents takes dedicated Igbo keyboard layouts.',
    ],
    table: {
      title: 'Essential Igbo Tonal Minimal Sets',
      headers: ['Word Spelling', 'High-High (´ ´)', 'High-Low (´ `)', 'Low-High (` ´)', 'Low-Low (` `)'],
      rows: [
        ['akwa', 'ákwá (cry)', 'ákwà (cloth)', 'àkwá (egg)', 'àkwà (bed / bridge)'],
        ['isi / ịsị', 'ísí (head)', 'ísì (smell/scent)', '—', 'ìsì (blindness)'],
        ['egbe', 'égbé (hawk/kite)', 'égbè (gun)', '—', '—'],
        ['oke / okè', 'óké (male/rat)', 'ókè (boundary)', '—', 'òkè (portion/share)'],
      ],
    },
    diagram: {
      title: 'Igbo Tone Pitch Contour Guide',
      ascii:
        '  High (´)     ──────────   ákwá (Cry)\n' +
        '  Downstep (ˉ) ──────       éwū  (Goat — drops one step below High!)\n' +
        '  Low (`)      ──           àkwà (Bed)',
      description: 'Relative pitch height showing High, Downstep, and Low syllable contours.',
    },
    workedExamples: [
      {
        problem: 'Translate this sentence using the exact tone marks: "Ákwá àkwá n’àkwà n’elu ákwà." (Wait: clarify natural meaning of each "akwa"!)',
        steps: [
          '1. ákwá (High-High) = cry.',
          '2. àkwá (Low-High) = egg.',
          '3. àkwà (Low-Low) = bed/bridge.',
          '4. ákwà (High-Low) = cloth.',
          'Match: "The sound/cry of cracking an egg on the cloth on the bed!"',
        ],
        answer: 'ákwá = cry; àkwá = egg; àkwà = bed; ákwà = cloth.',
      },
      {
        problem: 'Identify the tone pattern of "éwū" (goat) and state why "ū" is a Downstep rather than a Low tone.',
        steps: [
          'First syllable "é" is High (´).',
          'Second syllable "wū" drops only slightly below High—staying noticeably higher than a Low syllable like "à" in "àlà"!',
          'That moderate drop immediately after a High tone defines Nsụda (Downstep).',
        ],
        answer: 'High + Downstep (´ ˉ); "ū" sits slightly lower than High "é" without dropping all the way down to Low.',
      },
    ],
    keyPoints: [
      'Igbo uses three primary tones: Ụda Elu (High ´), Ụda Ala (Low `), and Nsụda (Downstep ˉ).',
      'Four classic "akwa" words: ákwá (cry), ákwà (cloth), àkwá (egg), àkwà (bed/bridge).',
      'Syllabic nasals m and n carry tone marks too (e.g., m̀mádụ̀).',
      'Downstep ONLY appears immediately after a High tone.',
      'Learn tone patterns alongside every new Igbo word from day one.',
    ],
    topicSummary:
      'Akara Ụdaolu (High, Low, and Downstep tone marks) separate identical spellings like akwa, isi, and egbe into crisp, unmistakable Igbo meanings.',
    practiceQuestions: [
      { question: 'Which tone pattern means "Egg"?', options: ['ákwá (High-High)', 'ákwà (High-Low)', 'àkwá (Low-High)', 'àkwà (Low-Low)'], answer: 'àkwá (Low-High)', explanation: 'àkwá (Low-High) = egg; ákwà = cloth; ákwá = cry; àkwà = bed.' },
      { question: 'What does "Nsụda" refer to in Igbo phonology?', options: ['Vowel harmony', 'Downstepped tone following a High tone', 'Silent consonant', 'Punctuation comma'], answer: 'Downstepped tone following a High tone', explanation: 'Nsụda steps moderately down right after a High pitch.' },
      { question: 'Translate "égbè" vs "égbé".', options: ['égbè = hawk; égbé = gun', 'égbè = gun; égbé = kite/hawk', 'Both mean eagle', 'Both mean bridge'], answer: 'égbè = gun; égbé = kite/hawk', explanation: 'High-Low égbè = gun; High-High égbé = hawk/kite.' },
      { question: 'Can a Downstep (Nsụda) appear at the very first syllable of an isolated Igbo word?', options: ['Yes, always', 'No, it only follows a High tone', 'Only on verbs', 'Only in numbers'], answer: 'No, it only follows a High tone', explanation: 'Nsụda exists strictly relative to a preceding High tone.' },
      { question: 'What does "ísì" (High-Low) mean compared to "ìsì" (Low-Low)?', options: ['ísì = blindness; ìsì = head', 'ísì = smell/scent; ìsì = blindness', 'Both mean six', 'Both mean ear'], answer: 'ísì = smell/scent; ìsì = blindness', explanation: 'ísí = head, ísì = smell/scent, ìsì = blindness.' },
      { question: 'Do syllabic nasals (m/n) carry tone marks in Igbo?', options: ['Never', 'Yes, they act as tone-bearing syllables', 'Only in English loanwords', 'Only at sentence ends'], answer: 'Yes, they act as tone-bearing syllables', explanation: 'For instance, "m" in "m̀mádụ̀" or "ǹdụ̀" carries its own pitch.' },
    ],
  },
  {
    id: 'ng-igbo-t1-s5',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'First Term',
    order: 5,
    title: 'Mkpọaha na Nnọchiaha (Nouns & Pronouns)',
    summary:
      'Igbo nouns ("Mkpọaha"—common, proper, abstract, concrete) and personal/possessive pronouns ("Nnọchiaha"—M/Mụ, Gị/Ị, Ya/Ọ, Anyị, Unu, Ha), vowel-harmony pronoun selection, and plural marker "Ndị / Ụmụ".',
    readMinutes: 16,
    notes: [],
    introduction:
      'Want to build crystal-clear Igbo sentences immediately? Start with Mkpọaha (Nouns—naming people, markets, and virtues) and Nnọchiaha (Pronouns—choosing cleanly between "O" vs "Ọ" and "I" vs "Ị" by Vowel Harmony!). Notice something amazing too: Igbo doesn’t waste time splitting "he" vs "she"—ONE pronoun handles both seamlessly!',
    definitions: [
      { term: 'Mkpọaha (Noun)', meaning: 'Naming word for persons ("Ngozi"), places ("Enugu"), animals ("ewu"), objects ("oche"), or ideas ("ịhụnanya" = love).' },
      { term: 'Nnọchiaha (Pronoun)', meaning: 'Word replacing a noun cleanly—such as M/Mụ (I), Gị/I/Ị (You sg.), Ya/O/Ọ (He/She/It), Anyị (We), Unu (You pl.), Ha (They).' },
      { term: 'Nnọchiaha Mfụrụ (Subject Clitic Pronouns)', meaning: 'Short vowel/nasal subject forms paired with verbs: m/mụ, i/ị, o/ọ—governed strictly by Vowel Harmony!' },
      { term: 'Nnọchiaha Nwe (Possessive Pronouns)', meaning: 'Possessive forms placed AFTER the noun: akwụkwọ m (my book), ụlọ gị (your house), ego ha (their money).' },
      { term: 'Nke / Ndị / Ụmụ (Plural Words)', meaning: 'Igbo nouns don’t add "-s"; plural human groups use "Ndị" (people) or "Ụmụ" (children/offspring), or numerals after the noun!' },
    ],
    formulas: [
      { label: 'Complete Subject Pronoun Chart', expression: '1s: M / Mụ (I)  |  2s: I / Ị (You)  |  3s: O / Ọ (He/She/It)   ||   1p: Anyị (We)  |  2p: Unu (You pl.)  |  3p: Ha (They)', notes: 'Notice ONLY 2nd/3rd singular split by harmony: Heavy verb → I / O ("O riri"); Light verb → Ị / Ọ ("Ọ biala")!' },
      { label: 'Possessive Word Order Rule', expression: '[Noun]  +  [Possessive Pronoun]   →   Nne m (My mother), Nna ya (His/her father), Obodo anyị (Our town)', notes: 'NEVER write "m nne"—the possessed noun ALWAYS comes BEFORE "m, gị, ya, anyị, unu, ha"!' },
    ],
    sections: [
      {
        heading: 'How Igbo Nouns Work Without Gender or "-s" Plurals',
        paragraphs: [
          'Good news for learners: Igbo nouns never change endings for masculine vs feminine or singular vs plural! "Eze" can mean king; "akwụkwọ" means book OR books depending on context or words beside it ("akwụkwọ abụọ" = two books, "ọtụtụ akwụkwọ" = many books).',
          'For human groups, place "Ndị" (people/folks) or "Ụmụ" (children/youths) in front: "nwoke" (man) → "ndị ikom / ndị nwoke" (men); "nkuzi" (teacher) → "ndị nkuzi" (teachers); "akwụkwọ" → "ụmụ akwụkwọ" (students!).',
        ],
      },
      {
        heading: 'Selecting "I/O" vs "Ị/Ọ" by Harmony and Using Emphatic Forms',
        paragraphs: [
          'Watch Vowel Harmony decide subject pronouns smoothly: Before Heavy-vowel verbs ("ri" eat, "si" cook, "je" go), use I / O ("O riri nri" = He/she ate food). Before Light-vowel verbs ("ba" enter, "zụ" buy, "gụ" read), use Ị / Ọ ("Ọ gụrụ akwụkwọ" = He/she studied).',
          'Emphatic/standalone forms—"Mụ" (I), "Gị" (You), "Ya" (He/She/It)—stand after verbs as objects ("Ọ hụrụ m / gị / ya") or after nouns to show possession ("ụgbọala ha" = their car).',
        ],
      },
    ],
    typesList: [
      { name: 'Mkpọaha Aka (Proper Nouns)', description: 'Specific capitalized names of people, towns, rivers, and Igbo days.', example: 'Chukwuemeka, Owerri, Orimiri Niger, Eke.' },
      { name: 'Mkpọaha Nkịtị & Nzụkọ (Common/Abstract)', description: 'Everyday objects and invisible qualities/virtues.', example: 'oche (chair), akwụkwọ (book), udo (peace), eziokwu (truth).' },
      { name: 'Nnọchiaha (All 6 Persons)', description: 'Pronouns showing speaker, listener, and others.', example: 'Mụ, Gị/Ị, Ya/Ọ, Anyị, Unu, Ha.' },
    ],
    characteristics: [
      'Gender-neutral third-person pronoun: "O/Ọ/Ya" covers he, she, AND it cleanly.',
      'Possessive pronouns always sit AFTER the noun ("ụlọ m", "nwanne ya").',
      'Group human plurals use "Ndị" ("ndị ọrụ" = workers) or "Ụmụ" ("ụmụaka" = children).',
      'Wait: Check the exception for "m" (my/me) — "M" stands immediately after nouns/verbs without extra vowels ("aha m" = my name).',
    ],
    advantages: [
      'No irregular "-s / -es / -ies" noun plural tables to memorize.',
      'Gender-neutral "O/Ọ/Ya" simplifies storytelling and daily speech.',
      'Harmony-linked pronouns reinforce pronunciation naturally.',
    ],
    disadvantages: [
      'Listeners occasionally ask "nwoke ka ọ bụ nwanyị?" (man or woman?) when "Ya" lacks context.',
      'English speakers often misplace "m" BEFORE nouns instead of AFTER ("m aha" instead of "aha m").',
      'Mixing up "O" and "Ọ" ignores vowel harmony.',
    ],
    table: {
      title: 'Igbo Subject, Object & Possessive Pronoun Matrix',
      headers: ['Person', 'Subject (Before Verb)', 'Object (After Verb)', 'Possessive (After Noun)'],
      rows: [
        ['1st Singular (I / me / my)', 'M / Mụ / A- + ... m', 'm / mụ', 'm (e.g., nne m)'],
        ['2nd Singular (You sg.)', 'I / Ị', 'gị', 'gị (e.g., akwụkwọ gị)'],
        ['3rd Singular (He/She/It)', 'O / Ọ', 'ya', 'ya (e.g., ụlọ ya)'],
        ['1st Plural (We / us / our)', 'Anyị', 'anyị', 'anyị (e.g., obodo anyị)'],
        ['2nd Plural (You pl.)', 'Unu', 'unu', 'unu (e.g., nna unu)'],
        ['3rd Plural (They / them)', 'Ha', 'ha', 'ha (e.g., ego ha)'],
      ],
    },
    diagram: {
      title: 'Harmony Switch for Subject Pronouns (2nd & 3rd Singular)',
      ascii:
        '            ┌─ Heavy Verb (e, i, o, u) ──▶  Use "I" / "O"  (Ex: O jere ahịa)\n' +
        '  Subject ──┤\n' +
        '            └─ Light Verb (a, ị, ọ, ụ) ──▶  Use "Ị" / "Ọ"  (Ex: Ọ zụrụ akwa)',
      description: 'How the first vowel of the verb stem determines whether to write I/O or Ị/Ọ.',
    },
    workedExamples: [
      {
        problem: 'Choose the right subject pronoun (O vs Ọ) for: (a) ___ riri ji (ate yam), (b) ___ zụrụ azụ (bought fish).',
        steps: [
          'Check the verb stem vowel in (a): "ri" uses Heavy vowel "i" → Choose O ("O riri ji").',
          'Check the verb stem vowel in (b): "zụ" uses Light vowel "ụ" → Choose Ọ ("Ọ zụrụ azụ").',
        ],
        answer: '(a) O riri ji; (b) Ọ zụrụ azụ.',
      },
      {
        problem: 'Translate into Igbo: "Our teachers bought three bags for their students."',
        steps: [
          '"Our teachers" = Ndị nkuzi anyị (plural "ndị" + noun + possessive "anyị").',
          '"bought three bags" = zụrụ akpa atọ.',
          '"for their students" = nye ụmụ akwụkwọ ha.',
        ],
        answer: 'Ndị nkuzi anyị zụrụ akpa atọ nye ụmụ akwụkwọ ha.',
      },
    ],
    keyPoints: [
      'Mkpọaha = Noun; Nnọchiaha = Pronoun.',
      'Igbo nouns do not add "-s"; use "Ndị / Ụmụ" or numbers for plurals.',
      'O / Ọ / Ya means he, she, OR it without gender split.',
      'Subject I/O pairs with Heavy verbs; Ị/Ọ pairs with Light verbs.',
      'Possessives ALWAYS follow the noun (aha m, ụlọ anyị).',
    ],
    topicSummary:
      'Igbo nouns and pronouns operate smoothly via post-noun possessives, "Ndị/Ụmụ" group markers, gender-neutral third-person forms, and vowel-harmony pronoun pairing.',
    practiceQuestions: [
      { question: 'Translate "my father" into Igbo.', options: ['m nna', 'nna m', 'ya nna', 'nna gị'], answer: 'nna m', explanation: 'Possessive pronouns always follow the noun in Igbo.' },
      { question: 'Which subject pronoun pairs correctly with Heavy verb "mere" (did)?', options: ['Ọ mere', 'O mere', 'Ị mere', 'Ha mere only'], answer: 'O mere', explanation: '"me" has Heavy vowel e, so it selects Heavy "O".' },
      { question: 'How is "students" formed politely from "akwụkwọ"?', options: ['akwụkwọs', 'ụmụ akwụkwọ', 'nke akwụkwọ', 'otu akwụkwọ'], answer: 'ụmụ akwụkwọ', explanation: 'Ụmụ akwụkwọ literally means learners/students.' },
      { question: 'Which Igbo pronoun serves for he, she, AND it?', options: ['Ha', 'Unu', 'Ya / O / Ọ', 'Anyị'], answer: 'Ya / O / Ọ', explanation: 'Igbo 3rd-person singular is gender-neutral.' },
      { question: 'What is "their house" in Igbo?', options: ['ha ụlọ', 'ụlọ ha', 'ụlọ anyị', 'ụlọ unu'], answer: 'ụlọ ha', explanation: '"ha" placed after "ụlọ" indicates possession by "them".' },
      { question: 'Which plural marker translates "workers" ("ọrụ")?', options: ['Ndị ọrụ', 'Ọrụs', 'Otu ọrụ', 'Nke ọrụ'], answer: 'Ndị ọrụ', explanation: 'Ndị + profession/noun denotes a plural group of people.' },
    ],
  },
  {
    id: 'ng-igbo-t1-s6',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'First Term',
    order: 6,
    title: 'Ngwaa na Nkọwa (Verbs & Adjectives)',
    summary:
      'Igbo verbs ("Ngwaa"—infinitive prefix i-/ị-, past "-rV" suffix like riri/zụrụ, continuous "na-", future "ga-", negative "-ghị") and true Igbo adjectives vs qualifying nouns ("Nkọwa").',
    readMinutes: 17,
    notes: [],
    introduction:
      'Once you learn just ONE short Igbo verb root like "ri" (eat) or "gụ" (read), watch how four easy affixes unlock EVERY tense automatically! Add "i-/ị-" for infinitive ("iri" = to eat), "-rV" for past ("riri" = ate), "na-" for present continuous ("na-eri"), "ga-" for future ("ga-eri"), and "-ghị" for negative ("erighị")!',
    definitions: [
      { term: 'Ngwaa (Igbo Verb)', meaning: 'Action or state root (usually CV like ri, je, zụ, gụ) taking prefixes/suffixes to show infinitive, tense, and negation.' },
      { term: 'Nsonaazụ "-rV" (Past Tense Suffix)', meaning: 'Adding "-r" + copy of the verb’s own vowel ("ri" → "riri", "gụ" → "gụrụ", "bịa" → "bịara") to express past action!' },
      { term: 'Ngwaa Na-eme Ugbua / Ga-eme', meaning: 'Auxiliary markers "na-" (present ongoing: na-agụ) and "ga-" (future: ga-agụ) joined with a hyphen before participle "a-/e-".' },
      { term: 'Nkwụsị "-ghị" (Negative Suffix)', meaning: 'Verb suffix showing "did not / does not"—e.g., "erighị" (did not eat), "abịaghị" (did not come).' },
      { term: 'Nkọwa (Adjectives & Modifiers)', meaning: 'Describing words placed AFTER the noun—true adjectives like ọma (good), ọjọọ (bad), ukwu (big), nta (small), ọcha (white), ojii (black).' },
    ],
    formulas: [
      { label: 'Universal Igbo Verb Conjugation Machine (Example: "zụ" = buy)', expression: 'Infinitive: ịzụ  |  Past: zụrụ  |  Present: na-azụ  |  Future: ga-azụ  |  Negative Past: azụghị', notes: 'Notice how Light "zụ" picks "ị-" and "a-", while Heavy "ri" picks "i-" and "e-" (iri, na-eri, ga-eri, erighị)!' },
      { label: 'Noun + Adjective (Nkọwa) Order', expression: '[Noun]  +  [Adjective]   →   Nwa ọma (good child), Ụlọ ukwu (big house), Akwa ọcha (white cloth)', notes: 'Just like Yoruba, Igbo NEVER puts adjectives before ordinary nouns ("ọma nwa" is WRONG!).' },
    ],
    sections: [
      {
        heading: 'How the Amazing "-rV" Past Suffix and "na-/ga-" Work',
        paragraphs: [
          'Igbo verb tenses follow crystal-clear symmetry: to form Past Tense on action verbs, append "-r" plus an exact echo of the root vowel! Thus: "ri" (eat) → "riri"; "si" (cook) → "siri"; "kwu" (speak) → "kwuru"; "gba" (run/kick) → "gbara"; "zụ" (buy) → "zụrụ".',
          'For Ongoing Present and Future, pair "na-" or "ga-" with a hyphenated vowel participle (e- for Heavy roots, a- for Light roots): "Anyị na-ede ihe" (We are writing), "Ha ga-abịa echi" (They will come tomorrow). Notice negative "ghị" replaces past/present cleanly: "O meghị ya" (He didn’t do it)!',
        ],
      },
      {
        heading: 'True Igbo Adjectives (Nkọwa) and Qualifying Expressions',
        paragraphs: [
          'Interestingly, pure Igbo has a small core set of true adjectives—especially famous pairs: ọma (good/fine) vs ọjọọ (bad); ukwu (big) vs nta (small); ọcha (white/clean) vs ojii (black/dark); ọhụrụ (new) vs ochie (old).',
          'Other descriptions use verbal expressions ("dị ogologo" = is tall/long, "mara mma" = is beautiful) or nouns after nouns ("ụlọ elu" = storey building)! Regardless of type, modifiers ALWAYS sit after the noun they describe.',
        ],
      },
    ],
    typesList: [
      { name: 'Past Tense (-rV)', description: 'Echoes the stem vowel cleanly after "-r".', example: 'riri (ate), dere (wrote), gụrụ (read).' },
      { name: 'Continuous & Future (na- / ga-)', description: 'Hyphenated auxiliary + e-/a- harmony participle.', example: 'na-eri (eating), ga-azụ (will buy).' },
      { name: 'Nkọwa (Post-Noun Adjectives)', description: 'Quality/colour/size words placed after nouns.', example: 'onye ọma, nkịta ojii, akwụkwọ ọhụrụ.' },
    ],
    characteristics: [
      'Every true infinitive starts with harmonious "i-" (Heavy) or "ị-" (Light).',
      'Auxiliary verbs "na-" and "ga-" always attach to the main participle with a hyphen in Standard Igbo!',
      'Negative verb forms add "-ghị" (never changing by vowel harmony? Wait: actually always "-ghị" in Standard Igbo, while prefix e-/a- obeys harmony!).',
      'Adjectives never inflect for gender or number and always follow the noun.',
    ],
    advantages: [
      'Zero irregular past-tense verb memorization like English go/went or eat/ate!',
      'Clear hyphenation makes ongoing and future verbs effortless to identify in passages.',
      'Symmetrical opposite pairs (ukwu/nta, ọma/ọjọọ, ọcha/ojii) speed vocabulary building.',
    ],
    disadvantages: [
      'Forgetting the hyphen inside "na-abịa" or "ga-eri" loses Standard Igbo orthography marks.',
      'Stative verbs like "bụ" (be) and "nwere" (have) behave slightly differently from "-rV" past actions.',
      'Dialects vary on past suffixes (e.g., "-lụ" vs "-rụ").',
    ],
    table: {
      title: 'Five High-Frequency Igbo Verbs Conjugated Across Tenses',
      headers: ['Root + Meaning', 'Infinitive', 'Past (-rV)', 'Continuous', 'Future / Negative Past'],
      rows: [
        ['ri (eat)', 'iri', 'riri', 'na-eri', 'ga-eri / erighị'],
        ['de (write)', 'ide', 'dere', 'na-ede', 'ga-ede / edeghị'],
        ['gụ (read)', 'ịgụ', 'gụrụ', 'na-agụ', 'ga-agụ / agụghị'],
        ['bịa (come)', 'ịbịa', 'bịara', 'na-abịa', 'ga-abịa / abịaghị'],
        ['zụ (buy)', 'ịzụ', 'zụrụ', 'na-azụ', 'ga-azụ / azụghị'],
      ],
    },
    diagram: {
      title: 'Igbo Verb Affix Builder',
      ascii:
        '          ┌─ i-/ị- (Infinitive: "ịgụ" to read)\n' +
        '          ├─ na-a/e- (Now: "na-agụ" is reading)\n' +
        '  [ gụ ] ─┼─ ga-a/e- (Future: "ga-agụ" will read)\n' +
        '          ├─ -rV (Past: "gụrụ" read)\n' +
        '          └─ a/e- + -ghị (Negative: "agụghị" did not read)',
      description: 'How one verb stem generates all five core grammatical forms reliably.',
    },
    workedExamples: [
      {
        problem: 'Conjugate the Heavy verb "si" (cook) into: (a) Infinitive, (b) Past Tense, (c) Present Continuous, (d) Future.',
        steps: [
          '(a) Infinitive uses Heavy "i-": isi (to cook).',
          '(b) Past appends "-r" + stem vowel "i": siri (cooked).',
          '(c) Present uses "na-" + Heavy "e-": na-esi (is cooking).',
          '(d) Future uses "ga-" + Heavy "e-": ga-esi (will cook).',
        ],
        answer: '(a) isi, (b) siri, (c) na-esi, (d) ga-esi.',
      },
      {
        problem: 'Translate into Igbo: "My friend bought a new white bag."',
        steps: [
          '"My friend" = Enyi m.',
          '"bought" = zụrụ.',
          '"a new white bag" (noun first, adjectives after): akpa ọcha ọhụrụ.',
        ],
        answer: 'Enyi m zụrụ akpa ọcha ọhụrụ.',
      },
    ],
    keyPoints: [
      'Infinitive uses "i-" (Heavy) or "ị-" (Light).',
      'Past tense doubles the verb’s vowel after "-r": riri, dere, gụrụ, zụrụ.',
      'Ongoing present uses "na-" and future uses "ga-" with mandatory hyphens.',
      'Negative past/present takes harmonious prefix + "-ghị" (abịaghị, erighị).',
      'Adjectives (ọma, ọjọọ, ukwu, nta, ọcha, ojii, ọhụrụ) ALWAYS follow nouns.',
    ],
    topicSummary:
      'Igbo verbs build tenses regularly through vowel-harmony prefixes and "-rV/-ghị" suffixes, while adjectives sit cleanly after the nouns they modify.',
    practiceQuestions: [
      { question: 'What is the Past Tense of "gụ" (read)?', options: ['gụrị', 'gụrụ', 'na-agụ', 'ịgụ'], answer: 'gụrụ', explanation: 'The "-rV" suffix echoes the stem vowel "ụ" → gụrụ.' },
      { question: 'Which option spells the Future Tense of "bịa" (come) correctly in Standard Igbo?', options: ['gabia', 'ga-abịa', 'ga-ebịa', 'bịaghị'], answer: 'ga-abịa', explanation: '"ga-" requires a hyphen and Light harmony prefix "a-" before "bịa".' },
      { question: 'Translate "Ọ dịghị njọ / O righị nri". What does "-ghị" mark?', options: ['Future action', 'Plural noun', 'Negation (did not / is not)', 'Command'], answer: 'Negation (did not / is not)', explanation: '"-ghị" negates verbs in Standard Igbo.' },
      { question: 'Which Igbo phrase means "big house"?', options: ['ukwu ụlọ', 'ụlọ ukwu', 'ụlọ nta', 'ọjọọ ụlọ'], answer: 'ụlọ ukwu', explanation: 'Noun ("ụlọ") precedes adjective ("ukwu").' },
      { question: 'What is the opposite of "ọma" (good)?', options: ['ọcha', 'ọjọọ', 'ọhụrụ', 'ojii'], answer: 'ọjọọ', explanation: 'ọma = good/fine; ọjọọ = bad.' },
      { question: 'Which infinitive prefix fits Heavy verb "de" (write)?', options: ['ịde', 'ide', 'ade', 'ode'], answer: 'ide', explanation: 'Heavy vowel "e" pairs with Heavy infinitive prefix "i-".' },
    ],
  },
  {
    id: 'ng-igbo-t1-s7',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'First Term',
    order: 7,
    title: 'Ezinaulo (Extended Family & Kinship)',
    summary:
      'Igbo nuclear vs extended family ("Ezinaụlọ", "Ụmụnna", "Ikpe/Ndi Ikwunne"), exact kinship titles (Nna, Nne, Nwanne, Di, Nwunye, Nna Ochie), and family duties & unity.',
    readMinutes: 16,
    notes: [],
    introduction:
      'In Igbo society, nobody is ever truly alone: beyond father, mother, and children inside one compound stands a caring network of "Ụmụnna" (paternal kin), "Ikwunne" (maternal home), and grandparents ("Nna Ochie / Nne Ochie")! Understanding Ezinaụlọ unlocks warm kinship names and timeless community support values.',
    definitions: [
      { term: 'Ezinaụlọ (Household / Nuclear Family)', meaning: 'Literally "outside and inside the compound"—parents (Nna na Nne) and children (Ụmụ) living together as one home unit.' },
      { term: 'Ụmụnna (Paternal Kindred)', meaning: 'Extended family lineage sharing a common male ancestor—offering identity, dispute settlement, marriage consent, and mutual aid.' },
      { term: 'Ikwunne / Ndi Nne (Maternal Kin)', meaning: 'Mother’s home lineage, celebrated traditionally as a loving refuge where nephews and nieces ("Nwadịana") hold honoured respect!' },
      { term: 'Nwanne (Sibling / Relative)', meaning: 'Literally "child of the same mother"—covering brother ("nwanne nwoke") and sister ("nwanne nwanyị"), or close kinsfolk.' },
      { term: 'Nna Ochie & Nne Ochie', meaning: 'Grandfather ("old/elder father") and Grandmother ("elder mother"), honoured keepers of proverbs, family names, and oral history.' },
    ],
    formulas: [
      { label: 'Core Kinship Vocabulary Tree', expression: 'Nna Ochie / Nne Ochie (Grandparents)  →  Nna & Nne (Parents)  →  Nwa / Ụmụ (Child/Children)  +  Nwanne (Sibling)', notes: 'Add "nwoke" (male) or "nwanyị" (female) cleanly to specify gender whenever needed: "nwanne m nwanyị" (my sister)!' },
      { label: 'Marriage & In-Law Bonds', expression: 'Di (Husband) + Nwunye (Wife) → Ọgọ (In-law — covering BOTH wife’s parents and husband’s parents warmly!)', notes: 'In Igbo culture, marriage unites TWO entire extended lineages ("Ọgọ"), not just two isolated individuals!' },
    ],
    sections: [
      {
        heading: 'Nuclear vs Extended Igbo Family Roles and Duties',
        paragraphs: [
          'Inside the home ("Ezinaụlọ"), Nna and Nne share loving leadership: providing food, shelter, education, moral guidance, and protection. Children ("Ụmụaka") reciprocate with obedience ("nrubeisi"), compound chores, honest school effort, and caring for ageing parents ("Nne na Nna ochie").',
          'Notice how Igbo uses gender markers neatly when differentiating siblings: "nwanne m nwoke" (my brother), "nwanne m nwanyị" (my sister), "diọkpara" (firstborn son), and "ada" (firstborn daughter—often respected deeply as peacemaker in Umunna meetings!).',
        ],
      },
      {
        heading: 'Why Ụmụnna and Ikwunne Anchored Community Safety',
        paragraphs: [
          'Traditional Igbo society knew no orphanages or lonely street homelessness because "Ụmụnna" and "Ikwunne" acted as social insurance: when hard times struck a household, paternal cousins and maternal uncles ("Nwadịana" ties) stepped in to pay school fees, farm land, or settle quarrels fairly.',
          'The famous proverb "Ìgwè bụ ike" / "Ụmụnna bụ ike" (Kindred is strength!) reminds modern Igbo youths worldwide never to cut roots with extended relatives.',
        ],
      },
    ],
    typesList: [
      { name: 'Ezinaụlọ Nkịtị (Nuclear Home)', description: 'Nna, Nne, and Ụmụ sharing daily life.', example: 'Parents guiding children with meals and homework.' },
      { name: 'Ụmụnna (Patrilineal Clan)', description: 'Uncles, aunts, cousins on the father’s side sharing ancestral compound.', example: 'Resolving land or marriage arrangements peacefully.' },
      { name: 'Ikwunne & Ọgọ (Maternal & In-Laws)', description: 'Mother’s home relatives ("Nwadịana") and marriage in-laws ("Ndị ọgọ").', example: 'Mutual gifts and honours during festivals.' },
    ],
    characteristics: [
      'Respectful age hierarchy distinguishing firstborn son ("Diọkpara") and daughter ("Ada").',
      'Shared responsibility for child upbringing ("Otu onye anaghị azụ nwa"—It takes a village to raise a child).',
      'Lifelong solidarity with maternal relatives ("Ikwunne") alongside paternal Ụmụnna.',
      'Deep honour shown toward ageing grandparents inside family compounds.',
    ],
    advantages: [
      'Provides emotional warmth, cultural identity, and emergency financial/care safety nets.',
      'Settles family disputes peacefully through respected elders without costly court fights.',
      'Teaches children teamwork, sharing, and intergenerational respect early.',
    ],
    disadvantages: [
      'Heavy extended obligations can financially strain one successful earner ("Black tax").',
      'Excessive interference from distant relatives sometimes creates tension inside young marriages.',
      'Modern city migration distances cousins who rarely meet outside annual holidays.',
    ],
    table: {
      title: 'Igbo Family & Kinship Vocabulary Guide',
      headers: ['Igbo Term', 'English Meaning', 'Usage Example'],
      rows: [
        ['Nna / Nne', 'Father / Mother', 'Nna m na-arụ ọrụ n’Enugu.'],
        ['Nwanne nwoke / nwanyị', 'Brother / Sister', 'Nwanne m nwanyị na-agụ akwụkwọ.'],
        ['Diọkpara / Ada', 'Firstborn Son / Firstborn Daughter', 'Ada anyị bụ onye nkuzi.'],
        ['Nna Ochie / Nne Ochie', 'Grandfather / Grandmother', 'Nne ochie m na-akọ akụkọ ifo.'],
        ['Ọgọ / Ụmụnna', 'In-law / Paternal Kindred', 'Anyị na ndị ọgọ anyị nọ n’udo.'],
      ],
    },
    diagram: {
      title: 'Concentric Circles of Igbo Kinship',
      ascii:
        '      [ ỤMỤNNA & IKWUNNE (Extended Kin) ]\n' +
        '         ┌─────────────────────────┐\n' +
        '         │  EZINAỤLỌ (Nuclear)     │\n' +
        '         │  Nna + Nne + Ụmụ        │\n' +
        '         │  (Diọkpara, Ada, ...)   │\n' +
        '         └─────────────────────────┘',
      description: 'How the inner nuclear home sits inside wider supportive paternal and maternal kin.',
    },
    workedExamples: [
      {
        problem: 'Differentiate in Igbo between "my brother", "my sister", and "my firstborn daughter".',
        steps: [
          '"Nwanne m" means "my sibling".',
          'Add "nwoke" for male → Nwanne m nwoke (my brother).',
          'Add "nwanyị" for female → Nwanne m nwanyị (my sister).',
          '"Firstborn daughter" uses the special kinship title → Ada m.',
        ],
        answer: 'Brother = Nwanne m nwoke; Sister = Nwanne m nwanyị; Firstborn daughter = Ada m.',
      },
      {
        problem: 'Explain the role of "Ikwunne" (mother’s family) in Igbo kinship.',
        steps: [
          'In Igbo tradition, children ("Nwadịana") hold honoured, protected status in their mother’s maiden village ("Ikwunne").',
          'When crisis strikes, Ikwunne provides safe refuge, counsel, and blessing.',
        ],
        answer: 'Ikwunne serves as a cherished maternal home of refuge, affection, and moral support for nephews and nieces (Nwadịana).',
      },
    ],
    keyPoints: [
      'Ezinaụlọ = nuclear household; Ụmụnna = paternal kindred; Ikwunne = maternal home.',
      'Nna = father, Nne = mother, Nwanne = sibling, Di = husband, Nwunye = wife, Ọgọ = in-law.',
      'Diọkpara = firstborn son; Ada = firstborn daughter.',
      'Grandparents are Nna Ochie and Nne Ochie.',
      '"Otu onye anaghị azụ nwa" expresses shared communal responsibility for children.',
    ],
    topicSummary:
      'Igbo kinship connects nuclear homes (Ezinaụlọ) with protective extended lineages (Ụmụnna and Ikwunne) built on mutual care, clear titles, and respect.',
    practiceQuestions: [
      { question: 'What does "Ezinaụlọ" refer to?', options: ['Village market', 'Nuclear family / household', 'Talking drum', 'Rainy season'], answer: 'Nuclear family / household', explanation: 'Ezinaụlọ denotes parents and children sharing a home.' },
      { question: 'Who is an "Ada" in an Igbo family?', options: ['Lastborn boy', 'Firstborn daughter', 'Village guard', 'Mother-in-law'], answer: 'Firstborn daughter', explanation: 'Ada is the honoured first daughter; Diọkpara is the first son.' },
      { question: 'Translate "Nne ochie m".', options: ['My aunt', 'My grandmother', 'My sister', 'My daughter'], answer: 'My grandmother', explanation: 'Nne ochie = grandmother; Nna ochie = grandfather.' },
      { question: 'Which term refers to paternal kindred sharing a male ancestor?', options: ['Ụmụnna', 'Ọgọ', 'Ọjị', 'Egwu'], answer: 'Ụmụnna', explanation: 'Ụmụnna ("children of father") defines paternal lineage.' },
      { question: 'How do you specify "brother" instead of just "sibling"?', options: ['Nwanne m nwanyị', 'Nwanne m nwoke', 'Di m', 'Ọgọ m'], answer: 'Nwanne m nwoke', explanation: 'Nwoke specifies male sibling.' },
      { question: 'What is "Ọgọ" in Igbo social relations?', options: ['Enemy', 'In-law', 'Teacher', 'Neighbour'], answer: 'In-law', explanation: 'Ọgọ unites two families connected by marriage.' },
    ],
  },
  {
    id: 'ng-igbo-t1-s8',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'First Term',
    order: 8,
    title: 'Omenala: Iwa Oji (Breaking Kola Nut)',
    summary:
      'Sacred cultural significance of Ọjị Igbo ("Ọjị eze", 4+ lobes vs Ọjị awụsa), ritual sequence (presenting, blessing/Ịgọ ọjị, breaking/Ịwa ọjị, sharing), and proverb "Onye wetara ọjị wetara ndụ".',
    readMinutes: 16,
    notes: [],
    introduction:
      'Step into any traditional Igbo meeting, festival, or compound visit, and business NEVER begins before a wooden bowl ("Okwa Ọjị") holding native Igbo kola nuts appears! As the famous saying goes: "Onye wetara ọjị wetara ndụ!" ("Whoever brings kola nut brings life!"). Discover the solemn etiquette, prayers, and lobe symbolism behind Ịwa Ọjị!',
    definitions: [
      { term: 'Ọjị Igbo (Cola acuminata)', meaning: 'Native red/pink multi-lobed Igbo kola nut used exclusively in hospitality, prayers, and peace-making—distinct from Hausa two-lobed Ọjị Awụsa.' },
      { term: 'Ịgọ Ọjị (Blessing the Kola)', meaning: 'Solemn prayers for long life ("ndụ"), peace ("udo"), children ("ọmụmụ"), and prosperity spoken over the kola nut before breaking it.' },
      { term: 'Ịwa Ọjị (Breaking the Kola)', meaning: 'Splitting the kola nut cleanly by hand (not knife if avoidable) along natural segments to inspect its lobes ("ibe ọjị").' },
      { term: 'Okwa Ọjị (Wooden Kola Bowl)', meaning: 'Carved wooden tray holding the kola nuts, garden eggs ("aṅara"), and spiced peanut butter ("ose ọjị").' },
      { term: 'Ọjị Gbara Ibe Anọ / Ise / Isii', meaning: 'Symbolic lobe counts: 2-lobe (avoided in Igboland rituals), 3-lobe (Ọjị Ikenga/valour), 4-lobe (the 4 Igbo market days—peace!), 5-lobe (wealth/children), 6-lobe (communion with ancestors).' },
    ],
    formulas: [
      { label: 'Classic Opening Kola Proverb', expression: '"Onye wetara ọjị wetara ndụ!"  →  Audience Response: "Isee!" (Amen / So be it!)', notes: 'Notice how Igbo prayers end petitions with resounding "Isee!"—expressing shared peace!' },
      { label: 'Five-Stage Kola Ritual Sequence', expression: '1. Ịchọ/Ịkpọta Ọjị (Present) → 2. Ịgọ Ọjị (Bless/Pray) → 3. Ịwa Ọjị (Break) → 4. Ịkọwa Ibe (Count Lobes) → 5. Ịkesa Ọjị (Share Fairly)', notes: 'Wait: "Ọjị anaghị anụ Bekee!" (Traditionally, formal Igbo kola blessings are spoken in Igbo, not English!)' },
    ],
    sections: [
      {
        heading: 'Native Ọjị Igbo vs Two-Lobed Ọjị Awụsa and Lobe Symbolism',
        paragraphs: [
          'Two kola species grow in Nigeria: Cola nitida (two lobes, called "Ọjị Awụsa / Goro" by Igbo speakers, chewed casually) and native Cola acuminata ("Ọjị Igbo"), which splits into 3, 4, 5, or 6+ natural lobes! Traditional Igbo elders insist strictly on multi-lobed Ọjị Igbo for ceremonies.',
          'Each lobe count tells a story: 3 lobes ("Ọjị Ikenga") honours strength and courage; 4 lobes ("Ọjị Udo / Ụbọchị anọ") celebrates Eke, Orie, Afọ, and Nkwọ harmony; 5 lobes promises abundant children and harvest; 6 lobes signifies sacred bond; 1 single unsplit seed ("Ọjị ogbi") is considered voiceless and withheld from guests.',
        ],
      },
      {
        heading: 'Protocol of Presentation, Prayer, and Fair Sharing',
        paragraphs: [
          'Hospitality begins when the host presents the bowl politely ("Lee ọjị!"), often rotating it respectfully by seniority among elders or guests to witness ("Ọjị lụọ ụlọ, o kwuo ebe o si bịa"—When kola reaches home, it tells where it came from!).',
          'The eldest qualified man ("onye kacha okenye") holds the nut, prays sincerely for life, health, and fairness ("Egbe bere ugo bere"—Let the kite perch and the eagle perch!), breaks the nut, drops tiny hospitality bits or shares slices cleanly around everyone present, often dipped in delicious "ose ọjị" (groundnut-pepper paste).',
        ],
      },
    ],
    typesList: [
      { name: 'Ọjị Ibe Atọ (3 Lobes)', description: 'Known as Ọjị Ikenga (male valour and strength).', example: 'Honoured at elders’ assemblies.' },
      { name: 'Ọjị Ibe Anọ (4 Lobes)', description: 'Symbolizes the four Igbo market days and completeness.', example: 'Universal sign of peace and goodwill.' },
      { name: 'Ọjị Ibe Ise / Isii (5–6 Lobes)', description: 'Associated with fertility, wealth, and deep community blessing.', example: 'Celebrated warmly at weddings and naming feasts.' },
    ],
    characteristics: [
      'Spoken prayers during Ịgọ Ọjị are offered in Igbo ("Ọjị anaghị anụ asụsụ ọzọ").',
      'Kola nut is broken gently by hand along natural fissures—reflecting gentle unity.',
      'Sharing one nut across every guest binds everyone in unspoken truce and friendship.',
      'Accompanied traditionally by "ose ọjị" (spiced peanut paste) or "aṅara" (garden egg).',
    ],
    advantages: [
      'Welcomes strangers instantly as trusted friends before discussions begin.',
      'Promotes peace and fairness ("Egbe bere ugo bere") inside family and town meetings.',
      'Preserves eloquent Igbo prayer vocabulary and poetic proverbs.',
    ],
    disadvantages: [
      'Rigid regional customs sometimes debate who qualifies to bless or break kola across towns.',
      'Excessive chewing of raw bitter kola/kola nuts on an empty stomach can irritate sleep or heart rate (caffeine!).',
      'Declining native Cola acuminata tree planting makes authentic 4+ lobe nuts pricier in cities.',
    ],
    table: {
      title: 'Ọjị Igbo Lobe Meanings & Cultural Notes',
      headers: ['Lobe Count', 'Traditional Status', 'Symbolic Meaning'],
      rows: [
        ['1 Lobe (Ọjị Ogbi)', 'Withheld / Not broken ritually', 'Deemed mute/incomplete for guests'],
        ['2 Lobes (Ọjị Awụsa)', 'Chewed casually only', 'Not native Igbo ceremony nut'],
        ['3 Lobes (Ọjị Ikenga)', 'Accepted & celebrated', 'Courage, manly strength, integrity'],
        ['4 Lobes (Ibe Anọ)', 'Highly prized', 'Peace & the 4 sacred market days'],
        ['5+ Lobes (Ibe Ise+)', 'Celebrated warmly', 'Abundance, prosperity & many children'],
      ],
    },
    diagram: {
      title: 'Five Steps of the Ịwa Ọjị Ceremony',
      ascii:
        '  [1] Ịkpọta Ọjị (Present in Okwa tray)\n' +
        '          ▼\n' +
        '  [2] Ịgọ Ọjị (Eldest prays in Igbo → "Isee!")\n' +
        '          ▼\n' +
        '  [3] Ịwa Ọjị (Split along natural lobes)\n' +
        '          ▼\n' +
        '  [4] Ịkọwa Ibe (Announce 3, 4, 5+ lobes)\n' +
        '          ▼\n' +
        '  [5] Ịkesa Ọjị (Share across ALL guests fairly)',
      description: 'Traditional order connecting hosts, elders, and guests around one bowl.',
    },
    workedExamples: [
      {
        problem: 'Explain why "Ọjị Igbo" (Cola acuminata) is preferred over "Ọjị Awụsa" (Cola nitida) during Igbo naming and marriage ceremonies.',
        steps: [
          'Ọjị Awụsa naturally splits into only 2 halves.',
          'Traditional Igbo ritual relies on native multi-lobed Ọjị Igbo (3, 4, 5, or 6 lobes), symbolizing market cycles, family unity, strength, and abundance.',
        ],
        answer: 'Native Ọjị Igbo splits into 3–6+ symbolic lobes representing peace, market days, and abundance, whereas Ọjị Awụsa has only 2 lobes.',
      },
      {
        problem: 'Translate this famous kola-blessing prayer line into English: "Onye wetara ọjị wetara ndụ; egbe bere, ugo bere!"',
        steps: [
          'Part 1: "Onye wetara ọjị wetara ndụ" = Whoever brings kola brings life.',
          'Part 2: "Egbe bere, ugo bere" = Let the kite perch, and let the eagle perch too (peaceful coexistence and fairness for all!).',
        ],
        answer: 'Whoever brings kola brings life; let both the kite and the eagle perch peacefully (live and let live).',
      },
    ],
    keyPoints: [
      '"Onye wetara ọjị wetara ndụ" summarizes kola’s role as a symbol of life and welcome.',
      '4 lobes symbolize peace and the four market days (Eke, Orie, Afọ, Nkwọ).',
      'Blessings ("Ịgọ Ọjị") are traditionally spoken in Igbo, ending with "Isee!".',
      'Wooden serving bowl is "Okwa Ọjị"; spiced dip is "Ose Ọjị".',
      'Sharing one broken kola creates peace and brotherhood among guests.',
    ],
    topicSummary:
      'Ịwa Ọjị is Igbo culture’s sacred hospitality ritual—uniting presentation, Igbo blessings, multi-lobed symbolism, and shared peace.',
    practiceQuestions: [
      { question: 'Complete the Igbo saying: "Onye wetara ọjị wetara ______."', options: ['ego', 'ndụ (life)', 'mmiri', 'ọkụ'], answer: 'ndụ (life)', explanation: 'Bringing kola nut signifies welcoming life and goodwill.' },
      { question: 'How do attendees respond to blessings during Ịgọ Ọjị?', options: ['Ndo!', 'Isee!', 'Ka chi fọ!', 'Nnọọ!'], answer: 'Isee!', explanation: '"Isee!" serves as the traditional communal Amen.' },
      { question: 'Which lobe count symbolizes the four Igbo market days and peace?', options: ['1 lobe', '2 lobes', '4 lobes', '10 lobes'], answer: '4 lobes', explanation: 'Four lobes mirror Eke, Orie, Afọ, and Nkwọ.' },
      { question: 'What is "Okwa Ọjị"?', options: ['A roasted yam', 'Wooden bowl used to present kola nut', 'A type of drum', 'Marriage song'], answer: 'Wooden bowl used to present kola nut', explanation: 'Okwa Ọjị is the carved wooden presentation dish.' },
      { question: 'Which kola species is native Igbo ceremonial kola?', options: ['Ọjị Awụsa (2 lobes)', 'Ọjị Igbo (3–6+ lobes)', 'Peanut paste', 'Coconut shell'], answer: 'Ọjị Igbo (3–6+ lobes)', explanation: 'Multi-lobed Cola acuminata is ceremonial Ọjị Igbo.' },
      { question: 'What does "Egbe bere, ugo bere" pray for?', options: ['Heavy rain', 'Mutual coexistence, justice, and fairness', 'Winning war', 'Silence'], answer: 'Mutual coexistence, justice, and fairness', explanation: 'Literally "let the kite perch and let the eagle perch".' },
    ],
  },
];
