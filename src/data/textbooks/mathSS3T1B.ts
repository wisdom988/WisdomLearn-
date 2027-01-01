import type { LessonTopic } from '../../types';

export const MATH_SS3_T1B_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-mathematics-t1-s2',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'mathematics',
    order: 5,
    title: 'Arithmetic & Financial Maths Review',
    summary:
      'Consolidating WAEC/JAMB profit and loss, successive discounts, VAT, simple and compound interest, depreciation, currency conversion, and income tax.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Commercial arithmetic is guaranteed to appear in both WAEC Objective and Theory Paper II—often disguising simple percentage changes inside VAT receipts, depreciating vehicles, or progressive tax bands. Mastering base-100 multipliers turns multi-step money stories into fast, reliable calculations.',
    definitions: [
      {
        term: 'Cost Price (CP) & Selling Price (SP)',
        meaning: 'CP is purchase outlay; SP is sales revenue; Profit % = ((SP − CP)/CP) × 100% (always divided by CP unless explicitly stated otherwise).',
      },
      {
        term: 'Marked Price & Trade Discount',
        meaning: 'Catalogue price before discount; two successive discounts of d₁% and d₂% multiply as (1 − d₁/100)(1 − d₂/100), NOT d₁ + d₂!',
      },
      {
        term: 'Compound Interest (CI)',
        meaning: 'Interest calculated periodically on principal plus accumulated prior interest: A = P(1 + r/100)ⁿ, with CI = A − P.',
      },
      {
        term: 'Reducing-Balance Depreciation',
        meaning: 'Annual asset value reduction at fixed percentage r%: Value after n years = P(1 − r/100)ⁿ.',
      },
      {
        term: 'Taxable Income',
        meaning: 'Gross annual income minus tax-free personal/family allowances before applying graduated tax rates.',
      },
    ],
    formulas: [
      {
        label: 'Profit / Loss Reverse Multiplier',
        expression: 'SP = CP × (1 ± p/100)  ⇒  CP = SP ÷ (1 ± p/100)',
        notes: 'Never subtract p% from SP directly to recover CP!',
      },
      {
        label: 'Compound Amount & Depreciation',
        expression: 'A = P(1 + r/100)ⁿ   (Growth)   |   V = P(1 − r/100)ⁿ   (Depreciation)',
        notes: 'If compounded half-yearly, halve r and double n.',
      },
      {
        label: 'Foreign Exchange Conversion',
        expression: 'Local Amount = Foreign Amount × Exchange Rate',
        notes: 'Track units cleanly by multiplying/dividing so unwanted currency cancels.',
      },
    ],
    sections: [
      {
        heading: 'Successive Percentage Changes & Reverse Percentage Trap',
        paragraphs: [
          'Suppose a wholesaler increases a ₦10,000 item by 20% and later offers a 20% clearance discount. Does it return to ₦10,000? NO! Increasing by 20% gives ₦12,000; discounting ₦12,000 by 20% cuts ₦2,400, landing at ₦9,600 (a net 4% loss). Multiplicatively: 1.20 × 0.80 = 0.96.',
          'Equally vital: if an item sells for ₦24,000 at a 20% profit, CP is NOT 80% of ₦24,000! Since ₦24,000 represents 120% of CP, CP = 24,000 ÷ 1.20 = ₦20,000.',
        ],
      },
      {
        heading: 'Depreciation, Commission & Graduated Tax Calculations',
        paragraphs: [
          'Commission on sales can combine a fixed basic salary plus a tiered percentage above a sales threshold (e.g., 5% on first ₦200,000 + 8% on excess). Subtract the threshold first before applying the higher rate!',
          'Similarly, in income tax questions, compute Total Relief/Allowances first, subtract from Gross Pay to obtain Taxable Income, then slice Taxable Income step-by-step into bands (first ₦X at 10%, next ₦Y at 15%, remainder at 20%).',
        ],
      },
    ],
    typesList: [
      {
        name: 'Simple Interest',
        description: 'Constant annual interest earned solely on initial principal.',
        example: 'I = PRT/100.',
      },
      {
        name: 'Compound Interest',
        description: 'Exponential growth earning interest on past interest.',
        example: '₦100,000 at 10% p.a. for 2 yrs → ₦121,000 (CI = ₦21,000).',
      },
      {
        name: 'Hire Purchase',
        description: 'Cash deposit plus total monthly instalments, usually exceeding cash price by hire-purchase interest.',
        example: 'HP Price − Cash Price = Extra Interest Paid.',
      },
    ],
    characteristics: [
      'Percentage profit and loss ALWAYS use Cost Price as denominator (100%)',
      'Discount is always calculated on Marked Price; VAT is added onto discounted net price',
      'Compound interest exceeds simple interest for any duration n > 1 period',
      'Successive discounts d₁% and d₂% equal a single discount of (d₁ + d₂ − d₁d₂/100)%',
    ],
    advantages: [
      'Decimal multipliers (×1.15, ×0.85) compress multi-step transactions into single-line calculations',
      'Dividing by (1 + r) avoids the classic reverse-percentage WAEC blunder',
      'Band-by-band tax tables organize arithmetic neatly for full method marks',
    ],
    disadvantages: [
      'Adding successive percentage changes directly (+20% then −20% ≠ 0%)',
      'Computing profit % as Profit ÷ SP instead of Profit ÷ CP',
      'Applying tax rates to Gross Income before subtracting tax-free allowances',
    ],
    table: {
      title: 'Commercial Arithmetic Multipliers',
      headers: ['Transaction', 'Multiplier on Base', 'Reverse Formula'],
      rows: [
        ['15% Profit', 'SP = 1.15 × CP', 'CP = SP ÷ 1.15'],
        ['12% Loss', 'SP = 0.88 × CP', 'CP = SP ÷ 0.88'],
        ['7.5% VAT Added', 'Total = 1.075 × Net', 'Net = Total ÷ 1.075'],
        ['10% Annual Depreciation (2 yrs)', 'V = P × (0.90)²', 'P = V ÷ 0.81'],
      ],
    },
    diagram: {
      title: 'Income Tax Band Pipeline',
      ascii: `  Gross Annual Income
         │  (subtract Personal + Children Allowances)
         ▼
  Taxable Income ──► [ First Band @ r₁% ] + [ Next Band @ r₂% ] + [ Balance @ r₃% ]
                                              │
                                              ▼
                                      Total Annual Tax`,
      description: 'Never tax allowances—subtract all reliefs first before slicing taxable income into rate bands.',
    },
    workedExamples: [
      {
        problem: 'A generator sold for ₦172,500 at a 15% profit. What would the selling price be to make a 20% profit?',
        steps: [
          '₦172,500 corresponds to 100% + 15% = 115% of Cost Price.',
          'CP = 172,500 ÷ 1.15 = ₦150,000.',
          'New SP for 20% profit = 1.20 × 150,000 = ₦180,000.',
        ],
        answer: '₦180,000',
      },
      {
        problem: 'A car bought for ₦4,000,000 depreciates by 10% in the first year and 15% in each subsequent year. Find its value after 3 years.',
        steps: [
          'After Year 1: 4,000,000 × (1 − 0.10) = 4,000,000 × 0.90 = ₦3,600,000.',
          'Years 2 and 3 (two more years at 15% each): 3,600,000 × (0.85)².',
          '0.85² = 0.7225.',
          'Final Value = 3,600,000 × 0.7225 = ₦2,601,000.',
        ],
        answer: '₦2,601,000',
      },
    ],
    keyPoints: [
      'Profit % and Loss % always have Cost Price in the denominator',
      'Recover CP from SP via division by (1 ± r), never by subtracting r% of SP',
      'Successive discounts multiply (1 − d₁)(1 − d₂) rather than adding',
      'Compound interest uses A = P(1 + r/100)ⁿ; depreciation uses V = P(1 − r/100)ⁿ',
      'Taxable Income = Gross Income − Allowances; then tax slice by slice',
    ],
    topicSummary:
      'Commercial arithmetic applies base-100 decimal multipliers to solve reverse percentages, compound growth/depreciation, discounts, and banded taxes accurately.',
    practiceQuestions: [
      {
        question: 'A phone costs ₦86,000 inclusive of 7.5% VAT. Find its price before VAT.',
        answer: '₦80,000',
        explanation: 'Price before VAT = 86,000 ÷ 1.075 = ₦80,000.',
      },
      {
        question: 'What single discount is equivalent to successive discounts of 20% and 10%?',
        answer: '28%',
        explanation: 'Multiplier = 0.80 × 0.90 = 0.72, representing 1 − 0.72 = 28% discount.',
      },
      {
        question: 'Find the compound interest on ₦50,000 for 2 years at 8% per annum.',
        answer: '₦8,320',
        explanation: 'A = 50,000 × (1.08)² = 50,000 × 1.1664 = ₦58,320; CI = 58,320 − 50,000 = ₦8,320.',
      },
      {
        question: 'An agent earns ₦30,000 monthly plus 4% commission on sales above ₦500,000. Find her total pay in a month with ₦1,250,000 sales.',
        answer: '₦60,000',
        explanation: 'Excess sales = 750,000; commission = 0.04 × 750,000 = ₦30,000; total = 30,000 + 30,000 = ₦60,000.',
      },
      {
        question: 'A laptop bought at ₦200,000 is sold on hire purchase: 25% deposit plus 12 monthly payments of ₦15,500. Find the extra paid over cash price.',
        answer: '₦36,000',
        explanation: 'Deposit = 50,000; instalments = 12 × 15,500 = 186,000; HP = 236,000; extra = ₦36,000.',
      },
      {
        question: 'If $1 = ₦1,500 and £1 = $1.25, convert £200 to Naira.',
        answer: '₦375,000',
        explanation: '£200 = 200 × 1.25 = $250; $250 × 1,500 = ₦375,000.',
      },
    ],
  },
  {
    id: 'ss3-mathematics-t1-s3',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'mathematics',
    order: 6,
    title: 'Logarithms & Surds WAEC Mastery',
    summary:
      'Mixed WAEC logarithm equations, change-of-base identity, four-figure antilogarithm calculations with bar characteristics, and radical equations.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Paper II Section A of WAEC routinely pairs a four-figure logarithm computation (involving powers, cube roots, and numbers less than 1) with an algebraic logarithm or surd equation. Mastering both the computational log-table layout and the exact change-of-base / quadratic-in-log tricks secures 12–15 easy marks.',
    definitions: [
      {
        term: 'Common Logarithm (log₁₀)',
        meaning: 'Exponent to which 10 must be raised to equal a positive number; composed of integer characteristic plus positive decimal mantissa.',
      },
      {
        term: 'Change-of-Base Law',
        meaning: 'Expressing a logarithm in any new base c: log_b(a) = log_c(a) / log_c(b) = 1 / log_a(b).',
      },
      {
        term: 'Extraneous Root',
        meaning: 'A candidate solution obtained by squaring or dropping logs that fails the original equation (e.g., negative argument of log, or negative square root equality).',
      },
      {
        term: 'Bar Characteristic Adjustment',
        meaning: 'Rewriting n̄.m before dividing by k so the negative integer part is an exact multiple of k plus a positive carry.',
      },
      {
        term: 'Quadratic Surd Equation',
        meaning: 'An equation where the unknown sits under a radical (e.g., √(3x + 1) = x − 1), solved by isolating the radical and squaring both sides.',
      },
    ],
    formulas: [
      {
        label: 'Three Core Log Laws',
        expression: 'log(AB) = log A + log B  |  log(A/B) = log A − log B  |  log(Aⁿ) = n log A',
        notes: 'Valid only when bases match and arguments A, B > 0.',
      },
      {
        label: 'Change of Base',
        expression: 'log_b(a) = log_c(a) ÷ log_c(b)   ⇒   log_b(a) · log_a(b) = 1',
        notes: 'Turns mixed-base equations like log₂x + log₄x = 6 into one base.',
      },
      {
        label: 'Log-to-Index Bridge',
        expression: 'log_b(N) = k   ⇔   N = bᵏ',
        notes: 'Use this whenever logs appear on only one side of an equation.',
      },
    ],
    sections: [
      {
        heading: 'Table Layout for Complex Expressions with Numbers < 1',
        paragraphs: [
          'Always construct a two-column WAEC table ("Number" on left, "Log" on right). Evaluate the numerator sum first, denominator sum second, subtract to obtain the quotient log, and THEN apply any outside power or root (like ∛ or ^(2/3)).',
          'Remember: if log = 2̄.4360 and you must divide by 3 for a cube root, rewrite −2 as −3 + 1 ⇒ (3̄ + 1.4360) ÷ 3 = 1̄.4787. Antilog(.4787) gives digits 3.011, shifted by characteristic 1̄ to 0.3011.',
        ],
      },
      {
        heading: 'Algebraic Log Equations and Checking Extraneous Roots',
        paragraphs: [
          'Suppose log₂(x − 1) + log₂(x + 1) = 3. Combine logs: log₂[(x − 1)(x + 1)] = 3 ⇒ x² − 1 = 2³ = 8 ⇒ x² = 9 ⇒ x = ±3. Check domain immediately: x = −3 gives log₂(−4), which is UNDEFINED! Hence only x = 3 is valid.',
          'For change-of-base problems such as log₂(x) + log₈(x) = 4: rewrite log₈(x) = log₂(x) / log₂(8) = (1/3)log₂(x). Thus (4/3)log₂(x) = 4 ⇒ log₂(x) = 3 ⇒ x = 8.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Four-Figure Log Table Evaluation',
        description: 'Powers, products, quotients, and roots of decimals rounded to 3 or 4 s.f.',
        example: '³√(0.0825 × 12.4 / 45.6).',
      },
      {
        name: 'Logarithmic Equation (Same Base)',
        description: 'Combine terms into a single log before applying exponential inverse or equating arguments.',
        example: 'log₁₀(5x) − log₁₀(x − 2) = 1 ⇒ 5x/(x − 2) = 10.',
      },
      {
        name: 'Mixed-Base Log Equation',
        description: 'Convert higher base to smaller prime base via change-of-base.',
        example: 'log₉(x) = ½ log₃(x).',
      },
    ],
    characteristics: [
      'Characteristic of N = integer power of 10 in scientific notation (0.045 = 4.5×10⁻² ⇒ char 2̄)',
      'log_b(1) = 0 and log_b(b) = 1 for every valid base b > 0, b ≠ 1',
      'Always verify roots inside original log arguments (> 0) and radical equations',
      'Rationalize surd coefficients cleanly before comparing rational/irrational terms',
    ],
    advantages: [
      'Two-column table prevents carrying and sign slips in long WAEC computations',
      'Change-of-base unifies log₃, log₉, log₂₇ effortlessly',
      'Domain check eliminates invalid negative roots automatically',
    ],
    disadvantages: [
      'Writing log(A + B) = log A + log B (completely false!)',
      'Accepting x = −3 from x² = 9 inside log(x − 1)',
      'Dividing bar characteristic 1̄.56 by 2 as 0̄.78 instead of (2̄ + 1.56)/2 = 1̄.78',
    ],
    table: {
      title: 'WAEC Log & Surd Quick Conversion Rules',
      headers: ['Pattern', 'Transformation', 'Example'],
      rows: [
        ['log_b(A) + log_b(B)', 'log_b(A × B)', 'log₂(4) + log₂(8) = log₂(32) = 5'],
        ['log_{bⁿ}(x)', '(1/n) log_b(x)', 'log₉(81) = ½ log₃(81) = 2'],
        ['√(ax + b) = cx + d', 'Square sides & check roots!', '√(x + 6) = x ⇒ x = 3 (reject −2)'],
        ['(p + q√r)/(u − v√r)', 'Multiply by u + v√r', 'Eliminates radical from bottom'],
      ],
    },
    diagram: {
      title: 'Four-Step Log Table Workflow',
      ascii: `  Numerator Logs (add) ──┐
                         ├──► Subtract (Num − Den) ──► Multiply/Divide by Power/Root ──► Antilog!
  Denominator Logs (add) ┘
  (Note: Use n̄ = -n + 0 for decimals; adjust down to multiple of k before ÷ k)`,
      description: 'Structured table flow avoids mixing negative characteristics with positive mantissas.',
    },
    workedExamples: [
      {
        problem: 'Solve the equation log₁₀(x² + 2x − 5) − log₁₀(x − 1) = 1.',
        steps: [
          'Combine LHS via quotient law: log₁₀[(x² + 2x − 5)/(x − 1)] = 1.',
          'Convert to index form (10¹ = 10): (x² + 2x − 5)/(x − 1) = 10.',
          'Multiply by (x − 1): x² + 2x − 5 = 10x − 10 ⇒ x² − 8x + 5 = 0. By quadratic formula: x = [8 ± √(64 − 20)]/2 = 4 ± √11.',
          'Check domain: when x = 4 − √11 ≈ 0.683, x − 1 < 0 (invalid log argument!). When x = 4 + √11 ≈ 7.317, both (x − 1) > 0 and (x² + 2x − 5) > 0 (valid!).',
        ],
        answer: 'x = 4 + √11',
      },
      {
        problem: 'Solve √(2x + 7) = x + 2 and verify all roots.',
        steps: [
          'Square both sides: 2x + 7 = (x + 2)² = x² + 4x + 4.',
          'Rearrange: x² + 2x − 3 = 0 ⇒ (x + 3)(x − 1) = 0 ⇒ x = −3 or x = 1.',
          'Check x = 1: LHS = √9 = 3, RHS = 1 + 2 = 3 (Valid).',
          'Check x = −3: LHS = √(−6+7) = 1, RHS = −3 + 2 = −1 (1 ≠ −1, Extraneous! Reject).',
        ],
        answer: 'x = 1',
      },
    ],
    keyPoints: [
      'Log arguments must be strictly positive (> 0); always check candidate roots',
      'Change-of-base converts log_{bⁿ}(x) into (1/n)log_b(x)',
      'Square-root equations can introduce extraneous roots—plug answers back in!',
      'In four-figure tables, mantissas are always positive even when characteristic has a bar',
      'Never split log(A + B) or √(A + B) term-by-term',
    ],
    topicSummary:
      'Logarithm laws, base changes, bar-notation roots, and extraneous-root checks solve advanced WAEC computational and algebraic radical-log questions.',
    practiceQuestions: [
      {
        question: 'Evaluate log₂(64) − log₃(1/27).',
        answer: '9',
        explanation: 'log₂(2⁶) − log₃(3⁻³) = 6 − (−3) = 9.',
      },
      {
        question: 'Solve log₅(x) + log₅(x − 4) = 1.',
        answer: 'x = 5',
        explanation: 'x(x − 4) = 5 ⇒ x² − 4x − 5 = 0 ⇒ x = 5 or −1 (reject −1 since x > 4).',
      },
      {
        question: 'Simplify log₄(x) + log₂(x) in terms of log₂(x).',
        answer: '(3/2) log₂(x)',
        explanation: 'log₄(x) = ½ log₂(x), so ½ log₂(x) + log₂(x) = (3/2) log₂(x).',
      },
      {
        question: 'Given log₁₀ 2 = 0.3010 and log₁₀ 3 = 0.4771, evaluate log₁₀(1.8).',
        answer: '0.2552',
        explanation: '1.8 = 18/10 = (2 × 3²)/10 ⇒ 0.3010 + 2(0.4771) − 1 = 1.2552 − 1 = 0.2552.',
      },
      {
        question: 'Divide 1̄.6400 by 4 using bar notation.',
        answer: '1̄.9100',
        explanation: '(4̄ + 3.6400) ÷ 4 = 1̄ + 0.9100 = 1̄.9100.',
      },
      {
        question: 'If x = 2 + √3, find the value of x + 1/x.',
        answer: '4',
        explanation: '1/(2+√3) = 2 − √3; therefore (2 + √3) + (2 − √3) = 4.',
      },
    ],
  },
  {
    id: 'ss3-mathematics-t1-s4',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'mathematics',
    order: 7,
    title: 'Mensuration of Compound Solids',
    summary:
      'Volume and surface area of composite solids (cylinders with hemispheres/cones), frustums of cones and pyramids, melting and recasting conservation.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Overhead water silos, fuel tankers, traditional clay pots, and concrete pillars are rarely single cones or simple cylinders—they combine cylinders with hemispherical domes or form truncated buckets called frustums. Mastering how exposed surfaces add while hidden interfaces disappear (and how volume stays invariant during melting) cracks every SS3 mensuration theory problem.',
    definitions: [
      {
        term: 'Composite (Compound) Solid',
        meaning: 'A 3D shape formed by joining or hollowing out standard solids (e.g., cylinder topped by a cone or hollowed by a hemisphere).',
      },
      {
        term: 'Frustum of a Cone or Pyramid',
        meaning: 'The lower portion left after slicing off the top smaller cone/pyramid parallel to the base.',
      },
      {
        term: 'Slant Height (l)',
        meaning: 'Distance from apex (or rim along slanted side) to base circumference: l = √(r² + h²) for a cone, or √((R−r)² + h²) for a frustum.',
      },
      {
        term: 'Exposed Total Surface Area',
        meaning: 'Sum of outer areas ONLY—excluding internal flat circular/polygonal faces glued together between joined parts.',
      },
      {
        term: 'Conservation of Volume',
        meaning: 'When a solid is melted and recast into smaller spheres or pipes (without waste), total volume remains strictly unchanged.',
      },
    ],
    formulas: [
      {
        label: 'Cylinder, Cone & Sphere Volumes',
        expression: 'V_cyl = πr²h   |   V_cone = ⅓πr²h   |   V_sphere = (4/3)πr³',
        notes: 'Hemisphere volume = ⅔πr³; curved surface area = 2πr².',
      },
      {
        label: 'Frustum of a Cone Volume',
        expression: 'V_frustum = ⅓πh(R² + Rr + r²)',
        notes: 'Also computable as Big Cone minus Small Cut-off Cone using similar triangles R/r = H/(H−h).',
      },
      {
        label: 'Curved Surface Area of Frustum',
        expression: 'CSA_frustum = π(R + r)l,   where l = √((R − r)² + h²)',
        notes: 'Add πR² + πr² only if the bucket/frustum is closed at both ends!',
      },
    ],
    sections: [
      {
        heading: 'Surface Area vs Volume of Joined and Hollowed Solids',
        paragraphs: [
          'Volume is ALWAYS additive (for joined parts) or subtractive (for drilled/hollowed cavities): a capsule made of cylinder + two hemispheres has Volume = πr²h + (4/3)πr³. Total Surface Area of that capsule equals Cylinder CSA (2πrh) + Sphere Area (4πr²)—do NOT add two circular flat bases hidden inside!',
          'Conversely, when a hemisphere is SCOOPED OUT of the flat top of a solid cylinder, Volume decreases by ⅔πr³, YET exposed Surface Area INCREASES (you lose flat circle πr² at the top, while gaining concave bowl area 2πr²: net gain +πr²)!',
        ],
      },
      {
        heading: 'Frustums Using Similar Triangles and Rate of Water Flow',
        paragraphs: [
          'Every frustum problem becomes simple once you draw the cross-section and relate big height H to cut-off height (H − h) by similar triangles: R / r = H / (H − h). For example, if R = 10 cm, r = 4 cm, and frustum height h = 12 cm, then 10/4 = H/(H−12) ⇒ 10H − 120 = 4H ⇒ H = 20 cm.',
          'Water-flow pipe problems treat flowing water in 1 second as a cylinder of cross-sectional area A and length equal to speed v: Volume per second = A × v.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Joined Exterior Composite',
        description: 'Cone-on-cylinder grain silo or capsule.',
        example: 'Total Area = CSA(cyl) + CSA(cone) + base (NO internal circles).',
      },
      {
        name: 'Truncated Frustum (Bucket / Lampshade)',
        description: 'Cone or square pyramid with apex sliced parallel to base.',
        example: 'Open bucket area = π(R+r)l + πr² (small bottom closed, big top open).',
      },
      {
        name: 'Recast / Hollow Pipe',
        description: 'Hollow cylinder metal volume = π(R² − r²)h.',
        example: 'Number of ball bearings = V_block ÷ V_sphere.',
      },
    ],
    characteristics: [
      'Volume of joined pieces adds; surface area omits hidden glued boundaries',
      'Similar solids scale linear length by k, area by k², and volume by k³',
      'Slant height l is ALWAYS strictly greater than perpendicular height h',
      'Keep π exact until the final multiplication to avoid intermediate rounding error',
    ],
    advantages: [
      'Cross-sectional right triangles reveal frustum heights and slant lengths cleanly',
      'Direct frustum formula ⅓πh(R²+Rr+r²) bypasses big-cone height mistakes',
      'Volume conservation quickly counts recast items or water rise inside tanks',
    ],
    disadvantages: [
      'Adding hidden interior flat circles (2πr²) to surface area of joined domes/cones',
      'Using vertical height h instead of slant height l in πrl',
      'Forgetting whether a bucket/lamp shade is open at the top or open at both ends',
    ],
    table: {
      title: 'Exposed Surface Area Check for Composite Shapes',
      headers: ['Shape', 'Exposed Surfaces Included', 'Formula'],
      rows: [
        ['Closed Capsule (Cyl + 2 Hemi)', 'Cyl CSA + 2 Hemi CSA', '2πrh + 4πr²'],
        ['Toy (Cone + Hemi, same r)', 'Cone CSA + Hemi CSA', 'πrl + 2πr²'],
        ['Open Frustum Bucket (base r)', 'Frustum CSA + Small Base', 'π(R+r)l + πr²'],
        ['Hollow Pipe (open ends)', 'Outer CSA + Inner CSA + 2 Rings', '2πh(R+r) + 2π(R²−r²)'],
      ],
    },
    diagram: {
      title: 'Frustum Cross-Section & Similar Triangles',
      ascii: `         /|\\
        / | \\  H − h  (Small Cone, radius r)
       /__|__\\
      /   |   \\ h     (Frustum Height)
     /____|____\\
       Radius R   ==>  R / r = H / (H − h)`,
      description: 'Cross-section splits the frustum height h from the removed apex height (H − h) using similar triangles.',
    },
    workedExamples: [
      {
        problem: 'A bucket in the shape of a frustum has bottom radius 7 cm, top radius 14 cm, and height 24 cm. Taking π = 22/7, find (a) its volume and (b) its total surface area (open at top).',
        steps: [
          '(a) V = ⅓πh(R² + Rr + r²) = ⅓ × (22/7) × 24 × (14² + 14×7 + 7²).',
          '14² + 98 + 49 = 196 + 98 + 49 = 343.',
          'V = (22/7) × 8 × 343 = 22 × 8 × 49 = 8,624 cm³.',
          '(b) Slant height l = √((R − r)² + h²) = √((14 − 7)² + 24²) = √(49 + 576) = √625 = 25 cm.',
          'Exposed area = π(R + r)l + πr² = (22/7)(21)(25) + (22/7)(49) = 66(25) + 154 = 1,650 + 154 = 1,804 cm².',
        ],
        answer: '(a) 8,624 cm³   (b) 1,804 cm²',
      },
      {
        problem: 'A solid metal sphere of radius 6 cm is melted and recast into small identical cones of radius 3 cm and height 4 cm. How many cones are formed?',
        steps: [
          'Volume of sphere = (4/3)π(6³) = (4/3)π(216) = 288π cm³.',
          'Volume of one cone = ⅓π(3²)(4) = 12π cm³.',
          'Number of cones = 288π ÷ 12π = 24 cones.',
        ],
        answer: '24 cones',
      },
    ],
    keyPoints: [
      'Volume adds for joined shapes and subtracts for cavities; π cancels cleanly when recasting',
      'Exposed surface area NEVER counts glued interior circles',
      'Frustum slant height: l = √((R − r)² + h²)',
      'Frustum volume = ⅓πh(R² + Rr + r²)',
      'Always convert mixed units (mm, cm, m) into one unit before substituting',
    ],
    topicSummary:
      'Compound mensuration combines standard volume and exposed-area rules with frustum formulas and volume conservation during melting or water flow.',
    practiceQuestions: [
      {
        question: 'Find the volume of a solid cylinder of radius 7 cm and height 10 cm topped by a hemisphere of radius 7 cm (π = 22/7).',
        answer: '2,258.67 cm³ (or 6776/3 cm³)',
        explanation: 'V = π(49)(10) + ⅔π(343) = 1540 + 718.67 = 2,258.67 cm³.',
      },
      {
        question: 'A cone of radius 6 cm and slant height 10 cm rests on a hemisphere of radius 6 cm. Find total surface area in terms of π.',
        answer: '132π cm²',
        explanation: 'Exposed Area = πrl + 2πr² = π(6)(10) + 2π(36) = 60π + 72π = 132π cm².',
      },
      {
        question: 'If two similar pyramids have heights 4 cm and 12 cm, and the smaller has volume 15 cm³, find the larger’s volume.',
        answer: '405 cm³',
        explanation: 'Scale factor k = 12/4 = 3; Volume scale = k³ = 27; V = 15 × 27 = 405 cm³.',
      },
      {
        question: 'Water flows through a pipe of cross-sectional area 5 cm² at 40 cm/s. How many litres flow in 1 minute (1 litre = 1,000 cm³)?',
        answer: '12 litres',
        explanation: 'Volume in 60 s = 5 × 40 × 60 = 12,000 cm³ = 12 litres.',
      },
      {
        question: 'A solid sphere of radius 3 cm is melted into tiny spheres of radius 1 cm. How many small spheres are obtained?',
        answer: '27',
        explanation: '(3/1)³ = 27 spheres.',
      },
      {
        question: 'Find the slant height of a frustum with radii 5 cm and 11 cm and vertical height 8 cm.',
        answer: '10 cm',
        explanation: 'l = √((11−5)² + 8²) = √(36 + 64) = √100 = 10 cm.',
      },
    ],
  },
  {
    id: 'ss3-mathematics-t1-s5',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'mathematics',
    order: 8,
    title: 'Latitude, Longitude & Great Circles',
    summary:
      'Earth sphere geometry, angular differences along meridians and parallels of latitude, radius r = R cos θ, surface distances, shortest great-circle routes, and local time.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Aviation navigators flying from Lagos (6.5°N, 3.4°E) to London (51.5°N, 0.1°W) or Accra to Cairo calculate curved distances across Earth’s nearly spherical surface (R ≈ 6,400 km). This chapter translates Earth’s grid of latitudes and longitudes into clean arc-length geometry and 24-hour time calculations.',
    definitions: [
      {
        term: 'Great Circle',
        meaning: 'Any circle on Earth’s surface whose centre coincides with Earth’s centre and whose radius equals R (all meridians of longitude and the Equator).',
      },
      {
        term: 'Small Circle (Parallel of Latitude θ)',
        meaning: 'Horizontal east-west circle at latitude θ°N or θ°S whose smaller radius equals r = R cos θ.',
      },
      {
        term: 'Latitude (θ) & Longitude (φ)',
        meaning: 'Latitude measures degrees North/South of the Equator (0°–90°); Longitude measures degrees East/West of the Greenwich Meridian (0°–180°).',
      },
      {
        term: 'Angular Difference (α)',
        meaning: 'Add angles on OPPOSITE sides of Equator or Greenwich (N+S or E+W); subtract angles on the SAME side (N−N, S−S, E−E, W−W).',
      },
      {
        term: 'Nautical Mile & Speed in Knots',
        meaning: '1 nautical mile (nm) = 1 minute (1/60°) of a great circle arc; speed of 1 knot = 1 nm/hour.',
      },
    ],
    formulas: [
      {
        label: 'Radius of Latitude Circle θ',
        expression: 'r = R cos θ',
        notes: 'Maximum at Equator (cos 0° = 1 ⇒ r = R); shrinks to 0 at Poles (cos 90° = 0).',
      },
      {
        label: 'Distance Along a Meridian (Great Circle)',
        expression: 'D = (α / 360°) × 2πR',
        notes: 'Used when two towns share the SAME longitude (moving N–S).',
      },
      {
        label: 'Distance Along Parallel of Latitude θ',
        expression: 'D = (α / 360°) × 2πR cos θ',
        notes: 'Always include cos θ! Never use R alone for non-equatorial East–West paths.',
      },
    ],
    sections: [
      {
        heading: 'Computing Angular Difference and Choosing R vs R cos θ',
        paragraphs: [
          'Always test whether the two cities share a longitude OR a latitude. If both lie on longitude 15°E (say A(20°N, 15°E) and B(10°S, 15°E)), you travel North–South along a Great Circle! Here angular difference α = 20° + 10° = 30° (opposite sides of Equator), and radius = R.',
          'If both lie on the SAME latitude (say P(60°N, 20°W) and Q(60°N, 40°E)), you travel East–West along a Small Circle of radius r = R cos 60° = 0.5R! Here α = 20° + 40° = 60° (opposite sides of Greenwich), so D = (60/360) × 2π(R cos 60°).',
        ],
      },
      {
        heading: 'Shortest Distance via the Pole & Local Time Zones',
        paragraphs: [
          'When two points lie on opposite sides of a meridian (e.g., 20°E and 160°W, adding to 180°!), the shortest path on Earth goes OVER the North or South Pole along the great circle! Polar angular separation from latitude θ₁ to θ₂ via North Pole = (90° − θ₁) + (90° − θ₂) = 180° − (θ₁ + θ₂).',
          'Because Earth rotates 360° every 24 hours, every 15° of longitude equals 1 hour (or 1° = 4 minutes). Moving EAST adds time ("East Gain Add"); moving WEST subtracts time.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Same Longitude (Meridian Arc)',
        description: 'Pure North–South great-circle journey; uses full Earth radius R.',
        example: 'D = (Δlat / 360) × 2πR.',
      },
      {
        name: 'Same Latitude (Parallel Arc)',
        description: 'East–West small-circle journey; uses shrunk radius R cos θ.',
        example: 'D = (Δlong / 360) × 2πR cos θ.',
      },
      {
        name: 'Antipodal / Over-the-Pole Great Circle',
        description: 'Longitudes sum to 180° (e.g. 30°E and 150°W) at same hemisphere.',
        example: 'Shortest angle α = 180° − (θ₁ + θ₂) using full radius R.',
      },
    ],
    characteristics: [
      'Opposite hemispheres ADD (N+S, E+W); same hemisphere SUBTRACTS (|N₁−N₂|, |E₁−E₂|)',
      'If E + W sum exceeds 180°, take the minor arc (360° − sum) instead',
      'Along any parallel of latitude θ, circumference = 2πR cos θ',
      '15° longitude difference = 1 hour local time shift',
    ],
    advantages: [
      'Quick mental check: 1° of a great circle ≈ 111.7 km (when R = 6,400 km)',
      'EGA rule (East Gain Add) avoids backward clock errors instantaneously',
      'Sketching the sphere cross-section prevents forgetting cos θ',
    ],
    disadvantages: [
      'Using R instead of R cos θ when calculating distance along latitude 40°N or 60°S',
      'Subtracting N and S latitudes instead of adding them across the Equator',
      'Using E−W sum > 180° instead of shorter minor arc (360° − sum)',
    ],
    table: {
      title: 'Latitude/Longitude Angle & Radius Summary',
      headers: ['Movement Type', 'Condition', 'Angular Difference α', 'Circle Radius'],
      rows: [
        ['Along Meridian (N–S)', 'Same Longitude', '|lat₁ ± lat₂|', 'R (Great Circle)'],
        ['Along Equator (E–W)', 'Both at 0° lat', '|long₁ ± long₂|', 'R (Great Circle)'],
        ['Along Parallel θ°', 'Same Latitude θ ≠ 0°', '|long₁ ± long₂|', 'R cos θ'],
        ['Local Time Difference', 'Any Δlong', 'Δlong ÷ 15° = hrs', 'East = +, West = −'],
      ],
    },
    diagram: {
      title: 'Cross-Section Showing Small Circle Radius r = R cos θ',
      ascii: `         N Pole
        /  |  \\
       P───┼───Q   <-- Latitude θ°N, radius r = O'Q = R cos θ
      /  O'|    \\
     |─────O─────| <-- Equator (0°), radius R
      \\    |    /
        \\  |  /
         S Pole    (Angle ∠QOO' = 90°−θ, so r = R sin(90°−θ) = R cos θ)`,
      description: 'Right triangle OO′Q links Earth radius R at latitude θ to the horizontal small-circle radius r = R cos θ.',
    },
    workedExamples: [
      {
        problem: 'Towns A(60°N, 15°W) and B(60°N, 75°E) lie on latitude 60°N. Taking R = 6,400 km and π = 3.142, calculate the distance AB along the parallel of latitude.',
        steps: [
          'Same latitude (60°N), opposite sides of Greenwich (15°W and 75°E): α = 15° + 75° = 90°.',
          'Radius of parallel 60°N: r = R cos 60° = 6,400 × 0.5 = 3,200 km.',
          'Distance AB = (90 / 360) × 2 × 3.142 × 3,200 = ¼ × 20,108.8 = 5,027.2 km.',
        ],
        answer: '5,027.2 km (or 5,027 km)',
      },
      {
        problem: 'A flight departs Town X(10°N, 30°E) at 09:30 local time and flies west for 6 hours to Town Y(10°N, 15°W). Find the local arrival time at Y.',
        steps: [
          'Time difference between 30°E and 15°W: Δlong = 30° + 15° = 45°.',
          '45° ÷ 15°/hr = 3 hours; since Y is WEST of X, Y is 3 hours BEHIND X.',
          'At departure (09:30 at X), local time at Y is 09:30 − 3:00 = 06:30.',
          'Add 6-hour flight duration: 06:30 + 6:00 = 12:30 local time at Y.',
        ],
        answer: '12:30 hours (12:30 p.m.)',
      },
    ],
    keyPoints: [
      'Opposite sides (N & S, or E & W) ADD; same side SUBTRACT',
      'North–South along same longitude uses full radius R; East–West at latitude θ uses R cos θ',
      'Every 15° longitude difference corresponds to 1 hour (4 minutes per degree)',
      'East Gain Add (EGA): cities further East are ahead in local time',
      'If two longitudes sum to 180°, the shortest path between equal latitudes may cross a Pole',
    ],
    topicSummary:
      'Earth geometry computes curved distances along meridians (radius R) and parallels of latitude (radius R cos θ) alongside 15°-per-hour local time conversions.',
    practiceQuestions: [
      {
        question: 'Find the angular difference between P(35°N, 10°E) and Q(15°S, 10°E).',
        answer: '50°',
        explanation: 'Opposite sides of Equator along same meridian: 35° + 15° = 50°.',
      },
      {
        question: 'What is the radius of the parallel of latitude 60°S if Earth radius R = 6,400 km?',
        answer: '3,200 km',
        explanation: 'r = R cos 60° = 6,400 × 0.5 = 3,200 km.',
      },
      {
        question: 'Calculate the shortest distance along the Equator between (0°, 20°E) and (0°, 50°E) in terms of π and R.',
        answer: 'πR / 6',
        explanation: 'α = 50° − 20° = 30°; D = (30/360) × 2πR = (1/12) × 2πR = πR/6.',
      },
      {
        question: 'When it is 14:00 GMT in London (0°), what is the local time in Cairo (30°E)?',
        answer: '16:00 (4:00 p.m.)',
        explanation: '30°E ÷ 15° = +2 hours ahead of GMT: 14:00 + 2:00 = 16:00.',
      },
      {
        question: 'If two towns are at (40°N, 25°E) and (40°N, 155°W), what is the shortest angular distance over the North Pole?',
        answer: '100°',
        explanation: '25° + 155° = 180° (opposite meridians); polar angle = (90°−40°) + (90°−40°) = 100°.',
      },
      {
        question: 'An airplane flies due North from (12°S, 4°E) at 600 km/h for 4 hours (use R = 6,400 km, π = 22/7). Estimate distance travelled.',
        answer: '2,400 km',
        explanation: 'Distance = speed × time = 600 × 4 = 2,400 km directly.',
      },
    ],
  },
];
