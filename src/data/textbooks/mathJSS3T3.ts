import type {LessonTopic} from '../../types';

export const MATH_JSS3_T3_TOPICS: LessonTopic[] = [
  {
    id: 'jss3-mathematics-t3-s1',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 1,
    title: 'Measures of Central Tendency',
    summary: 'Compute mean, median, and mode from both raw lists and frequency tables—including x̄ = Σfx / Σf for exam datasets.',
    readMinutes: 12,
    notes: [
      'Mean = sum of all values ÷ total count (raw); for a frequency table, x̄ = Σ(fx) / Σf.',
      'Median = exact MIDDLE value AFTER arranging data in ascending or descending order.',
      'Mode = most frequently occurring value (a dataset can have one mode, two modes/bimodal, or no mode).',
      'Always order raw data FIRST before picking the median!',
      'Extreme outliers strongly pull the mean, whereas median resists outliers cleanly.',
    ],
    introduction:
      'Whether a teacher checks the class average test score, a shoe seller tracks the most popular shoe size, or a family inspects typical monthly income, statistics boils long lists of numbers down to one representative value using mean, median, and mode.',
    definitions: [
      { term: 'Mean (x̄)', meaning: 'The arithmetic average obtained by dividing the sum of all data values by the total number of observations.' },
      { term: 'Median', meaning: 'The middle value of an ordered dataset dividing the distribution into two equal halves.' },
      { term: 'Mode', meaning: 'The data value with the highest frequency (most popular value).' },
      { term: 'Frequency (f)', meaning: 'The number of times a particular score or value occurs in a dataset.' },
    ],
    formulas: [
      { label: 'Mean from frequency table', expression: 'x̄ = Σfx / Σf', notes: 'Multiply each value x by its frequency f, sum them, then divide by total frequency Σf.' },
      { label: 'Median position', expression: 'Position = (N + 1) / 2', notes: 'If N is even, average the two middle scores!' },
    ],
    sections: [
      {
        heading: 'Finding Median from a Frequency Table',
        paragraphs: [
          'First compute total frequency N = Σf. Locate position (N + 1)/2, then add frequencies cumulatively row by row until you pass that position—the score x in that row is your median!'
        ],
      },
      {
        heading: 'When to Pick Mean, Median, or Mode',
        paragraphs: [
          'Mean uses every number and works well for symmetric scores without freak extremes. Median shines for skewed data like house prices or wages where one billionaire distorts the average. Mode is the ONLY average usable for non-numerical categories like favourite colour or shoe size in stock.'
        ],
      },
    ],
    typesList: [
      { name: 'Mean (Arithmetic Average)', description: 'Σx / N or Σfx / Σf.', example: '(4+6+8)/3 = 6' },
      { name: 'Median (Middle)', description: 'Middle score when sorted.', example: 'Sorted 2,5,9 → median = 5' },
      { name: 'Mode (Most Frequent)', description: 'Highest frequency score.', example: 'In 3,5,5,7 → mode = 5' },
    ],
    characteristics: [
      'Always sort raw numbers BEFORE reading median.',
      'Mode is the SCORE x with highest f — never give the frequency count f itself as the mode!',
      'Bimodal means two scores tie for highest frequency.',
    ],
    advantages: [
      'Summarises large class or survey datasets into single easy-to-compare figures.',
    ],
    disadvantages: [
      'Mean can be distorted badly by extreme outliers.',
    ],
    table: {
      title: 'Mean, Median & Mode Comparison',
      headers: ['Measure', 'Uses All Values?', 'Affected by Outliers?', 'Best For'],
      rows: [
        ['Mean', 'Yes', 'Yes (strongly)', 'Balanced numerical scores'],
        ['Median', 'No (middle only)', 'No (resistant)', 'Salaries / skewed prices'],
        ['Mode', 'No (peak only)', 'No', 'Shoe sizes, popular choices'],
      ],
    },
    diagram: {
      title: 'Frequency Table Layout for Mean',
      ascii:
`   Score (x) | Freq (f) |  f × x
   ----------+----------+---------
       1     |    2     |    2
       2     |    5     |   10
       3     |    3     |    9
   ----------+----------+---------
     Total   | Σf = 10  | Σfx = 21  =>  Mean = 21/10 = 2.1`,
      description: 'Adding an fx column turns any frequency table into a fast, error-free mean calculation.',
    },
    workedExamples: [
      {
        problem: 'Find mean, median, and mode of: 7, 3, 9, 5, 3, 8, 7, 3, 6.',
        steps: [
          'Order ascending: 3, 3, 3, 5, 6, 7, 7, 8, 9 (N = 9).',
          'Mean = (3+3+3+5+6+7+7+8+9) / 9 = 51 / 9 ≈ 5.67.',
          'Median = 5th score = 6.',
          'Mode = 3 (appears 3 times).',
        ],
        answer: 'Mean = 5.67, Median = 6, Mode = 3.',
      },
      {
        problem: 'Scores x = 2, 4, 6, 8 have frequencies f = 3, 5, 1, 1. Find the mean score.',
        steps: [
          'Σfx = (2×3) + (4×5) + (6×1) + (8×1) = 6 + 20 + 6 + 8 = 40.',
          'Σf = 3 + 5 + 1 + 1 = 10.',
          'Mean = 40 / 10 = 4.0.',
        ],
        answer: '4.0.',
      },
      {
        problem: 'The mean of 5 numbers is 12. Four of the numbers are 10, 14, 11, and 9. Find the fifth number.',
        steps: [
          'Total sum of 5 numbers = 5 × 12 = 60.',
          'Sum of known four = 10 + 14 + 11 + 9 = 44.',
          'Fifth number = 60 − 44 = 16.',
        ],
        answer: '16.',
      },
    ],
    keyPoints: [
      'Mean from table: x̄ = Σfx / Σf (NOT Σx / k!).',
      'SORT data before picking median.',
      'Mode is the value x with highest f — never the count f itself.',
    ],
    topicSummary: 'Mean, median, and mode describe the centre of any raw or tabulated dataset, each offering unique strengths for exam statistics and real decision-making.',
    practiceQuestions: [
      { question: 'Find mean, median, and mode of: 4, 8, 6, 4, 10, 4.', answer: 'Sorted: 4,4,4,6,8,10. Mean = 36/6 = 6; Median = (4+6)/2 = 5; Mode = 4.' },
      { question: 'Why should you always order data before finding the median?', answer: 'Because the median is the middle value by rank size, not merely the number written midway in an unsorted list.' },
      { question: 'The mean of 6 scores is 15. Find the total sum of all 6 scores.', answer: '6 × 15 = 90.' },
      { question: 'For x = 1, 2, 3, 4 with f = 4, 3, 2, 1, find the mean.', answer: 'Σfx = 4+6+6+4 = 20; Σf = 10; Mean = 2.0.' },
      { question: 'What is the mode in the table above?', answer: 'x = 1 (because it has the highest frequency, 4).' },
      { question: 'Which average works best for categorical data like favourite Nigerian dish?', answer: 'The mode.' },
    ],
  },
  {
    id: 'jss3-mathematics-t3-s2',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 2,
    title: 'Cumulative Frequency & Range',
    summary: 'Build cumulative frequency columns, plot ogive curves, and read range, median, quartiles (Q₁, Q₃), and interquartile range (IQR).',
    readMinutes: 11,
    notes: [
      'Range = Highest value − Lowest value (simple measure of spread).',
      'Cumulative frequency adds frequencies progressively row by row down to total N.',
      'Plot cumulative frequency against the UPPER CLASS BOUNDARY of each group to draw an ogive (S-curve).',
      'From an ogive of total N: Median = ½N mark; Lower Quartile Q₁ = ¼N mark; Upper Quartile Q₃ = ¾N mark.',
      'Interquartile Range (IQR) = Q₃ − Q₁ (measures spread of the middle 50%, ignoring extreme outliers).',
    ],
    introduction:
      'Knowing that two classes both averaged 60% does not tell the whole story—one class could have everyone between 55% and 65%, while the other swings wildly from 15% to 98%! Range, cumulative frequency, and quartiles reveal how spread out scores truly are.',
    definitions: [
      { term: 'Range', meaning: 'The difference between the maximum and minimum values in a dataset.' },
      { term: 'Cumulative Frequency (CF)', meaning: 'A running total of frequencies added sequentially from the lowest class upward.' },
      { term: 'Ogive', meaning: 'A smooth S-shaped cumulative frequency curve plotted against upper class boundaries.' },
      { term: 'Interquartile Range (IQR)', meaning: 'The spread of the middle 50% of data: IQR = Q₃ − Q₁.' },
    ],
    formulas: [
      { label: 'Range', expression: 'Range = Max − Min', notes: 'Easy to calculate but sensitive to single extreme outliers.' },
      { label: 'Quartile readings (total N)', expression: 'Q₁ at ¼N | Median Q₂ at ½N | Q₃ at ¾N', notes: 'Go horizontally across from CF axis to curve, then straight down to score axis!' },
      { label: 'IQR', expression: 'IQR = Q₃ − Q₁', notes: 'Smaller IQR means more consistent performance.' },
    ],
    sections: [
      {
        heading: 'Plotting an Accurate Ogive Curve',
        paragraphs: [
          'Always plot CF values at the UPPER boundary of each class interval (not the midpoint!), starting at CF = 0 on the lower boundary of the first class. Connect points with a smooth flowing S-curve—never rigid straight zig-zags!'
        ],
      },
      {
        heading: 'Reading "More Than" Questions',
        paragraphs: [
          'If an ogive asks "how many students scored ABOVE 70?", go UP from 70 to the curve, read the CF value (say 32 out of 40), and SUBTRACT from total N: 40 − 32 = 8 students scored above 70!'
        ],
      },
    ],
    typesList: [
      { name: 'Range', description: 'Total span Max − Min.', example: '92 − 34 = 58' },
      { name: 'Cumulative Frequency Table', description: 'Running frequency column ending at N.', example: '4, 12, 27, 36, 40' },
      { name: 'IQR', description: 'Middle 50% spread (Q₃ − Q₁).', example: '72 − 48 = 24' },
    ],
    characteristics: [
      'Last entry of CF column MUST equal total frequency N.',
      'Ogive curves never slope downward.',
      'Always subtract from N for "greater than" exam questions.',
    ],
    advantages: [
      'Estimates median, pass counts, and quartiles rapidly for huge grouped datasets.',
    ],
    disadvantages: [
      'Grouped curves give approximate estimates rather than exact raw-data quartiles.',
    ],
    table: {
      title: 'Sample Cumulative Frequency Table (N = 40)',
      headers: ['Score Class', 'Upper Boundary', 'Freq (f)', 'Cum. Freq (CF)'],
      rows: [
        ['0–20', '20.5', '4', '4'],
        ['21–40', '40.5', '8', '12'],
        ['41–60', '60.5', '15', '27'],
        ['61–80', '80.5', '9', '36'],
        ['81–100', '100.5', '4', '40'],
      ],
    },
    diagram: {
      title: 'S-Shaped Cumulative Frequency Curve (Ogive)',
      ascii:
`  CF
  40 |                  ___*
  30 | Q₃ -----------*
  20 | Median ----*
  10 | Q₁ ----*
   0 +--------+--+--+--+-----> Score
             Q₁ Med Q₃`,
      description: 'Read across from ¼N, ½N, and ¾N on the CF axis and drop straight down to read Q₁, Median, and Q₃ on the horizontal score axis.',
    },
    workedExamples: [
      {
        problem: 'Find the range of: 14, 28, 9, 35, 19, 42, 11.',
        steps: [
          'Maximum = 42; Minimum = 9.',
          'Range = 42 − 9 = 33.',
        ],
        answer: '33.',
      },
      {
        problem: 'From the table above (N = 40), identify the median class.',
        steps: [
          'Median sits at ½N = 20th value.',
          'CF reaches 12 after 21–40 and jumps to 27 inside 41–60.',
          'So the 20th student lies inside 41–60.',
        ],
        answer: 'Median class is 41–60.',
      },
      {
        problem: 'On an ogive of 60 candidates, Q₁ = 38 and Q₃ = 64. Find the IQR.',
        steps: [
          'IQR = Q₃ − Q₁ = 64 − 38 = 26 marks.',
        ],
        answer: '26 marks.',
      },
    ],
    keyPoints: [
      'Range = Max − Min; IQR = Q₃ − Q₁.',
      'Plot CF against UPPER class boundaries.',
      'Final CF value always equals total N.',
      'For "more than X", subtract CF at X from total N.',
    ],
    topicSummary: 'Cumulative frequency tables and smooth ogives turn grouped distributions into visual curves for reading medians, quartiles, pass counts, and consistency via IQR.',
    practiceQuestions: [
      { question: 'Calculate the range of: 63, 41, 78, 55, 49, 86.', answer: '86 − 41 = 45.' },
      { question: 'Frequencies for four classes are 5, 12, 18, 5. Write the cumulative frequencies.', answer: '5, 17, 35, 40.' },
      { question: 'For N = 80 students, at which CF values do you read Q₁, median, and Q₃?', answer: 'Q₁ at 20, Median at 40, Q₃ at 60.' },
      { question: 'Why is IQR often preferred over Range to measure spread?', answer: 'IQR ignores the top 25% and bottom 25%, so freak outliers do not distort it.' },
      { question: 'If 34 out of 50 pupils scored 60 or less, how many scored above 60?', answer: '50 − 34 = 16 pupils.' },
      { question: 'Which x-coordinate values are used when plotting a cumulative frequency curve?', answer: 'The upper class boundaries of each class interval.' },
    ],
  },
  {
    id: 'jss3-mathematics-t3-s3',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 3,
    title: 'Pie Charts, Histograms & Polygons',
    summary: 'Calculate sector angles for pie charts, draw gap-free histograms for grouped data, and plot frequency polygons through class midpoints.',
    readMinutes: 11,
    notes: [
      'Pie chart sector angle = (category frequency ÷ total frequency) × 360°.',
      'Check that ALL sector angles add up cleanly to 360°.',
      'Bar charts have GAPS between bars (discrete/categorical); histograms have NO gaps (continuous grouped data).',
      'A frequency polygon connects the MIDPOINTS of the tops of histogram bars with straight ruled segments.',
      'To reverse a pie chart: frequency = (sector angle ÷ 360°) × total.',
    ],
    introduction:
      'Newspaper budgets, election results, and census reports come alive through crisp pie charts, histograms, and frequency polygons. Knowing exact sector-angle math and midpoint plotting turns raw survey tables into clear visual stories.',
    definitions: [
      { term: 'Pie Chart', meaning: 'A circular chart split into proportional sectors representing parts of a whole (total = 360°).' },
      { term: 'Histogram', meaning: 'A bar-like chart for continuous grouped data with adjacent touching rectangles (NO gaps!).' },
      { term: 'Frequency Polygon', meaning: 'A line graph formed by joining the midpoints of class intervals plotted against frequencies.' },
      { term: 'Class Midpoint', meaning: 'The average of a class’s lower and upper limits: (L + U) / 2.' },
    ],
    formulas: [
      { label: 'Pie sector angle', expression: 'θ = (f / N) × 360°', notes: 'Verify Σθ = 360° before using your protractor.' },
      { label: 'Value from sector angle', expression: 'f = (θ / 360°) × N', notes: 'Also % share = (θ / 360°) × 100%.' },
      { label: 'Class midpoint', expression: 'Midpoint = (lower + upper) / 2', notes: 'Horizontal coordinate for frequency polygons.' },
    ],
    sections: [
      {
        heading: 'Constructing Accurate Pie Charts',
        paragraphs: [
          'Sum all frequencies first to get N. Compute each sector angle accurately, verify they total 360°, draw a neat circle with compasses, mark one radius vertically upward, and measure each next angle sequentially around the circle using a protractor. Label EVERY slice clearly with name and angle (or %).'
        ],
      },
      {
        heading: 'Histogram vs Bar Chart & Frequency Polygons',
        paragraphs: [
          'Bar charts display separate categories (like rice, beans, yam) with uniform gaps. Histograms display continuous intervals (like heights 140–150, 150–160) with bars touching edge to edge! Plot frequency polygons through the exact midpoint of each bar top, anchoring both ends cleanly to the horizontal axis.'
        ],
      },
    ],
    typesList: [
      { name: 'Pie Chart', description: 'Proportional slices of 360°.', example: 'Monthly household budget breakdown' },
      { name: 'Histogram', description: 'Touching bars for continuous classes.', example: 'Distribution of JSS3 exam scores' },
      { name: 'Frequency Polygon', description: 'Ruled line joining bar-top midpoints.', example: 'Comparing two schools’ score distributions on one grid' },
    ],
    characteristics: [
      'Pie angles always sum to 360°.',
      'Histograms have zero gaps between adjacent bars.',
      'Frequency polygons use class midpoints on the x-axis.',
    ],
    advantages: [
      'Pie charts show relative share instantly; polygons let you overlay two groups cleanly.',
    ],
    disadvantages: [
      'Pie charts become unreadable when packed with too many tiny slices.',
    ],
    table: {
      title: 'Bar Chart vs Histogram vs Frequency Polygon',
      headers: ['Chart', 'Data Type', 'Gaps?', 'Plotted Against'],
      rows: [
        ['Bar Chart', 'Discrete / categorical', 'Yes (equal gaps)', 'Category names'],
        ['Histogram', 'Continuous grouped', 'No (bars touch)', 'Class boundaries'],
        ['Frequency Polygon', 'Continuous grouped', 'Line graph', 'Class midpoints'],
      ],
    },
    diagram: {
      title: 'Histogram with Overlaid Frequency Polygon',
      ascii:
`  Freq
   10 |        ___*___
    6 |    ___*       *___
    4 |   |   |   |   |   |
    0 +---+---+---+---+---+---> Score
         Midpoints joined by ruled line!`,
      description: 'Bars sit edge-to-edge with zero gaps, and the frequency polygon links the exact centre-top midpoint of each bar.',
    },
    workedExamples: [
      {
        problem: 'In a class of 36 students, 12 play football, 9 play basketball, 6 play volleyball, and 9 read chess. Find each pie-chart angle.',
        steps: [
          'Multiplier per student = 360° / 36 = 10° per student!',
          'Football: 12 × 10° = 120°; Basketball: 9 × 10° = 90°.',
          'Volleyball: 6 × 10° = 60°; Chess: 9 × 10° = 90°.',
          'Check sum: 120 + 90 + 60 + 90 = 360° ✓.',
        ],
        answer: '120°, 90°, 60°, and 90°.',
      },
      {
        problem: 'A pie chart shows transport occupies a 72° sector of a ₦150,000 monthly budget. How much is spent on transport?',
        steps: [
          'Value = (72 / 360) × 150,000 = (1/5) × 150,000.',
          'Compute: ₦30,000.',
        ],
        answer: '₦30,000.',
      },
      {
        problem: 'Find the class midpoint for the interval 40–49.',
        steps: [
          'Midpoint = (40 + 49) / 2 = 89 / 2 = 44.5.',
        ],
        answer: '44.5.',
      },
    ],
    keyPoints: [
      'Pie angle = (f / N) × 360°; check sum = 360°.',
      'Histogram bars TOUCH (continuous data); bar charts have gaps.',
      'Frequency polygon connects class midpoints.',
    ],
    topicSummary: 'Pie charts display fractional shares of 360°, histograms visualise continuous grouped counts without gaps, and frequency polygons trace trends neatly through class midpoints.',
    practiceQuestions: [
      { question: 'In a survey of 60 pupils, 15 chose maths as favourite. Find its pie-chart sector angle.', answer: '(15 / 60) × 360° = 90°.' },
      { question: 'A sector of 108° represents 24 boys. Find the total number of pupils in the chart.', answer: 'N = 24 × (360 / 108) = 80 pupils.' },
      { question: 'What percentage of a pie chart is represented by a 54° sector?', answer: '(54 / 360) × 100% = 15%.' },
      { question: 'Give one key visual difference between a bar chart and a histogram.', answer: 'Bar charts have equal gaps between bars (discrete data); histograms have touching bars with no gaps (continuous data).' },
      { question: 'Calculate the class midpoint of the class 20–30.', answer: '(20 + 30) / 2 = 25.' },
      { question: 'What points are joined to draw a frequency polygon?', answer: 'The midpoints of the tops of the histogram bars (class midpoint vs frequency).' },
    ],
  },
  {
    id: 'jss3-mathematics-t3-s4',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 4,
    title: 'Probability: Combined Events',
    summary: 'Apply AND (multiply) and OR (add) rules, list sample spaces with grids and tree diagrams, and solve with/without replacement problems.',
    readMinutes: 12,
    notes: [
      'Probability always satisfies 0 ≤ P(E) ≤ 1 (0 = impossible, 1 = certain).',
      'Complement rule: P(not E) = 1 − P(E).',
      'Mutually exclusive OR rule: P(A or B) = P(A) + P(B).',
      'Independent AND rule: P(A and B) = P(A) × P(B).',
      'Without replacement: reduce the denominator (and matching numerator if same colour) on the second draw!',
    ],
    introduction:
      'Flipping two coins, rolling two dice, or picking two sweets from a bag involves combined events. Probability grids and tree diagrams let you map EVERY possible outcome cleanly so you never guess or miss a case.',
    definitions: [
      { term: 'Sample Space (S)', meaning: 'The complete list of all equally likely possible outcomes of an experiment.' },
      { term: 'Mutually Exclusive Events', meaning: 'Events that cannot happen at the same time (e.g., rolling a 2 and a 5 on one single die).' },
      { term: 'Independent Events', meaning: 'Events where the outcome of one does NOT affect the probability of the other.' },
      { term: 'Tree Diagram', meaning: 'A branching diagram multiplying probabilities along branches to solve multi-stage experiments.' },
    ],
    formulas: [
      { label: 'Single event', expression: 'P(E) = favourable outcomes / total outcomes', notes: 'Always simplify fractions to lowest terms.' },
      { label: 'AND rule (independent)', expression: 'P(A and B) = P(A) × P(B)', notes: 'Multiply across branches of a tree diagram.' },
      { label: 'OR rule (mutually exclusive)', expression: 'P(A or B) = P(A) + P(B)', notes: 'Add separate winning branch totals together.' },
    ],
    sections: [
      {
        heading: 'Two-Dice Sample Space Grid (36 Outcomes)',
        paragraphs: [
          'Rolling two fair 6-sided dice always creates 6 × 6 = 36 equally likely pairs—from (1,1) to (6,6). Sum 7 is the MOST likely sum (6 ways: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1 ⇒ P = 6/36 = 1/6). Sums 2 and 12 are least likely (1/36 each).'
        ],
      },
      {
        heading: 'With vs Without Replacement',
        paragraphs: [
          'Read carefully! "With replacement" means the first ball goes BACK into the bag—so total count stays identical for the second pick. "Without replacement" means you KEEP the first ball out—so the denominator shrinks by 1 on the second draw!'
        ],
      },
    ],
    typesList: [
      { name: 'OR (Mutually Exclusive)', description: 'Add probabilities.', example: 'P(red or blue) = P(red) + P(blue)' },
      { name: 'AND (Independent)', description: 'Multiply probabilities.', example: 'P(H then H) = ½ × ½ = ¼' },
      { name: 'Without Replacement', description: 'Second draw denominator drops by 1.', example: '3 red of 5: P(R,R) = 3/5 × 2/4 = 6/20 = 3/10' },
    ],
    characteristics: [
      'Every branch fork in a tree diagram must add up to exactly 1.',
      'Probabilities can never be negative or greater than 1.',
      '"At least one" shortcut: P(at least one) = 1 − P(none)!',
    ],
    advantages: [
      'Tree diagrams prevent forgetting second-draw denominator changes.',
    ],
    disadvantages: [
      'Writing fractions > 1 signals adding when you should have multiplied (or double-counting).',
    ],
    table: {
      title: 'Key Probability Rules Summary',
      headers: ['Keyword', 'Operation', 'Example'],
      rows: [
        ['NOT happening', '1 − P(E)', 'P(not rain) = 1 − 0.3 = 0.7'],
        ['OR (exclusive)', 'ADD (+)', 'P(1 or 6 on die) = 1/6 + 1/6 = 1/3'],
        ['AND (both)', 'MULTIPLY (×)', 'P(H and 6) = 1/2 × 1/6 = 1/12'],
        ['At least one', '1 − P(none)', 'P(≥1 head in 2 flips) = 1 − 1/4 = 3/4'],
      ],
    },
    diagram: {
      title: 'Tree Diagram: Two Coin Flips',
      ascii:
`                 ┌── H (½)  => HH (½×½ = ¼)
          ┌── H (½)
          │      └── T (½)  => HT (½×½ = ¼)
   Start ─┤
          │      ┌── H (½)  => TH (½×½ = ¼)
          └── T (½)
                 └── T (½)  => TT (½×½ = ¼)   Total = 1 ✓`,
      description: 'Multiply probabilities along branches for each outcome and add the matching outcomes together (e.g., exactly one head = ¼ + ¼ = ½).',
    },
    workedExamples: [
      {
        problem: 'A fair coin is tossed twice. Find the probability of getting (a) two heads and (b) at least one head.',
        steps: [
          'Sample space = {HH, HT, TH, TT} (4 equally likely outcomes).',
          '(a) P(HH) = 1/2 × 1/2 = 1/4.',
          '(b) P(at least 1 H) = 1 − P(TT) = 1 − 1/4 = 3/4.',
        ],
        answer: '(a) 1/4; (b) 3/4.',
      },
      {
        problem: 'A bag holds 4 red and 6 blue marbles. Two marbles are drawn WITHOUT replacement. Find the probability both are red.',
        steps: [
          '1st draw red: 4 / 10.',
          '2nd draw red (1 red gone, 9 marbles left!): 3 / 9.',
          'Multiply: (4/10) × (3/9) = 12/90 = 2/15.',
        ],
        answer: '2/15.',
      },
      {
        problem: 'Two fair dice are rolled together. Find the probability their sum equals 7.',
        steps: [
          'Total outcomes = 36.',
          'Favourable pairs: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) → 6 pairs.',
          'P(sum = 7) = 6 / 36 = 1/6.',
        ],
        answer: '1/6.',
      },
    ],
    keyPoints: [
      '0 ≤ P(E) ≤ 1 always.',
      'AND → multiply; OR (exclusive) → add; NOT → 1 − P.',
      'Without replacement shrinks denominator by 1 on second pick.',
      '"At least one" = 1 − P(none).',
    ],
    topicSummary: 'Combining probability events with sample-space grids, tree diagrams, AND/OR rules, and replacement care turns multi-stage chance questions into exact fractions.',
    practiceQuestions: [
      { question: 'If probability of winning is 3/8, what is the probability of NOT winning?', answer: '1 − 3/8 = 5/8.' },
      { question: 'A die is rolled and a coin is tossed. Find P(even number AND tail).', answer: '3/6 × 1/2 = 1/2 × 1/2 = 1/4.' },
      { question: 'Two coins are flipped. Find P(one head and one tail in any order).', answer: 'P(HT) + P(TH) = 1/4 + 1/4 = 1/2.' },
      { question: 'A bag has 3 green and 2 yellow balls. Two are drawn WITH replacement. Find P(both green).', answer: '(3/5) × (3/5) = 9/25.' },
      { question: 'Same bag (3G, 2Y) drawn WITHOUT replacement. Find P(both green).', answer: '(3/5) × (2/4) = 6/20 = 3/10.' },
      { question: 'When rolling two fair dice, which sum has the highest probability?', answer: 'Sum 7 (probability 6/36 = 1/6).' },
    ],
  },
  {
    id: 'jss3-mathematics-t3-s5',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 5,
    title: 'Matrices Intro (2×2 Add/Multiply)',
    summary: 'Add, subtract, scalar-multiply, and multiply 2×2 matrices using row-by-column dot products, plus identity and determinant basics.',
    readMinutes: 12,
    notes: [
      'A matrix is a rectangular array of numbers arranged in rows (across) and columns (down).',
      'Order (size) = Rows × Columns (always ROW first!).',
      'Add/subtract ONLY matrices of identical order—combine matching positions element by element.',
      'Scalar multiplication multiplies EVERY single entry by the outside constant k.',
      'Matrix multiplication: multiply each ROW of the first matrix by each COLUMN of the second (note: AB ≠ BA in general!).',
    ],
    introduction:
      'Shop stock tables, computer graphics rotations, and game physics engines store neat grids of numbers called matrices. Learning 2×2 matrix addition, scalar scaling, and row-by-column multiplication gives you a flying start ahead of SSS and university maths.',
    definitions: [
      { term: 'Matrix', meaning: 'A rectangular grid of numbers enclosed in square or curved brackets, sized Rows × Columns.' },
      { term: 'Identity Matrix (I)', meaning: 'The 2×2 matrix [[1,0],[0,1]] which leaves any matrix unchanged when multiplied (AI = IA = A).' },
      { term: 'Determinant', meaning: 'For A = [[a,b],[c,d]], the number det(A) = ad − bc.' },
      { term: 'Scalar', meaning: 'A single ordinary number multiplying every entry inside a matrix.' },
    ],
    formulas: [
      { label: '2×2 Addition', expression: '[[a,b],[c,d]] + [[e,f],[g,h]] = [[a+e, b+f],[c+g, d+h]]', notes: 'Add matching positions.' },
      { label: '2×2 Multiplication', expression: 'Row i × Column j (multiply pairs and add!)', notes: 'Top-left entry = row 1 · col 1 = ae + bg.' },
      { label: '2×2 Determinant', expression: '|A| = ad − bc', notes: 'Diagonal down-right minus diagonal down-left.' },
    ],
    sections: [
      {
        heading: 'Row-by-Column Multiplication Made Easy',
        paragraphs: [
          'Always move across a ROW of the first matrix with your left finger and down a COLUMN of the second matrix with your right finger! Multiply the first pair, multiply the second pair, then ADD the two products together.'
        ],
      },
      {
        heading: 'Matrix Multiplication Order Matters!',
        paragraphs: [
          'Unlike ordinary numbers (3 × 4 = 4 × 3), matrix multiplication is NOT commutative: AB is usually DIFFERENT from BA! Never swap the order of two matrices unless one of them is the identity matrix I.'
        ],
      },
    ],
    typesList: [
      { name: 'Zero Matrix', description: 'Every entry is 0.', example: '[[0,0],[0,0]]' },
      { name: 'Identity Matrix (I)', description: '1s on main diagonal, 0s elsewhere.', example: '[[1,0],[0,1]]' },
      { name: 'Square Matrix (2×2)', description: 'Equal rows and columns.', example: '[[2,5],[1,3]]' },
    ],
    characteristics: [
      'Order is always Rows × Columns.',
      'To multiply A(m×n) by B(p×q), inner sizes n and p must match.',
      'Scalar k hits ALL four entries of a 2×2 matrix.',
    ],
    advantages: [
      'Organises multi-variable systems and 2D/3D screen transformations cleanly.',
    ],
    disadvantages: [
      'Multiplying entry-by-entry instead of row-by-column is the #1 beginner error!',
    ],
    table: {
      title: '2×2 Matrix Operations Overview',
      headers: ['Operation', 'Rule', 'Commutative?'],
      rows: [
        ['Addition A + B', 'Add matching entries', 'Yes (A+B = B+A)'],
        ['Subtraction A − B', 'Subtract matching entries', 'No'],
        ['Scalar kA', 'Multiply every entry by k', 'Yes'],
        ['Product AB', 'Row × Column dot products', 'No (usually AB ≠ BA)'],
      ],
    },
    diagram: {
      title: '2×2 Matrix Row × Column Pattern',
      ascii:
`   [ a  b ] [ e  f ]   [ ae+bg   af+bh ]
   [ c  d ] [ g  h ] = [ ce+dg   cf+dh ]`,
      description: 'Each entry in the product matrix pairs one row from the left matrix with one column from the right matrix.',
    },
    workedExamples: [
      {
        problem: 'Given A = [[2, 1],[3, 4]] and B = [[5, 0],[−1, 2]], find A + B and 3A.',
        steps: [
          'A + B = [[2+5, 1+0],[3+(−1), 4+2]] = [[7, 1],[2, 6]].',
          '3A = [[6, 3],[9, 12]].',
        ],
        answer: 'A + B = [[7,1],[2,6]]; 3A = [[6,3],[9,12]].',
      },
      {
        problem: 'Multiply [[2, 3],[1, 4]] × [[1, 2],[5, 0]].',
        steps: [
          'Top-left: (2×1) + (3×5) = 2 + 15 = 17.',
          'Top-right: (2×2) + (3×0) = 4 + 0 = 4.',
          'Bottom-left: (1×1) + (4×5) = 1 + 20 = 21.',
          'Bottom-right: (1×2) + (4×0) = 2 + 0 = 2.',
        ],
        answer: '[[17, 4],[21, 2]].',
      },
      {
        problem: 'Calculate the determinant of [[4, 3],[2, 5]].',
        steps: [
          'det = ad − bc = (4×5) − (3×2) = 20 − 6 = 14.',
        ],
        answer: '14.',
      },
    ],
    keyPoints: [
      'Order = Rows × Columns (row first!).',
      'Multiply matrices ROW × COLUMN — never entry-by-entry!',
      'AB ≠ BA in general.',
      'Identity matrix I = [[1,0],[0,1]]; det = ad − bc.',
    ],
    topicSummary: 'Matrices pack numerical grids cleanly into rows and columns, enabling structured addition, scalar scaling, determinants, and row-by-column multiplication.',
    practiceQuestions: [
      { question: 'What is the order of a matrix with 3 rows and 2 columns?', answer: '3 × 2.' },
      { question: 'Find [[1, 4],[2, 3]] + [[5, −1],[0, 6]].', answer: '[[6, 3],[2, 9]].' },
      { question: 'Compute 4 × [[2, −3],[1, 0]].', answer: '[[8, −12],[4, 0]].' },
      { question: 'Multiply [[1, 2],[3, 0]] × [[2, 1],[4, 5]].', answer: '[[2+8, 1+10],[6+0, 3+0]] = [[10, 11],[6, 3]].' },
      { question: 'Write down the 2×2 identity matrix I.', answer: '[[1, 0],[0, 1]].' },
      { question: 'Find the determinant of [[6, 2],[4, 3]].', answer: '(6×3) − (2×4) = 18 − 8 = 10.' },
    ],
  },
  {
    id: 'jss3-mathematics-t3-s6',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 6,
    title: 'Vectors Intro (Column Notation)',
    summary: 'Write 2D translation vectors as column pairs (x, y), add/subtract and scale vectors, and compute exact magnitude using Pythagoras.',
    readMinutes: 10,
    notes: [
      'A column vector [x; y] represents horizontal step x (right +, left −) over vertical step y (up +, down −).',
      'To add/subtract column vectors: combine top x components and bottom y components separately.',
      'Scalar multiplication: k[x; y] = [kx; ky] (stretches/reverses arrow!).',
      'Magnitude (length) of vector v = [x; y] is |v| = √(x² + y²).',
      'Vector from point A to point B: AB = OB − OA (finish minus start!).',
    ],
    introduction:
      'Think of giving exact directions on a tiled floor: "Walk 4 tiles right and 3 tiles up." Column vectors capture that entire move neatly in a single vertical pair [4; 3], connecting geometry, translations, and physics forces smoothly.',
    definitions: [
      { term: 'Column Vector', meaning: 'A vertical pair [x; y] giving horizontal displacement x above vertical displacement y.' },
      { term: 'Magnitude |v|', meaning: 'The physical length of a vector arrow, found by √(x² + y²).' },
      { term: 'Negative Vector (−v)', meaning: 'A vector of equal length pointing in the exact opposite direction: −[x; y] = [−x; −y].' },
      { term: 'Position Vector', meaning: 'A vector from the origin O(0,0) directly to a point P(x, y).' },
    ],
    formulas: [
      { label: 'Vector addition', expression: '[a; b] + [c; d] = [a+c; b+d]', notes: 'Top with top, bottom with bottom!' },
      { label: 'Magnitude', expression: '|v| = √(x² + y²)', notes: 'Always positive (square negatives safely inside brackets!).' },
      { label: 'Displacement vector AB', expression: 'AB = b − a', notes: 'Destination coordinate MINUS starting coordinate.' },
    ],
    sections: [
      {
        heading: 'Adding & Scaling Column Vectors',
        paragraphs: [
          'Two moves back-to-back simply add top-to-top and bottom-to-bottom. Multiplying by a negative scalar (like −2) doubles the arrow’s length AND flips its direction 180° opposite. Notice two vectors are parallel whenever one is a scalar multiple of the other!'
        ],
      },
      {
        heading: 'Avoid the Coordinate-Fraction Trap',
        paragraphs: [
          'Never draw a horizontal fraction line inside a column vector! Write [3; −4] cleanly without a dividing bar—a vector is a displacement pair, NOT a fraction 3/−4.'
        ],
      },
    ],
    typesList: [
      { name: 'Column Vector', description: 'Horizontal over vertical step.', example: 'Right 3, down 2 → [3; −2]' },
      { name: 'Parallel Vectors', description: 'Same or opposite direction (scalar multiples).', example: '[2; 6] = 2 × [1; 3]' },
      { name: 'Displacement AB', description: 'B − A (end minus start).', example: 'A(1,2) to B(5,5) → [4; 3]' },
    ],
    characteristics: [
      'No dividing fraction line between x and y.',
      'Magnitude |v| is always ≥ 0.',
      'Equal vectors have equal top AND bottom entries.',
    ],
    advantages: [
      'Makes shape translations and physics resultant displacements effortless.',
    ],
    disadvantages: [
      'Subtracting start minus end instead of end minus start flips the arrow backwards.',
    ],
    table: {
      title: 'Column Vector Direction Sign Guide',
      headers: ['Entry', 'Positive (+)', 'Negative (−)'],
      rows: [
        ['Top (x)', 'Move RIGHT', 'Move LEFT'],
        ['Bottom (y)', 'Move UP', 'Move DOWN'],
      ],
    },
    diagram: {
      title: 'Vector [4; 3] Magnitude = 5',
      ascii:
`            ^ (end)
           /|
     |v|=5/ | y = +3 (up)
         /  |
   Start+---+
       x = +4 (right)`,
      description: 'Horizontal step 4 and vertical step 3 form a right triangle whose hypotenuse gives exact magnitude √(4² + 3²) = 5.',
    },
    workedExamples: [
      {
        problem: 'Given a = [3; −2] and b = [−1; 5], find (a) a + b and (b) 2a − b.',
        steps: [
          '(a) a + b = [3+(−1); −2+5] = [2; 3].',
          '(b) 2a = [6; −4]; 2a − b = [6−(−1); −4−5] = [7; −9].',
        ],
        answer: '(a) [2; 3]; (b) [7; −9].',
      },
      {
        problem: 'Find the magnitude of vector v = [6; −8].',
        steps: [
          '|v| = √(6² + (−8)²) = √(36 + 64) = √100 = 10.',
        ],
        answer: '10 units.',
      },
      {
        problem: 'Point A is (2, 1) and point B is (7, 13). Find vector AB and its length.',
        steps: [
          'AB = B − A = [7−2; 13−1] = [5; 12].',
          '|AB| = √(5² + 12²) = √169 = 13.',
        ],
        answer: 'AB = [5; 12]; length = 13 units.',
      },
    ],
    keyPoints: [
      'Column vector = [x right/left; y up/down] with NO fraction bar.',
      'Magnitude = √(x² + y²).',
      'AB = B − A (end minus start!).',
      'Parallel vectors are scalar multiples of each other.',
    ],
    topicSummary: 'Column vectors express 2D translations cleanly as [x; y], letting you add, subtract, scale, check parallelism, and compute exact lengths using Pythagoras.',
    practiceQuestions: [
      { question: 'Write "5 units left and 4 units up" as a column vector.', answer: '[−5; 4].' },
      { question: 'Add [4; −1] + [−2; 7].', answer: '[2; 6].' },
      { question: 'Evaluate 3 × [−2; 5].', answer: '[−6; 15].' },
      { question: 'Find the magnitude of [3; 4].', answer: '√(9 + 16) = 5 units.' },
      { question: 'Given P(1, 3) and Q(4, 7), find column vector PQ.', answer: '[4−1; 7−3] = [3; 4].' },
      { question: 'Are [2; −4] and [−1; 2] parallel? Explain.', answer: 'Yes, because [2; −4] = −2 × [−1; 2] (exact scalar multiple).' },
    ],
  },
  {
    id: 'jss3-mathematics-t3-s7',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 7,
    title: 'BECE Paper I Objective Speed Drill',
    summary: 'Master rapid elimination, mental checks, unit traps, and pacing strategies across high-frequency BECE Mathematics Paper I objective items.',
    readMinutes: 12,
    notes: [
      'Scan easy questions FIRST to bank guaranteed marks quickly, then return to longer calculations.',
      'Spot instant sign/unit traps: diameter vs radius, cm² vs m², % profit vs % discount, hours vs minutes.',
      'Back-substituting option choices into linear/quadratic equations often beats full solving in objective tests!',
      'Estimate order of magnitude first to cross out absurd choices immediately.',
      'Never leave an objective bubble blank — eliminate 2 wrong answers and make your best reasoned choice.',
    ],
    introduction:
      'BECE Paper I rewards both solid mathematical knowledge AND smart exam speed. A student who recognises classic multiple-choice traps, estimates answers mentally, and plugs options back into algebra gains 15–20 extra marks without rushing!',
    definitions: [
      { term: 'Back-Substitution', meaning: 'Plugging answer options directly into an equation to spot which one makes LHS = RHS instantly.' },
      { term: 'Estimation Check', meaning: 'Rounding numbers quickly before computing to verify decimal place and overall size.' },
      { term: 'Distractor Option', meaning: 'A wrong multiple-choice option crafted specifically to catch common student slips (like forgetting to halve diameter).' },
    ],
    formulas: [
      { label: 'Core rapid formulas', expression: 'A=P(1+r/100)ⁿ | v=d/t | θ=(f/N)×360° | c²=a²+b²', notes: 'Keep these 4 memorised cold for instant objective recall.' },
    ],
    sections: [
      {
        heading: 'The 5 Most Common BECE Distractor Traps',
        paragraphs: [
          '(1) Giving diameter instead of radius. (2) Stopping at Amount instead of subtracting Principal for Compound Interest. (3) Forgetting to order data before selecting median. (4) Writing 3.2 × 10⁴ instead of 3.2 × 10⁻⁴ on tiny decimals. (5) Giving frequency f instead of score x for the mode!'
        ],
      },
      {
        heading: 'Two-Pass Pacing Strategy',
        paragraphs: [
          'Pass 1: Clear every 20-second arithmetic, base, standard-form, and angle question smoothly. Pass 2: Work calmly through multi-step word problems, keeping clean scratch margins so you never misread your own handwriting.'
        ],
      },
    ],
    typesList: [
      { name: 'Back-Substitution Drill', description: 'Plug options A–D straight into equations.', example: 'Testing x=3 in 2x+5=11 checks instantly' },
      { name: 'Estimation Filter', description: 'Eliminate wrong decimal powers in 2 seconds.', example: '4.1 × 19.8 ≈ 80 (reject 8 and 800!)' },
      { name: 'Unit/Sign Trap Check', description: 'Verify asked target before shading bubble.', example: 'Diameter vs radius; CI vs Amount' },
    ],
    characteristics: [
      'Two-pass pacing prevents losing easy marks at the end of the paper.',
      'Quick digit check catches multiplication slips (e.g., 7 × 8 ends in 6).',
      'Always verify you shaded the right option number on the OMR sheet.',
    ],
    advantages: [
      'Maximises accuracy and calmness under real BECE exam timing.',
    ],
    disadvantages: [
      'Guessing blindly without eliminating distractors drops score badly.',
    ],
    table: {
      title: 'Top BECE Maths Objective Traps',
      headers: ['Topic', 'Common Trap', '1-Second Fix'],
      rows: [
        ['Standard form', 'Wrong sign on exponent', 'Tiny decimal (<1) = negative power'],
        ['Circles', 'Given diameter, used as r', 'Circle d and halve immediately'],
        ['Statistics', 'Forgot to sort for median', 'Rewrite smallest → biggest first'],
        ['Probability', 'Sum > 1', 'Re-check multiply (AND) vs add (OR)'],
      ],
    },
    diagram: {
      title: 'BECE Paper I Two-Pass Flow',
      ascii:
`   [Pass 1: Easy Qs (<30 s)] --> [Pass 2: Word/Multi-step Qs]
                                              |
                [OMR Final Bubble Check] <----+`,
      description: 'Securing quick points first frees calm focus for harder problems and final answer-sheet checks.',
    },
    workedExamples: [
      {
        problem: 'Quick Objective Drill: Convert 1110₂ to base 10 without long working.',
        steps: [
          'Powers from right: 8, 4, 2, 1.',
          'Add active 1s: 8 + 4 + 2 = 14 (or 16 − 2 = 14!).',
        ],
        answer: '14.',
      },
      {
        problem: 'Quick Objective Drill: Simplify 0.00045 in standard form.',
        steps: [
          'Move decimal 4 places RIGHT past 4 → negative exponent −4.',
        ],
        answer: '4.5 × 10⁻⁴.',
      },
      {
        problem: 'Quick Objective Drill: If 20% of a number is 36, find the number.',
        steps: [
          '20% = 1/5 → multiply 36 by 5 = 180.',
        ],
        answer: '180.',
      },
    ],
    keyPoints: [
      'Use two-pass pacing and watch unit/sign traps.',
      'Back-substitute options into algebra whenever faster.',
      'Never leave any objective answer blank.',
    ],
    topicSummary: 'Paper I success pairs sharp core math skills with rapid estimation, back-substitution, trap checking, and disciplined two-pass timing.',
    practiceQuestions: [
      { question: 'Evaluate (3.2 × 10⁵) ÷ (8 × 10²) in standard form.', answer: '0.4 × 10³ = 4.0 × 10².' },
      { question: 'Find the median of: 12, 4, 9, 15, 7.', answer: 'Sorted: 4, 7, 9, 12, 15 ⇒ Median = 9.' },
      { question: 'Solve 3x − 7 = 14 mentally.', answer: '3x = 21 ⇒ x = 7.' },
      { question: 'Calculate 15% of ₦4,000.', answer: '10% = 400, 5% = 200 ⇒ ₦600.' },
      { question: 'Find the missing angle in a right triangle with one acute angle 38°.', answer: '90° − 38° = 52°.' },
      { question: 'Express 3/8 as a percentage.', answer: '0.375 × 100% = 37.5%.' },
    ],
  },
  {
    id: 'jss3-mathematics-t3-s8',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'mathematics',
    order: 8,
    title: 'BECE Paper II Theory Mock Exam',
    summary: 'Practise full multi-step theory presentation—showing formulas, substitutions, units, and theorem reasons to harvest every method mark.',
    readMinutes: 13,
    notes: [
      'Method marks (M) matter hugely in Paper II: write EVERY formula and substitution clearly even if you slip on final arithmetic!',
      'Always state geometric reasons beside angle steps (e.g., "angles in a semicircle = 90°").',
      'Include exact units (cm, cm², cm³, ₦, °, m/s) on every final theory line.',
      'Never erase ruler-and-compass construction arcs.',
      'Underline or box your final answer neatly for the marker.',
    ],
    introduction:
      'In BECE Paper II Theory, examiners cannot award marks for steps hidden inside your head! Writing clean formulas, aligned equals signs, units, and brief theorem reasons ensures you earn every single method mark and accuracy mark.',
    definitions: [
      { term: 'Method Mark (M)', meaning: 'Partial or core mark awarded for writing a correct mathematical formula or valid logical step.' },
      { term: 'Accuracy Mark (A)', meaning: 'Final mark awarded for the exact numerically right answer with proper rounding and units.' },
      { term: 'Significant Figures', meaning: 'Meaningful digits counted from the first non-zero digit onward.' },
    ],
    formulas: [
      { label: 'Theory presentation chain', expression: 'Formula → Substitution → Simplification → Final Answer + Unit', notes: 'Follow this 4-line template on every theory question.' },
    ],
    sections: [
      {
        heading: 'How to Present Full-Mark Solutions',
        paragraphs: [
          'Start every part directly with its letter label (a), (b), (i). Keep equals signs aligned downward cleanly. When rounding to 2 decimal places or 3 significant figures, write the unrounded intermediate value first (e.g., 14.2857... ≈ 14.29 cm to 2 d.p.) so the examiner confirms exact method!'
        ],
      },
      {
        heading: 'Complete Mini-Mock Set & Marking Guide',
        paragraphs: [
          'Below are 6 full BECE-standard theory questions covering bases, simultaneous equations, compound interest, trigonometry, mensuration, and statistics with complete model workings.'
        ],
      },
    ],
    typesList: [
      { name: 'Algebra Section', description: 'Factorisation, simultaneous & quadratic word problems.', example: 'Show RHS=0 before factoring' },
      { name: 'Geometry/Trig Section', description: 'Circle theorems, elevation, Pythagoras.', example: 'State theorem reason in brackets' },
      { name: 'Stats & Commercial', description: 'Frequency table mean, pie chart, compound interest.', example: 'Include ₦ or ° units' },
    ],
    characteristics: [
      'Clean layout reduces silly sign slips and pleases examiners.',
      'Showing unrounded values protects accuracy marks during rounding.',
    ],
    advantages: [
      'Earns high scores even under challenging multi-part problems.',
    ],
    disadvantages: [
      'Skipping steps throws away method marks completely if final arithmetic slips.',
    ],
    table: {
      title: 'Paper II Mark-Maximising Checklist',
      headers: ['Check Item', 'Example'],
      rows: [
        ['Formula stated first', 'A = P(1 + r/100)ⁿ'],
        ['Units on final line', '2,002 cm³ (NOT just 2002!)'],
        ['Geometry reason written', '∠ACB = 90° (angle in semicircle)'],
        ['Rounding stated clearly', '13.04 m (to 2 d.p.)'],
      ],
    },
    diagram: {
      title: '4-Step Full-Mark Solution Template',
      ascii:
`   [1. State formula]  -->  [2. Plug in values]
                                    |
   [4. Box answer + unit] <-- [3. Simplify step-by-step]`,
      description: 'Presenting theory work in four crisp vertical lines guarantees examiners can follow and award every mark.',
    },
    workedExamples: [
      {
        problem: 'Mock Q1: Solve simultaneously: 3x + 2y = 12 and 5x − 2y = 4.',
        steps: [
          'Opposite signs on y → ADD both equations: 8x = 16.',
          'Divide by 8: x = 2.',
          'Substitute into eq (1): 3(2) + 2y = 12 ⇒ 2y = 6 ⇒ y = 3.',
          'Check eq (2): 5(2) − 2(3) = 10 − 6 = 4 ✓.',
        ],
        answer: 'x = 2, y = 3.',
      },
      {
        problem: 'Mock Q2: Find the compound interest on ₦60,000 at 5% p.a. for 2 years.',
        steps: [
          'A = 60,000(1 + 5/100)² = 60,000 × 1.1025 = ₦66,150.',
          'CI = A − P = ₦66,150 − ₦60,000 = ₦6,150.',
        ],
        answer: '₦6,150.',
      },
      {
        problem: 'Mock Q3: A cylindrical drum has radius 7 cm and height 15 cm. Find its volume (π = 22/7).',
        steps: [
          'V = πr²h = (22/7) × 7 × 7 × 15.',
          'Cancel 7: 22 × 7 × 15 = 154 × 15 = 2,310 cm³.',
        ],
        answer: '2,310 cm³.',
      },
    ],
    keyPoints: [
      'Formula → Substitution → Steps → Final Answer + Unit.',
      'Write short theorem reasons beside every geometry deduction.',
      'Leave all construction arcs visible.',
    ],
    topicSummary: 'Disciplined step-by-step theory presentation turns strong JSS3 mathematics into top BECE Paper II grades by securing both method marks and accuracy marks consistently.',
    practiceQuestions: [
      { question: 'Solve by factoring: x² − 2x − 15 = 0.', answer: '(x − 5)(x + 3) = 0 ⇒ x = 5 or x = −3.' },
      { question: 'Convert 11010₂ to base 10 and then to base 5.', answer: '16+8+2 = 26₁₀. 26÷5 = 5 R1, 5÷5 = 1 R0, 1÷5 = 0 R1 → 101₅.' },
      { question: 'From 25 m away, angle of elevation of a pole top is 45°. Find pole height.', answer: 'h = 25 × tan 45° = 25 m.' },
      { question: 'Two similar squares have sides 3 cm and 9 cm. Find the ratio of their areas.', answer: '(3/9)² = (1/3)² = 1 : 9.' },
      { question: 'A bag has 5 red and 3 white balls. Find P(2 white without replacement).', answer: '(3/8) × (2/7) = 6/56 = 3/28.' },
      { question: 'Compute mean of scores 2, 4, 6 with frequencies 3, 2, 5.', answer: 'Σfx = 6+8+30 = 44; Σf = 10; Mean = 4.4.' },
    ],
  },
];
