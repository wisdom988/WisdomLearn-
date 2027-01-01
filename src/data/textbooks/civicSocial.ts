import type {ExtraSubjectTopic} from '../../types';

export const CIVIC_SOCIAL_TEXTBOOK_TOPICS: ExtraSubjectTopic[] = [
  // ==================== CIVIC EDUCATION ====================
  {
    id: 'ng-civic-1',
    levelId: 'jss',
    subjectId: 'ng-civic',
    term: 'First Term',
    order: 1,
    title: 'National Values: Honesty, Integrity, Self-Reliance and Cooperation',
    summary:
      'Complete guide to core Nigerian values, types of values, attributes of honest citizens, importance, effects of dishonesty, and moral lessons.',
    readMinutes: 14,
    introduction:
      'Every strong family, school, and nation stands on good values. Values are the guiding beliefs and moral standards that show what a society considers right, good, and worthy of praise. In Nigeria, values such as honesty, integrity, self-reliance, cooperation, discipline, and content guide citizens to live peacefully and build national progress.',
    definitions: [
      {term: 'Values', meaning: 'Accepted principles, moral standards, and beliefs that guide human behaviour and help people distinguish right from wrong.'},
      {term: 'Honesty', meaning: 'The habit of always speaking the truth, acting fairly, and refusing to cheat, steal, or deceive others.'},
      {term: 'Integrity', meaning: 'Consistency between what a person says and does—doing the right thing at all times even when no one is watching.'},
      {term: 'Self-Reliance', meaning: 'The ability to depend on your own skills, honest work, and initiative to support yourself instead of begging or stealing.'},
      {term: 'Cooperation', meaning: 'Working together peacefully with other people toward a shared positive goal.'},
      {term: 'Contentment', meaning: 'Being satisfied and thankful for what you have earned honestly while still working patiently to improve.'},
    ],
    sections: [
      {
        heading: 'Honesty and Integrity in Daily Life',
        paragraphs: [
          'Honesty begins in small daily choices: telling parents the truth about school fees, returning a lost wallet or pen, reporting exam answers honestly, and refusing to spread rumours.',
          'Integrity goes even deeper. A person of integrity keeps promises, refuses bribes even when offered in secret, stands up for what is fair, and remains dependable under pressure.',
        ],
      },
      {
        heading: 'Cooperation and Self-Reliance for National Development',
        paragraphs: [
          'Cooperation is essential in homes, classrooms, sports teams, and national projects. When neighbours clean drainage channels together or students study in groups, harder problems become simple.',
          'Self-reliance empowers Nigerian youths to learn practical skills—farming, tailoring, coding, carpentry, baking, or trading—so they create jobs rather than staying idle.',
        ],
      },
    ],
    typesList: [
      {name: 'Personal Values', description: 'Good habits practiced by an individual privately and publicly.', example: 'Honesty, punctuality, self-control.'},
      {name: 'Social / Group Values', description: 'Standards that help families and communities live in peace.', example: 'Cooperation, hospitality, respect for elders.'},
      {name: 'Civic / National Values', description: 'Duties and loyalties citizens owe to their country.', example: 'Patriotism, obedience to law, paying taxes.'},
      {name: 'Negative Values', description: 'Bad habits that harm individuals and destroy society.', example: 'Bribery, cultism, exam malpractice, tribalism.'},
    ],
    characteristics: [
      'Attributes of an honest person: truthfulness, trustworthiness, fairness, transparency, and courage to admit mistakes.',
      'Attributes of a self-reliant person: hard work, creativity, thrift (wise saving), patience, and lifelong learning.',
      'Attributes of cooperation: sharing, teamwork, good communication, mutual respect, and willingness to compromise.',
    ],
    advantages: [
      'Builds deep trust among friends, employers, families, and trading partners.',
      'Reduces corruption, crime, examination malpractice, and street begging.',
      'Promotes national unity, investor confidence, and economic growth.',
      'Brings inner peace, good reputation, and respect in the community.',
    ],
    disadvantages: [
      'Consequences of lacking values: widespread bribery, fraud, and poor public services.',
      'Exam malpractice produces unqualified doctors, engineers, and leaders who endanger lives.',
      'Disunity and greed cause conflict, poverty, and slow national development.',
    ],
    causes: ['Weak family upbringing, negative peer pressure, greed for quick wealth, and bad role models.'],
    effects: ['Loss of trust, arrest/imprisonment, broken friendships, national shame, and stalled development.'],
    table: {
      title: 'Core Positive Values vs Opposite Negative Habits',
      headers: ['Positive Value', 'Opposite Bad Habit', 'Impact on Nigeria'],
      rows: [
        ['Honesty', 'Lying / Fraud', 'Trust vs loss of reputation'],
        ['Integrity', 'Bribery / Hypocrisy', 'Fair leaders vs corruption'],
        ['Self-Reliance', 'Laziness / Begging', 'Job creation vs poverty'],
        ['Cooperation', 'Selfishness / Fighting', 'Peace & unity vs conflict'],
        ['Contentment', 'Greed / Envy', 'Peace of mind vs stealing'],
      ],
    },
    notes: [
      'Honesty means speaking truth; integrity means living truth even in secret.',
      'Self-reliance reduces unemployment and builds confident citizens.',
      'Cooperation multiplies what people can achieve compared to working alone.',
    ],
    workedExamples: [
      {
        problem: 'A student finds ₦5,000 on the school field during break. Explain what a student of integrity should do.',
        steps: [
          'Do not quietly pocket the money.',
          'Take it immediately to the class teacher, head teacher, or school office.',
          'Wait for the rightful owner to be identified and returned their money.',
        ],
        answer: 'Submit the money to the school authority so it can be returned to the rightful owner.',
      },
    ],
    moralLessons: [
      'A good name built on honesty is far more valuable than stolen riches.',
      'Learn at least one useful practical skill while in school.',
      'Stand firm against exam malpractice even if others encourage it.',
    ],
    keyPoints: [
      'Values are standards guiding right conduct in society.',
      'Positive values include honesty, integrity, self-reliance, cooperation, discipline, and contentment.',
      'Exam malpractice, fraud, and tribalism are negative values that must be rejected.',
    ],
    topicSummary:
      'National values are the moral foundation of a healthy Nigeria. Practicing honesty, integrity, self-reliance, cooperation, and contentment builds trustworthy leaders, productive workers, peaceful families, and a respected nation.',
    practiceQuestions: [
      {question: 'Differentiate between honesty and integrity.', answer: 'Honesty is speaking truth and dealing fairly; integrity is consistently doing what is right even when nobody is watching.'},
      {question: 'State three attributes of a self-reliant person.', answer: 'Hard work, creativity/skill acquisition, and wise saving (thrift).'},
      {question: 'Give three consequences of dishonesty in society.', answer: 'Loss of trust, corruption, crime/imprisonment, and poor national reputation.'},
      {question: 'Mention two ways students can practice cooperation at school.', answer: 'Forming study groups and cleaning the classroom/compound together.'},
    ],
  },
  {
    id: 'ng-civic-2',
    levelId: 'jss',
    subjectId: 'ng-civic',
    term: 'Second Term',
    order: 2,
    title: 'Citizenship, Rights, Duties and Obligations',
    summary:
      'Learn who a citizen is, ways of acquiring Nigerian citizenship, fundamental human rights, civic duties, and rule of law.',
    readMinutes: 14,
    introduction:
      'Every country has recognized legal members called citizens. Under the 1999 Constitution of the Federal Republic of Nigeria, citizenship grants valuable fundamental rights—such as life, education, and freedom of speech—while also placing important duties on every citizen to keep the nation safe and progressive.',
    definitions: [
      {term: 'Citizen', meaning: 'A legal member of a country who enjoys full constitutional rights and owes loyalty and duties to that country.'},
      {term: 'Citizenship', meaning: 'The legal status and relationship of belonging to a particular nation.'},
      {term: 'Fundamental Human Rights', meaning: 'Basic freedoms guaranteed by the Constitution to every citizen simply because they are human beings.'},
      {term: 'Civic Duties', meaning: 'Legal and moral responsibilities citizens must perform for the good of their nation.'},
      {term: 'Rule of Law', meaning: 'The principle that the law is supreme and applies equally to everyone—rulers and ordinary citizens alike.'},
    ],
    sections: [
      {
        heading: 'Three Ways of Acquiring Nigerian Citizenship',
        paragraphs: ['According to Chapter III of the 1999 Nigerian Constitution, a person becomes a citizen by:'],
        bullets: [
          '1. Birth: Born in Nigeria to parents/grandparents belonging to an indigenous Nigerian community, or born abroad to Nigerian parents.',
          '2. Registration: Granted to foreigners who meet legal rules—such as a foreign woman married to a Nigerian man or someone of Nigerian descent.',
          '3. Naturalization: Granted to a foreigner of good character who has lived legally in Nigeria for at least 15 years, speaks a Nigerian language, contributes to the community, and takes the Oath of Allegiance.',
        ],
      },
      {
        heading: 'Fundamental Rights vs Civic Duties',
        paragraphs: [
          'Rights and duties go hand in hand like two sides of a coin. You have the right to life, dignity, personal liberty, fair hearing, private life, freedom of thought/religion, freedom of expression, peaceful assembly, movement, and freedom from discrimination.',
          'In return, citizens must obey laws, pay taxes honestly, vote during elections, respect the National Flag and Anthem, defend Nigeria when called upon, and protect public property such as roads, schools, and power lines.',
        ],
      },
    ],
    characteristics: [
      'Characteristics of the Rule of Law (A.V. Dicey): Supremacy of the law, Equality before the law, and Guarantee of fundamental human rights.',
    ],
    advantages: [
      'Protects citizens from unfair arrest, oppression, and discrimination.',
      'Encourages active participation in elections, taxation, and community care.',
    ],
    disadvantages: [
      'Abusing rights (e.g., hate speech or blocking roads violently) harms other citizens’ freedom.',
      'Refusing to pay taxes or obey traffic laws weakens schools, hospitals, and safety.',
    ],
    table: {
      title: 'Citizens’ Rights Paired with Duties',
      headers: ['Right You Enjoy', 'Matching Duty You Owe'],
      rows: [
        ['Right to life & safety', 'Respect others’ lives; report crimes peacefully'],
        ['Right to education', 'Study hard and protect school property'],
        ['Freedom of speech', 'Speak truthfully; avoid slander and hate speech'],
        ['Right to vote (18+)', 'Vote wisely without selling your vote'],
        ['Right to use public roads/water', 'Pay taxes and do not vandalize infrastructure'],
      ],
    },
    notes: [
      'Nigerian citizenship is acquired by birth, registration, or naturalization.',
      'The Rule of Law ensures nobody is above the law.',
      'A person can vote in Nigeria from age 18.',
    ],
    workedExamples: [
      {
        problem: 'Explain why a naturalized citizen must take the Oath of Allegiance.',
        steps: [
          'They were originally born loyal to another country.',
          'The Oath formally pledges loyalty to Nigeria and obedience to its Constitution.',
        ],
        answer: 'To formally pledge loyalty and obedience to Nigeria and its Constitution.',
      },
    ],
    moralLessons: [
      'Demand your rights respectfully, and also carry out your duties faithfully.',
      'Treat fellow citizens from every state and tribe equally without discrimination.',
      'Protect school desks, boreholes, and streetlights—they belong to all of us.',
    ],
    keyPoints: [
      'Three modes of citizenship: Birth, Registration, Naturalization (15+ years residency).',
      '1999 Constitution guarantees fundamental human rights.',
      'Rights always carry matching responsibilities.',
    ],
    topicSummary:
      'Citizenship connects individuals legally to Nigeria. Enjoying rights such as life, fair hearing, and expression requires balancing them with duties like obeying laws, paying taxes, voting honestly, and respecting national symbols.',
    practiceQuestions: [
      {question: 'State the three ways of acquiring Nigerian citizenship.', answer: 'By birth, registration, and naturalization.'},
      {question: 'How many years must a foreigner live in Nigeria to apply for naturalization?', answer: 'At least 15 years.'},
      {question: 'Mention A.V. Dicey’s three principles of the Rule of Law.', answer: 'Supremacy of the law, equality before the law, and protection of fundamental human rights.'},
      {question: 'State three duties of a good Nigerian citizen.', answer: 'Obeying laws, paying taxes, voting during elections, protecting public property, respecting national symbols.'},
    ],
  },
  {
    id: 'ng-civic-3',
    levelId: 'jss',
    subjectId: 'ng-civic',
    term: 'Third Term',
    order: 3,
    title: 'Democracy, INEC, NAPTIP and Fighting Drug Abuse',
    summary:
      'Understand pillars of democracy, role of INEC in Nigeria, dangers of human trafficking (NAPTIP), and preventing drug abuse.',
    readMinutes: 14,
    introduction:
      'Democracy gives citizens the power to choose their leaders peacefully through elections. To keep Nigeria safe and free, citizens must understand democratic institutions like INEC as well as agencies protecting youth from dangers such as human trafficking and drug abuse.',
    definitions: [
      {term: 'Democracy', meaning: 'Government of the people, by the people, and for the people—where leaders rule with citizens’ consent.'},
      {term: 'INEC', meaning: 'Independent National Electoral Commission—the Nigerian body that conducts Presidential, National Assembly, and Governorship elections.'},
      {term: 'NAPTIP', meaning: 'National Agency for the Prohibition of Trafficking in Persons—fights human trafficking and rescues victims.'},
      {term: 'NDLEA', meaning: 'National Drug Law Enforcement Agency—prevents and prosecutes illegal drug trafficking and abuse.'},
      {term: 'Human Trafficking', meaning: 'The illegal recruitment, transport, or exploitation of people (especially children and women) through force or deception.'},
    ],
    sections: [
      {
        heading: 'Pillars of a Strong Democracy',
        paragraphs: ['Democracy works properly only when these key pillars stand firm:'],
        bullets: [
          'Written Constitution limiting government power.',
          'Free, fair, and credible periodic elections run by an independent electoral body (INEC).',
          'Independent Judiciary protecting citizens fairly.',
          'Free Press / Media informing citizens truthfully.',
          'Multi-party system offering real choices to voters.',
        ],
      },
      {
        heading: 'Preventing Human Trafficking and Drug Abuse',
        paragraphs: [
          'Traffickers deceive youths with fake promises of overseas jobs or wealth. Never travel with strangers or accept job offers without verifying through trusted parents and legal agencies. Report suspicious activity to NAPTIP.',
          'Drug abuse—such as taking unprescribed tramadol, codeine, Indian hemp (cannabis), or hard drugs—destroys brain cells, causes mental illness, ruins education, and leads to crime. NDLEA works alongside schools and families to fight it.',
        ],
      },
    ],
    advantages: [
      'Democracy allows peaceful change of leaders and protects citizens’ voices.',
      'Agencies like INEC, NAPTIP, and NDLEA protect elections, vulnerable youth, and public health.',
    ],
    disadvantages: [
      'Vote-buying, rigging, and apathy weaken democracy and bring bad leaders.',
      'Drug abuse causes addiction, school dropouts, accidents, and early death.',
    ],
    causes: ['Poverty, greed, peer pressure, fake online promises, lack of parental guidance, and idleness.'],
    effects: ['Loss of freedom and dignity (trafficking), mental breakdown (drug abuse), crime, and unstable governance.'],
    notes: [
      'INEC conducts national and state elections; SIECs conduct local government elections.',
      'NAPTIP rescues and rehabilitates victims of human trafficking.',
      'NDLEA fights illegal drug trafficking and abuse in Nigeria.',
    ],
    workedExamples: [
      {
        problem: 'Match each agency to its duty: INEC, NAPTIP, NDLEA.',
        steps: [
          'INEC → Elections and voter registration.',
          'NAPTIP → Stopping human trafficking and protecting victims.',
          'NDLEA → Stopping illegal drug trade and abuse.',
        ],
        answer: 'INEC (elections), NAPTIP (human trafficking), NDLEA (illegal drugs).',
      },
    ],
    moralLessons: [
      'Say NO boldly to illegal drugs and never sell your vote.',
      'Verify any travel or job offer carefully with parents—if it sounds too good to be true, be cautious.',
      'Be vigilant and report trafficking or drug abuse to trusted adults or authorities.',
    ],
    keyPoints: [
      'Democracy relies on free elections, constitution, independent courts, and free press.',
      'NAPTIP protects people from human trafficking.',
      'NDLEA fights drug trafficking and substance abuse.',
    ],
    topicSummary:
      'Strong democracy and healthy youths require honest elections led by INEC, active protection against human trafficking by NAPTIP, and strict rejection of drug abuse supported by NDLEA and responsible families.',
    practiceQuestions: [
      {question: 'Write the full meaning of INEC.', answer: 'Independent National Electoral Commission.'},
      {question: 'Which Nigerian agency fights human trafficking?', answer: 'NAPTIP (National Agency for the Prohibition of Trafficking in Persons).'},
      {question: 'State three effects of drug abuse on young people.', answer: 'Mental illness, school dropout, poor health/organ damage, crime, and road accidents.'},
      {question: 'Mention three pillars of democracy.', answer: 'Free and fair elections, constitution, independent judiciary, free press, political parties.'},
    ],
  },

  // ==================== SOCIAL STUDIES ====================
  {
    id: 'ng-soc-1',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'First Term',
    order: 1,
    title: 'The Family, Marriage and Socialization',
    summary:
      'Study types of families, functions of the family, marriage forms in Nigeria, agents of socialization, and building strong homes.',
    readMinutes: 14,
    introduction:
      'The family is the very first school and community every child ever joins. Before we enter a classroom, market, or office, we learn our language, manners, beliefs, and sense of right and wrong inside the family.',
    definitions: [
      {term: 'Family', meaning: 'A group of people related by blood, marriage, or adoption who live together and care for one another.'},
      {term: 'Socialization', meaning: 'The lifelong process by which people learn the language, values, customs, and acceptable behaviour of their society.'},
      {term: 'Nuclear Family', meaning: 'A family made up of father, mother, and their biological or adopted children.'},
      {term: 'Extended Family', meaning: 'A larger family uniting grandparents, uncles, aunts, cousins, nephews, and nieces.'},
      {term: 'Marriage', meaning: 'The socially and legally recognized union between a man and a woman to build a family.'},
    ],
    sections: [
      {
        heading: 'Functions of the Family',
        paragraphs: ['A healthy family performs essential roles for both children and society:'],
        bullets: [
          'Biological / Procreation: Bringing children into the world safely and responsibly.',
          'Physical Care: Providing food, shelter, clothing, healthcare, and protection.',
          'Education & Socialization: Teaching mother tongue, respect, honesty, and daily habits.',
          'Emotional Support: Giving love, encouragement, comfort, and belonging.',
        ],
      },
      {
        heading: 'Major Agents of Socialization',
        paragraphs: ['Several institutions work together to shape a child’s character:'],
        bullets: [
          'Family (primary agent): First teacher of language, love, and discipline.',
          'School: Teaches academic knowledge, teamwork, punctuality, and citizenship.',
          'Peer Group: Friends who influence dress, slang, hobbies, and confidence.',
          'Religious Institutions: Churches and mosques teaching morality, mercy, and faith.',
          'Mass Media & Internet: Radio, TV, books, and phones shaping ideas and news.',
        ],
      },
    ],
    typesList: [
      {name: 'Traditional / Customary Marriage', description: 'Conducted according to ethnic customs with bride price and family blessings.', example: 'Igbo, Yoruba, or Hausa traditional wedding.'},
      {name: 'Religious Marriage', description: 'Conducted in a church, mosque, or shrine following faith laws.', example: 'Church wedding or Islamic Nikah.'},
      {name: 'Civil / Court Marriage', description: 'Legal marriage conducted at a government registry under statutory law.', example: 'Federal Marriage Registry wedding.'},
    ],
    characteristics: [
      'Nigerian families prize respect for elders, hospitality, mutual support, and shared celebrations.',
      'Socialization continues from infancy through old age.',
    ],
    advantages: [
      'Strong extended families support orphans, elders, and relatives in hard times.',
      'Positive socialization builds polite, confident, law-abiding citizens.',
    ],
    disadvantages: [
      'Over-dependence or unhealthy pressure inside extended families can strain personal savings.',
      'Negative peer groups or harmful online media can push youths into bad habits.',
    ],
    notes: [
      'The family is the primary and most influential agent of socialization.',
      'Nigeria recognizes traditional, religious, and statutory (court) marriages.',
    ],
    workedExamples: [
      {
        problem: 'Differentiate between nuclear family and extended family.',
        steps: [
          'Nuclear: Father, mother, and children only.',
          'Extended: Includes grandparents, uncles, aunts, cousins, and other relatives.',
        ],
        answer: 'Nuclear is immediate parents + children; extended adds wider relatives.',
      },
    ],
    moralLessons: [
      'Obey and appreciate your parents and elders.',
      'Choose friends wisely because peer groups strongly shape your future.',
      'Use social media responsibly to learn rather than imitate harmful trends.',
    ],
    keyPoints: [
      'Five key agents of socialization: Family, School, Peer group, Religion, Mass media.',
      'Three main marriage forms: Traditional, Religious, Civil/Court.',
    ],
    topicSummary:
      'Families nurture children physically, emotionally, and morally while working with schools, religion, peers, and media to socialize citizens into responsible members of Nigerian society.',
    practiceQuestions: [
      {question: 'Which agent of socialization is known as the primary agent?', answer: 'The family.'},
      {question: 'List the three types of marriage practiced in Nigeria.', answer: 'Traditional/customary, religious (church/mosque), and civil/court marriage.'},
      {question: 'State three functions of the family.', answer: 'Procreation, protection/basic needs, socialization/moral training, and emotional support.'},
      {question: 'Give one danger of negative peer group influence.', answer: 'It can lure youths into truancy, bullying, cultism, or drug abuse.'},
    ],
  },
  {
    id: 'ng-soc-2',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'Second Term',
    order: 2,
    title: 'Nigerian Culture, Ethnic Diversity and National Unity',
    summary:
      'Explore material and non-material culture, cultural similarities across Nigeria, and ways to promote peaceful unity.',
    readMinutes: 13,
    introduction:
      'Nigeria is richly blessed with over 250 ethnic groups speaking hundreds of languages—including Hausa, Igbo, Yoruba, Ijaw, Tiv, Kanuri, Ibibio, Edo, Fulani, Nupe, and many more. Our diversity is a treasure when united by mutual respect and shared national goals.',
    definitions: [
      {term: 'Culture', meaning: 'The total way of life of a people—covering language, food, dressing, music, beliefs, arts, and customs.'},
      {term: 'Material Culture', meaning: 'Physical, touchable items made and used by a people, such as clothes, pots, drums, houses, and tools.'},
      {term: 'Non-Material Culture', meaning: 'Invisible aspects of life passed down across generations, such as language, proverbs, beliefs, greetings, and values.'},
      {term: 'National Unity', meaning: 'Living and working together peacefully as one country regardless of tribe, region, or religion.'},
    ],
    sections: [
      {
        heading: 'Cultural Similarities Across Nigerian Ethnic Groups',
        paragraphs: [
          'Even though tribes dress and speak differently, Nigerians share many deep values: strong respect for elders, warm hospitality to guests, rich traditional music and drumming, respect for marriage and family names, and communal work such as farming or building together.',
        ],
      },
      {
        heading: 'Ways Nigeria Promotes National Unity',
        paragraphs: ['Several institutions bring Nigerians from all regions together:'],
        bullets: [
          'NYSC (National Youth Service Corps) — graduates serve in states outside their origin.',
          'Federal Unity Colleges bringing students from all 36 states and FCT together.',
          'National sports teams (Super Eagles, Super Falcons, D’Tigress) uniting fans.',
          'Inter-ethnic marriages, national festivals, and trade across regions.',
        ],
      },
    ],
    advantages: [
      'Rich tourism, food, textiles, music, Nollywood films, and creative industries.',
      'Broad skills and trade networks linking North, South, East, and West.',
    ],
    disadvantages: [
      'Tribalism, ethnic prejudice, and religious intolerance spark conflict and divide communities.',
    ],
    notes: [
      'Culture includes both material items (clothes, pots) and non-material values (language, greetings).',
      'NYSC and Unity Schools help young Nigerians understand other regions directly.',
    ],
    workedExamples: [
      {
        problem: 'Classify the following as Material or Non-Material culture: talking drum, proverbs, agbada, greeting elders.',
        steps: ['Touchable objects = material; beliefs/behaviours/words = non-material.'],
        answer: 'Material: talking drum, agbada. Non-material: proverbs, greeting elders.',
      },
    ],
    moralLessons: [
      'Respect people from every ethnic group and religion as equals.',
      'Learn greetings or words from another Nigerian language—it builds instant friendship.',
    ],
    keyPoints: [
      'Nigeria has over 250 ethnic groups united by shared respect for family, elders, and hospitality.',
      'Reject tribalism and promote national unity in school and online.',
    ],
    topicSummary:
      'Culture shapes our identity, language, arts, and daily manners. Recognizing shared Nigerian values across our diverse ethnic groups helps build lasting peace, cooperation, and national pride.',
    practiceQuestions: [
      {question: 'Differentiate between material and non-material culture.', answer: 'Material culture consists of touchable objects like clothes and drums; non-material includes language, values, and beliefs.'},
      {question: 'Write the full meaning of NYSC.', answer: 'National Youth Service Corps.'},
      {question: 'State three ways to promote national unity in Nigeria.', answer: 'NYSC, Federal Unity Schools, national sports, inter-tribal marriage, and fair leadership.'},
      {question: 'Name three Nigerian cultural values shared across tribes.', answer: 'Respect for elders, hospitality, strong family ties, and communal labour.'},
    ],
  },
  {
    id: 'ng-soc-3',
    levelId: 'jss',
    subjectId: 'ng-social-studies',
    term: 'Third Term',
    order: 3,
    title: 'Conflict Resolution, Peace, Safety and Social Problems',
    summary:
      'Learn peaceful conflict resolution methods, road/home safety, and solutions to cultism, examination malpractice, and poverty.',
    readMinutes: 13,
    introduction:
      'Whenever humans live and work together, disagreements sometimes happen. What matters is how we solve them. Peace education equips students to replace anger and violence with dialogue, fairness, and respect.',
    definitions: [
      {term: 'Conflict', meaning: 'A serious disagreement or clash between two or more people or groups over goals, resources, or beliefs.'},
      {term: 'Conflict Resolution', meaning: 'Peaceful steps used to end disagreement and restore harmony without violence.'},
      {term: 'Mediation', meaning: 'A neutral third party helping disputing sides talk calmly and reach their own fair agreement.'},
      {term: 'Peace', meaning: 'A state of calm, safety, justice, and mutual respect free from violence or war.'},
    ],
    sections: [
      {
        heading: 'Peaceful Ways to Resolve Conflict',
        paragraphs: ['Choose non-violent steps before problems grow worse:'],
        bullets: [
          'Dialogue: Calm, honest conversation listening to both sides.',
          'Negotiation & Compromise: Each side gives a little to reach a fair solution.',
          'Mediation: Bringing a respected elder, teacher, or leader to help settle matters.',
          'Arbitration / Law Courts: Allowing a neutral judge to decide fairly according to law.',
        ],
      },
      {
        heading: 'Preventing Key Social Problems',
        paragraphs: [
          'Cultism destroys futures through secret violence—report recruitment attempts immediately to parents or school heads. Examination malpractice weakens real learning—prepare early with steady study timetables. Road safety saves lives—use zebra crossings, wear seatbelts, obey traffic lights, and avoid phone distraction while crossing roads.',
        ],
      },
    ],
    advantages: ['Peaceful resolution saves lives, protects property, and preserves friendships.'],
    disadvantages: ['Violent fights lead to injury, suspension, arrests, and destroyed communities.'],
    causes: ['Misunderstanding, selfishness, rumours, intolerance, poverty, and unfair treatment.'],
    effects: ['Loss of trust, destruction of property, disrupted schooling, and fear.'],
    notes: [
      'Dialogue, negotiation, mediation, and arbitration settle disputes peacefully.',
      'Never join secret cults or engage in examination malpractice.',
    ],
    workedExamples: [
      {
        problem: 'Two classmates accuse each other of taking a geometry set. How can a prefect resolve this fairly?',
        steps: [
          'Separate both calmly so shouting stops.',
          'Let each student speak without interruption.',
          'Check bags respectfully with a teacher present and mediate an apology if misunderstanding occurred.',
        ],
        answer: 'Calm mediation, fair listening, and verification with a teacher.',
      },
    ],
    moralLessons: [
      'Listen carefully before reacting in anger.',
      'Walk away from fights and seek peaceful mediation early.',
      'Stay safe on roads by looking left, right, and left again before crossing.',
    ],
    keyPoints: [
      'Four peaceful conflict tools: Dialogue, Negotiation, Mediation, Arbitration.',
      'Peace is essential for schooling, farming, trade, and national growth.',
    ],
    topicSummary:
      'Managing disagreements peacefully through dialogue, mediation, and fairness keeps schools and communities safe. Rejecting cultism, cheating, and violence lets every student thrive.',
    practiceQuestions: [
      {question: 'What is mediation?', answer: 'A neutral person helping two disagreeing parties talk calmly and reach a fair agreement.'},
      {question: 'Name three causes of conflict in school or society.', answer: 'Rumours, selfishness, misunderstanding, unfair treatment, or intolerance.'},
      {question: 'List two road safety habits for pedestrians.', answer: 'Look left, right, and left before crossing; use pedestrian bridges or zebra crossings.'},
    ],
  },

  // ==================== SECURITY EDUCATION ====================
  {
    id: 'ng-sec-1',
    levelId: 'jss',
    subjectId: 'ng-security',
    term: 'First Term',
    order: 1,
    title: 'Personal Security, Common Crimes and Safety Habits',
    summary:
      'Learn how to stay safe at home, school, on roads, and online, plus how to identify and avoid common crimes.',
    readMinutes: 13,
    introduction:
      'Personal security means taking smart everyday steps to protect yourself, your family, and your belongings from danger, harm, or crime. Being alert—not fearful—saves lives.',
    definitions: [
      {term: 'Security', meaning: 'Freedom from danger, threat, crime, or fear.'},
      {term: 'Crime', meaning: 'Any act forbidden by law that causes harm and is punishable by the state.'},
      {term: 'Cybercrime (Fraud)', meaning: 'Stealing money, passwords, or personal data using phones, computers, or the internet.'},
      {term: 'Emergency', meaning: 'A sudden dangerous situation requiring immediate help, such as fire, robbery, or medical collapse.'},
    ],
    sections: [
      {
        heading: 'Smart Personal Safety Rules',
        paragraphs: ['Build these protective habits every day:'],
        bullets: [
          'At Home: Keep gates and doors locked, never open for strangers without verifying, and unplug faulty electrical cords.',
          'Going to School: Walk in groups on well-lit busy roads; refuse rides or gifts from strangers.',
          'Online: Never share passwords, home address, school timetable, or private photos with strangers online.',
          'If Threatened: Shout loudly for help, move toward crowded public places, and report immediately to parents or police.',
        ],
      },
      {
        heading: 'Common Crimes and Nigerian Security Agencies',
        paragraphs: [
          'Common crimes include theft, burglary, vandalism, cultism, advance-fee fraud (419), kidnapping, and domestic violence. Report danger to trusted adults and agencies: Nigeria Police Force (NPF), NSCDC (Nigeria Security and Civil Defence Corps), Federal Road Safety Corps (FRSC), Federal Fire Service, and Armed Forces (Army, Navy, Air Force).',
        ],
      },
    ],
    table: {
      title: 'Key Nigerian Security & Emergency Agencies',
      headers: ['Agency', 'Primary Responsibility'],
      rows: [
        ['Nigeria Police Force (NPF)', 'Maintains internal law and order, prevents and investigates crime'],
        ['NSCDC', 'Protects public infrastructure (pipelines, power lines) and civil safety'],
        ['FRSC', 'Ensures road safety, licenses drivers, prevents accidents'],
        ['Federal Fire Service', 'Fights fires and handles rescue emergencies'],
        ['Armed Forces (Army/Navy/Air Force)', 'Defends Nigeria’s borders, seas, and airspace'],
      ],
    },
    advantages: ['Prevention reduces crime, keeps students safe, and protects property.'],
    disadvantages: ['Carelessness (sharing private info online, walking alone late) increases vulnerability.'],
    notes: [
      'Security is everyone’s responsibility—stay alert and report suspicious signs early.',
      'Nigeria’s national emergency toll-free number is 112.',
    ],
    workedExamples: [
      {
        problem: 'A stranger messages you offering a free phone if you send your home address and school name. What should you do?',
        steps: [
          'Recognize this as a suspicious bait / scam.',
          'Do NOT reply with any personal details.',
          'Block the account and show a parent or teacher immediately.',
        ],
        answer: 'Do not share details; block the sender and inform a parent or teacher.',
      },
    ],
    moralLessons: [
      'Be vigilant, stay in groups, and never keep dangerous secrets.',
      'Never be tempted by "free money" schemes online.',
    ],
    keyPoints: [
      'National emergency number in Nigeria: 112.',
      'NPF handles internal crime; Armed Forces defend national borders.',
      'Guard passwords and personal locations strictly online.',
    ],
    topicSummary:
      'Personal and community security depends on smart daily habits, online caution, knowing Nigeria’s security agencies, and reporting emergencies promptly (toll-free 112).',
    practiceQuestions: [
      {question: 'What is Nigeria’s national toll-free emergency number?', answer: '112.'},
      {question: 'Which agency protects public infrastructure like power lines and pipelines?', answer: 'NSCDC (Nigeria Security and Civil Defence Corps).'},
      {question: 'State two online safety rules for students.', answer: 'Never share passwords/home address with strangers; block and report suspicious messages.'},
      {question: 'State the role of FRSC.', answer: 'Ensuring road safety, licensing, and preventing road accidents.'},
    ],
  },

  // ==================== HISTORY ====================
  {
    id: 'ng-his-1',
    levelId: 'jss',
    subjectId: 'ng-history',
    term: 'First Term',
    order: 1,
    title: 'Sources of History and Early Nigerian Civilizations',
    summary:
      'Study primary/secondary sources of history and ancient Nigerian centres: Nok, Igbo-Ukwu, Ife, and Benin.',
    readMinutes: 14,
    introduction:
      'Long before European explorers reached West Africa, Nigeria was already home to brilliant kingdoms, skilled ironworkers, bronze sculptors, farmers, and traders. History helps us know who we are, learn from past achievements and mistakes, and build a wiser future.',
    definitions: [
      {term: 'History', meaning: 'The careful study of past human events, societies, and changes based on verified evidence.'},
      {term: 'Oral Tradition', meaning: 'Stories, genealogies, proverbs, and songs passed down by word of mouth from elders to younger generations.'},
      {term: 'Archaeology', meaning: 'Discovering and studying buried artifacts—like pottery, tools, and sculptures—to understand ancient life.'},
      {term: 'Artifact', meaning: 'A man-made object from the past, such as Nok terracotta heads or Benin bronzes.'},
    ],
    sections: [
      {
        heading: 'Four Major Ancient Nigerian Centres of Civilization',
        paragraphs: ['Archaeologists uncovered remarkable art and technology across Nigeria:'],
        bullets: [
          'Nok Culture (c. 1000 BCE–500 CE, Kaduna/Plateau area): Famous for lifelike terracotta (baked clay) sculptures and early iron smelting.',
          'Igbo-Ukwu (c. 9th century CE, Anambra): Renowned for intricate leaded-bronze vessels, beads, and royal burial treasures showing long-distance trade.',
          'Ile-Ife (Yorubaland, Osun): Celebrated for ultra-realistic bronze and terracotta royal heads—cradle of Yoruba civilization.',
          'Benin Kingdom (Edo State): Powerful walled city famous for magnificent bronze plaques recording kings (Obas), history, and trade with Portugal.',
        ],
      },
    ],
    table: {
      title: 'Ancient Nigerian Civilizations at a Glance',
      headers: ['Civilization', 'State / Region', 'Famous Achievement'],
      rows: [
        ['Nok', 'Kaduna / Plateau', 'Early terracotta sculptures & iron smelting'],
        ['Igbo-Ukwu', 'Anambra', 'Intricate bronze vessels & royal regalia'],
        ['Ile-Ife', 'Osun', 'Highly realistic bronze & terracotta heads'],
        ['Benin', 'Edo', 'Bronze plaques, moats/walls, mighty Oba monarchy'],
      ],
    },
    advantages: ['Studying history builds pride, preserves heritage, and prevents repeating past mistakes.'],
    disadvantages: ['Forgetting or distorting history causes identity loss and unnecessary conflict.'],
    notes: [
      'Sources of history include oral tradition, written records, archaeology, and linguistic evidence.',
      'Nok culture is one of the earliest iron-working societies in West Africa.',
    ],
    workedExamples: [
      {
        problem: 'Differentiate between Primary and Secondary sources of history.',
        steps: [
          'Primary: Eyewitness evidence created at the time (letters, artifacts, diaries, oral eyewitness).',
          'Secondary: Accounts written later based on primary sources (textbooks, encyclopedias).',
        ],
        answer: 'Primary = direct original evidence; Secondary = later textbook/analysis.',
      },
    ],
    moralLessons: ['Appreciate Nigeria’s rich heritage and preserve historical museums and monuments.'],
    keyPoints: [
      'Nok = terracotta & iron; Igbo-Ukwu = bronze vessels; Ife = realistic heads; Benin = bronze plaques & city walls.',
      'History relies on evidence—not rumours.',
    ],
    topicSummary:
      'Nigeria’s ancient civilizations—Nok, Igbo-Ukwu, Ile-Ife, and Benin—prove Africa possessed advanced metallurgy, governance, trade, and world-class art thousands of years ago.',
    practiceQuestions: [
      {question: 'Which ancient Nigerian culture is famous for terracotta sculptures and early iron smelting?', answer: 'Nok culture.'},
      {question: 'What state is Igbo-Ukwu located in?', answer: 'Anambra State.'},
      {question: 'Name two sources of historical evidence.', answer: 'Oral tradition, archaeology, written records, or artifacts (any two).'},
      {question: 'Give one difference between primary and secondary sources.', answer: 'Primary sources come directly from the event time; secondary sources analyze them later (like textbooks).'},
    ],
  },
];
