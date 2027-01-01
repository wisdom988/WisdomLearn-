import type { ExtraSubjectTopic } from '../../types';

export const FRENCH_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-fr-3',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'Third Term',
    order: 17,
    title: 'Daily Routine (Je me réveille, Je me couche)',
    summary:
      'Describing daily routines in French using pronominal (reflexive) verbs ("se réveiller, se lever, se laver, se brosser, s’habiller, se coucher") with time expressions ("à six heures", "d’abord", "ensuite", "enfin").',
    readMinutes: 16,
    notes: [],
    introduction:
      'Walk through a typical school morning in French: "À six heures, je me réveille, puis je me lève et je me brosse les dents!" Notice that extra little pronoun "me / te / se" nestled between the subject and the verb? Those are reflexive (pronominal) verbs—actions you perform on yourself from dawn until bedtime!',
    definitions: [
      { term: 'Verbe Pronominal (Reflexive Verb)', meaning: 'A verb preceded by "se / s’" in the infinitive ("se réveiller" to wake up) where the action reflects back onto the subject ("je me réveille").' },
      { term: 'Pronoms Réfléchis (Reflexive Pronouns)', meaning: 'Mandatory matching pronouns placed BEFORE the verb: je→me (m’), tu→te (t’), il/elle/on→se (s’), nous→nous, vous→vous, ils/elles→se (s’).' },
      { term: 'La Routine Quotidienne', meaning: 'Daily sequence verbs: se réveiller (wake up), se lever (get up), se laver (wash), se brosser les dents (brush teeth), s’habiller (get dressed), se coucher (go to bed).' },
      { term: 'Mots de Séquence (Time Connectors)', meaning: 'Handy words linking daily actions smoothly: d’abord (first), puis (then), ensuite (next), après (afterwards), enfin (finally).' },
      { term: 'Article Défini avec Parties du Corps', meaning: 'Crucial French rule: use "le / la / les" (NOT "mon/ma/mes") after reflexive verbs with body parts: "Je me brosse LES dents" (never "mes dents"!).' },
    ],
    formulas: [
      { label: 'Reflexive Present Tense Formula', expression: 'Subject + [me / te / se / nous / vous / se] + Conjugated -er Verb\nEx: Je ME lève à 6h00. | Il SE couche à 21h30. | Nous NOUS lavons vite.', notes: 'Drop -e before a vowel: "Je m’appelle...", "Elle s’habille vite"!' },
      { label: 'Reflexive Negative Formula (ne ... pas)', expression: 'Subject + NE + [me/te/se] + Verb + PAS\nEx: Je NE me couche PAS tard! (Notice NE wraps BEFORE "me", and PAS wraps AFTER the verb!)', notes: 'Never split up the reflexive pronoun and its verb!' },
    ],
    sections: [
      {
        heading: 'From Dawn to Dusk: Key Reflexive Verbs for School Days',
        paragraphs: [
          'Start your French morning right: "Le matin, je me réveille à six heures moins le quart (5:45), puis je me lève tout de suite (right away). Ensuite, je me lave, je me brosse les dents, et je m’habille pour aller au lycée."',
          'Continue through the afternoon and night: "L’après-midi, je rentre à la maison, je fais mes devoirs, et je me repose un peu (rest a bit). Le soir, après le dîner, je me douche et je me couche à neuf heures et demie (9:30 p.m.)." Note carefully: French says "je me lève" (with grave accent è) for je/tu/il/ils, keeping "e" in "nous nous levons / vous vous levez"!',
        ],
      },
      {
        heading: 'Three Common Exam Traps with Pronominal Verbs',
        paragraphs: [
          'Trap 1 — Dropping the reflexive pronoun: saying "Je réveille à 6h" means you are waking someone ELSE up! Always keep "me / te / se / nous / vous / se": "Je me réveille". Trap 2 — Possessive adjectives on body parts: English says "I wash my face / my hands", whereas French uses definite articles: "Je me lave LE visage / LES mains / Je me brosse LES dents."',
          'Trap 3 — Elision before vowels/mute h: "je me habille" is WRONG; contract smoothly into "je m’habille", "tu t’habilles", "elle s’amuse". Mastering these three rules earns top marks in WAEC daily-routine essays!',
        ],
      },
    ],
    typesList: [
      { name: 'Morning Prep Verbs', description: 'se réveiller, se lever, se laver, se brosser les dents, s’habiller.', example: 'À 6h, je me lève et je m’habille.' },
      { name: 'Afternoon / Evening Verbs', description: 'se reposer, se promener, se déshabiller, se coucher.', example: 'Le soir, nous nous couchons à 21h.' },
      { name: 'Non-Reflexive Routine Verbs', description: 'prendre le petit déjeuner, aller à l’école, faire ses devoirs.', example: 'Je prends mon petit déjeuner à 6h45.' },
    ],
    characteristics: [
      'Every reflexive verb carries a paired reflexive pronoun matching the subject.',
      '"nous nous..." and "vous vous..." naturally repeat the pronoun twice!',
      'Body parts following reflexive verbs take definite articles (le, la, l’, les).',
      'Negative "ne...pas" encloses BOTH the reflexive pronoun and the conjugated verb.',
    ],
    advantages: [
      'Enables smooth narration of your whole day for oral and essay exams.',
      'Teaches vowel contraction ("m’habille") and stem shifts ("je me lève").',
      'Pairs naturally with telling time ("à sept heures", "vers huit heures").',
    ],
    disadvantages: [
      'Forgetting the second "nous/vous" in "nous nous levons / vous vous couchez" is a common slip.',
      'Using "mes dents" instead of "les dents" triggers an instant grammar deduction.',
      'Misplacing "ne" after "me" ("Je me ne lève pas" ✗ instead of "Je ne me lève pas" ✓).',
    ],
    table: {
      title: 'Present Tense Conjugation of "Se Laver" & "S’habiller"',
      headers: ['Subject', 'Se laver (to wash)', 'S’habiller (to dress)', 'English Meaning'],
      rows: [
        ['je', 'je me lave', 'je m’habille', 'I wash / get dressed'],
        ['tu', 'tu te laves', 'tu t’habilles', 'you wash / get dressed'],
        ['il / elle / on', 'il se lave', 'elle s’habille', 'he/she/one washes / dresses'],
        ['nous', 'nous nous lavons', 'nous nous habillons', 'we wash / get dressed'],
        ['vous', 'vous vous lavez', 'vous vous habillez', 'you (pl./polite) wash / dress'],
        ['ils / elles', 'ils se lavent', 'elles s’habillent', 'they wash / get dressed'],
      ],
    },
    diagram: {
      title: 'Daily Sequence Timeline in French',
      ascii:
        '  06:00 D’abord: je me réveille  ──▶  06:10 Puis: je me lève & je me brosse les dents\n' +
        '                                              │\n' +
        '  21:30 Enfin: je me couche     ◀──  19:30 Ensuite: je fais mes devoirs & je me repose',
      description: 'Logical flow linking reflexive verbs with French sequence connectors.',
    },
    workedExamples: [
      {
        problem: 'Fill in the right reflexive pronoun and correct verb form: (a) "Nous ____ (se réveiller) tôt." (b) "Tu ____ (s’habiller) vite." (c) "Elles ne ____ (se coucher) pas tard."',
        steps: [
          '(a) Subject "nous" requires pronoun "nous" + -ons ending → "Nous nous réveillons tôt."',
          '(b) Subject "tu" requires "te" contracted to "t’" before mute h + -es ending → "Tu t’habilles vite."',
          '(c) Subject "elles" requires "se" inside ne...pas + -ent ending → "Elles ne se couchent pas tard."',
        ],
        answer: '(a) nous réveillons; (b) t’habilles; (c) se couchent.',
      },
      {
        problem: 'Correct the TWO grammar mistakes in: "Je me ne brosse pas mes dents le soir."',
        steps: [
          'Mistake 1: "ne" must come BEFORE "me", not after it → "Je ne me brosse pas...".',
          'Mistake 2: Use definite article "les" instead of "mes" with reflexive body-part verb → "les dents".',
        ],
        answer: '"Je ne me brosse pas les dents le soir."',
      },
    ],
    keyPoints: [
      'Reflexive pronouns: me, te, se, nous, vous, se (contracted to m’, t’, s’ before vowels/h).',
      'Always use le/la/les—not mon/ma/mes—for body parts after reflexive verbs.',
      '"Ne" comes BEFORE the reflexive pronoun: "Je ne me lève pas."',
      'Time connectors (d’abord, puis, ensuite, enfin) turn short sentences into Grade-A paragraphs.',
      'In the infinitive after another verb, change "se" to match the subject: "Je vais me coucher."',
    ],
    topicSummary:
      'French daily-routine narration revolves around reflexive verbs (se réveiller, se lever, se laver, se brosse les dents, s’habiller, se coucher) paired with matching pronouns, definite articles for body parts, and clear time connectors.',
    practiceQuestions: [
      { question: 'Choose the correct form: "Nous ____ à six heures."', options: ['nous levons', 'se levons', 'me levons', 'vous levez'], answer: 'nous levons', explanation: 'Pronoun for "nous" is "nous" repeated twice: "nous nous levons".' },
      { question: 'Which sentence is grammatically accurate?', options: ['Je me brosse les dents', 'Je me brosse mes dents', 'Je brosse me les dents', 'Je mes brosse les dents'], answer: 'Je me brosse les dents', explanation: 'French uses definite article "les" with reflexive verbs + body parts.' },
      { question: 'Translate "She gets dressed":', options: ['Elle s’habille', 'Elle se habille', 'Elle m’habille', 'Elle habille'], answer: 'Elle s’habille', explanation: '"se" elides to "s’" before mute "h" in "habiller".' },
      { question: 'Make "Tu te couches tôt" negative:', options: ['Tu ne te couches pas tôt', 'Tu te ne couches pas tôt', 'Tu ne couches pas tôt', 'Ne tu te couches pas tôt'], answer: 'Tu ne te couches pas tôt', explanation: '"ne" precedes the reflexive pronoun "te".' },
      { question: 'What does "d’abord" mean in a story?', options: ['First of all', 'Finally', 'Yesterday', 'Never'], answer: 'First of all', explanation: '"d’abord" introduces the first event in a sequence.' },
      { question: 'Complete: "Les enfants ____ les mains avant le dîner."', options: ['se lavent', 'se lave', 'te lavent', 'nous lavons'], answer: 'se lavent', explanation: '"Les enfants" = "ils" → "se" + plural "-ent" ("lavent").' },
    ],
  },
  {
    id: 'ng-fr-t3-s2',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'Third Term',
    order: 18,
    title: 'Weather & Seasons (Quel temps fait-il?)',
    summary:
      'Asking and answering weather questions in French ("Quel temps fait-il?", "Il fait chaud / beau / frais", "Il pleut", "Il neige", "Il y a du vent") alongside the four European seasons and West African wet/dry seasons.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Look up at the Nigerian sky—whether it is blazing harmattan sunshine or pouring July rain, how do you describe it in French? Unlike English ("It IS hot"), French mostly uses the verb FAIRE ("Il fait chaud" = It makes hot!) alongside special weather verbs like "Il pleut" (It’s raining) and "Il y a..." (There is...).',
    definitions: [
      { term: 'Quel temps fait-il?', meaning: 'Standard French question asking "What is the weather like?" Notice "temps" has silent p and s!' },
      { term: 'Expressions avec "Il fait..."', meaning: 'Most common weather frame: Il fait beau (nice), Il fait mauvais (bad), Il fait chaud (hot), Il fait froid (cold), Il fait frais (cool/chilly).' },
      { term: 'Expressions avec "Il y a..."', meaning: 'Used with nouns ("There is..."): Il y a du soleil (sunny), Il y a du vent (windy), Il y a des nuages (cloudy), Il y a de l’orage (stormy).' },
      { term: 'Verbes Météo Directs', meaning: 'Standalone weather verbs needing only "Il": "Il pleut" (from pleuvoir = it rains) and "Il neige" (from neiger = it snows).' },
      { term: 'Les Saisons (The Seasons)', meaning: 'Global four seasons: le printemps (spring), l’été (summer), l’automne (autumn), l’hiver (winter); West African seasons: la saison sèche (dry) & la saison des pluies (rainy).' },
    ],
    formulas: [
      { label: 'Three Weather Sentence Structures', expression: '1) Il fait + [Adjective]:  Il fait chaud / froid / beau / mauvais.\n2) Il y a + [du / de la / de l’ / des + Noun]:  Il y a du soleil / de l’orage.\n3) Il + [Weather Verb]:  Il pleut / Il neige.', notes: 'NEVER say "Il est chaud" for weather—that means a person/object is hot! Always say "Il fait chaud"!' },
      { label: 'Prepositions Before Seasons ("In + Season")', expression: 'EN été  |  EN automne  |  EN hiver   (vowels/h → "en")\nAU printemps   (consonant → "au"!)', notes: 'Classic exam trap: three seasons take "en", ONLY "au printemps" takes "au"!' },
    ],
    sections: [
      {
        heading: 'Mastering Il fait, Il y a, and Direct Weather Verbs',
        paragraphs: [
          'French groups weather phrases into three tidy families. Family 1 uses "Il fait + adjective": "En février à Kano, il fait très chaud; en décembre pendant l’harmattan, il fait frais le matin." Remember: say "Il fait mauvais" (bad weather), NEVER "Il fait mal".',
          'Family 2 uses "Il y a + partitive article + noun": "Il y a du brouillard" (It’s foggy—great for harmattan haze!), "Il y a du vent" (windy), "Il y a de la pluie / du soleil". Family 3 uses crisp one-word impersonal verbs: "Il pleut à verse" (It’s pouring rain!) and "Il neige en Europe en hiver."',
        ],
      },
      {
        heading: 'West African Seasons vs Four Temperate Seasons',
        paragraphs: [
          'In France and Europe, the year divides into four seasons: le printemps (March–May, mild with flowers), l’été (June–August, hot), l’automne (September–November, falling leaves), and l’hiver (December–February, cold and snowy). When saying "in", use EN before vowel/h seasons (en été, en automne, en hiver) and AU before masculine consonant "au printemps".',
          'In Nigeria, we talk fluently about "la saison des pluies" (rainy season, "Pendant la saison des pluies, il pleut souvent et il y a des orages") and "la saison sèche" (dry season, "Pendant la saison sèche, il fait chaud et sec, avec l’harmattan poussiéreux en décembre").',
        ],
      },
    ],
    typesList: [
      { name: 'Il fait + Adjective', description: 'beau, mauvais, chaud, froid, frais, doux.', example: 'Aujourd’hui il fait beau et doux.' },
      { name: 'Il y a + Partitive Noun', description: 'du soleil, du vent, des nuages, du brouillard.', example: 'En janvier il y a du brouillard le matin.' },
      { name: 'Impersonal Weather Verbs', description: 'pleuvoir (il pleut), neiger (il neige), geler (il gèle).', example: 'Prends un parapluie, il pleut!' },
    ],
    characteristics: [
      'Weather ALWAYS uses singular impersonal "Il" ("Il fait...", "Il pleut").',
      'All four French seasons (printemps, été, automne, hiver) are grammatically masculine.',
      '"au printemps" is the lone season taking "au" instead of "en".',
      'Months NEVER take capitals in French ("en juillet", "en décembre").',
    ],
    advantages: [
      'Just three formulas unlock every weather forecast in French.',
      'Links naturally with clothing ("Quand il pleut, je porte un imperméable").',
      'Equips Nigerian learners to contrast Harmattan/rainy seasons with European seasons.',
    ],
    disadvantages: [
      'Translating English literally as "Il est chaud" or "Il est soleillé" is wrong.',
      'Confusing "il fait froid" (it’s cold weather) with "j’ai froid" (I feel cold!).',
      'Writing "en printemps" instead of "au printemps" loses an easy grammar mark.',
    ],
    table: {
      title: 'Quick Weather & Season Reference Guide',
      headers: ['French Expression', 'Structure Type', 'English Meaning', 'Best Season'],
      rows: [
        ['Il fait chaud', 'Il fait + adj.', 'It is hot', 'Saison sèche / Été'],
        ['Il pleut', 'Direct verb', 'It is raining', 'Saison des pluies'],
        ['Il y a du vent', 'Il y a + noun', 'It is windy', 'Automne / Orage'],
        ['Il y a du brouillard', 'Il y a + noun', 'It is foggy / hazy', 'Harmattan / Hiver'],
        ['Il neige', 'Direct verb', 'It is snowing', 'En hiver (Europe)'],
      ],
    },
    diagram: {
      title: 'Choosing Weather Verb vs "Avoir"',
      ascii:
        '  Describing THE SKY/DAY?  ──▶  "IL FAIT chaud / froid"   (or Il pleut / Il y a du vent)\n' +
        '  Describing YOUR BODY?    ──▶  "J’AI chaud / froid"       (verb AVOIR for people!)',
      description: 'Visual rule separating impersonal weather (il fait) from personal feeling (j’ai).',
    },
    workedExamples: [
      {
        problem: 'Translate into French: (a) "In summer, it is sunny and hot." (b) "In spring, it is raining today."',
        steps: [
          '(a) "In summer" = "En été"; "it is sunny" = "il y a du soleil"; "and hot" = "et il fait chaud".',
          '(b) "In spring" = "Au printemps" (watch "au"!); "it is raining" = "il pleut aujourd’hui".',
        ],
        answer: '(a) En été, il y a du soleil et il fait chaud. (b) Au printemps, il pleut aujourd’hui.',
      },
      {
        problem: 'Spot and fix the mistake: "Pendant la saison des pluies en Nigeria, il est très pluie."',
        steps: [
          'Two tweaks: "Nigeria" is masculine ("au Nigeria"); weather uses "il pleut beaucoup" (direct verb), not "il est pluie".',
        ],
        answer: '"Pendant la saison des pluies au Nigeria, il pleut beaucoup."',
      },
    ],
    keyPoints: [
      'Ask weather with "Quel temps fait-il?"',
      'Use "Il fait" + adjective (chaud, froid, beau, mauvais), NEVER "Il est".',
      'Use "Il y a du/de la/des" + weather nouns (du soleil, du vent, des nuages).',
      'Use "en" for été, automne, hiver, and "au" ONLY for "au printemps".',
      '"J’ai chaud/froid" describes a person; "Il fait chaud/froid" describes the weather.',
    ],
    topicSummary:
      'Describing French weather relies on three patterns—Il fait + adjective, Il y a + partitive noun, and impersonal verbs (il pleut, il neige)—paired cleanly with "en/au + season" and Nigeria’s dry and rainy seasons.',
    practiceQuestions: [
      { question: 'How do you ask "What is the weather like?" in French?', options: ['Quel temps fait-il?', 'Quelle heure est-il?', 'Comment il est temps?', 'Quel jour fait-il?'], answer: 'Quel temps fait-il?', explanation: '"Quel temps fait-il?" is the fixed idiomatic weather question.' },
      { question: 'Which preposition means "in spring"?', options: ['au printemps', 'en printemps', 'à la printemps', 'dans printemps'], answer: 'au printemps', explanation: 'Printemps starts with a consonant, so it takes "au" rather than "en".' },
      { question: 'How do you say "It is raining"?', options: ['Il pleut', 'Il fait pleut', 'Il est pluie', 'Il pleure'], answer: 'Il pleut', explanation: 'Pleuvoir (to rain) conjugates impersonally as "il pleut" ("il pleure" = he cries!).' },
      { question: 'Translate "It is windy":', options: ['Il y a du vent', 'Il fait vent', 'Il est venteux', 'Il a du vent'], answer: 'Il y a du vent', explanation: 'Noun "vent" pairs with "Il y a du vent".' },
      { question: 'Which season corresponds to "la saison des pluies" vs Harmattan?', options: ['Rainy season vs dry dusty wind period', 'Winter snow vs spring', 'Summer holiday vs autumn', 'Night vs morning'], answer: 'Rainy season vs dry dusty wind period', explanation: 'La saison des pluies brings heavy rains; Harmattan occurs during dry season.' },
      { question: 'Choose the right expression if YOU feel cold inside class:', options: ['J’ai froid', 'Je fais froid', 'Il fait moi froid', 'Je suis froid'], answer: 'J’ai froid', explanation: 'People use "avoir chaud/froid"; weather uses "il fait chaud/froid".' },
    ],
  },
  {
    id: 'ng-fr-t3-s3',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'Third Term',
    order: 19,
    title: 'Directions & Places in Town',
    summary:
      'Naming city landmarks ("la banque, la poste, le marché, l’hôpital, la pharmacie, la gare, l’école") and giving clear walking directions using the imperative mood ("Allez tout droit, tournez à gauche / à droite, traversez le pont").',
    readMinutes: 16,
    notes: [],
    introduction:
      'Imagine a Francophone visitor stops you outside your school asking: "Excusez-moi, pour aller à la poste, s’il vous plaît?" Can you guide them confidently without pointing wildly? With five town nouns, five direction prepositions ("en face de, à côté de, entre, près de, loin de"), and three imperative commands ("Allez tout droit, tournez à gauche, traversez la rue"), you become an instant local navigator!',
    definitions: [
      { term: 'Les Lieux de la Ville (Town Places)', meaning: 'Essential landmarks: le marché (market), la banque (bank), la poste (post office), l’hôpital (hospital), la pharmacie (pharmacy), l’église/la mosquée, le stade, la gare (station).' },
      { term: 'L’Impératif des Directions (Command Form)', meaning: 'Polite "vous" commands used for strangers: Allez tout droit (go straight), Tournez à gauche (turn left), Tournez à droite (turn right), Traversez (cross), Continuez (continue).' },
      { term: 'Prépositions de Lieu avec "de"', meaning: 'Spatial connectors taking "de" (which contracts with "le"→"du" and "les"→"des"): en face de (opposite), à côté de (next to), près de (near), loin de (far from).' },
      { term: 'Pour aller à...? (Asking the Way)', meaning: 'Polite formula to start any direction query: "Excusez-moi, pour aller à la pharmacie / au marché, s’il vous plaît?"' },
      { term: 'Contractions "à + le = au" / "de + le = du"', meaning: 'Mandatory French blends: NEVER say "à le marché" or "en face de le stade"—always blend into "AU marché" and "en face DU stade"!' },
    ],
    formulas: [
      { label: 'Mandatory Contractions with "à" & "de"', expression: 'à + le = AU  (au marché)    |  de + le = DU  (à côté du marché)\nà + les = AUX (aux magasins) |  de + les = DES (loin des écoles)\n(Keep "à la / à l’" and "de la / de l’" unchanged!)', notes: 'Two words NEVER appear side-by-side in correct French: "à le" and "de le"!' },
      { label: 'Polite 3-Step Direction Reply', expression: '1) "Allez tout droit jusqu’au carrefour." (Go straight to the junction.)\n2) "Tournez à droite / à gauche." (Turn right/left.)\n3) "La banque est en face du parc / à côté de la poste."', notes: 'Polite commands drop the pronoun "vous" completely: say "Tournez!", NOT "Vous tournez!" when commanding.' },
    ],
    sections: [
      {
        heading: 'Navigating Town: Landmarks and "à / de" Contractions',
        paragraphs: [
          'Notice how town nouns pair naturally with articles: masculine places ("le marché, le cinéma, le stade, le supermarché, le restaurant") contract with "à" and "de" into AU / DU ("Je vais au supermarché; c’est près du stade"). Feminine places ("la banque, la poste, la gare, la boulangerie, la librairie") keep "à la / de la", while vowel/h places ("l’hôpital, l’école, l’hôtel") keep "à l’ / de l’".',
          'Watch out for a famous Nigerian-English false friend: "la librairie" means BOOKSHOP (where you buy books), while LIBRARY (where you borrow books) is "la bibliothèque"! Knowing that pair scores instant vocabulary marks.',
        ],
      },
      {
        heading: 'Giving Clear Imperative Commands & Distance Words',
        paragraphs: [
          'When guiding an elder or stranger, always use the polite "-ez" imperative without "vous": "Continuez tout droit pendant deux cents mètres", "Prenez la première rue à gauche", "Traversez le rond-point" (cross the roundabout), "C’est juste là, entre la pharmacie et l’église!"',
          'If speaking to a close friend or younger sibling ("tu"), use "-e" on -er verbs (DROP the final -s on "-er" verbs only!): "Va tout droit! Tourne à gauche! Traverse la rue!" Remembering to drop that -s in "tu" commands ("Tourne!", not "Tournes!") is a classic French grammar badge of honour.',
        ],
      },
    ],
    typesList: [
      { name: 'Movement Commands', description: 'Allez tout droit, Tournez à gauche/droite, Traversez.', example: 'Tournez à droite après le feu rouge.' },
      { name: 'Relative Position Phrases', description: 'à côté de, en face de, derrière, devant, entre... et...', example: 'La pharmacie est en face de l’hôpital.' },
      { name: 'Ordinal Street Counters', description: 'la première (1st), la deuxième (2nd), au coin de (on the corner).', example: 'Prenez la deuxième rue à gauche.' },
    ],
    characteristics: [
      '"à + le" ALWAYS contracts to "au"; "de + le" ALWAYS contracts to "du".',
      'Imperative commands omit subject pronouns ("Allez!", not "Vous allez!").',
      '"à gauche" (left) and "à droite" (right) keep "à" without changing.',
      'Preposition "entre" (between) does NOT use "de" ("entre la poste et la banque").',
    ],
    advantages: [
      'Practical survival French useful immediately when visiting Francophone neighbours like Benin or Togo.',
      'Reinforces essential article contractions (au, aux, du, des) in real contexts.',
      'Trains polite French opening and closing phrases ("Excusez-moi", "De rien!").',
    ],
    disadvantages: [
      'Writing "à le cinéma" or "à côté de le stade" breaks mandatory contraction rules.',
      'Mixing up "à gauche" (left) and "à droite" (right) sends listeners the wrong way!',
      'Confusing "la librairie" (bookshop) with "la bibliothèque" (library).',
    ],
    table: {
      title: 'Town Contractions & Direction Phrases Matrix',
      headers: ['Place (with Article)', 'Going To ("à + place")', 'Next To ("à côté de...")', 'English'],
      rows: [
        ['le marché (m.)', 'au marché', 'à côté du marché', 'market'],
        ['la poste (f.)', 'à la poste', 'à côté de la poste', 'post office'],
        ['l’hôpital (m. h)', 'à l’hôpital', 'à côté de l’hôpital', 'hospital'],
        ['les magasins (pl.)', 'aux magasins', 'à côté des magasins', 'shops'],
      ],
    },
    diagram: {
      title: 'Street Junction Navigation Map',
      ascii:
        '            [LA POSTE]  (en face de la banque)\n' +
        '  ═══════════╦═════════════════════════\n' +
        '  Tournez    ║  ◀── Vous êtes ici (Allez tout droit!)\n' +
        '  à droite ▲ ║\n' +
        '            [LA BANQUE] ── [LA PHARMACIE] (à côté de la banque)',
      description: 'Mini town map illustrating en face de, à côté de, and turning directions.',
    },
    workedExamples: [
      {
        problem: 'Supply the right contracted preposition: (a) "Je vais ____ (à + le) stade." (b) "L’école est en face ____ (de + le) marché." (c) "La gare est près ____ (de + la) banque."',
        steps: [
          '(a) "à + le" contracts strictly into "au" → "au stade".',
          '(b) "de + le" contracts strictly into "du" → "du marché".',
          '(c) "de + la" never contracts → "de la banque".',
        ],
        answer: '(a) au; (b) du; (c) de la.',
      },
      {
        problem: 'Write a 3-sentence polite response directing a tourist from the park to the hospital right across from the pharmacy.',
        steps: [
          'Start politely, direct them straight then right, and name the final landmark relation.',
        ],
        answer: '"Bonjour Monsieur! Allez tout droit jusqu’au carrefour, puis tournez à droite. L’hôpital est juste en face de la pharmacie."',
      },
    ],
    keyPoints: [
      'Always contract "à + le = au", "à + les = aux", "de + le = du", "de + les = des".',
      'Polite directions use "vous" imperatives without "vous": Allez, Tournez, Traversez.',
      '"Tout droit" = straight ahead; "à gauche" = left; "à droite" = right.',
      '"En face de" = opposite/across from; "à côté de" = next to.',
      '"La bibliothèque" is a library; "la librairie" is a bookshop!',
    ],
    topicSummary:
      'Giving directions in French combines city vocabulary, mandatory contractions (au, aux, du, des), spatial prepositions (à côté de, en face de, entre), and crisp imperative commands (Allez tout droit, Tournez à gauche/droite).',
    practiceQuestions: [
      { question: 'Choose the correct phrase for "I am going to the market":', options: ['Je vais au marché', 'Je vais à le marché', 'Je vais du marché', 'Je vais en marché'], answer: 'Je vais au marché', explanation: '"à + le" contracts obligatorily to "au".' },
      { question: 'What does "Tournez à gauche" mean?', options: ['Turn left', 'Turn right', 'Go straight ahead', 'Cross the bridge'], answer: 'Turn left', explanation: '"à gauche" means to the left; "à droite" means to the right.' },
      { question: 'Complete: "La banque est à côté ____ cinéma (m.)."', options: ['du', 'de le', 'au', 'des'], answer: 'du', explanation: '"à côté de + le" contracts to "du".' },
      { question: 'Where do you borrow books without buying them?', options: ['à la bibliothèque', 'à la librairie', 'à la boulangerie', 'à la pharmacie'], answer: 'à la bibliothèque', explanation: 'La bibliothèque = library; la librairie = bookshop.' },
      { question: 'Which command asks someone politely to go straight?', options: ['Allez tout droit', 'Aller tout droit', 'Vous allez tout droit?', 'Va tous droits'], answer: 'Allez tout droit', explanation: 'Imperative "vous" form drops the pronoun: "Allez tout droit".' },
      { question: 'What does "en face de" express?', options: ['Opposite / across from', 'Far away from', 'Inside of', 'Underneath'], answer: 'Opposite / across from', explanation: '"En face de" means facing or across the street from.' },
    ],
  },
  {
    id: 'ng-fr-t3-s4',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'Third Term',
    order: 20,
    title: 'Clothes & Shopping Prices (Combien coûte...?)',
    summary:
      'Clothing items ("les vêtements": une chemise, un pantalon, une robe, des chaussures), wearing verbs ("porter / mettre"), polite shop dialogue, and asking/stating prices with "Combien coûte / Combien coûtent...?" and Francophone currency (franc CFA / euro).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Step into a busy boutique or market stall in Cotonou or Abidjan: "Bonjour Madame, je voudrais une chemise blanche, s’il vous plaît. Combien coûte cette chemise?" Whether shopping in CFA francs or euros, combining clothing nouns, colour agreement, and the polite shopping phrases "Je voudrais..." and "Combien coûte...?" lets you bargain and buy with confidence!',
    definitions: [
      { term: 'Les Vêtements (Clothing)', meaning: 'Key wardrobe nouns: une chemise (shirt), un tee-shirt, un pantalon (trousers—singular in French!), une jupe (skirt), une robe (dress), des chaussures (f.pl. shoes), un chapeau (hat).' },
      { term: 'Combien coûte...? / Combien coûtent...?', meaning: '"How much does ... cost?" Use singular "coûte" for one item ("Combien coûte le pantalon?") and plural "coûtent" for multiple items ("Combien coûtent ces chaussures?").' },
      { term: 'Le Verbe "Mettre" (to put on / wear)', meaning: 'Useful irregular verb in shop & dressing scenes: je mets, tu mets, il/elle met, nous mettons, vous mettez, ils/elles mettent.' },
      { term: 'Formules de Politesse en Magasin', meaning: '"Je voudrais..." (I would like—politer than "Je veux"), "C’est quelle taille?" (What size?), "C’est trop cher!" (It’s too expensive!), "Ça fait..." (That comes to...).' },
      { term: 'Monnaies Francophones', meaning: 'West African Francophone neighbours use "le franc CFA" (F CFA), while France uses "l’euro (€)" and Nigeria uses "le naira (₦)".' },
    ],
    formulas: [
      { label: 'Asking Price (Singular vs Plural)', expression: 'Singular item:  Combien coûte + [le/la/ce/cette + Noun]?   →  "Il/Elle coûte 5 000 francs CFA."\nPlural items:   Combien coûtent + [les/ces + Plural Noun]? →  "Ils/Elles coûtent 10 000 francs."', notes: 'Wait: "pantalon" (trousers) is SINGULAR in French ("un pantalon noir", "Combien coûte ce pantalon?"), whereas "chaussures" (shoes) is PLURAL!' },
      { label: 'Polite Shop Request Frame', expression: '"Bonjour Monsieur/Madame, je voudrais acheter [item + colour], s’il vous plaît."', notes: 'Saying "Je veux" in a shop sounds blunt in French; "Je voudrais" (conditional) earns smiles everywhere!' },
    ],
    sections: [
      {
        heading: 'Wardrobe Gender & Singular/Plural Quirks in French',
        paragraphs: [
          'Two clothing nouns trick English speakers every time: 1) "un pantalon" (a pair of trousers) and "un jean" are SINGULAR masculine nouns in French ("Mon pantalon est bleu", NEVER "mes pantalons sont bleus" for one pair!); 2) "des lunettes" (glasses) and "des chaussures" (shoes) are FEMININE PLURAL ("des chaussures blanches", "mes nouvelles lunettes").',
          'To describe what someone is wearing, use regular "-er" verb "porter" (je porte une jupe grise) or irregular "mettre" (je mets un chapeau). Remember clothing colours ALWAYS follow the noun and agree in gender and number ("une robe jaune", "des chaussettes noires").',
        ],
      },
      {
        heading: 'Inside the Boutique: Asking Sizes, Bargaining & Paying',
        paragraphs: [
          'A complete French shopping dialogue runs in four crisp turns: Greeting ("Bonjour Madame, puis-je vous aider?"), Request ("Oui, je cherche une chemise bleue, taille moyenne"), Price Query ("Combien coûte cette chemise?"), and Payment ("Elle coûte 3 500 nairas / francs CFA." — "D’accord, je la prends. Merci!").',
          'For higher numbers in prices: 1 000 = mille (NEVER takes -s: "cinq mille francs"), 100 = cent ("deux cents" with -s when alone at the end, dropping -s if followed by another number like "deux cent cinquante"). Knowing "Combien coûte...?" vs "Combien coûtent...?" guarantees top dialogue marks!',
        ],
      },
    ],
    typesList: [
      { name: 'Tops & Dresses', description: 'une chemise, un tee-shirt, un pull, une robe, une veste.', example: 'Elle porte une robe verte.' },
      { name: 'Trousers & Skirts', description: 'un pantalon (sg.), un short (sg.), une jupe.', example: 'Combien coûte ce pantalon gris?' },
      { name: 'Footwear & Accessories', description: 'des chaussures (f.pl.), des sandales, des chaussettes, un sac.', example: 'Ces chaussures coûtent 8 000 F CFA.' },
    ],
    characteristics: [
      '"un pantalon" is grammatically singular for one pair of trousers.',
      '"des chaussures" is feminine plural ("des chaussures blanches").',
      '"coûte" matches singular subjects; "coûtent" matches plural subjects.',
      '"mille" (thousand) NEVER adds "-s" in prices ("trois mille francs").',
    ],
    advantages: [
      'Equips students for real market and shop conversations in Francophone countries.',
      'Combines numbers, colours, and polite requests ("Je voudrais") in one practical unit.',
      'Sharpens singular/plural subject-verb agreement ("coûte" vs "coûtent").',
    ],
    disadvantages: [
      'Treating "pantalon" as plural ("Combien coûtent le pantalon?") is a frequent slip.',
      'Using blunt "Je veux" instead of polite "Je voudrais" in role-play marks down tone.',
      'Misspelling masculine/feminine plural shoes ("des chaussures noirs" ✗ → "noires" ✓).',
    ],
    table: {
      title: 'French Shop Dialogue Cheat Sheet',
      headers: ['Role', 'French Sentence', 'English Meaning'],
      rows: [
        ['Vendor', 'Bonjour! Je peux vous aider?', 'Hello! Can I help you?'],
        ['Customer', 'Je voudrais une robe rouge, s’il vous plaît.', 'I would like a red dress, please.'],
        ['Customer', 'Combien coûte cette robe / coûtent ces chaussures?', 'How much does this dress / do these shoes cost?'],
        ['Vendor', 'Ça fait cinq mille francs CFA.', 'That comes to 5,000 CFA francs.'],
        ['Customer', 'C’est un peu cher! D’accord, je prends ça.', 'It’s a bit expensive! Okay, I’ll take it.'],
      ],
    },
    diagram: {
      title: 'Choosing "coûte" vs "coûtent"',
      ascii:
        '  One item (le sac, la robe, le pantalon)    ──▶  Combien COÛTE ...?  ──▶  Il/Elle coûte...\n' +
        '  Two+ items / pair (les chaussures, lunettes)──▶  Combien COÛTENT ...?──▶  Ils/Elles coûtent...',
      description: 'Subject-verb check for asking prices cleanly in French.',
    },
    workedExamples: [
      {
        problem: 'Choose "coûte" or "coûtent" and answer with a pronoun: (a) "Combien ____ ce pantalon?" (b) "Combien ____ ces sandales?"',
        steps: [
          '(a) "ce pantalon" is masculine singular → "coûte"; answer starts with "Il coûte...".',
          '(b) "ces sandales" is feminine plural → "coûtent"; answer starts with "Elles coûtent...".',
        ],
        answer: '(a) Combien coûte ce pantalon? — Il coûte...; (b) Combien coûtent ces sandales? — Elles coûtent...',
      },
      {
        problem: 'Write a short 3-line dialogue buying white shoes for 6,000 francs.',
        steps: [
          'Use "Je voudrais", ask with plural "coûtent", make "blanc" feminine plural ("blanches"), and reply with "Elles coûtent six mille francs."',
        ],
        answer: 'Client: "Bonjour Madame, je voudrais des chaussures blanches. Combien coûtent-elles?" Vendeuse: "Elles coûtent six mille francs."',
      },
    ],
    keyPoints: [
      'Use polite "Je voudrais..." in shops instead of "Je veux...".',
      '"Un pantalon" is singular; "des chaussures" is feminine plural.',
      'Ask prices with "Combien coûte...?" (sg.) or "Combien coûtent...?" (pl.).',
      'Colours follow clothing nouns and agree ("des chaussures blanches").',
      '"Mille" never adds "-s" when writing prices ("cinq mille francs").',
    ],
    topicSummary:
      'French shopping and clothing conversations unite wardrobe vocabulary (chemise, pantalon, robe, chaussures), colour agreement, polite requests (Je voudrais), and singular/plural price questions (Combien coûte / coûtent...?).',
    practiceQuestions: [
      { question: 'Which is the politest way to ask for a shirt in a boutique?', options: ['Je voudrais une chemise', 'Je veux une chemise', 'Donne-moi une chemise', 'Tu as chemise'], answer: 'Je voudrais une chemise', explanation: 'Conditional "Je voudrais" is the standard polite shop request.' },
      { question: 'Complete accurately: "Combien ____ ces chaussures?"', options: ['coûtent', 'coûte', 'coûtes', 'coûter'], answer: 'coûtent', explanation: '"ces chaussures" is plural, requiring "-ent" on coûtent.' },
      { question: 'How do you write "black trousers" in French?', options: ['un pantalon noir', 'des pantalons noirs', 'une pantalon noire', 'un noir pantalon'], answer: 'un pantalon noir', explanation: 'Pantalon is masculine singular in French.' },
      { question: 'Conjugate "mettre" for "nous":', options: ['nous mettons', 'nous metons', 'nous mettez', 'nous mettent'], answer: 'nous mettons', explanation: 'Mettre doubles the "t" in plural forms: mettons, mettez, mettent.' },
      { question: 'Fix the colour agreement: "des chaussures (blanc)".', options: ['des chaussures blanches', 'des chaussures blancs', 'des chaussures blanche', 'des blanches chaussures'], answer: 'des chaussures blanches', explanation: 'Chaussures is feminine plural, so blanc → blanches after the noun.' },
      { question: 'What does "C’est trop cher!" mean?', options: ['It is too expensive!', 'It is very cheap!', 'It is the wrong colour!', 'Where is the till?'], answer: 'It is too expensive!', explanation: '"cher" means expensive when negotiating prices.' },
    ],
  },
  {
    id: 'ng-fr-t3-s5',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'Third Term',
    order: 21,
    title: 'Near Future (Aller + Infinitive: Je vais partir)',
    summary:
      'Expressing upcoming plans easily using "le futur proche" (present tense of "aller" + infinitive verb), handling negation around "aller", and choosing future time markers ("demain, bientôt, la semaine prochaine").',
    readMinutes: 16,
    notes: [],
    introduction:
      'Want to talk about tomorrow, this weekend, or your next holiday in French without learning dozens of tricky new verb endings? Good news: French gives you a powerhouse shortcut called "le futur proche" (the near future)! Simply take the present tense of ALLER (je vais, tu vas, il va, nous allons, vous allez, ils vont) + ANY unconjugated infinitive verb—just like English "I am going to travel" ("Je vais voyager")!',
    definitions: [
      { term: 'Le Futur Proche (Near Future)', meaning: 'Verb structure expressing upcoming plans or things about to happen soon: Subject + Present Tense of ALLER + Infinitive.' },
      { term: 'Conjugaison de "Aller" (Auxiliary)', meaning: 'The helping verb conjugated in present tense: je vais, tu vas, il/elle/on va, nous allons, vous allez, ils/elles vont.' },
      { term: 'L’Infinitif (Unconjugated Base Verb)', meaning: 'The dictionary form ending in -er, -ir, or -re ("visiter, finir, prendre, partir")—NEVER conjugate this second verb!' },
      { term: 'Futur Proche Négatif', meaning: 'Place "ne...pas" strictly around the conjugated verb ALLER (before the infinitive): "Je NE vais PAS sortir demain."' },
      { term: 'Indicateurs de Temps Futurs', meaning: 'Time clues calling for future tense: demain (tomorrow), ce soir (tonight), bientôt (soon), le week-end prochain (next weekend), l’année prochaine.' },
    ],
    formulas: [
      { label: 'Affirmative Futur Proche', expression: 'Subject + [vais / vas / va / allons / allez / vont] + Infinitive\nEx: Demain, nous ALLONS VISITER Abuja.  |  Ce soir, je VAIS ÉTUDIER.', notes: 'Notice ONLY "aller" changes for the subject; "visiter" and "étudier" stay locked in infinitive!' },
      { label: 'Negative & Reflexive Futur Proche', expression: 'Negative:  Subject + NE + [aller] + PAS + Infinitive   →  "Il NE va PAS jouer."\nReflexive: Subject + [aller] + [me/te/se/nous/vous/se] + Infinitive  →  "Je vais ME reposer."', notes: 'Wait: with reflexive verbs in near future, the pronoun matches the subject ("Je vais ME lever", NOT "se lever"!).' },
    ],
    sections: [
      {
        heading: 'Building Any Future Plan in Two Quick Steps',
        paragraphs: [
          'Step 1: Conjugate ALLER to match your subject ("je vais, tu vas, il/elle/on va, nous allons, vous allez, ils/elles vont"). Step 2: Drop your main action right after it in the infinitive (-er, -ir, -re): "Demain, je vais acheter un livre", "Dimanche, mes parents vont aller à l’église", "Tu vas réussir à ton examen!"',
          'Even better—yes, you CAN use "aller" twice! "Demain, je vais aller à Lagos" literally means "Tomorrow, I am going to go to Lagos" and is 100% natural, everyday French.',
        ],
      },
      {
        heading: 'Negation and Reflexive Pronouns in Le Futur Proche',
        paragraphs: [
          'Whenever a sentence has TWO verbs (helping verb + infinitive), "ne...pas" ALWAYS hugs ONLY the first conjugated verb ("aller"): "Nous n’allons pas regarder la télé ce soir." Never wrap "ne...pas" around both verbs ("Nous ne allons regarder pas" ✗)!',
          'Similarly, when putting a reflexive verb into the near future ("se coucher, s’amuser"), remember to adapt the reflexive pronoun right before the infinitive: "Ce soir, je vais me coucher tôt", "Demain, nous allons nous lever à cinq heures", "Ils ne vont pas se promener sous la pluie."',
        ],
      },
    ],
    typesList: [
      { name: 'Affirmative Plans', description: 'Subject + aller + infinitive.', example: 'Le mois prochain, je vais voyager à Enugu.' },
      { name: 'Negative Plans', description: 'Subject + ne + aller + pas + infinitive.', example: 'Elle ne va pas manger de gâteau.' },
      { name: 'Reflexive Near Future', description: 'Subject + aller + matching reflexive pronoun + infinitive.', example: 'Vous allez vous amuser à la fête!' },
    ],
    characteristics: [
      'Uses only the present tense of ALLER plus any dictionary infinitive.',
      'Translates cleanly to "am/is/are going to + verb" in English.',
      '"ne...pas" wraps strictly around the conjugated form of ALLER.',
      'Time words like "demain" and "bientôt" signal futur proche cleanly.',
    ],
    advantages: [
      'Lets beginners express future intentions with ANY verb—even irregular ones like "faire, prendre, venir"!',
      'Dramatically raises essay variety ("Introduction + present routine + futur proche plans").',
      'Prevents conjugation errors because the second verb stays untouched in infinitive.',
    ],
    disadvantages: [
      'Conjugating BOTH verbs ("Je vais pars" ✗) is the #1 mistake to avoid.',
      'Leaving "se" unchanged with "je/nous" ("Je vais se lever" ✗ → "me lever" ✓).',
      'Using "être" instead of "aller" by literal English translation ("Je suis aller visiter" ✗!).',
    ],
    table: {
      title: 'Aller + Infinitive Conjugation & Examples',
      headers: ['Subject', 'Present of Aller', 'Full Futur Proche Example', 'English'],
      rows: [
        ['je', 'vais', 'Je vais réviser mes leçons.', 'I am going to revise my lessons.'],
        ['tu', 'vas', 'Tu vas prendre le bus.', 'You are going to take the bus.'],
        ['il / elle / on', 'va', 'Il va pleuvoir ce soir.', 'It is going to rain tonight.'],
        ['nous', 'allons', 'Nous allons jouer au foot.', 'We are going to play football.'],
        ['vous', 'allez', 'Vous allez visiter le musée.', 'You are going to visit the museum.'],
        ['ils / elles', 'vont', 'Elles vont préparer du riz.', 'They are going to cook rice.'],
      ],
    },
    diagram: {
      title: 'Two-Verb Lock Box (Futur Proche)',
      ascii:
        '  [Subject]  ──▶  (NE) + [ALLER conjugated] + (PAS)  ──▶  [INFINITIVE -er/-ir/-re]\n' +
        '     Nous               n’allons              pas               partir demain.',
      description: 'Structural slot rule keeping the second verb locked in the infinitive.',
    },
    workedExamples: [
      {
        problem: 'Rewrite each present sentence in the near future (futur proche): (a) "J’écoute la radio." (b) "Ils ne finissent pas le devoir."',
        steps: [
          '(a) Replace "écoute" with "vais" + infinitive "écouter" → "Je vais écouter la radio."',
          '(b) Wrap "ne...pas" around "vont" + infinitive "finir" → "Ils ne vont pas finir le devoir."',
        ],
        answer: '(a) Je vais écouter la radio. (b) Ils ne vont pas finir le devoir.',
      },
      {
        problem: 'Fix the error in BOTH sentences: (a) "Je suis vais dormir." (b) "Nous allons nous levons tôt demain."',
        steps: [
          '(a) Drop "suis" (French uses "aller" directly, never "être + aller") → "Je vais dormir."',
          '(b) Keep the second verb in infinitive ("lever", not "levons") → "Nous allons nous lever tôt demain."',
        ],
        answer: '(a) Je vais dormir. (b) Nous allons nous lever tôt demain.',
      },
    ],
    keyPoints: [
      'Near future = Present of ALLER + Infinitive ("Je vais partir").',
      'NEVER conjugate the second verb—keep it ending in -er, -ir, or -re.',
      'Wrap "ne...pas" around ONLY "aller" ("Je ne vais pas sortir").',
      'Change reflexive pronoun to match the subject before the infinitive ("Je vais me coucher").',
      'Pair with future markers: demain, bientôt, ce soir, la semaine prochaine.',
    ],
    topicSummary:
      'Le futur proche expresses upcoming intentions effortlessly using present-tense forms of aller (vais, vas, va, allons, allez, vont) plus an unchanged infinitive, with negation placed around aller.',
    practiceQuestions: [
      { question: 'Choose the right futur proche for "We are going to eat":', options: ['Nous allons manger', 'Nous sommes manger', 'Nous allons mangeons', 'Nous vont manger'], answer: 'Nous allons manger', explanation: 'Conjugate aller (allons) + infinitive (manger).' },
      { question: 'Which sentence is grammatically correct?', options: ['Elle va prendre le train', 'Elle va prend le train', 'Elle est va prendre le train', 'Elle vont prendre le train'], answer: 'Elle va prendre le train', explanation: 'Second verb stays in infinitive ("prendre").' },
      { question: 'Make "Tu vas dormir" negative:', options: ['Tu ne vas pas dormir', 'Tu vas ne dormir pas', 'Tu ne vas dormir pas', 'Tu pas vas dormir'], answer: 'Tu ne vas pas dormir', explanation: '"ne...pas" encloses conjugated "vas".' },
      { question: 'Translate "I am going to get up at 6 a.m.":', options: ['Je vais me lever à 6h', 'Je vais se lever à 6h', 'Je vais me lève à 6h', 'Je me vais lever à 6h'], answer: 'Je vais me lever à 6h', explanation: 'Reflexive pronoun matches "je" ("me") right before infinitive "lever".' },
      { question: 'Which time marker fits le futur proche?', options: ['demain matin', 'hier soir', 'l’année dernière', 'avant-hier'], answer: 'demain matin', explanation: '"demain matin" (tomorrow morning) refers to the future; the others are past.' },
      { question: 'Complete: "Les élèves ____ réussir à l’examen!"', options: ['vont', 'va', 'allons', 'allez'], answer: 'vont', explanation: '"Les élèves" = "ils" → "vont".' },
    ],
  },
  {
    id: 'ng-fr-t3-s6',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'Third Term',
    order: 22,
    title: 'Simple French Paragraph Reading',
    summary:
      'Active reading comprehension strategies for short French passages: spotting cognates ("mots transparents"), scanning WHO/WHERE/WHEN/WHAT questions ("Qui, Où, Quand, Que"), dodging false friends ("faux amis"), and answering in complete French sentences.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Opening a French reading passage during an exam does NOT mean panicking over every unfamiliar word! In fact, over 30% of French vocabulary shares clear roots with English ("famille, marché, hôpital, professeur, musique, vacances")! Learning how to decode cognates, spot question words, and pull exact evidence lets you understand whole French paragraphs smoothly.',
    definitions: [
      { term: 'Mots Transparents (True Cognates)', meaning: 'French words whose spelling and meaning closely match English: "l’animal, le docteur, la télévision, important, différent, visiter, célébrer".' },
      { term: 'Faux Amis (False Friends)', meaning: 'Tricky look-alikes with DIFFERENT meanings: "actuellement" (currently, NOT actually!), "librairie" (bookshop, NOT library!), "crayon" (pencil, NOT crayon!), "rester" (to stay, NOT to rest!).' },
      { term: 'Mots Interrogatifs Clés (Question Words)', meaning: 'Words that pinpoint exact answers in text: Qui? (Who), Où? (Where), Quand? (When), Pourquoi? (Why), Comment? (How), Combien? (How many/much).' },
      { term: 'Lecture Globale vs Lecture Détaillée', meaning: 'Two-pass reading: Pass 1 skims for general topic & setting; Pass 2 scans specific names, numbers, verbs, and reasons for each question.' },
      { term: 'Réponse Complète (Full-Sentence Answering)', meaning: 'Turning a question stem into a neat full-sentence French answer rather than dropping one stray word ("Elle habite à Kano", not just "Kano").' },
    ],
    formulas: [
      { label: 'Two-Pass French Reading Method', expression: 'Pass 1 (Skim): Underline names, places (en/à...), times (à 7h, samedi), & cognates.\nPass 2 (Match): Match Question Word (Qui/Où/Quand/Pourquoi) to passage proof!', notes: 'Wait: Always watch "ne...pas" or "jamais" inside sentences so a True/False trick never catches you!' },
      { label: 'Answering "Pourquoi?" Safely', expression: 'Question: "Pourquoi Amina va-t-elle au marché?"\nAnswer:   "Elle va au marché PARCE QU’ELLE veut acheter des fruits."', notes: 'Wait: "Pour quoi" asks WHY → answer with "PARCE QUE..." (because) or "POUR + infinitive" (in order to)!' },
    ],
    sections: [
      {
        heading: 'Using Cognates Smartly Without Falling for Faux Amis',
        paragraphs: [
          'English and French share thousands of friendly cousins ("mots transparents"). Words ending in "-tion" (information, nation, station), "-ique" (musique, fantastique), and "-able" (table, confortable) almost always mean the same thing! Even unfamiliar verbs often reveal themselves from roots ("commencer" = start, "préférer" = prefer).',
          'However, watch out for FIVE famous exam "faux amis" (false friends): "journée" = day (NOT journey = voyage); "rester" = to stay (NOT rest = se reposer); "attendre" = to wait for (NOT attend = assister à); "librairie" = bookshop (NOT library = bibliothèque); "actuellement" = currently/at the moment (NOT actually = en fait). Spotting those saves easy marks!',
        ],
      },
      {
        heading: 'Sample Guided Passage & Evidence-Finding Technique',
        paragraphs: [
          'Read this model text carefully: "Samedi matin, Tunde et sa sœur Sade se lèvent à sept heures. D’abord, ils prennent leur petit déjeuner avec leurs parents. À neuf heures, ils vont au grand marché de Dugbe à Ibadan en autobus parce qu’ils veulent acheter des cahiers, des stylos bleus et deux chemises blanches pour la rentrée scolaire. À midi, il fait très chaud, alors ils rentrent vite à la maison."',
          'Notice how every exam question maps straight to a clue word: "Quand?" → "Samedi matin / à sept heures"; "Comment vont-ils au marché?" → "en autobus" (by bus); "Pourquoi?" → "parce qu’ils veulent acheter des cahiers...". Lifting the exact phrase cleanly into a complete sentence ("Ils vont au marché en autobus") guarantees full credit.',
        ],
      },
    ],
    typesList: [
      { name: 'Identity & Place Clues', description: 'Qui (who) & Où (where) locate people and towns.', example: 'À Ibadan, au marché de Dugbe.' },
      { name: 'Time & Method Clues', description: 'Quand (when) & Comment (how) locate times and transport.', example: 'Samedi matin, en autobus.' },
      { name: 'Reason Clues', description: 'Pourquoi (why) looks directly for "parce que" or "pour".', example: 'Parce qu’ils veulent acheter des cahiers.' },
    ],
    characteristics: [
      'True cognates often unlock 30–40% of a passage immediately.',
      'Negatives ("ne...pas, ne...jamais") reverse True/False statements in exams.',
      '"Parce que" (because) almost always signals the answer to "Pourquoi?".',
      'Replying with subject + verb + proof beats one-word fragments.',
    ],
    advantages: [
      'Reduces reading anxiety even when unfamiliar words appear.',
      'Transfers French grammar and vocabulary into meaningful real-world stories.',
      'Builds systematic True/False and short-answer accuracy for BECE and WAEC.',
    ],
    disadvantages: [
      'Guessing blindly from false friends ("attendre" ≠ attend) leads to wrong translations.',
      'Missing "ne...pas" flips a sentence’s meaning completely upside down.',
      'Copying huge irrelevant paragraphs instead of the exact answering line.',
    ],
    table: {
      title: 'Top 5 Exam "Faux Amis" (False Friends) to Watch',
      headers: ['French Word', 'Looks Like...', 'True Meaning in French', 'Real French Equivalent of Look-alike'],
      rows: [
        ['rester', 'to rest', 'to stay / remain', 'se reposer (to rest)'],
        ['attendre', 'to attend', 'to wait for', 'assister à (to attend)'],
        ['la librairie', 'library', 'bookshop', 'la bibliothèque (library)'],
        ['actuellement', 'actually', 'currently / now', 'en fait (actually)'],
        ['le crayon', 'crayon', 'pencil', 'le pastel / crayon de cire'],
      ],
    },
    diagram: {
      title: 'Question-Word → Proof Scanner',
      ascii:
        '  QUI?  ──▶ Names / pronouns (Tunde, sa sœur)     OU?     ──▶ Places (à Ibadan, au marché)\n' +
        '  QUAND?──▶ Day / time (Samedi, à 9h)             POURQUOI?──▶ "parce que..." / "pour..."\n' +
        '  COMMENT?──▶ Manner / transport (en autobus, vite)',
      description: 'Quick mental lookup linking interrogative words to exact textual evidence.',
    },
    workedExamples: [
      {
        problem: 'Using the Dugbe Market passage above, answer in complete French sentences: (a) "À quelle heure Tunde et Sade se lèvent-ils?" (b) "Pourquoi rentrent-ils à midi?"',
        steps: [
          '(a) Scan for "se lèvent" → "...à sept heures" → build full sentence: "Ils se lèvent à sept heures."',
          '(b) Scan for "midi" and reason "alors..." → "À midi, il fait très chaud, alors ils rentrent..." → "Ils rentrent à midi parce qu’il fait très chaud."',
        ],
        answer: '(a) Ils se lèvent à sept heures. (b) Ils rentrent à midi parce qu’il fait très chaud.',
      },
      {
        problem: 'Translate accurately without falling into false friends: "Je reste à la bibliothèque pour attendre mon ami."',
        steps: [
          '"Je reste" = I am staying (NOT resting); "à la bibliothèque" = at the library (NOT bookshop); "pour attendre" = to wait for (NOT attend).',
        ],
        answer: '"I am staying at the library to wait for my friend."',
      },
    ],
    keyPoints: [
      'Skim first for names, places, times, and transparent cognates.',
      'Watch false friends: rester (stay), attendre (wait), librairie (bookshop), actuellement (now).',
      'Always spot negatives (ne...pas, ne...jamais) before marking True/False.',
      'Match Qui/Où/Quand/Comment/Pourquoi directly to text evidence.',
      'Write full-sentence French answers with proper pronouns and verb forms.',
    ],
    topicSummary:
      'Effective French paragraph reading combines two-pass scanning, true cognates, vigilance against false friends (rester, attendre, librairie), and full-sentence answers anchored to Qui/Où/Quand/Comment/Pourquoi clues.',
    practiceQuestions: [
      { question: 'What does "Pourquoi" ask for in comprehension?', options: ['A reason (answered with parce que)', 'A time of day', 'A person’s name', 'A price'], answer: 'A reason (answered with parce que)', explanation: '"Pourquoi" means why.' },
      { question: 'Which word is a FALSE FRIEND ("faux ami") meaning "to wait for"?', options: ['attendre', 'visiter', 'préférer', 'commencer'], answer: 'attendre', explanation: 'Attendre = wait for; assister à = attend.' },
      { question: 'Translate: "Aujourd’hui, il ne reste pas à la maison."', options: ['Today, he is not staying at home.', 'Today, he is resting at home.', 'Tomorrow, he stays at the library.', 'Today, he hates his house.'], answer: 'Today, he is not staying at home.', explanation: 'Rester = stay; ne...pas negates the action.' },
      { question: 'Question: "Comment vont-ils à l’école?" Which answer fits?', options: ['Ils y vont en voiture.', 'Ils y vont à sept heures.', 'Ils s’appellent Paul et Luc.', 'Parce qu’ils aiment lire.'], answer: 'Ils y vont en voiture.', explanation: '"Comment?" asks how/by what means of transport.' },
      { question: 'What does "actuellement" mean in a French article?', options: ['currently / right now', 'in actual fact', 'actually never', 'actively'], answer: 'currently / right now', explanation: '"actuellement" means at present/currently.' },
      { question: 'Which suffix almost always signals a transparent cognate with English?', options: ['-tion (information / nation)', '-eaux (bateaux)', '-eux (heureux)', '-oir (devoir)'], answer: '-tion (information / nation)', explanation: 'French "-tion" nouns are almost always identical in spelling and meaning to English.' },
    ],
  },
  {
    id: 'ng-fr-t3-s7',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'Third Term',
    order: 23,
    title: 'Writing a Short Friendly Note',
    summary:
      'French informal letter and friendly note layout ("Cher / Chère...", date format without capitals, opening greetings, body linking present + futur proche plans, warm closing "Amitiés / Grosses bises", and signature).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Imagine your pen-pal in Dakar or Cotonou just wrote to ask about your life in Nigeria and your weekend plans! Writing a crisp, natural friendly note ("une lettre amicale / un petit mot") in French follows a clear, warm 5-part blueprint: Place + Date, Greeting ("Cher Musa / Chère Amina"), Opening Question, Main News, and Friendly Sign-off.',
    definitions: [
      { term: 'Lieu et Date (Place & Date)', meaning: 'Written top right with city + "le + number + month + year" (lowercase month!): e.g. "Enugu, le 12 mai 2026".' },
      { term: 'Formule d’Appel (Salutation)', meaning: '"Cher + [masc. name]," or "Chère + [fem. name]," (or informal "Salut [Name],") followed by a comma!' },
      { term: 'Corps de la Lettre (Letter Body)', meaning: 'Three tidy mini-paragraphs: 1) Ask how they are ("Comment vas-tu?"); 2) Share current life/weather/school; 3) Share upcoming plans using futur proche ("Samedi, je vais...").' },
      { term: 'Formule Finale (Friendly Closing)', meaning: 'Warm endings for friends/family: "Amitiés," (Best regards), "À bientôt!" (See you soon), "Écris-moi vite!" (Write soon), "Ton ami(e), ...".' },
      { term: 'Tutoiement Cohérent (Consistent "Tu")', meaning: 'Golden rule for friendly letters: address ONE friend strictly with "tu / ton / ta / tes" from start to finish (never mixing in "vous")!' },
    ],
    formulas: [
      { label: '5-Part French Friendly Note Template', expression: '[City], le [day] [month] [year]    ← Top Right\nCher/Chère [Name],                   ← Salutation\nComment vas-tu? Moi, ça va bien. ... ← 3–5 clear sentences (present + futur proche)\nÉcris-moi vite! Amitiés,             ← Friendly Closing\n[Your First Name]                    ← Signature', notes: 'Watch "Cher" vs "Chère": Cher Paul (masc.), Chère Zainab (fem.)! Notice comma after greeting, NOT colon.' },
      { label: 'Date Rule Reminder', expression: 'Lagos, le 14 juin 2026   (NO "14th", NO capital on "juin"!)\nException for 1st day ONLY: "le 1er (premier) mai"', notes: 'Only the 1st of the month uses ordinal "1er"; all other days 2–31 use plain numbers!' },
    ],
    sections: [
      {
        heading: 'Getting the Layout, Date, and Salutation Perfect',
        paragraphs: [
          'Examiners check presentation marks before even reading paragraph two! Put your Nigerian city and date cleanly at top right: "Abuja, le 5 juillet 2026" (remember: lowercase month, no "-th", only "1er" for the 1st). Drop down a line on the left for your salutation: "Cher Pierre," for a boy, "Chère Sophie," for a girl, or "Chers amis," for multiple friends.',
          'Open warmly with one natural sentence: "Merci pour ta dernière lettre! Comment vas-tu? Ici à Abuja, toute la famille va bien." Note that you use "tu / ta / ton" consistently for one friend—never jump awkwardly to "vous" mid-letter!',
        ],
      },
      {
        heading: 'Model Friendly Note (Approx. 70 Words)',
        paragraphs: [
          'Study this grade-A model carefully: "Kano, le 18 juillet 2026 / Cher Moussa, / Comment vas-tu? Moi, je vais très bien. En ce moment à Kano, il fait chaud et il y a beaucoup de soleil. Tous les matins, je me réveille à six heures pour aller au lycée. Mon cours préféré, c’est le français! / Samedi prochain, je vais visiter le grand marché avec ma sœur et nous allons manger du riz jollof. / Écris-moi vite pour me donner de tes nouvelles! / Ton ami, / Ibrahim."',
          'Notice why this short note scores full marks: clear date format, matching "Cher Moussa", smooth weather + daily-routine present tense ("je me réveille"), near future plan ("je vais visiter"), warm invitation ("Écris-moi vite"), and zero tense confusion.',
        ],
      },
    ],
    typesList: [
      { name: 'Salutations', description: 'Cher + male name; Chère + female name; Salut + friend.', example: 'Chère Fatima,' },
      { name: 'Opening & Body Bridges', description: 'Comment vas-tu? Merci pour ton message. En ce moment...', example: 'Ici, il fait beau et j’étudie dur.' },
      { name: 'Friendly Sign-Offs', description: 'Amitiés, À bientôt, Ton ami / Ta sœur, Écris-moi vite.', example: 'À bientôt! Ton amie, Ngozi.' },
    ],
    characteristics: [
      'Month names NEVER take capital letters in French dates ("le 3 avril").',
      'Greeting matches the recipient’s gender ("Cher Tunde" vs "Chère Ada").',
      'Maintains consistent "tu / te / ton / ta / tes" tone throughout.',
      'Combines present routine/weather with futur proche upcoming plans.',
    ],
    advantages: [
      'Easy 5-part frame earns quick layout marks on WAEC/BECE writing papers.',
      'Recycles every term’s grammar—greetings, weather, routine, and futur proche—in one real task.',
      'Clear 60–80 word target keeps errors minimal and flow natural.',
    ],
    disadvantages: [
      'Writing "Cher Amina" (male adjective for female friend) or "Chère Tunde" loses gender marks.',
      'Translating "Yours sincerely" literally ("Votre sincèrement" ✗) sounds robotic to friends.',
      'Capitalizing months ("Mai / Juin") or mixing "tu" and "vous" for the same friend.',
    ],
    table: {
      title: 'Friendly Note vs Formal Letter Quick Contrast',
      headers: ['Feature', 'Friendly Note (Lettre Amicale)', 'Formal Letter (Avoid for Friends!)'],
      rows: [
        ['Pronoun used', 'tu / te / ton / ta / tes', 'vous / votre / vos'],
        ['Salutation', 'Cher Paul, / Chère Ada, / Salut!', 'Monsieur, / Madame la Directrice,'],
        ['Opening', 'Comment vas-tu? Ça va?', 'J’ai l’honneur de vous écrire...'],
        ['Closing', 'Amitiés, / À bientôt! / Ton ami(e),', 'Veuillez agréer mes salutations distinguées.'],
      ],
    },
    diagram: {
      title: 'Blueprint of a Clean French Postcard / Note',
      ascii:
        '  ┌──────────────────────────────────────────┐\n' +
        '  │                      Lagos, le 9 juin    │  ← City + Date (lowercase month)\n' +
        '  │ Chère Chidinma,                          │  ← Gender-matched Greeting\n' +
        '  │ Comment vas-tu? Ici il pleut aujourd’hui.│  ← Opening + Present News\n' +
        '  │ Demain, je vais visiter le musée!        │  ← Futur Proche Plan\n' +
        '  │ Écris-moi vite! Amitiés,  Tolu           │  ← Closing + Name\n' +
        '  └──────────────────────────────────────────┘',
      description: 'Visual page layout ensuring every format mark is secured cleanly.',
    },
    workedExamples: [
      {
        problem: 'Spot and fix the FOUR mistakes in: "ibadan, Le 20th Mai 2026 / Cher Ngozi, / Comment allez-vous? Je vais visiter vous demain."',
        steps: [
          '1) Capitalize city "Ibadan", lowercase "le" and "mai", drop "-th" → "Ibadan, le 20 mai 2026".',
          '2) Ngozi is female → "Chère Ngozi,".',
          '3) Address one friend with "tu", not "vous" → "Comment vas-tu?".',
          '4) Pronoun "te" goes BEFORE the infinitive → "Je vais te visiter demain" (or "te rendre visite").',
        ],
        answer: '"Ibadan, le 20 mai 2026 / Chère Ngozi, / Comment vas-tu? Je vais te rendre visite demain."',
      },
      {
        problem: 'Write an opening + closing pair for a boy writing to his French friend Claire.',
        steps: [
          'Greeting uses feminine "Chère Claire,"; closing uses masculine "Ton ami," since the writer is a boy.',
        ],
        answer: 'Opening: "Chère Claire, / Comment vas-tu?" | Closing: "À bientôt! Ton ami, Emeka."',
      },
    ],
    keyPoints: [
      'Date format: "[City], le [number] [lowercase month] [year]" ("le 1er" for 1st).',
      'Greeting: "Cher [male]," or "Chère [female],".',
      'Stay 100% consistent with "tu / te / ton / ta / tes" in friendly letters.',
      'Combine present life/weather with futur proche ("je vais...") plans.',
      'End warmly with "Amitiés,", "À bientôt!", or "Ton ami(e), [Name]".',
    ],
    topicSummary:
      'A good short French friendly note combines clean date formatting, gender-matched salutation (Cher/Chère), consistent "tu" tone, present + futur proche sentences, and warm sign-offs like Amitiés or À bientôt.',
    practiceQuestions: [
      { question: 'How do you write "Abuja, July 14, 2026" in correct French letter format?', options: ['Abuja, le 14 juillet 2026', 'Abuja, 14th Juillet 2026', 'Abuja, Juillet le 14, 2026', 'Abuja, le 14e juillet 2026'], answer: 'Abuja, le 14 juillet 2026', explanation: 'Use "le + plain number + lowercase month + year".' },
      { question: 'Choose the right greeting for your friend Fatima:', options: ['Chère Fatima,', 'Cher Fatima,', 'Chers Fatima,', 'Chères Fatima,'], answer: 'Chère Fatima,', explanation: 'Feminine singular takes "Chère".' },
      { question: 'Which closing fits a friendly note best?', options: ['Amitiés, / À bientôt!', 'Veuillez agréer Monsieur...', 'Votre fidèlement,', 'Cher ami au revoir'], answer: 'Amitiés, / À bientôt!', explanation: '"Amitiés" and "À bientôt" are warm informal endings.' },
      { question: 'If a girl signs off to her friend, what should she write?', options: ['Ton amie,', 'Ton ami,', 'Votre amie,', 'Mon amie,'], answer: 'Ton amie,', explanation: '"Ton amie" (masc. "ton" before vowel + fem. "-e" on amie!).' },
      { question: 'Fix the date "le 1 Mai":', options: ['le 1er mai', 'le 1 Mai', '1er du mai', 'le un mai'], answer: 'le 1er mai', explanation: 'The 1st day uses ordinal "1er" and lowercase "mai".' },
      { question: 'What does "Écris-moi vite!" mean?', options: ['Write to me soon!', 'Look at me quickly!', 'Call me tomorrow!', 'Listen carefully!'], answer: 'Write to me soon!', explanation: 'Écrire = to write; "Écris-moi vite!" = Write back to me soon!' },
    ],
  },
  {
    id: 'ng-fr-t3-s8',
    levelId: 'sss',
    subjectId: 'ng-french',
    term: 'Third Term',
    order: 24,
    title: 'Third Term French Oral & Written Prep',
    summary:
      'Comprehensive year-end consolidation across all 24 French topics: oral self-introduction & weather/routine role-play, rapid grammar checklist (articles, gender, -er/-ir/-re, être/avoir/aller, near future, contractions), and WAEC/BECE exam-day strategy.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Congratulations—you have built your complete French toolkit from "Bonjour!" to reading full paragraphs and writing friendly letters! This capstone revision pulls together every high-yield skill tested in oral interviews and written papers: crisp pronunciation, unshakeable verb accuracy (être, avoir, aller, faire, regular -er/-ir/-re, reflexives, futur proche), clean article/colour agreement, and smart reading and letter-writing checklists.',
    definitions: [
      { term: 'Épreuve Orale (Oral Exam)', meaning: 'Spoken assessment covering reading aloud (liaisons & silent final consonants!), answering personal questions (name, age, family, daily routine), and shopping/directions role-play.' },
      { term: 'Les 4 Verbes Piliers', meaning: 'The four irregular verbs tested in almost every question: ÊTRE (to be), AVOIR (to have), ALLER (to go), FAIRE (to do/make/weather).' },
      { term: 'Accord Total (Full Agreement Check)', meaning: 'Final proofreading sweep verifying that every noun’s article (un/une, le/la/les), possessive (mon/ma/mes), and colour (blanc/blanche/s) matches gender & number.' },
      { term: 'La Négation Exacte', meaning: 'Wrapping "ne / n’ ... pas" tightly around the ONLY conjugated verb in the sentence ("Je n’ai pas de stylo", "Nous n’allons pas sortir").' },
      { term: 'Liaison & Lettres Muettes', meaning: 'Pronouncing smooth links across vowels ("les‿amis", "vous‿avez", "deux‿heures") while keeping silent final -s/-t/-x/-ent quiet!' },
    ],
    formulas: [
      { label: '60-Second Oral Self-Introduction Blueprint', expression: '"Bonjour Monsieur/Madame! Je m’appelle [Name] et j’ai [age] ans. J’habite à [city] avec ma famille. Mon père est [job] et ma mère est [job]. Le matin, je me lève à six heures et je vais à l’école. J’aime le français parce que c’est intéressant. Ce week-end, je vais étudier et jouer au foot. Merci!"', notes: 'Wait: Memorize your personal version smoothly—those 7 sentences cover Term 1, 2, AND 3 grammar cleanly!' },
      { label: 'Final 5-Point Written Proofread Sweep', expression: '1. Subject-Verb Match? (nous -ons, vous -ez, ils -ent)\n2. Negative "pas de"? ("Je n’ai pas DE frère", NEVER "un frère"!)\n3. Contractions? ("au / aux / du / des", NEVER "à le / de le"!)\n4. Colour Position & Agreement? (AFTER noun; marron/orange unchanged!)\n5. Date/Greeting Format? (lowercase month; Cher/Chère)', notes: 'Catching even 3 slips with this 2-minute sweep can jump your grade an entire band!' },
    ],
    sections: [
      {
        heading: 'Oral Exam Mastery: Pronunciation, Liaisons & Role-Play',
        paragraphs: [
          'In French oral exams, two golden habits separate top speakers immediately: 1) Silence final -s, -t, -d, -p, -x, and verb "-ent" ("ils parlent" sounds just like "il parle", NEVER "parl-ent"!); 2) Glide smoothly on mandatory liaisons ("un‿ami", "nous‿allons", "les‿enfants" with soft /z/ sound, "six‿heures").',
          'For role-plays, stay calm and courteous using "Bonjour Monsieur/Madame", "Excusez-moi", "Je voudrais...", "Combien coûte...?", and "Merci beaucoup, au revoir!" Even if you miss one noun, keep flowing in short accurate French sentences rather than switching to English.',
        ],
      },
      {
        heading: 'Written Paper Mastery: Grammar Traps & Time Allocation',
        paragraphs: [
          'Watch the five all-time exam favourites: 1) Age & feelings use AVOIR ("J’ai quinze ans", "J’ai faim", "Il fait chaud"); 2) After a negative verb ("ne...pas"), un/une/des/du/de la turn into plain DE ("Je n’ai pas de sœur", "Il n’y a pas de pain"); 3) Professions omit articles after être ("Elle est médecin", NOT "une médecin"); 4) Futur proche keeps the second verb in infinitive ("Nous allons visiter"); 5) Faux amis in comprehension ("rester" = stay, "attendre" = wait, "librairie" = bookshop).',
          'Budget exam time wisely: spend 30% on objective grammar/vocabulary MCQs, 35% on careful two-pass comprehension reading, and 35% on writing & checking your friendly note or guided paragraph using the 5-point sweep.',
        ],
      },
    ],
    typesList: [
      { name: 'Four Core Irregulars', description: 'être, avoir, aller, faire — master all 6 persons.', example: 'Nous sommes prêts; ils vont réussir.' },
      { name: 'Negation + Article Shift', description: 'un/une/des/du/de la → de / d’ after ne...pas (except with être!).', example: 'J’ai un sac → Je n’ai pas de sac.' },
      { name: 'Three-Tense Expressiveness', description: 'Present routine + reflexives + futur proche plans.', example: 'Je me repose aujourd’hui; demain je vais voyager.' },
    ],
    characteristics: [
      'Silent verb "-ent" ("elles chantent") is never pronounced out loud.',
      '"de / d’" replaces un/une/des/du after negative verbs (except être).',
      'Mandatory contractions: au, aux, du, des.',
      'Polite French frames every oral and written task ("Bonjour, merci, au revoir").',
    ],
    advantages: [
      'Unifies all 24 chapters into one crisp exam-day checklist.',
      'Eliminates common careless errors via the 5-point proofread sweep.',
      'Gives ready-to-speak oral templates for self-introduction and shop/direction role-play.',
    ],
    disadvantages: [
      'Pronouncing "-ent" at the end of plural verbs immediately signals weak oral prep.',
      'Forgetting the "pas de" rule after avoir ("Je n’ai pas un stylo" ✗).',
      'Skipping the final 2-minute check on dates, accents, and agreements.',
    ],
    table: {
      title: 'The Big Four Irregular Verbs — Final Exam Quick Grid',
      headers: ['Subject', 'Être (be)', 'Avoir (have)', 'Aller (go)', 'Faire (do/make)'],
      rows: [
        ['je', 'suis', 'ai (j’ai)', 'vais', 'fais'],
        ['tu', 'es', 'as', 'vas', 'fais'],
        ['il / elle / on', 'est', 'a', 'va', 'fait'],
        ['nous', 'sommes', 'avons', 'allons', 'faisons'],
        ['vous', 'êtes', 'avez', 'allez', 'faites'],
        ['ils / elles', 'sont', 'ont', 'vont', 'font'],
      ],
    },
    diagram: {
      title: 'Exam-Day Error-Blocking Checklist',
      ascii:
        '  [1] Age/Cold/Hungry? ──▶ AVOIR ("J’ai 15 ans")   [2] Weather? ──▶ IL FAIT ("Il fait chaud")\n' +
        '  [3] Negative + un/du?──▶ PAS DE ("pas de livre") [4] Next to? ──▶ DU/DES ("à côté du parc")\n' +
        '  [5] Near Future?     ──▶ ALLER + INFINITIVE ("Nous allons partir")',
      description: 'Top 5 grammar checkpoints covering the majority of BECE/WAEC French marks.',
    },
    workedExamples: [
      {
        problem: 'Correct the THREE classic mistakes in: "J’ai 14 est, je n’ai pas un frère, et demain je vais pars à le village."',
        steps: [
          '1) Age uses "ans" after avoir → "J’ai 14 ans".',
          '2) Negative "un" becomes "de" → "je n’ai pas de frère".',
          '3) Futur proche keeps infinitive ("partir"), and "à + le" contracts to "au" → "je vais partir au village".',
        ],
        answer: '"J’ai 14 ans, je n’ai pas de frère, et demain je vais partir au village."',
      },
      {
        problem: 'Spot which verb-ending letters are SILENT when reading aloud: "Les garçons mangent beaucoup de fruits."',
        steps: [
          'Silent final letters: "-s" on "garçons", "-ent" on "mangent", "-s" on "fruits" (and "-p/-t" on "beaucoup"!).',
          'Say cleanly: /lay gar-sohn mahnzh boh-koo duh frwee/.',
        ],
        answer: 'Silent "-s" on garçons/fruits, "-ent" on mangent, and "-p" on beaucoup.',
      },
    ],
    keyPoints: [
      'Master Être, Avoir, Aller, and Faire across all six subject pronouns.',
      'After negative verbs (except être), un/une/des/du/de la change to "de / d’".',
      'Never pronounce plural verb ending "-ent" out loud ("ils parlent").',
      'Contract à+le→au, à+les→aux, de+le→du, de+les→des every single time.',
      'Run the 5-point proofread sweep on every essay and friendly note.',
    ],
    topicSummary:
      'Capstone Third Term French revision consolidates the four core irregular verbs (être, avoir, aller, faire), negative article changes (pas de), mandatory contractions (au/du), silent-letter pronunciation, and exam-ready oral and letter frameworks.',
    practiceQuestions: [
      { question: 'Make "Elle a une sœur" negative:', options: ['Elle n’a pas de sœur', 'Elle n’a pas une sœur', 'Elle ne pas a de sœur', 'Elle n’est pas de sœur'], answer: 'Elle n’a pas de sœur', explanation: '"une" changes to "de" after negative "ne...pas" (except with être).' },
      { question: 'Conjugate "faire" with "vous":', options: ['vous faites', 'vous faisez', 'vous font', 'vous faisons'], answer: 'vous faites', explanation: 'Vous faites is irregular (not faisez!).' },
      { question: 'How is "Ils regardent" pronounced?', options: ['Same as "il regarde" (silent -ent)', 'With a loud "-ent" at the end', 'Like "il regarde-t"', 'With a rolled -nt'], answer: 'Same as "il regarde" (silent -ent)', explanation: '3rd-person plural verb ending "-ent" is always silent.' },
      { question: 'Choose the right sentence for "She is a doctor":', options: ['Elle est médecin.', 'Elle est une médecin.', 'Elle a médecin.', 'Elle fait médecin.'], answer: 'Elle est médecin.', explanation: 'Unmodified professions after être omit the article.' },
      { question: 'Fix the phrase: "Le livre est sur la table blanc."', options: ['Le livre est sur la table blanche.', 'Le livre est sur le table blanc.', 'Le livre est sur la blanche table.', 'Les livres est sur la table blanche.'], answer: 'Le livre est sur la table blanche.', explanation: '"la table" is feminine → blanc becomes "blanche".' },
      { question: 'What does "Qu’est-ce que tu vas faire demain?" ask?', options: ['What are you going to do tomorrow?', 'Where were you yesterday?', 'How old is your brother?', 'What colour is your bag?'], answer: 'What are you going to do tomorrow?', explanation: 'Aller + faire expresses near-future plans for tomorrow.' },
    ],
  },
];
