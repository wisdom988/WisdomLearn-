import type {LessonTopic} from '../../types';

export const ENG_SS1_T1B_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-english-t1-s4',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'english',
    order: 5,
    title: 'Tenses & Sequence of Tenses',
    summary:
      'All twelve English tense-aspect forms, choosing between Simple Past vs Present Perfect, Past Perfect sequencing ("before/after"), and maintaining strict tense consistency across complex sentences and narratives.',
    readMinutes: 20,
    notes: [],
    introduction:
      'Tense anchors every event in time—telling the reader whether an action happens habitually, is unfolding right now, finished yesterday, or occurred even earlier than another past event. In WAEC essays and objective tests, wandering carelessly between past and present tenses ruins clarity and forfeits valuable mechanical-accuracy marks. This chapter maps the twelve tense forms and establishes ironclad sequence-of-tenses rules.',
    definitions: [
      {term: 'Tense', meaning: 'The grammatical form of a verb indicating the time of an action or state (past, present, or future).'},
      {term: 'Aspect', meaning: 'The feature showing how an action unfolds over time: simple, continuous (progressive), perfect, or perfect continuous.'},
      {term: 'Sequence of Tenses', meaning: 'The rule requiring the tense of a subordinate clause verb to harmonize logically with the tense of the main clause verb.'},
      {term: 'Past Perfect Tense (had + V₃)', meaning: 'The "past before the past" tense used to mark the earlier of two completed past actions (e.g., "The train had left before we arrived").'},
      {term: 'Present Perfect Tense (has/have + V₃)', meaning: 'Connects a past action or experience to the present moment without naming a finished past timestamp (e.g., "She has just submitted her essay").'},
      {term: 'Stative Verb', meaning: 'A verb describing a mental state, possession, or sense rather than dynamic action, rarely used in continuous (-ing) form (e.g., know, believe, own, belong, understand).'},
    ],
    formulas: [
      {label: 'Past Perfect Sequencing', expression: 'Earlier action = had + past participle (V₃)  |  Later action = simple past (V₂)', notes: 'e.g., "After I had eaten, I slept."'},
      {label: 'Present Perfect vs Simple Past', expression: 'Unfinished/no past time → has/have + V₃  |  Finished timestamp (yesterday, 2020) → V₂', notes: '✗ "I have seen him yesterday." → ✓ "I saw him yesterday."'},
      {label: 'Backshift Rule (Past Main Verb)', expression: 'Past Main Verb (said/knew/realized) → Subordinate Past (was/had/would/could)', notes: 'Exception: timeless scientific truths stay simple present!'},
    ],
    sections: [
      {
        heading: 'Core Tense Contrasts Tested Every Year in WAEC',
        paragraphs: [
          'Most errors occur not in basic tenses, but in four tricky contrasts where Nigerian English habits clash with standard written English.',
        ],
        bullets: [
          'Simple Past vs Present Perfect: ✗ "I have written the exam last year." → ✓ "I wrote the exam last year." (Finished time marker "last year" forces Simple Past.)',
          'Past Perfect vs Simple Past: ✓ "When the bell rang, the students had already finished." (Finishing happened BEFORE ringing.)',
          'Stative Verbs: ✗ "I am understanding the lesson now." → ✓ "I understand the lesson now." ✗ "She is having two brothers." → ✓ "She has two brothers."',
          'Future in Time Clauses: ✗ "I will call you when I will reach home." → ✓ "I will call you when I reach home." (After when/until/before/if, use Simple Present for future meaning!)',
        ],
      },
      {
        heading: 'Keeping Sequence of Tenses Consistent',
        paragraphs: [
          'When a sentence contains a main clause and a subordinate clause, the main verb sets the time anchor. Once a narrative begins in the past tense, stay in the past family (simple past, past continuous, past perfect, would/could) unless stating a universal truth.',
        ],
        bullets: [
          '✗ Shifted: "She told me that she is coming tomorrow." → ✓ "She told me that she was coming the next day."',
          'Timeless truth exception: ✓ "Our teacher explained that water boils at 100 °C." (Universal scientific fact remains present!)',
          'Present main clause allows any logical tense: ✓ "He says that he works hard / worked hard / will work hard."',
        ],
      },
    ],
    typesList: [
      {name: 'Simple Aspect', description: 'Habits, facts, or completed single events.', example: 'She reads daily. / He left early.'},
      {name: 'Continuous (Progressive)', description: 'Ongoing action in progress at a specific moment.', example: 'They are revising. / It was raining at noon.'},
      {name: 'Perfect Aspect', description: 'Completed relative to a reference time (has/have/had + V₃).', example: 'We have completed Term 1.'},
      {name: 'Perfect Continuous', description: 'Duration of an ongoing action up to a reference time.', example: 'He has been studying for three hours.'},
    ],
    characteristics: [
      'Time words like "yesterday", "ago", "last week", and "in 2019" ALWAYS demand Simple Past, never Present Perfect.',
      '"Since" marks a starting point (since 2022, since Monday); "for" marks a duration (for three years, for two hours).',
      'Never use "will" inside an "if", "when", "before", or "unless" subordinate clause referring to the future.',
    ],
    advantages: [
      'Accurate tense sequencing makes stories crystal clear so readers always know which event came first.',
    ],
    disadvantages: [
      'Careless tense-hopping between present and past loses marks rapidly under WAEC Expression and Mechanical Accuracy.',
    ],
    table: {
      title: 'The 12 English Tense-Aspect Forms (Verb: "write")',
      headers: ['Aspect', 'Present', 'Past', 'Future'],
      rows: [
        ['Simple', 'I write / She writes', 'I wrote', 'I will write'],
        ['Continuous', 'I am writing', 'I was writing', 'I will be writing'],
        ['Perfect', 'I have written', 'I had written', 'I will have written'],
        ['Perfect Continuous', 'I have been writing', 'I had been writing', 'I will have been writing'],
      ],
    },
    diagram: {
      title: 'Timeline of Past Perfect vs Simple Past vs Present Perfect',
      ascii:
        '  ----[had finished]---->[bell rang]--------->[NOW]--------->[future]\n' +
        '       Past Perfect      Simple Past         Present\n' +
        '      (earlier past)     (later past)    (have lived since 2020)',
      description: 'Past Perfect marks the earlier event before a Simple Past marker; Present Perfect bridges past experience right up to NOW.',
    },
    workedExamples: [
      {
        problem: 'Choose the right tense: "By the time the firefighters (arrived / had arrived), the shop (burnt / had burnt) down completely."',
        steps: [
          'Two past actions: shop burning down vs firefighters arriving.',
          'The burning finished BEFORE the arrival ("By the time").',
          'Earlier event → Past Perfect ("had burnt"); later event → Simple Past ("arrived").',
        ],
        answer: '"arrived" and "had burnt".',
      },
      {
        problem: 'Correct the tense errors in: "I am knowing him since five years, and yesterday he has promised that he will help me."',
        steps: [
          '"know" is stative + duration takes Present Perfect + "for" (not "since" for a duration): "I have known him for five years".',
          '"yesterday" requires Simple Past: "he promised".',
          'Sequence after past "promised" shifts "will" → "would".',
        ],
        answer: '"I have known him for five years, and yesterday he promised that he would help me."',
      },
    ],
    keyPoints: [
      'Match "yesterday / last / ago" with Simple Past, never Present Perfect.',
      'Use "for" with lengths of time ("for two hours") and "since" with starting points ("since 8 a.m.").',
      'Earlier of two past actions = Past Perfect (had + V₃); later action = Simple Past.',
      'Stative verbs (know, own, believe, hear, seem) avoid continuous -ing forms.',
      'Keep past-tense narratives consistently past, reserving present tense inside indirect speech only for timeless facts.',
    ],
    topicSummary:
      'English combines three times (past, present, future) with four aspects to express sequence, duration, and completion accurately. Mastering Past Perfect ordering, Present Perfect vs Simple Past triggers, stative verbs, and consistent sequence of tenses prevents chronic essay and Paper 1 verb errors.',
    practiceQuestions: [
      {question: '1. Correct: "We have visited Abuja three months ago."', answer: '"We visited Abuja three months ago." (Finished time marker "ago" requires Simple Past.)'},
      {question: '2. Fill in for/since: "She has been teaching Chemistry ____ 2018, and she has mentored us ____ six months."', answer: '"since" 2018; "for" six months.'},
      {question: '3. Correct: "Wait here until the doctor will call your name."', answer: '"Wait here until the doctor calls your name." (Simple Present inside future time clause.)'},
      {question: '4. Correct: "He realized that he forgets his wallet at home."', answer: '"He realized that he had forgotten his wallet at home." (Earlier past action before realizing.)'},
      {question: '5. Why is "The scientist proved that the Earth orbited the Sun" usually written with "orbits"?', answer: 'Because the Earth orbiting the Sun is a timeless scientific truth, which remains in Simple Present even after a past reporting verb.'},
      {question: '6. Correct: "The soup is smelling delicious right now."', answer: '"The soup smells delicious right now." ("smell" used as a state/quality verb takes Simple Present.)'},
    ],
  },
  {
    id: 'ss1-english-t1-s5',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'english',
    order: 6,
    title: 'Oral English: Pure Vowels (1–12)',
    summary:
      'Complete guide to the 12 English monophthongs (pure vowels), long vs short pairs (/iː/ vs /ɪ/, /uː/ vs /ʊ/, /ɑː/ vs /æ/, /ɔː/ vs /ɒ/), central vowels /ɜː/, /ə/, /ʌ/, and WAEC Test of Orals minimal-pair recognition.',
    readMinutes: 19,
    notes: [],
    introduction:
      'English spelling rarely matches English pronunciation: "seat" and "sit", "food" and "foot", "bird" and "bed" look simple yet carry completely distinct vowel sounds that decide meaning—and WAEC Paper 3 (Test of Orals) awards heavy marks for spotting identical vowel sounds across different spellings! Because several local languages merge long and short vowel pairs, mastering the twelve pure vowels (monophthongs) transforms both spoken clarity and exam scores.',
    definitions: [
      {term: 'Monophthong (Pure Vowel)', meaning: 'A single, steady vowel sound produced with the tongue held in one unchanging position from start to finish (no glide).'},
      {term: 'Minimal Pair', meaning: 'Two words differing by only a single sound that changes meaning completely (e.g., "sheep /ʃiːp/" vs "ship /ʃɪp/", "pull" vs "pool").'},
      {term: 'Length Mark (ː)', meaning: 'Two triangular dots placed after an IPA vowel symbol indicating a tense, longer vowel duration (e.g., /iː/, /uː/, /ɑː/, /ɔː/, /ɜː/).'},
      {term: 'Schwa (/ə/)', meaning: 'The shortest, weakest unstressed neutral vowel sound in English, appearing in unstressed syllables like "about", "teacher", and "banana".'},
      {term: 'Front, Central & Back Vowels', meaning: 'Classification based on whether the front, middle, or back part of the tongue rises highest toward the roof of the mouth.'},
      {term: 'IPA (International Phonetic Alphabet)', meaning: 'Standardized symbol system assigning exactly one unambiguous symbol to every speech sound across languages.'},
    ],
    formulas: [
      {label: 'Five Long Monophthongs', expression: '/iː/ (seat)  |  /ɑː/ (park)  |  /ɔː/ (cord)  |  /uː/ (food)  |  /ɜː/ (bird)', notes: 'Always memorize WITH the colon length mark (ː)!'},
      {label: 'Seven Short Monophthongs', expression: '/ɪ/ (sit) | /e/ (bed) | /æ/ (cat) | /ɒ/ (pot) | /ʊ/ (put) | /ʌ/ (cup) | /ə/ (about)', notes: 'Crisper, shorter duration than long vowels.'},
      {label: 'Key Exam Pairing Trap', expression: '/iː/ ≠ /ɪ/  |  /uː/ ≠ /ʊ/  |  /ɑː/ ≠ /æ/  |  /ɔː/ ≠ /ɒ/  |  /ɜː/ ≠ /ʌ/', notes: 'Never pick a word by spelling alone—sound it out mentally!'},
    ],
    sections: [
      {
        heading: 'The Five Long vs Short Vowel Pairs Examiners Love',
        paragraphs: [
          'WAEC Paper 3 routinely hides the exact same vowel sound inside surprising spellings—for example, "quay", "people", "key", and "receive" ALL share /iː/! Compare these critical pairs aloud:',
        ],
        bullets: [
          '/iː/ (long): beat, key, quay, people, police, machine, receive, ceiling.',
          '/ɪ/ (short): bit, busy, women, village, build, pretty, mountain, English.',
          '/uː/ (long): fool, pool, shoe, soup, juice, tomb, blue, two, lose.',
          '/ʊ/ (short): full, pull, foot, good, book, wolf, woman, sugar, could.',
          '/ɔː/ (long): court, port, chalk, saw, four, daughter, board, war, law.',
          '/ɒ/ (short): cot, pot, watch, wash, cough, knowledge, yacht, swan, because.',
        ],
      },
      {
        heading: 'Mastering /æ/, /ɑː/, /e/, /ʌ/, /ɜː/ & Schwa /ə/',
        paragraphs: [
          'Two of the trickiest sounds for Nigerian learners are /ɜː/ (nurse, work, earth, journey) and the unstressed schwa /ə/ (above, mother, doctor). Notice /ɜː/ appears even when spelling has "o" ("word", "world"), "ea" ("learn", "early"), or "ou" ("journey", "courtesy").',
        ],
        bullets: [
          '/e/: bed, said, bread, many, any, bury, friend, leopard, guess.',
          '/æ/: cat, hat, plaid, plait, trap, badge, arrow (wide open jaw!).',
          '/ɑː/: car, heart, palm, laugh, clerk, half, aunt, calm, pass (silent "l" in palm/calm/half!).',
          '/ʌ/: cup, love, blood, flood, rough, young, cousin, money, onion, Monday.',
          '/ɜː/: bird, girl, word, work, nurse, church, search, heard, journey, colonel.',
          '/ə/: about, agree, banana, doctor, teacher, sailor, support, famous.',
        ],
      },
    ],
    typesList: [
      {name: 'Long (Tense) Pure Vowels (5)', description: '/iː/, /ɑː/, /ɔː/, /uː/, /ɜː/ — held longer with firmer lip/tongue posture.', example: 'seat, calm, sword, soup, learn.'},
      {name: 'Short (Lax) Pure Vowels (7)', description: '/ɪ/, /e/, /æ/, /ɒ/, /ʊ/, /ʌ/, /ə/ — clipped and relaxed.', example: 'sit, bread, cat, wash, book, blood, sofa.'},
      {name: 'Silent-Letter Spellings', description: 'Words whose spelling traps careless students.', example: 'clerk (/ɑː/), quay (/iː/), women (/ɪ/), leopard (/e/).'},
    ],
    characteristics: [
      'Pure vowels keep one fixed tongue shape (no slide toward another vowel like diphthongs do).',
      'English spelling "o" can hide /ʌ/ (son, love, worry), /ɜː/ (work, world), /ɪ/ (women), /ʊ/ (wolf), or /ɒ/ (pot)!',
      'The schwa /ə/ NEVER appears inside a stressed syllable.',
    ],
    advantages: [
      'Distinguishing long/short pairs prevents embarrassing confusion (leave/live, pool/pull, cart/cat, sheet/shit).',
      'Instant vowel-symbol matching unlocks 10–15 guaranteed marks on WAEC Test of Orals.',
    ],
    disadvantages: [
      'Pronouncing every word literally as spelled causes repeated wrong choices on tricky spellings like "plait", "bury", "colonel", and "flood".',
    ],
    table: {
      title: 'Complete Reference Chart of the 12 English Pure Vowels',
      headers: ['No.', 'IPA Symbol', 'Category', 'Key Example', 'Surprise WAEC Spellings'],
      rows: [
        ['1', '/iː/', 'Long front', 'seat', 'quay, people, police, debris, key'],
        ['2', '/ɪ/', 'Short front', 'sit', 'women, busy, village, build, pretty'],
        ['3', '/e/', 'Short front', 'bed', 'said, bury, friend, any, leopard'],
        ['4', '/æ/', 'Short front', 'cat', 'plait, plaid, marrow, match'],
        ['5', '/ɑː/', 'Long open', 'car', 'heart, clerk, calm, laugh, aunt'],
        ['6', '/ɒ/', 'Short back', 'pot', 'cough, wash, yacht, knowledge, swan'],
        ['7', '/ɔː/', 'Long back', 'port', 'broad, chalk, court, sword, war'],
        ['8', '/ʊ/', 'Short back', 'put', 'woman, wolf, could, sugar, bush'],
        ['9', '/uː/', 'Long back', 'food', 'shoe, tomb, soup, bruise, canoe'],
        ['10', '/ʌ/', 'Short central', 'cup', 'blood, flood, rough, onion, dove'],
        ['11', '/ɜː/', 'Long central', 'bird', 'word, journey, colonel, heard, earth'],
        ['12', '/ə/', 'Weak central', 'about', 'doctor, banana, colour, sofa'],
      ],
    },
    diagram: {
      title: 'Simplified English Pure Vowel Space (Tongue Position)',
      ascii:
        '            FRONT         CENTRAL        BACK\n' +
        '  HIGH:   /iː/  /ɪ/                     /ʊ/  /uː/\n' +
        '  MID:       /e/          /ɜː/  /ə/        /ɔː/\n' +
        '  LOW:       /æ/             /ʌ/         /ɑː/  /ɒ/',
      description: 'Approximate tongue height (high to low) and frontness (front to back) for all 12 English monophthongs.',
    },
    workedExamples: [
      {
        problem: 'Choose the word with the same vowel sound as the underlined part of "w**o**rk": (A) fork (B) storm (C) bird (D) blood.',
        steps: [
          'Sound out "work": /wɜːk/ (vowel is /ɜː/, NOT /ɔː/!).',
          'Check options: fork /fɔːk/, storm /stɔːm/, bird /bɜːd/, blood /blʌd/.',
          'Only "bird" shares /ɜː/.',
        ],
        answer: '(C) bird (/ɜː/).',
      },
      {
        problem: 'Choose the word with the same vowel sound as "w**o**men": (A) woman (B) lemon (C) busy (D) open.',
        steps: [
          '"women" is pronounced /ˈwɪmɪn/ — first vowel is short /ɪ/!',
          '"woman" = /ʊ/; "busy" = /ˈbɪzi/ (contains /ɪ/!).',
        ],
        answer: '(C) busy (/ɪ/).',
      },
    ],
    keyPoints: [
      'English has 12 pure vowels: 5 long (/iː/, /ɑː/, /ɔː/, /uː/, /ɜː/) and 7 short (/ɪ/, /e/, /æ/, /ɒ/, /ʊ/, /ʌ/, /ə/).',
      'Always learn high-frequency spelling traps: quay/people (/iː/), women/busy (/ɪ/), bury/said (/e/), flood/rough (/ʌ/), work/journey (/ɜː/).',
      'The schwa /ə/ only occurs in unstressed syllables ("a-bout", "doc-tor").',
      'Never rely on letters—test sounds by comparing with known anchor words (seat, sit, put, food, cup, bird).',
    ],
    topicSummary:
      'Pure vowels (monophthongs) hold a steady tongue position and split into five long and seven short sounds. Distinguishing minimal pairs like /iː/–/ɪ/ and /uː/–/ʊ/ alongside tricky English spellings (/ɜː/ in work, /ɪ/ in women, /ʌ/ in blood) secures clear speech and strong WAEC Paper 3 results.',
    practiceQuestions: [
      {question: '1. Group these words into /iː/ vs /ɪ/: quay, pretty, village, debris, receive, English.', answer: '/iː/: quay, debris, receive. /ɪ/: pretty, village, English.'},
      {question: '2. Which option shares the vowel sound of "bl**oo**d": (A) wood (B) pool (C) young (D) good?', answer: '(C) young (/ʌ/). ("wood/good" = /ʊ/; "pool" = /uː/.)'},
      {question: '3. Identify the vowel sound in the first syllable of "plait", "plaid", and "clap".', answer: 'Short front open vowel /æ/.'},
      {question: '4. Which word contains /e/: (A) meat (B) leopard (C) earth (D) heart?', answer: '(B) leopard (/ˈlepəd/).'},
      {question: '5. Pick the odd vowel out: cough, watch, wash, caught, knowledge.', answer: '"caught" (/ɔː/); all others contain short /ɒ/.'},
      {question: '6. Transcribe the vowel sound in the unstressed final syllable of "teacher", "doctor", and "banana".', answer: 'Schwa /ə/.'},
    ],
  },
  {
    id: 'ss1-english-t1-s6',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'english',
    order: 7,
    title: 'Vocabulary: Agriculture & Fishing',
    summary:
      'Domain-specific register for farming, soil management, livestock, crop rotation, mechanized agriculture, and inland/deep-sea fishing—tailored for WAEC cloze passages and reading comprehension.',
    readMinutes: 17,
    notes: [],
    introduction:
      'WAEC Paper 1 closes with a cloze passage testing whether you can select the exact technical word (register) belonging to a profession or activity—and Agriculture & Fishing are evergreen Nigerian syllabus themes! Knowing the difference between "tillage" and "weeding", "trawler" and "canoe", or "arable" and "pastoral" lets you score near-100% on contextual vocabulary questions.',
    definitions: [
      {term: 'Register', meaning: 'The specialized set of vocabulary, tone, and expressions naturally used within a particular field, occupation, or subject (such as farming, fishing, law, or medicine).'},
      {term: 'Arable Farming', meaning: 'Agricultural practice focused specifically on cultivating land to grow food or cash crops (e.g., yam, maize, cocoa, cassava).'},
      {term: 'Pastoral Farming', meaning: 'Raising domesticated livestock (cattle, sheep, goats) on pastures for meat, milk, hides, and wool.'},
      {term: 'Fallow Land', meaning: 'Cultivable farmland deliberately left unplanted for one or more seasons so its natural soil fertility can recover.'},
      {term: 'Trawler', meaning: 'A large motorized commercial fishing vessel equipped with a wide cone-shaped net dragged along the sea bed or mid-water.'},
      {term: 'Aquaculture (Fish Farming)', meaning: 'Controlled breeding and rearing of fish, prawns, or shellfish in artificial ponds, cages, or tanks (e.g., catfish farming).'},
    ],
    formulas: [
      {label: 'Cloze Passage Attack Rule', expression: 'Read whole paragraph → Check part of speech → Match domain collocation', notes: 'e.g., "____ the soil with a hoe" requires "till/plough", NOT "harvest"!'},
      {label: 'Collocation Pairings', expression: 'apply fertilizer | spray pesticide | cast a net | reap a harvest | rotate crops', notes: 'Memorize verb + noun pairs together.'},
    ],
    sections: [
      {
        heading: 'Core Crop & Livestock Farming Vocabulary',
        paragraphs: [
          'Agricultural activities move chronologically from land preparation to post-harvest storage. Grouping words along this timeline keeps cloze choices unmistakable:',
        ],
        bullets: [
          'Land prep: clearing, burning (slash-and-burn), tilling, ploughing, harrowing, ridging, mulching.',
          'Planting & care: sowing, broadcasting, transplanting, thinning, weeding, irrigation, manure, compost, fertilizer, herbicide, pesticide.',
          'Protection & pests: blight, drought, locusts, erosion, leaching, crop rotation, shifting cultivation, fallow.',
          'Harvest & storage: reaping, threshing, winnowing, barn, silo, granary, processing, bumper harvest.',
          'Livestock terms: poultry, dairy, ranch, pasture, fodder, vaccination, hatchery, brooding, herd, flock.',
        ],
      },
      {
        heading: 'Inland, Artisanal & Commercial Fishing Register',
        paragraphs: [
          'Fishing passages contrast small-scale artisanal fishing on rivers/creeks with mechanized deep-sea operations and modern pond aquaculture:',
        ],
        bullets: [
          'Vessels & gear: dugout canoe, paddle, trawler, seine net, cast net, gill net, hook and line, bait, sinker, float, harpoon, basket trap.',
          'People & places: fisherman/fisher, angler, fishmonger, jetty, harbour, lagoon, estuary, fishery, fish pond, hatchery.',
          'Operations & preservation: cast, haul, landing, fingerlings (baby fish), spawn, cold room, smoking, salting, sun-drying, canning.',
          '✗ Incorrect collocation: "The farmer *reaped* the fish with a plough." → ✓ Correct: "The fisherman *hauled* his catch using a seine net."',
        ],
      },
    ],
    typesList: [
      {name: 'Subsistence vs Mechanized Farming', description: 'Family-food smallholding with hoes/cutlasses vs tractor-driven large-scale production.', example: 'Combine harvesters and silos serve mechanized estates.'},
      {name: 'Mixed Farming', description: 'Combining crops and livestock on the same farm so manure fertilizes crops and crop waste feeds animals.', example: 'Maize stalks fed to cattle.'},
      {name: 'Artisanal vs Industrial Fishing', description: 'Canoe/cast-net coastal fishing vs ocean-going refrigerated trawlers.', example: 'Trawlers export frozen prawns.'},
    ],
    characteristics: [
      'Collocation precision wins cloze marks: farmers "apply" manure, "sow" seeds, "transplant" seedlings, and "prune" tree branches.',
      'Fish farmers stock ponds with "fingerlings", never "seedlings" or "chicks".',
      'Always check singular/plural and tense markers right beside each blank.',
    ],
    advantages: [
      'Strong register mastery lifts both Paper 1 cloze scores and descriptive/expository essay diction.',
    ],
    disadvantages: [
      'Picking near-synonyms from the wrong domain (e.g., "factory" instead of "granary" or "seedling" instead of "fingerling") forfeits easy marks.',
    ],
    table: {
      title: 'Agriculture vs Fishing Register Comparison',
      headers: ['Stage', 'Crop Farming Term', 'Livestock Term', 'Fishing / Aquaculture Term'],
      rows: [
        ['Young stock', 'seedling', 'chick / calf / kid', 'fry / fingerling'],
        ['Shelter / home', 'nursery / plot', 'pen / sty / ranch / coop', 'pond / cage / estuary'],
        ['Input / feed', 'fertilizer / compost', 'fodder / mash / hay', 'pelleted feed / bait'],
        ['Harvest verb', 'reap / harvest / pick', 'slaughter / shear / milk', 'haul / land / catch'],
        ['Storage', 'barn / silo / granary', 'abattoir / cold room', 'cold room / smoking kiln'],
      ],
    },
    diagram: {
      title: 'Seasonal Cloze Passage Vocabulary Flow',
      ascii:
        '  [Clearing & Ploughing] -> [Sowing / Transplanting] -> [Weeding & Irrigation]\n' +
        '                                                              |\n' +
        '  [Storage: Silo / Barn] <- [Threshing / Winnowing]  <-- [Reaping / Harvest]',
      description: 'Following the agricultural timeline helps predict which exact term belongs in each numbered cloze blank.',
    },
    workedExamples: [
      {
        problem: 'Fill the cloze blanks accurately: "After ploughing and making ridges, the farmers waited for the first rains to (1) ____ their maize seeds. When weeds threatened the young plants, they carried out thorough (2) ____, and finally stored the dried grains in a concrete (3) ____ to deter rodents."',
        steps: [
          'Blank (1): Action verb for placing seeds into soil → "sow" (or "plant").',
          'Blank (2): Action removing unwanted plants → "weeding".',
          'Blank (3): Concrete airtight grain storage structure → "silo" (or "granary").',
        ],
        answer: '(1) sow / plant; (2) weeding; (3) silo.',
      },
      {
        problem: 'Correct the misused register words: "The angler stocked his dam with seedlings and caught catfish using a sickle."',
        steps: [
          'Young fish = "fingerlings", not "seedlings".',
          'Fishing gear = "cast net" or "hook and line", not a crop-cutting "sickle".',
        ],
        answer: '"The fish farmer stocked his pond with fingerlings and harvested catfish using a seine net (or cast net)."',
      },
    ],
    keyPoints: [
      'Match words strictly to field: seedlings (crops), chicks/calves (livestock), fingerlings (fish).',
      'Distinguish grain storage (silo/granary), tuber storage (barn), and fish preservation (smoking/salting/cold room).',
      'Recognize environmental terms: leaching, erosion, fallow, blight, drought, crop rotation.',
      'Always read a cloze sentence BEFORE and AFTER each blank to lock onto exact collocations.',
    ],
    topicSummary:
      'Agriculture and fishing carry distinct technical registers covering land preparation, soil protection, crop harvesting, livestock rearing, and commercial or pond fishing. Pairing correct nouns and collocating verbs (sow seeds, stock fingerlings, haul nets, store in silos) guarantees strong performance in WAEC cloze passages and comprehension.',
    practiceQuestions: [
      {question: '1. Differentiate between "arable farming", "pastoral farming", and "aquaculture".', answer: 'Arable = growing crops; Pastoral = rearing livestock on pastures; Aquaculture = raising fish/shellfish in controlled ponds or cages.'},
      {question: '2. What is the difference between "fertilizer", "herbicide", and "pesticide"?', answer: 'Fertilizer supplies soil nutrients for growth; herbicide kills unwanted weeds; pesticide kills harmful insects/pests.'},
      {question: '3. Give the exact term for: (a) leaving farmland uncultivated to regain fertility, (b) baby fish used to stock a pond, (c) separating grain from chaff by wind.', answer: '(a) fallowing; (b) fingerlings; (c) winnowing.'},
      {question: '4. Choose the right word: "Commercial ocean vessels called (trawlers / tractors / ferries) drag large nets to haul tons of mackerel."', answer: 'trawlers.'},
      {question: '5. Name three traditional methods Nigerian fishers use to preserve fish without electricity.', answer: 'Smoking, salting, and sun-drying.'},
      {question: '6. Rewrite correctly: "During harvest, the farmers casted their nets to reap the cassava."', answer: '"During harvest, the farmers uprooted (or harvested) the cassava with hoes/cutlasses."'},
    ],
  },
  {
    id: 'ss1-english-t1-s7',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'english',
    order: 8,
    title: 'Informal & Semi-Formal Letters',
    summary:
      'Exact WAEC formatting, tone differences, salutation and complimentary close rules, paragraph planning, and a complete distinction-grade model informal letter.',
    readMinutes: 20,
    notes: [],
    introduction:
      'Letter writing is one of the smartest choices in WAEC Paper 2 because clear formatting earns effortless structure marks before you even impress the examiner with your content. Informal letters go to friends, siblings, and close relatives; semi-formal letters go to elders, teachers, family friends, or former principals whom you know personally yet address with respect. Mixing up their tones or closings ("Yours ever" to a headmaster!) costs immediate marks.',
    definitions: [
      {term: 'Informal Letter', meaning: 'A personal, friendly letter written to peers, siblings, or close relatives using natural conversational English, contractions, and warm closings.'},
      {term: 'Semi-Formal Letter', meaning: 'A courteous, respectful personal letter written to an adult acquaintance, teacher, pastor, or parent’s friend—warmer than formal letters, yet avoiding slang and excessive contractions.'},
      {term: 'Salutation', meaning: 'The opening greeting placed on the left margin after the date (e.g., "Dear Ada," or "Dear Mr. Okafor,").'},
      {term: 'Subscription (Complimentary Close)', meaning: 'The polite sign-off above the writer’s name (e.g., "Yours sincerely," / "Your loving nephew," followed by first name only for informal).'},
      {term: 'Tone', meaning: 'The writer’s attitude conveyed through word choice—relaxed and playful in informal letters; polite and measured in semi-formal letters.'},
      {term: 'Contractions', meaning: 'Shortened word pairs like "can’t", "I’m", "don’t" — acceptable in informal letters, sparingly used or avoided in semi-formal letters, forbidden in formal letters.'},
    ],
    formulas: [
      {label: 'Informal Format Rule', expression: '1 Address (top right) + Date → "Dear [First Name]," → Warm Intro + 3 Body Paras + Close → "Yours sincerely, [First Name ONLY]"', notes: 'Never write surname or signature in informal letters!'},
      {label: 'Semi-Formal Format Rule', expression: '1 Address + Date → "Dear [Title + Surname]," → Respectful Intro + Body + Close → "Yours sincerely, [Full Name]"', notes: 'Respectful tone; avoid slang like "guy", "gist", or "cool".'},
      {label: 'Date Punctuation Standard', expression: '12th October, 2026.  (Avoid 12/10/26!)', notes: 'Write month in full with comma before year.'},
    ],
    sections: [
      {
        heading: 'Key Differences Between Informal and Semi-Formal Letters',
        paragraphs: [
          'Both letter types use ONLY ONE address (the writer’s address in the top-right corner) and NO title/heading. What separates them dramatically is register, greeting, and closing name.',
        ],
        bullets: [
          '✗ Informal error: "Dear Sir," to your cousin, OR signing "Yours faithfully, Musa Garba." → ✓ Correct: "Dear Musa," ... "Yours ever, Tunde."',
          '✗ Semi-formal error: "Hey Mr. Ade, what’s up? I wanna tell you a crazy gist..." → ✓ Correct: "Dear Mr. Ade, I hope you and your family are in good health. I am writing to inform you..."',
          '✓ Never put an apostrophe in "Yours"! (✗ "Your’s sincerely" is a classic mechanical-accuracy penalty!)',
          'Punctuate the address consistently: either closed punctuation (commas + full stop on last line) or open punctuation—never mix randomly.',
        ],
      },
      {
        heading: 'Full Model Informal Letter (WAEC Standard)',
        paragraphs: [
          'Prompt: Write a letter to your friend in another school telling him/her about a memorable cultural festival held in your town recently.',
          '                                                    14, Unity Crescent,\n                                                    Gwarinpa,\n                                                    Abuja.\n                                                    18th October, 2026.',
          'Dear Kemi,\n     How are you keeping, and how are your preparations for the mid-term tests going? Everyone at home sends warm greetings. I couldn’t wait a day longer to tell you about the colourful New Yam Festival our town celebrated last Saturday—it was honestly the liveliest event I have witnessed all year!\n     The festival kicked off at ten in the morning inside the packed town square. Traditional drummers set the air buzzing while masquerades dressed in dazzling crimson and gold raffia danced skillfully across the arena. My younger brother nearly jumped out of his shoes when the tallest stilt-walker paused right beside our bench to salute the elders!\n     Beyond the spectacle, the highlight for me was tasting freshly pounded yam served with steaming egusi soup and roasted fish at the community pavilion. The elders also paused midway to remind us youths that the festival teaches gratitude, hard work, and respect for the land that feeds us. I realized how much heritage we risk losing if we only stare at our phones.\n     I took plenty of vibrant photos and saved some roasted plantain treats for when you visit during the Christmas break. Please tell me in your next letter how your school’s inter-house sports went. Give my best regards to Aunty Bimpe.\n                                                    Yours ever,\n                                                    Tolu.',
        ],
      },
    ],
    typesList: [
      {name: 'Informal Letter', description: 'Personal correspondence to friends, siblings, cousins.', example: 'Dear Chidi, ... Yours affectionately, Emeka.'},
      {name: 'Semi-Formal Letter', description: 'Respectful personal letter to elders, teachers, mentors.', example: 'Dear Mrs. Bello, ... Yours sincerely, Zainab Yusuf.'},
    ],
    characteristics: [
      'One address only (top-right corner); NEVER include the recipient’s address or a subject heading.',
      'Opening paragraphs exchange brief genuine pleasantries before stating the letter’s real purpose.',
      'Body paragraphs follow logical order—one central idea per paragraph—supported by vivid concrete details.',
    ],
    advantages: [
      'Natural warmth and personal anecdotes earn high marks under Content and Expression when appropriately pitched.',
      'Straightforward format makes informal letters reliable, fast scoring choices in Paper 2.',
    ],
    disadvantages: [
      'Sloppy slang ("lol", "u", "bro", "guy"), SMS abbreviations, or missing punctuation crush Mechanical Accuracy marks.',
      'Forgetting to add your first name ONLY (informal) or dropping respect in semi-formal letters lowers tone scores.',
    ],
    table: {
      title: 'Side-by-Side Format Check: Informal vs Semi-Formal',
      headers: ['Feature', 'Informal Letter', 'Semi-Formal Letter'],
      rows: [
        ['Number of Addresses', '1 (Writer’s address only)', '1 (Writer’s address only)'],
        ['Subject Heading?', 'None', 'None'],
        ['Salutation', 'Dear Tolu, / My dear sister,', 'Dear Mr. Okoro, / Dear Aunty Rose,'],
        ['Language & Contractions', 'Friendly, relaxed; contractions OK', 'Polite, respectful; minimal contractions, zero slang'],
        ['Complimentary Close', 'Yours ever, / Yours sincerely,', 'Yours sincerely, / Yours respectfully,'],
        ['Name Below Close', 'First name only (no surname)', 'Full name (first + surname, no signature needed)'],
      ],
    },
    diagram: {
      title: 'Visual Layout Blueprint (Top-Right Address, Left-Margin Body)',
      ascii:
        '                                         [Writer Address Line 1,]\n' +
        '                                         [Town / City,]\n' +
        '                                         [State.]\n' +
        '                                         [18th October, 2026.]\n' +
        '  Dear Kemi,\n' +
        '       [Greeting + purpose of letter — Paragraph 1]\n' +
        '       [Main detail / story — Paragraphs 2, 3, 4]\n' +
        '       [Warm closing + regards — Final paragraph]\n' +
        '                                         Yours ever,\n' +
        '                                         Tolu.',
      description: 'Clean traditional Nigerian WAEC layout: writer’s address and close aligned right, salutation flush left, every paragraph indented neatly.',
    },
    workedExamples: [
      {
        problem: 'Spot four format/tone errors in this closing to a former teacher: "Write back soon dude! Your’s faithfully, Chuka."',
        steps: [
          '1. "dude" is rude slang unsuitable for a teacher → replace with respectful farewell.',
          '2. "Your’s" wrongly adds an apostrophe → "Yours".',
          '3. "Yours faithfully" belongs only to formal "Dear Sir/Madam" letters → use "Yours sincerely,". ',
          '4. Semi-formal letters to teachers take FULL name → "Chuka Nwosu."',
        ],
        answer: '"I look forward to hearing from you soon. Yours sincerely, Chuka Nwosu."',
      },
      {
        problem: 'Draft a proper semi-formal opening paragraph thanking your uncle’s friend, Dr. Danjuma, for lending you textbooks.',
        steps: [
          'Use respectful salutation: "Dear Dr. Danjuma,"',
          'Open warmly with polite inquiry about health and family—no slang or SMS style.',
          'State purpose immediately in sentence two.',
        ],
        answer: '"Dear Dr. Danjuma, I hope this letter finds you and your family in excellent health. I am writing to thank you most sincerely for lending me your senior secondary Physics and Chemistry textbooks before my first-term examinations."',
      },
    ],
    keyPoints: [
      'Both informal and semi-formal letters take ONLY ONE address (writer’s) and NO heading.',
      'NEVER write "Your’s" — there is NO apostrophe in "Yours".',
      'Informal closes with first name ONLY; semi-formal closes with full name (no slang, polite tone).',
      'Spell out the full month in the date (e.g., 18th October, 2026.) and keep punctuation consistent.',
    ],
    topicSummary:
      'Informal letters connect peers and close relatives with warm conversational English, first-name sign-offs, and relaxed closings; semi-formal letters address respected adult acquaintances with polite tone, no slang, and full names. Both require one clean top-right address, full-word dates, clear paragraphs, and zero apostrophes in "Yours".',
    practiceQuestions: [
      {question: '1. Why is "Yours faithfully" wrong at the end of a letter addressed "Dear Mr. Balogun,"?', answer: '"Yours faithfully" is strictly paired with impersonal formal salutations ("Dear Sir/Madam"). Whenever a recipient’s name is used, write "Yours sincerely,".'},
      {question: '2. Punctuate this writer’s address correctly: "Plot 9 Unity Road Enugu Enugu State 5/11/26"', answer: 'Plot 9, Unity Road,\nEnugu,\nEnugu State.\n5th November, 2026.'},
      {question: '3. Identify the tone error: "Dear Aunty Ngozi, Thanks a ton for the cool shoes, hope you’re chilling!"', answer: 'Too much slang ("a ton", "cool", "chilling") for a semi-formal letter to an elder. Revise politely: "Thank you very much for the lovely pair of shoes. I hope you are doing well."'},
      {question: '4. How many words minimum does WAEC Paper 2 normally demand for an essay or letter?', answer: '450 words (writing below this draws a length penalty).'},
      {question: '5. State two differences between closing an informal letter and closing a semi-formal letter.', answer: 'Informal allows affectionate closes ("Yours ever", "Your loving friend") + first name only. Semi-formal uses respectful closes ("Yours sincerely", "Yours respectfully") + full name (first and surname).'},
      {question: '6. Explain why SMS abbreviations like "u", "pls", and "b4" must never appear even in an informal WAEC letter.', answer: 'WAEC still grades informal letters under Standard English mechanical accuracy and spelling; SMS shorthand is penalized heavily as spelling error.'},
    ],
  },
  {
    id: 'ss1-eng-2',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'english',
    order: 9,
    title: 'Tenses & Subject-Verb Agreement (Concord)',
    summary:
      'Integrated mastery of verb tense consistency combined with complex concord traps: compound subjects ("bread and butter"), fractional expressions, inverted sentences ("There is/are"), and relative-clause antecedent agreement.',
    readMinutes: 20,
    notes: [],
    introduction:
      'In real paragraphs and WAEC exam passages, verb tense errors and subject–verb agreement errors rarely arrive separately—they appear side by side inside inverted sentences ("Here comes/come..."), fractional statements ("Two-thirds of the class..."), and embedded relative clauses ("One of the girls who..."). Combining accurate tense selection with airtight concord turns shaky drafts into confident, distinction-level prose.',
    definitions: [
      {term: 'Inverted Sentence', meaning: 'A sentence where the verb precedes its true subject, often starting with "There", "Here", or a prepositional phrase (e.g., "On the hill stands an old tower").'},
      {term: 'Compound Subject (Single Idea)', meaning: 'Two nouns joined by "and" that fuse into one single dish, unit, or concept and take a singular verb (e.g., "Rice and stew IS delicious").'},
      {term: 'Fractional / Percentage Subject', meaning: 'Expressions like "half of", "two-thirds of", or "40% of" whose verb agrees with the noun immediately following "of".'},
      {term: 'Relative-Clause Concord', meaning: 'The rule that a verb inside a who/which/that clause agrees strictly with the antecedent directly before the relative pronoun.'},
      {term: 'Habitual Present', meaning: 'Simple present tense used for repeated routines, customs, or general facts (e.g., "The school bell rings at 7:45 a.m.").'},
      {term: 'Wish / Unreal Subjunctive', meaning: 'Using "were" instead of "was" after "wish" or "if" to express imaginary present conditions (e.g., "I wish she were taller").'},
    ],
    formulas: [
      {label: 'One of the + Plural + Who Rule', expression: 'One of the [plural] who + PLURAL VERB  |  The ONLY one of the [plural] who + SINGULAR VERB', notes: 'e.g., "She is one of the girls who SING." vs "She is the ONLY one who SINGS."'},
      {label: 'Fraction / Percent Rule', expression: '[Fraction / %] of [Uncountable/Singular] → SINGULAR | of [Countable Plural] → PLURAL', notes: '"Two-thirds of the milk IS sour." vs "Two-thirds of the students ARE here."'},
      {label: 'Inverted Verb Check', expression: 'Rearrange mentally: Subject → Verb', notes: '"There (is/are) two pens" → "Two pens ARE there."'},
    ],
    sections: [
      {
        heading: 'Four Advanced Concord & Tense Combinations',
        paragraphs: [
          'Test yourself on these four classic sentence frames that fool even strong readers when scanned too quickly:',
        ],
        bullets: [
          'Single-unit pair with "and": ✓ "Garri and soup IS my favourite lunch." / "Slow and steady WINS the race." (Two distinct items take plural: "A pen and a ruler ARE on the desk.")',
          'Relative clause trap: ✗ "He is one of the boys who speaks French well." → ✓ "He is one of the boys who speak French well." ("who" refers to "boys", plural!)',
          'Inverted "There/Here": ✗ "There was many cars blocking the gate." → ✓ "There were many cars blocking the gate."',
          'Unreal wish / past-tense mood: ✗ "I wish I was rich enough to travel." → ✓ "I wish I were rich enough to travel."',
        ],
      },
      {
        heading: 'Tense Harmony Inside Compound & Error-Correction Paragraphs',
        paragraphs: [
          'Notice how errors compound when a paragraph flips tense AND drops agreement simultaneously. Always read each sentence as a unit, anchor its time frame, and underline every subject–verb pair.',
        ],
        bullets: [
          '✗ Draft: "Yesterday, there was several power cuts, and everyone in the hostel complain loudly while the generator fail to start."',
          '✓ Edited: "Yesterday, there were several power cuts, and everyone in the hostel complained loudly while the generator failed to start."',
          'Why: "several power cuts" → plural "were"; "yesterday" anchors "complained" and "failed" in Simple Past.',
        ],
      },
    ],
    typesList: [
      {name: 'Compound Single-Idea Subject', description: 'Two nouns naming one meal, title, or adage → singular verb.', example: 'Law and order IS vital.'},
      {name: 'Fractional Subject', description: 'Depends strictly on whether the "of" noun is countable plural or uncountable.', example: '40% of the cake IS gone / 40% of the apples ARE gone.'},
      {name: 'Inverted "There/Here" Frame', description: 'Verb precedes subject; match the real noun after the verb.', example: 'Here COME the champions!'},
      {name: 'Unreal Condition / Wish', description: 'Uses past subjunctive "were" for all persons.', example: 'If I were you, I would revise.'},
    ],
    characteristics: [
      'Check the verb directly AFTER "who/which/that" by asking which noun actually performs that action.',
      'Titles of books, films, and countries ending in "-s" always take singular verbs ("The United States IS vast"; "Arrows of God IS on our list").',
      'Whenever editing an essay paragraph, run a dedicated 2-minute verb-and-subject sweep.',
    ],
    advantages: [
      'Combining tense accuracy with advanced concord eliminates the most frequent red-ink penalties in WAEC essays.',
    ],
    disadvantages: [
      'Skipping the antecedent check in "one of the ... who ..." almost always produces a wrong singular verb.',
    ],
    table: {
      title: 'High-Yield Error-Spotting Matrix: Tense + Concord',
      headers: ['Structure', '✗ Faulty Version', '✓ Corrected Version', 'Rule Applied'],
      rows: [
        ['One of the + who', 'She is one of the girls who loves art.', 'She is one of the girls who love art.', 'Antecedent "girls" is plural'],
        ['The only one + who', 'She is the only one of the girls who love art.', 'She is the only one of the girls who loves art.', 'Antecedent "only one" is singular'],
        ['Fraction + plural', 'Half of the chairs was broken.', 'Half of the chairs were broken.', '"chairs" is countable plural'],
        ['Inverted sentence', 'Under the bridge flows two rivers.', 'Under the bridge flow two rivers.', 'Real subject "two rivers" is plural'],
        ['Single dish', 'Beans and plantain are served hot.', 'Beans and plantain is served hot.', 'One combined dish'],
        ['Book title', 'Great Expectations are inspiring.', 'Great Expectations is inspiring.', 'Single book title'],
      ],
    },
    diagram: {
      title: 'Two-Pass Proofreading Loop for Every Verb',
      ascii:
        '  PASS 1 (TIME)   : Past / Present / Future?  --> Lock ALL verbs to anchor\n' +
        '  PASS 2 (NUMBER) : Singular or Plural head?  --> Match verb (-s vs base)\n' +
        '  PASS 3 (TRAPS)  : Check "There/Here", "one of the...who", "% of", "wish"',
      description: 'Quick three-step edit loop to inspect every finite verb in written compositions before submitting scripts.',
    },
    workedExamples: [
      {
        problem: 'Debug this sentence completely: "Two-thirds of the roof were leaking last week, and here come the carpenter who are going to fix it."',
        steps: [
          '"roof" is singular/uncountable → "was leaking" (not "were").',
          '"the carpenter" is singular → "comes" (not "come").',
          'Relative clause refers to singular "carpenter" → "who is going" (not "are").',
        ],
        answer: '"Two-thirds of the roof was leaking last week, and here comes the carpenter who is going to fix it."',
      },
      {
        problem: 'Choose the right forms: "Neither the coach nor his players (agrees / agree) with the referee, who (is / are) only one of the officials who (enforces / enforce) the new rule."',
        steps: [
          'Proximity matches plural "players" → "agree".',
          '"referee" is singular → "is".',
          '"one of the officials who..." → plural antecedent "officials" → "enforce".',
        ],
        answer: '"agree", "is", and "enforce".',
      },
    ],
    keyPoints: [
      'Rearrange "There/Here" and inverted sentences mentally to find the real subject after the verb.',
      'Use "One of the [plural] who + PLURAL verb", but "The ONLY one of the [plural] who + SINGULAR verb".',
      'Percentages and fractions obey the noun inside the "of" phrase.',
      'Combined dishes, adages, and titles ("rice and beans", "Great Expectations") take singular verbs.',
      'Use "were" for unreal wishes ("I wish I were") and keep past narratives consistently past.',
    ],
    topicSummary:
      'Advanced verb accuracy merges consistent tense sequencing with reliable concord across inverted clauses, percentages, compound single ideas, book titles, unreal wishes, and "one of the...who" constructions. Running a quick time-and-number sweep catches these errors before examiners do.',
    practiceQuestions: [
      {question: '1. Choose correctly: "Fifty percent of the water (is / are) polluted, and fifty percent of the fish (is / are) dead."', answer: '"is" (water = uncountable); "are" (fish = countable plural here).'},
      {question: '2. Choose correctly: "She is the only one of the finalists who (has / have) won before."', answer: '"has" (antecedent is "the only one").'},
      {question: '3. Fix: "The United Nations are headquartered in New York."', answer: '"The United Nations is headquartered in New York." (Single international organization.)'},
      {question: '4. Fix: "Across the stadium echoes the cheers of thousands."', answer: '"Across the stadium echo the cheers of thousands." (True subject = plural "cheers".)'},
      {question: '5. Fix: "If I was the governor, I will build more libraries."', answer: '"If I were the governor, I would build more libraries." (Second conditional unreal present.)'},
      {question: '6. Correct both tense and concord: "Before the rain start, the boys has already packed the tools."', answer: '"Before the rain started, the boys had already packed the tools."'},
    ],
  },
];
