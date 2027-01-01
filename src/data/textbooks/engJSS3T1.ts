import type {LessonTopic} from '../../types';

export const ENG_JSS3_T1_TOPICS: LessonTopic[] = [
  {
    id: 'jss3-english-t1-s1',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'english',
    order: 2,
    title: 'Clauses: Main, Subordinate, Relative',
    summary: 'Identify independent (main), dependent (subordinate), noun, adverbial, and defining/non-defining relative clauses with correct punctuation.',
    readMinutes: 12,
    notes: [
      'A clause always contains a finite subject AND a finite verb (unlike a phrase!).',
      'A main (independent) clause makes complete sense standing alone.',
      'A subordinate (dependent) clause begins with a subordinating word (because, although, when, if, who, which) and cannot stand alone.',
      'Relative pronouns: who/whom (people), which (things/animals), whose (possession), that (defining clauses).',
      'Non-defining relative clauses add extra optional info and MUST sit between commas (never use "that" with commas!).',
    ],
    introduction:
      'Strong BECE essays never rely on choppy baby sentences like "The girl won. She studied hard. I admire her." Joining ideas cleanly with subordinate and relative clauses—such as "I admire the girl who won because she studied hard"—makes your writing mature, fluid, and grammatically precise.',
    definitions: [
      { term: 'Main (Independent) Clause', meaning: 'A group of words containing a subject and finite verb that expresses a complete thought on its own.' },
      { term: 'Subordinate (Dependent) Clause', meaning: 'A clause depending on a main clause to complete its meaning; often starts with a conjunction or relative pronoun.' },
      { term: 'Relative Clause', meaning: 'A subordinate clause beginning with who, whom, whose, which, or that that describes a noun.' },
      { term: 'Phrase', meaning: 'A group of words WITHOUT a subject–finite-verb pair (e.g., "in the red bag").' },
    ],
    formulas: [
      { label: 'Sentence structure rule', expression: 'Complex sentence = Main clause + Subordinate clause(s)', notes: 'Put a comma AFTER an opening subordinate clause (e.g., "When it rained, we stayed inside.").' },
    ],
    sections: [
      {
        heading: 'Three Main Types of Subordinate Clauses',
        paragraphs: [
          'A **noun clause** acts as a subject or object (e.g., "What she said surprised everyone"). An **adverbial clause** tells when, where, why, how, or condition (e.g., "We left early because it looked stormy"). An **adjectival / relative clause** qualifies a noun right before it (e.g., "The boy whose bag got lost is crying").'
        ],
      },
      {
        heading: 'Defining vs Non-Defining Relative Clauses',
        paragraphs: [
          'A **defining** clause pinpoints WHICH person/thing you mean—NO commas ("The student who scored highest gets a prize"). A **non-defining** clause adds bonus info about an already-identified noun—MUST use commas and NEVER "that" ("Lagos, which is Nigeria’s commercial hub, is busy").'
        ],
      },
    ],
    typesList: [
      { name: 'Main Clause', description: 'Complete standalone sentence.', example: 'Ada passed the exam.' },
      { name: 'Adverbial Clause', description: 'Begins with because, although, when, if, unless.', example: 'Although it rained, the match continued.' },
      { name: 'Noun Clause', description: 'Replaces a noun (answers "what?").', example: 'I know that honesty pays.' },
      { name: 'Relative Clause', description: 'Begins with who, whose, which, that.', example: 'The book that you lent me is gripping.' },
    ],
    characteristics: [
      'Every clause has a finite verb; phrases do not.',
      'Wrong: "The boy which won" → Right: "The boy who won."',
      'Non-defining relative clauses take commas on both sides.',
      'Avoid "Although ... but ..." in the same sentence!',
    ],
    advantages: [
      'Creates varied, high-scoring sentence structures in essays and letters.',
    ],
    disadvantages: [
      'Writing a subordinate clause alone creates a sentence fragment error.',
    ],
    table: {
      title: 'Correct vs Incorrect Clause Usage',
      headers: ['Incorrect ❌', 'Correct ✅', 'Rule Violated'],
      rows: [
        ['Although he tried, but he failed.', 'Although he tried, he failed.', 'Double conjunction'],
        ['The dog who barked ran off.', 'The dog which/that barked ran off.', 'Who is for people'],
        ['Abuja, that is the capital, is neat.', 'Abuja, which is the capital, is neat.', 'No "that" after comma'],
        ['Because I was tired. I slept.', 'Because I was tired, I slept.', 'Subordinate fragment'],
      ],
    },
    diagram: {
      title: 'Anatomy of a Complex Sentence',
      ascii:
`   [Although the test was hard,]   [Tunde scored 92%.]
         Subordinate clause           Main clause
     (cannot stand alone)         (complete thought!)`,
      description: 'An introductory subordinate clause attaches to a main clause with a single comma.',
    },
    workedExamples: [
      {
        problem: 'Combine into one sentence using a relative pronoun: "I met an engineer. Her bridge won an award."',
        steps: [
          'Notice possession ("her bridge") → use relative pronoun "whose".',
          'Join right after "engineer".',
        ],
        answer: 'I met an engineer whose bridge won an award.',
      },
      {
        problem: 'Identify the grammatical name of the underlined clause: "We cheered when the whistle blew."',
        steps: [
          'It tells WHEN we cheered (modifies verb "cheered").',
        ],
        answer: 'Adverbial clause of time.',
      },
      {
        problem: 'Spot and fix the error: "My uncle, who lives in Enugu he visits every December."',
        steps: [
          'Remove redundant pronoun "he" after relative clause.',
        ],
        answer: 'My uncle, who lives in Enugu, visits every December.',
      },
    ],
    keyPoints: [
      'Clause = subject + finite verb. Main = standalone; Subordinate = dependent.',
      'Who/whose for people; which/that for things.',
      'Non-defining clauses use commas and never "that".',
      'Never pair "although" with "but"!',
    ],
    topicSummary: 'Combining main, adverbial, noun, and relative clauses cleanly elevates sentence variety and eliminates fragments and double-conjunction errors.',
    practiceQuestions: [
      { question: 'What is the main difference between a clause and a phrase?', answer: 'A clause contains a subject and a finite verb; a phrase does not.' },
      { question: 'Fill in the right relative pronoun: "The woman ____ bag was stolen reported to the police."', answer: 'whose.' },
      { question: 'Correct: "Although she ran fast, but she missed the bus."', answer: 'Although she ran fast, she missed the bus.' },
      { question: 'Identify the clause type: "That he lied upset his parents."', answer: 'Noun clause (acting as subject of the verb "upset").' },
      { question: 'Punctuate: "Professor Obi who taught my father retired yesterday."', answer: 'Professor Obi, who taught my father, retired yesterday.' },
      { question: 'Write one complex sentence containing an adverbial clause of reason.', answer: 'Example: "We carried umbrellas because dark clouds filled the sky."' },
    ],
  },
  {
    id: 'jss3-english-t1-s2',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'english',
    order: 3,
    title: 'Modal Verbs (can, must, should, might)',
    summary: 'Express ability, permission, advice, obligation, prohibition, and possibility accurately using modal auxiliaries + bare infinitive.',
    readMinutes: 10,
    notes: [
      'Core modals: can/could, may/might, must, shall/should, will/would, ought to.',
      'Modal verbs are ALWAYS followed by the BARE infinitive (NO "to", NO "-s", NO "-ed"!): "She must go" (NOT "must to go" / "must goes").',
      'Must = strong obligation/certainty; mustn’t = strict prohibition; needn’t = not necessary.',
      'Should / ought to = advice or gentle duty.',
      'Could / may / might = polite request or varying degrees of possibility.',
    ],
    introduction:
      'Compare "You must leave," "You should leave," and "You may leave." One tiny helping word completely changes the tone from a command to friendly advice to polite permission! Modal verbs give precision and courtesy to spoken and written English.',
    definitions: [
      { term: 'Modal Auxiliary Verb', meaning: 'A helping verb used with a main verb to express mood—ability, permission, duty, request, or certainty.' },
      { term: 'Bare Infinitive', meaning: 'The base form of a verb without "to" (e.g., go, write, study).' },
      { term: 'Prohibition', meaning: 'Strict forbidding of an action (must not / mustn’t).' },
    ],
    formulas: [
      { label: 'Modal verb pattern', expression: 'Subject + Modal + Bare Infinitive', notes: 'Exception: "ought TO" includes "to". Never write "can able to"!' },
    ],
    sections: [
      {
        heading: 'Modals of Duty, Prohibition & Absence of Need',
        paragraphs: [
          'Distinguish **mustn’t** ("you are forbidden") from **don’t have to / needn’t** ("optional, not required"). "You mustn’t cheat in exams" (banned!), whereas "You needn’t bring textbooks tomorrow—it’s sports day" (not required).'
        ],
      },
      {
        heading: 'Modals of Possibility & Politeness',
        paragraphs: [
          '"It must be raining" = near certainty. "It may rain" = good chance. "It might rain" = weaker possibility. Use "Could I borrow your pen?" or "May I leave the room?" for polite requests.'
        ],
      },
    ],
    typesList: [
      { name: 'Ability', description: 'can (present), could (past).', example: 'Tayo can swim fast.' },
      { name: 'Obligation & Advice', description: 'must, have to, should, ought to.', example: 'You should revise nightly.' },
      { name: 'Permission & Request', description: 'may, can, could.', example: 'May I come in, ma?' },
      { name: 'Possibility', description: 'may, might, could.', example: 'We might visit Jos in August.' },
    ],
    characteristics: [
      'Modals never take -s in 3rd person singular ("He can" NOT "He cans").',
      'Never stack two modals together ("might can" is wrong!).',
      'Form negatives by adding "not" directly after the modal.',
    ],
    advantages: [
      'Conveys tone, urgency, and politeness cleanly in formal letters and essays.',
    ],
    disadvantages: [
      'Adding "to" after must/can/should creates common exam errors.',
    ],
    table: {
      title: 'Common Modal Errors Fixed',
      headers: ['Incorrect ❌', 'Correct ✅'],
      rows: [
        ['She musts finish early.', 'She must finish early.'],
        ['He can able to lift it.', 'He can lift it / He is able to lift it.'],
        ['You should to obey.', 'You should obey / You ought to obey.'],
        ['We must not to talk.', 'We must not talk.'],
      ],
    },
    diagram: {
      title: 'Modal Certainty Ladder (Low → High)',
      ascii:
`   LOW: might / could  -->  may  -->  should  -->  HIGH: must!`,
      description: 'Choosing the right modal tells listeners exactly how certain or urgent your statement is.',
    },
    workedExamples: [
      {
        problem: 'Choose between mustn’t and needn’t: "You ____ touch bare electric wires!"',
        steps: ['Touching live wires is strictly forbidden and dangerous.'],
        answer: 'mustn’t.',
      },
      {
        problem: 'Correct the sentence: "Bola might can pass if she studies harder."',
        steps: ['Never place two modals side by side.'],
        answer: 'Bola might pass if she studies harder (or "may be able to pass").',
      },
      {
        problem: 'Rewrite politely using a modal: "Give me your dictionary."',
        steps: ['Add "Could I..." or "May I..." + please.'],
        answer: 'Could I please borrow your dictionary?',
      },
    ],
    keyPoints: [
      'Modal + bare infinitive (no "to", no "-s"!).',
      'Mustn’t = forbidden; needn’t = not necessary.',
      'Never double up modals ("can able", "might can").',
    ],
    topicSummary: 'Modal verbs fine-tune meaning—ability, permission, advice, prohibition, and certainty—while obeying one clean structural rule: always pair directly with the base verb.',
    practiceQuestions: [
      { question: 'Correct: "He must goes to the clinic now."', answer: 'He must go to the clinic now.' },
      { question: 'Fill in mustn’t or needn’t: "Tomorrow is a holiday, so we ____ wear uniforms."', answer: 'needn’t.' },
      { question: 'Which modal expresses the strongest certainty: might, may, or must?', answer: 'must.' },
      { question: 'Rewrite as a polite request: "Open the window."', answer: 'Could you please open the window?' },
      { question: 'Correct: "She can able to sing well."', answer: 'She can sing well (or She is able to sing well).' },
      { question: 'Give one sentence using "ought to" for advice.', answer: 'You ought to respect your elders and teachers.' },
    ],
  },
  {
    id: 'jss3-english-t1-s3',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'english',
    order: 4,
    title: 'Conditional Sentences (Types 0, 1, 2)',
    summary: 'Form zero, first, and second conditional sentences accurately with matched verb tenses and "were" for unreal hypotheses.',
    readMinutes: 11,
    notes: [
      'Type 0 (General truth / scientific fact): If + present simple, present simple.',
      'Type 1 (Real likely future): If + present simple, will + base verb.',
      'Type 2 (Unreal / imaginary present or future): If + past simple, would + base verb.',
      'Never put "will" or "would" inside the IF-clause itself! ("If it will rain..." is WRONG!)',
      'In Type 2, formal English uses "were" for all subjects: "If I were you, I would study."',
    ],
    introduction:
      'Every promise, scientific rule, and daydream follows an "if" pattern: "If you heat ice, it melts," "If you revise, you will pass," or "If I were a bird, I would fly home." Matching tenses across both clauses locks in easy BECE grammar marks.',
    definitions: [
      { term: 'Conditional Sentence', meaning: 'A two-part sentence stating a condition ("if" clause) and its consequence (main clause).' },
      { term: 'Type 0 Conditional', meaning: 'Expresses universal scientific facts or automatic routines.' },
      { term: 'Type 1 Conditional', meaning: 'Expresses realistic future outcomes based on likely conditions.' },
      { term: 'Type 2 Conditional', meaning: 'Expresses imaginary, unlikely, or impossible present/future situations.' },
    ],
    formulas: [
      { label: 'Type 0', expression: 'If + Present Simple, Present Simple', notes: 'E.g., If water hits 100 °C, it boils.' },
      { label: 'Type 1', expression: 'If + Present Simple, will + V₁', notes: 'E.g., If he calls, I will answer.' },
      { label: 'Type 2', expression: 'If + Past Simple (were), would + V₁', notes: 'E.g., If I were rich, I would build a library.' },
    ],
    sections: [
      {
        heading: 'Punctuating & Reversing Clauses',
        paragraphs: [
          'When the **if-clause comes FIRST**, add a comma between the clauses: "If it rains, we will stay inside." When the **main clause comes FIRST**, drop the comma: "We will stay inside if it rains."'
        ],
      },
      {
        heading: 'Unless = If Not',
        paragraphs: [
          'Use "unless" cleanly without adding a second negative: "Unless you hurry, you will miss the train" (= If you do NOT hurry). Never say "Unless you don’t hurry"!'
        ],
      },
    ],
    typesList: [
      { name: 'Type 0 (Fact)', description: 'Always true.', example: 'If you drop glass, it breaks.' },
      { name: 'Type 1 (Real Future)', description: 'Likely outcome.', example: 'If we plant early, we will harvest well.' },
      { name: 'Type 2 (Imaginary)', description: 'Hypothetical / dream.', example: 'If I were the governor, I would pave every road.' },
    ],
    characteristics: [
      'NEVER write "will" directly after "if" in Type 1.',
      'Type 2 pairs Past Simple with "would + base verb".',
      '"If I were you" is standard formal exam grammar.',
    ],
    advantages: [
      'Structures cause-and-effect arguments sharply in formal essays.',
    ],
    disadvantages: [
      'Mixing Type 1 "will" with Type 2 past tense breaks grammatical concord.',
    ],
    table: {
      title: 'Conditional Tenses Cheat Sheet',
      headers: ['Type', 'If-Clause Tense', 'Main Clause Tense', 'Meaning'],
      rows: [
        ['Type 0', 'Present Simple', 'Present Simple', 'Always true fact'],
        ['Type 1', 'Present Simple', 'will + base verb', 'Real likely future'],
        ['Type 2', 'Past Simple (were)', 'would + base verb', 'Imaginary / unlikely'],
      ],
    },
    diagram: {
      title: 'If-Clause Tense Matcher',
      ascii:
`   Type 0:  If [present]  --->  [present]     (100% fact)
   Type 1:  If [present]  --->  [will + V₁]   (likely)
   Type 2:  If [past]     --->  [would + V₁]  (imaginary)`,
      description: 'Never mix pairs across rows—and never put "will" inside the left-hand If-clause!',
    },
    workedExamples: [
      {
        problem: 'Correct: "If it will rain tomorrow, we will cancel the picnic."',
        steps: ['Remove "will" from the if-clause; use present simple.'],
        answer: 'If it rains tomorrow, we will cancel the picnic.',
      },
      {
        problem: 'Complete using Type 2: "If Ada ____ (have) a car, she ____ (drive) to school."',
        steps: ['Past simple = had; main clause = would drive.'],
        answer: 'If Ada had a car, she would drive to school.',
      },
      {
        problem: 'Rewrite using "unless": "If you do not study, you will fail."',
        steps: ['Replace "If you do not" with "Unless you".'],
        answer: 'Unless you study, you will fail.',
      },
    ],
    keyPoints: [
      'Type 0: present + present. Type 1: present + will. Type 2: past + would.',
      'Use "If I were" in Type 2.',
      'Never use "unless ... don’t" (double negative!).',
    ],
    topicSummary: 'Conditionals match verb tenses precisely across cause and outcome—from universal facts (Type 0) and likely plans (Type 1) to unreal hypotheses (Type 2).',
    practiceQuestions: [
      { question: 'Complete Type 0: "If you heat iron, it ____ (expand)."', answer: 'expands.' },
      { question: 'Complete Type 1: "If he arrives early, we ____ (start) the meeting."', answer: 'will start.' },
      { question: 'Complete Type 2: "If I ____ (be) you, I would apologise immediately."', answer: 'were.' },
      { question: 'Correct: "Unless she doesn’t leave now, she will be late."', answer: 'Unless she leaves now, she will be late.' },
      { question: 'When do you omit the comma in a conditional sentence?', answer: 'When the main clause comes first before the if-clause.' },
      { question: 'Correct: "If I would see him, I would tell him."', answer: 'If I saw him, I would tell him.' },
    ],
  },
  {
    id: 'jss3-english-t1-s4',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'english',
    order: 5,
    title: 'Phrasal Verbs in Everyday English',
    summary: 'Master high-frequency BECE phrasal verbs (give up, look after, put off, turn down, run out of) whose meanings shift completely with prepositions.',
    readMinutes: 10,
    notes: [
      'A phrasal verb = Verb + Adverb/Preposition particle creating an idiomatic meaning different from the base verb.',
      'One tiny particle flip changes everything: look UP (search), look AFTER (care for), look INTO (investigate), look DOWN ON (despise)!',
      'BECE Lexis & Structure tests phrasal verbs heavily every single year.',
      'Avoid informal Nigerian English slips like "cope up with" (right: "cope with") or "comprise of" (right: "comprise").',
    ],
    introduction:
      'Knowing "put" does not automatically tell you what "put off" (postpone), "put out" (extinguish), or "put up with" (tolerate) mean! Phrasal verbs give everyday English vivid natural energy and appear regularly in BECE objective questions.',
    definitions: [
      { term: 'Phrasal Verb', meaning: 'A verb combined with one or two particles (preposition/adverb) producing a new idiomatic meaning.' },
      { term: 'Separable Phrasal Verb', meaning: 'One whose object can sit between verb and particle (e.g., "turn the radio off"). Pronouns MUST sit in the middle ("turn it off").' },
    ],
    formulas: [
      { label: 'Pronoun rule (separable)', expression: 'Verb + pronoun + particle  ("put it off" ✅, NOT "put off it" ❌)', notes: 'Short object pronouns always sit inside!' },
    ],
    sections: [
      {
        heading: 'High-Frequency BECE Verb Families',
        paragraphs: [
          '**PUT**: put off (postpone), put out (extinguish fire), put up with (tolerate). **CALL**: call off (cancel), call on (visit). **TURN**: turn down (reject/lower volume), turn up (arrive). **GIVE**: give up (quit), give in (surrender). **LOOK**: look forward to + -ing (await eagerly—remember "look forward to SEEING you"!).'
        ],
      },
    ],
    typesList: [
      { name: 'Two-Word Phrasal Verbs', description: 'Verb + 1 particle.', example: 'break down, carry out, find out, turn down' },
      { name: 'Three-Word Phrasal Verbs', description: 'Verb + 2 particles (inseparable).', example: 'look forward to, put up with, run out of' },
    ],
    characteristics: [
      'Meaning is idiomatic (not literal).',
      '"Look forward to" is ALWAYS followed by a gerund (-ing) or noun, never bare infinitive.',
      'Watch pronoun placement in separable verbs.',
    ],
    advantages: [
      'Adds natural fluency to dialogue, articles, and informal letters.',
    ],
    disadvantages: [
      'Confusing similar particles (off vs out vs down) loses easy marks.',
    ],
    table: {
      title: '20 Essential JSS3 Phrasal Verbs',
      headers: ['Phrasal Verb', 'Meaning', 'Example Sentence'],
      rows: [
        ['call off', 'cancel', 'They called off the match due to rain.'],
        ['put off', 'postpone', 'Never put off today’s homework.'],
        ['put out', 'extinguish', 'Firefighters put out the flames.'],
        ['turn down', 'reject / refuse', 'She turned down the bribe.'],
        ['run out of', 'have none left', 'We ran out of petrol on the road.'],
        ['look after', 'take care of', 'A nurse looks after patients.'],
        ['look forward to', 'await eagerly (+ -ing)', 'I look forward to seeing you.'],
        ['put up with', 'tolerate patiently', 'He refused to put up with noise.'],
      ],
    },
    diagram: {
      title: 'One Base Verb → Four Different Meanings',
      ascii:
`            ┌── up      = search dictionary
   LOOK ────┼── after   = care for someone
            ├── into    = investigate carefully
            └── down on = despise / disrespect`,
      description: 'Changing only the particle flips the entire meaning of the base verb.',
    },
    workedExamples: [
      {
        problem: 'Replace the underlined word with a phrasal verb: "The principal postponed the assembly until Friday."',
        steps: ['"Postpone" matches "put off".'],
        answer: 'The principal put off the assembly until Friday.',
      },
      {
        problem: 'Correct: "I am looking forward to hear from you soon."',
        steps: ['After "look forward to", use the gerund (-ing).'],
        answer: 'I am looking forward to hearing from you soon.',
      },
      {
        problem: 'Fix the pronoun position: "It is loud; please turn down it."',
        steps: ['Object pronoun "it" goes BETWEEN verb and particle.'],
        answer: 'It is loud; please turn it down.',
      },
    ],
    keyPoints: [
      'Call off = cancel; put off = postpone; put out = extinguish.',
      'Look forward to + -ING form!',
      'Pronoun goes inside separable phrasal verbs ("turn it off").',
    ],
    topicSummary: 'Phrasal verbs blend simple verbs with prepositions to form sharp everyday idioms—mastering key families boosts both essay fluency and BECE Lexis & Structure scores.',
    practiceQuestions: [
      { question: 'Give the meaning of: (a) call off, (b) turn down, (c) run out of.', answer: '(a) cancel; (b) reject/lower; (c) have no supply left.' },
      { question: 'Correct: "We look forward to meet you in Lagos."', answer: 'We look forward to meeting you in Lagos.' },
      { question: 'Fill in the particle: "Never give ____ when a sum looks tough."', answer: 'up.' },
      { question: 'Replace "extinguish": "They managed to extinguish the kitchen fire."', answer: 'put out.' },
      { question: 'Correct: "She cannot cope up with the fast pace."', answer: 'She cannot cope with the fast pace.' },
      { question: 'Write one sentence using "put up with".', answer: 'Example: "It is hard to put up with loud generator noise all night."' },
    ],
  },
  {
    id: 'jss3-english-t1-s5',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'english',
    order: 6,
    title: 'Gerunds, Infinitives & Participles',
    summary: 'Distinguish gerunds (verb-ing acting as nouns), to-infinitives, and present/past participles used as adjectives or continuous verbs.',
    readMinutes: 11,
    notes: [
      'Gerund = verb + -ing functioning strictly as a NOUN (subject, object, or after a preposition): "Swimming is healthy."',
      'To-infinitive = to + base verb: "She promised to help."',
      'Present participle (-ing) and past participle (-ed/-en) act as ADJECTIVES or build tenses: "a crying baby", "a broken chair".',
      'Gerunds follow enjoy, avoid, finish, mind, suggest, and ALL prepositions (before, after, without, of, in).',
      'To-infinitives follow want, decide, promise, hope, agree, refuse.',
    ],
    introduction:
      'In "Swimming builds stamina," is "swimming" a verb? No! Even though it ends in -ing, it acts as a NOUN—a gerund! Knowing when verbs take -ing, when they take "to + verb", and how participles describe nouns keeps your grammar razor-sharp.',
    definitions: [
      { term: 'Gerund', meaning: 'A verb form ending in -ing that functions as a noun (e.g., Reading expands the mind).' },
      { term: 'Infinitive', meaning: 'The base form of a verb, usually preceded by "to" (to read, to write).' },
      { term: 'Participle', meaning: 'A verb form (-ing present or -ed/-en past) acting as an adjective or forming continuous/perfect tenses.' },
    ],
    formulas: [
      { label: 'Preposition rule', expression: 'Preposition + Gerund (-ing)', notes: 'E.g., "good AT cooking", "tired OF waiting", "instead OF shouting".' },
    ],
    sections: [
      {
        heading: 'Meaning Changes: Stop/Remember + -ing vs To-Infinitive',
        paragraphs: [
          '"He stopped **smoking**" = he quit the habit permanently. "He stopped **to smoke**" = he paused walking in order to light a cigarette! Notice how switching gerund to infinitive changes the entire story.'
        ],
      },
      {
        heading: 'Avoiding Dangling Participles',
        paragraphs: [
          'Always place the noun performing the participle right after the comma: WRONG: "Walking to school, the rain soaked me." (Rain wasn’t walking!). RIGHT: "Walking to school, I was soaked by the rain."'
        ],
      },
    ],
    typesList: [
      { name: 'Gerund (Noun)', description: '-ing acting as subject/object.', example: 'I enjoy reading novels.' },
      { name: 'To-Infinitive', description: 'to + base verb.', example: 'She agreed to lead the debate.' },
      { name: 'Participle (Adjective)', description: '-ing (active) or -ed/-en (passive).', example: 'An exciting match; a frightened goat.' },
    ],
    characteristics: [
      'Gerunds can be replaced cleanly by "it" or "the activity".',
      'Always use -ing after prepositions (except "to" in infinitives).',
      'Participle adjectives: -ing = causes feeling (boring book); -ed = feels emotion (bored student).',
    ],
    advantages: [
      'Unlocks crisp descriptive opening clauses in narrative essays.',
    ],
    disadvantages: [
      'Writing "He enjoys to play" instead of "enjoys playing" loses easy exam marks.',
    ],
    table: {
      title: 'Common Verbs Taking Gerund vs To-Infinitive',
      headers: ['Always + Gerund (-ing)', 'Always + To-Infinitive'],
      rows: [
        ['enjoy, avoid, mind', 'want, hope, decide'],
        ['finish, suggest, keep', 'promise, agree, refuse'],
        ['admit, deny, practise', 'plan, expect, afford'],
      ],
    },
    diagram: {
      title: 'Spotting "-ing" Roles in 2 Seconds',
      ascii:
`   "Reading is fun."         --> Noun subject?    => GERUND
   "An interesting story"    --> Describes noun?  => PARTICIPLE (adj)
   "She is reading now."     --> After am/is/are? => CONTINUOUS VERB`,
      description: 'The exact same -ing ending serves three distinct jobs depending on its position in the sentence.',
    },
    workedExamples: [
      {
        problem: 'Choose the right form: "She avoids ____ (walk) alone after dark."',
        steps: ['"Avoid" always takes a gerund (-ing).'],
        answer: 'walking.',
      },
      {
        problem: 'Choose exciting vs excited: "The ____ crowd cheered the ____ game."',
        steps: ['Crowd feels the emotion (-ed); game causes the emotion (-ing).'],
        answer: 'excited crowd ... exciting game.',
      },
      {
        problem: 'Fix the dangling participle: "Running down the stairs, his shoe fell off."',
        steps: ['Make the person running the subject right after the comma.'],
        answer: 'Running down the stairs, he lost his shoe.',
      },
    ],
    keyPoints: [
      'Preposition + -ing (good at drawing).',
      'Enjoy/avoid/finish/suggest + -ing; decide/hope/promise + to-verb.',
      '-ing adjective = cause (boring); -ed adjective = feeling (bored).',
    ],
    topicSummary: 'Gerunds act as nouns, infinitives express purpose or intent, and participles build tenses or vivid descriptions—mastering each eliminates awkward verb errors.',
    practiceQuestions: [
      { question: 'Fill in: "Thank you for ____ (help) me carry the books."', answer: 'helping.' },
      { question: 'Fill in: "They promised ____ (arrive) before noon."', answer: 'to arrive.' },
      { question: 'Identify the role of "singing" in: "Singing makes her happy."', answer: 'Gerund (subject noun).' },
      { question: 'Correct: "I enjoy to play football."', answer: 'I enjoy playing football.' },
      { question: 'Explain the difference between "a boring movie" and "a bored viewer".', answer: 'Boring describes the movie causing boredom; bored describes the viewer experiencing boredom.' },
      { question: 'Correct: "He left without to say goodbye."', answer: 'He left without saying goodbye.' },
    ],
  },
  {
    id: 'jss3-english-t1-s6',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'english',
    order: 7,
    title: 'Registers: Law, Medicine, Tech, Sports',
    summary: 'Recognise and use specialised vocabulary accurately across legal, medical, technology, and sports registers for BECE cloze passages.',
    readMinutes: 11,
    notes: [
      'Register is the specialised set of words and tone linked to a specific profession, field, or occasion.',
      'Law register: plaintiff, defendant, verdict, jury, witness, counsel, acquit, adjourn, sentence, bail.',
      'Medicine register: diagnosis, prescription, symptoms, ward, surgery, vaccine, ward, patient, pulse, thermometer.',
      'Tech/ICT register: software, hardware, algorithm, browser, upload, firewall, backup, database, password.',
      'Sports register: referee, linesman, penalty, foul, trophy, stadium, goalkeeper, substitute, offside, tournament.',
    ],
    introduction:
      'In a courtroom you do not call a judge a "referee", and inside a clinic you do not call a prescription a "verdict"! Using exact field-specific register makes BECE cloze passages effortless and elevates formal speech and article writing.',
    definitions: [
      { term: 'Register', meaning: 'Vocabulary and style appropriate to a particular profession, subject, or social context.' },
      { term: 'Plaintiff / Defendant', meaning: 'In court: plaintiff brings the complaint; defendant answers the charge.' },
      { term: 'Diagnosis', meaning: 'A doctor’s identification of an illness after examining symptoms and test results.' },
      { term: 'Acquit / Convict', meaning: 'Acquit = declare NOT guilty; Convict = declare guilty in a court of law.' },
    ],
    formulas: [
      { label: 'Cloze strategy', expression: 'Read whole paragraph first → spot field register → match exact collocation', notes: 'Context clues before and after the blank lock in the right register word.' },
    ],
    sections: [
      {
        heading: 'Matching Confusable Pairs Inside Registers',
        paragraphs: [
          'In **Law**: a magistrate presides over minor cases while a judge sits in higher courts; a witness testifies under oath. In **Medicine**: **symptoms** (what the patient feels: fever, pain) lead to a **diagnosis**, followed by a **prescription** (written medicine order). In **Sports**: football uses a referee and pitch, whereas tennis uses an umpire and court!'
        ],
      },
    ],
    typesList: [
      { name: 'Legal Register', description: 'Courts, trials, and justice.', example: 'plaintiff, defendant, bail, verdict, acquit, adjourn' },
      { name: 'Medical Register', description: 'Hospitals, clinics, and treatment.', example: 'symptom, diagnosis, prescription, syringe, ward, theatre' },
      { name: 'ICT / Tech Register', description: 'Computers, internet, and coding.', example: 'firewall, download, browser, malware, backup, server' },
      { name: 'Sports Register', description: 'Athletics, football, and matches.', example: 'referee, umpire, foul, penalty, substitute, stadium' },
    ],
    characteristics: [
      'Register keeps word choices authentic to the topic.',
      'Wrong register sounds awkward (e.g., "The doctor passed a sentence on the patient" ❌).',
    ],
    advantages: [
      'Builds high vocabulary scores on BECE cloze passages and reading comprehension.',
    ],
    disadvantages: [
      'Mixing near-synonyms across fields (referee vs umpire; charge vs diagnose) loses easy marks.',
    ],
    table: {
      title: 'Quick Register Sorting Table',
      headers: ['Field', 'Person in Charge', 'Key Action', 'Workplace'],
      rows: [
        ['Law', 'Judge / Magistrate', 'Acquit / sentence / adjourn', 'Courtroom'],
        ['Medicine', 'Doctor / Surgeon', 'Diagnose / prescribe / operate', 'Hospital / theatre'],
        ['Technology', 'Engineer / Admin', 'Debug / encrypt / deploy', 'Server room / lab'],
        ['Sports', 'Referee / Umpire', 'Blow whistle / penalise / score', 'Pitch / court'],
      ],
    },
    diagram: {
      title: 'Cloze Register Matching Flow',
      ascii:
`   [Read passage] -> [Spot clues: "ward, pulse"] -> [Field = Medicine]
                                                           |
                     [Pick: "prescription"] <--------------+`,
      description: 'Surrounding context words identify the exact register before you choose the missing blank.',
    },
    workedExamples: [
      {
        problem: 'Choose the right word: "After listening to all witnesses, the judge delivered a ____ of not guilty." (prescription / verdict / penalty)',
        steps: ['Law register clues: witnesses, judge, not guilty.'],
        answer: 'verdict.',
      },
      {
        problem: 'Choose: "Before going home, remember to ____ your important photos to cloud storage." (adjourn / backup / diagnose)',
        steps: ['ICT/Tech register clue: cloud storage.'],
        answer: 'backup.',
      },
      {
        problem: 'Distinguish "acquit" from "adjourn" in a courtroom.',
        steps: ['Acquit = formally free someone as not guilty; adjourn = suspend/postpone a court sitting to a later date.'],
        answer: 'Acquit frees the accused as innocent; adjourn postpones the trial to another day.',
      },
    ],
    keyPoints: [
      'Law: verdict, bail, acquit, adjourn, plaintiff/defendant.',
      'Medicine: symptom, diagnosis, prescription, operating theatre.',
      'Tech: hardware, software, firewall, backup, upload.',
      'Sports: referee (football), umpire (tennis/cricket), penalty, trophy.',
    ],
    topicSummary: 'Mastering professional registers across law, medicine, technology, and sports unlocks accurate word choices in BECE cloze passages and formal writing.',
    practiceQuestions: [
      { question: 'Name the field for these words: plaintiff, bail, cross-examine, verdict.', answer: 'Law / Judiciary.' },
      { question: 'Give the exact difference between "symptom" and "diagnosis".', answer: 'A symptom is a sign felt/shown by the patient (e.g., cough); a diagnosis is the doctor’s identification of the illness.' },
      { question: 'Which official officiates (a) a football match and (b) a tennis match?', answer: '(a) Referee; (b) Umpire.' },
      { question: 'What does "adjourn" mean in a courtroom?', answer: 'To suspend or postpone a court session until a later time or date.' },
      { question: 'Name four words from the ICT/Technology register.', answer: 'Examples: software, browser, firewall, backup, upload, database, malware.' },
      { question: 'Fill in: "The chemist refused to sell the strong antibiotic without a doctor’s ____."', answer: 'prescription.' },
    ],
  },
  {
    id: 'jss3-english-t1-s7',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'english',
    order: 8,
    title: 'Oral English: Rhymes & Emphatic Stress',
    summary: 'Spot exact end-sound rhymes (ignoring tricky spelling!) and answer emphatic stress questions by matching the stressed CAPITAL word to what is corrected.',
    readMinutes: 10,
    notes: [
      'Rhyme depends strictly on FINAL SOUND (pronunciation), NEVER spelling! ("go / sew" rhyme; "cough / bough" do NOT rhyme!)',
      'Watch silent letters in Oral English: debt (silent b), know (silent k), hour (silent h), listen (silent t), island (silent s).',
      'Emphatic stress highlights ONE word in CAPITALS to correct or deny that exact piece of information.',
      'The RIGHT question option ALWAYS replaces the CAPITALISED word with a DIFFERENT word—keeping every other word identical!',
    ],
    introduction:
      'English spelling can trick your eyes—look at "tough," "through," and "though," which look nearly alike yet sound completely different! Oral English rewards listening carefully to true sounds and reading emphatic stress clues smartly.',
    definitions: [
      { term: 'Rhyme', meaning: 'Two or more words sharing the exact same final vowel and consonant sound(s), regardless of spelling.' },
      { term: 'Emphatic Stress', meaning: 'Placing extra vocal force on one specific word in a sentence to contrast or correct that single detail.' },
      { term: 'Silent Letter', meaning: 'A written letter in a word that is NOT pronounced (e.g., "w" in write, "k" in knight).' },
    ],
    formulas: [
      { label: 'Emphatic stress golden trick', expression: 'Correct question = REPLACES the CAPITALISED word ONLY!', notes: 'Keep every other word in the sentence matching verbatim.' },
    ],
    sections: [
      {
        heading: 'Solving Emphatic Stress in 3 Seconds',
        paragraphs: [
          'Suppose the sentence reads: "**JOHN** bought a red bicycle yesterday." Because **JOHN** is stressed, the speaker is correcting WHO bought it. Therefore the matching question must ask: "Did **Mary** buy a red bicycle yesterday?" (NOT "Did John buy a blue car?" — wrong words changed!).'
        ],
      },
      {
        heading: 'Silent-Letter & Sound-Alike Rhyme Traps',
        paragraphs: [
          'Ignore spellings when matching rhymes: **eight** rhymes with **wait / late / gate**; **comb** rhymes with **home / foam**; **caught** rhymes with **short / taught / bought**; **key** rhymes with **tea / see / quay**.'
        ],
      },
    ],
    typesList: [
      { name: 'Spelling-Proof Rhymes', description: 'Same final pronunciation, different letters.', example: 'blue / shoe / flew / through' },
      { name: 'Non-Rhyming Lookalikes', description: 'Same letters, different sound.', example: 'love / move / drove (NONE rhyme!)' },
      { name: 'Emphatic Stress Match', description: 'Option swaps ONLY the stressed word.', example: 'Ada ate YAM → Did Ada eat rice?' },
    ],
    characteristics: [
      'Always whisper words softly to hear real sounds instead of trusting letters.',
      'In emphatic stress, never pick an option that still contains the stressed CAPITAL word!',
    ],
    advantages: [
      'Instant high-accuracy marks on every BECE Paper I Oral English section.',
    ],
    disadvantages: [
      'Picking rhymes purely by eye falls straight into spelling traps.',
    ],
    table: {
      title: 'Classic BECE Rhyme & Silent-Letter Pairs',
      headers: ['Word', 'Rhymes With ✅', 'Silent Letter Trap'],
      rows: [
        ['debt', 'net / get / bet', 'Silent b'],
        ['honest', 'modest (stress 1st)', 'Silent h'],
        ['caught', 'taught / short / court', 'Silent gh'],
        ['sew', 'go / know / though', 'Silent w/gh'],
        ['quay', 'key / tea / free', 'Pronounced /kiː/'],
      ],
    },
    diagram: {
      title: 'Emphatic Stress Elimination Rule',
      ascii:
`   Sentence:  "Musa travelled to KANO by bus."
   Stressed:                    ^^^^  (city!)
   Question:  "Did Musa travel to ENUGU by bus?"  ✅ (swaps city ONLY!)
              "Did Musa travel to Kano by air?"   ❌ (keeps KANO!)`,
      description: 'The right question option always contradicts the single capitalised word while leaving every other detail unchanged.',
    },
    workedExamples: [
      {
        problem: 'Pick the word that rhymes with "height": (a) eight (b) bite (c) weight (d) gate.',
        steps: ['"height" sounds like /haɪt/.', '"bite" sounds like /baɪt/ — exact match! (eight/weight/gate = /eɪt/).'],
        answer: '(b) bite.',
      },
      {
        problem: 'Choose the right question for: "The teacher praised MARY for neatness."',
        steps: ['MARY is stressed → replace ONLY the person’s name.'],
        answer: 'Did the teacher praise Grace (or another name) for neatness?',
      },
      {
        problem: 'Identify the silent letters in: sword, listen, psalm, comb.',
        steps: ['Pronounce each carefully aloud.'],
        answer: 'sword (w), listen (t), psalm (p, l), comb (b).',
      },
    ],
    keyPoints: [
      'Rhyme = SOUND, never spelling!',
      'Emphatic stress question swaps ONLY the CAPITALISED word.',
      'Check silent letters (b in debt/comb, k in know, h in hour, t in listen).',
    ],
    topicSummary: 'Oral English tests true listening over spelling—spot genuine phonetic rhymes, catch silent letters, and solve emphatic stress instantly by swapping only the capitalised word.',
    practiceQuestions: [
      { question: 'Which word rhymes with "sew": (a) few (b) new (c) low (d) cow?', answer: '(c) low.' },
      { question: 'Which word rhymes with "rough": (a) bough (b) tough (c) though (d) through?', answer: '(b) tough.' },
      { question: 'Write the silent letter in (a) hour, (b) castle, (c) knee.', answer: '(a) h; (b) t; (c) k.' },
      { question: 'Write the matching question for: "Emeka bought a NEW phone."', answer: 'Did Emeka buy an OLD (or used) phone?' },
      { question: 'Why does "love" NOT rhyme with "move"?', answer: 'Because "love" ends with /ʌv/ whereas "move" ends with /uːv/.' },
      { question: 'In emphatic stress, can the correct question option contain the capitalised word itself?', answer: 'No — the correct question always replaces the capitalised word with an alternative.' },
    ],
  },
];
