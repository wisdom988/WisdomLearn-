import type {LessonTopic} from '../../types';

export const MATH_JSS3_T1_TOPICS: LessonTopic[] = [
  {
    id: 'jss3-mathematics-t1-s1',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'mathematics',
    order: 2,
    title: 'Number Bases & Binary Arithmetic',
    summary: 'Convert numbers between base 10, base 2, base 5, and base 8, and perform binary addition, subtraction, and multiplication.',
    readMinutes: 12,
    notes: [
      'A number base tells how many distinct digits exist (base 2 uses 0–1; base 5 uses 0–4; base 8 uses 0–7; base 10 uses 0–9).',
      'To convert ANY base to base 10, expand using place-value powers of the base.',
      'To convert base 10 to base b, divide repeatedly by b and read remainders from BOTTOM to TOP.',
      'In binary addition: 0+0=0, 1+0=1, 1+1=10₂ (write 0 carry 1), 1+1+1=11₂ (write 1 carry 1).',
      'Every digit in a base-b number must always be strictly less than b (e.g., 124₂ is invalid!).',
    ],
    introduction:
      'Every smartphone, calculator, and computer speaks purely in ones and zeros—binary (base 2). Mastering number bases lets you translate between everyday denary (base 10) numbers and computer binary while sharpening your place-value understanding for BECE.',
    definitions: [
      { term: 'Number Base (Radix)', meaning: 'The number of unique digits (including 0) used to represent values in a positional counting system.' },
      { term: 'Binary (Base 2)', meaning: 'A positional system using only two digits: 0 and 1 (foundation of digital computers).' },
      { term: 'Denary (Base 10)', meaning: 'The standard everyday decimal system using digits 0 through 9.' },
      { term: 'Place Value', meaning: 'The value a digit contributes depending on its position power of the base (b⁰, b¹, b², ...).' },
    ],
    formulas: [
      { label: 'Expansion to base 10', expression: '(d₂d₁d₀)_b = d₂·b² + d₁·b¹ + d₀·b⁰', notes: 'Multiply each digit by its base power and add.' },
      { label: 'Binary add rules', expression: '1+1 = 10₂  |  1+1+1 = 11₂', notes: 'Carry 1 to the next column on the left.' },
      { label: 'Binary subtract borrow', expression: '10₂ − 1₂ = 1₂', notes: 'Borrowing 1 from the left column brings 2 (10₂) into the current column.' },
    ],
    sections: [
      {
        heading: 'Converting Between Bases Step by Step',
        paragraphs: [
          'Always convert through base 10 when jumping between two non-decimal bases (for example, base 5 → base 10 → base 2). Check your answers right away by converting back in the opposite direction.',
          'Never write digits equal to or larger than the base: base 5 allows only 0, 1, 2, 3, 4, and octal (base 8) allows only 0 through 7.'
        ],
      },
      {
        heading: 'Binary Addition, Subtraction & Multiplication',
        paragraphs: [
          'Line up place columns carefully on the right. During binary subtraction, if you meet 0 − 1, borrow 1 from the nearest 1 to the left—each step right multiplies that borrowed 1 by 2 (10₂). For binary multiplication, multiply row by row like ordinary long multiplication and add partial products in base 2.'
        ],
      },
    ],
    typesList: [
      { name: 'Base 2 (Binary)', description: 'Digits 0, 1; powers 1, 2, 4, 8, 16, 32.', example: '1011₂ = 8 + 0 + 2 + 1 = 11₁₀' },
      { name: 'Base 5 (Quinary)', description: 'Digits 0–4; powers 1, 5, 25, 125.', example: '234₅ = 50 + 15 + 4 = 69₁₀' },
      { name: 'Base 8 (Octal)', description: 'Digits 0–7; powers 1, 8, 64.', example: '37₈ = 24 + 7 = 31₁₀' },
    ],
    characteristics: [
      'Always read repeated-division remainders from BOTTOM (last remainder) to TOP (first remainder).',
      'For any integer, b⁰ = 1.',
      'Even binary numbers always end in 0; odd binary numbers always end in 1.',
      'You can verify binary arithmetic quickly by converting operands and answer to base 10.',
    ],
    advantages: [
      'Binary maps directly to digital ON (1) and OFF (0) electrical switches.',
      'Cross-checking in base 10 catches arithmetic slips reliably in BECE exams.',
    ],
    disadvantages: [
      'Binary representations grow very long even for modest numbers (e.g., 100₁₀ = 1100100₂).',
      'Forgetting to carry/borrow in base 2 instead of base 10 is the #1 exam trap.',
    ],
    table: {
      title: 'Quick Conversion Reference (0 to 10)',
      headers: ['Base 10', 'Base 2 (Binary)', 'Base 5', 'Base 8'],
      rows: [
        ['3', '11₂', '3₅', '3₈'],
        ['5', '101₂', '10₅', '5₈'],
        ['7', '111₂', '12₅', '7₈'],
        ['8', '1000₂', '13₅', '10₈'],
        ['10', '1010₂', '20₅', '12₈'],
      ],
    },
    diagram: {
      title: 'Repeated Division: Convert 25₁₀ to Base 2',
      ascii:
`   2 | 25
   2 | 12  R 1  ^
   2 |  6  R 0  |  Read remainders
   2 |  3  R 0  |  from BOTTOM to TOP:
   2 |  1  R 1  |  11001₂
     |  0  R 1  |`,
      description: 'Dividing continuously by 2 until the quotient reaches 0 and reading remainders upward produces 25₁₀ = 11001₂.',
    },
    workedExamples: [
      {
        problem: 'Convert 11011₂ to base 10.',
        steps: [
          'Assign powers of 2 from right to left: 2⁴, 2³, 2², 2¹, 2⁰.',
          'Expand: (1×16) + (1×8) + (0×4) + (1×2) + (1×1).',
          'Add: 16 + 8 + 0 + 2 + 1 = 27.',
        ],
        answer: '27₁₀.',
      },
      {
        problem: 'Calculate 1011₂ + 111₂ and verify in base 10.',
        steps: [
          'Col 1 (right): 1 + 1 = 10₂ → write 0, carry 1.',
          'Col 2: 1 + 1 + 1(carry) = 11₂ → write 1, carry 1.',
          'Col 3: 0 + 1 + 1(carry) = 10₂ → write 0, carry 1.',
          'Col 4: 1 + 1(carry) = 10₂ → write 10.',
          'Result: 10010₂. Check: 11 + 7 = 18; 16 + 2 = 18 ✓.',
        ],
        answer: '10010₂.',
      },
      {
        problem: 'Solve for x: 23ₓ = 19₁₀.',
        steps: [
          'Expand left side: 2x¹ + 3x⁰ = 19.',
          'Simplify: 2x + 3 = 19 ⇒ 2x = 16.',
          'Divide by 2: x = 8.',
        ],
        answer: 'x = 8 (base 8).',
      },
    ],
    keyPoints: [
      'Any base → base 10: expand with powers of base.',
      'Base 10 → any base: repeated division, read remainders BOTTOM → TOP.',
      'Binary rules: 1+1 = 10₂, 1+1+1 = 11₂, 10₂ − 1 = 1₂.',
      'Always double-check arithmetic by converting back to base 10.',
    ],
    topicSummary: 'Number bases organise counting using place-value powers. Converting fluently through base 10 and applying binary carry/borrow rules prepares you for both digital computing and BECE base-equation questions.',
    practiceQuestions: [
      { question: 'Convert 43₁₀ to base 2.', answer: '43→21 R1, 10 R1, 5 R0, 2 R1, 1 R0, 0 R1 → 101011₂.' },
      { question: 'Convert 10110₂ to base 10.', answer: '16 + 0 + 4 + 2 + 0 = 22₁₀.' },
      { question: 'Convert 214₅ to base 10.', answer: '(2×25) + (1×5) + 4 = 50 + 5 + 4 = 59₁₀.' },
      { question: 'Evaluate 1101₂ + 1011₂.', answer: '13 + 11 = 24₁₀ = 11000₂.' },
      { question: 'Evaluate 10010₂ − 101₂.', answer: '18 − 5 = 13₁₀ = 1101₂.' },
      { question: 'Find the base n if 32ₙ = 17₁₀.', answer: '3n + 2 = 17 ⇒ 3n = 15 ⇒ n = 5.' },
    ],
  },
  {
    id: 'jss3-mathematics-t1-s2',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'mathematics',
    order: 3,
    title: 'Standard Form & Index Laws',
    summary: 'Write very large and very small numbers in scientific notation A × 10ⁿ and apply all core laws of indices fluently.',
    readMinutes: 12,
    notes: [
      'Standard form (scientific notation): A × 10ⁿ where 1 ≤ A < 10 and n is an integer.',
      'Large numbers (> 10) have POSITIVE n (shift decimal LEFT); tiny decimals (< 1) have NEGATIVE n (shift decimal RIGHT).',
      'Core index laws: aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ.',
      'Zero and negative indices: a⁰ = 1 (a ≠ 0); a⁻ⁿ = 1 / aⁿ.',
      'Fractional index: a^(1/n) = ⁿ√a (e.g., 16^(1/2) = 4; 27^(1/3) = 3).',
    ],
    introduction:
      'Astronomers measure star distances of 384,000,000 m while biologists measure viruses just 0.000000025 m wide! Standard form and the laws of indices pack gigantic and microscopic numbers cleanly so you can multiply and divide them without drowning in zeros.',
    definitions: [
      { term: 'Standard Form', meaning: 'Writing a number as A × 10ⁿ where 1 ≤ A < 10 and n is a positive, negative, or zero integer.' },
      { term: 'Index (Exponent / Power)', meaning: 'The small raised number showing how many times the base is multiplied by itself.' },
      { term: 'Base', meaning: 'The repeated factor raised to an index power (e.g., 2 in 2⁵).' },
      { term: 'Reciprocal', meaning: '1 divided by a number, written using negative index a⁻¹ = 1/a.' },
    ],
    formulas: [
      { label: 'Multiplication & Division', expression: 'aᵐ × aⁿ = aᵐ⁺ⁿ  |  aᵐ ÷ aⁿ = aᵐ⁻ⁿ', notes: 'Bases MUST be identical before combining exponents.' },
      { label: 'Power of a power', expression: '(aᵐ)ⁿ = aᵐⁿ', notes: 'Multiply the exponents together.' },
      { label: 'Zero & Negative indices', expression: 'a⁰ = 1  |  a⁻ⁿ = 1 / aⁿ', notes: 'Negative index means reciprocal — it does NOT make the number negative!' },
      { label: 'Fractional index', expression: 'a^(m/n) = (ⁿ√a)ᵐ', notes: 'Take the root first to keep numbers small and easy.' },
    ],
    sections: [
      {
        heading: 'Arithmetic in Standard Form',
        paragraphs: [
          'To multiply or divide standard-form numbers, group the front decimals together and the powers of 10 together. If the resulting front number slips outside 1 ≤ A < 10 (for instance, 18 × 10⁵ or 0.4 × 10⁻³), adjust it immediately by shifting the decimal point and compensating the power of 10.',
          'To add or subtract standard-form numbers, either convert both to ordinary numbers first (when powers are small) or rewrite both to share the SAME power of 10 before combining coefficients.'
        ],
      },
      {
        heading: 'Avoiding Classic Index-Law Traps',
        paragraphs: [
          'Remember: a⁻² = 1/a² (positive fraction), NOT −a². Also, coefficients multiply/divide normally while exponents add/subtract: (3x²) × (4x⁵) = 12x⁷ (NOT 7x¹⁰!). Finally, (ab)ⁿ = aⁿbⁿ, so (2x³)² = 2² · x⁶ = 4x⁶.'
        ],
      },
    ],
    typesList: [
      { name: 'Large Standard Form', description: 'Decimal shifts left → positive exponent n.', example: '45,000,000 = 4.5 × 10⁷' },
      { name: 'Small Standard Form', description: 'Decimal shifts right → negative exponent n.', example: '0.00032 = 3.2 × 10⁻⁴' },
      { name: 'Zero & Negative Indices', description: 'a⁰ = 1; a⁻ⁿ = 1/aⁿ.', example: '5⁰ = 1; 2⁻³ = 1/8' },
      { name: 'Fractional Indices', description: 'Roots written as powers.', example: '8^(2/3) = (∛8)² = 2² = 4' },
    ],
    characteristics: [
      'A must strictly satisfy 1 ≤ A < 10 (never 0.5 × 10⁴ or 25 × 10³!).',
      'Negative power in standard form means a tiny decimal, not a negative value.',
      'Root first, then power makes fractional index evaluation effortless.',
      'Anything non-zero raised to power 0 equals 1.',
    ],
    advantages: [
      'Eliminates counting errors with long strings of zeros.',
      'Simplifies chemistry/physics constants (Avogadro’s number, speed of light, charge).',
    ],
    disadvantages: [
      'Adding/subtracting different powers of 10 without matching exponents gives wrong results.',
      'Forgetting to raise the coefficient inside brackets (e.g., writing (3x)² = 3x² instead of 9x²).',
    ],
    table: {
      title: 'Laws of Indices Cheat Sheet',
      headers: ['Law', 'Formula', 'Worked Example'],
      rows: [
        ['Product law', 'aᵐ × aⁿ = aᵐ⁺ⁿ', '3⁴ × 3² = 3⁶'],
        ['Quotient law', 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ', '5⁷ ÷ 5³ = 5⁴'],
        ['Power law', '(aᵐ)ⁿ = aᵐⁿ', '(2³)² = 2⁶ = 64'],
        ['Zero index', 'a⁰ = 1', '99⁰ = 1'],
        ['Negative index', 'a⁻ⁿ = 1/aⁿ', '4⁻² = 1/16'],
        ['Fractional index', 'a^(1/n) = ⁿ√a', '125^(1/3) = 5'],
      ],
    },
    diagram: {
      title: 'Shifting the Decimal Point for Standard Form',
      ascii:
`   4,500,000  --> shift LEFT 6 places  -->  4.5 × 10⁺⁶
   0.00072    --> shift RIGHT 4 places -->  7.2 × 10⁻⁴`,
      description: 'Count exact jumps to place the decimal immediately after the first non-zero digit: left jumps give +n, right jumps give −n.',
    },
    workedExamples: [
      {
        problem: 'Evaluate (6 × 10⁵) × (4 × 10⁻²) and leave your answer in standard form.',
        steps: [
          'Group numbers and powers: (6 × 4) × (10⁵ × 10⁻²).',
          'Compute: 24 × 10³.',
          'Adjust 24 into standard form (2.4 × 10¹): 2.4 × 10¹ × 10³ = 2.4 × 10⁴.',
        ],
        answer: '2.4 × 10⁴.',
      },
      {
        problem: 'Simplify (12x⁵y²) ÷ (4x²y⁶) with positive indices only.',
        steps: [
          'Divide coefficients: 12 / 4 = 3.',
          'Subtract exponents: x⁵⁻² = x³; y²⁻⁶ = y⁻⁴.',
          'Rewrite negative index: 3x³ / y⁴.',
        ],
        answer: '3x³ / y⁴.',
      },
      {
        problem: 'Evaluate 8^(−2/3).',
        steps: [
          'Flip for negative sign: 1 / 8^(2/3).',
          'Cube root of 8 = 2; square it: 2² = 4.',
          'Result = 1/4.',
        ],
        answer: '1/4 (or 0.25).',
      },
    ],
    keyPoints: [
      'Standard form: A × 10ⁿ with 1 ≤ A < 10.',
      'Multiply = add powers; Divide = subtract powers; Power-of-power = multiply powers.',
      'a⁰ = 1 and a⁻ⁿ = 1/aⁿ (NOT negative!).',
      'Always readjust final answers back into 1 ≤ A < 10.',
    ],
    topicSummary: 'Standard form compresses extreme measurements cleanly into A × 10ⁿ, while index laws turn heavy powers, roots, and algebraic fractions into quick arithmetic.',
    practiceQuestions: [
      { question: 'Express (a) 0.000508 and (b) 72,400,000 in standard form.', answer: '(a) 5.08 × 10⁻⁴; (b) 7.24 × 10⁷.' },
      { question: 'Evaluate (8.4 × 10⁷) ÷ (2 × 10⁴) in standard form.', answer: '4.2 × 10³.' },
      { question: 'Simplify (2a³b²)³.', answer: '2³ × a⁹ × b⁶ = 8a⁹b⁶.' },
      { question: 'Evaluate 27^(2/3) + 5⁰.', answer: '(∛27)² + 1 = 3² + 1 = 9 + 1 = 10.' },
      { question: 'Solve for x: 2ˣ = 32.', answer: '32 = 2⁵ ⇒ x = 5.' },
      { question: 'Write 5⁻² as an ordinary fraction and decimal.', answer: '1/25 = 0.04.' },
    ],
  },
  {
    id: 'jss3-mathematics-t1-s3',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'mathematics',
    order: 4,
    title: 'Factorization of Quadratics',
    summary: 'Factorise trinomials (x² + bx + c and ax² + bx + c), difference of two squares, and common-factor expressions reliably.',
    readMinutes: 12,
    notes: [
      'Always pull out any HIGHEST COMMON FACTOR (HCF) first before trying other methods.',
      'Difference of Two Squares (DOTS): a² − b² = (a − b)(a + b).',
      'For x² + bx + c, find two numbers whose PRODUCT = c and SUM = b.',
      'For ax² + bx + c (a ≠ 1), find two numbers whose PRODUCT = a·c and SUM = b, split the middle term, and factor by grouping.',
      'Always check every factorisation by expanding your brackets back out!',
    ],
    introduction:
      'Factorisation is simply expanding brackets in reverse—breaking a polynomial neatly into multiplied pieces. It is the master key to solving quadratic equations, simplifying algebraic fractions, and scoring top marks in BECE algebra.',
    definitions: [
      { term: 'Quadratic Expression', meaning: 'An algebraic expression whose highest power of the variable is 2 (e.g., ax² + bx + c).' },
      { term: 'Factorisation', meaning: 'Rewriting an expression as a product of two or more simpler factors.' },
      { term: 'Difference of Two Squares', meaning: 'An expression of the form a² − b², always factorising into (a − b)(a + b).' },
      { term: 'Grouping Method', meaning: 'Splitting a 4-term expression into two pairs to pull out a shared binomial factor.' },
    ],
    formulas: [
      { label: 'Common factor', expression: 'ab + ac = a(b + c)', notes: 'Always check for HCF first!' },
      { label: 'Difference of two squares', expression: 'a² − b² = (a − b)(a + b)', notes: 'Note: a² + b² does NOT factorise over real numbers!' },
      { label: 'Monic quadratic', expression: 'x² + (p+q)x + pq = (x + p)(x + q)', notes: 'Product = pq = c, Sum = p + q = b.' },
    ],
    sections: [
      {
        heading: 'Choosing Signs Carefully for x² + bx + c',
        paragraphs: [
          'If c is POSITIVE, both factor numbers share the SAME sign as b (both + if b > 0; both − if b < 0). If c is NEGATIVE, the two numbers have OPPOSITE signs—and the larger magnitude takes the sign of b!'
        ],
      },
      {
        heading: 'Non-Monic Quadratics (ax² + bx + c)',
        paragraphs: [
          'Multiply a × c first. Split bx into those two chosen numbers p and q so you get four terms, group the first two and last two terms, extract each pair’s HCF, and notice both parentheses match identically—giving your final two factors cleanly.'
        ],
      },
    ],
    typesList: [
      { name: 'HCF Factoring', description: 'Extract largest shared factor across all terms.', example: '6x² + 9x = 3x(2x + 3)' },
      { name: 'Difference of Two Squares', description: 'Square minus square.', example: '25x² − 16 = (5x − 4)(5x + 4)' },
      { name: 'Simple Trinomial (a = 1)', description: 'Product = c, sum = b.', example: 'x² + 7x + 12 = (x + 3)(x + 4)' },
      { name: 'Split-Middle Trinomial (a > 1)', description: 'Product = ac, sum = b, group pairs.', example: '2x² + 7x + 3 = (2x + 1)(x + 3)' },
    ],
    characteristics: [
      'Factorising is the exact inverse of bracket expansion.',
      'Checking takes 5 seconds: multiply the brackets back together!',
      'x² + 9 CANNOT be factorised as (x + 3)(x + 3).',
      'Pull out numerical HCF first (e.g., 2x² − 18 = 2(x² − 9) = 2(x − 3)(x + 3)).',
    ],
    advantages: [
      'Unlocks solving quadratic equations quickly without heavy formulas.',
      'Cancels common brackets to simplify nasty algebraic fractions.',
    ],
    disadvantages: [
      'Not every quadratic has clean integer factors (some require the quadratic formula later in SSS).',
      'Sign errors when pulling out a negative factor cause mismatched brackets.',
    ],
    table: {
      title: 'Sign Guide for x² + bx + c',
      headers: ['Sign of c', 'Sign of b', 'Signs of p & q'],
      rows: [
        ['+ (positive)', '+ (positive)', 'Both + (e.g., +3, +4)'],
        ['+ (positive)', '− (negative)', 'Both − (e.g., −3, −4)'],
        ['− (negative)', '+ (positive)', 'Opposite; larger is +'],
        ['− (negative)', '− (negative)', 'Opposite; larger is −'],
      ],
    },
    diagram: {
      title: 'Decision Flowchart for Factorising',
      ascii:
`   [1. Pull out HCF?] --> Yes -> factor it out!
           |
   [2. Two terms: a² − b²?] --> (a − b)(a + b)
           |
   [3. Three terms: ax²+bx+c?] --> Product = ac, Sum = b, Group!`,
      description: 'Checking HCF first, then difference of squares, then product–sum trinomial rules handles every BECE factorisation question cleanly.',
    },
    workedExamples: [
      {
        problem: 'Factorise completely: x² − 5x − 24.',
        steps: [
          'Product = −24, Sum = −5.',
          'Numbers with opposite signs differing by 5: −8 and +3 (−8 × 3 = −24; −8 + 3 = −5).',
          'Write brackets: (x − 8)(x + 3).',
        ],
        answer: '(x − 8)(x + 3).',
      },
      {
        problem: 'Factorise completely: 3x² − 12y².',
        steps: [
          'Extract HCF first: 3(x² − 4y²).',
          'Notice difference of two squares: x² − (2y)² = (x − 2y)(x + 2y).',
        ],
        answer: '3(x − 2y)(x + 2y).',
      },
      {
        problem: 'Factorise: 2x² + 5x − 3.',
        steps: [
          'a × c = 2 × (−3) = −6; Sum b = +5.',
          'Numbers: +6 and −1 (6 × −1 = −6; 6 − 1 = 5).',
          'Split middle term: 2x² + 6x − x − 3 = 2x(x + 3) − 1(x + 3).',
          'Combine matching bracket: (2x − 1)(x + 3).',
        ],
        answer: '(2x − 1)(x + 3).',
      },
    ],
    keyPoints: [
      'ALWAYS check for HCF first!',
      'a² − b² = (a − b)(a + b); NEVER try to factor a² + b².',
      'For ax² + bx + c: Product = ac, Sum = b.',
      'Expand back quickly to guarantee 100% accuracy.',
    ],
    topicSummary: 'Factorising rewrites sums as clean multiplied brackets using HCF extraction, difference of two squares, and the product–sum grouping rule—always verified by expanding back.',
    practiceQuestions: [
      { question: 'Factorise x² + 9x + 20.', answer: '(x + 4)(x + 5).' },
      { question: 'Factorise x² − 10x + 21.', answer: '(x − 3)(x − 7).' },
      { question: 'Factorise completely: 4a² − 49.', answer: '(2a − 7)(2a + 7).' },
      { question: 'Factorise completely: 5x² − 20.', answer: '5(x² − 4) = 5(x − 2)(x + 2).' },
      { question: 'Factorise 3x² + 11x + 6.', answer: 'ac=18, p=9, q=2 → (3x + 2)(x + 3).' },
      { question: 'Factorise by grouping: ab + 3a + 2b + 6.', answer: 'a(b + 3) + 2(b + 3) = (a + 2)(b + 3).' },
    ],
  },
  {
    id: 'jss3-mathematics-t1-s4',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'mathematics',
    order: 5,
    title: 'Algebraic Fractions & Simplifying',
    summary: 'Simplify, add, subtract, multiply, and divide algebraic fractions using factorisation and LCM of denominators.',
    readMinutes: 11,
    notes: [
      'Factorise numerators and denominators COMPLETELY before cancelling any common factors.',
      'NEVER cancel individual terms separated by + or − signs (e.g., (x+2)/2 ≠ x+1!).',
      'To add or subtract algebraic fractions, find the LCM of denominators just like ordinary fractions.',
      'To divide by a fraction, invert (flip) the second fraction and multiply ("Keep, Change, Flip").',
      'A fraction is undefined whenever its denominator equals zero.',
    ],
    introduction:
      'Algebraic fractions behave by the exact same rules as numerical fractions like 2/3 + 1/4—only with letters added! Factoring out shared brackets cleanly turns tangled rational expressions into neat, bite-sized answers.',
    definitions: [
      { term: 'Algebraic Fraction', meaning: 'A fraction whose numerator and/or denominator contains algebraic expressions (e.g., (x + 2)/(x − 3)).' },
      { term: 'LCM of Denominators', meaning: 'The lowest common multiple divisible cleanly by every denominator present.' },
      { term: 'Undefined Fraction', meaning: 'An expression whose denominator evaluates to zero (division by zero is impossible).' },
    ],
    formulas: [
      { label: 'Adding/subtracting', expression: 'a/b ± c/d = (ad ± bc) / bd', notes: 'Use LCM when denominators share factors.' },
      { label: 'Multiplying & dividing', expression: '(a/b) × (c/d) = ac/bd  |  (a/b) ÷ (c/d) = (a/b) × (d/c)', notes: 'Always factor and cancel BEFORE multiplying across.' },
    ],
    sections: [
      {
        heading: 'The Golden Rule of Cancelling',
        paragraphs: [
          'Only WHOLE multiplied FACTORS may be cancelled between top and bottom! In (x² − 9)/(x + 3), first factor the top to (x − 3)(x + 3); now the whole bracket (x + 3) cancels cleanly to leave (x − 3). Never illegally slice out an x or a 3 individually.'
        ],
      },
      {
        heading: 'Watch the Minus Sign in Subtraction',
        paragraphs: [
          'When subtracting a multi-term numerator like − (x − 3), wrap it in brackets first! Distributing the minus gives −x + 3 (NOT −x − 3). Wrapping numerators in brackets prevents almost every sign error in BECE exams.'
        ],
      },
    ],
    typesList: [
      { name: 'Simplifying by Factoring', description: 'Factor top and bottom, then cancel shared whole factors.', example: '(x² + 5x)/(x + 5) = x(x+5)/(x+5) = x' },
      { name: 'Add/Subtract with LCM', description: 'Combine over common denominator using brackets.', example: '3/x + 2/y = (3y + 2x)/xy' },
      { name: 'Multiply / Divide', description: 'Keep-Change-Flip for division; cross-cancel factors.', example: '4x/3 ÷ 2x/9 = 4x/3 × 9/2x = 6' },
    ],
    characteristics: [
      'Identical arithmetic rules as numerical fractions.',
      'Brackets protect signs during subtraction.',
      'Undefined values occur where denominator = 0.',
      'Always simplify answers to lowest terms.',
    ],
    advantages: [
      'Reduces complex formulas in physics, finance, and SSS calculus.',
    ],
    disadvantages: [
      'Illegally cancelling added/subtracted terms ruins solutions completely.',
      'Forgetting bracket distribution on minus signs flips signs wrongly.',
    ],
    table: {
      title: 'Right vs Wrong Cancelling',
      headers: ['Expression', 'WRONG ❌', 'RIGHT ✅'],
      rows: [
        ['(x + 6) / 6', 'x + 1 (illegal term cancel)', 'Cannot simplify further (or x/6 + 1)'],
        ['(2x + 6) / 2', 'x + 6', '2(x + 3)/2 = x + 3'],
        ['(x² − 4) / (x − 2)', 'x + 2 guessed without work', '(x−2)(x+2)/(x−2) = x + 2'],
      ],
    },
    diagram: {
      title: 'Safe Subtraction Workflow',
      ascii:
`   (2x + 1)/3  −  (x − 2)/2
   = [2(2x + 1) − 3(x − 2)] / 6    <-- brackets save signs!
   = (4x + 2 − 3x + 6) / 6
   = (x + 8) / 6`,
      description: 'Keeping numerators inside brackets while expanding over the LCM ensures the minus sign distributes accurately to every term.',
    },
    workedExamples: [
      {
        problem: 'Simplify (x² − 16) / (x² + 7x + 12).',
        steps: [
          'Factor numerator (DOTS): (x − 4)(x + 4).',
          'Factor denominator: (x + 3)(x + 4).',
          'Cancel shared bracket (x + 4).',
        ],
        answer: '(x − 4) / (x + 3).',
      },
      {
        problem: 'Express 5/(x − 2) − 2/(x + 1) as a single fraction.',
        steps: [
          'LCM = (x − 2)(x + 1).',
          'Numerator = 5(x + 1) − 2(x − 2) = 5x + 5 − 2x + 4 = 3x + 9.',
          'Factor if desired: 3(x + 3).',
        ],
        answer: '(3x + 9) / [(x − 2)(x + 1)].',
      },
      {
        problem: 'For what value of x is the fraction (2x + 5) / (3x − 12) undefined?',
        steps: [
          'Set denominator equal to zero: 3x − 12 = 0.',
          'Solve: 3x = 12 ⇒ x = 4.',
        ],
        answer: 'Undefined when x = 4.',
      },
    ],
    keyPoints: [
      'Factor FIRST, cancel whole multiplied brackets ONLY.',
      'Use brackets around numerators when subtracting.',
      'Division: Keep, Change, Flip.',
      'Undefined when denominator = 0.',
    ],
    topicSummary: 'Algebraic fractions obey standard fraction laws strengthened by factorisation, bracket discipline, and LCM denominators.',
    practiceQuestions: [
      { question: 'Simplify (x² − 25) / (x + 5).', answer: '(x − 5)(x + 5) / (x + 5) = x − 5.' },
      { question: 'Combine as a single fraction: 2/(3x) + 5/(6x).', answer: '(4 + 5)/(6x) = 9/(6x) = 3/(2x).' },
      { question: 'Simplify (x + 3)/4 − (x − 1)/6.', answer: '[3(x+3) − 2(x−1)]/12 = (3x + 9 − 2x + 2)/12 = (x + 11)/12.' },
      { question: 'Evaluate (3a²/5b) ÷ (6a/10b²).', answer: '(3a²/5b) × (10b²/6a) = ab.' },
      { question: 'Find the value of y making (y + 1)/(2y − 8) undefined.', answer: '2y − 8 = 0 ⇒ y = 4.' },
      { question: 'Simplify (x² + 5x + 6)/(x² − 4).', answer: '(x+2)(x+3) / [(x−2)(x+2)] = (x + 3)/(x − 2).' },
    ],
  },
  {
    id: 'jss3-mathematics-t1-s5',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'mathematics',
    order: 6,
    title: 'Simultaneous Linear Equations',
    summary: 'Solve pairs of linear equations using elimination, substitution, and graphical methods—plus real-world word problems.',
    readMinutes: 12,
    notes: [
      'Simultaneous equations share the same pair of unknowns (x, y) satisfied by BOTH equations at once.',
      'Elimination method: match coefficients of one variable, then Subtract if Same signs or Add if Different signs ("SSS / ADD").',
      'Substitution method: make one variable the subject in the simpler equation, then substitute into the other.',
      'Graphical method: plot both straight lines; their intersection point (x, y) is the unique solution.',
      'ALWAYS check both original equations with your final (x, y) values!',
    ],
    introduction:
      'If 2 pens and 3 books cost ₦1,900 while 1 pen and 3 books cost ₦1,700, you instantly spot that 1 pen costs ₦200! That everyday reasoning is exactly what simultaneous linear equations formalise using elimination, substitution, and intersecting graphs.',
    definitions: [
      { term: 'Simultaneous Equations', meaning: 'Two or more equations with the same unknowns that must be solved together so all equations hold true.' },
      { term: 'Elimination Method', meaning: 'Matching coefficients of one variable and adding or subtracting the equations to remove it.' },
      { term: 'Substitution Method', meaning: 'Expressing one variable in terms of the other and replacing it inside the second equation.' },
      { term: 'Point of Intersection', meaning: 'The coordinate (x, y) where two plotted lines cross, giving the graphical solution.' },
    ],
    formulas: [
      { label: 'Elimination memory rule', expression: 'Same Signs → Subtract  |  Opposite Signs → Add', notes: 'Eliminates the matched variable cleanly in one line.' },
    ],
    sections: [
      {
        heading: 'Choosing the Fastest Method',
        paragraphs: [
          'Use ELIMINATION when both equations line up neatly as ax + by = c. Use SUBSTITUTION whenever one variable already stands alone (such as y = 2x + 1 or x + 3y = 10). Always substitute your first solved value back into the simpler equation to find the second, then verify in the OTHER equation!'
        ],
      },
      {
        heading: 'Translating Word Problems',
        paragraphs: [
          'Define letters clearly first (e.g., Let cost of 1 mango = m and 1 orange = r). Write exactly TWO independent sentences as two equations, solve cleanly, and state your final answer with proper units (₦, years, kg, etc.).'
        ],
      },
    ],
    typesList: [
      { name: 'Elimination', description: 'Match coefficients and add/subtract.', example: '3x+2y=12 and x−2y=4 → add → 4x=16' },
      { name: 'Substitution', description: 'Isolate one letter and plug into the other.', example: 'y=2x−1 plugged into x+y=8' },
      { name: 'Graphical', description: 'Plot two lines and read intersection (x, y).', example: 'Lines cross at (3, 2)' },
    ],
    characteristics: [
      'Two parallel lines never cross (no solution).',
      'Identical lines overlap everywhere (infinitely many solutions).',
      'Checking inside both equations catches 100% of sign slips.',
      'Multiply the ENTIRE equation (left AND right sides!) when matching coefficients.',
    ],
    advantages: [
      'Solves real shopping, age, mixture, and ticket pricing puzzles quickly.',
    ],
    disadvantages: [
      'Forgetting to multiply the right-hand constant when scaling an equation breaks the balance.',
      'Graphical solutions lose accuracy when coordinates are awkward fractions.',
    ],
    table: {
      title: 'Elimination vs Substitution vs Graphical',
      headers: ['Method', 'Best Used When...', 'Main Caution'],
      rows: [
        ['Elimination', 'Equations look like ax + by = c', 'Watch minus signs across every term'],
        ['Substitution', 'One variable has coefficient 1', 'Use brackets when plugging in'],
        ['Graphical', 'Visual check requested', 'Draw accurate scale and ruled lines'],
      ],
    },
    diagram: {
      title: 'Graphical Intersection of Two Lines',
      ascii:
`   y
   |    /  y = x + 1
   |   /
 3 +---* (2, 3)  <-- Solution: x = 2, y = 3!
   | /   \\
   |/     \\  x + y = 5
   +-----------> x
       2`,
      description: 'The single point (2, 3) sits on both straight lines simultaneously, making it the unique solution.',
    },
    workedExamples: [
      {
        problem: 'Solve by elimination: 2x + 3y = 13 and 3x − y = 3.',
        steps: [
          'Multiply eq (2) by 3 to match y: 9x − 3y = 9.',
          'Opposite signs on 3y → ADD equations: (2x+9x) + (3y−3y) = 13 + 9 ⇒ 11x = 22 ⇒ x = 2.',
          'Substitute x = 2 into eq (2): 3(2) − y = 3 ⇒ 6 − y = 3 ⇒ y = 3.',
          'Check eq (1): 2(2) + 3(3) = 4 + 9 = 13 ✓.',
        ],
        answer: 'x = 2, y = 3.',
      },
      {
        problem: 'Solve by substitution: y = 3x − 2 and 2x + y = 13.',
        steps: [
          'Plug y = 3x − 2 into eq (2): 2x + (3x − 2) = 13.',
          'Combine: 5x − 2 = 13 ⇒ 5x = 15 ⇒ x = 3.',
          'Find y: y = 3(3) − 2 = 7.',
        ],
        answer: 'x = 3, y = 7.',
      },
      {
        problem: 'The sum of two numbers is 24 and their difference is 6. Find the numbers.',
        steps: [
          'Let numbers be x and y (x > y): x + y = 24 and x − y = 6.',
          'Add equations: 2x = 30 ⇒ x = 15.',
          'Substitute: 15 + y = 24 ⇒ y = 9.',
        ],
        answer: '15 and 9.',
      },
    ],
    keyPoints: [
      'Same signs → Subtract; Different signs → Add.',
      'Multiply ALL terms (including RHS constant!) when scaling an equation.',
      'Always verify (x, y) in both original equations.',
    ],
    topicSummary: 'Simultaneous equations pinpoint exact shared solutions using elimination, substitution, or intersecting straight-line graphs—and translate everyday word problems into quick algebra.',
    practiceQuestions: [
      { question: 'Solve: x + y = 10 and x − y = 4.', answer: 'x = 7, y = 3.' },
      { question: 'Solve by elimination: 3x + 2y = 16 and 2x + 2y = 12.', answer: 'Subtract → x = 4; plug in → 8 + 2y = 12 → y = 2.' },
      { question: 'Solve by substitution: x = y + 3 and 2x + y = 15.', answer: '2(y+3) + y = 15 → 3y = 9 → y = 3, x = 6.' },
      { question: '3 pens and 2 pencils cost ₦500; 1 pen and 2 pencils cost ₦300. Find the cost of each.', answer: 'Subtract: 2 pens = ₦200 ⇒ pen = ₦100; pencil = ₦100.' },
      { question: 'Solve: 4x − y = 11 and 2x + 3y = 1.', answer: 'Scale eq (1) × 3: 12x − 3y = 33. Add eq (2): 14x = 34 ⇒ x = 17/7; substitute into (1): y = 4(17/7) − 11 = 68/7 − 77/7 = −9/7.' },
      { question: 'What does it mean graphically if two linear equations have no solution?', answer: 'Their graphs are parallel straight lines that never intersect.' },
    ],
  },
  {
    id: 'jss3-mathematics-t1-s6',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'mathematics',
    order: 7,
    title: 'Quadratic Equations by Factoring',
    summary: 'Solve ax² + bx + c = 0 using the zero-product principle, handle missing constants/middle terms, and solve area and age word problems.',
    readMinutes: 11,
    notes: [
      'Zero-Product Principle: if A × B = 0, then A = 0 OR B = 0 (or both).',
      'ALWAYS move every term to one side so the right-hand side equals 0 FIRST!',
      'A quadratic equation typically has TWO solutions (roots).',
      'Never divide both sides by x in x² = 5x — you would lose the valid root x = 0!',
      'In real-life word problems (lengths, ages), reject negative solutions that make no physical sense.',
    ],
    introduction:
      'A rectangular garden has area 48 m² and is 2 m longer than it is wide. Writing x(x + 2) = 48 creates a quadratic equation! Moving everything to zero and factorising delivers the exact dimensions cleanly in seconds.',
    definitions: [
      { term: 'Quadratic Equation', meaning: 'An equation reducible to the standard form ax² + bx + c = 0, where a ≠ 0.' },
      { term: 'Roots (Solutions)', meaning: 'The values of x that make a quadratic equation true (usually two distinct values).' },
      { term: 'Zero-Product Principle', meaning: 'If a product of factors equals zero, at least one of those factors must equal zero.' },
    ],
    formulas: [
      { label: 'Standard form', expression: 'ax² + bx + c = 0   (a ≠ 0)', notes: 'Always rearrange into this form BEFORE factorising.' },
      { label: 'Zero-product step', expression: '(x − r₁)(x − r₂) = 0  ⇒  x = r₁ or x = r₂', notes: 'Notice signs flip when solving each bracket!' },
    ],
    sections: [
      {
        heading: 'Three-Step Solving Routine',
        paragraphs: [
          'Step 1: Rearrange so RHS = 0 (e.g., x² = 3x + 10 becomes x² − 3x − 10 = 0). Step 2: Factorise the left side completely. Step 3: Set each factor containing x equal to 0 and solve linearly.'
        ],
      },
      {
        heading: 'Special Trap: Dividing by x Loses x = 0',
        paragraphs: [
          'Consider x² = 7x. A hasty student divides both sides by x to get x = 7—WRONG, incomplete! Instead subtract 7x: x² − 7x = 0 ⇒ x(x − 7) = 0 ⇒ x = 0 OR x = 7. Never divide an equation by an unknown variable!'
        ],
      },
    ],
    typesList: [
      { name: 'Two-Term HCF Type', description: 'ax² + bx = 0 → x(ax + b) = 0.', example: 'x² − 6x = 0 ⇒ x = 0 or x = 6' },
      { name: 'Difference of Squares Type', description: 'x² − k² = 0 → (x−k)(x+k) = 0.', example: 'x² = 49 ⇒ x = ±7' },
      { name: 'Full Trinomial Type', description: 'ax² + bx + c = 0 → two binomial factors.', example: '(x−5)(x+2)=0 ⇒ x = 5 or −2' },
    ],
    characteristics: [
      'Maximum of two roots for any quadratic equation.',
      'Roots flip sign relative to inside the brackets: (x + 4) = 0 gives x = −4.',
      'Reject negative lengths/ages when answering real-life word problems.',
    ],
    advantages: [
      'Fastest, cleanest exact method whenever integer or simple fraction roots exist.',
    ],
    disadvantages: [
      'Only works for factorisable quadratics (others need completing the square or formula).',
    ],
    table: {
      title: 'Quick Factor-to-Root Check',
      headers: ['Factored Equation', 'Set Each = 0', 'Roots'],
      rows: [
        ['(x − 4)(x + 3) = 0', 'x − 4 = 0 or x + 3 = 0', 'x = 4 or −3'],
        ['x(x − 9) = 0', 'x = 0 or x − 9 = 0', 'x = 0 or 9'],
        ['(2x − 1)(x + 5) = 0', '2x − 1 = 0 or x + 5 = 0', 'x = ½ or −5'],
      ],
    },
    diagram: {
      title: 'Quadratic Roots on a Parabola',
      ascii:
`   y
   |\\        /
   | \\      /
   +---*---*----> x   Roots: x = −2 and x = 5
     -2 \\ / 5         (where curve crosses y = 0!)
         V`,
      description: 'The roots of ax² + bx + c = 0 are the exact x-intercepts where the parabolic graph crosses the x-axis.',
    },
    workedExamples: [
      {
        problem: 'Solve x² + x = 20.',
        steps: [
          'Move 20 to LHS: x² + x − 20 = 0.',
          'Factorise: (x + 5)(x − 4) = 0.',
          'Solve each: x + 5 = 0 or x − 4 = 0.',
        ],
        answer: 'x = −5 or x = 4.',
      },
      {
        problem: 'Solve 2x² − 7x + 3 = 0.',
        steps: [
          'ac = 6, b = −7 ⇒ numbers −6 and −1.',
          '2x² − 6x − x + 3 = 0 ⇒ 2x(x − 3) − 1(x − 3) = 0 ⇒ (2x − 1)(x − 3) = 0.',
          'Roots: x = 1/2 or x = 3.',
        ],
        answer: 'x = 1/2 or x = 3.',
      },
      {
        problem: 'A rectangle is 3 cm longer than it is wide and has area 40 cm². Find its dimensions.',
        steps: [
          'Let width = x cm, length = (x + 3) cm.',
          'x(x + 3) = 40 ⇒ x² + 3x − 40 = 0 ⇒ (x + 8)(x − 5) = 0.',
          'x = −8 or x = 5. Reject −8 (length cannot be negative).',
          'Width = 5 cm, Length = 5 + 3 = 8 cm.',
        ],
        answer: 'Width = 5 cm, Length = 8 cm.',
      },
    ],
    keyPoints: [
      'Move everything to ONE side = 0 BEFORE factoring.',
      'Never divide both sides by x (you lose x = 0!).',
      'Watch sign flip when solving each factor bracket.',
      'Reject impossible negative roots in length/age problems.',
    ],
    topicSummary: 'Setting a quadratic to zero and applying the zero-product principle reveals both exact roots quickly and solves real geometry, number, and motion puzzles.',
    practiceQuestions: [
      { question: 'Solve x² − 8x + 15 = 0.', answer: '(x − 3)(x − 5) = 0 ⇒ x = 3 or x = 5.' },
      { question: 'Solve x² = 9x.', answer: 'x² − 9x = 0 ⇒ x(x − 9) = 0 ⇒ x = 0 or x = 9.' },
      { question: 'Solve 4x² − 25 = 0.', answer: '(2x − 5)(2x + 5) = 0 ⇒ x = 2.5 or x = −2.5.' },
      { question: 'Solve 3x² + 7x + 2 = 0.', answer: '(3x + 1)(x + 2) = 0 ⇒ x = −1/3 or x = −2.' },
      { question: 'Form a quadratic equation whose roots are 2 and −6.', answer: '(x − 2)(x + 6) = 0 ⇒ x² + 4x − 12 = 0.' },
      { question: 'The product of two consecutive positive integers is 72. Find the integers.', answer: 'n(n+1) = 72 ⇒ n²+n−72=0 ⇒ (n+9)(n−8)=0 ⇒ 8 and 9.' },
    ],
  },
  {
    id: 'jss3-mathematics-t1-s7',
    classLevel: 'JSS3',
    term: 'First Term',
    subject: 'mathematics',
    order: 8,
    title: 'Direct, Inverse & Joint Variation',
    summary: 'Form connecting equations using the constant of variation k across direct, inverse, joint, and partial variation problems.',
    readMinutes: 11,
    notes: [
      'Direct variation (y ∝ x): y = kx — both rise and fall in the same ratio.',
      'Inverse variation (y ∝ 1/x): y = k / x (so xy = k) — as one rises, the other drops.',
      'Joint variation (y ∝ xz): y = kxz — depends on the product of two or more variables.',
      'Always solve for the constant k FIRST using the given pair of values, write the connecting formula, THEN find the unknown.',
      'Partial variation splits into a fixed part plus a varying part: y = a + bx.',
    ],
    introduction:
      'More hours worked means higher wages (direct variation); more painters on one wall means fewer hours to finish (inverse variation); and electricity bills often mix a fixed standing charge with units used (partial variation). Constants of variation turn all four patterns into clean formulas.',
    definitions: [
      { term: 'Constant of Variation (k)', meaning: 'The fixed non-zero number linking proportional variables inside a variation equation.' },
      { term: 'Direct Variation', meaning: 'Relationship y = kx where dividing y by x always yields the constant k.' },
      { term: 'Inverse Variation', meaning: 'Relationship y = k/x where multiplying x by y always yields the constant k.' },
      { term: 'Joint Variation', meaning: 'Relationship where a quantity varies directly with two or more variables multiplied together (y = kxz).' },
    ],
    formulas: [
      { label: 'Direct', expression: 'y = kx   (k = y / x)', notes: 'Double x ⇒ double y.' },
      { label: 'Inverse', expression: 'y = k / x   (k = xy)', notes: 'Double x ⇒ halve y.' },
      { label: 'Joint', expression: 'y = kxz', notes: 'Can mix direct and inverse too: y = kx / z.' },
      { label: 'Partial', expression: 'y = a + bx', notes: 'Needs TWO pairs of values solved simultaneously to find a and b.' },
    ],
    sections: [
      {
        heading: 'The 3-Step Variation Formula Routine',
        paragraphs: [
          '1) Replace the proportionality symbol ∝ with "= k ×". 2) Substitute the first given set of values to calculate k. 3) Rewrite the explicit law connecting the variables, then plug in the new values to solve what the question asks.'
        ],
      },
      {
        heading: 'Spotting Direct vs Inverse in Word Problems',
        paragraphs: [
          'Ask a quick sanity question: "If I double the number of workers, does the time double or halve?" Time HALVES → inverse variation! "If I double the litres of petrol, does the cost double?" Cost DOUBLES → direct variation!'
        ],
      },
    ],
    typesList: [
      { name: 'Direct (y ∝ x)', description: 'Straight line through the origin.', example: 'Distance ∝ time at constant speed' },
      { name: 'Inverse (y ∝ 1/x)', description: 'Product stays constant; curve never touches axes.', example: 'Workers × days = constant job' },
      { name: 'Joint (y ∝ xz)', description: 'Varies with product of multiple factors.', example: 'Simple interest I ∝ PRT' },
      { name: 'Partial (y = a + bx)', description: 'Fixed base fee + variable rate.', example: 'Catering bill = hall rent + per-plate cost' },
    ],
    characteristics: [
      'Direct graphs pass straight through (0, 0).',
      'Always find k first — never jump straight to guessing ratios on square/cube variations.',
      'Pay close attention to wording: "square of x" means x², "square root" means √x.',
    ],
    advantages: [
      'Unifies physics formulas (F = ma, P = F/A, Ohm’s law) and everyday cost planning.',
    ],
    disadvantages: [
      'Misreading "inverse" vs "direct" or forgetting "square" flips answers completely.',
    ],
    table: {
      title: 'Variation Statements Translated to Equations',
      headers: ['English Statement', 'Equation', 'Find k Formula'],
      rows: [
        ['y varies directly as x', 'y = kx', 'k = y / x'],
        ['y varies directly as x²', 'y = kx²', 'k = y / x²'],
        ['y varies inversely as x', 'y = k / x', 'k = xy'],
        ['y varies jointly as x and √z', 'y = kx√z', 'k = y / (x√z)'],
      ],
    },
    diagram: {
      title: 'Direct vs Inverse Variation Graphs',
      ascii:
`   Direct (y = kx)           Inverse (y = k/x)
   y  /                      y  \\
     /                           \\
    /                             \\____
   +-----> x                     +------> x
   Straight through (0,0)        Smooth hyperbola`,
      description: 'Direct variation grows linearly from the origin, while inverse variation curves downward smoothly as x rises.',
    },
    workedExamples: [
      {
        problem: 'y varies inversely as x, and y = 6 when x = 4. Find (a) the law connecting y and x, and (b) y when x = 8.',
        steps: [
          'Write y = k / x.',
          'Substitute (4, 6): 6 = k / 4 ⇒ k = 24.',
          '(a) Law: y = 24 / x.',
          '(b) When x = 8: y = 24 / 8 = 3.',
        ],
        answer: '(a) y = 24/x; (b) y = 3.',
      },
      {
        problem: 'P varies directly as the square of q. If P = 45 when q = 3, find P when q = 5.',
        steps: [
          'Write P = kq².',
          'Substitute: 45 = k(3²) = 9k ⇒ k = 5.',
          'Law: P = 5q². When q = 5: P = 5 × 25 = 125.',
        ],
        answer: 'P = 125.',
      },
      {
        problem: '6 men take 10 days to dig a trench. How many days will 15 men take at the same rate?',
        steps: [
          'More men ⇒ fewer days (inverse): D = k / M.',
          'k = 6 × 10 = 60 man-days.',
          'For 15 men: D = 60 / 15 = 4 days.',
        ],
        answer: '4 days.',
      },
    ],
    keyPoints: [
      'Direct: y = kx; Inverse: y = k/x; Joint: y = kxz; Partial: y = a + bx.',
      'Step 1: Find k. Step 2: Write law. Step 3: Solve new unknown.',
      'Always read carefully for words like "square", "cube", or "square root".',
    ],
    topicSummary: 'Variation expresses proportional relationships using a single constant k, letting you model direct growth, inverse work-sharing, joint physics rules, and fixed-plus-variable costs effortlessly.',
    practiceQuestions: [
      { question: 'If y ∝ x and y = 14 when x = 2, find y when x = 9.', answer: 'k = 7 ⇒ y = 7 × 9 = 63.' },
      { question: 'If y varies inversely as x and y = 12 when x = 3, find x when y = 9.', answer: 'k = 36 ⇒ x = 36 / 9 = 4.' },
      { question: 'A varies jointly as b and c. If A = 30 when b = 2, c = 5, find A when b = 4, c = 3.', answer: 'k = 30/10 = 3 ⇒ A = 3×4×3 = 36.' },
      { question: 'y varies directly as √x. If y = 10 when x = 25, find y when x = 16.', answer: '10 = 5k ⇒ k = 2 ⇒ y = 2 × √16 = 8.' },
      { question: '4 taps fill a tank in 12 hours. How long will 6 identical taps take?', answer: 'k = 48 tap-hours ⇒ 48 / 6 = 8 hours.' },
      { question: 'y is partly constant and partly varies as x. Write its general equation.', answer: 'y = a + bx (where a and b are constants).' },
    ],
  },
];
