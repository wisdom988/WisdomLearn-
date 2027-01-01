import type {LessonTopic} from '../../types';

export const MATH_JSS3_T2_TOPICS: LessonTopic[] = [
  {
    id: 'jss3-mathematics-t2-s1',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 1,
    title: 'Compound Interest & Depreciation',
    summary: 'Compute compound interest year by year and by formula A = P(1 + r/100)ⁿ, plus asset depreciation A = P(1 − r/100)ⁿ.',
    readMinutes: 12,
    notes: [
      'Simple interest grows only on the original principal; compound interest earns "interest on interest" every period.',
      'Compound Amount: A = P(1 + r/100)ⁿ; Compound Interest: CI = A − P.',
      'Depreciation reduces an asset’s value each year: V = P(1 − r/100)ⁿ (e.g., cars, machines).',
      'Watch what the question asks: total AMOUNT (A) vs INTEREST alone (CI = A − P)!',
      'For half-yearly compounding, halve the annual rate r and double the number of periods n.',
    ],
    introduction:
      'Put ₦100,000 into a savings account earning compound interest and each year’s interest joins your balance to earn even more interest the following year! Meanwhile, a brand-new car loses a percentage of its value every year through depreciation. Both follow the exact same exponential formula.',
    definitions: [
      { term: 'Principal (P)', meaning: 'The initial sum of money invested, borrowed, or the original cost of an asset.' },
      { term: 'Compound Interest (CI)', meaning: 'Interest calculated on the principal plus all previously accumulated interest.' },
      { term: 'Amount (A)', meaning: 'The final total sum after adding compound interest (A = P + CI).' },
      { term: 'Depreciation', meaning: 'The steady percentage decrease in the value of equipment or vehicles over time.' },
    ],
    formulas: [
      { label: 'Compound Amount', expression: 'A = P(1 + r/100)ⁿ', notes: 'P = principal, r = annual rate %, n = number of years/periods.' },
      { label: 'Compound Interest', expression: 'CI = A − P', notes: 'Always subtract original principal P to isolate interest earned.' },
      { label: 'Reducing-balance depreciation', expression: 'V = P(1 − r/100)ⁿ', notes: 'Minus sign models percentage loss each year.' },
    ],
    sections: [
      {
        heading: 'Year-by-Year Method vs Formula Method',
        paragraphs: [
          'For 2 or 3 years, computing interest year by year and adding it to the running balance is crystal clear and prevents calculator slips. For longer durations (5–10 years), the formula A = P(1 + r/100)ⁿ saves huge time.'
        ],
      },
      {
        heading: 'Simple vs Compound Interest',
        paragraphs: [
          'After 1 full year at the same annual rate, simple interest and compound interest are IDENTICAL. From Year 2 onward, compound interest pulls ahead faster and faster because interest itself begins generating interest.'
        ],
      },
    ],
    typesList: [
      { name: 'Annual Compounding', description: 'Interest added once per year.', example: 'A = P(1 + r/100)ⁿ' },
      { name: 'Semi-Annual Compounding', description: 'Interest added twice yearly (halve r, double n).', example: '10% p.a. for 2 yrs → 5% for 4 periods' },
      { name: 'Depreciation', description: 'Asset loses fixed % of remaining value each year.', example: 'Car losing 15% value yearly' },
    ],
    characteristics: [
      'Compound interest always beats simple interest from Year 2 onward.',
      'Year 1 simple interest = Year 1 compound interest (annual compounding).',
      'Depreciation never hits exactly zero—value shrinks by a percentage of the reduced value.',
    ],
    advantages: [
      'Rewards long-term savings and investments powerfully.',
      'Models realistic resale values for cars, laptops, and factory machines.',
    ],
    disadvantages: [
      'Works strongly against borrowers on unpaid loans or credit cards.',
      'Confusing Amount (A) with Interest (A − P) drops marks easily.',
    ],
    table: {
      title: '₦10,000 at 10% p.a. Over 3 Years: Simple vs Compound',
      headers: ['Year', 'Simple Interest Total', 'Compound Amount Total'],
      rows: [
        ['Year 1', '₦11,000 (SI = ₦1,000)', '₦11,000 (CI = ₦1,000)'],
        ['Year 2', '₦12,000 (SI = ₦2,000)', '₦12,100 (CI = ₦2,100)'],
        ['Year 3', '₦13,000 (SI = ₦3,000)', '₦13,310 (CI = ₦3,310)'],
      ],
    },
    diagram: {
      title: 'Compound Growth Flow (10% Yearly)',
      ascii:
`   ₦10,000 --(+10%)--> ₦11,000 --(+10%)--> ₦12,100 --(+10%)--> ₦13,310
               +1,000              +1,100              +1,210`,
      description: 'Each year the 10% applies to the NEW larger total, so interest itself grows steadily every period.',
    },
    workedExamples: [
      {
        problem: 'Find the compound interest on ₦50,000 invested at 10% p.a. for 2 years.',
        steps: [
          'A = P(1 + 10/100)² = 50,000 × (1.1)².',
          '50,000 × 1.21 = ₦60,500.',
          'CI = A − P = ₦60,500 − ₦50,000 = ₦10,500.',
        ],
        answer: '₦10,500.',
      },
      {
        problem: 'A motorbike costs ₦400,000 and depreciates by 20% each year. Find its value after 2 years.',
        steps: [
          'V = 400,000 × (1 − 20/100)² = 400,000 × (0.8)².',
          '0.8² = 0.64.',
          'V = 400,000 × 0.64 = ₦256,000.',
        ],
        answer: '₦256,000.',
      },
      {
        problem: 'Find the difference between compound interest and simple interest on ₦20,000 at 5% p.a. for 2 years.',
        steps: [
          'Simple Interest = (20,000 × 5 × 2) / 100 = ₦2,000.',
          'Compound Amount = 20,000 × (1.05)² = 20,000 × 1.1025 = ₦22,050 ⇒ CI = ₦2,050.',
          'Difference = ₦2,050 − ₦2,000 = ₦50.',
        ],
        answer: '₦50.',
      },
    ],
    keyPoints: [
      'Amount: A = P(1 + r/100)ⁿ; Compound Interest: CI = A − P.',
      'Depreciation: V = P(1 − r/100)ⁿ.',
      'Check carefully whether question asks for Amount OR Interest!',
      'Year 1 SI = Year 1 CI (when compounded annually).',
    ],
    topicSummary: 'Compound interest earns interest on growing totals while depreciation reduces asset values percentage-by-percentage each year, both governed cleanly by exponential factor (1 ± r/100)ⁿ.',
    practiceQuestions: [
      { question: 'Calculate the compound amount of ₦80,000 at 5% p.a. for 2 years.', answer: '80,000 × (1.05)² = 80,000 × 1.1025 = ₦88,200.' },
      { question: 'What is the compound interest on ₦80,000 at 5% p.a. for 2 years?', answer: '₦88,200 − ₦80,000 = ₦8,200.' },
      { question: 'A laptop bought for ₦250,000 depreciates 10% per year. Find its value after 2 years.', answer: '250,000 × (0.9)² = 250,000 × 0.81 = ₦202,500.' },
      { question: 'Calculate simple interest on ₦30,000 at 8% for 3 years.', answer: '(30,000 × 8 × 3)/100 = ₦7,200.' },
      { question: 'When compounded semi-annually for 3 years at 12% p.a., what values of r and n are used?', answer: 'r = 6% per half-year; n = 6 periods.' },
      { question: 'Why is compound interest on ₦50,000 after 1 year identical to simple interest?', answer: 'Because during the first year no prior interest has accumulated yet to earn extra interest.' },
    ],
  },
  {
    id: 'jss3-mathematics-t2-s2',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 2,
    title: 'Similar & Congruent Triangles',
    summary: 'Apply SSS, SAS, ASA, RHS congruence tests and AA/scale-factor similarity rules to compute missing lengths and areas.',
    readMinutes: 12,
    notes: [
      'Congruent triangles (≅) are IDENTICAL in both shape and size (same angles AND same side lengths).',
      'Four congruence tests: SSS, SAS (included angle!), ASA/AAS, and RHS (right angle, hypotenuse, side).',
      'Similar triangles (~) have the exact SAME shape (equal corresponding angles) and proportional sides—NOT necessarily same size.',
      'For similar shapes with linear scale factor k: lengths multiply by k, areas multiply by k², volumes multiply by k³.',
      'AAA (or AA) proves SIMILARITY only—NEVER congruence!',
    ],
    introduction:
      'A crisp passport photograph and an enlarged wall poster are SIMILAR (same shape, scaled up); two identical razor blades from the same pack are CONGRUENT (exact twins!). Similarity lets surveyors measure tall trees and buildings from ground shadows without climbing a single inch.',
    definitions: [
      { term: 'Congruent Triangles (≅)', meaning: 'Triangles with identical shape and identical size so one fits perfectly over the other.' },
      { term: 'Similar Triangles (~)', meaning: 'Triangles whose corresponding angles are equal and whose corresponding sides are in the same ratio (scale factor k).' },
      { term: 'Scale Factor (k)', meaning: 'The constant ratio between any pair of corresponding side lengths of two similar figures.' },
    ],
    formulas: [
      { label: 'Side ratio (similarity)', expression: 'AB / DE = BC / EF = AC / DF = k', notes: 'Always match sides opposite equal angles!' },
      { label: 'Area & Volume scaling', expression: 'Area ratio = k²  |  Volume ratio = k³', notes: 'Doubling lengths multiplies area by 4 and volume by 8!' },
    ],
    sections: [
      {
        heading: 'The Four Congruence Tests (Avoid SSA!)',
        paragraphs: [
          'SSS (three matching sides), SAS (two sides and the angle BETWEEN them), ASA/AAS (two angles and one matching side), and RHS (Right angle, Hypotenuse, and one other Side) all prove exact congruence. Watch out: AAA proves only similarity, and SSA does NOT guarantee congruence!'
        ],
      },
      {
        heading: 'Using Similar Triangles for Indirect Heights',
        paragraphs: [
          'When sunlight hits a flagpole and a vertical stick at the same instant, both form right-angled triangles with the exact same sun angle—so they are similar by AA! Set up (tree height / stick height) = (tree shadow / stick shadow) and cross-multiply.'
        ],
      },
    ],
    typesList: [
      { name: 'Congruent (SSS, SAS, ASA, RHS)', description: 'Exact matching shape AND size.', example: 'Equal twin floor tiles' },
      { name: 'Similar (AA, SSS ratio, SAS ratio)', description: 'Equal angles, proportional sides.', example: 'Architectural scale model and real house' },
    ],
    characteristics: [
      'Matching angles always sit opposite corresponding proportional sides.',
      'Area scales as k², volume scales as k³.',
      'Every pair of congruent triangles is automatically similar (k = 1).',
    ],
    advantages: [
      'Measures unreachable heights (trees, radio masts, cliffs) cleanly using shadows.',
    ],
    disadvantages: [
      'Matching non-corresponding sides in rotated triangles produces wrong ratios.',
    ],
    table: {
      title: 'Congruence vs Similarity Tests',
      headers: ['Test', 'Proves Congruence?', 'Proves Similarity?'],
      rows: [
        ['SSS (equal sides)', 'Yes ✅', 'Yes ✅ (k = 1)'],
        ['SAS (included angle)', 'Yes ✅', 'Yes (if sides proportional)'],
        ['ASA / AAS', 'Yes ✅', 'Yes'],
        ['RHS', 'Yes ✅', 'Yes'],
        ['AAA / AA (equal angles only)', 'No ❌', 'Yes ✅'],
      ],
    },
    diagram: {
      title: 'Shadow-Based Similar Right Triangles',
      ascii:
`   |\\                          |\\
   | \\  Tree (H)               | \\  Stick (1.5 m)
   |  \\                        |  \\
   +---\\                       +---\\
    8 m shadow                  2 m shadow
   H / 1.5 = 8 / 2  =>  H = 6 m`,
      description: 'Identical sun angles create two similar right-angled triangles, giving tree height directly by cross-multiplication.',
    },
    workedExamples: [
      {
        problem: 'Two similar triangles have corresponding sides 4 cm and 12 cm. If the smaller triangle has area 10 cm², find the area of the larger triangle.',
        steps: [
          'Linear scale factor k = 12 / 4 = 3.',
          'Area scale factor = k² = 3² = 9.',
          'Larger area = 10 × 9 = 90 cm².',
        ],
        answer: '90 cm².',
      },
      {
        problem: 'A 1.6 m boy casts a 2 m shadow at the same time a school block casts a 15 m shadow. Find the building height.',
        steps: [
          'Similar triangles: H / 1.6 = 15 / 2.',
          'H = 1.6 × 7.5 = 12 m.',
        ],
        answer: '12 m.',
      },
      {
        problem: 'State whether two triangles with angles 40°, 60°, 80° and sides 3, 4, 5 vs 6, 8, 10 are congruent or similar.',
        steps: [
          'Angles match identically, and sides are in ratio 1 : 2 (NOT equal!).',
          'So they are similar, NOT congruent.',
        ],
        answer: 'Similar (scale factor 2).',
      },
    ],
    keyPoints: [
      'Congruence tests: SSS, SAS, ASA, RHS.',
      'AAA proves SIMILARITY only, never congruence.',
      'Lengths × k, Areas × k², Volumes × k³.',
    ],
    topicSummary: 'Congruence proves exact geometric twins (SSS, SAS, ASA, RHS), while similarity preserves angles and scales lengths, areas, and volumes by k, k², and k³.',
    practiceQuestions: [
      { question: 'List the four conditions proving two triangles are congruent.', answer: 'SSS, SAS (included angle), ASA/AAS, and RHS.' },
      { question: 'Why does AAA not prove congruence?', answer: 'Equal angles guarantee identical shape (similarity), not identical size (one triangle could be scaled larger).' },
      { question: 'Two similar triangles have corresponding sides 5 cm and 15 cm. If one remaining side of the small triangle is 7 cm, find its matching side.', answer: 'k = 15/5 = 3 ⇒ 7 × 3 = 21 cm.' },
      { question: 'Two similar jugs have heights in ratio 2 : 3. Find the ratio of their (a) surface areas and (b) volumes.', answer: '(a) 2² : 3² = 4 : 9; (b) 2³ : 3³ = 8 : 27.' },
      { question: 'A 2 m pole casts a 1.5 m shadow while a mast casts a 9 m shadow. Find the mast height.', answer: 'H = 2 × (9 / 1.5) = 2 × 6 = 12 m.' },
      { question: 'State the difference between congruent and similar shapes.', answer: 'Congruent shapes have equal angles AND equal side lengths; similar shapes have equal angles and proportional side lengths.' },
    ],
  },
  {
    id: 'jss3-mathematics-t2-s3',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 3,
    title: 'Trigonometry: SOH-CAH-TOA',
    summary: 'Label opposite, adjacent, and hypotenuse accurately inside right-angled triangles and solve missing sides and angles with sin, cos, and tan.',
    readMinutes: 12,
    notes: [
      'SOH-CAH-TOA works ONLY in right-angled triangles (one 90° angle!).',
      'Hypotenuse (H) is ALWAYS the longest side directly opposite the 90° right angle.',
      'Opposite (O) faces the marked acute angle θ; Adjacent (A) sits beside θ (not the hypotenuse).',
      'sin θ = O / H  |  cos θ = A / H  |  tan θ = O / A.',
      'To find an UNKNOWN angle θ, use the inverse keys: sin⁻¹, cos⁻¹, or tan⁻¹.',
    ],
    introduction:
      'Whenever you know one acute angle and one side of a right-angled triangle, trigonometry unlocks every remaining side and angle automatically! SOH-CAH-TOA is one of the most useful tools in surveying, navigation, carpentry, and senior-school physics.',
    definitions: [
      { term: 'Hypotenuse (H)', meaning: 'The longest side of a right-angled triangle, sitting opposite the 90° angle.' },
      { term: 'Opposite Side (O)', meaning: 'The side directly across from the chosen acute angle θ.' },
      { term: 'Adjacent Side (A)', meaning: 'The shorter side forming the angle θ together with the hypotenuse.' },
      { term: 'Trigonometric Ratios', meaning: 'Fixed side ratios (sin, cos, tan) determined solely by the angle θ.' },
    ],
    formulas: [
      { label: 'Sine', expression: 'sin θ = Opposite / Hypotenuse  (SOH)', notes: 'Always ≤ 1 for acute angles.' },
      { label: 'Cosine', expression: 'cos θ = Adjacent / Hypotenuse  (CAH)', notes: 'Always ≤ 1 for acute angles.' },
      { label: 'Tangent', expression: 'tan θ = Opposite / Adjacent  (TOA)', notes: 'Can exceed 1 (e.g., tan 45° = 1; tan 60° ≈ 1.732).' },
      { label: 'Special angles', expression: 'sin 30° = 0.5 | cos 60° = 0.5 | tan 45° = 1', notes: 'Very common in BECE objective questions without calculators!' },
    ],
    sections: [
      {
        heading: 'Labelling Sides Before Picking a Ratio',
        paragraphs: [
          'Opposite and Adjacent SWAP places depending on which acute angle θ you choose! Always mark θ clearly first, locate H opposite 90°, draw an arrow straight across from θ to mark O, and label the leftover side A. Circle the two sides involved (known + unknown) to pick SOH, CAH, or TOA immediately.'
        ],
      },
      {
        heading: 'When the Unknown Is in the Denominator',
        paragraphs: [
          'If sin 30° = 8 / x, multiply both sides by x first (x sin 30° = 8), then divide: x = 8 / sin 30° = 8 / 0.5 = 16! Never multiply 8 × sin 30° when x sits on the bottom.'
        ],
      },
    ],
    typesList: [
      { name: 'SOH (Sine)', description: 'Links Opposite and Hypotenuse.', example: 'sin 30° = 1/2' },
      { name: 'CAH (Cosine)', description: 'Links Adjacent and Hypotenuse.', example: 'cos 60° = 1/2' },
      { name: 'TOA (Tangent)', description: 'Links Opposite and Adjacent.', example: 'tan 45° = 1' },
    ],
    characteristics: [
      'Valid strictly for right-angled triangles.',
      'sin θ and cos θ never exceed 1.',
      'Calculator must be set to DEG (degrees), never RAD!',
      'tan θ = sin θ / cos θ.',
    ],
    advantages: [
      'Computes inaccessible heights, roof pitches, and ladder angles effortlessly.',
    ],
    disadvantages: [
      'Misidentifying O and A relative to θ gives inverted wrong ratios.',
    ],
    table: {
      title: 'Key Special Angle Values (30°, 45°, 60°)',
      headers: ['Angle θ', 'sin θ', 'cos θ', 'tan θ'],
      rows: [
        ['30°', '1/2 (0.5)', '√3/2 (0.866)', '1/√3 (0.577)'],
        ['45°', '√2/2 (0.707)', '√2/2 (0.707)', '1.000'],
        ['60°', '√3/2 (0.866)', '1/2 (0.5)', '√3 (1.732)'],
      ],
    },
    diagram: {
      title: 'Labelling H, O, A Relative to Angle θ',
      ascii:
`          /|
     H   / |  O  (faces θ)
        /  |
       /θ__|  90°
         A   (beside θ)`,
      description: 'H always faces 90°; O always faces the marked angle θ; A lies alongside θ.',
    },
    workedExamples: [
      {
        problem: 'In right triangle ABC (∠B = 90°), ∠A = 30° and hypotenuse AC = 14 cm. Find BC.',
        steps: [
          'Relative to ∠A = 30°, BC is Opposite and AC = 14 cm is Hypotenuse → use SOH.',
          'sin 30° = BC / 14 ⇒ 0.5 = BC / 14.',
          'BC = 14 × 0.5 = 7 cm.',
        ],
        answer: 'BC = 7 cm.',
      },
      {
        problem: 'A ladder leans against a vertical wall at 60° to the ground, foot 3 m from the wall. Find the ladder length.',
        steps: [
          'Ground distance 3 m is Adjacent to 60°; ladder L is Hypotenuse → use CAH.',
          'cos 60° = 3 / L ⇒ 0.5 = 3 / L.',
          'L = 3 / 0.5 = 6 m.',
        ],
        answer: '6 m.',
      },
      {
        problem: 'In a right triangle, Opposite = 5 cm and Adjacent = 5 cm. Find angle θ.',
        steps: [
          'tan θ = O / A = 5 / 5 = 1.',
          'θ = tan⁻¹(1) = 45°.',
        ],
        answer: '45°.',
      },
    ],
    keyPoints: [
      'SOH: sin = O/H | CAH: cos = A/H | TOA: tan = O/A.',
      'Check calculator shows DEG mode.',
      'Memorise sin 30° = cos 60° = 0.5 and tan 45° = 1.',
      'If x is on the bottom, swap x with the trig value (x = O / sin θ).',
    ],
    topicSummary: 'SOH-CAH-TOA connects angles and side ratios inside any right-angled triangle, turning practical height, slope, and distance questions into crisp 3-line calculations.',
    practiceQuestions: [
      { question: 'Write down the definitions of sin θ, cos θ, and tan θ.', answer: 'sin θ = O/H, cos θ = A/H, tan θ = O/A.' },
      { question: 'In a right triangle, θ = 45° and Adjacent = 8 cm. Find Opposite.', answer: 'tan 45° = O / 8 ⇒ 1 = O / 8 ⇒ O = 8 cm.' },
      { question: 'Given sin θ = 0.5, find acute angle θ.', answer: 'θ = 30°.' },
      { question: 'A hypotenuse is 20 cm and ∠θ = 60°. Find the Adjacent side.', answer: 'A = 20 × cos 60° = 20 × 0.5 = 10 cm.' },
      { question: 'If O = 9 cm and H = 15 cm, compute sin θ and cos θ.', answer: 'A = √(15²−9²) = 12 cm. sin θ = 9/15 = 0.6; cos θ = 12/15 = 0.8.' },
      { question: 'Why is sin 90° equal to 1 while tan 45° equals 1?', answer: 'At 45° the two legs are equal so O/A = 1; at 90° Opposite equals Hypotenuse in the unit circle limit.' },
    ],
  },
  {
    id: 'jss3-mathematics-t2-s4',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 4,
    title: 'Angles of Elevation & Depression',
    summary: 'Sketch horizontal sightlines cleanly, apply alternate-angle equivalence, and solve real tower, cliff, and eye-height problems.',
    readMinutes: 11,
    notes: [
      'Angle of ELEVATION is measured UPWARD from the horizontal line of sight to a higher object.',
      'Angle of DEPRESSION is measured DOWNWARD from the horizontal line of sight to a lower object.',
      'Both angles are ALWAYS measured from the HORIZONTAL — never from a vertical wall or pole!',
      'By alternate interior angles (Z-angles between parallel horizontals), angle of depression from top = angle of elevation from bottom.',
      'If observer eye-height h is given, ADD h at the end to obtain full object height!',
    ],
    introduction:
      'Standing on the street looking UP at the roof of a tall church creates an angle of elevation; standing on a cliff looking DOWN at a fishing canoe creates an angle of depression. Both use horizontal sightlines and SOH-CAH-TOA tangent ratios directly.',
    definitions: [
      { term: 'Angle of Elevation', meaning: 'The acute angle upward between an observer’s horizontal eye line and the line of sight to a higher point.' },
      { term: 'Angle of Depression', meaning: 'The acute angle downward between an observer’s horizontal eye line and the line of sight to a lower point.' },
      { term: 'Horizontal Line of Sight', meaning: 'A level line parallel to flat ground originating from the observer’s eye.' },
    ],
    formulas: [
      { label: 'Tower height (no eye height)', expression: 'tan θ = height / horizontal distance', notes: 'Rearrange: height = distance × tan θ.' },
      { label: 'Full height with observer eye height e', expression: 'Total H = e + d × tan θ', notes: 'Forgetting to add eye height e is a classic BECE error!' },
      { label: 'Alternate-angle equivalence', expression: 'Depression (top → bottom) = Elevation (bottom → top)', notes: 'Because upper and lower horizontals are parallel.' },
    ],
    sections: [
      {
        heading: 'Always Draw the Horizontal Dotted Line First',
        paragraphs: [
          'The biggest mistake students make with depression angles is placing θ against the vertical cliff wall instead of against the horizontal top line! Always draw a horizontal dotted line straight out from the observer’s eyes FIRST, then bend upward (elevation) or downward (depression) to form θ.'
        ],
      },
      {
        heading: 'Two-Step Sightline Problems',
        paragraphs: [
          'When asked how far a boat moves toward a lighthouse as depression shifts from 30° to 45°, solve TWO separate right triangles from the lighthouse base to find horizontal distances d₁ and d₂, then subtract d₁ − d₂.'
        ],
      },
    ],
    typesList: [
      { name: 'Angle of Elevation', description: 'Looking UP from horizontal.', example: 'Ground observer sighting top of mast' },
      { name: 'Angle of Depression', description: 'Looking DOWN from horizontal.', example: 'Lighthouse guard spotting boat on water' },
    ],
    characteristics: [
      'Always measured from horizontal, never vertical.',
      'Parallel horizontals make top depression = bottom elevation.',
      'Most problems use tan θ (Opposite / Adjacent).',
    ],
    advantages: [
      'Solves building heights, cliff distances, and aircraft glide paths without direct measurement.',
    ],
    disadvantages: [
      'Skipping the eye-height addition leaves final height slightly too short.',
    ],
    table: {
      title: 'Elevation vs Depression Quick Check',
      headers: ['Feature', 'Elevation', 'Depression'],
      rows: [
        ['Observer position', 'Lower than target', 'Higher than target'],
        ['Measured from', 'Horizontal upward', 'Horizontal downward'],
        ['Relationship', 'Equal to alternate depression angle', 'Equal to alternate elevation angle'],
      ],
    },
    diagram: {
      title: 'Equal Alternate Angles (Depression = Elevation)',
      ascii:
`   Observer ----(Horizontal)----
             \\ θ_dep
              \\
               \\   (Z-angles equal!)
            θ_el\\
   Ground -------* Boat`,
      description: 'Because the top horizontal sightline and flat ground/sea are parallel, θ_dep equals θ_el inside the right triangle.',
    },
    workedExamples: [
      {
        problem: 'From a point 30 m from the foot of a mast, the angle of elevation of the top is 45°. Find the mast height.',
        steps: [
          'tan 45° = h / 30.',
          '1 = h / 30 ⇒ h = 30 m.',
        ],
        answer: '30 m.',
      },
      {
        problem: 'A 1.5 m tall girl stands 20 m from a tree. The angle of elevation of the treetop from her eyes is 30°. Find the full height of the tree (tan 30° = 0.577).',
        steps: [
          'Height above eye level = 20 × tan 30° = 20 × 0.577 = 11.54 m.',
          'Add eye height: 11.54 + 1.5 = 13.04 m.',
        ],
        answer: '13.04 m (≈ 13.0 m).',
      },
      {
        problem: 'From the top of a 40 m cliff, the angle of depression of a canoe is 60°. Find how far the canoe is from the cliff base (tan 60° = 1.732).',
        steps: [
          'Alternate angle at canoe = 60°.',
          'tan 60° = 40 / d ⇒ d = 40 / 1.732 ≈ 23.1 m.',
        ],
        answer: '23.1 m.',
      },
    ],
    keyPoints: [
      'Always measure elevation and depression from the HORIZONTAL.',
      'Angle of depression from top = angle of elevation from bottom.',
      'Add observer eye height at the very end when given.',
      'tan θ = height / horizontal distance.',
    ],
    topicSummary: 'Elevation and depression angles turn outdoor sighting problems into right-angled tangent triangles, linking parallel horizontal lines cleanly with alternate Z-angles.',
    practiceQuestions: [
      { question: 'Define angle of elevation and angle of depression.', answer: 'Elevation is the angle upward from horizontal to a higher target; depression is the angle downward from horizontal to a lower target.' },
      { question: 'From 50 m away, the elevation of a tower top is 45°. Find the tower height.', answer: 'h = 50 × tan 45° = 50 × 1 = 50 m.' },
      { question: 'Why is the angle of depression from a roof equal to the angle of elevation from the ground?', answer: 'Because the horizontal eye line and the ground are parallel, forming equal alternate interior (Z) angles.' },
      { question: 'A 1.8 m man stands 10 m from a flagpole. Elevation of the top is 45°. Find the pole height.', answer: '1.8 + 10 × 1 = 11.8 m.' },
      { question: 'From a 25 m balcony, the depression of a car is 30° (tan 30° = 0.577). Find its horizontal distance.', answer: 'd = 25 / 0.577 ≈ 43.3 m.' },
      { question: 'Which trig ratio is used most often in elevation/depression problems linking height and ground distance?', answer: 'Tangent (tan θ = Opposite / Adjacent).' },
    ],
  },
  {
    id: 'jss3-mathematics-t2-s5',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 5,
    title: 'Pythagoras’ Theorem Applications',
    summary: 'Apply c² = a² + b² to find diagonals, ladder heights, shortest distances, and recognise Pythagorean triples instantly.',
    readMinutes: 10,
    notes: [
      'In any right-angled triangle, c² = a² + b², where c is the hypotenuse (longest side opposite 90°).',
      'To find a shorter leg: a² = c² − b² (SUBTRACT squares!).',
      'Classic Pythagorean triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25) — and their multiples like (6,8,10)!',
      'Apply Pythagoras to rectangle diagonals, rhombus diagonals, ladders, isosceles triangle heights, and bearings.',
      'Converse check: if a² + b² = c², the triangle MUST be right-angled!',
    ],
    introduction:
      'Builders check square room corners using a 3–4–5 rope triangle! Pythagoras’ theorem turns any right-angled corner into exact distance measurement—whether sizing a TV screen diagonal, finding a roof rafter, or calculating a canoe’s straight shortcut across a river.',
    definitions: [
      { term: 'Pythagoras’ Theorem', meaning: 'In any right-angled triangle, the square on the hypotenuse equals the sum of the squares on the other two sides (c² = a² + b²).' },
      { term: 'Pythagorean Triple', meaning: 'Three positive integers (a, b, c) satisfying a² + b² = c² exactly (e.g., 3, 4, 5).' },
      { term: 'Hypotenuse', meaning: 'The longest side directly opposite the 90° right angle.' },
    ],
    formulas: [
      { label: 'Finding hypotenuse', expression: 'c = √(a² + b²)', notes: 'Add the squares of the two shorter sides.' },
      { label: 'Finding shorter leg', expression: 'a = √(c² − b²)', notes: 'Always subtract SMALLER square from HYPOTENUSE square!' },
    ],
    sections: [
      {
        heading: 'Add vs Subtract Decision',
        paragraphs: [
          'Ask one question before pressing square root: "Am I finding the longest side (opposite 90°)?" YES → ADD squares. NO → SUBTRACT squares (hypotenuse² − known leg²). Doing that quick check guarantees the answer is never larger than the hypotenuse!'
        ],
      },
      {
        heading: 'Spotting Hidden Right Angles',
        paragraphs: [
          'Drop a perpendicular altitude inside an isosceles or equilateral triangle to bisect the base into two matching right triangles. Similarly, the two diagonals of a rhombus bisect each other at 90°, turning side lengths into quick Pythagorean triples.'
        ],
      },
    ],
    typesList: [
      { name: 'Triple (3, 4, 5)', description: 'Multiples: (6,8,10), (9,12,15), (12,16,20).', example: '3² + 4² = 9 + 16 = 25 = 5²' },
      { name: 'Triple (5, 12, 13)', description: 'Multiples: (10,24,26).', example: '5² + 12² = 25 + 144 = 169 = 13²' },
      { name: 'Triple (8, 15, 17)', description: 'Common BECE exam triple.', example: '8² + 15² = 64 + 225 = 289 = 17²' },
    ],
    characteristics: [
      'Works ONLY in right-angled triangles.',
      'Hypotenuse is ALWAYS strictly the longest side.',
      'Never simplify √(a² + b²) to a + b!',
    ],
    advantages: [
      'Instant mental calculation using common triples saves huge exam time.',
    ],
    disadvantages: [
      'Subtracting in the wrong order yields an impossible negative under the square root.',
    ],
    table: {
      title: 'Common Pythagorean Triples',
      headers: ['Base Triple', '×2 Multiple', '×3 Multiple'],
      rows: [
        ['3, 4, 5', '6, 8, 10', '9, 12, 15'],
        ['5, 12, 13', '10, 24, 26', '15, 36, 39'],
        ['8, 15, 17', '16, 30, 34', '24, 45, 51'],
        ['7, 24, 25', '14, 48, 50', '21, 72, 75'],
      ],
    },
    diagram: {
      title: 'Classic 3–4–5 Right Triangle',
      ascii:
`       /|
   5  / |  3
     /  |
    /___| 90°
      4    (3² + 4² = 9 + 16 = 25 = 5²)`,
      description: 'The sum of the squares on legs 3 and 4 equals the square on hypotenuse 5.',
    },
    workedExamples: [
      {
        problem: 'A 13 m ladder leans against a wall with its foot 5 m from the base. How high up the wall does it reach?',
        steps: [
          'Finding shorter vertical leg h ⇒ subtract squares.',
          'h² = 13² − 5² = 169 − 25 = 144.',
          'h = √144 = 12 m.',
        ],
        answer: '12 m.',
      },
      {
        problem: 'A rectangle measures 9 cm by 12 cm. Calculate its diagonal length.',
        steps: [
          'Diagonal is hypotenuse: d² = 9² + 12² = 81 + 144 = 225.',
          'd = √225 = 15 cm.',
        ],
        answer: '15 cm.',
      },
      {
        problem: 'Test whether sides 8 cm, 15 cm, and 18 cm form a right-angled triangle.',
        steps: [
          '8² + 15² = 64 + 225 = 289.',
          '18² = 324.',
          '289 ≠ 324, so NOT right-angled.',
        ],
        answer: 'No, because 8² + 15² ≠ 18².',
      },
    ],
    keyPoints: [
      'Longest side (hypotenuse) → ADD squares.',
      'Shorter side → SUBTRACT squares.',
      'Memorise (3,4,5), (5,12,13), (8,15,17), (7,24,25).',
      'Check √(a² + b²) ≠ a + b!',
    ],
    topicSummary: 'Pythagoras’ theorem solves right-angled distance, diagonal, and corner-checking problems accurately using c² = a² + b² and fast integer triples.',
    practiceQuestions: [
      { question: 'Find the hypotenuse of a right triangle with legs 6 cm and 8 cm.', answer: '√(36 + 64) = √100 = 10 cm.' },
      { question: 'Find the missing shorter leg if hypotenuse = 25 cm and one leg = 7 cm.', answer: '√(625 − 49) = √576 = 24 cm.' },
      { question: 'A ship sails 12 km east and 5 km north. Find its straight distance from start.', answer: '√(144 + 25) = √169 = 13 km.' },
      { question: 'Find the diagonal of a square of side 10 cm (leave in surd or 1 d.p.).', answer: '√(100 + 100) = √200 = 10√2 ≈ 14.1 cm.' },
      { question: 'Determine whether (9, 12, 15) is a Pythagorean triple.', answer: 'Yes: 81 + 144 = 225 = 15².' },
      { question: 'An isosceles triangle has equal sides 10 cm and base 12 cm. Find its vertical height.', answer: 'Half base = 6 cm; h = √(10² − 6²) = √64 = 8 cm.' },
    ],
  },
  {
    id: 'jss3-mathematics-t2-s6',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 6,
    title: 'Circle Theorems Intro',
    summary: 'Apply the foundational BECE circle theorems: angle at centre = 2× circumference, semicircle = 90°, same segment angles, tangent ⊥ radius, and cyclic quads.',
    readMinutes: 12,
    notes: [
      'Angle at the CENTRE = 2 × angle at the CIRCUMFERENCE standing on the same arc.',
      'Angle in a SEMICIRCLE (standing on a diameter) is always exactly 90°.',
      'Angles in the SAME segment (on the same chord) are EQUAL.',
      'Opposite angles of a CYCLIC quadrilateral add up to 180°.',
      'A tangent to a circle meets the radius at 90° (perpendicular) at the point of contact.',
    ],
    introduction:
      'Circles are perfectly symmetrical, so chords, arcs, radii, and tangents obey remarkably clean angle rules. Memorising these five core circle theorems lets you solve multi-step BECE geometry diagrams in just two or three sharp deductions!',
    definitions: [
      { term: 'Chord', meaning: 'A straight line joining two points on a circle’s circumference.' },
      { term: 'Cyclic Quadrilateral', meaning: 'A four-sided shape whose four corners (vertices) all lie directly on the circumference of a circle.' },
      { term: 'Tangent', meaning: 'A straight line touching a circle at exactly one point.' },
      { term: 'Arc', meaning: 'A continuous curved section along the circumference of a circle.' },
    ],
    formulas: [
      { label: 'Centre vs circumference', expression: '∠centre = 2 × ∠circumference', notes: 'Both angles must stand on the exact SAME arc.' },
      { label: 'Semicircle theorem', expression: '∠on diameter = 90°', notes: 'Always spot diameters passing through centre O!' },
      { label: 'Cyclic quadrilateral', expression: 'A + C = 180°  and  B + D = 180°', notes: 'Opposite corners are supplementary.' },
    ],
    sections: [
      {
        heading: 'Using Isosceles Radius Triangles',
        paragraphs: [
          'Every line drawn from centre O to the circumference is a RADIUS of equal length! Therefore any triangle formed by two radii (e.g., ΔOAB) is ISOSCELES—so its two base angles are automatically equal. Spotting hidden radius triangles unlocks half of all circle problems.'
        ],
      },
      {
        heading: 'Chords and Perpendicular Bisectors',
        paragraphs: [
          'A straight line drawn from centre O perpendicular to any chord BISECTS that chord exactly in half—creating two neat congruent right-angled triangles solvable by Pythagoras’ theorem!'
        ],
      },
    ],
    typesList: [
      { name: 'Centre = 2 × Circumference', description: 'Same arc rule.', example: 'Centre 110° ⇒ circumference 55°' },
      { name: 'Angle in Semicircle', description: 'Subtended by diameter.', example: 'Always 90°' },
      { name: 'Same Segment Angles', description: 'Bow-tie shape inside circle.', example: 'Equal angles facing same arc' },
      { name: 'Cyclic Quad', description: '4 corners on circle.', example: 'Opposite angles sum to 180°' },
      { name: 'Tangent ⊥ Radius', description: 'Meets at right angle.', example: '90° at contact point' },
    ],
    characteristics: [
      'Always write the short theorem reason beside every angle step in theory exams!',
      'Opposite angles of a cyclic quad sum to 180° (NOT adjacent angles!).',
      'Two tangents drawn from the same external point to a circle have equal length.',
    ],
    advantages: [
      'Turns tricky circular diagrams into simple mental arithmetic.',
    ],
    disadvantages: [
      'Applying centre = 2× circumference to arcs facing opposite directions gives wrong answers.',
    ],
    table: {
      title: 'Five Essential JSS3 Circle Theorems',
      headers: ['Theorem', 'Rule', 'Quick Clue in Diagram'],
      rows: [
        ['1. Centre & Circumference', 'Centre = 2 × Circ.', 'Arrowhead pointing to O'],
        ['2. Semicircle', 'Angle = 90°', 'Base chord passes through O'],
        ['3. Same Segment', 'Angles are equal', 'Butterfly / bow-tie corners'],
        ['4. Cyclic Quad', 'Opposite sum = 180°', 'All 4 vertices touch circle'],
        ['5. Tangent & Radius', 'Angle = 90°', 'Line grazing circle edge once'],
      ],
    },
    diagram: {
      title: 'Angle at Centre = 2× Circumference & Semicircle',
      ascii:
`          (x) Circumference             (90°)
          / \\                           /   \\
         / O \\                         /  O  \\
        /(2x) \\                       *-------* Diameter
       A-------B                      Semicircle!`,
      description: 'An angle subtended at centre O is twice the angle at the circumference on the same arc; when the chord passes through O (diameter), the angle is 90°.',
    },
    workedExamples: [
      {
        problem: 'In a circle with centre O, angle at the circumference standing on arc AB is 42°. Find ∠AOB.',
        steps: [
          'Angle at centre = 2 × angle at circumference (same arc AB).',
          '∠AOB = 2 × 42° = 84°.',
        ],
        answer: '84°.',
      },
      {
        problem: 'PQRS is a cyclic quadrilateral with ∠P = 112° and ∠Q = 74°. Find ∠R and ∠S.',
        steps: [
          'Opposite angles sum to 180°.',
          '∠R = 180° − 112° = 68°.',
          '∠S = 180° − 74° = 106°.',
        ],
        answer: '∠R = 68°, ∠S = 106°.',
      },
      {
        problem: 'A chord 16 cm long sits 6 cm from the centre of a circle. Find the circle’s radius.',
        steps: [
          'Perpendicular from centre bisects chord: half chord = 16 / 2 = 8 cm.',
          'Apply Pythagoras: r = √(8² + 6²) = √(64 + 36) = √100 = 10 cm.',
        ],
        answer: '10 cm.',
      },
    ],
    keyPoints: [
      'Centre = 2 × Circumference (same arc).',
      'Semicircle angle = 90°; Tangent ⊥ Radius = 90°.',
      'Same-segment angles are equal; Cyclic quad opposite angles = 180°.',
      'Radius triangles are isosceles; centre perpendicular bisects any chord.',
    ],
    topicSummary: 'Circle theorems connect radii, chords, diameters, tangents, and cyclic quadrilaterals through five dependable angle laws essential for BECE geometry.',
    practiceQuestions: [
      { question: 'If ∠AOB = 136° at the centre of a circle, find ∠ACB on the major arc.', answer: '136° ÷ 2 = 68°.' },
      { question: 'AB is a diameter and C lies on the circumference. If ∠CAB = 35°, find ∠CBA.', answer: '∠ACB = 90° (semicircle), so ∠CBA = 180° − 90° − 35° = 55°.' },
      { question: 'In cyclic quadrilateral ABCD, ∠A = 85° and ∠B = 100°. Find ∠C and ∠D.', answer: '∠C = 95°, ∠D = 80°.' },
      { question: 'State the angle between a tangent and the radius drawn to its point of contact.', answer: '90° (they are perpendicular).' },
      { question: 'A circle of radius 13 cm has a chord 5 cm from the centre. Find the full length of the chord.', answer: 'Half chord = √(13²−5²) = 12 cm ⇒ full chord = 24 cm.' },
      { question: 'Are adjacent angles of a cyclic quadrilateral always equal to 180°? Explain.', answer: 'No; only OPPOSITE angles of a cyclic quadrilateral are guaranteed to sum to 180°.' },
    ],
  },
  {
    id: 'jss3-mathematics-t2-s7',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 7,
    title: 'Geometric Constructions & Loci',
    summary: 'Construct perpendicular and angle bisectors, standard angles (60°, 90°, 30°, 45°) with compass and ruler, and trace the four basic loci.',
    readMinutes: 10,
    notes: [
      'Leave ALL pencil construction arcs visible in BECE exams — never erase them!',
      'Perpendicular bisector of AB = locus of points EQUIDISTANT from two points A and B.',
      'Angle bisector of ∠ABC = locus of points EQUIDISTANT from two intersecting lines AB and BC.',
      'Circle centre O, radius r = locus of points at a fixed distance r from a single point O.',
      'Two parallel lines at distance d from line L = locus of points at constant distance d from straight line L.',
    ],
    introduction:
      'Architects and road engineers locate exact sites—like placing a clinic equally far from two villages or fencing a safe zone around a radio mast—using ruler, compasses, and loci rules.',
    definitions: [
      { term: 'Locus', meaning: 'The exact path or region traced out by all points obeying a given geometric condition (plural: loci).' },
      { term: 'Perpendicular Bisector', meaning: 'A line cutting a segment cleanly in half at exactly 90°.' },
      { term: 'Angle Bisector', meaning: 'A ray splitting an angle into two equal halves.' },
      { term: 'Equidistant', meaning: 'Being at exactly the same shortest perpendicular distance from two points or lines.' },
    ],
    formulas: [
      { label: 'Core compass angles', expression: '60° (single arc) → 30° (bisect 60°) | 90° (perp.) → 45° (bisect 90°)', notes: '120° = two 60° arcs on a straight line.' },
    ],
    sections: [
      {
        heading: 'Constructing Accurate Bisectors & Angles',
        paragraphs: [
          'For a perpendicular bisector of AB, open the compass slightly wider than HALF of AB, draw matching arcs above and below from A and then from B, and rule straight through both arc intersections. To construct 60°, draw an arc centred at the vertex; keep the exact same radius, step to where the arc cuts the baseline, and mark one crossing arc!'
        ],
      },
      {
        heading: 'The Four Standard BECE Loci Rules',
        paragraphs: [
          'Always match the English phrase cleanly: (1) "fixed distance from a point" → Circle. (2) "equidistant from two points" → Perpendicular bisector. (3) "equidistant from two lines" → Angle bisector. (4) "fixed distance from a line" → Pair of parallel lines.'
        ],
      },
    ],
    typesList: [
      { name: 'Point Locus (Circle)', description: 'Fixed distance r from point O.', example: 'Goat tethered by 5 m rope' },
      { name: 'Two-Point Locus', description: 'Perpendicular bisector of segment AB.', example: 'Equidistant from Lagos and Ibadan markers' },
      { name: 'Two-Line Locus', description: 'Angle bisector of angle between lines.', example: 'Path equidistant from two meeting walls' },
      { name: 'Single-Line Locus', description: 'Parallel lines at distance d on both sides.', example: 'Safety margin 2 m from a railway track' },
    ],
    characteristics: [
      'Use a sharp pencil and tight compass screw so arcs never slip.',
      'Never erase construction arcs—examiners award marks specifically for visible arcs!',
      'Keep radius constant when constructing 60° and perpendicular bisectors.',
    ],
    advantages: [
      'Constructs exact right angles and equal splits without relying on a protractor.',
    ],
    disadvantages: [
      'Blunt pencils or slipping compasses shift intersections by several millimetres.',
    ],
    table: {
      title: 'The Four Fundamental Loci',
      headers: ['Condition in Question', 'Locus Shape'],
      rows: [
        ['Fixed distance r from point A', 'Circle, centre A, radius r'],
        ['Equidistant from points A and B', 'Perpendicular bisector of AB'],
        ['Equidistant from lines AB and AC', 'Angle bisector of ∠BAC'],
        ['Fixed distance d from straight line L', 'Two parallel lines d away from L'],
      ],
    },
    diagram: {
      title: 'Perpendicular Bisector Construction Arcs',
      ascii:
`          X  (arcs cross above)
          |
     A ---+--- B   (cuts AB cleanly at 90° midpoint!)
          |
          X  (arcs cross below)`,
      description: 'Keeping compass radius fixed (> ½AB) from A and B gives two exact crossing points defining the perpendicular bisector.',
    },
    workedExamples: [
      {
        problem: 'Explain how to construct a 30° angle using only a ruler and pair of compasses.',
        steps: [
          'Draw a straight baseline and construct a 60° angle using an arc and matching step-off arc.',
          'Bisect that 60° angle using equal arcs from both arms.',
          'Rule from the vertex through the arc crossing to obtain 30°.',
        ],
        answer: 'Construct 60° first, then bisect it once to get 30°.',
      },
      {
        problem: 'A treasure chest is buried inside a rectangular field, equidistant from corners A and B, and exactly 4 m from post C. Name the two loci to draw.',
        steps: [
          '"Equidistant from points A and B" → perpendicular bisector of AB.',
          '"Exactly 4 m from point C" → circle centred at C with scaled radius 4 m.',
          'Their intersection gives the exact burial spot(s).',
        ],
        answer: 'Perpendicular bisector of AB and a circle of radius 4 m centred at C.',
      },
      {
        problem: 'How would you obtain a 135° angle with compasses?',
        steps: [
          'Construct a 90° perpendicular angle.',
          'Bisect the adjacent 90° angle on the straight line (gives 45°).',
          '90° + 45° = 135°!',
        ],
        answer: 'Construct 90° and add half of the neighbouring 90° (45°) to form 135°.',
      },
    ],
    keyPoints: [
      'NEVER erase construction arcs!',
      '1 point → Circle; 2 points → Perp. bisector; 2 lines → Angle bisector; 1 line → Parallels.',
      '60° → bisect → 30°; 90° → bisect → 45°.',
    ],
    topicSummary: 'Geometric constructions produce precise angles and bisectors with ruler and compasses, while the four standard loci solve real spatial-location problems cleanly.',
    practiceQuestions: [
      { question: 'What is the locus of points equidistant from two fixed points P and Q?', answer: 'The perpendicular bisector of the line segment PQ.' },
      { question: 'What is the locus of a tip of a minute hand moving around a wall clock?', answer: 'A circle centred at the clock pivot with radius equal to the hand’s length.' },
      { question: 'Describe the locus of points equidistant from two intersecting roads.', answer: 'The angle bisectors of the angles formed between the two roads.' },
      { question: 'How do you construct a 45° angle without a protractor?', answer: 'Construct a 90° perpendicular line, then bisect it once.' },
      { question: 'Why must construction arcs be left visible after ruling the final line?', answer: 'Examiners check arcs as proof that compass construction was used rather than a protractor.' },
      { question: 'What is the locus of points 3 cm away from a straight line segment AB?', answer: 'Two parallel straight lines 3 cm on either side (plus semicircles of radius 3 cm around endpoints A and B).' },
    ],
  },
  {
    id: 'jss3-mathematics-t2-s8',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 8,
    title: 'Areas & Volumes of Compound Solids',
    summary: 'Break compound shapes and 3D solids (cylinders, cones, spheres, prisms, cuboids) into simple parts to compute total area and volume cleanly.',
    readMinutes: 12,
    notes: [
      'Compound area = split into rectangles, triangles, semicircles, or trapeziums — add parts (or subtract cut-out holes!).',
      'Prism / Cylinder volume = Cross-sectional area × Length/Height (V = πr²h for cylinder).',
      'Pyramid / Cone volume = ⅓ × Base area × vertical height (V = ⅓πr²h for cone).',
      'Sphere volume = (4/3)πr³; Surface area = 4πr².',
      'Use π = 22/7 when r is a multiple of 7, otherwise 3.14 (and keep units consistent: 1 L = 1,000 cm³).',
    ],
    introduction:
      'Real water tanks, grain silos, stadiums, and ice-cream cones are rarely single textbook shapes—they combine cylinders with hemispheres, rectangles with semicircles, and cubes with hollowed cores! Splitting compound shapes systematically makes every area and volume calculation easy.',
    definitions: [
      { term: 'Compound Solid', meaning: 'A 3D shape made by joining two or more basic solids together or removing a cavity from one.' },
      { term: 'Cross-Section', meaning: 'The flat face seen when a solid is sliced cleanly straight across.' },
      { term: 'Capacity', meaning: 'The internal liquid volume a hollow container holds, usually measured in litres (1 L = 1,000 cm³).' },
    ],
    formulas: [
      { label: 'Cylinder', expression: 'V = πr²h  |  Curved SA = 2πrh', notes: 'Total closed SA = 2πrh + 2πr².' },
      { label: 'Cone', expression: 'V = ⅓πr²h  |  Curved SA = πrl', notes: 'Slant height l = √(r² + h²).' },
      { label: 'Sphere', expression: 'V = (4/3)πr³  |  SA = 4πr²', notes: 'Hemisphere volume = (2/3)πr³.' },
      { label: 'Capacity conversion', expression: '1,000 cm³ = 1 litre  |  1 m³ = 1,000 litres', notes: 'Watch cm³ vs m³ carefully!' },
    ],
    sections: [
      {
        heading: 'Add vs Subtract Strategy',
        paragraphs: [
          'For a grain silo built from a cylinder topped by a cone, ADD their volumes: V_total = πr²h_cyl + ⅓πr²h_cone. For a hollow cylindrical pipe or shaded border path, SUBTRACT the inner empty area/volume from the outer solid!'
        ],
      },
      {
        heading: 'Surface Area Trap on Joined Solids',
        paragraphs: [
          'When two solids are glued together (like a cone resting cleanly on top of a cylinder), the FLAT circular face where they meet is hidden INSIDE—so do NOT include it in the exposed outer total surface area!'
        ],
      },
    ],
    typesList: [
      { name: 'Joined Solids', description: 'Add volumes; exclude hidden glued faces in SA.', example: 'Silo = cylinder + hemisphere dome' },
      { name: 'Hollow / Cut-Out Solids', description: 'Outer volume minus inner cavity.', example: 'Thick metal water pipe or picture frame' },
    ],
    characteristics: [
      'Always check diameter vs radius (r = d / 2!).',
      '1 litre = 1,000 cm³; 1 m³ = 1,000 litres.',
      'Slant height l in a cone uses Pythagoras: l² = r² + h².',
    ],
    advantages: [
      'Calculates paint needed, concrete volumes, and tank water capacities accurately.',
    ],
    disadvantages: [
      'Forgetting to halve diameter into radius is the #1 mensuration error.',
    ],
    table: {
      title: 'Key 3D Solid Volume Formulas',
      headers: ['Solid', 'Volume Formula', 'Surface Area Note'],
      rows: [
        ['Cuboid', 'l × w × h', '2(lw + lh + wh)'],
        ['Cylinder', 'πr²h', '2πrh + 2πr² (closed)'],
        ['Cone', '⅓πr²h', 'πrl + πr² (l = slant height)'],
        ['Sphere', '(4/3)πr³', '4πr²'],
        ['Triangular Prism', '(½bh) × L', 'Sum all 5 faces'],
      ],
    },
    diagram: {
      title: 'Compound Grain Silo (Cone + Cylinder)',
      ascii:
`          /\\         Cone: V = ⅓πr²h₁
         /__\\
        |    |       Cylinder: V = πr²h₂
        |____|       (Hidden base NOT counted in outer SA!)`,
      description: 'Add the cone volume and cylinder volume for total storage capacity; exclude the hidden seam circle when computing outer surface paint area.',
    },
    workedExamples: [
      {
        problem: 'A cylindrical water tank has diameter 1.4 m and height 2 m. Find its capacity in litres (π = 22/7).',
        steps: [
          'Radius r = 1.4 / 2 = 0.7 m.',
          'Volume V = (22/7) × 0.7 × 0.7 × 2 = 22 × 0.1 × 0.7 × 2 = 3.08 m³.',
          'Convert to litres (×1,000): 3.08 × 1,000 = 3,080 litres.',
        ],
        answer: '3,080 litres.',
      },
      {
        problem: 'A cone of radius 7 cm and height 9 cm sits snugly atop a cylinder of radius 7 cm and height 10 cm. Find total volume (π = 22/7).',
        steps: [
          'Cylinder V = (22/7) × 7² × 10 = 154 × 10 = 1,540 cm³.',
          'Cone V = ⅓ × (22/7) × 7² × 9 = 154 × 3 = 462 cm³.',
          'Total V = 1,540 + 462 = 2,002 cm³.',
        ],
        answer: '2,002 cm³.',
      },
      {
        problem: 'Find the volume of a hollow concrete pipe 100 cm long with outer radius 7 cm and inner radius 5 cm (π = 22/7).',
        steps: [
          'V = π(R² − r²)h = (22/7) × (49 − 25) × 100.',
          'Compute: (22/7) × 24 × 100 ≈ 7,542.9 cm³.',
        ],
        answer: '≈ 7,542.9 cm³.',
      },
    ],
    keyPoints: [
      'Always halve diameter → radius r = d/2.',
      'Add joined solids; subtract hollowed cavities.',
      'Exclude hidden touching faces from outer surface area.',
      '1,000 cm³ = 1 L; 1 m³ = 1,000 L.',
    ],
    topicSummary: 'Decomposing compound 2D shapes and 3D solids into cylinders, cones, spheres, prisms, and cut-outs lets you compute real-world storage capacities and surface areas reliably.',
    practiceQuestions: [
      { question: 'Calculate the volume of a cylinder with radius 7 cm and height 12 cm (π = 22/7).', answer: '(22/7) × 49 × 12 = 1,848 cm³.' },
      { question: 'Find the volume of a cone of radius 6 cm and height 10 cm (leave in π).', answer: '⅓ × π × 36 × 10 = 120π cm³.' },
      { question: 'Find the curved surface area of a cone with radius 3 cm and vertical height 4 cm (in π).', answer: 'l = √(3²+4²) = 5 cm ⇒ CSA = π × 3 × 5 = 15π cm².' },
      { question: 'How many litres fit inside a cube tank of side 50 cm?', answer: 'V = 50³ = 125,000 cm³ ÷ 1,000 = 125 litres.' },
      { question: 'Find the volume of a hemisphere of radius 3 cm (in π).', answer: '(2/3) × π × 27 = 18π cm³.' },
      { question: 'Why is the flat circle between a joined cone and cylinder omitted from total outer surface area?', answer: 'Because that face lies hidden inside the combined solid and cannot be painted or touched externally.' },
    ],
  },
];
