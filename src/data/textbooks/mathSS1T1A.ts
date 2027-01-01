import type { LessonTopic } from '../../types';

export const MATH_SS1_T1A_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-mathematics-t1-s1',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'mathematics',
    order: 1,
    title: 'Number Bases & Binary Arithmetic',
    summary:
      'Understanding place value across decimal, binary, and octal systems, converting between bases, and performing addition, subtraction, and multiplication in base two.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Human beings count in base ten (decimal) primarily because we have ten fingers. Computers and digital processors, however, operate using base two (binary) with voltages representing 0 and 1. Mastering number bases deepens your grasp of place value, exponents, and modular arithmetic, essential for both pure mathematics and computer science.',
    definitions: [
      {
        term: 'Base (Radix)',
        meaning: 'The number of unique digits, including zero, used to represent numbers in a positional numeral system.'
      },
      {
        term: 'Binary System (Base 2)',
        meaning: 'A positional numeral system using only two digits, 0 and 1, where each place value is a power of 2.'
      },
      {
        term: 'Decimal System (Base 10)',
        meaning: 'Our standard everyday numeral system using digits 0 through 9 based on powers of 10.'
      },
      {
        term: 'Place Value',
        meaning: 'The value represented by a digit based on its position within a number (e.g., 2³, 2², 2¹, 2⁰).'
      },
      {
        term: 'Base Conversion',
        meaning: 'The process of rewriting a numerical value from one radix to another while preserving its total magnitude.'
      }
    ],
    formulas: [
      {
        label: 'Positional Expansion Formula',
        expression: 'n = aₖbᵏ + aₖ₋₁bᵏ⁻¹ + ... + a₁b¹ + a₀b⁰',
        notes: 'Represents a number in base b where digits are aᵢ and powers represent positional value.'
      },
      {
        label: 'Binary Addition Rules',
        expression: '0+0=0, 0+1=1, 1+0=1, 1+1=10 (write 0, carry 1), 1+1+1=11 (write 1, carry 1)',
        notes: 'Fundamental rules for carrying over in base 2 arithmetic.'
      }
    ],
    sections: [
      {
        heading: 'Converting Between Base 10 and Other Bases',
        paragraphs: [
          'To convert any number from base b to base 10, expand each digit by its corresponding power of b. For instance, evaluating 1011₂ in base 10 gives 1·2³ + 0·2² + 1·2¹ + 1·2⁰ = 8 + 0 + 2 + 1 = 11₁₀.',
          'Conversely, to convert from base 10 to another base b, perform successive division by b, recording remainders from bottom to top. For example, converting 37₁₀ to binary: 37÷2=18 R1, 18÷2=9 R0, 9÷2=4 R1, 4÷2=2 R0, 2÷2=1 R0, 1÷2=0 R1. Reading remainders upward yields 100101₂.'
        ]
      },
      {
        heading: 'Arithmetic Operations in Binary',
        paragraphs: [
          'Binary addition follows standard column addition with base-2 regrouping. When adding 110₂ and 101₂, column 1 (right) gives 0+1=1; column 2 gives 1+0=1; column 3 gives 1+1=10 (write 0, carry 1). Thus 110₂ + 101₂ = 1011₂.',
          'Binary subtraction uses borrowing where borrowing 1 from a column contributes 2 to the immediate right column, exactly analogous to borrowing 10 in base 10.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Binary (Base 2)',
        description: 'Uses digits 0 and 1; foundational for digital computing and logic.',
        example: '10110₂'
      },
      {
        name: 'Octal (Base 8)',
        description: 'Uses digits 0 through 7; compact representation of binary groups of three.',
        example: '578'
      },
      {
        name: 'Hexadecimal (Base 16)',
        description: 'Uses digits 0-9 and letters A-F representing 10-15.',
        example: '2B16'
      }
    ],
    characteristics: [
      'Higher bases use fewer digits to represent large numerical values.',
      'Every positive integer has a unique representation in any given base b ≥ 2.',
      'Fractions can also be represented in non-decimal bases using negative powers of the radix.'
    ],
    advantages: [
      'Binary arithmetic simplifies electronic circuit design and digital data transmission.',
      'Understanding number bases builds robust algebraic reasoning and number sense.'
    ],
    disadvantages: [
      'Binary representations become extremely long and cumbersome for humans to read without grouping into octal or hex.',
      'Arithmetic across mixed bases requires careful conversion steps.'
    ],
    table: {
      title: 'Counting Equivalents Across Bases 2, 8, 10, and 16',
      headers: ['Binary (Base 2)', 'Octal (Base 8)', 'Decimal (Base 10)', 'Hexadecimal (Base 16)'],
      rows: [
        ['1', '1', '1', '1'],
        ['10', '2', '2', '2'],
        ['1010', '12', '10', 'A'],
        ['1111', '17', '15', 'F'],
        ['10000', '20', '16', '10']
      ]
    },
    diagram: {
      title: 'Place Value Scaling in Base 2 vs Base 10',
      ascii:
        'Base 10: [10³=1000] [10²=100] [10¹=10] [10⁰=1]\n' +
        'Base 2 : [ 2³=8   ] [ 2²=4  ] [ 2¹=2  ] [ 2⁰=1 ]',
      description: 'Comparing exponential place value columns between decimal and binary systems.'
    },
    workedExamples: [
      {
        problem: 'Convert 45₁₀ to binary (base 2).',
        steps: [
          'Divide 45 by 2: Quotient = 22, Remainder = 1',
          'Divide 22 by 2: Quotient = 11, Remainder = 0',
          'Divide 11 by 2: Quotient = 5, Remainder = 1',
          'Divide 5 by 2: Quotient = 2, Remainder = 1',
          'Divide 2 by 2: Quotient = 1, Remainder = 0',
          'Divide 1 by 2: Quotient = 0, Remainder = 1',
          'Read remainders from bottom to top: 101101₂'
        ],
        answer: '45₁₀ = 101101₂'
      },
      {
        problem: 'Evaluate 1101₂ + 1011₂ in base 2.',
        steps: [
          'Align columns:  1 1 0 1\n              + 1 0 1 1',
          'Rightmost column: 1 + 1 = 10 (write 0, carry 1)',
          'Second column: 0 + 1 + 1(carry) = 10 (write 0, carry 1)',
          'Third column: 1 + 0 + 1(carry) = 10 (write 0, carry 1)',
          'Fourth column: 1 + 1 + 1(carry) = 11 (write 1, carry 1)',
          'Final result: 11000₂'
        ],
        answer: '1101₂ + 1011₂ = 11000₂'
      }
    ],
    keyPoints: [
      'Place values in base b grow as powers of b: b⁰, b¹, b², b³...',
      'To convert base 10 to base b, use successive division by b and record remainders bottom-to-top.',
      'Binary arithmetic obeys the same positional rules as decimal arithmetic with base-2 carrying and borrowing.'
    ],
    topicSummary:
      'Number bases extend our understanding of place value beyond decimal, enabling seamless conversion and arithmetic in binary, octal, and hexadecimal systems.',
    practiceQuestions: [
      { question: 'Convert 11011₂ to base 10.', answer: '27', explanation: '16 + 8 + 0 + 2 + 1 = 27.' },
      { question: 'Convert 54₁₀ to binary.', answer: '110110₂', explanation: '32 + 16 + 0 + 4 + 2 + 0 = 54.' },
      { question: 'Evaluate 1011₂ × 10₂.', answer: '10110₂', explanation: 'Multiplying by 10₂ shifts digits left by one place value.' },
      { question: 'What is the largest digit in base 5?', answer: '4', explanation: 'Base b uses digits from 0 to b − 1.' },
      { question: 'Convert 23₁₀ to base 4.', answer: '113₄', explanation: '23 = 1(16) + 1(4) + 3(1).' },
      { question: 'Evaluate 111₂ + 11₂ in base 2.', answer: '1010₂', explanation: '7 + 3 = 10₁₀ = 1010₂.' }
    ]
  },
  {
    id: 'ss1-mathematics-t1-s2',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'mathematics',
    order: 2,
    title: 'Indices & Standard Form',
    summary: 'Mastering the laws of indices (multiplication, division, power, negative, and fractional exponents) and expressing very large or small numbers in standard scientific notation.',
    readMinutes: 15,
    notes: [],
    introduction:
      'In scientific and mathematical work, numbers can be exceptionally large (like the speed of light or astronomical distances) or extremely small (like atomic radii). Indices (exponents) provide a compact shorthand for repeated multiplication, while standard form expresses any number as a product of a coefficient between 1 and 10 and a power of 10. Mastering index laws is essential for simplifying algebraic expressions and solving exponential equations.',
    definitions: [
      {
        term: 'Index / Exponent',
        meaning: 'A superscript number indicating how many times a base number is multiplied by itself.'
      },
      {
        term: 'Base',
        meaning: 'The number being multiplied repeatedly according to the index.'
      },
      {
        term: 'Standard Form (Scientific Notation)',
        meaning: 'Expressing a number in the form A × 10ⁿ, where 1 ≤ |A| < 10 and n is an integer.'
      },
      {
        term: 'Fractional Index',
        meaning: 'An index expressed as a fraction, representing roots (e.g., x^(1/2) = √x).'
      },
      {
        term: 'Negative Index',
        meaning: 'An index indicating a reciprocal (e.g., x⁻ⁿ = 1/xⁿ).'
      }
    ],
    formulas: [
      {
        label: 'Laws of Indices',
        expression: 'aᵐ · aⁿ = aᵐ⁺ⁿ  |  aᵐ / aⁿ = aᵐ⁻ⁿ  |  (aᵐ)ⁿ = aᵐⁿ  |  a⁰ = 1  |  a⁻ⁿ = 1/aⁿ  |  a^(1/n) = ⁿ√a',
        notes: 'Fundamental algebraic identities governing exponents.'
      },
      {
        label: 'Standard Form Format',
        expression: 'N = A × 10ⁿ where 1 ≤ A < 10, n ∈ ℤ',
        notes: 'Standard scientific notation convention.'
      }
    ],
    sections: [
      {
        heading: 'The Laws of Indices and Their Proofs',
        paragraphs: [
          'The fundamental laws of indices derive directly from the definition of repeated multiplication. When multiplying terms with the same base, exponents add because a³ · a² = (a·a·a) · (a·a) = a⁵. When dividing, exponents subtract due to cancellation.',
          'Negative and zero indices extend this pattern logically: any non-zero number to the power of zero equals 1 because aᵐ / aᵐ = aᵐ⁻ᵐ = a⁰, but dividing a number by itself always gives 1.'
        ]
      },
      {
        heading: 'Standard Form and Engineering Calculations',
        paragraphs: [
          'Standard form simplifies computations with extreme numbers. For instance, 45,000,000 becomes 4.5 × 10⁷, while 0.00032 becomes 3.2 × 10⁻⁴.',
          'When multiplying or dividing numbers in standard form, separate the decimal coefficients from the powers of 10: (2 × 10³) × (4 × 10⁵) = (2 × 4) × (10³⁺⁵) = 8 × 10⁸.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Positive Integer Indices',
        description: 'Standard repeated multiplication.',
        example: '2⁴ = 16'
      },
      {
        name: 'Fractional Indices',
        description: 'Represents roots and radicals.',
        example: '27^(2/3) = (∛27)² = 9'
      },
      {
        name: 'Standard Form',
        description: 'Scientific notation for orders of magnitude.',
        example: '6.02 × 10²³'
      }
    ],
    characteristics: [
      'Bases must be identical when applying multiplication or division index laws.',
      'Any non-zero number raised to power 0 is identically 1.',
      'Standard form always positions the decimal point immediately after the first non-zero digit.'
    ],
    advantages: [
      'Index laws transform complex multiplication and division into simpler addition and subtraction of exponents.',
      'Standard form prevents place-value transcription errors with very large or microscopic numbers.'
    ],
    disadvantages: [
      'Index laws cannot be applied directly across addition or subtraction (e.g., 2³ + 2² ≠ 2⁵).',
      'Misplacing decimal signs in standard form alters values by factors of 10.'
    ],
    table: {
      title: 'Summary of Index Laws',
      headers: ['Law Name', 'Algebraic Rule', 'Numerical Example'],
      rows: [
        ['Multiplication', 'aᵐ · aⁿ = aᵐ⁺ⁿ', '2³ · 2⁴ = 2⁷ = 128'],
        ['Division', 'aᵐ / aⁿ = aᵐ⁻ⁿ', '5⁶ / 5⁴ = 5² = 25'],
        ['Power of a Power', '(aᵐ)ⁿ = aᵐⁿ', '(3²)³ = 3⁶ = 729'],
        ['Negative Index', 'a⁻ⁿ = 1/aⁿ', '2⁻³ = 1/8'],
        ['Fractional Index', 'a^(1/n) = ⁿ√a', '8^(1/3) = 2']
      ]
    },
    diagram: {
      title: 'Anatomy of an Exponential Term',
      ascii:
        '   Index / Exponent ──►  ⁿ\n' +
        '                       a  ◄── Base\n' +
        '      (Meaning: a multiplied by itself n times)',
      description: 'Identifying base and exponent in exponential notation.'
    },
    workedExamples: [
      {
        problem: 'Simplify (8x⁶)^(2/3)',
        steps: [
          'Apply power to coefficient and variable: 8^(2/3) · (x⁶)^(2/3)',
          'Evaluate cube root of 8 squared: (∛8)² = 2² = 4',
          'Multiply exponents for x: 6 × (2/3) = 4',
          'Combine results: 4x⁴'
        ],
        answer: '4x⁴'
      },
      {
        problem: 'Evaluate (3.2 × 10⁵) × (5.0 × 10⁻²) in standard form.',
        steps: [
          'Group coefficients and powers of 10: (3.2 × 5.0) × (10⁵ × 10⁻²)',
          'Multiply coefficients: 3.2 × 5.0 = 16.0',
          'Add exponents: 10⁵⁺⁽⁻²⁾ = 10³',
          'Combine: 16.0 × 10³',
          'Adjust coefficient to standard form (1 ≤ A < 10): 1.6 × 10¹ × 10³ = 1.6 × 10⁴'
        ],
        answer: '1.6 × 10⁴'
      }
    ],
    keyPoints: [
      'Multiply same bases by adding exponents: aᵐ · aⁿ = aᵐ⁺ⁿ.',
      'Negative exponents indicate reciprocals: a⁻ⁿ = 1/aⁿ.',
      'Standard form requires the coefficient A to satisfy 1 ≤ |A| < 10.'
    ],
    topicSummary:
      'Indices and standard form provide powerful algebraic shortcuts for handling powers and simplifying calculations involving extreme magnitudes.',
    practiceQuestions: [
      { question: 'Simplify 32^(3/5)', answer: '8', explanation: '(∛32)³ = 2³ = 8.' },
      { question: 'Evaluate (2³ × 2⁵) / 2⁴', answer: '16', explanation: '2⁸ / 2⁴ = 2⁴ = 16.' },
      { question: 'Express 0.000456 in standard form.', answer: '4.56 × 10⁻⁴', explanation: 'Move decimal 4 places to the right.' },
      { question: 'Simplify (x⁻²y³)³', answer: 'y⁹ / x⁶', explanation: 'x⁻⁶y⁹ = y⁹/x⁶.' },
      { question: 'Evaluate (4 × 10⁶) ÷ (8 × 10²)', answer: '5 × 10³', explanation: '0.5 × 10⁴ = 5 × 10³.' },
      { question: 'Solve 2ˣ = 32', answer: '5', explanation: '32 = 2⁵, so x = 5.' }
    ]
  },
  {
    id: 'ss1-mathematics-t1-s3',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'mathematics',
    order: 3,
    title: 'Logarithms: Laws & Calculations',
    summary: 'Understanding logarithms as inverse operations of indices, mastering the laws of logarithms (product, quotient, power), and solving basic logarithmic equations.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Logarithms answer the fundamental question: "To what power must I raise a given base to obtain a specific number?" Developed by John Napier to simplify astronomical calculations, logarithms convert grueling multiplication and division into simpler addition and subtraction. They are indispensable in calculus, chemistry (pH scales), seismology (Richter scale), and finance.',
    definitions: [
      {
        term: 'Logarithm',
        meaning: 'The exponent to which a fixed base must be raised to produce a given number.'
      },
      {
        term: 'Common Logarithm',
        meaning: 'A logarithm with base 10, often written simply as log(x).'
      },
      {
        term: 'Natural Logarithm',
        meaning: 'A logarithm with base e (Euler’s number ≈ 2.71828), written as ln(x).'
      },
      {
        term: 'Antilogarithm',
        meaning: 'The inverse operation of finding a number given its logarithm.'
      },
      {
        term: 'Logarithmic Identity',
        meaning: 'Fundamental relations connecting index notation to logarithmic form.'
      }
    ],
    formulas: [
      {
        label: 'Logarithmic-Exponential Equivalence',
        expression: 'y = bˣ  ⟺  log_b(y) = x',
        notes: 'Translates between index form and logarithmic form.'
      },
      {
        label: 'Laws of Logarithms',
        expression: 'log(xy) = log x + log y  |  log(x/y) = log x − log y  |  log(xⁿ) = n log x  |  log_b(b) = 1  |  log_b(1) = 0',
        notes: 'Applies across any valid base b > 0, b ≠ 1.'
      }
    ],
    sections: [
      {
        heading: 'Connecting Indices to Logarithms',
        paragraphs: [
          'Every index statement has an equivalent logarithmic form. Since 2³ = 8, in logarithmic notation we write log₂(8) = 3. The base of the exponent remains the base of the logarithm, the exponent becomes the output, and the evaluated power becomes the input.',
          'Because logarithms are exponents, their laws mirror the laws of indices: multiplication inside a log becomes addition of logs, division becomes subtraction, and exponents become multipliers.'
        ]
      },
      {
        heading: 'Solving Logarithmic Equations',
        paragraphs: [
          'To solve equations containing logarithms, use the laws of logarithms to condense multiple logarithmic terms into a single expression, then convert the logarithmic equation back into exponential form.',
          'For example, solving log₂(x) + log₂(x − 2) = 3 gives log₂[x(x − 2)] = 3, which translates to x(x − 2) = 2³ = 8, yielding the quadratic equation x² − 2x − 8 = 0 with solutions x = 4 and x = −2 (rejecting x = −2 since logs of negative numbers are undefined).'
        ]
      }
    ],
    typesList: [
      {
        name: 'Common Logarithms (Base 10)',
        description: 'Standard base for manual calculations and engineering tables.',
        example: 'log₁₀(1000) = 3'
      },
      {
        name: 'Natural Logarithms (Base e)',
        description: 'Calculus and continuous growth models.',
        example: 'ln(e⁵) = 5'
      },
      {
        name: 'General Base Logarithms',
        description: 'Logarithms with arbitrary positive bases b ≠ 1.',
        example: 'log₃(81) = 4'
      }
    ],
    characteristics: [
      'Logarithms are only defined for positive arguments (x > 0) and positive bases (b > 0, b ≠ 1).',
      'The logarithm of 1 in any valid base is always 0.',
      'The logarithm of the base itself is always 1.'
    ],
    advantages: [
      'Logarithms linearize exponential data, making graphical analysis straightforward.',
      'Complex multiplication and division simplify to linear addition and subtraction.'
    ],
    disadvantages: [
      'Logarithms of zero or negative numbers produce undefined real results.',
      'Extraneous roots frequently appear when solving logarithmic equations and must be checked.'
    ],
    table: {
      title: 'Comparison of Index and Logarithmic Properties',
      headers: ['Property', 'Index Form', 'Logarithmic Form'],
      rows: [
        ['Multiplication', 'bᵐ · bⁿ = bᵐ⁺ⁿ', 'log_b(xy) = log_b(x) + log_b(y)'],
        ['Division', 'bᵐ / bⁿ = bᵐ⁻ⁿ', 'log_b(x/y) = log_b(x) − log_b(y)'],
        ['Power', '(bᵐ)ⁿ = bᵐⁿ', 'log_b(xⁿ) = n · log_b(x)'],
        ['Identity', 'b¹ = b', 'log_b(b) = 1'],
        ['Zero Power', 'b⁰ = 1', 'log_b(1) = 0']
      ]
    },
    diagram: {
      title: 'The Circular Conversion Path for Logarithms',
      ascii:
        '   Exponential Form        Logarithmic Form\n' +
        '       bˣ = y   ◄───────►   log_b(y) = x',
      description: 'Translating seamlessly between exponential and logarithmic representations.'
    },
    workedExamples: [
      {
        problem: 'Simplify log₁₀(25) + 2 log₁₀(2) − log₁₀(10)',
        steps: [
          'Apply power law to second term: log₁₀(25) + log₁₀(2²) − log₁₀(10)',
          'Evaluate 2² = 4: log₁₀(25) + log₁₀(4) − log₁₀(10)',
          'Apply product law for addition: log₁₀(25 × 4) − log₁₀(10) = log₁₀(100) − log₁₀(10)',
          'Apply quotient law for subtraction: log₁₀(100 / 10) = log₁₀(10)',
          'Evaluate log₁₀(10) = 1'
        ],
        answer: '1'
      },
      {
        problem: 'Solve for x: log₃(x + 5) + log₃(x − 1) = 3',
        steps: [
          'Combine logs using product law: log₃[(x + 5)(x − 1)] = 3',
          'Convert to exponential form: (x + 5)(x − 1) = 3³ = 27',
          'Expand brackets: x² + 4x − 5 = 27',
          'Rearrange into standard quadratic form: x² + 4x − 32 = 0',
          'Factorize: (x + 8)(x − 4) = 0',
          'Roots: x = −8 or x = 4. Test domain: x + 5 > 0 ⇒ x > −5. Reject x = −8.'
        ],
        answer: 'x = 4'
      }
    ],
    keyPoints: [
      'y = bˣ is identical to log_b(y) = x.',
      'Addition of logs equals log of product; subtraction equals log of quotient.',
      'Always verify logarithmic equation solutions against domain restrictions (arguments must be > 0).'
    ],
    topicSummary:
      'Logarithms invert exponential growth, providing essential laws that simplify algebraic calculation and solve exponential equations.',
    practiceQuestions: [
      { question: 'Evaluate log₂(32)', answer: '5', explanation: '2⁵ = 32.' },
      { question: 'Simplify log₁₀(500) − log₁₀(5)', answer: '2', explanation: 'log₁₀(500/5) = log₁₀(100) = 2.' },
      { question: 'Solve for x: log₄(x) = 3', answer: '64', explanation: 'x = 4³ = 64.' },
      { question: 'Evaluate log₃(1/81)', answer: '-4', explanation: '3⁻⁴ = 1/81.' },
      { question: 'Solve for x: 2ˣ = 14 (to 2 decimal places)', answer: '3.81', explanation: 'x = log₂(14) = log₁₀(14)/log₁₀(2) ≈ 3.81.' },
      { question: 'Simplify 3 log₂(2) + log₂(8)', answer: '6', explanation: '3(1) + 3 = 6.' }
    ]
  },
  {
    id: 'ss1-mathematics-t1-s4',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'mathematics',
    order: 4,
    title: 'Sets & Venn Diagrams',
    summary: 'Mastering set notation, subsets, universal sets, set operations (union, intersection, complement, difference), and solving 2-set and 3-set word problems using Venn diagrams.',
    readMinutes: 15,
    notes: [],
    introduction:
      'A set is a well-defined collection of distinct objects, known as elements or members. Set theory, pioneered by Georg Cantor, forms the rigorous foundational language of all modern mathematics, logic, probability, and database querying. Venn diagrams provide an intuitive geometric visualization tool for analyzing relationships and intersections among multiple overlapping groups.',
    definitions: [
      {
        term: 'Set',
        meaning: 'A well-defined collection of distinct objects.'
      },
      {
        term: 'Universal Set (U)',
        meaning: 'The overarching set containing all possible elements under consideration for a given problem.'
      },
      {
        term: 'Subset (A ⊆ B)',
        meaning: 'A set A whose every element is also contained within set B.'
      },
      {
        term: 'Intersection (A ∩ B)',
        meaning: 'The set of all elements belonging to both set A and set B.'
      },
      {
        term: 'Union (A ∪ B)',
        meaning: 'The set of all elements belonging to set A, set B, or both.'
      }
    ],
    formulas: [
      {
        label: 'Cardinality Formula for Two Sets',
        expression: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)',
        notes: 'Subtracts the intersection once to prevent double-counting overlapping elements.'
      },
      {
        label: 'Complement Cardinality',
        expression: 'n(A′) = n(U) − n(A)',
        notes: 'Elements in the universal set that do not belong to set A.'
      },
      {
        label: 'Three-Set Cardinality Formula',
        expression: 'n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C)',
        notes: 'Inclusion-exclusion principle for three intersecting sets.'
      }
    ],
    sections: [
      {
        heading: 'Set Operations and Venn Diagram Regions',
        paragraphs: [
          'Sets can be specified using listing roster notation {2, 3, 5, 7} or set-builder notation {x | x is a prime number < 10}.',
          'Venn diagrams represent universal sets as rectangles and subsets as overlapping circles. The union (A ∪ B) shades both circles entirely; the intersection (A ∩ B) shades only the overlapping lens region; the complement (A′) shades everything outside circle A.'
        ]
      },
      {
        heading: 'Solving Practical Word Problems',
        paragraphs: [
          'When tackling survey problems (e.g., students taking Mathematics, Physics, or both), always work from the innermost intersection (all three subjects) outward to the exclusive regions.',
          'Using the cardinal formula n(A ∪ B) = n(A) + n(B) − n(A ∩ B), if 30 students study Maths, 25 study Physics, and 10 study both, the total number studying at least one subject is 30 + 25 − 10 = 45.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Finite vs Infinite Sets',
        description: 'Sets with countable elements versus unbounded collections.',
        example: 'Finite: {days of week}; Infinite: {natural numbers}'
      },
      {
        name: 'Empty (Null) Set (∅)',
        description: 'A set containing zero elements.',
        example: '{x ∈ ℝ | x² = −1}'
      },
      {
        name: 'Disjoint Sets',
        description: 'Sets with zero elements in common (A ∩ B = ∅).',
        example: 'Even numbers and odd numbers'
      }
    ],
    characteristics: [
      'Order of elements within a set does not matter ({1, 2} is identical to {2, 1}).',
      'Duplicate elements are not listed multiple times in standard set notation.',
      'The empty set is a subset of every set.'
    ],
    advantages: [
      'Venn diagrams transform complex word problems into clear visual arithmetic puzzles.',
      'Set theory establishes rigorous logical foundations for probability and discrete mathematics.'
    ],
    disadvantages: [
      'Venn diagrams become cumbersome and overlapping when tracking more than four distinct sets.',
      'Ambiguous wording in survey problems can lead to misinterpreting "only A" versus "A".'
    ],
    table: {
      title: 'Core Set Operations & Symbols',
      headers: ['Operation', 'Symbol', 'Venn Description', 'Set-Builder Definition'],
      rows: [
        ['Union', 'A ∪ B', 'Everything in A or B', '{x | x ∈ A or x ∈ B}'],
        ['Intersection', 'A ∩ B', 'Overlap region of A and B', '{x | x ∈ A and x ∈ B}'],
        ['Complement', 'A′', 'Outside circle A in U', '{x | x ∈ U and x ∉ A}'],
        ['Difference', 'A \\ B', 'In A but not in B', '{x | x ∈ A and x ∉ B}']
      ]
    },
    diagram: {
      title: 'Two-Set Venn Diagram Intersections',
      ascii:
        '   U ────────────────────────┐\n' +
        '   │    [A]       [B]        │\n' +
        '   │   ┌───┐     ┌───┐       │\n' +
        '   │   │   │∩(A∩B)│  │       │\n' +
        '   │   └───┘     └───┘       │\n' +
        '   └─────────────────────────┘',
      description: 'Geometric layout of two intersecting sets inside universal set U.'
    },
    workedExamples: [
      {
        problem: 'In a class of 50 students, 35 play football (F), 25 play basketball (B), and 5 play neither. Find how many play both.',
        steps: [
          'Find total students playing at least one game: n(U) − n(Neither) = 50 − 5 = 45.',
          'Apply 2-set formula: n(F ∪ B) = n(F) + n(B) − n(F ∩ B)',
          'Substitute values: 45 = 35 + 25 − n(F ∩ B)',
          'Simplify: 45 = 60 − n(F ∩ B)',
          'Solve for intersection: n(F ∩ B) = 60 − 45 = 15'
        ],
        answer: '15 students play both football and basketball.'
      },
      {
        problem: 'Given U = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}, A = {2, 3, 5, 7}, B = {1, 3, 5, 7, 9}. Find (A ∪ B)′.',
        steps: [
          'Find union A ∪ B: combine all unique elements from A and B → {1, 2, 3, 5, 7, 9}',
          'Find complement (A ∪ B)′: select elements in U not present in {1, 2, 3, 5, 7, 9}',
          'Remaining elements in U: {4, 6, 8, 10}'
        ],
        answer: '{4, 6, 8, 10}'
      }
    ],
    keyPoints: [
      'n(A ∪ B) = n(A) + n(B) − n(A ∩ B) prevents double-counting intersection overlap.',
      'Venn diagrams organize survey data by working outward from innermost intersections.',
      'Complement A′ contains all elements in U not in A.'
    ],
    topicSummary:
      'Sets and Venn diagrams provide powerful organizational tools for classifying data and solving complex logical grouping problems.',
    practiceQuestions: [
      { question: 'If n(A) = 18, n(B) = 22, and n(A ∪ B) = 35, find n(A ∩ B).', answer: '5', explanation: '18 + 22 − 35 = 5.' },
      { question: 'If U has 50 elements and set X has 32 elements, find n(X′).', answer: '18', explanation: '50 − 32 = 18.' },
      { question: 'If P = {prime numbers < 10}, list P in roster form.', answer: '{2, 3, 5, 7}', explanation: 'Primes under 10 are 2, 3, 5, 7.' },
      { question: 'What is the intersection of {1, 2, 3} and {3, 4, 5}?', answer: '{3}', explanation: '3 is the only common element.' },
      { question: 'If n(A) = 12, n(B) = 15, and sets are disjoint, find n(A ∪ B).', answer: '27', explanation: 'Disjoint means intersection is 0; 12 + 15 = 27.' },
      { question: 'If A ⊆ B, what is A ∩ B?', answer: 'A', explanation: 'All elements of A are inside B.' }
    ]
  }
];
