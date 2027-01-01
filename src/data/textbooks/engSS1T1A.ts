import type {LessonTopic} from '../../types';

export const ENG_SS1_T1A_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-eng-1',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'english',
    order: 1,
    title: 'Parts of Speech & Noun Phrases',
    summary:
      'The eight English word classes, functional shifts in context, structure of noun phrases (determiner + premodifier + head noun + postmodifier), and grammatical functions inside clauses.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Every clear sentence in English—from a sharp newspaper headline to a distinction-grade WAEC essay—is built by placing words into their proper grammatical classes and expanding bare nouns into rich noun phrases. A single word such as "fast" or "work" can act as a noun, verb, adjective, or adverb depending strictly on its role inside the sentence. Mastering the eight parts of speech alongside the anatomy of noun phrases unlocks accuracy in grammar, comprehension, and summary writing.',
    definitions: [
      {term: 'Word Class (Part of Speech)', meaning: 'A grammatical category assigned to a word based on its syntactic function and meaning inside a specific sentence (noun, pronoun, verb, adjective, adverb, preposition, conjunction, interjection).'},
      {term: 'Head Noun', meaning: 'The central, indispensable noun or pronoun in a noun phrase around which all modifiers cluster and with which the sentence verb agrees.'},
      {term: 'Determiner', meaning: 'A word placed before a noun to mark definiteness, possession, quantity, or proximity (e.g., the, a, an, my, this, several, three).'},
      {term: 'Premodifier', meaning: 'An adjective, participle, or noun placed before the head noun to describe or classify it (e.g., "the tall Nigerian doctor").'},
      {term: 'Postmodifier (Qualifier)', meaning: 'A prepositional phrase, participial phrase, infinitive, or relative clause placed after the head noun to narrow its identity (e.g., "the book on the wooden table").'},
      {term: 'Grammatical Conversion', meaning: 'The process by which a word changes word class without changing its spelling (e.g., "a quiet run" [noun] vs "they run daily" [verb]).'},
    ],
    formulas: [
      {label: 'Full Noun Phrase Blueprint', expression: '[Determiner] + [Premodifier(s)] + HEAD NOUN + [Postmodifier]', notes: 'Only the head noun is compulsory; e.g., "Students" or "Those three bright students in SS1".'},
      {label: 'Order of Multiple Adjectives', expression: 'Opinion → Size → Age → Shape → Colour → Origin → Material → Purpose + Noun', notes: 'e.g., "a lovely small old round red Nigerian leather football bag".'},
      {label: 'Five Functions of a Noun Phrase', expression: 'Subject | Direct Object | Indirect Object | Complement | Object of Preposition', notes: 'Always identify the verb first to find Subject vs Object.'},
    ],
    sections: [
      {
        heading: 'The Eight Parts of Speech & Functional Shift',
        paragraphs: [
          'Traditional English grammar groups words into eight classes: nouns (naming entities), pronouns (replacing nouns), verbs (stating action or state), adjectives (modifying nouns), adverbs (modifying verbs, adjectives, or other adverbs), prepositions (showing spatial/logical relations), conjunctions (joining words or clauses), and interjections (expressing sudden emotion).',
          'In WAEC Paper 1, examiners deliberately test words whose class shifts with context. Never classify a word in isolation—examine the neighbouring words and the job it performs.',
        ],
        bullets: [
          '✓ Correct: "The train moved fast." (fast modifies the verb "moved" → ADVERB).',
          '✓ Correct: "She caught a fast train." (fast modifies the noun "train" → ADJECTIVE).',
          '✓ Correct: "Muslims observe a dawn-to-dusk fast." (preceded by "a", names a practice → NOUN).',
          '✗ Incorrect: Calling "fast" an adjective in "He ran fast" simply because it often describes nouns.',
        ],
      },
      {
        heading: 'Building & Identifying Noun Phrases and Their Functions',
        paragraphs: [
          'A noun phrase (NP) is any group of words lacking a finite verb that performs the exact grammatical job of a single noun. It can be replaced cleanly by a pronoun such as "it", "he", "she", or "they" to prove its boundary.',
        ],
        bullets: [
          'Subject of the verb: "The hardworking prefect from Oyo won the prize." (Replaces with "He won the prize.")',
          'Object of the verb: "The principal commended the hardworking prefect from Oyo."',
          'Subject complement (after linking verb be/become/seem): "Chinedu is a brilliant young debater."',
          'Object of a preposition: "Everyone listened attentively to the guest speaker from Ibadan."',
          '✗ Incorrect verb agreement: "The box of ripe mangoes are on the desk." → ✓ Correct: "The box of ripe mangoes is on the desk." (Verb agrees with head noun "box", NOT "mangoes"!)',
        ],
      },
    ],
    typesList: [
      {name: 'Open Word Classes', description: 'Accept new vocabulary continuously: nouns, lexical verbs, adjectives, adverbs.', example: 'podcast, google, sustainable, smoothly.'},
      {name: 'Closed Word Classes', description: 'Fixed small sets serving grammatical links: pronouns, determiners, prepositions, conjunctions, auxiliary verbs.', example: 'the, beneath, although, shall.'},
      {name: 'Simple vs Complex Noun Phrase', description: 'Simple NP has only a noun or determiner + noun; complex NP adds adjectives and postmodifiers.', example: 'Simple: "boys". Complex: "the clever boys standing near the gate".'},
    ],
    characteristics: [
      'A noun phrase contains NO finite verb; adding a finite verb turns it into a clause.',
      'The verb in a sentence ALWAYS agrees with the head noun of the subject noun phrase, never with a noun inside a postmodifying prepositional phrase.',
      'Determiners precede adjectives, and adjectives follow the standard opinion-to-purpose sequence.',
    ],
    advantages: [
      'Precise noun phrases compress long descriptions cleanly without cluttering prose with choppy sentences.',
      'Knowing word classes prevents common WAEC Paper 1 errors such as confusing adjectives ("careful") with adverbs ("carefully").',
    ],
    disadvantages: [
      'Over-stacking too many premodifiers creates awkward, ambiguous phrases (e.g., "old Nigerian history teacher" — old teacher or old history?).',
      'Placing the wrong verb near a plural postmodifier causes frequent concord mistakes.',
    ],
    table: {
      title: 'Word Class Changes & Noun Phrase Function Test',
      headers: ['Part of Speech', 'Core Function', 'Example in Context', 'Common Exam Trap'],
      rows: [
        ['Noun', 'Names person, place, thing, idea', 'Patience pays dividends.', 'Confusing abstract nouns with adjectives'],
        ['Pronoun', 'Replaces noun phrase', 'They submitted theirs early.', 'Adding apostrophe to "its/theirs/ours"'],
        ['Verb', 'Expresses action or state', 'The bell rings at eight.', 'Mixing base verb with third-person singular'],
        ['Adjective', 'Modifies noun/pronoun', 'A bright student passed.', 'Using "quick" instead of "quickly" for verbs'],
        ['Adverb', 'Modifies verb/adj/adverb', 'She spoke very clearly.', 'Putting "hardly" where "hard" is meant'],
        ['Preposition', 'Shows relation to NP', 'Walk across the bridge.', 'Using "in" instead of "at" for exact times'],
      ],
    },
    diagram: {
      title: 'Anatomy of a Complete Noun Phrase',
      ascii:
        '  [   Those two   ]  [ bright Nigerian ]  [ scholars ]  [ in the front row ]\n' +
        '     Determiners       Premodifiers        HEAD NOUN       Postmodifier\n' +
        '  <---------------------- ONE Noun Phrase (Replaceable by "They") ---------->',
      description: 'Every modifier attaches directly to the head noun "scholars", which alone dictates plural verb agreement ("are", "have", "win").',
    },
    workedExamples: [
      {
        problem: 'Identify the head noun, noun phrase boundary, and grammatical function of the italicized expression: "The loud barking of the neighbour’s dogs kept the baby awake."',
        steps: [
          'Find the finite verb: "kept".',
          'Ask "What kept the baby awake?" → "The loud barking of the neighbour’s dogs" (subject).',
          'Strip modifiers: "The loud" (determiner + premodifier) and "of the neighbour’s dogs" (postmodifier).',
          'Remaining core word: "barking" (gerund/noun head — singular!).',
        ],
        answer: 'Head noun: "barking"; Function: Subject of the verb "kept". (Secondary NP: "the baby" = Direct Object.)',
      },
      {
        problem: 'Spot and correct the error: "Each of the newly painted classrooms have a sleek wooden ceiling fan."',
        steps: [
          'Identify the subject NP: "Each of the newly painted classrooms".',
          'Ignore the prepositional postmodifier "of the newly painted classrooms".',
          'Head word is "Each" (strictly singular!), so the plural verb "have" is wrong.',
        ],
        answer: 'Corrected: "Each of the newly painted classrooms has a sleek wooden ceiling fan." (Also reorder adjectives if describing fan: "a sleek wooden fan".)',
      },
    ],
    keyPoints: [
      'Always determine a word’s part of speech from its function inside the sentence, never from memory alone.',
      'A noun phrase lacks a finite verb and can be swapped with a single pronoun (he/she/it/they).',
      'Verb agreement targets the head noun, ignoring nouns tucked inside "of ..." or "with ..." postmodifiers.',
      'Memorize adjective ordering: Opinion → Size → Age → Shape → Colour → Origin → Material → Purpose.',
    ],
    topicSummary:
      'English words belong to eight functional classes that frequently shift role in context. Expanding a head noun with determiners, ordered premodifiers, and postmodifiers produces a noun phrase capable of acting as subject, object, complement, or object of a preposition while controlling verb agreement through its head noun.',
    practiceQuestions: [
      {question: '1. State the part of speech of "water" in: (a) "Please water the garden." (b) "Cold water refreshes us." (c) "She carried a water bottle."', answer: '(a) Verb; (b) Noun; (c) Noun functioning as a premodifier (adjectival noun).'},
      {question: '2. Underline/name the noun phrase functioning as direct object in: "Our physics teacher demonstrated a fascinating experiment on electricity."', answer: '"a fascinating experiment on electricity" (Direct object of "demonstrated"; head noun = "experiment").'},
      {question: '3. Correct the adjective order: "She bought a Nigerian leather blue beautiful handbag."', answer: '"She bought a beautiful blue Nigerian leather handbag." (Opinion → Colour → Origin → Material.)'},
      {question: '4. Correct the sentence: "The bouquet of fresh red roses smell wonderful on the table."', answer: '"The bouquet of fresh red roses smells wonderful on the table." (Head noun "bouquet" is singular.)'},
      {question: '5. Give the grammatical function of "a skilled surgeon" in: "Dr. Bello became a skilled surgeon."', answer: 'Subject complement (complement of the linking verb "became").'},
      {question: '6. Rewrite "She ran the race quick" accurately and explain the word class change.', answer: '"She ran the race quickly." The verb "ran" requires the adverb "quickly", not the adjective "quick".'},
    ],
  },
  {
    id: 'ss1-english-t1-s1',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'english',
    order: 2,
    title: 'Noun Phrases & Nominalization',
    summary:
      'Turning verbs and adjectives into abstract nouns via suffixes (-tion, -ment, -ness, -ity, -ance), gerunds as nouns, appositive noun phrases, and avoiding nominalization bloat in essays.',
    readMinutes: 17,
    notes: [],
    introduction:
      'In formal essays, summaries, and academic reports, English routinely compresses whole actions or qualities into single abstract nouns—a transformation called nominalization (turning "decide" into "decision" or "accurate" into "accuracy"). Used thoughtfully, nominalization tightens arguments and elevates register; overused clumsily, it turns crisp prose into stiff, lifeless jargon.',
    definitions: [
      {term: 'Nominalization', meaning: 'The grammatical process of converting a verb, adjective, or clause into a noun or noun phrase, usually by adding suffixes such as -tion, -ment, -ity, -ness, or -ing.'},
      {term: 'Gerund (Verbal Noun)', meaning: 'The -ing form of a verb functioning strictly as a noun inside a sentence (e.g., "Swimming builds stamina").'},
      {term: 'Appositive', meaning: 'A noun or noun phrase placed directly beside another noun phrase to rename or explain it, typically set off by commas (e.g., "Abuja, the capital of Nigeria, grew rapidly").'},
      {term: 'Abstract Noun', meaning: 'A noun denoting an idea, state, quality, or action that cannot be touched physically (e.g., honesty, refusal, growth, justice).'},
      {term: 'Derivational Suffix', meaning: 'An ending attached to a root word that changes its word class (e.g., govern [verb] + -ment → government [noun]).'},
      {term: 'Noun Clause vs Noun Phrase', meaning: 'A noun clause contains a finite verb ("That he lied shocked us"); a noun phrase contains none ("His lie shocked us").'},
    ],
    formulas: [
      {label: 'Verb → Noun Suffix Rule', expression: 'Verb + (-tion / -sion / -ment / -ance / -al / -ing) → Noun', notes: 'educate → education; approve → approval; judge → judgement; read → reading.'},
      {label: 'Adjective → Noun Suffix Rule', expression: 'Adjective + (-ness / -ity / -ce / -th) → Noun', notes: 'kind → kindness; curious → curiosity; patient → patience; wide → width.'},
      {label: 'Gerund + Possessive Check', expression: 'Possessive Determiner + Gerund (Formal)', notes: '✓ "We appreciate his coming early." (Preferred over "him coming" in formal WAEC prose.)'},
    ],
    sections: [
      {
        heading: 'How Nominalization Elevates Formal Summary & Academic Prose',
        paragraphs: [
          'Suppose a comprehension passage states: "The farmers refused to use fertilizer, so their crops failed and many villagers went hungry." In a one-sentence WAEC summary, nominalization lets you pack all three ideas neatly into crisp nouns without copying the passage verbatim.',
        ],
        bullets: [
          'Original clause: "Because the bridge collapsed, traffic stopped."',
          '✓ Nominalized: "The collapse of the bridge halted traffic."',
          '✓ Gerund nominalization: "Reading widely improves vocabulary sharply."',
          '✗ Spelling trap: "arguement", "pronounciation", "maintainance". → ✓ Correct: "argument", "pronunciation", "maintenance".',
        ],
      },
      {
        heading: 'When to Avoid Clumsy "Zombie" Nominalizations',
        paragraphs: [
          'Good writers also know when to reverse nominalization. Burying a strong action verb inside "make a decision" or "carry out an investigation" weakens narrative and persuasive writing.',
        ],
        bullets: [
          '✗ Wordy: "The committee made a decision to give an explanation for the delay."',
          '✓ Direct: "The committee decided to explain the delay."',
          '✗ Wordy: "She took into consideration the arrival of the guests."',
          '✓ Direct: "She considered when the guests would arrive."',
          'Appositive rule: "Professor Achebe, the celebrated novelist, wrote Things Fall Apart." (Commas mark the non-restrictive renaming phrase.)',
        ],
      },
    ],
    typesList: [
      {name: 'Suffix-Based Nominalization', description: 'Formed with derivational endings like -tion, -ment, -ity, -ness.', example: 'arrive → arrival; sincere → sincerity.'},
      {name: 'Gerund (-ing) Nominalization', description: 'Any action verb ending in -ing used as subject or object.', example: 'Cheating ruins examinations.'},
      {name: 'Zero / Conversion Nominalization', description: 'Verb used directly as a noun with no suffix change.', example: 'They increased prices → There was a price increase.'},
      {name: 'Appositive Noun Phrase', description: 'Side-by-side renaming noun phrase.', example: 'Lagos, Nigeria’s commercial hub, never sleeps.'},
    ],
    characteristics: [
      'Nominalized verbs commonly trigger preposition shifts (e.g., "investigate the crime" → "an investigation INTO the crime").',
      'Always keep spelling shifts exact: maintain → maintenance; pronounce → pronunciation; generous → generosity.',
      'Gerund subjects take singular verbs ("Collecting stamps is relaxing", NOT "are relaxing").',
    ],
    advantages: [
      'Compresses full sentences into concise noun phrases—essential for WAEC summary writing.',
      'Creates objective, impersonal tone suitable for science, law, and formal reports.',
    ],
    disadvantages: [
      'Excessive nominalization makes essays sound dense, bureaucratic, and harder to read.',
      'Often introduces spelling errors when vowel roots drop or shift before suffixes.',
    ],
    table: {
      title: 'High-Frequency Nominalization Patterns & Spelling Traps',
      headers: ['Root Word (Class)', 'Nominalized Noun', 'Sample Sentence', 'Common Misspelling'],
      rows: [
        ['decide (verb)', 'decision', 'Her decision saved the team.', 'desicion / decission'],
        ['argue (verb)', 'argument', 'Their argument lacked evidence.', 'arguement'],
        ['pronounce (verb)', 'pronunciation', 'Clear pronunciation aids listeners.', 'pronounciation'],
        ['maintain (verb)', 'maintenance', 'Regular maintenance prevents faults.', 'maintainance'],
        ['absent (adj)', 'absence', 'His absence delayed voting.', 'absense / abscence'],
        ['curious (adj)', 'curiosity', 'Curiosity drives discovery.', 'curiousity'],
      ],
    },
    diagram: {
      title: 'Sentence-to-Nominalization Compression Pathway',
      ascii:
        '  CLAUSE (verbose):  "The students arrived late, which angered the teacher."\n' +
        '                            |  nominalize verb "arrived" + adj "late"\n' +
        '                            v\n' +
        '  NOUN PHRASE:       "The students’ late arrival angered the teacher."\n' +
        '                      <-------- Subject NP -------->   (Crisper!)',
      description: 'Converting the finite clause "arrived late" into the abstract noun phrase "late arrival" reduces word count and integrates two clauses into one.',
    },
    workedExamples: [
      {
        problem: 'Nominalize the underlined clauses into one tight formal sentence: "The manager refused to pay overtime. Consequently, the workers went on strike."',
        steps: [
          'Convert "refused to pay overtime" → "The manager’s refusal to pay overtime".',
          'Convert "went on strike" → "caused/triggered a workers’ strike" (or keep strong verb "sparked a strike").',
          'Verify spelling and singular agreement: "refusal ... sparked".',
        ],
        answer: '"The manager’s refusal to pay overtime sparked a workers’ strike."',
      },
      {
        problem: 'Fix the wordy sentence by reversing unnecessary nominalizations: "The police carried out an examination of the site to make a determination of the cause of the accident."',
        steps: [
          'Replace "carried out an examination of" with "examined".',
          'Replace "make a determination of" with "determine".',
        ],
        answer: '"The police examined the site to determine what caused the accident."',
      },
    ],
    keyPoints: [
      'Nominalization converts verbs/adjectives into nouns using suffixes (-tion, -ment, -ity, -ness, -al, -ing).',
      'Watch tricky WAEC spellings: argument, pronunciation, maintenance, absence, curiosity, repetition.',
      'A gerund phrase acting as subject takes a singular verb ("Helping neighbours brings joy").',
      'Use nominalization to tighten summaries, but prefer crisp verbs in active narratives.',
    ],
    topicSummary:
      'Nominalization transforms verbs and adjectives into abstract nouns and gerund phrases, enabling compact, formal summaries and precise appositives. Effective writers master exact suffix spellings, singular gerund agreement, and the balance between concise noun phrases and vigorous action verbs.',
    practiceQuestions: [
      {question: '1. Form nouns from: (a) repeat (b) generous (c) permit (d) deep (e) interfere.', answer: '(a) repetition; (b) generosity; (c) permission; (d) depth; (e) interference.'},
      {question: '2. Rewrite formally using a gerund subject: "It is harmful to smoke cigarettes."', answer: '"Smoking cigarettes is harmful."'},
      {question: '3. Identify the appositive and punctuate accurately: "Zaria an ancient northern city hosts famous markets."', answer: '"Zaria, an ancient northern city, hosts famous markets." (Appositive: "an ancient northern city".)'},
      {question: '4. Correct the spelling and grammar: "His pronounciation and maintainance of calm surprised we all."', answer: '"His pronunciation and maintenance of calm surprised us all."'},
      {question: '5. Simplify this bloated sentence: "We reached an agreement to give assistance to the flood victims."', answer: '"We agreed to assist the flood victims."'},
      {question: '6. Combine into one crisp sentence using nominalization: "The goalkeeper was negligent. Therefore, the team lost the trophy."', answer: '"The goalkeeper’s negligence cost the team the trophy."'},
    ],
  },
  {
    id: 'ss1-english-t1-s2',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'english',
    order: 3,
    title: 'Adjectival & Adverbial Clauses',
    summary:
      'Subordinate clauses containing finite verbs: defining vs non-defining adjectival (relative) clauses, all eight types of adverbial clauses (time, place, reason, condition, concession, purpose, result, manner), and exact exam function labelling.',
    readMinutes: 20,
    notes: [],
    introduction:
      'One of the highest-yield grammar questions in WAEC English Comprehension asks you to state the grammatical name and function of a quoted subordinate clause—typically an adjectival (relative) clause or an adverbial clause. Getting the label half-right earns zero marks! This chapter teaches you how to distinguish them instantaneously using relative pronouns, subordinating conjunctions, comma rules, and the exact function sentence examiners accept.',
    definitions: [
      {term: 'Subordinate (Dependent) Clause', meaning: 'A group of words containing a subject and finite verb that cannot stand alone as a complete sentence because it begins with a subordinator or relative pronoun.'},
      {term: 'Adjectival (Relative) Clause', meaning: 'A subordinate clause introduced by who, whom, whose, which, or that that qualifies a preceding noun or pronoun (antecedent).'},
      {term: 'Defining (Restrictive) Clause', meaning: 'An adjectival clause essential to identify which person or thing is meant; it takes NO commas (e.g., "The girl who won the medal lives nearby").'},
      {term: 'Non-Defining (Non-Restrictive) Clause', meaning: 'An adjectival clause adding extra removable information about an already identified noun; always set off by commas, and never uses "that".'},
      {term: 'Adverbial Clause', meaning: 'A subordinate clause that modifies a verb, adjective, or clause by answering when, where, why, how, under what condition, or with what result.'},
      {term: 'Antecedent', meaning: 'The noun or pronoun directly before a relative pronoun to which the adjectival clause refers.'},
    ],
    formulas: [
      {label: 'WAEC Adjectival Clause Answer Template', expression: 'Name: Adjectival (Relative) clause | Function: Qualifies the noun "[antecedent]"', notes: 'Always quote the exact noun immediately modified!'},
      {label: 'WAEC Adverbial Clause Answer Template', expression: 'Name: Adverbial clause of [type] | Function: Modifies the verb "[main verb]"', notes: 'Specify type: time, reason, concession, condition, purpose, result, place, or manner.'},
      {label: 'Relative Pronoun Human vs Thing Rule', expression: 'People → who / whom / whose | Things/Animals → which / that', notes: 'Never write "The man which called me"! Write "who called me".'},
    ],
    sections: [
      {
        heading: 'Adjectival (Relative) Clauses: Defining vs Non-Defining',
        paragraphs: [
          'Adjectival clauses always sit immediately beside the noun they qualify. Use commas carefully—adding or removing commas completely changes meaning!',
        ],
        bullets: [
          'Defining (no commas): "The students who revised nightly passed." (ONLY those who revised passed.)',
          'Non-defining (commas): "The students, who revised nightly, passed." (ALL the students passed; revision is extra info.)',
          '✗ Incorrect: "My father, that is a pilot, flies to Kano." → ✓ Correct: "My father, who is a pilot, flies to Kano." ("that" cannot introduce a non-defining clause!)',
          '✗ Incorrect: "The boy which stole the phone ran." → ✓ Correct: "The boy who stole the phone ran."',
          'Subject vs Object pronoun: "The woman who spoke" (subject) vs "The woman whom we invited" (object).',
        ],
      },
      {
        heading: 'Eight Types of Adverbial Clauses & Trigger Conjunctions',
        paragraphs: [
          'Unlike adjectival clauses, adverbial clauses can move to the front of a sentence (followed by a comma) or sit after the main clause. Always identify what question the clause answers relative to the main verb.',
        ],
        bullets: [
          'Time (when, while, before, after, until, as soon as): "Call me when you arrive."',
          'Place (where, wherever): "Leave the keys where I can see them."',
          'Reason/Cause (because, since, as): "She smiled because she passed."',
          'Condition (if, unless, provided that): "You will fail unless you study." (✗ Never write "unless you don’t study"!)',
          'Concession/Contrast (although, though, even though, whereas): "Although it rained heavily, the match continued." (✗ Never pair "although" with "but"!)',
          'Purpose (so that, in order that, lest): "He spoke loudly so that everyone could hear."',
          'Result (so...that, such...that): "The tea was so hot that it burned his tongue."',
          'Manner (as, as if, as though): "She ran as though her life depended on it."',
        ],
      },
    ],
    typesList: [
      {name: 'Defining Adjectival Clause', description: 'Essential identification; no commas; allows who, which, that.', example: 'The laptop that broke is mine.'},
      {name: 'Non-Defining Adjectival Clause', description: 'Extra removable info; commas compulsory; forbids "that".', example: 'My uncle, who lives in Enugu, visited us.'},
      {name: 'Adverbial Clause of Concession', description: 'Introduces unexpected contrast; never paired with "but".', example: 'Though he was tired, he finished the essay.'},
      {name: 'Adverbial Clause of Condition', description: 'Sets prerequisite for main action.', example: 'If the bus arrives early, we will attend assembly.'},
    ],
    characteristics: [
      'A clause MUST contain a finite verb showing tense/subject; otherwise it is merely a phrase ("when arriving" = phrase; "when she arrived" = clause).',
      'Never pair "although/though" with "but" in the same sentence, and never pair "unless" with a second negative when meaning "if not".',
      'In WAEC, say an adjectival clause "qualifies" a noun, and an adverbial clause "modifies" a verb.',
    ],
    advantages: [
      'Combining short sentences with relative and adverbial clauses creates mature, fluid sentence variety.',
      'Knowing exact conjunction functions guarantees full marks on Paper 2 comprehension clause questions.',
    ],
    disadvantages: [
      'Misplacing an adjectival clause far from its antecedent produces comical ambiguity ("I saw a dog eating meat that was wearing a red collar").',
      'Double conjunctions ("Although...but", "Because...therefore") are penalized heavily as grammatical errors.',
    ],
    table: {
      title: 'Quick Identification Chart: Adjectival vs Adverbial Clauses',
      headers: ['Clause Type', 'Signal Words', 'Question Answered', 'Example & Target Word'],
      rows: [
        ['Adjectival (Relative)', 'who, whom, whose, which, that', 'Which one? / What kind?', 'The book [that I borrowed] is lost → qualifies "book"'],
        ['Adverbial (Time)', 'when, before, after, until', 'When?', 'We left [before the storm hit] → modifies "left"'],
        ['Adverbial (Reason)', 'because, since, as', 'Why?', 'He slept [since he was ill] → modifies "slept"'],
        ['Adverbial (Concession)', 'although, though, even though', 'Despite what?', '[Although he lost], he smiled → modifies "smiled"'],
        ['Adverbial (Condition)', 'if, unless, provided that', 'Under what condition?', 'Stay [if it rains] → modifies "Stay"'],
        ['Adverbial (Result)', 'so...that, such...that', 'With what outcome?', 'She spoke [so softly that none heard] → modifies "spoke"'],
      ],
    },
    diagram: {
      title: 'Clause Boundary & Function Check Tree',
      ascii:
        '  Does the quoted group have a FINITE VERB?\n' +
        '     |-- NO  --> It is a PHRASE (not a clause!)\n' +
        '     |-- YES --> Does it follow & describe a NOUN directly?\n' +
        '                  |-- YES --> ADJECTIVAL (RELATIVE) CLAUSE (qualifies noun)\n' +
        '                  |-- NO  --> Does it tell when/why/how/if about the VERB?\n' +
        '                               |-- YES --> ADVERBIAL CLAUSE of [type]\n' +
        '                               |-- NO  --> Check NOUN CLAUSE (swap with "it")',
      description: 'Three-step diagnostic flowchart that eliminates confusion between phrases, adjectival clauses, adverbial clauses, and noun clauses in WAEC exams.',
    },
    workedExamples: [
      {
        problem: 'State the grammatical name and function of the bracketed expression: "The candidate [whose script scored highest] received a scholarship."',
        steps: [
          'Check for finite verb: "scored" (yes, it is a clause).',
          'Check introductory word: "whose" (relative pronoun referring to "candidate").',
          'It immediately follows and identifies the noun "candidate".',
        ],
        answer: 'Grammatical name: Adjectival (relative) clause. Function: Qualifies the noun "candidate".',
      },
      {
        problem: 'Correct BOTH sentences: (a) "Although he worked hard, but he failed." (b) "Unless you do not apologize, she will remain angry."',
        steps: [
          '(a) "Although" already signals contrast; adding "but" is a double-conjunction error. Remove "but".',
          '(b) "Unless" already means "if not"; adding "do not" creates a double negative reversing the meaning.',
        ],
        answer: '(a) "Although he worked hard, he failed." (b) "Unless you apologize, she will remain angry."',
      },
    ],
    keyPoints: [
      'Use who/whom/whose for people and which/that for things; never use "that" inside a comma-bracketed non-defining clause.',
      'Always verify a finite verb is present before labelling any expression a clause.',
      'Never pair "although" with "but", nor "unless" with "not" (when intending "if not").',
      'WAEC precision rule: Adjectival clause "qualifies [noun]"; Adverbial clause of [type] "modifies [verb]".',
    ],
    topicSummary:
      'Adjectival (relative) clauses describe antecedents using who, whom, whose, which, or that, while adverbial clauses modify verbs across eight logical roles (time, place, reason, condition, concession, purpose, result, manner). Punctuating non-defining clauses cleanly and avoiding double conjunctions ("although...but") ensures crisp grammar and full WAEC comprehension marks.',
    practiceQuestions: [
      {question: '1. State the grammatical name and function of: "We delayed the trip [because the road was flooded]."', answer: 'Adverbial clause of reason (or cause); modifies the verb "delayed".'},
      {question: '2. Punctuate correctly to show that ALL my brothers live abroad (non-defining): "My brothers who live in London sent gifts."', answer: '"My brothers, who live in London, sent gifts."'},
      {question: '3. Fix the double conjunction: "Since the power went out, therefore we lit lanterns."', answer: '"Since the power went out, we lit lanterns." (Or: "The power went out; therefore, we lit lanterns.")'},
      {question: '4. Identify the error in: "The man which repaired my radio charged fairly."', answer: '"which" cannot refer to a person here; change to "who": "The man who repaired my radio charged fairly."'},
      {question: '5. Name the clause type in: "She practiced daily [so that she could win the debate]."', answer: 'Adverbial clause of purpose; modifies the verb "practiced".'},
      {question: '6. Combine using an adjectival clause: "I visited the library. The library was renovated last month."', answer: '"I visited the library that (or which) was renovated last month."'},
    ],
  },
  {
    id: 'ss1-english-t1-s3',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'english',
    order: 4,
    title: 'Concord: Indefinite & Collective Nouns',
    summary:
      'Subject-verb agreement rules for indefinite pronouns (each, every, neither, somebody), collective nouns (team, jury, committee), proximity concord (either...or / neither...nor), and tricky plural-looking singular nouns (news, mathematics, measles).',
    readMinutes: 19,
    notes: [],
    introduction:
      'Subject–verb agreement (concord) accounts for more lost marks in WAEC Paper 1 and essay expression than almost any other grammar topic. While "The boy runs" feels effortless, real exam sentences disguise the true subject behind indefinite pronouns ("Everyone in the halls..."), collective nouns ("The jury..."), paired correlatives ("Neither the captain nor the players..."), or singular nouns ending in "-s" ("Physics", "news"). This chapter locks down every tricky concord rule with side-by-side right and wrong examples.',
    definitions: [
      {term: 'Concord (Subject–Verb Agreement)', meaning: 'The grammatical requirement that a finite verb must match its true subject in number (singular/plural) and person.'},
      {term: 'Indefinite Pronoun', meaning: 'A pronoun referring to non-specific persons or things (e.g., each, everyone, somebody, nobody, neither, many, several, all, none).'},
      {term: 'Collective Noun', meaning: 'A singular noun naming a group of individuals regarded either as one united body (singular verb) or as separate acting members (plural verb), e.g., committee, team, crowd, jury.'},
      {term: 'Proximity Concord', meaning: 'The rule applying to "either...or" and "neither...nor" where the verb agrees strictly with the noun or pronoun closest to it.'},
      {term: 'Notional Concord', meaning: 'Choosing singular or plural verb based on meaning rather than surface spelling (e.g., "Fifty thousand naira IS too much" — one single sum!).'},
      {term: 'Parenthetical Phrase', meaning: 'An extra expression like "together with", "as well as", "along with", or "in addition to" that does NOT make a singular subject plural.'},
    ],
    formulas: [
      {label: 'Singular Indefinite Pronouns', expression: 'each / every / either / neither / someone / everyone / nobody + SINGULAR VERB', notes: 'Always singular—even when followed by "of the [plural noun]"!'},
      {label: 'Correlative Proximity Rule', expression: 'Either A or B / Neither A nor B  →  verb agrees with B (nearest subject)', notes: 'e.g., "Neither the coach nor the players ARE ready."'},
      {label: 'Additive Phrase Trap Rule', expression: 'Subject + (as well as / together with / along with) + X  →  verb agrees with Subject ONLY', notes: 'e.g., "The principal, along with his teachers, HAS arrived."'},
    ],
    sections: [
      {
        heading: 'Indefinite Pronouns: Always Singular, Always Plural & Variable',
        paragraphs: [
          'Group indefinite pronouns mentally into three buckets so you never guess under exam pressure.',
        ],
        bullets: [
          'ALWAYS SINGULAR: each, everyone, everybody, someone, anyone, no one, nobody, either, neither, much, one. ✓ "Nobody knows the answer." ✗ "Nobody know the answer."',
          '✓ "Each of the girls sings beautifully." ✗ "Each of the girls sing beautifully."',
          'ALWAYS PLURAL: both, few, many, several. ✓ "Several of the mangoes were ripe."',
          'VARIABLE (check the noun after "of"): all, some, most, none, half. ✓ "Some of the water IS cold" (uncountable). ✓ "Some of the books ARE torn" (countable plural).',
        ],
      },
      {
        heading: 'Collective Nouns, Proximity Concord & Plural-Looking Singulars',
        paragraphs: [
          'Collective nouns shift verb number according to meaning: united action takes a singular verb; divided individual action takes a plural verb.',
        ],
        bullets: [
          'United: "The committee HAS reached its verdict."',
          'Divided: "The committee ARE arguing among themselves about their votes."',
          'Proximity: "Neither the teacher nor the students WERE late." / "Either the players or the coach IS to blame."',
          'Always singular despite "-s": news, mathematics, physics, economics, measles, mumps, billiards. ✓ "The news IS encouraging." ✗ "The news are encouraging."',
          'Always plural (paired items): scissors, trousers, pliers, spectacles, police, cattle, clergy. ✓ "The police HAVE arrested the suspect." ✓ "A PAIR of scissors IS on the desk."',
          'Fixed sums, distances, and time: ✓ "Three hours IS a long exam." ✓ "Ten kilometres IS easy to jog."',
        ],
      },
    ],
    typesList: [
      {name: 'Grammatical Concord', description: 'Matches visible singular/plural form of the head noun.', example: 'The box of pens IS missing.'},
      {name: 'Notional Concord', description: 'Matches intended unity or plurality in meaning.', example: 'Ten million naira IS a huge budget.'},
      {name: 'Proximity Concord', description: 'Matches the subject physically nearest the verb in or/nor structures.', example: 'Either the boy or his sisters ARE cooking.'},
    ],
    characteristics: [
      'Phrases introduced by "as well as", "together with", "in addition to", and "accompanied by" do NOT behave like "and".',
      '"More than one student" takes a singular verb ("has passed"), whereas "One of the students who..." takes a PLURAL verb after "who" ("One of the students who HAVE passed").',
      '"The number of" takes a SINGULAR verb; "A number of" (= several) takes a PLURAL verb!',
    ],
    advantages: [
      'Mastering these exact concord categories instantly eliminates high-frequency errors in Paper 1 MCQs and Paper 2 essays.',
    ],
    disadvantages: [
      'Relying on "what sounds right" fails badly on collective nouns, "each of", and "neither...nor".',
    ],
    table: {
      title: 'Tricky WAEC Concord Pairs: Correct vs Incorrect',
      headers: ['Rule Category', '✗ Incorrect Sentence', '✓ Correct Sentence', 'Why'],
      rows: [
        ['Each of + plural', 'Each of the cars have four tyres.', 'Each of the cars has four tyres.', '"Each" is the singular head'],
        ['As well as', 'Ada, as well as her friends, are here.', 'Ada, as well as her friends, is here.', 'Verb agrees with "Ada" only'],
        ['A / The number of', 'The number of cases are rising.', 'The number of cases is rising.', '"The number" = one figure'],
        ['A number of', 'A number of pupils is absent.', 'A number of pupils are absent.', '"A number of" = several'],
        ['Neither...nor', 'Neither he nor I are invited.', 'Neither he nor I am invited.', 'Proximity matches "I"'],
        ['Uncountable "-s"', 'Mathematics are my favourite subject.', 'Mathematics is my favourite subject.', 'School subject = singular'],
      ],
    },
    diagram: {
      title: 'The 3-Step Concord Checker',
      ascii:
        '  1. Find the MAIN VERB\n' +
        '  2. Strip distractions: (of ..., with ..., as well as ..., who ...)\n' +
        '  3. Test the TRUE SUBJECT:\n' +
        '       - each/every/news/the number of  -->  SINGULAR (is, has, goes)\n' +
        '       - police/cattle/a number of      -->  PLURAL   (are, have, go)\n' +
        '       - either A or B                  -->  match B (nearest word!)',
      description: 'Quick mental filter separating distractors from the true subject before selecting singular or plural verbs.',
    },
    workedExamples: [
      {
        problem: 'Choose the right verb: "Neither the principal nor the vice-principals (was / were) present, though each of the teachers (has / have) signed."',
        steps: [
          'First clause: "Neither the principal nor the vice-principals" → nearest subject is plural "vice-principals" → choose "were".',
          'Second clause: "each of the teachers" → head word is singular "each" → choose "has".',
        ],
        answer: '"were" and "has".',
      },
      {
        problem: 'Explain why both sentences are correct: (1) "The jury has given its verdict." (2) "The jury are divided in their opinions."',
        steps: [
          'In (1), the jury acts as ONE unified body ("its") → singular verb "has".',
          'In (2), members act individually and disagree ("their") → plural verb "are".',
        ],
        answer: 'Sentence (1) reflects collective unity; sentence (2) reflects individual disagreement.',
      },
    ],
    keyPoints: [
      'Indefinite pronouns ending in -one, -body, -thing, plus each, either, neither, always take singular verbs.',
      '"The number of" = singular verb; "A number of" = plural verb.',
      '"Together with" and "as well as" do NOT pluralize a singular subject.',
      'For "either...or" / "neither...nor", match the verb to the closest subject.',
      'Always keep collective pronouns consistent: "The team won ITS match" OR "The team took THEIR seats."',
    ],
    topicSummary:
      'Subject–verb agreement matches finite verbs to the true subject rather than nearby distractor nouns. Singular indefinite pronouns, "the number of", uncountable "-s" nouns, and fixed sums take singular verbs; paired tools, police, cattle, and "a number of" take plural verbs; collective nouns depend on unity versus division; and correlatives obey proximity.',
    practiceQuestions: [
      {question: '1. Choose the correct verb: "The quality of these textbooks (is / are) impressive."', answer: '"is" (the head noun "quality" is singular).'},
      {question: '2. Choose the correct verb: "A number of candidates (was / were) disqualified, while the number of absentees (was / were) low."', answer: '"were" (a number of = several); "was" (the number = one count).'},
      {question: '3. Fix the error: "Every man, woman, and child were given a mosquito net."', answer: '"Every man, woman, and child was given a mosquito net." ("Every" keeps compound subjects singular.)'},
      {question: '4. Choose the correct verb: "Either the prefects or the head girl (is / are) addressing the hall."', answer: '"is" (proximity matches singular "the head girl").'},
      {question: '5. Choose the correct verb: "Five years in secondary school (seem / seems) very short."', answer: '"seems" (a single period of time takes a singular verb).'},
      {question: '6. Correct: "The cattle is grazing near the river and the news are spreading fast."', answer: '"The cattle are grazing near the river and the news is spreading fast."'},
    ],
  },
];
