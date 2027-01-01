import type {LessonTopic} from '../../types';

export const MATH_JSS1_T1_TOPICS: LessonTopic[] = [
  {
    id: 'jss1-mathematics-t1-s1',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'mathematics',
    order: 2,
    title: 'Whole Numbers: Counting & Place Value',
    summary: 'Reading, writing, expanding, comparing, and ordering large whole numbers up to billions using the place-value chart.',
    readMinutes: 12,
    notes: [
      'Each place moving **left** is **10 times bigger** than the place immediately to its right.',
      'Separate large digits in **groups of three from the right** using commas (e.g., `4,502,819`).',
    ],
    introduction:
      'Every budget, school population, distance, and bank balance in Nigeria begins with **whole numbers** (`0, 1, 2, 3, ...`). Mastering **place value** lets you read millions and billions smoothly without misplacing a single zero!',
    definitions: [
      {term: 'Whole Numbers', meaning: 'All counting numbers including **zero**: `{0, 1, 2, 3, 4, ...}`.'},
      {term: 'Digit', meaning: 'One of the ten basic symbols **`0, 1, 2, 3, 4, 5, 6, 7, 8, 9`** used to build every number.'},
      {term: 'Place Value', meaning: 'The actual worth of a digit determined by its **position** inside a number (e.g., `7` in `742` is worth **700**).'},
      {term: 'Expanded Form', meaning: 'Writing a number as the **sum of each digit’s place value** (e.g., `3,405 = 3,000 + 400 + 5`).'},
    ],
    formulas: [
      {label: 'Decimal Base-10 Expansion', expression: 'abcd = 1000a + 100b + 10c + d', notes: 'Zero holds empty place columns—never drop a middle zero!'},
      {label: 'Inequality Comparison Symbols', expression: '< (less than)   |   > (greater than)   |   = (equal to)', notes: 'Always compare numbers with the **same digit count** from **left to right**.'},
    ],
    sections: [
      {
        heading: 'Grouping Periods: Units, Thousands, Millions, Billions',
        paragraphs: [
          'Count three digits from the right for **Units** (H, T, U), next three for **Thousands** (HTh, TTh, Th), next three for **Millions** (HM, TM, M), then **Billions**. Example: `24,065,308` reads *"Twenty-four million, sixty-five thousand, three hundred and eight."*',
        ],
      },
      {
        heading: 'Ordering Numbers Safely',
        paragraphs: [
          'First count total digits—more digits ALWAYS means larger (ignoring leading zeros). If two numbers share the same number of digits, compare the **leftmost differing digit**.',
        ],
      },
    ],
    typesList: [
      {name: 'Natural Numbers', description: 'Counting numbers starting at 1 (`1, 2, 3, ...`).', example: 'Number of desks in class.'},
      {name: 'Whole Numbers', description: 'Natural numbers plus zero (`0, 1, 2, ...`).', example: 'Zero goals scored.'},
      {name: 'Ascending / Descending Order', description: 'Smallest→largest vs largest→smallest.', example: '12, 45, 90 (ascending).'},
    ],
    characteristics: [
      'The digit `0` acts as a crucial **placeholder** so `504` is never mistaken for `54`.',
      'Every place value is a power of ten (`10⁰, 10¹, 10², 10³...`).',
      'There is no largest whole number—you can always add 1.',
    ],
    advantages: [
      'Base-10 place value makes addition, subtraction, and reading huge statistics fast and consistent.',
    ],
    disadvantages: [
      'Forgetting placeholder zeros when writing numbers from words causes massive 10× mistakes.',
    ],
    table: {
      title: 'Place-Value Chart for 5,408,219',
      headers: ['M', 'HTh', 'TTh', 'Th', 'H', 'T', 'U'],
      rows: [
        ['5', '4', '0', '8', '2', '1', '9'],
        ['5,000,000', '400,000', '0', '8,000', '200', '10', '9'],
      ],
    },
    diagram: {
      title: 'Grouping Digits by Three From the Right',
      ascii: '  [Billions] , [Millions] , [Thousands] , [Units]\n       3     ,     405    ,     012     ,   890',
      description: 'Read each 3-digit block normally, then attach its period name.',
    },
    workedExamples: [
      {
        problem: 'Find the **difference** between the place values of the two `6`s in `46,362`.',
        steps: [
          'First `6` sits in the **Thousands** column → value = **`6,000`**.',
          'Second `6` sits in the **Tens** column → value = **`60`**.',
          'Difference = `6,000 − 60 = 5,940`.',
        ],
        answer: '5,940.',
      },
    ],
    keyPoints: [
      'Separate digits in groups of 3 from the right.',
      'Zero preserves empty place-value columns.',
      'Moving one place left multiplies value by 10.',
      'Compare whole numbers left-to-right starting at highest place.',
    ],
    topicSummary: 'Place value organises the ten digits into clean groups of three to represent, expand, and compare numbers of any size.',
    practiceQuestions: [
      {question: 'Write in figures: "Eight million, fifty thousand, and nineteen."', answer: '8,050,019.'},
      {question: 'State the place value of 7 in 374,920.', answer: '70,000 (seven ten-thousands).'},
      {question: 'Write 50,308 in expanded form.', answer: '50,000 + 300 + 8.'},
      {question: 'Arrange in ascending order: 4,090; 4,900; 4,009; 4,099.', answer: '4,009; 4,090; 4,099; 4,900.'},
      {question: 'Write 12,005,400 in words.', answer: 'Twelve million, five thousand, four hundred.'},
      {question: 'What is the sum of the values of the digits 3 and 5 in 3,451?', answer: '3,000 + 50 = 3,050.'},
    ],
  },
  {
    id: 'jss1-mathematics-t1-s2',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'mathematics',
    order: 3,
    title: 'HCF and LCM of Whole Numbers',
    summary: 'Finding prime factors, index form, Highest Common Factor (HCF), and Lowest Common Multiple (LCM) with real-life word problems.',
    readMinutes: 13,
    notes: [
      '**HCF** picks the **lowest power** of **COMMON** prime factors only!',
      '**LCM** picks the **highest power** of **ALL** prime factors present!',
    ],
    introduction:
      'Want to pack mangoes and oranges into identical gift baskets with zero leftovers, or know when two traffic lights blinking every 6 s and 8 s flash **together again**? **HCF and LCM** solve both problems effortlessly using **prime factorisation**!',
    definitions: [
      {term: 'Factor', meaning: 'A whole number dividing another **exactly** with zero remainder (e.g., factors of 6 are `1, 2, 3, 6`).'},
      {term: 'Multiple', meaning: 'Product obtained by multiplying a number by `1, 2, 3, ...` (e.g., multiples of 6 are `6, 12, 18, 24...`).'},
      {term: 'Prime Number', meaning: 'Whole number greater than 1 with **exactly two factors**: `1` and itself (`2, 3, 5, 7, 11, 13...`). Note: **`1` is NOT prime; `2` is the only even prime!**'},
      {term: 'HCF', meaning: '**Highest Common Factor**: largest integer dividing every given number evenly.'},
      {term: 'LCM', meaning: '**Lowest Common Multiple**: smallest positive integer that is a multiple of every given number.'},
    ],
    formulas: [
      {label: 'Fundamental Product Identity (2 Numbers)', expression: 'HCF(a, b) × LCM(a, b) = a × b', notes: 'Great fast check for two integers only!'},
      {label: 'Prime-Power Shortcut', expression: 'HCF = Common primes^(min power)   |   LCM = All primes^(max power)', notes: 'Always break numbers down to prime factors first.'},
    ],
    sections: [
      {
        heading: 'Spotting HCF vs LCM in Word Problems',
        paragraphs: [
          'Ask: **splitting / cutting / sharing evenly into biggest equal groups?** → **HCF**! Ask: **bells ringing together / buses meeting / repeating cycles?** → **LCM**!',
        ],
      },
      {
        heading: 'Index Form Check',
        paragraphs: [
          'Write `72 = 2 × 2 × 2 × 3 × 3 = 2³ × 3²`. Index form keeps factor tables tidy when numbers grow large.',
        ],
      },
    ],
    typesList: [
      {name: 'Listing Method', description: 'List factors or multiples directly for small numbers.', example: 'HCF(8,12) = 4.'},
      {name: 'Factor Tree / Division Method', description: 'Repeatedly divide by smallest prime `2, 3, 5, 7...`.', example: 'Best for large numbers.'},
    ],
    characteristics: [
      'The HCF of two numbers is **never bigger** than the smaller number.',
      'The LCM of two numbers is **never smaller** than the bigger number.',
      'If two numbers share no prime factors (coprime, e.g., 8 & 9), `HCF = 1` and `LCM = 8 × 9 = 72`.',
    ],
    advantages: [
      'LCM simplifies adding/subtracting fractions with different denominators immediately!',
    ],
    disadvantages: [
      'Confusing `1` as a prime number or stopping division at composite numbers (`4`, `9`) ruins factorisations.',
    ],
    table: {
      title: 'HCF vs LCM Comparison (12 and 18)',
      headers: ['Method', '12 = 2² × 3¹', '18 = 2¹ × 3²', 'Result'],
      rows: [
        ['HCF', 'Take min powers of common primes', '2¹ × 3¹', '6'],
        ['LCM', 'Take max powers of all primes', '2² × 3²', '36'],
        ['Check', 'HCF × LCM = 6 × 36 = 216', '12 × 18 = 216', 'Verified!'],
      ],
    },
    diagram: {
      title: 'Repeated Prime Division Ladder for 24 and 36',
      ascii: '  2 | 24,  36\n  2 | 12,  18\n  3 |  6,   9  <-- stops for HCF (2x2x3 = 12)!\n  2 |  2,   3\n  3 |  1,   3\n    |  1,   1  <-- multiply ALL side primes for LCM (72)!',
      description: 'Stop multiplying when no prime divides all rows for HCF; finish to (1,1) for LCM.',
    },
    workedExamples: [
      {
        problem: 'Two school bells ring every 15 minutes and 20 minutes respectively. If they ring together at 8:00 AM, when will they ring together next?',
        steps: [
          'Repeating cycle → find **LCM(15, 20)**.',
          '`15 = 3 × 5`; `20 = 2² × 5`.',
          '`LCM = 2² × 3 × 5 = 60 minutes = 1 hour`.',
          '`8:00 AM + 1 hour = 9:00 AM`.',
        ],
        answer: '9:00 AM.',
      },
    ],
    keyPoints: [
      '1 is NOT prime; 2 is the only even prime number.',
      'HCF = smallest powers of common primes; LCM = largest powers of all primes.',
      'Sharing into largest equal pieces → HCF; events meeting again → LCM.',
      'Check 2-number answers using `HCF × LCM = a × b`.',
    ],
    topicSummary: 'Prime factorisation powers fast, accurate HCF and LCM calculations for both fractions and everyday scheduling.',
    practiceQuestions: [
      {question: 'Express 60 as a product of its prime factors in index form.', answer: '60 = 2² × 3 × 5.'},
      {question: 'Find the HCF of 18, 24, and 36.', answer: '18=2×3², 24=2³×3, 36=2²×3² → HCF = 2×3 = 6.'},
      {question: 'Find the LCM of 8, 12, and 15.', answer: '8=2³, 12=2²×3, 15=3×5 → LCM = 2³×3×5 = 120.'},
      {question: 'Two wooden planks measure 48 cm and 72 cm. What is the greatest equal length both can be cut into without waste?', answer: 'HCF(48, 72) = 24 cm.'},
      {question: 'If the HCF of two numbers is 5 and their LCM is 60, and one number is 15, find the other number.', answer: 'Other = (5 × 60) / 15 = 20.'},
      {question: 'Explain why 1 is NOT classified as a prime number.', answer: 'A prime number must have exactly two distinct positive factors; 1 has only one factor (itself).'},
    ],
  },
  {
    id: 'jss1-mathematics-t1-s3',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'mathematics',
    order: 4,
    title: 'Binary Numbers (Base 2)',
    summary: 'Understanding place values in Base 2, converting between Base 10 and Base 2, and performing binary addition, subtraction, and multiplication.',
    readMinutes: 13,
    notes: [
      'Base 2 uses **ONLY two digits: `0` and `1`** (the language of computers & smartphones!).',
      'Read binary remainders **from BOTTOM to TOP** when converting from Base 10!',
    ],
    introduction:
      'Inside every smartphone, ATM, and laptop sit billions of microscopic electrical switches that are either **OFF (`0`)** or **ON (`1`)**. Learning **binary numbers (Base 2)** lets you speak the exact native arithmetic of modern computing!',
    definitions: [
      {term: 'Binary System (Base 2)', meaning: 'Number system using powers of **2** (`1, 2, 4, 8, 16, 32...`) with digits **`0` and `1`** only.'},
      {term: 'Bit', meaning: 'Short for **binary digit** — a single `0` or `1`.'},
      {term: 'Subscript Base Label', meaning: 'Tiny number marking the base (e.g., `1011₂` means Base 2, NOT one thousand and eleven!).'},
    ],
    formulas: [
      {label: 'Binary → Denary (Base 10)', expression: 'b₃b₂b₁b₀₂ = b₃×8 + b₂×4 + b₁×2 + b₀×1', notes: 'Powers of 2 double going left: `1, 2, 4, 8, 16, 32, 64`.'},
      {label: 'Binary Addition Rules', expression: '0+0=0  |  0+1=1  |  1+0=1  |  1+1=10₂ (write 0, carry 1)  |  1+1+1=11₂ (write 1, carry 1)', notes: 'Never write `2` in a binary answer!'},
    ],
    sections: [
      {
        heading: 'Denary (Base 10) → Binary (Base 2)',
        paragraphs: [
          'Repeatedly **divide by 2** and record every remainder (`0` or `1`) until the quotient hits `0`. Read the remainder column **UPWARD (bottom → top)**!',
        ],
      },
      {
        heading: 'Always Verify With a Reverse Check!',
        paragraphs: [
          'After converting `25₁₀ → 11001₂`, quickly add the ON powers of 2: `16 + 8 + 1 = 25`. Instant 100% certainty!',
        ],
      },
    ],
    typesList: [
      {name: 'Denary (Base 10)', description: 'Everyday decimal counting (`0–9`).', example: '19₁₀.'},
      {name: 'Binary (Base 2)', description: 'Digital logic/circuit counting (`0, 1`).', example: '10011₂.'},
    ],
    characteristics: [
      'Every **odd** denary number ends with **`1`** in binary; every **even** number ends with **`0`**.',
      'Doubling a binary number simply appends one `0` on the right (`101₂ = 5` → `1010₂ = 10`).',
      'Always write subscript `₂` or `₁₀` clearly.',
    ],
    advantages: [
      'Simple ON/OFF voltage states resist electrical noise brilliantly inside computer chips.',
    ],
    disadvantages: [
      'Large quantities require long strings of `0`s and `1`s for humans to read easily.',
    ],
    table: {
      title: 'Binary Powers of 2 Table',
      headers: ['Position', '2⁵', '2⁴', '2³', '2²', '2¹', '2⁰'],
      rows: [
        ['Value', '32', '16', '8', '4', '2', '1'],
        ['Example 11010₂', '0', '1', '1', '0', '1', '0 (= 26₁₀)'],
      ],
    },
    diagram: {
      title: 'Converting 13₁₀ to Binary by Dividing by 2',
      ascii: '  2 | 13  R 1  ^\n  2 |  6  R 0  |  Read UP!\n  2 |  3  R 1  |\n  2 |  1  R 1  |\n    |  0        => 1101_2',
      description: 'Remainders read bottom-to-top give 1101₂ (8 + 4 + 0 + 1 = 13).',
    },
    workedExamples: [
      {
        problem: 'Add `1011₂ + 111₂` and verify your answer in Base 10.',
        steps: [
          'Align right: `1011 + 0111`.',
          'Ones: `1+1 = 10` (write **0**, carry 1). Twos: `1+1+1 = 11` (write **1**, carry 1).',
          'Fours: `0+1+1 = 10` (write **0**, carry 1). Eights: `1+0+1 = 10` (write **10**).',
          'Result: **`10010₂`**. Check: `11 + 7 = 18` and `16 + 2 = 18` ✓!',
        ],
        answer: '10010₂.',
      },
    ],
    keyPoints: [
      'Binary digits are strictly `0` and `1`.',
      'Divide by 2 repeatedly and read remainders bottom-to-top.',
      '`1 + 1 = 10₂` (write 0, carry 1); `1 + 1 + 1 = 11₂` (write 1, carry 1).',
      'Double-check binary arithmetic quickly by converting to Base 10.',
    ],
    topicSummary: 'Base-2 arithmetic turns every integer into ON/OFF bits driving digital circuits, phones, and computers.',
    practiceQuestions: [
      {question: 'Convert 19₁₀ to binary (Base 2).', answer: '19 = 16 + 2 + 1 → 10011₂.'},
      {question: 'Convert 11010₂ to Base 10.', answer: '16 + 8 + 0 + 2 + 0 = 26₁₀.'},
      {question: 'Calculate 1101₂ + 101₂.', answer: '10010₂ (check: 13 + 5 = 18).'},
      {question: 'Calculate 1011₂ − 100₂.', answer: '111₂ (check: 11 − 4 = 7).'},
      {question: 'Multiply 101₂ × 11₂.', answer: '1111₂ (check: 5 × 3 = 15).'},
      {question: 'Without converting fully, state whether 1011001₂ is odd or even and explain why.', answer: 'Odd, because it ends in 1 (adds 2⁰ = 1 to an even sum of higher powers).'},
    ],
  },
  {
    id: 'jss1-mathematics-t1-s4',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'mathematics',
    order: 5,
    title: 'Fractions: Types & Equivalence',
    summary: 'Classifying proper, improper, and mixed fractions, creating equivalent fractions, simplifying to lowest terms, and comparing sizes.',
    readMinutes: 12,
    notes: [
      'Multiply or divide **both numerator AND denominator** by the **exact same non-zero number** to keep a fraction equal!',
      'Always present final exam answers in **lowest (simplest) terms**.',
    ],
    introduction:
      'Whenever you share a loaf of bread equally among four friends or read half past three on a clock, you use **fractions**. Understanding **equivalent fractions** and **simplification** makes all future algebra effortless.',
    definitions: [
      {term: 'Numerator & Denominator', meaning: 'Top number (**numerator**) counts parts taken; bottom number (**denominator**) counts total equal parts.'},
      {term: 'Proper Fraction', meaning: 'Numerator < Denominator (value `< 1`, e.g., `3/5`).'},
      {term: 'Improper Fraction', meaning: 'Numerator ≥ Denominator (value `≥ 1`, e.g., `9/4`).'},
      {term: 'Mixed Number', meaning: 'Whole number combined with a proper fraction (e.g., `2¼`).'},
      {term: 'Equivalent Fractions', meaning: 'Fractions with different digits representing the **exact same value** (e.g., `1/2 = 2/4 = 5/10`).'},
    ],
    formulas: [
      {label: 'Mixed → Improper Conversion', expression: 'a (b/c) = (a × c + b) / c', notes: 'Multiply whole × denominator, add numerator, keep same denominator!'},
      {label: 'Simplifying to Lowest Terms', expression: 'Divide top & bottom by HCF(numerator, denominator)', notes: 'Done when numerator & denominator share only factor `1`.'},
    ],
    sections: [
      {
        heading: 'Comparing Two Fractions Quickly',
        paragraphs: [
          'Method 1: Convert both to a **common denominator (LCM)** and compare numerators. Method 2: **Cross-multiply** (`a/b` vs `c/d`: compare `a×d` against `b×c`!).',
        ],
      },
      {
        heading: 'Improper → Mixed Conversion',
        paragraphs: [
          'Divide numerator by denominator: quotient = whole number, remainder = new numerator! Example: `17 ÷ 5 = 3 remainder 2` → **`3⅖`**.',
        ],
      },
    ],
    typesList: [
      {name: 'Proper Fraction', description: 'Smaller top than bottom.', example: '3/7.'},
      {name: 'Improper Fraction', description: 'Top equal or larger than bottom.', example: '11/4.'},
      {name: 'Mixed Number', description: 'Whole part + proper fraction.', example: '2¾.'},
    ],
    characteristics: [
      'A fraction with **denominator 0** is undefined (cannot divide by zero!).',
      'Equal fractions cross-multiply identically (`2/3 = 6/9` → `2×9 = 3×6 = 18`).',
      'Bigger denominator with same numerator means **smaller slice** (`1/8 < 1/4`).',
    ],
    advantages: [
      'Fractions preserve **exact precision** (e.g., `1/3` vs rounded decimal `0.33`).',
    ],
    disadvantages: [
      'Adding/subtracting fractions requires finding common denominators first.',
    ],
    table: {
      title: 'Fraction Type Quick Guide',
      headers: ['Example', 'Type', 'Value vs 1'],
      rows: [
        ['4/9', 'Proper fraction', 'Less than 1'],
        ['9/4', 'Improper fraction', 'Greater than 1 (= 2¼)'],
        ['2¼', 'Mixed number', 'Greater than 1'],
        ['5/5', 'Improper (= whole)', 'Equal to 1'],
      ],
    },
    diagram: {
      title: 'Visual Equivalence: 1/2 = 2/4 = 4/8',
      ascii: '  [==== |    ]   1/2\n  [== == |  ]    2/4\n  [==== |    ]   4/8   (Identical shaded length!)',
      description: 'Cutting each piece finer multiplies both top and bottom equally without changing total shaded area.',
    },
    workedExamples: [
      {
        problem: 'Arrange `2/3`, `5/8`, and `7/12` in ascending order.',
        steps: [
          'LCM of `3, 8, 12` = **`24`**.',
          'Convert: `2/3 = 16/24`; `5/8 = 15/24`; `7/12 = 14/24`.',
          'Order numerators: `14 < 15 < 16` → **`7/12, 5/8, 2/3`**.',
        ],
        answer: '7/12, 5/8, 2/3.',
      },
    ],
    keyPoints: [
      'Multiply/divide numerator and denominator equally to keep value unchanged.',
      'Convert mixed ↔ improper cleanly using `(whole × denom) + num`.',
      'Use LCM common denominators to compare fractions accurately.',
      'Always simplify final answers to lowest terms.',
    ],
    topicSummary: 'Fraction types, equivalence, and simplification describe exact equal parts of wholes reliably.',
    practiceQuestions: [
      {question: 'Simplify 36/48 to its lowest terms.', answer: 'HCF(36,48) = 12 → 3/4.'},
      {question: 'Convert 4⅗ to an improper fraction.', answer: '(4×5 + 3)/5 = 23/5.'},
      {question: 'Convert 29/6 to a mixed number.', answer: '29 ÷ 6 = 4 remainder 5 → 4⅚.'},
      {question: 'Find the missing value: 3/5 = ?/35.', answer: '5×7 = 35 → 3×7 = 21 → 21/35.'},
      {question: 'Which fraction is larger: 5/6 or 7/9?', answer: 'Common denom 18: 5/6 = 15/18, 7/9 = 14/18 → 5/6 is larger.'},
      {question: 'Write two fractions equivalent to 2/7.', answer: '4/14 and 6/21 (or any equal multiple).'},
    ],
  },
  {
    id: 'jss1-mathematics-t1-s5',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'mathematics',
    order: 6,
    title: 'Operations on Fractions',
    summary: 'Adding, subtracting, multiplying, dividing fractions and mixed numbers accurately using LCM, cancelling, and BODMAS order.',
    readMinutes: 13,
    notes: [
      '**Add/Subtract**: need **common denominator (LCM)**! **Multiply**: top×top, bottom×bottom! **Divide**: **Keep – Change – Flip (KCF)**!',
      'Always convert **mixed numbers → improper fractions FIRST** before multiplying or dividing!',
    ],
    introduction:
      'Knowing how to **combine fractions** unlocks cooking measurements, carpentry cuts, probability, and secondary algebra. Memorising the clean rules for `+`, `−`, `×`, and `÷` prevents the #1 mistake of adding denominators straight across!',
    definitions: [
      {term: 'Reciprocal (Multiplicative Inverse)', meaning: 'Flipping numerator and denominator (e.g., reciprocal of `3/5` is `5/3`; product = `1`).'},
      {term: 'Cross-Cancellation', meaning: 'Dividing any top factor and any bottom factor by a common divisor **before** multiplying.'},
      {term: 'BODMAS', meaning: 'Order of operations: **B**rackets, **O**f/Orders, **D**ivision, **M**ultiplication, **A**ddition, **S**ubtraction.'},
    ],
    formulas: [
      {label: 'Four Fraction Rules', expression: 'a/b ± c/d = (ad ± bc)/bd  |  a/b × c/d = ac/bd  |  a/b ÷ c/d = a/b × d/c', notes: 'Word **"of"** inside fraction problems means **multiply (`×`)**!'},
      {label: 'Whole Number Reciprocal', expression: 'Reciprocal of k = 1/k   (since k = k/1)', notes: 'Zero has **no reciprocal**.'},
    ],
    sections: [
      {
        heading: 'Why KCF (Keep–Change–Flip) Works',
        paragraphs: [
          'Dividing by `½` asks *"how many halves fit inside?"* Inside 3 whole pizzas sit `3 × 2 = 6` halves! Flipping the divisor turns tricky division into simple multiplication.',
        ],
      },
      {
        heading: 'Avoiding the Classic Addition Trap',
        paragraphs: [
          'NEVER write `1/2 + 1/2 = 2/4`! Half + half equals **1 whole**, not ½ again! Always find the **LCM denominator**, add numerators ONLY, then reduce.',
        ],
      },
    ],
    typesList: [
      {name: 'Like Denominators', description: 'Add/subtract numerators directly; keep denominator.', example: '3/7 + 2/7 = 5/7.'},
      {name: 'Unlike Denominators', description: 'Convert using LCM first.', example: '1/2 + 1/3 = 3/6 + 2/6 = 5/6.'},
      {name: 'Mixed Operations (BODMAS)', description: 'Brackets → Of → Div/Mul → Add/Sub.', example: '1/2 + 1/4 of 2/3.'},
    ],
    characteristics: [
      'Cancelling common factors before multiplying keeps numbers tiny and error-free.',
      'Convert improper answers back to simplified mixed numbers neatly.',
      'Remember **"of"** binds tightly (treated as multiplication inside BODMAS).',
    ],
    advantages: [
      'Exact fraction arithmetic avoids rounding drift inside multi-step problems.',
    ],
    disadvantages: [
      'Forgetting to convert mixed numbers before multiplying gives completely wrong answers.',
    ],
    table: {
      title: 'Fraction Operation Quick Rules',
      headers: ['Operation', 'Common Denom Needed?', 'Action'],
      rows: [
        ['Add (+)', 'YES (LCM)', 'Convert → add tops → keep bottom'],
        ['Subtract (−)', 'YES (LCM)', 'Convert → subtract tops → keep bottom'],
        ['Multiply (×)', 'NO', 'Cancel factors → top×top, bottom×bottom'],
        ['Divide (÷)', 'NO', 'Keep–Change–Flip → multiply!'],
      ],
    },
    diagram: {
      title: 'Keep–Change–Flip Division Flow',
      ascii: '   ( 2 / 3 )  ÷  ( 4 / 5 )   ==[KCF]==>   ( 2 / 3 )  ×  ( 5 / 4 )  =  10/12  =  5/6',
      description: 'Only flip the second fraction (divisor) — never flip the first!',
    },
    workedExamples: [
      {
        problem: 'Evaluate `2⅓ ÷ 1¾`.',
        steps: [
          'Convert to improper: `2⅓ = 7/3`, `1¾ = 7/4`.',
          'Apply KCF: `(7/3) × (4/7)`.',
          'Cancel the `7`s cleanly: `(1/3) × (4/1) = 4/3 = 1⅓`.',
        ],
        answer: '1⅓ (or 4/3).',
      },
    ],
    keyPoints: [
      'Never add or subtract denominators directly.',
      'Flip ONLY the divisor fraction when dividing.',
      'Convert mixed numbers to improper fractions first for `×` and `÷`.',
      'Cross-cancel early and follow BODMAS strictly.',
    ],
    topicSummary: 'Common denominators, early cancelling, and Keep–Change–Flip master every fraction operation cleanly.',
    practiceQuestions: [
      {question: 'Simplify 3/4 + 2/5.', answer: 'LCM=20: 15/20 + 8/20 = 23/20 = 1 3/20.'},
      {question: 'Simplify 3½ − 1¾.', answer: '7/2 − 7/4 = 14/4 − 7/4 = 7/4 = 1¾.'},
      {question: 'Calculate 4/9 × 3/8.', answer: 'Cancel 4&8, 3&9 → 1/3 × 1/2 = 1/6.'},
      {question: 'Evaluate 5/6 ÷ 10/9.', answer: '5/6 × 9/10 = 45/60 = 3/4.'},
      {question: 'Find 2/5 of 350 Naira.', answer: '(2/5) × 350 = ₦140.'},
      {question: 'Simplify using BODMAS: 1/2 + 1/3 × 3/4.', answer: 'Multiply first: 1/3×3/4 = 1/4. Add: 1/2 + 1/4 = 3/4.'},
    ],
  },
  {
    id: 'jss1-mathematics-t1-s6',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'mathematics',
    order: 7,
    title: 'Decimals & Rounding Off',
    summary: 'Understanding decimal place values, converting fractions ↔ decimals, decimal arithmetic (+, −, ×, ÷), and rounding to d.p. or sig. figs.',
    readMinutes: 12,
    notes: [
      'When **adding/subtracting decimals**, **line up the decimal points vertically**!',
      'When **dividing by a decimal**, multiply both numbers by `10, 100...` until the **divisor is a whole number**!',
    ],
    introduction:
      'Price tags (`₦450.75`), race times (`9.58 s`), and body temperatures (`36.8 °C`) all use **decimal numbers**. Decimals extend base-10 place value smoothly to the **right** of the point—into tenths, hundredths, and thousandths!',
    definitions: [
      {term: 'Tenths / Hundredths / Thousandths', meaning: 'Columns right of decimal point representing `1/10 (0.1)`, `1/100 (0.01)`, and `1/1000 (0.001)`.'},
      {term: 'Rounding Rule', meaning: 'Inspect next digit right: **`0–4` keep same**, **`5–9` round UP by 1**.'},
      {term: 'Decimal Places (d.p.)', meaning: 'Count of digits positioned **to the right** of the decimal point.'},
      {term: 'Significant Figures (s.f.)', meaning: 'Meaningful digits counted from the **first non-zero digit** moving left to right.'},
    ],
    formulas: [
      {label: 'Decimal Multiplication Trick', expression: 'Count total d.p. in both numbers → multiply as whole numbers → place point back!', notes: 'E.g., `0.3 (1 d.p.) × 0.04 (2 d.p.) = 12 → 0.012 (3 d.p.)`.'},
      {label: 'Fraction → Decimal', expression: 'Divide Numerator ÷ Denominator  (e.g., 3/4 = 0.75)', notes: 'Decimals repeating forever use bar/dots (e.g., `1/3 = 0.333...`).'},
    ],
    sections: [
      {
        heading: 'Multiplying & Dividing by 10, 100, 1,000',
        paragraphs: [
          '**Multiply by `10ⁿ`**: shift decimal point **`n` places RIGHT** (number gets bigger). **Divide by `10ⁿ`**: shift decimal point **`n` places LEFT** (number gets smaller).',
        ],
      },
      {
        heading: 'Placeholder Zeros When Rounding',
        paragraphs: [
          'Rounding `4,872` to **2 s.f.** gives **`4,900`** (NOT `49`!). Keep trailing zeros before the decimal point so size stays faithful.',
        ],
      },
    ],
    typesList: [
      {name: 'Terminating Decimal', description: 'Ends cleanly after finite digits.', example: '1/4 = 0.25.'},
      {name: 'Recurring Decimal', description: 'Repeats digits endlessly.', example: '2/3 = 0.666...'},
    ],
    characteristics: [
      'Trailing zeros **after** decimal digits (`3.5 = 3.50`) do not alter value (though they show precision).',
      'Always pad empty columns with `0` before subtracting decimals (`8.0 − 2.34 = 5.66`).',
      'Count decimal digits carefully during multiplication.',
    ],
    advantages: [
      'Decimals make calculator entry, money maths, and metric conversions immediate.',
    ],
    disadvantages: [
      'Misaligning decimal points during column addition creates instant 10× blunders.',
    ],
    table: {
      title: 'Common Fraction–Decimal Equivalents',
      headers: ['Fraction', 'Decimal'],
      rows: [
        ['1/2', '0.5'],
        ['1/4 / 3/4', '0.25 / 0.75'],
        ['1/5 / 2/5', '0.2 / 0.4'],
        ['1/8', '0.125'],
      ],
    },
    diagram: {
      title: 'Decimal Point Alignment for Addition',
      ascii: '     12.40\n   +  3.085\n   --------\n     15.485   (points strictly lined up!)',
      description: 'Vertical point alignment ensures tenths add to tenths and hundredths to hundredths.',
    },
    workedExamples: [
      {
        problem: 'Evaluate `0.48 ÷ 0.06` and round `3.7486` to (a) 2 d.p., (b) 2 s.f.',
        steps: [
          'Multiply both by 100 to clear divisor decimal: `48 ÷ 6 = 8`.',
          '(a) `3.7486`: 3rd decimal digit is `8 (≥5)` → **`3.75`**.',
          '(b) `3.7486`: 3rd sig. fig. is `4 (<5)` → **`3.7`**.',
        ],
        answer: '8; (a) 3.75; (b) 3.7.',
      },
    ],
    keyPoints: [
      'Line up decimal points vertically for addition and subtraction.',
      'Count total d.p. from both factors when multiplying decimals.',
      'Clear the divisor’s decimal before dividing.',
      'Digits 5–9 round UP; 0–4 keep unchanged.',
    ],
    topicSummary: 'Decimal columns, exact point alignment, and rounding rules power money, science measurements, and estimation.',
    practiceQuestions: [
      {question: 'Calculate 14.6 + 3.75 − 5.2.', answer: '18.35 − 5.2 = 13.15.'},
      {question: 'Calculate 0.6 × 0.07.', answer: '6×7 = 42, 3 d.p. total → 0.042.'},
      {question: 'Evaluate 7.2 ÷ 0.09.', answer: '720 ÷ 9 = 80.'},
      {question: 'Convert 3/8 to a decimal.', answer: '3 ÷ 8 = 0.375.'},
      {question: 'Round 0.04682 to 2 significant figures.', answer: '0.047 (leading zeros are NOT significant!).'},
      {question: 'Round 2,951 to the nearest hundred.', answer: '3,000.'},
    ],
  },
  {
    id: 'jss1-mathematics-t1-s7',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'mathematics',
    order: 8,
    title: 'Estimation & Approximation',
    summary: 'Approximating sums, differences, products, and quotients rapidly to check shopping totals, catch calculator slips, and solve word estimates.',
    readMinutes: 11,
    notes: [
      'For fast estimation, round each number to **1 significant figure** (leading digit only) before computing mentally!',
      'Always compare your exact calculator answer against your **quick estimate** to catch missing zeros.',
    ],
    introduction:
      'Standing inside a busy market holding four items priced at `₦485`, `₦990`, `₦1,520`, and `₦210`, you do not need a pen to know `₦3,000` is barely shy! **Estimation** protects you from overcharging and catches huge exam slips instantaneously.',
    definitions: [
      {term: 'Approximation', meaning: 'Value deliberately close to the exact figure, easier to read or compute (symbol **`≈`**).'},
      {term: 'Estimation', meaning: 'Rough mental calculation using rounded numbers to judge reasonable magnitude.'},
      {term: 'Overestimate vs Underestimate', meaning: 'Rounding numbers **up** gives an overestimate (higher); rounding **down** gives an underestimate (lower).'},
    ],
    formulas: [
      {label: 'Standard 1 s.f. Estimation Rule', expression: 'Round EVERY number to 1 s.f. → Compute mentally → Label with "≈"', notes: 'Example: `48 × 312 ≈ 50 × 300 = 15,000` (exact = 14,976!).'},
      {label: 'Compatible-Number Division', expression: 'Round numerator to a clean multiple of rounded divisor', notes: 'E.g., `618 ÷ 29 ≈ 600 ÷ 30 = 20`.'},
    ],
    sections: [
      {
        heading: 'When to Overestimate in Real Life',
        paragraphs: [
          'When budgeting money for **school supplies or transport**, always **round UP slightly** so you never run short at the checkout counter! Conversely, when estimating **spare fuel remaining**, round conservatively **DOWN** for safety.',
        ],
      },
      {
        heading: 'Finding Absurd Exam Errors Instantly',
        paragraphs: [
          'If a student writes `19.4 × 4.8 = 931.2`, a 1-second estimate says `20 × 5 = 100` — clearly a misplaced decimal point (exact `93.12`)!',
        ],
      },
    ],
    typesList: [
      {name: 'Nearest 10 / 100 / 1,000', description: 'Place-value rounding for clean summaries.', example: '4,820 ≈ 5,000.'},
      {name: '1 Significant Figure', description: 'Fastest mental math estimation tool.', example: '0.038 ≈ 0.04.'},
      {name: 'Frontend Estimation', description: 'Keep highest place digits first for quick totals.', example: '₦320+₦450 ≈ ₦700+.'},
    ],
    characteristics: [
      'Always use the wavy equals symbol **`≈`** ("approximately equal to").',
      'Estimates should stay close to the true answer in **order of magnitude**.',
      'Smart budgeting favours safe rounding over tiny false precision.',
    ],
    advantages: [
      'Speeds mental market checks and spots 10×/100× calculator typos immediately.',
    ],
    disadvantages: [
      'Never use rough estimates when exact contract/dosage/engineering precision is required.',
    ],
    table: {
      title: 'Quick Estimate vs Exact Calculation',
      headers: ['Problem', '1 s.f. Estimate', 'Exact Answer', 'Sanity Match?'],
      rows: [
        ['49 × 21', '50 × 20 = 1,000', '1,029', 'Excellent!'],
        ['785 ÷ 19', '800 ÷ 20 = 40', '41.3', 'Excellent!'],
        ['3.92 × 8.1', '4 × 8 = 32', '31.752', 'Excellent!'],
      ],
    },
    diagram: {
      title: 'Estimation Sanity-Check Loop',
      ascii: '  [Round to 1 s.f.] -> [Mental Estimate ≈] -> [Compare vs Exact Answer!]',
      description: 'If estimate and exact differ by ~10×, re-check decimal point immediately.',
    },
    workedExamples: [
      {
        problem: 'Estimate `(41.8 × 19.3) / 4.2` by rounding each value to 1 significant figure.',
        steps: [
          '`41.8 ≈ 40`; `19.3 ≈ 20`; `4.2 ≈ 4`.',
          'Compute: `(40 × 20) / 4 = 800 / 4 = 200`.',
          '(Exact value is `192.1` — spot-on sanity check!)',
        ],
        answer: '≈ 200.',
      },
    ],
    keyPoints: [
      'Round to 1 s.f. for quick mental checks.',
      'Use `≈` strictly for approximations.',
      'Budget estimates safely round UP; safety limits round DOWN.',
      'Compare every exact answer against an estimate to catch decimal slips.',
    ],
    topicSummary: 'Approximation and 1 s.f. estimation empower fast budgeting and safeguard accuracy across every calculation.',
    practiceQuestions: [
      {question: 'Estimate 387 + 612 + 195 by rounding to the nearest hundred.', answer: '400 + 600 + 200 ≈ 1,200.'},
      {question: 'Estimate 68 × 41 to 1 significant figure.', answer: '70 × 40 ≈ 2,800.'},
      {question: 'Estimate 894 ÷ 31.', answer: '900 ÷ 30 ≈ 30.'},
      {question: 'A student writes 2.9 × 5.1 = 147.9. Use estimation to show why this must be wrong and give the true magnitude.', answer: '3 × 5 = 15 (not 150!). True answer ≈ 14.79.'},
      {question: 'A textbook costs ₦1,480. Estimate the cost of buying 29 copies for a class.', answer: '1,500 × 30 ≈ ₦45,000.'},
      {question: 'State whether rounding both numbers UP in 46 × 38 produces an overestimate or an underestimate.', answer: 'An overestimate (50 × 40 = 2,000 > exact 1,748).'},
    ],
  },
];
