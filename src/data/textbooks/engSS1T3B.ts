import type {LessonTopic} from '../../types';

export const ENG_SS1_T3B_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-english-t3-s4',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'english',
    order: 21,
    title: 'Narrative & Descriptive Essays',
    summary:
      'Mastering story arcs (exposition, rising action, climax, resolution), past-tense control, "show, don’t tell", sensory imagery (sight, sound, smell, touch, taste), dialogue punctuation, and a complete model narrative excerpt.',
    readMinutes: 20,
    notes: [],
    introduction:
      'Stories and vivid descriptions captivate readers—and examiners reading eighty dry scripts a day light up when a well-crafted narrative drops them straight into a bustling market square or tense storm! Yet narrative essays collapse fast if they ramble without a plot climax, drop out of past tense, or "tell" flatly ("he was scared") instead of "showing" through sensory details.',
    definitions: [
      {term: 'Narrative Essay', meaning: 'A structured story recounting real or imagined events in chronological (or flashback) order around a clear conflict, climax, and resolution.'},
      {term: 'Descriptive Essay', meaning: 'Vivid writing painting a person, place, object, or scene so clearly through sensory language that the reader pictures it mentally.'},
      {term: 'Climax', meaning: 'The peak turning point of maximum tension or emotion in a narrative where the central problem hits crisis.'},
      {term: 'Sensory Imagery', meaning: 'Concrete words appealing to the five senses—sight, sound, smell, taste, and touch—making scenes feel real.'},
      {term: 'Show, Don’t Tell', meaning: 'Revealing emotion or character through physical action, dialogue, and concrete detail rather than bald abstract labels (e.g., "his hands trembled" instead of "he was nervous").'},
      {term: 'Foreshadowing / Flashback', meaning: 'Narrative techniques that either hint subtly at upcoming events (foreshadowing) or rewind briefly to an earlier decisive moment (flashback).'},
    ],
    formulas: [
      {label: 'Classic 5-Part Narrative Arc', expression: 'Hook / Setting → Rising Action → CLIMAX (Peak Tension) → Falling Action → Resolution / Lesson', notes: 'Always anchor events consistently in Past Tense!'},
      {label: 'Descriptive Organization Rule', expression: 'Wide Overview → Specific Zones (left-to-right / outside-to-inside) → Dominant Mood', notes: 'Avoid jumping randomly around a scene!'},
    ],
    sections: [
      {
        heading: 'Narrative Craft: Dialogue, Pacing & Showing Emotion',
        paragraphs: [
          'Weak narratives read like boring timetables: "We woke up at 6 a.m. We brushed our teeth. We ate rice. Then we went to Lagos." Skip trivial morning routines and dive directly into the turning point!',
        ],
        bullets: [
          '✗ Telling: "I was very scared when the dog ran at me."',
          '✓ Showing: "My throat went dry and my knees locked as the snarling Alsatian hurtled across the compound."',
          'Dialogue punctuation: "Run!" shouted Tunde, grabbing my wrist. (Comma/exclamation mark goes INSIDE quotation marks! Start a NEW paragraph for every new speaker!)',
          '✗ Tense drift: "The lights went out and everyone starts screaming." → ✓ "The lights went out and everyone started screaming."',
        ],
      },
      {
        heading: 'Model Descriptive-Narrative Opening (Market at Dusk)',
        paragraphs: [
          '     By five o’clock, Balogun Market hummed like an overheated generator. Crimson tomatoes gleamed beside pyramids of orange carrots while traders clanged brass bells to lure hurried commuters. Overhead, dark rain clouds sagged low, throwing a bruised shadow across corrugated zinc roofs. The sudden metallic tang of ozone mingled with smoky suya spice drifting from the corner grill.\n     "Pack up the cloth before the heavens split!" Mama shouted, hoisting a heavy bundle onto my shoulder. Seconds later, the first fat drops hammered the tarpaulins like flung pebbles, sending shoppers scurrying beneath narrow awnings in a frantic chorus of laughter and sliding sandals.',
        ],
      },
    ],
    typesList: [
      {name: 'First-Person Narrative ("I")', description: 'Told intimately from the narrator’s own eyes.', example: 'A day I will never forget.'},
      {name: 'Proverb / Moral Story', description: 'Plot proving a traditional saying naturally.', example: 'Look before you leap.'},
      {name: 'Spatial Descriptive Essay', description: 'Paints a place/person moving systematically.', example: 'My grandmother’s kitchen / A crowded motor park.'},
    ],
    characteristics: [
      'Narratives keep ONE dominant point of view and consistent past tense throughout.',
      'Strong adjectives and vivid verbs ("scurried", "hammered", "gleamed") beat vague ones ("nice", "bad", "went", "got").',
      'End stories with a crisp closing echo or genuine earned lesson—avoid tacking on "And then I woke up, it was all a dream!" (examiners hate it!).',
    ],
    advantages: [
      'Memorable imagery and controlled suspense lift Expression and Content scores dramatically.',
    ],
    disadvantages: [
      'Dream endings, impossible Hollywood coincidences, and unpunctuated dialogue penalize believability and accuracy.',
    ],
    table: {
      title: 'Upgrading Weak "Telling" to Vivid "Showing"',
      headers: ['Flat Telling', 'Sensory Showing Upgrade', 'Sense Used'],
      rows: [
        ['The room was dirty.', 'Cobwebs draped the fan while sour dust coated every desk.', 'Sight / Smell'],
        ['The crowd was loud.', 'Drums thumped as hundreds cheered and whistles pierced the air.', 'Sound'],
        ['He was angry.', 'His jaw tightened and he slammed the ledger flat on the counter.', 'Sight / Action'],
        ['The stew tasted good.', 'Warm peppery thyme tingled on my tongue with rich smoked fish.', 'Taste / Touch'],
      ],
    },
    diagram: {
      title: 'The Narrative Plot Mountain',
      ascii:
        '                          /\\  CLIMAX (peak danger/twist)\n' +
        '                         /  \\\n' +
        '      Rising Action     /    \\  Falling Action\n' +
        '                       /      \\\n' +
        '  Hook + Setting -----/        \\------ Resolution + Lasting Lesson',
      description: 'Every strong narrative builds steadily toward a single high-tension climax before resolving cleanly.',
    },
    workedExamples: [
      {
        problem: 'Punctuate this spoken exchange properly: where are you going asked Bola i am rushing to the clinic replied Ada.',
        steps: [
          'Enclose spoken words in quotation marks.',
          'Start a new paragraph when speaker changes from Bola to Ada.',
          'Keep question mark inside quotes; lowercase "asked/replied".',
        ],
        answer: '"Where are you going?" asked Bola.\n"I am rushing to the clinic," replied Ada.',
      },
      {
        problem: 'Replace flat verbs in: "The thief went quickly out of the room and got into the dark street."',
        steps: [
          'Swap "went quickly" for a sharper movement verb ("bolted", "darted", "sprinted").',
          'Swap "got into" for "vanished into" / "slipped into".',
        ],
        answer: '"The thief bolted out of the room and vanished into the dark street."',
      },
    ],
    keyPoints: [
      'Skip boring wake-up routines; open right near the action or turning point.',
      'Show emotions via physical cues and sensory details instead of naming abstract labels.',
      'Punctuate dialogue cleanly and begin a fresh paragraph for every new speaker.',
      'Stay strictly in Past Tense and avoid cliché "it was all a dream" endings.',
    ],
    topicSummary:
      'Narrative essays drive reader interest through a focused conflict, rising tension, decisive climax, and earned resolution in consistent past tense; descriptive essays build vivid scenes via organized spatial detail and five-sense imagery. Strong verbs and clean dialogue punctuation elevate both essay types.',
    practiceQuestions: [
      {question: '1. Why do WAEC examiners discourage ending stories with "Then I woke up and realized it was a dream"?', answer: 'It feels lazy, dodges real plot resolution, and cheats the reader out of genuine consequences.'},
      {question: '2. Rewrite using "show, don’t tell": "She was very nervous before her speech."', answer: 'Example: "Her palms turned clammy as she clutched the crumpled cue card, swallowing hard before stepping toward the microphone."'},
      {question: '3. Punctuate: dont drop that flask shouted Mr. Obi it contains acid.', answer: '"Don’t drop that flask!" shouted Mr. Obi. "It contains acid."'},
      {question: '4. Give two sensory details (one sound, one smell) for a morning village scene.', answer: 'Sound: roosters crowing and pestles thumping inside mortars. Smell: woodsmoke drifting from cooking hearths mingled with dew-wet earth.'},
      {question: '5. What is the difference between a chronological narrative and a flashback?', answer: 'Chronological moves strictly forward in time; flashback opens in the present or peak moment before briefly rewinding to explain earlier events.'},
      {question: '6. State two ways to organize a descriptive essay about your school compound.', answer: 'Spatially (from front gate inward to classrooms, library, and playing field) OR chronologically (quiet dawn → bustling assembly → break → dusk).'},
    ],
  },
  {
    id: 'ss1-english-t3-s5',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'english',
    order: 22,
    title: 'Expository Essay Planning',
    summary:
      'Step-by-step planning of informative/expository essays: unpacking prompts, thesis statements, topic sentences, cohesive discourse markers, cause-and-effect vs process organization, and avoiding opinionated rants.',
    readMinutes: 18,
    notes: [],
    introduction:
      'An expository essay explains HOW something works, WHY a problem occurs, or WHAT measures solve it—calmly, logically, and factually. Think of topics like "Causes of Youth Unemployment", "How to Reduce Road Accidents", or "Benefits of Renewable Energy". Half the battle is won in the first 5 minutes of planning before writing a single full paragraph.',
    definitions: [
      {term: 'Expository Essay', meaning: 'A factual, objective, well-organized composition designed to inform, explain, analyze causes/effects, or describe a process clearly.'},
      {term: 'Thesis Statement', meaning: 'The single clear sentence (usually ending the introduction) declaring the central focus and main roadmap of the entire essay.'},
      {term: 'Topic Sentence', meaning: 'The opening sentence of each body paragraph announcing that paragraph’s ONE main point.'},
      {term: 'Discourse Markers (Cohesive Devices)', meaning: 'Transition words linking ideas logically across sentences and paragraphs (e.g., firstly, furthermore, consequently, however, in conclusion).'},
      {term: 'Brainstorming Spider/Web', meaning: 'A quick 3-minute planning diagram branching 4–5 distinct core ideas and concrete examples out from the essay prompt.'},
      {term: 'Objective Tone', meaning: 'Balanced, calm, evidence-driven phrasing avoiding angry accusations, emotional slang, or heavy first-person "I feel..." bias.'},
    ],
    formulas: [
      {label: '5-Paragraph Expository Blueprint', expression: 'Intro (Hook + Thesis) → Body 1 → Body 2 → Body 3 → Body 4 (Optional) → Conclusion (Summary + Recommendation)', notes: 'Each body paragraph ≈ 90–110 words → comfortably hits 480–520 words!'},
      {label: 'PEEL Body Paragraph Formula', expression: 'P (Point/Topic Sentence) → E (Explanation) → E (Example/Evidence) → L (Link back to Thesis)', notes: 'Guarantees meaty, non-repetitive paragraphs!'},
    ],
    sections: [
      {
        heading: 'How to Unpack Prompts & Plan in 5 Minutes',
        paragraphs: [
          'Always circle the EXACT instruction verb and scope inside a prompt. On "Causes and Solutions of Examination Malpractice", spending 4 paragraphs listing causes and only 1 hasty sentence on solutions throws away half the Content marks!',
        ],
        bullets: [
          'Minute 1: Read prompt twice; split into required halves (e.g., 2–3 Causes + 2–3 Solutions).',
          'Minutes 2–3: Jot 5 distinct bullet points + 1 real Nigerian example under each (NO overlapping points!).',
          'Minute 4: Write your one-sentence Thesis Statement listing the direction.',
          'Minute 5: Check order (most important/logical flow) and pick cohesive transitions.',
        ],
      },
      {
        heading: 'Transitions That Glue Expository Paragraphs Smoothly',
        paragraphs: [
          'Replacing robotic "Also... Also... And also..." with varied, exact linkers instantly lifts your Organization score:',
        ],
        bullets: [
          'Adding points: furthermore, moreover, in addition, equally important.',
          'Showing cause/effect: consequently, therefore, as a result, thus, stemming from.',
          'Showing contrast: however, nevertheless, on the other hand, conversely.',
          'Giving examples: for instance, specifically, notably, as illustrated by.',
          'Concluding: in summary, to conclude, ultimately, taken together.',
        ],
      },
    ],
    typesList: [
      {name: 'Cause-and-Effect Essay', description: 'Analyzes root reasons and concrete outcomes.', example: 'Causes and effects of urban flooding.'},
      {name: 'Process ("How-To") Essay', description: 'Explains chronological steps clearly.', example: 'How solar panels generate electricity.'},
      {name: 'Compare-and-Contrast Essay', description: 'Weighs similarities and differences evenly.', example: 'Boarding school versus day school.'},
      {name: 'Problem–Solution Essay', description: 'Balances diagnosis with workable remedies.', example: 'Curbing plastic waste in Nigerian cities.'},
    ],
    characteristics: [
      'One core idea per paragraph; never merge two unrelated points or repeat the same idea with new words.',
      'Balances formal clarity with concrete everyday illustrations.',
      'Reaches 450–550 words smoothly when planned with 4 PEEL body paragraphs.',
    ],
    advantages: [
      'Five minutes of outlining prevents drifting off-topic, repetition, and rushed unbalanced endings.',
    ],
    disadvantages: [
      'Writing cold with zero plan often repeats Point 1 three different ways and runs short of words.',
    ],
    table: {
      title: 'PEEL Paragraph Demonstration (Topic: Reducing Road Accidents)',
      headers: ['PEEL Step', 'Sentence Example', 'Purpose'],
      rows: [
        ['P — Point', 'Strict enforcement of speed limits sharply curtails highway crashes.', 'Declares single paragraph focus'],
        ['E — Explain', 'Excessive speed lengthens braking distance and worsens impact severity.', 'Unpacks logical mechanism'],
        ['E — Example', 'Installing radar cameras along busy expressways deters reckless overtaking.', 'Concrete real-world proof'],
        ['L — Link', 'Thus, disciplined policing remains central to safer Nigerian roads.', 'Ties back to thesis'],
      ],
    },
    diagram: {
      title: '5-Minute Essay Planning Map',
      ascii:
        '  PROMPT: "Causes & Solutions of Flooding"\n' +
        '     |-- INTRO    : Rising storm floods + thesis (causes + remedies)\n' +
        '     |-- BODY 1   : Cause — Dumping refuse in drains  [PEEL]\n' +
        '     |-- BODY 2   : Cause — Building on natural waterways [PEEL]\n' +
        '     |-- BODY 3   : Remedy — Desilting + strict waste bins [PEEL]\n' +
        '     |-- BODY 4   : Remedy — Enforcing town-planning bans [PEEL]\n' +
        '     |-- CONCLUDE : Restate thesis + urge civic responsibility',
      description: 'Balanced 2-causes + 2-remedies outline ensuring full coverage of both halves of a two-part prompt.',
    },
    workedExamples: [
      {
        problem: 'Draft a crisp thesis statement for: "Discuss the causes and remedies of truancy in secondary schools."',
        steps: [
          'Name the issue cleanly (truancy).',
          'Preview BOTH halves (causes + remedies) neutrally without announcing "In this essay I will write...".',
        ],
        answer: '"Although truancy in secondary schools stems largely from peer pressure, weak supervision, and poor motivation, coordinated action by parents, teachers, and counsellors can curb it effectively."',
      },
      {
        problem: 'Replace the repetitive starter "Also" in three consecutive sentences with exact discourse markers.',
        steps: [
          'Idea 2 adds a second cause → "Furthermore," / "Moreover,".',
          'Idea 3 contrasts → "However," / "On the other hand,".',
          'Idea 4 states an outcome → "Consequently," / "As a result,".',
        ],
        answer: 'Use "Furthermore,", "However,", and "Consequently," to signal exact logical relations.',
      },
    ],
    keyPoints: [
      'Split two-part prompts evenly (e.g., 2 Causes + 2 Remedies) before writing a single word.',
      'Build every body paragraph with PEEL: Point → Explain → Example → Link.',
      'Use precise transitions (furthermore, consequently, however) instead of repeating "And / Also".',
      'End by restating the thesis in fresh words plus a grounded recommendation.',
    ],
    topicSummary:
      'Expository essays inform and analyze objectively using a 5-minute balanced outline, clear thesis statement, PEEL body paragraphs, varied cohesive discourse markers, and concrete examples—hitting 450+ words cleanly without repetition or emotional bias.',
    practiceQuestions: [
      {question: '1. State what PEEL stands for in essay writing.', answer: 'Point (Topic Sentence), Explain, Example/Evidence, Link back to thesis.'},
      {question: '2. Why is "In this essay I am going to talk about pollution" a weak opening compared to a proper thesis statement?', answer: 'It sounds mechanical and empty, revealing no clear angle or preview of the actual causes/solutions being analyzed.'},
      {question: '3. Give three discourse markers showing contrast.', answer: 'However, nevertheless, on the other hand, conversely, whereas, in contrast.'},
      {question: '4. Explain why a 4-paragraph body with ~100 words each easily satisfies WAEC’s minimum length.', answer: 'Intro (~60 words) + 4 × 100 words body (~400 words) + Conclusion (~55 words) ≈ 515 words—safely above 450 words.'},
      {question: '5. Spot the flaw if a candidate writes 4 paragraphs on "causes" and 2 lines on "solutions" for a "Causes and Solutions" prompt.', answer: 'Severe imbalance—fails to treat both parts of the prompt adequately, cutting Content marks.'},
      {question: '6. Convert this emotional line into objective expository tone: "Drivers are crazy fools who kill innocent people!"', answer: '"Reckless speeding and drunk driving continue to endanger innocent road users nationwide."'},
    ],
  },
  {
    id: 'ss1-english-t3-s6',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'english',
    order: 23,
    title: 'Spelling, Punctuation & Proofreading',
    summary:
      'Conquering WAEC’s top 20 misspelled words, apostrophe mastery (possession vs contraction vs "its/it’s"), comma splices, semicolon/colon usage, quotation marks, and a systematic 4-pass proofreading routine.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Even a brilliant essay with clever ideas loses up to 10 precious Mechanical Accuracy marks if littered with comma splices, missing apostrophes, and misspellings like "occured", "seperate", "untill", or "recieve"! Because WAEC deducts marks per individual slip up to zero in that band, a calm 5-minute proofreading routine literally saves an entire grade level.',
    definitions: [
      {term: 'Comma Splice', meaning: 'Incorrectly joining two complete independent clauses with ONLY a comma (e.g., "I ran home, it started raining").'},
      {term: 'Apostrophe of Possession', meaning: 'Uses ’s (singular/irregular plural: "boy’s", "children’s") or s’ (regular plural: "boys’") to show ownership—never on possessive pronouns ("its/hers/theirs")!'},
      {term: 'Homophone Confusion', meaning: 'Mixing up words that sound identical yet carry distinct spellings and meanings (e.g., their/there/they’re, principal/principle, weather/whether, lose/loose).'},
      {term: 'Semicolon (;)', meaning: 'Punctuation joining two closely related independent clauses without a coordinating conjunction (e.g., "She revised daily; her results shone").'},
      {term: 'Colon (:)', meaning: 'Introduces a list, formal explanation, or quotation after a complete clause (e.g., "Bring three items: a pen, a ruler, and a pencil").'},
      {term: 'Run-On (Fused) Sentence', meaning: 'Two complete independent clauses slammed together with zero punctuation or conjunction.'},
    ],
    formulas: [
      {label: 'Four Legal Ways to Fix a Comma Splice', expression: 'Full stop (.)  |  Semicolon (;)  |  Comma + FANBOYS (for, and, nor, but, or, yet, so)  |  Subordinator (because/although)', notes: 'Never leave two full sentences separated by just a comma!'},
      {label: 'Its vs It’s Foolproof Test', expression: 'Expand mentally to "it is" / "it has": YES → it’s  |  NO (ownership!) → its', notes: 'Same test for who’s/whose, they’re/their, you’re/your!'},
      {label: 'i-before-e Core Spelling Rule', expression: '"i before e EXCEPT after c" (believe, friend, chief  vs  receive, ceiling, deceive)', notes: 'Notable exceptions: seize, weird, foreign, leisure, height.'},
    ],
    sections: [
      {
        heading: 'WAEC’s Most-Frequently Misspelled Words & Homophones',
        paragraphs: [
          'Memorize the exact trouble spots bolded inside each word below—these appear year after year in student scripts:',
        ],
        bullets: [
          'Double-letter traps: aCCoMModate, oCCuRRed, eMBaRRaSS, coMMiTTee, neCeSSary, proFeSSion, oCCasion (one s!).',
          'Silent / swapped vowel traps: sepARate (NOT "er"), defINitely, govERnment, enviRONment, privilEGe, independENT, recEive, belIeve, untIL (one l!), grateful (NOT "greatful").',
          'Confusable pairs: lose (misplace) vs loose (not tight); affect (verb) vs effect (noun); advice (noun) vs advise (verb); practice (noun) vs practise (verb); stationery (paper) vs stationary (still).',
        ],
      },
      {
        heading: 'Apostrophe, Comma & Capitalization Essentials',
        paragraphs: [
          'Keep apostrophes out of ordinary plurals (✗ "mango’s for sale"!) and possessive pronouns (✗ "the dog wagged it’s tail"!). Use commas cleanly after introductory adverbs/clauses ("However, we left early.") and around non-essential appositives.',
        ],
        bullets: [
          '✗ "The students’s bags" → ✓ "The students’ bags" (plural ending in -s adds apostrophe ONLY!).',
          '✓ "The children’s playground" (irregular plural not ending in -s adds ’s!).',
          '✗ "Its raining outside." → ✓ "It’s raining outside." ("It is" fits!).',
          '✗ "The city lost it’s charm." → ✓ "The city lost its charm." (Possessive!).',
        ],
      },
    ],
    typesList: [
      {name: 'End Marks (. ? !)', description: 'Terminate statements, direct questions, and exclamations.', example: 'Did you hear the news?'},
      {name: 'Comma Splice / Run-On', description: 'Classic clause-joining error fixed by period, semicolon, or FANBOYS.', example: 'He fell, but he stood up.'},
      {name: 'British Noun/Verb "-ce/-se"', description: 'Nigerian/British WAEC English spells noun "-ce" and verb "-se".', example: 'advice (n.) / advise (v.); licence (n.) / license (v.).'},
    ],
    characteristics: [
      'Always keep spelling consistent with British/WAEC standards (colour, favour, centre, programme, travelled, cancelled).',
      'Proofread BACKWARD sentence by sentence for spelling so your brain stops auto-correcting words it expects to see.',
    ],
    advantages: [
      'A disciplined proofreading check catches 60–80% of accidental slips immediately before submission.',
    ],
    disadvantages: [
      'Rushing off straight after writing the final word leaves careless homophones and missing full stops on the page.',
    ],
    table: {
      title: 'Top Homophones & British Noun/Verb Pairs',
      headers: ['Word A (Meaning)', 'Word B (Meaning)', 'Sample Correct Usage'],
      rows: [
        ['advice (noun)', 'advise (verb)', 'He gave good advice; I advise caution.'],
        ['practice (noun)', 'practise (verb)', 'Daily practice helps you practise well.'],
        ['affect (verb)', 'effect (noun)', 'Drought affects crops; the effect is hunger.'],
        ['principal (head / main)', 'principle (rule / belief)', 'Our principal defends honesty as a principle.'],
        ['stationary (not moving)', 'stationery (writing gear)', 'A stationary truck delivered stationery.'],
        ['lose (fail to keep)', 'loose (not tight)', 'Tie that loose lace so you don’t lose a shoe.'],
      ],
    },
    diagram: {
      title: 'The 4-Pass 5-Minute Proofreading Routine',
      ascii:
        '  PASS 1 (1 min): Punctuation — End stops, ?, comma splices, apostrophes\n' +
        '  PASS 2 (1 min): Verbs       — Tense drift + Subject–Verb concord\n' +
        '  PASS 3 (2 min): Spelling    — Homophones (their/there, its/it’s, -ce/-se)\n' +
        '  PASS 4 (1 min): Format      — Address, date, heading, paragraphs, word count',
      description: 'Four targeted micro-sweeps spot far more real errors than passively re-reading once.',
    },
    workedExamples: [
      {
        problem: 'Spot and fix ALL SIX errors: "The principle gave good advise, it’s definately neccessary untill the bus is stationery."',
        steps: [
          '1. "principle" (rule) → "principal" (school head).',
          '2. "advise" (verb) → "advice" (noun).',
          '3. Comma splice between two full sentences → use semicolon (or full stop).',
          '4. "definately" → "definitely".',
          '5. "neccessary" → "necessary".',
          '6. "untill" → "until"; "stationery" (paper) → "stationary" (stopped).',
        ],
        answer: '"The principal gave good advice; it is definitely necessary until the bus is stationary."',
      },
      {
        problem: 'Fix the apostrophes: "Its a shame the ladies handbags lost their zip’s."',
        steps: [
          '"Its" = "It is" → "It’s".',
          '"ladies" = plural possessive → "ladies’".',
          '"zip’s" = ordinary plural (no ownership!) → "zips".',
        ],
        answer: '"It’s a shame the ladies’ handbags lost their zips."',
      },
    ],
    keyPoints: [
      'Never use an apostrophe to form simple plurals ("zips", "mangoes", "1990s") or possessive pronouns ("its", "hers", "theirs").',
      'Fix comma splices with a full stop, semicolon, or comma + FANBOYS.',
      'Master British noun/verb spelling pairs: advice/advise, practice/practise, licence/license.',
      'Keep Nigerian/WAEC British spellings consistent: colour, centre, programme, travelled.',
    ],
    topicSummary:
      'Clean spelling, accurate punctuation (apostrophes, semicolons, colons, comma-splice fixes), British noun/verb pairs, and a quick 4-pass proofreading check shield your Mechanical Accuracy score across every written composition.',
    practiceQuestions: [
      {question: '1. Correct the spelling of: "accomodate, embarass, recieve, occured, seperate, commitee".', answer: 'accommodate, embarrass, receive, occurred, separate, committee.'},
      {question: '2. Fix the comma splice in two different ways: "The bell rang, the students rushed out."', answer: '(1) "The bell rang; the students rushed out." (2) "The bell rang, and the students rushed out." (Or use a full stop.)'},
      {question: '3. Choose: "The dog licked (its / it’s) paw because (its / it’s) injured."', answer: 'its paw; it’s injured.'},
      {question: '4. Choose: "Poor sleep will (affect / effect) your focus, creating a negative (affect / effect) on scores."', answer: 'affect; effect.'},
      {question: '5. Punctuate correctly: "You need three skills patience accuracy and stamina"', answer: '"You need three skills: patience, accuracy, and stamina."'},
      {question: '6. Choose: "The new (stationery / stationary) shop sells pens beside a (stationery / stationary) bus stop."', answer: 'stationery shop; stationary bus stop.'},
    ],
  },
  {
    id: 'ss1-english-t3-s7',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'english',
    order: 24,
    title: 'SS1 Comprehensive English Mock',
    summary:
      'Full end-of-SS1 diagnostic exam uniting Grammar & Concord, Lexis/Phrasal Verbs, Oral English (44 sounds + stress + rhymes), Comprehension/Figures of Speech, Summary, and Composition planning—with complete worked solutions.',
    readMinutes: 24,
    notes: [],
    introduction:
      'Congratulations on completing SS1 English Language! Before stepping up to SS2 clauses, formal debates, and advanced summary, test yourself across every single skill you built across all three terms: parts of speech, concord, tenses, phrasal verbs, active/passive & reported speech, pure vowels, diphthongs, consonants, stress, rhymes, reading comprehension, summary compression, and letter/article formats.',
    definitions: [
      {term: 'Diagnostic Mock', meaning: 'A full cross-syllabus timed test identifying strong areas to maintain and weak pockets to revise before advancing to SS2.'},
      {term: 'Paper 1 (Lexis & Structure)', meaning: 'Objective test covering grammar, concord, idioms, phrasal verbs, synonyms, antonyms, and register cloze passages.'},
      {term: 'Paper 2 (Writing, Comp. & Summary)', meaning: 'Long-form exam combining 450-word Essay/Letter (50), Comprehension (20), and Summary (30).'},
      {term: 'Paper 3 (Test of Orals)', meaning: 'Objective test evaluating monophthongs, diphthongs, consonants, silent letters, rhymes, word stress, emphatic stress, and intonation.'},
      {term: 'Distractor Option', meaning: 'A plausible-looking wrong MCQ choice planted specifically to catch common habits (eye rhymes, wrong prepositions, comma splices).'},
      {term: 'Error Log', meaning: 'A personal notebook list recording every mistake missed on mocks alongside the exact rule that fixes it.'},
    ],
    formulas: [
      {label: 'SS1 Overall Readiness Target', expression: 'Paper 1 (≥70%)  +  Paper 2 (≥65%)  +  Paper 3 (≥70%)  →  Strong A/B SS2 Launch!', notes: 'Focus revision immediately on whichever paper lags lowest.'},
      {label: 'Final MCQ Sanity Check', expression: '1. Sound Orals aloud  |  2. Strip Concord distractors  |  3. Test Vocabulary slot-in', notes: 'Eliminate two obvious distractors first!'},
    ],
    sections: [
      {
        heading: 'Part A — Integrated Grammar, Lexis & Orals Rapid Mock',
        paragraphs: [
          'Attempt every question mentally before checking the worked solutions right below:',
        ],
        bullets: [
          'Q1 (Concord): Neither the head boy nor the prefects ____ satisfied with the meal. (was / were) → ✓ were (proximity matches plural "prefects").',
          'Q2 (Tense): By the time the coach arrived, the players ____ warming up. (finished / had finished) → ✓ had finished (earlier past).',
          'Q3 (Preposition): She congratulated her sister ____ winning the scholarship. (for / on) → ✓ on.',
          'Q4 (Oral Vowel): Pick the same vowel as "w**o**rk": (A) fork (B) storm (C) journey (D) broad → ✓ (C) journey (/ɜː/).',
          'Q5 (Stress): Choose 1st-syllable stress: (A) referee (B) education (C) calendar (D) advise → ✓ (C) CA-len-dar.',
          'Q6 (Emphatic): "ADA painted the yellow fence." → ✓ "Did BOLA paint the yellow fence?" (swaps ONLY "Ada").',
        ],
      },
      {
        heading: 'Part B — Mini Comprehension & Summary Revision Passage',
        paragraphs: [
          'PASSAGE: "Public libraries remain quiet powerhouses inside bustling towns. First, they lend expensive textbooks and novels free of charge to students whose families cannot afford personal copies. Beyond books, many modern libraries provide quiet desks shielded from generator noise and blazing heat, helping learners concentrate deeply. Furthermore, trained librarians guide curious readers swiftly toward reliable research sources, saving them from misleading online rumours."',
          'TASKS: (1) Replace "bustling" (adj). (2) Name the figure in "quiet powerhouses". (3) In THREE crisp sentences, state the benefits of public libraries.',
        ],
        bullets: [
          '(1) bustling → busy / lively / crowded.',
          '(2) Metaphor (also oxymoron-like contrast of "quiet" + "powerhouses") → libraries are humble, calm places carrying huge educational impact.',
          '(3) Summary: (a) Public libraries lend costly books to students for free. (b) They offer calm, comfortable study spaces for deep focus. (c) Librarians direct readers to trustworthy information.',
        ],
      },
    ],
    typesList: [
      {name: 'Grammar & Concord Review', description: 'Head nouns, proximity, stative verbs, backshift.', example: 'One of the girls who SING.'},
      {name: 'Lexis & Format Review', description: 'Register, phrasal verbs, letter vs article format.', example: 'Zero addresses in an article!'},
      {name: 'Oral English Review', description: '44 sounds, silent letters, suffix stress, emphatic stress.', example: 'debt (silent b), weigh/day (/eɪ/).'},
    ],
    characteristics: [
      'A true mock mixes all three WAEC papers to expose weak links before SS2.',
      'Recording missed rules inside an error log cuts repeat mistakes by half on the next exam.',
    ],
    advantages: [
      'End-of-year synthesis cements SS1 grammar, orals, writing, and reading into lasting skill.',
    ],
    disadvantages: [
      'Peeking at answers before trying each question creates false familiarity without real exam stamina.',
    ],
    table: {
      title: 'SS1 English Language Term-by-Term Mastery Map',
      headers: ['Term', 'Core Areas Covered', 'Key Check Rule'],
      rows: [
        ['First Term', 'Word classes, Noun phrases, Nominalization, Clauses, Concord, Tenses, Pure vowels, Agric/Fish, Informal/Semi-formal letters', 'Head noun rules verb; 1 address in personal letters'],
        ['Second Term', 'Advanced Concord, Diphthongs/Consonants, Phrasal verbs, Passive/Reported, Formal letters, Articles, Summary, Figures of speech', '2 addresses + signature in formal letters; own-word complete sentences'],
        ['Third Term', 'Integrated Paper 2, Stress/Emphatic, Rhymes/Intonation, Health/Law/Finance, Narrative/Expository essays, Proofreading', '4-pass edit; sound beats spelling in Orals'],
      ],
    },
    diagram: {
      title: 'SS1 → SS2 Readiness Bridge',
      ascii:
        '  [Grammar & Concord]  +  [44 Sounds & Stress]  +  [Letters / Essays / Summary]\n' +
        '                               |\n' +
        '                               v\n' +
        '          READY FOR SS2: Complex Clauses, Debates, Reports & Critical Reading!',
      description: 'All three SS1 terms interlock directly to support heavier SS2 analytical reading and persuasive writing.',
    },
    workedExamples: [
      {
        problem: 'Spot and fix ALL FIVE errors in this SS1 mock sentence: "Although the principle tried hard, but each of the boys were looking forward to see their’s prize."',
        steps: [
          '1. Delete "but" (double conjunction with "Although").',
          '2. "principle" → "principal".',
          '3. "each of the boys" → singular "was".',
          '4. "looking forward to" + gerund → "seeing".',
          '5. "their’s prize" → "his prize" (agrees with singular "each", no apostrophe!).',
        ],
        answer: '"Although the principal tried hard, each of the boys was looking forward to seeing his prize."',
      },
      {
        problem: 'Match the right format (Informal / Semi-formal / Formal / Article): (a) School magazine essay on recycling. (b) Complaint to electricity company. (c) Apology to your cousin.',
        steps: [
          '(a) Magazine readership → Article (Headline + Body + Byline only).',
          '(b) Company authority → Formal letter (2 addresses + Heading + Yours faithfully + Signature + Full name).',
          '(c) Close peer/relative → Informal letter (1 address + Dear [First Name] + Yours ever + First name).',
        ],
        answer: '(a) Article; (b) Formal letter; (c) Informal letter.',
      },
    ],
    keyPoints: [
      'Review every missed mock item in a personal error log to lock down the exact rule.',
      'Mastery across SS1 rests on 3 pillars: accurate concord/tenses, 44-sound oral awareness, and clean paper formatting.',
      'Always read Paper 2 summary questions first and paraphrase into one complete sentence per point.',
      'Keep proofreading for 5 full minutes at the end of every test.',
    ],
    topicSummary:
      'This comprehensive SS1 mock integrates word classes, concord, tenses, phrasal verbs, passive/reported speech, all 44 English sounds, stress and intonation, comprehension, summary, essays, letters, and proofreading—verifying complete readiness to advance into SS2 English.',
    practiceQuestions: [
      {question: '1. Choose: "One of the players who (was / were) injured last week (has / have) returned."', answer: '"were" (antecedent "players"); "has" (subject "One").'},
      {question: '2. Report: "Where did you buy this dictionary?" Ada asked Musa.', answer: '"Ada asked Musa where he had bought that dictionary."'},
      {question: '3. Pick the word that rhymes with "pl**ou**gh": (A) rough (B) cough (C) allow (D) slow.', answer: '(C) allow (/aʊ/).'},
      {question: '4. Give the exact passive voice of: "The prefects are sweeping the assembly hall."', answer: '"The assembly hall is being swept by the prefects."'},
      {question: '5. State the word class and meaning of "prescribe" vs "dispense" in hospital register.', answer: 'Both are verbs. "Prescribe" = doctor orders medicine; "dispense" = pharmacist measures out and issues the medicine.'},
      {question: '6. Correct: "He prefered rice than yam, and never congratulated me for passing."', answer: '"He preferred rice to yam, and never congratulated me on passing."'},
    ],
  },
];
