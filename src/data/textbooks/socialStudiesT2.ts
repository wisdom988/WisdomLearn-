import type {ExtraSubjectTopic} from '../../types';

export const SOCIAL_STUDIES_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-social-studies-t2-s1',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'Second Term',
    order: 9,
    title: 'Nigerian Culture, Ethnic Diversity and National Unity',
    summary: 'Elements of culture (material & non-material), cultural diversity across 250+ Nigerian groups, national symbols, NYSC, federal character, and unity in diversity.',
    readMinutes: 10,
    introduction:
      'Nigeria is a vibrant mosaic of **250+ ethnic groups and 500+ languages** united inside one proud green-white-green nation! Rather than dividing us, our rich music, fabrics, foods, and proverbs make Nigeria one of Earth’s most creative countries.',
    definitions: [
      { term: 'Culture', meaning: 'The total way of life of a people—language, food, dress, beliefs, music, laws, art, and technology passed down across generations.' },
      { term: 'Material Culture', meaning: 'Tangible objects you can touch: Ankara/Aso-Oke cloth, Benin bronzes, clay pots, drums, canoes, and architecture.' },
      { term: 'Non-Material Culture', meaning: 'Intangible values and customs: languages, folk stories, proverbs, greetings, laws, and religious beliefs.' },
      { term: 'Unity in Diversity', meaning: 'Living peacefully together, celebrating differences, and working as ONE strong nation despite varied tongues and customs.' },
      { term: 'National Symbols', meaning: 'Flag (Green–White–Green), Coat of Arms ("Unity and Faith, Peace and Progress"), Anthem, Pledge, Naira, Passport.' },
      { term: 'NYSC Scheme', meaning: 'National Youth Service Corps (founded 1973) posting graduates across different states to build national friendship and unity.' },
    ],
    formulas: [
      { label: 'Nigerian Flag Meaning', expression: 'GREEN = Rich Agriculture   |   WHITE = Peace & Unity   |   GREEN = Fertile Land', notes: 'Designed in 1959 by Michael Taiwo Akinkunmi before Independence in 1960!' },
    ],
    notes: [
      'A classic **enemy of unity**: **tribalism / ethnocentrism** (judging someone only by surname or tribe rather than honesty and competence!).',
    ],
    sections: [
      {
        heading: 'How Nigeria Builds National Unity',
        paragraphs: [
          'Federal Unity Schools bring teens from all 36 states together; the **NYSC** encourages inter-state service and marriages; national sports teams (**Super Eagles / Super Falcons**) cheer every Nigerian as one family; inter-state highways and trade link north, south, east, and west daily!',
        ],
      },
      {
        heading: 'Shared Cultural Values Across All Tribes',
        paragraphs: [
          'Despite different languages, ALL Nigerian ethnic groups celebrate **respect for elders, hospitality to strangers, hard work, strong family love, and hatred of theft**!',
        ],
      },
    ],
    typesList: [
      { name: 'Material Culture', description: 'Clothes (Agbada, Isiagu, Babariga), food (Jollof, Tuwo, Afang), masks.' },
      { name: 'Non-Material Culture', description: 'Respect, languages, hospitality, folk wisdom, laws.' },
      { name: 'Unity Institutions', description: 'NYSC, Federal Unity Schools, National Sports, Coat of Arms.' },
    ],
    characteristics: [
      'Culture is learned (not inherited in blood!) and adapts smoothly with modern times.',
      'True patriotism celebrates Nigeria’s motto: *Unity and Faith, Peace and Progress*.',
    ],
    advantages: [
      'Diverse skills, cuisines, music (Afrobeats!), and ideas make Nigeria globally celebrated.',
    ],
    disadvantages: [
      'Divisive hate speech and tribal prejudice weaken trust and slow national development.',
    ],
    table: {
      title: 'Material vs Non-Material Culture',
      headers: ['Aspect', 'Material Culture', 'Non-Material Culture'],
      rows: [
        ['Can Be Touched?', 'Yes (physical objects)', 'No (ideas, values, speech)'],
        ['Examples', 'Talking drum, Adire cloth, beads', 'Languages, proverbs, greetings, laws'],
        ['How Preserved', 'Museums, weaving, cooking', 'Storytelling, schools, practice'],
      ],
    },
    diagram: {
      title: 'Nigerian Coat of Arms Values',
      ascii:
        '   [ Red Eagle ]  → Strength & Pride\n' +
        '   [ Black Shield + Silver Y ] → Fertile Soil + Niger/Benue\n' +
        '   [ White Horses ] → Dignity  |  [ Flowers ] → Beauty\n' +
        '   Motto: "Unity and Faith, Peace and Progress"',
      description: 'Every emblem on the Coat of Arms honours Nigeria’s people, land, and shared future.',
    },
    workedExamples: [
      {
        problem: 'Identify 3 practical ways a JSS student can actively promote national unity right inside their school.',
        steps: [
          '1. Sit, eat, and study warmly with classmates from different tribes and regions.',
          '2. Refuse to laugh at or spread tribal jokes or ethnic stereotypes.',
          '3. Stand respectfully during the National Anthem and celebrate classmates’ cultural day outfits proudly!',
        ],
        answer: 'Cross-tribe friendships, rejecting stereotypes, and proud patriotic respect.',
      },
    ],
    keyPoints: [
      'Culture covers both tangible material items and shared non-material values.',
      'Nigeria’s Green-White-Green flag symbolizes fertile agriculture and peace/unity.',
      'Unity schools, NYSC, sports, and fair tolerance strengthen Nigeria’s 250+ groups.',
    ],
    topicSummary: 'Celebrating material and non-material culture while rejecting tribalism unites Nigeria’s rich diversity.',
    practiceQuestions: [
      { question: 'What does the WHITE central stripe on Nigeria’s national flag symbolize?', options: ['Rain clouds', 'Peace and unity', 'Salt mining', 'Winter snow'], answer: 'Peace and unity', explanation: 'Green stripes stand for fertile land and agriculture.' },
      { question: 'Which of these is an example of NON-MATERIAL culture?', options: ['Aso-Oke cloth', 'Talking drum', 'Languages, greetings, and moral proverbs', 'Clay pot'], answer: 'Languages, greetings, and moral proverbs', explanation: 'Intangible customs passed through speech and example.' },
      { question: 'Which Nigerian youth programme posts university graduates outside their home states to promote unity?', options: ['NYSC (National Youth Service Corps)', 'FRSC', 'INEC', 'CBN'], answer: 'NYSC (National Youth Service Corps)', explanation: 'Founded in 1973 to foster national brotherhood.' },
      { question: 'Who designed Nigeria’s Green-White-Green national flag in 1959?', options: ['Taiwo Akinkunmi', 'Chinua Achebe', 'Wole Soyinka', 'Lord Lugard'], answer: 'Taiwo Akinkunmi', explanation: 'Known affectionately as "Mr Flag Man".' },
      { question: 'What is the official motto inscribed on Nigeria’s Coat of Arms?', options: ['Work and Rest', 'Unity and Faith, Peace and Progress', 'One North One South', 'Power and Trade'], answer: 'Unity and Faith, Peace and Progress', explanation: 'Guides national citizenship ideals.' },
      { question: 'Unfairly favouring only people from your own tribe while mocking others is called:', options: ['Patriotism', 'Tolerance', 'Tribalism / ethnocentrism', 'Hospitality'], answer: 'Tribalism / ethnocentrism', explanation: 'Harms national harmony and fairness.' },
    ],
  },
  {
    id: 'ng-social-studies-t2-s2',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'Second Term',
    order: 10,
    title: 'Major Ethnic Groups in Nigeria',
    summary: 'Overview of Hausa-Fulani, Yoruba, Igbo, and vibrant minority groups (Efik, Ibibio, Ijaw, Tiv, Kanuri, Nupe, Edo, Urhobo, Igala) — locations, crafts, foods, and harmony.',
    readMinutes: 10,
    introduction:
      'Every corner of Nigeria sparkles with its own proud heritage—from Benin bronze casters and Kano leather dyers to Igbo metalworkers, Tiv farmers, Ijaw boat-builders, and Yoruba weavers! Knowing our neighbours builds instant respect and friendship.',
    definitions: [
      { term: 'Ethnic Group', meaning: 'People sharing a common ancestral origin, native language, cultural heritage, and traditional customs.' },
      { term: 'Hausa-Fulani', meaning: 'Predominant across northern savannah states; famed for **leatherwork, indigo dyeing, groundnuts, grains, cattle, Suya, Tuwo Shinkafa**, and *Emirate* palaces.' },
      { term: 'Yoruba', meaning: 'Predominant across south-western states; famed for **Aso-Oke, Adire tie-dye, talking drums, Amala & Ewedu, Oduduwa heritage**, and historic *Oba* kingdoms.' },
      { term: 'Igbo', meaning: 'Predominant across south-eastern states; famed for **entrepreneurial trade, blacksmithing, Akwete weaving, Ofe Onugbu/Abacha, New Yam festival**, and democratic *Ohanaeze/council* traditions.' },
      { term: 'Other Proud Nigerian Groups', meaning: '**Edo (Benin)** bronzes, **Tiv** farming & *Swange* dance, **Ijaw/Ibibio/Efik** riverine crafts & rich soups, **Kanuri** Bornu heritage, **Nupe** glass beads, **Igala/Idoma/Urhobo/Itsekiri**!' },
    ],
    formulas: [
      { label: 'Core Nigerian Diversity Fact', expression: '3 Major Groups  +  250+ Distinct Proud Communities  =  ONE Equal Nigeria!', notes: 'NO ethnic group is "less Nigerian" than another—every citizen holds equal constitutional dignity!' },
    ],
    notes: [
      'Traditional Nigerian foods—**Jollof, Tuwo, Egusi, Edikang Ikong, Banga, Miyan Kuka, Abacha, Amala**—are enjoyed warmly across ALL regions regardless of origin!',
    ],
    sections: [
      {
        heading: 'How Geography Influenced Traditional Livelihoods',
        paragraphs: [
          'Riverine **Ijaw, Itsekiri, Efik** excelled at fishing, boatbuilding, and sea trade; forested **Yoruba, Edo, Igbo** farmed yam, cocoa, palm oil, and intricate carvings; wide northern plains powered **Hausa, Fulani, Kanuri** farming, cattle herding, and trans-Saharan caravan trade!',
        ],
      },
      {
        heading: 'Building Respect Across Minority & Majority Groups',
        paragraphs: [
          'Every state hosts bustling mixed markets where Igbo traders buy Kano tomatoes, Yoruba buyers cook Tiv yams, and Hausa tailors sew Edo ceremonial attire—economic interdependence proves we need one another!',
        ],
      },
    ],
    typesList: [
      { name: 'Northern Savannah Groups', description: 'Hausa, Fulani, Kanuri, Nupe, Tiv, Idoma, Igala.' },
      { name: 'South-West Groups', description: 'Yoruba, Edo, Itsekiri, Urhobo.' },
      { name: 'South-East & South-South', description: 'Igbo, Ijaw, Efik, Ibibio, Ogoni, Kalabari.' },
    ],
    characteristics: [
      'Traditional rulers preserve harmony and festivals across every region (Emir, Sultan, Oba, Obi, Tor Tiv, Obong).',
      'Shared Nigerian English & Pidgin bridge communication smoothly nationwide.',
    ],
    advantages: [
      'Blending skills across 250+ cultures fuels booming Nigerian cinema (Nollywood), music, cuisine, and enterprise.',
    ],
    disadvantages: [
      'Ignorance of other tribes breeds unfair myths and easily sparks avoidable distrust.',
    ],
    table: {
      title: 'Quick Snapshot of Selected Nigerian Ethnic Groups',
      headers: ['Group', 'Main Region', 'Famous Craft / Cuisine', 'Traditional Ruler Title'],
      rows: [
        ['Hausa-Fulani', 'North', 'Leatherwork, Tuwo, Suya', 'Emir / Sultan'],
        ['Yoruba', 'South-West', 'Aso-Oke, Adire, Amala', 'Oba / Ooni / Alaafin'],
        ['Igbo', 'South-East', 'Akwete cloth, Abacha, metalwork', 'Igwe / Obi / Eze'],
        ['Edo (Benin)', 'South-South', 'Lost-wax bronzes, coral beads', 'Oba of Benin'],
        ['Tiv', 'Middle Belt', 'Farming, Swange dance, Anger cloth', 'Tor Tiv'],
        ['Efik / Ibibio', 'South-South', 'Edikang Ikong, Afang, raffia', 'Obong / Oku Ibom'],
      ],
    },
    diagram: {
      title: 'Interdependent Regional Map of Nigeria',
      ascii:
        '      [ North: Hausa, Fulani, Kanuri (Grains, Cattle) ]\n' +
        '      [ Middle Belt: Tiv, Nupe, Igala (Yams, Rivers) ]\n' +
        '   [ West: Yoruba, Edo ]    [ East/Delta: Igbo, Efik, Ijaw ]',
      description: 'Every region contributes unique crops, crafts, music, and talent to the whole nation.',
    },
    workedExamples: [
      {
        problem: 'Give 2 clear examples showing how Nigerian ethnic groups depend on one another economically every single day.',
        steps: [
          '1. Cattle, onions, tomatoes, and beans grown in northern savannahs feed markets across Lagos, Enugu, and Port Harcourt daily.',
          '2. Palm oil, cocoa, garri, fish, and manufactured goods from southern states travel northward powering homes and factories.',
        ],
        answer: 'Two-way food and goods trade links every Nigerian region tightly together.',
      },
    ],
    keyPoints: [
      'Hausa-Fulani, Yoruba, and Igbo are Nigeria’s three largest groups among 250+ equal communities.',
      'Traditional ruler titles reflect rich history (Emir, Sultan, Oba, Obi, Igwe, Tor Tiv, Obong).',
      'Inter-regional trade and shared meals weave Nigeria together economically and socially.',
    ],
    topicSummary: 'Respecting Nigeria’s three major groups and 250+ rich communities celebrates shared heritage and mutual dependence.',
    practiceQuestions: [
      { question: 'Which traditional craft is globally famous from the ancient Edo (Benin) Kingdom?', options: ['Ice sculpting', 'Lost-wax bronze casting & brass plaques', 'Glass skyscrapers', 'Silk balloons'], answer: 'Lost-wax bronze casting & brass plaques', explanation: 'Masterpieces displayed in major museums worldwide.' },
      { question: 'Which ethnic group is closely associated with the *Tor Tiv* title and vibrant *Swange* dance?', options: ['Ijaw', 'Tiv', 'Yoruba', 'Kanuri'], answer: 'Tiv', explanation: 'Major agricultural heritage in Benue/Middle Belt.' },
      { question: 'Indigo tie-dye (*Adire*) and handwoven *Aso-Oke* cloth are classic celebrated crafts of the:', options: ['Yoruba', 'Efik', 'Kanuri', 'Nupe'], answer: 'Yoruba', explanation: 'Prized across Nigeria for weddings and festivals.' },
      { question: 'Rich leafy soups like *Edikang Ikong* and *Afang* originate proudly from:', options: ['Kano desert', 'Efik & Ibibio communities (Cross River / Akwa Ibom)', 'Sokoto', 'Maiduguri'], answer: 'Efik & Ibibio communities (Cross River / Akwa Ibom)', explanation: 'Now beloved across all Nigerian restaurants.' },
      { question: 'Approximately how many distinct ethnic groups make up Nigeria’s rich population?', options: ['3', '15', 'Over 250', '5,000'], answer: 'Over 250', explanation: 'Hausa-Fulani, Yoruba, and Igbo plus hundreds of proud communities.' },
      { question: 'Which daily practice BEST proves Nigerian regions depend upon each other?', options: ['Closing highways', 'North–south food, livestock, and goods trade filling every market', 'Banning other languages', 'Staying inside one town'], answer: 'North–south food, livestock, and goods trade filling every market', explanation: 'Trade unites regions practically every morning.' },
    ],
  },
  {
    id: 'ng-social-studies-t2-s3',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'Second Term',
    order: 11,
    title: 'Traditional Festivals & Heritage',
    summary: 'Purpose of festivals, famous Nigerian celebrations (Argungu, Osun-Osogbo, New Yam/Iri Ji, Durbar, Eyo, Calabar Carnival), heritage sites, and tourism.',
    readMinutes: 10,
    introduction:
      'Every year, talking drums rumble, painted masks swirl, bare-handed fishermen dive into rivers, and royal horses charge in glittering robes! Nigeria’s **traditional festivals and heritage sites** keep ancestral pride alive and welcome tourists worldwide.',
    definitions: [
      { term: 'Traditional Festival', meaning: 'Annual public celebration honouring harvest, rivers, unity, peace, bravery, or ancestral history.' },
      { term: 'Cultural Heritage', meaning: 'Priceless landmarks, shrines, palaces, art, oral epics, and music inherited from past generations.' },
      { term: 'Tourism', meaning: 'Travelling to admire natural wonders and cultural festivals—creating jobs for hotels, guides, and artisans!' },
      { term: 'Durbar Festival', meaning: 'Grand northern royal horse parade honouring Emirs during Eid celebrations (Kano, Katsina, Zazzau, Sokoto).' },
      { term: 'Argungu Fishing Festival', meaning: 'World-famous bare-hand gourd-and-net fishing contest on the River Matan Fada in Kebbi State.' },
      { term: 'New Yam Festival (Iri Ji / Iwa Ji)', meaning: 'Joyful Igbo/eastern harvest thanksgiving celebrating abundant yam crops and community unity.' },
    ],
    formulas: [
      { label: 'UNESCO World Heritage Sites in Nigeria', expression: 'Sukur Cultural Landscape (Adamawa)   +   Osun-Osogbo Sacred Grove (Osun)', notes: 'Protecting ancient landmarks brings international pride and sustainable eco-tourism!' },
    ],
    notes: [
      'During festivals, stay **safe and courteous**: follow crowd marshals, respect sacred customs politely, and keep streets clean of bottles and sachets!',
    ],
    sections: [
      {
        heading: 'Iconic Festivals Across Nigeria',
        paragraphs: [
          '**Eyo Festival** (Lagos — flowing white masquerades honouring past Obas), **Calabar Carnival** (Cross River — vibrant December "Africa’s Biggest Street Party"), **Ojude Oba** (Ijebu-Ode — dazzling family horse parades), and **Argungu** (Kebbi!).',
        ],
      },
      {
        heading: 'How Festivals Boost Local Economies',
        paragraphs: [
          'Visiting tourists fill local hotels, taste regional meals, hire tour guides, and buy handmade **Adire, bronze plaques, leather bags, and beads**—turning cultural pride directly into jobs and foreign income!',
        ],
      },
    ],
    typesList: [
      { name: 'Harvest Festivals', description: 'New Yam (Iri Ji) celebrating food abundance and thanksgiving.' },
      { name: 'Royal / Religious Festivals', description: 'Kano/Zaria Durbar, Ojude Oba, Eid, Christmas, Easter.' },
      { name: 'Water & Arts Festivals', description: 'Argungu Fishing, Osun-Osogbo, Calabar Carnival, Abuja Carnival.' },
    ],
    characteristics: [
      'Festivals reunite distant family branches returning home annually.',
      'Traditional dances, proverbs, and foods pass naturally from elders to children.',
    ],
    advantages: [
      'Preserves identity, resolves old family feuds, and attracts thriving tourism revenue.',
    ],
    disadvantages: [
      'Overcrowding or littering damages heritage grounds if poorly managed.',
    ],
    table: {
      title: 'Famous Nigerian Festivals Directory',
      headers: ['Festival', 'State / Region', 'Main Highlight'],
      rows: [
        ['Argungu Fishing', 'Kebbi (NW)', 'Thousands swim with gourds catching giant fish'],
        ['Durbar', 'Kano / Katsina / Sokoto', 'Colourful decorated royal cavalry parade'],
        ['Eyo (Adamu Orisha)', 'Lagos (SW)', 'Majestic white-robed masquerades with palm staffs'],
        ['New Yam (Iri Ji)', 'South-East States', 'Thanksgiving roasted/pounded yam harvest feast'],
        ['Osun-Osogbo', 'Osun (SW)', 'Sacred forest grove UNESCO cultural procession'],
        ['Calabar Carnival', 'Cross River (SS)', 'Colourful street bands, costumes & tourism'],
      ],
    },
    diagram: {
      title: 'Cultural Heritage Value Chain',
      ascii:
        '   Preserved Heritage + Festivals ─► Visitors & Tourism ─► Local Jobs & Unity!',
      description: 'Caring for shrines, palaces, and festivals creates cultural pride AND real prosperity.',
    },
    workedExamples: [
      {
        problem: 'Name 3 groups of local workers in a Nigerian city who earn extra honest income whenever a major cultural festival takes place.',
        steps: [
          '1. Hotel, guesthouse, and transport drivers carrying visitors.',
          '2. Food vendors and caterers serving traditional dishes.',
          '3. Local craft makers selling beads, woven cloth, drums, and souvenirs.',
        ],
        answer: 'Hospitality/transport, food vendors, and local artisans/guides.',
      },
    ],
    keyPoints: [
      'Festivals honour harvest, history, royalty, peace, and community reunions.',
      'Know Argungu (Kebbi), Durbar (North), Eyo (Lagos), New Yam (SE), and Calabar Carnival (Cross River).',
      'Nigeria’s UNESCO heritage sites include Sukur Landscape and Osun-Osogbo Grove.',
    ],
    topicSummary: 'Vibrant traditional festivals and guarded heritage landmarks unite families, educate youth, and power tourism.',
    practiceQuestions: [
      { question: 'In which Nigerian state is the world-famous Argungu bare-hand Fishing Festival celebrated?', options: ['Ogun', 'Kebbi', 'Enugu', 'Delta'], answer: 'Kebbi', explanation: 'Held on the Matan Fada River in Kebbi State.' },
      { question: 'Which dazzling royal horse-riding parade takes place across Kano, Katsina, and Zazzau during Eid celebrations?', options: ['Eyo', 'Durbar festival', 'Calabar Carnival', 'New Yam'], answer: 'Durbar festival', explanation: 'Showcases ornate northern cavalry and Emir traditions.' },
      { question: 'Which two Nigerian sites are famously recognized as UNESCO World Heritage cultural sites?', options: ['Lekki Toll & Third Mainland', 'Sukur Cultural Landscape & Osun-Osogbo Sacred Grove', 'Kano Airport & Abuja Mall', 'Lokoja Bridge'], answer: 'Sukur Cultural Landscape & Osun-Osogbo Sacred Grove', explanation: 'Treasured globally for heritage and architecture.' },
      { question: 'The annual white-robed *Eyo* masquerade festival is uniquely iconic to:', options: ['Lagos', 'Kaduna', 'Makurdi', 'Jos'], answer: 'Lagos', explanation: 'Celebrates Lagos Island royalty and heritage.' },
      { question: 'What is the central theme of the Igbo *New Yam (Iri Ji)* festival?', options: ['Car racing', 'Harvest thanksgiving, unity, and eating new yams with joy', 'Boxing match', 'Rainstorm warning'], answer: 'Harvest thanksgiving, unity, and eating new yams with joy', explanation: 'Unites kin home and abroad annually.' },
      { question: 'How do vibrant cultural festivals directly boost the local Nigerian economy?', options: ['Closing shops', 'Attracting tourists who spend on hotels, food, transport, and crafts', 'Increasing litter only', 'Raising taxes on students'], answer: 'Attracting tourists who spend on hotels, food, transport, and crafts', explanation: 'Tourism generates wide community jobs.' },
    ],
  },
  {
    id: 'ng-social-studies-t2-s4',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'Second Term',
    order: 12,
    title: 'Respect for Religious Diversity',
    summary: 'Major faiths in Nigeria (Christianity, Islam, Traditional African Religion), shared moral virtues, freedom of worship, interfaith harmony, and rejecting extremism.',
    readMinutes: 9,
    introduction:
      'Nigeria is richly blessed with faithful **Christians, Muslims, and practitioners of African Traditional Religions** living side by side in the very same streets, classrooms, and even families! Mutual respect keeps faith a **force for peace and kindness**, never division.',
    definitions: [
      { term: 'Religious Diversity', meaning: 'Peaceful coexistence of multiple faiths and worship traditions within one nation.' },
      { term: 'Freedom of Worship', meaning: 'Constitutional right guaranteeing every citizen freedom to practise their chosen faith peacefully without harassment.' },
      { term: 'Religious Tolerance', meaning: 'Respecting neighbours’ prayers, holy books, attire, and festivals warmly even if you worship differently.' },
      { term: 'Interfaith Dialogue', meaning: 'Religious leaders and youths meeting openly to resolve rumours swiftly and preach peace together.' },
      { term: 'Religious Extremism / Fanaticism', meaning: 'Dangerous hateful intolerance claiming violence or forced conversion is justified—**rejected by true peace-loving faiths!**' },
      { term: 'Shared Moral Values', meaning: 'Honesty, charity (*zakat/almsgiving*), forgiveness, caring for orphans, truthfulness, and forbidding murder/theft.' },
    ],
    formulas: [
      { label: 'Core Interfaith Golden Rule', expression: 'Treat Every Neighbour’s Faith with the EXACT Respect You Want for Your Own!', notes: 'Violence hurts innocent families of ALL religions—peace benefits everyone equally.' },
    ],
    notes: [
      'True faith builds **love, charity, and mercy**—never let politicians or viral social-media rumours manipulate you into hating classmates over religion!',
    ],
    sections: [
      {
        heading: 'Three Main Religious Streams in Nigeria',
        paragraphs: [
          '1) **Christianity** (Bible, Church, Sunday worship, Christmas/Easter). 2) **Islam** (Qur’an, Mosque, Friday Jumu’ah, Eid-el-Fitr/Eid-el-Kabir). 3) **Traditional African Religion** (community elders/shrines honouring Supreme God through ancestral values and nature).',
        ],
      },
      {
        heading: 'Practical Ways Students Build Harmony',
        paragraphs: [
          'Keep respectful silence during classmates’ prayers, wish friends happy Eid/Christmas warmly, refuse to forward unverified inflammatory WhatsApp audio notes, and form joint charity drives helping sick neighbours!',
        ],
      },
    ],
    typesList: [
      { name: 'Christianity', description: 'Churches, Bible, love your neighbour, Easter & Christmas.' },
      { name: 'Islam', description: 'Mosques, Qur’an, Five Pillars, charity (Zakat), Eid.' },
      { name: 'African Traditional Faiths', description: 'Oral wisdom, community ethics, honesty oaths, festivals.' },
    ],
    characteristics: [
      'All three emphasize truthfulness, respect for parents, helping the poor, and peaceful living.',
      'Section 38 of Nigeria’s Constitution guarantees peaceful freedom of thought and religion.',
    ],
    advantages: [
      'Interfaith cooperation builds strong moral schools, charity clinics, and peaceful cities.',
    ],
    disadvantages: [
      'Mockery, stereotyping, and fake rumours trigger senseless tragic conflicts destroying livelihoods.',
    ],
    table: {
      title: 'Shared Virtues Across Nigerian Faiths',
      headers: ['Virtue', 'How It Shows in Society'],
      rows: [
        ['Truthfulness', 'Refusing lies, cheating, and false rumours'],
        ['Charity & Kindness', 'Sharing food/clothes with orphans and hungry neighbours'],
        ['Forgiveness', 'Reconciling calmly after arguments instead of revenge'],
        ['Respect for Life', 'Condemning murder, mob violence, and destruction'],
      ],
    },
    diagram: {
      title: 'Interfaith Peace Bridge',
      ascii:
        '   [Christianity]  ──┐\n' +
        '   [   Islam    ]  ──┼──► SHARED RESPECT, CHARITY & PEACE!\n' +
        '   [Traditional ]  ──┘',
      description: 'Common moral values unite diverse worship traditions inside one harmonious nation.',
    },
    workedExamples: [
      {
        problem: 'A viral voice note on WhatsApp urges students to boycott and insult classmates of another religion after a rumour from another city. What is the WISE civic response?',
        steps: [
          '1. DO NOT forward unverified inflammatory rumours.',
          '2. Verify calm facts from trusted teachers, parents, or community leaders.',
          '3. Stand warmly beside your classmates emphasizing unity and mutual respect!',
        ],
        answer: 'Do not share rumours, verify calmly, and defend classmate harmony.',
      },
    ],
    keyPoints: [
      'Nigeria’s Constitution protects peaceful freedom of worship for every citizen.',
      'All major faiths share honesty, mercy, charity, and respect for human life.',
      'Reject religious mockery, fake viral rumours, and violent extremism.',
    ],
    topicSummary: 'Respecting freedom of worship and highlighting shared moral virtues keeps Nigerian communities peaceful and united.',
    practiceQuestions: [
      { question: 'Which Nigerian constitutional right protects citizens choosing to worship peacefully without bullying or force?', options: ['Right to speed', 'Freedom of thought, conscience, and religion', 'Right to litter', 'Right to cheat'], answer: 'Freedom of thought, conscience, and religion', explanation: 'Guaranteed to every Nigerian citizen.' },
      { question: 'Which moral value is shared strongly by Christianity, Islam, and Traditional Nigerian ethics?', options: ['Revenge', 'Charity, honesty, and respect for human life', 'Mocking strangers', 'Hatred'], answer: 'Charity, honesty, and respect for human life', explanation: 'Core common bridge across faiths.' },
      { question: 'What should a responsible student do upon receiving an angry unverified religious rumour on WhatsApp?', options: ['Forward to 50 groups immediately', 'Refuse to share it and verify calmly with trusted adults', 'Insult classmates', 'Start a protest'], answer: 'Refuse to share it and verify calmly with trusted adults', explanation: 'Stops dangerous panic and fake-news conflict.' },
      { question: 'Open respectful meetings where Christian and Muslim leaders preach peace together are called:', options: ['Religious wars', 'Interfaith dialogue', 'Extremism', 'Boycotts'], answer: 'Interfaith dialogue', explanation: 'Builds trust and cools tensions rapidly.' },
      { question: 'When classmates celebrate Eid or Christmas happily, the BEST friendly gesture is:', options: ['Mock their clothing', 'Wish them well politely and respect their joy', 'Hide their books', 'Argue fiercely'], answer: 'Wish them well politely and respect their joy', explanation: 'Simple warmth strengthens community bonds.' },
      { question: 'Dangerous intolerance claiming violence against different believers is acceptable is called:', options: ['Tolerance', 'Patriotism', 'Religious extremism / fanaticism', 'Hospitality'], answer: 'Religious extremism / fanaticism', explanation: 'Rejected firmly by all true peace-loving communities.' },
    ],
  },
  {
    id: 'ng-social-studies-t2-s5',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'Second Term',
    order: 13,
    title: 'Transportation Systems in Nigeria',
    summary: 'Modes of transport (road, rail, water, air, pipeline), traditional vs modern, Nigerian hubs (Apapa, Lagos–Ibadan rail, airports), and road safety basics.',
    readMinutes: 10,
    introduction:
      'Without smooth transport, Kano tomatoes rot before reaching Lagos markets, sick patients stall far from hospitals, and children hike miles to school! Nigeria connects cities across **road, rail, water, air, and pipelines**.',
    definitions: [
      { term: 'Transportation', meaning: 'Safe movement of people, farm produce, raw materials, and goods from one place to another.' },
      { term: 'Road Transport', meaning: 'Most flexible door-to-door network (buses, cars, trucks, tricycles/*keke*, motorcycles/*okada*).' },
      { term: 'Rail Transport', meaning: 'Steel trains moving massive heavy freight and passengers cheaply overland (e.g., **Abuja–Kaduna**, **Lagos–Ibadan**, **Warri–Itakpe**!).' },
      { term: 'Water Transport', meaning: 'Canoes, ferries, and ocean ships moving bulky imports/exports cheaply (Apapa/Tin Can Lagos, Onne, Warri, River Niger).' },
      { term: 'Air Transport', meaning: 'Fastest mode connecting distant states and continents (Abuja, Lagos, Kano, Port Harcourt, Enugu airports).' },
      { term: 'Pipeline Transport', meaning: 'Sealed steel pipes moving crude oil, refined petrol, and natural gas steadily across Nigeria without road tankers.' },
    ],
    formulas: [
      { label: 'Core Mode Selection Trade-Off', expression: 'Fastest = AIR   |   Cheapest Heavy Bulk = WATER / RAIL   |   Best Door-to-Door = ROAD', notes: 'Fresh perishable goods & emergencies favour air/fast road; cement, coal, and containers favour rail/sea!' },
    ],
    notes: [
      'Always wear **seatbelts** inside cars, **helmets** on motorcycles, use **pedestrian overhead bridges** on expressways, and avoid overloaded vehicles!',
    ],
    sections: [
      {
        heading: 'From Traditional to Modern Mobility',
        paragraphs: [
          'Long ago, goods travelled by foot head-loads, donkeys, camels (northern caravans!), and wooden dug-out canoes. Modern asphalt highways, fast standard-gauge rail lines, and jetliners compress week-long journeys into **one comfortable hour**!',
        ],
      },
      {
        heading: 'Challenges Facing Nigerian Transport',
        paragraphs: [
          'Potholes, traffic gridlock, overloaded trucks destroying roads early, unlit night highways, and river accidents without life-jackets challenge mobility—making road repair, railway expansion, and FRSC safety crucial!',
        ],
      },
    ],
    typesList: [
      { name: 'Land (Road & Rail)', description: 'Flexible daily commuting + heavy freight corridors.' },
      { name: 'Water (Inland & Sea)', description: 'International shipping containers + riverine ferries.' },
      { name: 'Air & Pipelines', description: 'Rapid international travel + continuous oil/gas delivery.' },
    ],
    characteristics: [
      'Always wear a certified **life-jacket** when boarding riverine canoes or Lagos/Delta ferries!',
      'Pipelines cut tanker road crashes dramatically when protected against vandalism.',
    ],
    advantages: [
      'Reliable transport links farms to urban buyers, slashes food waste, and creates booming jobs.',
    ],
    disadvantages: [
      'Over-reliance on road trucks alone damages asphalt highways and raises crash rates.',
    ],
    table: {
      title: 'Comparing Five Modern Transport Modes',
      headers: ['Mode', 'Speed', 'Cost for Heavy Goods', 'Main Limitation'],
      rows: [
        ['Road', 'Moderate', 'Medium–High', 'Traffic jams & potholes'],
        ['Rail', 'Moderate–Fast', 'Low (best overland bulk)', 'Fixed tracks only'],
        ['Water', 'Slow', 'Lowest (giant ships)', 'Needs rivers/deep seaports'],
        ['Air', 'Fastest', 'Very High', 'Costly; airport hubs only'],
        ['Pipeline', 'Continuous', 'Very Low (once laid)', 'Only fluids/gas; vandalism risk'],
      ],
    },
    diagram: {
      title: 'Nigeria’s Multi-Modal Transport Web',
      ascii:
        '   Farms/Factories ─[Road]─► [Rail / Seaport / Airport] ─► Global & City Markets',
      description: 'Combining road, rail, water, and air keeps goods flowing faster and cheaper nationwide.',
    },
    workedExamples: [
      {
        problem: 'Pick the BEST transport mode for each: (a) 500 tonnes of steel bars from Itakpe to Warri, (b) Urgent fragile medical blood sample from Abuja to Lagos, (c) Carrying passengers right to their doorstep.',
        steps: [
          '(a) Heavy bulk overland → Rail transport.',
          '(b) Time-critical emergency → Air transport.',
          '(c) Direct doorstep access → Road transport.',
        ],
        answer: '(a) Rail, (b) Air, (c) Road.',
      },
    ],
    keyPoints: [
      'Five main modern modes: Road, Rail, Water, Air, and Pipeline.',
      'Road wins door-to-door flexibility; Rail/Water win bulk economy; Air wins speed.',
      'Wear seatbelts, helmets, and ferry life-jackets every single trip.',
    ],
    topicSummary: 'Integrated road, rail, water, air, and pipeline networks connect Nigerian farms, ports, cities, and families safely.',
    practiceQuestions: [
      { question: 'Which mode of transport provides the BEST door-to-door flexibility between homes, farms, and markets?', options: ['Air transport', 'Sea shipping', 'Road transport', 'Pipeline'], answer: 'Road transport', explanation: 'Connects straight to streets and rural villages.' },
      { question: 'Which transport mode is BEST suited for moving 10,000 tonnes of imported vehicles cheaply across oceans?', options: ['Helicopter', 'Ocean water shipping (cargo vessels)', 'Bicycle', 'Pipeline'], answer: 'Ocean water shipping (cargo vessels)', explanation: 'Lowest cost per tonne for giant heavy cargo.' },
      { question: 'Which essential safety gear MUST passengers wear on every boat or river ferry across Lagos or Niger Delta?', options: ['Sunglasses', 'Approved floating life-jacket', 'Wool coat', 'Heavy backpack'], answer: 'Approved floating life-jacket', explanation: 'Saves lives during sudden capsize emergencies.' },
      { question: 'Which transport mode moves crude oil and natural gas continuously underground without tanker traffic?', options: ['Rail', 'Pipeline transport', 'Aeroplane', 'Ferry'], answer: 'Pipeline transport', explanation: 'Steady safe fluid/gas transport.' },
      { question: 'Which modern standard-gauge Nigerian rail line links Abuja smoothly to Kaduna?', options: ['Abuja–Kaduna railway', 'Lagos–Kano air route', 'River Benue ferry', 'Apapa pier'], answer: 'Abuja–Kaduna railway', explanation: 'Fast comfortable modern passenger/freight corridor.' },
      { question: 'Why is AIR transport rarely used to haul cheap heavy sand and gravel across Nigeria?', options: ['Too dusty', 'Very expensive cost per tonne compared to road/rail', 'Too slow', 'Zero airports'], answer: 'Very expensive cost per tonne compared to road/rail', explanation: 'Reserved for urgent passengers and high-value light cargo.' },
    ],
  },
  {
    id: 'ng-social-studies-t2-s6',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'Second Term',
    order: 14,
    title: 'Communication: Past & Modern',
    summary: 'Traditional Nigerian communication (town criers, talking drums, gongs, smoke) vs modern (radio, TV, GSM phones, internet, email), benefits, and digital responsibility.',
    readMinutes: 9,
    introduction:
      'Long before WhatsApp pinged in 1 second, Nigerian villages spread vital news across hills using **talking drums (*gangan*), metal gongs (*ekwe/ogene*), and town criers**! Today, satellites and smartphones turn the entire planet into one tiny village.',
    definitions: [
      { term: 'Communication', meaning: 'Exchanging ideas, news, feelings, and instructions clearly between sender and receiver.' },
      { term: 'Traditional Communication', meaning: 'Indigenous tools: **town criers**, **talking drums**, **wood/metal gongs**, **flutes/horns**, smoke signals, and oral messengers.' },
      { term: 'Modern Communication', meaning: 'Electronic & digital networks: **radio, TV, landline/GSM mobile phones, email, video calls, websites, postal couriers**.' },
      { term: 'Mass Media', meaning: 'Channels reaching millions simultaneously: newspapers, radio stations, TV broadcasts, online portals.' },
      { term: 'Feedback', meaning: 'Receiver’s reply confirming the message was heard and understood accurately.' },
      { term: 'Digital Misinformation', meaning: 'False rumours and doctored news spreading rapidly across social media—ALWAYS verify before sharing!' },
    ],
    formulas: [
      { label: 'Core Communication Loop', expression: 'Sender  ─[Message / Channel]─►  Receiver  ─[Feedback]─►  Sender', notes: 'Without clear **feedback**, you never know if your listener truly understood!' },
    ],
    notes: [
      'Think **T.H.I.N.K.** before posting online: Is it **T**rue? **H**elpful? **I**nspiring? **N**ecessary? **K**ind?',
    ],
    sections: [
      {
        heading: 'Role of Traditional Town Criers & Talking Drums',
        paragraphs: [
          'Even today in rural towns, **town criers** clang gongs at dawn announcing community sanitation, immunizations, and Oba/Igwe meetings—reaching elders without smartphones or electricity!',
        ],
      },
      {
        heading: 'Smart Safe Mobile & Internet Habits',
        paragraphs: [
          'Modern GSM phones (MTN, Airtel, Glo, 9mobile) revolutionized Nigerian banking, schooling, telemedicine, and farming weather tips. Never cyber-bully classmates, never share home addresses with strangers online, and protect passwords fiercely!',
        ],
      },
    ],
    typesList: [
      { name: 'Traditional', description: 'Town criers, talking drums, gongs (*ogene*), flutes, oral messengers.' },
      { name: 'Print & Broadcast Mass Media', description: 'Newspapers, AM/FM radio, satellite/DTT television.' },
      { name: 'Digital / ICT', description: 'Smartphones, email, SMS, video classrooms, e-commerce.' },
    ],
    characteristics: [
      'Modern digital messages cross oceans instantly regardless of weather or hills.',
      'Good communication requires respectful tone and active listening.',
    ],
    advantages: [
      'Saves travel risk/cost, accelerates emergency rescue, and opens global learning offline/online.',
    ],
    disadvantages: [
      'Fake news, online scams, cyber-bullying, and screen addiction harm careless users.',
    ],
    table: {
      title: 'Traditional vs Modern Communication',
      headers: ['Feature', 'Traditional (e.g., Drum / Crier)', 'Modern (e.g., Phone / Radio)'],
      rows: [
        ['Speed & Reach', 'Slow; local village range', 'Instant; global reach'],
        ['Power Needed', 'Zero electricity', 'Battery / grid / satellite'],
        ['Cost', 'Very low / community duty', 'Airtime, data & device cost'],
        ['Still Useful?', 'Yes — rural local alerts!', 'Yes — global daily life'],
      ],
    },
    diagram: {
      title: 'Basic Communication Model',
      ascii:
        '   [Sender] ──► [Channel: Voice / Drum / Phone] ──► [Receiver]\n' +
        '      ▲                                                   │\n' +
        '      └────────────────── [Feedback] ◄────────────────────┘',
      description: 'Two-way feedback confirms clarity and prevents costly misunderstandings.',
    },
    workedExamples: [
      {
        problem: 'Give 2 situations where a **radio broadcast** or **town crier** beats sending a WhatsApp message inside Nigeria.',
        steps: [
          '1. Reaching elders in off-grid rural villages without smartphones, data, or constant charging.',
          '2. Delivering urgent flood/health announcements simultaneously across millions of listeners via battery radio.',
        ],
        answer: 'Off-grid rural communities and wide simultaneous emergency alerts.',
      },
    ],
    keyPoints: [
      'Effective communication requires clear Sender → Channel → Receiver → Feedback.',
      'Traditional gongs, talking drums, and town criers still serve rural alerts without power.',
      'Verify online rumours first and practise T.H.I.N.K. kindness on digital platforms.',
    ],
    topicSummary: 'From talking drums to instant satellite phones, responsible communication unites communities and spreads knowledge safely.',
    practiceQuestions: [
      { question: 'Which of these is a classic TRADITIONAL Nigerian communication tool?', options: ['Email', 'Town crier’s metal gong (*ogene*) & talking drum', 'Smartphone SMS', 'Satellite dish'], answer: 'Town crier’s metal gong (*ogene*) & talking drum', explanation: 'Broadcasts news locally without electricity.' },
      { question: 'In the communication loop, the receiver’s response confirming they understood the message is called:', options: ['Noise', 'Feedback', 'Static', 'Gossip'], answer: 'Feedback', explanation: 'Completes two-way understanding.' },
      { question: 'Which digital habit helps stop panic and harm caused by viral fake news online?', options: ['Share fast before reading', 'Verify facts from reliable official sources BEFORE forwarding', 'Add angry emojis', 'Post private addresses'], answer: 'Verify facts from reliable official sources BEFORE forwarding', explanation: 'Critical digital citizenship.' },
      { question: 'Which modern communication tool reaches MILLIONS of listeners cheaply even when mobile data is down?', options: ['Private letter', 'FM/AM Radio broadcast', 'Single drum', 'Noticeboard'], answer: 'FM/AM Radio broadcast', explanation: 'Ideal for nationwide emergency alerts and learning.' },
      { question: 'What major advantage do modern GSM phones offer over historical oral messengers?', options: ['Travel slower', 'Instant two-way communication across thousands of kilometres', 'Require horses', 'Cannot send voice'], answer: 'Instant two-way communication across thousands of kilometres', explanation: 'Saves massive travel time and expense.' },
      { question: 'Using phones or social media repeatedly to threaten, mock, or embarrass a classmate online is called:', options: ['Feedback', 'Cyber-bullying', 'Integration', 'Patriotism'], answer: 'Cyber-bullying', explanation: 'Harmful, unacceptable, and often illegal.' },
    ],
  },
  {
    id: 'ng-social-studies-t2-s7',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'Second Term',
    order: 15,
    title: 'Science & Technology in Society',
    summary: 'How science discovers truth and technology builds practical tools transforming Nigerian farming, medicine, education, banking, and home comfort—plus wise responsible use.',
    readMinutes: 9,
    introduction:
      'Think of your morning: alarm phone, electric light, toothpaste, filtered borehole water, school bus, solar calculator! **Science** asks *"Why does it happen?"*, while **Technology** answers *"How do we build a tool to make life better?"*',
    definitions: [
      { term: 'Science', meaning: 'Organized study of nature through observation, questioning, testing, and experiments.' },
      { term: 'Technology', meaning: 'Applying scientific discoveries to invent practical tools, medicines, machines, and systems solving human problems.' },
      { term: 'ICT (Information & Comm. Tech)', meaning: 'Computers, internet, phones, and apps driving modern banking, classrooms, and remote jobs.' },
      { term: 'Biotechnology / Improved Seeds', meaning: 'Drought- and disease-resistant cassava/maize helping Nigerian farmers harvest more food per hectare!' },
      { term: 'Vaccination & Diagnostics', meaning: 'Medical science shielding millions of babies from polio, measles, and tetanus.' },
      { term: 'Responsible Innovation', meaning: 'Using tech creatively to help humanity—NOT for scams, weapons, or polluting rivers!' },
    ],
    formulas: [
      { label: 'Science → Technology Link', expression: 'Scientific Discovery  ──►  Applied Engineering  ──►  Everyday Tool Helping People!', notes: 'Example: Electricity physics → Solar PV panels → Silent bright Nigerian classrooms!' },
    ],
    notes: [
      'Technology is a **double-edged knife**: smartphones empower online learning AND banking—yet misused, they fuel distraction and fraud. **Human character guides technology!**',
    ],
    sections: [
      {
        heading: 'Positive Impacts Across Nigeria',
        paragraphs: [
          '**Health**: vaccines, X-rays, malaria rapid tests. **Farming**: tractors, solar irrigation pumps, silos. **Finance**: instant mobile transfers & cashless cards. **Education**: offline digital textbooks, projectors, and coding clubs!',
        ],
      },
      {
        heading: 'Managing Negative Side Effects',
        paragraphs: [
          'Industrial smoke pollutes air, reckless social media causes sleeplessness, and heavy e-waste harms soils. Nations solve these using **clean solar energy, strict NESREA rules, recycling, and digital balance**!',
        ],
      },
    ],
    typesList: [
      { name: 'Healthcare Tech', description: 'Vaccines, scanners, blood banks, telemedicine.' },
      { name: 'Agricultural Tech', description: 'Tractors, drip irrigation, improved crop varieties.' },
      { name: 'Home & Energy Tech', description: 'Solar panels, LED bulbs, refrigerators, water filters.' },
    ],
    characteristics: [
      'Encourages curiosity, honest testing, and evidence over superstition.',
      'Replaces back-breaking manual drudgery with clean efficient machines.',
    ],
    advantages: [
      'Raises life expectancy, multiplies farm harvests, and connects rural towns to global jobs.',
    ],
    disadvantages: [
      'Overuse damages eyes/sleep; pollution and cyber-fraud grow if ethics lag behind inventions.',
    ],
    table: {
      title: 'How Science & Technology Improve Nigerian Life',
      headers: ['Sector', 'Old Challenge', 'Modern Science/Tech Solution'],
      rows: [
        ['Medicine', 'Deadly polio & child fever', 'Vaccines, RDT malaria kits, antibiotics'],
        ['Farming', 'Low yield & spoilt crops', 'Improved seeds, irrigation, cold stores'],
        ['Banking', 'Travelling far carrying cash', 'Mobile banking apps, POS, USSD'],
        ['Energy', 'Dark homes & smoky kerosene', 'Quiet clean rooftop solar PV + LEDs'],
      ],
    },
    diagram: {
      title: 'From Curiosity to Community Benefit',
      ascii:
        '   Observe & Test (SCIENCE) ─► Build Tools (TECHNOLOGY) ─► Safer Better Life!',
      description: 'Ethics ensures every new invention lifts people rather than harming society.',
    },
    workedExamples: [
      {
        problem: 'Explain clearly ONE positive impact AND ONE negative misuse of smartphones among Nigerian teenagers.',
        steps: [
          'Positive: instant access to offline/online textbooks, dictionaries, math practice, and family safety calls.',
          'Negative: late-night screen addiction harming sleep/grades, or cyber-bullying/scam exposure.',
        ],
        answer: 'Positive: rich learning & safety; Negative: distraction & cyber-risks.',
      },
    ],
    keyPoints: [
      'Science discovers natural laws; technology builds useful tools solving real needs.',
      'Innovations lift health, farming, banking, education, and clean solar energy.',
      'Strong ethics and recycling tame pollution, cyber-crime, and screen overuse.',
    ],
    topicSummary: 'Curiosity-driven science and ethical technology power healthier, smarter, and cleaner Nigerian communities.',
    practiceQuestions: [
      { question: 'What is the cleanest difference between SCIENCE and TECHNOLOGY?', options: ['Identical words', 'Science discovers how nature works; technology applies that knowledge to build useful tools', 'Technology studies trees only', 'Science fixes tyres'], answer: 'Science discovers how nature works; technology applies that knowledge to build useful tools', explanation: 'Discovery feeds practical invention.' },
      { question: 'Which modern medical breakthrough wiped out wild polio cases across Nigeria?', options: ['Herbal smoke', 'Childhood vaccination science', 'Ignoring doctors', 'Heavy traffic'], answer: 'Childhood vaccination science', explanation: 'Protected millions of Nigerian children.' },
      { question: 'Which clean renewable home technology replaces smoky kerosene lanterns and loud petrol generators?', options: ['Coal stoves', 'Solar PV panels with LED bulbs', 'Burning tyres', 'Gas flares'], answer: 'Solar PV panels with LED bulbs', explanation: 'Silent, clean, and ideal for Nigerian sunshine.' },
      { question: 'Which smart agricultural innovation helps farmers grow lush tomatoes during dry Harmattan months?', options: ['Drought-fighting irrigation pumps & improved seeds', 'Waiting blindly', 'Cutting down shade trees', 'Flooding roads'], answer: 'Drought-fighting irrigation pumps & improved seeds', explanation: 'Enables year-round harvests.' },
      { question: 'Why is technology sometimes called a "double-edged knife"?', options: ['Slices bread twice', 'It can help society greatly OR cause harm depending on human character and ethics', 'Only sharp at night', 'Never safe'], answer: 'It can help society greatly OR cause harm depending on human character and ethics', explanation: 'Ethics steers inventions safely.' },
      { question: 'Which agency regulates pollution and e-waste harm caused by irresponsible industrial technology in Nigeria?', options: ['NFF', 'NESREA', 'WAEC', 'JAMB'], answer: 'NESREA', explanation: 'Protects air, water, and soil health.' },
    ],
  },
  {
    id: 'ng-social-studies-t2-s8',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'Second Term',
    order: 16,
    title: 'Saving, Banking & Smart Consumer Habits',
    summary: 'Needs vs wants, saving habits (piggy bank, thrift/esusu, bank accounts), CBN role, budgeting, spotting fake goods (NAFDAC/SON), and consumer rights.',
    readMinutes: 10,
    introduction:
      'Earning money takes hard work—**keeping and spending it wisely** builds lifelong freedom! Separating essential **needs** from impulsive **wants**, saving early, and checking **NAFDAC/SON** marks protect students and families from debt and fake products.',
    definitions: [
      { term: 'Need vs Want', meaning: '**Need** = essential for survival/school (food, water, uniform, shelter). **Want** = nice extra desire (latest sneaker, sweet soda).' },
      { term: 'Saving', meaning: 'Setting aside part of allowance or income safely **today** for emergencies, school fees, or future business!' },
      { term: 'Budget', meaning: 'Simple written plan listing expected **income** minus planned **savings & needs** before spending.' },
      { term: 'Bank & Thrift (Esusu / Ajo)', meaning: 'Safe institutions holding money securely (banks pay interest & protect deposits via NDIC; *Ajo/Esusu* builds group savings).' },
      { term: 'NAFDAC & SON', meaning: '**NAFDAC** tests foods/drugs/water; **SON** certifies safe industrial cables, tyres, bulbs, and goods!' },
      { term: 'Consumer Rights', meaning: 'Right to **safety, honest pricing, expiry dates, accurate weights**, and redress against cheated/fake sales.' },
    ],
    formulas: [
      { label: 'Smart Student Money Habit', expression: 'Income  ─►  Save First (e.g., 10–20%)  ─►  Buy Needs  ─►  Enjoy Small Wants!', notes: 'Wait **24 hours** before buying non-essential wants—impulse temptation fades fast!' },
    ],
    notes: [
      'NEVER buy **dented canned food, expired drugs, or water sachets missing NAFDAC numbers**—protect your kidneys and health ahead of "saving ₦50"!',
    ],
    sections: [
      {
        heading: 'Modern Safe Banking & Fraud Alerts',
        paragraphs: [
          'Keep your **ATM PIN, banking password, and 6-digit OTP code strictly SECRET**—no real Nigerian bank will EVER call or SMS asking for your PIN or OTP! Use genuine **Central Bank (CBN)** licensed banks insured by NDIC.',
        ],
      },
      {
        heading: 'Reading Labels Before Paying',
        paragraphs: [
          'Check **Expiry / Best-Before dates**, intact factory seals, ingredient warnings, NAFDAC registration numbers, and net weight grams on every packaged snack or medicine before handing over cash!',
        ],
      },
    ],
    typesList: [
      { name: 'Piggy Bank / Kolo', description: 'Great teen starter habit for small spare coins/notes.' },
      { name: 'Savings Account', description: 'Safe regulated bank account protecting funds from theft/fire.' },
      { name: 'Esusu / Ajo / Cooperative', description: 'Trusted traditional Nigerian rotational group savings.' },
    ],
    characteristics: [
      'Keep receipts for expensive electronics/shoes in case warranty faults arise.',
      'Avoid "get-rich-quick" Ponzi schemes promising magical doubled cash overnight!',
    ],
    advantages: [
      'Small regular savings grow into powerful emergency shields and business seed capital.',
    ],
    disadvantages: [
      'Impulsive showing-off traps even high earners in constant stress and borrowing.',
    ],
    table: {
      title: 'Need vs Want Examples',
      headers: ['Item', 'Category', 'Smart Priority'],
      rows: [
        ['Clean water & nutritious lunch', 'Need', 'Buy first'],
        ['Textbooks & school uniform', 'Need', 'Buy first'],
        ['Emergency health savings', 'Smart Priority', 'Save first'],
        ['Expensive trendy phone sticker', 'Want', 'Only after needs & savings!'],
      ],
    },
    diagram: {
      title: 'Smart Saving & Spending Flow',
      ascii:
        '   Allowance / Income ─► [1. Save First] ─► [2. Needs] ─► [3. Small Wants]',
      description: 'Saving BEFORE spending builds real discipline rather than hoping "leftovers" remain.',
    },
    workedExamples: [
      {
        problem: 'Tunde receives ₦5,000 monthly pocket allowance. He decides to save **20%** first every month. How much will he save in one school year (**10 months**)?',
        steps: [
          'Monthly saving = 20% × 5,000 = ₦1,000.',
          '10 months saving = 1,000 × 10 = ₦10,000!',
        ],
        answer: '₦10,000 saved effortlessly in one year!',
      },
    ],
    keyPoints: [
      'Needs come before wants—save a fixed portion FIRST before spending.',
      'Never share ATM PINs, passwords, or OTP codes with anyone claiming to be a bank.',
      'Always check NAFDAC/SON numbers and expiry dates before buying food, drugs, or electronics.',
    ],
    topicSummary: 'Budgeting needs, saving early, safe PIN habits, and checking NAFDAC/SON labels build lifelong financial wisdom.',
    practiceQuestions: [
      { question: 'Which of these items is clearly an essential **NEED** rather than a want?', options: ['Designer sunglasses', 'Clean drinking water and basic nutritious food', 'Latest video game', 'Luxury wristwatch'], answer: 'Clean drinking water and basic nutritious food', explanation: 'Vital for daily survival and health.' },
      { question: 'If Ada saves ₦500 every week from her allowance, how much will she accumulate after 12 weeks?', options: ['₦3,000', '₦5,000', '₦6,000', '₦12,000'], answer: '₦6,000', explanation: '500 × 12 = ₦6,000.' },
      { question: 'Which Nigerian agency inspects packaged foods, sachet water, and medicines for public safety?', options: ['FRSC', 'NAFDAC', 'INEC', 'NFF'], answer: 'NAFDAC', explanation: 'Always check for genuine NAFDAC registration numbers.' },
      { question: 'A stranger calls claiming to be from your parent’s bank urgently asking for a 6-digit OTP code. What should you do?', options: ['Read it fast', 'Refuse immediately and hang up—real banks NEVER ask for OTPs or PINs!', 'Text it via SMS', 'Post online'], answer: 'Refuse immediately and hang up—real banks NEVER ask for OTPs or PINs!', explanation: 'Classic phishing fraud trick.' },
      { question: 'Which agency sets and checks quality safety standards for electrical cables, tyres, and manufactured goods?', options: ['SON (Standards Organisation of Nigeria)', 'NTA', 'JAMB', 'NIPOST'], answer: 'SON (Standards Organisation of Nigeria)', explanation: 'Look for the SONCAP / NIS safety mark.' },
      { question: 'Writing down expected money coming in and planning savings & needs before spending is called:', options: ['Guessing', 'Budgeting', 'Borrowing', 'Gambling'], answer: 'Budgeting', explanation: 'Prevents impulsive overspending.' },
    ],
  },
];
