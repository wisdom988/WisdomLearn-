import type { LessonTopic } from '../../types';

export const MATH_SS3_T2A_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-math-4',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 9,
    title: 'Differentiation (Calculus I)',
    summary:
      'Differentiation from first principles, power rule, derivatives of sums/differences and standard trigonometric functions, tangents, and normals to curves.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Algebra computes average speed between two points, whereas calculus captures exact instantaneous speed at a single split-second or the exact slope of a curved ramp at one point of contact. Developed independently by Isaac Newton and Gottfried Leibniz, differentiation measures exact instantaneous rates of change across physics, economics, and engineering.',
    definitions: [
      {
        term: 'Derivative (dy/dx or f′(x))',
        meaning: 'The instantaneous rate of change of y with respect to x, equal to the gradient of the tangent line to y = f(x) at that x-value.',
      },
      {
        term: 'First Principles',
        meaning: 'Computing f′(x) from the limit of secant gradients as chord width δx → 0: lim(δx→0) [f(x + δx) − f(x)] / δx.',
      },
      {
        term: 'Power Rule',
        meaning: 'If y = axⁿ, then dy/dx = n·ax^(n−1); constants differentiate to zero because horizontal lines have slope 0.',
      },
      {
        term: 'Tangent to a Curve',
        meaning: 'The straight line touching y = f(x) at (x₁, y₁) with slope m = dy/dx evaluated at x = x₁.',
      },
      {
        term: 'Normal to a Curve',
        meaning: 'The straight line perpendicular to the tangent at the point of contact (x₁, y₁), with slope m_N = −1/m_T.',
      },
    ],
    formulas: [
      {
        label: 'Power Rule',
        expression: 'd/dx (axⁿ) = a·n·x^(n−1)   and   d/dx (c) = 0',
        notes: 'Rewrite roots (√x = x^(1/2)) and reciprocals (1/x² = x⁻²) in index form first!',
      },
      {
        label: 'Standard Trigonometric Derivatives',
        expression: 'd/dx(sin x) = cos x   |   d/dx(cos x) = −sin x   |   d/dx(tan x) = sec²x',
        notes: 'Valid strictly when angle x is measured in RADIANS!',
      },
      {
        label: 'First Principles Definition',
        expression: 'dy/dx = lim(δx→0) [ (f(x + δx) − f(x)) / δx ]',
        notes: 'Expand numerator, cancel f(x), divide every remaining term by δx, then set δx = 0.',
      },
    ],
    sections: [
      {
        heading: 'Differentiation from First Principles & Power Rule Indices',
        paragraphs: [
          'For y = x² + 3x, replacing x by (x + δx) gives y + δy = (x + δx)² + 3(x + δx) = x² + 2x(δx) + (δx)² + 3x + 3δx. Subtracting y cancels x² + 3x, leaving δy = 2x(δx) + (δx)² + 3δx. Dividing through by δx yields δy/δx = 2x + δx + 3; as δx → 0, dy/dx = 2x + 3.',
          'For fractional or negative powers like y = 4√x − 6/x², convert to index form FIRST: y = 4x^(1/2) − 6x⁻². Applying power rule term-by-term gives dy/dx = 4(½)x^(−1/2) − 6(−2)x⁻³ = 2/√x + 12/x³.',
        ],
      },
      {
        heading: 'Equations of Tangents and Normals at a Point',
        paragraphs: [
          'To find the tangent to y = x³ − 4x at x = 2: first compute y(2) = 8 − 8 = 0 (contact point (2, 0)). Next differentiate: dy/dx = 3x² − 4, so tangent gradient at x = 2 is m_T = 3(4) − 4 = 8. Tangent equation: y − 0 = 8(x − 2) ⇒ y = 8x − 16.',
          'For the normal at the SAME point (2, 0), slope is m_N = −1/8, yielding y − 0 = (−1/8)(x − 2) ⇒ x + 8y − 2 = 0.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Polynomial Functions',
        description: 'Sum of integer non-negative powers differentiated term-by-term.',
        example: 'd/dx(5x³ − 2x + 9) = 15x² − 2.',
      },
      {
        name: 'Fractional & Negative Powers',
        description: 'Converted to x^(p/q) or x⁻ⁿ before applying power rule.',
        example: 'd/dx(1/x) = d/dx(x⁻¹) = −x⁻² = −1/x².',
      },
      {
        name: 'Second Derivative (d²y/dx²)',
        description: 'Differentiating dy/dx a second time to measure curvature/acceleration.',
        example: 'If y = x⁴, y′ = 4x³, y″ = 12x².',
      },
    ],
    characteristics: [
      'Gradient of curve = value of dy/dx at that specific x-coordinate (not the formula itself)',
      'Derivative of a constant is always 0',
      'Tangent and normal share the same contact point (x₁, y₁) and satisfy m_T × m_N = −1',
      'Adding a vertical constant (+c) never alters dy/dx (parallel curves)',
    ],
    advantages: [
      'Finds exact slopes of curved graphs without drawing rulers or protractors',
      'Index conversion makes roots and fractions differentiate with one universal rule',
      'Connects displacement → velocity (ds/dt) → acceleration (dv/dt) instantaneously',
    ],
    disadvantages: [
      'Forgetting to convert 1/x² to x⁻² (mistakenly writing d/dx(1/x²) = 1/(2x)—WRONG!)',
      'Inserting the derivative formula (3x² − 4) instead of its numerical value (8) into y − y₁ = m(x − x₁)',
      'Missing the negative sign in d/dx(cos x) = −sin x',
    ],
    table: {
      title: 'Standard Derivatives Reference',
      headers: ['Function y', 'Rewrite First', 'Derivative dy/dx'],
      rows: [
        ['k (constant)', 'k·x⁰', '0'],
        ['axⁿ', 'axⁿ', 'a·n·x^(n−1)'],
        ['√x', 'x^(1/2)', '1 / (2√x)'],
        ['1 / xⁿ', 'x⁻ⁿ', '−n / x^(n+1)'],
        ['sin x / cos x', '—', 'cos x / −sin x'],
      ],
    },
    diagram: {
      title: 'Tangent & Normal Perpendicular at P(x₁, y₁)',
      ascii: `        \\ Normal (m_N = -1/m_T)
         \\     / Tangent (m_T = dy/dx)
          \\   /
      ─────●─/──────── Curve y = f(x)
        P(x₁,y₁)`,
      description: 'At contact point P, the tangent matches the curve’s instantaneous slope while the normal meets it at 90°.',
    },
    workedExamples: [
      {
        problem: 'Differentiate y = 2x³ − 6/x + 5√x − 7 with respect to x.',
        steps: [
          'Convert terms to index form: y = 2x³ − 6x⁻¹ + 5x^(1/2) − 7.',
          'Differentiate term-by-term: dy/dx = 2(3x²) − 6(−1x⁻²) + 5(½x^(−1/2)) − 0.',
          'Simplify back to positive roots/fractions: dy/dx = 6x² + 6/x² + 5/(2√x).',
        ],
        answer: '6x² + 6/x² + 5/(2√x)',
      },
      {
        problem: 'Find the equation of the normal to the curve y = x² − 3x + 4 at the point where x = 3.',
        steps: [
          'Find y when x = 3: y = 9 − 9 + 4 = 4 ⇒ point P(3, 4).',
          'Differentiate: dy/dx = 2x − 3.',
          'Evaluate tangent gradient at x = 3: m_T = 2(3) − 3 = 3.',
          'Normal gradient m_N = −1/3.',
          'Equation: y − 4 = (−1/3)(x − 3) ⇒ 3y − 12 = −x + 3 ⇒ x + 3y − 15 = 0.',
        ],
        answer: 'x + 3y − 15 = 0',
      },
    ],
    keyPoints: [
      'Convert roots and denominator powers to x^n before using power rule',
      'First principles uses lim(δx→0) [f(x+δx) − f(x)] / δx',
      'Tangent gradient = numerical value of dy/dx at x = x₁',
      'Normal gradient = −1 ÷ (tangent gradient)',
      'd/dx(cos x) = −sin x and d/dx(constant) = 0',
    ],
    topicSummary:
      'Differentiation captures instantaneous slopes via first principles and power rules, yielding exact gradients for tangents, normals, and rates of change.',
    practiceQuestions: [
      {
        question: 'Differentiate y = (x² + 3)/x with respect to x.',
        answer: '1 − 3/x²',
        explanation: 'Split fraction first: y = x + 3x⁻¹ ⇒ dy/dx = 1 − 3x⁻² = 1 − 3/x².',
      },
      {
        question: 'Find the gradient of y = 2x³ − 5x + 1 at x = −1.',
        answer: '1',
        explanation: 'dy/dx = 6x² − 5; at x = −1, gradient = 6(1) − 5 = 1.',
      },
      {
        question: 'At what x-values is the tangent to y = x³ − 12x + 5 horizontal (parallel to x-axis)?',
        answer: 'x = 2 and x = −2',
        explanation: 'dy/dx = 3x² − 12 = 0 ⇒ x² = 4 ⇒ x = ±2.',
      },
      {
        question: 'Differentiate y = 4 sin x − 2 cos x.',
        answer: '4 cos x + 2 sin x',
        explanation: 'd/dx(sin x) = cos x and d/dx(−2 cos x) = +2 sin x.',
      },
      {
        question: 'Find the second derivative d²y/dx² of y = 5x⁴ − 3x² + 8x.',
        answer: '60x² − 6',
        explanation: 'dy/dx = 20x³ − 6x + 8; d²y/dx² = 60x² − 6.',
      },
      {
        question: 'Find the equation of the tangent to y = x² + 1 at (1, 2).',
        answer: 'y = 2x',
        explanation: 'dy/dx = 2x ⇒ m = 2 at x = 1; y − 2 = 2(x − 1) ⇒ y = 2x.',
      },
    ],
  },
  {
    id: 'ss3-math-5',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 10,
    title: 'Integration (Calculus II)',
    summary:
      'Indefinite integration as anti-differentiation, finding the constant of integration c from boundary conditions, and definite integrals.',
    readMinutes: 17,
    notes: [],
    introduction:
      'If differentiation takes position to velocity and revenue to marginal profit, integration runs the engine in reverse—recovering the original curve from its slope or reconstructing total distance travelled from a varying speed graph. It is the exact bridge between continuous rates and accumulated totals.',
    definitions: [
      {
        term: 'Indefinite Integral (Antiderivative)',
        meaning: 'The family of functions F(x) + c whose derivative equals f(x), written ∫f(x) dx.',
      },
      {
        term: 'Constant of Integration (+ c)',
        meaning: 'An arbitrary constant added to every indefinite integral because differentiating any constant gives 0.',
      },
      {
        term: 'Definite Integral',
        meaning: '∫ₐᵇ f(x) dx = [F(x)]ₐᵇ = F(b) − F(a), yielding an exact number (no +c) representing signed net area between x = a and x = b.',
      },
      {
        term: 'Integration Power Rule',
        meaning: '∫axⁿ dx = a·x^(n+1)/(n+1) + c for every real exponent n ≠ −1.',
      },
      {
        term: 'Integrand',
        meaning: 'The function inside ∫ ... dx being integrated.',
      },
    ],
    formulas: [
      {
        label: 'Power Rule for Integration',
        expression: '∫ axⁿ dx = [ a / (n + 1) ] x^(n + 1) + c   (n ≠ −1)',
        notes: 'Raise exponent by 1, then divide by the NEW exponent!',
      },
      {
        label: 'Linear Substitution Rule',
        expression: '∫ (ax + b)ⁿ dx = [ (ax + b)^(n + 1) ] / [ a(n + 1) ] + c',
        notes: 'Remember to divide by inner coefficient a!',
      },
      {
        label: 'Standard Trig Integrals',
        expression: '∫ cos x dx = sin x + c   |   ∫ sin x dx = −cos x + c',
        notes: 'Double-check by differentiating your result: d/dx(−cos x) = +sin x.',
      },
    ],
    sections: [
      {
        heading: 'Reverse Power Rule and Recovering +c from a Point',
        paragraphs: [
          'Always expand brackets and split fractions into single power terms before integrating: to evaluate ∫(2x + 3)(x − 1) dx, multiply out to ∫(2x² + x − 3) dx first, getting (2/3)x³ + ½x² − 3x + c. There is no simple product rule to integrate factors directly.',
          'Whenever a WAEC question gives dy/dx = 6x − 4 and says "the curve passes through (2, 5)", integrate to get y = 3x² − 4x + c, then substitute x = 2, y = 5: 5 = 3(4) − 4(2) + c = 4 + c ⇒ c = 1, giving unique curve y = 3x² − 4x + 1.',
        ],
      },
      {
        heading: 'Evaluating Definite Integrals Without Sign Slips',
        paragraphs: [
          'For ∫₁³ (3x² − 2x) dx, find antiderivative [x³ − x²]₁³. Notice +c cancels automatically: (F(3) + c) − (F(1) + c) = F(3) − F(1).',
          'Substitute upper limit in brackets first, then subtract lower limit in brackets: (3³ − 3²) − (1³ − 1²) = (27 − 9) − (1 − 1) = 18 − 0 = 18. Putting brackets around F(a) protects against negative-sign errors when lower limit terms are negative.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Indefinite Integral',
        description: 'Returns a general algebraic family containing + c.',
        example: '∫(4x³ + 5) dx = x⁴ + 5x + c.',
      },
      {
        name: 'Initial-Value / Boundary Problem',
        description: 'Uses a known point (x₀, y₀) to pin down exact c.',
        example: 'dy/dx = 2x, y(0) = 7 ⇒ y = x² + 7.',
      },
      {
        name: 'Definite Integral',
        description: 'Evaluated between limits a and b to produce a pure numerical value.',
        example: '∫₀² 3x² dx = [x³]₀² = 8 − 0 = 8.',
      },
    ],
    characteristics: [
      'Integration is the exact inverse of differentiation: d/dx[∫f(x) dx] = f(x)',
      'Always add + c for indefinite integrals; omit + c in definite integrals',
      'Reversing integration limits flips the sign: ∫ₐᵇ f(x) dx = −∫_bᵃ f(x) dx',
      'Constant multiples pull safely outside: ∫k·f(x) dx = k ∫f(x) dx',
    ],
    advantages: [
      'Differentiating your answer checks integration accuracy in seconds',
      'Recovers displacement from velocity or total cost from marginal cost',
      'Definite integrals give exact areas bounded by curves and axes',
    ],
    disadvantages: [
      'Integrating term-by-term inside a product or quotient without expanding first (e.g. ∫x(x+1)dx ≠ (x²/2)(x²/2 + x))',
      'Omitting "+ c" in indefinite integrals or leaving x = 0 substitution undone (cos 0 = 1, NOT 0!)',
      'Confusing signs on trig integrals (∫sin x dx = −cos x + c, NOT +cos x)',
    ],
    table: {
      title: 'Differentiation vs Integration Side-by-Side',
      headers: ['Function', 'Derivative (d/dx)', 'Integral (∫ ... dx)'],
      rows: [
        ['k (constant)', '0', 'kx + c'],
        ['xⁿ (n ≠ −1)', 'n x^(n−1)', 'x^(n+1)/(n+1) + c'],
        ['sin x', 'cos x', '−cos x + c'],
        ['cos x', '−sin x', 'sin x + c'],
        ['(ax + b)ⁿ', 'a·n(ax + b)^(n−1)', '(ax + b)^(n+1)/[a(n+1)] + c'],
      ],
    },
    diagram: {
      title: 'Definite Integral F(b) − F(a) Area Link',
      ascii: `    y ^      _____ y = f(x)
      |    /#####|
      |   /######|   ∫ₐᵇ f(x) dx = F(b) − F(a)
      |  /#######|   (Sum of signed thin vertical strips from a to b)
    ──┴─┴────────┴───► x
        a        b`,
      description: 'Evaluating F(b) − F(a) sums infinitesimally thin strips beneath f(x) from x = a to x = b.',
    },
    workedExamples: [
      {
        problem: 'Evaluate ∫₁⁴ (3√x + 4/x²) dx.',
        steps: [
          'Rewrite in index form: ∫₁⁴ (3x^(1/2) + 4x⁻²) dx.',
          'Integrate term-by-term: [3 · x^(3/2)/(3/2) + 4 · x⁻¹/(−1)]₁⁴ = [2x^(3/2) − 4/x]₁⁴.',
          'Upper limit x = 4: 2(4^(3/2)) − 4/4 = 2(8) − 1 = 15.',
          'Lower limit x = 1: 2(1) − 4/1 = 2 − 4 = −2.',
          'Result: 15 − (−2) = 17.',
        ],
        answer: '17',
      },
      {
        problem: 'A curve has gradient dy/dx = 3x² − 4x + 2 and passes through (1, 6). Find its equation.',
        steps: [
          'Integrate dy/dx: y = ∫(3x² − 4x + 2) dx = x³ − 2x² + 2x + c.',
          'Substitute (1, 6): 6 = 1³ − 2(1)² + 2(1) + c = 1 − 2 + 2 + c = 1 + c.',
          'Solve for c: c = 5.',
        ],
        answer: 'y = x³ − 2x² + 2x + 5',
      },
    ],
    keyPoints: [
      'Expand brackets or split quotients before integrating',
      'Increase power by 1 and divide by the NEW power (n + 1)',
      'Always include + c for indefinite integrals; evaluate F(b) − F(a) for definite',
      '∫ sin x dx = −cos x + c; check cos 0 = 1 carefully on definite trig limits',
      'Velocity v = ds/dt ⇒ displacement s = ∫ v dt',
    ],
    topicSummary:
      'Integration reverses differentiation via the power rule and linear substitution, recovering exact functions from boundary conditions and evaluating definite integrals.',
    practiceQuestions: [
      {
        question: 'Find ∫ (8x³ − 6x + 4) dx.',
        answer: '2x⁴ − 3x² + 4x + c',
        explanation: '8(x⁴/4) − 6(x²/2) + 4x + c = 2x⁴ − 3x² + 4x + c.',
      },
      {
        question: 'Evaluate ∫₀² (3x² + 1) dx.',
        answer: '10',
        explanation: '[x³ + x]₀² = (8 + 2) − 0 = 10.',
      },
      {
        question: 'Find ∫ (2x − 1)³ dx.',
        answer: '(2x − 1)⁴ / 8 + c',
        explanation: 'Divide by new exponent 4 AND inner derivative 2: (2x − 1)⁴ / (4×2) + c.',
      },
      {
        question: 'Evaluate ∫₀^(π/2) cos x dx.',
        answer: '1',
        explanation: '[sin x]₀^(π/2) = sin(π/2) − sin 0 = 1 − 0 = 1.',
      },
      {
        question: 'Given ∫₀ᵏ (2x + 1) dx = 12 with k > 0, find k.',
        answer: 'k = 3',
        explanation: '[x² + x]₀ᵏ = k² + k = 12 ⇒ k² + k − 12 = 0 ⇒ (k + 4)(k − 3) = 0 ⇒ k = 3 (since k > 0).',
      },
      {
        question: 'Find ∫ (x³ − 4x)/x dx.',
        answer: 'x³/3 − 4x + c',
        explanation: 'Simplify integrand to (x² − 4) first, then integrate to x³/3 − 4x + c.',
      },
    ],
  },
  {
    id: 'ss3-math-6',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 11,
    title: 'Arithmetic of Finance',
    summary:
      'Annuities, sinking funds, mortgage/loan amortization, shares and dividends, debentures, bonds, and investment return comparison.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Beyond basic one-time compound deposits, banks, pension schemes, and stock markets move regular streams of money—monthly salaries saved into annuities, factory equipment replaced via sinking funds, and company shares paying annual dividends. Understanding financial arithmetic lets you evaluate real loans, yields, and investments mathematically.',
    definitions: [
      {
        term: 'Annuity',
        meaning: 'A sequence of equal fixed payments or deposits made at regular intervals (e.g., monthly rent, pension savings, loan repayments).',
      },
      {
        term: 'Future Value of Ordinary Annuity (S)',
        meaning: 'Total accumulated value of equal end-of-period deposits R earning compound rate i per period: S = R[(1 + i)ⁿ − 1] / i.',
      },
      {
        term: 'Present Value of Annuity (A)',
        meaning: 'Lump-sum loan amount repaid by n equal instalments R at rate i per period: A = R[1 − (1 + i)⁻ⁿ] / i.',
      },
      {
        term: 'Shares, Nominal Value & Market Value',
        meaning: 'Nominal (par) value is printed face price of a share; Market value is current stock-exchange trading price.',
      },
      {
        term: 'Dividend & Yield %',
        meaning: 'Dividend is profit paid per share (always declared on NOMINAL value!); Yield % = (Annual Dividend ÷ Market Price Paid) × 100%.',
      },
    ],
    formulas: [
      {
        label: 'Annuity Accumulation (Sinking Fund)',
        expression: 'S = R × [ (1 + i)ⁿ − 1 ] / i',
        notes: 'i = r/100 expressed as decimal per compounding period.',
      },
      {
        label: 'Loan Amortization / Mortgage Instalment',
        expression: 'R = (A · i) / [ 1 − (1 + i)⁻ⁿ ]',
        notes: 'Finds fixed periodic payment R needed to clear loan A in n periods.',
      },
      {
        label: 'Stock Dividend & Yield',
        expression: 'Dividend = (% declared) × Nominal Value   |   Yield % = (Dividend / Market Price) × 100%',
        notes: 'Key rule: Companies declare dividend % on Par Value, whereas investors measure Yield % on Market Price paid!',
      },
    ],
    sections: [
      {
        heading: 'Annuities, Sinking Funds and Geometric Series Link',
        paragraphs: [
          'Every annuity formula is simply a Geometric Progression (GP) sum! Suppose you deposit ₦100,000 at the END of each year for 3 years at 10% p.a. The first deposit earns 2 years’ interest (100,000 × 1.1²), the second earns 1 year (100,000 × 1.1¹), and the third earns 0 (100,000).',
          'Summing this GP with first term a = R and ratio (1 + i) gives S = R[(1 + i)ⁿ − 1] / i = 100,000 × (1.331 − 1) / 0.10 = ₦331,000. A company needing ₦S in n years solves this same formula backward for annual sinking-fund deposit R.',
        ],
      },
      {
        heading: 'Shares, Debentures, Dividends and True Investment Yield',
        paragraphs: [
          'If a company issues ₦1.00 ordinary shares currently trading on the Nigerian Exchange at ₦2.50 each and declares a 20% dividend, what does an investor buying 2,000 shares receive? Care is essential: Total investment = 2,000 × ₦2.50 = ₦5,000. Dividend per share = 20% of ₦1.00 (Nominal!) = ₦0.20.',
          'Therefore Total Dividend = 2,000 × ₦0.20 = ₦400. The investor’s actual Percentage Return (Yield) on ₦5,000 spent is (400 / 5,000) × 100% = 8%, NOT 20%!',
        ],
      },
    ],
    typesList: [
      {
        name: 'Ordinary Annuity vs Annuity Due',
        description: 'Ordinary pays at the END of each period; Annuity Due pays at the START (multiplying S or A by an extra (1 + i)).',
        example: 'Rent paid in advance is an annuity due.',
      },
      {
        name: 'Ordinary Shares vs Preference Shares / Debentures',
        description: 'Ordinary shares earn variable dividends after preference holders; debentures are fixed-interest company loans paid before any dividends.',
        example: '10% debenture pays 10% fixed interest regardless of profit.',
      },
      {
        name: 'At Par, Premium, or Discount',
        description: 'Market Price = Nominal (At Par); Market > Nominal (At Premium); Market < Nominal (At Discount).',
        example: '₦1.00 share sold at ₦1.40 is at a ₦0.40 premium.',
      },
    ],
    characteristics: [
      'Nominal value determines declared dividend amount; Market value determines purchase cost and investor yield',
      'Matching periodic rate i and period count n is vital (monthly ⇒ annual rate ÷ 12, years × 12)',
      'Sinking funds guarantee cash is ready to pay off a future bond or replace machinery',
      'Total interest paid on an amortized loan = (n × R) − Principal A',
    ],
    advantages: [
      'GP summation unifies both savings annuities and loan repayments conceptually',
      'Yield % allows fair comparison between bank savings interest and stock market shares',
      'Amortization separates fixed monthly payment into shrinking interest and rising principal reduction',
    ],
    disadvantages: [
      'Calculating dividend as (% declared) × Market Price instead of Nominal Value',
      'Forgetting to divide annual interest rate by 12 when instalments are monthly',
      'Using (1 + i)^n instead of (1 + i)^(-n) in Present Value of a loan',
    ],
    table: {
      title: 'Financial Instruments & Formulas',
      headers: ['Concept', 'Formula', 'Base Reference'],
      rows: [
        ['Sinking Fund Deposit R', 'R = S·i / [(1 + i)ⁿ − 1]', 'Target Future Sum S'],
        ['Loan Present Value A', 'A = R[1 − (1 + i)⁻ⁿ] / i', 'Regular Instalment R'],
        ['Share Dividend', 'Rate% × Nominal Value × Shares', 'Nominal (Par) Value'],
        ['Effective Yield %', '(Annual Dividend / Cost Paid) × 100%', 'Market Price'],
      ],
    },
    diagram: {
      title: 'Annuity Timeline (End-of-Period Deposits)',
      ascii: `  t = 0        t = 1        t = 2        t = 3
    │            │            │            │
                 R ───────────┴────────────► R(1+i)²
                              R ───────────► R(1+i)¹
                                           R
  Total Future Value S = R + R(1+i) + R(1+i)² = R[(1+i)³ − 1] / i`,
      description: 'Each periodic deposit compounds forward to the end date, forming a clean geometric series.',
    },
    workedExamples: [
      {
        problem: 'An investor buys 5,000 shares of nominal value ₦0.50 each at a market price of ₦1.25. If the company declares a 15% dividend, find (a) amount invested, (b) total dividend received, and (c) percentage yield.',
        steps: [
          '(a) Amount invested = 5,000 × ₦1.25 = ₦6,250.',
          '(b) Dividend per share = 15% of Nominal Value (₦0.50) = 0.15 × 0.50 = ₦0.075.',
          'Total dividend = 5,000 × ₦0.075 = ₦375.',
          '(c) Yield % = (375 / 6,250) × 100% = 6%.',
        ],
        answer: '(a) ₦6,250   (b) ₦375   (c) 6%',
      },
      {
        problem: 'A firm deposits ₦200,000 at the end of every year into a sinking fund earning 10% p.a. compound interest. Find the fund balance immediately after the 3rd deposit.',
        steps: [
          'Here R = 200,000, i = 0.10, n = 3.',
          'S = 200,000 × [(1.10)³ − 1] / 0.10 = 200,000 × (1.331 − 1) / 0.10.',
          'S = 200,000 × (0.331 / 0.10) = 200,000 × 3.31 = ₦662,000.',
        ],
        answer: '₦662,000',
      },
    ],
    keyPoints: [
      'Share dividends are ALWAYS calculated on Nominal (Par) Value',
      'Investor Yield % uses Actual Cash Spent (Market Price) as denominator',
      'Sinking fund / savings future value: S = R[(1 + i)ⁿ − 1]/i',
      'Loan present value: A = R[1 − (1 + i)⁻ⁿ]/i',
      'Brokerage commission adds to purchase cost and subtracts from sale proceeds',
    ],
    topicSummary:
      'Financial arithmetic uses compound-interest geometric series for annuities, sinking funds, and loans alongside nominal-vs-market yield calculations for stocks and debentures.',
    practiceQuestions: [
      {
        question: 'How many ₦1.00 shares selling at ₦1.60 each can be bought with ₦32,000 (ignoring brokerage)?',
        answer: '20,000 shares',
        explanation: '32,000 ÷ 1.60 = 20,000 shares.',
      },
      {
        question: 'If a ₦1.00 share trading at ₦2.00 pays a 24% dividend, what is the percentage yield?',
        answer: '12%',
        explanation: 'Dividend = ₦0.24; Yield = (0.24 / 2.00) × 100% = 12%.',
      },
      {
        question: 'A person borrows ₦100,000 and repays 12 monthly instalments of ₦9,200. Find total interest charged.',
        answer: '₦10,400',
        explanation: 'Total repaid = 12 × 9,200 = ₦110,400; interest = 110,400 − 100,000 = ₦10,400.',
      },
      {
        question: 'Compare 8% on ₦100 nominal at ₦80 market price vs 9% bank savings. Which gives better yield?',
        answer: '8% shares at ₦80 (10% yield > 9%)',
        explanation: 'Share yield = (8 / 80) × 100% = 10%, beating 9% bank interest.',
      },
      {
        question: 'At nominal rate 12% p.a. compounded quarterly, what are i and n for 2 years?',
        answer: 'i = 0.03 (3%), n = 8 quarters',
        explanation: '12%/4 = 3% per quarter; 2 × 4 = 8 periods.',
      },
      {
        question: 'Find future value of ₦50,000 deposited at the end of each year for 2 years at 8% p.a.',
        answer: '₦104,000',
        explanation: 'Year 1 deposit grows to 50,000(1.08) = 54,000; plus Year 2 50,000 = ₦104,000.',
      },
    ],
  },
  {
    id: 'ss3-mathematics-t2-s1',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'mathematics',
    order: 12,
    title: 'Differentiation Techniques Mastery',
    summary:
      'Chain rule (function of a function), product rule, quotient rule, derivatives of eˣ and ln x, and implicit differentiation basics.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Simple polynomials differentiate effortlessly with the power rule, but real functions lock expressions together inside brackets, products, and fractions—such as (3x² − 1)⁵, x² sin x, or (2x + 1)/(x − 3). Mastering Chain, Product, and Quotient rules gives you total control over differentiating any composite expression.',
    definitions: [
      {
        term: 'Chain Rule (Function of a Function)',
        meaning: 'If y = f(u) and u = g(x), then dy/dx = (dy/du) × (du/dx).',
      },
      {
        term: 'Product Rule',
        meaning: 'For product y = u(x)·v(x), dy/dx = u(dv/dx) + v(du/dx).',
      },
      {
        term: 'Quotient Rule',
        meaning: 'For fraction y = u(x)/v(x), dy/dx = [v(du/dx) − u(dv/dx)] / v².',
      },
      {
        term: 'Exponential Derivative (eᵏˣ)',
        meaning: 'd/dx(eˣ) = eˣ (the unique function equal to its own slope!); by chain rule, d/dx(e^(ax)) = a·e^(ax).',
      },
      {
        term: 'Natural Logarithm Derivative (ln x)',
        meaning: 'd/dx(ln x) = 1/x (x > 0), and d/dx[ln f(x)] = f′(x)/f(x).',
      },
    ],
    formulas: [
      {
        label: 'Chain Rule Shortcut',
        expression: 'd/dx [f(x)]ⁿ = n [f(x)]^(n−1) × f′(x)',
        notes: 'Differentiate the outer shell, leave inner g(x) untouched, then multiply by inner derivative!',
      },
      {
        label: 'Product Rule',
        expression: 'd/dx(uv) = u v′ + v u′',
        notes: 'Addition order does not matter: first × d(second) + second × d(first).',
      },
      {
        label: 'Quotient Rule',
        expression: 'd/dx(u / v) = (v u′ − u v′) / v²',
        notes: 'LOW d(HIGH) minus HIGH d(LOW) over LOW squared—order is STRICT because of minus!',
      },
    ],
    sections: [
      {
        heading: 'Applying the Chain Rule Rapidly',
        paragraphs: [
          'To differentiate y = (4x² − 3)⁵, set u = 4x² − 3 so y = u⁵. Then dy/du = 5u⁴ and du/dx = 8x. Multiplying gives dy/dx = 5(4x² − 3)⁴ × 8x = 40x(4x² − 3)⁴.',
          'The same rule handles roots and composite trig: d/dx[√(5x + 1)] = ½(5x + 1)^(−1/2) × 5 = 5 / [2√(5x + 1)], and d/dx[sin(3x)] = 3 cos(3x). Never forget that inner factor f′(x)!',
        ],
      },
      {
        heading: 'Product Rule vs Quotient Rule Simplification',
        paragraphs: [
          'In y = x²(2x + 1)³, identify u = x² (u′ = 2x) and v = (2x + 1)³ (v′ = 3(2x + 1)² × 2 = 6(2x + 1)²). Product rule yields dy/dx = x²[6(2x + 1)²] + (2x + 1)³(2x). Factor out common 2x(2x + 1)² to simplify cleanly to 2x(2x + 1)²[3x + (2x + 1)] = 2x(2x + 1)²(5x + 1).',
          'For quotient y = (x + 2)/(x − 3), use (v u′ − u v′)/v² = [(x − 3)(1) − (x + 2)(1)] / (x − 3)² = −5 / (x − 3)². Leave the denominator squared—never expand (x − 3)² unnecessarily!',
        ],
      },
    ],
    typesList: [
      {
        name: 'Composite Powers & Trig',
        description: 'Chain rule multiplies outer derivative by inner derivative.',
        example: 'd/dx[cos(2x − 1)] = −2 sin(2x − 1).',
      },
      {
        name: 'Algebraic × Exponential/Trig Products',
        description: 'Product rule preserves sum of mixed derivatives.',
        example: 'd/dx(x eˣ) = x eˣ + eˣ = eˣ(x + 1).',
      },
      {
        name: 'Rational Quotients',
        description: 'Quotient rule keeps squared denominator factored.',
        example: 'd/dx[x/(x+1)] = 1/(x+1)².',
      },
    ],
    characteristics: [
      'Chain rule handles functions nested inside powers, roots, trig, ln, or e^(...)',
      'Product rule is symmetric (u′v + uv′); Quotient rule is NOT (must start with v u′)',
      'Factoring common powers in product rule reveals stationary points immediately',
      'Always use radians for trigonometric calculus',
    ],
    advantages: [
      'Eliminates needing to expand high powers like (2x − 1)⁷ before differentiating',
      'Quotient rule differentiates algebraic fractions without negative-index errors',
      'Cleanly prepares expressions for second derivatives and optimization problems',
    ],
    disadvantages: [
      'Omitting inner derivative du/dx in chain rule (writing d/dx(3x+1)⁴ = 4(3x+1)³ instead of 12(3x+1)³)',
      'Swapping numerator terms in quotient rule to u v′ − v u′ (gives exact opposite sign!)',
      'Differentiating products as u′·v′ (multiplicatively instead of u v′ + v u′)',
    ],
    table: {
      title: 'Choosing the Right Differentiation Rule',
      headers: ['Structure', 'Rule', 'Formula'],
      rows: [
        ['f(g(x))', 'Chain Rule', 'f′(g(x)) · g′(x)'],
        ['u(x) · v(x)', 'Product Rule', 'u v′ + v u′'],
        ['u(x) / v(x)', 'Quotient Rule', '(v u′ − u v′) / v²'],
        ['e^(ax+b) / ln(ax+b)', 'Chain + Std', 'a e^(ax+b) / [a/(ax+b)]'],
      ],
    },
    diagram: {
      title: 'Quotient Rule Memory Aid',
      ascii: `      u   (HIGH)         LOW · d(HIGH) − HIGH · d(LOW)
  y = ─           ==>   ────────────────────────────────
      v   (LOW)                     (LOW)²`,
      description: 'Starting with LOW (v) protects the subtraction order in the quotient rule numerator.',
    },
    workedExamples: [
      {
        problem: 'Differentiate y = x³ sin(2x) with respect to x.',
        steps: [
          'Identify product u = x³ and v = sin(2x).',
          'u′ = 3x².',
          'By chain rule, v′ = cos(2x) × 2 = 2 cos(2x).',
          'Apply Product Rule u v′ + v u′: dy/dx = 2x³ cos(2x) + 3x² sin(2x) = x²[2x cos(2x) + 3 sin(2x)].',
        ],
        answer: 'x²[2x cos(2x) + 3 sin(2x)]',
      },
      {
        problem: 'Differentiate y = (3x − 1) / (2x + 5) using the quotient rule.',
        steps: [
          'u = 3x − 1 ⇒ u′ = 3;  v = 2x + 5 ⇒ v′ = 2.',
          'dy/dx = [v u′ − u v′] / v² = [(2x + 5)(3) − (3x − 1)(2)] / (2x + 5)².',
          'Expand numerator: (6x + 15) − (6x − 2) = 17.',
        ],
        answer: '17 / (2x + 5)²',
      },
    ],
    keyPoints: [
      'Chain rule: outer derivative (inner unchanged) × inner derivative',
      'Product rule: u v′ + v u′ (factor common expressions afterward)',
      'Quotient rule: (v u′ − u v′) / v² (low d-high minus high d-low over low²)',
      'd/dx(e^(ax)) = a e^(ax) and d/dx(ln(ax + b)) = a/(ax + b)',
      'Keep denominator v² unexpanded in factored form',
    ],
    topicSummary:
      'Chain, product, and quotient rules extend basic differentiation cleanly to nested functions, products, fractions, exponentials, and logarithms.',
    practiceQuestions: [
      {
        question: 'Differentiate y = (5x − 2)⁴ using the chain rule.',
        answer: '20(5x − 2)³',
        explanation: '4(5x − 2)³ × 5 = 20(5x − 2)³.',
      },
      {
        question: 'Differentiate y = x e^(3x).',
        answer: 'e^(3x)(3x + 1)',
        explanation: 'x(3e^(3x)) + e^(3x)(1) = e^(3x)(3x + 1).',
      },
      {
        question: 'Find dy/dx for y = √(x² + 9).',
        answer: 'x / √(x² + 9)',
        explanation: '½(x² + 9)^(−1/2) × 2x = x / √(x² + 9).',
      },
      {
        question: 'Differentiate y = x / (x − 2).',
        answer: '−2 / (x − 2)²',
        explanation: '[(x − 2)(1) − x(1)] / (x − 2)² = −2 / (x − 2)².',
      },
      {
        question: 'Differentiate y = ln(4x + 7).',
        answer: '4 / (4x + 7)',
        explanation: 'f′(x)/f(x) = 4 / (4x + 7).',
      },
      {
        question: 'Find the gradient of y = sin²x at x = π/4.',
        answer: '1',
        explanation: 'dy/dx = 2 sin x cos x = sin(2x); at x = π/4, sin(π/2) = 1.',
      },
    ],
  },
];
