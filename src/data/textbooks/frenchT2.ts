import type { ExtraSubjectTopic } from '../../types';

export const FRENCH_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-fr-2',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'Second Term',
    order: 9,
    title: 'Classroom Objects & Colours (Agreement!)',
    summary:
      'Classroom vocabulary ("Dans la salle de classe": le stylo, le cahier, la table, la règle, le tableau, le sac, le dictionnaire) plus French colours ("Les Couleurs") and strict gender/plural agreement rules.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Point around your classroom in French: "un cahier bleu", "une gomme blanche", "des stylos rouges", "deux tables marron"! Notice something super intriguing? Most French colour words change endings to match Feminine (-e) and Plural (-s), EXCEPT two stubborn invariable colours ("marron" brown and "orange" orange) that NEVER change ending—no matter what!',
    definitions: [
      { term: 'Les Objets de Classe (Classroom Items)', meaning: 'Essential school vocabulary: le livre (book), le cahier (notebook), le stylo (pen), le crayon (pencil), la gomme (eraser), la règle (ruler), la trousse (pencil case), le sac (bag), le tableau (board).' },
      { term: 'Accord des Couleurs (Colour Agreement)', meaning: 'Rule whereby colours sit AFTER the noun and add "-e" for feminine and "-s" for plural: "un stylo vert" (m.), "une règle verte" (f.), "des règles vertes" (f.pl.).' },
      { term: 'Couleurs Déjà Terminées en -e', meaning: 'Four high-frequency colours already ending in silent "-e" ("rouge, jaune, rose, beige") stay identical in masc./fem. singular ("un sac rouge / une table rouge") and only add "-s" in plural!' },
      { term: 'Couleurs Irrégulières (blanc / violet)', meaning: 'Colours shifting letters before feminine "-e": blanc → blanche (white), violet → violette (purple)!' },
      { term: 'Couleurs Invariables (marron & orange)', meaning: 'Colours named after nuts/fruits ("marron" chestnut brown, "orange") NEVER add "-e" or "-s" ("des chaussures marron", "des robes orange")!' },
    ],
    formulas: [
      { label: 'French Colour Position & Agreement Pattern', expression: '[Article + Noun]  +  [Colour + (Fem -e?) + (Plural -s?)]\nEx: "une gomme blanche"  |  "des cahiers bleus"  |  "des chaises marron (NO -s!)"', notes: 'Wait: Notice French ALWAYS puts colour AFTER the noun ("un livre noir", NEVER "un noir livre")!' },
      { label: 'Special Feminine Shifts to Memorize', expression: 'blanc → blanche  |  violet → violette  |  noir → noire  |  bleu → bleue  |  vert → verte  |  gris → grise', notes: 'Watch "gris" (grey): Masc. already ends in "-s" ("des sacs gris" adds NO extra s!), Fem. becomes "grise / grises"!' },
    ],
    sections: [
      {
        heading: 'Inside La Salle de Classe: Essential Objects and Prepositions',
        paragraphs: [
          'Picture your desk ("le bureau / le pupitre"): inside "mon sac à dos" (my backpack) sit "un livre de français", "des cahiers", "une trousse" holding "un stylo bleu", "un crayon noir", "une gomme", "une règle", and "un taille-crayon" (sharpener). Across the room hang "le tableau noir / blanc" (board), "la craie" (chalk), "la porte", and "la fenêtre"!',
          'Pair classroom nouns easily with handy location prepositions: "sur" (on), "sous" (under), "dans" (in), "devant" (in front of), "derrière" (behind): "Le stylo est sur la table; le sac est sous la chaise!"',
        ],
      },
      {
        heading: 'Mastering All French Colour Agreement Exceptions',
        paragraphs: [
          'Standard colours add "-e" for feminine and "-s" for plural: noir(e)(s), bleu(e)(s), vert(e)(s), gris(e)(s). Colours already ending in "-e" (rouge, jaune, rose) stay unchanged between masc. and fem. singular and just add "-s" in plural ("des stylos jaunes").',
          'Watch the THREE star exam exceptions: 1) "blanc" doubles into "blanche(s)" ("la craie blanche"); 2) "violet" doubles t into "violette(s)"; 3) "orange" and "marron" remain 100% INVARIABLE across all genders and plurals ("deux chaises orange", "trois sacs marron")!',
        ],
      },
    ],
    typesList: [
      { name: 'Regular Colours (+e, +s)', description: 'noir, bleu, vert, gris agree transparently.', example: 'une trousse verte / des sacs bleus.' },
      { name: 'Already Ending in -e', description: 'rouge, jaune, rose only add -s in plural.', example: 'une règle rouge / des stylos rouges.' },
      { name: 'Irregular & Invariable', description: 'blanc→blanche, violet→violette; marron & orange NEVER change!', example: 'la craie blanche; des cahiers orange.' },
    ],
    characteristics: [
      'Colour adjectives ALWAYS follow the noun they describe.',
      'Feminine plural takes BOTH "-e" and "-s" on regular colours ("les gommes vertes").',
      '"marron" and "orange" refuse both "-e" and "-s" forever.',
      'Prepositions sur, sous, dans locate classroom items cleanly.',
    ],
    advantages: [
      'Hands-on classroom pointing turns grammar drills into fun live games.',
      'Knowing invariable "marron/orange" and "blanc→blanche" prevents common WAEC errors.',
      'Builds instant adjective-agreement fluency needed for clothing and descriptions.',
    ],
    disadvantages: [
      'English speakers often place colours BEFORE nouns ("le bleu stylo" ✗).',
      'Adding "-s" onto "des chaises oranges" or "marrons" is one of the easiest exam slips.',
      'Mixing up "le livre" (book) vs "la livre" (pound/currency) causes gender mix-ups.',
    ],
    table: {
      title: 'French Colour Agreement Master Chart',
      headers: ['English', 'Masc. Sg.', 'Fem. Sg.', 'Masc. Pl.', 'Fem. Pl.'],
      rows: [
        ['Blue / Green', 'bleu / vert', 'bleue / verte', 'bleus / verts', 'bleues / vertes'],
        ['Red / Yellow', 'rouge / jaune', 'rouge / jaune', 'rouges / jaunes', 'rouges / jaunes'],
        ['White', 'blanc', 'blanche', 'blancs', 'blanches'],
        ['Purple', 'violet', 'violette', 'violets', 'violettes'],
        ['Orange / Brown', 'orange / marron', 'orange / marron', 'orange / marron', 'orange / marron'],
      ],
    },
    diagram: {
      title: 'Colour Ending Agreement Check',
      ascii:
        '  Is colour "orange" or "marron"?  ──▶ YES ──▶ ZERO change ever! ("des sacs marron")\n' +
        '                 │\n' +
        '                 NO\n' +
        '                 ▼\n' +
        '  Place AFTER noun ──▶ Feminine? (+e / blanc→blanche) ──▶ Plural? (+s except gris)',
      description: 'Step-by-step test preventing colour spelling slips in French sentences.',
    },
    workedExamples: [
      {
        problem: 'Translate into accurate French: (a) "two white erasers", (b) "three brown bags", (c) "a green notebook".',
        steps: [
          '(a) "eraser" = la gomme (fem.) → plural + feminine "blanc" = blanches → "deux gommes blanches".',
          '(b) "bag" = le sac (masc.) + plural + INVARIABLE "marron" (NO -s!) → "trois sacs marron".',
          '(c) "notebook" = le cahier (masc.) → "un cahier vert".',
        ],
        answer: '(a) deux gommes blanches; (b) trois sacs marron; (c) un cahier vert.',
      },
      {
        problem: 'Put the sentence in correct French order and make it plural: "Dans / la / est / rouge / stylo / le / trousse."',
        steps: [
          'Order cleanly: "Le stylo rouge est dans la trousse." (The red pen is in the pencil case).',
          'Convert to plural: "Les stylos rouges sont dans les trousses." (Notice verb "est" → "sont"!).',
        ],
        answer: 'Singular: "Le stylo rouge est dans la trousse."  |  Plural: "Les stylos rouges sont dans les trousses."',
      },
    ],
    keyPoints: [
      'Classroom essentials: le livre, le cahier, le stylo, le crayon, la gomme, la règle, la trousse, le tableau.',
      'Colour adjectives ALWAYS sit AFTER the noun.',
      'Regular colours add -e (feminine) and -s (plural); blanc → blanche; violet → violette.',
      'NEVER add -e or -s to "orange" and "marron" ("des cahiers orange").',
      'Use prepositions "sur" (on), "sous" (under), "dans" (in) to locate objects.',
    ],
    topicSummary:
      'Classroom vocabulary and French colour agreement combine clear school nouns with gender/number adjective endings and key invariable exceptions (orange, marron).',
    practiceQuestions: [
      { question: 'Which colour form correctly finishes "des tables ______" (brown)?', options: ['marrons', 'marrone', 'marron', 'marrones'], answer: 'marron', explanation: '"marron" is strictly invariable—never add -e or -s.' },
      { question: 'Translate "the white chalk" ("la craie", feminine singular).', options: ['la craie blanc', 'la craie blanche', 'la blanche craie', 'le craie blanc'], answer: 'la craie blanche', explanation: 'Colour sits after noun, and feminine of "blanc" is "blanche".' },
      { question: 'Which phrase means "some green pens" ("le stylo" = masc.)?', options: ['des stylo verts', 'des stylos verts', 'des stylos vertes', 'des verts stylos'], answer: 'des stylos verts', explanation: 'Plural masculine takes -s on both noun and colour.' },
      { question: 'What is "pencil case" in French?', options: ['la gomme', 'la trousse', 'le tableau', 'la règle'], answer: 'la trousse', explanation: 'la trousse = pencil case; la règle = ruler; la gomme = eraser.' },
      { question: 'Choose the right preposition: "Mon livre est ___ mon sac." (inside)', options: ['sous', 'sur', 'dans', 'devant'], answer: 'dans', explanation: 'dans = in/inside; sur = on; sous = under.' },
      { question: 'Which plural phrase is INCORRECT?', options: ['des cahiers orange', 'des gommes bleues', 'des crayons oranges', 'des règles rouges'], answer: 'des crayons oranges', explanation: '"orange" as a colour adjective NEVER takes "-s"!' },
    ],
  },
  {
    id: 'ng-fr-t2-s2',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'Second Term',
    order: 10,
    title: 'Regular -ER Verbs (Parler, Aimer, Habiter)',
    summary:
      'Biggest French verb group (~90% of all verbs!): dropping "-er" stem rule and adding present endings (-e, -es, -e, -ons, -ez, -ent), silent "-ent" warning, and spelling watches (manger → mangeons).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Ready for the biggest shortcut in the entire French language?! Around NINETY PERCENT of all French verbs end in "-er"—including parler (speak), aimer (love/like), habiter (live), chanter (sing), étudier (study), jouer (play), travailler (work), and manger (eat)! Learn just ONE six-ending code (-e, -es, -e, -ons, -ez, -ent) and you instantly conjugate THOUSANDS of French verbs!',
    definitions: [
      { term: 'Verbes du Premier Groupe (-ER)', meaning: 'Regular verbs ending in "-er" in the infinitive—forming the overwhelming majority of French action verbs.' },
      { term: 'Le Radical (Verb Stem)', meaning: 'The unchanging base found by chopping off final "-er" from the infinitive—e.g., "parler" → stem "parl-", "habiter" → stem "habit-".' },
      { term: 'Les Terminaisons (-e, -es, -e, -ons, -ez, -ent)', meaning: 'The six present-tense endings glued straight onto the stem: Je -e, Tu -es, Il/Elle/On -e, Nous -ons, Vous -ez, Ils/Elles -ent.' },
      { term: 'La Terminaison Muettes ("-ent" Silent Rule)', meaning: 'Vital pronunciation rule: third-person plural "-ent" ("ils parlent", "elles aiment") is COMPLETELY SILENT—pronounced exactly like "il parle"!' },
      { term: 'Cas Spécial "-ger" (Nous mangeons)', meaning: 'Verbs ending in "-ger" (manger, nager, voyager) keep a silent "e" before "-ons" ("nous mangeons", NEVER "mangons"!) to preserve soft /zh/ sound.' },
    ],
    formulas: [
      { label: 'Universal -ER Conjugation Machine (Verb: PARLER = to speak)', expression: 'Step 1: Drop "-er" → "parl-"\nStep 2: Attach: Je parle | Tu parles | Il/Elle parle | Nous parlons | Vous parlez | Ils/Elles parlent!', notes: 'Four out of six forms (parle, parles, parle, parlent) sound 100% IDENTICAL aloud (/parl/)!' },
      { label: 'Soft-G / Soft-C Nous Protection Rule', expression: 'manger → nous mangeons (keep "e"!)   |   commencer → nous commençons (use "ç"!)', notes: 'Otherwise "-gons" would harden into "mango" and "-cons" into "k"!' },
    ],
    sections: [
      {
        heading: 'How to Conjugate Any Regular -ER Verb in Five Seconds',
        paragraphs: [
          'Take ANY regular -er verb—say "travailler" (to work). Chop "-er" off the end to get stem "travaill-". Now glue the six endings cleanly: Je travaille, Tu travailles, Il/Elle/On travaille, Nous travaillons, Vous travaillez, Ils/Elles travaillent! Notice how French present translates BOTH English "I work" AND "I am working" ("Je travaille")—NEVER add "est" inside ("Je suis travaille" is WRONG!).',
          'Watch vowel-initial verbs like "aimer" and "habiter": "Je" drops "-e" to become "J’aime", "J’habite", "J’écoute" (I listen), and "J’étudie" (I study)!',
        ],
      },
      {
        heading: 'Silent "-ent" Pronunciation Trap & Two-Verb Infinitive Rule',
        paragraphs: [
          'English speakers reading "Ils parlent" often pronounce "-ent" like "par-lent"! NEVER pronounce final "-ent" on verbs—say simply "eel parl" (matching "il parle") while hearing the difference from plural "ils" or Liaison!',
          'Also learn the super handy Two-Verb Rule: when "aimer, adorer, détester, préférer" meets a second action verb, conjugate the FIRST verb and leave the second in the INFINITIVE ("-er"): "J’aime chanter" (I like to sing), "Nous adorons jouer au football" (We love playing football)!',
        ],
      },
    ],
    typesList: [
      { name: 'Standard -ER Verbs', description: 'parler, chanter, danser, regarder, travailler, jouer.', example: 'Tu regardes la télé; nous dansons.' },
      { name: 'Eliding Vowel/H Verbs', description: 'aimer, adorer, écouter, étudier, habiter (take "J’").', example: 'J’écoute la radio; j’étudie le français.' },
      { name: '-GER / -CER Protection', description: 'Add "e" or "ç" ONLY inside "nous" form.', example: 'Nous mangeons du riz; nous commençons.' },
    ],
    characteristics: [
      'One present tense covers both habitual ("I speak") and continuous ("I am speaking") meanings.',
      'Four forms (Je, Tu, Il/Elle, Ils/Elles) sound identical while carrying distinct spellings (-e, -es, -e, -ent).',
      'Final "-ent" on 3rd-person plural verbs is ALWAYS silent.',
      'Second verb directly after aimer/préférer stays unchanged in infinitive "-er".',
    ],
    advantages: [
      'Unlocks ~90% of all French verbs from a single 6-ending formula.',
      'Eliminates auxiliary "am/is/are + -ing" mistakes once internalized.',
      'Makes writing school routines, hobbies, and family activities easy immediately.',
    ],
    disadvantages: [
      'Irregular "aller" (to go: je vais, tu vas...) ends in -er yet does NOT follow this pattern!',
      'Silent "-e / -es / -ent" makes written spelling careless unless pronoun-checked.',
      'Forgetting "e" in "nous mangeons" changes the consonant sound.',
    ],
    table: {
      title: 'Regular -ER Endings & Conjugated Models',
      headers: ['Pronoun', '-ER Ending', 'PARLER (Speak)', 'AIMER (Like)', 'MANGER (Eat)'],
      rows: [
        ['Je / J’', '-e', 'Je parle', 'J’aime', 'Je mange'],
        ['Tu', '-es', 'Tu parles', 'Tu aimes', 'Tu manges'],
        ['Il / Elle / On', '-e', 'Il parle', 'Elle aime', 'On mange'],
        ['Nous', '-ons', 'Nous parlons', 'Nous aimons', 'Nous mangeons (keep e!)'],
        ['Vous', '-ez', 'Vous parlez', 'Vous aimez', 'Vous mangez'],
        ['Ils / Elles', '-ent (silent!)', 'Ils parlent', 'Elles aiment', 'Ils mangent'],
      ],
    },
    diagram: {
      title: 'Three-Step Regular -ER Verb Builder',
      ascii:
        '  Infinitive: [ TRAVAILL + ER ]\n' +
        '                   │  drop "-er"\n' +
        '                   ▼\n' +
        '  Stem:       [ TRAVAILL- ]  ──▶ + (-e, -es, -e, -ons, -ez, -ent)\n' +
        '                                     (Remember: "-ent" is SILENT!)',
      description: 'Turning any regular -er infinitive smoothly into all six present forms.',
    },
    workedExamples: [
      {
        problem: 'Conjugate cleanly: (a) Nous / étudier, (b) Elles / habiter, (c) Vous / écouter, (d) Nous / nager (swim).',
        steps: [
          '(a) Stem "étudi-" + -ons → Nous étudions.',
          '(b) Stem "habit-" + -ent → Elles habitent (silent -ent!).',
          '(c) Stem "écout-" + -ez → Vous écoutez.',
          '(d) "-ger" verb in Nous keeps silent "e" → Nous nageons!',
        ],
        answer: '(a) Nous étudions; (b) Elles habitent; (c) Vous écoutez; (d) Nous nageons.',
      },
      {
        problem: 'Spot and fix TWO mistakes in: "Je suis travaille à l’école, et tu aime chante."',
        steps: [
          '1. NEVER combine "suis" with a present-tense verb → "Je travaille à l’école" (I work / am working).',
          '2. "Tu" MUST end in "-es" ("tu aimes"), and the second verb right after "aimes" stays infinitive "-er" ("chanter")!',
        ],
        answer: '"Je travaille à l’école, et tu aimes chanter."',
      },
    ],
    keyPoints: [
      'Chop "-er" and attach -e, -es, -e, -ons, -ez, -ent.',
      'French present ("Je parle") translates BOTH "I speak" and "I am speaking" (never add "suis"!).',
      'Final "-ent" in "ils/elles parlent" is ALWAYS silent.',
      'Keep "e" before "-ons" in -ger verbs ("nous mangeons") and use "ç" in -cer verbs ("nous commençons").',
      'Second verb after aimer/préférer stays in infinitive ("J’aime étudier").',
    ],
    topicSummary:
      'Regular -ER verbs cover nearly 90% of French verbs using a single six-ending pattern (-e, -es, -e, -ons, -ez, -ent), powering natural everyday expression.',
    practiceQuestions: [
      { question: 'Fill the blank: "Ils ______ français à l’école." (parler)', options: ['parle', 'parlons', 'parlez', 'parlent'], answer: 'parlent', explanation: '3rd-person plural "Ils" takes silent ending "-ent".' },
      { question: 'Which "nous" form of "manger" is spelled correctly?', options: ['nous mangons', 'nous mangeons', 'nous mangez', 'nous mangent'], answer: 'nous mangeons', explanation: '-ger verbs keep silent "e" before "-ons" to stay soft /zh/.' },
      { question: 'Translate "I am listening to music." cleanly.', options: ['Je suis écoute la musique.', 'J’écoute la musique.', 'J’écoutes la musique.', 'Je écoutons la musique.'], answer: 'J’écoute la musique.', explanation: 'Present "-e" covers "am listening"; elide "Je" to "J’" before é.' },
      { question: 'Choose the right ending for "Tu ______ au football?" (jouer)', options: ['joue', 'joues', 'jouez', 'jouent'], answer: 'joues', explanation: '"Tu" ALWAYS ends in "-s" on regular -er verbs ("-es").' },
      { question: 'Complete using the Two-Verb rule: "Elle préfère ______." (danser)', options: ['danse', 'danses', 'danser', 'dansons'], answer: 'danser', explanation: 'A second verb immediately after préférer/aimer stays in the infinitive "-er".' },
      { question: 'Which verb ends in "-er" yet is IRREGULAR (NOT following -e/-es/-e)?', options: ['chanter', 'travailler', 'aller (to go)', 'regarder'], answer: 'aller (to go)', explanation: 'Aller conjugates irregularly (je vais, tu vas, il va, nous allons, vous allez, ils vont).' },
    ],
  },
  {
    id: 'ng-fr-t2-s3',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'Second Term',
    order: 11,
    title: 'Food, Drinks & Ordering Politely',
    summary:
      'French food and drink vocabulary ("La Nourriture et les Boissons"), partitive articles meaning "some" ("du, de la, de l’, des"), polite restaurant ordering ("Je voudrais..."), and paying the bill ("L’addition, s’il vous plaît").',
    readMinutes: 16,
    notes: [],
    introduction:
      'Sit down at a lively café in Abidjan or Dakar: if you ask for "le pain" instead of "du pain", the waiter hands you ALL the bread—whereas partitive "du, de la, de l’, des" cleanly asks for SOME bread, SOME water, or SOME fruit! Pair partitive articles with magical polite phrase "Je voudrais..." ("I would like...") to order any meal like a pro.',
    definitions: [
      { term: 'Les Aliments (Everyday Foods)', meaning: 'le pain (bread), le riz (rice), le poulet (chicken), le poisson (fish), la viande (meat), l’igname (yam), le fromage (cheese), la pomme (apple), la banane (banana).' },
      { term: 'Les Boissons (Drinks)', meaning: 'l’eau (water — feminine!), le jus d’orange (juice), le lait (milk), le thé (tea), le café (coffee), le chocolat chaud (hot chocolate).' },
      { term: 'Articles Partitifs (Du, De la, De l’, Des = Some)', meaning: 'Uncountable/portion articles before food/drinks: du (de+le, masc.), de la (fem.), de l’ (vowel/silent h), des (plural)—remember NEVER write "de le"!' },
      { term: 'Je Voudrais... (Polite Ordering)', meaning: 'Courteous "I would like..." ("Je voudrais un jus d’ananas, s’il vous plaît") replacing blunt "Je veux" (I want!).' },
      { term: 'L’Addition, S’il Vous Plaît (The Bill)', meaning: 'Essential café phrases: Le menu (menu), Le serveur / La serveuse (waiter/waitress), C’est combien? (How much?), L’addition (the bill).' },
    ],
    formulas: [
      { label: 'Partitive Article Contraction Rule (CRITICAL!)', expression: 'de + le = DU ("du riz, du pain")  |  de + la = DE LA ("de la viande")  |  de + l’ = DE L’ ("de l’eau")  |  de + les = DES ("des fruits")', notes: 'Wait: NEVER say "de le riz" or "de les fruits"—de+le ALWAYS fuses into DU and de+les into DES!' },
      { label: 'Negation & Preference Switch Warning', expression: 'Eat SOME: "Je mange DU poulet."   |   Eat NONE (Negative!): "Je ne mange pas DE poulet!"   |   Like GENERAL: "J’aime LE poulet!"', notes: 'After "ne...pas", du/de la/des ALL simplify cleanly into plain "de" (or "d’")—and "aimer" keeps le/la/les!' },
    ],
    sections: [
      {
        heading: 'Using Partitive "Du, De la, De l’, Des" Without Contracting Mistakes',
        paragraphs: [
          'When talking about uncountable portions ("some rice, some meat, some water"), French requires partitive articles: "du" (masculine: "Je bois du lait"), "de la" (feminine: "Elle mange de la salade"), "de l’" (vowel/silent h: "Nous buvons de l’eau minérale"), and "des" (countable plural items: "Il achète des oranges").',
          'Contrast carefully with preference verbs ("aimer, préférer, adorer, détester"): when stating general likes, skip partitives and return to definite articles—"J’aime le riz et la banane, mais je préfère le poisson!"',
        ],
      },
      {
        heading: 'Polite Café & Restaurant Dialogue ("Au Restaurant")',
        paragraphs: [
          'Waiter greets: "Bonjour Monsieur/Mademoiselle! Vous désirez?" (What would you like?). Answer gently with conditional "Je voudrais..." ("I would like") instead of blunt "Donnez-moi!" ("Give me!"): "Je voudrais du riz avec du poulet et un verre d’eau fraîche, s’il vous plaît."',
          'After enjoying the meal ("C’est délicieux! / Bon appétit!"), ask politely: "L’addition, s’il vous plaît! C’est combien?" Pay cheerfully and thank the waiter: "Merci beaucoup! Bonne journée!"',
        ],
      },
    ],
    typesList: [
      { name: 'Repas & Aliments (Meals)', description: 'Le petit déjeuner (breakfast), le déjeuner (lunch), le dîner (dinner).', example: 'Au petit déjeuner, je prends du pain et du thé.' },
      { name: 'Articles Partitifs (du/de la/de l’/des)', description: 'Portion/uncountable nouns after manger, boire, prendre, vouloir.', example: 'du pain, de la viande, de l’eau, des bananes.' },
      { name: 'Au Café (Polite Ordering)', description: 'Je voudrais..., C’est combien?, L’addition, s’il vous plaît.', example: 'Je voudrais un café, s’il vous plaît.' },
    ],
    characteristics: [
      '"de + le" ALWAYS contracts to "du"; "de + les" ALWAYS contracts to "des".',
      'Negative sentences ("Je ne bois pas DE café") replace partitives with bare "de / d’".',
      '"L’eau" (water) is Feminine ("de l’eau fraîche"), whereas "le jus / le thé" are Masculine.',
      'Polite ordering always pairs "Je voudrais..." with "s’il vous plaît".',
    ],
    advantages: [
      'Allows smooth restaurant ordering, market shopping, and mealtime talk in Francophone countries.',
      'Teaches clean contraction logic used across all French prepositions.',
      'Distinguishes general likes ("J’aime le pain") from single portions ("Je mange du pain").',
    ],
    disadvantages: [
      'Switching between "le" (general likes), "du" (some), and "de" (none in negative) takes conscious checking.',
      'Forgetting that "de + le" fuses into "du" creates ungrammatical "de le pain".',
      'Confusing "Je veux" (blunt) with "Je voudrais" (polite) sounds less courteous in cafés.',
    ],
    table: {
      title: 'Partitive vs General Likes vs Negative Meals Guide',
      headers: ['Gender / Type', 'Some (Manger/Boire)', 'Negative (Ne...Pas)', 'General Preference (Aimer)'],
      rows: [
        ['Masc. (le riz)', 'Je mange du riz.', 'Je ne mange pas de riz.', 'J’aime le riz.'],
        ['Fem. (la viande)', 'Elle achète de la viande.', 'Elle n’achète pas de viande.', 'Elle aime la viande.'],
        ['Vowel/H (l’eau)', 'Nous buvons de l’eau.', 'Nous ne buvons pas d’eau.', 'Nous aimons l’eau.'],
        ['Plural (les fruits)', 'Il prend des fruits.', 'Il ne prend pas de fruits.', 'Il adore les fruits.'],
      ],
    },
    diagram: {
      title: 'Choosing Du / De la / De l’ / Des / De / Le',
      ascii:
        '  Verb is AIMER/ADORER/DÉTESTER? ──▶ YES ──▶ Use LE / LA / L’ / LES\n' +
        '                │ NO (manger/boire/vouloir)\n' +
        '                ▼\n' +
        '  Sentence Negative (ne...pas)? ───▶ YES ──▶ ALWAYS "DE" (or "D’" before vowel)\n' +
        '                │ NO (positive portion)\n' +
        '                ▼\n' +
        '  Masc: "du" | Fem: "de la" | Vowel/H: "de l’" | Plural: "des"',
      description: 'Three-step gatekeeper eliminating 95% of French food article errors.',
    },
    workedExamples: [
      {
        problem: 'Fill each blank cleanly with du, de la, de l’, des, de, or le: (a) Je bois ___ lait, (b) Elle mange ___ soupe, (c) Il n’aime pas? Wait: Il ne mange pas ___ fromage, (d) J’adore ___ poulet.',
        steps: [
          '(a) Positive drink + masc. "lait" → du lait.',
          '(b) Positive eat + fem. "soupe" → de la soupe.',
          '(c) Negative after "ne mange pas" drops partitive down to bare "de" → de fromage.',
          '(d) Preference verb "adorer" takes definite article → le poulet!',
        ],
        answer: '(a) du; (b) de la; (c) de; (d) le.',
      },
      {
        problem: 'Write a polite 2-line café order asking for fish, rice, water, and the bill.',
        steps: [
          'Order politely: "Bonjour Monsieur! Je voudrais du poisson avec du riz et de l’eau, s’il vous plaît."',
          'Request bill: "L’addition, s’il vous plaît! Merci beaucoup."',
        ],
        answer: '"Bonjour Monsieur! Je voudrais du poisson avec du riz et de l’eau, s’il vous plaît." / "L’addition, s’il vous plaît!"',
      },
    ],
    keyPoints: [
      'Partitives mean "some": du (m.), de la (f.), de l’ (vowel/h), des (pl.).',
      'NEVER write "de le" or "de les"—contract them into "du" and "des".',
      'Negative "ne...pas" turns du/de la/des into simple "de / d’" ("Je ne bois pas d’eau").',
      'Preference verbs (aimer, adorer, détester, préférer) keep le/la/l’/les ("J’aime les bananes").',
      'Order politely using "Je voudrais..., s’il vous plaît" and ask "L’addition, s’il vous plaît!" for the bill.',
    ],
    topicSummary:
      'French food and restaurant conversations pair appetizing meal vocabulary with partitive contractions (du, de la, de l’, des), negative "de", and courteous "Je voudrais..." requests.',
    practiceQuestions: [
      { question: 'Choose the right partitive article for "rice" (le riz): "Il mange ___ riz."', options: ['de le', 'du', 'de la', 'des'], answer: 'du', explanation: 'de + le ALWAYS contracts into "du".' },
      { question: 'Fill the negative blank: "Nous ne buvons pas ___ café."', options: ['du', 'de', 'de la', 'des'], answer: 'de', explanation: 'After ne...pas, partitive "du" reduces to bare "de".' },
      { question: 'Pick the polite way to order chicken in a French café.', options: ['Donne poulet!', 'Je suis poulet.', 'Je voudrais du poulet, s’il vous plaît.', 'Je veux le poulets.'], answer: 'Je voudrais du poulet, s’il vous plaît.', explanation: '"Je voudrais..." + s’il vous plaît is warm and courteous.' },
      { question: 'Which article fits general preference: "J’aime ___ chocolat"?', options: ['du', 'de', 'le', 'un'], answer: 'le', explanation: 'Aimer/adorer/préférer always take definite articles (le/la/l’/les).' },
      { question: 'What is "l’addition" at the end of a restaurant meal?', options: ['Dessert menu', 'The bill / check', 'Salt shaker', 'Knife & fork'], answer: 'The bill / check', explanation: '"L’addition, s’il vous plaît" asks for the restaurant bill.' },
      { question: 'Which partitive fits "water" ("l’eau") in "Je bois ___ eau"?', options: ['du', 'de la', 'de l’', 'des'], answer: 'de l’', explanation: 'Singular nouns starting with a vowel take "de l’".' },
    ],
  },
  {
    id: 'ng-fr-t2-s4',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'Second Term',
    order: 12,
    title: 'Parts of the Body & Health (J’ai mal à...)',
    summary:
      'French human body vocabulary ("Les Parties du Corps": la tête, les yeux, le nez, la bouche, l’oreille, la main, le bras, le pied, le ventre) and clinic pain expressions ("J’ai mal au / à la / à l’ / aux...").',
    readMinutes: 16,
    notes: [],
    introduction:
      'Walk into a pharmacy or clinic in Benin or Paris and explain exactly where hurts—in 5 seconds! French uses ONE golden formula: "J’ai mal à + [body part]". Just watch how "à + le" contracts neatly into "au" ("J’ai mal au ventre") and "à + les" contracts into "aux" ("J’ai mal aux yeux")!',
    definitions: [
      { term: 'Les Parties du Corps (Body Parts)', meaning: 'la tête (head), les cheveux (hair, pl.), l’œil / les yeux (eye/eyes!), l’oreille (ear), le nez (nose), la bouche (mouth), la dent (tooth), le bras (arm), la main (hand), la jambe (leg), le pied (foot), le dos (back), le ventre (stomach).' },
      { term: 'J’ai Mal À... (Expressing Pain)', meaning: 'Universal health formula meaning "My [body part] hurts / I have a [part]-ache"—paired with "Qu’est-ce qui ne va pas?" (What is wrong?).' },
      { term: 'Contraction "À + Le = AU" / "À + Les = AUX"', meaning: 'Essential preposition rule: à + le → au ("au dos, au ventre"); à + la → à la ("à la tête"); à + l’ → à l’ ("à l’oreille"); à + les → aux ("aux dents, aux yeux")!' },
      { term: 'Un œil → Des yeux (Irregular Plural)', meaning: 'Famous French irregular body plural: ONE eye = "un œil" (/uh-nuhy/), TWO eyes = "les yeux" (/lay-zyuh/ with /z/ Liaison!).' },
      { term: 'Symptômes & Pharmacie (Health Words)', meaning: 'la fièvre (fever), le rhume (cold), la toux (cough), le médicament (medicine), le médecin (doctor), l’hôpital (hospital).' },
    ],
    formulas: [
      { label: 'Complete "J’ai Mal" Contraction Matrix', expression: 'à + le = AU (au ventre, au dos, au pied)  |  à + la = À LA (à la tête, à la jambe, à la main)\nà + l’ = À L’ (à l’oreille, à l’estomac)   |   à + les = AUX (aux yeux, aux dents, aux pieds)', notes: 'Wait: Notice "à le" and "à les" NEVER exist in French—ALWAYS merge into AU and AUX!' },
      { label: 'Doctor Check-Up Questions', expression: 'Docteur: "Qu’est-ce que vous avez / Où avez-vous mal?"  ──▶  Patient: "J’ai mal à la tête et j’ai de la fièvre!"', notes: 'Notice "fièvre" and "rhume" take AVOIR too ("J’ai un rhume", "Elle a de la fièvre")!' },
    ],
    sections: [
      {
        heading: 'Mastering Body Vocabulary and Irregular "Œil / Yeux"',
        paragraphs: [
          'Move cleanly top to bottom: on the head sit la tête (head), les cheveux (hair — ALWAYS plural in French!), le visage (face), les yeux (eyes — sg. l’œil), les oreilles (ears), le nez (nose), la bouche (mouth), and les dents (teeth — fem.!).',
          'Down the trunk and limbs: le cou (neck), l’épaule (shoulder), le bras (arm), la main (hand), les doigts (fingers), le cœur (heart), le dos (back), le ventre (stomach/belly), le genou (knee — pl. les genoux!), la jambe (leg), and le pied (foot).',
        ],
      },
      {
        heading: 'Clinic Phrases: Using "Au, À la, À l’, Aux" Without Error',
        paragraphs: [
          'Whenever someone asks "Où as-tu mal?" (Where does it hurt?), check the body noun’s article BEFORE finishing "J’ai mal...": Head ("la tête") → "J’ai mal à la tête!" (headache); Stomach ("le ventre") → "J’ai mal au ventre!" (stomach ache); Ears ("les oreilles") → "J’ai mal aux oreilles!" (earache); Tooth ("la dent") → "J’ai mal aux dents / à une dent!".',
          'Note two handy French habits: when referring to body parts generally in French, use DEFINITE articles ("Je me brosse les dents" = I brush MY teeth; "Elle a les yeux noirs" = She has black eyes!), NOT "mes dents"!',
        ],
      },
    ],
    typesList: [
      { name: 'La Tête (Head Parts)', description: 'tête, cheveux, œil/yeux, nez, oreille, bouche, dents.', example: 'Il a les yeux bruns et les cheveux noirs.' },
      { name: 'Le Corps & Membres (Body/Limbs)', description: 'dos, ventre, bras, main, doigt, jambe, pied, genou.', example: 'J’ai mal au pied droit (right foot).' },
      { name: 'Maladies Courantes (Illnesses)', description: 'la fièvre, le rhume, la toux, le paludisme (malaria).', example: 'J’ai un rhume et je tousse.' },
    ],
    characteristics: [
      '"à + le" ALWAYS contracts to "au"; "à + les" ALWAYS contracts to "aux".',
      '"Les cheveux" (hair) is masculine plural in French.',
      'Irregular eye pair: "un œil" (sg.) vs "les yeux" (pl.).',
      'Definite articles replace possessives for own body parts ("laver les mains", "brosser les dents").',
    ],
    advantages: [
      'Enables clear emergency clinic/pharmacy communication anywhere in Francophone Africa or Europe.',
      'Contraction pattern "au / à la / à l’ / aux" transfers straight to telling places ("Je vais au marché, à l’école")!',
      'Memorable physical movements ("Touche la tête!") speed classroom retention.',
    ],
    disadvantages: [
      'Writing "à le ventre" or "à les dents" is one of the commonest grammar errors.',
      'Remembering which body parts are Masculine ("le bras, le pied, le ventre") vs Feminine ("la main, la jambe, la dent") takes review.',
      'Spelling "un œil" with ligature/o-e looks strange at first.',
    ],
    table: {
      title: 'French Body Parts & "J’ai Mal..." Clinic Chart',
      headers: ['Body Part (Gender)', 'English', 'Clinic Pain Expression'],
      rows: [
        ['la tête (f.)', 'head', 'J’ai mal à la tête (headache)'],
        ['le ventre / le dos (m.)', 'stomach / back', 'J’ai mal au ventre / au dos'],
        ['l’oreille / l’estomac (vow.)', 'ear / stomach', 'J’ai mal à l’oreille / à l’estomac'],
        ['les dents (f.pl.) / les yeux (m.pl.)', 'teeth / eyes', 'J’ai mal aux dents / aux yeux'],
        ['la main / le pied', 'hand / foot', 'J’ai mal à la main / au pied'],
      ],
    },
    diagram: {
      title: '"J’ai Mal..." Contraction Gate',
      ascii:
        '  "J’ai mal..."  +  le [noun]   ──▶  AU [noun]   (au bras, au ventre)\n' +
        '                 +  la [noun]   ──▶  À LA [noun] (à la tête, à la jambe)\n' +
        '                 +  l’ [noun]   ──▶  À L’ [noun] (à l’oreille)\n' +
        '                 +  les [noun]  ──▶  AUX [noun]  (aux yeux, aux dents)',
      description: 'Never write "à le" or "à les"—contract directly into AU and AUX.',
    },
    workedExamples: [
      {
        problem: 'Complete cleanly with au, à la, à l’, or aux: (a) Elle a mal ___ dos, (b) Tu as mal ___ dents?, (c) J’ai mal ___ jambe, (d) Il a mal ___ oreille.',
        steps: [
          '(a) "le dos" (masc. sg.) → à + le = au dos.',
          '(b) "les dents" (plural) → à + les = aux dents.',
          '(c) "la jambe" (fem. sg.) → à la jambe.',
          '(d) "l’oreille" (vowel) → à l’oreille.',
        ],
        answer: '(a) au; (b) aux; (c) à la; (d) à l’.',
      },
      {
        problem: 'Give the singular and plural French forms for "eye" and translate "My eyes hurt".',
        steps: [
          'Singular = l’œil (un œil).',
          'Plural = les yeux.',
          '"My eyes hurt" uses plural "aux" → "J’ai mal aux yeux."',
        ],
        answer: 'Sg: l’œil; Pl: les yeux; Pain: "J’ai mal aux yeux."',
      },
    ],
    keyPoints: [
      'Contract "à + le → au" and "à + les → aux" (NEVER write "à le / à les"!).',
      'J’ai mal à la tête (headache), au ventre (stomach ache), aux dents (toothache), aux yeux (eye pain).',
      'Watch irregular plural: un œil → les yeux; always plural: les cheveux (hair).',
      'Remember verb AVOIR for colds/fevers too: "J’ai un rhume", "Il a de la fièvre".',
      'Check gender: le bras/pied/ventre/dos (masc.) vs la main/jambe/dent/bouche (fem.).',
    ],
    topicSummary:
      'Body-part vocabulary combined with "J’ai mal au / à la / à l’ / aux..." prepares students to describe health symptoms accurately and master French "à" contractions.',
    practiceQuestions: [
      { question: 'How do you say "I have a stomach ache" ("le ventre" = masc.)?', options: ['J’ai mal à le ventre', 'J’ai mal au ventre', 'Je suis mal ventre', 'J’ai mal aux ventre'], answer: 'J’ai mal au ventre', explanation: 'à + le contracts to "au".' },
      { question: 'What is the irregular plural of "un œil" (one eye)?', options: ['des œils', 'des yeux', 'les oux', 'des oreilles'], answer: 'des yeux', explanation: 'œil changes completely to "yeux" in plural.' },
      { question: 'Fill the blank: "Elle a mal ___ dents." (les dents = plural)', options: ['au', 'à la', 'aux', 'à les'], answer: 'aux', explanation: 'à + les contracts into "aux".' },
      { question: 'Which body noun is ALWAYS plural in everyday French ("hair")?', options: ['le nez', 'les cheveux', 'la bouche', 'le cou'], answer: 'les cheveux', explanation: 'French speaks of hair in plural ("les cheveux").' },
      { question: 'Translate "Qu’est-ce qui ne va pas? J’ai de la fièvre."', options: ['Where is the bus? I am late.', 'What is wrong? I have a fever.', 'How much is it? Here is water.', 'Who is calling? Goodnight.'], answer: 'What is wrong? I have a fever.', explanation: 'Standard doctor inquiry plus fever symptom.' },
      { question: 'Pick the correct expression for "earache" ("l’oreille").', options: ['J’ai mal au oreille', 'J’ai mal à l’oreille', 'J’ai mal à la oreille', 'J’ai mal en oreille'], answer: 'J’ai mal à l’oreille', explanation: 'Vowel-initial singular nouns keep "à l’".' },
    ],
  },
  {
    id: 'ng-fr-t2-s5',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'Second Term',
    order: 13,
    title: 'Telling Time (Quelle heure est-il?)',
    summary:
      'Asking and telling time in French ("Quelle heure est-il?", "Il est... heures"), "et quart / et demie / moins le quart", special "midi" (noon) & "minuit" (midnight), and 24-hour schedules.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Catching a train in France or tuning into Francophone radio uses TWO clock styles: friendly everyday 12-hour time ("Il est trois heures et demie du matin") AND official 24-hour timetable style ("Le film commence à quinze heures trente")! Notice two cool quirks too: NEVER write "12 heures" for noon/midnight—French insists on "Il est midi" and "Il est minuit"!',
    definitions: [
      { term: 'Quelle Heure Est-Il? (What Time Is It?)', meaning: 'Standard polite time question—always answered starting impersonally with "Il est + [number] + heure(s)" (remember "heure" is Feminine!).' },
      { term: 'Et Quart / Et Demie (Past the Hour)', meaning: 'Adding 15 or 30 minutes cleanly: "et quart" (quarter past :15) and "et demie" (half past :30 — adds "-e" after feminine "heure", EXCEPT after masculine "midi et demi"!).' },
      { term: 'Moins Le Quart / Moins... (Minutes To)', meaning: 'Subtracting minutes from the NEXT hour up: "Il est quatre heures moins le quart" (3:45 = 4 minus a quarter!), "cinq heures moins dix" (4:50).' },
      { term: 'Midi et Minuit (Noon & Midnight)', meaning: 'Exact 12:00 PM ("Il est midi") and 12:00 AM ("Il est minuit")—used instead of "douze heures" in everyday 12-hour conversation!' },
      { term: 'L’Heure Officielle (24-Hour Clock)', meaning: 'Timetables, schools, and flights using 00h00–23h59 with plain numbers and NO "et quart / moins": "14h45 = Il est quatorze heures quarante-cinq".' },
    ],
    formulas: [
      { label: 'Everyday 12-Hour French Time Builder', expression: 'Exact: Il est trois heures  |  :15: ...et quart  |  :30: ...et demie  |  :45: [Next Hr] moins le quart!', notes: 'Wait: Check singular vs plural! 1:00 = "Il est une heure" (feminine "une", NO -s!), while 2:00+ = "Il est deux heures" (adds "-s")!' },
      { label: 'AM / PM Clarification Phrases', expression: 'du matin (AM / Morning)  |  de l’après-midi (PM / Afternoon)  |  du soir (PM / Evening)', notes: 'Example: 8:00 PM = "Il est huit heures du soir" (or 24h: "Il est vingt heures")!' },
    ],
    sections: [
      {
        heading: 'How "Et Demie", "Moins le Quart", and "Une Heure" Work',
        paragraphs: [
          'Always remember "heure" is Feminine and its initial "h" is silent! Thus 1:00 is "Il est une heure" (never "un heure" and no "-s"!). From 2:00 to 11:00, add "-s" onto heures ("Il est cinq heures").',
          'For minutes :01 to :30, simply follow the current hour: 7:10 = "sept heures dix"; 7:15 = "sept heures et quart"; 7:30 = "sept heures et demie" (note "-e" agreeing with "heure", whereas 12:30 PM = "midi et demi" WITHOUT "-e"!). After :30 (:31–:59), everyday speech jumps forward to the NEXT hour and subtracts with "moins": 7:40 = "huit heures moins vingt"; 7:45 = "huit heures moins le quart"!',
        ],
      },
      {
        heading: 'Timetables, "À Quelle Heure?", and Official 24-Hour Clocks',
        paragraphs: [
          'Asking WHEN an event starts uses "À quelle heure...?": "À quelle heure commence le cours de français?" → "Le cours commence à neuf heures pile!" ("pile" = sharp/exact!).',
          'At airports, radio stations, and schools across Francophone West Africa, the 24-hour clock avoids AM/PM mix-ups completely: add 12 after noon! 1:30 PM = 13h30 ("treize heures trente"); 6:45 PM = 18h45 ("dix-huit heures quarante-cinq")—notice 24h style skips "et quart", "et demie", and "moins"!',
        ],
      },
    ],
    typesList: [
      { name: 'Exact Hours + Midi / Minuit', description: 'Il est une heure (fem. sg.), deux heures (+s), midi (12 PM), minuit (12 AM).', example: 'Il est midi pile!' },
      { name: 'Everyday Conversational (12h)', description: 'Uses et quart, et demie, moins le quart + du matin / du soir.', example: 'Il est neuf heures moins le quart.' },
      { name: 'Official Timetable (24h)', description: 'Zero to 23 hours + plain minute numbers (no "et/moins").', example: 'Le train part à dix-sept heures quarante.' },
    ],
    characteristics: [
      'Always begins with impersonal "Il est..." (never "C’est deux heures"!).',
      '"heure" is feminine singular at 1:00 ("une heure") and plural at 2:00+ ("deux heures").',
      '"demie" takes "-e" after heures ("trois heures et demie"), yet drops "-e" after midi/minuit ("midi et demi").',
      '24-hour timetables read straight digits with zero fractions ("quart/demie").',
    ],
    advantages: [
      '24-hour official clocks remove morning vs evening confusion on tickets and exams.',
      'Crisp phrases like "à neuf heures pile" (at 9 sharp) express punctuality cleanly.',
      'Connects French numbers 1–59 straight into everyday daily schedules.',
    ],
    disadvantages: [
      'Everyday "moins le quart" requires quick mental subtraction from the NEXT hour.',
      'Remembering "une heure" (no -s) vs "deux heures" (-s) and "demi" vs "demie" traps careless writers.',
      'Using "C’est" instead of "Il est" is a frequent English interference mistake.',
    ],
    table: {
      title: 'French Clock Time Conversions (12h Everyday vs 24h Official)',
      headers: ['Clock Time', 'Everyday Conversational (12h)', 'Official 24-Hour Timetable'],
      rows: [
        ['1:00 AM', 'Il est une heure du matin.', 'Il est une heure.'],
        ['8:15 AM', 'Il est huit heures et quart du matin.', 'Il est huit heures quinze.'],
        ['12:30 PM', 'Il est midi et demi (NO -e!).', 'Il est douze heures trente.'],
        ['3:30 PM', 'Il est trois heures et demie de l’après-midi.', 'Il est quinze heures trente.'],
        ['6:45 PM', 'Il est sept heures moins le quart du soir.', 'Il est dix-huit heures quarante-cinq.'],
        ['12:00 AM', 'Il est minuit.', 'Il est zéro heure (or minuit).'],
      ],
    },
    diagram: {
      title: 'The French Conversational Clock Face',
      ascii:
        '                     12:00  [ Il est midi / minuit ]\n' +
        '                -5 (moins cinq)       +5 (cinq)\n' +
        '      :45 [ moins le quart ]   ──┼──   [ et quart ] :15\n' +
        '                -20 (moins vingt)     +20 (vingt)\n' +
        '                      :30   [ et demie ]',
      description: 'Right half adds minutes directly; left half subtracts from the next hour with "moins".',
    },
    workedExamples: [
      {
        problem: 'Write in everyday conversational French: (a) 1:05 PM, (b) 10:45 AM, (c) 12:00 Noon.',
        steps: [
          '(a) 1:00 uses feminine singular "une heure" (no -s) + cinq + PM → "Il est une heure cinq de l’après-midi."',
          '(b) 10:45 = 11 minus a quarter → "Il est onze heures moins le quart du matin."',
          '(c) 12:00 Noon uses special word "midi" → "Il est midi."',
        ],
        answer: '(a) Il est une heure cinq de l’après-midi; (b) Il est onze heures moins le quart du matin; (c) Il est midi.',
      },
      {
        problem: 'Convert official 24-hour timetable "19h30" into BOTH 24h French words and casual 12h French.',
        steps: [
          '24h reading: "Il est dix-neuf heures trente."',
          '12h conversion (19 − 12 = 7 PM): "Il est sept heures et demie du soir."',
        ],
        answer: '24h: "Il est dix-neuf heures trente."  |  12h: "Il est sept heures et demie du soir."',
      },
    ],
    keyPoints: [
      'Always ask "Quelle heure est-il?" and start answers with "Il est..." (not "C’est...").',
      '1:00 takes feminine singular "une heure" (no -s); 2:00+ adds "-s" ("heures").',
      '12:00 PM = midi (midi et demi); 12:00 AM = minuit.',
      'Use "et quart" (:15), "et demie" (:30), and "[Next hour] moins le quart" (:45) in 12h time.',
      'Official 24-hour timetables read raw digits ("quinze heures quarante-cinq").',
    ],
    topicSummary:
      'Telling French time pairs impersonal "Il est..." with feminine "heure(s)", conversational fractions (et quart, et demie, moins le quart), midi/minuit, and 24-hour timetables.',
    practiceQuestions: [
      { question: 'Which opening phrase ALWAYS begins telling French time?', options: ['C’est...', 'Il est...', 'Il a...', 'Elle est...'], answer: 'Il est...', explanation: 'Telling time uses impersonal "Il est" ("Il est quatre heures").' },
      { question: 'How do you write "1:00 PM" cleanly in 12-hour French?', options: ['Il est un heure.', 'Il est une heure de l’après-midi.', 'Il est une heures.', 'C’est un heure.'], answer: 'Il est une heure de l’après-midi.', explanation: '"heure" is feminine and singular for 1:00 (une heure, no -s).' },
      { question: 'Translate "Il est six heures moins le quart."', options: ['6:15', '6:30', '5:45', '6:45'], answer: '5:45', explanation: '6 minus a quarter (15 mins) = 5:45.' },
      { question: 'Which expression correctly says "12:30 PM"?', options: ['Il est douze heures demie', 'Il est midi et demi', 'Il est midi et demie', 'Il est minuit et demi'], answer: 'Il est midi et demi', explanation: 'Use "midi" for noon; "demi" stays masculine after midi/minuit.' },
      { question: 'Convert "Il est vingt et une heures quinze" to standard AM/PM.', options: ['9:15 AM', '9:15 PM', '11:15 PM', '8:15 PM'], answer: '9:15 PM', explanation: '21 − 12 = 9 PM + 15 minutes.' },
      { question: 'What does "à huit heures pile" mean?', options: ['Around 8', 'At 8:00 sharp', 'Quarter to 8', 'At midnight'], answer: 'At 8:00 sharp', explanation: '"pile" means sharp / on the dot.' },
    ],
  },
  {
    id: 'ng-fr-t2-s6',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'Second Term',
    order: 14,
    title: 'Adjectives & Agreement Rules',
    summary:
      'French adjective agreement ("L’Accord des Adjectifs": regular -e/-s, irregular beau/nouveau/vieux, -eux → -euse, -if → -ive) AND the BAGS rule deciding which adjectives stand BEFORE vs AFTER nouns!',
    readMinutes: 17,
    notes: [],
    introduction:
      'Why does French say "une grande maison" (adjective BEFORE noun) yet "une voiture rapide" (adjective AFTER noun)?! Meet the golden BAGS shortcut—Beauty, Age, Goodness, Size! Learn those four tiny categories plus agreement shifts (heureux → heureuse, sportif → sportive, beau → belle) and your French descriptions will sound 100% natural!',
    definitions: [
      { term: 'L’Accord des Adjectifs (Gender/Plural Matching)', meaning: 'Every adjective mirrors the noun it describes: regular adds "-e" for feminine and "-s" for plural ("un garçon intelligent / une fille intelligente / des filles intelligentes").' },
      { term: 'Règle BAGS (Adjectives BEFORE the Noun)', meaning: 'Short common adjectives of Beauty (beau, joli), Age (jeune, vieux, nouveau), Goodness (bon, mauvais, gentil), and Size (grand, petit, gros, long) stand BEFORE the noun!' },
      { term: 'Adjectifs Après le Nom (Default Position)', meaning: 'Almost ALL other adjectives—colours, nationalities, shapes, tastes, long qualities ("rouge, nigérian, intéressant, difficile")—stand AFTER the noun!' },
      { term: 'Terminaisons Spéciales (-eux / -if / -er)', meaning: 'Predictable feminine spelling shifts: -eux → -euse (heureux → heureuse), -if → -ive (actif → active, sportif → sportive), -er → -ère (cher → chère).' },
      { term: 'Cas "Beau, Nouveau, Vieux" (5-Form Trio)', meaning: 'Special masculine forms before a vowel/silent h: un beau garçon → un bel ami (vowel!) → une belle fille!' },
    ],
    formulas: [
      { label: 'BAGS Position Rule vs Default Post-Noun', expression: 'BAGS (Beauty, Age, Goodness, Size): [Article] + [Adjective] + [Noun]  →  "une petite maison"\nAll Others (Colour, Nation, Quality): [Article] + [Noun] + [Adjective]  →  "une maison blanche"', notes: 'Watch what happens to "DES" before a BAGS plural adjective: "des petits livres" simplifies to "DE petits livres"!' },
      { label: 'Predictable Feminine Transformations', expression: '-eux → -euse (sérieux → sérieuse)  |  -if → -ive (sportif → sportive)  |  -el/-en/-on → double consonant + -e (bon → bonne, nigérian → nigériane? Actually "nigérian" takes single n: nigériane; "italien" → italienne!)', notes: 'Check double-n on -ien/-on (ancien→ancienne, bon→bonne) vs single-n on -ain/-an (nigérian→nigériane)!' },
    ],
    sections: [
      {
        heading: 'Putting Adjectives in the Right Place: BAGS vs Everything Else',
        paragraphs: [
          'English drops every adjective blindly in front of the noun ("an interesting blue small book"). French divides cleanly: if the adjective belongs to B-A-G-S—Beauty (beau, joli), Age (nouveau, vieux, jeune), Goodness (bon, mauvais, gentil), or Size (grand, petit, gros)—place it BEFORE the noun ("un joli petit chat", "une bonne élève")!',
          'Colours, nationalities, and longer descriptive words ALWAYS go AFTER the noun ("un élève intelligent", "une robe rouge", "un plat délicieux"). Notice you can even split both around a noun smoothly: "un grand livre intéressant" (a big interesting book)!',
        ],
      },
      {
        heading: 'Mastering Irregular Feminines and "De + BAGS Plural"',
        paragraphs: [
          'Practice these popular irregular shapes: beau / bel / belle (handsome/beautiful), nouveau / nouvel / nouvelle (new), vieux / vieil / vieille (old), heureux / heureuse (happy), sportif / sportive (athletic), gentil / gentille (kind — double l!), and gros / grosse (big/fat — double s!).',
          'And catch one super neat French refinement: when a plural BAGS adjective sits before a plural noun, indefinite "des" drops down to crisp "de": say "des amis" (some friends), YET "de bons amis" (good friends) or "de grandes écoles" (big schools)!',
        ],
      },
    ],
    typesList: [
      { name: 'Regular (-e / -s)', description: 'grand(e)(s), petit(e)(s), intelligent(e)(s), joli(e)(s).', example: 'de jolies fleurs; un garçon intelligent.' },
      { name: 'Patterned Shifts (-eux/-if/-on)', description: '-eux→-euse, -if→-ive, -on→-onne, -ien→-ienne.', example: 'une élève sérieuse et sportive; une bonne idée.' },
      { name: 'BAGS Pre-Noun Trio', description: 'beau/bel/belle, nouveau/nouvel/nouvelle, vieux/vieil/vieille.', example: 'un bel arbre, un nouvel élève, une vieille voiture.' },
    ],
    characteristics: [
      'Adjectives agree in BOTH gender and number with their noun.',
      'BAGS adjectives precede nouns; colour/nationality/quality adjectives follow nouns.',
      '"beau, nouveau, vieux" take special "-l" forms ("bel, nouvel, vieil") before singular masculine vowels/silent h.',
      'Indefinite "des" contracts to "de" immediately before pre-noun plural BAGS adjectives ("de bons livres").',
    ],
    advantages: [
      'The 4-letter BAGS acronym makes French word order intuitive immediately.',
      'Predictable -eux/-if/-ien patterns convert dozens of adjectives accurately.',
      'Combining pre-noun BAGS + post-noun colour creates crisp, expressive sentences ("une petite voiture noire").',
    ],
    disadvantages: [
      'Remembering special vowel forms ("un bel homme" instead of "beau homme") requires deliberate practice.',
      'Mixing single vs double final consonants ("bon → bonne", "gentil → gentille" vs "nigérian → nigériane") catches spellers out.',
      'English word order habits constantly tempt students to put colours or "intéressant" in front.',
    ],
    table: {
      title: 'French Adjectives: BAGS Order & Irregular Agreement Chart',
      headers: ['English', 'Masc. (Before Vowel)', 'Feminine', 'Plural (M. / F.)', 'Position'],
      rows: [
        ['Big / Tall', 'grand', 'grande', 'grands / grandes', 'BEFORE (BAGS — Size)'],
        ['Good', 'bon', 'bonne', 'bons / bonnes', 'BEFORE (BAGS — Goodness)'],
        ['Handsome / Beautiful', 'beau (bel)', 'belle', 'beaux / belles', 'BEFORE (BAGS — Beauty)'],
        ['New', 'nouveau (nouvel)', 'nouvelle', 'nouveaux / nouvelles', 'BEFORE (BAGS — Age)'],
        ['Happy', 'heureux', 'heureuse', 'heureux / heureuses', 'AFTER'],
        ['Athletic / Active', 'sportif', 'sportive', 'sportifs / sportives', 'AFTER'],
      ],
    },
    diagram: {
      title: 'Splitting Adjectives Around a French Noun',
      ascii:
        '  [ Article ]  +  [ BAGS (Size/Age/Beauty/Good) ]  +  [ NOUN ]  +  [ Colour / Nation / Quality ]\n' +
        '      une                    petite                   maison             blanche moderne',
      description: 'How French balances short BAGS adjectives before and descriptive adjectives after a noun.',
    },
    workedExamples: [
      {
        problem: 'Translate into grammatical French: (a) "a handsome boy", (b) "a handsome friend (masc. ami)", (c) "two pretty dresses (la robe = fem.)".',
        steps: [
          '(a) "beau" is BAGS (Beauty) before consonant "garçon" → un beau garçon.',
          '(b) "ami" starts with vowel "a" → masculine "beau" swaps to "bel" → un bel ami.',
          '(c) "joli" is BAGS (Beauty) agreeing feminine plural with "robes" → deux jolies robes!',
        ],
        answer: '(a) un beau garçon; (b) un bel ami; (c) deux jolies robes.',
      },
      {
        problem: 'Put these parts into proper French order and agree the adjectives: "des / intéressant / petit / livres".',
        steps: [
          '"petit" = Size (BAGS → BEFORE noun, mascot pl. "petits"), so "des" before BAGS pl. drops to "de" → de petits livres.',
          '"intéressant" = general quality (AFTER noun, pl. "-s") → intéressants.',
          'Combine: "de petits livres intéressants".',
        ],
        answer: 'de petits livres intéressants.',
      },
    ],
    keyPoints: [
      'Remember BAGS (Beauty, Age, Goodness, Size) stand BEFORE the noun; almost all others go AFTER.',
      'Adjectives mirror noun gender (-e) and plural (-s).',
      'beau→bel→belle; nouveau→nouvel→nouvelle; vieux→vieil→vieille.',
      'Predictable shifts: -eux → -euse (heureuse); -if → -ive (sportive); bon → bonne; gentil → gentille.',
      '"des" shifts to "de" right before a plural BAGS adjective ("de bons élèves").',
    ],
    topicSummary:
      'French adjectives follow gender/plural agreement and split cleanly around nouns via the BAGS position rule and predictable ending transformations.',
    practiceQuestions: [
      { question: 'Which English adjective group typically stands BEFORE the French noun (BAGS)?', options: ['Colours & shapes', 'Nationalities', 'Beauty, Age, Goodness, Size', 'Long -ible words'], answer: 'Beauty, Age, Goodness, Size', explanation: 'BAGS adjectives precede nouns while colours/nationalities follow them.' },
      { question: 'Choose the right masculine form before a vowel: "un ___ hôtel" (new).', options: ['nouveau', 'nouvel', 'nouvelle', 'nouveaux'], answer: 'nouvel', explanation: 'Silent "h" in hôtel triggers "nouvel" (just like bel, vieil).' },
      { question: 'What is the feminine singular form of "heureux" (happy)?', options: ['heureuxe', 'heureuse', 'heureux', 'heurive'], answer: 'heureuse', explanation: 'Adjectives in -eux shift to -euse in feminine.' },
      { question: 'Translate "an athletic girl" ("sportif" + "une fille").', options: ['une sportif fille', 'une fille sportif', 'une fille sportive', 'une sportive fille'], answer: 'une fille sportive', explanation: 'Post-noun position + "-if → -ive" feminine shift.' },
      { question: 'Which option replaces "des" cleanly before plural BAGS adjective "grandes"?', options: ['du grandes maisons', 'de grandes maisons', 'des grandes maison', 'la grandes maisons'], answer: 'de grandes maisons', explanation: 'Indefinite "des" reduces to "de" directly before plural pre-noun adjectives.' },
      { question: 'Give the feminine singular of "bon" (good) and "gentil" (kind).', options: ['bone / gentil', 'bonne / gentille', 'bon / gentile', 'bonse / gentise'], answer: 'bonne / gentille', explanation: 'Both double their final consonant before "-e".' },
    ],
  },
  {
    id: 'ng-fr-t2-s7',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'Second Term',
    order: 15,
    title: 'Negation: ne ... pas & de after negation',
    summary:
      'French negative sandwich ("ne ... pas" / "n’ ... pas" around the conjugated verb), negative infinitives ("ne pas parler"), indefinite/partitive reduction to "de / d’" (except after Être!), and "ne ... jamais / plus / rien".',
    readMinutes: 16,
    notes: [],
    introduction:
      'Making a French sentence negative works just like wrapping a sandwich around ONE conjugated verb: place "ne" (or "n’" before a vowel!) in front and "pas" right behind! Even cooler—remember this famous WAEC rule: after "ne ... pas", un/une/du/de la/des ALL shrink down to simple "de" ("Je n’ai pas DE stylo") EXCEPT right after verb Être!',
    definitions: [
      { term: 'La Négation "Ne ... Pas" (The Verb Sandwich)', meaning: 'Wrapping "ne" (or "n’" before a vowel/silent h!) BEFORE the conjugated verb and "pas" AFTER it: "Je ne parle pas", "Il n’aime pas".' },
      { term: 'L’Élision "N’" (Before Vowel Verbs)', meaning: 'Dropping "-e" in "ne" before "a, ai, est, aime, écoute, habite": "Je n’ai pas", "Elle n’est pas", "Nous n’habitons pas".' },
      { term: 'Réduction à "De / D’" après Négation', meaning: 'Turning un, une, des, du, de la, de l’ into plain "de" (or "d’" before vowels) in negative sentences: "Tu as un chien?" → "Non, je n’ai pas DE chien!"' },
      { term: 'Exception du Verbe ÊTRE', meaning: 'Golden exam exception: after negative "n’est pas / ne sont pas", un/une/des STAY intact ("Ce n’est pas UN livre; c’est une règle")!' },
      { term: 'Autres Mots Négatifs (Jamais / Plus / Rien)', meaning: 'Swapping "pas" cleanly for "jamais" (never: ne...jamais), "plus" (no longer/more: ne...plus), or "rien" (nothing: ne...rien).' },
    ],
    formulas: [
      { label: 'Universal Negative Sandwich Formula', expression: '[Subject]  +  ne / n’  +  [Conjugated Verb]  +  pas (jamais/plus)  +  [Rest of Sentence]!', notes: 'Example with Two Verbs ("aimer chanter"): wrap ONLY the first conjugated verb → "Je n’aime PAS chanter"!' },
      { label: 'Negative "DE" Reduction vs ÊTRE Exception', expression: 'Normal Verb (Avoir/Manger): un/une/des/du/de la  ⟹  "DE / D’" ("Je n’ai pas D’argent")\nVerb ÊTRE: "Ce n’est pas UN stylo"  (KEEP un/une/des after Être!)', notes: 'That single contrast between Avoir ("pas de stylo") and Être ("pas un stylo") appears in nearly EVERY BECE/WAEC test!' },
    ],
    sections: [
      {
        heading: 'Building Clean Negative Sentences Across One or Two Verbs',
        paragraphs: [
          'Always hug ONLY the conjugated verb with "ne...pas": "Nous travaillons" → "Nous ne travaillons pas." Before vowel-starting verbs, elide "ne" to "n’": "Vous avez un stylo?" → "Non, je n’ai pas de stylo." "Tu es malade?" → "Non, je ne suis pas malade."',
          'When TWO verbs stand side by side (like "Il veut sortir" or "Nous aimons danser"), wrap ONLY verb #1: "Nous n’aimons pas danser!" And on public signs ("Do not smoke!"), both "ne" and "pas" stay together BEFORE an infinitive: "Ne pas fumer!"',
        ],
      },
      {
        heading: 'Un/Une/Du/Des → "De" After Negation (Except Être!) & Ne...Jamais',
        paragraphs: [
          'Watch carefully: "J’ai des frères" → "Je n’ai pas de frères" (NOT "pas des frères"!). "Il mange du riz" → "Il ne mange pas de riz" (NOT "pas du riz"!). "Elle a une voiture" → "Elle n’a pas de voiture." Before a vowel word, "de" shrinks to "d’": "Je n’ai pas d’amis ici."',
          'Two crucial guards: 1) Definite articles with preference verbs stay unchanged ("Je n’aime PAS LE poisson"—not "de poisson"!). 2) Verb Être keeps un/une/des ("Ce n’est pas UNE gomme!"). Swap "pas" smoothly with "jamais" (never: "Il ne fume jamais") or "plus" (no more: "Je n’ai plus faim").',
        ],
      },
    ],
    typesList: [
      { name: 'Ne / N’ ... Pas (Standard Not)', description: 'Hugs the conjugated verb; n’ before a, e, i, o, u, silent h.', example: 'Je n’habite pas à Paris.' },
      { name: 'Pas De / D’ Reduction', description: 'Replaces un/une/des/du/de la after negative verbs (except être & aimer).', example: 'Elle n’a pas de sœur; nous ne buvons pas d’eau.' },
      { name: 'Ne ... Jamais / Plus / Rien', description: 'Never, no longer, nothing—replace "pas" directly.', example: 'Il ne dit rien; je ne mange jamais tard.' },
    ],
    characteristics: [
      '"ne" contracts to "n’" before vowels or silent h ("n’a pas, n’est pas, n’aime pas").',
      '"un, une, des, du, de la, de l’" reduce to "de / d’" in negative statements (except after être).',
      'With modal/preference + infinitive ("Je ne veux pas dormir"), ne...pas wraps verb #1.',
      'Warning signs put both words together before an infinitive ("Ne pas courir!").',
    ],
    advantages: [
      'Consistent sandwich structure works across ALL French tenses.',
      '"Ne...jamais / plus / rien" expand expressive range effortlessly without learning new tenses.',
      'Clear "de" rule removes gender guessing in negative statements ("pas de stylo", "pas de gomme" both use "de"!).',
    ],
    disadvantages: [
      'In fast casual Paris/Abidjan speech, people sometimes drop "ne" ("J’ai pas")—NEVER omit "ne" in written school French!',
      'Applying "de" wrongly after "n’est pas" ("Ce n’est pas de livre" ✗) or "n’aime pas" ("n’aime pas de riz" ✗) traps learners.',
      'Forgetting "n’" elision before "a" or "est" ("Je ne ai pas" ✗) breaks basic orthography.',
    ],
    table: {
      title: 'Positive to Negative Transformation Cheat Sheet',
      headers: ['Positive French', 'Negative French', 'Key Rule Demonstrated'],
      rows: [
        ['Je parle anglais.', 'Je ne parle pas anglais.', 'Basic ne...pas around verb'],
        ['Il a un ordinateur.', 'Il n’a pas d’ordinateur.', 'n’ elision + un → d’ before vowel!'],
        ['Nous buvons du lait.', 'Nous ne buvons pas de lait.', 'Partitive "du" reduces to "de"'],
        ['C’est une règle.', 'Ce n’est pas une règle.', 'ÊTRE Exception: keep "une"!'],
        ['J’aime les bananes.', 'Je n’aime pas les bananes.', 'Preference verb keeps "les"!'],
        ['Elle chante toujours.', 'Elle ne chante jamais.', 'Swapping "pas" for "jamais" (never)'],
      ],
    },
    diagram: {
      title: 'Negative Article Guard Decision Tree',
      ascii:
        '  Verb is ÊTRE (Ce n’est pas...)  ──▶ KEEP un/une/des ("pas une chaise")\n' +
        '  Verb is AIMER/ADORER            ──▶ KEEP le/la/l’/les ("n’aime pas le thé")\n' +
        '  Any Other Verb w/ un/une/du/des ──▶ CHANGE TO "DE / D’" ("n’ai pas de stylo")',
      description: 'Three-line rule preventing negative article mistakes forever.',
    },
    workedExamples: [
      {
        problem: 'Make each sentence negative: (a) "J’ai deux frères", (b) "C’est un cahier", (c) "Il mange de la viande."',
        steps: [
          '(a) Wrap "ai" in n’...pas AND turn quantity/indefinite plural "deux" or "des" →Wait: with specific number "deux", you can say "Je n’ai pas de frères" (no brothers) or "Je n’ai pas deux frères" (not two)! Standard negation of "J’ai des frères" = "Je n’ai pas de frères".',
          '(b) Verb Être ("C’est") keeps "un" → "Ce n’est pas un cahier."',
          '(c) Partitive "de la" reduces to "de" → "Il ne mange pas de viande."',
        ],
        answer: '(a) Je n’ai pas de frères (or pas deux frères); (b) Ce n’est pas un cahier; (c) Il ne mange pas de viande.',
      },
      {
        problem: 'Correct TWO errors in: "Nous ne aimons pas de football, et il n’a pas un stylo."',
        steps: [
          '1. "ne" elides before vowel "aimons" AND "aimer" keeps "le" → "Nous n’aimons pas le football."',
          '2. After negative "n’a pas", indefinite "un" MUST reduce to "de" → "il n’a pas de stylo."',
        ],
        answer: '"Nous n’aimons pas le football, et il n’a pas de stylo."',
      },
    ],
    keyPoints: [
      'Wrap conjugated verbs in "ne ... pas" (eliding to "n’" before vowels/silent h).',
      'Always keep BOTH "ne" and "pas" in written exams.',
      'Turn un, une, des, du, de la, de l’ into "de / d’" after negative verbs.',
      'EXCEPTION: Keep un/une/des after negative ÊTRE ("Ce n’est pas un livre") and keep le/la/les after AIMER.',
      'Swap "pas" cleanly with "jamais" (never), "plus" (no more), or "rien" (nothing).',
    ],
    topicSummary:
      'French negation sandwiches conjugated verbs cleanly with "ne/n’ ... pas" (or jamais/plus/rien) while transforming indefinite/partitive articles to "de/d’" outside verb Être.',
    practiceQuestions: [
      { question: 'Make negative correctly: "Tu as une gomme." → "Non, je ___."', options: ['ne ai pas une gomme', 'n’ai pas de gomme', 'n’ai pas une gomme', 'ne pas ai de gomme'], answer: 'n’ai pas de gomme', explanation: 'Elide "ne → n’" before "ai", and reduce "une" to "de".' },
      { question: 'Which negative sentence with ÊTRE is grammatically right?', options: ['Ce n’est pas de stylo.', 'Ce n’est pas un stylo.', 'Ce ne est pas stylo.', 'Ce n’est pas du stylo.'], answer: 'Ce n’est pas un stylo.', explanation: 'Verb Être keeps indefinite un/une/des even when negative!' },
      { question: 'Make negative: "Nous habitons à Dakar."', options: ['Nous ne habitons pas à Dakar.', 'Nous n’habitons pas à Dakar.', 'Nous habitons ne pas à Dakar.', 'Nous pas habitons à Dakar.'], answer: 'Nous n’habitons pas à Dakar.', explanation: 'Silent "h" triggers "n’" elision before "habitons".' },
      { question: 'Translate "She never eats meat."', options: ['Elle ne mange pas de viande.', 'Elle ne mange jamais de viande.', 'Elle ne mange rien viande.', 'Elle jamais mange viande.'], answer: 'Elle ne mange jamais de viande.', explanation: '"ne ... jamais" means never.' },
      { question: 'How do you negate a two-verb sentence: "Il aime danser"?', options: ['Il aime ne pas danser.', 'Il n’aime pas danser.', 'Il ne aime pas danser.', 'Il aime pas danser.'], answer: 'Il n’aime pas danser.', explanation: 'Wrap the first (conjugated) verb in n’...pas.' },
      { question: 'Which sign accurately says "Do not enter!" using an infinitive?', options: ['Ne pas entrer!', 'Ne entrez pas!', 'N’entrer jamais!', 'Pas entre!'], answer: 'Ne pas entrer!', explanation: 'Negative infinitives place "Ne pas" together right before the infinitive verb.' },
    ],
  },
  {
    id: 'ng-fr-t2-s8',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'Second Term',
    order: 16,
    title: 'Asking Questions (Est-ce que...?, Qui, Où)',
    summary:
      'Three ways to form Yes/No questions in French (Rising Intonation, magical "Est-ce que...", Formal Inversion "Parlez-vous?") plus essential WH-question words (Qui, Que/Quoi, Où, Quand, Pourquoi, Comment, Combien).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Want to ask ANY Yes/No question in French without wrestling complicated word swaps?! Just drop ONE magic phrase—"Est-ce que..." (or "Est-ce qu’" before a vowel!)—right at the front of any normal statement and slap a question mark on the end! Pair that with seven short question words (Qui, Que, Où, Quand, Pourquoi, Comment, Combien) and you can interview anyone in French!',
    definitions: [
      { term: 'L’Intonation (Rising Voice)', meaning: 'Easiest casual spoken question—keep normal statement order and raise your voice at the end: "Tu parles français?"' },
      { term: 'Est-ce que / Est-ce qu’ (Question Opener)', meaning: 'Neutral universal question phrase meaning nothing alone (like "Is it that...?") placed cleanly at the start: "Est-ce que tu aimes la musique?"' },
      { term: 'L’Inversion (Formal Verb-Subject Flip)', meaning: 'Formal written/polite question swapping Verb + Hyphen + Subject Pronoun: "Parlez-vous français?", "Aime-t-il le sport?" (adding "-t-" between two vowels!).' },
      { term: 'Mots Interrogatifs (Question Words)', meaning: 'Qui (Who), Que / Qu’est-ce que (What), Où (Where — with grave!), Quand (When), Pourquoi (Why → answered with "Parce que"), Comment (How), Combien (How much/many).' },
      { term: 'Quel / Quelle / Quels / Quelles (Which / What)', meaning: 'Agreeing question adjective matching the noun directly: "Quel âge?", "Quelle heure?", "Quels livres?", "Quelles couleurs?"' },
    ],
    formulas: [
      { label: 'Three Ways to Ask the Same Question', expression: '1. Casual Intonation: "Vous aimez le café?"\n2. Standard Safe "Est-ce que": "Est-ce que vous aimez le café?"\n3. Formal Inversion: "Aimez-vous le café?"', notes: '"Est-ce que" (or "Est-ce qu’" before il/elle/on!) is your cleanest 100% foolproof exam strategy!' },
      { label: 'Seven Essential French WH-Words', expression: 'Qui? (Who) | Qu’est-ce que? (What) | Où? (Where) | Quand? (When) | Pourquoi? (Why) | Comment? (How) | Combien? (How much/many)', notes: 'Always answer "Pourquoi...?" with "Parce que..." (Because...)!' },
    ],
    sections: [
      {
        heading: 'Three Question Methods + The Famous "-t-" Inversion Cushion',
        paragraphs: [
          'In everyday conversation with friends, rising voice intonation works immediately ("Tu habites ici?"). In both speech and formal essays, "Est-ce que" never changes word order: "Est-ce que nous avons un devoir?" or elided before vowels: "Est-ce qu’il est nigérian?"',
          'In formal Inversion ("Avez-vous un stylo?"), flip the verb and subject pronoun with a hyphen! Watch ONE super famous rule: if a 3rd-person singular verb ending in "-e" or "-a" meets "il/elle/on", insert "-t-" cleanly so vowels don’t collide: "Parle-t-elle français?", "A-t-il faim?"!',
        ],
      },
      {
        heading: 'Question Words: Qui, Qu’est-ce que, Où, Quand, Pourquoi, Combien, Quel',
        paragraphs: [
          'Combine WH-words effortlessly with "Est-ce que": "Où est-ce que tu habites?" (Where do you live?), "Quand est-ce qu’il arrive?" (When is he arriving?), "Qu’est-ce que tu manges?" (What are you eating?), "Combien de frères as-tu?" (How many brothers—note "Combien DE" before plural nouns!).',
          'And whenever "What/Which" attaches directly to a noun, match "Quel" cleanly to gender & plural: "Quel jour?" (m.), "Quelle couleur?" (f.), "Quels amis?" (m.pl.), "Quelles matières?" (f.pl.)!',
        ],
      },
    ],
    typesList: [
      { name: 'Yes/No Questions (3 Forms)', description: 'Intonation, Est-ce que/qu’, and Verb-Pronoun Inversion.', example: 'Est-ce qu’elle travaille? / Travaille-t-elle?' },
      { name: '7 Core WH-Words', description: 'Qui, Que/Qu’est-ce que, Où, Quand, Pourquoi, Comment, Combien (de).', example: 'Combien de livres as-tu? Pourquoi pleures-tu?' },
      { name: 'Quel / Quelle / Quels / Quelles', description: 'Agrees in gender & number with noun asked about.', example: 'Quelle est ta nationalité? Quel âge as-tu?' },
    ],
    characteristics: [
      '"Est-ce que" contracts to "Est-ce qu’" before vowel subjects ("il, elle, on").',
      'Inversion ALWAYS uses a hyphen ("Êtes-vous...?") and inserts "-t-" between vowels ("Mange-t-il?").',
      '"Où" (where) ALWAYS carries accent grave (vs "ou" = or).',
      '"Combien de..." drops plural "des" down to bare "de" before nouns ("Combien de stylos?").',
    ],
    advantages: [
      '"Est-ce que" works universally across every verb and tense without word swaps.',
      'Knowing all 7 WH-words turns dialogues and reading comprehension questions crystal clear.',
      'Mastering "Quel/Quelle" prevents common gender mismatches ("Quel heure" ✗ → "Quelle heure" ✓).',
    ],
    disadvantages: [
      'Forgetting "-t-" inside "Parle-t-il?" or the hyphen inside "Avez-vous?" drops formal inversion marks.',
      'Confusing "Qui" (Who) with "Que" (What) or "Pourquoi" (Why) with "Parce que" (Because).',
      'Adding "s" inside "Combien des livres" instead of "Combien de livres" breaks quantity rules.',
    ],
    table: {
      title: 'French Question Words & Agreement Guide',
      headers: ['French Word', 'English Meaning', 'Key Grammar Cue', 'Example Question'],
      rows: [
        ['Qui', 'Who', 'No change before vowels', 'Qui est le professeur?'],
        ['Qu’est-ce que / Que', 'What', 'Elides to Qu’est-ce qu’ before vowel', 'Qu’est-ce que tu veux?'],
        ['Où', 'Where', 'Mandatory accent grave (ù)', 'Où habites-tu?'],
        ['Quand', 'When', 'Final d is silent (except Liaison "Quand_il")', 'Quand commence le film?'],
        ['Pourquoi', 'Why', 'Always answered with "Parce que..."', 'Pourquoi es-tu en retard?'],
        ['Combien (de)', 'How much / many', 'Use "de" (never "des") before noun!', 'Combien de stylos as-tu?'],
        ['Quel / Quelle / Quels / Quelles', 'Which / What (+ noun)', 'Must match noun gender & plural', 'Quelle est la date?'],
      ],
    },
    diagram: {
      title: 'Three Ways to Build a French Yes/No Question',
      ascii:
        '  Statement:   "Il aime le riz."\n' +
        '     ├─ Casual Intonation:   "Il aime le riz?"\n' +
        '     ├─ Safe Standard:       "Est-ce qu’il aime le riz?"\n' +
        '     └─ Formal Inversion:    "Aime-t-il le riz?"  (Insert "-t-" between vowels!)',
      description: 'Side-by-side transformation of one statement into all three French question registers.',
    },
    workedExamples: [
      {
        problem: 'Rewrite "Elle parle français" using: (a) Est-ce que, (b) Formal Inversion.',
        steps: [
          '(a) Place "Est-ce qu’" (eliding before vowel "elle") up front → "Est-ce qu’elle parle français?"',
          '(b) Flip verb + pronoun; "parle" ends in vowel "-e" and "elle" starts with vowel "e", so insert "-t-" → "Parle-t-elle français?"',
        ],
        answer: '(a) Est-ce qu’elle parle français?  |  (b) Parle-t-elle français?',
      },
      {
        problem: 'Choose the right question word: (a) ___ est ton sac? (Where), (b) ___ de cahiers as-tu? (How many), (c) ___ couleur préfères-tu? (Which).',
        steps: [
          '(a) "Where" = Où (with accent grave).',
          '(b) "How many" = Combien (already followed by "de"!).',
          '(c) "la couleur" is Feminine singular → Quelle.',
        ],
        answer: '(a) Où; (b) Combien; (c) Quelle.',
      },
    ],
    keyPoints: [
      'Three question forms: Rising Intonation, "Est-ce que / Est-ce qu’", and Formal Inversion.',
      'Inversion connects verb-pronoun with a hyphen and adds "-t-" between vowels ("Aime-t-il?").',
      'Core WH-words: Qui, Qu’est-ce que, Où (accent!), Quand, Pourquoi (→ Parce que), Comment, Combien de.',
      'Match "Quel / Quelle / Quels / Quelles" to the noun’s gender and plural.',
      'Always use bare "de" (never "des") after "Combien" ("Combien de frères?").',
    ],
    topicSummary:
      'French questions operate smoothly across casual intonation, universal "Est-ce que", and formal inversion while pairing seven key WH-words and agreeing "Quel" forms.',
    practiceQuestions: [
      { question: 'Which inverted question properly inserts "-t-" between two vowels?', options: ['Aime-il le sport?', 'Aime-t-il le sport?', 'Aimet-il le sport?', 'Est-ce aime-il?'], answer: 'Aime-t-il le sport?', explanation: 'Inversion adds "-t-" between verb vowel "-e/-a" and il/elle/on.' },
      { question: 'Complete: "______ est-ce qu’il va?" (Where is he going?)', options: ['Qui', 'Quand', 'Où', 'Ou'], answer: 'Où', explanation: 'Où (with grave accent) asks "where".' },
      { question: 'Choose the right word before feminine plural "matières" (subjects): "___ matières aimes-tu?"', options: ['Quel', 'Quels', 'Quelle', 'Quelles'], answer: 'Quelles', explanation: 'Feminine plural noun "les matières" requires "Quelles".' },
      { question: 'Which word answers a "Pourquoi...?" question?', options: ['Combien', 'Parce que', 'Comment', 'Quand'], answer: 'Parce que', explanation: 'Pourquoi? = Why? → Parce que... = Because...' },
      { question: 'Fix the phrase: "Combien des stylos avez-vous?"', options: ['Combien du stylos', 'Combien de stylos', 'Combien les stylos', 'Quels de stylos'], answer: 'Combien de stylos', explanation: 'Quantity phrase "Combien" always takes bare "de", never "des".' },
      { question: 'Which "Est-ce que" form fits before "elle travaille"?', options: ['Est-ce que elle travaille?', 'Est-ce qu’elle travaille?', 'Est-ce qu’il travaille?', 'Est-elle que travaille?'], answer: 'Est-ce qu’elle travaille?', explanation: '"que" elides to "qu’" immediately before vowel "elle".' },
    ],
  },
];
