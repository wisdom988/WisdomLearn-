import type {ExtraSubjectTopic} from '../../types';

export const IRS_TEXTBOOK_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-irs-1',
    levelId: 'jss',
    subjectId: 'ng-irs',
    term: 'First Term',
    order: 1,
    title: 'The Six Articles of Faith (Iman)',
    summary:
      'Complete textbook guide to belief in Allah (Tawhid), Angels, Revealed Books, Prophets, Day of Judgment, and Divine Decree (Qadar).',
    readMinutes: 14,
    introduction:
      'In Islamic Religious Studies (IRS), Iman means firm inward faith that guides every thought, word, and action of a Muslim. Islam builds belief upon six clear, connected pillars known as the Articles of Faith.',
    definitions: [
      {term: 'Iman', meaning: 'Sincere faith in the heart, confession with the tongue, and faithful action with the limbs.'},
      {term: 'Tawhid', meaning: 'Belief in the absolute Oneness and uniqueness of Allah—He has no partner, equal, or child.'},
      {term: 'Shirk', meaning: 'Associating partners with Allah; the gravest sin in Islam.'},
      {term: 'Qadar', meaning: 'Divine decree—believing that Allah knows, wills, and governs all things with wisdom.'},
      {term: 'Akhirah', meaning: 'The Hereafter—life after death, resurrection, judgment, Paradise (Jannah), and Hell (Jahannam).'},
    ],
    formulas: [
      {label: 'Six Articles of Faith', expression: 'Allah · Angels · Books · Prophets · Last Day · Qadar'},
    ],
    sections: [
      {
        heading: 'Detailed Explanation of the Six Articles',
        paragraphs: ['Every Muslim believes firmly in all six articles together:'],
        bullets: [
          '1. Belief in Allah (Tawhid): Allah is the sole Creator, Sustainer, and Judge of the universe.',
          '2. Belief in Angels (Mala’ikah): Pure beings created from light who obey Allah constantly (e.g., Jibril delivers revelation, Mikail manages rain and provision, Israfil will blow the trumpet, Izrail takes souls).',
          '3. Belief in Revealed Books (Kutub): Tawrat (Musa), Zabur (Dawud), Injil (Isa), and the final preserved Qur’an (Muhammad SAW).',
          '4. Belief in Prophets (Rusul): Messengers sent to guide humanity—from Adam and Ibrahim to Musa, Isa, and the final prophet, Muhammad (SAW).',
          '5. Belief in the Day of Judgment (Yawm al-Qiyamah): Every person will be raised and rewarded or held accountable fairly for earthly deeds.',
          '6. Belief in Divine Decree (Qadar): Accepting good and difficult events patiently while still working responsibly.',
        ],
      },
    ],
    table: {
      title: 'The Four Major Revealed Books in Islam',
      headers: ['Revealed Book', 'Prophet Given To', 'Key Fact'],
      rows: [
        ['Tawrat (Torah)', 'Prophet Musa (Moses)', 'Guidance and law for Children of Israel'],
        ['Zabur (Psalms)', 'Prophet Dawud (David)', 'Songs of praise and wisdom'],
        ['Injil (Gospel)', 'Prophet Isa (Jesus)', 'Good news confirming the Tawrat'],
        ['Al-Qur’an', 'Prophet Muhammad (SAW)', 'Final, complete, preserved revelation for all mankind'],
      ],
    },
    characteristics: [
      'Firm faith produces peace of mind, honesty, patience in hardship, and respect for all prophets.',
      'Angels have no free will to sin; they worship and obey Allah unceasingly.',
    ],
    advantages: [
      'Tawhid frees humans from fear of idols, superstition, and false powers.',
      'Accountability on the Last Day motivates people to avoid cheating, bribery, and cruelty.',
    ],
    disadvantages: [
      'Rejecting Tawhid (falling into Shirk) weakens moral clarity and contradicts Islam’s core message.',
    ],
    notes: [
      'Tawhid is the absolute foundation of Islam.',
      'Angel Jibril delivered the Qur’an to Prophet Muhammad (SAW).',
      'Belief in the Last Day promotes justice, truthfulness, and care for others.',
    ],
    workedExamples: [
      {
        problem: 'Name three angels mentioned in Islam and state one duty of each.',
        steps: [
          'Jibril: Delivered divine revelations to prophets.',
          'Mikail: Responsible for rain, wind, and sustenance by Allah’s command.',
          'Israfil: Assigned to blow the trumpet on the Last Day.',
        ],
        answer: 'Jibril (revelation), Mikail (rain/provision), and Israfil (trumpet).',
      },
    ],
    moralLessons: [
      'Trust Allah alone and stay away from superstition or charms.',
      'Do good deeds quietly knowing Allah watches everything.',
      'Accept trials calmly while still putting in honest effort.',
    ],
    keyPoints: [
      'There are 6 Articles of Faith (Iman).',
      'Shirk is the opposite of Tawhid and must be strictly avoided.',
      'All prophets taught the same core message: worship Allah alone.',
    ],
    topicSummary:
      'The six Articles of Faith—Allah, Angels, Revealed Books, Prophets, Day of Judgment, and Qadar—form the spiritual backbone of Islam, guiding believers toward pure worship, patience, honesty, and moral responsibility.',
    practiceQuestions: [
      {question: 'What is the opposite of Tawhid?', answer: 'Shirk (associating partners with Allah).'},
      {question: 'Which angel delivered the Qur’an to Prophet Muhammad (SAW)?', answer: 'Angel Jibril (Gabriel).'},
      {question: 'To which prophet was the Zabur revealed?', answer: 'Prophet Dawud (David).'},
      {question: 'What does belief in Qadar teach during hard times?', answer: 'Patience and trust in Allah’s wisdom alongside responsible effort.'},
    ],
  },
  {
    id: 'ng-irs-2',
    levelId: 'jss',
    subjectId: 'ng-irs',
    term: 'Second Term',
    order: 2,
    title: 'The Five Pillars of Islam (Arkan al-Islam)',
    summary:
      'Detailed study of Shahadah, Salat (including Wudu), Zakat, Sawm (Ramadan), and Hajj with practical rules and benefits.',
    readMinutes: 15,
    introduction:
      'If the six Articles of Faith are the roots of a tree, the five Pillars of Islam are its sturdy trunk and branches. They turn inward faith into daily discipline, prayer, charity, self-control, and global brotherhood.',
    definitions: [
      {term: 'Shahadah', meaning: 'The declaration of faith testifying there is no god worthy of worship except Allah, and Muhammad is His messenger.'},
      {term: 'Wudu (Ablution)', meaning: 'Ritual washing with clean water before Salat to ensure bodily cleanliness.'},
      {term: 'Salat', meaning: 'The five daily obligatory prayers connecting the believer directly to Allah.'},
      {term: 'Zakat', meaning: 'Obligatory annual charity (2.5% of surplus eligible wealth) paid to help the poor and needy.'},
      {term: 'Sawm', meaning: 'Fasting from dawn (Fajr) to sunset (Maghrib) during the month of Ramadan.'},
      {term: 'Hajj', meaning: 'The pilgrimage to Makkah performed at least once in a lifetime by Muslims who are physically and financially able.'},
    ],
    sections: [
      {
        heading: 'The Five Daily Prayers (Salat)',
        paragraphs: ['Muslims pray five times every day facing the Ka’bah in Makkah (Qiblah):'],
        bullets: [
          'Fajr (dawn): 2 rak’at.',
          'Zuhr (early afternoon): 4 rak’at.',
          'Asr (late afternoon): 4 rak’at.',
          'Maghrib (just after sunset): 3 rak’at.',
          'Isha (night): 4 rak’at.',
        ],
      },
      {
        heading: 'Zakat, Sawm, and Hajj',
        paragraphs: [
          'Zakat purifies wealth and bridges the gap between rich and poor—helping orphans, travellers, debtors, and needy families.',
          'Sawm teaches empathy for the hungry, self-control over anger and bad speech, and deep devotion during Ramadan.',
          'Hajj unites Muslims from every race and country wearing simple white garments (Ihram), proving all humans stand equal before Allah.',
        ],
      },
    ],
    table: {
      title: 'Overview of the Five Pillars of Islam',
      headers: ['Pillar', 'Practice', 'Key Spiritual / Social Benefit'],
      rows: [
        ['1. Shahadah', 'Declaration of faith', 'Establishes loyalty to Allah alone'],
        ['2. Salat', '5 daily prayers', 'Cleanliness, punctuality, and daily closeness to Allah'],
        ['3. Zakat', '2.5% annual charity', 'Reduces poverty and cures greed'],
        ['4. Sawm', 'Ramadan fasting', 'Self-discipline, gratitude, and sympathy for the poor'],
        ['5. Hajj', 'Pilgrimage to Makkah', 'Global unity, humility, and equality'],
      ],
    },
    advantages: [
      'Builds punctual, disciplined, clean, and compassionate citizens.',
      'Reduces extreme poverty and strengthens social solidarity through Zakat.',
    ],
    disadvantages: [
      'Performing rituals carelessly without sincerity or good character misses their true purpose.',
    ],
    notes: [
      'Wudu is compulsory before offering Salat.',
      'Total obligatory daily rak’at across the five prayers equals 17.',
      'Hajj is compulsory only for those who can afford it and are healthy enough to travel.',
    ],
    workedExamples: [
      {
        problem: 'Calculate the Zakat due on ₦400,000 surplus savings held for one full lunar year (rate = 2.5%).',
        steps: ['2.5% = 2.5 / 100 = 0.025.', 'Multiply: 400,000 × 0.025 = 10,000.'],
        answer: '₦10,000',
      },
    ],
    moralLessons: [
      'Keep your body and clothes clean at all times.',
      'Share willingly with less privileged neighbours.',
      'Control your tongue and temper, especially during fasting.',
    ],
    keyPoints: [
      'Five Pillars: Shahadah, Salat, Zakat, Sawm, and Hajj.',
      'Ramadan is the ninth month of the Islamic lunar calendar.',
      'Hajj takes place during Dhul-Hijjah in Makkah.',
    ],
    topicSummary:
      'The Five Pillars translate Islamic faith into lifelong worship and service—anchoring Muslims in pure monotheism, clean daily prayer, fair charity, disciplined fasting, and worldwide brotherhood.',
    practiceQuestions: [
      {question: 'How many obligatory rak’at are in Maghrib prayer?', answer: '3 rak’at.'},
      {question: 'What percentage of surplus savings is paid as Zakat?', answer: '2.5%.'},
      {question: 'In which lunar month is Sawm obligatory?', answer: 'Ramadan (the 9th month).'},
      {question: 'Who is exempt from performing Hajj?', answer: 'Anyone who lacks the financial means, safety, or physical health to make the journey.'},
    ],
  },
  {
    id: 'ng-irs-3',
    levelId: 'jss',
    subjectId: 'ng-irs',
    term: 'Third Term',
    order: 3,
    title: 'Life of Prophet Muhammad (SAW), Hadith and Good Character (Akhlaq)',
    summary:
      'Study the early life of Prophet Muhammad (SAW), the Hijrah, Sunnah and Hadith, and Islamic morals toward parents, neighbours, and society.',
    readMinutes: 14,
    introduction:
      'Prophet Muhammad (SAW) was known in Makkah as Al-Amin (the Trustworthy) long before he received revelation. His noble character, mercy, honesty, and respect for all people serve as the living example of the Qur’an for Muslims everywhere.',
    definitions: [
      {term: 'Al-Amin', meaning: 'Meaning "The Trustworthy"—the nickname given to young Muhammad (SAW) for his honesty.'},
      {term: 'Hijrah', meaning: 'The historic migration of Prophet Muhammad (SAW) and Muslims from Makkah to Madinah in 622 CE, marking Year 1 of the Islamic calendar.'},
      {term: 'Sunnah', meaning: 'The sayings, actions, and silent approvals of Prophet Muhammad (SAW).'},
      {term: 'Hadith', meaning: 'The recorded reports preserving the Sunnah of the Prophet (SAW).'},
      {term: 'Akhlaq', meaning: 'Good moral conduct, manners, honesty, and kindness.'},
    ],
    sections: [
      {
        heading: 'From Birth in Makkah to First Revelation',
        paragraphs: [
          'Born in Makkah in 570 CE (Year of the Elephant), Muhammad (SAW) lost his father Abdullah before birth and his mother Aminah at age six. Raised by his grandfather Abdul-Muttalib and uncle Abu Talib, he grew up honest, modest, and protective of the poor. At age 40, while meditating in the Cave of Hira, Angel Jibril brought the first revelation: "Read in the name of your Lord who created..." (Surah Al-Alaq 96:1–5).',
        ],
      },
      {
        heading: 'The Hijrah and Moral Brotherhood',
        paragraphs: [
          'Facing fierce persecution in Makkah, the Prophet migrated to Madinah in 622 CE, uniting rival tribes into one peaceful community based on brotherhood, justice, and mutual protection—including respecting treaties with non-Muslim neighbours.',
        ],
      },
      {
        heading: 'Essential Moral Teachings (Akhlaq)',
        paragraphs: ['Islam places great weight on treating people well:'],
        bullets: [
          'Honouring parents—speaking gently and caring for them in old age.',
          'Honesty in trade—never cheating weights, measures, or prices.',
          'Helping orphans, widows, neighbours, and travellers regardless of background.',
          'Controlling anger, avoiding backbiting, and fulfilling promises.',
        ],
      },
    ],
    characteristics: [
      'Honesty, humility, forgiveness (even toward former enemies when entering Makkah peacefully), and kindness to children and animals.',
    ],
    advantages: [
      'Good character earns respect, builds safe neighbourhoods, and strengthens business trust.',
    ],
    disadvantages: [
      'Dishonesty, pride, and backbiting break friendships and corrupt society.',
    ],
    notes: [
      'The Hijrah from Makkah to Madinah took place in 622 CE.',
      'Hadith is the second primary source of Islamic guidance after the Qur’an.',
      'Surah Al-Alaq was the first revelation given to Prophet Muhammad (SAW).',
    ],
    workedExamples: [
      {
        problem: 'Explain why Hijrah (622 CE) is a turning point in Islamic history.',
        steps: [
          'In Makkah, Muslims were persecuted and could not worship freely.',
          'In Madinah, they built a peaceful community with equal laws and freedom to practice Islam.',
          'It became the starting point (Year 1 AH) of the Islamic calendar.',
        ],
        answer: 'It gave Muslims safety, created a model society, and began the Islamic calendar.',
      },
    ],
    moralLessons: [
      'Build a reputation for honesty so people trust your word like Al-Amin.',
      'Be respectful to parents, teachers, and elders every day.',
      'Forgive wrongs instead of chasing revenge.',
    ],
    keyPoints: [
      'Muhammad (SAW) was born in 570 CE and received first revelation at age 40 in Cave Hira.',
      'The first word revealed was "Iqra" (Read!), proving the value of education in Islam.',
      'The Qur’an and authentic Hadith work together to guide Muslim life.',
    ],
    topicSummary:
      'Prophet Muhammad’s (SAW) life illustrates courage in hardship, honesty in business, mercy in victory, and unwavering care for the vulnerable. Following the Qur’an, Sunnah, and noble Akhlaq prepares students to contribute positively to Nigeria and the world.',
    practiceQuestions: [
      {question: 'What does "Al-Amin" mean?', answer: 'The Trustworthy.'},
      {question: 'In which cave did the Prophet receive the first revelation?', answer: 'The Cave of Hira.'},
      {question: 'In what year CE did the Hijrah occur?', answer: '622 CE.'},
      {question: 'What is the difference between Sunnah and Hadith?', answer: 'Sunnah is the Prophet’s living practice; Hadith is the written report recording it.'},
    ],
  },
];
