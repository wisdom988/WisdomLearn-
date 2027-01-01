import type {LessonTopic} from '../../types';

export const ENG_SS2_T1A_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-eng-1',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'english',
    order: 1,
    title: 'Clauses: Main, Subordinate & Relative',
    summary:
      'Distinguishing independent (main) clauses from dependent (subordinate) clauses, coordinating vs subordinating links, simple/compound/complex sentence types, and accurate relative-clause reduction.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Strong academic and exam writing blends short punchy simple sentences with richer compound and complex sentences built from main and subordinate clauses. Knowing where a main clause ends and a subordinate or relative clause begins eliminates sentence fragments, clarifies logic, and earns reliable marks on WAEC Paper 2 clause-identification questions.',
    definitions: [
      {term: 'Main (Independent) Clause', meaning: 'A clause containing a subject and finite verb that expresses a complete thought and can stand alone as a sentence.'},
      {term: 'Dependent Clause', meaning: 'A clause carrying a subject and finite verb that begins with a subordinator or relative pronoun and cannot stand alone as a complete sentence.'},
      {term: 'Sentence Fragment', meaning: 'An incomplete dependent clause or phrase punctuated incorrectly as if it were a full sentence (e.g., "Because the road was blocked.").'},
      {term: 'Coordinating Conjunction (FANBOYS)', meaning: 'Linkers (for, and, nor, but, or, yet, so) joining two equal main clauses into a compound sentence.'},
      {term: 'Relative Pronoun / Adverb', meaning: 'Words (who, whom, whose, which, that, where, when, why) linking an adjectival relative clause back to its antecedent.'},
      {term: 'Reduced Relative Clause', meaning: 'A tightened version omitting relative pronoun + "be" (e.g., "The girl [who is] sitting near the door" → "The girl sitting near the door").'},
    ],
    formulas: [
      {label: 'Sentence Type Formulas', expression: 'Simple = 1 Main  |  Compound = Main + FANBOYS + Main  |  Complex = Main + Subordinate', notes: 'Compound-Complex = 2+ Main + 1+ Subordinate!'},
      {label: 'Preposition + Relative Pronoun', expression: '✓ "the chair ON which he sat"  |  ✗ "the chair on THAT he sat"', notes: 'Never place "that" directly after a preposition!'},
    ],
    sections: [
      {
        heading: 'Fixing Fragments & Mastering Relative Pronouns',
        paragraphs: [
          'A subordinate clause written alone with a capital letter and full stop is a sentence fragment—a serious error in essays. Always attach it to a main clause!',
        ],
        bullets: [
          '✗ Fragment: "Although she practised daily for the inter-school quiz."',
          '✓ Fixed (complex): "Although she practised daily for the inter-school quiz, she still felt nervous."',
          '✗ Wrong pronoun: "The man to who I spoke helped me." → ✓ "The man to whom I spoke helped me." (Object of preposition "to" requires "whom"!)',
          '✗ "The day where we graduated was joyful." → ✓ "The day when (or on which) we graduated was joyful."',
        ],
      },
      {
        heading: 'Sentence Variety: Simple, Compound, Complex & Compound-Complex',
        paragraphs: [
          'Compare how changing clause structure shapes rhythm and emphasis:',
        ],
        bullets: [
          'Simple: "The flood destroyed the bridge." (Sharp punch for climax or topic sentence!)',
          'Compound: "The flood destroyed the bridge, and commuters struggled for days." (Equal weight.)',
          'Complex: "Because the flood destroyed the bridge, commuters struggled for days." (Clear cause-effect!) ',
          'Compound-Complex: "When the rains eased, engineers rebuilt the bridge, and traffic flowed normally again."',
        ],
      },
    ],
    typesList: [
      {name: 'Simple Sentence', description: 'One independent clause; may have compound subject/verb.', example: 'Ada and Bola studied and passed.'},
      {name: 'Compound Sentence', description: 'Two or more independent clauses joined by FANBOYS or semicolon.', example: 'He ran fast, yet he missed the bus.'},
      {name: 'Complex Sentence', description: 'One main clause plus at least one subordinate clause.', example: 'We cheered when the trophy arrived.'},
      {name: 'Compound-Complex Sentence', description: 'Combines coordination and subordination.', example: 'Although it rained, they played, and fans stayed.'},
    ],
    characteristics: [
      'When a dependent clause comes FIRST, place a comma right before the main clause ("If you revise, you pass.").',
      'When a dependent clause follows the main clause, omit the comma unless showing sharp contrast ("You pass if you revise.").',
      'Relative adverbs "where" (place), "when" (time), and "why" (reason) replace "in which / on which / for which".',
    ],
    advantages: [
      'Mixing main, subordinate, and reduced relative clauses gives essays crisp academic flow.',
    ],
    disadvantages: [
      'Dropping a main clause creates a fragment; forgetting "whom" after prepositions loses objective accuracy marks.',
    ],
    table: {
      title: 'Subordinate Clause Signals & Sentence Classification',
      headers: ['Sentence Example', 'Main Clause', 'Subordinate Clause', 'Sentence Type'],
      rows: [
        ['Rain fell heavily.', 'Rain fell heavily', '(None)', 'Simple'],
        ['Rain fell, so we stayed indoors.', 'Rain fell / we stayed indoors', '(None — both equal!)', 'Compound'],
        ['We stayed indoors because rain fell.', 'We stayed indoors', 'because rain fell', 'Complex'],
        ['The town where I grew up thrives.', 'The town thrives', 'where I grew up', 'Complex (relative)'],
      ],
    },
    diagram: {
      title: 'Dependent Clause Attachment Patterns',
      ascii:
        '  FRONTED :  [Because power failed],  [we lit solar lamps].\n' +
        '              Subordinate + COMMA      Main Clause\n' +
        '  EMBEDDED:  [The lamp]  [that I bought]  [glows brightly].\n' +
        '              Subj...    Relative Clause   ...Predicate',
      description: 'Subordinate clauses can open a sentence (requiring a comma) or embed right inside a main clause around a noun.',
    },
    workedExamples: [
      {
        problem: 'Classify and fix the sentence error: "The bridge collapsed during the storm. Which left three villages isolated."',
        steps: [
          '"Which left three villages isolated." is a dependent relative fragment punctuated as a standalone sentence.',
          'Merge it smoothly onto the main clause using a comma (non-defining comment on whole event).',
        ],
        answer: '"The bridge collapsed during the storm, which left three villages isolated." (Complex sentence.)',
      },
      {
        problem: 'Tighten this wordy sentence using a reduced relative clause: "The books which are lying on the top shelf belong to the prefect."',
        steps: [
          'Drop "which are" (relative pronoun + BE).',
          'Keep participial phrase "lying on the top shelf".',
        ],
        answer: '"The books lying on the top shelf belong to the prefect."',
      },
    ],
    keyPoints: [
      'A main clause stands alone; a subordinate clause begins with a subordinator/relative pronoun and needs a main clause.',
      'Never punctuate a "because..." or "which..." clause by itself as a sentence.',
      'After prepositions, use "whom" (people) or "which" (things)—never "that".',
      'Always use a comma after a fronted adverbial clause.',
    ],
    topicSummary:
      'Main and subordinate clauses combine into simple, compound, complex, and compound-complex sentences. Avoiding fragments, choosing exact relative pronouns (whom/which/where/when), and using reduced relative clauses produce polished, logically linked prose.',
    practiceQuestions: [
      {question: '1. Identify the sentence type: "She revised thoroughly, yet the exam surprised her because it emphasized practicals."', answer: 'Compound-complex (two main clauses joined by "yet" + one subordinate adverbial clause of reason).'},
      {question: '2. Fix the fragment: "While we were waiting for the governor’s convoy at the dusty square."', answer: 'Attach a main clause: "While we were waiting for the governor’s convoy at the dusty square, a sudden breeze cooled the crowd."'},
      {question: '3. Correct: "The lady about that we spoke has arrived."', answer: '"The lady about whom we spoke has arrived." (Preposition + person = whom.)'},
      {question: '4. Reduce the relative clause: "Students who are caught cheating face suspension."', answer: '"Students caught cheating face suspension."'},
      {question: '5. Choose: "That is the hostel (which / where) I spent three happy years."', answer: '"where" (equivalent to "in which").'},
      {question: '6. Combine into one complex sentence: "He spoke calmly. The audience ignored him."', answer: '"Although he spoke calmly, the audience ignored him."'},
    ],
  },
  {
    id: 'ss2-english-t1-s1',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'english',
    order: 2,
    title: 'Grammar: Complex Clause Analysis',
    summary:
      'Deep parsing of noun clauses (subject, object, complement, apposition, object of preposition) versus adjectival and adverbial clauses, plus handling nested clauses inside long WAEC comprehension sentences.',
    readMinutes: 20,
    notes: [],
    introduction:
      'SS2 and SS3 WAEC comprehension passages routinely underline tricky "that...", "what...", "how...", or "whether..." clauses—testing whether you can tell a noun clause apart from an adjectival or adverbial clause! Remember: "that he cheated" can act as a noun clause ("That he cheated shocked us"), whereas "the test that he cheated on" is adjectival. This chapter gives you a surgical test for nested complex sentences.',
    definitions: [
      {term: 'Noun (Nominal) Clause', meaning: 'A subordinate clause functioning exactly like a single noun—replaceable by "it" or "something" (introduced by that, what, who, how, why, whether, if, whoever).'},
      {term: 'Noun Clause in Apposition', meaning: 'A "that"-clause sitting right beside an abstract noun (fact, news, rumour, belief, hope) to spell out its exact content (e.g., "The news [that she won] delighted us").'},
      {term: 'Extraposed Subject Clause', meaning: 'A noun clause pushed to the end of a sentence using dummy "It" at the front (e.g., "It is obvious [that he lied]" = "[That he lied] is obvious").'},
      {term: 'Nested Clause', meaning: 'A subordinate clause embedded inside another subordinate clause (e.g., "I know [that he left (before the bell rang)]").'},
      {term: 'Prepositional Complement Clause', meaning: 'A noun clause acting directly as the object of a preposition (e.g., "She apologized for [what she said]").'},
    ],
    formulas: [
      {label: 'The "IT / SOMETHING" Noun-Clause Swap Test', expression: 'Replace whole clause with "IT" → Still grammatical? → YES = NOUN CLAUSE!', notes: 'e.g., "We know [where he lives]" → "We know IT" (✓ Noun clause, object of "know"!).'},
      {label: 'WAEC Apposition vs Adjectival Test', expression: 'Does "that" replace a noun inside the clause? YES → Adjectival | NO (just introduces a fact!) → Noun Clause in Apposition!', notes: '"The rumour [that he resigned]" → cannot say "he resigned the rumour" → NOUN clause in apposition!'},
    ],
    sections: [
      {
        heading: 'Five Exact Functions of Noun Clauses',
        paragraphs: [
          'Always quote the EXACT verb, preposition, or noun the clause serves when answering WAEC grammatical-function questions:',
        ],
        bullets: [
          '1. Subject of verb: "[What you just said] hurts my feelings." → Subject of the verb "hurts".',
          '2. Direct object of verb: "Everyone heard [that the bus broke down]." → Object of the verb "heard".',
          '3. Subject complement: "The truth is [that we need more practice]." → Complement of linking verb "is".',
          '4. Object of preposition: "Success depends on [how consistently you study]." → Object of preposition "on".',
          '5. Apposition to noun: "The fact [that prices doubled] alarmed buyers." → In apposition to the noun "fact".',
        ],
      },
      {
        heading: 'Telling Look-Alike Clauses Apart ("that", "where", "when")',
        paragraphs: [
          'Never guess clause type from its opening word alone! Look at how "where he hid the key" transforms into THREE completely different clause types depending on its host sentence:',
        ],
        bullets: [
          'Noun clause: "Nobody knows [where he hid the key]." (Swap "Nobody knows IT" → object of "knows"!)',
          'Adjectival clause: "The cupboard [where he hid the key] is locked." (Qualifies noun "cupboard"!)',
          'Adverbial clause of place: "Put the book [where he hid the key]." (Modifies verb "Put"!)',
        ],
      },
    ],
    typesList: [
      {name: 'That-Clause', description: 'Declares a fact, belief, or report.', example: 'That she passed surprised nobody.'},
      {name: 'Wh- / Whether Noun Clause', description: 'Embeds an indirect question or unknown fact.', example: 'Whether he arrives depends on traffic.'},
      {name: 'Appositive That-Clause', description: 'Explains abstract noun (news, rumour, hope, idea, fact).', example: 'His hope that rains will come grew stronger.'},
    ],
    characteristics: [
      'A noun clause in apposition explains nouns like fact, news, belief, claim, rumour, fear, hope, and cannot replace the noun inside itself.',
      'In "I doubt whether...", "whether" (not "if") is standard in formal subjects ("Whether we win is uncertain", NOT "If we win is uncertain"!).',
      'Watch embedded verb order: ✓ "Explain why he left" (✗ NOT "Explain why did he leave").',
    ],
    advantages: [
      'The IT-swap test and apposition test turn the hardest WAEC Paper 2 grammar questions into guaranteed full marks.',
    ],
    disadvantages: [
      'Calling an appositive "that"-clause an "adjectival clause" is the #1 mistake SS2–SS3 students lose 2 full marks on.',
    ],
    table: {
      title: 'Same Word, Three Different Clauses ("when" / "where" / "that")',
      headers: ['Sentence', 'Clause Type', 'WAEC Function Statement'],
      rows: [
        ['I forgot [when the exam starts].', 'Noun clause', 'Object of the verb "forgot"'],
        ['The morning [when the exam starts] is Monday.', 'Adjectival clause', 'Qualifies the noun "morning"'],
        ['We entered [when the exam started].', 'Adverbial clause of time', 'Modifies the verb "entered"'],
        ['The claim [that he cheated] was false.', 'Noun clause in apposition', 'In apposition to the noun "claim"'],
        ['The story [that he wrote] won gold.', 'Adjectival clause', 'Qualifies the noun "story"'],
      ],
    },
    diagram: {
      title: 'Appositive Noun Clause vs Adjectival Relative Clause',
      ascii:
        '  Test A: "The news [that the dam burst] scared us."\n' +
        '           Ask: "the news = the dam burst?"  --> YES!  ==> NOUN CLAUSE in apposition!\n' +
        '\n' +
        '  Test B: "The news [that he read aloud] scared us."\n' +
        '           Ask: "he read aloud [the news]?"  --> YES!  ==> ADJECTIVAL CLAUSE!',
      description: 'Quick equality-vs-slot test distinguishing appositive noun clauses from look-alike relative clauses.',
    },
    workedExamples: [
      {
        problem: 'Parse the bracketed clause: "Our teacher remained proud of [what the debate team achieved]."',
        steps: [
          'Has finite verb "achieved" → clause.',
          'Swap with "it": "Our teacher remained proud of IT." → grammatical!',
          'Follows the preposition "of" directly.',
        ],
        answer: 'Grammatical name: Noun clause. Function: Object of the preposition "of".',
      },
      {
        problem: 'Explain the difference in: "The belief [that honesty pays]" vs "The belief [that my father taught me]".',
        steps: [
          'In the first, "that honesty pays" states WHAT the belief equals → noun clause in apposition to "belief".',
          'In the second, "my father taught me [that belief]" → "that" stands for "belief" → adjectival clause qualifying "belief".',
        ],
        answer: 'First = Noun clause in apposition; Second = Adjectival (relative) clause.',
      },
    ],
    keyPoints: [
      'Always apply the "IT" swap test first to catch noun clauses instantly.',
      'Check if a "that"-clause after news/fact/claim/rumour states what the noun equals → Noun clause in apposition.',
      'Never judge clause type from opening word alone ("when/where/that" can head all three types!).',
      'Always name the exact target word (verb, preposition, or noun) in WAEC function answers.',
    ],
    topicSummary:
      'Complex clause analysis distinguishes noun clauses (acting as subject, object, complement, prepositional object, or appositive) from adjectival and adverbial clauses using the IT-swap test and equality-vs-slot diagnostics—unlocking full marks on advanced WAEC comprehension parsing.',
    practiceQuestions: [
      {question: '1. Name & state function: "[That the bridge reopened early] relieved thousands of traders."', answer: 'Noun clause; subject of the verb "relieved".'},
      {question: '2. Name & state function: "I cannot accept the rumour [that you withdrew from the race]."', answer: 'Noun clause; in apposition to the noun "rumour".'},
      {question: '3. Name & state function: "The rumour [that she spread yesterday] damaged his name."', answer: 'Adjectival (relative) clause; qualifies the noun "rumour".'},
      {question: '4. Correct: "Please tell me why did you ignore my call."', answer: '"Please tell me why you ignored my call." (Embedded noun clause takes statement order.)'},
      {question: '5. Choose: "(If / Whether) we travel tomorrow depends entirely on the weather."', answer: '"Whether" (formal subject noun clause).'},
      {question: '6. State the function of the bracketed clause: "He was annoyed by [how loudly the radio played]."', answer: 'Noun clause; object of the preposition "by".'},
    ],
  },
  {
    id: 'ss2-english-t1-s2',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'english',
    order: 3,
    title: 'Sequence of Tenses & Subjunctives',
    summary:
      'All three conditional sentence types (plus mixed conditionals), high-frequency WAEC subjunctive triggers ("It is high time...", "I would rather...", "insist that..."), and "had better" vs "would rather" precision.',
    readMinutes: 20,
    notes: [],
    introduction:
      'Why does Standard English say "It is high time we LEFT" (using a past verb for something happening NOW!), "I would rather you STAYED", and "The board insisted that he RESIGN" (dropping the "-s"!)? Because of the English subjunctive mood and frozen hypothetical tense triggers—some of the most frequently tested items in WAEC Paper 1 and JAMB Use of English!',
    definitions: [
      {term: 'Subjunctive Mood', meaning: 'A verb form expressing wishes, urgent demands, recommendations, or unreal hypothetical situations rather than plain facts.'},
      {term: 'Mandative Subjunctive', meaning: 'Bare infinitive verb (without "-s", "to", or past ending) required after demand/recommendation verbs like insist, demand, recommend, suggest, essential that (e.g., "I suggest that she GO now").'},
      {term: 'Conditional Sentence (Types 0–3)', meaning: '"If"-clauses expressing scientific truths (Type 0), real future possibilities (Type 1), unreal present/future wishes (Type 2), and impossible past regrets (Type 3).'},
      {term: 'Past Subjunctive ("were")', meaning: 'Using "were" for ALL persons (I/he/she/it) inside unreal wishes and second-conditional "if"-clauses ("If I were you...").'},
      {term: 'High-Time Construction', meaning: 'Fixed idiom "It is (high/about) time + Subject + SIMPLE PAST" expressing overdue action needed right now.'},
    ],
    formulas: [
      {label: 'The 4 Conditional Formulas', expression: 'T0: If + Pres → Pres | T1: If + Pres → will + V₁ | T2: If + Past (were) → would + V₁ | T3: If + had V₃ → would have V₃', notes: 'NEVER put "would" inside the "if"-clause!'},
      {label: 'It Is High Time Rule', expression: 'It is (high/about) time + SUBJECT + SIMPLE PAST (V₂)', notes: '✓ "It is high time we left."  ✗ "It is high time we leave / should leave."'},
      {label: 'Would Rather (Different Subject)', expression: 'I would rather + [YOU/HE/SHE] + SIMPLE PAST (present/future)  |  HAD + V₃ (past regret)', notes: 'Same subject takes bare infinitive: "I would rather GO now."'},
    ],
    sections: [
      {
        heading: 'Conditionals & Mixed Hypotheticals (Zero Error Rule)',
        paragraphs: [
          'The most repeated conditional mistake in West Africa is doubling "would" or writing "would have" in BOTH halves of a Type 3 sentence!',
        ],
        bullets: [
          'Type 1 (Real): ✓ "If it rains, we will postpone the match." (✗ "If it will rain...")',
          'Type 2 (Unreal Present): ✓ "If I were the principal, I would extend library hours." (✗ "If I was... I will...")',
          'Type 3 (Unreal Past): ✓ "If she had revised harder, she would have passed." (✗ "If she would have revised...")',
          'Inverted Type 3 (formal): ✓ "Had she revised harder, she would have passed." (Drops "If" by inverting "had"!)',
          'Mixed conditional (past cause → present result): "If I had taken my medicine last night, I would feel better today."',
        ],
      },
      {
        heading: 'Subjunctive Triggers Tested Every Year in JAMB & WAEC',
        paragraphs: [
          'Memorize these five exact frames—they override normal tense instinct every time:',
        ],
        bullets: [
          '1. "It is high/about time + Subject + V₂": ✓ "It is high time the council repaired the bridge."',
          '2. "I would rather + [other person] + V₂": ✓ "Mum would rather I studied Law." (Same subject: "I would rather study Law.")',
          '3. "Had better + bare infinitive (NO ‘to’!)": ✓ "You had better hurry!" (✗ "You had better to hurry!")',
          '4. "As if / As though" (unreal): ✓ "He speaks as if he knew everything."',
          '5. Mandative subjunctive: ✓ "The doctor recommended that he REST for a week." (Notice: no "-s" on "rest"!)',
        ],
      },
    ],
    typesList: [
      {name: 'Type 0–1 (Real)', description: 'General truths and realistic future outcomes.', example: 'If you heat ice, it melts.'},
      {name: 'Type 2–3 (Unreal)', description: 'Imaginary present and unchangeable past regrets.', example: 'If he had left early, he would have caught the bus.'},
      {name: 'Mandative Subjunctive', description: 'Bare verb after insist/demand/vital/essential that.', example: 'It is vital that every candidate BE punctual.'},
      {name: 'Frozen Past Subjunctive', description: 'It is high time / wish / would rather + V₂.', example: 'I wish he were more patient.'},
    ],
    characteristics: [
      '"Would" NEVER enters the "if"-clause of standard conditional sentences.',
      '"Unless" already means "if not"—never combine it with "not" when expressing negative condition.',
      '"Had better" means urgent warning ("should"), NOT past preference ("would rather").',
    ],
    advantages: [
      'Mastering subjunctives and Type 3 conditionals immediately separates top-band WAEC/JAMB scripts from average ones.',
    ],
    disadvantages: [
      'Inserting "should", "to", or present tense after "It is high time + subject" loses effortless Paper 1 marks.',
    ],
    table: {
      title: 'Subjunctive & Conditional Trigger Quick Table',
      headers: ['Trigger Phrase', '✗ Incorrect', '✓ Correct Standard English'],
      rows: [
        ['It is high time + Subj.', 'It is high time we go home.', 'It is high time we went home.'],
        ['would rather + other Subj.', 'I would rather you stay here.', 'I would rather you stayed here.'],
        ['had better', 'You had better to leave now.', 'You had better leave now.'],
        ['Type 3 "If"', 'If I would have known, I called.', 'If I had known, I would have called.'],
        ['Mandative "insist that"', 'He insisted that she pays.', 'He insisted that she pay.'],
        ['Unreal "wish" (past)', 'I wish I studied harder last term.', 'I wish I had studied harder last term.'],
      ],
    },
    diagram: {
      title: 'Conditional Timeline & Verb Shift Map',
      ascii:
        '  REAL FUTURE (T1)   : If + Present  ----->  will + V₁\n' +
        '  UNREAL NOW (T2)    : If + Past/were ---->  would + V₁\n' +
        '  UNREAL PAST (T3)   : If + had V₃   ----->  would have + V₃',
      description: 'Each step further into improbability pushes both clauses one tense step further into the past.',
    },
    workedExamples: [
      {
        problem: 'Select the right verbs: "It is high time the students (stop / stopped) making noise; I would rather they (focus / focused) on revision."',
        steps: [
          '"It is high time + subject" takes Simple Past → "stopped".',
          '"would rather + different subject (they)" takes Simple Past → "focused".',
        ],
        answer: '"stopped" and "focused".',
      },
      {
        problem: 'Rewrite cleanly without "If": "If the goalkeeper had moved faster, he would have saved the penalty."',
        steps: [
          'Delete "If" and invert subject + "had".',
          'Keep main clause "he would have saved..." intact.',
        ],
        answer: '"Had the goalkeeper moved faster, he would have saved the penalty."',
      },
    ],
    keyPoints: [
      'Memorize T1 (Pres→will), T2 (Past/were→would), T3 (had V₃→would have V₃); never put "would" in the if-clause.',
      '"It is high time + subject" → Simple Past (V₂).',
      '"Would rather + different subject" → Simple Past (present) or had V₃ (past).',
      '"Had better" → bare infinitive (NO "to"!).',
      'Mandative subjunctive drops "-s": "It is crucial that she ATTEND."',
    ],
    topicSummary:
      'Conditionals and subjunctives encode hypothetical reality, regrets, overdue urgency, and formal demands. Locking in Type 0–3 verb pairs, inverted Type 3, "It is high time + V₂", "would rather + V₂", "had better + V₁", and bare mandative verbs ensures razor-sharp Paper 1 accuracy.',
    practiceQuestions: [
      {question: '1. Fix: "If I would have seen him yesterday, I would tell him."', answer: '"If I had seen him yesterday, I would have told him."'},
      {question: '2. Choose: "It is about time you (buy / bought / should buy) a proper dictionary."', answer: 'bought.'},
      {question: '3. Choose: "You had better (apologize / to apologize / apologized) before it is too late."', answer: 'apologize (bare infinitive, no "to").'},
      {question: '4. Explain the difference: "I would rather drive" vs "I would rather you drove."', answer: 'Same subject takes bare infinitive ("drive"); different subject ("you") takes past subjunctive ("drove").'},
      {question: '5. Choose: "The judge ordered that the witness (leaves / leave / left) the room immediately."', answer: 'leave (mandative subjunctive).'},
      {question: '6. Complete the Type 3 conditional: "Had we left ten minutes earlier, we ____ (catch) the ferry."', answer: '"would have caught".'},
    ],
  },
  {
    id: 'ss2-english-t1-s3',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'english',
    order: 4,
    title: 'Register: Publishing, Government & Trade',
    summary:
      'Specialized cloze-passage vocabulary for book publishing/journalism, government/politics/elections, and domestic/international commerce & trade—contrasting confusing domain terms cleanly.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Newspaper editorials, civic debates, and WAEC cloze passages frequently revolve around three interconnected public sectors: Publishing & Media (getting stories and books to readers), Government & Politics (elections, bills, ministries), and Trade & Commerce (imports, tariffs, retail, wholesaling). Mastering exact collocations inside each domain keeps your answers unmistakable.',
    definitions: [
      {term: 'Manuscript', meaning: 'An author’s original typed or handwritten book text submitted to a publisher before editing and printing.'},
      {term: 'Proofread / Galley Proof', meaning: 'Inspecting pre-print typeset pages carefully to fix typos, layout glitches, and punctuation errors before mass printing.'},
      {term: 'Royalty (Publishing)', meaning: 'The agreed percentage of book sales revenue paid periodically by a publisher to an author.'},
      {term: 'Bill vs Act (Government)', meaning: 'A bill is a proposed law still being debated in parliament; once passed and signed by the president/governor, it becomes an Act (law).'},
      {term: 'Tariff / Excise Duty', meaning: 'A tariff is a government tax on imported or exported goods; excise duty is taxed on goods manufactured inside the country.'},
      {term: 'Wholesaler vs Retailer', meaning: 'A wholesaler buys huge bulk quantities directly from manufacturers and sells in cartons; a retailer sells single units to final consumers.'},
    ],
    formulas: [
      {label: 'Book Publishing Pipeline', expression: 'Manuscript → Editing → Typesetting → Proofreading → Printing & Binding → Distribution → Royalties', notes: 'Authors earn "royalties" (NOT wages/dividends!).'},
      {label: 'Lawmaking Pipeline', expression: 'Draft Bill → First/Second/Third Reading → Debate & Vote → Presidential Assent → Act of Parliament', notes: 'Voters live inside a "constituency" and cast "ballots".'},
    ],
    sections: [
      {
        heading: 'Publishing, Journalism & Media Register',
        paragraphs: [
          'Distinguish newspaper roles carefully: reporters gather facts, correspondents report from distant cities/countries, columnists write regular opinion pieces, editors approve content and headlines, and compositors/typesetters arrange text on pages.',
        ],
        bullets: [
          'Book parts: preface, foreword, table of contents, chapter, glossary, appendix, bibliography, index, blurb (back-cover pitch), copyright.',
          'Edition & print: impression, reprint, bestseller, paperback, hardcover, royalty, piracy (illegal copying), plagiarism (stealing another’s words as your own).',
          'Journalism: headline, byline, editorial (paper’s official stand), obituary, feature, masthead, circulation, press release, defamation/libel.',
        ],
      },
      {
        heading: 'Government, Elections & Trade/Commerce Register',
        paragraphs: [
          'Pay close attention to easily swapped terms across elections and business:',
        ],
        bullets: [
          'GOVERNMENT: legislature, executive, judiciary, constitution, bill, act, veto, assent, constituency, electorate (all eligible voters), manifesto (party promises), ballot box, incumbent (current officeholder), coalition, impeachment, quorum (minimum members needed to vote).',
          'TRADE: wholesale, retail, tariff, embargo (ban on trade with a country), subsidy, inflation, devaluation, monopoly, invoice, receipt, consignment, freight, warehouse, profit margin, consumer, entrepreneur.',
        ],
      },
    ],
    typesList: [
      {name: 'Publishing / Media', description: 'Manuscripts, editing, copyright, editorials.', example: 'The editorial urged peaceful polls.'},
      {name: 'Government / Civic', description: 'Bills, elections, ministries, electorate.', example: 'The House lacked a quorum to pass the bill.'},
      {name: 'Trade / Commerce', description: 'Supply chains, duties, invoices, markets.', example: 'An import tariff protects local textiles.'},
    ],
    characteristics: [
      'Watch exact collocations: "cast a vote", "assent to a bill", "go to press", "issue an invoice", "levy a tariff", "impose an embargo".',
      'Distinguish "plagiarism" (stealing someone’s text/ideas) from "piracy" (illegally reproducing/selling copyrighted books or software).',
    ],
    advantages: [
      'Knowing these registers sharpens reading speed across current-affairs articles and WAEC cloze tests.',
    ],
    disadvantages: [
      'Swapping similar-sounding terms like "bill/act", "receipt/invoice", or "incumbent/candidate" drops Paper 1 marks instantly.',
    ],
    table: {
      title: 'Quick Contrast Chart: Publishing, Government & Trade Pairs',
      headers: ['Sector', 'Term A', 'Term B', 'Exact Distinction'],
      rows: [
        ['Publishing', 'Foreword', 'Preface', 'Intro by another expert / Intro by the author'],
        ['Publishing', 'Plagiarism', 'Piracy', 'Claiming another’s writing as yours / Illegal copying for sale'],
        ['Government', 'Bill', 'Act', 'Proposed draft law / Signed official law'],
        ['Government', 'Constituency', 'Electorate', 'Voting district/area / All eligible voters inside it'],
        ['Trade', 'Invoice', 'Receipt', 'Payment request listing items owed / Proof payment was made'],
        ['Trade', 'Tariff', 'Embargo', 'Tax on imports / Complete ban on trade'],
      ],
    },
    diagram: {
      title: 'Trade Supply Chain & Key Documents',
      ascii:
        '  [Manufacturer] --(Bulk / Freight)--> [Wholesaler / Warehouse]\n' +
        '                                              |\n' +
        '                                         (Invoice sent)\n' +
        '                                              v\n' +
        '  [Final Consumer] <--(Receipt given)-- [Retailer / Shop]',
      description: 'Tracks goods and trade paperwork from factory through warehouse to end buyer.',
    },
    workedExamples: [
      {
        problem: 'Fill the cloze blanks: "After the author submitted her typed (1) ____, the editor corrected awkward phrases and checked the final (2) ____ before sending the book to press; once sales took off, she earned generous (3) ____."',
        steps: [
          '(1) Raw pre-print book text → "manuscript".',
          '(2) Trial pre-print pages checked for typos → "galley proof" / "proofs".',
          '(3) Author’s percentage of sales → "royalties".',
        ],
        answer: '(1) manuscript; (2) proofs; (3) royalties.',
      },
      {
        problem: 'Correct the misused government/trade words: "The voters passed the Act after the president gave his veto, and the trader sent a receipt demanding payment."',
        steps: [
          'Lawmakers pass a "bill"; the president gives "assent" (veto rejects a bill!).',
          'A document demanding payment BEFORE payment = "invoice" (receipt confirms payment).',
        ],
        answer: '"Lawmakers passed the bill after the president gave his assent, and the trader sent an invoice demanding payment."',
      },
    ],
    keyPoints: [
      'Publishing: manuscript → editing → proofs → print → royalties; plagiarism ≠ piracy.',
      'Government: draft bill + assent → Act; electorate = voters; quorum = minimum attendance for valid decisions.',
      'Trade: invoice asks for payment, receipt proves payment; tariff = tax, embargo = ban.',
    ],
    topicSummary:
      'Publishing, government, and trade carry exact technical registers heavily recycled in WAEC cloze tests and editorials. Learning workflow sequences and contrasting near-neighbours (bill/act, foreword/preface, invoice/receipt, tariff/embargo) eliminates careless vocabulary mistakes.',
    practiceQuestions: [
      {question: '1. Differentiate between "preface", "foreword", and "glossary".', answer: 'Preface = author’s intro; foreword = guest expert’s intro; glossary = alphabetical list of technical terms and definitions at the back.'},
      {question: '2. What is the difference between a "reporter" and an "editorial" in a newspaper?', answer: 'A reporter is a journalist who gathers/writes news; an editorial is the newspaper’s unsigned official opinion article.'},
      {question: '3. Explain what happens when a president exercises a "veto".', answer: 'The president formally refuses to sign (blocks) a bill passed by parliament.'},
      {question: '4. Choose: "Because only twelve of forty members showed up, the assembly lacked a (manifesto / quorum / ballot) to vote."', answer: 'quorum.'},
      {question: '5. Differentiate between "monopoly" and "oligopoly" or "retailer" and "wholesaler".', answer: 'Retailer sells small units directly to consumers; wholesaler buys bulk from manufacturers to supply retailers. (Monopoly = single seller controlling a market.)'},
      {question: '6. Rewrite accurately: "The author sued the printer for plagiarism after discovering 5,000 illegal photocopies on sale."', answer: 'Replace "plagiarism" with "piracy" (illegal commercial reproduction of copyrighted books).'},
    ],
  },
];
