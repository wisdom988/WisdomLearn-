import { LessonTopic } from '../../types';

export const ENG_SS3_T3B_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-english-t3-s4',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'english',
    order: 21,
    title: 'JAMB Use of English Comprehension',
    summary:
      'High-speed JAMB CBT comprehension mastery featuring inference, tone, main-idea extraction, passage-based vocabulary, and a realistic UTME passage with answered questions.',
    readMinutes: 14,
    notes: [],
    introduction:
      'In JAMB UTME Use of English (60 questions total), comprehension and cloze passages together carry massive weight and punish slow, word-by-word reading on a computer screen. Unlike WAEC Paper 2, where you write prose answers, JAMB tests multiple-choice inference, main-idea distinction, authorial attitude, and extreme distractors ("always", "never", "exclusively"). Learning to skim paragraph topic sentences, anchor every option directly to text evidence, and dismiss unsupported assumptions pushes accuracy sharply upward while saving vital CBT minutes.',
    definitions: [
      {
        term: 'Main Idea',
        meaning:
          'The central, overarching claim unifying an entire passage—broader than one supporting example, yet narrow enough to stay faithful to the text.'
      },
      {
        term: 'Inference',
        meaning:
          'A logical conclusion drawn directly from stated textual evidence without adding unsupported outside knowledge.'
      },
      {
        term: 'Authorial Tone',
        meaning:
          'The writer’s emotional or intellectual stance toward the topic—such as analytical, critical, cautionary, ironic, optimistic, or neutral.'
      },
      {
        term: 'Extreme Distractor',
        meaning:
          'An option containing absolute qualifiers ("only", "never", "all", "completely") that exaggerates a more nuanced statement in the passage.'
      },
      {
        term: 'Out-of-Scope Trap',
        meaning:
          'A factually true real-world statement that is nonetheless WRONG in CBT comprehension because the passage never asserts it.'
      },
      {
        term: 'Skimming vs Scanning',
        meaning:
          'Skimming reads first/last sentences rapidly to grasp structure and main idea; scanning hunts specific names, dates, or keywords cited in a question.'
      }
    ],
    formulas: [
      {
        label: 'UTME Question-First Strategy',
        expression: 'Read Q Stems (20s) → Skim Topic Sentences (60s) → Scan & Verify Proof Line',
        notes: 'Prevents re-reading the same dense paragraph three times on screen.'
      },
      {
        label: 'Evidence Anchor Test',
        expression: 'Valid Option = Supported by at least 1 exact line in the passage (zero outside trivia)',
        notes: 'If you must say "well, in real life...", eliminate the option!'
      },
      {
        label: 'Tone Elimination Rule',
        expression: 'Academic / balanced essay → Avoid hostile/extreme tones like "furious" or "ecstatic"',
        notes: 'Prefer precise adjectives: "cautionary", "pragmatic", "skeptical", "optimistic".'
      }
    ],
    sections: [
      {
        heading: 'Neutralising the Four Classic UTME Distractors',
        paragraphs: [
          'JAMB passage writers recycle four predictable traps: (1) The Distortion flips one word (turning "some farmers" into "most farmers"); (2) The Half-Truth states something accurate from Paragraph 2 as if it were the entire passage’s main idea; (3) The Extreme Option sneaks in "always", "never", or "solely"; and (4) The Out-of-Scope Statement sounds smart and true externally but has no textual support.',
          'When answering "According to the passage..." questions, locate the exact sentence first, then match paraphrased meaning rather than identical words. Often the option repeating exact passage words verbatim is a distortion trap, while the right answer expresses the same idea with fresh wording.'
        ],
        bullets: [
          '✓ Valid Tone Match: Passage weighs benefits AND drawbacks calmly → "balanced / analytical".',
          '✗ Trap Tone Match: Passage criticises a policy moderately → "abusive / indifferent".',
          '✓ Valid Inference: Passage says "few clinics had solar storage" → "Most clinics lacked reliable solar cold-chain."',
          '✗ Out-of-Scope Trap: "Solar panels are manufactured cheaply in Europe." (Never mentioned!)'
        ]
      },
      {
        heading: 'Full JAMB-Style Passage & Answered Questions',
        paragraphs: [
          'Passage: "Over the past decade, digital banking has sharply reduced transaction queues across Nigeria’s urban centres. Market traders who once spent hours inside crowded bank halls now reconcile daily sales on basic handsets within seconds. Yet this convenience has widened an uncomfortable divide. In rural districts plagued by erratic power and weak telecom masts, smallholders remain tethered to fragile cash economies, vulnerable to highway robbery and sudden currency crunches. Bridging this chasm requires more than sleek mobile applications; it demands patient investment in rural broadband, offline USSD resilience, and consumer literacy programmes that build lasting trust among first-time users."',
          'Q1. The passage’s central argument is that: (A) digital banking should be abolished (B) mobile apps alone solve financial exclusion (C) digital banking thrives in cities but requires infrastructure and literacy to serve rural areas (D) highway robbery only affects traders. → Ans: (C).',
          'Q2. The word "tethered" in context means: (A) tied / restricted to (B) excited by (C) rewarded with (D) liberated from. → Ans: (A).',
          'Q3. Which tone best describes the author’s attitude? (A) cynical (B) balanced and pragmatic (C) sarcastic (D) indifferent. → Ans: (B).',
          'Q4. What can be validly inferred from the final sentence? (A) App developers refuse to work in cities (B) Technology without supporting infrastructure leaves rural citizens behind (C) Rural citizens dislike banking forever (D) Cash is safer than mobile transfers. → Ans: (B).'
        ]
      }
    ],
    typesList: [
      {
        name: 'Main Idea / Title Questions',
        description: 'Require picking a summary statement broad enough to cover both halves of a passage.',
        example: 'Paragraph 1 praises progress + Paragraph 2 flags gaps → combined thesis.'
      },
      {
        name: 'Inference / Implication',
        description: 'Test what logically MUST be true given stated clues.',
        example: '"few had power" implies "most lacked stable power".'
      },
      {
        name: 'Contextual Vocabulary',
        description: 'Ask meaning of an underlined word inside that exact sentence, ignoring dictionary defaults.',
        example: '"tethered" = restricted/bound, not literal rope.'
      },
      {
        name: 'Author’s Tone & Purpose',
        description: 'Judge whether the author is persuading, warning, explaining objectively, or critiquing.',
        example: 'Weighing pros + cons with policy advice = pragmatic / analytical.'
      }
    ],
    characteristics: [
      'Entirely CBT multiple-choice requiring zero essay prose',
      'Passages feature balanced contrasts ("Yet", "However", "Conversely") signaling central thesis shifts',
      'Correct answers frequently paraphrase rather than echo passage wording verbatim',
      'Absolute modifiers sharply flag wrong distractors'
    ],
    advantages: [
      'Question-first scanning cuts reading time nearly in half on CBT monitors',
      'Spotting contrast pivots ("Yet", "However") immediately exposes the author’s real claim',
      'Eliminating extreme/out-of-scope traps turns 50/50 guesses into sure marks'
    ],
    disadvantages: [
      'Reading slowly without a purpose drains clock needed for Lexis and Oral items',
      'Bringing outside personal opinions overrides the passage’s exact evidence',
      'Falling for exact-word echo traps picks distorted statements over true paraphrases'
    ],
    table: {
      title: 'JAMB Comprehension Distractor Decoder',
      headers: ['Trap Name', 'Classic Signal Words', 'Why Candidates Pick It', 'How to Defeat It'],
      rows: [
        ['Extreme Option', 'only, never, always, completely', 'Sounds decisive & bold', 'Check if passage qualifies ("some", "often")'],
        ['Out-of-Scope', 'Real-world trivia not in text', 'Sounds factually familiar', 'Demand exact line proof inside passage'],
        ['Half-Truth', 'True detail from 1 sentence', 'Literally appears in text', 'Test if it covers ALL paragraphs'],
        ['Word Echo / Flip', 'Copies phrasing but swaps polarity', 'Visually familiar on screen', 'Read verbs & negatives word by word']
      ]
    },
    diagram: {
      title: 'CBT Contrast Pivot & Thesis Locator',
      ascii: `  [PARAGRAPH 1: Background / Progress]
         "Digital banking cut queues sharply..."
                       |
                       v
        *** PIVOT WORD: "YET" / "HOWEVER" ***
                       |
                       v
  [PARAGRAPH 2: Core Tension + Solution]
   "Rural gap persists -> needs broadband + literacy."
                       |
                       v
   [MAIN IDEA] = (Progress in P1) + (Challenge/Fix in P2)`,
      description:
        'Highlights how contrast markers ("Yet", "However", "Nevertheless") expose the author’s real thesis across dual-angle JAMB passages.'
    },
    workedExamples: [
      {
        problem:
          'Passage line: "While tariffs shielded fledgling mills briefly, sustained neglect of power grids eroded their gains." Infer which statement is TRUE: (A) Tariffs guaranteed permanent profit (B) Power failure undermined earlier protection (C) Mills had zero workers (D) Tariffs were outlawed.',
        steps: [
          'Spot contrast marker "While" separating temporary benefit from ultimate failure.',
          'Eliminate A ("permanent" contradicts "briefly"), C & D (out-of-scope).',
          'Confirm B paraphrases "eroded their gains" faithfully.'
        ],
        answer: '(B) Power failure undermined earlier protection'
      },
      {
        problem:
          'In the same line, choose the best replacement for "fledgling": (A) bankrupt (B) newly emerging (C) exported (D) ancient.',
        steps: [
          'Context: mills needing initial tariff shielding → young, developing businesses.',
          'Match exact sense: "newly emerging" (young/inexperienced).'
        ],
        answer: '(B) newly emerging'
      }
    ],
    keyPoints: [
      'Always read the question stems first before skimming a dense CBT passage.',
      'Spot pivot words ("Yet", "However", "Despite", "Nevertheless")—the main idea usually follows them.',
      'Eliminate extreme distractors containing "only", "never", "always", or "all" unless the passage explicitly says so.',
      'Reject true real-world facts that have zero textual proof inside the passage.',
      'Prefer balanced paraphrases over verbatim word-echo traps.',
      'Choose calm, precise tone words (analytical, pragmatic, cautionary) over exaggerated emotional labels.'
    ],
    topicSummary:
      'JAMB comprehension success relies on question-first scanning, pivot-word thesis tracking, strict textual evidence anchoring, and fast elimination of extreme, half-truth, echo, and out-of-scope distractors.',
    practiceQuestions: [
      {
        question: 'Explain why an option containing "always" or "only" is usually a trap in JAMB comprehension.',
        answer: 'Academic passages usually qualify claims cautiously ("often", "some", "mainly"), so absolute words distort the passage’s actual scope.'
      },
      {
        question: 'What is the difference between skimming and scanning during a CBT exam?',
        answer: 'Skimming reads rapidly for overall structure and main idea; scanning jumps straight to a specific keyword, name, or line cited by a question.'
      },
      {
        question: 'A passage states: "Though malaria deaths declined regionally, urban drainage remained fragile." Pick the best tone: (A) euphoric (B) cautiously objective (C) enraged.',
        answer: '(B) cautiously objective.'
      },
      {
        question: 'Why might a real-world true statement still be marked WRONG in comprehension?',
        answer: 'Because comprehension tests strictly what the passage itself states or implies—outside knowledge is out of scope.'
      },
      {
        question: 'What clue word in "Urban trade boomed; nevertheless, rural clinics stayed dark" signals the main tension?',
        answer: 'nevertheless.'
      },
      {
        question: 'Give a crisp meaning of "fledgling" in "a fledgling democracy".',
        answer: 'Young, newly established, or still developing.'
      }
    ]
  },
  {
    id: 'ss3-english-t3-s5',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'english',
    order: 22,
    title: 'JAMB Lexis, Idioms & Oral Rapid Drill',
    summary:
      'High-tempo UTME drill set spanning idioms, synonyms/antonyms, sentence completion, stress, rhymes, and minimal-pair oral items with rapid solution keys.',
    readMinutes: 13,
    notes: [],
    introduction:
      'In JAMB Use of English, the 35–40 quick-fire questions covering lexis, idioms, sentence structure, and oral forms decide whether a candidate clears 75+ or hovers near 55. Because these items require seconds rather than minutes, fluent pattern recognition is everything. This rapid drill pulls together the highest-yield idioms, confusable word pairs, stress shifts, and vowel traps that appear repeatedly across UTME sessions, paired with crisp reasoning keys so you spot traps immediately.',
    definitions: [
      {
        term: 'Idiom',
        meaning:
          'A conventional expression whose collective meaning cannot be deduced from the literal dictionary sense of its individual words.'
      },
      {
        term: 'Register Precision',
        meaning:
          'Choosing the exact institutional term (e.g., "quorum", "dividend", "remand") rather than a vague everyday word.'
      },
      {
        term: 'Rhyme Match',
        meaning:
          'Matching two words that share identical stressed-vowel-to-end phonetic transcription, regardless of spelling.'
      },
      {
        term: 'Silent Orthography',
        meaning:
          'Written consonants or vowels omitted in RP pronunciation (e.g., "k" in "knock", "l" in "calm", "g" in "sign").'
      },
      {
        term: 'Subjunctive Structure',
        meaning:
          'Using the bare base verb after formal demand/recommendation verbs or fixed wishes ("I insist that he be present", "I wish I were taller").'
      },
      {
        term: 'Question Tag Polarity',
        meaning:
          'Positive statements take negative tags ("She sings, doesn’t she?"); negative or semi-negative statements ("hardly", "seldom") take positive tags.'
      }
    ],
    formulas: [
      {
        label: 'Semi-Negative Tag Rule',
        expression: 'hardly / scarcely / seldom / barely / rarely / few / little → POSITIVE tag!',
        notes: '"He seldom arrives early, DOES he?" (Never "doesn’t he?").'
      },
      {
        label: 'It Is High Time + Past Tense',
        expression: 'It is high / about time + Subject + SIMPLE PAST (NEVER present or will)',
        notes: '"It is high time we LEFT for the station." (Not "leave".)'
      },
      {
        label: 'Subjunctive Wish',
        expression: 'I wish + Subject + WERE / PAST PERFECT (for past regrets)',
        notes: '"I wish I knew" (present wish) | "I wish I had studied" (past regret).'
      }
    ],
    sections: [
      {
        heading: 'Rapid Drill Round 1: Idioms & Precision Lexis',
        paragraphs: [
          '(1) "Her speech **hit the nail on the head**." → She identified the exact core issue. (2) "After the merger, two directors were asked to **pack their bags**." → Dismissed / relieved of their posts. (3) "The mayor refused to **pass the buck**." → Refused to shift blame onto subordinates. (4) "He won the scholarship **by the skin of his teeth**." → Barely / narrowly succeeded.',
          '(5) "I would rather you ___ the contract before noon." (A) sign (B) signed (C) will sign (D) signing → Ans: (B) signed ("would rather + different subject" takes simple past!). (6) "It is high time the board ___ transparent records." (A) keep (B) keeps (C) kept (D) will keep → Ans: (C) kept. (7) "We rarely miss morning drills, ___?" (A) don’t we (B) do we (C) didn’t we (D) aren’t we → Ans: (B) do we.'
        ]
      },
      {
        heading: 'Rapid Drill Round 2: Oral Phonetics & Stress Sprint',
        paragraphs: [
          'Match the underlined sound: (8) **g**ym /dʒ/ vs (A) **g**arden (B) **j**udge (C) **g**uide (D) **g**et → (B). (9) **c**ha**m**pagne (/ʃ/) vs (A) **ch**ain (B) **ch**urch (C) **s**ugar (D) **ch**alk → (C) sugar (/ʃ/). (10) p**ea**r (/eə/) vs (A) p**ee**r (B) f**ai**r (C) b**ea**r (D) both B & C → /eə/ matches "fair" and "bear" (NOT "peer" /ɪə/!).',
          'Pick the word with DIFFERENT primary stress: (11) (A) TA-ble (B) DO-nor (C) po-LICE (D) WI-dow → (C) po-LICE (2nd syllable!). (12) Pick word with silent "l": (A) palm (B) film (C) milk (D) felt → (A) palm (/pɑːm/). (13) Emphatic stress — "The nurse injected the LEFT arm." → Correct Q: "Did the nurse inject the right arm?"'
        ]
      }
    ],
    typesList: [
      {
        name: 'High-Frequency Idioms',
        description: 'Classic figurative idioms recycled across UTME cohorts.',
        example: '"pass the buck", "call a spade a spade", "burn the midnight oil".'
      },
      {
        name: 'Structure Triggers',
        description: 'Fixed grammar triggers ("high time", "would rather", "seldom", "hardly").',
        example: '"It is high time they repaired the bridge."'
      },
      {
        name: 'Minimal-Pair Sound Drills',
        description: 'Separates commonly merged sounds like /eə/ vs /ɪə/ and /ʃ/ vs /tʃ/.',
        example: '"fair" /eə/ vs "fear" /ɪə/; "chef" /ʃ/ vs "chief" /tʃ/.'
      },
      {
        name: 'Odd-Stress-Out',
        description: 'Asks which one of four options carries primary stress on a different syllable.',
        example: 'po-LICE vs TA-ble, DO-nor, WI-dow.'
      }
    ],
    characteristics: [
      'Designed for 15–25 second response speed per item',
      'Combines grammar triggers, idioms, and phonetic awareness in one drill flow',
      'High-frequency exam patterns yield immediate recall advantages under CBT pressure'
    ],
    advantages: [
      'Builds muscle memory on JAMB’s favourite trick structures (subjunctive, tags, silent letters)',
      'Frees 15+ extra minutes to review difficult comprehension inferences carefully',
      'Eliminates spelling-driven pronunciation mistakes rapidly'
    ],
    disadvantages: [
      'Over-confidence on familiar idioms can cause misreading of subtly altered wording',
      'Forgetting "semi-negative" tags ("rarely", "barely") drops free marks'
    ],
    table: {
      title: 'High-Yield JAMB Idiom & Trigger Quick Sheet',
      headers: ['Expression / Trigger', 'Exact Meaning / Rule', 'Model Correct Usage'],
      rows: [
        ['pass the buck', 'Shift responsibility/blame to another', 'Leaders should never pass the buck.'],
        ['by the skin of one’s teeth', 'Only just / very narrowly', 'She passed by the skin of her teeth.'],
        ['read between the lines', 'Catch hidden or implied meaning', 'Read between the lines of his memo.'],
        ['It is high time + S + V₂', 'Mandatory simple past verb', 'It is high time we departed.'],
        ['Would rather + S₂ + V₂', 'Mandatory simple past for 2nd subject', 'I’d rather you spoke plainly.'],
        ['Seldom / barely → tag', 'Positive question tag', 'They seldom lie, do they?']
      ]
    },
    diagram: {
      title: 'UTME 60-Question Pacing Compass (60 Minutes)',
      ascii: `  [Q1–25:  Passage + Novel + Cloze]     --> 28 min
  [Q26–45: Lexis, Idioms & Structure]   --> 16 min
  [Q46–60: Oral Forms & Stress]         --> 10 min
  [REVIEW: Flagged CBT Items]           -->  6 min`,
      description:
        'A crisp CBT clock split keeping heavy reading passages from squeezing rapid-fire Lexis and Oral items at the end of the session.'
    },
    workedExamples: [
      {
        problem:
          'Choose the right option: "I wish the dry season ___ last week." (A) ends (B) ended (C) had ended (D) would end',
        steps: [
          'Check time clue: "last week" marks a past unfulfilled regret (not present wish).',
          'Past regrets after "wish" take PAST PERFECT ("had + V3").'
        ],
        answer: '(C) had ended'
      },
      {
        problem:
          'Select the word with silent "h": (A) honest (B) hotel (C) habit (D) humid',
        steps: [
          'Pronounce carefully in RP: "honest" = /ˈɒnɪst/ (silent initial h → takes "an honest man").',
          'All others pronounce /h/ clearly.'
        ],
        answer: '(A) honest'
      }
    ],
    keyPoints: [
      'Use simple past after "It is high time + subject" and "I would rather + different subject".',
      'Use past perfect after "wish" for past regrets ("I wish I had studied").',
      'Pair semi-negative words (hardly, seldom, rarely, few, little) with POSITIVE question tags.',
      'Separate /eə/ ("bear, fair, pear") from /ɪə/ ("beer, fear, peer").',
      'Watch silent consonants: palm (l), honest (h), knock (k), debris (s), island (s).',
      'Pace JAMB CBT so at least 16 minutes remain for Oral Forms + final flagged review.'
    ],
    topicSummary:
      'Rapid JAMB mastery pairs automatic recognition of high-frequency idioms and grammar triggers ("high time", "would rather", semi-negative tags) with sharp RP vowel, silent-letter, and stress discrimination.',
    practiceQuestions: [
      {
        question: 'Complete correctly: "It is about time the council ___ the blocked culvert." (clear / cleared)',
        answer: 'cleared.'
      },
      {
        question: 'Supply the right tag: "Scarcely anyone noticed the typo, ___?"',
        answer: 'did they?'
      },
      {
        question: 'Explain the idiom "to let the cat out of the bag".',
        answer: 'To accidentally or prematurely reveal a secret.'
      },
      {
        question: 'Choose the word matching /ʃ/ in "champagne": (A) cheap (B) brochure (C) chair.',
        answer: '(B) brochure.'
      },
      {
        question: 'Identify the odd word by primary stress: (A) ma-CHINE (B) po-LICE (C) MO-ther (D) ca-NAL.',
        answer: '(C) MO-ther (stressed on 1st syllable; others on 2nd).'
      },
      {
        question: 'Pick the correct article: "He waited for ___ hour outside ___ honest lawyer’s office."',
        answer: 'an hour; an honest lawyer’s office (silent "h" begins with vowel sounds).'
      }
    ]
  },
  {
    id: 'ss3-english-t3-s6',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'english',
    order: 23,
    title: 'Common Nigerian English Errors Fix',
    summary:
      'Diagnosing and eliminating high-frequency Nigerian English interference errors in WAEC/JAMB—pluralised uncountables, tautologies, wrong prepositions, false collocations, and verb misuse.',
    readMinutes: 14,
    notes: [],
    introduction:
      'Many capable Nigerian students write fluent, expressive English every day yet lose avoidable Mechanical Accuracy and Expression marks because familiar local expressions differ from Standard British English (the benchmark for WAEC, NECO, and JAMB). Pluralising uncountable nouns ("equipments", "informations"), inserting tautologies ("return back", "reverse back"), confusing "return" with "refund", or adding redundant prepositions ("comprise of", "discuss about") immediately triggers red ink. Replacing these habits cleanly raises both essay polish and objective accuracy overnight.',
    definitions: [
      {
        term: 'Mother-Tongue / L1 Interference',
        meaning:
          'Transferring word order, literal idioms, or plural rules from a speaker’s local language into Standard English usage.'
      },
      {
        term: 'Tautology (Pleonasm)',
        meaning:
          'Redundant repetition of the same meaning in adjacent words (e.g., "return back", "repeat again", "reverse back").'
      },
      {
        term: 'Uncountable Noun Over-Pluralisation',
        meaning:
          'Wrongly adding "-s" or "a/an" to mass/abstract nouns such as equipment, furniture, information, advice, luggage, or staff.'
      },
      {
        term: 'Redundant Preposition',
        meaning:
          'Inserting an unnecessary preposition after a transitive verb (e.g., "discuss about", "advocate for", "comprise of", "stress on").'
      },
      {
        term: 'Malapropism / Word Confusion',
        meaning:
          'Substituting a similar-sounding or loosely related word for the exact Standard English term (e.g., "horn" for "hoot", "barb" for "cut hair").'
      },
      {
        term: 'Stative Verb Over-Progressive',
        meaning:
          'Wrongly placing verbs of state or perception ("understand", "know", "hear", "believe") into continuous "-ing" forms.'
      }
    ],
    formulas: [
      {
        label: 'Uncountable Quantification Rule',
        expression: 'Use "a piece of / an item of / some / much" — NEVER "a" or "-s" on mass nouns',
        notes: 'Say "two pieces of advice" / "laboratory equipment" (NEVER "advices" or "equipments").'
      },
      {
        label: 'Zero-Preposition Transitive Verbs',
        expression: 'discuss | mention | stress | emphasise | advocate | comprise | seek | order | request',
        notes: 'Never write "discuss about", "comprise of", or "emphasise on".'
      },
      {
        label: 'Clean Redundancy Cut',
        expression: 'return (not back) | repeat (not again) | join (not together) | postpone (not forward)',
        notes: 'Also drop "more" before "-er" ("better", never "more better").'
      }
    ],
    sections: [
      {
        heading: 'Category 1: Uncountable Nouns & Redundant Prepositions',
        paragraphs: [
          'The single commonest error in SS3 essays is adding "-s" to uncountable nouns. Never write "informations", "furnitures", "equipments", "stationeries", "baggages", "luggages", "advices", or "staffs" (meaning employees—say "members of staff"). Instead, quantify them cleanly: "three items of furniture", "useful pieces of advice", "scientific equipment". Similarly, "a good news" is wrong; write "a piece of good news" or simply "good news".',
          'Second, strip superfluous prepositions from transitive verbs. Standard English writes "We discussed the budget" (not "discussed about"), "The panel comprises five judges" (not "comprises of" — though "is composed of" IS correct!), "He emphasised discipline" (not "emphasised on"), and "She demanded an apology" (not "demanded for").'
        ],
        bullets: [
          '✓ Correct: "The lab bought new equipment and three pieces of furniture."',
          '✗ Incorrect: "The lab bought new equipments and three furnitures."',
          '✓ Correct: "We discussed the policy during assembly." / "The team comprises eleven players."',
          '✗ Incorrect: "We discussed about the policy." / "The team comprises of eleven players."'
        ]
      },
      {
        heading: 'Category 2: Tautologies, Verb Traps & Everyday Localisms',
        paragraphs: [
          'Cut classic double-meaning phrases ruthlessly: write "return" (not "return back"), "repeat" (not "repeat again"), "reverse" (not "reverse back"), "final" (not "final last"), "join" (not "join together"), "advance" (not "advance forward"), and "at present" or "currently" (not "as at now"). Also fix double comparatives ("more easier" → "easier"; "most worst" → "worst").',
          'Replace non-standard verb choices in formal essays: say "I am not hearing you" → "I cannot hear you"; "I want to ease myself" → "I need to use the washroom / toilet"; "I will alight at the next stop" (formal!) rather than "drop at the next stop"; "The light went out / there was a power outage" rather than "they took light"; "I saw my friend" rather than "I met my friend" (when spotting, not first introduction); "horn" → "hoot the horn / sound the horn"; "borrow me your pen" → "lend me your pen".'
        ],
        bullets: [
          '✓ Correct: "Please lend me your ruler; I will return it shortly."',
          '✗ Incorrect: "Please borrow me your ruler; I will return it back soon."',
          '✓ Correct: "My sister is older than I am." (Formal comparison.)',
          '✗ Incorrect: "My sister is my senior sister." (Say "elder sister".)'
        ]
      }
    ],
    typesList: [
      {
        name: 'Mass-Noun Errors',
        description: 'Wrong "-s" or "a/an" attached to uncountable nouns.',
        example: 'advices → advice; staffs → members of staff.'
      },
      {
        name: 'Tautologies',
        description: 'Words repeating the exact semantic content of the preceding verb/adjective.',
        example: 'repeat again → repeat; reverse back → reverse.'
      },
      {
        name: 'Preposition Intrusion',
        description: 'Adding "about", "of", "for", or "on" where transitive verbs reject them.',
        example: 'request for → request; advocate for → advocate.'
      },
      {
        name: 'Local Verb / Idiom Substitutions',
        description: 'Informal Nigerian expressions unsuitable for formal Standard English exams.',
        example: '"off the fan" → "switch off the fan"; "drop down" → "alight".'
      }
    ],
    characteristics: [
      'Errors persist precisely because they sound completely natural in casual speech',
      'Every single slip triggers a ½-mark deduction in WAEC Mechanical Accuracy',
      'Fixes are deterministic, compact, and easy to audit during proofreading'
    ],
    advantages: [
      'Eliminating the top 15 local errors alone saves 4–7 marks per essay script',
      'Raises international intelligibility and polish across university and workplace writing',
      'Protects Objective Structure items targeting "comprise / discuss / borrow / lend"'
    ],
    disadvantages: [
      'Over-correcting valid fixed idioms ("cope with", "consist of") creates artificial errors',
      'Confusing "composed of" (needs "of") with "comprise" (no "of") trips hasty editors'
    ],
    table: {
      title: 'Top 12 High-Frequency Nigerian English Errors & Standard Fixes',
      headers: ['Non-Standard Form (Avoid in Exams)', 'Standard English Form (Exam-Ready)', 'Error Category'],
      rows: [
        ['equipments / furnitures / advices', 'equipment / furniture / pieces of advice', 'Uncountable noun'],
        ['return back / repeat again / reverse back', 'return / repeat / reverse', 'Tautology'],
        ['discuss about / emphasise on', 'discuss / emphasise', 'Redundant preposition'],
        ['comprise of', 'comprise (OR consist of / be composed of)', 'Redundant preposition'],
        ['borrow me your pen', 'lend me your pen', 'Verb confusion'],
        ['off the light / on the fan', 'switch off the light / switch on the fan', 'Noun used as verb'],
        ['senior brother / junior sister', 'elder brother / younger sister', 'Kinship idiom'],
        ['I am hearing you / I am seeing it', 'I can hear you / I can see it', 'Stative progressive'],
        ['as at now', 'at present / currently / as of now', 'Prepositional idiom'],
        ['more better / more easier', 'better / easier', 'Double comparative'],
        ['drop at the bus stop', 'alight at the bus stop', 'Verb choice'],
        ['horn at the driver', 'sound the horn / hoot at the driver', 'Verb choice']
      ]
    },
    diagram: {
      title: 'Five-Point Red-Ink Error Filter for SS3 Scripts',
      ascii: `  SCAN EVERY ESSAY PARAGRAPH FOR:
    1. Mass "-s" traps       --> equipment / furniture / information / staff
    2. Extra prepositions    --> discuss Ø / comprise Ø / demand Ø / stress Ø
    3. Echo tautologies      --> return Ø / repeat Ø / reverse Ø / join Ø
    4. Verb swaps            --> lend (give) vs borrow (take); switch on/off
    5. Stative "-ing"        --> can hear / know / understand (NOT "am hearing")`,
      description:
        'A focused self-audit checklist catching the exact interference patterns that cost Nigerian candidates the most Mechanical Accuracy marks.'
    },
    workedExamples: [
      {
        problem:
          'Correct ALL 4 errors in: "The panel comprises of five staffs who discussed about the broken equipments and promised to return back next week."',
        steps: [
          '"comprises of" → "comprises" (remove redundant "of").',
          '"staffs" → "members of staff" (uncountable).',
          '"discussed about" → "discussed" (remove redundant "about").',
          '"equipments" → "equipment"; "return back" → "return" (remove tautology).'
        ],
        answer: 'The panel comprises five members of staff who discussed the broken equipment and promised to return next week.'
      },
      {
        problem:
          'Fix: "Please borrow me your textbook so I can read it, I will off the fan when leaving."',
        steps: [
          'Replace "borrow me" with "lend me" (requesting the owner to give temporarily).',
          'Fix comma splice with a semicolon or full stop.',
          'Replace informal verb "off" with "switch off" / "turn off".'
        ],
        answer: 'Please lend me your textbook so I can read it; I will switch off the fan when leaving.'
      }
    ],
    keyPoints: [
      'Never pluralise uncountable nouns: equipment, furniture, information, advice, luggage, stationery, staff.',
      'Drop redundant prepositions after discuss, comprise, emphasise, demand, request, and seek.',
      'Remember the contrast: "comprise" (no "of") vs "consist of" / "be composed of" (takes "of").',
      'Eliminate tautologies: return, repeat, reverse, join, advance, and single comparatives (better, easier).',
      'Distinguish "lend" (give temporarily) from "borrow" (receive temporarily).',
      'Use "can hear / see / know / understand" rather than continuous "am hearing / seeing / knowing".'
    ],
    topicSummary:
      'Eliminating everyday L1 interference errors—uncountable plurals, redundant prepositions, tautologies, verb swaps, and stative progressives—immediately safeguards Mechanical Accuracy and Expression marks in WAEC, NECO, and JAMB.',
    practiceQuestions: [
      {
        question: 'Correct: "The library received new stationeries and three advices from the donor."',
        answer: 'The library received new stationery and three pieces of advice from the donor.'
      },
      {
        question: 'Fix the preposition error: "Our department comprises of eight lecturers who stress on punctuality."',
        answer: 'Our department comprises eight lecturers who stress punctuality.'
      },
      {
        question: 'Explain clearly when to use "borrow" and when to use "lend".',
        answer: 'You borrow FROM someone (receiving temporarily); you lend TO someone (giving temporarily).'
      },
      {
        question: 'Remove the tautologies: "Please repeat again what you said before we return back home."',
        answer: 'Please repeat what you said before we return home.'
      },
      {
        question: 'Correct formally: "Can you hear me? Yes, I am hearing you loudly."',
        answer: 'Can you hear me? Yes, I can hear you clearly.'
      },
      {
        question: 'Correct the kinship and verb choice: "My senior brother offed the generator before dropping at the junction."',
        answer: 'My elder brother switched off the generator before alighting at the junction.'
      }
    ]
  },
  {
    id: 'ss3-english-t3-s7',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'english',
    order: 24,
    title: 'Final Proofreading & Time Checklist',
    summary:
      'A disciplined final-week proofreading protocol, top-30 commonly misspelled exam words, comma-splice repair, exam-day checklist, and complete SS3 readiness summary.',
    readMinutes: 12,
    notes: [],
    introduction:
      'The final ten minutes of an English examination often separate a solid credit (C4) from a distinction (A1). Exhausted candidates finish their last sentence and slam the booklet shut, leaving behind missing apostrophes, swapped homophones ("their/there", "lose/loose"), lower-case proper nouns, and dropped "-s" endings on third-person singular verbs—each quietly slicing ½ mark off Mechanical Accuracy. Running a calm, structured three-pass proofreading sweep recovers lost points systematically without rewriting your entire script.',
    definitions: [
      {
        term: 'Proofreading',
        meaning:
          'A targeted final review hunting surface errors in spelling, punctuation, grammar, word omissions, and format after content drafting is finished.'
      },
      {
        term: 'Homophone Error',
        meaning:
          'Writing a word that sounds identical to the intended word but has a different spelling and meaning (e.g., "their/there/they’re", "principal/principle", "affect/effect").'
      },
      {
        term: 'Comma Splice',
        meaning:
          'Wrongly joining two independent complete sentences with only a comma instead of a full stop, semicolon, or coordinating conjunction.'
      },
      {
        term: 'Sentence Fragment',
        meaning:
          'An incomplete group of words punctuated as a full sentence despite lacking a main subject, finite verb, or independent clause.'
      },
      {
        term: 'Apostrophe Slip',
        meaning:
          'Omitting or misplacing an apostrophe in possessives/contractions—or wrongly adding one to "its" (possessive) or plain plural nouns.'
      },
      {
        term: 'Exam-Day Triage',
        meaning:
          'Prioritising calm breathing, accurate booklet details, strict clock checkpoints, and clean legibility across all three English papers.'
      }
    ],
    formulas: [
      {
        label: '3-Pass 10-Minute Proofreading Protocol',
        expression: 'Pass 1: Format & Length (2 min) → Pass 2: Verbs/Concord/Homophones (5 min) → Pass 3: Punctuation & Spelling (3 min)',
        notes: 'Hunting ONE error type per pass catches 2–3× more slips than vague skimming.'
      },
      {
        label: 'Comma-Splice Fix Triad',
        expression: 'Fix with: [ . Full Stop ]  OR  [ ; Semicolon ]  OR  [ , + and / but / so ]',
        notes: 'Never glue two complete sentences with a lonely comma!'
      },
      {
        label: 'Its vs It’s Instant Test',
        expression: 'Can you replace with "it is" / "it has"? YES → it’s | NO → its (possessive)',
        notes: 'Same check for "your/you’re" and "their/they’re".'
      }
    ],
    sections: [
      {
        heading: 'The Three-Pass Proofreading Sweep',
        paragraphs: [
          'Do NOT read your finished essay like a storybook—your brain auto-corrects what you meant to write instead of what is actually on the page. Split the final 10 minutes into three surgical passes. Pass 1 (Format & Word Count, 2 min): verify addresses, date, salutation, underlined title, closing ("Yours faithfully," + signature + full name where required), and estimate word count (target 470–550 words).',
          'Pass 2 (Grammar & Homophones, 5 min): check every paragraph’s opening sentence for tense consistency (do not drift randomly between past and present), singular/plural verb agreement, dropped "-ed"/"-s" endings, and homophones (lose/loose, affect/effect, principal/principle, weather/whether, complement/compliment, advice/advise). Pass 3 (Mechanics, 3 min): hunt missing full stops, comma splices, lower-case "I" or proper nouns, stray apostrophes, and notoriously misspelled words.'
        ],
        bullets: [
          '✓ Correct: "The principal emphasised that honest principles govern every school decision."',
          '✗ Incorrect: "The principle emphasised that honest principals govern its’ decisions."',
          '✓ Correct: "Rainfall halted the match; consequently, officials postponed the final."',
          '✗ Incorrect: "Rainfall halted the match, officials postponed the final." (Comma splice!)'
        ]
      },
      {
        heading: 'High-Frequency Exam Spelling Bank & Final-Day Checklist',
        paragraphs: [
          'Drill these 20 perpetually misspelled WAEC/NECO words until automatic: accommodate (two c’s, two m’s), separate (a-r-a), definitely (finite inside!), occurrence (two c’s, two r’s), committee (two m’s, two t’s, two e’s), government (keep the "n"!), environment (keep the "n"!), embarrassment (two r’s, two s’s), privilege (no "d"!), maintenance (ten, not tain!), receive / believe ("i before e except after c"), argument (no "e" after u!), necessary (one c, two s’s), opportunity, questionnaire, sincerely, faithfully, conscientious, discipline, pronunciation (NO "noun" inside pronunciation!).',
          'On exam morning: arrive 45 minutes early with HB pencils, sharpener, eraser, blue/black biros, watch, and valid slip/photocard. Eat a light steady meal, silence nerves with slow breaths, verify candidate number on every answer sheet before writing, and leave ZERO objective rows blank.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Homophone Pairs',
        description: 'Identical sound, distinct spelling/meaning (lose/loose, affect/effect, advice/advise).',
        example: '"Good advice (noun) will advise (verb) her well."'
      },
      {
        name: 'Sentence Boundary Errors',
        description: 'Comma splices, run-ons, and fragments damaging mechanical clarity.',
        example: 'Insert semicolon or conjunction between independent clauses.'
      },
      {
        name: 'Apostrophe Confusions',
        description: 'Wrongly inserting apostrophes in plain plurals or possessive pronouns.',
        example: 'Write "its roof", "the students’ books", never "it’s roof".'
      },
      {
        name: 'Double-Letter Spelling Traps',
        description: 'High-frequency words regularly losing/gaining doubled consonants.',
        example: 'accommodate, committee, necessary, embarrassment, occurrence.'
      }
    ],
    characteristics: [
      'Structured single-focus passes outperform unfocused speed-reading',
      'Clean cancellation (one crisp horizontal line) looks far more mature than heavy scribbling',
      'Consistent British spelling (colour, programme, centre, organise) keeps register uniform'
    ],
    advantages: [
      'Recovers 3–6 Mechanical Accuracy marks from fatigue-induced slips in just 10 minutes',
      'Prevents catastrophic zero-mark format slips (missing title, wrong closing, forgotten full name)',
      'Reduces exam anxiety by replacing last-minute panic with a clear checklist'
    ],
    disadvantages: [
      'Proofreading in the last 60 seconds causes frantic cross-outs and new errors',
      'Mixing American ("color", "center") and British ("colour", "centre") spellings inside one essay looks careless'
    ],
    table: {
      title: 'Top 8 Confusable Homophone & Spelling Pairs',
      headers: ['Word A (Meaning / Class)', 'Word B (Meaning / Class)', 'Quick Memory Hook'],
      rows: [
        ['advice (noun)', 'advise (verb)', 'c = concept (noun); s = say (verb)'],
        ['affect (verb: influence)', 'effect (noun: result)', 'A = Action (verb); E = End-result (noun)'],
        ['lose (verb: misplace)', 'loose (adj: not tight)', 'lOse lost an "o"; lOOse has roomy "oo"'],
        ['principal (head / main)', 'principle (rule / belief)', 'princiPAL is your pal; princiPLE = ruLE'],
        ['its (possessive)', 'it’s (it is / it has)', 'Swap "it is" to test'],
        ['their (possessive)', 'there (place) / they’re (they are)', 'tHERE = place; thEIR = belonging'],
        ['stationary (not moving)', 'stationery (paper / pens)', 'pAper matches stationEry (e = envelope)'],
        ['complement (completes)', 'compliment (praise)', 'complEment = complEtes; complIment = I praise']
      ]
    },
    diagram: {
      title: '10-Minute Final Proofreading Loop',
      ascii: `  [MIN 0–2] PASS 1 — Format, Title, Length (470+ w), Neat Cancellation
      |
      v
  [MIN 2–7] PASS 2 — Tense Consistency, Concord, Homophones, L1 Fixes
      |
      v
  [MIN 7–10] PASS 3 — Spelling Traps, Comma Splices, Apostrophes, Full Stops
      |
      v
            [ SUBMIT CLEAN, DISTINCTION-READY SCRIPT ]`,
      description:
        'A calm three-pass quality audit run at the end of Paper 2 before sealing your script.'
    },
    workedExamples: [
      {
        problem:
          'Proofread and repair all 5 errors: "Its truely a priviledge to advise the commitee, there decisions have huge affect on our school."',
        steps: [
          '"Its" → "It’s" (contraction of "It is").',
          '"truely" → "truly"; "priviledge" → "privilege"; "commitee" → "committee".',
          'Fix comma splice with semicolon or full stop.',
          '"there" → "their" (possessive); "affect" → "effect" (noun meaning result, plus "a huge effect").'
        ],
        answer: 'It’s truly a privilege to advise the committee; their decisions have a huge effect on our school.'
      },
      {
        problem:
          'Choose the right homophones: "The school ___ bought fresh ___ for the office while upholding high moral ___." (principal / stationery / principles)',
        steps: [
          'Slot 1: head of school → "principal".',
          'Slot 2: office paper/envelopes → "stationery" (e = envelope).',
          'Slot 3: moral rules → "principles" (rule).'
        ],
        answer: 'principal; stationery; principles.'
      }
    ],
    keyPoints: [
      'Run three focused proofreading passes instead of reading your finished essay casually once.',
      'Fix every comma splice using a full stop, semicolon, or coordinating conjunction.',
      'Check "its/it’s", "their/there/they’re", "lose/loose", "affect/effect", and "principal/principle" line by line.',
      'Maintain consistent British English spelling throughout (colour, centre, programme, organise).',
      'Memorise tricky spellings: accommodate, separate, definitely, occurrence, committee, government, argument, pronunciation.',
      'Never leave objective OMR bubbles blank, and cross out essay errors with one neat horizontal line.'
    ],
    topicSummary:
      'A disciplined three-pass proofreading sweep—covering format/length, concord/homophones, and spelling/punctuation—protects vital Mechanical Accuracy marks and completes full SS3 readiness across WAEC, NECO, and JAMB English.',
    practiceQuestions: [
      {
        question: 'Fix the comma splice: "The bell rang at noon, students rushed straight to the hall."',
        answer: 'The bell rang at noon; students rushed straight to the hall. (Or use a full stop, or ", so".)'
      },
      {
        question: 'Spell correctly: (a) acomodate, (b) recieve, (c) pronounciation, (d) seperate, (e) arguement.',
        answer: '(a) accommodate, (b) receive, (c) pronunciation, (d) separate, (e) argument.'
      },
      {
        question: 'Pick the right word: "Buying new office (stationary / stationery) will (affect / effect) our budget."',
        answer: 'stationery; affect.'
      },
      {
        question: 'Explain why "pronunciation" catches even strong students in spelling tests.',
        answer: 'Although the verb is spelled "pronounce" (with "ou"), the noun drops the "o" and is spelled "pronunciation".'
      },
      {
        question: 'Give one neat habit when crossing out a wrong word in a handwritten WAEC essay.',
        answer: 'Draw a single clean horizontal line through the wrong word rather than scribbling heavily over it.'
      },
      {
        question: 'List the three passes of the 10-minute proofreading protocol in order.',
        answer: 'Pass 1: Format & Length (2 min); Pass 2: Verbs, Concord & Homophones (5 min); Pass 3: Punctuation & Spelling (3 min).'
      }
    ]
  }
];
