import type { ExtraSubjectTopic } from '../../types';

export const ECO_SSS_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'eco-1',
    levelId: 'sss',
    subjectId: 'sss-economics',
    term: 'First Term',
    order: 1,
    title: 'Basic Economic Concepts: Scarcity, Choice, Scale of Preference and Opportunity Cost',
    summary:
      'Lionel Robbins’ definition of Economics, scarcity vs choice, scale of preference, opportunity cost calculations, and Production Possibility Curve (PPC/PPF).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Human desires—better food, smartphones, clean electricity, quality schooling, and healthcare—are endless, whereas land, skilled labour, raw materials, and household cash remain strictly limited. Economics studies how individuals, businesses, and nations allocate scarce resources among competing wants.',
    definitions: [
      { term: 'Economics (Lionel Robbins, 1932)', meaning: 'The social science that studies human behaviour as a relationship between ends (unlimited wants) and scarce means (resources) that have alternative uses.' },
      { term: 'Scarcity', meaning: 'The fundamental economic problem where resources are insufficient relative to unlimited human wants—affecting rich and poor countries alike.' },
      { term: 'Choice', meaning: 'Selecting the most pressing need out of competing wants because limited means cannot satisfy everything simultaneously.' },
      { term: 'Scale of Preference', meaning: 'A ranked list of unsatisfied human wants arranged strictly in descending order of priority—most urgent at the top.' },
      { term: 'Opportunity Cost (Real Cost)', meaning: 'The true economic cost of any choice, measured as the NEXT BEST alternative forgone—NOT the cash spent!' },
    ],
    formulas: [
      { label: 'Causal Chain of Economics', expression: 'Unlimited Wants + Limited Resources ──► Scarcity ──► Scale of Preference ──► Choice ──► Opportunity Cost', notes: 'Wait: free goods like ambient sunlight lack scarcity and carry zero opportunity cost.' },
      { label: 'Marginal Rate of Transformation (PPC Slope)', expression: 'MRT = Units of Good Y Forgone ÷ Units of Good X Gained', notes: 'Concave PPC reflects increasing opportunity cost as resources specialize differently.' },
    ],
    sections: [
      {
        heading: 'Scale of Preference & Opportunity Cost Mastery',
        paragraphs: [
          'Suppose Tunde holds ₦10,000 and lists wants by urgency: (1) WAEC Textbook ₦6,000, (2) Geometry Set & Shoes ₦4,000, (3) Wristwatch ₦10,000, (4) Cinema Ticket ₦3,500. Buying items (1) and (2) consumes all ₦10,000; his Opportunity Cost is item (3)—the NEXT BEST alternative left unbought—never the sum of all unbought items and never the ₦10,000 cash itself!',
          'Similarly, for a government choosing between building a Rural Hospital and repaving an Airport Runway with ₦5 billion, building the Hospital carries an Opportunity Cost equal to the forgone Airport Runway.',
        ],
      },
      {
        heading: 'The Production Possibility Curve (PPC / PPF)',
        paragraphs: [
          'A Production Possibility Curve graphs maximum combinations of two goods (e.g., Yam and Tractors) an economy produces using all available resources and current technology. Points ON the curve indicate full, efficient employment; points INSIDE indicate unemployment, strikes, or idle factories; points OUTSIDE are currently unattainable unless technology advances, new capital accumulates, or skilled labour grows.',
          'Because farm soil suits yam better than factory assembly, shifting more land into tractors requires sacrificing ever larger yam harvests—bowing the PPC outward (concave to origin) by the Law of Increasing Opportunity Cost.',
        ],
      },
    ],
    typesList: [
      { name: 'Microeconomics vs Macroeconomics', description: 'Micro studies individual households, prices, and firms; Macro studies national inflation, unemployment, and GDP.', example: 'Rice price (Micro) vs Nigerian GDP growth (Macro).' },
      { name: 'Positive vs Normative Economics', description: 'Positive deals with testable facts ("is"); Normative states value judgments ("ought/should").', example: 'Raising VAT lowers quantity demanded (Positive); Government should cut VAT (Normative).' },
      { name: 'Economic Goods vs Free Goods', description: 'Economic goods carry scarcity and price; Free goods exist abundantly without cost.', example: 'Bottled water (Economic) vs open sea air (Free).' },
    ],
    characteristics: [
      'Human wants are insatiable, recurring, competitive, and vary across time and income',
      'Resources (land, labour, capital, enterprise) are limited and possess alternative uses',
      'Scarcity affects billionaires and developing nations alike (never confuse scarcity with temporary market shortage!)',
      'Outward PPC shift signals genuine economic growth',
    ],
    advantages: [
      'Scale of preference prevents impulse spending and focuses scarce budgets on essentials',
      'Opportunity-cost thinking stops governments from wasting billions on prestige white-elephant projects',
      'PPC visualizes trade-offs, unemployment, and technological progress clearly',
    ],
    disadvantages: [
      'Ignoring scale of preference traps households in debt on luxuries before basic needs',
      'Confusing money cost with true opportunity cost misprices unpaid family labour or state land',
      'Static PPC ignores sudden supply shocks like floods or power outages',
    ],
    table: {
      title: 'Production Possibility Schedule (Rice vs Tractors)',
      headers: ['Combination', 'Rice (000 tonnes)', 'Tractors (000 units)', 'Opportunity Cost of +1k Tractors'],
      rows: [
        ['A', '100', '0', '—'],
        ['B', '90', '1', '10k tonnes Rice'],
        ['C', '70', '2', '20k tonnes Rice'],
        ['D', '40', '3', '30k tonnes Rice'],
        ['E', '0', '4', '40k tonnes Rice (Increasing OC!)'],
      ],
    },
    diagram: {
      title: 'Production Possibility Curve (PPC)',
      ascii: `  Rice ^
       |\\
    100| A ●
     70|   \\  C ●          ● U (Unattainable now)
       |     \\
       |  ● I  \\
       | (Idle) \\ E
      0└─────────●────► Tractors
       0         4`,
      description: 'Points on AE achieve full efficiency; I inside shows idle resources; U outside requires growth.',
    },
    workedExamples: [
      {
        problem: 'With 10 hectares of land, a farmer can earn ₦1.2M from Cocoa, ₦950,000 from Oil Palm, or ₦700,000 from Maize. He chooses Cocoa. What is his opportunity cost?',
        steps: [
          'List alternatives forgone: Oil Palm (₦950,000) and Maize (₦700,000).',
          'Opportunity cost is strictly the SINGLE NEXT BEST alternative forgone (not the sum of both!).',
        ],
        answer: 'Oil Palm worth ₦950,000.',
      },
      {
        problem: 'Moving from PPC point (50 textiles, 200 maize) to (60 textiles, 170 maize), calculate the opportunity cost per additional unit of textiles.',
        steps: [
          'Extra textiles gained = 60 − 50 = 10 units.',
          'Maize sacrificed = 200 − 170 = 30 units.',
          'Opportunity cost per unit textile = 30 ÷ 10 = 3 units of maize.',
        ],
        answer: '3 units of maize per unit of textile.',
      },
    ],
    keyPoints: [
      'Lionel Robbins’ definition links unlimited wants with scarce means having alternative uses',
      'Scarcity is permanent across all societies; shortage is temporary below market price',
      'Opportunity cost equals the next best alternative forgone—never money spent',
      'Scale of preference ranks wants from most pressing to least urgent',
      'Points inside PPC show unemployment/inefficiency; outward shifts depict growth',
    ],
    topicSummary:
      'Scarcity forces rational prioritization via a scale of preference, imposing an opportunity cost visible directly along an economy’s Production Possibility Curve.',
    practiceQuestions: [
      { question: 'Who gave the widely accepted scarcity definition of Economics in 1932?', answer: 'Professor Lionel Robbins.', explanation: 'Defined economics around ends vs scarce means with alternative uses.' },
      { question: 'Why is opportunity cost called "real cost"?', answer: 'It measures the actual alternative good or service sacrificed rather than paper money prices.', explanation: 'Money merely serves as the medium of exchange.' },
      { question: 'What does a point strictly INSIDE the Production Possibility Curve signify?', answer: 'Unemployment or inefficient underutilization of available resources.', explanation: 'More of both goods could be produced without sacrifice.' },
      { question: 'Give two factors capable of shifting an entire PPC outward.', answer: 'Technological innovation and discovery of new natural resources (or population/capital growth).', explanation: 'Expands productive capacity.' },
      { question: 'If a student spends 2 hours revising Economics instead of playing football or sleeping (preferred next), what is the opportunity cost?', answer: '2 hours of sleeping (the next best alternative forgone).', explanation: 'Only the highest-valued sacrificed alternative counts.' },
      { question: 'Differentiate Positive Economics from Normative Economics.', answer: 'Positive economics states testable objective facts; normative economics expresses subjective value opinions ("should").', explanation: 'Positive claims can be verified with data.' },
    ],
  },
  {
    id: 'sss-economics-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-economics',
    term: 'First Term',
    order: 2,
    title: 'Basic Tools of Economic Analysis',
    summary:
      'Tables, bar charts, pie charts (360° sectors), line graphs, mean, median, mode, range, and linear demand/supply equations in WAEC Economics.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Paper II Section A of WAEC Economics almost always opens with a compulsory data-response question requiring you to complete tables, calculate pie-chart sector angles, determine mean/median/mode, or plot supply/demand curves cleanly. Fluency with these quantitative tools turns raw economic statistics into rapid insight.',
    definitions: [
      { term: 'Economic Schedule (Table)', meaning: 'A neat rows-and-columns grid presenting numerical relationships (such as Price vs Quantity Demanded) concisely.' },
      { term: 'Pie Chart', meaning: 'A 360° circular diagram dividing total categorical expenditure or exports into proportional sectors: Angle = (Part / Total) × 360°.' },
      { term: 'Bar Chart vs Histogram', meaning: 'Bar charts separate categorical bars with equal gaps; Histograms join continuous class intervals side-by-side without gaps.' },
      { term: 'Arithmetic Mean (x̄)', meaning: 'Sum of all observations divided by count (Σx/N, or Σfx/Σf for frequency tables); sensitive to extreme outliers.' },
      { term: 'Median & Mode', meaning: 'Median is the exact middle value of ORDERED data; Mode is the most frequently occurring value (unaffected by extreme outliers).' },
    ],
    formulas: [
      { label: 'Pie Chart Sector Angle', expression: 'Sector Angle = (Category Value ÷ Total Value) × 360°', notes: 'Always check that all computed sector angles sum cleanly to 360°!' },
      { label: 'Grouped / Frequency Mean', expression: 'x̄ = Σ(f · x) ÷ Σf', notes: 'Divide by Σf (total frequency), NEVER by the number of table rows!' },
      { label: 'Linear Economic Function', expression: 'Q_d = a − bP   (Negative demand slope)   |   Q_s = c + dP   (Positive supply slope)', notes: 'Inverse relationship gives −bP; direct supply relationship gives +dP.' },
    ],
    sections: [
      {
        heading: 'Visual Charts: Pie Charts, Component Bars & Line Graphs',
        paragraphs: [
          'Suppose Nigeria’s ₦180 billion state budget allocates ₦60B to Education, ₦45B to Health, ₦45B to Roads, and ₦30B to Agriculture. Convert to degrees: Education = (60/180)×360° = 120°; Health = 90°; Roads = 90°; Agriculture = 60° (Total = 360°).',
          'Simple bar charts compare discrete totals (cocoa output across states), multiple bar charts place two series side by side (exports vs imports per year), component bar charts stack breakdowns within one bar, and line graphs trace trends over time (annual inflation 2018–2025).',
        ],
      },
      {
        heading: 'Measures of Central Tendency & Spread in Economics',
        paragraphs: [
          'Mean uses every data point, making it ideal for national per-capita income calculations—yet vulnerable if one billionaire distorts a poor village average! Median isolates the true typical household income by ordering scores from lowest to highest first (average the middle two if count N is even).',
          'Mode guides factory shoe or shirt production by pinpointing the single best-selling size. Range (Max − Min) offers the quickest measure of inequality or price volatility.',
        ],
      },
    ],
    typesList: [
      { name: 'Pie Chart', description: 'Proportional shares out of 100% or 360°.', example: 'Federal revenue split by oil vs non-oil tax.' },
      { name: 'Multiple vs Component Bar Chart', description: 'Multiple shows adjacent sub-bars; Component stacks sub-bars to show cumulative total.', example: 'Annual male vs female employment (Multiple).' },
      { name: 'Measures of Central Tendency', description: 'Mean (Σfx/Σf), Median (middle rank), Mode (peak frequency).', example: 'Shoe store stocks heaviest around modal size 42.' },
    ],
    characteristics: [
      'Pie-chart angles must ALWAYS total 360° (or 100% for percentages)',
      'Median requires sorting values in ascending or descending order FIRST',
      'Bar charts maintain equal bar widths and uniform spacing gaps',
      'Mode can have zero modes or multiple modes (bimodal), whereas Mean is unique',
    ],
    advantages: [
      'Charts reveal export dominance and budget shifts far faster than raw ledgers',
      'Median resists distortion from extreme billionaire outliers in income studies',
      'Algebraic functions (Qd = 40 − 2P) allow exact price/quantity forecasting',
    ],
    disadvantages: [
      'Pie charts become unreadable when split into more than 6–7 tiny categories',
      'Mean can mislead badly in skewed wage distributions ("one billionaire walks into a room")',
      'Range ignores every intermediate value between maximum and minimum',
    ],
    table: {
      title: 'Choosing the Right Statistical Average in Economics',
      headers: ['Measure', 'Formula / Rule', 'Best Economic Use', 'Limitation'],
      rows: [
        ['Mean', 'Σfx ÷ Σf', 'Per-capita GDP, overall crop yield', 'Distorted by extreme outliers'],
        ['Median', 'Middle value (sorted)', 'Typical household income / wages', 'Ignores extreme rich/poor gaps'],
        ['Mode', 'Highest frequency value', 'Most popular clothing/shoe size', 'Unreliable if small sample lacks repeats'],
        ['Range', 'Highest − Lowest', 'Quick price fluctuation check', 'Sensitive to just 2 extreme figures'],
      ],
    },
    diagram: {
      title: 'Sample Pie Chart Conversion Pipeline',
      ascii: `  Budget: Educ ₦60B, Health ₦45B, Roads ₦45B, Agric ₦30B (Total = ₦180B)
    Educ:   (60/180) × 360° = 120°   (33.3%)
    Health: (45/180) × 360° =  90°   (25.0%)
    Roads:  (45/180) × 360° =  90°   (25.0%)
    Agric:  (30/180) × 360° =  60°   (16.7%)  ──► Sum = 360° (Verified!)`,
      description: 'Checking that individual angles sum strictly to 360° eliminates arithmetic slips before drawing.',
    },
    workedExamples: [
      {
        problem: 'Daily wages (₦000) of 8 workers are: 4, 6, 6, 8, 10, 12, 14, 20. Calculate the Mean, Median, Mode, and Range.',
        steps: [
          'Mean = (4 + 6 + 6 + 8 + 10 + 12 + 14 + 20) ÷ 8 = 80 ÷ 8 = 10 (₦10,000).',
          'Data is already sorted; N = 8 (even), so Median = average of 4th (8) and 5th (10) terms = (8 + 10)/2 = 9 (₦9,000).',
          'Mode = 6 (₦6,000), appearing twice.',
          'Range = 20 − 4 = 16 (₦16,000).',
        ],
        answer: 'Mean = ₦10,000; Median = ₦9,000; Mode = ₦6,000; Range = ₦16,000.',
      },
      {
        problem: 'A national budget of ₦24 trillion allocates ₦6T to Infrastructure, ₦8T to Debt Service, ₦4T to Education, and ₦6T to Other Sectors. Compute each pie-chart angle.',
        steps: [
          'Infrastructure: (6/24) × 360° = 90°.',
          'Debt Service: (8/24) × 360° = 120°.',
          'Education: (4/24) × 360° = 60°.',
          'Other Sectors: (6/24) × 360° = 90°.',
          'Check sum: 90° + 120° + 60° + 90° = 360°.',
        ],
        answer: '90°, 120°, 60°, and 90°.',
      },
    ],
    keyPoints: [
      'Pie-chart angle = (Category ÷ Total) × 360°; verify total = 360°',
      'Always sort raw numbers before locating the Median',
      'In frequency tables, Mean = Σfx ÷ Σf (divide by sum of frequencies, not row count)',
      'Mode identifies top-selling inventory sizes unaffected by outliers',
      'Negative slope in Qd = a − bP shows price and quantity demanded move oppositely',
    ],
    topicSummary:
      'Economic analysis uses schedules, proportional charts, averages (mean, median, mode), and linear equations to summarize market data accurately.',
    practiceQuestions: [
      { question: 'What sector angle on a pie chart represents 25% of total national exports?', answer: '90°', explanation: '0.25 × 360° = 90°.' },
      { question: 'Find the median of the sorted scores: 12, 15, 19, 25, 30, 40.', answer: '22', explanation: 'Average of middle two (19 and 25) = 44/2 = 22.' },
      { question: 'Given scores 5, 5, 7, 10, 13, find the mean and mode.', answer: 'Mean = 8, Mode = 5', explanation: 'Sum = 40 ÷ 5 = 8; 5 appears most frequently.' },
      { question: 'Which average best resists distortion when one millionaire moves into a small village?', answer: 'Median (or Mode).', explanation: 'The mean rises artificially while the middle household income stays stable.' },
      { question: 'How does a histogram differ visually from a standard bar chart?', answer: 'Histogram rectangles touch continuously with zero gaps because horizontal boundaries represent continuous class intervals.', explanation: 'Bar charts separate discrete categories with gaps.' },
      { question: 'If Qd = 100 − 5P, find quantity demanded when price P = ₦12.', answer: '40 units', explanation: '100 − 5(12) = 100 − 60 = 40.' },
    ],
  },
  {
    id: 'sss-economics-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-economics',
    term: 'First Term',
    order: 3,
    title: 'Theory of Production & Factors',
    summary:
      'Primary/secondary/tertiary production, four factors and their rewards (Land–Rent, Labour–Wages, Capital–Interest, Entrepreneur–Profit), TP/AP/MP, and Law of Diminishing Returns.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Growing cassava, refining crude petrol, baking bread, and teaching Economics in a classroom are ALL forms of Production—because production is not complete until utility reaches the final consumer! Behind every good stand four cooperating factors earning distinct rewards under short-run Diminishing Returns.',
    definitions: [
      { term: 'Production', meaning: 'Any human activity creating goods and services that satisfy human wants (creating utility across form, place, time, and possession).' },
      { term: 'Land', meaning: 'All free gifts of nature (soil, minerals, forests, rivers, sunlight) fixed in total supply; earns RENT.' },
      { term: 'Labour & Capital', meaning: 'Labour is all physical and mental human effort used in production (earns WAGES); Capital is man-made wealth/machinery used to produce further wealth (earns INTEREST).' },
      { term: 'Entrepreneur (Enterprise)', meaning: 'Risk-bearing factor organizing land, labour, and capital into production; earns PROFIT (or bears loss!).' },
      { term: 'Law of Diminishing Returns', meaning: 'In the short run (with at least one fixed factor like land), adding extra units of a variable factor (labour) eventually causes Marginal Product (MP) to decline.' },
    ],
    formulas: [
      { label: 'Average & Marginal Product', expression: 'AP = TP ÷ L   |   MP = ΔTP ÷ ΔL = TPₙ − TPₙ₋₁', notes: 'MP intersects AP strictly at AP’s maximum point!' },
      { label: 'Factor Rewards Summary', expression: 'Land → Rent  |  Labour → Wages  |  Capital → Interest  |  Entrepreneur → Profit', notes: 'Wait: unlike the other three fixed-contract rewards, Profit can be negative (loss)!' },
    ],
    sections: [
      {
        heading: 'Stages of Production & Mobility of Factors',
        paragraphs: [
          'Production moves through three sequential stages: Primary (extractive farming, fishing, mining, forestry), Secondary (manufacturing factories, construction converting raw materials into finished utility), and Tertiary (services—banking, transport, retail shops, healthcare, teaching—delivering goods to consumers). Production ends ONLY when the good reaches the final consumer!',
          'Factors differ in mobility: Labour shows geographical mobility (moving Lagos to Abuja) and occupational mobility (teacher becoming banker), hindered by family ties, language, housing cost, and retraining barriers. Land is geographically IMMOBILE yet occupationally mobile (farm plot converted into school or housing estate).',
        ],
      },
      {
        heading: 'TP, AP, MP and Law of Diminishing Marginal Returns',
        paragraphs: [
          'When a 1-hectare cassava farm (fixed Land) hires workers 1, 2, 3, 4, 5: initially teamwork raises Marginal Product (Stage I: increasing returns, AP rising). Eventually crowding on the fixed hectare sets in (Stage II: MP falls yet stays positive so Total Product still rises toward maximum—the rational production zone!).',
          'Hiring beyond maximum TP enters Stage III where MP turns NEGATIVE and workers get in each other’s way, shrinking total harvest! Note that AP reaches its peak exactly where MP = AP.',
        ],
      },
    ],
    typesList: [
      { name: 'Primary / Secondary / Tertiary', description: 'Extraction → Manufacturing/Construction → Commerce & Direct Services.', example: 'Crude oil drilling → Port Harcourt refining → Petrol tanker delivery.' },
      { name: 'Fixed vs Working Capital', description: 'Fixed lasts across many cycles (tractors, buildings); Working is consumed once (fuel, raw flour, cash for wages).', example: 'Oven (Fixed) vs flour & yeast (Working).' },
      { name: 'Labour Efficiency Drivers', description: 'Education, training, good tools, nutrition, and fair wages boost productivity per worker.', example: 'Skilled mechanic with hydraulic lift outputs 5× faster.' },
    ],
    characteristics: [
      'Production includes distribution, warehousing, and professional services—not factory work alone',
      'Land is geographically fixed ("indestructible original powers of soil") and incurs zero initial human production cost',
      'Entrepreneurship uniquely bears uninsurable business uncertainty',
      'Diminishing returns operates strictly in the SHORT RUN when at least one factor remains fixed',
    ],
    advantages: [
      'Identifying Stage II keeps farmers/factories inside the profitable output zone',
      'Capital accumulation raises labour productivity dramatically across developing economies',
      'Occupational training improves labour mobility, reducing structural unemployment',
    ],
    disadvantages: [
      'Overcrowding fixed farmland or factory floors with excess workers triggers Stage III negative marginal returns',
      'Capital depletion (consuming more than depreciation replacement) shrinks future national output',
      'Immobility of specialized workers traps regions in chronic unemployment',
    ],
    table: {
      title: 'Production Schedule Illustrating Diminishing Returns (Fixed Land = 1 ha)',
      headers: ['Workers (L)', 'Total Product (TP)', 'Average Product (TP/L)', 'Marginal Product (ΔTP)'],
      rows: [
        ['1', '10', '10.0', '10'],
        ['2', '26', '13.0', '16 (Increasing returns)'],
        ['3', '45', '15.0 (Peak AP = MP!)', '19'],
        ['4', '56', '14.0', '11 (Diminishing MP begins)'],
        ['5', '60', '12.0 (Max TP)', '4'],
        ['6', '54', '9.0', '−6 (Negative returns — Stage III)'],
      ],
    },
    diagram: {
      title: 'Three Stages of Short-Run Production (TP, AP, MP)',
      ascii: `  Output ^      ___ TP Peaks at Stage II/III boundary
         |    /     \\
         |   /   AP  \\
         |  /  /\\     (Stage II = Rational Zone: MP > 0, falling)
         | /  /  \\___
        ─┴───/───────\\────► Workers (L)
            MP crosses 0 when TP is Maximum!`,
      description: 'When Marginal Product turns zero, Total Product hits maximum; MP < 0 drags Total Product downward.',
    },
    workedExamples: [
      {
        problem: 'If 4 workers produce Total Product of 80 bags of rice and hiring a 5th worker raises Total Product to 95 bags, find AP at L = 5 and MP of the 5th worker.',
        steps: [
          'AP at 5 workers = TP ÷ L = 95 ÷ 5 = 19 bags/worker.',
          'MP of 5th worker = TP₅ − TP₄ = 95 − 80 = 15 bags.',
        ],
        answer: 'AP = 19 bags; MP = 15 bags.',
      },
      {
        problem: 'Match all four factors of production with their mobility profile and exact economic reward.',
        steps: [
          'Land → Reward: Rent; Geographically immobile, occupationally mobile.',
          'Labour → Reward: Wages/Salaries; Mobile both ways (subject to family/skill limits).',
          'Capital → Reward: Interest; Fixed capital varies in mobility, money capital is highly mobile.',
          'Entrepreneur → Reward: Profit (or Loss); Risk-taking organizer.',
        ],
        answer: 'Land (Rent), Labour (Wages), Capital (Interest), Entrepreneur (Profit).',
      },
    ],
    keyPoints: [
      'Production ends only when goods/services reach the final consumer (including transport/commerce)',
      'Rewards: Land → Rent, Labour → Wages, Capital → Interest, Entrepreneur → Profit',
      'Land is geographically immobile yet occupationally mobile',
      'TP maximizes strictly where MP = 0; AP peaks where MP = AP',
      'Diminishing returns applies ONLY in the short run when at least one factor is fixed',
    ],
    topicSummary:
      'Production creates utility across primary, secondary, and tertiary sectors by uniting four rewarded factors governed by short-run diminishing marginal returns.',
    practiceQuestions: [
      { question: 'At what exact moment is production considered complete in Economics?', answer: 'When goods and services reach the final consumer.', explanation: 'Distribution, storage, and retail create vital place/time utility.' },
      { question: 'State the economic rewards of Capital and Land respectively.', answer: 'Interest (Capital) and Rent (Land).', explanation: 'Labour earns wages and Entrepreneurship earns profit.' },
      { question: 'What happens to Total Product when Marginal Product is positive yet falling?', answer: 'Total Product continues to increase, though at a decreasing rate.', explanation: 'TP only declines after MP becomes negative.' },
      { question: 'When Marginal Product equals zero, what happens to Total Product?', answer: 'Total Product reaches its maximum.', explanation: 'Beyond MP = 0, extra workers reduce total output.' },
      { question: 'Why is Land said to be occupationally mobile yet geographically immobile?', answer: 'An acre cannot be physically moved from Kano to Lagos, yet it can switch uses from farming to a factory or housing.', explanation: 'Fixed physical coordinates vs flexible alternative uses.' },
      { question: 'Differentiate Fixed Capital from Working (Circulating) Capital.', answer: 'Fixed capital assists repeatedly over years (machines, factories); working capital is used up in a single production cycle (raw materials, fuel, wages).', explanation: 'Durability inside the production process.' },
    ],
  },
  {
    id: 'sss-economics-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-economics',
    term: 'First Term',
    order: 4,
    title: 'Division of Labour & Specialization',
    summary:
      'Adam Smith’s pin-factory insight, merits and demerits of specialization, limits ("extent of the market"), and Economies vs Diseconomies of Scale.',
    readMinutes: 15,
    notes: [],
    introduction:
      'A lone tailor cutting cloth, sewing buttons, ironing collars, and delivering finished shirts might sew two shirts a week; a garment workshop where ten specialists each repeat one micro-task turns out hundreds daily! Adam Smith identified Division of Labour as the primary engine driving industrial productivity and economies of scale.',
    definitions: [
      { term: 'Division of Labour', meaning: 'Breaking a complex production process into tiny sequential tasks, assigning each worker or machine to perform one specific step repeatedly.' },
      { term: 'Specialization', meaning: 'Concentration of an individual, firm, or region on producing a narrow good or service where it excels (exchanging surpluses via money).' },
      { term: 'Internal Economies of Scale', meaning: 'Cost savings per unit enjoyed by a growing firm itself as its output rises (bulk discounts, specialized machinery, cheap credit).' },
      { term: 'External Economies of Scale', meaning: 'Cost savings enjoyed by ALL firms clustered inside an industrial zone (shared roads, skilled labour pool, specialized repair shops—e.g., Aba leather, Nnewi auto parts).' },
      { term: 'Diseconomies of Scale', meaning: 'Rising Long-Run Average Cost (LRAC) once a firm grows overly giant due to red tape, slow communication, and worker alienation.' },
    ],
    formulas: [
      { label: 'Adam Smith’s Classic Limit', expression: 'Extent of Division of Labour ∝ Size of the Market', notes: 'Wait: small village markets cannot keep full-time neurosurgeons or specialized car-door plants busy!' },
      { label: 'Economies of Scale Direction', expression: 'Output ↑ ⇒ Long-Run Average Cost (LRAC) ↓ (Internal & External Economies)', notes: 'Beyond Minimum Efficient Scale, bureaucracy pushes LRAC back up (Diseconomies).' },
    ],
    sections: [
      {
        heading: 'Advantages, Disadvantages & Limits of Division of Labour',
        paragraphs: [
          'Division of labour skyrockets output because practice sharpens worker dexterity, zero time is wasted switching tools across workstations, specialized machines replace brute muscle, and employees match natural aptitudes. Adam Smith famously observed ten pin-makers specializing into 18 sub-tasks boosted output from <20 pins each to 4,800 each daily!',
          'Yet downsides loom large: endless repetition causes severe monotony and boredom, loss of holistic craftsmanship, rigid interdependence (if power/cutting stops, the entire line freezes!), and high structural unemployment if demand shifts away from a narrow skill. Its growth is bounded strictly by Market Size, Capital availability, and Nature of work (creative tailoring or bespoke art resists strict assembly lines).',
        ],
      },
      {
        heading: 'Internal vs External Economies and Diseconomies of Scale',
        paragraphs: [
          'As a bakery expands into an industrial bread plant, it unlocks Technical economies (giant automated ovens), Purchasing economies (buying flour by the truckload at discount), Financial economies (lower bank loan interest rates), Managerial economies (hiring specialist accountants), and Risk-bearing economies (multiple brands).',
          'Clustering factories in Aba or Ikeja generates External Economies—trained mechanics, specialized packaging suppliers, and shared industrial transformers benefit every neighbour. Yet over-expansion breeds Internal Diseconomies (coordination gridlock, boardroom remoteness) and External Diseconomies (traffic jams, pollution, skyrocketing factory rents).',
        ],
      },
    ],
    typesList: [
      { name: 'Specialization by Product / Craft', description: 'Entire professions: baker, doctor, shoemaker.', example: 'Community exchange replaces subsistence self-sufficiency.' },
      { name: 'Specialization by Process (Industrial)', description: 'Splitting assembly inside one factory floor.', example: 'Car chassis welding vs painting vs electronics fitting.' },
      { name: 'Regional / Geographic Specialization', description: 'Territories specializing by climate/mineral advantage.', example: 'Kano groundnuts/hides, Ondo cocoa, Niger Delta petrochemicals.' },
    ],
    characteristics: [
      'Practice makes workers faster and minimizes tool-changing downtime',
      'Requires reliable money and transport exchange because specialists no longer feed themselves directly',
      'Large factories spread fixed machine overheads across millions of units (falling unit cost)',
      'LRAC curve takes a smooth U-shape: falling under Economies of Scale, rising under Diseconomies',
    ],
    advantages: [
      'Massive productivity jump lowers consumer retail prices and raises living standards',
      'Facilitates mechanization and mass industrial automation',
      'Regional specialization maximizes comparative climate and mineral endowments',
    ],
    disadvantages: [
      'Boring repetitive tasks reduce worker job satisfaction and pride in craft',
      'One bottleneck department halts every downstream worker along the line',
      'Narrowly trained workers struggle to switch careers if machines replace their micro-task',
    ],
    table: {
      title: 'Internal vs External Economies of Scale',
      headers: ['Dimension', 'Internal Economies', 'External Economies'],
      rows: [
        ['Who Benefits?', 'Single expanding firm itself', 'All firms in the same industry/cluster'],
        ['Curve Effect', 'Movement DOWN along LRAC curve', 'Entire LRAC curve shifts DOWNWARD'],
        ['Examples', 'Bulk buying, automated machines, cheaper bank loans', 'Clustered skilled workers, shared transport, repair hubs'],
        ['Opposite Risk', 'Internal bureaucracy & slow management', 'Cluster congestion, higher rents, talent poaching'],
      ],
    },
    diagram: {
      title: 'U-Shaped Long-Run Average Cost (LRAC)',
      ascii: `  Cost/Unit ^
            |\\        Economies          Diseconomies
            | \\       of Scale            of Scale
            |  \\      (LRAC ↓)            (LRAC ↑)
            |   \\_______________●_______/
            └───────────────────┴──────────► Output
                              MES (Optimal Scale)`,
      description: 'Unit costs fall as scale increases up to Minimum Efficient Scale (MES), then rise if bureaucracy sets in.',
    },
    workedExamples: [
      {
        problem: 'Explain four limits to how far Division of Labour can be pushed in a rural Nigerian town.',
        steps: [
          'Extent of the Market: Small local population cannot buy thousands of identical specialized items daily.',
          'Inadequate Capital & Power: Automated specialized machines require heavy funding and steady electricity.',
          'Nature of the Occupation: Traditional artistry, custom tailoring, and mixed subsistence farming resist rigid assembly-line splitting.',
          'Poor Transport & Exchange Links: Specialists depend on reliable markets to sell surpluses and buy food.',
        ],
        answer: 'Small market size, scarce capital/power, nature of craft services, and weak transport links.',
      },
      {
        problem: 'Identify three types of Internal Economies of Scale a large Nigerian beverage bottler enjoys over a small kiosk.',
        steps: [
          'Bulk Purchasing Economies: Buys sugar, crates, and PET bottles at wholesale discounts.',
          'Technical Economies: High-speed automated bottling lines lower cost per bottle dramatically.',
          'Financial & Marketing Economies: Secures lower-interest corporate loans and spreads nationwide TV ad costs across millions of bottles.',
        ],
        answer: 'Purchasing/bulk discounts, technical automation, financial credit access, and marketing spreads.',
      },
    ],
    keyPoints: [
      'Division of labour splits tasks inside production; Specialization covers crafts, processes, and regions',
      'Limited fundamentally by the Extent of the Market (Adam Smith)',
      'Merits: faster skill, time saved, mechanization; Demerits: monotony, interdependence, unemployment risk',
      'Internal economies lower unit cost via firm size; External via industry clustering',
      'Diseconomies arise when overgrown firms suffer bureaucracy and coordination lag',
    ],
    topicSummary:
      'Division of labour and specialization multiply output up to market limits while internal and external economies of scale trace the U-shaped long-run cost curve.',
    practiceQuestions: [
      { question: 'Who illustrated Division of Labour in 1776 using a pin factory?', answer: 'Adam Smith (in The Wealth of Nations).', explanation: 'Foundational classic of modern economics.' },
      { question: 'State one major factor limiting the degree of Division of Labour.', answer: 'Size (extent) of the market (also availability of capital/technology and nature of good).', explanation: 'Tiny markets cannot absorb mass specialized output.' },
      { question: 'What is "risk-bearing economy of scale"?', answer: 'Large firms diversify across multiple products and markets so one product dip does not bankrupt the firm.', explanation: 'Cushions business shocks effectively.' },
      { question: 'Distinguish Internal from External Economies of Scale.', answer: 'Internal come from a firm’s own expansion; External come from the growth/clustering of the entire industry nearby.', explanation: 'Nnewi/Aba clusters supply classic external economies.' },
      { question: 'State two disadvantages of extreme Division of Labour to the individual worker.', answer: 'Severe boredom/monotony and loss of broad craft skills making re-employment harder.', explanation: 'Risk of structural obsolescence.' },
      { question: 'Why does the Long-Run Average Cost (LRAC) curve turn upward at very huge output?', answer: 'Diseconomies of scale caused by management bureaucracy, communication delays, and waste.', explanation: 'Coordination complexity raises per-unit costs.' },
    ],
  },
  {
    id: 'sss-economics-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-economics',
    term: 'First Term',
    order: 5,
    title: 'Forms of Business Organizations',
    summary:
      'Sole proprietorship, Partnership (Deed & Unlimited Liability), Private vs Public Limited Liability Companies (Shares/Debentures), Cooperatives, and Public Enterprises.',
    readMinutes: 17,
    notes: [],
    introduction:
      'From the neighbourhood barber operating on personal savings to mega-banks and telecom giants listed on the Nigerian Exchange, choosing the right legal business form determines how easily a firm raises capital, who bears debt if it fails, and whether it survives the founder’s death.',
    definitions: [
      { term: 'Sole Proprietorship', meaning: 'A one-owner business (kiosk, salon, pharmacy) keeping all profits yet carrying UNLIMITED personal liability for debts.' },
      { term: 'Partnership', meaning: '2 to 20 persons (max 10 for banking) pooling capital and skills via a Partnership Deed to run a business for profit.' },
      { term: 'Limited Liability', meaning: 'Legal protection capping shareholders’ maximum loss strictly at the amount unpaid on their shares—protecting personal homes and cars.' },
      { term: 'Private vs Public Limited Company (Ltd vs Plc)', meaning: 'Private (2–50 members) bars public share offers and share transfers without consent; Public (min 7, no max) invites public share capital via Prospectus on stock exchanges.' },
      { term: 'Cooperative Society', meaning: 'Voluntary association of members pooling savings/produce democratically ("one member, one vote") for mutual welfare rather than investor profit maximization.' },
    ],
    formulas: [
      { label: 'Membership Caps (Nigerian Law)', expression: 'Sole: 1  |  Partnership: 2–20  |  Private Ltd: 2–50  |  Public Plc: Min 7–Unlimited', notes: 'Wait: single-member Private Ltd permitted under CAMA 2020 updates, though classical WAEC syllabus contrasts 2–50 vs 7–∞.' },
      { label: 'Corporate Incorporation Docs', expression: 'Memorandum of Association (External Rules) + Articles of Association (Internal Rules) ──► Certificate of Incorporation', notes: 'Public Plcs ALSO need a Certificate of Trading before starting operations!' },
    ],
    sections: [
      {
        heading: 'Sole Proprietorship, Partnership & Unlimited Liability Risk',
        paragraphs: [
          'Over 80% of Nigerian businesses are Sole Proprietorships: fast to start, tiny capital, swift decisions, close customer intimacy, and full profit retention. Yet owner death dissolves the business, bank loans stay scarce without collateral, and Unlimited Liability lets creditors seize the owner’s private house if business assets fall short!',
          'Partnerships (governed by a Partnership Deed specifying capital shares, profit splits, salaries, and withdrawal rules) double capital and blend specialist skills (e.g., legal/accounting partners). Yet standard general partners STILL bear joint unlimited liability, and fierce partner quarrels can collapse the firm (note: Sleeping/Limited Partners contribute money without managing and cap liability!).',
        ],
      },
      {
        heading: 'Limited Liability Companies (Ltd vs Plc) & Cooperative Societies',
        paragraphs: [
          'Incorporating a Limited Liability Company creates an artificial legal person separate from its owners: it enjoys Perpetual Succession (surviving shareholder deaths), Limited Liability, and massive capital pooling via Ordinary Shares, Preference Shares, and Debentures (creditors’ fixed-interest loans—debenture holders earn interest first even if profit is zero!).',
          'Private Companies (Ltd) keep control inside trusted families by banning public stock-exchange listing; Public Companies (Plc) raise billions from millions of citizens through public share issues (Prospectus) while publishing audited annual accounts transparently. Meanwhile, Producer/Consumer/Thrift Cooperatives empower small farmers and civil servants democratically ("one person, one vote" regardless of shares held!).',
        ],
      },
    ],
    typesList: [
      { name: 'Ordinary vs Preference Shares', description: 'Ordinary carries voting rights and variable dividends; Preference gets fixed dividend priority before ordinary holders.', example: 'Cumulative preference shares roll unpaid dividends forward.' },
      { name: 'Debentures', description: 'Long-term fixed-interest debt certificates—holders are creditors, NOT owners.', example: 'Paid interest strictly before any shareholder dividend.' },
      { name: 'Cooperative Societies', description: 'Democratic mutual self-help (Thrift & Credit, Agricultural Marketing, Consumer).', example: 'Patronage rebate paid based on member transactions.' },
    ],
    characteristics: [
      'Sole traders and ordinary partners face Unlimited Liability; Limited Company shareholders enjoy Limited Liability',
      'Public Plc must publish annual financial statements and register a Prospectus for public offers',
      'Cooperative voting follows "One Member, One Vote", whereas Plc voting follows "One Share, One Vote"',
      'Memorandum of Association governs external objects/capital; Articles govern internal meetings/directors',
    ],
    advantages: [
      'Sole proprietorship offers instant decision-making, personal motivation, and total confidentiality',
      'Plc raises mega-capital across stock exchanges and enjoys perpetual continuity',
      'Cooperatives shield farmers and workers from loan sharks and middlemen exploitation',
    ],
    disadvantages: [
      'Sole traders and partnerships lack continuity upon owner death and face personal bankruptcy ruin',
      'Plc ownership-vs-management separation risks agency waste and slow board bureaucracy',
      'Cooperatives suffer weak managerial professionalism and poor member repayment discipline',
    ],
    table: {
      title: 'Private Ltd vs Public Plc Comparison',
      headers: ['Feature', 'Private Limited (Ltd)', 'Public Limited (Plc)'],
      rows: [
        ['Maximum Members', '50 members (excluding employees)', 'No upper limit (unlimited)'],
        ['Public Share Offers', 'Prohibited', 'Allowed via Prospectus / NGX Stock Exchange'],
        ['Share Transferability', 'Restricted (requires board consent)', 'Freely transferable on stock market'],
        ['Published Accounts', 'Confidential to members/CAC', 'Mandatory public publication'],
      ],
    },
    diagram: {
      title: 'Corporate Legal Formation & Documents',
      ascii: `  Promoters Draft:
   ├── Memorandum of Association (Objects, Name, Capital, Liability)
   └── Articles of Association (Voting, Directors, Dividends)
         │
         ▼  Submit to CAC
  Certificate of Incorporation (Born as Separate Legal Person!)`,
      description: 'The Corporate Affairs Commission (CAC) brings a company to independent legal life.',
    },
    workedExamples: [
      {
        problem: 'Distinguish between a Share and a Debenture as methods of raising capital for a Public Plc.',
        steps: [
          'Ownership vs Debt: A shareholder is a part-OWNER holding equity; a debenture holder is an external CREDITOR lending money.',
          'Return & Risk: Shareholders earn variable Dividends only when profit is declared; debenture holders receive fixed Interest regardless of profit or loss.',
          'Voting & Liquidation: Ordinary shareholders vote at AGMs; debenture holders have zero AGM vote yet get repaid FIRST if the company liquidates.',
        ],
        answer: 'Shares represent ownership with variable dividends & votes; Debentures represent debt with fixed mandatory interest & priority repayment.',
      },
      {
        problem: 'State four major differences between a Cooperative Society and a Public Limited Company.',
        steps: [
          'Primary Objective: Cooperatives serve member welfare/savings; Plcs maximize shareholder profit.',
          'Voting Power: Cooperatives use "One member, one vote"; Plcs use "One share, one vote".',
          'Surplus Distribution: Cooperatives pay patronage rebates by member participation; Plcs pay dividends proportional to shares owned.',
          'Share Transfer: Cooperative shares cannot trade openly on a stock exchange like Plc shares.',
        ],
        answer: 'Welfare vs profit motive, 1-member-1-vote vs 1-share-1-vote, patronage rebates vs dividends, and non-tradable shares.',
      },
    ],
    keyPoints: [
      'Unlimited liability exposes personal assets in Sole Proprietorships and General Partnerships',
      'Private Ltd caps members at 50 and restricts share transfers; Public Plc lists shares openly',
      'Memorandum of Association covers external scope; Articles cover internal governance',
      'Shares = ownership (variable dividend); Debentures = loan (mandatory fixed interest)',
      'Cooperatives vote "One member, one vote" for mutual self-help',
    ],
    topicSummary:
      'Business units balance decision speed and simplicity (sole traders/partnerships) against limited-liability mega-capital (Ltd/Plc) and member-centred cooperatives.',
    practiceQuestions: [
      { question: 'What does "Limited Liability" protect?', answer: 'Shareholders’ personal assets—limiting business debt loss strictly to the amount invested/unpaid on their shares.', explanation: 'Key safeguard enabling anonymous public stock investment.' },
      { question: 'State the maximum number of partners allowed in a general trading partnership vs banking partnership.', answer: '20 partners maximum generally; 10 maximum in banking.', explanation: 'Statutory partnership cap before requiring corporate incorporation.' },
      { question: 'Which corporate document regulates relations between a company and the outside public?', answer: 'The Memorandum of Association.', explanation: 'Defines company name, address, objects, and authorized capital.' },
      { question: 'Differentiate a Sleeping (Dormant) Partner from an Active Partner.', answer: 'A sleeping partner contributes capital without participating in day-to-day management (and can hold limited liability).', explanation: 'Active partners manage daily operations.' },
      { question: 'Why is a Debenture holder safer than an Ordinary Shareholder during liquidation?', answer: 'Debenture holders are legal creditors entitled to repayment and fixed interest strictly before shareholders receive anything.', explanation: 'Debt claims rank senior to equity claims.' },
      { question: 'What voting rule distinguishes Cooperative Societies from Joint-Stock Plcs?', answer: 'One member, one vote (democratic equality rather than wealth-weighted share voting).', explanation: 'Preserves member-focused governance.' },
    ],
  },
  {
    id: 'sss-economics-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-economics',
    term: 'First Term',
    order: 6,
    title: 'Demand: Law, Curves & Shifts',
    summary:
      'Effective demand, Law of Demand, why curves slope downward, movement along vs shift in demand, Determinants, Joint/Derived/Competitive/Composite demand, and Giffen/Veblen exceptions.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Wishing for a brand-new car means nothing to a car dealer unless you have cash ready to buy! In Economics, Demand requires BOTH willingness AND ability to pay at a given price and time—and separating a movement ALONG the demand curve from a full SHIFT of the curve solves 80% of market-price questions.',
    definitions: [
      { term: 'Effective Demand', meaning: 'Desire for a commodity backed by BOTH willingness AND purchasing power (ability to pay) at a stated price and period.' },
      { term: 'Law of Demand', meaning: 'Ceteris paribus (all other factors held equal), the higher the price of a commodity, the lower the quantity demanded—and vice versa.' },
      { term: 'Movement Along Demand Curve', meaning: 'Extension or contraction in Quantity Demanded caused SOLELY by a change in the commodity’s OWN price.' },
      { term: 'Shift (Change in Demand)', meaning: 'Entire curve sliding rightward (increase) or leftward (decrease) due to non-price factors such as income, tastes, or prices of substitutes.' },
      { term: 'Abnormal (Exceptional) Demand', meaning: 'Rare cases where higher prices elicit higher quantity demanded: Giffen goods, Veblen ostentation (luxuries), fear of future shortages, and speculative shares.' },
    ],
    formulas: [
      { label: 'Demand Function', expression: 'Q_d = f(P, Y, P_related, T, Pop, Expectations)', notes: 'Changing P moves ALONG the curve; changing any non-P determinant SHIFTS the whole curve!' },
      { label: 'Cross-Price Relationships', expression: 'Substitutes (Tea/Coffee): P_tea ↑ ⇒ D_coffee ↑  |  Complements (Car/Petrol): P_petrol ↑ ⇒ D_car ↓', notes: 'Wait: Joint Demand = Complements; Competitive Demand = Substitutes!' },
    ],
    sections: [
      {
        heading: 'Why Demand Slopes Downward & Non-Price Shifters',
        paragraphs: [
          'Three forces explain the Law of Demand: (1) Law of Diminishing Marginal Utility (extra units bring falling satisfaction, so buyers pay less); (2) Substitution Effect (rising beef price drives shoppers toward fish/chicken); and (3) Income Effect (lower food prices stretch a fixed salary to buy more).',
          'Five major non-price shifters move the entire demand curve rightward (more bought at EVERY price) or leftward: Household Income (normal goods rise with income; inferior goods fall!), Prices of Substitutes and Complements, Tastes/Fashion/Advertising, Population size/age mix, and Expectations of imminent price hikes or scarcity.',
        ],
      },
      {
        heading: 'Four Interrelated Demand Types & Abnormal Demand Curves',
        paragraphs: [
          'Distinguish these four exam favourites: (1) Joint/Complementary Demand—goods consumed together (bread & butter, pen & ink); (2) Competitive Demand—close substitutes (Milo vs Bournvita, beef vs mutton); (3) Derived Demand—inputs demanded NOT for themselves but to make final goods (bricklayers, cement, leather needed because houses/shoes are demanded); and (4) Composite Demand—one good wanted for multiple rival uses (crude oil for petrol, plastics, and bitumen; timber for paper and furniture).',
          'Exceptions sloping upward include Giffen Goods (staple bread/garri for ultra-poor families where a price spike wipes out meat budgets so they buy even more staple calories!) and Veblen Goods (luxury Rolex watches or jewellery flaunted purely for status).',
        ],
      },
    ],
    typesList: [
      { name: 'Joint (Complementary) Demand', description: 'Two goods consumed together simultaneously.', example: 'Car and petrol; smartphone and SIM data.' },
      { name: 'Derived Demand', description: 'Demand for raw materials or labour caused by demand for finished output.', example: 'Demand for carpenters rises when housing demand booms.' },
      { name: 'Composite Demand', description: 'Demand for one versatile commodity across several different uses.', example: 'Sugar used for tea, baking, and soft drinks.' },
    ],
    characteristics: [
      'Normal demand curves slope downward left-to-right (inverse relationship between P and Qd)',
      'Own-price change creates Movement Along curve (Extension/Contraction); Non-price factors create Shifts (Increase/Decrease)',
      'Normal good demand rises with higher income; Inferior good demand drops when consumers grow richer',
      'Composite demand means higher soft-drink demand raises sugar price even for home bakers!',
    ],
    advantages: [
      'Separating movements from shifts stops businesses confusing discounts with booming market appetite',
      'Cross-demand elasticity alerts firms to rival price cuts (Competitive Demand)',
      'Derived demand links housing/factory booms straight into youth employment demand',
    ],
    disadvantages: [
      'Confusing "Change in Quantity Demanded" (own price) with "Change in Demand" (curve shift)',
      'Assuming Giffen goods equal ordinary inferior goods (all Giffen goods are inferior, yet very few inferior goods are Giffen!)',
      'Ignoring income distribution shifts when forecasting mass consumer sales',
    ],
    table: {
      title: 'Four Types of Interrelated Demand',
      headers: ['Type', 'Relationship', 'Example', 'Price Spillover Effect'],
      rows: [
        ['Joint (Complementary)', 'Used together', 'Bread & Butter; Phone & Charger', 'P_A ↑ ⇒ D_B ↓'],
        ['Competitive (Substitutes)', 'Serve same need', 'Pepsi & Coca-Cola; Gas & Kerosene', 'P_A ↑ ⇒ D_B ↑'],
        ['Derived Demand', 'Input → Final output', 'Labour/Cement for Houses', 'D_house ↑ ⇒ D_cement ↑'],
        ['Composite Demand', 'Multiple rival uses', 'Crude Oil / Electricity / Land', 'Use 1 ↑ ⇒ P_input ↑ for Use 2'],
      ],
    },
    diagram: {
      title: 'Movement Along Demand vs Outward Shift',
      ascii: `  Price ^                          Price ^
        | ● A                              |    \\ D₁    \\ D₂ (Shift Right:
    P₁  |──\\                              |     \\        \\ Income ↑ / Pop ↑)
    P₂  |───● B (Own Price Fell:           |      \\        \\
        |    \\   Extension A→B)            |       \\        \\
        └─────┴────► Qd                    └────────┴─────────► Qd`,
      description: 'Left: Own-price drop slides along D₁ (A→B). Right: Non-price growth shifts the entire curve D₁ → D₂.',
    },
    workedExamples: [
      {
        problem: 'Explain clearly why a surge in the price of beef increases the demand for fish.',
        steps: [
          'Beef and fish are in Competitive Demand (close protein substitutes).',
          'When beef becomes more expensive, households substitute away from costly beef toward relatively cheaper fish.',
          'Therefore, at every existing price of fish, more fish is demanded—shifting fish’s demand curve rightward.',
        ],
        answer: 'Beef and fish are substitutes (competitive demand), so higher beef prices shift fish demand rightward.',
      },
      {
        problem: 'Classify each pair/scenario as Joint, Competitive, Derived, or Composite Demand: (a) Flour for bread, cakes, and chin-chin; (b) Tea & sugar; (c) Bricklayers for new estates; (d) Butter & margarine.',
        steps: [
          '(a) Flour across three products = Composite Demand.',
          '(b) Tea & sugar consumed together = Joint (Complementary) Demand.',
          '(c) Bricklayers hired because estates are wanted = Derived Demand.',
          '(d) Butter & margarine rivalling on toast = Competitive Demand.',
        ],
        answer: '(a) Composite; (b) Joint; (c) Derived; (d) Competitive.',
      },
    ],
    keyPoints: [
      'Effective demand = Desire + Ability to pay at a given price and time',
      'Own price changes cause movement ALONG the curve; non-price factors SHIFT the curve',
      'Normal goods rise with income; Inferior goods fall as consumers earn more',
      'Derived demand = input demand driven by final good; Composite = one input with rival uses',
      'Giffen and Veblen ostentation goods create rare upward-sloping exceptions',
    ],
    topicSummary:
      'Demand captures price-quantity buying plans across normal, interrelated (joint, competitive, derived, composite), and rare upward-sloping Giffen/Veblen markets.',
    practiceQuestions: [
      { question: 'What turns simple human want into "Effective Demand"?', answer: 'Ability and willingness to pay at a given price and time.', explanation: 'Desire without cash does not move market supply.' },
      { question: 'Distinguish a "change in quantity demanded" from a "change in demand".', answer: 'Quantity demanded changes along the curve due to own-price change; change in demand shifts the entire curve due to non-price factors.', explanation: 'Crucial curve-analysis distinction.' },
      { question: 'Give two examples of commodities with Derived Demand.', answer: 'Factory labour, cement, or iron rods (demanded to produce buildings/goods).', explanation: 'Inputs derived from final consumer appetite.' },
      { question: 'What happens to demand for an Inferior Good when household income rises sharply?', answer: 'Demand decreases (shifts leftward) as buyers switch to superior alternatives.', explanation: 'E.g., switching from basic gari/second-hand items to premium options.' },
      { question: 'Explain a Giffen Good in one sentence.', answer: 'An ultra-basic staple for poor households whose price rise forces them to buy more of it by crowding out costlier foods.', explanation: 'Powerful negative income effect outweighs substitution effect.' },
      { question: 'If the price of printers crashes by 50%, what likely happens to demand for ink cartridges?', answer: 'Demand for ink cartridges increases (shifts rightward).', explanation: 'Printers and ink are in Joint (Complementary) demand.' },
    ],
  },
  {
    id: 'sss-economics-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-economics',
    term: 'First Term',
    order: 7,
    title: 'Supply: Law, Curves & Shifts',
    summary:
      'Effective supply vs stock, Law of Supply, determinants shifting supply curves, Joint and Competitive supply, and backward-bending labour supply.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Warehouses full of hoarded rice do NOT count as Market Supply until owners are actually willing and able to bring bags to market at prevailing prices! Supply mirrors producer profit incentives—sloping upward because higher prices justify extra overtime and higher marginal costs.',
    definitions: [
      { term: 'Supply', meaning: 'Total quantity of a commodity that producers/sellers are willing and able to offer for sale at various prices over a given period (distinct from Stock/hoarded inventory).' },
      { term: 'Law of Supply', meaning: 'Ceteris paribus, the higher the market price, the greater the quantity supplied—because rising prices boost profit margins.' },
      { term: 'Movement Along vs Shift in Supply', meaning: 'Own-price change moves ALONG the curve (extension/contraction); non-price changes (input costs, taxes, subsidies, weather) SHIFT the entire curve left or right.' },
      { term: 'Joint Supply', meaning: 'Two or more distinct outputs inevitably produced together from a single production process (e.g., beef & leather hides; crude petrol & kerosene/bitumen; palm oil & palm kernel).' },
      { term: 'Competitive Supply', meaning: 'Outputs competing for the SAME scarce farm land or factory equipment—raising one reduces supply of the other (e.g., planting yam vs maize on one acre).' },
    ],
    formulas: [
      { label: 'Supply Function & Curve', expression: 'Q_s = c + dP   (+d reflects upward direct price–quantity slope)', notes: 'Taxes increase costs → shift supply LEFT (decrease); Subsidies cut costs → shift supply RIGHT!' },
      { label: 'Joint vs Competitive Spillover', expression: 'Joint (Beef & Hides): P_beef ↑ ⇒ S_hides ↑  |  Competitive (Yam vs Maize): P_yam ↑ ⇒ S_maize ↓', notes: 'Check output relationship carefully so signs stay accurate!' },
    ],
    sections: [
      {
        heading: 'Supply Determinants: Cost, Technology, Taxes & Subsidies',
        paragraphs: [
          'Why do Supply curves shift LEFT (decrease) or RIGHT (increase)? (1) Cost of Inputs—rising diesel, fertilizer, or wage bills shift supply LEFT, cutting output at every price; (2) Technology—improved tractors or AI logistics shift supply RIGHT; (3) Government Policy—indirect taxes (excise/VAT) push unit cost up (shift LEFT), while government Subsidies lower costs (shift RIGHT); (4) Weather & Natural Pests (crucial in Nigerian farming); and (5) Number of Sellers.',
        ],
      },
      {
        heading: 'Special Supply Forms & Fixed/Backward-Bending Exceptions',
        paragraphs: [
          'In Joint Supply, higher cattle slaughter for expensive beef automatically floods tanneries with cheaper cattle hides! Conversely, in Competitive Supply, soaring cocoa prices tempt Ondo farmers to uproot food crops, shrinking food supply.',
          'Exceptions to upward supply include: (1) Perfectly Inelastic (Vertical) fixed-stock supply—like 10 original Ben Enwonwu paintings or fresh morning fish dumped before spoiling regardless of low price; and (2) Backward-Bending Supply Curve of Labour—once hourly wages exceed high comfort thresholds, workers choose extra leisure hours over yet more overtime pay!',
        ],
      },
    ],
    typesList: [
      { name: 'Joint Supply', description: 'By-products generated together automatically.', example: 'Mutton & wool; beef & hides; crude refining fractions.' },
      { name: 'Competitive Supply', description: 'Rival goods sharing one fixed farm plot or factory machine.', example: 'Rice vs cassava on one farm; SUVs vs sedans on one line.' },
      { name: 'Fixed / Backward-Bending Exceptions', description: 'Vertical perishable/antique supply or leisure-seeking high-wage labour.', example: 'Stadium seats (50,000 fixed capacity).' },
    ],
    characteristics: [
      'Stock (stored goods in warehouse) ≥ Supply actually offered at prevailing price',
      'Supply curves normally slope upward left-to-right (direct P–Qs relationship)',
      'Subsidies shift supply rightward; Indirect taxes shift supply leftward',
      'Joint supply transmits positive price boosts across by-products automatically',
    ],
    advantages: [
      'Subsidizing farm inputs boosts national harvest and pulls food prices downward',
      'Distinguishing own-price extensions from input-cost shifts shapes sound industrial policy',
      'Vertical fixed-supply recognition explains skyrocketing urban land rents',
    ],
    disadvantages: [
      'Confusing total stored "Stock" with actual market "Supply"',
      'Ignoring weather lags in agricultural supply (Cobweb crop cycles)',
      'Thinking subsidies increase demand rather than shifting supply rightward',
    ],
    table: {
      title: 'Supply Shifters & Direction of Curve Movement',
      headers: ['Factor Change', 'Impact on Unit Cost / Incentive', 'Supply Curve Direction'],
      rows: [
        ['Input / Diesel Prices Fall', 'Production becomes cheaper', 'Shifts RIGHT (Increase)'],
        ['New Indirect Tax Imposed', 'Raises per-unit seller cost', 'Shifts LEFT (Decrease)'],
        ['Government Subsidy Granted', 'Lowers effective production cost', 'Shifts RIGHT (Increase)'],
        ['Flood / Locust Outbreak', 'Destroys crop yields', 'Shifts LEFT (Decrease)'],
      ],
    },
    diagram: {
      title: 'Upward Supply & Backward-Bending Labour Exception',
      ascii: `  Price ^      / S₁       Wage ^       /   (Bends back: worker
        |     /  / S₂          |      /     buys more LEISURE)
        |    /  / (Subsidy)    |     |
        |   /  /               |    /
        └────────────► Qs      └─────────────► Hours Worked`,
      description: 'Normal goods supply more at higher prices; top-earning workers may eventually reduce hours for leisure.',
    },
    workedExamples: [
      {
        problem: 'Explain what happens to the supply of hides (leather) when beef prices rise sharply due to festival demand.',
        steps: [
          'Beef and cattle hides are in Joint Supply—both come from slaughtering cattle.',
          'Higher beef prices incentivize ranchers and abattoirs to slaughter more cattle (extension along beef supply).',
          'Consequently, more hides are produced automatically at every price—shifting hide supply RIGHTWARD.',
        ],
        answer: 'Hide supply increases (shifts rightward) because beef and hides are in joint supply.',
      },
      {
        problem: 'Distinguish between "Supply" and "Total Stock" using yam harvests.',
        steps: [
          'Total Stock is the entire quantity of harvested yams stored in barns (e.g., 5,000 tubers).',
          'Supply is solely the fraction the farmer actually offers for sale at today’s price (e.g., 1,200 tubers at ₦2,500 each).',
        ],
        answer: 'Stock is total held inventory; Supply is the portion offered for sale at a specific price.',
      },
    ],
    keyPoints: [
      'Supply differs from Stock—only offered quantities count as market supply',
      'Own-price changes move ALONG S; taxes/subsidies/costs/weather SHIFT S',
      'Taxes shift supply LEFT; Subsidies and better tech shift supply RIGHT',
      'Joint supply (beef & hides) moves together; Competitive supply (yam vs maize) trades off',
      'Backward-bending labour supply occurs when high wages tempt workers toward leisure',
    ],
    topicSummary:
      'Supply connects rising market prices to profitable output while tracking cost, tax, subsidy, weather, joint/competitive, and fixed-stock exceptions.',
    practiceQuestions: [
      { question: 'Differentiate "Market Supply" from "Total Stock".', answer: 'Stock is total existing inventory held; supply is the specific quantity offered for sale at a given price and time.', explanation: 'Hoarded goods withheld from sale are not supply.' },
      { question: 'Which way does the supply curve shift when the government removes a fuel/fertilizer subsidy?', answer: 'Leftward (decrease in supply).', explanation: 'Higher effective production cost shrinks output at every price.' },
      { question: 'Give two classic examples of Joint Supply.', answer: 'Beef and hides (leather), or petrol and kerosene/bitumen from crude refining.', explanation: 'Producing one automatically yields the other.' },
      { question: 'Why does the labour supply curve sometimes bend backward at very high wages?', answer: 'High earners reach income targets in fewer hours and substitute toward more leisure ("income effect > substitution effect").', explanation: 'Classic exception to Law of Supply.' },
      { question: 'If maize and cassava compete for the same farmland, what happens to cassava supply when maize price triples?', answer: 'Cassava supply falls (shifts leftward).', explanation: 'Competitive supply reallocates land toward profitable maize.' },
      { question: 'What is the shape of the supply curve for 19th-century antique sculptures or fixed stadium seats?', answer: 'Vertical (perfectly inelastic).', explanation: 'Fixed physical quantity cannot expand when price rises.' },
    ],
  },
  {
    id: 'sss-economics-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-economics',
    term: 'First Term',
    order: 8,
    title: 'Market Equilibrium & Price Mechanism',
    summary:
      'Equilibrium price and quantity (Qd = Qs), clearing excess demand/supply, algebraic equilibrium solving, price ceilings (maximum), and price floors (minimum wage).',
    readMinutes: 17,
    notes: [],
    introduction:
      'How does an open-air Mile 12 tomato market settle onto ₦3,000 per basket without any central computer issuing orders? Whenever buyers demand too much, competition bids prices up; whenever unsold crates rot, sellers slash prices—steering markets naturally toward Equilibrium where Price Mechanism balances wants against supply.',
    definitions: [
      { term: 'Equilibrium Price & Quantity', meaning: 'The unique market-clearing price where Quantity Demanded equals Quantity Supplied (Qd = Qs), leaving zero shortage and zero surplus.' },
      { term: 'Excess Demand (Shortage)', meaning: 'Occurs at any price BELOW equilibrium (Qd > Qs), placing upward pressure on price.' },
      { term: 'Excess Supply (Surplus)', meaning: 'Occurs at any price ABOVE equilibrium (Qs > Qd), forcing sellers to cut prices to clear unsold stock.' },
      { term: 'Maximum Price Legislation (Price Ceiling)', meaning: 'Government legal cap set BELOW equilibrium to help poor consumers (e.g., rent/fuel caps)—often causing persistent shortages, queues, and black markets.' },
      { term: 'Minimum Price Legislation (Price Floor)', meaning: 'Government legal floor set ABOVE equilibrium to protect farmers or workers (Minimum Wage)—creating unsold surpluses or unemployment.' },
    ],
    formulas: [
      { label: 'Equilibrium Condition', expression: 'Q_d = Q_s   ⇒   Solve linear functions for P*, then substitute for Q*', notes: 'Check Q_d(P*) == Q_s(P*) immediately to verify algebra!' },
      { label: 'Price Control Effects', expression: 'Effective Ceiling (P_max < P*) ⇒ Shortage (Qd > Qs)  |  Effective Floor (P_min > P*) ⇒ Surplus (Qs > Qd)', notes: 'Notice a ceiling ABOVE equilibrium or floor BELOW equilibrium has ZERO market bite!' },
    ],
    sections: [
      {
        heading: 'Price Mechanism Functions & Comparative Statics Shifts',
        paragraphs: [
          'In free-market economies, the Price Mechanism answers What, How, and For Whom to produce via signals (rising prices tell firms to expand), incentives (profits reward efficiency), and rationing (scarce goods go to highest bidders).',
          'Predict four classic shift outcomes cleanly: Demand ↑ ⇒ P* ↑ and Q* ↑; Demand ↓ ⇒ P* ↓ and Q* ↓; Supply ↑ ⇒ P* ↓ and Q* ↑; Supply ↓ ⇒ P* ↑ and Q* ↓. If BOTH Demand ↑ and Supply ↑ simultaneously, Quantity DEFINITELY increases, while Price depends on whichever shift is larger!',
        ],
      },
      {
        heading: 'Government Price Controls: Ceilings, Floors & Black Markets',
        paragraphs: [
          'When governments cap petrol or house rents BELOW equilibrium (Price Ceiling), buyers queue eagerly while suppliers withhold output—creating chronic shortages, rationing coupons, bribery ("under-the-table" key money), and illegal Black Markets selling above the official cap!',
          'Conversely, setting Agricultural Price Floors ABOVE equilibrium guarantees farmers healthy income yet leaves warehouses piled with unsold grain surpluses unless government buys the excess buffer stock. Setting Minimum Wage far above market clearing can price low-skilled youths out of formal jobs unless productivity rises.',
        ],
      },
    ],
    typesList: [
      { name: 'Market-Clearing Equilibrium', description: 'Demand intersects Supply cleanly; zero unsold waste or unsatisfied queues.', example: 'Qd = Qs = 500 bags at ₦20,000.' },
      { name: 'Price Ceiling (Maximum Price)', description: 'Legal upper price cap BELOW P* aiding low-income buyers.', example: 'Rent control, fuel cap → Queues & black markets.' },
      { name: 'Price Floor (Minimum Price)', description: 'Legal lower limit ABOVE P* protecting farmers/labour.', example: 'Minimum wage, guaranteed cocoa floor → Surpluses.' },
    ],
    characteristics: [
      'A price ceiling is ONLY binding/effective when fixed STRICTLY BELOW equilibrium P*',
      'A price floor is ONLY binding/effective when fixed STRICTLY ABOVE equilibrium P*',
      'Per-unit indirect taxes shift Supply UP/LEFT, raising consumer equilibrium price and shrinking Q*',
      'Black markets emerge wherever legal price caps suppress equilibrium clearing',
    ],
    advantages: [
      'Free price mechanism allocates millions of goods automatically without costly state rationing boards',
      'Agricultural price floors stabilize rural farmer incomes against harvest price crashes',
      'Temporary emergency price ceilings prevent essential food profiteering during disasters',
    ],
    disadvantages: [
      'Unregulated price mechanism ignores extreme inequality ("luxury pets fed while poor go hungry") and fails on public goods/pollution',
      'Long-term price ceilings breed queues, smuggling, and falling housing/product quality',
      'Excessive price floors burden state budgets buying unsold surplus harvests',
    ],
    table: {
      title: 'Equilibrium Shift Outcomes & Price Controls',
      headers: ['Shock / Policy', 'Effect on P*', 'Effect on Q* / Side Effect'],
      rows: [
        ['Demand Increases (D → Right)', 'Rises (P* ↑)', 'Rises (Q* ↑)'],
        ['Supply Increases (S → Right)', 'Falls (P* ↓)', 'Rises (Q* ↑)'],
        ['Price Ceiling (P_max < P*)', 'Artificially Low', 'Shortage (Qd − Qs) + Black Market'],
        ['Price Floor (P_min > P*)', 'Artificially High', 'Surplus (Qs − Qd) + State Buffer Buying'],
      ],
    },
    diagram: {
      title: 'Market Equilibrium, Surplus & Shortage Zones',
      ascii: `  Price ^  \\ D            / S
        |   \\    Surplus /    <-- P_floor above P* (Qs > Qd)
    P* ─┼──────────●─────     (Equilibrium: Qd = Qs)
        |         / \\
        |        /   \\  Shortage  <-- P_max below P* (Qd > Qs)
        └───────┴─────┴──► Quantity
                Q*`,
      description: 'Prices above P* create surpluses pushing price down; prices below P* create shortages pulling price up.',
    },
    workedExamples: [
      {
        problem: 'Given demand Qd = 120 − 4P and supply Qs = 20 + 6P, find (a) Equilibrium Price and Quantity, and (b) Size of shortage if government fixes maximum price at ₦6.',
        steps: [
          '(a) Set Qd = Qs: 120 − 4P = 20 + 6P ⇒ 100 = 10P ⇒ P* = ₦10.',
          'Substitute P* = 10: Q* = 120 − 4(10) = 80 units (Check: 20 + 6(10) = 80).',
          '(b) At ceiling P = ₦6 (< ₦10): Qd = 120 − 24 = 96; Qs = 20 + 36 = 56.',
          'Shortage (Excess Demand) = Qd − Qs = 96 − 56 = 40 units.',
        ],
        answer: '(a) P* = ₦10, Q* = 80 units   (b) Shortage of 40 units.',
      },
      {
        problem: 'Using the same functions (P* = ₦10, Q* = 80), calculate the surplus if government sets a minimum price floor of ₦13.',
        steps: [
          'At P = ₦13 (> ₦10): Qs = 20 + 6(13) = 98.',
          'Qd = 120 − 4(13) = 120 − 52 = 68.',
          'Surplus = Qs − Qd = 98 − 68 = 30 units.',
        ],
        answer: 'Surplus of 30 units.',
      },
    ],
    keyPoints: [
      'Equilibrium occurs strictly where Qd = Qs with zero shortage or surplus',
      'Binding Price Ceiling sits BELOW P* and causes Shortages, Queues, and Black Markets',
      'Binding Price Floor sits ABOVE P* and causes Unsold Surpluses',
      'Increase in Supply lowers equilibrium price while expanding quantity',
      'Price mechanism acts as signal, incentive, and rationing device in free markets',
    ],
    topicSummary:
      'Market equilibrium balances Qd = Qs via the price mechanism, while binding price ceilings and floors predictably generate shortages or unsold surpluses.',
    practiceQuestions: [
      { question: 'If Qd = 60 − 3P and Qs = 10 + 2P, find Equilibrium Price P* and Quantity Q*.', answer: 'P* = ₦10, Q* = 30 units', explanation: '50 = 5P ⇒ P* = 10; Q* = 60 − 30 = 30.' },
      { question: 'Does a maximum price ceiling placed ABOVE equilibrium cause a shortage?', answer: 'No—it is non-binding (ineffective) because market price already sits below the cap.', explanation: 'Ceilings bite strictly when set BELOW equilibrium.' },
      { question: 'State two unintended consequences of strict urban rent ceilings below equilibrium.', answer: 'Housing shortages, illegal "key money" black markets, and landlord neglect of building repairs.', explanation: 'Low capped returns discourage new apartment construction.' },
      { question: 'What happens to equilibrium price and quantity when Demand falls while Supply stays unchanged?', answer: 'Both equilibrium price and equilibrium quantity fall.', explanation: 'Demand curve shifts leftward along upward supply curve.' },
      { question: 'Explain the "rationing" function of price.', answer: 'When supply is scarce, rising price limits purchases strictly to buyers willing and able to pay the higher price.', explanation: 'Clears limited stock without physical queues.' },
      { question: 'If Qs = 90 and Qd = 65 at a government-mandated floor price, what exists in the market?', answer: 'An excess supply (surplus) of 25 units.', explanation: '90 − 65 = 25 unsold units.' },
    ],
  },
];
