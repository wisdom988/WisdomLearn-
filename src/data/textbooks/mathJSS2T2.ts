import type {LessonTopic} from '../../types';

export const MATH_JSS2_T2_TOPICS: LessonTopic[] = [
  {
    id: 'jss2-mathematics-t2-s1',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 1,
    title: 'Algebraic Expansion & Brackets',
    summary: 'Expanding single brackets, minus-sign brackets, and double brackets (FOIL), collecting like terms, and expanding squares (a ± b)².',
    readMinutes: 12,
    notes: [
      '**Distributive Law**: **a(b + c) = ab + ac** — multiply **EVERY** term inside the bracket.',
      'Watch **negative signs**: **−(x − 4) = −x + 4** (minus × minus = **PLUS**!).',
      '**Double brackets (FOIL)**: **First, Outer, Inner, Last**, then collect like terms.',
    ],
    introduction:
      'Think of brackets like a sealed parcel holding several terms: the multiplier standing outside must visit **every single term inside**. Mastering clean bracket expansion clears the path to factorization, equations, and SS1 algebra!',
    definitions: [
      {term: 'Expand', meaning: 'Remove brackets by **multiplying** each term inside by the factor outside.'},
      {term: 'Like Terms', meaning: 'Terms sharing the **exact same variable and power** (e.g. `5x` and `−2x`, NOT `5x` and `5x²`).'},
      {term: 'FOIL', meaning: 'Order for expanding two binomials: **First, Outer, Inner, Last**.'},
    ],
    formulas: [
      {label: 'Single Bracket', expression: 'a(b + c) = ab + ac   |   −a(b − c) = −ab + ac', notes: 'Careful with **negative sign flips**!'},
      {label: 'Binomial Expansion', expression: '(x + a)(x + b) = x² + (a + b)x + ab', notes: 'Special squares: **(x + y)² = x² + 2xy + y²**; **(x − y)(x + y) = x² − y²**.'},
    ],
    sections: [
      {
        heading: 'The Classic Minus-Bracket Trap',
        paragraphs: [
          'In **5 − 2(x − 3)**, NEVER subtract 5 − 2 first! Expand **−2(x − 3) = −2x + 6**, then simplify **5 − 2x + 6 = 11 − 2x**.',
        ],
      },
      {
        heading: 'Never Forget the Middle Term of (x + 3)²',
        paragraphs: [
          '**(x + 3)² ≠ x² + 9**! Write **(x + 3)(x + 3) = x² + 3x + 3x + 9 = x² + 6x + 9**.',
        ],
      },
    ],
    typesList: [
      {name: 'Single Bracket', description: 'One term multiplies a group.', example: '3x(2x − 5) = 6x² − 15x.'},
      {name: 'Two Brackets (Double)', description: 'FOIL expansion + collect like terms.', example: '(x + 4)(x − 2) = x² + 2x − 8.'},
      {name: 'Difference of Squares', description: 'Middle terms cancel cleanly.', example: '(x + 5)(x − 5) = x² − 25.'},
    ],
    characteristics: [
      'Sign rule: **(+)×(+) = +**, **(−)×(−) = +**, **(+)×(−) = −**.',
      'Only **like terms** combine after expansion.',
      'Test your expansion by plugging in **x = 2** into both original and expanded forms!',
    ],
    advantages: [
      'Turns complex expressions into clean standard polynomials ready for simplifying or solving.',
    ],
    disadvantages: [
      'Skipping the second term inside a bracket or losing a negative sign ruins the whole answer.',
    ],
    table: {
      title: 'Common Expansion Errors vs Correct Forms',
      headers: ['Expression', 'Common Wrong Answer', 'Correct Expansion'],
      rows: [
        ['3(x + 4)', '3x + 4', '3x + 12'],
        ['−2(x − 5)', '−2x − 10', '−2x + 10'],
        ['(x + 3)²', 'x² + 9', 'x² + 6x + 9'],
        ['(2x + 1)(x − 3)', '2x² − 3', '2x² − 5x − 3'],
      ],
    },
    diagram: {
      title: 'FOIL Visual Arrows on (x + 3)(x + 5)',
      ascii:
        '   F: x × x   =  x²\n' +
        '   O: x × 5   = +5x   --> Combine O + I = +8x\n' +
        '   I: 3 × x   = +3x\n' +
        '   L: 3 × 5   = +15   ==>  x² + 8x + 15',
      description: 'Vertical FOIL breakdown multiplying first, outer, inner, and last pairs before summing middle like terms.',
    },
    workedExamples: [
      {
        problem: 'Expand and simplify: 4(2a − 3) − 3(a − 5).',
        steps: [
          'First bracket: 8a − 12.',
          'Second bracket: −3a + 15 (minus × minus = plus!).',
          'Collect like terms: (8a − 3a) + (−12 + 15) = 5a + 3.',
        ],
        answer: '5a + 3.',
      },
      {
        problem: 'Expand (2x − 3)(x + 4).',
        steps: [
          'F: 2x²; O: +8x; I: −3x; L: −12.',
          'Combine middle terms: 8x − 3x = +5x.',
        ],
        answer: '2x² + 5x − 12.',
      },
    ],
    keyPoints: [
      'Multiply **every term inside** the bracket.',
      '**−(a − b) = −a + b**.',
      'Use **FOIL** for double brackets and collect like terms.',
      '**(a + b)² = a² + 2ab + b²** (never drop `2ab`!).',
    ],
    topicSummary: 'Algebraic expansion removes brackets systematically via distribution and FOIL, paying strict attention to negative signs and middle terms before collecting like terms.',
    practiceQuestions: [
      {question: 'Expand 5(3x − 2).', answer: '15x − 10.'},
      {question: 'Expand and simplify 2(4y + 1) − 3(y − 2).', answer: '8y + 2 − 3y + 6 = 5y + 8.'},
      {question: 'Expand x(x − 7) + 4x.', answer: 'x² − 7x + 4x = x² − 3x.'},
      {question: 'Expand (x + 6)(x − 2).', answer: 'x² + 4x − 12.'},
      {question: 'Expand (m − 5)².', answer: 'm² − 10m + 25.'},
      {question: 'Expand (3p + 2)(3p − 2).', answer: '9p² − 4.'},
    ],
  },
  {
    id: 'jss2-mathematics-t2-s2',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 2,
    title: 'Factorization of Algebraic Terms',
    summary: 'Pulling out the highest common factor (HCF), factorizing by grouping 4 terms, and factoring simple difference of squares a² − b².',
    readMinutes: 12,
    notes: [
      '**Factorization** is the **EXACT REVERSE** of expansion — put brackets **BACK IN**!',
      'Always pull out the **largest common factor** (both **number HCF** AND **lowest shared letter powers**).',
      '**Difference of two squares**: **a² − b² = (a − b)(a + b)**.',
    ],
    introduction:
      'If expanding wraps a mathematical expression open like unwrapping a parcel, **factorizing** packs it neatly back into product form — letting you simplify messy algebraic fractions and solve equations effortlessly!',
    definitions: [
      {term: 'Factorize', meaning: 'Rewrite an expression as a **product of simpler factors using brackets**.'},
      {term: 'Common Factor', meaning: 'Number and/or variable that divides **every term** cleanly with no remainder.'},
      {term: 'Grouping', meaning: 'Splitting 4 terms into **two pairs**, factorizing each pair, then pulling out the shared bracket.'},
    ],
    formulas: [
      {label: 'Common Factor', expression: 'ab + ac  =  a(b + c)', notes: 'Always **check by re-expanding** your answer!'},
      {label: 'Difference of Two Squares', expression: 'a² − b²  =  (a − b)(a + b)', notes: 'Does NOT work for a **plus** sign (**a² + b²** stays unfactored in JSS)!'},
    ],
    sections: [
      {
        heading: 'How to Check Your Factorization in 3 Seconds',
        paragraphs: [
          'Expand your bracketed answer right in your head — if it reproduces the original expression term-for-term (including signs), your factorization is **100% guaranteed correct**!',
        ],
      },
      {
        heading: 'Factorizing by Grouping (4 Terms)',
        paragraphs: [
          'Group into pair 1 + pair 2 (e.g. **(ax + ay) + (bx + by)** → **a(x + y) + b(x + y)**). Notice both terms now share the identical bracket **(x + y)** → final answer **(a + b)(x + y)**!',
        ],
      },
    ],
    typesList: [
      {name: 'Single Common Factor', description: 'HCF outside one bracket.', example: '12x² − 18x = 6x(2x − 3).'},
      {name: 'Grouping (4 terms)', description: 'Two pairs sharing a common binomial.', example: 'xy + 2x + 3y + 6 = (x + 3)(y + 2).'},
      {name: 'Difference of Squares', description: 'Square minus square.', example: '4x² − 25 = (2x − 5)(2x + 5).'},
    ],
    characteristics: [
      'Always pull out the **HIGHEST** common factor — leaving no shared factor inside the bracket.',
      'Check signs carefully when grouping a **negative third term** (e.g. `−2x − 6 = −2(x + 3)`).',
      '1 left over? Never write `0`! (`6x + 6 = 6(x + 1)`).',
    ],
    advantages: [
      'Simplifies algebraic fractions and unlocks fast mental arithmetic (e.g. `98² − 2² = 96 × 100 = 9,600`).',
    ],
    disadvantages: [
      'Stopping halfway (pulling out 2 instead of 6) loses marks in exams.',
    ],
    table: {
      title: 'Expansion vs Factorization (Inverse Twins)',
      headers: ['Factored Form', 'Expanded Form'],
      rows: [
        ['4x(x + 3)', '4x² + 12x'],
        ['5a(2b − 1)', '10ab − 5a'],
        ['(x − 7)(x + 7)', 'x² − 49'],
        ['(x + 2)(y + 3)', 'xy + 3x + 2y + 6'],
      ],
    },
    diagram: {
      title: 'Factorizing 4 Terms by Grouping',
      ascii:
        '   ax + ay + bx + by\n' +
        '   [ax + ay] + [bx + by]\n' +
        '   a(x + y)  +  b(x + y)   <-- Match bracket (x + y)!\n' +
        '   ==>  (a + b)(x + y)',
      description: 'Four-line algebraic grouping step turning four terms into the product of two binomials.',
    },
    workedExamples: [
      {
        problem: 'Factorize completely: 15a²b − 20ab².',
        steps: [
          'HCF of 15 and 20 = 5.',
          'Lowest shared powers: a¹ and b¹ → common factor = 5ab.',
          'Divide each term: 15a²b ÷ 5ab = 3a; −20ab² ÷ 5ab = −4b.',
        ],
        answer: '5ab(3a − 4b).',
      },
      {
        problem: 'Factorize 2x² − 6x + 5x − 15.',
        steps: [
          'Group: 2x(x − 3) + 5(x − 3).',
          'Pull out matching bracket (x − 3).',
        ],
        answer: '(2x + 5)(x − 3).',
      },
    ],
    keyPoints: [
      'Factorize = **reverse expansion** — always check by re-expanding!',
      'Pull out the **FULL HCF** (numbers + lowest letter powers).',
      'Watch `x ÷ x = 1` (never drop the `+ 1`!).',
      '**a² − b² = (a − b)(a + b)**.',
    ],
    topicSummary: 'Factorization writes algebraic expressions as products of their highest common factors, grouped binomials, or conjugate difference-of-squares pairs — always verified by re-expanding.',
    practiceQuestions: [
      {question: 'Factorize 8x + 12.', answer: '4(2x + 3).'},
      {question: 'Factorize completely 18m²n + 24mn².', answer: '6mn(3m + 4n).'},
      {question: 'Factorize 7y − 7.', answer: '7(y − 1).'},
      {question: 'Factorize by grouping: px + py + 2x + 2y.', answer: '(p + 2)(x + y).'},
      {question: 'Factorize x² − 64.', answer: '(x − 8)(x + 8).'},
      {question: 'Use difference of squares to evaluate 55² − 45² without long multiplication.', answer: '(55 − 45)(55 + 45) = 10 × 100 = 1,000.'},
    ],
  },
  {
    id: 'jss2-mathematics-t2-s3',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 3,
    title: 'Linear Equations with Fractions',
    summary: 'Clearing denominators by multiplying every term by the LCM, cross-multiplication, checking solutions, and fraction word problems.',
    readMinutes: 12,
    notes: [
      'Best move: **multiply EVERY single term on BOTH sides by the LCM of the denominators** to kill all fractions in Step 1!',
      'Wrap numerators with **plus/minus signs** inside **brackets** when clearing fractions (e.g. `−(x − 2)`!).',
      'For **one fraction = one fraction** (`a/b = c/d`), **cross-multiply**: **ad = bc**.',
    ],
    introduction:
      'Fractions inside algebra equations look scary — until you discover the **LCM eraser**! Multiply every term by the lowest common denominator and suddenly the fractions vanish into a friendly JSS1 linear equation!',
    definitions: [
      {term: 'Clear Fractions', meaning: 'Multiply both sides of an equation by the **LCM of all denominators**.'},
      {term: 'Cross-Multiplication', meaning: 'Shortcut for `a/b = c/d → ad = bc` (valid only when each side is a single fraction).'},
    ],
    formulas: [
      {label: 'Cross-Multiply', expression: 'a / b  =  c / d   ==>   a·d  =  b·c', notes: 'Never forget to multiply **plain whole-number terms** by the LCM too!'},
    ],
    sections: [
      {
        heading: 'Protecting Numerators With Brackets',
        paragraphs: [
          'In **(x + 2)/3 − (x − 1)/2 = 1**, multiply every term by **LCM = 6**: `2(x + 2) − 3(x − 1) = 6`. Notice how brackets guard `−3 × (−1) = +3`!',
        ],
      },
      {
        heading: 'Always Substitute Back to Verify',
        paragraphs: [
          'Plug your solved value of **x** straight into the original equation: **LHS must equal RHS**.',
        ],
      },
    ],
    typesList: [
      {name: 'Single Denominator', description: 'Multiply all terms by that denominator.', example: 'x/4 + 3 = 7 → x + 12 = 28 → x = 16.'},
      {name: 'Multiple Denominators', description: 'Multiply every term by the LCM.', example: 'x/2 + x/3 = 5 (LCM 6) → 3x + 2x = 30 → x = 6.'},
      {name: 'Proportion Form (a/b = c/d)', description: 'Cross-multiply directly.', example: '(x+1)/3 = (x−2)/2 → 2x + 2 = 3x − 6 → x = 8.'},
    ],
    characteristics: [
      'Multiply **every term**, including constants with denominator `1`.',
      'Collect variable terms on one side, numbers on the other.',
      'Check **LHS = RHS** at the end.',
    ],
    advantages: [
      'Eliminates messy fractional arithmetic and prevents rounding mistakes.',
    ],
    disadvantages: [
      'Forgetting to multiply a constant term by the LCM breaks equality immediately.',
    ],
    table: {
      title: 'Step-by-Step Recipe for Fractional Equations',
      headers: ['Step', 'Action', 'Example: x/3 + 2 = x/2'],
      rows: [
        ['1', 'Find LCM of denominators', 'LCM(3, 2) = 6'],
        ['2', 'Multiply EVERY term by LCM', '2x + 12 = 3x'],
        ['3', 'Collect like terms', '12 = 3x − 2x'],
        ['4', 'Solve & check', 'x = 12  (Check: 4 + 2 = 6 ✓)'],
      ],
    },
    diagram: {
      title: 'LCM Eraser Strategy',
      ascii:
        '     (x + 2)/3  -  (x - 1)/2  =  1      [ × 6 EVERY term ]\n' +
        '       2(x + 2) -  3(x - 1)   =  6      [ expand brackets ]\n' +
        '       2x + 4   -  3x + 3     =  6      [ collect terms ]\n' +
        '       -x + 7 = 6   ==>   x = 1  ✓',
      description: 'Four-line algebraic transformation clearing fractions cleanly with LCM = 6 and protective brackets.',
    },
    workedExamples: [
      {
        problem: 'Solve (2x − 1)/5 = (x + 3)/4.',
        steps: [
          'Cross-multiply: 4(2x − 1) = 5(x + 3).',
          'Expand: 8x − 4 = 5x + 15.',
          'Collect: 8x − 5x = 15 + 4 → 3x = 19.',
          'Divide: x = 19/3 = 6⅓.',
        ],
        answer: 'x = 6⅓ (or 19/3).',
      },
      {
        problem: 'One-third of a number plus one-quarter of the same number equals 14. Find the number.',
        steps: [
          'Let the number be x: x/3 + x/4 = 14.',
          'LCM(3, 4) = 12 → 4x + 3x = 168.',
          '7x = 168 → x = 168 ÷ 7 = 24.',
        ],
        answer: 'The number is 24 (Check: 8 + 6 = 14 ✓).',
      },
    ],
    keyPoints: [
      'Multiply **every term** on both sides by the **LCM**.',
      'Wrap binomial numerators in **brackets** before expanding.',
      'Single fraction = single fraction → **cross-multiply**.',
      'Verify by substituting back into the original equation.',
    ],
    topicSummary: 'Fractional linear equations are solved cleanly by clearing denominators with the LCM (or cross-multiplying), expanding carefully with brackets, solving the resulting whole-number equation, and checking LHS = RHS.',
    practiceQuestions: [
      {question: 'Solve x/5 = 6.', answer: 'x = 30.'},
      {question: 'Solve x/2 + x/4 = 9.', answer: 'Multiply by 4: 2x + x = 36 → 3x = 36 → x = 12.'},
      {question: 'Solve (x − 3)/2 = (x + 1)/4.', answer: 'Cross-multiply: 4x − 12 = 2x + 2 → 2x = 14 → x = 7.'},
      {question: 'Solve (2x + 1)/3 − x/2 = 1.', answer: '×6: 2(2x+1) − 3x = 6 → x + 2 = 6 → x = 4.'},
      {question: 'Solve 3x/4 − 2 = 7.', answer: '3x/4 = 9 → 3x = 36 → x = 12.'},
      {question: 'Half of a number subtracted from three-quarters of it gives 5. Find the number.', answer: '3x/4 − x/2 = 5 → x/4 = 5 → x = 20.'},
    ],
  },
  {
    id: 'jss2-mathematics-t2-s4',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 4,
    title: 'Change of Subject of Formula',
    summary: 'Rearranging Physics/Geometry/Business formulas to isolate a new variable on the left using inverse operations (undoing BIDMAS backwards).',
    readMinutes: 12,
    notes: [
      'Making **x** the **subject** means leaving **x completely ALONE** on one side (`x = …`, NO `x` on the right!).',
      'Apply **inverse operations** on both sides (**+ ↔ −**, **× ↔ ÷**, **x² ↔ √**).',
      'Undo layers from **outside in** (reverse BIDMAS order!).',
    ],
    introduction:
      'You know **v = d ÷ t**, **P = 2(L + W)**, and **I = PRT ÷ 100**. What if an exam hands you speed and distance and asks for **time**? **Change of subject** bends any formula into the exact tool you need!',
    definitions: [
      {term: 'Subject of a Formula', meaning: 'The **isolated single variable** standing alone with coefficient **+1** (e.g. **A** in `A = πr²`).'},
      {term: 'Inverse Operation', meaning: 'Opposite mathematical action that cancels another (+ vs −, × vs ÷, square vs square root).'},
    ],
    formulas: [
      {label: 'Common Science/Math Rearrangements', expression: 'v = u + at  =>  t = (v − u) / a   |   A = πr²  =>  r = √(A / π)', notes: 'Whatever you do to **one side**, do identically to the **other side**!'},
    ],
    sections: [
      {
        heading: 'Reverse-BIDMAS Peeling Strategy',
        paragraphs: [
          'Think of wrapping a gift: first you multiplied `x` by `3`, then added `5` (`y = 3x + 5`). To unwrap `x`, **subtract 5 first** (`y − 5 = 3x`), THEN **divide by 3** (`x = (y − 5)/3`)!',
        ],
      },
      {
        heading: 'Handling Squares and Fractions',
        paragraphs: [
          'Clear fractions FIRST (multiply by denominator), isolate the squared term, then take the **square root** last.',
        ],
      },
    ],
    typesList: [
      {name: 'Add/Subtract + Multiply', description: 'Peel +/− first, then ÷.', example: 'y = mx + c → x = (y − c)/m.'},
      {name: 'With Fractions', description: 'Multiply out denominator first.', example: 'I = PRT/100 → R = 100I/(PT).'},
      {name: 'With Squares / Roots', description: 'Square root or square both sides.', example: 'c² = a² + b² → a = √(c² − b²).'},
    ],
    characteristics: [
      'The new subject must **never appear** on both sides of the final formula.',
      'Coefficient must be **+1** (never leave `−x = …` or `2x = …`).',
      'Watch fraction bars: `(y − c)/m` is NOT `y − c/m`!',
    ],
    advantages: [
      'Eliminates memorising 4 separate versions of the same Physics or Commerce formula.',
    ],
    disadvantages: [
      'Reversing the wrong operation first produces wrong fraction placement.',
    ],
    table: {
      title: 'Classic Formulas & Rearranged Subjects',
      headers: ['Original Formula', 'New Subject', 'Result'],
      rows: [
        ['v = u + at', 'a', 'a = (v − u) / t'],
        ['P = 2(L + W)', 'W', 'W = (P/2) − L'],
        ['I = PRT / 100', 'P', 'P = 100I / (RT)'],
        ['A = ½bh', 'h', 'h = 2A / b'],
      ],
    },
    diagram: {
      title: 'Unwrapping y = 3x + 5 for x',
      ascii:
        '   Start:   y = 3x + 5\n' +
        '   Step 1:  y - 5 = 3x         [ undo +5 with -5 ]\n' +
        '   Step 2:  (y - 5)/3 = x      [ undo ×3 with ÷3 ]\n' +
        '   Answer:  x = (y - 5) / 3',
      description: 'Two-step inverse operation ladder isolating x cleanly from y = 3x + 5.',
    },
    workedExamples: [
      {
        problem: 'Make h the subject of V = πr²h, then find h when V = 308, r = 7, π = 22/7.',
        steps: [
          'Divide both sides by πr²: h = V ÷ (πr²).',
          'Substitute: πr² = (22/7) × 7 × 7 = 154.',
          'h = 308 ÷ 154 = 2.',
        ],
        answer: 'h = V/(πr²); h = 2.',
      },
      {
        problem: 'Make x the subject of y = (2x − 1) / 3.',
        steps: [
          'Multiply both sides by 3: 3y = 2x − 1.',
          'Add 1: 3y + 1 = 2x.',
          'Divide by 2: x = (3y + 1) / 2.',
        ],
        answer: 'x = (3y + 1) / 2.',
      },
    ],
    keyPoints: [
      'Isolate target letter with coefficient **+1** on one side.',
      'Undo layers in **reverse BIDMAS order**.',
      'Clear denominators **first**; take square roots **last**.',
      'Test rearrangement with easy sample numbers!',
    ],
    topicSummary: 'Change of subject uses balanced inverse operations to isolate any chosen variable in a formula, letting one master equation answer multiple scientific and financial problems.',
    practiceQuestions: [
      {question: 'Make x the subject of y = x − 7.', answer: 'x = y + 7.'},
      {question: 'Make t the subject of d = v × t.', answer: 't = d / v.'},
      {question: 'Make b the subject of A = ½bh.', answer: 'b = 2A / h.'},
      {question: 'Make u the subject of v = u + at.', answer: 'u = v − at.'},
      {question: 'Make r the subject of A = πr².', answer: 'r = √(A / π).'},
      {question: 'Make x the subject of p = 4x + 9.', answer: 'x = (p − 9) / 4.'},
    ],
  },
  {
    id: 'jss2-mathematics-t2-s5',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 5,
    title: 'Linear Inequalities & Number Lines',
    summary: 'Solving inequalities (<, >, ≤, ≥), the golden negative-flip rule, graphing open/closed dots on number lines, and word problems.',
    readMinutes: 12,
    notes: [
      'Symbols: **<** (less than), **>** (greater than), **≤** (at most), **≥** (at least).',
      '**GOLDEN RULE**: When you **multiply or divide both sides by a NEGATIVE number**, **FLIP the inequality sign**!',
      'Number line: **open circle (o)** for `< / >`; **solid shaded circle (●)** for `≤ / ≥`.',
    ],
    introduction:
      'A school bus carries **at most 40 pupils** (`n ≤ 40`). You need **at least 50%** to pass (`s ≥ 50`). Unlike equations with one exact answer, **inequalities** describe an entire range of safe, valid solutions!',
    definitions: [
      {term: 'Inequality', meaning: 'Mathematical statement comparing two unequal expressions using **<, >, ≤, or ≥**.'},
      {term: 'Solution Set', meaning: 'All values satisfying the inequality (often drawn as a ray on a **number line**).'},
    ],
    formulas: [
      {label: 'Negative Flip Rule', expression: '−2x < 6   ==>   x > −3   (DIVIDE BY −2, FLIP SIGN!)', notes: 'Check: try x = 0 (> −3) → −2(0) = 0 < 6 ✓!'},
    ],
    sections: [
      {
        heading: 'Why Does Dividing by −1 Flip the Sign?',
        paragraphs: [
          'True fact: **5 > 2**. Multiply both sides by **−1**: **−5** sits to the LEFT of **−2**, so **−5 < −2**! Flipping the sign keeps truth intact.',
        ],
      },
      {
        heading: 'Translating Words Into Inequality Signs',
        paragraphs: [
          '**"At least"** = **≥** (e.g., age ≥ 18). **"At most"** / **"no more than"** = **≤**. **"More than"** = **>**. **"Less than"** = **<**.',
        ],
      },
    ],
    typesList: [
      {name: 'Strict (< or >)', description: 'Boundary NOT included — open circle `o`.', example: 'x > 2 (3, 4, 5… included; 2 excluded).'},
      {name: 'Inclusive (≤ or ≥)', description: 'Boundary INCLUDED — shaded dot `●`.', example: 'x ≤ 5 (5 included!).'},
      {name: 'Compound Inequality', description: 'Variable trapped between two bounds.', example: '−1 < x ≤ 3.'},
    ],
    characteristics: [
      'Solved just like linear equations **except** for the negative ×/÷ flip!',
      'Adding or subtracting a negative number **does NOT** flip the sign.',
      'Number line arrow points **right** for `> / ≥`, **left** for `< / ≤`.',
    ],
    advantages: [
      'Models real-world limits, budgets, safety loads, and passing grades.',
    ],
    disadvantages: [
      'Forgetting to flip when dividing by a negative gives the exact opposite wrong half of the number line.',
    ],
    table: {
      title: 'Inequality Symbols & Number Line Key',
      headers: ['Symbol', 'Words', 'Circle', 'Arrow'],
      rows: [
        ['<', 'Less than', 'Open (o)', 'Left (<——)'],
        ['≤', 'At most / ≤', 'Solid (●)', 'Left (<——)'],
        ['>', 'Greater than', 'Open (o)', 'Right (——>)'],
        ['≥', 'At least / ≥', 'Solid (●)', 'Right (——>)'],
      ],
    },
    diagram: {
      title: 'Number Line Representations',
      ascii:
        '   x > 2 :   ---(-1)---(0)---(1)---(o)==========>  (2 excluded)\n' +
        '                                    2\n' +
        '   x ≤ 1 :   <============(●)---(2)---(3)--------  (1 included)\n' +
        '                           1',
      description: 'Two number lines illustrating an open-circle ray right for x > 2 and a solid-dot ray left for x ≤ 1.',
    },
    workedExamples: [
      {
        problem: 'Solve 5 − 3x ≥ 14 and list the greatest integer value of x.',
        steps: [
          'Subtract 5: −3x ≥ 9.',
          'Divide by −3 AND FLIP sign: x ≤ −3.',
          'Greatest integer ≤ −3 is −3 itself.',
        ],
        answer: 'x ≤ −3; greatest integer = −3.',
      },
    ],
    keyPoints: [
      'Multiply/divide by a **negative** → **FLIP the sign**!',
      'Adding/subtracting negatives keeps the sign **unchanged**.',
      '**Open (o)** for `< / >`; **Solid (●)** for `≤ / ≥`.',
      '**"At least" = ≥**; **"At most" = ≤**.',
    ],
    topicSummary: 'Linear inequalities model value ranges using <, >, ≤, and ≥, solved like equations with one crucial twist: flipping the sign whenever multiplying or dividing by a negative number.',
    practiceQuestions: [
      {question: 'Solve x + 6 < 11.', answer: 'x < 5.'},
      {question: 'Solve 3x − 4 ≥ 11.', answer: '3x ≥ 15 → x ≥ 5.'},
      {question: 'Solve −4x ≤ 20.', answer: 'Divide by −4 and flip: x ≥ −5.'},
      {question: 'Solve 2(x − 1) > x + 5.', answer: '2x − 2 > x + 5 → x > 7.'},
      {question: 'What is the smallest integer satisfying x > −2?', answer: '−1.'},
      {question: 'Write an inequality for: "A parcel must weigh at most 15 kg."', answer: 'w ≤ 15.'},
    ],
  },
  {
    id: 'jss2-mathematics-t2-s6',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 6,
    title: 'Cartesian Plane & Coordinates',
    summary: 'Plotting ordered pairs (x, y) across all four quadrants, identifying the origin and axes, finding distances/midpoints, and plotting shapes.',
    readMinutes: 11,
    notes: [
      'Coordinates are written as **(x, y)** — **ALWAYS go horizontal (x) FIRST, vertical (y) SECOND** (*along the corridor, up the stairs!*).',
      'The **origin** is **(0, 0)** where the **x-axis** and **y-axis** cross at **90°**.',
      'Four quadrants run **anticlockwise**: **I (+,+), II (−,+), III (−,−), IV (+,−)**.',
    ],
    introduction:
      'Pilots, map apps, video game designers, and architects locate every point in a plane using just **two numbers**: `(x, y)`! The **Cartesian plane** turns geometry pictures into crystal-clear number pairs.',
    definitions: [
      {term: 'Cartesian Plane', meaning: 'Two perpendicular number lines (**x-axis** horizontal, **y-axis** vertical) forming a coordinate grid.'},
      {term: 'Ordered Pair (x, y)', meaning: 'Exact address: **x** = left/right from origin; **y** = up/down from origin.'},
      {term: 'Origin', meaning: 'Intersection point **(0, 0)** of both axes.'},
    ],
    formulas: [
      {label: 'Midpoint of Two Points', expression: 'M = ( (x₁ + x₂)/2 , (y₁ + y₂)/2 )', notes: 'Simply take the **average** of the x’s and the **average** of the y’s!'},
    ],
    sections: [
      {
        heading: 'Points Sitting Directly on the Axes',
        paragraphs: [
          'Every point on the **x-axis** has **y = 0** (e.g. `(4, 0)`). Every point on the **y-axis** has **x = 0** (e.g. `(0, −3)`).',
        ],
      },
      {
        heading: 'Identifying Shapes From Plotted Vertices',
        paragraphs: [
          'Plot vertices neatly with equal axis scales, connect in order with a straight ruler, and check parallel/equal sides to recognise rectangles, squares, triangles, or parallelograms.',
        ],
      },
    ],
    typesList: [
      {name: 'Quadrant I (+, +)', description: 'Top-right region.', example: '(3, 4).'},
      {name: 'Quadrant II (−, +)', description: 'Top-left region.', example: '(−2, 5).'},
      {name: 'Quadrant III (−, −)', description: 'Bottom-left region.', example: '(−4, −1).'},
      {name: 'Quadrant IV (+, −)', description: 'Bottom-right region.', example: '(6, −3).'},
    ],
    characteristics: [
      'Order matters: **(2, 5) ≠ (5, 2)**!',
      'Axes must use **uniform spacing** (e.g. 1 cm = 1 unit).',
      'Label axes **x**, **y**, and origin **O** neatly.',
    ],
    advantages: [
      'Connects algebra equations directly to visible graphs, maps, and geometric figures.',
    ],
    disadvantages: [
      'Swapping x and y plots every point in the wrong mirror position.',
    ],
    table: {
      title: 'Signs in the Four Quadrants',
      headers: ['Quadrant', 'x-sign', 'y-sign', 'Example'],
      rows: [
        ['I (Top-Right)', '+', '+', '(4, 2)'],
        ['II (Top-Left)', '−', '+', '(−3, 5)'],
        ['III (Bottom-Left)', '−', '−', '(−2, −4)'],
        ['IV (Bottom-Right)', '+', '−', '(5, −1)'],
      ],
    },
    diagram: {
      title: 'The Four-Quadrant Cartesian Grid',
      ascii:
        '                 y (+)\n' +
        '     Q II (-,+)    |    Q I (+,+)\n' +
        '                   |       * (3,2)\n' +
        '   ----------------+---------------- x (+)\n' +
        '                 O(0,0)\n' +
        '     Q III (-,-)   |    Q IV (+,-)\n' +
        '                   v',
      description: 'Perpendicular x- and y-axes splitting the plane into anticlockwise quadrants I through IV around O(0,0).',
    },
    workedExamples: [
      {
        problem: 'Find the midpoint of the line joining A(2, −4) and B(8, 6).',
        steps: [
          'x-midpoint = (2 + 8) ÷ 2 = 10 ÷ 2 = 5.',
          'y-midpoint = (−4 + 6) ÷ 2 = 2 ÷ 2 = 1.',
        ],
        answer: 'Midpoint M = (5, 1).',
      },
    ],
    keyPoints: [
      'Always read/plot **(x, y)** — horizontal **first**, vertical **second**.',
      'Origin = **(0, 0)**; x-axis has **y = 0**; y-axis has **x = 0**.',
      'Quadrants run anticlockwise: **I (+,+), II (−,+), III (−,−), IV (+,−)**.',
      'Midpoint averages coordinates: **((x₁+x₂)/2, (y₁+y₂)/2)**.',
    ],
    topicSummary: 'The Cartesian plane assigns unique ordered pairs (x, y) across four quadrants around origin (0, 0), supporting geometric plotting, distance reading, and midpoint calculations.',
    practiceQuestions: [
      {question: 'Which quadrant contains the point (−5, 3)?', answer: 'Quadrant II.'},
      {question: 'Which quadrant contains (−2, −7)?', answer: 'Quadrant III.'},
      {question: 'Where does the point (0, 4) lie?', answer: 'On the positive y-axis.'},
      {question: 'Find the midpoint of P(1, 5) and Q(7, 9).', answer: '((1+7)/2, (5+9)/2) = (4, 7).'},
      {question: 'Is (3, 6) the same point as (6, 3)? Explain.', answer: 'No — ordered pairs list x first and y second, so they sit at different positions.'},
      {question: 'A rectangle has vertices (1,1), (5,1), (5,4). Find the fourth vertex.', answer: '(1, 4).'},
    ],
  },
  {
    id: 'jss2-mathematics-t2-s7',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 7,
    title: 'Graphs of Linear Equations',
    summary: 'Building tables of values for y = mx + c, plotting straight-line graphs, reading gradient (m) and y-intercept (c), and horizontal/vertical lines.',
    readMinutes: 13,
    notes: [
      'Every equation of the form **y = mx + c** graphs as a **perfect straight line**.',
      '**m** = **gradient (slope)** = **rise ÷ run**; **c** = **y-intercept** (where line crosses y-axis at **x = 0**).',
      'Always plot **at least 3 points** in your table of values — if one point sits off the ruler line, re-check it!',
    ],
    introduction:
      'Want to *see* an algebra equation with your own eyes? Plug three x-values into **y = 2x + 1**, plot the dots, and grab a ruler — they line up like soldiers on parade!',
    definitions: [
      {term: 'Gradient (m)', meaning: 'Steepness of a straight line: **rise / run = (y₂ − y₁) / (x₂ − x₁)**.'},
      {term: 'y-Intercept (c)', meaning: 'Point **(0, c)** where the line cuts the vertical **y-axis**.'},
      {term: 'Table of Values', meaning: 'Two-row grid pairing chosen **x** inputs with computed **y** outputs.'},
    ],
    formulas: [
      {label: 'Slope-Intercept Form', expression: 'y = mx + c', notes: '**m > 0** slopes UP left→right; **m < 0** slopes DOWN; **m = 0** is horizontal!'},
      {label: 'Gradient Formula', expression: 'm = (y₂ − y₁) / (x₂ − x₁)', notes: 'Subtract coordinates in the **same order** top and bottom!'},
    ],
    sections: [
      {
        heading: 'Special Lines: x = k and y = k',
        paragraphs: [
          'The line **y = 3** is **horizontal** (every point has y = 3). The line **x = −2** is **vertical** (every point has x = −2).',
        ],
      },
      {
        heading: 'Why Three Points Catch Errors Automatically',
        paragraphs: [
          'Any two points always make a straight line even if one is wrong — plotting a **third point** acts as a built-in truth detector!',
        ],
      },
    ],
    typesList: [
      {name: 'Positive Slope (m > 0)', description: 'Rises as you move right.', example: 'y = 2x + 1.'},
      {name: 'Negative Slope (m < 0)', description: 'Falls as you move right.', example: 'y = −x + 4.'},
      {name: 'Horizontal / Vertical', description: 'y = c (flat) or x = a (upright).', example: 'y = 2; x = 5.'},
    ],
    characteristics: [
      'Parallel lines share the **exact same gradient (m)**.',
      'Straight-line graphs extend infinitely in both directions (label with equation!).',
      'Always use a **sharp pencil and straight ruler** on graph paper.',
    ],
    advantages: [
      'Lets economists, scientists, and students read trends, rates of change, and break-even intersections visually.',
    ],
    disadvantages: [
      'Uneven axis scales distort the visual slope of lines.',
    ],
    table: {
      title: 'Table of Values for y = 2x + 1',
      headers: ['x', '−1', '0', '1', '2'],
      rows: [
        ['y = 2x + 1', '−1', '1', '3', '5'],
      ],
    },
    diagram: {
      title: 'Straight Line y = 2x + 1 Showing Rise/Run',
      ascii:
        '      y\n' +
        '    5 |             * (2,5)\n' +
        '    3 |          * (1,3)  [+2 rise]\n' +
        '    1 |-------*(0,1)  (y-intercept c = 1)\n' +
        '      +----1---2--- x\n' +
        '         Slope m = rise / run = 2 / 1 = 2',
      description: 'Coordinate plot highlighting y-intercept (0,1) and right-triangle rise/run yielding slope m = 2.',
    },
    workedExamples: [
      {
        problem: 'Find the gradient and y-intercept of 3x + y = 6.',
        steps: [
          'Rearrange into y = mx + c: y = −3x + 6.',
          'Read off m = −3 and c = 6.',
        ],
        answer: 'Gradient m = −3; y-intercept = (0, 6).',
      },
      {
        problem: 'Calculate the gradient of the line passing through (1, 2) and (5, 10).',
        steps: [
          'm = (y₂ − y₁) ÷ (x₂ − x₁) = (10 − 2) ÷ (5 − 1).',
          'm = 8 ÷ 4 = 2.',
        ],
        answer: 'Gradient m = 2.',
      },
    ],
    keyPoints: [
      '**y = mx + c**: **m** = gradient (slope), **c** = y-intercept.',
      '**m = (y₂ − y₁) ÷ (x₂ − x₁)**.',
      'Plot **≥ 3 points** to verify collinearity.',
      '**y = k** is horizontal; **x = k** is vertical.',
    ],
    topicSummary: 'Linear equations y = mx + c plot as straight lines defined by gradient m (rise/run) and y-intercept (0, c), verified with at least three values from a table.',
    practiceQuestions: [
      {question: 'State the gradient and y-intercept of y = 4x − 3.', answer: 'm = 4; y-intercept = −3 (point (0, −3)).'},
      {question: 'Find the gradient of the line joining (2, 1) and (6, 9).', answer: '(9 − 1) ÷ (6 − 2) = 8 ÷ 4 = 2.'},
      {question: 'Complete the table for y = 3x − 2 when x = 0, 1, 2.', answer: 'y = −2, 1, 4.'},
      {question: 'Does the point (2, 7) lie on the line y = 2x + 3?', answer: 'Substitute x=2: y = 2(2)+3 = 7 → YES.'},
      {question: 'Describe the line y = −4 on a graph.', answer: 'A horizontal straight line passing through (0, −4).'},
      {question: 'Rearrange 2y = 6x + 8 to find its gradient.', answer: 'y = 3x + 4 → gradient m = 3.'},
    ],
  },
  {
    id: 'jss2-mathematics-t2-s8',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'mathematics',
    order: 8,
    title: 'Simultaneous Equations Intro',
    summary: 'Solving pairs of linear equations in two unknowns (x, y) by elimination, substitution, and simple word problems (pen & book prices).',
    readMinutes: 13,
    notes: [
      '**Simultaneous equations** share **two equations** and **two unknowns (x and y)** solved **together**.',
      'Two main methods: **Substitution** and **Elimination** (*Same Signs Subtract, Different Signs Add*!).',
      'Always solve for **BOTH x AND y**, then **check in BOTH equations**!',
    ],
    introduction:
      'Two pens and a book cost **₦700**, while one pen and a book cost **₦500**. How much is each item? Your brain already subtracted the second line from the first (`1 pen = ₦200`!). That exact trick is **simultaneous equations**!',
    definitions: [
      {term: 'Simultaneous Equations', meaning: 'A pair of equations holding true at the **exact same values of x and y**.'},
      {term: 'Elimination Method', meaning: 'Adding or subtracting equations to **cancel out one variable**.'},
      {term: 'Substitution Method', meaning: 'Expressing one variable in terms of the other and **plugging it into the second equation**.'},
    ],
    formulas: [
      {label: 'Elimination Sign Rule', expression: 'SSS (Same Signs Subtract)   |   DSA (Different Signs Add)', notes: 'Only works once coefficients of the target letter have **equal size**!'},
    ],
    sections: [
      {
        heading: 'When to Pick Substitution vs Elimination',
        paragraphs: [
          'Use **Substitution** when one equation already starts with **`y = …`** or **`x = …`**. Use **Elimination** when both equations line up neatly as **`ax + by = c`**.',
        ],
      },
      {
        heading: 'Graphical Meaning',
        paragraphs: [
          'If you plot both straight lines on the same graph grid, the solution **(x, y)** is simply the **exact point where the two lines cross**!',
        ],
      },
    ],
    typesList: [
      {name: 'Direct Elimination', description: 'Equal coefficients cancel right away.', example: 'x + y = 10 and x − y = 4 → 2x = 14 → x = 7, y = 3.'},
      {name: 'Scaled Elimination', description: 'Multiply one equation first to match coefficients.', example: '2x + y = 7 and x + 3y = 11.'},
      {name: 'Substitution', description: 'Plug isolated variable into the other equation.', example: 'y = 2x in x + y = 12 → 3x = 12 → x = 4, y = 8.'},
    ],
    characteristics: [
      'A solution is a **pair (x, y)** — never stop after finding only `x`!',
      'Number equations **(1)** and **(2)** neatly for clear working.',
      'Check by substituting into the **other** equation.',
    ],
    advantages: [
      'Solves pricing, mixture, age, and speed-problem systems effortlessly.',
    ],
    disadvantages: [
      'Forgetting to multiply the constant on the RHS when scaling an equation breaks the system.',
    ],
    table: {
      title: 'Elimination Decision Rule',
      headers: ['Matching Terms', 'Signs', 'Action'],
      rows: [
        ['+2y and +2y', 'Same (+, +)', 'SUBTRACT (Eq 1 − Eq 2)'],
        ['−3x and −3x', 'Same (−, −)', 'SUBTRACT (Eq 1 − Eq 2)'],
        ['+y and −y', 'Different (+, −)', 'ADD (Eq 1 + Eq 2)'],
      ],
    },
    diagram: {
      title: 'Solving x + y = 9 and x − y = 3',
      ascii:
        '     x + y = 9   --- (1)\n' +
        '   + x - y = 3   --- (2)   [Different signs -> ADD]\n' +
        '   -------------\n' +
        '    2x     = 12  ==>  x = 6\n' +
        '   Plug x = 6 in (1): 6 + y = 9  ==>  y = 3  ✓',
      description: 'Vertical elimination stack adding opposite +y and −y terms to isolate x = 6, then back-substituting for y = 3.',
    },
    workedExamples: [
      {
        problem: 'Solve simultaneously: 2x + y = 11 and x + y = 7.',
        steps: [
          'Matching +y terms have SAME signs → Subtract (1) − (2).',
          '(2x − x) + (y − y) = 11 − 7 → x = 4.',
          'Substitute x = 4 into (2): 4 + y = 7 → y = 3.',
        ],
        answer: 'x = 4, y = 3 (Check in (1): 8 + 3 = 11 ✓).',
      },
      {
        problem: 'Solve by substitution: y = 3x and 2x + y = 15.',
        steps: [
          'Replace y with 3x: 2x + 3x = 15 → 5x = 15 → x = 3.',
          'Find y: y = 3(3) = 9.',
        ],
        answer: 'x = 3, y = 9.',
      },
    ],
    keyPoints: [
      'Solve for **BOTH x and y**.',
      '**Same Signs Subtract; Different Signs Add**.',
      'Graphically, the solution is the **intersection point** of the two lines.',
      'Always substitute back to verify **both equations**.',
    ],
    topicSummary: 'Simultaneous linear equations find the unique pair (x, y) satisfying two equations at once using elimination, substitution, or line intersection graphs.',
    practiceQuestions: [
      {question: 'Solve x + y = 12 and x − y = 2.', answer: 'x = 7, y = 5.'},
      {question: 'Solve 3x + y = 10 and x + y = 6.', answer: 'x = 2, y = 4.'},
      {question: 'Solve using substitution: y = 2x + 1 and x + y = 10.', answer: '3x + 1 = 10 → x = 3, y = 7.'},
      {question: 'Two numbers add to 20 and differ by 6. Find the two numbers.', answer: 'x + y = 20, x − y = 6 → 13 and 7.'},
      {question: '3 pens and 1 book cost ₦900; 1 pen and 1 book cost ₦500. Find the price of 1 pen.', answer: 'Subtract: 2 pens = ₦400 → 1 pen = ₦200.'},
      {question: 'Solve 2x + 3y = 13 and x − y = 1.', answer: 'Multiply (2) by 3: 3x − 3y = 3; add to (1): 5x = 16 → x = 3.2, y = 2.2.'},
    ],
  },
];
