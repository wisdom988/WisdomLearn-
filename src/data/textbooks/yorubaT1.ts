import type { ExtraSubjectTopic } from '../../types';

export const YORUBA_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-yor-1',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'First Term',
    order: 1,
    title: 'Alifabeti Yoruba (25 Letters & Dots)',
    summary:
      'Complete 25-letter standard Yoruba alphabet (A–Y without C, Q, V, X, Z), digraph GB, 7 oral vowels (a, e, ẹ, i, o, ọ, u), 5 nasal vowels (an, ẹn, in, ọn, un), and dotted sub-dot letters.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Ever wondered why skipping ONE tiny dot underneath "e" or "o" turns a polite Yoruba word into a hilarious total mix-up—for instance writing "oko" (farm) vs "ọkọ" (husband/hoe) vs "ọkọ̀" (vehicle)?! Standardized by Bishop Samuel Ajayi Crowther and linguists in Abeokuta, the 25-letter Alifabeti Yoruba gives crystal-clear symbols for every distinct oral and nasal sound in Yoruba speech!',
    definitions: [
      { term: 'Alifabeti Yoruba (ABD)', meaning: '25 official standard Yoruba letters: A B D E Ẹ F G GB H I J K L M N O Ọ P R S Ṣ T U W Y (excluding English C, Q, V, X, Z).' },
      { term: 'Faweli Airanmupe (Oral Vowels)', meaning: 'Seven pure open vowel sounds produced through the mouth alone: a, e, ẹ, i, o, ọ, u.' },
      { term: 'Faweli Aranmupe (Nasal Vowels)', meaning: 'Five nose-resonated vowel combinations written with "-n" (never "-m" after non-labials!): an, ẹn, in, ọn, un.' },
      { term: 'Konsonanmi (Consonants & Digraph GB)', meaning: 'Eighteen consonant sounds (b, d, f, g, gb, h, j, k, l, m, n, p, r, s, ṣ, t, w, y)—featuring unique double-articulated "gb" and "kp/p" labio-velars!' },
      { term: 'Ami Abeleta (Sub-Dot Diacritics)', meaning: 'Small dots placed underneath three letters—Ẹ/ẹ, Ọ/ọ, Ṣ/ṣ—lowering mouth resonance or producing "sh" (/ʃ/).' },
    ],
    formulas: [
      { label: 'Total Standard Yoruba Letters Formula', expression: '7 Oral Vowels (a, e, ẹ, i, o, ọ, u)  +  18 Consonants (Including Digraph GB)  =  25 Official Letters!', notes: 'Wait: The 5 English letters NEVER appearing in standard Yoruba spelling are: C, Q, V, X, and Z!' },
      { label: 'Syllabic Nasal Rule ("N" / "M")', expression: 'Sylabic "m" ONLY precedes "b" (e.g., mba? No: M̀bọ̀? Or òmbọ̀/gbọ́n; Standard "n" precedes other consonants, e.g., n lọ!)', notes: 'Also remember Yoruba words NEVER end in raw bare consonants (always end in one of the 7 oral or 5 nasal vowels)!' },
    ],
    sections: [
      {
        heading: 'Oral Vowels, Nasal Vowels, and Why Sub-Dots Matter Deeply',
        paragraphs: [
          'English uses only five vowel letters for muddy spellings; Yoruba uses SEVEN crystal-clear phonetic vowels matching sound 1-to-1: "a" (far), "e" (pay/eight), "ẹ" (egg/bet), "i" (see), "o" (go), "ọ" (bought/awe), and "u" (food). Notice how "ọmọ" (child) sounds completely different from "omo"!',
          'Add "-n" after five vowels to form Nasal Vowels ("Faweli Aranmupe"): an (ìtàn = story), ẹn (ìyẹn = that), in (ehín = tooth), ọn (ọkọ̀n -> ọkàn / ọ̀pọ̀n = tray), and un (fún = for). Remember "en" and "on" are NOT standard Yoruba nasal vowels—use "ẹn" and "ọn" cleanly!',
        ],
      },
      {
        heading: 'Unique Consonants ("GB", "P", "Ṣ") and Syllable Structure',
        paragraphs: [
          'Two Yoruba consonants surprise learners initially: "gb" (spoken as ONE single simultaneous lip+throat consonant, NOT "g-b", e.g., "igba" = calabash!) and "p" (pronounced "kp" in "pupa" = red!). Meanwhile "ṣ" (with sub-dot!) always makes the English "sh" sound as in "ṣe" (do) or "aṣọ" (cloth).',
          'Modern Yoruba replaced old clunky 19th-century doubled vowels ("ọọ") and "sh" spellings in 1974 orthographic reforms—writing clean "ṣ" and single vowels except when tone contours glide!',
        ],
      },
    ],
    typesList: [
      { name: 'Faweli Airanmupe (7 Oral)', description: 'a, e, ẹ, i, o, ọ, u.', example: 'ẹja (fish), ọwọ́ (hand), ewé (leaf).' },
      { name: 'Faweli Aranmupe (5 Nasal)', description: 'an, ẹn, in, ọn, un (written cleanly without sub-dot mistakes).', example: 'ìrìn (iron/walk), ọ̀nà (road), ògún (medicine).' },
      { name: 'Konsonanmi (18 Letters)', description: 'b, d, f, g, gb, h, j, k, l, m, n, p, r, s, ṣ, t, w, y.', example: 'ọ̀ṣán (orange), gbogbo (all), pápá (field).' },
    ],
    characteristics: [
      'Every traditional native Yoruba word ends cleanly on a vowel (oral or nasal)—never a closed consonant!',
      'Five letters of the Latin alphabet are totally absent: C, Q, V, X, Z.',
      'GB counts as ONE single letter inside the 25-letter Alifabeti Yoruba.',
      'Missing sub-dots under ẹ, ọ, ṣ drastically alters meaning ("ṣe" = do vs "se" = cook!).',
    ],
    advantages: [
      'Near-100% phonetic spelling: once you know all 25 letters and 3 tones, you read any Yoruba word accurately!',
      'Sub-dots distinguish minimal pairs cleanly in printed newspapers and WAEC scripts.',
      'Standardized 1974 orthography unifies writing across Lagos, Ibadan, Ife, and Ilorin.',
    ],
    disadvantages: [
      'English keyboards without Yoruba layouts tempt youth to lazily drop sub-dots and tone marks.',
      'Regional spoken dialects (Ijebu, Ekiti, Egba) occasionally retain sounds absent in Standard Oyo-based Yoruba.',
      'Confusing "n" vs "m" before bilabials trips hasty exam spellers.',
    ],
    table: {
      title: 'Sub-Dot Minimal Pairs Proving Accuracy Matters',
      headers: ['Plain Letter Word', 'Meaning', 'Dotted Letter Word', 'New Meaning'],
      rows: [
        ['se (cook)', 'To boil / cook food', 'ṣe (do)', 'To do / act / make'],
        ['ko (gather)', 'To pack / collect', 'kọ (write/sing/reject)', 'To write / refuse / build'],
        ['eje (seven / pledge)', 'Seven (èje) or vow', 'ẹ̀jẹ̀ (blood)', 'Human/animal blood'],
        ['omo', '(Incomplete spelling)', 'ọmọ', 'Child / offspring'],
      ],
    },
    diagram: {
      title: '25-Letter Yoruba Alphabet Classification Tree',
      ascii: `              [ALIFABETI YORUBA (25 Letters)]\n            /                                \\\n[7 ORAL VOWELS]                    [18 CONSONANTS]\na e ẹ i o ọ u                      b d f g gb h j k l m n p r s ṣ t w y\n(+ 5 Nasals: an ẹn in ọn un)       (Excluded Latin Letters: C Q V X Z)`,
      description: 'Seven oral vowels, five nasal vowels, and eighteen consonants (including digraph gb) form the complete sound system.',
    },
    workedExamples: [
      {
        problem: 'Spot and fix ALL spelling/orthography errors in this badly typed Yoruba sentence: "Mo fe je eja lori aga ati shokoto pupa." (Intended: I want to eat fish on the chair and red trousers.)',
        steps: [
          'Word 1: "fe" (blow) -> needs sub-dot "fẹ́" (want).',
          'Word 2: "je" -> needs sub-dot "jẹ" (eat); "eja" -> "ẹja" (fish).',
          'Word 3: "lori" -> "lórí"; "shokoto" -> replace archaic "sh" and add dots cleanly -> "ṣòkòtò"!',
        ],
        answer: '"Mo fẹ́ jẹ ẹja lórí àga àti ṣòkòtò pupa." (Uses ẹ, ṣ cleanly instead of bare "e" and "sh").',
      },
      {
        problem: 'Explain why "gb" counts as ONE consonant letter in "àgbà" (elder) and count total syllables in "àgbàlagbà".',
        steps: [
          'Step 1 ("gb" Digraph): Both lips close at "b" AT THE EXACT SAME INSTANT the back of tongue raises at "g", releasing one single unified sound—NOT two separate syllables "g-ba"!',
          'Step 2 (Syllables of à-gbà-la-gbà): à (V) + gbà (CV) + la (CV) + gbà (CV) = 4 clean open syllables!',
        ],
        answer: '"gb" is one single simultaneous labio-velar consonant; "àgbàlagbà" has 4 clean open syllables (à-gbà-la-gbà).',
      },
    ],
    keyPoints: [
      'Alifabeti Yoruba has 25 letters: 7 oral vowels (a, e, ẹ, i, o, ọ, u) + 18 consonants (including digraph gb).',
      'Five English letters do NOT exist in Standard Yoruba: C, Q, V, X, Z.',
      'Five Nasal Vowels (Faweli Aranmupe): an, ẹn, in, ọn, un.',
      'Sub-dots under ẹ, ọ, and ṣ (= "sh" sound) are mandatory—omitting them destroys word meanings.',
      'Standard Yoruba syllables strictly end on vowels (V, CV, or syllabic nasal N).',
    ],
    topicSummary:
      'Mastering all 25 letters, 7 oral and 5 nasal vowels, the digraph gb, and mandatory sub-dots (ẹ, ọ, ṣ) lays the exact phonetic foundation for flawless Yoruba reading and WAEC orthography.',
    practiceQuestions: [
      { question: 'List all 25 letters of Standard Alifabeti Yoruba in order, and name the 5 Latin letters omitted.', answer: 'A B D E Ẹ F G GB H I J K L M N O Ọ P R S Ṣ T U W Y; omitted: C, Q, V, X, Z.', explanation: 'Note GB sits cleanly as its own letter after G.' },
      { question: 'Differentiate Faweli Airanmupe from Faweli Aranmupe listing every vowel in each set.', answer: 'Faweli Airanmupe (7 oral vowels): a, e, ẹ, i, o, ọ, u; Faweli Aranmupe (5 nasal vowels): an, ẹn, in, ọn, un.', explanation: 'Every Yoruba syllable peaks on a vowel or syllabic nasal.' },
      { question: 'Give two minimal word pairs proving why omitting sub-dots (ẹ, ọ, ṣ) causes mistakes.', answer: 'se (cook) vs ṣe (do); owo (money—owó) vs ọwọ́ (hand) / eje vs ẹ̀jẹ̀ (blood).', explanation: 'Sub-dots signal completely distinct phonemes.' },
      { question: 'How is the consonant "p" vs "gb" pronounced in standard Yoruba words like "pápá" and "igbá"?', answer: 'Simultaneous double-articulated labio-velars: "p" sounds like /kp/ and "gb" sounds as one single unified /gb/ release.', explanation: 'Distinctive West African phonological feature.' },
      { question: 'Break "ọ̀rẹ́kọ̀rẹ́" or "olóùnjẹ" cleanly into open Yoruba syllables ("ìgẹ̀tì sílébù"): "a-là-gbà-rá" / "oníṣòwò".', answer: 'o-ní-ṣò-wò (4 syllables: V - CV - CV - CV) and a-là-gbà-rá (5 open syllables ending strictly on vowels).', explanation: 'Zero consonant clusters exist in native Yoruba syllables.' },
      { question: 'Explain the 1974 Yoruba Orthography rule regarding writing "sh" as in old "shibi" (spoon).', answer: 'Modern Standard Yoruba replaced English "sh" cleanly with single dotted "ṣ" (ṣíbí).', explanation: 'One symbol maps directly to one sound.' },
    ],
  },
  {
    id: 'ng-yor-t1-s1',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'First Term',
    order: 2,
    title: 'Ami Ohun (Tone Marks: Do, Re, Mi)',
    summary:
      'Yoruba as a tonal language: Three pitch levels—Ohun Isale / Do (`), Ohun Aarin / Re (unmarked), Ohun Oke / Mi (´)—syllable-bearing tones, and classic homograph sets like igba/igbá/ìgbà/igbà and ọkọ.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Type four plain letters "igba" or "oko" without tone marks and hand it to a Yoruba speaker—they will pause immediately asking: "Which one?! Do you mean time (ìgbà), calabash (igbá), garden egg (ìgbá), two hundred (igba), or climbing rope (ìgbà)?!" Because Yoruba is a vibrant TONAL language ("Èdè Olóhùn"), musical pitch—Do, Re, Mi—changes dictionary meaning just as strongly as consonants do!',
    definitions: [
      { term: 'Ami Ohun (Tone Marks)', meaning: 'Pitch accents placed directly over vowels or syllabic nasals (m/n) distinguishing words that share identical letters.' },
      { term: 'Ohun Isale (Low Tone — Do: ` )', meaning: 'Low falling pitch marked with a downward grave accent (`) sloping left-to-right downward—like "Do" on the sol-fa scale (e.g., ìlú = town).' },
      { term: 'Ohun Aarin (Mid Tone — Re: Unmarked)', meaning: 'Calm middle pitch left completely UNMARKED atop vowels (except optional horizontal bar over syllabic nasals)—like "Re" (e.g., omi = water).' },
      { term: 'Ohun Oke (High Tone — Mi: ´ )', meaning: 'Bright rising high pitch marked with an upward acute accent (´) sloping upward right—like "Mi" (e.g., ilé = house, wá = come).' },
      { term: 'Tone-Bearing Units', meaning: 'ONLY vowels (7 oral / 5 nasal) and syllabic nasals (ń/ǹ) ever carry tone marks—NEVER place accents above ordinary consonants like b, d, k!' },
    ],
    formulas: [
      { label: 'Sol-Fa Pitch Memory Key', expression: 'DO = Low (` downward)  |  RE = Mid (Unmarked!)  |  MI = High (´ upward)', notes: 'Wait: Sing "Do - Re - Mi" softly while reading aloud to hear low (`) -> mid (blank) -> high (´) immediately!' },
      { label: 'Classic 4-Way Tone Contrast ("Igba" & "Oko")', expression: 'igba (200: Re-Re) | igbá (Calabash: Re-Mi) | ìgbá (Locust-bean/Egg: Do-Mi) | ìgbà (Time/Rope: Do-Do)', notes: 'Notice SAME 4 letters "i-g-b-a" yield FOUR totally unrelated nouns solely through Do/Re/Mi tone marks!' },
    ],
    sections: [
      {
        heading: 'How Do (`), Re (Unmarked), and Mi (´) Shape Nouns and Verbs',
        paragraphs: [
          'Every syllable in a Yoruba utterance carries one primary pitch relative to neighbouring syllables. Never mistake the directions of the two strokes: think of riding a bicycle—DO (`) goes DOWNHILL backward-left-to-right; MI (´) climbs UPHILL upward-to-the-right; RE sits flat on level ground unmarked!',
          'Tone marks distinguish BOTH nouns AND grammar: notice "ọkọ" (husband, Re-Re), "ọkọ́" (farm hoe, Re-Mi), "ọ̀kọ̀" (spear, Do-Do), and "ọkọ̀" (car/boat, Re-Do)! Even pronouncing "O ó lọ" vs "O ò lọ" (Do on "ò" flips meaning from "You WILL go" to "You did NOT go"!).',
        ],
      },
      {
        heading: 'Rules for Correct Placement of Tone Marks in Writing',
        paragraphs: [
          'Three non-negotiable WAEC rules govern marking tones: (1) Place marks strictly on Vowels or Syllabic Nasals (like "ń" in "Mo ń lọ" = I am going!)—never atop "b", "s", or "gb"; (2) Never mark Mid (Re) vowels—leave Re blank to keep pages tidy; (3) On nasal vowels like "fún" or "ọ̀nà", put the tone mark directly over the vowel ("ú" or "ọ̀"), NOT over the trailing "n"!',
          'Also note grammatical tone change on Pronouns: "Ó lọ" (He/She went, Mi) contrasts cleanly with "O lọ" (You went, Re)!',
        ],
      },
    ],
    typesList: [
      { name: 'Low Tone (Do / `)', description: 'Grave accent sloping down toward the vowel.', example: 'àga (chair), ọ̀rẹ́ (friend), bàbá (father).' },
      { name: 'Mid Tone (Re / Unmarked)', description: 'Natural level mid pitch left unmarked on vowels.', example: 'omi (water), igi (tree), owo (Re-Re? owó = money!).' },
      { name: 'High Tone (Mi / ´)', description: 'Acute accent sloping upward right.', example: 'ilé (house), ajá (dog), olóògùn (herbalist).' },
    ],
    characteristics: [
      'Do (`), Re (unmarked), Mi (´) distinguish thousands of otherwise identical words.',
      'Only vowels and syllabic nasals (ń, ǹ, m̀) carry tone accents.',
      'On nasal vowels (an, ẹn, in, ọn, un), place tone marks squarely atop the VOWEL, never over trailing "n".',
      'Subject pronouns flip grammar purely by tone ("O lọ" = You went vs "Ó lọ" = He/She went).',
    ],
    advantages: [
      'Writing accurate tones wipes out humiliating misunderstandings in Yoruba letters and newspapers.',
      'Musical Do-Re-Mi rhythm gives Yoruba proverbs and Oriki praise poetry dazzling cadence.',
      'Mastering tones unlocks fluent pronunciation of unfamiliar names instantly.',
    ],
    disadvantages: [
      'Careless omitting of tones turns clear sentences into confusing guessing games.',
      'Mixing up Low (`) and High (´) stroke slants in handwritten exams costs marks immediately.',
      'Non-tonal speakers learning Yoruba initially struggle separating "oko" vs "ọkọ̀".',
    ],
    table: {
      title: 'Famous Yoruba Tone Minimal Sets (Àpẹẹrẹ Àmì Ohùn)',
      headers: ['Plain Letters', 'Tone Pattern 1', 'Tone Pattern 2', 'Tone Pattern 3'],
      rows: [
        ['igba', 'igba (Re-Re) = Two hundred (200)', 'igbá (Re-Mi) = Calabash', 'ìgbà (Do-Do) = Time / Period'],
        ['oko / ọkọ', 'oko (Re-Re) = Farm', 'ọkọ (Re-Re) = Husband | ọkọ́ (Re-Mi) = Hoe', 'ọkọ̀ (Re-Do) = Vehicle | ọ̀kọ̀ (Do-Do) = Spear'],
        ['owo / ọwọ', 'owó (Re-Mi) = Money', 'òwò (Do-Do) = Trade / Commerce', 'ọwọ́ (Re-Mi) = Hand | ọ̀wọ̀ (Do-Do) = Respect'],
        ['ilu', 'ìlú (Do-Mi) = Town / City', 'ìlù (Do-Do) = Talking Drum', 'ìlúù? / ilu (Re-Re) = Awl / Piercer'],
      ],
    },
    diagram: {
      title: 'Visual Pitch Ladder for Do (`), Re (Blank), Mi (´)',
      ascii: 'High Pitch:  MI  ( ´ )  --->  lé  (ilé = house)\nMid Pitch:   RE  (   )  --->  gi  (igi = tree)   [Leave UNMARKED!]\nLow Pitch:   DO  ( ` )  --->  à   (àga = chair)',
      description: 'Imagine three horizontal music lines: Mi rises sharp on top, Re stays flat unmarked in the middle, and Do drops low underneath.',
    },
    workedExamples: [
      {
        problem: 'Apply accurate tone marks (Do ` and Mi ´, leaving Re blank) and sub-dots to decode both sentences: (a) "Baba mi ra oko." (My father bought a car), (b) "Oluko lo si oko." (The teacher went to the farm).',
        steps: [
          'Sentence (a): Bàbá (Do-Mi = father) mi (Re = my) rà (Do? Watch verbal tone! Before object noun, "rà" loses low tone or stays "ra ọkọ̀"! Standard: "Bàbá mi ra ọkọ̀" -> car = ọkọ̀ Re-Do!).',
          'Sentence (b): Olùkọ́ (Re-Do-Mi = teacher) lọ (Re = went) sí (Mi = to) oko (Re-Re = farm!).',
        ],
        answer: '(a) "Bàbá mi ra ọkọ̀." (ọkọ̀ = car); (b) "Olùkọ́ lọ sí oko." (oko = farm).',
      },
      {
        problem: 'Why is putting a tone mark atop the "n" in "kàn" or "fún" wrong—and where DOES a tone mark sit on "ń" in "Mo ń bọ̀"?',
        steps: [
          'Rule 1: In "kàn" or "fún", "an" and "un" represent ONE single nasalized vowel sound—the trailing "n" merely signals nasal quality, so the tone belongs on "a" and "u" ("à", "ú").',
          'Rule 2: In "Mo ń bọ̀" (I am coming), "ń" stands ALONE as a separate progressive verb particle syllable carrying its own high pitch (Mi)—so "ń" rightly wears acute ´!',
        ],
        answer: 'Put tones over vowels in nasal vowels (kàn, fún), and over standalone syllabic nasals (ń in "Mo ń bọ̀").',
      },
    ],
    keyPoints: [
      'Three Yoruba tones: Ohun Isale / Do (` grave), Ohun Aarin / Re (unmarked), Ohun Oke / Mi (´ acute).',
      'Only vowels and standalone syllabic nasals (ń, ǹ) carry tone accents.',
      'Re (mid tone) stays strictly unmarked atop vowels to avoid visual clutter.',
      'Do/Re/Mi distinguish whole word families sharing identical spelling ("igba/igbá/ìgbà", "ọkọ/ọkọ́/ọkọ̀").',
      'Tone also marks tense/pronoun grammar ("O lọ" = You went vs "Ó lọ" = He/She went).',
    ],
    topicSummary:
      'Mastering Do (`), Re (unmarked), and Mi (´) tones gives Yoruba writers crystal precision across homographs, verbs, pronouns, and poetic rhythm.',
    practiceQuestions: [
      { question: 'Name the three tones in Yoruba using both Yoruba names and Do-Re-Mi musical equivalents.', answer: 'Ohun Isale (Low / Do `), Ohun Aarin (Mid / Re unmarked), and Ohun Oke (High / Mi ´).', explanation: 'Core tonal system of Standard Yoruba.' },
      { question: 'Give three distinct meanings of "igba" or "ọkọ" with exact tone marks on each.', answer: 'igba (Re-Re = 200), igbá (Re-Mi = calabash), ìgbà (Do-Do = time); or ọkọ (Re-Re = husband), ọkọ́ (Re-Mi = hoe), ọkọ̀ (Re-Do = car/vehicle).', explanation: 'Classic exam demonstration.' },
      { question: 'Explain the grammar difference solely due to tone between "O wá" and "Ó wá".', answer: '"O wá" (Mid/Re) means "You came"; "Ó wá" (High/Mi) means "He/She came".', explanation: 'Single tone mark switches second-person to third-person subject.' },
      { question: 'Where should tone accents sit on nasalized words like "fún" and "ìtàn"?', answer: 'Directly atop the vowel letter ("ú", "à"), NEVER over the trailing nasal indicator "n".', explanation: 'Trailing "n" only marks nasal resonance.' },
      { question: 'Why is the Mid tone (Ohun Aarin / Re) normally left unmarked on vowels?', answer: 'Because marking two out of three pitches (Low ` and High ´) distinguishes all three levels clearly while keeping printed pages clean.', explanation: 'Unmarked vowel automatically defaults to Mid (Re).' },
      { question: 'Mark full tones accurately on: ilé (house), àga (chair), bàtà (shoe), omi (water).', answer: 'ilé (Re-Mi), àga (Do-Re), bàtà (Do-Do), omi (Re-Re unmarked).', explanation: 'Great everyday vocabulary anchor.' },
    ],
  },
  {
    id: 'ng-yor-t1-s2',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'First Term',
    order: 3,
    title: 'Ikini Yoruba (Greetings & Times)',
    summary:
      'Yoruba culture of polite greetings ("Ìkíni"): time-of-day greetings (E káàárọ̀, E káàsán, E kùrọ̀lẹ́, O dàárọ̀), occupational greetings (Ẹ kú iṣẹ́), festive/weather greetings, and posture etiquette (Ìdọ̀bálẹ̀ / Ìkúnlẹ̀).',
    readMinutes: 15,
    notes: [],
    introduction:
      'Did you know Yoruba possesses a dedicated warm greeting for almost EVERY moment of the day, weather condition, happy birth, sorrow, and occupation?! Walking past an elder busy sweeping, driving, baking, or relaxing under cool Harmattan without saying "Ẹ kú..." signals bad upbringing ("Àìlẹ́kọ̀ọ́")—whereas greeting gracefully opens hearts, smiles, and instant community goodwill across Nigeria!',
    definitions: [
      { term: 'Ìkíni (Greeting)', meaning: 'Respectful, warm verbal and physical custom acknowledging time of day, weather, labour, celebration, or hardship in Yoruba culture.' },
      { term: 'Ìdọ̀bálẹ̀ (Male Prostration)', meaning: 'Traditional respectful male greeting lying flat chest-downward before parents, elders, or Obas.' },
      { term: 'Ìkúnlẹ̀ (Female Kneeling)', meaning: 'Respectful graceful kneeling on both knees performed by Yoruba girls/women when greeting elders and royals.' },
      { term: 'Kábíyèsí (Royal Greeting)', meaning: 'Deeply reverent salutation reserved specifically for Yoruba Obas/Kings ("Long live the King, nobody questions your majesty").' },
      { term: '"Ẹ kú..." Prefix Grammar', meaning: 'Honorific greeting prefix ("Well done / Greetings for...")—using plural "Ẹ" politely even for ONE single elder, or dropping to "O kú..." among close age-mates!' },
    ],
    formulas: [
      { label: 'Daily Clock Greeting Progression', expression: 'Morning: Ẹ káàárọ̀  ->  Afternoon: Ẹ káàsán  ->  Evening: Ẹ kùrọ̀lẹ́ / Ẹ káalẹ́  ->  Night Goodbye: Ó dàárọ̀!', notes: 'Wait: Reply "Ẹ káàárọ̀" warmly with "Óò, ẹ káàárọ̀; ṣé àlàáfíà ni? / Ẹ ṣé, báwo ni ilé?" (Morning greetings often check family peace!).' },
      { label: 'Polite "Ẹ" Rule for Elders', expression: 'Talking to Peer/Junior: O káàárọ̀ / O ṣé   |   Talking to Parent/Teacher/Elder: Ẹ káàárọ̀ / Ẹ ṣé!', notes: 'Using singular "O" to a parent or teacher is considered cheeky—always use honorific plural "Ẹ"!' },
    ],
    sections: [
      {
        heading: 'Time-of-Day, Seasonal, and Joy/Sympathy Greetings',
        paragraphs: [
          'Master the daily clock seamlessly: Dawn/Early Morning till ~11:30 AM -> "Ẹ káàárọ̀" (Good morning); Hot midday/afternoon -> "Ẹ káàsán" (Good afternoon); Late afternoon ~4–6:30 PM -> "Ẹ kùrọ̀lẹ́"; Night/Evening arrival -> "Ẹ káalẹ́"; and Parting at bedtime -> "Ó dàárọ̀" ("Until morning!" / Good night).',
          'Seasons and events carry vivid empathy too: Cool dusty Harmattan -> "Ẹ kú ọyẹ́"; Heavy Rainy season -> "Ẹ kú òjò"; Welcome home -> "Ẹ káàbọ̀"; Travel blessing -> "Ó dàbọ̀ / Ká sùn re"; New baby joy -> "Ẹ kú ewu ọmọ"; Condolence at bereavement -> "Ẹ kú àṣẹ̀hìndè / Ẹ pẹ̀lẹ́ o"!',
        ],
      },
      {
        heading: 'Occupational Greetings and Bodily Respect (Ọmọlúàbí)',
        paragraphs: [
          'Yoruba affirms the dignity of ALL honest work using "Ẹ kú iṣẹ́!" (Well done at work!)—and gets wonderfully specific: greeting someone seated comfortably -> "Ẹ kú ìjókòó"; driving -> "Ẹ kú ìwakọ̀"; cooking/pounding -> "Ẹ kú ìgbéyànjú"; teacher in class -> "Ẹ kú ìkọ́ni"; artisan blacksmith -> "Àrọ́yé! Ẹ kú iná"!',
          'Words alone fail if paired with slouching arrogance or hands jammed inside trouser pockets! Boys bow/prostrate cleanly ("Ìdọ̀bálẹ̀") and girls kneel ("Ìkúnlẹ̀")—removing caps, smiling respectfully, and listening till elders respond calmly.',
        ],
      },
    ],
    typesList: [
      { name: 'Clock & Arrival Greetings', description: 'Ẹ káàárọ̀ (Morning), Ẹ káàsán (Afternoon), Ẹ kùrọ̀lẹ́ (Evening), Ẹ káalẹ́ (Night), Ẹ káàbọ̀ (Welcome).', example: 'Never greet someone "Ó dàárọ̀" when arriving at 8 PM—say "Ẹ káalẹ́"!' },
      { name: 'Work & Weather Greetings', description: 'Ẹ kú iṣẹ́ (Work), Ẹ kú ọjọ́ mẹ́ta (Long time no see!), Ẹ kú ọyẹ́ (Harmattan), Ẹ kú òjò (Rain), Ẹ kú oòrùn (Hot sun).', example: 'Shows immediate social empathy.' },
      { name: 'Celebration & Condolence', description: 'Ẹ kú ọdún (Festivals), Ẹ kú oríire (Congrats/Success), Ẹ pẹ̀lẹ́ / Káàárẹ̀ (Sympathy for pain/fall).', example: 'Community shares both joy and grief.' },
    ],
    characteristics: [
      'Prefixing "Ẹ" marks honorific respect toward elders, teachers, parents, and strangers.',
      'Traditional physical postures pair words with Ìdọ̀bálẹ̀ (boys) and Ìkúnlẹ̀ (girls).',
      'Specific "Ẹ kú..." templates adapt creatively to virtually any weather, holiday, or craft.',
      'Always greet elders first before launching into requests or complaints.',
    ],
    advantages: [
      'Instantly builds warm neighbourhood friendship and lowers tension.',
      'Expresses gratitude toward hardworking cleaners, teachers, mechanics, and parents ("Ẹ kú iṣẹ́!").',
      'Preserves respectful Ọmọlúàbí character across generations.',
    ],
    disadvantages: [
      'Rushing by elders with earphones plugged in creates needless perception of disrespect.',
      'Confusing "Ẹ káalẹ́" (Good evening upon arrival) with "Ó dàárọ̀" (Good night upon parting to sleep) sounds funny.',
      'Forgetting plural "Ẹ" when addressing senior adults breaches Yoruba politeness.',
    ],
    table: {
      title: 'Essential Yoruba Greetings Reference Matrix',
      headers: ['Greeting (Polite Elder Form)', 'Occasion / Meaning', 'Expected Reply'],
      rows: [
        ['Ẹ káàárọ̀', 'Good morning (~6 AM – 11:30 AM)', 'Óò, ẹ káàárọ̀ o; ṣé àlàáfíà ni?'],
        ['Ẹ káàsán', 'Good afternoon (~12 PM – 4 PM)', 'Óò, ẹ káàsán o'],
        ['Ẹ kùrọ̀lẹ́ / Ẹ káalẹ́', 'Good evening (4 PM onward / arrival night)', 'Óò, ẹ kùrọ̀lẹ́ / ẹ káalẹ́'],
        ['Ó dàárọ̀', 'Good night (parting to sleep)', 'Àmín, ká sùn re / Ó dàárọ̀'],
        ['Ẹ kú iṣẹ́', 'Well done at work!', 'Óò, ẹ ṣé / A dúpẹ́ o'],
        ['Ẹ kú ọjọ́ mẹ́ta', 'Long time no see!', 'Awa náà nìyẹn o / Ẹ ṣé'],
        ['Ẹ kú ewu ọmọ', 'Congrats on safe childbirth!', 'Óò, ẹ ṣé; a dúpẹ́'],
      ],
    },
    diagram: {
      title: 'Yoruba Ọmọlúàbí Greeting Checklist',
      ascii: `[Notice Elder / Neighbour] -> [1. Remove Earphones/Cap + Smile] -> [2. Boys: Dọ̀bálẹ̀ / Girls: Kúnlẹ̀]\n                                                                            |\n                                 [3. Speak Polite "Ẹ káàárọ̀ / Ẹ kú iṣẹ́..."] -> [4. Wait for Warm Blessing!]`,
      description: 'Combining respectful eye contact, traditional posture, and polite "Ẹ" phrasing embodies Ọmọlúàbí character.',
    },
    workedExamples: [
      {
        problem: 'Tolu enters his grandfather’s sitting room at 7:30 PM carrying a gift, greets respectfully, chats briefly, then rises to go sleep at 9:30 PM. Give the exact two distinct evening/night greetings he must use—avoiding the classic arrival/bedtime mix-up!',
        steps: [
          'Step 1 (Arrival at 7:30 PM): Greet warmly while prostrating -> "Ẹ káalẹ́, Bàbá Àgbà!" ("Good evening upon arriving").',
          'Step 2 (Parting to Sleep at 9:30 PM): Say -> "Ó dàárọ̀, Bàbá Àgbà!" ("Good night / May we wake well till morning").',
        ],
        answer: 'Use "Ẹ káalẹ́" upon arriving at night, and "Ó dàárọ̀" strictly when parting for sleep.',
      },
      {
        problem: 'Match the best Yoruba greeting to: (a) Your classmate’s elder sister just passed her JAMB nursing exam; (b) You meet your school’s security guard during dusty chilly January Harmattan.',
        steps: [
          '(a) Success / Congratulations -> "Ẹ kú oríire!" (Congratulations on good fortune!).',
          '(b) Chilly Harmattan + Guard Duty -> "Ẹ káàárọ̀, ẹ kú ọyẹ́, ẹ kú iṣẹ́!" (Good morning, well done through Harmattan & work!).',
        ],
        answer: '(a) "Ẹ kú oríire!"; (b) "Ẹ kú ọyẹ́, ẹ kú iṣẹ́!"',
      },
    ],
    keyPoints: [
      'Clock greetings: Ẹ káàárọ̀ (morning), Ẹ káàsán (afternoon), Ẹ kùrọ̀lẹ́/Ẹ káalẹ́ (evening), Ó dàárọ̀ (good night).',
      'Always address elders with honorific plural "Ẹ" (not singular "O") alongside Ìdọ̀bálẹ̀ (male) or Ìkúnlẹ̀ (female).',
      'Occupational & weather phrases ("Ẹ kú iṣẹ́", "Ẹ kú ọyẹ́", "Ẹ kú òjò") express empathetic care.',
      '"Ẹ kú oríire" congratulates success; "Ẹ kú àṣẹ̀hìndè" consoles bereaved families.',
      'Polite greeting reflects genuine Ọmọlúàbí upbringing.',
    ],
    topicSummary:
      'Yoruba greetings (Ìkíni) transform everyday time, seasons, work, and milestones into respectful Ọmọlúàbí bonds strengthened by traditional postures and honorific phrasing.',
    practiceQuestions: [
      { question: 'Differentiate "Ẹ káalẹ́" and "Ó dàárọ̀" by exact time and context of use.', answer: '"Ẹ káalẹ́" greets someone upon meeting/arriving in the evening/night; "Ó dàárọ̀" bids good night when parting to go to sleep.', explanation: 'Never say "Ó dàárọ̀" when walking into an uncle’s house at 8 PM!' },
      { question: 'Define "Ìdọ̀bálẹ̀" and "Ìkúnlẹ̀" and explain what both express in Yoruba culture.', answer: 'Ìdọ̀bálẹ̀ is full chest-down male prostration and Ìkúnlẹ̀ is graceful two-knee female kneeling—both expressing humble respect toward elders and parents.', explanation: 'Core behavioral hallmark of an Ọmọlúàbí.' },
      { question: 'Write appropriate polite Yoruba greetings for: (a) Cold Harmattan weather, (b) Long time no see, (c) Welcome home.', answer: '(a) Ẹ kú ọyẹ́, (b) Ẹ kú ọjọ́ mẹ́ta, (c) Ẹ káàbọ̀.', explanation: 'Standard cultural fluency.' },
      { question: 'Why should students say "Ẹ ṣé" instead of "O ṣé" to their school teacher?', answer: '"Ẹ" functions as the honorific plural/respect pronoun for seniors and elders, whereas "O" suits only younger ones or close peers.', explanation: 'Grammar encodes social respect directly.' },
      { question: 'Give the special salutation exclusively reserved for Yoruba traditional Kings (Obas).', answer: '"Kábíyèsí!" ("Your Highness whose authority stands unquestioned").', explanation: 'Often paired with "Kí adé pẹ́ lórí, kí bàtà pẹ́ lẹ́sẹ̀" (May the crown endure!).' },
      { question: 'Translate "Ẹ kú iṣẹ́" and explain why workers love hearing it.', answer: '"Well done at your work!"; it honours the dignity of manual/office labour warmly rather than ignoring workers.', explanation: 'Builds instant friendly rapport.' },
    ],
  },
  {
    id: 'ng-yor-t1-s3',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'First Term',
    order: 4,
    title: 'Onka Yoruba (Numbers 1–100)',
    summary:
      'Indigenous base-20 (vigesimal) counting mechanics: 1–10 (Oókan–Ẹ̀wá), 11–14 (+lá: Óókànlá–Ẹ̀rìnlá), 15–19 (20 minus 5..1: Àrúndínlógún–Oókàndínlógún), tens (Ogún 20, Ọgbọ̀n 30, Ogójì 40, Àádọ́ta 50, Ọgọ́ta 60, Ọgọ́rùn-ún 100), plus "-dín-" subtract vs "-lé-" add!',
    readMinutes: 18,
    notes: [],
    introduction:
      'Hold on—mathematics meets Yoruba linguistics! While English counts purely in base-10, traditional Yoruba counting ("Ònkà Yorùbá") uses an ingenious BASE-20 (Vigesimal) calendar-market system built on addition ("lé" = plus) up to 4 AND subtraction ("dín" = minus) from the next multiple of 5 or 10 above 4! So 16 is literally "20 minus 4" (Ẹẹ́rìndínlógún), and 50 is "60 minus 10" (Àádọ́ta)!',
    definitions: [
      { term: 'Ònkà Yorùbá (1–10 Core)', meaning: 'Oókan (1), Èjì (2), Ẹ̀ta (3), Ẹ̀rin (4), Àrún (5), Ẹ̀fà (6), Èje (7), Ẹ̀jọ (8), Ẹ̀sán (9), Ẹ̀wá (10).' },
      { term: '"-Lá" (+10 Pattern: 11–14)', meaning: 'Adding suffix "-lá" (short for lé ẹ̀wá = plus 10): Óókànlá (11), Èjìlá (12), Ẹ̀tàlá (13), Ẹ̀rìnlá (14).' },
      { term: '"-Dínlógún" (20 Minus Pattern: 15–19)', meaning: 'Subtracting ("dín" = less than "lógún" = 20): Àrúndínlógún (15 = 20−5), Ẹẹ́rìndínlógún (16 = 20−4), Ẹẹ́tàdínlógún (17 = 20−3), Eéjìdínlógún (18 = 20−2), Oókàndínlógún (19 = 20−1).' },
      { term: 'Ogún, Ọgbọ̀n & Multiples of 20', meaning: 'Ogún (20), Ọgbọ̀n (30), Ogójì (40 = 20×2), Ọgọ́ta (60 = 20×3), Ọgọ́rin (80 = 20×4), Ọgọ́rùn-ún (100 = 20×5)!' },
      { term: '"Àádọ́-" Odd Tens (50, 70, 90)', meaning: 'Subtracting 10 from the NEXT 20-multiple: Àádọ́ta (50 = 60−10), Àádọ́rin (70 = 80−10), Àádọ́rùn-ún (90 = 100−10)!' },
    ],
    formulas: [
      { label: 'Core Vigesimal Math Rule (Units 1–9)', expression: 'Ends in 1,2,3,4 -> ADD (-lé-) to previous 10  (e.g. 22 = Eéjìlélógún = 20+2)\nEnds in 5,6,7,8,9 -> SUBTRACT (-dín-) from NEXT 10!  (e.g. 27 = Ẹẹ́tàdínlọ́gbọ̀n = 30−3)', notes: 'Wait: Always test whether the last digit is 1–4 (+ lé) OR 5–9 (- dín)!' },
      { label: 'Adjectival Counting Forms ("Mẹ́...")', expression: 'Abstract: 1=Oókan, 2=Èjì, 3=Ẹ̀ta...  |  Counting Objects ("Books 3"): "Ìwé MẸ́TA" (M-prefix: kan, méjì, mẹ́ta, mẹ́rin, márùn-ún...)', notes: 'Put counting adjectives AFTER the noun in Yoruba ("Ọmọ mẹ́rin" = 4 children; use "ọ̀kan" / "kan" for 1)!' },
    ],
    sections: [
      {
        heading: 'Decoding 1 to 20 and Even vs Odd Tens Up to 100',
        paragraphs: [
          'Every Yoruba student learns the 1–10 spine rapidly: Oókan (1), Èjì (2), Ẹ̀ta (3), Ẹ̀rin (4), Àrún (5), Ẹ̀fà (6), Èje (7), Ẹ̀jọ (8), Ẹ̀sán (9), Ẹ̀wá (10). From 11 to 14 simply attach "-lá" ("on top of ten"): Óókànlá (11), Èjìlá (12), Ẹ̀tàlá (13), Ẹ̀rìnlá (14).',
          'At 15 ("Àrúndínlógún" = 5 less than 20!), counting pivots backward from Ogún (20): 16 (20−4 = Ẹẹ́rìndínlógún), 17 (20−3 = Ẹẹ́tàdínlógún), 18 (20−2 = Eéjìdínlógún), 19 (20−1 = Oókàndínlógún), and 20 = Ogún! Above 20, learn the tens staircase: 30 = Ọgbọ̀n, 40 = Ogójì (20×2), 50 = Àádọ́ta (60−10), 60 = Ọgọ́ta (20×3), 70 = Àádọ́rin (80−10), 80 = Ọgọ́rin (20×4), 90 = Àádọ́rùn-ún (100−10), 100 = Ọgọ́rùn-ún (20×5)!',
        ],
      },
      {
        heading: 'Building Any Number Between 21 and 99 Effortlessly',
        paragraphs: [
          'To construct ANY number like 43 or 68 systematically: check its final digit! Since 43 ends in 3 (1..4), ADD 3 onto 40 (Ogójì) using "-lé-": Ẹẹ́tàlélógójì (3 + 40 = 43)! Since 68 ends in 8 (5..9), SUBTRACT (10 − 8 = 2) from the NEXT ten, 70 (Àádọ́rin), using "-dín-": Eéjìdínláàádọ́rin (70 − 2 = 68)!',
          'Note that in everyday cash/market buying ("Mẹ́...") we say "Owó méjì", "Ìwé mẹ́wàá" (10 books), "Ọmọ ogún" (20 children—note from 20 upward, NO "m-" prefix is needed!).',
        ],
      },
    ],
    typesList: [
      { name: 'Units 1–10 & 11–14 (+lá)', description: 'Oókan–Ẹ̀wá + 11–14 adding to 10 (Óókànlá, Èjìlá, Ẹ̀tàlá, Ẹ̀rìnlá).', example: '12 = Èjìlá.' },
      { name: 'Tens Staircase (20–100)', description: '20 (Ogún), 30 (Ọgbọ̀n), Even 20-multiples (Ogójì, Ọgọ́ta, Ọgọ́rin, Ọgọ́rùn-ún) & Odd 10-less (Àádọ́ta, Àádọ́rin, Àádọ́rùn-ún).', example: '20 × 4 = Ọgọ́rin (80).' },
      { name: 'Compound +lé (1..4) / -dín (5..9)', description: 'Add 1–4 above a multiple of ten; subtract 5 down to 1 below the next multiple of ten.', example: '35 = Àrúndínlógójì (40 − 5).' },
    ],
    characteristics: [
      'Traditional cowrie-shell market counting naturally developed base-20 groupings ("Okòó / Ogún").',
      'Digits 1, 2, 3, 4 ALWAYS use addition ("lé" = plus); digits 5, 6, 7, 8, 9 ALWAYS subtract ("dín" = minus) from the next multiple of 10!',
      'Counting physical objects 2–19 prefixes "m-" (méjì, mẹ́ta... mẹ́ẹ̀dógún), whereas 1 uses "kan/ọ̀kan" and 20+ drops "m-".',
      '30 (Ọgbọ̀n) is unique—neither 20+10 nor 40−10!',
    ],
    advantages: [
      'Trains lightning mental arithmetic (doing subtraction/multiplication effortlessly inside language itself!).',
      'Allows smooth traditional market price communication in Naira and cowries across Yorubaland.',
      'High-frequency WAEC Paper 1 & 2 certainty once the +lé / -dín rule clicks.',
    ],
    disadvantages: [
      'Forgetting whether 55 adds to 50 or subtracts from 60 (Answer: ends in 5 -> 60 − 5 = Àrúndínlọ́gọ́ta!) trips beginners.',
      'Long compound vowel elisions look intimidating before seeing the underlying math formula.',
      'Modern urban youth sometimes switch lazily into English numbers above 20.',
    ],
    table: {
      title: 'Yoruba Tens Reference Table (10–100)',
      headers: ['Number', 'Yoruba Name', 'Base-20 Mental Formula'],
      rows: [
        ['10', 'Ẹ̀wá', 'Base ten anchor'],
        ['20', 'Ogún', 'Base twenty (20 × 1)'],
        ['30', 'Ọgbọ̀n', 'Unique 30 root'],
        ['40', 'Ogójì', '20 × 2 (Ogún méjì)'],
        ['50', 'Àádọ́ta', '60 − 10 (Ẹ̀wá dín ní ọgọ́ta)'],
        ['60', 'Ọgọ́ta', '20 × 3 (Ogún mẹ́ta)'],
        ['70', 'Àádọ́rin', '80 − 10 (Ẹ̀wá dín ní ọgọ́rin)'],
        ['80', 'Ọgọ́rin', '20 × 4 (Ogún mẹ́rin)'],
        ['90', 'Àádọ́rùn-ún', '100 − 10 (Ẹ̀wá dín ní ọgọ́rùn-ún)'],
        ['100', 'Ọgọ́rùn-ún', '20 × 5 (Ogún márùn-ún)'],
      ],
    },
    diagram: {
      title: 'Decision Rule for Any Two-Digit Yoruba Number (21–99)',
      ascii: `Take Number N (e.g. 42 or 57) -> Look at LAST Digit!\n   |-- Last digit is 1, 2, 3, or 4 ---> [Unit] + LÉ + [Previous Ten] (42 = 2 + lé + Ogójì)\n   |-- Last digit is 5, 6, 7, 8, or 9 -> [10 - Last Digit] + DÍN + [Next Ten] (57 = 3 + dín + Ọgọ́ta!)`,
      description: 'Checking just the final digit tells you instantly whether to ADD upward (-lé-) or SUBTRACT downward (-dín-)!',
    },
    workedExamples: [
      {
        problem: 'Construct standard Yoruba names step by step for (a) 34 and (b) 76.',
        steps: [
          '(a) 34 ends in 4 (range 1–4) -> ADD 4 onto 30 (Ọgbọ̀n): Ẹ̀rin (4) + lé (plus) + Ọgbọ̀n (30) -> Ẹẹ́rìnlélọ́gbọ̀n!',
          '(b) 76 ends in 6 (range 5–9) -> SUBTRACT from next ten 80 (Ọgọ́rin): 80 − 76 = 4 (Ẹ̀rin) -> Ẹ̀rin (4) + dín (less) + Ọgọ́rin (80) -> Ẹẹ́rìndínlọ́gọ́rin!',
        ],
        answer: '34 = Ẹẹ́rìnlélọ́gbọ̀n; 76 = Ẹẹ́rìndínlọ́gọ́rin.',
      },
      {
        problem: 'Decode these two Yoruba numbers back into Arabic digits: (a) "Eéjìdínláàádọ́ta" and (b) "Oókànlélọ́gọ́ta".',
        steps: [
          '(a) Break down: Eéjì (2) + dín (minus from) + Àádọ́ta (50) = 50 − 2 = 48!',
          '(b) Break down: Oókàn (1) + lé (added onto) + Ọgọ́ta (60) = 60 + 1 = 61!',
        ],
        answer: '(a) 48; (b) 61.',
      },
    ],
    keyPoints: [
      'Traditional Yoruba counts in base-20 (vigesimal): 20 (Ogún), 40 (Ogójì), 60 (Ọgọ́ta), 80 (Ọgọ́rin), 100 (Ọgọ́rùn-ún).',
      'Odd tens 50, 70, 90 subtract 10 from the next multiple of 20: Àádọ́ta, Àádọ́rin, Àádọ́rùn-ún.',
      'Numbers ending in 1–4 ADD onto the lower ten ("-lé-"); numbers ending in 5–9 SUBTRACT from the next higher ten ("-dín-").',
      'Numbers 11–14 add "-lá" (Óókànlá to Ẹ̀rìnlá); 15–19 subtract from 20 ("-dínlógún").',
      'Use "m-" adjectival forms after nouns for 2–19 objects (e.g., Ìwé mẹ́ta = 3 books).',
    ],
    topicSummary:
      'Yoruba vigesimal counting (Ònkà 1–100) weaves mental addition (-lé-) for digits 1–4 and subtraction (-dín-) for digits 5–9 around multiples of 20 effortlessly.',
    practiceQuestions: [
      { question: 'Write standard Yoruba numbers for 11, 14, 15, 19, and 20.', answer: '11 = Óókànlá, 14 = Ẹ̀rìnlá, 15 = Àrúndínlógún, 19 = Oókàndínlógún, 20 = Ogún.', explanation: 'Pivots cleanly from addition to subtraction at 15.' },
      { question: 'List all Yoruba tens from 30 through 100: 30, 40, 50, 60, 70, 80, 90, 100.', answer: 'Ọgbọ̀n (30), Ogójì (40), Àádọ́ta (50), Ọgọ́ta (60), Àádọ́rin (70), Ọgọ́rin (80), Àádọ́rùn-ún (90), Ọgọ́rùn-ún (100).', explanation: 'Odd tens subtract 10 from the next even twenty-multiple.' },
      { question: 'Translate into digits: (a) Àrúndínlọ́gbọ̀n, (b) Ẹẹ́tàlélógójì, (c) Oókàndínlọ́gọ́rùn-ún.', answer: '(a) 30 − 5 = 25; (b) 40 + 3 = 43; (c) 100 − 1 = 99.', explanation: 'Spot "-dín-" (minus) vs "-lé-" (plus) immediately.' },
      { question: 'Write in standard Yoruba: (a) 22, (b) 55, (c) 88.', answer: '(a) Eéjìlélógún (20+2), (b) Àrúndínlọ́gọ́ta (60−5), (c) Eéjìdínláàádọ́rùn-ún (90−2).', explanation: 'Digits 1–4 add; digits 5–9 subtract from next ten.' },
      { question: 'Translate into Yoruba noun-number phrases: "Five oranges" and "One book".', answer: '"Ọsàn márùn-ún" and "Ìwé kan" (notice numbers sit AFTER the noun in Yoruba!).', explanation: 'Use M-prefix counting forms for 2–19 objects.' },
      { question: 'Explain mathematically why 50 is called "Àádọ́ta" while 60 is called "Ọgọ́ta".', answer: 'Ọgọ́ta means "3 twenties" (20 × 3 = 60); Àádọ́ta means "10 less than 60" (60 − 10 = 50).', explanation: 'True vigesimal base-20 structure.' },
    ],
  },
  {
    id: 'ng-yor-t1-s4',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'First Term',
    order: 5,
    title: 'Oro-Oruko & Oro-Aropo (Nouns/Pronouns)',
    summary:
      'Ọ̀rọ̀-Orúkọ (Concrete, Abstract, Proper, Collective Nouns & V-prefix derivation like alá-/oní-/àì-) and Ọ̀rọ̀-Arọ́pò Orúkọ (Subject/Object/Possessive Pronouns + Polite Plural Ẹ/Wọ́n).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Look closely at EVERY pure Yoruba noun ("Ọ̀rọ̀-Orúkọ"): ilé (house), ọmọ (child), ìfẹ́ (love), àlàáfíà (peace), olùkọ́ (teacher), bàbá (father)—notice almost EVERY vowel-initial noun begins on a VOWEL, and many derive straight from verbs using prefixes like "oní-", "olù-", or "àì-"! Pairing nouns cleanly with Subject, Object, and Honorific Pronouns ("Ẹ" and "Wọ́n") builds sharp, mistake-free Yoruba grammar.',
    definitions: [
      { term: 'Ọ̀rọ̀-Orúkọ (Noun)', meaning: 'Word naming a person, animal, place, concrete object, event, or abstract quality (e.g., Ade, Èkó, àga, ayọ̀).' },
      { term: 'Ọ̀rọ̀-Arọ́pò Orúkọ (Pronoun)', meaning: 'Short grammatical word replacing a noun smoothly to prevent clumsy repetition (e.g., Mo, O, Ó, A, Ẹ, Wọ́n).' },
      { term: 'Arọ́pò-Orúkọ Aláṣà / Olùwà (Subject Pronouns)', meaning: 'Short pronouns acting BEFORE verbs as doers: Mo (I), O (You sg.), Ó (He/She/It), A (We), Ẹ (You pl./polite), Wọ́n (They/polite).' },
      { term: 'Àfòmọ́ Ìbẹ̀rẹ̀ (Noun-Forming Prefixes)', meaning: 'Morphemes added before verbs to create new nouns—like "oní-/on-" (owner: oníṣòwò = trader), "àì-" (absence: àìsàn = sickness), and "ì-" (process: ìfé = love).' },
      { term: 'Honorific Plural Pronouns (Ẹ & Wọ́n)', meaning: 'Plural 2nd-person "Ẹ" (You) and 3rd-person "Wọ́n" (They) used respectfully even for ONE elder, parent, teacher, or Oba!' },
    ],
    formulas: [
      { label: 'Three Pronoun Slots in a Sentence', expression: 'Subject (Olùwà: Mo/O/Ó/A/Ẹ/Wọ́n)  +  Verb  +  Object (Àbọ̀: mi/ọ/ẹ/un/wa/yín/wọn)', notes: 'Wait: Note 3rd-person singular object changes vowel smoothly matching the verb! ("Mo rí I", "Mo fẹ́ Ẹ", "Mo mọ̀ Ọ́", "Mo lù Ú"!)' },
      { label: 'Yoruba Noun Derivation Power', expression: 'ì- + fẹ́ (love verb) -> ìfẹ́ (Love noun)   |   oní- + ilé -> onílé (Landlord)   |   àì- + sùn -> àìsùn (Sleeplessness)', notes: 'Vowel-initial nouns never begin with a consonant except personal/loan words like Bọ́lá or Títí!' },
    ],
    sections: [
      {
        heading: 'Classification and Word-Building of Yoruba Nouns',
        paragraphs: [
          'Yoruba classifies nouns naturally: Orúkọ Àdánidá/Àpèjẹ (Proper names: Ìbàdàn, Adé, Ọya), Àfojúrí (Concrete tangible nouns: ewé, àga, ajá), Àìfojúrí (Abstract feelings: ìbànújẹ́, ìfẹ́, ìrètí), and Àkójọ (Collective groups: ẹgbẹ́, àwùjọ, agbo).',
          'Remarkably productive noun prefixes let you grow vocabulary endlessly from known verbs: "a-" makes agent nouns ("apẹja" = fisherman from pa + ẹja!), "oní-/olù-" makes owners/doers ("olùkọ́" = teacher; "onímọ́tò" = driver), "àì-" makes negatives ("àìsàn" = illness = not-well!), and "ì-" creates abstract nouns ("ìgbọ́ràn" = obedience).',
        ],
      },
      {
        heading: 'Subject, Object, Emphatic, and Possessive Pronouns',
        paragraphs: [
          'Short Yoruba pronouns NEVER appear completely interchangeably! Distinguish Short Subject forms (Mo, O, Ó, A, Ẹ, Wọ́n—used inside regular statements like "Wọ́n ti dé") from Long Emphatic/Focus pronouns (Èmi, Ìwọ, Òun, Àwa, Ẹ̀yin, Àwọn—used with "ni" focus like "ÈMI ni mo kọ ọ́!" = It was I who wrote it!).',
          'Possessives sit cleanly AFTER the owned noun: ilé MI (my house), bàbá RẸ (your father), ìwé RẸ̀ (his/her book), ilé WA (our house), ilé YÍN (your pl./polite), ilé WỌN (their/elder’s house).',
        ],
      },
    ],
    typesList: [
      { name: 'Noun Categories', description: 'Proper (Orúkọ pàtó), Concrete (Àfojúrí), Abstract (Àìfojúrí), Derived (-ì / -àì / -oní / -olù).', example: 'Ìgbàgbọ́ (Faith) = ì + gbà + gbọ́.' },
      { name: 'Short Subject Pronouns', description: 'Mo (I), O (You sg), Ó (He/She/It), A (We), Ẹ (You pl/polite), Wọ́n (They/Polite elder).', example: 'Wọ́n ti dé = They (or Elder Mother/Father) have arrived!' },
      { name: 'Long Emphatic Pronouns', description: 'Èmi, Ìwọ, Òun, Àwa, Ẹ̀yin, Àwọn.', example: 'Àwa ni a kọrin = WE were the ones who sang!' },
    ],
    characteristics: [
      'Most unborrowed Yoruba common nouns start strictly with a vowel (a, e, ẹ, i, o, ọ, u).',
      'Unlike English ("he" vs "she"), Yoruba 3rd-person singular "Ó / Òun" is completely gender-neutral!',
      'Honorific respect shifts 2nd/3rd singular elders respectfully into "Ẹ" (You) and "Wọ́n" (They).',
      '3rd-person singular short Object copies the exact final vowel of the preceding verb on a High (Mi) tone!',
    ],
    advantages: [
      'Gender-neutral "Ó" simplifies grammar cleanly without awkward he/she slips.',
      'Prefix derivation (oní-, olù-, àì-, a-) unlocks hundreds of professional words from simple root verbs.',
      'Distinct Short vs Emphatic pronouns add crisp rhetorical focus in storytelling.',
    ],
    disadvantages: [
      'Dropping vowel-copying on 3rd-singular objects ("Mo rí *òun" instead of "Mo rí i") sounds unnatural.',
      'Using casual "O" or "Ó" when speaking about one’s parents or teachers violates cultural etiquette ("Wọ́n").',
      'Confusing "rẹ" (Mid = your) with "rẹ̀" (Low = his/her) swaps possession completely!',
    ],
    table: {
      title: 'Complete Yoruba Personal Pronoun Grid (Arọ́pò Orúkọ)',
      headers: ['Person', 'Short Subject', 'Emphatic (Focus)', 'Possessive ("Book ___")'],
      rows: [
        ['1st Singular (I / Me)', 'Mo (Mo lọ)', 'Èmi (Èmi ni)', 'Ìwé mi (My book)'],
        ['2nd Singular (You — peer)', 'O (O lọ)', 'Ìwọ (Ìwọ ni)', 'Ìwé rẹ (Your book)'],
        ['3rd Singular (He/She/It)', 'Ó (Ó lọ)', 'Òun (Òun ni)', 'Ìwé rẹ̀ (His/Her book)'],
        ['1st Plural (We / Us)', 'A (A lọ)', 'Àwa (Àwa ni)', 'Ìwé wa (Our book)'],
        ['2nd Plural / Polite Elder', 'Ẹ (Ẹ lọ)', 'Ẹ̀yin (Ẹ̀yin ni)', 'Ìwé yín (Your pl./polite book)'],
        ['3rd Plural / Polite Elder', 'Wọ́n (Wọ́n lọ)', 'Àwọn (Àwọn ni)', 'Ìwé wọn (Their/Elder’s book)'],
      ],
    },
    diagram: {
      title: 'Derived Yoruba Nouns From Verbs (Àfòmọ́ Ìbẹ̀rẹ̀)',
      ascii: `Verb Root [kọ́ (teach/learn)]  --Prefix olù--->  [olùkọ́] (Teacher)\nVerb Root [sàn (healthy)]      --Prefix àì---->  [àìsàn] (Sickness)\nVerb Root [ṣe (do)] + owó      --Prefix oní--->  [oníṣòwò] (Trader)`,
      description: 'Prefixes turn crisp one-syllable Yoruba verbs into rich abstract, agent, and professional nouns seamlessly.',
    },
    workedExamples: [
      {
        problem: 'Replace the underlined noun phrases cleanly using Yoruba Pronouns: (a) "Ìyá mi ti kúrò ní ilé." (Polite Elder Mother has left home); (b) "Bàbá fún Bọ́lá ní owó." (Father gave Bola money).',
        steps: [
          'Sentence (a): "Ìyá mi" (My mother = respected elder!) MUST take polite 3rd-person honorific "Wọ́n", NOT casual "Ó" -> "Wọ́n ti kúrò ní ilé."',
          'Sentence (b): "Bàbá" -> "Wọ́n" (or Ó if neutral story); "Bọ́lá" sits AFTER preposition/verb "fún" -> 3rd-person vowel copy of "fún" is "un" with high tone "ún"! -> "Wọ́n fún un ní owó."',
        ],
        answer: '(a) "Wọ́n ti kúrò ní ilé." (b) "Wọ́n fún un ní owó."',
      },
      {
        problem: 'Form three new Yoruba nouns by applying prefixes ("àì-", "oní-", "a-") onto verbs/nouns: (1) mọ̀ (know), (2) bàtà (shoe), (3) kọ̀wé (write).',
        steps: [
          '1. àì- (negation) + mọ̀ (know) -> àìmọ̀ (ignorance).',
          '2. oní- (owner/seller) + bàtà (shoe) -> oníbàtà / alábàtà (shoe seller / owner).',
          '3. a- (agent) + kọ̀wé (write) -> akọ̀wé (secretary / clerk!).',
        ],
        answer: 'àìmọ̀ (ignorance), oníbàtà (shoe seller), akọ̀wé (clerk/secretary).',
      },
    ],
    keyPoints: [
      'Ọ̀rọ̀-Orúkọ names concrete, abstract, proper, and collective entities—usually beginning with a vowel.',
      'Verb prefixes (ì-, àì-, a-, oní-/olù-) form huge numbers of derived Yoruba nouns cleanly.',
      'Yoruba pronouns separate Short Subject (Mo/O/Ó/A/Ẹ/Wọ́n), Long Emphatic (Èmi/Ìwọ/Òun...), and Possessive forms.',
      'Gender-neutral "Ó/Òun" covers he, she, and it equally; always use "Ẹ" and "Wọ́n" respectfully for elders.',
      'Check tone marks between "rẹ" (Mid = your) and "rẹ̀" (Low = his/her)!',
    ],
    topicSummary:
      'Understanding Yoruba noun classes, productive prefix derivation, and the exact distinction across subject, emphatic, possessive, and honorific pronouns produces natural, respectful grammar.',
    practiceQuestions: [
      { question: 'Give two Yoruba examples each of Concrete Nouns (Àfojúrí), Abstract Nouns (Àìfojúrí), and Proper Nouns (Orúkọ pàtó).', answer: 'Concrete: àga (chair), ìwé (book); Abstract: ìfẹ́ (love), àlàáfíà (peace); Proper: Ìbàdàn, Adétólá.', explanation: 'Most common nouns begin on a vowel.' },
      { question: 'List all six Short Subject Pronouns and all six Emphatic Focus Pronouns in Yoruba.', answer: 'Short: Mo, O, Ó, A, Ẹ, Wọ́n; Emphatic: Èmi, Ìwọ, Òun, Àwa, Ẹ̀yin, Àwọn.', explanation: 'Emphatic pronouns pair naturally with "ni" focus sentences.' },
      { question: 'Explain the crucial tonal difference between "ọmọ rẹ" and "ọmọ rẹ̀".', answer: '"ọmọ rẹ" (Mid/Re) = YOUR child; "ọmọ rẹ̀" (Low/Do) = HIS or HER child.', explanation: 'Missing low tone swaps second person to third person!' },
      { question: 'Why should a Yoruba speaker say "Wọ́n ti dé" when referring to one respected grandmother arriving alone?', answer: '"Wọ́n" serves as the honorific plural pronoun showing deep respect toward parents, teachers, and elders.', explanation: 'Cultural respect built right into pronoun choice.' },
      { question: 'Form nouns using prefixes "oní-/olù-", "a-", and "àì-" from roots: gba (save/help), jà (fight), and gbọ́ràn (obey).', answer: 'olùgbàlà (saviour) / oní-, ajà (fighter), and àìgbọ́ràn (disobedience).', explanation: 'Prefix derivation expands writing rapidly.' },
      { question: 'Complete the 3rd-person singular object vowel copy cleanly: "Mo rí ___ (him)" and "Mo pè ___ (her)".', answer: '"Mo rí i" (copies í) and "Mo pè é" (copies é).', explanation: 'Short 3rd-singular object matches the verb’s final vowel with high tone.' },
    ],
  },
  {
    id: 'ng-yor-t1-s5',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'First Term',
    order: 6,
    title: 'Oro-Ise & Oro-Apejuwe (Verbs/Adjectives)',
    summary:
      'Ọ̀rọ̀-Ìṣe (Action Verbs, Transitive/Intransitive, Splitting Verbs like "gbà gbọ́", Serial Verb Constructions, Tense markers ti/ń/yóò) and Ọ̀rọ̀-Àpèjúwe (Adjectives & Reduplicated Adjectives).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every Yoruba sentence pulses around its VERB ("Ọ̀rọ̀-Ìṣe")—most built cleanly from just ONE crisp consonant-vowel syllable like lọ (go), jẹ (eat), rí (see), or sùn (sleep)! Unlike English, Yoruba verbs NEVER change endings like "-ed" or "-ing"—instead clever pre-verbal tense markers ("ti", "ń", "yóò/máa") and "Splitting Verbs" carry rich action effortlessly alongside vivid Adjectives ("Ọ̀rọ̀-Àpèjúwe") sitting strictly AFTER nouns!',
    definitions: [
      { term: 'Ọ̀rọ̀-Ìṣe (Verb)', meaning: 'Action or state word powering a clause—classically one CV syllable (lọ, wá, jẹ, mu) or compound verb.' },
      { term: 'Atọ́ka Àsìkò (Pre-Verbal Tense/Aspect Markers)', meaning: 'Invariant markers placed BEFORE verbs showing time: "ti" (past/perfective), "ń" (ongoing continuous), and "yóò / á / máa" (future/habitual).' },
      { term: 'Ọ̀rọ̀-Ìṣe Agbàbọ̀ vs Aláìgbàbọ̀', meaning: 'Transitive verbs taking a direct object ("jẹ iṣu" = eat yam) vs Intransitive verbs needing none ("sùn" = sleep, "rẹ́rìn-ín" = laugh).' },
      { term: 'Ọ̀rọ̀-Ìṣe Ẹlẹ́là (Splitting Verbs)', meaning: 'Two-part compound verbs that split cleanly to hug their object right inside the middle ("bà ... jẹ́" = spoil; "gbà ... gbọ́" = believe)!' },
      { term: 'Ọ̀rọ̀-Àpèjúwe (Adjective)', meaning: 'Descriptive qualifier placed STRICTLY AFTER the noun it describes ("aṣọ funfun" = white cloth, "ilé gíga" = tall house).' },
    ],
    formulas: [
      { label: 'Three Core Pre-Verbal Tense Templates', expression: 'Completed (ti): Mo TI jẹun  |  Ongoing (ń): Mo Ń jẹun  |  Future (yóò / á / máa): Màá / Mo YÓÒ jẹun', notes: 'Wait: Note "Mo + á" contracts naturally to "Màá", and negative past "kò / ò" replaces nothing onto the verb ending!' },
      { label: 'Splitting Verb Pattern (Ọ̀rọ̀-Ìṣe Ẹlẹ́là)', expression: 'bà + [Object] + jẹ́   ==>   "Ọmọ náà bà àga jẹ́" (The child broke the chair!)', notes: 'NEVER say *"Ọmọ náà bàjẹ́ àga"—transitive splitting verbs ALWAYS sandwich the object inside!' },
    ],
    sections: [
      {
        heading: 'Transitive, Intransitive, Splitting, and Serial Verbs',
        paragraphs: [
          'Core Yoruba verbs stay wonderfully brief and unchanging: "Mo lọ", "O lọ", "Ó lọ" (zero "-s" or "-ed" inflection!). Notice how Splitting Verbs split cleanly around nouns: "gbà" + Adé + "gbọ́" (believe Ade), "tàn" + mí + "jẹ" (deceive me), and "pà" + á + "dẹ́" (meet)!',
          'Yoruba also loves "Serial Verb Constructions" (Ìṣe Tẹ̀léra) chaining quick actions without English "and": "Ó rà á jẹ" (He bought-it ate-it), "Ó mú ìwé wá sílé" (She took book came home = She brought the book home!).',
        ],
      },
      {
        heading: 'Word Order and Vivid Reduplication of Adjectives (Ọ̀rọ̀-Àpèjúwe)',
        paragraphs: [
          'Remember this iron rule: English says "NEW house" (Adj + Noun); Yoruba ALWAYS says "Ilé TUNTUN" (Noun + Adj)! Never write *"tuntun ilé"!',
          'Yoruba colours, sizes, and textures sparkle through poetic reduplication: funfun (white), dúdú (black), pupa (red/yellow), tuntun (new), gbígbóná (hot), tútù (cold), gíga (tall), kúkúrú (short)—and emphatic intensifiers ("fúnfún balau" = snow-white, "dúdú kirikiri" = pitch-black)!',
        ],
      },
    ],
    typesList: [
      { name: 'Simple & Transitive Verbs', description: 'Single-syllable action roots taking objects cleanly ("ra aṣọ", "kọ ìwé", "mu omi").', example: 'Notice high/mid tone verb shifts slightly before pronouns!' },
      { name: 'Splitting & Serial Verbs', description: 'Compound verbs splitting around objects ("bà ... jẹ́", "mú ... wá") and natural verb chains.', example: '"Mú omi fún mi" (Take water give me).' },
      { name: 'Post-Nominal Adjectives', description: 'Descriptive words sitting after nouns (size, colour, quality, age).', example: 'Ọmọ rere (good child), àga gíga (tall chair).' },
    ],
    characteristics: [
      'Yoruba verbs NEVER conjugate endings for singular/plural/past ("lọ" stays "lọ" always!).',
      'Time and aspect come from pre-verbal particles: "ti" (past perfect), "ń" (progressive), "yóò/á" (future).',
      'Adjectives ALWAYS follow the noun they qualify (Noun + Adjective order).',
      'Negation before most verbs uses "kò / ò" ("Mi ò lọ" = I did not go; future negation uses "kò ní").',
    ],
    advantages: [
      'Zero irregular "-ed / went / gone" verb memorization makes Yoruba tenses remarkably clean!',
      'Serial verbs express complex movement actions crisply in few words.',
      'Reduplicated adjectives paint vivid sensory imagery in essays and Aroko compositions.',
    ],
    disadvantages: [
      'Students translating word-for-word from English accidentally put adjectives BEFORE nouns (*"pupa aṣọ" instead of "aṣọ pupa").',
      'Forgetting to split compound verbs like "gbà...gbọ́" or "bà...jẹ́" breaks natural syntax.',
      'Skipping high tone on continuous "ń" mixes up present ongoing vs plain past statements.',
    ],
    table: {
      title: 'Yoruba Tense Markers & Splitting Verb Examples',
      headers: ['Grammar Feature', 'Yoruba Sentence Example', 'English Translation'],
      rows: [
        ['Simple / Past Action', 'Adé jẹ iṣu lánàá.', 'Ade ate yam yesterday.'],
        ['Progressive Ongoing ("ń")', 'Adé ń jẹ iṣu lọ́wọ́lọ́wọ́.', 'Ade is eating yam right now.'],
        ['Completed Action ("ti")', 'Adé ti jẹ iṣu tán.', 'Ade has finished eating yam.'],
        ['Future Tense ("yóò / á")', 'Adé yóò jẹ iṣu lọ́la.', 'Ade will eat yam tomorrow.'],
        ['Splitting Verb ("bà ... jẹ́")', 'Òjò bà aṣọ mi jẹ́.', 'Rain spoiled my clothes.'],
      ],
    },
    diagram: {
      title: 'Word Order Comparison: Yoruba vs English Noun+Adj & Splitting Verb',
      ascii: `Noun + Adjective:   [aṣọ (Noun)] + [tuntun (Adj)]   =  "new cloth" (Reverse of English!)\nSplitting Verb:     [bà (Part 1)] + [ọkọ̀ (Object)] + [jẹ́ (Part 2)]  =  "spoiled the car"`,
      description: 'Keeping adjectives strictly post-nominal and splitting compound verbs around objects ensures natural Standard Yoruba syntax.',
    },
    workedExamples: [
      {
        problem: 'Convert "Wọ́n ṣe iṣẹ́ wọn" (They did their work) cleanly into: (a) Present Ongoing ("are doing"), (b) Completed ("have done"), and (c) Negative ("did not do").',
        steps: [
          '(a) Ongoing -> insert high-tone "ń" right before verb "ṣe": "Wọ́n ń ṣe iṣẹ́ wọn."',
          '(b) Completed -> insert "ti" right before verb "ṣe": "Wọ́n ti ṣe iṣẹ́ wọn."',
          '(c) Negative Past -> insert "kò" before verb (note "Wọ́n kò" contracts naturally to "Wọn ò" or stays formal "Wọ́n kò"): "Wọ́n kò ṣe iṣẹ́ wọn."',
        ],
        answer: '(a) Wọ́n ń ṣe iṣẹ́ wọn; (b) Wọ́n ti ṣe iṣẹ́ wọn; (c) Wọ́n kò ṣe iṣẹ́ wọn.',
      },
      {
        problem: 'Fix the word-order errors in: (a) "Mo rí funfun ajá kan"; (b) "Ọmọ náà gbàgbọ́ bàbá rẹ̀."',
        steps: [
          '(a) Adjective MUST sit AFTER the noun -> swap "funfun" after "ajá": "Mo rí ajá funfun kan."',
          '(b) "gbà...gbọ́" is a transitive splitting verb -> place "bàbá rẹ̀" right inside the split: "Ọmọ náà gbà bàbá rẹ̀ gbọ́."',
        ],
        answer: '(a) "Mo rí ajá funfun kan"; (b) "Ọmọ náà gbà bàbá rẹ̀ gbọ́."',
      },
    ],
    keyPoints: [
      'Ọ̀rọ̀-Ìṣe (verbs) never change word endings—tense/aspect use pre-verbal markers "ti" (done), "ń" (ongoing), and "yóò/á" (future).',
      'Transitive splitting verbs (bà...jẹ́, gbà...gbọ́, tàn...jẹ) sandwich their object right in between both halves.',
      'Serial verbs naturally link consecutive actions ("mú...wá", "rà...jẹ") without extra conjunctions.',
      'Ọ̀rọ̀-Àpèjúwe (adjectives) ALWAYS sit strictly AFTER the nouns they describe (ilé tuntun, aṣọ pupa).',
      'Reduplicated adjectives add vivid poetic clarity across Yoruba writing.',
    ],
    topicSummary:
      'Understanding unchanging Yoruba CV verbs, pre-verbal tense markers (ti/ń/yóò), splitting verbs, and post-nominal adjectives unlocks grammatical accuracy in speech and essays.',
    practiceQuestions: [
      { question: 'Name the three main pre-verbal tense/aspect markers in Yoruba and give one sentence example each.', answer: '"ti" (completed: Mo ti kọ̀wé), "ń" (ongoing: Mo ń kọ̀wé), and "yóò/á" (future: Mo yóò kọ̀wé).', explanation: 'Notice the root verb "kọ̀wé" stays completely unchanged!' },
      { question: 'Correct the Yoruba syntax in: "Mo wọ dúdú bàtà" and "Àga gíga ti fọ́".', answer: 'Swap adjective after noun -> "Mo wọ bàtà dúdú"; second sentence ("Àga gíga ti fọ́" = The tall chair has broken) is ALREADY correct!', explanation: 'Noun always precedes Adjective.' },
      { question: 'Write two clean sentences demonstrating Splitting Verbs ("Ọ̀rọ̀-Ìṣe Ẹlẹ́là") with "bà...jẹ́" and "gbà...gbọ́".', answer: '"Ọmọ náà bà ìwé mi jẹ́" (The child spoiled my book) and "Mo gbà ọ́ gbọ́" (I believe you).', explanation: 'Object sits strictly between both verb parts.' },
      { question: 'Distinguish a Transitive verb (Agbàbọ̀) from an Intransitive verb (Aláìgbàbọ̀) with one Yoruba example each.', answer: 'Transitive takes a direct object ("jẹ àmàlà" = eat amala); Intransitive needs no object ("sùn" = sleep / "sáré" = run).', explanation: 'Mirrors standard universal grammar.' },
      { question: 'Translate smoothly into Yoruba using a Serial Verb: "Bring me cold water!"', answer: '"Mú omi tútù wá fún mi!" (literally Take water cold come give me).', explanation: 'Combines mú + wá + fún cleanly.' },
      { question: 'Make "Wọ́n lọ sí ọjà" (They went to market) negative in Standard Yoruba.', answer: '"Wọ́n kò lọ sí ọjà" (or spoken "Wọn ò lọ sí ọjà").', explanation: 'kò negates verbs cleanly.' },
    ],
  },
  {
    id: 'ng-yor-t1-s6',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'First Term',
    order: 7,
    title: 'Ebi Yoruba (The Family)',
    summary:
      'Yoruba extended kinship system (Ẹbí Àárín / Ẹbí Alájọgbé), family titles (Bàbá, Ìyá, Ẹ̀gbọ́n, Àbúrò, Àná, Àna/Ìyàwó, Bàbá Àgbà), Age seniority discipline, and mutual family welfare.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Try translating "cousin" or "uncle" directly into traditional Yoruba—and you will discover something remarkable! In close-knit Yoruba kinship ("Ẹbí"), your cousin is simply your elder sibling ("Ẹ̀gbọ́n") or younger sibling ("Àbúrò"), and aunts and uncles stand shoulder-to-shoulder beside biological parents to raise, discipline, and support EVERY child inside the shared compound ("Agbo Ilé")!',
    definitions: [
      { term: 'Ẹbí (Family & Extended Lineage)', meaning: 'Warm collective Yoruba kinship network linking parents, children, grandparents, aunts, uncles, and in-laws sharing one compound name and Oríkì.' },
      { term: 'Bàbá & Ìyá (Father & Mother)', meaning: 'Primary parental pillars—supported respectfully by Bàbá Àgbà (Grandfather) and Ìyá Àgbà (Grandmother).' },
      { term: 'Ẹ̀gbọ́n & Àbúrò (Senior vs Junior Sibling)', meaning: 'Gender-neutral age hierarchy terms: Ẹ̀gbọ́n = ANY older brother, sister, or cousin; Àbúrò = ANY younger brother, sister, or cousin!' },
      { term: 'Àkọ́bí & Àbíkẹ́yìn', meaning: 'Àkọ́bí is the firstborn child guiding younger siblings; Àbíkẹ́yìn (Ìkẹ́yìn) is the beloved lastborn baby of the family!' },
      { term: 'Oríkì Ìdílé (Family Praise Lineage)', meaning: 'Traditional poetic ancestral heritage poem preserving noble lineage bravery, home towns, and moral standards.' },
    ],
    formulas: [
      { label: 'Yoruba Kinship Priority Axis', expression: 'Seniority & Mutual Care > Exact Biological Cousin Distance   (Ẹ̀gbọ́n / Àbúrò Cuts Across Cousins Too!)', notes: 'Wait: Even one day older earns respectful "Ẹ̀gbọ́n" courtesy—Yoruba prioritizes age-based harmony over English "brother vs cousin" labels!' },
      { label: 'Three Traditional Family Duties', expression: 'Bàbá (Provides & Protects)  +  Ìyá (Nurtures, Counsels & Manages)  +  Ọmọ (Obeys, Helps & Honours Elderly Parents)', notes: 'In modern homes, spouses partner cooperatively in provision, homework coaching, and elder care cleanly!' },
    ],
    sections: [
      {
        heading: 'Kinship Terminology Inside the Extended Agbo Ilé Compound',
        paragraphs: [
          'Traditional Yoruba architecture clustered related households together inside one extended compound ("Agbo Ilé") led by the oldest respected elder ("Baálé"—not to be confused with "Baálẹ̀", a village chief!). Every adult felt responsible for correcting ANY child seen misbehaving outside—echoing the timeless proverb: "Ọmọ kan kì í gbọ́n ju olúwa rẹ̀ lọ / Bí ọmọ bá ṣe rere, t’ẹbí gbogbo ni" (One good child honours the entire family!).',
          'Know essential kinship names accurately: Bàbá (Father), Ìyá / Màmá (Mother), Ọkọ (Husband), Ìyàwó / Aya (Wife), Ẹ̀gbọ́n (older sibling/cousin), Àbúrò (younger sibling/cousin), Àna (In-law), Ẹ̀gbọ́n/Àbúrò bàbá (Uncle/Aunt on father’s side), and Ìbejì (Twins—often named Táíwò first-taster & Kẹ́hìndé!).',
        ],
      },
      {
        heading: 'Shared Childcare, Seniority Respect, and Conflict Resolution',
        paragraphs: [
          'Seniority is NOT bullying privilege—an Àkọ́bí (firstborn) sets glowing examples, shares snacks fairly with Àbúròs, and protects them, while younger Àbúròs never call elders bare-named without saying "Bùrọ̀dá / Àǹtí" or "Ẹ̀gbọ́n" first!',
          'Whenever marital or inheritance disputes arise, respected senior elders ("Àgbàlagbà") gather calmly inside the compound hall ("Ọ̀dẹ̀dẹ̀") mediating peacefully before conflicts reach hostile public courts—keeping orphans sheltered safely inside extended kin!',
        ],
      },
    ],
    typesList: [
      { name: 'Nuclear & Extended Kin', description: 'Bàbá, Ìyá, Ọmọ (Nuclear) nested inside Agbo Ilé grandparents, uncles, aunts, and in-laws (Àna).', example: 'No orphaned child lacked family care historically.' },
      { name: 'Birth-Order Roles', description: 'Àkọ́bí (firstborn), Ẹ̀gbọ́n (senior), Àbúrò (junior), Àbíkẹ́yìn (lastborn), Ìbejì (Táíwò & Kẹ́hìndé!).', example: 'Notice Yoruba legend considers Kẹ́hìndé older because Táíwò went ahead as scout!' },
      { name: 'Compound Leadership', description: 'Baálé (Head of extended family compound) + Ìyálé (Senior house wife/matriarch).', example: 'Note dot/tone difference: Baálé (house head) ≠ Baálẹ̀ (town ruler)!' },
    ],
    characteristics: [
      'Gender-neutral sibling labels: "Ẹ̀gbọ́n" (older) and "Àbúrò" (younger) divide by AGE, not male/female!',
      'Strict courtesy rule forbids calling older siblings or parents strictly by bare first names.',
      'In Yoruba twin tradition, Táíwò ("Tọ́ ayé wò" = taste the world) arrives first as Kẹ́hìndé’s scout—making Kẹ́hìndé ("came behind") culturally senior!',
      'Lineage Oríkì connects dispersed branches back to shared ancestral virtues.',
    ],
    advantages: [
      'Extended kinship safety net supports unemployed youths, widows, and elderly grandparents seamlessly.',
      'Age-respect training reduces sibling violence and disrespect toward parents/teachers.',
      'Traditional elder family arbitration settles marital/land disputes peacefully without costly lawsuits.',
    ],
    disadvantages: [
      'Unreasonable meddling by toxic in-laws ("Àna") or inheritance greed occasionally fractures peaceful nuclear homes.',
      'Expecting one wealthy cousin to carry thirty idle relatives alone creates burnout ("Black tax" overload).',
      'Seniority misused by an unkind Ẹ̀gbọ́n to bully younger Àbúròs breaches true Ọmọlúàbí care.',
    ],
    table: {
      title: 'Key Yoruba Family & Kinship Terms',
      headers: ['Yoruba Term', 'Exact English Meaning', 'Cultural Note'],
      rows: [
        ['Bàbá / Ìyá', 'Father / Mother', 'Address always with honorific "Ẹ"'],
        ['Bàbá Àgbà / Ìyá Àgbà', 'Grandfather / Grandmother', 'Treasured storytellers & peacemakers'],
        ['Ẹ̀gbọ́n / Àbúrò', 'Older / Younger sibling (or cousin!)', 'Classified by age seniority, not gender'],
        ['Àkọ́bí / Àbíkẹ́yìn', 'Firstborn / Lastborn child', 'Àkọ́bí mentors; Àbíkẹ́yìn cherished gently'],
        ['Táíwò & Kẹ́hìndé', 'First-arriving & Second-arriving Twin', 'Kẹ́hìndé considered elder because Táíwò sent ahead!'],
        ['Àna / Baálé', 'In-law / Compound Family Head', 'Check Baálé (family) vs Baálẹ̀ (town chief)'],
      ],
    },
    diagram: {
      title: 'Nested Yoruba Agbo Ilé Compound Hierarchy',
      ascii: `            [BAÁLÉ & ÌYÁ ÀGBÀ (Grandparents / Compound Elders)]\n                      /                        \\\n          [BÀBÁ & ÌYÁ (Parents)]        [UNCLES / AUNTS & ÀNA]\n              /           \\\n[Ẹ̀GBỌ́N / ÀKỌ́BÍ (Seniors)]  ---> Guides & Protects --->  [ÀBÚRÒ / ÀBÍKẸ́YÌN (Juniors)]`,
      description: 'Authority pairs caring seniority above with warm mutual service and age-based courtesy below.',
    },
    workedExamples: [
      {
        problem: 'Clarify TWO famous cultural nuances every Yoruba exam asks: (a) Why English "brother/sister" splits differently from Yoruba "Ẹ̀gbọ́n/Àbúrò", and (b) Who is culturally senior between Yoruba twins Táíwò and Kẹ́hìndé!',
        steps: [
          '(a) English divides siblings by GENDER (Brother vs Sister) ignoring age; Yoruba divides siblings by AGE SENIORITY ("Ẹ̀gbọ́n" = elder regardless of gender; "Àbúrò" = younger regardless of gender—adding "ọkùnrin/obìnrin" ONLY if gender matters!).',
          '(b) Between Twins: Though Táíwò exits the womb first ("Tọ́ ayé wò" = taste the world), Yoruba tradition considers KẸ́HÌNDÉ ("came behind") the SENIOR twin who sent messenger Táíwò ahead to inspect the earth first!',
        ],
        answer: '(a) Yoruba groups siblings by AGE seniority (Ẹ̀gbọ́n vs Àbúrò) rather than gender; (b) Kẹ́hìndé is honoured as the senior twin!',
      },
      {
        problem: 'Explain the exact difference in spelling and meaning between "Baálé" and "Baálẹ̀".',
        steps: [
          'Word 1: "Baálé" (end vowel "e", high tone ´) = Baba Ilé -> Father/Head of an extended family house/compound.',
          'Word 2: "Baálẹ̀" (sub-dot "ẹ̀", low tone `) = Baba Ilẹ̀ -> Traditional Head/Chief of a rural village or town ward!',
        ],
        answer: 'Baálé = Family household/compound head; Baálẹ̀ = Village/town district chief.',
      },
    ],
    keyPoints: [
      'Ẹbí connects nuclear parents/children smoothly within supportive Agbo Ilé extended compounds.',
      'Ẹ̀gbọ́n (older) and Àbúrò (younger) classify siblings and cousins strictly by AGE seniority.',
      'Never call parents, teachers, or older siblings by bare first names without honorific respect.',
      'Between twins (Ìbejì), Táíwò arrives first as scout while Kẹ́hìndé is traditionally senior.',
      'Baálé leads a family compound, whereas Baálẹ̀ governs a town/village ward.',
    ],
    topicSummary:
      'Rooted in extended Agbo Ilé solidarity, Yoruba kinship builds mutual childcare, age-respectful Ẹ̀gbọ́n/Àbúrò unity, elder conflict mediation, and enduring Oríkì family pride.',
    practiceQuestions: [
      { question: 'Differentiate "Ẹ̀gbọ́n" from "Àbúrò" and state how gender is shown if needed.', answer: '"Ẹ̀gbọ́n" means any older sibling/cousin and "Àbúrò" means any younger sibling/cousin; add "ọkùnrin" (male) or "obìnrin" (female) only when specifying gender.', explanation: 'Yoruba prioritizes seniority directly in grammar.' },
      { question: 'Define "Àkọ́bí", "Àbíkẹ́yìn", and "Àna" in Yoruba family life.', answer: 'Àkọ́bí = firstborn child; Àbíkẹ́yìn = lastborn child; Àna = in-law.', explanation: 'Common kinship terms tested cleanly.' },
      { question: 'Why is Kẹ́hìndé regarded as older than Táíwò in Yoruba twin tradition?', answer: 'Yoruba custom views Kẹ́hìndé as the wiser senior twin who sent younger Táíwò ahead to "taste the world" ("Tọ́ ayé wò") first.', explanation: 'Followed by Ìdòwú (child born directly after twins!).' },
      { question: 'Distinguish "Baálé" from "Baálẹ̀" with exact tone marks and meanings.', answer: 'Baálé (Baba Ilé, unmarked/acute e) = Head of family compound; Baálẹ̀ (Baba Ilẹ̀, dotted low ẹ̀) = Village or district chief.', explanation: 'Sub-dot and tone distinguish house vs land.' },
      { question: 'Give two traditional duties of parents ("Bàbá & Ìyá") and two duties of children inside a Yoruba home.', answer: 'Parents provide shelter/feeding and instil Ọmọlúàbí morals/schooling; children show polite Ìkíni respect, help cheerfully with chores, and care for aging parents.', explanation: 'Balanced reciprocal loyalty.' },
      { question: 'State one strength and one modern challenge of the extended Agbo Ilé family support system.', answer: 'Strength: shields orphans, widows, and elders from lonely poverty; Challenge: unfair dependency burden falling entirely on one struggling successful relative.', explanation: 'Balance generous kinship with personal accountability.' },
    ],
  },
  {
    id: 'ng-yor-t1-s7',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'First Term',
    order: 8,
    title: 'Awon Eya Ara (Body Parts)',
    summary:
      'External & internal parts of the body in Standard Yoruba ("Àwọn Ẹ̀yà Ara Ènìyàn"): Head/Face (Orí, Ojú, Etí, Imú, Ẹnu, Eyín), Trunk/Limbs (Ọrùn, Àyà, Ikùn, Ọwọ́, Ẹsẹ̀), functions, idioms, and cleanliness.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Have you noticed how dozens of wise Yoruba proverbs and idioms build straight on parts of the human body—calling a generous open person "Ọlọ́wọ́ tútù", a wise careful listener "Ẹni tí etí rẹ̀ jí", and honouring the Head ("Orí") as spiritual guide of destiny?! Learning accurate tone-marked names of external and internal body parts equips students for health conversations, idioms, and compositions alike.',
    definitions: [
      { term: 'Àwọn Ẹ̀yà Ara (Parts of the Body)', meaning: 'External and internal anatomical organs functioning harmoniously to see, hear, digest, walk, think, and work cleanly.' },
      { term: 'Orí, Ojú, Etí, Imú & Ẹnu', meaning: 'Core sensory head parts: Orí (Head), Ojú (Eye/Face), Etí (Ear), Imú (Nose), and Ẹnu (Mouth—housing Ahọ́n Tongue & Eyín Teeth).' },
      { term: 'Ọrùn, Àyà, Ikùn & Ẹ̀yìn', meaning: 'Neck (Ọrùn), Chest (Àyà), Belly/Stomach (Ikùn), and Back (Ẹ̀yìn).' },
      { term: 'Ọwọ́ & Ẹsẹ̀ (Arm/Hand & Leg/Foot)', meaning: 'Ọwọ́ (Arm/Hand with Ìka ọwọ́ Fingers) and Ẹsẹ̀ (Leg/Foot with Orókún Knee & Ìka ẹsẹ̀ Toes).' },
      { term: 'Ìmọ́tótó Ẹ̀yà Ara', meaning: 'Personal hygiene habits—brushing Eyín with pákọ́/brush, washing Ojú/Ẹnu, trimming Èékánná (nails), and bathing daily.' },
    ],
    formulas: [
      { label: 'Five Sense Organs Paired With Yoruba Verbs', expression: 'Ojú (ríran: see) | Etí (gbọ́ràn: hear) | Imú (gbọ́òórùn: smell) | Ahọ́n (tọ́wò: taste) | Awọ ara (fọwọ́kàn/mọ̀: feel)', notes: 'Wait: Note "Awọ ara" = Skin; "Ọkàn" = Heart (also mind/soul!); "Ẹ̀dọ̀" = Liver; "Ọpọlọ" = Brain!' },
      { label: 'Common Body-Part Idioms ("Àpólà Ìsọ̀rọ̀")', expression: 'Ojú gígùn (Greed) | Ọwọ́ gígùn (Stealing!) | Etí líle (Stubbornness) | Inú rere (Kind-heartedness)', notes: 'Knowing body-part idioms unlocks rich Aroko composition marks!' },
    ],
    sections: [
      {
        heading: 'From Head to Toe: Accurate Tone-Marked Body Vocabulary',
        paragraphs: [
          'Start calmly at the crown: Irun (Hair), Orí (Head), Iwájú orí (Forehead), Ojú (Eye), Ìpéǹpejú (Eyelashes), Etí (Ear), Imú (Nose), Ẹ̀rẹ̀kẹ́ (Cheek), Ẹnu (Mouth), Ètè (Lips), Eyín (Teeth), Ahọ́n (Tongue), and Àgbọ̀n (Chin).',
          'Move down smoothly: Ọrùn (Neck), Èjìká (Shoulder), Àyà (Chest), Ọwọ́ (Hand/Arm), Ìgbọ̀nwọ́ (Elbow), Ìka ọwọ́ (Fingers), Èékánná (Nails), Ikùn (Stomach), Ìdí/Ẹ̀yìn (Lower back/Back), Itan (Thigh), Orókún (Knee), Ẹsẹ̀ (Leg/Foot), and Ìka ẹsẹ̀ (Toes). Inside sit Ọpọlọ (Brain), Ọkàn (Heart), Ẹ̀dọ̀fóró (Lungs), Ẹ̀dọ̀ (Liver), Egungun (Bones), and Ẹ̀jẹ̀ (Blood)!',
        ],
      },
      {
        heading: 'Everyday Clinic Phrases, Proverbs, and Body Hygiene',
        paragraphs: [
          'Describing minor sickness clearly in Yoruba prevents confusion: "Orí ń fọ́ mi" (I have a headache), "Inú ń run mí" (My stomach aches), "Eyín ń dùn mí" (My tooth hurts), and "Ara mi kò yá" (I feel unwell).',
          'Protect every organ daily per classic Yoruba wisdom ("Ìmọ́tótó bọ́rí àrùn"): clean teeth morning and night with traditional chewing stick ("Pákọ́") or toothbrush, wash dusty ẹsẹ̀ and ọwọ́ before meals, trim èékánná short, and avoid loud headphone blasts harming precious etí!',
        ],
      },
    ],
    typesList: [
      { name: 'Orí (Head & Sensory Organs)', description: 'Orí, Irun, Ojú, Etí, Imú, Ẹnu, Eyín, Ahọ́n, Ọpọlọ.', example: 'Ojú ni ọ̀bà ara (Eye guides body steps!).' },
      { name: 'Àyà, Ẹ̀yìn & Internal Organs', description: 'Àyà, Ikùn, Ẹ̀yìn, Ọkàn (Heart), Ẹ̀dọ̀ (Liver), Egungun (Bones), Ẹ̀jẹ̀ (Blood).', example: 'Inú rere (Kindness, lit. "sweet inner belly").' },
      { name: 'Ọwọ́ & Ẹsẹ̀ (Limbs & Care)', description: 'Ọwọ́, Ìka ọwọ́, Èékánná (nails), Orókún (knee), Ẹsẹ̀.', example: 'Wẹ ọwọ́ rẹ kí o tó jẹun! (Wash hands before eating!).' },
    ],
    characteristics: [
      'Both sub-dots and tone marks separate words completely ("eyín" = teeth vs "ẹyin" = egg/back/palm-nut!).',
      '"Inú" means both inner stomach cavity AND emotional heart/mind ("Inú mi dùn" = I am happy!).',
      '"Orí" denotes physical head AND spiritual personal destiny/guardian fortune.',
      'Traditional Pákọ́ chewing sticks cleanly protect Eyín (teeth) and gums naturally.',
    ],
    advantages: [
      'Clear Yoruba body vocabulary aids rural doctors, nurses, and elders describing symptoms cleanly.',
      'Body-part idioms enrich essays, proverbs, and literary appreciation deeply.',
      'Linking Ìmọ́tótó cleanliness directly to every organ reinforces healthy school habits.',
    ],
    disadvantages: [
      'Confusing "eyín" (tooth) with "ẹ̀yin" (back / you pl.) or "ẹyin" (egg) spoils spelling accuracy.',
      'Ignoring ear/eye hygiene with dirty hands or blasting earbuds risks long-term impairment.',
      'Using coarse insults mocking classmates’ physical organs breaches Ọmọlúàbí courtesy.',
    ],
    table: {
      title: 'Key Body Parts, Tone-Marked Spelling, and Functions',
      headers: ['Yoruba Name', 'English Meaning', 'Primary Function / Health Tip'],
      rows: [
        ['Orí / Ọpọlọ', 'Head / Brain', 'Houses sensory organs & controls thought ("Orí ń fọ́ mi")'],
        ['Ojú', 'Eye / Face', 'Sight; wash gently with clean water, avoid dusty rubbing'],
        ['Etí', 'Ear', 'Hearing & balance; avoid sharp cotton buds deep inside'],
        ['Imú', 'Nose', 'Breathing & smelling; blow gently with clean handkerchief'],
        ['Ẹnu / Eyín / Ahọ́n', 'Mouth / Teeth / Tongue', 'Chewing, tasting & speech; brush morning & night!'],
        ['Ọwọ́ / Èékánná', 'Hand / Nails', 'Working & grasping; scrub under short trimmed nails'],
        ['Ọkàn / Ikùn / Ẹsẹ̀', 'Heart / Belly / Leg', 'Pumping blood, digestion, walking ("Inú ń run mí")'],
      ],
    },
    diagram: {
      title: 'Top-to-Toe Yoruba Body Map',
      ascii: `        [ORÍ (Ọpọlọ inside)] -> Irun, Ojú, Etí, Imú, Ẹnu (Eyín/Ahọ́n)\n                 |\n         [ỌRÙN] -> [ÀYÀ (Ọkàn)] + [IKÙN (Stomach)] + [Ẹ̀YÌN (Back)]\n                 |\n     [ỌWỌ́ (Ìka ọwọ́/Èékánná)]           [ẸSẸ̀ (Orókún / Ìka ẹsẹ̀)]`,
      description: 'Grouping organs vertically from Orí down through Àyà/Ikùn to Ọwọ́ and Ẹsẹ̀ makes recall effortless.',
    },
    workedExamples: [
      {
        problem: 'Distinguish THREE similar-sounding Yoruba words by exact dots, tones, and meanings: "eyín", "ẹyin", and "ẹ̀yìn".',
        steps: [
          '1. eyín (Re-Mi, NO sub-dot under e) = Tooth / Teeth ("Mo fọ eyín mi").',
          '2. ẹyin (Re-Re, sub-dot under ẹ) = Egg ("ẹyin adìyẹ") OR palm fruit.',
          '3. ẹ̀yìn (Do-Do, sub-dot + two low tones) = Back / Behind ("ẹ̀yìn mi ń dùn mí" = My back hurts!).',
        ],
        answer: 'eyín = teeth; ẹyin = egg; ẹ̀yìn = back/behind.',
      },
      {
        problem: 'Translate both useful Yoruba idioms naturally into plain English: (a) "Inú rẹ̀ dùn púpọ̀"; (b) "Ọwọ́ ọmọ náà gùn".',
        steps: [
          '(a) Literally "His/her stomach is very sweet" -> Idiomatic meaning: He/she is VERY HAPPY!',
          '(b) Literally "The child’s hand is long" -> Idiomatic warning: The child has sticky/pilfering fingers (steals)!',
        ],
        answer: '(a) He/she is very happy; (b) The child tends to steal (sticky-fingered).',
      },
    ],
    keyPoints: [
      'Head & Face: Orí, Irun, Ojú, Etí, Imú, Ẹnu, Eyín, Ahọ́n, Àgbọ̀n.',
      'Trunk & Limbs: Ọrùn, Èjìká, Àyà, Ikùn, Ẹ̀yìn, Ọwọ́ (Ìka/Èékánná), Orókún, Ẹsẹ̀.',
      'Distinguish minimal pairs cleanly: eyín (teeth), ẹyin (egg), ẹ̀yìn (back).',
      '"Inú" expresses emotion ("Inú mi dùn" = happy) as well as stomach ("Inú ń run mí" = tummy ache).',
      'Practice daily Ìmọ́tótó hygiene—brushing teeth, washing hands before eating, and trimming nails.',
    ],
    topicSummary:
      'Mastering accurate tone-marked Yoruba body-part terms builds practical health communication, proverb/idiom fluency, and daily Ìmọ́tótó personal care.',
    practiceQuestions: [
      { question: 'Write correct tone-marked Yoruba names for: Eye, Ear, Nose, Mouth, Tongue, Hand, Leg, Heart.', answer: 'Ojú, Etí, Imú, Ẹnu, Ahọ́n, Ọwọ́, Ẹsẹ̀, Ọkàn.', explanation: 'Pay strict attention to sub-dots on Ẹnu, Ahọ́n, Ọwọ́, Ẹsẹ̀, Ọkàn.' },
      { question: 'Contrast "eyín", "ẹyin", and "ẹ̀yìn" using one short Yoruba phrase for each.', answer: 'eyín (teeth: fọ eyín), ẹyin (egg: jẹ ẹyin), ẹ̀yìn (back: ẹ̀yìn mi).', explanation: 'Tests sub-dot + tone mastery.' },
      { question: 'How do you politely tell a school nurse in Yoruba: "I have a headache and my stomach hurts"?', answer: '"Orí ń fọ́ mi, inú sì ń run mí."', explanation: 'Essential everyday health expression.' },
      { question: 'Match all five senses to their Yoruba organ and verb: Sight, Hearing, Smell, Taste, Touch.', answer: 'Ojú (ríran), Etí (gbọ́ràn), Imú (gbọ́òórùn), Ahọ́n (tọ́wò), Awọ/Ọwọ́ (fọwọ́kàn).', explanation: 'Links Biology nicely with Yoruba language.' },
      { question: 'Explain the idiomatic meaning of "Ọwọ́ rẹ̀ gùn" vs "Ọwọ́ rẹ̀ tútù".', answer: '"Ọwọ́ rẹ̀ gùn" warns someone steals/pilfers; "Ọwọ́ rẹ̀ tútù" praises gentle blessing/generosity ("cool/blessed hands").', explanation: 'Rich cultural idioms.' },
      { question: 'List three traditional Yoruba hygiene rules (Ìmọ́tótó) caring for body organs.', answer: 'Clean eyín (teeth) morning & evening with Pákọ́/brush, scrub hands/nails before meals, and bathe daily.', explanation: 'Preventive community health.' },
    ],
  },
];
