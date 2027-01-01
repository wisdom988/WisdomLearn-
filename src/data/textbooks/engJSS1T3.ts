import type {LessonTopic} from '../../types';

export const ENG_JSS1_T3_TOPICS: LessonTopic[] = [
  {
    id: 'jss1-english-t3-s1',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'english',
    order: 1,
    title: 'Formal Letter Structure',
    summary: 'Mastering official business/application letters with two addresses, formal salutation, underlined title, polite objective tone, and signature closing.',
    readMinutes: 13,
    notes: [
      'A **formal letter** has **TWO addresses** (writer top right, recipient left below date), a **TITLE**, and **ZERO contractions** (`cannot`, NOT `can’t`)!',
      'End strictly with **“Yours faithfully,” + signature + FULL NAME**!',
    ],
    introduction:
      'Applying to a principal for a library card, reporting broken street lights to your local council, or writing to a newspaper editor requires a **formal (official) letter** — crisp, respectful, structured, and straight to the point.',
    definitions: [
      {term: 'Formal Letter', meaning: 'Official letter addressed to a person in authority or organisation regarding public, school, or business matters.'},
      {term: 'Recipient’s Address', meaning: 'Designation and full address of the official written on the **left margin** directly below the date line.'},
      {term: 'Heading / Subject Title', meaning: 'Concise summary line written in **ALL CAPS** OR **initial capitals underlined** right after the salutation.'},
    ],
    formulas: [
      {label: '7-Part Formal Letter Layout', expression: '1. Writer Address + Date (R) → 2. Recipient Address (L) → 3. Dear Sir/Madam, → 4. TITLE → 5. Formal Body → 6. Yours faithfully, → 7. Signature + Full Name', notes: 'Avoid `"I’m"`, `"don’t"`, slang, and personal chit-chat (*"How is your wife?"* ❌!).'},
    ],
    sections: [
      {
        heading: 'Short Model Formal Letter',
        paragraphs: [
          '*Unity Junior Secondary School, / P.M.B. 210, / Abeokuta. / 12th May, 2026.* *(top right)*\n\n*The Principal, / Unity Junior Secondary School, / Abeokuta.* *(left)*\n\n*Dear Sir,*\n*<u>REQUEST FOR ADDITIONAL SCIENCE TEXTBOOKS</u>*\n\n*I write on behalf of JSS1 Gold to respectfully request additional copies of Basic Science textbooks for the school library. Currently, forty students share only eight copies, making independent study difficult before examinations.*\n\n*Providing ten extra books would greatly enhance class preparation and improve academic results. We shall be grateful if our request receives your kind consideration.*\n\n*Yours faithfully, / [Signature] / Ibrahim Musa (Class Prefect).*',
        ],
      },
    ],
    typesList: [
      {name: 'Application Letter', description: 'Seeking admission, scholarship, or club post.', example: 'Prefect nomination.'},
      {name: 'Complaint / Request Letter', description: 'Reporting community or school needs politely.', example: 'Blocked drainage, library books.'},
      {name: 'Letter to the Editor', description: 'Sharing public-interest views politely.', example: 'Clean environment campaign.'},
    ],
    characteristics: [
      'Use **`Dear Sir,`** or **`Dear Madam,`** (never *Dear Principal* with *"Yours faithfully"* — keep official pair strictly!).',
      'Always sign above your printed **first name + surname**.',
      'Get straight to the **purpose** in the very first sentence.',
    ],
    advantages: [
      'Formal formatting earns rapid high marks in WAEC/BECE Organisation and Content.',
    ],
    disadvantages: [
      'Adding personal greetings (*"Hope you are fine"*) or contractions lowers tone marks immediately.',
    ],
    table: {
      title: 'Formal Letter Rules Checklist',
      headers: ['Element', 'Placement', 'Required Rule'],
      rows: [
        ['Addresses', 'Writer (R), Recipient (L)', 'TWO full addresses + date'],
        ['Salutation', 'Left margin', 'Dear Sir, / Dear Madam,'],
        ['Title', 'Below salutation', 'ALL CAPS or Underlined'],
        ['Closing', 'Bottom right', 'Yours faithfully, + signature + full name'],
      ],
    },
    diagram: {
      title: 'Visual Layout of a Formal Letter',
      ascii: '                        [Writer Address + Date]\n  [Recipient Title & Address]\n  Dear Sir/Madam,\n        [UNDERLINED HEADING / TITLE]\n      [Purpose -> Details -> Polite Request]\n                        Yours faithfully,\n                        [Signature]\n                        Full Name.',
      description: 'Two addresses, sharp subject heading, and signature + full name define every official letter.',
    },
    workedExamples: [
      {
        problem: 'Correct **three errors** in this formal letter excerpt: *"Dear Sir, I’m writing because our class can’t see the board. Yours sincerely, Tunde."*',
        steps: [
          'Expand contractions: **`I am`** and **`cannot`**.',
          'Add formal **signature + full name**.',
          'Match `Dear Sir,` with **`Yours faithfully,`** (never `Yours sincerely`).',
        ],
        answer: '"Dear Sir, I am writing because our class cannot see the board. ... Yours faithfully, [Signature] Tunde Adeyemi."',
      },
    ],
    keyPoints: [
      'Two addresses: writer top-right, recipient left below date.',
      'Always include a concise title (ALL CAPS or underlined).',
      'Zero contractions, slang, or personal chit-chat.',
      'Pair `Dear Sir/Madam,` strictly with `Yours faithfully,`, signature, and full name.',
    ],
    topicSummary: 'Polite official tone, two-address framing, a sharp subject title, and signed full name complete every formal letter.',
    practiceQuestions: [
      {question: 'How many addresses appear in a formal letter and where is each placed?', answer: 'Two: writer’s address at top right (with date), and recipient’s official title/address on the left margin below the date.'},
      {question: 'Which complimentary close pairs strictly with "Dear Sir," or "Dear Madam,"?', answer: 'Yours faithfully,'},
      {question: 'Give two things that must appear directly beneath "Yours faithfully," in a formal letter.', answer: 'The writer’s handwritten signature and full name (first name + surname).'},
      {question: 'Rewrite formally without contractions: "We can’t wait, so I’m sending the report today."', answer: '"We cannot wait, so I am sending the report today."'},
      {question: 'Why must a formal letter omit questions like "How are your children?"', answer: 'Official letters stay concise, respectful, and focused strictly on the matter at hand.'},
      {question: 'Draft a crisp underlined formal title for a letter requesting clean drinking water at school.', answer: 'REQUEST FOR CLEAN DRINKING WATER IN THE SCHOOL.'},
    ],
  },
  {
    id: 'jss1-english-t3-s2',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'english',
    order: 2,
    title: 'Narrative Essay Writing',
    summary: 'Crafting engaging first-person and third-person stories with clear plot arc, past-tense consistency, dialogue, climax, and moral lesson.',
    readMinutes: 13,
    notes: [
      'Write **narratives strictly in PAST tense** (*walked, saw, shouted*) from start to finish!',
      'Every strong story climbs a clear **5-stage arc**: **Setting → Conflict → Rising Action → Climax → Resolution**.',
    ],
    introduction:
      'Humans love great stories! Whether recalling *“My Most Unforgettable Day”* or illustrating a Nigerian proverb (*“Haste Makes Waste”*), **narrative essays** hold readers hooked from the opening hook to the final twist.',
    definitions: [
      {term: 'Narrative Essay', meaning: 'Writing that tells a **real or imagined story** unfolding chronologically across a clear sequence of events.'},
      {term: 'Plot', meaning: 'Connected chain of events moving from problem (**conflict**) to peak tension (**climax**) and final outcome (**resolution**).'},
      {term: 'Characters & Setting', meaning: '**Characters** = people/animals inside the story; **Setting** = *when and where* the story occurs.'},
    ],
    formulas: [
      {label: 'Story Arc Formula', expression: 'Hook / Setting  →  Problem Appears  →  Tension Builds  →  CLIMAX (Peak!)  →  Resolution & Lesson', notes: 'Avoid starting every sentence with *"And then... Then... Next..."*! Use transitions (*suddenly, moments later, meanwhile, finally*).'},
    ],
    sections: [
      {
        heading: 'Short Model Narrative Excerpt ("Honesty Pays")',
        paragraphs: [
          '*Last Friday afternoon, heavy clouds gathered over Onitsha market as I hurried home with my change. Suddenly, my shoe struck a thick brown wallet lying beside a puddle. Opening it carefully, I gasped — crisp naira notes and a hospital ID card sat inside.*\n\n*For a fleeting moment, tempting thoughts raced through my mind, yet my father’s voice echoed firmly: “Integrity shines brightest when nobody watches.” Racing back toward the pharmacy corner, I found an anxious elderly man searching every gutter in tears. When I handed him his wallet intact, joy washed across his face. He thanked me warmly, praised my upbringing, and handed me a book token I shall treasure forever.*',
        ],
      },
    ],
    typesList: [
      {name: 'First-Person Narrative', description: 'Told using *"I / we"* (eye-witness feel).', example: 'My First Day in JSS1.'},
      {name: 'Third-Person Narrative', description: 'Told using *"he / she / they"*.', example: 'A fable or village tale.'},
    ],
    characteristics: [
      'Maintain **consistent Simple Past / Past Continuous** throughout (except present inside quoted speech!).',
      'Use brief realistic **dialogue** to bring characters alive.',
      'End crisply with the consequence, reflection, or lesson learned.',
    ],
    advantages: [
      'Creative structure, vivid verbs, and believable pacing score top marks in Content and Expression.',
    ],
    disadvantages: [
      'Abrupt lazy endings (*"Then I woke up and it was all a dream!"*) lose marks heavily!',
    ],
    table: {
      title: 'Upgrading Boring Story Transitions',
      headers: ['Overused', 'Better Story Transitions'],
      rows: [
        ['And then...', 'Moments later, / Before long, / Immediately,'],
        ['Suddenly (used 5×)', 'All at once, / Without warning, / To my surprise,'],
        ['In the end...', 'Finally, / Eventually, / Looking back,'],
      ],
    },
    diagram: {
      title: 'Freytag Story Mountain',
      ascii: '                    /\\  CLIMAX (Highest Tension)\n                   /  \\\n    Rising Action /    \\ Falling Action\n                 /      \\\n   [Setting] ---+        +--- [Resolution / Lesson]',
      description: 'Tension climbs steadily toward one memorable turning point before settling neatly.',
    },
    workedExamples: [
      {
        problem: 'Spot the tense slip in: *"As I ran to catch the bus, my bag tears open and my books fall into the mud."*',
        steps: [
          'Story opens in **Past tense** (`ran`).',
          'Shift `tears → tore` and `fall → fell` for smooth consistency.',
        ],
        answer: '"As I ran to catch the bus, my bag tore open and my books fell into the mud."',
      },
    ],
    keyPoints: [
      'Keep narrative verbs consistently in **Past tense**.',
      'Follow Setting → Conflict → Rising Action → Climax → Resolution.',
      'Replace repetitive *"and then"* with varied time transitions.',
      'Avoid lazy *"it was all a dream"* endings.',
    ],
    topicSummary: 'Clear plot structure, consistent past tense, strong verbs, and honest endings craft captivating narrative essays.',
    practiceQuestions: [
      {question: 'Name the five main stages of a strong narrative plot arc.', answer: 'Introduction/setting, conflict (problem), rising action, climax, and resolution.'},
      {question: 'Which grammatical tense dominates narrative essay writing?', answer: 'Past tense (Simple Past / Past Continuous / Past Perfect).'},
      {question: 'Define "climax" in a short story.', answer: 'The highest point of tension, danger, or turning point in the narrative.'},
      {question: 'Give three varied transition phrases to replace "And then" at the start of sentences.', answer: 'Moments later, Suddenly, Meanwhile, Immediately, Eventually, Before long.'},
      {question: 'Why do examiners discourage ending a story with "And then I woke up"?', answer: 'It feels like a cliché shortcut that avoids resolving the conflict believably.'},
      {question: 'Fix the tense error: "She knocked loudly, enters the room, and greeted everyone."', answer: '"She knocked loudly, entered the room, and greeted everyone."'},
    ],
  },
  {
    id: 'jss1-english-t3-s3',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'english',
    order: 3,
    title: 'Synonyms, Antonyms & Prefixes',
    summary: 'Expanding vocabulary using synonyms, antonyms, negative prefixes (`un-, dis-, im-, in-, il-, ir-`), and suffix word-building.',
    readMinutes: 12,
    notes: [
      'Match **word class AND exact meaning**: a synonym for *happy (adj)* is *joyful (adj)*, NOT *joy (noun)*!',
      'Negative prefix hints: **`im-`** before `m/p` (*impossible, immortal*); **`il-`** before `l` (*illegal*); **`ir-`** before `r` (*irregular*)!',
    ],
    introduction:
      'A rich vocabulary turns repetitive essays into crisp, persuasive English! Knowing **synonyms**, **antonyms**, and **prefix/suffix families** lets you decode brand-new exam words instantly — even if you have never seen them before!',
    definitions: [
      {term: 'Synonym', meaning: 'Word with nearly the **SAME meaning** (`brave / courageous`, `tiny / minute`, `help / assist`).'},
      {term: 'Antonym', meaning: 'Word with the **OPPOSITE meaning** (`ancient / modern`, `generous / stingy`, `expand / contract`).'},
      {term: 'Prefix', meaning: 'Meaning-changing syllable placed **BEFORE** a root word (`un-happy`, `re-write`, `pre-view`).'},
      {term: 'Suffix', meaning: 'Ending placed **AFTER** a root word that often changes its **part of speech** (`kind → kindness`, `teach → teacher`).'},
    ],
    formulas: [
      {label: 'Negative Prefix Matching Trick', expression: 'im- + p/m (impolite) | il- + l (illiterate) | ir- + r (irresponsible) | un-/dis-/in- (common)', notes: 'Double letters appear naturally: `il + legal = iLLegal`, `ir + regular = iRRegular`!'},
    ],
    sections: [
      {
        heading: 'Using Context to Pick Exact Exam Antonyms',
        paragraphs: [
          'Some words have **multiple meanings**! Example: *"The **light** bag"* → opposite = **heavy**. *"The **light** room"* → opposite = **dark**. Always read the full sentence first!',
        ],
      },
    ],
    typesList: [
      {name: 'Synonyms', description: 'Nearest in meaning (same part of speech).', example: 'begin → commence.'},
      {name: 'Antonyms', description: 'Opposite in meaning.', example: 'victory → defeat.'},
      {name: 'Prefixes & Suffixes', description: 'Word-building bricks.', example: 'dis- + honest + -y = dishonesty.'},
    ],
    characteristics: [
      'Prefix **`re-`** means *again* (*rebuild*); **`pre-`** means *before* (*prehistoric*); **`mis-`** means *wrongly* (*misunderstand*).',
      'Watch double letters when joining prefixes (`un + necessary = unnecessary`; `dis + appear = disappear`).',
      'Never pick a synonym from the wrong tense or word class.',
    ],
    advantages: [
      'Rapidly triples reading speed and comprehension exam accuracy.',
    ],
    disadvantages: [
      'Picking dictionary synonyms blindly without checking sentence context produces awkward phrasing.',
    ],
    table: {
      title: 'High-Frequency Synonym & Antonym Pairs',
      headers: ['Root Word', 'Synonym', 'Antonym'],
      rows: [
        ['generous', 'kind / charitable', 'stingy / selfish'],
        ['ancient', 'old / antique', 'modern / new'],
        ['abundant', 'plentiful / ample', 'scarce / rare'],
        ['courageous', 'brave / fearless', 'cowardly / timid'],
      ],
    },
    diagram: {
      title: 'Breaking Down a Complex Word',
      ascii: '   [un-]   +   [comfort]   +   [-able]   =  uncomfortable\n   prefix        root          suffix\n   ("not")     ("ease")     ("able to")',
      description: 'Peeling off prefixes and suffixes reveals the core meaning of unfamiliar exam vocabulary.',
    },
    workedExamples: [
      {
        problem: 'Form exact opposites using the right negative prefix: *legal, patient, regular, honest*.',
        steps: [
          '`legal` starts with `l` → **`illegal`**.',
          '`patient` starts with `p` → **`impatient`**.',
          '`regular` starts with `r` → **`irregular`**.',
          '`honest` → **`dishonest`**.',
        ],
        answer: 'illegal, impatient, irregular, dishonest.',
      },
    ],
    keyPoints: [
      'Check sentence context and word class for every synonym/antonym.',
      '`im-` before `p/m`, `il-` before `l`, `ir-` before `r`.',
      'Prefixes shift meaning; suffixes often shift word class.',
      'Keep both letters when root starts matching prefix end (`un + natural = unnatural`).',
    ],
    topicSummary: 'Synonyms, antonyms, prefixes, and suffixes expand vocabulary precision and unlock unfamiliar reading passages.',
    practiceQuestions: [
      {question: 'Give one synonym and one antonym for "rapid".', answer: 'Synonym: fast/quick/swift. Antonym: slow.'},
      {question: 'Add the correct negative prefix to: possible, responsible, literate, appear.', answer: 'impossible, irresponsible, illiterate, disappear.'},
      {question: 'Explain the meaning of the prefixes "re-", "pre-", and "mis-".', answer: 're- = again; pre- = before; mis- = wrongly/badly.'},
      {question: 'Choose the right antonym for "light" in: "This suitcase feels very light."', answer: 'heavy.'},
      {question: 'Identify the prefix, root, and suffix in "unhappiness".', answer: 'Prefix: un-; Root: happy (i); Suffix: -ness.'},
      {question: 'Provide a noun formed from each verb: inform, decide, agree.', answer: 'information, decision, agreement.'},
    ],
  },
  {
    id: 'jss1-english-t3-s4',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'english',
    order: 4,
    title: 'Oral English: Consonant Sounds',
    summary: 'Mastering English voiced vs voiceless consonant pairs (`/p/-/b/`, `/t/-/d/`, `/k/-/g/`, `/f/-/v/`, `/θ/-/ð/`, `/s/-/z/`) and silent consonants.',
    readMinutes: 12,
    notes: [
      'Place two fingers gently on your **throat (voice box)**: **VOICED** sounds buzz/vibrate (`/b, d, g, v, z, ð/`); **VOICELESS** sounds push only air (`/p, t, k, f, s, θ/`)!',
      'Watch **`th`**: voiceless **`/θ/`** (*think, teeth, path*) vs voiced **`/ð/`** (*this, mother, breathe*)!',
    ],
    introduction:
      'English uses **24 consonant sounds** shaped by lips, tongue, teeth, and vocal cords. Telling **voiced vs voiceless pairs** apart — and spotting **silent letters** (*honest, lamb, island*) — sharpens your pronunciation and Oral English scores immediately!',
    definitions: [
      {term: 'Voiced Consonant', meaning: 'Consonant produced with **vibrating vocal cords** (`/b, d, g, v, z, ð, ʒ, dʒ, m, n, ŋ, l, r, w, j/`).'},
      {term: 'Voiceless Consonant', meaning: 'Consonant produced with **zero throat vibration** — pure air release (`/p, t, k, f, s, θ, ʃ, tʃ, h/`).'},
      {term: 'Minimal Consonant Pair', meaning: 'Words separated by one consonant contrast (`fan/van`, `sip/zip`, `pat/bat`, `thin/then`).'},
    ],
    formulas: [
      {label: 'Classic Voiceless ↔ Voiced Pairs', expression: '/p/↔/b/  |  /t/↔/d/  |  /k/↔/g/  |  /f/↔/v/  |  /s/↔/z/  |  /θ/↔/ð/  |  /ʃ/↔/ʒ/  |  /tʃ/↔/dʒ/', notes: 'Notice both sounds share **identical mouth shape** — only throat buzzing turns on/off!'},
    ],
    sections: [
      {
        heading: 'Watch Tricky Spelling-to-Sound Consonants',
        paragraphs: [
          '**`ph` / `gh`** = `/f/` (*phone, laugh, tough*). **`ch`** can sound **`/tʃ/`** (*chair*), **`/k/`** (*school, chorus*), OR **`/ʃ/`** (*chef, machine*)! **`s`** at end of *dogs, boys* actually sounds **`/z/`**!',
        ],
      },
    ],
    typesList: [
      {name: 'Plosives (Stops)', description: 'Brief pop of blocked air (`/p, b, t, d, k, g/`).', example: 'pat / bat.'},
      {name: 'Fricatives', description: 'Hissing air squeezed through narrow gap (`/f, v, θ, ð, s, z, ʃ, ʒ, h/`).', example: 'fan / van, thin / this.'},
      {name: 'Nasals', description: 'Air flows through nose (`/m, n, ŋ/`).', example: 'ram, ran, rang.'},
    ],
    characteristics: [
      'Silent `b` (*comb, lamb, climb*), silent `k` (*know, knee*), silent `t` (*listen, castle*), silent `p` (*psychology, receipt*).',
      'Always test sound by speaking aloud softly — never guess solely from spelling.',
      '`/ŋ/` is the single nasal `"ng"` sound in *sing* and *ring* (no hard `g` pop!).',
    ],
    advantages: [
      'Instant clarity on Oral English multiple-choice sound-matching questions.',
    ],
    disadvantages: [
      'Pronouncing silent letters (`listen`, `debt`, `island`) loses easy oral marks.',
    ],
    table: {
      title: 'Tricky Consonant Sound Examples',
      headers: ['Symbol', 'Example Words', 'Watch Out'],
      rows: [
        ['/θ/ (voiceless)', 'think, thank, path, bath', 'Air only — no buzz'],
        ['/ð/ (voiced)', 'this, that, mother, bathe', 'Feel throat vibrate!'],
        ['/ʃ/', 'shoe, nation, chef, sugar', 'Written sh, ti, ch, s!'],
        ['/tʃ/', 'chair, church, watch, future', 'vs /k/ in "school"!'],
      ],
    },
    diagram: {
      title: 'The Throat Vibration Test',
      ascii: '  [Hold 2 fingers on Adam\'s apple]\n  Say "sssss" (/s/) -> NO vibration (voiceless)\n  Say "zzzzz" (/z/) -> BUZZING!     (voiced)',
      description: 'Works reliably for every single voiced/voiceless pair.',
    },
    workedExamples: [
      {
        problem: 'Pick the word with the **same sound** as the underlined letters in **<u>ch</u>ef** (`/ʃ/`): *(a) chair, (b) chorus, (c) machine, (d) catch*.',
        steps: [
          '`chef` uses soft `/ʃ/`.',
          'Test: chair (`/tʃ/`), chorus (`/k/`), **machine (`/ʃ/`)**, catch (`/tʃ/`).',
        ],
        answer: '(c) machine.',
      },
    ],
    keyPoints: [
      'Voiced consonants buzz the vocal cords; voiceless consonants release air only.',
      '`th` splits into `/θ/` (*think*) and `/ð/` (*this*).',
      '`ph/gh` often sound `/f/`; `ch` varies across `/tʃ/, /k/, /ʃ/`.',
      'Spot silent letters (`comb, honest, castle, debt, receipt`).',
    ],
    topicSummary: 'Vocal-cord voicing, minimal pairs, and silent-letter mastery unlock crisp speech and accurate Oral English.',
    practiceQuestions: [
      {question: 'State the voiced partner of each voiceless sound: /p/, /f/, /s/, /θ/.', answer: '/b/, /v/, /z/, /ð/.'},
      {question: 'Pick the odd one out by the "ch" sound: church, teacher, chemist, chair.', answer: 'chemist (/k/); the others use /tʃ/.'},
      {question: 'Write two words containing silent "b" and two containing silent "t".', answer: 'Silent b: comb, lamb, debt, climb. Silent t: listen, castle, often, whistle.'},
      {question: 'Identify whether the underlined "th" is /θ/ or /ð/: (a) thin, (b) brother.', answer: '(a) /θ/ voiceless; (b) /ð/ voiced.'},
      {question: 'Which phonetic sound appears at the end of "sing" and "ring"?', answer: '/ŋ/ (velar nasal).'},
      {question: 'Give one minimal pair contrasting /f/ and /v/.', answer: 'fan / van (or fine / vine, leaf / leave).'},
    ],
  },
  {
    id: 'jss1-english-t3-s5',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'english',
    order: 5,
    title: 'Idioms & Simple Figures of Speech',
    summary: 'Recognising and writing similes, metaphors, personification, hyperbole, alliteration, onomatopoeia, and common English idioms.',
    readMinutes: 12,
    notes: [
      '**Simile** uses **`like` or `as`** (*"brave **like** a lion"*); **Metaphor** says one thing **IS** another (*"He **is** a lion"* — NO *like/as*!).',
      '**Idioms** carry **non-literal meanings** (*"break a leg"* = *good luck!*, NOT injuring a bone!).',
    ],
    introduction:
      'Ever heard someone say *"It’s raining cats and dogs"* or *"Time flies"*? **Figurative language and idioms** inject rhythm, humour, emotion, and beauty into stories, speeches, and African poetry!',
    definitions: [
      {term: 'Simile', meaning: 'Direct comparison using **`like` or `as`** (*"as cool as a cucumber"*).'},
      {term: 'Metaphor', meaning: 'Hidden comparison declaring A **IS** B without *like/as* (*"Knowledge is power"*).'},
      {term: 'Personification', meaning: 'Giving **human feelings or actions** to non-human things (*"The wind whispered secrets"*).'},
      {term: 'Hyperbole', meaning: 'Deliberate wild **exaggeration** for effect (*"I have told you a million times!"*).'},
      {term: 'Onomatopoeia', meaning: 'Words imitating **real sounds** (*buzz, hiss, splash, crash, bang*).'},
      {term: 'Idiom', meaning: 'Fixed everyday phrase whose overall meaning differs from the individual words (*"piece of cake"* = very easy).'},
    ],
    formulas: [
      {label: 'Simile vs Metaphor Spotter', expression: 'Contains "like" / "as" comparing 2 unlike things  →  SIMILE   |   Direct "A is B"  →  METAPHOR', notes: 'Watch out: *"I **like** mangoes"* is NOT a simile (no comparison!).'},
    ],
    sections: [
      {
        heading: '6 Essential Everyday Idioms',
        paragraphs: [
          '1. **A piece of cake** = very easy. 2. **Once in a blue moon** = very rarely. 3. **Spill the beans** = reveal a secret. 4. **Hit the nail on the head** = state exact truth. 5. **Under the weather** = feeling slightly ill. 6. **Burn the midnight oil** = study late at night.',
        ],
      },
    ],
    typesList: [
      {name: 'Comparison Devices', description: 'Simile & Metaphor.', example: 'fast as lightning / heart of gold.'},
      {name: 'Sound Devices', description: 'Alliteration (*big brown bear*) & Onomatopoeia (*tick-tock*).', example: 'Poetic rhythm.'},
      {name: 'Emphasis Devices', description: 'Personification & Hyperbole.', example: 'The angry clouds roared.'},
    ],
    characteristics: [
      'Literal statements tell plain fact (*"She runs fast"*); figurative statements spark imagination (*"She shoots like an arrow"*).',
      'Alliteration repeats initial **consonant SOUNDS**, not just letters (*cool cat*, NOT *cat/city*!).',
      'Use figures sparingly in essays so writing stays natural.',
    ],
    advantages: [
      'Makes poems, narratives, and speeches vivid and memorable.',
    ],
    disadvantages: [
      'Interpreting idioms word-for-word leads to funny comprehension errors.',
    ],
    table: {
      title: 'Quick Figures of Speech Cheat Sheet',
      headers: ['Device', 'Clue', 'Example'],
      rows: [
        ['Simile', 'like / as', 'As white as snow'],
        ['Metaphor', 'A is B (direct)', 'The classroom was a furnace'],
        ['Personification', 'Human trait on object', 'The sun smiled down'],
        ['Hyperbole', 'Huge exaggeration', 'My bag weighs a tonne!'],
        ['Onomatopoeia', 'Sound word', 'The kettle hissed loudly'],
      ],
    },
    diagram: {
      title: 'Literal vs Figurative Meaning',
      ascii: '  Literal:     "The exam was very easy."\n  Idiomatic:   "The exam was a piece of cake!"  (richer image!)',
      description: 'Figurative phrases paint mental pictures beyond plain dictionary words.',
    },
    workedExamples: [
      {
        problem: 'Identify the figure of speech in each: *(a) The fierce flames danced across the dry grass. (b) Tunde is a rock in hard times.*',
        steps: [
          '(a) Fire cannot literally *"dance"* (human action) → **Personification** (note: *fierce flames* also shows alliteration!).',
          '(b) Direct comparison declaring Tunde *IS* a rock (no *like/as*) → **Metaphor**.',
        ],
        answer: '(a) Personification (plus alliteration); (b) Metaphor.',
      },
    ],
    keyPoints: [
      'Simile uses `like/as`; Metaphor drops `like/as`.',
      'Personification gives human traits to non-human objects.',
      'Hyperbole exaggerates deliberately; onomatopoeia mimics sound.',
      'Memorise common idioms non-literally for comprehension papers.',
    ],
    topicSummary: 'Figures of speech and everyday idioms enrich expression and unlock poetic and comprehension questions effortlessly.',
    practiceQuestions: [
      {question: 'Name the figure of speech in: "Her smile shone like morning sunlight."', answer: 'Simile.'},
      {question: 'Name the figure of speech in: "I cried a river when we lost the trophy."', answer: 'Hyperbole.'},
      {question: 'Explain the true meaning of the idiom: "Bola burnt the midnight oil before BECE."', answer: 'She studied/worked very late into the night.'},
      {question: 'Identify two sound devices inside: "Big bees buzzed briskly by the bush."', answer: 'Alliteration (repeated /b/ sound) and onomatopoeia ("buzzed").'},
      {question: 'Rewrite this simile as a metaphor: "The athlete runs like the wind."', answer: '"The athlete is the wind."'},
      {question: 'Give the meaning of "under the weather" and "once in a blue moon".', answer: 'Under the weather = slightly sick/unwell. Once in a blue moon = very rarely.'},
    ],
  },
  {
    id: 'jss1-english-t3-s6',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'english',
    order: 6,
    title: 'Summary Writing Foundations',
    summary: 'Stripping examples, fillers, and repetitions to write crisp one-sentence main-point summaries strictly in your own words.',
    readMinutes: 12,
    notes: [
      '**Golden Summary Rule**: Write **ONLY the core point** in **complete grammatically correct sentences** — **NO examples, NO greetings, NO lifting full lines!**',
      'Read the exact prompt word limit/count (*"in **two** sentences, one for each..."*).',
    ],
    introduction:
      'Think of **summary writing** like squeezing juice from an orange: throw away the bulky peel (**illustrations, statistics, jokes, repetitions**) and keep **100% pure meaning** in a fraction of the words!',
    definitions: [
      {term: 'Summary', meaning: 'Brief, accurate restatement of a passage’s **main points** written cleanly in your **own words**.'},
      {term: 'Supporting Details / Examples', meaning: 'Extra stories, names, lists, or quotes meant to illustrate a point — **omitted in summaries!**'},
      {term: 'Paraphrase', meaning: 'Expressing the same idea using fresh concise phrasing without changing its truth.'},
    ],
    formulas: [
      {label: '4-Step Summary Routine', expression: '1. Read Prompt  →  2. Underline Core Points  →  3. Drop Examples/Lists  →  4. Rewrite in Clean Short Sentence(s)', notes: 'Never combine two unrelated answers inside one sprawling run-on sentence!'},
    ],
    sections: [
      {
        heading: 'Short Model Summary Exercise',
        paragraphs: [
          '*Passage*: *“Drinking dirty stream water spreads dangerous diseases such as cholera, typhoid fever, and dysentery. Parents spend huge hospital bills treating sick children, and pupils miss weeks of classroom lessons during outbreaks. Simply boiling or filtering water before drinking prevents these tragedies.”*\n\n*Prompt*: State **two** effects of drinking dirty water in **two short sentences**.\n*Model Summary*: **1.** Dirty water causes severe illnesses. **2.** Outbreaks drain family money and disrupt schooling.',
        ],
      },
    ],
    typesList: [
      {name: 'Include', description: 'Main causes, effects, benefits, core actions.', example: 'Key ideas only.'},
      {name: 'Exclude', description: 'Long examples (*"such as..."*), dates, quotes, personal opinion.', example: 'Trim fluff strictly.'},
    ],
    characteristics: [
      'Always write complete sentences (never bullet fragments unless instructed!).',
      'Never insert your **own opinion** absent from the passage.',
      'Exact count matters: if asked for **three sentences**, write strictly **three**.',
    ],
    advantages: [
      'Trains crisp thinking valuable across essays, science notes, and business memos.',
    ],
    disadvantages: [
      'Mindless copying (*lifting*) of full passage lines loses heavy summary marks.',
    ],
    table: {
      title: 'Wordy Phrase vs Concise Summary',
      headers: ['Wordy Original', 'Crisp Summary Phrase'],
      rows: [
        ['"such as cholera, typhoid, and dysentery"', '"waterborne diseases"'],
        ['"at this present moment in time"', '"now"'],
        ['"a very large number of students"', '"many students"'],
      ],
    },
    diagram: {
      title: 'Filtering Main Points From Passage Fluff',
      ascii: '  [Full Paragraph: Main Point + Examples + Repeats + Stories]\n                           |\n                   (Drop Fluff & Lift!)\n                           v\n         [Pure Core Idea in Your Own Short Sentence]',
      description: 'Generalise lists like *"mango, banana, orange"* cleanly into *"fruits"*.',
    },
    workedExamples: [
      {
        problem: 'Generalise each list into **one umbrella word** for summary writing: *(a) maize, rice, yam, cassava; (b) malaria, typhoid, measles.*',
        steps: [
          '(a) Staple Nigerian foods → **`crops` / `food crops` / `carbohydrates`**.',
          '(b) Medical conditions → **`diseases` / `illnesses`**.',
        ],
        answer: '(a) staple foods (or food crops); (b) diseases (or illnesses).',
      },
    ],
    keyPoints: [
      'Keep core ideas only; delete examples, figures, and anecdotes.',
      'Generalise specific lists using crisp umbrella terms.',
      'Paraphrase cleanly in complete grammatical sentences.',
      'Obey the exact number of requested sentences strictly.',
    ],
    topicSummary: 'Summary writing distils lengthy passages down to pure essential facts expressed concisely in your own words.',
    practiceQuestions: [
      {question: 'Name three things you should REMOVE when writing a summary from a passage.', answer: 'Examples/lists, repeated ideas, anecdotes/stories, statistics, figurative padding, and personal opinions.'},
      {question: 'Replace "chairs, tables, desks, and cupboards" with one crisp summary word.', answer: 'Furniture.'},
      {question: 'Replace "doctors, nurses, teachers, lawyers, and engineers" with one summary word.', answer: 'Professionals (or workers).'},
      {question: 'Explain why "mindless lifting" reduces marks on exam summaries.', answer: 'Copying long raw sentences fails to show you understood the core idea or can compress text concisely.'},
      {question: 'Summarise in ONE short sentence: "Exercise strengthens the heart, improves sleep at night, boosts daily energy, and lifts a person’s mood."', answer: 'Regular exercise improves both physical health and emotional well-being.'},
      {question: 'How many sentences should you write if an exam says: "In three sentences, state three causes of deforestation"?', answer: 'Strictly three separate, complete sentences — one cause per sentence.'},
    ],
  },
  {
    id: 'jss1-english-t3-s7',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'english',
    order: 7,
    title: 'Literature Intro: Prose & Poetry',
    summary: 'Exploring the three genres of literature (Prose, Poetry, Drama), prose elements (plot, theme, character, setting), and poetic devices (rhyme, stanza).',
    readMinutes: 12,
    notes: [
      'Literature splits into **three major genres**: **Prose** (novels/stories), **Poetry** (lines/stanzas/rhythm), and **Drama** (plays acted on stage)!',
      '**Theme** = deep life lesson/message (*honesty, greed, friendship*), **NOT** just the plot summary!',
    ],
    introduction:
      'From folktales around evening compounds to African novels and musical poems, **literature** explores human feelings, values, and society creatively. Learning its core building blocks unlocks both enjoyment and exam analysis.',
    definitions: [
      {term: 'Prose', meaning: 'Ordinary paragraph writing telling stories (**novels, short stories, folktales, biographies**).'},
      {term: 'Poetry', meaning: 'Expressive verse arranged in **lines and stanzas**, rich in **rhythm, rhyme, and imagery**.'},
      {term: 'Drama', meaning: 'Literature written specifically for **stage performance** using **dialogue, acts, scenes, and stage directions**.'},
      {term: 'Theme', meaning: 'Central moral idea or universal message running through a literary work.'},
      {term: 'Rhyme Scheme', meaning: 'Pattern of matching end-sounds labelled with letters (`ABAB`, `AABB`).'},
    ],
    formulas: [
      {label: 'Finding Rhyme Scheme', expression: 'Label Line 1 sound "A"; matching sound = "A"; next new sound = "B" (e.g., sky/high/sea/free = AABB)', notes: 'Always match by **END SOUND spoken aloud**, not spelling!'},
    ],
    sections: [
      {
        heading: 'Protagonist vs Antagonist',
        paragraphs: [
          'The **protagonist** is the central main character driving the story forward. The **antagonist** opposes the protagonist creating **conflict** (could be a villain, society, or harsh storm!).',
        ],
      },
    ],
    typesList: [
      {name: 'Prose', description: 'Paragraphs & chapters.', example: 'Things Fall Apart, folktales.'},
      {name: 'Poetry', description: 'Lines, stanzas, rhythm, imagery.', example: 'Ballads, odes, sonnets.'},
      {name: 'Drama', description: 'Dialogue, acts/scenes, actors.', example: 'The Lion and the Jewel.'},
    ],
    characteristics: [
      'A **stanza** in poetry works like a **paragraph** in prose.',
      'Drama relies heavily on spoken **dialogue** and bracketed **stage directions**.',
      'Fiction is imagined; non-fiction (*autobiography, history*) is factual.',
    ],
    advantages: [
      'Builds empathy, cultural pride, critical thinking, and richer English expression.',
    ],
    disadvantages: [
      'Retelling the whole plot when asked for the **theme** earns minimal marks.',
    ],
    table: {
      title: 'Comparing the Three Genres of Literature',
      headers: ['Genre', 'Basic Unit', 'Main Medium / Form'],
      rows: [
        ['Prose', 'Sentences & paragraphs', 'Books / reading'],
        ['Poetry', 'Lines & stanzas', 'Verse / musical sound'],
        ['Drama', 'Acts, scenes & dialogue', 'Stage / acting'],
      ],
    },
    diagram: {
      title: 'Three Branches of Literature',
      ascii: '             [LITERATURE]\n             /     |      \\\n         Prose   Poetry   Drama\n       (stories) (verse)  (plays)',
      description: 'Every text studied in Literature-in-English belongs to one of these three core genres.',
    },
    workedExamples: [
      {
        problem: 'Find the **rhyme scheme** of this 4-line stanza: *“The bright sun rises in the **sky** / As singing birds glide gracefully **high** / The river dances toward the **sea** / Fresh morning breezes whistle **free**.”*',
        steps: [
          '`sky` → **A**; `high` rhymes with `sky` → **A**.',
          '`sea` (new sound) → **B**; `free` rhymes with `sea` → **B**.',
        ],
        answer: 'AABB (two rhyming couplets).',
      },
    ],
    keyPoints: [
      'Three genres: Prose (paragraphs), Poetry (stanzas), Drama (dialogue/stage).',
      'Theme is the underlying life lesson, distinct from plot events.',
      'Protagonist leads the story; antagonist creates opposing conflict.',
      'Label rhyme schemes using `A, B, C...` strictly by end-line sound.',
    ],
    topicSummary: 'Knowing prose, poetry, drama, themes, characters, and rhyme schemes builds strong literary appreciation.',
    practiceQuestions: [
      {question: 'Name the three major genres of literature.', answer: 'Prose, Poetry, and Drama.'},
      {question: 'Distinguish between the plot and the theme of a novel.', answer: 'Plot is the sequence of events that happen; theme is the central underlying message or lesson.'},
      {question: 'What is a stanza in poetry equivalent to in prose?', answer: 'A paragraph.'},
      {question: 'Differentiate between a protagonist and an antagonist.', answer: 'Protagonist is the central main character; antagonist opposes the protagonist, creating conflict.'},
      {question: 'Determine the rhyme scheme for end words: day, night, play, light.', answer: 'ABAB.'},
      {question: 'Give one difference between a biography and an autobiography.', answer: 'A biography is written by someone else; an autobiography is written by the person themselves.'},
    ],
  },
  {
    id: 'jss1-english-t3-s8',
    classLevel: 'JSS1',
    term: 'Third Term',
    subject: 'english',
    order: 8,
    title: 'JSS1 End-of-Year English Review',
    summary: 'Comprehensive revision integrating JSS1 grammar, tenses, voice, speech, letters, essays, comprehension, oral English, and literature.',
    readMinutes: 13,
    notes: [
      'Review **parts of speech, tense consistency, concord, letter formats, and short/long vowels** together before moving to JSS2!',
      'Always spend the final **5 minutes** of every English exam **proofreading for capitals, apostrophes, and verb forms**.',
    ],
    introduction:
      'You have completed the full **JSS1 English Language** journey — from **nouns, pronouns, verbs, and vowel contrasts** to **letters, essays, summaries, and poetry**. Use this final checkpoint to spot and fix your last subtle habits before stepping into JSS2!',
    definitions: [
      {term: 'Concord', meaning: 'Grammatical agreement between **subject and verb** (singular→singular verb; plural→plural verb).'},
      {term: 'Proofreading', meaning: 'Careful final check correcting capitals, punctuation, spelling, and missing words before submitting.'},
    ],
    formulas: [
      {label: '5-Minute Final Paper Audit', expression: '1. Capitals (I, names, days) → 2. Verb tense / did + base → 3. Apostrophes (no plurals!) → 4. Letter layout', notes: 'Rescues 5–10 easy marks in nearly every single essay!'},
    ],
    sections: [
      {
        heading: 'Top 6 JSS1 Errors to Leave Behind Forever',
        paragraphs: [
          '1. `advices / luggages` → **`advice / luggage`**. 2. `it’s tail` → **`its tail`**. 3. `did he went?` → **`did he go?`**. 4. `more better` → **`better`**. 5. `although...but` → pick **one only**! 6. Mixing `"Yours faithfully"` into friendly letters.',
        ],
      },
    ],
    typesList: [
      {name: 'Grammar Core', description: 'Parts of speech, tenses, active/passive, indirect speech.', example: 'Consistency & concord.'},
      {name: 'Writing Core', description: 'Informal/Formal letters, descriptive & narrative essays.', example: 'Format + vivid paragraphs.'},
      {name: 'Oral & Reading', description: 'Vowels, consonants, comprehension, summary, literature.', example: 'Sound vs spelling.'},
    ],
    characteristics: [
      'Balanced mastery covers speaking, reading, grammar, and writing equally.',
      'Simple clear Standard English beats flashy misused big words every time.',
      'Read English storybooks weekly to grow vocabulary effortlessly.',
    ],
    advantages: [
      'Solid JSS1 grammar makes JSS2, JSS3 BECE, and SSS WAEC English dramatically smoother.',
    ],
    disadvantages: [
      'Skipping final proofreading leaves tiny careless spelling slips on full display.',
    ],
    table: {
      title: 'JSS1 Mastery Summary Grid',
      headers: ['Area', 'Core Golden Rule'],
      rows: [
        ['Nouns / Pronouns', 'Uncountables take no -s; possessives take no apostrophe'],
        ['Verbs / Tenses', 'Base verb after did/modals; V₃ after has/have/had'],
        ['Letters', 'Informal = 1 addr + sincerely; Formal = 2 addr + faithfully'],
        ['Oral English', 'Judge by spoken sound (/ɪ/ vs /iː/, /θ/ vs /ð/)'],
      ],
    },
    diagram: {
      title: 'Complete JSS1 English Skill Map',
      ascii: '  [Grammar & Spelling] + [Reading & Summary] + [Letters & Essays] + [Oral & Lit] = Fluency!',
      description: 'Every single pillar reinforces the others for clear confident communication.',
    },
    workedExamples: [
      {
        problem: 'Proofread and fix **five errors** in: *"on monday ada and me did not ate our lunch because we was more happier playing."*',
        steps: [
          '`on monday ada` → **`On Monday, Ada`** (capitals + comma).',
          '`me` → **`I`** (subject position).',
          '`did not ate` → **`did not eat`** (base verb after `did`).',
          '`we was` → **`we were`** (concord).',
          '`more happier` → **`happier`** (no double comparative).',
        ],
        answer: '"On Monday, Ada and I did not eat our lunch because we were happier playing."',
      },
    ],
    keyPoints: [
      'Always audit capitals, concord, tenses, and apostrophes before handing in.',
      'Separate Informal (1 addr) and Formal (2 addr + title + signature) strictly.',
      'Maintain single consistent tense in every story or essay.',
      'Judge Oral English by spoken phonetic sound, never spelling alone.',
    ],
    topicSummary: 'JSS1 English establishes strong foundations across grammar, mechanics, composition, reading, speech, and literature.',
    practiceQuestions: [
      {question: 'Correct this sentence: "Did the boys took their luggages to lagos?"', answer: '"Did the boys take their luggage to Lagos?"'},
      {question: 'Change to passive voice: "Kemi wrote the winning poem."', answer: '"The winning poem was written by Kemi."'},
      {question: 'Convert to indirect speech: He said, “I am leaving tomorrow.”', answer: 'He said that he was leaving the next day.'},
      {question: 'State the two key differences between an informal and a formal letter closing.', answer: 'Informal: "Yours sincerely," + first name only. Formal: "Yours faithfully," + signature + full name.'},
      {question: 'Pick the word with a different vowel sound: seat, beat, sit, meat.', answer: 'sit (/ɪ/); others have /iː/.'},
      {question: 'Identify the figure of speech: "The classroom stood as quiet as a grave."', answer: 'Simile.'},
    ],
  },
];
