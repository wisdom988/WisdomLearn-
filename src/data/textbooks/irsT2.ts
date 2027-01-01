import type { ExtraSubjectTopic } from '../../types';

export const IRS_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-irs-t2-s1',
    levelId: 'sss',
    subjectId: 'ng-irs',
    term: 'Second Term',
    order: 9,
    title: 'Adhan and Iqamah (Calls to Prayer)',
    summary:
      'Origins with Bilal ibn Rabah (RA), wording & meaning of Adhan and Iqamah, Fajr extra phrase ("As-salatu khayrun minan-nawm"), Mu’azzin manners, and listener Sunnah responses.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Five times across every Nigerian town—from dawn chorus to warm dusk—one melodic call echoes cleanly above traffic and marketplaces: "Allahu Akbar... Hayya ’alas-Salah!" Originating through the dream of Abdullah ibn Zayd and voiced memorably by freed Ethiopian companion Bilal ibn Rabah (RA), Adhan and Iqamah summon scattered hearts cleanly out of noisy distractions back into unity!',
    definitions: [
      { term: 'Adhan (Public Call to Prayer)', meaning: 'Prescribed loud announcement proclaiming the arrival of an obligatory Salat window, inviting local Muslims to assemble for worship.' },
      { term: 'Iqamah (Second Call to Stand)', meaning: 'Brisker immediate call recited inside the mosque right as worshippers align shoulder-to-shoulder to start Fard prayer.' },
      { term: 'Mu’azzin', meaning: 'Honoured caller reciting the Adhan clearly—first fulfilled memorably by Bilal ibn Rabah (RA), earning special Resurrection-Day dignity.' },
      { term: 'Tathwib (Fajr Addition)', meaning: 'Extra dawn phrase added after "Hayya ’alal-Falah" during Fajr Adhan ONLY: "As-salatu khayrun minan-nawm" ("Prayer is better than sleep!").' },
      { term: 'Hawqalah Response', meaning: 'Listener’s Sunnah reply whenever the Mu’azzin calls "Hayya ’alas-Salah" or "Hayya ’alal-Falah": "La hawla wa la quwwata illa billah" ("There is no power/might except through Allah").' },
    ],
    formulas: [
      { label: 'Core Structural Difference: Adhan vs Iqamah', expression: 'Adhan = Slower, Outer Invitation (Doubled Phrases, Time Entered)  |  Iqamah = Brisker, Inner Stand-Up ("Qad qamatis-Salah" ×2)', notes: 'Wait: During non-Fard prayers (Maghrib/Zuhr), do NOT add "As-salatu khayrun minan-nawm"!' },
      { label: 'Post-Adhan Dua Reward', expression: 'Repeat Mu’azzin Quietly  +  Salawat on Prophet  +  "Allahumma Rabba hadhihid-da’watit-tammah..."  =  Prophetic Intercession!', notes: 'Sahih Bukhari guarantees Prophet Muhammad’s special Shafa’ah intercession for sincere Dua after Adhan!' },
    ],
    sections: [
      {
        heading: 'Origin, Meaning, and Distinction Between Adhan and Iqamah',
        paragraphs: [
          'In early Madinah, believers debated bells (Christian) or horns (Jewish) until pious companions saw the exact Adhan wording in true dreams confirmed by Prophet Muhammad (SAW), who instructed: "Teach it to Bilal, for he has a finer, louder voice!"—honouring the formerly enslaved African companion forever.',
          'Adhan announces BOTH pure creed (Takbir, Tawhid, Risalah) AND civic call ("Come to Prayer! Come to Success!"), whereas Iqamah triggers immediate physical lining-up adding "Qad qamatis-Salah" ("Prayer has now begun!")—and note both Adhan and Iqamah apply specifically to the FIVE daily Fard prayers + Jumu’ah, NOT Eid or Janazah prayers!',
        ],
      },
      {
        heading: 'Etiquette of the Mu’azzin and Listener Responses',
        paragraphs: [
          'A devout Mu’azzin stands cleanly in Wudu facing the Qiblah, turns head gently right ("Hayya ’alas-Salah") and left ("Hayya ’alal-Falah"), places index fingertips lightly near ears for clear projection, and avoids blasting deafening distorted loudspeakers inconsiderately late at night.',
          'Respectful listeners pause casual chatter immediately, repeat each phrase silently after the Mu’azzin (answering the two "Hayya..." calls with "La hawla wa la quwwata illa billah"), send blessings on the Prophet, and recite the Al-Wasilah Dua calmly!',
        ],
      },
    ],
    typesList: [
      { name: 'Adhan (First Public Call)', description: 'Announces prayer time arrival outdoors; doubled Takbir/Shahadah/Hayya phrases; Fajr adds "Prayer is better than sleep".', example: 'No Eid Adhan—Eid begins silently without Adhan/Iqamah!' },
      { name: 'Iqamah (Final Line-Up Call)', description: 'Recited briskly inside mosque once Imam is ready; adds "Qad qamatis-Salah" twice.', example: 'Only called for the 5 daily obligatory prayers (plus Fajr/Zuhr make-ups).' },
      { name: 'Listener Sunnah Duties', description: 'Halt idle talk -> Echo phrases -> Hawqalah on "Hayya" -> Salawat + Al-Wasilah Dua.', example: 'Between Adhan and Iqamah is a prime time Dua is answered!' },
    ],
    characteristics: [
      'Recited ONLY in original Arabic so visiting Muslims anywhere worldwide recognize the call instantly.',
      'Bilal ibn Rabah (RA) stands as Islam’s first revered Mu’azzin—proving racial equality in Islam.',
      'During Fajr ONLY, adds "As-salatu khayrun minan-nawm" twice after "Hayya ’alal-Falah".',
      'Time between Adhan and Iqamah is blessed for sincere personal Dua.',
    ],
    advantages: [
      'Proclaims Islam’s core Shahadah creed peacefully five times daily without needing print posters.',
      'Synchronizes entire neighbourhoods smoothly toward punctual time management.',
      'Honours diversity memorably through Bilal ibn Rabah’s enduring African legacy.',
    ],
    disadvantages: [
      'Extremely loud crackling horn-speakers pointed carelessly at neighbouring hospital beds harm Islamic neighbourliness.',
      'Talking, laughing, or scrolling phones disrespectfully during Adhan misses vital Sunnah blessings.',
      'Calling Adhan before the astronomical time genuinely enters is invalid.',
    ],
    table: {
      title: 'Adhan vs Iqamah Compared Cleanly',
      headers: ['Feature', 'Adhan', 'Iqamah'],
      rows: [
        ['Main Purpose', 'Publicly announce prayer window entered', 'Signal congregation inside mosque to stand & align rows'],
        ['Pace & Tone', 'Measured, clear, slow carrying projection', 'Brisk, steady, brisker inner pace'],
        ['Unique Phrase', 'Fajr adds: "As-salatu khayrun minan-nawm" ×2', 'Adds: "Qad qamatis-Salah" ×2 ("Prayer is established")'],
        ['Applied To', '5 Daily Prayers + Jumu’ah', 'Obligatory Fard Prayers (NOT Eid/Janazah/Sunnah)'],
      ],
    },
    diagram: {
      title: 'Timeline From Prayer Time Entry to Congregation Start',
      ascii: `[Prayer Window Enters] --> [ADHAN (Public Invitation + Wudu Walk)]\n                                     |\n                      [Sunnah Duas & Nafl Raka'ahs]\n                                     |\n                [IQAMAH ("Qad qamatis-Salah")] --> [IMAM STARTS SALAT!]`,
      description: 'The gap between Adhan and Iqamah allows unhurried Wudu, calm arrival, Sunnah prayers, and answered personal supplications.',
    },
    workedExamples: [
      {
        problem: 'Explain TWO timeless lessons of Islamic social justice drawn from Prophet Muhammad (SAW) choosing Bilal ibn Rabah (RA) to call the very first Adhan atop the Ka’bah/Mosque.',
        steps: [
          '1. Racial & Class Equality: Bilal was a formerly enslaved Ethiopian tortured brutally by Makkah’s aristocrats—yet Islam lifted him straight onto the highest ceremonial platform above tribal elites solely for his piety and clear voice!',
          '2. Merit & Loyalty Honoured: Personal character (Taqwa), patience under persecution, and capability outrank genealogy or wealth.',
        ],
        answer: 'Choosing formerly enslaved African Bilal ibn Rabah proved Islam judges leadership strictly by piety and merit, never race or wealth.',
      },
      {
        problem: 'During Zuhr, a student hears the Mu’azzin call "Hayya ’alal-Falah" and notices another student whispering jokes loudly. State the exact Sunnah reply to the call and proper listener manners.',
        steps: [
          'Step 1 (Reply): Silently whisper "La hawla wa la quwwata illa billah" ("There is no might or power save through Allah").',
          'Step 2 (Etiquette): Pause jokes/chatter attentively during Adhan, then recite Salawat and the post-Adhan Al-Wasilah Dua before rising promptly for Zuhr.',
        ],
        answer: 'Pause chatter respectfully, respond with "La hawla wa la quwwata illa billah", and follow with Salawat and the post-Adhan Dua.',
      },
    ],
    keyPoints: [
      'Adhan calls believers once a Fard prayer time arrives; Iqamah announces immediate congregational start.',
      'Bilal ibn Rabah (RA) served as the Prophet’s foremost Mu’azzin, symbolizing Islamic anti-racism.',
      'Fajr Adhan uniquely adds "As-salatu khayrun minan-nawm" ("Prayer is better than sleep") twice.',
      'Iqamah uniquely adds "Qad qamatis-Salah" ("Prayer has now begun") twice.',
      'Listeners pause talk, echo phrases (answering "Hayya..." with Hawqalah), and recite the Al-Wasilah Dua.',
    ],
    topicSummary:
      'Rooted in Bilal’s noble legacy, Adhan and Iqamah combine monotheistic declaration, punctuality, and community discipline before every obligatory Salat.',
    practiceQuestions: [
      { question: 'Differentiate Adhan from Iqamah in purpose, pace, and unique wording.', answer: 'Adhan announces prayer window entry slowly/loudly (Fajr adds "As-salatu khayrun minan-nawm"); Iqamah calls rows together briskly inside mosque (adding "Qad qamatis-Salah").', explanation: 'Neither is called for Eid or Janazah prayers.' },
      { question: 'Who was Islam’s first Mu’azzin, and why was his selection historically profound?', answer: 'Bilal ibn Rabah (RA), a freed Black African companion—demonstrating racial and social equality under Islam.', explanation: 'Piety outweighs lineage or skin colour.' },
      { question: 'Translate "Hayya ’alas-Salah" and "Hayya ’alal-Falah", plus the listener’s correct reply.', answer: '"Come to Prayer!" and "Come to Success!"; listener replies "La hawla wa la quwwata illa billah".', explanation: 'Admits human ability to succeed rests on Allah’s help.' },
      { question: 'State three recommended etiquettes of a conscientious Mu’azzin.', answer: 'Be in clean Wudu facing Qiblah, verify the true prayer time has entered first, and project clearly without shouting harshly at sleeping neighbours.', explanation: 'Considers hospital/neighbourhood peace.' },
      { question: 'Do Muslims call Adhan or Iqamah before Eid-ul-Fitr or Funeral (Janazah) prayers?', answer: 'No—neither Adhan nor Iqamah is called for Eid or Janazah prayers.', explanation: 'Restricted strictly to the five daily obligatory prayers and Jumu’ah.' },
      { question: 'Why is the brief interval between Adhan and Iqamah spiritually treasured?', answer: 'Prophetic Hadith assures prayers/Duas offered calmly between Adhan and Iqamah are rarely rejected.', explanation: 'Rewarded time for personal petitions before congregation begins.' },
    ],
  },
  {
    id: 'ng-irs-t2-s2',
    levelId: 'sss',
    subjectId: 'ng-irs',
    term: 'Second Term',
    order: 10,
    title: 'Congregational Prayer (Salat al-Jama’ah)',
    summary:
      'Rewards of Jama’ah (27× greater), Sutrah & shoulder-to-shoulder Saf lines, qualities of a good Imam, Ma’mum vs Masbuq (latecomer catch-up rules), and unity ethics.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Walk into any mosque on Friday afternoon and look at the straight rows: an Emir, a university professor, a taxi driver, and a primary school pupil standing shoulder-to-shoulder on the exact same woven mat behind ONE Imam! Salat al-Jama’ah (Congregational Prayer) multiplies spiritual reward TWENTY-SEVEN times over solo prayer while training Muslims daily in equality, punctuality, and orderly leadership.',
    definitions: [
      { term: 'Salat al-Jama’ah', meaning: 'Performing obligatory daily prayers together in straight unified rows ("Sufuf") led by one Imam—valued 27 degrees above praying alone (Sahih Bukhari).' },
      { term: 'Imam & Ma’mum', meaning: 'Imam is the prayer leader standing in front facing Qiblah whose movements followers mirror; Ma’mum is any follower praying cleanly behind the Imam.' },
      { term: 'Masbuq (Latecomer)', meaning: 'Worshipper joining a congregation after one or more Rak’ahs already passed; catches remaining Rak’ahs cleanly then stands up after Imam’s Salam to finish missed ones!' },
      { term: 'Saf Alignment ("Taswiyat as-Sufuf")', meaning: 'Straightening unbroken rows heel-to-heel, shoulder-to-shoulder without gaps—symbolizing equality and mutual support.' },
      { term: 'Sutrah', meaning: 'Clean physical barrier/pillar/chair placed directly in front of the Imam (or solo worshipper) marking sacred prayer space so passers-by stay clear.' },
    ],
    formulas: [
      { label: 'How a Latecomer (Masbuq) Counts a Caught Rak’ah', expression: 'Join Imam BEFORE He Rises From Ruku’ (Bowing)  ==>  Entire Rak’ah Counts Validly!', notes: 'Wait: If the Imam ALREADY stood upright ("Sami’allahu liman hamidah") before you bowed into Ruku’, you missed that Rak’ah and must stand to complete it after Salam!' },
      { label: 'Jama’ah Reward Multiplier', expression: 'Congregational Prayer (Salat al-Jama’ah)  =  27 × Solo Prayer Reward', notes: 'Wait: Walking calmly without running to join prayer earns extra rewards for every single step taken!' },
    ],
    sections: [
      {
        heading: 'Qualities of an Imam, Straight Rows, and Social Brotherhood',
        paragraphs: [
          'Who should lead prayer? Sunnah prioritizes the finest sincere reciter of Qur’an knowing Fiqh rules best, followed by deep Hadith understanding and elder piety—NEVER someone greedy for ego! Notice an Imam considers frail elders, nursing mothers, and busy workers behind him by keeping recitation balanced rather than painfully long.',
          'Before starting "Allahu Akbar", the Imam turns briefly ensuring rows sit razor-straight without gaps—proving classism, tribalism, and arrogance vanish inside Allah’s house.',
        ],
      },
      {
        heading: 'Correcting Mistakes, Women’s Rows, and Latecomer (Masbuq) Rules',
        paragraphs: [
          'Followers NEVER race ahead of the Imam nor lag awkwardly behind: follow smoothly AFTER each Imam transition! If an Imam accidentally omits a step or misreads a verse, men gently alert by saying "SubhanAllah!", while women gently clap palm lightly onto the back of their other hand ("Tasfiq")—polite discipline without noisy chatter.',
          'Wait on late arrivals (Masbuq): join whatever posture the Imam is currently in immediately ("Allahu Akbar") instead of waiting awkwardly standing till next Rak’ah! Once the Imam finishes with Taslim ("As-salamu alaykum wa rahmatullah"), do NOT say Salam—stand quietly and finish ONLY your missed Rak’ahs cleanly!',
        ],
      },
    ],
    typesList: [
      { name: 'Two-Person Congregation', description: 'One Imam + One Male Follower: follower stands slightly back directly to the Imam’s RIGHT side.', example: 'At home or dorm with one roommate!' },
      { name: 'Multi-Row Congregation', description: 'Imam front center; Men first rows -> Boys -> Women neatly in rear/screened rows.', example: 'Front row earns immense angelic blessing.' },
      { name: 'Masbuq Catch-Up Sequence', description: 'Say Takbiratul-Ihram -> Join Imam’s current Ruku’/Sujud -> Complete missed Rak’ahs after Imam says Salam.', example: 'Catching Ruku’ = caught whole Rak’ah!' },
    ],
    characteristics: [
      'Earns 27 times the spiritual merit of solitary home prayer (25× in some reports).',
      'Straight shoulder-to-shoulder rows abolish wealth, tribal, and status pride.',
      'Followers MUST NOT overtake the Imam into Ruku’ or Sujud beforehand.',
      'Walking hurriedly/sprinting loudly into the mosque is discouraged—walk calmly with dignity.',
    ],
    advantages: [
      'Builds warm daily neighbourhood check-ins—spotting sick or absent neighbours quickly.',
      'Trains Muslims peacefully in respectful followership AND humble accountable leadership.',
      'Strengthens timekeeping across five precise natural daylight/evening windows.',
    ],
    disadvantages: [
      'Silent smelly unwashed feet/breath or ringing phones inside Jama’ah disturb dozens of praying neighbours!',
      'Loud chaotic running latecomers disrupt solemn concentration.',
      'Tribal or wealthy donors demanding Imamship without Qur’an/Fiqh literacy causes mosque tension.',
    ],
    table: {
      title: 'Masbuq (Latecomer) Practical Catch-Up Guide',
      headers: ['Moment You Join Imam in Zuhr (4 Rak’ahs)', 'Count Caught With Imam?', 'Action After Imam’s Final Salam'],
      rows: [
        ['In Rak’ah 1 Ruku’ (before Imam rises)', 'All 4 caught!', 'Finish Taslim cleanly WITH the Imam'],
        ['Standing in Rak’ah 2 or inside Rak’ah 2 Ruku’', '3 caught (missed Rak’ah 1)', 'Stand cleanly; pray 1 missed Rak’ah -> Salam'],
        ['Standing AFTER Rak’ah 2 Ruku’ ("Sami’allahu...")', '2 caught (missed 1 & 2)', 'Stand cleanly; pray 2 missed Rak’ahs -> Salam'],
        ['Sitting in final Tashahhud before Salam', '0 full Rak’ahs (yet earns Jama’ah!)', 'Stand cleanly; pray all 4 Rak’ahs smoothly'],
      ],
    },
    diagram: {
      title: 'Correct Congregational Row (Saf) Layout',
      ascii: `                    [SUTRAH / QIBLAH WALL]\n                           [IMAM]\n       [Male] [Male] [Male] [Male] [Male] [Male]   (Row 1: Behind Imam)\n       [Boy]  [Boy]  [Boy]  [Boy]  [Boy]  [Boy]    (Youths)\n       [Women / Screened Dedicated Rows in Rear]`,
      description: 'Orderly centered formation aligns behind the Imam cleanly facing Qiblah—everyone equal shoulder-to-shoulder.',
    },
    workedExamples: [
      {
        problem: 'Bello arrives late for Maghrib (3 Rak’ahs) just as the Imam bows inside Rak’ah 2 Ruku’ (before the Imam stands up). Trace step-by-step how Bello finishes Maghrib validly.',
        steps: [
          'Step 1: Say opening Takbiratul-Ihram ("Allahu Akbar") upright, then immediately bow into Ruku’ alongside the Imam -> because Bello reached Ruku’ cleanly, Rak’ah 2 counts!',
          'Step 2: Follow Imam through Rak’ah 2 Sujud, then sit silently during Imam’s Tashahhud? Wait—in Maghrib, Imam’s Rak’ah 3 is Bello’s 2nd caught Rak’ah! Follow Imam into final sitting cleanly.',
          'Step 3: When Imam says final Salam, Bello does NOT say Salam—he stands quietly ("Allahu Akbar"), recites Al-Fatihah + short Surah (since he missed Rak’ah 1!), bows/prostrates 1 last Rak’ah, sits for Tashahhud, and finishes with Salam!',
        ],
        answer: 'Caught 2 Rak’ahs (2nd & 3rd); after Imam’s Salam, stand cleanly and pray 1 missed Rak’ah (Al-Fatihah + Surah) then close with Salam.',
      },
      {
        problem: 'During Isha prayer, Imam accidentally skips sitting after Rak’ah 2 and begins rising straight toward Rak’ah 3. How should alert male and female followers signal cleanly?',
        steps: [
          'Step 1 (Men): Say clearly yet calmly "SubhanAllah!" ("Glory to Allah!").',
          'Step 2 (Women): Clap palm gently against back of opposite hand (Tasfiq) without raising loud voices.',
          'Step 3 (If Imam already stood fully upright): Stay aligned behind the Imam cleanly—the Imam will correct with Sujud as-Sahwi (prostration of forgetfulness) at the end!',
        ],
        answer: 'Men say "SubhanAllah!"; Women tap palm gently; follow Imam’s eventual Sujud as-Sahwi correction.',
      },
    ],
    keyPoints: [
      'Salat al-Jama’ah multiplies reward 27× over praying alone and strengthens equality and brotherhood.',
      'Straighten rows shoulder-to-shoulder cleanly, fill front gaps first, and respect the Imam’s Sutrah space.',
      'Top qualification for an Imam is accurate Qur’an recitation, Fiqh knowledge, and sound moral character.',
      'A latecomer (Masbuq) counts a Rak’ah if catching the Imam BEFORE rising from Ruku’—finishing missed Rak’ahs after Salam.',
      'Mute mobile phones, avoid garlic/sweaty distraction, and correct Imam mistakes politely via "SubhanAllah" / soft hand-tap.',
    ],
    topicSummary:
      'Salat al-Jama’ah fuses 27-fold spiritual blessing with social equality, orderly leadership, latecomer rules, and silent mosque etiquette.',
    practiceQuestions: [
      { question: 'How many times greater is the reward of Salat al-Jama’ah compared with praying alone according to Hadith?', answer: 'Twenty-seven times (27 degrees) greater.', explanation: 'Reported memorably by Abdullah ibn Umar in Sahih Bukhari & Muslim.' },
      { question: 'Rank three primary qualifications Islam prioritizes when selecting an Imam to lead congregation.', answer: 'Best/most accurate Qur’an reciter & memorizer, deepest knowledge of Prayer Fiqh/Sunnah, and respected moral integrity/seniority.', explanation: 'Knowledge and character outrank wealth or tribal title.' },
      { question: 'Where should a single follower stand when praying two-person Jama’ah behind a male Imam?', answer: 'Standing directly beside the Imam’s RIGHT hand, slightly stepped back cleanly (not behind alone or to his left).', explanation: 'If a second follower joins, Imam steps gently forward or both step back evenly.' },
      { question: 'What exact condition determines whether a latecomer (Masbuq) caught a Rak’ah with the Imam?', answer: 'Reaching Ruku’ (the bowing position) cleanly BEFORE the Imam straightens back up saying "Sami’allahu liman hamidah".', explanation: 'If missed, complete that Rak’ah quietly after the Imam ends with Salam.' },
      { question: 'How should male vs female Ma’mum gently alert an Imam who makes a prayer mistake?', answer: 'Men say "SubhanAllah!"; women softly tap one hand against the back of the other.', explanation: 'Preserves calm dignity inside the prayer hall.' },
      { question: 'Give two civic manners every student must observe entering a school mosque for Jama’ah.', answer: 'Switch phone completely to silent/off, walk calmly without running, and fill empty spaces in front rows before starting new back lines.', explanation: 'Shows courtesy toward worshipping peers.' },
    ],
  },
  {
    id: 'ng-irs-t2-s3',
    levelId: 'sss',
    subjectId: 'ng-irs',
    term: 'Second Term',
    order: 11,
    title: 'Jumu’ah, Eid & Janazah Prayers',
    summary:
      'Friday Jumu’ah congregation (Surah 62:9, Ghusl, Two Khutbahs + 2 Rak’ahs), Eid-ul-Fitr & Eid-ul-Adha rituals (extra Takbirs, no Adhan, Eid charity/Udhiyah), and Funeral Janazah (4 Takbirs, NO Ruku’/Sujud).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Beyond the five daily prayers, three great communal gatherings punctuate every Muslim’s life: the weekly Friday Jumu’ah renewing community conscience, joyful twice-yearly Eid festivals celebrating fasting and sacrifice, and solemn Janazah funeral prayers bidding beloved neighbours farewell! Knowing exact differences—like why Janazah has ZERO bowing or prostration—prevents awkward mistakes cleanly!',
    definitions: [
      { term: 'Salat al-Jumu’ah (Friday Prayer)', meaning: 'Weekly obligatory midday congregation (Fard ’Ayn on adult free healthy resident Muslim males) comprising TWO seated/standing Khutbah sermons plus 2 loud Rak’ahs.' },
      { term: 'Khutbah (Friday & Eid Sermon)', meaning: 'Official Arabic/translated community address advising piety, ethics, and civic issues; Friday Khutbah comes BEFORE the 2 Rak’ahs (unlike Eid where Khutbah comes AFTER!).' },
      { term: 'Eid-ul-Fitr & Eid-ul-Adha', meaning: 'Two blessed Sunnah festivals: Eid-ul-Fitr marks completion of Ramadan (with Zakatul-Fitr food charity); Eid-ul-Adha honours Ibrahim’s sacrifice on 10th Dhul-Hijjah.' },
      { term: 'Salat al-Janazah (Funeral Prayer)', meaning: 'Communal obligation (Fard Kifayah) praying standing in 4 Takbirs for deceased Muslims—containing ZERO Ruku’ bowing and ZERO Sujud prostration!' },
      { term: 'Fard ’Ayn vs Fard Kifayah', meaning: 'Fard ’Ayn binds every eligible individual personally (like Jumu’ah for resident men); Fard Kifayah obliges the community collectively—if sufficient Muslims perform Janazah, others are absolved.' },
    ],
    formulas: [
      { label: 'Critical Sequence Trap: Jumu’ah vs Eid', expression: 'JUMU’AH: Two Khutbah Sermons FIRST  -->  Then 2 Loud Rak’ahs!\nEID:     2 Loud Rak’ahs (With Extra Takbirs) FIRST  -->  Then Khutbah Sermon!', notes: 'Wait: Missing Jumu’ah Khutbah silently listening means losing major Friday merit—never talk or touch pebbles while Imam preaches!' },
      { label: '4 Takbirs of Janazah Standing Prayer', expression: '1st Takbir -> Al-Fatihah  |  2nd -> Salawat (Ibrahimiyyah)  |  3rd -> Sincere Dua for Deceased  |  4th -> General Dua + Salam!', notes: 'Remember: NO Adhan, NO Iqamah, NO Ruku’ bowing, and NO ground Sujud inside Salat al-Janazah!' },
    ],
    sections: [
      {
        heading: 'Salat al-Jumu’ah: Weekly Assembly of Faith and Community',
        paragraphs: [
          'Surah Al-Jumu’ah (62:9) commands unmistakably: once the Friday Adhan sounds, suspend shops and trading promptly and hasten to remember Allah! Sunnah recommends taking a fresh morning bath (Ghusl), wearing spotless Friday attire, applying light perfume, reading Surah Al-Kahf, arriving early, and listening silently while the Khatib delivers two short sermons separated by a brief pause.',
          'Note carefully: if a latecomer joins inside Rak’ah 2 Ruku’ of Jumu’ah, he caught Jumu’ah cleanly (completing 1 missed Rak’ah after Salam); if joining AFTER Rak’ah 2 Ruku’, he finishes 4 Rak’ahs of Zuhr instead!',
        ],
      },
      {
        heading: 'Two Festive Eids and Solemn Janazah Compassion',
        paragraphs: [
          'Both Eid-ul-Fitr (1st Shawwal) and Eid-ul-Adha (10th Dhul-Hijjah) pray 2 loud Rak’ahs without Adhan or Iqamah featuring extra Takbirs (7 in Rak’ah 1 + 5 in Rak’ah 2 in majority Sunnah) BEFORE the Khutbah! On Eid-ul-Fitr, eat sweet dates BEFORE walking to the Eid ground and pay Zakatul-Fitr beforehand; on Eid-ul-Adha, fast nothing until tasting Qurbani sacrifice meat afterward, and go/return along two different cheerful routes!',
          'In contrast, Janazah gathers standing mourners into odd-numbered rows (3+) in Wudu facing Qiblah behind the Imam—offering four standing Takbirs praying sincerely for mercy upon the deceased before calm speedy burial.',
        ],
      },
    ],
    typesList: [
      { name: 'Jumu’ah (Every Friday)', description: 'Mandatory for adult free healthy resident males (exempted for travellers, sick, women—though women may attend respectfully).', example: 'Replaces Zuhr cleanly with 2 Khutbahs + 2 Rak’ahs.' },
      { name: 'Eid-ul-Fitr & Eid-ul-Adha', description: 'Joyful 2-Rak’ah morning celebration prayers (Sunnah Mu’akkadah) with extra Takbirs & post-prayer Khutbah.', example: 'Share food & sacrifice generously with poor neighbours.' },
      { name: 'Salat al-Janazah', description: 'Fard Kifayah standing funeral prayer of 4 Takbirs praying mercy for deceased believers.', example: 'Followed smoothly by accompanying burial & consoling family.' },
    ],
    characteristics: [
      'Jumu’ah replaces Zuhr ONLY on Friday (missing Jumu’ah unlawfully cannot be made up as 2 Rak’ahs—must pray 4 Zuhr!).',
      'Jumu’ah Khutbah precedes prayer; Eid Khutbah follows prayer.',
      'Eid and Janazah have NO Adhan and NO Iqamah.',
      'Janazah features 4 Takbirs standing upright continuously with zero Ruku’ or Sujud.',
    ],
    advantages: [
      'Friday Jumu’ah educates entire towns peacefully weekly on honest trading, family duties, and public hygiene.',
      'Eid charity (Zakatul-Fitr & Qurbani meat) ensures poor households feast happily alongside rich neighbours.',
      'Janazah reminds hurried mortals gently of life’s brevity while embracing grieving widows and orphans.',
    ],
    disadvantages: [
      'Chatting, checking phones, or stepping crudely over seated necks during Friday Khutbah ruins Jumu’ah etiquette.',
      'Extravagant Eid debt or un-Islamic lavish funeral parties contradicting simple Sunnah burden poor families needlessly.',
      'Blocking busy main federal expressways during mosque spillover causes anger when proper courtyard planning solves it.',
    ],
    table: {
      title: 'Jumu’ah, Eid, and Janazah Side-by-Side Comparison',
      headers: ['Feature', 'Jumu’ah (Friday)', 'Eid-ul-Fitr / Adha', 'Salat al-Janazah (Funeral)'],
      rows: [
        ['Legal Status', 'Fard ’Ayn (resident men)', 'Strongly Confirmed Sunnah (Mu’akkadah)', 'Fard Kifayah (communal duty)'],
        ['Adhan / Iqamah', 'Yes (Public Adhan + Iqamah)', 'NO Adhan, NO Iqamah', 'NO Adhan, NO Iqamah'],
        ['Structure', '2 Khutbahs -> 2 Loud Rak’ahs', '2 Loud Rak’ahs (Extra Takbirs) -> Khutbah', '4 Standing Takbirs (ZERO Ruku’/Sujud)'],
        ['Special Etiquette', 'Ghusl, tidy clothes, Surah Al-Kahf, silence in Khutbah', 'Dates before Fitr; Sacrifice after Adha', 'Stand in 3+ odd rows; quick respectful burial'],
      ],
    },
    diagram: {
      title: 'Order Contrast: Jumu’ah vs Eid vs Janazah',
      ascii: `JUMU'AH:  [2 Sermons (Khutbah)] ---> [2 Rak'ahs Salat]\nEID:      [2 Rak'ahs + Extra Takbirs] ---> [Eid Khutbah] ---> [Feast & Charity!]\nJANAZAH:  [Takbir 1: Fatihah] -> [Takbir 2: Salawat] -> [Takbir 3: Dead Dua] -> [Takbir 4: Salam]`,
      description: 'Knowing sermon placement and Janazah’s 4 standing Takbirs eliminates practical mosque confusion permanently.',
    },
    workedExamples: [
      {
        problem: 'Compare TWO exact differences between Eid-ul-Fitr (1st Shawwal) and Eid-ul-Adha (10th Dhul-Hijjah) practical Sunnah routines.',
        steps: [
          '1. Breakfast Before Prayer: On Eid-ul-Fitr, Sunnah eats an odd number of dates BEFORE walking to the Eid prayer ground (signalling fasting has ended!); on Eid-ul-Adha, believers delay eating politely till returning home to taste their Qurbani sacrifice meat.',
          '2. Specific Eid Charity: Eid-ul-Fitr requires Zakatul-Fitr grain/staple food distributed BEFORE Eid prayer; Eid-ul-Adha sacrifices healthy livestock (ram/goat/cow) sharing meat 1/3 family, 1/3 friends, 1/3 poor!',
        ],
        answer: 'Eid-ul-Fitr eats dates before prayer & pays Zakatul-Fitr staple charity; Eid-ul-Adha eats after prayer & performs animal Udhiyah/Qurbani sharing 1/3 with poor.',
      },
      {
        problem: 'During Salat al-Janazah, a teenager visiting for the first time drops down to his knees into Ruku’ after the first Takbir! Explain politely afterward why Janazah omits Ruku’ and Sujud.',
        steps: [
          'Step 1: Unlike regular daily Salat, Janazah is purely a standing funeral supplication (Dua) honouring the departed believer lying wrapped directly ahead of the Imam.',
          'Step 2: Authentic prophetic Sunnah performs strictly FOUR standing Takbirs: Al-Fatihah -> Salawat on Muhammad (SAW) -> heartfelt forgiveness Dua for deceased -> final brief Dua + Salam.',
        ],
        answer: 'Janazah is purely a 4-Takbir standing supplication for the deceased with zero Ruku’ or Sujud—avoiding any appearance of bowing toward a corpse!',
      },
    ],
    keyPoints: [
      'Jumu’ah (Friday) is obligatory on resident adult healthy men—featuring two Khutbah sermons BEFORE 2 loud Rak’ahs.',
      'Listening quietly without chatting or phone scrolling during Friday Khutbah is mandatory etiquette.',
      'Eid prayers (Fitr & Adha) carry NO Adhan/Iqamah and pray 2 Rak’ahs (extra Takbirs) BEFORE the sermon.',
      'Zakatul-Fitr precedes Eid-ul-Fitr prayer; Qurbani sacrifice follows Eid-ul-Adha prayer.',
      'Janazah is Fard Kifayah standing prayer containing 4 Takbirs (Fatihah, Salawat, Deceased Dua, Salam) with ZERO Ruku’ or Sujud.',
    ],
    topicSummary:
      'Mastering Friday Jumu’ah, festive Eid-ul-Fitr/Adha rules, and compassionate 4-Takbir Janazah prayers equips Muslims to lead and participate in every community milestone gracefully.',
    practiceQuestions: [
      { question: 'Distinguish Fard ’Ayn from Fard Kifayah using Jumu’ah and Janazah as clear examples.', answer: 'Fard ’Ayn obliges every eligible individual personally (Jumu’ah on adult healthy resident males); Fard Kifayah obliges the community collectively so participation by some fulfills duty for all (Janazah funeral prayer).', explanation: 'If NO community member performs Janazah, all share sin.' },
      { question: 'State the order of Khutbah vs Prayer in Jumu’ah compared with Eid prayers.', answer: 'Jumu’ah places two Khutbahs BEFORE the 2 Rak’ahs; Eid prayers place the 2 Rak’ahs BEFORE the Khutbah.', explanation: 'Also Jumu’ah has Adhan/Iqamah whereas Eid has neither.' },
      { question: 'Outline what is recited silently after each of the four Takbirs in Salat al-Janazah.', answer: '1st: Surah Al-Fatihah; 2nd: Salawat Ibrahimiyyah (blessings on Prophet); 3rd: Sincere Dua asking forgiveness/mercy for the deceased; 4th: Brief Dua + final Salam.', explanation: 'All performed standing upright cleanly.' },
      { question: 'State four Sunnah preparations recommended for attending Friday Jumu’ah peacefully.', answer: 'Taking morning Ghusl bath, wearing clean neat attire/perfume, reading Surah Al-Kahf, arriving early on foot, and staying silent during the Khutbah.', explanation: 'Earns multiplied rewards per step.' },
      { question: 'How does Qurbani meat on Eid-ul-Adha normally divide cleanly according to Sunnah guidance?', answer: 'Traditionally shared thoughtfully into thirds: 1/3 for one’s household, 1/3 gifted to neighbours/relatives, and 1/3 donated to needy families.', explanation: 'Spreads celebration dignity across social classes.' },
      { question: 'Who is excused cleanly from mandatory Friday Jumu’ah attendance (praying 4 Zuhr at home instead)?', answer: 'Women, young children, sick patients, caregivers of frail sick people, and long-distance travellers (Musafir).', explanation: 'Islam grants gracious exemptions during hardship or travel.' },
    ],
  },
  {
    id: 'ng-irs-t2-s4',
    levelId: 'sss',
    subjectId: 'ng-irs',
    term: 'Second Term',
    order: 12,
    title: 'Zakat vs Sadaqah (Charity)',
    summary:
      'Third Pillar of Islam: Compulsory Zakat (Nisab threshold, 2.5% cash/gold Hawl rate, 8 Quranic recipients in 9:60, Zakatul-Fitr) vs Voluntary Sadaqah (smile, tree, Waqf Sadaqah Jariyah).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Does Islam celebrate hoarding idle cash in sealed bank vaults while orphaned neighbours sleep hungry?! Never! The Third Pillar of Islam—ZAKAT ("Purification & Growth")—makes sharing 2.5% of surplus annual savings an enforceable sacred RIGHT belonging to the poor, complemented warmly by open voluntary SADAQAH ranging from digging a rural village borehole to sharing a friendly encouraging smile!',
    definitions: [
      { term: 'Zakat (Obligatory Alms)', meaning: 'Compulsory third Pillar of Islam requiring wealthy Muslims holding surplus wealth at/above Nisab for one full lunar year (Hawl) to pay a fixed share (2.5% on cash/trade goods) to eight Quranic categories.' },
      { term: 'Nisab & Hawl', meaning: 'Nisab is the minimum exemption threshold (~85g of gold or ~595g of silver value); Hawl is one full Islamic lunar year of continuous ownership above Nisab.' },
      { term: 'Asnaf (8 Recipients — Qur’an 9:60)', meaning: 'Eight exclusive Quranic classes: Poor (Fuqara), Needy (Masakin), Zakat collectors, New/reconciled hearts, Freeing captives, Burdened debtors, In Allah’s cause, and Stranded travellers.' },
      { term: 'Sadaqah & Sadaqah Jariyah', meaning: 'Voluntary charity of any size at any time; Sadaqah Jariyah is ongoing permanent endowment (well, mosque, hospital, useful scholarship book) earning reward even after death!' },
      { term: 'Zakatul-Fitr', meaning: 'Special per-head Eid-ul-Fitr charity (~1 Sa’ / ~2.5–3 kg of staple grain like rice/millet/beans) paid before Eid prayer so every poor home rejoices cleanly.' },
    ],
    formulas: [
      { label: 'Annual Zakat on Cash, Gold & Trade Stock', expression: 'Zakat Due  =  2.5% (i.e., Total Net Zakatable Assets ÷ 40)   [IFF Assets >= Nisab for 1 Full Lunar Year]', notes: 'Wait: Agricultural harvest Zakat pays AT HARVEST without waiting 1 year—10% if rain-fed natural watering, 5% if expensively irrigated!' },
      { label: 'Wealth Purification Rule', expression: 'Compulsory Zakat (Fixed 2.5% / Specific 8 Groups)  ≠  Voluntary Sadaqah (Any Amount / Any Time / Anyone in Need)', notes: 'Personal living house, work car, school laptop, and food eaten are EXEMPT from Zakat!' },
    ],
    sections: [
      {
        heading: 'Rules of Zakat: Nisab, Hawl, Exempt Assets, and Eight Recipients',
        paragraphs: [
          'Linguistically "Zakat" means BOTH cleansing (purifying greedy hearts and remaining wealth!) AND blessed growth. Not everyone pays Zakat—poor debtors receive it! An owner must hold net savings, gold/silver, or business inventory worth at least Nisab (85 g gold / 595 g silver equivalent) peacefully for one full lunar year (Hawl) AFTER subtracting urgent personal debts and living basics.',
          'Surah At-Tawbah (9:60) restricts Zakat strictly to EIGHT worthy groups: (1) Fuqara (destitute), (2) Masakin (working poor struggling to meet basics), (3) Zakat administrators, (4) Mu’allafah Qulubuhum (winning new converts/peaceful goodwill), (5) Freeing captives/enslaved, (6) Stranded insolvent debtors, (7) Fi Sabilillah (protecting public Islamic cause), and (8) Ibn Sabil (stranded travellers—even if wealthy back home!).',
        ],
      },
      {
        heading: 'Sadaqah, Sadaqah Jariyah, and Civic Poverty Reduction',
        paragraphs: [
          'Unlike strict Zakat rules, voluntary SADAQAH welcomes a teenager sharing half a sandwich, planting a fruit tree, guiding a blind elder across busy traffic, or tutoring weak classmates—Hadith calls even a cheerful honest smile Sadaqah!',
          'Highest among voluntary gifts is Sadaqah Jariyah (enduring charity/Waqf): drilling a solar community borehole, stocking a free school library, or founding an orphanage clinic whose ongoing blessings keep rising long after the founder’s funeral.',
        ],
      },
    ],
    typesList: [
      { name: 'Wealth & Trade Zakat (2.5%)', description: 'Cash bank savings, gold/silver bullion, commercial shop inventory held >= 1 lunar year above Nisab.', example: '₦4,000,000 net above Nisab -> ₦100,000 Zakat.' },
      { name: 'Agricultural Harvest Zakat (Ushr)', description: '10% (1/10) on rain-fed crops; 5% (1/20) on expensively irrigated/pumped farms—paid AT harvest!', example: 'Accounts fairly for farmer irrigation pump fuel cost!' },
      { name: 'Sadaqah Jariyah (Ongoing Charity)', description: 'Permanent community boreholes, school endowments, trees, beneficial textbooks.', example: 'Builds sustainable Nigerian social infrastructure.' },
    ],
    characteristics: [
      'Personal residence, daily clothes, work tools, and personal phone/car used for transport are Zakat-exempt.',
      'Cannot pay compulsory Zakat directly to your own parents, grandparents, children, or spouse (you owe them direct maintenance anyway!).',
      'Zakat cannot build commercial luxury towers—Qur’an 9:60 prioritizes human poverty relief first.',
      'Silent discreet giving protects poor recipients’ dignity.',
    ],
    advantages: [
      'Circulates idle hoarded capital into poor consumers’ hands, stimulating healthy local market sales!',
      'Dramatically narrows wealth inequality and cushions widows, orphans, and stranded travellers.',
      'Cleanses rich donors of selfishness while extinguishing envy inside struggling neighbourhoods.',
    ],
    disadvantages: [
      'Random coin-tossing to street beggars instead of organized vocational Zakat empowerment traps youth in dependency.',
      'Paying Zakat secretly or pridefully boasting ("Look what I gave!") erodes community trust or spiritual sincerity.',
      'Ignoring silver/gold Nisab inflation updates causes wealthy earners to underpay.',
    ],
    table: {
      title: 'Zakat vs Sadaqah Side-by-Side Comparison',
      headers: ['Feature', 'Zakat (Obligatory)', 'Sadaqah (Voluntary)'],
      rows: [
        ['Ruling Status', 'Obligatory Pillar of Islam (Fard)', 'Voluntary recommended charity (Mustahabb)'],
        ['Minimum Threshold', 'Must reach Nisab & 1 lunar year Hawl (except crops)', 'No minimum—even a kind smile or half a date!'],
        ['Exact Rate', 'Fixed (2.5% cash/trade; 5% or 10% crops)', 'Any generous amount chosen freely by giver'],
        ['Eligible Recipients', 'Strictly 8 Quranic classes (Surah 9:60)', 'Open broadly to poor, family, neighbours, non-Muslims, animals'],
      ],
    },
    diagram: {
      title: 'Economic Circulation Through Zakat',
      ascii: `[Surplus Savers (>= Nisab for 1 Year)] --2.5% Zakat--> [8 Asnaf Poor / Debtors / Travellers]\n                  ^                                                 |\n     (Market Demand & Peace!) <---Spends on Food, School, Trade-----+`,
      description: 'Zakat shifts stagnant hoarded cash directly into urgent consumer spending—healing poverty and boosting honest shopkeepers simultaneously.',
    },
    workedExamples: [
      {
        problem: 'Hajiya Mariam owns a personal living house worth ₦25 million, a family car worth ₦4 million, AND holds ₦3,600,000 net surplus cash/trade goods above all debts for one full lunar year (suppose Nisab threshold is ₦1,500,000). Calculate her annual Zakat due.',
        steps: [
          'Step 1 (Exclude Exempt Personal Items): Personal residence house (₦25M) and personal transport car (₦4M) are EXEMPT from Zakat.',
          'Step 2 (Verify Nisab & Hawl): Surplus cash/stock = ₦3,600,000 >= ₦1,500,000 Nisab held for 1 lunar year -> Zakat applies!',
          'Step 3 (Compute 2.5% = ÷ 40): ₦3,600,000 × 0.025 = ₦90,000.',
        ],
        answer: '₦90,000 Zakat due (personal house and daily car remain exempt).',
      },
      {
        problem: 'Farmer Musa harvests 40 bags of maize on his purely rain-fed farm AND Farmer Isa harvests 40 bags using costly diesel irrigation pumps. Calculate how many bags of Ushr Zakat each owes immediately at harvest.',
        steps: [
          'Step 1 (Rain-Fed Rate = 10%): Musa paid zero irrigation pumping cost -> 10% of 40 bags = 4 bags.',
          'Step 2 (Irrigated Rate = 5%): Isa spent heavy cash pumping water -> compassionate half rate 5% of 40 bags = 2 bags!',
        ],
        answer: 'Rain-fed Musa owes 4 bags (10%); Irrigated Isa owes 2 bags (5%).',
      },
    ],
    keyPoints: [
      'Zakat is the 3rd Pillar of Islam—compulsory 2.5% annual alms on surplus wealth >= Nisab held for 1 lunar year (Hawl).',
      'Personal home, daily car, clothes, and tools are exempt; agricultural harvest Zakat pays 10% (rain) or 5% (irrigated) at harvest.',
      'Surah At-Tawbah (9:60) restricts Zakat strictly to eight recipient classes (Fuqara, Masakin, Collectors, Reconciled hearts, Captives, Debtors, Allah’s cause, Stranded travellers).',
      'Sadaqah is voluntary at any time in any good form—including Sadaqah Jariyah permanent wells, schools, or clinics.',
      'Zakatul-Fitr (~2.5–3 kg staple grain per person) precedes Eid-ul-Fitr prayer so impoverished households celebrate too.',
    ],
    topicSummary:
      'Compulsory Zakat (2.5% above Nisab) and heartfelt voluntary Sadaqah cleanse hearts of greed, fight entrenched poverty systematically, and empower lasting community endowments.',
    practiceQuestions: [
      { question: 'Define Nisab and Hawl in Islamic Zakat law.', answer: 'Nisab is the minimum wealth threshold (~85g gold or ~595g silver value) triggering Zakat liability; Hawl is one complete lunar year of owning that surplus.', explanation: 'Protects struggling low-income savers from taxation.' },
      { question: 'List all eight legitimate categories of Zakat recipients named in Qur’an 9:60.', answer: 'The destitute (Fuqara), working poor (Masakin), Zakat administrators, those whose hearts need reconciliation, freeing captives, burdened debtors, in Allah’s cause, and stranded travellers.', explanation: 'Cannot be spent on personal family luxuries or parents/children.' },
      { question: 'Distinguish Zakat from Sadaqah in four clean points.', answer: 'Zakat is obligatory (Fard), requires Nisab/Hawl, carries fixed rates (2.5%), and goes only to 8 Quranic categories; Sadaqah is voluntary, needs no minimum, takes any form (even a smile), and helps anyone.', explanation: 'Both foster compassion and financial circulation.' },
      { question: 'Calculate Zakat due on ₦2,800,000 net surplus savings held for 14 lunar months (assume Nisab = ₦1,200,000).', answer: '2.5% of ₦2,800,000 = ₦2,800,000 ÷ 40 = ₦70,000.', explanation: 'Notice ÷ 40 gives exact 2.5% swiftly!' },
      { question: 'Give three impactful examples of "Sadaqah Jariyah" (ongoing continuous charity) suited to Nigerian schools/towns.', answer: 'Drilling a clean community borehole, donating lasting school science/library textbooks, or funding a free solar-powered clinic ward.', explanation: 'Continues benefiting people and earning reward after death.' },
      { question: 'State why personal residences and daily work cars are excluded from Zakat assessment.', answer: 'Zakat taxes idle surplus/productive wealth rather than basic shelter and personal livelihood necessities.', explanation: 'Ensures fairness to ordinary working families.' },
    ],
  },
  {
    id: 'ng-irs-t2-s5',
    levelId: 'sss',
    subjectId: 'ng-irs',
    term: 'Second Term',
    order: 13,
    title: 'Rules & Exemptions for Fasting (Sawm)',
    summary:
      'Fourth Pillar of Islam (Qur’an 2:183): Fajr-to-Maghrib Sawm rules, Suhoor & Iftar manners, invalidators (eating/drinking intentionally, marital intimacy, Hayd/Nifas), medical/travel exemptions (Qada vs Fidyah), and moral self-restraint.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Could starving an empty stomach from dawn to dusk while shouting insults, cheating weights in the market, and sleeping all afternoon count as true Ramadan fasting?! Prophet Muhammad (SAW) warned starkly: "Whoever gives NOT up false speech and dishonest deeds, Allah has NO need of his leaving food and drink!" Fasting (Sawm) trains total physical, verbal, and compassionate mastery.',
    definitions: [
      { term: 'Sawm (Ramadan Fasting)', meaning: 'Fourth Pillar of Islam—abstaining sincerely from food, drink, marital intimacy, and sinful speech from true dawn (Fajr) till sunset (Maghrib) during the 9th lunar month.' },
      { term: 'Suhoor & Iftar', meaning: 'Suhoor is the blessed pre-dawn meal eaten before Fajr adhan; Iftar is breaking the fast promptly at sunset (starting with dates and water per Sunnah).' },
      { term: 'Niyyah (Fasting Intention)', meaning: 'Firm heart-resolve formed before Fajr each night/Ramadan intending the fast purely for Allah’s sake.' },
      { term: 'Qada (Makeup Fast)', meaning: 'Making up missed Ramadan fasts day-for-day later in the year by travellers, temporarily sick patients, or menstruating women.' },
      { term: 'Fidyah vs Kaffarah', meaning: 'Fidyah feeds one needy person per missed day for chronically frail/elderly permanently unable to fast; Kaffarah is heavy penance (fasting 60 consecutive days or feeding 60 poor) for deliberately breaking a valid fast via marital intimacy.' },
    ],
    formulas: [
      { label: 'Core Objective of Fasting (Qur’an 2:183)', expression: 'O Believers, Fasting Is Prescribed for You  ==>  "La’allakum Tattaqun" (That You May Attain Taqwa / Self-Control!)', notes: 'Taqwa = mindful moral shield governing hunger, anger, eyes, and tongue alike!' },
      { label: 'Ramadan Exemption Decision Rule', expression: 'Temporary Barrier (Travel / Short Illness / Hayd) -> QADA Makeup Later!\nPermanent Barrier (Chronic Disease / Frail Old Age) -> FIDYAH Feed Poor!', notes: 'Wait: Forgetting accidentally and sipping a cup of water mid-afternoon does NOT break your fast—spit/stop immediately on remembering and continue cleanly!' },
    ],
    sections: [
      {
        heading: 'Pillars, Invalidators, and Everyday Permissible Acts in Sawm',
        paragraphs: [
          'Two essential pillars establish valid Ramadan Sawm: sincere Niyyah (before Fajr) and abstaining cleanly from true Fajr dawn till sunset Maghrib from deliberate eating, drinking, smoking, or intimate relations. Sunnah adds blessed Suhoor (delayed near Fajr) and prompt unhurried Iftar right at Maghrib with dates and water!',
          'Know clearly what breaks vs spares fasting: deliberate eating/drinking/vomiting or start of menstruation (Hayd) breaks the fast immediately. Conversely, accidental forgetful biting/sipping (stopping once remembered!), brushing gently with Miswak/careful toothpaste without swallowing, rinsing mouth lightly without deep gargling, sweating, swallowing natural saliva, and receiving non-nutritious medical injections do NOT invalidate Sawm!',
        ],
      },
      {
        heading: 'Merciful Qur’anic Exemptions and Social Compassion of Ramadan',
        paragraphs: [
          'Surah Al-Baqarah (2:184–185) explicitly declares: "Allah intends ease for you, NOT hardship!" Sick patients harmed/delayed by fasting, long-distance travellers, pregnant or breastfeeding mothers fearing harm to mother/baby, and menstruating/post-natal women rest cleanly and replace days calmly later (Qada).',
          'Frail seniors or incurable diabetic/ulcer patients forbidden fasting by doctors pay Fidyah (one wholesome meal per day to a needy neighbour). Socially, fasting lets affluent citizens taste real afternoon hunger—sparking generous Iftar sharing, zero gossip, and cheerful peace!',
        ],
      },
    ],
    typesList: [
      { name: 'Obligatory Ramadan Fast', description: 'Entire 9th lunar month (~29–30 days) for sane, healthy adult/pubescent Muslims.', example: 'Sighting crescent moon or completing 30 days of Sha’ban.' },
      { name: 'Voluntary Sunnah Fasts', description: 'Six days of Shawwal, Day of Arafah (9th Dhul-Hijjah), Ashura (10th Muharram), Mondays & Thursdays.', example: 'Fasting Arafah expiates two years’ minor sins!' },
      { name: 'Forbidden Fasting Days', description: 'Strictly Haram to fast on BOTH Eid days (1st Shawwal & 10th Dhul-Hijjah) plus Tashriq days (11–13 Dhul-Hijjah).', example: 'Honours joyful feast days gifted by Allah.' },
    ],
    characteristics: [
      'Window spans from True Dawn (Fajr) to complete Sunset (Maghrib)—NOT midnight!',
      'Accidental forgetful eating/drinking does NOT break Sawm once stopped immediately on realization.',
      'Menstruating/post-natal women are strictly EXEMPT (do not fast while bleeding, repay clean days via Qada later).',
      'Guarding tongue from backbiting, cheating, and cursing is essential to protect fasting reward.',
    ],
    advantages: [
      'Cultivates iron self-discipline ("if I refuse halal water for Allah, refusing haram bribes is easy!").',
      'Fosters warm solidarity between wealthy households and hungry poor families during communal Iftars.',
      'Rest period improves metabolic insulin sensitivity and breaks compulsive snacking habits.',
    ],
    disadvantages: [
      'Ignoring Suhoor or guzzling fried oily overload at Iftar causes severe sluggishness and stomach cramps.',
      'Forcing severely ill kidney/insulin-dependent diabetics to fast against medical warnings violates Qur’anic ease!',
      'Napping angrily all day while neglecting Zuhr/Asr prayers or school duties defeats Ramadan’s purpose.',
    ],
    table: {
      title: 'Action Validity & Exemption Guide During Sawm',
      headers: ['Situation During Daytime', 'Fast Valid?', 'Required Action / Ruling'],
      rows: [
        ['Forgot totally and ate two bites of bread, stopped on remembering', 'YES (Still Valid)', 'Rinse mouth cleanly & finish fasting till Maghrib (Hadith!)'],
        ['Sick patient or long-distance traveller feels genuine hardship', 'Exempted', 'May break cleanly & make up missed days later (Qada)'],
        ['Frail 85-year-old grandmother permanently unable to fast', 'Exempted', 'Pay Fidyah (feed 1 needy person per Ramadan day)'],
        ['Deliberate daytime drinking or eating out of sheer laziness', 'NO (Broken)', 'Repent sincerely immediately & replace day (Qada); intimacy triggers 60-day Kaffarah'],
      ],
    },
    diagram: {
      title: 'Daily Cycle & Exemptions of Ramadan Fasting',
      ascii: `[Pre-Dawn SUHOOR + Niyyah] ---> [FAJR ADHAN (Abstain: Food, Drink, Bad Speech)] ---> [MAGHRIB IFTAR (Dates/Water)]\n                                           |\n            [Sick / Travel / Hayd] -> QADA Later   |   [Chronic Frailty] -> FIDYAH Meal Charity`,
      description: 'Daily restraint runs cleanly from Fajr till Maghrib while merciful Qur’anic rules protect sick, pregnant, elderly, and travelling believers.',
    },
    workedExamples: [
      {
        problem: 'At 2:00 PM during hot Ramadan classes, Bello absently grabs his friend’s water sachet, takes two swallows before his classmate yells "Hey, it’s Ramadan!"—and he spits immediately! Must Bello break the whole day or eat lunch?',
        steps: [
          'Step 1 (Authentic Hadith in Bukhari/Muslim): Prophet Muhammad (SAW) ruled explicitly: "Whoever forgets while fasting and eats or drinks, let him complete his fast—for it was Allah who fed and gave him drink!"',
          'Step 2 (Condition): Bello acted genuinely out of forgetfulness and halted the instant he remembered—so NO Qada penalty applies and his fast stays 100% valid!',
        ],
        answer: 'No—stop immediately upon remembering, rinse mouth gently without swallowing, and complete the fast validly till Maghrib.',
      },
      {
        problem: 'Contrast Qada and Fidyah cleanly for (a) a pregnant teacher fearing dizziness while fasting vs (b) a 78-year-old diabetic grandpa medically forbidden from fasting ever again.',
        steps: [
          '(a) Pregnancy/nursing difficulty is temporary -> Teacher stops safely during Ramadan and performs QADA (replacing missed days cleanly later once nursing/strong).',
          '(b) Elderly chronic incurable illness cannot safely fast later either -> Grandpa pays FIDYAH (feeding one poor person per day of Ramadan).',
        ],
        answer: '(a) Qada (replace days later); (b) Fidyah (feed one needy person daily permanently).',
      },
    ],
    keyPoints: [
      'Sawm (Fourth Pillar) runs daily from true Fajr dawn till Maghrib sunset aiming to cultivate Taqwa (2:183).',
      'Blessings sit in late pre-dawn Suhoor and prompt sunset Iftar with dates and water.',
      'Temporary excuses (illness, travel, menstruation/post-birth, risky pregnancy/nursing) allow breaking + Qada later.',
      'Chronic incurable frailty pays Fidyah (one needy person fed daily); accidental forgetful eating leaves fast valid.',
      'True fasting guards tongue, temper, honesty, and generosity—not stomach alone.',
    ],
    topicSummary:
      'Prescription of Ramadan Sawm combines physical dawn-to-dusk self-control, humane illness/travel exemptions (Qada & Fidyah), and heightened honesty and generosity.',
    practiceQuestions: [
      { question: 'Quote the primary spiritual objective of fasting stated in Qur’an 2:183 ("Ya ayyuhalladhina amanu...").', answer: '"That you may attain Taqwa" (God-conscious self-restraint and righteousness).', explanation: 'Extends beyond skipping lunch to curbing lies and anger.' },
      { question: 'Differentiate Qada, Fidyah, and Kaffarah clearly with one example each.', answer: 'Qada = replacing missed days later (traveller/sick/Hayd); Fidyah = feeding 1 poor person daily when permanently unable to fast (chronic elderly); Kaffarah = 60 consecutive days’ fast/feeding 60 poor for deliberate daytime marital intimacy.', explanation: 'Matches each remedy precisely to cause.' },
      { question: 'List four groups explicitly exempted from fasting during Ramadan days.', answer: 'Temporarily ill patients, long-distance travellers, menstruating/post-natal women, and frail elders or risky pregnant/nursing mothers.', explanation: 'Qur’an emphasizes ease over physical harm.' },
      { question: 'What is the ruling if someone forgets they are fasting and accidentally eats three biscuits at school?', answer: 'Stop immediately upon remembering, spit/rinse remaining crumbs, and continue fasting till Maghrib—their fast remains completely valid per Sahih Hadith.', explanation: 'Intentional deliberate breaking differs completely from honest forgetfulness.' },
      { question: 'State three recommended Sunnah habits around Suhoor and Iftar.', answer: 'Eat Suhoor close before Fajr without skipping it, break fast promptly right at Maghrib sunset, and begin Iftar with dates and clean water.', explanation: 'Sustains afternoon energy safely.' },
      { question: 'Explain two ways Ramadan fasting builds social unity across rich and poor Nigerian neighbourhoods.', answer: 'Wealthy believers feel real hunger empathy inspiring generous Iftar packs/Zakatul-Fitr, and evening congregation prayers unite neighbours warmly.', explanation: 'Ramadan doubles communal charity nationwide.' },
    ],
  },
  {
    id: 'ng-irs-t2-s6',
    levelId: 'sss',
    subjectId: 'ng-irs',
    term: 'Second Term',
    order: 14,
    title: 'Laylatul Qadr & Spiritual Discipline',
    summary:
      'Surah Al-Qadr (97): Night of Decree worth 1,000+ months (~83+ years!), seeking it inside the Last Ten odd nights of Ramadan, I’tikaf mosque retreat, Qiyam/Tarawih, and post-Ramadan consistency.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Imagine doing ONE night of sincere prayer, Qur’an reflection, charity, and quiet forgiveness—and having Allah record it worth MORE than eighty-three years of continuous worship! Inside the final ten quiet nights of Ramadan hides Laylatul Qadr ("The Night of Power and Decree"), celebrating the blessed first descent of the Holy Qur’an with angels descending till dawn.',
    definitions: [
      { term: 'Laylatul Qadr (Night of Power / Decree)', meaning: 'Supreme blessed night hidden within the last ten odd nights of Ramadan—celebrated in Surah 97 as "better than a thousand months" (~83 years 4 months!).' },
      { term: 'Surah Al-Qadr (Chapter 97)', meaning: 'Five-verse Surah detailing how the Qur’an descended on Laylatul Qadr while Angel Jibril ("Ar-Ruh") and countless angels descend with peace until Fajr.' },
      { term: 'I’tikaf (Spiritual Mosque Retreat)', meaning: 'Sunnah devotion devoting the last ten days of Ramadan peacefully inside a congregational mosque strictly for prayer, Qur’an, and quiet reflection.' },
      { term: 'Qiyamul-Layl & Tarawih / Tahajjud', meaning: 'Night standing prayers during Ramadan (Tarawih after Isha and late quiet Tahajjud) seeking heartfelt closeness to Allah.' },
      { term: 'A’ishah’s Golden Qadr Dua', meaning: 'Specific prophetic prayer taught to Lady A’ishah (RA): "Allahumma innaka ’Afuwwun tuhibbul-’afwa fa’fu ’anni" ("O Allah, You are Pardoning and love pardon, so pardon me!").' },
    ],
    formulas: [
      { label: 'Value Equation of Laylatul Qadr (Surah 97:3)', expression: '1 Sincere Night of Laylatul Qadr  >  1,000 Months (≈ 83 Years 4 Months) of Worship!', notes: 'Why hid Allah the EXACT date? So earnest Muslims strive spiritually across ALL five odd nights (21st, 23rd, 25th, 27th, 29th) rather than one lazy night!' },
      { label: 'Five Odd Search Nights', expression: '21st Night  |  23rd Night  |  25th Night  |  27th Night  |  29th Night  (Especially 27th Tradition)', notes: 'Wait: An Islamic night BEGINS at Maghrib sunset BEFORE the morning—so the 21st night starts after sunset of Day 20!' },
    ],
    sections: [
      {
        heading: 'Message and Signs of Surah Al-Qadr (Chapter 97)',
        paragraphs: [
          'Surah Al-Qadr proclaims: (1) We sent down the Qur’an on the Night of Decree; (2) What will explain to you what the Night of Decree is? (3) The Night of Decree is better than a thousand months! (4) Therein descend the Angels and the Spirit (Jibril) by their Lord’s permission with every decree; (5) Peace ("Salam") it is until the emergence of dawn!',
          'Why is it called "Al-Qadr"? Both for immense "Honour/Grandeur" AND because angels write out the upcoming year’s decreed provisions and affairs smoothly by Allah’s command. Calm serene weather, peaceful clear sunrise without scorching rays, and softened hearts often mark that night.',
        ],
      },
      {
        heading: 'I’tikaf Discipline, A’ishah’s Dua, and Carrying Ramadan Beyond Eid',
        paragraphs: [
          'During Ramadan’s final ten nights, Prophet Muhammad (SAW) "tightened his waist-belt, stayed awake nights, and gently awakened his family"—often observing I’tikaf inside the mosque away from business noise and unnecessary chatter.',
          'Crucially, spiritual discipline does NOT expire on Eid morning like cheap festival fireworks! Carrying honest punctuality, reduced screen distraction, fasting six days of Shawwal, and weekly Qur’an reading into Dhul-Hijjah and school term exams proves true Ramadan transformation.',
        ],
      },
    ],
    typesList: [
      { name: 'Acts Seeking Laylatul Qadr', description: 'Night Qiyam/Tahajjud, unhurried Qur’an reading, quiet charity (even ₦500 daily across last 10 nights!), and A’ishah’s Pardon Dua.', example: 'Automating charity across all 10 nights catches the Night guaranteed!' },
      { name: 'I’tikaf Mosque Rules', description: 'Stay calmly in mosque (leaving only for toilet/Wudu/urgent meals); keep clean silence away from gossip & business deals.', example: 'Digital detox away from endless social media feeds.' },
      { name: 'Post-Ramadan Steadfastness (Istiqamah)', description: 'Six Sunnah days of Shawwal + consistent 5 daily prayers + anti-cheating honesty.', example: 'Proves worship serves Allah, NOT just the month of Ramadan!' },
    ],
    characteristics: [
      'Occurs specifically inside the final ten (especially odd: 21, 23, 25, 27, 29) nights of Ramadan.',
      'Commemorates the majestic first revelation arrival of the Holy Qur’an.',
      'Worth more than 1,000 months (~83.3 years—an entire human lifetime!).',
      'Ends cleanly at true Fajr dawn ("Hatta matla’il-fajr").',
    ],
    advantages: [
      'Hiding the exact night encourages ten full nights of sincere prayer and reconciliation rather than one-night complacency.',
      'A’ishah’s Pardon Dua cleanses painful past regrets and rebuilds hopeful purpose.',
      'I’tikaf grants modern phone-addicted youths quiet mental clarity and digital rest.',
    ],
    disadvantages: [
      'Staying up ONLY chatting, feasting snacks, and scrolling phones on the 27th night loses the calm spiritual point.',
      'Dropping all five daily prayers immediately after Eid ("Ramadan-only Muslim") ruins spiritual continuity.',
      'Neglecting school homework completely without balancing morning/evening study hurts term grades needlessly.',
    ],
    table: {
      title: 'The Last Ten Nights Action Plan for Students',
      headers: ['Nightly Practice', 'How Students Can Balance With School', 'Spiritual Benefit'],
      rows: [
        ['15–30 min Quiet Tahajjud + Witr', 'Sleep early 9:30 PM; wake gently 30 min before Suhoor', 'Fresh alert mind + peak answered-prayer window'],
        ['Recite A’ishah’s Dua ×10–30', '"Allahumma innaka ’Afuwwun..." calmly in Sujud/sitting', 'Seeks complete Divine pardon ("Afw") erasing sins'],
        ['Small Daily Charity Each of 10 Nights', 'Set aside tiny coins/lunch share daily for poor classmates', 'One night hits > 83 years’ charity reward!'],
        ['Short Qur’an Reflection', 'Read 1–2 translated pages pondering meaning deeply', 'Honours the night Qur’an itself descended'],
      ],
    },
    diagram: {
      title: 'Odd Nights Window Inside Ramadan’s Final Ten Days',
      ascii: `Days 1–20 (Build Momentum) ---> [LAST 10 NIGHTS: 21st* | 22nd | 23rd* | 24th | 25th* | 26th | 27th* | 28th | 29th* | 30th]\n                                                   |\n                     (* = Prime Odd Search Nights for Laylatul Qadr: > 1,000 Months!)`,
      description: 'Devoting balanced prayer, Dua, and quiet charity across all last ten nights guarantees catching Laylatul Qadr effortlessly.',
    },
    workedExamples: [
      {
        problem: 'Explain TWO profound spiritual reasons why Allah deliberately concealed the EXACT calendar night of Laylatul Qadr instead of announcing "Always Night 27!".',
        steps: [
          '1. Sustained Effort Over Ten Nights: Had Night 27 been fixed publicly, lazy believers would ignore Nights 21–26 and 28–30 completely and only appear once like an annual festival!',
          '2. Rewarding Genuine Sincerity: Searching eagerly across all odd nights builds sustained humility, charity habits, and forgiveness between feuding friends.',
        ],
        answer: 'Concealing the exact night motivates sustained effort across all ten nights and nurtures genuine lasting habits rather than one-night complacency.',
      },
      {
        problem: 'Lady A’ishah (RA) asked the Prophet: "If I know which night is Laylatul Qadr, what should I say?" Write out the Arabic transliteration and English meaning of the Prophet’s answer.',
        steps: [
          'Step 1 (Arabic Transliteration): "Allahumma innaka ’Afuwwun tuhibbul-’afwa fa’fu ’anni."',
          'Step 2 (Meaning): "O Allah, indeed You are Pardoning (completely erasing errors!) and You love to pardon, so pardon me!"',
        ],
        answer: '"Allahumma innaka ’Afuwwun tuhibbul-’afwa fa’fu ’anni" ("O Allah, You are Pardoning and love pardon, so pardon me").',
      },
    ],
    keyPoints: [
      'Laylatul Qadr (Surah Al-Qadr, 97) commemorates the Holy Qur’an’s descent and equals > 1,000 months (~83.3 years).',
      'Sought diligently during the last ten—especially odd (21, 23, 25, 27, 29)—nights of Ramadan.',
      'Angels and Angel Jibril (Ar-Ruh) descend bringing utter peace until Fajr dawn.',
      'Recite A’ishah’s signature pardon Dua: "Allahumma innaka ’Afuwwun tuhibbul-’afwa fa’fu ’anni".',
      'Maintain spiritual discipline (prayer, truthfulness, Shawwal fasts) consistently AFTER Ramadan ends.',
    ],
    topicSummary:
      'Surah Al-Qadr invites believers into peaceful, focused last-ten-night worship, sincere pardon, mosque I’tikaf reflection, and lifelong ethical consistency beyond Eid.',
    practiceQuestions: [
      { question: 'Write the main message of all five verses of Surah Al-Qadr (Chapter 97).', answer: 'Allah sent down the Qur’an on the Night of Decree, which is better than 1,000 months; Angels and Jibril (Ar-Ruh) descend with every decree in utter peace until dawn.', explanation: 'Highlights both Qur’an honour and angelic peace.' },
      { question: 'Approximately how many years equal "1,000 months" in Surah Al-Qadr?', answer: '1,000 ÷ 12 = 83 years and 4 months.', explanation: 'Exceeds most single human lifespans!' },
      { question: 'Within which specific nights of Ramadan should Muslims search hardest for Laylatul Qadr?', answer: 'The last ten nights—and especially the odd nights (21st, 23rd, 25th, 27th, and 29th).', explanation: 'Nights begin right at sunset of the preceding day.' },
      { question: 'Define I’tikaf and state two essential rules for someone observing it.', answer: 'Retreating inside a congregational mosque during Ramadan’s last ten days strictly for worship/reflection; stay inside except for necessities (Wudu/toilet) and avoid idle worldly arguments.', explanation: 'Encourages deep digital and mental quiet.' },
      { question: 'Cite the exact Dua Prophet Muhammad (SAW) taught A’ishah (RA) for Laylatul Qadr.', answer: '"Allahumma innaka ’Afuwwun tuhibbul-’afwa fa’fu ’anni" ("O Allah, You are Pardoning and love pardon, so pardon me").', explanation: 'Asks for complete erasure of sins (’Afw).' },
      { question: 'What is "Istiqamah", and name two ways students show it the week AFTER Eid-ul-Fitr?', answer: 'Steadfast ongoing consistency; shown by maintaining 5 timely daily prayers and fasting the 6 recommended days of Shawwal alongside honest homework.', explanation: 'Sustained habits matter most.' },
    ],
  },
  {
    id: 'ng-irs-t2-s7',
    levelId: 'sss',
    subjectId: 'ng-irs',
    term: 'Second Term',
    order: 15,
    title: 'Rites of Hajj and Umrah',
    summary:
      'Fifth Pillar of Islam: Conditions for Hajj (Istita’ah), Ihram & Talbiyah, three modes (Tamattu’, Qiran, Ifrad), pillars (Ihram, Arafat 9th Dhul-Hijjah, Tawaf al-Ifadah, Sa’i Safa-Marwah), Mina/Muzdalifah/Jamarat, and Umrah vs Hajj.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Every year during Dhul-Hijjah, two million Nigerian, Indonesian, Egyptian, Brazilian, and American believers peel off tailored suits, silk wrappers, and military medals to wrap themselves inside IDENTICAL seamless white Ihram sheets! Performing Hajj—the Fifth Pillar of Islam—walks believers literally inside Prophet Ibrahim, Hajar, and Ismail’s footsteps across Makkah, Mina, Arafat, and Muzdalifah!',
    definitions: [
      { term: 'Hajj (Greater Pilgrimage)', meaning: 'Fifth Pillar of Islam—obligatory ONCE in a lifetime on adult, sane Muslims possessing sound physical health and safe lawful travel means (Istita’ah) during 8th–13th Dhul-Hijjah.' },
      { term: 'Umrah (Lesser Pilgrimage)', meaning: 'Blessed year-round devotional visit to Makkah comprising Ihram, 7 circuits of Tawaf around the Ka’bah, 7 brisk walks of Sa’i between Safa & Marwah, and hair trim/shave—NO Arafat!' },
      { term: 'Ihram & Miqat', meaning: 'Sacred state of purity entered at boundary stations (Miqat) with Niyyah, Talbiyah ("Labbayk Allahumma labbayk..."), and simple seamless two-sheet male dress (ordinary modest clean dress for women).' },
      { term: 'Wuquf at Arafat (9th Dhul-Hijjah)', meaning: 'Supreme indispensable pillar of Hajj ("Al-Hajju Arafah!") standing prayerfully on Mount Arafat plains from midday till sunset seeking forgiveness.' },
      { term: 'Sa’i (Safa–Marwah) & Rami al-Jamarat', meaning: 'Sa’i walks 7 laps between Safa and Marwah commemorating Hajar’s desperate search for water (Zamzam!); Rami throws pebbles symbolically rejecting Shaytan’s temptations at Mina pillars.' },
    ],
    formulas: [
      { label: 'Four Unbreakable Pillars (Arkan) of Hajj', expression: '1. Ihram (Intention)  +  2. Standing at Arafat (9th Dhul-Hijjah)  +  3. Tawaf al-Ifadah (Ka’bah)  +  4. Sa’i (Safa–Marwah)', notes: 'Wait: Missing Arafat on 9th Dhul-Hijjah invalidates the ENTIRE Hajj ("Al-Hajju Arafah")—no animal sacrifice can fix missing Arafat!' },
      { label: 'Three Valid Types of Hajj', expression: 'Tamattu’ (Umrah -> Exit Ihram -> Re-enter Hajj)  |  Qiran (Both Combined in 1 Ihram)  |  Ifrad (Hajj Only)', notes: 'Nigerian pilgrims overwhelmingly perform Hajj at-Tamattu’—needing a Hady animal sacrifice on 10th Dhul-Hijjah!' },
    ],
    sections: [
      {
        heading: 'Ihram Equality, Five Days of Hajj, and Ibrahimic Roots',
        paragraphs: [
          'Hajj requires "Istita’ah": sound health, affordable halal fare AFTER leaving sufficient food/rent home for dependents (never steal public funds or abandon hungry kids to brag "Alhaji"!). Crossing the Miqat boundary enters Ihram—banning perfumes, hunting, trimming hair/nails, quarrelling, and marital intimacy so pilgrims focus wholly on equality before Allah.',
          'Follow the 5 sacred days cleanly: Day 8 (Tarwiyah) camp calmly in Mina; Day 9 (Arafat!) stand humbly praying till sunset, then collect tiny pebbles sleeping under stars at Muzdalifah; Day 10 (Nahr / Eid!) stone Big Jamrah al-Aqabah (7 pebbles), offer Hady sacrifice, shave/trim hair (Halq/Taqsir), and circle Ka’bah (Tawaf al-Ifadah + Sa’i); Days 11–13 stone all three Jamarat pillars daily in Mina, closing with Farewell Tawaf al-Wada’!',
        ],
      },
      {
        heading: 'Comparing Hajj vs Umrah and Moral Lessons Back Home',
        paragraphs: [
          'Notice crystal-clear distinctions: Hajj is Fard once in a lifetime ONLY during fixed Dhul-Hijjah dates (8th–13th) and REQUIRES Arafat, Mina, Muzdalifah, and Jamarat stoning. Umrah is voluntary/Sunnah, takes 2–3 hours ANY day of the year, and stops cleanly after Ihram -> Tawaf -> Sa’i -> Hair trim.',
          'Returning home as a true "Haji/Hajiah" means bringing Arafat equality, Hajar’s resilient perseverance (Sa’i), and Jamarat rejection of bribery/temptation straight back into Nigerian offices, classrooms, and families!',
        ],
      },
    ],
    typesList: [
      { name: 'Hajj al-Tamattu’ (Most Common)', description: 'Perform Umrah first, leave Ihram comfortably, then enter fresh Hajj Ihram on Day 8; includes Hady sacrifice.', example: 'Easiest for international pilgrims arriving days ahead.' },
      { name: 'Hajj al-Qiran & Hajj al-Ifrad', description: 'Qiran stays in one Ihram for Umrah+Hajj; Ifrad intends Hajj solely (used by Makkah residents).', example: 'Tamattu’ & Qiran both carry Hady sacrifice.' },
      { name: 'Umrah (Lesser Pilgrimage)', description: 'Ihram -> Tawaf (7× counter-clockwise around Ka’bah) -> Sa’i (7× Safa-Marwah) -> Trim hair.', example: 'No Arafat, Mina, or Jamarat stoning.' },
    ],
    characteristics: [
      'Obligatory ONLY once in a lifetime—and ONLY if healthy, debt-clear, and financially able (Istita’ah).',
      'Standing at Arafat (9th Dhul-Hijjah) is the single irreplaceable crux ("Al-Hajju Arafah").',
      'Tawaf circles the Ka’bah 7 times counter-clockwise starting/ending cleanly near the Black Stone (Hajarul-Aswad).',
      'Stoning Jamarat symbolically rejects evil disobedience, mirroring Prophet Ibrahim rejecting Shaytan.',
    ],
    advantages: [
      'White seamless Ihram demolishes racism, wealth vanity, and tribal arrogance visually.',
      'Annual global assembly strengthens spiritual sisterhood and brotherhood from every continent.',
      'Accepted pure Hajj ("Hajj Mabrur") leaves believers spiritually spotless and newly disciplined.',
    ],
    disadvantages: [
      'Unlawful embezzlement or abandoning struggling parents/debtors to fund ego-driven repeat Hajj ruins Hajj ethics.',
      'Pushing recklessly in dense Jamarat/Black Stone crowds hurts frail elderly pilgrims needlessly.',
      'Returning home boastfully demanding elitist respect while persisting in dishonesty wastes Hajj’s entire lesson.',
    ],
    table: {
      title: 'Hajj (Greater) vs Umrah (Lesser Pilgrimage) Compared',
      headers: ['Feature', 'Hajj', 'Umrah'],
      rows: [
        ['Ruling Status', 'Obligatory 5th Pillar once in life (if Istita’ah)', 'Confirmed Sunnah (once/anytime freely)'],
        ['Prescribed Timing', 'Strictly 8th–13th Dhul-Hijjah annually', 'Any day or month throughout the year'],
        ['Core Rites', 'Ihram, Arafat, Muzdalifah, Mina, Jamarat, Tawaf, Sa’i', 'Ihram, Tawaf (7×), Sa’i (7×), Hair Trim/Shave'],
        ['Arafat Standing', 'Compulsory supreme pillar ("Al-Hajju Arafah")', 'NOT included'],
      ],
    },
    diagram: {
      title: 'Five-Day Circuit Map of Hajj (8th–12th Dhul-Hijjah)',
      ascii: `[Makkah Miqat: Ihram] -> [Day 8: MINA (Camp)] -> [Day 9: ARAFAT (Supreme Prayer!)]\n                                                         |\n[Ka'bah: Tawaf Ifadah + Sa'i] <-- [Day 10: Big Jamrah + Sacrifice + Shave] <-- [Night 9: MUZDALIFAH (Pebbles)]`,
      description: 'Pilgrims trace the five sacred stations harmoniously—culminating in Arafat mercy and Eid sacrifice on Day 10.',
    },
    workedExamples: [
      {
        problem: 'Mr. Lawal owes ₦800,000 overdue staff wages and his mother needs urgent eye surgery, yet he plans borrowing ₦5 million to go to Makkah on Hajj for the third time to gain social status. Advise him using "Istita’ah".',
        steps: [
          'Step 1 (Check Condition): Qur’an 3:97 makes Hajj obligatory STRICTLY on one "who has the means/ability (Istita’ah)" AFTER fulfilling urgent family care, medical duties, and overdue debts!',
          'Step 2 (Priority Ruling): Paying owed workers’ salaries and treating his mother are immediate Fard ’Ayn duties—whereas a 3rd Hajj is merely optional voluntary Nafl. He MUST settle his obligations first!',
        ],
        answer: 'Do not go on a third Hajj yet—repay staff wages and fund mother’s medical care first, because Hajj never overrides unpaid debts and family care.',
      },
      {
        problem: 'Explain the historical tribute built into "Sa’i" (walking briskly 7 times between Safa and Marwah hills).',
        steps: [
          'Step 1 (History): Centuries ago, Lady Hajar ran tirelessly seven times back and forth between Safa and Marwah hills under blazing sun hunting water for starving baby Ismail (AS) before Allah gushed the Zamzam spring at Ismail’s heels.',
          'Step 2 (Moral Lesson): Every pilgrim—men, kings, generals—re-enacts an African/Egyptian refugee mother’s courageous faith and refusal to quit trying!',
        ],
        answer: 'Sa’i honours Lady Hajar’s courageous seven-lap search for water for baby Ismail, teaching believers relentless effort alongside trust in Allah.',
      },
    ],
    keyPoints: [
      'Hajj is obligatory once in a lifetime ONLY when healthy, safe, debt-clear, and financially able (Istita’ah).',
      'Four core Pillars of Hajj: Ihram, Standing at Arafat (9th Dhul-Hijjah), Tawaf al-Ifadah, and Sa’i.',
      'Missing Arafat nullifies Hajj completely; Umrah has Ihram, Tawaf, Sa’i, and Hair Trim anytime year-round.',
      'Day 10 marks Eid-ul-Adha: Big Jamrah stoning, Hady sacrifice, Halq/Taqsir hair cut, and Tawaf al-Ifadah.',
      'White seamless Ihram teaches absolute racial equality, while Sa’i honours Lady Hajar’s perseverance.',
    ],
    topicSummary:
      'Rooted in Ibrahimic devotion, Hajj and Umrah strip away worldly rank via white Ihram, center salvation at Mount Arafat, and charge returning pilgrims with equality, grit, and integrity.',
    practiceQuestions: [
      { question: 'Define "Istita’ah" and list four prerequisites before Hajj becomes compulsory on a Muslim.', answer: 'Physical, financial, and logistical capacity; requires adulthood/sanity, good health, lawful surplus fare after family/debt needs, and safe travel routes.', explanation: 'Protects indebted or ill people from unbearable strain.' },
      { question: 'Name the four indispensable Pillars (Arkan) of Hajj.', answer: '1. Ihram (entering sacred intention at Miqat), 2. Standing at Arafat (9th Dhul-Hijjah), 3. Tawaf al-Ifadah around Ka’bah, 4. Sa’i between Safa and Marwah.', explanation: 'Omitting Arafat invalidates the Hajj.' },
      { question: 'Give three crisp differences between Hajj and Umrah.', answer: 'Hajj is obligatory once in life on fixed 8–13 Dhul-Hijjah dates and includes Arafat/Mina/Jamarat; Umrah is Sunnah, performed any day of the year, and omits Arafat/Mina/Jamarat.', explanation: 'Umrah is fondly called "Lesser Pilgrimage".' },
      { question: 'Briefly contrast Tamattu’, Qiran, and Ifrad types of Hajj.', answer: 'Tamattu’ completes Umrah first then re-enters Hajj Ihram (with Hady); Qiran binds both in one continuous Ihram; Ifrad intends Hajj alone.', explanation: 'Most Nigerian international pilgrims perform Tamattu’.' },
      { question: 'Explain the spiritual symbolism behind Ihram robes and stoning the Jamarat pillars.', answer: 'Identical white seamless Ihram proves human equality before Allah (stripping wealth/tribe pride); stoning Jamarat rejects Shaytan’s disobedience just as Ibrahim did.', explanation: 'Rituals carry deep ethical meaning.' },
      { question: 'Mention three forbidden acts ("Mahzurat al-Ihram") while inside the sacred state of Ihram.', answer: 'Applying perfume, cutting/shaving hair or nails, hunting land animals (or tailored stitched clothes for men / marital intimacy / angry quarrelling).', explanation: 'Trains disciplined restraint across all five days.' },
    ],
  },
  {
    id: 'ng-irs-t2-s8',
    levelId: 'sss',
    subjectId: 'ng-irs',
    term: 'Second Term',
    order: 16,
    title: 'Second Term Ibadah Revision',
    summary:
      'Complete Second Term Worship Synthesis covering Adhan/Iqamah, Jama’ah/Masbuq, Jumu’ah/Eid/Janazah differences, Zakat math & 8 recipients, Sawm Qada/Fidyah, Laylatul Qadr, and Hajj/Umrah pillars.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Term 2 brought Islam’s outward Pillars of Worship—Salah, Zakat, Sawm, and Hajj—alive inside every Muslim mosque, market, kitchen, and pilgrimage plain! Whether computing 2.5% cash vs 10% rain-fed farm Zakat, tracing a latecomer Masbuq through Maghrib, or contrasting Jumu’ah vs Eid sermons, this rapid Term 2 master recap locks top exam precision.',
    definitions: [
      { term: 'Ibadah (Comprehensive Worship)', meaning: 'Every sincere lawful act—formal prayers/fasting/charity AND honest studying or caring for neighbours—performed obeying Allah cleanly.' },
      { term: 'Masbuq vs Muqim Rules', meaning: 'Latecomer (Masbuq) catches a congregation’s Rak’ah if reaching Ruku’ before Imam rises, completing missed Rak’ahs after Salam.' },
      { term: 'Asnaf (8 Zakat Recipients)', meaning: 'Exact eight beneficiaries authorized by Qur’an 9:60 (never rich donors’ parents, spouses, or children).' },
      { term: 'Qada, Fidyah & Istita’ah', meaning: 'Core conditional eases safeguarding human health and fairness across Ramadan Sawm and Makkah Hajj.' },
      { term: 'Al-Hajju Arafah', meaning: 'Foundational Hadith sealing Day 9 Standing at Arafat as the irreplaceable soul of valid Hajj.' },
    ],
    formulas: [
      { label: 'Second Term Calculation Trio', expression: 'Cash Zakat = 2.5% (÷ 40)  |  Rain Crop Ushr = 10%  |  Irrigated Crop = 5%  |  Jama’ah Merit = 27× Solo!', notes: 'Wait: Verify ALWAYS whether Nisab threshold and 1-lunar-year Hawl apply before taxing cash!' },
      { label: 'Fast Prayer Sequence Check', expression: 'Jumu’ah: Khutbah -> 2 Rak’ahs  |  Eid: 2 Rak’ahs -> Khutbah  |  Janazah: 4 Standing Takbirs (NO Ruku’/Sujud)', notes: 'One glance kills the 3 top WAEC multiple-choice traps simultaneously!' },
    ],
    sections: [
      {
        heading: 'Mastering Prayer Variations and Zakat Calculations Under Exam Pressure',
        paragraphs: [
          'Spot quick prayer distinctions effortlessly: Adhan applies to 5 daily Fard prayers + Jumu’ah (Fajr adds "As-salatu khayrun minan-nawm"); Iqamah adds "Qad qamatis-Salah"; neither applies to Eid or Janazah! Inside Jama’ah, latecomer Masbuqs count a Rak’ah upon joining Ruku’ cleanly, and men say "SubhanAllah" while women softly clap palm on back of hand to alert an Imam.',
          'In Zakat calculations, deduct personal living house, daily car, clothes, and urgent due debts BEFORE comparing remaining cash/stock against Nisab—then divide surplus cleanly by 40 (2.5%)!',
        ],
      },
      {
        heading: 'Fasting Exemptions, Laylatul Qadr, and Hajj Pillars Consolidated',
        paragraphs: [
          'Remember Sawm fairness: forgetful unintentional eating leaves the fast 100% valid once stopped on memory; temporary sick/traveller/Hayd rest safely and pay Qada days later; chronic incurable elders pay Fidyah daily meal; deliberate marital intimacy triggers heavy 60-day Kaffarah. Seek Laylatul Qadr (>1,000 months) across the last 10 odd Ramadan nights using A’ishah’s pardon Dua.',
          'Finally, lock Hajj’s four Arkan cleanly: Ihram -> Arafat (9th Dhul-Hijjah) -> Tawaf al-Ifadah -> Sa’i (Safa–Marwah)—contrasted cleanly against year-round Umrah omitting Arafat, Mina, and Jamarat!',
        ],
      },
    ],
    typesList: [
      { name: 'Prayer & Congregation Drills', description: 'Adhan vs Iqamah, Masbuq Rak’ah counting, Jumu’ah vs Eid vs Janazah layout.', example: 'Catch Ruku’ = caught full Rak’ah!' },
      { name: 'Charity & Fasting Calculations', description: '2.5% cash/gold (÷40), 10%/5% harvest Ushr, Qada vs Fidyah distinctions.', example: 'Personal house/car exempt from Zakat.' },
      { name: 'Ramadan Nights & Hajj Map', description: 'Last 10 odd nights (Surah 97), 4 Arkan of Hajj, Tamattu’/Qiran/Ifrad.', example: 'Arafat Day 9 = heart of Hajj.' },
    ],
    characteristics: [
      'Every Pillar of Ibadah marries outward ritual precision with inner social justice.',
      'Health, travel, and permanent poverty trigger merciful exemptions (Tayammum, Qada, Fidyah, Nisab, Istita’ah).',
      'Always differentiate 27× Jama’ah reward, 1,000+ months Laylatul Qadr, and 2.5% vs 5%/10% Zakat cleanly.',
      'Connecting rituals to moral ethics (honesty, hygiene, anti-bribery, charity) lifts essay answers cleanly.',
    ],
    advantages: [
      'Side-by-side matrices eliminate cross-mixing Jumu’ah, Eid, and Janazah rules completely.',
      'Working concrete Naira Zakat drills prevents exemption oversights on Paper 2.',
      'Clear understanding builds lifelong confidence leading family or school prayers calmly.',
    ],
    disadvantages: [
      'Taxing a family’s lived-in house or personal daily car loses full Zakat calculation marks.',
      'Claiming a latecomer who arrived in Sujud caught that Rak’ah violates Masbuq Sunnah.',
      'Forgetting that Eid puts Khutbah AFTER prayer traps hasty test-takers.',
    ],
    table: {
      title: 'Term 2 Master Pillars Summary Matrix',
      headers: ['Pillar / Worship', 'Key Condition / Threshold', 'Irreplaceable Core Element', 'Key Social Fruit'],
      rows: [
        ['Salat (Jama’ah / Jumu’ah)', 'Taharah + Time + Qiblah', 'Al-Fatihah + Khutbah (Fri) + Straight Safs', 'Equality, punctuality, neighbourhood unity'],
        ['Zakat (3rd Pillar)', 'Nisab + 1 Lunar Year (Hawl)', '2.5% Cash / 5–10% Harvest -> 8 Asnaf', 'Cuts poverty & hoarded greed cleanly'],
        ['Sawm (4th Pillar)', 'Fajr to Maghrib (Ramadan)', 'Sincere Niyyah + Food/Speech Restraint', 'Taqwa self-control & hunger empathy'],
        ['Hajj (5th Pillar)', 'Istita’ah (Health + Debt-Free Means)', 'Ihram, Arafat (9th), Tawaf Ifadah, Sa’i', 'Global anti-racism brotherhood'],
      ],
    },
    diagram: {
      title: 'Unified Flow of the Four Practical Pillars of Ibadah',
      ascii: `[SALAT (Daily/Fri Alignment)] -> [ZAKAT (2.5% Social Care)] -> [SAWM (Ramadan Self-Mastery)] -> [HAJJ (Global Arafat Unity)]`,
      description: 'Each outward pillar refines individual character while repairing inequality and arrogance across human society.',
    },
    workedExamples: [
      {
        problem: 'Mixed Term 2 Diagnostic: Fatima is a schoolgirl travelling 200 km to Kano during Ramadan who accidentally forgets and sips water mid-morning, AND her father owns a personal car (₦3M) plus ₦2,000,000 surplus bank savings held 15 months (Nisab = ₦1,400,000). Advise BOTH cleanly.',
        steps: [
          '1. Fatima (Forgetful Sip + Travel): First, accidental forgetful drinking does NOT break fast! Second, since she is actively travelling 200 km, she holds optional travel concession if weak—otherwise continuing validly keeps her fast done without Qada!',
          '2. Father’s Zakat: Personal car (₦3M) is EXEMPT; surplus savings ₦2,000,000 >= ₦1.4M Nisab for >12 months -> Zakat = 2.5% × ₦2,000,000 = ₦50,000 paid to any of the 8 Asnaf!',
        ],
        answer: 'Fatima’s fast stays valid despite accidental sip (plus optional travel Qada if needed); Father pays ₦50,000 Zakat cleanly.',
      },
      {
        problem: 'Correct the TWO factual errors in this exam sentence: "During Eid-ul-Adha, the Imam gives two sermons first after the Adhan, followed by 2 silent Rak’ahs."',
        steps: [
          'Error 1: Eid has NO Adhan (nor Iqamah) AND Eid performs the 2 LOUD Rak’ahs FIRST before the single sermon (Khutbah)!',
          'Error 2: Eid prayer is recited ALOUD ("Jahri"), not silently, and starts with extra Takbirs!',
        ],
        answer: 'Eid has NO Adhan, begins straight with 2 loud Rak’ahs (extra Takbirs), and delivers the Khutbah sermon AFTER prayer.',
      },
    ],
    keyPoints: [
      'Adhan calls 5 daily prayers + Jumu’ah (Fajr adds "As-salatu khayrun minan-nawm"); neither Adhan nor Iqamah precedes Eid or Janazah.',
      'Jama’ah earns 27× reward; Masbuqs count any Rak’ah where Ruku’ is caught before Imam rises.',
      'Jumu’ah places 2 Khutbahs BEFORE 2 Rak’ahs; Eid places 2 loud Rak’ahs BEFORE the Khutbah; Janazah has 4 Takbirs with zero Ruku’/Sujud.',
      'Zakat levies 2.5% on net surplus >= Nisab held 1 lunar year (exempting home/car) + 5%/10% harvest Ushr.',
      'Ramadan Sawm grants Qada for temporary excuses and Fidyah for permanent frailty; Hajj centers on Ihram, Arafat (9th), Tawaf Ifadah, and Sa’i.',
    ],
    topicSummary:
      'Term 2 unites daily and weekly Congregational Worship, compassionate Zakat economics, Ramadan self-discipline, and global Hajj unity into one cohesive Islamic lifestyle.',
    practiceQuestions: [
      { question: 'Calculate annual Zakat due on ₦5,200,000 surplus business goods + ₦800,000 cash held 14 months (Nisab = ₦1,500,000) when ₦400,000 urgent shop debt is owed.', answer: 'Net Zakatable = (5,200,000 + 800,000) - 400,000 = ₦5,600,000; Zakat = 2.5% × ₦5,600,000 = ₦140,000.', explanation: 'Subtract urgent valid liabilities before taking 2.5%.' },
      { question: 'Compare Jumu’ah, Eid, and Janazah across Adhan, Sermon position, and Ruku’/Sujud.', answer: 'Jumu’ah: Adhan yes, Khutbah BEFORE prayer, has Ruku’/Sujud; Eid: NO Adhan, Khutbah AFTER prayer, has Ruku’/Sujud; Janazah: NO Adhan, NO Khutbah, ZERO Ruku’/Sujud.', explanation: 'Crystal-clear triad.' },
      { question: 'Explain how a latecomer catching the Imam standing AFTER Rak’ah 2 Ruku’ of Asr (4 Rak’ahs) completes his prayer.', answer: 'He missed Rak’ahs 1 and 2 (caught only 3 & 4); after Imam’s Salam, he stands silently and prays 2 more Rak’ahs before ending with Salam.', explanation: 'Must catch Ruku’ to count a Rak’ah.' },
      { question: 'Name the 4 Pillars of Hajj and explain why Umrah does not replace obligatory Hajj.', answer: 'Ihram, Arafat (9th Dhul-Hijjah), Tawaf al-Ifadah, and Sa’i; Umrah lacks Arafat and Dhul-Hijjah Hajj obligation.', explanation: 'Hajj remains required once upon Istita’ah even after multiple Umrahs.' },
      { question: 'How does Islam distinguish temporary vs permanent fasting barriers in Ramadan?', answer: 'Temporary barriers (travel, brief illness, Hayd) replace days later via Qada; permanent medical/elder frailty feeds one needy person per day via Fidyah.', explanation: 'Matches compassion to real bodily capacity.' },
      { question: 'State one moral benefit each that Jama’ah, Zakat, Sawm, and Hajj contribute to peaceful Nigerian society.', answer: 'Jama’ah teaches non-tribal equality; Zakat fights extreme poverty; Sawm builds anti-corruption self-control; Hajj breaks racial superiority worldwide.', explanation: 'Worship directly reforms social ethics.' },
    ],
  },
];
