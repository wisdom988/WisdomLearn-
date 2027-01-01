import type {LessonTopic} from '../../types';

export const ENG_SS2_T3B_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-english-t3-s4',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'english',
    order: 21,
    title: 'Punctuation Nuances (Dash, Semicolon)',
    summary:
      'Sophisticated punctuation marks elevating SS2–SS3 essays: semicolon before conjunctive adverbs (however, therefore), colon before elaborations, em-dash for dramatic asides, parentheses, hyphens in compound adjectives, and ellipsis.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Basic writers know commas and full stops—distinction writers command semicolons, colons, em-dashes, and hyphens effortlessly! Used cleanly, a semicolon replaces clumsy "and" chains, a colon spotlights a punchy list or revelation, a pair of dashes frames a vivid aside, and a hyphen removes funny ambiguity ("small business owner" vs "small-business owner").',
    definitions: [
      {term: 'Semicolon (;)', meaning: 'Stronger than a comma, softer than a full stop—joins two closely linked independent clauses OR separates complex list items that already contain internal commas.'},
      {term: 'Conjunctive Adverb', meaning: 'Transition words like however, therefore, moreover, nevertheless, consequently that require a semicolon (or full stop) BEFORE them and a comma AFTER them between two sentences.'},
      {term: 'Em-Dash (—)', meaning: 'A long dash used singly for a dramatic reveal/afterthought or in pairs to frame an emphatic parenthetical interruption.'},
      {term: 'Hyphen (-)', meaning: 'A short joiner uniting compound adjectives BEFORE a noun (e.g., "a well-known author", "a five-year-old boy") or certain prefixes (ex-president, self-help).'},
      {term: 'Ellipsis (...)', meaning: 'Three spaced or tight dots marking omitted words inside a quotation or trailing hesitation in dialogue.'},
      {term: 'Parentheses / Brackets ( )', meaning: 'Curved marks tucking quiet, extra non-essential details, dates, or acronyms neatly into a sentence.'},
    ],
    formulas: [
      {label: 'Semicolon + Conjunctive Adverb Rule', expression: 'Clause 1 ;  however / therefore / moreover ,  Clause 2 .', notes: '✗ "It rained, however, we played." (COMMA SPLICE!)  →  ✓ "It rained; however, we played."'},
      {label: 'Colon Rule (Complete Clause Before!)', expression: 'COMPLETE CLAUSE : list / explanation / quote', notes: '✗ Never drop a colon right after a verb like "is:" or "include:"!'},
      {label: 'Compound Adjective Hyphen Rule', expression: 'Before noun → HYPHEN ("a ten-page report")  |  After linking verb → NO hyphen ("The report is ten pages")', notes: 'Notice singular noun inside compound modifier: "five-minute break", NOT "five-minutes break"!'},
    ],
    sections: [
      {
        heading: 'Semicolon vs Colon vs Dash: Never Guess Again',
        paragraphs: [
          'Compare how these three power marks shape the EXACT same thought subtly:',
        ],
        bullets: [
          'Semicolon (equal link): "Rainfall ceased at noon; merchants reopened their stalls immediately."',
          'Super-comma list: "Delegations travelled from Ikeja, Lagos; Wuse, Abuja; and Sabon Gari, Kano." (Without semicolons, 6 commas confuse readers!)',
          'Colon (drumroll reveal): "Only one habit rescued my grades: consistent daily revision."',
          'Em-dash (dramatic punch/aside): "Three students—all from SS2B—qualified for the national final."',
          '✗ Colon error: "My favourite foods are: rice, beans, and yam." → ✓ "My favourite foods are rice, beans, and yam." (Delete colon after "are"!)',
        ],
      },
      {
        heading: 'Hyphens Prevent Accidental Comical Ambiguity',
        paragraphs: [
          'Notice how one tiny hyphen transforms sentence meaning completely:',
        ],
        bullets: [
          '✓ "a man-eating shark" (shark that eats men) vs "a man eating shark" (hungry man dining on fish!).',
          '✓ "re-sign the contract" (sign again) vs "resign from office" (quit job!).',
          '✓ "a well-written essay" (before noun) vs "Her essay is well written" (after verb "is").',
          '✓ Numbers 21–99 written in words: "twenty-four students", "seventy-five percent".',
          '✗ Never hyphenate "-ly" adverbs before adjectives: "a highly-skilled doctor" → ✓ "a highly skilled doctor".',
        ],
      },
    ],
    typesList: [
      {name: 'Semicolon (;)', description: 'Links balanced clauses, guards "however/therefore", clarifies nested lists.', example: 'She trained relentlessly; victory followed.'},
      {name: 'Colon (:)', description: 'Introduces list, definition, or sharp punchline after full clause.', example: 'Remember one rule: read twice.'},
      {name: 'Em-Dash (—)', description: 'Stronger, livelier interruption than brackets or commas.', example: 'The power cut—right during the anthem—surprised everyone.'},
      {name: 'Hyphen (-)', description: 'Bonds compound modifiers before nouns and avoids ambiguity.', example: 'up-to-date map; ex-governor; twenty-one.'},
    ],
    characteristics: [
      'Brackets drop quiet background facts; commas blend gentle asides; em-dashes spotlight dramatic interruptions.',
      'A semicolon NEVER introduces a list (that is the colon’s job!).',
      'Always keep singular units inside hyphenated modifiers ("a three-hour exam", NOT "a three-hours exam").',
    ],
    advantages: [
      'Precision punctuation eliminates comma splices and signals mature editorial command in WAEC Paper 2.',
    ],
    disadvantages: [
      'Sprinkling five em-dashes or semicolons inside one short paragraph looks flashy and forced—use 1–2 deliberately.',
    ],
    table: {
      title: 'Quick Function Contrast: Semicolon, Colon, Dash & Hyphen',
      headers: ['Mark', 'Primary Job', '✓ Correct Example', '✗ Common Blunder'],
      rows: [
        [';', 'Join equal clauses / ; however,', 'It was late; therefore, we left.', 'Using ; before a list'],
        [':', 'Introduce list or explanation', 'Buy three items: pen, ink, ruler.', 'Placing : right after "are / include"'],
        ['—', 'Dramatic pause or aside', 'His secret—if he had one—was focus.', 'Using random multiple dashes per line'],
        ['-', 'Compound modifier before noun', 'a two-year-old child', 'Writing "a two-years-old child"'],
      ],
    },
    diagram: {
      title: 'Punctuation Strength Scale (Softest → Hardest Stop)',
      ascii:
        '  [ , comma ]  <  [ — dash / ( ) ]  <  [ ; semicolon / : colon ]  <  [ . full stop ]\n' +
        '    soft pause      dramatic aside         strong link/reveal        complete stop',
      description: 'Ranking punctuation strength stops comma splices whenever "however/therefore" joins two complete clauses.',
    },
    workedExamples: [
      {
        problem: 'Punctuate cleanly with a semicolon and comma: "The fuel price doubled overnight therefore commuters walked long distances."',
        steps: [
          'Two complete independent clauses joined by conjunctive adverb "therefore".',
          'Put semicolon BEFORE "therefore" and comma AFTER it.',
        ],
        answer: '"The fuel price doubled overnight; therefore, commuters walked long distances."',
      },
      {
        problem: 'Fix ALL colon/hyphen errors: "She bought: a five-years-old laptop, and wrote a highly-detailed report."',
        steps: [
          'Remove colon directly after verb "bought".',
          'Change "five-years-old" → singular "five-year-old".',
          'Remove hyphen after "-ly" adverb ("highly detailed").',
        ],
        answer: '"She bought a five-year-old laptop and wrote a highly detailed report."',
      },
    ],
    keyPoints: [
      'Always put a semicolon BEFORE and comma AFTER "however / therefore / moreover" between two sentences.',
      'Only place a colon after a COMPLETE independent clause—never directly after "is", "are", or "include".',
      'Hyphenate compound adjectives before nouns using singular units ("a ten-minute speech").',
      'Use em-dashes sparingly for crisp dramatic emphasis.',
    ],
    topicSummary:
      'Advanced punctuation separates strong writers from ordinary ones: semicolons unite balanced clauses and clarify complex lists, colons deliver lists or revelations after complete clauses, em-dashes spotlight asides, and hyphens weld compound adjectives while eliminating ambiguity.',
    practiceQuestions: [
      {question: '1. Fix the comma splice using a semicolon: "Traffic choked the bridge, consequently, we arrived late."', answer: '"Traffic choked the bridge; consequently, we arrived late."'},
      {question: '2. Why is "The winners are: Ada, Tolu, and Musa" wrong?', answer: 'A colon must follow a complete clause; delete the colon ("The winners are Ada, Tolu, and Musa.") OR write "Here are the winners: Ada, Tolu, and Musa."'},
      {question: '3. Fix the hyphens: "My brother is twenty three and runs a well known fast food stall."', answer: '"My brother is twenty-three and runs a well-known fast-food stall."'},
      {question: '4. Explain the meaning difference between "re-cover a book" and "recover from malaria".', answer: '"re-cover" = put a new cover back on; "recover" = get well / regain.'},
      {question: '5. Punctuate this nested list clearly: "We visited Enugu Enugu State Ibadan Oyo State and Jos Plateau State."', answer: '"We visited Enugu, Enugu State; Ibadan, Oyo State; and Jos, Plateau State."'},
      {question: '6. State what an ellipsis (...) marks in quoted academic writing.', answer: 'Words deliberately omitted from the original quote (or trailing pause in dialogue).'},
    ],
  },
  {
    id: 'ss2-english-t3-s5',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'english',
    order: 22,
    title: 'Vocabulary: Science, Aviation & ICT',
    summary:
      'High-yield cloze-passage registers for laboratory science, airports/aviation flights, and modern computing/ICT/cybersecurity—mastering exact collocations and distinguishing confusing terms.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Modern WAEC and JAMB cloze passages move far past farms and courts into cutting-edge topics: climate laboratories, international airports, and digital banking apps! Knowing why a plane "taxies" before it "takes off", why a scientist checks a "hypothesis" with a "control", and why a "firewall" differs from "phishing" keeps your technical vocabulary sharp.',
    definitions: [
      {term: 'Hypothesis', meaning: 'A testable, educated prediction proposed before conducting a scientific experiment.'},
      {term: 'Control (Experiment)', meaning: 'An unchanged baseline sample used for comparison so scientists prove only the tested variable caused the observed effect.'},
      {term: 'Taxiing (Aviation)', meaning: 'An aircraft rolling slowly on its wheels along airport lanes between the terminal gate and the runway before take-off or after landing.'},
      {term: 'Turbulence', meaning: 'Sudden, irregular pockets of air currents causing an aeroplane to shake or bump in mid-flight.'},
      {term: 'Phishing (ICT)', meaning: 'Fraudulent emails, texts, or fake websites impersonating banks or companies to trick users into revealing passwords or card PINs.'},
      {term: 'Bandwidth', meaning: 'The maximum rate at which data can travel across an internet connection in a given second (measured in Mbps or Gbps).'},
    ],
    formulas: [
      {label: 'Scientific Method Flow', expression: 'Observation → Hypothesis → Experiment (Control + Variable) → Data Analysis → Conclusion / Theory', notes: 'Wait: "theory" is heavily confirmed, NOT just a wild guess!'},
      {label: 'Air Travel Sequence', expression: 'Check-in → Boarding Pass → Security Check → Departure Lounge → Boarding → Taxi → Take-off → Cruise → Touchdown / Disembark', notes: 'Luggage checked into the belly goes to the "conveyor belt / carousel" at arrivals!'},
    ],
    sections: [
      {
        heading: 'Science & Aviation Registers',
        paragraphs: [
          'Distinguish carefully between everyday word meanings and strict technical usage inside science and aviation passages:',
        ],
        bullets: [
          'SCIENCE: apparatus, beaker, pipette, bunsen burner, microscope, specimen, catalyst (speeds reaction without being used up), solvent/solute, variable, control, empirical, peer review, patent, laboratory.',
          'AVIATION: cockpit (pilots’ cabin), fuselage (main body), tarmac/runway, air-traffic control (ATC) tower, hangar (plane garage!), cabin crew / flight attendant, aisle, overhead locker, altitude, jet lag, turbulence, layover, baggage carousel, Customs & Immigration.',
          '✗ "The pilot parked the jet inside the garage." → ✓ "The pilot parked the jet inside the hangar."',
        ],
      },
      {
        heading: 'ICT, Networking & Cybersecurity Register',
        paragraphs: [
          'Digital-literacy passages test crisp distinctions between hardware, software, networks, and cyber threats:',
        ],
        bullets: [
          'Core computing: hardware vs software, operating system, processor (CPU), algorithm (step-by-step problem rule), cloud storage, server, database, upload (device → internet) vs download (internet → device).',
          'Cybersecurity: malware (harmful software), phishing (fake login scam), firewall (network traffic guard), encryption (scrambling data safely), two-factor authentication (2FA), backup, breach, patch/update.',
          '✗ "Please upload the PDF from Google onto your phone." → ✓ "Please download the PDF from the website onto your phone."',
        ],
      },
    ],
    typesList: [
      {name: 'Science / Lab Register', description: 'Hypothesis, catalyst, variable, specimen, empirical.', example: 'Empirical data confirmed the hypothesis.'},
      {name: 'Aviation Register', description: 'Fuselage, tarmac, hangar, turbulence, disembark.', example: 'Passengers disembarked via the air bridge.'},
      {name: 'ICT / Cyber Register', description: 'Algorithm, encryption, firewall, phishing, bandwidth.', example: 'Encryption shields online banking passwords.'},
    ],
    characteristics: [
      'Use exact verbs: "conduct an experiment", "fasten seatbelts", "clear customs", "encrypt data", "deploy a patch".',
      'Always differentiate "upload" (send up to server) from "download" (pull down to device).',
    ],
    advantages: [
      'Modern technical register mastery prepares students for both WAEC cloze tests and university reading.',
    ],
    disadvantages: [
      'Using casual guesses ("station" instead of "terminal", "virus" for every scam) misses exact cloze credit.',
    ],
    table: {
      title: 'Key Term Contrasts: Science, Aviation & ICT',
      headers: ['Field', 'Term A', 'Term B', 'Exact Difference'],
      rows: [
        ['Science', 'Hypothesis', 'Theory', 'Initial testable prediction / Strongly verified explanation'],
        ['Science', 'Solute', 'Solvent', 'Dissolved substance (salt) / Dissolving liquid (water)'],
        ['Aviation', 'Tarmac / Runway', 'Hangar', 'Paved strip for take-off/landing / Covered aircraft shed'],
        ['Aviation', 'Emigrate / Depart', 'Disembark', 'Board vs leave/exit an aircraft or ship'],
        ['ICT', 'Upload', 'Download', 'Send file to remote server / Receive file to local device'],
        ['ICT', 'Firewall', 'Phishing', 'Security barrier blocking intrusions / Scam stealing passwords'],
      ],
    },
    diagram: {
      title: 'Upload vs Download & Cyber Defence Layer',
      ascii:
        '  [Your Phone]  --- UPLOAD --->   [Cloud Server / Web]\n' +
        '                <-- DOWNLOAD --   (guarded by Firewall + Encryption)',
      description: 'Directional distinction between upload/download and core cybersecurity protections.',
    },
    workedExamples: [
      {
        problem: 'Complete the aviation cloze blanks: "After collecting her (1) ____ pass at check-in, Ada cleared security and boarded. Ten minutes later, the jet rolled onto the (2) ____, accelerated swiftly, and climbed smoothly above mild (3) ____."',
        steps: [
          '(1) Ticket authorizing plane entry → "boarding".',
          '(2) Take-off strip → "runway".',
          '(3) Bumpy air currents → "turbulence".',
        ],
        answer: '(1) boarding; (2) runway; (3) turbulence.',
      },
      {
        problem: 'Fix the ICT mistakes: "I uploaded the bank alert PDF from my email, then got hacked by a firewall message asking for my PIN."',
        steps: [
          'Pulling file from email to device = "downloaded".',
          'Deceptive message stealing PIN = "phishing" (firewall protects you!).',
        ],
        answer: '"I downloaded the bank alert PDF from my email, then nearly fell for a phishing message asking for my PIN."',
      },
    ],
    keyPoints: [
      'Science: testable hypothesis ≠ proven theory; control group isolates the single tested variable.',
      'Aviation: hangar (shelter), cockpit (pilots), fuselage (body), disembark (exit plane), carousel (baggage belt).',
      'ICT: upload (send up) vs download (save down); phishing (scam), malware (harmful code), encryption (scrambling), firewall (blocker).',
    ],
    topicSummary:
      'Science, aviation, and ICT carry sharply defined vocabularies frequently tested in modern cloze passages. Learning workflow sequences and contrasting paired terms (hypothesis/theory, hangar/runway, upload/download, firewall/phishing) ensures confident comprehension across technical prose.',
    practiceQuestions: [
      {question: '1. Differentiate between a "catalyst" and a "specimen" in laboratory science.', answer: 'A catalyst speeds up a chemical reaction without being consumed; a specimen is a sample prepared for inspection/testing.'},
      {question: '2. Name the aircraft section where pilots sit and the shed where planes are serviced.', answer: 'Cockpit (pilots); hangar (service shelter).'},
      {question: '3. What is "jet lag"?', answer: 'Temporary exhaustion and sleep disruption caused by flying quickly across multiple time zones.'},
      {question: '4. Explain "phishing" versus "encryption".', answer: 'Phishing is a scam tricking users into exposing private credentials; encryption scrambles data into secret code to shield it from unauthorized readers.'},
      {question: '5. Choose: "High (bandwidth / fuselage / runway) allows smooth HD video streaming without buffering."', answer: 'bandwidth.'},
      {question: '6. Rewrite accurately: "The crew embarked off the plane after touching up on the garage."', answer: '"The crew disembarked from the plane after touching down on the runway."'},
    ],
  },
  {
    id: 'ss2-english-t3-s6',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'english',
    order: 23,
    title: 'WAEC Essay Marking Criteria',
    summary:
      'Inside the examiner’s red pen: exact breakdown of COEM (Content 10, Organization 10, Expression 20, Mechanical Accuracy 10 = 50 marks), word-count penalties, and how to turn a 26/50 draft into a 40+/50 distinction script.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Would you walk onto a football pitch without knowing how goals are counted? Of course not! Yet thousands of students write WAEC Paper 2 essays never knowing that **Expression alone carries 20 out of 50 marks**—double Content or Organization—and **Mechanical Accuracy deducts ½ mark per slip all the way to zero**! Knowing the exact COEM rubric transforms how you plan, draft, and edit every single essay.',
    definitions: [
      {term: 'COEM Rubric', meaning: 'WAEC’s four-pillar marking scheme for Paper 2 Section A: Content (10), Organization (10), Expression (20), and Mechanical Accuracy (10) = 50 marks total.'},
      {term: 'Content (10 marks)', meaning: 'Measures relevance, completeness, and depth of ideas addressing EVERY part of the chosen prompt.'},
      {term: 'Organization (10 marks)', meaning: 'Measures correct format (letter/article/debate/report), clear paragraphing, logical sequencing, and smooth transitions.'},
      {term: 'Expression (20 marks)', meaning: 'Highest-weighted band! Rewards varied vocabulary, fluent sentence variety, exact idioms/collocations, and tone matching audience.'},
      {term: 'Mechanical Accuracy (10 marks)', meaning: 'Checks spelling, punctuation, capitalization, concord, and basic grammar—losing ½ mark for each ringed error up to 20 slips (= 0/10!).'},
      {term: 'Short-Length Penalty', meaning: 'Proportional deduction imposed when an essay falls noticeably below WAEC’s minimum 450-word requirement (e.g., 300 words slashes Content ceiling!).'},
    ],
    formulas: [
      {label: 'WAEC Paper 2 Essay Score Formula', expression: 'Content (10)  +  Organization (10)  +  Expression (20)  +  Mechanical Accuracy (10)  =  50 Marks', notes: 'Note: 10 careless spelling/comma errors cut M.A. straight from 10 down to 5!'},
      {label: 'Minimum Length Formula (Quick Count)', expression: 'Count words on 3 average lines → avg words/line × total lines ≥ 450 words!', notes: 'Aim safely for 480–550 words — never write 800 sloppy words!'},
    ],
    sections: [
      {
        heading: 'How to Score Maximum Marks Inside Each COEM Pillar',
        paragraphs: [
          'Compare what examiners reward vs what quietly drags scripts into C6 or D7:',
        ],
        bullets: [
          'CONTENT (10): Treat ALL halves of the prompt! On "Causes and Effects of Exam Malpractice", write at least 2 strong causes + 2 clear effects—never drift off-topic!',
          'ORGANIZATION (10): Exact format (addresses, headings, vocatives, bylines), clear topic sentences, balanced paragraph length (avoid 1 giant page-long paragraph!), and strong linkers.',
          'EXPRESSION (20): Rich accurate diction ("exacerbate", "mitigate", "conscientious"), varied sentence openings, zero slang/SMS, appropriate tone.',
          'MECHANICAL ACCURACY (10): Every ringed error (missing full stop, "their/there", "is/are", "definately", comma splice) cuts ½ mark! Writing 500 crisp controlled words beats writing 750 error-packed words every single time!',
        ],
      },
      {
        heading: 'Why Shorter Clean Scripts Often Beat Bloated 800-Word Essays',
        paragraphs: [
          'Read that twice! A student who writes 500 words carefully with 4 tiny errors keeps **8/10** in Mechanical Accuracy. A student who rambles for 850 words without proofreading piles up 24 slips and drops to **0/10**—throwing away 8 full marks instantly! Aim for **480–560 well-edited words**.',
        ],
      },
    ],
    typesList: [
      {name: 'Content (10)', description: 'Answers prompt fully, relevantly, with concrete proof.', example: 'Balanced causes + solutions.'},
      {name: 'Organization (10)', description: 'Exact genre layout + paragraph unity + linkers.', example: 'Two addresses + signed close for formal.'},
      {name: 'Expression (20)', description: 'Biggest slice! Fluent rhythm, tone, precise diction.', example: 'Varied openings + apt idioms.'},
      {name: 'Mechanical Accuracy (10)', description: 'Zero-error polish (−½ per slip).', example: 'Clean spelling, apostrophes, concord.'},
    ],
    characteristics: [
      'A single essay written with WRONG format (e.g., letter addresses on an article) loses Organization AND Content tone marks.',
      'Repeated errors of the SAME misspelling are usually ringed only once per rule or penalized cleanly—still, learn high-frequency spellings cold!',
    ],
    advantages: [
      'Understanding COEM shifts focus from blindly "filling pages" to maximizing Expression and protecting Mechanical Accuracy.',
    ],
    disadvantages: [
      'Writing under 450 words caps achievable Content and Mechanical Accuracy scores steeply.',
    ],
    table: {
      title: 'WAEC COEM Marking Rubric Breakdown (50 Marks Total)',
      headers: ['Criterion', 'Max Marks', 'What Earns Top Band (80%+)', 'What Triggers Heavy Deductions'],
      rows: [
        ['Content', '10', 'Every prompt requirement richly developed', 'Off-topic drift, ignoring half of prompt, <450 words'],
        ['Organization', '10', 'Exact format, clear paragraphs, transitions', 'Wrong letter/article format, wall-of-text paragraph'],
        ['Expression', '20', 'Vivid varied sentences, exact register', 'Slang, flat repetition, robotic "Also... Also..."'],
        ['Mechanical Accuracy', '10', '≤4 minor slips across 500 words', 'Comma splices, concord errors, spelling slips (−½ each)'],
      ],
    },
    diagram: {
      title: 'Proportional Weight of the 50-Mark Essay Rubric',
      ascii:
        '  EXPRESSION (20)           [====================]  40%\n' +
        '  CONTENT (10)              [==========]            20%\n' +
        '  ORGANIZATION (10)         [==========]            20%\n' +
        '  MECHANICAL ACCURACY (10)  [==========]            20%',
      description: 'Visualizing weight shows Expression holds 40% of total essay marks while Mechanical Accuracy acts as a strict precision multiplier.',
    },
    workedExamples: [
      {
        problem: 'Estimate Mechanical Accuracy out of 10 if a 500-word script contains 12 ringed distinct errors (wrong concord, comma splices, misspellings).',
        steps: [
          'Standard deduction = ½ mark per error.',
          '12 × 0.5 = 6 marks lost.',
          '10 − 6 = 4 / 10 remaining.',
        ],
        answer: '4 / 10 (fixing just 8 slips in 5-minute proofreading jumps it straight to 8 / 10!).',
      },
      {
        problem: 'Diagnose which COEM pillar drops most when a student submits a 500-word essay with zero spelling errors, great grammar, yet writes about "Advantages of Mobile Phones" when asked for "Causes of Road Accidents".',
        steps: [
          'Completely off-topic → Content drops near 0/10 (and Organization/Expression are capped heavily under WAEC irrelevance rules!).',
        ],
        answer: 'Content suffers catastrophically (and pulls total essay marks sharply down—always verify prompt relevance first!).',
      },
    ],
    keyPoints: [
      'COEM = Content (10) + Organization (10) + Expression (20) + Mechanical Accuracy (10) = 50 marks.',
      'Expression is worth 40% of the essay—invest in varied sentences and sharp vocabulary.',
      'Aim for 480–550 well-proofread words; never pad carelessly to 800 words and rack up −½ deductions.',
      'Never write below 450 words—always count average words/line × total lines!',
    ],
    topicSummary:
      'Knowing WAEC’s COEM rubric lets students play to win: address every prompt requirement (Content 10), follow exact layout and paragraph flow (Organization 10), elevate diction and sentence variety (Expression 20), and protect 500 clean words through 5-minute proofreading (Mechanical Accuracy 10).',
    practiceQuestions: [
      {question: '1. State all four components of WAEC’s COEM essay marking scheme and their mark allocations.', answer: 'Content (10), Organization (10), Expression (20), Mechanical Accuracy (10) — total 50 marks.'},
      {question: '2. Which single pillar carries the highest weight in Paper 2 Section A?', answer: 'Expression (20 out of 50 marks — 40%).'},
      {question: '3. Explain the risk of writing an 850-word unproofread essay instead of a crisp 520-word edited essay.', answer: 'Longer unedited text multiplies chances of ringed mechanical errors (−½ mark each), quickly wiping out Mechanical Accuracy.'},
      {question: '4. How can you estimate word count fast inside an exam without counting every single word?', answer: 'Count words on 3 average lines, take the mean, and multiply by total lines written (aim safely ≥ 480).'},
      {question: '5. State two slips commonly ringed under Mechanical Accuracy.', answer: 'Comma splices, subject–verb concord errors, missing full stops/apostrophes, spelling/homophone errors, wrong tense shifts.'},
      {question: '6. If a prompt specifies "Write to the Editor of a national newspaper", which COEM band penalizes omitting the Editor’s address?', answer: 'Organization (wrong format/layout).'},
    ],
  },
  {
    id: 'ss2-english-t3-s7',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'english',
    order: 24,
    title: 'SS2 Full English Practice Exam',
    summary:
      'Comprehensive end-of-SS2 integrated mock exam testing Complex Clauses, Subjunctives, Register (Publishing/Gov/Trade/Science/ICT), Advanced Indirect/Passive Voice, Consonant Clusters, Long-Word Stress, Inference, Punctuation, and Summary—with full answer keys.',
    readMinutes: 25,
    notes: [],
    introduction:
      'You have completed all 24 chapters of SS2 English Language! This final capstone practice exam blends Paper 1 (Grammar, Subjunctives, Idioms, Register), Paper 2 (Clause Parsing, Critical Reading, Summary, Essay Format), and Paper 3 (Clusters, Multi-Syllable Stress, Vowel Traps) so you step into SS3 WAEC/JAMB exam year confident and battle-tested.',
    definitions: [
      {term: 'Capstone Assessment', meaning: 'A cumulative full-syllabus examination verifying cross-term integration before advancing to the terminal SS3 exam class.'},
      {term: 'Cross-Paper Audit', meaning: 'Checking accuracy percentages separately across Grammar/Lexis, Comprehension/Summary, Writing Format, and Oral English to target SS3 revision.'},
      {term: 'Self-Grading Check', meaning: 'Marking answers strictly against exact key criteria (tense match, own words, zero lifting, exact clause labels) rather than generous guessing.'},
      {term: 'High-Yield Target Area', meaning: 'Syllabus topics appearing almost annually in WAEC/JAMB (concord, subjunctives, appositive noun clauses, suffix stress, formal formats, COEM).'},
      {term: 'Exam Stamina', meaning: 'Ability to sustain crisp spelling, clear handwriting, and alert error-spotting right through the final 30 minutes of a long paper.'},
    ],
    formulas: [
      {label: 'SS3 Readiness Benchmark', expression: 'Section A (≥8/10)  +  Section B Comp/Summary (≥8/10)  +  Section C Orals (≥5/6)  →  Distinction Track!', notes: 'Revisit any SS2 topic where you miss 2+ items.'},
    ],
    sections: [
      {
        heading: 'Section A — Integrated SS2 Grammar, Subjunctives, Idioms & Register',
        paragraphs: [
          'Answer mentally or on paper first, then verify against the concise keys right below:',
        ],
        bullets: [
          'Q1: It is high time the council ____ (repair / repaired / repairs) the drainage. → ✓ repaired.',
          'Q2: She suggested ____ (him to take / taking) the earlier train. → ✓ taking.',
          'Q3: The rumour [that the coach resigned] shook the squad. Name & function? → ✓ Noun clause, in apposition to the noun "rumour".',
          'Q4: He turned a deaf ear = ? → ✓ deliberately ignored.',
          'Q5: Difference between a "bill" and an "Act"? → ✓ Draft law debated vs signed official law.',
          'Q6: Fix punctuation: "Prices doubled, however, customers kept buying." → ✓ "Prices doubled; however, customers kept buying."',
        ],
      },
      {
        heading: 'Section B — Oral English, Critical Reading & Summary Drill',
        paragraphs: [
          'MINI PASSAGE: "Across five regional airports last quarter, baggage delays sparked heated passenger frustration. Investigations blamed outdated conveyor belts alongside acute staff shortages during evening rush hours. Airport authorities responded swiftly by installing automated scanners and recruiting forty extra baggage handlers."',
        ],
        bullets: [
          'Q7 (Cluster): How many consonants start "street" and "climb"? → ✓ 3 (/str/) and 2 (/kl/).',
          'Q8 (Stress): Mark stress in "ceremony" and "administrator". → ✓ CE-re-mo-ny; ad-MIN-is-tra-tor.',
          'Q9 (Vowel): Odd one out: blood, rough, young, foot, flood. → ✓ foot (/ʊ/; others /ʌ/).',
          'Q10 (Summary — 2 causes + 1 action, 1 sentence each): (a) Old conveyor belts slowed luggage handling. (b) Too few workers were available during busy evenings. (c) Authorities upgraded scanners and hired additional staff.',
        ],
      },
    ],
    typesList: [
      {name: 'Paper 1 Drills', description: 'Subjunctives, idioms, register, punctuation, reporting verbs.', example: 'suggested doing, It’s high time we left.'},
      {name: 'Paper 2 Drills', description: 'Appositive noun clauses, critical reading, COEM, multi-para summary.', example: '1 complete own-word sentence per point.'},
      {name: 'Paper 3 Drills', description: 'Clusters, multi-syllable stress, 44-sound anomalies.', example: 'CE-re-mo-ny, suite=sweet, exact /gz/.'},
    ],
    characteristics: [
      'True exam readiness tests mixed topics unpredictably rather than repeating one chapter’s rule ten times.',
    ],
    advantages: [
      'Exposes exact blind spots before the intense SS3 WAEC/JAMB mock season begins.',
    ],
    disadvantages: [
      'Skimming the answer key passively produces zero gain—cover answers and commit on paper first!',
    ],
    table: {
      title: 'SS2 → SS3 Mastery Checklist by Syllabus Domain',
      headers: ['Domain', 'Key SS2 Skills Completed', 'SS3 Next Step'],
      rows: [
        ['Grammar & Clauses', 'Complex noun/appositive clauses, subjunctives, reporting patterns', 'Rapid error spotting & mixed drills'],
        ['Writing Genres', 'Debate, ceremonial speech, formal report, Letter to Editor, COEM', 'Final polish & 45-min timed WAEC essays'],
        ['Reading & Summary', 'Tone/mood/bias, fallacies, multi-paragraph synthesis', 'Timed WAEC/JAMB speed passages'],
        ['Oral English', 'Clusters, 44-sound anomalies, 3–5 syllable stress', 'Full 60-item Paper 3 mock'],
      ],
    },
    diagram: {
      title: 'SS2 Complete Mastery Bridge to SS3',
      ascii:
        '  [Term 1: Clauses, Subjunctives, Clusters, Tone]\n' +
        '       +  [Term 2: Debates, Speeches, Idioms, Variety]\n' +
        '       +  [Term 3: Reports, Long Stress, Fallacies, COEM]\n' +
        '                         ==>\n' +
        '              READY FOR SS3 WAEC & JAMB MASTERY!',
      description: 'Every major writing genre, grammar rule, and oral skill locks into place ahead of SS3.',
    },
    workedExamples: [
      {
        problem: 'Spot and fix ALL FOUR errors in: "I would rather you come earlier, because the firewall stole my password when I uploaded the PDF from the website."',
        steps: [
          '"would rather + different subject (you)" → past subjunctive "came".',
          '"firewall" protects networks → phishing scam stole the password.',
          'Pulling file FROM a website to device → "downloaded" (not "uploaded").',
        ],
        answer: '"I would rather you came earlier, because a phishing scam stole my password when I downloaded the PDF from the website."',
      },
      {
        problem: 'Identify the fallacy and rewrite fairly: "One mechanic cheated my uncle, so all mechanics are crooks."',
        steps: [
          'Fallacy: hasty generalization from one case to an entire profession.',
          'Reframe accurately and fairly.',
        ],
        answer: 'Hasty generalization. Fair version: "One dishonest mechanic cheated my uncle, reminding us to check reputable references before repairs."',
      },
    ],
    keyPoints: [
      'Grade yourself honestly on mixed mock questions to spot weak chapters immediately.',
      'Protect Expression (20/50) and Mechanical Accuracy (10/50) in every SS3 essay practice.',
      'Drill high-yield traps: It is high time + V₂, suggest + -ing, appositive that-clauses, ; however,, CE-re-mo-ny.',
      'Never stop reading widely outside exam syllabuses—fluency compounds daily.',
    ],
    topicSummary:
      'This comprehensive SS2 English mock validates full readiness across complex clauses, subjunctives, reporting patterns, registers, advanced punctuation, persuasive writing, critical reading, multi-paragraph summary, consonant clusters, and multisyllabic stress ahead of SS3 WAEC and JAMB.',
    practiceQuestions: [
      {question: '1. Choose: "Neither the teacher nor the students (is / are) aware that ten kilometres (is / are) too far to trek."', answer: '"are" (proximity: students); "is" (single distance).'},
      {question: '2. Rewrite using impersonal passive: "People believe that the ancient bronze dates to 1200 AD."', answer: '"It is believed that the ancient bronze dates to 1200 AD." / "The ancient bronze is believed to date to 1200 AD."'},
      {question: '3. Fix parallelism & hyphen: "She likes hiking, swimming, and to read twenty four page novels."', answer: '"She likes hiking, swimming, and reading twenty-four-page novels."'},
      {question: '4. Which word rhymes with "s**ui**te": (A) flute (B) suit (C) beat (D) sweet?', answer: '(D) sweet (/swiːt/).'},
      {question: '5. State the difference between "ad hominem" and "false dilemma".', answer: 'Ad hominem attacks the speaker instead of the claim; false dilemma falsely limits choices to two extremes.'},
      {question: '6. Rewrite objectively as a formal report finding: "The stupid driver flew recklessly into the stall."', answer: '"At high speed, the driver lost control of the vehicle and collided with the roadside stall."'},
    ],
  },
];
