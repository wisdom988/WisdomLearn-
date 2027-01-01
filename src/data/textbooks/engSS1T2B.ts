import type {LessonTopic} from '../../types';

export const ENG_SS1_T2B_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-english-t2-s4',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'english',
    order: 13,
    title: 'Formal Letters (Application & Complaint)',
    summary:
      'Complete WAEC two-address formal letter format, title capitalization rules, zero contractions, polite objective register, "Yours faithfully" + signature + full name, and a full model formal complaint letter.',
    readMinutes: 21,
    notes: [],
    introduction:
      'Formal letters speak to authority—principals, editors, commissioners, local government chairmen, and company managers—to apply for jobs, complain about broken public infrastructure, or request official action. Every single formatting element in a formal letter earns strict WAEC marks, and a single slip such as forgetting the recipient’s address, using contractions like "can’t", or signing "Yours sincerely" after "Dear Sir," drops your score immediately.',
    definitions: [
      {term: 'Formal Letter', meaning: 'An official business or public correspondence addressed to a person in authority or an organization, written in impersonal, courteous Standard English.'},
      {term: 'Inside (Recipient’s) Address', meaning: 'The official title and mailing address of the person receiving the letter, positioned on the left margin just below the date line.'},
      {term: 'Subject Heading (Title)', meaning: 'A concise single-line summary of the letter’s purpose placed below "Dear Sir,", written either in ALL CAPITALS (no underline) or Title Case (neatly underlined).'},
      {term: 'Impersonal Register', meaning: 'Objective, unemotional, polite vocabulary avoiding slang, nicknames, jokes, contractions, and abusive accusations.'},
      {term: 'Signature Block', meaning: 'The mandatory three-part formal closing: "Yours faithfully,", handwritten signature, and full name on the line beneath.'},
      {term: 'Action Request (Closing)', meaning: 'A concise final paragraph politely stating the concrete remedy, interview, or response expected from the recipient.'},
    ],
    formulas: [
      {label: 'Formal Letter Layout Order', expression: 'Writer Address + Date (right) → Recipient Address (left) → Dear Sir/Madam, → HEADING → Body (no slang/contractions) → Yours faithfully, + Signature + Full Name', notes: 'Two addresses + heading + signature + full name = full format marks!'},
      {label: 'Heading Rule', expression: 'ALL CAPITALS (not underlined)  OR  Initial Capitals (underlined)', notes: 'Never combine ALL CAPS with underline unless required by house style; WAEC accepts either clean option.'},
      {label: 'Salutation ↔ Close Pairing', expression: 'Dear Sir, / Dear Madam,  ↔  Yours faithfully,  (NEVER Yours sincerely!)', notes: 'Signature + Full Name ALWAYS follow "Yours faithfully,".'},
    ],
    sections: [
      {
        heading: 'Application vs Complaint Letters: Exact Rules & Tone',
        paragraphs: [
          'In an application letter, highlight qualifications, relevant experience, integrity, and availability for an interview—confidently without boasting. In a complaint letter, present verifiable facts (dates, locations, consequences), remain calm and respectful even when frustrated, and propose a practical solution.',
        ],
        bullets: [
          '✗ Contractions forbidden: "I’m writing because you haven’t fixed our road." → ✓ "I am writing to draw your attention to the deteriorating condition of our road."',
          '✗ Abusive/emotional complaint: "Your lazy workers cheated us!" → ✓ "Despite repeated reports, the faulty transformer has remained unrepaired for three weeks."',
          '✗ Missing recipient address or signature loses instant format marks.',
          '✗ Greeting trap: "Dear Sir/Madam," is safer than assuming gender unless the title names a man or woman specifically.',
        ],
      },
      {
        heading: 'Full Model Formal Complaint Letter (WAEC Distinction Standard)',
        paragraphs: [
          'Prompt: Write a letter to the Chairman of your Local Government Area complaining about the lack of streetlights and drainage along the road leading to your school.',
          '                                                    22, Unity Avenue,\n                                                    Owerri North,\n                                                    Imo State.\n                                                    14th February, 2026.\nThe Chairman,\nOwerri North Local Government Area,\nImo State.\n\nDear Sir,\n\n            REQUEST FOR STREETLIGHTS AND DRAINAGE ALONG COLLEGE ROAD\n\n     I am writing on behalf of the residents and students of College Road to draw your urgent attention to the poor condition of the access road leading to Government Secondary School, Owerri. The absence of streetlights and covered drainage has created serious safety and health hazards for our community.\n     First, because the two-kilometre stretch has no functional streetlights, evening commuters and students returning from extra lessons walk in total darkness. Over the past two months alone, three pedestrians suffered minor injuries after stepping into unmarked potholes, and two residents reported phone snatchings near the junction.\n     Furthermore, the lack of concrete drainage channels causes rainwater to pool across the carriageway throughout the rainy season. Stagnant water not only weakens the asphalt surface but also breeds mosquitoes, exposing schoolchildren and nearby families to frequent bouts of malaria. Local traders similarly lose patronage whenever muddy floods block shop entrances.\n     We therefore appeal respectfully to your office to install solar-powered streetlights along College Road and clear and construct proper concrete drains before the peak rains begin. A prompt inspection by your Works Department will confirm the urgency of these repairs. We remain grateful for your continued commitment to community development.\n                                                    Yours faithfully,\n                                                    [Signature]\n                                                    Chidinma Okafor.',
        ],
      },
    ],
    typesList: [
      {name: 'Letter of Application', description: 'Seeks employment, scholarship, or admission; emphasizes qualifications and suitability.', example: 'APPLICATION FOR THE POST OF LIBRARY ASSISTANT.'},
      {name: 'Letter of Complaint', description: 'Reports poor service, defective goods, or civic hazards politely and requests redress.', example: 'COMPLAINT ABOUT IRREGULAR ELECTRICITY SUPPLY.'},
      {name: 'Letter to the Editor', description: 'Raises public concern in a newspaper; addressed "The Editor," with writer’s name/town at close.', example: 'THE MENACE OF PLASTIC WASTE IN OUR MARKETS.'},
    ],
    characteristics: [
      'Contains TWO addresses (writer’s top-right, recipient’s flush left below date).',
      'Contains NO personal pleasantries ("How are you and your wife?"). Jump straight to the business purpose!',
      'Every contraction (don’t, can’t, I’m, won’t) is expanded (do not, cannot, I am, will not).',
    ],
    advantages: [
      'Clear, predictable structure lets prepared students lock down high marks reliably in Paper 2.',
    ],
    disadvantages: [
      'Forgetting the signature, mixing salutations, or slipping into angry colloquial language causes severe marks loss.',
    ],
    table: {
      title: 'Formal vs Informal Letter Checklist',
      headers: ['Element', 'Informal Letter', 'Formal Letter'],
      rows: [
        ['Addresses', '1 (Writer only)', '2 (Writer + Recipient)'],
        ['Opening Pleasantries', 'Yes ("How is everyone?")', 'NO — go straight to purpose'],
        ['Subject Heading', 'No', 'YES (Caps OR underlined Title Case)'],
        ['Contractions / Slang', 'Contractions OK; no SMS', 'Strictly NO contractions, NO slang'],
        ['Complimentary Close', 'Yours ever / Yours sincerely', 'Yours faithfully, (with Dear Sir/Madam)'],
        ['Closing Sign-Off', 'First name only', 'Signature + Full Name'],
      ],
    },
    diagram: {
      title: 'Complete WAEC Formal Letter Layout Blueprint',
      ascii:
        '                                         [Writer Address + Date]\n' +
        '  [Recipient Title & Address]\n' +
        '  Dear Sir,\n' +
        '          SUBJECT HEADING IN CAPITALS (NO PERIOD)\n' +
        '     Para 1: Purpose of writing (immediate, zero pleasantries)\n' +
        '     Para 2–3: Evidence, facts, impact / qualifications\n' +
        '     Para 4: Polite concrete request / next step\n' +
        '                                         Yours faithfully,\n' +
        '                                         [Signature]\n' +
        '                                         Full Name.',
      description: 'Visual map showing every obligatory structural feature checked by WAEC markers on formal letters.',
    },
    workedExamples: [
      {
        problem: 'Spot and fix FIVE errors in this formal opening: "Dear Sir, How are you doing? I’m writing coz your staff didn’t deliver my books. COMPLAINT ABOUT BOOKS."',
        steps: [
          '1. Delete pleasantry "How are you doing?" (inappropriate in formal letter).',
          '2. Expand contraction "I’m" → "I am", "didn’t" → "did not".',
          '3. Replace slang "coz" → "because".',
          '4. Place the heading BEFORE paragraph 1, directly below "Dear Sir,".',
          '5. Replace vague heading with specific: "COMPLAINT ABOUT UNDELIVERED TEXTBOOKS".',
        ],
        answer: '"Dear Sir,\nCOMPLAINT ABOUT UNDELIVERED TEXTBOOKS\nI am writing to report that the textbooks I ordered on 3rd January have not yet been delivered."',
      },
      {
        problem: 'Write a crisp closing paragraph for a job application letter as a part-time computer clerk.',
        steps: [
          'Express readiness for an interview and reference attached CV/certificates.',
          'Use formal, courteous wording with zero contractions.',
        ],
        answer: '"I have enclosed copies of my SSCE results and computer-literacy certificate for your consideration. I would welcome the opportunity to attend an interview at your earliest convenience. Thank you for your time."',
      },
    ],
    keyPoints: [
      'Always include TWO addresses, a crisp subject heading, zero pleasantries, zero contractions, and "Yours faithfully," + signature + full name.',
      'Never sign "Yours sincerely" after "Dear Sir/Madam,".',
      'Present complaints with calm facts (dates, counts, impact) and a practical request for action.',
      'Check minimum length (450 words in WAEC Paper 2) and keep every paragraph focused on one point.',
    ],
    topicSummary:
      'Formal application and complaint letters require a two-address structure, crisp heading, formal impersonal prose with zero contractions or pleasantries, factual body paragraphs, a polite closing request, and a signed "Yours faithfully" sign-off bearing your full name.',
    practiceQuestions: [
      {question: '1. Why must "How is your family?" never open a formal letter to a school principal?', answer: 'Formal letters are strictly business-oriented and impersonal; personal pleasantries waste space and violate formal tone.'},
      {question: '2. State the two acceptable ways to format a formal letter subject heading.', answer: 'Either ALL CAPITAL LETTERS with no underlining, or Title Case (initial capitals) neatly underlined—with no trailing full stop.'},
      {question: '3. Correct: "Yours’ faithfully, Ada." (written after "Dear Madam," to a bank manager).', answer: '"Yours faithfully,\n[Signature]\nAda Eze." (No apostrophe in Yours, include signature and full name.)'},
      {question: '4. Give two differences between a letter of application and a letter of complaint.', answer: 'Application highlights credentials, experience, and interview readiness to secure a role; complaint presents factual service/safety problems calmly and requests a specific remedy.'},
      {question: '5. Rewrite without contractions or slang: "I can’t believe you guys haven’t replied to my mail."', answer: '"I am concerned that I have not yet received a response to my previous letter."'},
      {question: '6. Who is the proper inside recipient for a letter protesting noisy nightlife in your neighbourhood?', answer: 'The Local Government Chairman, the Divisional Police Officer (DPO), or the Editor of a national newspaper.'},
    ],
  },
  {
    id: 'ss1-english-t2-s5',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'english',
    order: 14,
    title: 'Article Writing for Publications',
    summary:
      'Format and style of articles for school magazines and national newspapers, catchy headlines, bylines, engaging lead paragraphs, balanced arguments, and a complete model newspaper article.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Unlike a letter—which addresses one specific official directly—an article speaks to thousands of public readers in a school magazine, campus journal, or national newspaper. Many WAEC candidates mistakenly add addresses and "Dear Editor," when asked to write an article for publication, instantly throwing away format marks! This chapter shows the exact headline + body + byline format and engaging journalistic style.',
    definitions: [
      {term: 'Article for Publication', meaning: 'A factual, persuasive, or informative essay written for a newspaper, magazine, or journal readership—with a catchy title and writer’s byline, but NO addresses or salutation.'},
      {term: 'Headline (Title)', meaning: 'A punchy, clear phrase at the top summarizing the article’s core angle to attract readers immediately.'},
      {term: 'Byline', meaning: 'The credit line naming the writer (and optionally school/town) placed directly below the headline or at the bottom-right end of the article.'},
      {term: 'Lead (Hook) Paragraph', meaning: 'The opening paragraph designed to arrest reader attention with a vivid statistic, question, scene, or striking statement while introducing the central thesis.'},
      {term: 'Public Audience Register', meaning: 'Lively, lucid Standard English accessible to educated general readers—more vivid than a dry memo, yet cleaner and more formal than slang.'},
      {term: 'Call to Action', meaning: 'A concrete concluding appeal telling readers, parents, schools, or authorities exactly what practical steps to take.'},
    ],
    formulas: [
      {label: 'Article Format Rule', expression: 'HEADLINE (no address!) → Hook Lead → 3–4 Sub-Points with Evidence → Solution / Call to Action → Byline (Full Name, Town/School)', notes: 'NEVER add "Dear Editor," or "Yours faithfully," in an article!'},
      {label: 'Paragraph Power Pattern', expression: 'Topic Sentence → Real Example / Statistic → Consequence → Link to Next Point', notes: 'Prevents vague, repetitive filler paragraphs.'},
    ],
    sections: [
      {
        heading: 'Article vs Letter to the Editor: Don’t Mix Formats!',
        paragraphs: [
          'The single biggest trap in WAEC Paper 2 is confusing "Write an article suitable for publication in a national newspaper" with "Write a letter to the Editor". An article has ZERO addresses, ZERO date in the corner, ZERO "Dear Sir", and ZERO "Yours faithfully". Put a strong title at the top and sign your full name + school/city at the bottom (or right beneath the title).',
        ],
        bullets: [
          '✓ Good headline: "SOLAR POWER: A BRIGHT ANSWER TO NIGERIA’S CLASSROOM DARKNESS"',
          '✗ Weak headline: "My Essay on Light"',
          '✓ Good hook: "Every evening after six, millions of bright Nigerian students put away their textbooks—not from laziness, but because the bulb overhead flickers out."',
          '✓ Byline placement (WAEC-accepted): bottom-right, e.g., "Amina Bello, Government College, Kaduna."',
        ],
      },
      {
        heading: 'Model School-Magazine Article (Compact Exemplary Draft)',
        paragraphs: [
          '           READING BEYOND EXAM SYLLABUSES: A HABIT WORTH BUILDING\n\n     Every term, library shelves inside our school stand almost untouched while students crowd exclusively around photocopied past questions. Yet the classmates who write the sharpest essays and speak most fluently during debates share one quiet secret: they read widely outside exam syllabuses.\n     First, pleasure reading grows vocabulary effortlessly. Meeting unfamiliar words inside an exciting biography or novel locks in both spelling and real context far better than memorizing cold dictionary lists. In addition, exposure to varied writers improves paragraph flow, punctuation sense, and empathy for other viewpoints.\n     Admittedly, smartphones and short videos compete fiercely for students’ spare hours. However, devoting just twenty minutes before bed to a good book costs nothing and steadily rebuilds deep concentration—the exact skill needed to finish a 450-word essay calmly under exam clocks.\n     Let us revive our school reading culture starting this term: teachers can recommend one engaging book monthly, prefects can host short Friday book chats, and every student can carry a novel beside their calculator. Open a book today; your future mind will thank you.\n\n                                                    Emeka Obi,\n                                                    SS1A, Unity College, Awka.',
        ],
      },
    ],
    typesList: [
      {name: 'Expository / Informative Article', description: 'Explains a trend, health issue, or technology objectively with examples.', example: 'Understanding Renewable Energy in Schools.'},
      {name: 'Persuasive / Opinion Article', description: 'Takes a clear stand and urges policy or habit change.', example: 'Why Every School Needs a Functional Science Lab.'},
      {name: 'Feature / Cultural Article', description: 'Vivid portrait of a local festival, inspiring leader, or heritage craft.', example: 'Preserving Pottery Traditions in Suleja.'},
    ],
    characteristics: [
      'Speaks to a broad readership ("citizens", "parents", "fellow students", "we"), never just one individual.',
      'Uses balanced transitions (furthermore, however, consequently, in addition) to guide readers effortlessly.',
      'Ends with a concrete, realistic recommendation or call to action rather than abrupt stopping.',
    ],
    advantages: [
      'Flexible tone lets you blend factual reasoning with vivid everyday examples and rhetorical questions.',
      'No address/salutation traps once you remember: Title + Body + Byline only!',
    ],
    disadvantages: [
      'Accidentally adding addresses or "Yours faithfully" turns an article into a wrong-format letter and loses marks.',
      'Preachy, vague generalizations without real examples feel flat to examiners.',
    ],
    table: {
      title: 'Article for Publication vs Letter to the Editor',
      headers: ['Feature', 'Article for Publication', 'Letter to the Editor'],
      rows: [
        ['Writer’s Address?', 'NO', 'YES (top-right + date)'],
        ['Recipient’s Address?', 'NO', 'YES ("The Editor, ...")'],
        ['Salutation ("Dear Sir,")', 'NO', 'YES'],
        ['Title / Headline', 'YES (catchy & clear)', 'YES (formal heading)'],
        ['Complimentary Close', 'NO ("Yours faithfully" wrong!)', 'YES ("Yours faithfully,")'],
        ['Writer Credit', 'Full name + school/city (Byline)', 'Signature + Full Name + Town'],
      ],
    },
    diagram: {
      title: 'Four-Block Magazine Article Blueprint',
      ascii:
        '  +----------------------------------------------------+\n' +
        '  |       CATCHY HEADLINE IN CAPITALS / TITLE CASE     |\n' +
        '  +----------------------------------------------------+\n' +
        '  | 1. HOOK LEAD  : Vivid scene/stat + clear main idea |\n' +
        '  | 2. BODY (2–3) : Causes / benefits / real examples  |\n' +
        '  | 3. COUNTER    : Brief opposing view + reply        |\n' +
        '  | 4. ACTION END : Practical solutions + memorable end|\n' +
        '  +----------------------------------------------------+\n' +
        '                                 Full Name, School/Town',
      description: 'Clean publication layout separating article writing strictly from formal letter formats.',
    },
    workedExamples: [
      {
        problem: 'Identify THREE format mistakes in a student’s "article" that starts with "12 Broad St, Lagos. The Editor, Punch Newspaper. Dear Sir," and ends "Yours faithfully, Tunde."',
        steps: [
          'Articles take NO writer or recipient address.',
          'Articles take NO "Dear Sir," salutation.',
          'Articles take NO "Yours faithfully," close—replace with headline at top and byline (Full Name + Town/School) at end.',
        ],
        answer: 'Remove both addresses, salutation, and "Yours faithfully"; add a crisp headline at top and write "Tunde Ade, Lagos." at bottom-right.',
      },
      {
        problem: 'Upgrade this weak opening sentence into an engaging article lead on plastic litter: "Plastic waste is a very bad thing in Nigeria today."',
        steps: [
          'Replace vague adjective "very bad thing" with a vivid concrete image.',
          'Connect directly to everyday reader experience and state the problem cleanly.',
        ],
        answer: '"After every heavy downpour, blocked gutters overflow across our streets—choked not by mud alone, but by thousands of discarded sachet-water wrappers and plastic bottles."',
      },
    ],
    keyPoints: [
      'NO addresses, NO date block, NO "Dear Sir," and NO "Yours faithfully," in an article for publication.',
      'Always include a crisp headline and your full name + school/city as byline.',
      'Open with a vivid hook, prove each body paragraph with specific examples, and end with practical solutions.',
      'Match audience: "fellow students" for school magazines; "citizens / government / parents" for national newspapers.',
    ],
    topicSummary:
      'An article for publication informs or persuades a broad readership using a punchy headline, engaging hook lead, evidence-backed paragraphs, concrete call to action, and writer’s byline (full name + school or city)—strictly omitting letter addresses, salutations, and "Yours faithfully".',
    practiceQuestions: [
      {question: '1. State the exact difference in format between a newspaper article and a letter to the editor.', answer: 'A letter to the editor uses two addresses, date, "Dear Sir,", heading, and "Yours faithfully," + signature. An article uses only a headline, body paragraphs, and a byline (full name + school/town).'},
      {question: '2. Turn "Social media has advantages and disadvantages" into a lively newspaper headline.', answer: 'Example: "DOUBLE-EDGED SCREEN: BALANCING SOCIAL MEDIA BENEFITS AND DISTRACTIONS FOR YOUTHS"'},
      {question: '3. Where should your byline appear in a school magazine article?', answer: 'Either directly beneath the headline or at the bottom-right corner after the final paragraph (including class/school or town).'},
      {question: '4. Give two ways to make an article introduction hook the reader immediately.', answer: 'Open with a striking real-life scene/anecdote, a surprising fact/statistic, or a thought-provoking rhetorical question.'},
      {question: '5. Why should you include realistic solutions in the final paragraph of a problem-focused article?', answer: 'Public articles aim to inform and drive positive action; merely complaining without constructive suggestions weakens persuasiveness and content marks.'},
      {question: '6. Correct this magazine closing: "Yours ever, Bolu."', answer: 'Remove "Yours ever," and write full name + class/school: "Boluwaji Adeyemi, SS1B, Unity High School."'},
    ],
  },
  {
    id: 'ss1-english-t2-s6',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'english',
    order: 15,
    title: 'WAEC Summary Skills Intro',
    summary:
      'Core rules of WAEC Paper 2 Section C summary: reading for topic sentences, stripping examples/illustrations/repetitions, writing strict own-word complete sentences, avoiding mindless lifting, and a full worked passage.',
    readMinutes: 20,
    notes: [],
    introduction:
      'Summary carries 30 full marks in WAEC Paper 2—and smart students earn 24 to 30 out of 30 simply by obeying four ironclad rules! Examiners do NOT want poetic rewriting or long copied chunks; they want ONLY the exact core points stated cleanly in brief, grammatically complete sentences using your own words.',
    definitions: [
      {term: 'Summary', meaning: 'A brief, accurate restatement of ONLY the main ideas of a passage, expressed in complete grammatical sentences using one’s own words.'},
      {term: 'Topic Sentence', meaning: 'The single key sentence (usually first or second in a paragraph) that states that paragraph’s central idea.'},
      {term: 'Mindless Lifting', meaning: 'Copying whole sentences or long word-for-word strings directly from the passage into a summary answer—heavily penalized by WAEC examiners.'},
      {term: 'Preamble', meaning: 'A short opening phrase introducing a list of bulleted/numbered summary sentences so each point reads cleanly as a complete sentence (e.g., "The causes of flooding are that...").'},
      {term: 'Irrelevant Detail', meaning: 'Examples, statistics, rhetorical stories, similes, parentheses, and repetitions that illustrate a main point and must be stripped out of summaries.'},
      {term: 'Over-Length / Double-Point Penalty', meaning: 'Losing marks for writing two sentences when asked for ONE, or packing an extra unrequested point that drags in error.'},
    ],
    formulas: [
      {label: 'The 4-Step WAEC Summary Method', expression: 'Read Questions First → Underline Topic Sentences → Delete Examples/Stats → Rewrite 1 Point = 1 Complete Sentence', notes: 'Never write phrases without a finite verb!'},
      {label: 'Preamble Check Rule', expression: '[Preamble] + [each numbered point] MUST form a smooth grammatical sentence!', notes: 'e.g., "Students fail because (a) they neglect regular revision."'},
    ],
    sections: [
      {
        heading: 'What to KEEP vs What to CUT in Every Passage',
        paragraphs: [
          'Train your pencil to work like a scalpel. Almost 60% of any WAEC summary passage consists of decorations wrapping around 4–6 naked core facts:',
        ],
        bullets: [
          'KEEP: Core causes, effects, reasons, remedies, benefits, and key contrasts demanded by the question prompt.',
          'CUT: Names of towns/people inside examples ("for instance, in Kano last June..."), long lists of illustrations ("rice, yams, beans, cassava" → "staple crops"), proverbs, figures of speech, and repeated restatements.',
          '✓ Complete sentence: "Urban flooding occurs because residents dump refuse into drains."',
          '✗ Phrase (penalized!): "Dumping refuse into drains." (No subject + finite verb!)',
          '✗ Mindless lifting: Copying 14 consecutive words straight from the passage.',
        ],
      },
      {
        heading: 'Worked Mini-Passage & Model Summary Answers',
        paragraphs: [
          'PASSAGE: "Across many growing towns, commuters lose countless productive hours every morning trapped in stagnant traffic jams. Firstly, most roads were constructed decades ago when far fewer vehicles existed, leaving lanes far too narrow for today’s buses, trucks, and private cars. Moreover, potholes the size of bathtubs force drivers to slow to a crawl, weaving desperately from side to side. Matters worsen dramatically whenever commercial drivers park indiscriminately along shoulders to pick up passengers—turning a two-lane highway instantly into a single bottleneck. Finally, broken traffic lights at busy junctions spark impatience, prompting motorists to lock intersections completely."',
          'QUESTION: In FOUR sentences, one for each, state the causes of traffic jams mentioned in the passage.',
        ],
        bullets: [
          '(a) Existing roads are too narrow for the present volume of vehicles.',
          '(b) Bad potholes slow drivers down and force them to swerve.',
          '(c) Commercial drivers park carelessly on road shoulders to board passengers.',
          '(d) Faulty traffic lights cause impatience and gridlock at busy junctions.',
          'Notice: 4 crisp complete sentences, zero examples ("bathtubs", "buses, trucks, cars"), zero lifting, exact meaning preserved!',
        ],
      },
    ],
    typesList: [
      {name: 'Single-Sentence Summary', description: 'Packs one idea concisely into one clean main clause.', example: 'Solar energy lowers school electricity bills.'},
      {name: 'Preamble + Numbered Sentences', description: 'One shared stem completed cleanly by (a), (b), (c)...', example: 'The benefits are that (a) it saves money. (b) it cuts pollution.'},
    ],
    characteristics: [
      'Every numbered point carries its OWN full stop and finite verb.',
      'Never include TWO different points inside one requested sentence—if asked for three sentences, give three!',
      'Write numbers in crisp plain wording; drop unnecessary adjectives and adverbs.',
    ],
    advantages: [
      'Following WAEC’s exact sentence-per-point rubric makes Summary one of the easiest high-scoring sections in English.',
    ],
    disadvantages: [
      'Copying passage lines verbatim ("lifting") or submitting incomplete phrases slashes marks by half or more.',
    ],
    table: {
      title: 'Summary Mistakes & Instant Fixes',
      headers: ['Bad Habit', '✗ Weak Answer', '✓ High-Scoring WAEC Answer'],
      rows: [
        ['Phrase (no verb)', 'Narrow roads and potholes.', 'The roads are too narrow for modern traffic.'],
        ['Lifting verbatim', 'Because drivers park indiscriminately along shoulders to pick up passengers.', 'Commercial drivers park carelessly to board passengers.'],
        ['Keeping examples', 'Drivers weave past buses, trucks, taxis, and tricycles.', 'Vehicles struggle to share limited road space.'],
        ['Adding own opinion', 'Governors are selfish and steal road funds.', '(Delete! Stick strictly to passage facts only!)'],
      ],
    },
    diagram: {
      title: 'The Summary Compression Funnel',
      ascii:
        '  [ 400-word passage: stories + stats + lists + repeats ]\n' +
        '              \\    strip examples & decorations    /\n' +
        '               \\    paraphrase into own words     /\n' +
        '                v                                v\n' +
        '        [ 4–6 razor-sharp COMPLETE sentences (1 idea each) ]',
      description: 'Every WAEC summary filters decorative prose down to naked, exact, paraphrased facts presented one sentence per mark block.',
    },
    workedExamples: [
      {
        problem: 'Compress this 34-word sentence to one crisp summary sentence (≤10 words): "In order to maintain good health, parents should encourage their children to eat fresh oranges, mangoes, pineapples, bananas, and pawpaw every single day of the week."',
        steps: [
          'Replace fruit list with umbrella term "fruits".',
          'Strip filler words ("In order to", "every single day of the week").',
          'Keep subject + finite verb.',
        ],
        answer: '"Children should eat fresh fruits daily to stay healthy." (9 words!)',
      },
      {
        problem: 'Fix this preamble error: "The dangers of self-medication are: (a) Drug resistance. (b) Can damage the liver."',
        steps: [
          'Both parts fail to connect grammatically with "are:".',
          'Rewrite each as a full standalone clause matching subject-verb structure.',
        ],
        answer: '"(a) Self-medication can cause drug resistance. (b) Self-medication can damage the liver."',
      },
    ],
    keyPoints: [
      'Read the summary QUESTIONS before reading the passage so you scan actively for exact points.',
      'Write ONE complete grammatical sentence per requested point—never bare phrases.',
      'Paraphrase using your own words and umbrella terms ("cereal grains" instead of "maize, millet, guinea corn").',
      'NEVER insert outside opinions or facts absent from the passage.',
    ],
    topicSummary:
      'WAEC summary writing distils passages into brief, accurate, complete sentences using one’s own words. Stripping examples, lists, statistics, and repetitions while obeying one-sentence-per-point rules and avoiding mindless lifting secures maximum marks out of 30.',
    practiceQuestions: [
      {question: '1. Replace each list with one umbrella word: (a) yam, cassava, cocoyam, potato; (b) malaria, cholera, typhoid, measles; (c) hoes, cutlasses, spades, rakes.', answer: '(a) tubers; (b) diseases (or infectious diseases); (c) farm tools.'},
      {question: '2. Why do examiners deduct marks for "mindless lifting"?', answer: 'Because copying passage sentences verbatim proves the student cannot digest and re-express the core idea independently.'},
      {question: '3. Convert this phrase into a valid summary sentence: "Lack of clean drinking water."', answer: '"Many communities lack clean drinking water." (Now has subject + finite verb.)'},
      {question: '4. Condense to under 12 words: "Doctors strongly advise that citizens should wash their hands thoroughly with soap and running water before eating any meal."', answer: '"Doctors advise washing hands with soap before eating." (8 words.)'},
      {question: '5. If a summary question asks for "three sentences, one for each", what happens if you write all three points in one long sentence?', answer: 'You break the rubric instruction and lose marks—only the first clearly distinct point may be credited cleanly, or penalties apply.'},
      {question: '6. State two things you must NEVER include inside a WAEC summary answer.', answer: '(1) Specific examples/statistics/figures of speech from the passage; (2) Personal opinions or outside facts not stated in the passage.'},
    ],
  },
  {
    id: 'ss1-english-t2-s7',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'english',
    order: 16,
    title: 'Comprehension: Figures of Speech',
    summary:
      'Identifying and explaining WAEC’s key figurative expressions inside prose passages: simile, metaphor, personification, hyperbole, irony, euphemism, oxymoron, paradox, metonymy, and rhetorical questions—with a worked comprehension passage.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Writers rarely state emotions flatly when vivid imagery hits harder: instead of "he was terrified", a passage reads "fear gripped his throat like a cold iron hand." WAEC Paper 2 comprehension regularly asks TWO things about an italicized figure of speech: (a) identify it by name, and (b) explain its plain literal meaning inside the passage! Naming a simile without unpacking its meaning earns only half credit.',
    definitions: [
      {term: 'Simile', meaning: 'A direct comparison between two unlike things using "like" or "as" (e.g., "Her voice rang clear as a brass bell").'},
      {term: 'Metaphor', meaning: 'An implied direct comparison calling one thing another without "like" or "as" (e.g., "Time is a thief").'},
      {term: 'Personification', meaning: 'Giving human feelings, actions, or speech to non-human objects, nature, or abstract ideas (e.g., "The angry wind slapped the shutters").'},
      {term: 'Hyperbole', meaning: 'Deliberate, dramatic exaggeration used for emphasis or humour rather than literal truth (e.g., "I waited a thousand years for that bus").'},
      {term: 'Irony', meaning: 'Saying the opposite of what is literally meant, or an outcome sharply contrasting with expectation (e.g., calling a flooded room "a lovely dry palace").'},
      {term: 'Euphemism', meaning: 'Replacing a harsh, blunt, or unpleasant expression with a gentler, milder one (e.g., "passed away" instead of "died"; "let go" instead of "fired").'},
      {term: 'Oxymoron', meaning: 'Two sharply contradictory words placed directly side by side for dramatic effect (e.g., "deafening silence", "bitter-sweet", "open secret").'},
    ],
    formulas: [
      {label: 'WAEC Figure-of-Speech 2-Part Answer', expression: '(i) Name of Figure  +  (ii) Plain Literal Meaning in Context', notes: 'Always answer BOTH parts cleanly!'},
      {label: 'Simile vs Metaphor Test', expression: 'Contains "like" / "as"? → SIMILE  |  Direct "X IS Y"? → METAPHOR', notes: '"He fought like a lion" vs "He was a lion in battle".'},
    ],
    sections: [
      {
        heading: 'Recognizing Subtle Figures Beyond Simile & Metaphor',
        paragraphs: [
          'Distinguishing look-alike figures separates B3 readers from A1 readers:',
        ],
        bullets: [
          'Oxymoron vs Paradox: An oxymoron pairs TWO adjacent words ("cruel kindness", "living dead"); a paradox is a whole seemingly absurd STATEMENT hiding truth ("The child is father of the man"; "More haste, less speed").',
          'Metonymy vs Synecdoche: Metonymy swaps a closely linked attribute ("The Crown" = the monarchy; "The pen is mightier than the sword"); synecdoche uses a PART for the whole ("All hands on deck" = sailors; "bought new wheels" = car).',
          'Rhetorical Question: Question asked purely for dramatic persuasion, needing no spoken reply ("Who wants to live in darkness?").',
          'Alliteration / Onomatopoeia: Repeated initial consonant sounds ("wild whistling wind") vs sound-imitation words ("buzz", "crash", "hiss").',
        ],
      },
      {
        heading: 'Worked Comprehension Mini-Passage & Exam Questions',
        paragraphs: [
          'PASSAGE: "When Chief Okeke finally declared the new borehole open, a deafening silence settled over the stunned crowd—for the tap merely coughed twice and dribbled rust-brown mud. For months, the contractor had boasted that the project would quench the thirst of ten villages effortlessly; clearly, his glittering promises had turned to dry dust. Still, Mama Eze shrugged gently and remarked, ‘What a magnificent swimming pool he has built for us!’"',
        ],
        bullets: [
          'Q1: Identify the figure of speech in "a deafening silence" and explain its meaning. → Ans: Oxymoron. It means an overwhelming, total silence expressing shock and disappointment.',
          'Q2: Identify "the tap merely coughed twice". → Ans: Personification. It means the tap sputtered weakly, releasing air and a little water.',
          'Q3: Identify "What a magnificent swimming pool he has built for us!". → Ans: Verbal irony (sarcasm). She actually means the borehole failed miserably, producing only a tiny dirty puddle.',
          'Q4: Identify "quench the thirst of ten villages" (if exaggerating capacity). → Ans: Hyperbole (or personification of villages). Means supply plenty of clean water for everyone.',
        ],
      },
    ],
    typesList: [
      {name: 'Comparison Figures', description: 'Link unlike ideas vividly.', example: 'Simile, metaphor, personification.'},
      {name: 'Contrast & Emphasis Figures', description: 'Shock or highlight meaning through opposition/exaggeration.', example: 'Irony, oxymoron, paradox, hyperbole.'},
      {name: 'Substitution & Softening Figures', description: 'Stand in politely or symbolically for harsh/direct terms.', example: 'Euphemism, metonymy, synecdoche.'},
    ],
    characteristics: [
      'A figure of speech NEVER reads literally—always ask what real-world event or feeling lies underneath.',
      'Look at surrounding clues (mood, punctuation, context) to catch dry irony or sarcasm.',
    ],
    advantages: [
      'Unpacking figurative language deepens literary appreciation and wins full 2–3 mark comprehension sub-questions.',
    ],
    disadvantages: [
      'Explaining a metaphor with another metaphor (circular paraphrase) earns zero marks in WAEC.',
    ],
    table: {
      title: 'Quick Identification Guide: 8 Core Figures of Speech',
      headers: ['Figure', 'Clue', 'Example', 'Plain Literal Meaning'],
      rows: [
        ['Simile', 'like / as', 'Cool as a cucumber', 'Very calm under pressure'],
        ['Metaphor', 'Direct equality', 'Education is a key', 'Education unlocks opportunities'],
        ['Personification', 'Human trait on object', 'The sun smiled down', 'It shone warmly and brightly'],
        ['Hyperbole', 'Wild exaggeration', 'Mountains of homework', 'A very large amount of homework'],
        ['Oxymoron', '2 opposite words side-by-side', 'Bitter-sweet victory', 'Win mixed with sadness'],
        ['Euphemism', 'Softer substitute', 'Senior citizen', 'Elderly person'],
        ['Irony', 'Opposite of literal', 'Great weather! (in a flood)', 'Terrible weather'],
        ['Paradox', 'Self-contradicting truth', 'Less is more', 'Simplicity works better'],
      ],
    },
    diagram: {
      title: 'Two-Part Comprehension Answer Formula',
      ascii:
        '  Quoted Expression: "the city never sleeps"\n' +
        '         |\n' +
        '         +--> Part (a) NAME    : Personification\n' +
        '         +--> Part (b) MEANING : The city remains busy and lively day and night.',
      description: 'Never stop after naming the figure; always pair the literary label with its plain literal meaning.',
    },
    workedExamples: [
      {
        problem: 'Explain the figure of speech and plain meaning: "After the manager made an honest mistake, the board asked him to seek opportunities elsewhere."',
        steps: [
          '"seek opportunities elsewhere" avoids the harsh word "fired/sacked".',
          'That polite softening is euphemism.',
        ],
        answer: 'Euphemism. It means the board dismissed (fired) him from his job.',
      },
      {
        problem: 'Distinguish: "A dark light" vs "I must be cruel only to be kind."',
        steps: [
          '"A dark light" places two contradictory words together immediately → oxymoron.',
          '"I must be cruel only to be kind" is a complete seemingly contradictory statement conveying deeper truth → paradox.',
        ],
        answer: 'First = Oxymoron; Second = Paradox.',
      },
    ],
    keyPoints: [
      'Always provide BOTH (1) the exact name of the figure of speech AND (2) its plain non-figurative meaning.',
      'Simile uses "like/as"; metaphor omits them; personification grants human behaviour to non-humans.',
      'Oxymoron = two contrasting words together; paradox = a contrasting whole sentence with truth inside.',
      'Watch tone closely to detect sarcasm/verbal irony in comprehension passages.',
    ],
    topicSummary:
      'Figures of speech enrich prose through vivid comparisons (simile, metaphor, personification), deliberate contrasts (irony, oxymoron, paradox), exaggeration (hyperbole), softening (euphemism), and substitution (metonymy, synecdoche). Answering WAEC questions accurately means naming the device and translating it plainly into literal English.',
    practiceQuestions: [
      {question: '1. Identify the figure: "He drowned in a sea of paperwork after the holiday." Explain its meaning.', answer: 'Hyperbole / Metaphor. He had an overwhelming amount of office work to clear.'},
      {question: '2. Identify the figure: "The old engine groaned up the steep hill."', answer: 'Personification (gives a human cry "groaned" to a machine).'},
      {question: '3. Identify the figure: "The pen is mightier than the sword."', answer: 'Metonymy ("pen" stands for writing/ideas; "sword" stands for military force).'},
      {question: '4. Explain why "calling a timid boy Braveheart during a retreat" is verbal irony.', answer: 'The label says the exact opposite of his true fearful behaviour to highlight the contrast mockingly.'},
      {question: '5. Give the euphemism commonly used for (a) died, (b) poor countries, (c) blind.', answer: '(a) passed away; (b) developing nations; (c) visually impaired.'},
      {question: '6. State both the device and literal meaning: "It was an open secret that the coach would resign."', answer: 'Oxymoron. It means nearly everyone already knew about the coach’s planned resignation even though it was not formally announced.'},
    ],
  },
];
