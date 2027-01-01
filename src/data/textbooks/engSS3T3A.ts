import { LessonTopic } from '../../types';

export const ENG_SS3_T3A_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-eng-3',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'english',
    order: 17,
    title: 'Emphatic Stress & Final Exam Strategy',
    summary:
      'Decoding emphatic (contrastive) stress questions effortlessly via the mismatch rule, paired with pacing, option elimination, and final-week revision strategy for WAEC and JAMB English.',
    readMinutes: 13,
    notes: [],
    introduction:
      'Emphatic stress (also called contrastive stress) is among the most reliable mark-earners in WAEC Paper 3 (Test of Orals) and JAMB Use of English once you understand its exact logic. Whenever a speaker capitalises one word inside a sentence, they are rejecting an opposing claim specifically about THAT word. Therefore, the correct question option must contradict or replace ONLY the capitalised word while keeping every other word in the sentence unchanged. Combining this mechanical rule with disciplined exam pacing protects crucial final-term marks.',
    definitions: [
      {
        term: 'Emphatic (Contrastive) Stress',
        meaning:
          'Extra vocal loudness and pitch placed on a chosen word in a sentence to highlight it, express contrast, or correct a wrong assumption.'
      },
      {
        term: 'Mismatch Rule',
        meaning:
          'The golden test for emphatic stress: the correct question option swaps out the STRESSED word for a wrong alternative while keeping all unstressed words identical.'
      },
      {
        term: 'Focus Word',
        meaning:
          'The single capitalised content or function word receiving main nuclear stress in an emphatic-stress exam prompt.'
      },
      {
        term: 'Content Word',
        meaning:
          'Meaning-carrying words (nouns, main verbs, adjectives, adverbs) that normally receive sentence stress unless a function word is deliberately highlighted.'
      },
      {
        term: 'Function Word',
        meaning:
          'Grammatical glue words (pronouns, auxiliaries, prepositions, articles) that are unstressed by default but can carry emphatic stress for sharp contrast (e.g., "She bought HIS book").'
      },
      {
        term: 'Time Allocation Strategy',
        meaning:
          'Dividing exam minutes deliberately by section mark weight so high-value essays or comprehension passages are never rushed.'
      }
    ],
    formulas: [
      {
        label: 'Golden Emphatic Stress Rule',
        expression: 'Correct Question = [All UNSTRESSED words identical] + [WRONG substitute for CAPITALISED word]',
        notes: 'If an option mentions the capitalised word itself, ELIMINATE it immediately!'
      },
      {
        label: 'Function-Word Contrast',
        expression: '"I gave HER the ticket" → Question: "Did you give HIM the ticket?"',
        notes: 'Yes — pronouns, prepositions, and auxiliaries contrast cleanly too.'
      },
      {
        label: 'Negative Contrast',
        expression: '"Ada DID attend the meeting" → Question: "Did Ada fail to attend / skip the meeting?"',
        notes: 'Stressed "DID" asserts truth against a negative assumption.'
      }
    ],
    sections: [
      {
        heading: 'Applying the Mismatch Rule Without Guessing',
        paragraphs: [
          'Every emphatic stress item simulates a two-line correction dialogue: a listener asks a slightly wrong question, and the speaker replies by stressing the corrected fact. Suppose the prompt reads: "BOLA bought a blue car yesterday." Because BOLA is capitalised, the listener got the buyer wrong—so the right question must be "Did SADE buy a blue car yesterday?"',
          'Never pick an option that repeats the capitalised word verbatim ("Did Bola buy a RED car yesterday?"). That question stresses the colour ("blue" vs "red"), not the buyer. Check auxiliaries and prepositions just as carefully: if the prompt says "The book is UNDER the table", the question must swap "under" for "on", "beside", or "inside".'
        ],
        bullets: [
          'Prompt: "The governor visited KANO last week." → ✓ "Did the governor visit Abuja last week?" (Swaps KANO.)',
          '✗ Trap: "Did the governor visit Kano LAST MONTH?" (Keeps Kano — tests time instead!)',
          'Prompt: "MY brother won the trophy." → ✓ "Did YOUR brother win the trophy?" (Contrasts possessive.)',
          'Prompt: "Chidi will FLY to London." → ✓ "Will Chidi sail / drive to London?" (Contrasts mode of travel.)'
        ]
      },
      {
        heading: 'Final Exam Pacing & Score Protection Blueprint',
        paragraphs: [
          'Strong students lose grades in English examinations less from ignorance than from poor clock control. In WAEC Paper 2 (2 hours), protect 50 minutes for the Essay (never less than 450 words), 30 minutes for Comprehension, 30 minutes for Summary, and 10 minutes for proofreading. In Paper 1 Objective (1 hour / 80 questions), move swiftly at ~40 seconds per question, skipping stubborn items to revisit during the final 8 minutes.',
          'Before exiting any paper, run a fast mechanical sweep on your Essay: check opening salutation and closing, subject–verb concord, past vs present tense consistency, comma splices, missing punctuation, and spelling of high-frequency tricky words (accommodate, separate, definitely, occurrence, committee, government).'
        ]
      }
    ],
    typesList: [
      {
        name: 'Subject Contrast',
        description: 'Capitalised noun or pronoun correcting WHO performed the action.',
        example: '"TINA cooked dinner." → "Did Grace cook dinner?"'
      },
      {
        name: 'Verb / Action Contrast',
        description: 'Capitalised main verb correcting WHAT action occurred.',
        example: '"He SOLD the bicycle." → "Did he rent the bicycle?"'
      },
      {
        name: 'Auxiliary / Polarity Contrast',
        description: 'Capitalised helping verb ("DID", "HAS", "NOT") countering denial or wrong tense.',
        example: '"She HAS paid the fee." → "Has she refused to pay the fee?"'
      },
      {
        name: 'Preposition / Modifier Contrast',
        description: 'Capitalised preposition, adjective, or adverb correcting position, quality, or time.',
        example: '"Place it BEHIND the door." → "Should I place it in front of the door?"'
      }
    ],
    characteristics: [
      'Exactly one word is printed in ALL CAPS in every emphatic stress item',
      'The matching question contradicts only that capitalised word',
      'All other elements of the statement remain identical inside the winning option',
      'High-speed recognition frees extra time for trickier Oral vowel/consonant items'
    ],
    advantages: [
      'Virtually guaranteed 100% accuracy once the mismatch rule is internalised',
      'Takes under 15 seconds per item in both WAEC Paper 3 and JAMB CBT',
      'Structured pacing across Papers 1, 2, and 3 prevents unfinished essays or blank bubbles'
    ],
    disadvantages: [
      'Rushing causes candidates to pick options that repeat the stressed word',
      'Ignoring stressed function words ("HIS", "FROM", "IS") triggers careless errors',
      'Spending 70 minutes on an Essay starves Summary of marks it could easily win'
    ],
    table: {
      title: 'Emphatic Stress Pattern Matrix',
      headers: ['Stressed Element', 'Statement Prompt', 'Winning Question Option', 'Why It Wins'],
      rows: [
        ['Subject', 'UCHE passed the test.', 'Did Emeka pass the test?', 'Replaces Uche with Emeka'],
        ['Object', 'Ada bought a LAPTOP.', 'Did Ada buy a tablet?', 'Replaces laptop with tablet'],
        ['Adjective', 'He wore a RED tie.', 'Did he wear a blue tie?', 'Replaces red with blue'],
        ['Adverb', 'They left EARLY.', 'Did they leave late?', 'Replaces early with late'],
        ['Preposition', 'The cat slept UNDER the bed.', 'Did the cat sleep on the bed?', 'Replaces under with on'],
        ['Auxiliary', 'Musa DID lock the gate.', 'Did Musa fail to lock the gate?', 'Counters negative assumption']
      ]
    },
    diagram: {
      title: 'Emphatic Stress Instant Elimination Visual',
      ascii: `  STATEMENT:  "The choir sang  [ BEAUTIFULLY ]  at the wedding."
                                      |
             +------------------------+------------------------+
             |                                                 |
    Does option KEEP                                 Does option SWAP
    "beautifully"?                                   "beautifully" for
             |                                       "poorly / badly"?
             v                                                 |
       [ ELIMINATE ]                                           v
   (It tests the wrong slot!)                      Are ALL other words identical?
                                                   ("choir", "sang", "wedding")
                                                               |
                                                               v
                                                       [ SELECT OPTION ]`,
      description:
        'A two-second visual test verifying that the chosen question swaps out only the capitalised word while keeping every surrounding detail constant.'
    },
    workedExamples: [
      {
        problem:
          'Prompt: "Mr Bello’s daughter won the NATIONAL spelling bee." Pick the right option: (A) Did Mr Bello’s son win the national spelling bee? (B) Did Mr Bello’s daughter lose the national spelling bee? (C) Did Mr Bello’s daughter win the regional spelling bee? (D) Did Mr Ojo’s daughter win the national spelling bee?',
        steps: [
          'Locate the capitalised focus word: NATIONAL.',
          'Eliminate A, B, and D because each repeats "national".',
          'Confirm C swaps ONLY "national" → "regional" while keeping everything else unchanged.'
        ],
        answer: '(C) Did Mr Bello’s daughter win the regional spelling bee?'
      },
      {
        problem:
          'Prompt: "The principal promised to pay the winners TOMORROW." Which option fits? (A) Did the vice-principal promise to pay them tomorrow? (B) Did the principal refuse to pay them tomorrow? (C) Did the principal promise to pay them next month? (D) Did the principal promise to punish the winners tomorrow?',
        steps: [
          'Focus word is TOMORROW (time adverb).',
          'A, B, and D all keep "tomorrow" intact → eliminate all three.',
          'C replaces "tomorrow" with "next month" → exact match.'
        ],
        answer: '(C) Did the principal promise to pay them next month?'
      }
    ],
    keyPoints: [
      'The correct emphatic stress question ALWAYS omits/replaces the capitalised word.',
      'Check that every unstressed word (subject, verb, object, time) stays unchanged in the winning option.',
      'Stressed function words (MY, HIS, UNDER, DID, NOT) follow the exact same mismatch rule.',
      'In WAEC Paper 2, allocate ~50 min Essay, ~30 min Comprehension, ~30 min Summary, ~10 min Proofreading.',
      'In objective papers, skip stalled questions temporarily and protect finishing time.',
      'Always write a minimum of 450 words for WAEC essays to avoid length penalties.'
    ],
    topicSummary:
      'Emphatic stress yields dependable marks through the mismatch rule—picking the question that replaces only the capitalised word—while disciplined time allocation safeguards top scores across Papers 1, 2, and 3.',
    practiceQuestions: [
      {
        question: 'Prompt: "Kola repaired his FATHER’S radio." Write a matching emphatic-stress question.',
        answer: 'Did Kola repair his brother’s (or mother’s / uncle’s) radio?'
      },
      {
        question: 'Prompt: "The delegates arrived BY TRAIN." Write a matching question.',
        answer: 'Did the delegates arrive by bus (or by air / by road)?'
      },
      {
        question: 'Prompt: "She DOES understand the formula." Write a matching question.',
        answer: 'Does she fail to understand the formula? (or Doesn’t she understand the formula?)'
      },
      {
        question: 'Why must you immediately eliminate an option that repeats the capitalised word?',
        answer: 'Because emphatic stress answers a question that got that specific capitalised word wrong; repeating it means the question is testing a different part of the sentence.'
      },
      {
        question: 'What is the recommended time split for WAEC Paper 2 (120 minutes)?',
        answer: '50 minutes Essay, 30 minutes Comprehension, 30 minutes Summary, and 10 minutes final proofreading.'
      },
      {
        question: 'Identify the stressed word type in "The trophy stood BESIDE the portrait."',
        answer: 'A preposition (contrasting spatial position, e.g., beside vs above/under).'
      }
    ]
  },
  {
    id: 'ss3-english-t3-s1',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'english',
    order: 18,
    title: 'WAEC Paper 1 Objective Full Mock',
    summary:
      'Structured WAEC Paper 1 Objective mock covering Lexis & Structure, Synonyms/Antonyms, Idioms, Registers, Concord, and Prepositions with complete answer keys and explanations.',
    readMinutes: 15,
    notes: [],
    introduction:
      'WAEC Paper 1 (Objective: Lexis and Structure) contains 80 multiple-choice items to be completed in 60 minutes—an average of just 45 seconds per question. Its six recurring blocks test nearly opposite meaning (antonyms), nearest in meaning (synonyms), idioms, interpretation, structure/concord/tenses, and a specialist register cloze passage. Practising under genuine exam phrasing exposes personal blind spots in prepositions, phrasal verbs, and subtle near-synonyms well before exam day.',
    definitions: [
      {
        term: 'Nearest in Meaning (Synonym)',
        meaning:
          'Selecting the option matching the underlined word’s exact contextual sense, register, and part of speech inside the given sentence.'
      },
      {
        term: 'Most Nearly Opposite (Antonym)',
        meaning:
          'Selecting the option that cleanly reverses the underlined word’s contextual sense without drifting off into unrelated meaning.'
      },
      {
        term: 'Best Interpretation',
        meaning:
          'Decoding an idiomatic sentence or figurative expression into the plainest statement preserving speaker intention.'
      },
      {
        term: 'Distractor',
        meaning:
          'A deliberately plausible wrong option crafted to catch candidates using surface meaning, wrong collocation, or careless tense reading.'
      },
      {
        term: 'Phrasal Verb',
        meaning:
          'A verb combined with a preposition or adverb particle whose combined meaning often differs sharply from the base verb (e.g., "put off" = postpone).'
      },
      {
        term: 'Concord',
        meaning:
          'Strict grammatical agreement between subject and verb, pronoun and antecedent, or tense sequence across clauses.'
      }
    ],
    formulas: [
      {
        label: 'Pacing Benchmark',
        expression: '80 Objective Questions ÷ 60 Minutes = 45 Seconds Max per Item',
        notes: 'Finish Easy Pass first (25–30 min), Tackle Hard Pass next, Review last 5–8 min.'
      },
      {
        label: 'Antonym Trap Guard',
        expression: 'Check Polarity! Verify you did NOT pick a synonym by habit.',
        notes: 'Underline "OPPOSITE" or "NEAREST" on your question paper before each section.'
      },
      {
        label: 'Either / Neither Proximity Rule',
        expression: 'Verb agrees with the SUBJECT CLOSER to it ("Neither the teacher nor the students WERE late").',
        notes: 'Contrast with "together with / along with / as well as", which keep the FIRST subject’s verb.'
      }
    ],
    sections: [
      {
        heading: 'Timed Mini-Mock: Sections A–C (Antonyms, Synonyms & Idioms)',
        paragraphs: [
          'Section A — Most Nearly Opposite: (1) The governor’s speech was CONCISE and inspiring. (A) brief (B) verbose (C) sharp (D) lucid. (2) Heavy rainfall MITIGATED the severity of the drought. (A) worsened (B) softened (C) relieved (D) masked. (3) The witness gave a CANDID account of the dispute. (A) frank (B) evasive (C) clear (D) brief.',
          'Section B — Nearest in Meaning: (4) We must RELINQUISH outdated customs that harm citizens. (A) uphold (B) abandon (C) decorate (D) inspect. (5) Her RELUCTANT nod revealed lingering doubt. (A) eager (B) hesitant (C) firm (D) cheerful. (6) The auditor uncovered a FLAGRANT violation of procurement rules. (A) hidden (B) subtle (C) blatant (D) minor.',
          'Section C — Best Interpretation: (7) "By investing prematurely, Tobi put the cart before the horse." Meaning: (A) he worked diligently (B) he reversed the proper sequence of actions (C) he bought farm tools (D) he abandoned his business. (8) "The principal swept the complaints under the carpet." Meaning: (A) punished the offenders harshly (B) read them publicly (C) concealed and ignored them (D) delegated them to prefects.'
        ],
        bullets: [
          'Mock Key (1–4): 1-B (verbose = wordy), 2-A (worsened), 3-B (evasive), 4-B (abandon).',
          'Mock Key (5–8): 5-B (hesitant), 6-C (blatant), 7-B (reversed proper order), 8-C (concealed/ignored).'
        ]
      },
      {
        heading: 'Timed Mini-Mock: Section D (Structure, Concord & Prepositions)',
        paragraphs: [
          'Choose the option that best completes each sentence: (9) Neither the coach nor the players ___ happy with the referee’s ruling. (A) was (B) were (C) is (D) has been. (10) Scarcely had the siren sounded ___ the firefighters sped out of the bay. (A) than (B) when (C) while (D) then. (11) The principal, together with two senior tutors, ___ inspecting the hostel now. (A) are (B) were (C) is (D) have been. (12) She accused him ___ tampering with the ledger. (A) for (B) of (C) with (D) over.',
          'Answer Key (9–12): 9-B ("players" is closest to verb); 10-B ("Scarcely/Hardly... when", whereas "No sooner... than"); 11-C ("together with" does NOT compound the singular subject "principal"); 12-B (collocation: "accuse someone OF").'
        ]
      }
    ],
    typesList: [
      {
        name: 'Lexis — Antonyms & Synonyms',
        description: 'Measures precision vocabulary and resistance to plausible near-miss distractors.',
        example: 'mitigate ↔ worsen; flagrant ≈ blatant.'
      },
      {
        name: 'Sentence Interpretation',
        description: 'Translates idioms, proverbs, and figurative clauses into direct plain English.',
        example: '"under the carpet" → concealed to avoid embarrassment.'
      },
      {
        name: 'Structure & Concord',
        description: 'Tests agreement, inversion, conditionals, prepositions, question tags, and tense.',
        example: '"Hardly... when" vs "No sooner... than".'
      },
      {
        name: 'Register Cloze',
        description: 'Supplies 10–15 domain-locked words across an authentic institutional passage.',
        example: 'Economics, aviation, banking, judiciary, or public health.'
      }
    ],
    characteristics: [
      'Strictly objective multiple-choice format with 4 options (A–D)',
      'Heavy penalty for careless polarity errors between "opposite" and "nearest"',
      'Recurring high-frequency structure patterns (correlative conjunctions, subjunctive, tags)',
      'No negative marking — every blank bubble leaves free probability on the table'
    ],
    advantages: [
      'Mocking under real timing reveals speed bottlenecks before exam day',
      'Spotting recurring collocation pairings ("comply with", "abide by", "congratulate on") yields instant marks',
      'Eliminating two distractors quickly keeps pacing comfortably under 45 seconds per item'
    ],
    disadvantages: [
      'Habitually skimming instructions causes antonym-as-synonym mix-ups',
      'Shading misaligned bubbles on the OMR answer sheet after skipping a question destroys scores',
      'Second-guessing well-founded first answers under panic frequently changes right marks to wrong'
    ],
    table: {
      title: 'WAEC Paper 1 Section Breakdown & Top Traps',
      headers: ['Section', 'Typical Items', 'Target Time', 'No. 1 Candidate Trap'],
      rows: [
        ['1. Antonyms', '10', '7 min', 'Accidentally picking a synonym'],
        ['2. Best Completion (Lexis)', '10', '7 min', 'Choosing informal word over register match'],
        ['3. Idiom Interpretation', '10', '8 min', 'Literal reading of idiomatic nouns'],
        ['4. Synonyms', '10', '7 min', 'Ignoring tense/context shift of underlined word'],
        ['5. Structure & Concord', '25', '18 min', 'Wrong verb after "along with / neither...nor"'],
        ['6. Register Cloze', '15', '13 min', 'Filling blanks without reading whole passage']
      ]
    },
    diagram: {
      title: '60-Minute Objective Attack Loop',
      ascii: `[00–02 min] Check polarity headings ("OPPOSITE" / "NEAREST")
      |
      v
[02–42 min] PASS 1 — Answer confident items (~30 sec each)
      |      Skip stubborn ones; circle # lightly & guard OMR row!
      v
[42–54 min] PASS 2 — Solve skipped items via elimination
      |
      v
[54–60 min] FINAL SWEEP — Verify zero blank rows & no double shades`,
      description:
        'A timed objective workflow ensuring every confident mark is banked first, OMR rows never misalign, and zero questions are left blank.'
    },
    workedExamples: [
      {
        problem:
          'Choose the best option: "No sooner had the whistle blown ___ the crowd stormed the pitch." (A) when (B) than (C) before (D) while',
        steps: [
          'Spot the comparative opener: "No sooner" contains the comparative adjective "sooner".',
          'Recall the fixed correlative pairing: "No sooner... THAN" (vs "Hardly/Scarcely... WHEN").',
          'Verify sentence rhythm reads cleanly with "than".'
        ],
        answer: '(B) than'
      },
      {
        problem:
          'Pick the word MOST NEARLY OPPOSITE: "The chairman gave an EQUIVOCAL response to the allegation." (A) ambiguous (B) vague (C) unambiguous (D) hesitant',
        steps: [
          'Define "equivocal": intentionally ambiguous, unclear, open to two interpretations.',
          'Check polarity: need OPPOSITE, NOT synonym (eliminate A and B!).',
          'Match exact opposite: clear, single-meaning → "unambiguous".'
        ],
        answer: '(C) unambiguous'
      }
    ],
    keyPoints: [
      'Always circle section headers ("OPPOSITE" vs "NEAREST") before answering to avoid polarity slips.',
      'Master fixed correlatives: "No sooner... than", "Hardly/Scarcely... when", "Neither... nor", "Not only... but also".',
      'With "along with / as well as / together with", match the verb to the FIRST subject only.',
      'With "either... or / neither... nor", match the verb to the CLOSEST subject.',
      'Read whole cloze passages before shading any blanks.',
      'Double-check OMR row alignment whenever you skip a question temporarily.'
    ],
    topicSummary:
      'Conquering WAEC Paper 1 demands steady 45-second pacing, strict attention to antonym/synonym polarity, mastery of concord and correlative pairings, and disciplined elimination across all six objective sections.',
    practiceQuestions: [
      {
        question: 'Complete correctly: "Hardly had we stepped outside ___ the storm broke."',
        answer: 'when'
      },
      {
        question: 'Fix the preposition error: "The committee congratulated the champions for their victory."',
        answer: 'on ("congratulated the champions on their victory").'
      },
      {
        question: 'Give the exact antonym of "mitigate" in legal/health contexts.',
        answer: 'aggravate / worsen / exacerbate.'
      },
      {
        question: 'Choose the right verb: "The principal, as well as the bursar, (is / are) attending the summit."',
        answer: 'is (agrees with singular first subject "principal").'
      },
      {
        question: 'Supply the right question tag: "Nobody arrived before noon, ___?"',
        answer: 'did they?'
      },
      {
        question: 'Explain the idiom "to sit on the fence".',
        answer: 'To remain neutral and refuse to take a side in a dispute or decision.'
      }
    ]
  },
  {
    id: 'ss3-english-t3-s2',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'english',
    order: 19,
    title: 'WAEC Paper 2 Essay & Summary Mock',
    summary:
      'Complete WAEC Paper 2 simulation detailing the COEM marking rubric, a full timed essay prompt with model script, and a realistic WAEC summary passage with exact model answers.',
    readMinutes: 16,
    notes: [],
    introduction:
      'WAEC Paper 2 (Essay Writing, Comprehension, and Summary) accounts for half of your entire English Language grade. Examiners mark every essay across four weighted dimensions known as COEM—Content (10), Organisation (10), Expression (20), and Mechanical Accuracy (10)—totaling 50 marks. Equally crucial, Summary carries 30 marks and penalises mindless copying from the passage. Practising with full model scripts shows precisely what separates an A1 script from an average pass.',
    definitions: [
      {
        term: 'COEM Rubric',
        meaning:
          'WAEC’s four-part essay scoring scheme: Content (10), Organisation (10), Expression (20), and Mechanical Accuracy (10).'
      },
      {
        term: 'Mechanical Accuracy (MA)',
        meaning:
          'The 10-mark criterion penalising every spelling error, punctuation slip, concord fault, and tense mistake (typically −½ mark per error).'
      },
      {
        term: 'Mindless Lifting',
        meaning:
          'Copying verbatim sentences from a Summary passage instead of distilling concise ideas in your own grammatical sentences; earns severe deductions.'
      },
      {
        term: 'Summary Preamble',
        meaning:
          'A short introductory stem (e.g., "The causes of urban flooding are:") followed by cleanly separated, complete single-sentence points.'
      },
      {
        term: 'Word-Length Penalty',
        meaning:
          'Loss of Content and Organisation marks when a candidate writes substantially below WAEC’s 450-word minimum requirement.'
      },
      {
        term: 'Topic Sentence',
        meaning:
          'The clear opening sentence of each body paragraph announcing its central point before supporting evidence is developed.'
      }
    ],
    formulas: [
      {
        label: 'WAEC Paper 2 Marks Breakdown',
        expression: 'Essay (50) + Comprehension (20) + Summary (30) = 100 Marks in 120 Minutes',
        notes: 'Expression (20) is DOUBLE Content or Organisation — write cleanly and accurately!'
      },
      {
        label: 'Summary Sentence Formula',
        expression: '1 Required Point = 1 Concise Complete Sentence (NO examples, NO quotes, NO lists)',
        notes: 'Combining two points into one sentence risks losing the second mark if unclear.'
      },
      {
        label: 'Essay Length Check',
        expression: 'Target 470–550 words (approx. 10 words/line × 50 lines)',
        notes: 'Count lines × average words/line; stop comfortably over 450.'
      }
    ],
    sections: [
      {
        heading: 'Model Essay Opening & Blueprint (Formal Letter to Commissioner)',
        paragraphs: [
          'Prompt: "Write a letter to the Commissioner for Health in your state requesting urgent rehabilitation of the rural health centre in your community." (Note: 2 addresses, date, formal salutation, underlined/capitalised title, courteous formal tone, full-name closing.)',
          'Sample Opening (with Format): Sender’s address top-right (punctuated consistently), date below it; Recipient’s title & address top-left ("The Commissioner, Ministry of Health, State Secretariat, Enugu."); "Dear Sir,"; Title: "REQUEST FOR URGENT REHABILITATION OF AMOKWE RURAL HEALTH CENTRE"; Paragraph 1: "I write on behalf of the residents of Amokwe Community to appeal formally for the urgent rehabilitation and re-equipping of our primary health centre, which currently serves over twelve thousand inhabitants across four neighbouring villages."',
          'Body Outline: Paragraph 2 — Physical decay (leaking wards, broken borehole, unstable power threatening vaccine cold-chain); Paragraph 3 — Human cost (pregnant women travelling 28 km on bad roads, avoidable maternal emergencies); Paragraph 4 — Actionable request & community partnership (renovation, staffing two midwives, solar backup, plus community volunteer security). Closing: "Yours faithfully," [Signature] + Full Name (no title).'
        ]
      },
      {
        heading: 'Full WAEC Summary Mock Passage & Model Answers',
        paragraphs: [
          'Passage: "Across rapidly expanding African cities, uncollected plastic waste has evolved from a minor eyesore into a severe environmental crisis. During heavy rains, discarded sachets and bottles choke concrete gutters, forcing stormwater onto busy highways and into low-lying homes. Stagnant pools trapped in open plastic containers quickly turn into prime breeding sites for mosquitoes, fuelling seasonal malaria surges in crowded settlements. Furthermore, residents who burn heaps of plastic refuse release toxic fumes that irritate lungs and worsen asthma among children. Beyond health and flooding, municipal authorities spend billions yearly attempting to clear clogged drainage networks and repair waterlogged roads—funds that could otherwise expand schools and clinics. Addressing the menace demands practical reforms: enforcing producer take-back schemes, installing neighbourhood sorting bins, and promoting reusable cloth bags through public education."',
          'Question (a): In three sentences, one for each, state three negative effects of uncollected plastic waste mentioned in the passage. Model Answers: (i) Uncollected plastic waste blocks drainage channels, causing severe urban flooding. (ii) Water collected inside discarded plastics creates breeding grounds for mosquitoes, increasing malaria cases. (iii) Burning plastic heaps emits poisonous smoke that harms residents’ respiratory health. (Optional bonus point in passage: it drains huge public funds on cleanup and road repairs.)',
          'Question (b): In three sentences, one for each, state three measures proposed to curb plastic waste. Model Answers: (i) Manufacturers should be required to operate producer take-back programmes. (ii) Local authorities should provide community waste-sorting bins. (iii) Public enlightenment campaigns should encourage citizens to use reusable cloth bags.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Formal Letter',
        description: 'Requires two addresses, date, formal salutation, title, objective register, signature + full name.',
        example: 'Letter to a Commissioner, Principal, or Newspaper Editor.'
      },
      {
        name: 'Informal Letter',
        description: 'One address, date, warm salutation, contractions permitted, first-name closing ("Yours sincerely,").',
        example: 'Letter advising a younger sibling on study habits.'
      },
      {
        name: 'Speech / Article / Debate',
        description: 'Matches exact audience, venue, headline/vocatives, and persuasive or expository tone.',
        example: 'Speech delivered at an inter-house prize-giving day.'
      },
      {
        name: 'WAEC Summary Response',
        description: 'Pure distillation of requested points into crisp, numbered complete sentences with zero lifting.',
        example: '1 point = 1 self-contained grammatical sentence.'
      }
    ],
    characteristics: [
      'Zero tolerance for mechanical errors — every typo or concord slip drains the 10-mark MA pool',
      'Expression (20 marks) rewards varied sentence lengths, exact diction, and idiomatic maturity',
      'Summary answers omit statistics, illustrations, adjectives of flourish, and verbatim clauses',
      'Clear paragraph breaks and logical transitions maximise Organisation marks'
    ],
    advantages: [
      'Knowing the COEM weights focuses effort where the biggest marks actually sit (Expression = 20)',
      'Practising numbered one-sentence summaries virtually guarantees 24–28 / 30',
      'A 10-minute final proofread routinely rescues 3–5 marks from Mechanical Accuracy deductions'
    ],
    disadvantages: [
      'Writing under 450 words triggers automatic penalisation across multiple COEM categories',
      'Dropping headings or mixing formal/informal closings drops Organisation marks instantly',
      'Listing fragments or bulleted phrases instead of full sentences loses Summary marks'
    ],
    table: {
      title: 'WAEC Paper 2 Essay COEM Marking Guide',
      headers: ['Criterion', 'Max Marks', 'What Examiners Reward', 'Common Error Costing Marks'],
      rows: [
        ['Content (C)', '10', 'All prompt points fully & relevantly treated', 'Going off-topic or missing 1 of 2 prompt tasks'],
        ['Organisation (O)', '10', 'Exact format, logical paragraphs, linking words', 'Missing title/addresses, no conclusion, giant blocks'],
        ['Expression (E)', '20', 'Precise diction, varied syntax, apt tone/register', 'Slang, repetitive simple sentences, clumsy idioms'],
        ['Mechanical Accuracy (M)', '10', 'Clean spelling, punctuation, tense & concord', 'Careless typos, comma splices, missing capital letters']
      ]
    },
    diagram: {
      title: 'Zero-Lift Summary Distillation Pipeline',
      ascii: `[ORIGINAL PASSAGE SENTENCE]
 "Discarded sachets and bottles choke concrete gutters, forcing
  stormwater onto busy highways and into low-lying homes."
                           |
                           v
   [DROP EXAMPLES / ADJECTIVES: "sachets", "concrete", "busy"]
                           |
                           v
   [ABSTRACT CORE IDEA: "plastic clogs drains -> flooding"]
                           |
                           v
   [CLEAN COMPLETE SENTENCE (1 POINT = 1 SENTENCE)]
 "Uncollected plastic waste blocks drains and triggers urban flooding."`,
      description:
        'Shows how to strip concrete examples and decorative adjectives from a passage sentence before recasting the pure point in crisp original grammar.'
    },
    workedExamples: [
      {
        problem:
          'Diagnose why this summary answer loses marks: "Plastic waste is bad because discarded sachets and bottles choke concrete gutters and force stormwater onto busy highways, and it breeds mosquitoes."',
        steps: [
          'Check for mindless lifting: "discarded sachets and bottles choke concrete gutters..." copies verbatim.',
          'Check sentence count: bundles TWO separate points (flooding + mosquitoes) into one sentence.',
          'Rewrite as two clean, concise, original sentences.'
        ],
        answer:
          '(i) Plastic waste blocks drainage channels, causing urban flooding. (ii) Stagnant water inside discarded plastics creates breeding sites for mosquitoes.'
      },
      {
        problem:
          'Spot the 3 formal-letter format errors in: "Dear Mr Commissioner, ... Yours sincerely, Signature, Chidi."',
        steps: [
          'Check salutation: formal letter to an officeholder uses "Dear Sir," / "Dear Madam," (not "Dear Mr Commissioner").',
          'Check subscription: formal closing must be "Yours faithfully," (not "Yours sincerely,").',
          'Check name: formal letters require FULL name beneath the signature ("Chidi Okafor").'
        ],
        answer: 'Use "Dear Sir," (or "Dear Madam,"), close with "Yours faithfully,", add signature, and write full name "Chidi Okafor".'
      }
    ],
    keyPoints: [
      'Expression carries 20 of 50 essay marks — prioritise exact vocabulary, tone, and sentence variety.',
      'Aim for 470–550 words to stay safely above WAEC’s 450-word floor.',
      'Match exact letter format: formal = 2 addresses + Dear Sir/Madam + Title + Yours faithfully + signature + full name.',
      'In Summary, NEVER copy whole clauses verbatim; omit illustrations, names, and dates.',
      'Write strictly one complete grammatical sentence per requested summary point.',
      'Reserve 10 final minutes to hunt spelling, concord, capital letter, and comma-splice errors.'
    ],
    topicSummary:
      'Excelling in WAEC Paper 2 combines COEM-aware essay execution (450+ words, exact format, refined Expression, clean Mechanical Accuracy) with concise, original, one-point-per-sentence Summary writing.',
    practiceQuestions: [
      {
        question: 'List the four COEM criteria and their exact mark weights in a 50-mark WAEC essay.',
        answer: 'Content (10), Organisation (10), Expression (20), Mechanical Accuracy (10).'
      },
      {
        question: 'Why does "Yours faithfully," require a full name beneath the signature in a formal letter?',
        answer: 'Because the recipient is an official institution/officeholder who may not know the writer personally, making full identification mandatory.'
      },
      {
        question: 'Give one reason why copying a passage sentence verbatim in Summary loses marks.',
        answer: 'WAEC deducts marks for mindless lifting because Summary tests the candidate’s ability to extract and express core ideas in concise original grammar.'
      },
      {
        question: 'Convert this wordy excerpt into one clean Summary sentence: "Residents who burn huge smelly heaps of blue plastic release dangerous fumes that hurt lungs."',
        answer: 'Burning plastic refuse emits toxic smoke that damages human lungs.'
      },
      {
        question: 'State one quick method for counting essay words accurately without wasting exam time.',
        answer: 'Count the exact number of words in 3 average lines to get your words-per-line average, then multiply by total lines written.'
      },
      {
        question: 'Name three punctuation or concord slips commonly penalised under Mechanical Accuracy.',
        answer: 'Comma splices, subject–verb disagreement, missing apostrophes in contractions/possessives, or lower-case proper nouns.'
      }
    ]
  },
  {
    id: 'ss3-english-t3-s3',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'english',
    order: 20,
    title: 'WAEC Paper 3 Test of Orals Mock',
    summary:
      'Targeted WAEC Paper 3 mock drilling pure vowels, diphthongs, tricky consonants, silent letters, rhyme pairs, primary word stress, and emphatic stress with full IPA keys.',
    readMinutes: 14,
    notes: [],
    introduction:
      'WAEC Paper 3 (Test of Orals) tests 60 objective items in 45 minutes using Received Pronunciation (RP) standards—NOT regional Nigerian pronunciations. Candidates frequently miss marks when they rely on spelling ("plumber", "debt", "says") or everyday local vowel mergers (such as pronouncing "cut" and "caught" identically, or "ship" and "sheep" alike). Drilling actual IPA minimal pairs, silent letters, and suffix stress rules locks down quick, high-accuracy marks.',
    definitions: [
      {
        term: 'Received Pronunciation (RP)',
        meaning:
          'The standard British phonetic reference model used to mark WAEC Paper 3 Test of Orals and JAMB Oral English.'
      },
      {
        term: 'Minimal Pair',
        meaning:
          'Two words differing by only a single phoneme sound, used to sharpen listening/reading contrast (e.g., /ʃɪp/ "ship" vs /ʃiːp/ "sheep").'
      },
      {
        term: 'Diphthong',
        meaning:
          'A single vowel sound produced by gliding smoothly from one vowel position to another within the same syllable (e.g., /aɪ/ in "time", /eɪ/ in "gate").'
      },
      {
        term: 'Silent Letter',
        meaning:
          'A written letter in English orthography that is NOT pronounced in standard speech (e.g., "b" in "debt", "w" in "sword", "p" in "receipt").'
      },
      {
        term: 'Primary Word Stress',
        meaning:
          'The syllable spoken with the greatest loudness, length, and pitch inside a multisyllabic word (marked by ˈ before the syllable in IPA).'
      },
      {
        term: 'Rhyme Pair',
        meaning:
          'Two words sharing the exact same stressed vowel sound and all following consonant sounds, regardless of spelling (e.g., "through" and "blue" both end in /uː/).'
      }
    ],
    formulas: [
      {
        label: 'Key Suffix Stress Rules',
        expression: '-tion / -sion / -ic / -ial → Penultimate (2nd from end) | -ity / -ogy / -phy / -ate (3+ syll) → Antepenultimate (3rd from end)',
        notes: 'Examples: edu-CA-tion, eco-NOM-ic, pho-TOG-ra-phy, u-ni-VER-si-ty.'
      },
      {
        label: 'Noun vs Verb Two-Syllable Stress',
        expression: 'NOUN/ADJ → 1st Syllable (EX-port, CON-duct, RE-cord) | VERB → 2nd Syllable (ex-PORT, con-DUCT, re-CORD)',
        notes: 'A perennial WAEC favourite!'
      },
      {
        label: 'Tricky Past-Tense "-ed" Rule',
        expression: 'After voiceless (/p,k,f,s,ʃ,tʃ/) → /t/ | After voiced → /d/ | After /t, d/ → /ɪd/',
        notes: '"passed" = /pɑːst/ (/t/), "laughed" = /lɑːft/ (/t/), "begged" = /beɡd/ (/d/).'
      }
    ],
    sections: [
      {
        heading: 'Oral Mock Set A: Vowels, Diphthongs & Consonants',
        paragraphs: [
          'Pick the word with the SAME vowel sound as the bolded letters: (1) b**u**ry — (A) curry (B) merry (C) furry (D) hurry. (2) h**ea**rt — (A) hurt (B) earth (C) park (D) herd. (3) w**o**men — (A) open (B) hymn (C) home (D) loom. (4) **o**pen — (A) boat (B) born (C) hot (D) box.',
          'Pick the word with the SAME consonant sound: (5) **ch**ef — (A) church (B) chair (C) machine (D) match. (6) **g**enre — (A) judge (B) measure (C) gear (D) gin. (7) **th**ough — (A) thin (B) breathe (C) path (D) thank. (8) com**b** — (A) tab (B) debt (C) club (D) crib.',
          'Answer Key (1–8): 1-B (/e/ in both "bury" & "merry"); 2-C (/ɑː/ in "heart" & "park"); 3-B (/ɪ/ in "women" /wɪmɪn/ & "hymn"); 4-A (/əʊ/ in "open" & "boat"); 5-C (/ʃ/ in "chef" & "machine"); 6-B (/ʒ/ in "genre" & "measure"); 7-B (/ð/ in "though" & "breathe"); 8-B (silent "b" in both "comb" & "debt").'
        ]
      },
      {
        heading: 'Oral Mock Set B: Rhymes, Primary Stress & Emphatic Stress',
        paragraphs: [
          'Rhymes (same ending sound, ignoring spelling): (9) **through** — (A) tough (B) cough (C) queue (D) though. (10) **said** — (A) paid (B) red (C) raid (D) laid. (11) **aisle** — (A) bail (B) tile (C) seal (D) rail.',
          'Primary Stress (capitalised syllable): (12) **eduCATion** vs **PHOtograph** vs **reSERVation** — choose correct stress for **photograph**: (A) PHO-to-graph (B) pho-TO-graph (C) pho-to-GRAPH. (13) **referee**: (A) RE-fe-ree (B) re-FE-ree (C) re-fe-REE. (14) **economic**: (A) E-co-nom-ic (B) e-CO-nom-ic (C) e-co-NOM-ic.',
          'Answer Key (9–14): 9-C (/uː/); 10-B (/ed/ — "said" is /sed/!); 11-B (/aɪl/ — silent "s" in aisle); 12-A (PHO-to-graph); 13-C (re-fe-REE, French "-ee" ending draws stress!); 14-C (e-co-NOM-ic, "-ic" rule).'
        ]
      }
    ],
    typesList: [
      {
        name: 'Monophthongs (Pure Vowels)',
        description: '12 steady RP vowels contrasting length and tongue height (e.g., /ɪ/ vs /iː/, /ʊ/ vs /uː/, /ʌ/ vs /ɜː/).',
        example: '"cut" /ʌ/ vs "curt" /ɜː/ vs "cart" /ɑː/.'
      },
      {
        name: 'Diphthongs',
        description: '8 gliding vowels shifting cleanly across two tongue positions.',
        example: '"go" /əʊ/, "boy" /ɔɪ/, "fair" /eə/.'
      },
      {
        name: 'Fricatives & Affricates',
        description: 'Frequently confused consonant pairs: /θ/ vs /ð/, /ʃ/ vs /ʒ/, /tʃ/ vs /dʒ/.',
        example: '"thin" /θ/ vs "then" /ð/; "vision" /ʒ/ vs "mission" /ʃ/.'
      },
      {
        name: 'Stress & Rhyme Items',
        description: 'Rule-governed syllable prominence and spelling-independent rhyme matching.',
        example: '"says" /sez/ rhymes with "fez", not "days"!'
      }
    ],
    characteristics: [
      'Strictly governed by RP transcription rather than spelling letters or local accents',
      'Heavy focus on English orthography exceptions (bury, women, says, quay, corps, plumber)',
      'Clear morphological stress rules cover ~80% of primary stress items reliably',
      'Silent-letter items hide inside high-frequency everyday words'
    ],
    advantages: [
      'Mastering 20 classic exception words rescues massive Oral marks instantaneously',
      'Suffix stress rules (-tion, -ic, -ity, -ee, -eer) eliminate guesswork',
      'Minimal-pair drilling transfers directly into clearer spoken English delivery'
    ],
    disadvantages: [
      'Guessing sounds from spelling ("women" ≠ /oʊ/, "chord" ≠ /tʃ/) guarantees errors',
      'Applying local Nigerian vowel mergers confuses /ʌ/ vs /ɔː/ and /e/ vs /ɪ/',
      'Ignoring French loan endings (-ee, -eer, -esque, -ette) causes misplaced word stress'
    ],
    table: {
      title: 'Top 10 High-Frequency RP Exception Words (WAEC Paper 3)',
      headers: ['Word', 'Spelling Trap', 'True RP Sound', 'Rhymes With / Same Sound As'],
      rows: [
        ['women', 'looks like "o"', '/ˈwɪmɪn/ (vowel /ɪ/)', 'hymn / bin'],
        ['bury', 'looks like "u"', '/ˈberi/ (vowel /e/)', 'berry / merry'],
        ['says / said', 'looks like "ay/ai"', '/sez/, /sed/ (vowel /e/)', 'fez / red'],
        ['quay', 'looks like "ay"', '/kiː/ (vowel /iː/)', 'key / see'],
        ['colonel', 'looks like "ol"', '/ˈkɜːnəl/ (vowel /ɜː/)', 'kernel'],
        ['plumber', 'looks like "b"', 'silent "b" (/ˈplʌmə/)', 'summer'],
        ['chassis', 'looks like "ch/s"', '/ˈʃæsi/ (/ʃ/, silent "s")', 'lash + silent s'],
        ['receipt', 'looks like "p"', 'silent "p" (/rɪˈsiːt/)', 'seat / meet'],
        ['sword', 'looks like "w"', 'silent "w" (/sɔːd/)', 'board / cord'],
        ['suite', 'looks like "suit"', '/swiːt/ (vowel /iː/)', 'sweet / feet']
      ]
    },
    diagram: {
      title: 'Quick Primary Word Stress Locator Map',
      ascii: `  CHECK WORD ENDING FIRST:
    • -ee / -eer / -ette / -esque  --> LAST syllable     (ref-er-EE, en-gi-NEER)
    • -tion / -sion / -ic / -ial   --> 2nd from END      (ed-u-CA-tion, e-co-NOM-ic)
    • -ity / -ogy / -phy / -ate    --> 3rd from END      (ca-PAC-i-ty, bi-OL-o-gy)
    • 2-syllable NOUN vs VERB      --> Noun: 1st (CON-duct)
                                       Verb: 2nd (con-DUCT)`,
      description:
        'A visual rule strip allowing students to place primary stress accurately on unfamiliar multisyllabic words inside WAEC Paper 3.'
    },
    workedExamples: [
      {
        problem:
          'Which word has the SAME consonant sound as the underlined letter in "se**s**ame" / **z**oo vs "**ch**aos"? Identify /k/ in: (A) chalet (B) chorus (C) chase (D) chief',
        steps: [
          'Sound out "chaos": begins with voiceless velar plosive /k/.',
          'Check options: "chalet" = /ʃ/, "chase" = /tʃ/, "chief" = /tʃ/.',
          '"chorus" = /ˈkɔːrəs/ → begins with /k/!'
        ],
        answer: '(B) chorus'
      },
      {
        problem:
          'Identify the correctly stressed syllable for "photographer": (A) PHO-to-graph-er (B) pho-TO-graph-er (C) pho-to-GRAPH-er (D) pho-to-graph-ER',
        steps: [
          'Recognise the Greek family shift: PHO-to-graph (1st) → pho-TOG-ra-phy (2nd) → pho-TOG-ra-pher (2nd).',
          'Notice how adding "-er/-y" pulls stress forward one syllable onto "-TOG-".'
        ],
        answer: '(B) pho-TO-graph-er'
      }
    ],
    keyPoints: [
      'Judge every Oral English item by RP sound, never by written letters.',
      'Memorise high-frequency traps: women (/ɪ/), bury (/e/), says (/e/), quay (/iː/), suite (/iː/), colonel (/ɜː/).',
      'Watch silent letters closely: b (debt/comb/plumber), p (receipt/psychology), w (sword/answer), g (gnat/sign).',
      'Apply suffix stress rules: -tion/-ic = penultimate; -ity/-ogy = antepenultimate; -ee/-eer = final.',
      'Distinguish two-syllable noun (1st syllable) vs verb (2nd syllable) stress pairs.',
      'Check past-tense "-ed" endings by preceding sound voicing: /t/, /d/, or /ɪd/.'
    ],
    topicSummary:
      'Success in WAEC Paper 3 requires training the ear to Received Pronunciation minimal pairs, mastering classic silent-letter and spelling exceptions, and applying suffix stress rules across all 60 objective oral questions.',
    practiceQuestions: [
      {
        question: 'Which word rhymes with "quay": (A) pay (B) key (C) bay (D) toy?',
        answer: '(B) key (/kiː/).'
      },
      {
        question: 'Identify the exact vowel sound in the first syllable of "women" and give one word sharing it.',
        answer: '/ɪ/ — shared by "hymn", "busy", "village", or "bin".'
      },
      {
        question: 'State the silent consonant in each word: (a) receipt, (b) debt, (c) sword, (d) whistle.',
        answer: '(a) p, (b) b, (c) w, (d) t.'
      },
      {
        question: 'Mark the primary stress on both noun and verb forms of "record" and "present".',
        answer: 'Noun: RE-cord, PRE-sent. Verb: re-CORD, pre-SENT.'
      },
      {
        question: 'Give the consonant sound at the end of "laughed" and "washed".',
        answer: '/t/ in both (voiceless /f/ and /ʃ/ take voiceless /t/).'
      },
      {
        question: 'Place the primary stress on "refugee" and "democratic".',
        answer: 'ref-u-GEE (final "-ee" rule); dem-o-CRAT-ic (penultimate "-ic" rule).'
      }
    ]
  }
];
