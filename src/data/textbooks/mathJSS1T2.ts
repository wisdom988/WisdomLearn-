import type {LessonTopic} from '../../types';

export const MATH_JSS1_T2_TOPICS: LessonTopic[] = [
  {
    id: 'jss1-mathematics-t2-s1',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 1,
    title: 'Percentages & Conversions',
    summary: 'Converting seamlessly between fractions, decimals, and percentages, finding percentage of a quantity, and solving percentage increase/decrease.',
    readMinutes: 12,
    notes: [
      '**Percent (%)** literally means **"out of 100"** (`per centum`).',
      'To turn ANY fraction/decimal into `%`, **multiply by `100%`**; to turn `%` back, **divide by `100`**!',
    ],
    introduction:
      'Exam scores (`78%`), shop discounts (`20% off`), and bank savings interest all speak the language of **percentages**. Because everything sits out of `100`, percentages let you compare unequal groups fairly in a single glance!',
    definitions: [
      {term: 'Percentage', meaning: 'Fraction with denominator **100** (e.g., `35% = 35/100 = 0.35`).'},
      {term: 'Percentage Change', meaning: 'Change divided by the **original value** multiplied by `100%`.'},
      {term: 'Discount', meaning: 'Reduction subtracted from the marked retail price.'},
    ],
    formulas: [
      {label: 'Core Conversions', expression: 'x% = x/100   |   Fraction/Decimal → %: × 100%', notes: 'Always simplify fraction answers to lowest terms.'},
      {label: 'Percentage Increase / Decrease', expression: '% Change = (Change / Original) × 100%', notes: 'Always divide by the **original starting amount**, never the new one!'},
    ],
    sections: [
      {
        heading: 'Fast Mental Percentage Shortcuts',
        paragraphs: [
          '**`10%`**: divide by `10` (shift point 1 left). **`5%`**: half of `10%`. **`25%`**: divide by `4`. **`50%`**: divide by `2`. **`20%`**: divide by `5`! Example: `15%` of `₦800` = `10% (₦80) + 5% (₦40) = ₦120`.',
        ],
      },
    ],
    typesList: [
      {name: 'Percentage of Amount', description: '(P/100) × Total.', example: '20% of ₦500 = ₦100.'},
      {name: 'Express A as % of B', description: '(A/B) × 100%.', example: '18 out of 24 = 75%.'},
    ],
    characteristics: [
      '100% represents one complete whole amount.',
      'Percentages above 100% represent values larger than the original whole.',
      'Decimal and percentage points jump **2 places** apart (`0.08 = 8%`, `1.25 = 125%`).',
    ],
    advantages: [
      'Standard denominator of 100 makes comparing school tests and prices instant.',
    ],
    disadvantages: [
      'Dividing by the new value instead of the original causes wrong `% increase/decrease`.',
    ],
    table: {
      title: 'Fraction – Decimal – Percentage Reference',
      headers: ['Fraction', 'Decimal', 'Percentage'],
      rows: [
        ['1/2', '0.5', '50%'],
        ['1/4 / 3/4', '0.25 / 0.75', '25% / 75%'],
        ['1/5', '0.2', '20%'],
        ['1/8', '0.125', '12.5%'],
      ],
    },
    diagram: {
      title: 'Conversion Triangle: Fraction ↔ Decimal ↔ %',
      ascii: '  [Fraction] --(top ÷ bottom)--> [Decimal] --(× 100)--> [Percentage %]\n       ^                                                       |\n       +------------------(put over 100 & simplify)------------+',
      description: 'Shift decimal point right 2 spots to enter `%`; shift left 2 spots to return.',
    },
    workedExamples: [
      {
        problem: 'A school bag costing `₦4,000` is discounted by `15%`. Find the discount and new selling price.',
        steps: [
          'Discount = `(15/100) × 4,000 = 15 × 40 = ₦600`.',
          'New selling price = `4,000 − 600 = ₦3,400`.',
        ],
        answer: 'Discount = ₦600; New price = ₦3,400.',
      },
    ],
    keyPoints: [
      'Multiply by 100% to convert fraction/decimal into percentage.',
      'Move decimal point 2 places left to convert `%` → decimal.',
      'Always divide change by **original value** in `% increase/decrease`.',
      'Use mental `10%`, `5%`, `25%`, `50%` building blocks quickly.',
    ],
    topicSummary: 'Percentages translate fractions and decimals onto a clean out-of-100 scale for scores, discounts, and growth.',
    practiceQuestions: [
      {question: 'Convert 7/20 to a percentage.', answer: '(7/20) × 100% = 35%.'},
      {question: 'Express 45% as a fraction in lowest terms and as a decimal.', answer: '45/100 = 9/20; decimal = 0.45.'},
      {question: 'Find 30% of 250 students.', answer: '(30/100) × 250 = 75 students.'},
      {question: 'Ada scored 42 out of 60 in Maths. What was her percentage score?', answer: '(42/60) × 100% = 70%.'},
      {question: 'A shirt rises from ₦2,000 to ₦2,500. Calculate the percentage increase.', answer: '(500 / 2,000) × 100% = 25%.'},
      {question: 'Decrease ₦1,200 by 20%.', answer: '20% of 1,200 = ₦240 → 1,200 − 240 = ₦960.'},
    ],
  },
  {
    id: 'jss1-mathematics-t2-s2',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 2,
    title: 'Directed Numbers (Integers)',
    summary: 'Ordering positive and negative integers on the number line and mastering sign rules for addition, subtraction, multiplication, and division.',
    readMinutes: 12,
    notes: [
      'On the number line, **right = BIGGER**, **left = SMALLER** (so **`−2 > −9`**!).',
      '**Same signs → POSITIVE** (`+×+ = +`, `−×− = +`). **Different signs → NEGATIVE** (`+×− = −`)!',
    ],
    introduction:
      'Below-zero freezer temperatures (`−18 °C`), underground lift floors (`−2`), and bank overdrafts (`−₦500`) all require **directed numbers (integers)** carrying direction signs (`+` or `−`).',
    definitions: [
      {term: 'Integers (ℤ)', meaning: 'Whole numbers, their negatives, and zero: `{..., −3, −2, −1, 0, +1, +2, +3...}`.'},
      {term: 'Directed Numbers', meaning: 'Numbers carrying a sign showing direction above/below or right/left of zero.'},
      {term: 'Additive Inverse', meaning: 'Opposite number summing to zero (e.g., `+7` and `−7`).'},
    ],
    formulas: [
      {label: 'Adjacent Sign Shortcut (+ / −)', expression: '+(+) = +   |   −(−) = +   |   +(−) = −   |   −(+) = −', notes: 'Collapse double signs FIRST before moving on the number line!'},
      {label: 'Multiply & Divide Sign Rules', expression: '(+)(+) = +   |   (−)(−) = +   |   (+)(−) = −   |   (−)(+) = −', notes: 'Exact same rules govern **division**!'},
    ],
    sections: [
      {
        heading: 'Using the Number Line Safely',
        paragraphs: [
          'Start at the **first number**. Adding a positive moves **right**; subtracting/adding a negative moves **left**. Remember **`−5 − (−3) = −5 + 3 = −2`**!',
        ],
      },
    ],
    typesList: [
      {name: 'Positive Integers', description: 'Right of zero (`+1, +2, ...`).', example: 'Profit, height above sea.'},
      {name: 'Negative Integers', description: 'Left of zero (`−1, −2, ...`).', example: 'Debt, below freezing.'},
      {name: 'Zero (0)', description: 'Neutral origin — neither positive nor negative!', example: 'Water freezing point.'},
    ],
    characteristics: [
      'Numbers grow strictly larger moving right along the number line.',
      'Subtracting a negative is identical to **adding a positive**.',
      'Zero multiplied by any integer equals `0`.',
    ],
    advantages: [
      'Allows seamless tracking of gains/losses, elevations, and algebra equations.',
    ],
    disadvantages: [
      'Mixing up addition (`−3 − 4 = −7`) with multiplication (`(−3)(−4) = +12`) is the #1 JSS sign trap!',
    ],
    table: {
      title: 'Addition vs Multiplication Sign Comparison',
      headers: ['Expression', 'Rule Applied', 'Result'],
      rows: [
        ['−4 + (−5)', 'Combine two debts (move left)', '−9'],
        ['−4 − (−5)', 'Double minus becomes plus (−4+5)', '+1'],
        ['(−4) × (−5)', 'Same signs multiply → positive', '+20'],
        ['(−4) × (+5)', 'Different signs multiply → negative', '−20'],
      ],
    },
    diagram: {
      title: 'Integer Number Line',
      ascii: '  <-- (-4) -- (-3) -- (-2) -- (-1) -- (0) -- (+1) -- (+2) -- (+3) -- (+4) -->\n       Smaller (left)                                         Bigger (right)',
      description: 'Every step right adds +1; every step left subtracts 1.',
    },
    workedExamples: [
      {
        problem: 'Evaluate `(−6) × (+4) ÷ (−8) − (−5)`.',
        steps: [
          'Multiply first: `(−6) × (+4) = −24`.',
          'Divide: `(−24) ÷ (−8) = +3` (same signs → `+`).',
          'Subtract negative: `3 − (−5) = 3 + 5 = 8`.',
        ],
        answer: '+8 (or 8).',
      },
    ],
    keyPoints: [
      '−1 is greater than −100 on the number line.',
      'Two matching adjacent signs collapse to `+`; opposite signs collapse to `−`.',
      '`−4 − 5 = −9`, NOT `+9` (that rule is only for `×` and `÷`!).',
      'Zero is neither positive nor negative.',
    ],
    topicSummary: 'Mastering integer order and sign rules builds the bedrock needed for every equation in secondary algebra.',
    practiceQuestions: [
      {question: 'Arrange in ascending order: −3, 4, −10, 0, 2, −1.', answer: '−10, −3, −1, 0, 2, 4.'},
      {question: 'Evaluate −8 + 13.', answer: '+5.'},
      {question: 'Evaluate −7 − (−12).', answer: '−7 + 12 = +5.'},
      {question: 'Calculate (−9) × (−6).', answer: '+54.'},
      {question: 'Calculate (−48) ÷ (+8).', answer: '−6.'},
      {question: 'A freezer drops from +5 °C by 19 °C. What is its new temperature?', answer: '5 − 19 = −14 °C.'},
    ],
  },
  {
    id: 'jss1-mathematics-t2-s3',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 3,
    title: 'Algebraic Expressions Basics',
    summary: 'Translating English word phrases into algebraic expressions using variables, coefficients, constants, and direct substitution.',
    readMinutes: 12,
    notes: [
      'In algebra, write **`3x`** (NOT `3 × x`), **`x`** (NOT `1x`), and **`ab`** (NOT `a × b`)!',
      'An **expression** has **NO equals sign (`=`)**; an **equation** has `=`.',
    ],
    introduction:
      'If one pen costs `₦x`, how much do `5` pens plus a `₦200` book cost? **`5x + 200`**! **Algebra** uses letters (**variables**) as smart placeholders so one crisp rule works for *any* price or quantity.',
    definitions: [
      {term: 'Variable', meaning: 'Letter (e.g., `x, y, n`) representing an unknown or changing number.'},
      {term: 'Coefficient', meaning: 'Number multiplying a variable (in `−4x`, the coefficient of `x` is **`−4`**).'},
      {term: 'Constant Term', meaning: 'Standalone fixed number without any variable (e.g., `+7` in `3x + 7`).'},
      {term: 'Substitution', meaning: 'Replacing letters with given numerical values to evaluate an expression.'},
    ],
    formulas: [
      {label: 'Common Word-to-Algebra Translations', expression: '"sum of x & 5": x+5  |  "5 less than x": x−5  |  "twice x": 2x  |  "x shared by 4": x/4', notes: 'Watch order trap: **"5 less than x"** is **`x − 5`**, NEVER `5 − x`!'},
    ],
    sections: [
      {
        heading: 'Evaluating Carefully With Brackets',
        paragraphs: [
          'When substituting negative values, **always wrap them in brackets**! E.g., for `3x − 2` when `x = −4`: `3(−4) − 2 = −12 − 2 = −14`.',
        ],
      },
    ],
    typesList: [
      {name: 'Monomial', description: 'One term (`5x`).', example: '7ab.'},
      {name: 'Binomial', description: 'Two terms (`3x + 4`).', example: 'a − b.'},
      {name: 'Trinomial', description: 'Three terms (`x² + 2x + 1`).', example: 'a + b + c.'},
    ],
    characteristics: [
      'Order matters in subtraction (`a − b ≠ b − a`) and division (`a/b ≠ b/a`).',
      'Coefficient of plain `x` is secretly **`1`**; coefficient of `−x` is **`−1`**.',
      'Algebraic fractions omit `÷` (`x ÷ 3` writes cleanly as `x/3`).',
    ],
    advantages: [
      'Generalises countless arithmetic cases into one compact formula.',
    ],
    disadvantages: [
      'Reversing "less than" phrases flips the sign completely.',
    ],
    table: {
      title: 'Word Phrase → Algebra Translation Table',
      headers: ['English Phrase', 'Algebraic Expression'],
      rows: [
        ['A number increased by 9', 'x + 9'],
        ['7 subtracted from a number', 'x − 7'],
        ['Three times a number minus 4', '3x − 4'],
        ['Half of the sum of a and b', '(a + b) / 2'],
      ],
    },
    diagram: {
      title: 'Anatomy of an Algebraic Expression',
      ascii: '     5 x  +  2 y  -  7\n     ^ ^     ^       ^\n  coeff var term   constant',
      description: 'Terms are separated strictly by `+` and `−` signs carrying their signs forward.',
    },
    workedExamples: [
      {
        problem: 'If `a = 4`, `b = −3`, and `c = 5`, evaluate `2a − 3b + c`.',
        steps: [
          'Substitute inside brackets: `2(4) − 3(−3) + (5)`.',
          'Multiply: `8 − (−9) + 5 = 8 + 9 + 5`.',
          'Add: **`22`**.',
        ],
        answer: '22.',
      },
    ],
    keyPoints: [
      'Omit `×` signs between numbers and variables (`4x`).',
      '"5 less than `x`" translates strictly to `x − 5`.',
      'Always wrap negative substitutions inside parentheses.',
      'Expressions contain no `=` sign.',
    ],
    topicSummary: 'Algebra translates words into variables, coefficients, and constants you can evaluate for any value.',
    practiceQuestions: [
      {question: 'Write an expression for "six more than four times a number n."', answer: '4n + 6.'},
      {question: 'Write an expression for "9 less than twice p."', answer: '2p − 9.'},
      {question: 'State the coefficient of y and the constant term in 7x − 5y + 12.', answer: 'Coefficient of y = −5; constant term = +12.'},
      {question: 'Evaluate 4x + 7 when x = −3.', answer: '4(−3) + 7 = −12 + 7 = −5.'},
      {question: 'If a pen costs ₦x and a book costs ₦y, write the cost of 3 pens and 2 books.', answer: '₦(3x + 2y).'},
      {question: 'Evaluate (a + b) / 2 when a = 8 and b = −2.', answer: '(8 + (−2)) / 2 = 6 / 2 = 3.'},
    ],
  },
  {
    id: 'jss1-mathematics-t2-s4',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 4,
    title: 'Simplifying Algebraic Terms',
    summary: 'Collecting like terms, adding/subtracting polynomials, removing brackets cleanly, and watching negative signs outside parentheses.',
    readMinutes: 12,
    notes: [
      'Only **LIKE terms** (exact same letters & powers!) can be added or subtracted (`3x + 2x = 5x`, NEVER `3x + 2y = 5xy`!).',
      'A **minus sign** outside brackets **flips EVERY sign inside** when expanded!',
    ],
    introduction:
      'Think of `x` as mangoes and `y` as oranges: `3 mangoes + 2 oranges + 4 mangoes = 7 mangoes + 2 oranges` (`7x + 2y`). **Collecting like terms and opening brackets** shrinks messy expressions into crisp simplified forms!',
    definitions: [
      {term: 'Like Terms', meaning: 'Terms sharing the **exact same variable letters and exponents** (e.g., `4x` and `−7x`, or `2ab` and `5ba`).'},
      {term: 'Unlike Terms', meaning: 'Terms with different letters or powers (e.g., `3x` vs `3x²`, or `4a` vs `4b`).'},
      {term: 'Distributive Law (Expanding)', meaning: 'Multiplying the outer factor into **every term inside brackets**: **`a(b + c) = ab + ac`**.'},
    ],
    formulas: [
      {label: 'Expanding Brackets', expression: 'a(b + c) = ab + ac   |   −(b − c) = −b + c', notes: 'Check signs carefully on the second term inside!'},
    ],
    sections: [
      {
        heading: 'Grouping Signs Correctly',
        paragraphs: [
          'Every term **owns the `+` or `−` sign sitting directly to its LEFT**. Reorder `5a + 2b − 3a − 6b` cleanly as `(5a − 3a) + (2b − 6b) = 2a − 4b`.',
        ],
      },
    ],
    typesList: [
      {name: 'Collecting Like Terms', description: 'Combine coefficients of matching variables.', example: '6m − 2m + m = 5m.'},
      {name: 'Expanding Single Brackets', description: 'Multiply outside term across inside terms.', example: '3(2x − 5) = 6x − 15.'},
    ],
    characteristics: [
      '`ab` and `ba` ARE like terms (multiplication is commutative).',
      '`x` and `x²` are **UNLIKE** terms — never combine them!',
      'Write final terms cleanly (often alphabetical order + constant last).',
    ],
    advantages: [
      'Simplifying early cuts arithmetic steps in equations by half.',
    ],
    disadvantages: [
      'Forgetting to multiply the outer factor onto the **second** term inside brackets (`3(x+4) ≠ 3x+4`!).',
    ],
    table: {
      title: 'Common Simplification Errors vs Correct Work',
      headers: ['Wrong', 'Correct', 'Why'],
      rows: [
        ['3x + 2y = 5xy', '3x + 2y', 'Unlike terms cannot merge'],
        ['4(x + 3) = 4x + 3', '4x + 12', 'Multiply 4 by BOTH terms'],
        ['−2(x − 5) = −2x − 10', '−2x + 10', '(−2)×(−5) = +10!'],
      ],
    },
    diagram: {
      title: 'Distributive Bracket Arrows',
      ascii: '     +-----+-----+\n     |     v     v\n     3 ( 2x  -  5 )  =  6x - 15',
      description: 'Every term inside the parentheses gets multiplied by the outside factor.',
    },
    workedExamples: [
      {
        problem: 'Expand and simplify `4(2x − 3) − 2(x − 5)`.',
        steps: [
          'First bracket: `4(2x) + 4(−3) = 8x − 12`.',
          'Second bracket: `−2(x) + (−2)(−5) = −2x + 10`.',
          'Collect like terms: `(8x − 2x) + (−12 + 10) = 6x − 2`.',
        ],
        answer: '6x − 2.',
      },
    ],
    keyPoints: [
      'Combine ONLY matching variable+power terms.',
      'Each term carries the sign immediately to its left.',
      'Multiply outer factors into **every** term inside brackets.',
      'Negative outside flips every inner sign.',
    ],
    topicSummary: 'Grouping like terms and expanding brackets faithfully keep algebraic expressions short, clear, and exact.',
    practiceQuestions: [
      {question: 'Simplify 7a + 3b − 4a + 2b.', answer: '3a + 5b.'},
      {question: 'Simplify 5x − 8y − 2x + 3y.', answer: '3x − 5y.'},
      {question: 'Expand 5(3m − 4).', answer: '15m − 20.'},
      {question: 'Expand −3(2p − 7).', answer: '−6p + 21.'},
      {question: 'Expand and simplify 2(x + 6) + 3(x − 2).', answer: '2x + 12 + 3x − 6 = 5x + 6.'},
      {question: 'State whether 4x and 4x² are like terms and explain why.', answer: 'No, unlike terms because their powers of x differ (x¹ vs x²).'},
    ],
  },
  {
    id: 'jss1-mathematics-t2-s5',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 5,
    title: 'Simple Linear Equations',
    summary: 'Solving one-step, two-step, bracketed, and variable-both-sides linear equations by balancing operations and checking roots.',
    readMinutes: 13,
    notes: [
      '**Golden Balance Rule**: Whatever you do to the **Left-Hand Side (LHS)**, do **EXACTLY the same to the Right-Hand Side (RHS)**!',
      'Always **plug your answer back** into the original equation to verify `LHS = RHS`!',
    ],
    introduction:
      'Think of an equation like a perfectly **balanced seesaw**: `3x + 5 = 20`. Using inverse operations (`+ ↔ −`, `× ↔ ÷`), you peel layers away neatly until the unknown **`x` stands completely alone**!',
    definitions: [
      {term: 'Linear Equation', meaning: 'Equation whose unknown has highest power **`1`** (e.g., `2x − 3 = 9`), giving one unique solution.'},
      {term: 'Solution (Root)', meaning: 'Exact number replacing the variable that makes **`LHS = RHS`** true.'},
      {term: 'Inverse Operation', meaning: 'Opposite math step that cancels another (`+` cancels `−`; `×` cancels `÷`).'},
    ],
    formulas: [
      {label: 'Standard Solving Steps', expression: 'Expand brackets → Collect x-terms on LHS & numbers on RHS → Divide by coeff. of x', notes: 'Always undo **add/subtract FIRST**, then **multiply/divide**!'},
    ],
    sections: [
      {
        heading: 'Handling Variables on Both Sides',
        paragraphs: [
          'For `5x − 4 = 2x + 11`: subtract `2x` from both sides (`3x − 4 = 11`), add `4` (`3x = 15`), divide by `3` (`x = 5`). Verify: `LHS = 25 − 4 = 21`, `RHS = 10 + 11 = 21` ✓!',
        ],
      },
    ],
    typesList: [
      {name: 'One-Step Equation', description: 'Single inverse step.', example: 'x + 9 = 14 → x = 5.'},
      {name: 'Two-Step Equation', description: 'Undo constant then coefficient.', example: '3x − 4 = 11 → x = 5.'},
      {name: 'Simple Fractional Equation', description: 'Multiply both sides by denominator/LCM first.', example: 'x/4 = 3 → x = 12.'},
    ],
    characteristics: [
      'A crossing term changes sign (`+ → −`, `− → +`, `× → ÷`).',
      'Always keep `=` signs neatly aligned down the page.',
      'Checking your root catches 100% of sign slips instantly.',
    ],
    advantages: [
      'Direct balance solving works cleanly for every linear problem in science and maths.',
    ],
    disadvantages: [
      'Dividing before removing the constant term introduces messy avoidable fractions.',
    ],
    table: {
      title: 'Inverse Operations Map',
      headers: ['Shown on LHS', 'Undo With'],
      rows: [
        ['+ 7', '− 7'],
        ['− 5', '+ 5'],
        ['× 4', '÷ 4'],
        ['÷ 3', '× 3'],
      ],
    },
    diagram: {
      title: 'Seesaw Balance Method',
      ascii: '   [  3x + 5  ]  ===  [  20  ]    (-5 both sides)\n   [    3x    ]  ===  [  15  ]    (÷3 both sides)\n   [     x    ]  ===  [   5  ]',
      description: 'Keeping both pans matched preserves exact equality at every step.',
    },
    workedExamples: [
      {
        problem: 'Solve `3(x − 2) = x + 8` and check your answer.',
        steps: [
          'Expand LHS: `3x − 6 = x + 8`.',
          'Subtract `x` from both sides: `2x − 6 = 8`.',
          'Add `6`: `2x = 14` → divide by 2: **`x = 7`**.',
          'Check: `LHS = 3(7−2) = 15`; `RHS = 7+8 = 15` ✓!',
        ],
        answer: 'x = 7.',
      },
    ],
    keyPoints: [
      'Perform identical inverse operations on both sides.',
      'Expand brackets first; gather variables together.',
      'Remove `+`/`−` terms before dividing by the coefficient.',
      'Always substitute back to verify `LHS = RHS`.',
    ],
    topicSummary: 'Systematic balancing solves every linear equation cleanly and lets you self-check every answer immediately.',
    practiceQuestions: [
      {question: 'Solve x − 9 = 15.', answer: 'x = 24.'},
      {question: 'Solve 4x + 5 = 29.', answer: '4x = 24 → x = 6.'},
      {question: 'Solve 7y − 3 = 4y + 12.', answer: '3y = 15 → y = 5.'},
      {question: 'Solve 2(m + 4) = 20.', answer: '2m + 8 = 20 → 2m = 12 → m = 6.'},
      {question: 'Solve x/5 = 7.', answer: 'x = 35.'},
      {question: 'Solve 3p − 8 = 10 and show your check.', answer: '3p = 18 → p = 6. Check: 3(6)−8 = 10 = RHS ✓.'},
    ],
  },
  {
    id: 'jss1-mathematics-t2-s6',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 6,
    title: 'Word Problems with Equations',
    summary: 'Turning everyday age, money, perimeter, and number-puzzle sentences into linear equations and answering clearly with units.',
    readMinutes: 12,
    notes: [
      'Step 1 is ALWAYS: **"Let the unknown be `x`"** (write down clearly what `x` stands for!).',
      'Always answer the **actual question asked** (e.g., if it asks for the *length*, not just `x`, substitute `x` back and add units!).',
    ],
    introduction:
      'Real life rarely hands you `"3x + 5 = 20"` on a tray — it says: *"I think of a number, triple it, add 5, and get 20."* Learning how to **model word stories into equations** turns real-world puzzles into effortless algebra!',
    definitions: [
      {term: 'Mathematical Modelling', meaning: 'Translating a verbal story into symbols, equations, and units.'},
      {term: 'Consecutive Integers', meaning: 'Whole numbers following directly in order: **`x`, `x + 1`, `x + 2`** (consecutive evens/odds step by `+2`).'},
    ],
    formulas: [
      {label: '4-Step Word Problem Blueprint', expression: '1. Define x  →  2. Build Equation  →  3. Solve for x  →  4. Answer w/ Units & Check!', notes: 'Re-read the story with your final number plugged in to verify 100%!'},
    ],
    sections: [
      {
        heading: 'Classic Word Clue Dictionary',
        paragraphs: [
          '**"is / gives / equals / total"** → **`=`**. **"more than / sum / older"** → **`+`**. **"less than / difference / younger"** → **`−`**. **"times / twice / product"** → **`×`**.',
        ],
      },
    ],
    typesList: [
      {name: 'Number Riddles', description: '"I think of a number..."', example: '2x + 7 = 21 → x = 7.'},
      {name: 'Age Problems', description: 'Compare present vs past/future ages.', example: 'Chidi is x, mother is 3x.'},
      {name: 'Perimeter Puzzles', description: 'Use P = 2(L + W).', example: 'L = W + 4, P = 36.'},
    ],
    characteristics: [
      'Define the **smaller quantity** as `x` whenever possible to avoid fractions.',
      'Consecutive odd numbers (e.g., `5, 7, 9`) also differ by **`+2`**, just like consecutive evens!',
      'Final answers must include Naira (`₦`), years, `cm`, etc.',
    ],
    advantages: [
      'Solves multi-step practical puzzles far faster than random trial-and-error guessing.',
    ],
    disadvantages: [
      'Skipping the "Let x = ..." step easily causes confusion on two-part questions.',
    ],
    table: {
      title: 'Story Pattern → Equation Setup',
      headers: ['Problem Type', 'Setup Tip'],
      rows: [
        ['Consecutive integers', 'x, x+1, x+2'],
        ['Consecutive odd/even', 'x, x+2, x+4'],
        ['Rectangle (L is 3 longer than W)', 'W = x, L = x+3, P = 2(2x+3)'],
      ],
    },
    diagram: {
      title: 'Word Story to Answer Pipeline',
      ascii: '  [Story] --define x--> [Equation] --solve--> [x] --re-read Q--> [Final Answer + Unit]',
      description: 'Checking your final number inside the original sentence guarantees accuracy.',
    },
    workedExamples: [
      {
        problem: 'The length of a rectangular garden is `5 m` longer than its width. If its perimeter is `42 m`, find its length and width.',
        steps: [
          'Let width `= x m`, so length `= (x + 5) m`.',
          'Perimeter: `2(L + W) = 42` → `2(x + 5 + x) = 42` → `2(2x + 5) = 42`.',
          'Divide by 2: `2x + 5 = 21` → `2x = 16` → `x = 8`.',
          'Width = **`8 m`**, Length = `8 + 5 =` **`13 m`**. (Check: `2(13+8) = 42 m` ✓!)',
        ],
        answer: 'Width = 8 m, Length = 13 m.',
      },
    ],
    keyPoints: [
      'Begin every solution by writing clearly what `x` stands for.',
      'Consecutive integers step by `+1`; consecutive evens/odds step by `+2`.',
      'Watch `"is"` as `=` and `"less than"` in reverse order.',
      'Always answer the exact quantity requested with proper units.',
    ],
    topicSummary: 'Translating sentences systematically into linear equations solves number riddles, ages, budgets, and geometry puzzles cleanly.',
    practiceQuestions: [
      {question: 'I think of a number, multiply it by 4, subtract 7, and get 25. Find the number.', answer: '4x − 7 = 25 → 4x = 32 → x = 8.'},
      {question: 'The sum of three consecutive whole numbers is 48. Find the numbers.', answer: 'x+(x+1)+(x+2)=48 → 3x+3=48 → x=15. Numbers: 15, 16, 17.'},
      {question: 'Kemi is 4 years older than Tunde. Their combined age is 26. How old is each?', answer: 'x+(x+4)=26 → 2x=22 → Tunde = 11 yrs, Kemi = 15 yrs.'},
      {question: 'Three identical notebooks cost ₦1,050 in total. Write and solve an equation for one notebook.', answer: '3x = 1,050 → x = ₦350.'},
      {question: 'Twice a number added to 9 equals 31. Find the number.', answer: '2x + 9 = 31 → 2x = 22 → x = 11.'},
      {question: 'Two angles on a straight line measure x and (x + 40°). Find both angles.', answer: '2x + 40 = 180 → 2x = 140 → x = 70° and 110°.'},
    ],
  },
  {
    id: 'jss1-mathematics-t2-s7',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 7,
    title: 'Ratio & Simple Proportion',
    summary: 'Simplifying ratios, matching units, sharing quantities in given ratios, and solving direct proportion (unitary method) problems.',
    readMinutes: 12,
    notes: [
      '**Ratios have NO units**—always convert both quantities into the **exact same unit FIRST** before simplifying!',
      'To **share in ratio `a : b`**, divide the total by **`a + b` total parts**, then multiply!',
    ],
    introduction:
      'Mixing cement-to-sand (`1 : 4`), blending juice concentrate (`1 : 5`), or sharing prize money (`2 : 3`) all run on **ratio and proportion**. Ratios compare sizes fairly side-by-side.',
    definitions: [
      {term: 'Ratio (`a : b`)', meaning: 'Comparison of two quantities of the **same kind and unit** written in lowest whole-number form.'},
      {term: 'Direct Proportion', meaning: 'Two quantities growing or shrinking by the **same factor** (e.g., twice as many books cost twice as much).'},
      {term: 'Unitary Method', meaning: 'Finding the value of **1 single unit FIRST**, then multiplying for any requested amount.'},
    ],
    formulas: [
      {label: 'Sharing Total T in Ratio a : b', expression: 'First share = (a / (a+b)) × T   |   Second share = (b / (a+b)) × T', notes: 'Always confirm both shares **add back to `T`**!'},
    ],
    sections: [
      {
        heading: 'Always Match Units First!',
        paragraphs: [
          'Do NOT simplify `50 cm : 2 m` as `50 : 2 = 25 : 1`! Convert `2 m = 200 cm` first → `50 : 200 =` **`1 : 4`**.',
        ],
      },
    ],
    typesList: [
      {name: 'Simplifying Ratios', description: 'Convert units → divide by HCF.', example: '12 : 18 = 2 : 3.'},
      {name: 'Sharing in Ratio', description: 'Sum parts → find 1 part → scale up.', example: 'Share ₦500 in 2:3 → ₦200 & ₦300.'},
      {name: 'Direct Proportion', description: 'Unitary method (find value of 1).', example: '3 pens = ₦150 → 7 pens = ₦350.'},
    ],
    characteristics: [
      'Order matters strictly: **`2 : 3` ≠ `3 : 2`**!',
      'Final ratios contain whole numbers with zero units and zero common factor > 1.',
      'In direct proportion, doubling one quantity doubles the other.',
    ],
    advantages: [
      'Unitary scaling handles recipes, maps, and wages cleanly without guesswork.',
    ],
    disadvantages: [
      'Forgetting to convert `kg↔g` or `m↔cm` destroys ratio accuracy immediately.',
    ],
    table: {
      title: 'Common Unit Matches Before Writing Ratios',
      headers: ['Mixed Pair', 'Convert Both To', 'Simplified Ratio'],
      rows: [
        ['30 min : 2 hours', '30 min : 120 min', '1 : 4'],
        ['500 g : 2 kg', '500 g : 2,000 g', '1 : 4'],
        ['40 kobo : ₦2', '40 k : 200 k', '1 : 5'],
      ],
    },
    diagram: {
      title: 'Sharing Bar Model (Ratio 2 : 3 of ₦1,000)',
      ascii: '  [200][200]  |  [200][200][200]   (5 equal parts = ₦1,000 => 1 part = ₦200!)\n   A = ₦400        B = ₦600',
      description: 'Splitting the total into equal boxes guarantees accurate visual verification.',
    },
    workedExamples: [
      {
        problem: 'If `5` exercise books cost `₦750`, find the cost of `8` identical exercise books.',
        steps: [
          'Unitary step: cost of `1` book = `750 ÷ 5 = ₦150`.',
          'Multiply for `8` books: `8 × 150 = ₦1,200`.',
        ],
        answer: '₦1,200.',
      },
    ],
    keyPoints: [
      'Convert to identical units before simplifying any ratio.',
      'Drop units in the final ratio answer.',
      'Add ratio parts (`a + b`) before sharing totals.',
      'In direct proportion, find `1 unit` first (unitary method).',
    ],
    topicSummary: 'Ratios compare matched quantities cleanly while unitary scaling solves direct proportion pricing and sharing tasks.',
    practiceQuestions: [
      {question: 'Simplify the ratio 24 : 36.', answer: 'HCF = 12 → 2 : 3.'},
      {question: 'Express 400 m : 1 km as a ratio in lowest terms.', answer: '400 : 1,000 = 2 : 5.'},
      {question: 'Share ₦2,400 between Musa and Bola in the ratio 3 : 5.', answer: '8 parts → 1 part = ₦300. Musa = ₦900, Bola = ₦1,500.'},
      {question: 'If 4 workers earn ₦20,000 per day, how much do 9 workers earn at the same rate?', answer: '1 worker = ₦5,000 → 9 workers = ₦45,000.'},
      {question: 'A map ratio uses 1 cm : 5 km. How far apart are two towns 6 cm apart on the map?', answer: '6 × 5 = 30 km.'},
      {question: 'In a class of 40 students, the ratio of boys to girls is 3 : 2. How many girls are in the class?', answer: '5 parts → 1 part = 8 → girls = 2 × 8 = 16 girls.'},
    ],
  },
  {
    id: 'jss1-mathematics-t2-s8',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'mathematics',
    order: 8,
    title: 'Metric Units & Conversions',
    summary: 'Converting length (mm, cm, m, km), mass (mg, g, kg, tonne), capacity (mL, L), and time units smoothly using powers of 10.',
    readMinutes: 11,
    notes: [
      '**Big unit → small unit**: **MULTIPLY** (`2 m → 200 cm`). **Small unit → big unit**: **DIVIDE** (`200 cm → 2 m`)!',
      'Time is NOT metric (`60 s = 1 min`, `60 min = 1 h`, `24 h = 1 day`).',
    ],
    introduction:
      'Nigeria uses the clean **metric (SI) system** built around tens, hundreds, and thousands. Knowing how to jump smoothly between `mm, cm, m, km`, `g, kg, tonne`, and `mL, L` prepares you for geometry, Physics, Chemistry, and everyday life!',
    definitions: [
      {term: 'Metric System', meaning: 'International decimal measuring system based strictly on multiples of **10**.'},
      {term: 'Capacity', meaning: 'Liquid volume a container holds (measured in **mL** and **L**, where `1 L = 1,000 mL = 1,000 cm³`).'},
      {term: 'Tonne (t)', meaning: 'Large mass unit equal to **`1,000 kg`**.'},
    ],
    formulas: [
      {label: 'Core Metric Length Ladder', expression: '1 km = 1,000 m  |  1 m = 100 cm  |  1 cm = 10 mm', notes: 'Therefore `1 m = 1,000 mm`!'},
      {label: 'Mass & Capacity Core', expression: '1 t = 1,000 kg  |  1 kg = 1,000 g  |  1 g = 1,000 mg  |  1 L = 1,000 mL', notes: '`kilo` always means `×1,000`; `centi` = `÷100`; `milli` = `÷1,000`!'},
    ],
    sections: [
      {
        heading: 'Sanity Check After Every Conversion',
        paragraphs: [
          'A **smaller unit** always needs a **BIGGER number** (e.g., `3 m = 300 cm`, NOT `0.03 cm`!). Pause one second after every jump to confirm direction.',
        ],
      },
    ],
    typesList: [
      {name: 'Length', description: 'mm, cm, m, km.', example: 'Abuja–Lagos in km; pencil in cm.'},
      {name: 'Mass', description: 'mg, g, kg, tonne.', example: 'Rice bag in kg; tablet in mg.'},
      {name: 'Capacity', description: 'mL, L.', example: 'Water bottle in mL/L.'},
    ],
    characteristics: [
      'Prefix meanings repeat consistently across length, mass, and capacity.',
      'Time conversions use 60 (seconds/minutes) and 24 (hours).',
      'Always write unit symbols cleanly without plurals (`5 kg`, NOT `5 kgs`).',
    ],
    advantages: [
      'Powers of 10 turn metric conversions into simple decimal-point shifts.',
    ],
    disadvantages: [
      'Squaring or cubing units (`m² → cm²`) requires squaring/cubing the factor too!',
    ],
    table: {
      title: 'Metric Prefix Meaning Reference',
      headers: ['Prefix', 'Symbol', 'Factor', 'Example'],
      rows: [
        ['kilo-', 'k', '× 1,000', '1 km = 1,000 m'],
        ['centi-', 'c', '÷ 100', '1 cm = 0.01 m'],
        ['milli-', 'm', '÷ 1,000', '1 mL = 0.001 L'],
      ],
    },
    diagram: {
      title: 'Length Conversion Arrows',
      ascii: '  [km] --x1000--> [m] --x100--> [cm] --x10--> [mm]\n  [km] <--÷1000-- [m] <--÷100-- [cm] <--÷10-- [mm]',
      description: 'Jump right (smaller unit) by multiplying; jump left (bigger unit) by dividing.',
    },
    workedExamples: [
      {
        problem: 'Add `1.5 m + 80 cm + 200 mm` and give the total in (a) centimetres, (b) metres.',
        steps: [
          'Convert all to cm: `1.5 m = 150 cm`; `80 cm = 80 cm`; `200 mm = 20 cm`.',
          'Add: `150 + 80 + 20 = 250 cm`.',
          'Convert to metres: `250 ÷ 100 = 2.5 m`.',
        ],
        answer: '(a) 250 cm; (b) 2.5 m.',
      },
    ],
    keyPoints: [
      'Big unit → small unit: multiply. Small unit → big unit: divide.',
      '`kilo = 1,000`, `centi = 1/100`, `milli = 1/1,000`.',
      'Always convert mixed units into one common unit before adding.',
      'Time uses 60 s/min, 60 min/h, 24 h/day.',
    ],
    topicSummary: 'Unified base-10 metric conversions keep measurements accurate across science, commerce, and daily life.',
    practiceQuestions: [
      {question: 'Convert 3.4 km to metres.', answer: '3.4 × 1,000 = 3,400 m.'},
      {question: 'Convert 650 g to kilograms.', answer: '650 ÷ 1,000 = 0.65 kg.'},
      {question: 'Convert 2.5 litres to millilitres.', answer: '2.5 × 1,000 = 2,500 mL.'},
      {question: 'Convert 45 mm to centimetres.', answer: '45 ÷ 10 = 4.5 cm.'},
      {question: 'How many minutes are in 2 hours 35 minutes?', answer: '120 + 35 = 155 minutes.'},
      {question: 'A truck carries 2.5 tonnes of cement. How many 50 kg bags is that?', answer: '2,500 kg ÷ 50 kg = 50 bags.'},
    ],
  },
];
