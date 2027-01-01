import type {LessonTopic} from '../../types';

export const ENG_JSS3_T2_TOPICS: LessonTopic[] = [
  {
    id: 'jss3-english-t2-s1',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'english',
    order: 1,
    title: 'BECE Comprehension Strategy',
    summary: 'Apply active reading, answer-in-own-words paraphrasing, grammatical-name questions, and context vocabulary clues on BECE passages.',
    readMinutes: 11,
    notes: [
      'Read the questions FIRST briefly, then read the passage TWICE carefully to locate exact evidence.',
      'Paraphrase factual answers in your own clear words rather than copying whole long paragraphs blindly.',
      'For vocabulary replacement ("give one word or phrase meaning..."), match the EXACT part of speech and tense of the original word!',
      'Grammar questions ask TWO things: (a) Grammatical name (e.g., adverbial clause of time) and (b) Function (e.g., modifies the verb "entered").',
      'Watch tone/inference questions ("why do you think...?") — base answers strictly on passage clues, not outside guesses.',
    ],
    introduction:
      'Many capable students drop comprehension marks simply by rushing, lifting entire paragraphs verbatim, or forgetting to match verb tense when giving synonyms. A steady 4-step BECE reading strategy secures nearly full marks on every passage.',
    definitions: [
      { term: 'Literal Question', meaning: 'A question whose answer is stated directly in the passage.' },
      { term: 'Inferential Question', meaning: 'A question requiring you to read between the lines using clues provided by the writer.' },
      { term: 'Synonym in Context', meaning: 'A replacement word/phrase fitting both the meaning AND grammatical form (tense, plural) of the underlined word.' },
    ],
    formulas: [
      { label: 'Replacement test', expression: 'Plug your chosen synonym straight back into the sentence!', notes: 'If the sentence sounds broken or changes tense, adjust your word immediately.' },
    ],
    sections: [
      {
        heading: 'Sample Mini-Passage & Answered Questions',
        paragraphs: [
          'Passage: "Although the harmattan winds howled relentlessly across the plateau, Mama Chinedu opened her bakery at dawn. For twenty years, she had refused to let harsh weather disappoint the schoolchildren who relied on her warm loaves before morning assembly. Her perseverance turned a tiny mud-brick oven into a thriving town landmark."',
          'Notice how tightly the passage links character traits ("refused to let harsh weather disappoint", "perseverance") with reward ("thriving town landmark").'
        ],
      },
    ],
    typesList: [
      { name: 'Factual / Literal', description: 'Direct evidence from passage.', example: 'When did she open? At dawn.' },
      { name: 'Vocabulary in Context', description: 'Match tense & part of speech.', example: '"relentlessly" → continuously / unceasingly' },
      { name: 'Grammar Name + Function', description: 'Two-part answer required.', example: 'Adverbial clause of concession; modifies "opened"' },
    ],
    characteristics: [
      'Answer concisely in complete grammatical sentences.',
      'Check singular/plural and verb tense on every synonym.',
      'Always answer BOTH parts of grammatical name AND function.',
    ],
    advantages: [
      'Prevents careless copying penalties and incomplete grammar answers.',
    ],
    disadvantages: [
      'Using outside opinions unsupported by the passage loses marks.',
    ],
    table: {
      title: 'Synonym Tense-Matching Check',
      headers: ['Original Word', 'Wrong Form ❌', 'Right Replacement ✅'],
      rows: [
        ['howled (past)', 'roar (present)', 'roared / wailed'],
        ['thriving (adj/-ing)', 'prosper (verb)', 'prospering / flourishing'],
        ['perseverance (noun)', 'determined (adj)', 'determination / persistence'],
      ],
    },
    diagram: {
      title: '4-Step BECE Comprehension Routine',
      ascii:
`   [1. Skim Qs] -> [2. Read Passage Twice] -> [3. Locate Evidence]
                                                      |
                  [4. Paraphrase & Check Tense] <-----+`,
      description: 'Scanning questions before reading focuses attention immediately on key sentences and clues.',
    },
    workedExamples: [
      {
        problem: 'From the mini-passage above: (a) Why did Mama Chinedu open early despite the harsh weather? (b) Give one word replacing "perseverance".',
        steps: [
          '(a) Paraphrase passage evidence: schoolchildren depended on her bread before assembly.',
          '(b) "perseverance" is a noun → choose noun synonym "determination" or "persistence".',
        ],
        answer: '(a) She did not want to disappoint the schoolchildren who depended on her bread every morning. (b) Determination / persistence.',
      },
      {
        problem: 'State the grammatical name and function of: "Although the harmattan winds howled relentlessly".',
        steps: ['Starts with "although" (concession) and modifies the main verb "opened".'],
        answer: 'Adverbial clause of concession; it modifies the verb "opened".',
      },
      {
        problem: 'Check replacement: "Her bakery became a thriving landmark." Replace "thriving".',
        steps: ['Adjective before noun "landmark" → choose adjective "prospering" or "flourishing".'],
        answer: 'flourishing (or prospering / booming).',
      },
    ],
    keyPoints: [
      'Skim questions first, then read passage twice.',
      'Paraphrase facts in your own words.',
      'Match exact part of speech & tense for context synonyms.',
      'Always state BOTH grammatical name AND function.',
    ],
    topicSummary: 'Active two-pass reading, clean paraphrasing, exact tense-matched synonyms, and two-part grammar answers turn BECE comprehension into dependable top marks.',
    practiceQuestions: [
      { question: 'Why should you skim the questions before reading a comprehension passage?', answer: 'It alerts your mind to the exact facts, clues, and vocabulary items to watch for while reading.' },
      { question: 'Give the exact replacement rule for vocabulary-in-context questions.', answer: 'Your replacement word or phrase must match the meaning, part of speech, number, and tense of the original word.' },
      { question: 'In the mini-passage, what lesson does Mama Chinedu’s story teach?', answer: 'Hard work, consistency, and perseverance eventually lead to lasting success.' },
      { question: 'Replace "relentlessly" (adverb) cleanly.', answer: 'Continuously / unceasingly / persistently.' },
      { question: 'What two things must you write for a grammatical-expression question?', answer: 'Its grammatical name (e.g., noun phrase / adverbial clause) AND its grammatical function (e.g., subject of the verb / modifies "...").' },
      { question: 'Why is copying a whole paragraph verbatim penalised in comprehension exams?', answer: 'It shows you have not understood or pinpointed the exact answer independently.' },
    ],
  },
  {
    id: 'jss3-english-t2-s2',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'english',
    order: 2,
    title: 'BECE Summary Writing Practice',
    summary: 'Extract main points, eliminate examples/illustrations/repetitions, and write crisp numbered one-sentence summary answers in your own words.',
    readMinutes: 11,
    notes: [
      'ALWAYS write summary answers in COMPLETE, concise SENTENCES — never bare bullet fragments unless instructed!',
      'Strip out examples, statistics, quotations, rhetorical questions, and repeated details.',
      'Use your own words as much as possible (mindless copying gets heavily penalised!).',
      'Write ONE clear point per sentence—do not cram two unrelated points into one sentence or repeat the same idea twice.',
      'Stick strictly to the exact NUMBER of sentences asked (e.g., "In three sentences, state three causes...").',
    ],
    introduction:
      'Summary writing rewards sharp thinking and strict discipline: boiling a 300-word article down to three sparkling, accurate sentences without losing a single key idea—and without sneaking in extra fluff!',
    definitions: [
      { term: 'Topic Sentence', meaning: 'The core sentence in a paragraph stating its single main idea.' },
      { term: 'Preamble / Stem', meaning: 'A short opening lead-in phrase (e.g., "The causes of road crashes are:") followed by complete main clauses—only if grammatical!' },
      { term: 'Mindless Lifting', meaning: 'Copying long phrases word-for-word from the passage without paraphrasing.' },
    ],
    formulas: [
      { label: 'Summary reduction rule', expression: 'Main idea − (examples + figures + jokes + repetitions) = Summary sentence', notes: 'Aim for ~10–18 crisp words per sentence.' },
    ],
    sections: [
      {
        heading: 'Practice Mini-Passage & Model Summary',
        paragraphs: [
          'Passage: "Plastic pollution hurts Nigerian cities in multiple serious ways. First, discarded bottles and water sachets block drainage gutters during heavy storms, turning busy roads into flooded rivers that damage cars and homes. Second, floating plastic containers trap stagnant rainwater for weeks, creating ideal nurseries where malaria-carrying mosquitoes multiply rapidly. Finally, when frustrated residents burn heaps of nylon bags in open yards, choking toxic fumes pollute the air and worsen asthma attacks."',
          'Notice every vivid example ("busy roads into flooded rivers", "cars and homes") gets trimmed away when extracting the 3 bare points!'
        ],
      },
    ],
    typesList: [
      { name: 'Correct Summary Sentence', description: 'Short, complete, own words, 1 idea.', example: 'Discarded plastics block drains and cause urban flooding.' },
      { name: 'Wrong Summary (Lifted)', description: 'Wordy copied paragraph with examples.', example: 'Bad — includes "turning busy roads into flooded rivers..."' },
      { name: 'Wrong Summary (Fragment)', description: 'Missing subject/finite verb.', example: 'Blocking gutters. ❌' },
    ],
    characteristics: [
      'Exact requested sentence count obeyed strictly.',
      'Zero examples, zero idioms, zero figures.',
      'Complete grammatical sentences with subject + verb.',
      'Zero personal opinions added outside the passage.',
    ],
    advantages: [
      'One of the fastest sections to earn full 15–20 marks when formatted cleanly.',
    ],
    disadvantages: [
      'Writing extra sentences beyond the requested count often forfeits marks on extra ideas.',
    ],
    table: {
      title: 'What to KEEP vs What to CUT in Summary',
      headers: ['KEEP ✅', 'CUT OUT ❌'],
      rows: [
        ['Core cause / effect / solution', 'Specific dates, names, percentages'],
        ['Main topic idea', 'Examples ("such as cars and homes")'],
        ['Complete subject + verb', 'Repeated phrasing & dramatic adjectives'],
      ],
    },
    diagram: {
      title: 'Boiling Down a Paragraph',
      ascii:
`   [Paragraph: 60 words + examples + details]
                        |
          Cut fluff, keep core idea only
                        v
   [1 Crisp Sentence: ~10–14 words in own words!]`,
      description: 'Each paragraph usually hides just ONE core point wrapped inside supporting examples.',
    },
    workedExamples: [
      {
        problem: 'In THREE sentences, state three harmful effects of plastic pollution from the mini-passage above.',
        steps: [
          'Point 1: Drains blocked → urban flooding.',
          'Point 2: Trapped water → mosquito breeding / malaria.',
          'Point 3: Burning plastics → toxic air pollution / asthma.',
        ],
        answer: '(a) Plastics clog drains and trigger flooding. (b) Trapped rainwater inside plastic waste breeds malaria mosquitoes. (c) Burning plastic rubbish releases poisonous smoke that harms breathing.',
      },
      {
        problem: 'Why would writing "Causing floods." lose marks in BECE Summary?',
        steps: ['It lacks a subject and finite verb — it is a phrase fragment, not a complete sentence!'],
        answer: 'It is a fragment rather than a complete grammatical sentence.',
      },
      {
        problem: 'Spot the error if the prompt asks for 3 sentences and a student writes 4.',
        steps: ['Markers may ignore or penalise the extra sentence and question point separation.'],
        answer: 'It disobeys the exact sentence-count instruction.',
      },
    ],
    keyPoints: [
      'ONE clear point per complete sentence.',
      'Strip examples, statistics, quotes, and repetitions.',
      'Paraphrase into your own crisp words.',
      'Strictly obey the exact sentence count.',
    ],
    topicSummary: 'Great BECE summaries strip paragraphs down to their essential skeleton—one complete, concise, own-word sentence for every requested point.',
    practiceQuestions: [
      { question: 'List three things you should REMOVE when writing a summary.', answer: 'Examples/illustrations, statistics/figures, and repetitions (also quotations and idioms).' },
      { question: 'Why should summary answers always be written in complete sentences?', answer: 'Because standard BECE/WAEC marking penalises phrase fragments and rewards clear complete grammatical sentences.' },
      { question: 'What is "mindless lifting"?', answer: 'Copying entire clauses or sentences word-for-word from the passage instead of paraphrasing into your own words.' },
      { question: 'Should you include your own personal advice in a summary if the passage never mentioned it?', answer: 'No — include strictly ideas contained in the passage.' },
      { question: 'Rewrite into one crisp summary sentence: "He woke up late, missed breakfast, forgot his tie, and finally arrived after assembly began."', answer: 'He got to school late after waking up behind schedule.' },
      { question: 'How many points should appear inside each summary sentence?', answer: 'Strictly one distinct main point per sentence.' },
    ],
  },
  {
    id: 'jss3-english-t2-s3',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'english',
    order: 3,
    title: 'Formal Letter Revision (Application/Petition)',
    summary: 'Perfect the two-address format, formal salutation, bold underlined heading, crisp objective paragraphs, and "Yours faithfully" sign-off.',
    readMinutes: 12,
    notes: [
      'TWO addresses: writer’s address + date (TOP RIGHT); recipient’s title + official address (LEFT, below date line).',
      'Salutation: "Dear Sir," or "Dear Madam," (NEVER first names, NEVER "Hello").',
      'Heading / Title: centred or left-aligned, all CAPITALS underlined (or Title Case underlined) with NO full stop at the end.',
      'Tone: polite, concise, objective, zero slang, zero contractions ("I am", NOT "I’m"!).',
      'Subscription: "Yours faithfully," (capital Y, small f, comma) + SIGNATURE + FULL NAME (with title if applicable).',
    ],
    introduction:
      'Formal letters carry serious official requests—applying for a school prefect post, complaining about broken streetlights, or petitioning the local council. One misplaced address or casual "Yours sincerely" instantly throws away format marks before the reader even starts paragraph one!',
    definitions: [
      { term: 'Formal Letter', meaning: 'An official letter written to institutions, principals, editors, or public authorities using polite, impersonal tone and two addresses.' },
      { term: 'Petition', meaning: 'A formal written appeal requesting action or redress on a public or community issue.' },
      { term: 'Subscription', meaning: 'The formal complimentary close ("Yours faithfully,") above signature and full name.' },
    ],
    formulas: [
      { label: 'Sign-off match rule', expression: 'Dear Sir / Madam  ↔  Yours faithfully, + Signature + Full Name', notes: 'NEVER write "Yours sincerely" after "Dear Sir"!' },
    ],
    sections: [
      {
        heading: 'Full Model Formal Letter (Shortened Petition)',
        paragraphs: [
          'Writer Address (top right): Government Junior Secondary School, P.M.B. 104, Enugu. 14th March, 2026.',
          'Recipient Address (left): The Chairman, Enugu North Local Government, Enugu. | Dear Sir, | REQUEST FOR REPAIR OF SCHOOL ROAD DRAINAGE',
          'Body: "I write on behalf of the students of Government Junior Secondary School to respectfully draw your attention to the collapsed drainage along our school road. Whenever it rains heavily, muddy water floods the entrance, forcing pupils to wade through ankle-deep puddles and disrupting morning lessons. We kindly appeal to your office to clear the blocked culvert and repair the concrete slab before the peak rainy season. We look forward to your prompt intervention. Yours faithfully, [Signature] Chinedu Okafor (Senior Prefect)."'
        ],
      },
    ],
    typesList: [
      { name: 'Application Letter', description: 'Applying for a job, scholarship, or prefect role.', example: 'Application for Library Prefect' },
      { name: 'Petition / Complaint', description: 'Seeking remedy for broken roads, noise, or poor service.', example: 'Complaint About Unstable Power Supply' },
      { name: 'Letter to the Editor', description: 'Published public opinion in a newspaper.', example: 'The Editor, Daily Trust, Abuja.' },
    ],
    characteristics: [
      'Two complete punctuated addresses.',
      'Heading underlined without full stop.',
      'No contractions (write "do not", "I would", "cannot").',
      'Full name + signature directly below "Yours faithfully,".',
    ],
    advantages: [
      'Locks in immediate 5–10 format marks on every BECE Paper II exam.',
    ],
    disadvantages: [
      'Forgetting the second address or writing "Yours lovely" destroys formal marks.',
    ],
    table: {
      title: 'Formal vs Informal Letter Quick Contrast',
      headers: ['Feature', 'Formal Letter', 'Informal Letter'],
      rows: [
        ['Addresses', 'TWO (writer right, recipient left)', 'ONE (writer top right only)'],
        ['Heading / Title', 'YES (required & underlined)', 'NO'],
        ['Salutation', 'Dear Sir, / Dear Madam,', 'Dear Ada, / Dear Mum,'],
        ['Contractions', 'Forbidden ("I am")', 'Allowed ("I’m")'],
        ['Sign-off', 'Yours faithfully, + sig + full name', 'Yours sincerely / Your friend, + first name'],
      ],
    },
    diagram: {
      title: 'Exact Layout of a Formal Letter',
      ascii:
`                                     Writer’s Address,
                                     Town, State.
                                     14th March, 2026.
   Recipient’s Title,
   Official Address.

   Dear Sir,

          UNDERLINED HEADING IN CAPITALS

   Para 1: Purpose  |  Para 2: Details  |  Para 3: Request

   Yours faithfully,
   [Signature]
   Full Name.`,
      description: 'Clean visual layout immediately earns full format credit before the body is even graded.',
    },
    workedExamples: [
      {
        problem: 'Spot and fix 3 errors in this formal close: "Yours Sincerely, Tobi." (following "Dear Sir,").',
        steps: ['1) Use "faithfully" (not Sincerely) after Dear Sir. 2) Lowercase "f". 3) Add signature and full name!'],
        answer: 'Yours faithfully, [Signature] Tobi Adeyemi.',
      },
      {
        problem: 'Rewrite informally-toned sentence formally: "I’m really mad you guys haven’t fixed our tap yet."',
        steps: ['Remove contractions, slang ("mad", "you guys"), and adopt polite objective register.'],
        answer: 'I am writing to express concern regarding the unrepaired water tap in our compound.',
      },
      {
        problem: 'Where does the date sit on a formal letter?',
        steps: ['Directly beneath the writer’s address at the top right corner.'],
        answer: 'Directly below the writer’s address on the top right.',
      },
    ],
    keyPoints: [
      'Two addresses + Dear Sir/Madam + Underlined Title + Yours faithfully, + Signature + Full Name.',
      'Zero contractions and zero slang.',
      'Keep tone firm, polite, and focused on clear solutions.',
    ],
    topicSummary: 'Formal letters combine strict two-address structure, formal register, zero contractions, and courteous persuasion to win top BECE composition marks.',
    practiceQuestions: [
      { question: 'How many addresses appear in a formal letter and where is each placed?', answer: 'Two: writer’s address at top right (with date), and recipient’s official address on the left below the date.' },
      { question: 'What is the correct complimentary close after "Dear Madam,"?', answer: 'Yours faithfully, followed by signature and full name.' },
      { question: 'Correct this subscription: "Yours Faithfully,".', answer: 'Yours faithfully, (lowercase "f").' },
      { question: 'Why are contractions like "don’t" and "I’m" avoided in formal letters?', answer: 'Because formal official writing requires full, dignified standard English forms ("do not", "I am").' },
      { question: 'Should a formal letter heading end with a full stop?', answer: 'No — omit the full stop at the end of an underlined title/heading.' },
      { question: 'State one clear difference between an application letter and a petition.', answer: 'An application requests a position, scholarship, or admission; a petition formally appeals to an authority to fix a shared grievance or community issue.' },
    ],
  },
  {
    id: 'jss3-english-t2-s4',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'english',
    order: 4,
    title: 'Semi-Formal & Informal Letter Revision',
    summary: 'Contrast warm informal letters to friends with respectful semi-formal letters to teachers, elders, or family friends.',
    readMinutes: 10,
    notes: [
      'Both informal and semi-formal letters use ONE address only (writer’s address + date, top right) and NO title/heading!',
      'Informal letter (friend/sibling): contractions allowed, warm chatty tone, "Dear Tunde,", close "Your friend, / Yours ever," + FIRST name only.',
      'Semi-formal letter (uncle/teacher/mentor): respectful tone, NO slang, NO sloppy contractions, "Dear Uncle Bode, / Dear Mrs. Eze,", close "Yours sincerely," + full or first name.',
      'Never sign a formal/semi-formal letter with a nickname!',
    ],
    introduction:
      'You would never write to your school principal the way you chat with your best friend—and writing stiffly like a lawyer to your favourite cousin feels equally odd! Knowing the exact tone gradient between informal and semi-formal letters guarantees top expression marks.',
    definitions: [
      { term: 'Informal Letter', meaning: 'A personal, friendly letter to peers, classmates, or siblings written warmly using natural everyday English.' },
      { term: 'Semi-Formal Letter', meaning: 'A respectful personal letter to an older relative, teacher, pastor, or family friend balancing warmth with courtesy.' },
    ],
    formulas: [
      { label: 'Sign-off check', expression: 'Informal → Yours ever / Your friend, Ada  |  Semi-formal → Yours sincerely, Ada Eze', notes: 'Always match closeness of relationship!' },
    ],
    sections: [
      {
        heading: 'Tone & Greeting Guide',
        paragraphs: [
          'In an **informal** letter, open warmly ("How are you holding up? I was thrilled to hear..."), share lively anecdotes, and keep contractions natural. In a **semi-formal** letter, open politely ("I hope this letter finds you and your family in good health"), avoid street slang ("bros", "gist me"), and show proper deference to age or authority.'
        ],
      },
    ],
    typesList: [
      { name: 'Informal Letter', description: 'Peer/sibling; relaxed, warm, contractions OK.', example: 'Dear Kemi, ... Your loving friend, Bisi.' },
      { name: 'Semi-Formal Letter', description: 'Elder/teacher/uncle; courteous, no slang.', example: 'Dear Mr. Okon, ... Yours sincerely, David Okoro.' },
    ],
    characteristics: [
      'ONE address only (top right) for both types.',
      'NO heading/title line.',
      'Proper punctuation after address lines and salutation.',
    ],
    advantages: [
      'Builds natural voice and strong paragraph warmth in BECE storytelling prompts.',
    ],
    disadvantages: [
      'Slipping slang ("gonna", "cool dude") into a semi-formal letter to an elder drops marks sharply.',
    ],
    table: {
      title: 'All Three Letter Types Side by Side',
      headers: ['Feature', 'Informal', 'Semi-Formal', 'Formal'],
      rows: [
        ['Addresses', '1 (top right)', '1 (top right)', '2 (right + left)'],
        ['Title/Heading', 'No', 'No', 'Yes (underlined)'],
        ['Slang allowed?', 'Mild casual OK', 'No', 'Strictly no'],
        ['Sign-off', 'Your friend, / Love,', 'Yours sincerely,', 'Yours faithfully,'],
      ],
    },
    diagram: {
      title: 'Single-Address Layout (Informal & Semi-Formal)',
      ascii:
`                                     14 Unity Close,
                                     Ibadan, Oyo State.
                                     2nd April, 2026.

   Dear [Name],
   Para 1: Warm greeting & purpose
   Para 2–3: Main details / story
   Para 4: Closing wishes

                                     Yours sincerely,
                                     [Name].`,
      description: 'Neither informal nor semi-formal letters include a recipient address or an underlined heading.',
    },
    workedExamples: [
      {
        problem: 'Choose the best sign-off for a letter to your favourite uncle asking for school-trip advice.',
        steps: ['Older family member → semi-formal/warm respectful close.'],
        answer: 'Your loving nephew, / Yours sincerely, [Name].',
      },
      {
        problem: 'Fix the slang inside a semi-formal letter to a teacher: "I wanna thank u 4 helping me ace maths."',
        steps: ['Replace SMS shortcuts ("wanna", "u", "4", "ace") with clear respectful English.'],
        answer: 'I would like to thank you for helping me excel in mathematics.',
      },
      {
        problem: 'Should an informal letter to your best friend carry an underlined heading?',
        steps: ['Headings belong strictly to formal letters!'],
        answer: 'No — informal letters never carry a heading.',
      },
    ],
    keyPoints: [
      'ONE address only + NO heading for informal and semi-formal letters.',
      'Informal = warm + natural; Semi-formal = polite + respectful + no slang.',
      'NEVER use SMS abbreviations ("u", "ur", "btw") in any BECE exam letter!',
    ],
    topicSummary: 'Choosing the exact warmth level—casual for peers, respectful for elders, strictly official for institutions—guarantees authentic voice and full format marks.',
    practiceQuestions: [
      { question: 'How many addresses appear in a semi-formal letter?', answer: 'One (the writer’s address with date at the top right).' },
      { question: 'Give two suitable salutations for a semi-formal letter.', answer: 'Dear Uncle Tunde, / Dear Mrs. Ojo, (or Dear Mr. Bala,).' },
      { question: 'Why are SMS abbreviations like "u", "b4", and "lol" banned in informal BECE letters?', answer: 'Even informal exam letters must still follow correct standard English spelling and grammar.' },
      { question: 'Give an appropriate close for a letter to a close classmate.', answer: 'Your friend, / Yours ever, + first name only.' },
      { question: 'Write one respectful opening sentence for a letter to your aunt.', answer: 'I hope this letter finds you and your family in good health.' },
      { question: 'Compare the tone of informal and semi-formal letters.', answer: 'Informal is warm, playful, and chatty; semi-formal is friendly yet courteous and respectful with no slang.' },
    ],
  },
  {
    id: 'jss3-english-t2-s5',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'english',
    order: 5,
    title: 'Expository & Argumentative Essays',
    summary: 'Structure clear thesis statements, balanced evidence, counter-arguments, and logical linkers for high-scoring expository and debate essays.',
    readMinutes: 11,
    notes: [
      'Expository essay: EXPLAINS a process, cause, or concept clearly and objectively (e.g., "Causes of Flooding").',
      'Argumentative / Debate essay: takes ONE firm side ("I propose/oppose...") and persuades with 3+ strong points.',
      'Debate opening MUST greet the audience: "Good morning Mr Chairman, Panel of Judges, Accurate Time-Keeper, Co-debaters, Ladies and Gentlemen."',
      'Acknowledge and rebut one opposing point ("While my opponent claims..., reality proves...").',
      'Use crisp transitions: Furthermore, Consequently, However, In contrast, Therefore, In conclusion.',
    ],
    introduction:
      'Whether explaining how solar panels rescue schools from blackouts (expository) or arguing firmly that boarding school beats day school (argumentative), winning essays stay focused on ONE clear roadmap rather than rambling.',
    definitions: [
      { term: 'Expository Essay', meaning: 'Informative factual writing that explains, describes causes/effects, or instructs step by step without taking a biased side.' },
      { term: 'Argumentative Essay', meaning: 'Persuasive writing taking a clear position supported by logical reasons, facts, and rebuttal.' },
      { term: 'Rebuttal', meaning: 'Politely acknowledging an opposing argument and disproving it with stronger evidence.' },
    ],
    formulas: [
      { label: '5-paragraph blueprint', expression: 'Intro (stance) → Point 1 → Point 2 → Point 3 / Rebuttal → Strong Conclusion', notes: 'Each body paragraph needs 1 topic sentence + explanation + Nigerian example!' },
    ],
    sections: [
      {
        heading: 'Scoring Big in Debates',
        paragraphs: [
          'Always pick the side you have the STRONGEST 3 points for—even if it isn’t your personal habit! Never switch sides halfway through your essay ("fence-sitting"). End forcefully with "Thank you" after restating your motion clearly.'
        ],
      },
    ],
    typesList: [
      { name: 'Expository', description: 'Explains how/why objectively.', example: 'How to Prevent Malaria in Our Community' },
      { name: 'Argumentative / Debate', description: 'Persuades audience to one side.', example: 'Male Children Are More Useful Than Female Children? (Oppose firmly!)' },
    ],
    characteristics: [
      'One crisp topic sentence opens every body paragraph.',
      'Zero fence-sitting in argumentative essays.',
      'Formal academic tone with logical linkers.',
    ],
    advantages: [
      'Organised paragraphing keeps word count right on target (250–350 words for BECE).',
    ],
    disadvantages: [
      'Repeating one single idea three different ways loses content marks.',
    ],
    table: {
      title: 'Expository vs Argumentative Essays',
      headers: ['Feature', 'Expository', 'Argumentative / Debate'],
      rows: [
        ['Main purpose', 'Inform / explain', 'Persuade / convince'],
        ['Tone', 'Neutral, factual', 'Confident, persuasive'],
        ['Vocatives needed?', 'No', 'Yes (if debate format)'],
        ['Opposing view?', 'Optional balance', 'Include & rebut!'],
      ],
    },
    diagram: {
      title: 'PEEL Paragraph Formula',
      ascii:
`   P (Point) -> E (Explain) -> E (Example) -> L (Link back to topic)`,
      description: 'Building every body paragraph with PEEL guarantees deep, well-developed arguments rather than thin lists.',
    },
    workedExamples: [
      {
        problem: 'Write a crisp opening vocative and thesis for opposing: "Smartphones Should Be Banned Completely in Homes."',
        steps: ['Greet debate officials + declare exact stance + preview one reason.'],
        answer: '"Good morning, Mr Chairman, Panel of Judges, Accurate Time-Keeper, Ladies and Gentlemen. I stand firmly to oppose the motion that smartphones should be banned in homes, because when guided properly they are vital tools for learning, safety, and communication."',
      },
      {
        problem: 'Name three transition words for adding a new strong point.',
        steps: ['Pick formal academic linkers.'],
        answer: 'Furthermore, Moreover, In addition (also Additionally, Besides).',
      },
      {
        problem: 'Write one strong PEEL topic sentence for an expository essay on bush burning.',
        steps: ['State one crisp cause or effect directly.'],
        answer: 'One devastating effect of indiscriminate bush burning is the rapid destruction of fertile topsoil and beneficial soil microbes.',
      },
    ],
    keyPoints: [
      'Expository explains objectively; Argumentative picks ONE firm side.',
      'Debate opening MUST include full audience vocatives.',
      'Build paragraphs with PEEL (Point, Explain, Example, Link).',
      'Always rebut one opposing point cleanly.',
    ],
    topicSummary: 'Logical 5-paragraph planning, PEEL evidence, transition words, and proper debate vocatives turn expository and argumentative essays into persuasive winners.',
    practiceQuestions: [
      { question: 'State the key difference between an expository essay and an argumentative essay.', answer: 'An expository essay explains facts objectively; an argumentative essay takes a clear side and persuades readers with reasons and rebuttal.' },
      { question: 'List the audience members normally greeted at the start of a school debate.', answer: 'Mr Chairman, Panel of Judges, Accurate Time-Keeper, Co-debaters, Ladies and Gentlemen.' },
      { question: 'What does PEEL stand for in essay paragraph writing?', answer: 'Point, Explain, Example, Link.' },
      { question: 'What is "fence-sitting" and why is it penalised in debates?', answer: 'Failing to commit clearly to one side (supporting both equally), which defeats the purpose of persuasive arguing.' },
      { question: 'Give three contrast linking words.', answer: 'However, nevertheless, in contrast (or although, whereas).' },
      { question: 'What is a rebuttal?', answer: 'Directly answering and disproving an opponent’s argument using stronger facts or logic.' },
    ],
  },
  {
    id: 'jss3-english-t2-s6',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'english',
    order: 6,
    title: 'Speech & Article Writing Format',
    summary: 'Format school/public speeches with vocatives and newspaper/magazine articles with catchy headlines and full author bylines.',
    readMinutes: 10,
    notes: [
      'Speech format: Title (occasion + speaker) → Full Vocatives → Engaging opening → Body → Call to action → "Thank you for listening."',
      'Article format: Catchy Title (underlined) → Body paragraphs addressing general readers → Full Name & Class/Location at bottom (byline!).',
      'DO NOT write addresses or "Dear Sir" on an article — an article is NOT a letter to the editor!',
      'Keep speeches lively and spoken-friendly ("Fellow students, ask yourselves..."); keep articles polished and journalistic.',
    ],
    introduction:
      'Mixing up a newspaper article with a letter to the editor is one of the easiest ways to lose format marks on Paper II! Keeping speech vocatives and article bylines crystal clear locks in every presentation mark.',
    definitions: [
      { term: 'Speech', meaning: 'A formal or semi-formal talk written specifically to be delivered aloud to a live audience.' },
      { term: 'Article', meaning: 'An informative or opinion piece written for publication inside a newspaper, school magazine, or blog.' },
      { term: 'Byline', meaning: 'The writer’s full name (and class, school, or town) placed directly beneath the article title or at the end.' },
    ],
    formulas: [
      { label: 'Article ≠ Letter', expression: 'Article = Title + Body + Byline  (NO address, NO Dear Sir, NO Yours faithfully!)', notes: 'One of BECE’s most tested format distinctions!' },
    ],
    sections: [
      {
        heading: 'Short Model Openings',
        paragraphs: [
          'Speech opening: "A FAREWELL SPEECH ON PRIZE-GIVING DAY — The Principal, Vice-Principals, esteemed teachers, proud parents, and fellow students, I feel deeply honoured to stand before you this morning..."',
          'Article opening: "KEEPING OUR CLASSROOMS PLASTIC-FREE — Every afternoon when the final bell rings, our corridors vanish beneath dozens of crumpled water sachets. Surely a proud school deserves better than a mini dumpsite! — [Body follows] — Signed: Aisha Bello, JSS3 Gold."'
        ],
      },
    ],
    typesList: [
      { name: 'Speech', description: 'Live audience; vocatives + closing thanks.', example: 'Prefect handover speech' },
      { name: 'Magazine/Newspaper Article', description: 'Print readers; catchy title + byline.', example: 'Article on road safety for school magazine' },
    ],
    characteristics: [
      'Speeches use direct audience pronouns ("you", "we", "our school").',
      'Articles use vivid titles and concise journalistic paragraphs.',
      'Zero addresses on either format.',
    ],
    advantages: [
      'Clear structure earns immediate high impression scores.',
    ],
    disadvantages: [
      'Adding "Yours faithfully" onto a magazine article loses format credit.',
    ],
    table: {
      title: 'Speech vs Article vs Letter to Editor',
      headers: ['Feature', 'Speech', 'Article', 'Letter to Editor'],
      rows: [
        ['Addresses', 'No', 'No', 'Yes (2 addresses)'],
        ['Title / Headline', 'Yes', 'Yes (catchy)', 'Yes (formal)'],
        ['Vocatives ("Mr Chairman")', 'Yes (required)', 'No', 'Dear Sir/Editor,'],
        ['Ending', '"Thank you."', 'Byline (Name/Class)', 'Yours faithfully, + sig'],
      ],
    },
    diagram: {
      title: 'Clean Article Layout',
      ascii:
`            [ CATCHY UNDERLINED TITLE ]

   Para 1: Hook & main issue
   Para 2–3: Causes / examples / solutions
   Para 4: Call to action

                                      Adaeze Nwosu,
                                      JSS3 Science.`,
      description: 'An article goes straight from catchy title to hook paragraph and closes neatly with writer’s full name and class/town.',
    },
    workedExamples: [
      {
        problem: 'Spot the format mistake: "Write an article for your school magazine..." and the student begins with two addresses and "Dear Sir,".',
        steps: ['Prompt asked for an ARTICLE, not a letter to the editor!'],
        answer: 'Remove both addresses, remove "Dear Sir,", keep a catchy title and end with full name & class byline.',
      },
      {
        problem: 'Give one engaging rhetorical question opening for a speech on punctuality.',
        steps: ['Engage listeners directly with "you".'],
        answer: '"Fellow students, how many golden opportunities vanish simply because we arrived five minutes too late?"',
      },
      {
        problem: 'Write a proper byline for a national newspaper article.',
        steps: ['Full name + town/state (no "Yours faithfully").'],
        answer: 'Babatunde Lawal, Ikeja, Lagos State.',
      },
    ],
    keyPoints: [
      'Speech: Title + Vocatives + Audience tone + "Thank you."',
      'Article: Catchy Title + Body + Byline (NO address, NO Dear Sir!).',
      'Never confuse an article with a letter to the editor.',
    ],
    topicSummary: 'Keeping speech vocatives and article bylines strictly separate from letter addresses prevents the costliest format blunders in BECE composition.',
    practiceQuestions: [
      { question: 'Should a newspaper article contain the writer’s address and "Yours faithfully"?', answer: 'No — include only a catchy title, body paragraphs, and a byline (full name and town/class).' },
      { question: 'What is a byline?', answer: 'The writer’s full name (with class, school, or location) identifying the author of an article.' },
      { question: 'Name three parts required in a speech format.', answer: 'Descriptive title, opening vocatives greeting the audience by rank, and a polite closing ("Thank you for listening").' },
      { question: 'Why are rhetorical questions effective inside speeches?', answer: 'They hold live listeners’ attention and pull them mentally into the speaker’s point.' },
      { question: 'Arrange these vocatives from highest to lowest rank: students, Principal, parents, teachers.', answer: 'The Principal, teachers, parents, and fellow students.' },
      { question: 'Create one catchy headline for an article about exam malpractice.', answer: 'Example: "Say No to Shortcuts: Restoring Honesty in Our Exam Halls."' },
    ],
  },
  {
    id: 'jss3-english-t2-s7',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'english',
    order: 7,
    title: 'Active/Passive & Reported Speech Drill',
    summary: 'Convert active↔passive sentences across tenses and change direct↔indirect speech accurately with tense backshift, pronouns, and time shifts.',
    readMinutes: 12,
    notes: [
      'Passive formula: Object becomes Subject + form of BE (matching tense!) + Past Participle (V₃) + (by Agent).',
      'Reported speech backshift (when reporting verb is past, e.g., "said"): present → past, past → past perfect, will → would, can → could.',
      'Time/place shifts: now → then, today → that day, tomorrow → the next day, yesterday → the previous day, here → there, this → that.',
      'Reported questions drop question marks and flip word order back to STATEMENT order ("He asked where I lived", NOT "...where did I live?").',
    ],
    introduction:
      'Active/passive shifts spotlight the ACTION rather than the doer ("The bridge was built in 2020"), while reported speech lets you retell conversations cleanly without quotation marks. Both appear constantly in BECE objective transformations!',
    definitions: [
      { term: 'Passive Voice', meaning: 'Structure where the receiver of the action stands as the grammatical subject (be + V₃).' },
      { term: 'Backshift', meaning: 'Moving verb tenses one step further back in time inside indirect speech after a past reporting verb.' },
    ],
    formulas: [
      { label: 'Passive rule', expression: 'New Subject + BE (same tense) + V₃', notes: 'E.g., "writes" → "is written"; "wrote" → "was written"; "will write" → "will be written".' },
      { label: 'Reported yes/no Q', expression: 'asked + if / whether + statement order', notes: 'NO question mark at the end!' },
    ],
    sections: [
      {
        heading: 'When NOT to Backshift Reported Speech',
        paragraphs: [
          'Keep present tense unchanged for **universal scientific facts** ("The teacher said that the Earth orbits the Sun") or when the reporting verb itself is present ("He says he is ready").'
        ],
      },
    ],
    typesList: [
      { name: 'Active → Passive', description: 'Swap object to front + BE + V₃.', example: 'Ada swept the room → The room was swept by Ada.' },
      { name: 'Direct → Indirect Statement', description: 'Drop quotes, shift pronoun/tense/time.', example: '"I am tired," he said → He said that he was tired.' },
      { name: 'Direct → Indirect Question', description: 'Add if/whether or wh-word + statement order.', example: '"Where are you going?" → She asked where I was going.' },
    ],
    characteristics: [
      'Passive always contains a form of BE + past participle V₃.',
      'Reported questions end with a FULL STOP (.), never a question mark.',
      'Commands use "told/ordered + object + TO + verb" ("She told us to sit down").',
    ],
    advantages: [
      'Passive sounds formal and objective in science lab reports ("The flask was heated...").',
    ],
    disadvantages: [
      'Forgetting "was/were" or keeping question word order in reported speech loses instant marks.',
    ],
    table: {
      title: 'Quick Tense Backshift Table (after "said")',
      headers: ['Direct Speech', 'Indirect (Reported) Speech'],
      rows: [
        ['am / is / are', 'was / were'],
        ['go / goes', 'went'],
        ['went', 'had gone'],
        ['will / can / may', 'would / could / might'],
        ['tomorrow / yesterday', 'the next day / the day before'],
      ],
    },
    diagram: {
      title: 'Active → Passive Cross-Over',
      ascii:
`   ACTIVE:   [Kola]   [kicked]      [the ball].
                \\                    /
   PASSIVE:  [The ball] [was kicked] [by Kola].`,
      description: 'Object moves to the front, verb becomes BE + V₃ keeping the exact same past tense, and original subject moves behind "by".',
    },
    workedExamples: [
      {
        problem: 'Change to passive: "The mechanics are repairing the bus right now."',
        steps: ['Continuous tense ("are repairing") → keep continuous using "being": is being repaired.'],
        answer: 'The bus is being repaired by the mechanics right now.',
      },
      {
        problem: 'Report: Bola asked, "Did you finish your homework yesterday?"',
        steps: ['Yes/no Q → "if/whether" + past perfect ("had finished") + "the day before" + full stop.'],
        answer: 'Bola asked if I had finished my homework the day before.',
      },
      {
        problem: 'Report the command: The coach shouted, "Run faster!"',
        steps: ['Command → told/ordered + to + base verb.'],
        answer: 'The coach ordered them (us) to run faster.',
      },
    ],
    keyPoints: [
      'Passive = BE (exact same tense) + V₃.',
      'Reported speech shifts tenses back after "said/told/asked".',
      'Reported questions use STATEMENT word order + full stop (no "?").',
      'Keep universal truths in present tense.',
    ],
    topicSummary: 'Mastering BE + V₃ passive shifts alongside reported-speech backshift, time words, and statement-order questions secures top transformation marks.',
    practiceQuestions: [
      { question: 'Change to passive: "The chef cooked delicious jollof rice."', answer: 'Delicious jollof rice was cooked by the chef.' },
      { question: 'Change to active: "The window was broken by the wind."', answer: 'The wind broke the window.' },
      { question: 'Report: "I will visit Abuja tomorrow," Musa said.', answer: 'Musa said that he would visit Abuja the next day.' },
      { question: 'Report: "Where do you live?" she asked me.', answer: 'She asked me where I lived.' },
      { question: 'Correct: "He asked me what was my name?"', answer: 'He asked me what my name was.' },
      { question: 'Report: "Water boils at 100 °C," the teacher explained.', answer: 'The teacher explained that water boils at 100 °C. (Universal fact keeps present tense.)' },
    ],
  },
  {
    id: 'jss3-english-t2-s8',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'english',
    order: 8,
    title: 'Punctuation & Concord Mastery',
    summary: 'Eliminate subject–verb agreement errors (neither/nor, each, collective nouns, intervening phrases) and punctuate apostrophes, semicolons, and quotes cleanly.',
    readMinutes: 11,
    notes: [
      'Concord = verb MUST agree with its TRUE subject (ignore intervening phrases like "along with", "as well as", "of the boys"!).',
      'Each, every, either, neither, someone, everybody ALWAYS take a SINGULAR verb!',
      'With "neither ... nor" / "either ... or", verb agrees with the subject CLOSEST to the verb (proximity rule).',
      'Apostrophe rule: "it’s" = it is (contraction); "its" = belonging to it (possessive — NO apostrophe!).',
      'Never join two complete sentences with just a comma (comma splice!) — use a full stop, semicolon (;), or conjunction.',
    ],
    introduction:
      'One tiny agreement slip like "The list of items are long" screams careless grammar—even inside an otherwise brilliant essay! Concord and crisp punctuation polish your writing to distinction standard.',
    definitions: [
      { term: 'Concord (Agreement)', meaning: 'Grammatical harmony requiring singular subjects to take singular verbs and plural subjects to take plural verbs.' },
      { term: 'Comma Splice', meaning: 'Incorrectly joining two independent clauses using only a comma without a conjunction.' },
      { term: 'Proximity Rule', meaning: 'For "either...or" / "neither...nor", matching the verb to the nearer noun.' },
    ],
    formulas: [
      { label: 'Intervening-phrase ignore test', expression: '[True Subject] (as well as / along with ...) + [Verb matching True Subject!]', notes: 'E.g., "The teacher, along with her pupils, IS coming."' },
    ],
    sections: [
      {
        heading: 'Apostrophes That Trip Everyone Up',
        paragraphs: [
          'Singular possessive adds **’s** ("the boy’s bag"). Plural ending in -s adds just **’** ("the boys’ dormitory"). Irregular plurals add **’s** ("children’s books"). NEVER add apostrophes to make ordinary plurals ("mango’s" ❌ → "mangoes" ✅) or to possessive pronouns (**its, yours, hers, ours, theirs** — ZERO apostrophes!).'
        ],
      },
    ],
    typesList: [
      { name: 'Indefinite Singulars', description: 'Each, every, nobody, everyone → singular verb.', example: 'Everyone has arrived.' },
      { name: 'Proximity Pair', description: 'Neither/nor, either/or → nearest noun rules.', example: 'Neither the boys nor the girl IS here.' },
      { name: 'Semicolon (;)', description: 'Links two closely related independent clauses.', example: 'Study hard; success follows.' },
    ],
    characteristics: [
      'True subject controls the verb, not the noun nearest to it (except neither/nor!).',
      '"A number of..." = plural verb; "The number of..." = singular verb!',
      'Zero apostrophes inside "its", "yours", "theirs".',
    ],
    advantages: [
      'Raises mechanical-accuracy scores across every single written essay.',
    ],
    disadvantages: [
      'Comma splices and "it’s/its" mix-ups bleed easy marks silently.',
    ],
    table: {
      title: 'Top BECE Concord Traps',
      headers: ['Incorrect ❌', 'Correct ✅', 'Rule'],
      rows: [
        ['One of the boys are sick.', 'One of the boys is sick.', 'Subject is "One" (singular)'],
        ['The captain, with his team, play well.', 'The captain, with his team, plays well.', 'Ignore "with his team"'],
        ['The number of cars are rising.', 'The number of cars is rising.', '"The number" = singular'],
        ['A number of students was late.', 'A number of students were late.', '"A number of" = plural'],
        ['The dog wagged it’s tail.', 'The dog wagged its tail.', 'Possessive = no apostrophe'],
      ],
    },
    diagram: {
      title: 'Bracket Out Intervening Phrases',
      ascii:
`   [The box] (of ripe sweet mangoes)  IS  heavy!
       ^                              ^
   True subject (singular)        Singular verb!`,
      description: 'Mentally crossing out prepositional phrases after the subject instantly reveals the true singular or plural verb needed.',
    },
    workedExamples: [
      {
        problem: 'Choose is/are: "Neither the teacher nor the students ____ ready."',
        steps: ['Proximity rule: "students" is plural and closest to the verb.'],
        answer: 'are.',
      },
      {
        problem: 'Fix the comma splice: "I love reading, it widens my vocabulary."',
        steps: ['Use a semicolon, full stop, or conjunction ("because").'],
        answer: 'I love reading; it widens my vocabulary. (or "...because it widens...")',
      },
      {
        problem: 'Punctuate accurately: "the childrens shoes were dirty its owner apologized"',
        steps: ['Capital T, irregular plural possessive children’s, semicolon separating independent clauses, matching plural possessive "their", and closing full stop.'],
        answer: 'The children’s shoes were dirty; their owners apologized.',
      },
    ],
    keyPoints: [
      'Each/every/either/neither/everyone = SINGULAR verb.',
      'Ignore phrases like "along with", "as well as", "of the..." when choosing verb.',
      '"The number" = singular; "A number of" = plural.',
      'Its = possessive; It’s = it is.',
    ],
    topicSummary: 'Mastering subject–verb concord alongside apostrophe, semicolon, and comma-splice rules keeps both BECE objective tests and essay mechanics spotless.',
    practiceQuestions: [
      { question: 'Choose: "Every student and teacher ____ (has/have) signed the register."', answer: 'has (singular after "every").' },
      { question: 'Choose: "Either the twins or Ada ____ (is/are) presenting today."', answer: 'is (nearest subject "Ada" is singular).' },
      { question: 'Correct: "Its a pity the cat hurt it’s paw."', answer: 'It’s a pity the cat hurt its paw.' },
      { question: 'Choose: "The bouquet of red roses ____ (smell/smells) lovely."', answer: 'smells (true subject is "bouquet").' },
      { question: 'What is a comma splice?', answer: 'Joining two complete independent clauses with only a comma and no conjunction.' },
      { question: 'Distinguish "The number of..." from "A number of..." in verb concord.', answer: '"The number of..." takes a singular verb; "A number of..." takes a plural verb.' },
    ],
  },
];
