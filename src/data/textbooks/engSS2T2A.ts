import type {LessonTopic} from '../../types';

export const ENG_SS2_T2A_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-eng-2',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'english',
    order: 9,
    title: 'Active & Passive Voice and Direct/Indirect Speech',
    summary:
      'Advanced SS2 transformations: continuous/perfect/modal/infinitive passives, avoiding double passives, reporting exclamations, advice, offers, and multi-sentence passages seamlessly without awkward repetition.',
    readMinutes: 20,
    notes: [],
    introduction:
      'In SS1 you mastered basic passive and reported-speech shifts; in SS2 exams raise the bar with nested passives ("is believed to have been stolen"), passive infinitives ("needs to be repaired"), and rich reporting verbs ("reminded", "warned", "urged", "denied", "admitted", "promised") that eliminate monotonous "he said... he said... she said..." chains.',
    definitions: [
      {term: 'Reporting Verb Pattern', meaning: 'The specific grammatical structure required by a reporting verb—some take "to-infinitive" (promise/agree/offer), some take "-ing" (deny/admit/suggest), others take "object + to-infinitive" (warn/remind/advise).'},
      {term: 'Impersonal Passive', meaning: 'Formal academic framing using "It is believed/reported/said that..." or "X is said to..." to cite general opinion objectively.'},
      {term: 'Passive Infinitive', meaning: 'The structure "to be + V₃" (or "to have been + V₃") used after verbs like want, need, expect, hope (e.g., "The form needs to be signed").'},
      {term: 'Reported Exclamation', meaning: 'Converting emotional quotes ("What a brilliant goal!") into calm descriptive clauses ("He exclaimed that it was a brilliant goal").'},
      {term: 'Double-Passive Error', meaning: 'Clumsily putting two passive verbs where one suffices or attaching a passive infinitive illogically to an intransitive verb.'},
    ],
    formulas: [
      {label: 'Reporting Verb + Gerund (-ing)', expression: 'admit / deny / suggest / apologize for / insist on  +  VERB-ing', notes: '✓ "She suggested leaving early."  ✗ "She suggested me to leave early!"'},
      {label: 'Reporting Verb + Object + to-V₁', expression: 'tell / order / warn / urge / remind / advise + OBJECT + (not) to + V₁', notes: '✓ "He warned us not to swim there."'},
      {label: 'Impersonal Academic Passive', expression: 'Active: "People say he is honest."  →  "It is said that he is honest." / "He is said to be honest."', notes: 'Very natural in news reports and expository essays!'},
    ],
    sections: [
      {
        heading: 'Upgrading Bland "Said" to Precise Reporting Verbs',
        paragraphs: [
          'Using varied reporting verbs condenses a speaker’s entire attitude into one sharp verb—just remember each verb’s exact structural pattern!',
        ],
        bullets: [
          '✗ "He denied to steal the watch." → ✓ "He denied stealing the watch." (deny + -ing!)',
          '✗ "She suggested us to buy new chairs." → ✓ "She suggested buying new chairs." OR "She suggested that we buy new chairs."',
          '✓ "I will pay tomorrow." → "He promised to pay the next day." (promise + to-infinitive!)',
          '✓ "Don’t forget your ID card!" → "She reminded me to bring my ID card."',
          '✓ "What a breathtaking sunset!" → "They exclaimed with admiration that the sunset was breathtaking."',
        ],
      },
      {
        heading: 'Advanced Passives: Perfect Continuous, Modals & Causatives',
        paragraphs: [
          'Handle complex multi-word verb phrases cleanly by keeping EVERY auxiliary intact before dropping in "BE + V₃":',
        ],
        bullets: [
          'Modal perfect: "They should have painted the hall." → "The hall should have been painted."',
          'Passive infinitive: "Someone must fix the leaking pipe." → "The leaking pipe needs to be fixed."',
          'Causative passive ("have/get something done"): ✓ "I had my phone repaired yesterday." (Someone else repaired it for me!)',
          'Notice naturalness: "My hair was cut" vs "I had my hair cut" (causative shows you arranged the service!).',
        ],
      },
    ],
    typesList: [
      {name: 'Gerund Reporting Verbs', description: 'Followed by -ing (or that-clause).', example: 'He admitted breaking the vase.'},
      {name: 'Infinitive Reporting Verbs', description: 'Promise, agree, refuse, threaten, offer + to + V₁.', example: 'She offered to carry the box.'},
      {name: 'Causative Passive', description: 'Subject + have/get + Object + V₃.', example: 'We got the roof thatched.'},
      {name: 'Impersonal Passive', description: 'It is alleged/rumoured/believed that...', example: 'He is believed to be innocent.'},
    ],
    characteristics: [
      'Never use "suggest + object + to-infinitive" (one of the commonest errors in West African English!).',
      'Always drop exclamation marks and question marks inside indirect speech.',
    ],
    advantages: [
      'Exact reporting verbs cut wordiness and lift essay Expression sharply; impersonal passives establish neutral authority.',
    ],
    disadvantages: [
      'Pairing the wrong pattern ("denied to go", "suggested me to stay") instantly triggers grammar penalties.',
    ],
    table: {
      title: 'Reporting Verb Structural Pattern Matrix',
      headers: ['Pattern', 'Key Verbs', '✓ Correct Indirect Form'],
      rows: [
        ['Verb + to + V₁', 'promise, refuse, agree, threaten, offer', 'She refused to sign the form.'],
        ['Verb + Obj + to + V₁', 'warn, remind, advise, urge, beg, invite', 'He advised me to save early.'],
        ['Verb + V-ing', 'deny, admit, suggest, recommend, regret', 'They denied seeing the intruder.'],
        ['Verb + prep + V-ing', 'apologize for, accuse (obj) of, insist on', 'He apologized for arriving late.'],
      ],
    },
    diagram: {
      title: 'Perfect Modal Passive Stack',
      ascii:
        '  ACTIVE :  [She]  [could have written]   [the report]\n' +
        '  PASSIVE:  [The report]  [could have BEEN written]  [by her]\n' +
        '                           keep modal + have  + BEEN + V₃',
      description: 'Inserts "been" right before V₃ while preserving the complete modal-perfect auxiliary chain.',
    },
    workedExamples: [
      {
        problem: 'Convert into crisp indirect speech WITHOUT using "said": "I am truly sorry I spilled ink on your map," Tobi told Ada.',
        steps: [
          'Identify speech act: apology.',
          'Use pattern "apologize (to someone) for + -ing".',
        ],
        answer: '"Tobi apologized to Ada for spilling ink on her map."',
      },
      {
        problem: 'Transform into impersonal passive: "Historians believe that the ancient city traded gold across the Sahara."',
        steps: [
          'Option 1 (dummy It): "It is believed that..."',
          'Option 2 (raised subject + perfect infinitive): "The ancient city is believed to have traded..."',
        ],
        answer: '"It is believed that the ancient city traded gold across the Sahara." (Or: "The ancient city is believed to have traded gold across the Sahara.")',
      },
    ],
    keyPoints: [
      'Never write "suggest someone to do something"; use "suggest doing" or "suggest that someone do".',
      'Memorize gerund reporters (deny, admit, suggest) vs infinitive reporters (refuse, promise, offer).',
      'Keep full auxiliary stacks intact in modal-perfect passives ("should have been repaired").',
      'Use causative "have/get + object + V₃" for services arranged professionally.',
    ],
    topicSummary:
      'Advanced passive and indirect-speech control moves beyond mechanical tense flips into exact reporting-verb patterns (admit/deny/suggest + -ing, advise/remind + object + to-V₁), impersonal academic passives, modal-perfect passives, and causative "have something done" structures.',
    practiceQuestions: [
      {question: '1. Correct: "He suggested me to take the night bus."', answer: '"He suggested taking the night bus." (Or: "He suggested that I take the night bus.")'},
      {question: '2. Report using ONE strong verb: "I definitely did not break your glasses," said Bola.', answer: '"Bola denied breaking my glasses."'},
      {question: '3. Change to passive: "They ought to have informed the parents earlier."', answer: '"The parents ought to have been informed earlier."'},
      {question: '4. Rewrite using causative "have": "A mechanic serviced my father’s car yesterday."', answer: '"My father had his car serviced yesterday."'},
      {question: '5. Report: "Hurrah! We won the championship!" the players shouted.', answer: '"The players shouted joyfully that they had won the championship."'},
      {question: '6. Rewrite as impersonal passive: "People allege that the contractor fled the town."', answer: '"It is alleged that the contractor fled the town." / "The contractor is alleged to have fled the town."'},
    ],
  },
  {
    id: 'ss2-english-t2-s1',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'english',
    order: 10,
    title: 'Debate & Argumentative Essay Mastery',
    summary:
      'Winning WAEC Paper 2 debates and argumentative essays: exact vocative debate greeting, taking ONE firm stand (no fence-sitting!), logical proofs, anticipating and refuting counter-arguments, rhetorical devices, and closing.',
    readMinutes: 21,
    notes: [],
    introduction:
      'Debates let your voice command the room—convincing judges, panel members, and a lively audience why your stand defeats the opponent’s! Yet thousands of SS2 students lose marks by sitting on the fence ("both sides are good") or writing a debate without proper vocative greetings ("Good day, Mr. Chairman, Panel of Judges..."). This chapter gives you the winning structure, rebuttal formula, and persuasive rhetoric.',
    definitions: [
      {term: 'Argumentative Essay / Debate', meaning: 'A persuasive composition defending ONE clear stance on a controversial motion using logic, evidence, rhetorical devices, and rebuttals.'},
      {term: 'Motion', meaning: 'The formal controversial statement being debated (e.g., "Boarding school is better than day school").'},
      {term: 'Proposing vs Opposing', meaning: 'Proposing supports the motion; opposing argues against the motion.'},
      {term: 'Vocatives (Debate Greeting)', meaning: 'Formal spoken salute addressing everyone present in descending hierarchy: Chairman, Judges, Timekeeper, Co-debaters, Ladies and Gentlemen.'},
      {term: 'Rebuttal (Refutation)', meaning: 'Briefly stating the opponent’s strongest argument and systematically disproving or weakening it with stronger logic or evidence.'},
      {term: 'Fence-Sitting', meaning: 'Fatal debating error of failing to take ONE unambiguous side (arguing equally for and against the motion).'},
    ],
    formulas: [
      {label: 'WAEC Debate Vocative Formula', expression: 'Good day, Mr. Chairman, Panel of Judges, Accurate Timekeeper, Co-debaters, Distinguished Ladies and Gentlemen.', notes: 'State clearly in sentence 2 whether you PROPOSE or OPPOSE the motion!'},
      {label: 'Rebuttal 3-Step Formula', expression: 'Acknowledge ("Opponents claim...") → Expose Flaw ("However, this overlooks...") → Counter-Proof ("In reality...")', notes: 'Earns major persuasive marks over ignoring the other side!'},
    ],
    sections: [
      {
        heading: 'Ironclad Rules That Win Debates & Argumentative Essays',
        paragraphs: [
          'Always pick the side you can PROVE best—even if it differs from your private preference! Never split paragraphs 50/50 between for and against.',
        ],
        bullets: [
          '1. Take ONE bold clear stand right in Paragraph 1 ("I stand firmly to oppose the motion that...").',
          '2. Support every paragraph with REAL logic/evidence—not emotional shouting or insults ("My foolish opponent...").',
          '3. Devote Paragraph 4 specifically to knocking down the opponent’s single strongest point (rebuttal!).',
          '4. Use rhetorical persuasion: rule of three ("discipline, focus, and brotherhood"), rhetorical questions ("Would any wise builder ignore the foundation?"), and vivid contrast.',
          '5. Remember: A Debate uses spoken vocatives + "Thank you." at the end; a pure Argumentative Essay drops vocatives and writes directly to readers.',
        ],
      },
      {
        heading: 'Model Debate Opening + Rebuttal Paragraph',
        paragraphs: [
          'Motion: "Technology Has Done More Harm Than Good to Students." (OPPOSING)\n     Good day, Mr. Chairman, Panel of Judges, Accurate Timekeeper, Co-debaters, Ladies and Gentlemen. I stand firmly before you this morning to oppose the motion that technology has done more harm than good to students.\n     My worthy opponents may argue passionately that smartphones distract teenagers with games and social media. While no one denies that misuse exists, blaming technology itself is like blaming fire because someone burned a meal. Distraction reflects poor self-discipline, not defective tools. Properly guided, that exact same phone places world-class textbooks, laboratory simulations, and recorded lessons right inside a rural student’s palm—bridging gaps that physical libraries alone could never close.\n     With these compelling points, I urge you to agree that technology remains education’s greatest ally. Thank you.',
        ],
      },
    ],
    typesList: [
      {name: 'Spoken Debate Script', description: 'Includes formal vocatives, audience engagement, and "Thank you."', example: 'Address Panel of Judges & Co-debaters.'},
      {name: 'Written Argumentative Essay', description: 'Formal academic persuasion without spoken greetings.', example: 'No "Mr. Chairman" unless prompt specifies debate/speech!'},
    ],
    characteristics: [
      'Firm single stand from first paragraph to final sentence—ZERO fence-sitting.',
      'Polite respect toward opponents ("my worthy co-debater") paired with firm intellectual demolition of their ideas.',
      'Varies sentence lengths: crisp punchy closing lines after rich analytical explanations.',
    ],
    advantages: [
      'Rhetorical flair, strong vocatives, and sharp rebuttals frequently score top marks in WAEC Paper 2.',
    ],
    disadvantages: [
      'Personal insults, weak "both sides have pros and cons" hedging, or missing vocatives cost immediate marks.',
    ],
    table: {
      title: 'Debate Speech vs Written Argumentative Essay',
      headers: ['Feature', 'Debate Script', 'Argumentative Essay'],
      rows: [
        ['Vocative Greeting', 'Mandatory (Chairman, Judges...)', 'Omitted (use essay title/intro)'],
        ['Spoken Pronouns ("I/you")', 'Natural & effective', 'Keep measured / formal'],
        ['Rebuttal Paragraph', 'Essential ("My opponents argue...")', 'Strongly recommended ("Critics claim...")'],
        ['Ending', 'Summary + appeal + "Thank you."', 'Restated thesis + lasting closing thought'],
        ['Stand Taken', 'ONE clear side only', 'ONE clear side only'],
      ],
    },
    diagram: {
      title: '5-Block Winning Debate Structure',
      ascii:
        '  1. VOCATIVES + STAND  : Greet hierarchy + propose/oppose clearly\n' +
        '  2. ARGUMENT 1         : Strongest logical proof + real example\n' +
        '  3. ARGUMENT 2         : Second distinct proof + evidence\n' +
        '  4. REBUTTAL           : Address opponent’s best point & refute it!\n' +
        '  5. CLIMAX + THANK YOU : Recap + rhetorical punch + "Thank you."',
      description: 'Logical architecture moving smoothly from audience respect to decisive rebuttal and memorable close.',
    },
    workedExamples: [
      {
        problem: 'Spot the fatal weakness in this debate intro: "Technology has many benefits like research and also many harms like cheating. Therefore, we should be careful."',
        steps: [
          'It argues BOTH sides equally (fence-sitting!) and never states propose/oppose.',
          'Missing vocatives if written as a debate.',
        ],
        answer: 'Choose ONE unmistakable side ("I strongly oppose the motion..."), open with formal vocatives, and reserve any mention of the other side strictly for a rebuttal paragraph.',
      },
      {
        problem: 'Write a 2-sentence rebuttal attacking the claim: "Boarding school separates children from loving parents."',
        steps: [
          'Acknowledge fairly, then reframe separation as healthy independence under structured mentorship.',
        ],
        answer: '"Admittedly, boarders live away from home during term time. However, temporary separation builds resilience, time management, and teamwork under trained housemasters while holidays deepen family appreciation."',
      },
    ],
    keyPoints: [
      'Take ONE decisive stand—never sit on the fence in a debate or argumentative essay.',
      'Begin debates with exact vocative hierarchy and state immediately whether you propose or oppose.',
      'Refute your opponent’s strongest point politely with logic, analogies, and real examples.',
      'End debates with a crisp summary appeal and "Thank you."',
    ],
    topicSummary:
      'Debates and argumentative essays persuade through a single uncompromising stance, structured logical evidence, polite yet sharp rebuttals, and rhetorical power. Debates add formal vocatives and spoken closing cues; pure argumentative essays keep crisp formal academic tone.',
    practiceQuestions: [
      {question: '1. Write out the standard WAEC vocative opening line for an inter-school debate.', answer: '"Good day, Mr. Chairman, Panel of Judges, Accurate Timekeeper, Co-debaters, Ladies and Gentlemen."'},
      {question: '2. Why is "fence-sitting" heavily penalized in argumentative writing?', answer: 'Because the prompt demands convincing persuasion defending ONE stance; praising both sides equally undermines your thesis and purpose.'},
      {question: '3. Name three persuasive rhetorical devices suitable for debates.', answer: 'Rhetorical questions, rule of three (tricolon), vivid analogies/metaphors, repetition for emphasis (anaphora), contrast/antithesis.'},
      {question: '4. Correct the tone: "My ignorant opponent talks complete rubbish about farming!"', answer: '"With due respect, my worthy opponent overlooks the vital economic contribution of modernized farming."'},
      {question: '5. State the three steps of a strong rebuttal paragraph.', answer: 'Acknowledge opponent’s claim → Expose its flaw/limitation → Supply stronger counter-evidence.'},
      {question: '6. Should you write "Good day, Mr. Chairman" for the prompt: "Write an essay arguing that sports are vital in schools"?', answer: 'No—it asks for an argumentative *essay*, not a spoken debate or speech.'},
    ],
  },
  {
    id: 'ss2-english-t2-s2',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'english',
    order: 11,
    title: 'Speech Writing for Formal Occasions',
    summary:
      'Writing speeches for Prize-Giving Days, Send-Offs, Welcome Ceremonies, and Symposia: tailoring protocol salutations to the specific occasion, warm dignified tone, transitions, audience cues, and a model farewell speech.',
    readMinutes: 20,
    notes: [],
    introduction:
      'Every major school and community milestone calls for a memorable speech—welcoming a new principal, bidding farewell to a beloved teacher, or addressing graduating seniors on Prize-Giving Day! Unlike a debate (no judges, no timekeeper, no opposing side!), a ceremonial speech honors protocol hierarchy, reflects on shared achievements, speaks directly to the room, and leaves listeners inspired.',
    definitions: [
      {term: 'Ceremonial Speech', meaning: 'A formal spoken address delivered at a specific public event (send-off, prize-giving, welcome, launch, graduation) matching the occasion’s mood.'},
      {term: 'Protocol Hierarchy', meaning: 'Ordering guests from highest rank to general audience inside the opening greeting (e.g., Guest of Honour, Principal, Staff, Parents, Fellow Students).'},
      {term: 'Audience Engagement Cue', meaning: 'Brief verbal links reminding listeners this is spoken aloud ("As we gather here today...", "Allow me to share...", "Please join me in thanking...").'},
      {term: 'Toast / Tribute', meaning: 'Heartfelt section inside a send-off or anniversary speech praising a person’s concrete character, mentorship, and legacy.'},
      {term: 'Peroration', meaning: 'The elevated, memorable concluding paragraph leaving the audience with a unifying wish or inspiring takeaway.'},
    ],
    formulas: [
      {label: 'Ceremonial Speech Greeting Order', expression: 'Guest of Honour / Chairman → Principal → Teachers/Staff → Parents & Guests → Fellow Students, Ladies and Gentlemen', notes: 'NO "Panel of Judges" or "Timekeeper" unless it is a debate!'},
      {label: 'Speech Ending Rule', expression: 'Inspiring Wish / Tribute  →  "Long live [School/Club]!" (optional)  →  "Thank you for listening."', notes: 'Sign your full name + title underneath ONLY if requested as a manuscript.'},
    ],
    sections: [
      {
        heading: 'Matching Tone & Protocol to Each Occasion',
        paragraphs: [
          'Always read the exact event in the prompt! Using debate greetings ("Accurate Timekeeper!") at a teacher’s retirement send-off signals careless copy-pasting and forfeits format marks.',
        ],
        bullets: [
          'Welcome speech (new principal / guests): optimistic, hospitable, brief highlights of school pride and hopes ahead.',
          'Send-off / Farewell speech: warm, grateful, concrete anecdotes of service, best wishes for next chapter.',
          'Prize-Giving / Valedictory speech: proud, reflective, encourages hard work and thanks parents/teachers.',
          'Keynote / Awareness talk (e.g., drug abuse, hygiene): serious, informative, clear actionable steps.',
        ],
      },
      {
        heading: 'Model Send-Off Speech Excerpt (Retiring Vice-Principal)',
        paragraphs: [
          '     The Chairman, Board of Governors, our esteemed Principal, distinguished invited guests, dedicated members of staff, loving parents, fellow students, ladies and gentlemen.\n     We gather in this hall today with mixed emotions—grateful for thirty remarkable years of service, yet quietly sad to watch a pillar of our school take his final bow. As Senior Prefect, I am deeply honoured to speak on behalf of every student whose life Mr. Ibrahim shaped.\n     For decades, Mr. Ibrahim arrived at the school gate before dawn, greeting trembling JSS1 newcomers with a reassuring smile and firm handshake. Many of us still recall how he sacrificed Saturday mornings to coach struggling Mathematics students without charging a single kobo. Under his steady watch, our library expanded, inter-house sports thrived, and discipline became pride rather than fear.\n     Sir, as you step into well-earned retirement, carry with you the gratitude of thousands of engineers, nurses, teachers, and tradespeople who once sat in your classroom. We pray for radiant health, joy with your family, and peaceful years ahead. Please, everyone, rise and give Mr. Ibrahim a heartfelt round of applause! Thank you very much for listening.',
        ],
      },
    ],
    typesList: [
      {name: 'Welcome Address', description: 'Warmly receives visitors or newly posted leaders.', example: 'Welcoming a new principal.'},
      {name: 'Send-Off / Farewell Speech', description: 'Celebrates achievements and wishes departing honouree well.', example: 'Retiring teacher or graduating SS3.'},
      {name: 'Informative Talk / Lecture', description: 'Educates an audience on a civic/health topic.', example: 'Youth Club talk on digital safety.'},
    ],
    characteristics: [
      'Uses first-person plural ("we", "our school", "together") to build warmth and shared belonging.',
      'Balances respectful formal grammar with natural speakable sentence rhythm (no 60-word tongue-twisters!).',
      'Names specific shared memories or achievements instead of hollow praise ("He is a very good man").',
    ],
    advantages: [
      'Clear occasion-matched protocol and heartfelt concrete tribute details score strongly across Content, Organization, and Expression.',
    ],
    disadvantages: [
      'Accidentally dropping in "Panel of Judges" or writing dry impersonal essay paragraphs ruins the spoken speech register.',
    ],
    table: {
      title: 'Debate Script vs Ceremonial Speech',
      headers: ['Element', 'Debate Script', 'Ceremonial Speech'],
      rows: [
        ['Protocol Greeting', 'Includes Judges, Timekeeper, Co-debaters', 'Ranks real guests (Principal, Parents, Students)'],
        ['Core Purpose', 'Prove ONE side right & refute opponents', 'Celebrate, welcome, inform, or bid farewell'],
        ['Conflict / Rebuttal?', 'YES (essential)', 'NO (harmonious, unifying)'],
        ['Audience Links', '"My opponents falsely claim..."', '"Allow me to remind you..." / "Join me in thanking..."'],
      ],
    },
    diagram: {
      title: 'Four-Part Ceremonial Speech Arc',
      ascii:
        '  [1. PROTOCOL SALUTATION]  -->  [2. OCCASION & HONOUR]\n' +
        '                                          |\n' +
        '  [4. WISH + THANK YOU!]    <--  [3. SPECIFIC TRIBUTES / ACHIEVEMENTS]',
      description: 'Logical spoken progression moving gracefully from formal protocol to shared celebration and closing wish.',
    },
    workedExamples: [
      {
        problem: 'Fix the protocol error inside a Prize-Giving Day speech greeting: "Good morning accurate timekeeper, co-debaters, Principal, and fellow students."',
        steps: [
          'Delete debate-only roles ("accurate timekeeper", "co-debaters").',
          'Order real dignitaries politely from highest guest down to peers.',
        ],
        answer: '"The Guest of Honour, the Chairman, our respected Principal, members of staff, proud parents, fellow students, ladies and gentlemen."',
      },
      {
        problem: 'Turn vague praise ("Mrs. Eze was a nice teacher") into concrete speech tribute.',
        steps: [
          'Show one memorable habit, sacrifice, or measurable student outcome.',
        ],
        answer: '"Whether staying late to explain tough Chemistry equations or checking warmly on absent boarders, Mrs. Eze turned fear of science into genuine curiosity."',
      },
    ],
    keyPoints: [
      'Match protocol strictly to the occasion—NEVER paste "Timekeeper / Panel of Judges" into a send-off or welcome speech.',
      'Use warm inclusive pronouns ("we", "our", "together") and natural spoken cues.',
      'Cite concrete shared achievements instead of empty adjectives.',
      'Close with a gracious wish/call to applause and "Thank you for listening."',
    ],
    topicSummary:
      'Formal ceremonial speeches honour specific milestones through accurate protocol hierarchy, warm spoken rhythm, concrete tributes or key facts, inclusive audience language, and an inspiring closing wish—clearly distinct from combative debate scripts.',
    practiceQuestions: [
      {question: '1. State the exact difference in opening greeting between a debate and a Principal’s welcome speech.', answer: 'Debates address Judges, Timekeeper, and Co-debaters; a welcome speech ranks dignitaries present (Chairman, Principal, Staff, Parents, Students, Ladies and Gentlemen).'},
      {question: '2. Why should sentences in a speech be slightly shorter and rhythmically clearer than in a dense research essay?', answer: 'Because listeners hear a speech only once aloud without rewinding; crisp rhythm aids clarity and emotional impact.'},
      {question: '3. Give two spoken transition phrases suited for a farewell speech.', answer: '"Allow me to recall...", "Please join me in appreciating...", "As you embark on this new chapter..."'},
      {question: '4. What is a "peroration"?', answer: 'The elevated, memorable concluding paragraph leaving listeners inspired.'},
      {question: '5. Spot the tone mismatch in a retirement tribute: "Good riddance, Sir, finally you can sleep all day!"', answer: 'Disrespectful sarcasm ruins formal tribute tone; express heartfelt gratitude and wishes for restful health.'},
      {question: '6. Write a one-sentence title for a speech delivered on World Environment Day to SS2 students.', answer: '"GUARDIANS OF TOMORROW: A SPEECH ON SCHOOLYARD RECYCLING AND TREE PLANTING."'},
    ],
  },
  {
    id: 'ss2-english-t2-s3',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'english',
    order: 12,
    title: 'Idiomatic Expressions & Collocations',
    summary:
      'High-frequency WAEC Paper 1 idioms with real meanings and usage (zero literal guesses!), fixed word collocations (make vs do, commit vs perform, heavy rain vs strong tea), and avoiding twisted mixed idioms.',
    readMinutes: 19,
    notes: [],
    introduction:
      'When someone says "she spilled the beans", nobody is sweeping legumes off the kitchen floor—she revealed a secret! English idioms carry whole hidden meanings that CANNOT be guessed word by word. Equally important are collocations—natural word partnerships ("make a mistake", NEVER "do a mistake"; "heavy rain", NEVER "big rain"). Both appear relentlessly in WAEC Paper 1 and JAMB Lexis.',
    definitions: [
      {term: 'Idiom', meaning: 'A fixed multi-word expression whose figurative meaning differs completely from the literal meanings of its individual words (e.g., "bite the bullet" = face hardship bravely).'},
      {term: 'Collocation', meaning: 'Two or more words that naturally and habitually pair together in fluent English (e.g., "make progress", "commit a crime", "take an exam").'},
      {term: 'Fixed Word Order', meaning: 'Rule forbidding alteration of exact words inside idioms (e.g., "raining cats and dogs", NOT "raining dogs and cats").'},
      {term: 'Mixed Idiom (Malapropism)', meaning: 'Error created by colliding two idioms or substituting a wrong word inside an idiom (e.g., "burn the midnight lamp" instead of "burn the midnight oil").'},
      {term: 'Proverb vs Idiom', meaning: 'A proverb is a full standalone wisdom sentence ("Stitch in time saves nine"); an idiom is a phrase fitting inside a sentence ("at the eleventh hour").'},
    ],
    formulas: [
      {label: 'Classic MAKE vs DO Split', expression: 'MAKE = create/produce/decide (make a mistake, make progress, make an effort, make noise)  |  DO = perform task (do homework, do business, do your best, do research)', notes: 'Top Paper 1 collocation trap!'},
      {label: 'Idiom Context Elimination', expression: 'Reject any literal-word option in WAEC MCQs — pick the figurative meaning matching sentence mood!', notes: 'e.g., "cold feet" never means icy toes!'},
    ],
    sections: [
      {
        heading: '20 Essential WAEC Idioms Worth Knowing Cold',
        paragraphs: [
          'Notice how exams always test figurative sense in realistic context sentences—learn meaning AND a vivid anchor phrase:',
        ],
        bullets: [
          'at the eleventh hour = at the very last possible moment.',
          'a blessing in disguise = something seeming bad at first that turns out beneficial.',
          'burn the midnight oil = study or work late into the night.',
          'break the ice = relieve awkward silence at a first meeting.',
          'bury the hatchet = end a quarrel and make peace.',
          'call a spade a spade = speak bluntly and honestly without sugar-coating.',
          'catch someone red-handed = catch in the exact act of wrongdoing.',
          'get cold feet = suddenly lose courage before doing something risky.',
          'hit the nail on the head = identify the exact truth or cause precisely.',
          'leave no stone unturned = try every possible means.',
          'let the cat out of the bag = reveal a secret accidentally.',
          'once in a blue moon = very rarely.',
          'put all eggs in one basket = risk everything on a single plan.',
          'throw in the towel = give up / admit defeat.',
          'turn a deaf ear = deliberately refuse to listen.',
          'under the weather = feeling slightly ill.',
        ],
      },
      {
        heading: 'Natural Collocations vs Unnatural Translations',
        paragraphs: [
          'Compare common unnatural phrases against smooth Standard English collocations:',
        ],
        bullets: [
          '✗ "commit a mistake" / "do a mistake" → ✓ "make a mistake" ("commit" pairs with crime, sin, suicide, fraud!).',
          '✗ "strong rain" / "big rain" → ✓ "heavy rain" (but "strong wind" and "strong tea"!).',
          '✗ "fast meal" → ✓ "quick meal" (but "fast food" and "fast car"!).',
          '✗ "take a photograph" (✓) vs "snap a picture" (informal); "sit for / take an exam" (✓) vs "write an exam" (West African usage — standard in WAEC too!).',
          '✗ "give me a chance to burn the midnight lamp" → ✓ "burn the midnight oil".',
        ],
      },
    ],
    typesList: [
      {name: 'Action / Conflict Idioms', description: 'Describe courage, surrender, peace, or effort.', example: 'bite the bullet, bury the hatchet, throw in the towel.'},
      {name: 'Time & Frequency Idioms', description: 'Describe timing or rarity.', example: 'at the eleventh hour, once in a blue moon.'},
      {name: 'Verb–Noun Collocations', description: 'Fixed everyday pairings.', example: 'make progress, do justice, pay attention, keep a promise.'},
      {name: 'Adjective–Noun Collocations', description: 'Natural descriptive pairs.', example: 'heavy traffic, bitterly cold, sheer luck, keen interest.'},
    ],
    characteristics: [
      'Never alter singular/plural or swap nouns inside idioms ("let the cats out" or "at the twelfth hour" sounds wrong!).',
      'Use idioms sparingly (1–2 natural ones per essay)—stuffing 10 idioms into one paragraph sounds forced and unnatural.',
    ],
    advantages: [
      'Accurate idioms and collocations make writing sound genuinely fluent and win quick marks in Paper 1 MCQs.',
    ],
    disadvantages: [
      'Literal guesses and twisted idioms ("make a crime", "put your legs on the ground") sound clumsy and lose marks.',
    ],
    table: {
      title: 'Quick Collocation Contrast Chart',
      headers: ['✗ Unnatural / Wrong', '✓ Natural English Collocation', 'Memory Tip'],
      rows: [
        ['do a mistake / promise', 'make a mistake / keep a promise', 'MAKE creates; KEEP maintains'],
        ['make homework / research', 'do homework / do research', 'DO performs tasks'],
        ['big traffic / strong rain', 'heavy traffic / heavy rain', 'Traffic & rain = "heavy"'],
        ['do a crime / make fraud', 'commit a crime / commit fraud', 'Wrongdoing = "commit"'],
        ['take a loud noise', 'make a loud noise', 'Sound creation = "make"'],
        ['fast shower / strong apology', 'quick shower / sincere apology', 'Exact adjective partner'],
      ],
    },
    diagram: {
      title: 'Idiom Guessing Filter in WAEC Paper 1',
      ascii:
        '  Prompt: "The manager turned a DEAF EAR to our complaint."\n' +
        '    [Option A] Went to the hospital for ear pain   (✗ LITERAL — TRAP!)\n' +
        '    [Option B] Deliberately ignored our complaint  (✓ FIGURATIVE — YES!)',
      description: 'Almost every WAEC idiom distractor copies one literal word from the prompt—eliminate literal choices first!',
    },
    workedExamples: [
      {
        problem: 'Choose the right interpretation: "By arriving at the eleventh hour, the lawyer barely saved his client."',
        steps: [
          'Reject literal clock time ("11 p.m.").',
          '"eleventh hour" means the final possible moment before deadline.',
        ],
        answer: '"at the very last moment."',
      },
      {
        problem: 'Fix the mixed idiom and collocation errors: "She did a big mistake by letting the dog out of the bag and making a serious crime."',
        steps: [
          '"did a mistake" → "made a mistake".',
          '"dog out of the bag" → "cat out of the bag" (reveal a secret).',
          '"making a crime" → "committing a crime".',
        ],
        answer: '"She made a big mistake by letting the cat out of the bag and committing a serious crime."',
      },
    ],
    keyPoints: [
      'In WAEC MCQs, eliminate literal-word distractors immediately when interpreting idioms.',
      'Never alter fixed idiom words ("burn the midnight oil", "cat out of the bag", "at the eleventh hour").',
      'Learn MAKE vs DO, COMMIT (crime), HEAVY (rain/traffic), and STRONG (wind/tea).',
      'Sprinkle idioms lightly inside compositions—never force clichés into every paragraph.',
    ],
    topicSummary:
      'Idioms pack figurative meanings into frozen expressions (bury the hatchet, bite the bullet, once in a blue moon), while collocations govern natural word partnerships (make a mistake, do research, heavy rain, commit a crime). Mastering both eliminates awkward phrasing and nails Paper 1 Lexis questions.',
    practiceQuestions: [
      {question: '1. State the meaning of: (a) hit the nail on the head (b) under the weather (c) bury the hatchet (d) a white elephant.', answer: '(a) state the exact truth; (b) feeling slightly sick; (c) reconcile/make peace; (d) costly useless possession.'},
      {question: '2. Fill with MAKE or DO: "____ an excuse, ____ your best, ____ a speech, ____ harm, ____ a complaint."', answer: 'make an excuse, do your best, make a speech, do harm, make a complaint.'},
      {question: '3. Fix: "It rained cats and goats while she burned the midnight candle."', answer: '"It rained cats and dogs while she burned the midnight oil."'},
      {question: '4. Choose: "The corrupt cashier was caught (red-handed / cold-blooded / empty-handed) stealing cash."', answer: 'red-handed.'},
      {question: '5. Choose: "Heavy traffic (did / made / caused) a (big / strong / serious) delay."', answer: 'caused; serious (note: heavy traffic, serious delay).'},
      {question: '6. Explain the difference between "once in a blue moon" and "at the eleventh hour".', answer: '"Once in a blue moon" = very rarely; "at the eleventh hour" = at the very last moment.'},
    ],
  },
];
