import type { ExtraSubjectTopic } from '../../types';

export const LIT_SSS_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'lit-1',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'First Term',
    order: 1,
    title: 'Genres & Figures of Speech Overview',
    summary:
      'Foundational WAEC/JAMB guide unifying the three genres (Prose, Drama, Poetry) with comparison, contrast, sound, and exaggeration figures of speech.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every literary masterpiece—whether a Nigerian market-square play, a haunting dirge sung at dusk, or a sweeping historical novel—builds meaning out of imaginative form (Genre) and expressive non-literal language (Figures of Speech). Mastering both unlocks unseen passages in Paper I and essay analysis in Paper II/III.',
    definitions: [
      { term: 'Literature', meaning: 'Creative spoken or written artistic expression mirroring human life, emotions, and values through imaginative language across Prose, Drama, and Poetry.' },
      { term: 'Genre', meaning: 'A distinct category of literary composition defined by structural form and presentation: Prose (narrative), Drama (stage dialogue), or Poetry (stanzas and rhythm).' },
      { term: 'Figurative Language (Figures of Speech)', meaning: 'Intentional departure from plain literal dictionary meanings to create vivid imagery, surprise, humour, or emotional force.' },
      { term: 'Literal vs Connotative Meaning', meaning: 'Literal (denotative) states dictionary fact ("a cold stone"); Connotative suggests emotional/associative warmth ("a cold welcome").' },
      { term: 'Persona / Narrator', meaning: 'The imagined speaking voice inside a poem ("persona") or teller of a prose story ("narrator")—distinct from the real flesh-and-blood author!' },
    ],
    formulas: [
      { label: 'Three Literary Genres', expression: 'Prose (Chapters/Paragraphs)  |  Drama (Acts/Scenes/Dialogue)  |  Poetry (Lines/Stanzas/Rhythm)', notes: 'Wait: "Prose fiction" creates imaginary plots, whereas non-fiction includes biography and essays!' },
      { label: 'Four Figurative Families', expression: 'Comparison (Simile/Metaphor) | Contrast (Irony/Oxymoron/Paradox) | Sound (Alliteration/Onomatopoeia) | Association (Metonymy/Synecdoche)', notes: 'Classifying any unknown line into these four families speeds up WAEC Paper I!' },
    ],
    sections: [
      {
        heading: 'How Prose, Drama and Poetry Express Human Experience',
        paragraphs: [
          'Prose flows in ordinary grammatical sentences grouped into paragraphs and chapters—giving novelists room to explore inner thoughts across years (e.g., Chinua Achebe’s Things Fall Apart or Chimamanda Adichie’s Purple Hibiscus). Drama is written primarily as spoken dialogue plus Stage Directions meant to be performed live before an audience in Acts and Scenes (e.g., Wole Soyinka’s The Lion and the Jewel).',
          'Poetry condenses intense emotion and musical rhythm into compressed lines and stanzas, trading sprawling plot for imagery, rhyme, caesura, and vivid metaphor.',
        ],
      },
      {
        heading: 'Literal vs Figurative Meaning & Recognizing Author vs Speaker',
        paragraphs: [
          'If a poem reads "My love is a red rose" or "The Lagos highway swallowed three impatient buses", literal inspection makes no sense—figuratively, the metaphor praises delicate beauty, while personification portrays chaotic traffic danger! Never say "the poet did X" automatically; check whether the speaker is a fictional Persona (e.g., an old soldier or grieving orphan).',
        ],
      },
    ],
    typesList: [
      { name: 'Prose Narrative', description: 'Continuous grammatical sentences in chapters/novels/short stories.', example: 'Things Fall Apart, Second Class Citizen.' },
      { name: 'Stage Drama', description: 'Action through dialogue and stage directions divided into Acts and Scenes.', example: 'Look Back in Anger, Harvest of Corruption.' },
      { name: 'Lyric / Narrative Poetry', description: 'Musical verse relying on compressed imagery, metre, and sound.', example: '"Black Woman", "The Leader and the Led".' },
    ],
    characteristics: [
      'Prose relies on narration, description, chapters, and omniscient/first-person viewpoints',
      'Drama relies on dialogue, physical action, stage directions, costumes, and live audience conflict',
      'Poetry compresses deep feeling into line breaks, stanzas, rhythm, and concentrated imagery',
      'Figures of speech transform flat literal statements into memorable sensory impressions',
    ],
    advantages: [
      'Knowing structural markers lets you spot Prose, Drama, or Poetry in the very first line of unseen extracts',
      'Figurative decoding exposes irony and satire hidden beneath cheerful surface words',
      'Separating Author from Persona prevents naive biographical misreadings in WAEC essays',
    ],
    disadvantages: [
      'Reading ironic or satirical passages literally misses the writer’s true mockery',
      'Confusing "blank verse" (unrhymed iambic pentameter) with ordinary prose',
      'Listing figures of speech ("there is metaphor and simile") without quoting the exact line and effect!',
    ],
    table: {
      title: 'Structural Comparison of the Three Literary Genres',
      headers: ['Feature', 'Prose', 'Drama', 'Poetry'],
      rows: [
        ['Primary Unit', 'Sentence & Paragraph / Chapter', 'Dialogue & Act / Scene', 'Verse Line & Stanza'],
        ['Mode of Delivery', 'Silent or oral reading', 'Live stage performance', 'Recitation, song, or reading'],
        ['Key Structural Cue', 'Quotation marks + narration', 'Character name + Stage Directions [Exit]', 'Line breaks, rhythm, enjambment'],
        ['Typical Focus', 'Wide plot & inner psychology', 'Direct conflict in action & speech', 'Concentrated emotion & imagery'],
      ],
    },
    diagram: {
      title: 'Architecture of Literature',
      ascii: `                     LITERATURE (Oral & Written)
            ┌────────────────────┼────────────────────┐
            ▼                    ▼                    ▼
          PROSE                DRAMA                POETRY
     (Novels, Essays)    (Tragedy, Comedy)    (Lyric, Epic, Ode)
            └────────────────────┼────────────────────┘
                                 ▼
              Unified by Figurative & Sound Language`,
      description: 'Prose, Drama, and Poetry share figurative tools while structuring space, voice, and time differently.',
    },
    workedExamples: [
      {
        problem: 'Identify the genre and three literary devices in: "BAROKA [chuckling softly inside his courtyard]: The Lion never sleeps while foxes dance beneath his palms!"',
        steps: [
          'Genre: Drama—clear character prefix (BAROKA) plus bracketed stage direction [chuckling softly...].',
          'Metaphor: "The Lion" and "foxes" represent Baroka and scheming rivals without "like/as".',
          'Symbolism: "his palms" symbolizes traditional royal territory.',
          'Character Contrast / Dramatic Irony: Confidence hinting Baroka’s cunning trap.',
        ],
        answer: 'Drama; Metaphor, Symbolism, and bracketed Stage Direction.',
      },
      {
        problem: 'Explain why equating the "Persona" of a poem with the "Poet" often weakens WAEC poetry answers.',
        steps: [
          'A poet (like Oswald Mtshali or Gabriel Okara) frequently adopts a fictional mask—such as a frightened street beggar, an unborn child, or an arrogant conqueror.',
          'Speaking of "the persona" or "speaker" rather than assuming every sentence reflects the poet’s biography preserves accurate critical distance.',
        ],
        answer: 'Poets often adopt dramatic masks ("personas"); referring to "the persona/speaker" avoids false biographical claims.',
      },
    ],
    keyPoints: [
      'The three genres of Literature are Prose, Drama, and Poetry',
      'Prose uses paragraphs/chapters; Drama uses dialogue/Acts/stage directions; Poetry uses lines/stanzas',
      'Connotation adds emotional resonance beyond literal dictionary Denotation',
      'Always quote the exact line and explain its sensory/thematic effect—never name-drop devices blindly',
      'Distinguish the real Author from the fictional Persona or Narrator',
    ],
    topicSummary:
      'Literature channels human experience through Prose, Drama, and Poetry, elevating plain words into layered art through figurative and rhythmic craft.',
    practiceQuestions: [
      { question: 'Name the three main genres of Literature.', answer: 'Prose, Drama, and Poetry.', explanation: 'Fundamental structural divisions across African and non-African texts.' },
      { question: 'How can a reader tell instantly on the page that an excerpt is Drama rather than Prose?', answer: 'Speaker names precede lines directly alongside bracketed/italicized Stage Directions inside Acts and Scenes.', explanation: 'Lacks continuous third-person narrator tags ("he said quietly").' },
      { question: 'Differentiate Denotation from Connotation using the word "home".', answer: 'Denotation is a physical shelter/house; Connotation evokes warmth, family belonging, and safety.', explanation: 'Dictionary fact vs emotional resonance.' },
      { question: 'What is a "Persona" in poetry?', answer: 'The fictional voice or character speaking inside the poem (distinct from the poet himself).', explanation: 'Derived from Latin for an actor’s mask.' },
      { question: 'Why is "The news pierced her chest like an arrow" figurative rather than literal?', answer: 'Words cannot physically pierce flesh; the simile expresses sharp emotional grief.', explanation: 'Comparison via "like".' },
      { question: 'Distinguish Fiction from Non-Fiction prose.', answer: 'Fiction invents imagined characters/events (novels, short stories); Non-fiction records factual lives, journeys, or arguments (biography, memoir, essay).', explanation: 'Factual truth claim vs creative invention.' },
    ],
  },
  {
    id: 'sss-literature-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'First Term',
    order: 2,
    title: 'Introduction & Genres of Literature',
    summary:
      'Sub-genres inside Prose (novel, novella, short story, epistolary, picaresque, faction), Drama (tragedy, comedy, melodrama, farce), and Poetry (narrative, lyric, dramatic monologue).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Saying a book is "Prose" or "Poetry" is just step one—WAEC Literature regularly tests precise sub-genres such as Epistolary novels (written as letters), Pastoral elegies, Melodrama, Dramatic Monologue, and Faction. Learning each sub-genre’s signature feature makes Paper I definitions effortless.',
    definitions: [
      { term: 'Novel vs Novella vs Short Story', meaning: 'Long extended prose narrative (>40,000 words, multiple subplots); medium narrative (20k–40k words, e.g., Animal Farm); brief prose focusing on ONE single crisis (short story).' },
      { term: 'Epistolary Novel', meaning: 'A novel narrated entirely through letters, diaries, or messages between characters (e.g., Mariama Bâ’s So Long a Letter, Alice Walker’s The Color Purple).' },
      { term: 'Faction', meaning: 'Blended prose sub-genre weaving real historical events and real figures together with fictionalized dialogue and scenes.' },
      { term: 'Dramatic Monologue', meaning: 'A poem where ONE single speaker addresses a silent listener at a tense moment, unintentionally revealing inner character flaws (e.g., Browning’s "My Last Duchess").' },
      { term: 'Melodrama vs Farce', meaning: 'Melodrama relies on exaggerated cliffhangers, tearful villains vs pure heroes, and music; Farce builds wildly improbable physical slapstick comedy.' },
    ],
    formulas: [
      { label: 'Prose Sub-Genres', expression: 'Novel (Long) | Novella (Mid) | Short Story (Single Crisis) | Epistolary (Letters) | Autobiography (Self-written) vs Biography', notes: 'Wait: Bildungsroman traces a youth’s moral growth to maturity (e.g., Purple Hibiscus)!' },
      { label: 'Poetry Sub-Genres', expression: 'Narrative (Tells Story: Epic, Ballad) | Lyric (Expresses Emotion: Sonnet, Ode, Elegy) | Dramatic (Spoken Role)', notes: 'Epic celebrates national heroes in grand style; Ballad sings a folk story!' },
    ],
    sections: [
      {
        heading: 'Sub-Genres of Prose Fiction & Non-Fiction',
        paragraphs: [
          'Prose Fiction spans Novels (sweeping canvas), Novellas (focused depth), Short Stories (single epiphany), Picaresque tales (roguish wandering hero), Gothic fiction (gloomy castles, ghosts, suspense like Wuthering Heights), and Allegory (surface story encoding moral/political system like Orwell’s Animal Farm).',
          'Non-Fiction Prose includes Biography (life story written by someone else), Autobiography (written by the subject themselves, e.g., Soyinka’s Aké), Memoir (focusing on a specific period/theme), Travelogue, and Faction.',
        ],
      },
      {
        heading: 'Sub-Genres of Drama & Poetry',
        paragraphs: [
          'Beyond classical Tragedy (noble hero’s flaw → catastrophe) and Comedy (human folly healed in marriage/laughter), Drama features Tragicomedy (dark peril resolving happily), Melodrama (sensational hero-vs-villain thrills), Opera (wholly sung drama), and Closet Drama (plays written mainly to be read rather than staged).',
          'Poetry divides cleanly into Narrative (Epic—long heroic legend; Ballad—four-line folk story song), Lyric (Sonnet—14 lines; Ode—exalted praise; Elegy/Dirge—mourning the dead; Pastoral—idealized shepherd countryside), and Dramatic Poetry.',
        ],
      },
    ],
    typesList: [
      { name: 'Bildungsroman', description: 'Coming-of-age novel tracing psychological maturation from childhood to adulthood.', example: 'Kambili in Chimamanda Adichie’s Purple Hibiscus.' },
      { name: 'Epistolary Fiction', description: 'Narrative assembled out of exchanged letters or diary entries.', example: 'So Long a Letter (Mariama Bâ).' },
      { name: 'Ballad vs Epic', description: 'Both tell stories in verse: Ballad is short popular folk quatrain song; Epic is monumental heroic narrative.', example: 'Sir Patrick Spens (Ballad) vs Sundiata / Odyssey (Epic).' },
    ],
    characteristics: [
      'A Short Story concentrates on one unified crisis and few characters rather than sprawling generations',
      'Autobiography uses "I" written by the subject; Biography uses "he/she" written by an outsider',
      'An Allegory works coherently at TWO levels: literal tale AND hidden political/moral parallel',
      'Ballads traditionally feature simple ABAB/ABCB quatrains and a repeated refrain',
    ],
    advantages: [
      'Choosing a focused short story or novella lets writers craft tight emotional impact in one sitting',
      'Epistolary diaries give intimate direct access to a protagonist’s private fears',
      'Tragicomedy mirrors real life where danger and laughter intertwine closely',
    ],
    disadvantages: [
      'Multi-character epistolary letters can feel artificial when explaining old background events',
      'Sensational Melodrama sacrifices psychological realism for flat black-and-white villains',
      'Closet dramas lose visual theatrical spectacle when read silently',
    ],
    table: {
      title: 'Key Literary Sub-Genres Quick Directory',
      headers: ['Genre', 'Sub-Genre', 'Signature Identifier'],
      rows: [
        ['Prose Fiction', 'Epistolary Novel', 'Told completely through letters/diary entries'],
        ['Prose Fiction', 'Bildungsroman', 'Traces child/youth maturing morally into adulthood'],
        ['Prose Non-Fiction', 'Autobiography vs Memoir', 'Full life written by self vs focused slice/era by self'],
        ['Poetry', 'Dramatic Monologue', 'One speaker talking to a silent listener reveals inner self'],
        ['Drama', 'Tragicomedy', 'Serious perilous plot avoids tragedy with happy/redemptive end'],
      ],
    },
    diagram: {
      title: 'Sub-Genre Family Tree',
      ascii: `  Prose   ──► Fiction (Novel, Novella, Short Story, Epistolary, Allegory)
          ──► Non-Fiction (Biography, Autobiography, Memoir, Faction)
  Drama   ──► Tragedy | Comedy | Tragicomedy | Farce | Melodrama | Mime
  Poetry  ──► Narrative (Epic, Ballad) | Lyric (Sonnet, Ode, Elegy, Pastoral)`,
      description: 'Every WAEC prescribed and unseen work fits cleanly inside one branch of this taxonomy.',
    },
    workedExamples: [
      {
        problem: 'Distinguish clearly between (a) Biography and Autobiography, and (b) Epic and Ballad.',
        steps: [
          '(a) Biography is an account of a real person’s life written by ANOTHER author (3rd person); Autobiography is written by the SUBJECT themselves (1st person "I").',
          '(b) Both Epic and Ballad are Narrative poems, yet an Epic is vast, dignified, and heroic in scale (nation-shaping wars/gods), whereas a Ballad is short, musical, often anonymous folk storytelling in simple quatrains.',
        ],
        answer: 'Biography (written by other) vs Autobiography (by self); Epic (grand heroic narrative) vs Ballad (brief folk song-story).',
      },
      {
        problem: 'What sub-genre best fits George Orwell’s Animal Farm and why?',
        steps: [
          'Surface narrative depicts farmyard animals ousting Farmer Jones.',
          'Every character and event systematically mirrors historical 1917 Soviet Russian Revolution figures (Napoleon = Stalin, Snowball = Trotsky).',
          'Works simultaneously as Beast Fable (talking animals teaching a moral) and Political Allegory.',
        ],
        answer: 'Political Allegory and Beast Fable (Novella length).',
      },
    ],
    keyPoints: [
      'Novel (>40k words) vs Novella (mid-length) vs Short Story (one tight crisis)',
      'Epistolary = told through letters; Bildungsroman = coming-of-age growth; Faction = fact + fiction',
      'Autobiography = self-authored full life; Biography = authored by another person',
      'Narrative Poetry (Epic, Ballad) tells stories; Lyric Poetry (Sonnet, Ode, Elegy) expresses deep feeling',
      'Dramatic Monologue features one speaker addressing a silent listener',
    ],
    topicSummary:
      'Literary sub-genres categorize distinct narrative lengths, epistolary/factual structures, stage modes, and poetic song-forms across all three major genres.',
    practiceQuestions: [
      { question: 'Define an "Epistolary Novel".', answer: 'A novel narrated primarily through a series of letters or diary entries.', explanation: 'Mariama Bâ’s So Long a Letter is a famous African example.' },
      { question: 'What is "Faction" in prose writing?', answer: 'Literature blending documented real historical events/figures with fictionalized scenes and dialogue.', explanation: 'Blends "fact" and "fiction".' },
      { question: 'How does an Ode differ from an Elegy?', answer: 'An Ode celebrates or praises an object, person, or season joyfully, whereas an Elegy mourns a death solemnly.', explanation: 'Praise/celebration vs lamentation.' },
      { question: 'What distinguishes a Ballad from a Sonnet?', answer: 'A Ballad is a narrative folk song telling a dramatic story; a Sonnet is a 14-line lyric poem with strict rhyme/metre.', explanation: 'Narrative folk poem vs fixed 14-line lyric.' },
      { question: 'Name the literary term for a play featuring exaggerated gestures with zero spoken dialogue.', answer: 'Mime (Pantomime).', explanation: 'Communication strictly via body posture and facial expression.' },
      { question: 'Identify the sub-genre of a novel following a young orphan’s struggle into wise adulthood.', answer: 'Bildungsroman (novel of formation/coming-of-age).', explanation: 'Classic examples include Great Expectations and Purple Hibiscus.' },
    ],
  },
  {
    id: 'sss-literature-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'First Term',
    order: 3,
    title: 'Functions & Importance of Literature',
    summary:
      'Didacticism, cultural preservation, aesthetic pleasure, catharsis, satire and social reform, empathy building, and escapism vs social realism.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Why do societies invest hours reading novels, staging dramas, and memorizing poems instead of sticking strictly to science manuals? Literature entertains our weary minds while simultaneously acting as society’s mirror—preserving ancestral culture, exposing injustice safely through satire, and training empathy across class and tribal lines.',
    definitions: [
      { term: 'Didactic Function (Instruction)', meaning: 'Teaching moral wisdom, civic ethics, and consequences of greed, pride, or dishonesty through vivid story rather than dry sermons.' },
      { term: 'Aesthetic Pleasure', meaning: 'Pure artistic joy felt in musical rhythm, brilliant metaphor, and symmetrical storytelling craft ("art for art’s sake").' },
      { term: 'Catharsis (Aristotle)', meaning: 'Emotional purification and calming relief experienced by tragedy audiences after witnessing pity and terror resolved onstage.' },
      { term: 'Cultural Transmission', meaning: 'Preserving proverbs, idioms, taboos, history, and collective memory across generations (from oral griots to modern novels).' },
      { term: 'Satire & Social Criticism', meaning: 'Exposing political corruption, hypocrisy, and oppression through ridicule, wit, and irony to inspire moral reform.' },
    ],
    formulas: [
      { label: 'Horace’s Classic Twin Aim', expression: 'Literature = "Dulce et Utile" (To Delight/Entertain + To Instruct/Educate)', notes: 'Great works unite sparkling entertainment with deep moral/social reflection!' },
      { label: 'Societal Impact Loop', expression: 'Mirror Society ──► Critique Flaws (Satire) ──► Build Empathy ──► Reform Consciousness', notes: 'Wait: Literature also builds rich vocabulary and critical inference skills!' },
    ],
    sections: [
      {
        heading: 'Moral, Cultural & Psychological Benefits of Literature',
        paragraphs: [
          'Every great oral folktale and novel acts as a cultural archive: Chinua Achebe’s Things Fall Apart preserved Igbo proverbs, kola-nut etiquette, and pre-colonial justice globally against colonial distortion. Psychologically, Aristotle showed tragedy grants Catharsis—purging built-up fear and anger safely inside theatre seats.',
          'Readers also develop deep Empathy: stepping inside a refugee’s, single mother’s, or factory worker’s eyes dismantles prejudice faster than dry statistics.',
        ],
      },
      {
        heading: 'Social Satire, Protest & Economic/Linguistic Value',
        paragraphs: [
          'Under repressive regimes, direct political speeches invite prison—yet poets and playwrights wield Satire, Allegory, and Parable to mock corrupt tyrants safely (e.g., Wole Soyinka’s The Trials of Brother Jero mocking fake prophets, Frank Ogodo Ogbeche’s Harvest of Corruption).',
          'Practically, literature sharpens vocabulary, essay fluency, critical questioning, and creative industries—publishing, Nollywood cinema, stage theatres, and music.',
        ],
      },
    ],
    typesList: [
      { name: 'Didactic / Moral Literature', description: 'Stories deliberately warning against greed, hubris, or impatience.', example: 'Tortoise folktales, Everyman morality play.' },
      { name: 'Satirical / Protest Literature', description: 'Ridicules foolish laws, corrupt officials, or religious hypocrisy.', example: 'Gulliver’s Travels, Harvest of Corruption.' },
      { name: 'Escapist / Romantic Literature', description: 'Offers imaginative adventure and relief from stressful daily work.', example: 'Light mystery, fantasy, adventure romance.' },
    ],
    characteristics: [
      'Unites emotional delight ("dulce") with lasting ethical/social insight ("utile")',
      'Preserves endangered indigenous idioms, folklore, and historical trauma',
      'Trains critical inference—reading between the lines for hidden bias or irony',
      'Transforms passive citizens into empathetic observers of diverse human lives',
    ],
    advantages: [
      'Cements intergenerational identity through shared myths, proverbs, and history',
      'Exposes systemic corruption gracefully through satire without starting street riots',
      'Builds unmatched reading comprehension, vocabulary, and persuasive writing power',
    ],
    disadvantages: [
      'Heavy censorship can ban brave protest writers or burn books under dictatorships',
      'Propaganda disguised as literature can inflame ethnic hatred if read uncritically',
      'Purely escapist pulp fiction may numb readers from engaging real civic issues',
    ],
    table: {
      title: 'Five Core Functions of Literature with Examples',
      headers: ['Function', 'Core Mechanism', 'Representative Example'],
      rows: [
        ['Entertainment / Escapism', 'Suspense, humour, musical beauty', 'Witty comedy & folk tales round evening fire'],
        ['Didactic Moral Teaching', 'Poetic justice & cautionary tales', 'Greedy villains meeting downfall in proverbs/drama'],
        ['Cultural Preservation', 'Proverbs, rituals, ancestral history', 'Achebe preserving pre-colonial Igbo worldview'],
        ['Social Critique / Satire', 'Ridicule & irony against vice', 'Soyinka & Orwell mocking tyrants and hypocrites'],
        ['Emotional Catharsis & Empathy', 'Living vicariously inside characters', 'Pity and fear cleansing tragedy spectators'],
      ],
    },
    diagram: {
      title: 'How Literature Shapes Society & Readers',
      ascii: `         ┌──► Preserves Cultural Heritage & Language
  LITERATURE ├──► Entertains & Provides Emotional Catharsis
         └──► Critiques Injustice (Satire) & Teaches Empathy`,
      description: 'Literature works simultaneously on individual imagination, emotional healing, and collective social reform.',
    },
    workedExamples: [
      {
        problem: 'Explain four major roles Literature plays in nation-building in Nigeria.',
        steps: [
          'Cultural Preservation & Pride: Documents diverse Yoruba, Igbo, Hausa, and minority oral heritage, correcting colonial stereotypes.',
          'Social Reform & Anti-Corruption: Satires like Harvest of Corruption or A Man of the People expose bribery and spark civic accountability.',
          'Empathy & National Cohesion: Reading novels from different Nigerian regions helps youths understand neighbours’ struggles beyond tribal myths.',
          'Language & Economic Development: Boosts English literacy, publishing, theatre arts, and Nollywood scriptwriting jobs.',
        ],
        answer: 'Cultural pride, anti-corruption awareness, cross-ethnic empathy, and literacy/creative jobs.',
      },
      {
        problem: 'Define "Poetic Justice" and "Catharsis" as functional tools in drama.',
        steps: [
          'Poetic Justice: Satisfying moral outcome where virtue gets rewarded and villains suffer fitting consequences caused by their own schemes.',
          'Catharsis: Psychological release of pity and terror leaving the audience calm and reflective at the end of a tragedy.',
        ],
        answer: 'Poetic justice rewards virtue/punishes vice fittingly; Catharsis purges emotional tension through pity and fear.',
      },
    ],
    keyPoints: [
      'Roman poet Horace summarized literature’s dual aim: to Delight AND to Instruct',
      'Literature preserves proverbs, indigenous culture, and unrecorded historical memory',
      'Satire critiques social corruption safely via humour and irony',
      'Aristotle’s Catharsis purges pity and fear emotionally through tragedy',
      'Literature nurtures empathy, rich vocabulary, and critical thinking beyond mere entertainment',
    ],
    topicSummary:
      'Far beyond simple amusement, literature entertains, preserves heritage, heals emotion through catharsis, teaches ethics, and reforms society via fearless satire.',
    practiceQuestions: [
      { question: 'What is "didactic" literature?', answer: 'Literature intentionally designed to teach moral, ethical, or civic lessons.', explanation: 'From Greek didaskein ("to teach").' },
      { question: 'Explain Aristotle’s concept of "Catharsis".', answer: 'The emotional purification and release of pity and fear experienced by audiences watching a tragedy.', explanation: 'Explains why sad tragedies leave spectators strangely uplifted.' },
      { question: 'How does Literature preserve endangered local culture?', answer: 'By weaving indigenous proverbs, songs, rituals, and history permanently into novels, plays, and verse.', explanation: 'Resists cultural erasure across generations.' },
      { question: 'Why do writers frequently employ Satire when attacking corrupt politicians?', answer: 'Humour and exaggeration evade harsh censorship while turning public mockery strongly against vice.', explanation: 'Makes absurd policies impossible to defend seriously.' },
      { question: 'Define "Poetic Justice".', answer: 'A fitting ending in which virtuous characters prevail and villains fall victim to their own evil traps.', explanation: 'Reinforces moral order inside fiction.' },
      { question: 'State two personal academic benefits a student gains from wide literary reading.', answer: 'Richer expressive vocabulary/grammar and sharper critical ability to detect implied tone or bias.', explanation: 'Supports excellence across all essays and comprehension.' },
    ],
  },
  {
    id: 'sss-literature-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'First Term',
    order: 4,
    title: 'Figures of Speech I (Simile, Metaphor)',
    summary:
      'Comparison and association figures: Simile, Metaphor (implied/extended/mixed), Personification, Apostrophe, Hyperbole, Metonymy, Synecdoche, and Euphemism.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Saying "the soldier is brave" tells a dry fact; saying "the soldier was a roaring lion on the ridge" or "fear gripped the quiet market" paints cinema right inside the reader’s mind! This chapter masters comparison, attribution, exaggeration, and substitution figures tested relentlessly in WAEC Literature.',
    definitions: [
      { term: 'Simile', meaning: 'Explicit comparison between two UNLIKE things using linking words "like" or "as" ("Her anger flared like dry savannah grass"). Note: "Amina looks like her sister" is literal, NOT simile!' },
      { term: 'Metaphor', meaning: 'Direct IMPLIED comparison asserting one thing IS another without "like/as" ("Time is a relentless thief"). Extended metaphor sustains one comparison across lines.' },
      { term: 'Personification', meaning: 'Assigning human feelings, limbs, or intentional actions to non-human objects or abstract ideas ("The bruised sky wept until dawn").' },
      { term: 'Apostrophe', meaning: 'Direct passionate address to an absent person, dead ancestor, abstract idea, or inanimate object ("O Death, where is thy sting?").' },
      { term: 'Hyperbole & Euphemism', meaning: 'Hyperbole uses deliberate wild exaggeration for emphasis ("cried an ocean of tears"); Euphemism softens harsh or offensive truth mildly ("passed away" for died).' },
    ],
    formulas: [
      { label: 'Simile vs Metaphor Check', expression: 'Simile = A is LIKE/AS B (Two different things!)  |  Metaphor = A IS B (Direct identity)', notes: 'Wait: "mixed metaphor" clumsily crashes two clashing images together ("steer the ship onto fertile soil")!' },
      { label: 'Metonymy vs Synecdoche', expression: 'Metonymy: Associated Symbol ("The Crown" = King)  |  Synecdoche: Part ↔ Whole ("All hands on deck" = Sailors)', notes: 'Classic WAEC trap—always check whether the substitute word is a PHYSICAL PART (Synecdoche) or CLOSELY ASSOCIATED OBJECT (Metonymy)!' },
    ],
    sections: [
      {
        heading: 'Simile, Metaphor, Personification & Apostrophe Precision',
        paragraphs: [
          'Remember two strict traps: first, comparing two similar items ("Emeka runs as fast as Tunde") is a literal comparison—never a Simile! A Simile must bridge two unlike domains ("Emeka bolted like lightning"). Second, Metaphor strips away "like/as" completely—and an Extended Metaphor (Conceit) weaves one vivid analogy through an entire stanza or paragraph.',
          'Personification gives human agency to wind, poverty, or rivers ("Poverty knocked shamelessly on every zinc door"), whereas Apostrophe turns away from the audience to speak directly TO that absent or non-human entity ("Roll on, thou deep and dark blue Ocean!").',
        ],
      },
      {
        heading: 'Metonymy, Synecdoche, Hyperbole & Euphemism',
        paragraphs: [
          'Learners frequently confuse Metonymy and Synecdoche: in Synecdoche, a physical PART stands for the WHOLE ("I need twenty extra heads in the hall", "wheels" for car, "roof" for house, or whole for part: "Nigeria defeated Ghana" meaning the football team!). In Metonymy, an external OBJECT closely linked to a role replaces it ("The pen is mightier than the sword"—written press vs warfare; "Aso Rock announced..."—Presidency; "The Bench"—judges).',
          'Hyperbole magnifies emotion memorably ("a million mosquitoes hummed"), while Euphemism wraps painful truths gently ("between jobs" for unemployed; "kick the bucket" / "answered the final call" for dying).',
        ],
      },
    ],
    typesList: [
      { name: 'Comparison Figures', description: 'Simile ("like/as") and Metaphor (direct equation).', example: 'Simile: "swift as an eagle"; Metaphor: "the classroom became a zoo".' },
      { name: 'Humanizing & Direct Address', description: 'Personification (human traits) and Apostrophe (speaking directly to absent/non-human things).', example: 'Apostrophe: "O Liberty, why hast thou fled?"' },
      { name: 'Substitution Figures', description: 'Synecdoche (Part/Whole) and Metonymy (Linked Attribute).', example: 'Synecdoche: "earned his daily bread" / "grey hairs" (elders); Metonymy: "from the cradle to the grave".' },
    ],
    characteristics: [
      'A true Simile ALWAYS connects two essentially different objects with "like" or "as"',
      'Apostrophe typically uses vocative "O ..." or direct second-person "you/thou" to inanimate/absent subjects',
      'Synecdoche relies on literal Part–Whole inclusion; Metonymy relies on conceptual association',
      'Euphemism replaces harsh, taboo, or blunt expressions with polite soft phrasing',
    ],
    advantages: [
      'Metaphors pack complex political and emotional arguments into three unforgettable words',
      'Personification makes abstract forces like grief, war, and poverty feel vividly alive',
      'Euphemism preserves diplomatic politeness during grief or sensitive negotiations',
    ],
    disadvantages: [
      'Overused stale clichés ("busy as a bee", "cold as ice") weaken fresh creative writing',
      'Mixed metaphors ("the floodgates of inflation erupted on rocky paths") sound comical',
      'Excessive euphemisms in politics obscure ugly truths ("collateral damage" for civilian deaths)',
    ],
    table: {
      title: 'Quick Identification Guide: Comparison & Association Devices',
      headers: ['Device', 'Diagnostic Clue', 'Classic Exam Line'],
      rows: [
        ['Simile', 'Unlike items joined by "like/as"', '"Silence fell like a heavy woollen blanket."'],
        ['Metaphor', 'Unlike items equated directly', '"Corruption is a silent termite inside timber."'],
        ['Personification', 'Human verb/trait on non-human', '"The tired sun dragged its feet behind the hills."'],
        ['Apostrophe', 'Speaking directly TO absent/dead/object', '"O cruel Fortune, turn thy wheel around!"'],
        ['Synecdoche', 'Physical part standing for whole', '"Ten hungry mouths to feed at home."'],
        ['Metonymy', 'Associated object naming institution', '"Aso Rock summoned the service chiefs."'],
      ],
    },
    diagram: {
      title: 'Distinguishing Synecdoche vs Metonymy',
      ascii: `  Is X an actual physical PART of Y?
     ├── YES ──► SYNECDOCHE ("hands" for workers, "roof" for house)
     └── NO (closely linked symbol?) ──► METONYMY ("Crown" for King, "White House" for President)`,
      description: 'Checking physical part-whole inclusion cleanly separates Synecdoche from Metonymy every time.',
    },
    workedExamples: [
      {
        problem: 'Identify the exact figure of speech in each line: (a) "Give us this day our daily bread"; (b) "The White House condemned the coup"; (c) "O wild West Wind, hear my plea!"; (d) "I waited an eternity at the bus stop."',
        steps: [
          '(a) "Bread" (one food item/part) stands for ALL food/sustenance needed ⇒ Synecdoche.',
          '(b) "The White House" (building associated with US Presidency) stands for the President ⇒ Metonymy.',
          '(c) Direct address to the inanimate West Wind ⇒ Apostrophe (plus slight personification "hear").',
          '(d) Deliberate overstatement ("an eternity") for long impatience ⇒ Hyperbole.',
        ],
        answer: '(a) Synecdoche; (b) Metonymy; (c) Apostrophe; (d) Hyperbole.',
      },
      {
        problem: 'Why is "Chidi is as tall as his elder brother" NOT a simile, whereas "Chidi stood as tall as an iroko tree" IS?',
        steps: [
          'Chidi and his brother belong to the SAME literal class (human boys), making height comparison literal fact.',
          'Comparing a boy’s stature to a towering forest iroko tree bridges two unlike categories figuratively ⇒ genuine Simile.',
        ],
        answer: 'Similes require comparing two essentially UNLIKE categories, not two members of the same literal class.',
      },
    ],
    keyPoints: [
      'Simile links unlike things using "like" or "as"; Metaphor equates them directly',
      'Personification gives human traits to non-humans; Apostrophe speaks directly to absent/non-human subjects',
      'Synecdoche swaps physical Part ↔ Whole ("hungry mouths"); Metonymy swaps associated symbol ("the Crown")',
      'Hyperbole deliberately exaggerates for impact; Euphemism softens unpleasant reality politely',
      'Avoid stale clichés and clashing mixed metaphors in literary essays',
    ],
    topicSummary:
      'Comparison and association figures—simile, metaphor, personification, apostrophe, metonymy, synecdoche, hyperbole, and euphemism—transform literal statements into vivid sensory imagery.',
    practiceQuestions: [
      { question: 'Name the device in: "The angry thunder roared and shook the mud hut."', answer: 'Personification.', explanation: 'Assigns human emotion ("angry") and voice to thunder.' },
      { question: 'Distinguish Metaphor from Simile in one sentence.', answer: 'A simile compares unlike things using "like" or "as", whereas a metaphor directly equates one thing as being another.', explanation: 'Implicit vs explicit comparison.' },
      { question: 'Identify the figure of speech: "Nigeria won the gold medal after beating Brazil."', answer: 'Synecdoche (whole country standing for its Olympic football squad).', explanation: 'Whole standing for a part.' },
      { question: 'Identify the figure of speech: "From the cradle to the grave, she served her town."', answer: 'Metonymy ("cradle" = infancy, "grave" = death).', explanation: 'Associated objects standing for life stages.' },
      { question: 'Give an example of Euphemism for "firing redundant workers".', answer: '"Downsizing", "rightsizing", or "letting staff go".', explanation: 'Softens harsh economic news politely.' },
      { question: 'What figure of speech appears in: "O Africa, when will thy scattered children gather?"', answer: 'Apostrophe.', explanation: 'Direct poetic address to a continent personified.' },
    ],
  },
  {
    id: 'sss-literature-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'First Term',
    order: 5,
    title: 'Figures of Speech II (Irony, Oxymoron)',
    summary:
      'Contrast and wit devices: Verbal/Situational/Dramatic Irony, Sarcasm, Oxymoron, Paradox, Antithesis, Litotes (Meiosis), Pun, Innuendo, and Allusion.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Great writers rarely shout their moral point bluntly—they jolt readers into thinking by pairing apparent opposites ("cruel kindness"), making a braggart boast right before walking into a trap (Dramatic Irony), or praising a thief’s "honesty" (Verbal Irony). Contrast and wit figures form the heart of WAEC Paper I objective tests.',
    definitions: [
      { term: 'Irony (Verbal, Situational, Dramatic)', meaning: 'Contrast between appearance and reality: Verbal says opposite of intended meaning; Situational reverses expected outcome (fire station burns down); Dramatic lets AUDIENCE know vital truth hidden from a character.' },
      { term: 'Sarcasm', meaning: 'Sharp, mocking, often bitter verbal irony deliberately aimed to wound or ridicule a target ("What a genius move crashing dad’s car!").' },
      { term: 'Oxymoron vs Paradox', meaning: 'Oxymoron places two contradictory words SIDE-BY-SIDE ("bittersweet", "living dead", "open secret"); Paradox states a full contradictory SENTENCE that proves deeply true on reflection ("The child is father of the man").' },
      { term: 'Antithesis', meaning: 'Balancing two contrasting ideas in crisp parallel grammatical halves ("Man proposes, God disposes"; "Speech is silver, silence is golden").' },
      { term: 'Litotes & Pun', meaning: 'Litotes (understatement) affirms something positively by negating its opposite ("not a bad goal" = great goal!); Pun plays humorously on double meanings or similar sounds of a word.' },
    ],
    formulas: [
      { label: 'Oxymoron vs Paradox vs Antithesis', expression: 'Oxymoron (2 adjacent words: "loud silence")  |  Paradox (Self-contradicting truth sentence)  |  Antithesis (Balanced A vs B clauses)', notes: 'Always check WORD-PAIRING vs SENTENCE TRUTH vs PARALLEL CONTRAST!' },
      { label: 'Three Irony Checks', expression: 'Verbal (Words ≠ Meaning)  |  Situational (Result ≠ Expectation)  |  Dramatic (Audience Knows > Character Knows)', notes: 'Wait: Sarcasm is ALWAYS intentionally cutting/mocking, whereas general Irony can be playful or tragic!' },
    ],
    sections: [
      {
        heading: 'Three Types of Irony vs Sarcasm & Litotes',
        paragraphs: [
          'In Romeo and Juliet, spectators watch Romeo weep beside Juliet’s tomb believing she is dead, while the AUDIENCE knows she merely took a sleeping potion—classic Dramatic Irony! Meanwhile, a pickpocket lecturing teenagers on civic honesty exhibits Situational Irony, and praising torrential floodwaters during a wedding as "lovely picnic weather" is Verbal Irony (or Sarcasm if mocking the groom’s outdoor choice).',
          'Litotes (a form of Meiosis/understatement) uses "not + negative" for emphatic praise ("She is no fool" = she is brilliantly clever; "Nigeria is no small player in Africa").',
        ],
      },
      {
        heading: 'Oxymoron, Paradox, Antithesis, Pun & Allusion',
        paragraphs: [
          'Notice spacing carefully: "a deafening silence" or "cruel kindness" locks two opposing words RIGHT NEXT to each other ⇒ Oxymoron! By contrast, "He who seeks to save his life shall lose it" or "More haste, less speed" spans a whole seemingly absurd statement concealing real wisdom ⇒ Paradox! And "To err is human; to forgive, divine" contrasts balanced parallel halves without self-contradiction ⇒ Antithesis!',
          'A Pun (Paronomasia) extracts dual wit from one word ("Ask for me tomorrow, and you shall find me a grave man"—dying Mercutio meaning BOTH "solemn" and "buried in a grave"!). Allusion borrows an instant well-known Bible, Greek myth, or historical echo ("a Judas kiss", "his Achilles’ heel", "a modern Goliath").',
        ],
      },
    ],
    typesList: [
      { name: 'Oxymoron', description: 'Adjacent pair of opposite terms creating compressed tension.', example: '"Parting is such sweet sorrow", "organized chaos", "loving hate".' },
      { name: 'Paradox & Epigram', description: 'Brief witty statement looking contradictory yet holding deeper truth.', example: '"Cowards die many times before their deaths." (Julius Caesar).' },
      { name: 'Biblical / Classical Allusion', description: 'Indirect reference relying on shared reader knowledge of scripture, myth, or history.', example: '"He had the patience of Job" / "met his Waterloo".' },
    ],
    characteristics: [
      'Dramatic Irony builds intense audience anxiety or dark humour when we know secrets unknown onstage',
      'Litotes always contains a negative ("not", "no", "never") before an opposite adjective',
      'Antithesis demands balanced grammatical parallelism contrasting opposite nouns/verbs',
      'Innuendo hints at sly derogatory accusations indirectly without stating them outright',
    ],
    advantages: [
      'Irony and sarcasm dissect hypocrisy sharply without boring lectures',
      'Oxymoron and paradox stick permanently in reader memory because brain resolves apparent clashes',
      'Allusions compress huge historical weight into two words ("a Trojan horse")',
    ],
    disadvantages: [
      'Confusing Oxymoron (adjacent 2-word clash) with Paradox (full truthful contradiction) or Antithesis (balanced contrast)',
      'Sarcasm easily misleads hurried readers who miss tone clues',
      'Obscure allusions fail if modern readers lack biblical or classical background',
    ],
    table: {
      title: 'Separating Commonly Confused Contrast Devices',
      headers: ['Device', 'Length / Structure', 'Diagnostic Example'],
      rows: [
        ['Oxymoron', 'Two opposing words side by side', '"Fearful joy", "cruel kindness", "true lies"'],
        ['Paradox', 'Contradictory statement hiding deep truth', '"You must spend money to make money."'],
        ['Antithesis', 'Balanced contrasting parallel clauses', '"United we stand, divided we fall."'],
        ['Litotes', 'Double negative / understated affirmation', '"Not an ordinary athlete" (= extraordinary!)'],
        ['Pun', 'Dual meaning on one word/sound', '"A bicycle can’t stand alone because it is two-tired."'],
      ],
    },
    diagram: {
      title: 'Three Varieties of Literary Irony',
      ascii: `  VERBAL:      Speaker says X  ◄─≠─► Means opposite ~X
  SITUATIONAL: Expected Outcome ◄─≠─► Actual Reversed Outcome
  DRAMATIC:    Audience Knows  ◄─► Character Remains Blind`,
      description: 'Every irony depends on a sharp gap between surface expectations and hidden truth.',
    },
    workedExamples: [
      {
        problem: 'Distinguish the exact device in each line: (a) "Parting is such sweet sorrow"; (b) "More haste, less speed"; (c) "To err is human; to forgive, divine"; (d) "That exam was not unimpressive."',
        steps: [
          '(a) Two opposite words placed side by side ("sweet" + "sorrow") ⇒ Oxymoron.',
          '(b) Apparent contradiction across a statement proving true practically ⇒ Paradox.',
          '(c) Parallel balanced clauses contrasting human vs divine ⇒ Antithesis.',
          '(d) Negated negative ("not unimpressive") emphasizing real praise ⇒ Litotes.',
        ],
        answer: '(a) Oxymoron; (b) Paradox; (c) Antithesis; (d) Litotes.',
      },
      {
        problem: 'Give an example of Dramatic Irony from classical or African drama and explain its effect on the audience.',
        steps: [
          'Example: In Sophocles’ Oedipus Rex, King Oedipus curses the killer of King Laius vehemently—unaware he himself unknowingly killed Laius years earlier, whereas the audience already knows the prophecy!',
          'Effect: Generates unbearable tragic suspense as every confident step Oedipus takes tightens his own doom.',
        ],
        answer: 'Audience’s superior foreknowledge over Oedipus’s blindness generates intense tragic pity and tension.',
      },
    ],
    keyPoints: [
      'Verbal Irony (say opposite), Situational Irony (outcome reverses), Dramatic Irony (audience knows more than character)',
      'Sarcasm = intentionally biting, mocking verbal irony',
      'Oxymoron = two adjacent opposing words; Paradox = full seemingly absurd truth',
      'Antithesis pairs opposite ideas in parallel phrasing',
      'Litotes understates positively using "not bad / no small"',
    ],
    topicSummary:
      'Contrast and wit devices—irony, sarcasm, oxymoron, paradox, antithesis, litotes, puns, and allusion—generate suspense, satire, and intellectual depth.',
    practiceQuestions: [
      { question: 'Name the three main types of Irony in Literature.', answer: 'Verbal Irony, Situational Irony, and Dramatic Irony.', explanation: 'Contrast in words, events, or audience vs character knowledge.' },
      { question: 'What figure of speech appears in Shakespeare’s "The fault, dear Brutus, is not in our stars, / But in ourselves"?', answer: 'Antithesis (plus celestial/astrological allusion).', explanation: 'Parallel balanced contrast ("not in X, but in Y").' },
      { question: 'Identify the device: "An ambassador is an honest man sent to lie abroad for his country."', answer: 'Pun (on "lie": reside abroad vs tell untruths) alongside paradox.', explanation: 'Clever wordplay on two meanings of "lie".' },
      { question: 'Why is "This is a wise folly" an Oxymoron rather than a Paradox?', answer: 'Because two contradictory words ("wise" and "folly") sit right next to each other inside one phrase.', explanation: 'Oxymorons pair two adjacent opposite terms.' },
      { question: 'Give an example of Biblical or Classical Allusion.', answer: '"Beware a Judas in the cabinet" or "His pride was his Achilles’ heel."', explanation: 'Invokes well-known cultural stories concisely.' },
      { question: 'Identify the device: "Living in Lagos on minimum wage is no joke."', answer: 'Litotes (understatement using negation "no joke" to mean very tough).', explanation: 'Negative phrasing emphasizes seriousness.' },
    ],
  },
  {
    id: 'sss-literature-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'First Term',
    order: 6,
    title: 'Sound Devices in Literature',
    summary:
      'Alliteration, Assonance, Consonance, Onomatopoeia, Rhyme (end/internal/eye), Rhythm, Refrain, Repetition, and Cacophony vs Euphony.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Poetry began around campfires, royal drums, and choral dances long before printing presses existed! Even silent readers "hear" a line’s music inside their minds: harsh "k/t" consonants rattle like gunfire (Cacophony), while soft "l/m/s" glides soothe like a lullaby (Euphony).',
    definitions: [
      { term: 'Alliteration', meaning: 'Repetition of the SAME INITIAL CONSONANT SOUND in closely spaced words ("wild wind whipped the waves"—note SOUND matters, so "city cycle" alliterates /s/, while "cat city" does NOT!).' },
      { term: 'Assonance', meaning: 'Repetition of identical internal VOWEL SOUNDS in nearby stressed syllables with different consonants ("slow road home" repeats /oʊ/; "deep green sea" repeats /iː/).' },
      { term: 'Consonance', meaning: 'Repetition of identical CONSONANT SOUNDS inside or at the END of words with differing vowels ("pitter-patter", "blank think", "dark rock").' },
      { term: 'Onomatopoeia', meaning: 'Words whose spoken pronunciation directly imitates the real physical sound they describe ("hiss", "boom", "sizzle", "clang", "murmur").' },
      { term: 'Euphony vs Cacophony', meaning: 'Euphony weaves smooth musical liquids/nasals (l, m, n, r, soft vowels) for peace; Cacophony clashes harsh plosives (k, p, t, b, g) for violence or chaos.' },
    ],
    formulas: [
      { label: 'Three Sound-Pattern Rules', expression: 'Initial Consonant = Alliteration  |  Internal Vowel = Assonance  |  Final/Medial Consonant = Consonance', notes: 'Always judge by PRONUNCIATION SOUND, never raw spelling letters!' },
      { label: 'Repetition vs Refrain', expression: 'Refrain = Whole line/stanza repeated identically at stanza intervals (like a song chorus)', notes: 'Anaphora repeats the SAME opening phrase across consecutive lines ("We shall fight... We shall fight...").' },
    ],
    sections: [
      {
        heading: 'Alliteration, Assonance, Consonance & Onomatopoeia Traps',
        paragraphs: [
          'Two WAEC traps trip careless students every year: (1) Spelling illusion—does "know now" alliterate? NO! "Know" begins with silent k (/n/), "now" with /n/—WAIT: both sound /n/, so "know now" DOES alliterate! Whereas "phone pocket" (/f/ vs /p/) does NOT alliterate despite both starting with "p"! (2) Assonance ignores differing spelling too: "great rain waits" shares /eɪ/ cleanly.',
          'Remember how Consonance differs from Rhyme: "sent" and "went" share BOTH ending vowel+consonant (/ɛnt/) ⇒ Rhyme! "Sent" and "want" share ONLY final /nt/ with differing vowels ⇒ Consonance (Slant/Half Rhyme)!',
        ],
      },
      {
        heading: 'Rhyme Varieties, Anaphora, Refrain & Musical Atmosphere',
        paragraphs: [
          'End Rhyme links line endings ("day/way"); Internal Rhyme rings inside one single line ("Once upon a midnight dreary, while I pondered, weak and weary"); Eye Rhyme tricks spelling without matching pronunciation ("love / move", "laughter / daughter"!).',
          'Do not merely spot sound devices in essays—link SOUND TO SENSE! Smooth sibilance (/s/, /sh/) mimics whispering leaves or ocean surf; rapid short syllables speed rhythm up like galloping hooves; heavy long vowels and refrains anchor lamenting funeral dirges.',
        ],
      },
    ],
    typesList: [
      { name: 'Alliteration & Sibilance', description: 'Repeated opening consonant sound; sibilance highlights repeating /s/ or /sh/ hiss/whisper.', example: '"Softly sighed the silver sea."' },
      { name: 'Anaphora & Refrain', description: 'Opening-line phrase repetition (Anaphora) vs Chorus line ending stanzas (Refrain).', example: 'MLK’s "I have a dream..." (Anaphora).' },
      { name: 'Onomatopoeia & Cacophony', description: 'Imitative sound words + harsh clashing consonant clusters.', example: '"Crashing bricks clattered, cracked, and clanged."' },
    ],
    characteristics: [
      'Always test sound patterns aloud mentally—letters like "c" (/k/ or /s/) and "ph" (/f/) deceive the eye',
      'Eye rhymes match spelling while failing sound ("wind" breeze vs "find")',
      'Onomatopoeia creates immediate auditory realism in battle or storm scenes',
      'Linking sound quality directly to mood/theme earns top Paper II appreciation marks',
    ],
    advantages: [
      'Makes lines musical, rhythmic, and easy to memorize across oral traditions',
      'Alliteration and refrain build dramatic urgency and hypnotic mourning mood',
      'Euphony vs cacophony lets tone support theme subtly beneath literal words',
    ],
    disadvantages: [
      'Overstuffing rhymes or alliteration creates silly tongue-twisters that ruin serious tragedy',
      'Forced awkward word order just to hit end-rhyme ("inversion clutter") weakens diction',
      'Students listing "there is alliteration" without explaining its musical or emotional effect score poorly',
    ],
    table: {
      title: 'Sound Devices Identification Matrix',
      headers: ['Device', 'Sound Position Repeated', 'Example'],
      rows: [
        ['Alliteration', 'Opening consonant sound', '"Five furious flames flickered" (/f/)'],
        ['Assonance', 'Internal vowel sound', '"The rain in Spain falls..." (/eɪ/)'],
        ['Consonance', 'End/medial consonant (diff. vowel)', '"stroke / luck", "first / last"'],
        ['Onomatopoeia', 'Direct noise imitation', '"The snake hissed; bullets whizzed"'],
        ['Eye Rhyme', 'Spelling matches; sound differs', '"bough / cough", "love / prove"'],
      ],
    },
    diagram: {
      title: 'Word Anatomy of Sound Devices',
      ascii: `  [F]lame  [F]lickered     ==>  ALLITERATION (Start consonant)
   bl[ue]   m[oo]n         ==>  ASSONANCE    (Inner vowel)
   bla[ck]  ro[ck] / lu[ck] ==>  CONSONANCE   (End consonant, if vowels differ: st[ick]/l[uck])`,
      description: 'Checking start consonant, middle vowel, or ending consonant separates the three big sound devices instantly.',
    },
    workedExamples: [
      {
        problem: 'Identify two distinct sound devices in: "While the heavy hammers clanged, cold winds moaned through broken walls."',
        steps: [
          'Onomatopoeia: "clanged" and "moaned" directly imitate metallic impact and hollow wind cries.',
          'Alliteration: "heavy hammers" (/h/) and "while ... winds ... walls" (/w/).',
          'Assonance/Consonance: "cold / moaned" (/oʊ/) and "clanged / wind" (/nd/).',
        ],
        answer: 'Onomatopoeia ("clanged", "moaned") and Alliteration ("heavy hammers", "winds/walls").',
      },
      {
        problem: 'Why do "kind cat" and "cool city" NOT behave the same for Alliteration?',
        steps: [
          '"Kind" (/k/) and "cat" (/k/) share the exact same /k/ consonant sound ⇒ Alliteration!',
          '"Cool" (/k/) and "city" (/s/) start with completely different spoken sounds despite spelling ⇒ NOT Alliteration!',
        ],
        answer: '"Kind cat" alliterates (/k/), while "cool city" does not (/k/ vs /s/).',
      },
    ],
    keyPoints: [
      'Sound devices ALWAYS depend on spoken SOUND, never spelling letters',
      'Alliteration = start consonant; Assonance = inner vowel; Consonance = non-rhyming consonant pattern',
      'Onomatopoeia mimics real-world sounds directly ("buzz", "thud", "plash")',
      'Euphony uses smooth liquids/vowels for calm; Cacophony clashes plosives for harsh conflict',
      'Always explain HOW a sound device reinforces the stanza’s mood or action',
    ],
    topicSummary:
      'Sound devices—alliteration, assonance, consonance, onomatopoeia, rhyme, and euphony/cacophony—weave musical texture directly into literary meaning.',
    practiceQuestions: [
      { question: 'Identify the sound device dominating: "How now, brown cow?"', answer: 'Assonance / Rhyme (repeating /aʊ/ diphthong).', explanation: 'Identical internal vowel sound across four words.' },
      { question: 'Which pair forms Alliteration: (a) "giant ghost" or (b) "photo fan"?', answer: '(b) "photo fan" (both start with /f/).', explanation: '"Giant" begins with /dʒ/ while "ghost" begins with /g/.' },
      { question: 'Define "Eye Rhyme" with one pair of words.', answer: 'Words spelled alike at endings that sound completely different when spoken (e.g., "love / move" or "laughter / daughter").', explanation: 'Appeals to vision rather than ear.' },
      { question: 'What is "Anaphora"?', answer: 'Deliberate repetition of the same opening word or phrase at the start of successive lines or clauses.', explanation: 'Builds rhythmic oratorical momentum.' },
      { question: 'How does Cacophony differ from Euphony?', answer: 'Cacophony stacks harsh grating sounds (k, t, p, b) for discord/violence; Euphony blends soft musical consonants (l, m, n, s) for harmony.', explanation: 'Contrast in acoustic mood.' },
      { question: 'Give the literary term for a recurring line repeated at the end of every stanza in a song-poem.', answer: 'Refrain.', explanation: 'Anchors rhythm and theme like a chorus.' },
    ],
  },
  {
    id: 'sss-literature-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'First Term',
    order: 7,
    title: 'Literary Terms: Plot & Conflict',
    summary:
      'Aristotle’s Plot structure (Exposition, Rising Action, Climax, Falling Action, Resolution/Denouement), Freytag’s Pyramid, Linear vs In Medias Res, and Internal vs External Conflict.',
    readMinutes: 16,
    notes: [],
    introduction:
      '"The king died and then the queen died" is merely a chronicle; "The king died and then the queen died OF GRIEF" is a PLOT! Understanding cause-and-effect Plot architecture, Climax vs Anticlimax, and Internal vs External Conflict equips students to dissect every play and novel effortlessly.',
    definitions: [
      { term: 'Plot', meaning: 'Planned sequence of interconnected events linked strictly by CAUSE AND EFFECT ("why" things happen—distinct from mere Story chronology).' },
      { term: 'Conflict', meaning: 'Central clash between opposing forces driving plot suspense: Internal (mind vs conscience) or External (person vs person, society, fate, or nature).' },
      { term: 'Climax & Anticlimax (Bathos)', meaning: 'Climax is the peak emotional turning point of crisis; Anticlimax drops abruptly from serious high build-up into something trivial or disappointing.' },
      { term: 'Denouement (Resolution)', meaning: 'Final unravelling after the climax where mysteries clear up and loose threads settle.' },
      { term: 'Sub-Plot', meaning: 'Secondary parallel storyline reinforcing, mirroring, or contrasting the main plot (e.g., Gloucester’s sons alongside King Lear).' },
    ],
    formulas: [
      { label: 'Freytag’s 5-Stage Plot Pyramid', expression: 'Exposition → Rising Action (Complication) → Climax (Turning Peak) → Falling Action → Denouement', notes: 'Wait: "In medias res" plunges right into mid-action before filling past backstory via flashbacks!' },
      { label: 'Four Conflict Archetypes', expression: 'Man vs Self (Internal) | Man vs Man | Man vs Society/Tradition | Man vs Nature/Fate', notes: 'Greatest tragic heroes suffer fierce INTERNAL conflict alongside outer enemies!' },
    ],
    sections: [
      {
        heading: 'Freytag’s Pyramid, Sub-Plots & Plot Ordering Techniques',
        paragraphs: [
          'Exposition introduces characters, setting, and initial calm before an Inciting Incident ignites Rising Action—building complications toward the Climax, where the hero’s fortune pivots irreversibly toward victory (Comedy) or ruin (Tragedy). Falling Action traces consequences down to the Denouement.',
          'Writers skip dull chronological openings using In Medias Res ("in the middle of things"—opening mid-storm or mid-trial!), Flashback (inserting past scenes explaining present hatred), and Foreshadowing (planting subtle warnings early—like a cracked mirror or an owl’s cry—hinting coming doom).',
        ],
      },
      {
        heading: 'Internal vs External Conflict & Deus Ex Machina',
        paragraphs: [
          'External conflict puts protagonist against antagonist (Okonkwo vs District Commissioner, Lakunle vs Baroka), society (Kambili against rigid patriarchal tyranny), or nature (Santiago battling the giant marlin in The Old Man and the Sea). Internal conflict tears inside one mind (Macbeth torn between loyalty and ambition; Lakunle torn between village pride and modern schooling).',
          'Watch out for weak plotting called Deus Ex Machina ("god from the machine"): rescuing a trapped hero suddenly via an unforeshadowed miracle, sudden rich uncle inheritance, or coincidence in the last scene!',
        ],
      },
    ],
    typesList: [
      { name: 'Linear / Organic Plot', description: 'Tightly connected chronological events driven by character choices.', example: 'Step-by-step rise and fall.' },
      { name: 'Episodic Plot', description: 'Loose adventures united mainly by the same wandering hero.', example: 'Picaresque road journeys.' },
      { name: 'In Medias Res', description: 'Opens directly at a crisis midpoint, uncovering backstory later via flashback.', example: 'Homer’s Odyssey; modern thriller openings.' },
    ],
    characteristics: [
      'Story asks "What happened next?"; Plot asks "Why did that cause the next event?" (E.M. Forster)',
      'Every durable story requires Conflict—zero conflict creates zero suspense!',
      'Sub-plots deepen central themes through comic or parallel contrast',
      'Deus ex machina weakens credible artistic resolution',
    ],
    advantages: [
      'Strong cause-and-effect plotting grips readers emotionally from page one to finale',
      'In medias res hooks audience curiosity immediately before background exposition',
      'Internal conflict elevates flat action heroes into complex tragic human beings',
    ],
    disadvantages: [
      'Coincidences and deus ex machina endings leave readers cheated and unconvinced',
      'Cluttered unlinked sub-plots confuse audiences and distract from main conflict',
      'Anti-climax in serious tragedy triggers unintended audience laughter ("Bathos")',
    ],
    table: {
      title: 'Five Stages of Plot Development (Freytag)',
      headers: ['Stage', 'Narrative Purpose', 'Suspense Level'],
      rows: [
        ['Exposition', 'Introduces setting, characters & status quo', 'Low / Setting up'],
        ['Rising Action', 'Complications deepen central conflict', 'Climbing steeply'],
        ['Climax', 'Highest crisis & irreversible turning point', 'Peak intensity'],
        ['Falling Action', 'Fallout/unwinding immediately post-climax', 'Decreasing / Tense'],
        ['Denouement', 'Final resolution, clarity, or catastrophe', 'Settled / Closed'],
      ],
    },
    diagram: {
      title: 'Freytag’s Dramatic Plot Arc',
      ascii: `                 CLIMAX (Turning Point)
                  /  \\
    Rising Action/    \\Falling Action
                /      \\
  Exposition ──/        \\── Denouement (Resolution)`,
      description: 'Conflict escalates up the left slope to the decisive Climax before resolving cleanly down the right.',
    },
    workedExamples: [
      {
        problem: 'Explain E.M. Forster’s classic distinction between "Story" and "Plot".',
        steps: [
          'Story: Simple chronological timeline of events ("The king died, and then the queen died").',
          'Plot: Causal chain showing motive and consequence ("The king died, and then the queen died OF GRIEF").',
        ],
        answer: 'Story arranges events by time; Plot connects them by cause and effect.',
      },
      {
        problem: 'Give one concrete example each of Internal Conflict and Man-vs-Society External Conflict.',
        steps: [
          'Internal: Macbeth agonizing privately over whether to murder King Duncan, his royal guest and kinsman.',
          'Man-vs-Society: Okonkwo resisting colonial courts and missionary laws reshaping Umuofia society in Things Fall Apart.',
        ],
        answer: 'Macbeth’s conscience struggle (Internal); Okonkwo clashing with changing Umuofia/colonial order (Man vs Society).',
      },
    ],
    keyPoints: [
      'Plot links events by CAUSE AND EFFECT rather than bare time order',
      'Freytag’s stages: Exposition → Rising Action → Climax → Falling Action → Denouement',
      'Conflict splits into Internal (character vs self) and External (vs person, society, nature, or fate)',
      'In medias res begins mid-action; Deus ex machina rescues plots unnaturally by miracle coincidence',
      'Anticlimax drops abruptly from grave seriousness into trivial comedy',
    ],
    topicSummary:
      'Plot weaves causally connected events and internal/external conflicts across exposition, rising action, climax, and denouement to sustain dramatic suspense.',
    practiceQuestions: [
      { question: 'Differentiate "Plot" from "Story".', answer: 'Story orders events chronologically; Plot arranges them via cause-and-effect relationships.', explanation: 'Explains why actions happen.' },
      { question: 'What is the French term for the final unravelling or resolution stage after a play’s climax?', answer: 'Denouement.', explanation: 'Literally "untying the knot".' },
      { question: 'Explain the Latin phrase "In medias res".', answer: 'Opening a narrative right in the middle of urgent action rather than at chronological birth/beginning.', explanation: 'Backstory follows via flashbacks or dialogue.' },
      { question: 'What literary flaw occurs when an author ends a tangled crisis via a sudden unforeshadowed miracle?', answer: 'Deus ex machina.', explanation: 'Undercuts credible cause-and-effect motivation.' },
      { question: 'Distinguish Climax from Anticlimax (Bathos).', answer: 'Climax reaches peak crisis/emotional intensity; Anticlimax plunges abruptly from high seriousness into trivial silliness.', explanation: 'E.g., preparing to reveal global doom and announcing a missing sock.' },
      { question: 'Classify "A mother torn between saving her guilty son and reporting truth to court" as a type of conflict.', answer: 'Internal Conflict (Man vs Self).', explanation: 'Clash of moral duty vs maternal love inside her conscience.' },
    ],
  },
  {
    id: 'sss-literature-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'First Term',
    order: 8,
    title: 'African vs Non-African Literary Traditions',
    summary:
      'Oral African orature (griots, proverbs, praise panegyrics, trickster tales), Négritude & post-colonial protest vs Western Classical/Romantic/Modernist traditions.',
    readMinutes: 16,
    notes: [],
    introduction:
      'WAEC Literature deliberately tests BOTH African and Non-African set novels, plays, and poems side-by-side! Understanding how African writers graft ancestral drum rhythms, call-and-response proverbs, and anti-colonial pride onto English—contrasted with Western sonnet/blank-verse conventions and Industrial alienation—deepens comparative appreciation.',
    definitions: [
      { term: 'Orature (Oral Literature)', meaning: 'Spoken, chanted, and performed community art—epics, proverbs, riddles, dirges, and moonlit folktales—preserved by memory and performance before writing.' },
      { term: 'Griot (Oral Bard)', meaning: 'West African master storyteller, genealogist, and musician singing royal lineages and epics (e.g., Sundiata of Mali) with kora accompaniment.' },
      { term: 'Négritude Movement', meaning: '1930s–50s Francophone Black literary movement (Léopold Sédar Senghor, Aimé Césaire) celebrating African heritage, skin, rhythm, and dignity against colonial assimilation.' },
      { term: 'Call-and-Response / Proverbs', meaning: 'Participatory African oral pattern where audience answers singer’s chorus, paired with concise ancestral proverbs ("palm-oil with which words are eaten").' },
      { term: 'Post-Colonial Literature', meaning: 'African/Commonwealth writing confronting European colonization, cultural clash, independence disillusionment, and military/civil corruption.' },
    ],
    formulas: [
      { label: 'African Aesthetic Fusion', expression: 'Oral Heritage (Proverbs, Drum Rhythm, Ancestors) + English/French Language = Modern African Literature', notes: 'Achebe, Soyinka, Okot p’Bitek, and Ngũgĩ reshaped colonial English with indigenous cadence!' },
      { label: 'Non-African Eras Overview', expression: 'Renaissance/Elizabethan (Shakespeare) → Romantic (Wordsworth/Nature) → Victorian Social Critique → Modernism (Alienation/Free Verse)', notes: 'Helps identify date, tone, and form in unseen Non-African extracts!' },
    ],
    sections: [
      {
        heading: 'Distinctive Features of African Oral & Written Literature',
        paragraphs: [
          'African literature grows directly out of communal Orature: stories are never lonely silent paper objects—they involve performer + chanting audience ("Story-teller: Once upon a time! Audience: Time!"), animal tricksters (Tortoise/Ijapa, Ananse the spider), ancestral myths, panegyric praise songs, and funeral dirges.',
          'Early modern African literature reacted fiercely against racist European depictions (like Conrad’s Heart of Darkness): Senghor’s Négritude poetry glorified black womanhood and ancestral masks ("Black Woman"), Achebe’s Things Fall Apart showed complex pre-colonial dignity, and second-wave writers (Soyinka, Armah, Osundare) pivoted toward fearless satire against homegrown African tyrants and post-independence disillusionment.',
        ],
      },
      {
        heading: 'Key Non-African Literary Periods & Form Contrasts',
        paragraphs: [
          'Non-African prescribed traditions span Shakespearean/Elizabethan blank verse (unrhymed iambic pentameter exploring royal ambition and hubris), 18th-century Neoclassical wit/satire, Early-19th-century Romanticism (William Wordsworth, John Keats celebrating untouched Nature, childhood awe, and individual imagination against smoky factories), Victorian realism (class poverty, industrial grime), and 20th-century Modernism (T.S. Eliot, free verse, fragmented postwar disillusionment).',
          'Whereas Western individualism often centres isolated solitary wanderers, African literature routinely roots conflict inside extended family compounds, lineage duties, and sacred ancestral ties.',
        ],
      },
    ],
    typesList: [
      { name: 'African Panegyric & Dirge', description: 'Royal/ancestral praise poetry vs ceremonial funeral weeping chants.', example: 'Oriki Yoruba praises; Kofi Awoonor dirges.' },
      { name: 'Romantic Tradition (Non-African)', description: 'Emotion over cold logic, reverence for Nature, rustic ordinary diction.', example: 'Wordsworth’s "I Wandered Lonely as a Cloud".' },
      { name: 'Modernist / Angry Young Man Drama', description: 'Shattered postwar class illusion, clipped realistic speech, free verse.', example: 'John Osborne’s Look Back in Anger; T.S. Eliot.' },
    ],
    characteristics: [
      'African orature merges poetry, music, dance, drum beat, and audience participation seamlessly',
      'Proverbs compress multi-sentence legal and ethical wisdom inside African dialogue',
      'Romantic poetry prizes raw emotion, forests/rivers, and mystical childhood memory',
      'Modernist writers favour irregular free verse and stream-of-consciousness psychology',
    ],
    advantages: [
      'Comparative study exposes shared universal themes (love, power, betrayal, mortality) beneath distinct cultural garments',
      'African proverbs and oral cadences enrich global English expression creatively',
      'Knowing literary historical periods decodes diction ("thee/thou" vs free-verse slang) rapidly',
    ],
    disadvantages: [
      'Pure oral literature risks distortion or loss when elders pass away without recordings',
      'Translating tonal Yoruba/Igbo praise poetry into flat English strips away musical drum tonalities',
      'Treating African literature solely as "anti-colonial protest" ignores its rich love, family, and aesthetic craft',
    ],
    table: {
      title: 'African vs Classical/Western Literary Tendencies',
      headers: ['Dimension', 'Traditional / Modern African', 'Western Classical / Modern'],
      rows: [
        ['Origin & Delivery', 'Communal oral chant, drum & call-response', 'Written solo manuscript & printed verse'],
        ['Social Frame', 'Extended clan, ancestors, community duty', 'Individual autonomy, existential self'],
        ['Language Texture', 'Proverbs, vernacular idioms, myth', 'Blank verse, strict sonnets, or free verse'],
        ['Major Post-1950 Themes', 'Cultural clash, Négritude, post-independence graft', 'Industrial alienation, class anxiety, war disillusionment'],
      ],
    },
    diagram: {
      title: 'Evolution of Modern African Literature',
      ascii: `  Pre-Colonial Orature (Griots, Proverbs, Folktales)
         │  (Encounter with Colonialism & English/French)
         ▼
  Cultural Reclamation & Négritude (Achebe, Senghor, Ngũgĩ)
         │  (Post-1960 Independence Crisis)
         ▼
  Social Realism, Satire & Global Diaspora (Soyinka, Adichie, Osundare)`,
      description: 'Modern African writing evolved from ancestral oral storytelling through anti-colonial affirmation to bold domestic critique.',
    },
    workedExamples: [
      {
        problem: 'Explain three functions of proverbs inside African prose and drama (citing Chinua Achebe’s famous metaphor).',
        steps: [
          'Achebe wrote in Things Fall Apart: "Among the Ibo the art of conversation is regarded very highly, and proverbs are the palm-oil with which words are eaten."',
          'Functions: (1) Soften harsh rebukes politely so elders advise without insulting openly; (2) Preserve ancestral wisdom and legal precedent; (3) Establish authority, maturity, and cultural authenticity in speech.',
        ],
        answer: 'Soften blunt conflict, preserve ancestral ethics, and lend cultural weight/eloquence to dialogue.',
      },
      {
        problem: 'Contrast a major focus of European Romanticism (c. 1798–1837) with African Négritude Poetry (1930s–50s).',
        steps: [
          'European Romanticism (Wordsworth, Shelley) rebelled against cold Industrial Revolution factories by celebrating untamed nature, childhood wonder, and solitary imagination.',
          'African Négritude (Senghor, Césaire) rebelled against French cultural assimilation by celebrating Black beauty, ancestral rhythms, masks, and communal dignity.',
        ],
        answer: 'Romanticism resisted industrial materialism via nature/solitude; Négritude resisted colonial erasure via African pride/rhythm.',
      },
    ],
    keyPoints: [
      'Orature blends performance, drum rhythm, proverbs, trickster tales, and audience call-and-response',
      'Griots serve as West Africa’s oral historians and royal praise musicians',
      'Négritude (Senghor, Césaire) celebrated African beauty and heritage against French assimilation',
      'Achebe called proverbs "the palm-oil with which words are eaten"',
      'Western periods move across Elizabethan Blank Verse, Romantic Nature worship, Victorian Realism, and Modernism',
    ],
    topicSummary:
      'African literature fuses vibrant communal orature and anti-colonial affirmation with contemporary satire, contrasting illuminatingly against European Romantic, Victorian, and Modernist traditions.',
    practiceQuestions: [
      { question: 'Define "Orature".', answer: 'Spoken, chanted, and performed oral literary art transmitted across generations before/alongside writing.', explanation: 'Includes epics, proverbs, folktales, and dirges.' },
      { question: 'Who were West Africa’s traditional oral court historians and praise singers?', answer: 'Griots.', explanation: 'Preservers of royal genealogies like the Epic of Sundiata.' },
      { question: 'State the core goal of the Francophone Négritude literary movement.', answer: 'To affirm African cultural pride, beauty, rhythm, and dignity against European colonial contempt.', explanation: 'Championed by Léopold Sédar Senghor and Aimé Césaire.' },
      { question: 'Give one famous West African animal trickster figure common in oral folktales.', answer: 'Ijapa/Mbe (Tortoise) in Nigeria or Kwaku Ananse (Spider) in Ghana.', explanation: 'Uses cunning wit against stronger beasts.' },
      { question: 'Identify two core themes prized by English Romantic poets like William Wordsworth.', answer: 'Worship of unspoiled natural beauty and the emotional honesty of ordinary speech/childhood.', explanation: 'Reaction against cold industrial rationalism.' },
      { question: 'Why does Achebe famously describe proverbs as "the palm-oil with which words are eaten"?', answer: 'Proverbs coat dry or sensitive arguments smoothly so listeners digest wisdom respectfully and memorably.', explanation: 'Central rhetorical feature of Nigerian literature.' },
    ],
  },
];
