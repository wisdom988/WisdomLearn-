import type {LessonTopic} from '../../types';

export const ENG_SS2_T3A_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-eng-3',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'english',
    order: 17,
    title: 'Oral English: Vowel & Consonant Sounds',
    summary:
      'Unified SS2 sound synthesis covering all 20 vowels (12 pure + 8 diphthongs) and 24 consonants: tricky nasal/liquid contrasts, affricates vs fricatives, voiced/voiceless minimal pairs, and Paper 3 rapid-match strategy.',
    readMinutes: 20,
    notes: [],
    introduction:
      'With all 44 English sounds introduced across SS1 and SS2, Third Term merges them into one seamless exam toolkit. WAEC Paper 3 tests vowel recognition, consonant recognition, and spelling-to-sound anomalies side by side—checking whether you remember that "g" in "genre" sounds /ʒ/ while "g" in "gnat" is silent, and that "ch" flips between /tʃ/ (church), /ʃ/ (chef), and /k/ (chemist)!',
    definitions: [
      {term: 'Phoneme', meaning: 'The smallest distinct speech sound capable of changing one word’s meaning into another (e.g., /p/ vs /b/ in "pat" vs "bat").'},
      {term: 'Allograph / Digraph Shift', meaning: 'Same letter pair representing multiple completely different phonemes across words (e.g., "ch" = /tʃ/ chair, /ʃ/ chef, /k/ school).'},
      {term: 'Place of Articulation', meaning: 'Where speech organs narrow or meet to shape a consonant (bilabial /p,b,m/, dental /θ,ð/, alveolar /t,d,s,z/, velar /k,g,ŋ/).'},
      {term: 'Manner of Articulation', meaning: 'How airflow moves: plosive burst (/p,t,k/), fricative hiss (/f,s,ʃ/), affricate (/tʃ,dʒ/), nasal (/m,n,ŋ/), or approximant (/l,r,w,j/).'},
      {term: 'Pronunciation Anomaly', meaning: 'A loanword or historical spelling defying everyday phonics rules (e.g., "colonel", "yacht", "chaos", "debris", "bouquet").'},
    ],
    formulas: [
      {label: 'The 44 English Sounds Breakdown', expression: '12 Pure Vowels  +  8 Diphthongs  +  24 Consonants  =  44 Phonemes', notes: 'Total inventory tested in WAEC & JAMB Oral English!'},
      {label: '3-Way "CH" Sound Split', expression: '/tʃ/ (church, rich)  |  /ʃ/ (chef, machine, champagne)  |  /k/ (chemist, chaos, anchor, echo)', notes: 'Classic Paper 3 favourite!'},
    ],
    sections: [
      {
        heading: 'Dangerous Multi-Sound Letter Traps ("ch", "th", "s", "g", "x")',
        paragraphs: [
          'Five ordinary English letters change phoneme constantly across vocabulary from French, Greek, and Old English:',
        ],
        bullets: [
          '"ch": /tʃ/ (chalk, watch, question), /ʃ/ (chef, brochure, chalet, parachute), /k/ (choir, ache, mechanic, stomach).',
          '"s": /s/ (sit, house), /z/ (his, nose, easy, resume), /ʃ/ (sugar, sure, tension), /ʒ/ (measure, decision, casual, television).',
          '"x": /ks/ (box, tax, six), /gz/ (exam, exact, exist, exhaust!), /z/ (xylophone).',
          '"gh": /f/ (laugh, rough, enough), /g/ (ghost, ghastly), SILENT (high, night, though, daughter).',
          '"th": /θ/ (think, month, method), /ð/ (then, smooth, worthy, southern), /t/ (Thomas, thyme, Esther!).',
        ],
      },
      {
        heading: 'Place & Manner Overview for Fast Oral Elimination',
        paragraphs: [
          'Pair consonants mentally by voicing so you eliminate wrong options in seconds during Paper 3:',
        ],
        bullets: [
          'Voiceless ↔ Voiced twins: /p–b/, /t–d/, /k–g/, /f–v/, /θ–ð/, /s–z/, /ʃ–ʒ/, /tʃ–dʒ/.',
          'Note: "ex-am" sounds /ɪɡˈzæm/ (/gz/ voiced!), whereas "ex-cuse" sounds /ɪkˈskjuːs/ (/ks/ voiceless!).',
          'Watch silent "h" in "honest, hour, honour, heir, exhaust, vehicle" (note: silent h in "vehicle" in British RP!).',
        ],
      },
    ],
    typesList: [
      {name: 'Vowel Split Words', description: 'Same letters, different vowel phonemes.', example: 'plait /æ/, quay /iː/, bury /e/, flood /ʌ/.'},
      {name: 'French Loan Consonant Traps', description: 'Keep soft /ʃ/, /ʒ/, and silent final letters.', example: 'ballet, debris, chef, genre, champagne, bouquet.'},
      {name: 'Greek Loan "ch/ph/ps" Words', description: 'ch = /k/, ph = /f/, silent p in ps-.', example: 'chaos, echo, physics, psychology, psalm.'},
    ],
    characteristics: [
      'Origin reveals sound: Greek words with "ch" almost always say /k/; French words say /ʃ/ or /ʒ/.',
      'Always compare underlined target letters directly with each option’s spoken IPA—never compare whole-word spelling.',
    ],
    advantages: [
      'Consolidating all 44 sounds prevents silly spelling-based errors across every Paper 3 sound section.',
    ],
    disadvantages: [
      'Treating every "ch" as /tʃ/ or every "s" as /s/ loses 5–8 easy marks instantly.',
    ],
    table: {
      title: 'Five Letters That Hide Multiple Consonant Sounds',
      headers: ['Letter(s)', 'Sound 1 + Example', 'Sound 2 + Example', 'Sound 3 + Example'],
      rows: [
        ['ch', '/tʃ/ church', '/ʃ/ chef, machine', '/k/ chaos, chemist'],
        ['s', '/s/ bus', '/z/ busy, rise', '/ʒ/ pleasure, vision'],
        ['x', '/ks/ box, text', '/gz/ exact, exam', '/z/ xylophone'],
        ['gh', '/f/ cough, laugh', '/g/ ghost', 'Silent: light, bough'],
        ['th', '/θ/ author, bath', '/ð/ breathe, smooth', '/t/ thyme, Thomas'],
      ],
    },
    diagram: {
      title: 'Unified 44-Sound WAEC Map',
      ascii:
        '  +-------------------------------------------------------------+\n' +
        '  | 12 Pure Vowels  : 5 long (/iː,ɑː,ɔː,uː,ɜː/) + 7 short       |\n' +
        '  |  8 Diphthongs   : 5 closing (/eɪ,aɪ,ɔɪ,əʊ,aʊ/) + 3 centring |\n' +
        '  | 24 Consonants   : 8 V−/V+ pairs + /h, m, n, ŋ, l, r, j, w/  |\n' +
        '  +-------------------------------------------------------------+',
      description: 'Complete master inventory covering every phoneme examined in WAEC Paper 3 Test of Orals.',
    },
    workedExamples: [
      {
        problem: 'Pick the word with the same consonant sound as "**ch**oir": (A) chair (B) chef (C) echo (D) rich.',
        steps: [
          '"choir" = /ˈkwaɪə/ (initial consonant is /k/).',
          'Check options: chair /tʃ/, chef /ʃ/, echo /k/, rich /tʃ/.',
        ],
        answer: '(C) echo (/k/).',
      },
      {
        problem: 'Which word contains the same "s" sound as "vi**s**ion"? (A) tension (B) decision (C) pass (D) sugar.',
        steps: [
          '"vision" = /ˈvɪʒn/ (/ʒ/).',
          'tension /ʃ/, sugar /ʃ/, pass /s/, decision /dɪˈsɪʒn/ (/ʒ/).',
        ],
        answer: '(B) decision (/ʒ/).',
      },
    ],
    keyPoints: [
      '44 English phonemes = 12 pure vowels + 8 diphthongs + 24 consonants.',
      'Master multi-sound traps: ch (/tʃ, ʃ, k/), s (/s, z, ʃ, ʒ/), x (/ks, gz, z/), gh (/f, g, silent/).',
      'Memorize loanword clues: Greek "ch" → /k/ (chaos, echo); French "ch/g" → /ʃ, ʒ/ (chef, genre, beige).',
      'Check silent letters across "psalm, tomb, debt, receipt, island, castle, honest, thyme".',
    ],
    topicSummary:
      'Bringing all 44 English phonemes together highlights high-yield spelling anomalies across French and Greek loanwords ("ch", "s", "x", "gh", "th") alongside minimal-pair voicing contrasts—preparing SS2 students thoroughly for WAEC Paper 3.',
    practiceQuestions: [
      {question: '1. Group by "ch" sound (/tʃ/, /ʃ/, /k/): stomach, brochure, champion, anchor, chalet, watch.', answer: '/tʃ/: champion, watch; /ʃ/: brochure, chalet; /k/: stomach, anchor.'},
      {question: '2. Which word has the same "th" sound as "**Th**omas": (A) think (B) they (C) time (D) bath?', answer: '(C) time (/t/).'},
      {question: '3. Identify the consonant sound of "x" in "exam" vs "box".', answer: 'exam = /gz/ (voiced); box = /ks/ (voiceless).'},
      {question: '4. Give the exact phoneme represented by "s" in: "sugar", "measure", "music", "miss".', answer: 'sugar /ʃ/; measure /ʒ/; music /z/; miss /s/.'},
      {question: '5. How many silent letters are in "psychology" and "island"?', answer: 'psychology: 1 (initial p); island: 1 (s).'},
      {question: '6. State the total count of pure vowels, diphthongs, and consonants in Standard English.', answer: '12 pure vowels, 8 diphthongs, 24 consonants (44 total).'},
    ],
  },
  {
    id: 'ss2-english-t3-s1',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'english',
    order: 18,
    title: 'Expository & Report Writing',
    summary:
      'Distinguishing formal factual reports (eyewitness, committee, club, accident) from expository essays: objective past tense, numbered subheadings, Terms of Reference, findings, recommendations, and a complete model report.',
    readMinutes: 21,
    notes: [],
    introduction:
      'When a principal asks your science club why a lab fire started, or a police inspector reads a witness report of a highway crash, they do NOT want flowery metaphors—they want cold verified facts, exact dates, structured headings, and practical recommendations! Report writing builds directly on expository clarity while adding strict official formatting.',
    definitions: [
      {term: 'Formal Report', meaning: 'A structured, objective, factual account of an investigation, event, club activity, or accident prepared for an authority to inform decisions.'},
      {term: 'Terms of Reference', meaning: 'Opening section of an investigative report stating who commissioned it, when, and the exact task assigned.'},
      {term: 'Findings', meaning: 'Verified facts, eyewitness statements, measurements, and root causes uncovered during investigation—strictly separated from personal guesses.'},
      {term: 'Recommendations', meaning: 'Specific, realistic corrective actions proposed to prevent recurrence or improve outcomes.'},
      {term: 'Passive Impersonal Style', meaning: 'Restrained, non-emotional prose avoiding slang, anger, and gossip (e.g., "It was observed that..." rather than "I was super shocked").'},
    ],
    formulas: [
      {label: 'Official Investigative Report Blueprint', expression: 'TITLE → Terms of Reference / Intro → Findings (numbered subheadings) → Conclusion → Recommendations → Signature + Name + Title + Date', notes: 'Report uses PAST TENSE for events & findings; PRESENT/MODAL ("should") for recommendations!'},
      {label: 'Report vs Essay Check', expression: 'Subheadings allowed & encouraged in REPORTS!  |  Keep narrative essays smooth without numbered bullets.', notes: 'Huge visual clarity boost for markers!'},
    ],
    sections: [
      {
        heading: 'Report vs Expository Essay: Format & Tense Rules',
        paragraphs: [
          'Both genres rely on logic, balance, and evidence—yet a report adds official accountability (who wrote it, for whom, and what action comes next) plus clean numbered subheadings.',
        ],
        bullets: [
          'Expository essay: flows in continuous prose paragraphs ("Causes of Flooding...").',
          'Formal report: displays clear title, numbered sections (1.0 Introduction, 2.0 Findings, 3.0 Recommendations), and signed attribution block at the end.',
          '✗ Emotional rumour: "Everyone knows the greedy lab attendant sold the extinguisher!"',
          '✓ Factual finding: "Inspection revealed that the fire extinguisher inside Lab 2 had expired eight months earlier and lacked pressure."',
        ],
      },
      {
        heading: 'Model Short School Report (Lab Incident Investigation)',
        paragraphs: [
          '      REPORT OF THE COMMITTEE ON THE MINOR ELECTRICAL SPARK IN PHYSICS LAB\n\n1.0 Introduction / Terms of Reference\n     Following the directive of the Principal on 12th June, 2026, a three-member committee inspected the Physics Laboratory to determine the cause of the minor electrical spark observed during SS2 practicals.\n\n2.0 Findings\n     2.1 Faulty Socket: The wall socket beside Bench 3 showed scorch marks caused by loose internal copper screws.\n     2.2 Overloading: Four power packs and two soldering irons were plugged simultaneously into a single multi-plug extension rated below safe load.\n\n3.0 Recommendations\n     3.1 A certified electrician should replace all worn wall sockets before next term.\n     3.2 Students should operate no more than two appliances per approved extension box, supervised by the lab assistant.\n\nSubmitted by:\n[Signature]\nZainab Musa (Secretary, Science Safety Committee)\n15th June, 2026.',
        ],
      },
    ],
    typesList: [
      {name: 'Committee / Investigative Report', description: 'Diagnoses causes and submits formal recommendations.', example: 'Report on declining library usage.'},
      {name: 'Annual / Term Club Report', description: 'Summarizes meetings, finances, successes, and challenges.', example: 'Press Club End-of-Session Report.'},
      {name: 'Eyewitness / Accident Report', description: 'Chronological exact time, place, injuries, damages, and sequence.', example: 'Road crash witness statement.'},
    ],
    characteristics: [
      'Uses exact dates, times, numbers, and neutral verifiable facts.',
      'Reports stay calm, chronological, and impersonal with zero exclamation marks or slang.',
      'Clean numbered subheadings (1.0, 2.0, 3.0) make scanning effortless for busy officials and examiners.',
    ],
    advantages: [
      'Crisp official layout wins strong Organization marks immediately when a prompt asks for a report.',
    ],
    disadvantages: [
      'Mixing rumours with facts or forgetting recommendations/signature weakens official authority.',
    ],
    table: {
      title: 'Report Writing vs Expository Essay Comparison',
      headers: ['Feature', 'Expository Essay', 'Formal Report'],
      rows: [
        ['Subheadings?', 'Rarely (continuous prose)', 'YES (clearly numbered sections)'],
        ['Terms of Reference?', 'No', 'Yes (states who requested it & why)'],
        ['Recommendations List?', 'General conclusion', 'Concrete numbered action steps'],
        ['Signature & Date?', 'No', 'YES (Name, Title/Role, Date)'],
        ['Dominant Tense', 'Present (general truths)', 'Past (events/findings) + "should" (remedies)'],
      ],
    },
    diagram: {
      title: 'Standard Report Architecture Flow',
      ascii:
        '  [TITLE] -> [1.0 Terms / Purpose] -> [2.0 Findings]\n' +
        '                                            |\n' +
        '  [Signature + Name + Role + Date] <- [3.0 Recommendations]',
      description: 'Five-block report blueprint ensuring completeness, objectivity, and clear follow-up action.',
    },
    workedExamples: [
      {
        problem: 'Rewrite this biased witness statement into objective formal report English: "The crazy bus driver flew like a rocket and smashed the poor kiosk!"',
        steps: [
          'Strip emotional labels ("crazy", "flew like a rocket", "poor").',
          'State observable speed, action, and damage plainly in past tense.',
        ],
        answer: '"At approximately 8:15 a.m., a commercial bus travelling at high speed lost control and struck a wooden roadside kiosk."',
      },
      {
        problem: 'Draft two concrete, realistic recommendations to curb examination malpractice after finding crowded seating and weak invigilation.',
        steps: [
          'Directly mirror each finding with a practical "should" action.',
        ],
        answer: '3.1 The Examination Officer should space desks at least one metre apart across two halls.\n3.2 At least two invigilators should monitor every room continuously throughout each paper.',
      },
    ],
    keyPoints: [
      'Include Title, Introduction/Terms of Reference, Findings, Recommendations, and Signed Attribution Block.',
      'Use past tense for events/findings and "should / must" present modals for recommendations.',
      'Report ONLY verified facts—keep gossip, slang, and emotional blame strictly out.',
      'Match every recommendation directly to a specific finding uncovered above.',
    ],
    topicSummary:
      'Formal reports extend expository clarity with numbered subheadings, Terms of Reference, verified factual findings in past tense, directly matched recommendations, and a signed official closing block—distinct from continuous expository essays.',
    practiceQuestions: [
      {question: '1. State the difference between "Findings" and "Recommendations" in a formal report.', answer: 'Findings state verified facts and causes discovered (past tense); recommendations suggest practical corrective actions for the future ("should").'},
      {question: '2. Why should exclamation marks and slang never appear in a formal report?', answer: 'Reports demand calm, objective, authoritative register suitable for official decisions.'},
      {question: '3. Name the four items belonging inside a report’s closing sign-off block.', answer: 'Signature, full name, official role/title (e.g., Secretary), and date.'},
      {question: '4. Give three details an eyewitness accident report MUST include.', answer: 'Exact date/time, precise location, vehicles/parties involved, sequence of events, and resulting injuries/damage.'},
      {question: '5. Rewrite objectively: "Half the lazy club members didn’t bother showing up."', answer: '"Attendance records indicated that only 50% of registered club members attended the meetings."'},
      {question: '6. State what "Terms of Reference" tells the reader.', answer: 'Who commissioned the report, when it was requested, and the exact scope/purpose of the investigation.'},
    ],
  },
  {
    id: 'ss2-english-t3-s2',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'english',
    order: 19,
    title: 'Stress Patterns (3- to 5-Syllable Words)',
    summary:
      'Advanced multisyllabic stress mapping across 3-, 4-, and 5-syllable WAEC vocabulary: penultimate vs antepenultimate rules, secondary stress, word-family stress shifts (PHOtograph / phoTOgraphy / photoGRAphic), and Nigerian-English stress corrections.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Short two-syllable words are easy—yet WAEC Paper 3 loves springing four- and five-syllable giants like "in-ter-na-tion-al", "e-lec-tri-ci-ty", "ad-min-is-tra-tion", and "ne-ces-sa-ry"! Rather than memorizing thousands individually, learning penultimate (2nd-from-end), antepenultimate (3rd-from-end), and root-shift patterns decodes nearly every long word instantly.',
    definitions: [
      {term: 'Penultimate Syllable', meaning: 'The second syllable counting backward from the end of a word (e.g., "-CA-" in edu-CA-tion).'},
      {term: 'Antepenultimate Syllable', meaning: 'The third syllable counting backward from the end of a word (e.g., "-O-" in bi-O-lo-gy).'},
      {term: 'Secondary Stress (ˌ)', meaning: 'A softer subsidiary beat inside long words occurring two syllables before or after primary stress (e.g., ˌecoˈnomic, ˌuniˈversity).'},
      {term: 'Stress-Neutral Suffix', meaning: 'An ending (-ness, -less, -ment, -ful, -ly, -er, -able) that leaves the root word’s stress completely untouched (e.g., DEvelop → DEvelopment; COMfort → COMfortable).'},
      {term: 'Stress-Shifting Suffix', meaning: 'An ending (-tion, -ic, -ity, -graphy, -ian, -ee) that actively pulls primary stress to a new syllable.'},
    ],
    formulas: [
      {label: 'Penultimate (2nd from End)', expression: '-tion / -sion / -ic / -ical / -ian / -ious / -ment* → 2nd syllable from end', notes: 'Wait: -ment is stress-neutral (a-GREE-ment, GO-vern-ment, de-VEL-op-ment)!'},
      {label: 'Antepenultimate (3rd from End)', expression: '-ity / -cy / -ty / -gy / -phy / -try / -ate / -ise → 3rd syllable from end', notes: 'a-BI-li-ty, de-MO-cra-cy, ge-O-gra-phy, NE-ces-si-ty, AP-pre-ci-ate (note exception!).'},
      {label: 'Stress-Neutral Endings', expression: '-ful, -less, -ness, -ment, -ly, -er, -ist, -hood  →  Keep root stress!', notes: 'e.g., EN-gi-neer? NO, -eer shifts! But HAP-pi-ness, GOV-ern-ment keep root!'},
    ],
    sections: [
      {
        heading: 'Word-Family Stress Shifts You Must Know',
        paragraphs: [
          'Watching ONE root dance across 3–5 syllables proves the suffix rules better than any chart:',
        ],
        bullets: [
          'PHO-to-graph (1st) → pho-TO-gra-pher (2nd) → pho-to-GRA-phic (3rd)!',
          'E-co-no-my (2nd: e-CO-no-my) → e-co-NO-mic (3rd) → e-co-no-MI-cal? NO: e-co-NO-mi-cal (3rd)!',
          'DE-mo-crat (1st) → de-MO-cra-cy (2nd) → de-mo-CRA-tic (3rd)!',
          'A-CA-de-my (2nd: a-CA-de-my) → a-ca-DE-mic (3rd) → a-ca-de-MI-cian (4th)!',
        ],
      },
      {
        heading: 'Correcting Chronic Nigerian-English Long-Word Stress Errors',
        paragraphs: [
          'Examiners deliberately pick words frequently mis-stressed locally—drill the right beat loudly!',
        ],
        bullets: [
          '✗ ex-PE-ri-ence? ✓ ex-PE-ri-ence (2nd).  ✗ a-GRIC-ul-ture? ✓ AG-ri-cul-ture (1st!).',
          '✗ con-GRA-tu-late (2nd ✓) | ✗ ad-mi-NIS-tra-tor? ✓ ad-MIN-is-tra-tor (2nd!).',
          '✗ cha-rac-TE-ris-tic (4th ✓) | ✗ in-te-RES-ting? ✓ IN-ter-est-ing (1st!).',
          '✗ un-der-STAND-a-ble (3rd ✓) | ✗ NE-ces-sa-ry (1st ✓ — NOT ne-CES-sa-ry!).',
          '✗ ce-RE-mo-ny? ✓ CE-re-mo-ny (1st!) | ✗ ca-TE-go-ry? ✓ CA-te-go-ry (1st!).',
          '✗ po-LI-ti-cal (2nd ✓) | ✗ par-TI-ci-pate (2nd ✓) | ✗ ac-CU-mu-late (2nd ✓).',
        ],
      },
    ],
    typesList: [
      {name: 'Penultimate Words (2nd from end)', description: 'Driven by -tion, -ic, -ian, -ious.', example: 'ap-pre-ci-A-tion, ma-the-MA-tics.'},
      {name: 'Antepenultimate Words (3rd from end)', description: 'Driven by -ity, -gy, -phy, -cy, -al.', example: 're-spon-si-BI-li-ty, tech-NO-lo-gy.'},
      {name: 'Initial-Stressed 4-Syllables', description: 'Exceptions examiners love testing!', example: 'CE-re-mo-ny, CA-te-go-ry, NE-ces-sa-ry, COM-fort-a-ble.'},
    ],
    characteristics: [
      'First count exact spoken syllables (ignore silent endings like "-e" in "care", "-ed" in "worked"!).',
      'Watch words with "-ary/-ory" endings: British RP stresses 1st syllable (SE-cre-ta-ry, CA-te-go-ry, CE-re-mo-ny, NE-ces-sa-ry).',
    ],
    advantages: [
      'Counting backward from suffixes decodes even unfamiliar 5-syllable words inside Paper 3 accurately.',
    ],
    disadvantages: [
      'Counting letters instead of vowel beats misplaces syllables ("com-fort-able" has 3–4 beats, NOT 5!).',
    ],
    table: {
      title: 'High-Frequency WAEC Long-Word Stress Fixes',
      headers: ['Word', 'Syllables', '✗ Common Wrong Beat', '✓ Standard British/WAEC Stress'],
      rows: [
        ['agriculture', '4', 'a-gri-CUL-ture', 'AG-ri-cul-ture (1st)'],
        ['ceremony', '4', 'ce-re-MO-ny', 'CE-re-mo-ny (1st)'],
        ['category', '4', 'ca-TE-go-ry', 'CA-te-go-ry (1st)'],
        ['necessary', '4', 'ne-CES-sa-ry', 'NE-ces-sa-ry (1st)'],
        ['administrator', '5', 'ad-mi-nis-TRA-tor', 'ad-MIN-is-tra-tor (2nd)'],
        ['electricity', '5', 'e-lec-tri-CI-ty', 'e-lec-TRI-ci-ty (3rd)'],
      ],
    },
    diagram: {
      title: 'Backward Counting Stress Rule',
      ascii:
        '  Word:  u - ni - VER - si - ty      (5 syllables)\n' +
        '         5    4    3     2    1      <-- count from END!\n' +
        '  Ending "-ity" hits #3 (antepenultimate)  ==>  u-ni-VER-si-ty!\n' +
        '\n' +
        '  Word:  i - den - ti - fi - CA - tion (6 syllables)\n' +
        '  Ending "-tion" hits #2 (penultimate)     ==>  i-den-ti-fi-CA-tion!',
      description: 'Counting backward from the suffix works cleanly regardless of how long the word grows.',
    },
    workedExamples: [
      {
        problem: 'Pick the word with a DIFFERENT stress pattern from the rest: (A) electricity (B) opportunity (C) university (D) ceremony.',
        steps: [
          'All three "-ity" words stress 3rd from end (e-lec-TRI-ci-ty, op-por-TU-ni-ty, u-ni-VER-si-ty — middle beat).',
          '"ceremony" stresses 1st syllable (CE-re-mo-ny — 4th from end!).',
        ],
        answer: '(D) ceremony (CE-re-mo-ny).',
      },
      {
        problem: 'Identify the primary stressed syllable in "responsibility" and "characteristic".',
        steps: [
          're-spon-si-BI-li-ty: "-ity" rule (3rd from end) → BI (4th from start).',
          'cha-rac-te-RIS-tic: "-ic" rule (2nd from end) → RIS (4th from start).',
        ],
        answer: 're-spon-si-BI-li-ty; cha-rac-te-RIS-tic.',
      },
    ],
    keyPoints: [
      'Always count backward from the suffix: -tion/-ic/-ian = 2nd from end; -ity/-gy/-phy/-cy = 3rd from end.',
      'Neutral endings (-ness, -ment, -ful, -less, -ly) preserve root stress.',
      'Memorize 1st-syllable 4-syllable giants: AG-ri-cul-ture, CE-re-mo-ny, CA-te-go-ry, NE-ces-sa-ry, COM-fort-a-ble.',
      'Double-check "ad-MIN-is-tra-tor" and "IN-ter-est-ing".',
    ],
    topicSummary:
      'Multisyllable word stress becomes predictable once you count backward from the ending suffix (-tion/-ic penultimate, -ity/-gy/-phy antepenultimate) while memorizing key initial-stressed traps like AGriculture, CEremony, CAtegory, and NEcessary.',
    practiceQuestions: [
      {question: '1. Write the stressed syllable in CAPS: (a) mathematics (b) biology (c) necessary (d) examination.', answer: '(a) ma-the-MA-tics; (b) bi-O-lo-gy; (c) NE-ces-sa-ry; (d) ex-a-mi-NA-tion.'},
      {question: '2. Mark primary stress in: "comfortable", "interesting", "secretary", "administrator".', answer: 'COM-fort-a-ble; IN-ter-est-ing; SE-cre-ta-ry; ad-MIN-is-tra-tor.'},
      {question: '3. Shift stress cleanly across: "academy → academic → academician".', answer: 'a-CA-de-my → a-ca-DE-mic → a-ca-de-MI-cian.'},
      {question: '4. Explain what a "stress-neutral suffix" is and give three examples.', answer: 'A suffix that does not move the root word’s stress (e.g., -ness, -ment, -ful, -less, -ly).'},
      {question: '5. Choose the word stressed on the 2nd syllable: (A) agriculture (B) category (C) develop (D) ceremony.', answer: '(C) de-VEL-op.'},
      {question: '6. Count syllables carefully and stress: "responsibility".', answer: '6 syllables: re-spon-si-BI-li-ty (4th syllable / 3rd from end).'},
    ],
  },
  {
    id: 'ss2-english-t3-s3',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'english',
    order: 20,
    title: 'Critical Reading & Implied Meaning',
    summary:
      'Evaluating arguments logically: spotting assumptions, logical fallacies (ad hominem, hasty generalization, straw man, false dilemma), drawing valid inferences vs over-generalizations, and analyzing a worked editorial passage.',
    readMinutes: 20,
    notes: [],
    introduction:
      'Comprehension goes far beyond hunting facts—JAMB Use of English and senior WAEC passages test whether you can spot what an author IMPLIES without printing it verbatim, test whether an argument relies on weak reasoning, and refuse to accept wild exaggerations disguised as facts. Critical reading protects you both in the exam hall and across everyday news and social media.',
    definitions: [
      {term: 'Inference', meaning: 'A logical conclusion deduced strictly from clues inside the text combined with common reason—NOT explicitly stated word for word.'},
      {term: 'Hidden Assumption', meaning: 'An unstated belief taken for granted inside an argument that must be true for the author’s conclusion to hold.'},
      {term: 'Logical Fallacy', meaning: 'A flaw in reasoning that makes an argument unsound even when it sounds persuasive (e.g., hasty generalization, personal attack).'},
      {term: 'Ad Hominem', meaning: 'Fallacy attacking a speaker’s character, background, or appearance instead of addressing their actual argument.'},
      {term: 'Hasty Generalization', meaning: 'Jumping to a sweeping conclusion about an entire group based on only one or two unrepresentative cases.'},
      {term: 'False Dilemma (Either–Or Fallacy)', meaning: 'Falsely claiming only two extreme choices exist when sensible middle options remain.'},
    ],
    formulas: [
      {label: 'Valid Inference Boundary Rule', expression: 'Text Clue + Logical Deduction = VALID Inference  |  Outside Guess / Extreme "ALWAYS/NEVER" = INVALID!', notes: 'In JAMB MCQs, eliminate extreme options containing "all, never, only, completely" unless text proves them!'},
    ],
    sections: [
      {
        heading: 'Four Common Fallacies Hidden in Persuasive Passages',
        paragraphs: [
          'Train your eye to flag flawed persuasion immediately when reading speeches, adverts, and opinion editorials:',
        ],
        bullets: [
          'Ad hominem: "Ignore his road-safety proposal—he failed Biology in SS2!" (Attacks the person, not the plan!)',
          'Hasty generalization: "Two taxis overcharged me, so all taxi drivers are thieves."',
          'False dilemma: "Either we ban all phones from school or our students will fail every exam." (Ignores regulated use!)',
          'Appeal to emotion / popularity: "Everyone buys this whitening cream, so it must be safe!"',
        ],
      },
      {
        heading: 'Worked Critical Reading Passage (Editorial Analysis)',
        paragraphs: [
          'PASSAGE: "Within ten minutes of the new toll gate opening, two commuter buses refused to pay and sparked a queue. Predictably, critics immediately demanded the entire highway project be scrapped—conveniently forgetting that drivers had spent the previous decade bouncing over mud tracks that doubled travel time and damaged axles weekly. Progress rarely arrives without brief friction; judging a ten-year solution by its first ten minutes is shortsighted."',
        ],
        bullets: [
          'Q1: What is implied about the road BEFORE the highway project? → Ans: It was in terrible unpaved condition, slow to travel on, and frequently damaged vehicles.',
          'Q2: What logical flaw does the author accuse critics of? → Ans: Hasty generalization (judging an entire long-term project by one brief 10-minute disruption).',
          'Q3: Is the author neutral or supportive of the toll highway? → Ans: Supportive (calling it "progress" and "ten-year solution", dismissing critics as "shortsighted").',
          'Q4: Valid or Invalid inference? "Every commuter bus driver hates paying tolls." → Ans: INVALID — only *two* buses refused!',
        ],
      },
    ],
    typesList: [
      {name: 'Valid Inference', description: 'Follows directly and cautiously from passage evidence.', example: '"bouncing over mud tracks" implies unpaved poor road.'},
      {name: 'Unsupported Leap', description: 'Goes beyond text proof (often extreme).', example: '"All citizens supported the toll gate." (Not stated!)'},
      {name: 'Logical Fallacy', description: 'Persuasive illusion hiding broken logic.', example: 'Ad hominem, hasty generalization, false dilemma.'},
    ],
    characteristics: [
      'True inferences use cautious qualifiers ("likely", "suggests", "implies", "some") rather than absolute "always/never".',
      'Evaluating arguments means separating HOW strongly it sounds from HOW solidly it is proved.',
    ],
    advantages: [
      'Sharpened inference skills unlock JAMB’s hardest comprehension options and guard against misinformation online.',
    ],
    disadvantages: [
      'Bringing strong personal bias into an exam passage tricks readers into picking what *they* believe instead of what the *author* implied.',
    ],
    table: {
      title: 'Quick Reference: 4 Logical Fallacies in Passages',
      headers: ['Fallacy', 'What It Does', 'Classic Example'],
      rows: [
        ['Ad Hominem', 'Attacks person instead of idea', '"Don’t trust her budget; she dresses plainly."'],
        ['Hasty Generalization', 'Judges whole group from tiny sample', '"One boy cheated, so SS2 is dishonest."'],
        ['False Dilemma', 'Forces only 2 extreme choices', '"Build factories or starve forever."'],
        ['Bandwagon / Popularity', '"Everyone does it" = "right"', '"Millions share this rumour, so it’s true."'],
      ],
    },
    diagram: {
      title: 'Inference Safety Zone',
      ascii:
        '  [EXPLICIT TEXT] ---> [VALID INFERENCE]  |  ---x--- [WILD LEAP / BIAS]\n' +
        '  "2 buses refused"    "Some resisted"    |      "All drivers rebelled!"',
      description: 'Valid inferences stand cautiously inside text clues without crossing into unsupported extremes.',
    },
    workedExamples: [
      {
        problem: 'Identify the hidden assumption in: "Ada bought an expensive laptop, so she is guaranteed straight As in Computer Studies."',
        steps: [
          'Conclusion: straight As guaranteed.',
          'Evidence given: expensive laptop only.',
          'Unstated link required: owning costly equipment automatically produces top academic mastery.',
        ],
        answer: 'Hidden assumption: having expensive equipment alone guarantees academic excellence (ignoring study, teaching, and practice).',
      },
      {
        problem: 'Name the fallacy: "Either we silence critical journalists or our country collapses into chaos."',
        steps: [
          'Presents only two extreme outcomes, erasing lawful regulation and constructive criticism.',
        ],
        answer: 'False dilemma (either–or fallacy).',
      },
    ],
    keyPoints: [
      'Answer strictly from passage clues—leave outside assumptions at the exam door.',
      'Be wary of absolute JAMB distractors using "all, never, always, completely".',
      'Spot four classic fallacies: ad hominem, hasty generalization, false dilemma, and bandwagon.',
      'Always test an author’s unstated hidden assumption before accepting their conclusion.',
    ],
    topicSummary:
      'Critical reading distinguishes grounded inferences from wild leaps, uncovers hidden assumptions inside persuasive prose, detects common logical fallacies (ad hominem, hasty generalization, false dilemma, bandwagon), and separates author stance from verifiable evidence.',
    practiceQuestions: [
      {question: '1. Differentiate between an "explicit statement" and an "implied meaning".', answer: 'Explicit = printed directly in the text; implied = deduced logically from clues without being stated directly.'},
      {question: '2. Name the fallacy: "My cousin ate spoilt fish in Benin, so all coastal food is dangerous."', answer: 'Hasty generalization.'},
      {question: '3. Name the fallacy: "Ignore the doctor’s malaria advice because he drives an old car."', answer: 'Ad hominem (attacking the speaker instead of the advice).'},
      {question: '4. Why are MCQ choices containing "only", "never", or "every" frequently wrong in inference questions?', answer: 'Careful passages rarely support absolute claims; distractors overstretch limited evidence.'},
      {question: '5. State one hidden assumption behind: "He studies ten hours nightly, so he will top the class."', answer: 'Study duration alone automatically guarantees top comprehension and exam performance.'},
      {question: '6. From the toll-gate passage, give one phrase showing the author’s positive bias toward the new highway.', answer: '"ten-year solution" or "progress rarely arrives without brief friction".'},
    ],
  },
];
