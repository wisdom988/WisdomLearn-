import type {LessonTopic} from '../../types';

export const ENG_JSS2_T1_TOPICS: LessonTopic[] = [
  {
    id: 'jss2-english-t1-s1',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'english',
    order: 2,
    title: 'Advanced Noun Phrases & Clauses',
    summary: 'Building expanded noun phrases (pre- and post-modifiers), spotting noun clauses vs phrases, and analysing grammatical functions (subject, object, complement).',
    readMinutes: 12,
    notes: [
      'A **noun phrase** centres on a **head noun** with modifiers (**no finite verb!**): *The tall brilliant girl in blue*.',
      'A **noun clause** contains a **subject + finite verb** and acts as ONE single noun (*What he said* surprised us).',
      'Replace the entire phrase/clause with **"it" / "someone"** — if the sentence still works, it acts as a **noun**!',
    ],
    introduction:
      'Compare *"Dogs bark"* with *"The fierce guard dogs protecting the gate bark"* and *"Whatever you decide matters"*. Knowing how **noun phrases and noun clauses** pack rich detail into single grammatical slots elevates your essays and crushes BECE grammar tests!',
    definitions: [
      {term: 'Noun Phrase', meaning: 'Group of words built around a **head noun** acting as a single noun (**no finite verb**).'},
      {term: 'Noun Clause', meaning: 'Dependent clause with its **own subject + finite verb** functioning as a subject, object, or complement.'},
      {term: 'Head Noun', meaning: 'The core noun inside a noun phrase (e.g. **book** in *the torn green book on my desk*).'},
    ],
    formulas: [
      {label: 'The "IT" Substitution Test', expression: '[ Noun Clause / Phrase ]  ==  "IT"  /  "SOMETHING"', notes: 'Example: ***That she won the prize*** cheered everyone → ***It*** cheered everyone ✓!'},
    ],
    sections: [
      {
        heading: 'Three Main Functions in a Sentence',
        paragraphs: [
          '1. **Subject of the verb**: ***The old wooden bridge*** collapsed. 2. **Object of the verb**: We heard ***that the train arrived late***. 3. **Subject complement** (after *is/was/seems*): The truth is ***that practice makes perfect***.',
        ],
      },
      {
        heading: 'Common Words Introducing Noun Clauses',
        paragraphs: [
          'Look out for **that, what, whatever, who, whoever, why, how, whether, if** followed by a **subject + finite verb**.',
        ],
      },
    ],
    typesList: [
      {name: 'Pre-modified Noun Phrase', description: 'Determiner/adjectives sit BEFORE head noun.', example: 'A shiny new silver bicycle.'},
      {name: 'Post-modified Noun Phrase', description: 'Prepositional phrase sits AFTER head noun.', example: 'The girl with the braided hair.'},
      {name: 'That- / Wh- Noun Clause', description: 'Contains a finite verb and replaces "it".', example: 'I know where he lives.'},
    ],
    characteristics: [
      'Phrase = **NO finite verb**; Clause = **HAS subject + finite verb**.',
      'In exams, state **BOTH** the name (*noun clause*) **AND** its exact **function** (*object of the verb "heard"*).',
      'Always agree the main verb with the **head noun** — NOT a nearby plural modifier!',
    ],
    advantages: [
      'Turns choppy baby sentences into smooth, expressive academic writing.',
    ],
    disadvantages: [
      'Calling a clause a "phrase" (or forgetting to name the exact verb) loses full WAEC/BECE marks.',
    ],
    table: {
      title: 'Noun Phrase vs Noun Clause',
      headers: ['Feature', 'Noun Phrase', 'Noun Clause'],
      rows: [
        ['Finite verb inside?', 'No', 'Yes (subject + verb)'],
        ['Example', '*The boy in the red shirt*', '*What the boy said*'],
        ['Function example', 'Subject of *won*', 'Subject of *shocked*'],
        ['"It" test works?', 'Yes', 'Yes'],
      ],
    },
    diagram: {
      title: 'Structure of an Expanded Noun Phrase',
      ascii:
        '  [Determiner] + [Adjectives] + [HEAD NOUN] + [Post-modifier]\n' +
        '      The          tall smart      student      in the front row\n' +
        '  |<------------------ Whole Noun Phrase ------------------>|',
      description: 'Slot breakdown illustrating pre-modifiers before the head noun and post-modifying phrase after it.',
    },
    workedExamples: [
      {
        problem: 'Identify the grammatical name and function of the underlined clause: "I believe [that honesty brings peace]."',
        steps: [
          'Contains subject ("honesty") + finite verb ("brings") → Clause.',
          'Test: "I believe IT." → acts as a Noun Clause.',
          'Sits directly after transitive verb "believe" → Object of the verb "believe".',
        ],
        answer: 'Name: **Noun clause**. Function: **Object of the verb "believe"**.',
      },
    ],
    keyPoints: [
      'Noun **phrase**: no finite verb; Noun **clause**: has subject + finite verb.',
      'Use the **"IT" replacement test** to spot nouns quickly.',
      'State **both grammatical name AND function** in exams.',
      'Make the main verb agree with the **head noun**.',
    ],
    topicSummary: 'Noun phrases expand a head noun with modifiers while noun clauses contain a subject and finite verb; both slot cleanly as subjects, objects, or complements.',
    practiceQuestions: [
      {question: 'State the difference between a noun phrase and a noun clause.', answer: 'A noun phrase has no finite verb, whereas a noun clause has a subject and a finite verb.'},
      {question: 'Identify the head noun in: "The three large boxes of chalk on the shelf".', answer: 'boxes.'},
      {question: 'Name and state the function of: "[Whoever arrives first] wins the medal."', answer: 'Noun clause; subject of the verb "wins".'},
      {question: 'Choose the right verb: "The basket of ripe mangoes (is/are) heavy."', answer: 'is (agrees with singular head noun "basket").'},
      {question: 'Name and state the function of: "She explained [why she left early]."', answer: 'Noun clause; object of the verb "explained".'},
      {question: 'Give one example of a post-modified noun phrase.', answer: 'The teacher wearing blue glasses (or The house beside the river).'},
    ],
  },
  {
    id: 'jss2-english-t1-s2',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'english',
    order: 3,
    title: 'Pronoun-Antecedent Agreement',
    summary: 'Matching pronouns accurately in number, gender, and person to their antecedents, indefinite pronouns, compound subjects, and eliminating ambiguous references.',
    readMinutes: 11,
    notes: [
      'A **pronoun** must match its **antecedent** (the noun it replaces) in **number** (singular/plural), **gender**, and **person**.',
      '**Everyone, everybody, each, either, neither, nobody, someone** are **SINGULAR** antecedents!',
      'With **or / nor**, match the **closer noun** (*Neither the teacher nor the students brought **their** books*).',
    ],
    introduction:
      'Spot the slip: *"Everyone must bring **their** pen — wait, or **his or her** pen?"* Clear **pronoun-antecedent agreement** makes your meaning unmistakably crisp and earns top marks in formal school exams!',
    definitions: [
      {term: 'Antecedent', meaning: 'The **earlier noun** to which a pronoun refers back (e.g. **Ada** → *she*).'},
      {term: 'Indefinite Pronoun', meaning: 'Pronoun referring to unspecified persons/things (*each, everyone, nobody, several, many*).'},
      {term: 'Ambiguous Reference', meaning: 'Confusing pronoun that could point to **two different nouns**.'},
    ],
    formulas: [
      {label: 'Agreement Rule', expression: 'Singular Noun -> he / she / it / his / her / its   |   Plural -> they / their / them', notes: 'Avoid confusing shifts between *you* and *one*!'},
    ],
    sections: [
      {
        heading: 'Handling Singular Indefinite Pronouns in Formal Exams',
        paragraphs: [
          'In traditional WAEC/BECE exam grammar, words ending in **-one, -body, -thing** plus **each, either, neither** take singular pronouns: **Correct**: *Each of the girls received **her** certificate.* **Incorrect**: *Each of the girls received **their** certificate.*',
        ],
      },
      {
        heading: 'Fixing Ambiguous Pronouns',
        paragraphs: [
          'Confusing: *Tolu told Emeka that **he** passed.* (Who passed — Tolu or Emeka?) Clear: *Tolu said, "Emeka, **you** passed!"* or *Tolu told Emeka that **Emeka** had passed.*',
        ],
      },
    ],
    typesList: [
      {name: 'Compound "and"', description: 'Usually plural antecedent.', example: 'Chidi and Musa forgot their jerseys.'},
      {name: 'Compound "neither…nor"', description: 'Agrees with the **nearest** noun.', example: 'Neither the boys nor the girl lost her bag.'},
      {name: 'Collective Noun', description: 'Singular when acting as one unit.', example: 'The jury gave its verdict.'},
    ],
    characteristics: [
      'Watch **its** (possessive, NO apostrophe) vs **it’s** (= *it is*).',
      'Keep person consistent: never jump from **one** to **you** mid-sentence.',
      'Re-read every pronoun and draw an arrow back to its noun!',
    ],
    advantages: [
      'Eliminates awkward repetition and prevents confusing exam answers.',
    ],
    disadvantages: [
      'Vague pronouns ruin clarity in comprehension summaries and formal letters.',
    ],
    table: {
      title: 'Wrong vs Correct Pronoun Agreement',
      headers: ['Incorrect', 'Correct (Formal Exam Standard)', 'Rule'],
      rows: [
        ['Everyone forgot their book.', 'Everyone forgot his or her book.', '"Everyone" is singular'],
        ['The dog wagged it’s tail.', 'The dog wagged its tail.', 'Possessive "its" has NO apostrophe'],
        ['One should love your parents.', 'One should love one’s parents.', 'Consistent person'],
        ['Neither Ada nor her brothers lost her key.', 'Neither Ada nor her brothers lost their key.', 'Match closer noun ("brothers")'],
      ],
    },
    diagram: {
      title: 'Pronoun-Antecedent Link Arrow',
      ascii:
        '   [ Each of the boys ]  =======>  must sign  [ his ]  register.\n' +
        '     Singular head                              Singular pronoun ✓',
      description: 'Reference arrow matching the singular antecedent "Each" to singular possessive pronoun "his".',
    },
    workedExamples: [
      {
        problem: 'Correct the error: "Neither the captain nor the players brought his boots."',
        steps: [
          'With "neither…nor", match the noun closest to the pronoun.',
          'Closest noun is "players" (plural) → use "their".',
        ],
        answer: 'Neither the captain nor the players brought **their** boots.',
      },
    ],
    keyPoints: [
      'Pronouns agree with antecedents in **number, gender, and person**.',
      '**Each, everyone, nobody, either, neither** take **singular** pronouns in formal exams.',
      '**Either/or, neither/nor** → match the **closest noun**.',
      '**Its** = possessive; **it’s** = *it is*.',
    ],
    topicSummary: 'Pronoun-antecedent agreement matches every pronoun cleanly to its noun in number, gender, and person, avoiding singular/plural mismatches and unclear references.',
    practiceQuestions: [
      {question: 'Define an antecedent.', answer: 'The noun or noun phrase to which a pronoun refers.'},
      {question: 'Fix: "Each of the students submitted their project."', answer: 'Each of the students submitted his or her project.'},
      {question: 'Choose correctly: "The committee announced (its/their) final decision."', answer: 'its (acting as a single unit).'},
      {question: 'Choose correctly: "Neither the boys nor Bola brought (his/her/their) ruler."', answer: 'her (agrees with closer noun "Bola").'},
      {question: 'Fix the apostrophe error: "The cat licked it’s paw."', answer: 'The cat licked its paw.'},
      {question: 'Fix consistency: "If one works hard, you will succeed."', answer: 'If one works hard, one will succeed (or If you work hard, you will succeed).'},
    ],
  },
  {
    id: 'jss2-english-t1-s3',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'english',
    order: 4,
    title: 'Transitive & Intransitive Verbs',
    summary: 'Distinguishing verbs requiring a direct object (transitive) from complete-action verbs (intransitive), dual-use verbs, and passive-voice links.',
    readMinutes: 11,
    notes: [
      '**Transitive verb (Vt)**: passes action across to a **direct object** (answers *whom?* or *what?*).',
      '**Intransitive verb (Vi)**: makes complete sense **without any direct object** (often followed by adverb/preposition).',
      'ONLY **transitive verbs** can be changed into the **PASSIVE VOICE**!',
    ],
    introduction:
      'Try saying *"Ada kicked."* — wait, kicked **WHAT**?! That verb begs for an object (**transitive**). Now say *"The baby slept."* — completely finished! Mastering this split unlocks **active vs passive voice** effortlessly.',
    definitions: [
      {term: 'Transitive Verb', meaning: 'Action verb that **requires a direct object** to complete its meaning.'},
      {term: 'Intransitive Verb', meaning: 'Verb that **does NOT take a direct object**.'},
      {term: 'Direct Object', meaning: 'Noun/pronoun receiving the action directly (*She read **the novel***).'},
    ],
    formulas: [
      {label: 'Quick Verb Test', expression: 'Ask: Subject + Verb + WHAT / WHOM?   Answer found -> TRANSITIVE!', notes: 'If the words after the verb answer *WHERE / WHEN / HOW*, the verb is **intransitive**!'},
    ],
    sections: [
      {
        heading: 'Same Verb, Two Different Jobs!',
        paragraphs: [
          'Many English verbs can be **transitive in one sentence** and **intransitive in another**: *He **ran** a shop* (Transitive — object: *a shop*) vs *He **ran** fast* (Intransitive — *fast* is an adverb!). *She **sang** a hymn* (Transitive) vs *She **sang** beautifully* (Intransitive).',
        ],
      },
      {
        heading: 'Why Passive Voice Needs Transitive Verbs',
        paragraphs: [
          '*The boy kicked the ball* → *The ball was kicked by the boy* ✓. Try passive on *The baby slept* → impossible, because there is no object to become the new subject!',
        ],
      },
    ],
    typesList: [
      {name: 'Monotransitive', description: 'Takes **1 direct object**.', example: 'Chika baked a cake.'},
      {name: 'Ditransitive', description: 'Takes **indirect + direct object**.', example: 'Mum gave me a watch.'},
      {name: 'Intransitive', description: 'Zero object needed.', example: 'The sun rose at six.'},
    ],
    characteristics: [
      'Prepositional phrases (*in the room, at dawn*) are **adverbials**, NOT direct objects!',
      'Ask **what/whom**, never *where/when*.',
      'Always judge a verb **inside its exact sentence**.',
    ],
    advantages: [
      'Prevents incomplete fragments and makes passive-voice conversions straightforward.',
    ],
    disadvantages: [
      'Confusing an adverb (*quickly*) with an object misclassifies verbs.',
    ],
    table: {
      title: 'Transitive vs Intransitive Examples',
      headers: ['Sentence', 'What follows verb?', 'Type'],
      rows: [
        ['Bola wrote **a letter**.', 'Direct object ("a letter")', 'Transitive'],
        ['Bola arrived **early**.', 'Adverb of time ("early")', 'Intransitive'],
        ['The wind blew **the roof** off.', 'Direct object ("the roof")', 'Transitive'],
        ['Birds flew **across the sky**.', 'Prepositional phrase (where)', 'Intransitive'],
      ],
    },
    diagram: {
      title: 'Action Transfer Test',
      ascii:
        '   TRANSITIVE:    [ Subject ] ---> [ Verb ] ---> [ Direct Object ]\n' +
        '                     Ada            broke          the vase ✓\n\n' +
        '   INTRANSITIVE:  [ Subject ] ---> [ Verb ]  (STOP — complete!)\n' +
        '                   The vase         broke.    (no object needed)',
      description: 'Flow comparison showing action transferring to a direct object versus terminating on an intransitive verb.',
    },
    workedExamples: [
      {
        problem: 'Classify the verb "opened" in (a) "The guard opened the gate" and (b) "The door opened suddenly."',
        steps: [
          '(a) Opened WHAT? → "the gate" (object present) → Transitive.',
          '(b) "suddenly" tells HOW, no object → Intransitive.',
        ],
        answer: '(a) Transitive; (b) Intransitive.',
      },
    ],
    keyPoints: [
      '**Transitive** = takes a **direct object** (*what/whom?*).',
      '**Intransitive** = **no object** (adverbs/prepositions don’t count!).',
      'Only **transitive verbs** form the **passive voice**.',
      'Many verbs switch roles depending on the sentence.',
    ],
    topicSummary: 'Transitive verbs transfer action to a direct object and allow passive voice, whereas intransitive verbs complete meaning on their own or with adverbial details.',
    practiceQuestions: [
      {question: 'State the test for identifying a transitive verb.', answer: 'Ask Subject + Verb + "what?" or "whom?". If a noun/pronoun answers it, the verb is transitive.'},
      {question: 'Classify "slept" in: "The child slept soundly."', answer: 'Intransitive ("soundly" is an adverb, not an object).'},
      {question: 'Identify the direct object in: "Our teacher praised the diligent prefect."', answer: 'the diligent prefect.'},
      {question: 'Can "arrive" be changed into passive voice? Explain.', answer: 'No, because "arrive" is intransitive and takes no direct object.'},
      {question: 'Use "read" once transitively and once intransitively.', answer: 'Transitive: I read a book. Intransitive: I read quietly every evening.'},
      {question: 'Classify "gave" in: "Daddy gave me a bicycle."', answer: 'Transitive (ditransitive — "me" is indirect object, "a bicycle" is direct object).'},
    ],
  },
  {
    id: 'jss2-english-t1-s4',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'english',
    order: 5,
    title: 'Tenses: Continuous & Perfect Forms',
    summary: 'Mastering present/past/future continuous (be + -ing) and perfect (have/has/had + past participle) tenses with time markers (since/for).',
    readMinutes: 12,
    notes: [
      '**Continuous** = **be (is/are/was/were/will be) + V-ing** (ongoing action).',
      '**Perfect** = **have/has/had + Past Participle (V3)** (completed link to a time point).',
      '**Since** + starting point (*since 2020, since Monday*); **For** + duration (*for 3 hours, for 5 years*).',
    ],
    introduction:
      'Compare *"I **eat** rice"*, *"I **am eating** rice"*, and *"I **have eaten** rice"*. One tiny shift in auxiliary verb flips your sentence between habit, action happening right now, and a finished result!',
    definitions: [
      {term: 'Continuous (Progressive)', meaning: 'Action **in progress** at a specific time (**am/is/are/was/were + -ing**).'},
      {term: 'Present Perfect', meaning: 'Action completed recently or affecting **now** (**has/have + V3**).'},
      {term: 'Past Perfect', meaning: 'Earlier of **two past actions** (**had + V3** — the "past before the past").'},
    ],
    formulas: [
      {label: 'Past Perfect Rule', expression: 'Earlier action: had + V3   |   Later action: Simple Past (V2)', notes: 'Example: *When we arrived, the bus **had left**.*'},
    ],
    sections: [
      {
        heading: 'Stative Verbs Rarely Take "-ing"',
        paragraphs: [
          'Verbs of mind/possession/senses (**know, love, hate, understand, belong, own, believe**) avoid continuous form: say ***I know the answer*** (NOT *I am knowing the answer*!).',
        ],
      },
      {
        heading: 'Mastering "Since" vs "For"',
        paragraphs: [
          'Use **since** with a specific starting point (**since 8:00 am, since January, since primary school**). Use **for** with a total length of time (**for two days, for ten minutes, for ages**).',
        ],
      },
    ],
    typesList: [
      {name: 'Present Continuous', description: 'Happening right now.', example: 'They are writing notes.'},
      {name: 'Past Continuous', description: 'Interrupted background action.', example: 'I was sleeping when rain started.'},
      {name: 'Present Perfect', description: 'Has/have + V3.', example: 'She has lived here since 2021.'},
      {name: 'Past Perfect', description: 'Had + V3 (earlier past event).', example: 'He had finished before the bell rang.'},
    ],
    characteristics: [
      'Always use **Past Participle (V3)** after *has/have/had* — *has **gone***, NEVER *has went*!',
      'Do **not** pair Present Perfect with finished past markers (*yesterday, last year*)!',
      'Correct: *I **saw** him yesterday* (NOT *I have seen him yesterday*).',
    ],
    advantages: [
      'Creates razor-sharp timelines in narratives, news reports, and comprehension.',
    ],
    disadvantages: [
      'Using simple past (*went/ate*) after *has/have/had* is a major exam penalty.',
    ],
    table: {
      title: 'Quick Tense Structure Chart',
      headers: ['Tense', 'Structure', 'Example'],
      rows: [
        ['Present Continuous', 'am/is/are + V-ing', 'She is reading a poem.'],
        ['Past Continuous', 'was/were + V-ing', 'We were cooking at 6 pm.'],
        ['Present Perfect', 'has/have + V3', 'They have won the trophy.'],
        ['Past Perfect', 'had + V3', 'The film had started before we got in.'],
      ],
    },
    diagram: {
      title: 'Past Perfect Timeline (Two Past Events)',
      ascii:
        '   ---[ Bus LEFT (had left) ]-----[ We ARRIVED (V2) ]-----> NOW\n' +
        '        Earlier past (had+V3)      Later past (Simple Past)',
      description: 'Timeline arrow placing Past Perfect (had + V3) strictly before a later Simple Past action.',
    },
    workedExamples: [
      {
        problem: 'Fill in correctly: "When Bola reached the station, the train ___ (leave), so she ___ (take) a bus."',
        steps: [
          'Train leaving happened FIRST → Past Perfect: "had left".',
          'Taking a bus happened AFTER → Simple Past: "took".',
        ],
        answer: 'had left; took.',
      },
    ],
    keyPoints: [
      'Continuous = **be + V-ing**; Perfect = **have/has/had + V3**.',
      '**Since** = starting point; **For** = duration.',
      'Never use *has went / had ate* — always **V3** (*gone, eaten, written, spoken*).',
      'Never mix **present perfect** with *yesterday / last week*.',
    ],
    topicSummary: 'Continuous forms highlight ongoing action (be + -ing), while perfect forms link completed actions to present or earlier past points (have/has/had + V3).',
    practiceQuestions: [
      {question: 'Correct: "I am understanding this topic now."', answer: 'I understand this topic now.'},
      {question: 'Fill with "since" or "for": "We have waited ___ two hours."', answer: 'for.'},
      {question: 'Fill with "since" or "for": "She has studied French ___ 2022."', answer: 'since.'},
      {question: 'Correct: "My brother has went to Abuja."', answer: 'My brother has gone to Abuja.'},
      {question: 'Correct: "I have visited Lagos yesterday."', answer: 'I visited Lagos yesterday.'},
      {question: 'Combine with past perfect: (1) I finished homework. (2) Visitors arrived.', answer: 'I had finished my homework before the visitors arrived.'},
    ],
  },
  {
    id: 'jss2-english-t1-s5',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'english',
    order: 6,
    title: 'Adverbial Clauses (Time, Reason)',
    summary: 'Recognising adverbial clauses of time, reason, condition, and concession, subordinating conjunctions, comma rules, and exam functions.',
    readMinutes: 11,
    notes: [
      'An **adverbial clause** has a **subject + finite verb** and modifies a **verb** (answering *when? why? where? how? under what condition?*).',
      '**Time**: *when, before, after, until, while, as soon as*.',
      '**Reason (Cause)**: *because, since, as*.',
    ],
    introduction:
      'Add punch and logic to your writing! Instead of two flat sentences — *"We rushed inside. Rain started."* — link them smoothly: *"We rushed inside **as soon as the rain started**."* That bold part is an **adverbial clause of time**!',
    definitions: [
      {term: 'Adverbial Clause of Time', meaning: 'Dependent clause telling **WHEN** the main verb’s action happens.'},
      {term: 'Adverbial Clause of Reason', meaning: 'Dependent clause telling **WHY** the main verb’s action happens.'},
      {term: 'Subordinating Conjunction', meaning: 'Linker opening a dependent clause (*because, when, although, unless*).'},
    ],
    formulas: [
      {label: 'Comma Placement Rule', expression: 'Adverbial clause FIRST -> use COMMA  |  Main clause FIRST -> NO comma', notes: '*Because it rained**,** we stayed home.* vs *We stayed home because it rained.*'},
    ],
    sections: [
      {
        heading: 'How to Write the Exam Function Correctly',
        paragraphs: [
          'Always follow this crisp 2-part pattern: **Grammatical Name**: *Adverbial clause of time (or reason).* **Function**: *It modifies the verb "___".* (Pick the **main clause verb**, never the verb inside the clause itself!)',
        ],
      },
      {
        heading: 'Bonus Quick Recognisers',
        paragraphs: [
          '**Condition**: *if, unless*. **Concession**: *although, though, even though*. **Place**: *where, wherever*.',
        ],
      },
    ],
    typesList: [
      {name: 'Time', description: 'Tells WHEN (when, while, before, after, until).', example: 'Call me when you reach home.'},
      {name: 'Reason', description: 'Tells WHY (because, since, as).', example: 'He passed because he studied daily.'},
      {name: 'Condition / Concession', description: 'If/unless; although/though.', example: 'Although it was late, she helped us.'},
    ],
    characteristics: [
      'Must contain a **finite verb** (otherwise it is an adverbial *phrase*).',
      'Always avoid **double conjunctions** (*"Although he tried, **but** he failed"* → WRONG!).',
      'Modifies the **main verb** in the independent clause.',
    ],
    advantages: [
      'Connects cause-and-effect and sequence clearly inside essays and stories.',
    ],
    disadvantages: [
      'Pairing *"although…but"* or *"because…therefore"* causes serious grammar penalties.',
    ],
    table: {
      title: 'Subordinating Conjunctions Guide',
      headers: ['Type', 'Question Answered', 'Signal Words'],
      rows: [
        ['Time', 'When?', 'when, before, after, until, while, as soon as'],
        ['Reason', 'Why?', 'because, since, as'],
        ['Condition', 'Under what condition?', 'if, unless, provided that'],
        ['Concession', 'Despite what?', 'although, though, even though'],
      ],
    },
    diagram: {
      title: 'Clause Link Structure',
      ascii:
        '   [ Main Clause ]              [ Adverbial Clause of Reason ]\n' +
        '    Ada rejoiced      <----      because she topped her class.\n' +
        '   (Verb: rejoiced)  modifies    (Subject: she | Verb: topped)',
      description: 'Back-pointing arrow showing an adverbial clause of reason modifying the main-clause verb "rejoiced".',
    },
    workedExamples: [
      {
        problem: 'Give the grammatical name and function of: "[Before the sun rose], the farmers entered the field."',
        steps: [
          'Has subject ("sun") + finite verb ("rose") → Clause.',
          'Opens with "Before" answering WHEN → Adverbial clause of time.',
          'Main clause verb is "entered".',
        ],
        answer: 'Name: **Adverbial clause of time**. Function: **Modifies the verb "entered"**.',
      },
    ],
    keyPoints: [
      'Adverbial clause **modifies a main-clause verb**.',
      '**Time** (*when, before, after, while*); **Reason** (*because, since, as*).',
      'Put a **comma** when the adverbial clause opens the sentence.',
      'NEVER write **although…but** or **because…so** in the same sentence!',
    ],
    topicSummary: 'Adverbial clauses answer when (time), why (reason), or under what condition an action happens, linking smoothly with main clauses to clarify logic and timing.',
    practiceQuestions: [
      {question: 'Name & function: "We waited [until the rain stopped]."', answer: 'Adverbial clause of time; modifies the verb "waited".'},
      {question: 'Name & function: "[Since she was ill], she stayed in bed."', answer: 'Adverbial clause of reason; modifies the verb "stayed".'},
      {question: 'Fix: "Although he ran fast, but he missed the bus."', answer: 'Although he ran fast, he missed the bus (drop "but").'},
      {question: 'Insert a comma where needed: "As soon as the whistle blew the race began."', answer: 'As soon as the whistle blew, the race began.'},
      {question: 'Name three conjunctions introducing adverbial clauses of time.', answer: 'When, before, after (also while, until, as soon as).'},
      {question: 'Identify the type of clause: "unless you submit the form".', answer: 'Adverbial clause of condition.'},
    ],
  },
  {
    id: 'jss2-english-t1-s6',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'english',
    order: 7,
    title: 'Question Tags Mastery',
    summary: 'Forming accurate positive/negative question tags, matching auxiliary verbs (or adding do/does/did), and handling tricky exceptions (I am -> aren’t I?).',
    readMinutes: 11,
    notes: [
      '**Positive statement → NEGATIVE tag**; **Negative statement → POSITIVE tag**.',
      'Reuse the **exact auxiliary verb** + **matching pronoun** (NEVER repeat a full noun!).',
      'No auxiliary? Add **don’t / doesn’t / didn’t**! Special trick: ***I am late, aren’t I?***',
    ],
    introduction:
      'In Nigerian everyday English, people casually say *"She came yesterday, **isn’t it?**"* — yet in WAEC/BECE exams that costs an instant mark! Mastering **real question tags** gives you crisp, natural, 100% exam-proof English.',
    definitions: [
      {term: 'Question Tag', meaning: 'Short mini-question clipped onto the end of a statement to **confirm agreement**.'},
      {term: 'Auxiliary Verb', meaning: 'Helping verb (**is, are, was, were, have, has, will, can, do, does, did**) repeated in the tag.'},
    ],
    formulas: [
      {label: 'Golden Tag Mirror', expression: '(+) Statement,  (−) tag?    |    (−) Statement,  (+) tag?', notes: 'Always end with a **comma before the tag** and a **question mark**!'},
    ],
    sections: [
      {
        heading: 'Watch Out for Hidden Negatives!',
        paragraphs: [
          'Words like **seldom, rarely, hardly, scarcely, never, little, few, nobody** make a statement **NEGATIVE** — so they require a **POSITIVE tag**: *He rarely smiles, **does he?*** *Nobody called, **did they?***',
        ],
      },
      {
        heading: 'Top 4 Special Exam Exceptions',
        paragraphs: [
          '1. ***I am** right, **aren’t I?*** 2. ***Let’s** go, **shall we?*** 3. *Open the door, **will you?*** (command). 4. *Everybody cheered, **didn’t they?*** (pronoun becomes *they*!).',
        ],
      },
    ],
    typesList: [
      {name: 'With Auxiliary', description: 'Flip auxiliary directly.', example: 'She can swim, can’t she?'},
      {name: 'Without Auxiliary', description: 'Supply do / does / did.', example: 'Bola sings well, doesn’t she?'},
      {name: 'Hidden Negative', description: 'Never/hardly/rarely → positive tag.', example: 'They hardly read, do they?'},
    ],
    characteristics: [
      'Always use a **pronoun** inside the tag (*Ada → she*, *The boys → they*).',
      'Always contract negative tags (*isn’t, wasn’t, haven’t, won’t, can’t*).',
      'Never use *"isn’t it?"* unless the statement literally starts with *"It is…"*!',
    ],
    advantages: [
      'Guarantees full marks on one of the easiest recurring BECE/WAEC topics.',
    ],
    disadvantages: [
      'Habitual *"isn’t it?"* ruins otherwise strong exam scripts.',
    ],
    table: {
      title: 'Question Tag Mastery Reference',
      headers: ['Statement', 'Tag', 'Why?'],
      rows: [
        ['They are ready,', 'aren’t they?', '+ → − with auxiliary "are"'],
        ['He didn’t call,', 'did he?', '− → + with auxiliary "did"'],
        ['Musa plays football,', 'doesn’t he?', 'Present simple + singular → doesn’t'],
        ['I am your friend,', 'aren’t I?', 'Special rule for "I am"'],
        ['Let’s revise now,', 'shall we?', 'Special rule for "Let’s"'],
        ['She seldom complains,', 'does she?', '"Seldom" is already negative'],
      ],
    },
    diagram: {
      title: 'Mirror Check for Question Tags',
      ascii:
        '   [ Bola ] [ won ] the race ,  [ didn’t ] [ she ] ?\n' +
        '     Noun    Past (+)             Neg Aux  Pronoun\n' +
        '      |        |                    ^         ^\n' +
        '      +--------+--------------------+---------+  (exact match!)',
      description: 'Mirror alignment converting noun to pronoun and positive past verb to negative auxiliary "didn’t".',
    },
    workedExamples: [
      {
        problem: 'Add correct question tags: (a) You have eaten, ___? (b) Neither of them passed, ___?',
        steps: [
          '(a) Positive + auxiliary "have" → "haven’t you?"',
          '(b) "Neither" is negative + past simple → positive tag with "they": "did they?"',
        ],
        answer: '(a) haven’t you? (b) did they?',
      },
    ],
    keyPoints: [
      'Opposite polarity: **+ → −** and **− → +**.',
      'Always use **pronoun + contracted auxiliary** (*wasn’t, won’t, doesn’t*).',
      'Watch **never/hardly/rarely/nobody** → **positive tag**!',
      'Memorise: **I am → aren’t I?** and **Let’s → shall we?**',
    ],
    topicSummary: 'Question tags mirror statements in reverse polarity using the right auxiliary verb and pronoun, including hidden negatives and special forms like aren’t I? and shall we?.',
    practiceQuestions: [
      {question: 'Add tag: "She speaks Yoruba fluently, ___?"', answer: 'doesn’t she?'},
      {question: 'Add tag: "I am early today, ___?"', answer: 'aren’t I?'},
      {question: 'Add tag: "Let’s start the meeting, ___?"', answer: 'shall we?'},
      {question: 'Add tag: "They never miss assembly, ___?"', answer: 'do they?'},
      {question: 'Add tag: "You won’t tell anyone, ___?"', answer: 'will you?'},
      {question: 'Correct: "The boys came late, isn’t it?"', answer: 'The boys came late, didn’t they?'},
    ],
  },
  {
    id: 'jss2-english-t1-s7',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'english',
    order: 8,
    title: 'Oral English: Diphthongs Intro',
    summary: 'Understanding the 8 English diphthongs (gliding vowels), closing vs centring groups, minimal pairs, and matching spelling to phonetic symbols.',
    readMinutes: 12,
    notes: [
      'A **diphthong** is a **single gliding vowel sound** where the tongue smoothly moves from **one vowel position to another** inside **ONE syllable**.',
      'English has **8 diphthongs**: **5 closing** (/eɪ/, /aɪ/, /ɔɪ/, /əʊ/, /aʊ/) + **3 centring** (/ɪə/, /eə/, /ʊə/).',
      'Listen for the **SOUND**, never be tricked by English spelling (*eight, late, rain, day* all share **/eɪ/**!).',
    ],
    introduction:
      'Say **"cat"** — your mouth holds one flat steady vowel (**monophthong**). Now slowly say **"boy"** or **"sky"** — notice how your jaw and lips **glide** from one sound into another! Those sliding sounds are **diphthongs** — a massive favourite in BECE and WAEC Oral English!',
    definitions: [
      {term: 'Diphthong', meaning: 'Single syllable vowel formed by a **smooth glide from one vowel quality to another**.'},
      {term: 'Closing Diphthong', meaning: 'Glides upward toward **/ɪ/** or **/ʊ/** (*day, high, toy, go, cow*).'},
      {term: 'Centring Diphthong', meaning: 'Glides inward toward the central schwa **/ə/** (*near, hair, tour*).'},
    ],
    formulas: [
      {label: 'The 8 Diphthongs Formula', expression: 'Closing (5): /eɪ  aɪ  ɔɪ  əʊ  aʊ/   |   Centring (3): /ɪə  eə  ʊə/', notes: 'Always match by **pronouncing aloud** — spelling disguises sounds!'},
    ],
    sections: [
      {
        heading: 'Watch Out for Silent Letters & Tricky Spellings',
        paragraphs: [
          '**High, buy, eye, pie, cry** look completely different yet all carry **/aɪ/**! **Know, boat, sew, though, go** all carry **/əʊ/**! **Bear, chair, there, wear, care** all carry **/eə/**!',
        ],
      },
      {
        heading: 'Minimal Pair Listening Practice',
        paragraphs: [
          'Distinguish **diphthongs** cleanly from single vowels: **coat (/əʊ/) vs caught (/ɔː/)**; **gate (/eɪ/) vs get (/e/)**; **tear (/ɪə/) vs tea (/iː/)**; **boy (/ɔɪ/) vs buy (/aɪ/)**.',
        ],
      },
    ],
    typesList: [
      {name: 'Glide to /ɪ/ (3)', description: '/eɪ/ (day), /aɪ/ (my), /ɔɪ/ (boy).', example: 'bake, tie, oil.'},
      {name: 'Glide to /ʊ/ (2)', description: '/əʊ/ (go), /aʊ/ (now).', example: 'boat, loud.'},
      {name: 'Glide to /ə/ (3)', description: '/ɪə/ (ear), /eə/ (air), /ʊə/ (poor).', example: 'fear, pair, sure.'},
    ],
    characteristics: [
      'Always occupies **ONE syllable** (not two!).',
      'First vowel is slightly **longer and stronger** than the second glide.',
      'Common exam task: pick the word containing the **same vowel sound** as underlined letters.',
    ],
    advantages: [
      'Builds clear, confident spoken English and effortless Oral English exam scores.',
    ],
    disadvantages: [
      'Relying on spelling ("ou" in *soup* is /uː/, NOT /aʊ/!) creates costly mistakes.',
    ],
    table: {
      title: 'All Eight English Diphthongs & Key Words',
      headers: ['Symbol', 'Group', 'Sample Words'],
      rows: [
        ['/eɪ/', 'Closing → /ɪ/', 'day, rain, make, eight, break'],
        ['/aɪ/', 'Closing → /ɪ/', 'sky, time, buy, height, pie'],
        ['/ɔɪ/', 'Closing → /ɪ/', 'boy, coin, boil, toy, joy'],
        ['/əʊ/', 'Closing → /ʊ/', 'go, boat, know, phone, sew'],
        ['/aʊ/', 'Closing → /ʊ/', 'cow, house, out, town, now'],
        ['/ɪə/', 'Centring → /ə/', 'ear, dear, near, here, fierce'],
        ['/eə/', 'Centring → /ə/', 'air, chair, bear, wear, care'],
        ['/ʊə/', 'Centring → /ə/', 'tour, poor, sure, pure'],
      ],
    },
    diagram: {
      title: 'Glide Path of the 8 Diphthongs',
      ascii:
        '   To /ɪ/:   /eɪ/ (day)   /aɪ/ (sky)   /ɔɪ/ (boy)\n' +
        '   To /ʊ/:   /əʊ/ (go)    /aʊ/ (now)\n' +
        '   To /ə/:   /ɪə/ (ear)   /eə/ (air)   /ʊə/ (tour)',
      description: 'Grouping map separating the five closing diphthongs (ending in /ɪ/ or /ʊ/) from three centring diphthongs (ending in /ə/).',
    },
    workedExamples: [
      {
        problem: 'Pick the word with the same vowel sound as "rain" (/eɪ/): (A) said (B) break (C) back (D) key.',
        steps: [
          'Say "rain" → /eɪ/.',
          '(A) said = /e/; (B) break = /eɪ/ ✓; (C) back = /æ/; (D) key = /iː/.',
        ],
        answer: '**(B) break** (/eɪ/).',
      },
    ],
    keyPoints: [
      'A **diphthong** glides between two vowels within **one syllable**.',
      '5 closing: **/eɪ, aɪ, ɔɪ, əʊ, aʊ/**; 3 centring: **/ɪə, eə, ʊə/**.',
      'Always test sounds **aloud** — ignore spelling traps (*soup ≠ house*)!',
      'Compare minimal pairs (*coat/caught, gate/get*) sharply.',
    ],
    topicSummary: 'English has eight gliding diphthongs grouped into closing (/eɪ, aɪ, ɔɪ, əʊ, aʊ/) and centring (/ɪə, eə, ʊə/) sets, mastered by listening to sound rather than spelling.',
    practiceQuestions: [
      {question: 'Define a diphthong.', answer: 'A single-syllable vowel sound produced by smoothly gliding from one vowel quality to another.'},
      {question: 'How many diphthongs are in standard English?', answer: 'Eight (5 closing and 3 centring).'},
      {question: 'Identify the diphthong in: (a) coin, (b) house, (c) chair.', answer: '(a) /ɔɪ/; (b) /aʊ/; (c) /eə/.'},
      {question: 'Pick the odd one out: boat, goat, soup, know.', answer: 'soup (/uː/ — not /əʊ/).'},
      {question: 'Write two words containing the diphthong /aɪ/.', answer: 'sky, buy (or time, light, cry).'},
      {question: 'Distinguish between the vowel sounds in "gate" and "get".', answer: '"gate" uses diphthong /eɪ/, while "get" uses short pure vowel /e/.'},
    ],
  },
];
