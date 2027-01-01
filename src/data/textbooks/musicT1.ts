import type { ExtraSubjectTopic } from '../../types';

export const MUSIC_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-music-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-music',
    term: 'First Term',
    order: 1,
    title: 'Staff Notation, Clefs & Time Signatures',
    summary: 'Overview of Musical Elements, The 5-Line Staff & Ledger Lines, Treble (G) vs Bass (F) Clefs, Grand Staff, Barlines, and Introductory Time Signatures.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Imagine trying to teach a brass band across Lagos, Enugu, and London to play the exact same national anthem simultaneously without ever hearing a voice recording! Staff Notation turns invisible sound waves into universal geometric coordinates—letting any trained musician read pitch vertically and rhythm horizontally on sight.',
    definitions: [
      { term: 'Staff (Stave)', meaning: 'Set of five parallel horizontal lines and four enclosed spaces counted strictly from bottom (1st line) to top (5th line) on which music notes sit.' },
      { term: 'Clef', meaning: 'Musical symbol placed at the far left of a staff that fixes one exact reference pitch—giving letter names (A–G) to every remaining line and space!' },
      { term: 'Treble (G) Clef', meaning: 'High-pitch clef whose inner curl wraps around Line 2, naming it G above middle C—used for flutes, violins, soprano/alto voices, and right-hand piano.' },
      { term: 'Bass (F) Clef', meaning: 'Low-pitch clef whose two dots straddle Line 4, naming it F below middle C—used for tuba, bass guitar, cello, and bass/tenor singing.' },
      { term: 'Time Signature', meaning: 'Stacked pair of numbers after the key signature specifying HOW MANY beats fill each bar (top number) and WHICH note value gets one beat (bottom number).' },
    ],
    formulas: [
      { label: 'Treble vs Bass Line & Space Mnemonics', expression: 'Treble Lines: E-G-B-D-F | Spaces: F-A-C-E   │   Bass Lines: G-B-D-F-A | Spaces: A-C-E-G', notes: 'Always read lines and spaces strictly from BOTTOM upward (1 -> 5)!' },
      { label: 'The Grand Staff Bridge', expression: 'Bass Staff (Low Notes) ──[ Middle C Ledger Line ]── Treble Staff (High Notes)', notes: 'One single short ledger line connects both 5-line staves cleanly into a 11-line Grand System.' },
    ],
    sections: [
      {
        heading: 'How Clefs & Ledger Lines Map Pitch',
        paragraphs: [
          'Without a clef, five horizontal lines mean nothing more than blank notebook paper. Drawing the Treble Clef locks Line 2 as G4; moving step-by-step upward through musical alphabet A-B-C-D-E-F-G (which cycles endlessly!) yields Space 2 = A, Line 3 = B, Space 3 = C, Line 4 = D, Space 4 = E, Line 5 = F.',
          'When melodies climb higher than Line 5 or dip below Line 1, temporary short horizontal Ledger Lines extend the staff seamlessly—most famously the single short line carrying Middle C4 right between Bass and Treble staves on piano scores.',
        ],
      },
      {
        heading: 'Barlines, Measures & Time Signatures',
        paragraphs: [
          'Vertical Barlines slice flowing music into equal time boxes called Bars (Measures), ending with a thin-thick Double Barline at the final note. A Time Signature like 4/4 ("Common Time") signals 4 quarter-note (crotchet) beats per bar; 3/4 signals gentle waltz triples; 2/4 powers crisp marches!',
        ],
      },
    ],
    typesList: [
      { name: 'Treble (G) Clef', description: 'Fixes Line 2 as G4 above Middle C.', example: 'Violin, Trumpet, Flute, Soprano vocal melodies.' },
      { name: 'Bass (F) Clef', description: 'Fixes Line 4 as F3 below Middle C.', example: 'Bass Guitar, Trombone, Bass choral parts, Left-hand Piano.' },
      { name: 'Alto / Tenor (C) Clefs', description: 'Movable C-clef pointing center notch directly at Middle C.', example: 'Viola music reads Alto Clef (Line 3 = Middle C).' },
    ],
    characteristics: [
      'Vertical height up the staff means higher pitch frequency; horizontal movement left-to-right marks elapsed time.',
      'Notes with tails/flags point stems UP on left/bottom lines and DOWN below Line 3 to stay tidy inside staff lines.',
      'Time signatures NEVER carry a fraction slash line—write 4 stacked cleanly directly over 4.',
      'Grand Staff connects Treble and Bass with a left vertical bracket/brace for keyboard and choir scores.',
    ],
    advantages: [
      'Preserves complex orchestral harmonies accurately for centuries without sound distortion.',
      'Allows total strangers speaking different mother tongues to perform together within minutes.',
      'Ledger lines expand range seamlessly without crowding 11 permanent lines onto every page.',
    ],
    disadvantages: [
      'Slow reading fluency takes disciplined daily sight-reading practice for beginners.',
      'Classical staff struggles to capture delicate microtonal vocal slides of traditional African talking drums.',
      'Learning two separate clef spellings (Treble vs Bass) initially confuses new pianists.',
    ],
    table: {
      title: 'Quick Reference: Treble & Bass Lines/Spaces (Bottom -> Top)',
      headers: ['Position', 'Treble (G Clef)', 'Bass (F Clef)'],
      rows: [
        ['Line 5 (Top)', 'F ("Fine")', 'A ("Always")'],
        ['Space 4', 'E', 'G'],
        ['Line 4', 'D ("Deserves")', 'F ("For") — F Clef dot anchor!'],
        ['Space 3', 'C', 'E'],
        ['Line 3', 'B ("Boy")', 'D ("Dogs")'],
        ['Space 2', 'A', 'C'],
        ['Line 2', 'G ("Good") — G Clef curl!', 'B ("Boys")'],
        ['Space 1', 'F', 'A'],
        ['Line 1 (Bottom)', 'E ("Every")', 'G ("Good")'],
      ],
    },
    diagram: {
      title: 'The Grand Staff & Middle C Bridge',
      ascii:
        ' TREBLE (F5..E4):  ─────────────────────────  (G4 on Line 2)\n' +
        '                          ──(O)──  MIDDLE C4  (Ledger Line!)\n' +
        ' BASS   (A3..G2):  ─────────────────────────  (F3 on Line 4)',
      description: 'Middle C sits symmetrically on one short ledger line between Bass and Treble staves.',
    },
    workedExamples: [
      {
        problem: 'Name the exact note letter on: (a) Treble Space 3; (b) Bass Line 2; (c) One ledger line directly BELOW the Treble Staff.',
        steps: [
          '(a) Treble Spaces bottom-up = F-A-C-E -> Space 3 is C (specifically C5)!',
          '(b) Bass Lines bottom-up = G-B-D-F-A -> Line 2 is B (B2)!',
          '(c) Moving step down from Treble Line 1 (E) -> space below is D -> first ledger line below is Middle C (C4)!',
        ],
        answer: '(a) C; (b) B; (c) Middle C.',
      },
      {
        problem: 'Decode the Time Signature 3/4 by explaining both its top number and bottom number.',
        steps: [
          'Top number (3) -> Each measure contains exactly 3 beats.',
          'Bottom number (4) -> A quarter note (crotchet, 1/4 of a semibreve) equals 1 full beat.',
        ],
        answer: '3 crotchet (quarter-note) beats per bar.',
      },
    ],
    keyPoints: [
      'A standard musical staff has 5 parallel horizontal lines and 4 spaces counted bottom to top.',
      'Treble Clef anchors G on Line 2 (E-G-B-D-F / F-A-C-E); Bass Clef anchors F on Line 4 (G-B-D-F-A / A-C-E-G).',
      'Ledger lines extend pitches briefly above or below the 5-line stave (notably Middle C).',
      'Barlines group beats evenly; a double barline terminates the composition.',
      'Time signatures state beats per bar (top) over the beat-unit value (bottom).',
    ],
    topicSummary:
      'Staff notation unifies musical communication globally using a 5-line stave anchored by Treble (G) or Bass (F) clefs, extended with ledger lines like Middle C, and pulsed rhythmically through barlines and time signatures.',
    practiceQuestions: [
      { question: 'From which direction are the 5 lines and 4 spaces of a musical staff counted?', answer: 'Strictly from the BOTTOM (1st line) upward to the TOP (5th line).', explanation: 'Higher position visually represents higher musical pitch.' },
      { question: 'Which specific staff line does the Treble Clef curl around?', answer: 'Line 2 (fixing it as G above Middle C).', explanation: 'Hence its official name: the G Clef.' },
      { question: 'Identify the pitch located on Space 4 of the Bass Staff.', answer: 'G (from bottom-up Bass spaces A-C-E-G).', explanation: 'Directly beneath Bass Line 5 (A).' },
      { question: 'What is the purpose of Ledger Lines?', answer: 'Short temporary lines added above or below the main 5-line staff to notate extremely high or low notes (like Middle C).', explanation: 'Prevents permanent 11-line clutter.' },
      { question: 'Explain what the numbers in a 2/4 Time Signature tell a performer.', answer: 'There are 2 beats in every bar, and each crotchet (quarter note) receives 1 beat.', explanation: 'Classic crisp march meter.' },
      { question: 'Where does Middle C sit on the Grand Staff?', answer: 'On one short ledger line centered symmetrically between the Treble and Bass staves.', explanation: 'Sits one step below Treble D and one step above Bass B.' },
    ],
  },
  {
    id: 'sss-music-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-music',
    term: 'First Term',
    order: 2,
    title: 'Sound, Pitch, Duration & Timbre',
    summary: 'Physics of Musical Sound vs Noise, Four Fundamental Sound Properties (Pitch/Frequency, Loudness/Amplitude, Duration, Timbre/Harmonics), and Acoustics.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Why does a wooden Yoruba talking drum sound thrillingly different from a shiny brass trumpet—even when both play the exact same note at the exact same volume? Music begins as vibrating physics: regular periodic vibrations produce clean musical tones, whereas irregular chaotic vibrations create harsh noise.',
    definitions: [
      { term: 'Musical Tone vs Noise', meaning: 'MUSICAL TONE results from regular, periodic vibrations with clear pitch; NOISE results from irregular, non-periodic chaotic vibrations (clattering pans).' },
      { term: 'Pitch', meaning: 'Perceived highness or lowness of a sound, determined physically by vibration FREQUENCY measured in Hertz (Hz, cycles/second).' },
      { term: 'Dynamics / Loudness', meaning: 'Intensity or volume of sound, governed by the AMPLITUDE (size) of the vibration wave—notated Italian style (p, mf, ff).' },
      { term: 'Duration', meaning: 'Length of time a musical tone or silence lasts—expressed via rhythmic note values and tempo.' },
      { term: 'Timbre (Tone Colour)', meaning: 'Unique acoustic fingerprint distinguishing two instruments playing the exact same pitch and loudness—shaped by overtones (harmonics) and material.' },
    ],
    formulas: [
      { label: 'Concert Standard Pitch (A4)', expression: 'f(A4) = 440 Hz   |   Octave Double: f(A5) = 880 Hz   |   Octave Half: f(A3) = 220 Hz', notes: 'Doubling any frequency raises pitch by exactly one pure Octave!' },
      { label: 'Four Pillars of Every Musical Sound', expression: 'Musical Sound = Pitch (Frequency) + Dynamics (Amplitude) + Duration (Time) + Timbre (Overtones)', notes: 'Missing control over any single dimension makes melodies sound flat or robotic.' },
    ],
    sections: [
      {
        heading: 'Pitch, Amplitude & Octave Laws',
        paragraphs: [
          'Tight, short, thin vibrating bodies (violin E-string, soprano vocal folds) vibrate rapidly at high Hertz frequencies, generating high pitches. Thick, slack, long strings (double bass E-string, tall djembe drum) oscillate slowly, creating deep bass tones.',
          'Crucially, plucking a guitar string harder widens its side-to-side Amplitude—making it LOUDER (forte) without altering its Pitch frequency!',
        ],
      },
      {
        heading: 'Timbre & Acoustic Overtones (Harmonics)',
        paragraphs: [
          'No real instrument vibrates only at one pure sine wave: alongside its main Fundamental frequency, a reed, horn, or plucked kora string simultaneously rings subtle integer-multiple Overtones (2f, 3f, 4f...) plus initial attack bite ("envelope"). This unique harmonic recipe gives brass bright edge, flute silky purity, and wooden xylophones warm woody punch!',
        ],
      },
    ],
    typesList: [
      { name: 'Frequency -> Pitch', description: 'Higher Hz = higher note; doubling Hz = +1 octave.', example: 'Middle A4 = 440 Hz; high A5 = 880 Hz.' },
      { name: 'Amplitude -> Dynamics', description: 'Bigger wave swing = louder decibels (f / ff).', example: 'Strumming harder increases loudness while pitch stays unchanged.' },
      { name: 'Harmonic Spectrum -> Timbre', description: 'Blend of fundamental + overtones + attack transient.', example: 'Trumpet playing C4 sounds brassy vs Piano C4 percussive hammer!' },
    ],
    characteristics: [
      'Regular periodic waves sound smooth and singable; erratic waves sound jarring noise.',
      'Frequency controls pitch; Amplitude independently controls volume.',
      'Shrinking vibrating string/air length by half raises pitch one full Octave.',
      'Timbre depends heavily on resonator shape, instrument material (brass vs wood), and excitation method (bow, blow, strike, pluck).',
    ],
    advantages: [
      'Understanding frequency ratios helps choir directors and luthiers tune strings accurately.',
      'Mixing varied instrument timbres ("orchestration") brings colour and emotional contrast to ensembles.',
      'Controlling dynamics shapes dramatic crescendos rather than flat monotonous playing.',
    ],
    disadvantages: [
      'Excessive amplified decibels (>85 dB prolonged) cause permanent cochlear hearing damage.',
      'Hot tropical humidity swells wooden drum skins, dropping tension and flattening pitch before stage sets.',
      'Uncontrolled room echo blurs fast rhythm passages inside bare concrete halls.',
    ],
    table: {
      title: 'Physical Cause vs Musical Perception',
      headers: ['Physical Wave Property', 'SI Unit / Driver', 'Musical Property', 'Example Change'],
      rows: [
        ['Frequency', 'Hertz (Hz)', 'Pitch (High vs Low)', 'Tightening guitar peg raises Hz & pitch'],
        ['Amplitude', 'Decibels (dB) / Displacement', 'Loudness (Dynamics)', 'Striking drum harder widens wave & raises f -> ff'],
        ['Time Elapsed', 'Seconds / Beats per Minute', 'Duration & Rhythm', 'Holding note 4 beats (semibreve) vs 1 beat'],
        ['Waveform / Harmonics', 'Overtone blend + Attack', 'Timbre (Tone Colour)', 'Clarinet vs Trumpet on exact same note G4'],
      ],
    },
    diagram: {
      title: 'Frequency (Pitch) vs Amplitude (Volume) Waves',
      ascii:
        ' HIGH PITCH, SOFT:   /\\/\\/\\/\\/\\/\\/\\/\\/\\   (Many fast tight waves, small height)\n' +
        ' LOW PITCH, LOUD:    /    \\    /    \\   (Few slow wide waves, tall height!)\n' +
        '                     \\____/    \\____/',
      description: 'Tight wave spacing creates high pitch; tall wave swing creates loud volume.',
    },
    workedExamples: [
      {
        problem: 'If a tuning fork vibrates at Concert A4 = 440 Hz, find the frequencies of: (a) A5 one octave higher, and (b) A3 one octave lower.',
        steps: [
          '(a) One octave higher DOUBLES frequency: 440 Hz × 2 = 880 Hz.',
          '(b) One octave lower HALVES frequency: 440 Hz ÷ 2 = 220 Hz.',
        ],
        answer: 'A5 = 880 Hz; A3 = 220 Hz.',
      },
      {
        problem: 'A violinist bows an open A string gently (piano), then presses harder without changing string length or finger position. Which TWO sound properties stay constant, and which ONE changes?',
        steps: [
          '1. Frequency/length unchanged -> PITCH stays A4 (440 Hz), and violin wood/string TIMBRE stays violin!',
          '2. Greater bowing energy widens vibration -> DYNAMICS (Loudness) shifts from p (soft) to f (loud).',
        ],
        answer: 'Pitch & Timbre remain constant; Dynamics (Loudness) increases.',
      },
    ],
    keyPoints: [
      'Musical tones arise from periodic regular vibrations; noise arises from irregular erratic vibrations.',
      'Pitch depends on Frequency (Hz); doubling frequency raises pitch by one Octave (A4 = 440 Hz).',
      'Loudness/Dynamics depends on wave Amplitude (size of vibration swing).',
      'Duration measures how long sound or rest lasts across beats.',
      'Timbre distinguishes a trumpet, flute, drum, or voice playing the same note via harmonics and attack.',
    ],
    topicSummary:
      'Every musical sound exhibits four controllable properties rooted in acoustics: Pitch (frequency in Hz), Loudness (wave amplitude), Duration (beat span), and Timbre (overtone colour differentiating instruments).',
    practiceQuestions: [
      { question: 'What distinguishes a Musical Tone from Noise in wave physics?', answer: 'A musical tone results from regular, periodic vibrations of definite pitch, whereas noise comes from irregular chaotic vibrations.', explanation: 'Periodic waves sustain steady pitch sensation.' },
      { question: 'Which physical wave feature determines Loudness, and which determines Pitch?', answer: 'Amplitude determines Loudness; Frequency (Hz) determines Pitch.', explanation: 'Amplitude controls wave energy; frequency controls cycles per second.' },
      { question: 'State the standard concert frequency of A4 above Middle C.', answer: '440 Hz.', explanation: 'Universal international orchestra tuning standard.' },
      { question: 'Define "Timbre" with an everyday example.', answer: 'The unique tone quality or colour separating two instruments playing identical pitch and loudness—like a saxophone vs an acoustic guitar both playing C4.', explanation: 'Caused by differing harmonic overtones.' },
      { question: 'What happens to string pitch if you halve its vibrating length with your finger while keeping tension constant?', answer: 'Frequency doubles and pitch rises by exactly one Octave.', explanation: 'Inverse length-frequency law of strings.' },
      { question: 'Explain how tropical heat or humidity affects skin drums (like djembe or bata) during outdoor gigs.', answer: 'Moisture slackens animal hide, lowering skin tension and dropping drum pitch until warmed lightly over heat.', explanation: 'Musicians tune drums shortly before going onstage.' },
    ],
  },
  {
    id: 'sss-music-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-music',
    term: 'First Term',
    order: 3,
    title: 'Staff Notation (Treble & Bass Clefs)',
    summary: 'Deep Mastery of Treble & Bass Pitch Naming, Ledger Lines Above/Below Both Staves, Enharmonic Accidentals (♯, ♭, ♮, 𝄪, 𝄫), Octave Numbering (C4), and Stem/Beam Rules.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Knowing "Every Good Boy Deserves Favour" gets you started—yet real score reading demands recognizing notes hovering two ledger lines above Treble F, plunging below Bass G, wearing sharp/flat accidentals properly, and writing crisp clean note stems that choir singers read effortlessly.',
    definitions: [
      { term: 'Accidentals (♯, ♭, ♮)', meaning: 'Symbols written directly BEFORE a notehead modifying pitch within that single bar only: SHARP (♯) raises 1 semitone; FLAT (♭) lowers 1 semitone; NATURAL (♮) cancels prior sharp/flat back to original white-key pitch.' },
      { term: 'Double Sharp (𝄪) & Double Flat (𝄫)', meaning: 'Advanced accidentals raising (𝄪 / x) or lowering (𝄫) a pitch by TWO semitones (one whole tone)—e.g., F𝄪 sounds identical to G!' },
      { term: 'Stem Direction Rule', meaning: 'Single notes sitting BELOW Line 3 point stems UP on their RIGHT side ("d"-look); notes ON or ABOVE Line 3 point stems DOWN on their LEFT side ("p"-look)!' },
      { term: 'Scientific Pitch Notation (C4)', meaning: 'Labels each octave cleanly: C4 = Middle C; Bass Line 1 = G2; Bass Line 4 = F3; Treble Line 2 = G4; Treble Space 4 = E5.' },
      { term: 'Octave Equivalency', meaning: 'Two notes sharing the same letter name separated by 12 semitones (e.g., C3, C4, C5) blending smoothly as the same harmonic family.' },
    ],
    formulas: [
      { label: 'Accidental Duration Scope Rule', expression: 'Key Signature = Whole Piece  |  In-Bar Accidental (♯/♭/♮) = Same Line/Space ONLY Until Next Barline!', notes: 'Once you cross a barline, in-bar accidentals reset automatically unless repeated or tied across!' },
      { label: 'Stem Neatness Rule', expression: 'Below Line 3 -> Stem UP Right (b/d)  |  Line 3 & Above -> Stem DOWN Left (p/q)  |  Length ≈ 1 Octave (3.5 spaces)', notes: 'Wrong-sided stems look amateur and slow down sight-reading!' },
    ],
    sections: [
      {
        heading: 'Reading Above & Below Both Staves via Ledger Lines',
        paragraphs: [
          'Counting alphabetically cleanly conquers any ledger line! Above Treble Top Line (F5): sitting right on top = G5; 1st ledger line = A5; perched above 1st line = B5; 2nd ledger line = C6. Below Treble Bottom Line (E4): hanging directly underneath = D4; 1st ledger line = C4 (Middle C).',
          'In Bass Clef, climbing above Top Line (A3): resting atop = B3; 1st ledger line = C4 (Middle C!). Below Bass Line 1 (G2): underneath = F2; 1st ledger line = E2. Notice how Bass Line 4 (F3) sits exactly a fifth below Middle C!',
        ],
      },
      {
        heading: 'Accidentals, Ties & Clean Notation Rules',
        paragraphs: [
          'Remember: an Accidental on the staff ALWAYS sits immediately TO THE LEFT of its notehead (never to the right—even though we SAY "F sharp"!). When a sharp/flat note is TIED across a barline to an identical note, the accidental carries through the tie—yet a THIRD note of the same letter inside the new bar reverts to normal unless re-marked.',
        ],
      },
    ],
    typesList: [
      { name: 'Sharp (♯) & Double Sharp (𝄪)', description: 'Raises pitch up by 1 semitone (♯) or 2 semitones (𝄪).', example: 'Raising F4 up 1 half-step produces F♯4.' },
      { name: 'Flat (♭) & Double Flat (𝄫)', description: 'Lowers pitch down by 1 semitone (♭) or 2 semitones (𝄫).', example: 'Lowering B3 down 1 half-step produces B♭3.' },
      { name: 'Natural (♮)', description: 'Cancels both key-signature sharps/flats and earlier in-bar accidentals.', example: 'Playing plain white-key B♮ inside a 1-flat key.' },
    ],
    characteristics: [
      'Accidentals appear to the LEFT of noteheads on the exact same line/space.',
      'In-bar accidentals affect ONLY that specific octave line/space inside that single measure.',
      'Noteheads sit cleanly oval-shaped between spaces or centered on lines—never oversized.',
      'Line 3 marks the pivot where stems flip neatly from upward-right to downward-left.',
    ],
    advantages: [
      'Scientific pitch tags (C4 vs C5) eliminate octave confusion among choir and physics classes.',
      'Consistent left-side accidentals and stem directions make music scannable at 140 BPM.',
      'Shared Middle C reference unifies keyboardists reading two clefs together.',
    ],
    disadvantages: [
      'Beginner choirs frequently forget whether a key-signature sharp still applies after an in-bar natural.',
      'Double sharps/flats look visually intimidating despite sounding like simple white piano keys.',
      'Switched Bass vs Treble clef sections inside piano pieces cause hilarious octave blunders if overlooked.',
    ],
    table: {
      title: 'Ledger Line Landmarks Above & Below Staves',
      headers: ['Clef', 'Ledger Position', 'Exact Note & Octave'],
      rows: [
        ['Treble', '2nd ledger line ABOVE staff', 'C6 (High C)'],
        ['Treble', '1st ledger line ABOVE staff', 'A5'],
        ['Treble', '1st ledger line BELOW staff', 'C4 (Middle C)'],
        ['Bass', '1st ledger line ABOVE staff', 'C4 (Middle C)'],
        ['Bass', '1st ledger line BELOW staff', 'E2 (Low Guitar E string)'],
      ],
    },
    diagram: {
      title: 'Correct Stem Placement Around Line 3 Pivot',
      ascii:
        ' Line 5 ───────│─────  (Line 3 & Above: Stem DOWN on LEFT)\n' +
        ' Line 4 ─────(O)─────\n' +
        ' Line 3 ───(O)───────\n' +
        ' Line 2 ─────│───(O)─  (Below Line 3: Stem UP on RIGHT)\n' +
        ' Line 1 ─────┴───────',
      description: 'Pointing stems inward keeps music compact inside the 5-line stave.',
    },
    workedExamples: [
      {
        problem: 'In a bar in 4/4 (key C major), beat 1 is F♯4, beat 2 is F4 (no accidental drawn), beat 3 is F5 (Line 5), and after the barline beat 1 of bar 2 is F4. State the exact pitch sounded on all 4 notes!',
        steps: [
          'Beat 1 (Bar 1): Marked F♯4 -> plays F♯4.',
          'Beat 2 (Bar 1): Same bar, same space F4 -> accidental carries cleanly -> STILL plays F♯4!',
          'Beat 3 (Bar 1): Line 5 is a DIFFERENT octave (F5) -> bar accidental on Space 1 does NOT jump octaves -> plays F♮5!',
          'Beat 1 (Bar 2): Crossed the barline -> resets automatically -> plays F♮4!',
        ],
        answer: 'F♯4, F♯4, F♮5, F♮4.',
      },
      {
        problem: 'Are stems drawn UP or DOWN for: (a) Treble Space 1 F4; (b) Bass Line 3 D3; (c) Treble Space 4 E5?',
        steps: [
          '(a) Space 1 lies BELOW Line 3 -> Stem UP on RIGHT side.',
          '(b) Line 3 IS the pivot -> Standard rule puts Line 3 stems DOWN on LEFT side.',
          '(c) Space 4 lies ABOVE Line 3 -> Stem DOWN on LEFT side.',
        ],
        answer: '(a) UP on right; (b) DOWN on left; (c) DOWN on left.',
      },
    ],
    keyPoints: [
      'Accidentals sit directly TO THE LEFT of noteheads and affect only that exact pitch until the next barline.',
      'Middle C (C4) sits on the 1st ledger line BELOW Treble AND the 1st ledger line ABOVE Bass.',
      'Notes below Line 3 point stems UP on the right; notes on/above Line 3 point stems DOWN on the left.',
      'Double Sharp (𝄪) raises 2 semitones; Double Flat (𝄫) lowers 2 semitones; Natural (♮) cancels both.',
      'Scientific notation tags octaves unambiguously (C4 = Middle C, A4 = 440 Hz).',
    ],
    topicSummary:
      'Fluent Treble and Bass staff literacy combines rapid alphabetical counting across ledger lines with strict accidental bar-scope rules, Middle C octave awareness, and neat Line-3-pivoted stem direction.',
    practiceQuestions: [
      { question: 'Where do you draw a Sharp (♯) sign relative to the notehead it alters?', answer: 'Directly to the LEFT of the notehead, centered on the exact same line or space.', explanation: 'Performers see the symbol BEFORE hitting the notehead.' },
      { question: 'For how long does an in-bar accidental remain active?', answer: 'Only for that exact line/space (same octave) until a Natural cancels it or the next vertical Barline resets the bar.', explanation: 'Barlines wipe temporary accidentals clean.' },
      { question: 'Name the pitch on the 1st ledger line ABOVE the Bass Staff.', answer: 'Middle C (C4).', explanation: 'Steps cleanly upward from Bass Line 5 (A3) -> space (B3) -> 1st ledger line (C4).' },
      { question: 'Which way should a crotchet stem point on Line 4 of the Treble Staff, and on which side of the notehead?', answer: 'Pointing DOWNWARD on the LEFT side of the notehead.', explanation: 'All single notes on or above Line 3 point stems down on the left.' },
      { question: 'What is the interval change caused by a Natural sign (♮) cancelling an earlier Flat (♭)?', answer: 'Raises the pitch back up by 1 semitone to its natural pitch.', explanation: 'Restores the neutral white-key letter tone.' },
      { question: 'Identify the note sitting on the 1st ledger line BELOW the Bass Staff.', answer: 'E2.', explanation: 'Stepping downward from Bass Line 1 (G2) -> space below (F2) -> 1st ledger line (E2).' },
    ],
  },
  {
    id: 'sss-music-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-music',
    term: 'First Term',
    order: 4,
    title: 'Note Values, Rests & Dots',
    summary: 'Note Duration Hierarchy (Semibreve to Demisemiquaver), Matching Rest Symbols (Whole/Half Block Trick!), Augmentation Dots, Ties vs Slurs, and Triplets.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Silence in music speaks just as powerfully as sound! Without crisp note durations and exact Rest shapes, every song would blur into one continuous buzz. Western rhythm forms an elegant binary doubling/halving pyramid where every value splits cleanly in two—extended smoothly by dots, ties, and triplets.',
    definitions: [
      { term: 'Note Value Pyramid', meaning: 'Binary duration tree: Semibreve (Whole = 4 beats) -> Minim (Half = 2 beats) -> Crotchet (Quarter = 1 beat) -> Quaver (Eighth = 1/2 beat) -> Semiquaver (Sixteenth = 1/4 beat).' },
      { term: 'Rest', meaning: 'Measured rhythmic symbol commanding complete vocal/instrumental silence for an exact beat value matching its corresponding note.' },
      { term: 'Augmentation Dot ( . )', meaning: 'Tiny dot placed right AFTER a note or rest adding HALF of that note’s own original value (Value × 1.5).' },
      { term: 'Tie vs Slur', meaning: 'TIE joins two identical-pitch notes into one continuous held sum; SLUR arches across DIFFERENT pitches commanding smooth connected legato playing!' },
      { term: 'Triplet (3)', meaning: 'Irregular rhythmic grouping squeezing THREE equal notes smoothly into the exact beat space normally occupied by TWO of the same kind!' },
    ],
    formulas: [
      { label: 'Augmentation Dot Rule', expression: 'Dotted Value = Original + (1/2 × Original)   |   Example: Dotted Minim = 2 + 1 = 3 beats!   |   Dotted Crotchet = 1 + 1/2 = 1.5 beats!', notes: 'Double Dot adds 1/2 PLUS 1/4 (total × 1.75)!' },
      { label: 'Whole vs Half Rest Visual Trick', expression: 'Whole Rest (4 beats) HANGS DOWN from Line 4 (Heavy Gentleman hangs under!)  |  Half Rest (2 beats) SITS ON TOP of Line 3 (Light Hat sits up!)', notes: 'Memory hack: a Whole Rest is heavier (4 beats), so it hangs down from Line 4; Half sits gently on Line 3!' },
    ],
    sections: [
      {
        heading: 'Mastering Binary Notes, Flags & Beaming',
        paragraphs: [
          'Every division below a Crotchet adds ONE dark stem flag (or horizontal connecting beam): Quaver = 1 flag (1/2 beat); Semiquaver = 2 flags (1/4 beat); Demisemiquaver = 3 flags (1/8 beat). When two or more eighth/sixteenth notes sit inside the same beat, engravers replace individual curly flags with straight horizontal BEAMS so players spot beat boundaries instantly.',
          'Also note the magic property of the Whole (Semibreve) Rest: inside ANY Time Signature (even 3/4 or 2/4!), a lone Whole Rest hanging under Line 4 stands for "silent for the entire measure"!',
        ],
      },
      {
        heading: 'Dots, Ties, Slurs & Rhythmic Triplets',
        paragraphs: [
          'Why use a Tie instead of a Dotted Note? Whenever a sustained note needs to stretch ACROSS a vertical Barline (say, holding beat 4 of bar 1 cleanly into beat 1 of bar 2), you CANNOT fit a 2-beat minim on beat 4 of 4/4—so you TIE two crotchets cleanly across the barline!',
          'Triplets add expressive swing and Afro-Nigerian rhythmic cross-feel onto binary bars: a Crotchet-length Triplet of 3 quavers sounds "1-trip-let" inside 1 single beat!',
        ],
      },
    ],
    typesList: [
      { name: 'Primary Beat Values', description: 'Semibreve (4), Minim (2), Crotchet (1), Quaver (1/2), Semiquaver (1/4).', example: '4 quavers beam neatly into two 1-beat pairs in 2/4.' },
      { name: 'Dotted Notes & Rests', description: 'Multiply original duration by 1.5 (e.g., Dotted Crotchet = 1.5 beats).', example: 'Classic Dotted Crotchet + Quaver fills 2 crisp beats (1.5 + 0.5).' },
      { name: 'Triplets (Irregular)', description: '3 equal notes inside the duration of 2.', example: '3 triplet quavers equal 1 single crotchet beat!' },
    ],
    characteristics: [
      'A dot ALWAYS sits to the RIGHT of the notehead/rest (never inside the stem!).',
      'Whole Rests hang BELOW Line 4; Half Rests sit ON Line 3.',
      'Beams group quavers cleanly by beats rather than scattering dozens of loose tails.',
      'Ties connect identical pitches ONLY; curves over differing pitches are Legato Slurs.',
    ],
    advantages: [
      'Binary halving/doubling lets drummers and choirs sight-count polyrhythms mathematically.',
      'Beamed groups make fast 16th-note runs readable at high speeds.',
      'Ties create syncopated off-beat grooves seamlessly across barlines.',
    ],
    disadvantages: [
      'Whole vs Half rest confusion trips up half of beginner theory exams without the "Hat vs Heavy" rule.',
      'Sight-reading sudden Dotted-Crotchet syncopation requires steady foot-tapping subdivision.',
      'Confusing a Tie with a Slur causes performers to mistakenly re-articulate tied notes.',
    ],
    table: {
      title: 'Note & Rest Duration Pyramid (in 4/4 Time)',
      headers: ['British Name', 'American Name', 'Beats (4/4)', 'Notes Per Semibreve', 'Rest Visual Clues'],
      rows: [
        ['Semibreve', 'Whole Note', '4 beats', '1', 'Block HANGS under Line 4'],
        ['Minim', 'Half Note', '2 beats', '2', 'Block SITS on top of Line 3'],
        ['Crotchet', 'Quarter Note', '1 beat', '4', 'Zigzag lightning glyph'],
        ['Quaver', 'Eighth Note', '1/2 beat', '8', '1 flag / 1 diagonal dot hook'],
        ['Semiquaver', 'Sixteenth Note', '1/4 beat', '16', '2 flags / 2 diagonal hooks'],
      ],
    },
    diagram: {
      title: 'Rhythmic Subdivision Tree (1 Semibreve = 16 Semiquavers)',
      ascii:
        '                   [ SEMIBREVE = 4 Beats ]\n' +
        '                   /                     \\\n' +
        '           [MINIM = 2]                 [MINIM = 2]\n' +
        '           /         \\                 /         \\\n' +
        '     [CROTCHET]   [CROTCHET]     [CROTCHET]   [CROTCHET]\n' +
        '      /     \\      /     \\        /     \\      /     \\\n' +
        '    [Q]     [Q]  [Q]     [Q]    [Q]     [Q]  [Q]     [Q]',
      description: 'Each tier halves cleanly into two equal children downward.',
    },
    workedExamples: [
      {
        problem: 'In 4/4 time, calculate the exact total beat count of this rhythmic phrase: (1 Dotted Minim) + (2 Beamed Semiquavers) + (1 Quaver Rest) + (1 Triplet of 3 Quavers).',
        steps: [
          '1. Dotted Minim = 2 + 1 = 3 beats.',
          '2. 2 Semiquavers = 2 × 1/4 = 0.5 beat.',
          '3. 1 Quaver Rest = 0.5 beat.',
          '4. 1 Triplet of 3 Quavers = takes the space of 2 quavers = 1 full beat!',
          'Total Sum = 3 + 0.5 + 0.5 + 1 = 5 beats (e.g., 1 full 4/4 bar + 1 beat)!',
        ],
        answer: '5 full crotchet beats total.',
      },
      {
        problem: 'Distinguish visually and musically between a Tie and a Slur connecting C4 to D4 vs C4 to C4.',
        steps: [
          '1. C4 curved to C4 (IDENTICAL pitches) = TIE -> play ONCE and hold seamlessly for combined beat sum!',
          '2. C4 curved to D4 (DIFFERENT pitches) = SLUR -> play BOTH smoothly connected (legato) without choppy gaps!',
        ],
        answer: 'C4-C4 is a Tie (hold one combined note); C4-D4 is a Slur (play smoothly connected).',
      },
    ],
    keyPoints: [
      'British/American names match cleanly: Semibreve/Whole (4), Minim/Half (2), Crotchet/Quarter (1), Quaver/Eighth (1/2), Semiquaver/Sixteenth (1/4).',
      'An Augmentation Dot adds exactly 50% of the note/rest’s own length.',
      'Whole Rest hangs below Line 4; Half Rest sits atop Line 3.',
      'Ties fuse identical pitches into single held sounds; Slurs demand smooth legato across distinct notes.',
      'A Triplet fits 3 equal notes into the beat span normally allotted to 2.',
    ],
    topicSummary:
      'Rhythmic literacy rests on the binary pyramid of notes and rests, augmented neatly by 1.5× dots, barline-crossing ties, smooth slurs, and expressive 3-in-the-space-of-2 triplets.',
    practiceQuestions: [
      { question: 'How many Semiquavers (16th notes) equal the duration of ONE Dotted Crotchet?', answer: '6 Semiquavers (1.5 beats ÷ 0.25 beat = 6).', explanation: '1 Crotchet = 4 semiquavers + dot adds half (2) = 6.' },
      { question: 'How do you visually distinguish a Whole Rest from a Half Rest on a 5-line staff?', answer: 'The Whole Rest hangs DOWN underneath Line 4, whereas the Half Rest sits ON TOP of Line 3.', explanation: 'Classic "Heavy below 4, Hat on 3" rule.' },
      { question: 'Calculate the beat value of a Double-Dotted Minim in 4/4 time.', answer: '2 + 1 + 0.5 = 3.5 beats.', explanation: 'First dot adds 1; second dot adds half of 1 (0.5).' },
      { question: 'What is a "Tie" and when MUST you use one across two bars?', answer: 'A curved line joining two identical pitches so they sound as one uninterrupted duration—essential whenever a hold crosses a barline.', explanation: 'One note cannot overflow past a barline without splitting and tying.' },
      { question: 'In 4/4, how many beats does a triplet of three Crotchets take?', answer: '2 beats (since 3 triplet notes occupy the normal duration of 2 of the same value).', explanation: '2 crotchets = 2 beats.' },
      { question: 'Why are Quavers and Semiquavers joined by horizontal Beams inside beats?', answer: 'Grouping flags into clean beat beams helps performers sight-read downbeats instantly.', explanation: 'Avoids messy scattered single flags.' },
    ],
  },
  {
    id: 'sss-music-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-music',
    term: 'First Term',
    order: 5,
    title: 'Time Signatures (Simple & Compound)',
    summary: 'Simple vs Compound Meter Rules, Duple/Triple/Quadruple Classification, Converting Simple ↔ Compound Pairs (e.g., 2/4 vs 6/8), Anacrusis (Pickup), and Grouping Rules.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Why does a lively 6/8 jig bounce smoothly "ONE-two-three FOUR-five-six" like a galloping horse, whereas 3/4 waltzes count "ONE-two-three ONE-two-three" even though mathematically both contain 6 eighth notes per bar? The secret lies in how beats subdivide internally: Simple Time splits beats by TWO, while Compound Time splits every beat by THREE!',
    definitions: [
      { term: 'Simple Time Signature', meaning: 'Meter whose main beat divides naturally into TWO equal halves—top number is 2 (Duple), 3 (Triple), or 4 (Quadruple), e.g., 2/4, 3/4, 4/4, 2/2.' },
      { term: 'Compound Time Signature', meaning: 'Meter whose main beat is a DOTTED note dividing naturally into THREE equal parts—top number is 6 (Duple), 9 (Triple), or 12 (Quadruple), e.g., 6/8, 9/8, 12/8!' },
      { term: 'Duple / Triple / Quadruple', meaning: 'Number of MAIN BEATS per measure: Duple = 2 main beats (2/4 or 6/8); Triple = 3 main beats (3/4 or 9/8); Quadruple = 4 main beats (4/4 or 12/8).' },
      { term: 'Anacrusis (Pickup Bar)', meaning: 'Incomplete opening measure starting before Beat 1 (e.g., starting on Beat 4 of 4/4 like "Happy Birth-day"), balanced by subtracting those beats from the final bar!' },
      { term: 'Common Time (C) & Alla Breve (₵)', meaning: 'Shakes/shorthand glyphs: C = 4/4 (4 crotchet beats); Cut-C (₵) = 2/2 (2 minim beats per bar, fast march feel).' },
    ],
    formulas: [
      { label: 'Instant Simple vs Compound Decoder', expression: 'Top = 2, 3, 4 -> SIMPLE (Divide by 2)   |   Top = 6, 9, 12 -> COMPOUND (Divide Top by 3 = Main Dotted Beats!)', notes: '6/8 is NOT 6 beats! 6 ÷ 3 = 2 MAIN DOTTED-CROTCHET BEATS (Compound Duple!).' },
      { label: 'Converting Simple ↔ Compound Twin', expression: 'To turn Simple -> Compound: Multiply Top × 3 AND Multiply Bottom × 2!   (Example: 2/4 ─▶ 6/8!)', notes: '2/4 (Simple Duple) shares 2 main beats with 6/8 (Compound Duple)!' },
    ],
    sections: [
      {
        heading: 'How 3/4 Differs Fundamentally From 6/8',
        paragraphs: [
          'In 3/4 (Simple Triple), the conductor waves a 3-point triangle: 1-2-3, and each crotchet beat splits into TWO quavers ("1-and 2-and 3-and", beamed 2+2+2!). In 6/8 (Compound Duple), the conductor waves ONLY TWO big dotted-crotchet beats ("ONE-la-li TWO-la-li", beamed cleanly in TWO threes: 3+3!).',
          'Much highlife, gospel, and Yoruba juju percussion thrives on infectious 12/8 (Compound Quadruple: four big swaying beats each rolling 1-2-3)!',
        ],
      },
      {
        heading: 'Beaming & Anacrusis Balance Rules',
        paragraphs: [
          'Remember golden beaming hygiene: ALWAYS group quavers to reveal the main beats! Beam six quavers as [2][2][2] in 3/4, versus [3][3] in 6/8! Similarly, if a hymn starts on an incomplete 1-beat pickup (Anacrusis) in 4/4 time, the very last bar of the song MUST hold only 3 beats so first + last complete one mathematical 4-beat whole!',
        ],
      },
    ],
    typesList: [
      { name: 'Simple Duple / Triple / Quadruple', description: 'Undotted main beats splitting cleanly in halves (2/4, 3/4, 4/4, 2/2).', example: '4/4 (Simple Quadruple), 3/8 (Simple Triple = 3 quaver beats!).' },
      { name: 'Compound Duple / Triple / Quadruple', description: 'Dotted main beats splitting cleanly in threes (6/8, 9/8, 12/8, 6/4).', example: '12/8 = 4 dotted-crotchet beats per bar (Compound Quadruple).' },
      { name: 'Irregular / Asymmetric Meters', description: 'Uneven mixtures of 2+3 beats (5/4, 7/8) heard in jazz and modern choral pieces.', example: '5/4 divides into 3+2 or 2+3 crotchets.' },
    ],
    characteristics: [
      'Simple tops read 2, 3, 4; Compound tops ALWAYS read 6, 9, 12.',
      'To find the number of main beats in ANY Compound meter, divide the top number by 3.',
      '6/8 beams quavers in two groups of 3; 3/4 beams six quavers in three pairs of 2.',
      'Incomplete Anacrusis opening beats get subtracted from the final closing measure.',
    ],
    advantages: [
      'Instant distinction between 3/4 and 6/8 prevents stiff robotic rhythm performance.',
      'Recognizing 12/8 unlocks effortless gospel, reggae-afro, and highlife feel.',
      'Proper beat-boundary beaming transforms tricky passages into fluent sight-reading.',
    ],
    disadvantages: [
      'Students often wrongly assume "6/8 means 6 slow beats" instead of 2 rolling compound beats.',
      '3/8 vs 6/8 mix-ups confuse novice conductors between simple triple and compound duple.',
      'Forgetting to shorten the final bar after a pickup creates rhythmic measure-counting errors.',
    ],
    table: {
      title: 'Complete Classification of Standard Time Signatures',
      headers: ['Signature', 'Category', 'Main Beats / Bar', 'Each Main Beat Equals'],
      rows: [
        ['2/4', 'Simple Duple', '2', 'Crotchet (splits into 2 quavers)'],
        ['3/4', 'Simple Triple', '3', 'Crotchet (splits into 2 quavers)'],
        ['4/4 (C)', 'Simple Quadruple', '4', 'Crotchet (splits into 2 quavers)'],
        ['2/2 (₵)', 'Simple Duple (Alla Breve)', '2', 'Minim (splits into 2 crotchets)'],
        ['6/8', 'Compound Duple', '2 (6 ÷ 3)', 'Dotted Crotchet (splits into 3 quavers)'],
        ['9/8', 'Compound Triple', '3 (9 ÷ 3)', 'Dotted Crotchet (splits into 3 quavers)'],
        ['12/8', 'Compound Quadruple', '4 (12 ÷ 3)', 'Dotted Crotchet (splits into 3 quavers)'],
      ],
    },
    diagram: {
      title: '6 Quavers in 3/4 vs 6/8 (Beaming Tells Everything!)',
      ascii:
        ' 3/4 (Simple Triple):     [♫]  [♫]  [♫]     = 3 beats × 2 quavers!\n' +
        '                          1 &  2 &  3 &\n' +
        '\n' +
        ' 6/8 (Compound Duple):    [♫♪]    [♫♪]      = 2 dotted beats × 3 quavers!\n' +
        '                          1 la li 2 la li',
      description: 'Never beam all 6 quavers together across the middle bar—beaming reveals the exact rhythmic pulse.',
    },
    workedExamples: [
      {
        problem: 'Classify each Time Signature fully (Simple/Compound + Duple/Triple/Quadruple) and state the exact beat-unit note: (a) 9/8; (b) 2/2; (c) 12/8; (d) 3/8.',
        steps: [
          '(a) 9/8: Top 9 -> Compound! 9 ÷ 3 = 3 beats -> Triple! Compound Triple (3 dotted-crotchet beats).',
          '(b) 2/2: Top 2 -> Simple Duple (2 minim beats).',
          '(c) 12/8: Top 12 -> Compound! 12 ÷ 3 = 4 beats -> Quadruple! Compound Quadruple (4 dotted-crotchet beats).',
          '(d) 3/8: Top 3 -> Simple! NOT 6/9/12! Simple Triple (3 quaver beats!).',
        ],
        answer: '(a) Compound Triple; (b) Simple Duple; (c) Compound Quadruple; (d) Simple Triple.',
      },
      {
        problem: 'A hymn in 3/4 time starts with an Anacrusis pickup of TWO quavers (= 1 full crotchet beat). How many crotchet beats belong inside the VERY LAST bar of the hymn?',
        steps: [
          'Full bar capacity = 3 crotchet beats.',
          'Opening pickup used 1 beat.',
          'Final bar = 3 − 1 = 2 crotchet beats (so first + last = 3 beats total!).',
        ],
        answer: '2 crotchet beats in the final measure.',
      },
    ],
    keyPoints: [
      'Simple time divides main beats by 2 (tops 2, 3, 4); Compound time divides dotted main beats by 3 (tops 6, 9, 12).',
      'Divide Compound top numbers by 3 to reveal main beat count (6/8 = 2 beats, 9/8 = 3, 12/8 = 4).',
      '3/4 beams six quavers as 2+2+2; 6/8 beams six quavers as 3+3.',
      'Multiply Simple top × 3 and bottom × 2 to find its Compound twin (3/4 -> 9/8).',
      'Incomplete Anacrusis pickup beats are subtracted from the final measure.',
    ],
    topicSummary:
      'Time signatures separate cleanly into Simple (top 2, 3, 4; two-part beat splits) and Compound (top 6, 9, 12; three-part dotted-beat splits), visually reinforced by beat-grouping beams and balanced Anacrusis closing bars.',
    practiceQuestions: [
      { question: 'Classify 6/8 completely and state how many main beats fill each measure.', answer: 'Compound Duple — 2 main dotted-crotchet beats per measure (NOT 6!).', explanation: 'Divide top 6 ÷ 3 = 2 main beats.' },
      { question: 'How should 6 eighth-notes (quavers) be beamed in 3/4 vs 6/8?', answer: '3/4: three beamed groups of 2 (2+2+2); 6/8: two beamed groups of 3 (3+3).', explanation: 'Beaming exposes the internal beat pulse visually.' },
      { question: 'Convert 4/4 (Simple Quadruple) into its Compound Quadruple equivalent.', answer: '12/8 (multiply top 4 × 3 = 12; bottom 4 × 2 = 8).', explanation: 'Both contain 4 main beats per bar.' },
      { question: 'What is "Alla Breve" (Cut Common Time, ₵)?', answer: '2/2 time — two minim (half-note) beats per measure.', explanation: 'Often used for brisk marches and lively choral pieces.' },
      { question: 'Is 3/8 Simple or Compound? Give its exact beat unit.', answer: 'Simple Triple (top is 3, NOT 6/9/12), having 3 quaver beats per bar.', explanation: 'Watch out: bottom 8 alone does NOT automatically make a meter compound!' },
      { question: 'What is an Anacrusis (upbeat/pickup) measure?', answer: 'An incomplete opening bar before the first strong downbeat, whose missing length balances the incomplete closing bar.', explanation: 'Example: "A-ma-zing Grace" enters on Beat 3 of 3/4.' },
    ],
  },
  {
    id: 'sss-music-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-music',
    term: 'First Term',
    order: 6,
    title: 'Major Scales & Key Signatures',
    summary: 'Whole Tone vs Semitone, The Major Scale Formula (T-T-S-T-T-T-S), Tetrachords, Circle of Fifths (Order of Sharps & Flats), and Writing Key Signatures Accurately.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every joyful anthem, nursery tune, and sparkling afrobeats chorus builds upon an invisible ladder of pitches called the Major Scale! Discovering its single mathematical DNA (Tone-Tone-Semitone-Tone-Tone-Tone-Semitone) plus the elegant Circle of Fifths unlocks all 15 major keys without blind memorization.',
    definitions: [
      { term: 'Semitone (Half Step) vs Whole Tone', meaning: 'SEMITONE: smallest keyboard gap between two adjacent keys (e.g., E–F, B–C, C–C♯); WHOLE TONE = two semitones stacked together (e.g., C–D, E–F♯).' },
      { term: 'Diatonic Major Scale', meaning: '8-note ascending pitch ladder spanning an octave using every letter A–G once according to fixed pattern T–T–S–T–T–T–S (Doh–Re–Mi–Fa–So–La–Ti–Doh!).' },
      { term: 'Tetrachord', meaning: '4-note half-scale segment built T–T–S; EVERY major scale glues two identical tetrachords separated by a central Whole Tone!' },
      { term: 'Key Signature', meaning: 'Fixed cluster of Sharps or Flats placed right after the clef at the start of every line so musicians play a key’s altered notes automatically without dozens of messy accidentals.' },
      { term: 'Circle of Fifths', meaning: 'Clock-like chart stepping upward by Perfect 5ths clockwise to add Sharps (+1♯ per step) and by 5ths downward/4ths counter-clockwise to add Flats (+1♭ per step).' },
    ],
    formulas: [
      { label: 'Major Scale Interval Blueprint', expression: 'W ─ W ─ H ─ W ─ W ─ W ─ H    (British:  T ─ T ─ S ─ T ─ T ─ T ─ S)', notes: 'Natural semitones sit naturally between 3–4 (Mi–Fa) and 7–8 (Ti–Doh)!' },
      { label: 'Order of Sharps & Flats (Exact Mirror!)', expression: 'SHARPS: F♯ C♯ G♯ D♯ A♯ E♯ B♯ ("Father Charles Goes Down And Ends Battle")   |   FLATS: B♭ E♭ A♭ D♭ G♭ C♭ F♭ (Exact Reverse!)', notes: 'Sharp Keys: Last sharp + 1 semitone UP = Key!   Flat Keys: Second-to-last flat = Key (except F = 1 flat)!' },
    ],
    sections: [
      {
        heading: 'Why Sharps & Flats Appear in Major Scales',
        paragraphs: [
          'C Major runs cleanly across white piano keys C-D-E-F-G-A-B-C because natural white semitones fall naturally at E–F (3–4) and B–C (7–8)! Start on G instead and build T–T–S–T–T–T–S: G-A-B-C-D-E... wait! From E to F is only a Semitone, yet step 6->7 demands a WHOLE TONE! Raising F -> F♯ creates Tone (E–F♯) and Semitone (F♯–G)! That single sharp builds G Major.',
          'Step up another 5th from G to D -> inherit F♯ and sharpen C -> C♯ (2 sharps = D Major)! Follow the Circle cleanly all the way around.',
        ],
      },
      {
        heading: 'Fast Exam Tricks to Identify ANY Key Signature',
        paragraphs: [
          '1. NO sharps/flats = C Major. 2. SHARP KEY: locate the very LAST sharp on the right, go up ONE letter/semitone! Example: F♯-C♯-G♯ -> half-step up from G♯ = A Major! 3. FLAT KEY: with 1 flat (B♭) = memorize F Major! With 2+ flats, simply read the SECOND-TO-LAST flat! Example: B♭-E♭-A♭ -> second-to-last = E♭ Major!',
        ],
      },
    ],
    typesList: [
      { name: 'Sharp Keys (Clockwise Fifths)', description: 'G(1♯), D(2♯), A(3♯), E(4♯), B(5♯), F♯(6♯), C♯(7♯).', example: 'E Major carries 4 sharps: F♯, C♯, G♯, D♯.' },
      { name: 'Flat Keys (Counter-Clockwise)', description: 'F(1♭), B♭(2♭), E♭(3♭), A♭(4♭), D♭(5♭), G♭(6♭), C♭(7♭).', example: 'A♭ Major carries 4 flats: B♭, E♭, A♭, D♭.' },
      { name: 'Enharmonic Key Twins', description: 'Keys sounding identical while spelled differently.', example: 'F♯ Major (6♯) sounds identical on piano to G♭ Major (6♭)!' },
    ],
    characteristics: [
      'Every diatonic major scale uses each of the 7 alphabetical letters A–G exactly once (never skip or repeat letters!).',
      'Sharp order and Flat order are exact palindromic reverses of each other.',
      'Key signatures always appear AFTER the clef and BEFORE the time signature.',
      'The 7th scale degree ("Leading Tone") pulls strongly by 1 semitone up into the Tonic.',
    ],
    advantages: [
      'Circle of Fifths lets composers transpose songs cleanly into singers’ comfortable vocal ranges.',
      'Key signatures keep sheet pages uncluttered even in 5-sharp/5-flat keys.',
      'Tetrachord symmetry simplifies learning scale fingerings across instruments.',
    ],
    disadvantages: [
      'Forgetting the F Major 1-flat exception tricks students searching for a non-existent "second-to-last flat".',
      'Using wrong letter spelling (writing B♭ as A♯ inside F Major -> F-G-A-A♯!) violates diatonic grammar.',
      'Keys with 6–7 sharps/flats (C♯ / C♭) confuse choir sight-readers unless transposed cleanly.',
    ],
    table: {
      title: 'Sharp & Flat Major Key Signature Cheat Sheet',
      headers: ['Count', 'Sharp Key & Notes', 'Flat Key & Notes'],
      rows: [
        ['0', 'C Major (none)', 'C Major (none)'],
        ['1', 'G Major (F♯)', 'F Major (B♭)'],
        ['2', 'D Major (F♯, C♯)', 'B♭ Major (B♭, E♭)'],
        ['3', 'A Major (F♯, C♯, G♯)', 'E♭ Major (B♭, E♭, A♭)'],
        ['4', 'E Major (F♯, C♯, G♯, D♯)', 'A♭ Major (B♭, E♭, A♭, D♭)'],
        ['5', 'B Major (F♯, C♯, G♯, D♯, A♯)', 'D♭ Major (B♭, E♭, A♭, D♭, G♭)'],
      ],
    },
    diagram: {
      title: 'Tetrachord DNA of C Major & G Major',
      ascii:
        ' C Major: [ C  D  E  F ]  ──(Tone)──  [ G  A  B  C ]\n' +
        '            T  T  S                     T  T  S\n' +
        ' G Major:                             [ G  A  B  C ] ──(T)── [ D  E  F♯ G ]',
      description: 'The upper tetrachord of any major scale becomes the exact lower tetrachord of the next sharp key!',
    },
    workedExamples: [
      {
        problem: 'Construct the E♭ Major Scale ascending one octave using the T–T–S–T–T–T–S formula and verify every letter.',
        steps: [
          'Start on E♭.',
          '+T -> F | +T -> G | +S -> A♭ (must use letter A, NOT G♯!) | +T -> B♭ | +T -> C | +T -> D | +S -> E♭.',
          'Check 3 flats: B♭, E♭, A♭ — matches E♭ Major Key Signature (3 flats)!',
        ],
        answer: 'E♭ – F – G – A♭ – B♭ – C – D – E♭.',
      },
      {
        problem: 'Identify the Major Key from each key signature instantly: (a) F♯, C♯, G♯, D♯; (b) B♭, E♭, A♭, D♭, G♭.',
        steps: [
          '(a) Last sharp is D♯ -> go 1 semitone/letter UP from D♯ -> E Major!',
          '(b) 5 flats -> read the second-to-last flat in B♭-E♭-A♭-[D♭]-G♭ -> D♭ Major!',
        ],
        answer: '(a) E Major; (b) D♭ Major.',
      },
    ],
    keyPoints: [
      'Major scales strictly obey T–T–S–T–T–T–S (natural semitones at steps 3–4 and 7–8).',
      'Order of Sharps: F–C–G–D–A–E–B; Order of Flats: B–E–A–D–G–C–F.',
      'For Sharp keys, move 1 semitone UP from the last sharp; for 2+ Flats, read the second-to-last flat (1 flat = F Major).',
      'Use every alphabetical letter A–G once—never write A and A♯ inside the same diatonic major scale.',
      'Key signatures always sit neatly between the Clef and Time Signature.',
    ],
    topicSummary:
      'All major scales emerge from one universal T–T–S–T–T–T–S pattern organized along the Circle of Fifths—where memorizing sharp/flat order unlocks rapid key-signature identification and accurate scale spelling.',
    practiceQuestions: [
      { question: 'Write out the exact tone/semitone sequence for any Major Scale.', answer: 'Tone – Tone – Semitone – Tone – Tone – Tone – Semitone (T–T–S–T–T–T–S).', explanation: 'Fixes natural half-steps between degrees 3–4 and 7–8.' },
      { question: 'List all 4 sharps present in the key signature of E Major in strict order.', answer: 'F♯, C♯, G♯, D♯.', explanation: 'Follows "Father Charles Goes Down..." up to D♯ (one semitone below E).' },
      { question: 'Which Major Key has 4 Flats, and what are they in exact order?', answer: 'A♭ Major; B♭, E♭, A♭, D♭.', explanation: 'The second-to-last flat (A♭) names the key directly.' },
      { question: 'Write the B♭ Major scale ascending without skipping or repeating letters.', answer: 'B♭ – C – D – E♭ – F – G – A – B♭.', explanation: 'Carries two flats (B♭ and E♭).' },
      { question: 'What is the proper placement sequence at the left edge of line 1 of a piece?', answer: '1. Clef -> 2. Key Signature -> 3. Time Signature.', explanation: 'Mnemonic: C-K-T.' },
      { question: 'Name the Enharmonic twin major keys both carrying 6 accidentals.', answer: 'F♯ Major (6 sharps) and G♭ Major (6 flats).', explanation: 'Identical piano keys spelled cleanly two ways.' },
    ],
  },
  {
    id: 'sss-music-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-music',
    term: 'First Term',
    order: 7,
    title: 'Minor Scales (Natural, Harmonic, Melodic)',
    summary: 'Relative Major vs Minor (Count Down 3 Semitones!), Parallel Minor, and Natural vs Harmonic (Raised 7th!) vs Melodic (Raised 6th & 7th Up / Reverted Down) Minor Scales.',
    readMinutes: 16,
    notes: [],
    introduction:
      'While major scales radiate sunny joy, minor scales paint depth, longing, drama, and suspense—powering Beethoven symphonies, soulful spirituals, and moody afrobeats hits alike! Unlike single-form majors, every minor key actually operates in THREE distinct expressive flavours: Natural, Harmonic, and Melodic.',
    definitions: [
      { term: 'Relative Major & Minor', meaning: 'Major and minor keys sharing the EXACT SAME key signature! Find the Relative Minor by stepping down 3 semitones (Minor 3rd) from any Major Tonic (e.g., C Major <-> A Minor).' },
      { term: 'Parallel Minor', meaning: 'Minor key starting on the SAME tonic letter as a major key (e.g., C Major vs C Minor which has 3 flats!).' },
      { term: 'Natural Minor Scale', meaning: 'Pure unaltered minor following the relative major’s key signature cleanly (T–S–T–T–S–T–T, e.g., A-B-C-D-E-F-G-A).' },
      { term: 'Harmonic Minor Scale', meaning: 'Natural Minor with the 7th degree RAISED by 1 semitone (via an in-bar accidental!)—creating a gripping 3-semitone gap (Augmented 2nd) between degrees 6 and 7!' },
      { term: 'Melodic Minor Scale', meaning: 'Smoothest vocal minor: RAISES BOTH 6th and 7th degrees 1 semitone ASCENDING (closing the awkward gap!), then REVERTS both back to Natural Minor DESCENDING!' },
    ],
    formulas: [
      { label: 'Relative Minor Finder Formula', expression: 'Major Tonic − 3 Semitones (Down 3 Half-Steps / 6th Degree) = Relative Minor Tonic!', notes: 'Wait: count letters cleanly! C down 3 letters C-B-A = A Minor; G down G-F-E = E Minor; F down F-E-D = D Minor!' },
      { label: 'Three Minor Flavours At A Glance (Key of A Minor)', expression: 'Natural: A B C D E F G A  |  Harmonic: A B C D E F G♯ A  |  Melodic: Up A B C D E F♯ G♯ A -> Down A G F E D C B A', notes: 'NEVER put the Harmonic/Melodic raised 7th into the Key Signature—always mark it as an in-bar accidental!' },
    ],
    sections: [
      {
        heading: 'Why Composers Invented Harmonic & Melodic Minors',
        paragraphs: [
          'Play A Natural Minor: notice that from G up to A (7th -> 8th) is a wide Whole Tone rather than a crisp half-step! Without a tight Leading Tone, G lacks strong pull into A when building dominant V chords. So composers sharpened the 7th (G -> G♯) to birth the HARMONIC MINOR—unlocking a fiery major V chord (E–G♯–B)!',
          'However, singing F -> G♯ leaps an exotic, awkward 3-semitone Augmented 2nd! To help choir melodies glide vocally upward, MELODIC MINOR raises F -> F♯ alongside G -> G♯ ascending, then relaxes both cleanly back to G♮ and F♮ while descending!',
        ],
      },
      {
        heading: 'Raising Already-Flat Notes Correctly!',
        paragraphs: [
          'Careful exam trap! "Raising the 7th by 1 semitone" does NOT always mean drawing a Sharp (♯)! In C Minor (key sig: B♭, E♭, A♭), the 7th note is already B♭—so raising B♭ by 1 semitone requires a NATURAL sign (B♮), NOT B♯! Always check the key signature first before drawing your accidental.',
        ],
      },
    ],
    typesList: [
      { name: 'Natural Minor (Aeolian)', description: 'Pure key-signature white/black notes only (no extra accidentals).', example: 'E Natural Minor: E F♯ G A B C D E (1 sharp, same as G Major).' },
      { name: 'Harmonic Minor', description: 'Raises 7th degree 1 semitone BOTH ascending and descending.', example: 'E Harmonic Minor: E F♯ G A B C D♯ E (same going down!).' },
      { name: 'Melodic Minor', description: 'Raises 6th & 7th ascending; lowers back to Natural descending.', example: 'D Melodic Minor Up: D E F G A B♮ C♯ D | Down: D C♮ B♭ A G F E D.' },
    ],
    characteristics: [
      'Natural Minor has semitones between steps 2–3 and 5–6.',
      'Harmonic Minor displays a signature 3-semitone exotic step between degree 6 and raised degree 7.',
      'Melodic Minor differs in shape going UP versus coming DOWN.',
      'Minor key signatures NEVER contain the raised 6th or raised 7th—they appear only as temporary accidentals.',
    ],
    advantages: [
      'Harmonic minor supplies crisp dominant V7 pull into minor tonic chords.',
      'Melodic minor makes minor vocal melodies sing comfortably without harsh leaps.',
      'Relative Major/Minor pairing halves key-signature memorization instantly.',
    ],
    disadvantages: [
      'Students regularly forget to use a Natural sign (♮) when raising a flat 6th or 7th (like B♭ -> B♮ in C minor).',
      'Mixing up Relative Minor (same key sig: C Maj / A Min) with Parallel Minor (same starting note: C Maj / C Min).',
      'Forgetting to restore natural 6th and 7th descending in Melodic Minor exams.',
    ],
    table: {
      title: 'Comparing All Three Minor Scale Forms on Tonic A (0 Sharps/Flats)',
      headers: ['Minor Form', 'Ascending (1 -> 8)', 'Descending (8 -> 1)', 'Distinctive Feature'],
      rows: [
        ['Natural Minor', 'A B C D E F G A', 'A G F E D C B A', 'Strictly matches key signature'],
        ['Harmonic Minor', 'A B C D E F G♯ A', 'A G♯ F E D C B A', '7th raised 1 semitone both ways'],
        ['Melodic Minor', 'A B C D E F♯ G♯ A', 'A G F E D C B A', '6th & 7th raised UP; natural DOWN'],
      ],
    },
    diagram: {
      title: 'Relative Major ↔ Relative Minor Finder',
      ascii:
        ' [C Major: 0♯/♭] ──(Down 3 semitones)──▶ [A Minor: 0♯/♭]\n' +
        ' [G Major: 1♯ ]  ──(Down 3 semitones)──▶ [E Minor: 1♯ ]\n' +
        ' [F Major: 1♭ ]  ──(Down 3 semitones)──▶ [D Minor: 1♭ ]',
      description: 'Every major key shares its exact key signature with the minor key starting 3 semitones below it.',
    },
    workedExamples: [
      {
        problem: 'Write out C Harmonic Minor AND C Melodic Minor (both ascending and descending), paying careful attention to key-signature flats (B♭, E♭, A♭)!',
        steps: [
          'C Natural Minor (key of E♭ Major: B♭, E♭, A♭): C – D – E♭ – F – G – A♭ – B♭ – C.',
          'Harmonic Minor raises 7th (B♭ up 1 semitone = B♮!): Up & Down = C – D – E♭ – F – G – A♭ – B♮ – C.',
          'Melodic Minor raises 6th (A♭ -> A♮) & 7th (B♭ -> B♮) ascending, then reverts to key signature descending!',
        ],
        answer: 'Harmonic: C D E♭ F G A♭ B♮ C (same down); Melodic Up: C D E♭ F G A♮ B♮ C | Down: C B♭ A♭ G F E♭ D C.',
      },
      {
        problem: 'Find the Relative Minor of D Major (2 sharps) and the Relative Major of G Minor (2 flats).',
        steps: [
          '1. Down 3 semitones / 3 letters from D (D -> C♯ -> C -> B): B Minor (2 sharps: F♯, C♯)!',
          '2. Up 3 semitones / 3 letters from G (G -> A♭ -> A -> B♭): B♭ Major (2 flats: B♭, E♭)!',
        ],
        answer: 'Relative Minor of D Major = B Minor; Relative Major of G Minor = B♭ Major.',
      },
    ],
    keyPoints: [
      'Relative Major and Minor keys share identical key signatures; find Relative Minor 3 semitones below Major Tonic.',
      'Parallel Minor shares the same starting tonic letter with a different key signature.',
      'Natural Minor strictly follows its key signature.',
      'Harmonic Minor raises the 7th degree 1 semitone both up and down to create a true Leading Tone.',
      'Melodic Minor raises both 6th & 7th going UP, then lowers them back to Natural coming DOWN.',
    ],
    topicSummary:
      'Minor scales derive their key signatures from Relative Majors (3 semitones higher) and expand expressively across Natural (pure signature), Harmonic (raised 7th), and Melodic (raised 6th & 7th ascending, natural descending) forms.',
    practiceQuestions: [
      { question: 'Name the Relative Minor keys of (a) C Major, (b) G Major, and (c) F Major.', answer: '(a) A Minor, (b) E Minor, (c) D Minor.', explanation: 'Each sits 3 semitones below its relative major tonic.' },
      { question: 'Distinguish between "Relative Minor" and "Parallel Minor" using C Major.', answer: 'A Minor is C Major’s Relative Minor (same key signature, 0 sharps/flats); C Minor is C Major’s Parallel Minor (same starting note C, 3 flats).', explanation: 'Key distinction in harmonic analysis.' },
      { question: 'Which note requires a Natural sign (♮) in D Melodic Minor ascending (1 flat key sig: B♭)?', answer: 'The 6th degree, raising B♭ up 1 semitone to B♮ (alongside C♯ on the 7th!).', explanation: 'Raising a flat produces a natural.' },
      { question: 'Why does the Harmonic Minor scale sound noticeably dramatic or Middle-Eastern between degrees 6 and 7?', answer: 'Raising the 7th stretches the gap from degree 6 to 7 into an extra-wide 3-semitone Augmented 2nd.', explanation: 'Melodic minor smooths this gap for voices.' },
      { question: 'Does a raised 7th in G Harmonic Minor (F♯) go into the permanent Key Signature?', answer: 'No! G Minor’s key signature keeps only 2 flats (B♭, E♭); F♯ is written in-bar as a temporary accidental.', explanation: 'Key signatures never show harmonic/melodic raised tones.' },
      { question: 'Spell F Harmonic Minor ascending cleanly.', answer: 'F – G – A♭ – B♭ – C – D♭ – E♮ – F (4 flats in A♭ Major, with E♭ raised to E♮!).', explanation: 'Classic exam check on raising flat 7ths cleanly.' },
    ],
  },
  {
    id: 'sss-music-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-music',
    term: 'First Term',
    order: 8,
    title: 'Intervals: Major, Minor, Perfect',
    summary: 'Two-Step Interval Naming (Numeric Distance + Semitone Quality), Perfect (1, 4, 5, 8) vs Major/Minor (2, 3, 6, 7), Augmented/Diminished Shifts, and Interval Inversion (Rule of 9!).',
    readMinutes: 16,
    notes: [],
    introduction:
      'What makes a fanfare trumpet leap sound heroic, a siren shriek tense, or a duet harmony melt warmly? The exact vertical distance between two notes—called an Interval! Mastering the two-step "Letter Count + Semitone Check" guarantees 100% accuracy on any music exam interval.',
    definitions: [
      { term: 'Interval (Melodic vs Harmonic)', meaning: 'Distance in pitch between two notes: MELODIC intervals play one note after the other horizontally; HARMONIC intervals sound both notes simultaneously stacked vertically.' },
      { term: 'Interval Number (Quantity)', meaning: 'Plain alphabetical letter count inclusive of BOTH bottom and top notes (e.g., C -> E counts C=1, D=2, E=3 -> a 3rd!).' },
      { term: 'Perfect Intervals (1, 4, 5, 8)', meaning: 'Unisons (1st), 4ths, 5ths, and Octaves (8ve)—pure acoustic consonances that are NEVER "Major" or "Minor", shifting straight to Diminished (−1) or Augmented (+1)!' },
      { term: 'Major & Minor Intervals (2, 3, 6, 7)', meaning: '2nds, 3rds, 6ths, and 7ths found inside the Major Scale: shrinking a Major interval by 1 semitone yields a MINOR interval!' },
      { term: 'Interval Inversion', meaning: 'Flipping the bottom note up an octave above the top note (or vice versa)—governed everywhere by the magical "Rule of 9"!' },
    ],
    formulas: [
      { label: 'Two-Step Exact Interval Solver', expression: '1. Count Letters Bottom->Top = Number (2nd, 5th...)   |   2. Compare Top Note against Bottom Note’s MAJOR SCALE!', notes: 'If Top sits right inside Bottom’s Major Scale: 1,4,5,8 = PERFECT; 2,3,6,7 = MAJOR! One semitone smaller than Major = MINOR!' },
      { label: 'Quality Shift Ladder & Inversion Rule of 9', expression: 'Diminished ◀(−1st)── Minor ◀(−1st)── Major ──(+1st)▶ Augmented   │   Inversion: Orig# + Inv# = 9 (P↔P, M↔m, A↔d!)', notes: 'Notice: Major 3rd (4 semitones) inverted flips into Minor 6th (3 + 6 = 9, M -> m)!' },
    ],
    sections: [
      {
        heading: 'Using the Major Scale Ruler Effortlessly',
        paragraphs: [
          'Forget memorizing awkward raw semitone tables blindly—simply think of the BOTTOM note as Doh of a Major Scale! Take D up to F♮: first count letters (D-E-F = 3rd!). Now check D Major scale (2 sharps: F♯, C♯): in D Major, the 3rd note is F♯ (Major 3rd!). Since F♮ is 1 semitone LOWER than F♯, it becomes a MINOR 3rd!',
          'Try E up to B♭: count letters E-F-G-A-B = 5th! In E Major (4 sharps), the 5th is B♮ (Perfect 5th!). Since B♭ sits 1 semitone LOWER than Perfect B♮—remember 5ths NEVER become Minor!—shrinking a Perfect 5th by 1 semitone gives a DIMINISHED 5th (Tritone)!',
        ],
      },
      {
        heading: 'Harmonic Inversion & the Tritone',
        paragraphs: [
          'Inverting any simple interval obeys two effortless laws: (1) Old Number + New Number = 9 (so 2nds flip into 7ths, 3rds into 6ths, 4ths into 5ths); (2) Quality flips cleanly opposite (Major ↔ Minor, Augmented ↔ Diminished), while PERFECT stays PERFECT! Also watch the famous 6-semitone Tritone (Augmented 4th / Diminished 5th)—historically tense, resolving cleanly outward or inward into tonic harmonies.',
        ],
      },
    ],
    typesList: [
      { name: 'Perfect Consonances (1, 4, 5, 8)', description: 'P1 (0 st), P4 (5 st), P5 (7 st), P8 (12 st).', example: 'C -> G is 7 semitones = Perfect 5th.' },
      { name: 'Imperfect Consonances (3rds, 6ths)', description: 'm3 (3 st), M3 (4 st), m6 (8 st), M6 (9 st).', example: 'Rich sweet choir harmonies move predominantly in parallel 3rds and 6ths!' },
      { name: 'Dissonances & Tritone (2nds, 7ths, A4/d5)', description: 'm2 (1 st), M2 (2 st), m7 (10 st), M7 (11 st), Tritone (6 st).', example: 'F up to B♮ spans 6 semitones = Augmented 4th!' },
    ],
    characteristics: [
      'Letter spelling decides the Numeric interval BEFORE pitch accidentals adjust quality (C -> D♯ = Aug 2nd, NEVER Minor 3rd even though piano keys match C -> E♭!).',
      'Perfect intervals go straight from Perfect to Diminished (−1) or Augmented (+1)—never Minor/Major.',
      'Major intervals shrink 1 semitone to Minor, then another 1 semitone to Diminished.',
      'Inversion preserves numeric sum 9 and swaps Major/Minor or Aug/Dim.',
    ],
    advantages: [
      'Rapid interval reading unlocks instant choir sight-singing and chord building.',
      'Rule of 9 speeds up inverting harmonies across four-part SATB writing.',
      'Distinguishing C–D♯ vs C–E♭ preserves true harmonic voice-leading logic.',
    ],
    disadvantages: [
      'Confusing enharmonic spellings (calling an Aug 2nd a Minor 3rd) loses full theory marks.',
      'Treating 4ths/5ths as "Major/Minor" instead of "Perfect" is a classic grade-1 slip.',
      'Counting bottom note as zero instead of "1" shifts every interval off by one digit!',
    ],
    table: {
      title: 'Standard Simple Intervals Chart (Bottom Note C)',
      headers: ['Semitones', 'Interval Name', 'Example from C', 'Inversion (Sum = 9)'],
      rows: [
        ['1', 'Minor 2nd (m2)', 'C – D♭', 'Major 7th (M7)'],
        ['2', 'Major 2nd (M2)', 'C – D', 'Minor 7th (m7)'],
        ['3', 'Minor 3rd (m3)', 'C – E♭', 'Major 6th (M6)'],
        ['4', 'Major 3rd (M3)', 'C – E', 'Minor 6th (m6)'],
        ['5', 'Perfect 4th (P4)', 'C – F', 'Perfect 5th (P5)'],
        ['6', 'Aug 4th / Dim 5th', 'C – F♯ / C – G♭', 'Dim 5th / Aug 4th'],
        ['7', 'Perfect 5th (P5)', 'C – G', 'Perfect 4th (P4)'],
        ['8 / 9', 'm6 / M6', 'C – A♭ / C – A', 'M3 / m3'],
        ['10 / 11', 'm7 / M7', 'C – B♭ / C – B', 'M2 / m2'],
        ['12', 'Perfect Octave (P8)', 'C – C (high)', 'Perfect Unison (P1)'],
      ],
    },
    diagram: {
      title: 'Perfect vs Imperfect Interval Quality Ladder',
      ascii:
        ' PERFECT GROUP (1, 4, 5, 8):   [Dim] ◀─(−1)─ [PERFECT] ─(+1)─▶ [Aug]\n' +
        ' MAJOR GROUP   (2, 3, 6, 7):   [Dim] ◀─(−1)─ [Minor] ◀─(−1)─ [MAJOR] ─(+1)─▶ [Aug]',
      description: 'Use the top track ONLY for Unisons, 4ths, 5ths, and Octaves; use the bottom track for 2nds, 3rds, 6ths, and 7ths.',
    },
    workedExamples: [
      {
        problem: 'Identify the exact full interval (Quality + Number) from bottom note up: (a) G up to E♭; (b) F up to B♮; (c) A up to C♯.',
        steps: [
          '(a) G -> E: G-A-B-C-D-E = 6th! In G Major, 6th is E♮ (Major 6th). E♭ is 1 semitone smaller -> MINOR 6th (m6)!',
          '(b) F -> B: F-G-A-B = 4th! In F Major (1 flat: B♭), 4th is B♭ (Perfect 4th). B♮ is 1 semitone LARGER -> AUGMENTED 4th (A4)!',
          '(c) A -> C♯: A-B-C = 3rd! In A Major (F♯, C♯, G♯), 3rd IS C♯ -> MAJOR 3rd (M3)!',
        ],
        answer: '(a) Minor 6th; (b) Augmented 4th; (c) Major 3rd.',
      },
      {
        problem: 'Invert each interval using the Rule of 9: (a) Major 2nd; (b) Perfect 5th; (c) Augmented 4th.',
        steps: [
          '(a) 9 − 2 = 7; Major flips to Minor -> Minor 7th!',
          '(b) 9 − 5 = 4; Perfect stays Perfect -> Perfect 4th!',
          '(c) 9 − 4 = 5; Augmented flips to Diminished -> Diminished 5th!',
        ],
        answer: '(a) Minor 7th; (b) Perfect 4th; (c) Diminished 5th.',
      },
    ],
    keyPoints: [
      'Always count alphabetical letters bottom-to-top INCLUDING both endpoints to determine the Interval Number.',
      'Compare the upper note directly against the Major Scale built on the bottom note.',
      '1, 4, 5, 8 belong to the Perfect family; 2, 3, 6, 7 belong to the Major/Minor family.',
      'Shrinking a Major interval by 1 semitone gives Minor; shrinking a Perfect interval by 1 gives Diminished.',
      'Inverting any interval adds to 9, flipping Major↔Minor and Aug↔Dim while keeping Perfect unchanged.',
    ],
    topicSummary:
      'Precise interval naming combines inclusive alphabetical letter counting with Major-scale quality comparison—clearly distinguishing Perfect (1, 4, 5, 8) and Major/Minor (2, 3, 6, 7) families and mastering Rule-of-9 harmonic inversions.',
    practiceQuestions: [
      { question: 'Which four numeric intervals belong exclusively to the Perfect family (never Major or Minor)?', answer: 'Unison (1st), 4th, 5th, and Octave (8th).', explanation: 'Shrinking a Perfect interval yields Diminished; widening yields Augmented.' },
      { question: 'Why is C up to D♯ named an Augmented 2nd instead of a Minor 3rd even though both hit identical piano keys?', answer: 'Alphabetical letter count C–D spans only 2 letters (a 2nd), widened 1 semitone past Major D♮.', explanation: 'C–E♭ spans 3 letters, making it a Minor 3rd.' },
      { question: 'Identify the exact interval from B up to F♮.', answer: 'Diminished 5th (letters B-C-D-E-F = 5th; B Major needs F♯ for P5, so F♮ is 1 semitone smaller).', explanation: 'Known famously as a Tritone (6 semitones).' },
      { question: 'Using the Rule of 9, what does a Minor 6th become when inverted?', answer: 'Major 3rd (9 − 6 = 3; Minor flips to Major).', explanation: 'Notice C–A♭ (8 st) inverted A♭–C (4 st) sums to 12 semitones!' },
      { question: 'How many semitones form a Major 3rd vs a Perfect 5th?', answer: 'Major 3rd = 4 semitones; Perfect 5th = 7 semitones.', explanation: 'Together they stack cleanly to form a Major Triad!' },
      { question: 'Find the interval from D down/up from D4 to B♭4.', answer: 'Minor 6th (D-E-F-G-A-B = 6th; D Major has B♮ for M6, so B♭ is 1 semitone smaller).', explanation: '8 semitones above D4.' },
    ],
  },
];
