import type { ExtraSubjectTopic } from '../../types';

export const LIT_SSS_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'lit-3',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'Third Term',
    order: 17,
    title: 'Poetry Analysis, Prosody & Unseen Tone',
    summary:
      'Systematic framework for scanning metre, detecting tone shifts, identifying speaker vs. poet, and analysing unseen poetry passages.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Approaching an unfamiliar poem in WAEC or JAMB examinations often intimidates candidates because poetry condenses intense emotion, layered imagery, and rhythmic music into compact lines. Yet unseen poetry analysis follows a clear discipline: separate the fictional persona from the poet, read to sentence punctuation rather than pausing blindly at every line break, trace shifts in tone across stanzas, and verify how metre and sound reinforce meaning. Mastery turns unseen poetry into reliable high-scoring marks.',
    definitions: [
      {
        term: 'Persona',
        meaning:
          'The fictional speaking voice or mask adopted by a poet inside a poem, which may differ entirely in age, gender, or morality from the poet.',
      },
      {
        term: 'Prosody',
        meaning:
          'The systematic study of poetic rhythm, stressed and unstressed syllable patterns (metre), sound textures, and stanzaic form.',
      },
      {
        term: 'Scansion',
        meaning:
          'The analytical marking of stressed (/) and unstressed (˘) syllables in verse lines to identify metric feet and rhythmic variations.',
      },
      {
        term: 'Metre',
        meaning:
          'A recurring, measurable pattern of stressed and unstressed syllables forming rhythmic beats across lines of poetry.',
      },
      {
        term: 'Volta (Turn)',
        meaning:
          'A structural pivot or shift in argument, emotion, or tone occurring partway through a poem, especially between octave and sestet in a sonnet.',
      },
    ],
    formulas: [
      {
        label: 'Four Common Metrical Feet',
        expression: 'Iamb (˘ /) | Trochee (/ ˘) | Anapaest (˘ ˘ /) | Dactyl (/ ˘ ˘)',
        notes: 'Identifies basic rhythmic units when scanning poetic lines.',
      },
      {
        label: 'TPCASTT Unseen Poetry Protocol',
        expression: 'Title → Paraphrase → Connotation → Attitude (Tone) → Shifts (Volta) → Title Revisited → Theme',
        notes: 'Step-by-step framework for decoding unseen poems under exam timing.',
      },
    ],
    sections: [
      {
        heading: 'Decoding Meter, Foot Counts, and Rhythmic Expressiveness',
        paragraphs: [
          'To scan a line, read aloud naturally and mark heavy syllables (/) against light ones (˘). Count how many feet fill each line: three feet form trimeter, four tetrameter, and five pentameter.',
          'Iambic pentameter (five unstressed-stressed pairs, ten syllables) remains English poetry’s workhorse because it mirrors natural heartbeat and spoken cadence. Yet great poets introduce deliberate trochaic reversals or spondaic double stresses ("Break, break, break") whenever shock, urgency, or grief disrupts calm order.',
        ],
      },
      {
        heading: 'Separating Poet from Persona and Tracking Shifts in Tone',
        paragraphs: [
          'A fatal unseen-poetry blunder is assuming the "I" speaking inside every poem is the poet personally. Robert Browning’s speaker in "My Last Duchess" is a chilling Renaissance Duke boasting over his late wife’s portrait—dramatic irony reveals his cruelty precisely because the poet exposes the persona’s vanity.',
          'Similarly, track transition words ("Yet", "But", "However", "Suddenly") and punctuation shifts to catch the volta where anger melts into acceptance or nostalgia sharpens into protest.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Iambic Pentameter',
        description:
          'Ten-syllable lines containing five alternating unstressed-then-stressed beats.',
        example: '"Shall I compare thee to a summer’s day?"',
      },
      {
        name: 'Blank Verse',
        description:
          'Unrhymed iambic pentameter widely used in Shakespearean plays and epics for dignified spoken naturalness.',
        example: 'Milton’s Paradise Lost; Hamlet’s soliloquies.',
      },
      {
        name: 'Free Verse (Vers Libre)',
        description:
          'Poetry abandoning fixed meter and regular rhyme while relying on speech cadence, repetition, line breaks, and vivid imagery.',
        example: 'Modern African & contemporary lyric poetry.',
      },
    ],
    characteristics: [
      'Scansion follows natural spoken emphasis rather than forcing robotic syllable chopping.',
      'Conjunctions like "Yet", "Still", and "Then" frequently signal crucial shifts in speaker attitude.',
      'Blank verse keeps strict meter without end rhyme, whereas free verse omits both fixed meter and rhyme scheme.',
      'Punctuation—not line endings—governs literal sentence grammar during initial paraphrasing.',
    ],
    advantages: [
      'Provides an objective toolkit for explaining why verse feels soothing, urgent, or discordant.',
      'Protects candidates from misreading ironic personae as direct author confession.',
      'Works reliably on any unfamiliar poem across WAEC, NECO, and JAMB unseen sections.',
    ],
    disadvantages: [
      'Counting feet mechanically without linking rhythm to emotion yields dry, unconvincing answers.',
      'Ignoring enjambment while paraphrasing sentences mid-clause produces nonsensical interpretations.',
      'Confusing blank verse with free verse loses basic terminology marks.',
    ],
    table: {
      title: 'Prosody Reference: Feet and Verse Forms',
      headers: ['Term', 'Syllable Pattern / Rule', 'Example Word / Line', 'Typical Effect'],
      rows: [
        ['Iamb (˘ /)', 'Unstressed + Stressed', 'a-BOVE / to-DAY', 'Natural rising speech flow'],
        ['Trochee (/ ˘)', 'Stressed + Unstressed', 'TI-ger / DOU-ble', 'Chanting, urgent, incantatory'],
        ['Spondee (/ /)', 'Stressed + Stressed', 'HEART-BREAK / DEAD STOP', 'Heavy emphasis or blunt shock'],
        ['Blank Verse', 'Unrhymed iambic pentameter', 'Hamlet’s soliloquies', 'Dignified dramatic realism'],
        ['Free Verse', 'No fixed meter or rhyme', 'Modernist & contemporary verse', 'Conversational freedom & organic cadence'],
      ],
    },
    diagram: {
      title: 'Unseen Poem Reading Sequence (From Literal Meaning to Tone)',
      ascii: `1. Read Sentences (ignore line-breaks) --> 2. Identify Persona & Situation
                    |
                    v
4. Analyse Imagery, Meter & Volta <-------- 3. Spot Diction Clues & Tone Shift`,
      description:
        'Four-stage workflow guiding students from literal sentence comprehension to figurative, metrical, and tonal analysis.',
    },
    workedExamples: [
      {
        problem:
          'Scan the line "The cur-few tolls the knell of part-ing day" and state its meter.',
        steps: [
          'Divide into syllables (10 total) and mark natural stresses: The CUR-few TOLLS the KNELL of PART-ing DAY.',
          'Group into pairs: (˘ /) (˘ /) (˘ /) (˘ /) (˘ /) -> five iambs.',
          'Identify form: Five iambic feet = Iambic Pentameter.',
        ],
        answer: 'Iambic pentameter (five unstressed-stressed feet matching solemn evening pacing).',
      },
      {
        problem:
          'Read: "We marched with banners bright and songs of gold, / Counting our medals before night had come; / Yet silence met us on the bloodied ridge." Explain the shift in tone.',
        steps: [
          'Examine lines 1–2 diction: "banners bright", "songs of gold", confident pride -> triumphant, boastful tone.',
          'Spot pivot word at start of line 3: "Yet".',
          'Examine line 3 diction: "silence", "bloodied ridge" -> sobering shock, disillusionment, grief.',
        ],
        answer: 'The tone shifts sharply at "Yet" from premature triumphalism to grim disillusionment.',
      },
    ],
    keyPoints: [
      'Blank verse has regular iambic pentameter without rhyme; free verse lacks regular meter and rhyme.',
      'Always distinguish the poem’s fictional speaker (persona) from the poet.',
      'Look for turning words ("But", "Yet", "However") to locate tonal shifts or the volta.',
      'Read poetry sentence-by-sentence using punctuation before analysing lineation effects.',
      'Link prosodic devices directly to mood—fast trochees feel urgent; spondees convey gravity.',
    ],
    topicSummary:
      'Unseen poetry analysis integrates literal paraphrasing, persona awareness, scansion of metrical feet, and detection of tonal shifts to unlock poetic craft.',
    practiceQuestions: [
      {
        question: 'What is unrhymed poetry written steadily in iambic pentameter called?',
        answer: 'Blank verse',
        explanation: 'Blank verse maintains regular iambic pentameter without end rhyme.',
      },
      {
        question: 'Which metrical foot consists of one unstressed syllable followed by one stressed syllable (˘ /)?',
        answer: 'Iamb',
        explanation: 'An iamb rises from an unstressed syllable to a stressed beat.',
      },
      {
        question: 'What is the fictional speaker whose voice narrates a poem accurately termed?',
        answer: 'Persona',
        explanation: 'Persona identifies the dramatic mask or speaker constructed inside the poem.',
      },
      {
        question: 'What is the process of marking stressed and unstressed syllables to determine poetic meter called?',
        answer: 'Scansion',
        explanation: 'Scansion maps syllable stresses and foot boundaries across verse lines.',
      },
      {
        question: 'Which term names the abrupt shift in thought or emotion between lines 8 and 9 of a sonnet?',
        answer: 'Volta',
        explanation: 'Volta ("turn") signals a decisive argumentative or tonal pivot in a poem.',
      },
      {
        question: 'Which verse form rejects both fixed metrical feet and consistent end-rhyme schemes?',
        answer: 'Free verse',
        explanation: 'Free verse achieves musicality through natural cadence and imagery rather than fixed meter or rhyme.',
      },
    ],
  },
  {
    id: 'sss-literature-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'Third Term',
    order: 18,
    title: 'Poetry Forms: Sonnet, Ode, Elegy',
    summary:
      'Lyric, narrative, and dramatic verse genres including Petrarchan/Shakespearean sonnets, Pindaric/Horatian odes, elegy, ballad, and epic.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Poems inherit traditional architectural shapes—forms refined over centuries to suit specific human occasions such as courtship, public celebration, mourning, or heroic legend. Recognizing whether a poet chooses the strict fourteen-line argument of a sonnet, the stately tribute of an ode, the mournful consolation of an elegy, or the musical storytelling of a ballad immediately reveals expectations the poet either honours or subverts.',
    definitions: [
      {
        term: 'Sonnet',
        meaning:
          'A fourteen-line lyric poem traditionally written in iambic pentameter following a fixed rhyme scheme and logical turn (volta).',
      },
      {
        term: 'Ode',
        meaning:
          'A formal, elevated lyric poem expressing deep praise, admiration, or solemn meditation toward a person, object, nature scene, or abstract ideal.',
      },
      {
        term: 'Elegy',
        meaning:
          'A reflective lyric poem lamenting the death of a specific person or mourning transience, often progressing from grief toward consolation.',
      },
      {
        term: 'Ballad',
        meaning:
          'A folk or literary narrative poem written in simple quatrains with steady rhythm and refrains to tell a dramatic story for singing.',
      },
      {
        term: 'Epic',
        meaning:
          'A long, grand narrative poem recounting heroic deeds of legendary figures and cosmic events vital to a nation or culture.',
      },
    ],
    formulas: [
      {
        label: 'Petrarchan (Italian) Sonnet Blueprint',
        expression: '14 lines = Octave (8 lines: ABBAABBA) + Volta + Sestet (6 lines: CDECDE or CDCDCD)',
        notes: 'Identifies Italian sonnet structure presenting a problem in the octave and answer in the sestet.',
      },
      {
        label: 'Shakespearean (English) Sonnet Blueprint',
        expression: '14 lines = 3 Quatrains (ABAB CDCD EFEF) + Concluding Rhyming Couplet (GG)',
        notes: 'Identifies English sonnet structure building three variations toward an epigrammatic twist.',
      },
    ],
    sections: [
      {
        heading: 'The Two Great Sonnet Traditions: Petrarchan and Shakespearean',
        paragraphs: [
          'Both sonnet models share fourteen iambic pentameter lines, yet divide thought differently. The Petrarchan sonnet splits cleanly into an eight-line octave raising a dilemma or desire, followed after line 8 by a six-line sestet offering resolution or reversal.',
          'The Shakespearean sonnet organizes argument into three progressive four-line quatrains culminating in a razor-sharp two-line rhyming couplet (GG) that summarizes, clinches, or ironically twists the preceding twelve lines.',
        ],
      },
      {
        heading: 'Lyric vs. Narrative Forms: Ode, Elegy, Ballad, and Epic',
        paragraphs: [
          'Lyric forms—sonnets, odes, elegies, and pastorals—concentrate on subjective emotion rather than plot action. An ode addresses its subject nobly (Keats’s "Ode to a Nightingale"); an elegy transforms personal bereavement into enduring reflection (Thomas Gray’s "Elegy Written in a Country Churchyard" or Christopher Okigbo’s laments).',
          'In contrast, ballads tell gripping folk tales of love and betrayal in song-like quatrains, while epics such as Homer’s Odyssey or Sunjata celebrate foundational heroic journeys.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Lyric Poetry',
        description:
          'Brief, musical verse voicing personal feelings, meditations, or sensory reflections of a single speaker.',
        example: 'Sonnets, odes, elegies.',
      },
      {
        name: 'Pastoral Poetry',
        description:
          'Idealized verse celebrating peaceful rural shepherd life, nature’s harmony, and uncorrupted simplicity over city ambition.',
        example: 'Marlowe’s "The Passionate Shepherd to His Love".',
      },
      {
        name: 'Mock-Epic',
        description:
          'Satirical poem applying lofty epic machinery—invocations, gods, grand similes—to trivial quarrels.',
        example: 'Alexander Pope’s The Rape of the Lock.',
      },
    ],
    characteristics: [
      'Traditional elegies follow three emotional stages: lamentation of loss, praise of the deceased, and final solace.',
      'Folk ballads rely on repetition, abrupt dialogue, and incremental refrains suited to oral performance.',
      'Epics feature in medias res openings, divine intervention, catalogues of warriors, and elevated grand style.',
      'Shakespearean couplets carry heavy rhetorical punch—often reversing the tone of earlier quatrains.',
    ],
    advantages: [
      'Form recognition instantly reveals structural turning points during unseen exam readings.',
      'Tight sonnet constraints force poets to compress maximum meaning into crisp imagery.',
      'Distinguishing narrative poems from lyric meditations sharpens genre classification.',
    ],
    disadvantages: [
      'Confusing elegy (solemn meditative poem on death) with eulogy (prose speech praising someone) mixes genres.',
      'Calling any short sad poem a "sonnet" ignores the mandatory 14-line, structured rhyme rule.',
      'Overlooking irony in mock-epics turns playful satire into pompous nonsense.',
    ],
    table: {
      title: 'Classification of Major Poetic Forms',
      headers: ['Form', 'Category', 'Structure / Length', 'Central Subject / Purpose'],
      rows: [
        ['Petrarchan Sonnet', 'Lyric', '14 lines (8 + 6; ABBAABBA...)', 'Problem & resolution (love, faith, struggle)'],
        ['Shakespearean Sonnet', 'Lyric', '14 lines (4+4+4+2; ...GG)', 'Developing imagery + final couplet twist'],
        ['Ode', 'Lyric', 'Variable stanzas, lofty diction', 'Dignified praise or philosophical tribute'],
        ['Elegy', 'Lyric', 'Variable stanzas, solemn tone', 'Mourning death & seeking consolation'],
        ['Ballad', 'Narrative', 'Quatrains (often ABCB) + refrain', 'Dramatic folk story meant to be sung'],
        ['Epic', 'Narrative', 'Book-length elevated verse', 'National myths & heroic quests'],
      ],
    },
    diagram: {
      title: 'Architectural Comparison: Petrarchan vs. Shakespearean Sonnet',
      ascii: `PETRARCHAN (8 + 6)                 SHAKESPEAREAN (4 + 4 + 4 + 2)
+--------------------+             +-------------------------+
| Octave (ABBAABBA)  |             | Quatrain 1 (ABAB)       |
|  Raises Question   |             | Quatrain 2 (CDCD)       |
+--------------------+ <-- Volta   | Quatrain 3 (EFEF)       |
| Sestet (CDECDE)    |             +-------------------------+
|  Resolves Tension  |             | Couplet (GG): Twist!    |
+--------------------+             +-------------------------+`,
      description:
        'Side-by-side structural map contrasting the 8+6 octave-sestet split of a Petrarchan sonnet with the 4+4+4+2 progression of a Shakespearean sonnet.',
    },
    workedExamples: [
      {
        problem:
          'A fourteen-line poem has end rhymes ending with: day / temperate / May / date / shines / dimmed / declines / untrimmed / fade / owest / shade / growest / see / thee. Identify the sonnet type.',
        steps: [
          'Assign letters: day(A) temperate(B) May(A) date(B) -> ABAB.',
          'Continue: shines(C) dimmed(D) declines(C) untrimmed(D) -> CDCD; fade(E) owest(F) shade(E) growest(F) -> EFEF.',
          'Final two lines: see(G) thee(G) -> GG couplet.',
          'Three quatrains + concluding rhyming couplet = Shakespearean (English) Sonnet.',
        ],
        answer: 'Shakespearean (English) sonnet (ABAB CDCD EFEF GG).',
      },
      {
        problem:
          'Explain why a poem titled "Lament for Fallen Harvests" expressing sorrow over a dead patriarch differs from an ode.',
        steps: [
          'Inspect primary occasion: grieving bereavement and reflection upon mortality -> Elegy.',
          'Contrast with an ode: an ode celebrates vitality, triumph, or beauty in joyful or stately praise rather than centering on mourning death.',
        ],
        answer: 'It is an elegy because its core purpose is mourning death and seeking solace rather than celebratory praise.',
      },
    ],
    keyPoints: [
      'Sonnets have 14 lines: Petrarchan (ABBAABBA + sestet) and Shakespearean (ABAB CDCD EFEF GG).',
      'Odes are dignified poems of praise; elegies mourn death and mortality.',
      'Ballads tell dramatic folk stories in musical quatrains; epics chronicle sweeping heroic exploits.',
      'Mock-epics apply grand epic style ironically to trivial incidents for satirical humour.',
      'Always verify line count and rhyme scheme before naming a sonnet.',
    ],
    topicSummary:
      'Poetic forms—including Petrarchan and Shakespearean sonnets, odes, elegies, ballads, and epics—align structural patterns with emotional and narrative traditions.',
    practiceQuestions: [
      {
        question: 'Which stanzaic layout characterizes a Petrarchan sonnet?',
        answer: 'An eight-line octave (ABBAABBA) followed by a six-line sestet around a volta',
        explanation: 'Italian (Petrarchan) sonnets split into an 8-line octave and 6-line sestet.',
      },
      {
        question: 'What is a formal lyric poem celebrating the beauty of autumn or freedom in elevated language?',
        answer: 'Ode',
        explanation: 'Odes offer stately, lyrical tribute to an admired person, object, or ideal.',
      },
      {
        question: 'Which poetic form typically moves through grief, praise of the deceased, and final consolation?',
        answer: 'Elegy',
        explanation: 'An elegy is a reflective poem mourning loss and mortality.',
      },
      {
        question: 'John Milton’s Paradise Lost and Homer’s Iliad belong to which grand narrative genre?',
        answer: 'Epic',
        explanation: 'Epics are long narrative poems recounting mythic deeds of vast cultural scope.',
      },
      {
        question: 'What rhyme scheme ends every classical Shakespearean sonnet?',
        answer: 'A rhyming couplet (GG)',
        explanation: 'Lines 13 and 14 always form a concluding GG couplet delivering the clincher.',
      },
      {
        question: 'What is a traditional poem telling a tragic folk tale in four-line stanzas suited to singing?',
        answer: 'Ballad',
        explanation: 'Ballads are musical narrative poems recounting vivid stories in simple quatrains.',
      },
    ],
  },
  {
    id: 'sss-literature-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'Third Term',
    order: 19,
    title: 'Stanza Structure & Rhyme Scheme',
    summary:
      'Classifying stanza lengths (couplet to octave), internal/eye/slant rhyme, alliteration, assonance, consonance, and refrain effects.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Poetry differs visually and acoustically from prose through deliberate lineation, grouped stanzas, and patterned sound echoes. Whether a poet locks brisk wit into a two-line heroic couplet or weaves lingering sorrow through alternating ballad quatrains and haunting refrains, stanza architecture controls pacing and expectation. Learning how to map rhyme schemes accurately and distinguish true rhyme from slant, internal, or eye rhyme is vital for scoring full marks in prosody.',
    definitions: [
      {
        term: 'Stanza',
        meaning:
          'A grouped set of poetic lines separated from adjacent units by a blank space, functioning similarly to a paragraph in prose.',
      },
      {
        term: 'Rhyme Scheme',
        meaning:
          'The ordered pattern of matching end sounds across lines of a stanza or poem, represented systematically using letters (e.g., ABAB).',
      },
      {
        term: 'Heroic Couplet',
        meaning:
          'Two consecutive rhyming lines written in iambic pentameter, often forming a complete witty or moral statement.',
      },
      {
        term: 'Slant (Half / Near) Rhyme',
        meaning:
          'Imperfect rhyme sharing similar final consonants or vowel tints without exact phonological identity (e.g., "home / come" or "soul / all").',
      },
      {
        term: 'Refrain',
        meaning:
          'A line, phrase, or entire stanza repeated at regular intervals—especially at stanza endings—to reinforce memory, ritual, or emotional urgency.',
      },
    ],
    formulas: [
      {
        label: 'Stanza Naming Ladder',
        expression: '2=Couplet | 3=Tercet | 4=Quatrain | 5=Quintain | 6=Sestet | 7=Septet | 8=Octave',
        notes: 'Classifies any stanza instantly by counting lines between white-space breaks.',
      },
      {
        label: 'Sound Device Differentiation',
        expression: 'Start Consonants = Alliteration | Medial Vowels = Assonance | Shared Consonants (any spot) = Consonance',
        notes: 'Prevents mixing up acoustic repetition terms in objective sound questions.',
      },
    ],
    sections: [
      {
        heading: 'Types of Rhyme Beyond Simple End Rhyme',
        paragraphs: [
          'Rhyme does not occur solely at the far right edge of lines. Internal rhyme chimes inside a single line ("Once upon a midnight dreary, while I pondered, weak and weary"). Eye rhyme fools readers visually through spelling without sounding alike ("love / move", "laughter / daughter").',
          'Meanwhile, modern poets like Wilfred Owen or W.H. Auden deliberately adopt slant or half-rhyme ("escaped / scooped") to create unease whenever neat ringing rhyme would sound falsely cheerful for grim subjects like war.',
        ],
      },
      {
        heading: 'Acoustic Harmony: Alliteration, Assonance, Consonance, and Onomatopoeia',
        paragraphs: [
          'Poets sculpt mood beneath conscious awareness through vowel and consonant music. Soft "s", "l", and "m" sounds create euphony (soothing, lullaby softness), whereas harsh plosives like "k", "t", "b", and "g" generate cacophony (clashing brutality).',
          'Alliteration links stressed initial consonants ("wild western wind"), assonance echoes identical interior vowel tones ("slow road home"), consonance mirrors ending consonant clusters ("blank / think"), and onomatopoeia directly imitates physical sound ("hiss", "clang", "rustle").',
        ],
      },
    ],
    typesList: [
      {
        name: 'Alternating Rhyme (ABAB)',
        description:
          'Quatrain pattern weaving first with third and second with fourth lines, giving balanced forward momentum.',
        example: 'Standard ballad and sonnet quatrains.',
      },
      {
        name: 'Enclosed / Envelope Rhyme (ABBA)',
        description:
          'Pattern wrapping outer lines around a rhyming inner couplet, creating reflective symmetry or containment.',
        example: 'Tennyson’s In Memoriam.',
      },
      {
        name: 'Terza Rima (ABA BCB CDC)',
        description:
          'Interlocking three-line tercets where the middle line of each stanza sets the outer rhyme for the next, propelling continuous flow.',
        example: 'Shelley’s "Ode to the West Wind".',
      },
    ],
    characteristics: [
      'Rhyme scheme labels assign "a" to the first end sound, "b" to each new distinct sound, resetting or continuing cleanly across stanzas.',
      'True rhyme matches stressed vowel + trailing consonants while differing in preceding consonant ("light / night", NOT "night / knight").',
      'Refrains gain new emotional weight each time context shifts around the unchanged words.',
      'Euphony vs. cacophony evaluates total sound pleasantness vs. jarring harshness.',
    ],
    advantages: [
      'Memorizing stanza counts and sound definitions guarantees quick accuracy in WAEC Paper 1.',
      'Explaining why slant rhyme or cacophony fits dark themes separates top essays from mechanical summaries.',
      'Mapping rhyme schemes quickly exposes stanza structure and sonnet sub-types.',
    ],
    disadvantages: [
      'Calling matching spellings that do not sound alike ("through / rough") true rhyme ignores pronunciation.',
      'Labelling random adjacent vowels "alliteration" mistakes letter matching for phonetic stress.',
      'Listing sound devices without linking them to sense or emotion earns minimal credit.',
    ],
    table: {
      title: 'Rhyme Varieties and Sound Devices',
      headers: ['Device', 'Acoustic Feature', 'Example', 'Common Poetic Effect'],
      rows: [
        ['Exact End Rhyme', 'Matching final stressed vowel + coda', 'rain / pain', 'Musical closure & memorability'],
        ['Internal Rhyme', 'Rhyme within one line', 'The fair breeze blew, the white foam flew', 'Accelerates rhythm & delight'],
        ['Eye Rhyme', 'Spelling matches; sound differs', 'wind (breeze) / find; love / prove', 'Visual symmetry despite tension'],
        ['Slant / Half Rhyme', 'Near-match consonant or vowel', 'years / yours; hall / hell', 'Unease, dissonance, restraint'],
        ['Assonance', 'Repeated internal vowel sound', 'deep green sea', 'Melodic or mournful mood'],
      ],
    },
    diagram: {
      title: 'Visualizing Rhyme Linking Patterns',
      ascii: `Couplet (AA)      Alternating (ABAB)      Enclosed (ABBA)      Terza Rima (ABA BCB)
  line 1 --+        line 1 --+              line 1 --+           line 1 --+
  line 2 --+        line 2 --|--+           line 2 --|--+        line 2  | --+
                    line 3 --+  |           line 3 --|--+        line 3 --+  |
                    line 4 -----+           line 4 --+           line 4 -----+`,
      description:
        'Diagram illustrating how matching rhymes bridge consecutive, alternating, enclosing, and interlocking stanzaic lines.',
    },
    workedExamples: [
      {
        problem:
          'Determine the stanza length name and rhyme scheme for lines ending with: gold / hold / flower / hour.',
        steps: [
          'Count lines = 4 -> Quatrain.',
          'Map line 1 ("gold") = A; line 2 ("hold") = A.',
          'Map line 3 ("flower") = B; line 4 ("hour") = B.',
          'Result = AABB quatrain (paired couplets).',
        ],
        answer: 'Quatrain with AABB rhyme scheme.',
      },
      {
        problem:
          'Identify two acoustic devices in: "Cold stones crack beneath crooked boots."',
        steps: [
          'Spot repeated hard "c/k" consonant sounds ("Cold", "crack", "crooked") -> Alliteration & Cacophony.',
          'Spot repeated long "o" vowel in "Cold stones" -> Assonance.',
          'Explain effect: Harsh consonant clashes imitate biting freezing discomfort.',
        ],
        answer: 'Alliteration/cacophony ("cold", "crack", "crooked") and assonance ("cold stones"), evoking harsh discomfort.',
      },
    ],
    keyPoints: [
      'Stanzas are named strictly by line count: couplet (2), tercet (3), quatrain (4), quintain (5), sestet (6), septet (7), octave (8).',
      'Always judge rhyme by pronunciation, never spelling alone (watch out for eye rhymes like "bough / cough").',
      'Internal rhyme chimes inside one line; slant rhyme uses imperfect near-echoes to unsettle ease.',
      'Alliteration repeats initial consonants; assonance repeats interior vowels; consonance repeats consonant clusters anywhere.',
      'Refrains anchor central themes and musical memory at regular stanza intervals.',
    ],
    topicSummary:
      'Stanza architecture, end/internal/slant rhyme patterns, and acoustic repetitions work together to control poetic rhythm, closure, and emotional resonance.',
    practiceQuestions: [
      {
        question: 'What is a six-line poetic stanza technically called?',
        answer: 'Sestet',
        explanation: 'A stanza containing six lines is termed a sestet; eight lines form an octave.',
      },
      {
        question: 'Paired words such as "move" and "love" or "wood" and "blood" that look alike on paper yet sound different form what type of rhyme?',
        answer: 'Eye rhyme',
        explanation: 'Eye rhymes share orthographic endings visually without matching pronunciation.',
      },
      {
        question: 'Which sound device dominates the line "Go and mow the lonely road"?',
        answer: 'Assonance',
        explanation: 'Repetition of the long "o" vowel sound across "Go", "mow", "lonely", "road" is assonance.',
      },
      {
        question: 'What do two consecutive rhyming lines written in iambic pentameter form?',
        answer: 'Heroic couplet',
        explanation: 'Heroic couplets pair two rhymed iambic pentameter lines (AA).',
      },
      {
        question: 'Harsh, discordant combinations of clashing consonants used to mirror violence or ugliness produce what sound effect?',
        answer: 'Cacophony',
        explanation: 'Cacophony contrasts with smooth euphony by employing jarring plosive sounds.',
      },
      {
        question: 'Which rhyme pattern uses interlocking triplets (ABA BCB CDC)?',
        answer: 'Terza rima',
        explanation: 'Dante popularized terza rima’s forward-propelling chain of rhyming tercets.',
      },
    ],
  },
  {
    id: 'sss-literature-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'Third Term',
    order: 20,
    title: 'Imagery & Symbolism in Poetry',
    summary:
      'Seven sensory imagery categories, figurative comparisons, synesthesia, personal vs. conventional symbols, motifs, and extended conceit.',
    readMinutes: 16,
    notes: [],
    introduction:
      'If prosody provides poetry’s music, imagery and symbolism supply its vision and enduring meaning. Rather than stating abstract nouns like "loneliness" or "oppression" flatly, poets make ideas tangible through crisp sensory pictures—the smell of rain on baked earth, the chill of steel handcuffs, or a withered branch clinging to winter air. When recurring images gather deeper cultural or thematic weight beyond their literal object, they ripen into symbols and sustained motifs.',
    definitions: [
      {
        term: 'Imagery',
        meaning:
          'Vivid sensory language appealing to one or more human senses—sight, hearing, touch, taste, smell, motion, or bodily sensation—to create concrete mental experiences.',
      },
      {
        term: 'Symbol',
        meaning:
          'A concrete object, colour, action, or natural element that preserves its literal existence while representing a larger abstract idea or cluster of meanings.',
      },
      {
        term: 'Motif',
        meaning:
          'A recurring image, sound, phrase, or situation appearing repeatedly across a poem or novel to reinforce a central theme.',
      },
      {
        term: 'Synesthesia',
        meaning:
          'A striking poetic technique blending sensations from different sensory realms, such as "bitter cold scream" or "velvet voice".',
      },
      {
        term: 'Conceit',
        meaning:
          'An elaborate, startlingly extended metaphor stretching an unexpected comparison across an entire stanza or poem (classic in Metaphysical poetry).',
      },
    ],
    formulas: [
      {
        label: 'Seven Sensory Imagery Channels',
        expression: 'Visual + Auditory + Tactile + Olfactory + Gustatory + Kinesthetic (motion) + Organic (internal ache/hunger)',
        notes: 'Prevents stopping at visual sight when auditing rich descriptive passages.',
      },
      {
        label: 'Metaphor vs. Symbol Test',
        expression: 'Metaphor: X is treated AS Y figuratively | Symbol: X IS literally present AND stands for larger truth Z',
        notes: 'Clarifies difference between momentary figure of speech and concrete symbolic object.',
      },
    ],
    sections: [
      {
        heading: 'Expanding Beyond Visual Imagery: All Seven Sensory Modes',
        paragraphs: [
          'Students frequently reduce "imagery" solely to pictures seen with the eyes. High-scoring literary analysis distinguishes visual ("crimson dawn") from auditory ("clatter of tin cups"), olfactory ("acrid woodsmoke"), gustatory ("brackish salt on cracked lips"), tactile ("sandpaper bark"), kinesthetic ("swerving kites swoop"), and organic sensations ("knotted hollow dread inside the ribs").',
          'Naming exact sensory channels demonstrates sharp reading discipline.',
        ],
      },
      {
        heading: 'Conventional Symbols, Contextual Symbols, and Extended Conceits',
        paragraphs: [
          'Conventional (universal/cultural) symbols carry established shared meanings—dawn suggests renewal, broken chains signify emancipation, white chalk in African ritual signals peace or purity. Contextual (private) symbols acquire special meaning strictly inside one text—for instance, the fragile purple hibiscus flowers in Adichie’s novel.',
          'Meanwhile, Metaphysical poets like John Donne build witty conceits—comparing two parted lovers to twin legs of a geometric drafting compass.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Conventional / Universal Symbol',
        description:
          'Widely recognized symbol carrying shared cultural or natural associations.',
        example: 'Scales = justice; olive branch = peace.',
      },
      {
        name: 'Contextual / Literary Symbol',
        description:
          'Image whose deeper thematic significance develops organically inside one specific poem or novel rather than universal folklore.',
        example: 'The scarlet flower or cracked drum inside one text.',
      },
      {
        name: 'Metaphysical Conceit',
        description:
          'Ingenious intellectual comparison linking wildly unlike domains (astronomy, law, compasses) to romantic or spiritual devotion.',
        example: 'Donne’s compass metaphor in "A Valediction: Forbidding Mourning".',
      },
    ],
    characteristics: [
      'A genuine symbol never loses its literal reality inside the scene while radiating abstract associations.',
      'Synesthetic phrasing shocks stale habits by crossing senses ("loud neon tie", "sweet silver chimes").',
      'Unlike simple similes finished in one clause, a conceit sustains logical parallels across multiple lines.',
      'Accumulated motifs across stanzas signal where the speaker’s deepest obsession resides.',
    ],
    advantages: [
      'Pinpointing exact sensory categories adds crisp analytical vocabulary to essay paragraphs.',
      'Contextual symbol reading avoids rigid "symbol dictionaries" that distort cultural nuance.',
      'Recognizing conceits unlocks seventeenth-century Metaphysical and modern intellectual verse.',
    ],
    disadvantages: [
      'Treating every single noun ("chair", "door") as a mystical symbol leads to far-fetched over-interpretation.',
      'Quoting an image without explaining what feeling or theme it evokes fails analysis.',
      'Confusing visual/auditory imagery with generic "good description" drops marks.',
    ],
    table: {
      title: 'Guide to Sensory Imagery Categories',
      headers: ['Imagery Type', 'Sense Targeted', 'Poetic Example', 'Typical Mood Contribution'],
      rows: [
        ['Visual', 'Sight', 'Flickering amber streetlamps', 'Clarity, isolation, contrast'],
        ['Auditory', 'Hearing', 'Thunder grumbled across corrugated zinc', 'Menace, urgency, celebration'],
        ['Olfactory', 'Smell', 'Sour vinegar and scorched cassava', 'Nostalgia, decay, poverty'],
        ['Gustatory', 'Taste', 'Metallic copper tang of fear', 'Revulsion, bitterness, memory'],
        ['Tactile / Thermal', 'Touch / temperature', 'Blistering asphalt; clammy fog', 'Discomfort, intimacy, danger'],
        ['Kinesthetic', 'Physical movement', 'Reeling, stumbling, leaping', 'Energy, panic, instability'],
      ],
    },
    diagram: {
      title: 'How Literal Objects Become Thematic Symbols',
      ascii: `[Concrete Object: Rusted Padlock] ---> Appears Repeatedly (Motif)
                |
                v
   Literal Action (blocks gate)  +  Emotional Context (exile, fear)
                \\
                 v
     [SYMBOLIC MEANING: Oppression, Imprisonment, Lost Heritage]`,
      description:
        'Diagram showing how concrete sensory detail gains recurring motif weight and dual literal-plus-abstract symbolic value.',
    },
    workedExamples: [
      {
        problem:
          'Analyse the imagery in: "Sour woodsmoke stung our streaming eyes while iron kettles hissed beside sizzling oil."',
        steps: [
          '"Sour woodsmoke stung our streaming eyes" -> mixes olfactory ("woodsmoke"), gustatory association ("sour"), organic sting, and visual tears.',
          '"iron kettles hissed beside sizzling oil" -> vivid auditory imagery ("hissed", "sizzling", reinforced by onomatopoeia).',
          'Synthesize effect: Immerses readers inside cramped, smoky domestic labour.',
        ],
        answer: 'Combines olfactory, visual, organic, and auditory imagery to render smoky hardship viscerally immediate.',
      },
      {
        problem:
          'Compare (a) "a bright scarlet dress" with (b) "a deafening scarlet shriek of trumpets". Identify which contains synesthesia.',
        steps: [
          'Check (a): "bright scarlet dress" pairs sight adjective ("scarlet") with visual object ("dress") -> straight visual imagery.',
          'Check (b): merges sound ("deafening", "shriek", "trumpets") with visual colour ("scarlet") -> Synesthesia.',
        ],
        answer: '(b) uses synesthesia by blending loud auditory trumpet blasts with vivid visual scarlet colour.',
      },
    ],
    keyPoints: [
      'Seven sensory imagery categories go far beyond sight: visual, auditory, tactile, olfactory, gustatory, kinesthetic, organic.',
      'Synesthesia blends one physical sense into another ("icy silence", "warm melody").',
      'A symbol exists literally in the text while pointing outward toward abstract ideas; check cultural and textual context.',
      'A motif is a recurring concrete element reinforcing central theme.',
      'A conceit extends an unexpected intellectual comparison rigorously across multiple lines.',
    ],
    topicSummary:
      'Poetry anchors abstract themes in concrete sensory imagery, cross-sensory synesthesia, extended conceits, recurring motifs, and contextual symbols.',
    practiceQuestions: [
      {
        question: 'Describing music as a "cold, jagged blue scream" illustrates which poetic technique?',
        answer: 'Synesthesia',
        explanation: 'Synesthesia crosses sensory boundaries by pairing temperature, texture, colour, and sound.',
      },
      {
        question: 'Which category of imagery appeals specifically to the sense of smell?',
        answer: 'Olfactory imagery',
        explanation: 'Olfactory imagery evokes scents and odours; gustatory evokes taste.',
      },
      {
        question: 'What is an elaborate, surprising comparison maintained logically across an entire Metaphysical poem called?',
        answer: 'Conceit',
        explanation: 'A conceit develops an ingenious, extended intellectual analogy across multiple stanzas.',
      },
      {
        question: 'How is imagery capturing physical motion—such as "plunging, darting, staggering"—classified?',
        answer: 'Kinesthetic imagery',
        explanation: 'Kinesthetic imagery communicates bodily movement, speed, and muscular action.',
      },
      {
        question: 'What distinction separates a symbol from an ordinary simile?',
        answer: 'A symbol exists literally within the text while carrying wider abstract significance, whereas a simile makes an explicit figurative comparison with "like" or "as"',
        explanation: 'Symbols maintain literal narrative presence alongside broader conceptual meaning.',
      },
      {
        question: 'Repeated appearance of locked iron doors across five chapters of a novel functions structurally as what?',
        answer: 'Motif',
        explanation: 'Recurring images or situations echoing core themes operate as motifs.',
      },
    ],
  },
  {
    id: 'sss-literature-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'Third Term',
    order: 21,
    title: 'Diction, Enjambment & Caesura',
    summary:
      'Connotative diction, register shifts, poetic syntax, run-on lines (enjambment), end-stopped lines, and mid-line pauses (caesura).',
    readMinutes: 15,
    notes: [],
    introduction:
      'Two poets can express almost identical ideas—for example, longing for rain or mourning betrayal—yet produce wildly different emotional effects through their handling of words (diction) and line boundaries (syntax). Whether a sentence halts tidily at punctuation at every line’s edge or spills breathlessly across multiple lines via enjambment, or snaps mid-line at a heavy caesura, line breaks sculpt suspense, hesitation, and speed.',
    definitions: [
      {
        term: 'Diction',
        meaning:
          'A writer’s deliberate selection of words—assessed by formality (register), concreteness, dialect, archaic flavour, and emotional connotation.',
      },
      {
        term: 'Enjambment (Run-On Line)',
        meaning:
          'Continuation of a grammatical clause across a line break without terminal punctuation, pulling readers rapidly into the next line.',
      },
      {
        term: 'End-Stopped Line',
        meaning:
          'A poetic line concluding cleanly at a grammatical pause marked by a comma, semicolon, colon, dash, or full stop.',
      },
      {
        term: 'Caesura',
        meaning:
          'A distinct rhythmic pause occurring near the middle of a line of verse, typically marked by punctuation such as a period, dash, or semicolon.',
      },
      {
        term: 'Anaphora',
        meaning:
          'Deliberate repetition of identical opening words or phrases across consecutive lines or clauses for rhetorical crescendo.',
      },
    ],
    formulas: [
      {
        label: 'Line Boundary Pace Law',
        expression: 'End-Stopped Lines → Measured Order / Closure | Enjambment → Urgency / Breathlessness / Surprise',
        notes: 'Links line-ending punctuation choices directly to thematic pacing and emotion.',
      },
      {
        label: 'Diction Spectrum',
        expression: 'Archaic/Elevated (solemn) ↔ Standard Neutral ↔ Colloquial/Slang (intimate or satirical)',
        notes: 'Identifies tone and speaker class from vocabulary register.',
      },
    ],
    sections: [
      {
        heading: 'Denotation, Connotation, and Register in Poetic Diction',
        paragraphs: [
          'Words carry both a neutral dictionary meaning (denotation) and an emotional aura (connotation). Calling soldiers "gallant youth" evokes reverence, whereas "expendable cannon fodder" expresses bitter indictment—even though both denote young combatants.',
          'Poets also switch registers strategically: dropping formal Latinate vocabulary ("immortalize", "decrepitude") beside blunt monosyllabic words ("rot", "mud", "bone") jolts readers from comforting illusion into harsh truth.',
        ],
      },
      {
        heading: 'Manipulating Momentum with Enjambment, Caesura, and Syntax',
        paragraphs: [
          'Lineation acts as an invisible composer’s baton. End-stopped lines encourage calm balance, neat aphorisms, and authoritative certainty. Conversely, enjambment accelerates pulse, captures overflowing passion, or lays ironic traps—allowing line 1 to read optimistically before line 2 flips the grammar darkly.',
          'Meanwhile, a sudden caesura fractures rhythm right down the centre of a line ("To be, or not to be—that is the question"), dramatizing doubt, shock, or choked grief.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Poetic Inversion (Anastrophe)',
        description:
          'Reversing standard subject-verb-object word order ("Silent the night fell") to emphasize key images or preserve rhyme and meter.',
        example: 'Poe’s "Deep into that darkness peering".',
      },
      {
        name: 'Polysyndeton & Asyndeton',
        description:
          'Polysyndeton repeats conjunctions ("and fire and ash and cries") to pile weight; asyndeton omits conjunctions ("I came, I saw, I conquered") for clipped speed.',
        example: 'Biblical & classical oratorical lists.',
      },
      {
        name: 'Colloquial / Vernacular Diction',
        description:
          'Everyday conversational idiom or localized speech patterns grounding verse in authentic communal voice.',
        example: 'Okot p’Bitek’s Song of Lawino.',
      },
    ],
    characteristics: [
      'True enjambment occurs only when grammar requires moving onto the next line to complete meaning.',
      'Medial caesura (marked || in scansion) splits balanced parallelisms or mirrors breathless interruption.',
      'Monosyllabic diction typically slows pace and sounds blunt; polysyllabic Latinate diction sounds formal or abstract.',
      'Anaphora builds liturgical chant power across protest and praise poetry.',
    ],
    advantages: [
      'Spotlighting enjambment and caesura moves commentary beyond vague paraphrase into authentic poetic craft.',
      'Connotation analysis connects single quoted words directly to larger themes.',
      'Understanding syntactic inversion prevents misreading complex classical poems.',
    ],
    disadvantages: [
      'Writing "the poet uses good diction" without specifying elevated, colloquial, bitter, or concrete diction earns zero analysis credit.',
      'Pausing unnaturally at unpunctuated enjambed line endings breaks grammatical comprehension.',
      'Treating every comma as dramatic "caesura" exaggerates routine grammar.',
    ],
    table: {
      title: 'Syntactic and Lineation Effects in Poetry',
      headers: ['Device', 'Visual / Grammatical Cue', 'Rhythmic Effect', 'Common Thematic Use'],
      rows: [
        ['End-Stopped Line', 'Punctuation at line end (. , ; !)', 'Measured pause & stability', 'Moral certainty, balanced reflection'],
        ['Enjambment', 'No end punctuation; clause runs on', 'Fluid speed & momentum', 'Overflowing joy, panic, deceptive turn'],
        ['Caesura', 'Mid-line punctuation (. ; — ,)', 'Abrupt halt or hesitation', 'Inner conflict, shock, interruption'],
        ['Anaphora', 'Repeated line-opening phrase', 'Rising rhythmic chant', 'Protest urgency, oath, liturgy'],
        ['Anastrophe', 'Inverted word order', 'Heightened formality or stress', 'Heroic dignity or rhyme placement'],
      ],
    },
    diagram: {
      title: 'Contrasting End-Stopped vs. Enjambed & Caesura Line Flow',
      ascii: `End-Stopped:  The storm subsides upon the silent bay.   [Full Pause]

Enjambment:   The river swells beyond its crumbling bank  --->
              and sweeps the bridge away.                  [Momentum!]

Caesura:      We waited—  ||  no rescue vessel came.      [Mid-line Snap]`,
      description:
        'Visual comparison showing terminal stops, forward momentum across unpunctuated line breaks, and mid-line caesura fracture.',
    },
    workedExamples: [
      {
        problem:
          'Explain the poetic effect of the line break in: "He swore his loyal friendship would endure / only while the bank account held gold."',
        steps: [
          'Read line 1 alone: pauses momentarily on "endure", suggesting noble, lifelong devotion.',
          'Follow enjambment directly into line 2 without pause: "only while..." immediately undermines loyalty into mercenary greed.',
          'Conclude: Enjambment creates a deliberate pause-and-twist surprise amplifying cynicism.',
        ],
        answer: 'Enjambment lures readers to expect sincere devotion at "endure" before exposing cynical greed on the next line.',
      },
      {
        problem:
          'Identify both syntactic devices in: "We built the roads; we broke the stone. / Now wait—our children starve alone."',
        steps: [
          'Spot repeated opening structure "We built... we broke" (plus mid-line semicolon caesura) -> Anaphora + balanced caesura in line 1.',
          'Spot sharp dash in line 2 after "Now wait—" -> strong caesura snapping past labour violently against present betrayal.',
        ],
        answer: 'Anaphora/parallel repetition in line 1 paired with heavy medial caesura ("Now wait—") emphasizing bitter betrayal.',
      },
    ],
    keyPoints: [
      'Always qualify "diction" with precise adjectives (e.g., "clinical diction", "colloquial diction", "elevated archaic diction").',
      'Enjambment spills grammar smoothly across unpunctuated line breaks, increasing urgency or surprise.',
      'End-stopped lines resolve syntax at the line margin for order and emphasis.',
      'Caesura breaks the middle of a line via heavy punctuation to mirror shock or hesitation.',
      'Anaphora repeats opening words across successive lines to build emotional crescendo.',
    ],
    topicSummary:
      'Connotative diction combined with end-stopped restraint, forward-surging enjambment, and abrupt caesura pauses turns word choice and line breaks into active meaning.',
    practiceQuestions: [
      {
        question: 'What is the continuation of a sentence smoothly across a line break with no punctuation at the line’s edge called?',
        answer: 'Enjambment (run-on line)',
        explanation: 'Enjambment drives grammatical sense past the line end into the next line.',
      },
      {
        question: 'What is a strong mid-line pause marked by a dash or full stop inside "She knocked—no voice replied"?',
        answer: 'Caesura',
        explanation: 'A caesura divides a verse line internally through distinct rhythmic punctuation.',
      },
      {
        question: 'Repeating "Let freedom ring from..." at the start of successive lines exemplifies which device?',
        answer: 'Anaphora',
        explanation: 'Anaphora repeats identical introductory words across sequential clauses or lines.',
      },
      {
        question: 'Which term describes the emotional and cultural associations attached to a word beyond its literal meaning?',
        answer: 'Connotation',
        explanation: 'Connotation captures implied feelings and associations beyond bare dictionary denotation.',
      },
      {
        question: 'Inverting normal word order as in "Deep into that darkness peering" uses which syntactic device?',
        answer: 'Anastrophe (poetic inversion)',
        explanation: 'Anastrophe rearranges standard syntactic word order for emphasis or meter.',
      },
      {
        question: 'Why might a poet heavily favour short, end-stopped lines in an aphoristic poem?',
        answer: 'To convey calm authority, certainty, and measured balance',
        explanation: 'End-stopped lines naturally enforce deliberate pauses and crisp closure.',
      },
    ],
  },
  {
    id: 'sss-literature-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'Third Term',
    order: 22,
    title: 'Comparing Two Unseen Poems',
    summary:
      'Structured point-by-point comparative essay planning across theme, speaker attitude, imagery, form, and structural contrast.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Comparative unseen analysis tests higher-order literary judgment: examining two unfamiliar poems sharing a broad subject—such as childhood memory, war, colonial exile, or nature—and explaining not merely what each poem says individually, but how their voices, forms, and metaphors illuminate one another. Weak answers write two detached mini-essays glued together by "In contrast, Poem B...". Top scripts weave continuous comparative paragraphs tracking subtle similarities and sharp divergences simultaneously.',
    definitions: [
      {
        term: 'Point-by-Point Comparison',
        meaning:
          'A comparative essay architecture organizing paragraphs by shared analytical themes or techniques (e.g., Speaker Tone, Form, Imagery), discussing both texts inside every paragraph.',
      },
      {
        term: 'Block Comparison',
        meaning:
          'A weaker structure discussing Poem A completely first and Poem B second, risking repetitive summary instead of direct synthesis.',
      },
      {
        term: 'Comparative Connectives',
        meaning:
          'Transitional expressions linking textual evidence logically: "Whereas", "Similarly", "Conversely", "In sharper irony", and "Both speakers".',
      },
      {
        term: 'Thematic Divergence',
        meaning:
          'The core ideological or emotional difference in how two poets interpret the same external subject (e.g., glorifying vs. condemning battle).',
      },
      {
        term: 'Juxtaposed Craft',
        meaning:
          'Placing two poets’ formal choices—such as sonnet symmetry vs. jagged free verse—side by side to show how form mirrors theme.',
      },
    ],
    formulas: [
      {
        label: 'Four-Pillar Comparative Matrix',
        expression: '1. Theme & Perspective → 2. Tone & Speaker → 3. Imagery & Diction → 4. Form & Rhythm',
        notes: 'Guarantees balanced coverage of content and technique across both poems within 30–40 minutes.',
      },
      {
        label: 'Integrated Comparative Paragraph Frame',
        expression: 'Topic Claim (Both/Contrast) → Poem A Evidence & Effect → Pivotal Link → Poem B Evidence & Effect',
        notes: 'Prevents segregated block writing in comparative literature essays.',
      },
    ],
    sections: [
      {
        heading: 'Pre-Writing Diagnosis: Building a Venn Grid in Five Minutes',
        paragraphs: [
          'Before writing a single sentence of a comparative essay, annotate both poems side by side across four rows: Subject/Theme, Tone/Attitude, Dominant Devices, and Structure.',
          'Even poems treating the identical subject—say, a thunderstorm—reveal telling contrasts: Poem A might greet rain through jubilant agrarian metaphors of fertility ("silver blessing"), while Poem B frames the same deluge in terrifying flood imagery ("raging thief"). That shared ground plus sharp contrast supplies your organizing thesis.',
        ],
      },
      {
        heading: 'Writing Seamless Synthesis Instead of Two Separate Summaries',
        paragraphs: [
          'Every body paragraph should begin with an analytical point applicable to both poems ("While both poets personify the city as alive, Poet A portrays vibrant camaraderie whereas Poet B emphasizes predatory alienation").',
          'Support Poem A concisely with short embedded quotes, pivot cleanly ("Conversely, in Poem B..."), analyse Poem B’s contrasting diction or form, and conclude with why those divergent techniques produce distinct endings.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Similarity-Focused Link',
        description:
          'Demonstrates how two culturally distant poets deploy comparable motifs—such as dawn or broken chains—to express longing.',
        example: 'Comparing longing for homeland across diaspora poems.',
      },
      {
        name: 'Tone-Contrast Comparison',
        description:
          'Contrasts earnest reverence or nostalgia in one speaker against bitter satire or clinical detachment in the other.',
        example: 'Romantic patriotic poem vs. bitter anti-war elegy.',
      },
      {
        name: 'Form-Mirrors-Meaning Comparison',
        description:
          'Contrasts strict regular metre/rhyme embodying rigid tradition against fragmented free verse embodying rebellion or chaos.',
        example: 'Sonnet order vs. broken free verse.',
      },
    ],
    characteristics: [
      'A strong comparative thesis names both the unifying topic and the precise point of divergence.',
      'Comparative essays evaluate craft differences (metaphor, rhyme, line length), not merely differences in biography or plot.',
      'Quotations must remain brief (1–5 words woven smoothly into sentences) rather than copying whole stanzas.',
      'Both poems receive roughly equal analytical weight—avoid writing 75% on Poem A and rushing Poem B in the final paragraph.',
    ],
    advantages: [
      'Point-by-point integration scores higher under WAEC/JAMB rubrics for continuous synthesis.',
      'Five-minute comparison tables prevent repetitive wandering mid-essay.',
      'Side-by-side analysis sharpens awareness of subtle tonal differences invisible when reading one poem alone.',
    ],
    disadvantages: [
      'Block-style separation ("First, Poem A... Second, Poem B...") forces the reader to hunt for links themselves.',
      'Stating superficial physical comparisons ("Poem A has 12 lines while Poem B has 14") without linking form to meaning wastes time.',
      'Neglecting technical vocabulary in favour of pure paraphrase caps scores below top bands.',
    ],
    table: {
      title: 'Quick Comparative Planning Grid (Sample: Two War Poems)',
      headers: ['Dimension', 'Poem A (Recruit’s Song)', 'Poem B (Veteran’s Vigil)', 'Comparative Link'],
      rows: [
        ['Attitude / Tone', 'Eager, patriotic, naive', 'Bitter, haunted, disillusioned', 'Innocence vs. traumatic hindsight'],
        ['Key Imagery', 'Visual gold medals, marching drums', 'Olfactory rot, mud, silent craters', 'Spectacle vs. visceral horror'],
        ['Form & Rhythm', 'Steady marching ABAB quatrains', 'Irregular fragmented free verse', 'Orderly illusion vs. shattered mind'],
        ['Ending Impact', 'Expects glory tomorrow', 'Lingering insomnia & guilt', 'Future promise vs. permanent scar'],
      ],
    },
    diagram: {
      title: 'Block Essay vs. Integrated Point-by-Point Essay Structure',
      ascii: `WEAK (Block):        [Intro] -> [All of Poem A] -> [All of Poem B] -> [Brief Link]

STRONG (Integrated): [Intro Thesis] -> [Para 1: Tone (A vs B)]
                                    -> [Para 2: Imagery (A vs B)]
                                    -> [Para 3: Form/Ending (A vs B)] -> [Synthesis]`,
      description:
        'Structural comparison proving why woven point-by-point paragraphs outperform segregated block summaries.',
    },
    workedExamples: [
      {
        problem:
          'Poem A praises old age as "calm harvest twilight"; Poem B depicts old age as "an unheated room of forgotten keys". Draft one sharp comparative thesis.',
        steps: [
          'State shared subject clearly: Both poems meditate on advancing old age.',
          'Capture opposing attitudes & metaphors: Poem A celebrates serenity through warm harvest imagery, whereas Poem B exposes lonely neglect through cold domestic enclosure.',
          'Combine smoothly into one authoritative thesis sentence.',
        ],
        answer:
          'Although both poems confront advancing age, Poem A frames aging serenely through warm agrarian harvest imagery, whereas Poem B depicts it through cold claustrophobic images of neglect and abandonment.',
      },
      {
        problem:
          'Poem A expresses devotion in tight heroic couplets; Poem B expresses grief over separation in fractured one-word free-verse lines. Link form to meaning.',
        steps: [
          'Poem A’s tight rhyming pairs (AA BB) physically mirror harmonious union and balanced partnership.',
          'Poem B’s broken lineation and empty white space visually dramatize emotional rupture and breathless isolation.',
        ],
        answer: 'Poem A’s paired couplets enact balanced unity, whereas Poem B’s fractured free verse embodies emotional breakdown.',
      },
    ],
    keyPoints: [
      'Always organize comparative essays point-by-point (Tone, Imagery, Diction, Form) rather than segregated Poem A / Poem B blocks.',
      'Draft a five-minute Venn grid before writing to guarantee balanced evidence for both texts.',
      'Weave brief embedded quotes joined by comparative connectives ("whereas", "conversely", "similarly").',
      'Always link formal differences—stanza shape, rhyme, enjambment—directly to emotional or thematic contrast.',
      'Give equal analytical depth to both poems from introduction through conclusion.',
    ],
    topicSummary:
      'Effective poem comparison weaves point-by-point analysis of shared subjects, divergent tones, sensory craft, and contrasting forms inside unified paragraphs.',
    practiceQuestions: [
      {
        question: 'Which essay structure earns the highest comparative organization marks in Literature exams?',
        answer: 'Point-by-point integrated paragraphs comparing both poems continuously on theme, tone, imagery, and form',
        explanation: 'Integrated point-by-point comparison ensures active synthesis rather than detached summaries.',
      },
      {
        question: 'Which transitional word signals sharp opposition cleanly between Poem A and Poem B?',
        answer: 'Conversely / Whereas',
        explanation: 'Contrastive connectives explicitly signal diverging attitudes or techniques between texts.',
      },
      {
        question: 'How does a candidate gain genuine analytical credit when comparing poetic forms?',
        answer: 'By explaining how rhythmic or stanza differences reinforce each poem’s distinct mood or message',
        explanation: 'Form commentary must connect structural shape directly to thematic impact.',
      },
      {
        question: 'What is the main weakness of using the "block comparison" method?',
        answer: 'It drifts into two separate plot summaries lacking sustained comparative synthesis',
        explanation: 'Block writing postpones real comparison until late in the essay.',
      },
      {
        question: 'What two essential components belong in a strong comparative thesis?',
        answer: 'Shared thematic ground and the decisive point of divergence in tone or technique',
        explanation: 'A balanced thesis establishes common subject while sharpening what sets the poems apart.',
      },
      {
        question: 'How should quotations be incorporated inside comparative paragraphs?',
        answer: 'Embed concise 1–5 word fragments smoothly inside analytical sentences',
        explanation: 'Short, tightly integrated phrases maximize precision and leave room for deeper analysis.',
      },
    ],
  },
  {
    id: 'sss-literature-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'Third Term',
    order: 23,
    title: 'Context Questions Practice',
    summary:
      'Mastering WAEC/NECO drama and prose context questions: speaker identification, dramatic placement, subtext, irony, and consequence.',
    readMinutes: 15,
    notes: [],
    introduction:
      'In WAEC and NECO Literature Paper 2 and Paper 3, context questions present a brief six-to-ten-line quotation stripped of character labels and test five precise sub-questions: who speaks to whom, where and when the moment occurs, what immediate crisis triggered the words, what literary device or irony operates inside a marked phrase, and what decisive consequence follows soon after. Because answers earn crisp objective-like marks per point, sloppy guesswork throws away easy distinctions.',
    definitions: [
      {
        term: 'Context Question',
        meaning:
          'An examination exercise presenting a short, unlabelled extract from a prescribed text followed by targeted questions on dramatic situation, subtext, devices, and aftermath.',
      },
      {
        term: 'Immediate Preceding Event',
        meaning:
          'The specific incident, accusation, discovery, or arrival immediately before the quoted lines that provoked the speaker’s utterance.',
      },
      {
        term: 'Dramatic Placement',
        meaning:
          'Locating an extract accurately by Act/Scene (in drama) or chapter setting, physical location, and temporal moment in the plot.',
      },
      {
        term: 'Dramatic Subtext',
        meaning:
          'The unspoken fear, deceit, sarcasm, or hidden motive lying beneath a character’s literal surface words.',
      },
      {
        term: 'Plot Consequence',
        meaning:
          'The immediate turning action or catastrophic aftermath triggered directly as a result of the extracted exchange.',
      },
    ],
    formulas: [
      {
        label: 'Five-Part Context Answer Matrix',
        expression: '1. Speaker → Addressee | 2. Setting/Moment | 3. Trigger Event | 4. Quoted Device/Irony | 5. What Happens Next',
        notes: 'Checklist covering virtually every WAEC/NECO context sub-question pattern.',
      },
      {
        label: 'Precision Quotation Rule',
        expression: 'No Vague Pronouns ("he said to them") → Always Use Full Proper Names & Exact Titles',
        notes: 'Ensures examiners immediately credit correct character and place identification.',
      },
    ],
    sections: [
      {
        heading: 'Identifying Unlabelled Speakers via Verbal Signatures and Props',
        paragraphs: [
          'Even when names are blanked out in an extract, every major character leaves fingerprints: distinctive proverbs, titles ("My Lord", "Kabiyesi", "Brother"), obsessions, props (letters, rings, handkerchiefs, masks), or emotional register.',
          'Train yourself while studying set texts to connect pivotal lines to exact scenes—knowing not merely "Shakespeare wrote it in Julius Caesar", but "Cassius speaks to Brutus in Rome while distant shouts hail Caesar’s refusal of the crown".',
        ],
      },
      {
        heading: 'Answering "What Follows?" Without Retelling the Whole Book',
        paragraphs: [
          'A classic candidate mistake on sub-question (e) ("What happens immediately after this exchange?") is summarizing the entire final chapter. Examiners reward tight causal accuracy: name the exact next scene or decision triggered by those words (for example, "Immediately afterward, Baroka privately instructs Sadiku on his feigned impotence trick" or "Moments later, Lady Macbeth seizes the bloody daggers to smear the sleeping grooms").',
          'Keep answers concise, direct, and name-specific.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Dialogue Exchange Extract',
        description:
          'Unlabelled two-person clash testing rapid tracking of alternating speakers ("Speaker A" vs. "Speaker B") and escalating conflict.',
        example: 'Confrontation between Antigone and Creon.',
      },
      {
        name: 'Soliloquy / Confession Extract',
        description:
          'Private speech testing ability to identify who is alone, what secret plan is hatching, and what dramatic irony emerges.',
        example: 'Macbeth’s dagger soliloquy before murdering Duncan.',
      },
      {
        name: 'Confrontation / Climax Extract',
        description:
          'High-stakes courtroom, palace, or domestic confrontation testing recognition of reversal (peripeteia) and immediate fallout.',
        example: 'Palace reckoning in The Gods Are Not to Blame.',
      },
    ],
    characteristics: [
      'Context questions test precision memory of plot sequence rather than broad thematic philosophizing.',
      'Sub-questions asking "Explain the underlined expression" reward paraphrasing literal sense plus naming implied irony or threat.',
      'Marks drop when candidates mix up who addresses whom or place an Act IV scene in Act I.',
      'Referencing exact physical setting proves authentic textual mastery.',
    ],
    advantages: [
      'Structured five-step context drills turn prescribed plays into dependable high-scoring marks.',
      'Tight answers save precious minutes needed for long Paper 3 essay questions.',
      'Close scrutiny of extracts sharpens awareness of subtext and double meanings.',
    ],
    disadvantages: [
      'Answering with vague phrases like "the villain speaks to the hero" forfeits identification marks.',
      'Misreading alternating lines swaps speakers A and B across the entire question.',
      'Giving distant Act V spoilers when asked "what happens immediately after" loses sequence accuracy.',
    ],
    table: {
      title: 'Standard Context Question Prompts & Target Response Format',
      headers: ['Typical Exam Sub-Question', 'What Examiners Seek', 'Common Mistake to Avoid'],
      rows: [
        ['(a) Identify Speaker X & Addressee Y', 'Exact character names + role/relationship', 'Writing "the king" or swapping speakers'],
        ['(b) Where and when does this occur?', 'Physical venue + moment in plot sequence', 'Giving author’s birth year instead of scene setting'],
        ['(c) What happened immediately before?', 'Specific incident prompting the speech', 'Summarizing the opening chapter loosely'],
        ['(d) Identify literary device in line Z', 'Exact term (irony, metaphor, etc.) + meaning', 'Naming a device without contextual explanation'],
        ['(e) What happens immediately after?', 'Direct immediate consequence/next decision', 'Narrating the end of the entire play'],
      ],
    },
    diagram: {
      title: 'Timeline Anchor for Context Extract Placement',
      ascii: `[Immediate Preceding Trigger] ---> [QUOTED EXTRACT: Who / Where / Device] ---> [Immediate Next Event]
     (Question c)                       (Questions a, b, d)                        (Question e)`,
      description:
        'Causal timeline organizing every context sub-question strictly around before, during, and immediately after the extract.',
    },
    workedExamples: [
      {
        problem:
          'Extract: "Will all great Neptune’s ocean wash this blood / Clean from my hand? No, this my hand will rather / The multitudinous seas incarnadine, / Making the green one red." Answer: (a) Speaker & listener, (b) Setting/moment, (c) Immediate prior deed, (d) One device in "Neptune’s ocean", (e) Next action.',
        steps: [
          '(a) Macbeth speaking in panic to Lady Macbeth.',
          '(b) Inside Macbeth’s castle courtyard at Inverness at dead of night.',
          '(c) Macbeth has just murdered King Duncan in his bedchamber while holding the bloody daggers.',
          '(d) Hyperbole & classical allusion ("Neptune’s ocean") emphasizing indelible guilt too vast for whole oceans to cleanse.',
          '(e) Knocking sounds at the south gate; Lady Macbeth takes the daggers back to smear the sleeping guards and urges him to wash.',
        ],
        answer: 'Structured five-point response naming characters, exact midnight Inverness setting, Duncan’s murder, hyperbole/allusion, and immediate return of daggers.',
      },
      {
        problem:
          'Why might a character smile and say "Drink deeply, dear cousin, tonight’s cup was spiced specially for you" after hiring an assassin?',
        steps: [
          'Read literal courtesy ("dear cousin", "spiced specially").',
          'Apply secret knowledge (poison / assassin plot) -> Verbal and dramatic irony.',
          'State subtext: Beneath affectionate hospitality lies lethal betrayal.',
        ],
        answer: 'Subtext of lethal malice disguised beneath warm hospitality through chilling verbal irony.',
      },
    ],
    keyPoints: [
      'Always identify Speaker and Addressee using exact proper names—never vague nouns.',
      'Pinpoint physical location and exact plot timing when answering "where and when".',
      'Trace the immediate trigger directly preceding the quote and immediate action directly following it.',
      'Name both the figure of speech AND its contextual meaning inside the scene.',
      'Read punctuation and speaker dashes carefully in dialogue extracts so you never swap speakers.',
    ],
    topicSummary:
      'Context questions demand crisp mastery of dramatic sequence, exact character identification, physical setting, underlying subtext, and immediate plot consequences.',
    practiceQuestions: [
      {
        question: 'When asked "Where and when does this dialogue take place?", what should you specify?',
        answer: 'The physical venue within the story world and the exact plot moment',
        explanation: 'Context placement asks for fictional scene setting and plot sequence.',
      },
      {
        question: 'Why must answers to context question (a) avoid writing "he" or "she" alone?',
        answer: 'Examiners require exact character names to verify precise identification',
        explanation: 'Ambiguous pronouns cannot prove you know who speaks to whom.',
      },
      {
        question: 'What is the correct approach to answering "What happens immediately after this speech?"',
        answer: 'State the direct next event, exit, or decision triggered in that scene',
        explanation: 'Context questions test immediate causal sequence rather than distant endings.',
      },
      {
        question: 'What is unspoken fear, mockery, or scheming hidden beneath polite dialogue words termed?',
        answer: 'Subtext',
        explanation: 'Subtext refers to implicit emotional or deceitful meaning beneath literal lines.',
      },
      {
        question: 'If asked to identify the figure of speech in a bolded line of a context extract, what extra step secures full marks?',
        answer: 'Explain briefly what the device reveals about the speaker’s emotion or situation',
        explanation: 'Linking the named device to contextual meaning guarantees full analytical marks.',
      },
      {
        question: 'Which textual clues help most when identifying an unlabelled speaker in a set-text extract?',
        answer: 'Characteristic titles, proverbs, props mentioned, and immediate plot conflict',
        explanation: 'Verbal habits, props, and plot references uniquely anchor speakers to specific scenes.',
      },
    ],
  },
  {
    id: 'sss-literature-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-literature',
    term: 'Third Term',
    order: 24,
    title: 'African Oral Literature (Panegyric, Dirge)',
    summary:
      'Oral aesthetics, performance context, praise poetry (oriki/izibongo), funeral dirges, proverbs, folktales, riddles, and griot traditions.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Long before printing presses arrived in Africa, thriving oral literary traditions preserved history, law, ethics, genealogy, and philosophical beauty through living performance. Far from primitive gossip, African oral literature—encompassing Yoruba oriki praise chants, Akan/Igbo funeral dirges, Mandinka griot epics, trickster folktales, proverbs, and riddles—employs sophisticated metaphor, tonal parallelism, call-and-response rhythm, and communal theatre. Modern African writers like Mazisi Kunene, Kofi Awoonor, and Chinua Achebe draw deeply from this living wellspring.',
    definitions: [
      {
        term: 'Oral Literature (Orature)',
        meaning:
          'Spoken, chanted, or sung imaginative artistry transmitted dynamically across generations through live voice, gesture, music, and audience participation.',
      },
      {
        term: 'Panegyric (Praise Poetry)',
        meaning:
          'Elaborate celebratory poetry—such as Yoruba Oriki, Zulu Izibongo, or Hausa Kirari—exalting lineages, monarchs, deities, warriors, or clans through heroic epithets.',
      },
      {
        term: 'Dirge',
        meaning:
          'A solemn traditional lamentation sung or chanted at funerals to honour the dead, express communal grief, and guide the spirit’s ancestral passage.',
      },
      {
        term: 'Griot (Jali / Bard)',
        meaning:
          'A trained hereditary West African poet-historian, musician, and genealogist preserving royal chronicles and social conscience through oral performance.',
      },
      {
        term: 'Proverb',
        meaning:
          'A terse, metaphorical traditional saying encapsulating tested ancestral wisdom, described famously by Achebe as "the palm oil with which words are eaten".',
      },
    ],
    formulas: [
      {
        label: 'Three Pillars of Oral Performance',
        expression: 'Orature = Verbal Text (Words) + Performative Voice/Gesture (Performer) + Live Audience Response',
        notes: 'Explains why printed transcripts capture only one dimension of oral art.',
      },
      {
        label: 'Oral Aesthetics Signature Devices',
        expression: 'Call-and-Response + Tonal Parallelism + Stock Epithets + Ideophones',
        notes: 'Identifies stylistic markers distinguishing oral poetry from silent print lyricism.',
      },
    ],
    sections: [
      {
        heading: 'Panegyric Praise Chants and Funeral Dirges Across Africa',
        paragraphs: [
          'Praise poetry (oriki among the Yoruba, izibongo among the Zulu, ewi chants) operates as living biography: stacking vivid animal metaphors ("lion that stalks silently", "irokeere tree unshaken by whirlwind"), historical nicknames, and ancestral roots to inspire courage or remind rulers of moral obligation—even slipping subtle criticism beside praise.',
          'By contrast, funeral dirges chanted largely by women elders slow into sorrowful cadence, questioning death’s cruelty, praising the departed’s generosity, and praying for peaceful ancestral reunion.',
        ],
      },
      {
        heading: 'Proverbs, Trickster Folktales, Riddles, and Griot Epics',
        paragraphs: [
          'Oral prose flourishes through evening moonlight folktales starring cunning tricksters—Tortoise (Ijapa/Mbe), Ananse the Spider, or Hare—exposing greed, impatience, and arrogance through lively song refrains.',
          'Proverbs serve elders in court disputes to settle arguments diplomatically without crude insult, while riddles sharpen children’s associative wit. At epic scale, Mandinka griots accompany heroic genealogies like Sunjata on the kora lute, binding living communities to foundational history.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Etiological / Trickster Folktale',
        description:
          'Entertaining didactic tales explaining natural traits or mocking selfishness via animal personae.',
        example: 'Why Tortoise has a cracked shell; Ananse tales.',
      },
      {
        name: 'Work Songs & Lullabies',
        description:
          'Functional rhythmic songs synchronizing canoe paddling, farming, or grain pounding while soothing fatigue or infants.',
        example: 'Traditional harvest & fishing chants.',
      },
      {
        name: 'Abuse / Satirical Lampoon Songs',
        description:
          'Public festival songs mocking thieves, lazy rulers, or moral offenders to enforce communal discipline.',
        example: 'Yoruba Efe & Urhobo Udje performance songs.',
      },
    ],
    characteristics: [
      'Oral works remain fluid: every skilled performer improvises details to suit the present audience and political mood.',
      'Ideophones ("kpo-kpo", "gbam", "pata-pata") convey vivid sound, colour, and motion directly in performance.',
      'Call-and-response refrains dissolve boundaries between artist and community, turning listeners into active co-creators.',
      'Because memory aids are vital without paper, oral poetry relies heavily on parallelism, repetition, and rhythmic formulaic epithets.',
    ],
    advantages: [
      'Preserves communal history, ethical norms, and local languages vibrantly across generations.',
      'Engages every age group immediately through music, gesture, and participatory chorus.',
      'Enriches modern written African literature (Soyinka, Achebe, p’Bitek, Kofi Awoonor) with authentic idiom.',
    ],
    disadvantages: [
      'Rapid urbanization, loss of indigenous languages, and neglect of elders threaten extinction of unrecorded oral texts.',
      'Translating tonal African praise chants into printed English strips out drum rhythm, tonal puns, and dance.',
      'Static written transcriptions miss facial expression, costume, and audience cheers.',
    ],
    table: {
      title: 'Major Genres of African Oral Literature',
      headers: ['Oral Genre', 'Occasion / Context', 'Primary Performer', 'Core Social Function'],
      rows: [
        ['Panegyric (Oriki/Izibongo)', 'Coronations, festivals, lineage tributes', 'Court bards / elders', 'Celebrates heritage & inspires noble conduct'],
        ['Dirge', 'Funerals & wakes', 'Mourners / elder women', 'Expresses grief & honours departed spirit'],
        ['Griot Epic', 'Royal courts & historic gatherings', 'Hereditary griot (kora/balafon)', 'Preserves chronicles & heroic memory'],
        ['Trickster Tale', 'Evening hearth gatherings', 'Storytellers + audience chorus', 'Teaches moral caution through humour'],
        ['Proverb & Riddle', 'Courts, debates, youth games', 'Elders / peers', 'Compresses wisdom; trains quick wit'],
      ],
    },
    diagram: {
      title: 'Dynamic Triangle of Oral Literature Performance',
      ascii: `                 [ORAL PERFORMER / GRIOT]
                (Voice, Drum, Gesture, Improv)
                  /                      \\
                 v                        v
      [SPOKEN / SUNG TEXT] <======> [PARTICIPATING AUDIENCE]
      (Epithets, Proverbs)          (Call-and-Response Chorus)`,
      description:
        'Performance model showing how performer, rhythmic text, and responsive audience co-create live African oral literature.',
    },
    workedExamples: [
      {
        problem:
          'Read: "Son of the leopard who drinks beside thunder, / O tree whose roots crack stubborn granite, / Hear the cry of your people!" Identify two panegyric features.',
        steps: [
          'Spot elevated lineage reference ("Son of the leopard") and natural-force metaphor ("drinks beside thunder", "roots crack stubborn granite") -> Heroic animal/nature epithets typical of panegyric.',
          'Notice direct vocal invocation ("O tree...", "Hear the cry") -> Apostrophe/oral call urging the leader to act responsibly (moral reminder embedded in praise).',
        ],
        answer: 'Heroic animal/nature praise epithets combined with direct apostrophe reminding the ruler of civic duty.',
      },
      {
        problem:
          'When an impatient youth urges hasty war, an elder responds: "The toad does not run in the daytime for nothing." Explain the oral literary function here.',
        steps: [
          'Identify form: Traditional African proverb using familiar wildlife observation.',
          'Decode meaning: Strange or urgent action has a serious hidden cause beneath the surface.',
          'Explain diplomatic function: Indirect warning cautions the youth to investigate before reacting recklessly without humiliating him publicly.',
        ],
        answer: 'Proverb urging cautious investigation of hidden causes while preserving social harmony through indirect wisdom.',
      },
    ],
    keyPoints: [
      'Oral literature lives in performance—uniting spoken/sung text, performer gesture/music, and live audience participation.',
      'Panegyric (e.g., Oriki, Izibongo) praises ancestors and leaders using vivid heroic epithets and subtle moral warnings.',
      'Dirges articulate communal grief and ancestral honour during funeral rites.',
      'Proverbs compress ancestral wisdom diplomatically; folktales teach ethics via tricksters like Tortoise and Ananse.',
      'Modern African writers adapt oral proverbs, dirge rhythms, and call-and-response deeply into printed novels and plays.',
    ],
    topicSummary:
      'African oral literature sustains communal memory, moral wisdom, and poetic splendour through live performance forms including panegyrics, dirges, griot epics, folktales, and proverbs.',
    practiceQuestions: [
      {
        question: 'Traditional Yoruba Oriki and Zulu Izibongo belong chiefly to which oral poetic subgenre?',
        answer: 'Panegyric (praise poetry)',
        explanation: 'Oriki and Izibongo celebrate lineages, rulers, and heroes through rich metaphorical praise.',
      },
      {
        question: 'What is a solemn oral lament chanted during funeral rites to mourn loss and honour the deceased called?',
        answer: 'Dirge',
        explanation: 'Funeral dirges express personal and communal sorrow upon death.',
      },
      {
        question: 'Why does printing an oral poem silently on paper omit vital artistic meaning?',
        answer: 'Written text lacks live drum rhythm, vocal pitch, facial gesture, and call-and-response participation',
        explanation: 'Performance context—voice, music, movement, and audience—is integral to oral art.',
      },
      {
        question: 'What are hereditary West African poet-musicians preserving royal genealogies like Sunjata known as?',
        answer: 'Griots',
        explanation: 'Griots (jalis) act as living oral historians, praising patrons and reciting epics.',
      },
      {
        question: 'What are sound-imitating expressive words such as "gbam", "kpo-kpo", or "fiaa" frequently heard in African storytelling?',
        answer: 'Ideophones',
        explanation: 'Ideophones paint vivid sensations of sound, speed, light, or impact directly.',
      },
      {
        question: 'Why did Chinua Achebe describe proverbs as "the palm oil with which words are eaten"?',
        answer: 'Because proverbs enrich, soften, and clarify wisdom diplomatically in communal conversation',
        explanation: 'Proverbs season speech with shared cultural authority and persuasive tact.',
      },
    ],
  },
];
