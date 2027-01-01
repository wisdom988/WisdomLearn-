import { LessonTopic } from '../../types';

export const ENG_SS3_T2B_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-english-t2-s4',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'english',
    order: 13,
    title: 'Debate & Argumentative Writing Mastery',
    summary:
      'Mastering persuasive debate speeches and argumentative essays through formal vocatives, balanced refutation, logical fallacies avoidance, rhetorical devices, and full model scripts.',
    readMinutes: 14,
    notes: [],
    introduction:
      'A debate or argumentative essay asks you to take a clear stand on a controversial motion and defend it with evidence, logic, and persuasive diction before an audience or examiner. Unlike expository writing, which simply explains, argumentative writing actively dismantles opposing viewpoints while keeping a courteous, authoritative tone throughout. High-scoring WAEC and NECO debate scripts combine formal salutations, signposted claims, concrete Nigerian and global data, controlled rhetorical questions, and decisive conclusions that leave no doubt about the speaker’s position.',
    definitions: [
      {
        term: 'Motion',
        meaning:
          'The formal, debatable proposition put forward for argument in a debate (e.g., "Social media does more harm than good to Nigerian youths").'
      },
      {
        term: 'Vocative',
        meaning:
          'The courteous opening address acknowledging dignitaries and audience members in strict descending order of rank before stating a speaker’s position.'
      },
      {
        term: 'Rebuttal (Refutation)',
        meaning:
          'A reasoned counter-argument that identifies a flaw, weak premise, or missing evidence in the opponent’s claim and disproves it logically.'
      },
      {
        term: 'Concession',
        meaning:
          'A strategic acknowledgement of one valid point from the opposing side, immediately followed by a stronger counter-point that reinforces your own thesis.'
      },
      {
        term: 'Ad Hominem Fallacy',
        meaning:
          'A logical error that attacks the character or motive of an opponent instead of addressing the validity of their argument.'
      },
      {
        term: 'Straw Man Fallacy',
        meaning:
          'Misrepresenting or exaggerating an opponent’s position to make it easier to knock down rather than refuting their actual claim.'
      },
      {
        term: 'Rhetorical Question',
        meaning:
          'A question asked for persuasive emphasis rather than to obtain an answer, guiding listeners to draw the speaker’s intended conclusion.'
      },
      {
        term: 'Ethos, Pathos, Logos',
        meaning:
          'The three classical appeals of persuasion: credibility and authority (ethos), emotional resonance (pathos), and logical reasoning with evidence (logos).'
      }
    ],
    formulas: [
      {
        label: 'Debate Opening Sequence',
        expression: 'Vocatives (Mr Chairman → Judges → Co-debaters → Audience) + Motion Quote + Clear Stand',
        notes: 'Never sit on the fence; state clearly whether you propose or oppose.'
      },
      {
        label: 'PEEL Argument Paragraph',
        expression: 'Point (claim) + Evidence (fact/example) + Explanation (reasoning) + Link (to motion)',
        notes: 'Dedicate one fully developed paragraph to each major point.'
      },
      {
        label: 'Concession–Refutation Formula',
        expression: 'Although my opponent claims X, this ignores Y; consequently, Z remains stronger.',
        notes: 'Boosts maturity and objectivity marks under Organisation and Expression.'
      },
      {
        label: 'Tone Rule',
        expression: 'Firm Logic + Respectful Address (no insults, no shouting, no slang)',
        notes: 'Personal attacks penalise Content and Expression marks.'
      }
    ],
    sections: [
      {
        heading: 'Structuring a Winning Debate Speech',
        paragraphs: [
          'Every examination debate must sound like a spoken address delivered at a formal school or inter-collegiate event. Begin with ranked vocatives: "Good morning, Mr Chairman, Panel of Judges, Accurate Time-Keeper, Co-debaters, Ladies and Gentlemen." Immediately quote the exact motion word for word and announce whether you are speaking for (proposing) or against (opposing) it.',
          'Dedicate at least three body paragraphs to your strongest independent arguments, plus one focused rebuttal paragraph anticipating and dismantling the opposing side’s most likely points. Close by summarising your core claims concisely, restating your stand with rhetorical force, and thanking the audience.'
        ],
        bullets: [
          '✓ Correct: "While my co-debater rightly notes that boarding schools foster discipline, statistics show day students with strong parental oversight achieve comparable academic outcomes."',
          '✗ Incorrect: "My opponent does not know what she is talking about and is simply lying to win cheap applause."',
          '✓ Correct: "I therefore urge this esteemed audience to reject the motion wholeheartedly."',
          '✗ Incorrect: "So both sides have good points; it really depends on the individual." (Fence-sitting loses major marks.)'
        ]
      },
      {
        heading: 'Avoiding Logical Fallacies and Emotional Bias',
        paragraphs: [
          'Weak essays substitute volume and sweeping generalisations for evidence. Common traps include hasty generalisation ("Every politician is corrupt"), slippery slope ("If students use tablets, soon nobody will read books"), and appeal to popularity ("Everybody agrees that exams are unfair"). Replace absolute words like "always", "never", and "all" with precise qualifiers such as "often", "predominantly", and "empirical studies indicate".',
          'Balance logos (verifiable statistics, historical precedents, policy outcomes) with controlled pathos (vivid human consequences) and ethos (measured, respectful tone). Remember: examiners reward reasoning that withstands scrutiny.'
        ]
      },
      {
        heading: 'Full Model Debate Script (Proposing Side)',
        paragraphs: [
          'Motion: "Vocational and Technical Education Should Be Made Compulsory in Nigerian Secondary Schools."',
          'Good morning, Mr Chairman, Panel of Judges, Accurate Time-Keeper, Co-debaters, Distinguished Guests, Ladies and Gentlemen. I stand firmly before you today to propose the motion which states that vocational and technical education should be made compulsory in Nigerian secondary schools.',
          'First, compulsory technical training directly combats graduate youth unemployment. Each year, thousands of school leavers chase scarce white-collar vacancies in Abuja and Lagos while industries struggle to recruit certified electricians, solar technicians, welders, and software fabricators. Equipping every SS3 graduate with a marketable trade guarantees self-reliance immediately after secondary school rather than years of idle job-hunting.',
          'Second, practical skills strengthen academic comprehension rather than weakening it. A student who wires a domestic circuit or measures timber joints understands Ohm’s law and geometry far more deeply than one who merely crams formulas for examinations. Countries such as Germany and Singapore sustain robust industrial economies precisely because vocational mastery stands shoulder to shoulder with university education.',
          'My worthy co-debater may argue that workshops, tools, and specialist instructors are too expensive for public schools. That objection, though understandable, is short-sighted. Nigeria loses far more economically each year to imported technical labour, youth restiveness, and underutilised human capital than it would spend phasing in shared zonal workshops and public-private apprenticeships.',
          'Mr Chairman, Ladies and Gentlemen, should a nation bless its children with certificates alone, or with certificates backed by skilled, productive hands? For economic independence, industrial growth, and deeper learning, I urge you to support this motion wholeheartedly. Thank you.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Proposing Debate Speech',
        description: 'Argues strictly in favour of the stated motion using constructive evidence and preemptive rebuttal.',
        example: '"I rise to support the motion that local languages should be taught through SS3."'
      },
      {
        name: 'Opposing Debate Speech',
        description: 'Dismantles the motion by challenging its feasibility, hidden costs, or unintended consequences.',
        example: '"I stand firmly against the motion calling for the abolition of uniform dress codes."'
      },
      {
        name: 'Written Argumentative Essay',
        description: 'Formal persuasive prose essay omitting spoken vocatives while keeping thesis, PEEL paragraphs, and refutation.',
        example: 'An article debating whether cashless banking benefits rural communities.'
      },
      {
        name: 'Rebuttal-Led Argument',
        description: 'Organises each paragraph around dismantling an opposing claim before presenting superior counter-evidence.',
        example: '"Although critics fear AI tutors breed laziness, guided diagnostics actually expose gaps early."'
      }
    ],
    characteristics: [
      'Unambiguous stand stated in the first paragraph and reinforced in the conclusion',
      'Formal spoken vocatives present in debate scripts but omitted in plain argumentative essays',
      'Logical paragraph transitions such as "Furthermore", "Conversely", "Notwithstanding", and "Consequently"',
      'Specific, realistic evidence rather than fabricated statistics or sweeping clichés',
      'At least one courteous concession-and-refutation paragraph acknowledging opposing concerns'
    ],
    advantages: [
      'Develops critical thinking and the ability to evaluate multiple perspectives fairly',
      'Trains speakers to stay calm, articulate, and persuasive under strict time pressure',
      'Earns top Content and Organisation marks when balanced with clear refutation',
      'Prepares students for university seminars, law, policy, and leadership communication'
    ],
    disadvantages: [
      'Over-reliance on emotion or insults undermines credibility and incurs examiner penalties',
      'Fence-sitting destroys persuasive focus and weakens thesis clarity',
      'Fabricated statistics or extreme absolutes weaken logos if spotted by informed readers',
      'Poor time management during oral delivery can cut off the conclusion and lose closing marks'
    ],
    table: {
      title: 'Debate Speech vs Plain Argumentative Essay',
      headers: ['Feature', 'Debate Speech', 'Plain Argumentative Essay'],
      rows: [
        ['Vocatives / Salutation', 'Mandatory ranked address (Mr Chairman...)', 'Omitted; begins with a formal title & thesis'],
        ['Pronoun Usage', 'Direct audience engagement (I, you, we)', 'Primarily third person; controlled first person'],
        ['Rhetorical Devices', 'Frequent rhetorical questions, repetition, cadence', 'Measured rhetorical emphasis with formal prose'],
        ['Signposting', 'Spoken markers (First, My worthy opponent...)', 'Academic transitions (Moreover, Conversely...)'],
        ['Closing Line', 'Restated stand + "Thank you."', 'Synthesised verdict without spoken thanks']
      ]
    },
    diagram: {
      title: 'Five-Part Architecture of a High-Scoring Debate Script',
      ascii: `[1. OPENING]     Vocatives -> Exact Motion -> Clear Stand (For / Against)
       |
       v
[2. POINT 1]     PEEL Paragraph (Strongest Economic / Social Evidence)
       |
       v
[3. POINT 2]     PEEL Paragraph (Secondary Academic / Ethical Evidence)
       |
       v
[4. REBUTTAL]    "My opponent argues X... However, Y proves Z." (Concession + Refute)
       |
       v
[5. CONCLUSION]  Rhetorical Question + Restated Stand + Courteous Closing ("Thank you.")`,
      description:
        'A linear persuasion blueprint showing how ranked opening, evidence-backed PEEL paragraphs, strategic rebuttal, and a decisive closing build maximum logical momentum.'
    },
    workedExamples: [
      {
        problem:
          'Convert this weak, abusive sentence into a courteous, high-scoring rebuttal: "My stupid opponent says exams should be scrapped, which proves she is lazy and hates hard work."',
        steps: [
          'Remove the ad hominem insults ("stupid", "lazy", "hates hard work").',
          'State the opponent’s claim objectively as a concession or neutral summary.',
          'Introduce a logical counter-argument addressing standards, comparability, and fairness.',
          'Link back to why the motion fails.'
        ],
        answer:
          '"While my worthy co-debater advocates abolishing formal examinations to reduce anxiety, doing so would remove an objective benchmark for university admissions and encourage grade inflation across schools."'
      },
      {
        problem:
          'Identify the logical fallacy in: "If we allow students to bring phones for research, within a month nobody will listen to teachers and school discipline will collapse completely."',
        steps: [
          'Examine the chain of causation: phone access for research → total collapse of discipline.',
          'Check whether intermediate steps or alternative safeguards (e.g., monitored use) are ignored.',
          'Name the fallacy matching an exaggerated chain of extreme consequences.'
        ],
        answer:
          'Slippery slope fallacy. It asserts without evidence that one moderate, regulated action will inevitably trigger an extreme, catastrophic outcome.'
      }
    ],
    keyPoints: [
      'Always address dignitaries in exact descending rank in a debate script and quote the motion verbatim.',
      'Take one firm stand—never argue both sides equally or end without declaring a verdict.',
      'Build every body paragraph with PEEL (Point, Evidence, Explanation, Link).',
      'Include at least one concession-and-refutation paragraph to refute opposing points respectfully.',
      'Eliminate logical fallacies such as ad hominem, straw man, slippery slope, and hasty generalisation.',
      'Omit spoken vocatives and "Thank you" when the prompt asks for a plain argumentative essay rather than a debate.'
    ],
    topicSummary:
      'Debate and argumentative mastery rests on declaring a clear stand, using respectful ranked vocatives where required, constructing evidence-based PEEL paragraphs, dismantling opposing arguments logically without fallacies, and closing with persuasive clarity.',
    practiceQuestions: [
      {
        question: 'List the standard opening vocative order for a secondary school debate speech.',
        answer: 'Mr Chairman, Panel of Judges, Accurate Time-Keeper, Co-debaters, Ladies and Gentlemen.'
      },
      {
        question: 'Explain the difference between a concession and a fence-sitting conclusion.',
        answer: 'A concession briefly acknowledges a valid opposing point only to refute it with stronger evidence while keeping one firm stand; fence-sitting refuses to choose a side and weakens the entire argument.'
      },
      {
        question: 'Name the fallacy in: "Do not trust his healthcare budget proposal because he failed mathematics in secondary school."',
        answer: 'Ad hominem fallacy — attacking the speaker’s personal history instead of evaluating the budget proposal.'
      },
      {
        question: 'Write a single-sentence thesis statement opposing the motion "Homework Should Be Banned in Secondary Schools."',
        answer: 'I firmly oppose the motion to ban homework because structured independent practice reinforces classroom learning, cultivates self-discipline, and prepares students for external examinations.'
      },
      {
        question: 'Give one rhetorical question suitable for concluding a speech supporting renewable solar energy in Nigeria.',
        answer: 'Should a nation blessed with abundant year-round sunshine remain trapped in avoidable darkness and generator fumes?'
      },
      {
        question: 'Rewrite accurately with a formal transition: "Also, another thing is that bad roads spoil farmers’ goods."',
        answer: 'Furthermore, dilapidated rural roads accelerate post-harvest losses for agricultural producers.'
      }
    ]
  },
  {
    id: 'ss3-english-t2-s5',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'english',
    order: 14,
    title: 'Cloze Passages (Science/Law/Health)',
    summary:
      'High-level register cloze strategies across scientific research, legal proceedings, and clinical health contexts with collocational clues, grammatical agreement checks, and worked passages.',
    readMinutes: 13,
    notes: [],
    introduction:
      'Register cloze passages in WAEC Paper 1 and JAMB Use of English test whether you can supply exact technical words within continuous prose drawn from specialist domains such as laboratory science, courtroom law, and public health. Many distractors share similar everyday meanings, yet only one option matches the precise collocation, syntactic category, and institutional register of the passage. Reading the entire passage first before touching any gap prevents local misguesses that break global coherence.',
    definitions: [
      {
        term: 'Register',
        meaning:
          'The specialised vocabulary, tone, and grammatical conventions associated with a specific field or social setting (e.g., legal, medical, scientific).'
      },
      {
        term: 'Collocation',
        meaning:
          'Two or more words that naturally and habitually occur together in English (e.g., "pass a verdict", "clinical trial", "conduct an experiment").'
      },
      {
        term: 'Hypothesis',
        meaning:
          'A testable, tentative scientific explanation proposed as the starting point for controlled investigation and observation.'
      },
      {
        term: 'Litigation',
        meaning:
          'The formal legal process of initiating, contesting, and resolving a dispute within a court of law.'
      },
      {
        term: 'Prognosis',
        meaning:
          'A physician’s forecasted outcome or expected course of a disease based on diagnosis and clinical experience.'
      },
      {
        term: 'Admissible Evidence',
        meaning:
          'Oral testimony, documents, or physical exhibits legally permitted to be presented and considered in court.'
      },
      {
        term: 'Catalyst',
        meaning:
          'A substance that increases the rate of a chemical reaction without itself being permanently consumed in the process.'
      },
      {
        term: 'Contextual Clue',
        meaning:
          'A surrounding phrase, grammatical marker, or semantic relationship (contrast, cause, definition) that narrows a blank to one exact word.'
      }
    ],
    formulas: [
      {
        label: '4-Step Cloze Protocol',
        expression: 'Skim Whole Text → Tag Part of Speech → Check Collocation → Re-read Seamlessly',
        notes: 'Never pick an option from a single isolated sentence.'
      },
      {
        label: 'Law Register Pairing',
        expression: 'plaintiff / defendant | cross-examine / witness | adjourn / sitting | acquit / discharge',
        notes: 'Do not confuse civil "plaintiff" with criminal "prosecution".'
      },
      {
        label: 'Health Register Pairing',
        expression: 'symptoms (patient feels) vs signs (doctor observes) | diagnosis vs prognosis | benign vs malignant',
        notes: 'WAEC frequently swaps diagnostic and treatment terms.'
      },
      {
        label: 'Science Register Pairing',
        expression: 'apparatus / specimen / control group / empirical / variable / replicate',
        notes: 'Match plural/singular verbs and preceding prepositions (e.g., "react with", "soluble in").'
      }
    ],
    sections: [
      {
        heading: 'Decoding Science, Law, and Health Registers',
        paragraphs: [
          'In scientific passages, precision replaces casual wording: scientists formulate a "hypothesis", isolate an "independent variable", set up a "control" group to prevent bias, observe "empirical" data, and "replicate" trials to verify findings. A word like "guess" or "opinion" collapses the scientific register even when grammatically possible.',
          'In legal passages, civil disputes pit a "plaintiff" against a "defendant", whereas criminal prosecutions involve the state ("prosecutor") charging an "accused". Courts do not "guess" guilt; judges "preside", lawyers "cross-examine" witnesses, proceedings are "adjourned" to a later date, and defendants are either "convicted" and "sentenced" or "acquitted" and "discharged". In health passages, doctors take a patient’s "history", note "symptoms", run laboratory "assays", issue a "diagnosis" and "prognosis", and write a "prescription" rather than a "recipe".'
        ],
        bullets: [
          '✓ Correct: "The judge adjourned the hearing pending the submission of forensic exhibits."',
          '✗ Incorrect: "The judge postponed the hearing pending the submission of laboratory props."',
          '✓ Correct: "The physician prescribed a broad-spectrum antibiotic after confirming bacterial infection."',
          '✗ Incorrect: "The physician recommended a recipe after diagnosing bacteria."'
        ]
      },
      {
        heading: 'Annotated Worked Cloze Passage (Law & Health Fusion)',
        paragraphs: [
          'Passage: "Following allegations of contaminated syrup at a regional clinic, the health ministry ordered an immediate (1) [inquiry / picnic / lecture / recital] alongside a formal (2) [litigation / rehearsal / festival / auction] against the manufacturer. Laboratory analysts tested random batches to isolate the toxic (3) [reagent / syllabus / dividend / verdict]. Meanwhile, affected patients exhibiting acute abdominal (4) [symptoms / clauses / captions / motives] received emergency care, and doctors issued a cautious (5) [prognosis / warranty / statute / preface] for those treated late. In court, defence counsel attempted to (6) [cross-examine / prescribe / evaporate / diagnose] the chief toxicologist over the reliability of the sample seals."',
          'Answers & Justification: (1) inquiry — official investigation; (2) litigation — court action; (3) reagent — chemical testing substance; (4) symptoms — bodily indications felt by patients; (5) prognosis — expected recovery outcome; (6) cross-examine — question an opposing witness in court.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Laboratory & Research Cloze',
        description: 'Tests experimental method, equipment, controls, chemical behaviour, and peer-reviewed terminology.',
        example: '"The researcher calibrated the ___ before measuring acidity."'
      },
      {
        name: 'Courtroom & Judicial Cloze',
        description: 'Tests civil vs criminal roles, pleadings, evidence rules, rulings, and appellate procedure.',
        example: '"Having found reasonable doubt, the court ___ the accused."'
      },
      {
        name: 'Clinical & Public Health Cloze',
        description: 'Tests epidemiology, diagnosis, immunity, pharmacotherapy, and patient care vocabulary.',
        example: '"Widespread ___ curtailed the measles outbreak."'
      },
      {
        name: 'Grammar-Tight Cloze',
        description: 'Places near-synonyms together where only prepositional pairing or tense agreement fits.',
        example: '"comply ___ the order" requires "with", never "to".'
      }
    ],
    characteristics: [
      'Domain-specific collocations dominate over everyday conversational synonyms',
      'Morphological signals (noun, verb, adjective suffixes) rapidly eliminate wrong options',
      'Cohesive ties (pronouns, demonstratives, conjunctions) link blank answers across paragraphs',
      'Near-synonym distractors test fine semantic precision rather than mere guessing'
    ],
    advantages: [
      'Reading whole sentences prevents tunnel-vision errors on tricky polysemous words',
      'Building domain word banks simultaneously boosts Essay Register, Lexis, and Summary marks',
      'Grammar-first elimination cuts four choices down to two before weighing meaning',
      'Consistent mastery yields rapid, high-confidence points in both WAEC Paper 1 and JAMB'
    ],
    disadvantages: [
      'Relying on informal everyday equivalents triggers near-synonym traps',
      'Confusing paired terms (e.g., diagnosis vs prognosis, acquitted vs pardoned) costs easy marks',
      'Skipping the full-passage skim often misleads candidates on tone (e.g., affirming vs denying guilt)'
    ],
    table: {
      title: 'High-Frequency Confusable Terms Across Science, Law & Health',
      headers: ['Domain', 'Term A', 'Exact Meaning A', 'Term B', 'Exact Meaning B'],
      rows: [
        ['Science', 'Hypothesis', 'Testable prediction', 'Theory', 'Well-substantiated explanation'],
        ['Science', 'Accuracy', 'Closeness to true value', 'Precision', 'Repeatability of measurements'],
        ['Law', 'Plaintiff', 'Party suing in civil case', 'Prosecutor', 'State lawyer in criminal case'],
        ['Law', 'Acquittal', 'Found not guilty at trial', 'Pardon', 'Executive forgiveness after guilt'],
        ['Health', 'Diagnosis', 'Identifying the illness', 'Prognosis', 'Forecasting its outcome'],
        ['Health', 'Epidemic', 'Widespread regional outbreak', 'Endemic', 'Consistently present in an area']
      ]
    },
    diagram: {
      title: 'Three-Filter Elimination Funnel for Cloze Options',
      ascii: `      [ 4 OPTIONS: A  B  C  D ]
                  |
                  v
  Filter 1: GRAMMAR / PART OF SPEECH
  (Does it match slot tense, number & preposition?)
                  |
                  v
  Filter 2: DOMAIN REGISTER
  (Does a scientist / judge / doctor actually use this word?)
                  |
                  v
  Filter 3: EXACT COLLOCATION & LOGIC
  (Read full sentence aloud silently — does meaning hold?)
                  |
                  v
         [ SINGLE BEST OPTION ]`,
      description:
        'A fast, reliable funnel that strips away grammatically incompatible and off-register distractors before finalising the precise collocation.'
    },
    workedExamples: [
      {
        problem:
          'Select the best option: "The defence lawyer moved to strike out the unsigned letter as ___ evidence because its origin could not be verified." (A) curable (B) inadmissible (C) soluble (D) chronic',
        steps: [
          'Tag the part of speech: adjective modifying "evidence" inside a legal register.',
          'Eliminate off-register distractors: "soluble" (chemistry), "chronic" and "curable" (health).',
          'Verify legal meaning: unverified evidence cannot legally be admitted in court.'
        ],
        answer: '(B) inadmissible'
      },
      {
        problem:
          'Select the best option: "Vaccination stimulates the immune system to produce ___ that neutralise invading pathogens." (A) statutes (B) antibodies (C) reagents (D) plaintiffs',
        steps: [
          'Identify the register: clinical immunology / public health.',
          'Eliminate "statutes" (law), "plaintiffs" (law), and "reagents" (chemical lab).',
          'Confirm collocation: immune system produces "antibodies".'
        ],
        answer: '(B) antibodies'
      }
    ],
    keyPoints: [
      'Always skim the entire cloze passage before filling any numbered blank.',
      'Check part of speech, singular/plural agreement, and surrounding prepositions first.',
      'Match institutional registers strictly: law uses plaintiff/adjourn/acquit, health uses diagnosis/prognosis/prescription.',
      'Distinguish scientific pairs carefully: hypothesis vs theory, accuracy vs precision.',
      'Avoid everyday synonyms when a formal technical collocation fits the passage.',
      'Re-read the completed passage mentally to confirm smooth logical flow across blanks.'
    ],
    topicSummary:
      'Specialist cloze passages require matching grammar, domain register, and natural collocation across science, law, and health contexts, guided by whole-passage reading and disciplined elimination of near-synonym distractors.',
    practiceQuestions: [
      {
        question: 'Choose the right word: "A person who brings a civil lawsuit against a landlord is the ___ (plaintiff / prosecutor)."',
        answer: 'plaintiff'
      },
      {
        question: 'Distinguish between "diagnosis" and "prognosis" in one crisp sentence each.',
        answer: 'Diagnosis identifies what disease a patient currently has; prognosis forecasts how the disease is likely to progress or whether the patient will recover.'
      },
      {
        question: 'Choose the right preposition: "All pharmaceutical firms must comply ___ safety directives."',
        answer: 'with'
      },
      {
        question: 'Supply the legal verb meaning "to declare formally in court that an accused person is not guilty."',
        answer: 'acquit'
      },
      {
        question: 'Choose the right scientific term: "Getting 10.1 g, 10.1 g, and 10.1 g when the true mass is 12.0 g shows high ___ but low ___."',
        answer: 'high precision; low accuracy'
      },
      {
        question: 'Supply the health register word for "a disease constantly present inside a particular geographical area, such as malaria in West Africa."',
        answer: 'endemic'
      }
    ]
  },
  {
    id: 'ss3-english-t2-s6',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'english',
    order: 15,
    title: 'Comprehension Figurative Analysis',
    summary:
      'Interpreting metaphors, personification, irony, hyperbole, idioms, and grammatical functions in SS3 WAEC comprehension passages without slipping into literal paraphrase.',
    readMinutes: 14,
    notes: [],
    introduction:
      'WAEC Paper 2 comprehension questions consistently reward candidates who look beneath literal words to explain figurative meaning, speaker attitude, and exact grammatical function. A common mistake is repeating the metaphor inside the answer (e.g., explaining "the town held its breath" as "everyone stopped breathing"), which earns zero marks. True comprehension analysis strips the image down to its literal real-world meaning in the passage, preserves the right tone, and states both grammatical name and exact function clearly.',
    definitions: [
      {
        term: 'Figurative Language',
        meaning:
          'Expressions whose intended meaning extends beyond the literal dictionary sense of individual words to create imagery, emphasis, or emotional nuance.'
      },
      {
        term: 'Metaphor',
        meaning:
          'An implied comparison equating two unlike things directly without using "like" or "as" (e.g., "corruption is a cancer eating the treasury").'
      },
      {
        term: 'Personification',
        meaning:
          'Granting human qualities, actions, or emotions to inanimate objects, nature, or abstract concepts (e.g., "the drought smiled cruelly over cracked fields").'
      },
      {
        term: 'Situational / Verbal Irony',
        meaning:
          'A sharp contrast between literal statement and intended meaning (verbal), or between expected outcome and actual result (situational).'
      },
      {
        term: 'Hyperbole',
        meaning:
          'Deliberate, vivid exaggeration used for emphasis or dramatic effect, never meant to be taken literally.'
      },
      {
        term: 'Euphemism',
        meaning:
          'Substituting a mild, polite expression for a harsh, distressing, or taboo reality (e.g., "passed away" for "died").'
      },
      {
        term: 'Grammatical Function',
        meaning:
          'The precise syntactic role a phrase or clause performs inside its sentence (e.g., "It modifies the verb ...").'
      },
      {
        term: 'Replacement Rule',
        meaning:
          'The WAEC rule requiring single-word or short-phrase substitutes to match the exact part of speech, tense, and contextual meaning of the underlined word.'
      }
    ],
    formulas: [
      {
        label: 'Figure-of-Speech Answer Template',
        expression: '(i) Exact Device Name  +  (ii) Plain Literal Meaning in Context (NO recycled imagery)',
        notes: 'Always read whether the question asks for ONE part or TWO parts.'
      },
      {
        label: 'Grammatical Name + Function Template',
        expression: 'Name: [Adverbial/Adjectival/Noun] [Phrase/Clause] | Function: Modifies/Qualifies/Acts as ... [Exact Word]',
        notes: 'Writing "It modifies the verb" without naming the actual verb loses marks.'
      },
      {
        label: 'Word Replacement Check',
        expression: 'Same Tense + Same Part of Speech + Same Plurality + Natural Substitution',
        notes: 'Replace inside the original sentence silently to test fit.'
      }
    ],
    sections: [
      {
        heading: 'How to Unpack Figurative Expressions for Full Marks',
        paragraphs: [
          'When answering "What figure of speech is contained in the expression...?" write the exact literary label first, using standard spelling: Metaphor, Simile, Personification, Hyperbole, Irony, Oxymoron, Euphemism, Synecdoche, or Alliteration. Then, when asked "What does it mean?", translate the image completely into plain, direct prose tied to the passage’s events.',
          'Avoid circular answers or recycling key figurative words. If the passage says "The governor’s announcement threw a wet blanket over the jubilant crowd," explaining it as "it cooled their excitement like a blanket" fails because it retains "blanket" and "cool". The clean literal meaning is: "It suddenly dampened / ended the crowd’s excitement and joy."'
        ],
        bullets: [
          '✓ Correct: "Figure of speech: Personification. Meaning: The severe heat destroyed the farmers’ crops rapidly."',
          '✗ Incorrect: "Figure of speech: Personification. Meaning: The sun chewed the crops mercilessly."',
          '✓ Correct: "Grammatical name: Adverbial clause (of concession). Function: It modifies the verb ‘proceeded’."',
          '✗ Incorrect: "Adverbial clause. It tells us more about the sentence."'
        ]
      },
      {
        heading: 'Complete Comprehension Passage with Answered Questions',
        paragraphs: [
          'Passage: "When the audit committee finally unsealed the ledger, the hall seemed to hold its breath. For years, Chief Okoro had been regarded as a pillar of honesty in Owerri South, yet the yellow sheets told a far less flattering story. Columns of inflated fuel vouchers—‘ghost trips’ that existed solely on paper—revealed how public funds had quietly bled away while the maternity ward waited in vain for a roof. Asked to explain the discrepancy, Okoro flashed a brittle smile and claimed clerical exhaustion. Nobody bought the tale; even his staunchest allies shuffled uneasily in their seats as the chairperson declared that the law would no longer wear kid gloves."',
          'Q1. What figure of speech is "the hall seemed to hold its breath"? Ans: Personification — meaning the audience waited in tense, expectant silence.',
          'Q2. What figure of speech is "public funds had quietly bled away"? Ans: Metaphor (with personification undertone) — meaning government money was steadily and secretly siphoned off / wasted over time.',
          'Q3. What does "the law would no longer wear kid gloves" mean? Ans: The authorities would stop treating offenders leniently and enforce strict penalties.',
          'Q4. What is the grammatical name and function of "When the audit committee finally unsealed the ledger"? Ans: Adverbial clause of time; it modifies the verb "seemed" (or verb phrase "seemed to hold").',
          'Q5. Replace these words strictly matching form: (a) flattering → complimentary / favourable; (b) brittle → strained / forced; (c) staunchest → most loyal / most committed.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Metaphor & Extended Metaphor',
        description: 'Direct implicit equation carrying meaning across one word or an entire passage.',
        example: '"public funds bled away" equates money to lifeblood.'
      },
      {
        name: 'Personification',
        description: 'Attributing human sensation, silence, or intent to places, objects, or abstract ideas.',
        example: '"the hall seemed to hold its breath".'
      },
      {
        name: 'Idiomatic Expression',
        description: 'Fixed cultural phrase whose collective meaning cannot be guessed from individual words.',
        example: '"wear kid gloves" = treat gently or leniently.'
      },
      {
        name: 'Irony & Sarcasm',
        description: 'Surface praise or calmness signalling sharp criticism or opposite reality.',
        example: '"a far less flattering story" = a damning, embarrassing revelation.'
      }
    ],
    characteristics: [
      'Literal meaning answers strip away figurative nouns and adjectives completely',
      'Grammatical clauses must be distinguished from phrases by presence of a finite verb',
      'Tone markers (e.g., "brittle smile", "in vain") reveal authorial disapproval or irony',
      'Word replacements strictly mirror tense, number, and syntactic category'
    ],
    advantages: [
      'Precise figurative decoding prevents lost marks on WAEC’s highest-weighted comprehension items',
      'Naming exact modified verbs or nouns locks down full grammatical-function credit',
      'Contextual synonym replacement builds strong vocabulary control for essay writing too'
    ],
    disadvantages: [
      'Direct quotation copying earns zero marks on paraphrase questions',
      'Writing vague labels like "verb modifier" without naming the specific verb forfeits half marks',
      'Misidentifying finite vs non-finite verbs causes students to confuse clauses with phrases'
    ],
    table: {
      title: 'Common Figurative Devices & Non-Literal Answer Standard',
      headers: ['Device', 'Sample Expression', 'Weak / Circular Answer', 'Full-Mark Literal Answer'],
      rows: [
        ['Metaphor', 'He is a pillar of the community.', 'He holds up the community like a pillar.', 'He is a dependable, foundational leader.'],
        ['Personification', 'Poverty knocked on every door.', 'Poverty visited their doors.', 'Severe hardship affected nearly every household.'],
        ['Idiom', 'She turned a blind eye.', 'She closed one eye to it.', 'She deliberately ignored the wrongdoing.'],
        ['Hyperbole', 'I waited a million years.', 'He waited too many years.', 'I waited an extremely long time.'],
        ['Euphemism', 'He was let go last Friday.', 'He was allowed to leave.', 'He was dismissed from his job.']
      ]
    },
    diagram: {
      title: 'Clause vs Phrase Identification Decision Tree',
      ascii: `      [ UNDERLINED EXPRESSION ]
                  |
                  v
    Does it contain a FINITE VERB
    (shows tense + subject agreement)?
           /              \\
         YES               NO
          |                 |
          v                 v
      [ CLAUSE ]        [ PHRASE ]
   (Check opener)    (Check head word)
   • Noun: Subject/  • Noun: Subject/Object
     Object of verb  • Adjectival: Qualifies noun
   • Adjectival: who/ • Adverbial: Modifies verb
     which + noun
   • Adverbial: when/
     because/although`,
      description:
        'A reliable test separating clauses from phrases before stating their exact syntactic function in the sentence.'
    },
    workedExamples: [
      {
        problem:
          'State the grammatical name and function of the bracketed expression: "The principal [who had warned the prefects twice] cancelled the excursion."',
        steps: [
          'Check for a finite verb: "had warned" shows past perfect tense → it is a CLAUSE.',
          'Check what it describes: "who had warned the prefects twice" immediately follows and specifies the noun "principal".',
          'State both name and exact target noun.'
        ],
        answer: 'Grammatical name: Adjectival (Relative) clause. Function: It qualifies the noun "principal".'
      },
      {
        problem:
          'Provide ONE context-exact replacement (matching tense/form) for "inflated" in: "Columns of inflated fuel vouchers revealed corruption."',
        steps: [
          'Identify word class: past-participle adjective modifying "fuel vouchers".',
          'Check contextual sense: artificially increased above true cost.',
          'Verify substitute fits cleanly: "exaggerated fuel vouchers" / "overstated fuel vouchers".'
        ],
        answer: 'exaggerated (or overstated / artificially raised — prefer single word: exaggerated).'
      }
    ],
    keyPoints: [
      'Never reuse figurative words when explaining the meaning of a metaphor, idiom, or personification.',
      'Check for a finite verb first: finite verb = clause; no finite verb = phrase.',
      'Always name the exact word modified ("modifies the verb ‘decided’") or qualified ("qualifies the noun ‘student’").',
      'Word replacements must preserve part of speech, singular/plural form, and tense.',
      'Read surrounding sentences carefully to catch irony, sarcasm, and authorial attitude.',
      'Write concise, grammatical answers—never lift entire sentences verbatim from the passage.'
    ],
    topicSummary:
      'Figurative comprehension analysis demands translating imagery into plain literal prose, distinguishing clauses from phrases via finite verbs, stating the exact word each structure modifies or qualifies, and supplying strictly form-matched synonym replacements.',
    practiceQuestions: [
      {
        question: 'Identify the figure of speech and state its plain meaning: "Her sharp tongue dismantled the fragile peace in the office."',
        answer: 'Metaphor (with personification undertone): her harsh, critical remarks destroyed the delicate harmony among colleagues.'
      },
      {
        question: 'Is "hoping to finish before dusk" a phrase or a clause? Why?',
        answer: 'A phrase (participial phrase), because "hoping" and "to finish" are non-finite verb forms with no subject showing tense agreement.'
      },
      {
        question: 'State the grammatical name and function of "that the bridge was unsafe" in: "Engineers announced that the bridge was unsafe."',
        answer: 'Noun clause; it acts as the object of the verb "announced".'
      },
      {
        question: 'Explain the idiom "to bury the hatchet" in one plain clause.',
        answer: 'To end a quarrel and make peace.'
      },
      {
        question: 'Explain why "he kicked the bucket" is unsuitable as a synonym answer for "expired" in a formal medical passage.',
        answer: 'It violates formal register because "kicked the bucket" is informal slang, whereas a clinical passage requires a formal equivalent like "died" or "passed away".'
      },
      {
        question: 'Replace "brittle" in "a brittle truce" with ONE exact adjective fitting the context.',
        answer: 'fragile (or precarious / delicate).'
      }
    ]
  },
  {
    id: 'ss3-english-t2-s7',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'english',
    order: 16,
    title: 'Active/Passive & Reported Speech Review',
    summary:
      'Comprehensive SS3 revision of active–passive voice transformations across tenses, backshifting in reported speech, modals, commands, questions, and zero-shift universal truths.',
    readMinutes: 14,
    notes: [],
    introduction:
      'Active–passive transformation and direct–indirect (reported) speech remain staple accuracy checks in WAEC, NECO, and JAMB Objective papers. Errors rarely come from forgetting the headline rule; they happen inside tricky details such as double-object passive verbs, continuous passive "being", modal shifts, keeping statement word order in reported questions, and knowing when NOT to backshift universal truths or present reporting verbs. Mastering both transformation engines eliminates careless grammar penalties in both Objective and Essay scripts.',
    definitions: [
      {
        term: 'Active Voice',
        meaning:
          'A sentence structure in which the grammatical subject performs the action expressed by the verb (e.g., "The students planted the seedlings").'
      },
      {
        term: 'Passive Voice',
        meaning:
          'A sentence structure in which the grammatical subject receives the action, formed with a form of "be" plus the past participle (e.g., "The seedlings were planted by the students").'
      },
      {
        term: 'Transitive Verb',
        meaning:
          'A verb that takes a direct object and can therefore be transformed into the passive voice (unlike intransitive verbs such as "arrive" or "sleep").'
      },
      {
        term: 'Direct Speech',
        meaning:
          'Quoting a speaker’s exact words inside inverted commas with original pronouns, tense, and time adverbs intact.'
      },
      {
        term: 'Indirect (Reported) Speech',
        meaning:
          'Conveying the substance of what someone said without quotation marks, adjusting pronouns, tense (backshift), and deictic expressions.'
      },
      {
        term: 'Backshift',
        meaning:
          'Shifting a verb one step further back into the past (e.g., present → past, past → past perfect) when introduced by a past reporting verb.'
      },
      {
        term: 'Deictic Shift',
        meaning:
          'Adjusting time and place pointers when reporting past utterances (e.g., "today" → "that day", "here" → "there", "tomorrow" → "the next day").'
      },
      {
        term: 'Universal Truth Exception',
        meaning:
          'A scientific fact, proverb, or timeless truth whose verb stays in the simple present tense even after a past reporting verb.'
      }
    ],
    formulas: [
      {
        label: 'Core Passive Engine',
        expression: 'Active Object → Passive Subject + [be matching original tense] + Past Participle (V3) + [by Agent]',
        notes: 'Keep aspect exact: continuous needs "being"; perfect needs "been".'
      },
      {
        label: 'Reported Question Order',
        expression: 'Wh-word / if / whether + Subject + Backshifted Verb (NO auxiliary inversion, NO question mark)',
        notes: 'Say "asked where I lived", never "asked where did I live".'
      },
      {
        label: 'Reported Command / Request',
        expression: 'Reporting Verb (ordered/told/urged/begged) + Object + [not] + to-infinitive',
        notes: '"Leave now!" → He ordered them to leave immediately.'
      },
      {
        label: 'Tense Backshift Ladder',
        expression: 'Present Simple → Past Simple | Present Cont → Past Cont | Past Simple / Present Perf → Past Perf',
        notes: 'Can → Could | Will → Would | May → Might | Must (obligation) → Had to.'
      }
    ],
    sections: [
      {
        heading: 'Active–Passive Voice Precision Across Tenses',
        paragraphs: [
          'Only transitive verbs (verbs taking an object) passivise. Always preserve the exact tense and aspect of the active verb by choosing the right form of "be" before adding the past participle (V3). For example, "is repairing" becomes "is being repaired" (never "is repaired"), and "has signed" becomes "has been signed".',
          'When a verb carries both an indirect object and a direct object (e.g., "The board awarded Ada a scholarship"), two valid passives exist: "Ada was awarded a scholarship by the board" (most natural) or "A scholarship was awarded to Ada by the board." Omit "by + agent" when the doer is unknown, obvious, or unimportant ("My wallet was stolen").'
        ],
        bullets: [
          '✓ Correct: "The auditorium is being renovated by contractors."',
          '✗ Incorrect: "The auditorium is renovated by contractors." (Changes continuous to habitual.)',
          '✓ Correct: "The results will have been released by Friday."',
          '✗ Incorrect: "The results will have release by Friday."',
          'Note: Intransitive verbs cannot passivise — "She arrived early" has no passive form.'
        ]
      },
      {
        heading: 'Reported Speech: Backshifting, Questions & Exceptions',
        paragraphs: [
          'Check the reporting verb FIRST. If it is present or future ("She says...", "He will tell you..."), DO NOT backshift the tense inside the reported clause ("She says that she is ready"). Backshift only when the reporting verb is past ("She said...", "He asked..."). Even after a past reporting verb, leave universal truths and permanent laws in the simple present: "The teacher explained that water boils at 100°C."',
          'Reported questions convert interrogative word order back into statement order and drop the question mark. Use "if" or "whether" for yes/no questions ("He asked whether we had finished"). Convert pronouns from the perspective of the person reporting, and update demonstratives and time/place markers consistently: "now" → "then", "yesterday" → "the previous day", "this" → "that", "here" → "there".'
        ],
        bullets: [
          '✓ Correct: "She asked me where I had kept the key."',
          '✗ Incorrect: "She asked me where had I kept the key?"',
          '✓ Correct: "The doctor told him not to skip his medication."',
          '✗ Incorrect: "The doctor told him that do not skip your medication."'
        ]
      }
    ],
    typesList: [
      {
        name: 'Simple & Continuous Passives',
        description: 'Converts active S-V-O clauses while inserting "being" for progressive aspects.',
        example: '"They were drafting the bill" → "The bill was being drafted."'
      },
      {
        name: 'Modal & Perfect Passives',
        description: 'Uses modal + "be" + V3 or "have/has/had been" + V3.',
        example: '"We must verify the data" → "The data must be verified."'
      },
      {
        name: 'Reported Statements & Truths',
        description: 'Uses "that" clause with backshift, except for present reporting verbs or timeless truths.',
        example: '"He said the sun rises in the east."'
      },
      {
        name: 'Reported Questions & Commands',
        description: 'Turns questions into statement order (if/whether/wh-) and commands into to-infinitives.',
        example: '"Close the gate!" → "He ordered us to close the gate."'
      }
    ],
    characteristics: [
      'Passive always requires a form of "be" + past participle (V3) matching original tense/aspect',
      'Reported speech removes quotation marks and aligns pronouns to the reporter’s point of view',
      'Questions lose auxiliary inversion and question marks when shifted to indirect speech',
      'Universal truths and present-tense reporting verbs block tense backshifting'
    ],
    advantages: [
      'Passive voice maintains formal scientific objectivity by foregrounding results over researchers',
      'Accurate reported speech allows crisp summary writing and journalistic attribution',
      'Zero-shift awareness prevents over-correction traps on WAEC Objective questions'
    ],
    disadvantages: [
      'Overusing passive voice in essays makes prose wordy, stiff, and evasive',
      'Double-shifting already past-perfect verbs or forgetting "being/been" creates instant errors',
      'Keeping direct time adverbs ("tomorrow") after a past reporting verb breaks temporal logic'
    ],
    table: {
      title: 'Quick Transformation Matrix (Voice & Speech)',
      headers: ['Tense / Form', 'Active → Passive', 'Direct → Reported (after "He said/asked")'],
      rows: [
        ['Simple Present', 'writes → is written', '"I write daily." → he wrote daily.'],
        ['Present Continuous', 'is writing → is being written', '"I am writing." → he was writing.'],
        ['Present Perfect', 'has written → has been written', '"I have written." → he had written.'],
        ['Simple Past', 'wrote → was written', '"I wrote yesterday." → he had written the day before.'],
        ['Future ("will")', 'will write → will be written', '"I will write tomorrow." → he would write the next day.'],
        ['Yes/No Question', '—', '"Did you pass?" → if/whether I had passed.']
      ]
    },
    diagram: {
      title: 'Reported Speech Transformation Checklist',
      ascii: `[DIRECT QUOTE]
      |
      +--> 1. Reporting Verb Tense?
      |         Present/Future -> NO Backshift
      |         Past -> Check Universal Truth?
      |                    Yes -> Keep Present
      |                    No  -> Backshift 1 step
      |
      +--> 2. Sentence Type?
      |         Statement -> "that" + S + V
      |         Wh- / Yes-No Q -> wh/if + S + V (NO "?")
      |         Command -> Obj + (not) to + Base Verb
      |
      +--> 3. Pronouns & Deixis?
                I/you/my -> reporter perspective
                now->then | today->that day | here->there`,
      description:
        'A three-branch decision chart preventing the top three reported-speech errors: wrong backshift, inverted question order, and missed time/place shifts.'
    },
    workedExamples: [
      {
        problem:
          'Convert to passive voice: "Someone is stealing the copper cables from the substation."',
        steps: [
          'Identify object → new subject: "The copper cables".',
          'Match tense & aspect: "is stealing" (present continuous) + plural subject → "are being stolen".',
          'Omit vague agent "someone" and retain adverbial phrase.'
        ],
        answer: 'The copper cables are being stolen from the substation.'
      },
      {
        problem:
          'Convert into indirect speech: Tunde asked Grace, "Why did you reject the scholarship offer yesterday?"',
        steps: [
          'Reporting verb is past ("asked"); keep Wh-word "why".',
          'Restore statement word order: Subject ("she") before verb.',
          'Backshift simple past "did reject" → past perfect "had rejected".',
          'Shift time marker: "yesterday" → "the previous day" / "the day before" and drop "?".'
        ],
        answer: 'Tunde asked Grace why she had rejected the scholarship offer the previous day.'
      }
    ],
    keyPoints: [
      'Passive verbs always combine the right tense of "be" (including "being"/"been") with the past participle (V3).',
      'Intransitive verbs cannot take a passive form because they lack a direct object.',
      'Only backshift reported speech after a past reporting verb—and spare universal truths.',
      'Reported questions use statement word order (Subject + Verb) with no question mark.',
      'Convert commands and requests with "object + (not) to + base verb".',
      'Shift time and place expressions consistently: now→then, today→that day, yesterday→the day before, tomorrow→the next day, here→there.'
    ],
    topicSummary:
      'Voice and reported-speech accuracy depends on matching tense and aspect precisely with "be + V3" in passives, and applying pronoun, deictic, word-order, and backshift rules cleanly in indirect speech while preserving universal truths.',
    practiceQuestions: [
      {
        question: 'Turn into passive voice: "The committee has approved the revised timetable."',
        answer: 'The revised timetable has been approved by the committee.'
      },
      {
        question: 'Turn into active voice: "A fierce storm was photographed by the pilot."',
        answer: 'The pilot photographed a fierce storm.'
      },
      {
        question: 'Report accurately: "Water boils at 100°C at sea level," our teacher reminded us.',
        answer: 'Our teacher reminded us that water boils at 100°C at sea level.'
      },
      {
        question: 'Report accurately: "Do not touch the live wire," the electrician warned Ayo.',
        answer: 'The electrician warned Ayo not to touch the live wire.'
      },
      {
        question: 'Fix the error: "She asked me when will I submit the laboratory report?"',
        answer: 'She asked me when I would submit the laboratory report.'
      },
      {
        question: 'Change "this, here, tomorrow" into their standard reported-speech forms after a past reporting verb.',
        answer: 'that, there, the next day (or the following day).'
      }
    ]
  }
];
