import type {ExtraSubjectTopic, Term} from '../../types';

function makeCrsChapter(
  id: string,
  term: Term,
  order: number,
  title: string,
  summary: string,
  bibleRef: string,
  intro: string,
  definitions: Array<{term: string; meaning: string}>,
  storyPoints: string[],
  lessons: string[],
  example: {problem: string; steps: string[]; answer: string},
  questions: Array<{question: string; answer: string; explanation?: string}>
): ExtraSubjectTopic {
  return {
    id,
    levelId: 'jss',
    subjectId: 'ng-crs',
    term,
    order,
    title,
    summary,
    readMinutes: 12,
    introduction: `${intro}\n\nScripture Reading: ${bibleRef}. Study each key meaning, the main Bible events, the moral lessons, and the revision questions carefully so you can answer both class tests and WAEC/BECE exam questions clearly.`,
    definitions,
    formulas: [{label: 'Key Bible Reference', expression: bibleRef}],
    sections: [
      {
        heading: 'Bible Account and Step-by-Step Explanation',
        paragraphs: storyPoints,
      },
      {
        heading: 'Applying the Teaching in Daily Nigerian Life',
        paragraphs: [
          `This account from ${bibleRef} speaks directly to students, families, and leaders today. God cares about our thoughts, honesty, friendships, and obedience—not merely outward religious words.`,
        ],
        bullets: lessons,
      },
    ],
    typesList: [
      {name: 'Biblical / Historical Account', description: `Key facts, names, places, and events recorded in ${bibleRef}.`},
      {name: 'Spiritual & Moral Significance', description: 'Timeless lessons about God’s character and righteous living drawn from the story.'},
    ],
    characteristics: [
      'Shows God’s justice alongside His mercy and faithfulness.',
      'Teaches clear personal responsibility for every choice we make.',
      'Encourages humble obedience, prayer, and love for others.',
    ],
    advantages: [
      'Following this biblical principle builds trust, peace, and God’s blessing in homes and schools.',
      'Helps young Christians overcome jealousy, peer pressure, fear, and dishonesty.',
    ],
    disadvantages: [
      'Ignoring God’s guidance leads to broken relationships, regret, and harmful consequences.',
    ],
    causes: ['Human choices between obeying God faithfully or following selfish desires.'],
    effects: ['Faithful obedience brings growth, peace, and deliverance; disobedience brings hardship and discipline.'],
    table: {
      title: `Key Study Summary: ${title}`,
      headers: ['Term / Concept', 'Meaning / Significance'],
      rows: definitions.map((d) => [d.term, d.meaning]),
    },
    notes: storyPoints,
    workedExamples: [example],
    moralLessons: lessons,
    keyPoints: [
      `Primary Scripture: ${bibleRef}.`,
      ...storyPoints.slice(0, 3),
      ...lessons.slice(0, 2),
    ],
    topicSummary: `In "${title}" (${bibleRef}), ${summary} Remember the key terms, the sequence of events, and how to practice obedience, humility, honesty, and forgiveness in everyday life.`,
    practiceQuestions: questions,
  };
}

