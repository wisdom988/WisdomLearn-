import type {LessonTopic} from '../../types';

export const ENG_SS1_T3A_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-eng-3',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'english',
    order: 17,
    title: 'Comprehension, Summary & Letter Writing',
    summary:
      'Integrated Paper 2 workshop uniting active reading comprehension (factual, inferential, grammatical, vocabulary replacement), summary drafting, and matching letter types to exam prompts—with a complete worked passage.',
    readMinutes: 22,
    notes: [],
    introduction:
      'WAEC English Paper 2 rewards students who can switch effortlessly between three distinct reading-and-writing gears inside 120 minutes: crafting a well-structured 450-word letter or essay (50 marks), answering exact comprehension questions (20 marks), and writing razor-sharp summary sentences (30 marks). This integrated workshop walks step by step through one real passage and shows how to choose the best letter prompt under clock pressure.',
    definitions: [
      {term: 'Factual (Literal) Question', meaning: 'A comprehension question whose answer is stated directly inside the passage text.'},
      {term: 'Inferential Question', meaning: 'A comprehension question requiring you to deduce implied meaning, attitude, or cause from clues inside the passage.'},
      {term: 'Contextual Word Replacement', meaning: 'Substituting another word or short phrase matching BOTH the exact meaning AND the exact part of speech/tense/number of the target word in the passage.'},
      {term: 'Register Matching (Letters)', meaning: 'Aligning letter layout, salutation, vocabulary, and closing strictly to the reader (peer → informal; elder → semi-formal; official → formal).'},
      {term: 'Text-Evidence Anchor', meaning: 'Grounding every factual or inferential answer in details genuinely supported by the passage rather than personal guesswork.'},
      {term: 'Time Allocation Plan', meaning: 'Dividing the 2-hour Paper 2 exam purposefully: ~50 min Essay/Letter, ~35 min Comprehension, ~30 min Summary, ~5 min Proofread.'},
    ],
    formulas: [
      {label: 'Contextual Replacement Check', expression: 'Same Meaning  +  Same Word Class  +  Same Tense/Plurality  →  Drop-In Fit!', notes: 'Always test your replacement inside the original sentence aloud!'},
      {label: 'Paper 2 Clock Split (120 min)', expression: '50 min Composition  |  35 min Comprehension  |  30 min Summary  |  5 min Check', notes: 'Never starve the 30-mark Summary section at the end!'},
    ],
    sections: [
      {
        heading: 'Worked Integrated Passage: Comprehension + Vocabulary + Summary',
        paragraphs: [
          'PASSAGE: "When clean pipe-borne water finally reached Amokwu village, residents celebrated as though a heavy yoke had been lifted from their shoulders. Previously, women and schoolchildren trekked four kilometres every dawn to scoop murky stream water, often arriving exhausted and late for class. Worse still, waterborne illnesses like typhoid and cholera drained family savings on clinic bills every rainy season. Now, with three solar-powered boreholes humming quietly at the village square, attendance at primary school has climbed sharply, clinic visits have plummeted, and local women invest those reclaimed morning hours into thriving soap-making cooperatives."',
        ],
        bullets: [
          'Factual Q: How far did residents previously walk for water? → Ans: Four kilometres every dawn.',
          'Inferential Q: Why did school attendance rise after the boreholes opened? → Ans: Children no longer walked long distances at dawn or missed school due to fatigue and waterborne illness.',
          'Vocabulary Q: Replace "murky" (adj) → "muddy / cloudy / dirty". Replace "plummeted" (past verb) → "dropped sharply / fell rapidly" (✗ NOT "fall" — tense mismatch!).',
          'Summary Q: In THREE sentences, state the benefits Amokwu gained from clean water. → (a) Children attend school more regularly. (b) Cases of waterborne disease have dropped sharply. (c) Women use the saved time for income-generating soap businesses.',
        ],
      },
      {
        heading: 'Selecting the Right Letter Type Under Exam Pressure',
        paragraphs: [
          'Before putting pen to paper, underline TWO words in the exam prompt: WHO receives it, and WHAT you must achieve. Never pick a topic only because it sounds exciting—check whether you know its exact format and can write 450 strong words without padding.',
        ],
        bullets: [
          '"Write to your friend / cousin / sibling..." → Informal (1 address, no heading, Dear [First Name], Yours ever, [First Name]).',
          '"Write to your former principal / uncle’s friend / teacher..." → Semi-formal (1 address, no heading, Dear Mr./Mrs., Yours sincerely, [Full Name]).',
          '"Write to the Commissioner / Editor / Manager..." → Formal (2 addresses, heading, Dear Sir/Madam, Yours faithfully, signature + Full Name).',
        ],
      },
    ],
    typesList: [
      {name: 'Literal Comprehension', description: 'Direct recall from text clues.', example: 'State two illnesses named in the passage.'},
      {name: 'Inferential Comprehension', description: 'Reading between the lines logically.', example: 'What does the word "yoke" imply about fetching water?'},
      {name: 'Grammatical ID Question', description: 'Exact name and function of a quoted phrase/clause.', example: 'Adverbial clause of time modifying "celebrated".'},
      {name: 'Replacement Vocabulary', description: 'Slot-in synonym matching tense & class.', example: 'exhausted → worn out / fatigued.'},
    ],
    characteristics: [
      'Replacement answers must NOT break sentence grammar when slotted directly into the passage.',
      'Never include extra unrequested points inside a one-sentence summary.',
      'Write legibly in paragraphs and respect the 5-minute final proofreading window.',
    ],
    advantages: [
      'Budgeting Paper 2 time protects all 100 marks instead of rushing Summary in the final 10 minutes.',
    ],
    disadvantages: [
      'Replacing a past-tense verb with a present-tense synonym loses an effortless 1-mark vocabulary point.',
    ],
    table: {
      title: 'Paper 2 Section Strategy & Scoring Breakdown',
      headers: ['Section', 'Marks', 'Recommended Time', 'Top Mark-Saving Habit'],
      rows: [
        ['Section A: Essay / Letter', '50', '50 min', '450+ words, clean format, 1 idea per paragraph'],
        ['Section B: Comprehension', '20', '35 min', 'Exact tense/class match on word replacements'],
        ['Section C: Summary', '30', '30 min', '1 complete own-word sentence per point'],
        ['Final Sweep', '—', '5 min', 'Check dates, concord, spelling, full stops'],
      ],
    },
    diagram: {
      title: 'Slot-In Verification Test for Vocabulary Replacements',
      ascii:
        '  Original : "...clinic visits had [plummeted]..."   (past participle!)\n' +
        '  Try "drop"         --> "...had drop"    (✗ WRONG FORM!)\n' +
        '  Try "fallen sharply"--> "...had fallen sharply" (✓ EXACT MATCH!)',
      description: 'Testing candidate synonyms right inside the original passage catches tense, plurality, and word-class mismatches immediately.',
    },
    workedExamples: [
      {
        problem: 'In "as though a heavy yoke had been lifted from their shoulders", name the figure of speech and give its plain meaning.',
        steps: [
          '"as though" introduces a vivid comparison with an ox’s heavy neck beam (yoke) → simile (also metaphorical imagery).',
          'Plain meaning: a painful, exhausting burden had finally been removed.',
        ],
        answer: 'Simile. It means the residents felt relieved of a severe, exhausting daily burden.',
      },
      {
        problem: 'Match the correct letter format to: "Write a letter to your father’s close colleague thanking him for sponsoring your school fees."',
        steps: [
          'Recipient is a respected adult family acquaintance (not a close peer, not an unknown public official).',
          'Best fit: Semi-formal letter.',
        ],
        answer: 'Semi-formal letter: 1 top-right address, no heading, "Dear Mr./Dr. [Surname],", polite tone, "Yours sincerely, [Full Name]".',
      },
    ],
    keyPoints: [
      'Protect your clock: 50 min Essay, 35 min Comprehension, 30 min Summary, 5 min Proofread.',
      'Always test vocabulary replacements inside the exact passage sentence for tense and word-class fit.',
      'Explain figurative language plainly—never explain an image with another image.',
      'Match letter format accurately (1 address vs 2 addresses, heading, salutation, closing) before writing.',
    ],
    topicSummary:
      'Integrated Paper 2 mastery balances timed composition, exact comprehension (literal, inferential, figurative, grammatical, and slot-in vocabulary), and own-word complete-sentence summary drafting—all anchored cleanly inside the 120-minute exam clock.',
    practiceQuestions: [
      {question: '1. From the Amokwu passage, replace "thriving" (adj) and "reclaimed" (adj/participle) accurately.', answer: 'thriving → flourishing / prospering / booming; reclaimed → recovered / regained / saved.'},
      {question: '2. What is wrong with replacing "exhausted" with "tiredness" in "arriving exhausted for class"?', answer: '"exhausted" is an adjective; "tiredness" is a noun—fails the word-class slot-in test!'},
      {question: '3. Identify the grammatical name and function of "When clean pipe-borne water finally reached Amokwu village" modifying "celebrated".', answer: 'Adverbial clause of time; modifies the verb "celebrated".'},
      {question: '4. Give two signs that a comprehension question is inferential rather than literal.', answer: 'It uses stems like "Why do you think...", "What does this suggest about...", or requires combining clues from two sentences rather than copying one stated line.'},
      {question: '5. How many marks are awarded across Paper 2 Essay, Comprehension, and Summary respectively?', answer: 'Essay/Letter = 50 marks; Comprehension = 20 marks; Summary = 30 marks (Total = 100).'},
      {question: '6. State one reason a student should spend 3 minutes outlining a letter before starting Paragraph 1.', answer: 'Outlining prevents repetition, guarantees enough points for 450+ words, and ensures logical paragraph flow.'},
    ],
  },
  {
    id: 'ss1-english-t3-s1',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'english',
    order: 18,
    title: 'Word Stress & Emphatic Stress',
    summary:
      'Primary stress rules for two-syllable noun/verb shifts (REcord vs reCORD), suffix-driven stress shifts (-tion, -ic, -ity, -ee), and solving WAEC Paper 3 emphatic stress MCQs with the exact "Which question?" formula.',
    readMinutes: 19,
    notes: [],
    introduction:
      'In English, WHERE you place vocal force changes both meaning and grammar! Say RE-cord and you mean a music album or written file (noun); say re-CORD and you mean capturing sound (verb). In connected speech, placing extra force on ONE word (emphatic stress) spotlights exactly what information contradicts a hidden question. Learning stress rules turns WAEC Paper 3 into easy marks.',
    definitions: [
      {term: 'Word Stress', meaning: 'The extra loudness, pitch height, and length placed on one particular syllable inside a multisyllable word.'},
      {term: 'Syllable', meaning: 'A single beat or unit of pronunciation organized around one vowel sound (e.g., "ed-u-ca-tion" = 4 syllables).'},
      {term: 'Noun–Verb Stress Shift', meaning: 'Two-syllable homographs stressed on the FIRST syllable as nouns/adjectives (PRO-test, EX-port) and on the SECOND syllable as verbs (pro-TEST, ex-PORT).'},
      {term: 'Emphatic (Contrastive) Stress', meaning: 'Special prominence placed on one word inside a sentence to contrast it with an incorrect alternative or highlight what the listener got wrong.'},
      {term: 'Suffix Stress Rule', meaning: 'Predictable pattern whereby certain endings pull primary stress strictly onto the syllable right before them (-tion, -ic, -ity) or onto themselves (-ee, -eer, -ique).'},
      {term: 'Primary Stress Mark (ˈ)', meaning: 'A short raised vertical tick placed immediately before the stressed syllable in dictionary IPA transcriptions (e.g., /ɪɡˈzæm/).'},
    ],
    formulas: [
      {label: '2-Syllable Noun vs Verb Rule', expression: 'NOUN / ADJ → 1st syllable (ˈPREsent, ˈCONduct)  |  VERB → 2nd syllable (preˈSENT, conˈDUCT)', notes: 'Works for dozens of WAEC pairs: record, export, import, object, rebel, permit, increase, desert!'},
      {label: 'Penultimate (2nd-from-End) Suffixes', expression: '-tion / -sion / -ic / -ity / -ian / -ical → stress syllable IMMEDIATELY BEFORE suffix!', notes: 'eduCAtion, ecoNOmic, elecTRICity, poLItical.'},
      {label: 'Emphatic Stress MCQ Shortcut', expression: 'Correct question option MUST omit/replace ONLY the CAPITALIZED stressed word!', notes: 'All other words stay identical to the prompt sentence!'},
    ],
    sections: [
      {
        heading: 'Predictable Word-Stress Patterns for WAEC Paper 3',
        paragraphs: [
          'Instead of guessing syllable beats at random, apply three powerful rules covering over 70% of WAEC stress items:',
        ],
        bullets: [
          'Rule 1 (Noun vs Verb): ˈINcrease (noun) vs inˈCREASE (verb); ˈEXport vs exˈPORT; ˈOBject vs obˈJECT; ˈCONtract vs conˈTRACT; ˈREbel vs reˈBEL.',
          'Rule 2 (Stress right before suffix): -tion (in-for-MA-tion), -ic (scien-TI-fic), -ity (op-por-TU-ni-ty), -ious (de-LI-cious), -ian (li-BRA-ri-an).',
          'Rule 3 (Stress ON the suffix itself): -ee (em-ploy-EE, ref-e-REE), -eer (en-gi-NEER, vol-un-TEER), -ique (u-NIQUE, tech-NIQUE), -ese (Chi-NESE).',
          'Rule 4 (3rd syllable from end for -ate, -ise, -fy, -gy, -phy): DE-mo-crat, pho-TO-gra-phy, bi-O-lo-gy, GRA-ti-tude.',
        ],
      },
      {
        heading: 'How to Nail Every Emphatic Stress Question in 5 Seconds',
        paragraphs: [
          'In WAEC Paper 3, one word in the given sentence is printed in CAPITAL LETTERS. Ask yourself: "Which YES/NO or WH- question gives a WRONG fact ONLY on that capitalized word?"',
        ],
        bullets: [
          'Prompt: "MUSA bought a red bicycle yesterday."',
          '(A) Did Musa buy a blue bicycle yesterday? (✗ challenges "red", NOT "Musa"!)',
          '(B) Did ADE buy a red bicycle yesterday? (✓ challenges ONLY "Musa"! Correct!)',
          '(C) Did Musa sell a red bicycle yesterday? (✗ challenges "bought"!)',
          '(D) Did Musa buy a red bicycle last week? (✗ challenges "yesterday"!)',
          'Verify reply aloud: "No, MUSA bought a red bicycle yesterday!" → Perfect fit!',
        ],
      },
    ],
    typesList: [
      {name: 'Primary Word Stress', description: 'Strongest beat in a word.', example: 'COM-fort-a-ble (1st syllable!).'},
      {name: 'Grammatical Stress Shift', description: 'Moves beat forward/backward to signal noun vs verb.', example: 'ˈPERmit (n.) vs perˈMIT (v.).'},
      {name: 'Emphatic Stress', description: 'Sentence-level force correcting a specific wrong assumption.', example: 'She drove to LAGOS (not Abuja!).'},
    ],
    characteristics: [
      'Unstressed syllables in English typically weaken down to schwa /ə/ or short /ɪ/.',
      'Watch Nigerian-English stress traps: MA-dam (1st, NOT 2nd!), CA-len-dar (1st), CHAL-lenge (1st), DE-vel-op (2nd), IN-te-rest-ing (1st), e-LEC-tric (2nd), ma-TU-ri-ty (2nd).',
    ],
    advantages: [
      'Mastery of suffix stress rules and the emphatic-replacement test makes Paper 3 fast and highly predictable.',
    ],
    disadvantages: [
      'Transferring monotone syllable-timed stress from local languages hides natural English stress shifts.',
    ],
    table: {
      title: 'Common Suffix Stress Rules & Worked Examples',
      headers: ['Ending Pattern', 'Where Stress Falls', 'Examples (CAPS = stressed)'],
      rows: [
        ['-tion / -sion', 'Syllable before suffix', 'ex-a-mi-NA-tion, de-CI-sion'],
        ['-ic / -ical', 'Syllable before suffix', 'de-mo-CRA-tic, eco-NO-mi-cal'],
        ['-ity / -ety', 'Syllable before suffix', 'u-ni-VER-si-ty, so-CI-e-ty'],
        ['-gy / -phy / -try', '3rd syllable from end', 'bi-O-lo-gy, ge-O-gra-phy, CHE-mis-try'],
        ['-ee / -eer / -ique', 'ON the suffix itself', 'ref-e-REE, pi-o-NEER, u-NIQUE'],
        ['-ate / -ize (3+ syl.)', '3rd syllable from end', 'ED-u-cate, OR-ga-nize, AP-pre-ciate (2nd)'],
      ],
    },
    diagram: {
      title: 'Emphatic Stress Elimination Test',
      ascii:
        '  Sentence:  "Ada lent [TWO] novels to Bola."\n' +
        '  Target  :  Change ONLY "TWO"  --> Keep Ada, lent, novels, Bola EXACT!\n' +
        '  Option  :  "Did Ada lend FIVE novels to Bola?"   (✓ MATCHES!)\n' +
        '  Check   :  "No, Ada lent TWO novels to Bola."',
      description: 'The single valid question keeps every unstressed word intact and swaps only the capitalized word.',
    },
    workedExamples: [
      {
        problem: 'Mark primary stress on the right syllable: (a) photograph (b) photographer (c) photographic.',
        steps: [
          'photograph: 3 syllables, base noun → PHO-to-graph (1st).',
          'photographer: -er/-y family (3rd from end) → pho-TO-gra-pher (2nd).',
          'photographic: -ic rule (right before -ic) → pho-to-GRA-phic (3rd).',
        ],
        answer: 'PHO-to-graph | pho-TO-gra-pher | pho-to-GRA-phic.',
      },
      {
        problem: 'Emphatic stress: "The governor INSPECTED the new bridge." Which question matches?',
        steps: [
          'Capitalized word is the verb "INSPECTED".',
          'Correct option keeps "the governor" and "the new bridge" unchanged, replacing "inspected" with a different verb (e.g., "demolished", "avoided", "ignored").',
        ],
        answer: '"Did the governor IGNORE (or open/demolish) the new bridge?"',
      },
    ],
    keyPoints: [
      '2-syllable Noun/Adj = 1st syllable stress; Verb = 2nd syllable stress (REcord vs reCORD).',
      'Endings -tion, -ic, -ity pull stress directly onto the syllable immediately BEFORE them.',
      'Endings -ee, -eer, -ique, -ese take stress ON themselves.',
      'Emphatic stress shortcut: pick the ONLY option that swaps out the capitalized word while leaving all others intact.',
    ],
    topicSummary:
      'English word stress follows reliable grammatical and suffix rules (REcord/reCORD; before -tion/-ic/-ity; on -ee/-eer/-ique), while emphatic stress highlights one contrasted word in a sentence. Recognizing both patterns unlocks top marks in WAEC Test of Orals.',
    practiceQuestions: [
      {question: '1. Write the stressed syllable in capitals for: (a) refuse (noun = rubbish) (b) refuse (verb) (c) refugee (d) democracy.', answer: '(a) RE-fuse; (b) re-FUSE; (c) ref-u-GEE; (d) de-MO-cra-cy.'},
      {question: '2. Mark the stressed syllable in: "opportunity", "economic", "advantage", "Madam".', answer: 'op-por-TU-ni-ty; e-co-NO-mic; ad-VAN-tage; MA-dam.'},
      {question: '3. Emphatic stress: "My uncle travels to Kano BY TRAIN." Which question fits: (A) Does your uncle travel to Abuja by train? (B) Does your uncle travel to Kano by air? (C) Does your father travel to Kano by train?', answer: '(B) — changes ONLY "by train" to "by air".'},
      {question: '4. Emphatic stress: "The thief stole MY watch." Give the exact matching question.', answer: '"Did the thief steal YOUR (or Ade’s / her) watch?"'},
      {question: '5. Which word has primary stress on the FIRST syllable: (A) develop (B) calendar (C) police (D) advise?', answer: '(B) CA-len-dar.'},
      {question: '6. Explain how adding "-ic" shifts stress from "history" to "historic".', answer: '"History" carries stress on the 1st syllable (HIS-to-ry), whereas "-ic" pulls stress immediately before the suffix → his-TO-ric (2nd syllable).'},
    ],
  },
  {
    id: 'ss1-english-t3-s2',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'english',
    order: 19,
    title: 'Rhymes & Intonation Patterns',
    summary:
      'Perfect rhymes based purely on final stressed vowel + consonant sounds (not spelling!), rising vs falling vs fall-rise intonation tunes across statements, questions, lists, and question tags.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Do "rough" and "dough" rhyme? Look at the letters and you might say yes—say them aloud and they clash completely (/rʌf/ vs /dəʊ/)! Meanwhile "weigh" and "day" share zero final letters yet rhyme perfectly (/eɪ/)! Similarly, English intonation (the musical rise and fall of the voice) tells listeners whether you are giving a firm order, asking a polite question, or genuinely checking a fact.',
    definitions: [
      {term: 'Rhyme', meaning: 'Identity of final stressed vowel sound and all following consonant sounds in two words, regardless of spelling (e.g., "height" /haɪt/ and "bite" /baɪt/).'},
      {term: 'Intonation', meaning: 'The rising and falling pitch melody across a spoken clause or sentence conveying grammatical type and speaker attitude.'},
      {term: 'Falling Tune (↘)', meaning: 'Pitch dropping downward on the final stressed syllable—standard for statements, commands, WH-questions, and exclamations.'},
      {term: 'Rising Tune (↗)', meaning: 'Pitch climbing upward at the end—standard for Yes/No questions, polite requests, and non-final list items.'},
      {term: 'Question Tag', meaning: 'A short closing question attached to a statement (e.g., "You revised, didn’t you?"); falling tone seeks agreement, rising tone expresses genuine doubt.'},
      {term: 'Eye Rhyme (False Rhyme)', meaning: 'Words that look identical in spelling yet sound totally different—a classic WAEC trap (e.g., "love/move", "cough/bough", "bread/bead").'},
    ],
    formulas: [
      {label: 'Falling Tune (↘) Uses', expression: 'Statements | Commands | WH-Questions | Certain Question Tags', notes: 'e.g., "Where do you live? ↘" — WH-questions FALL!'},
      {label: 'Rising Tune (↗) Uses', expression: 'Yes/No Questions | Unfinished Clauses | Polite Requests | Uncertain Question Tags', notes: 'e.g., "Are you ready? ↗" — Yes/No questions RISE!'},
      {label: 'List Intonation Rule', expression: 'Item 1 (↗),  Item 2 (↗),  Item 3 (↗),  and Final Item (↘)', notes: 'Rise keeps the listener waiting; fall signals the list is done!'},
    ],
    sections: [
      {
        heading: 'Mastering Rhymes: Trust Sounds, Never Letters!',
        paragraphs: [
          'WAEC Paper 3 tests rhymes by hiding eye-rhyme traps beside surprising true rhymes. Strip away the initial consonant(s) (onset) and compare ONLY the phonetic ending (rime):',
        ],
        bullets: [
          '✓ True rhymes with surprise spelling: weigh/grey/ballet (/eɪ/); debt/met/sweat (/et/); aisle/smile/style (/aɪl/); queue/blue/shoe (/uː/); tomb/room/womb (/uːm/); flood/blood/bud (/ʌd/).',
          '✗ Eye-rhyme traps (DO NOT rhyme!): rough (/ʌf/) vs cough (/ɒf/) vs bough (/aʊ/) vs though (/əʊ/) vs through (/uː/)!',
          '✗ Watch silent endings: "limb" (/lɪm/) rhymes with "him", NOT "climb" (/klaɪm/).',
        ],
      },
      {
        heading: 'Intonation Patterns & Question Tags',
        paragraphs: [
          'Remember the surprising WH-question rule: learners often lift WH-questions upward, yet Standard English drops WH-questions downward unless asking someone to repeat!',
        ],
        bullets: [
          'Statement (↘): "The principal arrived early. ↘"',
          'Command (↘): "Close your notebooks now. ↘"',
          'WH-question (↘): "What is your name? ↘" (Rise ONLY for polite echo: "What did you say? ↗")',
          'Yes/No question (↗): "Did you lock the gate? ↗"',
          'Polite request (↗): "Could you pass the salt, please? ↗"',
          'Question tag rule: Positive statement → negative tag ("It’s cold, isn’t it?"). Negative statement → positive tag ("She isn’t coming, is she?").',
        ],
      },
    ],
    typesList: [
      {name: 'Falling Tune (↘)', description: 'Signals completeness, authority, or certainty.', example: 'Stand up. ↘ / How old are you? ↘'},
      {name: 'Rising Tune (↗)', description: 'Signals uncertainty, continuation, or politeness.', example: 'Is Musa here? ↗ / When it rains, ↗ we wait. ↘'},
      {name: 'Perfect Rhyme', description: 'Exact vowel + tail consonant match from last stressed syllable.', example: 'bear / share / stair / heir.'},
    ],
    characteristics: [
      'Two words rhyme ONLY if BOTH the vowel AND every final consonant sound match identically ("cat/cap" do NOT rhyme).',
      'Always use the same auxiliary verb inside question tags (or "do/does/did" when no auxiliary exists: "He plays well, doesn’t he?").',
    ],
    advantages: [
      'Sound-based rhyming beats eye-rhyme traps effortlessly, while clean pitch tunes make spoken English sound natural and authoritative.',
    ],
    disadvantages: [
      'Using spelling to solve Paper 3 rhyme questions falls straight into "-ough" and "-ead" traps.',
    ],
    table: {
      title: 'Sentence Type ↔ Intonation Tune Chart',
      headers: ['Utterance Type', 'Intonation Tune', 'Example'],
      rows: [
        ['Simple statement', 'Falling (↘)', 'Nigeria gained independence in 1960. ↘'],
        ['Command / Instruction', 'Falling (↘)', 'Submit your scripts immediately. ↘'],
        ['WH-question (normal)', 'Falling (↘)', 'When does the term begin? ↘'],
        ['Yes/No question', 'Rising (↗)', 'Have you paid the fee? ↗'],
        ['List items (non-final → final)', '↗, ↗, ... ↘', 'She bought pens, ↗ books, ↗ and rulers. ↘'],
        ['Uncertain question tag', 'Rising (↗)', 'You’re coming tomorrow, aren’t you? ↗'],
      ],
    },
    diagram: {
      title: 'Famous "-ough" Eye-Rhyme Split Chart',
      ascii:
        '  SAME 4 LETTERS "-ough"  ==>  5 COMPLETELY DIFFERENT RHYMES!\n' +
        '    rough / tough   -->  /ʌf/   (rhymes with "cuff")\n' +
        '    cough           -->  /ɒf/   (rhymes with "off")\n' +
        '    bough / plough  -->  /aʊ/   (rhymes with "cow")\n' +
        '    though / dough  -->  /əʊ/   (rhymes with "go")\n' +
        '    through         -->  /uː/   (rhymes with "blue")',
      description: 'Proves visually why rhyme tests must evaluate IPA sounds, never matching letters.',
    },
    workedExamples: [
      {
        problem: 'Pick the word that rhymes with "c**ou**rse": (A) worse (B) purse (C) force (D) nurse.',
        steps: [
          '"course" = /kɔːs/ (vowel /ɔː/ + /s/).',
          'worse/purse/nurse all contain /ɜː/. Only "force" = /fɔːs/ matches!',
        ],
        answer: '(C) force (/fɔːs/).',
      },
      {
        problem: 'Supply the correct question tag and likely tune (↗ vs ↘): "Nobody told you the truth, ____?" (genuinely unsure).',
        steps: [
          '"Nobody" makes the statement NEGATIVE → tag must be POSITIVE ("did they?").',
          'Note pronoun for indefinite "nobody" in tags is always "they"!',
          'Genuine uncertainty → Rising tune (↗).',
        ],
        answer: '"...did they? ↗"',
      },
    ],
    keyPoints: [
      'Judge rhymes strictly by spoken ending sounds (vowel + final consonants), never spelling.',
      'Master the 5 "-ough" rhymes and common eye-rhyme traps (love/move, bread/bead, great/meat).',
      'Statements, commands, and normal WH-questions take Falling tune (↘); Yes/No questions and polite requests take Rising tune (↗).',
      'Indefinite negative subjects ("nobody", "nothing", "rarely") take POSITIVE tags ("did they?", "is it?").',
    ],
    topicSummary:
      'True English rhymes match final stressed vowel and consonant sounds regardless of spelling—defeating "-ough" and eye-rhyme traps. Intonation shapes meaning through falling tunes (statements, commands, WH-questions) and rising tunes (Yes/No questions, polite requests, non-final list items, uncertain tags).',
    practiceQuestions: [
      {question: '1. Which word rhymes with "h**ei**ght": (A) weight (B) eight (C) kite (D) gate?', answer: '(C) kite (/aɪt/). (The others end in /eɪt/.)'},
      {question: '2. Which word rhymes with "t**o**mb": (A) comb (B) bomb (C) zoom (D) home?', answer: '(C) zoom (/uːm/).'},
      {question: '3. State the normal intonation tune for: (a) "Who broke the flask?" (b) "May I open the window?" (c) "Put down your pen."', answer: '(a) Falling ↘; (b) Rising ↗; (c) Falling ↘.'},
      {question: '4. Complete the tag: "Let’s revise together, ____?" and "I am late, ____?"', answer: '"shall we?"; "aren’t I?".'},
      {question: '5. Pick the eye-rhyme pair that does NOT rhyme: (A) sew/glow (B) dead/head (C) love/prove (D) great/late.', answer: '(C) love (/ʌv/) vs prove (/uːv/).'},
      {question: '6. Complete the tag: "She rarely misses church, ____?"', answer: '"does she?" ("rarely" is negative, so tag must be positive).'},
    ],
  },
  {
    id: 'ss1-english-t3-s3',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'english',
    order: 20,
    title: 'Vocabulary: Health, Law & Finance',
    summary:
      'Essential WAEC cloze-passage registers across medicine/hospitals, courts/legal proceedings, and banking/personal finance—contrasting easily confused domain pairs (bail/bond, diagnosis/prognosis, deposit/withdraw).',
    readMinutes: 19,
    notes: [],
    introduction:
      'Newspaper articles, cloze passages, and reading comprehensions draw heavily from three vital civic worlds: Health (clinics, symptoms, immunity), Law (courts, trials, verdicts), and Finance (banks, credit, interest, budgets). Mixing up "plaintiff" and "defendant", "prescription" and "diagnosis", or "debit" and "credit" instantly costs marks in Paper 1. This chapter groups all three high-yield registers cleanly.',
    definitions: [
      {term: 'Diagnosis vs Prognosis', meaning: 'Diagnosis identifies what disease a patient has after examination; prognosis forecasts the likely course and chance of recovery.'},
      {term: 'Plaintiff vs Defendant', meaning: 'In a civil lawsuit, the plaintiff brings the complaint to court; the defendant is the person accused or sued.'},
      {term: 'Bail', meaning: 'Conditional temporary release of an accused person awaiting trial, usually upon depositing money or surety guaranteeing return to court.'},
      {term: 'Acquit vs Convict', meaning: 'To acquit declares the accused NOT guilty and frees them; to convict declares the accused guilty.'},
      {term: 'Collateral', meaning: 'Property or valuable asset pledged by a borrower to secure a bank loan, forfeited if the borrower defaults.'},
      {term: 'Liquidity / Solvency', meaning: 'Liquidity is how quickly an asset turns into spendable cash; solvency means total assets exceed total debts.'},
    ],
    formulas: [
      {label: 'Hospital Care Timeline', expression: 'Symptoms → Consultation → Diagnosis → Prescription → Therapy → Recovery', notes: 'Doctors "prescribe" drugs; pharmacists "dispense" them!'},
      {label: 'Criminal Trial Timeline', expression: 'Arrest → Arraignment (Plea) → Prosecution & Defence → Cross-examination → Verdict → Sentence / Acquittal', notes: 'Jury/judge delivers a "verdict"; judge passes a "sentence".'},
      {label: 'Bank Account Flow', expression: 'Deposit (Credit +)  |  Withdrawal (Debit −)  |  Overdraft  |  Principal + Interest', notes: 'Borrowers pay "interest"; investors earn "dividends" on shares.'},
    ],
    sections: [
      {
        heading: 'Health & Medical Register',
        paragraphs: [
          'Distinguish carefully between contagious (spread by direct contact/air), endemic (always present in a region, like malaria), epidemic (sudden local outbreak), and pandemic (worldwide outbreak).',
        ],
        bullets: [
          'Professionals: physician, surgeon, paediatrician (children), obstetrician (childbirth), dermatologist (skin), optician (eyes), pharmacist.',
          'Places & procedures: ward, theatre (operating room), dispensary, ICU, immunization, vaccination, quarantine, transfusion, biopsy, check-up.',
          'Collocations: contract malaria, diagnose an illness, prescribe antibiotics, administer a vaccine, recover from / succumb to disease.',
        ],
      },
      {
        heading: 'Law (Courtroom) & Banking/Finance Register',
        paragraphs: [
          'WAEC cloze passages frequently test verb-noun pairings in courtrooms and banks:',
        ],
        bullets: [
          'LAW: magistrate, judge, prosecutor, counsel (lawyer), witness, perjury (lying under oath), subpoena (court summons), affidavit (sworn written statement), plaintiff, accused/defendant, adjourn (postpone trial), appeal, verdict, fine, imprisonment.',
          '✗ "The doctor sentenced him to bed rest." → ✓ "The doctor ordered/prescribed bed rest."',
          'FINANCE: savings/current account, teller (cashier), deposit, withdraw, overdraft, collateral, mortgage (home loan), interest rate, inflation, deficit, surplus, bankrupt/insolvent, dividend (share payout), audit, tax.',
        ],
      },
    ],
    typesList: [
      {name: 'Medical Register', description: 'Diagnosis, wards, specialists, epidemics.', example: 'Outbreak contained via quarantine.'},
      {name: 'Legal Register', description: 'Trials, sworn testimony, verdicts, appeals.', example: 'The judge adjourned the hearing.'},
      {name: 'Financial Register', description: 'Banking, credit, securities, public budgets.', example: 'Deficit occurs when spending beats revenue.'},
    ],
    characteristics: [
      'Watch exact collocations: "pass a verdict/sentence", "adjourn a case", "dispense medicine", "honor a cheque", "default on a loan".',
      'Always differentiate criminal cases (State/prosecutor vs accused) from civil cases (plaintiff vs defendant).',
    ],
    advantages: [
      'Knowing these three core registers boosts Paper 1 cloze accuracy and formal essay precision immediately.',
    ],
    disadvantages: [
      'Confusing paired opposites (acquit/convict, credit/debit, endemic/pandemic) flips sentence meaning backwards.',
    ],
    table: {
      title: 'Easily Confused Word Pairs Across Health, Law & Finance',
      headers: ['Domain', 'Term A', 'Term B', 'Exact Distinction'],
      rows: [
        ['Health', 'Prescribe', 'Dispense', 'Doctor orders drug / Pharmacist gives it out'],
        ['Health', 'Epidemic', 'Pandemic', 'Regional outbreak / Worldwide outbreak'],
        ['Law', 'Acquit', 'Convict', 'Declare innocent / Declare guilty'],
        ['Law', 'Slander', 'Libel', 'Spoken defamation / Written defamation'],
        ['Finance', 'Overdraft', 'Dividend', 'Spending past bank balance / Profit paid to shareholders'],
        ['Finance', 'Inflation', 'Recession', 'Rising general prices / Shrinkage of economic output'],
      ],
    },
    diagram: {
      title: 'Domain Collocation Matcher',
      ascii:
        '  HEALTH  : surgeon   | biopsy     | ward      | prescribe  | immunity\n' +
        '  LAW     : counsel   | affidavit  | dock      | adjourn    | acquittal\n' +
        '  FINANCE : auditor   | collateral | vault     | withdraw   | dividend',
      description: 'Three side-by-side semantic clusters for quick prediction during WAEC cloze tests.',
    },
    workedExamples: [
      {
        problem: 'Fill the legal cloze blanks: "After the accused pleaded not guilty, the defence counsel applied for (1) ____. Three weeks later, the judge (2) ____ the suspect after key witnesses committed (3) ____ under oath."',
        steps: [
          '(1) Temporary release before trial → "bail".',
          '(2) Declared innocent / freed → "acquitted".',
          '(3) Crime of lying under oath → "perjury".',
        ],
        answer: '(1) bail; (2) acquitted; (3) perjury.',
      },
      {
        problem: 'Fix the misused finance/health terms: "The pharmacist diagnosed malaria, so I took a dividend from the bank to pay my hospital bail."',
        steps: [
          'Doctors diagnose (pharmacists dispense).',
          'Bank cash pulled out = "withdrawal" or "loan" (not "dividend").',
          'Hospital payment = "bill" (not courtroom "bail").',
        ],
        answer: '"The doctor diagnosed malaria, so I made a withdrawal from the bank to pay my hospital bill."',
      },
    ],
    keyPoints: [
      'Health: doctor prescribes, pharmacist dispenses; endemic < epidemic < pandemic.',
      'Law: plaintiff vs defendant (civil); prosecutor vs accused (criminal); acquit vs convict; slander (spoken) vs libel (written).',
      'Finance: collateral secures a loan; budget deficit = spending > revenue; dividend rewards shareholders.',
    ],
    topicSummary:
      'Health, law, and finance generate core WAEC cloze passages. Learning exact domain nouns, paired opposites (acquit/convict, slander/libel, epidemic/pandemic), and collocating verbs (prescribe, adjourn, disburse, withdraw) turns specialized vocabulary passages into dependable scoring opportunities.',
    practiceQuestions: [
      {question: '1. Differentiate between "diagnosis" and "prognosis".', answer: 'Diagnosis identifies the illness; prognosis predicts its likely future outcome/recovery.'},
      {question: '2. Name the medical specialist for: (a) children (b) eyes (c) skin (d) surgical operations.', answer: '(a) paediatrician; (b) ophthalmologist / optician (glasses); (c) dermatologist; (d) surgeon.'},
      {question: '3. Differentiate between "slander" and "libel".', answer: 'Slander is spoken false defamation; libel is written or published false defamation.'},
      {question: '4. What is an "affidavit" and what is a "subpoena"?', answer: 'Affidavit = sworn written statement used as evidence; subpoena = formal court order compelling someone to testify or submit documents.'},
      {question: '5. Choose: "Because her spending exceeded her income, the company suffered a budget (surplus / deficit / dividend)."', answer: 'deficit.'},
      {question: '6. Give the exact term for a borrower legally declared unable to repay debts.', answer: 'Bankrupt (or insolvent).'},
    ],
  },
];
