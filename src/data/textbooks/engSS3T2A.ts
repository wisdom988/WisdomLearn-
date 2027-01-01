import type {LessonTopic} from '../../types';

export const ENG_SS3_T2A_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-eng-2',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'english',
    order: 9,
    title: 'Lexis, Idioms & Phrasal Verbs',
    summary:
      'Integrated SS3 Paper 1 rapid mastery drill blending high-frequency idioms, three-word phrasal verbs, fixed prepositional adjectives, easily confused homophones, and cloze collocation strategy.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Paper 1 Section 5 (Interpretations of Idioms & Structure) and Section 6 (Cloze) separate average passes from blazing A1s. Putting idioms, phrasal verbs, and exact prepositions side by side lets you eliminate weak distractors fast and recognize subtle meaning shifts ("bring up" a child vs "bring up" a topic; "break out" vs "break off" vs "break through").',
    definitions: [
      {term: 'Polysemous Phrasal Verb', meaning: 'A single phrasal verb carrying two or more completely distinct meanings depending on context (e.g., "make up" = invent a story / reconcile / apply cosmetics / constitute).'},
      {term: 'Fixed Adjective + Preposition', meaning: 'Adjectives locking permanently to one specific preposition (e.g., addicted TO, proficient IN, exempt FROM, prone TO, averse TO, zealous FOR).'},
      {term: 'Idiom Register', meaning: 'Recognizing whether an idiom fits informal speech or neutral written English (e.g., "go bananas" = slangy; "face the music" = widely acceptable).'},
      {term: 'Contextual Disambiguation', meaning: 'Determining the single intended sense of a multi-meaning verb or idiom solely from surrounding clues in the sentence.'},
      {term: 'Prepositional Particle', meaning: 'The fixed preposition or adverb attached to a verb stem (such as "down" in "turn down" or "out" in "carry out") that shifts the entire meaning.'},
    ],
    formulas: [
      {label: 'Triple-Meaning Verb Drill', expression: 'RUN: run into (meet by chance) | run out of (exhaust supply) | run down (criticize / hit with car) | run for (contest election)', notes: 'Check the object right after the particle to lock meaning!'},
      {label: 'Averse / Exempt / Immune Prepositions', expression: 'averse TO  |  exempt FROM  |  immune TO  |  indebted TO  |  intent ON  |  replete WITH', notes: 'High-frequency SS3 WAEC & JAMB pairings!'},
    ],
    sections: [
      {
        heading: 'High-Yield Polysemous Phrasal Verbs (WAEC Paper 1 Stars)',
        paragraphs: [
          'Compare how ONE phrasal verb flips meaning entirely across contexts:',
        ],
        bullets: [
          'MAKE UP: (1) reconcile after a quarrel; (2) invent an excuse; (3) constitute a percentage ("girls make up 55%").',
          'PUT UP: (1) accommodate a guest overnight; (2) raise/build a tent or poster; (3) nominate a candidate.',
          'TURN DOWN: (1) reject an offer/request; (2) lower volume/heat.',
          'WORK OUT: (1) solve a math problem; (2) exercise; (3) end successfully ("the plan worked out").',
          'CARRY OUT: execute a test/order/threat.  |  CARRY ON: continue despite interruption.',
          'LIVE UP TO: meet expected high standards ("lived up to his reputation").',
        ],
      },
      {
        heading: 'Idioms Commonly Tested in Terminal WAEC & JAMB Papers',
        paragraphs: [
          'Read each phrase + true meaning cleanly:',
        ],
        bullets: [
          'face the music = accept the unpleasant consequences of one’s actions.',
          'burn one’s fingers = suffer loss or hurt from taking a foolish risk.',
          'a red-letter day = a specially memorable, joyful day.',
          'go through fire and water = endure severe hardships.',
          'make both ends meet = live strictly within a small income.',
          'keep one’s fingers crossed = hope strongly for good luck/success.',
          'pass the buck = unfairly shift blame onto someone else.',
          'in the dark = completely uninformed about facts.',
        ],
      },
    ],
    typesList: [
      {name: 'Fixed Prepositional Adjectives', description: 'Pair one adjective to one exact preposition.', example: 'prone to flooding; devoid of merit; adept at chess.'},
      {name: 'Polysemous Phrasal Verbs', description: 'Multiple distinct context meanings.', example: 'turn down (refuse vs lower sound).'},
      {name: 'Consequence Idioms', description: 'Capture accountability, hardship, or fortune.', example: 'face the music, pass the buck, red-letter day.'},
    ],
    characteristics: [
      'Never pick a WAEC idiom option that echoes a concrete noun from the idiom ("music", "bucket", "fingers", "dark").',
      'Watch preposition shifts across verbs vs nouns ("pride oneself ON", "take pride IN", "proud OF"!).',
    ],
    advantages: [
      'Integrated mastery beats both Paper 1 multiple-choice traps and awkward essay prepositions.',
    ],
    disadvantages: [
      'Memorizing only ONE meaning of "make up" or "turn down" fails when exams deploy its second meaning.',
    ],
    table: {
      title: 'Subtle Preposition Shifts: Same Root, Different Word Class',
      headers: ['Root Idea', 'Verb Form', 'Noun Form', 'Adjective Form'],
      rows: [
        ['Pride', 'pride oneself ON', 'take pride IN', 'proud OF'],
        ['Desire', 'desire (no prep!)', 'desire FOR', 'desirous OF'],
        ['Sympathy', 'sympathize WITH', 'sympathy FOR', 'sympathetic TO'],
        ['Depend', 'depend ON', 'dependence ON', 'dependent ON (independent OF!)'],
        ['Benefit', 'benefit FROM', 'benefit OF / TO', 'beneficial TO'],
      ],
    },
    diagram: {
      title: 'Quick Context Check for Polysemous Phrasal Verbs',
      ascii:
        '  "She TURNED DOWN the music."      --> object = sound  ==> LOWER VOLUME\n' +
        '  "She TURNED DOWN the job offer."  --> object = offer  ==> REJECT / REFUSE',
      description: 'Inspecting the grammatical object immediately unlocks the exact meaning of a multi-sense phrasal verb.',
    },
    workedExamples: [
      {
        problem: 'Choose the right meaning: "Refusing to **pass the buck**, the captain owned the defeat and promised to **face the music**."',
        steps: [
          '"pass the buck" = shift blame unfairly onto others.',
          '"face the music" = accept unpleasant consequences bravely.',
        ],
        answer: 'Refused to shift blame; promised to accept responsibility/consequences.',
      },
      {
        problem: 'Fill the exact prepositions: "He is immune ____ criticism, exempt ____ tax, and adept ____ solving puzzles."',
        steps: [
          'immune TO; exempt FROM; adept AT.',
        ],
        answer: 'to; from; at.',
      },
    ],
    keyPoints: [
      'Memorize root preposition shifts: pride ON / take pride IN / proud OF; dependent ON / independent OF.',
      'Check the object beside multi-meaning phrasal verbs (turn down, make up, put up).',
      'Eliminate literal-noun distractors on WAEC idiom MCQs immediately.',
    ],
    topicSummary:
      'SS3 Lexis mastery pulls together polysemous phrasal verbs, word-class preposition shifts, fixed adjective prepositions, and high-frequency idioms—enabling crisp, accurate Paper 1 choices and fluent essay diction.',
    practiceQuestions: [
      {question: '1. Give TWO distinct meanings of "make up" in context.', answer: '(1) Invent an excuse/story; (2) Reconcile after an argument (also: constitute/apply cosmetics).'},
      {question: '2. Fill prepositions: "The report is devoid ____ facts, prone ____ bias, and beneficial ____ nobody."', answer: 'of; to; to.'},
      {question: '3. State the meaning of: (a) "a red-letter day" (b) "make both ends meet" (c) "in the dark".', answer: '(a) an especially happy/memorable day; (b) survive on limited income; (c) uninformed.'},
      {question: '4. Correct: "He takes pride on his work and is independent from his parents."', answer: '"He takes pride in his work and is independent of his parents."'},
      {question: '5. Choose: "Because he kept arriving late, he finally had to (break the ice / face the music / pass the buck) before the panel."', answer: 'face the music.'},
      {question: '6. State the difference between "carry out" and "carry on".', answer: '"Carry out" = perform/execute a task or order; "carry on" = continue doing something.'},
    ],
  },
  {
    id: 'ss3-english-t2-s1',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'english',
    order: 10,
    title: 'WAEC Formal Letter Final Polish',
    summary:
      'Final pre-WAEC polish for all formal letter sub-genres (job application, complaint, request/appeal, Letter to Editor, protest): zero-error layout audit, elevated formal verbs, and a distinction-grade job application model.',
    readMinutes: 21,
    notes: [],
    introduction:
      'In SS3 mocks, formal letters remain the single safest high-scoring format in Paper 2—provided every mechanical detail is spotless! Upgrading plain verbs ("get", "tell", "fix", "ask") into crisp formal equivalents ("secure", "inform", "rectify", "request") and auditing all six mandatory layout landmarks pushes scripts reliably into the 38–44/50 distinction range.',
    definitions: [
      {term: 'Six-Point Format Audit', meaning: 'Final check verifying (1) Writer address + date, (2) Recipient address, (3) Salutation, (4) Heading, (5) Body zero-contractions, (6) Yours faithfully + signature + full name.'},
      {term: 'Formal Verb Upgrade', meaning: 'Replacing casual everyday phrasal/basic verbs with crisp Latinate equivalents suited to official letters (e.g., "look into" → "investigate"; "say sorry" → "apologize").'},
      {term: 'Enclosures (Ref.)', meaning: 'Official note mentioning attached CV, transcripts, or receipts inside job-application or complaint letters.'},
      {term: 'Punctuation Consistency Rule', meaning: 'Maintaining either full closed punctuation (commas + periods on address lines) OR pure open punctuation without mixing both.'},
      {term: 'Complimentary Close (Subscription)', meaning: 'The formal valediction ending a letter—"Yours faithfully," paired with "Dear Sir/Madam," (requiring signature and full name), or "Yours sincerely," only with a personal surname.'},
    ],
    formulas: [
      {label: 'Job Application 4-Para Formula', expression: 'P1: Source of advert + Role sought  |  P2: Qualifications + Skills  |  P3: Relevant Experience + Integrity  |  P4: Enclosures + Interview readiness', notes: 'Add crisp heading: APPLICATION FOR THE POST OF...'},
    ],
    sections: [
      {
        heading: 'Upgrading Informal Phrases to Distinction-Level Formal Diction',
        paragraphs: [
          'Replace weak everyday habits with razor-sharp executive phrasing:',
        ],
        bullets: [
          '✗ "I want to tell you about..." → ✓ "I am writing to draw your attention to..."',
          '✗ "Sorry for the late reply." → ✓ "Please accept my sincere apologies for the delayed response."',
          '✗ "Can you fix this fast?" → ✓ "I kindly request that this anomaly be rectified promptly."',
          '✗ "Give me the job, I’m really good." → ✓ "I am confident that my academic training and diligence equip me to serve effectively."',
          '✗ "Thanks a lot." → ✓ "Thank you for your time and kind consideration."',
        ],
      },
      {
        heading: 'Full Model WAEC Job Application Letter (Compact Distinction Draft)',
        paragraphs: [
          '                                                    8, Crescent Road,\n                                                    Bodija, Ibadan,\n                                                    Oyo State.\n                                                    10th February, 2027.\nThe Human Resources Manager,\nHorizon Publishing Limited,\nLagos.\n\nDear Sir,\n\n                  APPLICATION FOR THE POST OF ASSISTANT LIBRARIAN\n\n     With reference to your advertisement in The Daily Guardian of 4th February, 2027, I write to apply formally for the position of Assistant Librarian in your organization.\n     I hold a Senior School Certificate with Distinction in English Language and Literature, alongside a foundational certificate in computer literacy covering database entry and spreadsheet organization. Having served as Library Prefect during my final year of secondary school, I acquired hands-on skill in cataloguing textbooks, tracking borrowing records accurately, and assisting readers courteously.\n     Beyond technical accuracy, I am punctual, methodical, and deeply committed to fostering reading habits among young learners. I work calmly under busy schedules and uphold strict integrity in handling institutional resources.\n     Enclosed are copies of my certificates and two character references from my former principal and English teacher. I would be grateful for an interview at your convenience. Thank you for considering my application.\n                                                    Yours faithfully,\n                                                    [Signature]\n                                                    Tunde Adeyemi.',
        ],
      },
    ],
    typesList: [
      {name: 'Application Letter', description: 'Advert source, qualifications, experience, enclosures, interview.', example: 'ASSISTANT LIBRARIAN.'},
      {name: 'Formal Appeal / Request', description: 'Polite case for sponsorship, facilities, or permission.', example: 'REQUEST FOR LABORATORY EQUIPMENT.'},
      {name: 'Complaint / Editor Letter', description: 'Factual civic issue or defective service + concrete remedy.', example: 'POOR SANITATION AT CENTRAL MARKET.'},
    ],
    characteristics: [
      'Date writes month in full (10th February, 2027.)—never numeric slashes!',
      'Zero contractions ("don’t", "I’m", "won’t"), zero exclamation marks, zero slang.',
      'Heading matches the letter’s exact request without trailing full stop.',
    ],
    advantages: [
      'Reliable six-point structure protects Organization while formal diction elevates Expression (20 marks!).',
    ],
    disadvantages: [
      'Boastful tone ("I am the smartest worker alive") or forgetting the advert reference weakens credibility.',
    ],
    table: {
      title: 'Casual → Formal Upgrade Dictionary (Final Polish)',
      headers: ['✗ Too Casual', '✓ Distinction Formal Equivalent'],
      rows: [
        ['find out', 'ascertain / investigate'],
        ['get better', 'improve / ameliorate'],
        ['stop immediately', 'curb / halt / discontinue promptly'],
        ['say sorry', 'express sincere regret / apologize'],
        ['write back soon', 'I look forward to your favourable response.'],
      ],
    },
    diagram: {
      title: 'Six-Point Pre-Submission Formal Audit',
      ascii:
        '  [1] Writer Addr + Full Date  [2] Recipient Addr  [3] Dear Sir/Madam,\n' +
        '  [4] Clean Heading            [5] 0 Contractions  [6] Yours faithfully + Sig + Full Name',
      description: 'Never leave Paper 2 without ticking all six formal landmarks mentally.',
    },
    workedExamples: [
      {
        problem: 'Spot and upgrade the weak tone: "Dear Madam, Please I really need this job coz I am broke. I’ll work super hard if u pick me. Yours sincerely, Ada."',
        steps: [
          'Replace personal desperation ("I am broke") with value offered to the employer.',
          'Eliminate slang/SMS ("coz", "super", "u") and contractions ("I’ll").',
          'Fix closing to "Yours faithfully," + signature + full name.',
        ],
        answer: '"Dear Madam, I am writing to express strong interest in the advertised position. I am confident that my reliability and organizational skills will add genuine value to your team. Yours faithfully, [Sig] Ada Okoro."',
      },
      {
        problem: 'Why should "The Principal" NEVER sit in the top-right address corner?',
        steps: [
          'Top-right is ALWAYS the writer’s mailing address; recipient’s title sits flush left below the date.',
        ],
        answer: 'Top-right holds only the sender’s address and date; recipient sits on the left margin.',
      },
    ],
    keyPoints: [
      'Verify all six landmarks before turning the page: 2 addresses, salutation, heading, zero contractions, signed "Yours faithfully" + full name.',
      'In applications, name the advert source/date, match qualifications to the job, and mention enclosures.',
      'Upgrade casual phrasal verbs to crisp formal equivalents (ascertain, rectify, apologize, consider).',
    ],
    topicSummary:
      'Final SS3 formal-letter polish unites spotless six-point formatting, consistent punctuation, elevated formal vocabulary, evidence-based job credentials or complaints, and a calm courteous request for action.',
    practiceQuestions: [
      {question: '1. List all six mandatory landmarks checked inside a formal WAEC letter.', answer: 'Writer’s address + full date; recipient’s address; salutation (Dear Sir/Madam,); heading; formal contraction-free body; "Yours faithfully," + signature + full name.'},
      {question: '2. Upgrade "get", "fix", "find out", and "tell" into crisp formal verbs.', answer: 'obtain/secure; rectify/repair; ascertain/investigate; inform/notify.'},
      {question: '3. Why should a job applicant avoid writing "I desperately need money"?', answer: 'Employers hire based on candidate skills, reliability, and value to the company—not personal pity.'},
      {question: '4. Correct the punctuation mix: "14, Unity Road,\nKano\nKano State.\n5/03/27"', answer: 'Closed consistent style: "14, Unity Road,\nKano,\nKano State.\n5th March, 2027."'},
      {question: '5. When is "Yours sincerely," appropriate in a letter to a manager?', answer: 'ONLY if the recipient was addressed by personal surname in the salutation (e.g., "Dear Mr. Bello,").'},
      {question: '6. State one polite closing line for a formal appeal asking a ministry to donate lab microscopes.', answer: '"We trust that our request will receive your favourable consideration, and we remain grateful for your continued support of science education."'},
    ],
  },
  {
    id: 'ss3-english-t2-s2',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'english',
    order: 11,
    title: 'WAEC Speech & Article Final Polish',
    summary:
      'Rapid side-by-side distinction polish for SS3 exams: never confusing Articles (no greeting/address), Ceremonial Speeches (occasion protocol), and Debates (judges + single stand + rebuttal)—plus upgraded rhetorical devices.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Every year, strong SS3 writers lose 4–6 effortless Organization marks simply by blending three cousins: placing "Dear Sir" on an article, dropping "Accurate Timekeeper" into a farewell speech, or omitting "Thank you" after a debate! This final polish contrasts all three public-writing genres crisply and adds distinction-grade rhetorical polish.',
    definitions: [
      {term: 'Anaphora', meaning: 'Deliberate repetition of an opening phrase across successive clauses for stirring rhythm (e.g., "We must read widely; we must think deeply; we must act courageously.").'},
      {term: 'Tricolon (Rule of Three)', meaning: 'Grouping three parallel words, phrases, or clauses for memorable cadence (e.g., "honesty, diligence, and resilience").'},
      {term: 'Antithesis', meaning: 'Placing sharply contrasting ideas in balanced parallel structure (e.g., "Schools build citizens; ignorance builds prisons.").'},
      {term: 'Genre Contamination', meaning: 'Fatal Organization error mixing format features from one text type into another (e.g., letter addresses inside an article).'},
      {term: 'Byline', meaning: 'The printed credit line naming the author and school, class, or city of a newspaper or magazine article—never used in spoken debate scripts.'},
    ],
    formulas: [
      {label: '3-Genre Instant Format Check', expression: 'ARTICLE = Title + Body + Byline  |  SPEECH = Protocol + Body + Thank You  |  DEBATE = Judges/Timekeeper + Stand + Rebuttal + Thank You', notes: 'Memorize side by side before entering Paper 2!'},
    ],
    sections: [
      {
        heading: 'Zero-Contamination Protocol Check',
        paragraphs: [
          'Read the prompt’s EXACT publication or venue cue before writing Line 1:',
        ],
        bullets: [
          '"...suitable for publication in a national newspaper / school magazine" → ARTICLE (NO address, NO greeting, NO "Thank you", YES Headline + Byline!).',
          '"...delivered on Speech and Prize-Giving Day / Welcome / Send-off" → SPEECH (YES ranked dignitaries, NO "Judges/Timekeeper", YES "Thank you for listening.").',
          '"...you are the Chief Speaker supporting/opposing the motion..." → DEBATE (YES Chairman, Judges, Timekeeper, Co-debaters; ONE stand; Rebuttal; "Thank you.").',
        ],
      },
      {
        heading: 'Rhetorical Upgrades That Lift Expression Toward 17/20',
        paragraphs: [
          'Sprinkle ONE or TWO natural rhetorical flourishes—never overstuff every paragraph:',
        ],
        bullets: [
          'Anaphora: "Without books, curiosity starves. Without curiosity, innovation dies. Without innovation, nations lag behind."',
          'Antithesis: "A careless shortcut promises quick grades, yet delivers lasting ignorance."',
          'Rhetorical question: "Can any community expect clean streets when citizens refuse to use waste bins?"',
          'Concrete image: "Our neglected library sits like a forgotten treasure chest locked behind rusty keys."',
        ],
      },
    ],
    typesList: [
      {name: 'Newspaper / Magazine Article', description: 'Written print readership; objective/persuasive public voice.', example: 'Title + Lead + Body + Call to Action + Byline.'},
      {name: 'Ceremonial Speech', description: 'Live respectful gathering; unifying warm tone.', example: 'Protocol + Occasion + Tribute/Facts + Closing Wish.'},
      {name: 'Debate Speech', description: 'Competitive motion; sharp refutation & single stand.', example: 'Vocatives + Stand + Arguments + Rebuttal + Thank You.'},
    ],
    characteristics: [
      'Speeches and debates sound natural when read aloud—use occasional contractions sparingly? (Keep standard formal uncontracted style for maximum WAEC safety!)',
      'Articles credit full name + school/city cleanly beneath the final line (or under title).',
    ],
    advantages: [
      'Zero genre contamination protects Organization marks instantly while rhetoric elevates Expression.',
    ],
    disadvantages: [
      'Using melodramatic slogans ("Wake up oh sleeping youths of Africa!") without logical proof sounds hollow.',
    ],
    table: {
      title: 'Final Side-by-Side Format Matrix: Article vs Speech vs Debate',
      headers: ['Element', 'Article', 'Speech', 'Debate'],
      rows: [
        ['Addresses / Date?', 'NO', 'NO', 'NO'],
        ['Headline / Title?', 'YES (compulsory)', 'Optional / Helpful', 'Optional / Motion quoted'],
        ['Greeting Line?', 'NO', 'Dignitaries present', 'Chairman, Judges, Timekeeper, Co-debaters'],
        ['Opposing Rebuttal?', 'Optional counter-view', 'NO', 'YES (essential!)'],
        ['"Thank you." at end?', 'NO', 'YES', 'YES'],
        ['Byline (Name/City)?', 'YES', 'Optional if manuscript', 'No (spoken script)'],
      ],
    },
    diagram: {
      title: 'Rhetorical Triad Elevating Spoken & Written Impact',
      ascii:
        '  [ANAPHORA: repeat opener] + [TRICOLON: rule of 3] + [ANTITHESIS: sharp contrast]\n' +
        '       ==>  Memorable Rhythm & High Expression Score (16–18 / 20)!',
      description: 'Three classic rhetorical tools transforming ordinary points into compelling WAEC prose.',
    },
    workedExamples: [
      {
        problem: 'Spot genre contamination: "SOLAR ENERGY FOR SCHOOLS\nDear Mr. Chairman, Panel of Judges... Thank you for listening.\nEmeka Eze, Lagos."',
        steps: [
          'Headline + byline = Article.',
          '"Mr. Chairman, Panel of Judges" = Debate.',
          'Mixed three genres together! Pick ONE matching the exact prompt.',
        ],
        answer: 'For an Article: keep ONLY Headline + Body + "Emeka Eze, Lagos." (Delete debate greeting and "Thank you").',
      },
      {
        problem: 'Upgrade this flat sentence using antithesis: "Hard work brings good success, whereas laziness causes failure."',
        steps: [
          'Mirror exact grammatical rhythm across both halves.',
        ],
        answer: '"Hard work plants the seeds of success; laziness harvests only regret."',
      },
    ],
    keyPoints: [
      'Article = Headline + Body + Byline (NO addresses, NO greeting, NO "Thank you").',
      'Speech = Occasion protocol + unifying tone + "Thank you." (NO "Timekeeper/Judges").',
      'Debate = Judges/Timekeeper + ONE stand + Rebuttal + "Thank you.".',
      'Deploy tricolon, antithesis, and anaphora lightly for crisp Expression polish.',
    ],
    topicSummary:
      'Final SS3 polish prevents genre contamination across articles, ceremonial speeches, and debates while elevating public writing with disciplined rhetoric (anaphora, tricolon, antithesis, rhetorical questions) tuned accurately to print versus spoken audiences.',
    practiceQuestions: [
      {question: '1. Should an Article for a national newspaper end with "Thank you for listening"?', answer: 'No—articles are read silently in print, not delivered aloud on a stage.'},
      {question: '2. Name the rhetorical device in: "We read to grow, we write to lead, we serve to lift."', answer: 'Anaphora and tricolon (rule of three).'},
      {question: '3. Identify the exact genre cue: "As outgoing Senior Prefect, address graduating SS3 students on valedictory day."', answer: 'Ceremonial speech (valedictory/farewell speech—NO judges/timekeeper).'},
      {question: '4. Give one example of antithesis about education.', answer: 'Example: "Education unlocks doors; ignorance bolts them shut."'},
      {question: '5. Why must a debate script state "propose" or "oppose" inside Paragraph 1?', answer: 'It anchors the writer’s unambiguous single stance immediately for judges and markers.'},
      {question: '6. State what belongs in an Article’s byline.', answer: 'Writer’s full name plus school/class (for school magazine) or town/city (for newspaper).'},
    ],
  },
  {
    id: 'ss3-english-t2-s3',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'english',
    order: 12,
    title: 'Narrative, Descriptive & Expository Essays',
    summary:
      'SS3 distinction polish across creative and analytical essays: crafting original proverb stories (zero clichés!), controlling atmospheric descriptions, sharp cause–effect exposition, and full pacing/ending comparison.',
    readMinutes: 20,
    notes: [],
    introduction:
      'In WAEC Paper 2, prompts like "Write a story illustrating the saying: A stitch in time saves nine", "Describe a town during a sudden outage", or "Discuss how Nigeria can curb food waste" reward originality over memorized stock plots! Examiners immediately spot tired recycled stories—this chapter shows how to craft fresh, realistic, distinction-grade narratives, descriptions, and expositions.',
    definitions: [
      {term: 'Proverb-Illustrated Story', meaning: 'A realistic narrative whose plot naturally proves the truth of a traditional saying—never forcing awkward lectures at the end.'},
      {term: 'Cliché Plot', meaning: 'Overused predictable storyline copied across thousands of scripts (e.g., bank robbery caught in the dark, waking up from a nightmare, instant lottery millionaire).'},
      {term: 'Dominant Impression (Description)', meaning: 'One unified overarching mood (e.g., stifling tension, festive bustle, serene quiet) uniting every sensory detail inside a descriptive essay.'},
      {term: 'Analytical Depth (Exposition)', meaning: 'Going beyond obvious surface labels ("lack of money") to trace exact root mechanisms, real examples, and concrete policy/community remedies.'},
      {term: 'Show, Don’t Tell', meaning: 'Conveying emotion, setting, or urgency through concrete sensory action and dialogue instead of flat abstract adjectives ("he was very angry").'},
    ],
    formulas: [
      {label: 'Proverb Story Alignment Rule', expression: 'Small Ignored Problem  →  Growing Consequences  →  Costly Crisis  =  "A stitch in time saves nine"', notes: 'Make the moral EARNED by events—state the proverb cleanly once at the end!'},
      {label: 'Analytical Exposition Ladder', expression: 'Surface Symptom → Underlying Cause → Measurable Consequence → Specific Workable Remedy', notes: 'Beats vague repetitive paragraphs every single time!'},
    ],
    sections: [
      {
        heading: 'Breaking Clichés in Proverb & Narrative Writing',
        paragraphs: [
          'Compare a tired cliché with a grounded, believable Nigerian story for "A stitch in time saves nine":',
        ],
        bullets: [
          '✗ Tired cliché: Armed robbers attack a mansion, police shoot everyone, narrator wakes up screaming—dream!',
          '✓ Fresh distinction plot: A small tear in a tailor’s workshop water-pipe / a flickering kitchen wall socket / a loose bicycle brake ignored for two weeks turns into a costly flood, spark, or accident—believable, vivid, emotionally real!',
          'Keep story cast compact (2–3 named characters max) and timeline tight (hours or one memorable weekend, NOT twenty boring years!).',
          'Maintain strict Past Tense consistency from opening hook to closing line.',
        ],
      },
      {
        heading: 'Dominant Impression vs Analytical Precision',
        paragraphs: [
          'In descriptive essays, prune every detail that fights your dominant mood—describing cheerful butterflies inside a gloomy thunderstorm breaks atmosphere. In expository essays, prove each point with realistic mechanisms ("post-harvest spoilage from poor cold storage and bumpy rural roads" beats "bad government causes hunger").',
        ],
      },
    ],
    typesList: [
      {name: 'Narrative (Proverb / Turning Point)', description: 'Character choice → escalating crisis → climax → earned moral.', example: 'Ignoring a tiny roof leak before heavy rain.'},
      {name: 'Descriptive (Atmosphere)', description: 'Organized spatially/chronologically around one dominant mood.', example: 'A quiet village market awakening at 5:30 a.m.'},
      {name: 'Expository (Root-Cause Analysis)', description: 'Objective breakdown of mechanisms + realistic solutions.', example: 'Curbing urban flood damage and waste.'},
    ],
    characteristics: [
      'Narratives zoom closely into ONE decisive scene rather than skimming ten dull weeks.',
      'Descriptions weave active verbs ("flickered", "crackled", "billowed") rather than chains of flat "was/were".',
      'Expository endings propose grounded, specific steps rather than vague wishes ("Everyone should try to be good").',
    ],
    advantages: [
      'Fresh grounded plots stand out instantly in piles of recycled exam scripts.',
    ],
    disadvantages: [
      'Forgetting the proverb moral until a tacked-on final sentence weakens story unity severely.',
    ],
    table: {
      title: 'Comparing Narrative, Descriptive & Expository Excellence',
      headers: ['Essay Type', 'Opening Hook', 'Middle Engine', 'Ideal Ending'],
      rows: [
        ['Narrative', 'In-the-action moment or warning sign', 'Escalating conflict + crisp dialogue → climax', 'Earned resolution echoing proverb'],
        ['Descriptive', 'Wide panoramic sensory frame', 'Zone-by-zone detail matching dominant mood', 'Lingering final image/emotion'],
        ['Expository', 'Striking context + clear thesis', 'PEEL paragraphs with root causes & remedies', 'Restated thesis + concrete action step'],
      ],
    },
    diagram: {
      title: 'Tight Scene Zoom vs Sprawling Summary Plot',
      ascii:
        '  WEAK (10 years): [Born] -> [School] -> [Trip] -> [Job] -> [Crash]  (thin!)\n' +
        '  STRONG (1 day) : [Warning Sign] -> [Ignored] -> [Crisis!] -> [Lesson] (vivid!)',
      description: 'Compressing narrative time lets you fill 500 words with rich sensory realism instead of rushed timeline summaries.',
    },
    workedExamples: [
      {
        problem: 'Design a crisp fresh 4-step plot proving "Make hay while the sun shines".',
        steps: [
          '1. Set-up: Free electricity and cool library hours available weeks before WAEC.',
          '2. Contrast: One friend revises steadily; the narrator postpones for parties.',
          '3. Crisis: Transformer blows and fever strikes two nights before Paper 1.',
          '4. Resolution: Steady planner aces mocks; narrator barely scrambles—learns proverb naturally.',
        ],
        answer: 'Tight, relatable exam-season plot requiring zero clichés or unbelievable twists.',
      },
      {
        problem: 'Replace the vague expository claim "Poor farming spoils food" with concrete analytical depth.',
        steps: [
          'Name exact mechanism (lack of cold chains + unpaved feeder roads + delayed harvest transport).',
        ],
        answer: '"Rough unpaved feeder roads and a shortage of solar cold-storage hubs cause perishable tomatoes and peppers to rot before reaching urban markets."',
      },
    ],
    keyPoints: [
      'Choose fresh, realistic plots covering hours or days—avoid dream endings and robbers.',
      'Prove proverb sayings naturally through cause-and-effect events.',
      'Anchor descriptive essays to one dominant mood and active sensory verbs.',
      'Push expository analysis down to root mechanisms and workable remedies.',
    ],
    topicSummary:
      'Distinction-level narrative, descriptive, and expository essays replace tired clichés and vague generalizations with zoomed-in original plots, unified sensory atmosphere, strict tense control, and root-cause analytical depth.',
    practiceQuestions: [
      {question: '1. Give two reasons why examiners penalize cliché dream or bank-robbery plots.', answer: 'They lack originality, feel recycled from memorized notes, and often rely on unrealistic coincidences.'},
      {question: '2. Explain what "dominant impression" means in a descriptive essay.', answer: 'One unified overarching mood/feeling (e.g., awe, chaos, calm) that every chosen sensory detail reinforces.'},
      {question: '3. Design a realistic 3-line outline for a story illustrating "Look before you leap".', answer: 'Setup: Rushed decision to buy a cheap uninspected phone/sign an unread deal. Crisis: Hidden defect/penalty discovered immediately. Lesson: Careful checks prevent costly regret.'},
      {question: '4. Upgrade the flat descriptive sentence: "The market was full and noisy."', answer: '"Stall awnings brushed overhead as traders shouted prices over blaring car horns and clattering metal basins."'},
      {question: '5. Why should you limit a 500-word WAEC story to 2–3 characters?', answer: 'Too many characters scatter focus and leave insufficient space for vivid characterization and plot climax.'},
      {question: '6. State one concrete remedy for food waste more convincing than "government should help farmers".', answer: '"Building cooperative solar cold-storage rooms near rural markets and repairing feeder roads sharply reduces post-harvest spoilage."'},
    ],
  },
];
