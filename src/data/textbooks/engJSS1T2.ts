import type {LessonTopic} from '../../types';

export const ENG_JSS1_T2_TOPICS: LessonTopic[] = [
  {
    id: 'jss1-english-t2-s1',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'english',
    order: 3,
    title: 'Present, Past & Future Tenses',
    summary: 'Forming and using Simple, Continuous, and Perfect forms of Present, Past, and Future tenses accurately with time markers.',
    readMinutes: 13,
    notes: [
      'Match **time marker → tense**: *every day* = Simple Present; *now* = Continuous; *yesterday* = Simple Past; *tomorrow* = Future!',
      'NEVER mix tenses carelessly inside one story unless the timeline genuinely shifts!',
    ],
    introduction:
      '**Tense** works like a camera timestamp on a verb — telling the listener instantly whether an action happened **yesterday**, happens **regularly**, is happening **right now**, or will happen **tomorrow**.',
    definitions: [
      {term: 'Simple Tense', meaning: 'States habits/facts (`plays`), finished past events (`played`), or future plans (`will play`).'},
      {term: 'Continuous (Progressive)', meaning: 'Ongoing action using **`be + verb-ing`** (`is reading, was reading, will be reading`).'},
      {term: 'Perfect Tense', meaning: 'Completed action linked to a reference time using **`have/has/had + past participle`** (`has eaten, had left`).'},
    ],
    formulas: [
      {label: 'Tense Formation Blueprint', expression: 'Simple: V / V-ed / will V  |  Cont.: be + V-ing  |  Perf.: have/has/had + V₃', notes: 'Learn irregular `V₁–V₂–V₃` triples (`go–went–gone`, `write–wrote–written`, `eat–ate–eaten`).'},
    ],
    sections: [
      {
        heading: 'Stative Verbs Rarely Take "-ing"',
        paragraphs: [
          'Verbs of thought, feeling, and possession (**know, like, love, believe, want, own**) stay in **Simple** form: *"I **know** the answer"* (NOT *"I am knowing"*!).',
        ],
      },
      {
        heading: 'Correct vs Incorrect Examples',
        paragraphs: [
          'Correct: *"She **has written** the letter."* | Incorrect: *"She **has wrote** the letter."* Correct: *"He **went** home yesterday."* | Incorrect: *"He **has gone** home yesterday."* (Specific finished time `"yesterday"` demands Simple Past!)',
        ],
      },
    ],
    typesList: [
      {name: 'Simple Present / Past / Future', description: 'Habits, completed past, future.', example: 'writes / wrote / will write.'},
      {name: 'Continuous Aspect', description: 'Action in progress.', example: 'is / was / will be writing.'},
      {name: 'Perfect Aspect', description: 'Completed before point in time.', example: 'has / had written.'},
    ],
    characteristics: [
      'Always use **past participle (`V₃`)** after `has, have, had` (*has **spoken***, NOT *has spoke*).',
      'Specific past words (`yesterday, last week, in 2022`) require **Simple Past**.',
      'Consistency keeps narratives natural from start to finish.',
    ],
    advantages: [
      'Accurate tense control makes storytelling clear, chronological, and effortless to follow.',
    ],
    disadvantages: [
      'Using `V₂` instead of `V₃` after `have/has` is one of the highest-frequency English errors.',
    ],
    table: {
      title: 'Core Irregular Verb Triples (V₁ – V₂ – V₃)',
      headers: ['Base (V₁)', 'Simple Past (V₂)', 'Past Participle (V₃)'],
      rows: [
        ['go', 'went', 'gone'],
        ['eat', 'ate', 'eaten'],
        ['write', 'wrote', 'written'],
        ['break', 'broke', 'broken'],
        ['ring', 'rang', 'rung'],
      ],
    },
    diagram: {
      title: 'Sentence Timeline Map',
      ascii: '   [PAST: wrote / was writing] -----> [NOW: writes / is writing] -----> [FUTURE: will write]',
      description: 'Every verb form anchors the action precisely along the timeline.',
    },
    workedExamples: [
      {
        problem: 'Correct both tense errors: *"Yesterday Ada has saw her cousin while she walks home."*',
        steps: [
          '`Yesterday` requires Simple Past → **`saw`** (not `has saw`).',
          'Ongoing background action in past → **`was walking`** (not `walks`).',
        ],
        answer: '"Yesterday Ada saw her cousin while she was walking home."',
      },
    ],
    keyPoints: [
      'Specific past markers (`yesterday, ago, last night`) require Simple Past.',
      'Always pair `has/have/had` with past participle **`V₃`**.',
      'Keep stative verbs (`know, love, own`) out of `-ing` continuous form.',
      'Maintain consistent tense across narrative paragraphs.',
    ],
    topicSummary: 'Simple, continuous, and perfect tenses map actions accurately onto past, present, and future timelines.',
    practiceQuestions: [
      {question: 'Fill in the right tense: "Every morning, Bello ___ (sweep) the compound."', answer: 'sweeps (simple present habit).'},
      {question: 'Correct: "The bell has rang before we arrived."', answer: '"The bell had rung before we arrived." (past perfect + V₃).'},
      {question: 'Choose correctly: "I (understand / am understanding) the lesson now."', answer: 'understand (stative verb).'},
      {question: 'Change to Future Continuous: "They read in the library."', answer: '"They will be reading in the library."'},
      {question: 'Give V₂ and V₃ forms of: sing, swim, take, speak.', answer: 'sang/sung; swam/swum; took/taken; spoke/spoken.'},
      {question: 'Correct: "She has visited Kano last December."', answer: '"She visited Kano last December."'},
    ],
  },
  {
    id: 'jss1-english-t2-s2',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'english',
    order: 4,
    title: 'Active & Passive Voice Intro',
    summary: 'Transforming simple active sentences into passive voice cleanly using `be + past participle (V₃)` while keeping tense unchanged.',
    readMinutes: 12,
    notes: [
      '**Active**: Subject **does** the action (*"Ada baked **the cake**"*). **Passive**: Subject **receives** the action (*"**The cake** was baked by Ada"*).',
      'Passive **ALWAYS keeps the original tense** using **`be + V₃`**!',
    ],
    introduction:
      'In science reports (*"The beaker **was heated**"*), news headlines (*"Two suspects **were arrested**"*), and polite notices, the **action matters more than who did it**. That is why **passive voice** is essential across formal English!',
    definitions: [
      {term: 'Active Voice', meaning: 'Subject performs the action directly (`Subject → Verb → Object`).'},
      {term: 'Passive Voice', meaning: 'Original **object moves to subject spot**, followed by **`be + past participle (V₃)`** (+ optional `by agent`).'},
    ],
    formulas: [
      {label: 'Active → Passive Conversion Rule', expression: 'Object  +  [matching tense of BE]  +  V₃ (Past Participle)  +  (by Subject)', notes: 'Present: `is/are + V₃`  |  Past: `was/were + V₃`  |  Future: `will be + V₃`!'},
    ],
    sections: [
      {
        heading: 'Pronoun Shifts When Converting',
        paragraphs: [
          'Remember to flip object/subject pronouns: `I ↔ me`, `he ↔ him`, `she ↔ her`, `we ↔ us`, `they ↔ them`. E.g., *"He praised **me**"* → *"**I** was praised by **him**."*',
        ],
      },
      {
        heading: 'When Passive Is Impossible',
        paragraphs: [
          '**Intransitive verbs** (no direct object — *sleep, arrive, cry, laugh*) **cannot** form passive sentences!',
        ],
      },
    ],
    typesList: [
      {name: 'Simple Present Passive', description: 'am / is / are + V₃.', example: 'Rice is grown in Kebbi.'},
      {name: 'Simple Past Passive', description: 'was / were + V₃.', example: 'The glass was broken.'},
      {name: 'Simple Future Passive', description: 'will be + V₃.', example: 'Results will be released.'},
    ],
    characteristics: [
      'Singular/plural verb (`is/are`, `was/were`) matches the **new passive subject**!',
      'Drop `"by people / by someone"` when the doer is unknown or obvious.',
      'Use active voice mostly in lively stories; passive shines in **lab reports**.',
    ],
    advantages: [
      'Keeps scientific Methods objective and emphasises outcomes over actors.',
    ],
    disadvantages: [
      'Overusing passive makes everyday narrative writing stiff and wordy.',
    ],
    table: {
      title: 'Active vs Passive Transformation Matrix',
      headers: ['Tense', 'Active Example', 'Passive Equivalent'],
      rows: [
        ['Simple Present', 'Bola cleans the room.', 'The room is cleaned by Bola.'],
        ['Simple Past', 'Tunde kicked the ball.', 'The ball was kicked by Tunde.'],
        ['Simple Future', 'We will plant trees.', 'Trees will be planted by us.'],
      ],
    },
    diagram: {
      title: 'Swapping Subject & Object Into Passive',
      ascii: '  Active:   [The cat]  --->  chased  --->  [the mice].\n                \\                             /\n  Passive:  [The mice]  were chased  by  [the cat].',
      description: 'New subject "the mice" is plural, so `was` shifts cleanly to **`were`**!',
    },
    workedExamples: [
      {
        problem: 'Change to passive voice: *"The principal rewarded the best students."*',
        steps: [
          'Original object → new subject: **The best students** (plural).',
          'Original tense = Simple Past (`rewarded`) → plural past `be` = **`were`**.',
          'Add `V₃` + `by` agent → **`were rewarded by the principal`**.',
        ],
        answer: '"The best students were rewarded by the principal."',
      },
    ],
    keyPoints: [
      'Passive always follows **`be + V₃`**, keeping the original tense.',
      'Make `is/are/was/were` agree with the **new subject**.',
      'Flip pronouns (`he → by him`, `me → I`).',
      'Intransitive verbs have no passive form.',
    ],
    topicSummary: 'Active voice spotlights the doer; passive voice shifts focus to the receiver and powers objective science reports.',
    practiceQuestions: [
      {question: 'Change to passive: "The chef cooks jollof rice every Friday."', answer: '"Jollof rice is cooked by the chef every Friday."'},
      {question: 'Change to passive: "Someone stole my bicycle yesterday."', answer: '"My bicycle was stolen yesterday."'},
      {question: 'Change to active: "The window was smashed by the boy."', answer: '"The boy smashed the window."'},
      {question: 'Change to passive: "The teacher will mark our scripts."', answer: '"Our scripts will be marked by the teacher."'},
      {question: 'Why cannot "The baby slept peacefully" be changed into passive voice?', answer: '"Slept" is an intransitive verb with no direct object.'},
      {question: 'Change to passive: "She helped us."', answer: '"We were helped by her."'},
    ],
  },
  {
    id: 'jss1-english-t2-s3',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'english',
    order: 5,
    title: 'Direct & Indirect Speech Intro',
    summary: 'Reporting exact spoken words cleanly into indirect (reported) speech by shifting pronouns, back-shifting tenses, and updating time/place words.',
    readMinutes: 13,
    notes: [
      '**Direct speech** keeps exact quote marks (`“ ”`); **Indirect speech** drops quotes and usually adds **`that`**.',
      'When reporting verb is **past (`said / told`)**, **shift tenses ONE step backward** (`am → was`, `will → would`, `today → that day`)!',
    ],
    introduction:
      'Telling a friend exactly what the teacher announced requires switching between **direct quotes** (*Mr Okoro said, “I am happy today.”*) and **indirect reporting** (*Mr Okoro said **that he was happy that day.***).',
    definitions: [
      {term: 'Direct Speech', meaning: 'Exact original words enclosed inside **quotation marks**.'},
      {term: 'Indirect (Reported) Speech', meaning: 'Meaning retold in the reporter’s own words **without quotes**.'},
      {term: 'Tense Back-Shift', meaning: 'Moving present → past, `will → would`, `can → could`, past → past perfect when reporting verb is past.'},
    ],
    formulas: [
      {label: 'Classic Time & Place Shifts', expression: 'today → that day  |  tomorrow → the next day  |  yesterday → the previous day  |  now → then  |  here → there', notes: 'Also flip demonstratives: `this → that`, `these → those`!'},
    ],
    sections: [
      {
        heading: 'Universal Truth Exception!',
        paragraphs: [
          'Do **NOT back-shift** timeless scientific facts! Example: *She said, “Water boils at 100 °C.”* → *She said that **water boils** at 100 °C.*',
        ],
      },
      {
        heading: 'Reporting Commands & Questions',
        paragraphs: [
          '**Commands**: use `told/ordered + to + verb` (*“Sit down!”* → *He told us **to sit down**.*). **Yes/No questions**: use **`if / whether`** and normal statement word order (*He asked **if I was** ready.*).',
        ],
      },
    ],
    typesList: [
      {name: 'Statement', description: 'Use `said that` / `told me that`.', example: 'He said that he was tired.'},
      {name: 'Command / Request', description: 'Use `told/asked + to / not to`.', example: 'She asked me not to shout.'},
      {name: 'Question', description: 'Use `asked if/whether` or wh-word.', example: 'He asked where I lived.'},
    ],
    characteristics: [
      'Always remove quotation marks AND question marks inside indirect questions.',
      'Flip pronouns logically to match who is speaking and listening.',
      '`say` takes no person directly (*said to me*); `tell` takes a person (*told me* — never *told to me*!).',
    ],
    advantages: [
      'Enables smooth reporting inside essays, news summaries, and minutes.',
    ],
    disadvantages: [
      'Keeping `"yesterday"` or `"tomorrow"` unchanged breaks reported speech accuracy.',
    ],
    table: {
      title: 'Direct → Indirect Tense Back-Shift Table',
      headers: ['Direct Tense', 'Indirect Tense (after "said")'],
      rows: [
        ['Simple Present (play)', 'Simple Past (played)'],
        ['Present Cont. (am playing)', 'Past Cont. (was playing)'],
        ['Future (will / can / may)', 'would / could / might'],
        ['Simple Past (went)', 'Past Perfect (had gone)'],
      ],
    },
    diagram: {
      title: '4-Point Reported Speech Checklist',
      ascii: '  [Drop Quotes] -> [Flip Pronouns] -> [Back-Shift Tense] -> [Shift Time/Place!]',
      description: 'Run all four checks on every conversion to avoid missing sneaky words like `here` or `today`.',
    },
    workedExamples: [
      {
        problem: 'Report indirectly: *Ada said, “I will visit my aunt here tomorrow.”*',
        steps: [
          'Drop quotes, add `that`.',
          'Pronouns: `I → she`; `my → her`.',
          'Tense: `will → would`. Place/time: `here → there`; `tomorrow → the next day`.',
        ],
        answer: 'Ada said that she would visit her aunt there the next day.',
      },
    ],
    keyPoints: [
      'Remove quotation marks and use `said that` / `told + object`.',
      'Back-shift tense, pronouns, and time/place words together.',
      'Keep timeless facts in Simple Present.',
      'Use `if/whether` for yes/no questions and `to` for commands.',
    ],
    topicSummary: 'Systematic pronoun, tense, and time shifts convert exact quotations cleanly into fluent reported speech.',
    practiceQuestions: [
      {question: 'Convert to indirect speech: Bola said, “I am reading now.”', answer: 'Bola said that she was reading then.'},
      {question: 'Convert to indirect speech: The teacher said, “Open your books.”', answer: 'The teacher told us to open our books.'},
      {question: 'Convert to indirect speech: He asked me, “Do you like yam?”', answer: 'He asked me if (whether) I liked yam.'},
      {question: 'Convert to indirect speech: She said, “The Earth orbits the Sun.”', answer: 'She said that the Earth orbits the Sun. (universal truth stays present!)'},
      {question: 'Correct this error: "Tunde told to me that he came yesterday."', answer: '"Tunde told me that he had come the previous day."'},
      {question: 'Convert back to direct speech: Musa said that he would leave the following day.', answer: 'Musa said, “I will leave tomorrow.”'},
    ],
  },
  {
    id: 'jss1-english-t2-s4',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'english',
    order: 6,
    title: 'Spelling Rules & Common Errors',
    summary: 'Mastering `i before e`, silent letters, consonant doubling, dropping silent `-e`, `-y → -ies`, and confusing homophones.',
    readMinutes: 12,
    notes: [
      'Rule rhyme: **`i` before `e`, except after `c`** (`believe, thief` vs `receive, ceiling`)!',
      'Memorise **homophone traps**: **`their / there / they’re`**, **`to / too / two`**, **`loose / lose`**, **`principal / principle`**!',
    ],
    introduction:
      'Strong ideas still lose marks if essays suffer careless misspellings (*recieve, definately, loose the match*). Five reliable **spelling patterns** wipe out most English mistakes permanently!',
    definitions: [
      {term: 'Homophones', meaning: 'Words pronounced **identically** yet spelled differently with different meanings (`sea/see, write/right, hear/here`).'},
      {term: 'Silent Letter', meaning: 'Written letter **not pronounced** aloud (`k` in *knee*, `w` in *write*, `b` in *comb*, `l` in *calm*).'},
      {term: 'Prefix / Suffix', meaning: 'Letter group added **before** (`un-, dis-`) or **after** (`-ing, -ed, -ful, -ly`) a root word.'},
    ],
    formulas: [
      {label: 'Suffix Spelling Trio', expression: 'Drop silent -e before vowel suffix (make→making) | Consonant+y → -ies (baby→babies) | CVC double last letter (run→running)', notes: 'Vowel + `y` keeps `y`: `play → plays`, `boy → boys`!'},
    ],
    sections: [
      {
        heading: 'Top 8 Nigerian Student Misspellings Fixed',
        paragraphs: [
          '~~recieve~~ → **receive** | ~~seperate~~ → **separate** | ~~definately~~ → **definitely** | ~~occured~~ → **occurred** | ~~begining~~ → **beginning** | ~~tommorow~~ → **tomorrow** | ~~gratefull~~ → **grateful** (only one `l`!) | ~~writting~~ → **writing**!',
        ],
      },
    ],
    typesList: [
      {name: 'i before e', description: 'Except after c (or sound /eɪ/ as *neighbour*).', example: 'friend, field, ceiling.'},
      {name: 'Homophones', description: 'Same sound, distinct spelling/meaning.', example: 'their / there / they’re.'},
      {name: 'Double Consonants', description: 'Short vowel + single consonant + vowel suffix.', example: 'stop → stopped, big → bigger.'},
    ],
    characteristics: [
      'Suffix **`-ful`** ALWAYS drops the second `l` (`beautiful, careful, wonderful` — never `-full`).',
      'Watch **`loose`** (not tight, rhymes *goose*) vs **`lose`** (misplace/be defeated, rhymes *shoes*).',
      'Proofread backwards word-by-word once finished to spot typos cleanly.',
    ],
    advantages: [
      'Clean spelling preserves examiner focus directly on your strong ideas.',
    ],
    disadvantages: [
      'Spellcheckers are banned in exams — rule mastery must sit in your own memory.',
    ],
    table: {
      title: 'High-Frequency Homophone Fixes',
      headers: ['Word Pair', 'Meaning A', 'Meaning B'],
      rows: [
        ['their / there / they’re', 'belonging to them', 'place / "they are"'],
        ['lose / loose', 'misplace / be defeated', 'not tight / baggy'],
        ['quiet / quite', 'silent / peaceful', 'fairly / completely'],
        ['principal / principle', 'school head / main', 'moral rule / law'],
      ],
    },
    diagram: {
      title: 'Suffix Addition Decision Check (-ing / -ed)',
      ascii: '  Ends in silent -e?  --YES--> Drop -e ("write -> writing")\n  Ends in cons + y?   --YES--> Change y -> i ("try -> tried")\n  Short vowel + C?    --YES--> Double final C ("stop -> stopped")',
      description: 'Three tiny checks solve 80% of suffix spelling errors effortlessly.',
    },
    workedExamples: [
      {
        problem: 'Spot and fix **four spelling errors**: *"Tommorow my freind will definately recieve a prize."*',
        steps: [
          '`Tommorow` → **`Tomorrow`** (one `m`, two `r`s).',
          '`freind` → **`friend`** (`i` before `e`).',
          '`definately` → **`definitely`** (root *finite*).',
          '`recieve` → **`receive`** (`ei` after `c`).',
        ],
        answer: '"Tomorrow my friend will definitely receive a prize."',
      },
    ],
    keyPoints: [
      '`i` before `e`, except after `c` (`receive, ceiling`).',
      'Suffix `-ful` takes **one `l` only** (`helpful, grateful`).',
      'Separate `their / there / they’re` and `lose / loose` cleanly.',
      'Drop silent `-e` before `-ing`; change `consonant+y → -ies`.',
    ],
    topicSummary: 'Consistent suffix rules, silent-letter awareness, and homophone mastery eliminate costly exam spelling slips.',
    practiceQuestions: [
      {question: 'Choose correctly: "The team must not (loose / lose) this match."', answer: 'lose.'},
      {question: 'Fill in their, there, or they’re: "___ keeping ___ books over ___."', answer: 'They’re keeping their books over there.'},
      {question: 'Add -ing to: write, swim, play, study.', answer: 'writing, swimming, playing, studying.'},
      {question: 'Give the correct spellings of: seperate, begining, beautiful, recieve.', answer: 'separate, beginning, beautiful, receive.'},
      {question: 'Underline the silent letter in each: knife, comb, honest, write.', answer: 'k, b, h, w.'},
      {question: 'Choose correctly: "Please keep (quite / quiet) inside the library."', answer: 'quiet.'},
    ],
  },
  {
    id: 'jss1-english-t2-s5',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'english',
    order: 7,
    title: 'Comprehension: Main Idea & Facts',
    summary: 'Practising active reading, locating topic sentences, answering factual/inferential questions in own words, and guessing vocabulary from context.',
    readMinutes: 13,
    notes: [
      '**Read the QUESTIONS briefly first** before studying the passage — your eyes spot key clues instantly!',
      'Answer **in your own words** wherever possible instead of lifting giant lines blindly.',
    ],
    introduction:
      'Strong **comprehension** is detective reading: finding the **main idea** (what the whole passage is really about), extracting **exact facts**, and reading *between the lines* (**inference**) using context clues.',
    definitions: [
      {term: 'Main Idea', meaning: 'The single central message unifying an entire paragraph or passage.'},
      {term: 'Topic Sentence', meaning: 'Key sentence (usually **first** or **last**) stating a paragraph’s main point.'},
      {term: 'Literal / Factual Question', meaning: 'Answer stated **directly** in the text (*who, when, where, what*).'},
      {term: 'Inferential Question', meaning: 'Answer deduced logically from **clues** + common sense (*why, what mood, what next*).'},
    ],
    formulas: [
      {label: '3-Step Context Vocabulary Trick', expression: 'Read sentence around word → Spot + / − tone or contrast clue → Test synonym back in!', notes: 'Never leave a vocabulary replacement blank — test your guess inside the sentence grammatically.'},
    ],
    sections: [
      {
        heading: 'Short Model Comprehension Passage',
        paragraphs: [
          '*“Every Saturday morning, before the sun climbed above the neem trees, Chinedu swept the compound and watered his mother’s small vegetable patch. His neighbours often teased him for skipping early football, yet by September his glistening green spinach and red peppers fetched steady market money that paid for all his textbooks. Smiling proudly, Chinedu reminded them that patience waters every good harvest.”*',
        ],
      },
      {
        heading: 'Model Answered Questions',
        paragraphs: [
          '1) **Main idea?** Steady early effort and patience bring rewarding results. 2) **Why did neighbours tease him?** Because he missed early football games to tend his garden. 3) **Meaning of *“glistening”*?** Shining / fresh with moisture. 4) **What character trait does Chinedu show?** Diligence / patience / foresight.',
        ],
      },
    ],
    typesList: [
      {name: 'Skimming', description: 'Rapid read for overall main idea/gist.', example: 'First glance.'},
      {name: 'Scanning', description: 'Hunting for a specific date, name, or fact.', example: 'Finding "September".'},
      {name: 'Close Reading', description: 'Careful study for tone, cause, and inference.', example: 'Exam answers.'},
    ],
    characteristics: [
      'Match synonym word class (replace a **verb** with a **verb**, **noun** with a **noun**!).',
      'Watch pronoun references (*"they"* / *"it"* — trace back to the exact noun named earlier).',
      'Keep answers crisp, grammatical, and directly tied to the passage.',
    ],
    advantages: [
      'Sharp comprehension lifts scores across **every school subject**, including Maths word problems and Science.',
    ],
    disadvantages: [
      'Guessing from outside opinions instead of textual evidence loses comprehension marks.',
    ],
    table: {
      title: 'Literal vs Inferential Reading',
      headers: ['Question Type', 'Example Stem', 'Where Answer Lives'],
      rows: [
        ['Literal (Factual)', '"When did Chinedu water the plants?"', 'Printed right in the passage'],
        ['Inferential', '"What trait describes Chinedu?"', 'Deduced from his actions/words'],
        ['Vocabulary', '"Give another word for glistening."', 'Surrounding context clues'],
      ],
    },
    diagram: {
      title: 'Active Comprehension Workflow',
      ascii: '  [Preview Qs] -> [Skim for Main Idea] -> [Scan/Close-Read Clues] -> [Own-Words Answer]',
      description: 'Active reading beats blind re-reading every single time.',
    },
    workedExamples: [
      {
        problem: 'In the model passage above, replace the word **“steady”** in *"fetched steady market money"* with one single-word synonym matching the same part of speech.',
        steps: [
          '`steady` modifies noun *"market money"* → **adjective**.',
          'Context meaning: reliable, ongoing, regular income.',
          'Choose matching adjective: **`regular`** (or **`consistent`** / **`reliable`**).',
        ],
        answer: 'regular (or consistent / reliable).',
      },
    ],
    keyPoints: [
      'Scan questions briefly before deep reading.',
      'Separate direct facts (literal) from deduced clues (inferential).',
      'Always match part of speech when substituting context synonyms.',
      'Anchor every answer in evidence inside the passage itself.',
    ],
    topicSummary: 'Skimming, scanning, context clues, and own-word answers turn any unseen passage into reliable comprehension marks.',
    practiceQuestions: [
      {question: 'State the difference between skimming and scanning.', answer: 'Skimming reads quickly for the overall main idea; scanning searches specifically for a target fact, name, or number.'},
      {question: 'In the Chinedu passage, what season/month did his garden reward him?', answer: 'September.'},
      {question: 'What did Chinedu buy with the money earned from his vegetables?', answer: 'All of his school textbooks.'},
      {question: 'Why must a synonym replacement share the same part of speech as the original word?', answer: 'So that when substituted directly into the passage sentence, the sentence stays grammatically sound.'},
      {question: 'Identify the main idea of: "Regular brushing removes plaque, prevents painful cavities, and keeps gums healthy."', answer: 'Brushing regularly maintains healthy teeth and gums.'},
      {question: 'Give one word describing a question whose answer is implied rather than printed word-for-word.', answer: 'An inferential question.'},
    ],
  },
  {
    id: 'jss1-english-t2-s6',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'english',
    order: 8,
    title: 'Informal Letter Writing',
    summary: 'Structuring warm friendly letters to parents, siblings, or pen friends with exact address/date format, salutation, body paragraphs, and subscription.',
    readMinutes: 13,
    notes: [
      'An **informal letter** has **ONE address ONLY** (writer’s address at top right) — **NO recipient address**!',
      'Close warmly with **“Yours sincerely,”** (or *“Your loving son/friend,”*) + **first name ONLY** (NO surname, NO signature!).',
    ],
    introduction:
      'Writing to a cousin in Kano, thanking an aunt for school fees, or telling a friend about sports day calls for an **informal (friendly) letter** — warm, relaxed, chatty, yet neatly formatted!',
    definitions: [
      {term: 'Informal Letter', meaning: 'Personal letter written to family members, close friends, or classmates in a friendly conversational tone.'},
      {term: 'Salutation', meaning: 'Warm opening greeting on the left margin (`Dear Tunde,`, `Dear Mummy,`).'},
      {term: 'Subscription', meaning: 'Closing sign-off at bottom right followed by a comma and **first name only** (`Yours sincerely, / Chidi.`).'},
    ],
    formulas: [
      {label: '5-Part Informal Letter Layout', expression: '1. Writer’s Address + Date (top right)  →  2. Salutation  →  3. Greeting + Purpose  →  4. Body (2–3 paras)  →  5. Subscription + First Name', notes: 'Contractions (`I’m, can’t, won’t`) ARE welcomed warmly inside informal letters!'},
    ],
    sections: [
      {
        heading: 'Full Model Informal Letter (Short Standard)',
        paragraphs: [
          '*Government Secondary School, / P.M.B. 104, / Ibadan. / 14th February, 2026.* *(top right)*\n\n*Dear Bola,*\n*How are you and everyone at home? I hope your new term is going smoothly. I am writing to tell you all about our exciting Inter-House Sports Day held last Friday.*\n\n*Blue House won the relay race after a thrilling finish, and I came second in the 100-metre sprint! Everyone cheered loudly as we waved our flags. Afterwards, our parents shared cold zobo drinks and snacks.*\n\n*Please send my regards to Auntie and your brother. Write back soon!*\n\n*Your friend, / Ada.*',
        ],
      },
    ],
    typesList: [
      {name: 'Top-Right Block', description: 'Writer’s address + full date.', example: 'No street skipped; end lines w/ comma, city w/ full stop.'},
      {name: 'Body Paragraphs', description: 'Intro (greetings) → Main news → Closing wishes.', example: '1 clear idea per paragraph.'},
      {name: 'Warm Sign-Off', description: 'No surname, no signature!', example: 'Yours sincerely, / Kemi.'},
    ],
    characteristics: [
      'Date format: **`14th February, 2026.`** (never `14/02/26`).',
      'Relaxed warm vocabulary is encouraged — **still zero slang/texting** (*"u, lol, btw"* ❌)!',
      'Check **paragraph indentation/spacing** clearly for top Organisation marks.',
    ],
    advantages: [
      'Easy to score high marks when format, warmth, and grammar combine cleanly.',
    ],
    disadvantages: [
      'Adding a second address or writing `"Yours faithfully"` + surname loses format marks immediately!',
    ],
    table: {
      title: 'Informal vs Formal Letter Key Differences',
      headers: ['Feature', 'Informal (Friendly)', 'Formal (Official)'],
      rows: [
        ['Number of Addresses', 'ONE (writer only)', 'TWO (writer + recipient)'],
        ['Title Needed?', 'NO', 'YES (underlined/caps)'],
        ['Contractions (don’t, I’m)', 'Allowed', 'Avoid!'],
        ['Closing & Name', 'Yours sincerely, / First name', 'Yours faithfully, / Signature + Full name'],
      ],
    },
    diagram: {
      title: 'Visual Layout of an Informal Letter',
      ascii: '                        [Writer Address]\n                        [Full Date]\n  Dear Friend,\n      [Greeting + Reason]\n      [Main News Paragraph(s)]\n      [Closing Wishes]\n                        Yours sincerely,\n                        FirstName.',
      description: 'Top-right address and bottom-right subscription frame clean indented left paragraphs.',
    },
    workedExamples: [
      {
        problem: 'Spot **three format errors** in an informal letter closing: *“Yours faithfully, / Chinedu Okonkwo / 14/02/26”*.',
        steps: [
          '`Yours faithfully` belongs in **formal** letters → change to **`Yours sincerely,`** (or `Your friend,`).',
          'Full surname `Okonkwo` excluded → keep **first name only (`Chinedu.`)**.',
          'Numeric date `14/02/26` → write in full **`14th February, 2026.`** at top right.',
        ],
        answer: 'Use "Yours sincerely," + "Chinedu." and full written date under top-right address.',
      },
    ],
    keyPoints: [
      'Include ONE address only (writer’s, top right) plus full written date.',
      'Start with `Dear [First Name],` and end with `Yours sincerely, / [First Name]`.',
      'Never use `"Yours faithfully"` or SMS slang (`u`, `gr8`) inside exams.',
      'Separate greeting, main details, and closing wishes into clean paragraphs.',
    ],
    topicSummary: 'Warm tone, clean one-address layout, and proper salutation/sign-off earn distinction marks in informal letters.',
    practiceQuestions: [
      {question: 'How many addresses appear in an informal letter and where is it placed?', answer: 'One address only — the writer’s address placed at the top right corner.'},
      {question: 'Write the exact date 5/11/2026 in proper Nigerian letter-writing format.', answer: '5th November, 2026.'},
      {question: 'Give two suitable complimentary closes for a letter written to your mother.', answer: 'Your loving daughter/son, (or Yours affectionately,) followed by your first name only.'},
      {question: 'Why should SMS abbreviations like "u", "pls", and "btw" never appear in friendly exam letters?', answer: 'Although friendly, exam letters still assess Standard English spelling and grammar.'},
      {question: 'Name the three main sections inside the body of a good informal letter.', answer: 'Opening greeting/purpose, main detailed news (1–2 paragraphs), and closing wishes/regards.'},
      {question: 'State the punctuation mark placed right after "Dear Amina" and after "Yours sincerely".', answer: 'A comma (,) after both.'},
    ],
  },
  {
    id: 'jss1-english-t2-s7',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'english',
    order: 9,
    title: 'Descriptive Essay: My School',
    summary: 'Planning vivid sensory paragraphs using precise adjectives, spatial order, clear introduction/body/conclusion, and full model essay example.',
    readMinutes: 13,
    notes: [
      'A **descriptive essay** paints a **picture with words** using the **five senses** (sight, sound, smell, touch, atmosphere)!',
      'Organise **spatially** (from the main gate → classrooms/labs → library/field) so readers walk through your school effortlessly.',
    ],
    introduction:
      'Instead of writing *"My school is nice and big,"* strong writers show readers **shining white walls, mango-tree shade, ringing morning bells, and cheering science labs**. Descriptive writing turns ordinary scenes into vivid photographs!',
    definitions: [
      {term: 'Descriptive Essay', meaning: 'Writing that vividly portrays a person, place, object, or scene using concrete sensory details.'},
      {term: 'Sensory Details', meaning: 'Images appealing to **sight, sound, smell, taste, and touch**.'},
      {term: 'Spatial Order', meaning: 'Arranging details smoothly by **physical location** (outside→inside, gate→compound→back field).'},
    ],
    formulas: [
      {label: '4-Paragraph Descriptive Plan ("My School")', expression: 'P1: Intro (Name, Location, Pride) → P2: Buildings & Gate → P3: Facilities & Teachers → P4: Conclusion (Why Proud)', notes: 'Always brainstorm **5–6 vivid adjectives** before starting your first line!'},
    ],
    sections: [
      {
        heading: 'Short Model Essay: My School',
        paragraphs: [
          '*Bright Future Secondary School stands proudly along Ahmadu Bello Way, surrounded by towering flame trees and a neatly painted cream gate. Stepping onto the wide interlocked compound each morning feels welcoming and calm, as golden sunlight dances over trimmed hibiscus hedges.*\n\n*At the heart of the campus sit two airy storey buildings housing spacious classrooms, a well-stocked library smelling gently of fresh paper, and gleaming science laboratories lined with glass apparatus. At midday, lively laughter echoes across the grassy football pitch while dedicated teachers guide curious students patiently.*\n\n*More than bricks and chalkboards, my school instils discipline, kindness, and academic excellence. Every day spent inside its bright halls prepares me boldly for a successful future.*',
        ],
      },
    ],
    typesList: [
      {name: 'Sight Details', description: 'Colours, shapes, size.', example: 'cream gate, towering flame trees.'},
      {name: 'Sound Details', description: 'Voices, bells, echoes.', example: 'cheerful laughter, morning bell.'},
      {name: 'Touch / Smell', description: 'Textures, breeze, aromas.', example: 'cool breezy halls, fresh library paper.'},
    ],
    characteristics: [
      'Use **Simple Present tense** consistently for describing a standing place.',
      'Prefer exact concrete nouns (*hibiscus hedges, science lab*) over vague words (*nice things, stuff*).',
      'End with a memorable personal impression tying back to the opening.',
    ],
    advantages: [
      'Sensory imagery and logical spatial flow earn high marks in Expression and Content.',
    ],
    disadvantages: [
      'Listing bare facts (*"There are 10 rooms. There is a bell."*) sounds robotic and boring.',
    ],
    table: {
      title: 'Upgrading Weak Sentences Into Vivid Description',
      headers: ['Weak (Telling)', 'Vivid (Showing)'],
      rows: [
        ['"My school has many trees."', '"Shady neem and flame trees arch gracefully over the walkway."'],
        ['"The library is good."', '"Rows of colourful encyclopaedias fill the quiet, airy library."'],
        ['"Students are happy."', '"Cheerful chatter rings across the sunlit courtyard at break."'],
      ],
    },
    diagram: {
      title: 'Spatial Walkthrough Essay Map',
      ascii: '  [Main Gate & Trees] ---> [Classrooms & Labs] ---> [Library & Field] ---> [Pride/Closing]',
      description: 'Guiding readers physically across the campus creates smooth effortless transitions.',
    },
    workedExamples: [
      {
        problem: 'Upgrade *"The classroom is big and clean"* into one vivid descriptive sentence appealing to **two senses**.',
        steps: [
          'Replace *"big"* with concrete size/light detail (*spacious, sunlit*).',
          'Add **sight + touch/smell** (*gleaming tiled floor, cool breeze drifting through wide louvre windows*).',
        ],
        answer: '"The spacious, sunlit classroom sparkles with freshly mopped floors as a cool breeze drifts gently through wide louvre windows."',
      },
    ],
    keyPoints: [
      'Show with sensory words instead of flatly telling *"good / nice"*.',
      'Organise descriptions spatially (gate → classrooms → field).',
      'Keep tense consistently in Simple Present for standing places.',
      'Open warmly with name/location and close with personal pride.',
    ],
    topicSummary: 'Vivid sensory details, varied adjectives, and spatial paragraphing paint unforgettable descriptive essays.',
    practiceQuestions: [
      {question: 'Name the five senses writers appeal to in descriptive essays.', answer: 'Sight, sound, smell, taste, and touch.'},
      {question: 'Which tense is best for describing your school campus right now?', answer: 'Simple Present tense.'},
      {question: 'Upgrade this flat sentence using vivid imagery: "The morning assembly was loud."', answer: '"Voices rose eagerly in crisp unison as students sang the anthem beneath the bright morning sun."'},
      {question: 'Explain what "spatial order" means inside a descriptive essay.', answer: 'Organising details smoothly according to physical location (e.g., from entrance gate inward to back field).'},
      {question: 'List four strong adjectives to replace the overworked word "nice".', answer: 'welcoming, spotless, vibrant, spacious, serene, gleaming.'},
      {question: 'Draft a crisp 2-sentence opening introducing a school name and setting.', answer: 'E.g., "Greenfield College sits peacefully beside the eastern ridge, shaded by tall mango trees. From its bright blue gate to its buzzing labs, every corner inspires learning."'},
    ],
  },
];
