import type { ExtraSubjectTopic } from '../../types';

export const IGBO_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-igbo-3',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'Third Term',
    order: 17,
    title: 'Emume Ndi Igbo (Festivals & Wrestling)',
    summary:
      'Major Igbo cultural celebrations—Iri Ji Ọhụrụ (New Yam Festival), Ofala (Royal Feast), Mmanwụ (Masquerade Heritage), Mgba (Traditional Wrestling), and communal civic unity.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Echoing wooden drums ("Ikoro"), proud royal fanfares at Onitsha’s Ofala palace, leaping stylized Mmanwụ masquerades, and breathless village square wrestling ("Mgba") mark the beating heart of Emume Ndị Igbo! Far more than parties, Igbo festivals sanctify harvest cycles, honour upright leaders, and reunite families worldwide.',
    definitions: [
      { term: 'Emume Ọdịnala (Traditional Festival)', meaning: 'Seasonal town or lineage celebration honouring harvest thanksgiving, ancestors, age grades, and community peace.' },
      { term: 'Iri Ji Ọhụrụ (New Yam Festival)', meaning: 'Annual harvest thanksgiving around August–October forbidding public eating of fresh yams until elders bless God and break old-to-new yam bonds.' },
      { term: 'Emume Ofala (Ofala Festival)', meaning: 'Grand royal pageant hosted by traditional monarchs (such as the Obi of Onitsha or Nnewi Igwe) wearing full regalia after annual retreat.' },
      { term: 'Mmanwụ (Igbo Masquerade)', meaning: 'Sacred masked ancestral theatrical figures (e.g., graceful Agaba, towering Ijele, musical Ulaga) symbolizing justice, entertainment, and awe.' },
      { term: 'Mgba (Traditional Igbo Wrestling)', meaning: 'Spirited arena sport held on swept village sand ("Ilo") testing agility, balance, and sportsmanship to rhythmic flute ("Oja") and drum beats!' },
    ],
    formulas: [
      { label: 'Core Igbo Festival Calendar Formula', expression: 'Ọnwa Asatọ–Iri (Aug–Oct): Iri Ji Ọhụrụ (Harvest)  →  Dry Season (Nov–Jan): Mmanwụ & Mgba  →  Ofala (Monarch’s Homecoming)', notes: 'Wait: Notice "Ijele" (from Anambra) stands up to 15 feet tall and holds UNESCO Intangible Cultural Heritage honour!' },
      { label: 'Mgba Wrestling Fair-Play Equation', expression: 'Oja (Flute Inspiration) + Ekwe / Igba (Drums) + Clean Grip Rules (No Eye/Dirty Strikes)  =  Honourable Victory ("Onye gbara dike")!', notes: 'Lifting an opponent’s back flat onto the arena sand declares a clean fall ("Ọ tụpụrụ ya n’ala")!' },
    ],
    sections: [
      {
        heading: 'Iri Ji Ọhụrụ and Ofala: Thanksgiving, Harvest, and Leadership',
        paragraphs: [
          'Why do entire Igbo communities wait before eating new yams ("Ji ọhụrụ") until Iri Ji day? Practically, premature harvesting spoils small immature tubers and risks food scarcity! Ceremonially, clearing leftover old yams before elders pray over roasted new yam with palm oil teaches gratitude ("Ekele") and patient self-discipline.',
          'During Ofala, the traditional ruler ("Eze / Igwe / Obi") emerges from spiritual reflection, dances gracefully before Ndi Ichie (cabinet chiefs), blesses citizens, and confers chieftaincy honours on upright community builders.',
        ],
      },
      {
        heading: 'Mmanwụ Pageantry and Mgba Arena Sportsmanship',
        paragraphs: [
          'Igbo masquerades ("Mmanwụ") span graceful dancing maidens ("Agbọghọ Mmanwụ"), witty singing puppets ("Ulaga"), fierce warrior figures ("Odogwu"), and the colossal multi-tiered "Ijele" crowned with woven fabric sculptures!',
          'Meanwhile, "Mgba" (wrestling) turns village clearings ("Ilo") into cheering stadiums—accompanied by the haunting wooden flute "Oja" praising champions by name and reminding defeated wrestlers never to harbour bitterness afterward.',
        ],
      },
    ],
    typesList: [
      { name: 'Iri Ji Ọhụrụ (Harvest)', description: 'New Yam thanksgiving banning immature yam eating until feast day.', example: 'Roasted yam + palm oil + prayers ("Isee!").' },
      { name: 'Ofala & Mmanwụ (Royal & Mask Art)', description: 'Monarch’s thanksgiving parade and artistic ancestral masks like UNESCO’s Ijele.', example: 'Ofala Onitsha, Ijele Anambra.' },
      { name: 'Mgba (Wrestling Sport)', description: 'Unarmed traditional sport guided by Oja flute and fair-play elders.', example: 'Ilo village square bouts.' },
    ],
    characteristics: [
      'Deep connection between agricultural calendar (Yam harvest) and civic unity.',
      'Distinct separation between graceful musical masquerades and dangerous aggressive masquerades (modern towns outlaw weapon-wielding violence).',
      'Strong age-grade ("Ọgbọ") organization maintaining peace, security, and road clean-ups.',
      'Homecoming season attracting diaspora sons and daughters back to ancestral towns.',
    ],
    advantages: [
      'Strengthens cultural identity, peaceful recreation, and diaspora charity projects.',
      'Generates thriving tourism and craft revenue for carvers, tailors, and caterers.',
      'Promotes physical fitness and clean sports rivalry through Mgba.',
    ],
    disadvantages: [
      'Unruly youths misusing aggressive masquerades occasionally harass motorists or pedestrians.',
      'Costly hosting expectations can burden households needlessly.',
      'Modern busy calendars shorten traditional multi-day ceremonies.',
    ],
    table: {
      title: 'Signature Igbo Festivals & Cultural Highlights',
      headers: ['Festival / Event', 'Season / Setting', 'Core Purpose & Symbols'],
      rows: [
        ['Iri Ji Ọhụrụ', 'August–October (Harvest)', 'Thank God for yams; enforce mature harvesting'],
        ['Ofala', 'Annual Royal Court', 'Monarch’s thanksgiving, unity & civic honours'],
        ['Ijele Masquerade', 'Dry-season grand festivals', 'Towering UNESCO-listed woven sculptural mask'],
        ['Mgba (Wrestling)', 'Ilo village square', 'Agility, courage, and musical Oja championship'],
      ],
    },
    diagram: {
      title: 'Village Ilo Arena During Mgba & Festivals',
      ascii:
        '       [ Ndi Ichie & Elders (Judges) ]\n' +
        '     /                               \\\n' +
        '  Oja (Flute)  ─▶  [ Sand Ring ]  ◀─  Ekwe / Igba Drums\n' +
        '     \\            Wrestler A vs B     /\n' +
        '       [ Age Grades & Cheering Crowd ]',
      description: 'Community seating, musicians, and judges framing fair traditional wrestling.',
    },
    workedExamples: [
      {
        problem: 'Explain ONE agricultural/practical reason (beyond ritual) why Iri Ji forbids eating new yams early.',
        steps: [
          'Yam tubers need several months underground to reach full weight and starch maturity.',
          'Prohibiting premature digging protects future food security and ensures maximum yield across the whole village.',
        ],
        answer: 'It stops farmers from harvesting immature small tubers early, protecting community food yield and security.',
      },
      {
        problem: 'Name the UNESCO-recognized giant Igbo masquerade and the wooden flute used to inspire wrestlers.',
        steps: [
          'Colossal towering Anambra masquerade = Ijele.',
          'Wooden pitch-talking flute encouraging wrestlers = Oja.',
        ],
        answer: 'Giant masquerade = Ijele; Wrestling flute = Oja.',
      },
    ],
    keyPoints: [
      'Iri Ji Ọhụrụ celebrates yam harvest maturity and communal gratitude.',
      'Ofala showcases royal accountability, dance, and civic awards.',
      'Ijele is Igbo culture’s famous UNESCO-listed towering masquerade.',
      'Mgba (wrestling) promotes fitness, fairness, and respect accompanied by the Oja flute.',
      'Lawful festival safety protects pedestrians and honours genuine peaceful heritage.',
    ],
    topicSummary:
      'Igbo festivals (Iri Ji, Ofala, Mmanwụ) and traditional wrestling (Mgba) foster harvest gratitude, artistic excellence, physical discipline, and communal unity.',
    practiceQuestions: [
      { question: 'What is "Iri Ji Ọhụrụ" translated into English?', options: ['Rain dance', 'New Yam Festival', 'Royal coronation', 'Market day'], answer: 'New Yam Festival', explanation: 'Iri Ji = eating yam; Ọhụrụ = new.' },
      { question: 'Which towering Igbo masquerade holds UNESCO Intangible Cultural Heritage status?', options: ['Ulaga', 'Ijele', 'Oja', 'Ekwe'], answer: 'Ijele', explanation: 'Ijele stands up to 15 feet tall with intricate sculptural cloth tiers.' },
      { question: 'What is "Mgba" in traditional Igbo life?', options: ['Clay pottery', 'Traditional wrestling', 'Basket weaving', 'Moonlight riddle'], answer: 'Traditional wrestling', explanation: 'Mgba tests strength and agility in village arenas.' },
      { question: 'Which musical instrument speaks motivating praises to Igbo wrestlers?', options: ['Piano', 'Oja (wooden flute)', 'Violin', 'Accordion'], answer: 'Oja (wooden flute)', explanation: 'The Oja flute chants warriors’ and wrestlers’ praise names.' },
      { question: 'Who hosts the annual royal "Ofala" celebration?', options: ['School prefect', 'Traditional monarch (Obi / Igwe / Eze)', 'Market sweeper', 'Fisherman'], answer: 'Traditional monarch (Obi / Igwe / Eze)', explanation: 'Ofala marks the traditional ruler’s annual public outing and blessing.' },
      { question: 'Why should unruly youths NEVER carry sticks or threaten passers-by as masquerades?', options: ['Masks are heavy', 'True Mmanwụ upholds peace, entertainment, and lawful order', 'Drums stop working', 'Yams vanish'], answer: 'True Mmanwụ upholds peace, entertainment, and lawful order', explanation: 'Cultural heritage demands civic safety and dignity.' },
    ],
  },
  {
    id: 'ng-igbo-t3-s2',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'Third Term',
    order: 18,
    title: 'Agwa Oma (Moral Character & Respect)',
    summary:
      'Pillars of Igbo ethics ("Agwa Ọma" & "Ezi Omume")—Eziokwu (truth/Ọfọ na Ogu), Nsọpụrụ (respect), Ịrụsi ọrụ ike (diligence), Ịhụnanya (kindness), and rejecting cultism/dishonesty.',
    readMinutes: 16,
    notes: [],
    introduction:
      '"Ezi aha ka ego mma!" ("A good name is better than riches!"). Long before modern laws were printed, Igbo elders raised upright citizens around "Ọfọ na Ogu"—symbols of clean hands, straight truth, hard honest labour, and fierce rejection of theft or oppression!',
    definitions: [
      { term: 'Agwa Ọma / Ezi Omume (Good Character)', meaning: 'Consistent honourable conduct anchored in honesty, courtesy, kindness, and self-control.' },
      { term: 'Eziokwu & Ọfọ na Ogu (Truth & Justice)', meaning: '"Eziokwu bụ ndụ" (Truth is life!)—the sacred Igbo commitment to fairness, clean hands, and defending the innocent.' },
      { term: 'Nsọpụrụ & Nrubeisi (Respect & Obedience)', meaning: 'Humble deference toward parents, teachers, elders, and lawful community rules.' },
      { term: 'Ịrụsi Ọrụ Ike (Hard Work / Industry)', meaning: 'Rejection of laziness ("ume ngwụ")—earning one’s living proudly through study, craft, farming, or trade.' },
      { term: 'Agwa Ọjọọ (Moral Vices)', meaning: 'Harmful habits such as lying ("asi"), stealing ("ohi"), cyber fraud, exam cheating, cultism, and bullying.' },
    ],
    formulas: [
      { label: 'Core Igbo Moral Equation', expression: 'Eziokwu (Truth) + Nsọpụrụ (Respect) + Ịrụsi Ọrụ Ike (Diligence) + Ọfọ (Clean Hands)  =  Ezi Aha (A Good Name)!', notes: 'Wait: Compare "Ezi aha ka ego mma" with "Eziokwu bụ ndụ"—both rank integrity far above dirty wealth!' },
      { label: 'Digital-Age Youth Integrity Rule', expression: 'Reject Ohi (Theft) + Asi (Lies/Fake News) + Exam Cheating + Cultism  →  Protect Future Dignity!', notes: 'Shortcuts destroy long-term trust; honest skill lasts a lifetime!' },
    ],
    sections: [
      {
        heading: 'Four Enduring Igbo Virtues: Truth, Respect, Diligence, Compassion',
        paragraphs: [
          'Igbo culture elevates "Eziokwu" (truth) as life itself: "Eziokwu bụ ndụ". Children learn early that a clean reputation ("ezi aha") opens doors money can never buy! Respect ("nsọpụrụ") begins at home—greeting cheerfully ("Ụtụtụ ọma"), running errands willingly ("nrubeisi"), and yielding seats to elderly visitors.',
          'Diligence ("ịrụsi ọrụ ike") and hospitality ("ile ọbịa") complete the ideal personality: "Onye rụọ, o rie" (Whoever works eats honestly), while "Onye nwere obi ọma" shares kindly with neighbours in distress.',
        ],
      },
      {
        heading: 'Standing Firm Against Modern Traps: Fraud, Cultism, and Cheating',
        paragraphs: [
          'Today’s students confront flashy temptations—examination malpractice ("mpụ ule"), secret cults, cyber fraud, and substance abuse. Igbo ancestral wisdom ("Ọfọ na Ogu" = clean conscience and righteous defence) urges youths never to stain their family’s good name for quick dirty cash.',
          'Remember: "Otu mkpịsị aka rụta mmanụ, o zue ọha ọnụ"—choose honest classmates, report bullying safely, and build skills you can defend proudly anywhere!',
        ],
      },
    ],
    typesList: [
      { name: 'Omume Ọma N’Ụlọ (Home Ethics)', description: 'Obedience, truthfulness, and helping siblings and elderly grandparents.', example: 'Greeting elders first and sharing chores gladly.' },
      { name: 'Omume Ọma N’Ụlọ Akwụkwọ (School)', description: 'Punctuality, honest test writing, neat uniforms, and rejecting cultism.', example: 'Completing homework without copying.' },
      { name: 'Omume Ọma N’Obodo (Civic)', description: 'Public cleanliness, honest trading, and peaceful conflict resolution.', example: 'Returning lost items found in town.' },
    ],
    characteristics: [
      'Deep focus on protecting family good name ("ezi aha").',
      'Justice grounded in "Ọfọ na Ogu" (clear conscience without harming the innocent).',
      'Zero tolerance for stealing ("ohi"), witchcraft/harm, or disrespecting parents.',
      'Emphasis on communal praise of diligent youths ("Nwata kwọọ aka, o soro okenye rie nri").',
    ],
    advantages: [
      'Builds dependable leaders trusted by employers, families, and communities.',
      'Protects students from prison, cult violence, and ruined academic certificates.',
      'Creates peaceful, welcoming classrooms and neighbourhoods.',
    ],
    disadvantages: [
      'Dishonest peers sometimes mock honest students in the short run.',
      'Blind worship of unexplained wealth ("ego") pressures youths toward shortcuts.',
      'Inconsistent adult examples weaken youth trust unless elders model honesty too.',
    ],
    table: {
      title: 'Igbo Virtues (Agwa Ọma) vs Harmful Vices (Agwa Ọjọọ)',
      headers: ['Virtue (Igbo)', 'English Meaning', 'Opposite Vice to Reject'],
      rows: [
        ['Eziokwu', 'Truthfulness / Integrity', 'Asi / Ịgha ụgha (Lying & fraud)'],
        ['Nsọpụrụ', 'Respect for elders & law', 'Mpako / Enweghị nsọpụrụ (Rude arrogance)'],
        ['Ịrụsi ọrụ ike', 'Hard work & perseverance', 'Ume ngwụ (Laziness & get-rich schemes)'],
        ['Obi ebere / Ịhụnanya', 'Compassion & generosity', 'Obi ọjọọ / Anya ukwu (Cruelty & greed)'],
      ],
    },
    diagram: {
      title: 'The Tree of Ezi Aha (Good Reputation)',
      ascii:
        '            [ EZI AHA KA EGO MMA ]\n' +
        '              /       |        \\\n' +
        '      [Eziokwu]   [Nsọpụrụ]   [Ịrụsi Ọrụ Ike]\n' +
        '       Truth       Respect      Hard Work\n' +
        '     ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n' +
        '     Roots: Ọfọ na Ogu (Clean Hands & Justice)',
      description: 'Ethical roots nourishing a respected, lasting good name.',
    },
    workedExamples: [
      {
        problem: 'Explain the Igbo proverb "Nwata kwọọ aka, o soro okenye rie nri" for students.',
        steps: [
          'Literal meaning: When a child washes their hands clean, they earn a seat dining beside elders.',
          'Lesson: Responsible diligence, good manners, and trustworthiness earn young people respect and opportunity among mature leaders!',
        ],
        answer: 'Hard work, honesty, and good manners qualify a young person to share honour with respected elders.',
      },
      {
        problem: 'Translate "Eziokwu bụ ndụ" and "Ezi aha ka ego mma" into English.',
        steps: [
          'Eziokwu = truth; bụ = is; ndụ = life → Truth is life.',
          'Ezi aha = good name; ka = surpasses; ego = money; mma = goodness → A good name is better than money.',
        ],
        answer: '"Truth is life" and "A good name is better than money."',
      },
    ],
    keyPoints: [
      '"Eziokwu bụ ndụ" (Truth is life) and "Ezi aha ka ego mma" (A good name beats wealth).',
      'Agwa Ọma combines truth, respect (Nsọpụrụ), diligence, and kindness.',
      'Ọfọ na Ogu symbolizes clean hands and righteous justice.',
      'Reject exam cheating, cultism, theft ("ohi"), and cyber fraud permanently.',
      'Washing hands metaphorically ("Nwata kwọọ aka...") rewards responsibility.',
    ],
    topicSummary:
      'Igbo moral philosophy (Agwa Ọma) champions truth, clean conscience (Ọfọ na Ogu), respect, and honest hard work above ill-gotten riches.',
    practiceQuestions: [
      { question: 'What does "Eziokwu bụ ndụ" translate to?', options: ['Money is everything', 'Truth is life', 'Night is silent', 'Work is hard'], answer: 'Truth is life', explanation: 'Eziokwu = truth; ndụ = life.' },
      { question: 'Which proverb states that a good name surpasses money?', options: ['Ezi aha ka ego mma', 'Otu mkpịsị aka', 'Ilu bụ mmanụ', 'Egbe bere ugo bere'], answer: 'Ezi aha ka ego mma', explanation: 'Reputation ("ezi aha") outvalues riches ("ego").' },
      { question: 'What do "Ọfọ na Ogu" symbolize in Igbo ethics?', options: ['Market days', 'Clean hands, truth, and righteous justice', 'Traditional dishes', 'Weaving tools'], answer: 'Clean hands, truth, and righteous justice', explanation: 'Holding Ọfọ na Ogu requires guiltless integrity.' },
      { question: 'Translate "Nsọpụrụ".', options: ['Greed', 'Respect / Reverence', 'Anger', 'Laziness'], answer: 'Respect / Reverence', explanation: 'Nsọpụrụ means showing courteous respect.' },
      { question: 'What lesson does "Nwata kwọọ aka, o soro okenye rie nri" teach youths?', options: ['Only wash hands before bed', 'Responsible conduct and diligence win honour among elders', 'Never eat with seniors', 'Avoid chores'], answer: 'Responsible conduct and diligence win honour among elders', explanation: 'Good manners and reliability earn mature privileges.' },
      { question: 'Which vice is "Ume ngwụ"?', options: ['Generosity', 'Laziness', 'Courage', 'Politeness'], answer: 'Laziness', explanation: 'Ume ngwụ denotes sloth/laziness.' },
    ],
  },
  {
    id: 'ng-igbo-t3-s3',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'Third Term',
    order: 19,
    title: 'Ahia na Azumahia (Market Trading)',
    summary:
      'Igbo entrepreneurship ("Azụmahịa"), famous Nigerian Igbo markets (Onitsha, Ariaria Aba, Ogbete), polite price bargaining ("Ego ole?", "Biko belata ya"), Igbo apprenticeship ("Ịgba Bọị"), and honest trade.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Mention major West African commerce—from Onitsha Main Market and Ariaria International Market in Aba to Computer Village—and Igbo enterprise ("Azụmahịa") immediately shines! Behind that global success sits courteous bargaining ("Ahịa ịzụ"), trust, and the world-famous Igbo Apprenticeship System ("Ịgba Bọị / Ịgba Odibo")!',
    definitions: [
      { term: 'Ahịa & Azụmahịa (Market & Commerce)', meaning: 'Organized buying ("ịzụ ahịa") and selling ("ire ahịa") in open village squares, lock-up stalls, or international trade hubs.' },
      { term: 'Onye Ahịa / Onye Nzụ & Onye Nre', meaning: 'Trader/Merchant ("Onye ahịa"), Buyer ("Onye na-azụ ahịa"), and Seller ("Onye na-ere ahịa").' },
      { term: 'Ego Ole Ka Ọ Bụ? (Price Bargaining)', meaning: 'Friendly haggling where buyers ask "Ego ole?" (How much?) and request politely "Biko belata ya ntakịrị!" (Please lower it a bit).' },
      { term: 'Ịgba Bọị / Ịgba Odibo (Igbo Apprenticeship)', meaning: 'Indigenous wealth-sharing mentorship where masters train apprentices for 5–7 years, then settle them ("Ịdu ụlọ / Start-up Capital") to launch rival businesses!' },
      { term: 'Ego (Naịra na Kọbọ)', meaning: 'Nigerian currency counted cleanly in Standard Igbo—Naịra iri ise (₦50), Narị Naịra (₦100), Puku Naịra (₦1,000).' },
    ],
    formulas: [
      { label: 'Polite Igbo Market Dialogue Pattern', expression: '"Ndewo / Nna anyị, ego ole ka ihe a dị?"  →  "Biko belata ya!"  →  "Lee ego gị, daalụ!"', notes: 'Always greet warmly first ("Ndewo / Jisie ike n’ahịa") before touching goods or asking prices!' },
      { label: 'Igbo Apprenticeship Cycle (Ịgba Bọị)', expression: 'Ịbanye Ọrụ (Enrol) → Ịmụ Azụmahịa (5–7 yrs Loyalty & Bookkeeping) → Ndụ / Ịdu (Settlement Seed Capital!)', notes: 'Economists study "Ịgba Bọị" worldwide as one of the finest inclusive poverty-lifting incubators ever built!' },
    ],
    sections: [
      {
        heading: 'How Courteous Bargaining and Honest Measures Work in Igbo Markets',
        paragraphs: [
          'In open Igbo markets rotated on Eke, Orie, Afọ, and Nkwọ schedules—or bustling mega-markets like Onitsha and Aba—prices invite polite dialogue. Asking "Ego ole ka iko garị a dị?" (How much is a cup of garri?) opens friendly negotiation: if the trader says "Naịra narị ise" (₦500), the customer gently smiles: "Ọ dị oke ọnụ! Biko belata ya ruo narị anọ" (Too costly! Kindly reduce to ₦400).',
          'Ethical trade rejects rigged measuring tins ("iko aghụghọ") or hiding bad grains underneath. As traders say, "Ezi azụmahịa na-ebute uru na ntụkwasị obi" (Honest business builds lasting profit and customer trust).',
        ],
      },
      {
        heading: 'The World-Famous Igbo Apprenticeship System ("Ịgba Bọị")',
        paragraphs: [
          'Rather than hoarding monopoly profits alone, established Igbo merchants take younger relatives or town youths ("Nwabọị") into their homes and shops, feeding and mentoring them in supply chains, customer courtesy, and saving ("isusu / akaụntụ").',
          'After faithful service, the master ("Oga") celebrates the apprentice’s "freedom" by paying shop rent and stocking initial goods ("ịdu ya")—multiplying thriving entrepreneurs across every Nigerian market!',
        ],
      },
    ],
    typesList: [
      { name: 'Ahịa Omenala (4-Day Rural)', description: 'Farmers selling yams, palm oil, and vegetables directly.', example: 'Ahịa Eke, Ahịa Nkwọ.' },
      { name: 'Ahịa Mba Ụwa (Mega Hubs)', description: 'Wholesale textiles, leather, electronics, and spare parts.', example: 'Onitsha Main Market, Ariaria (Aba), Ogbete (Enugu).' },
      { name: 'Ịgba Bọị (Apprenticeship)', description: 'Structured multi-year trade mentorship ending in capital settlement.', example: 'Spare-parts, electronics, and textile guilds.' },
    ],
    characteristics: [
      'Warm greeting before price checks builds trust.',
      'Polite negotiation over open wares paired with honest measurement.',
      'Mentorship-driven apprenticeship ("Ịgba Bọị") lifting families out of poverty.',
      'Distinct market leadership ("Onyeisi Ahịa / Nne Ahịa") resolving disputes peacefully.',
    ],
    advantages: [
      'Creates huge employment and self-reliant family enterprises without heavy bank loans.',
      'Keeps prices competitive and accessible for everyday shoppers.',
      'Teaches financial discipline, savings, and persuasive communication early.',
    ],
    disadvantages: [
      'Few unethical masters delay settlement unfairly unless terms are witnessed clearly by elders.',
      'Extended apprenticeship sometimes pulls bright youths away from formal schooling prematurely.',
      'Street hawking and market congestion create traffic hazards in big cities.',
    ],
    table: {
      title: 'Essential Igbo Market Phrases & Vocabulary',
      headers: ['Igbo Phrase / Term', 'English Meaning', 'When Used'],
      rows: [
        ['Ego ole ka ọ dị?', 'How much does it cost?', 'Asking item price'],
        ['Ọ dị oke ọnụ!', 'It is too expensive!', 'Starting friendly bargaining'],
        ['Biko, belata ya.', 'Please reduce the price.', 'Requesting discount politely'],
        ['Ọ dị mma, m ga-azụ ya.', 'Okay, I will buy it.', 'Accepting agreed final price'],
        ['Uru / Mfu', 'Profit / Loss', 'Evaluating daily sales'],
      ],
    },
    diagram: {
      title: 'The "Ịgba Bọị" Wealth-Multiplication Loop',
      ascii:
        '  [ Master (Oga) ] ──teaches & houses──▶ [ Apprentice (Nwabọị) ]\n' +
        '         ▲                                        │\n' +
        '         │                                5–7 Yrs Honest Service\n' +
        '         │                                        ▼\n' +
        '  Mentors New Youth  ◀──becomes New Oga──  [ Settlement Seed Capital ]',
      description: 'Self-sustaining entrepreneurial mentorship engine powering Igbo commerce.',
    },
    workedExamples: [
      {
        problem: 'Translate into polite Igbo: "Good morning! How much is this bag? Please reduce it to ₦2,000."',
        steps: [
          '"Good morning!" = Ụtụtụ ọma!',
          '"How much is this bag?" = Ego ole ka akpa a dị?',
          '"Please reduce it to ₦2,000." = Biko belata ya ruo puku naịra abụọ.',
        ],
        answer: '"Ụtụtụ ọma! Ego ole ka akpa a dị? Biko belata ya ruo puku naịra abụọ."',
      },
      {
        problem: 'State TWO reasons formal written or elder-witnessed agreements strengthen modern "Ịgba Bọị" apprenticeships.',
        steps: [
          '1. They protect the apprentice by clearly stating training duration and settlement expectations.',
          '2. They protect the master by outlining honesty, accountability, and conduct rules.',
        ],
        answer: 'Clear agreements protect the apprentice’s guaranteed settlement and uphold mutual honesty and accountability.',
      },
    ],
    keyPoints: [
      'Ahịa = market; Azụmahịa = commerce/business; ịzụ = to buy; ire = to sell.',
      'Ask price politely: "Ego ole ka ọ dị?" and bargain calmly: "Biko belata ya."',
      'Onitsha Main Market and Ariaria (Aba) rank among Africa’s largest commercial hubs.',
      'Ịgba Bọị (Igbo Apprenticeship) trains youths and funds their startup businesses.',
      'Uru (profit) must always rest on honest measures, never fraud.',
    ],
    topicSummary:
      'Igbo trading combines polite market haggling, major commercial hubs, honest scales, and the transformative "Ịgba Bọị" mentorship system.',
    practiceQuestions: [
      { question: 'What does "Ego ole ka ọ dị?" ask in a market?', options: ['Where is water?', 'How much is it?', 'Who built the stall?', 'What is your name?'], answer: 'How much is it?', explanation: 'Ego ole asks for the price of goods.' },
      { question: 'Translate "Biko belata ya."', options: ['Add two more', 'Wrap it tightly', 'Please reduce the price', 'Keep the change'], answer: 'Please reduce the price', explanation: '"Belata" means lower/reduce.' },
      { question: 'What is "Ịgba Bọị" (Igbo Apprenticeship)?', options: ['Evening wrestling', 'Trade mentorship ending with startup seed settlement', 'Baking bread', 'Fishing competition'], answer: 'Trade mentorship ending with startup seed settlement', explanation: 'Masters train apprentices and equip them to open independent businesses.' },
      { question: 'Which famous leather/shoe and textile market sits in Aba, Abia State?', options: ['Balogun', 'Ariaria International Market', 'Kurmi', 'Bodija'], answer: 'Ariaria International Market', explanation: 'Ariaria in Aba is famed across West Africa for shoes, garments, and trade.' },
      { question: 'What is the opposite of "Uru" (profit)?', options: ['Ego', 'Mfu (Loss)', 'Ahịa', 'Ọnụ'], answer: 'Mfu (Loss)', explanation: 'Uru = profit; Mfu = loss.' },
      { question: 'Which word means "to buy"?', options: ['Ire', 'Ịzụ', 'Iri', 'Ịgba'], answer: 'Ịzụ', explanation: 'Ịzụ = to buy; Ire = to sell.' },
    ],
  },
  {
    id: 'ng-igbo-t3-s4',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'Third Term',
    order: 20,
    title: 'Egwu na Nzụlite (Traditional Music & Dance)',
    summary:
      'Rich Igbo musical instruments ("Ngwa Egwu"—Ekwe, Ogene, Igba, Udu, Oja, Ichaka), famous cultural dances (Atilogwu, Nkpokiti, Egwu Amala, Abigbo), and music’s role in unity and upbringing ("Nzụlite").',
    readMinutes: 16,
    notes: [],
    introduction:
      'Hear the piercing metallic ring of twin "Ogene" gongs, the warm clay-pot bass pulse of "Udu", and high-flying acrobatic leaps of young Atilogwu dancers! Traditional Igbo music ("Egwu Ọdịnala") isn’t just entertainment—it communicates town alerts, teaches history, inspires wrestlers, and shapes agile, confident youths!',
    definitions: [
      { term: 'Ngwa Egwu (Musical Instruments)', meaning: 'Indigenous acoustic instruments crafted from hollowed wood, clay pots, brass/iron gongs, beaded gourds, and goatskin drums.' },
      { term: 'Ekwe & Ikoro (Slit Wooden Drums)', meaning: 'Carved wooden slit drums—portable "Ekwe" for dances/town-crier calls, and giant "Ikoro" beaten only for royal emergencies or great victories.' },
      { term: 'Ogene & Udu (Gong & Clay-Pot Bass)', meaning: 'Twin iron clapperless bell ("Ogene") giving bright syncopation, paired with hollowed clay pot ("Udu") tapped at side hole for deep booming bass!' },
      { term: 'Atilogwu & Nkpokiti (Acrobatic Dances)', meaning: 'World-celebrated Igbo youth dances combining lightning footwork, mid-air somersaults, and tight synchronized flute/drum cues.' },
      { term: 'Egwu Nzụlite (Moral & Work Songs)', meaning: 'Lullabies ("Egwu ụmụaka"), weeding rhythm songs, and choral tales instilling patience, unity, and character.' },
    ],
    formulas: [
      { label: 'Complete Igbo Percussion Ensemble Mix', expression: 'Oja (Talking Flute Melody) + Ogene (Iron Gong Pulse) + Udu (Clay Bass) + Ekwe/Igba (Talking Drums) + Ichaka (Rattle)', notes: 'Notice how every material family participates: Wood (Ekwe/Oja) + Metal (Ogene) + Clay (Udu) + Leather (Igba) + Calabash (Ichaka)!' },
      { label: 'How "Udu" Creates Boom Without Electronics', expression: 'Palm slaps round side hole → Trapped air inside clay pot resonates deeply → Smooth mellow bass thump!', notes: 'Even modern pop musicians worldwide sample the Nigerian Igbo Udu clay-pot sound!' },
    ],
    sections: [
      {
        heading: 'Iconic Igbo Instruments: Ekwe, Ogene, Udu, Oja, and Igba',
        paragraphs: [
          'Every traditional Igbo ensemble blends tonal beauty and rhythm cleanly: the wooden slit drum "Ekwe" (and village giant "Ikoro") produces two sharp pitched notes used by town criers ("Ọkụ Ekwe") before announcements; the iron bell "Ogene" slices crisply across noisy crowds; "Ichaka / Ọyọ" beaded gourds add crisp shimmer.',
          'Meanwhile, "Udu" (a spherical clay water-pot modified with a second side opening) creates warm sub-bass heartbeat, while the carved wooden flute "Oja" sings actual tonal proverbs and dancers’ praise names ("Egwuegwu" cues)!',
        ],
      },
      {
        heading: 'Celebrated Igbo Dances and Music’s Role in Child Upbringing',
        paragraphs: [
          'Dances showcase regional personality: Atilogwu ("Does it have magic?!") thrills spectators with daring flips led by Oja whistles; Nkpokiti from Umunze showcases muscular precision; riverine Egwu Amala mimics graceful canoe paddling ("amala"); Mbaise’s Abigbo blends witty choral storytelling with lively steps.',
          'From infancy, Igbo lullabies soothe babies ("Nwa m ebezina ákwá!"), farm songs ease tiredness, and cultural dance rehearsals teach children teamwork, timing, and pride in heritage ("Nzụlite ọma").',
        ],
      },
    ],
    typesList: [
      { name: 'Membrane & Slit Drums', description: 'Leather-head Igba and carved wooden Ekwe/Ikoro.', example: 'Ekwe town-crier alerts & Igba dance rhythms.' },
      { name: 'Idiophones & Aerophones', description: 'Ogene iron gong, Udu clay bass, Ichaka rattle, and Oja wooden flute.', example: 'Ogene music ("Ogene Anuka").' },
      { name: 'Regional Traditional Dances', description: 'Atilogwu, Nkpokiti, Egwu Amala, Abigbo, Ohafia War Dance.', example: 'Atilogwu acrobatic leaps.' },
    ],
    characteristics: [
      'Instruments communicate real Igbo tonal words ("Oja" and "Ekwe" speak pitches!).',
      'Strong call-and-response between lead singer ("Onye isi egwu") and chorus.',
      'Acrobatic teamwork synced to subtle changes in Oja flute tempo.',
      'Handcrafted entirely from eco-friendly local wood, clay, iron, gourds, and hide.',
    ],
    advantages: [
      'Builds cardiovascular fitness, balance, discipline, and teamwork among students.',
      'Communicates news and moral warnings playfully through Abigbo/satirical folk songs.',
      'Earns cultural tourism acclaim and preserves priceless Nigerian performing arts.',
    ],
    disadvantages: [
      'Complex acrobatics (Atilogwu/Nkpokiti) risk sprains without warm-ups and safety mats.',
      'Commercial pop dominance lures youths away from learning Oja or Udu craftsmanship.',
      'Excessive midnight outdoor amplification disturbs residential rest if unchecked.',
    ],
    table: {
      title: 'Six Igbo Instruments: Material & Acoustic Role',
      headers: ['Igbo Instrument', 'Material', 'Sound / Cultural Role'],
      rows: [
        ['Ekwe / Ikoro', 'Hollowed wood log', 'Two-tone slit drum for dances & urgent town signals'],
        ['Ogene', 'Forged iron bell', 'Bright metallic rhythm & Ogene music backbone'],
        ['Udu', 'Fired clay pot (2 holes)', 'Deep warm bass percussion'],
        ['Oja', 'Carved soft wood', 'Pitch-speaking flute guiding dancers & wrestlers'],
        ['Igba', 'Wood + stretched goatskin', 'Crisp rhythmic lead drum'],
        ['Ichaka / Ọyọ', 'Gourd netted with beads/seeds', 'Shaken bright rhythmic texture'],
      ],
    },
    diagram: {
      title: 'Acoustic Family of an Igbo Ensemble',
      ascii:
        '           [ OJA (Wood Flute Melody & Cues) ]\n' +
        '            /             |              \\\n' +
        '   [ OGENE (Iron) ]   [ IGBA/EKWE ]   [ UDU (Clay Bass) ]\n' +
        '                        + ICHAKA',
      description: 'Four contrasting acoustic textures combining into rich traditional music.',
    },
    workedExamples: [
      {
        problem: 'Explain how a clay water-pot becomes a musical bass instrument ("Udu").',
        steps: [
          'A potter shapes a round clay vessel with a top neck opening PLUS a second circular hole on its side shoulder.',
          'Slapping the side hole pushes air smoothly in and out through the top opening, creating deep resonant bass tones.',
        ],
        answer: 'Adding a second side hole to a fired clay pot allows a player’s palm to pump air rhythmically for warm bass notes.',
      },
      {
        problem: 'Match these dances to their signature feature: (a) Atilogwu, (b) Egwu Amala, (c) Abigbo.',
        steps: [
          '(a) Atilogwu → Energetic acrobatic leaps & Oja-led footwork.',
          '(b) Egwu Amala → Graceful riverine canoe-paddling motions.',
          '(c) Abigbo → Mbaise choral songs blending satire, storytelling, and dance.',
        ],
        answer: '(a) Acrobatics; (b) Riverine paddle dance; (c) Choral storytelling dance.',
      },
    ],
    keyPoints: [
      'Ekwe (slit wood), Ikoro (giant drum), Ogene (iron bell), Udu (clay bass), Oja (flute), Igba (leather drum), Ichaka (rattle).',
      'Oja and Ekwe imitate Igbo speech tones to send cues and praise names.',
      'Atilogwu and Nkpokiti showcase extraordinary youth acrobatics and teamwork.',
      'Egwu Amala reflects riverine heritage; Abigbo blends witty choral storytelling.',
      'Traditional music nurtures moral upbringing ("Nzụlite"), fitness, and unity.',
    ],
    topicSummary:
      'Igbo music and dance blend wood, iron, clay, and hide instruments with synchronized choreography like Atilogwu and Egwu Amala to entertain, inspire, and educate.',
    practiceQuestions: [
      { question: 'Which Igbo instrument is made from a fired clay pot with two holes?', options: ['Ogene', 'Ekwe', 'Udu', 'Oja'], answer: 'Udu', explanation: 'Udu creates deep resonant bass when its side opening is slapped.' },
      { question: 'What is the giant wooden village slit drum beaten for royal or urgent signals?', options: ['Ikoro', 'Ichaka', 'Atilogwu', 'Amala'], answer: 'Ikoro', explanation: 'Ikoro is the huge ancestral wooden slit drum.' },
      { question: 'Which famous Igbo youth dance features daring mid-air acrobatics?', options: ['Egwu Amala', 'Atilogwu', 'Lullaby', 'Ogene solo'], answer: 'Atilogwu', explanation: 'Atilogwu is celebrated globally for fast footwork and acrobatics.' },
      { question: 'What material is an "Ogene" made from?', options: ['Clay', 'Bamboo', 'Forged iron/metal', 'Animal skin'], answer: 'Forged iron/metal', explanation: 'Ogene is an iron clapperless gong struck with a wooden stick.' },
      { question: 'Which instrument directs Atilogwu dancers using sharp tonal melodies?', options: ['Udu', 'Oja (flute)', 'Ichaka', 'Mkpọ'], answer: 'Oja (flute)', explanation: 'The wooden Oja flute cues leaps and step changes cleanly.' },
      { question: 'What motion does riverine "Egwu Amala" imitate?', options: ['Hammering iron', 'Canoe paddling on water', 'Climbing palm trees', 'Pounding yam'], answer: 'Canoe paddling on water', explanation: 'Amala means canoe paddle in Igbo riverine communities.' },
    ],
  },
  {
    id: 'ng-igbo-t3-s5',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'Third Term',
    order: 21,
    title: 'Mgbanwe Oge (Seasons: Udu Mmiri & Okọchị)',
    summary:
      'Nigeria’s two seasons in Igbo—Udu Mmiri (Rainy Season), Ọkọchị (Dry Season), and Ụgụrụ (Harmattan)—weather vocabulary (anwu, mmiri ozuzo, egbe eluigwe, amụma, ifufe), and seasonal farm duties.',
    readMinutes: 16,
    notes: [],
    introduction:
      'From cool January Harmattan winds ("Ụgụrụ") drying cocoa pods and dusting eyelashes in Nsukka to booming thunderstorms ("Egbe Eluigwe") drenching green yam tendrils during Udu Mmiri, Igbo weather vocabulary captures tropical nature vividly!',
    definitions: [
      { term: 'Udu Mmiri (Rainy / Wet Season)', meaning: 'Lush planting months (roughly April–October) featuring frequent rainfall ("mmiri ozuzo"), thunder ("egbe eluigwe"), and sprouting crops.' },
      { term: 'Ọkọchị (Dry Season)', meaning: 'Bright warm months (roughly November–March) with scorching sun ("anwụ"), dry roads, harvest storage, and bush clearing.' },
      { term: 'Ụgụrụ (Harmattan Wind)', meaning: 'Cool, dry, dusty north-east trade wind blowing inside early Ọkọchị (Dec–Jan), bringing foggy mornings and chapped skin.' },
      { term: 'Amụma & Egbe Eluigwe', meaning: 'Lightning flash ("amụma eluigwe") and booming thunderclap ("egbe eluigwe / égbè igwe") announcing storms.' },
      { term: 'Ifufe & Anwụ (Wind & Sunshine)', meaning: 'Gentle or strong blowing breeze ("ifufe na-efe") and bright sun warmth ("anwụ na-acha").' },
    ],
    formulas: [
      { label: 'Two Main Igbo Seasons Formula', expression: 'Afọ (1 Year)  =  Udu Mmiri (Apr–Oct: Planting)  +  Ọkọchị (Nov–Mar: Harvest & Ụgụrụ Harmattan)', notes: 'Notice how Udu Mmiri feeds streams while Ọkọchị dries harvested yams, pepper, and cassava chips!' },
      { label: 'Exact Weather Verb Pairings', expression: 'Mmiri na-ezo (Rain falls)  |  Anwụ na-acha (Sun shines)  |  Ifufe na-efe (Wind blows)  |  Ụgụrụ na-atụ (Harmattan chills)', notes: 'Remember: Sun uses "na-acha", Rain uses "na-ezo", Harmattan cold uses "na-atụ"!' },
    ],
    sections: [
      {
        heading: 'Comparing Udu Mmiri (Rainy) and Ọkọchị (Dry) Agricultural Rhythms',
        paragraphs: [
          'Every Igbo farmer plans around "Udu Mmiri" and "Ọkọchị": when first April rains soften hard mounds, families plant yam seed ("ịkụ ji"), maize ("ọka"), fluted pumpkin ("ụgụ"), and cocoyam ("ede"). Steady rains nourish green leaves, though floods occasionally wash out poorly drained farms.',
          'Once November brings "Ọkọchị", soil dries crisp, bright sunshine ("anwụ na-acha") cures yams safely on wooden barns ("ọba ji"), sun-dries sliced cassava for Abacha, and clears paths for village Ofala festivals and construction!',
        ],
      },
      {
        heading: 'Harmattan (Ụgụrụ), Storm Safety, and Environmental Care',
        paragraphs: [
          'Between December and January, cool dry Harmattan ("Ụgụrụ") sweeps across Nigeria—parching lips ("ịkpọ nkụ") and spreading fine haze. Families rub shea butter or coconut oil ("ude akị bekee") and guard carefully against accidental dry-grass bushfires ("ọkụ ọhịa").',
          'During heavy Udu Mmiri lightning storms ("amụma"), children unplug sensitive appliances, avoid standing under lone tall trees, and keep neighbourhood gutters clear of plastic trash so rainwater drains safely.',
        ],
      },
    ],
    typesList: [
      { name: 'Udu Mmiri (Wet Season)', description: 'Steady rainstorms supporting yam, maize, and leafy vegetable planting.', example: 'Mmiri ozuzo na-ezo nke ukwuu.' },
      { name: 'Ọkọchị (Dry Season)', description: 'Dry sunny weather ideal for harvesting, curing yams, and moulding blocks.', example: 'Anwụ na-acha n’ehihie.' },
      { name: 'Ụgụrụ (Harmattan)', description: 'Dusty cool morning haze inside Dec–Jan.', example: 'Ụgụrụ na-atụ n’ụtụtụ.' },
    ],
    characteristics: [
      'Two main tropical seasons dividing the calendar year evenly.',
      'Dedicated verbs for each weather event (ezo = fall for rain; acha = shine for sun; efe = blow for wind).',
      'Brief dry break often occurring in August ("Ọkọchị nta / August Break").',
      'Strong tie between seasonal transitions and traditional farming festivals.',
    ],
    advantages: [
      'Reliable seasonal rains feed major staple food production across Southern and Eastern Nigeria.',
      'Sunny Ọkọchị preserves harvests naturally without pricey mechanical dryers.',
      'Cool Harmattan nights offer refreshing break from humid heat.',
    ],
    disadvantages: [
      'Erosion and gully washouts ("mbuze") threaten Eastern slopes during heavy Udu Mmiri.',
      'Dry Ọkọchị bushes catch wildfire easily if carelessly burned.',
      'Harmattan dust aggravates asthma, coughs, and dry skin.',
    ],
    table: {
      title: 'Igbo Weather Terms & Exact Verbs',
      headers: ['Igbo Noun', 'English Meaning', 'Exact Igbo Verb', 'Full Example Sentence'],
      rows: [
        ['Mmiri ozuzo', 'Rainwater', 'na-ezo', 'Mmiri ozuzo na-ezo taa.'],
        ['Anwụ', 'Sun / Sunshine', 'na-acha', 'Anwụ na-acha ike n’ọkọchị.'],
        ['Ifufe', 'Wind / Breeze', 'na-efe', 'Ifufe dị jụụ na-efe.'],
        ['Ụgụrụ', 'Harmattan', 'na-atụ', 'Ụgụrụ na-atụ n’Ọnwa Iri na Abụọ.'],
        ['Amụma / Egbe eluigwe', 'Lightning / Thunder', 'na-egbu / na-agba', 'Amụma na-egbu tupu mmiri ezoo.'],
      ],
    },
    diagram: {
      title: 'Igbo Seasonal Farming Cycle',
      ascii:
        '  NOV – MAR: ỌKỌCHỊ (Dry)               APR – OCT: UDU MMIRI (Wet)\n' +
        '  • Sun-dry Abacha & Pepper             • Mound soil & plant Ji/Ọka/Ugu\n' +
        '  • Cool Ụgụrụ (Dec–Jan)               • Weed farms & guard drains\n' +
        '  • Bush-clear & prep ridges  ────────▶ • Aug–Oct: Iri Ji Ọhụrụ Harvest!',
      description: 'Annual coordination of crop planting, harvest, and weather care.',
    },
    workedExamples: [
      {
        problem: 'Fill each blank with the right Igbo weather verb: (a) Mmiri ______, (b) Anwụ ______, (c) Ifufe ______.',
        steps: [
          'Rain falls → na-ezo (Mmiri na-ezo).',
          'Sun shines → na-acha (Anwụ na-acha).',
          'Wind blows → na-efe (Ifufe na-efe).',
        ],
        answer: '(a) na-ezo, (b) na-acha, (c) na-efe.',
      },
      {
        problem: 'Give ONE major environmental hazard associated with Udu Mmiri in Eastern Nigeria and ONE with Ọkọchị.',
        steps: [
          'Udu Mmiri hazard: Heavy runoff triggering gully erosion ("mbuze") or flooding blocked gutters.',
          'Ọkọchị hazard: Dry vegetation catching uncontrolled bushfires ("ọkụ ọhịa") or dust haze.',
        ],
        answer: 'Udu Mmiri = Erosion/Flooding ("mbuze"); Ọkọchị = Bushfires & Harmattan dust.',
      },
    ],
    keyPoints: [
      'Udu Mmiri = Rainy Season; Ọkọchị = Dry Season; Ụgụrụ = Harmattan.',
      'Mmiri na-ezo (rain falls), Anwụ na-acha (sun shines), Ifufe na-efe (wind blows).',
      'Amụma = lightning; Egbe eluigwe = thunder.',
      'Planting occurs early in Udu Mmiri; crop drying and barn storage take place in Ọkọchị.',
      'Prevent erosion with tree planting and open gutters; prevent bushfires in Ọkọchị.',
    ],
    topicSummary:
      'Igbo seasonal knowledge maps Udu Mmiri (rainy planting), Ọkọchị (sunny harvest/drying), and cool Ụgụrụ (Harmattan) to exact verbs and environmental safety.',
    practiceQuestions: [
      { question: 'What is the Igbo name for the Rainy Season?', options: ['Ọkọchị', 'Udu Mmiri', 'Ụgụrụ', 'Ifufe'], answer: 'Udu Mmiri', explanation: 'Udu Mmiri denotes the wet/rainy season.' },
      { question: 'Complete cleanly: "Anwụ ______ n’ehihie."', options: ['na-ezo', 'na-acha', 'na-atụ', 'na-efe'], answer: 'na-acha', explanation: 'The sun shines ("na-acha"), while rain falls ("na-ezo").' },
      { question: 'What does "Ụgụrụ" mean in English?', options: ['Flood', 'Harmattan cool dusty wind', 'Thunderstorm', 'Rainbow'], answer: 'Harmattan cool dusty wind', explanation: 'Ụgụrụ arrives around Dec–Jan bringing cool dry haze.' },
      { question: 'Which word translates to "Thunder"?', options: ['Amụma', 'Ifufe', 'Egbe eluigwe', 'Anwụ'], answer: 'Egbe eluigwe', explanation: 'Egbe eluigwe = thunder; Amụma = lightning.' },
      { question: 'In which season are yam barns cured and sliced cassava sun-dried for Abacha?', options: ['Peak Udu Mmiri storms', 'Ọkọchị (Dry season)', 'Midnight rain', 'Never'], answer: 'Ọkọchị (Dry season)', explanation: 'Bright Ọkọchị sunshine dries crops quickly without rot.' },
      { question: 'Why should gutters stay free of plastics before Udu Mmiri?', options: ['To hide water', 'To prevent neighbourhood flooding and soil erosion', 'To feed fish', 'To save sun'], answer: 'To prevent neighbourhood flooding and soil erosion', explanation: 'Unblocked drains carry heavy storm water safely away.' },
    ],
  },
  {
    id: 'ng-igbo-t3-s6',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'Third Term',
    order: 22,
    title: 'Ntughari (English ↔ Igbo Translation)',
    summary:
      'Rules of accurate contextual translation ("Ntụgharị")—matching English vs Igbo syntax, possessive/adjective flips, "-rV" & "ga-/na-" tenses, cultural idioms, and loanword spelling ("tebụlụ", "kọmputa").',
    readMinutes: 16,
    notes: [],
    introduction:
      'Want to score full marks on Ntụgharị (Translation) questions without awkward "Igbo-English" tangles? Remember this golden law: translate THOUGHTS and NATURAL IDIOMS, never blind word order! Because English puts adjectives before nouns ("white cloth") while Igbo puts them after ("akwa ọcha"), flipping syntax cleanly is half the magic!',
    definitions: [
      { term: 'Ntụgharị Asụsụ (Translation)', meaning: 'Converting meaning, tense, tone, and cultural intent faithfully between English and Standard Igbo.' },
      { term: 'Ntụgharị Nkịtị / Nke Okwu (Literal Error)', meaning: 'Clumsy word-for-word rendering that breaks Igbo grammar (e.g., translating "my black shoe" as "m ojii akpụkpọ ụkwụ").' },
      { term: 'Ntụgharị Gbadoro Ụkwụ N’Uche (Idiomatic/Contextual)', meaning: 'Rendering idioms and fixed greetings using authentic natural expressions (e.g., "Good morning" → "Ụtụtụ ọma / Ị bọọla chi?").' },
      { term: 'Okwu Mgbazinye (Adapted Loanwords)', meaning: 'Modern English tech/household words reshaped to Igbo vowel rules—e.g., "redio" (radio), "tebụl" / "tebụlụ" (table), "ụgbọala" (native compound preferred over car!).' },
      { term: 'Mgbanwe Usoro Okwu (Syntax Flip)', meaning: 'Reordering English Adj + Noun and Poss + Noun cleanly into Igbo Noun + Adj + Poss.' },
    ],
    formulas: [
      { label: 'Core Syntax Flip Rule (English → Igbo)', expression: 'English: [Poss] + [Size/Colour Adj] + [Noun]   ⟹   Igbo: [Noun] + [Size/Colour Adj] + [Poss]!', notes: 'Example: "My new big red bag"  →  "Akpa m ọhụrụ ukwu uhie" (or "Akpa uhie ukwu ọhụrụ m")!' },
      { label: 'Tense Matching Quick Key', expression: 'is/are + -ing → "na-"  |  will + verb → "ga-"  |  did / -ed → "-rV"  |  did not → "a/e-...-ghị"', notes: 'Always preserve exact tense AND Vowel Harmony ("O riri" vs "Ọ zụrụ")!' },
    ],
    sections: [
      {
        heading: 'Three Big Rules That Prevent Word-for-Word Translation Traps',
        paragraphs: [
          'Rule 1 — Put Nouns First: Never copy English pre-noun adjectives or possessives. "Our wise grandmother" translates as "Nne anyị ochie maara ihe" or "Nne ochie anyị nwere amamihe"—putting Nne ochie before "anyị".',
          'Rule 2 — Check Hyphens & Harmony on Verbs: "They are sweeping the compound" → "Ha na-aza ezi", NOT "Ha na aza". "He did not come yesterday" → "Ọ bịaghị ụnyahụ", NOT "Ọ bịa not"!',
        ],
      },
      {
        heading: 'Handling Idioms, Polite Replies, and Modern Vocabulary',
        paragraphs: [
          'Always prefer rich native Igbo compounds before borrowing English words: write "ụlọ ọgwụ" (hospital), "ụgbọ elu" (aeroplane), "ọbá akwụkwọ" (library), "ụlọ akụ" (bank), and "ọkụ latrik / ọkụ" (electricity)!',
          'For polite expressions, don’t force English literalism: "You’re welcome" after "Daalụ" becomes "Ọ dịghị ihe ọ bụ / Ndeewo" (It’s nothing / Pleasure!); "I am hungry" is literally "Agụụ na-agụ m" (Hunger is biting/hunger-ing me!); "I am thirsty" is "Akpịrị na-akpọ m nkụ" (My throat is drying out)!',
        ],
      },
    ],
    typesList: [
      { name: 'Ntụgharị Ahịrịokwu (Sentence Grammar)', description: 'Preserving tense, "-ghị" negation, and noun-first modifiers.', example: '"She will read tomorrow" → "Ọ ga-agụ akwụkwọ echi."' },
      { name: 'Ntụgharị Omenala (Idioms & States)', description: 'Translating hunger, thirst, greetings, and proverbs idiomatically.', example: '"I am hungry" → "Agụụ na-agụ m."' },
      { name: 'Okwu Ọhụrụ (Coined Compounds)', description: 'Creating clear modern compounds from native roots.', example: 'Ụlọ ọgwụ (hospital), Ụlọ akụ (bank).' },
    ],
    characteristics: [
      'Prioritizes natural native Igbo expressions ("Agụụ na-agụ m") over English structures.',
      'Reverses adjective/possessive placement relative to English.',
      'Maintains strict Vowel Harmony and auxiliary hyphens throughout.',
      'Uses creative native compounds (ụgbọ elu = flying vessel/plane) wherever possible.',
    ],
    advantages: [
      'Eliminates stiff, unnatural translations that confuse native readers.',
      'Expands scientific, civic, and business literacy in Igbo.',
      'Deepens understanding of structural grammar in BOTH languages.',
    ],
    disadvantages: [
      'Translating idioms literally produces comical nonsense.',
      'Technical specialist words occasionally lack single universally agreed Igbo equivalents.',
      'Speed-translating often leaves out sub-dots and hyphens.',
    ],
    table: {
      title: 'Idiomatic English ↔ Standard Igbo Translations',
      headers: ['English Expression', 'Literal Trap (AVOID)', 'Natural Igbo Translation'],
      rows: [
        ['I am hungry.', 'M bụ agụụ.', 'Agụụ na-agụ m.'],
        ['I am feeling cold.', 'M bụ oyi.', 'Oyi na-atụ m.'],
        ['Wait a minute!', 'Chere otu minit!', 'Chere ntakịrị / Chere gọdị!'],
        ['Hospital / Library', 'Họspịtụl / Laịbrị', 'Ụlọ ọgwụ / Ọbá akwụkwọ'],
        ['My new white shoes', 'M ọhụrụ ọcha akpụkpọ ụkwụ', 'Akpụkpọ ụkwụ ọcha ọhụrụ m'],
      ],
    },
    diagram: {
      title: 'Four-Step Ntụgharị Accuracy Filter',
      ascii:
        '  [ Source Sentence ] ──▶ Detect Idiom / State ("hungry" → Agụụ)\n' +
        '                              │\n' +
        '                              ▼ Flip Word Order (Noun → Adj → Poss)\n' +
        '                              │\n' +
        '                              ▼ Apply Harmony + Hyphens + Dots  ──▶ [ Output ]',
      description: 'Systematic pipeline turning English prompts into idiomatic Standard Igbo.',
    },
    workedExamples: [
      {
        problem: 'Translate into natural Standard Igbo: "Our diligent mother cooked sweet soup yesterday, and we are eating it today."',
        steps: [
          '"Our diligent mother" = Nne anyị dị uchu (or Nne anyị na-arụsi ọrụ ike).',
          '"cooked sweet soup yesterday" = siri ofe dị ụtọ ụnyahụ.',
          '"and we are eating it today" = anyị na-eri ya taa.',
        ],
        answer: 'Nne anyị dị uchu siri ofe dị ụtọ ụnyahụ, anyị na-eri ya taa.',
      },
      {
        problem: 'Identify native Igbo coined terms for: (a) Aeroplane, (b) Bank, (c) Hospital.',
        steps: [
          '(a) Vessel of the sky = Ụgbọ elu.',
          '(b) House of wealth/money = Ụlọ akụ.',
          '(c) House of medicine = Ụlọ ọgwụ.',
        ],
        answer: '(a) Ụgbọ elu, (b) Ụlọ akụ, (c) Ụlọ ọgwụ.',
      },
    ],
    keyPoints: [
      'Translate meaning and natural idioms, NEVER mechanical English word order.',
      'Place nouns BEFORE adjectives and possessives ("ụlọ ukwu anyị").',
      'Sensations like hunger and cold take the person as object: "Agụụ na-agụ m", "Oyi na-atụ m".',
      'Prefer native coined compounds like "ụlọ ọgwụ", "ọbá akwụkwọ", and "ụgbọ elu".',
      'Always verify hyphens ("na-", "ga-") and sub-dots ("ị, ọ, ụ") on final drafts.',
    ],
    topicSummary:
      'Ntụgharị bridges English and Igbo faithfully by applying noun-first word order, natural idiomatic expressions, native coined compounds, and strict Standard Igbo grammar.',
    practiceQuestions: [
      { question: 'How do you naturally say "I am hungry" in Igbo?', options: ['M bụ agụụ', 'Agụụ na-agụ m', 'M nwere agụụ nke ukwuu', 'Agụụ bụ m'], answer: 'Agụụ na-agụ m', explanation: 'Literally "hunger is troubling/biting me".' },
      { question: 'Translate "our small white house" cleanly.', options: ['anyị nta ọcha ụlọ', 'ụlọ ọcha nta anyị', 'ọcha anyị ụlọ nta', 'nta ụlọ ọcha'], answer: 'ụlọ ọcha nta anyị', explanation: 'Head noun ("ụlọ") precedes colour, size, and possessive.' },
      { question: 'What is the native Igbo compound for "Library"?', options: ['Ụlọ nri', 'Ọbá akwụkwọ', 'Ụlọ egwu', 'Ahịa'], answer: 'Ọbá akwụkwọ', explanation: 'Ọbá akwụkwọ literally means barn/storehouse of books.' },
      { question: 'Translate "Oyi na-atụ m."', options: ['I am angry', 'I am feeling cold', 'I am tall', 'I am eating'], answer: 'I am feeling cold', explanation: 'Oyi = cold; "oyi na-atụ m" expresses feeling chilly.' },
      { question: 'Which Igbo term means "Hospital"?', options: ['Ụlọ ọgwụ', 'Ụlọ akụ', 'Ụlọ elu', 'Ụlọ oriri'], answer: 'Ụlọ ọgwụ', explanation: 'Ọgwụ = medicine; Ụlọ ọgwụ = house of medicine.' },
      { question: 'Which error spoils "Ha na eri nri" during translation?', options: ['Missing hyphen after "na-"', 'Wrong noun', 'Too many dots', 'Missing comma'], answer: 'Missing hyphen after "na-"', explanation: 'Standard Igbo requires "Ha na-eri nri".' },
    ],
  },
  {
    id: 'ng-igbo-t3-s7',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'Third Term',
    order: 23,
    title: 'Edemede (Simple Igbo Composition)',
    summary:
      'Types of Igbo composition ("Edemede"—Akụkọ/Narrative, Nkọwa/Descriptive, Mkparịta ụka/Argumentative, Nkuzi/Expository), outlining ("Nhazi Edemede"), cohesive connectors, and sample paragraphs.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Think of Edemede (Essay Writing) as building a sturdy Igbo house: you start with a foundation outline ("Nhazi"), raise well-linked walls (body paragraphs joined cleanly with "Nke mbụ", "Ọzọ kwa", "Mana", "N’ikpeazụ"), and top the roof with a memorable conclusion and fitting proverb!',
    definitions: [
      { term: 'Edemede (Igbo Composition / Essay)', meaning: 'Structured multi-paragraph writing expressing stories, descriptions, debates, or factual explanations clearly in Standard Igbo.' },
      { term: 'Edemede Akụkọ (Narrative Essay)', meaning: 'Recounting a real or fictional past event ("Ụbọchị m na-agaghị echefu echefu") using clear "-rV" past-tense flow.' },
      { term: 'Edemede Nkọwa (Descriptive Essay)', meaning: 'Painting vivid sensory details of a person, festival, or town ("Obodo m / Nne m") so readers picture the scene.' },
      { term: 'Edemede Mgbagha / Arụmụka (Argumentative)', meaning: 'Debate essay arguing firmly for or against a proposition ("Ndụ n’obodo ukwu ka ndụ n’ime obodo mma") with logical proofs.' },
      { term: 'Njikọ Okwu (Cohesive Transition Markers)', meaning: 'Flow phrases connecting ideas seamlessly: Nke mbụ (First), Ọzọ kwa / Tụkwasị na nke a (Furthermore), Otú ọ dị (However), N’ikpeazụ (Finally).' },
    ],
    formulas: [
      { label: 'Five-Part Edemede Architecture', expression: 'Isiokwu (Centered Title) → Mmalite (Intro + Proverb/Hook) → Ahụ Edemede (3 Clear Body Points) → Mmechi (Conclusion)', notes: 'Always spend 4 minutes sketching 4–5 bullet points in Igbo before writing sentence one!' },
      { label: 'High-Scoring Cohesive Chain', expression: 'Nke mbụ...  →  Ọzọ kwa...  →  Tụkwasị na nke a...  →  Otú ọ dị...  →  N’ikpeazụ / Na nchịkọta...', notes: 'Cohesive linkers make examiner reading effortless and boost organization grades!' },
    ],
    sections: [
      {
        heading: 'How to Tackle Every Major Edemede Question Confidently',
        paragraphs: [
          'In Edemede Akụkọ (Narrative), anchor time and place immediately in Paragraph 1, keep action verbs in crisp past "-rV" tense ("anyị bịara", "m hụrụ"), add one lively dialogue quote, and close with what you learned. In Edemede Nkọwa (Descriptive), organize spatially—outside compound → inside hall → daily activities—using vivid Igbo modifiers.',
          'In Edemede Mgbagha (Debate/Argumentative), greet the chair and judges respectfully ("Onyeisi oche, ndị ikpe..."), state your stand clearly in Paragraph 1 without sitting on the fence, support 3 points with examples, dismantle one opponent point politely ("Otú ọ dị..."), and seal victory with one crisp Ilu!',
        ],
      },
      {
        heading: 'Model Expository Paragraph (Importance of Education — Uru Ịgụ Akwụkwọ)',
        paragraphs: [
          '"Nke mbụ, agụmakwụkwọ na-emepe anya nwa akwụkwọ ma na-akụziri ya ihe ọma na ihe ọjọọ. Ndị nna nna anyị sịrị na ‘Amamihe bụ ike’. Ọzọ kwa, onye gụrụ akwụkwọ nke ọma na-enweta ọrụ dị mma dịka dọkịta, onye nkuzi, maọbụ injinia iji nyere ezinaụlọ ya na obodo ya aka. Na nchịkọta, ọ bụ iwu na nwa ọ bụla ga-agbasi mbọ ike n’ọmụmụ ihe ya."',
          'Notice clean punctuation, hyphenated "na-emepe / na-enweta", harmonious "O/Ọ", one timely proverb, and clear focus!',
        ],
      },
    ],
    typesList: [
      { name: 'Akụkọ (Narrative)', description: 'Past events, exciting trips, or cautionary stories.', example: 'Njem m gara n’Ọnịcha.' },
      { name: 'Nkọwa (Descriptive)', description: 'Portraits of cherished people, markets, or festivals.', example: 'Emume Iri Ji n’obodo m.' },
      { name: 'Mgbagha / Nkuzi (Debate / Expository)', description: 'Persuasive defence or clear cause-and-effect explanation.', example: 'Uru ịkpa anụmanụ / Ọrụ ugbo.' },
    ],
    characteristics: [
      'Clean centered title ("ISIOKWU") echoing the exam question directly.',
      'One focused theme inside each paragraph rather than cramped single-block walls of text.',
      'Smooth transition words linking points logically.',
      'Strict Standard Igbo spelling (no slang or careless English insertions).',
    ],
    advantages: [
      'Builds persuasive writing skills for WAEC, NECO, scholarships, and public speeches.',
      'Integrates grammar, vocabulary, proverbs, and cultural facts in one real task.',
      'Pre-planning an outline prevents writer’s block and off-topic rambling.',
    ],
    disadvantages: [
      'Writing without planning repeats Paragraph 1 points by Paragraph 3.',
      'Sitting on the fence in a debate essay ("Both sides are completely equal") forfeits persuasive marks.',
      'Dropping hyphens ("na agụ") or sub-dots lowers mechanical accuracy scores.',
    ],
    table: {
      title: 'Edemede Types & Signature Igbo Connectors',
      headers: ['Essay Type', 'Primary Focus', 'Recommended Igbo Connectors'],
      rows: [
        ['Akụkọ (Narrative)', 'Sequence of past events', 'N’ụbọchị ahụ... / Mgbe e mechara... / N’ikpeazụ...'],
        ['Nkọwa (Descriptive)', 'Visual & sensory portrait', 'N’ebe ahụ... / N’akụkụ ya... / Ihe na-amasị mmadụ bụ...'],
        ['Mgbagha (Argumentative)', 'Defending one clear motion', 'Onyeisi oche... / Ekwetaghị m... / Nke ka nke...'],
        ['Nkuzi (Expository)', 'Explaining causes & benefits', 'Nke mbụ... / Ọzọ kwa... / Na nchịkọta...'],
      ],
    },
    diagram: {
      title: 'Five-Paragraph Edemede Ladder',
      ascii:
        '  [ ISIOKWU (Title) ]\n' +
        '    ├── Mmalite (Intro + Proverb Hook + Stand)\n' +
        '    ├── Ahụ 1 ("Nke mbụ..." + Example)\n' +
        '    ├── Ahụ 2 ("Ọzọ kwa..." + Evidence)\n' +
        '    ├── Ahụ 3 ("Tụkwasị na nke a..." / Rebuttal)\n' +
        '    └── Mmechi ("Na nchịkọta..." Summary)',
      description: 'Clean paragraph progression from hook through proof to memorable ending.',
    },
    workedExamples: [
      {
        problem: 'Draft a 4-point Igbo outline for an expository essay: "Uru Ọrụ Ugbo Bara N’Ala Anyị" (Benefits of Farming in Our Land).',
        steps: [
          '1. Mmalite: Definition of farming ("ọrụ ugbo") as ancient backbone of food.',
          '2. Nke mbụ: Supplies fresh staples—ji, akpụ, ọka, akwụkwọ nri.',
          '3. Ọzọ kwa: Creates rural jobs and raw materials (palm oil, cocoa, cotton) for factories.',
          '4. Na nchịkọta: Calls on youths and government to support modern farming.',
        ],
        answer: 'Mmalite (intro) → Food supply → Jobs & factory raw materials → Youth encouragement conclusion.',
      },
      {
        problem: 'Translate these three Igbo essay connectors: "Nke mbụ", "Otú ọ dị", "Na nchịkọta".',
        steps: [
          'Nke mbụ = Firstly / First of all.',
          'Otú ọ dị = However / Nonetheless.',
          'Na nchịkọta = In summary / In conclusion.',
        ],
        answer: 'Firstly; However; In conclusion.',
      },
    ],
    keyPoints: [
      'Four Edemede types: Akụkọ (narrative), Nkọwa (descriptive), Mgbagha (argumentative), Nkuzi (expository).',
      'Always draft a 4–5 point outline before writing paragraphs.',
      'In debates, state ONE clear side cleanly in Paragraph 1.',
      'Use connectors: Nke mbụ, Ọzọ kwa, Otú ọ dị, N’ikpeazụ / Na nchịkọta.',
      'Proofread hyphens ("na-", "ga-"), subject harmony ("O/Ọ"), and sub-dots before submitting.',
    ],
    topicSummary:
      'Edemede composition trains clear, structured Igbo writing across stories, descriptions, debates, and explanations using cohesive connectors and accurate grammar.',
    practiceQuestions: [
      { question: 'Which Edemede type argues firmly for or against a debate topic?', options: ['Edemede Akụkọ', 'Edemede Mgbagha / Arụmụka', 'Edemede Nkọwa', 'Akwụkwọ ozi'], answer: 'Edemede Mgbagha / Arụmụka', explanation: 'Mgbagha/Arụmụka means formal debate or argumentation.' },
      { question: 'What does "Na nchịkọta" signal in an essay?', options: ['Beginning of story', 'Summary / Concluding paragraph', 'Greeting a friend', 'Title heading'], answer: 'Summary / Concluding paragraph', explanation: 'Na nchịkọta wraps up your main points cleanly.' },
      { question: 'Translate "Otú ọ dị" when contrasting an opponent’s point.', options: ['First of all', 'However / Nevertheless', 'For example', 'Yesterday'], answer: 'However / Nevertheless', explanation: 'Otú ọ dị introduces a polite contrast or rebuttal.' },
      { question: 'Which section of an essay is "Mmalite"?', options: ['Introduction', 'Conclusion', 'Signature', 'Middle paragraph'], answer: 'Introduction', explanation: 'Mmalite means beginning/introduction.' },
      { question: 'Should a student writing a debate essay declare neutral "both sides equally right"?', options: ['Yes, stay neutral', 'No—take one clear stand and defend it persuasively', 'Write only a poem', 'Skip Paragraph 1'], answer: 'No—take one clear stand and defend it persuasively', explanation: 'Debate essays reward clear, well-defended stance.' },
      { question: 'Which habit prevents off-topic rambling during exams?', options: ['Skipping outlines', 'Drafting a 4-point outline ("Nhazi") first', 'Writing without paragraphs', 'Adding random English'], answer: 'Drafting a 4-point outline ("Nhazi") first', explanation: 'A brief outline keeps every paragraph focused and balanced.' },
    ],
  },
  {
    id: 'ng-igbo-t3-s8',
    levelId: 'sss',
    subjectId: 'ng-igbo',
    term: 'Third Term',
    order: 24,
    title: 'Third Term Igbo Exam Revision',
    summary:
      'Complete annual Standard Igbo consolidation across Terms 1–3: 36 Onwu letters & Vowel Harmony, High/Low/Downstep tones, "-rV" & "na-/ga-" verbs, market days, proverbs, letters, essays, and BECE/WAEC drills.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Well done completing all twenty-four chapters of Standard Igbo! Whether you face BECE, WAEC, NECO, or term exams, this final mastery review pulls all three terms into one razor-sharp checklist—from vowel harmony and tone pairs to Ịwa Ọjị, market days, translation rules, and error-free essay writing.',
    definitions: [
      { term: 'Ntụle Onwu (Orthography Audit)', meaning: 'Verifying all 36 letters, 9 digraphs (ch, gb, gh, gw, kp, kw, nw, ny, sh), sub-dots (ị, ọ, ụ), and over-dot (ṅ).' },
      { term: 'Ndakorịta Ụdaume (Harmony Check)', meaning: 'Ensuring Heavy roots (e, i, o, u) pair with I/O/i-/e- and Light roots (a, ị, ọ, ụ) pair with Ị/Ọ/ị-/a-.' },
      { term: 'Nnyocha Ụdaolu (Tone Discrimination)', meaning: 'Distinguishing minimal pairs cleanly—ákwá (cry), ákwà (cloth), àkwá (egg), àkwà (bed); égbé (hawk), égbè (gun).' },
      { term: 'Omenala & Ilu (Culture & Proverbs)', meaning: 'Connecting Ịwa Ọjị (4 lobes), 4 Market Days (Eke, Orie, Afọ, Nkwọ), Iri Ji, Atilogwu, and Ọfọ na Ogu ethics.' },
      { term: 'Nkwadebe Ule (Exam Strategy)', meaning: 'Reading comprehension prompts carefully, using hyphens on "na-/ga-", and reserving final minutes solely for dot/format inspection.' },
    ],
    formulas: [
      { label: 'Complete Three-Term Igbo Blueprint', expression: 'Term 1 (36 Letters, Greetings, Numbers, Tones, Grammar, Family, Ọjị) + Term 2 (Body, Foods, Dress, Calendar, Proverbs, Tales, Letters) + Term 3 (Festivals, Ethics, Trade, Music, Seasons, Translation, Essays)  =  A1 Mastery!', notes: 'Zero shortcuts—every skill reinforces all others naturally!' },
      { label: 'Final 5-Minute Script Rescue Check', expression: '1. Hyphens ("na-agụ", "ga-esi")  +  2. Dots ("ị, ọ, ụ, ṅ")  +  3. Pronoun Harmony ("O" vs "Ọ")  +  4. Noun-First Adjectives!', notes: 'Wait: Add formal/informal letter checks (1 vs 2 addresses, Isiokwu, Igbo date)!' },
    ],
    sections: [
      {
        heading: 'Ten-Point Rapid Review Before Entering the Exam Hall',
        paragraphs: [
          '1. Alphabet: 36 letters (8 vowels: Heavy e/i/o/u vs Light a/ị/ọ/ụ; 28 consonants including 9 digraphs). 2. Numbers: Base-10 (Otu–Iri, Narị 100, Puku 1,000, Nde 1M; 1st = nke mbụ). 3. Tones: High (´), Low (`), Downstep (ˉ — only right after High!). 4. Grammar: Past "-rV" (riri/zụrụ), ongoing "na-", future "ga-", negative "-ghị", possessives/adjectives AFTER nouns.',
          '5. Culture: 4 Market Days strictly Eke → Orie → Afọ → Nkwọ; 4-lobe Ọjị Igbo = peace; Akwete cloth from Abia; Udu = clay pot bass; Oja = wooden flute; Atilogwu = acrobatic dance; Ịgba Bọị = trade apprenticeship.',
        ],
      },
      {
        heading: 'Integrated Revision Passage & Quick Self-Test',
        paragraphs: [
          'Read carefully: "N’ụbọchị Afọ gara aga, Emeka na nwanne ya nwanyị gara ahịa Eke? Mba—ahịa Afọ! Ha zụrụ ji abụọ, akwụkwọ nri ukwu, na ọjị ibe anọ. Mgbe ha lọtara, nne ha siri ofe oha dị ụtọ, ndị ezinaụlọ wee kpee ekpere tupu ha erie nri. Nna ha sịrị ha: ‘Aka aja aja na-ebute ọnụ mmanụ mmanụ’."',
          'Notice how smoothly market day (Afọ), noun+adjective ("akwụkwọ nri ukwu"), 4-lobe kola ("ibe anọ"), harmony ("o/ha siri"), soup ("ofe oha"), and proverb combine in real Standard Igbo!',
        ],
      },
    ],
    typesList: [
      { name: 'Asụsụ (Phonology & Grammar)', description: 'Abịịdị, vowel harmony, tones, "-rV" verbs, "na-/ga-", translation.', example: 'O dere (Heavy) vs Ọ gụrụ (Light).' },
      { name: 'Edemede & Ozi (Writing)', description: 'Informal/formal letters plus Narrative, Descriptive, Debate, and Expository essays.', example: 'Two addresses + Isiokwu on formal letters.' },
      { name: 'Omenala & Agụmagụ (Culture)', description: 'Ilu proverbs, Akụkọ Ifo, Ịwa Ọjị, Iri Ji, Atilogwu, Ịgba Bọị.', example: 'Eke–Orie–Afọ–Nkwọ; Ijele masquerade.' },
    ],
    characteristics: [
      'Balanced integration of language mechanics, composition layout, and cultural knowledge.',
      'Strict adherence to 1961 Onwu Orthography sub-dots and hyphens.',
      'Active error detection across harmony, word order, and letter formats.',
      'Contextual mastery of idioms and proverbs over dry memorization.',
    ],
    advantages: [
      'Builds total exam confidence across BECE, WAEC, and NECO papers.',
      'Connects classroom grammar cleanly to real Igbo community life.',
      'Prevents easy mechanical accuracy deductions through systematic proofreading.',
    ],
    disadvantages: [
      'Ignoring hyphens or sub-dots turns otherwise brilliant essays into average scripts.',
      'Cramming proverbs without understanding their life lessons fails comprehension prompts.',
      'Mixing home dialect expressions directly into formal essays confuses examiners.',
    ],
    table: {
      title: 'Grand Three-Term Igbo Revision Matrix',
      headers: ['Term', 'Grammar & Orthography Focus', 'Culture & Writing Focus'],
      rows: [
        ['First Term', '36 letters, Vowel Harmony, Numbers (Narị/Puku), Tones, Nouns/Pronouns, Verbs/Adj', 'Greetings (Ị bọọla chi?), Kinship (Ụmụnna/Ada), Breaking Kola (Ịwa Ọjị)'],
        ['Second Term', 'Tonal sets, Harmony in sentences, Hyphens (na-/ga-), Reading (Aghọtaazaa)', 'Body parts, Igbo soups, Isi Agu/Akwete, 4 Market Days & 12 Months, Ilu, Akụkọ Ifo, Letters'],
        ['Third Term', 'Syntax flips in Ntụgharị, Native coined compounds, Cohesive linkers', 'Iri Ji/Ofala/Mgba, Agwa Ọma (Ọfọ na Ogu), Ịgba Bọị Trade, Udu/Oja/Atilogwu, Seasons, Edemede'],
      ],
    },
    diagram: {
      title: 'Final 4-Step Igbo Exam Success Routine',
      ascii:
        '  [1] Plan Essay / Check 1 vs 2 Letter Addresses\n' +
        '          ▼\n' +
        '  [2] Draft in Clean Standard Igbo (Noun → Adj, Harmony, "-rV")\n' +
        '          ▼\n' +
        '  [3] Weave 1–2 Relevant Proverbs ("Ilu") + Connectors\n' +
        '          ▼\n' +
        '  [4] Final Sweep: Sub-Dots (ị, ọ, ụ, ṅ) & Hyphens (na-, ga-)',
      description: 'Repeatable four-step checklist maximizing accuracy across every Igbo exam section.',
    },
    workedExamples: [
      {
        problem: 'Detect and correct THREE errors in this revision sentence: "Ọ riri akwụkwọ ọhụrụ m? No: Ọ dere akpa ojii ukwu m na ahịa unyahu, ha ga abịa echi."',
        steps: [
          'Wait: let’s inspect the actual faulty tokens cleanly: "Ọ dere", "na ahịa"? No, wait "na" as preposition ("in") does NOT take a hyphen! Only verb auxiliary "na-" takes a hyphen ("ga-abịa" DOES need a hyphen!).',
          'Error 1: Verb "de" uses Heavy "e" → change subject "Ọ" to Heavy "O" ("O dere").',
          'Error 2: "unyahu" is missing both sub-dots → "ụnyahụ".',
          'Error 3: Future auxiliary "ga abịa" is missing its mandatory hyphen → "ga-abịa".',
        ],
        answer: 'Corrections: "O dere...", "ụnyahụ", and "ga-abịa" (note preposition "n’ahịa" contracts cleanly or stays "na ahịa" without verb hyphen!).',
      },
      {
        problem: 'Connect each item cleanly: (a) 4-lobe kola, (b) clay pot drum, (c) market day after Orie.',
        steps: [
          '(a) 4-lobe kola (ibe anọ) → symbolizes peace and the 4 market days.',
          '(b) Clay pot bass instrument → Udu.',
          '(c) Day after Orie in Eke–Orie–Afọ–Nkwọ → Afọ.',
        ],
        answer: '(a) Peace / 4 Market Days; (b) Udu; (c) Afọ.',
      },
    ],
    keyPoints: [
      '36 Onwu letters (8 vowels split Heavy e/i/o/u vs Light a/ị/ọ/ụ + 28 consonants).',
      'Always keep "na-" and "ga-" verb auxiliaries hyphenated cleanly.',
      'Order modifiers AFTER nouns ("ụlọ ukwu ọcha anyị").',
      'Four market days always cycle Eke → Orie → Afọ → Nkwọ.',
      'Never submit an exam script without scanning sub-dots (ị, ọ, ụ) and letter format.',
    ],
    topicSummary:
      'Complete three-term Standard Igbo review integrates phonology, harmony, verb morphology, translation, essay/letter mechanics, and rich Igbo heritage.',
    practiceQuestions: [
      { question: 'How many vowel harmony groups exist in Standard Igbo?', options: ['One', 'Two (Heavy e/i/o/u & Light a/ị/ọ/ụ)', 'Four', 'Six'], answer: 'Two (Heavy e/i/o/u & Light a/ị/ọ/ụ)', explanation: 'All 8 Igbo vowels split cleanly into two 4-vowel harmony sets.' },
      { question: 'Which word means "cloth" (High-Low tone)?', options: ['ákwá', 'ákwà', 'àkwá', 'àkwà'], answer: 'ákwà', explanation: 'ákwà = cloth; ákwá = cry; àkwá = egg; àkwà = bed.' },
      { question: 'Translate "Three thousand, four hundred" into Standard Igbo.', options: ['Puku atọ na narị anọ', 'Narị atọ na puku anọ', 'Iri atọ na anọ', 'Nde atọ'], answer: 'Puku atọ na narị anọ', explanation: 'Puku atọ (3,000) + narị anọ (400).' },
      { question: 'Which Igbo season features cool dusty Harmattan ("Ụgụrụ") winds?', options: ['Peak Udu Mmiri', 'Early Ọkọchị (Dec–Jan)', 'Only August', 'Never'], answer: 'Early Ọkọchị (Dec–Jan)', explanation: 'Ụgụrụ blows during early Dry Season (Ọkọchị).' },
      { question: 'Which greeting applies when visiting a hard-working farmer?', options: ['Jisie ike!', 'Ka chi fọ!', 'Ndo!', 'Ààlọ̀!'], answer: 'Jisie ike!', explanation: 'Jisie ike encourages workers kindly.' },
      { question: 'In a formal Igbo letter, where does the recipient’s official address appear?', options: ['Top right above sender', 'Lower left below sender’s address/date', 'After the signature', 'Not needed'], answer: 'Lower left below sender’s address/date', explanation: 'Sender sits top-right; official recipient sits lower-left above the salutation.' },
    ],
  },
];
