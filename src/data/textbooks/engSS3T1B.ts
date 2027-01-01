import type {LessonTopic} from '../../types';

export const ENG_SS3_T1B_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-english-t1-s4',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'english',
    order: 5,
    title: 'Oral English: Consonants & Clusters',
    summary:
      'Terminal SS3 consonant & cluster drill: silent-letter master list, voiced/voiceless pairs (/s–z/, /ʃ–ʒ/, /θ–ð/, /tʃ–dʒ/, /f–v/), irregular "-ed"/"-s" inflections, and tough 3- and 4-consonant cluster eliminations.',
    readMinutes: 18,
    notes: [],
    introduction:
      'When Paper 3 underlines "s" in "measure", "p" in "cupboard", "d" in "washed", or "th" in "worthy", the examiner is banking on fast students skipping silent letters or guessing by spelling. This SS3 mastery sheet compiles every high-frequency consonant anomaly and inflection rule onto one crisp reference page.',
    definitions: [
      {term: 'Inflectional Voicing Assimilation', meaning: 'The automatic matching of plural "-s" (/s, z, ɪz/) and past "-ed" (/t, d, ɪd/) voicing to the immediately preceding phoneme.'},
      {term: 'Silent Consonant Inventory', meaning: 'Fixed silent letters inside common English words across b, c, g, h, k, l, n, p, s, t, w (e.g., debt, scent, sign, honest, knee, salmon, hymn, psalm, island, castle, sword).'},
      {term: 'Palato-Alveolar Sounds', meaning: 'Four high-yield WAEC consonants formed behind the tooth ridge: /ʃ/ (ship), /ʒ/ (beige), /tʃ/ (chin), /dʒ/ (gin).'},
      {term: 'Syllabic Consonant', meaning: 'A nasal or lateral (/n, l/) forming a syllable beat with no vowel in casual/RP speech (e.g., "button" /ˈbʌtn/, "bottle" /ˈbɒtl/).'},
      {term: 'Minimal Consonant Contrast', meaning: 'Pair differing solely in one consonant phoneme altering meaning (e.g., "van/fan", "sink/think", "zip/sip", "rich/ridge").'},
    ],
    formulas: [
      {label: 'Past "-ed" Fast Check', expression: 'Voiceless (/p,k,f,s,ʃ,tʃ,θ/) → /t/  |  Voiced/Vowel → /d/  |  /t, d/ → /ɪd/', notes: 'Exception adjectives: "learned/naked/wicked/blessed" take /ɪd/!'},
      {label: 'Plural / Possessive "-s" Fast Check', expression: 'Voiceless → /s/  |  Voiced/Vowel → /z/  |  Sibilant (/s,z,ʃ,ʒ,tʃ,dʒ/) → /ɪz/', notes: 'Works for 3rd-person verbs ("watches" /ɪz/, "stops" /s/, "runs" /z/)!'},
    ],
    sections: [
      {
        heading: 'Master Silent-Letter Reference (Zero Guesswork!)',
        paragraphs: [
          'Scan every letter slot silently whenever a Paper 3 word looks unusually crowded:',
        ],
        bullets: [
          'Silent B: debt, doubt, subtle, bomb, climb, comb, dumb, lamb, limb, plumber, thumb, tomb, womb.',
          'Silent C: muscle, scene, scent, science, scissors, crescent, indict (/ɪnˈdaɪt/!).',
          'Silent G: align, assign, campaign, design, foreign, gnaw, sign, reign.',
          'Silent H: heir, honest, honour, hour, ghost, rhyme, rhythm, vehicle (RP), exhaust.',
          'Silent L: almond, balm, calf, calm, chalk, folk, half, palm, psalm, salmon, should, talk, walk, yolk.',
          'Silent N: autumn, column, condemn, damn, hymn, solemn (pronounce N only in derived "condemnation", "solemnity"!).',
          'Silent P: corps (/kɔː/!), cupboard, pneumonia, psalm, pseudo, psychology, receipt, raspberry.',
          'Silent S: aisle, debris, island, isle, viscount.',
          'Silent T: apostle, bristle, bustle, castle, Christmas, fasten, listen, match, mortgage, soften, whistle, wrestle.',
          'Silent W: answer, playwright, sword, two, whole, wrap, wreck, wrestle, wrist, write.',
        ],
      },
      {
        heading: 'Tricky Consonant Substitutions & Cluster Integrity',
        paragraphs: [
          'Drill these recurring exam stars: "of" = /ɒv/ (voiced /v/, NOT /f/!), "off" = /ɒf/ (/f/!); "nephew" = /ˈnefjuː/ (or /ˈnevjuː/); "lieutenant" (BrE) = /lefˈtenənt/!; "soldier" = /ˈsəʊldʒə/ (/dʒ/!); "educate" = /ˈedʒukeɪt/ (/dʒ/!); "nature" = /ˈneɪtʃə/ (/tʃ/!).',
        ],
      },
    ],
    typesList: [
      {name: 'Exception "-ed" Adjectives', description: 'Pronounce full /ɪd/ even though base ends in voiced/voiceless non-t/d.', example: 'wicked, naked, rugged, ragged, crooked, beloved, aged (man).'},
      {name: 'Voiced /ʒ/ Rare Set', description: 'Usually spelled "s", "ge", or "z".', example: 'genre, regime, beige, prestige, garage, seizure, equation, pleasure.'},
      {name: '3- & 4-Sound Codas', description: 'Keep every consonant crisp without dropping endings.', example: 'twelfths, sixths, prompts, glimpses, asked.'},
    ],
    characteristics: [
      '"of" always ends in /v/; "off" ends in /f/—never treat them as homophones!',
      'Silent letters vanish in base nouns ("hymn", "bomb", "crumb")—and "corps" (/kɔː/) drops BOTH "p" and "s"!',
    ],
    advantages: [
      'Mastery of this silent-letter + inflection sheet secures almost flawless scores on Paper 3 consonant sections.',
    ],
    disadvantages: [
      'Sounding out "psalm", "indict", "corps", "mortgage", or "asked" carelessly throws away easy points.',
    ],
    table: {
      title: 'High-Yield Consonant Sound Traps',
      headers: ['Word', 'Underlined Letter', 'True Sound', 'Matches With'],
      rows: [
        ['of', 'f', '/v/', 'van, save'],
        ['indict', 'c', 'Silent!', 'bite, sight'],
        ['soldier', 'd', '/dʒ/', 'judge, giant'],
        ['equation', 't', '/ʒ/', 'vision, leisure'],
        ['nature', 't', '/tʃ/', 'church, match'],
        ['wicked (adj.)', '-ed', '/ɪd/', 'needed, wanted'],
      ],
    },
    diagram: {
      title: 'Assimilation Quick Flow ("-ed" & "-s")',
      ascii:
        '  Look at sound RIGHT BEFORE ending:\n' +
        '    "-ed":  /t,d/ -> /ɪd/  |  voiceless -> /t/  |  voiced -> /d/\n' +
        '    "-s" :  sibil -> /ɪz/  |  voiceless -> /s/  |  voiced -> /z/',
      description: 'Identical voicing-matching rule governs both regular past tense and plural/possessive inflections.',
    },
    workedExamples: [
      {
        problem: 'Pick the word with the same sound as "**d**" in "sol**d**ier": (A) ladder (B) guide (C) judge (D) shade.',
        steps: [
          '"soldier" = /ˈsəʊldʒə/ → /dʒ/.',
          'Only "judge" = /dʒʌdʒ/ shares /dʒ/.',
        ],
        answer: '(C) judge (/dʒ/).',
      },
      {
        problem: 'Pick the odd "-ed" ending out: (A) washed (B) laughed (C) robbed (D) kicked.',
        steps: [
          'wash /ʃ/ → /t/; laugh /f/ → /t/; kick /k/ → /t/.',
          'rob /b/ (voiced!) → /d/.',
        ],
        answer: '(C) robbed (/d/).',
      },
    ],
    keyPoints: [
      'Master silent b, c, g, h, l, n, p, s, t, w lists—especially indict, corps, mortgage, psalm, subtle, debris.',
      '"of" = /ɒv/ (/v/); "soldier" = /dʒ/; "equation" = /ʒ/; "nature" = /tʃ/; "wicked" = /ɪd/.',
      'Always match "-s" and "-ed" voicing to the sound immediately before the suffix.',
    ],
    topicSummary:
      'SS3 consonant mastery consolidates silent-letter inventories (debt, indict, corps, mortgage, receipt), voicing-assimilation rules for "-s" and "-ed", tricky exceptions ("of", "wicked", "soldier", "equation"), and full consonant-cluster accuracy.',
    practiceQuestions: [
      {question: '1. State the silent letter(s) in: corps, mortgage, indict, solemn, subtle, salmon.', answer: 'corps (p, s); mortgage (t); indict (c); solemn (n); subtle (b); salmon (l).'},
      {question: '2. Which word has the same consonant sound as "o**f**": (A) laugh (B) off (C) save (D) rough?', answer: '(C) save (/v/).'},
      {question: '3. Identify the "-ed" ending sound in: aged (man), kissed, begged, painted, packed.', answer: 'aged /ɪd/; kissed /t/; begged /d/; painted /ɪd/; packed /t/.'},
      {question: '4. Give two words containing the rare voiced fricative /ʒ/.', answer: 'Examples: measure, treasure, beige, genre, vision, prestige, equation.'},
      {question: '5. Choose the word matching "**ch**" in "parachu**te** / **ch**alet": (A) church (B) chaos (C) sugar (D) batch.', answer: '(C) sugar (/ʃ/).'},
      {question: '6. Odd one out by plural "-s": hats, books, stops, bags, cuffs.', answer: '"bags" (/z/); all others end in /s/.'},
    ],
  },
  {
    id: 'ss3-english-t1-s5',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'english',
    order: 6,
    title: 'Stress, Rhyme & Intonation Mastery',
    summary:
      'Terminal Paper 3 prosody review combining 2- to 5-syllable stress rules, compound-noun vs verb-phrase stress, emphatic stress drills, tricky rhymes, and intonation tunes across complex utterances.',
    readMinutes: 19,
    notes: [],
    introduction:
      'More than one-third of WAEC Paper 3 tests prosody—the rhythm, stress, rhyme, and pitch melody of English! When students master compound stress (BLACKboard vs black BOARD), noun–verb shifts, suffix pulls, eye-rhyme traps, and emphatic stress, they lock in 20+ fast objective marks effortlessly.',
    definitions: [
      {term: 'Compound Noun Stress', meaning: 'Single-concept two-word nouns normally stress the FIRST element (e.g., ˈBLACKbird, ˈPOSTman, ˈFOOTball, ˈBUS stop).'},
      {term: 'Adjective + Noun Phrase Stress', meaning: 'Literal descriptive pairs stress the SECOND word (e.g., "a black BIRD" = any bird that is black; "a white HOUSE").'},
      {term: 'Prosody (Suprasegmentals)', meaning: 'Speech features spanning beyond single sounds: stress, rhythm, pitch/intonation, and pausing.'},
      {term: 'Fall-Rise Tune (↘↗)', meaning: 'Pitch dipping then lifting slightly to signal reservation, polite warning, or unspoken "but..." (e.g., "It’s good... ↘↗ [but expensive]").'},
      {term: 'Emphatic Contrast Frame', meaning: 'Highlighting ONE exact word in capitals so listeners know which opposing assumption is being corrected.'},
    ],
    formulas: [
      {label: 'Compound vs Phrase Stress', expression: 'Compound Noun = 1st word (ˈGREENhouse)  |  Literal Phrase = 2nd word (a green ˈHOUSE)', notes: 'Same contrast: ˈENGLISH teacher (teaches English) vs English ˈTEACHER (from England)!'},
      {label: 'Intonation Master Map', expression: '↘ Statements, Commands, WH-Q, Certain Tags  |  ↗ Yes/No Q, Polite Requests, Non-final Lists, Doubtful Tags', notes: '↘↗ signals polite hesitation or partial agreement.'},
    ],
    sections: [
      {
        heading: 'Integrated Word, Compound & Emphatic Stress Drill',
        paragraphs: [
          'Combine ALL four stress layers cleanly on exam day:',
        ],
        bullets: [
          'Layer 1 (2-syl homograph): ˈCONduct (n.) vs conˈDUCT (v.); ˈDEsert (dry land) vs deˈSERT (abandon).',
          'Layer 2 (Compound): ˈCLASSroom, ˈHAIRcut, ˈSUNrise, ˈKEYboard, ˈNEWS-paper.',
          'Layer 3 (Suffix pull): -tion/-ic/-ian = 2nd from end (edu-CA-tion, po-LI-ti-cian); -ity/-cy/-gy = 3rd from end (au-THO-ri-ty, ge-O-lo-gy); -ee/-eer/-ique = ON suffix (guaran-TEE, engi-NEER, cri-TIQUE).',
          'Layer 4 (Emphatic): Prompt "The judge acquitted the FEMALE suspect." → Match: "Did the judge acquit the MALE suspect?" (Changes ONLY "female"!)',
        ],
      },
      {
        heading: 'High-Yield Rhyme Elimination Traps',
        paragraphs: [
          'Test exact final vowel + tail consonants (ignoring letters completely!):',
        ],
        bullets: [
          '✓ tomb / womb / room (/uːm/); steak / break / ache (/eɪk/); dough / sew / blow (/əʊ/); choir / wire / buyer (/aɪə/).',
          '✗ bomb (/bɒm/) ≠ tomb (/tuːm/); comb (/kəʊm/) ≠ bomb (/bɒm/); cough (/ɒf/) ≠ rough (/ʌf/); bear (/eə/) ≠ beer (/ɪə/).',
          'Intonation nuance: "You passed, didn’t you? ↘" (expects Yes — sure!). "You passed, didn’t you? ↗" (genuinely asking!).',
        ],
      },
    ],
    typesList: [
      {name: 'Compound Stress', description: 'First word dominates in fixed compound nouns.', example: 'ˈHOTdog (snack) vs hot ˈDOG (warm animal!).'},
      {name: 'Fall-Rise Nuance (↘↗)', description: 'Implies polite caution or unspoken contrast.', example: 'Well, he tried... ↘↗ (implied: but still failed).'},
      {name: 'Exact Rhyme Pair', description: 'Same stressed vowel + coda consonants.', example: 'plough / allow; aisle / smile; quay / free.'},
    ],
    characteristics: [
      'Emphatic stress questions ALWAYS contain exactly ONE option contradicting ONLY the capitalized word.',
      'Check final plural/tense sounds inside rhyme pairs ("dogs" /z/ does NOT rhyme with "socks" /s/!).',
    ],
    advantages: [
      'Prosody questions take <8 seconds each once rules are automatic—buying extra time on tough passages.',
    ],
    disadvantages: [
      'Rushing emphatic questions by scanning carelessly misses subtle verb/noun swaps on non-capitalized words.',
    ],
    table: {
      title: 'Stress, Rhyme & Intonation Final Reference',
      headers: ['Skill', 'Prompt Example', 'Correct Match / Pattern'],
      rows: [
        ['Compound noun', 'BLACKbird', '1st word stressed (named species)'],
        ['Noun vs verb', 'REbel / reBEL', 'Noun 1st / Verb 2nd'],
        ['-ee / -ique rule', 'employEE / techNIQUE', 'ON final suffix'],
        ['True rhyme', 'choir / buyer', 'Both end /aɪə/'],
        ['WH-question', 'Where is the train?', 'Falling tune (↘)'],
        ['Uncertain tag', 'It’s safe, isn’t it?', 'Rising tune (↗)'],
      ],
    },
    diagram: {
      title: 'Double-Check Filter for Emphatic Stress',
      ascii:
        '  PROMPT : "Tunde [WALKED] to school yesterday."\n' +
        '  Option must keep: "Tunde" + "to school" + "yesterday"\n' +
        '  Option must swap: "WALKED"  -->  e.g., "DROVE / RAN / CYCLED"\n' +
        '  Answer: "Did Tunde DRIVE to school yesterday?"   (✓ EXACT!)',
      description: 'Checking every untouched word guards against sneaky distractors changing TWO parts at once.',
    },
    workedExamples: [
      {
        problem: 'Explain the meaning difference between "a ˈDARKroom" and "a dark ˈROOM".',
        steps: [
          '1st-word stress = compound noun (special room for developing photographs).',
          '2nd-word stress = adjective + noun phrase (any ordinary room lacking light).',
        ],
        answer: '"ˈDARKroom" = photography room; "dark ˈROOM" = unlit room.',
      },
      {
        problem: 'Pick the rhyme for "c**o**mb": (A) bomb (B) tomb (C) home (D) come.',
        steps: [
          '"comb" = /kəʊm/.',
          'bomb /bɒm/; tomb /tuːm/; come /kʌm/; home /həʊm/ matches!',
        ],
        answer: '(C) home (/həʊm/).',
      },
    ],
    keyPoints: [
      'Compound nouns stress word 1 (ˈBLACKboard); literal adjective+noun phrases stress word 2 (black ˈBOARD).',
      'Watch tricky rhyme triplets: comb (/əʊm/), bomb (/ɒm/), tomb (/uːm/).',
      'In emphatic stress, reject any option altering a NON-capitalized word.',
      'Fall-rise (↘↗) implies polite doubt or an unspoken "but...".',
    ],
    topicSummary:
      'Terminal prosody mastery unites compound vs phrase stress, 2-to-5 syllable suffix rules, emphatic-stress matching, sound-only rhyming (defeating eye rhymes), and sentence intonation tunes including fall-rise nuance.',
    practiceQuestions: [
      {question: '1. Differentiate stress and meaning: "ˈGREENhouse" vs "green ˈHOUSE".', answer: '"ˈGREENhouse" = glass structure for growing plants; "green ˈHOUSE" = any house painted green.'},
      {question: '2. Mark primary stress: "guarantee", "politician", "desert" (verb = abandon), "desert" (dry land).', answer: 'guaran-TEE; po-li-TI-cian; de-SERT (v.); DE-sert (n.).'},
      {question: '3. Which word rhymes with "aisle": (A) pail (B) mile (C) fail (D) seal?', answer: '(B) mile (/aɪl/).'},
      {question: '4. Emphatic stress: "The governor donated TEN ambulances." Write the exact matching question.', answer: '"Did the governor donate FIVE (or two/twenty) ambulances?"'},
      {question: '5. What does a falling tune (↘) vs rising tune (↗) signal on the tag "You locked the door, didn’t you?"', answer: 'Falling ↘ seeks confirmation (sure they locked it); Rising ↗ asks genuinely (unsure).'},
      {question: '6. Odd rhyme out: rough, tough, cuff, cough.', answer: '"cough" (/ɒf/); others end /ʌf/.'},
    ],
  },
  {
    id: 'ss3-english-t1-s6',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'english',
    order: 7,
    title: 'Lexis: Synonyms, Antonyms & Idioms',
    summary:
      'WAEC Paper 1 Sections 1–4 tactics: picking "nearest in meaning" (synonyms matching connotation & register), "most nearly opposite" (exact degree antonyms), context-clue deduction, and high-yield exam idioms.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Synonyms and antonyms open EVERY WAEC Paper 1 and JAMB Use of English exam—and examiners love planting loose near-misses that match general topic without matching exact tone, degree, or part of speech! Knowing how to mine surrounding contrast words ("although", "whereas", "but", "yet") unlocks unfamiliar vocabulary even if you meet a brand-new word for the first time.',
    definitions: [
      {term: 'Nearest in Meaning (Synonym)', meaning: 'A word sharing the closest meaning, register, intensity, and part of speech to the underlined target INSIDE that exact sentence.'},
      {term: 'Most Nearly Opposite (Antonym)', meaning: 'A word expressing the exact polar opposite in meaning AND matching the same word class and tense/number.'},
      {term: 'Context Clue', meaning: 'Surrounding hints (definitions, examples, "but/although" contrasts, cause-effect logic) inside a sentence revealing an unknown word’s meaning.'},
      {term: 'Degree / Intensity Match', meaning: 'Pairing extreme words with extreme equivalents ("furious" ↔ "enraged", NOT mild "annoyed"; "tiny" ↔ "minuscule").'},
      {term: 'Register & Connotation Match', meaning: 'Keeping positive/negative spin intact (e.g., "frugal" aligns with "thrifty", NOT harsh "stingy"!).'},
    ],
    formulas: [
      {label: 'Antonym Polarity Trap Rule', expression: 'NEVER stop at a synonym when the prompt says "OPPOSITE"! Underline "OPPOSITE" twice!', notes: 'Classic hurried-exam blunder costing 4–5 easy marks!'},
      {label: 'Contrast Clue Shortcut', expression: '"Although / Whereas / Yet / Unlike / Rather than"  →  flip polarity for unknown word!', notes: 'e.g., "Unlike his [gregarious] brother who loved crowds, Tolu stayed alone." → gregarious = sociable!'},
    ],
    sections: [
      {
        heading: 'High-Yield WAEC Synonym ↔ Antonym Power Bank',
        paragraphs: [
          'Study paired roots so one vocabulary card unlocks both Section 1 (Antonyms) AND Section 4 (Synonyms):',
        ],
        bullets: [
          'frugal (thrifty/economical) ↔ extravagant / lavish / wasteful.',
          'candid (frank/honest) ↔ evasive / secretive / deceitful.',
          'diligent (hardworking/assiduous) ↔ indolent / lazy / negligent.',
          'transient / ephemeral (short-lived) ↔ permanent / enduring / perpetual.',
          'amateur (novice) ↔ veteran / professional.',
          'mitigate / alleviate (lessen/ease) ↔ aggravate / exacerbate / worsen.',
          'scarce (rare/insufficient) ↔ abundant / plentiful.',
          'obsolete (outdated) ↔ modern / contemporary.',
          'reluctant (unwilling) ↔ eager / willing / enthusiastic.',
          'hostile (unfriendly/belligerent) ↔ amicable / friendly / cordial.',
        ],
      },
      {
        heading: 'High-Frequency Exam Idioms (Fast Meaning Recall)',
        paragraphs: [
          'Never miss these recurring WAEC Paper 1 favourites:',
        ],
        bullets: [
          'a storm in a teacup = huge fuss over a trivial matter.',
          'sit on the fence = refuse to take sides in a dispute.',
          'beat about the bush = avoid coming straight to the point.',
          'burn one’s bridges = destroy all chance of returning or reconciling.',
          'read between the lines = grasp hidden implied meaning.',
          'take something with a pinch of salt = view a claim sceptically.',
          'see eye to eye = agree completely.',
          'a bone of contention = source of ongoing disagreement.',
        ],
      },
    ],
    typesList: [
      {name: 'Exact Synonym', description: 'Matches meaning, intensity, word class, and positive/negative spin.', example: 'aggravate → worsen / exacerbate.'},
      {name: 'Contrast Antonym', description: 'Exact opposite on the same semantic scale.', example: 'hostile ↔ amicable; scarce ↔ abundant.'},
      {name: 'Context-Clue Word', description: 'Decoded right from "unlike/although/because" surrounding logic.', example: '“Because she was parsimonious, she reused every envelope.”'},
    ],
    characteristics: [
      'Prefix alerts flip meaning fast: im-, in-, il-, ir-, un-, dis-, non- (possible→impossible; legal→illegal; relevant→irrelevant).',
      'Watch false friends: "inflammable" means EASILY flammable (NOT fireproof!); "nonplussed" means bewildered; "priceless" means extremely valuable (NOT worthless!).',
    ],
    advantages: [
      'Pairing synonyms with antonyms doubles vocabulary yield per study minute.',
    ],
    disadvantages: [
      'Forgetting whether the section asks for "OPPOSITE" or "NEAREST" flips right answers upside down.',
    ],
    table: {
      title: 'Famous False-Friend Words Examiners Love',
      headers: ['Tricky Word', '✗ Wrong Guess', '✓ True Meaning', 'Opposite'],
      rows: [
        ['inflammable', 'cannot burn', 'catches fire very easily!', 'non-flammable'],
        ['priceless', 'worth zero', 'invaluably precious!', 'worthless'],
        ['disinterested', 'bored', 'impartial / unbiased!', 'biased / partisan'],
        ['enervated', 'energized', 'drained / weakened!', 'invigorated'],
        ['sanction (verb)', 'only punish', 'approve OR penalize (check context!)', 'ban / endorse'],
      ],
    },
    diagram: {
      title: '4-Step Synonym / Antonym MCQ Filter',
      ascii:
        '  1. Confirm instruction:  NEAREST  or  OPPOSITE?\n' +
        '  2. Use context clue ("but / although / because") to deduce tone (+/-)\n' +
        '  3. Match word class & intensity ("furious" ≠ "mildly annoyed")\n' +
        '  4. Slot winning word back into the sentence to verify!',
      description: 'Prevents hurried antonym/synonym swaps and matches exact register and tone.',
    },
    workedExamples: [
      {
        problem: 'Choose MOST NEARLY OPPOSITE: "Although the witness was **candid** during cross-examination, her brother remained ____." (A) frank (B) evasive (C) honest (D) polite.',
        steps: [
          '"Although" confirms opposite polarity!',
          'candid = open/frank (frank & honest are synonyms — eliminate!).',
          'Exact opposite of candid = evasive.',
        ],
        answer: '(B) evasive.',
      },
      {
        problem: 'Choose NEAREST IN MEANING: "Unwise policies will only **exacerbate** the fuel crisis." (A) ease (B) aggravate (C) resolve (D) monitor.',
        steps: [
          'Tone clue: "Unwise policies... crisis" → negative worsening effect.',
          'exacerbate = make worse → aggravate.',
        ],
        answer: '(B) aggravate.',
      },
    ],
    keyPoints: [
      'Circle "OPPOSITE" or "NEAREST" at the top of every paper section before answering.',
      'Use "although / whereas / unlike / because" context clues to deduce unfamiliar words.',
      'Match word class, tense, connotation, and intensity (e.g., priceless ≠ worthless; inflammable = burns easily).',
      'Memorize paired roots: frugal↔extravagant, mitigate↔exacerbate, scarce↔abundant, candid↔evasive, hostile↔amicable.',
    ],
    topicSummary:
      'Paper 1 Lexis mastery pairs exact synonym/antonym decoding with context-clue hunting, intensity and connotation matching, false-friend alerts (inflammable, priceless, disinterested), and high-frequency exam idioms.',
    practiceQuestions: [
      {question: '1. Give one exact synonym AND one exact antonym for: (a) diligent (b) alleviate (c) scarce (d) hostile.', answer: '(a) industrious / lazy; (b) ease / aggravate; (c) rare / abundant; (d) unfriendly / amicable.'},
      {question: '2. Explain why "inflammable" and "priceless" are famous false-friend traps.', answer: '"Inflammable" means highly flammable (not fireproof); "priceless" means too valuable to price (not worthless).'},
      {question: '3. State the meaning of: (a) "a storm in a teacup" (b) "take with a pinch of salt" (c) "burn one’s bridges".', answer: '(a) big fuss over something minor; (b) listen sceptically; (c) permanently ruin ties/options to return.'},
      {question: '4. Choose OPPOSITE: "The judge remained **disinterested**." (A) bored (B) biased (C) impartial (D) alert.', answer: '(B) biased ("disinterested" = impartial/unbiased).'},
      {question: '5. Use context clues to define "ephemeral": "Fame in social media trends is ephemeral, vanishing within hours."', answer: 'Short-lived / temporary / fleeting.'},
      {question: '6. Choose NEAREST: "She refused to **beat about the bush**." (A) cut grass (B) speak indirectly (C) argue loudly (D) hurry.', answer: '(B) speak indirectly.'},
    ],
  },
  {
    id: 'ss3-english-t1-s7',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'english',
    order: 8,
    title: 'Summary Writing Under Time Limits',
    summary:
      'Executing full WAEC Paper 2 Section C (30 marks) cleanly in 28 minutes: rapid skimming, margin numbering, zero-lifting paraphrase habits, strict sentence-count discipline, and a timed worked drill.',
    readMinutes: 20,
    notes: [],
    introduction:
      'Many capable SS3 students know HOW to write a great summary—they simply run out of time and start copying raw passage sentences furiously with 8 minutes left on the clock! Speed in WAEC Summary comes from ruthless organization: read questions FIRST, mark numbered margin clues on a single pass, draft crisp 10–14 word sentences straight onto your answer sheet, and reserve 3 minutes for verb/lifting checks.',
    definitions: [
      {term: '28-Minute Summary Sprint', meaning: 'Timed execution blueprint: 3 min read questions, 7 min scan & underline clues, 15 min draft exact numbered sentences, 3 min anti-lifting & grammar audit.'},
      {term: 'Skimming vs Scanning', meaning: 'Skimming sweeps fast for overall paragraph gist; scanning hunts sharply for exact target facts (causes, remedies, benefits, drawbacks).'},
      {term: 'Paraphrase Shortcut', meaning: 'Flipping voice, collapsing lists into umbrella terms, and swapping key verbs/adjectives so meaning stays 100% faithful without copying passage strings.'},
      {term: 'Over-Sentence Penalty', meaning: 'Deduction incurred when a candidate submits extra unrequested sentences or squeezes two separate sentences into one comma-spliced line.'},
      {term: 'Umbrella Term', meaning: 'A concise general noun replacing a long list of specific passage examples (e.g., writing "sanitation hazards" instead of "broken gutters, open refuse, and clogged drains").'},
    ],
    formulas: [
      {label: '28-Minute Timed Summary Split', expression: '3m Questions  +  7m Underline & Tag  +  15m Draft Sentences  +  3m Audit  =  28 min (30 Marks!)', notes: 'Never write a full rough draft paragraph and recopy — draft clean points directly!'},
      {label: 'Anti-Lifting 3-Word Test', expression: 'Swap wording whenever ≥4 consecutive non-technical words match the original passage!', notes: 'Safe, fast paraphrase check during your 3-minute audit.'},
    ],
    sections: [
      {
        heading: 'Five Fast Tricks to Shave 10 Minutes Off Summary Writing',
        paragraphs: [
          'Save precious minutes without sacrificing a single mark:',
        ],
        bullets: [
          '1. Number margin hits as you read: write "(a)1", "(a)2", "(b)1" beside exact sentences—zero re-reading needed!',
          '2. Skip full rough drafts: jot 3-word bullet cues if needed, then write your crisp numbered final sentences ONCE.',
          '3. Prefer short active sentences (8–14 words): faster to write, harder to tangle in grammar errors, easier for examiners to reward.',
          '4. Keep technical keywords if replacing them distorts meaning (e.g., "malaria", "solar energy", "erosion").',
          '5. Check exact full stops: if asked for "two sentences", count EXACTLY two periods in that sub-answer!',
        ],
      },
      {
        heading: 'Timed Full Drill Passage & Model Key (30-Mark Standard)',
        paragraphs: [
          'PASSAGE: "Urban street hawking continues to surge across busy junctions despite official warnings. Primarily, severe unemployment pushes able-bodied youths who cannot secure formal jobs onto pavements to earn daily bread. Others are forced into selling sachets and snacks because their impoverished parents cannot shoulder school levies or household meals alone. Predictably, the practice extracts a steep toll. Weaving carelessly between fast-moving lorries exposes young hawkers to fatal road accidents every week. Worse, hours spent wandering outside classrooms rob children of basic education, trapping them inside low-wage poverty for life."',
          'TASKS: (a) In TWO sentences, state the causes of street hawking. (b) In TWO sentences, state the dangers of street hawking.',
        ],
        bullets: [
          '(a)(i) High unemployment forces jobless youths to sell goods on streets for survival.',
          '(a)(ii) Family poverty compels some children to hawk to supplement household income.',
          '(b)(i) Hawkers risk deadly collisions with speeding traffic along busy roads.',
          '(b)(ii) Missing school traps child hawkers in lifelong poverty due to poor education.',
          'Audit check: 4 sentences total, 10–13 words each, zero examples ("sachets, snacks, lorries"), zero lifting, 100% faithful!',
        ],
      },
    ],
    typesList: [
      {name: 'Margin-Tag Scanning', description: 'Marks exact answers straight on the passage first pass.', example: 'Write (a)1, (a)2, (b)1 in margins.'},
      {name: 'Voice/Noun Paraphrase', description: 'Converts clause structure fast to break lifting.', example: '“poverty pushes youths” → “youths turn to streets due to poverty”.'},
    ],
    characteristics: [
      'A crisp 10-word own-word complete sentence beats a sprawling 35-word copied sentence every time.',
      'Check question phrasing carefully: "In FOUR sentences, one for each..." means 4 separate numbered complete sentences.',
    ],
    advantages: [
      'Consistent 28-minute timing guarantees you finish Paper 2 calmly with full proofreading buffer.',
    ],
    disadvantages: [
      'Starting Summary with only 10 minutes left forces panic-lifting—slashing 30 marks down to 8–10.',
    ],
    table: {
      title: 'Timed Paraphrase Check: Lifted vs Clean Own-Word Summary',
      headers: ['Raw Passage Line', '✗ Lifted Copy (Penalized)', '✓ Fast Own-Word (Full Marks)'],
      rows: [
        ['Weaving carelessly between fast-moving lorries exposes young hawkers to fatal road accidents.', 'Weaving between fast-moving lorries exposes young hawkers to fatal road accidents.', 'Hawkers risk deadly accidents amid speeding traffic.'],
        ['Hours spent wandering outside classrooms rob children of basic education.', 'Hours outside classrooms rob children of basic education.', 'Child hawkers lose out on essential schooling.'],
      ],
    },
    diagram: {
      title: 'One-Pass Timed Summary Workflow',
      ascii:
        '  Read Qs (3m) --> Scan & Margin-Tag (7m) --> Write Clean Points (15m) --> Audit (3m)\n' +
        '  [Never waste 12 minutes copying a rough draft twice!]',
      description: 'Linear single-pass discipline cutting panic and lifting while preserving full 30-mark precision.',
    },
    workedExamples: [
      {
        problem: 'Spot the rubric violation: Asked for "ONE sentence", a student writes: "Hawkers face fatal crashes. They also miss school permanently."',
        steps: [
          'Two full stops = TWO sentences (violates "ONE sentence"!).',
          'Merge smoothly with "and" or trim to only the single asked point.',
        ],
        answer: '"Street hawkers risk fatal road crashes and sacrifice their basic education." (1 sentence!)',
      },
      {
        problem: 'Compress cleanly in 9 words: "The government should construct wide pedestrian overhead bridges at all crowded city bus stops across the federation."',
        steps: [
          'Cut padding ("wide", "all crowded", "across the federation").',
          'Keep crisp actor + verb + object + place.',
        ],
        answer: '"Government should build pedestrian bridges at busy bus stops." (9 words!)',
      },
    ],
    keyPoints: [
      'Budget strictly 28–30 minutes for Summary (worth 30 full marks!).',
      'Tag (a)1, (a)2, (b)1 directly in passage margins on ONE scan—no double rough drafts.',
      'Aim for 8–14 words per crisp complete sentence; never drop finite verbs.',
      'Verify zero 4-word copied strings and exact requested sentence counts in the final 3-minute audit.',
    ],
    topicSummary:
      'Timed WAEC summary success combines reading questions first, margin-tagging on one scanning pass, drafting concise own-word complete sentences directly, keeping technical nouns intact, and running a 3-minute anti-lifting and sentence-count audit.',
    practiceQuestions: [
      {question: '1. Allocate 28 minutes accurately across the four stages of WAEC Summary writing.', answer: '3 min read questions, 7 min scan/margin-tag, 15 min write numbered sentences, 3 min anti-lifting & grammar audit.'},
      {question: '2. Why should you avoid writing a full rough-draft paragraph before your final summary answers?', answer: 'It burns 10–12 minutes unnecessarily under tight clock pressure; margin tags + brief cue words achieve equal quality far faster.'},
      {question: '3. Convert this lifted phrase into a clean 10-word summary sentence: "because impoverished parents cannot shoulder school levies or household meals alone."', answer: '"Poor parents struggle to afford school fees and daily food." (10 words.)'},
      {question: '4. What is the fast "4-word anti-lifting check"?', answer: 'Check whether 4 or more consecutive non-technical words copy the original text verbatim; paraphrase if so.'},
      {question: '5. State two things to verify during the final 3-minute summary audit.', answer: '(1) Exact sentence count matches the prompt; (2) Every point has a subject + finite verb and zero outside opinion.'},
      {question: '6. Merge into ONE crisp sentence (≤12 words): "Plastic clogs drains. In addition, stagnant gutter water breeds malaria-carrying mosquitoes."', answer: '"Plastic-clogged drains hold stagnant water that breeds malaria mosquitoes." (9 words.)'},
    ],
  },
];
