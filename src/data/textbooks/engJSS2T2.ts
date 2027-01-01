import type {LessonTopic} from '../../types';

export const ENG_JSS2_T2_TOPICS: LessonTopic[] = [
  {
    id: 'jss2-english-t2-s1',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'english',
    order: 1,
    title: 'Active & Passive Voice (All Tenses)',
    summary: 'Converting active sentences into passive across simple, continuous, perfect, and modal tenses without shifting tense.',
    readMinutes: 12,
    notes: [
      '**Active**: subject **DOES** the action (*Ada baked the cake*).',
      '**Passive**: subject **RECEIVES** the action (**BE [matching tense] + Past Participle V3**): *The cake **was baked** by Ada*.',
      'Rule #1: **NEVER change the tense** when switching voice — only change the verb form!',
    ],
    introduction:
      'News headlines, science lab reports, and formal letters love the **passive voice** because it focuses on *what happened* rather than *who did it*: *"A new library **was opened** yesterday!"*',
    definitions: [
      {term: 'Active Voice', meaning: 'Sentence structure where the **doer (agent)** stands as the subject.'},
      {term: 'Passive Voice', meaning: 'Structure shifting the **receiver (object)** to subject position using **be + V3**.'},
      {term: 'Agent', meaning: 'The doer introduced by **"by"** in passive sentences (optional when unknown/obvious).'},
    ],
    formulas: [
      {label: 'Universal Passive Formula', expression: 'Object -> New Subject  +  be (same tense!)  +  V3 (past participle)  +  [by Agent]', notes: 'Only **transitive verbs** (with objects) convert to passive!'},
    ],
    sections: [
      {
        heading: 'Watch "Being" and "Been" in Continuous & Perfect Tenses',
        paragraphs: [
          'Continuous tenses add **being** (*is writing → **is being written***). Perfect tenses add **been** (*has written → **has been written***). Modal verbs add **be** (*must obey → **must be obeyed***).',
        ],
      },
      {
        heading: 'Pronoun Case Flip!',
        paragraphs: [
          'Subject pronouns switch to object form after **by** (*I → me, he → him, she → her, we → us, they → them*), and object pronouns flip back to subject form when moved forward!',
        ],
      },
    ],
    typesList: [
      {name: 'Simple Present / Past', description: 'is/are + V3  |  was/were + V3.', example: 'Rice is grown in Kebbi. / The thief was caught.'},
      {name: 'Continuous Passive', description: 'is/was + **being** + V3.', example: 'The road is being repaired.'},
      {name: 'Perfect Passive', description: 'has/have/had + **been** + V3.', example: 'The bill has been paid.'},
      {name: 'Modal / Future Passive', description: 'will/can/must + **be** + V3.', example: 'The hall will be swept.'},
    ],
    characteristics: [
      'Preserves the **exact original tense**.',
      'Always uses **V3 (past participle)** — *written, broken, eaten, taken*.',
      'Matches the **new subject** in singular/plural (*The boys **were** praised*).',
    ],
    advantages: [
      'Gives objective, formal tone to science procedures (*The mixture was heated*) and news reports.',
    ],
    disadvantages: [
      'Overusing passive makes stories feel stiff and wordy.',
    ],
    table: {
      title: 'Active to Passive Across All Core Tenses',
      headers: ['Tense', 'Active Example', 'Passive Form'],
      rows: [
        ['Simple Present', 'She sweeps the floor.', 'The floor is swept by her.'],
        ['Simple Past', 'He broke the jug.', 'The jug was broken by him.'],
        ['Present Continuous', 'They are painting the wall.', 'The wall is being painted by them.'],
        ['Present Perfect', 'Ada has typed the report.', 'The report has been typed by Ada.'],
        ['Simple Future', 'We will plant trees.', 'Trees will be planted by us.'],
        ['Modal (must)', 'Students must obey rules.', 'Rules must be obeyed by students.'],
      ],
    },
    diagram: {
      title: 'Cross-Swap Active -> Passive',
      ascii:
        '   ACTIVE:   [ The wind ]   [ damaged ]   [ the roofs ]\n' +
        '                   \\            |             /\n' +
        '                    \\       (be + V3)        /\n' +
        '                     v          v           v\n' +
        '   PASSIVE:  [ The roofs ] [ were damaged ] [ by the wind ]',
      description: 'Swap diagram transferring object to subject, changing verb to plural past passive "were damaged", and attaching agent via "by".',
    },
    workedExamples: [
      {
        problem: 'Change to passive: "The mechanics are repairing our school bus."',
        steps: [
          'Object "our school bus" becomes singular new subject.',
          'Tense is Present Continuous → use "is being" + V3 ("repaired").',
          'Add agent: "by the mechanics".',
        ],
        answer: 'Our school bus **is being repaired** by the mechanics.',
      },
    ],
    keyPoints: [
      'Passive = **be (matching tense) + V3**.',
      'Continuous adds **being**; Perfect adds **been**; Modals/will add **be**.',
      'Flip pronouns (*she ↔ her, they ↔ them*).',
      'Check **singular/plural agreement** with the **new subject**!',
    ],
    topicSummary: 'Active-to-passive conversion promotes the direct object to subject position while keeping the exact tense via be + V3 (adding being for continuous, been for perfect, and be for modals).',
    practiceQuestions: [
      {question: 'Change to passive: "The chef cooks jollof rice."', answer: 'Jollof rice is cooked by the chef.'},
      {question: 'Change to passive: "They cancelled the match."', answer: 'The match was cancelled by them.'},
      {question: 'Change to passive: "Someone has stolen my bag."', answer: 'My bag has been stolen.'},
      {question: 'Change to passive: "She is reading the letter."', answer: 'The letter is being read by her.'},
      {question: 'Change to active: "The prize will be won by Tolu."', answer: 'Tolu will win the prize.'},
      {question: 'Why must "The mangoes" take "were" in: "The mangoes ___ eaten by the boys"?', answer: 'Because the new passive subject "The mangoes" is plural.'},
    ],
  },
  {
    id: 'jss2-english-t2-s2',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'english',
    order: 2,
    title: 'Direct & Reported Speech Mastery',
    summary: 'Backshifting tenses, changing pronouns and time/place words (today -> that day, here -> there), and reporting questions and commands cleanly.',
    readMinutes: 13,
    notes: [
      '**Direct speech** quotes exact words inside **inverted commas (" ")**.',
      '**Reported (indirect) speech** drops quotes and **backshifts tenses ONE step back** when the reporting verb is **past** (*said, asked, told*).',
      'Change **pronouns**, **time** (*today → that day, yesterday → the day before*), and **place** (*here → there, this → that*).',
    ],
    introduction:
      'Reporting what the principal announced at assembly, quoting a witness in a news story, or retelling dialogue inside a narrative requires flawless **direct-to-reported speech** switching!',
    definitions: [
      {term: 'Direct Speech', meaning: 'Speaker’s **exact words** enclosed inside **quotation marks (" ")**.'},
      {term: 'Reported (Indirect) Speech', meaning: 'Conveying the speaker’s **meaning** without quotation marks, adjusting tense/pronouns/time.'},
      {term: 'Tense Backshift', meaning: 'Moving present → past, past → past perfect, *will → would*, *can → could* after past reporting verbs.'},
    ],
    formulas: [
      {label: 'Reported Question Word Order', expression: 'Direct: "Where do you live?"  ->  Indirect: He asked where I lived. (NO do/did, NO ?)', notes: 'Yes/No questions use **if / whether**!'},
    ],
    sections: [
      {
        heading: 'Reporting Commands & Polite Requests',
        paragraphs: [
          'Use **told / ordered / asked + object + TO-infinitive**: *"Sit down!"* → *The teacher ordered us **to sit down**.* Negative command: *"Don’t run!"* → *She warned us **not to run**.*',
        ],
      },
      {
        heading: 'When You Do NOT Backshift Tense',
        paragraphs: [
          'Keep present tense for **universal truths / scientific facts** (*The teacher said that the Earth **orbits** the Sun*) or when the reporting verb is present (*She **says** she **is** ready*).',
        ],
      },
    ],
    typesList: [
      {name: 'Statements', description: 'Use reporting verb + (that).', example: 'He said (that) he was tired.'},
      {name: 'Yes/No & Wh- Questions', description: 'Use asked + if/whether or wh- word; statement order!', example: 'She asked if I liked music.'},
      {name: 'Commands / Requests', description: 'Use told/asked + obj + (not) to + verb.', example: 'He asked me to help him.'},
    ],
    characteristics: [
      'Never put a **question mark (?)** at the end of a reported question.',
      'Change *tomorrow → the next day / the following day*.',
      'Change *now → then*; *ago → before*; *these → those*.',
    ],
    advantages: [
      'Keeps summaries, witness reports, and news stories concise and grammatically consistent.',
    ],
    disadvantages: [
      'Forgetting to change *tomorrow* or keeping question inversion (*asked where did I go*) costs full marks.',
    ],
    table: {
      title: 'Tense & Time Backshift Chart',
      headers: ['Direct Speech', 'Reported Speech (after "said")'],
      rows: [
        ['Simple Present (*go*)', 'Simple Past (*went*)'],
        ['Present Continuous (*am reading*)', 'Past Continuous (*was reading*)'],
        ['Simple Past (*saw*)', 'Past Perfect (*had seen*)'],
        ['will / can / may', 'would / could / might'],
        ['today / tomorrow / yesterday', 'that day / the next day / the previous day'],
        ['here / this / now', 'there / that / then'],
      ],
    },
    diagram: {
      title: 'Four-Point Shift Checklist',
      ascii:
        '   Direct:    Ada said,  " I  will  finish  this  tomorrow . "\n' +
        '                          |    |             |       |\n' +
        '   Reported:  Ada said  she  would  finish  that  the next day.\n' +
        '             (1. Drop "") (2. Pronoun) (3. Tense) (4. Demonstrative/Time)',
      description: 'Vertical alignment mapping pronoun, modal tense, demonstrative, and time shifts from direct to reported speech.',
    },
    workedExamples: [
      {
        problem: 'Change to reported speech: "Have you seen my notebook?" Bola asked Tunde.',
        steps: [
          'Yes/No question → use "asked Tunde if/whether".',
          'Backshift "Have you seen" → "he had seen"; "my" → "her".',
          'Statement word order, full stop (no ?).',
        ],
        answer: 'Bola asked Tunde **if he had seen her notebook**.',
      },
    ],
    keyPoints: [
      'Drop quotes and apply **4 shifts**: **pronoun, tense, place/demonstrative, time**.',
      'Reported questions use **statement word order** and end with a **full stop**.',
      'Commands use **(not) to + base verb**.',
      'Keep present tense for **universal truths** and **present reporting verbs**.',
    ],
    topicSummary: 'Reported speech converts direct quotes into indirect statements, questions, and commands by adjusting pronouns, tense (backshift), demonstratives, and time expressions cleanly.',
    practiceQuestions: [
      {question: 'Report: "I am studying now," Musa said.', answer: 'Musa said that he was studying then.'},
      {question: 'Report: "We visited Abuja last week," they told us.', answer: 'They told us that they had visited Abuja the previous week.'},
      {question: 'Report: "Close the window," the prefect ordered the boy.', answer: 'The prefect ordered the boy to close the window.'},
      {question: 'Report: "Where are you going?" Mum asked Ada.', answer: 'Mum asked Ada where she was going.'},
      {question: 'Report: "Don’t touch that wire!" the electrician warned.', answer: 'The electrician warned us not to touch that wire.'},
      {question: 'Report: "Water boils at 100 °C," the teacher explained.', answer: 'The teacher explained that water boils at 100 °C (universal truth — no backshift).'},
    ],
  },
  {
    id: 'jss2-english-t2-s3',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'english',
    order: 3,
    title: 'Complex Concord Rules',
    summary: 'Mastering tricky subject-verb agreement: "as well as", "neither…nor", "a number of vs the number of", collective nouns, measurements, and intervening phrases.',
    readMinutes: 12,
    notes: [
      '**Intervening phrases** (*along with, as well as, together with, including*) do **NOT** make a singular subject plural!',
      '**Either…or / Neither…nor** → verb agrees with the **NEARER subject**.',
      '**A number of** + plural noun → **PLURAL verb**; **The number of** + plural noun → **SINGULAR verb**.',
    ],
    introduction:
      'Almost every Nigerian exam throws tricky subject-verb traps at students: *"The principal, together with the teachers, **is** (NOT are!) arriving."* Once you spot these 6 golden concord rules, you will never fall into the trap again!',
    definitions: [
      {term: 'Concord', meaning: 'Grammatical **agreement in number and person** between a subject and its finite verb.'},
      {term: 'Rule of Proximity', meaning: 'Matching the verb to the **closest noun** in *either…or / neither…nor* constructions.'},
    ],
    formulas: [
      {label: 'Classic Concord Contrasts', expression: 'A number of boys ARE  |  The number of boys IS', notes: 'Also: **Time, money & distance as one total** take a **singular verb** (*Ten kilometres **is** far*).'},
    ],
    sections: [
      {
        heading: 'Nouns That Look Plural Yet Are Singular!',
        paragraphs: [
          'Subject names and illnesses ending in **-s** take **singular verbs**: *Mathematics **is** fun; Physics **requires** practice; Measles **is** contagious; The news **is** encouraging.* Similarly, **furniture, luggage, equipment, advice, information** are **uncountable** (never add `-s`, always singular verb!).',
        ],
      },
      {
        heading: 'Paired Items vs "A pair of"',
        paragraphs: [
          '*My scissors **are** blunt* (plural), BUT ***A pair of** scissors **is** on the table* (singular — head noun is *pair*!).',
        ],
      },
    ],
    typesList: [
      {name: 'With/As well as', description: 'Match the **FIRST** subject only.', example: 'The goat, as well as the hens, **is** hungry.'},
      {name: 'Either…or / Neither…nor', description: 'Match the **NEAREST** subject.', example: 'Neither the boy nor his friends **were** late.'},
      {name: 'One of the + plural noun', description: 'Always **SINGULAR** verb!', example: 'One of the books **is** torn.'},
    ],
    characteristics: [
      'Cross out phrases inside commas to see the **true subject** instantly.',
      '**More than one + singular noun** takes a **singular verb** (*More than one girl **has** passed*).',
      '**Each / Every / Neither / Everyone** always take **singular verbs**.',
    ],
    advantages: [
      'Eliminates the #1 grammatical error in BECE/WAEC essays and objective tests.',
    ],
    disadvantages: [
      'Letting a plural noun right beside the verb trick you produces instant concord errors.',
    ],
    table: {
      title: 'Six High-Yield Concord Rules',
      headers: ['Pattern', 'Verb Form', 'Correct Example'],
      rows: [
        ['X as well as Y', 'Match X', 'The coach, as well as the players, **is** here.'],
        ['Neither X nor Y', 'Match Y (nearest)', 'Neither Ada nor her sisters **are** coming.'],
        ['One of the [plural]', 'Singular', 'One of the eggs **is** cracked.'],
        ['The number of [plural]', 'Singular', 'The number of voters **is** rising.'],
        ['A number of [plural]', 'Plural', 'A number of pupils **were** absent.'],
        ['Money/Distance total', 'Singular', 'Five thousand naira **is** enough.'],
      ],
    },
    diagram: {
      title: 'Cross-Out Trick for Intervening Phrases',
      ascii:
        '   [ The box ]  (of ripe oranges and lemons)  [ IS ]  heavy.\n' +
        '     Singular       ignore while checking!     Singular ✓',
      description: 'Visual bracket trick hiding distracting prepositional words so singular subject matches singular verb.',
    },
    workedExamples: [
      {
        problem: 'Choose the right verb: "Neither the teachers nor the headmaster (was/were) informed."',
        steps: [
          'With "neither…nor", match the subject closest to the verb.',
          'Closest subject is "the headmaster" (singular) → use "was".',
        ],
        answer: '**was** informed.',
      },
    ],
    keyPoints: [
      'Ignore phrases like **as well as / along with / together with**.',
      '**Either/or, neither/nor** → match **nearest subject**.',
      '**A number of → plural**; **The number of → singular**.',
      '**Mathematics, news, measles, furniture, advice** → **singular**.',
    ],
    topicSummary: 'Complex concord demands spotting the true grammatical head noun — ignoring intervening phrases, matching nearest nouns in or/nor pairs, and treating totals and uncountable nouns as singular.',
    practiceQuestions: [
      {question: 'Choose: "The teacher, together with her pupils, (is/are) marching."', answer: 'is.'},
      {question: 'Choose: "One of the stolen phones (has/have) been recovered."', answer: 'has.'},
      {question: 'Choose: "The number of applicants (was/were) sixty."', answer: 'was.'},
      {question: 'Choose: "A number of trees (was/were) felled by the storm."', answer: 'were.'},
      {question: 'Choose: "Ten thousand naira (is/are) too much for that pen."', answer: 'is.'},
      {question: 'Choose: "Neither the driver nor the passengers (was/were) hurt."', answer: 'were.'},
    ],
  },
  {
    id: 'jss2-english-t2-s4',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'english',
    order: 4,
    title: 'Word Building: Prefixes & Suffixes',
    summary: 'Expanding vocabulary using root words, negative/meaning prefixes (un-, dis-, mis-, pre-, re-), and class-changing suffixes (-ness, -ment, -ful, -ly, -tion).',
    readMinutes: 11,
    notes: [
      '**Prefix**: attached to the **START** of a root word — changes **meaning** (often makes **antonyms**: *happy → **un**happy*).',
      '**Suffix**: attached to the **END** of a root word — usually changes **part of speech** (*happy [adj] → happi**ness** [noun]*).',
      'Watch spelling changes when adding suffixes: drop silent **-e** (*move → movable*), switch **-y → -i** (*happy → happily*).',
    ],
    introduction:
      'Stuck on a huge unfamiliar word during comprehension? Crack it apart like Lego bricks! **Un-believe-able** = *not + believe + able to be*! **Prefixes and suffixes** instantly multiply your vocabulary by thousands.',
    definitions: [
      {term: 'Root (Base) Word', meaning: 'Core word carrying basic meaning before adding affixes (e.g. **kind, govern, act**).'},
      {term: 'Prefix', meaning: 'Affix added **before** the root (*un-, dis-, im-, il-, ir-, re-, mis-*).'},
      {term: 'Suffix', meaning: 'Affix added **after** the root (*-ness, -tion, -able, -less, -ly, -ify*).'},
    ],
    formulas: [
      {label: 'Word Equation', expression: 'Prefix (meaning)  +  Root  +  Suffix (word class)  =  New Word', notes: 'Example: **dis-** + **agree** + **-ment** = **disagreement** (noun)!'},
    ],
    sections: [
      {
        heading: 'Choosing the Right Negative Prefix',
        paragraphs: [
          'Use **im-** before **m/p** (*impossible, immature*); **il-** before **l** (*illegal, illiterate*); **ir-** before **r** (*irregular, irresponsible*). Use **un- / dis- / in-** on most other adjectives (*unfair, dishonest, incorrect*).',
        ],
      },
      {
        heading: 'Suffix Spelling Checkpoints',
        paragraphs: [
          'When adding **-ly** to adjectives ending in **-l**, keep **BOTH l’s** (*careful → careful**ly***). When changing **-y** after a consonant, swap **y → i** (*beauty → beaut**i**ful*, *heavy → heav**i**ly*).',
        ],
      },
    ],
    typesList: [
      {name: 'Meaning Prefixes', description: 're- (again), pre- (before), mis- (wrongly), sub- (under).', example: 'rewrite, preview, misunderstand, subway.'},
      {name: 'Noun Suffixes', description: '-ness, -ment, -tion, -ity, -er.', example: 'kindness, government, education, teacher.'},
      {name: 'Adjective & Adverb Suffixes', description: '-ful, -less, -able, -ous; -ly.', example: 'helpful, careless, dangerous, quickly.'},
    ],
    characteristics: [
      'Prefixes usually **keep** the same word class while changing meaning.',
      'Suffixes usually **convert** the word class (verb → noun, noun → adjective).',
      'Always double-check **double letters** (*dis + satisfy = **dissatisfy***!).',
    ],
    advantages: [
      'Decodes unseen comprehension vocabulary and improves spelling accuracy dramatically.',
    ],
    disadvantages: [
      'Guessing wrong negative prefixes (*"unlegal"* instead of *illegal*) loses spelling/vocab marks.',
    ],
    table: {
      title: 'Common Affixes Reference Table',
      headers: ['Affix', 'Type', 'Meaning / Class Formed', 'Examples'],
      rows: [
        ['im-/il-/ir-', 'Prefix', 'Not (before p/m, l, r)', 'impolite, illegal, irregular'],
        ['mis-', 'Prefix', 'Wrongly / badly', 'misplace, misread, misuse'],
        ['-ment / -ness', 'Suffix', 'Forms Nouns', 'agreement, darkness'],
        ['-ful / -less', 'Suffix', 'Forms Adjectives', 'hopeful, harmless'],
        ['-ly', 'Suffix', 'Forms Adverbs', 'bravely, neatly, carefully'],
      ],
    },
    diagram: {
      title: 'Dissecting "Unforgettably"',
      ascii:
        '   [ un- ]  +  [ forget ]  +  [ -t- ]  +  [ -able ]  +  [ -ly ]\n' +
        '    (not)        (root)      double t       (adj)       (adv)',
      description: 'Word-building strip breaking "unforgettably" into negative prefix, root verb, doubled consonant, and stacked suffixes.',
    },
    workedExamples: [
      {
        problem: 'Form (a) the opposite of "responsible", (b) the noun from "develop", (c) the adverb from "careful".',
        steps: [
          '(a) Starts with "r" → add ir- → irresponsible.',
          '(b) Add noun suffix -ment → development.',
          '(c) Add -ly keeping both l’s → carefully.',
        ],
        answer: '(a) irresponsible; (b) development; (c) carefully.',
      },
    ],
    keyPoints: [
      '**Prefix** = start (changes meaning); **Suffix** = end (changes word class).',
      '**im-** (p/m), **il-** (l), **ir-** (r) for exact opposites.',
      'Watch **double letters**: *dissatisfy, misspell, carefully*.',
      'Change **consonant + y → i** before *-ful, -ly, -ness*.',
    ],
    topicSummary: 'Prefixes modify root meanings (especially opposites) while suffixes build nouns, adjectives, verbs, and adverbs — unlocking rapid vocabulary decoding and accurate spelling.',
    practiceQuestions: [
      {question: 'Add the right negative prefix to: legal, patient, regular.', answer: 'illegal, impatient, irregular.'},
      {question: 'Form nouns from: kind, decide, employ.', answer: 'kindness, decision, employment.'},
      {question: 'What does the prefix "pre-" mean? Give one example.', answer: '"Before", e.g., preview / preheat / preschool.'},
      {question: 'Spell the adverb formed from "happy".', answer: 'happily.'},
      {question: 'Break "disagreement" into prefix, root, and suffix.', answer: 'dis- (prefix) + agree (root) + -ment (suffix).'},
      {question: 'Why does "dissatisfy" have a double "s"?', answer: 'Prefix "dis-" ends in "s" and root "satisfy" starts with "s".'},
    ],
  },
  {
    id: 'jss2-english-t2-s5',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'english',
    order: 5,
    title: 'Summary Writing Techniques',
    summary: 'Extracting main points, stripping examples and repetition, paraphrasing in your own crisp sentences, and following strict sentence-limit rules.',
    readMinutes: 12,
    notes: [
      '**Summary** = capturing ONLY the **main ideas** of a passage in **short, clear, grammatical sentences** using **YOUR OWN WORDS**.',
      '**LEAVE OUT**: examples, statistics, greetings, proverbs, stories, and repeated points!',
      'Write the **EXACT number of sentences** requested — never exceed it!',
    ],
    introduction:
      'In WAEC and BECE, summary accounts for huge marks yet trips students who copy entire paragraphs word-for-word! Think like a sharp news editor trimming a 3-page speech down to **3 crisp bullet-proof sentences**.',
    definitions: [
      {term: 'Topic Sentence', meaning: 'Sentence carrying the **central idea** of a paragraph (often first or last line).'},
      {term: 'Paraphrase', meaning: 'Restating the author’s idea accurately using **your own words** without changing meaning.'},
      {term: 'Mindless Lifting', meaning: 'Copying long chunks straight from the passage — heavily **penalised** in summary exams!'},
    ],
    formulas: [
      {label: 'The 4-Step Summary Method', expression: 'Read Qs -> Skim & Underline Points -> Cut Examples -> Write Own Short Sentences', notes: 'Never write a **phrase** when a **complete sentence** (Subject + Finite Verb) is requested!'},
    ],
    sections: [
      {
        heading: 'What to Cut Ruthlessly',
        paragraphs: [
          'Always delete **illustrations** (*for example, such as…*), **comparisons/metaphors**, **exact dates/figures** unless specifically asked, and **personal opinions** (*"I think…"* — stick strictly to the passage!).',
        ],
      },
      {
        heading: 'Model Mini-Summary Practice',
        paragraphs: [
          '**Passage excerpt**: *Every rainy season, Lagos residents battle flooded roads because plastic bottles, empty sachets, and old wrappers block the gutters. In addition, some builders erect shops directly over drainage channels, leaving stormwater nowhere to escape.* **Question**: In two sentences, state two causes of flooding. **Model Answer**: *1. Flooding occurs because residents block gutters with plastic waste. 2. Some builders also construct shops directly across drainage channels.*',
        ],
      },
    ],
    typesList: [
      {name: 'Main Idea (Keep)', description: 'Core reason, benefit, effect, or solution.', example: 'Plastics block gutters.'},
      {name: 'Supporting Details (Cut)', description: 'Lists of brands, anecdotes, figures.', example: '"pure water sachets, Coke bottles, biscuit wraps".'},
    ],
    characteristics: [
      'Every answer must be a **complete sentence** with a **capital letter and full stop**.',
      'Zero personal opinions — rely **only** on passage facts.',
      'Strictly **one idea per sentence** when asked for separate numbered sentences.',
    ],
    advantages: [
      'Builds laser-sharp reading speed, concise note-making, and high exam scores.',
    ],
    disadvantages: [
      'Combining two points into one compound sentence when asked for two can lose clarity and marks.',
    ],
    table: {
      title: 'Summary Do’s vs Don’ts',
      headers: ['Do', 'Don’t'],
      rows: [
        ['Read the questions FIRST', 'Start copying paragraph 1 blindly'],
        ['Use general umbrella words (*waste*, *crops*)', 'List every tiny item (*yams, rice, beans, corn*)'],
        ['Write crisp complete sentences', 'Write fragments or phrases'],
        ['Follow the exact sentence count', 'Add extra preamble/introductions'],
      ],
    },
    diagram: {
      title: 'Summary Funnel (Filtering Out Noise)',
      ascii:
        '   [ Full 400-word Passage + Examples + Stories + Stats ]\n' +
        '              \\     Cut fluff & repetitions     /\n' +
        '               \\    Group lists -> 1 word      /\n' +
        '                v                             v\n' +
        '         [ 2–3 Crisp Own-Word Sentences = Full Marks! ]',
      description: 'Funnel diagram illustrating trimming a long passage down to exact own-word summary sentences.',
    },
    workedExamples: [
      {
        problem: 'Replace this wordy list with one umbrella word: "mangoes, oranges, guavas, pawpaws, and bananas".',
        steps: [
          'All five items belong to the single category "fruits".',
        ],
        answer: '**fruits** (saves words and avoids lifting!).',
      },
    ],
    keyPoints: [
      'Read **questions first** so you hunt with purpose.',
      'Drop **examples, proverbs, stories, and repeated phrases**.',
      'Use **umbrella words** and **your own words** (avoid mindless lifting).',
      'Write **complete sentences** matching the **exact count asked**.',
    ],
    topicSummary: 'Summary writing distils only core ideas from a passage into complete, own-word sentences — stripping examples, repetition, and personal opinions while honouring strict sentence limits.',
    practiceQuestions: [
      {question: 'Name three things you must leave out of a good summary.', answer: 'Examples/illustrations, repetitions/stories, and personal opinions (also unnecessary figures).'},
      {question: 'What is "mindless lifting"?', answer: 'Copying whole sentences or paragraphs directly from the passage instead of paraphrasing in your own words.'},
      {question: 'Give one umbrella word for: "chairs, tables, beds, and wardrobes".', answer: 'furniture.'},
      {question: 'Why should you read summary questions before reading the passage?', answer: 'So you immediately recognise and underline only the exact ideas needed.'},
      {question: 'Should a summary sentence start with "The author says that…"?', answer: 'No — state the point directly and concisely (e.g., "Poor sanitation spreads disease.").'},
      {question: 'Shorten: "He bought a red car, a blue bus, and a yellow lorry."', answer: 'He bought three vehicles.'},
    ],
  },
  {
    id: 'jss2-english-t2-s6',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'english',
    order: 6,
    title: 'Comprehension & Inference',
    summary: 'Distinguishing literal (stated) vs inferential (between-the-lines) questions, context vocabulary clues, and answering a model Nigerian passage.',
    readMinutes: 13,
    notes: [
      '**Literal questions**: answer sits **directly** in the text (*Who? When? Where?*).',
      '**Inferential questions**: read **between the lines** using **passage clues + logic** (*Why do you think…? What mood…?*).',
      '**Vocabulary replacement**: test your synonym **inside the exact sentence** so **tense, number, and part of speech** match!',
    ],
    introduction:
      'Good detectives don’t just record what witnesses say — they read the **clues left unspoken**. If a story says *"Chidi stared at his empty plate and sighed heavily"*, the author never wrote *"Chidi was hungry"*, yet **inference** tells you immediately!',
    definitions: [
      {term: 'Literal Meaning', meaning: 'Facts stated **plainly word-for-word** in the passage.'},
      {term: 'Inference', meaning: 'Logical conclusion drawn from **evidence in the text** rather than stated directly.'},
      {term: 'Context Clue', meaning: 'Nearby words helping you deduce the meaning of an **unfamiliar word**.'},
    ],
    formulas: [
      {label: 'Synonym Fit Test', expression: 'Word in passage  <==>  Your replacement  (SAME tense + SAME part of speech!)', notes: 'If the passage says *escaped* (past), write *fled* — NOT *flee*!'},
    ],
    sections: [
      {
        heading: 'Short Model Passage: The Rainy Market Morning',
        paragraphs: [
          'As dark clouds gathered over Dugbe Market, Mama Bose hastily tucked her bags of dried fish beneath a blue tarpaulin. She glanced anxiously at the swelling gutter beside her stall, remembering how last September’s flood swept away half her stock. Within minutes, the first sharp drops drummed on the corrugated roof, and buyers dashed for cover.',
        ],
        bullets: [
          '**Literal Q**: What did Mama Bose cover her fish with? → *A blue tarpaulin.*',
          '**Inferential Q**: Why was she anxious? → *She feared another flood destroying her stock like last September.*',
          '**Context Vocab**: Replace *"hastily"* → *quickly / hurriedly* (adverb!).',
        ],
      },
      {
        heading: 'Avoiding Wild Guessing in Inference',
        paragraphs: [
          'Every inference must be **backed by proof inside the text** — never invent outside stories the passage does not hint at!',
        ],
      },
    ],
    typesList: [
      {name: 'Literal (Direct)', description: 'Right there on the page.', example: 'Names, dates, exact causes.'},
      {name: 'Inferential (Implied)', description: 'Clues + logical reasoning.', example: 'Character emotions, motives, predictions.'},
      {name: 'Lexical (Word Meanings)', description: 'Match word class, tense, and nuance.', example: 'anxiously → worriedly / nervously.'},
    ],
    characteristics: [
      'Always write **complete, precise answers** (unless single-word synonym asked).',
      'Check **tense & part of speech** for every vocabulary replacement.',
      'Explain **why** using evidence from the passage.',
    ],
    advantages: [
      'Sharpens critical reading across Literature, History, Sciences, and daily news.',
    ],
    disadvantages: [
      'Supplying a wrong word class (*"quick"* instead of *"quickly"*) loses the entire vocab mark.',
    ],
    table: {
      title: 'Literal vs Inferential Question Clues',
      headers: ['Question Starter', 'Type', 'Where to Look'],
      rows: [
        ['According to the passage, who…', 'Literal', 'Directly stated sentence'],
        ['What happened after…', 'Literal', 'Direct sequence of events'],
        ['Why do you think the character…', 'Inferential', 'Actions + tone + context clues'],
        ['What does this suggest about…', 'Inferential', 'Implied message backed by text'],
        ['Give another word to replace…', 'Vocabulary', 'Surrounding sentence clues'],
      ],
    },
    diagram: {
      title: 'Inference Equation',
      ascii:
        '   [ Clues in Text ]  +  [ Logical Thinking ]  =  [ Valid Inference ]\n' +
        '   ("dark clouds,       (flood destroys goods)     (She fears losing\n' +
        '     swept stock")                                  her livelihood!)',
      description: 'Equation combining textual clues with logical reasoning to derive an evidence-based inference.',
    },
    workedExamples: [
      {
        problem: 'Replace "dashed" in "buyers dashed for cover" with one word that fits grammatically.',
        steps: [
          '"dashed" is a **past-tense verb** meaning ran very fast.',
          'Pick a matching past-tense verb: "rushed", "ran", or "hurried".',
        ],
        answer: '**rushed** (or **hurried**).',
      },
    ],
    keyPoints: [
      '**Literal** = stated directly; **Inferential** = **clues + logic**.',
      'Always match **part of speech AND tense** when replacing words.',
      'Stick strictly to **text evidence** — no wild outside guesses.',
      'Re-read tricky lines **twice** before writing answers.',
    ],
    topicSummary: 'Comprehension pairs direct literal reading with evidence-based inference and context-matched vocabulary replacement, requiring tense and part-of-speech accuracy.',
    practiceQuestions: [
      {question: 'What is the difference between literal and inferential comprehension?', answer: 'Literal answers are stated directly in the passage, while inferential answers are deduced from clues.'},
      {question: 'Infer mood: "Tunde smiled widely, hugged his mother, and danced around the parlour."', answer: 'He felt overjoyed / excited / elated.'},
      {question: 'Replace "hastily" in "She hastily shut the door": (A) quick (B) hurriedly (C) slow.', answer: '(B) hurriedly (matches adverb form).'},
      {question: 'Replace "swelling" in "the swelling gutter" (context: heavy rain).', answer: 'overflowing / rising / flooding.'},
      {question: 'Why is "run" wrong as a replacement for "fled" in "The thief fled"?', answer: '"fled" is past tense, so the replacement must also be past tense ("ran" or "escaped").'},
      {question: 'State one way to check whether a synonym fits a passage.', answer: 'Read the original sentence aloud substituting your word to verify sense, tense, and grammar.'},
    ],
  },
  {
    id: 'jss2-english-t2-s7',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'english',
    order: 7,
    title: 'Formal Letter Practice (Complaints)',
    summary: 'Exact 2-address Nigerian formal letter layout, respectful complaint tone, clear request for action, Yours faithfully sign-off, and full model letter.',
    readMinutes: 13,
    notes: [
      '**TWO addresses**: **Writer’s** (top right) + **Recipient’s** (left, below date!).',
      '**Salutation**: **Dear Sir,** (or **Dear Madam,**) — NEVER *Dear Mr. Principal* when unnamed!',
      '**Title**: underlined or **ALL CAPS**; **Closing**: **Yours faithfully,** + **signature** + **full name**.',
    ],
    introduction:
      'Poor street lighting, uncollected refuse, or broken classroom desks rarely fix themselves — a polite, firm **formal letter of complaint** gets authorities to act fast AND earns top marks in BECE/WAEC!',
    definitions: [
      {term: 'Formal Letter', meaning: 'Official letter written to **authorities, principals, editors, or companies** using strict layout and polite tone.'},
      {term: 'Complaint Letter', meaning: 'Formal letter presenting a **specific problem calmly**, explaining its impact, and **requesting clear action**.'},
    ],
    formulas: [
      {label: 'Formal Layout Order', expression: 'Writer Addr + Date (Right) -> Recipient Addr (Left) -> Dear Sir, -> TITLE -> 3–4 Body Paras -> Yours faithfully, + Sig + Full Name', notes: 'NO contractions (*don’t, can’t*), NO slang, NO *"How are you?"*!'},
    ],
    sections: [
      {
        heading: 'Model Complaint Letter (Extract)',
        paragraphs: [
          '```text\n                                             Community Secondary School,\n                                             P.M.B. 1042,\n                                             Ibadan.\n                                             14th February, 2026.\n\nThe Chairman,\nIbadan North Local Government,\nOyo State.\n\nDear Sir,\n\n              COMPLAINT ABOUT UNCOLLECTED REFUSE NEAR OUR SCHOOL\n\n    I write to draw your urgent attention to the growing heap of refuse beside the gate of Community Secondary School, Ibadan. For the past three weeks, waste trucks have not cleared the site.\n\n    Consequently, the unpleasant odour disturbs lessons, while houseflies and mosquitoes pose serious health risks such as cholera and malaria to over 800 pupils and staff.\n\n    We kindly appeal to your office to evacuate the refuse promptly and restore weekly collection to keep our learning environment safe.\n\n                                             Yours faithfully,\n                                             [Signature]\n                                             Chidinma Okafor\n```',
        ],
      },
      {
        heading: 'Tone Check: Firm Yet Polite',
        paragraphs: [
          'Avoid insults or threats (*"You are lazy!"*). Stick to **facts, exact dates/effects, and respectful requests** (*"I kindly appeal…", "We would be grateful…"*).',
        ],
      },
    ],
    typesList: [
      {name: 'Introduction', description: 'State clearly why you are writing and the exact issue.', example: '1 short focused paragraph.'},
      {name: 'Details & Impact', description: 'Explain location, duration, and harm caused.', example: '1–2 well-linked paragraphs.'},
      {name: 'Action Requested', description: 'Polite appeal for specific solution.', example: '1 closing paragraph.'},
    ],
    characteristics: [
      '**NO contractions** (*do not*, *cannot*, *will not*).',
      '**Signature + Full Name** required under *Yours faithfully,* (**small `f`!**).',
      'Always include a crisp **Subject Heading / Title**.',
    ],
    advantages: [
      'Creates an official written record and demonstrates mature civic communication.',
    ],
    disadvantages: [
      'Signing *"Yours sincerely"* without a name, or using slang, costs instant mechanical marks.',
    ],
    table: {
      title: 'Formal vs Informal Letter Quick Check',
      headers: ['Feature', 'Formal Letter', 'Informal Letter'],
      rows: [
        ['Addresses', '2 (writer + recipient)', '1 (writer only)'],
        ['Title / Heading', 'Required (underlined / CAPS)', 'None'],
        ['Salutation', 'Dear Sir, / Dear Madam,', 'Dear Tunde,'],
        ['Tone / Contractions', 'Polite, NO contractions', 'Warm, contractions allowed'],
        ['Closing', 'Yours faithfully, + Sig + Full Name', 'Yours sincerely, + First Name'],
      ],
    },
    diagram: {
      title: 'Formal Letter Spatial Layout Map',
      ascii:
        '                                       [ Writer Address + Date ]\n' +
        '   [ Recipient Address ]\n' +
        '   Dear Sir,\n' +
        '            [ HEADING IN CAPS OR UNDERLINED ]\n' +
        '   Para 1: Purpose   |   Para 2: Effects   |   Para 3: Appeal\n' +
        '                                       Yours faithfully,\n' +
        '                                       [Signature]\n' +
        '                                       Full Name',
      description: 'Page-skeleton map showing exact right/left placement of both addresses, salutation, heading, body, and sign-off.',
    },
    workedExamples: [
      {
        problem: 'Spot 3 errors in a complaint letter starting "Dear Sir," and ending "Yours Faithfully, Emeka" with body text "I can’t stand this rubbish!"',
        steps: [
          '1. "Faithfully" must use a **lowercase `f`** (`Yours faithfully,`).',
          '2. Missing **signature** and **surname** (`Emeka Obi`).',
          '3. Contraction/slang tone ("can’t stand") → revise to formal *"cannot tolerate"* or *"are deeply concerned about"*.',
        ],
        answer: 'Lowercase "f", add signature + full name, and remove contractions/informal tone.',
      },
    ],
    keyPoints: [
      '**Two addresses**, **Title**, **no contractions**, polite firm tone.',
      '**Dear Sir/Madam,** pairs strictly with **Yours faithfully,** (small **f**!).',
      'End with **Signature + Full Name**.',
      'Paragraph order: **Issue → Impact → Polite Request**.',
    ],
    topicSummary: 'Formal complaint letters follow a strict two-address layout, title, respectful non-contracted tone, and Yours faithfully + signature + full name to present issues and request timely action.',
    practiceQuestions: [
      {question: 'How many addresses appear on a formal letter, and where is each placed?', answer: 'Two: writer’s address + date on the top right, recipient’s address on the left below the date.'},
      {question: 'Which complimentary close pairs with "Dear Sir,"?', answer: 'Yours faithfully, (with a lowercase "f").'},
      {question: 'What must appear directly below "Yours faithfully,"?', answer: 'The writer’s signature followed by their full name.'},
      {question: 'Rewrite formally: "We can’t read in class ‘cause the bulbs don’t work."', answer: 'We cannot study effectively in the classroom because the electric bulbs are faulty.'},
      {question: 'Should you begin a formal complaint letter by asking "How is your family?"', answer: 'No — formal letters go straight to the purpose of writing.'},
      {question: 'List the three clear sections inside the body of a complaint letter.', answer: '1. Exact problem/purpose, 2. Effects/impact, 3. Polite request for action.'},
    ],
  },
  {
    id: 'jss2-english-t2-s8',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'english',
    order: 8,
    title: 'Argumentative Essay Planning',
    summary: 'Choosing one clear side in a debate/argumentative essay, outlining strong points with evidence, refuting the opposing view, and using persuasive linkers.',
    readMinutes: 12,
    notes: [
      'An **argumentative essay** argues **ONE clear side** (*For* OR *Against*) to **persuade** the reader — never sit on the fence!',
      'Structure: **Hook + Clear Stand → 3 Strong Points + Examples → Counter-argument & Rebuttal → Memorable Conclusion**.',
      'Use crisp debate linkers: **Firstly, Moreover, However, On the other hand, In conclusion**.',
    ],
    introduction:
      '*"Should mobile phones be allowed in secondary schools?"* A brilliant argumentative essay sounds like a calm, confident lawyer standing in court: clear stand, strong proof, polite knock-down of the rival side, and a punchy ending!',
    definitions: [
      {term: 'Thesis / Stand', meaning: 'Single crystal-clear sentence stating **exactly which side** you support.'},
      {term: 'Counter-Argument', meaning: 'Briefly mentioning the **opposing side’s best point** so you can **rebut (refute)** it respectfully.'},
      {term: 'Rhetorical Question', meaning: 'Question asked for dramatic effect with no reply expected (*"Can anyone truly learn amidst buzzing ringtones?"*).'},
    ],
    formulas: [
      {label: '5-Paragraph Debate Blueprint', expression: 'P1: Intro + Stand | P2: Point 1 | P3: Point 2 | P4: Rebuttal + Point 3 | P5: Strong Summary', notes: 'Always **plan 3–4 bullet points** on rough paper for 3 minutes before writing!'},
    ],
    sections: [
      {
        heading: 'Sample Debate Outline: "Boarding School vs Day School"',
        paragraphs: [
          '**Stand**: I strongly support **boarding school** over day school. **Point 1**: Structured prep hours boost exam focus. **Point 2**: Independence and teamwork build lifelong discipline. **Rebuttal**: *Opponents claim boarding fees are high, yet day transport and daily lunches often cost just as much while wasting study hours in traffic.* **Conclusion**: Restate stand firmly with a forward-looking call.',
        ],
      },
      {
        heading: 'Opening a Debate Speech vs Pure Essay',
        paragraphs: [
          'If asked for a **debate speech**, open with **vocatives**: *Good day, Mr. Chairman, Panel of Judges, Accurate Timekeeper, Co-debaters, Ladies and Gentlemen.* For a plain **essay**, skip vocatives and launch straight into a hook + stand!',
        ],
      },
    ],
    typesList: [
      {name: 'Supporting Points', description: 'Point + Explanation + Real Example (PEE).', example: 'Phones distract pupils with games and chat apps.'},
      {name: 'Rebuttal Paragraph', description: 'Acknowledge opposing claim, then defeat it calmly.', example: 'While opponents argue X, evidence shows Y.'},
      {name: 'Persuasive Transitions', description: 'Furthermore, Consequently, Therefore, Nevertheless.', example: 'Links arguments smoothly.'},
    ],
    characteristics: [
      '**One consistent side** from first paragraph to last.',
      'Polite, logical persuasion — **never abuse or shout** at opponents.',
      'Zero contractions; rich vocabulary and balanced sentence lengths.',
    ],
    advantages: [
      'Builds persuasive speaking, logical reasoning, and high essay content marks.',
    ],
    disadvantages: [
      'Switching sides halfway or sitting on the fence collapses your argument score.',
    ],
    table: {
      title: 'Weak vs Strong Persuasive Language',
      headers: ['Weak / Emotional', 'Strong / Persuasive'],
      rows: [
        ['People who disagree are foolish.', 'While opponents raise this concern, facts show otherwise.'],
        ['I think phones are kinda bad.', 'I strongly contend that phones hinder classroom focus.'],
        ['So yeah, that’s why I’m right.', 'In conclusion, the evidence clearly favours banning phones.'],
      ],
    },
    diagram: {
      title: '5-Paragraph Argumentative Blueprint',
      ascii:
        '   [ P1: Hook + Clear Stand (FOR or AGAINST) ]\n' +
        '       |\n' +
        '   [ P2: Point 1 + Example ] --> [ P3: Point 2 + Example ]\n' +
        '       |\n' +
        '   [ P4: Counter-point + Polite Rebuttal ]\n' +
        '       |\n' +
        '   [ P5: Restate Stand + Memorable Closing Line ]',
      description: 'Vertical essay skeleton mapping intro stand, two PEE body points, counter-argument rebuttal, and strong conclusion.',
    },
    workedExamples: [
      {
        problem: 'Write a clear thesis statement opposing "Homework should be abolished in JSS."',
        steps: [
          'Pick ONE side clearly (oppose/against).',
          'Preview 2 core reasons briefly.',
        ],
        answer: 'I firmly oppose abolishing homework because it reinforces classroom lessons and builds independent study discipline.',
      },
    ],
    keyPoints: [
      'Pick **ONE clear side** — never sit on the fence!',
      'Plan **3 strong points + real examples** before writing.',
      'Include a polite **counter-argument + rebuttal**.',
      'Use **vocatives** ONLY if formatted as a **debate speech**.',
    ],
    topicSummary: 'Effective argumentative essays defend one clear thesis with structured, example-backed points, a respectful rebuttal, persuasive transitions, and a decisive closing summary.',
    practiceQuestions: [
      {question: 'What is a thesis statement in an argumentative essay?', answer: 'The clear sentence in the introduction stating the exact side the writer defends.'},
      {question: 'Why is "sitting on the fence" discouraged in argumentative essays?', answer: 'Because the task requires persuading readers to accept one clear viewpoint, not staying undecided.'},
      {question: 'Define a counter-argument and rebuttal.', answer: 'A counter-argument acknowledges the opposing view briefly, and a rebuttal explains calmly why your side is stronger.'},
      {question: 'List four persuasive transition words suitable for debate essays.', answer: 'Firstly, furthermore, however, therefore (also moreover, consequently, in conclusion).'},
      {question: 'When should you include "Mr. Chairman, Panel of Judges…"?', answer: 'When the prompt asks specifically for a debate speech presented to an audience.'},
      {question: 'Turn into a rhetorical question: "Exam malpractice destroys a student’s future."', answer: 'Does exam malpractice not destroy a student’s own future?'},
    ],
  },
];
