import type {LessonTopic} from '../../types';

export const ENG_JSS2_T3_TOPICS: LessonTopic[] = [
  {
    id: 'jss2-english-t3-s1',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'english',
    order: 1,
    title: 'Semi-Formal Letters (Teachers/Elders)',
    summary: 'Balancing warmth with respect when writing to teachers, uncles, pastors, or family friends: layout, tone, contractions rule, and closing.',
    readMinutes: 11,
    notes: [
      '**Semi-formal letter**: written to **adults you know personally** yet respect (teacher, uncle, aunt, principal’s spouse, family friend).',
      '**ONE address** (writer’s top right) + **NO title** + **polite warm tone** (NO slang, NO rude jokes!).',
      '**Salutation**: *Dear Mr. Ade, / Dear Uncle Musa,* → **Closing**: ***Yours sincerely,*** + **full name** (NO signature needed!).',
    ],
    introduction:
      'You would never write *"Hey bro, what’s up?"* to your Biology teacher — nor would you write cold *"Dear Sir, I beg to inform you"* to your favourite aunt! **Semi-formal letters** hit the exact sweet spot: **respectful, warm, and natural**.',
    definitions: [
      {term: 'Semi-Formal Letter', meaning: 'Letter bridging formal and informal styles for **respected adults personally known to you**.'},
      {term: 'Respectful Register', meaning: 'Polite, courteous vocabulary avoiding both stiff official jargon and casual slang.'},
    ],
    formulas: [
      {label: 'Semi-Formal Layout Formula', expression: '1 Address + Date (Right) -> Dear Mr./Mrs./Uncle X, -> Warm Respectful Body -> Yours sincerely, + Full Name', notes: 'NO recipient address! NO title! **Small `s`** in *sincerely*!'},
    ],
    sections: [
      {
        heading: 'Opening Warmly Without Being Too Casual',
        paragraphs: [
          'Good openings: *I hope this letter finds you and your family in good health.* Avoid slang like *long time no see!* or *how goes it?*.',
        ],
      },
      {
        heading: 'Mini Model Excerpt (To a Former Teacher)',
        paragraphs: [
          '*Dear Mrs. Bello,* — *I trust you are doing well this term. I am writing to thank you sincerely for guiding my Mathematics revision last year; your extra coaching helped me score 88% in my JSS1 promotion examination…* — *Yours sincerely, Tunde Balogun.*',
        ],
      },
    ],
    typesList: [
      {name: 'Recipient Examples', description: 'Known respected adults.', example: 'Class teacher, uncle, elder cousin, pastor, neighbour.'},
      {name: 'Common Purposes', description: 'Thank-you, apology, invitation, seeking advice.', example: 'Apologising for missing Saturday coaching.'},
    ],
    characteristics: [
      '**One address** only (writer’s top right).',
      'Use **full names** in the sign-off (*Yours sincerely, Aisha Bello*).',
      'Avoid slang (*gonna, wanna, lol*) and keep contractions minimal.',
    ],
    advantages: [
      'Matches the exact social etiquette prized in Nigerian culture and BECE/WAEC exams.',
    ],
    disadvantages: [
      'Adding a recipient address or writing *"Yours faithfully"* mixes up semi-formal and formal formats.',
    ],
    table: {
      title: 'Three Letter Types Compared',
      headers: ['Feature', 'Informal', 'Semi-Formal', 'Formal'],
      rows: [
        ['Recipient', 'Close friend / sibling', 'Teacher / uncle / elder', 'Company / official'],
        ['Addresses', '1', '1', '2'],
        ['Heading / Title', 'No', 'No', 'Yes'],
        ['Closing', 'Yours ever, / Love, + 1st name', 'Yours sincerely, + Full name', 'Yours faithfully, + Sig + Full name'],
      ],
    },
    diagram: {
      title: 'Semi-Formal Letter Skeleton',
      ascii:
        '                                      [ Writer Address + Date ]\n' +
        '   Dear Mr. Ojo / Dear Auntie Funke,\n' +
        '   Para 1: Polite greeting + purpose\n' +
        '   Para 2–3: Main details clearly & respectfully\n' +
        '   Para 4: Courteous closing wishes\n' +
        '                                      Yours sincerely,\n' +
        '                                      Full Name (no signature)',
      description: 'Clean single-address layout for semi-formal letters highlighting respectful salutation and full-name sign-off.',
    },
    workedExamples: [
      {
        problem: 'Choose the right salutation and closing for a letter inviting your uncle to your prize-giving day.',
        steps: [
          'Uncle = respected adult known personally → Semi-formal.',
          '1 address, no title, warm respectful tone.',
        ],
        answer: '**Dear Uncle Emeka,** … **Yours sincerely,** + **full name**.',
      },
    ],
    keyPoints: [
      '**Semi-formal** = known respected adults (**teacher, uncle, elder**).',
      '**1 address**, **NO heading**, polite warm tone (**zero slang**).',
      'Close with **Yours sincerely,** (lowercase **s**) + **full name**.',
      'Differentiate cleanly from informal (*first name*) and formal (*2 addresses + faithfully*).',
    ],
    topicSummary: 'Semi-formal letters combine a single-address, untitled format with warm, respectful language and a Yours sincerely + full-name close for teachers, elders, and family friends.',
    practiceQuestions: [
      {question: 'Who is the typical audience of a semi-formal letter?', answer: 'Respected adults personally known to you, such as teachers, uncles, aunts, or family friends.'},
      {question: 'How many addresses are written on a semi-formal letter?', answer: 'One (the writer’s address + date on the top right).'},
      {question: 'Give the correct closing for a letter to your Mathematics teacher.', answer: 'Yours sincerely, followed by your full name.'},
      {question: 'Is a subject title required in a semi-formal letter?', answer: 'No.'},
      {question: 'Fix this casual sentence for your uncle: "Hey bro, send me cash asap!"', answer: 'Dear Uncle, I would be very grateful if you could assist me with funds for my textbooks when convenient.'},
      {question: 'State one difference between informal and semi-formal sign-offs.', answer: 'Informal letters allow first name only with "Yours ever / Love"; semi-formal uses "Yours sincerely," plus full name.'},
    ],
  },
  {
    id: 'jss2-english-t3-s2',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'english',
    order: 2,
    title: 'Speech Writing Basics',
    summary: 'Writing engaging assembly/club/farewell speeches: title, vocatives in order of rank, conversational rhetorical devices, and polite thank-you closing.',
    readMinutes: 12,
    notes: [
      'Every **speech** is written to be **SPOKEN ALOUD** to a live audience!',
      '**Title** (centred/caps) → **Vocatives in STRICT ORDER of rank** → **Engaging body** → **Thank you for listening.**',
      'Use **rhetorical questions**, **direct address ("you", "we")**, and **short punchy sentences** to hold attention.',
    ],
    introduction:
      'Think of the best speech you ever heard on assembly ground — you did NOT drift off to sleep! Why? Because great speech writers talk *with* the audience, open with respect, tell vivid examples, and finish on a memorable line!',
    definitions: [
      {term: 'Vocatives', meaning: 'Respectful greetings addressing the audience **from highest rank down to peers**.'},
      {term: 'Rhetorical Device', meaning: 'Speaking technique (**repetition, rhetorical question, inclusive "we"**) that engages listeners.'},
    ],
    formulas: [
      {label: 'Nigerian School Vocative Order', expression: 'The Principal, Vice-Principals, Heads of Department, Dear Teachers, Prefects, and Fellow Students,', notes: 'Always go **TOP rank -> DOWN to peers**! Never forget *"Ladies and Gentlemen"* for public events!'},
    ],
    sections: [
      {
        heading: 'Three-Part Winning Speech Structure',
        paragraphs: [
          '1. **Opening**: Greet politely (vocatives), state the occasion and topic, hook curiosity. 2. **Body**: 2–3 clear points with lively Nigerian examples, pauses, and inclusive **"we/our"**. 3. **Closing**: Short memorable call-to-action + ***Thank you for listening!***',
        ],
      },
      {
        heading: 'Speech vs Plain Essay',
        paragraphs: [
          'Unlike formal essays, speeches **sound alive** — contractions (*we’re, let’s*) are acceptable sparingly when natural, and addressing listeners directly (*"Raise your hand if…"*) keeps energy high!',
        ],
      },
    ],
    typesList: [
      {name: 'Welcome / Assembly Speech', description: 'Greets guests or inspires schoolmates.', example: 'Prefect speech on punctuality.'},
      {name: 'Farewell / Send-Off Speech', description: 'Celebrates departing teachers or SS3 seniors.', example: 'Warm memories + best wishes.'},
      {name: 'Debate Speech', description: 'Persuades judges using vocatives + rebuttal.', example: 'Inter-house literary debate.'},
    ],
    characteristics: [
      '**No addresses or signatures** (unlike letters!).',
      'Always include **occasion & audience** in your title.',
      'Check **rank order** in vocatives carefully.',
    ],
    advantages: [
      'Builds public speaking confidence, leadership, and strong exam expression marks.',
    ],
    disadvantages: [
      'Skipping vocatives or forgetting the ending *"Thank you"* drops speech format marks immediately.',
    ],
    table: {
      title: 'Essential Speech Elements Checklist',
      headers: ['Element', 'What to Write'],
      rows: [
        ['Title', 'A SPEECH DELIVERED BY [NAME] ON [TOPIC] AT [OCCASION]'],
        ['Vocatives', 'Highest authority down to fellow students/guests'],
        ['Tone', 'Respectful, lively, persuasive, direct ("we", "you")'],
        ['Closing', 'Summary call-to-action + "Thank you very much for listening."'],
      ],
    },
    diagram: {
      title: 'Speech Flow Architecture',
      ascii:
        '   [ TITLE (WHO + TOPIC + OCCASION) ]\n' +
        '   [ VOCATIVES: Top Rank ---> Peers ]\n' +
        '   [ HOOK + PURPOSE ] --> [ 2–3 LIVELY POINTS ] --> [ CALL TO ACTION + THANK YOU! ]',
      description: 'Linear blueprint mapping speech title, ranked vocatives, engaging body points, and thank-you close.',
    },
    workedExamples: [
      {
        problem: 'Rearrange these vocatives in proper order: Fellow students, The Principal, Dear Teachers, The Vice-Principal.',
        steps: [
          'Order strictly highest rank → lowest rank.',
        ],
        answer: '**The Principal, The Vice-Principal, Dear Teachers, and Fellow Students,**',
      },
    ],
    keyPoints: [
      'Include a **clear title** (speaker, occasion, topic).',
      'Rank **vocatives from highest authority down to peers**.',
      'Use **direct address ("we/you")** and **rhetorical questions**.',
      'Always close warmly with **"Thank you for listening."**',
    ],
    topicSummary: 'Speech writing crafts spoken communication with a clear title, rank-ordered vocatives, audience-engaging rhetorical devices, and a crisp call-to-action ending with thank you.',
    practiceQuestions: [
      {question: 'What are vocatives in a speech?', answer: 'The opening respectful greetings naming the audience in descending order of rank.'},
      {question: 'Should a speech contain writer’s and recipient’s addresses?', answer: 'No — addresses belong to letters, not speeches.'},
      {question: 'Give two rhetorical devices that make a speech memorable.', answer: 'Rhetorical questions and repetition (or inclusive pronouns "we/us" and vivid anecdotes).'},
      {question: 'Order correctly: Prefects, Guests, Chairman, Students.', answer: 'Mr. Chairman, Special Guests, Prefects, and Fellow Students.'},
      {question: 'Write a fitting final line for a school speech on cleanliness.', answer: 'Together, let us keep our campus spotless every day. Thank you for listening!'},
      {question: 'How does the title of a speech differ from a normal essay title?', answer: 'It specifies it is a speech, who is delivering it, the topic, and the occasion/venue.'},
    ],
  },
  {
    id: 'jss2-english-t3-s3',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'english',
    order: 3,
    title: 'Figures of Speech II (Irony, Paradox)',
    summary: 'Deepening literary appreciation with irony, paradox, oxymoron, hyperbole, euphemism, apostrophe, and pun — with vivid Nigerian examples.',
    readMinutes: 12,
    notes: [
      '**Irony**: saying the **opposite** of what is meant (or an unexpected twist in events!).',
      '**Paradox**: a statement sounding **absurd/contradictory**, yet holding a **deep truth** (*"The child is father of the man"*).',
      '**Oxymoron**: **two opposite words** placed **side-by-side** (*bitter sweet, deafening silence, open secret*).',
    ],
    introduction:
      'Step outside in pouring rain drenched to the bone and sigh, *"What lovely dry weather!"* — congratulations, you just used **irony**! Literature comes alive with clever twists like **paradox, oxymoron, euphemism, and hyperbole**.',
    definitions: [
      {term: 'Irony', meaning: 'Contrast between **what is said/expected** and **what actually happens/is meant**.'},
      {term: 'Paradox', meaning: 'Full statement seeming **self-contradictory** on the surface yet **revealing a deeper truth**.'},
      {term: 'Oxymoron', meaning: '**Two contradictory words** paired directly together (*living dead, cruel kindness*).'},
      {term: 'Euphemism', meaning: '**Mild, polite phrase** replacing a harsh/painful word (*passed away* instead of *died*).'},
    ],
    formulas: [
      {label: 'Paradox vs Oxymoron Shortcut', expression: 'Oxymoron = 2 opposite WORDS side-by-side  |  Paradox = whole CONTRADICTORY IDEA', notes: 'Compare: *open secret* (**oxymoron**) vs *Less is more* (**paradox**)!'},
    ],
    sections: [
      {
        heading: 'More High-Yield Literature Devices',
        paragraphs: [
          '**Hyperbole**: deliberate exaggeration (*"I cried a river"*). **Apostrophe**: addressing an absent person, dead hero, or lifeless thing directly (*"O Death, where is your sting?"*). **Pun**: witty play on double-meaning words (*"Seven days without water makes one weak/week"*).',
        ],
      },
      {
        heading: 'Verbal vs Situational Irony',
        paragraphs: [
          '**Verbal irony** = saying the opposite (*"Great job!"* after spilling tea). **Situational irony** = life flips expectations (*a fire station burning down!*).',
        ],
      },
    ],
    typesList: [
      {name: 'Irony', description: 'Opposite meaning or twist of fate.', example: 'Calling a lazy pupil "the hardest worker in class".'},
      {name: 'Paradox', description: 'True statement sounding impossible.', example: 'You must spend money to make money.'},
      {name: 'Oxymoron', description: 'Adjacent opposites (2 words).', example: 'deafening silence, bittersweet, serious joke.'},
      {name: 'Euphemism / Hyperbole', description: 'Gentle phrasing / wild exaggeration.', example: 'passed away / waited a million years.'},
    ],
    characteristics: [
      'Always explain **the effect** of a device (*adds humour, softens pain, creates drama*), not just its label!',
      'Check **length**: 2 touching opposite words = **oxymoron**; full statement = **paradox**.',
      'Appears heavily in **BECE & WAEC Literature-in-English**.',
    ],
    advantages: [
      'Unlocks deeper meaning in poetry, drama, proverbs, and witty journalism.',
    ],
    disadvantages: [
      'Confusing paradox with oxymoron or irony with sarcasm costs quick exam points.',
    ],
    table: {
      title: 'Figures of Speech II Quick Reference',
      headers: ['Device', 'Core Idea', 'Classic Example'],
      rows: [
        ['Irony', 'Opposite of literal expectation', 'A swimmer drowning in a dry desert joke / fire truck on fire'],
        ['Paradox', 'Contradictory statement hiding truth', '"The more you learn, the less you know"'],
        ['Oxymoron', '2 opposite words touching', 'deafening silence, living dead'],
        ['Euphemism', 'Soft polite replacement', '"He passed on" (= died)'],
        ['Hyperbole', 'Extreme exaggeration', '"This bag weighs a tonne!"'],
        ['Apostrophe', 'Talking to non-human / absent thing', '"O rain, spare our harvest!"'],
      ],
    },
    diagram: {
      title: 'Comparing Paradox, Oxymoron & Irony',
      ascii:
        '   OXYMORON  ->  2 touching opposite words:   [ bittersweet ]\n' +
        '   PARADOX   ->  Contradictory true sentence: [ "Less is more" ]\n' +
        '   IRONY     ->  Opposite reality/expectation: [ Police station robbed! ]',
      description: 'Three-tier distinction contrasting word-pair oxymorons, sentence-level paradoxes, and expectation-flipping irony.',
    },
    workedExamples: [
      {
        problem: 'Identify the figure of speech: (a) "There was a deafening silence in the hall." (b) "My grandfather kicked the bucket / passed away."',
        steps: [
          '(a) "deafening" + "silence" = 2 opposite words side-by-side → Oxymoron.',
          '(b) Mild polite expression for "died" → Euphemism.',
        ],
        answer: '(a) **Oxymoron**; (b) **Euphemism**.',
      },
    ],
    keyPoints: [
      '**Irony**: opposite of what is meant or expected.',
      '**Oxymoron**: **2 opposite words** side by side (*bitter sweet*).',
      '**Paradox**: full statement seeming false yet **actually true**.',
      '**Euphemism** softens harsh words; **hyperbole** exaggerates; **apostrophe** addresses absent/lifeless things.',
    ],
    topicSummary: 'Figures of speech like irony, paradox, oxymoron, euphemism, hyperbole, and apostrophe enrich poetry and prose with wit, contrast, emotional tact, and dramatic emphasis.',
    practiceQuestions: [
      {question: 'State the difference between an oxymoron and a paradox.', answer: 'An oxymoron pairs two opposite words directly (e.g., "open secret"); a paradox is a full contradictory statement holding a deeper truth.'},
      {question: 'Identify: "A pilot who is afraid of heights."', answer: 'Irony (situational irony).'},
      {question: 'Identify: "I told you a million times to sweep the porch!"', answer: 'Hyperbole.'},
      {question: 'Identify: "He is resting in the bosom of the Lord."', answer: 'Euphemism (for death).'},
      {question: 'Identify: "O Sun, hide your face today!"', answer: 'Apostrophe.'},
      {question: 'Give one original example of an oxymoron.', answer: 'cruel kindness (or sweet sorrow, loud whisper, small crowd).'},
    ],
  },
  {
    id: 'jss2-english-t3-s4',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'english',
    order: 4,
    title: 'Spelling & Punctuation Editing',
    summary: 'Eliminating high-frequency Nigerian exam spelling errors, mastering apostrophes, commas, semicolons, colons, quotation marks, and proofreading drills.',
    readMinutes: 11,
    notes: [
      'Always **proofread the last 5 minutes** of every essay — fixing 6 mechanical errors protects **huge marks**!',
      '**Apostrophe**: possession (*the boy’s bag / the boys’ bags*) OR contraction (*don’t*) — **NEVER** for ordinary plurals (*apple’s* ✗)!',
      '**Colon (:)** introduces lists/explanations; **Semicolon (;)** links two closely related complete sentences!',
    ],
    introduction:
      'Think of punctuation as **road signs for your reader**: commas let readers breathe, full stops halt traffic, and apostrophes tell who owns what! Look at the life-saving power of one comma: *"Let’s eat**,** Grandpa!"* vs *"Let’s eat Grandpa!"*',
    definitions: [
      {term: 'Apostrophe (’)', meaning: 'Shows **ownership** (*Ada’s pen*) or **missing letters** (*can’t = cannot*).'},
      {term: 'Semicolon (;)', meaning: 'Connects two **complete independent clauses** closely linked in meaning without a conjunction.'},
      {term: 'Homophone Trap', meaning: 'Same sound, different spelling & meaning (*their / there / they’re*; *accept / except*).'},
    ],
    formulas: [
      {label: 'Classic i-before-e Rule', expression: 'i before e, EXCEPT after c  (e.g. belIEve vs recEIve)', notes: 'Also watch double consonants: **accommodation, committee, embarrassed, necessary, occasion**!'},
    ],
    sections: [
      {
        heading: 'Top 8 Frequently Misspelt Exam Words',
        paragraphs: [
          'Drill these weekly: **separate** (not *seperate*), **definitely** (not *definately*), **believe**, **receive**, **accommodation** (double `c`, double `m`), **committee** (double `m, t, e`), **tomorrow** (one `m`, double `r`), **embarrass** (double `r, s`).',
        ],
      },
      {
        heading: 'Comma Splice Error!',
        paragraphs: [
          'WRONG: *It rained heavily, we stayed indoors.* FIX with a **full stop**, **semicolon**, OR **conjunction**: *It rained heavily**;** we stayed indoors.* / *It rained heavily**, so** we stayed indoors.*',
        ],
      },
    ],
    typesList: [
      {name: 'Their / There / They’re', description: 'Possession / place / "they are".', example: 'They’re keeping their bags over there.'},
      {name: 'Your / You’re & Its / It’s', description: 'Possessive vs contracted "are/is".', example: 'It’s wagging its tail.'},
      {name: 'Lose / Loose', description: 'Misplace (verb) vs not tight (adj).', example: 'Don’t lose your loose button.'},
    ],
    characteristics: [
      'Capitalise **proper nouns**, **days/months**, **titles**, and pronoun **I**.',
      'Put **full stop/comma/question mark** cleanly inside closing speech quotes.',
      'Always use **plural possessive `s’`** after plural nouns ending in *s* (*the teachers’ lounge*).',
    ],
    advantages: [
      'Polished spelling and punctuation lift average essays straight into Distinction territory.',
    ],
    disadvantages: [
      'Sloppy homophones (*their* for *there*) and missing full stops trigger heavy Mechanical Accuracy penalties.',
    ],
    table: {
      title: 'Top Proofreading Fixes',
      headers: ['Wrong', 'Correct', 'Rule'],
      rows: [
        ['recieve / beleive', 'receive / believe', 'i before e except after c'],
        ['acommodation', 'accommodation', '2 c’s, 2 m’s'],
        ['seperate', 'separate', 'Contains "a rat" — sepARATe!'],
        ['The girls’s shoes', 'The girls’ shoes', 'Plural ending in s adds ’ only'],
        ['I bought: rice, yam.', 'I bought rice, yam.', 'No colon directly after main verb!'],
      ],
    },
    diagram: {
      title: 'Proofreading 4-Pass Checklist',
      ascii:
        '   Pass 1: Spelling (accommodation, receive, separate, homophones)\n' +
        '   Pass 2: Capitals & Endings (., ?, !, proper nouns, "I")\n' +
        '   Pass 3: Commas & Quotes (no comma splices!)\n' +
        '   Pass 4: Apostrophes (its vs it’s | boys’ vs boy’s)',
      description: 'Four-pass editing checklist turning rough drafts into clean exam-ready scripts.',
    },
    workedExamples: [
      {
        problem: 'Correct all errors: "there going to recieve seperate prize’s at the principal office tomorrow"',
        steps: [
          '"there" → "They’re" (capital T + "they are").',
          '"recieve" → "receive"; "seperate" → "separate"; "prize’s" → "prizes".',
          '"principal office" → "principal’s office" + end with full stop.',
        ],
        answer: '**They’re** going to **receive separate prizes** at the **principal’s** office tomorrow**.**',
      },
    ],
    keyPoints: [
      'Check **their/there/they’re**, **its/it’s**, **lose/loose**, **your/you’re**.',
      'Never use apostrophes on **plain plurals** (*mangoes*, NOT *mango’s*!).',
      'Fix **comma splices** with `.`, `;`, or `, so/and/but`.',
      'Master **separate, receive, believe, accommodation, committee, tomorrow**.',
    ],
    topicSummary: 'Accurate spelling and punctuation — apostrophes, homophones, semicolons, colons, and eliminating comma splices — protect valuable Mechanical Accuracy marks in every essay.',
    practiceQuestions: [
      {question: 'Spell correctly: (a) recieve (b) seperate (c) accomodation.', answer: '(a) receive; (b) separate; (c) accommodation.'},
      {question: 'Fix: "The dogs lost it’s bone over their."', answer: 'The dog lost its bone over there.'},
      {question: 'Fix the comma splice: "The bell rang, everyone rushed out."', answer: 'The bell rang; everyone rushed out (or use a full stop / ", so").'},
      {question: 'Where does the apostrophe go for "the hostel belonging to many girls"?', answer: 'the girls’ hostel.'},
      {question: 'Explain the difference between "lose" and "loose".', answer: '"lose" means to misplace or fail to win; "loose" means not tight or free.'},
      {question: 'Add punctuation: "Bring three items a ruler a pen and a compass"', answer: 'Bring three items: a ruler, a pen, and a compass.'},
    ],
  },
  {
    id: 'jss2-english-t3-s5',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'english',
    order: 5,
    title: 'Oral English: Stress & Syllables',
    summary: 'Counting English syllables, primary word stress rules (-tion/-ic/-ity suffixes), noun vs verb stress shifts (REcord vs reCORD), and emphatic stress.',
    readMinutes: 12,
    notes: [
      'A **syllable** is one beat/vowel pulse in a word (*cat* = 1, *ba-by* = 2, *ni-GE-ri-a* = 4).',
      '**Stress** means saying one syllable **louder, longer, and higher in pitch** (written in **CAPS**: *im-POR-tant*).',
      '**Noun vs Verb shift**: **PRE-sent** (noun/gift) vs **pre-SENT** (verb/give); **RE-cord** (noun) vs **re-CORD** (verb)!',
    ],
    introduction:
      'English isn’t flat — it **bounces** like music! Putting stress on the wrong syllable turns *"REcord"* (an album) into *"reCORD"* (to film a song). Mastering **word stress rules** makes Oral English questions effortless!',
    definitions: [
      {term: 'Syllable', meaning: 'Single uninterrupted pronunciation unit containing **one vowel sound**.'},
      {term: 'Primary Stress', meaning: 'The **strongest beat** inside a multi-syllable word.'},
      {term: 'Emphatic Stress', meaning: 'Highlighting **one key word** inside a sentence to contrast meaning or answer a specific question.'},
    ],
    formulas: [
      {label: 'Magic Suffix Stress Rule', expression: '-tion / -sion / -ic / -ial  ->  Stress SYLLABLE RIGHT BEFORE suffix!', notes: 'Example: *edu-**CA**-tion*, *eco-**NO**-mic*, *re-**VI**-sion*, *com-**MER**-cial*!'},
    ],
    sections: [
      {
        heading: 'The -ity / -ate / -gy Rule',
        paragraphs: [
          'Words ending in **-ity, -gy, -phy, -cy** stress the **3rd syllable from the end**: *u-ni-**VER**-si-ty*, *bi-**O**-lo-gy*, *pho-**TO**-gra-phy*, *de-**MO**-cra-cy*.',
        ],
      },
      {
        heading: 'Mastering Emphatic Stress Questions',
        paragraphs: [
          'If a sentence stresses **JOHN**: ***"JOHN*** *bought a red car yesterday."* — pick the question that **CONTRADICTS "JOHN"**: ***Did Mary buy a red car yesterday?*** (The right exam answer ALWAYS contradicts the CAPS word!)',
        ],
      },
    ],
    typesList: [
      {name: '2-Syllable Nouns', description: 'Usually **1st syllable** stressed.', example: 'TA-ble, DO-ctor, EX-port (noun).'},
      {name: '2-Syllable Verbs', description: 'Usually **2nd syllable** stressed.', example: 'be-GIN, for-GET, ex-PORT (verb).'},
      {name: 'Emphatic Stress', description: 'Sentence contrast on one bolded word.', example: 'Ada walked HOME (not to school!).'},
    ],
    characteristics: [
      'Count syllables by **vowel sounds**, NOT written vowel letters (*"came"* = 1 syllable, silent `e`!).',
      'Weak unstressed syllables often shrink to the **schwa /ə/**.',
      'In emphatic stress exams, pick the question offering an **alternative to the stressed word**.',
    ],
    advantages: [
      'Boosts clear international pronunciation and unlocks guaranteed Oral English marks.',
    ],
    disadvantages: [
      'Counting silent letters as syllables or misreading noun/verb stress drops easy marks.',
    ],
    table: {
      title: 'Noun vs Verb Stress Pairs',
      headers: ['Word', 'Noun Stress (1st)', 'Verb Stress (2nd)'],
      rows: [
        ['record', '**RE**-cord (album/file)', 're-**CORD** (capture audio)'],
        ['present', '**PRE**-sent (gift)', 'pre-**SENT** (offer/show)'],
        ['export', '**EX**-port (goods sold out)', 'ex-**PORT** (sell abroad)'],
        ['permit', '**PER**-mit (licence)', 'per-**MIT** (allow)'],
        ['import', '**IM**-port (goods brought in)', 'im-**PORT** (buy abroad)'],
      ],
    },
    diagram: {
      title: 'Suffix Stress Pull Pointer',
      ascii:
        '   e - du - [ CA ] - tion      (Stress right BEFORE -tion!)\n' +
        '   bi - [ O ] - lo - gy        (3rd from end for -gy / -ity!)\n' +
        '   de - [ MO ] - cra - cy       (3rd from end for -cy!)',
      description: 'Beat-marker guide highlighting primary stressed syllables triggered by -tion, -gy, and -cy endings.',
    },
    workedExamples: [
      {
        problem: 'Emphatic stress: "Tunde travelled to KANO yesterday." Which question matches best?',
        steps: [
          'Stressed word is "KANO" (the destination).',
          'Pick the question changing ONLY the destination: "Did Tunde travel to Lagos yesterday?"',
        ],
        answer: '**Did Tunde travel to Lagos yesterday?**',
      },
    ],
    keyPoints: [
      'Count syllables by **vowel sounds**, ignoring silent **-e**.',
      '**-tion / -sion / -ic**: stress **immediately before** suffix.',
      '**-ity / -gy / -cy**: stress **3rd syllable from end**.',
      '2-syllable **nouns → 1st**; **verbs → 2nd** (*PRE-sent / pre-SENT*).',
    ],
    topicSummary: 'English rhythm hinges on syllable count, predictable suffix stress patterns (-tion, -ic, -ity), noun/verb stress shifts, and contrastive emphatic stress.',
    practiceQuestions: [
      {question: 'Mark primary stress in CAPS: education, biology, commercial.', answer: 'edu-CA-tion, bi-O-lo-gy, com-MER-cial.'},
      {question: 'How many syllables are in "banana", "make", "electricity"?', answer: 'banana = 3; make = 1; electricity = 5.'},
      {question: 'Distinguish stress between "export" as a noun and as a verb.', answer: 'Noun: EX-port; Verb: ex-PORT.'},
      {question: 'Which syllable receives stress in "democracy"?', answer: '2nd syllable: de-MO-cra-cy.'},
      {question: 'Write the matching emphatic question for: "MUM baked the cake."', answer: 'Did Dad (or someone else) bake the cake?'},
      {question: 'Why does "plate" have only one syllable even though it has two vowel letters?', answer: 'Because the final "e" is silent, leaving only one vowel sound (/eɪ/).'},
    ],
  },
  {
    id: 'jss2-english-t3-s6',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'english',
    order: 6,
    title: 'Prose Appreciation & Characterization',
    summary: 'Analysing plot stages (Freytag’s arc), round vs flat characters, setting, theme, point of view, and proving character traits with text evidence.',
    readMinutes: 12,
    notes: [
      '**Prose** = ordinary flowing sentences and paragraphs (novels, short stories, biographies).',
      'Core elements: **Plot, Characters, Setting (time + place), Theme (central message), Point of View**.',
      'Prove **character traits** with **actions, dialogue, and choices** — never drop labels with zero proof!',
    ],
    introduction:
      'Why do we cheer for brave heroes and dislike greedy tricksters inside Nigerian novels? Authors build living people through **characterization** and weave unforgettable events across a classic **five-stage plot arc**!',
    definitions: [
      {term: 'Characterization', meaning: 'Methods an author uses to **reveal a character’s personality** (actions, speech, thoughts, others’ reactions).'},
      {term: 'Theme', meaning: 'The **central life message** or lesson running through a story (*greed destroys, honesty pays*).'},
      {term: 'Climax', meaning: 'Highest **turning point of tension** where the main conflict faces decision.'},
    ],
    formulas: [
      {label: 'Point-Evidence-Explain (PEE)', expression: 'Trait (Point)  +  Story Action (Evidence)  +  Meaning (Explain)', notes: 'Example: *Okonkwo is **diligent** (P) because he farms early daily (E), showing determination (Ex).*'},
    ],
    sections: [
      {
        heading: 'Direct vs Indirect Characterization',
        paragraphs: [
          'In **direct characterization**, the author tells you outright (*"Bola was generous."*). In **indirect characterization** (far richer!), the author *shows* you (*"Bola quietly split her only loaf with the hungry new pupil."*).',
        ],
      },
      {
        heading: 'First-Person vs Third-Person Narration',
        paragraphs: [
          '**First-person** uses **"I / me / my"** (narrator is inside the story). **Third-person omniscient** uses **"he / she / they"** and knows every character’s secret thoughts!',
        ],
      },
    ],
    typesList: [
      {name: 'Protagonist vs Antagonist', description: 'Main central hero vs opposing force/rival.', example: 'Hero seeking justice vs corrupt chief.'},
      {name: 'Round (Dynamic) Character', description: 'Complex, realistic, grows/changes across the story.', example: 'A proud boy learning humility.'},
      {name: 'Flat (Static) Character', description: 'Simple, one dominant trait, stays unchanged.', example: 'A background comic servant.'},
    ],
    characteristics: [
      '**Setting** covers **BOTH place AND time** (e.g., *a rural village in 1960s Nigeria*).',
      '**Plot** moves logically: Exposition → Rising Action → Climax → Falling Action → Resolution.',
      'Themes are universal ideas, **not** just a single character’s name.',
    ],
    advantages: [
      'Deepens empathy, critical judgement, and strong Literature essay grades.',
    ],
    disadvantages: [
      'Retelling the entire story plot instead of answering the question about theme or character loses top marks.',
    ],
    table: {
      title: 'Five Elements of Prose Fiction',
      headers: ['Element', 'Key Question', 'Short Example'],
      rows: [
        ['Plot', 'What happens in sequence?', 'Conflict erupts, peaks, resolves'],
        ['Setting', 'Where and when?', 'Enugu coal town, 1980s'],
        ['Character', 'Who drives the action?', 'Brave, stubborn protagonist'],
        ['Theme', 'What truth does it teach?', 'Honesty triumphs over greed'],
        ['Point of View', 'Who tells the story?', 'First-person ("I") / Third-person ("he/she")'],
      ],
    },
    diagram: {
      title: 'Classic Five-Stage Plot Arc',
      ascii:
        '                        [ Climax ]\n' +
        '                          /    \\\n' +
        '          Rising Action  /      \\  Falling Action\n' +
        '                        /        \\\n' +
        '   [ Exposition ]------/          \\------[ Resolution ]',
      description: 'Mountain-shaped plot pyramid charting exposition, rising tension, climax peak, falling action, and resolution.',
    },
    workedExamples: [
      {
        problem: 'Read: "Even after winning the trophy, Ada walked over to shake her rival’s hand and praised her speed." Identify Ada’s trait and explain.',
        steps: [
          'Notice her action: gracious toward a defeated opponent.',
          'Apply PEE: state trait + quote/cite action.',
        ],
        answer: 'Ada is **sportsmanlike / humble** — shown by congratulating and praising her rival after winning.',
      },
    ],
    keyPoints: [
      'Core prose elements: **Plot, Character, Setting, Theme, Point of View**.',
      '**Round characters** change; **flat characters** stay one-dimensional.',
      'Use **PEE (Point + Evidence + Explain)** for character questions.',
      '**Climax** = peak turning point; **Resolution** = conflict settled.',
    ],
    topicSummary: 'Prose appreciation analyses plot arcs, setting, themes, narration, and character traits — always backing interpretations with specific actions and dialogue from the text.',
    practiceQuestions: [
      {question: 'Name the five main stages of a prose plot.', answer: 'Exposition, rising action, climax, falling action, and resolution.'},
      {question: 'Distinguish between a round (dynamic) and a flat (static) character.', answer: 'A round character is complex and changes during the story; a flat character shows one main trait and stays unchanged.'},
      {question: 'What two things make up the setting of a story?', answer: 'Time (when) and place (where) the story happens.'},
      {question: 'Identify the narration: "I trembled as the gate creaked behind me."', answer: 'First-person point of view (uses "I").'},
      {question: 'Distinguish between protagonist and antagonist.', answer: 'The protagonist is the main character; the antagonist opposes the protagonist.'},
      {question: 'Why must character answers avoid mere plot summary?', answer: 'Markers reward naming specific personality traits backed with short text evidence, not retelling events.'},
    ],
  },
  {
    id: 'jss2-english-t3-s7',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'english',
    order: 7,
    title: 'Drama Reading & Stage Directions',
    summary: 'Understanding playscript format (acts, scenes, dialogue, italics stage directions), tragedy vs comedy, aside/soliloquy, and expressive reading.',
    readMinutes: 11,
    notes: [
      '**Drama** is written specifically to be **PERFORMED on stage** — told mainly through **dialogue and action**!',
      '**Stage directions** (in *italics* or `[brackets]`) instruct actors on **movement, tone, lighting, and props** — do **NOT** read them aloud as speech!',
      '**Acts** divide the whole play; **Scenes** shift **time or location** inside an act.',
    ],
    introduction:
      'Open a novel and the author describes every sigh and thunderstorm. Open a **playscript** and you see crisp names, snappy dialogue, and secret whispered clues inside brackets — **stage directions** that bring a silent page bursting onto a school stage!',
    definitions: [
      {term: 'Stage Directions', meaning: 'Playwright’s *italicised/bracketed* notes guiding **movement, facial expression, sound, props, and exits**.'},
      {term: 'Soliloquy', meaning: 'Speech delivered by a character **alone on stage**, revealing **inner thoughts** aloud.'},
      {term: 'Aside', meaning: 'Short remark whispered **to the audience** unheard by other characters standing nearby.'},
      {term: 'Dramatis Personae', meaning: 'Complete **cast list** of characters printed at the front of a play.'},
    ],
    formulas: [
      {label: 'Playscript Formatting Rule', expression: 'CHARACTER NAME:  [tone/action]  Spoken dialogue (NO quotation marks!)', notes: 'Always watch **tone clues** like *(angrily)* or *(whispering)* when reading aloud!'},
    ],
    sections: [
      {
        heading: 'Three Major Drama Genres',
        paragraphs: [
          '**Comedy** entertains with humour and resolves **happily**. **Tragedy** explores serious loss, flaws, and ends **sadly**. **Tragicomedy** blends both sorrow and cheerful relief.',
        ],
      },
      {
        heading: 'Mini Script Sample',
        paragraphs: [
          '```text\nACT ONE, SCENE TWO\n[Evening. A dimly lit parlour. Rain taps softly on the window.]\n\nTUNDE:  (pacing nervously) Did anyone lock the back gate?\nBOLA:   (calmly folding clothes) I checked it twice before dinner.\n```',
        ],
      },
    ],
    typesList: [
      {name: 'Dialogue', description: 'Conversation between two or more characters.', example: 'Reveals conflict and personality.'},
      {name: 'Monologue / Soliloquy', description: 'One long speech (alone = soliloquy).', example: 'Exposes secret fear or plan.'},
      {name: 'Costumes & Props', description: 'Clothing and portable stage objects.', example: 'Crown, walking stick, lantern.'},
    ],
    characteristics: [
      'No quotation marks around spoken lines.',
      'Stage directions show **how** lines are spoken and **where** actors move.',
      'Dramatic irony happens when the **audience knows a secret** a character does not!',
    ],
    advantages: [
      'Builds confident voice projection, teamwork, empathy, and oral fluency.',
    ],
    disadvantages: [
      'Reading stage directions aloud as dialogue breaks the flow of performance.',
    ],
    table: {
      title: 'Drama vs Prose Quick Comparison',
      headers: ['Feature', 'Prose (Novel)', 'Drama (Play)'],
      rows: [
        ['Main unit', 'Chapters & paragraphs', 'Acts & scenes'],
        ['Speech format', 'Quotation marks (" ")', 'NAME: Dialogue (no quotes)'],
        ['Setting clues', 'Long descriptive paragraphs', 'Brief bracketed stage directions'],
        ['Intended mode', 'Silent individual reading', 'Live stage performance'],
      ],
    },
    diagram: {
      title: 'Hierarchy Inside a Playscript',
      ascii:
        '   [ PLAY ] --> [ ACT I, II, III ] --> [ Scene 1, 2 ]\n' +
        '                                            |\n' +
        '                  +-------------------------+-------------------------+\n' +
        '                  |                                                   |\n' +
        '           [ Dialogue ]                                      [ Stage Directions ]\n' +
        '        (spoken aloud!)                                     (acted — NOT spoken!)',
      description: 'Structural tree breaking a play into acts, scenes, spoken dialogue, and silent acted stage directions.',
    },
    workedExamples: [
      {
        problem: 'In `[Ada enters clutching a torn letter, wiping tears.]`, list two things an actor learns from this stage direction.',
        steps: [
          '1. Prop needed: a torn letter.',
          '2. Action & emotion: enter crying / upset (wiping tears).',
        ],
        answer: 'Required **prop** (torn letter) and **emotion/action** (entering upset and wiping tears).',
      },
    ],
    keyPoints: [
      'Drama = written for **stage performance**; no quotes around dialogue.',
      '**Stage directions** are *acted*, **never spoken aloud**.',
      '**Soliloquy** = alone on stage; **Aside** = brief whisper to audience.',
      '**Comedy** ends happily; **Tragedy** ends in sorrow/loss.',
    ],
    topicSummary: 'Playscripts unite acts, scenes, dialogue, and italicised stage directions to drive live performance across comedy, tragedy, and tragicomedy using soliloquy, aside, and dramatic irony.',
    practiceQuestions: [
      {question: 'What is the purpose of stage directions in a play?', answer: 'They guide actors and directors on movements, tone, facial expression, lighting, sound, and props.'},
      {question: 'Distinguish between a soliloquy and an aside.', answer: 'A soliloquy is a speech by a character alone on stage; an aside is a short remark to the audience unheard by other characters present.'},
      {question: 'What is dramatic irony?', answer: 'When the audience knows an important truth or danger that a character on stage does not know.'},
      {question: 'Differentiate between comedy and tragedy.', answer: 'Comedy is humorous and ends happily; tragedy deals with serious downfall and ends unhappily.'},
      {question: 'What are "props" in drama?', answer: 'Portable objects used on stage by actors (e.g., chair, cup, letter, crown).'},
      {question: 'What does "Exeunt" mean at the end of a scene?', answer: 'Two or more characters (or all characters) leave the stage together.'},
    ],
  },
  {
    id: 'jss2-english-t3-s8',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'english',
    order: 8,
    title: 'JSS2 Comprehensive English Mock',
    summary: 'Full-year JSS2 exam review combining Grammar, Oral English, Comprehension, Summary, Letter/Essay checklists, and 6 answered mock exam questions.',
    readMinutes: 13,
    notes: [
      'Exam success = **Grammar Accuracy** + **Oral Sounds** + **Clear Summary** + **Well-Planned Essays** + **Time Management**!',
      'Always spend **5 min planning** essays and **5 min proofreading** spelling, concord, and punctuation.',
      'Re-read tricky questions **twice** (*"NOT"*, *"EXCEPT"*, *"exact number of sentences"*).',
    ],
    introduction:
      'You have conquered an entire year of **JSS2 English Language** — from noun clauses and diphthongs to passive voice, formal letters, irony, and stage directions! Test your speed and confidence right here with this capstone **Comprehensive Mock Review**.',
    definitions: [
      {term: 'Mechanical Accuracy', meaning: 'Exam grading category checking **spelling, punctuation, capitalization, concord, and tense consistency**.'},
      {term: 'Register', meaning: 'Choosing the exact **level of formality and topic vocabulary** suited to your audience.'},
    ],
    formulas: [
      {label: '60-Minute Paper Time Split', expression: 'Plan: 5 min  |  Draft Essay: 25 min  |  Comp/Summary: 20 min  |  Grammar/Proofread: 10 min', notes: 'Never leave any question blank — **check every line carefully**!'},
    ],
    sections: [
      {
        heading: 'JSS2 Three-Term Master Checklist',
        paragraphs: [
          '**Term 1**: Noun phrases/clauses, pronoun-antecedent agreement, transitive/intransitive verbs, continuous/perfect tenses, adverbial clauses, question tags, 8 diphthongs. **Term 2**: Active/passive voice, direct/reported speech, complex concord, prefixes/suffixes, summary writing, inference, complaint letters, argumentative essays. **Term 3**: Semi-formal letters, speech writing, irony/paradox/oxymoron, proofreading, word/emphatic stress, prose/characterization, drama/stage directions.',
        ],
      },
      {
        heading: 'Top 5 Marks-Saving Exam Habits',
        paragraphs: [
          '1. Check `Yours faithfully,` vs `Yours sincerely,` (`small f / s`!). 2. Match passive **tense + plural subject**. 3. Drop question marks in reported questions. 4. Match **part of speech** for vocab synonyms. 5. Never use *although…but* or *isn’t it?* tags!',
        ],
      },
    ],
    typesList: [
      {name: 'Paper 1 (Objective)', description: 'Lexis, structure, concord, tags, oral sounds.', example: 'Eliminate obviously wrong options first.'},
      {name: 'Paper 2 (Continuous Writing)', description: 'Letters, speeches, argumentative/narrative essays.', example: 'Count paragraphs, check layout & tone.'},
      {name: 'Paper 3 (Comp & Summary)', description: 'Literal/inferential, vocab, own-word summary.', example: 'Strict sentence limit & no mindless lifting.'},
    ],
    characteristics: [
      'Balanced, neat handwriting boosts marker readability.',
      'Number answers clearly to match the question paper.',
      'Always verify **word count** and **format** before closing.',
    ],
    advantages: [
      'Mocks uncover tiny weak spots BEFORE promotion exams and BECE!',
    ],
    disadvantages: [
      'Rushing without proofreading turns easy A-grades into careless B’s.',
    ],
    table: {
      title: 'JSS2 High-Yield Mock Revision Map',
      headers: ['Area', 'Golden Reminder'],
      rows: [
        ['Question Tags', 'I am → aren’t I? | Let’s → shall we? | Never → positive tag'],
        ['Concord', 'One of the boys IS | A number ARE | The number IS'],
        ['Reported Speech', 'Backshift tense + statement order + change time words'],
        ['Oral English', '8 diphthongs | -tion/-ic before suffix | NOUN 1st / VERB 2nd'],
        ['Letters / Speech', 'Formal (2 addr, faithfully) | Semi (1 addr, sincerely) | Speech (vocatives)'],
      ],
    },
    diagram: {
      title: 'Exam Room Success Loop',
      ascii:
        '   [ Read Prompt 2× ] --> [ Plan 5 min ] --> [ Write Clearly ]\n' +
        '          ^                                        |\n' +
        '          +---- [ Final 5-min Proofread ] <--------+',
      description: 'Four-step test-day cycle ensuring prompts are read carefully, essays planned, and mechanical errors corrected.',
    },
    workedExamples: [
      {
        problem: 'Mock Fix: Correct all 4 errors: "Neither Ada nor the boys lost her bag, isn’t it? She asked where was I going."',
        steps: [
          '1. "neither…nor" matches closer plural noun "boys" → "their bags".',
          '2. Tag for negative past statement → "did they?" (NOT "isn’t it?").',
          '3. Reported question uses statement order → "where I was going."',
        ],
        answer: 'Neither Ada nor the boys lost **their bags**, **did they?** She asked **where I was going.**',
      },
    ],
    keyPoints: [
      'Master **tags, concord, passive, reported speech, diphthongs, stress, letters, and summary**.',
      'Plan **5 min** before writing and proofread **5 min** after.',
      'Check **singular/plural**, **tense**, and **format details** on every paper.',
      'Answer every single question clearly and neatly.',
    ],
    topicSummary: 'This JSS2 comprehensive mock review integrates grammar, oral English, comprehension, summary, literature, and writing formats into one actionable exam-readiness toolkit.',
    practiceQuestions: [
      {question: 'Mock Q1 (Tag): "She hardly visits Lagos, ___?"', answer: 'does she?'},
      {question: 'Mock Q2 (Passive): "The students are cleaning the hall."', answer: 'The hall is being cleaned by the students.'},
      {question: 'Mock Q3 (Reported): "Will you help me tomorrow?" he asked Ada.', answer: 'He asked Ada if/whether she would help him the next day.'},
      {question: 'Mock Q4 (Oral): Pick the word with the same vowel sound as "boy" (/ɔɪ/): (A) buy (B) boil (C) boat.', answer: '(B) boil.'},
      {question: 'Mock Q5 (Lit): Identify "The child is father of the man."', answer: 'Paradox.'},
      {question: 'Mock Q6 (Concord): "One of the players (is/are) injured."', answer: 'is.'},
    ],
  },
];
