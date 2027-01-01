import type {LessonTopic} from '../../types';

export const ENG_SS3_T1A_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-eng-1',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'english',
    order: 1,
    title: 'Essay Writing Mastery (WAEC Paper 2)',
    summary:
      'Strategic selection among the five WAEC Paper 2 composition prompts (formal/informal letter, article, speech/debate, narrative, expository), rapid 5-minute outlining, COEM optimization, and hitting 480–550 error-free words in 50 minutes.',
    readMinutes: 21,
    notes: [],
    introduction:
      'Walking into WAEC English Paper 2 Section A, you face five distinct prompts—only ONE needs your pen, yet picking wisely can swing your score by 12 full marks! Strong SS3 candidates never jump blindly at the first familiar phrase; they inspect format certainty, vocabulary richness, and concrete evidence inside 3 minutes, then execute a sharp 50-minute essay protecting every COEM band.',
    definitions: [
      {term: 'Prompt Deconstruction', meaning: 'Breaking an essay question into audience, genre format, key task verbs (discuss, narrate, argue, explain), and mandatory sub-parts.'},
      {term: 'Strategic Prompt Selection', meaning: 'Choosing the single exam question whose format you know 100%, whose topic vocabulary you command, and for which you can supply 4 distinct points.'},
      {term: 'Paragraph Unity', meaning: 'Keeping every sentence inside a paragraph strictly tied to that paragraph’s single topic sentence.'},
      {term: 'Coherence', meaning: 'Logical, smooth progression of ideas across paragraphs using clear transitions, pronoun ties, and balanced sequencing.'},
      {term: 'Register Precision', meaning: 'Calibrating formality, sentence style, and vocabulary accurately to genre (vivid storytelling vs dignified formal letter vs lively newspaper article).'},
    ],
    formulas: [
      {label: '50-Minute Paper 2 Composition Split', expression: '3 min Pick & Unpack  |  5 min Outline  |  35 min Write (~500 words)  |  7 min Proofread!', notes: '7 full minutes editing saves 3–6 Mechanical Accuracy marks!'},
      {label: 'Minimum Word-Count Guardrail', expression: 'Target 480 – 550 words  (Never <450; avoid rambling >700)', notes: 'Sweet spot maximizing depth while capping accidental slips.'},
    ],
    sections: [
      {
        heading: 'Comparing All Five WAEC Paper 2 Prompt Families',
        paragraphs: [
          'Choose based on YOUR strengths rather than classroom rumours:',
        ],
        bullets: [
          'Formal / Semi-formal / Informal Letter: High reliability when you master exact addresses, headings, salutations, and closings—great Organization marks!',
          'Article for Publication: Ideal when you have sharp civic ideas and zero desire to risk letter-address blunders (Title + Body + Byline only).',
          'Speech / Debate: Rewarding if your persuasive voice shines—must nail exact protocol/vocatives and one decisive stand!',
          'Narrative Story (often illustrating a proverb): Best for vivid imagers who maintain consistent Past Tense and avoid dream endings.',
          'Expository Essay: Clean logical choice for analytical minds comfortable with cause-and-effect PEEL paragraphs.',
        ],
      },
      {
        heading: 'Seven Red-Flag Mistakes That Cost Distinction in Section A',
        paragraphs: [
          'Audit every practice essay against these fatal examiner triggers:',
        ],
        bullets: [
          '1. Writing 380 words (instant short-length penalty).',
          '2. Ignoring half of a two-part question (e.g., "causes and solutions").',
          '3. Using SMS abbreviations ("u", "ur", "btw", "pls") or slang ("guy", "wahala") in formal prose.',
          '4. Mixing Letter addresses onto an Article for Publication.',
          '5. Fence-sitting on a Debate motion ("both sides are good").',
          '6. Starting a narrative in Past Tense and drifting into Present mid-climax.',
          '7. Submitting zero proofreading pass—leaving missing full stops and obvious homophones.',
        ],
      },
    ],
    typesList: [
      {name: 'Formal Correspondence', description: 'Two addresses, heading, zero contractions, signed "Yours faithfully".', example: 'Complaint / Application / Letter to Editor.'},
      {name: 'Public Publication', description: 'Catchy headline, broad audience, byline only.', example: 'School magazine or national newspaper article.'},
      {name: 'Spoken Rhetoric', description: 'Tailored protocol/vocatives, persuasive cadence, closing wish/thanks.', example: 'Debate or ceremonial speech.'},
      {name: 'Creative / Analytical Essay', description: 'Narrative arc or objective PEEL exposition.', example: 'Proverb story or social-issue analysis.'},
    ],
    characteristics: [
      'Balanced visual structure: 5–6 crisp indented paragraphs, clear margins, legible handwriting.',
      'Expression holds 40% (20/50) of Section A—invest in exact verbs and varied sentence openings.',
    ],
    advantages: [
      'Treating Section A like a timed 50-minute engineering blueprint eliminates writer’s block and rushed endings.',
    ],
    disadvantages: [
      'Switching essay questions 20 minutes into the exam almost always guarantees an unfinished script under 400 words.',
    ],
    table: {
      title: 'Quick Decision Matrix: Picking Your Best WAEC Paper 2 Prompt',
      headers: ['Genre', 'Mandatory Format Markers', 'Biggest Hidden Trap'],
      rows: [
        ['Formal Letter', '2 addresses, date, Dear Sir, Heading, Yours faithfully + sig + full name', 'Using contractions / pleasantries'],
        ['Informal Letter', '1 address, date, Dear [First], Yours ever + first name', 'Using slang/SMS or full surname'],
        ['Article', 'Headline + Body + Byline (NO addresses!)', 'Adding "Dear Editor" by mistake'],
        ['Debate', 'Chairman/Judges/Timekeeper + propose/oppose + Thank you', 'Fence-sitting on both sides'],
        ['Speech', 'Event-matched dignitaries + Thank you', 'Copying debate "Timekeeper" into send-off'],
      ],
    },
    diagram: {
      title: '50-Minute Execution Timeline (Paper 2 Section A)',
      ascii:
        '  [0–3m] Pick Prompt  ->  [3–8m] 5-Point Outline  ->  [8–43m] Draft ~500w  ->  [43–50m] 4-Pass Edit',
      description: 'Protecting the final 7 minutes strictly for proofreading converts careless slips into A1 Mechanical Accuracy.',
    },
    workedExamples: [
      {
        problem: 'Deconstruct this WAEC prompt: "Write a letter to your cousin abroad describing three ways your school has changed since she left and advising her on preparing for university."',
        steps: [
          'Recipient: cousin (peer/family) → Informal letter (1 address, no heading, first name close).',
          'Task 1: THREE distinct school changes (e.g., solar labs, library renovation, debate club).',
          'Task 2: University prep advice (study habits, time management, financial prudence).',
          'Plan 1 intro + 2 paras changes + 2 paras advice + 1 warm close ≈ 520 words!',
        ],
        answer: 'Informal letter covering BOTH halves (3 school changes + university advice) with warm personal register and first-name sign-off.',
      },
      {
        problem: 'Spot the fatal format error if a student selects: "You are the Chief Speaker in a debate: Television does more harm than good." and writes a 500-word essay titled "Harm of TV" with NO vocatives.',
        steps: [
          'Prompt specifies "Chief Speaker in a debate" → spoken vocative greeting + "I stand to propose/oppose" + rebuttal + "Thank you." are compulsory.',
        ],
        answer: 'Loses Organization marks for missing debate format and spoken audience framing.',
      },
    ],
    keyPoints: [
      'Always spend 3 minutes unpacking BOTH parts of the prompt before picking your question.',
      'Draft 480–550 tight, high-value words and protect a 7-minute proofreading window.',
      'Commit to ONE genre format cleanly—never blend letters with articles or debates with send-offs.',
      'Remember COEM weights: Content 10, Organization 10, Expression 20, Mechanical Accuracy 10.',
    ],
    topicSummary:
      'SS3 essay mastery pairs strategic prompt selection with exact format obedience, 5-minute balanced outlining, expressive varied prose, 480–550 controlled words, and a disciplined 7-minute final edit protecting every COEM mark band.',
    practiceQuestions: [
      {question: '1. Why is it dangerous to change your chosen essay question 20 minutes into Paper 2?', answer: 'You lose the time needed to reach 450 words, outline properly, and proofread—causing severe penalties.'},
      {question: '2. State the ideal word-count target for WAEC Paper 2 Section A and why.', answer: '480–550 words: safely clears the 450-word floor without bloating error risk in Mechanical Accuracy.'},
      {question: '3. Give the exact opening greeting and closing required for a Letter to a Friend vs a Letter to a Manager.', answer: 'Friend: 1 address, "Dear [First Name],", "Yours ever, [First Name]". Manager: 2 addresses, "Dear Sir/Madam,", Heading, "Yours faithfully," + signature + full name.'},
      {question: '4. What distinguishes a "Topic Sentence" from a "Thesis Statement"?', answer: 'Thesis statement guides the entire essay (in Intro); topic sentence guides ONE single body paragraph.'},
      {question: '5. List four concrete transitions that strengthen essay Coherence.', answer: 'Furthermore, however, consequently, in addition, nevertheless, for instance, conversely.'},
      {question: '6. Name the two COEM pillars most harmed by forgetting a formal letter’s signature and heading.', answer: 'Organization (primarily) and Expression/Format appropriateness.'},
    ],
  },
  {
    id: 'ss3-english-t1-s1',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'english',
    order: 2,
    title: 'Full Parts of Speech & Error Spotting',
    summary:
      'High-speed WAEC/JAMB error-spotting diagnostics covering pronoun case (I vs me, who vs whom), comparative/superlative rules, double negatives, misplaced modifiers, article omissions, and countable/uncountable noun traps.',
    readMinutes: 20,
    notes: [],
    introduction:
      'WAEC Paper 1 and JAMB Use of English love camouflaging subtle grammar errors inside ordinary-sounding sentences: "Between you and I...", "She is more taller...", "Can I borrow your furnitures?", "Hardly had he arrived than it rained." This chapter compiles the complete master diagnostic list of high-yield grammar errors across all eight parts of speech.',
    definitions: [
      {term: 'Pronoun Case', meaning: 'Matching subject pronouns (I, he, she, we, they, who) to subject slots and object pronouns (me, him, her, us, them, whom) to verb/preposition object slots.'},
      {term: 'Double Comparative', meaning: 'Redundant stacking of "-er" with "more" or "-est" with "most" (e.g., ✗ "more wiser", "most fastest").'},
      {term: 'Correlative Pair Inversion', meaning: 'Fixed word pairings requiring exact match: "hardly...when", "scarcely...when", "no sooner...than", "neither...nor", "not only...but also".'},
      {term: 'Uncountable Noun Trap', meaning: 'Mass nouns that NEVER take plural "-s" or indefinite "a/an" in Standard English: equipment, furniture, information, advice, luggage, baggage, staff, jewellery.'},
      {term: 'Double Negative', meaning: 'Stacking two negative markers ("hardly no", "didn’t see nobody", "cannot barely") that cancel or corrupt Standard English meaning.'},
    ],
    formulas: [
      {label: 'Between / Preposition Pronoun Rule', expression: 'Preposition (between, with, to, from, for) + OBJECT PRONOUN (me, him, her, us, them, whom)', notes: '✓ "Between you and me"  |  ✗ "Between you and I"!'},
      {label: 'Fixed Negative Inversion Pairs', expression: 'No sooner ... THAN  |  Hardly / Scarcely ... WHEN  (Invert aux + Subj!)', notes: '✓ "No sooner had we sat down than the lights failed."'},
      {label: 'Uncountable Quantifiers', expression: 'a piece of advice / information | an item of furniture / luggage | much equipment (NEVER "furnitures"!)', notes: 'Always take singular verbs: "The equipment IS ready."'},
    ],
    sections: [
      {
        heading: 'Pronoun Case, Comparisons & Article Errors',
        paragraphs: [
          'Always test compound pronouns by dropping the other person mentally ("Between [you and] I" → "Between I"? Clearly WRONG → "Between you and me"!):',
        ],
        bullets: [
          '✗ "Between you and I, he failed." → ✓ "Between you and me, he failed."',
          '✗ "She is taller than me." (colloquial) → ✓ "She is taller than I (am)." (formal WAEC preferred!).',
          '✗ "Of the two sisters, Ada is the tallest." → ✓ "Of the two sisters, Ada is the taller." (Comparative for 2; superlative for 3+!)',
          '✗ "This book is more preferable than that." → ✓ "This book is preferable to that." (Never add "more" or "than" to superior/inferior/preferable/senior/junior!)',
          'Articles: "a university" (/j/ consonant sound!), "an hour" (silent h → vowel sound!), "an honest man", "a European", "an M.P." (/em/!).',
        ],
      },
      {
        heading: 'Uncountable Nouns, Double Negatives & "No Sooner / Hardly"',
        paragraphs: [
          'Memoize these classic West African Paper 1 traps—they repeat almost every single exam year!',
        ],
        bullets: [
          '✗ "Many advices / informations / luggages / equipments / furnitures" → ✓ "Much advice / pieces of information / items of luggage / equipment / furniture".',
          '✗ "He hardly knows nothing about physics." → ✓ "He hardly knows anything about physics."',
          '✗ "No sooner had she stepped out when it poured." → ✓ "No sooner had she stepped out THAN it poured."',
          '✗ "Scarcely had I opened the gate than the dog barked." → ✓ "Scarcely had I opened the gate WHEN the dog barked."',
          '✗ "The two boys love one another." → Traditional WAEC: "each other" (2 people); "one another" (3+).',
        ],
      },
    ],
    typesList: [
      {name: 'Uncountable Noun Traps', description: 'Reject plural "-s" and "a/an"; use "piece/item of".', example: 'advice, equipment, furniture, news, luggage.'},
      {name: 'Latin Comparatives', description: 'Take "to" (never "than") and reject "more".', example: 'senior to, junior to, superior to, inferior to, preferable to.'},
      {name: 'Inversion Trigger Pairs', description: 'No sooner→than; Hardly/Scarcely→when.', example: 'Hardly had he spoken when cheers erupted.'},
      {name: 'Sound-Based Articles', description: '"a/an" follows initial SOUND, not written letter.', example: 'a union, an honour, an SMS, a one-way street.'},
    ],
    characteristics: [
      'Choose "a" vs "an" strictly by initial spoken vowel vs consonant sound ("an hour", "a university").',
      '"Fewer" counts plural items ("fewer mistakes"); "less" measures uncountable quantities ("less water", "less time").',
      'Watch singular-vs-plural idioms: "a ten-naira note", "five pairs of trousers", "a two-week holiday".',
    ],
    advantages: [
      'Spotting these exact 10 error families in under 10 seconds racks up top scores on Paper 1 and JAMB Structure.',
    ],
    disadvantages: [
      'Trusting spoken habits ("informations", "between you and I", "more superior") falls straight into exam traps.',
    ],
    table: {
      title: 'Top 8 High-Yield WAEC/JAMB Error-Spotting Fixes',
      headers: ['✗ Faulty Sentence', '✓ Standard Correction', 'Rule Tested'],
      rows: [
        ['Between you and I, it’s unfair.', 'Between you and me, it’s unfair.', 'Object pronoun after preposition'],
        ['He bought new furnitures.', 'He bought new furniture.', 'Uncountable noun (no -s)'],
        ['This car is more superior than yours.', 'This car is superior to yours.', 'Latin comparative + "to"'],
        ['No sooner did he sit when it rang.', 'No sooner had he sat than it rang.', 'No sooner...than + inversion'],
        ['She gave me an useful advice.', 'She gave me useful advice (a piece of advice).', 'Sound /j/ + uncountable'],
        ['Less students attended today.', 'Fewer students attended today.', 'Countable plural = fewer'],
        ['Of the two, he is the smartest.', 'Of the two, he is the smarter.', 'Comparative strictly for two'],
        ['He cannot hardly see the board.', 'He can hardly see the board.', 'No double negative'],
      ],
    },
    diagram: {
      title: 'Sound Test for Indefinite Article (A vs AN)',
      ascii:
        '  "hour"       --> /aʊə/   (vowel sound!)     --> AN hour\n' +
        '  "university" --> /juː.../ (consonant /j/!)  --> A university\n' +
        '  "honest"     --> /ɒnɪst/ (vowel sound!)     --> AN honest man\n' +
        '  "one-day"    --> /wʌn/   (consonant /w/!)   --> A one-day trip',
      description: 'Ignore silent letters and glide letters—listen strictly to the very first phoneme.',
    },
    workedExamples: [
      {
        problem: 'Find and fix ALL errors: "No sooner had we loaded the heavy luggages when an European tourist bought a more cheaper map."',
        steps: [
          'luggages → luggage (uncountable).',
          'No sooner ... WHEN → THAN.',
          'an European (/j/ consonant!) → a European.',
          'more cheaper (double comparative!) → cheaper.',
        ],
        answer: '"No sooner had we loaded the heavy luggage than a European tourist bought a cheaper map."',
      },
      {
        problem: 'Choose cleanly: "(Less / Fewer) water means (less / fewer) fish survive, and between the warden and (I / me), we need (a / an) honest audit."',
        steps: [
          'water = uncountable → Less; fish (individuals) = countable → fewer.',
          'Object of preposition "between" → me.',
          '"honest" starts with vowel /ɒ/ → an.',
        ],
        answer: '"Less", "fewer", "me", "an".',
      },
    ],
    keyPoints: [
      'Prepositions take object pronouns (me/him/her/us/them/whom) — "Between you and me".',
      'Never pluralize advice, information, equipment, furniture, luggage, baggage, jewellery.',
      'Pair "No sooner...than" and "Hardly/Scarcely...when"; use "to" after senior/superior/preferable.',
      'Use "a/an" by SOUND (a university, an hour); "fewer" for countable, "less" for uncountable.',
    ],
    topicSummary:
      'High-speed error spotting covers every major word class: pronoun case after prepositions, uncountable noun traps, Latin comparatives, double negatives, sound-based articles, "fewer vs less", and inverted pairs ("no sooner...than", "hardly...when").',
    practiceQuestions: [
      {question: '1. Choose: "She is one of the smartest girls; indeed, of the twins she is the (smarter / smartest)."', answer: 'smarter (comparing exactly two).'},
      {question: '2. Fix: "The staff have received their equipments and valuable informations."', answer: '"The staff have received their equipment and valuable information."'},
      {question: '3. Fix: "Hardly had the whistle blown than spectators invaded the pitch."', answer: '"Hardly had the whistle blown when spectators invaded the pitch."'},
      {question: '4. Fill a/an: "____ honest judge, ____ unanimous decision, ____ M.Sc. degree, ____ one-room flat."', answer: 'an honest, a unanimous, an M.Sc., a one-room.'},
      {question: '5. Choose: "He is junior (than / to) me, yet earns (less / fewer) complaints."', answer: 'to; fewer.'},
      {question: '6. Correct: "They divided the oranges among the two boys and promised to respect each other."', answer: '"They divided the oranges between the two boys and promised to respect each other." ("between" for 2; "among" for 3+.)'},
    ],
  },
  {
    id: 'ss3-english-t1-s2',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'english',
    order: 3,
    title: 'Nominal, Adjectival & Adverbial Clauses',
    summary:
      'WAEC Paper 2 terminal mastery drill: distinguishing phrases from clauses, nominal vs adjectival vs adverbial clauses inside authentic long comprehension excerpts, and writing exact zero-loss examiner function answers.',
    readMinutes: 20,
    notes: [],
    introduction:
      'Almost EVERY WAEC English Paper 2 comprehension passage asks at least one 2-mark question: "(i) What grammatical name is given to this expression as it is used in the passage? (ii) What is its function?" Getting (i) right ("Adverbial clause of concession") and stating (ii) lazily ("It tells us more") forfeits the second mark! This SS3 terminal drill sharpens rapid, exact phrase-vs-clause scoring.',
    definitions: [
      {term: 'Phrase vs Clause', meaning: 'A phrase has NO finite verb ("despite the heavy rain", "running down the hill"); a clause ALWAYS has a subject + finite verb ("although rain fell heavily").'},
      {term: 'Nominal (Noun) Clause', meaning: 'Finite subordinate clause occupying a noun slot (subject, object, complement, prepositional object, or appositive) — passes the "IT" swap test.'},
      {term: 'Adjectival (Relative) Clause', meaning: 'Finite clause qualifying an adjacent noun/pronoun antecedent, introduced by who/whom/whose/which/that/where/when.'},
      {term: 'Adverbial Clause', meaning: 'Finite clause modifying a verb (or adjective/clause) by specifying time, place, reason, condition, concession, purpose, result, comparison, or manner.'},
      {term: 'Non-Finite Participial Phrase', meaning: 'Expression beginning with "-ing", "-ed", or "to + V₁" lacking tense/subject agreement—classified strictly as a PHRASE, NEVER a clause!'},
    ],
    formulas: [
      {label: '2-Mark WAEC Scoring Formula', expression: '(i) Exact Name (phrase OR clause + subtype)  +  (ii) Action Verb + Quoted Target Word', notes: 'Adjectival → "qualifies [noun]" | Adverbial → "modifies [verb]" | Noun → "subject/object of [verb]".'},
      {label: 'Zero-Confusion Finite Verb Check', expression: 'Does the verb show PAST/PRESENT/FUTURE or agree with a subject? YES → CLAUSE | NO (-ing / to-V) → PHRASE!', notes: '"To pass the exam" = INFINITIVE PHRASE (no finite verb!).'},
    ],
    sections: [
      {
        heading: 'Fast Comparison: Tricky Phrases Disguised as Clauses',
        paragraphs: [
          'Examiners routinely quote non-finite expressions ("Exhausted by the long trek", "Before leaving the hall", "To win the trophy") specifically to trap candidates who shout "Clause!" without checking for a finite verb:',
        ],
        bullets: [
          '"In spite of his illness" → Prepositional PHRASE (no finite verb!).',
          '"Although he was ill" → Adverbial CLAUSE of concession (finite verb: "was"!).',
          '"Driven by hunger" → Participial PHRASE (modifies/qualifies noun — NOT a clause!).',
          '"Because hunger drove him" → Adverbial CLAUSE of reason (finite verb: "drove"!).',
          '"To succeed in life" → Infinitive PHRASE ("to succeed" has no tense!).',
        ],
      },
      {
        heading: 'WAEC-Style Passage Drill (5 Mixed Quoted Expressions)',
        paragraphs: [
          'PASSAGE: "(1) [Having waited since dawn], the villagers cheered loudly (2) [when the tanker finally arrived]. The chief declared (3) [that clean water belongs to every citizen]. However, the pump (4) [which the contractor installed] leaked within hours, forcing elders to doubt (5) [whether the firm tested the valves]."',
        ],
        bullets: [
          '(1) "Having waited since dawn" → Participial phrase (NO finite verb); qualifies/describes the noun "villagers" (or modifies "cheered").',
          '(2) "when the tanker finally arrived" → Adverbial clause of time; modifies the verb "cheered".',
          '(3) "that clean water belongs to every citizen" → Noun (nominal) clause; object of the verb "declared".',
          '(4) "which the contractor installed" → Adjectival (relative) clause; qualifies the noun "pump".',
          '(5) "whether the firm tested the valves" → Noun (nominal) clause; object of the verb/infinitive "to doubt".',
        ],
      },
    ],
    typesList: [
      {name: 'Nominal (Noun) Clause', description: 'Subject, object, complement, prep. obj., apposition.', example: 'What matters most is honesty.'},
      {name: 'Adjectival Clause', description: 'Qualifies antecedent noun/pronoun.', example: 'The road that floods yearly is closed.'},
      {name: 'Adverbial Clause (9 subtypes)', description: 'Time, place, reason, condition, concession, purpose, result, manner, comparison.', example: 'She ran faster than he expected (comparison).'},
      {name: 'Phrases (NO finite verb)', description: 'Noun phrase, adjectival/participial phrase, prepositional/adverbial phrase.', example: 'Under the scorching sun (prepositional phrase).'},
    ],
    characteristics: [
      'Always quote the EXACT target word inside quotation marks in part (ii) ("modifies the verb \'cheered\'").',
      'Watch adverbial clauses of comparison ("than he expected", "as tall as his father is")—often overlooked in SS3!',
    ],
    advantages: [
      'Checking finite verbs FIRST guarantees you never throw away 2 marks calling a phrase a clause.',
    ],
    disadvantages: [
      'Writing vague functions ("modifies the sentence", "adds more meaning") loses the second mark automatically.',
    ],
    table: {
      title: 'Exact Examiner Answer Verbs for Every Grammatical Label',
      headers: ['Grammatical Label', 'Exact Action Verb Required', 'Target Word Class'],
      rows: [
        ['Noun / Nominal clause', 'Subject of / Object of / Complement of / In apposition to', 'Verb / Preposition / Abstract noun'],
        ['Adjectival clause / phrase', 'Qualifies (describes)', 'Exact antecedent noun/pronoun'],
        ['Adverbial clause / phrase', 'Modifies', 'Exact verb / adjective / adverb'],
        ['Noun phrase', 'Subject / Object / Complement of', 'Exact verb / preposition'],
      ],
    },
    diagram: {
      title: 'Terminal 4-Step WAEC Parsing Checklist',
      ascii:
        '  1. Check FINITE VERB?    No --> PHRASE   |   Yes --> CLAUSE\n' +
        '  2. Swap with "IT"?       Yes --> NOMINAL (Subject / Object / Appos.)\n' +
        '  3. Describes NOUN next?  Yes --> ADJECTIVAL ("qualifies [noun]")\n' +
        '  4. Answers when/why/if?  Yes --> ADVERBIAL of [subtype] ("modifies [verb]")',
      description: 'Four rapid checks securing 100% accuracy on Paper 2 grammatical name and function items.',
    },
    workedExamples: [
      {
        problem: 'Parse: "He spoke [so loudly that the neighbours complained]."',
        steps: [
          'Finite verb present: "complained" → clause.',
          'Signal pair "so ... that" expresses outcome/consequence → adverbial clause of result.',
          'Target modified: verb "spoke" (or adverb "loudly").',
        ],
        answer: 'Adverbial clause of result; modifies the verb "spoke" (or adverb "loudly").',
      },
      {
        problem: 'Parse: "[By sunrise], the rescue boat had reached the shore."',
        steps: [
          'Check finite verb inside "[By sunrise]": NONE!',
          'Introduced by preposition "By", tells WHEN the boat reached → prepositional (adverbial) phrase of time.',
        ],
        answer: 'Adverbial (prepositional) phrase of time; modifies the verb "had reached".',
      },
    ],
    keyPoints: [
      'Always test for a FINITE verb first to separate phrases from clauses cleanly.',
      'Use exact WAEC verbs: adjectival "qualifies [noun]"; adverbial "modifies [verb]"; nominal "subject/object of [verb]".',
      'Always quote the exact word modified/qualified inside inverted commas.',
      'Remember "to + V₁" and lone "-ing" words are non-finite (phrases, NOT clauses).',
    ],
    topicSummary:
      'Terminal WAEC clause mastery unites finite-verb screening (phrase vs clause) with exact identification and function phrasing across nominal, adjectival, and all nine adverbial subtypes—including tricky appositive clauses, comparison clauses, and non-finite phrases.',
    practiceQuestions: [
      {question: '1. Phrase or Clause? Explain: "Despite scoring high marks in Chemistry..."', answer: 'Phrase ("scoring" is a non-finite gerund, zero finite verb — prepositional/adverbial phrase of concession).'},
      {question: '2. Name & state function: "The fact [that he apologized early] saved his friendship."', answer: 'Noun (nominal) clause; in apposition to the noun "fact".'},
      {question: '3. Name & state function: "Run [as fast as your legs can carry you]."', answer: 'Adverbial clause of comparison/manner; modifies the verb "Run".'},
      {question: '4. Name & state function: "Every student [prepared for the test] passed cleanly."', answer: 'Participial / adjectival phrase (no finite verb); qualifies the noun "student".'},
      {question: '5. Name & state function: "She whispered [lest the guard should hear her]."', answer: 'Adverbial clause of purpose (negative purpose); modifies the verb "whispered".'},
      {question: '6. State what is incomplete about writing: "Function: It modifies the rest of the sentence."', answer: 'Too vague—WAEC demands naming the exact quoted verb (e.g., modifies the verb "whispered").'},
    ],
  },
  {
    id: 'ss3-english-t1-s3',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'english',
    order: 4,
    title: 'Oral English: Vowel & Diphthong Drills',
    summary:
      'Terminal SS3 WAEC Paper 3 drill across all 20 English vowels: rapid IPA symbol recognition, unexpected silent/French/loanword vowel spellings, minimal-pair discrimination, and timed 10-question exam sprint.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Paper 3 Section 1 & 2 (Vowels and Diphthongs) rewards sharp instant recognition—there is zero room for second-guessing between /ʌ/ and /ɜː/ or /eə/ and /ɪə/ under the exam timer! This high-intensity SS3 drill gathers the trickiest recurring WAEC vowel words into rapid matching blocks.',
    definitions: [
      {term: 'Pure vs Gliding Vowel', meaning: 'Monophthongs (12) maintain steady tongue shape; diphthongs (8) glide across two targets inside one syllable.'},
      {term: 'Triphthong', meaning: 'A glide moving through a closing diphthong into schwa /ə/ (e.g., "fire" /aɪə/, "hour" /aʊə/, "layer" /eɪə/).'},
      {term: 'Stressed vs Unstressed Vowel', meaning: 'Content words carry full clear vowels in stressed syllables; unstressed grammatical syllables frequently shrink to /ə/ or /ɪ/.'},
      {term: 'Vowel Quantity (Length)', meaning: 'Contrasting long tense vowels (marked ː) against short lax neighbours (/iː–ɪ/, /uː–ʊ/, /ɑː–æ/, /ɔː–ɒ/, /ɜː–ʌ/).'},
      {term: 'WAEC Odd-One-Out Format', meaning: 'Exam task listing four words sharing one underlined spelling where three share one vowel sound and one hides a completely different phoneme.'},
    ],
    formulas: [
      {label: 'Master 20-Vowel Recall Check', expression: '5 Long (/iː,ɑː,ɔː,uː,ɜː/)  +  7 Short (/ɪ,e,æ,ɒ,ʊ,ʌ,ə/)  +  8 Diphthongs (/eɪ,aɪ,ɔɪ,əʊ,aʊ,ɪə,eə,ʊə/)', notes: 'Total = 20 English vowel phonemes!'},
    ],
    sections: [
      {
        heading: 'Most-Repeated WAEC Paper 3 Vowel Trap Words',
        paragraphs: [
          'Read each anchor list once daily during SS3 mock weeks—every single word below has appeared across past WAEC/JAMB papers:',
        ],
        bullets: [
          '/iː/: quay, debris, suite, police, machine, people, key, fetus, receive.',
          '/ɪ/: women, busy, business, build, pretty, minute, village, marriage, guilt.',
          '/e/: leopard, friend, said, says, bury, any, many, jeopardy, leisure.',
          '/æ/: plait, plaid, harass, salmon, arrow, badge.',
          '/ɑː/: clerk, heart, hearth, palm, calm, laugh, draught (BrE), aunt, sergeant.',
          '/ɒ/: yacht, cough, wash, want, watch, knowledge, bureaucracy, quantity.',
          '/ɔː/: broad, sword, water, daughter, court, chalk, law, quarter, warm.',
          '/ʌ/: blood, flood, onion, worry, thorough, rough, tough, double, cousin, money.',
          '/ɜː/: colonel, journey, courtesy, scourge, heard, pearl, early, work, world, word.',
          '/əʊ/: sew, brooch, dough, soul, shoulder, mauve, yolk, folk, plateau.',
          '/eə/: heir, mayor, prayer, tear (rip), bear, swear, aerial, questionnaire.',
          '/ɪə/: weird, fierce, peer, tier, tear (eye), idea, museum, souvenir.',
        ],
      },
      {
        heading: 'Rapid Timed Odd-One-Out Sprint (Check Instantly!)',
        paragraphs: [
          'Notice how one sneaky word breaks the visual pattern in every row:',
        ],
        bullets: [
          '1. quay, people, debris, pretty → ✓ pretty (/ɪ/; others /iː/).',
          '2. clerk, heart, sergeant, earth → ✓ earth (/ɜː/; others /ɑː/).',
          '3. bread, said, bury, bead → ✓ bead (/iː/; others /e/).',
          '4. colonel, journey, honour, heard → ✓ honour (/ɒ/; others /ɜː/).',
          '5. sew, brooch, shoe, yolk → ✓ shoe (/uː/; others /əʊ/).',
          '6. tear(rip), bear, heir, deer → ✓ deer (/ɪə/; others /eə/).',
        ],
      },
    ],
    typesList: [
      {name: 'Homograph Vowel Splits', description: 'Same spelling, two meanings & vowels!', example: 'tear (/tɪə/ drop vs /teə/ rip); bow (/baʊ/ bend vs /bəʊ/ ribbon); wind (/wɪnd/ air vs /waɪnd/ turn).'},
      {name: 'Triphthong Words', description: 'Diphthong + /ə/ sequence.', example: 'player /eɪə/, liar /aɪə/, flower /aʊə/, royal /ɔɪə/.'},
    ],
    characteristics: [
      'Always read surrounding context if a homograph appears ("Don’t tear the page" = /teə/; "a tear rolled down" = /tɪə/).',
      'Watch "says" (/sez/ — vowel /e/, NOT /eɪ/!) vs "say" (/seɪ/!).',
    ],
    advantages: [
      'Locking in these 50 high-yield anomaly words solves virtually every tough vowel question in WAEC & JAMB.',
    ],
    disadvantages: [
      'Confusing homographs or sounding out "sergeant/colonel/brooch/yacht" phonetically guarantees wrong answers.',
    ],
    table: {
      title: 'Top 8 Extreme Spelling-vs-Sound Vowel Surprises',
      headers: ['Word', 'Wrong Guess', 'True IPA Vowel', 'Anchor Rhyme'],
      rows: [
        ['colonel', '/ɒ/', '/ɜː/ (/ˈkɜːnl/)', 'kernel'],
        ['sergeant', '/ɜː/', '/ɑː/ (/ˈsɑːdʒənt/)', 'large-ant'],
        ['says', '/eɪ/', '/e/ (/sez/)', 'bed'],
        ['quay', '/eɪ/', '/iː/ (/kiː/)', 'key'],
        ['brooch', '/uː/', '/əʊ/ (/brəʊtʃ/)', 'coach'],
        ['yacht', '/æ/', '/ɒ/ (/jɒt/)', 'cot'],
        ['bury', '/ʌ/', '/e/ (/ˈberi/)', 'berry'],
        ['draught', '/ɔː/', '/ɑː/ (/drɑːft/)', 'craft'],
      ],
    },
    diagram: {
      title: 'Homograph Context Disambiguator',
      ascii:
        '  "wind" : blowing air = /wɪnd/ (/ɪ/)   |  turn a clock = /waɪnd/ (/aɪ/)\n' +
        '  "lead" : guide       = /liːd/ (/iː/)  |  heavy metal  = /led/   (/e/)\n' +
        '  "row"  : line/paddle = /rəʊ/  (/əʊ/)  |  loud quarrel = /raʊ/   (/aʊ/)',
      description: 'Identical spellings shift vowel phoneme completely based on sentence meaning.',
    },
    workedExamples: [
      {
        problem: 'Pick the word matching the vowel in "s**er**geant": (A) service (B) certain (C) heart (D) murder.',
        steps: [
          '"sergeant" = /ˈsɑːdʒənt/ (vowel /ɑː/, British RP!).',
          'service, certain, murder all have /ɜː/; only "heart" = /hɑːt/ has /ɑː/.',
        ],
        answer: '(C) heart (/ɑː/).',
      },
      {
        problem: 'Pick the word matching "**y**acht": (A) match (B) wash (C) court (D) cat.',
        steps: [
          '"yacht" = /jɒt/ (vowel /ɒ/, silent "ch").',
          '"wash" = /wɒʃ/ shares short /ɒ/.',
        ],
        answer: '(B) wash (/ɒ/).',
      },
    ],
    keyPoints: [
      'Memorize British RP anomalies: sergeant (/ɑː/), colonel (/ɜː/), says (/e/), bury (/e/), quay (/iː/), yacht (/ɒ/), brooch (/əʊ/).',
      'Disambiguate homographs (lead, wind, tear, bow, row) strictly from context.',
      'Practice odd-one-out sets aloud so vowel length and glide differences jump out instantaneously.',
    ],
    topicSummary:
      'Mastering all 20 English vowels for SS3 exams means drilling high-frequency spelling anomalies (colonel, sergeant, yacht, says, quay, brooch), homograph context shifts, and timed odd-one-out minimal-pair eliminations.',
    practiceQuestions: [
      {question: '1. Choose matching vowel for "**b**ury": (A) hurry (B) furry (C) many (D) curry.', answer: '(C) many (/e/).'},
      {question: '2. Choose matching vowel for "broo**ch**" (/əʊ/): (A) soon (B) coach (C) smooth (D) mood.', answer: '(B) coach (/əʊ/).'},
      {question: '3. Odd one out: lead(metal), bread, friend, read(past), bead.', answer: '"bead" (/iː/); all others contain /e/.'},
      {question: '4. Give the exact vowel phoneme in "says" vs "say".', answer: 'says = /e/; say = /eɪ/.'},
      {question: '5. State the two distinct pronunciations of "bow" with meanings.', answer: '/baʊ/ (bend forward / front of ship); /bəʊ/ (ribbon knot / weapon shooting arrows).'},
      {question: '6. Odd one out: draught(BrE), laugh, palm, clerk, work.', answer: '"work" (/ɜː/); all others contain /ɑː/.'},
    ],
  },
];
