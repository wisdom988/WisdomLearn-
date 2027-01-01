import type {LessonTopic} from '../../types';

export const MATH_JSS2_T1_TOPICS: LessonTopic[] = [
  {
    id: 'jss2-mathematics-t1-s1',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'mathematics',
    order: 2,
    title: 'Standard Form (Scientific Notation)',
    summary: 'Writing very large and very small numbers as A × 10ⁿ (1 ≤ A < 10), converting back to ordinary numbers, and multiplying/dividing in standard form.',
    readMinutes: 13,
    notes: [
      '**Standard form**: **A × 10ⁿ**, where **1 ≤ A < 10** and **n** is an integer.',
      'Large numbers (≥ 10) → **positive power** (+n); decimals (< 1) → **negative power** (−n).',
      'Count how many places the **decimal point moves** to sit right after the first non-zero digit.',
    ],
    introduction:
      'Nigeria’s population passes **220,000,000** people while a red blood cell measures roughly **0.0000075 m** wide. Counting all those zeros causes costly mistakes — **standard form** shrinks giants and specks into crisp **A × 10ⁿ** expressions!',
    definitions: [
      {term: 'Standard Form (Scientific Notation)', meaning: 'Number written as **A × 10ⁿ** with **1 ≤ A < 10** and **n ∈ ℤ**.'},
      {term: 'Significant Figures', meaning: 'Meaningful digits starting from the **first non-zero digit** on the left.'},
    ],
    formulas: [
      {label: 'Standard Form Rule', expression: 'N = A × 10ⁿ   (1 ≤ A < 10)', notes: 'Decimal shifts **LEFT → +n**; decimal shifts **RIGHT → −n**.'},
      {label: 'Multiplication & Division', expression: '(a × 10ᵐ)(b × 10ⁿ) = (ab) × 10ᵐ⁺ⁿ   |   (a × 10ᵐ) ÷ (b × 10ⁿ) = (a/b) × 10ᵐ⁻ⁿ', notes: 'Always **re-adjust A** if it falls outside **[1, 10)**!'},
    ],
    sections: [
      {
        heading: 'Multiplying and Dividing Without Writing All the Zeros',
        paragraphs: [
          'Group the ordinary numbers together and the powers of 10 together. Remember to check your final answer: **35 × 10⁵** is NOT yet in standard form — rewrite **35 = 3.5 × 10¹**, giving **3.5 × 10⁶**!',
        ],
      },
      {
        heading: 'Adding & Subtracting in Standard Form',
        paragraphs: [
          'To add or subtract, either rewrite both terms with the **same power of 10** OR convert briefly to ordinary numbers, compute, and convert back.',
        ],
      },
    ],
    typesList: [
      {name: 'Positive Exponent (Large)', description: 'Numbers ≥ 10.', example: '45,600,000 = 4.56 × 10⁷.'},
      {name: 'Negative Exponent (Small)', description: 'Numbers between 0 and 1.', example: '0.00032 = 3.2 × 10⁻⁴.'},
      {name: 'Zero Exponent', description: 'Numbers already in [1, 10).', example: '7.5 = 7.5 × 10⁰.'},
    ],
    characteristics: [
      'The coefficient **A** must have **exactly ONE non-zero digit** before the decimal point.',
      'Moving decimal point **left** makes **n** increase by 1 per jump.',
      'Moving decimal point **right** makes **n** decrease by 1 per jump.',
    ],
    advantages: [
      'Prevents zero-counting errors in astronomy, chemistry, physics, and national finance.',
    ],
    disadvantages: [
      'Careless students forget to re-normalise results like 0.4 × 10⁵ or 12 × 10³.',
    ],
    table: {
      title: 'Ordinary Numbers vs Standard Form',
      headers: ['Ordinary Number', 'Decimal Moves', 'Standard Form'],
      rows: [
        ['380,000', '5 places left', '3.8 × 10⁵'],
        ['4,050,000,000', '9 places left', '4.05 × 10⁹'],
        ['0.009', '3 places right', '9 × 10⁻³'],
        ['0.0000412', '5 places right', '4.12 × 10⁻⁵'],
      ],
    },
    diagram: {
      title: 'Decimal Shift Sign Rule',
      ascii:
        '   BIG number (move LEFT):    4 5 0 0 0 .  --->  4.5 × 10^(+4)   [+n]\n' +
        '   SMALL number (move RIGHT): 0 . 0 0 4 5  --->  4.5 × 10^(-3)   [-n]',
      description: 'Directional arrow guide mapping left decimal jumps to positive powers and right decimal jumps to negative powers.',
    },
    workedExamples: [
      {
        problem: 'Express (a) 72,500,000 and (b) 0.000604 in standard form.',
        steps: [
          '(a) Shift decimal 7 places left → 7.25 × 10⁷.',
          '(b) Shift decimal 4 places right → 6.04 × 10⁻⁴.',
        ],
        answer: '(a) 7.25 × 10⁷; (b) 6.04 × 10⁻⁴.',
      },
      {
        problem: 'Evaluate (4 × 10⁵) × (6 × 10³), leaving your answer in standard form.',
        steps: [
          'Multiply numbers: 4 × 6 = 24.',
          'Add powers: 10⁵ × 10³ = 10⁸ → 24 × 10⁸.',
          'Re-adjust: 24 = 2.4 × 10¹ → 2.4 × 10⁹.',
        ],
        answer: '2.4 × 10⁹.',
      },
      {
        problem: 'Evaluate (9.6 × 10⁷) ÷ (3.2 × 10⁴).',
        steps: [
          'Divide numbers: 9.6 ÷ 3.2 = 3.',
          'Subtract powers: 10⁷⁻⁴ = 10³.',
        ],
        answer: '3 × 10³ (or 3,000).',
      },
    ],
    keyPoints: [
      'Always keep **1 ≤ A < 10**.',
      'Left shift → **+n**; right shift → **−n**.',
      'Multiply → **add exponents**; divide → **subtract exponents**.',
      'Always re-adjust final answers like **24 × 10⁸ → 2.4 × 10⁹**.',
    ],
    topicSummary: 'Standard form expresses any positive number concisely as A × 10ⁿ (1 ≤ A < 10), using index laws to multiply and divide extremely large or small values cleanly without trailing zeros.',
    practiceQuestions: [
      {question: 'Write 6,400,000 in standard form.', answer: '6.4 × 10⁶.'},
      {question: 'Write 0.000083 in standard form.', answer: '8.3 × 10⁻⁵.'},
      {question: 'Convert 5.17 × 10⁴ to an ordinary number.', answer: '51,700.'},
      {question: 'Convert 2.9 × 10⁻³ to an ordinary decimal.', answer: '0.0029.'},
      {question: 'Simplify (5 × 10⁴) × (8 × 10⁻²) in standard form.', answer: '40 × 10² = 4 × 10³.'},
      {question: 'Simplify (8.4 × 10⁶) ÷ (2.1 × 10²) in standard form.', answer: '4 × 10⁴.'},
    ],
  },
  {
    id: 'jss2-mathematics-t1-s2',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'mathematics',
    order: 3,
    title: 'HCF, LCM & Prime Factors',
    summary: 'Prime factorisation using factor trees/division, finding HCF and LCM cleanly via index form, and solving real-life bell/tile word problems.',
    readMinutes: 12,
    notes: [
      'Every composite number breaks down uniquely into a **product of prime factors**.',
      '**HCF** = product of **COMMON** prime factors with the **LOWEST** power.',
      '**LCM** = product of **ALL** prime factors appearing with the **HIGHEST** power.',
    ],
    introduction:
      'Two school bells ring every **12 minutes** and **18 minutes** — when will they chime together again? And how do you cut two planks of **48 cm** and **60 cm** into the longest equal pieces with zero waste? **LCM and HCF** solve both instantly!',
    definitions: [
      {term: 'Prime Factor', meaning: 'A factor that is also a **prime number** (2, 3, 5, 7, 11, 13…).'},
      {term: 'HCF (Highest Common Factor)', meaning: 'The **largest integer** dividing two or more numbers evenly with zero remainder.'},
      {term: 'LCM (Lowest Common Multiple)', meaning: 'The **smallest positive multiple** shared by two or more numbers.'},
    ],
    formulas: [
      {label: 'Two-Number Shortcut', expression: 'HCF(a, b) × LCM(a, b)  =  a × b', notes: 'Works strictly for **TWO numbers** — great check for exam answers!'},
    ],
    sections: [
      {
        heading: 'Spotting HCF vs LCM in Word Problems',
        paragraphs: [
          'Ask: **"Am I splitting/cutting/sharing into smaller equal pieces?"** → Use **HCF**. Ask: **"Am I repeating cycles until they meet/coincide again?"** → Use **LCM**.',
        ],
      },
      {
        heading: 'Index-Form Method Is Fastest for Large Numbers',
        paragraphs: [
          'Express each number as powers of primes (e.g. **72 = 2³ × 3²** and **108 = 2² × 3³**). Pick **lowest shared powers** for HCF (**2² × 3² = 36**) and **highest overall powers** for LCM (**2³ × 3³ = 216**).',
        ],
      },
    ],
    typesList: [
      {name: 'Factor Tree', description: 'Visual branching division down to prime leaves.', example: '36 → 6×6 → 2×3×2×3 = 2²×3².'},
      {name: 'Repeated Division', description: 'Vertical prime division table.', example: 'Cleanest for 3-digit numbers in exams.'},
    ],
    characteristics: [
      '**1 is NOT a prime number**; **2** is the only even prime.',
      'HCF is always **≤ the smallest** given number.',
      'LCM is always **≥ the largest** given number.',
    ],
    advantages: [
      'Unlocks fraction addition/subtraction (LCM), simplifying ratios (HCF), and scheduling problems.',
    ],
    disadvantages: [
      'Mixing up "highest power" vs "lowest power" swaps LCM and HCF completely.',
    ],
    table: {
      title: 'HCF vs LCM Quick Comparison',
      headers: ['Feature', 'HCF', 'LCM'],
      rows: [
        ['Meaning', 'Largest shared divisor', 'Smallest shared multiple'],
        ['Prime factor rule', 'COMMON primes, LOWEST power', 'ALL primes, HIGHEST power'],
        ['Word problem clue', 'Cut/pack largest equal groups', 'Bells/buses meeting together again'],
        ['Example (12 & 18)', '6', '36'],
      ],
    },
    diagram: {
      title: 'Prime Factor Index Comparison (72 & 108)',
      ascii:
        '   72  = 2³ × 3²\n' +
        '   108 = 2² × 3³\n' +
        '   ---------------------------------\n' +
        '   HCF = 2² × 3² = 4 × 9   =  36  (Lowest common)\n' +
        '   LCM = 2³ × 3³ = 8 × 27  = 216  (Highest all)',
      description: 'Aligned prime-power columns comparing lowest common exponents (HCF) against highest exponents (LCM).',
    },
    workedExamples: [
      {
        problem: 'Find the HCF and LCM of 24, 36, and 60.',
        steps: [
          '24 = 2³ × 3',
          '36 = 2² × 3²',
          '60 = 2² × 3 × 5',
          'HCF (common lowest): 2² × 3 = 12.',
          'LCM (all highest): 2³ × 3² × 5 = 8 × 9 × 5 = 360.',
        ],
        answer: 'HCF = 12; LCM = 360.',
      },
      {
        problem: 'Three alarm clocks beep every 15 min, 20 min, and 30 min. If they beep together at 8:00 am, when will they next beep together?',
        steps: [
          'Repeated cycles → find LCM(15, 20, 30).',
          '15 = 3×5; 20 = 2²×5; 30 = 2×3×5.',
          'LCM = 2² × 3 × 5 = 60 minutes = 1 hour.',
        ],
        answer: 'Next together at **9:00 am**.',
      },
    ],
    keyPoints: [
      '**HCF** = common primes, **lowest** powers; **LCM** = all primes, **highest** powers.',
      'For two numbers: **HCF × LCM = a × b**.',
      'Splitting equally → **HCF**; coinciding cycles → **LCM**.',
      '**2** is the smallest prime (**1** is neither prime nor composite).',
    ],
    topicSummary: 'Prime factorisation powers clean calculation of HCF (common lowest powers) and LCM (all highest powers), enabling fast fraction work and real-world grouping or timing problems.',
    practiceQuestions: [
      {question: 'Express 84 as a product of its prime factors in index form.', answer: '2² × 3 × 7.'},
      {question: 'Find the HCF of 30 and 45.', answer: '15.'},
      {question: 'Find the LCM of 12, 16, and 24.', answer: '48.'},
      {question: 'The HCF of two numbers is 6 and their LCM is 72. If one number is 18, find the other.', answer: '(6 × 72) ÷ 18 = 24.'},
      {question: 'Find the greatest length of ribbon that divides 40 cm and 56 cm exactly.', answer: 'HCF(40, 56) = 8 cm.'},
      {question: 'Two buses leave Kano every 20 min and 25 min. After how many minutes do they next leave together?', answer: 'LCM(20, 25) = 100 minutes (1 h 40 min).'},
    ],
  },
  {
    id: 'jss2-mathematics-t1-s3',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'mathematics',
    order: 4,
    title: 'Number Bases: Conversions & Ops',
    summary: 'Converting between base 10, binary (base 2), octal (base 8), and base 5, plus adding, subtracting, and multiplying in binary/other bases.',
    readMinutes: 13,
    notes: [
      'A number in **base b** uses ONLY digits **0 to (b − 1)** (e.g. Base 2 uses **0, 1**; Base 5 uses **0, 1, 2, 3, 4**).',
      '**Base 10 → Base b**: repeatedly **divide by b** and read **remainders bottom-to-top**.',
      '**Base b → Base 10**: **expand** using place-value powers of **b** (…, b³, b², b¹, b⁰).',
    ],
    introduction:
      'Every song, photo, and WhatsApp message inside your smartphone runs entirely on **binary (base 2)** — pure strings of `1`s and `0`s! Mastering number bases connects classroom arithmetic directly to computer science.',
    definitions: [
      {term: 'Binary (Base 2)', meaning: 'Number system using only two digits: **0 and 1** (computer language).'},
      {term: 'Denary / Decimal (Base 10)', meaning: 'Our everyday system using digits **0 to 9**.'},
      {term: 'Base Subscript', meaning: 'Small number at the bottom right showing the base, e.g. **1011₂**.'},
    ],
    formulas: [
      {label: 'Expansion to Base 10', expression: '(d₃d₂d₁d₀)_b = d₃b³ + d₂b² + d₁b¹ + d₀b⁰', notes: 'Remember any non-zero **b⁰ = 1**!'},
    ],
    sections: [
      {
        heading: 'Adding & Subtracting in Base b',
        paragraphs: [
          'In **base 2**, **1 + 1 = 10₂** (write `0`, carry `1`), and **1 + 1 + 1 = 11₂** (write `1`, carry `1`). In **base 5**, whenever a column sum hits **5 or more**, divide by 5: write the remainder and carry the quotient! When borrowing in subtraction, borrow **1 group of base b** (NOT 10!).',
        ],
      },
      {
        heading: 'Converting Between Two Non-10 Bases (e.g. Base 5 → Base 2)',
        paragraphs: [
          'Use **Base 10 as a bridge**: expand **Base 5 → Base 10**, then repeatedly divide by **2** to land cleanly in **Base 2**.',
        ],
      },
    ],
    typesList: [
      {name: 'Base 2 (Binary)', description: 'Digits 0, 1.', example: '1101₂ = 13₁₀.'},
      {name: 'Base 5 (Quinary)', description: 'Digits 0, 1, 2, 3, 4.', example: '23₅ = 13₁₀.'},
      {name: 'Base 8 (Octal)', description: 'Digits 0–7.', example: '15₈ = 13₁₀.'},
    ],
    characteristics: [
      'No digit can ever **equal or exceed** its base (e.g., `204₃` is impossible!).',
      'Always read repeated-division remainders **from bottom to top**.',
      'Check base arithmetic by converting operands to base 10!',
    ],
    advantages: [
      'Powers digital electronics, coding, logic gates, and data compression.',
    ],
    disadvantages: [
      'Carrying/borrowing as 10 instead of the base value is the top exam mistake.',
    ],
    table: {
      title: 'First Eight Numbers Across Bases',
      headers: ['Base 10', 'Base 2 (Binary)', 'Base 5', 'Base 8'],
      rows: [
        ['1', '1₂', '1₅', '1₈'],
        ['3', '11₂', '3₅', '3₈'],
        ['5', '101₂', '10₅', '5₈'],
        ['8', '1000₂', '13₅', '10₈'],
      ],
    },
    diagram: {
      title: 'Repeated Division: 25₁₀ to Base 2',
      ascii:
        '   2 | 25  R 1  ^\n' +
        '   2 | 12  R 0  |  Read remainders\n' +
        '   2 |  6  R 0  |  BOTTOM --> TOP\n' +
        '   2 |  3  R 1  |\n' +
        '   2 |  1  R 1  |\n' +
        '        0        ==>  25₁₀ = 11001₂',
      description: 'Vertical repeated division by 2 with upward arrow showing how remainders form the binary digits 11001₂.',
    },
    workedExamples: [
      {
        problem: 'Convert 10110₂ to base 10.',
        steps: [
          'Expand powers of 2 from right (2⁰) to left (2⁴):',
          '1×2⁴ + 0×2³ + 1×2² + 1×2¹ + 0×2⁰',
          '= 16 + 0 + 4 + 2 + 0 = 22.',
        ],
        answer: '22₁₀.',
      },
      {
        problem: 'Calculate 1011₂ + 1101₂.',
        steps: [
          'Align right: 1+1 = 10 (0, carry 1).',
          'Next: 1+0+1 = 10 (0, carry 1).',
          'Next: 0+1+1 = 10 (0, carry 1).',
          'Leftmost: 1+1+1 = 11.',
        ],
        answer: '11000₂ (Check: 11 + 13 = 24 = 16 + 8 ✓).',
      },
    ],
    keyPoints: [
      'Base b uses digits **0 to (b − 1)** only.',
      '**To Base 10**: expand with powers of b; **From Base 10**: divide repeatedly by b (read **bottom → top**).',
      'In binary: **1 + 1 = 10₂**, **1 + 1 + 1 = 11₂**.',
      'Always verify answers by converting back to **Base 10**.',
    ],
    topicSummary: 'Number bases represent values using powers of any base b (especially binary base 2). Expansion converts to base 10, repeated division converts from base 10, and base arithmetic carries/borrows in groups of b.',
    practiceQuestions: [
      {question: 'Convert 19₁₀ to binary (base 2).', answer: '10011₂.'},
      {question: 'Convert 1110₂ to base 10.', answer: '8 + 4 + 2 + 0 = 14₁₀.'},
      {question: 'Convert 324₅ to base 10.', answer: '3(25) + 2(5) + 4 = 75 + 10 + 4 = 89₁₀.'},
      {question: 'Add 1101₂ + 111₂.', answer: '10100₂ (Check: 13 + 7 = 20).'},
      {question: 'Subtract 1100₂ − 101₂.', answer: '111₂ (Check: 12 − 5 = 7).'},
      {question: 'Convert 37₁₀ to base 5.', answer: '122₅ (1×25 + 2×5 + 2 = 37).'},
    ],
  },
  {
    id: 'jss2-mathematics-t1-s4',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'mathematics',
    order: 5,
    title: 'Fractions, Decimals & % Review',
    summary: 'Fluent conversion among fractions, decimals, and percentages, BODMAS with mixed fractions, and percentage increase/decrease calculations.',
    readMinutes: 12,
    notes: [
      'Percent means **"out of 100"** (**% = ÷ 100**).',
      '**Fraction/Decimal → %**: multiply by **100%**. **% → Fraction**: divide by **100** and simplify.',
      '**% Increase/Decrease** = **(Change ÷ Original) × 100%**.',
    ],
    introduction:
      'Shop discounts ("25% OFF"), exam scores ("36 out of 45"), bank rates, and food labels all speak **fractions, decimals, and percentages** interchangeably. Rapid conversion saves vital minutes in every JSS and BECE exam!',
    definitions: [
      {term: 'Percentage', meaning: 'Fraction with denominator **100** (e.g. **45% = 45/100 = 0.45**).'},
      {term: 'Reciprocal', meaning: 'Flipped fraction (**a/b → b/a**) used when dividing fractions (**Keep–Change–Flip**).'},
    ],
    formulas: [
      {label: 'Percentage Change', expression: '% Change = (Difference / Original) × 100%', notes: 'Always divide by the **ORIGINAL** value — never the new value!'},
      {label: 'Fraction Division', expression: '(a/b) ÷ (c/d) = (a/b) × (d/c)', notes: 'Convert **mixed numbers** to improper fractions BEFORE multiplying or dividing.'},
    ],
    sections: [
      {
        heading: 'Mental Benchmark Conversions',
        paragraphs: [
          'Memorising core triplets (**1/2 = 0.5 = 50%**, **1/4 = 0.25 = 25%**, **3/4 = 0.75 = 75%**, **1/5 = 0.2 = 20%**, **1/8 = 0.125 = 12.5%**) speeds mental checking during exams.',
        ],
      },
      {
        heading: 'Finding a Quantity After % Increase or Decrease',
        paragraphs: [
          'To increase ₦2,000 by **15%**, either add 15% (₦300 → ₦2,300) or multiply straight by **1.15**! To decrease by 20%, multiply directly by **0.80**.',
        ],
      },
    ],
    typesList: [
      {name: 'Improper Fraction', description: 'Numerator ≥ denominator (convert before ×/÷).', example: '2¾ = 11/4.'},
      {name: 'Terminating Decimal', description: 'Ends cleanly after finite digits.', example: '3/8 = 0.375.'},
      {name: 'Recurring Decimal', description: 'Repeats forever.', example: '1/3 = 0.333… = 33⅓%.'},
    ],
    characteristics: [
      'Use **LCM** to add/subtract fractions with unlike denominators.',
      'Simplify fractions to lowest terms using **HCF**.',
      'Percentage increase/decrease always compares against **original amount**.',
    ],
    advantages: [
      'Unlocks shopping discounts, exam grade comparisons, taxes, and scientific data.',
    ],
    disadvantages: [
      'Forgetting to convert mixed fractions or dividing by the new amount ruins answers.',
    ],
    table: {
      title: 'Key Fraction–Decimal–Percentage Benchmarks',
      headers: ['Fraction', 'Decimal', 'Percentage'],
      rows: [
        ['1/4', '0.25', '25%'],
        ['1/5', '0.2', '20%'],
        ['3/8', '0.375', '37.5%'],
        ['3/4', '0.75', '75%'],
        ['2/3', '0.666…', '66⅔%'],
      ],
    },
    diagram: {
      title: 'Conversion Loop',
      ascii:
        '     [ Fraction ]  ---( num ÷ den )--->  [ Decimal ]\n' +
        '          ^                                   |\n' +
        '   ( ÷100 & reduce )                     ( × 100% )\n' +
        '          |                                   v\n' +
        '          +---------- [ Percentage ] <--------+',
      description: 'Triangular conversion cycle linking fractions, decimals, and percentages.',
    },
    workedExamples: [
      {
        problem: 'Evaluate 2¼ − 1½ ÷ 2.',
        steps: [
          'Convert mixed numbers: 2¼ = 9/4; 1½ = 3/2.',
          'BODMAS: divide FIRST → (3/2) ÷ 2 = (3/2) × (1/2) = 3/4.',
          'Subtract: 9/4 − 3/4 = 6/4 = 3/2 = 1½.',
        ],
        answer: '1½ (or 1.5).',
      },
      {
        problem: 'A bag of rice rises in price from ₦40,000 to ₦46,000. Find the percentage increase.',
        steps: [
          'Increase = 46,000 − 40,000 = ₦6,000.',
          '% Increase = (6,000 ÷ 40,000) × 100% = 0.15 × 100% = 15%.',
        ],
        answer: '15% increase.',
      },
    ],
    keyPoints: [
      'Convert mixed numbers → improper fractions before **×** or **÷**.',
      'Apply **BODMAS** strictly in mixed fraction problems.',
      '**Fraction → Decimal**: top ÷ bottom; **Decimal → %**: × 100%.',
      '**% Change = (Change ÷ Original) × 100%**.',
    ],
    topicSummary: 'Fractions, decimals, and percentages express identical proportions in three formats, supporting mixed-operation BODMAS calculations and percentage increase/decrease comparisons.',
    practiceQuestions: [
      {question: 'Convert 7/8 to a decimal and a percentage.', answer: '0.875 and 87.5%.'},
      {question: 'Express 35% as a fraction in lowest terms.', answer: '35/100 = 7/20.'},
      {question: 'Evaluate 1⅔ + 2½.', answer: '5/3 + 5/2 = 10/6 + 15/6 = 25/6 = 4⅙.'},
      {question: 'Evaluate 3¾ ÷ 1¼.', answer: '15/4 × 4/5 = 3.'},
      {question: 'Find 18% of ₦5,000.', answer: '0.18 × 5,000 = ₦900.'},
      {question: 'A shirt drops from ₦8,000 to ₦6,800. Calculate the percentage decrease.', answer: '(1,200 ÷ 8,000) × 100% = 15%.'},
    ],
  },
  {
    id: 'jss2-mathematics-t1-s5',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'mathematics',
    order: 6,
    title: 'Ratio, Proportion & Sharing',
    summary: 'Simplifying ratios with matching units, sharing quantities in given ratios, and solving direct vs inverse proportion word problems.',
    readMinutes: 12,
    notes: [
      'A **ratio** compares quantities of the **same kind and same units** (no unit in final answer!).',
      '**Sharing**: add ratio parts (**total parts**), find **1 part**, then multiply each share.',
      '**Direct proportion**: both rise/fall together. **Inverse proportion**: one rises, the other falls (e.g. **workers vs days**!).',
    ],
    introduction:
      'Mixing cement-to-sand (`1:4`), sharing ₦36,000 fairly among three siblings in ratio `2:3:4`, or predicting how fast 6 painters finish a hall compared to 2 painters — **ratio and proportion** make everyday fairness and planning effortless.',
    definitions: [
      {term: 'Ratio', meaning: 'Comparison of two or more quantities in the **same unit**, written **a : b**.'},
      {term: 'Direct Proportion', meaning: 'Two quantities change at the **same factor** (more fuel → more distance).'},
      {term: 'Inverse Proportion', meaning: 'Increasing one quantity **decreases** the other proportionally (more workers → fewer days).'},
    ],
    formulas: [
      {label: 'Sharing in Ratio a : b', expression: 'Share A = (a / (a + b)) × Total', notes: 'Check: **all shares added together must equal Total!**'},
      {label: 'Inverse Proportion Rule', expression: 'Workers₁ × Days₁  =  Workers₂ × Days₂', notes: 'Product stays constant (**total man-days**)!'},
    ],
    sections: [
      {
        heading: 'Always Match Units Before Simplifying Ratios',
        paragraphs: [
          'To simplify **50 cm : 2 m**, NEVER write 25:1! Convert 2 m → **200 cm** first, giving **50 : 200 = 1 : 4**.',
        ],
      },
      {
        heading: 'Spotting Direct vs Inverse Proportion',
        paragraphs: [
          'More books cost **more** money (**Direct** — divide to find 1 book, then multiply). More builders finish a wall in **fewer** days (**Inverse** — multiply to find total worker-days, then divide).',
        ],
      },
    ],
    typesList: [
      {name: 'Equivalent Ratios', description: 'Multiply or divide all parts by the same number.', example: '2:3 = 4:6 = 10:15.'},
      {name: 'Direct Proportion', description: 'Constant ratio y/x.', example: '5 pens cost ₦750 → 8 pens cost ₦1,200.'},
      {name: 'Inverse Proportion', description: 'Constant product x·y.', example: '4 men take 6 days → 8 men take 3 days.'},
    ],
    characteristics: [
      'Ratios carry **no units** once simplified.',
      'Always convert kobo/naira, g/kg, min/h, cm/m before simplifying.',
      'Always sanity-check inverse answers (more workers must take **less** time!).',
    ],
    advantages: [
      'Prevents unfair sharing and wrong estimates in construction, cooking, and business.',
    ],
    disadvantages: [
      'Applying direct proportion to worker/speed problems yields absurd backwards answers.',
    ],
    table: {
      title: 'Direct vs Inverse Proportion',
      headers: ['Type', 'Relationship', 'Example', 'Method'],
      rows: [
        ['Direct', 'Both ↑ or both ↓', 'More mangoes → higher cost', 'Find unit (÷), then ×'],
        ['Inverse', 'One ↑, other ↓', 'More speed → shorter travel time', 'Find constant product (×), then ÷'],
      ],
    },
    diagram: {
      title: 'Sharing ₦36,000 in Ratio 2 : 3 : 4',
      ascii:
        '   Total parts = 2 + 3 + 4 = 9 parts   |   1 part = ₦36,000 ÷ 9 = ₦4,000\n' +
        '   [ 2 parts: ₦8,000 ] [ 3 parts: ₦12,000 ] [ 4 parts: ₦16,000 ]\n' +
        '   Check: 8,000 + 12,000 + 16,000 = ₦36,000 ✓',
      description: 'Bar model splitting ₦36,000 into 9 equal ₦4,000 parts allocated as 2:3:4 shares.',
    },
    workedExamples: [
      {
        problem: 'Simplify the ratio 750 g : 3 kg.',
        steps: [
          'Convert kg to g: 3 kg = 3,000 g.',
          'Ratio = 750 : 3,000. Divide both by 750 → 1 : 4.',
        ],
        answer: '1 : 4.',
      },
      {
        problem: '6 masons build a fence in 10 days. How long will 15 masons take at the same rate?',
        steps: [
          'More masons → fewer days (**Inverse proportion**).',
          'Total work = 6 × 10 = 60 mason-days.',
          'Days for 15 masons = 60 ÷ 15 = 4 days.',
        ],
        answer: '4 days.',
      },
    ],
    keyPoints: [
      'Convert to the **same unit** before simplifying ratios.',
      'Sharing: **1 part = Total ÷ Sum of ratio**.',
      '**Direct**: unit method (÷ then ×); **Inverse**: constant product (× then ÷).',
      'Always sum shares to verify they equal the original total.',
    ],
    topicSummary: 'Ratios compare like quantities without units, sharing totals proportionally by summing parts. Direct proportion scales together while inverse proportion keeps products constant (such as workers × days).',
    practiceQuestions: [
      {question: 'Simplify 45 minutes : 2 hours.', answer: '45 : 120 = 3 : 8.'},
      {question: 'Share ₦24,000 between Amina and Tolu in the ratio 5 : 3.', answer: 'Total parts = 8 (₦3,000/part). Amina: ₦15,000; Tolu: ₦9,000.'},
      {question: 'If 7 exercise books cost ₦2,800, find the cost of 12 books.', answer: '1 book = ₦400; 12 books = ₦4,800.'},
      {question: '4 painters paint a hall in 12 days. How many days will 6 painters take?', answer: '(4 × 12) ÷ 6 = 8 days.'},
      {question: 'A car travels 180 km on 15 litres of petrol. How far will it go on 25 litres?', answer: '12 km/L × 25 L = 300 km.'},
      {question: 'In a class ratio of boys to girls 3 : 5, there are 24 boys. Find the total number of students.', answer: '1 part = 24 ÷ 3 = 8; total parts = 8 → 64 students.'},
    ],
  },
  {
    id: 'jss2-mathematics-t1-s6',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'mathematics',
    order: 7,
    title: 'Profit, Loss, Discount & Commission',
    summary: 'Commercial arithmetic covering Cost Price (CP), Selling Price (SP), % profit/loss, marked price discounts, and sales commission.',
    readMinutes: 12,
    notes: [
      '**Profit = SP − CP** (when SP > CP); **Loss = CP − SP** (when CP > SP).',
      '**% Profit or % Loss** is ALWAYS calculated on **Cost Price (CP)**!',
      '**Discount** reduces the **marked price**; **Commission** rewards an agent as a **% of total sales**.',
    ],
    introduction:
      'Every trader at Balogun Market, Alaba, or your school tuck shop uses **profit, loss, discount, and commission** every day to price goods fairly, avoid selling at a loss, and reward sales staff!',
    definitions: [
      {term: 'Cost Price (CP)', meaning: 'Amount a trader **pays to buy or produce** an item (including transport/expenses).'},
      {term: 'Selling Price (SP)', meaning: 'Amount the customer **actually pays**.'},
      {term: 'Discount', meaning: 'Price **reduction** subtracted from the **marked (list) price**.'},
      {term: 'Commission', meaning: 'Fee earned by an agent, calculated as a **percentage of sales made**.'},
    ],
    formulas: [
      {label: 'Percentage Profit / Loss', expression: '% Profit = (Profit / CP) × 100%   |   % Loss = (Loss / CP) × 100%', notes: 'Denominator is ALWAYS **CP** (Cost Price)!'},
      {label: 'Discount & Selling Price', expression: 'Discount = (% × Marked Price)   |   SP = Marked Price − Discount', notes: 'Or multiply directly: **15% off → 0.85 × Marked Price**.'},
    ],
    sections: [
      {
        heading: 'Finding SP Directly From CP and % Profit',
        paragraphs: [
          'At **20% profit**, you sell for **120% of CP** (**SP = 1.20 × CP**). At **15% loss**, you sell for **85% of CP** (**SP = 0.85 × CP**). To recover **CP from SP**, divide instead: **CP = SP ÷ 1.20**!',
        ],
      },
      {
        heading: 'Commission in Real Estate & Sales',
        paragraphs: [
          'Estate agents, car brokers, and book reps often earn a small **commission %** of every sale — motivating higher sales volumes.',
        ],
      },
    ],
    typesList: [
      {name: 'Profit / Gain', description: 'SP > CP — trader earns money.', example: 'Buy ₦5,000, sell ₦6,000 → 20% profit.'},
      {name: 'Loss', description: 'SP < CP — trader loses money.', example: 'Buy ₦5,000, sell ₦4,500 → 10% loss.'},
      {name: 'Cash / Trade Discount', description: 'Cut from marked price.', example: '10% off ₦12,000 = pay ₦10,800.'},
    ],
    characteristics: [
      'Always add transport/repair costs into **total CP** before finding profit.',
      'Discount is calculated on **Marked Price**; profit/loss on **Cost Price**.',
      'Commission = **Rate% × Value of goods sold**.',
    ],
    advantages: [
      'Helps traders and shoppers verify fair deals and calculate real take-home earnings.',
    ],
    disadvantages: [
      'Computing % profit using SP instead of CP gives the wrong answer every time.',
    ],
    table: {
      title: 'Commercial Arithmetic Formula Reference',
      headers: ['Quantity', 'Formula', 'Base / Denominator'],
      rows: [
        ['% Profit', '(SP − CP) ÷ CP × 100%', 'Cost Price (CP)'],
        ['% Loss', '(CP − SP) ÷ CP × 100%', 'Cost Price (CP)'],
        ['Discount', 'Rate% × Marked Price', 'Marked Price'],
        ['Commission', 'Rate% × Total Sales', 'Total Sales'],
      ],
    },
    diagram: {
      title: 'From Cost Price to Final Sale',
      ascii:
        '   [ CP (buy) ] --(+ Profit%)--> [ SP ] <--(- Discount%)-- [ Marked Price ]\n' +
        '                                   |\n' +
        '                              (× Comm%)\n' +
        '                                   v\n' +
        '                           [ Agent Commission ]',
      description: 'Flow linking cost price, selling price, marked price discounts, and agent commission.',
    },
    workedExamples: [
      {
        problem: 'A trader buys a carton of milk for ₦24,000, pays ₦1,000 transport, and sells it for ₦30,000. Find her percentage profit.',
        steps: [
          'Total CP = 24,000 + 1,000 = ₦25,000.',
          'Profit = SP − CP = 30,000 − 25,000 = ₦5,000.',
          '% Profit = (5,000 ÷ 25,000) × 100% = 20%.',
        ],
        answer: '20% profit.',
      },
      {
        problem: 'A laptop marked ₦400,000 is sold with a 12% discount. Find the selling price and an agent’s 5% commission on the actual sale.',
        steps: [
          'Discount = 0.12 × 400,000 = ₦48,000.',
          'Selling Price = 400,000 − 48,000 = ₦352,000.',
          'Commission = 0.05 × 352,000 = ₦17,600.',
        ],
        answer: 'Selling Price = ₦352,000; Commission = ₦17,600.',
      },
    ],
    keyPoints: [
      '**% Profit/Loss** uses **Cost Price (CP)** in the denominator.',
      'Include transport/repairs inside **total CP**.',
      '**Discount** comes off **Marked Price**; **Commission** comes off **Total Sales**.',
      'To find original CP from SP after p% profit: **CP = SP ÷ (1 + p/100)**.',
    ],
    topicSummary: 'Commercial arithmetic connects cost price, selling price, marked price discounts, and agent commissions using clear percentage rules anchored to the right base amount.',
    practiceQuestions: [
      {question: 'A phone bought for ₦80,000 is sold for ₦92,000. Calculate the percentage profit.', answer: '(12,000 ÷ 80,000) × 100% = 15%.'},
      {question: 'Find the selling price of a fan bought for ₦25,000 and sold at a 12% loss.', answer: '0.88 × 25,000 = ₦22,000.'},
      {question: 'A shoe marked ₦18,000 carries a 20% discount. How much does the buyer pay?', answer: '0.80 × 18,000 = ₦14,400.'},
      {question: 'An agent receives 4% commission for selling a car worth ₦3,500,000. Find his commission.', answer: '0.04 × 3,500,000 = ₦140,000.'},
      {question: 'A bag sold for ₦13,800 made a 15% profit. Find its cost price.', answer: 'CP = 13,800 ÷ 1.15 = ₦12,000.'},
      {question: 'A trader buys 10 bags of rice at ₦50,000 each and sells all for ₦575,000. Find % profit.', answer: 'CP = ₦500,000; Profit = ₦75,000; % Profit = (75,000/500,000)×100% = 15%.'},
    ],
  },
  {
    id: 'jss2-mathematics-t1-s7',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'mathematics',
    order: 8,
    title: 'Simple Interest Calculations',
    summary: 'Using I = PRT/100 to calculate simple interest, total amount (A = P + I), and solving backwards for Principal, Rate, or Time (including months).',
    readMinutes: 12,
    notes: [
      '**Simple Interest**: **I = (P × R × T) ÷ 100**.',
      '**Amount (A)** = **Principal (P) + Interest (I)**.',
      '**T** must ALWAYS be in **YEARS**! (Divide months by **12**; divide days by **365**).',
    ],
    introduction:
      'Deposit ₦50,000 in a savings account at **8% per annum** for **3 years**, and the bank rewards your patience with extra money called **interest**! The exact same formula helps borrowers see the true cost of loans.',
    definitions: [
      {term: 'Principal (P)', meaning: 'Original sum of money **saved, invested, or borrowed**.'},
      {term: 'Rate (R)', meaning: 'Percentage charged or earned **per annum (p.a. = per year)**.'},
      {term: 'Time (T)', meaning: 'Duration of investment/loan expressed in **years**.'},
      {term: 'Amount (A)', meaning: 'Total money repaid or withdrawn at the end: **A = P + I**.'},
    ],
    formulas: [
      {label: 'Simple Interest', expression: 'I = (P × R × T) / 100', notes: 'Convert **months → T = months/12** before substituting!'},
      {label: 'Rearranged Formulas', expression: 'P = 100I/(RT)   |   R = 100I/(PT)   |   T = 100I/(PR)', notes: 'Multiply interest by **100** first, then divide by the other two!'},
    ],
    sections: [
      {
        heading: 'Handling Time Given in Months',
        paragraphs: [
          'For **6 months**, use **T = 6/12 = 0.5 years**. For **9 months**, use **T = 9/12 = 0.75 (3/4) years**. For **1 year 4 months**, use **T = 1⅓ = 4/3 years**.',
        ],
      },
      {
        heading: 'Finding Interest When Only Amount & Principal Are Known',
        paragraphs: [
          'If ₦20,000 grows to **₦24,800**, subtract first to find **I = 24,800 − 20,000 = ₦4,800** before plugging into the rate or time formula.',
        ],
      },
    ],
    typesList: [
      {name: 'Finding Interest (I)', description: 'Direct substitution into PRT/100.', example: '₦10,000 at 5% for 2 yrs = ₦1,000.'},
      {name: 'Finding P, R, or T', description: 'Rearrange 100I divided by the remaining two.', example: 'Rate = 100I ÷ (P × T).'},
      {name: 'Total Amount (A)', description: 'Add Principal + Interest.', example: 'A = P + I.'},
    ],
    characteristics: [
      'Simple interest earns the **exact same naira amount** every year.',
      'Rate **p.a.** means **per year**.',
      'Always state units (**₦, %, years**).',
    ],
    advantages: [
      'Fast, transparent tool for short-term loans, cooperative savings, and fixed deposits.',
    ],
    disadvantages: [
      'Plugging months directly into T multiplies the answer by 12 — huge error!',
    ],
    table: {
      title: 'Quick Time Conversions to Years',
      headers: ['Given Time', 'Fraction of a Year (T)'],
      rows: [
        ['3 months', '3/12 = 1/4 yr (0.25)'],
        ['6 months', '6/12 = 1/2 yr (0.5)'],
        ['9 months', '9/12 = 3/4 yr (0.75)'],
        ['18 months', '18/12 = 3/2 yr (1.5)'],
      ],
    },
    diagram: {
      title: 'Simple Interest Growth Over 3 Years (P = ₦10,000, R = 10%)',
      ascii:
        '   Start:   ₦10,000  [P]\n' +
        '   Year 1:  ₦10,000 + ₦1,000 = ₦11,000\n' +
        '   Year 2:  ₦10,000 + ₦2,000 = ₦12,000\n' +
        '   Year 3:  ₦10,000 + ₦3,000 = ₦13,000  [A = P + I]',
      description: 'Year-by-year bar showing constant ₦1,000 simple interest added annually onto fixed principal.',
    },
    workedExamples: [
      {
        problem: 'Calculate the simple interest and total amount on ₦60,000 saved at 5% p.a. for 4 years.',
        steps: [
          'I = (P × R × T) ÷ 100 = (60,000 × 5 × 4) ÷ 100.',
          'I = 1,200,000 ÷ 100 = ₦12,000.',
          'A = P + I = 60,000 + 12,000 = ₦72,000.',
        ],
        answer: 'Interest = ₦12,000; Total Amount = ₦72,000.',
      },
      {
        problem: 'At what rate per annum will ₦40,000 earn ₦3,600 simple interest in 9 months?',
        steps: [
          'Convert time: T = 9/12 = 3/4 year.',
          'R = (100 × I) ÷ (P × T) = (100 × 3,600) ÷ (40,000 × 0.75).',
          'R = 360,000 ÷ 30,000 = 12%.',
        ],
        answer: 'Rate = 12% p.a.',
      },
    ],
    keyPoints: [
      '**I = PRT ÷ 100**; **A = P + I**.',
      'Convert **months to years (÷ 12)** first.',
      'Reverse formulas always multiply **I by 100** on top.',
      'Always read whether the question asks for **Interest (I)** or **Total Amount (A)**!',
    ],
    topicSummary: 'Simple interest calculates earnings or loan charges directly on fixed principal via I = PRT/100 (with T in years), and rearranges cleanly to find principal, rate, time, or total amount.',
    practiceQuestions: [
      {question: 'Find the simple interest on ₦25,000 at 8% p.a. for 3 years.', answer: '(25,000 × 8 × 3) ÷ 100 = ₦6,000.'},
      {question: 'Find the total amount payable if ₦15,000 is borrowed at 10% p.a. for 2 years.', answer: 'I = ₦3,000; A = 15,000 + 3,000 = ₦18,000.'},
      {question: 'Calculate the simple interest on ₦48,000 at 5% p.a. for 6 months.', answer: 'T = 0.5 yr; I = (48,000 × 5 × 0.5) ÷ 100 = ₦1,200.'},
      {question: 'How long will it take ₦20,000 to earn ₦4,800 interest at 6% p.a.?', answer: 'T = (100 × 4,800) ÷ (20,000 × 6) = 4 years.'},
      {question: 'Find the principal that yields ₦9,000 interest in 3 years at 10% p.a.', answer: 'P = (100 × 9,000) ÷ (10 × 3) = ₦30,000.'},
      {question: '₦50,000 grows to ₦57,500 in 2 years. Find the interest rate per annum.', answer: 'I = ₦7,500; R = (100 × 7,500) ÷ (50,000 × 2) = 7.5% p.a.'},
    ],
  },
];
