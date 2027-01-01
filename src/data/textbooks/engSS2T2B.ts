import type {LessonTopic} from '../../types';

export const ENG_SS2_T2B_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-english-t2-s4',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'english',
    order: 13,
    title: 'Reported Speech (Questions/Commands)',
    summary:
      'Precision drills for indirect Yes/No questions, WH-questions, embedded questions inside polite requests, negative orders, legal/official directives, and multi-sentence dialogue conversion.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Reporting a simple statement ("He said he was tired") is straightforward, yet exam scripts drop marks steadily when converting tricky QUESTIONS ("Who took my bag?", "Could you help me?") and COMMANDS ("Don’t leave the gate unlocked!"). Mastering word-order de-inversion, "whether vs if" nuances, and negative infinitives makes indirect dialogue seamless.',
    definitions: [
      {term: 'De-inversion', meaning: 'Restoring normal statement word order (Subject before Verb) when converting a direct question into an indirect question (e.g., "where is he?" → "where he was").'},
      {term: 'Whether vs If', meaning: 'Both introduce reported Yes/No questions, but "whether" is strictly preferred before "or not", after prepositions, and as a subject.'},
      {term: 'Reported Directive (Command)', meaning: 'Converting an imperative sentence into "reporting verb + object + (not) to + bare infinitive" (e.g., "ordered him to stop").'},
      {term: 'Embedded Polite Question', meaning: 'A question tucked inside a polite opener like "Could you tell me..." or "Do you know..."—also obeying statement word order!'},
      {term: 'Let’s Conversion', meaning: 'Reporting suggestions introduced by "Let’s..." using "suggested + V-ing" or "suggested that + subject + should + V₁" (e.g., "She suggested starting early").'},
    ],
    formulas: [
      {label: 'Reported WH-Question Rule', expression: 'asked (+ Obj) + WH-word + SUBJECT + BACKSHIFTED VERB  (NO do/did/does, NO "?")', notes: 'EXCEPTION: when WH-word IS the subject ("Who called?") → "asked who had called".'},
      {label: 'Reported Command / Prohibition', expression: 'ordered / begged / warned / advised + OBJECT + (NOT) + TO + V₁', notes: 'Always place "not" BEFORE "to" — ✗ "to not go" → ✓ "not to go"!'},
      {label: 'Polite Embedded Question', expression: 'Could you tell me + where the library IS?  (NOT "...where IS the library?")', notes: 'Question mark belongs ONLY to "Could you tell me...?"!'},
    ],
    sections: [
      {
        heading: 'Three Traps in Reported Questions',
        paragraphs: [
          'Check every indirect question against these three razor-sharp traps:',
        ],
        bullets: [
          'Trap 1 (Keeping auxiliary "do/did"): ✗ "He asked me where did I live." → ✓ "He asked me where I lived."',
          'Trap 2 (Leaving question mark): ✗ "She asked if I was ready?" → ✓ "She asked if I was ready." (Full stop!)',
          'Trap 3 ("Whether... or not" vs "if"): ✓ "He asked whether or not I would attend." (✗ "He asked if or not..." sounds awkward!)',
          'Subject WH-question: "What caused the fire?" → "The investigator asked what had caused the fire."',
        ],
      },
      {
        heading: 'Converting Commands, Requests, "Please" & "Let’s"',
        paragraphs: [
          'Choose a reporting verb matching the speaker’s real authority or emotion—never dump "said" onto a plea or order!',
        ],
        bullets: [
          'Order: "Hands up!" → The officer ordered the suspect to raise his hands.',
          'Polite request (drop "please"!): "Please lend me your pen." → She politely asked me to lend her my pen.',
          'Negative warning: "Don’t lean out of the bus window!" → The conductor warned us not to lean out of the bus window.',
          '"Let’s" suggestion: "Let’s revise Past Tense together." → Bola suggested revising Past Tense together (or "that we should revise...").',
          '✗ Awkward split: "ordered him to not smoke" → ✓ "ordered him not to smoke."',
        ],
      },
    ],
    typesList: [
      {name: 'Yes/No Indirect Question', description: 'Drops inversion and inserts "if/whether".', example: 'He asked whether the shop was open.'},
      {name: 'WH- Indirect Question', description: 'Keeps WH-word, restores Subject + Verb.', example: 'Mum asked when we had eaten.'},
      {name: 'Direct Request vs Order', description: 'Reflected via asked/begged/pleaded vs commanded/instructed.', example: 'She begged him to spare the bird.'},
      {name: 'Let’s Proposal', description: 'Uses "suggested + V-ing / that...should".', example: 'He suggested waiting indoors.'},
    ],
    characteristics: [
      'Indirect questions strip out "do", "does", and "did" completely when restoring statement order.',
      'Polite words like "please" disappear into adverbs ("politely") or verbs ("requested", "begged").',
      'Always shift "here→there", "this→that", "now→then", and adjust pronouns from speaker/listener viewpoint.',
    ],
    advantages: [
      'Smooth indirect dialogue compresses whole interviews and witness statements into tight news summaries.',
    ],
    disadvantages: [
      'Forgetting de-inversion or placing "not" after "to" destroys mechanical precision immediately.',
    ],
    table: {
      title: 'Direct vs Indirect Questions & Commands Quick Drill',
      headers: ['Direct Quote', '✗ Faulty Conversion', '✓ Correct Indirect Speech'],
      rows: [
        ['"Where is my key?"', 'She asked where was her key.', 'She asked where her key was.'],
        ['"Did you pass?"', 'He asked did I pass?', 'He asked whether I had passed.'],
        ['"Don’t lie to me!"', 'Mum told me to not lie.', 'Mum warned me not to lie to her.'],
        ['"Let’s rest now."', 'He told let’s rest now.', 'He suggested resting then.'],
        ['"Please sit down."', 'She said please sit down.', 'She politely asked me to sit down.'],
      ],
    },
    diagram: {
      title: 'Question De-Inversion Step Flip',
      ascii:
        '  DIRECT   :  "When  [did]  [the train]  [leave]?"\n' +
        '                      drop     keep      -> had left\n' +
        '  INDIRECT :  He asked when  [the train]  [had left].   (Full stop!)',
      description: 'Deleting dummy "did" and shifting the main verb to past perfect restores clean statement order.',
    },
    workedExamples: [
      {
        problem: 'Convert this two-sentence exchange smoothly into indirect speech: "Why are you crying, little boy? Don’t be afraid to tell me," the nurse asked gently.',
        steps: [
          'Sentence 1 (WH-question): "The nurse gently asked the little boy why he was crying..."',
          'Sentence 2 (negative command/reassurance): "...and urged/told him not to be afraid to tell her."',
        ],
        answer: '"The nurse gently asked the little boy why he was crying and urged him not to be afraid to tell her."',
      },
      {
        problem: 'Fix this polite embedded question: "Excuse me, do you know what time does the Abuja bus arrive?"',
        steps: [
          'Inside "do you know...", delete "does" and move "-s" onto "arrive" → "arrives".',
          'Keep final question mark for "do you know...?".',
        ],
        answer: '"Excuse me, do you know what time the Abuja bus arrives?"',
      },
    ],
    keyPoints: [
      'ALWAYS restore Subject + Verb statement order inside reported and embedded questions.',
      'Delete dummy "do/does/did" and final question marks in indirect questions.',
      'Use "whether" directly before "or not" and after prepositions.',
      'Place "not" strictly before "to" in negative commands ("warned us not to enter").',
    ],
    topicSummary:
      'Reporting questions and commands accurately hinges on de-inversion (dropping "do/did" and putting Subject before Verb), using "if/whether" cleanly, placing "not" before "to" for prohibitions, choosing vivid reporting verbs, and converting "Let’s" into "suggested + V-ing".',
    practiceQuestions: [
      {question: '1. Report: "Who locked the laboratory door?" the principal asked.', answer: '"The principal asked who had locked the laboratory door."'},
      {question: '2. Report: "Don’t forget to switch off the iron before leaving," Ada reminded Tolu.', answer: '"Ada reminded Tolu not to forget to switch off the iron before leaving."'},
      {question: '3. Fix: "Can you tell me where is the nearest pharmacy?"', answer: '"Can you tell me where the nearest pharmacy is?"'},
      {question: '4. Report: "Let’s donate books to the orphanage," Chidi proposed.', answer: '"Chidi proposed donating books to the orphanage." (Or: "...that they should donate books...")'},
      {question: '5. Report: "Will you travel by air or by road?" she asked me.', answer: '"She asked me whether I would travel by air or by road."'},
      {question: '6. Explain why "please" is omitted in formal indirect requests.', answer: 'Its polite tone is already absorbed into reporting verbs/adverbs like "politely asked", "requested", or "begged".'},
    ],
  },
  {
    id: 'ss2-english-t2-s5',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'english',
    order: 14,
    title: 'Passive Voice in Academic Writing',
    summary:
      'Strategic academic use of passive voice in laboratory reports, journalism, and formal essays—maintaining objective cohesion, avoiding weak "agentless evasiveness", and balancing active vs passive clarity.',
    readMinutes: 18,
    notes: [],
    introduction:
      'In SS1 you practiced switching verbs between active and passive. In SS2 you learn WHEN to choose each voice deliberately! A science lab manual writes "Ten millilitres of acid were poured into the beaker" (action matters, NOT which student held the bottle!). Conversely, a civic complaint demanding accountability names the actor loudly in active voice ("The contractor abandoned the culvert").',
    definitions: [
      {term: 'Scientific Objectivity', meaning: 'Depersonalized report style spotlighting methods, apparatus, and results rather than first-person "I/we", achieved through selective passive voice.'},
      {term: 'Information Focus (End-Weight)', meaning: 'Placing already-known context at the start of a sentence and shifting new heavy details to the end—often aided by passive voice.'},
      {term: 'Agentless Passive', meaning: 'A passive clause omitting the "by..." phrase because the performer is unknown, obvious, or irrelevant (e.g., "Two suspects were arrested").'},
      {term: 'Evasive Passive', meaning: 'Overusing agentless passive in persuasive or news prose to hide blame or responsibility (e.g., "Funds were misplaced").'},
      {term: 'Nominal–Passive Flow', meaning: 'Combining precise noun subjects with crisp passive verbs for smooth textbook and report cohesion.'},
    ],
    formulas: [
      {label: 'Lab Report Standard Rule', expression: 'Avoid "I poured / We heated"  →  Use "[Substance] was poured / [Solution] was heated"', notes: 'Keeps scientific procedure reproducible and impersonal!'},
      {label: 'Voice Selection Check', expression: 'Actor matters / accountability → ACTIVE  |  Object/process matters / actor unknown → PASSIVE', notes: 'Never force passive when active reads cleaner and shorter!'},
    ],
    sections: [
      {
        heading: 'Four Good Reasons to Choose Passive Voice',
        paragraphs: [
          'Contrary to oversimplified advice claiming "passive is always bad", skilled academic writers deploy passive voice intentionally in four exact situations:',
        ],
        bullets: [
          '1. Scientific / technical processes: "The mixture was boiled for five minutes and filtered through glass wool."',
          '2. Unknown actor: "The museum’s bronze plaque was stolen overnight."',
          '3. Obvious actor: "English is spoken globally." (No need to add "by people"!)',
          '4. Smooth topic linking: "She wrote an acclaimed novel. It was translated into twelve languages." (Keeps the novel in topic focus!)',
        ],
      },
      {
        heading: 'When Passive Weakens Writing (Active Fix)',
        paragraphs: [
          'Outside labs and news leads, cluttering paragraphs with clunky passives makes essays sleepy, wordy, and evasive:',
        ],
        bullets: [
          '✗ Weak/evasive: "It was decided by the committee that strict rules should be enforced by prefects."',
          '✓ Crisp/active: "The committee decided that prefects should enforce strict rules." (Cuts 4 useless words!)',
          '✗ Unnatural "by"-chain: "A song was sung by her and applauded by the hall." → ✓ "She sang a song, and the hall applauded."',
        ],
      },
    ],
    typesList: [
      {name: 'Procedural / Lab Passive', description: 'Impersonal method descriptions in past simple passive.', example: 'Five grams of salt were dissolved in water.'},
      {name: 'News / Headline Passive', description: 'Leads with dramatic victim or outcome.', example: 'Twelve fishermen were rescued off Bonny.'},
      {name: 'Academic Consensus Passive', description: 'Frames accepted research findings.', example: 'It is widely acknowledged that solar costs are falling.'},
    ],
    characteristics: [
      'Academic writing keeps tense crisp inside method sections (past passive: "was measured", "were recorded").',
      'Always check subject-verb agreement right after flipping to passive ("Data WERE collected", "The sample WAS heated").',
    ],
    advantages: [
      'Creates neutral, reproducible laboratory writing and smooth topic continuity across long paragraphs.',
    ],
    disadvantages: [
      'Unnecessary passives inflate word count, hide accountability, and sap energy from narrative stories.',
    ],
    table: {
      title: 'Choosing Active vs Passive Across Real Writing Genres',
      headers: ['Genre', 'Preferred Voice', 'Sample Sentence'],
      rows: [
        ['Chemistry/Physics Lab', 'Passive (past)', 'The circuit was connected in series and current was read.'],
        ['Narrative Story', 'Active', 'Thunder shook the shutters as Ada bolted the door.'],
        ['News Report (unknown culprit)', 'Passive', 'Three shops were burgled along Market Road.'],
        ['Formal Complaint / Debate', 'Active (clear actor)', 'The ministry neglected the drainage for two years.'],
      ],
    },
    diagram: {
      title: 'Paragraph Cohesion via Active → Passive Link',
      ascii:
        '  Sent 1 (Active) :  "Solar engineers built [a micro-grid]."  (New info at end)\n' +
        '  Sent 2 (Passive):  "[The micro-grid] was connected to forty homes." (Smooth link!)',
      description: 'Turning Sentence 1’s object into Sentence 2’s passive subject locks paragraphs together effortlessly.',
    },
    workedExamples: [
      {
        problem: 'Rewrite this casual lab note into objective formal passive style: "I weighed 2.5 g of copper powder, put it in a crucible, and I heated it strongly."',
        steps: [
          'Remove personal pronoun "I".',
          'Put substances/objects as subjects in past passive.',
        ],
        answer: '"2.5 g of copper powder was weighed, placed in a crucible, and heated strongly."',
      },
      {
        problem: 'Fix the bloated evasive sentence into crisp active voice: "The broken glass window was smashed accidentally by the careless goalkeeper."',
        steps: [
          'Move actor "the careless goalkeeper" straight to the front.',
          'Use strong active verb "smashed".',
        ],
        answer: '"The careless goalkeeper accidentally smashed the glass window."',
      },
    ],
    keyPoints: [
      'Choose passive deliberately for lab procedures, unknown actors, obvious doers, and smooth paragraph chaining.',
      'Choose active voice for stories, debates, complaints demanding accountability, and concise explanations.',
      'Check plural/singular agreement after promoting an object ("Results were recorded", NOT "was recorded").',
      'Trim clumsy "by..." chains whenever the actor belongs naturally at the front.',
    ],
    topicSummary:
      'Strategic academic writing pairs passive objectivity (lab reports, unknown-agent news, topic cohesion) with crisp active clarity (narratives, debates, accountability claims)—avoiding bloated evasive passives while preserving accurate tense and concord.',
    practiceQuestions: [
      {question: '1. Rewrite in objective lab-report passive: "We poured 50 cm³ of dilute acid into the flask and shook it gently."', answer: '"50 cm³ of dilute acid was poured into the flask and shaken gently."'},
      {question: '2. Why might a politician prefer saying "Mistakes were made" instead of "I made a mistake"?', answer: 'Agentless passive deliberately obscures personal responsibility (evasive passive).'},
      {question: '3. Fix concord inside the passive: "All the broken desks in SS2 was repaired by the carpenter."', answer: '"All the broken desks in SS2 were repaired by the carpenter." (Plural subject "desks".)'},
      {question: '4. Give two situations where passive voice is objectively BETTER than active voice.', answer: 'Scientific methodology reports (actor irrelevant) and news leads where the culprit is unknown ("The bank was robbed at dawn").'},
      {question: '5. Convert into tighter active voice: "A decision was reached by the principal to cancel detention."', answer: '"The principal decided to cancel detention."'},
      {question: '6. Combine smoothly using passive in Sentence 2: "Dr. Obi invented a water filter. NGOs distributed it across ten villages."', answer: '"Dr. Obi invented a water filter, which was distributed across ten villages by NGOs."'},
    ],
  },
  {
    id: 'ss2-english-t2-s6',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'english',
    order: 15,
    title: 'Vowel Contrast & Rhyme Drills',
    summary:
      'Targeted SS2 Test-of-Orals bootcamp contrasting the toughest Nigerian English vowel confusions (/ɜː/ vs /ʌ/ vs /ɒ/ vs /ɔː/, /æ/ vs /ɑː/, /eɪ/ vs /e/, /əʊ/ vs /ɔː/) with high-yield rhyme traps and minimal-pair drills.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Even students who know IPA symbols sometimes freeze in Paper 3 when four look-alike options stare back: "work / walk / woke / rock" or "bird / bed / bud / board"! This focused SS2 drill isolates the exact vowel pairs that account for over 60% of lost Test-of-Orals marks across West Africa.',
    definitions: [
      {term: 'Homophones (Oral)', meaning: 'Distinctly spelled words pronounced 100% identically—automatic perfect rhymes/vowel matches (e.g., "heir/air", "quay/key", "suite/sweet", "kernel/colonel").'},
      {term: 'Near-Minimal Pair', meaning: 'Words sharing identical spelling patterns yet diverging sharply in vowel sound (e.g., "heard/beard", "flood/food", "meat/great/bread").'},
      {term: 'Vowel Reduction', meaning: 'Shifting full vowels inside unstressed syllables toward weak schwa /ə/ or /ɪ/ (e.g., "photograph" /ɒ/ vs "photography" /ə/).'},
      {term: 'Rime Match', meaning: 'Matching from the final stressed vowel through the end of the word strictly by sound, verifying zero extra or missing tail consonants.'},
      {term: 'Vowel Merger', meaning: 'A regional speech habit that pronounces two distinct RP vowels identically (such as merging short /ɪ/ "ship" with long /iː/ "sheep", or /ʌ/ "cut" with /ɔː/ "caught").'},
    ],
    formulas: [
      {label: 'The 4-Way "-ea-" Split', expression: '/iː/ (beat)  |  /e/ (bread, dead)  |  /eɪ/ (great, break, steak)  |  /ɪə/ (dear, fear)', notes: 'One spelling "ea" hides FOUR completely different vowels!'},
      {label: 'The 3-Way "-oo-" Split', expression: '/uː/ (food, fool, moon)  |  /ʊ/ (book, foot, good)  |  /ʌ/ (blood, flood)', notes: 'Exception: "door/floor" = /ɔː/!'},
    ],
    sections: [
      {
        heading: 'The Five Toughest Vowel Quartets in WAEC Paper 3',
        paragraphs: [
          'Say every quartet aloud clearly to feel jaw opening, lip rounding, and tongue length:',
        ],
        bullets: [
          'Quartet 1 (/ɜː/ – /ʌ/ – /ɔː/ – /ɒ/): bird / bud / board / bod  |  work / won / walk / wash  |  shirt / shut / short / shot.',
          'Quartet 2 (/iː/ – /ɪ/ – /e/ – /eɪ/): seat / sit / set / sate  |  reach / rich / wretch / rate  |  peach / pitch / peck / pay.',
          'Quartet 3 (/æ/ – /ɑː/ – /ʌ/ – /e/): hat / heart / hut / head  |  match / march / much / mesh  |  cat / cart / cut / kept.',
          'Quartet 4 (/ʊ/ – /uː/ – /əʊ/): full / fool / foal  |  pull / pool / pole  |  could / cooled / cold.',
          'Quartet 5 (Famous Homophone Twins!): suite = sweet (/iː/), quay = key (/iː/), colonel = kernel (/ɜː/), sew = so (/əʊ/), foul = fowl (/aʊ/), reign = rain (/eɪ/), aisle = isle (/aɪ/).',
        ],
      },
      {
        heading: 'Rapid Rhyme Trap Elimination Drills',
        paragraphs: [
          'Always test BOTH vowel quality AND tail consonant voicing ("eyes" /z/ ≠ "ice" /s/; "lose" /z/ ≠ "loose" /s/)!',
        ],
        bullets: [
          '✓ True pairs: gauge/page (/eɪdʒ/), debris/free (/iː/), laugh/staff (/ɑːf/), colonel/journal (/ɜːnl/), subtle/shuttle (/ʌtl/).',
          '✗ False traps: lose (/luːz/) vs loose (/luːs/); advice (/s/) vs advise (/z/); heard (/ɜːd/) vs beard (/ɪəd/); door (/ɔː/) vs poor (/ʊə/ or /ɔː/ variant).',
        ],
      },
    ],
    typesList: [
      {name: 'Homophone Gold Pairs', description: 'Identical full pronunciation despite wildly different letters.', example: 'colonel / kernel; quay / key; choir / quire.'},
      {name: 'Spelling-Split Families', description: 'Identical vowel letters yielding 3–4 sounds.', example: 'meat (/iː/), bread (/e/), great (/eɪ/), learn (/ɜː/).'},
      {name: 'Voicing Rhyme Traps', description: 'Same vowel but mismatched /s/ vs /z/ tail.', example: 'price (/s/) ≠ prize (/z/).'},
    ],
    characteristics: [
      'Memorizing anchor homophones ("colonel = kernel", "suite = sweet", "quay = key") solves tough MCQs instantly.',
      'Check final consonant voicing carefully on rhyme questions ending in "-s", "-se", or "-ce".',
    ],
    advantages: [
      'Targeted minimal-pair drilling cures exact West African vowel merges directly before SS3.',
    ],
    disadvantages: [
      'Skipping the "-ea-" and "-oo-" split charts leaves easy Paper 3 questions up to blind guessing.',
    ],
    table: {
      title: 'High-Yield "-ea-" / "-oo-" / "-o-" Spelling Trap Matrix',
      headers: ['Spelling', 'Sound 1', 'Sound 2', 'Sound 3', 'Sound 4'],
      rows: [
        ['ea', 'seat /iː/', 'bread /e/', 'great /eɪ/', 'earn /ɜː/'],
        ['oo', 'pool /uː/', 'pull /ʊ/', 'blood /ʌ/', 'door /ɔː/'],
        ['ou', 'soup /uː/', 'cough /ɒ/', 'rough /ʌ/', 'loud /aʊ/'],
        ['o', 'pot /ɒ/', 'love /ʌ/', 'women /ɪ/', 'work /ɜː/'],
      ],
    },
    diagram: {
      title: '3-Way Voice Check for Ending Rhymes (-s/-z)',
      ascii:
        '  "lose"   = /luːz/  (BUZZ!)   --> rhymes with "news / shoes / bruise"\n' +
        '  "loose"  = /luːs/  (HISS!)   --> rhymes with "goose / juice / moose"\n' +
        '  (They do NOT rhyme with each other!)',
      description: 'Final consonant voicing splits look-alike spelling pairs into totally separate rhyme families.',
    },
    workedExamples: [
      {
        problem: 'Pick the word with the same vowel sound as "s**ui**te": (A) suit (B) sweat (C) sweet (D) soot.',
        steps: [
          '"suite" (hotel room) is a famous homophone of "sweet" → /swiːt/ (vowel /iː/).',
          'Check distractors: suit (/uː/), sweat (/e/), soot (/ʊ/).',
        ],
        answer: '(C) sweet (/iː/).',
      },
      {
        problem: 'Choose the word that rhymes with "j**ou**rney": (A) honey (B) money (C) ferny (D) sunny.',
        steps: [
          '"journey" = /ˈdʒɜːni/ (vowel /ɜː/).',
          'honey/money/sunny all have /ʌ/! "ferny" = /ˈfɜːni/ matches /ɜːni/.',
        ],
        answer: '(C) ferny (/ˈfɜːni/).',
      },
    ],
    keyPoints: [
      'Master the 4-way "-ea-" split (seat, bread, great, earn) and 3-way "-oo-" split (food, book, blood).',
      'Memorize golden homophones: colonel=kernel, suite=sweet, quay=key, sew=so, heir=air, gauge=page.',
      'Check final /s/ vs /z/ voicing on rhyme questions (lose≠loose, advice≠advise).',
      'Sound out words against your anchor minimal-pair quartet before marking Paper 3.',
    ],
    topicSummary:
      'Targeted vowel-contrast drills cure high-frequency merges (/ɜː/–/ʌ/–/ɔː/–/ɒ/, /iː/–/ɪ/, /æ/–/ɑː/, /uː/–/ʊ/) and expose tricky English spelling splits ("-ea-", "-oo-", "-ou-") alongside homophone anchors and voicing-sensitive rhyme pairs.',
    practiceQuestions: [
      {question: '1. Match each word with its homophone: (a) colonel (b) quay (c) suite (d) heir.', answer: '(a) kernel; (b) key; (c) sweet; (d) air.'},
      {question: '2. Odd one out by vowel sound: bread, head, dead, bead, said.', answer: '"bead" (/iː/); all others contain /e/.'},
      {question: '3. Odd one out by vowel sound: blood, flood, young, foot, rough.', answer: '"foot" (/ʊ/); all others contain /ʌ/.'},
      {question: '4. Explain why "price" and "prize" do NOT rhyme.', answer: '"price" ends in voiceless /s/ (/praɪs/), whereas "prize" ends in voiced /z/ (/praɪz/).'},
      {question: '5. Choose the word matching "w**a**lk": (A) work (B) rock (C) court (D) cup.', answer: '(C) court (/ɔː/).'},
      {question: '6. Give the vowel sound shared by "gauge", "steak", "ballet", and "vein".', answer: 'Diphthong /eɪ/.'},
    ],
  },
  {
    id: 'ss2-english-t2-s7',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'english',
    order: 16,
    title: 'Sentence Patterns & Variety',
    summary:
      'Mastering syntactic variety in WAEC essays: varying sentence openings (participial, adverbial, prepositional, appositive), balancing loose vs periodic sentences, parallelism, and eliminating choppy/rambling prose.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Read this flat paragraph aloud: "The boy woke up. He ate rice. He took his bag. He walked to school. He met his friend." Every single sentence starts with "He" and plods identically—putting markers to sleep! By contrast, distinction-level writers weave short punchy sentences beside elegant periodic sentences, participial openings, and crisp parallel lists.',
    definitions: [
      {term: 'Syntactic Variety', meaning: 'Deliberately mixing sentence lengths, clause types (simple, compound, complex), and opening structures to create engaging rhythm and precision.'},
      {term: 'Parallelism (Parallel Structure)', meaning: 'Presenting paired or listed ideas in the exact same grammatical form (e.g., "swimming, running, and cycling", NOT "swimming, running, and to cycle").'},
      {term: 'Periodic Sentence', meaning: 'A suspenseful sentence delaying its main clause until the very end for dramatic emphasis (e.g., "Despite rain, wind, and fatigue, the runners crossed the finish line.").'},
      {term: 'Loose (Cumulative) Sentence', meaning: 'A natural sentence placing the main clause FIRST, followed by trailing modifiers (e.g., "She smiled warmly, relieved to see her mother waiting outside.").'},
      {term: 'Dangling Modifier', meaning: 'A fronted participial phrase lacking a logical matching subject directly after the comma (e.g., ✗ "Walking down the road, the mango tree fell" — trees don’t walk!).'},
    ],
    formulas: [
      {label: 'Parallelism Balance Law', expression: 'A, B, and C MUST share identical form: [V-ing, V-ing, V-ing]  OR  [to-V, to-V, to-V]  OR  [Noun, Noun, Noun]', notes: 'Applies to "both...and", "not only...but also", "either...or"!'},
      {label: 'Dangling Modifier Check', expression: 'Fronted [-ing / -ed phrase], [SUBJECT directly after comma must DO that action!]', notes: '✓ "Walking home, I saw a mango tree."  ✗ "Walking home, a tree fell."'},
    ],
    sections: [
      {
        heading: 'Six Fresh Sentence Openings (Stop Starting Every Line with "The / He / I"!)',
        paragraphs: [
          'Rotate these six natural openings across every essay paragraph to lift Expression marks dramatically:',
        ],
        bullets: [
          '1. Standard Subject: "Solar power lowers electricity bills sharply."',
          '2. Adverb / Prepositional opener: "Across coastal towns, fishermen rely on dawn tides."',
          '3. Participial opener (-ing / -ed): "Exhausted by the climb, we rested beneath a baobab." (Check dangling subject!)',
          '4. Subordinate clause opener: "Although fees rose, attendance remained steady."',
          '5. Infinitive purpose opener: "To curb malaria, communities must clear stagnant drains."',
          '6. Dramatic short simple sentence (after long lines!): "Silence fell."',
        ],
      },
      {
        heading: 'Parallelism & Fixing Dangling/Misplaced Modifiers',
        paragraphs: [
          'Faulty parallelism and dangling modifiers quietly ruin sophisticated drafts—and appear constantly in JAMB and WAEC error-spotting questions:',
        ],
        bullets: [
          '✗ Faulty parallel: "Her hobbies are reading novels, baking cakes, and to jog." → ✓ "reading novels, baking cakes, and jogging."',
          '✗ Correlative mismatch: "He is not only smart but also works hard." → ✓ "He is not only smart but also hardworking."',
          '✗ Dangling modifier: "Opening the window, a cool breeze hit my face." → ✓ "Opening the window, I felt a cool breeze hit my face."',
        ],
      },
    ],
    typesList: [
      {name: 'Loose Sentence', description: 'Main idea leads; modifiers trail smoothly.', example: 'The bus arrived, honking loudly through thick rain.'},
      {name: 'Periodic Sentence', description: 'Holds back main point until end for climax.', example: 'After weeks of drought and anxious prayer, the rain finally came.'},
      {name: 'Balanced / Parallel Sentence', description: 'Symmetrical grammatical phrasing for rhythm.', example: 'Ask not what school gives you, but what you build in school.'},
    ],
    characteristics: [
      'A short 3–6 word sentence hits with maximum drama right after two longer 20-word sentences.',
      'Whatever stands after "not only" must mirror the exact part of speech after "but also".',
    ],
    advantages: [
      'Varied sentence openings and flawless parallelism transform competent prose into prize-winning writing.',
    ],
    disadvantages: [
      'Overlong 50-word rambling sentences bury clarity, while dangling participles introduce hilarious unintended meanings.',
    ],
    table: {
      title: 'Upgrading Choppy Prose with Sentence Variety',
      headers: ['Problem', '✗ Faulty / Flat Draft', '✓ Polished Upgrade'],
      rows: [
        ['Choppy repetition', 'He entered. He sat down. He opened his notes.', 'Entering quietly, he sat down and opened his notes.'],
        ['Faulty parallelism', 'Success requires focus, discipline, and working hard.', 'Success requires focus, discipline, and hard work.'],
        ['Dangling modifier', 'Driving fast, the pothole broke the tyre.', 'Driving fast, the motorist hit a pothole that burst the tyre.'],
        ['Correlative mismatch', 'Either you study hard or failing is certain.', 'Either you study hard or you will fail.'],
      ],
    },
    diagram: {
      title: 'Rhythmic Sentence-Length Wave',
      ascii:
        '  [====== Long Complex Sentence (22 words) ======]\n' +
        '  [=== Medium Compound (13 words) ===]\n' +
        '  [= Punch! (4 words) =]\n' +
        '  [===== Periodic Climactic Sentence (18 words) =====]',
      description: 'Alternating long, medium, and short sentences creates natural cadence and keeps reader attention engaged.',
    },
    workedExamples: [
      {
        problem: 'Fix BOTH errors: "Rushing to catch the ferry, the suitcase burst open, scattering shirts, shoes, and to drop toothpaste."',
        steps: [
          'Dangling modifier: "the suitcase" was NOT rushing → make "I" the subject right after the comma.',
          'Parallelism: match "shirts, shoes, and toothpaste" (all nouns!).',
        ],
        answer: '"Rushing to catch the ferry, I tripped as my suitcase burst open, scattering shirts, shoes, and toothpaste."',
      },
      {
        problem: 'Rewrite as a dramatic periodic sentence: "The electricity finally returned after three scorching sleepless nights and two spoiled freezers."',
        steps: [
          'Move trailing prepositional/time modifier to the front.',
          'Hold main clause ("electricity finally returned") until the very end.',
        ],
        answer: '"After three scorching sleepless nights and two spoiled freezers, electricity finally returned."',
      },
    ],
    keyPoints: [
      'Rotate sentence openings: subject, adverbial, participial, subordinate, infinitive, and crisp short punch.',
      'Maintain strict parallelism in lists and paired correlatives (not only...but also, either...or).',
      'Always verify the noun right after a fronted participial phrase actually performs the action!',
      'Alternate loose and periodic sentences for strong rhythmic variety.',
    ],
    topicSummary:
      'Effective writing replaces choppy, monotonous openings with deliberate syntactic variety: loose and periodic sentences, participial and prepositional openers, flawless parallel structures, and dangling-modifier checks.',
    practiceQuestions: [
      {question: '1. Fix faulty parallelism: "The prefect promised to restore order, stop bullying, and keeping the compound clean."', answer: '"The prefect promised to restore order, stop bullying, and keep the compound clean."'},
      {question: '2. Fix the dangling modifier: "Hoping to impress the judges, the speech was memorized carefully."', answer: '"Hoping to impress the judges, the student memorized the speech carefully."'},
      {question: '3. Identify loose vs periodic: "With trembling hands and a pounding heart, she opened the envelope."', answer: 'Periodic sentence (main clause arrives at the end).'},
      {question: '4. Correct: "Not only he bought a laptop but also a printer."', answer: '"He bought not only a laptop but also a printer." (Both legs introduce noun phrases.)'},
      {question: '5. Combine smoothly into one varied sentence: "The bell rang. Everyone stood up. Everyone sang the anthem proudly."', answer: '"When the bell rang, everyone stood up and sang the anthem proudly."'},
      {question: '6. Name two dramatic effects achieved by placing a 3-word sentence right after two long sentences.', answer: 'Creates sudden emphasis/impact, breaks monotony, and speeds up tension or climax.'},
    ],
  },
];