export const CRS_EXTRA_CHAPTERS: ExtraSubjectTopic[] = [
  // ---- FIRST TERM (6 more chapters → 4 existing + 6 = 10 topics!) ----
  makeCrsChapter(
    'ng-crs-1e',
    'First Term',
    5,
    'Cain and Abel: Jealousy, Anger and Responsibility (Genesis 4)',
    'Learn how offerings, jealousy, unchecked anger, and God’s call to be "our brother’s keeper" shape family peace.',
    'Genesis 4:1–16',
    'Cain and Abel were the first two sons born to Adam and Eve. Their story shows how jealousy and uncontrolled anger can destroy even a close family when we refuse to listen to God’s warning.',
    [
      {term: 'Sacrifice / Offering', meaning: 'A gift sincerely presented to God in worship and thanksgiving.'},
      {term: 'Jealousy (Envy)', meaning: 'Bitter resentment toward someone because of their blessing, praise, or success.'},
      {term: 'Brother’s Keeper', meaning: 'Taking caring responsibility for the safety, peace, and well-being of fellow human beings.'},
      {term: 'Conscience', meaning: 'The inner sense of right and wrong that warns us before we commit a bad act.'},
    ],
    [
      'Cain was a farmer who tilled the soil; Abel was a shepherd who kept flocks.',
      'Both brought offerings to God. Abel brought the best fat portions of his firstborn sheep with a sincere heart, and God accepted his gift. Cain brought some ordinary fruits without wholehearted devotion, and God did not look with favour on it.',
      'Instead of correcting his attitude, Cain grew furious and downcast. God warned him gently: "If you do what is right, will you not be accepted? Sin is crouching at your door; you must rule over it."',
      'Ignoring God’s warning, Cain lured Abel into the field and murdered him. When God asked, "Where is your brother Abel?", Cain lied arrogantly: "Am I my brother’s keeper?" God sentenced Cain to be a restless wanderer while still showing mercy with a protective mark.',
    ],
    [
      'Give God your best—time, honesty, and sincere worship—not leftovers.',
      'Celebrate friends’ and siblings’ successes instead of feeling jealous.',
      'Control anger quickly before it turns into harmful words or violence.',
      'We truly are our brothers’ and sisters’ keepers—protect and look out for others.',
    ],
    {
      problem: 'Why did God accept Abel’s offering and reject Cain’s?',
      steps: [
        'Abel offered the best firstborn parts of his flock in faith and sincerity.',
        'Cain gave casually with an unrepentant, proud attitude.',
        'Hebrews 11:4 confirms Abel offered a better sacrifice by faith.',
      ],
      answer: 'Because Abel gave his very best sincerely by faith, while Cain’s heart and offering were half-hearted.',
    },
    [
      {question: 'What were the occupations of Cain and Abel?', answer: 'Cain was a farmer (crop grower); Abel was a shepherd.'},
      {question: 'How did Cain answer when God asked where Abel was?', answer: '"I do not know. Am I my brother’s keeper?"'},
      {question: 'What punishment did God give Cain?', answer: 'The ground would no longer yield good crops for him, and he became a restless wanderer.'},
      {question: 'State two moral lessons from the story of Cain and Abel.', answer: 'Reject jealousy, control anger, give God your best, and care for others.'},
    ]
  ),
  makeCrsChapter(
    'ng-crs-1f',
    'First Term',
    6,
    'Noah, the Ark and the Great Flood (Genesis 6–9)',
    'Study human wickedness, Noah’s obedience in building the ark, the Flood, and the rainbow covenant.',
    'Genesis 6:9–9:17',
    'Centuries after Adam and Eve, violence and corruption filled the whole earth. Only one man—Noah—walked faithfully with God. Through Noah’s story, God teaches both His hatred for evil and His eager mercy toward the faithful.',
    [
      {term: 'Ark', meaning: 'The massive wooden vessel God commanded Noah to build to save his family and pairs of animals from the flood.'},
      {term: 'Righteousness', meaning: 'Living honestly and obediently in right relationship with God.'},
      {term: 'Rainbow Covenant', meaning: 'God’s promise never again to destroy the entire earth by a global flood, sealed by the rainbow.'},
    ],
    [
      'Seeing widespread wickedness and violence, God grieved and planned a great flood to cleanse the earth.',
      'God commanded Noah to build a giant ark of gopher wood and waterproof it with pitch, bringing his family (8 people in total) plus male and female animals inside.',
      'People mocked Noah while he obeyed patiently for many years. Then rain fell for 40 days and 40 nights, covering even the highest mountains.',
      'After the waters receded, Noah sent out a raven and a dove (which returned with an olive leaf). Noah stepped out, built an altar, and thanked God. God placed a rainbow in the sky as the sign of His everlasting promise.',
    ],
    [
      'Stand firm for what is right even when crowds laugh at you.',
      'Obey God’s instructions carefully—every detail matters.',
      'Always thank God first after deliverance, just as Noah built an altar.',
    ],
    {
      problem: 'How many human beings were saved inside Noah’s ark, and who were they?',
      steps: ['Noah and his wife (2).', 'His three sons: Shem, Ham, and Japheth (3).', 'The sons’ three wives (3).'],
      answer: '8 people in total.',
    },
    [
      {question: 'How many days and nights did it rain during the Flood?', answer: '40 days and 40 nights.'},
      {question: 'Name the three sons of Noah.', answer: 'Shem, Ham, and Japheth.'},
      {question: 'What sign seals God’s covenant with Noah?', answer: 'The rainbow in the clouds.'},
      {question: 'Which leaf did the dove bring back to show waters had dropped?', answer: 'A fresh olive leaf.'},
    ]
  ),
  makeCrsChapter(
    'ng-crs-1g',
    'First Term',
    7,
    'The Tower of Babel and Human Pride (Genesis 11)',
    'Understand why the people built a tower on the plain of Shinar, why God confused their languages, and lessons on humility.',
    'Genesis 11:1–9',
    'After the Flood, God commanded Noah’s descendants to spread out and fill the earth. Instead, proud builders gathered in Shinar to build a skyscraper reaching the heavens to make a name for themselves.',
    [
      {term: 'Babel', meaning: 'Meaning "confusion"—the place where God scrambled human speech into many languages.'},
      {term: 'Pride', meaning: 'Arrogantly thinking you do not need God or putting your own fame above His will.'},
      {term: 'Unity of Purpose', meaning: 'Working together smoothly—which is powerful for good, yet dangerous when used for rebellion.'},
    ],
    [
      'At that time all humanity spoke one language and lived together on the plain of Shinar.',
      'Using baked bricks and tar instead of stone, they planned a city and tower "reaching to the heavens" so they would not scatter across the earth.',
      'God saw their prideful rebellion against His command to fill the earth, came down, and confused their language so they could no longer understand one another.',
      'Forced to stop building, the people scattered into nations speaking different languages—explaining why humanity has diverse tongues today.',
    ],
    [
      'Use teamwork for good purposes that honour God, never for proud rebellion.',
      'Value humility—all true greatness comes from God, not bragging.',
      'Respect people who speak different Nigerian languages; diversity is part of God’s design.',
    ],
    {
      problem: 'Explain why God stopped the building of the Tower of Babel.',
      steps: ['God had commanded people to fill the whole earth.', 'The builders acted out of pride to make themselves famous and defy God.'],
      answer: 'To humble their pride and fulfill His plan for humanity to spread across the earth.',
    },
    [
      {question: 'On which plain did the people attempt to build the Tower of Babel?', answer: 'The plain of Shinar.'},
      {question: 'What does the name "Babel" mean?', answer: 'Confusion.'},
      {question: 'How did God stop the construction?', answer: 'He confused their language so they could not understand each other and scattered them.'},
      {question: 'Mention one lesson students learn about teamwork from Babel.', answer: 'Teamwork is powerful, so always use it for good goals rather than disobedience.'},
    ]
  ),
  makeCrsChapter(
    'ng-crs-1h',
    'First Term',
    8,
    'Isaac, Esau and Jacob: Birthright and Blessing (Genesis 25–27)',
    'Study the twin brothers Esau and Jacob, how Esau traded his birthright for stew, and the danger of parental favouritism.',
    'Genesis 25:19–34; 27:1–45',
    'Isaac and Rebekah had twin sons, Esau and Jacob. Their story warns against valuing temporary pleasure over lasting purpose, and shows how deceit and favouritism tear families apart.',
    [
      {term: 'Birthright', meaning: 'The special double inheritance and family leadership privilege belonging to the firstborn son.'},
      {term: 'Deception', meaning: 'Pretending to be someone else or lying to steal what is not rightfully yours.'},
      {term: 'Reconciliation', meaning: 'Restoring peace and love between people who were once enemies.'},
    ],
    [
      'Esau was a rugged hunter favoured by Isaac; Jacob was quiet and stayed near tents, favoured by Rebekah.',
      'Returning hungry from hunting, Esau carelessly traded his precious birthright to Jacob for a single bowl of red lentil stew.',
      'Years later, when Isaac grew old and blind, Rebekah helped Jacob disguise himself with goatskins to steal Esau’s fatherly blessing.',
      'Enraged, Esau threatened to kill Jacob, forcing Jacob to flee far away to Haran for twenty years.',
    ],
    [
      'Never trade your bright future, integrity, or education for quick temporary pleasure.',
      'Parents must love all children fairly without playing favourites.',
      'Lying brings lasting fear and family pain—always earn blessings honestly.',
    ],
    {
      problem: 'What mistake did Esau make regarding his birthright?',
      steps: ['He allowed temporary hunger to cloud his judgment.', 'He traded a lifelong spiritual and family honour for one meal.'],
      answer: 'He despised and sold his birthright for a single bowl of stew.',
    },
    [
      {question: 'Who was the older twin between Esau and Jacob?', answer: 'Esau.'},
      {question: 'What did Esau sell his birthright for?', answer: 'A bowl of red stew (lentils) and bread.'},
      {question: 'Which parent helped Jacob deceive Isaac?', answer: 'His mother, Rebekah.'},
      {question: 'Name one consequence of Jacob’s deception.', answer: 'Esau vowed to kill him, forcing Jacob to flee home for 20 years.'},
    ]
  ),
  makeCrsChapter(
    'ng-crs-1i',
    'First Term',
    9,
    'Jacob’s Dream at Bethel and New Name "Israel" (Genesis 28 & 32)',
    'Learn how God met runaway Jacob at Bethel, renewed His covenant, transformed him into Israel, and reconciled him with Esau.',
    'Genesis 28:10–22; 32:22–32',
    'Fleeing alone from home after cheating his brother, Jacob slept with a stone for a pillow. That night God showed him grace—proving nobody is beyond transformation when they meet Him sincerely.',
    [
      {term: 'Bethel', meaning: 'Meaning "House of God"—the place where Jacob dreamed of angels climbing a stairway to heaven.'},
      {term: 'Israel', meaning: 'Meaning "He strives/prevails with God"—the new name given to Jacob at Peniel.'},
      {term: 'Tithe', meaning: 'Giving one-tenth of one’s increase back to God in gratitude, as Jacob vowed.'},
    ],
    [
      'At Bethel, Jacob dreamed of a ladder linking earth and heaven with angels ascending and descending, and God standing above renewing Abraham’s covenant promises.',
      'Jacob named the spot Bethel and vowed to worship the LORD and give back a tenth (tithe) of everything God gave him.',
      'Twenty years later, returning home fearful of Esau, Jacob wrestled with God’s angel at Peniel until daybreak. God changed his name from Jacob (deceiver) to Israel (prince with God).',
      'Next morning, Esau ran to embrace and forgive Jacob with tears—proving God heals old wounds.',
    ],
    [
      'God gives second chances to people who turn back to Him humbly.',
      'Practice gratitude and generosity in everything God blesses you with.',
      'Genuine repentance prepares the way for joyful reconciliation.',
    ],
    {
      problem: 'What do the names "Bethel" and "Israel" mean?',
      steps: ['Bethel: Beth (house) + El (God).', 'Israel: Given after wrestling with God all night at Peniel.'],
      answer: 'Bethel = House of God; Israel = One who strives/prevails with God.',
    },
    [
      {question: 'What did Jacob use as a pillow at Bethel?', answer: 'A stone.'},
      {question: 'What portion of his blessings did Jacob promise to give God?', answer: 'A tenth (tithe).'},
      {question: 'What new name did God give Jacob at Peniel?', answer: 'Israel.'},
      {question: 'How did Esau greet Jacob when they finally reunited?', answer: 'He ran to meet him, hugged him, kissed him, and wept with joy.'},
    ]
  ),
  makeCrsChapter(
    'ng-crs-1j',
    'First Term',
    10,
    'Christian Living: Obedience, Faith and Serving God in the Family',
    'Apply First Term lessons on creation, obedience, Abraham’s faith, and Joseph’s forgiveness inside Nigerian homes and schools.',
    'Ephesians 6:1–4; Colossians 3:20–23',
    'Studying Bible stories only counts when we live them out! This closing First Term chapter brings together creation, obedience, faith, forgiveness, and respect for parents into practical daily habits.',
    [
      {term: 'Family', meaning: 'God’s first institution where parents and children love, teach, and protect each other.'},
      {term: 'Service', meaning: 'Helping gladly at home, school, and church without complaining.'},
      {term: 'Integrity', meaning: 'Living truthfully at home and school even when parents or teachers are absent.'},
    ],
    [
      'Children honour God first by respecting and obeying parents in everything that is right (Ephesians 6:1).',
      'Inside the family, siblings should reject envy (unlike Cain) and practice quick forgiveness (like Joseph and Esau).',
      'Do every chore and school assignment wholeheartedly "as working for the Lord, not for human masters."',
    ],
    [
      'Help joyfully with sweeping, washing dishes, and caring for younger siblings.',
      'Speak respectfully without shouting or answering elders rudely.',
      'Pray together as a family and thank God daily for food, shelter, and education.',
    ],
    {
      problem: 'Mention three practical ways a JSS1 student can honour parents this week.',
      steps: ['Obey instructions politely without grumbling.', 'Complete homework on time and tell the truth.', 'Help with household chores willingly.'],
      answer: 'Prompt obedience, honesty with schoolwork, and cheerful help at home.',
    },
    [
      {question: 'Which Bible verse commands children to obey their parents in the Lord?', answer: 'Ephesians 6:1.'},
      {question: 'Which patriarch teaches forgiving family members who wronged you?', answer: 'Joseph.'},
      {question: 'Name two good habits that promote peace among brothers and sisters.', answer: 'Sharing fairly, apologizing quickly, and avoiding jealousy.'},
      {question: 'Why should students work wholeheartedly on school assignments?', answer: 'Colossians 3:23 teaches we should work heartily as for the Lord.'},
    ]
  ),

  // ---- SECOND TERM (6 more chapters → 3 existing + 6 = 9 topics!) ----
  makeCrsChapter(
    'ng-crs-2d',
    'Second Term',
    4,
    'The Golden Calf and Israel’s Disobedience (Exodus 32)',
    'Learn how impatience led Israel into idolatry while Moses was on Mount Sinai, and how Moses interceded for them.',
    'Exodus 32:1–35',
    'Even after witnessing miracles at the Red Sea and Mount Sinai, Israel quickly grew impatient when Moses stayed forty days on the mountain receiving God’s Law.',
    [
      {term: 'Idolatry', meaning: 'Making or worshipping any created image, object, or wealth in place of God.'},
      {term: 'Intercession', meaning: 'Pleading sincerely with God on behalf of other people, even when they have sinned.'},
      {term: 'Peer Pressure', meaning: 'Bending to crowd demands to do wrong, as Aaron did when people shouted for a golden idol.'},
    ],
    [
      'Thinking Moses might never return, the Israelites pressured Aaron to melt their gold earrings into a golden calf.',
      'They worshipped the calf saying, "These are your gods, Israel, who brought you out of Egypt!"',
      'Coming down with the stone tablets, Moses shattered them in righteous grief, destroyed the idol, and bravely interceded asking God to forgive the people.',
    ],
    [
      'Be patient when waiting for God’s timing—impatience leads to bad choices.',
      'Never follow the crowd into wrongdoing like Aaron did.',
      'Pray sincerely for others when they stumble, like Moses interceded for Israel.',
    ],
    {
      problem: 'What leadership mistake did Aaron commit in Exodus 32?',
      steps: ['He feared the crowd more than he feared God.', 'He melted their gold into an idol and then tried to blame the fire.'],
      answer: 'He yielded to crowd pressure to make an idol instead of standing firm for God.',
    },
    [
      {question: 'What idol did the Israelites make at Mount Sinai?', answer: 'A golden calf.'},
      {question: 'How long did Moses stay on Mount Sinai?', answer: '40 days and 40 nights.'},
      {question: 'What did Moses do to the stone tablets in anger?', answer: 'He broke them at the foot of the mountain.'},
      {question: 'State one moral lesson from Aaron’s failure.', answer: 'Leaders must stand firmly for truth and never bow to sinful crowd pressure.'},
    ]
  ),
  makeCrsChapter(
    'ng-crs-2e',
    'Second Term',
    5,
    'The Twelve Spies and Crossing the Jordan (Numbers 13–14; Joshua 3)',
    'Contrast the faith of Joshua and Caleb against the ten fearful spies, and study Israel’s miraculous entry into Canaan.',
    'Numbers 13:1–14:38; Joshua 3:1–17',
    'When Israel reached the border of the Promised Land, twelve spies scouted Canaan. Ten saw giants and panicked; only Joshua and Caleb trusted God’s strength.',
    [
      {term: 'Faith', meaning: 'Measuring challenges against God’s mighty power instead of human fear.'},
      {term: 'Majority Report vs Minority Report', meaning: 'Ten fearful spies discouraged Israel; two faithful spies (Joshua & Caleb) urged courage.'},
      {term: 'Ark of the Covenant', meaning: 'The gold-covered chest symbolizing God’s holy presence leading Israel.'},
    ],
    [
      'The spies returned carrying huge grapes proving Canaan truly flowed with milk and honey.',
      'Ten spies frightened the crowd: "We seemed like grasshoppers!" Only Caleb and Joshua shouted: "The LORD is with us—do not be afraid!"',
      'Because of unbelief, Israel wandered 40 years in the desert. Forty years later, under Joshua, priests carried the Ark into the flooded Jordan River—and the waters piled up so Israel crossed safely on dry land!',
    ],
    [
      'Do not let fearful majority voices kill your faith in good dreams.',
      'Always speak courage and hope during tough school exams or family trials.',
      'God keeps every promise—wait patiently and move forward boldly.',
    ],
    {
      problem: 'Which two spies gave a positive report of faith about Canaan?',
      steps: ['Out of 12 spies representing the tribes, 10 panicked.', 'Only Joshua (son of Nun) and Caleb (son of Jephunneh) trusted God.'],
      answer: 'Joshua and Caleb.',
    },
    [
      {question: 'How many spies were sent into Canaan?', answer: 'Twelve spies (one from each tribe).'},
      {question: 'Why did Israel wander 40 years in the wilderness?', answer: 'Because of unbelief and fear after believing the ten fearful spies.'},
      {question: 'Which river parted as priests stepped in carrying the Ark?', answer: 'The Jordan River.'},
    ]
  ),
  makeCrsChapter(
    'ng-crs-2f',
    'Second Term',
    6,
    'Gideon and Samson: Courage vs Compromise in the Judges',
    'Compare how humble Gideon won victory with 300 men while mighty Samson fell because of secret compromise.',
    'Judges 6–7; Judges 13–16',
    'After Joshua died, Israel fell repeatedly into sin and oppression. Whenever they cried out, God raised Judges—showing victory belongs to God’s power, not human muscles or numbers.',
    [
      {term: 'Nazirite Vow', meaning: 'A sacred promise setting Samson apart to God from birth—no wine, no cutting hair, no touching corpses.'},
      {term: 'Humility', meaning: 'Recognizing our weakness and depending fully on God’s strength, as Gideon did.'},
      {term: 'Compromise', meaning: 'Trading away sacred convictions for pleasure or bad company, leading to Samson’s downfall.'},
    ],
    [
      'Gideon started afraid inside a winepress, yet obeyed God—reducing his army from 32,000 down to just 300 men carrying trumpets, jars, and torches so everyone knew God gave the victory.',
      'Samson received supernatural strength to rescue Israel from the Philistines, yet ignored warnings, kept bad company, and revealed the secret of his strength to Delilah. Blinded and captured, he finally repented and brought down the Philistine temple.',
    ],
    [
      'God can use small, ordinary students who trust Him completely.',
      'Choose friends wisely—bad company destroyed Samson’s bright destiny.',
      'Protect your moral vows and self-control fiercely.',
    ],
    {
      problem: 'Why did God reduce Gideon’s army from 32,000 to 300?',
      steps: ['So Israel would not boast that their own large army won the battle.'],
      answer: 'So Israel would recognize the victory came solely from God.',
    },
    [
      {question: 'How many soldiers fought with Gideon against Midian?', answer: '300 soldiers.'},
      {question: 'Name the three simple items Gideon’s men carried.', answer: 'Trumpets, empty clay jars, and burning torches.'},
      {question: 'Who tricked Samson into revealing the secret of his strength?', answer: 'Delilah.'},
    ]
  ),
  makeCrsChapter(
    'ng-crs-2g',
    'Second Term',
    7,
    'Samuel the Prophet: Listening to God and Anointing Kings (1 Samuel 3–10)',
    'Learn how young Samuel answered God’s voice faithfully and served Israel honestly from boyhood to old age.',
    '1 Samuel 1–10',
    'Samuel was dedicated to God by his praying mother Hannah while still a little boy. He grew into one of Israel’s most honest prophets—proving children can serve God powerfully right now.',
    [
      {term: 'Anointing', meaning: 'Pouring sacred oil on a person’s head as a sign that God chose them for special leadership.'},
      {term: 'Dedication', meaning: 'Presenting a child or life wholly to God’s service, as Hannah did with Samuel.'},
      {term: 'Integrity', meaning: 'Refusing bribes or cheating throughout an entire lifetime of public service.'},
    ],
    [
      'One night in the temple at Shiloh, God called young Samuel three times. Guided by old priest Eli, Samuel answered: "Speak, LORD, for your servant is listening."',
      'Unlike Eli’s greedy sons, Samuel grew up honest, prayerful, and wise—serving as priest, judge, and prophet.',
      'When Israel demanded a human king like other nations, God directed Samuel to anoint Saul—reminding Israel that true safety comes from obeying God, not merely having a king.',
    ],
    [
      'Never think you are too young to hear and obey God.',
      'Parents who pray faithfully (like Hannah) shape great future leaders.',
      'Stay free from bribery and dishonesty in every office you ever hold.',
    ],
    {
      problem: 'What did Samuel reply when God called him the fourth time?',
      steps: ['Eli instructed him how to respond reverently to God.'],
      answer: '"Speak, LORD, for your servant is listening."',
    },
    [
      {question: 'Who was Samuel’s praying mother?', answer: 'Hannah.'},
      {question: 'Which old priest mentored young Samuel at Shiloh?', answer: 'Eli.'},
      {question: 'Who was the first king anointed over Israel by Samuel?', answer: 'Saul (son of Kish).'},
    ]
  ),
  makeCrsChapter(
    'ng-crs-2h',
    'Second Term',
    8,
    'David and Goliath: Faith Over Fear (1 Samuel 17)',
    'Study how teenage shepherd David defeated giant Goliath with a sling, faith in God, and courage.',
    '1 Samuel 17:1–51',
    'For forty days, the giant Philistine warrior Goliath terrified King Saul’s entire army. Then young David arrived carrying bread for his brothers—and saw not an unstoppable giant, but an enemy defying the Living God.',
    [
      {term: 'Courage', meaning: 'Facing frightening challenges boldly because you trust God is greater than the obstacle.'},
      {term: 'Faith in Action', meaning: 'Stepping forward with the honest skills you already practiced, trusting God for the victory.'},
    ],
    [
      'Goliath stood over nine feet tall clad in heavy bronze armour, mocking Israel’s God.',
      'David remembered how God helped him rescue sheep from lions and bears while guarding his father’s flock faithfully.',
      'Refusing Saul’s oversized armour, David took five smooth stones and his shepherd’s sling, running toward Goliath declaring: "The battle is the LORD’s!" One stone brought Goliath down.',
    ],
    [
      'Practice small daily responsibilities faithfully—shepherd fields train champions.',
      'Do not despise your own strengths to copy someone else’s armour.',
      'Face big exams and tough challenges with prayer, preparation, and courage.',
    ],
    {
      problem: 'Why did David refuse King Saul’s bronze armour?',
      steps: ['He had not tested or practiced fighting in it, and it felt heavy and unfamiliar.'],
      answer: 'He was not used to it; he chose the sling and stones he had faithfully mastered.',
    },
    [
      {question: 'From what tribe/nation was the giant Goliath?', answer: 'The Philistines (from Gath).'},
      {question: 'How many smooth stones did David pick from the stream?', answer: 'Five smooth stones.'},
      {question: 'Who won the battle—armour or faith?', answer: 'David won through faith in the LORD God Almighty.'},
    ]
  ),
  makeCrsChapter(
    'ng-crs-2i',
    'Second Term',
    9,
    'Prophets Elijah and Elisha: Defending True Worship (1 Kings 17–19; 2 Kings 2)',
    'Learn how Elijah confronted Baal worship on Mount Carmel and passed a double portion of courage to Elisha.',
    '1 Kings 17–19; 2 Kings 2:1–15',
    'During wicked King Ahab and Queen Jezebel’s reign, many Israelites drifted into Baal idol worship. God sent fearless Prophet Elijah—and later Elisha—to call the nation back to the one true God.',
    [
      {term: 'Baal', meaning: 'A false Canaanite storm god worshipped illegally by Ahab and Jezebel.'},
      {term: 'Boldness', meaning: 'Speaking God’s truth lovingly and fearlessly even before powerful rulers.'},
      {term: 'Mentorship', meaning: 'Faithful training and passing wisdom to the next generation, as Elijah did for Elisha.'},
    ],
    [
      'Elijah announced a three-year drought, proving Baal could not send rain; God fed Elijah miraculously by ravens and a widow in Zarephath.',
      'On Mount Carmel, Elijah challenged 450 prophets of Baal to call down fire on an altar. Baal never answered; after Elijah prayed simply, fire fell from heaven and Israel cried: "The LORD—He is God!"',
      'Later, Elijah faithfully mentored Elisha, who asked for a double portion of his spirit before Elijah was taken up in a whirlwind.',
    ],
    [
      'Never be afraid to stand up for truth even when you feel outnumbered.',
      'Learn humbly from faithful mentors and teachers like Elisha learned from Elijah.',
      'God provides faithfully for His servants during hard seasons.',
    ],
    {
      problem: 'What contest took place on Mount Carmel?',
      steps: ['Both sides prepared a bull on wood without lighting fire.', 'Only the true God answered by sending fire from heaven.'],
      answer: 'The fire contest between Elijah (Yahweh) and the 450 prophets of Baal.',
    },
    [
      {question: 'Who was the wicked king ruling during Elijah’s Mount Carmel contest?', answer: 'King Ahab.'},
      {question: 'How did the people react after fire consumed Elijah’s drenched altar?', answer: 'They fell down and cried, "The LORD—He is God!"'},
      {question: 'Who succeeded Elijah as prophet?', answer: 'Elisha.'},
    ]
  ),

  // ---- THIRD TERM (7 more chapters → 2 existing + 7 = 9 topics!) ----
  makeCrsChapter(
    'ng-crs-3c',
    'Third Term',
    3,
    'The Birth, Childhood and Baptism of Jesus Christ (Matthew 1–3; Luke 2)',
    'Study the angel’s message to Mary, birth in Bethlehem, Jesus in the Temple at age 12, and baptism in the Jordan.',
    'Luke 1–2; Matthew 3:13–17',
    'Jesus Christ came into the world not in a royal palace, but humbly in a manger in Bethlehem—showing God welcomes every person, rich or poor.',
    [
      {term: 'Incarnation', meaning: 'God the Son taking on human flesh to live among us as Jesus Christ.'},
      {term: 'Emmanuel', meaning: 'Meaning "God with us."'},
      {term: 'Baptism', meaning: 'Public washing/immersion symbolizing cleansing, repentance, and dedication to God.'},
    ],
    [
      'Angel Gabriel announced to Mary in Nazareth that she would conceive Jesus by the Holy Spirit.',
      'Jesus was born in Bethlehem, wrapped in cloths, laid in a manger, and praised by angels, humble shepherds, and wise men (Magi).',
      'At age 12 in Jerusalem’s Temple, Jesus amazed teachers with His questions, yet returned home obediently under Joseph and Mary. At age 30, John the Baptist baptized Him in the Jordan as the Spirit descended like a dove and the Father spoke: "This is My Son, whom I love."',
    ],
    [
      'Stay humble regardless of talent or praise.',
      'Study God’s Word eagerly from childhood like Jesus at age 12.',
      'Respect and obey your parents diligently.',
    ],
    {
      problem: 'State two events that occurred during the baptism of Jesus.',
      steps: ['Heaven opened.', 'The Holy Spirit descended like a dove.', 'God’s voice declared Jesus His beloved Son.'],
      answer: 'The Spirit descended like a dove and God’s voice affirmed Jesus as His beloved Son.',
    },
    [
      {question: 'Where was Jesus born and where did He grow up?', answer: 'Born in Bethlehem; grew up in Nazareth.'},
      {question: 'What does "Emmanuel" mean?', answer: 'God with us.'},
      {question: 'Who baptized Jesus in the Jordan River?', answer: 'John the Baptist.'},
    ]
  ),
  makeCrsChapter(
    'ng-crs-3d',
    'Third Term',
    4,
    'The Temptation of Jesus and Overcoming Peer Pressure (Matthew 4:1–11)',
    'Discover the three wilderness temptations Jesus faced and how He defeated every lie using Scripture.',
    'Matthew 4:1–11',
    'Right after His baptism, Jesus fasted 40 days in the wilderness and faced Satan’s three clever temptations—showing us exactly how to resist shortcuts, greed, and pride.',
    [
      {term: 'Fasting', meaning: 'Voluntarily skipping food for a time to focus deeply on prayer and God.'},
      {term: 'Scripture Defense', meaning: 'Answering lies and temptations firmly using the truth of God’s Word.'},
    ],
    [
      'Temptation 1 (Stones to Bread — appetite/shortcuts): Jesus replied, "Man shall not live on bread alone, but on every word from God."',
      'Temptation 2 (Jump from Temple — testing God/showing off): Jesus replied, "Do not put the Lord your God to the test."',
      'Temptation 3 (World Kingdoms — greed/idolatry): Jesus replied, "Worship the Lord your God, and serve Him only." Satan fled immediately.',
    ],
    [
      'Do not take dishonest shortcuts (cheating, theft, fraud) to satisfy needs.',
      'Memorize good scriptures and principles to reject bad peer advice instantly.',
      'Never worship money or popularity above God and honesty.',
    ],
    {
      problem: 'What weapon did Jesus use to overcome all three temptations?',
      steps: ['Each time Satan spoke, Jesus answered: "It is written..."'],
      answer: 'The Word of God (Scripture) combined with steadfast obedience.',
    },
    [
      {question: 'How long did Jesus fast in the wilderness?', answer: '40 days and 40 nights.'},
      {question: 'What was the first thing Satan tempted Jesus to do?', answer: 'Turn stones into bread.'},
      {question: 'Name one common temptation students face today.', answer: 'Cheating in exams, stealing, lying, or bow to peer pressure.'},
    ]
  ),
  makeCrsChapter(
    'ng-crs-3e',
    'Third Term',
    5,
    'The Call of the Twelve Disciples and Mission (Mark 3; Matthew 10)',
    'Study why Jesus chose ordinary fishermen, tax collectors, and youths to transform the world.',
    'Mark 1:16–20; 3:13–19',
    'Jesus chose twelve ordinary men—not kings or rich scholars—to stay close to Him, learn His character, and share His love everywhere.',
    [
      {term: 'Disciple', meaning: 'A learner and loyal follower who imitates a teacher’s life and teachings.'},
      {term: 'Apostle', meaning: '"One who is sent out" with authority to preach and serve.'},
    ],
    [
      'Jesus called fishermen Peter, Andrew, James, and John, tax collector Matthew, plus Philip, Bartholomew, Thomas, James son of Alphaeus, Thaddaeus, Simon the Zealot, and Judas Iscariot.',
      'They left nets and booths immediately to learn humility, prayer, compassion, and teamwork under Jesus.',
    ],
    [
      'You do not need to be famous or wealthy to do great good for God.',
      'Stay close to wise, honest teachers so your character keeps growing.',
    ],
    {
      problem: 'What occupation did Peter, Andrew, James, and John share before following Jesus?',
      steps: ['Jesus met them beside the Sea of Galilee casting nets.'],
      answer: 'They were fishermen.',
    },
    [
      {question: 'How many apostles did Jesus choose?', answer: 'Twelve.'},
      {question: 'What was Matthew’s job before following Jesus?', answer: 'Tax collector.'},
      {question: 'What does the word "disciple" mean?', answer: 'A learner or follower.'},
    ]
  ),
  makeCrsChapter(
    'ng-crs-3f',
    'Third Term',
    6,
    'Miracles of Jesus: Compassion and Divine Power (Mark 4–6; John 11)',
    'Explore nature, healing, feeding, and raising-the-dead miracles revealing Jesus’ love for hurting people.',
    'Mark 4:35–41; John 6:1–14; John 11',
    'Jesus never performed miracles just to show off. Every miracle flowed from compassion—feeding the hungry, calming storms, healing the sick, and comforting grieving families.',
    [
      {term: 'Miracle', meaning: 'An extraordinary event beyond ordinary natural power revealing God’s love and authority.'},
      {term: 'Compassion', meaning: 'Deep pity for suffering that moves you to take practical action to help.'},
    ],
    [
      'Nature miracles: Turning water into wine at Cana; calming the storm on Galilee.',
      'Provision miracle: Feeding 5,000 men (plus women and children) using one boy’s five loaves and two fish.',
      'Healing & Raising miracles: Healing blind Bartimaeus, the ten lepers (only one returned to say thank you!), and raising Lazarus from the dead.',
    ],
    [
      'Share even the little you have—God can multiply generosity like the boy’s lunch.',
      'Always return to say "thank you" when helped, unlike the nine ungrateful lepers.',
    ],
    {
      problem: 'What lesson comes from the ten healed lepers (Luke 17)?',
      steps: ['Ten were healed cleanly; only one—a Samaritan—turned back to thank Jesus.'],
      answer: 'Gratitude is essential; always thank God and helpers sincerely.',
    },
    [
      {question: 'What lunch did the boy share to feed 5,000?', answer: 'Five loaves of bread and two small fish.'},
      {question: 'How many of the ten healed lepers returned to thank Jesus?', answer: 'Only one.'},
      {question: 'Name the friend Jesus raised from the dead in Bethany.', answer: 'Lazarus.'},
    ]
  ),
  makeCrsChapter(
    'ng-crs-3g',
    'Third Term',
    7,
    'The Last Supper, Crucifixion and Resurrection (Luke 22–24)',
    'Understand the central events of Christian faith—Holy Communion, Jesus’ sacrifice on the cross, and victorious resurrection.',
    'Luke 22:7–24:12',
    'The final week of Jesus’ earthly life shows the deepest love ever demonstrated: laying down His life willingly to forgive sin and rising victorious over death on the third day.',
    [
      {term: 'Last Supper (Communion)', meaning: 'Jesus’ final Passover meal with the disciples symbolizing His body (bread) and blood (cup).'},
      {term: 'Crucifixion', meaning: 'Jesus’ sacrificial death on the cross at Golgotha (Calvary) outside Jerusalem.'},
      {term: 'Resurrection', meaning: 'Jesus rising bodily from the dead on the third day (Sunday morning).'},
    ],
    [
      'At the Last Supper, Jesus washed the disciples’ feet as a servant and instituted Holy Communion.',
      'Betrayed by Judas and unfairly tried under Pontius Pilate, Jesus forgave His killers from the cross ("Father, forgive them...") and died paying sin’s penalty.',
      'Early Sunday morning, women found the stone rolled away and the tomb empty—Jesus rose alive and appeared to His disciples!',
    ],
    [
      'True greatness is humble service—just as Jesus washed His disciples’ feet.',
      'Forgive even people who hurt you unfairly.',
    ],
    {
      problem: 'Why is the Resurrection of Jesus central to Christianity?',
      steps: ['It proves Jesus defeated sin and death and guarantees hope of eternal life.'],
      answer: 'It confirms Jesus’ victory over death and gives believers living hope.',
    },
    [
      {question: 'Which Roman governor sentenced Jesus to be crucified?', answer: 'Pontius Pilate.'},
      {question: 'What do the bread and cup represent at the Last Supper?', answer: 'Jesus’ body and His blood of the new covenant.'},
      {question: 'On which day after burial did Jesus rise from the dead?', answer: 'The third day (Sunday morning).'},
    ]
  ),
  makeCrsChapter(
    'ng-crs-3h',
    'Third Term',
    8,
    'The Great Commission and Ascension of Christ (Matthew 28; Acts 1)',
    'Study Jesus’ final command to teach all nations and His promise of the Holy Spirit before ascending to heaven.',
    'Matthew 28:18–20; Acts 1:6–11',
    'Before returning to heaven, Jesus gave His followers a clear mission—go make disciples of all nations—and promised He would always be with them.',
    [
      {term: 'Great Commission', meaning: 'Jesus’ command to preach the Gospel, baptize, and teach people everywhere to obey Him.'},
      {term: 'Ascension', meaning: 'Jesus rising visibly into heaven forty days after His resurrection.'},
    ],
    [
      'Jesus promised: "All authority in heaven and on earth has been given to me... go and make disciples of all nations."',
      'He instructed them to wait in Jerusalem for the Holy Spirit’s power before ascending from the Mount of Olives.',
    ],
    [
      'Share kindness, truth, and good example everywhere you go.',
      'Wait on God patiently and work together with fellow believers.',
    ],
    {
      problem: 'How many days after His resurrection did Jesus ascend to heaven?',
      steps: ['Recorded clearly in Acts 1:3.'],
      answer: 'Forty (40) days.',
    },
    [
      {question: 'From which mount did Jesus ascend to heaven?', answer: 'The Mount of Olives.'},
      {question: 'What promise closed the Great Commission in Matthew 28:20?', answer: '"Surely I am with you always, to the very end of the age."' },
      {question: 'Where did Jesus tell the disciples to wait for the Holy Spirit?', answer: 'Jerusalem.'},
    ]
  ),
  makeCrsChapter(
    'ng-crs-3i',
    'Third Term',
    9,
    'Missionary Journeys of Apostle Paul and Early Christians (Acts 13–28)',
    'Trace how Paul and Barnabas carried the Gospel across Cyprus, Galatia, Philippi, Corinth, and Rome.',
    'Acts 13–16; Acts 28',
    'After his conversion on the Damascus road, Paul travelled thousands of miles on foot and sea to share Christ across cultures—enduring shipwrecks and prisons with unbreakable joy.',
    [
      {term: 'Missionary', meaning: 'A believer sent to share the Gospel and help plant churches in other regions or nations.'},
      {term: 'Gentile', meaning: 'A non-Jewish person—welcomed equally into God’s family through Jesus.'},
    ],
    [
      'First journey: Paul and Barnabas preached in Cyprus and Asia Minor (Antioch, Iconium, Lystra, Derbe).',
      'Second journey: Paul and Silas sang hymns inside a Philippian prison at midnight; an earthquake loosed their chains and the jailer’s family believed!',
      'Paul’s letters (Epistles like Romans, Corinthians, Ephesians) still guide Christians worldwide today.',
    ],
    [
      'Praise God even during hard seasons—like Paul and Silas in prison.',
      'Show hospitality and love to people from every tribe and nation.',
    ],
    {
      problem: 'What did Paul and Silas do inside the jail at Philippi at midnight?',
      steps: ['Even though beaten and chained, they prayed and sang hymns to God.'],
      answer: 'They prayed and sang hymns praising God.',
    },
    [
      {question: 'Who travelled with Paul on his first missionary journey?', answer: 'Barnabas.'},
      {question: 'Who sang hymns with Paul inside the Philippian jail?', answer: 'Silas.'},
      {question: 'Name two New Testament letters written by Paul.', answer: 'Romans, 1 Corinthians, Galatians, Ephesians, Philippians (any two).'},
    ]
  ),
];
