import type { ExtraSubjectTopic } from '../../types';

export const HIS_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-his-1',
    levelId: 'sss',
    subjectId: 'ng-history',
    term: 'First Term',
    order: 1,
    title: 'Importance of Studying History & Sources',
    summary:
      'Meaning and purpose of History, Primary vs Secondary vs Oral Tradition sources, dating chronology (BC/BCE, AD/CE), archaeology, and nation-building lessons.',
    readMinutes: 16,
    notes: [],
    introduction:
      'A nation ignorant of its own past walks into the future blindfolded! Long before British colonial flags flew in Lagos or Lokoja, Nigerian peoples forged iron axes at Nok, cast intricate bronze artworks at Igbo-Ukwu and Ile-Ife, ran constitutional checks in Oyo, and governed cosmopolitan trade across Kano and Borno—and History equips us with honest evidence to understand who we are today.',
    definitions: [
      { term: 'History', meaning: 'Systematic, evidence-based study of significant past human actions, societies, institutions, and cultural changes across time.' },
      { term: 'Primary Source', meaning: 'First-hand original evidence produced during the era studied—archaeological artifacts, royal letters, coins, Benin plaques, treaties, and eyewitness diaries.' },
      { term: 'Secondary Source', meaning: 'Later interpretation or synthesis written by scholars analysing primary sources (e.g., history textbooks, academic journal articles).' },
      { term: 'Oral Tradition', meaning: 'Spoken histories, praise poetry (Oriki), king-lists, and folk epics handed down accurately across generations by court griots and elders.' },
      { term: 'Archaeology & Radiocarbon Dating', meaning: 'Scientific excavation of buried settlements, pottery, and bones dated accurately using Carbon-14 radioactive decay.' },
    ],
    formulas: [
      { label: 'Three Pillars of Historical Evidence', expression: 'Written Records  +  Archaeological Artifacts  +  Verified Oral Traditions  =  Reliable History', notes: 'Wait: Because pre-colonial forest societies lacked widespread paper archives, combining archaeology with oral tradition uncovers rich Nigerian antiquity!' },
      { label: 'Chronological Time Span Rule', expression: 'Years between X BC and Y AD  =  X + Y    |    Same Era (Y2 - Y1)', notes: 'Example: From 500 BC (Nok ironworking) to 2025 AD spans 500 + 2025 = 2,525 years!' },
    ],
    sections: [
      {
        heading: 'Why Studying Nigerian and World History Matters',
        paragraphs: [
          'History is NOT rote memorization of isolated royal birthdays—it builds critical evidence evaluation, civic empathy across Nigerian ethnic groups, and sound leadership judgment by exposing why past treaties, empires, or economic booms succeeded or collapsed.',
          'Studying pre-colonial linkages proves Igbo, Yoruba, Hausa, Edo, Efik, Ijaw, and Kanuri communities traded salt, kola, textiles, and iron continuously centuries before colonialism—shattering divisive myths of total isolation.',
        ],
      },
      {
        heading: 'Evaluating Primary, Secondary, Archaeological, and Oral Sources',
        paragraphs: [
          'Historians verify sources carefully against bias: an 1897 colonial soldier’s diary and an Edo palace bronze plaque represent PRIMARY sources requiring cross-checking, whereas modern WAEC textbooks are SECONDARY sources.',
          'Oral traditions—such as Yoruba Oriki praise poems, Benin Ogiso/Oba court records, and Hausa Kano Chronicle kingships—preserve rich institutional memory, though historians cross-check royal exaggerations using Carbon-14 archaeology and Arab travellers’ scripts (e.g., Ibn Battuta, Al-Bakri).',
        ],
      },
    ],
    typesList: [
      { name: 'Written Primary Sources', description: 'Arabic Timbuktu/Kano manuscripts, colonial treaties, merchant ship logs, eyewitness journals.', example: 'Kano Chronicle; Uthman dan Fodio writings.' },
      { name: 'Material Archaeological Sources', description: 'Buried terracotta heads, bronze vessels, iron-smelting slag, defensive earthen walls.', example: 'Nok terracotta & Igbo-Ukwu bronzes.' },
      { name: 'Oral & Linguistic Sources', description: 'Palace griots, coronation chants, ancestral proverbs, and shared root language maps.', example: 'Bantu & Benue-Congo language migrations.' },
    ],
    characteristics: [
      'Genuine history relies on verifiable corroborated evidence rather than unverified partisan myth.',
      'Radiocarbon (C-14) dating determines the approximate age of organic charcoal, bone, and wood.',
      'Oral traditions survive richly through court historians even where writing was limited.',
      'Historians distinguish fact, propaganda bias, and chronological cause-and-effect.',
    ],
    advantages: [
      'Fosters inter-ethnic respect by uncovering shared ancient trade and diplomatic links across Nigeria.',
      'Trains analytical skepticism—checking who wrote a document, when, and for what audience.',
      'Equips future lawyers, diplomats, journalists, and policymakers with institutional memory.',
    ],
    disadvantages: [
      'Memory lapses or political flattery can distort unverified oral king-lists.',
      'Humid rainforest soils rot wooden records and cloth far faster than dry Sahara tombs.',
      'Eurocentric colonial writings often underrated indigenous African art and governance unfairly.',
    ],
    table: {
      title: 'Historical Sources Compared',
      headers: ['Source Type', 'Examples in Nigeria', 'Strength', 'Limitation'],
      rows: [
        ['Archaeology', 'Nok figurines, Igbo-Ukwu pots, Benin moats', 'Exact C-14 dating; free of human spin', 'Cannot explain detailed spoken laws or feelings'],
        ['Oral Tradition', 'Oriki chants, Arochukwu/Ifa verses, folktales', 'Captures local philosophy & grassroots culture', 'Exact dates blur or flatter ruling dynasties'],
        ['Written Archives', 'Ajami Arabic texts, 1914 British gazettes', 'Precise dates, figures & treaties', 'Reflects literate elite or colonial ruler bias'],
      ],
    },
    diagram: {
      title: 'Historian’s Cross-Checking Triangle',
      ascii: `      [WRITTEN RECORDS (Arabic Ajami / Diaries)]\n             /                       \\\n[ARCHAEOLOGY (C-14 Artifacts)] --- [ORAL TRADITION (Court Griots)]`,
      description: 'Truthful history sits where archaeological dates, independent written records, and careful oral traditions corroborate one another.',
    },
    workedExamples: [
      {
        problem: 'An archaeologist digs charcoal beside an ancient Nok furnace dated to 500 BC, and compares it with colonial Lagos documents from 1861 AD. (a) Classify both as Primary or Secondary sources, and (b) compute the time span separating them.',
        steps: [
          'Step 1 (Classification): Both ancient physical furnace charcoal and original 1861 correspondence were created directly in their eras -> BOTH are Primary Sources.',
          'Step 2 (Time Span): Crossing BC to AD adds magnitudes cleanly -> 500 + 1861 = 2,361 years.',
        ],
        answer: '(a) Both are Primary Sources; (b) 2,361 years apart.',
      },
      {
        problem: 'A town chief’s oral legend claims his village’s moat was built in 1920, yet radiocarbon dating on buried pottery inside the moat wall reads 1350 AD ± 40 years. Which evidence holds stronger chronological authority and why?',
        steps: [
          'Step 1: Oral traditions often telescope distant centuries toward recent living memory.',
          'Step 2: Laboratory Carbon-14 dating on undisturbed structural layers yields objective absolute calendar bounds (1310–1390 AD).',
        ],
        answer: 'Radiocarbon archaeological dating (1350 AD ± 40) anchors exact chronology while oral tradition captures local cultural memory.',
      },
    ],
    keyPoints: [
      'History investigates evidence-based past human societies—never vague unverified rumours.',
      'Primary sources originate in the era studied; Secondary sources interpret them later.',
      'Oral traditions, Ajami Arabic writings, colonial archives, and C-14 archaeology reconstruct Nigerian history.',
      'Crossing BC/BCE to AD/CE adds years together (e.g., 400 BC to 1960 AD = 2,360 years).',
      'Studying pre-colonial linkages strengthens Nigerian unity, tolerance, and informed leadership.',
    ],
    topicSummary:
      'Studying History equips citizens with critical source verification and illuminates the interconnected ancient civilizations across pre-colonial Nigeria.',
    practiceQuestions: [
      { question: 'Differentiate Primary sources from Secondary sources with two Nigerian examples each.', answer: 'Primary sources come directly from the historical era (Benin bronzes, 1914 amalgamation proclamation); Secondary sources analyse them afterward (History textbooks, journal essays).', explanation: 'Cross-checking primary artifacts minimizes secondhand distortion.' },
      { question: 'How do archaeologists determine the approximate age of ancient Nok or Ife organic remains?', answer: 'Through Radiocarbon (Carbon-14) dating measuring remaining radioactive carbon inside excavated charcoal, wood, or bones.', explanation: 'Provides scientific chronological anchors without written calendars.' },
      { question: 'State one major strength and one weakness of Oral Tradition as a historical source.', answer: 'Strength: preserves non-literate indigenous customs, poetry, and philosophy; Weakness: prone to chronological compression or flattering ruling houses.', explanation: 'Always cross-verify oral tales alongside archaeology and independent texts.' },
      { question: 'Calculate how many years elapsed between 300 BC and 1960 AD.', answer: '300 + 1960 = 2,260 years.', explanation: 'When spanning BC to AD, sum the numeric values.' },
      { question: 'Give three reasons why Nigerian secondary students study History.', answer: 'Builds national unity through shared roots, develops critical source-checking, and draws civic lessons from past successes/errors.', explanation: 'History turns memory into practical national wisdom.' },
      { question: 'Distinguish BC/BCE from AD/CE in historical timelines.', answer: 'BC (Before Christ / BCE Before Common Era) counts backward before Year 1; AD (Anno Domini / CE Common Era) counts forward from Year 1.', explanation: 'Year 500 BC is earlier in time than Year 200 BC.' },
    ],
  },
  {
    id: 'ng-history-t1-s1',
    levelId: 'sss',
    subjectId: 'ng-history',
    term: 'First Term',
    order: 2,
    title: 'Nok Culture: Terracotta & Iron',
    summary:
      'Discovery near Jos Plateau (Jemaa, Taruga), Nok chronology (c. 900 BC–200 AD), early Sub-Saharan iron-smelting technology, terracotta sculpture features, and historical significance.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Nearly three thousand years ago—when ancient Rome was barely a cluster of mud villages—skilled artisans across central Nigeria were already firing life-like terracotta portraits AND smelting pure iron ore inside clay furnaces! Named after Nok village in Kaduna State, the Nok Culture stands as the oldest documented sculptural and iron-age tradition in West Africa.',
    definitions: [
      { term: 'Nok Culture', meaning: 'Early Iron-Age civilization flourishing across central Nigeria (Kaduna, Plateau, Nasarawa, Niger, Kogi) roughly 900 BC to 200 AD.' },
      { term: 'Terracotta', meaning: 'Fired reddish-brown baked clay used by Nok sculptors to craft expressive hollow human heads and animal figures.' },
      { term: 'Iron Smelting (Bloomery Furnace)', meaning: 'High-temperature clay furnace technology reducing ironstone ore with charcoal and bellows to yield durable iron hoes, axes, and spears.' },
      { term: 'Bernard Fagg & Taruga', meaning: 'Archaeologist who named Nok Culture in 1943 after tin miners found terracotta heads; Taruga (near Abuja) yielded dated clay smelting furnaces.' },
      { term: 'Stone-to-Iron Transition', meaning: 'Technologically skipping separate Bronze/Copper Ages in parts of West Africa directly from Late Stone Age tools into Iron tools.' },
    ],
    formulas: [
      { label: 'Nok Economic Transformation', expression: 'Clay Furnace Iron Tools (Hoes/Machetes)  -->  Dense Bush Clearing  -->  Surplus Farming & Settled Villages', notes: 'Wait: Iron tools tripled farm clearing capacity over fragile stone axes, sparking population growth across central Nigeria!' },
      { label: 'Nok Terracotta Stylistic Clues', expression: 'Hollow Baked Clay  +  Triangular/D-Shaped Pierced Eyes  +  Cylindrical/Conical Heads  +  Elaborate Hairdos', notes: 'Pierced eyes, nostrils, and mouths vented hot steam safely during kiln firing so sculptures did not crack!' },
    ],
    sections: [
      {
        heading: 'Archaeological Discovery and Nok Terracotta Mastery',
        paragraphs: [
          'In 1928–1943, tin-mining workers around Nok village (southern Kaduna) unearthed exquisite clay heads buried inside alluvial gravel; archaeologist Bernard Fagg recognized a cohesive civilization stretching over 500 km across Jemaa, Katsina-Ala, Samun Dukiya, and Taruga.',
          'Nok artists mastered hollow terracotta firing cleanly: sculptures show cylindrical heads, pierced triangular/D-shaped eyes and pupils, flared nostrils, parted lips, beaded necklaces, and intricate braided hairstyles—likely serving ancestral, judicial, or agricultural fertility rituals.',
        ],
      },
      {
        heading: 'Early Iron Technology at Taruga and Historical Legacy',
        paragraphs: [
          'Excavations at Taruga (south of Abuja) uncovered more than thirteen ancient clay bloomery furnaces dated by Radiocarbon to c. 500–200 BC alongside charcoal, iron slag, and stone axes—proving Nok people operated independent indigenous iron metallurgy!',
          'Historians treasure Nok as the likely artistic and technological ancestor influencing later Yoruba Ile-Ife and Benin sculptural naturalism centuries later.',
        ],
      },
    ],
    typesList: [
      { name: 'Terracotta Human Figures', description: 'Stylized pierced eyes, elaborate braids, beaded crowns and postures.', example: 'Famous Jemaa Head unearthed in 1943.' },
      { name: 'Iron-Smelting Furnaces', description: 'Clay shaft kilns with tuyere air pipes producing iron blooms & slag.', example: 'Over 13 furnaces excavated at Taruga.' },
      { name: 'Transition Stone-Iron Tools', description: 'Polished stone axes found alongside forged iron hoes, bangles, and arrow points.', example: 'Marks active Stone-to-Iron Age crossover.' },
    ],
    characteristics: [
      'Flourished across central Nigeria roughly 900 BC to 200 AD.',
      'Distinctive pierced triangular/semi-circular eye openings prevent steam cracks during kiln firing.',
      'Practised mixed agriculture (pearl millet, cowpeas) enabled by durable iron hoes.',
      'Demonstrates West Africa transitioned straight from Stone tools to Iron without a separate Bronze Age.',
    ],
    advantages: [
      'Iron axes and hoes transformed dense savannah clearing and boosted millet harvests vastly.',
      'Nok artifacts disproved false colonial myths that Sub-Saharan Africans imported all complex metallurgy.',
      'World-class sculptures attract global cultural heritage respect for Nigerian antiquity.',
    ],
    disadvantages: [
      'Widespread illegal looting and smuggling robbed museums of primary soil dating context.',
      'Unwritten Nok history leaves political leadership titles and exact language family uncertain.',
      'Alluvial flooding washed many fragile clay pieces out of original village floors.',
    ],
    table: {
      title: 'Key Nok Archaeological Sites & Contributions',
      headers: ['Site / Location', 'Region', 'Key Discovery', 'Significance'],
      rows: [
        ['Nok Village', 'Kaduna State', 'First famous terracotta figurines in tin mines', 'Gave civilization its name (1943)'],
        ['Jemaa', 'Kaduna State', 'Iconic detailed Jemaa terracotta head', 'Revealed elite hairstyles & craftsmanship'],
        ['Taruga', 'Abuja / FCT area', '13+ iron-smelting furnaces + slag', 'Proved early indigenous iron metallurgy (~500 BC)'],
        ['Katsina-Ala', 'Benue Valley', 'Southernmost Nok terracotta finds', 'Showed vast ~500 km regional network'],
      ],
    },
    diagram: {
      title: 'Nok Culture Spatial & Cultural Span',
      ascii: `[KADUNA / NOK] --- [JEMAA] --- [TARUGA (Iron Furnaces)] --- [KATSINA-ALA]\n       |\n  ~900 BC–200 AD  -->  Baked Terracotta + Iron Farming Tools  -->  Influenced Ife/Benin?`,
      description: 'Spanning central Nigeria across Kaduna, Plateau, Abuja, and Benue, Nok unified advanced terracotta art with iron farming technology.',
    },
    workedExamples: [
      {
        problem: 'Why did Nok potters pierce distinct triangular holes through the eyes, nostrils, and mouths of their hollow clay heads before firing?',
        steps: [
          'Step 1 (Physics of Firing): Closed pockets of trapped damp air or water steam inside thick clay expand sharply inside hot bonfires/kilns—shattering solid statues.',
          'Step 2 (Design Dual Purpose): Pierced triangular/D-shaped eyes, nostrils, and ears vented steam cleanly AND gave Nok faces unforgettable expressive shadow depth!',
        ],
        answer: 'Pierced eyes/mouths vented trapped moisture/steam cleanly to prevent cracking while creating iconic expressive shadows.',
      },
      {
        problem: 'Explain how iron tools found at Taruga changed central Nigerian village life compared with earlier polished stone axes.',
        steps: [
          'Step 1: Stone blades chipped easily against tough tropical hardwood roots and could not be sharpened cleanly once broken.',
          'Step 2: Forged iron hoes and machetes stayed sharp, resharpened easily at blacksmith forges, cleared larger farms faster, and produced food surpluses supporting specialist sculptors!',
        ],
        answer: 'Iron tools accelerated forest clearing, raised millet yields, supported larger settlements, and freed specialized artisans for terracotta craft.',
      },
    ],
    keyPoints: [
      'Nok Culture flourished across central Nigeria (c. 900 BC–200 AD)—West Africa’s earliest terracotta/iron culture.',
      'Named after Nok village (Kaduna); researched by Bernard Fagg from 1943.',
      'Terracottas feature hollow firing, triangular pierced eyes, flared nostrils, and rich hairstyles.',
      'Taruga furnaces prove central Nigeria mastered iron smelting independently by ~500 BC.',
      'Protecting Nigerian heritage sites against illegal artifact trafficking preserves vital national history.',
    ],
    topicSummary:
      'Flourishing from ~900 BC to 200 AD across central Nigeria, the Nok Culture pioneered Sub-Saharan terracotta artistry and iron-smelting agriculture.',
    practiceQuestions: [
      { question: 'Where was Nok Culture first discovered, and which archaeologist named it?', answer: 'In tin-mining gravels near Nok village (southern Kaduna State); named by Bernard Fagg in 1943.', explanation: 'Additional sites span Jemaa, Taruga, and Katsina-Ala.' },
      { question: 'State four physical characteristics identifying a genuine Nok terracotta head.', answer: 'Hollow baked reddish-brown clay, cylindrical/conical head shape, triangular/D-shaped pierced eye pupils, and detailed braided hair/beads.', explanation: 'Pierced openings also helped prevent kiln steam cracks.' },
      { question: 'What made excavations at Taruga especially important to African iron-age history?', answer: 'Taruga uncovered over a dozen ancient clay iron-smelting furnaces dated ~500 BC, proving indigenous Nigerian iron technology.', explanation: 'Iron-making spurred dense agricultural village expansion.' },
      { question: 'Explain two ways iron tools improved pre-colonial Nok farming.', answer: 'Tougher, re-sharpenable iron hoes/axes cleared dense brush faster and tilled deeper soil for higher pearl-millet harvests.', explanation: 'Surplus food let artisans focus on specialized sculpture.' },
      { question: 'Why is illegal excavation and overseas sale of Nok artifacts damaging to historians?', answer: 'Looters rip statues out of undisturbed soil layers, destroying radiocarbon context needed to date exact villages accurately.', explanation: 'Nigerian heritage laws forbid unauthorized export of antiquities.' },
      { question: 'Approximately how long did Nok Culture flourish between 900 BC and 200 AD?', answer: '900 + 200 = roughly 1,100 years.', explanation: 'Add magnitudes when spanning BC across to AD.' },
    ],
  },
  {
    id: 'ng-history-t1-s2',
    levelId: 'sss',
    subjectId: 'ng-history',
    term: 'First Term',
    order: 3,
    title: 'Igbo-Ukwu Bronze Treasures',
    summary:
      'Thurstan Shaw’s 1959/1964 excavations near Awka (Igbo Isaiah, Igbo Richard, Igbo Jonah), 9th-century lost-wax bronze metallurgy, Eze Nri links, and long-distance trade beads.',
    readMinutes: 16,
    notes: [],
    introduction:
      'While digging a backyard water cistern in 1938 at Igbo-Ukwu near Awka (Anambra State), Isaiah Anozie struck astonishing bronze pots, coiled serpents, and elephant pendants glittering beneath red earth! Excavated scientifically by Thurstan Shaw and dated to the 9th century AD, Igbo-Ukwu stunned the world as Africa’s oldest high-precision bronze art—two centuries BEFORE Europe’s Renaissance bronzes!',
    definitions: [
      { term: 'Igbo-Ukwu', meaning: 'Town in Anambra State famous for 9th-century AD (~850 AD) copper/leaded-bronze ceremonial treasures excavated by Professor Thurstan Shaw.' },
      { term: 'Lost-Wax Casting (Cire Perdue)', meaning: 'Sophisticated metalworking technique shaping beeswax over clay, encasing it in outer clay, melting out wax, and pouring molten bronze into intricate lace-like hollows.' },
      { term: 'Igbo Isaiah (Shrine/Storehouse)', meaning: 'First excavation compound holding sacred bronze roped pots, altar stands, bowls, and staff heads.' },
      { term: 'Igbo Richard (Burial Chamber)', meaning: 'Timber-lined tomb of an esteemed seated priest-king/Eze adorned with copper crown, ivory tusks, brass fan, and 100,000+ glass beads.' },
      { term: 'Eze Nri Linkage', meaning: 'Sacred priest-kingship tradition in Nri/Igbo-Ukwu exercising moral, agricultural yam-blessing, and long-distance peace authority without standing armies.' },
    ],
    formulas: [
      { label: 'Igbo-Ukwu Three Excavated Sites', expression: 'Igbo Isaiah (Ceremonial Store)  +  Igbo Richard (Dignitary Burial)  +  Igbo Jonah (Disposal Pit)', notes: 'Wait: Memorize ALL THREE Anozie brothers’ compounds excavated by Thurstan Shaw cleanly for WAEC!' },
      { label: 'Economic & Trade Proof', expression: 'Local Tin/Lead/Copper-Alloy Lost-Wax Skill  +  Saharan/Indian-Ocean Glass Beads  =  9th-Century Global Link', notes: 'Over 165,000 coloured glass and carnelian beads prove Igbo-Ukwu traded ivory/slaves/forest goods far northward by 850 AD!' },
    ],
    sections: [
      {
        heading: 'Three Compounds Excavated and Artistic Metallurgy',
        paragraphs: [
          'Professor Thurstan Shaw’s careful 1959–1964 digs uncovered three distinct zones: (1) Igbo Isaiah (sacred ritual vessel storehouse containing the iconic Roped Water Pot on its bronze stand); (2) Igbo Richard (deep wood-lined grave of a high spiritual leader seated on a stool surrounded by elephant tusks, copper anklets, breastplate, and beaded crown); and (3) Igbo Jonah (ritual disposal pit holding pottery and copper rods).',
          'Metallurgical tests proved Igbo-Ukwu smiths used leaded bronze (copper + tin + lead) for intricate lost-wax castings (insects, crickets, leopards, coiled snakes) and pure hammered copper for wristlets—likely sourced from Abakaliki/Benue copper-lead deposits locally!',
        ],
      },
      {
        heading: 'Political, Religious, and Long-Distance Trade Significance',
        paragraphs: [
          'Unlike centralized military kingdoms, Igbo-Ukwu reveals wealthy priestly authority tied closely to sacred yam agriculture, cleansing rituals, and Eze Nri moral prestige—demonstrated by fly-whisk handles, leopard-skull replicas, and crowned dignitaries.',
          'Presence of thousands of non-Nigerian glass and carnelian beads confirms southeastern Nigerian forest producers already connected into Trans-Saharan and coastal trade networks a full millennium ago!',
        ],
      },
    ],
    typesList: [
      { name: 'Roped Bronze Pot (Igbo Isaiah)', description: 'Cylindrical bronze jar draped inside realistic cast bronze rope lattice—never replicated simply.', example: 'Pinnacle of cire perdue lost-wax mastery.' },
      { name: 'Dignitary Burial Relics (Igbo Richard)', description: 'Copper pectoral plate, leopard-headed crown ornaments, elephant ivory, woven textile scraps.', example: 'Indicates revered priest-king status.' },
      { name: 'Insect & Animal Motifs', description: 'Flies, beetles, snakes, birds, shells, and rams cast finely atop ceremonial bowls.', example: 'Reflects close forest nature reverence.' },
    ],
    characteristics: [
      'Dated to c. 850 AD (9th century)—centuries older than classical Ife and Benin court bronzes.',
      'Executed in intricate leaded bronze (cast via lost-wax) and hammered pure copper.',
      'Richly decorated with realistic beetles, flies, snakes, geometric spirals, and rope meshes.',
      'Contradicts assumptions that ancient Igbo society lacked hierarchical wealth or global trade links.',
    ],
    advantages: [
      'Proved ancient eastern Nigerians developed world-leading metallurgy independently in the 9th century.',
      'Demonstrates peaceful sacred priestly prestige thriving via ivory and regional trade.',
      'Preserved textile fragments inside copper corrosion show ancient woven bark/bast cloth mastery.',
    ],
    disadvantages: [
      'Earlier accidental cistern digging in 1938 disturbed some upper soil layers before Shaw arrived.',
      'Chemical metal ratios differ slightly from later Ife/Benin zinc-brass, puzzling exact continuity lines.',
      'Absence of contemporary local written scripts leaves the buried ruler’s exact personal name unknown.',
    ],
    table: {
      title: 'Three Igbo-Ukwu Sites Excavated by Thurstan Shaw',
      headers: ['Site Name', 'Nature of Site', 'Headline Artifacts', 'Historical Insight'],
      rows: [
        ['Igbo Isaiah', 'Ritual / Shrine Storehouse', 'Bronze roped pot, snail-shell vessels, staff heads', 'Organized priesthood & sacred liturgy'],
        ['Igbo Richard', 'Royal / Priestly Burial Chamber', 'Seated skeleton, ivory tusks, copper crown, 100k+ beads', 'Extreme wealth, authority & distant trade'],
        ['Igbo Jonah', 'Ritual Disposal Pit', 'Decorated terracotta pots, copper wristlets, bones', 'Periodic sacred shrine renewal rituals'],
      ],
    },
    diagram: {
      title: 'Lost-Wax (Cire Perdue) Casting Process',
      ascii: `[Clay Core] -> [Sculpt Beeswax Details] -> [Coat Outer Wet Clay Mould]\n     -> [Bake Mould: Wax Melts Out] -> [Pour Molten Bronze In] -> [Break Outer Clay = Art!]`,
      description: 'Every single lost-wax sculpture is one-of-a-kind because the outer clay mould breaks apart to reveal the intricate solid bronze inside.',
    },
    workedExamples: [
      {
        problem: 'Explain TWO clues from Igbo Richard burial proving 9th-century southeastern Nigeria was connected to distant international markets.',
        steps: [
          'Clue 1 (Beads): Over 100,000 coloured glass and carnelian stone beads were unearthed—materials manufactured around North Africa, Cairo, or Indian Ocean hubs, traded across the Sahara/Benue southward.',
          'Clue 2 (Ivory & Copper Economy): Matching elephant tusks and abundant non-local/regional copper suggest ivory and forest spices were exchanged systematically for luxury glass imports.',
        ],
        answer: 'Over 100,000 imported glass/carnelian beads plus traded ivory tusks prove 9th-century Igbo-Ukwu participated in far-reaching continental trade.',
      },
      {
        problem: 'Contrast Igbo-Ukwu bronze alloy chemically with later Benin/Ife castings.',
        steps: [
          'Step 1: Igbo-Ukwu cast leaded bronze (copper + tin + lead) ideal for thin intricate wax filigree and cold-worked pure copper.',
          'Step 2: Classical Ife and Benin court foundries centuries later predominantly cast zinc-brass (copper + zinc) after European/Saharan brass manilla trade surged.',
        ],
        answer: 'Igbo-Ukwu used leaded bronze and hammered pure copper (~9th century); Ife/Benin later shifted heavily toward zinc-brass (~12th–16th centuries).',
      },
    ],
    keyPoints: [
      'Igbo-Ukwu treasures near Awka (Anambra) date to ~850 AD (9th century)—West Africa’s earliest bronze masterpiece.',
      'Professor Thurstan Shaw excavated three compounds: Igbo Isaiah, Igbo Richard, and Igbo Jonah.',
      'Artisans mastered intricate Cire Perdue (lost-wax) leaded bronze and hammered pure copper.',
      'Burial regalia points toward sacred Eze Nri-style priestly authority and immense ceremonial prestige.',
      'Over 165,000 imported glass/carnelian beads prove ancient global trade networks reached eastern Nigeria.',
    ],
    topicSummary:
      'Dated to the 9th century AD, Igbo-Ukwu’s lost-wax leaded bronzes, priestly burial treasures, and glass-bead imports prove remarkable ancient indigenous artistry and continental trade.',
    practiceQuestions: [
      { question: 'Who led scientific excavations at Igbo-Ukwu in 1959/1964, and name the three sites uncovered.', answer: 'Professor Thurstan Shaw; sites: Igbo Isaiah (shrine storehouse), Igbo Richard (burial chamber), and Igbo Jonah (disposal pit).', explanation: 'Named after the Anozie family compound owners.' },
      { question: 'Briefly explain the Lost-Wax (Cire Perdue) bronze casting technique.', answer: 'Artists model intricate designs in beeswax over clay, wrap it in outer wet clay, bake out the melted wax, pour molten metal into the hollow cavity, and chip off the outer shell.', explanation: 'Produces hyper-detailed seamless rope and insect ornaments.' },
      { question: 'Name three famous artifacts recovered from Igbo Isaiah and Igbo Richard.', answer: 'The Roped Bronze Water Pot, Bronze Leopard-Skull / Snail-Shell vessels, and Ivory Tusks / Copper Crown of the buried dignitary.', explanation: 'Housed prominently in Nigeria’s National Museums.' },
      { question: 'What does finding 100,000+ coloured glass and carnelian beads at Igbo-Ukwu prove historically?', answer: 'It proves 9th-century southeastern Nigeria engaged in active long-distance continental trade (exchanging ivory/local goods for Saharan/foreign luxury beads).', explanation: 'Challenges myths that forest societies lived in complete isolation.' },
      { question: 'Which historical Igbo spiritual kingship institution is strongly linked with Igbo-Ukwu discoveries?', answer: 'The sacred Eze Nri priestly authority centered nearby in Anambra.', explanation: 'Regalia emphasizes ritual purity, agriculture, and moral leadership.' },
      { question: 'Why was Igbo-Ukwu’s 9th-century date historically revolutionary when confirmed?', answer: 'It pre-dated European Renaissance bronze heights and later Ife/Benin courts, proving independent African high metallurgy.', explanation: 'Dates confirmed via C-14 analysis of wood/textiles in the tomb.' },
    ],
  },
  {
    id: 'ng-history-t1-s3',
    levelId: 'sss',
    subjectId: 'ng-history',
    term: 'First Term',
    order: 4,
    title: 'Ile-Ife: Cradle of Yoruba Art',
    summary:
      'Spiritual birthplace of Yoruba civilization, Oduduwa & Oranmiyan traditions, Classical Period (11th–15th c.) naturalism in brass/terracotta, Ita Yemoo & Obalufon heads, and Yoruba diaspora kingships.',
    readMinutes: 16,
    notes: [],
    introduction:
      'When European visitors first saw Ile-Ife’s serenely proportioned life-size brass heads in 1910, shock turned to absurd disbelief—some claimed wandering Greeks from Atlantis must have sculpted them because Africans supposedly lacked "classical naturalism"! Radiocarbon science and excavations at Ita Yemoo proved the exact opposite: master Yoruba artists inside sacred Ile-Ife forged those serene royal portraits centuries earlier!',
    definitions: [
      { term: 'Ile-Ife', meaning: 'Ancient sacred city in Osun State revered across Yoruba tradition as the spiritual cradle of creation, monarchy (Ooni), and classical brass/terracotta art.' },
      { term: 'Classical Period of Ife Art', meaning: 'Golden era (~11th–15th centuries AD) marked by ultra-realistic human brass/copper heads, terracotta shrines, potsherd pavements, and carved granite monoliths.' },
      { term: 'Naturalism vs Idealism', meaning: 'Life-like anatomical realism (calm eyes, ears, lips, facial scarification lines) blended with youthful noble serenity symbolizing divine kingship.' },
      { term: 'Ooni of Ife', meaning: 'Spiritual paramount ruler of Ile-Ife tracing sacred royal continuity back to Oduduwa.' },
      { term: 'Potsherd Pavements', meaning: 'Ingenious dry clean city walkways paved meticulously with millions of broken clay pots set tightly on edge in herringbone patterns.' },
    ],
    formulas: [
      { label: 'Two Core Oduduwa Origin Views', expression: 'Mythic Creation (Descended with Chameleon/Earth)  vs  Migration/Political Synthesis (Conquered/United Pre-Existing Clans)', notes: 'Wait: Historians recognize Oduduwa unified earlier local lineages ("Obatala/indigenous settlers") into organized divine kingship!' },
      { label: 'Yoruba Artistic Lineage', expression: 'Nok Terracotta Heritage (?)  -->  Ile-Ife Classical Art (11th–15th c.)  -->  Passed Lost-Wax Craft to Benin Court', notes: 'Benin oral history records Oba Oguola inviting Master Iguegha from Ile-Ife to teach brass casting!' },
    ],
    sections: [
      {
        heading: 'Sacred Monarchy, Potsherd Pavements, and Urban Prosperity',
        paragraphs: [
          'Revered as "Ori-sun" (wellspring) of Yoruba states, Ile-Ife nourished daughter dynasties across Oyo, Owu, Ijebu, Ketu, Ondo, and Edo/Benin—each prince receiving a beaded sacred crown validating legitimate Yoruba kingship ("Ade").',
          'Excavations at Ita Yemoo, Wunmonije Compound, and Obalufon by Leo Frobenius, Kenneth Murray, Bernard Fagg, Frank Willett, and Ekpo Eyo uncovered stunning paved courtyards built from tightly packed edge-set potsherds keeping muddy rainy streets clean, glass-making crucibles producing prized blue "Segi" beads, and towering stone monoliths like Opa Oranmiyan.',
        ],
      },
      {
        heading: 'World-Famous Brass Heads, Terracottas, and Cultural Legacy',
        paragraphs: [
          'Over twenty life-size copper/brass heads—including the nearly pure copper Obalufon Mask and serene crowned Ooni busts with delicate parallel facial striations and tiny nail-holes around the mouth/hairline (for attaching beaded veils!)—match Classical Greek realism at its peak.',
          'Wait on scale: why are torsos tiny compared with large heads on full-body Ife figures like the Tada/Ita Yemoo kings? Yoruba philosophy elevates "Ori" (Head) as the spiritual seat of destiny ("Ori-Inu"), deliberately giving royal heads majestic focal prominence!',
        ],
      },
    ],
    typesList: [
      { name: 'Wunmonije Brass / Copper Heads', description: 'Life-size naturalistic royal heads featuring beaded crowns & veil nail holes.', example: 'Copper Obalufon Mask & Crowned Ooni at Ita Yemoo.' },
      { name: 'Terracotta Shrine Figures', description: 'Expressive kings, queens, sacrificial rams, and afflicted figures showcasing medical anatomy.', example: 'Lajuwa terracotta head.' },
      { name: 'Stone Monoliths & Glass Crucibles', description: 'Opa Oranmiyan carved 5.5 m granite pillar studded with iron nails; blue Segi glass-bead kilns.', example: 'Olokun Grove glassworking industry.' },
    ],
    characteristics: [
      'Serene royal expressions free of grimacing emotion—signifying noble self-control.',
      'Parallel vertical facial scarification marks plus pinholes around hairline/lips for royal beaded crown veils.',
      'Enlarged head-to-body ratio honouring Yoruba theology of Ori (destiny head).',
      'Clean urban potsherd pavements and indigenous high-heat Segi glass bead manufacture.',
    ],
    advantages: [
      'Shattered racist colonial illusions regarding African classical sculptural mastery.',
      'Provided sacred constitutional legitimacy linking dozens of autonomous Yoruba towns.',
      'Pioneered lost-wax zinc-brass casting passed onward to the Kingdom of Benin.',
    ],
    disadvantages: [
      'Early colonial collector Leo Frobenius illegally carried away precious heads (including Ori Olokun controversies) in 1910.',
      'Dense modern town construction covers unexcavated sacred groves beneath Ile-Ife streets.',
      'Exact political collapse reasons ending the 15th-century Classical golden age remain partly debated.',
    ],
    table: {
      title: 'Landmark Ife Discoveries & Meanings',
      headers: ['Artifact / Feature', 'Material', 'Key Detail', 'Cultural Meaning'],
      rows: [
        ['Obalufon Mask', 'Nearly pure copper', 'Life-size face with smooth serene realism', 'Honours legendary Ooni Obalufon II, patron of brass casters'],
        ['Wunmonije Crowned Heads', 'Zinc-brass', 'Hole-lined jaw/brow & parallel facial lines', 'Held beaded veil & crown for funeral/royalty rituals'],
        ['Potsherd Pavements', 'Broken clay shards', 'Herringbone mosaic courtyard floors (Ita Yemoo)', 'Advanced rainy-season civic cleanliness & architecture'],
        ['Opa Oranmiyan', 'Granite + iron pegs', '5.5-metre carved monolith staff', 'Commemorates warrior-prince Oranmiyan, founder of Oyo/Benin links'],
      ],
    },
    diagram: {
      title: 'Yoruba Dynastic Dispersion From Sacred Ile-Ife',
      ascii: `                     [ILE-IFE (Ooni / Oduduwa)]\n           /              |              |              \\\n     [OYO (Alafin)]   [BENIN (Oba)]   [IJEBU]   [OWU / KETU / ONDO]`,
      description: 'Traditional Ile-Ife anchors spiritual lineage across major Yoruba kingdoms and Benin’s second dynasty via Prince Oranmiyan.',
    },
    workedExamples: [
      {
        problem: 'Explain why full-figure brass statues of Ife Oonis show oversized heads roughly one-quarter of total body height instead of normal 1:7 proportions.',
        steps: [
          'Step 1 (Rejecting "Clumsiness"): Notice the faces themselves prove ultra-precise anatomical realism—meaning artists CHOSE proportions deliberately.',
          'Step 2 (Cultural Meaning): In Yoruba worldview, "Ori" (Head) symbolizes inner spiritual destiny, royal wisdom, and leadership—hence kings’ heads receive sacred enlargement!',
        ],
        answer: 'Deliberate symbolic emphasis on "Ori" (spiritual head of destiny and royal wisdom), not lack of anatomical skill.',
      },
      {
        problem: 'What do rows of tiny holes along the hairline, upper lip, and jaw of Ife brass heads tell historians about royal court protocol?',
        steps: [
          'Step 1: Living sacred Oonis rarely showed their bare faces openly in public assemblies—wearing hanging beaded crown fringes (Ade) across the face.',
          'Step 2: Those tiny pinholes held miniature coral/glass bead strings simulating sacred veiled crowns during royal festivals or effigy burials!',
        ],
        answer: 'Tiny holes fastened beaded veils and crowns symbolizing the sacred secluded majesty of Yoruba divine kings.',
      },
    ],
    keyPoints: [
      'Ile-Ife is the spiritual cradle of Yoruba civilization and sacred Ooni kingship.',
      'Classical Ife art (11th–15th c.) achieved breathtaking naturalism in zinc-brass, copper, terracotta, and stone.',
      'Key highlights include the copper Obalufon Mask, Ita Yemoo heads, Opa Oranmiyan, Segi glass beads, and potsherd pavements.',
      'Deliberate large head-to-body ratio honours Yoruba philosophy of "Ori" (inner destiny).',
      'Ile-Ife passed royal brass casting artistry to Benin via Iguegha and dynastic princes like Oranmiyan.',
    ],
    topicSummary:
      'Ile-Ife combined divine Oduduwa kingship, indigenous glass-bead and potsherd urban engineering, and supreme Classical brass naturalism inspiring West African art for centuries.',
    practiceQuestions: [
      { question: 'During which centuries did Ile-Ife’s Classical period of brass and terracotta art flourish?', answer: 'Approximately the 11th to 15th centuries AD (c. 1000–1500 AD).', explanation: 'Confirmed by radiocarbon dating at Ita Yemoo and Wunmonije sites.' },
      { question: 'What purpose did tiny pinholes around the hairline and lips of Ife royal brass heads serve?', answer: 'They held beaded strings forming royal crowns and facial veils (or moustache hair) honouring sacred Ooni seclusion.', explanation: 'Beaded crowns ("Ade") represent divine Yoruba sovereignty.' },
      { question: 'Why were potsherd pavements significant in ancient Ile-Ife towns?', answer: 'Broken ceramic shards laid vertically on edge formed durable mud-free dry courtyard floors and drains.', explanation: 'Reveals organized civic urban planning.' },
      { question: 'Name two prominent archaeologists—Nigerian or foreign—who documented Ile-Ife heritage.', answer: 'Ekpo Eyo (Nigerian archaeologist) and Frank Willett (or Bernard Fagg / Kenneth Murray).', explanation: 'Ekpo Eyo helped establish modern Nigerian museum scholarship.' },
      { question: 'How is Ile-Ife connected historically to the Kingdom of Benin’s art and monarchy?', answer: 'Oranmiyan established the new Oba dynasty in Benin, and later Oba Oguola invited master caster Iguegha from Ife to teach royal brass casting.', explanation: 'Both palace traditions preserve this sacred tie.' },
      { question: 'State why Leo Frobenius’s 1910 "Atlantis" theory about Ife heads is rejected completely.', answer: 'Scientific dating, Yoruba hair/scarification motifs, and local glass/brass kilns prove indigenous Yoruba artisans crafted them centuries before contact.', explanation: 'Bias had blinded colonial observers to African genius.' },
    ],
  },
  {
    id: 'ng-history-t1-s4',
    levelId: 'sss',
    subjectId: 'ng-history',
    term: 'First Term',
    order: 5,
    title: 'Ancient Benin Kingdom & Walls',
    summary:
      'Ogiso era to Oba dynasty (Eweka I, Ewuare the Great, Esigie), Igun Eronmwon brass guild, monumental Benin Moats & Walls (Iya), Oba palace administration, and 1897 British expedition.',
    readMinutes: 17,
    notes: [],
    introduction:
      'When Portuguese navigators stepped inside Benin City around 1485, they marvelled at straight avenues wider than Lisbon’s main boulevards lit nightly by palm-oil street lamps—encircled by an earthen defensive moat-and-wall lattice (Iya) FOUR TIMES longer than Europe’s medieval castles! How did the Edo Kingdom sustain five golden centuries of military might, guild craftsmanship, and diplomatic mastery?',
    definitions: [
      { term: 'Ogiso & Oba Dynasties', meaning: 'Benin’s earliest Sky-King rulers (Ogiso) succeeded ~1200 AD by the Oranmiyan/Eweka I Oba dynasty enduring unbroken today.' },
      { term: 'Oba Ewuare the Great (15th c.)', meaning: 'Warrior-reformer king who widened Benin’s straight avenues, fortified inner moats/walls, established the Edaiken crown-prince title, and expanded empire.' },
      { term: 'Uzama Nihinron', meaning: 'Seven supreme hereditary kingmakers in Benin (including Oliha and Ezomo) crowning the Oba while balancing royal power.' },
      { term: 'Benin Moat / Iya Earthworks', meaning: 'Colossal network of earthen banks and deep ditches spanning ~16,000 km across Edo territory—the largest ancient earthwork recorded globally!' },
      { term: '1897 British Expedition', meaning: 'Punitive British invasion following the 1897 Phillips incident, exiling Oba Ovonramwen to Calabar and looting thousands of sacred Palace Benin Bronzes.' },
    ],
    formulas: [
      { label: 'Benin Power Structure', expression: 'Sacred Oba  +  Uzama (7 Kingmakers)  +  Eghaevbo N’Ore (Town Chiefs)  +  Eghaevbo N’Ogbe (Palace Chiefs)', notes: 'Wait: Setting Palace Chiefs against independent Town Chiefs (led by Iyase/Prime Minister) prevented unchecked tyranny!' },
      { label: 'Guild Craft Economy', expression: 'Igun Eronmwon (Brass Casters)  +  Igbesanmwan (Ivory Carvers)  +  Pepper/Cloth/Ivory Export  =  Royal Treasury', notes: 'Royal monopoly kept bronze plaques and ivory leopards exclusively tied to Oba court history!' },
    ],
    sections: [
      {
        heading: 'From Ogiso Origins to Oba Ewuare’s Imperial Golden Age',
        paragraphs: [
          'Known originally as Igodomigodo under the Ogiso ("Kings of the Sky"), elders later appealed to Ile-Ife, leading Prince Oranmiyan to father Eweka I—launching the reigning Oba dynasty. Later Oba Oguola summoned master caster Iguegha from Ife to formalize the royal Igun Eronmwon bronze guild.',
          'Oba Ewuare the Great (c. 1440–1473) reorganized Benin City with broad intersecting avenues, street oil lamps, inner defensive ditches, and territorial conquests—while his grandson Oba Esigie (early 1500s) alongside warrior-mother Queen Idia exchanged ambassadors with Lisbon, spoke Portuguese, and mounted famous narrative bronze plaques across palace pillars.',
        ],
      },
      {
        heading: 'Urban Engineering, Artistry, and the 1897 Tragedy',
        paragraphs: [
          'Surveys of the Benin earthworks (Iya) document over 16,000 km of interconnected boundary embankments and moats—built systematically over centuries to demarcate lineage farmland and repel cavalry raids.',
          'Alas, British commercial hunger for palm oil and rubber clashes collided with Oba Ovonramwen’s sovereignty in 1897: after Acting Consul Phillips ignored warnings against entering Benin during sacred Igue festival rites, British troops sacked the palace, exiled Ovonramwen, and scattered ~3,000–5,000 priceless Benin Bronzes across London, Berlin, and global museums—now increasingly returning home!',
        ],
      },
    ],
    typesList: [
      { name: 'Benin Brass Plaques & Heads', description: 'Flat narrative relief plaques mounted on wooden palace pillars depicting kings, soldiers, leopards, and Portuguese visitors.', example: 'Queen Idia Ivory Waist Mask (FESTAC ’77 symbol!).' },
      { name: 'Defensive & Clan Earthworks (Iya)', description: 'Deep moat ditches + high inner earth ramparts encircling city & farms.', example: 'Guarded palace approaches & boundaries cleanly.' },
      { name: 'Edo Governance Councils', description: 'Uzama (nobles), Eghaevbo N’Ogbe (palace insiders), and Eghaevbo N’Ore (town commons led by Iyase).', example: 'Balanced executive loyalty with civic checks.' },
    ],
    characteristics: [
      'Strictly patrilineal primogeniture (eldest son succeeds via Edaiken title created by Ewuare).',
      'Iyoba (Queen Mother) title created by Oba Esigie for wise mother Queen Idia at Uselu.',
      'Craftspeople lived in organized hereditary royal guilds (e.g., Igun Street today!).',
      'Benin kept full sovereignty and ambassadorial ties with Portugal 400 years before 1897.',
    ],
    advantages: [
      'Primogeniture (Edaiken) drastically reduced bloody succession civil wars among brothers.',
      'Strict guild organization preserved ultra-high brass and ivory artistry across centuries.',
      'Early Benin-Portugal exchange brought literacy, firearms, and European brass manillas constructively.',
    ],
    disadvantages: [
      'Royal trade monopolies on pepper, ivory, and later slaves heightened conflict with greedy British merchants.',
      'Human ritual sacrifices during late-19th-century crisis times were used as propaganda excuse for 1897 British invasion.',
      '1897 looting stripped Nigeria of thousands of irreplaceable visual palace history plaques.',
    ],
    table: {
      title: 'Landmark Obas of Pre-Colonial Benin',
      headers: ['Oba / Leader', 'Approximate Era', 'Signature Achievement'],
      rows: [
        ['Eweka I', 'c. 1200 AD', 'First Oba of the Oranmiyan dynasty following Ogiso period'],
        ['Oguola', 'Late 13th c.', 'Built early city moats & invited brass master Iguegha from Ile-Ife'],
        ['Ewuare the Great', 'c. 1440–1473', 'Widened Benin avenues, created Edaiken & town chiefs, expanded empire'],
        ['Esigie (+ Queen Idia)', 'Early 1500s', 'Defeated Idah war; named first Iyoba; sent ambassadors to Portugal'],
        ['Ovonramwen Nogbaisi', '1888–1897', 'Resisted British trade intrusion; exiled to Calabar after 1897 sack'],
      ],
    },
    diagram: {
      title: 'Benin Constitutional Check & Balance',
      ascii: `                 [OBA (Sacred Sovereign)]\n           /                |                \\\n[UZAMA (7 Nobles)]  [EGHAEVBO N'OGBE]  [EGHAEVBO N'ORE (Iyase)]\n (Crown-Makers)     (Palace Chiefs)     (Town Chiefs/Commons)`,
      description: 'Three distinct aristocratic and civic councils prevented palace autocracy while sustaining imperial unity.',
    },
    workedExamples: [
      {
        problem: 'Why did Oba Esigie honour his mother Idia with the permanent title "Iyoba of Uselu", whose ivory pendant became Nigeria’s FESTAC ’77 symbol?',
        steps: [
          'Step 1 (Historical Crisis): Around 1515, Benin faced simultaneous rebellion from Oliha/Udo AND full-scale invasion from the northern Attah of Idah.',
          'Step 2 (Queen Idia’s Role): Idia mobilized a fierce strategic army ("Ekaiwe"), raised war supplies, and helped secure decisive Benin victory—earning permanent respect and palace status as first Iyoba.',
        ],
        answer: 'Queen Idia’s strategic leadership helped defeat the Idah invasion (~1515), prompting Oba Esigie to institute the permanent Iyoba (Queen Mother) office.',
      },
      {
        problem: 'Explain how Oba Ewuare’s creation of the Edaiken (crown prince) rule strengthened political stability in Benin.',
        steps: [
          'Step 1: In kingdoms where any royal brother could claim the throne, every king’s death sparked bloody succession civil wars.',
          'Step 2: By naming the eldest surviving son as Edaiken stationed at Uselu, succession rules stayed crystal clear—allowing centuries of steady imperial focus.',
        ],
        answer: 'Primogeniture via the Edaiken title prevented destructive brother-against-brother succession wars.',
      },
    ],
    keyPoints: [
      'Benin transitioned from early Ogiso rulers to the Eweka I Oba dynasty (~1200 AD).',
      'Oba Ewuare the Great fortified Benin City with wide lit streets, massive Iya earthworks, and Edaiken succession.',
      'Benin balanced royal authority across Uzama kingmakers, Palace Chiefs, and Iyase-led Town Chiefs.',
      'Igun Street’s lost-wax brass plaques & Queen Idia ivories stand among humanity’s greatest art treasures.',
      'British troops looted Benin Palace and exiled Oba Ovonramwen in 1897; global restitution efforts continue today.',
    ],
    topicSummary:
      'From Ogiso beginnings through Oba Ewuare’s engineering and Igun brass mastery to 1897 colonial resistance, the Benin Kingdom exemplified urban architecture, constitutional balance, and high art.',
    practiceQuestions: [
      { question: 'Name the earliest royal era before the Oba dynasty in Benin, and identify the first Oba.', answer: 'The Ogiso ("Kings of the Sky") era; Eweka I was the first Oba.', explanation: 'Later Benin preserved both memories respectfully.' },
      { question: 'List three major civic or political reforms introduced by Oba Ewuare the Great.', answer: 'Constructing wide illuminated avenues & inner city moats/walls, establishing the Edaiken (crown prince) primogeniture title, and creating town chief offices.', explanation: 'Transformed Benin into a well-defended West African empire.' },
      { question: 'Distinguish Uzama, Eghaevbo N’Ogbe, and Eghaevbo N’Ore in Benin administration.', answer: 'Uzama = seven hereditary kingmakers; Eghaevbo N’Ogbe = royal palace administrators; Eghaevbo N’Ore = civic town chiefs led by the Iyase.', explanation: 'Balanced court power fairly.' },
      { question: 'What are the Benin Earthworks (Iya), and why were they built?', answer: 'Massive interconnected earthen ditches and ramparts spanning thousands of kilometres built for boundary demarcation and military defense.', explanation: 'Stand among the world’s largest ancient human-built earthworks.' },
      { question: 'Who was Queen Idia, and why is her ivory mask famous worldwide?', answer: 'Warrior-mother of Oba Esigie honoured as first Iyoba after helping defeat Idah; her 16th-century carved ivory pendant became the official emblem of FESTAC ’77.', explanation: 'Demonstrates vital women’s political power in pre-colonial Nigeria.' },
      { question: 'Summarize what caused and happened during the 1897 British Benin Expedition.', answer: 'British commercial rivalry and Acting Consul Phillips’s unpermitted entry during sacred Igue rites sparked an ambush; Britain sacked Benin, looted thousands of bronzes, and exiled Oba Ovonramwen to Calabar.', explanation: 'Marked formal British colonization of Edo territory.' },
    ],
  },
  {
    id: 'ng-history-t1-s5',
    levelId: 'sss',
    subjectId: 'ng-history',
    term: 'First Term',
    order: 6,
    title: 'Kanem-Borno Empire Overview',
    summary:
      'Lake Chad basin empire (9th–19th c.), Sayfawa Dynasty (Mai), Islam’s arrival under Mai Hume, Dunama Dabbalemi, Idris Alooma’s military/judicial reforms, and El-Kanemi defense against Sokoto.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Long before modern boundaries crossed Lake Chad, ONE remarkable dynasty—the Sayfawa Mais of Kanem-Borno—reigned for nearly ONE THOUSAND consecutive years from the 9th century to 1846! Sitting astride the central Sahara gateway linking Bornu directly to Tripoli and Cairo, Kanem-Borno pioneered cavalry armies, Sharia law courts, Quranic scholarship, and early Ottoman firearms diplomacy across West Africa.',
    definitions: [
      { term: 'Kanem-Borno Empire', meaning: 'Long-lived Islamic empire in the Lake Chad basin (Kanem east of Lake Chad, later shifting southwest to Bornu/Ngazargamu in modern Borno/Yobe).' },
      { term: 'Sayfawa Dynasty & Mai', meaning: 'Royal dynasty ruling Kanem-Borno for roughly a millennium under the sovereign title "Mai" (king), guided by the Nokena council.' },
      { term: 'Mai Idris Alooma (c. 1571–1603)', meaning: 'Greatest Bornu emperor who imported Turkish/Ottoman musketeers, built brick mosques, standardized weights/measures, and expanded Bornu’s golden age.' },
      { term: 'Ngazargamu', meaning: 'Permanent fortified mud-brick capital west of Lake Chad built by Mai Ali Gaji (~1472) after Sayfawa shifted out of troubled Kanem.' },
      { term: 'Shehu Al-Kanemi', meaning: 'Brilliant 19th-century Islamic jurist and military savior who defended Bornu against Fulani jihadists and started the Shehu dynasty.' },
    ],
    formulas: [
      { label: 'Empire Geographic Shift', expression: 'Phase 1: Kanem (East of Lake Chad, capital Njimi)  --Bulala Wars-->  Phase 2: Bornu (West of Lake Chad, capital Ngazargamu)', notes: 'Wait: Moving southwest onto fertile Bornu plains near Yobe river secured rich agriculture + Saharan salt/horse trade!' },
      { label: 'Borno State Architecture', expression: 'Mai (Divine/Islamic Ruler)  +  Nokena (Council of Princes/Queens/Generals)  +  Qadi (Islamic Judges) + Ribats', notes: 'Wait: The Magira (Queen Mother) and Gumsu (Senior Wife) wielded immense veto and fief authority inside Bornu!' },
    ],
    sections: [
      {
        heading: 'Sayfawa Longevity, Islam, and Move from Kanem to Bornu',
        paragraphs: [
          'Founded around Lake Chad around 800 AD, Kanem grew rich controlling the central Kawar oasis salt and Fezzan-Tripoli trade route. Around 1085, Mai Umme Jilmi embraced Islam formally—linking Borno scholars to Al-Azhar University in Cairo (which even hosted a Borno hostel, Riwaq al-Barnawi!).',
          'Under Mai Dunama Dabbalemi (13th century), Kanem fielded 40,000 cavalry horsemen, though internal Bulala wars later forced Mai Ali Gaji (1470–1503) to move the throne westward across Lake Chad—building Ngazargamu as Bornu’s thriving intellectual and trade hub.',
        ],
      },
      {
        heading: 'Mai Idris Alooma’s Golden Reforms and El-Kanemi’s Survival',
        paragraphs: [
          'Bornu peaked under Mai Idris Alooma (1571–1603), chronicled warmly by scholar Ahmad ibn Furtu: Alooma deployed Turkish-trained musketeers, used large transport boats on the Yobe River, constructed permanent baked-brick mosques, enforced Sharia Qadi courts over harsh local customs, and cleared unsafe highway bandits.',
          'Centuries later in 1808, when Fulani jihad forces sacked Ngazargamu, brilliant scholar Muhammad al-Amin al-Kanemi rallied Kanembu defenders, debated Sultan Bello via scholarly letters, saved Borno’s independence, and eventually founded Kukawa under the Shehu title still respected in Maiduguri today!',
        ],
      },
    ],
    typesList: [
      { name: 'Trade & Cavalry Power', description: 'Exported ostrich feathers, kola, hides, & captives; imported Barbary horses, textiles & salt.', example: 'Kawari-Tripoli highway longest direct Saharan crossing.' },
      { name: 'Palace & Queen Power', description: 'Nokena ruling council included Queen Mother (Magira) & senior royal women holding territorial estates.', example: 'Magira Aisa guided young Idris Alooma safely.' },
      { name: 'Scholarship & Jurisprudence', description: 'Ajami Kanuri writing, Arabic poetry, Sharia Qadi judges, and Cairo embassy links.', example: 'Shehu El-Kanemi challenged Sokoto using Quranic law.' },
    ],
    characteristics: [
      'Sayfawa Dynasty ranks among the longest continuous dynasties in world history (~1,000 years).',
      'First Nigerian state to establish formal diplomatic links with Cairo, Tunis, and Tripoli.',
      'Earliest Nigerian army to adopt imported Ottoman muskets and armoured cavalry.',
      'Prominent female royal participation via Magira (Queen Mother) and Magara (King’s Sister).',
    ],
    advantages: [
      'Strategic Lake Chad trade position enriched Ngazargamu with horses, weapons, and scholars.',
      'Idris Alooma’s standardized justice and safe roads spurred multi-ethnic commerce.',
      'El-Kanemi preserved Borno sovereignty peacefully through scholarship plus defense.',
    ],
    disadvantages: [
      'Periodic severe Lake Chad droughts and desert raids squeezed pasturelands.',
      'Rivalries with eastern Bulala princes drained centuries of army resources.',
      '1893 invasion by Sudanese warlord Rabeh ibn Fadlallah devastated Kukawa just before European partition.',
    ],
    table: {
      title: 'Key Rulers of Kanem-Borno Empire',
      headers: ['Ruler / Figure', 'Period', 'Milestone'],
      rows: [
        ['Mai Umme Jilmi', 'c. 1085–1097', 'Accepted Islam formally as state religion in Kanem'],
        ['Mai Dunama Dabbalemi', '1210–1248', 'Built huge cavalry empire & Bornu hostel in Cairo'],
        ['Mai Ali Gaji', '1470–1503', 'Founded permanent Ngazargamu capital in Bornu'],
        ['Mai Idris Alooma', '1571–1603', 'Golden age: Turkish muskets, brick mosques, Qadi courts'],
        ['Shehu Al-Kanemi', '1810s–1837', 'Saved Borno against Sokoto Jihad; built Kukawa'],
      ],
    },
    diagram: {
      title: 'Central Trans-Saharan Trade & Borno Shift',
      ascii: `Tripoli / Cairo <--(Horses, Muskets, Salt)-- [KAWAR OASIS]\n                                                   |\n       [NGAZARGAMU (Bornu West)] <--Shift-- [NJIMI (Kanem East)]`,
      description: 'Shifting capital west from Njimi to Ngazargamu kept Bornu anchored firmly on Lake Chad’s trade terminus toward North Africa.',
    },
    workedExamples: [
      {
        problem: 'Explain TWO ways Mai Idris Alooma modernized Bornu’s army and justice system compared with earlier rulers.',
        steps: [
          'Military Innovation: Alooma obtained firearms (matchlock muskets) and Turkish military instructors via Tripoli—giving Bornu decisive firepower superiority over bow-and-spear rivals.',
          'Judicial & Civic Innovation: He appointed independent Qadi Islamic judges to replace arbitrary village chiefs, unified weights/measures in markets, and built durable fired-brick mosques.',
        ],
        answer: 'Alooma introduced Ottoman muskets/training for superior defense and decentralized fair Sharia Qadi courts alongside brick mosques and safe trade roads.',
      },
      {
        problem: 'How did Shehu Al-Kanemi defend Borno both militarily AND intellectually during the 1808–1812 crisis?',
        steps: [
          'Step 1 (Military): Reorganized fast Kanembu spearmen and cavalry after Ngazargamu fell, driving invaders back.',
          'Step 2 (Intellectual Diplomacy): Wrote famous scholarly letters to Usman dan Fodio & Muhammad Bello proving Bornu was ALREADY an observant Muslim prayer state—removing religious legitimacy for attacking fellow Muslims!',
        ],
        answer: 'Combined fierce Kanembu defense with Islamic legal debate proving Borno was already a pious Muslim state.',
      },
    ],
    keyPoints: [
      'Kanem-Borno’s Sayfawa Dynasty lasted nearly 1,000 years (~9th c.–1846) around Lake Chad.',
      'Mai Umme Jilmi embraced Islam (~1085); Mai Ali Gaji built Ngazargamu west of Lake Chad (~1472).',
      'Mai Idris Alooma led Borno’s 16th-century zenith with Ottoman muskets, Qadi courts, and diplomatic ties.',
      'Royal women like the Magira (Queen Mother) held real estate and cabinet power in the Nokena.',
      'Shehu Al-Kanemi rescued Borno in the early 1800s and relocated authority to Kukawa.',
    ],
    topicSummary:
      'Anchored on Lake Chad’s Saharan gateway, Kanem-Borno sustained a millennium of Islamic scholarship, constitutional queen-council governance, and early firearm modernization.',
    practiceQuestions: [
      { question: 'Name the two main geographical halves of Kanem-Borno and the capital city of each.', answer: 'Kanem (east of Lake Chad, capital Njimi) and Bornu (west of Lake Chad, capital Ngazargamu—later Kukawa under El-Kanemi).', explanation: 'Internal Bulala conflicts prompted the westward move.' },
      { question: 'State three achievements of Mai Idris Alooma that made his reign Bornu’s golden age.', answer: 'Imported Turkish muskets and instructors, established impartial Sharia Qadi courts, built fired-brick mosques, and cleared bandit-ridden highways.', explanation: 'Chronicled carefully by Imam Ahmad ibn Furtu.' },
      { question: 'Explain the important constitutional role of the Magira and Nokena in Bornu government.', answer: 'The Nokena was the sovereign advisory council, while the Magira (Queen Mother) held major fiefs, guided crown regencies, and checked royal excesses.', explanation: 'Shows strong institutionalized female political clout.' },
      { question: 'Why was Bornu’s control of the Kawar Oasis route vital to its wealth?', answer: 'It monopolized direct Sahara trade exchanging Borno leather, ostrich feathers, and goods for North African horses, salt, textiles, and firearms.', explanation: 'Cavalry horses sustained Borno’s military reach.' },
      { question: 'How did Shehu Al-Kanemi challenge Sokoto Jihad leaders after 1808?', answer: 'Both by rallying Borno troops defensively and sending eloquent Islamic legal letters arguing Muslims should not wage jihad against an existing prayer-observing Islamic state.', explanation: 'Preserved Borno’s independence into the colonial period.' },
      { question: 'Which dynasty ended in 1846 after roughly a thousand years of continuous rule in Lake Chad?', answer: 'The Sayfawa Dynasty.', explanation: 'Replaced officially by Shehu Umar of the El-Kanemi house.' },
    ],
  },
  {
    id: 'ng-history-t1-s6',
    levelId: 'sss',
    subjectId: 'ng-history',
    term: 'First Term',
    order: 7,
    title: 'Hausa City-States (Daura, Kano, Katsina)',
    summary:
      'Bayajidda & Hausa Bakwai origins, autonomous city-states (Kano textiles/groundnuts, Katsina learning, Zazzau/Zaria Queen Amina, Gobir warfare), Sarkin administration, and pre-jihad economy.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Think of ancient Athens or Venice—never one single emperor, yet dozens of proud walled trading cities gleaming with leather tanneries, indigo dye-pits, and dusty Saharan camel caravans! Across northern Nigeria, the Hausa Bakwai ("Seven Original Hausa States": Daura, Kano, Rano, Katsina, Zazzau, Gobir, Biram) grew into bustling walled hubs of crafts, commerce, and fierce rivalry.',
    definitions: [
      { term: 'Hausa Bakwai', meaning: 'Seven legitimate foundational Hausa kingdoms remembered in the Bayajidda legend: Daura, Kano, Katsina, Zazzau (Zaria), Gobir, Rano, and Garun Gabas (Biram).' },
      { term: 'Banza Bakwai', meaning: 'Seven neighbouring non-Hausa states sharing cultural/trade ties in legend: Kebbi, Zamfara, Gwari, Jukun, Nupe, Yauri, and Ilorin (or Yawuri).' },
      { term: 'Sarki & Madawaki / Galadima', meaning: 'Sarki was the sovereign city-state King; Madawaki commanded cavalry armies while Galadima governed palace/civic administration.' },
      { term: 'Queen Amina of Zazzau (16th c.)', meaning: 'Famous warrior-queen of Zaria who led cavalry campaigns expanding Zazzau dominance and erected famous defensive mud walls ("Ganuwar Amina").' },
      { term: 'Kano Chronicle & Muhammad Rumfa', meaning: 'Arabic manuscript recording Kano’s kings; Sarki Rumfa (1463–1499) expanded Kurmi Market, walled Kano city, and invited Muslim jurist Al-Maghili.' },
    ],
    formulas: [
      { label: 'Hausa Bakwai Economic Specialization', expression: 'Kano & Rano (Indigo/Textiles/Trade)  |  Katsina (Scholarship/Merchants)  |  Gobir (Border Guard)  |  Zazzau (Southern Trade/Cavalry)', notes: 'Wait: Memorize WHICH state played WHICH historic economic/defense role in legend!' },
      { label: 'City-State Revenue Base', expression: 'Kudin Kasa (Land Tax)  +  Jangali (Cattle Tax)  +  Kudin Kasuwa (Market Tolls)  =  Walled State Treasury', notes: 'Heavy taxation on poor Hausa peasants ("Talakawa") later sparked deep resentment tapped by the 1804 Jihad!' },
    ],
    sections: [
      {
        heading: 'Bayajidda Tradition, Sarauta Titles, and Walled Cities',
        paragraphs: [
          'Tradition links Hausa kingship to Daura’s heroic queen Daurama and Bayajidda (Abuyazidu) who slew the sacred well-blocking snake Sarki—symbolizing historic synthesis between local matrilineal lineages and incoming Saharan state-builders.',
          'Unlike centralized Borno, Hausa states stayed fiercely independent rivals—often warring against one another! Each walled city ("Birni") featured thick clay gates, an inner Sarki palace, and title hierarchies: Galadima (civil chief), Madawaki (army general), Waziri (chief minister), Ma’aji (treasurer), and Alkali (Islamic judge).',
        ],
      },
      {
        heading: 'Kano Prosperity, Queen Amina, and Scholars of Katsina',
        paragraphs: [
          'Under Sarki Muhammad Rumfa (1463–1499), Kano boomed with Kofar Mata indigo dye-pits, prized Moroccan red goatskin leather ("Moroccan leather" actually exported from Kano across the Sahara!), Kurmi international market, and Al-Maghili’s constitutional treatise "Obligations of Princes".',
          'Katsina rivalled Timbuktu in Islamic scholarship and hospitality; meanwhile Zazzau’s legendary 16th-century Queen Amina built extensive town walls ("Ganuwar Amina") securing trade routes southward toward Nupe and Kwararafa.',
        ],
      },
    ],
    typesList: [
      { name: 'Hausa Bakwai (True Seven)', description: 'Daura (spiritual mother), Kano, Katsina, Zazzau, Gobir, Rano, Biram.', example: 'Kano & Katsina were premier Saharan markets.' },
      { name: 'Sarauta Governance Council', description: 'Sarki advised by Galadima, Madawaki, Waziri, Sarkin Bai, Magaji.', example: 'Urban walled security ("Birni") sheltered farms inside walls.' },
      { name: 'Craft & Caravan Guilds', description: 'Indigo weavers/dyers, leather tanners, blacksmiths, kola/salt brokers.', example: 'Asante kola nuts traded for Kano textiles.' },
    ],
    characteristics: [
      'Autonomous rival walled city-states sharing Hausa language and Sarauta culture rather than one empire.',
      'Islam spread mainly among kings and urban traders from the 14th century while rural farmers mixed traditional bori rites.',
      'Massive mud city walls (Birni) guarded farms, wells, and cattle inside during siege.',
      'Artisan guilds—tanners, weavers, smiths—made Kano and Katsina wealthy manufacturing exporters.',
    ],
    advantages: [
      'Specialized city economies (Kano leather, Katsina schools, Zaria southern hubs) spurred vibrant commerce.',
      'Al-Maghili’s legal guidance planted early literate Arabic administration in Kano & Katsina.',
      'Giant walled Birni layouts protected artisans and livestock during wars.',
    ],
    disadvantages: [
      'Constant inter-state wars (Kano vs Katsina, Gobir vs Zamfara) weakened defense against outside armies.',
      'Excessive Jangali cattle taxes and corrupt bribes oppressed poor peasant farmers (Talakawa).',
      'Superficial "mixed Islam" among rulers created the exact moral crisis leading to the 1804 Sokoto Jihad.',
    ],
    table: {
      title: 'Roles of Leading Hausa Bakwai States',
      headers: ['State', 'Famous Ruler / Feature', 'Primary Economic / Political Role'],
      rows: [
        ['Daura', 'Queen Daurama & Bayajidda well', 'Spiritual ancestral senior sister of all Hausa states'],
        ['Kano', 'Sarki Muhammad Rumfa & Kurmi Market', 'Premier textile dyeing, leathercraft & Saharan commerce hub'],
        ['Katsina', 'Dan Marina & Dan Masani scholars', 'Northern commercial center & Islamic learning hub'],
        ['Zazzau (Zaria)', 'Warrior Queen Amina', 'Secured southern trade routes & defensive town walls'],
        ['Gobir', 'Sarkin Gobir Yunfa', 'Fierce northern warrior border state & final Jihad catalyst'],
      ],
    },
    diagram: {
      title: 'Sarauta Governance & Taxation Flow',
      ascii: `      [SARKIN (King)] <---> [Waziri / Galadima / Madawaki / Alkali]\n             |\n[Urban Guilds & Kurmi Market Tolls]  +  [Talakawa Land Tax + Fulani Cattle Jangali]`,
      description: 'Titled palace ministers administered justice, taxes, and cavalry defense around fortified city walls.',
    },
    workedExamples: [
      {
        problem: 'Why did North African and European buyers call fine red goatskin exported from northern Nigeria "Moroccan Leather" for centuries?',
        steps: [
          'Step 1 (Production): Skilled Hausa leather tanners in Kano and Katsina cured and dyed exquisite red goatskins locally.',
          'Step 2 (Trade Route Distortion): Trans-Saharan camel caravans carried those dyed Kano hides northward to Fez and Tangier ports in Morocco before European ships bought them—mistakenly naming the product after its final North African port!',
        ],
        answer: 'Kano/Katsina artisans tanned and dyed the prized leather, while Saharan caravans exported it through Moroccan ports where Europeans named it "Moroccan leather".',
      },
      {
        problem: 'Explain why the Hausa states NEVER united into a single empire like Kanem-Borno before 1804.',
        steps: [
          'Step 1: Each state controlled distinct fertile plains, walled markets, and independent revenue streams—fostering intense commercial rivalry (especially Kano vs Katsina).',
          'Step 2: Border wars (Gobir vs Katsina/Zamfara) drained trust until the 1804 Sokoto Jihad unified them under one Emirate Caliphate.',
        ],
        answer: 'Intense trade rivalry, walled autonomy, and frequent inter-state wars kept them separate city-states until the 1804 Jihad.',
      },
    ],
    keyPoints: [
      'Hausa Bakwai ("True Seven"): Daura, Kano, Katsina, Rano, Zazzau, Gobir, and Biram.',
      'Autonomous walled city-states (Birni) thrived on artisan guilds, leatherwork, indigo dyeing, and Saharan trade.',
      'Sarki Muhammad Rumfa modernized Kano (Kurmi Market, walls, Al-Maghili governance); Queen Amina expanded Zazzau.',
      'Katsina excelled in Islamic scholarship and commercial peace.',
      'Inter-state warfare and heavy taxes paved the way for Usman dan Fodio’s 1804 unification.',
    ],
    topicSummary:
      'Independent Hausa Bakwai city-states built thriving walled manufacturing and Saharan caravan economies governed by Sarauta councils before their 19th-century unification.',
    practiceQuestions: [
      { question: 'List all seven original Hausa Bakwai states.', answer: 'Daura, Kano, Katsina, Rano, Zazzau (Zaria), Gobir, and Garun Gabas (Biram).', explanation: 'Tradition traces their founding lineages to Bayajidda’s descendants.' },
      { question: 'State three key reforms of Kano’s Sarki Muhammad Rumfa (1463–1499).', answer: 'Expanded Kano city walls & Kurmi Market, invited scholar Al-Maghili to guide Islamic governance, and introduced royal administration titles.', explanation: 'Kano rose into West Africa’s top textile/leather metropolis.' },
      { question: 'Who was Queen Amina of Zazzau, and why is her name preserved in city walls?', answer: '16th-century warrior-queen of Zaria famous for expanding Zazzau’s reach and constructing defensive clay town walls ("Ganuwar Amina").', explanation: 'Demonstrates high female military and political leadership.' },
      { question: 'What taxes funded Hausa city-state treasuries, and how did abuse affect stability?', answer: 'Land tax (Kudin Kasa), cattle tax (Jangali), and market/craft tolls; arbitrary over-taxation angered farmers and Fulani herders alike.', explanation: 'Fuelled popular grassroots backing for the 1804 reform.' },
      { question: 'State the duties of Madawaki, Galadima, and Alkali in Hausa Sarauta rule.', answer: 'Madawaki commanded military cavalry; Galadima oversaw civil/palace administration; Alkali served as Sharia magistrate.', explanation: 'Clean specialization supported large urban centres.' },
      { question: 'Distinguish Hausa Bakwai from Banza Bakwai with two examples each.', answer: 'Hausa Bakwai = core seven Hausa kingdoms (Kano, Daura); Banza Bakwai = seven neighbouring allied states culturally/economically linked (Kebbi, Nupe, Ilorin, Jukun).', explanation: 'Highlights deep northern-middle belt interconnection.' },
    ],
  },
  {
    id: 'ng-history-t1-s7',
    levelId: 'sss',
    subjectId: 'ng-history',
    term: 'First Term',
    order: 8,
    title: 'First Term Pre-Colonial Synthesis: Trade & Links',
    summary:
      'Reviewing pre-1500 Nigerian civilizations (Nok, Igbo-Ukwu, Ife, Benin, Kanem-Borno, Hausa Bakwai), comparative politics, crafts, and North-South inter-group economic unity.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Did pre-colonial Nigerians live as isolated hostile strangers before colonial rail tracks crossed the Niger?! Every artifact we studied across Term 1—Nok iron hoes, Igbo-Ukwu’s Saharan beads, Ile-Ife’s brass links to Benin, Borno horses traded southward, and Kano cloth carried toward forest markets—proves Nigerians traded, borrowed skills, and intermarried for centuries!',
    definitions: [
      { term: 'Inter-Group Relations', meaning: 'Peaceful commercial, diplomatic, religious, artistic, and marriage exchanges linking distant Nigerian kingdoms before colonial conquest.' },
      { term: 'North-South Complementarity', meaning: 'Natural ecological trade bond swapping Northern Savannah goods (cattle, leather, onions, natron salt, horses) for Southern Forest goods (kola nut, palm oil, ivory, seafood).' },
      { term: 'Centralized vs Non-Centralized Polities', meaning: 'Centralized kingdoms concentrated authority under kings/councils (Benin Oba, Borno Mai, Hausa Sarki); segmentary societies governed via village councils/age-grades.' },
      { term: 'Niger-Benue Confluence', meaning: 'Strategic river crossroads around Lokoja uniting canoes from Northern savannah, Eastern forest, and Western Yoruba states.' },
      { term: 'Indigenous Metallurgy', meaning: 'Homegrown African iron, copper, and leaded-bronze/zinc-brass mastery flourishing across Taruga, Igbo-Ukwu, Ife, and Benin.' },
    ],
    formulas: [
      { label: 'Pre-Colonial National Integration Chain', expression: 'Savannah Produce (Cattle/Natron/Leather)  <===Niger-Benue===>  Forest Produce (Kola/Palm Oil/Ivory/Salt)', notes: 'Wait: No region was 100% self-sufficient—every climate zone relied on its neighbours’ harvests and artisans!' },
      { label: 'Chronological Heritage Timeline', expression: 'Nok (~900 BC–200 AD)  ->  Kanem-Borno (~800+) & Igbo-Ukwu (~850)  ->  Ife (~1000–1450)  ->  Benin & Hausa (~1400s+)', notes: 'Memorizing this exact chronological sequence avoids timeline mix-ups on WAEC/JAMB essays!' },
    ],
    sections: [
      {
        heading: 'Comparing Governance, Art, and Economy Across Early States',
        paragraphs: [
          'Compare all five Term 1 centers cleanly: Nok stood out for early iron smelting and terracotta; Igbo-Ukwu for 9th-century leaded bronze and priestly trade; Ile-Ife for classical brass naturalism and sacred Oduduwa prestige; Benin for monumental Iya moats, primogeniture Edaiken rule, and guild plaques; and Borno/Hausa for Islamic literacy, cavalry armies, and Saharan commerce.',
          'Crucially, ideas crossed boundaries freely: Ile-Ife taught brass casting to Benin, Kanuri-Hausa traders settled peacefully along trade towns southward ("Zango"), and Yoruba/Nupe/Edo words share deep Niger-Congo linguistic cousins!',
        ],
      },
      {
        heading: 'How Ecology Drove Peaceful Nigerian Interdependence',
        paragraphs: [
          'Geography turned diversity into cooperation: Northern cattle thrived free of tsetse-fly rainforest sleeping sickness while Southern forest canopies grew bitter kola nuts prized by Muslim hosts—driving steady north-south caravan and Niger River canoe traffic!',
          'Recognizing this ancient shared economic backbone prepares us for Term 2’s study of Oyo’s constitution, Igbo village democracy, Niger Delta city-states, Sokoto Caliphate, and Atlantic trade shifts.',
        ],
      },
    ],
    typesList: [
      { name: 'Chronological Anchor Eras', description: 'Iron Age Nok -> 9th c. Igbo-Ukwu/Kanem -> Classical Ife -> Imperial Benin & Hausa Bakwai.', example: 'Continuous indigenous innovation over 2,500+ years.' },
      { name: 'Shared Economic Corridors', description: 'Niger/Benue River canoes + overland donkey/camel Zango relay stations.', example: 'Kano textiles exchanged cleanly for Yoruba/forest kola nuts.' },
      { name: 'Artistic Media Evolution', description: 'Fired terracotta (Nok) -> Leaded Bronze (Igbo-Ukwu) -> Copper/Zinc-Brass (Ife & Benin).', example: 'Demonstrates unbroken high craftsmanship.' },
    ],
    characteristics: [
      'Ecological differences between Savannah and Forest naturally stimulated peaceful complementary trade.',
      'Pre-colonial migrations and royal marriage alliances linked Benin, Ife, Nupe, Igala, and Bornu.',
      'Artisans enjoyed structured guild prestige (taruga smiths, igbo-ukwu casters, igun street, kano dyers).',
      'Historical evidence disproves myths that Nigerian peoples never interacted until 1914.',
    ],
    advantages: [
      'Natural North-South commodity complementarity enriched farmers, tanners, potters, and fishermen alike.',
      'Artistic and constitutional exchanges strengthened neighbouring kingdoms creatively.',
      'Understanding deep shared roots strengthens modern Nigerian national cohesion.',
    ],
    disadvantages: [
      'Over-competition over trade tolls triggered regional wars (e.g., Kano vs Katsina, later Nupe/Oyo shifts).',
      'Relying purely on oral memory in some areas left gaps compared with Kano/Borno Arabic chronicles.',
      'Expanding Atlantic firearms & slave demands later distorted peaceful ancient trade corridors.',
    ],
    table: {
      title: 'Term 1 Pre-Colonial Centers Side-by-Side Comparison',
      headers: ['Center', 'Peak Era', 'Signature Craft / Feature', 'Trade / External Link'],
      rows: [
        ['Nok Culture', '~900 BC–200 AD', 'Hollow terracotta heads & Taruga iron furnaces', 'Central Nigerian iron farming spread'],
        ['Igbo-Ukwu', '~850 AD', 'Lost-wax leaded bronze roped pot & burial relics', 'Saharan/Asian beads for ivory & forest goods'],
        ['Ile-Ife', '11th–15th c.', 'Naturalistic brass/copper heads & potsherd floors', 'Segi glass beads; royal ties to Oyo & Benin'],
        ['Benin Kingdom', '13th–19th c.', '16,000 km Iya moats, brass plaques, Uzama/Town chiefs', 'Early Portugal alliance; regional Edo dominance'],
        ['Kanem-Borno & Hausa', '9th–19th c.', 'Sayfawa 1,000-yr throne, Alooma muskets, Kano leather', 'Direct Sahara links to Tripoli & Cairo'],
      ],
    },
    diagram: {
      title: 'Pre-Colonial North-South Nigerian Trade Exchange',
      ascii: `[NORTH: Hausa Bakwai & Kanem-Borno]  --> Sends: Cattle, Hides, Natron Salt, Onions, Textiles\n                ^\n                |  (Shared Niger-Benue River & Overland Caravan Zangos)\n                v\n[SOUTH: Ife, Benin, Igbo, Niger Delta] --> Sends: Kola Nuts, Palm Oil, Smoked Fish, Ivory, Sea Salt`,
      description: 'Pre-colonial Nigerian zones functioned as mutually dependent trading partners centuries before modern amalgamation.',
    },
    workedExamples: [
      {
        problem: 'Arrange these four Nigerian historical milestones in strict chronological order from earliest to latest: (1) Mai Idris Alooma’s Bornu reign, (2) Nok iron furnaces at Taruga, (3) Igbo-Ukwu buried bronze relics, (4) Founding of Benin’s Eweka dynasty.',
        steps: [
          '1st: Nok iron furnaces at Taruga (~500 BC).',
          '2nd: Igbo-Ukwu leaded bronze relics (~850 AD).',
          '3rd: Eweka I dynasty in Benin (~1200 AD).',
          '4th: Mai Idris Alooma’s Bornu golden age (1571–1603 AD).',
        ],
        answer: 'Taruga/Nok (~500 BC) -> Igbo-Ukwu (~850 AD) -> Eweka/Benin (~1200 AD) -> Idris Alooma (1571 AD).',
      },
      {
        problem: 'Cite THREE concrete historical facts disproving the claim that pre-colonial Northern and Southern Nigeria had zero contact before 1914.',
        steps: [
          'Fact 1 (Archaeological Trade): 100,000+ Saharan/Mediterranean glass beads reached 9th-century Igbo-Ukwu in Anambra.',
          'Fact 2 (Commodity Exchange): Hausa/Borno merchants regularly traded cattle, natron, and Kano dyed cloth for Yoruba/forest kola nuts and Benin pepper.',
          'Fact 3 (Linguistic & Diplomatic Ties): Edo/Yoruba/Igala/Nupe shared royal traditions and Benue-Niger river canoe trade long predated British rule.',
        ],
        answer: '9th-century imported beads at Igbo-Ukwu, sustained cattle-for-kola North-South commerce, and Niger-Benue diplomatic/cultural links.',
      },
    ],
    keyPoints: [
      'Term 1 spans 2,500+ years: Nok (~900 BC) -> Igbo-Ukwu (~850 AD) -> Classical Ife -> Benin & Hausa/Borno peaks.',
      'Indigenous metallurgy excelled across Taruga iron, Igbo-Ukwu leaded bronze, and Ife/Benin zinc-brass.',
      'Distinct ecosystems (Savannah cattle/natron vs Forest kola/palm oil/ivory) forged durable North-South trade.',
      'Oral traditions, royal guilds, Arabic chronicles, and radiocarbon archaeology corroborate Nigerian history.',
      'Pre-colonial Nigerian societies evolved sophisticated governance long before European intervention.',
    ],
    topicSummary:
      'Reviewing Nok, Igbo-Ukwu, Ile-Ife, Benin, Kanem-Borno, and Hausa Bakwai reveals two millennia of indigenous technology, constitutional ingenuity, and North-South Nigerian interdependence.',
    practiceQuestions: [
      { question: 'Compare the primary metal alloys characterizing Nok, Igbo-Ukwu, and Benin/Ife craftsmanship.', answer: 'Nok excelled in fired clay terracotta and forged iron; Igbo-Ukwu cast leaded bronze and pure copper; Ife/Benin mastered zinc-brass and copper.', explanation: 'Showcases evolving metallurgical mastery across millennia.' },
      { question: 'Give four commodities traded north-to-south vs south-to-north across pre-colonial Nigeria.', answer: 'North -> South: cattle, leather, natron salt, Kano dyed textiles; South -> North: kola nuts, palm oil, ivory, smoked sea fish.', explanation: 'Tsetse-fly rainforest limits cattle herding, creating natural interdependence.' },
      { question: 'Why was the Niger-Benue Confluence geographically vital to early Nigerian states?', answer: 'Natural river junction linking Hausa/Nupe/Borno traders smoothly with Igala, Igbo, and Niger Delta canoe networks.', explanation: 'Reduced overland transport costs for heavy salt and iron.' },
      { question: 'Rank from oldest to newest: Classical Ife Art, Nok Culture, 1897 Benin Expedition, Igbo-Ukwu Treasures.', answer: 'Nok Culture (~900 BC) -> Igbo-Ukwu (~850 AD) -> Classical Ife (~1000–1450 AD) -> 1897 Benin Expedition.', explanation: 'Accurate timelines anchor strong WAEC essays.' },
      { question: 'Explain one major constitutional similarity between Benin’s Oba system and Bornu’s Mai system.', answer: 'Both balanced a sacred sovereign king with structured aristocratic advisory councils and influential royal women (Iyoba in Benin; Magira in Bornu).', explanation: 'Countered unchecked one-man dictatorship.' },
      { question: 'Why is Term 1’s archaeological record valuable in fighting colonial stereotypes?', answer: 'Scientific carbon-14 dates prove independent African iron smelting, 9th-century lost-wax bronze, glassmaking, and vast urban walls centuries before European arrival.', explanation: 'Grounds national pride in peer-reviewed historical science.' },
    ],
  },
];
