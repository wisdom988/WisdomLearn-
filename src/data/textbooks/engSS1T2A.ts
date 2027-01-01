import type {LessonTopic} from '../../types';

export const ENG_SS1_T2A_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-english-t2-s1',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'english',
    order: 10,
    title: 'Diphthongs (13–20) & Consonants',
    summary:
      'The 8 English diphthongs (gliding vowels), voiced vs voiceless consonant pairs (24 consonants), notorious Nigerian English consonant traps (/θ/, /ð/, /ʃ/, /ʒ/, /tʃ/, /dʒ/, /ŋ/), and silent letters.',
    readMinutes: 20,
    notes: [],
    introduction:
      'Unlike pure vowels that keep one steady tongue position, diphthongs glide smoothly from one vowel sound to another inside a SINGLE syllable—like the slide in "bay" (/eɪ/), "boy" (/ɔɪ/), and "buy" (/aɪ/). Alongside them stand England’s 24 consonants, including voiced/voiceless pairs like /θ/ ("think") vs /ð/ ("this") and /ʃ/ ("ship") vs /ʒ/ ("measure"). Mastering all 8 diphthongs and 24 consonants completes the entire 44-sound map of WAEC Test of Orals.',
    definitions: [
      {term: 'Diphthong (Gliding Vowel)', meaning: 'A single-syllable vowel sound produced by smoothly gliding the tongue from a starting vowel position toward a second vowel target (8 in English).'},
      {term: 'Closing Diphthong', meaning: 'A diphthong gliding upward toward /ɪ/ or /ʊ/: /eɪ/, /aɪ/, /ɔɪ/, /əʊ/, /aʊ/.'},
      {term: 'Centring Diphthong', meaning: 'A diphthong gliding inward toward the central schwa /ə/: /ɪə/, /eə/, /ʊə/.'},
      {term: 'Voiced Consonant', meaning: 'A consonant produced while the vocal cords vibrate (feel a buzz on your throat: /b, d, g, v, ð, z, ʒ, dʒ, m, n, ŋ, l, r, j, w/).'},
      {term: 'Voiceless Consonant', meaning: 'A consonant produced without vocal-cord vibration (air whisper only: /p, t, k, f, θ, s, ʃ, tʃ, h/).'},
      {term: 'Silent Letter', meaning: 'A written letter in English spelling that carries zero spoken sound (e.g., b in "debt", k in "knight", l in "salmon", g in "gnat", w in "sword").'},
    ],
    formulas: [
      {label: '5 Closing Diphthongs', expression: '/eɪ/ (say) | /aɪ/ (my) | /ɔɪ/ (boy) | /əʊ/ (go) | /aʊ/ (now)', notes: 'Each counts as ONE syllable, never two!'},
      {label: '3 Centring Diphthongs', expression: '/ɪə/ (here) | /eə/ (care) | /ʊə/ (tour)', notes: 'All end softly in schwa /ə/.'},
      {label: 'Past "-ed" Ending Pronunciation', expression: 'After voiceless → /t/ (washed) | After voiced → /d/ (robbed) | After /t, d/ → /ɪd/ (wanted)', notes: 'Classic WAEC Paper 3 favourite!'},
    ],
    sections: [
      {
        heading: 'The 8 Diphthongs & Their Surprise Spellings',
        paragraphs: [
          'Paper 3 loves testing diphthongs disguised by unusual letter combinations:',
        ],
        bullets: [
          '/eɪ/: pay, cake, great, break, steak, eight, vein, ballet, gauge, gaol.',
          '/aɪ/: bike, tie, buy, eye, height, aisle, island, sign, type, guide.',
          '/ɔɪ/: boy, coin, boil, oyster, buoy, royal, rejoice.',
          '/əʊ/: go, soap, slow, sew, though, toe, soul, yolk, brooch (✗ NOT pronounced /o/ pure!).',
          '/aʊ/: cow, loud, house, plough, drought, bough, gown.',
          '/ɪə/: here, hear, deer, idea, weird, fierce, peer, souvenir.',
          '/eə/: care, hair, bear, pear, wear, their, there, prayer, mayor, heir.',
          '/ʊə/: pure, poor, tour, cure, sure, mature, during, jury.',
        ],
      },
      {
        heading: 'Consonant Contrasts & Silent-Letter Traps',
        paragraphs: [
          'Notice how voiced vs voiceless endings distinguish meaning—and how English hides silent consonants inside common academic words:',
        ],
        bullets: [
          '/θ/ (voiceless "th"): think, bath, tooth, cloth, path, author, breath, healthy.',
          '/ð/ (voiced "th"): this, bathe, clothe, breathe, mother, weather, smooth, although.',
          '/ʃ/ vs /ʒ/: ship, sugar, machine, nation, chef (/ʃ/) vs measure, treasure, beige, genre, vision, usual (/ʒ/).',
          '/tʃ/ vs /dʒ/: church, nature, question, righteous (/tʃ/) vs judge, giant, soldier, educate (/dʒ/).',
          '/ŋ/ (nasal "ng"): sing, ring, tongue, uncle, ink, bank (✗ Never pronounce /g/ in "singer" /ˈsɪŋə/!).',
          'Silent letters: debt, doubt, subtle, lamb, plumber (silent b); island, aisle, debris (silent s); receipt, psalm, cupboard (silent p); castle, listen, wrestle, fasten (silent t); honest, heir, hour (silent h).',
        ],
      },
    ],
    typesList: [
      {name: 'Plosives (Stops)', description: 'Brief air block then burst: /p, b, t, d, k, g/.', example: 'pat/bat, ten/den, cot/got.'},
      {name: 'Fricatives', description: 'Air squeezed through narrow gap: /f, v, θ, ð, s, z, ʃ, ʒ, h/.', example: 'fan/van, thin/then, sip/zip.'},
      {name: 'Affricates', description: 'Stop releasing into friction: /tʃ, dʒ/.', example: 'chin/gin, rich/ridge.'},
      {name: 'Nasals & Approximants', description: 'Air through nose (/m, n, ŋ/) or smooth glides (/l, r, j, w/).', example: 'wing, yellow, water.'},
    ],
    characteristics: [
      'A diphthong glides continuously inside ONE syllable (never split "go" or "boy" into two syllables).',
      'Watch "-ed" endings: "laughed" ends in /t/ (after voiceless /f/), "saved" in /d/ (after voiced /v/), "needed" in /ɪd/.',
      'Compare "bath" (/θ/ voiceless noun) with "bathe" (/ð/ voiced verb); "breath" (/θ/) with "breathe" (/ð/).',
    ],
    advantages: [
      'Mastering voiced/voiceless pairs and silent letters eliminates the trickiest WAEC Paper 3 consonant questions.',
    ],
    disadvantages: [
      'Pronouncing silent letters ("plumber", "receipt", "castle", "island") leads straight to wrong answers.',
    ],
    table: {
      title: 'High-Frequency Consonant & Diphthong Contrast Chart',
      headers: ['Target Sound', 'Anchor Word', 'WAEC Surprise Words', 'Watch Out For'],
      rows: [
        ['/eɪ/', 'say', 'great, gauge, ballet, vein', '"said" is /e/, NOT /eɪ/!'],
        ['/əʊ/', 'go', 'sew, soul, though, yolk', '"sew" ≠ "sue" (/uː/)!'],
        ['/eə/', 'air', 'heir, bear, their, pear', '"beer" is /ɪə/, NOT /eə/!'],
        ['/θ/ vs /ð/', 'thin vs then', 'bath (/θ/) vs bathe (/ð/)', 'Both use "th" spelling'],
        ['/ʃ/ vs /ʒ/', 'shoe vs vision', 'chef (/ʃ/) vs beige (/ʒ/)', 'Notice "s" in "measure" = /ʒ/'],
        ['/t/ vs /d/ (-ed)', 'worked vs played', 'passed (/t/), begged (/d/)', 'Check sound before -ed, not letter'],
      ],
    },
    diagram: {
      title: 'Voice-Box Check for Consonant Pairs',
      ascii:
        '  Place fingers lightly on your throat while holding the sound:\n' +
        '    NO vibration  (Voiceless): /p/  /t/  /k/  /f/  /θ/  /s/  /ʃ/  /tʃ/\n' +
        '    YES vibration (Voiced)   : /b/  /d/  /g/  /v/  /ð/  /z/  /ʒ/  /dʒ/',
      description: 'Physical finger-on-throat test proving voiced/voiceless consonant pairings in English.',
    },
    workedExamples: [
      {
        problem: 'Pick the word with the same consonant sound as the underlined part of "mei**s**ure" (mea**s**ure): (A) pressure (B) sugar (C) usual (D) mission.',
        steps: [
          '"measure" contains voiced palato-alveolar fricative /ʒ/.',
          'Check options: pressure /ʃ/, sugar /ʃ/, usual /ʒ/, mission /ʃ/.',
        ],
        answer: '(C) usual (/ʒ/).',
      },
      {
        problem: 'Identify the silent letter in each word: receipt, debris, castle, plumber, heir.',
        steps: [
          'receipt → /rɪˈsiːt/ (silent p); debris → /ˈdeɪbriː/ (silent s); castle → /ˈkɑːsl/ (silent t).',
          'plumber → /ˈplʌmə/ (silent b); heir → /eə/ (silent h).',
        ],
        answer: 'p, s, t, b, h.',
      },
    ],
    keyPoints: [
      'Memorize all 8 diphthongs: 5 closing (/eɪ, aɪ, ɔɪ, əʊ, aʊ/) and 3 centring (/ɪə, eə, ʊə/).',
      'Watch tricky words: great/gauge/sew/heir/chef/beige/soldier/island/receipt/castle.',
      'Pronounce past "-ed" as /t/ after voiceless sounds, /d/ after voiced sounds, and /ɪd/ only after /t/ or /d/.',
      'Always test consonant voicing mentally—never confuse "bath" (/θ/) with "bathe" (/ð/).',
    ],
    topicSummary:
      'English pairs 8 gliding diphthongs with 24 voiced and voiceless consonants to complete its 44-sound inventory. Knowing surprise spellings (sew, great, beige, chef, heir), silent letters (debt, receipt, castle, island), and "-ed" ending rules ensures fluent pronunciation and sharp WAEC Paper 3 performance.',
    practiceQuestions: [
      {question: '1. Which word shares the diphthong in "gr**ea**t": (A) meat (B) seat (C) vein (D) bead?', answer: '(C) vein (/eɪ/).'},
      {question: '2. State whether the "-ed" ending sounds like /t/, /d/, or /ɪd/ in: laughed, robbed, painted, kicked, loved.', answer: 'laughed /t/; robbed /d/; painted /ɪd/; kicked /t/; loved /d/.'},
      {question: '3. Group these words under /θ/ vs /ð/: author, mother, smooth, breath, breathe, path.', answer: '/θ/: author, breath, path. /ð/: mother, smooth, breathe.'},
      {question: '4. Identify the word with the same consonant sound as "ba**t**ch" /tʃ/: (A) chef (B) machine (C) question (D) ocean.', answer: '(C) question (/ˈkwestʃən/).'},
      {question: '5. Pick the silent letter in: sword, salmon, cupboard, whistle, pneumonia.', answer: 'sword (w), salmon (l), cupboard (p), whistle (t), pneumonia (p).'},
      {question: '6. Which word rhymes with "s**ew**": (A) due (B) new (C) go (D) chew?', answer: '(C) go (/əʊ/).'},
    ],
  },
  {
    id: 'ss1-english-t2-s2',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'english',
    order: 11,
    title: 'Phrasal Verbs & Prepositional Verbs',
    summary:
      'Idiomatic meanings of high-frequency WAEC phrasal verbs (put, take, turn, look, break, give, call), separable vs inseparable rules, pronoun placement, and fixed prepositional verbs (accuse of, congratulate on, refrain from).',
    readMinutes: 19,
    notes: [],
    introduction:
      'Take one tiny everyday verb like "put", attach a small particle, and its meaning flips completely: "put off" (postpone), "put out" (extinguish), "put up with" (tolerate), "put down" (humiliate). Phrasal verbs and fixed prepositional verbs dominate natural English conversation AND appear relentlessly in WAEC Paper 1 Lexis & Structure!',
    definitions: [
      {term: 'Phrasal Verb', meaning: 'A verb combined with an adverbial particle (and sometimes a preposition) that creates a single idiomatic meaning different from the literal words (e.g., "call off" = cancel).'},
      {term: 'Prepositional Verb', meaning: 'A verb permanently paired with a specific preposition required before its object (e.g., "rely on", "consist of", "apologize for").'},
      {term: 'Separable Phrasal Verb', meaning: 'A transitive phrasal verb allowing a noun object either between or after the verb and particle—but requiring a pronoun object strictly BETWEEN them (e.g., "turn it off").'},
      {term: 'Inseparable Phrasal Verb', meaning: 'A phrasal verb whose particle cannot be separated from the verb by an object (e.g., "run into a friend", NOT "run a friend into").'},
      {term: 'Three-Word Phrasal Verb', meaning: 'A verb + adverb + preposition combination acting as one inseparable idiom (e.g., "look forward to", "cut down on", "put up with").'},
      {term: 'Particle', meaning: 'A short word like up, down, off, out, in, over, or away functioning adverbially inside a phrasal verb.'},
    ],
    formulas: [
      {label: 'Separable Pronoun Law', expression: '✓ turn it off / pick her up    |    ✗ turn off it / pick up her', notes: 'Pronouns (it, him, her, them) ALWAYS sit in the middle of separable verbs!'},
      {label: 'Gerund After Preposition Rule', expression: 'look forward to + VERB-ing  |  object to + VERB-ing  |  refrain from + VERB-ing', notes: '✗ "I look forward to hear from you." → ✓ "I look forward to hearing from you."'},
      {label: 'No Extra Preposition Trap', expression: 'comprise (no "of") | discuss (no "about") | emphasize (no "on") | await (no "for")', notes: 'Classic WAEC error-spotting favourites!'},
    ],
    sections: [
      {
        heading: 'Separable vs Inseparable & High-Yield WAEC Verbs',
        paragraphs: [
          'Always learn phrasal verbs WITH a vivid example sentence rather than raw lists so you lock both meaning and preposition pattern together:',
        ],
        bullets: [
          'PUT: put off (postpone), put out (extinguish a fire), put up with (tolerate), put across (explain clearly).',
          'CALL: call off (cancel), call on (visit/invite to speak), call for (require/demand).',
          'TAKE: take off (remove clothes / plane departs), take after (resemble a parent), take over (assume control), take in (deceive / absorb).',
          'BREAK: break down (stop working / collapse emotionally), break out (start suddenly—war/fire/disease), break into (enter forcibly).',
          'LOOK: look into (investigate), look up to (admire), look down on (despise), look forward to (anticipate eagerly + -ing!).',
          'GIVE: give in (surrender), give up (stop trying), give away (reveal a secret / donate).',
        ],
      },
      {
        heading: 'Prepositional Errors Nigerian Candidates Commonly Make',
        paragraphs: [
          'Certain verbs strictly demand ONE fixed preposition in Standard English—swapping it for a local-translation habit loses Paper 1 marks immediately:',
        ],
        bullets: [
          '✓ congratulate ON (✗ for): "She congratulated him on his success."',
          '✓ prefer X TO Y (✗ than): "I prefer tea to coffee."',
          '✓ accuse OF (✗ for): "They accused him of theft."',
          '✓ guilty OF / charged WITH (different prepositions!): "charged with fraud; found guilty of fraud."',
          '✓ good AT / bad AT (✗ in): "He is good at Mathematics."',
          '✓ comply WITH / adhere TO / abstain FROM / consist OF (✗ "comprise of" is wrong!).',
          '✓ superior TO / inferior TO / senior TO (never "than"!).',
        ],
      },
    ],
    typesList: [
      {name: 'Separable Phrasal Verb', description: 'Object can sit between verb and particle; pronoun MUST sit between.', example: 'hand the form in / hand it in.'},
      {name: 'Inseparable Phrasal Verb', description: 'Object stays strictly after the particle.', example: 'look after the baby / look after her.'},
      {name: 'Three-Word Phrasal Verb', description: 'Always inseparable; ends with preposition taking noun or -ing.', example: 'get away with cheating.'},
      {name: 'Zero-Preposition Transitive Verb', description: 'Takes direct object with NO preposition at all.', example: 'discuss the plan; request a refund; await results.'},
    ],
    characteristics: [
      'Literal words mislead: "run out of" means "have none left", not "sprint outside".',
      'Transitive verbs like discuss, emphasize, stress, order, advocate, and comprise reject extra prepositions.',
      'Whenever "to" is a true preposition ("look forward to", "used to", "object to"), follow it with a noun or -ing gerund!',
    ],
    advantages: [
      'Natural phrasal verbs make dialogue, informal letters, and narratives lively and idiomatic.',
    ],
    disadvantages: [
      'Misusing prepositions ("congratulate for", "prefer than", "look forward to see") drops formal essay accuracy sharply.',
    ],
    table: {
      title: 'Fixed Preposition Quick-Correction Table',
      headers: ['Verb / Adjective', '✗ Incorrect Preposition', '✓ Correct Preposition', 'Sample Sentence'],
      rows: [
        ['congratulate', 'for', 'on', 'We congratulated her on winning.'],
        ['prefer ...', 'than', 'to', 'They prefer rice to yam.'],
        ['discuss', 'about', '(none)', 'We discussed the matter calmly.'],
        ['comprise', 'of', '(none)', 'The team comprises ten players.'],
        ['senior / junior', 'than', 'to', 'She is senior to me by two years.'],
        ['refrain / abstain', 'against', 'from', 'Refrain from spreading rumours.'],
      ],
    },
    diagram: {
      title: 'Pronoun Placement Check for Separable Phrasal Verbs',
      ascii:
        '  Full Noun Object :  "Put off [the meeting]"  OR  "Put [the meeting] off"\n' +
        '  Pronoun Object   :  "Put [it] off"   (✓)      |  "Put off [it]"  (✗ WRONG!)',
      description: 'With separable phrasal verbs, pronoun objects must always squeeze between the main verb and the particle.',
    },
    workedExamples: [
      {
        problem: 'Replace the underlined words with one accurate phrasal verb: (a) "The match was cancelled due to rain." (b) "She resembles her mother." (c) "Police are investigating the robbery."',
        steps: [
          'cancel = call off (passive: called off).',
          'resemble = take after (3rd person: takes after).',
          'investigate = look into (continuous: looking into).',
        ],
        answer: '(a) called off; (b) takes after; (c) looking into.',
      },
      {
        problem: 'Correct all errors: "I am looking forward to see you, after we discussed about the exam and congratulated him for his prize."',
        steps: [
          '"looking forward to" + gerund → "seeing".',
          '"discussed" takes no "about" → "discussed the exam".',
          '"congratulated" pairs with "on" → "on his prize".',
        ],
        answer: '"I am looking forward to seeing you, after we discussed the exam and congratulated him on his prize."',
      },
    ],
    keyPoints: [
      'Pronouns ALWAYS go in the middle of separable phrasal verbs ("turn it down", never "turn down it").',
      'Memorize "look forward to / object to / be used to" + -ing gerund.',
      'Drop redundant prepositions after discuss, emphasize, comprise, await, order, and request.',
      'Learn fixed pairs: congratulate ON, accuse OF, charged WITH, prefer TO, good AT, senior TO, abstain FROM.',
    ],
    topicSummary:
      'Phrasal verbs combine common verbs with particles to produce fresh idiomatic meanings (call off, put out, take after, break down), while prepositional verbs lock onto fixed prepositions (congratulate on, prefer to, abstain from). Following pronoun-placement rules and deleting redundant prepositions ("discuss about") prevents classic WAEC errors.',
    practiceQuestions: [
      {question: '1. State the meaning of: (a) put out (b) put off (c) put up with (d) give in.', answer: '(a) extinguish; (b) postpone; (c) tolerate; (d) surrender/yield.'},
      {question: '2. Fix: "The thief broke the house into and the police failed to pick up him."', answer: '"The thief broke into the house and the police failed to pick him up."'},
      {question: '3. Fix: "The panel comprises of five judges who will emphasize on honesty."', answer: '"The panel comprises five judges who will emphasize honesty."'},
      {question: '4. Fill in the prepositions: "He was accused ____ forgery, charged ____ fraud, and barred ____ contesting."', answer: 'of; with; from.'},
      {question: '5. Choose: "She is not used to (wake / waking) up so early."', answer: 'waking (here "to" is a preposition followed by a gerund).'},
      {question: '6. Rewrite using one phrasal verb: "Inflation caused the prices to rise sharply, so we must reduce our spending."', answer: '"Inflation pushed prices up, so we must cut down on our spending."'},
    ],
  },
  {
    id: 'ss1-english-t2-s3',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'english',
    order: 12,
    title: 'Active, Passive & Reported Speech',
    summary:
      'Transforming active sentences to passive voice across tenses (preserving tense and aspect), handling two-object and modal passives, and converting direct statements, questions, and commands into accurate indirect speech.',
    readMinutes: 20,
    notes: [],
    introduction:
      'Switching smoothly between active and passive voice lets you spotlight either the doer or the action—essential in science reports and journalism. Switching between direct and reported (indirect) speech lets you quote witnesses, officials, and story characters cleanly without cluttering paragraphs with quotation marks. Both transformations follow exact, predictable mechanical rules.',
    definitions: [
      {term: 'Active Voice', meaning: 'A sentence structure where the grammatical subject performs the action of the verb (e.g., "The prefect rang the bell").'},
      {term: 'Passive Voice', meaning: 'A structure where the object/receiver becomes the grammatical subject, formed with a form of "be" + past participle (V₃) (e.g., "The bell was rung by the prefect").'},
      {term: 'Direct Speech', meaning: 'Quoting a speaker’s exact spoken words enclosed in quotation marks (e.g., Ada said, "I am tired").'},
      {term: 'Reported (Indirect) Speech', meaning: 'Conveying what someone said without quotation marks, usually adjusting pronouns, verb tenses (backshift), and time/place words.'},
      {term: 'Backshift', meaning: 'Shifting verb tenses one step further into the past inside reported speech when the reporting verb is in the past tense (e.g., am → was; will → would; can → could).'},
      {term: 'Deictic Shift', meaning: 'Changing context-bound words of time and place in reported speech (now → then; today → that day; yesterday → the previous day; here → there).'},
    ],
    formulas: [
      {label: 'Universal Passive Formula', expression: 'New Subject (old Object) + [form of BE matching original tense] + V₃ (+ by Agent)', notes: 'Only transitive verbs (verbs with an object) can become passive!'},
      {label: 'Reported Statement Formula', expression: 'Speaker + said (that) / told [obj] (that) + shifted pronoun + backshifted verb', notes: 'Use "told" ONLY with an object ("told me"); never write "told that"!'},
      {label: 'Reported Question Order Rule', expression: 'Reporting Verb + if/whether OR wh-word + SUBJECT + VERB (statement order!)', notes: 'No question mark, and NO "do/did" auxiliary inversion!'},
    ],
    sections: [
      {
        heading: 'Transforming Active to Passive Without Shifting Tense',
        paragraphs: [
          'The golden rule of passive voice: KEEP the exact original tense by putting the verb "BE" into that tense, then attach the past participle (V₃).',
        ],
        bullets: [
          'Simple Present: "She cleans the hall." → "The hall IS cleaned by her."',
          'Present Continuous: "They are painting the wall." → "The wall IS BEING painted." (Never drop "being"!)',
          'Simple Past: "The dog bit the boy." → "The boy WAS bitten by the dog."',
          'Present Perfect: "He has written two letters." → "Two letters HAVE BEEN written."',
          'Modal: "We must obey the rules." → "The rules MUST BE obeyed."',
          '✗ Cannot passivize intransitive verbs: "The baby slept" / "He arrived" have no object → NO passive!',
        ],
      },
      {
        heading: 'Direct to Reported Speech: Statements, Questions & Commands',
        paragraphs: [
          'When the reporting verb is past ("said", "asked", "ordered"), shift pronouns, tenses, and time words logically—and undo question word order:',
        ],
        bullets: [
          'Statement: "I bought a book yesterday," she said. → She said that she HAD BOUGHT a book the previous day.',
          'Yes/No Question: "Do you like Physics?" he asked me. → He asked me IF I LIKED Physics. (✗ NOT "if did I like"!)',
          'Wh-Question: "Where are you going?" Mum asked. → Mum asked where I WAS going. (✗ NOT "where was I going"!)',
          'Command / Request: "Close the door!" the teacher ordered. → The teacher ordered us TO CLOSE the door. (Negative: "Don’t shout!" → ordered us NOT TO shout.)',
          '✗ "He told that he was sick." → ✓ "He said that he was sick." OR "He told ME that he was sick."',
        ],
      },
    ],
    typesList: [
      {name: 'Agentless Passive', description: 'Omits "by..." when the doer is unknown, obvious, or unimportant.', example: 'My bicycle was stolen last night.'},
      {name: 'Two-Object Passive', description: 'Verbs like give/send/award allow two valid passives.', example: 'She was given a medal / A medal was given to her.'},
      {name: 'Reported Statements', description: 'Uses "that" + backshifted clause.', example: 'He said that he would attend.'},
      {name: 'Reported Commands', description: 'Uses reporting verb + object + to-infinitive.', example: 'She advised me to revise.'},
    ],
    characteristics: [
      'Passive always contains BE (am/is/are/was/were/being/been/be) + Past Participle (V₃).',
      'In reported speech, if the reporting verb is PRESENT ("She says..."), do NOT backshift the tense!',
      'Time shifts: now→then, today→that day, tomorrow→the next/following day, yesterday→the day before, ago→before, this→that.',
    ],
    advantages: [
      'Passive voice maintains objective focus in lab reports and news headlines.',
      'Reported speech weaves spoken statements smoothly into narrative summaries without repetitive quotation marks.',
    ],
    disadvantages: [
      'Overusing passive voice produces stiff, evasive sentences hiding responsibility ("Mistakes were made").',
      'Keeping question inversion ("asked where was he") is one of the most penalized WAEC errors.',
    ],
    table: {
      title: 'Direct → Reported Speech Backshift Reference',
      headers: ['Direct Speech Tense', 'Reported Speech Tense (Past Reporting Verb)', 'Time Word Shift'],
      rows: [
        ['Simple Present ("I write")', 'Simple Past (she wrote)', 'today → that day'],
        ['Present Continuous ("am writing")', 'Past Continuous (was writing)', 'now → then'],
        ['Simple Past ("wrote")', 'Past Perfect (had written)', 'yesterday → the previous day'],
        ['Present Perfect ("have written")', 'Past Perfect (had written)', 'this week → that week'],
        ['Future ("will write")', 'Conditional (would write)', 'tomorrow → the next day'],
        ['Modal ("can / may / must")', 'could / might / had to', 'here → there'],
      ],
    },
    diagram: {
      title: 'Active ↔ Passive Cross-Flip',
      ascii:
        '  ACTIVE :   [The striker]   [scored]   [the winning goal]\n' +
        '                 Subject       Verb           Object\n' +
        '                     \\                      /\n' +
        '                      \\_______    ________/\n' +
        '                              X  (swap + BE + V₃)\n' +
        '  PASSIVE:   [The winning goal]  [was scored]  [by the striker]',
      description: 'Object moves to subject slot, verb transforms into BE (in same tense) + V₃, and original subject moves optionally to a "by" phrase.',
    },
    workedExamples: [
      {
        problem: 'Convert into passive voice: "The committee is reviewing the new rules carefully."',
        steps: [
          'Original object → new subject: "The new rules" (plural!).',
          'Original tense: Present Continuous ("is reviewing") → BE form: "are being".',
          'Past participle of "review": "reviewed".',
        ],
        answer: '"The new rules are being reviewed carefully by the committee."',
      },
      {
        problem: 'Convert into reported speech: "Have you finished your homework today?" my father asked me.',
        steps: [
          'Yes/No question → use "if" or "whether".',
          'Pronoun shift: "you/your" → "I/my".',
          'Statement word order + backshift Present Perfect → Past Perfect: "I had finished".',
          'Time shift: "today" → "that day". Drop question mark!',
        ],
        answer: '"My father asked me if (or whether) I had finished my homework that day."',
      },
    ],
    keyPoints: [
      'Passive formula: [BE in same tense] + Past Participle (V₃). Never forget "being" in continuous passives.',
      'Only transitive verbs take passive voice.',
      'Reported questions ALWAYS revert to Subject + Verb statement order with NO question mark.',
      'Never write "told that"; use "said that" OR "told [someone] that".',
      'Skip tense backshift when the reporting verb is present ("says") or the quote states a universal fact.',
    ],
    topicSummary:
      'Passive voice shifts focus to the action receiver using BE + past participle while preserving tense; reported speech integrates spoken statements, questions, and commands by adjusting pronouns, backshifting tenses, converting time words, and restoring statement word order inside indirect questions.',
    practiceQuestions: [
      {question: '1. Change to passive: "Someone has stolen my umbrella."', answer: '"My umbrella has been stolen."'},
      {question: '2. Change to active: "The essay will be marked by Mr. Ojo tomorrow."', answer: '"Mr. Ojo will mark the essay tomorrow."'},
      {question: '3. Report: "Don’t touch the hot wire!" the electrician warned us.', answer: '"The electrician warned us not to touch the hot wire."'},
      {question: '4. Correct: "She told that she knows where did he hide the key."', answer: '"She said that she knew where he had hidden the key."'},
      {question: '5. Report: "I am leaving for Kano tomorrow," Musa says.', answer: '"Musa says that he is leaving for Kano tomorrow." (Present reporting verb "says" — no backshift!)'},
      {question: '6. Give both passive forms of: "The principal awarded Ada a scholarship."', answer: '"Ada was awarded a scholarship by the principal." / "A scholarship was awarded to Ada by the principal."'},
    ],
  },
];
