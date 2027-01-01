import type {LessonTopic} from '../../types';

export const ENG_SS2_T1B_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-english-t1-s4',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'english',
    order: 5,
    title: 'Oral English: Consonant Clusters',
    summary:
      'Initial (up to 3 consonants: str-, spl-, scr-) and final (up to 4 consonants: -mpts, -xths) consonant clusters, resisting vowel epenthesis (inserting unwanted vowels), and plural "-s" pronunciation rules (/s/, /z/, /ɪz/).',
    readMinutes: 18,
    notes: [],
    introduction:
      'Many Nigerian languages alternate consonant-vowel smoothly (CV-CV), whereas English crowds up to THREE consonants before a vowel ("street", "splash") and FOUR consonants after a vowel ("texts" /teksts/, "tempts" /tempts/) with NO vowel tucked in between! Adding an extra vowel ("s-chool", "fil-um") or dropping the final consonant changes words and trips students in WAEC Test of Orals.',
    definitions: [
      {term: 'Consonant Cluster', meaning: 'Two or more consecutive consonant sounds pronounced together inside the same syllable with NO intervening vowel sound (e.g., "spr-" in spring; "-lts" in belts).'},
      {term: 'Initial Cluster (Onset)', meaning: 'Up to three consonant sounds before the syllable vowel—when three appear, the first is ALWAYS /s/, followed by /p, t, k/, then /l, r, j, w/ (e.g., splash, street, squeeze).'},
      {term: 'Final Cluster (Coda)', meaning: 'Two to four consonant sounds stacked after the vowel (e.g., desk /sk/, asks /sks/, prompts /mpts/, sixths /ksθs/).'},
      {term: 'Vowel Epenthesis', meaning: 'The non-standard habit of inserting an extra short vowel inside a cluster to make it easier to say (e.g., pronouncing "film" as "filum" or "school" as "sukuul").'},
      {term: 'Consonant Deletion (Cluster Reduction)', meaning: 'Dropping the final consonant of a cluster (e.g., saying "fas" for "fast" or "ask" for "asked"), hiding tense and plural endings.'},
      {term: 'Sibilant Sounds', meaning: 'Hissing/buzzing consonants (/s, z, ʃ, ʒ, tʃ, dʒ/) after which plural/3rd-person "-s/-es" is pronounced /ɪz/.'},
    ],
    formulas: [
      {label: 'English 3-Consonant Initial Pattern', expression: '/s/  +  (/p/, /t/, /k/)  +  (/l/, /r/, /w/, /j/)  +  VOWEL', notes: 'e.g., split, street, screen, squeeze, stew!'},
      {label: 'Plural / 3rd-Person "-s" Rule', expression: 'After voiceless → /s/ (cats) | After voiced/vowel → /z/ (dogs, plays) | After sibilant → /ɪz/ (buses, judges)', notes: 'Always check the SOUND before "-s", not the spelling!'},
    ],
    sections: [
      {
        heading: 'Resisting Hidden Clusters & Vowel Insertion',
        paragraphs: [
          'Remember: English counts consonant SOUNDS, not letters! "Ship" has 4 letters but only 1 initial consonant sound /ʃ/ (NOT a cluster!). Conversely, "tax" ends in /ks/ (2 consonant sounds—a cluster hiding inside one letter "x"!).',
        ],
        bullets: [
          '✓ One sound (NOT a cluster): sh /ʃ/, ch /tʃ/, th /θ, ð/, ng /ŋ/, ph /f/.',
          '✓ Hidden cluster in spelling: x = /ks/ (box /bɒks/, exact /ɪɡˈzækt/); qu = /kw/ (queen /kwiːn/); u = /juː/ (student /ˈstjuːdənt/).',
          '✗ Epenthesis trap: "fil-um", "a-the-lete", "um-be-re-lla". → ✓ Clean clusters: film /fɪlm/, athlete /ˈæθliːt/, umbrella /ʌmˈbrelə/.',
          '✗ Dropping past/plural clusters: "He *ask* me yesterday" (drops /t/ in "asked" /ɑːskt/!).',
        ],
      },
      {
        heading: 'Mastering Difficult Final Clusters in Speech & Exams',
        paragraphs: [
          'Drill these WAEC-tested final consonant stacks slowly first, then smoothly at normal pace without dropping the tail sound:',
        ],
        bullets: [
          '-sks /sks/: masks, tasks, desks, asks (keep both /k/ and final /s/!).',
          '-sts /sts/: tests, lists, ghosts, tourists.',
          '-kts /kts/: facts, acts, directs, insects.',
          '-mpts /mpts/: tempts, prompts, attempts.',
          '-ŋθ /ŋθ/: length, strength (do NOT say "lent" or "strent"!).',
          'Note on "-s": "cats" /s/, "bags" /z/, "watches" /ɪz/, "horses" /ɪz/, "laughs" /s/, "loves" /z/.',
        ],
      },
    ],
    typesList: [
      {name: '2-Consonant Initial (CCV)', description: 'Common pairs like /bl, br, tr, dr, fl, gr, pl, sm, sn, st/.', example: 'blue, train, smile, glass.'},
      {name: '3-Consonant Initial (CCCV)', description: 'Strictly starts with /s/ + /p,t,k/ + /l,r,w,j/.', example: 'spring, street, scream, square.'},
      {name: 'Final Clusters (VCC–VCCCC)', description: 'Plurals, past tenses, and ordinal endings stack up to 4 consonants.', example: 'asked /skt/, texts /ksts/, sixths /ksθs/.'},
    ],
    characteristics: [
      'Judge clusters strictly by IPA SOUNDS, never written digraphs like "th", "sh", "ch", or "ck".',
      'Watch words with silent letters that BREAK an apparent cluster: "debt" ends in /t/ (NOT /bt/); "climb" ends in /m/ (NOT /mb/); "listen" has NO /st/ cluster (/ˈlɪsn/)!',
    ],
    advantages: [
      'Crisp consonant clusters make spoken English instantly intelligible to international listeners and clarify plural/past endings.',
    ],
    disadvantages: [
      'Confusing digraph letters ("sh", "th") with true consonant clusters tricks careless students on Paper 3.',
    ],
    table: {
      title: 'Cluster or Digraph? Tricky WAEC Paper 3 Examples',
      headers: ['Word', 'IPA Sounds', 'Cluster Count', 'Why?'],
      rows: [
        ['street', '/striːt/', '3-initial (/str/)', 's + t + r all pronounced'],
        ['school', '/skuːl/', '2-initial (/sk/)', '"sch" = /sk/, NOT /skh/'],
        ['church', '/tʃɜːtʃ/', '0 clusters!', '"ch" = single affricate /tʃ/'],
        ['box', '/bɒks/', '2-final (/ks/)', 'Single letter "x" = two sounds!'],
        ['debt', '/det/', '0 final!', 'Silent "b" leaves only /t/'],
        ['texts', '/teksts/', '4-final (/ksts/)', 'k + s + t + s all sounded'],
      ],
    },
    diagram: {
      title: 'Anatomy of a 3-Consonant Initial Cluster',
      ascii:
        '     Slot 1       Slot 2         Slot 3        Nucleus\n' +
        '    [ /s/ ]  +  [ /p, t, k/ ] + [ /l, r, w, j/ ] + VOWEL\n' +
        '       s            p               r             ing    --> "spring"\n' +
        '       s            t               r             eet    --> "street"\n' +
        '       s            k               w             are    --> "square"',
      description: 'Every native English three-consonant onset strictly follows this exact /s/ + stop + liquid/glide formula.',
    },
    workedExamples: [
      {
        problem: 'Pick the word whose final "-s" is pronounced differently: (A) cakes (B) shops (C) bags (D) laughs.',
        steps: [
          'Check sound before "-s": cake (/k/ voiceless → /s/), shop (/p/ voiceless → /s/), laugh (/f/ voiceless → /s/).',
          'bag (/ɡ/ voiced → /z/!).',
        ],
        answer: '(C) bags (/z/).',
      },
      {
        problem: 'How many consonant sounds start the words: "throw", "square", "knight", "split"?',
        steps: [
          'throw /θrəʊ/ → 2 (/θr/).',
          'square /skweə/ → 3 (/skw/).',
          'knight /naɪt/ → 1 (/n/, silent k!).',
          'split /splɪt/ → 3 (/spl/).',
        ],
        answer: '2, 3, 1, 3.',
      },
    ],
    keyPoints: [
      'Judge clusters strictly by SPOKEN sounds—digraphs (sh, ch, th, ng) count as 1 sound, while "x" counts as 2 (/ks/).',
      'Watch silent letters (debt, comb, knee, whistle) that erase apparent clusters.',
      'Avoid vowel insertion (epenthesis) inside "film", "athlete", "school", and avoid dropping past "-ed" endings.',
      'Plural/3rd-person "-s": voiceless → /s/, voiced/vowel → /z/, sibilant → /ɪz/.',
    ],
    topicSummary:
      'English permits rich consonant clusters—up to three consonants initially (/s/ + stop + liquid/glide) and four finally—alongside predictable "-s" ending pronunciations (/s/, /z/, /ɪz/). Judging strictly by spoken sounds rather than letters defeats digraph and silent-letter exam traps.',
    practiceQuestions: [
      {question: '1. Classify the plural "-s" sound (/s/, /z/, or /ɪz/) in: benches, dogs, hats, roses, pens, cliffs.', answer: 'benches /ɪz/, dogs /z/, hats /s/, roses /ɪz/, pens /z/, cliffs /s/.'},
      {question: '2. Which word contains a true initial 3-consonant cluster: (A) shriek (B) stream (C) three (D) chain?', answer: '(B) stream (/str/). ("shriek" = /ʃr/, 2; "three" = /θr/, 2; "chain" = /tʃ/, 1.)'},
      {question: '3. Identify the final consonant cluster in "prompts" and "asked".', answer: 'prompts: /mpts/ (4 consonants); asked: /skt/ (3 consonants).'},
      {question: '4. Explain why "climb" does NOT end in a consonant cluster.', answer: 'The final "b" is silent (/klaɪm/), leaving only the single consonant sound /m/.'},
      {question: '5. Name the pronunciation error when someone says "um-be-rel-la" or "fi-lum".', answer: 'Vowel epenthesis (inserting unwanted vowels inside consonant clusters).'},
      {question: '6. Give two English words containing the hidden final cluster /ks/.', answer: 'Examples: box, tax, six, fix, relax, index.'},
    ],
  },
  {
    id: 'ss2-english-t1-s5',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'english',
    order: 6,
    title: 'Summary Writing: Multi-Paragraph',
    summary:
      'Synthesizing ideas spread across 5–6 long WAEC paragraphs, distinguishing main arguments from extended anecdotes, merging duplicate points across paragraphs, and crafting crisp balanced summary sentences.',
    readMinutes: 21,
    notes: [],
    introduction:
      'By SS2, summary passages stretch to 400–500 words across five or six paragraphs—and a single requested point might span two sentences while a tempting story eats up an entire paragraph carrying ZERO summary marks! Learning how to map paragraphs, fuse overlapping ideas, and answer multi-part prompts accurately secures consistent 25–30/30 scores.',
    definitions: [
      {term: 'Paragraph Mapping', meaning: 'Writing a 2–3 word margin label beside each paragraph indicating its role (e.g., "Intro", "Cause 1", "Example — skip", "Remedy 2") before drafting.'},
      {term: 'Point Synthesis', meaning: 'Combining two related details scattered across adjacent sentences or paragraphs into one tight, comprehensive summary sentence.'},
      {term: 'Umbrella Term (Hypernym)', meaning: 'A broad general noun summarizing a specific list cleanly (e.g., "vehicles" for "buses, vans, taxis, and motorcycles").'},
      {term: 'Distractor Paragraph', meaning: 'An opening narrative or extended illustration setting mood without containing any core point required by the questions.'},
      {term: 'Parallel Structure (Preamble)', meaning: 'Matching grammatical form across every numbered sentence attached to one shared preamble.'},
    ],
    formulas: [
      {label: 'Multi-Paragraph Attack Protocol', expression: 'Scan Questions → Label Paragraphs → Strike Out Anecdotes → Merge Duplicates → Draft & Count Sentences', notes: 'Check exact count: "In THREE sentences..." means strictly 3!'},
      {label: 'Strict Anti-Lifting Target', expression: 'Swap ≥70% of non-technical wording + Condense to 8–16 crisp words per sentence', notes: 'Keep essential key nouns (like "malaria" or "tax") if no cleaner synonym exists.'},
    ],
    sections: [
      {
        heading: 'Spotting Where Real Points Hide Across Long Passages',
        paragraphs: [
          'Notice a common WAEC architecture: Paragraph 1 introduces the problem (often story-style, zero points); Paragraphs 2–4 hide 1–2 main points EACH; Paragraph 5 shifts via "However" or "To solve this" into remedies! Look closely at transition signposts ("Firstly", "Another major factor", "Equally troubling", "Above all", "Consequently").',
        ],
        bullets: [
          'Watch the trap of repeating the SAME point twice just because the author re-explained it with a fresh example in Paragraph 4!',
          'Always check whether a question asks for BOTH halves ("two causes" AND "two solutions")—label your answers (a)(i), (a)(ii) and (b)(i), (b)(ii) cleanly.',
        ],
      },
      {
        heading: 'Full Worked Multi-Paragraph Summary Passage',
        paragraphs: [
          'PARA 1: "Last Tuesday, twelve-year-old Halima missed her terminal Mathematics test—not because she disliked numbers, but because her family could no longer keep up with soaring household expenses triggered by inflation."',
          'PARA 2: "Across urban neighbourhoods, food staples like rice, beans, and cooking oil have doubled in price within a year. Families cut back on meat, eggs, and fruit, weakening children’s nutrition and leaving many too hungry to focus during afternoon lessons."',
          'PARA 3: "Transport fares have climbed steeply too following fuel-price adjustments. Consequently, students living far from campus trek long distances under harsh sun, arriving drained and tardy, while teachers themselves miss first-period briefings."',
          'PARA 4: "Yet forward-looking communities are fighting back. Parent–teacher associations now operate shared school-bus pools to halve daily commuting costs, while local churches and community groups run subsidized weekday lunch kitchens so pupils stay energized."',
          'QUESTION (a): In TWO sentences, one for each, state the negative effects of inflation on schooling mentioned in the passage. (b) In TWO sentences, state how communities are responding.',
        ],
        bullets: [
          '(a)(i) Rising food prices weaken students’ nutrition and classroom concentration.',
          '(a)(ii) Steep transport costs force students and teachers to arrive late and exhausted.',
          '(b)(i) Parent–teacher associations organize shared buses to lower commuting expenses.',
          '(b)(ii) Community groups provide affordable weekday meals so learners remain alert.',
          'Check: Notice Halima’s personal anecdote (Para 1) is stripped; lists ("rice, beans, oil") become "food"; "churches and community groups" becomes "community groups". Exactly 4 crisp complete sentences!',
        ],
      },
    ],
    typesList: [
      {name: 'Signpost Scanning', description: 'Tracking "First, Moreover, Yet, Finally" to spot paragraph boundaries.', example: '"Yet" signals shift from problems to solutions.'},
      {name: 'Example Pruning', description: 'Deleting personal anecdotes and illustrations cleanly.', example: 'Cut "Halima missed her test last Tuesday".'},
      {name: 'Umbrella Generalization', description: 'Collapsing specific nouns into concise class labels.', example: '"meat, eggs, fruit" → "balanced food/nutrition".'},
    ],
    characteristics: [
      'Every single summary point stands cleanly as one grammatical sentence (Subject + Finite Verb).',
      'Watch pronoun ambiguity: write "Parents..." or "Students..." instead of starting with vague "They...".',
      'Never quote direct speech or rhetorical questions inside summary sentences.',
    ],
    advantages: [
      'Paragraph mapping prevents missing a quiet point buried in the middle of Paragraph 3.',
    ],
    disadvantages: [
      'Skipping the anecdote filter wastes precious sentence slots on Halima’s story instead of the general cause.',
    ],
    table: {
      title: 'Pruning Checklist Across Multi-Paragraph Summary Drafts',
      headers: ['Raw Passage Element', 'Keep or Cut?', 'How to Handle'],
      rows: [
        ['Personal intro story ("Halima...")', 'CUT', 'Skip name; extract general trend if needed'],
        ['Specific list ("rice, beans, oil")', 'COMPRESS', 'Replace with umbrella term ("food staples")'],
        ['Signpost shift ("However, communities...")', 'KEEP', 'Marks start of solutions section'],
        ['Repeated restatement of Point 1', 'MERGE', 'Never count the same idea as two points'],
      ],
    },
    diagram: {
      title: 'Multi-Paragraph Mapping Grid',
      ascii:
        '  Para 1: [Anecdote — Halima]     -->  (SKIP story detail)\n' +
        '  Para 2: [Food prices/nutrition] -->  Effect (a)(i)\n' +
        '  Para 3: [Transport/lateness]    -->  Effect (a)(ii)\n' +
        '  Para 4: [Bus pool + Lunches]    -->  Responses (b)(i) & (b)(ii)',
      description: 'Quick 10-second margin map tying each paragraph straight to the exact sub-question.',
    },
    workedExamples: [
      {
        problem: 'Merge these two related lines from separate sentences into ONE crisp own-word summary sentence: "Heavy smoke from nearby factories clogs children’s lungs. Additionally, polluted air worsens asthma attacks among elderly neighbours."',
        steps: [
          'Both lines express one unified point: industrial air pollution harms community respiratory health.',
          'Merge "children" + "elderly" → "residents" (or "the young and old").',
        ],
        answer: '"Industrial air pollution causes serious respiratory illnesses among both children and elderly residents."',
      },
      {
        problem: 'Why would this answer lose marks for Question (a): "Halima could not attend her Mathematics exam last Tuesday because things became expensive."',
        steps: [
          'Treats one illustrative anecdote (Halima) as a general point.',
          'Uses vague filler ("things became expensive") instead of food/transport impact.',
        ],
        answer: 'Fails to generalize beyond the introductory example and misses the actual school effects in Paragraphs 2–3.',
      },
    ],
    keyPoints: [
      'Map every paragraph with a 2-word margin tag BEFORE drafting a single sentence.',
      'Skip introductory anecdotes, figures of speech, and lists of examples.',
      'Merge repeated points so you never supply duplicates for two distinct marks.',
      'Label multi-part answers identically to the prompt: (a)(i), (a)(ii), (b)(i), (b)(ii).',
    ],
    topicSummary:
      'Multi-paragraph summary writing relies on margin mapping, spotting transition shifts, pruning anecdotes and lists with umbrella terms, fusing duplicate ideas, and delivering exact numbered complete sentences in your own words.',
    practiceQuestions: [
      {question: '1. What is a "distractor paragraph" in WAEC summary passages?', answer: 'An introductory anecdote or extended illustration that creates context but holds no standalone core point required by the questions.'},
      {question: '2. Replace with one umbrella word: (a) taxis, buses, tricycles, lorries (b) malaria, cholera, measles (c) Abuja, Lagos, Kano, Enugu.', answer: '(a) commercial vehicles / transport; (b) diseases; (c) Nigerian cities.'},
      {question: '3. Fix this vague sentence: "They do it so that they can stop them from being hungry."', answer: '"Community groups provide affordable meals so students stay focused." (Replaces ambiguous "they/it/them".)'},
      {question: '4. Give four transition signposts that commonly introduce a NEW distinct summary point.', answer: 'Firstly/Another, Furthermore/Moreover, However/Nevertheless (for shift), Finally/In addition.'},
      {question: '5. Why should you NEVER write "For example..." inside a summary answer?', answer: 'Examples are illustrative details that must be excluded from concise summaries.'},
      {question: '6. Merge into one ≤12-word sentence: "Drivers speed recklessly. In addition, drivers overtake blindly on sharp curves and cause fatal crashes."', answer: '"Reckless speeding and dangerous overtaking cause deadly road accidents." (9 words.)'},
    ],
  },
  {
    id: 'ss2-english-t1-s6',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'english',
    order: 7,
    title: 'Comprehension: Tone, Mood & Bias',
    summary:
      'Reading critically to identify writer’s tone (ironic, indignant, admiring, objective, nostalgic), passage mood, writer’s purpose, fact vs opinion, and hidden bias—illustrated with a worked passage.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Two writers can report the exact same event using completely different words: one calls protesters "angry mobs blocking progress", another calls them "passionate citizens demanding justice". Advanced comprehension questions probe beneath plot facts to ask: What is the writer’s ATTITUDE? What is the MOOD of the scene? Is this passage neutral or BIASED? Spotting loaded diction makes you a sharp critical reader.',
    definitions: [
      {term: 'Tone', meaning: 'The writer’s attitude toward the subject or reader, revealed through word choice and punctuation (e.g., sarcastic, sympathetic, admiring, critical, objective, nostalgic).'},
      {term: 'Mood (Atmosphere)', meaning: 'The emotional feeling created INSIDE the reader by the passage’s setting and imagery (e.g., tense, gloomy, joyful, peaceful, suspenseful).'},
      {term: 'Author’s Purpose', meaning: 'The primary goal behind a text: to inform, persuade, entertain, criticize, warn, or commemorate.'},
      {term: 'Bias', meaning: 'Unfair leaning toward one side of an issue using emotionally loaded words while hiding or distorting opposing evidence.'},
      {term: 'Connotation vs Denotation', meaning: 'Denotation is a word’s neutral dictionary meaning; connotation is the emotional positive/negative charge it carries (e.g., "frugal" [positive] vs "stingy" [negative]).'},
      {term: 'Fact vs Opinion', meaning: 'A fact can be checked objectively with evidence ("Nigeria has 36 states"); an opinion reflects personal judgement or belief ("Abuja is the finest city in Africa").'},
    ],
    formulas: [
      {label: 'Tone-Detection Equation', expression: 'Adjectives/Verbs (Connotation)  +  Irony/Punctuation  +  Evidence Balance  =  Exact Tone Label', notes: 'Quote ONE loaded word to justify your tone answer!'},
      {label: 'Exact Tone Vocabulary Bank', expression: 'objective | sympathetic | critical | indignant | admiring | nostalgic | sarcastic | cautionary | optimistic', notes: 'Avoid vague labels like "good tone" or "bad tone"!'},
    ],
    sections: [
      {
        heading: 'How Loaded Words Signal Bias & Attitude',
        paragraphs: [
          'Always test descriptive words for emotional spin (connotation). Notice how swapping one adjective instantly flips a writer’s hidden bias:',
        ],
        bullets: [
          'Neutral: "The principal enforced the new uniform rule."',
          'Positive bias: "The visionary principal restored discipline through the smart new uniform policy."',
          'Negative bias: "The rigid principal imposed yet another harsh uniform decree."',
          'Fact check: Look for verifiable dates, measurements, and official data. Opinions sneak in via modal/value words ("should", "obviously", "ridiculous", "unfairly", "best").',
        ],
      },
      {
        heading: 'Worked Passage: Spotting Tone, Mood & Writer’s Purpose',
        paragraphs: [
          'PASSAGE: "Whenever election season rolls around, our streets blossom overnight with glossy posters promising ‘clean water for all’ and ‘smooth highways by Christmas’. Yet barely three weeks after the cheers fade, those same grinning faces vanish behind tinted windscreens, leaving dusty craters and silent dry taps behind. How astonishingly short the memory of a victorious politician can be!"',
        ],
        bullets: [
          'Tone: Sarcastic / cynical / disillusioned / critical (signalled by ironic "blossom", "grinning faces", and mocking exclamation "How astonishingly short...!").',
          'Mood: Bitter, frustrated, disappointed.',
          'Purpose: To criticize broken campaign promises and expose political neglect.',
          'Evidence of bias / loaded diction: "grinning faces", "vanish behind tinted windscreens", "dusty craters".',
        ],
      },
    ],
    typesList: [
      {name: 'Objective / Neutral Tone', description: 'Balanced, factual, calm diction with no emotional leaning.', example: 'Scientific report, encyclopedia note.'},
      {name: 'Nostalgic Tone', description: 'Warm, wistful longing for happy past memories.', example: 'Recalling grandmother’s evening folktales.'},
      {name: 'Indignant / Critical Tone', description: 'Controlled anger pointing out unfairness or corruption.', example: 'Protest editorial on neglected hospitals.'},
      {name: 'Sarcastic / Ironic Tone', description: 'Mocking praise masking real disapproval.', example: '"How thoughtful of him to arrive two hours late!"'},
    ],
    characteristics: [
      'Tone describes the WRITER’s attitude; mood describes the READER’s emotional atmosphere.',
      'Never use vague adjectives like "nice" or "sad"—reach for precise academic labels (sympathetic, indignant, reverent, satirical, cautious).',
    ],
    advantages: [
      'Detecting bias and irony protects readers from propaganda, fake news, and misleading adverts—while winning top inference marks in WAEC & JAMB.',
    ],
    disadvantages: [
      'Reading sarcastic passages literally completely flips comprehension answers backwards.',
    ],
    table: {
      title: 'Denotation vs Positive & Negative Connotation',
      headers: ['Neutral Term', 'Positive Connotation', 'Negative Connotation'],
      rows: [
        ['Careful with money', 'thrifty / frugal', 'stingy / miserly'],
        ['Firm in opinion', 'determined / resolute', 'stubborn / pig-headed'],
        ['Young / inexperienced', 'youthful / energetic', 'immature / naive'],
        ['Quiet / reserved', 'thoughtful / calm', 'aloof / antisocial'],
        ['Group gathered', 'crowd / supporters', 'mob / rabble'],
      ],
    },
    diagram: {
      title: 'Tone vs Mood Distinction',
      ascii:
        '  WRITER’S ATTITUDE (in word choice & irony)  ==>  TONE  (critical, admiring, sarcastic)\n' +
        '  ATMOSPHERE FELT BY READER (in imagery)      ==>  MOOD  (tense, eerie, joyful, gloomy)',
      description: 'Keep Tone (speaker’s stance) strictly distinct from Mood (overall emotional climate).',
    },
    workedExamples: [
      {
        problem: 'Classify each as Fact or Opinion: (a) "Water freezes at 0 °C at sea level." (b) "History is far more interesting than Physics." (c) "The match ended 2–1 on Saturday."',
        steps: [
          '(a) Measurable scientific fact → FACT.',
          '(b) Personal taste/judgement ("more interesting") → OPINION.',
          '(c) Verifiable score record → FACT.',
        ],
        answer: '(a) Fact; (b) Opinion; (c) Fact.',
      },
      {
        problem: 'Identify the tone: "I still remember the warm glow of kerosene lamps, the crackle of roasted groundnuts, and Grandfather’s gentle laugh echoing across the courtyard."',
        steps: [
          'Words: "still remember", "warm glow", "gentle laugh" look back affectionately at childhood.',
          'Exact academic label: nostalgic (warm, affectionate).',
        ],
        answer: 'Nostalgic and affectionate tone.',
      },
    ],
    keyPoints: [
      'Tone = writer’s attitude; Mood = emotional atmosphere felt by the reader.',
      'Connotation reveals hidden bias (e.g., "mob" vs "supporters", "stingy" vs "frugal").',
      'Watch exclamation marks and mocking praise for sarcastic/ironic tone.',
      'Always support tone answers with 1–2 exact words quoted from the passage.',
    ],
    topicSummary:
      'Critical reading uncovers what lies behind plain facts: writer’s tone, passage mood, purpose, fact-versus-opinion, and connotative bias. Replacing vague guesses with exact labels backed by quoted text evidence masters SS2 and JAMB inference questions.',
    practiceQuestions: [
      {question: '1. Differentiate between "tone" and "mood".', answer: 'Tone is the writer’s attitude toward the topic (e.g., critical, admiring); mood is the emotional atmosphere created for the reader (e.g., tense, peaceful).'},
      {question: '2. Spot the bias: "While brave residents protested, the ruthless council stubbornly refused to listen."', answer: 'Loaded adjectives ("brave" vs "ruthless", "stubbornly") clearly favour residents and portray the council negatively without quoting its reasons.'},
      {question: '3. Give the neutral word, positive word, and negative word for "confident in oneself".', answer: 'Neutral: confident; Positive: poised / assured; Negative: arrogant / conceited.'},
      {question: '4. What is the tone of: "Every citizen must obey traffic lights; otherwise, avoidable tragedies will continue claiming young lives"?', answer: 'Urgent, cautionary, and serious.'},
      {question: '5. Explain why "The Nile is the longest river in Africa" is a fact while "The Nile is the most beautiful river in Africa" is an opinion.', answer: 'Length is objectively measurable; beauty depends on subjective personal taste.'},
      {question: '6. Quote two clues proving sarcasm in: "Oh, brilliant! Dropping the glass beaker right before inspection saved us hours of grading!"', answer: '"Oh, brilliant!" (false praise) and "saved us hours" (clearly mocking an actual disaster).'},
    ],
  },
  {
    id: 'ss2-english-t1-s7',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'english',
    order: 8,
    title: 'Formal Letter: Editor & Complaints',
    summary:
      'Advanced formal letters addressed to newspaper editors (public advocacy) and corporate/government heads (service complaints), highlighting impersonal public voice, evidence-backed claims, and a full model Letter to the Editor.',
    readMinutes: 21,
    notes: [],
    introduction:
      'Unlike an article (which has NO addresses), a Letter to the Editor uses the FULL two-address formal letter layout—addressing "The Editor," of a newspaper—to bring urgent community issues before both citizens and policymakers! Pairing that advocacy format with razor-sharp evidence and courteous complaints elevates your SS2 Paper 2 writing well into distinction territory.',
    definitions: [
      {term: 'Letter to the Editor', meaning: 'A formal two-address letter submitted to a newspaper’s editorial column to share informed public commentary, praise, or urgent complaints.'},
      {term: 'Public-Interest Framing', meaning: 'Opening with "I would be grateful if you could allow me space in your widely read newspaper to highlight..." rather than personal complaints alone.'},
      {term: 'Redress', meaning: 'Official compensation, repair, replacement, or corrective action politely requested in a complaint letter.'},
      {term: 'Verifiable Evidence', meaning: 'Concrete dates, invoice numbers, counts, or eyewitness occurrences strengthening a complaint instead of vague grumbling.'},
      {term: 'Newspaper Sign-Off', meaning: 'Formal closing including "Yours faithfully,", signature, full name, and optionally town/city of residence.'},
    ],
    formulas: [
      {label: 'Letter to the Editor Opening Move', expression: '"Dear Sir, → [HEADING] → Kindly allow me a little space in your widely read newspaper to..."', notes: 'Polite, concise, immediately states the civic issue!'},
      {label: 'Complaint Escalation Rule', expression: 'State Fact/Date → Describe Impact → State Prior Reports → Request Clear Action & Deadline', notes: 'Firm yet calm — zero insults or threats!'},
    ],
    sections: [
      {
        heading: 'Key Nuances Separating Editor Letters from Private Complaints',
        paragraphs: [
          'Notice one smart difference: when complaining directly to a company manager, you ask THEM to fix or refund your product. When writing to the Editor of a newspaper, you are NOT asking the Editor to fill potholes personally—you are asking the Editor to publish your letter so the responsible authority acts!',
        ],
        bullets: [
          '✗ Silly error: "Dear Editor, please come and repair our bad road immediately!"',
          '✓ Smart framing: "Through your esteemed newspaper, I call on the Ministry of Works to repair the collapsed culvert promptly."',
          'Always double-check recipient address: "The Editor,\nThe Daily Chronicle,\nP.O. Box 104,\nLagos."',
          'Include town/city below full name at the close so readers know where you are writing from.',
        ],
      },
      {
        heading: 'Full Model Letter to the Editor (WAEC Standard)',
        paragraphs: [
          '                                                    19, Palm Grove Estate,\n                                                    Port Harcourt,\n                                                    Rivers State.\n                                                    9th November, 2026.\nThe Editor,\nThe National Herald,\nLagos.\n\nDear Sir,\n\n              THE DANGEROUS RISE OF PHONE-USAGE BY COMMERCIAL DRIVERS\n\n     Kindly allow me space in your widely read newspaper to express deep concern over the alarming number of commercial bus and taxi drivers who text or make unrestrained phone calls while speeding through busy streets.\n     Every morning, commuters watch helplessly as drivers steer with one elbow while scrolling through messages or holding loud arguments on their handsets. Even a three-second glance away from the windscreen at sixty kilometres per hour carries a vehicle fifty metres blind—more than enough to strike a pedestrian crossing or slam into braking traffic ahead. Two minor collisions occurred near Mile One junction last month alone for precisely this reason.\n     No passenger’s journey should depend on a driver’s divided attention. I therefore appeal through your influential column to the Federal Road Safety Corps and transport unions to intensify strict spot-checks, impose heavy deterrent fines on offenders, and run continuous safety workshops in motor parks. Passengers must also summon the courage to speak up calmly whenever a driver reaches for a phone mid-journey.\n     Publishing these concerns will remind both motorists and regulators that every life inside a vehicle matters far more than an incoming text message.\n                                                    Yours faithfully,\n                                                    [Signature]\n                                                    Efe Oghene,\n                                                    Port Harcourt.',
        ],
      },
    ],
    typesList: [
      {name: 'Letter to the Editor', description: 'Raises civic issues publicly via newspaper column; urges authorities to act.', example: 'Flooding, exam malpractice, road safety.'},
      {name: 'Formal Service Complaint', description: 'Sent directly to manager/agency seeking refund, repair, or restoration.', example: 'Faulty billing, defective appliance, noise nuisance.'},
    ],
    characteristics: [
      'Uses full two-address layout, subject heading, zero contractions, zero slang.',
      'Appeals calmly to shared civic interest rather than attacking individuals personally.',
      'Provides specific details (places, numbers, realistic safety/cost consequences).',
    ],
    advantages: [
      'Strong civic vocabulary and realistic concrete data earn high Content and Expression marks effortlessly.',
    ],
    disadvantages: [
      'Asking the newspaper editor to personally construct roads or arrest offenders shows poor audience awareness.',
    ],
    table: {
      title: 'Direct Complaint Letter vs Letter to the Editor',
      headers: ['Element', 'Direct Complaint Letter', 'Letter to the Editor'],
      rows: [
        ['Recipient', 'Manager / Chairman / DPO', 'The Editor, [Newspaper Name]'],
        ['Who fixes the problem?', 'The recipient’s own office', 'Relevant authority reading the paper'],
        ['Opening line', 'I write to complain formally about...', 'Kindly allow me space in your widely read paper...'],
        ['Closing line', 'I expect repair/replacement by...', 'Publishing this will alert authorities to act...'],
        ['Sign-off', 'Yours faithfully, + Sig + Full Name', 'Yours faithfully, + Sig + Full Name + Town'],
      ],
    },
    diagram: {
      title: 'Audience Routing Inside a Letter to the Editor',
      ascii:
        '  [Writer]  --->  [The Editor (prints letter)]  --->  [Public + Authorities act!]\n' +
        '  (Do NOT ask the Editor to fix the pipe personally!)',
      description: 'Visual reminder distinguishing the intermediary role of a newspaper editor from a direct service manager.',
    },
    workedExamples: [
      {
        problem: 'Fix the audience blunder: "Dear Editor, I give you seven days to fix the broken streetlights in my street or I will stop buying your paper."',
        steps: [
          'Newspaper editors do not maintain municipal streetlights.',
          'Hostile threat violates polite formal tone.',
          'Reframe respectfully to publish the complaint for the Local Government Chairman’s attention.',
        ],
        answer: '"Dear Sir, Through your esteemed medium, I urge the Local Government Chairman to repair the broken streetlights along our street to restore night-time safety."',
      },
      {
        problem: 'Write a crisp factual complaint detail with a concrete date and remedy for a faulty newly bought generator.',
        steps: [
          'State purchase date, receipt number, defect, and requested action (repair/replacement).',
        ],
        answer: '"On 14th October, I purchased a 3.5 kVA generator (Receipt No. 4029) from your Ikeja branch; it has failed to ignite since day three despite following all manual steps. I kindly request a prompt warranty inspection and replacement."',
      },
    ],
    keyPoints: [
      'Letter to the Editor uses FULL formal two-address layout (unlike an Article!).',
      'Ask the Editor to *publish* your concern—direct the actual demand to the responsible ministry or council.',
      'Use firm, calm, factual evidence (dates, locations, receipts, counts)—never insults or threats.',
      'Include your town/city beneath your signed full name in letters to the editor.',
    ],
    topicSummary:
      'Formal letters to the editor harness newspapers to spotlight civic problems for public authorities, while direct complaint letters press service providers for specific redress. Both enforce two-address formatting, courteous impersonal register, zero contractions, concrete evidence, and signed "Yours faithfully" closes.',
    practiceQuestions: [
      {question: '1. Why is it wrong to address a Letter to the Editor with no recipient address?', answer: 'A Letter to the Editor is a formal letter, so it requires both the writer’s address (right) and the Editor’s newspaper address (left).'},
      {question: '2. State what you should include right below your full name when closing a Letter to the Editor.', answer: 'Your town/city (or school/community name).'},
      {question: '3. Give three concrete details that make a complaint about overbilling credible.', answer: 'Account/meter number, exact billing period/dates, disputed amount vs previous average bill.'},
      {question: '4. Correct the tone: "Mr. Manager, your pathetic workers ruined my parcel and I demand cash NOW."', answer: '"I regret to report that my parcel arrived damaged on 4th November, and I kindly request a review and appropriate refund."'},
      {question: '5. Differentiate between addressing "The Editor" for a Letter to the Editor and submitting an Article.', answer: 'Letter to Editor uses 2 addresses, "Dear Sir,", and "Yours faithfully,"; Article uses Headline + Body + Byline only.'},
      {question: '6. State one phrase used respectfully when opening a Letter to the Editor.', answer: '"Kindly allow me space in your widely read newspaper to draw attention to..."'},
    ],
  },
];
