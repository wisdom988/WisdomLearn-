import type {LessonTopic} from '../../types';

export const ENG_JSS1_T1_TOPICS: LessonTopic[] = [
  {
    id: 'jss1-english-t1-s1',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'english',
    order: 2,
    title: 'Nouns: Proper, Common & Collective',
    summary: 'Identifying proper, common, concrete, abstract, countable, uncountable, and collective nouns with capitalisation and subject–verb rules.',
    readMinutes: 12,
    notes: [
      '**Proper nouns** ALWAYS begin with a **CAPITAL letter** (`Lagos, River Niger, Ada, Monday`).',
      '**Uncountable nouns** (`information, furniture, luggage, advice`) NEVER take `-s` or `a/an`!',
    ],
    introduction:
      'Every sentence begins by naming **who or what** we are talking about. Those naming words are **nouns** — from concrete objects you can touch (*desk, yam*) to invisible ideas (*honesty, courage*) and named places across Nigeria (*Abuja, Enugu*).',
    definitions: [
      {term: 'Common Noun', meaning: 'General everyday name for a class of people, places, or things (`boy, school, city, river`).'},
      {term: 'Proper Noun', meaning: 'Specific unique name of a person, town, month, day, or institution — **always capitalised** (`Tunde, Kano, January`).'},
      {term: 'Collective Noun', meaning: 'Name representing a **group acting together** (`a team of players, a flock of sheep, a swarm of bees`).'},
      {term: 'Abstract Noun', meaning: 'Name of a quality, state, or feeling you **cannot touch or see** (`wisdom, peace, honesty, joy`).'},
    ],
    formulas: [
      {label: 'Uncountable Noun Rule', expression: 'Correct: "some advice / a piece of luggage"   |   Wrong: "advices / luggages / informations"', notes: 'Treat uncountable nouns strictly with **singular verbs** (*"The furniture **is** new."*).'},
    ],
    sections: [
      {
        heading: 'Singular vs Plural Collective Noun Agreement',
        paragraphs: [
          'When a collective group acts as **one single unit**, use a **singular verb**: *"The **team is** playing well."* Notice common traps: **a pride of lions, a bouquet of flowers, a herd of cattle, a choir of singers, a gang of thieves**.',
        ],
      },
      {
        heading: 'Correct vs Incorrect Examples',
        paragraphs: [
          'Correct: *"I travelled to **Lagos** on **Tuesday** with my **luggage**."* | Incorrect: *"i travelled to **lagos** on **tuesday** with my **luggages**."*',
        ],
      },
    ],
    typesList: [
      {name: 'Proper Nouns', description: 'Unique names; capitalised.', example: 'Nigeria, River Benue, Easter.'},
      {name: 'Common Nouns', description: 'General items; lowercase mid-sentence.', example: 'market, teacher, chair.'},
      {name: 'Countable vs Uncountable', description: 'Can take plural `-s` vs cannot.', example: 'books vs water, news, rice.'},
    ],
    characteristics: [
      'Days of the week and months are proper nouns (always capitalised).',
      'Seasons (*dry season, rainy season*) stay lowercase.',
      'Irregular plurals change spelling (`child→children, tooth→teeth, sheep→sheep`).',
    ],
    advantages: [
      'Choosing exact collective and abstract nouns makes essays vivid and accurate.',
    ],
    disadvantages: [
      'Adding `-s` to uncountable nouns (`furnitures, advices, equipments`) is one of the commonest Nigerian exam errors.',
    ],
    table: {
      title: 'Noun Types at a Glance',
      headers: ['Noun Type', 'Capitalise Mid-Sentence?', 'Examples'],
      rows: [
        ['Proper', 'YES', 'Abuja, Fatima, Friday'],
        ['Common', 'NO', 'bridge, girl, book'],
        ['Collective', 'NO', 'fleet, herd, committee'],
        ['Abstract', 'NO', 'bravery, patience, love'],
      ],
    },
    diagram: {
      title: 'Noun Classification Tree',
      ascii: '            [NOUNS (Naming Words)]\n             /         |         \\\n       Proper      Common      Abstract\n                  /      \\\n            Countable   Uncountable (no -s!)',
      description: 'Check whether a noun is unique (proper) and countable before picking verb or article.',
    },
    workedExamples: [
      {
        problem: 'Spot and correct all **three noun errors** in: *"My uncle gave me good advices about the luggages I brought from enugu."*',
        steps: [
          '`advices` → **`advice`** (uncountable).',
          '`luggages` → **`luggage`** (uncountable).',
          '`enugu` → **`Enugu`** (proper noun — capitalise!).',
        ],
        answer: '"My uncle gave me good advice about the luggage I brought from Enugu."',
      },
    ],
    keyPoints: [
      'Capitalise all proper nouns (people, places, days, months, holidays).',
      'Never pluralise `advice, information, luggage, furniture, equipment, news`.',
      'Learn standard collective noun pairs (`flock`, `herd`, `pride`, `bouquet`).',
      'Irregular plurals (`children, geese, mice`) do not add `-s`.',
    ],
    topicSummary: 'Proper, common, abstract, collective, and uncountable nouns follow crisp capitalisation and pluralisation rules.',
    practiceQuestions: [
      {question: 'Identify the proper, common, and abstract nouns in: "Chidi showed great honesty at the market."', answer: 'Proper: Chidi. Common: market. Abstract: honesty.'},
      {question: 'Fill in the right collective nouns: (a) a ___ of sheep, (b) a ___ of flowers, (c) a ___ of lions.', answer: '(a) flock, (b) bouquet, (c) pride.'},
      {question: 'Correct this sentence: "The informations on the equipments are wrong."', answer: '"The information on the equipment is wrong."'},
      {question: 'Give the plural forms of: child, tooth, knife, sheep.', answer: 'children, teeth, knives, sheep.'},
      {question: 'Write one sentence using a collective noun with a singular verb.', answer: '"The choir sings beautifully every Sunday."'},
      {question: 'Why is "Monday" capitalised mid-sentence while "morning" is not?', answer: 'Monday is a proper noun (specific named day); morning is a common noun.'},
    ],
  },
  {
    id: 'jss1-english-t1-s2',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'english',
    order: 3,
    title: 'Pronouns & Possessives',
    summary: 'Using subject, object, possessive, reflexive, and demonstrative pronouns cleanly while avoiding apostrophe traps (`its` vs `it’s`).',
    readMinutes: 12,
    notes: [
      '**NEVER put an apostrophe inside possessive pronouns**: **`its, ours, yours, theirs, hers`**!',
      'Test **"between you and ___"**: prepositions take **object pronouns** → **"between you and ME"** (NOT *I*)!',
    ],
    introduction:
      'Without **pronouns**, speaking sounds repetitive: *"Bola took Bola’s bag because Bola lost Bola’s key."* Pronouns replace nouns gracefully so sentences flow cleanly and naturally!',
    definitions: [
      {term: 'Pronoun', meaning: 'Word replacing a noun or noun phrase to prevent repetition (`he, she, it, they, mine`).'},
      {term: 'Subject vs Object Pronoun', meaning: '**Subject** performs the action (`I, he, she, we, they`); **Object** receives it (`me, him, her, us, them`).'},
      {term: 'Possessive Pronoun vs Adjective', meaning: '**Adjective** sits before a noun (`my, your, his, her, its, our, their`); **Pronoun** stands alone (`mine, yours, his, hers, ours, theirs`).'},
      {term: 'Reflexive Pronoun', meaning: 'Ends in `-self / -selves`, pointing back to the subject (`myself, herself, themselves`).'},
    ],
    formulas: [
      {label: 'The Classic "its" vs "it’s" Test', expression: 'it’s = "it is" / "it has" (contraction)   |   its = belonging to it (possessive)', notes: 'Plug **"it is"** into the blank — if it sounds weird, drop the apostrophe!'},
    ],
    sections: [
      {
        heading: 'Compound Subject & Object Shortcut',
        paragraphs: [
          'Unsure whether to say *"Ada and I"* or *"Ada and me"*? **Cover *"Ada and"* temporarily!** *"___ went to school"* → **I** went → *"Ada and **I** went."* *"The teacher praised ___"* → praised **me** → *"The teacher praised Ada and **me**."*',
        ],
      },
      {
        heading: 'Correct vs Incorrect Examples',
        paragraphs: [
          'Correct: *"The book is **yours**, not **hers**."* | Incorrect: *"The book is **your’s**, not **her’s**."* Correct: *"She did it **herself**."* | Incorrect: *"They did it **theirselves**."* (Use **`themselves`**!)',
        ],
      },
    ],
    typesList: [
      {name: 'Personal Pronouns', description: 'Replace people/things as subject or object.', example: 'he / him, we / us.'},
      {name: 'Possessive Pronouns', description: 'Show ownership alone without apostrophe.', example: 'mine, yours, ours, theirs.'},
      {name: 'Demonstrative', description: 'Point out distance/number.', example: 'this / that (sing), these / those (pl).' },
    ],
    characteristics: [
      'A pronoun must agree with its antecedent in **number and gender** (*"Every girl brought **her** pen"*).',
      'Always use **`himself`** and **`themselves`** (never *hisself* or *theirselves*).',
      'Put the other person first politely: *"Tunde and **I**..."*',
    ],
    advantages: [
      'Eliminates clumsy repeated nouns and sharpens writing cohesion.',
    ],
    disadvantages: [
      'Adding fake apostrophes (`our’s, their’s, it’s tail`) loses easy objective marks.',
    ],
    table: {
      title: 'Personal & Possessive Pronoun Reference Grid',
      headers: ['Subject', 'Object', 'Poss. Adj.', 'Poss. Pronoun', 'Reflexive'],
      rows: [
        ['I', 'me', 'my', 'mine', 'myself'],
        ['you', 'you', 'your', 'yours', 'yourself/selves'],
        ['he / she', 'him / her', 'his / her', 'his / hers', 'himself / herself'],
        ['it', 'it', 'its', '—', 'itself'],
        ['we / they', 'us / them', 'our / their', 'ours / theirs', 'ourselves / themselves'],
      ],
    },
    diagram: {
      title: 'The "Cover the First Name" Pronoun Test',
      ascii: '  "The principal invited [Bola and ___]."  --> Cover "Bola and"\n  "The principal invited [___]."           --> "me"! (Object pronoun!)',
      description: 'Never guess "I" vs "me" blindly inside pairs — always test solo.',
    },
    workedExamples: [
      {
        problem: 'Choose the right option: *(a) The dog wagged (its / it’s) tail. (b) Between you and (I / me), the quiz was easy.*',
        steps: [
          '(a) Test *"it is tail"* → nonsense! Use possessive **`its`** (no apostrophe).',
          '(b) After preposition *"between"*, use object pronoun **`me`**.',
        ],
        answer: '(a) its; (b) me.',
      },
    ],
    keyPoints: [
      'Possessive pronouns NEVER use apostrophes (`its, ours, yours, theirs, hers`).',
      'Cover the partner’s name to decide between `I` and `me`.',
      'Prepositions (`between, to, for, with`) take **object** pronouns.',
      'Use `himself` and `themselves` (never *hisself* / *theirselves*).',
    ],
    topicSummary: 'Choosing accurate subject, object, possessive, and reflexive pronouns keeps sentences crisp and error-free.',
    practiceQuestions: [
      {question: 'Choose the correct word: "___ raining, and the cat lost ___ collar." (It’s / Its)', answer: 'It’s (it is) raining, and the cat lost its (possessive) collar.'},
      {question: 'Correct this sentence: "Me and Musa swept the compound."', answer: '"Musa and I swept the compound."'},
      {question: 'Choose correctly: "The award belongs to (ours / us) and the fault is (theirs / their’s)."', answer: '"us" and "theirs".'},
      {question: 'Rewrite correctly: "The boys hurt theirselves playing football."', answer: '"The boys hurt themselves playing football."'},
      {question: 'Identify the demonstrative pronouns in: "Those are fresher than these."', answer: 'Those, these.'},
      {question: 'Replace the repeated nouns with pronouns: "Amina told Amina’s brother that Amina lost Amina’s book."', answer: '"Amina told her brother that she lost her book."'},
    ],
  },
  {
    id: 'jss1-english-t1-s3',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'english',
    order: 4,
    title: 'Verbs & Helping Verbs',
    summary: 'Distinguishing action verbs, linking verbs, and auxiliary/helping verbs (`be, do, have`, and modals `can/must/will`) plus basic concord.',
    readMinutes: 12,
    notes: [
      'Every complete English sentence **MUST contain at least one finite verb!**',
      'Third-person singular (`he, she, it`) in present tense takes **`-s / -es`** (*"She **runs**"* — *"They **run**"*).',
    ],
    introduction:
      '**Verbs** are the powerhouse engine of every sentence — they express **action** (*write, jump, cook*), **state of being** (*is, seems, feels*), or team up as **helping (auxiliary) verbs** (*has eaten, can swim*).',
    definitions: [
      {term: 'Main (Lexical) Verb', meaning: 'Carries the core action or state (`read, run, sleep, become`).'},
      {term: 'Auxiliary (Helping) Verb', meaning: 'Supports the main verb to build tense, questions, or negatives (`am, is, are, was, were, have, has, do, does, did`).'},
      {term: 'Modal Auxiliary', meaning: 'Expresses ability, permission, advice, or certainty (`can, could, may, might, must, shall, should, will, would`).'},
      {term: 'Transitive vs Intransitive', meaning: '**Transitive** takes a direct object (*"She kicked **the ball**"*); **intransitive** needs no object (*"The baby **slept**"*).'},
    ],
    formulas: [
      {label: 'Present Tense Subject–Verb Concord', expression: 'He / She / It + Verb(-s/-es)   |   I / You / We / They + Base Verb', notes: 'After **`does / did / can / must / will`**, ALWAYS return the main verb to **base form** (*"Did she **go**?"*, NEVER *"Did she **went**?"*!).'},
    ],
    sections: [
      {
        heading: 'The Double-Past Exam Trap',
        paragraphs: [
          'Incorrect: *"He **did not ate** his food."* | Correct: *"He **did not eat** his food."* Incorrect: *"She **can sings** well."* | Correct: *"She **can sing** well."*',
        ],
      },
    ],
    typesList: [
      {name: 'Action Verbs', description: 'Physical or mental action.', example: 'write, think, build.'},
      {name: 'Linking Verbs', description: 'Connect subject to complement/adjective.', example: 'is, am, are, seems, tastes.'},
      {name: 'Helping / Modal Verbs', description: 'Form tense, questions, possibility.', example: 'have finished, must obey.'},
    ],
    characteristics: [
      'A verb phrase pairs helping verb(s) + main verb (*"**has been reading**"*).',
      'Always use **base verb** right after modal auxiliaries (`can, must, should, will`).',
      'Notice the three primary auxiliaries (`be, have, do`) can also act alone as main verbs (*"She **is** happy."*).',
    ],
    advantages: [
      'Strong precise action verbs (*sprinted, whispered*) make narrative essays sparkle.',
    ],
    disadvantages: [
      'Pairing `did` with past tense (`did went`) or adding `-s` after `does` (`does goes`) loses instant marks.',
    ],
    table: {
      title: 'Primary Auxiliary Verbs Quick Chart',
      headers: ['Family', 'Forms', 'Main Job'],
      rows: [
        ['TO BE', 'am, is, are, was, were, been', 'Continuous tenses & passive voice'],
        ['TO HAVE', 'have, has, had', 'Perfect tenses (completed actions)'],
        ['TO DO', 'do, does, did', 'Questions, negatives, emphasis'],
      ],
    },
    diagram: {
      title: 'Verb Phrase Engine Structure',
      ascii: '  [Subject] + [Helping / Modal] + [Main Verb (base/-ing/-ed)]',
      description: 'After modals/do/does/did, the main verb ALWAYS reverts to base form.',
    },
    workedExamples: [
      {
        problem: 'Correct the verb errors: *(a) Did Emeka went to Abuja? (b) She must studies tonight.*',
        steps: [
          '(a) `Did` already carries past tense → main verb returns to base **`go`**.',
          '(b) Modal `must` takes bare base verb → **`study`**.',
        ],
        answer: '(a) "Did Emeka go to Abuja?" (b) "She must study tonight."',
      },
    ],
    keyPoints: [
      'Every sentence needs a finite verb.',
      'Use base verb strictly after `do/does/did` and modals (`can, must, should, will`).',
      'He/She/It adds `-s/-es` in simple present tense.',
      'Transitive verbs take direct objects; intransitive verbs do not.',
    ],
    topicSummary: 'Main, linking, primary auxiliary, and modal verbs power clear tense, questions, negatives, and concord.',
    practiceQuestions: [
      {question: 'Underline the helping verb and main verb in: "The students have finished their homework."', answer: 'Helping: have. Main: finished.'},
      {question: 'Correct this sentence: "Does Tunde plays football after school?"', answer: '"Does Tunde play football after school?"'},
      {question: 'Choose correctly: "Neither the boy nor his sister (was / were) late."', answer: 'was (agrees with nearest singular subject "sister").'},
      {question: 'State whether the verb is transitive or intransitive in: "She laughed loudly."', answer: 'Intransitive (no direct object receives the action).'},
      {question: 'Fill in a suitable modal verb showing strong obligation: "You ___ wear your uniform to school."', answer: 'must (or should for advice).'},
      {question: 'Rewrite in negative using a helping verb: "Ada wrote a poem."', answer: '"Ada did not write a poem."'},
    ],
  },
  {
    id: 'jss1-english-t1-s4',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'english',
    order: 5,
    title: 'Adjectives & Adverbs',
    summary: 'Using descriptive adjectives, comparatives/superlatives, adverbs of manner/time/place, and avoiding double comparatives (`more better`).',
    readMinutes: 12,
    notes: [
      '**Adjectives** describe **nouns/pronouns** (*a **fast** car*); **Adverbs** modify **verbs/adjectives** (*drove **fast / quickly***)!',
      'NEVER combine `-er/-est` with `more/most`: **NO *"more taller"*, NO *"most best"***!',
    ],
    introduction:
      'Compare *"The dog chased the boy"* with *"The **fierce** dog chased the boy **swiftly**."* **Adjectives and adverbs** add colour, speed, precision, and comparison to every sentence you write!',
    definitions: [
      {term: 'Adjective', meaning: 'Describes or limits a noun/pronoun (`tall, sweet, Nigerian, three, red`).'},
      {term: 'Adverb', meaning: 'Tells **how** (manner), **when** (time), **where** (place), or **how often** (frequency) an action occurs.'},
      {term: 'Comparative vs Superlative', meaning: '**Comparative** compares **2 things** (`taller, more careful`); **Superlative** compares **3 or more** (`tallest, most careful`).'},
    ],
    formulas: [
      {label: 'Adjective Comparison Rules', expression: 'Short (1 syl): tall → taller → tallest   |   Long (2+ syl): beautiful → more → most', notes: 'Irregulars: `good → better → best`  |  `bad → worse → worst`  |  `far → farther → farthest`!'},
    ],
    sections: [
      {
        heading: 'Adjective vs Adverb After Linking Verbs',
        paragraphs: [
          'Use an **adjective** after sensory/linking verbs (`is, feel, smell, taste, look`): *"The soup tastes **delicious**"* (NOT *deliciously*). Use an **adverb** after action verbs: *"He writes **neatly**"* (NOT *neat*).',
        ],
      },
      {
        heading: 'Watch "Good" vs "Well"',
        paragraphs: [
          'Correct: *"She is a **good** singer; she sings **well**."* | Incorrect: *"She sings **good**."*',
        ],
      },
    ],
    typesList: [
      {name: 'Adverb of Manner', description: 'Tells **how** (often `-ly`).', example: 'quietly, bravely, fast.'},
      {name: 'Adverb of Time / Frequency', description: 'Tells **when / how often**.', example: 'yesterday, always, seldom.'},
      {name: 'Adverb of Place', description: 'Tells **where**.', example: 'outside, here, upstairs.'},
    ],
    characteristics: [
      'Comparative degree pairs with **`than`** (*"taller **than** me"*).',
      'Superlative degree normally takes **`the`** (*"**the** tallest girl"*).',
      'Words like `fast, hard, late, early` work as both adjectives and adverbs without `-ly`.',
    ],
    advantages: [
      'Vivid adjectives and exact adverbs lift ordinary descriptive essays to top marks.',
    ],
    disadvantages: [
      'Double comparatives (`more easier`, `most prettiest`) are instant grammar errors.',
    ],
    table: {
      title: 'Irregular Comparatives & Superlatives',
      headers: ['Positive', 'Comparative (2)', 'Superlative (3+)'],
      rows: [
        ['good', 'better', 'best'],
        ['bad', 'worse', 'worst'],
        ['little', 'less', 'least'],
        ['many / much', 'more', 'most'],
      ],
    },
    diagram: {
      title: 'What Do They Modify?',
      ascii: '  [Adjective] ---> modifies ---> [NOUN / PRONOUN]   ("a CAREFUL driver")\n  [Adverb]    ---> modifies ---> [VERB / ADJ / ADV] ("drives CAREFULLY")',
      description: 'Check which word is being described before adding or dropping `-ly`.',
    },
    workedExamples: [
      {
        problem: 'Correct: *"Of the two twins, Ada is the most cleverest and she sings good."*',
        steps: [
          'Comparing **two** twins → use **comparative** (no double superlative!): **`cleverer`** (or `more clever`).',
          'Modifying verb *"sings"* → use adverb **`well`**, not adjective `good`.',
        ],
        answer: '"Of the two twins, Ada is the cleverer and she sings well."',
      },
    ],
    keyPoints: [
      'Adjectives describe nouns; adverbs modify verbs, adjectives, or other adverbs.',
      'Use comparatives (`-er/more`) for **two** items; superlatives (`-est/most`) for **three+**.',
      'Never write double comparatives (`more better`, `most easiest`).',
      'Use `well` as the adverb matching `good`.',
    ],
    topicSummary: 'Accurate adjectives, adverbs, and comparison degrees add precision and polish to descriptive and formal English.',
    practiceQuestions: [
      {question: 'Identify the adjective and adverb in: "The clever fox crept silently toward the coop."', answer: 'Adjective: clever. Adverb: silently.'},
      {question: 'Give the comparative and superlative forms of: (a) happy, (b) dangerous, (c) bad.', answer: '(a) happier, happiest; (b) more dangerous, most dangerous; (c) worse, worst.'},
      {question: 'Correct this sentence: "This exercise is more easier than the last one."', answer: '"This exercise is easier than the last one."'},
      {question: 'Choose correctly: "The jollof rice smells (delicious / deliciously)."', answer: 'delicious (after linking/sensory verb "smells").'},
      {question: 'Classify the adverb in: "We shall travel tomorrow."', answer: 'Adverb of time (tomorrow).'},
      {question: 'Fill in good or well: "Musa plays basketball ___ because he is a ___ athlete."', answer: 'well; good.'},
    ],
  },
  {
    id: 'jss1-english-t1-s5',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'english',
    order: 6,
    title: 'Prepositions & Conjunctions',
    summary: 'Using exact time/place prepositions (`in/on/at`, `between/among`) and coordinating/subordinating conjunctions (`and, but, because, although`).',
    readMinutes: 12,
    notes: [
      'Time ladder: **`AT`** (exact clock time) → **`ON`** (days & dates) → **`IN`** (months, years, seasons)!',
      '**NEVER pair *"although"* with *"but"*** inside the same sentence! Choose **ONE** only!',
    ],
    introduction:
      '**Prepositions** link nouns to show **time, place, and direction** (*at school, on Monday, inside the box*), while **conjunctions** glue words and clauses smoothly together so your ideas flow like bridges instead of choppy fragments!',
    definitions: [
      {term: 'Preposition', meaning: 'Shows relationship in **time, place, or direction** between a noun/pronoun and another word (`in, on, at, under, between, into`).'},
      {term: 'Coordinating Conjunction', meaning: 'Joins equal clauses/words — **FANBOYS** (`For, And, Nor, But, Or, Yet, So`).'},
      {term: 'Subordinating Conjunction', meaning: 'Joins a dependent clause to a main clause (`because, although, when, unless, if, while`).'},
    ],
    formulas: [
      {label: 'Between vs Among Rule', expression: 'BETWEEN = strictly TWO items   |   AMONG = THREE or more items', notes: 'E.g., "Split **between** Bola and Ada" vs "Shared **among** the five boys."'},
    ],
    sections: [
      {
        heading: 'Preposition Idioms Frequently Tested',
        paragraphs: [
          '**congratulate ON** (not *for*), **good AT** (not *in*), **interested IN**, **afraid OF**, **prefer A TO B** (not *than*!), **depend ON**, **accused OF**, **proud OF**.',
        ],
      },
      {
        heading: 'Correct vs Incorrect Examples',
        paragraphs: [
          'Correct: *"**Although** it rained, we played."* | Incorrect: *"**Although** it rained, **but** we played."* Correct: *"I prefer rice **to** yam."* | Incorrect: *"I prefer rice **than** yam."*',
        ],
      },
    ],
    typesList: [
      {name: 'Time Prepositions', description: 'at 7 AM, on Friday, in June.', example: 'Specific → Broad.'},
      {name: 'Place Prepositions', description: 'in Lagos, on the table, at the gate.', example: 'Enclosed / surface / point.'},
      {name: 'Conjunctions', description: 'FANBOYS + subordinators (`because, if, although`).', example: 'Connect cause & contrast.'},
    ],
    characteristics: [
      'Use **`since`** for a **starting point** (*since 2020*); use **`for`** for a **duration** (*for 5 years*).',
      'Use **`because`** (reason) vs **`although`** (contrast) — never double up *"because...so"* or *"although...but"*!',
      'Always check preposition collocates carefully.',
    ],
    advantages: [
      'Conjunctions vary sentence rhythm and eliminate dull repetitive short sentences.',
    ],
    disadvantages: [
      'Wrong prepositions (`good in Maths`, `congratulate for`) betray careless everyday habits.',
    ],
    table: {
      title: 'Time Preposition Pyramid (AT → ON → IN)',
      headers: ['Preposition', 'Used For', 'Examples'],
      rows: [
        ['AT', 'Exact clock times / night', 'at 8:00 AM, at noon, at night'],
        ['ON', 'Days & specific dates', 'on Monday, on 1st October'],
        ['IN', 'Months, years, parts of day', 'in May, in 2026, in the morning'],
      ],
    },
    diagram: {
      title: 'Bridge Roles: Preposition vs Conjunction',
      ascii: '  Preposition: [Verb/Noun] --(in/on/at/under)--> [Object Noun]\n  Conjunction: [Clause 1]  --(and/but/because)--> [Clause 2]',
      description: 'Prepositions position nouns; conjunctions link ideas and full clauses.',
    },
    workedExamples: [
      {
        problem: 'Fill each blank correctly: *"She arrived ___ Lagos ___ Tuesday ___ 6:00 PM; she is very good ___ Science."*',
        steps: [
          'City (large enclosed place) → **`in`** Lagos.',
          'Specific day → **`on`** Tuesday.',
          'Exact clock time → **`at`** 6:00 PM.',
          'Standard idiom → good **`at`** Science.',
        ],
        answer: 'in, on, at, at.',
      },
    ],
    keyPoints: [
      'AT = clock time; ON = day/date; IN = month/year/city.',
      'BETWEEN = two; AMONG = three or more.',
      'Never combine `although + but` or `because + so`.',
      '`Since` = starting point; `for` = duration; `prefer A to B`.',
    ],
    topicSummary: 'Exact prepositions and clean conjunctions anchor time, place, idioms, and smooth clause transitions.',
    practiceQuestions: [
      {question: 'Fill in at, on, or in: "My birthday is ___ April, specifically ___ Friday, ___ noon."', answer: 'in April, on Friday, at noon.'},
      {question: 'Correct this sentence: "Although she was tired, but she completed her essay."', answer: '"Although she was tired, she completed her essay." (or drop "Although").'},
      {question: 'Choose correctly: "The mango was divided (between / among) the four children."', answer: 'among.'},
      {question: 'Fill in the right preposition: "He prefers tea ___ coffee and is proud ___ his sister."', answer: 'to; of.'},
      {question: 'Fill in since or for: "We have lived here ___ 2019, i.e., ___ seven years."', answer: 'since; for.'},
      {question: 'Join smoothly using a suitable conjunction: "It started raining heavily. We hurried indoors."', answer: '"Because it started raining heavily, we hurried indoors." (or "so").'},
    ],
  },
  {
    id: 'jss1-english-t1-s6',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'english',
    order: 7,
    title: 'Punctuation & Capital Letters',
    summary: 'Mastering full stops, commas, question/exclamation marks, apostrophes, quotation marks, colons, and capitalisation rules.',
    readMinutes: 12,
    notes: [
      'Put a **comma before coordinating conjunctions** joining full clauses, inside **lists**, and after **introductory phrases**!',
      'Apostrophes show **ownership** (`Ada’s book`) OR **missing letters** (`don’t = do not`) — **NEVER regular plurals** (*"mango’s"* ❌ → **"mangoes"** ✅)!',
    ],
    introduction:
      'Compare *"Let’s eat, Grandpa!"* with *"Let’s eat Grandpa!"* — a single tiny **comma** saves lives! **Punctuation** acts as traffic signals for readers, guiding pauses, emotion, speech, and clarity.',
    definitions: [
      {term: 'Full Stop (.)', meaning: 'Ends declarative sentences and standard abbreviations (`Mr., Dr., e.g.`).'},
      {term: 'Comma (,)', meaning: 'Short pause separating list items, introductory words, direct address, and extra clauses.'},
      {term: 'Apostrophe (’)', meaning: 'Marks **possession** (`the boy’s hat`, `the boys’ hats`) or **contractions** (`can’t, won’t, isn’t`).'},
      {term: 'Quotation Marks (“ ”)', meaning: 'Enclose exact spoken words (**direct speech**) or quoted titles.'},
    ],
    formulas: [
      {label: 'Possessive Apostrophe Rule', expression: 'Singular owner: add ’s (girl’s bag)   |   Plural ending in -s: add ’ after s (girls’ bags)', notes: 'Irregular plural not ending in -s: **add `’s`** (`children’s books`).'},
    ],
    sections: [
      {
        heading: 'Direct Speech Punctuation Check',
        paragraphs: [
          'Always put a **comma before opening quotes** (*He said**,** “Let us read**.**”*), capitalise the **first spoken word**, and place the closing `. / ? / !` **inside the closing quote marks**.',
        ],
      },
      {
        heading: 'What MUST Always Be Capitalised',
        paragraphs: [
          'First word of every sentence, pronoun **`I`**, **proper nouns** (names, towns, rivers, countries), days/months/holidays, nationalities & languages (**Nigerian, Yoruba, Igbo, Hausa, English**), and titles (`President, Dr.`).',
        ],
      },
    ],
    typesList: [
      {name: 'End Marks (. ? !)', description: 'Statement, direct question, strong emotion.', example: 'Where are you? Stop!'},
      {name: 'Comma (,)', description: 'Lists, pauses, direct address.', example: 'Buy yam, rice, and oil.'},
      {name: 'Apostrophe (’)', description: 'Possession & contractions only.', example: 'Bola’s pen, didn’t.'},
    ],
    characteristics: [
      'Avoid the **comma splice** — joining two complete sentences with just a comma (*"I ran, I fell."* ❌ → use `.`, `;`, or `, and`).',
      'Always capitalise **languages** (*english* ❌ → **English** ✅).',
      'Never scatter exclamation marks (`!!!`) inside formal letters.',
    ],
    advantages: [
      'Clean punctuation immediately signals polished, high-scoring writing to WAEC/BECE examiners.',
    ],
    disadvantages: [
      'Missing speech marks or abusing apostrophes in plurals (`apple’s for sale`) looks sloppy.',
    ],
    table: {
      title: 'Quick Punctuation Marks Guide',
      headers: ['Mark', 'Name', 'Primary Use'],
      rows: [
        ['.', 'Full stop', 'End statements'],
        ['?', 'Question mark', 'End direct questions'],
        [',', 'Comma', 'Lists, pauses, introductory clauses'],
        ['’', 'Apostrophe', 'Possession & contractions'],
        ['“ ”', 'Quotation marks', 'Direct spoken words'],
      ],
    },
    diagram: {
      title: 'Anatomy of Punctuated Direct Speech',
      ascii: '  Tunde asked, “Have you seen Amina’s ruler?”\n             ^  ^                          ^^\n          comma open quote            ? inside close quote!',
      description: 'Capitalise the spoken sentence and tuck end punctuation cleanly inside the quotes.',
    },
    workedExamples: [
      {
        problem: 'Punctuate and capitalise correctly: *"on monday ada asked can i borrow bolas english textbook"*',
        steps: [
          'Capitalise start + proper nouns: `On Monday, Ada`, `I`, `Bola’s`, `English`.',
          'Insert comma after intro + speech quotes + apostrophe + question mark inside quotes.',
        ],
        answer: 'On Monday, Ada asked, “Can I borrow Bola’s English textbook?”',
      },
    ],
    keyPoints: [
      'Always capitalise `I`, proper nouns, days, months, and languages.',
      'Never use apostrophes to form ordinary plurals (`mangoes`, NOT `mango’s`).',
      'Plural owners ending in `-s` take `’` *after* the `s` (`students’ desks`).',
      'End marks sit inside closing speech quotes.',
    ],
    topicSummary: 'Crisp end marks, commas, apostrophes, quotes, and capitals remove ambiguity and polish every paragraph.',
    practiceQuestions: [
      {question: 'Punctuate correctly: "bought rice beans palm oil and plantain at the market"', answer: '"I bought rice, beans, palm oil, and plantain at the market."'},
      {question: 'Insert the apostrophe correctly for (a) one teacher’s chair, (b) three teachers’ chairs.', answer: '(a) teacher’s chair; (b) teachers’ chairs.'},
      {question: 'Spot and fix the apostrophe error: "The girl’s sold fresh orange’s yesterday."', answer: '"The girls sold fresh oranges yesterday." (plain plurals take NO apostrophes!)'},
      {question: 'Punctuate this direct speech: "bola shouted look out for that car"', answer: 'Bola shouted, “Look out for that car!”'},
      {question: 'Name four words that must always be capitalised in English.', answer: 'The pronoun I, days of the week (Monday), months (June), names of countries/languages (Nigeria, English).'},
      {question: 'Correct this comma splice: "The bell rang, everyone rushed inside."', answer: '"The bell rang, and everyone rushed inside." (or use a full stop / semicolon).'},
    ],
  },
  {
    id: 'jss1-english-t1-s7',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'english',
    order: 8,
    title: 'Oral English: Short & Long Vowels',
    summary: 'Distinguishing the 12 English pure vowels (monophthongs) — especially minimal pairs like `/ɪ/ vs /iː/`, `/ʊ/ vs /uː/`, `/æ/ vs /ɑː/`, and `/ɒ/ vs /ɔː/`.',
    readMinutes: 12,
    notes: [
      'A **colon (`ː`)** in phonetic symbols marks a **LONG vowel sound** (e.g., `sheep /ʃiːp/` vs `ship /ʃɪp/`)!',
      'English has only **5 vowel letters (`a,e,i,o,u`)**, yet **20 vowel sounds** (12 pure + 8 diphthongs)!',
    ],
    introduction:
      'Saying *"Leave the **ship**"* when you mean *"Leave the **sheep**"* changes the whole sentence! **Oral English** trains your ear and mouth to separate **short and long monophthongs** cleanly for listening, speech, and BECE/WAEC Oral exams.',
    definitions: [
      {term: 'Monophthong (Pure Vowel)', meaning: 'Single steady vowel sound where tongue position stays fixed (`12` total in English).'},
      {term: 'Minimal Pair', meaning: 'Two words differing by **only ONE sound** (`fit/feet`, `pull/pool`, `hat/heart`, `cot/caught`).'},
      {term: 'Schwa (`/ə/`)', meaning: 'Shortest, weakest unstressed vowel in English (`about /əbaʊt/`, `teacher /tiːtʃə/`).'},
    ],
    formulas: [
      {label: '5 Key Short ↔ Long Vowel Pairs', expression: '/ɪ/ sit ↔ /iː/ seat  |  /ʊ/ pull ↔ /uː/ pool  |  /æ/ cat ↔ /ɑː/ cart  |  /ɒ/ cot ↔ /ɔː/ caught  |  /ə/ ago ↔ /ɜː/ bird', notes: 'Read each pair aloud exaggerating length first, then relax naturally!'},
    ],
    sections: [
      {
        heading: 'Watch Spelling Traps!',
        paragraphs: [
          'English spelling does NOT always match vowel sound! Example: **`ee/ea/ie`** often sound `/iː/` (*seat, meat, field*), while **`o`** in *come, love, mother* makes **`/ʌ/`** — NOT `/ɒ/`! And **`ir, ur, er`** stressed often make long **`/ɜː/`** (*bird, nurse, girl*).',
        ],
      },
    ],
    typesList: [
      {name: 'Short Vowels (7)', description: 'Quick crisp tongue pulse.', example: '/ɪ/ sit, /e/ bed, /æ/ man, /ɒ/ hot, /ʊ/ book, /ʌ/ cup, /ə/ about.'},
      {name: 'Long Vowels (5)', description: 'Sustained held tone (`ː`).', example: '/iː/ see, /ɑː/ car, /ɔː/ law, /uː/ food, /ɜː/ girl.'},
    ],
    characteristics: [
      'Length markers (`ː`) always signal one of the 5 long pure vowels.',
      'Minimal-pair drills sharpen both pronunciation and spelling recognition.',
      'The schwa `/ə/` never appears inside a stressed syllable.',
    ],
    advantages: [
      'Clear vowel contrast instantly improves spoken clarity and Oral English exam scores.',
    ],
    disadvantages: [
      'Relying purely on spelling letters instead of phonetic sound tricks exam candidates constantly.',
    ],
    table: {
      title: 'Minimal Pair Contrast Table',
      headers: ['Short Vowel', 'Example', 'Long Vowel', 'Example'],
      rows: [
        ['/ɪ/', 'bit, lip, sit', '/iː/', 'beat, leap, seat'],
        ['/ʊ/', 'full, pull, look', '/uː/', 'fool, pool, Luke'],
        ['/æ/', 'had, bat, cap', '/ɑː/', 'hard, bar, cart'],
        ['/ɒ/', 'cot, pot, spot', '/ɔː/', 'caught, port, sport'],
      ],
    },
    diagram: {
      title: 'Short vs Long Breath Hold',
      ascii: '  /ɪ/  ship  -> [·]      (quick tap)\n  /iː/ sheep -> [———]    (held smoothly ~2× longer!)',
      description: 'Both lips and tongue stay steadier while holding long vowels noticeably longer.',
    },
    workedExamples: [
      {
        problem: 'Pick the word carrying the **same vowel sound** as the underlined letters in **h<u>ea</u>t** (`/iː/`): *(a) sit, (b) bread, (c) field, (d) pin*.',
        steps: [
          'Say **heat** → long `/iː/`.',
          'Test: sit (`/ɪ/`), bread (`/e/`), **field (`/iː/`)**, pin (`/ɪ/`).',
        ],
        answer: '(c) field.',
      },
    ],
    keyPoints: [
      'English contains 12 pure vowels: 7 short and 5 long (`ː`).',
      'Always judge by **SOUND spoken aloud**, never spelling letters alone!',
      'Memorise key minimal pairs (`ship/sheep, pull/pool, cot/caught`).',
      'The schwa `/ə/` is the soft unstressed vowel in *about* and *teacher*.',
    ],
    topicSummary: 'Separating short and long pure vowels unlocks crisp spoken clarity and top Oral English exam accuracy.',
    practiceQuestions: [
      {question: 'Identify the minimal pair vowel symbols separating "bin" and "bean".', answer: 'bin = /ɪ/ (short); bean = /iː/ (long).'},
      {question: 'Pick the odd one out by vowel sound: cut, come, love, cot.', answer: 'cot (/ɒ/); the others share /ʌ/.'},
      {question: 'Give one word each containing /ʊ/ (short) and /uː/ (long).', answer: '/ʊ/: book, good, pull. /uː/: food, moon, pool.'},
      {question: 'Which vowel sound appears in the stressed syllables of "bird", "nurse", and "girl"?', answer: 'Long central vowel /ɜː/.'},
      {question: 'Identify the word matching /ɔː/ in "sport": pot, court, hat, hut.', answer: 'court (/ɔː/).'},
      {question: 'Explain what the symbol /ə/ (schwa) sounds like and give one example.', answer: 'A very short, soft, unstressed "uh" sound (e.g., first "a" in "about" or ending "-er" in "water").'},
    ],
  },
];
