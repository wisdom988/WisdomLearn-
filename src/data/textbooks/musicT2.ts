import type { ExtraSubjectTopic } from '../../types';

export const MUSIC_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-music-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-music',
    term: 'Second Term',
    order: 9,
    title: 'Scales, Intervals & Triads',
    summary: 'Connecting Diatonic Scales to Harmony, Compound Intervals (>1 Octave), Four Triad Qualities (Major, Minor, Diminished, Augmented), and Root Position vs Inversions.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Once you stack three alternating notes from a scale like a musical snowman (Root + 3rd + 5th), melody blossoms into harmony! Understanding how Major, Minor, Diminished, and Augmented triads arise naturally inside scales connects melodic reading directly to guitar/piano accompaniment.',
    definitions: [
      { term: 'Triad', meaning: 'Three-note chord formed by stacking two consecutive thirds above a Root pitch: Root, 3rd, and 5th (e.g., C–E–G).' },
      { term: 'Four Triad Qualities', meaning: 'MAJOR (M3 + m3 = 4+3 st); MINOR (m3 + M3 = 3+4 st); DIMINISHED (m3 + m3 = 3+3 st); AUGMENTED (M3 + M3 = 4+4 st).' },
      { term: 'Triad Inversions', meaning: 'Re-ordering chord bass: ROOT POSITION (Root at bottom, 5/3); 1st INVERSION (3rd at bottom, 6/3 or "b"); 2nd INVERSION (5th at bottom, 6/4 or "c").' },
      { term: 'Compound Interval', meaning: 'Interval wider than an octave (> 8th)—such as a 9th (= Octave + 2nd), 10th (= Octave + 3rd), or 12th (= Octave + 5th).' },
      { term: 'Diatonic Chords in Major', meaning: 'Stacking thirds on every major scale step yields fixed sequence: I(Maj) – ii(min) – iii(min) – IV(Maj) – V(Maj) – vi(min) – vii°(dim)!' },
    ],
    formulas: [
      { label: 'Semitone Stack Formula for All 4 Triads', expression: 'Major = 4+3 (M3+P5) | Minor = 3+4 (m3+P5) | Diminished = 3+3 (m3+d5) | Augmented = 4+4 (M3+A5)', notes: 'Top minus bottom check: Major & Minor have a pure Perfect 5th; Diminished has a d5; Augmented has an A5!' },
      { label: 'Compound ↔ Simple Interval Rule', expression: 'Simple Equivalent = Compound Number − 7   |   Example: Major 10th = Octave + Major 3rd (10 − 7 = 3)!', notes: 'Subtract 7 cleanly because Octave (1–8) shares bottom & top overlap!' },
    ],
    sections: [
      {
        heading: 'How Scale Degrees Generate Natural Triads',
        paragraphs: [
          'Play white-key snowmen climbing C Major: C-E-G = I (Major), D-F-A = ii (minor), E-G-B = iii (minor), F-A-C = IV (Major), G-B-D = V (Major), A-C-E = vi (minor), B-D-F = vii° (diminished!). Every major key on Earth reproduces that EXACT same chord-quality fingerprint!',
          'Notice why composers label Major chords with UPPERCASE Roman numerals (I, IV, V), Minor chords with lowercase (ii, iii, vi), Diminished with lowercase + degree circle (vii°), and Augmented with uppercase + plus sign (III+ in harmonic minor)!',
        ],
      },
      {
        heading: 'Root Position vs 1st & 2nd Inversions',
        paragraphs: [
          'Bass note alone dictates chord inversion—regardless of how upper voices stack! With C-E-G: C in bass = Root Position (Ia / 5/3); E in bass = First Inversion (Ib / 6/3); G in bass = Second Inversion (Ic / 6/4). Inversions create smooth stepwise bass melodies instead of clunky bass jumps!',
        ],
      },
    ],
    typesList: [
      { name: 'Major & Minor Triads', description: 'Stable, consonant triads built around a Perfect 5th frame.', example: 'D Major (D–F♯–A) vs D Minor (D–F–A).' },
      { name: 'Diminished & Augmented Triads', description: 'Restless, dramatic triads pulling urgently to resolve.', example: 'B–D–F (B dim) vs C–E–G♯ (C aug).' },
      { name: 'Chord Inversions (a / b / c)', description: 'Same 3 chord notes rearranged with Root, 3rd, or 5th in lowest bass.', example: 'G major in 1st inversion puts B in the bass (written G/B or Ib).' },
    ],
    characteristics: [
      'Changing only the middle 3rd flips Major into Minor instantly.',
      'Only the LOWEST sounding voice determines Root Position (a), 1st Inv (b), or 2nd Inv (c).',
      'Subtract 7 from any compound interval (9th, 10th, 13th) to name its simple quality instantly.',
      'In Harmonic Minor, raising the 7th degree produces Major V and Diminished vii° chords cleanly!',
    ],
    advantages: [
      'Roman numeral literacy lets keyboardists play any song instantly in all 12 keys.',
      'First inversions give choir basses smooth, lyrical rising lines.',
      'Quickly spotting chord tones speeds up sight-reading arpeggios enormously.',
    ],
    disadvantages: [
      'Second inversion (6/4) sounds unstable and must be resolved carefully in strict harmony.',
      'Confusing note-spelling in diminished triads (B-D-F vs B-D-E♯) trips theory answers.',
      'Forgetting Roman case sensitivity mixes up Major IV vs minor iv.',
    ],
    table: {
      title: 'The 4 Triad Types on Root C',
      headers: ['Quality', 'Symbol', 'Notes on C', '3rd + 5th Intervals'],
      rows: [
        ['Major', 'C (or I)', 'C – E – G', 'Major 3rd + Perfect 5th'],
        ['Minor', 'Cm (or i)', 'C – E♭ – G', 'Minor 3rd + Perfect 5th'],
        ['Diminished', 'C° (or vii°)', 'C – E♭ – G♭', 'Minor 3rd + Diminished 5th'],
        ['Augmented', 'C+ (or III+)', 'C – E – G♯', 'Major 3rd + Augmented 5th'],
      ],
    },
    diagram: {
      title: 'Triad Positions on G Major (G – B – D)',
      ascii:
        '  ROOT (a / 5-3):     1st INV (b / 6-3):     2nd INV (c / 6-4):\n' +
        '       D (Top)             G (Top)                B (Top)\n' +
        '       B                   D                      G\n' +
        '       G (Bass!)           B (Bass!)              D (Bass!)',
      description: 'Shifting only the bottom bass note rotates between Root, 1st Inversion, and 2nd Inversion.',
    },
    workedExamples: [
      {
        problem: 'Spell all four triad types built on Root F: (a) F Major; (b) F Minor; (c) F Diminished; (d) F Augmented.',
        steps: [
          'Start with F Major (from F Major scale: F-G-A-B♭-C): F – A – C.',
          'Lower 3rd by 1 st for F Minor: F – A♭ – C.',
          'Lower BOTH 3rd & 5th for F Diminished: F – A♭ – C♭ (must keep letter C!).',
          'Raise 5th of F Major for F Augmented: F – A – C♯.',
        ],
        answer: 'F Maj: F-A-C | F Min: F-A♭-C | F Dim: F-A♭-C♭ | F Aug: F-A-C♯.',
      },
      {
        problem: 'Identify the Root, Triad Quality, and Inversion of a chord containing (from bass upward): E3 – G3 – C4.',
        steps: [
          '1. Re-stack letters into thirds (every-other-letter snowman): C – E – G! So Root = C!',
          '2. C–E–G spans M3 + P5 -> C Major triad!',
          '3. Bass note sounding at the bottom is E (the 3rd of C–E–G) -> First Inversion (Ib or C/E)!',
        ],
        answer: 'C Major Triad in First Inversion (Ib).',
      },
    ],
    keyPoints: [
      'A Triad stacks Root + 3rd + 5th; Major (4+3), Minor (3+4), Diminished (3+3), Augmented (4+4).',
      'Natural triads of any Major scale follow I – ii – iii – IV – V – vi – vii°.',
      'Only the lowest sounding bass note determines Root Position (a), 1st Inversion (b), or 2nd Inversion (c).',
      'Compound intervals > 8th reduce to simple equivalents by subtracting 7 (10th -> 3rd).',
      'Re-stack scrambled chord notes into alphabetical thirds to identify the true Root instantly.',
    ],
    topicSummary:
      'Diatonic scales generate Major, Minor, Diminished, and Augmented triads cleanly across degrees I–vii°, while bass inversions (a, b, c) and compound intervals (subtract 7) equip musicians to read and voice rich harmony.',
    practiceQuestions: [
      { question: 'Write the chord-quality sequence (uppercase/lowercase) for degrees I through vii° of ANY Major Scale.', answer: 'I (Major), ii (minor), iii (minor), IV (Major), V (Major), vi (minor), vii° (diminished).', explanation: 'True in all 15 major keys.' },
      { question: 'Spell an A Diminished triad cleanly.', answer: 'A – C – E♭ (3 semitones + 3 semitones).', explanation: 'Use letter E♭, never D♯, to preserve snowman thirds!' },
      { question: 'What chord & inversion appears when F♯–A–D is stacked with F♯ in the lowest bass voice?', answer: 'D Major triad in First Inversion (Ib / D/F♯).', explanation: 'Re-stacking thirds yields D–F♯–A; F♯ is the 3rd.' },
      { question: 'Convert a Major 9th into its equivalent Octave + Simple Interval.', answer: 'Octave + Major 2nd (9 − 7 = 2).', explanation: 'Example: C4 up to D5.' },
      { question: 'How does an Augmented triad differ structurally from a Major triad?', answer: 'Its 5th is raised by 1 semitone (creating 4 + 4 semitones = Major 3rd + Augmented 5th).', explanation: 'Produces bright, unresolved tension.' },
      { question: 'In Bass–Soprano inversion shorthand (5/3, 6/3, 6/4), which figure denotes Second Inversion?', answer: '6/4 (or lowercase "c", e.g., Ic), where the 5th sits in the bass.', explanation: 'Interval from bass (5th) to Root is a 4th, and to 3rd is a 6th.' },
    ],
  },
  {
    id: 'sss-music-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-music',
    term: 'Second Term',
    order: 10,
    title: 'Triads & Primary Chords (I, IV, V)',
    summary: 'Primary Triads (Tonic I, Subdominant IV, Dominant V & V7) vs Secondary Triads (ii, iii, vi, vii°), Harmonizing Simple Melodies, and Classic I–IV–V–I Progressions.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Amazing secret of songwriting: over 80% of folk songs, national hymns, highlife hits, and three-chord gospel choruses harmonise completely using just THREE powerhouse chords—I (Tonic), IV (Subdominant), and V (Dominant)! Why? Because together those three triads contain EVERY single note of the entire 7-note scale!',
    definitions: [
      { term: 'Primary Triads (I, IV, V)', meaning: 'Three foundational chords built on degrees 1 (Tonic), 4 (Subdominant), and 5 (Dominant) whose notes collectively cover ALL 7 notes of any major or minor scale!' },
      { term: 'Secondary Triads (ii, iii, vi, vii°)', meaning: 'Supporting colour chords built on Supertonic (ii), Mediant (iii), Submediant (vi), and Leading Note (vii°)—providing emotional variety and relative-minor colour.' },
      { term: 'Dominant Seventh (V7)', meaning: '4-note Dominant triad stacked with a Minor 7th above the root (e.g., G–B–D–F in C Major)—storing thrilling Tritone tension (B–F) that resolves smoothly into Tonic I!' },
      { term: 'Harmonic Rhythm', meaning: 'Pace at which chords change beneath a melody (typically once per bar or twice on beats 1 and 3).' },
      { term: 'Common-Tone Harmonization', meaning: 'Matching a melody note cleanly to whichever of I, IV, or V actually contains that melody letter!' },
    ],
    formulas: [
      { label: 'Why I, IV, V Harmonize Every Scale Degree (Key of C)', expression: 'I (C-E-G) + IV (F-A-C) + V (G-B-D) = { C, D, E, F, G, A, B } — ALL 7 NOTES COVERED!', notes: 'Note: C sits in BOTH I & IV; G sits in BOTH I & V—giving flexible harmonic choices!' },
      { label: 'Standard African & Pop 4-Chord Loop', expression: 'I ─▶ V ─▶ vi ─▶ IV   (Example in C: C ─▶ G ─▶ Am ─▶ F)   |   Highlife: I ─▶ IV ─▶ V ─▶ I', notes: 'Adding vi (relative minor) injects instant soulful warmth.' },
    ],
    sections: [
      {
        heading: 'Harmonic Roles: Home (I), Departure (IV), Tension (V7)',
        paragraphs: [
          'Think of I, IV, V as storytelling grammar: Tonic I feels completely at REST ("home sofa"); Subdominant IV steps out warmly for a gentle stroll ("kitchen/porch"); Dominant V (especially V7!) leans forward eagerly creating magnetic suspense ("holding door open") demanding resolution right back onto I!',
          'Notice how in Minor keys (e.g., A Minor), composers usually borrow the Harmonic Minor raised 7th (G♯) so the Dominant chord becomes E–G♯–B (MAJOR V!) rather than sleepy minor v—driving powerful minor cadences!',
        ],
      },
      {
        heading: 'Step-by-Step Melody Harmonization With I, IV, V',
        paragraphs: [
          'Suppose a melody bar in G Major holds strongly onto notes A and F♯ on accented beats. Which primary chord fits? Let’s check G Major’s primary chords: I = G-B-D; IV = C-E-G; V = D-F♯-A! Both A AND F♯ live squarely inside V (D Major)! Always choose the primary chord containing the melody’s accented main notes while keeping bass motion smooth.',
        ],
      },
    ],
    typesList: [
      { name: 'Primary Triads (I, IV, V)', description: 'Major quality in Major keys; minor i & iv + Major V in Harmonic Minor keys.', example: 'Key of F Major: I = F(F-A-C), IV = B♭(B♭-D-F), V = C(C-E-G).' },
      { name: 'Dominant Seventh (V7)', description: 'V triad + minor 7th (degree 4 of scale!).', example: 'Key of F Major: V7 = C–E–G–B♭ (B♭ falls cleanly to A in F Major!).' },
      { name: 'Secondary Substitutes (ii, vi)', description: 'ii substitutes warmly for IV (both pre-dominant); vi substitutes subtly for I.', example: 'Classic Jazz/Gospel turnaround: ii – V7 – I.' },
    ],
    characteristics: [
      'I, IV, and V share one pivot/common tone with each neighbour (C links I & IV; G links I & V).',
      'Always use Tonic (I) at the very closing cadence and normally at the opening strong downbeat.',
      'Never follow V back to IV weakly in classical hymns ("retrogression")—move IV -> V -> I!',
      'In V7 resolution, the 7th note (Fa) resolves step DOWN to Mi (e.g., F -> E), while Leading Tone (Ti) steps UP to Doh (B -> C)!',
    ],
    advantages: [
      'Acoustic bands can accompany hundreds of folk hymns immediately using just 3 chords.',
      'V7 sharpens harmonic direction unmistakably compared to plain V triads.',
      'Knowing Roman numerals frees accompanists to play smoothly in any singer’s key.',
    ],
    disadvantages: [
      'Using ONLY I–IV–V on long ballads grows predictable without ii, vi, or inversions.',
      'Playing weak-beat passing notes as rigid separate chord changes clutters melodies.',
      'Forgetting the raised 7th inside Minor key Dominant V ruins minor cadence strength.',
    ],
    table: {
      title: 'Primary Triads Mapped Across Common Keys',
      headers: ['Key', 'Tonic (I / i)', 'Subdominant (IV / iv)', 'Dominant (V / V7)'],
      rows: [
        ['C Major', 'C – E – G', 'F – A – C', 'G – B – D (– F)'],
        ['G Major', 'G – B – D', 'C – E – G', 'D – F♯ – A (– C)'],
        ['F Major', 'F – A – C', 'B♭ – D – F', 'C – E – G (– B♭)'],
        ['D Major', 'D – F♯ – A', 'G – B – D', 'A – C♯ – E (– G)'],
        ['A Minor (Harm.)', 'A – C – E (i)', 'D – F – A (iv)', 'E – G♯ – B (V!)'],
      ],
    },
    diagram: {
      title: 'How V7 Resolves Naturally Into Tonic I (Key of C)',
      ascii:
        ' V7 Chord:   [G] ───> G (stays common tone!)\n' +
        '             [B] ───> C (Leading Tone steps UP 1 semitone!)\n' +
        '             [D] ───> C or E\n' +
        '             [F] ───> E (Chord 7th steps DOWN 1 semitone!)',
      description: 'Magnetic opposing pulls (B up to C + F down to E) make V7 -> I feel utterly satisfying.',
    },
    workedExamples: [
      {
        problem: 'In the key of F Major, list I, IV, and V7 chords, then harmonize these 4 accented 1-chord-per-bar melody notes ending at a final rest: Bar 1 (A), Bar 2 (D), Bar 3 (G + E), Bar 4 (F).',
        steps: [
          'F Major Chords: I = F-A-C | IV = B♭-D-F | V7 = C-E-G-B♭.',
          'Bar 1 (A): A sits only in I (F-A-C) -> Chord I!',
          'Bar 2 (D): D sits only in IV (B♭-D-F) -> Chord IV!',
          'Bar 3 (G + E): Both G & E belong to V7 (C-E-G-B♭) -> Chord V (or V7)!',
          'Bar 4 (F ending): Resolves cleanly onto Home Tonic -> Chord I!',
        ],
        answer: 'I = F-A-C, IV = B♭-D-F, V7 = C-E-G-B♭; Harmonization: I – IV – V(7) – I.',
      },
      {
        problem: 'Why does the Dominant chord V in E Minor (1 sharp: F♯) contain D♯ instead of D♮?',
        steps: [
          '1. E Natural Minor uses B–D♮–F♯ (a gentle minor v).',
          '2. Traditional harmony uses E Harmonic Minor, raising the 7th degree D -> D♯ so V becomes B–D♯–F♯ (bright Major V chord with strong leading-tone pull into E!).',
        ],
        answer: 'Because minor key Dominant V borrows the raised 7th (D♯) from Harmonic Minor to create strong leading-tone pull.',
      },
    ],
    keyPoints: [
      'Primary Triads I, IV, and V together supply every single pitch of a 7-note scale.',
      'I = Home rest; IV = Departure (Pre-dominant); V/V7 = Magnetic tension resolving back to I.',
      'Roman numerals use UPPERCASE for Major (I, IV, V) and lowercase for minor (ii, iii, vi).',
      'Dominant 7th (V7) adds degree 4 above Dominant V—creating a Tritone that resolves inward cleanly to I.',
      'Minor-key V chords raise the 7th degree (Harmonic Minor) so V stays Major.',
    ],
    topicSummary:
      'Primary chords I, IV, and V/V7 anchor tonal music everywhere—covering all seven scale notes, creating natural home-departure-return tension, and harmonizing folk and choral melodies cleanly across Major and Harmonic Minor keys.',
    practiceQuestions: [
      { question: 'Name the three Primary Triads by scale degree and Roman numeral in a Major key.', answer: 'Tonic (I on degree 1), Subdominant (IV on degree 4), and Dominant (V on degree 5).', explanation: 'Together they contain all 7 diatonic notes.' },
      { question: 'Write the notes of I, IV, and V7 in the key of G Major.', answer: 'I = G–B–D; IV = C–E–G; V7 = D–F♯–A–C.', explanation: 'Note F♯ is essential from G Major’s key signature!' },
      { question: 'Which Roman numerals represent the Secondary Triads of a Major scale?', answer: 'ii (minor), iii (minor), vi (minor), and vii° (diminished).', explanation: 'Provide rich colour alongside primary triads.' },
      { question: 'In V7 -> I resolution (e.g., G7 -> C), how MUST the 7th note (F) and the 3rd note (B) move?', answer: 'B (Leading Tone) resolves 1 step UP to C; F (Chord 7th) resolves 1 step DOWN to E.', explanation: 'Resolves the internal B–F tritone tension smoothly.' },
      { question: 'Why should classical hymns normally move IV -> V -> I rather than V -> IV -> I?', answer: 'V -> IV moves backward in harmonic tension (retrogression), robbing the Dominant of its driving push to I.', explanation: 'Rock/blues sometimes uses V -> IV intentionally, while hymns prefer IV -> V -> I.' },
      { question: 'Spell the Major Dominant triad (V) in D Minor (1 flat: B♭).', answer: 'A – C♯ – E (using raised leading tone C♯ from D Harmonic Minor!).', explanation: 'Without C♯, A-C-E would be weak minor v.' },
    ],
  },
  {
    id: 'sss-music-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-music',
    term: 'Second Term',
    order: 11,
    title: 'Cadences: Perfect, Plagal, Imperfect',
    summary: 'Music’s Four Punctuation Marks: Authentic Perfect (V -> I), Amen Plagal (IV -> I), Half/Imperfect (? -> V), Deceptive/Interrupted (V -> vi), and Picardy Third.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Just as sentences need commas, question marks, and full stops so listeners can breathe and follow meaning, musical phrases end on two-chord resting formulas called Cadences! Learning to spot Perfect, Plagal, Imperfect, and Interrupted cadences lets you hear harmonic punctuation instantly.',
    definitions: [
      { term: 'Cadence', meaning: 'Two-chord harmonic progression closing a musical phrase—acting just like commas, question marks, or full stops in speech.' },
      { term: 'Perfect (Authentic) Cadence (V -> I)', meaning: 'Strongest "Full Stop" ending moving from Dominant V (or V7) directly onto Tonic I with both chords normally in Root Position and Tonic note on top.' },
      { term: 'Plagal ("Amen") Cadence (IV -> I)', meaning: 'Warm, gentle church-hymn ending moving from Subdominant IV directly onto Tonic I—famously sung on "A-men"!' },
      { term: 'Imperfect (Half) Cadence (? -> V)', meaning: 'Musical "Question Mark / Comma" pausing inconclusively on Dominant V (usually I -> V, IV -> V, or ii -> V)—leaving listeners expecting more melody!' },
      { term: 'Interrupted (Deceptive) Cadence (V -> vi)', meaning: 'Dramatic plot twist! Dominant V builds full expectation for Tonic I, then surprisingly dodges onto Submediant vi (or VI in minor)!' },
    ],
    formulas: [
      { label: 'The Four Standard Cadence Pairs', expression: 'PERFECT = V -> I (Full Stop!)  |  PLAGAL = IV -> I (Amen!)  |  IMPERFECT = I/IV/ii -> V (Comma ?)  |  INTERRUPTED = V -> vi (Surprise!)', notes: 'Notice: Perfect, Plagal, and Interrupted ALL end cleanly AFTER Dominant/Subdominant; Imperfect ends ON Dominant V!' },
      { label: 'Picardy Third (Tierce de Picardie)', expression: 'Minor Piece Expected Ending (V -> i) ──▶ Final Minor Tonic i Raised to Bright MAJOR I!', notes: 'Classical Baroque trick ending a sad minor hymn on unexpected radiant sunlight!' },
    ],
    sections: [
      {
        heading: 'Comparing the Two Finales: Perfect vs Plagal',
        paragraphs: [
          'Both Perfect (V -> I) and Plagal (IV -> I) cadences arrive peacefully home on Tonic I, yet they feel emotionally worlds apart! Perfect Cadence contains the magnetic Leading Tone stepping up 1 semitone (Ti -> Doh) and bold V-to-I bass drop—declaring triumphantly "The End!"',
          'Plagal Cadence lacks any leading tone: the shared Tonic note simply holds steady overhead while Subdominant IV drifts gently home to I ("A-men!"), creating reverent calm after a hymn already concluded on a Perfect Cadence.',
        ],
      },
      {
        heading: 'Phrase Tension: Imperfect & Interrupted Cadences',
        paragraphs: [
          'An eight-bar national anthem splits cleanly into Question + Answer: Bar 4 pauses mid-thought on an Imperfect Cadence (? -> V), leaving tension hovering in mid-air like a cliffhanger; Bar 8 then swings cleanly home V -> I (Perfect Cadence) to answer it! Meanwhile, if a composer hits V -> vi in Bar 8 instead, the Interrupted Cadence forces the phrase to extend 4 more bars to finally reach home.',
        ],
      },
    ],
    typesList: [
      { name: 'Final (Closed) Cadences', description: 'Perfect (V -> I) and Plagal (IV -> I) landing squarely on Tonic I.', example: 'Choral anthem closing triumphantly G7 -> C.' },
      { name: 'Mid-Phrase Pause (Imperfect)', description: 'Any chord (I, ii, IV, vi) landing on Dominant V.', example: 'Bar 4 stopping momentarily on G Major inside Key of C.' },
      { name: 'Surprise Detour (Interrupted)', description: 'V moving unexpectedly to minor vi (V -> vi) instead of I.', example: 'G Major resolving surprisingly to A Minor (Am) instead of C!' },
    ],
    characteristics: [
      'Both chords in a strict Perfect Cadence stand in Root Position (Va -> Ia) for maximum finality.',
      'Plagal Cadence moves IV -> I without leading-tone resolution.',
      'Imperfect Cadence ALWAYS finishes on chord V (never I!).',
      'Interrupted Cadence starts on V and dodges onto vi (soft minor shock!).',
    ],
    advantages: [
      'Organists and keyboardists can play soulful "Amen" or dramatic turns spontaneously in church or gospel sets.',
      'Question-and-Answer phrasing (Imperfect at bar 4 -> Perfect at bar 8) gives student compositions immediate symmetry.',
      'Listening for V -> I vs V -> vi unlocks effortless harmonic ear-training exams.',
    ],
    disadvantages: [
      'Using Perfect V -> I at EVERY 2-bar rest sounds choppy and kills musical forward flow.',
      'Confusing Plagal (IV -> I) with Imperfect (I -> V) loses full marks when students misread chord order!',
      'Ending a choral piece on an Imperfect cadence accidentally leaves audiences waiting awkwardly!',
    ],
    table: {
      title: 'The Four Standard Cadences at a Glance (Key of C Major)',
      headers: ['Cadence Name', 'Chord Formula', 'Chords in C Major', 'Punctuation Feel'],
      rows: [
        ['Perfect (Authentic)', 'V -> I', 'G -> C', 'Full Stop (Finality!)'],
        ['Plagal', 'IV -> I', 'F -> C', 'Gentle Soft Amen'],
        ['Imperfect (Half)', 'I / IV / ii -> V', 'C -> G (or F -> G)', 'Comma / Question Mark (?)'],
        ['Interrupted (Deceptive)', 'V -> vi', 'G -> Am', 'Dramatic Plot Twist (!)'],
      ],
    },
    diagram: {
      title: '8-Bar Musical Sentence Question-and-Answer Arc',
      ascii:
        ' Bar 1───────────Bar 4              Bar 5───────────Bar 8\n' +
        ' [ Phrase 1: Question ]             [ Phrase 2: Answer ]\n' +
        '        Ends on: V (IMPERFECT ?)          Ends on: V -> I (PERFECT .)',
      description: 'An Imperfect middle cadence opens harmonic suspense that the closing Perfect cadence satisfies.',
    },
    workedExamples: [
      {
        problem: 'In the key of D Major, identify each cadence name by its exact two chords: (a) G -> D; (b) A -> Bm; (c) D -> A; (d) A7 -> D.',
        steps: [
          'Map D Major chords: I = D | IV = G | V = A | vi = Bm.',
          '(a) G -> D = IV -> I = PLAGAL Cadence!',
          '(b) A -> Bm = V -> vi = INTERRUPTED (Deceptive) Cadence!',
          '(c) D -> A = I -> V = IMPERFECT (Half) Cadence!',
          '(d) A7 -> D = V7 -> I = PERFECT (Authentic) Cadence!',
        ],
        answer: '(a) Plagal; (b) Interrupted; (c) Imperfect; (d) Perfect.',
      },
      {
        problem: 'A hymn composed in A Minor builds tension through its final line on E Major (E–G♯–B), then resolves onto bright A–C♯–E instead of A–C♮–E! Name this special Baroque cadence device.',
        steps: [
          '1. Normally A Minor resolves E -> Am (V -> i).',
          '2. Raising the minor 3rd (C♮ -> C♯) on the very last Tonic chord creates a bright major close inside a minor piece = PICARDY THIRD (Tierce de Picardie)!',
        ],
        answer: 'Picardy Third (Tierce de Picardie).',
      },
    ],
    keyPoints: [
      'Cadences act as harmonic punctuation closing musical phrases.',
      'Perfect Cadence (V -> I) provides emphatic finality; Plagal (IV -> I) supplies gentle "Amen" peace.',
      'Imperfect Cadence (? -> V) creates mid-phrase suspense like a comma or question mark.',
      'Interrupted Cadence (V -> vi) surprises listeners by dodging Tonic I onto minor vi.',
      'Picardy Third ends a minor-key piece unexpectedly on a bright Major Tonic chord.',
    ],
    topicSummary:
      'Cadences shape musical breathing and storytelling through four signature two-chord progressions—Perfect (V->I), Plagal (IV->I), Imperfect (?->V), and Interrupted (V->vi)—plus expressive variants like the Picardy Third.',
    practiceQuestions: [
      { question: 'Name the two chords forming a Perfect Cadence vs a Plagal Cadence.', answer: 'Perfect Cadence: V -> I; Plagal Cadence: IV -> I.', explanation: 'Both arrive home on Tonic I from opposite neighbours.' },
      { question: 'Why is the Plagal Cadence nicknamed the "Amen Cadence"?', answer: 'Traditional church hymns routinely sing "A-men" over a IV -> I progression after the final verse.', explanation: 'Gentle subdominant warmth without sharp leading-tone push.' },
      { question: 'Identify the cadence in F Major moving from C Major (V) to D Minor (vi).', answer: 'Interrupted (Deceptive) Cadence (V -> vi).', explanation: 'Expects F Major but detours to relative D Minor.' },
      { question: 'What single chord MUST an Imperfect Cadence ALWAYS end on?', answer: 'Dominant V (Root or inverted).', explanation: 'Paused on V, the phrase feels incomplete and calls for continuation.' },
      { question: 'Define a "Picardy Third" (Tierce de Picardie).', answer: 'Ending a composition written in a minor key unexpectedly on a bright Major Tonic triad by raising its 3rd.', explanation: 'Common ending device in Bach chorales.' },
      { question: 'In Key of G Major, write the exact chord letter names for an Interrupted Cadence.', answer: 'D Major (V) -> E Minor (vi).', explanation: 'G Major scale degrees 5 and 6.' },
    ],
  },
  {
    id: 'sss-music-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-music',
    term: 'Second Term',
    order: 12,
    title: 'Transposition & Enharmonic Notes',
    summary: 'Transposing Melodies Up/Down by Specific Intervals & Keys, Transposing Instruments (B♭ Trumpet/Clarinet, Alto Sax in E♭, Horn in F), Clef Transposition, and Enharmonic Spelling.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Have you ever seen a church soloist tell the band, "Play this chorus one tone higher—my voice feels low today!" OR wondered why a B♭ Trumpet player reads a written C4 while the piano beside them plays B♭3? Both daily miracles rely on Transposition and Enharmonic precision.',
    definitions: [
      { term: 'Transposition', meaning: 'Moving an entire melody, harmony, or key signature uniformly UP or DOWN by an exact fixed interval (preserving every melodic shape and interval).' },
      { term: 'Enharmonic Equivalents', meaning: 'Two differently written note names sounding the EXACT SAME piano pitch (e.g., C♯ = D♭, E♯ = F, B = C♭) used carefully to match key grammar.' },
      { term: 'Transposing Instrument', meaning: 'Band instrument whose written C sounds at its named key pitch (e.g., B♭ Trumpet reading written C sounds Concert B♭; E♭ Alto Sax reading written C sounds Concert E♭).' },
      { term: 'Concert Pitch', meaning: 'True non-transposed sounding pitch (piano, violin, flute, oboe, choir) used as the universal reference standard for conductors.' },
      { term: 'Octave / Clef Transposition', meaning: 'Rewriting a melody cleanly from Treble Clef down to Bass Clef (or shifting up/down an octave) without altering its true pitch or key.' },
    ],
    formulas: [
      { label: 'Two-Step Melody Transposition Rule', expression: 'Step 1: Transpose Key Signature by Target Interval!  |  Step 2: Shift Every Note Letter Up/Down by That Numeric Distance!', notes: 'Watch in-bar accidentals! Apply matching directional accidental shifts so half/whole-step intervals remain 100% identical!' },
      { label: 'B♭ Trumpet / Clarinet Rule', expression: 'Written Score -> Sounds a MAJOR 2nd LOWER   |   Concert Pitch -> Write a MAJOR 2nd HIGHER for B♭ Player!', notes: 'Wait: "Play written C, hear B♭" means instrument sounds lower—so to sound Concert C, trumpet MUST read written D!' },
    ],
    sections: [
      {
        heading: 'How to Transpose Any Melody Accurately in 3 Steps',
        paragraphs: [
          'Suppose a melody in G Major (1 sharp: F♯) starts B4 – D5 – C♯5 (notice accidental C♯!) and asks you to transpose UP a Major 2nd into A Major. Step 1: Swap Key Signature cleanly from G Major (1♯) to A Major (3♯: F♯, C♯, G♯). Step 2: Move every notehead UP 1 line/space (one letter: B -> C♯, D -> E, C -> D)!',
          'Step 3 (Watch that sneaky C♯ accidental!): In G Major, C♯ was degree ♯4 (raised 1 semitone above key signature!). In A Major, degree ♯4 is D♯—so write an explicit D♯5 accidental! Checking "scale degree identity" catches 100% of accidental traps.',
        ],
      },
      {
        heading: 'Understanding B♭, E♭ & F Transposing Instruments',
        paragraphs: [
          'Why don’t saxophones just play at Concert Pitch? Because swapping between Soprano, Alto, and Tenor saxophones lets players use ONE identical finger system while instruments naturally ring at different sizes! When a B♭ Clarinet reads Concert G Major music, write its part a Major 2nd higher in A Major so both bands blend seamlessly in tune.',
        ],
      },
    ],
    typesList: [
      { name: 'Vocal Range Transposition', description: 'Shifting songs up/down 2nds or 3rds to fit Choir Soprano/Bass comfort.', example: 'Moving a song from F Major up to G Major.' },
      { name: 'Transposing Brass & Woodwinds', description: 'B♭ Trumpet/Tenor Sax (sounds M2 lower); E♭ Alto Sax (sounds M6 lower); F Horn (sounds P5 lower).', example: 'Concert C melody written as D for B♭ Trumpet.' },
      { name: 'Enharmonic Re-Spelling', description: 'Replacing awkward F♯♯ or C♭ keys with simpler sounding equivalents.', example: 'Rewriting D♭ Major (5♭) enharmonically as C♯ Major (7♯) or vice versa.' },
    ],
    characteristics: [
      'True transposition preserves EXACT rhythmic timing, time signature, and dynamic marks.',
      'Scale-degree method ("degree 3 -> 5 -> ♯4") guarantees accidental accuracy in the target key.',
      'Enharmonic notes sound identical on piano yet carry distinct grammatical spelling inside scales.',
      'Alto/Tenor Clef scores transpose cleanly into Treble or Bass using Middle C as fixed anchor.',
    ],
    advantages: [
      'Lets wind players double across multiple saxophone sizes with one universal fingering habit.',
      'Rescues strained church choir voices immediately by adjusting song keys lower.',
      'Enharmonic respelling eases scary modulation sections for sight-readers.',
    ],
    disadvantages: [
      'Forgetting whether a B♭ trumpet needs writing UP vs DOWN a Major 2nd clashes horribly by a whole tone!',
      'Blindly copying accidental signs (e.g., copying ♯ literally when target key needs ♮) breaks intervals.',
      'Reading multi-instrument conductor scores mixes three key signatures on one page unless concert-pitched.',
    ],
    table: {
      title: 'Common Transposing Instruments vs Concert Pitch',
      headers: ['Instrument', 'Written C Sounds As', 'How to Write Concert Pitch Part'],
      rows: [
        ['Piano / Flute / Violin / Oboe', 'C (Concert Pitch)', 'Write identically as Concert Pitch'],
        ['B♭ Trumpet / B♭ Clarinet', 'B♭ (Major 2nd LOWER)', 'Transpose UP a Major 2nd (+2 semitones)'],
        ['Horn in F', 'F (Perfect 5th LOWER)', 'Transpose UP a Perfect 5th (+7 semitones)'],
        ['E♭ Alto Saxophone', 'E♭ (Major 6th LOWER)', 'Transpose UP a Major 6th (+9 semitones)'],
      ],
    },
    diagram: {
      title: 'Scale-Degree Accidental Safeguard',
      ascii:
        ' G Major Melody:  G4 ── F♯4(sig) ── G4 ── C♯5(♯4!)\n' +
        '                   |        |         |       |\n' +
        '        (+Maj 2nd) v        v         v       v\n' +
        ' A Major Target:  A4 ── G♯4(sig) ── A4 ── D♯5(♯4!)',
      description: 'Checking scale-degree roles prevents wrong accidental errors across key changes.',
    },
    workedExamples: [
      {
        problem: 'A concert flute plays C5 – E5 – D5 – B♭4 – A4 in F Major (1 flat: B♭). Transpose this melody UP a Minor 3rd into A♭ Major (4 flats: B♭, E♭, A♭, D♭). Watch B♭4 carefully!',
        steps: [
          '1. Old Key: F Major (1♭). Up Minor 3rd (+3 st, 3 letters F-G-A) = A♭ Major (4♭: B♭, E♭, A♭, D♭).',
          '2. Move every letter UP 3 steps: C->E♭, E->G, D->F, B->D, A->C.',
          '3. Check every accidental! B♭4 in F Major was degree 4 (inside key signature!). In A♭ Major, degree 4 IS D♭5 (already in A♭ Major key signature -> NO accidental symbol needed!). Wait—actually wait: check E♭5 -> E♭ IS in A♭ Major key sig, so all 5 sit cleanly in A♭ Major: E♭5 – G5 – F5 – D♭5 – C5!',
        ],
        answer: 'Key A♭ Major (4 flats); Melody: E♭5 – G5 – F5 – D♭5 – C5.',
      },
      {
        problem: 'Write TWO valid Enharmonic Equivalents for each pitch: (a) G♯; (b) F♮; (c) B♯.',
        steps: [
          '(a) G♯ sounds identical to A♭ (and F𝄪 double-sharp!).',
          '(b) F♮ sounds identical to E♯ (and G𝄫 double-flat!).',
          '(c) B♯ sounds identical to C♮ (and D𝄫!).',
        ],
        answer: '(a) A♭ (or F𝄪); (b) E♯ (or G𝄫); (c) C♮ (or D𝄫).',
      },
    ],
    keyPoints: [
      'Transposition shifts key signature and every pitch identically by a fixed interval.',
      'Check temporary accidentals by scale-degree function—do not copy ♯/♭/♮ symbols blindly!',
      'Enharmonic equivalents share one exact piano pitch under different spellings (C♯ = D♭, E♯ = F, B♯ = C).',
      'B♭ instruments sound a Major 2nd lower than written—so transpose their concert scores a Major 2nd HIGHER.',
      'Octave/clef transposition preserves true pitch while swapping Treble <-> Bass reading staves.',
    ],
    topicSummary:
      'Transposition shifts keys and melodies cleanly by fixed intervals across choirs and transposing band instruments (B♭, F, E♭), relying on scale-degree accidental tracking and Enharmonic equivalence.',
    practiceQuestions: [
      { question: 'If a B♭ Clarinet plays a written C5, what exact Concert Pitch does the audience hear?', answer: 'B♭4 (a Major 2nd lower than written).', explanation: 'Hence "instrument in B♭".' },
      { question: 'What key signature must you write for a B♭ Trumpet when the concert piano plays in C Major?', answer: 'D Major (2 sharps: F♯, C♯ — written a Major 2nd higher).', explanation: 'Sounding 2 semitones down brings D Major cleanly back onto Concert C!' },
      { question: 'Give two Enharmonic equivalents of B♭.', answer: 'A♯ (common) and C𝄫 (double flat).', explanation: 'Same piano black key spelled three theoretical ways.' },
      { question: 'Transpose these 3 notes in C Major DOWN a Major 2nd into B♭ Major: E4 – G4 – F4.', answer: 'D4 – F4 – E♭4 (carrying B♭ Major’s 2 flats: B♭, E♭).', explanation: 'Check: E->D (-2 st), G->F (-2 st), F->E♭ (-2 st).' },
      { question: 'Why should singers avoid straining above/below vocal ranges instead of transposing?', answer: 'Transposing a song 1–2 tones cleanly protects vocal cords from hoarse yelling while preserving musical character.', explanation: 'Smart choir directors match key to voices.' },
      { question: 'Which note sits Enharmonically identical to E♯ on the piano keyboard?', answer: 'F natural (F♮).', explanation: 'Because E and F have only 1 semitone naturally between them.' },
    ],
  },
  {
    id: 'sss-music-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-music',
    term: 'Second Term',
    order: 13,
    title: 'Musical Terms, Tempo & Dynamics',
    summary: 'Italian Speed Markings (Largo to Presto), Dynamic Levels (pp to ff + Crescendo/Diminuendo), Articulation (Staccato, Legato, Accent, Tenuto, Fermata), and Expression Marks.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Notes and rhythm alone without Dynamics, Tempo, or Articulation sound like a monotone text-to-speech robot! Over four centuries ago, Italian Renaissance and Baroque masters popularized concise shorthand words—piano, forte, allegro, staccato—that musicians from Lagos to Tokyo still obey universally today.',
    definitions: [
      { term: 'Tempo', meaning: 'Speed of the underlying musical beat measured in BPM (Beats Per Minute) via metronome markings (e.g., ♩ = 120) or descriptive Italian tempo words.' },
      { term: 'Dynamics', meaning: 'Relative softness or loudness of sound—from delicate pp (pianissimo) up to thundering ff (fortissimo)—and gradual swells (crescendo/diminuendo).' },
      { term: 'Articulation', meaning: 'How individual notes start, connect, or detach: Staccato (short detached dot), Legato (smooth connected slur), Accent (> forceful punch), Tenuto (— full held weight).' },
      { term: 'Fermata (𝄐)', meaning: 'Curved arch over a dot ("Bird’s Eye") instructing the performer/conductor to hold that note or rest longer than its normal written beat value.' },
      { term: 'Metronome & Rubato', meaning: 'METRONOME ticks strict steady BPM beats; RUBATO ("stolen time") flexibly speeds and slows slightly for soulful Romantic expression.' },
    ],
    formulas: [
      { label: 'Core Tempo Ladder (Slowest ─▶ Fastest)', expression: 'Largo (Broad/Slow) < Adagio (Slow Ease) < Andante (Walking) < Moderato (Moderate) < Allegro (Fast Cheerful) < Vivace (Lively) < Presto (Very Fast!)', notes: 'Modifiers: Rallentando (rall.) / Ritardando (rit.) = slow down gradually; Accelerando (accel.) = speed up gradually; A tempo = back to original speed!' },
      { label: 'Dynamic Volume Ladder (Softest ─▶ Loudest)', expression: 'pp (Pianissimo) < p (Piano) < mp (Mezzo-Piano) < mf (Mezzo-Forte) < f (Forte) < ff (Fortissimo)', notes: 'fp = loud sudden hit then IMMEDIATELY soft; sfz (sforzando) = sudden sharp accent punch!' },
    ],
    sections: [
      {
        heading: 'Shaping Expression Through Tempo & Dynamics',
        paragraphs: [
          'Think of tempo words as emotional pace: Adagio (calm ~66–76 BPM) fits tender ballads; Andante (~76–108 BPM) literally means "at a comfortable walking pace"; Allegro (~120–156 BPM) drives joyful bright choruses; Presto (168+ BPM) sparkles virtuoso finales. When a song slows smoothly at the end ("rall." or "rit."), a sudden "a tempo" restores strict beat instantly afterward!',
          'Dynamics turn flat singing into cinema: Crescendo (< hairpin) builds soaring anticipation; Diminuendo / Decrescendo (> hairpin) whispers peacefully away.',
        ],
      },
      {
        heading: 'Articulation & Repeat/Navigation Signs',
        paragraphs: [
          'Small dots and lines radically transform identical pitches: a Staccato dot above/below a notehead detaches roughly half its sound crisply; a Slur commands smooth continuous Legato breath; a Marcato rooftop (^) snaps sharp emphasis. Also master score roadmaps: Da Capo (D.C. = back to the very beginning), Dal Segno (D.S. = back to the 𝄋 Segno sign), and Fine ("The End").',
        ],
      },
    ],
    typesList: [
      { name: 'Tempo & Speed Modifiers', description: 'Lento, Adagio, Andante, Allegro, Presto; Ritardando, Accelerando, A tempo.', example: 'rit. followed by a tempo marks expressive pause returning to march beat.' },
      { name: 'Dynamics & Contrast', description: 'pp, p, mp, mf, f, ff, cresc., dim., fp, sfz.', example: 'A dramatic drumroll crescendos pp < ff into the chorus drop.' },
      { name: 'Articulation & Roadmap', description: 'Staccato, Legato, Tenuto, Accent, Fermata, D.C. al Fine, D.S. al Coda.', example: 'D.C. al Fine sends players back to bar 1 until stopping at Fine.' },
    ],
    characteristics: [
      'Dynamic markings normally appear BELOW the vocal/piano right-hand line (above choir lyric staves so text stays readable!).',
      'Fermata pauses wait attentively on the choir conductor’s cut-off gesture.',
      'D.C. means "from the head (bar 1)"; D.S. means "from the Segno sign (𝄋)".',
      'Mezzo means "moderately" (mp = moderately soft; mf = moderately loud).',
    ],
    advantages: [
      'Tiny Italian shorthand saves printing bulky paragraphs across multi-page band scores.',
      'Dynamic contrast keeps audiences emotionally hooked across long performances.',
      'Clear D.C./D.S. jump signs condense 6-page repeated arrangements neatly onto 2–3 pages.',
    ],
    disadvantages: [
      'Overusing loud ff everywhere tires ears and leaves nowhere louder for the climax!',
      'Confusing Staccato (dot ABOVE/BELOW notehead) with Augmentation Dot (dot RIGHT of notehead) misplays rhythm completely!',
      'Missed D.S. jump arrows ruin live ensemble synchronicity.',
    ],
    table: {
      title: 'Essential WAEC/JAMB Italian Musical Terms Glossary',
      headers: ['Term / Symbol', 'Meaning', 'Category'],
      rows: [
        ['Andante / Allegro', 'At a walking pace / Fast & bright', 'Tempo'],
        ['Ritardando (rit.) / Rall.', 'Gradually becoming slower', 'Tempo Change'],
        ['Crescendo / Diminuendo', 'Gradually louder (<) / Gradually softer (>)', 'Dynamics'],
        ['Staccato / Legato', 'Short & detached / Smooth & connected', 'Articulation'],
        ['Cantabile / Dolce', 'In a singing style / Sweetly & softly', 'Expression'],
        ['Da Capo (D.C.) al Fine', 'Repeat from the beginning until the word Fine', 'Roadmap'],
      ],
    },
    diagram: {
      title: 'Dynamic Swell & Staccato vs Augmentation Dot Trap',
      ascii:
        ' DYNAMICS:  pp <─── Crescendo ───> ff >─── Diminuendo ───> p\n' +
        '\n' +
        ' DOT CHECK: [ . ] RIGHT of head = Rhythm Dot (×1.5 length!)\n' +
        '            [ . ] ABOVE/BELOW head = Staccato (Short crisp play!)',
      description: 'Position determines everything: right-side dots stretch duration; top/bottom dots shorten articulation.',
    },
    workedExamples: [
      {
        problem: 'Translate this choir conductor’s instruction completely: "Begin Andante, mf dolce; crescendo at bar 8 to ff; slow slightly with rit. before the fermata, then D.C. al Fine."',
        steps: [
          'Andante = comfortable walking pace.',
          'mf dolce = moderately loud, sweetly.',
          'crescendo to ff = grow gradually louder up to very loud.',
          'rit. before fermata = slow gradually, then hold the fermata pause longer than written.',
          'D.C. al Fine = jump back to Bar 1 and play until stopping cleanly at Fine!',
        ],
        answer: 'Walk-tempo, moderately loud & sweet, swell to very loud, gradually slow into held pause, then repeat from bar 1 to Fine.',
      },
      {
        problem: 'Explain the crucial notation difference between a dot placed beside a crotchet head versus a dot centered directly beneath a crotchet head.',
        steps: [
          '1. Dot TO THE RIGHT = Augmentation Dot -> adds 50% duration (1.5 beats!).',
          '2. Dot DIRECTLY ABOVE/BELOW = Staccato articulation -> keep total beat space 1 beat, yet release the note sound sharply (~50% short & detached)!',
        ],
        answer: 'Right dot lengthens note value (1.5×); Top/bottom dot marks crisp detached Staccato.',
      },
    ],
    keyPoints: [
      'Italian tempo terms range smoothly from Largo/Adagio through Andante/Moderato to Allegro/Presto.',
      'Dynamic scale climbs pp < p < mp < mf < f < ff, shifted smoothly via crescendo/diminuendo.',
      'Dots above/below noteheads command Staccato (detached); dots to the right extend note length.',
      'Da Capo (D.C.) returns to bar 1; Dal Segno (D.S.) returns to the 𝄋 symbol.',
      'Fermata (𝄐) holds sound/silence generously at the performer’s or conductor’s discretion.',
    ],
    topicSummary:
      'Italian tempo terms, dynamic markings (pp–ff), crisp articulations (staccato, legato, accents, fermata), and roadmap cues (D.C./D.S. al Fine) turn bare sheet pitches into vivid expressive performance.',
    practiceQuestions: [
      { question: 'Arrange these four tempo terms from SLOWEST to FASTEST: Allegro, Largo, Andante, Presto.', answer: 'Largo -> Andante -> Allegro -> Presto.', explanation: 'Broad/slow -> walking -> cheerful fast -> very fast.' },
      { question: 'What does "mf" stand for, and what does it instruct?', answer: 'Mezzo-forte — play or sing moderately loud.', explanation: 'Middle-strong comfortable projection.' },
      { question: 'Distinguish between D.C. al Fine and D.S. al Fine.', answer: 'D.C. (Da Capo) returns to the very START (Bar 1) until Fine; D.S. (Dal Segno) returns to the Segno symbol (𝄋) until Fine.', explanation: 'Capo = head (bar 1); Segno = sign.' },
      { question: 'Define "Staccato" vs "Legato".', answer: 'Staccato plays notes short and crisply separated; Legato connects successive notes smoothly without gaps.', explanation: 'Opposite articulation textures.' },
      { question: 'What does "Sforzando" (sfz) instruct on a single chord?', answer: 'Strike that specific note/chord with a sudden forceful explosive accent.', explanation: 'Adds dramatic punctuation.' },
      { question: 'Explain the Italian terms "Dolce" and "Maestoso".', answer: 'Dolce = sweetly/gently; Maestoso = majestically/with royal grandeur.', explanation: 'Mood words shaping vocal/instrumental tone.' },
    ],
  },
  {
    id: 'sss-music-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-music',
    term: 'Second Term',
    order: 14,
    title: 'Musical Forms (Binary, Ternary, Rondo)',
    summary: 'Architectural Design in Sound: Motif & Phrase, Binary (AB / Rounded AB), Ternary (ABA), Rondo (ABACA), Theme & Variations, Strophic Song Form, and Call-and-Response.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Just as architects avoid stacking random bricks without walls, doorways, and roofs, composers arrange musical themes using balanced blueprints called Musical Form! From 2-part Binary dances and symmetrical ABA Ternary pieces to joyful Rondo refrains and African Call-and-Response, Form gives sound unforgettable shape.',
    definitions: [
      { term: 'Musical Form', meaning: 'Overall structural plan governing repetition, contrast, and return of musical sections across an entire composition (labelled A, B, C...).' },
      { term: 'Binary Form (AB)', meaning: 'Two-part structure with complementary sections A (modulating/ending away on V) and B (returning cleanly home to I)—normally each section repeats: ||: A :||: B :||.' },
      { term: 'Ternary Form (ABA)', meaning: 'Three-part symmetrical sandwich: opening statement A (complete closed key!), contrasting middle episode B (new key/mood), and satisfying return of A!' },
      { term: 'Rondo Form (ABACA or ABACABA)', meaning: 'Lively structure featuring a cheerful recurring main Refrain (A) alternating playfully with contrasting Episodes (B, C).' },
      { term: 'Call-and-Response / Strophic Form', meaning: 'STROPHIC: identical music repeated per stanza across verses (hymns!); CALL-AND-RESPONSE: African soloist improvises calls answered steadily by chorus refrain!' },
    ],
    formulas: [
      { label: 'Spotting Binary (AB) vs Ternary (ABA) Instantly', expression: 'BINARY (AB): Section A ends OPEN on Dominant V -> B completes it!   |   TERNARY (ABA): Section A ends CLOSED on Tonic I -> Contrast B -> Return A!', notes: 'Wait: NEVER guess ABA just because 3 repeats appear—check if Section A stands harmonically complete on its own!' },
      { label: 'Popular Afro-Pop Song Blueprint', expression: 'Intro ─▶ Verse 1 (A) ─▶ Chorus (B) ─▶ Verse 2 (A) ─▶ Chorus (B) ─▶ Bridge (C) ─▶ Double Chorus (BB) ─▶ Outro', notes: 'Verse-Chorus-Bridge evolves cleanly from Strophic, Ternary, and Rondo storytelling!' },
    ],
    sections: [
      {
        heading: 'How Repetition & Contrast Hook Listeners',
        paragraphs: [
          'Human brains crave two opposing pleasures: Familiarity (remembering a catchy A hook) and Freshness (avoiding boredom via contrasting B!). Binary Form (AB) dominates Baroque harpsichord minuets and gigues—notice how A opens in Tonic I, journeys into Dominant V, then B picks up A’s rhythm upside-down or sequentially to glide back home to I.',
          'Ternary Form (ABA) separates cleanly into three independent rooms: joyful A ends solidly on Perfect Cadence; contrasting lyrical B explores relative minor; then Da Capo returns A triumphantly!',
        ],
      },
      {
        heading: 'Rondo, Theme & Variations, & African Forms',
        paragraphs: [
          'Rondo (ABACA or ABACABA) drives cheerful concert finales—listeners delight every time the breezy A refrain pops back after mysterious B or stormy C episodes! Theme & Variations (A – A1 – A2 – A3...) keeps harmonic bones intact while dressing the melody in faster arpeggios, minor-key gloom, or march rhythms. Meanwhile, indigenous Nigerian choral heritage centres on Call-and-Response (Leader/Cantor calls fresh verse -> Community Chorus locks steady refrain groove!).',
        ],
      },
    ],
    typesList: [
      { name: 'Binary (AB) & Rounded Binary', description: 'Two linked sections; Rounded Binary brings opening A bar back near end of B.', example: 'Baroque dances (Allemande, Sarabande, Bach Minuet).' },
      { name: 'Ternary (ABA) & Strophic (AAA)', description: 'Symmetrical ABA sandwich vs Verse-by-Verse Hymn repeat (AAA).', example: '"Amazing Grace" (Strophic) vs Classical Da Capo Aria (ABA).' },
      { name: 'Rondo (ABACA) & Variations (A A1 A2)', description: 'Returning main theme alternating episodes vs dressed-up theme variants.', example: 'Mozart/Beethoven final movements; African choral Call-and-Response.' },
    ],
    characteristics: [
      'Letter labels (A, B, C) denote contrasting thematic ideas and keys—NOT mere bar counts.',
      'Section A in true Ternary (ABA) stands complete with a Perfect Cadence in Tonic I before B starts.',
      'Strophic hymns keep exact melody while changing poetic lyrics each verse.',
      'Call-and-Response lets lead cantors improvise topical praise while audiences lock into steady choral harmony.',
    ],
    advantages: [
      'Clear musical forms help performers memorize 10-minute concert pieces smoothly by blocks.',
      'Balanced contrast stops audience fatigue during extended symphonies or choral festivals.',
      'Understanding Verse-Chorus-Bridge accelerates modern songwriting immediately.',
    ],
    disadvantages: [
      'Rigid repetition in Strophic hymns can drag if tempo lacks dynamic verse contrast.',
      'Students confuse Rounded Binary (||: A :||: B + half-A :||) with full Ternary (ABA).',
      'Overlong unvaried B episodes make listeners forget the opening Rondo theme.',
    ],
    table: {
      title: 'Structural Blueprints of Standard Musical Forms',
      headers: ['Form Name', 'Letter Pattern', 'Key Feature / Cadence Clue', 'Common Example'],
      rows: [
        ['Strophic', 'A – A – A...', 'Same music repeated for each text stanza', 'Church hymns, national anthems'],
        ['Binary', 'A – B (often ||:A:||:B:||)', 'A ends incomplete/modulated; B resolves home', 'Baroque suites, "Twinkle" early variants'],
        ['Ternary', 'A – B – A', 'A ends closed on Tonic; B contrasts; A returns', 'Da Capo Arias, Minuet & Trio'],
        ['Rondo', 'A – B – A – C – A', 'Lively A Refrain recurs between B, C episodes', 'Classical concerto finales'],
        ['Theme & Variations', 'A – A1 – A2 – A3', 'One theme transformed via rhythm/key/ornaments', 'Mozart "Ah vous dirai-je, Maman"'],
      ],
    },
    diagram: {
      title: 'Ternary (ABA) vs Rondo (ABACA) Comparison',
      ascii:
        ' TERNARY:   [ A (Home) ] ──── [ B (Contrast) ] ──── [ A (Return Home) ]\n' +
        '\n' +
        ' RONDO:     [ A ] ── [ B ] ── [ A ] ── [ C ] ── [ A ]  (Refrain pops back repeatedly!)',
      description: 'Ternary returns to A once after a middle contrast; Rondo brings A back between multiple fresh episodes.',
    },
    workedExamples: [
      {
        problem: 'Listen to/read a 24-bar piano piece: Bars 1–8 in F Major end strongly V -> I on F; Bars 9–16 shift to D Minor with flowing triplet melody; Bars 17–24 mark "D.C. al Fine" repeating Bars 1–8 cleanly. Identify its exact Musical Form!',
        steps: [
          '1. Bars 1–8 (Section A) stand harmonically complete ending V -> I in Tonic F Major.',
          '2. Bars 9–16 (Section B) introduce contrasting minor key and fresh triplet texture.',
          '3. D.C. al Fine returns Section A completely at the end -> A – B – A = TERNARY FORM!',
        ],
        answer: 'Ternary Form (ABA).',
      },
      {
        problem: 'Distinguish between Strophic Form and Theme & Variations when hearing a 4-minute song.',
        steps: [
          '1. Strophic repeats the EXACT same melody & accompaniment identically every verse (only words change!).',
          '2. Theme & Variations modifies rhythm, speed, harmony (major->minor), or instruments on each successive pass while keeping recognizable theme DNA.',
        ],
        answer: 'Strophic repeats music unaltered for new verses; Theme & Variations transforms musical elements each repetition.',
      },
    ],
    keyPoints: [
      'Form organizes repetition and contrast cleanly using letters A, B, C.',
      'Binary (AB) divides into two complementary parts; Ternary (ABA) encloses a contrasting B between complete A sections.',
      'Rondo (ABACA) alternates a catchy returning Refrain (A) between contrasting episodes.',
      'Strophic repeats identical music across poetic verses; Theme & Variations decorates one base theme creatively.',
      'Call-and-Response anchors traditional African solo-chorus storytelling.',
    ],
    topicSummary:
      'Musical Form creates memorable structure through balance between familiarity and contrast—expressed via Strophic (AAA), Binary (AB), Ternary (ABA), Rondo (ABACA), Theme & Variations, and African Call-and-Response architectures.',
    practiceQuestions: [
      { question: 'Write the exact letter diagrams for Binary, Ternary, and 5-part Rondo forms.', answer: 'Binary: A–B; Ternary: A–B–A; 5-part Rondo: A–B–A–C–A.', explanation: 'Standard structural notation.' },
      { question: 'How can you tell true Ternary Form (ABA) apart from Binary Form (AB) harmonically?', answer: 'In Ternary Form, Section A ends cleanly closed on Tonic (I), whereas Binary Section A normally ends open in Dominant (V) or relative major.', explanation: 'Ternary A can stand alone; Binary A begs for B to resolve it.' },
      { question: 'What is "Strophic Form", and give one common setting where you hear it weekly?', answer: 'Repeating the exact same musical melody and chord sequence for every stanza of lyrics—heard in almost all church hymns and national anthems.', explanation: 'Easy for large congregations to sing together.' },
      { question: 'Explain African "Call-and-Response" form.', answer: 'A lead cantor sings improvised or varied solo lines while a choir/community answers with a steady recurring rhythmic refrain.', explanation: 'Unites individual creativity with collective participation.' },
      { question: 'In Theme & Variations (A – A1 – A2 – A3), name two musical elements a composer might alter in Variation A2.', answer: 'Change the mode (Major -> Minor), double the note speed (quavers -> semiquavers), or switch instrument timbre/time signature.', explanation: 'Keeps underlying harmonic outline recognizable.' },
      { question: 'In modern pop/gospel structure (Verse – Chorus – Verse – Chorus – Bridge – Chorus), which section acts most like a Rondo’s Refrain?', answer: 'The Chorus (recurring upbeat thematic hook returning cleanly between contrasting verses and bridge).', explanation: 'Hooks listeners immediately.' },
    ],
  },
  {
    id: 'sss-music-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-music',
    term: 'Second Term',
    order: 15,
    title: 'Nigerian Traditional Instruments',
    summary: 'Hornbostel-Sachs Four Classes Applied Across Nigeria: Idiophones (Ekwe, Udu, Agogo, Sekere), Membranophones (Dundun, Bata, Igba), Chordophones (Goje, Kora, Molo), Aerophones (Kakaki, Algaita, Oja, Opi).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Long before European brass horns docked along Atlantic ports, Nigerian societies engineered breathtaking acoustic orchestras—from royal brass Kakaki trumpets echoing across northern palaces and hollowed clay Udu jugs humming deep bass in Igboland, to Yoruba hourglass talking drums speaking actual tonal syllables across miles!',
    definitions: [
      { term: 'Idiophones ("Self-Sounders")', meaning: 'Instruments whose entire solid body vibrates directly without stretched strings or skins—struck, shaken, or plucked (e.g., Agogo, Sekere, Ekwe, Udu, Thumb-piano Mbira/Ubo-Aka).' },
      { term: 'Membranophones ("Skin Drums")', meaning: 'Instruments producing sound via stretched animal skin/membrane (e.g., Yoruba Dundun talking drum, Bata, Hausa Kalangu, Igbo Igba, Edo Ema).' },
      { term: 'Chordophones ("String Vibrators")', meaning: 'Instruments sounded by plucking or bowing taut strings stretched over a resonator (e.g., Hausa 1-string bowed Goje, Molo lute, Gurmi, West African 21-string Kora).' },
      { term: 'Aerophones ("Air Columns")', meaning: 'Wind instruments sounded by vibrating an enclosed column of air via blowing/reeds (e.g., long brass Kakaki, Oja notched flute, Algaita double-reed oboe, Opi horn).' },
      { term: 'Dundun / Kalangu Talking Drum', meaning: 'Hourglass double-headed tension drum squeezed under the arm to tighten leather cords instantly—reproducing the exact High-Mid-Low tonal contours of Yoruba and Hausa speech!' },
    ],
    formulas: [
      { label: 'Hornbostel-Sachs Classification Check', expression: 'What Vibrates First?  Body = IDIOPHONE | Skin = MEMBRANOPHONE | String = CHORDOPHONE | Air = AEROPHONE!', notes: 'Always identify the PRIMARY vibrating part—e.g., a wooden Agogo gong bell = Idiophone (body vibrates!), NOT a drum!' },
      { label: 'Regional Nigerian Signature Anchors', expression: 'North: Kakaki, Algaita, Goje, Kalangu  |  West: Dundun, Bata, Sekere, Agogo  |  East/South: Ekwe, Ogene, Udu, Oja, Ikpese', notes: 'WAEC always tests pairing each instrument accurately to both its Class and Ethnic Region!' },
    ],
    sections: [
      {
        heading: 'Idiophones & Membranophones Across Nigeria',
        paragraphs: [
          'Idiophones form Nigeria’s rhythm engine: Igbo wooden slit-drum EKWE summons townsfolk and signals wrestling feats; twin iron gong OGENE / AGOGO keeps rock-steady timeline cycles; beaded gourd SEKERE adds crisp rustling texture; fired clay pot UDU generates warm booming sub-bass when palm-slapped over its side hole; and thumb-piano UBO-AKA (Sanza) sparkles gentle plucked melodies.',
          'Among Membranophones, the iconic hourglass DUNDUN (led by Iya-Ilu "Mother Drum") squeezes side leather laces to glide smoothly between Yoruba’s three tones (Do-Re-Mi), reciting royal proverbs verbatim! Conical BATA accompanies Shango worship with fierce slap syncopation, while Igbo IGBA powers masquerade dances.',
        ],
      },
      {
        heading: 'Chordophones & Aerophones in Royal & Folk Ensembles',
        paragraphs: [
          'In northern savannah courts, single-string bowed GOJE (horsehair string + calabash covered in lizard skin) and plucked MOLO/GURMI lutes weave swirling praise melodies behind griots. Aerophones soar above parades: the towering 2.5–3 metre brass KAKAKI trumpet blasts regal fanfare ahead of Emirs during Durbar; double-reed wooden ALGAITA pierces festivities like an energetic oboe; and nimble wooden OJA flute guides masquerades and chiefs with crisp pitch signals across Igbo villages.',
        ],
      },
    ],
    typesList: [
      { name: 'Idiophones (Struck / Shaken / Plucked)', description: 'Ekwe (slit wood), Ogene/Agogo (metal bell), Sekere (beaded gourd), Udu (clay pot), Ubo-Aka.', example: 'Udu clay pot acts simultaneously as vessel aerophone/idiophone when slapped!' },
      { name: 'Membranophones (Single/Double Head)', description: 'Dundun, Kalangu, Bata, Sakara, Igba, Ogwe.', example: 'Squeezing Dundun tension strings raises drum pitch smoothly mid-beat.' },
      { name: 'Chordophones & Aerophones', description: 'Strings: Goje, Molo, Garaya. Winds: Kakaki, Algaita, Oja, Opi, Tioko.', example: 'Oja wooden flute echoes tonal speech phrases during Atilogwu dances.' },
    ],
    characteristics: [
      'Because Nigerian languages (Yoruba, Igbo, Hausa) are tonal, talking drums (Dundun, Kalangu) and Oja flutes literally "speak" recognizable proverbs!',
      'Iron gongs (Agogo/Ogene) carry dense asymmetric timelines anchoring multi-drum polyrhythms.',
      'Indigenous materials come cleanly from local forests and farms: gourds, calabash, clay, brass, hardwood, and goat/antelope skins.',
      'Instruments often hold sacred royal or masquerade protocols rather than serving purely casual background pop.',
    ],
    advantages: [
      'Rich organic timbres unite entire festival crowds without needing wall electrical power.',
      'Craft guilds preserve exquisite indigenous woodworking, pottery, and blacksmithing skills.',
      'Tonal drum communication bridges vast rural valleys swiftly across ancestral towns.',
    ],
    disadvantages: [
      'Humidity softens skin drums unless warmed lightly before outdoor concerts.',
      'Termites, cracked gourds, and urban deforestation threaten heirloom tonewoods.',
      'Younger urban youths often neglect learning traditional Kakaki or Goje unless school ensembles include them.',
    ],
    table: {
      title: 'Classification Matrix of Major Nigerian Traditional Instruments',
      headers: ['Instrument', 'Class', 'Culture / Region', 'Construction & Playing Style'],
      rows: [
        ['Ekwe', 'Idiophone', 'Igbo (SE)', 'Hollowed wooden log with narrow slit struck by wooden mallets'],
        ['Ogene / Agogo', 'Idiophone', 'Igbo / Yoruba', 'Conical forged iron bell(s) struck with metal/wood stick'],
        ['Sekere', 'Idiophone', 'Yoruba (SW)', 'Dried bottle-gourd wrapped in netted cowries/beads, shaken/slapped'],
        ['Udu', 'Idiophone', 'Igbo (SE)', 'Clay water-pot with extra side resonance hole slapped by open palms'],
        ['Dundun / Kalangu', 'Membranophone', 'Yoruba / Hausa', 'Hourglass double-skin wood shell squeezed under arm with tension cords'],
        ['Goje', 'Chordophone', 'Hausa / Fulani (N)', '1-string calabash fiddle bowed with horsehair bow'],
        ['Kakaki / Algaita', 'Aerophone', 'Hausa / Kanuri (N)', '3 m royal brass trumpet / conical double-reed wooden oboe'],
        ['Oja', 'Aerophone', 'Igbo (SE)', 'Small carved wooden flute with side fingerholes & notched lip rest'],
      ],
    },
    diagram: {
      title: 'How the Dundun Talking Drum Bends Pitch',
      ascii:
        '  ARM RELAXED -> Loose Tension Strings -> LOW Tone ("Dò")\n' +
        '  ARM SQUEEZED TIGHT -> Stretched Drumhead -> HIGH Tone ("Mí")!\n' +
        '         [Head] ===/\\/\\/\\/\\/\\/=== [Head]\n' +
        '                  (Curved Wooden Hourglass Body)',
      description: 'By modulating arm pressure synchronously with curved stick strikes, drummers sing tonal poetry.',
    },
    workedExamples: [
      {
        problem: 'Classify each Nigerian instrument into Idiophone, Membranophone, Chordophone, or Aerophone, and name its cultural home: (a) Kakaki; (b) Ogene; (c) Goje; (d) Bata.',
        steps: [
          '(a) Kakaki = long brass blown trumpet -> AEROPHONE (Northern Nigerian royal Emirates).',
          '(b) Ogene = struck iron gong bell (no skin!) -> IDIOPHONE (Igbo South-East).',
          '(c) Goje = 1-string bowed fiddle -> CHORDOPHONE (Hausa/Northern Nigeria).',
          '(d) Bata = conical two-headed skin drum -> MEMBRANOPHONE (Yoruba South-West).',
        ],
        answer: '(a) Aerophone/North; (b) Idiophone/Igbo; (c) Chordophone/North; (d) Membranophone/Yoruba.',
      },
      {
        problem: 'Why is an Udu clay pot classified technically as an Idiophone despite producing a deep drum-like thump?',
        steps: [
          '1. An Udu has NO stretched animal membrane glued over its rim!',
          '2. Sound comes from striking the fired terracotta clay body and trapping/releasing resonant air directly through its side aperture.',
        ],
        answer: 'No stretched skin membrane exists—its rigid clay wall vibrates directly, qualifying it primarily as an Idiophone.',
      },
    ],
    keyPoints: [
      'Hornbostel-Sachs divides ALL instruments by vibrating medium: Idiophone (body), Membranophone (skin), Chordophone (string), Aerophone (air).',
      'Ekwe, Ogene/Agogo, Sekere, Udu, and Ubo-Aka are classic Nigerian Idiophones.',
      'Hourglass Dundun and Kalangu squeeze tension cords to mimic spoken High-Mid-Low word tones.',
      'Goje (1-string bowed fiddle) and Molo anchor Northern Chordophone praise music.',
      'Kakaki brass trumpet, Algaita reed oboe, and Igbo Oja flute showcase vibrant Nigerian Aerophones.',
    ],
    topicSummary:
      'Nigeria’s traditional musical instrument heritage spans every Hornbostel-Sachs family—struck/shaken Idiophones (Ekwe, Agogo, Sekere, Udu), speech-bending Membranophones (Dundun, Bata, Igba), bowed/plucked Chordophones (Goje, Molo), and ceremonial Aerophones (Kakaki, Algaita, Oja).',
    practiceQuestions: [
      { question: 'Name the four standard Hornbostel-Sachs classifications and give ONE Nigerian instrument in each.', answer: 'Idiophone (Ekwe/Agogo), Membranophone (Dundun/Igba), Chordophone (Goje/Molo), Aerophone (Kakaki/Oja).', explanation: 'Categorized strictly by primary vibrating source.' },
      { question: 'How does a drummer change pitch mid-phrase on a Yoruba Dundun or Hausa Kalangu talking drum?', answer: 'By squeezing or relaxing the arm against vertical leather tension cords connecting both drumheads.', explanation: 'Tighter skin yields higher pitch.' },
      { question: 'Which Nigerian instrument is a forged iron bell used to keep ensemble timelines (Igbo / Yoruba names)?', answer: 'Ogene (Igbo) / Agogo (Yoruba).', explanation: 'Cuts cleanly above deep drums.' },
      { question: 'Describe the Northern Nigerian "Kakaki" and state when it is customarily blown.', answer: 'A slender 2.5–3 metre collapsible brass royal trumpet blown at Emirate palace gates and Sallah Durbar cavalcades.', explanation: 'Iconic northern Aerophone symbol of royalty.' },
      { question: 'Why is the Hausa Goje grouped as a Chordophone rather than an Idiophone?', answer: 'Sound originates from bowing a stretched horsehair string across a bridge—even though its body uses calabash/skin as resonator.', explanation: 'Primary vibrator is the string!' },
      { question: 'Identify the carved wooden Igbo flute used to urge masqueraders and wrestlers forward.', answer: 'Oja (notched wooden Aerophone).', explanation: 'Speaks proverbial tonal encouragement rapidly.' },
    ],
  },
  {
    id: 'sss-music-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-music',
    term: 'Second Term',
    order: 16,
    title: 'Nigerian Folk & Popular Genres',
    summary: 'Characteristics of Traditional Folk Music vs Neo-Traditional Highlife, Juju, Fuji, Apala, Afrobeat (Fela Kuti!), Nigerian Art Music, and Global Afrobeats.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Nigeria is a global musical superpower! How did sacred village folk rhythms and palm-wine acoustic guitars blend with brass horns, talking drums, and studio basslines to conquer festivals from Lagos to London? Tracing Folk, Highlife, Juju, Fuji, Afrobeat, Art Music, and modern Afrobeats maps our nation’s sonic soul.',
    definitions: [
      { term: 'Folk Music', meaning: 'Traditional community-owned vocal and instrumental music passed orally across generations for weddings, farming work-songs, lullabies, wrestling, and festivals.' },
      { term: 'Highlife', meaning: 'Pioneering West African urban popular fusion mixing Akan/Nigerian syncopated guitar picking and brass horns with jazzy 4/4 danceable grooves (E.T. Mensah, Bobby Benson, Osita Osadebe, Victor Olaiya).' },
      { term: 'Juju & Fuji', meaning: 'South-West Yoruba genres: JUJU weaves gentle steel/electric guitars, trap-drums & talking drums (I.K. Dairo, Ebenezer Obey, King Sunny Ade); FUJI grew from Ramadan Were wake-up chants using pure energetic percussion without guitars (Sikiru Ayinde Barrister, KWAM 1)!' },
      { term: 'Afrobeat (1970s) vs Afrobeats (2000s+)', meaning: 'AFROBEAT (singular, Fela Anikulapo Kuti) = fiery live political-protest jazz-funk-Yoruba polyrhythm big bands; AFROBEATS (plural) = contemporary studio-produced pop fusion (2Baba, Wizkid, Burna Boy, Davido, Tiwa Savage, Asake).' },
      { term: 'Nigerian Art (Classical) Music', meaning: 'Written score-notated choral, piano, and orchestral works merging Western harmony with indigenous Nigerian scales/languages (T.K.E. Phillips, Fela Sowande, Ayo Bankole, Lazarus Ekwueme).' },
    ],
    formulas: [
      { label: 'Core DNA of Traditional African Music', expression: 'Polyrhythm (Cross-Beats) + Call-and-Response + Tonal Ostinato + Social/Functional Context', notes: 'Wait: Traditional music NEVER separates performer from audience—everyone claps, dances, or responds!' },
      { label: 'Evolution of Nigerian Pop', expression: 'Folk & Palm-Wine ─▶ Highlife Brass (1950s) ─▶ Juju / Fuji / Afrobeat (1970s) ─▶ Global Afrobeats (Today)', notes: 'Notice how Fuji evolved out of Were Islamic vocal traditions while Juju embraced pedal steel guitar!' },
    ],
    sections: [
      {
        heading: 'Traditional Folk Roots & Sacred Polyphony',
        paragraphs: [
          'Traditional Nigerian folk music serves concrete human moments: cradle lullabies, pounding-yam work chants unifying rhythmic labour, moonlight storytelling songs, and masquerade initiations. Acoustically, it thrives on Polyrhythm (layering 3-beat patterns smoothly atop 2-beat footsteps), pentatonic/hexatonic scales matching tonal speech, rhythmic ostinato timelines (Agogo/Ogene), and spontaneous audience participation.',
        ],
      },
      {
        heading: 'Urban Pop Evolution & Nigerian Art Masters',
        paragraphs: [
          'After 1945, Highlife swept dancehalls led by Bobby Benson, Victor Olaiya, Rex Lawson, and Chief Osita Osadebe ("Osondi Owendi"). I.K. Dairo modernized Juju using accordion and talking drum before King Sunny Ade added pedal steel guitar and Ebenezer Obey championed Miliki philosophy! Sikiru Ayinde Barrister forged Fuji out of Ramadan Were drumming, adding sakara and gangan drums.',
          'Meanwhile, Fela Anikulapo Kuti electrified global music with Afrobeat ("Zombie", "Water No Get Enemy"), blending James Brown funk, jazz horns, Tony Allen’s polyrhythmic drums, and Pidgin political satire! Alongside pop legends, T.K.E. Phillips, Fela Sowande ("African Suite"), Ayo Bankole, and Laz Ekwueme elevated Nigerian folk tunes onto international symphony stages.',
        ],
      },
    ],
    typesList: [
      { name: 'Traditional Folk Music', description: 'Oral-tradition functional music (work, birth, title, harvest, moonlight games).', example: 'Tiv Swange songs, Igbo Egwu Ogene, Yoruba Aro storytelling.' },
      { name: 'Neo-Traditional Urban (Highlife, Juju, Fuji, Apala)', description: 'Regional acoustic-percussion & guitar grooves for celebrations.', example: 'Haruna Ishola (Apala), King Sunny Ade (Juju), Osadebe (Eastern Highlife).' },
      { name: 'Afrobeat, Afrobeats & Art Music', description: 'Political horn big-bands, global chart-topping pop, and written concert works.', example: 'Fela Kuti (Afrobeat), Fela Sowande (Art), Wizkid/Burna Boy/Tems (Afrobeats).' },
    ],
    characteristics: [
      'Traditional folk songs pass down anonymously by ear rather than signed single sheet scores.',
      'Highlife shines on sparkling two-finger guitar lines and crisp brass horn stabs.',
      'Fuji historically excludes chordal guitars/keyboards (or uses minimal modern keys) focusing on explosive vocal chants + dense percussion.',
      'Fela Kuti’s Afrobeat features extended 12–15 minute hypnotic grooves, Pidgin protest lyrics, and Tony Allen drumbeats.',
    ],
    advantages: [
      'Global Afrobeats earns billions in foreign streaming royalties and cultural soft power for Nigeria.',
      'Highlife, Juju, and Fuji sustain vibrant live band ecosystems across weddings and festivals.',
      'Art composers preserve folk melodies permanently in world orchestral repertoire.',
    ],
    disadvantages: [
      'Unregulated digital piracy historically robbed folk and Highlife pioneers of royalties.',
      'Over-reliance on laptop programmed beats risks eroding live horn and talking-drum training among youths.',
      'Explicit lyric trends sometimes clash with conservative community celebration values.',
    ],
    table: {
      title: 'Signature Nigerian Music Genres & Founding Pioneers',
      headers: ['Genre', 'Core Instruments', 'Pioneers / Icons'],
      rows: [
        ['Highlife', 'Guitar, brass horns (trumpet/sax), congas, claves', 'Bobby Benson, Victor Olaiya, Rex Lawson, Osita Osadebe'],
        ['Juju', 'Guitars, pedal steel, talking drum (gangan), sekere', 'Tunde King, I.K. Dairo, Ebenezer Obey, King Sunny Ade'],
        ['Fuji', 'Sakara, gangan, bata, bells, dynamic Yoruba chorus', 'Sikiru Ayinde Barrister, Ayinla Kollington, KWAM 1'],
        ['Afrobeat (70s)', 'Brass horn section, tenor sax, Tony Allen kit, bass, shekere', 'Fela Anikulapo Kuti, Tony Allen, Lagbaja'],
        ['Art / Classical', 'SATB choir, piano, pipe organ, symphony strings', 'T.K.E. Phillips, Fela Sowande, Ayo Bankole, Laz Ekwueme'],
        ['Modern Afrobeats', 'Synthesizers, log-drum/808s, Pidgin/local pop hooks', '2Baba, D’banj, Wizkid, Davido, Burna Boy, Tiwa Savage, Asake'],
      ],
    },
    diagram: {
      title: 'Polyrhythmic Timeline Layering (2-Against-3 Cross-Pulse)',
      ascii:
        ' BELL (Agogo 12/8):   X . . X . X . X . . X .   (Asymmetric Guide!)\n' +
        ' FEET (Step Pulse):   X . . X . . X . . X . .   (4 Steady Steps)\n' +
        ' DRUM (Cross-3):      X . X . X . X . X . X .   (6 Interlocking Hits!)',
      description: 'African ensembles interlock unequal patterns gently around one shared timeline bell without crashing.',
    },
    workedExamples: [
      {
        problem: 'Distinguish cleanly between Fela Kuti’s 1970s AFROBEAT (singular) and modern AFROBEATS (plural) across THREE features.',
        steps: [
          '1. Instrumentation: Afrobeat relies on 15-piece live funk-jazz brass horns, bass, & live percussion; Afrobeats primarily blends sleek digital DAW production, 808/log drums, & pop melodies.',
          '2. Song Length & Structure: Afrobeat stretches 10–15 minute hypnotic instrumental build-ups; Afrobeats packs punchy 2.5–3.5 minute radio hooks.',
          '3. Lyrical Theme: Afrobeat emphasizes fearless Pidgin socio-political anti-corruption protest; Afrobeats centres mainly on lifestyle, love, hustle, and dance.',
        ],
        answer: 'Live brass big-band protest epics (Afrobeat) vs sleek 3-minute digital radio-pop fusions (Afrobeats).',
      },
      {
        problem: 'Which legendary Nigerian musicologist is celebrated as the "Father of Nigerian Art Music" alongside pioneer organist-choirmaster T.K.E. Phillips?',
        steps: [
          '1. T.K.E. Phillips trained early Lagos Anglican cathedral organists and pioneered Yoruba sacred composition.',
          '2. His brilliant student Fela Sowande composed the world-famous orchestral "African Suite" (1955) based on Nigerian melodies!',
        ],
        answer: 'T.K.E. Phillips (mentor) and Fela Sowande ("African Suite" composer).',
      },
    ],
    keyPoints: [
      'Traditional Nigerian folk music relies on Call-and-Response, Polyrhythm, tonal speech alignment, and communal function.',
      'Highlife fuses jazzy brass and fingerstyle guitar; Juju adds pedal steel and talking drums; Fuji descends from Were percussion chants.',
      'Fela Kuti pioneered live political-funk Afrobeat (singular), distinct from today’s chart-topping pop Afrobeats (plural).',
      'Fela Sowande, T.K.E. Phillips, Ayo Bankole, and Laz Ekwueme anchored written Nigerian Art Music.',
      'Cross-rhythmic bell timelines (Agogo/Ogene) hold interlocking village ensembles tightly synchronized.',
    ],
    topicSummary:
      'Nigeria’s musical brilliance flows continuously from oral Call-and-Response folk timelines into brass Highlife, Juju, Fuji, Fela Kuti’s Afrobeat, written Art compositions by Fela Sowande and Ayo Bankole, and global modern Afrobeats.',
    practiceQuestions: [
      { question: 'Name three core musical characteristics of traditional Nigerian folk music.', answer: 'Polyrhythm (cross-rhythms), Call-and-Response vocal form, and close alignment with tonal speech & social functions.', explanation: 'Distinguishes oral communal folk styles globally.' },
      { question: 'Who popularized Juju music internationally by adding the pedal steel guitar alongside talking drums?', answer: 'King Sunny Ade (alongside pioneers like I.K. Dairo and Ebenezer Obey).', explanation: 'Earned international Grammy nominations.' },
      { question: 'From which Ramadan community drumming tradition did Fuji music evolve, and who pioneered it?', answer: 'From "Were" early-morning Ramadan wake-up chants, pioneered commercially by Alhaji Sikiru Ayinde Barrister.', explanation: 'Remains guitar-free percussion-driven celebration music.' },
      { question: 'Give two clear differences between Afrobeat (Fela Kuti) and modern Afrobeats.', answer: 'Afrobeat features long live big-band brass grooves and sharp political protest lyrics; Afrobeats uses concise 3-minute digital pop production focused mostly on lifestyle and dance.', explanation: 'Crucial distinction in Nigerian music history.' },
      { question: 'Name the famous 1955 orchestral masterpiece written by Nigerian Art composer Fela Sowande.', answer: 'African Suite (for string orchestra).', explanation: 'Incorporates highlife and Yoruba folk themes cleanly.' },
      { question: 'Mention two Eastern Nigerian Highlife legends.', answer: 'Chief Stephen Osita Osadebe and Cardinal Rex Jim Lawson (also Oliver De Coque / Bright Chimezie).', explanation: 'Turned brass-guitar storytelling into timeless classics.' },
    ],
  },
];
