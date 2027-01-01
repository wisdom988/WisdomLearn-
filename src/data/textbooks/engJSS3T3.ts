import type {LessonTopic} from '../../types';

export const ENG_JSS3_T3_TOPICS: LessonTopic[] = [
  {
    id: 'jss3-english-t3-s1',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'english',
    order: 1,
    title: 'Figures of Speech Full Review',
    summary: 'Identify and distinguish simile, metaphor, personification, hyperbole, irony, oxymoron, paradox, alliteration, and onomatopoeia.',
    readMinutes: 11,
    notes: [
      'Simile compares two unlike things USING "like" or "as". Metaphor states one thing IS another directly (no like/as!).',
      'Personification gives human traits/actions to non-human objects or ideas.',
      'Hyperbole = deliberate exaggeration; Litotes / understatement = playing down via double negative ("not bad").',
      'Oxymoron joins two contradictory words side by side ("bittersweet", "living dead", "open secret").',
      'Alliteration repeats initial consonant SOUNDS; Onomatopoeia imitates actual sounds ("buzz", "bang", "hiss").',
    ],
    introduction:
      'Compare "It rained heavily" with "The angry skies wept a river across the town." Figures of speech paint vivid pictures, pack emotion into single lines, and appear in almost every BECE Literature and Poetry question!',
    definitions: [
      { term: 'Simile / Metaphor', meaning: 'Simile compares using "like/as"; Metaphor equates directly without "like/as".' },
      { term: 'Personification', meaning: 'Giving human feelings, speech, or actions to inanimate things, nature, or animals.' },
      { term: 'Irony', meaning: 'Saying or showing the exact opposite of what is meant or expected.' },
      { term: 'Oxymoron', meaning: 'Two sharply contrasting words placed right next to each other (e.g., "deafening silence").' },
      { term: 'Euphemism', meaning: 'Replacing a harsh or blunt expression with a gentler one (e.g., "passed away" instead of "died").' },
    ],
    formulas: [
      { label: 'Simile vs Metaphor test', expression: 'Contains "like/as" comparison? → Simile | Direct "A is B"? → Metaphor', notes: 'Careful: "I like rice" is NOT a simile — no comparison!' },
    ],
    sections: [
      {
        heading: 'Sound Devices vs Comparison Devices',
        paragraphs: [
          'Sound devices play with the EAR: **alliteration** repeats starting consonant sounds ("Peter Piper picked"), **assonance** repeats internal vowel sounds ("slow road home"), and **onomatopoeia** echoes natural noise ("the snake hissed", "glasses crashed"). Comparison devices play with the MIND: simile, metaphor, personification, and hyperbole.'
        ],
      },
    ],
    typesList: [
      { name: 'Simile', description: 'Compares with like / as.', example: 'Brave as a lion.' },
      { name: 'Metaphor', description: 'Direct comparison (no like/as).', example: 'Time is a thief.' },
      { name: 'Personification', description: 'Human trait to non-human.', example: 'The wind whispered secrets.' },
      { name: 'Hyperbole', description: 'Wild exaggeration.', example: 'I have waited a million years!' },
      { name: 'Oxymoron', description: 'Two opposite words touching.', example: 'Cruel kindness; bitter sweet.' },
      { name: 'Euphemism', description: 'Polite softer wording.', example: 'He passed away peacefully.' },
    ],
    characteristics: [
      'Always test sound devices by SOUND, not just spelling ("calm cat" alliterates; "chat cat" does not!).',
      'Pun = humorous play on words with double meanings.',
    ],
    advantages: [
      'Enriches descriptive essays and unlocks deep literature analysis.',
    ],
    disadvantages: [
      'Confusing oxymoron (two touching words) with paradox (full contradictory sentence) drops precision marks.',
    ],
    table: {
      title: 'Quick Identification Table',
      headers: ['Line Example', 'Figure of Speech', 'Clue'],
      rows: [
        ['Her smile shone like gold.', 'Simile', '"like" comparison'],
        ['The classroom was a zoo.', 'Metaphor', 'Direct "was" equation'],
        ['The stubborn door refused to open.', 'Personification', 'Human trait "refused"'],
        ['It was an open secret.', 'Oxymoron', 'Contradictory pair'],
        ['The bees buzzed loudly.', 'Onomatopoeia', 'Imitates sound'],
        ['He kicked the bucket.', 'Idiom / Euphemism', 'Softer phrasing for death'],
      ],
    },
    diagram: {
      title: 'Oxymoron vs Paradox',
      ascii:
`   OXYMORON = 2 words:     "deafening silence"
   PARADOX  = 1 sentence:  "Less is more." / "The child is father of the man."`,
      description: 'Two opposite words placed side by side form an oxymoron; a full seemingly absurd statement hiding a deeper truth is a paradox.',
    },
    workedExamples: [
      {
        problem: 'Identify the figure of speech: "The flames danced merrily across the dry grass."',
        steps: ['Flames cannot literally dance merrily — human action given to fire.'],
        answer: 'Personification.',
      },
      {
        problem: 'Identify: "What a brilliant idea to leave your umbrella at home during a monsoon!"',
        steps: ['Speaker literally means the opposite (foolish idea).'],
        answer: 'Verbal irony (sarcasm).',
      },
      {
        problem: 'Identify: "Silent stars softly shimmered."',
        steps: ['Repeated initial /s/ consonant sound.'],
        answer: 'Alliteration.',
      },
    ],
    keyPoints: [
      'Simile = like/as; Metaphor = direct IS; Personification = human traits.',
      'Oxymoron = 2 opposite words; Paradox = contradictory truth-filled statement.',
      'Alliteration checks initial SOUNDS, not letters.',
    ],
    topicSummary: 'Figurative language powers vivid storytelling and poetry—distinguishing comparison, contradiction, politeness, and sound devices effortlessly unlocks BECE Literature.',
    practiceQuestions: [
      { question: 'Differentiate between a simile and a metaphor with one example each.', answer: 'Simile uses "like/as" ("fast as lightning"); metaphor equates directly ("she is a star").' },
      { question: 'Identify: "This bag weighs a ton!"', answer: 'Hyperbole (deliberate exaggeration).' },
      { question: 'Identify: "Parting is such sweet sorrow."', answer: 'Oxymoron ("sweet sorrow").' },
      { question: 'Give two examples of onomatopoeia.', answer: 'Buzz, hiss, crash, splash, bang (any sound-imitating words).' },
      { question: 'Replace bluntly with a euphemism: "He was fired from work."', answer: 'He was relieved of his duties / let go.' },
      { question: 'Why is "I like mangoes" NOT a simile?', answer: 'Because "like" acts as a verb meaning enjoy, not comparing two different things.' },
    ],
  },
  {
    id: 'jss3-english-t3-s2',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'english',
    order: 2,
    title: 'Prose Analysis & Theme Essays',
    summary: 'Break down prose texts by plot, setting, characterisation, point of view, conflict, and central themes for BECE Literature.',
    readMinutes: 11,
    notes: [
      'Prose is ordinary narrative writing structured in sentences and paragraphs (novels, short stories, biographies).',
      'Core prose elements: Plot (event chain), Setting (time & place), Characters (protagonist/antagonist), Conflict, Point of View, and Theme.',
      'Plot stages: Exposition → Rising Action → Climax → Falling Action → Resolution.',
      'Theme = central life message (e.g., greed, honesty, forgiveness) — NOT merely a plot retelling!',
    ],
    introduction:
      'Strong literature students never merely retell "what happened next"—they uncover WHY a character behaved foolishly, HOW the setting shaped the conflict, and WHAT universal human truth the author is teaching readers.',
    definitions: [
      { term: 'Protagonist / Antagonist', meaning: 'Protagonist = central hero/main character; Antagonist = force or rival opposing the protagonist.' },
      { term: 'Theme', meaning: 'The central underlying message, moral, or universal idea explored throughout a story.' },
      { term: 'Point of View', meaning: 'The narrative voice: 1st person ("I"), or 3rd person omniscient/limited ("he/she/they").' },
      { term: 'Climax', meaning: 'The turning point of highest tension and drama in a story’s plot.' },
    ],
    formulas: [
      { label: 'Characterisation clue', expression: 'STEAL: Speech, Thoughts, Effect on others, Actions, Looks', notes: 'Always back every character trait with 1 concrete incident from the text!' },
    ],
    sections: [
      {
        heading: 'Answering Theme Essays Without Plot Retelling',
        paragraphs: [
          'State the theme clearly in sentence 1 (e.g., "One major theme is the destructive consequence of greed"). Next, name the exact character and event proving that theme. Finally, link the event back to the lesson readers take away.'
        ],
      },
    ],
    typesList: [
      { name: 'Fiction', description: 'Imagined characters and events.', example: 'Novel, fable, short story' },
      { name: 'Non-Fiction', description: 'Real factual lives and events.', example: 'Biography, autobiography, travelogue' },
      { name: 'Flat vs Round Character', description: 'Simple 1-trait vs complex evolving personality.', example: 'Dynamic hero learning humility' },
    ],
    characteristics: [
      'Written in continuous paragraphs (no verse stanzas or stage directions).',
      'Foreshadowing plants early hints predicting later twists.',
      'Flashbacks jump backward to reveal important background.',
    ],
    advantages: [
      'Teaches empathy, moral judgement, and evidence-backed argumentation.',
    ],
    disadvantages: [
      'Summarising plot without naming themes scores low on Literature essay prompts.',
    ],
    table: {
      title: 'Five Stages of a Classic Plot',
      headers: ['Stage', 'What Happens'],
      rows: [
        ['Exposition', 'Introduces characters, setting, and background'],
        ['Rising Action', 'Conflict grows; obstacles multiply'],
        ['Climax', 'Highest tension & decisive turning point'],
        ['Falling Action', 'Consequences unfold after the climax'],
        ['Resolution', 'Conflict settles; ending revealed'],
      ],
    },
    diagram: {
      title: 'Story Plot Arc',
      ascii:
`              /\\   Climax
             /  \\
            /    \\  Falling Action
   Rising  /      \\______ Resolution
   _______/
   Exposition`,
      description: 'Tension builds from exposition through conflict up to the climax, then winds down cleanly toward resolution.',
    },
    workedExamples: [
      {
        problem: 'Distinguish biography from autobiography in one crisp line.',
        steps: ['Auto- means "self".'],
        answer: 'A biography is a person’s life story written by someone else; an autobiography is written by the person themselves.',
      },
      {
        problem: 'A novel written using "I walked down the dusty path and froze..." uses which point of view?',
        steps: ['Pronoun "I" directly inside story.'],
        answer: 'First-person point of view.',
      },
      {
        problem: 'Explain what "foreshadowing" means in prose.',
        steps: ['Early clues hinting at later disaster or twist.'],
        answer: 'Planting subtle hints early in a story that suggest what will happen later.',
      },
    ],
    keyPoints: [
      'Plot = sequence of events; Theme = central message/lesson.',
      'Use STEAL to analyse characters with textual evidence.',
      'Autobiography = self-written; Biography = written by another.',
    ],
    topicSummary: 'Prose analysis connects plot arcs, settings, conflicts, and character actions directly to central themes using concrete textual evidence.',
    practiceQuestions: [
      { question: 'Name the five main stages of a prose plot in order.', answer: 'Exposition, rising action, climax, falling action, and resolution.' },
      { question: 'Distinguish between protagonist and antagonist.', answer: 'The protagonist is the main central character; the antagonist is the rival or force opposing them.' },
      { question: 'What is the difference between setting and theme?', answer: 'Setting is the time and place where the story happens; theme is the story’s central underlying message or idea.' },
      { question: 'State one advantage of third-person omniscient narration.', answer: 'The narrator knows and can reveal the thoughts and feelings of multiple characters across different locations.' },
      { question: 'Define flashback in prose.', answer: 'An interruption in chronological order jumping back to show an earlier event explaining present circumstances.' },
      { question: 'Why should a character-analysis essay quote or cite specific incidents?', answer: 'Concrete actions prove your claim about the character’s traits instead of leaving unsupported guesses.' },
    ],
  },
  {
    id: 'jss3-english-t3-s3',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'english',
    order: 3,
    title: 'Drama Text Review & Stagecraft',
    summary: 'Master dramatic terms—dialogue, monologue, soliloquy, aside, stage directions, tragedy, comedy—and read play excerpts confidently.',
    readMinutes: 10,
    notes: [
      'Drama is written specifically to be PERFORMED aloud by actors on stage in Acts and Scenes.',
      'Dialogue drives action directly; Stage directions (in italics/brackets) guide movement, lighting, and tone—they are NOT read aloud!',
      'Soliloquy = character speaks inner thoughts ALONE on stage; Aside = brief remark meant for audience, unheard by other characters beside them.',
      'Tragedy ends in downfall/death of a noble hero (often via a tragic flaw); Comedy uses humour and ends happily.',
    ],
    introduction:
      'Unlike a novel narrated silently in your head, a play comes alive with spoken voices, costumes, props, lighting, and sudden whispers to the audience! Recognising exact stagecraft terms wins quick marks across BECE Drama.',
    definitions: [
      { term: 'Soliloquy', meaning: 'A speech delivered by a character alone on stage revealing private inner thoughts to the audience.' },
      { term: 'Aside', meaning: 'A short comment whispered by a character to the audience, unheard by other characters standing nearby.' },
      { term: 'Dramatic Irony', meaning: 'When the audience knows an important secret that the characters on stage do not yet know.' },
      { term: 'Props', meaning: 'Portable physical objects used on stage by actors (e.g., crown, sword, letter, lantern).' },
    ],
    formulas: [
      { label: 'Soliloquy vs Aside vs Monologue', expression: 'Monologue = others listen | Soliloquy = alone | Aside = whisper past others', notes: 'Guaranteed BECE objective favourite!' },
    ],
    sections: [
      {
        heading: 'Reading Stage Directions & Structure',
        paragraphs: [
          'Plays split into large **Acts** divided into smaller **Scenes** (each scene marks a change in time or place). Italicised **stage directions** instruct actors where to stand, when to exit, or how to speak (*shouting angrily*, *hiding behind curtain*). Notice **costumes** define character identity while **props** aid specific actions.'
        ],
      },
    ],
    typesList: [
      { name: 'Tragedy', description: 'Serious tone, tragic flaw, sad downfall.', example: 'Hero ruined by hubris/pride' },
      { name: 'Comedy', description: 'Humorous misunderstandings, happy ending.', example: 'Trickster caught out and forgiven' },
      { name: 'Tragicomedy', description: 'Blends serious tension with humorous relief.', example: 'Near-disaster resolving happily' },
    ],
    characteristics: [
      'Dialogue + stage directions replace prose narration.',
      'Dramatic irony builds intense audience suspense.',
      'Dramatis personae lists the cast at the front of a play.',
    ],
    advantages: [
      'Active performance makes moral lessons vivid and unforgettable.',
    ],
    disadvantages: [
      'Ignoring italicised stage directions misses hidden clues about tone and emotion.',
    ],
    table: {
      title: 'Key Drama Speech Types',
      headers: ['Term', 'Who Else Is on Stage?', 'Who Hears It?'],
      rows: [
        ['Dialogue', 'Two or more characters', 'Characters & audience'],
        ['Monologue', 'Usually others present', 'Characters & audience'],
        ['Soliloquy', 'Character is ALONE', 'Audience ONLY'],
        ['Aside', 'Others present nearby', 'Audience ONLY (ignored by others)'],
      ],
    },
    diagram: {
      title: 'Simple Stage Layout Terms',
      ascii:
`            [ Back / Upstage (away from audience) ]
            [ Stage Left ]  [ Centre ]  [ Stage Right ]
            [ Front / Downstage (closest to audience) ]
                       ( Audience Seats )`,
      description: 'Stage left and right are always named from the ACTOR’s perspective facing the audience.',
    },
    workedExamples: [
      {
        problem: 'Identify the device: In a play, the audience watches a thief hide poison in a cup before the trusting king enters and drinks it.',
        steps: ['Audience knows a danger hidden from the king on stage.'],
        answer: 'Dramatic irony.',
      },
      {
        problem: 'What is the difference between a playwright and an actor?',
        steps: ['Playwright crafts the script; actor performs a role.'],
        answer: 'A playwright writes the play script; an actor performs a character’s role on stage.',
      },
      {
        problem: 'Give two functions of stage directions inside a printed script.',
        steps: ['Think about movement and vocal tone.'],
        answer: 'Direct actors’ movements/entrances/exits and show emotion, facial expression, lighting, or sound effects.',
      },
    ],
    keyPoints: [
      'Playwright writes plays (note spelling: w-r-i-g-h-t!).',
      'Soliloquy = alone; Aside = whispered secret past other actors.',
      'Stage directions guide action/tone and are not spoken aloud.',
      'Dramatic irony = audience knows what characters do not.',
    ],
    topicSummary: 'Understanding dramatic speeches, stage directions, props, irony, and genre divides (tragedy vs comedy) turns playscripts into vivid, exam-ready texts.',
    practiceQuestions: [
      { question: 'Spell and define "playwright".', answer: 'Playwright (p-l-a-y-w-r-i-g-h-t): the author who writes a dramatic play.' },
      { question: 'Distinguish between a soliloquy and an aside.', answer: 'A soliloquy is spoken aloud by a character alone on stage; an aside is a brief remark to the audience unheard by other characters present.' },
      { question: 'What is a tragic flaw?', answer: 'A character weakness (like excessive pride, anger, or greed) that causes a tragic hero’s downfall.' },
      { question: 'What is the difference between a costume and a prop?', answer: 'A costume is clothing/makeup worn to portray a character; a prop is a movable object handled on stage (e.g., book, sword, cup).' },
      { question: 'What is the "dramatis personae"?', answer: 'The list of characters (cast) printed at the beginning of a play.' },
      { question: 'Define comic relief inside a tragedy.', answer: 'A brief humorous scene or witty remark inserted into a serious tragedy to ease audience tension momentarily.' },
    ],
  },
  {
    id: 'jss3-english-t3-s4',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'english',
    order: 4,
    title: 'Poetry Devices & Mood Analysis',
    summary: 'Analyse poetic form (stanzas, rhyme scheme ABAB, rhythm, free verse), diction, imagery, tone, and mood cleanly.',
    readMinutes: 10,
    notes: [
      'Poems group lines into STANZAS (couplet = 2, tercet = 3, quatrain = 4 lines).',
      'Mark rhyme scheme by assigning letter "a" to line 1’s end sound, repeating letters for matching sounds (e.g., abab, aabb).',
      'Tone = the POET’s attitude toward the topic (bitter, joyful, mocking, hopeful).',
      'Mood = the emotional FEELING stirred inside the READER (sad, tense, peaceful, nostalgic).',
      'Imagery appeals to the 5 senses (sight, sound, smell, taste, touch).',
    ],
    introduction:
      'Every poem packs a novel’s worth of feeling into just a dozen tightly crafted lines! Checking stanza form, rhyme scheme letters, sensory imagery, and poet’s tone unlocks unseen poems quickly and confidently.',
    definitions: [
      { term: 'Stanza', meaning: 'A grouped block of lines separated by blank space within a poem (like a paragraph in prose).' },
      { term: 'Rhyme Scheme', meaning: 'The repeating pattern of end-line rhyming sounds labelled with lowercase letters (e.g., abab, aabb).' },
      { term: 'Enjambment', meaning: 'A poetic line continuing straight into the next line without end punctuation.' },
      { term: 'Tone vs Mood', meaning: 'Tone = writer’s attitude; Mood = reader’s resulting emotional atmosphere.' },
    ],
    formulas: [
      { label: 'Common stanza lengths', expression: '2 lines = Couplet | 4 lines = Quatrain | 14 lines = Sonnet', notes: 'Easy guaranteed Literature recall.' },
    ],
    sections: [
      {
        heading: 'How to Map Any Unseen Poem’s Rhyme Scheme',
        paragraphs: [
          'Pronounce ONLY the final word of each line. Label line 1 **a**. If line 2 rhymes with line 1, label it **a**; if not, label it **b**. Continue line by line—never guess by spelling!'
        ],
      },
    ],
    typesList: [
      { name: 'Lyric Poem', description: 'Short, musical, expresses personal emotion.', example: 'Love or nature lyric' },
      { name: 'Narrative Poem', description: 'Tells a full story in verse.', example: 'Ballad or epic' },
      { name: 'Elegy / Dirge', description: 'Mourns someone who has passed away.', example: 'Funeral lament' },
      { name: 'Free Verse', description: 'No fixed rhyme scheme or strict metre.', example: 'Modern conversational verse' },
    ],
    characteristics: [
      'Persona = the imaginary speaker inside the poem (not always the poet!).',
      'Imagery uses vivid sensory words (crisp smoke, roaring thunder, velvet dark).',
      'Alliteration and rhythm create musical flow aloud.',
    ],
    advantages: [
      'A systematic checklist removes fear of unseen BECE poems.',
    ],
    disadvantages: [
      'Confusing poet’s name with the poem’s persona loses subtle analysis points.',
    ],
    table: {
      title: 'Common Poetic Forms & Devices',
      headers: ['Term', 'Meaning / Length'],
      rows: [
        ['Couplet', '2 rhyming lines (aa)'],
        ['Quatrain', '4-line stanza (abab / aabb / abcb)'],
        ['Sonnet', '14-line structured poem'],
        ['Ode', 'Poem praising a person, place, or ideal'],
        ['Elegy / Dirge', 'Poem mourning death or loss'],
      ],
    },
    diagram: {
      title: 'Mapping Rhyme Scheme Step by Step',
      ascii:
`   The morning sun begins to glow,    (a)
   And paints the river banks in gold; (b)
   Soft harmattan begins to blow,     (a)
   Awaking stories yet untold.        (b)  => Scheme: abab!`,
      description: 'Matching sounds (glow/blow = a; gold/untold = b) produce an alternating abab quatrain.',
    },
    workedExamples: [
      {
        problem: 'Read the 4 lines in the diagram above. Identify (a) its stanza type, (b) rhyme scheme, and (c) mood.',
        steps: ['4 lines = quatrain; glow/blow = a, gold/untold = b; warm morning scenery = peaceful/hopeful mood.'],
        answer: '(a) Quatrain; (b) abab; (c) Peaceful / cheerful / hopeful mood.',
      },
      {
        problem: 'State the difference between an elegy and an ode.',
        steps: ['Elegy mourns loss; ode praises/celebrates.'],
        answer: 'An elegy mourns the dead; an ode celebrates or praises a person, object, or event.',
      },
      {
        problem: 'What is "enjambment"?',
        steps: ['Line flows right past its end without a comma or period.'],
        answer: 'Continuation of a sentence or phrase seamlessly from one verse line into the next with no end punctuation.',
      },
    ],
    keyPoints: [
      'Couplet = 2 lines; Quatrain = 4 lines; Sonnet = 14 lines.',
      'Tone = poet’s attitude; Mood = reader’s feeling.',
      'Always map rhyme scheme by final SOUND, never spelling.',
    ],
    topicSummary: 'Poetry blends stanza shape, sound patterns, imagery, tone, and persona into dense emotional art—reading those five signals unlocks any unseen BECE poem.',
    practiceQuestions: [
      { question: 'What is a stanza of four lines called?', answer: 'A quatrain.' },
      { question: 'How many lines does a traditional sonnet contain?', answer: '14 lines.' },
      { question: 'Distinguish between tone and mood in poetry.', answer: 'Tone is the poet’s attitude toward the subject; mood is the emotional feeling created in the reader.' },
      { question: 'What is free verse?', answer: 'Poetry written without a regular rhyme scheme or fixed metrical beat.' },
      { question: 'Give one type of poem written to mourn a dead person.', answer: 'An elegy or dirge.' },
      { question: 'Who is the "persona" of a poem?', answer: 'The voice or character speaking inside the poem (not necessarily the poet in real life).' },
    ],
  },
  {
    id: 'jss3-english-t3-s5',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'english',
    order: 5,
    title: 'Lexis & Structure Speed Tests',
    summary: 'Spot instant preposition collocations, question tags, near-synonyms, antonyms, and confusable word pairs used heavily in BECE Paper I.',
    readMinutes: 11,
    notes: [
      'Fixed prepositions: guilty OF, accused OF, jealous OF, proud OF, afraid OF, congratulate ON, insist ON, depend ON, prefer X TO Y, comply WITH.',
      'Question tags flip polarity: positive statement → negative tag; negative statement → positive tag ("He came, didn’t he?").',
      'Watch negative words inside statements: seldom, rarely, hardly, scarcely, barely take a POSITIVE tag!',
      'Confusable pairs: affect (verb) vs effect (noun); advice (noun) vs advise (verb); lose vs loose; stationery (paper) vs stationary (still).',
    ],
    introduction:
      'BECE Lexis & Structure moves rapidly! Memorising the top fixed prepositions, question-tag flips, and Nigerian English collocation traps lets you blaze through 30 objective items accurately with time to spare.',
    definitions: [
      { term: 'Collocation', meaning: 'Words that naturally partner together in standard English (e.g., "congratulate someone ON", "commit a crime").' },
      { term: 'Question Tag', meaning: 'A short auxiliary-plus-pronoun mini-question tacked onto a statement for confirmation.' },
      { term: 'Antonym / Synonym', meaning: 'Antonym = opposite meaning; Synonym = nearest similar meaning.' },
    ],
    formulas: [
      { label: 'Question-tag rule', expression: 'Positive → Negative tag  |  Negative → Positive tag', notes: 'E.g., "I am late, AREN’T I?" | "He rarely smiles, DOES he?"' },
    ],
    sections: [
      {
        heading: 'High-Frequency Nigerian English Fixes',
        paragraphs: [
          'Watch out for common spoken habits that exams penalise: "return back" ❌ → **return**; "discuss about" ❌ → **discuss**; "comprise of" ❌ → **comprise / consist of**; "prefer rice than beans" ❌ → **prefer rice TO beans**; "congratulate for" ❌ → **congratulate ON**!'
        ],
      },
    ],
    typesList: [
      { name: 'Fixed Prepositions', description: 'Non-negotiable word pairs.', example: 'guilty of, abide by, comply with' },
      { name: 'Question Tags', description: 'Match helping verb + flip polarity.', example: 'Let’s go, shall we?' },
      { name: 'Confusable Homophones', description: 'Sound alike, spelled differently.', example: 'stationery (pens) vs stationary (parked)' },
    ],
    characteristics: [
      'Seldom/hardly/never trigger POSITIVE question tags.',
      '"I am..." takes tag "aren’t I?" (never "amn’t I?").',
      '"Let’s..." takes tag "shall we?".',
    ],
    advantages: [
      'Quick pattern recognition saves huge time on objective Paper I.',
    ],
    disadvantages: [
      'Translating directly from local speech causes preposition slips ("discuss about").',
    ],
    table: {
      title: 'Must-Know Confusable Pairs',
      headers: ['Word A', 'Meaning', 'Word B', 'Meaning'],
      rows: [
        ['affect', 'verb: to influence', 'effect', 'noun: result/impact'],
        ['advice', 'noun: guidance', 'advise', 'verb: to counsel'],
        ['stationery', 'pens, books, paper', 'stationary', 'not moving (still)'],
        ['lose', 'verb: misplace', 'loose', 'adj: not tight'],
        ['principal', 'school head / main', 'principle', 'moral rule / law'],
      ],
    },
    diagram: {
      title: 'Question Tag Flip Flow',
      ascii:
`   [She has finished,]  (+)  --->  [hasn’t she?]  (−)
   [He hardly sleeps,]  (−)  --->  [does he?]     (+)`,
      description: 'Match the auxiliary verb (or insert do/does/did) and flip positive ↔ negative.',
    },
    workedExamples: [
      {
        problem: 'Pick right preposition: "He prefers yam ____ rice." (than / to / over)',
        steps: ['Fixed collocation: "prefer A TO B".'],
        answer: 'to.',
      },
      {
        problem: 'Add the correct question tag: "Ada seldom misses assembly, ____?"',
        steps: ['"seldom" makes the statement negative → use POSITIVE tag with present simple "does".'],
        answer: 'does she?',
      },
      {
        problem: 'Choose: "The rain did not ____ (affect/effect) the match."',
        steps: ['Need a verb after "did not" → "affect".'],
        answer: 'affect.',
      },
    ],
    keyPoints: [
      'Congratulate ON; prefer TO; comply WITH; guilty OF; discuss (no "about"!).',
      'Seldom/rarely/hardly/never → POSITIVE question tag.',
      'I am → aren’t I? | Let’s → shall we?',
      'Stationery = paper (e-r-y); Stationary = still (a-r-y).',
    ],
    topicSummary: 'Speed tests reward drilling fixed prepositions, question tags, confusable word pairs, and standard English collocations until right choices jump off the page.',
    practiceQuestions: [
      { question: 'Fill preposition: "All candidates must comply ____ the exam rules."', answer: 'with.' },
      { question: 'Fill preposition: "We congratulated him ____ his victory."', answer: 'on.' },
      { question: 'Add question tag: "Let’s leave early, ____?"', answer: 'shall we?' },
      { question: 'Add question tag: "I am taller than you, ____?"', answer: 'aren’t I?' },
      { question: 'Choose: "I bought envelopes from the ____ (stationary/stationery) shop."', answer: 'stationery.' },
      { question: 'Correct: "They discussed about the problem for an hour."', answer: 'They discussed the problem for an hour.' },
    ],
  },
  {
    id: 'jss3-english-t3-s6',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'english',
    order: 6,
    title: 'Cloze Passages Practice',
    summary: 'Fill numbered blank passages accurately using surrounding register clues, grammar agreement, collocations, and overall flow.',
    readMinutes: 10,
    notes: [
      'A cloze passage removes key content/grammar words from a continuous paragraph on one theme (farming, health, banking, law).',
      'ALWAYS read the ENTIRE passage once before filling blank #1 — later sentences often reveal earlier blanks!',
      'Check three filters on every option: (1) Theme/Register fit, (2) Grammar/Tense/Article fit, (3) Natural collocation.',
      'Re-read the finished passage smoothly aloud in your mind to catch any awkward bump.',
    ],
    introduction:
      'Think of a cloze passage like a jigsaw puzzle where surrounding sentences reveal the exact shape of every missing piece! Combining field vocabulary with sharp grammar filters locks in 10/10 cloze scores.',
    definitions: [
      { term: 'Cloze Passage', meaning: 'A coherent text with strategically deleted words testing vocabulary register, collocation, and contextual grammar.' },
      { term: 'Context Clue', meaning: 'Neighbouring words, pronouns, or ideas revealing the precise missing word.' },
    ],
    formulas: [
      { label: '3-filter cloze test', expression: 'Register fit + Grammar fit + Collocation fit = Exact word!', notes: 'If an option fails ANY one filter, eliminate it immediately.' },
    ],
    sections: [
      {
        heading: 'Worked Mini-Cloze (Banking Register)',
        paragraphs: [
          '"To open a savings __1__ at the bank, a customer fills an application form and makes an initial __2__. Money can later be withdrawn using a cheque or an ATM __3__. Every holder receives a monthly __4__ showing all credits and __5__."',
          'Clues: "savings" → account; "initial" → deposit; "ATM" → card; "monthly ... credits" → statement / debits!'
        ],
      },
    ],
    typesList: [
      { name: 'Register Blanks', description: 'Field-specific nouns/verbs.', example: 'deposit, withdrawal, statement' },
      { name: 'Grammar Blanks', description: 'Prepositions, articles, pronouns, linkers.', example: 'an, on, although, whose' },
    ],
    characteristics: [
      'Never stop after filling blanks blindly — re-read end to end!',
      'Check "a" vs "an" right before a blank for instant vowel/consonant clues.',
    ],
    advantages: [
      'Builds integrated reading, vocabulary, and grammar fluency simultaneously.',
    ],
    disadvantages: [
      'Answering sentence-by-sentence without reading the full passage traps students on pronoun/theme links.',
    ],
    table: {
      title: 'Cloze Elimination Checklist',
      headers: ['Check', 'Question to Ask'],
      rows: [
        ['1. Theme', 'Does this word belong in banking/health/law/farming?'],
        ['2. Grammar', 'Does it fit singular/plural, tense, and "a/an"?'],
        ['3. Collocation', 'Do native speakers actually pair these two words?'],
      ],
    },
    diagram: {
      title: '3-Pass Cloze Routine',
      ascii:
`   [1. Full Read (no guessing)] -> [2. Fill Clear Blanks First]
                                              |
           [3. Re-read Whole Text Cleanly] <--+`,
      description: 'Filling unmistakable blanks first turns remaining tough blanks into easy context matches.',
    },
    workedExamples: [
      {
        problem: 'Solve blanks 1–5 in the banking mini-cloze above.',
        steps: ['Apply register & collocation filters to each sentence.'],
        answer: '1. account  2. deposit  3. card  4. statement  5. debits.',
      },
      {
        problem: 'Health mini-cloze: "The doctor examined the ____ and wrote a ____ for malaria drugs."',
        steps: ['Hospital register pair: person treated + written drug order.'],
        answer: 'patient ... prescription.',
      },
      {
        problem: 'Check article clue: "He was given ____ honest answer." (a / an)',
        steps: ['"honest" starts with a silent h → vowel sound /ɒ/!'],
        answer: 'an.',
      },
    ],
    keyPoints: [
      'Read the entire passage FIRST before filling blank #1.',
      'Apply Register + Grammar + Collocation filters.',
      'Check vowel-sound clues ("a/an") right before each blank.',
    ],
    topicSummary: 'Approaching cloze passages with full-text reading and three crisp elimination filters makes banking, health, legal, and school-life blanks effortless.',
    practiceQuestions: [
      { question: 'Why must you read the whole cloze passage before filling any blank?', answer: 'Later sentences often clarify the theme, tense, or exact pronoun clue needed for earlier blanks.' },
      { question: 'Fill farming blank: "Before sowing, the farmer cleared the weeds and applied ____ to enrich the soil."', answer: 'fertilizer (or manure).' },
      { question: 'Fill law blank: "After losing the case, the defendant filed an ____ to a higher court."', answer: 'appeal.' },
      { question: 'Fill article clue: "She is ____ university student." (a / an)', answer: 'a ("university" starts with consonant sound /j/, "you").' },
      { question: 'Name the three filters used to verify a cloze answer.', answer: 'Register/theme fit, grammar/tense fit, and natural collocation fit.' },
      { question: 'Fill medical blank: "A nurse measured the child’s temperature with a ____."', answer: 'thermometer.' },
    ],
  },
  {
    id: 'jss3-english-t3-s7',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'english',
    order: 7,
    title: 'BECE Paper I Objective Mock',
    summary: 'Practise an integrated Paper I speed mock spanning comprehension, lexis & structure, oral English rhymes/stress, and literature basics.',
    readMinutes: 12,
    notes: [
      'Paper I mixes comprehension, cloze, lexis & structure, oral English, and literature in a tight time window.',
      'Read every instruction carefully—watch for "MOST NEARLY OPPOSITE" (antonym!) vs "NEAREST IN MEANING" (synonym!)!',
      'Whisper oral English options quietly to hear exact vowel/consonant sounds and rhymes.',
      'Save 5 spare minutes to verify every OMR shading matches your intended letter A–D.',
    ],
    introduction:
      'More BECE Paper I marks are lost to misreading "opposite in meaning" as "same meaning" than to hard grammar! This focused mock sharpens attention to instructions, pacing, and multi-skill switching.',
    definitions: [
      { term: 'Nearest in Meaning', meaning: 'Synonym — closest word matching context.' },
      { term: 'Nearly Opposite', meaning: 'Antonym — word contrasting directly with the underlined target.' },
    ],
    formulas: [
      { label: 'Instruction safeguard', expression: 'Circle OPPOSITE or NEAREST in bold pencil BEFORE reading options!', notes: 'Takes 1 second, prevents tragic flips.' },
    ],
    sections: [
      {
        heading: 'Time-Allocation Plan for Paper I',
        paragraphs: [
          'Tackle quick Lexis/Oral items briskly (~30–40 s each), read comprehension/cloze steadily, skip any stubborn item on Pass 1 with a light dot, and return calmly on Pass 2. Keep an eye on the final 5-minute bubble check!'
        ],
      },
    ],
    typesList: [
      { name: 'Synonyms / Antonyms', description: 'Check prompt polarity twice.', example: 'scarce ↔ abundant (antonym)' },
      { name: 'Oral English', description: 'Sound over spelling.', example: 'rhyme + emphatic stress' },
      { name: 'Concord & Modals', description: 'Quick rule check.', example: 'each = singular; must + base' },
    ],
    characteristics: [
      'Zero unanswered bubbles.',
      'Prompt-polarity circled on every synonym/antonym block.',
    ],
    advantages: [
      'Builds calm automatic speed before actual BECE day.',
    ],
    disadvantages: [
      'Rushing blindly misreads "NOT" and "OPPOSITE".',
    ],
    table: {
      title: 'Quick Mock Diagnostic Check',
      headers: ['Section', 'Top Watch-Out'],
      rows: [
        ['Antonyms / Synonyms', 'Circle "OPPOSITE" vs "NEAREST"'],
        ['Oral English', 'Pronounce aloud silently; ignore spelling'],
        ['Question Tags', 'Flip +/−; check seldom/hardly'],
        ['Literature Terms', 'Watch oxymoron vs paradox; soliloquy vs aside'],
      ],
    },
    diagram: {
      title: 'Paper I Exam-Room Flow',
      ascii:
`   [Circle Instructions] -> [Pass 1: Sure Hits] -> [Pass 2: Tricky Qs]
                                                         |
                         [5-Min OMR Shade Audit] <-------+`,
      description: 'Staying systematic keeps accuracy steady right down to the final bell.',
    },
    workedExamples: [
      {
        problem: 'Mock Item (OPPOSITE): "The trader is very generous to apprentices." (stingy / kind / loud / clever)',
        steps: ['Instruction = OPPOSITE of generous.'],
        answer: 'stingy.',
      },
      {
        problem: 'Mock Item (Oral): Pick the word with the same vowel sound as "cup": (a) put (b) love (c) fool (d) pull.',
        steps: ['/ʌ/ sound in "cup" matches "love" (/lʌv/).'],
        answer: '(b) love.',
      },
      {
        problem: 'Mock Item (Concord): "One of the girls ____ (has/have) lost her badge."',
        steps: ['Subject is singular "One".'],
        answer: 'has.',
      },
    ],
    keyPoints: [
      'Always circle OPPOSITE vs NEAREST in instructions.',
      'Match sounds, never spellings, in Oral English.',
      'Verify every OMR bubble before closing booklet.',
    ],
    topicSummary: 'Combining brisk multi-topic fluency with careful instruction checking and a final OMR audit maximises BECE Paper I English scores.',
    practiceQuestions: [
      { question: 'Nearest in meaning to "reluctant": (a) eager (b) unwilling (c) bold (d) angry.', answer: '(b) unwilling.' },
      { question: 'Opposite in meaning to "permanent": (a) steady (b) temporary (c) firm (d) strong.', answer: '(b) temporary.' },
      { question: 'Complete: "He accused the boy ____ stealing the ruler."', answer: 'of.' },
      { question: 'Choose right tag: "You haven’t seen my keys, ____?"', answer: 'have you?' },
      { question: 'Which word rhymes with "weight": (a) height (b) bite (c) gate (d) wheat?', answer: '(c) gate.' },
      { question: 'Identify the device: "The ocean roared fiercely."', answer: 'Personification (also onomatopoeia in "roared").' },
    ],
  },
  {
    id: 'jss3-english-t3-s8',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'english',
    order: 8,
    title: 'BECE Paper II Essay & Summary Mock',
    summary: 'Plan, time, write, and self-edit BECE Paper II letters, essays, comprehension, and summary answers using the COEM marking rubric.',
    readMinutes: 12,
    notes: [
      'BECE essays are graded on four pillars (COEM): Content, Organisation, Expression, and Mechanical Accuracy.',
      'Always sketch a 3-minute outline BEFORE writing—keeps paragraphs balanced and hits exact word count (~250–350 words).',
      'Watch mechanical killers: capital letters for proper nouns/I, full stops, spelling, concord, and paragraph indents.',
      'Leave 7 spare minutes at the end purely to proofread your essay, summary sentences, and tense-matched synonyms!',
    ],
    introduction:
      'Knowing how examiners grade Paper II changes everything! Whether you write a narrative, formal petition, article, or debate, keeping all four COEM pillars strong lifts an average pass into a glowing distinction.',
    definitions: [
      { term: 'COEM Rubric', meaning: 'Content (relevance/points), Organisation (format/paragraphs), Expression (vocabulary/tone), Mechanical Accuracy (grammar/spelling/punctuation).' },
      { term: 'Proofreading', meaning: 'Final line-by-line check catching dropped letters, missing punctuation, and concord slips.' },
    ],
    formulas: [
      { label: 'Essay time split (45 min)', expression: '5 min Plan  +  33 min Write  +  7 min Proofread', notes: 'Never skip the final 7-minute check!' },
    ],
    sections: [
      {
        heading: 'Final Self-Editing Checklist',
        paragraphs: [
          'Verify: (1) Right format? (1 vs 2 addresses, title, vocatives, sign-off). (2) Every paragraph indented cleanly with ONE main idea? (3) Any contractions inside a formal letter? (4) Any fragment inside the summary section? (5) Proper capital letters on Nigeria, Lagos, Monday, January, and pronoun "I"?'
        ],
      },
    ],
    typesList: [
      { name: 'Content (C)', description: 'Answers prompt fully with rich points.', example: '3+ concrete Nigerian examples' },
      { name: 'Organisation (O)', description: 'Exact format + logical linkers.', example: 'Addresses, intro, body, conclusion' },
      { name: 'Expression (E)', description: 'Vivid apt tone & sentence variety.', example: 'Complex clauses + strong verbs' },
      { name: 'Mechanical Accuracy (M)', description: 'Clean grammar, spelling, punctuation.', example: 'Zero concord/apostrophe slips' },
    ],
    characteristics: [
      'Balanced paragraph lengths look polished immediately.',
      'Neat legible handwriting wins examiner goodwill.',
    ],
    advantages: [
      'Proofreading catches 5–10 careless spelling/tense slips effortlessly.',
    ],
    disadvantages: [
      'Writing without an outline causes off-topic rambling and weak endings.',
    ],
    table: {
      title: 'COEM Marking Pillars At a Glance',
      headers: ['Pillar', 'What Examiners Reward', 'Fast Win'],
      rows: [
        ['Content', 'Relevant full answer to prompt', 'Brainstorm 3–4 points first'],
        ['Organisation', 'Exact letter/essay format & flow', 'Use PEEL + transition words'],
        ['Expression', 'Right tone & varied sentences', 'Mix simple & complex clauses'],
        ['Mechanical Accuracy', 'Clean grammar & punctuation', '7-minute final proofread'],
      ],
    },
    diagram: {
      title: '45-Minute Essay Sprint Timeline',
      ascii:
`   [0–5 m: Outline] -> [5–38 m: Write Draft] -> [38–45 m: Proofread!]`,
      description: 'Planning prevents wandering; proofreading saves precious Mechanical Accuracy marks.',
    },
    workedExamples: [
      {
        problem: 'Proofread and fix 4 errors: "i am writting to inform u that the road in lagos are bad."',
        steps: ['Capital I, spell "writing", replace "u" with "you", capital "Lagos", concord "road... is".'],
        answer: 'I am writing to inform you that the road in Lagos is bad.',
      },
      {
        problem: 'Write a 3-point outline for: "How to Keep Our School Environment Clean."',
        steps: ['List 3 practical actionable paragraphs.'],
        answer: '1) Provide labelled sorting bins & regular litter checks. 2) Unblock drains and mow grass to stop mosquitoes. 3) Compost food scraps & promote weekly student sanitation.',
      },
      {
        problem: 'Which COEM pillar penalises writing "Dear Sir" on a magazine article?',
        steps: ['Wrong layout/format belongs to Organisation.'],
        answer: 'Organisation (format error).',
      },
    ],
    keyPoints: [
      'Score every pillar: Content, Organisation, Expression, Mechanical Accuracy.',
      '5 min Plan + 33 min Write + 7 min Proofread.',
      'Zero fragments in summary; zero contractions in formal letters.',
    ],
    topicSummary: 'Consistent outlining, sharp COEM awareness, crisp summary discipline, and final proofreading deliver standout distinction grades in BECE English Paper II.',
    practiceQuestions: [
      { question: 'What does the acronym COEM stand for in BECE essay grading?', answer: 'Content, Organisation, Expression, and Mechanical Accuracy.' },
      { question: 'Why should you dedicate the last 5–7 minutes of Paper II to proofreading?', answer: 'To catch and fix spelling errors, missing capitals/full stops, dropped words, and concord slips before submitting.' },
      { question: 'Proofread: "my brother live in enugu and he dont like rain."', answer: 'My brother lives in Enugu, and he does not like rain.' },
      { question: 'Give the exact layout requirement for a formal letter to your principal.', answer: 'Two addresses (writer right + date; principal left), Dear Sir/Madam, underlined heading, formal body (no contractions), Yours faithfully, signature and full name.' },
      { question: 'Name one common mistake that hurts Mechanical Accuracy even in a creative story.', answer: 'Comma splices, tense jumping (mixing past and present carelessly), or wrong homophones (their/there, its/it’s).' },
      { question: 'How many clear ideas belong in each summary answer sentence?', answer: 'Strictly one distinct main idea per complete sentence.' },
    ],
  },
];
