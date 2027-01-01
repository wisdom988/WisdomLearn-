import type { ExtraSubjectTopic } from '../../types';

export const HOME_MGMT_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-home-mgmt-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'First Term',
    order: 1,
    title: 'Family Resources & Decision Making',
    summary: 'Foundations of Home Management, Four Core Management Process Steps (Planning, Organizing, Implementing, Evaluating), and Connecting Needs to Available Family Resources.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every thriving household runs quietly like a well-steered ship! Whether stretching a monthly household income across food, school fees, and savings in Ibadan, or balancing exam prep with chores, **Home Management** teaches how to use whatever human skills and material resources you have **intentionally** so the whole family enjoys peace, health, and shared goals.',
    definitions: [
      { term: 'Home Management', meaning: 'Planned mental and physical process of organizing, directing, and evaluating family resources (time, energy, money, skills) to achieve family goals smoothly.' },
      { term: 'Family Resources', meaning: 'All human abilities and material/community assets available to a household to satisfy daily wants and solve problems.' },
      { term: 'Management Process', meaning: 'Continuous 4-stage loop—Planning, Organizing, Implementing (Controlling), and Evaluating—used to reach household targets efficiently.' },
      { term: 'Home Environment', meaning: 'Physical shelter plus emotional warmth, hygiene, and safety standards nurturing every family member.' },
      { term: 'Scarcity & Choice', meaning: 'Fundamental home-economics reality that money, hours, and physical stamina are limited while wants compete—making smart decisions mandatory!' },
    ],
    formulas: [
      { label: 'Universal Home Management Cycle', expression: 'Identify Values/Goals ─▶ 1. PLAN ─▶ 2. ORGANIZE ─▶ 3. IMPLEMENT ─▶ 4. EVALUATE ─▶ Improve Next Cycle', notes: 'Skipping Evaluation repeats wasted money or stress every single month!' },
      { label: 'Resource Efficiency Equation', expression: 'Maximum Family Wellbeing  =  Smart Decisions  +  Optimal Use of Time, Energy & Income', notes: 'Even wealthy households crumble if management lacks foresight!' },
    ],
    sections: [
      {
        heading: 'Why Intentional Home Management Transforms Households',
        paragraphs: [
          'Without planning, families experience **"month-end panic"**—running out of cooking gas mid-week, buying impulse snacks daily while skipping water bills, or cramming Saturday laundry into midnight hours. **Home Management** replaces last-minute chaos with calm teamwork: everyone knows duties clearly, income feeds priorities first, and surprise emergencies find a cushion waiting!',
          'Crucially, management is NOT just *"mothers cooking"*—modern Nigerian Home Management trains boys and girls equally in household finance, nutrition planning, workspace ergonomics, conflict resolution, and consumer protection.',
        ],
      },
      {
        heading: 'Applying the Four-Stage Management Loop Daily',
        paragraphs: [
          'Watch the 4 steps turn a festive Independence Day or Eid family dinner from chaos into joy: first **Plan** the guest menu, market list, and budget cap; second **Organize** tasks (assign peeling, shopping, sitting arrangement, and fuel check fairly); third **Implement & Control** cooking times and spending receipts actively; fourth **Evaluate** leftovers, costs vs budget, and lessons for next celebration!',
          'Notice **Controlling** happens *during* action—spotting that tomatoes spiked in price at Mile 12 market and swapping smartly to a paste-and-pepper mix before overspending!',
        ],
      },
    ],
    typesList: [
      { name: 'Planning (Setting Blueprints)', description: 'Forecasting goals, quantities, costs, and timelines before taking action.', example: 'Drafting weekly meal timetables before going to the market.' },
      { name: 'Organizing & Controlling', description: 'Arranging tools, assigning roles fairly, and checking progress against budget.', example: 'Assigning siblings specific morning clean-up zones.' },
      { name: 'Evaluating (Feedback Loop)', description: 'Reviewing outcomes honestly to keep strengths and eliminate waste.', example: 'Checking electricity bills after switching to LED bulbs.' },
    ],
    characteristics: [
      'Home Management is **goal-oriented**, purposeful, and dynamic—adapting as children grow or incomes shift.',
      'Requires active communication so every family member participates willingly.',
      'Balances BOTH financial efficiency AND emotional harmony.',
      'Works continuously across every life season, not merely during major events.',
    ],
    advantages: [
      'Stretches modest incomes comfortably across nutrition, education, health, and savings.',
      'Reduces domestic fatigue, nagging, and avoidable marital/family stress.',
      'Builds responsible, self-reliant children equipped for adult independent living.',
    ],
    disadvantages: [
      'Rigid over-scheduling without flexibility creates tension when unexpected guests or illnesses arise.',
      'Fails quickly if one family member plans diligently while others waste power/food carelessly.',
      'Skipping record-keeping blinds households to slow "budget leaks" (daily impulse airtime/snacks).',
    ],
    table: {
      title: 'The Four Stages of the Home Management Process in Action',
      headers: ['Stage', 'Core Question Answered', 'Practical Household Example (Preparing a Meal)'],
      rows: [
        ['1. Planning', 'What should be done & at what cost?', 'Select jollof & salad menu, list ingredients, cap spend at ₦12,000'],
        ['2. Organizing', 'Who does what & with which tools?', 'Verify cooking gas level, clear pots, assign chopping & washing'],
        ['3. Implementing / Controlling', 'Are we executing safely on schedule?', 'Adjust stove heat, substitute expensive garnish mid-market'],
        ['4. Evaluating', 'Did results satisfy goals & budget?', 'Confirm ₦11,400 spent, nutritious taste, low waste -> save notes!'],
      ],
    },
    diagram: {
      title: 'Closed-Loop Home Management Feedback Cycle',
      ascii:
        '     [ Goals & Values ] ──▶ [ 1. PLAN ] ──▶ [ 2. ORGANIZE ]\n' +
        '            ▲                                      │\n' +
        '            │                                      ▼\n' +
        '     [ 4. EVALUATE ] ◀────────────────── [ 3. IMPLEMENT & CONTROL ]',
      description: 'Evaluation feeds improved standards directly back into the family’s next plan.',
    },
    workedExamples: [
      {
        problem: 'Amina receives ₦6,000 weekly allowance for boarding school upkeep but keeps running broke by Wednesday. Apply the 4 Home Management steps to fix her problem.',
        steps: [
          '1. Plan: List fixed needs first (stationery ₦1,000, transport ₦1,200, healthy snacks ₦2,000, emergency reserve ₦1,000, leisure ₦800 = ₦6,000).',
          '2. Organize: Separate cash into labeled envelopes or daily ₦400 lunch caps.',
          '3. Implement & Control: Track every purchase daily; stop non-essentials whenever an envelope hits zero.',
          '4. Evaluate: Check remaining cash every Sunday night to adjust Tuesday snack overspending.',
        ],
        answer: 'Structured 4-step envelope management prevents Wednesday cash depletion and saves ₦1,000 weekly.',
      },
      {
        problem: 'Why is "Control" paired with "Implementation" rather than left solely until after an activity ends?',
        steps: [
          '1. Waiting until a feast or building project finishes before noticing shortages is too late to fix mistakes.',
          '2. Controlling *during* implementation spots boiling pots, price jumps, or delays early enough to redirect smoothly.',
        ],
        answer: 'In-process control prevents irreversible waste, spoilage, or budget blowout before completion.',
      },
    ],
    keyPoints: [
      'Home Management turns limited time, money, energy, and talents into maximum household comfort and progress.',
      'The 4 core steps are Planning, Organizing, Implementing/Controlling, and Evaluating.',
      'Values and clear family goals anchor every sound management decision.',
      'Controlling checks performance mid-action so small mistakes never become costly disasters.',
      'Good management blends material order with warm human relationships.',
    ],
    topicSummary:
      'Home Management equips households to satisfy competing needs thoughtfully using the cyclical 4-stage process of planning, organizing, implementing, and evaluating available resources.',
    practiceQuestions: [
      { question: 'Define Home Management in clear practical terms.', answer: 'The purposeful process of planning, organizing, controlling, and evaluating family resources to achieve set household goals.', explanation: 'Applies both human and material resources.' },
      { question: 'List the four sequential steps of the management process.', answer: 'Planning, Organizing, Implementing (Controlling), and Evaluating.', explanation: 'Continuous cycle.' },
      { question: 'Explain the role of "Evaluation" after hosting a family celebration.', answer: 'Reviewing actual cost, food adequacy, teamwork, and fatigue to improve future planning and cut waste.', explanation: 'Prevents repeating errors.' },
      { question: 'Why is Home Management essential for BOTH male and female students?', answer: 'Every adult runs a household, manages personal income, prepares meals, and maintains safe living spaces.', explanation: 'Universal life skill.' },
      { question: 'Give one real-life example of "Controlling" during grocery shopping.', answer: 'Comparing two market stalls and swapping pricey fruit for seasonal produce to stay inside your written budget.', explanation: 'Mid-action correction.' },
      { question: 'What core economic problem forces families to practice careful management?', answer: 'Scarcity—unlimited family wants competing for limited time, energy, and income.', explanation: 'Requires prioritization.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'First Term',
    order: 2,
    title: 'Scope & Careers in Home Management',
    summary: 'Five Interrelated Pillars of Home Economics/Management and Diverse Modern Careers in Dietetics, Hospitality, Interior Design, Textile Merchandising, and Family Counselling.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Far beyond sewing needles or kitchen stoves, **Home Management & Home Economics** powers multi-billion-naira global industries! From **Hospitality & Hotel Directors** and **Clinical Dietitians** to **Textile Technologists**, **Interior Space Designers**, and **Family Welfare Counsellors**, discover how classroom home-management principles open dynamic university degrees and self-reliant entrepreneurship across Nigeria.',
    definitions: [
      { term: 'Scope of Home Management', meaning: 'Full interdisciplinary range covering Family Living, Foods & Nutrition, Housing & Interior Design, Clothing & Textiles, and Consumer Resource Management.' },
      { term: 'Dietitian / Clinical Nutritionist', meaning: 'Health specialist designing therapeutic meal plans for hospitals, athletes, schools, and patients with diabetes, hypertension, or malnutrition.' },
      { term: 'Hospitality & Institutional Manager', meaning: 'Professional directing hotels, airline catering, boarding hostels, conference centres, and event banqueting smoothly.' },
      { term: 'Interior Designer', meaning: 'Creative space planner selecting safe lighting, ventilation, colours, ergonomics, and furnishings for homes, offices, and clinics.' },
      { term: 'Family Resource Educator / Extension Officer', meaning: 'Community advisor teaching rural and urban households budgeting, food preservation, hygiene, and child care.' },
    ],
    formulas: [
      { label: 'Core Pillars of Home Economics / Management', expression: 'Foods & Nutrition  +  Clothing & Textiles  +  Housing & Interiors  +  Child/Family Living  +  Consumer Finance', notes: 'All 5 branches interlock seamlessly to support thriving citizens!' },
      { label: 'From SSS Subject to Entrepreneurship', expression: 'Technical Skill + Costing Accuracy + Customer Care + Food/Safety Hygiene  =  Scalable Home-Based Enterprise', notes: 'Low start-up capital fields like catering, laundry hubs, or soft-furnishing décor thrive fast!' },
    ],
    sections: [
      {
        heading: 'The Five Academic Branches Inside Home Management',
        paragraphs: [
          'Think of Home Management as a five-spoke wheel: **Foods & Nutrition** unlocks culinary science and therapeutic diets; **Clothing & Textiles** investigates fibres, fashion styling, and garment maintenance; **Housing & Environment** covers architecture basics, colour harmony, and sanitation; **Family & Child Development** nurtures healthy relationships across the lifespan; and **Resource & Consumer Economics** equips households against fraud and inflation.',
          'Each pillar integrates biology, chemistry, economics, art, and psychology into practical human welfare!',
        ],
      },
      {
        heading: 'High-Demand Careers & Self-Employment Pathways',
        paragraphs: [
          'Graduates of Home Economics, Home Management, and Hospitality find vibrant employment in **Hospitals** (Dietetics & Catering), **Tourism & Hotels** (Housekeeping Executives, Food & Beverage Managers), **Media** (Recipe Developers, Lifestyle Journalists), **Manufacturing** (Food Quality Control at NAFDAC/food plants, Textile Merchandising), and **Education**.',
          'Equally exciting in Nigeria’s growing service economy: young entrepreneurs turn Home Management into immediate self-employment—launching commercial **Event Catering**, **Interior Curtain & Cushion Studios**, **Daycare Creches**, or **Modern Eco-Laundry Services** right after training!',
        ],
      },
    ],
    typesList: [
      { name: 'Health & Nutrition Track', description: 'Clinical Dietetics, Public Health Nutrition, Institutional Catering, Food Quality Assurance.', example: 'Planning low-sodium hospital menus for cardiac wards.' },
      { name: 'Design, Housing & Textiles Track', description: 'Interior Decorator, Textile Buyer, Laundering Entrepreneur, Soft Furnishings Crafter.', example: 'Designing hotel room upholstery and colour schemes.' },
      { name: 'Human Development & Advisory Track', description: 'Early Childhood Educator, Marriage/Family Counsellor, Consumer Rights Advocate, Extension Agent.', example: 'Running licensed community creches or NGO nutrition workshops.' },
    ],
    characteristics: [
      'Highly applied and interdisciplinary—blending natural science, visual design, and personal economics.',
      'Provides dual flexibility: corporate institutional employment OR agile self-employment.',
      'Adapts smoothly to changing technology (smart appliances, digital meal planning, online fashion retail).',
      'Directly improves community public health and poverty reduction.',
    ],
    advantages: [
      'Strong job security because food, housing, clothing, and family wellness remain universal human necessities.',
      'Low capital entry allows small side businesses during or right after university.',
      'Cross-cultural creative appeal blends traditional Nigerian crafts (Adire, Aso-Oke, local dishes) into modern markets.',
    ],
    disadvantages: [
      'Outdated social stereotypes wrongly dismiss Home Management as "domestic chores only", undervaluing its rigorous science.',
      'Hospitality and catering roles often demand irregular weekend, early-morning, and holiday hours.',
      'Health-care nutrition and interior design fields require strict licensing/safety compliance to avoid liability.',
    ],
    table: {
      title: 'Home Management Knowledge Domains & Linked Career Paths',
      headers: ['Subject Pillar', 'Core Scientific/Design Focus', 'Sample Career Paths', 'Self-Employment Option'],
      rows: [
        ['Foods & Nutrition', 'Nutrients, meal planning, hygiene', 'Dietitian, Food Scientist, Caterer', 'Healthy meal-prep / pastry bakery'],
        ['Housing & Interiors', 'Colour theory, lighting, sanitation', 'Interior Designer, Hotel Housekeeper', 'Event decor & soft-furnishing studio'],
        ['Clothing & Textiles', 'Fibres, care, laundering, sewing', 'Textile Technologist, Stylist', 'Commercial laundry & bridal tailoring'],
        ['Child & Family Living', 'Geriatrics, child growth, counselling', 'Family Counsellor, Early Educator', 'Standardized neighbourhood creche'],
        ['Resource Management', 'Budgeting, consumer law, work ease', 'Consumer Educator, Estate Manager', 'Home organization consultant'],
      ],
    },
    diagram: {
      title: 'Interdisciplinary Umbrella of Home Management',
      ascii:
        '                [ HOME MANAGEMENT & HUMAN WELLBEING ]\n' +
        '         ┌──────────┬──────────────┬─────────────┬───────────┐\n' +
        '         ▼          ▼              ▼             ▼           ▼\n' +
        '      Foods &   Clothing &    Housing &     Child &     Consumer\n' +
        '     Nutrition   Textiles     Interiors   Family Care   Finance',
      description: 'Five integrated disciplines feeding both corporate careers and entrepreneurship.',
    },
    workedExamples: [
      {
        problem: 'Chidi loves organizing welcoming hotel rooms, calculating laundry budgets, and managing house staff smoothly. Identify TWO specific careers matching his Home Management strengths.',
        steps: [
          '1. Match room aesthetics + linen/laundry control + staff rosters -> Executive Housekeeper / Accommodation Manager in Hospitality.',
          '2. Match workspace layout + colour/furnishing coordination -> Commercial Interior Space Stylist.',
        ],
        answer: '(1) Executive Hotel Housekeeper / Hospitality Operations Manager; (2) Interior Space Coordinator.',
      },
      {
        problem: 'Refute the misconception: "Studying Home Management only teaches how to sweep and cook for your own house."',
        steps: [
          '1. Cite scientific & economic foundations: nutrition biochemistry, textile polymer testing, household budgeting, consumer law, and ergonomics.',
          '2. Name regulated careers: hospital dietitians, NAFDAC food inspectors, university lecturers, hotel general managers, and interior architects.',
        ],
        answer: 'Home Management integrates applied science, design, economics, and human development powering regulated hospitality, health, industrial, and creative careers.',
      },
    ],
    keyPoints: [
      'Home Management spans 5 branches: Foods & Nutrition, Clothing & Textiles, Housing & Interiors, Family/Child Living, and Consumer Resource Management.',
      'Careers span clinical dietetics, hospitality management, textile engineering, interior design, education, and media.',
      'Practical skills provide strong self-reliance and low-capital entrepreneurship opportunities.',
      'Successful practitioners pair technical mastery with strict hygiene, costing accuracy, and professional ethics.',
      'Modern Home Economics values both male and female leadership across all professional tracks.',
    ],
    topicSummary:
      'Understanding the wide academic scope of Home Management reveals abundant institutional careers and entrepreneurial ventures grounded in human health, design, and resource stewardship.',
    practiceQuestions: [
      { question: 'Name the five major curriculum branches encompassed under Home Economics/Home Management.', answer: 'Foods & Nutrition, Clothing & Textiles, Housing & Interiors, Child & Family Development, and Resource/Consumer Management.', explanation: 'Integrated pillars.' },
      { question: 'Distinguish between a Caterer and a Clinical Dietitian.', answer: 'A caterer prepares tasty meals for events/institutions, while a clinical dietitian formulates medically prescribed nutrition plans for patients.', explanation: 'Dietetics requires clinical health training.' },
      { question: 'List three self-employment businesses a student can start directly from Home Management skills.', answer: 'Event catering/baking, commercial laundry & stain-removal service, and interior curtain/cushion soft-furnishing studio.', explanation: 'High local demand.' },
      { question: 'How does Housing & Environment knowledge help a hotel Executive Housekeeper?', answer: 'Guides surface-safe cleaning agent selection, pest control, colour comfort, ventilation, and linen durability.', explanation: 'Prevents property damage & boosts hygiene.' },
      { question: 'Mention two Nigerian government or regulatory agencies relevant to Foods & Consumer careers.', answer: 'NAFDAC (food/drug safety) and FCCPC (Federal Competition and Consumer Protection Commission).', explanation: 'Key consumer safeguards.' },
      { question: 'Why is costing accuracy vital when turning a home skill into a business?', answer: 'Underpricing raw food, fuel, or electricity wipes out profit silently even when customers are plentiful.', explanation: 'Separates hobby from enterprise.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'First Term',
    order: 3,
    title: 'Family Values, Goals & Standards',
    summary: 'Distinguishing Core Values (Intrinsic vs Instrumental), Goal Horizons (Short-, Intermediate-, Long-Term), and Flexible vs Fixed Standards Guiding Household Choices.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Why does one family sacrifice fancy weekend outings to fund university tuition, while another invests heavily in stylish living-room furniture? The hidden steering wheel is **Values, Goals, and Standards**! Understanding how your deepest beliefs (**Values**) shape concrete targets (**Goals**) and quality benchmarks (**Standards**) stops endless money fights and keeps everyone pulling the same direction.',
    definitions: [
      { term: 'Values', meaning: 'Deeply held guiding principles or beliefs a family considers worthwhile and desirable (e.g., education, honesty, hospitality, health, faith).' },
      { term: 'Intrinsic vs Instrumental Values', meaning: 'Intrinsic values are treasured for their own sake (peace, love, health); Instrumental values help achieve other ends (money, neatness, punctuality).' },
      { term: 'Goals', meaning: 'Specific, measurable targets or endpoints a family works actively toward over short, medium, or long timelines.' },
      { term: 'Standards', meaning: 'Mental yardsticks defining the acceptable level of quality, cleanliness, taste, or perfection sought for each goal (e.g., spotless white vs "tidy enough").' },
      { term: 'Goal Conflict', meaning: 'Clash between competing targets (e.g., buying a new generator vs paying annual rent advance) resolved smoothly by checking core family values.' },
    ],
    formulas: [
      { label: 'Behaviour Steering Chain in Home Management', expression: 'VALUES (Why we care!)  ──▶  GOALS (What we target!)  ──▶  STANDARDS (How good is enough!)  ──▶  DECISIONS', notes: 'Wait: Whenever Goals mismatch Values, families feel constant inner dissatisfaction!' },
      { label: 'SMART Household Goal Filter', expression: 'Specific  +  Measurable (₦ / Date)  +  Attainable  +  Realistic  +  Time-Bound', notes: '"Save ₦15,000 monthly toward December JAMB form" beats vague "try to save more"!' },
    ],
    sections: [
      {
        heading: 'How Values Drive Goals Silently Every Day',
        paragraphs: [
          'Observe how three families spend an identical unexpected ₦100,000 bonus: a **Health- & Education-valuing** family stocks nutritious grains and pays extra chemistry coaching; a **Social Prestige-valuing** family upgrades party attire; a **Security-valuing** family opens a fixed savings reserve. Neither action happens randomly—**Values** act like the invisible compass setting every destination!',
          'Values differ slightly between generations (parents emphasizing thrift vs teenagers emphasizing social belonging) and evolve gracefully when families hold respectful budget meetings.',
        ],
      },
      {
        heading: 'Balancing Short, Medium & Long-Term Goals with Realistic Standards',
        paragraphs: [
          'Break big dreams into tidy rungs: **Short-term goals** take days or weeks (*finish ironing uniforms by Sunday night*); **Intermediate goals** span months to a year (*save for WAEC registration or a freezer*); **Long-term goals** stretch across years (*build a family house, complete university*). Short goals act as stepping stones lifting you onto long-term peaks!',
          'Next, tune your **Standards** wisely! **Conventional/Fixed standards** stay uniform across society (*sterilizing baby bottles 100% cleanly—never compromise hygiene!*). **Flexible standards**, however, bend sensibly during emergencies or exam weeks (*serving wholesome simple beans-and-plantain instead of a 4-dish feast when mom recovers from fever*)—protecting sanity without abandoning core health!',
        ],
      },
    ],
    typesList: [
      { name: 'Goal Timelines (Short / Medium / Long)', description: 'Daily/weekly tasks, termly/annual targets, and multi-year life milestones.', example: 'Wash dishes tonight (short) -> Buy blender (medium) -> Buy family land (long).' },
      { name: 'Flexible Standards', description: 'Adjustable quality expectations adapted calmly to time, illness, or income dips.', example: 'Line-drying & folding un-ironed play clothes during power outages.' },
      { name: 'Rigid / Non-Negotiable Standards', description: 'Strict health, safety, and moral thresholds never lowered for convenience.', example: 'Boiling unsafe drinking water and unplugging faulty electric irons.' },
    ],
    characteristics: [
      'Values feel emotional and deeply personal, learned from parents, culture, faith, and peers.',
      'Goals are concrete, observable milestones anchored in deadlines.',
      'Standards prevent both sloppy neglect AND exhausting perfectionism.',
      'Healthy families review and realign goals as members transition from infancy to adulthood.',
    ],
    advantages: [
      'Clarity on shared values settles household spending arguments quickly and peacefully.',
      'Breaking massive long-term goals into weekly wins keeps motivation alive.',
      'Adopting flexible standards prevents burnout among working parents and students.',
    ],
    disadvantages: [
      'Imposing ultra-rigid standards everywhere (requiring polished floors during rainy farm mud season!) exhausts household morale.',
      'Pursuing society’s show-off status values ("keeping up with neighbours") traps families in needless debt.',
      'Vague goals lacking numbers or dates rarely turn into reality.',
    ],
    table: {
      title: 'Interplay Between Values, Goals, and Standards',
      headers: ['Family Core Value', 'Short-Term Goal', 'Long-Term Goal', 'Appropriate Standard'],
      rows: [
        ['Good Health', 'Cook balanced vegetable stew tonight', 'Zero preventable nutrition illness', 'Wash greens cleanly (Non-negotiable!)'],
        ['Education', 'Read 1 textbook chapter daily', 'Graduate Debt-Free University', 'Quiet study corner by 7–9 P.M. (Flexible weekends)'],
        ['Cleanliness', 'Sweep parlour before breakfast', 'Maintain pest-free durable home', 'Neat surfaces daily; deep scrub Saturdays'],
        ['Hospitality', 'Keep chilled water & clean cups ready', 'Warm supportive extended ties', 'Clean simple tea/snacks (Flexible budget!)'],
      ],
    },
    diagram: {
      title: 'Values-to-Decisions Alignment Pyramid',
      ascii:
        '            /\\\n' +
        '           /  \\      [ STANDARDS ]  <-- Quality Bar (Flexible vs Fixed)\n' +
        '          /────\\\n' +
        '         /      \\    [   GOALS   ]  <-- Short / Medium / Long Targets\n' +
        '        /────────\\\n' +
        '       /  VALUES  \\  <-- Deepest Beliefs (Health, Integrity, Growth)\n' +
        '      /────────────\\',
      description: 'Every sound daily household choice stands firmly atop core family values.',
    },
    workedExamples: [
      {
        problem: 'Tunde’s parents both work late during harvest/exam season, yet insist on scrubbing kitchen tiles, ironing bedsheets, and cooking 3 complex soups every Wednesday—leaving everyone exhausted. Which concept should they adjust?',
        steps: [
          '1. Recognize they are applying rigid/perfectionist Standards to non-critical aesthetics (ironing bedsheets mid-week).',
          '2. Keep Fixed standards on food safety and health, while adopting Flexible standards (batch-cook soup Sunday, fold un-ironed bedsheets neatly) on busy weekdays.',
        ],
        answer: 'Adopt Flexible Standards for routine mid-week chores while preserving strict Standards only for health and safety.',
      },
      {
        problem: 'Convert the vague wish "I want our family to live better this year" into one Short-Term, one Intermediate, and one Long-Term goal anchored in Health.',
        steps: [
          '1. Short-Term (2 weeks): Add fresh leafy greens or fruit to 5 dinners every week.',
          '2. Intermediate (6 months): Save ₦45,000 for clean kitchen water filtration.',
          '3. Long-Term (5 years): Maintain zero medical debt through regular preventive checkups and health insurance.',
        ],
        answer: 'Concrete timeline goals graded cleanly across weeks, months, and years.',
      },
    ],
    keyPoints: [
      'Values are deeply held beliefs determining what matters most to a family; Goals are concrete targets turning values into action.',
      'Goals operate across Short-Term (days/weeks), Intermediate (months/year), and Long-Term (years) timelines.',
      'Standards measure acceptable quality and divide into Fixed/Rigid (safety, hygiene) vs Flexible (decor, ironing bedsheets).',
      'Matching goals directly to authentic family values avoids debt and regret.',
      'SMART goals (Specific, Measurable, Attainable, Realistic, Time-bound) maximize success rates.',
    ],
    topicSummary:
      'Values, goals, and standards form the psychological compass of Home Management—guiding households to invest limited money and energy into truly meaningful outcomes.',
    practiceQuestions: [
      { question: 'Distinguish cleanly between a "Value", a "Goal", and a "Standard" using one household example.', answer: 'Value = Cleanliness (belief); Goal = Wash school uniforms before Sunday 6 P.M. (target); Standard = Spotless collar & neatly pressed creases (quality bar).', explanation: 'Interlocking hierarchy.' },
      { question: 'Differentiate between Intrinsic and Instrumental values.', answer: 'Intrinsic values (love, health, peace) are prized for themselves; Instrumental values (money, order, punctuality) serve as tools to reach higher ends.', explanation: 'Helps prioritize spending.' },
      { question: 'Classify as Flexible or Non-Negotiable Standard: (a) Boiling contaminated drinking water; (b) Ironing casual home T-shirts.', answer: '(a) Non-Negotiable (Fixed health rule); (b) Flexible (skip during busy periods).', explanation: 'Protects health without burnout.' },
      { question: 'Give one example of a Short-Term Goal supporting a Long-Term Educational Goal.', answer: 'Studying 45 minutes daily this week (short-term) to pass SSCE with distinctions (long-term).', explanation: 'Stepping-stone chain.' },
      { question: 'How can families resolve Goal Conflict peacefully when two members want opposite purchases?', answer: 'Revisit core shared values (needs vs wants), weigh long-term benefit, and compromise transparently.', explanation: 'Values settle tie-breakers.' },
      { question: 'Why are vague goals ("spend less") less effective than SMART goals?', answer: 'Without specific amounts and deadlines, households cannot measure progress or control overspending.', explanation: 'Specific numbers enable control.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'First Term',
    order: 4,
    title: 'Decision Making & Problem Solving',
    summary: 'Six Systematic Steps of Rational Decision Making, Types of Family Decisions (Routine, Emergency, Policy/Central, Satellite), and Avoiding Cognitive Traps.',
    readMinutes: 16,
    notes: [],
    introduction:
      'From small morning calls (*Should I iron now or pack lunch first?*) to life-shaping crossroads (*Should we rent a larger flat near school or keep saving for our own house?*), **Decision Making is the beating heart of Home Management**! Replacing panicked impulse with a calm 6-step evaluation saves money, time, and family regrets.',
    definitions: [
      { term: 'Decision Making', meaning: 'Conscious cognitive process of selecting the smartest course of action among two or more real alternatives to solve a household problem.' },
      { term: 'Opportunity Cost', meaning: 'Value of the next-best alternative forfeited whenever limited cash or hours are committed to one chosen option.' },
      { term: 'Central vs Satellite Decisions', meaning: 'Central decision = major anchor choice (e.g., choosing boarding school vs day school); Satellite decision = smaller follow-up choices dictated automatically by it (buying uniform trunks vs transport money).' },
      { term: 'Routine / Habitual Decisions', meaning: 'Automatic repetitive daily choices (brushing teeth, turning off taps) needing zero fresh analysis once healthy habits form.' },
      { term: 'Consensus / Group Decision', meaning: 'Collaborative decision reached through open respectful family discussion so everyone commits happily to its execution.' },
    ],
    formulas: [
      { label: 'Six-Step Rational Decision Ladder', expression: '1. Define Problem  ─▶  2. List Alternatives  ─▶  3. Weigh Pros/Cons (Values/Cost)  ─▶  4. Pick Best Option  ─▶  5. Act & Bear Outcome  ─▶  6. Review', notes: 'Wait: Stopping at Step 2 with only ONE idea means you haven’t truly explored alternatives!' },
      { label: 'Real Cost Test Formula', expression: 'True Cost of Choice  =  Naira Price + Time Spent + Opportunity Cost Lost', notes: '"Cheap" spoiled street tomatoes costing hospital fees actually turn out vastly more expensive!' },
    ],
    sections: [
      {
        heading: 'Mastering the Six Steps of Rational Problem Solving',
        paragraphs: [
          'Suppose your family refrigerator stops cooling a week before final exams! Do not panic-buy the first shiny appliance on roadside credit! Walk calmly up the 6-step ladder: **1. Pinpoint the real problem** (worn thermostat or full unit failure?); **2. Gather alternatives** (call certified technician for quote, buy verified second-hand unit, or adjust grocery rhythm toward dry staples briefly); **3. Weigh consequences** (compare repair cost vs lifespan vs electricity wattage).',
          'Next, **4. Select the strongest option** transparently; **5. Take responsibility** for funding and maintaining it; **6. Review satisfaction** a month later! Notice how clearly Step 3 exposes traps like high-interest buy-now-pay-later plans!',
        ],
      },
      {
        heading: 'Family Decision Styles: Individual, Group & Crisis Calls',
        paragraphs: [
          'Different household moments call for different decision gears! **Technical/Routine choices** (*where to store salt safely*) work best as quick individual habits. **Policy/Major choices** (*relocating town, holiday travel budget, elder-care roles*) thrive via **Democratic Family Consensus**—where teenagers and parents voice pros/cons together, eliminating silent resentment.',
          'Meanwhile, **Emergency choices** (*electrical spark near curtains, sudden snakebite, boiling oil flare-up*) skip committee meetings altogether—demanding rapid trained decisive reflex (cut main breaker, smother pan cleanly with metal lid, rush to clinic)!',
        ],
      },
    ],
    typesList: [
      { name: 'Central vs Satellite Choices', description: 'One big pivotal decision triggering a cascade of smaller supporting decisions.', example: 'Choosing SS Science track (Central) triggers buying lab coat & calc (Satellite).' },
      { name: 'Routine / Habitual Decisions', description: 'Fast low-energy daily patterns protecting brainpower for bigger questions.', example: 'Checking gas valve shutoff nightly before sleep.' },
      { name: 'Economic & Allocation Decisions', description: 'Comparing price, durability, fuel cost, and opportunity cost across scarce income.', example: 'Buying durable stainless pot once vs replacing cheap thin pans yearly.' },
    ],
    characteristics: [
      'True decisions require AT LEAST two genuinely viable alternatives (otherwise it’s coercion, not choice).',
      'Every chosen option automatically forfeits its Opportunity Cost.',
      'Involving children in age-appropriate consensus decisions builds lifelong critical thinking.',
      'Acceptance of consequences marks mature household problem solving.',
    ],
    advantages: [
      'Prevents costly impulse spending driven by flashy adverts or peer pressure.',
      'Democratic discussion builds unity and cooperation when tough budget cuts are needed.',
      'Identifying Central choices early prevents wasting money on mismatched Satellite accessories.',
    ],
    disadvantages: [
      'Over-analyzing tiny low-stakes choices ("analysis paralysis" over toothpaste brands) wastes precious hours.',
      'Group consensus slows down urgent emergencies requiring instant safety reflex.',
      'Emotional pride or sunk-cost stubbornness stops households from abandoning bad plans mid-way.',
    ],
    table: {
      title: 'Six-Step Decision Model Applied to Buying a Study Laptop vs Smartphone',
      headers: ['Step', 'Action Taken by Household', 'Key Outcome'],
      rows: [
        ['1. Define Problem', 'SS2 student needs reliable tool for offline notes & past papers', 'Clear focus on study utility, not social media prestige'],
        ['2. List Alternatives', '(A) Flashy phone, (B) Refurbished laptop + powerbank, (C) Print study guides', 'Three genuine paths compared'],
        ['3. Weigh Consequences', 'Compare eye comfort, typing speed, battery life, repair parts, cost', 'Laptop wins typing/PDF clarity; flashy phone fails distraction test'],
        ['4. Choose Best', 'Select Alternative (B) verified laptop with warranty', 'Matches family education value & budget'],
        ['5. Act & Responsibility', 'Enroll protection rules, surge guard, strict study timetable', 'Safe asset stewardship'],
        ['6. Evaluate Outcome', 'Check term grades & repair health after 3 months', 'Higher revision output confirmed!'],
      ],
    },
    diagram: {
      title: 'Central Choice Triggering Satellite Decisions',
      ascii:
        '                 [ CENTRAL DECISION ]\n' +
        '          "Enroll in Culinary Catering Track"\n' +
        '             /            |            \\\n' +
        '            ▼             ▼             ▼\n' +
        '     [Buy Apron/Knife] [Plan Time] [Set Ingredient Budget]\n' +
        '       (Satellite)     (Satellite)      (Satellite)',
      description: 'Never buy satellite items before locking down the core central decision!',
    },
    workedExamples: [
      {
        problem: 'Emeka wants to buy a ₦25,000 designer sneaker on impulse using cash saved for next week’s Agricultural Science excursion + textbooks. Identify the Opportunity Cost and best step.',
        steps: [
          '1. Opportunity Cost: Forfeiting the hands-on excursion experience and needed textbooks!',
          '2. Apply Step 3 (Values & Consequences): Education (long-term value) vastly outweighs brief fashion vanity.',
        ],
        answer: 'Opportunity cost = Excursion + Textbooks. Rational decision: fund school needs first and defer luxury footwear until surplus income.',
      },
      {
        problem: 'Why should urgent fire or poisoning hazards NEVER wait for a family consensus vote?',
        steps: [
          '1. Democratic consensus works for long-term shared fairness when time allows.',
          '2. Emergencies worsen exponentially within seconds; immediate safety protocol (cut power, smother flame, call emergency medical aid) saves lives.',
        ],
        answer: 'Time-critical hazards require instant individual emergency response, reserving consensus for planned policy choices.',
      },
    ],
    keyPoints: [
      'Rational decision making follows 6 steps: Define Problem, List Alternatives, Weigh Consequences, Choose, Act Responsibly, Evaluate.',
      'Central decisions govern the direction of smaller Satellite decisions.',
      'Every household choice carries an Opportunity Cost—the forgone next-best use of time or money.',
      'Match decision method to situation: Habits for routines, Consensus for shared policy, Rapid Action for emergencies.',
      'Check long-term maintenance and electricity/fuel running costs, not just sticker price!',
    ],
    topicSummary:
      'Systematic 6-step decision making empowers households to weigh opportunity costs, honor core values, involve members cooperatively, and prevent expensive regrets.',
    practiceQuestions: [
      { question: 'List the six steps of the rational household decision-making process in order.', answer: 'Identify problem, list alternatives, evaluate consequences, select best option, implement with responsibility, and evaluate outcome.', explanation: 'Standard Home Management sequence.' },
      { question: 'Define "Opportunity Cost" with one practical student example.', answer: 'The next-best alternative given up when choosing another—e.g., spending ₦2,000 on fast food means forfeiting a needed revision workbook.', explanation: 'Core scarcity concept.' },
      { question: 'Distinguish between a Central Decision and a Satellite Decision.', answer: 'Central decision sets the major life/project path (moving to a new town), while Satellite decisions adjust supporting details around it (finding schools & transport routes there).', explanation: 'Hierarchy of choices.' },
      { question: 'When is democratic consensus ideal in family management?', answer: 'For major shared policy decisions affecting everyone’s comfort or finances when sufficient time exists for discussion.', explanation: 'Builds cooperation.' },
      { question: 'What mental trap occurs when a shopper looks ONLY at the lowest initial price tag of an iron?', answer: 'Ignoring durability, warranty, repair spare parts, and power efficiency—causing higher replacement cost sooner.', explanation: 'Value vs cheapness.' },
      { question: 'Why are healthy routine habits beneficial for busy managers?', answer: 'They automate small daily choices cleanly, saving mental focus for complex problems.', explanation: 'Reduces decision fatigue.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'First Term',
    order: 5,
    title: 'Human vs Non-Human Resources',
    summary: 'Classifying Human Resources (Skills, Knowledge, Time, Energy, Attitude) vs Non-Human / Material Resources (Money, Property, Tools, Community Facilities), Interdependence & Conservation.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Suppose someone hands you an empty sack of flour and a modern oven—will delicious bread magically appear by itself? Never! Without **Human Resources** (baking knowledge, timing discipline, energy, and positive care), expensive **Non-Human Resources** (money, gadgets, furniture) sit gathering dust! Smart families learn how to trade abundant human skills to conserve scarce cash!',
    definitions: [
      { term: 'Human Resources', meaning: 'Intangible personal attributes carried inside people themselves—Knowledge, Skills, Time, Physical/Mental Energy, Interests, and positive Attitudes.' },
      { term: 'Non-Human (Material) Resources', meaning: 'Tangible external assets owned by the family or shared publicly—Money, Land/Housing, Appliances, Clothing, and Community Facilities.' },
      { term: 'Community Resources', meaning: 'Shared public infrastructure accessible cleanly outside private ownership—public libraries, clinics, clean boreholes, parks, and schools.' },
      { term: 'Resource Substitution', meaning: 'Smartly trading one abundant resource (e.g., cooking skill & weekend time) to save a scarcer resource (money for overpriced restaurant takeaways)!' },
      { term: 'Perishable vs Durable Resources', meaning: 'Time cannot be saved in a jar (spent once, gone forever!); money and stainless cookware are reusable/durable when preserved carefully.' },
    ],
    formulas: [
      { label: 'Resource Substitution Trade-Off Rule', expression: 'Abundant Skill + Time (Cook/Mend at Home)  ──▶  Saves Scarce Cash (Increases Savings!)', notes: 'Conversely, busy working professionals often trade modest Cash to buy Time (blender, washing aid)!' },
      { label: 'Four Golden Properties of ALL Resources', expression: '1. Limited (Finite)   |   2. Useful (Goal-Serving)   |   3. Interrelated   |   4. Manageable & Developable!', notes: 'Wait: Notice Skills and Knowledge actually GROW the more you use and share them!' },
    ],
    sections: [
      {
        heading: 'Human vs Non-Human Resources: Spot the Difference',
        paragraphs: [
          '**Human Resources** live inside you—nobody can steal your **Knowledge** of nutrition, your **Skill** at sewing neat hems, your cheerful **Attitude** calming heated quarrels, or your **24 daily Hours**! Wait: why is **Time** classified as a strict Human Resource? Because every person alive receives the exact same 24 hours per day, governed purely by personal discipline—even billionaires cannot purchase an extra 25th hour!',
          '**Non-Human Resources** sit outside your body—**Naira notes**, **bank balances**, **kitchen blenders**, **textbooks**, **houses**, **sewing machines**, and **Community Resources** like municipal libraries, safe roads, and primary health clinics. Notice how helpless a gas cooker is without culinary skill, and how slow bare hands grind peppers without a blender—Human and Non-Human resources amplify each other!',
        ],
      },
      {
        heading: 'Extending Resource Life Through Smart Substitution & Conservation',
        paragraphs: [
          'Every resource suffers limits, yet families can stretch them remarkably via three strategies: **1. Resource Expansion** (reading manuals, taking free vocational skills to raise earning ability); **2. Resource Substitution** (mending split school seams in 10 minutes with needle/thread rather than buying brand-new skirts; borrowing reference books free from public libraries); and **3. Conservation** (switching off unused fans, servicing appliances promptly, storing dry grains pest-free!).',
          'Remember: **Time** and **Energy** vanish irretrievably if squandered; developing sharp skills raises the return on every hour and every Naira invested!',
        ],
      },
    ],
    typesList: [
      { name: 'Personal Human Resources', description: 'Skills, knowledge, talents, attitudes, physical stamina, and daily time.', example: 'Knowing first aid + staying calm in emergencies.' },
      { name: 'Private Non-Human Resources', description: 'Money, real estate, furniture, garments, transport, and tools owned directly.', example: 'Family solar inverter, refrigerator, sewing machine.' },
      { name: 'Public Community Resources', description: 'Shared tax/community facilities reducing private family expenses.', example: 'Public clinics, boreholes, street lights, community markets, libraries.' },
    ],
    characteristics: [
      'ALL resources are finite/limited—requiring deliberate allocation toward top priorities.',
      'Human resources (especially knowledge and skill) expand through practice rather than wearing out.',
      'Resources are deeply interrelated: investing money in a pressure cooker cuts cooking gas AND saves 40 minutes daily.',
      'Time is completely non-transferable and non-storable—100% equality of 24 hours daily.',
    ],
    advantages: [
      'Teaching skills to household members permanently boosts family wealth without spending extra cash.',
      'Utilizing community libraries and clinics stretches modest family budgets significantly.',
      'Balancing energy-saving appliances with DIY home skills prevents fatigue and overspending alike.',
    ],
    disadvantages: [
      'Equating "resources" ONLY with money blinds households to priceless free assets like teamwork, gardens, and skills.',
      'Neglecting tool maintenance turns durable Non-Human assets into useless scrap rapidly.',
      'Burning human physical health via overwork to save small change triggers massive hospital bills later!',
    ],
    table: {
      title: 'Classification & Management of Family Resources',
      headers: ['Category', 'Specific Examples', 'Can It Be Stored?', 'Smart Conservation Tip'],
      rows: [
        ['Human: Time', '24 hrs/day across study, chores, rest', 'NO (Zero carryover!)', 'Group nearby errands; batch-cook soups'],
        ['Human: Skills & Knowledge', 'Tailoring, cooking, plumbing, budgeting', 'GROWS with use!', 'Learn repairs & healthy recipes early'],
        ['Human: Energy & Attitude', 'Physical vigour, patience, cheerfulness', 'Recharged via rest & food', 'Alternate heavy & light tasks; take breaks'],
        ['Non-Human: Money', 'Salary, farm sales, allowances', 'YES (Bank / Savings)', 'Budget necessities first; track receipts'],
        ['Non-Human: Tools & Property', 'Blender, freezer, house, cloth', 'YES (Wear & tear)', 'Clean after use; fix loose plugs early'],
        ['Community Resources', 'Libraries, public health centres, parks', 'Shared civic access', 'Protect public property cleanly'],
      ],
    },
    diagram: {
      title: 'Human + Non-Human Synergy Engine',
      ascii:
        '   [ HUMAN RESOURCES ]          [ NON-HUMAN RESOURCES ]\n' +
        '   Skill + Time + Care    ✕     Cash + Blender + Fresh Crops\n' +
        '             \\                         /\n' +
        '              ▼                       ▼\n' +
        '          [ NUTRITIOUS AFFORDABLE FAMILY MEAL ]\n' +
        '        (Substitutes Skill/Time to Save Cash!)',
      description: 'Maximum household satisfaction arises when human capability activates material assets.',
    },
    workedExamples: [
      {
        problem: 'Classify each item clearly as Human Resource, Private Non-Human Resource, or Community Resource: (a) Ability to bake bread; (b) ₦5,000 cash; (c) Public town library; (d) Saturday afternoon (3 hours); (e) Family solar fan.',
        steps: [
          '(a) Baking ability = Human Resource (Skill).',
          '(b) ₦5,000 cash = Private Non-Human Resource.',
          '(c) Public town library = Community Resource.',
          '(d) Saturday afternoon = Human Resource (Time).',
          '(e) Family solar fan = Private Non-Human Resource.',
        ],
        answer: '(a) Human; (b) Private Non-Human; (c) Community; (d) Human; (e) Private Non-Human.',
      },
      {
        problem: 'Show ONE clear example of Resource Substitution when a family experiences sudden salary delay this month.',
        steps: [
          '1. Scarce resource = Cash.',
          '2. Abundant resources = Weekend Time + Culinary/Sewing Skill + Backyard garden.',
          '3. Action: Bake home snacks/cook bulk beans using garden greens and mend uniforms instead of buying ready-made lunches and clothes.',
        ],
        answer: 'Substitute abundant Time and DIY Skills to protect scarce Money without lowering family nutrition.',
      },
    ],
    keyPoints: [
      'Human resources lie within people (knowledge, skill, time, energy, attitude); Non-Human resources exist externally (money, tools, property, community amenities).',
      'Resources are limited, useful, interrelated, and subject to conservation or substitution.',
      'Unlike money or food, Time cannot be saved—only spent wisely in the present.',
      'Skills and knowledge multiply in value through learning and practice.',
      'Resource substitution balances scarce cash against abundant time/skills (or vice versa).',
    ],
    topicSummary:
      'Understanding how Human, Non-Human, and Community resources interact enables families to substitute strengths smartly, maintain property, and achieve higher living standards on any budget.',
    practiceQuestions: [
      { question: 'Differentiate between Human and Non-Human resources, giving two examples of each.', answer: 'Human resources reside inside people (e.g., skills, time, energy); Non-Human resources are tangible external assets (e.g., money, appliances, house).', explanation: 'Core classification.' },
      { question: 'Why is "Time" uniquely classified as a non-storable resource?', answer: 'Every person receives 24 hours daily; unspent time cannot be banked or carried into tomorrow.', explanation: 'Must be used wisely now.' },
      { question: 'Name three Community Resources that lower private family living costs.', answer: 'Public libraries, primary healthcare clinics, and public playgrounds/schools.', explanation: 'Shared infrastructure.' },
      { question: 'Explain "Resource Substitution" with one practical household scenario.', answer: 'Replacing an expensive scarce resource with a plentiful one—such as using personal sewing skills & weekend time to repair hems rather than paying a tailor.', explanation: 'Flexible survival tool.' },
      { question: 'How do Human skills unlock greater value from Non-Human money?', answer: 'Budgeting, comparison shopping, and culinary/repair knowledge buy higher quality items at fair prices and extend tool lifespans.', explanation: 'Skill multiplies Naira.' },
      { question: 'List four fundamental characteristics shared by all family resources.', answer: 'Limited supply, usefulness, interrelatedness, and manageability.', explanation: 'Principles of resource management.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'First Term',
    order: 6,
    title: 'Family Budgeting & Savings Plans',
    summary: 'Gross vs Net Income, Fixed vs Flexible Expenses, Step-by-Step Household Budget Construction, Checking Real vs Money Income, and Emergency Savings Channels.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Do you ever wonder how two neighbours earning the EXACT same ₦150,000 monthly salary end the year totally differently—one debt-free with school fees paid early, the other dodging loan sharks every 22nd of the month? The secret weapon is a **Written Family Budget** paired with **Pay-Yourself-First Savings**! Budgeting isn’t a prison; it’s telling your money where to go instead of wondering where it vanished!',
    definitions: [
      { term: 'Family Budget', meaning: 'Written forward-looking financial plan estimating total expected household income and allocating every Naira intentionally across expenses and savings for a set period.' },
      { term: 'Gross vs Net (Disposable) Income', meaning: 'Gross income = total salary/earnings before deductions; Net (take-home) income = exact cash available after taxes, pension, and union deductions.' },
      { term: 'Real Income vs Money Income', meaning: 'Money income = Naira cash flow received; Real income = actual goods & services enjoyed (including home-grown vegetables, community healthcare, DIY skills!).' },
      { term: 'Fixed vs Flexible Expenses', meaning: 'Fixed expenses stay predictable every period (rent, school fees, loan notes); Flexible expenses vary by smart choices (food menu, transport, data, leisure).' },
      { term: 'Emergency Fund', meaning: 'Liquid, safe cash reserve (ideally 3–6 months of bare-bones living costs) protecting families against illness, job shock, or sudden repairs without borrowing.' },
    ],
    formulas: [
      { label: 'Pay-Yourself-First Golden Budget Rule', expression: 'NET INCOME  ─  SAVINGS (10–20% First!)  ─  FIXED NEEDS (Rent/Fees/Food)  =  Flexible Lifestyle Balance', notes: 'Never wait for "leftover cash" at month-end to save—set savings aside Day 1!' },
      { label: 'Balanced Zero-Based Budget Check', expression: 'Total Planned Allocations (Savings + Fixed + Flexible)  ==  Net Take-Home Income  (Surplus/Deficit = ₦0)', notes: 'When planned expenses exceed Net Income, cut Flexible wants immediately BEFORE month starts!' },
    ],
    sections: [
      {
        heading: 'Designing a Realistic Nigerian Household Budget Step by Step',
        paragraphs: [
          'Build every effective budget from **Net Take-Home Income**, NEVER inflated Gross Salary! Follow 5 crisp steps: **1. Total all reliable monthly Net Income** (salary + verified side trade); **2. Pay Savings & Emergency Fund FIRST** (at least 10% into a safe bank/cooperative account); **3. List Fixed Essentials** (monthly reserve for annual rent, school fees, transport, water/power); **4. Allocate Flexible Necessities** (nutritious bulk market food, cooking gas, toiletries); **5. Cap Personal/Leisure extras** and verify Total Spend == Net Income!',
          'Watch out for annual lump-sum shocks like **House Rent** or **Three-Term School Fees**: divide annual totals by 12 and ring-fence that monthly slice (**Sinking Fund**) so September tuition never triggers panicked borrowing!',
        ],
      },
      {
        heading: 'Protecting Purchasing Power: Real Income, Cost Cuts & Safe Savings',
        paragraphs: [
          'Inflation squeezes cash, yet households boost **Real Income** smartly by shopping bulk staples in harvest season (buying dry beans/yam/garri wholesale with neighbours), cooking home-packed school lunches instead of pricey snacks, maintaining backyard pepper/ugu plots, and auditing "budget leaks" (untamed daily subscriptions or idle standby electronics!).',
          'Park savings where safety beats flashy risk: regulated commercial bank savings accounts, registered **Thrift & Credit Cooperatives (Esusu/Ajo with verified records)**, Treasury Bills, or targeted school-fee accounts—NEVER opaque *"double-your-money-in-7-days"* schemes!',
        ],
      },
    ],
    typesList: [
      { name: 'Fixed Obligations', description: 'Steady recurring bills bound by contracts or fixed calendars.', example: 'Monthly rent portion, school fees sinking fund, pension/insurance.' },
      { name: 'Flexible Household Expenses', description: 'Variable items shaped actively through bulk shopping and conservation.', example: 'Groceries, cooking fuel, electricity units, toiletries, clothing.' },
      { name: 'Savings & Investment Funds', description: 'Emergency cash cushions plus wealth-building assets.', example: 'Bank emergency fund, cooperative thrift shares, youth skill fund.' },
    ],
    characteristics: [
      'Written clearly in Naira terms before the spending period begins.',
      'Tailored uniquely to exact household size, health needs, and income stability.',
      'Flexible enough for mid-month adjustments while protecting fixed bills & savings.',
      'Evaluated honestly against real receipts at month end.',
    ],
    advantages: [
      'Eliminates month-end panic, late-fee penalties, and high-interest payday borrowing.',
      'Exposes hidden cash leaks (impulse snacks, impulse data renewals) fast.',
      'Aligns husband, wife, and older children visibly around transparent shared priorities.',
    ],
    disadvantages: [
      'Irregular commission/farming incomes make rigid monthly Naira budgeting harder unless building a buffer fund.',
      'Fails totally if family members hide secret side spending or break envelopes impulsively.',
      'Severe inflation surges require re-checking food allocations mid-quarter.',
    ],
    table: {
      title: 'Sample Balanced Monthly Budget (Net Take-Home Income: ₦180,000)',
      headers: ['Allocation Category', 'Type', 'Amount (₦)', '% Share'],
      rows: [
        ['Savings & Emergency Fund', 'Pay First!', '27,000', '15%'],
        ['Housing / Rent Sinking Fund', 'Fixed Need', '36,000', '20%'],
        ['Nutritious Food & Cooking Gas', 'Essential Variable', '63,000', '35%'],
        ['Utilities, Water & Transport', 'Essential Variable', '23,400', '13%'],
        ['Education / Books Sinking Fund', 'Fixed Priority', '18,000', '10%'],
        ['Health, Toiletries & Modest Leisure', 'Flexible Personal', '12,600', '7%'],
        ['TOTAL ALLOCATED', 'Balanced!', '₦180,000', '100%'],
      ],
    },
    diagram: {
      title: 'Money Income vs Real Income Expansion',
      ascii:
        '   [ MONEY INCOME (₦ Cash) ]  +  [ NON-MONEY REAL INCOME ]\n' +
        '     Salary / Trade Profit       Backyard Greens + DIY Sewing\n' +
        '              \\                               /\n' +
        '               ▼                             ▼\n' +
        '        [ TOTAL HOUSEHOLD STANDARD OF LIVING ]',
      description: 'Home skills, gardening, and bulk sharing raise living standards without needing higher salaries.',
    },
    workedExamples: [
      {
        problem: 'Mr. Ade earns ₦200,000 Gross monthly; deductions (tax/pension) take ₦25,000. His annual school fees total ₦240,000. Compute (a) Monthly Net Income, (b) Monthly School Fee Sinking Fund, and (c) 12% Monthly Emergency Savings.',
        steps: [
          '(a) Net Income = ₦200,000 - ₦25,000 = ₦175,000.',
          '(b) Monthly School Fee Reserve = ₦240,000 / 12 months = ₦20,000/month.',
          '(c) 12% Savings = 0.12 × ₦175,000 = ₦21,000/month.',
        ],
        answer: 'Net Income: ₦175,000; Monthly Fee Reserve: ₦20,000; Monthly Savings: ₦21,000.',
      },
      {
        problem: 'Why should an irregular trader or farmer budget using their MINIMUM steady month rather than their highest festive month?',
        steps: [
          '1. Committing fixed rent/loan bills based on peak-month cash guarantees severe shortfalls during lean off-season months.',
          '2. Base essentials on baseline low-month income, and deposit peak-month surpluses straight into reserve cushions!',
        ],
        answer: 'Budgeting around conservative baseline income keeps essentials funded year-round and turns bumper months into savings.',
      },
    ],
    keyPoints: [
      'Always construct household budgets from Net (take-home) income, never pre-tax Gross figures.',
      'Pay savings & emergency reserves FIRST (10–20%) on payday before lifestyle spending begins.',
      'Convert annual lump sums (rent, school fees) into steady monthly sinking-fund allocations.',
      'Distinguish fixed contractual bills from flexible expenses where careful shopping yields big savings.',
      'Real Income increases via DIY skills, bulk cooperative buying, and home gardening without extra salary.',
    ],
    topicSummary:
      'Disciplined family budgeting and pay-yourself-first savings protect households from debt, buffer sudden emergencies, and raise real living standards steadily.',
    practiceQuestions: [
      { question: 'Differentiate between Gross Income and Net Income.', answer: 'Gross income is total pay before statutory deductions; Net income is actual take-home cash left after tax, pension, and deductions.', explanation: 'Budget strictly from Net.' },
      { question: 'What is a "Sinking Fund" in family budgeting?', answer: 'Setting aside a small fixed monthly sum throughout the year to pay major annual bills (like rent or school fees) smoothly without borrowing.', explanation: 'Smooths cash shocks.' },
      { question: 'Give two ways a family can boost its "Real Income" without getting a salary raise.', answer: 'Growing kitchen vegetables/spices at home and doing DIY clothing mends or packed lunches instead of eating out.', explanation: 'Non-cash value creation.' },
      { question: 'Distinguish Fixed Expenses from Flexible Expenses with two examples each.', answer: 'Fixed: Rent, school fees (set amounts); Flexible: groceries, transport/airtime/leisure (adjustable by choice).', explanation: 'Cut flexible waste first during shortfalls.' },
      { question: 'Calculate 15% monthly savings from a Net household income of ₦140,000.', answer: '0.15 × ₦140,000 = ₦21,000.', explanation: 'Saved immediately on payday.' },
      { question: 'Why is an Emergency Fund kept liquid in a safe bank account rather than locked into risky schemes?', answer: 'Emergencies demand immediate guaranteed cash access without loss of principal.', explanation: 'Safety & liquidity override high-risk promises.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'First Term',
    order: 7,
    title: 'Work Simplification & Time Plans',
    summary: 'Managing Daily Time & Fatigue Through Time-Use Plans (Peak Loads), Work Simplification Methods (Mundel’s Classes of Change), Kitchen Work Triangles & Ergonomic Posture.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Ever watched someone cook an entire family dinner calmly in 50 minutes with a spotless sink, while another spends 3 sweaty hours dashing back and forth with aching feet and burning pots? The difference isn’t superhuman strength—it’s **Work Simplification & Smart Time Planning**! Working *smarter*, not harder, slashes energy drain and frees precious hours for study, rest, and family joy.',
    definitions: [
      { term: 'Time Management Plan', meaning: 'Written schedule matching daily tasks cleanly to available hours, including fixed routines, flexible chores, rest breaks, and buffer margins.' },
      { term: 'Peak Load', meaning: 'Stressful time window when multiple demanding tasks pile up simultaneously (e.g., 6:30–7:30 A.M. dressing kids, cooking breakfast, and packing bags).' },
      { term: 'Dovetailing', meaning: 'Smart multi-tasking of non-competing steps simultaneously—like wiping kitchen counters while beans simmer safely beside you!' },
      { term: 'Work Simplification', meaning: 'Using lowest-effort motion sequences, convenient tool placement, and smart gadgets to finish household tasks cleanly with minimal time and body strain.' },
      { term: 'Ergonomics / Work-Triangle', meaning: 'Designing counter heights, chair posture, and triangular arrangement of Sink–Cooker–Fridge so unnecessary footsteps vanish.' },
    ],
    formulas: [
      { label: 'Three Classic Work-Easing Weapons', expression: 'DOVETAIL (Overlap Tasks Safely!)  +  CLUSTER (Group Similar Errands!)  +  DELEGATE (Share Fairly!)', notes: 'Prepping uniforms and soaking beans the night before flattens crazy 7 A.M. Peak Loads!' },
      { label: 'Kitchen Ergonomic Work Triangle Target', expression: 'Perimeter (Fridge ◀─▶ Sink ◀─▶ Cooker)  ≈  4 m to 7 m Total (Zero Blocked Path!)', notes: 'Too tight crowds the cook; too wide wastes hundreds of extra walking steps weekly!' },
    ],
    sections: [
      {
        heading: 'Conquering Peak Loads via Time Plans & Dovetailing',
        paragraphs: [
          'Every effective **Time Plan** starts by listing non-negotiable fixed blocks (school/work hours, sleep, prayer), then slots flexible chores neatly around them **ahead of Peak Loads**! Instead of squeezing school-shoe polishing, ironing, and breakfast prep simultaneously at 6:45 A.M., shift ironing and bag-packing peacefully into the quiet evening before.',
          'Practice **Dovetailing** carefully: let slow automatic tasks (rice simmering, laundry soaking) run alongside active quick tasks (chopping okra, sweeping porch). Never dovetail high-hazard tasks—stay alert whenever frying hot oil or handling babies near stoves!',
        ],
      },
      {
        heading: 'Work Simplification Principles & Spine-Safe Ergonomics',
        paragraphs: [
          'Industrial engineer Marvin Mundel identified levels of work simplification any home can copy instantly: **1. Improve Hand & Body Motions** (use BOTH hands evenly; keep dish-rack beside sink right-to-left; slide heavy buckets on wheeled stools instead of hoisting!); **2. Improve Work Area & Storage** (store daily salt, oil, and knives right at arm’s reach beside the stove; adjust ironing boards to hip-level so your spine stays straight!).',
          'Finally, **3. Improve Tools & Sequence** (use a potato peeler, electric blender, or soak crusty pots overnight in warm soapy water so gentle rinsing replaces 15 minutes of painful scouring)! And don’t forget **Psychological Fatigue**: monotonous gloomy messes tire the brain faster than heavy work—fresh airflow, bright light, and tidy counters keep spirits fresh!',
        ],
      },
    ],
    typesList: [
      { name: 'Time Shifting & Pre-Prep', description: 'Moving morning chores calmly into calm evening or weekend batch prep.', example: 'Pre-blending stew pepper mix on Saturday for effortless Tuesday cooking.' },
      { name: 'Body Mechanics & Posture', description: 'Keeping back straight, bending knees when lifting buckets, standing at elbow-height counters.', example: 'Squatting with legs to lift a 20L water keg instead of curving the lower back.' },
      { name: 'Tool & Workspace Optimization', description: 'Storing items at point-of-first-use and eliminating repetitive trips.', example: 'Using a serving tray to carry 6 plates in ONE trip instead of 6 walks!' },
    ],
    characteristics: [
      'Schedules build in 10–15% buffer time so unexpected callers never derail the whole day.',
      'Alternates heavy standing duties with light seated jobs (folding clothes sitting comfortably).',
      'Balances work, adequate rest, and leisure so burnout stays away.',
      'Relies on visual ergonomics (clean triangle pathways, hip-height benches).',
    ],
    advantages: [
      'Reduces chronic neck, knee, and lower-back aches significantly.',
      'Frees hours for homework, rest, skill-learning, and peaceful family bonding.',
      'Cuts fuel & water waste cleanly when cooking prep steps flow uninterrupted.',
    ],
    disadvantages: [
      'Over-ambitious rigid minute-by-minute schedules collapse rapidly and breed guilt.',
      'Unsafe over-dovetailing (leaving oil heating while checking distant laundry outside) causes kitchen fires!',
      'Buying bulky one-use kitchen gadgets crowds tiny counters worse than simple multi-use knives.',
    ],
    table: {
      title: 'Work Simplification Swaps Saving Daily Time & Energy',
      headers: ['Tiring Old Habit', 'Smart Simplified Upgrade', 'Resource Saved'],
      rows: [
        ['Carrying 5 cups one by one to table', 'Carry all 5 securely on ONE serving tray', '80% walking trips & time'],
        ['Scrubbing burnt pot dry with brute force', 'Soak warm soapy water 20 mins first', 'Physical arm fatigue & scrubber wear'],
        ['Bending spine over low floor basin to wash', 'Raise basin onto waist-high sturdy stand', 'Lower-back muscle strain'],
        ['Hunting spices across 3 distant cupboards', 'Store cooking oil, salt & spices beside stove', 'Minutes lost & motion clutter'],
        ['Grinding daily tomato/pepper fresh each night', 'Batch-blend & freeze weekly meal portions', 'Cooking gas & evening Peak Load'],
      ],
    },
    diagram: {
      title: 'Ideal Ergonomic Kitchen Work Triangle',
      ascii:
        '            [ SINK / WASHING ]\n' +
        '                /        \\\n' +
        '         ~2.0m /          \\ ~1.8m\n' +
        '              /            \\\n' +
        '   [ FRIDGE / STORE ] ──── [ COOKER / STOVE ]\n' +
        '                     ~2.2m',
      description: 'Store ➔ Wash/Chop ➔ Cook flows smoothly in compact unobstructed steps.',
    },
    workedExamples: [
      {
        problem: 'Bola arrives from school at 3:30 P.M. needing to wash uniforms, sweep the room, cook simple rice & stew, and finish a 45-minute Maths assignment before 7:30 P.M. Create a crisp Dovetail Time Plan.',
        steps: [
          '1. 3:30–3:45 P.M.: Rest 15 min & change neatly.',
          '2. 3:45–4:05 P.M.: Start beans/rice soaking/boiling + sweep room while water heats (Dovetail!).',
          '3. 4:05–4:45 P.M.: Wash & hang uniform + monitor simmering pot nearby.',
          '4. 4:45–5:15 P.M.: Finish stew, tidy sink clean as you cook.',
          '5. 5:15–6:00 P.M.: Eat calmly & wash plates.',
          '6. 6:00–7:00 P.M.: Quiet fresh-minded Maths study block with 30-min spare buffer!',
        ],
        answer: 'All chores, dinner, and homework finish cleanly by 7:00 P.M. without frantic rushing.',
      },
      {
        problem: 'Distinguish between Physiological Fatigue and Psychological (Boredom/Frustration) Fatigue, plus one cure for each.',
        steps: [
          '1. Physiological Fatigue: Real muscle lactic acid & energy depletion from heavy labour -> Cure: planned rest breaks, balanced meals, ergonomic stool/lifting knees.',
          '2. Psychological Fatigue: Mental weariness from monotony, clutter, or nagging despite zero heavy lifting -> Cure: bright clean workspace, cheerful music, varied tasks, clear completion goals.',
        ],
        answer: 'Physical fatigue needs rest & ergonomic support; mental fatigue responds to variety, order, and encouraging atmosphere.',
      },
    ],
    keyPoints: [
      'A Time Plan balances fixed duties, flexible chores, rest breaks, and buffer margins cleanly.',
      'Beat stressful Peak Loads by pre-preparing items earlier and using safe Dovetailing.',
      'Work simplification cuts motion, improves workspace layout (Kitchen Work Triangle), and upgrades tools.',
      'Good posture (hip-level counters, knee-lifting heavy tubs) prevents lifelong spine strain.',
      'Distinguish physical tiredness from boredom/frustration fatigue so the right remedy restores energy.',
    ],
    topicSummary:
      'Time planning and work simplification replace exhausting household chaos with ergonomic workspaces, smooth task dovetailing, and balanced daily rhythms.',
    practiceQuestions: [
      { question: 'Define "Peak Load" in household time management and give one smart way to reduce it.', answer: 'Peak Load is a congested period when multiple urgent chores overlap (e.g., 7 A.M. weekday rush); reduce it by pre-packing bags and ironing uniforms the evening before.', explanation: 'Shifts burden onto calm hours.' },
      { question: 'What does "Dovetailing" mean, and when should it NEVER be done?', answer: 'Performing compatible light tasks simultaneously (e.g., wiping surfaces while soup simmers); never dovetail dangerous tasks requiring full focus like deep-frying or supervising toddlers.', explanation: 'Safety over speed.' },
      { question: 'Identify the three stations forming an ergonomic Kitchen Work Triangle.', answer: 'The Refrigerator (Storage), the Sink (Cleaning/Prep), and the Cooker/Stove (Heat).', explanation: 'Minimizes extra walking distances.' },
      { question: 'State the safe ergonomic technique for lifting a heavy bucket of water off the floor.', answer: 'Keep your back straight, bend your knees into a squat holding the bucket close to your centre of gravity, and lift smoothly with leg muscles.', explanation: 'Protects lumbar discs.' },
      { question: 'Give two ways workspace arrangement simplifies dishwashing.', answer: 'Store soap/sponges right at the sink and position the drain rack logically matching dominant-hand wipe-to-stack direction.', explanation: 'Eliminates repetitive reaching.' },
      { question: 'Differentiate between physical fatigue and psychological fatigue.', answer: 'Physical fatigue stems from muscular exertion; psychological fatigue stems from boredom, mental stress, or disorderly surroundings.', explanation: 'Requires different remedies.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'First Term',
    order: 8,
    title: 'Family Life Cycle Stages',
    summary: 'Three Broad Phases & Eight Classic Stages of the Family Life Cycle (Beginning, Expanding: Childbearing/Preschool/School/Adolescent, Contracting: Launching/Empty Nest/Aging) & Shifting Resource Demands.',
    readMinutes: 16,
    notes: [],
    introduction:
      'A newlywed couple renting a calm one-bedroom flat in Kaduna does NOT need the same budget, room space, or time plan as a household juggling three growing teenagers in secondary school! Families evolve predictably across time through the **Family Life Cycle**—knowing what each season demands helps households anticipate expenses, career moves, and emotional care long before stress strikes.',
    definitions: [
      { term: 'Family Life Cycle', meaning: 'Predictable sequence of developmental stages most families pass through from initial marriage establishment, through raising children, into aging retirement.' },
      { term: 'Beginning Stage (Establishment)', meaning: 'Early childless period when a couple blends two backgrounds, sets shared home values, builds career skills, and stocks initial household essentials.' },
      { term: 'Expanding Stage', meaning: 'Long high-energy phase stretching from birth of the first baby through preschool, primary schooling, and teenage adolescence—peaking in space, food, and fee demands!' },
      { term: 'Contracting Stage', meaning: 'Later phase when young adults launch into university/jobs ("Launching"), leaving parents as an "Empty Nest" transitioning toward retirement and aging.' },
      { term: 'Empty Nest Syndrome', meaning: 'Mix of quiet freedom and temporary loneliness parents may feel once adult children relocate—best cured via new hobbies, community service, and grandparenting.' },
    ],
    formulas: [
      { label: 'Classic 3-Phase Life Cycle Progression', expression: '1. BEGINNING (2 People: Setup)  ─▶  2. EXPANDING (Peak Cash/Time Crunch!)  ─▶  3. CONTRACTING (Launching -> Aging Care)', notes: 'Cash, groceries, bedroom space, and time pressure ALL spike sharply during the Expanding Stage!' },
      { label: 'Time & Money Pressure Curve Across Life', expression: 'Beginning: Moderate Cash / High Time  ➔  Expanding Teens: Tight Cash / Tight Time!  ➔  Retirement: Lower Energy / Health Priority', notes: 'Wait: Saving smartly during the Beginning stage creates crucial cushions BEFORE teenage school fees hit!' },
    ],
    sections: [
      {
        heading: 'From Beginning Partnership Through Peak Expanding Years',
        paragraphs: [
          'During the **Beginning Stage**, newly married partners enjoy low food/school expenses and flexible evening hours—an ideal window to clarify shared money values, avoid debt traps, learn domestic teamwork, and save toward durable furniture! Soon arrives the **Expanding Stage**, unfolding across four vivid sub-steps: *Childbearing/Infancy* (sleep loss, clinic immunizations, feeding gear), *Preschool* (toy safety, curious supervision), *School-Age* (textbooks, uniforms, homework corners), and *Adolescence* (surging food appetites, privacy needs, exam fees, identity guidance!).',
          'Observe clearly: during peak adolescence, time, food bills, clothing replacements, and tuition reach maximum intensity simultaneously—requiring organized chores, bulk food purchasing, and crisp family budgets.',
        ],
      },
      {
        heading: 'Navigating Launching, Empty Nest & Aging Transitions Gracefully',
        paragraphs: [
          'As older children leave for universities, apprenticeships, or marriage, the **Contracting Stage** begins: **Launching** still tests savings (graduation, start-up support, weddings), yet weekly groceries and laundry loads drop noticeably! Once the house quiets (**Middle-Age / Empty Nest**), couples rediscover quiet time, pay off housing projects, and strengthen retirement health reserves.',
          'Finally, in **Aging / Retirement**, physical energy dips and fixed pensions replace active salaries—calling for simple, low-maintenance ground-floor housing, non-slip baths, balanced easy-to-chew diets, and warm multi-generational care within Nigeria’s proud extended family tradition.',
        ],
      },
    ],
    typesList: [
      { name: 'Phase I: Beginning Family', description: 'Establishment of couple roles, joint values, modest space, early savings.', example: 'Two young earners budgeting their first apartment & savings plan.' },
      { name: 'Phase II: Expanding Family', description: 'Infancy -> Preschool -> Schooling -> Teenagers; rapid growth in size and costs.', example: 'Upgrading to 3-bedroom house, bulk rice storage, WAEC/JAMB fees.' },
      { name: 'Phase III: Contracting Family', description: 'Launching adult children -> Empty Nest mid-life -> Aging / Widowhood.', example: 'Downsizing chores, regular health checkups, mentoring grandchildren.' },
    ],
    characteristics: [
      'Each stage creates unique shifts in money needs, physical stamina, room sizes, and emotional priorities.',
      'Transitions overlap gradually whenever multiple children span wide age gaps (simultaneously parenting a toddler AND a university entrant!).',
      'Foresight during calmer stages builds stability for peak expenditure years.',
      'Cultural patterns (e.g., extended family care of elderly parents) modify pure Western nuclear cycles.',
    ],
    advantages: [
      'Helps couples build tuition & housing funds early rather than panicking when teenagers arrive.',
      'Prepares teenagers empathetically to appreciate parents’ peak workload and pitch in willingly.',
      'Guides architects, tailors, and nutritionists to tailor housing, clothing, and meals to exact life stages.',
    ],
    disadvantages: [
      'Real families rarely match textbook linear timelines neatly (late parenthood, divorce, bereavement, or caring for extended nieces/nephews blend stages!).',
      'Ignoring retirement savings during peak child-spending leaves elderly parents overly dependent later.',
      'Unprepared parents sometimes experience stress during sudden Empty Nest silence.',
    ],
    table: {
      title: 'Resource & Management Priorities Across Family Life Cycle Stages',
      headers: ['Life Stage', 'Space & Housing Need', 'Top Financial Priority', 'Time / Energy Pressure'],
      rows: [
        ['Beginning (Couple)', 'Compact 1–2 room flat', 'Emergency fund + durable basic tools', 'High free time; low fatigue'],
        ['Childbearing / Preschool', 'Safe fenced play area, crib zone', 'Clinic care, safe nutrition, baby gear', 'High sleep interruption; constant watch'],
        ['School-Age & Adolescence', 'Study corners, multiple beds', 'Tuition, textbooks, high protein/calorie food', 'PEAK crunch—requires tight routines!'],
        ['Launching / Empty Nest', 'Guest space; lower upkeep', 'University graduation + mortgage payoff', 'Returning leisure; emotional adjustment'],
        ['Aging / Retirement', 'Step-free safe bath, warm room', 'Medical checkups, pension preservation', 'Lower stamina—apply work simplification!'],
      ],
    },
    diagram: {
      title: 'Household Resource Demand Across the Life Cycle',
      ascii:
        '   Cost / Space / Chores\n' +
        '      ^          /‾‾‾‾‾\\   <-- Peak Expanding (School + Teens!)\n' +
        '      |         /       \\\n' +
        '      |   /‾‾‾\\/         \\___   <-- Launching -> Aging\n' +
        '      |  / Beginning          ‾‾‾‾‾\n' +
        '      └──────────────────────────────────▶ Time (Years)',
      description: 'Expenses and chore demands crest during school-age & adolescent years before tapering gently.',
    },
    workedExamples: [
      {
        problem: 'Compare the optimal breakfast & home-safety management plan for a **Preschool Stage** household versus an **Aging Retirement** household.',
        steps: [
          '1. Preschool Household: Prioritize cabinet locks on bleach/kerosene, smooth cut-up nutritious finger foods (pap + milk/egg), high vigilance against sharp edges.',
          '2. Aging Household: Prioritize non-slip bathroom mats, grab rails, soft warm low-salt high-calcium meals (moimoi, vegetable fish soup), easy lighting, and organized medication trays.',
        ],
        answer: 'Preschool prioritizes child-proofing & growth nutrients; Aging prioritizes fall prevention, low-sodium gentle digestion, and reduced stair strain.',
      },
      {
        problem: 'A newlywed couple spends every Naira of dual salaries on luxury gadgets during their Beginning Stage, saving nothing. Explain which upcoming stage will suffer most and why.',
        steps: [
          '1. Upcoming stage: Childbearing & Expanding School-Age Stage.',
          '2. Why: Income growth rarely matches sudden jumps in clinic bills, larger rent, groceries, and school fees—no Beginning savings cushion forces stressful debt.',
        ],
        answer: 'The Expanding Stage suffers severe financial stress because peak child expenses arrive with zero Beginning-stage reserves.',
      },
    ],
    keyPoints: [
      'The Family Life Cycle moves across three major phases: Beginning, Expanding, and Contracting.',
      'The Expanding phase (Infancy -> Preschool -> School -> Teens) places peak demands on money, space, food, and time.',
      'The Beginning stage offers a golden window to align values, hone routines, and save before children arrive.',
      'Contracting includes Launching adult youths, Empty Nest adaptation, and dignified Aging care.',
      'Anticipating upcoming stage transitions prevents sudden financial and housing shocks.',
    ],
    topicSummary:
      'Understanding the Family Life Cycle empowers households to match space, budgets, nutrition, and energy plans proactively to every changing developmental season.',
    practiceQuestions: [
      { question: 'Name the three broad phases of the Family Life Cycle.', answer: 'Beginning Stage, Expanding Stage, and Contracting Stage.', explanation: 'Foundational lifecycle framework.' },
      { question: 'During which sub-stage do family food, clothing, and tuition expenses generally hit their absolute peak?', answer: 'The School-Age and Adolescent sub-stages within the Expanding phase.', explanation: 'Multiple children plus growing appetites & exams.' },
      { question: 'Give two wise financial habits couples should establish during the Beginning Stage.', answer: 'Agree on shared values/budgets transparently and build a strong emergency & education savings fund.', explanation: 'Low initial dependents enable high savings.' },
      { question: 'What is "Empty Nest Syndrome" and when does it happen?', answer: 'Mixed quiet relief and mild loneliness experienced by parents during the Contracting stage right after children leave home for study or work.', explanation: 'Healthy hobbies ease adjustment.' },
      { question: 'List three housing adjustments important for families entering the Aging Stage.', answer: 'Ground-floor bedrooms (minimal stairs), non-slip bathroom floors with grab bars, and bright glare-free lighting.', explanation: 'Prevents dangerous falls.' },
      { question: 'How does Nigeria’s extended-family tradition affect the neat 3-phase lifecycle model?', answer: 'Households frequently host younger relatives, grandchildren, or aging parents simultaneously—blending Expanding and Contracting duties harmoniously.', explanation: 'Context-aware adaptation.' },
    ],
  },
];
