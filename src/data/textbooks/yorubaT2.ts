import type { ExtraSubjectTopic } from '../../types';

export const YORUBA_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-yor-2',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'Second Term',
    order: 9,
    title: 'Ojo Ose & Osu Odun (Days & Months)',
    summary:
      'Seven traditional Yoruba days of the week (Àìkú–Àbámẹ́ta) linked to cultural symbolism and the twelve months of the year (Oṣù Ṣẹ́rẹ́–Oṣù Ọ̀pẹ́), plus telling dates naturally.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Did you know Yoruba had its own rich week and seasonal lunar calendar centuries before European Monday-to-Sunday schedules reached Lagos? Every day name—from Ọjọ́ Àìkú (Sunday, day of immortality) to Ọjọ́ Àbámẹ́ta (Saturday, day of three resolutions)—reflects worship, market cycles, and work rhythms!',
    definitions: [
      { term: 'Ọjọ́ Ọ̀sẹ̀ (Days of the Week)', meaning: 'The seven named days in modern Yoruba: Àìkú, Ajé, Ìṣẹ́gun, Ọjọ́rú, Ọjọ́bọ̀, Ẹtì, and Àbámẹ́ta.' },
      { term: 'Ọjọ́ Ajé (Monday)', meaning: 'Literally "day of wealth/commerce"—named after Ajé, deity of trade and prosperity, marking the busy start of market and school work.' },
      { term: 'Ọjọ́ Ìṣẹ́gun (Tuesday)', meaning: 'Day of victory—a traditional day of triumphant planning and purposeful industry.' },
      { term: 'Oṣù Ọdún (Months of the Year)', meaning: 'Twelve standardized Yoruba month names starting with Ṣẹ́rẹ́ (January) and ending with Ọ̀pẹ́ (December), anchored to farming seasons.' },
      { term: 'Ọjọ́ Àbámẹ́ta (Saturday)', meaning: 'Literally "day of three proposals/resolutions"—the weekend rest and social celebration day.' },
    ],
    formulas: [
      { label: '7-Day Week Sequence Formula', expression: 'Àìkú (Sun) → Ajé (Mon) → Ìṣẹ́gun (Tue) → Ọjọ́rú (Wed) → Ọjọ́bọ̀ (Thu) → Ẹtì (Fri) → Àbámẹ́ta (Sat)', notes: 'Notice "Ọjọ́" (day) precedes most names cleanly when saying "On Monday" = "Ní Ọjọ́ Ajé".' },
      { label: 'Date Expression Pattern', expression: 'Ọjọ́ + [Day Name] + Ọjọ́ + [Ordinal Number, e.g. kẹwàá] + Oṣù + [Month Name] + Ọdún + [Year]', notes: 'Example: Ọjọ́ Ajé, ọjọ́ kẹwàá oṣù Ẹrẹ̀nà (Monday, 10th of March).' },
    ],
    sections: [
      {
        heading: 'The Seven Days of the Yoruba Week and Cultural Origins',
        paragraphs: [
          'Traditional Yoruba communities observed a sacred 4-day market cycle (Ọjọ́ Awo, Ọjọ́ Ògún, Ọjọ́ Jàkúta, Ọjọ́ Ọbàtálá) alongside the 7-day modern week adapted in the 19th century: Àìkú (Sunday—no death/longevity), Ajé (Monday—wealth), Ìṣẹ́gun (Tuesday—victory), Ọjọ́rú (Wednesday—day of confusion/deliberation), Ọjọ́bọ̀ (Thursday—day of new creation), Ẹtì (Friday—day of postponement/pause), and Àbámẹ́ta (Saturday—three suggestions).',
          'Students frequently mix up Ọjọ́rú (Wednesday) and Ọjọ́bọ̀ (Thursday): think "Rú" precedes "Bọ̀" alphabetically just as Wednesday comes before Thursday, and remember Ẹtì (Friday) sounds crisp before Àbámẹ́ta (Saturday).',
        ],
      },
      {
        heading: 'Twelve Months of the Year (Oṣù Méjìlá) and Seasonal Ties',
        paragraphs: [
          'Yoruba months echo agricultural weather and festivals: Ṣẹ́rẹ́ (Jan—dry harmattan rattles), Èrèlé (Feb), Ẹrẹ̀nà (Mar—early rain), Igbe (Apr), Èbìbì (May—thick foliage), Okúdù (Jun), Agẹmọ (Jul—festival month), Ògún (Aug—iron/yam festival), Ọwẹ́wẹ̀ (Sep), Ọ̀wàrà (Oct—heavy downpour), Bélú (Nov), and Ọ̀pẹ́ (Dec—thanksgiving/palm harvest).',
          'Knowing all twelve names lets you write formal letters ("Lẹ́tà"), diaries, and newspaper headers entirely in idiomatic Yoruba without borrowing English month spellings!',
        ],
      },
    ],
    typesList: [
      { name: 'Ọjọ́ Ọ̀sẹ̀ Mẹ́je (7-Day Cycle)', description: 'Modern school/civic week used across churches, mosques, schools, and courts.', example: 'Àìkú, Ajé, Ìṣẹ́gun, Ọjọ́rú, Ọjọ́bọ̀, Ẹtì, Àbámẹ́ta.' },
      { name: 'Ọ̀sẹ̀ Ìbílẹ̀ (4-Day Market Week)', description: 'Ancestral 4-day rotational market cycle still used in traditional towns like Ile-Ife and Oyo.', example: 'Ọjọ́ Ojà (every 5th inclusive day = 4-day interval).' },
      { name: 'Oṣù Ọdún Méjìlá (12 Months)', description: 'Agricultural/festival month calendar standardized for civic dates.', example: 'Oṣù Ṣẹ́rẹ́ (Jan), Oṣù Ògún (Aug), Oṣù Ọ̀pẹ́ (Dec).' },
    ],
    characteristics: [
      'Every Yoruba day and month name carries explicit cultural or seasonal meaning rather than arbitrary Roman deity labels.',
      'Sub-dots on Ṣẹ́rẹ́, Ẹrẹ̀nà, Ọjọ́rú, Ọjọ́bọ̀, Àbámẹ́ta, and Ọ̀pẹ́ are mandatory in WAEC/BECE orthography.',
      'Ordinal numbers (kínní, kejì, kẹta...) always follow "ọjọ́" when stating calendar dates.',
      'Time words like "òní" (today), "ọ̀la" (tomorrow), and "àná" (yesterday) pair naturally with day names.',
    ],
    advantages: [
      'Connects language learning directly with indigenous history, market systems, and farming heritage.',
      'Enables writing fully authentic dates on formal Yoruba letters and school journals.',
      'Prevents confusion in reading Yoruba radio broadcasts, news bulletins, and cultural invitations.',
    ],
    disadvantages: [
      'Urban youth often default to English loanwords ("Mọ́ńdè", "Jánúárì"), letting native names fade.',
      'Omitting tone marks or sub-dots on Oṣù Ọ̀wàrà or Ọjọ́bọ̀ triggers spelling penalties in exams.',
      'Regional variations exist in older 4-day market schedules across Ekiti, Ijebu, and Oyo dialects.',
    ],
    table: {
      title: 'Quick Yoruba Week & Sample Months Reference Table',
      headers: ['English', 'Yoruba Name', 'Cultural Meaning / Cue', 'Tone & Sub-Dot Check'],
      rows: [
        ['Sunday', 'Ọjọ́ Àìkú', 'Day of immortality / worship', 'Low-High on Àìkú; dots under Ọjọ́'],
        ['Monday', 'Ọjọ́ Ajé', 'Day of wealth and commerce', 'Mid-High on Ajé; no sub-dot on e'],
        ['Wednesday', 'Ọjọ́rú', 'Day of deliberation', 'Dots under both Ọ and ọ'],
        ['Friday', 'Ọjọ́ Ẹtì', 'Day of pause / preparation', 'Dot under Ẹ; low tone on tì'],
        ['January', 'Oṣù Ṣẹ́rẹ́', 'Dry season calabash rattle month', 'Dots under ṣ in Oṣù and Ṣ, ẹ in Ṣẹ́rẹ́'],
        ['October', 'Oṣù Ọ̀wàrà', 'Heavy late-rains month', 'Dot under first Ọ̀; low tones'],
      ],
    },
    diagram: {
      title: 'Circular Cycle of the Yoruba 7-Day Week',
      ascii:
        '            Ọjọ́ Àìkú (Sun)\n' +
        '        /                  \\\n' +
        '  Àbámẹ́ta (Sat)          Ọjọ́ Ajé (Mon)\n' +
        '     |                        |\n' +
        '  Ọjọ́ Ẹtì (Fri)          Ọjọ́ Ìṣẹ́gun (Tue)\n' +
        '        \\                  /\n' +
        '      Ọjọ́bọ̀ (Thu) — Ọjọ́rú (Wed)',
      description: 'Weekly wheel linking Àìkú through Àbámẹ́ta in continuous civic and market order.',
    },
    workedExamples: [
      {
        problem: 'Translate into accurate dotted Yoruba: "Today is Thursday, the fifth day of May."',
        steps: [
          'Translate "Today is": Òní ni...',
          'Identify Thursday: Ọjọ́bọ̀.',
          'Translate "fifth day": ọjọ́ karùn-ún.',
          'Identify May: Oṣù Èbìbì.',
          'Combine cleanly with tone marks and sub-dots.',
        ],
        answer: 'Òní ni Ọjọ́bọ̀, ọjọ́ karùn-ún oṣù Èbìbì.',
      },
      {
        problem: 'Which Yoruba month precedes Oṣù Ọ̀pẹ́, and how do you say "Tomorrow is Saturday"?',
        steps: [
          'Recall the last three months: October (Ọ̀wàrà), November (Bélú), December (Ọ̀pẹ́).',
          'So the month before December is Oṣù Bélú (November).',
          'Translate "Tomorrow is Saturday": Ọ̀la ni Ọjọ́ Àbámẹ́ta.',
        ],
        answer: 'Month before Oṣù Ọ̀pẹ́ is Oṣù Bélú; "Tomorrow is Saturday" is Ọ̀la ni Ọjọ́ Àbámẹ́ta.',
      },
    ],
    keyPoints: [
      'Àìkú, Ajé, Ìṣẹ́gun, Ọjọ́rú, Ọjọ́bọ̀, Ẹtì, Àbámẹ́ta are the 7 days of the week.',
      'Ṣẹ́rẹ́ through Ọ̀pẹ́ are the 12 months of the Yoruba calendar.',
      'Always dot Ọ, Ṣ, Ẹ cleanly in month and day names.',
      'Use "òní" (today), "ọ̀la" (tomorrow), and "àná" (yesterday) when referencing days.',
      'Remember traditional markets also followed a sacred 4-day rotational cycle.',
    ],
    topicSummary:
      'Yoruba days of the week (Àìkú to Àbámẹ́ta) and twelve seasonal months (Ṣẹ́rẹ́ to Ọ̀pẹ́) express commerce, festivals, weather, and heritage clearly when written with accurate tones and sub-dots.',
    practiceQuestions: [
      { question: 'What is the Yoruba name for Wednesday?', options: ['Ọjọ́ Ajé', 'Ọjọ́rú', 'Ọjọ́bọ̀', 'Ọjọ́ Ẹtì'], answer: 'Ọjọ́rú', explanation: 'Ọjọ́rú corresponds to Wednesday, sitting between Tuesday (Ìṣẹ́gun) and Thursday (Ọjọ́bọ̀).' },
      { question: 'Which day is known as "day of wealth" (Monday)?', options: ['Ọjọ́ Àìkú', 'Ọjọ́ Ajé', 'Àbámẹ́ta', 'Ọjọ́ Ìṣẹ́gun'], answer: 'Ọjọ́ Ajé', explanation: 'Ajé symbolises wealth and trade in Yoruba culture.' },
      { question: 'Translate "Oṣù Ọ̀pẹ́" into English.', options: ['January', 'August', 'October', 'December'], answer: 'December', explanation: 'Oṣù Ọ̀pẹ́ is the twelfth month (December), preceded by Oṣù Bélú (November).' },
      { question: 'Which month stands for January in Yoruba?', options: ['Oṣù Ṣẹ́rẹ́', 'Oṣù Èrèlé', 'Oṣù Igbe', 'Oṣù Agẹmọ'], answer: 'Oṣù Ṣẹ́rẹ́', explanation: 'Oṣù Ṣẹ́rẹ́ begins the calendar year in January.' },
      { question: 'What does "Ọ̀la ni Ọjọ́ Àbámẹ́ta" mean?', options: ['Yesterday was Friday', 'Today is Sunday', 'Tomorrow is Saturday', 'Next week is Monday'], answer: 'Tomorrow is Saturday', explanation: 'Ọ̀la means tomorrow, and Àbámẹ́ta is Saturday.' },
      { question: 'How many days formed the traditional Yoruba market week cycle?', options: ['4 days', '5 days', '7 days', '10 days'], answer: '4 days', explanation: 'Ancestral Yoruba markets rotated on a 4-day sacred interval before the 7-day civic week.' },
    ],
  },
  {
    id: 'ng-yor-t2-s2',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'Second Term',
    order: 10,
    title: 'Ounje Ibile (Traditional Foods)',
    summary:
      'Staple traditional Yoruba dishes (àmàlà, iyán, ẹ̀bà, mọ́ínmọ́ín, àkàrà), classic soups (ẹfọ́ rírò, ewédú, gbẹ̀gìrì, ilá alásèpọ̀), preparation methods, and nutritional value.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Walk past a lively Ibadan or Abeokuta bukateria at noon and the aroma of smooth àmàlà paired with green ewédú and golden gbẹ̀gìrì tells you everything about Yoruba culinary pride! Beyond mouth-watering taste, traditional foods reflect smart farming, balanced protein-carbohydrate combinations, and communal hospitality.',
    definitions: [
      { term: 'Oúnjẹ Ìbílẹ̀ (Traditional Food)', meaning: 'Indigenous meals cooked from locally grown yams, cassava, maize, beans, plantains, and leafy greens.' },
      { term: 'Àmàlà (Yam/Cassava Flour Swallow)', meaning: 'Dark-brown smooth dough made from dried yam flour ("èlùbọ́ iṣu")—or light "àmàlà láfun" from cassava—best enjoyed with gbẹ̀gìrì and ewédú (àbùlà).' },
      { term: 'Iyán (Pounded Yam)', meaning: 'Prestigious, silky elastic yam dough pounded in a wooden mortar ("odó") with pestle ("ọmọ odó"), served for kings, elders, and celebrations.' },
      { term: 'Mọ́ínmọ́ín & Àkàrà', meaning: 'Protein-rich steamed bean pudding wrapped in leaves (mọ́ínmọ́ín) and crispy deep-fried bean cakes (àkàrà) from black-eyed cowpeas.' },
      { term: 'Ọbẹ̀ Ìbílẹ̀ (Traditional Soups)', meaning: 'Nutrient-dense Yoruba accompaniments such as ẹfọ́ rírò, ewédú, gbẹ̀gìrì, ẹ̀gúsí, and ilá alásèpọ̀.' },
    ],
    formulas: [
      { label: 'Classic "Àbùlà" Combination', expression: 'Àmàlà Dúdú (Yam Flour)  +  Gbẹ̀gìrì (Bean Soup)  +  Ewédú (Jute Leaf Soup)  +  Ọbẹ̀ Ata (Stew)', notes: 'Notice how bean protein (gbẹ̀gìrì) + green iron/vitamins (ewédú) + yam carbs (àmàlà) form a balanced meal!' },
      { label: 'Corn-Based Meals Family', expression: 'Ọ̀gì / Àkàmu (Pap)  +  Àkàrà (Bean Fritters)   OR   Ìkọ́kọ̀rẹ́ / Ẹ̀kọ (Solid Maize Gel)', notes: 'Maize ferments smoothly into ẹ̀kọ/àkàmu while cowpeas supply amino acids.' },
    ],
    sections: [
      {
        heading: 'Major Staples: Yam, Cassava, Beans, and Maize Preparations',
        paragraphs: [
          'Yam ("iṣu") wears the crown in Yoruba cuisine: boiled ("iṣu sísè"), roasted ("iṣu sísun"), porridge ("àsáró"), fried ("dùndún"), pounded ("iyán"), or dried and milled into flour for "àmàlà". Notice how each verb changes the cooking method cleanly!',
          'Cassava ("ẹ̀gẹ́/gbàgúdá") gives crisp granulated "gàrí" soaked cold or turned with boiling water into "ẹ̀bà", plus pounded "fùfú" (àkàpù). Cowpeas ("ẹ̀wà") become slow-simmered "ẹ̀wà àgànyìn", "àkàrà", "mọ́ínmọ́ín", or silky "gbẹ̀gìrì".',
        ],
      },
      {
        heading: 'Signature Yoruba Soups, Utensils, and Mealtime Etiquette',
        paragraphs: [
          'Yoruba soups celebrate leafy greens and seeds: "ẹfọ́ rírò" blends steamed spinach/tẹ̀tẹ̀ with irú (locust beans), palm oil, and pepper; "ewédú" uses a short broom ("ìjàbẹ̀") to whip jute leaves silky; "ilá alásèpọ̀" mixes okra, fish, and meat in one pot.',
          'Traditional etiquette begins with washing hands cleanly in a bowl ("ọwọ́ fífọ̀"), letting elders take the first portion, thanking the host ("O ṣéun / Oúnjẹ dùn"), and keeping left hands away from shared bowls.',
        ],
      },
    ],
    typesList: [
      { name: 'Oúnjẹ Òkèlè (Swallow Staples)', description: 'Smooth starchy doughs eaten in small balls dipped in soup.', example: 'Iyán, Àmàlà, Ẹ̀bà, Ẹ̀kọ, Fùfú.' },
      { name: 'Oúnjẹ Ẹ̀wà (Bean Dishes)', description: 'High-protein plant meals popular for breakfast and lunch.', example: 'Mọ́ínmọ́ín, Àkàrà, Ẹ̀wà àgànyìn.' },
      { name: 'Ọbẹ̀ Ìbílẹ̀ (Leafy & Seed Soups)', description: 'Richly seasoned soups using irú (fermented locust beans) and palm oil.', example: 'Ẹfọ́ rírò, Ewédú, Gbẹ̀gìrì, Ẹ̀gúsí.' },
    ],
    characteristics: [
      'Heavy reliance on natural unrefined flavour boosters like "irú" (locust beans) and red palm oil.',
      'Broad variety of cooking techniques expressed by exact Yoruba verbs: sè (boil), dín (fry), sun (roast), gún (pound), tẹ̀/rò (stir).',
      'Balanced pairing of starch staples with bean or vegetable soups.',
      'Use of natural biodegradable wrappers such as ewé èèràn (thaumatococcus leaves) for mọ́ínmọ́ín and ẹ̀kọ.',
    ],
    advantages: [
      'Uses fresh, locally harvested ingredients with rich dietary fibre and micronutrients.',
      'Sustains manual workers and growing students with lasting energy.',
      'Supports Nigerian farmers, market women, and indigenous food-processing crafts.',
    ],
    disadvantages: [
      'Long traditional preparation (peeling beans for mọ́ínmọ́ín, pounding iyán) takes heavy time and effort.',
      'Excessive palm oil or salt in poorly moderated portions raises cardiovascular strain.',
      'Improper drying of yam/cassava chips in rainy weather risks fungal spoilage unless stored dry.',
    ],
    table: {
      title: 'Yoruba Dishes, Core Ingredients, and Cooking Verbs',
      headers: ['Dish Name', 'Main Ingredient', 'Key Verb / Method', 'Best Pairing'],
      rows: [
        ['Iyán', 'White yam (iṣu)', 'Sè (boil) & Gún (pound)', 'Ẹfọ́ rírò or Ẹ̀gúsí'],
        ['Àmàlà Dúdú', 'Yam flour (èlùbọ́)', 'Rò (stir in hot water)', 'Gbẹ̀gìrì + Ewédú (Àbùlà)'],
        ['Mọ́ínmọ́ín', 'Peeled beans (ẹ̀wà)', 'Sè nínú ewé (steam in leaves)', 'Àkàmu (pap) or rice'],
        ['Àkàrà', 'Whipped bean paste', 'Dín (deep-fry in oil)', 'Ẹ̀kọ or bread'],
        ['Àsáró', 'Cubed yam & palm oil', 'Sè pọ̀ (simmer to porridge)', 'Fish & leafy greens'],
      ],
    },
    diagram: {
      title: 'Traditional Àbùlà Balanced Plate Breakdown',
      ascii:
        '       [ ÀMÀLÀ (Yam Flour Carbs) ]\n' +
        '                     +\n' +
        '  [ GBẸ̀GÌRÌ (Bean Protein) ] + [ EWÉDÚ (Vitamins/Iron) ]\n' +
        '                     +\n' +
        '         [ ỌBẸ̀ ATA + IRÚ + ẸJA (Fats/Minerals) ]',
      description: 'How traditional Yoruba food pairings naturally create a balanced multi-nutrient meal.',
    },
    workedExamples: [
      {
        problem: 'Match three Yoruba cooking verbs—gún, dín, and sun—to their correct dishes.',
        steps: [
          'Gún means to pound in a mortar → Iyán (Pounded yam).',
          'Dín means to fry in hot oil → Àkàrà or Dùndún (Fried yam).',
          'Sun means to roast over embers → Iṣu sísun or Àgbàdo sísun (Roasted corn).',
        ],
        answer: 'Gún → Iyán; Dín → Àkàrà / Dùndún; Sun → Iṣu sísun / Àgbàdo sísun.',
      },
      {
        problem: 'Explain why pairing ẹ̀kọ (maize pap) with àkàrà improves nutrition over eating ẹ̀kọ alone.',
        steps: [
          'Ẹ̀kọ provides mainly carbohydrates for quick energy.',
          'Àkàrà is made from beans (cowpeas), supplying plant protein and body-building amino acids.',
          'Combined, they provide both energy and growth nutrients.',
        ],
        answer: 'Ẹ̀kọ supplies carbohydrates while àkàrà supplies protein, turning a single starch snack into a balanced meal.',
      },
    ],
    keyPoints: [
      'Yam (iṣu), cassava (ẹ̀gẹ́), beans (ẹ̀wà), and maize (àgbàdo) anchor Yoruba cuisine.',
      'Àbùlà combines àmàlà, gbẹ̀gìrì, and ewédú with pepper stew.',
      'Irú (fermented locust beans) provides signature traditional flavour and protein.',
      'Exact verbs distinguish boiled (sísè), fried (dídín), roasted (sísun), and pounded (gígún) dishes.',
      'Handwashing and serving elders first express respect at mealtime.',
    ],
    topicSummary:
      'Traditional Yoruba foods combine local crops through varied cooking methods into flavourful, balanced meals like iyán, àmàlà, mọ́ínmọ́ín, and ẹfọ́ rírò.',
    practiceQuestions: [
      { question: 'Which three components make up classic Yoruba "Àbùlà"?', options: ['Rice, beans, stew', 'Àmàlà, gbẹ̀gìrì, ewédú', 'Iyán, gàrí, ogi', 'Fùfú, okra, fried yam'], answer: 'Àmàlà, gbẹ̀gìrì, ewédú', explanation: 'Àbùlà refers specifically to mixing gbẹ̀gìrì, ewédú, and stew over àmàlà.' },
      { question: 'What is the main raw crop used to prepare "èlùbọ́" for àmàlà dúdú?', options: ['Millet', 'Yam (iṣu)', 'Wheat', 'Cocoyam only'], answer: 'Yam (iṣu)', explanation: 'Parboiled, sun-dried yam slices are milled into brown èlùbọ́ iṣu.' },
      { question: 'Which Yoruba utensil is used to whip ewédú soup?', options: ['Odó', 'Ìjàbẹ̀ (short broom)', 'Àpáta', 'Ìkòkò'], answer: 'Ìjàbẹ̀ (short broom)', explanation: 'Ìjàbẹ̀ beats boiled ewédú leaves into a smooth mucilaginous soup.' },
      { question: 'How is mọ́ínmọ́ín cooked differently from àkàrà?', options: ['Mọ́ínmọ́ín is roasted; àkàrà is boiled', 'Mọ́ínmọ́ín is steamed; àkàrà is deep-fried', 'Mọ́ínmọ́ín uses rice; àkàrà uses yam', 'No difference'], answer: 'Mọ́ínmọ́ín is steamed; àkàrà is deep-fried', explanation: 'Both start from peeled bean paste, but mọ́ínmọ́ín is steamed in leaves/tins while àkàrà is fried.' },
      { question: 'What is "irú" made from?', options: ['Melon seeds', 'African locust bean seeds', 'Palm kernels', 'Groundnuts'], answer: 'African locust bean seeds', explanation: 'Irú comes from fermenting boiled African locust beans (Parkia biglobosa).' },
      { question: 'Which verb translates to "roast"?', options: ['Sè', 'Dín', 'Sun', 'Gún'], answer: 'Sun', explanation: 'Sun = roast (e.g., iṣu sísun = roasted yam).' },
    ],
  },
  {
    id: 'ng-yor-t2-s3',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'Second Term',
    order: 11,
    title: 'Aso Yoruba (Traditional Dressing)',
    summary:
      'Men’s outfits (agbádá, bùbá, ṣòkòtò, fìlà) and women’s attire (ìró, bùbá, gèlè, ìpèlé), woven fabrics like Aṣọ Òkè and Àdìrẹ, and etiquette of wearing caps and headties.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Walk into any Yoruba wedding ("Ìgbéyàwó") or naming ceremony ("Ìsọmọlórúkọ") and before a single word is spoken, people’s clothes already tell you their dignity, family bond, and mood! Even the tilt of a man’s cap ("fìlà") carries silent messages in Yoruba fashion.',
    definitions: [
      { term: 'Aṣọ Òkè (Aṣọ Òfì)', meaning: 'Hand-woven traditional strip cloth produced by master weavers in Iseyin, Oyo, and Ilorin—popularly styled into Ètù, Àlàárì, and Sányán.' },
      { term: 'Bùbá & Ṣòkòtò (Men’s Wear)', meaning: 'Loose round-necked traditional top (bùbá) worn over wide or tapered trousers (ṣòkòtò such as Kẹ̀mbẹ̀ or Sooro), often topped with flowing Agbádá.' },
      { term: 'Ìró & Bùbá (Women’s Wear)', meaning: 'Traditional female wrap-around skirt (ìró) and blouse (bùbá), crowned with headtie (gèlè) and shoulder/hip sash (ìpèlé / ìborùn).' },
      { term: 'Fìlà (Yoruba Cap)', meaning: 'Foldable traditional cap such as Abẹ́tí-ajá ("dog-ears"), Gọ̀bì, or Kòbì, worn tilted cleanly to express posture and style.' },
      { term: 'Àdìrẹ (Indigo Tie-and-Dye)', meaning: 'Famous Abeokuta and Ibadan cotton fabric patterned with cassava-starch resist ("Àdìrẹ Ẹlẹ́kọ") or tied knots ("Àdìrẹ Oníko") dipped in indigo ("ẹlú").' },
    ],
    formulas: [
      { label: 'Complete Men’s Ceremonial Outfit Formula', expression: 'Ṣòkòtò (Trousers) + Bùbá (Inner Tunic) + Agbádá (Grand Robe) + Fìlà (Cap)', notes: 'For casual wear, Danṣíkí or Bùbá + Ṣòkòtò works cleanly without Agbádá.' },
      { label: 'Complete Women’s Ceremonial Outfit Formula', expression: 'Ìró (Wrapper) + Bùbá (Blouse) + Gèlè (Headtie) + Ìpèlé / Ìborùn (Sash)', notes: 'Matched family group outfits made of identical cloth for events are called "Aṣọ Ẹbí".' },
    ],
    sections: [
      {
        heading: 'Three Royal Aṣọ Òkè Classes and Indigo Àdìrẹ Craft',
        paragraphs: [
          'Traditional Yoruba weavers create narrow cloth strips on upright or horizontal looms ("òfì") sewn neatly side by side. Classic heritage weaves include Sányán (pale brown wild-silk prestige cloth, king of cloths), Àlàárì (rich crimson/magenta), and Ètù (deep indigo blue with subtle pale stripes).',
          'In Abeokuta ("Ìlú Àdìrẹ"), skilled women artisans resist-dye cotton cloth using raffia tying (Àdìrẹ Oníko) or hand-painted cassava paste stencils (Àdìrẹ Ẹlẹ́kọ) before dipping in fermented indigo pots ("ẹlú"), creating timeless patterns.',
        ],
      },
      {
        heading: 'Social Signals, Aṣọ Ẹbí, and Proper Etiquette',
        paragraphs: [
          'Yoruba dressing encodes etiquette: wearing "Aṣọ Ẹbí" (family uniform cloth) visually declares unity and shared support at joyous celebrations or funerals. Meanwhile, how a young man bends his Fìlà matters—a polite younger man removes or lowers his cap briefly when greeting elders, though formal Gọ̀bì bends stylishly to the left or right.',
          'Modesty, neatness ("ìmọ́tótó"), and matching fabric weight to occasion (light Ankara or Àdìrẹ for daily school/community outings vs heavy Aṣọ Òkè for weddings) remain cherished values.',
        ],
      },
    ],
    typesList: [
      { name: 'Sányán, Àlàárì & Ètù', description: 'The three classical prestige varieties of hand-woven Aṣọ Òkè.', example: 'Sányán (beige silk), Àlàárì (deep red), Ètù (dark blue/indigo).' },
      { name: 'Àdìrẹ Oníko & Ẹlẹ́kọ', description: 'Hand-dyed patterned cotton cloths from Egba and Oyo heritage guilds.', example: 'Àdìrẹ Ẹlẹ́kọ painted with cassava starch.' },
      { name: 'Aṣọ Ẹbí (Event Uniform)', description: 'Identical fabric worn by relatives and friends to honour hosts.', example: 'Lace, Ankara, or Aṣọ Òkè worn at weddings.' },
    ],
    characteristics: [
      'Loose, breathable silhouettes suited to West Africa’s warm tropical climate.',
      'Intricate hand embroidery ("onà") often decorating the neck and chest of men’s Agbádá and Bùbá.',
      'Strong textile heritage linking weaving towns (Iseyin) and dyeing towns (Abeokuta).',
      'Matching head-wear (Gèlè / Fìlà) completing balanced visual proportion.',
    ],
    advantages: [
      'Preserves centuries-old artisan jobs for weavers, dyers, embroiderers, and tailors.',
      'Creates unmistakable cultural identity and visual unity at Nigerian gatherings worldwide.',
      'Natural cotton and hand-woven strips last for decades as heirloom garments.',
    ],
    disadvantages: [
      'Heavy Aṣọ Òkè and elaborate Agbádá can feel warm during long afternoon outdoor events.',
      'Expensive Aṣọ Ẹbí obligations sometimes pressure guests financially.',
      'Cheap imported synthetic imitations threaten authentic hand-loomed weavers.',
    ],
    table: {
      title: 'Yoruba Garment Pieces & Functions',
      headers: ['Piece Name', 'Worn By', 'Position / Style', 'Occasion'],
      rows: [
        ['Agbádá', 'Men', 'Wide flowing embroidered outer gown', 'Weddings, chieftaincy, religious feasts'],
        ['Kẹ̀mbẹ̀', 'Men', 'Very wide pleated traditional trousers', 'Festivals & formal ceremonial wear'],
        ['Abẹ́tí-ajá', 'Men', 'Cap with ear-like flaps folded up/side', 'Traditional palace & cultural outings'],
        ['Ìró & Bùbá', 'Women', 'Wrapped lower skirt + wide-sleeved blouse', 'Daily elegance & formal parties'],
        ['Gèlè & Ìpèlé', 'Women', 'Wrapped headtie + matching waist/shoulder sash', 'Ceremonies and church/mosque feasts'],
      ],
    },
    diagram: {
      title: 'Layered Traditional Attire Comparison',
      ascii:
        '      MEN (AGBÁDÁ SET)                  WOMEN (ÌRÓ SET)\n' +
        '       [ Fìlà (Cap) ]                   [ Gèlè (Headtie) ]\n' +
        '    /  [ Agbádá Robe ] \\                 [ Bùbá (Blouse) ]\n' +
        '       [ Bùbá Tunic ]                [ Ìpèlé (Waist/Shoulder) ]\n' +
        '      [ Ṣòkòtò (Trousers) ]              [ Ìró (Wrapper) ]',
      description: 'Vertical layering of classic Yoruba men’s four-piece and women’s four-piece attire.',
    },
    workedExamples: [
      {
        problem: 'Name the three classical types of Aṣọ Òkè and identify their signature colours.',
        steps: [
          'Recall the traditional weaving trio.',
          '1. Sányán: pale beige/light brown natural silk tone.',
          '2. Àlàárì: deep crimson/red tone.',
          '3. Ètù: dark indigo blue with fine white/light stripes.',
        ],
        answer: 'Sányán (beige brown), Àlàárì (crimson red), and Ètù (deep indigo blue).',
      },
      {
        problem: 'Differentiate between Gèlè and Ìpèlé in a woman’s Yoruba outfit.',
        steps: [
          'Gèlè is styled neatly around the head as a structured headtie.',
          'Ìpèlé (or Ìborùn) is folded cleanly and draped over one shoulder or tied securely around the waist above the Ìró.',
        ],
        answer: 'Gèlè wraps the head while Ìpèlé drapes the shoulder or ties around the waist over the Ìró.',
      },
    ],
    keyPoints: [
      'Men wear Bùbá, Ṣòkòtò, Agbádá, and Fìlà (such as Gọ̀bì or Abẹ́tí-ajá).',
      'Women wear Ìró, Bùbá, Gèlè, and Ìpèlé / Ìborùn.',
      'Iseyin is famed for Aṣọ Òkè weaving while Abeokuta is famed for Àdìrẹ tie-dye.',
      'Sányán, Àlàárì, and Ètù are the three historic prestige weaves.',
      'Aṣọ Ẹbí promotes family solidarity and collective celebration.',
    ],
    topicSummary:
      'Yoruba traditional clothing unites artistry, comfort, and social dignity through hand-woven Aṣọ Òkè, indigo Àdìrẹ, and graceful layered outfits.',
    practiceQuestions: [
      { question: 'Which Nigerian town is famously known as the historic centre of Aṣọ Òkè weaving?', options: ['Badagry', 'Iseyin', 'Warri', 'Calabar'], answer: 'Iseyin', explanation: 'Iseyin in Oyo State is celebrated nationwide for traditional Aṣọ Òkè loom weaving.' },
      { question: 'What is "Ìpèlé" in women’s Yoruba dressing?', options: ['A pair of slippers', 'Shoulder or waist sash matching the gèlè', 'Embroidery thread', 'Inner blouse'], answer: 'Shoulder or waist sash matching the gèlè', explanation: 'Ìpèlé complements the Gèlè across the shoulder or waist.' },
      { question: 'Which Aṣọ Òkè variety is crimson red in colour?', options: ['Ètù', 'Sányán', 'Àlàárì', 'Kẹ̀mbẹ̀'], answer: 'Àlàárì', explanation: 'Àlàárì is woven in rich red/magenta threads.' },
      { question: 'What paste is used for resist patterns in "Àdìrẹ Ẹlẹ́kọ"?', options: ['Cement paste', 'Cassava starch paste', 'Clay mud', 'Butter'], answer: 'Cassava starch paste', explanation: 'Artisans paint cassava starch (ẹ̀kọ/làfún starch) before dipping into indigo dye.' },
      { question: 'Which cap style resembles folded dog ears?', options: ['Gọ̀bì', 'Abẹ́tí-ajá', 'Danṣíkí', 'Sooro'], answer: 'Abẹ́tí-ajá', explanation: 'Abẹ́tí-ajá literally means "having dog-like ears".' },
      { question: 'What does "Aṣọ Ẹbí" signify at celebrations?', options: ['Mourning alone', 'Family and group solidarity', 'Royal banishment', 'Rainy-season attire'], answer: 'Family and group solidarity', explanation: 'Aṣọ Ẹbí (family cloth) unites relatives and friends visibly at celebrations.' },
    ],
  },
  {
    id: 'ng-yor-t2-s4',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'Second Term',
    order: 12,
    title: 'Owe Yoruba (Proverbs & Wisdom)',
    summary:
      'Role of proverbs ("Òwe lẹṣin ọ̀rọ̀") in Yoruba speech, structure, common proverbs with literal vs deeper meanings, polite apologetic formulas ("Tó bá jọ òwe..."), and exam interpretation.',
    readMinutes: 16,
    notes: [],
    introduction:
      '"Òwe lẹṣin ọ̀rọ̀; ọ̀rọ̀ lẹṣin òwe—bí ọ̀rọ̀ bá sọnù, òwe la fi ń wá a!" ("Proverbs are the horse of speech; when a matter goes missing, we ride a proverb to find it!"). In Yoruba courts, family meetings, and essays, one apt proverb expresses a whole paragraph of wisdom gracefully.',
    definitions: [
      { term: 'Òwe (Proverb)', meaning: 'A concise, memorable ancestral saying conveying practical truth, moral counsel, or sharp insight through imagery.' },
      { term: 'Ìtúmọ̀ Kòkò / Ìjìnlẹ̀ (Deep Meaning)', meaning: 'The underlying ethical or practical life lesson behind the literal picture of a proverb.' },
      { term: 'Ìbẹ̀rẹ̀ Òwe (Polite Deferral)', meaning: 'Respectful introductory phrase spoken by younger speakers before citing a proverb to elders: "Tó bá jọ òwe, àwọn àgbà ló ni ín..."' },
      { term: 'Àṣà Ìkìlọ̀ (Warning Proverb)', meaning: 'A proverb cautioning against pride, laziness, impatience, or foolish conflict.' },
      { term: 'Àṣà Ìwúrí (Encouraging Proverb)', meaning: 'A proverb inspiring patience, teamwork, perseverance, or generosity.' },
    ],
    formulas: [
      { label: 'Core Yoruba Metaproverb', expression: 'Òwe lẹṣin ọ̀rọ̀, ọ̀rọ̀ lẹṣin òwe; bí ọ̀rọ̀ bá sọnù, òwe la fi ń wá a.', notes: 'Meaning: Proverbs rescue clarity when plain conversation gets stuck or awkward.' },
      { label: 'WAEC/BECE Proverb Analysis Pattern', expression: '1. Quote accurately with tones → 2. Literal picture → 3. True moral lesson → 4. Real-life context', notes: 'Never stop at word-for-word translation—examiners award top marks for stating the life lesson!' },
    ],
    sections: [
      {
        heading: 'How Elders and Youths Use Proverbs Respectfully',
        paragraphs: [
          'Proverbs cushion harsh rebukes politely: instead of shouting "Stop being greedy!", an elder calmly says "Kò sí bí a ṣe ń lọ sí àjò tí kò ní padà wálé" or "Ẹni tí ó bá fẹ́ jẹ oyin inú àpáta kò gbọdọ̀ wo ẹnu àáké."',
          'Because proverbs embody ancestral authority, etiquette expects a younger person speaking before elders to preface an òwe with humility: "Àwọn àgbà bọ̀, wọ́n ní..." ("Our elders say...") or ask permission before uttering it.',
        ],
      },
      {
        heading: 'Essential High-Frequency Proverbs for School and Life',
        paragraphs: [
          'Teamwork & Unity: "Àgbájọ ọwọ́ la fi ń sọ̀yà" (Joined hands beat the chest confidently—unity brings strength); "Ìka kan kò lè ṣẹ́ eégún" (One finger cannot snap a bone / carry a burden alone).',
          'Effort & Foresight: "Iṣẹ́ lòògùn ìṣẹ́" (Hard work is the cure for poverty); "Àìtètè mọ́lẹ̀ ni olè fi ń pọ̀" (Failing to lock early invites thieves—act proactively); "Ìwà lẹwà ọmọ ènìyàn" (Character is human beauty).',
        ],
      },
    ],
    typesList: [
      { name: 'Òwe Ìṣọ̀kan (Unity Proverbs)', description: 'Celebrate community cooperation and mutual help.', example: 'Àgbájọ ọwọ́ la fi ń sọ̀yà.' },
      { name: 'Òwe Ìkìlọ̀ (Cautionary Proverbs)', description: 'Warn against pride, haste, or dishonesty.', example: 'Ìgbéraga ní ń ṣáájú ìparun (Pride goes before ruin).' },
      { name: 'Òwe Ìṣe & Ìforítì (Diligence Proverbs)', description: 'Praise steady effort, patience, and self-discipline.', example: 'Sùúrù ni baba ìwà (Patience is the father of character).' },
    ],
    characteristics: [
      'Brief, rhythmic phrasing often featuring parallel contrast or tonal symmetry.',
      'Grounded in everyday nature: farm animals, rivers, markets, drums, and weather.',
      'Allows indirect diplomatic correction without humiliating listeners publicly.',
      'Carries timeless moral truth applicable across generations.',
    ],
    advantages: [
      'Elevates essays, debates, and speeches instantly with cultural richness.',
      'Resolves tense family or community disputes without blunt insults.',
      'Trains critical thinking by connecting concrete metaphors to ethical lessons.',
    ],
    disadvantages: [
      'Literal English translation often misses the real social message.',
      'Using proverbs arrogantly toward elders violates Yoruba deference norms.',
      'Misquoting a key word breaks the rhythm and alters its wisdom.',
    ],
    table: {
      title: 'Five Classic Yoruba Proverbs & Their Exam Meanings',
      headers: ['Yoruba Proverb', 'Literal Meaning', 'Moral Lesson / Usage'],
      rows: [
        ['Àgbájọ ọwọ́ la fi ń sọ̀yà.', 'Joined fingers beat the chest.', 'Unity and teamwork achieve great things.'],
        ['Iṣẹ́ lòògùn ìṣẹ́.', 'Work is the medicine for poverty.', 'Diligence brings success and independence.'],
        ['Sùúrù ni baba ìwà.', 'Patience is the father of character.', 'Calm endurance prevents costly mistakes.'],
        ['Àgbà kì í wà lọ́jà kí orí ọmọ tuntun ó wọ́.', 'An elder is not in the market while a baby’s head droops.', 'Mature leaders step in to prevent disorder.'],
        ['Bí a ò bá ṣe bí ẹlẹ́dẹ̀ lọ́nà Ìkòròdú, a kì í dé ọjà.', 'Actually: Àgùntàn tó bá bá ajá rìn yóò jẹ ìgbẹ́.', 'Bad company corrupts good habits.'],
      ],
    },
    diagram: {
      title: 'Three-Layer Proverb Interpretation Bridge',
      ascii:
        '  [ Layer 1: Literal Image ]  "Àgbájọ ọwọ́ la fi ń sọ̀yà" (Five fingers together)\n' +
        '              |\n' +
        '  [ Layer 2: Core Principle ] Collective strength outweighs solo weakness\n' +
        '              |\n' +
        '  [ Layer 3: Real Context ]   Urging classmates/villagers to cooperate on a project',
      description: 'Step-by-step method for unpacking any Yoruba proverb accurately.',
    },
    workedExamples: [
      {
        problem: 'Explain the proverb "Àgbà kì í wà lọ́jà kí orí ọmọ tuntun ó wọ́" and state one situation where it applies.',
        steps: [
          'Literal meaning: An elder must not sit in the market watching a strapped baby’s head droop awkwardly.',
          'Deeper meaning: Experienced, responsible people should never stand by passively when things go wrong around them.',
          'Situation: Senior prefects politely stepping in to calm noisy juniors instead of ignoring mischief.',
        ],
        answer: 'It teaches civic responsibility—elders and leaders must actively guide and prevent avoidable errors in society.',
      },
      {
        problem: 'Complete this well-known proverb and give its English lesson: "Òwe lẹṣin ọ̀rọ̀..."',
        steps: [
          'Complete accurately: "...ọ̀rọ̀ lẹṣin òwe; bí ọ̀rọ̀ bá sọnù, òwe la fi ń wá a."',
          'Translate lesson: Proverbs clarify speech and recover lost understanding during difficult discussions.',
        ],
        answer: '"...ọ̀rọ̀ lẹṣin òwe; bí ọ̀rọ̀ bá sọnù, òwe la fi ń wá a." — Proverbs bring clarity when plain speech struggles.',
      },
    ],
    keyPoints: [
      'Òwe means proverb—"Òwe lẹṣin ọ̀rọ̀".',
      'Younger speakers respectfully cite "Àwọn àgbà ní..." before speaking proverbs to elders.',
      'Explain both literal imagery and moral meaning in exams.',
      'Proverbs praise unity, patience, diligence, and caution against bad company.',
      'Accurate tone marks preserve rhythm and authentic meaning.',
    ],
    topicSummary:
      'Yoruba proverbs pack timeless civic, family, and ethical wisdom into vivid metaphors that sharpen persuasion and strengthen formal essays.',
    practiceQuestions: [
      { question: 'Complete the saying: "Sùúrù ni baba ______."', options: ['owó', 'ìwà', 'ọjà', 'agbára'], answer: 'ìwà', explanation: '"Sùúrù ni baba ìwà" means Patience is the father of good character.' },
      { question: 'What does "Iṣẹ́ lòògùn ìṣẹ́" teach?', options: ['Sleep cures hunger', 'Hard work is the cure for poverty', 'Travel brings wealth', 'Silence avoids blame'], answer: 'Hard work is the cure for poverty', explanation: 'Note tonal contrast: iṣẹ́ (work, Mid-High) vs ìṣẹ́ (poverty, Low-High).' },
      { question: 'Which proverb warns against keeping bad company?', options: ['Àgbájọ ọwọ́ la fi ń sọ̀yà', 'Àgùntàn tó bá bá ajá rìn yóò jẹ ìgbẹ́', 'Iṣẹ́ lòògùn ìṣẹ́', 'Òwe lẹṣin ọ̀rọ̀'], answer: 'Àgùntàn tó bá bá ajá rìn yóò jẹ ìgbẹ́', explanation: 'A sheep that walks with dogs learns bad habits.' },
      { question: 'How should a younger student politely preface a proverb before elders?', options: ['Shout loudly', 'Say "Àwọn àgbà bọ̀, wọ́n ní..."', 'Skip all greetings', 'Speak only English'], answer: 'Say "Àwọn àgbà bọ̀, wọ́n ní..."', explanation: 'Attributing the proverb to elders shows proper Yoruba deference.' },
      { question: 'What does "ọ̀rọ̀" contrast with in "Òwe lẹṣin ọ̀rọ̀"?', options: ['Song', 'Everyday speech/matter', 'Food', 'Dance'], answer: 'Everyday speech/matter', explanation: 'Proverbs serve as the riding horse of speech (ọ̀rọ̀).' },
      { question: 'Which proverb best promotes teamwork in school?', options: ['Àgbájọ ọwọ́ la fi ń sọ̀yà', 'Ọ̀rọ̀ pọ̀ nínú ìwé kọ́bọ̀', 'Ẹni tí ó bá jẹ oyin...', 'Ojú ló ń rí'], answer: 'Àgbájọ ọwọ́ la fi ń sọ̀yà', explanation: 'Unity ("joined fingers") achieves strength.' },
    ],
  },
  {
    id: 'ng-yor-t2-s5',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'Second Term',
    order: 13,
    title: 'Alo Apamo & Alo Onitan (Riddles/Tales)',
    summary:
      'Oral literature comparison between Àlọ́ Àpamọ̀ (brain-teasing riddles) and Àlọ́ Onítàn (moral folktales with songs, call-and-response "Ààlọ́ o! — Ààlọ̀!", and Tortoise Ìjàpá stories).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Long before television or smartphones lit up sitting rooms, moonlight evenings in Yoruba compounds echoed with "Ààlọ́ o!" — "Ààlọ̀!" Children leaned forward wide-eyed to solve clever brain-teasers (Àlọ́ Àpamọ̀) before singing choruses inside unforgettable trickster folktales (Àlọ́ Onítàn) starring Ìjàpá the Tortoise!',
    definitions: [
      { term: 'Àlọ́ Àpamọ̀ (Yoruba Riddles)', meaning: 'Short, witty puzzles posing poetic clues ("Kí ni nǹkan kan...") that test observation, speed, and vocabulary.' },
      { term: 'Àlọ́ Onítàn (Folktales)', meaning: 'Longer imaginative narratives blended with interactive chorus songs ("orin inú àlọ́") to entertain and teach moral lessons.' },
      { term: 'Ìpè Àlọ́ (Opening Call-Response)', meaning: 'Traditional ritual opening: Teller cries "Ààlọ́ o!" and audience answers loudly "Ààlọ̀!" to signal attentiveness.' },
      { term: 'Ìjàpá Olóóyà / Alábàun (Tortoise)', meaning: 'Classic cunning trickster character whose greed or pride usually lands him in trouble—teaching listeners what NOT to copy!' },
      { term: 'Ẹ̀kọ́ Inú Àlọ́ (Moral Lesson)', meaning: 'The clear ethical takeaway summarizing a folktale at the end (warning against greed, betrayal, or disobedience).' },
    ],
    formulas: [
      { label: 'Folktale Opening & Closing Ritual', expression: 'Opening: "Ààlọ́ o!" → "Ààlọ̀!"  |  Ending: "Ìdí àlọ́ mi rèé gbàngbàláko..." + Clear Moral Lesson', notes: 'Wait: Traditional Yoruba stories ALWAYS happen at night/moonlight ("ọ̀sán ò rí àlọ́") when chores finish!' },
      { label: 'Riddle Structure Pattern', expression: 'Image Clue (Paradox/Metaphor)  →  Quick Deduction  →  Single Exact Noun Answer', notes: 'Example: "Ọ̀pá tínrín kan lè kan ọ̀run" (A slender stick touches heaven) = Òjò (Raindrops)!' },
    ],
    sections: [
      {
        heading: 'How Àlọ́ Àpamọ̀ Sharpens Young Minds Through Poetic Clues',
        paragraphs: [
          'Àlọ́ Àpamọ̀ serves as rapid-fire oral brain training before stories start. Classic favourites include: "Àpáta kan kò ní ẹ̀jẹ̀ ṣùgbọ́n ó ń rìn lórí omi" or "Kí ni ó ń lọ sókè tí kì í padà wálé?" = Ọjọ́ orí / Ìdàgbàsókè (Age!), and "Òrìṣà bí ìyá kò sí" / "Ìyá kan bímọ fún ọmọ méjìlá, gbogbo wọn sì rí bákan náà" = Oṣù ọdún or ààrò mẹ́ta (three hearth stones!).',
          'Notice how riddles train kids to compare shapes, sounds, and functions cleanly without memorizing dry lists.',
        ],
      },
      {
        heading: 'Inside Àlọ́ Onítàn: Songs, Drama, and Moral Takeaways',
        paragraphs: [
          'Unlike silent written short stories, Àlọ́ Onítàn comes alive through audience singing: when Ìjàpá steals his father-in-law’s porridge pot ("kólóbo àlọ́") or deceives Àjàpá’s friend Ẹkùn (Leopard), everyone claps and echoes the chorus!',
          'Even when Ìjàpá acts sly, Yoruba folktales ensure justice catches up—so children laugh heartily at Tortoise’s cracked shell while memorizing honest, humble values.',
        ],
      },
    ],
    typesList: [
      { name: 'Àlọ́ Àpamọ̀ (Riddles)', description: 'Brief single-sentence mental puzzles solved interactively.', example: '"Ọ̀pá tínrín kan kan ọ̀run" = Òjò (Rain).' },
      { name: 'Àlọ́ Onítàn Olórin (Musical Tales)', description: 'Moral stories pausing regularly for lively call-and-response songs.', example: 'Ìjàpá and the enchanted drum.' },
      { name: 'Ìtàn Akọni / Ẹranko (Animal Fables)', description: 'Tales where speaking animals mirror human greed, pride, or kindness.', example: 'Ìjàpá, Ìyánníbo, Ọ̀bọ (Monkey), and Ẹkùn.' },
    ],
    characteristics: [
      'Interactive participation: listeners sing refrains and shout guesses rather than sitting mute.',
      'Normally narrated under evening moonlight after farm and household duties end.',
      'Blends entertainment, music, drama, and moral education seamlessly.',
      'Consistent trickster archetype (Ìjàpá) whose scheming backfires.',
    ],
    advantages: [
      'Builds memory, public speaking confidence, and sharp vocabulary early in childhood.',
      'Transmits community morals gently without harsh lectures.',
      'Strengthens multi-generational bonds between grandparents and children.',
    ],
    disadvantages: [
      'Urban schedules and screens have sharply reduced moonlight storytelling time.',
      'Written summaries lose the lively tone variations, drum claps, and facial acting.',
      'Younger speakers sometimes forget the exact chorus words if unpractised.',
    ],
    table: {
      title: 'Àlọ́ Àpamọ̀ vs Àlọ́ Onítàn Comparison',
      headers: ['Feature', 'Àlọ́ Àpamọ̀ (Riddle)', 'Àlọ́ Onítàn (Folktale)'],
      rows: [
        ['Length', 'Very short (1–2 lines)', 'Long narrative (several minutes)'],
        ['Songs Included?', 'Rarely / None', 'Almost always includes chorus song'],
        ['Main Purpose', 'Sharpen wit, observation & speed', 'Teach ethics, patience & social harmony'],
        ['Typical Characters', 'Objects, nature, human body parts', 'Animals (Ìjàpá), kings, orphans, spirits'],
        ['Closing Step', 'Correct answer announced', 'Explicit moral lesson stated'],
      ],
    },
    diagram: {
      title: 'Moonlight Àlọ́ Performance Flow',
      ascii:
        '  Teller: "Ààlọ́ o!"  ──▶  Crowd: "Ààlọ̀!"\n' +
        '         │\n' +
        '         ▼  Round 1: Àlọ́ Àpamọ̀ (Quick Riddles warm up brains)\n' +
        '         ▼  Round 2: Àlọ́ Onítàn (Story + Interactive Chorus Songs)\n' +
        '         ▼  Finale:  "Kí ni àlọ́ yìí kọ́ wa?" (Moral Takeaway)',
      description: 'Traditional interactive evening sequence from call-and-response to moral reflection.',
    },
    workedExamples: [
      {
        problem: 'Solve two classic Yoruba riddles: (a) "Ààrò mẹ́ta kì í da ọbẹ̀ nù"  (b) "Òrúmọ̀rù gbọ́dọ̀ sọ̀rọ̀ níbí gíga; kì í rìn láìní ẹsẹ̀... (actually: Ọ̀pá tínrín kan lè kan ọ̀run)"',
        steps: [
          'For (a): Think what three stable supports sit together safely around fire holding a soup pot → Three hearth cooking stones (Ààrò mẹ́ta) or family unity.',
          'For (b): Think of a thin vertical line stretching visibly from sky clouds right to the ground → Rain (Òjò).',
        ],
        answer: '(a) Ààrò mẹ́ta / Family unity; (b) Òjò (Rain).',
      },
      {
        problem: 'Give one clear reason why Àlọ́ Onítàn always pairs storytelling with songs.',
        steps: [
          'Recall how listeners sit around an elder at dusk.',
          'Singing keeps children awake and actively involved in the plot.',
          'Song lyrics also lock the central emotion or moral permanently into memory.',
        ],
        answer: 'Songs invite active audience participation, sustain attention at night, and make the story’s moral unforgettable.',
      },
    ],
    keyPoints: [
      'Ààlọ́ o! — Ààlọ̀! opens Yoruba storytelling sessions.',
      'Àlọ́ Àpamọ̀ are brief riddles; Àlọ́ Onítàn are full stories with songs.',
      'Ìjàpá (Tortoise) symbolizes greed and cleverness defeated by truth.',
      'Every Àlọ́ Onítàn closes by stating its practical moral lesson.',
      'Traditional storytelling promotes family unity, memory, and public eloquence.',
    ],
    topicSummary:
      'Àlọ́ Àpamọ̀ (riddles) and Àlọ́ Onítàn (moral folktales with songs) preserve Yoruba oral literature, wit, music, and character training.',
    practiceQuestions: [
      { question: 'How does the audience answer when the storyteller calls "Ààlọ́ o!"?', options: ['Ẹ káàrọ̀!', 'Ààlọ̀!', 'Ó dáa!', 'Àmín!'], answer: 'Ààlọ̀!', explanation: 'The classic call-and-response pair is "Ààlọ́ o!" → "Ààlọ̀!".' },
      { question: 'Which type of Àlọ́ is short and tests quick mental reasoning?', options: ['Àlọ́ Onítàn', 'Àlọ́ Àpamọ̀', 'Oríkì', 'Ìjálá'], answer: 'Àlọ́ Àpamọ̀', explanation: 'Àlọ́ Àpamọ̀ consists of short puzzles/riddles.' },
      { question: 'Who is the famous trickster character in Yoruba folktales?', options: ['Kìnìún (Lion)', 'Ìjàpá (Tortoise)', 'Ìkòkò (Hyena)', 'Àgbònrín (Deer)'], answer: 'Ìjàpá (Tortoise)', explanation: 'Ìjàpá (Alábàun) features in most classic trickster stories.' },
      { question: 'What is the answer to the riddle "Ọ̀pá tínrín kan lè kan ọ̀run"?', options: ['Igí ọ̀pẹ', 'Òjò (Rain)', 'Òṣùpá', 'Òkè'], answer: 'Òjò (Rain)', explanation: 'Slender falling streaks of rain connect sky to earth.' },
      { question: 'Why was Àlọ́ traditionally told only at night?', options: ['People worked on farms and trades during daytime', 'Riddles are illegal in daylight', 'Voices fail before noon', 'Drums break in sunlight'], answer: 'People worked on farms and trades during daytime', explanation: 'Daylight was reserved for work; evenings fostered family relaxation and oral tales.' },
      { question: 'What distinguishes Àlọ́ Onítàn from pure Àlọ́ Àpamọ̀?', options: ['Plot, characters, and chorus songs', 'Absence of words', 'English-only lines', 'Zero moral lesson'], answer: 'Plot, characters, and chorus songs', explanation: 'Àlọ́ Onítàn features extended stories, recurring characters, and group singing.' },
    ],
  },
  {
    id: 'ng-yor-t2-s6',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'Second Term',
    order: 14,
    title: 'Omoluabi (Good Character Values)',
    summary:
      'Concept and pillars of Ọmọlúàbí—honesty (Òtítọ́), respect (Ọ̀wọ̀), humility (Ìrẹ̀lẹ̀), patience (Sùúrù), courage (Ìgboyà), hard work (Iṣẹ́), and avoiding anti-social vices.',
    readMinutes: 16,
    notes: [],
    introduction:
      'In Yoruba philosophy, academic brilliance, designer outfits, and full bank accounts are incomplete without one crown title: "Ọmọlúàbí"! As the famous saying declares, "Ìwà lẹwà ọmọ ènìyàn" (Character is true human beauty). Discover the timeless moral pillars that define a respected Yoruba citizen anywhere on Earth!',
    definitions: [
      { term: 'Ọmọlúàbí', meaning: 'Literally "child born/refined by Ìwà (noble character)"—an upright, respectful, hardworking, courageous, and compassionate person.' },
      { term: 'Ọ̀wọ̀ (Respect & Deference)', meaning: 'Courteous regard for elders, parents, teachers, lawful leaders, and fellow citizens shown in speech ("ẹ"), posture, and obedience.' },
      { term: 'Òtítọ́ & Òdodo (Truth & Integrity)', meaning: 'Refusal to lie, steal, cheat in exams, or betray trust—choosing uprightness even when nobody watches.' },
      { term: 'Ìrẹ̀lẹ̀ & Sùúrù (Humility & Patience)', meaning: 'Gentle self-control, willingness to learn, and calm endurance instead of boasting or explosive anger.' },
      { term: 'Ìwà (Character)', meaning: 'The core inner moral nature that outlasts physical youth, titles, or wealth.' },
    ],
    formulas: [
      { label: 'Core Yoruba Character Equation', expression: 'Ọ̀wọ̀ (Respect) + Òtítọ́ (Truth) + Iṣẹ́ (Diligence) + Sùúrù (Patience) + Ìgboyà (Courage)  =  Ọmọlúàbí!', notes: 'Remember: Beauty ("ẹwà") without character ("ìwà") fades like morning dew!' },
      { label: 'Respectful Pronoun Rule in Action', expression: 'Use "Ẹ" (Plural/Honorific You)  +  Proper Greeting  +  Body Posture (Dọ̀bálẹ̀ / Kúnlẹ̀)', notes: 'Polite Yoruba grammar itself embodies Ọmọlúàbí daily!' },
    ],
    sections: [
      {
        heading: 'The Seven Essential Pillars of Ọmọlúàbí',
        paragraphs: [
          'Professor Wande Abimbola and Yoruba moral philosophers summarize Ọmọlúàbí around seven durable pillars: Ọ̀rọ̀ sísọ (polite, truthful speech), Ìtẹríba (humility/respect), Inú rere (kindness/generosity), Òtítọ́ (honesty), Ìwà rere (moral integrity), Akínkanjú (moral courage—defending truth, not bullying!), and Iṣẹ́ (diligence).',
          'Notice that humility does NOT mean cowardice! An Ọmọlúàbí speaks gently to elders yet stands bravely against cheating, cyber fraud, cultism, and cruelty.',
        ],
      },
      {
        heading: 'Ọmọlúàbí in School, Digital Life, and Civic Society',
        paragraphs: [
          'Today’s Ọmọlúàbí demonstrates integrity in modern spaces too: never plagiarizing assignments, never bullying juniors, keeping WhatsApp/social-media words free of fake news or insults, and cleaning public spaces willingly.',
          'When parents bless a diligent child saying "Ọmọlúàbí ni ọ́!", they affirm the highest civic compliment in Yoruba society.',
        ],
      },
    ],
    typesList: [
      { name: 'Ìwà Ọ̀wọ̀ (Social Courtesy)', description: 'Greeting first, yielding seats to elders, and speaking honorific "Ẹ".', example: 'Standing politely when a teacher enters.' },
      { name: 'Ìwà Òtítọ́ (Moral Honesty)', description: 'Returning lost items, avoiding exam malpractice, and keeping promises.', example: 'Handing found cash to the school bursar.' },
      { name: 'Ìwà Akínkanjú & Iṣẹ́ (Industry)', description: 'Doing assigned chores without grumbling and defending weaker peers.', example: 'Completing homework thoroughly before play.' },
    ],
    characteristics: [
      'Balanced gentleness in speech paired with firm inner courage.',
      'Consistent ethical behaviour both privately and publicly.',
      'High value placed on clean personal hygiene and peaceful conflict resolution.',
      'Hospitality and willingness to help neighbours without expecting bribes.',
    ],
    advantages: [
      'Earns deep community trust, lifelong friendships, and genuine leadership respect.',
      'Reduces bullying, fraud, corruption, and family quarrels across society.',
      'Prepares students to become dependable professionals and ethical citizens.',
    ],
    disadvantages: [
      'Honest people may face short-term mockery from dishonest peer groups.',
      'False "respect" that silences victims from reporting abuse must be corrected with Akínkanjú (courage).',
      'Peer pressure and obsession with quick wealth tempt youths away from patient diligence.',
    ],
    table: {
      title: 'Ọmọlúàbí Conduct vs Anti-Social Conduct',
      headers: ['Virtue (Ìwà Ọmọlúàbí)', 'Everyday Practice', 'Opposite Vice (Ìwà Ìbàjẹ́)'],
      rows: [
        ['Òtítọ́ (Truthfulness)', 'Refusing cheating and admitting honest mistakes', 'Irọ́ (Lying) & exam malpractice'],
        ['Ọ̀wọ̀ (Respect)', 'Using "Ẹ" with elders and greeting cheerfully', 'Àìbọ̀wọ̀ / Ìgbéraga (Arrogance)'],
        ['Iṣẹ́ (Hard work)', 'Studying steadily and learning useful trades', 'Ọ̀lẹ (Laziness) & get-rich fraud'],
        ['Inú rere (Kindness)', 'Sharing notes and helping injured classmates', 'Ìkà (Cruelty) & bullying'],
      ],
    },
    diagram: {
      title: 'Heart & Pillars of the Ọmọlúàbí Model',
      ascii:
        '                 [ ỌMỌLÚÀBÍ ]\n' +
        '       /       |        |        \\\n' +
        '    [Ọ̀wọ̀]   [Òtítọ́]   [Iṣẹ́]    [Sùúrù]\n' +
        '  Respect   Truth     Effort   Patience',
      description: 'Four cornerstone virtues upholding the ideal Yoruba citizen.',
    },
    workedExamples: [
      {
        problem: 'A friend invites you to join a cheating WhatsApp group before WAEC. Apply two Ọmọlúàbí pillars to respond.',
        steps: [
          'Apply Òtítọ́ (Honesty): Refuse cheating because fake results destroy personal integrity.',
          'Apply Akínkanjú (Moral Courage) + Iṣẹ́ (Hard work): Firmly say NO without mocking your friend, and invite them to revise past questions together cleanly.',
        ],
        answer: 'Decline politely yet firmly using Òtítọ́ and Akínkanjú, and choose honest study (Iṣẹ́) together.',
      },
      {
        problem: 'Translate and explain: "Ìwà lẹwà ọmọ ènìyàn."',
        steps: [
          'Translate literally: Character is the true beauty of a human being.',
          'Explain: Physical looks fade with age, whereas kindness, honesty, and respect earn lasting honour everywhere.',
        ],
        answer: '"Character is human beauty"—good morals define true worth far more than appearance or wealth.',
      },
    ],
    keyPoints: [
      'Ọmọlúàbí combines Ọ̀wọ̀, Òtítọ́, Sùúrù, Ìrẹ̀lẹ̀, Iṣẹ́, Inú rere, and Akínkanjú.',
      '"Ìwà lẹwà ọmọ ènìyàn" emphasizes character above wealth or looks.',
      'Polite greeting and honorific "Ẹ" demonstrate respect every day.',
      'Moral courage means refusing fraud, cultism, and bullying.',
      'An Ọmọlúàbí brings pride to family, school, and Nigeria.',
    ],
    topicSummary:
      'Ọmọlúàbí embodies Yoruba ethical excellence—integrating respect, honesty, patience, hard work, kindness, and courage in home, school, and public life.',
    practiceQuestions: [
      { question: 'What does the word "Ọmọlúàbí" mean at its core?', options: ['A wealthy trader', 'A person of noble, upright character', 'A village drummer', 'The oldest child'], answer: 'A person of noble, upright character', explanation: 'Ọmọlúàbí denotes refined ethical conduct and integrity.' },
      { question: 'Which proverb summarizes the value of good character over appearance?', options: ['Ìwà lẹwà ọmọ ènìyàn', 'Ọ̀rọ̀ pọ̀', 'Òjò rọ̀', 'Àgò yà'], answer: 'Ìwà lẹwà ọmọ ènìyàn', explanation: 'Character is the lasting beauty of a person.' },
      { question: 'Which Yoruba word stands for "Patience"?', options: ['Ìgbéraga', 'Sùúrù', 'Ọ̀lẹ', 'Ìjà'], answer: 'Sùúrù', explanation: 'Sùúrù means calm patience and self-restraint.' },
      { question: 'How does an Ọmọlúàbí respond when tempted into exam cheating?', options: ['Joins silently', 'Refuses honestly and prepares diligently', 'Pays for answers', 'Blames teachers'], answer: 'Refuses honestly and prepares diligently', explanation: 'Òtítọ́ (honesty) and Iṣẹ́ (effort) forbid cheating.' },
      { question: 'Which virtue translates to "Hard work / Diligence"?', options: ['Ọ̀lẹ', 'Iṣẹ́', 'Ìbínú', 'Àwàdà'], answer: 'Iṣẹ́', explanation: 'Iṣẹ́ means work/industry ("Iṣẹ́ lòògùn ìṣẹ́").' },
      { question: 'Does Ọmọlúàbí require accepting bullying silently?', options: ['Yes, always stay silent', 'No—Akínkanjú (moral courage) stands up for truth and justice peacefully', 'Only in rainy season', 'Only for adults'], answer: 'No—Akínkanjú (moral courage) stands up for truth and justice peacefully', explanation: 'Courage (Akínkanjú) is a core pillar alongside humility.' },
    ],
  },
  {
    id: 'ng-yor-t2-s7',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'Second Term',
    order: 15,
    title: 'Leta Kiko (Simple Letter Writing)',
    summary:
      'Formats of Lẹ́tà Ẹlẹ́gbẹ́-jẹgbẹ́ (informal/friendly letters) vs Lẹ́tà Àṣẹ / Gbọ̀ngbọ̀n (formal letters)—sender’s address, Yoruba date, greetings, body paragraphs, and respectful closings.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Imagine writing a warm holiday letter to your grandmother in Ogbomoso or a formal application to your school principal—ALL in crisp, properly formatted Yoruba! Mastering Lẹ́tà Kíkọ earns quick high marks in WAEC/BECE because strict rules govern addresses, Yoruba dates, honorific "Ẹ", and dignified sign-offs.',
    definitions: [
      { term: 'Lẹ́tà Ìbátan / Ẹlẹ́gbẹ́-jẹgbẹ́ (Informal Letter)', meaning: 'Personal friendly letter written to parents, siblings, cousins, or close friends sharing news and greetings warmly.' },
      { term: 'Lẹ́tà Àṣẹ / Gbọ̀ngbọ̀n (Formal Letter)', meaning: 'Official letter written to principals, local government heads, editors, or employers with TWO addresses and a brief underlined title.' },
      { term: 'Àdírẹ́sì Olùkọ̀wé (Sender’s Address)', meaning: 'Top-right address showing school/home street, town, and state, ending cleanly with the Yoruba date.' },
      { term: 'Àkọlé Lẹ́tà (Subject Heading)', meaning: 'Short, formal summary line placed right after "Ọ̀gá mi" in formal letters (absent in informal letters!).' },
      { term: 'Ìparí Lẹ́tà (Subscription / Sign-Off)', meaning: 'Closing formula matching formality—e.g. "Èmi ni tìrẹ tòótọ́" (informal) vs "Èmi ni tiyín ní òtítọ́" + signature + full name (formal).' },
    ],
    formulas: [
      { label: 'Informal Letter Layout Formula', expression: '1 Address (Top Right) + Yoruba Date → Warm Salutation ("Ọ̀rẹ́ mi ọ̀wọ́n / Màmá mi") → Body → "Èmi ni tìrẹ..." + First Name ONLY', notes: 'Never write "Àkọlé" (subject title) or two addresses in an informal letter!' },
      { label: 'Formal Letter Layout Formula', expression: 'Sender Address + Date (Right) → Recipient Address (Left) → "Ọ̀gá mi / Olórí Ilé-ìwé" → Subject Title (Àkọlé) → Polite Body → "Èmi ni tiyín ní òtítọ́," + Signature + Full Name', notes: 'Always use honorific "Ẹ" throughout formal letters and parent letters!' },
    ],
    sections: [
      {
        heading: 'Informal vs Formal Structure: Avoiding the Top Five Exam Errors',
        paragraphs: [
          'The biggest WAEC slip-up in Lẹ́tà Kíkọ is mixing informal and formal formats! Informal letters have ONE address (top right), warm opening pleasantries ("Báwo ni ilé?"), colloquial proverbs, and end simply with "Èmi ni ọmọ yín / tìrẹ ni" plus first name ONLY (no surname or signature!).',
          'Formal letters require TWO addresses (sender top-right, recipient lower-left), polite crisp greeting ("Ọ̀gá mi" / "Alága"), capitalized or underlined Subject Title ("ÀKỌ́LÉ: ÌBÉÈRÈ FÚN ÌWÉ ÌRÀNỌ́WỌ́"), direct polite body without slang, and BOTH handwritten signature and full name at the bottom.',
        ],
      },
      {
        heading: 'Model Informal Yoruba Letter (Writing Home About School)',
        paragraphs: [
          'Top Right: Ilé-ìwé Gíga Kọ́lẹ́ẹ̀jì Ìjọba, / Òṣogbo, / Ìpínlẹ̀ Ọ̀ṣun. / Ọjọ́ kejìlá oṣù Igbe, ọdún 2026.',
          'Salutation & Sample Opening: "Ìyá mi ọ̀wọ́n, / Mo kí yín pẹ̀lú ayọ̀ àti ìrẹ̀lẹ̀ lẹ́yìn àyọ́. Báwo ni àwọn àbúrò mi ṣe wà? Ìdí pàtàkì tí mo fi kọ lẹ́tà yìí ni láti fi tó yín létí pé ìdánwò wa ti bẹ̀rẹ̀ ní rírọ̀rùn, mo sì ń kàwé mi dáadáa..." Closing: "Èmi ni ọmọ yín tòótọ́, / Adéọlá."',
        ],
      },
    ],
    typesList: [
      { name: 'Lẹ́tà sí Àwọn Òbí / Ẹ̀gbọ́n', description: 'Personal family letter—warm tone, yet uses respectful "Ẹ" for parents/elders.', example: 'Àdírẹ́sì kan + Màmá mi ọ̀wọ́n + Ọmọ yín, Adé.' },
      { name: 'Lẹ́tà sí Ọ̀rẹ́ (To Equal/Friend)', description: 'Casual friendly letter using informal "Ìwọ / O".', example: 'Ọ̀rẹ́ mi Kúnlé + Èmi ni tìrẹ, Bọ́lá.' },
      { name: 'Lẹ́tà Àṣẹ (Formal Application)', description: 'Two addresses, Àkọlé heading, honorific "Ẹ", full signature + surname.', example: 'To Principal, Commissioner, or Newspaper Editor.' },
    ],
    characteristics: [
      'Dates written cleanly with Yoruba ordinals and month names (never raw English month abbreviations).',
      'Clear paragraphing: opening greeting/purpose, 2–3 main body paragraphs, neat conclusion.',
      'Strict honorific consistency: "Ẹ / yín" for parents/principals vs "O / rẹ" for equal peers.',
      'Consistent tonal marks and sub-dots on names, addresses, and closings.',
    ],
    advantages: [
      'Structured layout guarantees reliable layout marks before examiners even grade essay length.',
      'Strengthens polite communication skills with Nigerian elders, schools, and offices.',
      'Improves punctuation (commas after address lines, full stop at street/state end).',
    ],
    disadvantages: [
      'Forgetting the second address or Àkọlé in a formal letter forfeits heavy format marks.',
      'Using slang or "O" toward a parent or principal causes immediate etiquette deductions.',
      'Sloppy dates written half in English and half in Yoruba spoil presentation.',
    ],
    table: {
      title: 'Informal vs Formal Yoruba Letter Checklist',
      headers: ['Section', 'Informal Letter (Ẹlẹ́gbẹ́)', 'Formal Letter (Àṣẹ)'],
      rows: [
        ['Number of Addresses', '1 (Sender top-right)', '2 (Sender right + Recipient left)'],
        ['Subject Heading (Àkọlé)', 'NO heading used', 'YES — concise & underlined'],
        ['Salutation', 'Ọ̀rẹ́ mi Kúnlé, / Bàbá mi ọ̀wọ́n,', 'Ọ̀gá mi, / Alága ọ̀wọ́n,'],
        ['Pronoun Used', '"O" for friend; "Ẹ" for parents', 'ALWAYS honorific "Ẹ / Yín"'],
        ['Closing & Name', 'Èmi ni tìrẹ, + First Name only', 'Èmi ni tiyín ní òtítọ́, + Signature + Full Name'],
      ],
    },
    diagram: {
      title: 'Formal Yoruba Letter Page Blueprint',
      ascii:
        '                          [ Àdírẹ́sì Olùkọ̀wé + Ọjọ́ ]\n' +
        '  [ Àdírẹ́sì Olùgbà ]\n' +
        '  Ọ̀gá mi,\n' +
        '        [ ÀKỌ́LÉ LẸ́TÀ (Underlined Subject) ]\n' +
        '  Paragraph 1: Purpose  →  Paragraphs 2–3: Details  →  Conclusion\n' +
        '                          Èmi ni tiyín ní òtítọ́,\n' +
        '                          (Ìbuwọ́lù / Signature)\n' +
        '                          Adétúnjí Bọ́lánlé',
      description: 'Exact spatial layout required for full marks in Yoruba formal letters.',
    },
    workedExamples: [
      {
        problem: 'Spot two layout errors if a student writing to their Principal puts only ONE address and signs off "Èmi ni tìrẹ, Táyọ̀".',
        steps: [
          'Error 1: A letter to a Principal is a formal letter (Lẹ́tà Àṣẹ) and MUST include BOTH the sender’s address (top right) AND the Principal’s official address (left).',
          'Error 2: "Èmi ni tìrẹ, Táyọ̀" uses equal/peer "tìrẹ" and lacks signature + surname—it should be "Èmi ni tiyín ní òtítọ́," followed by handwritten signature and full name.',
        ],
        answer: 'Missing recipient’s address on the left + wrong informal closing ("tìrẹ" and missing signature/surname).',
      },
      {
        problem: 'Write a neat salutation and closing for an informal Yoruba letter to your mother.',
        steps: [
          'Address mother affectionately yet respectfully: "Ìyá mi ọ̀wọ́n," (or "Màmá mi ọ̀wọ́n,").',
          'Remember to use honorific "yín" in closing: "Èmi ni ọmọ yín tòótọ́," + First Name.',
        ],
        answer: 'Salutation: "Ìyá mi ọ̀wọ́n,"  |  Closing: "Èmi ni ọmọ yín tòótọ́, / Kẹ́mi."',
      },
    ],
    keyPoints: [
      'Informal letters use ONE address and NO subject heading.',
      'Formal letters use TWO addresses, an underlined Àkọlé, and full name + signature.',
      'Always write the date in proper Yoruba (day + month + year).',
      'Use honorific "Ẹ / yín" consistently for parents, elders, and formal officials.',
      'End informal letters with first name only.',
    ],
    topicSummary:
      'Yoruba letter writing separates warm informal letters (one address, personal tone) from official formal letters (two addresses, Àkọlé heading, honorific pronouns, full signature).',
    practiceQuestions: [
      { question: 'How many addresses appear on a formal Yoruba letter (Lẹ́tà Àṣẹ)?', options: ['None', 'One', 'Two', 'Three'], answer: 'Two', explanation: 'Sender’s address sits top-right and recipient’s official address sits lower-left.' },
      { question: 'Which letter type requires an underlined Subject Heading ("Àkọlé")?', options: ['Letter to a friend', 'Letter to a grandmother', 'Formal application letter', 'Birthday card'], answer: 'Formal application letter', explanation: 'Formal letters state their topic crisply right after the salutation.' },
      { question: 'Which closing fits a letter to a close classmate named Túnjí?', options: ['Èmi ni tiyín ní òtítọ́, + Surname', 'Èmi ni tìrẹ, + First name', 'Ọ̀gá rẹ', 'Kò sí àdírẹ́sì'], answer: 'Èmi ni tìrẹ, + First name', explanation: 'Friendly peer letters end warmly with "tìrẹ" and first name only.' },
      { question: 'Where does the sender’s address appear on a Yoruba letter?', options: ['Bottom-left corner', 'Top-right corner', 'Dead centre below signature', 'Back of page'], answer: 'Top-right corner', explanation: 'Both informal and formal letters place the sender’s address + date at top-right.' },
      { question: 'Which pronoun should you use when writing to your father ("Bàbá")?', options: ['O / rẹ', 'Ẹ / yín', 'Wọ́n / wọn', 'Àwọn'], answer: 'Ẹ / yín', explanation: 'Parents receive honorific plural "Ẹ / yín" even in personal letters.' },
      { question: 'What is "Ìbuwọ́lù" at the bottom of a formal letter?', options: ['Stamps', 'Handwritten signature', 'Postcode', 'Proverb'], answer: 'Handwritten signature', explanation: 'Formal letters include handwritten signature above full name.' },
    ],
  },
  {
    id: 'ng-yor-t2-s8',
    levelId: 'sss',
    subjectId: 'ng-yoruba',
    term: 'Second Term',
    order: 16,
    title: 'Second Term Reading & Tone Drills',
    summary:
      'Intensive tonal contrast drills (Do-Re-Mi minimal pairs like igbá/igba/ìgbà/ìgbá), syllable stress, reading comprehension with sub-dots, and Second Term structured revision.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Ready to test why Yoruba is called a musical tonal language? Take ONE simple spelling—"igba" or "oko"—and watch three tiny tone marks (Do = low `\`, Re = mid unmarked, Mi = high `/`) turn two consonants and two vowels into FOUR completely different everyday words! Mastering these tone drills guarantees fluent reading without stumbling.',
    definitions: [
      { term: 'Ohùn Mẹ́ta (Three Musical Tones)', meaning: 'The three Yoruba pitch levels—Òkè/Mi (High ´), Àárín/Re (Mid unmarked), and Ìsàlẹ̀/Do (Low `).' },
      { term: 'Ọ̀rọ̀ Onípínrọ́ọ̀rọ̀ (Tonal Minimal Pairs)', meaning: 'Words sharing identical letters (like oko / ọkọ / ìgbà) whose meanings separate solely by tone marks and sub-dots.' },
      { term: 'Àkàyé (Reading Comprehension)', meaning: 'Careful reading of a dotted, tone-marked Yoruba passage to identify main ideas, tones, proverbs, and cultural facts.' },
      { term: 'Àmì Ohùn Òkè (High Tone ´)', meaning: 'Rising crisp pitch marked by an acute accent—e.g., "wá" (come), "igbá" (calabash).' },
      { term: 'Àmì Ohùn Ìsàlẹ̀ (Low Tone `)', meaning: 'Deep falling pitch marked by a grave accent—e.g., "wà" (exist), "ìgbà" (time/season).' },
    ],
    formulas: [
      { label: 'Classic "IGBA" 4-Way Tone Split', expression: 'igba (Mid-Mid) = 200  |  igbá (Mid-High) = Calabash  |  ìgbà (Low-Low) = Time/Season  |  ìgbá (Low-High) = Garden-egg', notes: 'Wait: Add "ìgbà" vs "igbà" (climbing rope)! Same 4 letters, totally separate words via Do-Re-Mi!' },
      { label: 'Classic "OKO / ỌKỌ" 4-Way Pair', expression: 'oko (Mid-Mid) = Farm  |  ọkọ (Mid-Mid) = Husband / Hoe  |  ọkọ̀ (Mid-Low) = Vehicle/Boat  |  ọ̀kọ̀ (Low-Low) = Spear', notes: 'Notice sub-dots AND tone marks BOTH cooperate to prevent confusion!' },
    ],
    sections: [
      {
        heading: 'How to Read Tones Fluently Without Guessing',
        paragraphs: [
          'Do NOT skip accents as decorative squiggles! Train your ear using musical solfège: Low (`) = Do, Mid (unmarked) = Re, High (´) = Mi. Say "ìgbà" like Do-Do (time), "igba" like Re-Re (two hundred), "igbá" like Re-Mi (calabash), and "ìgbá" like Do-Mi (African locust bean tree / garden egg).',
          'Also note gliding contour tones when a syllable drops or rises inside contractions (marked with double vowels in modern standard spelling, e.g., "wọ́n ń bọ̀" or "kò í" → "kì í").',
        ],
      },
      {
        heading: 'Guided Passage Drill & Second Term Revision Check',
        paragraphs: [
          'Read aloud carefully: "Ní ọjọ́ Ajé, Délé lọ sí oko bàbá rẹ̀ pẹ̀lú ọkọ̀. Nígbà tí wọ́n dé ibẹ̀, Délé mu omi nínú igbá tútù, ó sì rí àwọn igba ọ̀gẹ̀dẹ̀ tí wọ́n ti pọ́n." Notice how knowing oko (farm), ọkọ̀ (vehicle), igbá (calabash), and igba (200) makes every image crystal clear!',
          'Before exams, review Second Term pillars together: 7 days/12 months, traditional dishes, Yoruba attire, proverbs, Àlọ́ riddles/tales, Ọmọlúàbí values, and informal/formal letter formats.',
        ],
      },
    ],
    typesList: [
      { name: 'Do (Low Tone `)', description: 'Voice drops down firmly like musical note Do.', example: 'ìlù (drum), wà (be), ọ̀rẹ́ (friend).' },
      { name: 'Re (Mid Tone — Unmarked)', description: 'Neutral relaxed voice pitch—never marked on normal vowels.', example: 'oko (farm), ilé (house—Re-Mi), omi (water).' },
      { name: 'Mi (High Tone ´)', description: 'Clear elevated pitch—marked with acute accent.', example: 'kí (greet), igbá (calabash), wá (come).' },
    ],
    characteristics: [
      'Mid tone (Re) stays completely unmarked in standard Yoruba orthography (except syllabic nasal m̄/n̄ occasionally).',
      'Every syllable carries its own explicit pitch level.',
      'Wrong tone marks turn verbs into nouns or change meanings drastically ("kọ̀" = refuse vs "kọ́" = teach/build vs "kọ" = write/sing).',
      'Consistent Do-Re-Mi ear training turns slow reading into fast natural fluency.',
    ],
    advantages: [
      'Eliminates ambiguity instantly in silent written texts, textbooks, and signs.',
      'Trains musical pitch awareness alongside grammar and vocabulary.',
      'Prevents embarrassing speaking errors when addressing elders.',
    ],
    disadvantages: [
      'Standard English keyboards lack quick Yoruba tone/sub-dot shortcuts without dedicated layouts.',
      'Casual social-media texts frequently drop tone marks, creating reading confusion.',
      'Regional dialects occasionally shift specific word tones relative to Standard Yoruba.',
    ],
    table: {
      title: 'High-Frequency Tonal Minimal Pairs for Exams',
      headers: ['Base Letters', 'Mid-Mid (Re-Re)', 'Mid-High (Re-Mi)', 'Low-Low (Do-Do)', 'Low-High (Do-Mi)'],
      rows: [
        ['igba / igbá / ìgbà / ìgbá', 'igba (200)', 'igbá (Calabash)', 'ìgbà (Time/Season)', 'ìgbá (Garden egg/tree)'],
        ['kọ / kọ́ / kọ̀', 'kọ (write/crow)', 'kọ́ (learn/teach)', 'kọ̀ (refuse/divorce)', '—'],
        ['bọ / bọ́ / bọ̀', 'bọ (peel/worship)', 'bọ́ (slip off/feed)', 'bọ̀ (come/boil)', '—'],
        ['ọ̀rọ̀ / ọrọ̀', '—', 'ọrọ̀ (wealth: Mid-Low)', 'ọ̀rọ̀ (word/matter)', '—'],
      ],
    },
    diagram: {
      title: 'Do – Re – Mi Pitch Staircase',
      ascii:
        '  High (Mi) ´  ───────────────  "igbá" (second syllable jumps up!)\n' +
        '  Mid  (Re)    ──────────       "igba" (level steady voice)\n' +
        '  Low  (Do) `  ─────            "ìgbà" (drops down low)',
      description: 'Visualizing the three Yoruba tone levels on a musical staircase.',
    },
    workedExamples: [
      {
        problem: 'In the sentence "Bàbá gbé igbá sí inú ọkọ̀", identify the English meaning of "igbá" and "ọkọ̀".',
        steps: [
          'Check tone on igbá: Mid-High (Re-Mi) = Calabash (not 200 or time!).',
          'Check sub-dot and tone on ọkọ̀: Mid-Low (Re-Do) with dotted ọ = Vehicle/car (not farm or spear!).',
        ],
        answer: '"igbá" = calabash; "ọkọ̀" = vehicle ("Father put the calabash inside the vehicle").',
      },
      {
        problem: 'Mark the tones on three meanings of "ko/kọ": (1) teach/learn = ____, (2) write = ____, (3) refuse = ____.',
        steps: [
          '1. Teach/learn uses High tone (Mi): kọ́.',
          '2. Write uses Mid tone (Re, unmarked): kọ.',
          '3. Refuse uses Low tone (Do): kọ̀.',
        ],
        answer: '(1) kọ́ (teach/learn), (2) kọ (write), (3) kọ̀ (refuse).',
      },
    ],
    keyPoints: [
      'Yoruba has three basic tones: Low (` Do), Mid (unmarked Re), High (´ Mi).',
      'Always read BOTH tone marks and sub-dots together.',
      'igba (200), igbá (calabash), ìgbà (time), ìgbá (locust bean/garden egg) are classic test items.',
      'oko (farm), ọkọ (husband/hoe), ọkọ̀ (vehicle), ọ̀kọ̀ (spear) illustrate dot + tone contrast.',
      'Regular reading aloud builds automatic tone fluency.',
    ],
    topicSummary:
      'Tone marks (Do-Re-Mi) and sub-dots separate look-alike Yoruba words into exact meanings, unlocking fluent reading and high exam accuracy.',
    practiceQuestions: [
      { question: 'What does "igbá" (Mid-High tone) mean?', options: ['Two hundred', 'Time', 'Calabash', 'Climbing rope'], answer: 'Calabash', explanation: 'Mid-High "igbá" means calabash, whereas Mid-Mid "igba" means 200.' },
      { question: 'Which tone level is left UNMARKED on standard Yoruba vowels?', options: ['High tone (Mi)', 'Mid tone (Re)', 'Low tone (Do)', 'All tones carry accents'], answer: 'Mid tone (Re)', explanation: 'High carries (´) and Low carries (`), while Mid stays unmarked.' },
      { question: 'Which word means "vehicle/car"?', options: ['oko', 'ọkọ̀', 'ọ̀kọ̀', 'ọkọ'], answer: 'ọkọ̀', explanation: 'ọkọ̀ (Mid-Low with sub-dots) denotes vehicle/car/boat.' },
      { question: 'What does "kọ̀" (Low tone) mean?', options: ['Teach', 'Write', 'Refuse / reject', 'Build'], answer: 'Refuse / reject', explanation: 'kọ̀ = refuse; kọ = write; kọ́ = teach/build.' },
      { question: 'Identify the meaning of "ìgbà" (Low-Low).', options: ['Two hundred', 'Time / period', 'Garden egg', 'Calabash'], answer: 'Time / period', explanation: 'Low-Low "ìgbà" means time or season.' },
      { question: 'Which musical note matches the Yoruba acute accent (´)?', options: ['Do', 'Re', 'Mi', 'Fa'], answer: 'Mi', explanation: 'Low (`) = Do, Mid = Re, High (´) = Mi.' },
    ],
  },
];
