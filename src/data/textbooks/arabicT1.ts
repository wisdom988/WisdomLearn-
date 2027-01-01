import type { ExtraSubjectTopic } from '../../types';

export const ARABIC_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-arabic-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'First Term',
    order: 1,
    title: 'Arabic Alphabet & Harakat (Vowels)',
    summary: 'Overview of the 28-Letter Arabic Abjad Script (Right-to-Left!), Heavy vs Light Emphatic Sounds, Introduction to Short Vowels (Fathah, Kasrah, Dammah), Sukun, Shaddah, and Tanwin.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Step into one of humanity’s finest calligraphic languages—spoken by over 400 million people globally and rooted deeply across West African scholarship in Kano, Sokoto, Bornu, and Ilorin! Reading Arabic effortlessly begins with two golden habits: gliding your eyes strictly RIGHT-TO-LEFT, and reading the tiny vowel marks (Harakat) hovering playfully above and below letters.',
    definitions: [
      { term: 'Abjad (28 Consonants)', meaning: 'Arabic script alphabet of 28 base letters (all consonants, with Alif/Waw/Ya doubling as long vowels), written and read strictly from RIGHT to LEFT!' },
      { term: 'Harakat (Short Vowels)', meaning: 'Diacritic marks giving exact short vowel sounds: FATHAH (َ  = "a" above), KASRAH (ِ  = "i" below), DAMMAH (ُ  = "u" above).' },
      { term: 'Sukun (ْ )', meaning: 'Small open circle sitting ABOVE a letter marking a crisp silent STOP (zero vowel after that consonant—e.g., "Min" = مِـنْ!).' },
      { term: 'Shaddah (ّ )', meaning: 'Tiny "w"-shaped mark ABOVE a letter commanding DOUBLING / gemination—pronouncing that consonant firmly twice like "tt" in "shat-ta" (شَدَّ)!' },
      { term: 'Tanwin (Nunation)', meaning: 'Doubled vowel marks (-an ً , -in ٍ , -un ٌ ) at the very end of indefinite nouns adding a crisp "-n" ending sound (e.g., Kitabun كِتَابٌ = "a book").' },
    ],
    formulas: [
      { label: 'Core Reading Direction & Vowel Triad', expression: 'READ RIGHT ◀─── LEFT  |  Fathah (a) = Slash UP  |  Kasrah (i) = Slash DOWN  |  Dammah (u) = Mini Loop UP!', notes: 'Note: Arabic books for beginners print ALL Harakat cleanly; advanced newspapers leave Harakat implied!' },
      { label: 'Essential Emphatic ("Heavy") vs Light Letters', expression: 'Heavy Emphatics (Tafkhim): ص ض ط ظ خ غ ق (Full Mouth Resonance!)  vs  Light Siblings: س د ت ذ ح ك', notes: 'Distinguishing crisp light "S" (س) from deep resonant "Ṣ" (ص) keeps dictionary meanings exact!' },
    ],
    sections: [
      {
        heading: 'How the 28-Letter Script Works Right-to-Left',
        paragraphs: [
          'Unlike English capital/lowercase splits, Arabic has NO separate print vs cursive alphabets—it flows naturally in graceful connected cursive from RIGHT to LEFT across the page! Notice that twenty-two letters link smoothly on BOTH sides, while six special "Non-Connecting" letters (**ا د ذ ر ز و**) hold hands ONLY on their right side and kick outward sharply on their left!',
          'Dots ("Nuqat") turn identical bowl silhouettes into totally distinct letters: **ب** (1 dot below = B), **ت** (2 dots above = T), **ث** (3 dots above = Th)! Counting dots accurately avoids instant reading slips.',
        ],
      },
      {
        heading: 'Mastering Harakat, Sukun, Shaddah & Tanwin',
        paragraphs: [
          'Put all 5 marks onto letter **ب** (B): **بَ** = *ba*, **بِ** = *bi*, **بُ** = *bu*, **بْ** = *b* (short stop as in *Ab-u*), **بَّ** = *bba* (held firm double-b!). Notice **Shaddah + Kasrah** often sits cleanly JUST UNDER the Shaddah symbol or beneath the base letter (**رَبِّ** = *Rabbi*). Finally, **Tanwin** doubles end strokes (**كِتَابٌ** *kitabun*, **كِتَابًا** *kitaban*, **كِتَابٍ** *kitabin*) showing an indefinite noun ("a book") cleanly!',
        ],
      },
    ],
    typesList: [
      { name: 'The Three Short Harakat', description: 'Fathah (َ  "a"), Kasrah (ِ  "i"), Dammah (ُ  "u").', example: 'كَتَبَ (ka-ta-ba = "he wrote") uses three crisp Fathahs!' },
      { name: 'Articulation Controls', description: 'Sukun (ْ  = stop/no vowel) and Shaddah (ّ  = double emphasis).', example: 'مُدَرِّسٌ (mu-dar-ri-sun = "a teacher" — double R!).' },
      { name: 'Tanwin (Indefinite Endings)', description: 'Double Fathah (-an ً ), Double Kasrah (-in ٍ ), Double Dammah (-un ٌ ).', example: 'بَيْتٌ (bay-tun = "a house").' },
    ],
    characteristics: [
      'Arabic books open from the LEFT cover ("back" by English layout) so page 1 starts at top-right!',
      'Dots above vs below distinguish identical letter boats (ب ت ث / ج ح خ / د ذ / ر ز / س ش / ص ض / ط ظ / ع غ).',
      'Shaddah NEVER reduces vowel count—always read it clearly as two identical consonants joined seamlessly.',
      'Six right-only letters (ا د ذ ر ز و) NEVER link left to the following letter!',
    ],
    advantages: [
      '100% phonetic reading once Harakat appear—no erratic silent English spellings like "knight/though"!',
      'Unlocking Arabic script opens West African Ajami historical manuscripts and classical sciences directly.',
      'Crisp dot-and-stroke calligraphy develops keen visual focus.',
    ],
    disadvantages: [
      'Modern Arabic newspapers drop short Harakat, demanding strong vocabulary mastery to guess internal vowels.',
      'Confusing non-African throat consonants like ع (Ayn) and ح (Ha) takes patient tongue-and-throat practice.',
      'Dropping one single dot turns a peaceful greeting word into a completely different root!',
    ],
    table: {
      title: 'Quick Guide to Arabic Harakat & Reading Signs',
      headers: ['Sign Name', 'Symbol on ب', 'Sound Output', 'Example Word'],
      rows: [
        ['Fathah', 'بَ', 'Short "a" (as in bat)', 'كَتَبَ (kataba — he wrote)'],
        ['Kasrah', 'بِ', 'Short "i" (as in bit)', 'بِنْتٌ (bintun — a girl)'],
        ['Dammah', 'بُ', 'Short "u" (as in put)', 'كُتُبٌ (kutubun — books)'],
        ['Sukun', 'بْ', 'Zero vowel (stop)', 'مِنْ (min — from)'],
        ['Shaddah', 'بّ', 'Doubled strong consonant', 'أُمٌّ (ummun — mother)'],
        ['Tanwin Fath/Kasr/Damm', 'بًا / بٍ / بٌ', '-an / -in / -un endings', 'شُكْرًا (shukran — thank you!)'],
      ],
    },
    diagram: {
      title: 'Dot-Grouping Family Example (The "Boat" Letters)',
      ascii:
        '   (1 Dot BELOW) ─▶ ب (Baa)    |    (2 Dots ABOVE) ─▶ ت (Taa)\n' +
        '   (3 Dots ABOVE) ─▶ ث (Thaa)   |    (1 Dot ABOVE deep bowl) ─▶ ن (Noon)',
      description: 'Identical base shapes separate cleanly solely by dot count and above/below placement.',
    },
    workedExamples: [
      {
        problem: 'Read and transliterate these three fully vocalized Arabic words syllable-by-syllable from RIGHT to LEFT: (a) قَلَمٌ ; (b) مَدْرَسَةٌ ; (c) مُعَلِّمٌ .',
        steps: [
          '(a) قَ (qa) + لَ (la) + مٌ (mun) = qalamun ("a pen").',
          '(b) مَ (ma) + دْ (d - sukun!) + رَ (ra) + سَ (sa) + ةٌ (tun) = madrasatun ("a school").',
          '(c) مُ (mu) + عَ (a) + لِّ (l-li - shaddah doubles L!) + مٌ (mun) = mu‘allimun ("a teacher").',
        ],
        answer: '(a) qalamun (pen); (b) madrasatun (school); (c) mu‘allimun (teacher).',
      },
      {
        problem: 'Why does Tanwin Fathah (ـًا) usually carry a silent extra trailing Alif (ا) at word ends (like شُكْرًا shukran), whereas Tanwin Dammah (ـٌ) and Tanwin Kasrah (ـٍ) do NOT?',
        steps: [
          '1. Standard Arabic orthography places a silent support Alif under double-Fathah endings (شُكْرًا, كِتَابًا), EXCEPT after round Taa Marbutah (ةً) or Hamzah on Alif (سَمَاءً)!',
          '2. Double-Dammah (ٌ) and Double-Kasrah (ٍ) stand cleanly alone without any trailing Alif.',
        ],
        answer: 'Double-Fathah traditionally takes a trailing silent Alif seat (except on ة or final ء), whereas double-Dammah/Kasrah never do.',
      },
    ],
    keyPoints: [
      'Arabic comprises 28 letters written and read strictly from RIGHT to LEFT.',
      'Fathah (َ  "a"), Kasrah (ِ  "i"), and Dammah (ُ  "u") supply exact short vowel melodies.',
      'Sukun (ْ ) silences vowels cleanly after a consonant; Shaddah (ّ ) doubles consonant stress cleanly.',
      'Tanwin adds "-an", "-in", or "-un" to mark indefinite singular/broken-plural nouns.',
      'Distinguish letter families carefully by exact dot counts and above/below positions.',
    ],
    topicSummary:
      'Literacy in Arabic begins right-to-left across its 28 dot-distinguished Abjad letters powered phonetically by Harakat short vowels (Fathah, Kasrah, Dammah), Sukun stops, doubled Shaddah beats, and indefinite Tanwin endings.',
    practiceQuestions: [
      { question: 'How many base letters exist in the Arabic Alphabet and in which direction is Arabic read?', answer: '28 letters, read and written strictly from RIGHT to LEFT.', explanation: 'Numerals still read left-to-right.' },
      { question: 'Name the three short Harakat vowels and match each to its sound.', answer: 'Fathah (short "a"), Kasrah (short "i"), Dammah (short "u").', explanation: 'Fathah & Dammah sit above; Kasrah sits below.' },
      { question: 'What sound does a Shaddah (ّ ) over the letter "L" inside مُعَلِّمٌ command?', answer: 'Hold and double the "L" sound cleanly ("mu-al-limun").', explanation: 'Acts as two consecutive identical letters.' },
      { question: 'Define "Sukun" (ْ ) with one short word example.', answer: 'A small open circle above a consonant marking zero vowel/pause—e.g., مِنْ (min = "from").', explanation: 'Stops vowel flow cleanly.' },
      { question: 'What grammatical clue does Tanwin (doubled -un, -an, -in) tell us about an Arabic noun?', answer: 'It marks an INDEFINITE noun ("a/an ...", e.g., كِتَابٌ = "a book", not "the book").', explanation: 'Adding Alif-Lam (ال) removes Tanwin immediately!' },
      { question: 'List the six "One-Way" letters that connect on the right ONLY and never link left.', answer: 'ا (Alif), د (Dal), ذ (Dhal), ر (Ra), ز (Zay), و (Waw).', explanation: 'Mnemonic: "A D-D R-Z W" (must leave tiny gap after each!).' },
    ],
  },
  {
    id: 'sss-arabic-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'First Term',
    order: 2,
    title: 'Arabic Alphabet & Joining Forms',
    summary: 'Complete 28-Letter Positional Table (Isolated, Initial, Medial, Final Shapes), The Six Non-Left-Connectors (ا د ذ ر ز و), Special Hamzah (ء) & Taa Marbutah (ة), and Lam-Alif Ligature (لا).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Think of Arabic letters as friendly dancers changing hand positions depending on where they stand inside a word! While an isolated letter stretches a full decorative tail, stepping into the start or middle of a word tucks its tail neatly away to hold hands—EXCEPT six proud "Stubborn Six" letters that refuse to hold hands forward!',
    definitions: [
      { term: 'Four Positional Forms', meaning: 'Every normal Arabic letter shifts across up to four shapes: ISOLATED (standing solo), INITIAL (holding left), MEDIAL (holding both sides!), and FINAL (holding right with full end-tail).' },
      { term: 'The "Stubborn Six" Non-Connectors', meaning: 'Six letters—ا (Alif), د (Dal), ذ (Dhal), ر (Ra), ز (Zay), و (Waw)—holding hands ONLY on their RIGHT side, forcing a tiny break gap before the very next letter!' },
      { term: 'Taa Marbutah ("Tied T", ـة / ة)', meaning: 'Special round feminine noun ending carrying 2 dots above—pronounced "-t" when connected/vocalized, or soft breathy "-h/-a" when pausing at sentence end!' },
      { term: 'Lam-Alif Ligature (لا)', meaning: 'Mandatory sleek braided union formed whenever Lam (ل) sits immediately before Alif (ا)—NEVER write them separately like لـا!' },
      { term: 'Hamzah (ء) & Alif Maqsurah (ى)', meaning: 'HAMZAH: crisp glottal stop consonant seated on Alif/Waw/Ya/line; ALIF MAQSURAH: dotless final-Ya (ى) sounding crisp long "-aa" (e.g., مُوسَى Musa).' },
    ],
    formulas: [
      { label: 'How the Stubborn Six Reshape Words', expression: 'Normal: [C]─[C]─[C] (Continuous Link)  |  With Stubborn Six (e.g. دَ رَ سَ): [دَ] [رَ] [سَ] — Next Letter Reverts to INITIAL/ISOLATED!', notes: 'Look at دَرَسَ (darasa = studied): ALL THREE letters sit detached even inside one word because د and ر never connect left!' },
      { label: 'Lam + Alif Automatic Fusion', expression: 'ل + ا ───▶ لا (Inside word: ـلا) — Mandatory Beautiful Braided Loop!', notes: 'Example: سَلام (Salaam = peace) connects Sin -> Lam-Alif (لا) -> break -> Mim (م)!' },
    ],
    sections: [
      {
        heading: 'How Letters Transform From Isolated to Medial & Final',
        paragraphs: [
          'Good news: you do NOT learn 112 unrelated shapes! Nearly 90% of medial/initial letters simply keep their **distinctive top head & dots** while chopping off their big ending sweep! Watch **س** (Sin = 3 teeth + deep bowl): Initial **سـ** (keeps 3 teeth + links left!), Medial **ـسـ** (links both sides + 3 teeth!), Final **ـس** (links right + restores full bowl!).',
          'Watch only a few dramatic shape-shifters carefully: **هـ** (Ha shifts from pretzel **هـ** start -> butterfly **ـهـ** middle -> neat round **ـه** end!), **ع** (Ayn opens its mouth **عـ** initial -> closes into solid dark triangle **ـعـ** medial & **ـع** final!), and **ك** (Kaf curves into sleek diagonal arm **كـ** / **ـكـ** instead of tiny internal hamzah-hook!).',
        ],
      },
      {
        heading: 'Mastering Taa Marbutah (ة) vs Taa Maftuhah (ت) vs Ha (ه)',
        paragraphs: [
          'Count the two dots carefully at word ends! Round **ـة / ة** (Taa Marbutah, 2 dots!) ONLY ever appears at the VERY LAST letter of feminine nouns and adjectives (**جَمِيلَة** = beautiful f., **سَيَّارَة** = car). When dotted zero times (**ـه / ه**), that is plain letter Ha (*hu* = "his")! Never put dots onto plain Ha or forget dots on Taa Marbutah!',
        ],
      },
    ],
    typesList: [
      { name: 'Dual-Hand Connectors (22 Letters)', description: 'Connect smoothly right and left across words (ب ت ث ج ح خ س ش ص ض ط ظ ع غ ف ق ك ل م ن ه ي).', example: 'مَكْتَبٌ (maktabun = desk) links every single letter m-k-t-b smoothly!' },
      { name: 'Right-Only "Stubborn Six" (ا د ذ ر ز و)', description: 'Link to preceding letter ONLY; next letter begins fresh.', example: 'وَرْدٌ (wardun = rose): ALL three stay separated visually inside 1 word!' },
      { name: 'Special Structural Forms (لا ,ة ,ء ,ى)', description: 'Lam-Alif ligature, feminine Taa Marbutah, Glottal Hamzah, Alif Maqsurah.', example: 'مَدْرَسَة (madrasa = school) shows 2 stubborn breaks + final Taa Marbutah!' },
    ],
    characteristics: [
      'Stubborn Six letters NEVER take an Initial-linking-left form—their Initial and Isolated forms look identical!',
      'Notice the tiny dotless Alif Maqsurah (ى = "-aa", e.g., إِلَى ila) vs 2-dotted Ya (ي = "-ee", e.g., فِي fee)!',
      'Lam-Alif (لا) sits cleanly on the line as a welded diagonal scissors loop and NEVER joins leftward to the letter after it (because Alif is one of the Stubborn Six!).',
      'Closed medial Ayn (ـعـ) and Ghayn (ـغـ) fill in neatly like small solid inverted triangles.',
    ],
    advantages: [
      'Connected Arabic cursives flow rapidly across paper without lifting the pen excessively.',
      'Spot-checking Stubborn Six breaks helps beginners parse multi-syllable words cleanly.',
      'Recognizing Taa Marbutah instantly signals feminine grammar agreement.',
    ],
    disadvantages: [
      'Confusing un-dotted Ha (هـ "his") vs 2-dotted Taa Marbutah (ة feminine) completely alters grammar!',
      'Accidentally joining a Stubborn Six letter leftward (like turning د into ب or connecting ر forward) makes words totally illegible!',
      'Omitting the 2 bottom dots under final ي turns long "-ee" into Alif Maqsurah "-aa"!',
    ],
    table: {
      title: 'Key Shape-Shifting Arabic Letters Across All 4 Positions',
      headers: ['Letter', 'Isolated', 'Initial (Start)', 'Medial (Middle)', 'Final (End)'],
      rows: [
        ['Baa / Taa / Thaa', 'ب / ت / ث', 'بـ / تـ / ثـ', 'ـبـ / ـتـ / ـثـ', 'ـب / ـت / ـث'],
        ['Jiim / Haa / Khaa', 'ج / ح / خ', 'جـ / حـ / خـ', 'ـجـ / ـحـ / ـخـ', 'ـج / ـح / ـخ'],
        ['Ayn / Ghayn', 'ع / غ', 'عـ / غـ', 'ـعـ / ـغـ', 'ـع / ـغ'],
        ['Kaaf / Laam / Miim', 'ك / ل / م', 'كـ / لـ / مـ', 'ـكـ / ـلـ / ـمـ', 'ـك / ـل / ـم'],
        ['Haa (5-shape!)', 'ه', 'هـ', 'ـهـ', 'ـه'],
        ['Stubborn Six (e.g. ر / و)', 'ر / و', 'ر / و (No left link!)', 'ـر / ـو (No left link!)', 'ـر / ـو'],
      ],
    },
    diagram: {
      title: 'Joining Mechanics Step-by-Step (Right -> Left!)',
      ascii:
        ' WORD 1 (All Connectors):  كـ + ـتـ + ـا (Wait! ا breaks left!) + ب  ──▶  كِتَاب (Kitab)\n' +
        ' WORD 2 (Stubborn Ends):   قَـ + ـلَـ + ـم                              ──▶  قَلَم (Qalam)\n' +
        ' WORD 3 (Ligature!):       سَـ + ـلا + م                              ──▶  سَلام (Salaam)',
      description: 'Every letter stretches a hand left EXCEPT the Stubborn Six (ا د ذ ر ز و) and Taa Marbutah (ة).',
    },
    workedExamples: [
      {
        problem: 'Join these separated letters cleanly from RIGHT to LEFT into properly connected Arabic words (watch Stubborn Six & Lam-Alif!): (a) م + ك + ت + ب ; (b) م + د + ر + س + ة ; (c) ك + ل + ا + م .',
        steps: [
          '(a) All 4 (م ك ت ب) are full connectors -> مَكْتَب (maktab = desk/office).',
          '(b) م connects to د (Stubborn! breaks after د!), ر stands solo & breaks after ر!, س connects cleanly to final ة -> مَدْرَسَة (madrasa = school)!',
          '(c) ك connects to ل, then ل + ا MUST fuse into braided Ligature ـلا (breaks left!), leaving final م isolated -> كَلام (kalaam = speech)!',
        ],
        answer: '(a) مَكْتَب ; (b) مَدْرَسَة ; (c) كَلام .',
      },
      {
        problem: 'Distinguish between **عَلَى** (on/upon) and **عَلِيّ** (Ali/high) strictly by their final dot markings!',
        steps: [
          '1. **عَلَى** ends in DOTLESS Alif Maqsurah (ى) -> sounds "-aa" -> *‘Alaa* (preposition "on/upon").',
          '2. **عَلِيّ** ends in TWO-DOTTED Yaa (ي) with Shaddah -> sounds "-iyy" -> *‘Aliyy* (proper name/adjective "high").',
        ],
        answer: 'Dotless ى sounds "-aa" (‘alaa = upon); 2-dotted ي sounds "-ee/-iy" (‘Aliyy = name/exalted).',
      },
    ],
    keyPoints: [
      '22 Arabic letters connect on both right and left sides; 6 letters (ا د ذ ر ز و) connect ONLY on the right.',
      'Medial/initial forms keep the top head and dots while shedding decorative end tails.',
      'Lam + Alif ALWAYS fuse seamlessly into the mandatory ligature لا (ـلا).',
      'Taa Marbutah (ة — 2 dots) marks feminine endings at word ends only, distinct from dotless Ha (ه).',
      'Dotless Alif Maqsurah (ى = "-aa") differs completely from 2-dotted final Yaa (ي = "-ee").',
    ],
    topicSummary:
      'Joining Arabic script fluently relies on spotting which letters share two-way links versus the non-left-connecting Stubborn Six (ا د ذ ر ز و), fusing Lam-Alif (لا), and guarding final dot distinctions across ة vs ه and ى vs ي.',
    practiceQuestions: [
      { question: 'Connect these isolated letters cleanly right-to-left: ب + ي + ت and ج + م + ي + ل + ة.', answer: 'بَيْت (bayt = house) and جَمِيلَة (jameelah = beautiful fem.).', explanation: 'All letters in both words connect seamlessly.' },
      { question: 'Join: د + ر + س + و + ا cleanly—pointing out where breaks occur!', answer: 'دَرَسُوا ("they studied") — breaks after د, after ر, after و, with only سـ + ـو connecting because د, ر, و are Stubborn Six!', explanation: 'Silent plural Alif sits solo after و.' },
      { question: 'Why is writing لـا with separate Lam and Alif considered poor Arabic orthography?', answer: 'Lam followed immediately by Alif must always join into the classic braided Lam-Alif ligature لا (ـلا).', explanation: 'Mandatory calligraphic rule.' },
      { question: 'Where ONLY inside an Arabic word can Taa Marbutah (ة / ـة) appear, and what does it usually signal?', answer: 'Strictly as the very final letter, normally marking grammatically Feminine nouns and adjectives.', explanation: 'Shifts pronunciation cleanly from -a to -at when linked.' },
      { question: 'Explain the visual and pronunciation difference between إِلَى and فِي.', answer: 'إِلَى (ilaa = "to") ends in dotless Alif Maqsurah (ى) sounding "-aa"; فِي (fee = "in") ends in 2-dotted Yaa (ي) sounding long "-ee".', explanation: 'Never omit dots under ي!' },
      { question: 'Connect م + ع + ل + م + و + ن carefully, showing how medial م and ع transform.', answer: 'مُعَلِّمُونَ (mu‘allimoona = teachers) — note closed triangle medial ـعـ.', explanation: 'And و breaks before final ن!' },
    ],
  },
  {
    id: 'sss-arabic-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'First Term',
    order: 3,
    title: 'Short & Long Vowels (Harakat)',
    summary: 'Exact 2× Length Contrast: Fathah (a) vs Alif Maddah (aa ا), Kasrah (i) vs Yaa Maddah (ee ي), Dammah (u) vs Waaw Maddah (oo و), Dagger Alif (ٰ), and Alif Maddah (~ آ)!',
    readMinutes: 15,
    notes: [],
    introduction:
      'In Arabic, holding a vowel one beat too short or too long changes meaning dramatically—*kataba* ("he wrote") vs *kaataba* ("he corresponded with"), or *jamal* ("camel") vs *jamaal* ("beauty")! Mastering clean contrast between the 3 crisp Short Harakat and their 3 matching Long Huruf al-Madd transforms clumsy reading into melodic precision.',
    definitions: [
      { term: 'Huruf al-Madd (Long Vowel Letters)', meaning: 'Three stretching partner letters holding vowels cleanly for TWO full beats (twice short Harakat!): Alif (ا = "-aa"), Yaa (ي = "-ee"), and Waaw (و = "-oo").' },
      { term: 'Matching Madd Conditions', meaning: 'True Long Vowel occurs ONLY when: Fathah (َ ) precedes empty Alif (ا), Kasrah (ِ ) precedes empty Yaa (ي), or Dammah (ُ ) precedes empty Waaw (و)!' },
      { term: 'Dagger Alif (Alif Khanjariyyah ٰ )', meaning: 'Tiny vertical miniature Alif hovering silently above consonants in classic Quranic/classical words like هٰذَا (haadhaa = "this") and اللّٰه (Allaah) holding full "-aa" sound!' },
      { term: 'Alif Maddah (آ = أَ + ا)', meaning: 'Wavy bird-wing tilde (~) sitting atop Alif merging a Glottal Alif-Fathah + Long Alif into one long crisp "-aa" sound (e.g., القُرْآن al-Qur’aan, آمِن aamin!).' },
      { term: 'Diphthongs (Ay & Aw)', meaning: 'When Fathah (َ ) sits BEFORE Sukun-topped يْ or وْ instead of Kasrah/Dammah, they form crisp glide diphthongs: بَيْت (bayt) and يَوْم (yawm)!' },
    ],
    formulas: [
      { label: 'Short (1 Beat) ↔ Long Madd (2 Beats) Twins', expression: 'بَ (ba) ↔ بَا (baa)  |  بِ (bi) ↔ بِي (bee)  |  بُ (bu) ↔ بُو (boo)', notes: 'Long Madd letters NEVER carry Harakat or Sukun of their own in standard vocalized texts!' },
      { label: 'Madd vs Diphthong Quick Test', expression: 'Kasrah + Empty ي = Long "ee" (فِي = fee)  |  Fathah + يْ (Sukun!) = Diphthong "ay" (بَيْت = bayt)!', notes: 'Check the preceding Harakah! Mismatched Fathah + وْ produces "aw" (قَوْل qawl), NOT "oo"!' },
    ],
    sections: [
      {
        heading: 'How 1-Beat Short vs 2-Beat Long Vowels Separate Words',
        paragraphs: [
          'Train your ear deliberately with minimal-pair contrasts: **كَتَبَ** (*ka-ta-ba*, 3 short beats = "he wrote") vs **كَاتَبَ** (*kaa-ta-ba*, long first "aa" = "he exchanged letters"); **عَلِمَ** (*‘a-li-ma* = "he knew") vs **عَالِمٌ** (*‘aa-li-mun* = "scholar"); **جَمَلٌ** (*ja-ma-lun* = "camel") vs **جَمَالٌ** (*ja-maa-lun* = "beauty")!',
          'Notice how Long Madd letters look bare/unmarked directly after their matching short cousin: Fathah + **ا**, Kasrah + **ي**, Dammah + **و**. In **مَدِينَةٌ** (*ma-dee-na-tun* = "city"), Kasrah under **دِ** locks onto bare **ي** stretching a rich clear "-ee"!',
        ],
      },
      {
        heading: 'Diphthongs, Dagger Alif & Alif Maddah (~ آ)',
        paragraphs: [
          'Watch the golden trap! Whenever you spot **ي** or **و** preceded by **Fathah (َ )** instead of Kasrah/Dammah, do NOT say "-ee" or "-oo"—say crisp "-ay" (**بَيْت** *bayt* = house, **لَيْل** *layl* = night) or "-aw" (**يَوْم** *yawm* = day, **نَوْم** *nawm* = sleep)! Meanwhile, five ultra-high-frequency words carry invisible written Alifs called **Dagger Alif**: **هٰذَا** (*haadhaa*), **هٰذِهِ** (*haadhihi*), **ذٰلِكَ** (*dhaalika*), **لٰكِنْ** (*laakin*), and **الرَّحْمٰن** (*ar-Rahmaan*)!',
        ],
      },
    ],
    typesList: [
      { name: 'Short Vowels (1 Beat)', description: 'Fathah (a), Kasrah (i), Dammah (u).', example: 'كُتُبٌ (ku-tu-bun = books — brisk 1-1-1 beat!).' },
      { name: 'Long Madd Vowels (2 Beats)', description: 'Alif (aa), Yaa (ee), Waaw (oo) matching preceding Harakat.', example: 'كِتَابٌ (ki-taa-bun = book), كَبِيرٌ (ka-bee-run = big), صَبُورٌ (sa-boo-run = patient).' },
      { name: 'Diphthongs & Special Alifs', description: 'Fathah + Sukun-Yaa ("ay") / Waaw ("aw"); Dagger Alif (ٰ) & Maddah (آ).', example: 'آخَرُ (aakharu = another) & خَيْرٌ (khayrun = good).' },
    ],
    characteristics: [
      'A true Madd vowel letter carries NO vowel mark (Fathah/Kasrah/Dammah) on itself.',
      'Hold Long Madd vowels distinctly twice as long as Short Harakat so meanings stay crisp.',
      'Remember common words hiding Dagger Alif (هٰذَا = this; ذٰلِكَ = that; اللّٰه = Allah) pronounce full "-aa" despite omitting tall ا!',
      'Alif Maddah (آ) stands for Hamzah-Fathah + Long Alif ("’aa").',
    ],
    advantages: [
      'Mastering length contrast solves half of Arabic dictionary ambiguity immediately.',
      'Recognizing Diphthongs ("ay / aw") instantly cleans up Quranic and classical prose reading.',
      'Spotting Dagger Alif prevents stumbling over common demonstratives (هذا، ذلك).',
    ],
    disadvantages: [
      'Non-native speakers commonly swallow middle long "-aa" or over-stretch short end Harakat.',
      'Confusing Kasrah+ي ("ee") with Fathah+يْ ("ay") mispronounces everyday words like *Bayt* ("house") as "*Beet*"!',
      'Forgetting wavy Maddah (~) on words like **الْقُرْآن** weakens fluent recitation.',
    ],
    table: {
      title: 'Minimal Pairs: Short Harakat vs Long Madd vs Diphthong',
      headers: ['Pattern Type', 'Formula', 'Arabic Example', 'Pronunciation & Meaning'],
      rows: [
        ['Short Fathah vs Long Alif', 'ـَ vs ـَا', 'جَمَلٌ vs جَمَالٌ', 'jamal (camel) vs jamaal (beauty)'],
        ['Short Kasrah vs Long Yaa', 'ـِ vs ـِي', 'عِلْمٌ vs عَلِيمٌ', '‘ilm (knowledge) vs ‘aleem (all-knowing)'],
        ['Short Dammah vs Long Waaw', 'ـُ vs ـُو', 'قُلْ vs يَقُولُ', 'qul (say!) vs yaqoolu (he says)'],
        ['Diphthong "ay"', 'ـَ + يْ', 'بَيْتٌ / خَيْرٌ', 'baytun (house) / khayrun (good)'],
        ['Diphthong "aw"', 'ـَ + وْ', 'يَوْمٌ / نَوْمٌ', 'yawmun (day) / nawmun (sleep)'],
        ['Dagger Alif / Maddah', 'ـٰ / آ', 'هٰذَا / آخِرٌ', 'haadhaa (this) / aakhirun (last)'],
      ],
    },
    diagram: {
      title: 'Beat Timing & Diphthong Check',
      ascii:
        ' SHORT:      كَـ (1) + تَـ (1) + بَ (1)  = "ka-ta-ba"   (He wrote!)\n' +
        ' LONG MADD:  كَـا (2!) + تَـ (1) + بَ (1) = "kaa-ta-ba"  (He corresponded!)\n' +
        ' DIPHTHONG:  يَـوْ (1.5 glide "aw") + مٌ  = "yaw-mun"    (Day — NOT "yoomun"!)',
      description: 'Checking preceding short vowel marks identifies long Madd vs Diphthong glides effortlessly.',
    },
    workedExamples: [
      {
        problem: 'Classify each highlighted ي or و cleanly as either a LONG MADD VOWEL ("ee"/"oo") or a DIPHTHONG GLIDE ("ay"/"aw"): (a) كَبِيرٌ (kabeer = big); (b) بَيْتٌ (bayt = house); (c) يَوْمٌ (yawm = day); (d) سُورَةٌ (soorah = chapter).',
        steps: [
          '(a) كَبِيرٌ: Kasrah (بِ) precedes bare ي -> LONG MADD "-ee" (ka-bee-run)!',
          '(b) بَيْتٌ: Fathah (بَ) precedes يْ with Sukun -> DIPHTHONG "-ay" (bay-tun)!',
          '(c) يَوْمٌ: Fathah (يَ) precedes وْ with Sukun -> DIPHTHONG "-aw" (yaw-mun)!',
          '(d) سُورَةٌ: Dammah (سُ) precedes bare و -> LONG MADD "-oo" (soo-ra-tun)!',
        ],
        answer: '(a) Long Madd "ee"; (b) Diphthong "ay"; (c) Diphthong "aw"; (d) Long Madd "oo".',
      },
      {
        problem: 'Why is the word **هٰذَا** pronounced "haadhaa" (two long "aa" sounds!) even though only ONE tall Alif stands written at the very end?',
        steps: [
          '1. The first syllable هٰ carries an abbreviated unwritten tall Alif marked in careful texts by a tiny vertical **Dagger Alif (ٰ)** hovering above ه!',
          '2. Traditional Arabic spelling preserved هٰذَا, ذٰلِكَ, and لٰكِنْ compactly without drawing the tall first Alif.',
        ],
        answer: 'It contains a silent-seat Dagger Alif above هٰ giving the full 2-beat "haa-" sound.',
      },
    ],
    keyPoints: [
      'Three Long Vowel (Madd) letters extend matching short Harakat cleanly 2×: Fathah + ا (-aa), Kasrah + ي (-ee), Dammah + و (-oo).',
      'Holding vowels short vs long cleanly alters root meanings (e.g., *jamal* camel vs *jamaal* beauty).',
      'Fathah before يْ or وْ forms crisp Diphthongs "-ay" (*bayt*) and "-aw" (*yawm*) rather than Madd vowels.',
      'Dagger Alif (ٰ) pronounces full "-aa" inside common words like هٰذَا, ذٰلِكَ, and اللّٰه.',
      'Alif Maddah (آ) merges ’a + aa smoothly into a sustained 2-beat "-aa".',
    ],
    topicSummary:
      'Precision in Arabic pronunciation hinges on balancing 1-beat Short Harakat against 2-beat Long Madd partners (ا ي و), catching Fathah-led Diphthongs (ay/aw), and reading Dagger Alif and Alif Maddah cleanly.',
    practiceQuestions: [
      { question: 'Pair each Short Vowel (Fathah, Kasrah, Dammah) with its exact Long Madd partner letter.', answer: 'Fathah -> Alif (ا, -aa); Kasrah -> Yaa (ي, -ee); Dammah -> Waaw (و, -oo).', explanation: 'Must precede an unmarked vowel-letter.' },
      { question: 'Explain the exact pronunciation difference between فِيلٌ (elephant) and بَيْتٌ (house).', answer: 'فِيلٌ (feelun) uses Kasrah + ي = Long Madd "-ee"; بَيْتٌ (baytun) uses Fathah + يْ = Diphthong "-ay".', explanation: 'Preceding vowel dictates sound.' },
      { question: 'Name three common everyday Arabic words pronounced with a hidden "Dagger Alif".', answer: 'هٰذَا (haadhaa = this), هٰذِهِ (haadhihi = this fem.), ذٰلِكَ (dhaalika = that), لٰكِنْ (laakin = but).', explanation: 'High-frequency core vocabulary.' },
      { question: 'What two letters merge graphically under the wavy Alif Maddah symbol (آ)?', answer: 'A Hamzah with Fathah (أَ) followed immediately by a Long Alif (ا) — pronounced crisp "-aa".', explanation: 'Examples: آدَم (Aadam), القُرْآن (al-Qur’aan).' },
      { question: 'Transliterate the minimal pair عَلِمَ vs عَالِمٌ and state why length matters.', answer: '‘Alima ("he knew" — 3 short beats) vs ‘Aalimun ("a scholar" — stretched 1st "-aa").', explanation: 'Stretching turns a past verb into an active noun!' },
      { question: 'How many beats longer is a standard Long Madd vowel held compared to a Short Harakah?', answer: 'Twice as long (2 rhythmic beats vs 1 crisp short beat).', explanation: 'Foundational rule of Arabic Tajweed & prosody.' },
    ],
  },
  {
    id: 'sss-arabic-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'First Term',
    order: 4,
    title: 'Definite Article (Al-) & Sun/Moon Letters',
    summary: 'Turning Indefinite Nouns Definite via Prefix Al- (الـ), Dropping Tanwin Automatically, Splitting the 28 Letters into 14 Moon (Qamariyyah) vs 14 Sun (Shamsiyyah) Letters, and Assimilation Rules.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Why do we say **al-Qamar** ("the Moon", clearly pronouncing the **L**!) yet say **ash-Shams** ("the Sun", swallowing the **L** completely into a doubled **Sh**!)? Arabic splits all 28 letters neatly down the middle into **14 Moon Letters** and **14 Sun Letters**—one of the smoothest, most logical pronunciation rules in world languages!',
    definitions: [
      { term: 'Definite Article (Al- / الـ)', meaning: 'Single universal Arabic prefix meaning "THE" attached directly to the front of nouns and adjectives regardless of gender or plural!' },
      { term: 'Tanwin Exclusion Rule', meaning: 'Iron law of Arabic grammar: "Al- (ال) and Tanwin (ٌ / ً / ٍ) NEVER stay inside the same word together!" Adding الـ immediately strips off one Tanwin stroke (بَيْتٌ -> البَيْتُ)!' },
      { term: '14 Moon Letters (Al-Huruf al-Qamariyyah)', meaning: '14 letters named after **الْقَمَرُ** (al-Qamar = the Moon) where the **L** in الـ stays clearly pronounced with Sukun (ا ب ج ح خ ع غ ف ق ك م ه و ي)!' },
      { term: '14 Sun Letters (Al-Huruf al-Shamsiyyah)', meaning: '14 tongue-tip letters named after **الشَّمْسُ** (ash-Shams = the Sun) that swallow/assimilate the **L** sound into themselves—marked by a **Shaddah (ّ)** directly on the Sun letter (ت ث د ذ ر ز س ش ص ض ط ظ ل ن)!' },
      { term: 'Hamzat al-Wasl (Connecting Alif)', meaning: 'In connected speech, the initial "a-" of الـ drops cleanly gliding from the previous word’s end vowel straight onto L or doubled Sun letter (*Babu l-bayti*, *Fi sh-shamsi*!).' },
    ],
    formulas: [
      { label: 'Indefinite ─▶ Definite Conversion Formula', expression: 'كِتَابٌ (kitab-UN = "a book")  +  الْـ ("the")  ──▶  الْكِتَابُ (al-kitab-U = "THE book" — Tanwin Drops!)', notes: 'One single "the" works for masculine, feminine, singular, dual, and plural alike!' },
      { label: 'Instant Sun vs Moon Visual Clue', expression: 'Sukun OVER Lam (الْـ) = MOON Letter (Say "L"!)   |   NO Sukun on Lam + Shaddah ON Next Letter (الشَّـ) = SUN Letter (Double Next Letter!)', notes: 'Vocalized texts hand you the answer visually—look for Shaddah vs Sukun!' },
    ],
    sections: [
      {
        heading: 'Why Sun Letters Swallow the "L" Sound',
        paragraphs: [
          'Say **T, D, R, Z, S, Sh, N** gently: feel where your tongue tip touches? Right behind your upper teeth—the EXACT same spot where you say **L**! Rather than tripping awkwardly over "al-shams" or "al-rahmah", natural human speech blended the tongue-tip L straight into a smooth doubled consonant: **ash-Shams**, **ar-Rahmah**, **an-Noor**, **ad-Deen**!',
          'Conversely, try **Q, B, M, K, H, F**: lips and deep throat sit far away from the tongue-tip L, so **L** stays crisply audible (**al-Qamar**, **al-Kitab**, **al-Bab**, **al-Madrasah**)!',
        ],
      },
      {
        heading: 'Connecting Across Prepositions (Elision)',
        paragraphs: [
          'Never stop awkwardly to say "fi... al-bayti"! In smooth spoken and Quranic Arabic, the **A** of **الـ** vanishes mid-sentence so vowels bridge cleanly across: **فِي الْبَيْتِ** (*fi l-bayti* — "in the house") and **فِي الشَّمْسِ** (*fi sh-shamsi* — "in the sun")! Also note **لِ + الـ** ("for the") drops the Alif cleanly into **لِلْـ** (**لِلّٰهِ** = "for Allah"!).',
        ],
      },
    ],
    typesList: [
      { name: '14 Moon Letters (Qamariyyah)', description: 'أ ب ج ح خ ع غ ف ق ك م ه و ي — keep crisp "al-" sound.', example: 'الْبَيْتُ (al-baytu), الْقَلَمُ (al-qalamu), الْوَلَدُ (al-waladu).' },
      { name: '14 Sun Letters (Shamsiyyah)', description: 'ت ث د ذ ر ز س ش ص ض ط ظ ل ن — assimilate L into doubled Shaddah.', example: 'الشَّمْسُ (ash-shamsu), الرَّجُلُ (ar-rajulu), التِّلْمِيذُ (at-tilmeedhu).' },
      { name: 'Moon Mnemonic Phrase', description: 'Classic scholar mnemonic packing all 14 Moon letters cleanly: أَبْغِ حَجَّكَ وَخَفْ عَقِيمَهُ!', example: 'If the first letter sits inside "Abghi hajjaka wa khaf ‘aqeemahu", it is a Moon letter!' },
    ],
    characteristics: [
      'Prefixing الـ ALWAYS strips double Tanwin strokes down to single Fathah/Kasrah/Dammah.',
      'Even when Sun Letters silence the "L" sound in speech, you MUST still spell the silent letter **ل** in writing (**الشَّمْسُ**, never أشَّمْسُ!).',
      'All 14 Sun letters involve front-tongue articulation near the alveolar ridge (t, th, d, dh, r, z, s, sh, s, d, t, z, l, n).',
      'Connecting words smoothly drops initial "a-" via Hamzat al-Wasl.',
    ],
    advantages: [
      'Knowing tongue anatomy removes blind 28-letter memorization—simply test where your tongue touches!',
      'Tanwin-stripping instantly clarifies definite ("the") vs indefinite ("a") nouns in exam translations.',
      'Smooth elision makes spoken and recited Arabic effortless and rhythmic.',
    ],
    disadvantages: [
      'New writers frequently omit silent **ل** when writing Sun words like **السَّلام** (*As-salaam*!).',
      'Leaving double Tanwin attached after adding الـ (like writing الْكِتَابٌ!) is a cardinal grammar blunder!',
      'Pronouncing *al-Shams* or *al-Rahman* instead of assimilating sounds unmistakably robotic.',
    ],
    table: {
      title: '14 Moon Letters vs 14 Sun Letters Comparison',
      headers: ['Group', 'All 14 Letters', 'Written Visual Cue', 'Spoken Samples'],
      rows: [
        ['Moon (Qamariyyah)', 'ا ب ج ح خ ع غ ف ق ك م ه و ي', 'Sukun (ْ) above Lam (الْـ)', 'الْكِتَابُ (al-kitaab), الْقَمَرُ (al-qamar), الْمَاءُ (al-maa’)'],
        ['Sun (Shamsiyyah)', 'ت ث د ذ ر ز س ش ص ض ط ظ ل ن', 'Empty Lam + Shaddah (ّ) on next letter', 'الشَّمْسُ (ash-shams), النَّاسُ (an-naas), الدَّرْسُ (ad-dars)'],
      ],
    },
    diagram: {
      title: 'Converting Indefinite Noun to Definite Moon vs Sun Word',
      ascii:
        ' INDEFINITE:  قَلَمٌ (qalam-UN = a pen)    |   سَيَّارَةٌ (sayyaarat-UN = a car)\n' +
        '                  + الْـ (Moon ق!)       |        + الـ (Sun س!)\n' +
        ' DEFINITE:    الْقَلَمُ (al-qalam-U!)      |   السَّيَّارَةُ (as-sayyaarat-U!)',
      description: 'Notice Tanwin (-un) drops to single (-u) in BOTH, while only the Sun letter doubles via Shaddah.',
    },
    workedExamples: [
      {
        problem: 'Make each indefinite noun Definite by attaching **الـ**, drop Tanwin cleanly, classify as MOON or SUN, and write its exact pronunciation: (a) طَالِبٌ (*taalibun* = student); (b) مَكْتَبٌ (*maktabun* = desk); (c) نَهْرٌ (*nahrun* = river); (d) بَابٌ (*baabun* = door).',
        steps: [
          '(a) ط (Taa) is Sun! -> الطَّالِبُ (*at-taalibu* — drops Tanwin, silent L, Shaddah on ط!).',
          '(b) م (Mim) is Moon! -> الْمَكْتَبُ (*al-maktabu* — clear L, drops Tanwin!).',
          '(c) ن (Noon) is Sun! -> النَّهْرُ (*an-nahru* — silent L, Shaddah on ن!).',
          '(d) ب (Baa) is Moon! -> الْبَابُ (*al-baabu* — clear L, drops Tanwin!).',
        ],
        answer: '(a) الطَّالِبُ (Sun: at-taalibu); (b) الْمَكْتَبُ (Moon: al-maktabu); (c) النَّهْرُ (Sun: an-nahru); (d) الْبَابُ (Moon: al-baabu).',
      },
      {
        problem: 'Spot and fix TWO spelling/grammar mistakes in this student attempt to write "the peace" (*as-salaam*): **أسَّلَامٌ** .',
        steps: [
          '1. Dropped silent Lam (**ل**): Even though **س** is a Sun letter assimilating L in speech, you MUST STILL WRITE **السَّـ** (never أَسَّـ)!',
          '2. Left Tanwin (**ٌ**): With Definite article **الـ**, Tanwin disappears cleanly -> single Dammah (**ُ**)! Fix: **السَّلَامُ** (*as-salaamu*)!',
        ],
        answer: 'Write السَّلَامُ — keep silent written ل after ا and drop double Tanwin ٌ to single ُ.',
      },
    ],
    keyPoints: [
      'Prefixing الـ ("the") makes any noun Definite and immediately removes double Tanwin endings.',
      '14 Moon Letters (ا ب ج ح خ ع غ ف ق ك م ه و ي) pronounce the L distinctly ("al-qamar").',
      '14 Sun Letters (ت ث د ذ ر ز س ش ص ض ط ظ ل ن) assimilate L into a doubled Shaddah ("ash-shams").',
      'Always KEEP the silent written Lam (ل) in spelling even when Sun Letters swallow its sound!',
      'In connected speech, elide the opening "a-" smoothly onto the preceding word’s final vowel (*fi sh-shams*).',
    ],
    topicSummary:
      'Definiteness in Arabic prefixes Al- (الـ) while stripping Tanwin—pronouncing crisp "al-" before the 14 Moon Letters and assimilating smoothly into doubled Shaddah consonants before the 14 Sun Letters without dropping written Lam.',
    practiceQuestions: [
      { question: 'What grammatical rule forbids writing BOTH "الـ" AND "Tanwin (ٌ)" on the same Arabic noun?', answer: 'Al- marks a noun as DEFINITE ("the"), whereas Tanwin marks a noun as INDEFINITE ("a/an")—they are opposites and mutually exclusive.', explanation: 'Always reduce -un/-an/-in to single -u/-a/-i after adding الـ.' },
      { question: 'Classify these four starting letters as MOON or SUN: ش , ك , ر , ع.', answer: 'ش (Sun), ك (Moon), ر (Sun), ع (Moon).', explanation: 'Tip: check tongue-tip contact against teeth ridge for Sun letters!' },
      { question: 'Rewrite وَرْدَةٌ (a flower) and دَرْسٌ (a lesson) as Definite nouns with full pronunciation.', answer: 'الْوَرْدَةُ (al-wardatu — Moon!) and الدَّرْسُ (ad-darsu — Sun!).', explanation: 'Waw keeps L; Dal doubles with Shaddah.' },
      { question: 'Spell "the light" (an-nooru) accurately in Arabic—explaining why a silent letter stays written.', answer: 'النُّورُ — keep written silent ل between ا and ن despite pronouncing "an-nooru".', explanation: 'Orthography always preserves the الـ definite prefix.' },
      { question: 'Quote the classic scholar mnemonic sentence containing all 14 Moon Letters.', answer: 'أَبْغِ حَجَّكَ وَخَفْ عَقِيمَهُ (Abghi hajjaka wa khaf ‘aqeemahu).', explanation: 'Every single letter inside this short line is a Moon Letter!' },
      { question: 'Pronounce "فِي البَيْتِ" and "مِنَ السُّوقِ" smoothly showing connected elision.', answer: '"Fi l-bayti" (in the house) and "mina s-sooqi" (from the market).', explanation: 'Initial Alif of الـ drops smoothly after vowels.' },
    ],
  },
  {
    id: 'sss-arabic-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'First Term',
    order: 5,
    title: 'Greetings & Daily Expressions',
    summary: 'Islamic & Civic Salutations (As-Salaamu Alaykum, Sabaaḥul-Khayr, Masaa’ul-Khayr), Polite Courtesy (Min Fadlik, Shukran, Afwan), Introductions (Ma Ismuka/ki?), and Classroom Commands.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Language springs alive the moment you greet someone warmly at morning assembly or thank an elder politely! Mastering essential Arabic greetings—carefully adjusting tiny endings **-ka** (to a male) vs **-ki** (to a female)—opens instant warmth across Nigerian Muslim communities, northern trade towns, and the wider Arab world.',
    definitions: [
      { term: 'As-Salaamu ‘Alaykum (السَّلَامُ عَلَيْكُمْ)', meaning: 'Timeless universal peace greeting meaning "Peace be upon you!"—answered reciprocally with **Wa ‘alaykumu s-salaam (وَعَلَيْكُمُ السَّلَامُ)** ("And upon you be peace").' },
      { term: 'Sabaaḥul-Khayr (صَبَاحُ الْخَيْرِ)', meaning: 'Warm morning greeting ("Good morning!")—traditionally answered warmly **Sabaaḥun-Noor (صَبَاحُ النُّورِ)** ("Morning of light!").' },
      { term: 'Kayfa Ḥaaluka / Ḥaaluki? (كَيْفَ حَالُكَ / حَالُكِ؟)', meaning: '"How are you?" (-ka when asking a male, -ki when asking a female!)—answered **Bi-khayrin, al-ḥamdu lillaah** ("Well, praise be to Allah!").' },
      { term: 'Shukran / ‘Afwan (شُكْرًا / عَفْوًا)', meaning: 'SHUKRAN = "Thank you!"; ‘AFWAN = "You’re welcome!" (or "Excuse me!"). Also **Min faḍlika / faḍliki** = "Please"!' },
      { term: 'Ma‘a s-Salaamah / Ilal-Liqaa’', meaning: 'MA‘A S-SALAAMAH ("Go in peace / Goodbye"); ILAL-LIQAA’ ("Until we meet again / See you later!").' },
    ],
    formulas: [
      { label: 'Essential Gender Ending Switch (-ka vs -ki)', expression: 'Asking a Boy/Man = ـكَ (-ka): Masmuka? / Kayfa ḥaaluka?   |   Asking a Girl/Woman = ـكِ (-ki): Masmuki? / Kayfa ḥaaluki?', notes: 'Memorize that single Fathah vs Kasrah vowel shift—essential in every dialogue exam!' },
      { label: 'Classic Call-and-Response Greeting Pairs', expression: 'Sabaaḥul-Khayr ─▶ Sabaaḥun-Noor  |  Masaa’ul-Khayr ─▶ Masaa’un-Noor  |  Ahlan wa Sahlan ─▶ Ahlan Bika/Biki!', notes: 'Arabic replies love escalating warmth ("morning of goodness" -> "morning of light!")!' },
    ],
    sections: [
      {
        heading: 'Morning, Evening, Hospitality & Farewell Etiquette',
        paragraphs: [
          'Arabic greetings weave rich poetic grace: greet friends in the morning with **صَبَاحُ الْخَيْرِ** (*Sabaaḥul-khayr*), answered **صَبَاحُ النُّورِ** (*Sabaaḥun-noor*); greet after sunset with **مَسَاءُ الْخَيْرِ** (*Masaa’ul-khayr*), answered **مَسَاءُ النُّورِ** (*Masaa’un-noor*). When welcoming a guest through your gate, declare warmly **أَهْلًا وَسَهْلًا** (*Ahlan wa sahlan* = "Welcome cleanly like family!"), answered **أَهْلًا بِكَ / بِكِ** (*Ahlan bika/biki*).',
        ],
      },
      {
        heading: 'Introducing Yourself & Everyday Classroom Arabic',
        paragraphs: [
          'Practise fluent two-line introductions right now: Ask **مَا اسْمُكَ؟** (*Masmuka?* to boy) / **مَا اسْمُكِ؟** (*Masmuki?* to girl), answer **اِسْمِي زَيْنَبُ / إِبْرَاهِيمُ** (*Ismee Zaynab / Ibrahim* = "My name is..."), ask origin **مِنْ أَيْنَ أَنْتَ / أَنْتِ؟** (*Min ayna anta/anti?* = "Where are you from?"), answer **أَنَا مِنْ نَيْجِيرِيَا** (*Anaa min Nayjeeriyaa*!), and close politely **تَشَرَّفْنَا** (*Tasharrafnaa* = "Honoured to meet you!") + **مَعَ السَّلَامَةِ** ("Goodbye!").',
        ],
      },
    ],
    typesList: [
      { name: 'Time-of-Day & Peace Greetings', description: 'As-salaamu ‘alaykum, Sabaaḥul-khayr, Masaa’ul-khayr, Ahlan wa sahlan.', example: 'Always return equal or warmer peace greeting back.' },
      { name: 'Polite Courtesy Phrases', description: 'Min faḍlika (Please), Shukran Jazeelan (Thank you very much), ‘Afwan (Welcome/Sorry), Law samaḥta (Excuse me).', example: 'Softens requests smoothly in markets and classrooms.' },
      { name: 'Self-Introduction & Classroom Verbs', description: 'Ismee..., Ana min..., Na‘am (Yes), Laa (No), Tafaddal/ee (Come in/Sit/Go ahead!).', example: 'Teacher says: إِجْلِسْ / إِجْلِسِي (Sit down!) or اِفْتَحِ الْكِتَابَ (Open the book!).' },
    ],
    characteristics: [
      'Male listener suffixes end in **-ka / -ta**; Female listener suffixes end in **-ki / -ti**.',
      'Polite greetings traditionally echo back stronger warmth (*khayr* goodness -> *noor* radiant light!).',
      'First-person possessive **"my"** adds long **-ee (ـي)** cleanly: **اِسْمٌ** (name) -> **اِسْمِي** (*ismee* = MY name!).',
      'Always answer *As-salaamu ‘alaykum* politely with full *Wa ‘alaykumu s-salaamu wa raḥmatullaah*.',
    ],
    advantages: [
      'Immediate conversational fluency builds confidence right from Week 1.',
      'Respectful greeting etiquette matches Nigerian traditional respect for elders beautifully.',
      'Mastering -ka/-ki and anta/anti sets up personal pronoun grammar effortlessly.',
    ],
    disadvantages: [
      'Mixing up masculine *anta / -ka* onto female elders sounds careless in formal dialogue exams.',
      'Literal English word-for-word guessing fails idioms like *Tafaddal* ("Please come in / have a seat / take this").',
      'Ignoring vocal ending shifts in connected speech (*Ma ismuka* -> *Masmuka*) sounds choppy.',
    ],
    table: {
      title: 'Essential Daily Arabic Greetings & Polite Phrases',
      headers: ['Arabic Script', 'Pronunciation', 'English Meaning'],
      rows: [
        ['السَّلَامُ عَلَيْكُمْ / وَعَلَيْكُمُ السَّلَامُ', 'As-salaamu ‘alaykum / Wa ‘alaykumu s-salaam', 'Peace be upon you / And upon you peace'],
        ['صَبَاحُ الْخَيْرِ / صَبَاحُ النُّورِ', 'Sabaaḥul-khayr / Sabaaḥun-noor', 'Good morning / Morning of light'],
        ['كَيْفَ حَالُكَ (حَالُكِ)؟', 'Kayfa ḥaaluka? (m) / ḥaaluki? (f)', 'How are you?'],
        ['بِخَيْرٍ، الْحَمْدُ لِلّٰهِ', 'Bi-khayrin, al-ḥamdu lillaah', 'Fine, all praise to Allah!'],
        ['مِنْ فَضْلِكَ (فَضْلِكِ) / شُكْرًا / عَفْوًا', 'Min faḍlika (ki) / Shukran / ‘Afwan', 'Please / Thank you / You’re welcome'],
        ['مَا اسْمُكَ (اسْمُكِ)؟ / اِسْمِي...', 'Masmuka (ki)? / Ismee...', 'What is your name? / My name is...'],
        ['إِلَى اللِّقَاءِ / مَعَ السَّلَامَةِ', 'Ilal-liqaa’ / Ma‘a s-salaamah', 'See you later / Goodbye (in peace)'],
      ],
    },
    diagram: {
      title: 'Greeting Dialogue Flow Between Amina & Musa',
      ascii:
        ' Musa:  "Sabaaḥul-khayr! Masmuki? Kayfa ḥaaluki?"  (-ki to Amina!)\n' +
        ' Amina: "Sabaaḥun-noor! Ismee Amina, ana bi-khayrin! Wa anta?"\n' +
        ' Musa:  "Al-ḥamdu lillaah! Tasharrafnaa — Ilal-liqaa’!"',
      description: 'Swapping -ka/-ki and anta/anti smoothly shows accurate conversational mastery.',
    },
    workedExamples: [
      {
        problem: 'Complete this polite morning dialogue spoken by an SS1 boy (Yusuf) greeting his female Arabic teacher (Ustadha Zainab), fixing any gender suffix carefully:\n1. Yusuf: "Good morning, Ustadha! How are you?"\n2. Ustadha Zainab: "Morning of light! Fine, praise Allah. Where are you from?"\n3. Yusuf: "I am from Nigeria. Thank you!"',
        steps: [
          '1. Yusuf asks female teacher -> use feminine **-ki**: "صَبَاحُ الْخَيْرِ يَا أُسْتَاذَةُ! كَيْفَ حَالُكِ؟" (*Sabaaḥul-khayr yaa Ustaadhatu! Kayfa ḥaaluki?*)',
          '2. Ustadha asks male student -> use masculine **أَنْتَ (anta)**: "صَبَاحُ النُّورِ! بِخَيْرٍ، الْحَمْدُ لِلّٰهِ. مِنْ أَيْنَ أَنْتَ؟" (*Min ayna anta?*)',
          '3. Yusuf replies: "أَنَا مِنْ نَيْجِيرِيَا. شُكْرًا!" (*Anaa min Nayjeeriyaa. Shukran!*)',
        ],
        answer: '1. Sabaaḥul-khayr! Kayfa ḥaaluki? 2. Sabaaḥun-noor! Bi-khayrin, al-ḥamdu lillaah. Min ayna anta? 3. Anaa min Nayjeeriyaa. Shukran!',
      },
      {
        problem: 'What single courteous Arabic word (**تَفَضَّلْ / تَفَضَّلِي**) handles ALL THREE of these situations smoothly: inviting a guest inside your sitting room, offering a plate of fruit, and letting an elder walk ahead?',
        steps: [
          '1. **تَفَضَّلْ** (*tafaḍḍal* to male) / **تَفَضَّلِي** (*tafaḍḍalee* to female) literally means "Do me the honour / Please go ahead / Help yourself / Come in / Sit down!"',
        ],
        answer: 'Tafaḍḍal (male) / Tafaḍḍalee (female).',
      },
    ],
    keyPoints: [
      'Traditional greetings pair warm wishes with elevated replies (*Sabaaḥul-khayr* -> *Sabaaḥun-noor*; *Ahlan wa sahlan* -> *Ahlan bika/biki*).',
      'Always switch possessive/subject endings neatly by gender: **-ka / anta** for males vs **-ki / anti** for females.',
      'Essential politeness toolkit: *Min faḍlika/ki* (Please), *Shukran* (Thank you), *‘Afwan* (You’re welcome / Excuse me), *Tafaḍḍal/ee* (Please come in/ahead).',
      'Use **اِسْمِي** (*ismee*) to introduce yourself and **مِنْ أَيْنَ أَنْتَ/أَنْتِ؟** to ask origin.',
      'Close warm conversations politely with *Tasharrafnaa* ("Nice to meet you"), *Ilal-liqaa’*, or *Ma‘a s-salaamah*.',
    ],
    topicSummary:
      'Daily Arabic courtesy flows naturally through paired peace and time-of-day salutations, respectful *Tafaḍḍal* and *Shukran* etiquette, clean first-person introductions, and disciplined *-ka/-ki* / *anta/anti* gender switching.',
    practiceQuestions: [
      { question: 'Give the proper traditional Arabic replies to: (a) صَبَاحُ الْخَيْرِ ; (b) السَّلَامُ عَلَيْكُمْ ; (c) شُكْرًا.', answer: '(a) صَبَاحُ النُّورِ (Sabaaḥun-noor); (b) وَعَلَيْكُمُ السَّلَامُ (Wa ‘alaykumu s-salaam); (c) عَفْوًا (‘Afwan).', explanation: 'Core conversational replies.' },
      { question: 'Rewrite "كَيْفَ حَالُكَ؟ مَا اسْمُكَ؟" so you can ask a FEMALE classmate politely.', answer: 'كَيْفَ حَالُكِ؟ مَا اسْمُكِ؟ (Kayfa ḥaaluki? Masmuki? — Kasrah "-ki" instead of Fathah "-ka").', explanation: 'Standard 2nd-person feminine possessive suffix.' },
      { question: 'Translate into Arabic: "My name is Musa. I am from Kano."', answer: 'اِسْمِي مُوسَى. أَنَا مِنْ كَانُو (Ismee Moosaa. Anaa min Kaanoo).', explanation: 'Adding -ee on Ism gives "my name".' },
      { question: 'What does "تَشَرَّفْنَا" (Tasharrafnaa) mean when shaking hands upon meeting someone new?', answer: '"We are honoured / Pleased to meet you!"', explanation: 'Courteous introductory expression.' },
      { question: 'Distinguish between "مَسَاءُ الْخَيْرِ" and "مَعَ السَّلَامَةِ".', answer: 'مَسَاءُ الْخَيْرِ (Masaa’ul-khayr) greets "Good evening!"; مَعَ السَّلَامَةِ (Ma‘a s-salaamah) bids farewell "Goodbye / Go in peace".', explanation: 'Look closely at Masaa’ vs Ma‘a!' },
      { question: 'How do you politely tell a female guest "Please have a seat / Come right in"?', answer: 'تَفَضَّلِي! (Tafaḍḍalee — adding feminine long "-ee"!).', explanation: 'Masculine form is تَفَضَّلْ (tafaḍḍal).' },
    ],
  },
  {
    id: 'sss-arabic-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'First Term',
    order: 6,
    title: 'Numbers 1 to 100 in Arabic',
    summary: 'Eastern vs Western Arabic Numerals (١٢٣ vs 123), Left-to-Right Number Direction Inside Right-to-Left Text!, Cardinal Numbers 1–10, 11–19, Tens (20–90), 21–99 ("Units Before Tens!"), and Gender Reversal (3–10) Intro.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Surprise fun fact: the world’s "1, 2, 3, 4, 5..." digits are called **Arabic Numerals** in English, yet Arab countries eastward use traditional **Eastern Arabic digits (١ ٢ ٣ ٤ ٥...)**! Even more surprising: inside Right-to-Left Arabic sentences, multi-digit numbers STILL read LEFT-TO-RIGHT—and saying "25" literally translates "Five and Twenty" (*khamsah wa ‘ishroon*)!',
    definitions: [
      { term: 'Eastern Arabic Digits (٠ – ٩)', meaning: 'Traditional digits used across Arabic books & Qurans: ٠(0), ١(1), ٢(2), ٣(3), ٤(4), ٥(5), ٦(6), ٧(7), ٨(8), ٩(9)—written LEFT-to-RIGHT inside numbers (٢٥ = 25)!' },
      { term: 'Numbers 1–10 (Core Roots)', meaning: '١ Waaḥid, ٢ Ithnaan, ٣ Thalaathah, ٤ Arba‘ah, ٥ Khamsah, ٦ Sittah, ٧ Sab‘ah, ٨ Thamaaniyah, ٩ Tis‘ah, ١٠ ‘Asharah.' },
      { term: 'Teens 11–19 ("-‘Ashara")', meaning: 'Stack unit + ten ("ahada ‘ashara" = 11, "ithnaa ‘ashara" = 12, "thalaathata ‘ashara" = 13 ... "tis‘ata ‘ashara" = 19).' },
      { term: 'Tens 20–90 ("-oon")', meaning: '٢٠ ‘Ishroon, ٣٠ Thalaathoon, ٤٠ Arba‘oon, ٥٠ Khamsoon, ٦٠ Sittoon, ٧٠ Sab‘oon, ٨٠ Thamaanoon, ٩٠ Tis‘oon; ١٠٠ Mi’ah!' },
      { term: 'Compound 21–99 ("Ones BEFORE Tens!")', meaning: 'Always speak the ONES digit FIRST linked by "wa" (and) BEFORE the TENS digit: ٢٥ = "خَمْسَةٌ وَعِشْرُونَ" (Five AND Twenty)!' },
    ],
    formulas: [
      { label: 'Two Direction Traps to Master Immediately!', expression: 'WRITING DIGITS: ٢٥ = 2 (Left!) + 5 (Right!) = 25   |   SPEAKING 21–99: "ONES (5) + وَ + TENS (20)" = Khamsah wa ‘Ishroon!', notes: 'Notice how digits write Left-to-Right (2 then 5), while spoken words voice Ones BEFORE Tens (5 then 20)!' },
      { label: 'Famous 3–10 Reverse-Gender ("Polarity") Rule', expression: 'Counted Noun MASCULINE -> Number 3–10 Takes FEMININE ة!  (e.g., ثَلَاثَةُ كُتُبٍ = 3 books; ثَلَاثُ سَيَّارَاتٍ = 3 cars!)', notes: 'Numbers 1 & 2 match gender normally; numbers 3–10 playfully take OPPOSITE gender (using singular gender check of noun)!' },
    ],
    sections: [
      {
        heading: 'Mastering 1–20, Tens (20–100) & Digit Symbols',
        paragraphs: [
          'Spot look-alike Eastern digits carefully so you never mix **٢ (2)** and **٣ (3)** or **٥ (5)** and **٠ (0)**: **١** = straight stick (1); **٢** = 1 hook left (2); **٣** = TWO hooks facing right (3 — count 3 prongs!); **٤** = backwards curly 3 (4); **٥** = hollow round circle (5! Wait: **٠** is a TINY DOT = zero, NOT a circle like English 0!!); **٦** = hooks RIGHT opposite ٢ (6); **٧** = V-mouth pointing UP to Heaven (7); **٨** = inverted V pointing DOWN (8); **٩** = lollipop 9! Always drill **٥ (5 circle) vs ٠ (0 dot)** and **٧ (7 up) vs ٨ (8 down)**!',
        ],
      },
      {
        heading: 'How Numbers 3–10 Count Nouns (Idafah + Plural)',
        paragraphs: [
          'Notice how Arabic counts objects across tiers: (1) One/Two follow noun as adjectives (**كِتَابٌ وَاحِدٌ** = 1 book); (2) **3–10 take PLURAL Genitive (-in) noun AND FLIP gender polarity**! Because *kitaab* (book, pl. *kutub*) is masculine singular, say **خَمْسَةُ كُتُبٍ** (5 books — *khamsatu* carries feminine ة!); because *sayyaarah* (car, pl. *sayyaaraat*) is feminine singular, say **خَمْسُ سَيَّارَاتٍ** (5 cars — drop ة on *khams*!). (3) **11–99 take SINGULAR Accusative (-an)** noun: **عِشْرُونَ كِتَابًا** (20 books — literally "twenty book-an")!',
        ],
      },
    ],
    typesList: [
      { name: 'Units 1–10', description: 'Waaḥid, Ithnaan, Thalaathah, Arba‘ah, Khamsah, Sittah, Sab‘ah, Thamaaniyah, Tis‘ah, ‘Asharah.', example: 'ثَلَاثَةُ أَقْلَامٍ (3 pens); أَرْبَعُ بَنَاتٍ (4 girls).' },
      { name: 'Teens 11–19 & Tens 20–100', description: 'Aḥada ‘ashara (11)... ‘Ishroon (20)... Khamsoon (50)... Mi’ah (100).', example: 'أَرْبَعُونَ طَالِبًا (40 students — singular accusative!).' },
      { name: 'Compounds 21–99', description: 'Say Ones + وَ (wa = and) + Tens cleanly.', example: '٣٧ = سَبْعَةٌ وَثَلَاثُونَ (sab‘ah wa thalaathoon = 7 & 30).' },
    ],
    characteristics: [
      'A tiny solid **dot (٠)** means ZERO, whereas an open **circle/loop (٥)** means FIVE!',
      'Number **٧ (7)** opens UPWARD like hands lifted skyward; **٨ (8)** points UP like a roof peak!',
      'Numbers **٢ (2)** and **٦ (6)** face opposite directions (٢ faces right; ٦ faces left!).',
      '11–99 use SINGULAR accusative counted nouns (*khamsa ‘ashara qalaman* = 15 pens), NOT plural!',
    ],
    advantages: [
      'Learning Eastern digits lets students read Qur’an Surah verses, Cairo billboards, and WAEC Arabic dates effortlessly.',
      'Knowing 20–90 simply pluralizes 3–9 roots into **-oon** (3 *thalaath* -> 30 *thalaathoon*; 4 *arba‘* -> 40 *arba‘oon*!).',
      'Units-before-tens parallels older English ("four and twenty blackbirds") cleanly.',
    ],
    disadvantages: [
      'Confusing Eastern ٥ (5) with English "0" is the #1 rookie score-killer on printed price tags!',
      'Mirroring ٢ (2) vs ٦ (6) or flipping ٧ (7) vs ٨ (8) scrambles exam years and page numbers.',
      'Using plural counted nouns after 20–99 instead of singular *qalaman* loses advanced grammar marks.',
    ],
    table: {
      title: 'Arabic Digits & Numbers 1–100 Quick Reference',
      headers: ['Digit', 'Value', 'Masculine Count Form (1–10) / Word', 'Pronunciation'],
      rows: [
        ['٠ / ١ / ٢', '0 / 1 / 2', 'صِفْرٌ / وَاحِدٌ / اِثْنَانِ', 'ṣifr / waaḥid / ithnaan'],
        ['٣ / ٤ / ٥', '3 / 4 / 5', 'ثَلَاثَةٌ / أَرْبَعَةٌ / خَمْسَةٌ', 'thalaathah / arba‘ah / khamsah'],
        ['٦ / ٧ / ٨', '6 / 7 / 8', 'سِتَّةٌ / سَبْعَةٌ / ثَمَانِيَةٌ', 'sittah / sab‘ah / thamaaniyah'],
        ['٩ / ١٠', '9 / 10', 'تِسْعَةٌ / عَشَرَةٌ', 'tis‘ah / ‘asharah'],
        ['١١ / ١٥', '11 / 15', 'أَحَدَ عَشَرَ / خَمْسَةَ عَشَرَ', 'aḥada ‘ashara / khamsata ‘ashara'],
        ['٢٠ / ٥٠ / ١٠٠', '20 / 50 / 100', 'عِشْرُونَ / خَمْسُونَ / مِائَةٌ', '‘ishroon / khamsoon / mi’ah'],
      ],
    },
    diagram: {
      title: 'Eastern Look-Alike Digit Memory Aid',
      ascii:
        ' ZERO vs FIVE:    ٠ (Tiny Dot = 0!)   |   ٥ (Full Loop Circle = 5!)\n' +
        ' SEVEN vs EIGHT:  ٧ (Open Cup Up = 7!) |   ٨ (Roof Peak Up = 8!)\n' +
        ' READING ١٩٦٠:    Read LEFT ─▶ RIGHT inside Arabic lines = 1-9-6-0!',
      description: 'Never mix up 0 (dot) with 5 (circle) or flip 7 and 8 when reading dates.',
    },
    workedExamples: [
      {
        problem: 'Read these Eastern Arabic years and figures accurately into standard Western numerals: (a) ١٩٦٠ ; (b) ٢٠٢٦ ; (c) ٥٠ ; (d) ٨٧ .',
        steps: [
          'Remember: Read digits LEFT to RIGHT!',
          '(a) ١(1) + ٩(9) + ٦(6) + ٠(0 dot) = 1960 (Nigeria’s Independence year!).',
          '(b) ٢(2) + ٠(0) + ٢(2) + ٦(6) = 2026.',
          '(c) ٥(5 circle!) + ٠(0 dot!) = 50.',
          '(d) ٨(8 peak!) + ٧(7 cup!) = 87.',
        ],
        answer: '(a) 1960; (b) 2026; (c) 50; (d) 87.',
      },
      {
        problem: 'Write and pronounce in Arabic: (a) 43; (b) 68; (c) "Four boys" vs "Four girls" (watch 3–10 Reverse Polarity!).',
        steps: [
          '(a) 43 -> Ones (3) + وَ + Tens (40) = ثَلَاثَةٌ وَأَرْبَعُونَ (*thalaathah wa arba‘oon*).',
          '(b) 68 -> Ones (8) + وَ + Tens (60) = ثَمَانِيَةٌ وَسِتُّونَ (*thamaaniyah wa sittoon*).',
          '(c) "Boy" (*walad*, pl. *awlaad*) is masculine -> 4 takes ة: **أَرْبَعَةُ أَوْلَادٍ** (*arba‘atu awlaadin*). "Girl" (*bint*, pl. *banaat*) is feminine -> 4 DROPS ة: **أَرْبَعُ بَنَاتٍ** (*arba‘u banaatin*)!',
        ],
        answer: '(a) ثَلَاثَةٌ وَأَرْبَعُونَ; (b) ثَمَانِيَةٌ وَسِتُّونَ; (c) أَرْبَعَةُ أَوْلَادٍ vs أَرْبَعُ بَنَاتٍ.',
      },
    ],
    keyPoints: [
      'Eastern Arabic digits (٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩) always write and read LEFT-TO-RIGHT even inside Right-to-Left Arabic sentences.',
      'Spot look-alikes carefully: ٠ = 0 (dot) vs ٥ = 5 (loop); ٢ = 2 vs ٦ = 6; ٧ = 7 (up) vs ٨ = 8 (down).',
      'Tens 20–90 adapt 2–9 roots with "-oon" (‘ishroon, thalaathoon, arba‘oon, khamsoon... tis‘oon); 100 = Mi’ah.',
      'Numbers 21–99 place ONES digit first joined by "wa" BEFORE TENS (*khamsah wa ‘ishroon* = 25).',
      'Numbers 3–10 take opposite gender of counted singular noun + plural genitive (*thalaathatu kutubin* = 3 books).',
    ],
    topicSummary:
      'Arabic numbering pairs left-to-right Eastern digits (٠–٩) with crisp 1–10 roots, "-oon" tens (20–90), Ones-before-Tens compounds (21–99), and playful 3–10 gender polarity alongside singular accusative nouns from 11–99.',
    practiceQuestions: [
      { question: 'Convert these Eastern Arabic numbers into Western digits: ٧٥ , ٣٠٦ , ١٩٩٩ , ٨٢.', answer: '75, 306, 1999, 82.', explanation: 'Read numerals left-to-right cleanly.' },
      { question: 'How do you say 35 and 94 in Arabic (remembering Ones-before-Tens)?', answer: '35: خَمْسَةٌ وَثَلَاثُونَ (khamsah wa thalaathoon); 94: أَرْبَعَةٌ وَتِسْعُونَ (arba‘ah wa tis‘oon).', explanation: 'Say units + "wa" + tens.' },
      { question: 'Distinguish visually between Eastern digit ٥ and Eastern digit ٠.', answer: '٠ is a tiny solid DOT meaning Zero (0), whereas ٥ is an open closed loop/circle meaning Five (5)!', explanation: 'Very common WAEC visual trick.' },
      { question: 'Apply 3–10 Gender Polarity to translate "Three pens" (قَلَمٌ masc., pl. أَقْلَامٌ) vs "Three bags" (حَقِيبَةٌ fem., pl. حَقَائِبُ).', answer: 'Three pens: ثَلَاثَةُ أَقْلَامٍ (has ة because qalam is masc.); Three bags: ثَلَاثُ حَقَائِبَ (no ة because haqeebah is fem.).', explanation: 'Numbers 3–10 mirror opposite singular gender.' },
      { question: 'What is the Arabic word for 100?', answer: 'مِائَةٌ (Mi’ah).', explanation: '200 = مِائَتَانِ (Mi’ataan).' },
      { question: 'Which grammatical number (Singular or Plural) follows Arabic numbers from 11 to 99?', answer: 'SINGULAR Accusative (ending "-an", e.g., عِشْرُونَ طَالِبًا = 20 students)!', explanation: 'Only 3–10 take plural counted nouns!' },
    ],
  },
  {
    id: 'sss-arabic-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'First Term',
    order: 7,
    title: 'Nouns, Gender & Dual/Plurals',
    summary: 'Grammatical Gender (Mudhakkar Masc. vs Mu’annath Fem. via ة / ى / اء + Natural & Irregular Feminines), Singular-Dual-Plural (Al-Muthanna -aan/-ayn!), Sound Masc/Fem Plurals, and Broken Plurals (Jam‘ Taksir).',
    readMinutes: 16,
    notes: [],
    introduction:
      'English counts simply "One pen, two pens, ten pens"—jumping straight from One to Many! Classical Arabic goes a thrilling step further with THREE grammatical numbers (**Singular, Special TWO-Dual, and 3+ Plural**) alongside crisp Masculine vs Feminine nouns whose endings echo across every matching adjective and verb!',
    definitions: [
      { term: 'Grammatical Gender (Mudhakkar vs Mu’annath)', meaning: 'Arabic has NO "it"! Every object is either MASCULINE (default, e.g., قَلَمٌ pen, بَيْتٌ house) or FEMININE (marked usually by Taa Marbutah ة — سَيَّارَةٌ car, طَاوِلَةٌ table — plus natural females like أُمٌّ mother!).' },
      { term: 'Hidden Feminines (Sama‘iyyah)', meaning: 'Important nouns feminine WITHOUT ة: paired body organs (عَيْن eye, يَد hand, رِجْل foot, أُذُن ear), fire (نَار), sun (شَمْس), earth/land (أَرْض), city/country names (نَيْجِيرِيَا, مَكَّة)!' },
      { term: 'Dual Number (Al-Muthanna — EXACTLY 2!)', meaning: 'Adding **ـَانِ (-aani)** (Subject/Nominative) or **ـَيْنِ (-ayni)** (Object/Genitive) onto ANY singular noun means "EXACTLY TWO" without writing "2"! (قَلَمَانِ = two pens!)' },
      { term: 'Sound Plurals (Jam‘ Saalim)', meaning: 'Regular intact plurals: Sound MASCULINE adds **ـُونَ / ـِينَ** (rational male/mixed humans only: مُعَلِّمُونَ teachers); Sound FEMININE swaps **ة** -> **ـَاتٌ / ـَاتٍ** (مُعَلِّمَاتٌ female teachers; سَيَّارَاتٌ cars!).' },
      { term: 'Broken Plural (Jam‘ Taksir)', meaning: 'Internal vowel reshaping ("breaking" singular skeleton rather than adding a tail—just like English *foot -> feet*, *man -> men*!): كِتَابٌ -> **كُتُبٌ** (books); قَلَمٌ -> **أَقْلَامٌ** (pens); بَيْتٌ -> **بُيُوتٌ** (houses)!' },
    ],
    formulas: [
      { label: 'Three Grammatical Numbers Formula (Single ─▶ Dual ─▶ Plural)', expression: '1 (Mufrad): مُسْلِمٌ  |  2 (Muthanna): مُسْلِمَانِ (-aan/-ayn!)  |  3+ (Jam‘): مُسْلِمُونَ (-oon/-een!)', notes: 'To form Dual of a Feminine ة word (سَيَّارَةٌ), UNLOCK ة back into normal ت first: سَيَّارَتَانِ (sayyaarataan)!' },
      { label: 'Non-Human Plural Grammar Gold Rule!', expression: 'ANY Non-Human Plural (Broken or -aat: كُتُبٌ books / سَيَّارَاتٌ cars) Acts Grammatically FEMININE SINGULAR! (هٰذِهِ كُتُبٌ جَمِيلَةٌ!)', notes: 'Shockingly useful shortcut: treat "books/cars/pens" like "she/it fem. sing." when choosing adjectives & verbs!' },
    ],
    sections: [
      {
        heading: 'Gender Clues & Uncovering Hidden Feminines',
        paragraphs: [
          'Nearly 85% of feminine nouns advertise themselves openly with **ة** (*madrasah*, *kura* ball, *ghurfah* room), or rarely **ى** (*kubraa*) / **اء** (*ṣaḥraa’* desert). Yet watch two exam traps: (1) Natural male roles carrying ة like **خَلِيفَةٌ** (Caliph) or **أُسَامَةُ** stay **MASCULINE** despite ة; (2) Paired body parts (**عَيْنٌ** eye, **يَدٌ** hand, **أُذُنٌ** ear, **رِجْلٌ** leg) plus natural phenomena (**شَمْسٌ** sun, **أَرْضٌ** earth, **نَارٌ** fire, **سَمَاءٌ** sky) plus ALL cities/countries are **FEMININE**!',
        ],
      },
      {
        heading: 'Dual (-aani / -ayni), Sound Plurals (-oon / -aat) & Broken Plurals',
        paragraphs: [
          'Forming the **Dual** works 100% regularly on EVERY Arabic noun: simply attach **ـَانِ** (*-aani*) for subjects or **ـَيْنِ** (*-ayni*) after verbs/prepositions (**بَابَانِ** = 2 doors; **بِنْتَانِ** = 2 girls; **جَامِعَتَانِ** = 2 universities—opening ة cleanly into ـتـ!).',
          'For **3+ Plurals**: Sound Masculine (**ـُونَ / ـِينَ**) applies strictly to **male/mixed rational human beings** (*muhandisoon* engineers); Sound Feminine (**ـَات**) pluralizes female humans AND many non-human nouns (*mustashfayaat* hospitals, *sayyaaraat* cars); while **Broken Plurals** reshape everyday nouns (*rajul* -> *rijaal* men; *walad* -> *awlaad* boys; *masjid* -> *masaajid* mosques)! Crucially: any **Non-Human Plural** takes **Feminine Singular** agreement (**كُتُبٌ جَمِيلَةٌ** = beautiful books)!',
        ],
      },
    ],
    typesList: [
      { name: 'Dual (Al-Muthanna = 2)', description: 'Noun + ـَانِ (Nom.) or ـَيْنِ (Acc./Gen.).', example: 'طَالِبَانِ (two male students) / طَالِبَتَانِ (two female students).' },
      { name: 'Sound Plurals (Masc -oon & Fem -aat)', description: 'Suffix plurals keeping stem letters intact.', example: 'مُسْلِمُونَ (Muslim men/group) vs مُسْلِمَاتٌ (Muslim women).' },
      { name: 'Broken Plurals (Jam‘ Taksir)', description: 'Pattern-shifted plurals common across classic nouns.', example: 'قَلَم -> أَقْلَام ; كِتَاب -> كُتُب ; بَيْت -> بُيُوت ; مَسْجِد -> مَسَاجِد.' },
    ],
    characteristics: [
      'Arabic has zero "neuter/it" gender—every single inanimate desk, pen, sun, or city is either Masc. or Fem.',
      'Dual (-aan / -ayn) eliminates writing "two" before nouns in normal speech.',
      'Sound Masculine (-oon / -een) is strictly reserved for human beings (never say قَلَمُونَ for pens!).',
      'Non-human plurals universally take Feminine Singular demonstrative & adjective forms!',
    ],
    advantages: [
      'Dual suffixes pack crystal precision ("both hands", "two eyes") smoothly into single words.',
      'Non-human plural = feminine singular shortcut simplifies adjective matching dramatically.',
      'Recognizing common Broken Plural patterns speeds up reading novels without dictionary lookups.',
    ],
    disadvantages: [
      'Applying Sound Masculine *-oon* wrongly onto non-humans (like saying *kitaboon*!) marks beginner errors.',
      'Broken plurals do not follow one single predictable formula—must be learned alongside singular words.',
      'Forgetting that feminine *‘ayn* (eye) or *shams* (sun) lack ة confuses adjective matching.',
    ],
    table: {
      title: 'Arabic Number & Plural Formation Blueprint',
      headers: ['Category', 'Singular', 'Dual (2)', 'Plural (3+)'],
      rows: [
        ['Human Male (Sound Masc.)', 'مُعَلِّمٌ (teacher m.)', 'مُعَلِّمَانِ', 'مُعَلِّمُونَ / مُعَلِّمِينَ'],
        ['Human Female (Sound Fem.)', 'مُعَلِّمَةٌ (teacher f.)', 'مُعَلِّمَتَانِ', 'مُعَلِّمَاتٌ / مُعَلِّمَاتٍ'],
        ['Broken Plural (Masc. Object)', 'قَلَمٌ (pen)', 'قَلَمَانِ', 'أَقْلَامٌ (pens — treats fem. sing.!)'],
        ['Broken Plural (Masc. Object)', 'كِتَابٌ (book)', 'كِتَابَانِ', 'كُتُبٌ (books — treats fem. sing.!)'],
        ['Paired Body / Hidden Fem.', 'يَدٌ (hand f.)', 'يَدَانِ (two hands)', 'أَيْدٍ (hands)'],
      ],
    },
    diagram: {
      title: 'Non-Human Plural -> Feminine Singular Agreement Rule',
      ascii:
        ' 1 Book (Masc. Sing):    هٰذَا كِتَابٌ جَدِيدٌ   (Masc. هٰذَا + Masc. جَدِيدٌ)\n' +
        ' 3+ Books (Broken Pl.):  هٰذِهِ كُتُبٌ جَدِيدَةٌ  (Switches to FEM. SING. هٰذِهِ + جَدِيدَةٌ!)',
      description: 'Every non-human plural flips demonstratives and adjectives gracefully into Feminine Singular.',
    },
    workedExamples: [
      {
        problem: 'Give the Dual (ـَانِ) AND Plural (3+) forms for each noun: (a) طَالِبَةٌ (female student); (b) مَسْجِدٌ (mosque); (c) مُهَنْدِسٌ (male engineer).',
        steps: [
          '(a) طَالِبَةٌ -> Open ة into ت for Dual: طَالِبَتَانِ! Sound Fem. Plural swaps ة for ـَات: طَالِبَاتٌ!',
          '(b) مَسْجِدٌ -> Dual: مَسْجِدَانِ! Broken Plural (Mafaa‘il pattern): مَسَاجِدُ!',
          '(c) مُهَنْدِسٌ -> Dual: مُهَنْدِسَانِ! Sound Masc. Human Plural: مُهَنْدِسُونَ!',
        ],
        answer: '(a) طَالِبَتَانِ / طَالِبَاتٌ ; (b) مَسْجِدَانِ / مَسَاجِدُ ; (c) مُهَنْدِسَانِ / مُهَنْدِسُونَ.',
      },
      {
        problem: 'Match the correct adjective ("كَبِيرٌ" big m. vs "كَبِيرَةٌ" big f.) to: (a) شَمْسٌ (sun); (b) بُيُوتٌ (houses, plural of بَيْتٌ); (c) مَدْرَسَتَانِ (two schools).',
        steps: [
          '(a) شَمْسٌ (sun) = Hidden Feminine! -> شَمْسٌ كَبِيرَةٌ.',
          '(b) بُيُوتٌ = Non-human plural! Takes Feminine Singular agreement -> بُيُوتٌ كَبِيرَةٌ!',
          '(c) مَدْرَسَتَانِ = Feminine Dual! Adjective matches Dual Feminine -> مَدْرَسَتَانِ كَبِيرَتَانِ!',
        ],
        answer: '(a) كَبِيرَةٌ ; (b) كَبِيرَةٌ ; (c) كَبِيرَتَانِ.',
      },
    ],
    keyPoints: [
      'Arabic nouns are either Masculine (default) or Feminine (usually ة, plus paired body parts, sun, earth, fire, and cities/countries).',
      'Dual (Al-Muthanna) marks EXACTLY TWO cleanly by suffixing ـَانِ (Nom.) or ـَيْنِ (Acc./Gen.).',
      'Open Taa Marbutah (ة) into normal ـتـ cleanly before attaching Dual endings (سَيَّارَةٌ -> سَيَّارَتَانِ).',
      'Sound Masculine (ـُونَ) serves human males/mixed groups; Sound Feminine (ـَات) serves female humans & certain objects; Broken Plurals reshape stems internally.',
      'All Non-Human Plurals require Feminine Singular agreement on pronouns and adjectives.',
    ],
    topicSummary:
      'Arabic noun morphology categorizes every entity as Masculine or Feminine, distinguishes Singular, Two-item Dual (ـَانِ/ـَيْنِ), and 3+ Plural across Sound Masc/Fem and Broken patterns, while treating non-human plurals as Feminine Singular.',
    practiceQuestions: [
      { question: 'Give THREE Arabic words that are grammatically FEMININE even though they do NOT end in Taa Marbutah (ة).', answer: 'شَمْسٌ (sun), عَيْنٌ (eye), يَدٌ (hand), أَرْضٌ (earth), نَارٌ (fire), نَيْجِيرِيَا (Nigeria).', explanation: 'Paired limbs, nature forces, and city/country names.' },
      { question: 'How do you convert مُسْلِمَةٌ (a Muslim woman) and بَيْتٌ (a house) into DUAL ("two")?', answer: 'مُسْلِمَتَانِ (muslimataan — ة opens to ت!) and بَيْتَانِ (baytaan).', explanation: 'Suffix -aani (subject) or -ayni (object).' },
      { question: 'Why is saying "أَقْلَامُونَ" for "pens" grammatically impossible in Arabic?', answer: 'Because Sound Masculine Plural (ـُونَ) is used ONLY for rational human beings—non-human "qalam" takes the Broken Plural أَقْلَامٌ!', explanation: 'Reserve -oon for human professions/persons.' },
      { question: 'State the "Non-Human Plural" agreement rule with one short Arabic phrase example.', answer: 'Every non-human plural takes FEMININE SINGULAR adjectives and demonstratives—e.g., أَقْلَامٌ جَمِيلَةٌ ("beautiful pens") or هٰذِهِ سَيَّارَاتٌ ("these are cars").', explanation: 'Crucial rule in Arabic syntax.' },
      { question: 'Write the common Broken Plurals of: كِتَابٌ (book), وَلَدٌ (boy), and مَسْجِدٌ (mosque).', answer: 'كُتُبٌ (kutub), أَوْلَادٌ (awlaad), مَسَاجِدُ (masaajid).', explanation: 'Internal broken pattern reshaping.' },
      { question: 'Why is the noun خَلِيفَةٌ (Caliph / male ruler) treated as Masculine even though it ends in ة?', answer: 'Real biological/social male roles outweigh formal ة endings (known as "Haqiqi" natural gender).', explanation: 'Say هٰذَا خَلِيفَةٌ, not هٰذِهِ.' },
    ],
  },
  {
    id: 'sss-arabic-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-arabic',
    term: 'First Term',
    order: 8,
    title: 'Personal & Demonstrative Pronouns',
    summary: 'Complete Detached Personal Pronouns (Munfasilah: Ana, Anta/Anti/Antuma/Antum, Huwa/Hiya/Hum), Attached Suffix Pronouns (Muttasilah: -ee, -ka/-ki, -hu/-haa), and Demonstratives (Haadhaa/Haadhihi/Dhaalika/Tilka/Haa’ulaa’i).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Arabic pronouns pack astonishing precision! Rather than stretching English "you" clumsily over one boy, one girl, two friends, or ten women, Arabic assigns crystal-clear words for **1st, 2nd, and 3rd person** across **Masculine, Feminine, Dual, and Plural**—alongside sleek Attached Suffixes gluing "my/your/his/her" straight onto nouns and prepositions!',
    definitions: [
      { term: 'Detached Pronouns (Al-Dama’ir al-Munfasilah)', meaning: 'Standalone subject pronouns ("I, you, he, she, we, they"): أَنَا (I), نَحْنُ (we), أَنْتَ/أَنْتِ (you m/f), أَنْتُمَا (you 2), أَنْتُمْ/أَنْتُنَّ (you pl.), هُوَ/هِيَ (he/she), هُمَا (they 2), هُمْ/هُنَّ (they pl.).' },
      { term: 'Attached Pronouns (Al-Dama’ir al-Muttasilah)', meaning: 'Possessive/object suffixes glued straight onto noun/verb/preposition ends: ـي (my), ـنَا (our), ـكَ/ـكِ (your m/f), ـكُمْ (your pl.), ـهُ/ـهَا (his/her), ـهُمْ (their)!' },
      { term: 'Near Demonstratives (Isim Ishaarah Qareeb)', meaning: '"This / These" close by: هٰذَا (this m.), هٰذِهِ (this f. & non-human pl.!), هٰذَانِ/هَاتَانِ (these 2!), هٰؤُلَاءِ (these humans pl.!).' },
      { term: 'Far Demonstratives (Isim Ishaarah Ba‘eed)', meaning: '"That / Those" distant: ذٰلِكَ (that m.), تِلْكَ (that f. & non-human pl.!), أُولٰئِكَ (those humans pl.!).' },
      { term: 'Nominal Subject Sentence ("Is-a" Link!)', meaning: 'Present-tense Arabic drops "is/am/are" completely! هٰذَا قَلَمٌ = "This IS a pen"; هُوَ طَالِبٌ = "He IS a student"; قَلَمُهُ جَدِيدٌ = "His pen IS new!"' },
    ],
    formulas: [
      { label: 'Demonstrative Definite vs Indefinite Switch ("THIS book" vs "THIS IS a book!")', expression: 'هٰذَا كِتَابٌ = "This IS a book!" (Sentence!)   |   هٰذَا الْكِتَابُ = "THIS book..." (Phrase waiting for Predicate!)', notes: 'Adding الـ directly after هٰذَا/هٰذِهِ fuses them into one noun phrase ("this book") instead of a full sentence!' },
      { label: 'Suffix Pronoun Vowel Harmony Check', expression: 'Usually ـهُ ("his": كِتَابُهُ)  |  After Kasrah / ـي, ـهُ Shifts Softly to ـهِ ("in his book": فِي كِتَابِهِ / عَلَيْهِ)!', notes: 'Easy ear comfort shift: *kitaabuhu*, *fi kitaabihi*!' },
    ],
    sections: [
      {
        heading: 'Detached Subject Pronouns vs Attached Possessive Suffixes',
        paragraphs: [
          'Every Detached Pronoun acts as an independent Subject (*Anaa mu‘allimun* = I am a teacher; *Hum tullaabun* = They are students). Whenever expressing ownership ("MY pen", "HER house", "OUR school") OR prepositional objects ("to HIM", "from YOU"), NEVER write detached *qalam anaa*! Glue the matching **Attached Suffix** directly onto the noun (removing Tanwin cleanly!): **قَلَمِي** (*qalamee* = my pen), **بَيْتُهَا** (*baytuhaa* = her house), **مَدْرَسَتُنَا** (*madrasatunaa* = our school), **لَكُمْ** (*lakum* = for you all)!',
        ],
      },
      {
        heading: 'Mastering Near & Far Demonstratives Cleanly',
        paragraphs: [
          'Point cleanly near and far: **هٰذَا** (this masc.) / **ذٰلِكَ** (that masc.); **هٰذِهِ** (this fem.) / **تِلْكَ** (that fem.); **هٰؤُلَاءِ** (these 3+ humans!) / **أُولٰئِكَ** (those 3+ humans!). And watch the unforgettable non-human rule again: point at a shelf of 10 books or 5 cars using **FEMININE SINGULAR**: **هٰذِهِ كُتُبٌ** ("These are books!") and **تِلْكَ سَيَّارَاتٌ** ("Those are cars!")—NEVER use *haa’ulaa’i* for inanimate books!',
        ],
      },
    ],
    typesList: [
      { name: '1st, 2nd & 3rd Detached Pronouns', description: 'Ana, Nahnu | Anta, Anti, Antuma, Antum, Antunna | Huwa, Hiya, Huma, Hum, Hunna.', example: 'نَحْنُ نَيْجِيرِيُّونَ ("We are Nigerians").' },
      { name: 'Possessive Attached Suffixes', description: '-ee (my), -naa (our), -ka/-ki/-kum (your), -hu/-haa/-hum (his/her/their).', example: 'أُسْتَاذُكَ (your male teacher), غُرْفَتُهَا (her room — opening ة into ـتُـ!).' },
      { name: 'Demonstratives (Near & Far)', description: 'Haadhaa / Haadhihi / Haa’ulaa’i | Dhaalika / Tilka / Ulaa’ika.', example: 'تِلْكَ مَسَاجِدُ كَبِيرَةٌ ("Those are big mosques").' },
    ],
    characteristics: [
      'Arabic drops the present-tense "am / is / are" verb completely in nominal sentences (**أَنَا سَعِيدٌ** = "I [am] happy").',
      'Attaching possessive suffixes strips Tanwin cleanly and opens Taa Marbutah **ة** into **ـتـ** (**سَيَّارَةٌ** -> **سَيَّارَتِي** = my car!).',
      'Human plurals use **هٰؤُلَاءِ / أُولٰئِكَ**; Non-human plurals use **هٰذِهِ / تِلْكَ**!',
      'Adding **الـ** right after هٰذَا changes "This IS a..." into "This [noun]..." (*Haadha l-waladu dhakiyyun* = "This boy is smart").',
    ],
    advantages: [
      '12–14 crisp pronouns eliminate all English ambiguity between singular/dual/plural and male/female "you".',
      'Compact attached suffixes keep sentences tight and musical (*Rabbunaa* = Our Lord!).',
      'Checking presence/absence of **الـ** after Demonstratives translates full sentences vs noun phrases accurately.',
    ],
    disadvantages: [
      'Using **هٰؤُلَاءِ** wrongly before inanimate objects (*haa’ulaa’i kutubun*!) is a common beginner grammar mistake.',
      'Forgetting to open Taa Marbutah **ة** into **ـتـ** before attaching **-ee / -ka / -haa** writes broken script (*sayyaarahee*?!).',
      'Omitting hidden "is/are" in English translation misses the complete sentence boundary.',
    ],
    table: {
      title: 'Complete Detached vs Attached Pronouns & Demonstratives',
      headers: ['Person / Role', 'Detached Pronoun', 'Attached Suffix', 'Example on بَيْتٌ (House)'],
      rows: [
        ['1st Sing. (I / My)', 'أَنَا (Anaa)', 'ـي (-ee)', 'بَيْتِي (my house)'],
        ['1st Pl. (We / Our)', 'نَحْنُ (Naḥnu)', 'ـنَا (-naa)', 'بَيْتُنَا (our house)'],
        ['2nd Sing. M/F (You / Your)', 'أَنْتَ / أَنْتِ', 'ـكَ / ـكِ', 'بَيْتُكَ / بَيْتُكِ (your house)'],
        ['2nd Pl. M (You all)', 'أَنْتُمْ (Antum)', 'ـكُمْ (-kum)', 'بَيْتُكُمْ (your house pl.)'],
        ['3rd Sing. M/F (He/She)', 'هُوَ / هِيَ', 'ـهُ / ـهَا', 'بَيْتُهُ / بَيْتُهَا (his/her house)'],
        ['3rd Pl. M (They)', 'هُمْ (Hum)', 'ـهُمْ (-hum)', 'بَيْتُهُمْ (their house)'],
      ],
    },
    diagram: {
      title: 'The "This Is a Book" vs "This Book Is Good" Rule',
      ascii:
        ' NO الـ AFTER هٰذَا:   هٰذَا + قَلَمٌ  =  "This IS a pen." (Complete Sentence!)\n' +
        ' WITH الـ AFTER هٰذَا: هٰذَا + الْقَلَمُ + جَدِيدٌ = "THIS pen is new!" (Phrase + Predicate!)',
      description: 'An indefinite noun right after Haadhaa completes the sentence; a definite الـ noun attaches directly onto Haadhaa.',
    },
    workedExamples: [
      {
        problem: 'Attach the correct possessive suffix onto **حَقِيبَةٌ** (*ḥaqeebah* = bag) for: (a) MY bag; (b) HER bag; (c) YOUR (male) bag; (d) THEIR (masc. plural) bag.',
        steps: [
          'First drop Tanwin & open Taa Marbutah ة -> ت!',
          '(a) My -> حَقِيبَتِي (*ḥaqeebatee* — note -ee forces Kasrah on تِ!).',
          '(b) Her -> حَقِيبَتُهَا (*ḥaqeebatuhaa*).',
          '(c) Your (m.) -> حَقِيبَتُكَ (*ḥaqeebatuka*).',
          '(d) Their (m. pl.) -> حَقِيبَتُهُمْ (*ḥaqeebatuhum*).',
        ],
        answer: '(a) حَقِيبَتِي ; (b) حَقِيبَتُهَا ; (c) حَقِيبَتُكَ ; (d) حَقِيبَتُهُمْ .',
      },
      {
        problem: 'Choose the exact correct Demonstrative (**هٰذَا / هٰذِهِ / هٰؤُلَاءِ / تِلْكَ**) for each sentence: (a) "___ are diligent teachers" (مُعَلِّمُونَ مُجْتَهِدُونَ); (b) "___ are wide classrooms" (فُصُولٌ وَاسِعَةٌ, near); (c) "___ school (distant) is clean" (مَدْرَسَةٌ).',
        steps: [
          '(a) Human plural -> **هٰؤُلَاءِ** مُعَلِّمُونَ مُجْتَهِدُونَ.',
          '(b) Non-human plural near (فُصُول = classrooms) -> Feminine Singular near **هٰذِهِ** فُصُولٌ وَاسِعَةٌ!',
          '(c) Feminine singular far -> **تِلْكَ** الْمَدْرَسَةُ نَظِيفَةٌ (or تِلْكَ مَدْرَسَةٌ نَظِيفَةٌ).',
        ],
        answer: '(a) هٰؤُلَاءِ ; (b) هٰذِهِ ; (c) تِلْكَ.',
      },
    ],
    keyPoints: [
      'Detached pronouns stand alone as Subjects (أَنَا, نَحْنُ, أَنْتَ, أَنْتِ, هُوَ, هِيَ, هُمْ); Attached suffixes express possession ("my/your/his/her") and object pronouns.',
      'Open feminine ة into ـتـ cleanly and strip Tanwin whenever attaching possessive suffixes (*madrasatee* = my school).',
      'Near Demonstratives: هٰذَا (m.), هٰذِهِ (f. + non-human pl.), هٰؤُلَاءِ (human pl.); Far: ذٰلِكَ (m.), تِلْكَ (f. + non-human pl.), أُولٰئِكَ (human pl.).',
      'An indefinite noun after هٰذَا forms "This IS a..."; a definite الـ noun forms "THIS [noun]...".',
      'Present-tense nominal sentences omit "is/am/are" cleanly.',
    ],
    topicSummary:
      'Arabic Personal Pronouns (detached subjects and attached possessive suffixes) and Near/Far Demonstratives encode exact person, gender, and number—linking nominal sentences without "is/am/are" while routing all non-human plurals cleanly through Feminine Singular.',
    practiceQuestions: [
      { question: 'Write all six core singular & plural Detached Pronouns: I, We, You (m.), You (f.), He, She, They (m.).', answer: 'أَنَا (I), نَحْنُ (We), أَنْتَ (You m.), أَنْتِ (You f.), هُوَ (He), هِيَ (She), هُمْ (They m.).', explanation: 'Core subject pronoun foundation.' },
      { question: 'Translate into single connected Arabic words: (a) "My book"; (b) "Her car"; (c) "Our teacher (m.)".', answer: '(a) كِتَابِي (kitaabee); (b) سَيَّارَتُهَا (sayyaaratuhaa); (c) مُعَلِّمُنَا (mu‘allimunaa).', explanation: 'Note ة opens to ت in سَيَّارَتُهَا!' },
      { question: 'Translate clearly noticing the definite article difference: "هٰذَا قَلَمٌ" vs "هٰذَا الْقَلَمُ جَدِيدٌ".', answer: '"هٰذَا قَلَمٌ" = "This is a pen." | "هٰذَا الْقَلَمُ جَدِيدٌ" = "This pen is new."', explanation: 'Al- binds noun tightly to demonstrative.' },
      { question: 'Why MUST you say "تِلْكَ أَقْلَامٌ" (Those are pens) instead of "أُولٰئِكَ أَقْلَامٌ"?', answer: 'Because أُولٰئِكَ / هٰؤُلَاءِ apply strictly to plural human beings; all non-human plurals use feminine singular تِلْكَ / هٰذِهِ.', explanation: 'Top non-human plural grammar check.' },
      { question: 'What is the Dual 2nd-Person pronoun ("the two of you") and Dual 3rd-Person pronoun ("the two of them")?', answer: 'أَنْتُمَا (antumaa = you two) and هُمَا (humaa = they two).', explanation: 'Same dual form serves both male and female pairs!' },
      { question: 'Why does the possessive suffix "his" (ـهُ) shift pronunciation softly to (ـهِ) in "فِي بَيْتِهِ" ("in his house")?', answer: 'Vowel assimilation after the final Kasrah (بَيْتِـ) makes "-ihi" glide far smoother than "-ihu".', explanation: 'Pure phonetic harmony rule.' },
    ],
  },
];
