import type { ExtraSubjectTopic } from '../../types';

export const FM_SSS_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'fm-3',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'Third Term',
    order: 17,
    title: 'Limits and Differentiation Rules',
    summary:
      'Evaluating Limits (Factoring, Conjugates, x -> ∞), First Principles dy/dx, Power/Chain/Product/Quotient rules, Trig/Exp/Log derivatives, and Implicit Differentiation.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Average speed between Abuja and Kaduna tells a highway police radar nothing about the exact split-second your car flashed past a speed camera—that requires Instantaneous Rate of Change! Isaac Newton and Gottfried Leibniz invented Differential Calculus by letting interval h shrink toward zero (Limits), unlocking exact gradients of curved polynomials, waves, exponentials, and implicit ellipses cleanly.',
    definitions: [
      { term: 'Limit lim(x -> a) f(x)', meaning: 'Target value approached cleanly by f(x) as x gets arbitrarily close to a without necessarily plugging x = a directly (resolves 0/0 holes).' },
      { term: 'Derivative from First Principles', meaning: 'Exact instantaneous slope defined by dy/dx = lim(h -> 0) [f(x + h) − f(x)] / h.' },
      { term: 'Chain Rule (Composite Derivative)', meaning: 'Differentiating nested functions y = f(u) via dy/dx = (dy/du) · (du/dx)—multiply outer derivative by inner derivative!' },
      { term: 'Product & Quotient Rules', meaning: 'For u·v: u(dv/dx) + v(du/dx);   For u/v: [v(du/dx) − u(dv/dx)] / v² (denominator squared!).' },
      { term: 'Implicit Differentiation', meaning: 'Differentiating un-isolated equations mixing x and y (e.g., x² + xy + y² = 7) term by term while multiplying every y-derivative by (dy/dx) via Chain Rule.' },
    ],
    formulas: [
      { label: 'Core Derivative Rules Reference', expression: 'd/dx(xⁿ) = n xⁿ⁻¹;   d/dx(sin kx) = k cos kx;   d/dx(cos kx) = −k sin kx;   d/dx(tan kx) = k sec²kx\nd/dx(e^(kx)) = k e^(kx);   d/dx(ln x) = 1/x;   d/dx(ln f(x)) = f′(x)/f(x)', notes: 'Angles inside trig calculus MUST always be measured in RADIANS!' },
      { label: 'Product & Quotient Shortcuts', expression: '(uv)′ = u′v + uv′;     (u/v)′ = (v u′ − u v′) / v²', notes: 'Watch Quotient Rule order carefully: start with BOTTOM × Top-Derivative!' },
    ],
    sections: [
      {
        heading: 'Cracking Indeterminate Limits and First Principles',
        paragraphs: [
          'If direct substitution gives 0/0 (e.g., (x² − 9)/(x − 3) as x -> 3), NEVER shout "undefined"—factorize & cancel (x − 3) first to reveal lim (x + 3) = 6! For radical 0/0 limits like (√(x + 4) − 2)/x as x -> 0, multiply numerator and denominator by conjugate (√(x + 4) + 2). For limits as x -> ∞ on rational fractions, divide EVERY term by the highest power of x in the denominator!',
          'First Principles proofs for y = x² + 3x expand [(x + h)² + 3(x + h) − (x² + 3x)]/h = (2xh + h² + 3h)/h = 2x + h + 3 -> 2x + 3 as h -> 0!',
        ],
      },
      {
        heading: 'Chain, Product, Quotient, and Implicit Differentiation',
        paragraphs: [
          'On composite powers like y = (3x² − 5)⁴, never expand the 4th power! Chain Rule gives 4(3x² − 5)³ × (6x) = 24x(3x² − 5)³ immediately. For e^(sin x), differentiate outer e^(...) leaving e^(sin x), then multiply by inner (cos x)!',
          'In Implicit equations like x² + 3xy + y³ = 10, treat 3xy carefully with Product Rule: d/dx(3xy) = 3x(dy/dx) + 3y! Then collect ALL (dy/dx) terms together on the left and factor cleanly.',
        ],
      },
    ],
    typesList: [
      { name: '0/0 & ∞/∞ Limits', description: 'Factorization, conjugate surd cancellation, and highest-power division as x -> ∞.', example: 'lim(x->∞) (3x² + 1)/(2x² − 5) = 3/2.' },
      { name: 'Chain / Product / Quotient', description: 'Handles composite, multiplied, and fraction functions cleanly.', example: 'd/dx [x e^(2x)] = e^(2x) + 2x e^(2x) = (1 + 2x)e^(2x).' },
      { name: 'Implicit & Parametric dy/dx', description: 'Implicit differentiates y via dy/dx; Parametric uses dy/dx = (dy/dt) ÷ (dx/dt)!', example: 'Parametric (t², 2t): dy/dx = 2 / (2t) = 1/t.' },
    ],
    characteristics: [
      'Calculus derivative of cos x carries a NEGATIVE sign (−sin x); tan x becomes sec²x.',
      'In Quotient Rule, denominator v ALWAYS squares (v²) and v·u′ comes FIRST.',
      'Constant terms (including π or e²) ALWAYS differentiate to ZERO!',
      'Radians are mandatory for trig derivative formulas (never degrees!).',
    ],
    advantages: [
      'Chain Rule solves nested compositions in one line instead of tedious binomial expansion.',
      'Implicit differentiation finds tangent slopes on closed circles and ellipses effortlessly.',
      'Logarithmic differentiation (taking ln first) tames complicated multi-factor products/powers.',
    ],
    disadvantages: [
      'Swapping u′v − v′u reverses the sign of Quotient Rule entirely.',
      'Forgetting Product Rule on xy terms ruins implicit differentiation.',
      'Using degrees instead of radians introduces missing π/180 errors in trig motion problems.',
    ],
    table: {
      title: 'Standard Further Maths Derivatives Master Table',
      headers: ['Function y', 'Derivative dy/dx', 'Common Chain-Rule Extension'],
      rows: [
        ['xⁿ', 'n xⁿ⁻¹', '[f(x)]ⁿ -> n[f(x)]ⁿ⁻¹ f′(x)'],
        ['sin x', 'cos x', 'sin(ax + b) -> a cos(ax + b)'],
        ['cos x', '−sin x', 'cos(ax + b) -> −a sin(ax + b)'],
        ['tan x', 'sec²x', 'tan(ax) -> a sec²(ax)'],
        ['eˣ', 'eˣ', 'e^(f(x)) -> f′(x) e^(f(x))'],
        ['ln x', '1/x', 'ln[f(x)] -> f′(x) / f(x)'],
      ],
    },
    diagram: {
      title: 'Secant Line Approaching Instantaneous Tangent Limit (h -> 0)',
      ascii: '     y ^      / Curve f(x)\n       |    * Q(x+h, f(x+h))  --> Shrink h -> 0 --> Q slides down onto P!\n       |  * P(x, f(x))         Secant Chord Slope -> Exact Tangent dy/dx!',
      description: 'Letting Δx = h shrink smoothly toward zero transforms average secant slope into exact tangent gradient.',
    },
    workedExamples: [
      {
        problem: 'Evaluate (a) lim(x->2) (x² − 4)/(x² − x − 2), and (b) find dy/dx for y = (2x + 1)/(x² + 3).',
        steps: [
          '(a) Plugging x = 2 gives 0/0. Factorize: [(x − 2)(x + 2)] / [(x − 2)(x + 1)]. Cancel (x − 2) => (x + 2)/(x + 1).',
          'Evaluate at x = 2: (2 + 2)/(2 + 1) = 4/3.',
          '(b) Quotient Rule with u = 2x + 1 (u′ = 2), v = x² + 3 (v′ = 2x):',
          'dy/dx = [(x² + 3)(2) − (2x + 1)(2x)] / (x² + 3)² = (2x² + 6 − 4x² − 2x) / (x² + 3)² = (6 − 2x − 2x²) / (x² + 3)².',
        ],
        answer: '(a) 4/3; (b) (6 − 2x − 2x²) / (x² + 3)²',
      },
      {
        problem: 'Find dy/dx in terms of x and y for the implicit curve x² + 2xy − y³ = 5, and evaluate slope at (1, 2).',
        steps: [
          'Differentiate term-by-term with respect to x: 2x + [2x(dy/dx) + 2y] − 3y²(dy/dx) = 0.',
          'Group (dy/dx): (2x − 3y²)(dy/dx) = −2x − 2y.',
          'Solve: dy/dx = (2x + 2y) / (3y² − 2x).',
          'At (1, 2): dy/dx = (2(1) + 2(2)) / (3(4) − 2(1)) = 6 / 10 = 3/5.',
        ],
        answer: 'dy/dx = (2x + 2y)/(3y² − 2x); at (1, 2), slope = 3/5',
      },
    ],
    keyPoints: [
      'Factorize or rationalize 0/0 limits before plugging in the limit point.',
      'Master Product (u′v + uv′), Quotient ((vu′ − uv′)/v²), and Chain Rule.',
      'd/dx(cos x) = −sin x; d/dx(e^(kx)) = k e^(kx); d/dx(ln f(x)) = f′(x)/f(x).',
      'Implicit differentiation multiplies every y-derivative by dy/dx via Chain Rule.',
      'Parametric curves use dy/dx = (dy/dt) ÷ (dx/dt).',
    ],
    topicSummary:
      'Limits and differentiation rules unlock exact instantaneous slopes across polynomials, trig waveforms, exponentials, logarithms, and implicit curves.',
    practiceQuestions: [
      { question: 'Evaluate lim(x -> ∞) (4x³ − 2x + 1) / (2x³ + 5x² − 7).', answer: '2', explanation: 'Divide top and bottom by x³: (4 − 0 + 0) / (2 + 0 − 0) = 4/2 = 2.' },
      { question: 'Differentiate y = (4x − 3)⁵ with respect to x.', answer: '20(4x − 3)⁴', explanation: '5(4x − 3)⁴ × 4 = 20(4x − 3)⁴.' },
      { question: 'Find dy/dx for y = x² cos(3x).', answer: '2x cos(3x) − 3x² sin(3x)', explanation: 'Product rule: (2x)cos(3x) + x²(−3 sin 3x).' },
      { question: 'Differentiate y = ln(x² + 5) cleanly.', answer: '2x / (x² + 5)', explanation: 'f′(x) / f(x) = 2x / (x² + 5).' },
      { question: 'Given x = t² + 1 and y = t³ − 3t, find dy/dx at t = 2.', answer: '9/4', explanation: 'dy/dt = 3t²−3 = 9; dx/dt = 2t = 4 => dy/dx = 9/4.' },
      { question: 'Differentiate y = 3x² from First Principles using lim(h -> 0) [f(x+h) − f(x)]/h.', answer: '6x', explanation: '[3(x² + 2xh + h²) − 3x²]/h = 6x + 3h -> 6x as h -> 0.' },
    ],
  },
  {
    id: 'sss-further-maths-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'Third Term',
    order: 18,
    title: 'Maxima, Minima and Curve Sketching',
    summary:
      'Tangents & Normals, Turning points (d²y/dx² test vs Sign-Change test), Points of Inflection, Optimization word problems, Related Rates, and Small Increments.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Farmers want the largest possible fenced yam pen from 100 m of wire; soft-drink engineers want the cheapest aluminium tin holding 330 ml; balloon pilots want to know how fast radius expands when pumping helium! Differential Calculus converts all these real-world optimization and related-rates problems into clear two-line equations by locating stationary peaks and valleys where dy/dx = 0.',
    definitions: [
      { term: 'Stationary (Turning) Point', meaning: 'Point on y = f(x) where gradient vanishes completely (dy/dx = 0)—including Local Maxima, Local Minima, and Stationary Points of Inflection.' },
      { term: 'Second Derivative Test (d²y/dx²)', meaning: 'At a stationary point (dy/dx = 0): d²y/dx² < 0 confirms a LOCAL MAXIMUM; d²y/dx² > 0 confirms a LOCAL MINIMUM.' },
      { term: 'Point of Inflection', meaning: 'Point where curve concavity reverses from concave-up to concave-down (d²y/dx² = 0 and sign of d²y/dx² changes across the point!).' },
      { term: 'Related Rates of Change', meaning: 'Chain Rule linking time rates: dV/dt = (dV/dr) · (dr/dt) for expanding spheres, cones, and ripples.' },
      { term: 'Small Increment Approximation', meaning: 'Linear tangent estimate δy ≈ (dy/dx)·δx valid for tiny δx perturbations.' },
    ],
    formulas: [
      { label: 'Stationary Point Classification', expression: 'Set dy/dx = 0  ==>  d²y/dx² < 0 (MAXIMUM)  |  d²y/dx² > 0 (MINIMUM)  |  d²y/dx² = 0 (Check sign change!)', notes: 'Wait: If d²y/dx² = 0, NEVER jump blindly to Inflection—test dy/dx sign just left & right (e.g. y = x⁴ is a Minimum even with d²y/dx² = 0)!' },
      { label: 'Related Rates & Small Error Formula', expression: 'dy/dt = (dy/dx) · (dx/dt);     δy ≈ (dy/dx) · δx;     % Error in y ≈ (δy / y) × 100%', notes: 'Check signs: leaking volume means NEGATIVE dV/dt!' },
    ],
    sections: [
      {
        heading: 'Optimization: Maximizing Area/Volume and Minimizing Cost',
        paragraphs: [
          'Every WAEC Optimization problem follows a foolproof 4-step recipe: (1) Express target quantity (Area A, Volume V, Cost C) using constraints to eliminate extra variables until A depends ONLY on ONE variable x; (2) Compute dA/dx and set dA/dx = 0 to find critical x; (3) Confirm Maximum/Minimum strictly via d²A/dx²; (4) Answer the exact question (sometimes dimensions, sometimes Area itself!).',
          'For example, minimizing surface area S = πr² + 2πrh of an open tin of fixed volume V = πr²h substitutes h = V/(πr²) first into S(r) = πr² + 2V/r before differentiating with respect to r!',
        ],
      },
      {
        heading: 'Curve Sketching, Related Rates, and Linear Approximations',
        paragraphs: [
          'To sketch any polynomial or rational curve neatly: mark y-intercept (x = 0), x-intercepts (y = 0), vertical/horizontal asymptotes (where denominator = 0 or x -> ±∞), stationary turning points (dy/dx = 0), and check behaviour at extremes.',
          'Meanwhile, Related Rates like an inflating spherical balloon (dV/dt = 20 cm³/s) solve dr/dt directly from V = (4/3)πr³ => dV/dr = 4πr², so dr/dt = (dV/dt) / (4πr²)!',
        ],
      },
    ],
    typesList: [
      { name: 'Tangent & Normal Lines', description: 'Evaluates slope m_t = dy/dx at (x₁, y₁), and m_n = −1/m_t.', example: 'Used on curves y = x³ − 2x + 1 directly.' },
      { name: 'Maxima, Minima & Inflection', description: 'Stationary analysis via d²y/dx² and sign tables.', example: 'Cubics typically show 1 Local Max, 1 Local Min, and 1 Inflection midpoint.' },
      { name: 'Related Rates & Small Changes', description: 'Time derivatives via Chain Rule + percentage change estimates.', example: 'Estimate √(16.08) via y = √x at x = 16, δx = 0.08 -> 4 + (1/8)(0.08) = 4.01!' },
    ],
    characteristics: [
      'Gradient dy/dx = 0 at every horizontal turning point.',
      'Local Max has NEGATIVE second derivative (frowning curve); Local Min has POSITIVE second derivative (smiling curve).',
      'Always verify d²y/dx² explicitly in optimization problems—exams award specific marks for proving Max/Min!',
      'Decreasing rate (e.g., water draining or melting) uses NEGATIVE sign.',
    ],
    advantages: [
      'Solves industrial packaging, profit, and geometry optimizations rigorously.',
      'Estimates cube roots, errors, and measurement tolerances rapidly via δy ≈ y′·δx.',
      'Reveals exact curve geometry before any plotting software runs.',
    ],
    disadvantages: [
      'Assuming d²y/dx² = 0 guarantees Inflection fails on flat-bottomed curves like y = x⁴.',
      'Forgetting to check endpoints on closed intervals can miss absolute global extremes.',
      'Differentiating before eliminating second variable creates unsolvable multi-variable clutter.',
    ],
    table: {
      title: 'First & Second Derivative Behaviour Summary',
      headers: ['Calculus Sign', 'Curve Geometric Shape', 'Conclusion'],
      rows: [
        ['dy/dx > 0', 'Rising left-to-right', 'Strictly Increasing'],
        ['dy/dx < 0', 'Falling left-to-right', 'Strictly Decreasing'],
        ['dy/dx = 0 & d²y/dx² < 0', 'Concave downward peak (∩)', 'Local Maximum'],
        ['dy/dx = 0 & d²y/dx² > 0', 'Concave upward trough (∪)', 'Local Minimum'],
        ['d²y/dx² = 0 & concavity flips', 'S-bend crossover', 'Point of Inflection'],
      ],
    },
    diagram: {
      title: 'Cubic Curve Landmarks (Max, Inflection, Min)',
      ascii: '     * Max (y\'=0, y"<0)\n    / \\\n   /   * Inflection (y"=0)\n  /     \\   /\n         \\_/  Min (y\'=0, y">0)',
      description: 'Every non-monotonic cubic transitions cleanly from concave-down maximum through its central inflection into a concave-up minimum.',
    },
    workedExamples: [
      {
        problem: 'A farmer has 80 metres of wire mesh to fence a rectangular garden using a long existing stone wall as one side (so wire covers ONLY 3 sides: two widths x and one length y). Find x and y maximizing garden Area, and the maximum Area.',
        steps: [
          'Wire constraint: 2x + y = 80 => y = 80 − 2x.',
          'Area A(x) = x · y = x(80 − 2x) = 80x − 2x².',
          'Differentiate: dA/dx = 80 − 4x = 0 => 4x = 80 => x = 20 m; then y = 80 − 2(20) = 40 m.',
          'Verify Maximum: d²A/dx² = −4 < 0 => Confirmed Maximum!',
          'Maximum Area = 20 × 40 = 800 m².',
        ],
        answer: 'Width x = 20 m, Length y = 40 m; Maximum Area = 800 m²',
      },
      {
        problem: 'Oil leaks into a circular calm puddle whose radius r grows at dr/dt = 0.5 cm/s. Find the rate at which Area A is increasing when radius reaches r = 10 cm (leave π in answer).',
        steps: [
          'Area of circle A = π r² => dA/dr = 2πr.',
          'Chain Rule: dA/dt = (dA/dr) · (dr/dt) = (2πr) · (0.5) = πr.',
          'At r = 10 cm: dA/dt = 10π cm²/s (≈ 31.4 cm²/s).',
        ],
        answer: 'dA/dt = 10π cm²/s',
      },
    ],
    keyPoints: [
      'Set dy/dx = 0 to locate stationary turning points.',
      'd²y/dx² < 0 confirms Maximum; d²y/dx² > 0 confirms Minimum.',
      'In optimization, eliminate extra variables using constraint FIRST before differentiating.',
      'Related Rates link quantities smoothly via Chain Rule: dA/dt = (dA/dr)(dr/dt).',
      'Small approximation δy ≈ (dy/dx) δx calculates rapid error propagation.',
    ],
    topicSummary:
      'Stationary point diagnostics, optimization problems, curve sketching, and related rates harness derivatives directly for maximum efficiency and precision modelling.',
    practiceQuestions: [
      { question: 'Find the stationary points of y = x³ − 3x² − 9x + 5 and classify each using d²y/dx².', answer: '(−1, 10) Maximum; (3, −22) Minimum', explanation: 'y′ = 3x²−6x−9 = 3(x−3)(x+1) = 0; y" = 6x−6 (<0 at −1, >0 at 3).' },
      { question: 'Find the Point of Inflection of y = x³ − 6x² + 4x + 1.', answer: '(2, −7)', explanation: 'y" = 6x − 12 = 0 => x = 2; y(2) = 8 − 24 + 8 + 1 = −7.' },
      { question: 'Find equations of Tangent and Normal to y = x² − 3x + 4 at x = 2.', answer: 'Tangent: y = x; Normal: x + y − 4 = 0', explanation: 'y(2)=2; y′=2x−3 => slope 1; Normal slope −1.' },
      { question: 'Two positive numbers satisfy x + y = 24. Find their maximum possible product P = xy.', answer: '144 (at x = y = 12)', explanation: 'P = 24x − x² => P′ = 24 − 2x = 0 => x = 12, P = 144.' },
      { question: 'Use small increment δy ≈ (dy/dx)δx on y = x³ at x = 2 to approximate (2.01)³.', answer: '8.12', explanation: 'dy/dx = 3(2)² = 12; 8 + 12(0.01) = 8.12.' },
      { question: 'If volume of a cube expands at 24 cm³/s, find rate side length s increases when s = 2 cm.', answer: '2 cm/s', explanation: 'V = s³ => dV/dt = 3s²(ds/dt) => 24 = 3(4)(ds/dt) => ds/dt = 2 cm/s.' },
    ],
  },
  {
    id: 'sss-further-maths-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'Third Term',
    order: 19,
    title: 'Integration Techniques and Definite Areas',
    summary:
      'Antiderivatives, Definite Integrals, u-Substitution, Integration by Parts, Trig & Partial Fraction Integrals, Area under/between curves, and Solids of Revolution.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Differentiation slices smooth curves into instantaneous rates; Integration runs that movie backward—summing infinitely many paper-thin slices to compute exact curved Areas, Water Tank Volumes, Total Distance traveled, and Work Done! Beyond basic power rules, Further Mathematics equips you with four heavy-lifting tools: u-Substitution, Trig Double-Angle conversion, Partial Fractions, and Integration by Parts.',
    definitions: [
      { term: 'Indefinite Integral (Antiderivative)', meaning: 'Reverse differentiation ∫ f(x) dx = F(x) + C, always carrying an arbitrary Constant of Integration C.' },
      { term: 'Definite Integral ∫ₐᵇ f(x) dx', meaning: 'Net signed area between y = f(x) and x-axis from x = a to x = b: F(b) − F(a) (C cancels!).' },
      { term: 'Integration by Substitution (u-sub)', meaning: 'Reversing Chain Rule by setting u = g(x) and du = g′(x)dx—converting limits cleanly into u-limits on definite integrals!' },
      { term: 'Integration by Parts', meaning: 'Reversing Product Rule via ∫ u dv = uv − ∫ v du, guided by ILATE/LIATE priority for choosing u (Log -> Inverse -> Algebraic -> Trig -> Exp).' },
      { term: 'Volume of Revolution', meaning: 'Solid spun 360° around the x-axis has exact volume V = π ∫ₐᵇ y² dx (around y-axis: π ∫ cᵈ x² dy).' },
    ],
    formulas: [
      { label: 'Core Integrals Reference', expression: '∫ xⁿ dx = xⁿ⁺¹/(n+1) + C (n≠−1);   ∫ (1/x) dx = ln|x| + C;   ∫ e^(kx) dx = (1/k)e^(kx) + C\n∫ sin(kx) dx = −(1/k)cos(kx) + C;   ∫ cos(kx) dx = (1/k)sin(kx) + C;   ∫ sec²x dx = tan x + C', notes: 'Wait: Check derivative of your integral mentally—cos differentiates to −sin, so ∫ sin is NEGATIVE cos!' },
      { label: 'Trig Squares & Area Between Two Curves', expression: '∫ sin²x dx = ∫ ½(1 − cos 2x) dx;   ∫ cos²x dx = ∫ ½(1 + cos 2x) dx\nArea Between Curves = ∫ₐᵇ (Top Curve − Bottom Curve) dx', notes: 'Split definite areas across x-axis crossings so negative areas below x-axis do not cancel!' },
    ],
    sections: [
      {
        heading: 'Choosing the Right Integration Technique Fast',
        paragraphs: [
          '1. Look for f′(x) / f(x) -> immediately ln|f(x)| + C (e.g., ∫ 2x/(x² + 5) dx = ln(x² + 5) + C)!',
          '2. Look for nested powers/roots like ∫ x √(x² + 4) dx -> u-Substitution: set u = x² + 4 => du = 2x dx! For ∫ sin²x dx or ∫ cos²x dx -> NEVER use u-sub; rewrite using cos 2x identities cleanly! For Rational fractions -> Partial Fractions first! For mixed products like ∫ x e²ˣ dx or ∫ x ln x dx -> Integration by Parts!',
        ],
      },
      {
        heading: 'Areas Under/Between Curves and Volumes of Revolution',
        paragraphs: [
          'When finding physical Area bounded by y = x² − 4 and x-axis from x = 0 to x = 3: note the curve dips BELOW the x-axis from 0 to 2 (giving a negative integral!) and rises ABOVE from 2 to 3. Always integrate [0, 2] and take its absolute value BEFORE adding [2, 3]!',
          'Similarly, spinning y = √x around the x-axis from x = 1 to x = 4 sweeps circular discs of radius y: V = π ∫₁⁴ (√x)² dx = π ∫₁⁴ x dx = π [x²/2]₁⁴ = π(8 − 0.5) = 7.5π cubic units!',
        ],
      },
    ],
    typesList: [
      { name: 'u-Substitution & f′/f Logarithms', description: 'Handles composite nests and logarithmic numerators matching denominator derivatives.', example: '∫ cos x · sin³x dx = (1/4) sin⁴x + C.' },
      { name: 'Integration by Parts (LIATE)', description: '∫ u dv = uv − ∫ v du; picks Log/Algebraic first for u (except ∫ ln x dx sets u = ln x, dv = 1 dx!).', example: '∫ x cos x dx = x sin x + cos x + C.' },
      { name: 'Area & Volume Applications', description: 'Area between intersections f(x) = g(x), and V = π ∫ y² dx.', example: 'Always solve f(x) = g(x) first to locate integration limits!' },
    ],
    characteristics: [
      'Indefinite integrals MUST include "+ C"; definite integrals cancel C automatically.',
      'Never compute ∫ sin²x dx as (sin³x)/3—always convert to ½(1 − cos 2x) first!',
      'Swap definite limits to u-values whenever applying u-substitution.',
      'Volume of revolution ALWAYS squares y BEFORE integrating and multiplies by π.',
    ],
    advantages: [
      'Computes exact areas, curved volumes, and variable physical work impossible via simple geometry.',
      'Partial fractions turn complex engineering rational integrands into clean ln|x − a| sums.',
      'LIATE priority selects u reliably on Integration by Parts without infinite loops.',
    ],
    disadvantages: [
      'Forgetting absolute area splitting across x-intercepts produces false zero net areas.',
      'Omitting inner derivative reciprocal 1/k inside ∫ e³ˣ dx or ∫ sin(2x) dx loses constant multipliers.',
      'Forgetting π or forgetting to square y ruins Volume of Revolution marks.',
    ],
    table: {
      title: 'Integration Strategy Selector',
      headers: ['Integrand Pattern', 'Best Technique', 'Example Result'],
      rows: [
        ['f′(x) / f(x)', 'Direct Logarithm', '∫ 3/(3x + 2) dx = ln|3x + 2| + C'],
        ['f′(x) · g(f(x))', 'u-Substitution u = f(x)', '∫ 2x e^(x²) dx = e^(x²) + C'],
        ['sin²x or cos²x', 'Double-Angle cos 2x', '∫ cos²x dx = x/2 + (1/4)sin 2x + C'],
        ['xⁿ eˣ, xⁿ sin x, xⁿ ln x', 'Integration by Parts', '∫ x eˣ dx = x eˣ − eˣ + C'],
        ['P(x) / [(x − a)(x − b)]', 'Partial Fractions first', 'Splits into A ln|x−a| + B ln|x−b|'],
      ],
    },
    diagram: {
      title: 'Disc Method for Volume of Revolution V = π ∫ y² dx',
      ascii: '   y ^       ____ Curve y = f(x)\n     |      /    \\   Slice radius y, thickness dx\n     +-----======+----> x (Spun 360° around x-axis)\n            a    b   Disc Volume = π y² dx',
      description: 'Summing infinitely thin circular discs of cross-sectional area πy² yields exact 3D rotational volume.',
    },
    workedExamples: [
      {
        problem: 'Evaluate by Integration by Parts: ∫ x e^(2x) dx, and hence compute ∫₀¹ x e^(2x) dx.',
        steps: [
          'Choose LIATE: u = x (Algebraic => du = dx), dv = e^(2x) dx (Exponential => v = ½ e^(2x)).',
          'Formula ∫ u dv = uv − ∫ v du = (x)(½ e^(2x)) − ∫ ½ e^(2x) dx.',
          'Integrate remaining term: = ½ x e^(2x) − ¼ e^(2x) + C.',
          'Definite [0, 1]: [½(1)e² − ¼e²] − [0 − ¼e⁰] = ¼e² + ¼ = (e² + 1)/4.',
        ],
        answer: '½x e^(2x) − ¼e^(2x) + C; Definite = (e² + 1)/4',
      },
      {
        problem: 'Find the Area enclosed between the line y = x + 2 and the parabola y = x².',
        steps: [
          'Find intersection points: x² = x + 2 => x² − x − 2 = 0 => (x − 2)(x + 1) = 0 => x = −1 and x = 2.',
          'On [−1, 2], test x = 0: line y = 2 sits ABOVE parabola y = 0.',
          'Area = ∫₋₁² [(x + 2) − x²] dx = [x²/2 + 2x − x³/3]₋₁².',
          'Upper (2): (2 + 4 − 8/3) = 10/3. Lower (−1): (1/2 − 2 + 1/3) = −7/6.',
          'Area = 10/3 − (−7/6) = 20/6 + 7/6 = 27/6 = 9/2 = 4.5 square units.',
        ],
        answer: '4.5 square units (9/2)',
      },
    ],
    keyPoints: [
      'Always add "+ C" to indefinite integrals; evaluate F(b) − F(a) on definite integrals.',
      'Use Double Angle identities cos 2x to integrate sin²x and cos²x.',
      'LIATE picks u cleanly in Integration by Parts (Logs before Algebra before Trig/Exp).',
      'Area between curves = ∫ (Upper − Lower) dx between exact intersection x-limits.',
      'Volume about x-axis = π ∫ y² dx.',
    ],
    topicSummary:
      'Integration techniques reverse differentiation systematically across substitutions, parts, partial fractions, and trig forms to calculate enclosed areas and 3D rotational volumes.',
    practiceQuestions: [
      { question: 'Evaluate ∫₁³ (3x² − 4x + 1) dx.', answer: '12', explanation: '[x³ − 2x² + x]₁³ = (27 − 18 + 3) − (1 − 2 + 1) = 12 − 0 = 12.' },
      { question: 'Find ∫ (6x) / (x² + 1) dx.', answer: '3 ln(x² + 1) + C', explanation: '3 × ∫ 2x/(x² + 1) dx = 3 ln(x² + 1) + C.' },
      { question: 'Evaluate ∫₀^(π/2) sin(2x) dx.', answer: '1', explanation: '[−½ cos(2x)]₀^(π/2) = (−½ cos π) − (−½ cos 0) = +½ + ½ = 1.' },
      { question: 'Use Integration by Parts to find ∫ ln x dx.', answer: 'x ln x − x + C', explanation: 'Set u = ln x (du = 1/x dx), dv = dx (v = x): x ln x − ∫ 1 dx = x ln x − x + C.' },
      { question: 'Find the volume generated when y = 2x from x = 0 to x = 3 rotates 360° about the x-axis.', answer: '36π cubic units', explanation: 'π ∫₀³ 4x² dx = π [4x³/3]₀³ = 36π (matches cone 1/3 π r² h = 1/3 π (36)(3) = 36π!).' },
      { question: 'Find ∫ (1 + sin x) / cos²x dx (hint: split fraction!).', answer: 'tan x + sec x + C', explanation: '∫ (sec²x + sec x tan x) dx = tan x + sec x + C.' },
    ],
  },
  {
    id: 'sss-further-maths-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'Third Term',
    order: 20,
    title: 'Kinematics with Calculus',
    summary:
      'Variable-acceleration motion connecting Displacement s(t), Velocity v(t) = ds/dt, and Acceleration a(t) = dv/dt = v(dv/ds), Distance vs Displacement, and Velocity–Time areas.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Classic SUVAT equations (v = u + at, s = ut + ½at²) work ONLY when acceleration stays strictly constant—yet rockets burning fuel, cars braking smoothly, and bungee jumpers accelerate unevenly every millisecond! Calculus Kinematics bridges displacement, velocity, and acceleration smoothly for ANY arbitrary time function by differentiating downward (s -> v -> a) and integrating upward (a -> v -> s)!',
    definitions: [
      { term: 'Displacement s(t) vs Distance', meaning: 'Displacement tracks signed net position from Origin; Total Distance adds absolute lengths moved forward AND backward (splitting at v = 0 turns!).' },
      { term: 'Instantaneous Velocity v(t)', meaning: 'First time derivative of displacement: v = ds/dt (turning stationary rest occurs strictly where v = 0).' },
      { term: 'Instantaneous Acceleration a(t)', meaning: 'Rate of change of velocity: a = dv/dt = d²s/dt² = v(dv/ds).' },
      { term: 'Momentary Rest', meaning: 'Exact instant(s) t where particle pauses to reverse direction: solve v(t) = 0.' },
      { term: 'Velocity-Time Graph Area', meaning: 'Exact definite integral ∫ v(t) dt measuring net displacement during interval [t₁, t₂].' },
    ],
    formulas: [
      { label: 'Calculus Kinematics Chain (s <-> v <-> a)', expression: 'Differentiate DOWN:  s(t) --(d/dt)--> v(t) --(d/dt)--> a(t)\nIntegrate UP:       a(t) --(∫ dt)--> v(t) + C₁ --(∫ dt)--> s(t) + C₂', notes: 'Wait: ALWAYS use given initial conditions (e.g., t=0, v=u, s=s₀) to solve C₁ and C₂ immediately!' },
      { label: 'Position-Dependent Acceleration Formula', expression: 'a = v · (dv/ds)   ==>   ∫ a ds = ½ v² + C', notes: 'Essential when a is given in terms of displacement s instead of time t!' },
    ],
    sections: [
      {
        heading: 'Differentiating Displacement to Velocity and Acceleration',
        paragraphs: [
          'Suppose a train leaves O with position s = t³ − 6t² + 9t metres. Differentiate once: v = ds/dt = 3t² − 12t + 9 m/s. Factor v = 3(t − 1)(t − 3) = 0 to discover the train stops at t = 1 s and t = 3 s!',
          'Watch Total Distance vs Net Displacement from t = 0 to t = 4 s: Plugging t = 4 into s(t) gives Net Displacement = 64 − 96 + 36 = 4 m. Yet the train walked forward to s(1) = 4 m, reversed backward to s(3) = 0 m (+4 m backward!), and returned to s(4) = 4 m (+4 m forward!)—giving Total Distance = 4 + 4 + 4 = 12 metres!',
        ],
      },
      {
        heading: 'Integrating Acceleration with Initial Conditions',
        paragraphs: [
          'Suppose acceleration a = 6t − 4 m/s², starting from rest (v = 0 when t = 0) at s = 5 m. Step 1 integrate a: v(t) = 3t² − 4t + C₁; plug (0, 0) => C₁ = 0. Step 2 integrate v: s(t) = t³ − 2t² + C₂; plug (0, 5) => C₂ = 5! Never assume integration constants equal zero—always check (t = 0) values!',
          'And watch out for a = f(s) questions (e.g., a = 4s): use Chain Rule a = dv/dt = (dv/ds)(ds/dt) = v(dv/ds), separate variables v dv = 4s ds, and integrate ½v² = 2s² + C!',
        ],
      },
    ],
    typesList: [
      { name: 'Polynomial & Trig Time Functions', description: 'Differentiates s(t) down to v(t), a(t) or integrates a(t) upward.', example: 'Maximum velocity occurs strictly where dv/dt = a = 0!' },
      { name: 'Total Distance vs Displacement', description: 'Finds v(t) = 0 reversal instants inside [t₁, t₂] and sums |Δs| pieces.', example: 'Prevents forward and backward trips from cancelling out!' },
      { name: 'Multi-Stage Velocity–Time Graphs', description: 'Trapezium/Triangle area equals displacement; line gradient equals acceleration.', example: 'Classic constant-accel trapezium check.' },
    ],
    characteristics: [
      'Momentary rest / reversing direction occurs where v = 0.',
      'Maximum or minimum velocity occurs where a = dv/dt = 0.',
      'SUVAT equations are STRICTLY forbidden when acceleration a depends on t or s.',
      'Total Distance is always ≥ |Net Displacement|.',
    ],
    advantages: [
      'Models realistic variable thrust rockets, air resistance drag, and spring oscillations.',
      'Identifies exact turnaround timestamps and peak speeds instantaneously.',
      'Connects physical motion visibly to graph slopes and areas.',
    ],
    disadvantages: [
      'Forgetting to check v = 0 inside [t₁, t₂] reports net displacement instead of total distance.',
      'Omitting "+ C" when integrating acceleration ruins initial velocity and position offsets.',
      'Applying v = u + at to variable acceleration a(t) yields invalid scores.',
    ],
    table: {
      title: 'Kinematics Phrases Translated to Calculus Conditions',
      headers: ['Physical Exam Phrase', 'Exact Mathematical Equation'],
      rows: [
        ['Starts from Origin / passes through O', 's = 0'],
        ['Starts from Rest / Momentarily at Rest', 'v = 0'],
        ['Moves at Constant / Maximum / Minimum Velocity', 'a = dv/dt = 0'],
        ['Returns to Origin O', 'Solve s(t) = 0 (t > 0)'],
        ['Total Distance traveled in [a, b]', 'Split integral at every v(t) = 0 root inside (a, b)'],
      ],
    },
    diagram: {
      title: 'Calculus Motion Ladder',
      ascii: '  [Displacement s]  --- d/dt --->  [Velocity v]  --- d/dt --->  [Acceleration a]\n                    <-- ∫ dt ----                <-- ∫ dt ----\n                        (+ C2)                       (+ C1)',
      description: 'Differentiation steps down from position to velocity to acceleration; integration climbs upward while solving initial constants.',
    },
    workedExamples: [
      {
        problem: 'A particle moves in a straight line such that its acceleration is a = (12 − 6t) m/s². At t = 0, it passes through O (s = 0) with initial velocity u = 9 m/s. Find (a) velocity v at any time t, (b) time when maximum velocity is reached, and (c) displacement s when v = 0.',
        steps: [
          '(a) v = ∫ (12 − 6t) dt = 12t − 3t² + C₁. At t = 0, v = 9 => C₁ = 9 => v(t) = 9 + 12t − 3t².',
          '(b) Maximum velocity occurs where dv/dt = a = 0 => 12 − 6t = 0 => t = 2 s (d²v/dt² = −6 < 0 confirms Max; v_max = 9 + 24 − 12 = 21 m/s).',
          '(c) Set v = 0: 9 + 12t − 3t² = 0 => t² − 4t − 3 = 0 => t = 2 + √7 (reject negative t = 2 − √7). Or let us evaluate s(t) = 9t + 6t² − t³.',
          'At t = 2 + √7 ≈ 4.646 s: s = 9(4.646) + 6(21.58) − 100.3 ≈ 71.0 m.',
        ],
        answer: '(a) v = 9 + 12t − 3t²; (b) t = 2 s (v_max = 21 m/s); (c) s ≈ 71.0 m',
      },
      {
        problem: 'A particle has displacement s = t³ − 9t² + 24t metres. Find its Total Distance traveled during the first 5 seconds (0 ≤ t ≤ 5).',
        steps: [
          'Find turning instants v = 0: v = 3t² − 18t + 24 = 3(t² − 6t + 8) = 3(t − 2)(t − 4) = 0 => t = 2 s, t = 4 s (both inside [0, 5]!).',
          'Evaluate s at endpoints and turning points: s(0) = 0; s(2) = 8 − 36 + 48 = 20 m; s(4) = 64 − 144 + 96 = 16 m; s(5) = 125 − 225 + 120 = 20 m.',
          'Sum leg lengths: |20 − 0| + |16 − 20| + |20 − 16| = 20 + 4 + 4 = 28 metres.',
        ],
        answer: 'Total Distance = 28 metres (note Net Displacement s(5) = 20 m!)',
      },
    ],
    keyPoints: [
      'v = ds/dt and a = dv/dt = d²s/dt² = v(dv/ds).',
      'Always solve Integration Constants using stated initial values (t = 0).',
      'Momentary rest means v = 0; Maximum/Minimum speed means a = 0.',
      'To find Total Distance, split intervals at all v = 0 turning times inside [t₁, t₂].',
      'Never use constant-acceleration SUVAT when a depends on t or s.',
    ],
    topicSummary:
      'Calculus Kinematics tracks non-uniform acceleration precisely by differentiating displacement to velocity/acceleration and integrating rates upward with initial conditions.',
    practiceQuestions: [
      { question: 'If s(t) = 2t³ − 5t² + 4t, find Velocity and Acceleration at t = 2 s.', answer: 'v = 8 m/s; a = 14 m/s²', explanation: 'v = 6t² − 10t + 4 => 24 − 20 + 4 = 8; a = 12t − 10 => 24 − 10 = 14.' },
      { question: 'A particle moves with a = 3t² − 4 m/s² starting from rest at Origin. Find s at t = 2 s.', answer: '−4 m (Wait: v = t³ − 4t => s = t⁴/4 − 2t² => at t=2: 4 − 8 = −4 m!)', explanation: 'v(0)=0 => C₁=0; s(0)=0 => C₂=0; s(2) = 16/4 − 8 = −4 m.' },
      { question: 'At what time does s = 12t − t³ reach its Maximum forward distance from Origin (t > 0)?', answer: 't = 2 s (s_max = 16 m)', explanation: 'v = 12 − 3t² = 0 => t = 2; d²s/dt² = −12 < 0.' },
      { question: 'Why can Total Distance traveled NEVER be smaller than Displacement magnitude?', answer: 'Distance adds absolute forward and reverse path lengths whereas Displacement cancels reverse travel', explanation: 'Equal only when velocity never reverses sign.' },
      { question: 'Given v = 4e⁻ᵗ and s(0) = 0, find displacement s as t -> ∞.', answer: '4 metres', explanation: 's(t) = −4e⁻ᵗ + 4 -> 4 as t -> ∞.' },
      { question: 'If a = 2s and v = 4 when s = 0, express v² in terms of s.', answer: 'v² = 2s² + 16', explanation: 'v dv/ds = 2s => ½v² = s² + C; C = 8 => v² = 2s² + 16.' },
    ],
  },
  {
    id: 'sss-further-maths-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'Third Term',
    order: 21,
    title: 'Newton’s Laws, Pulleys and Momentum',
    summary:
      'Resolving forces with F = ma on rough inclined planes (Friction μR), Connected Particles (Atwood Pulleys & Trailers), Impulse–Momentum, and Collisions (Restitution e).',
    readMinutes: 19,
    notes: [],
    introduction:
      'From tow-trucks hauling broken buses up steep hills to steel weights hanging across crane pulleys, rigid-body dynamics relies completely on Isaac Newton’s three laws of motion. Free-Body Diagrams isolate every push, tension, normal reaction, and frictional drag cleanly—turning coupled blocks and billiard collisions into crisp simultaneous algebra.',
    definitions: [
      { term: 'Newton’s Second Law (F_net = ma)', meaning: 'Resultant unbalanced force acting along motion direction equals mass × acceleration (measured in Newtons, 1 N = 1 kg·m/s²).' },
      { term: 'Friction Force (F_r ≤ μR)', meaning: 'Tangential contact resistance opposing motion/tendency to move—reaching limiting value μR during sliding, where R is Normal Reaction.' },
      { term: 'Tension (T) in Light Inextensible String', meaning: 'Equal pulling force transmitted cleanly throughout a taut light cord over a smooth pulley so connected blocks share identical acceleration magnitude a.' },
      { term: 'Linear Momentum & Impulse', meaning: 'Momentum p = mv; Impulse J = F·Δt = mv − mu equals total change in momentum during impact.' },
      { term: 'Coefficient of Restitution (e)', meaning: 'Newton’s Experimental Law of Impact: e = (Speed of Separation) / (Speed of Approach) = (v₂ − v₁) / (u₁ − u₂), ranging 0 (inelastic) to 1 (elastic).' },
    ],
    formulas: [
      { label: 'Inclined Plane Force Equations (Angle θ)', expression: 'Normal Reaction R = mg cos θ;   Downslope Gravity = mg sin θ;   Limiting Friction F_r = μR = μ mg cos θ', notes: 'Wait: cos θ sits perpendicular to slope; sin θ pulls parallel DOWN the slope!' },
      { label: 'Momentum & Newton’s Impact Law', expression: 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂;     v₂ − v₁ = e(u₁ − u₂)', notes: 'Pick ONE positive direction (+ →) rigorously for EVERY velocity sign!' },
    ],
    sections: [
      {
        heading: 'Connected Particles Over Pulleys and Inclined Planes',
        paragraphs: [
          'Always draw SEPARATE Free-Body Diagrams for Mass 1 and Mass 2! Suppose mass m₁ = 5 kg hangs heavier than m₂ = 3 kg over a smooth light pulley (take g = 10 m/s²). Since 5 kg drops down while 3 kg rises: (1) 5g − T = 5a; (2) T − 3g = 3a.',
          'Add Equations (1) + (2) instantaneously to CANCEL Tension T: (5 − 3)g = 8a => 20 = 8a => a = 2.5 m/s²! Plug back into Eq (2): T = 3(10 + 2.5) = 37.5 N! Note too: downward Thrust on the pulley axle itself equals 2T = 75 N!',
        ],
      },
      {
        heading: 'Impulse, Conservation of Momentum, and Coefficient of Restitution',
        paragraphs: [
          'When two spheres collide head-on, net external force is zero—so TOTAL Linear Momentum ALWAYS stays conserved: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂! Notice Kinetic Energy (½mv²) stays conserved ONLY in perfectly Elastic collisions (e = 1); whenever e < 1, Kinetic Energy lost turns into heat and sound!',
          'Solve collision speeds simultaneously using Momentum + Restitution: write m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ AND v₂ − v₁ = e(u₁ − u₂) carefully keeping velocities going LEFT negative (−)!',
        ],
      },
    ],
    typesList: [
      { name: 'Atwood Vertical & Table Pulleys', description: 'Coupled F = ma equations adding neatly to eliminate T.', example: 'Rough table block pulled by hanging weight includes −μR friction.' },
      { name: 'Rough Inclined Plane Dynamics', description: 'Resolves Weight into mg sin θ down slope and mg cos θ into slope.', example: 'Friction direction always flips OPPOSITE actual sliding motion!' },
      { name: 'Direct Impact Collisions', description: 'Momentum Conservation + Newton’s Law of Restitution (0 ≤ e ≤ 1).', example: 'Coalescing (sticking together) corresponds to e = 0!' },
    ],
    characteristics: [
      'Normal Reaction R = mg ONLY on flat horizontal ground—on slopes R = mg cos θ (or less if upward pull acts!).',
      'Smooth pulley guarantees identical Tension T on both sides; inextensible string guarantees identical |a|.',
      'Friction acts uphill when a block slides down, and downhill when dragged up!',
      'Wait: Momentum is ALWAYS conserved even when Kinetic Energy is lost (unless external impulse acts).',
    ],
    advantages: [
      'Adding coupled F = ma equations cancels unknown string tension in one line.',
      'Free-Body Diagrams prevent omitted forces on tilted planes.',
      'Restitution e predicts rebound heights (hₙ = e²ⁿ h₀) and car-crash energy loss.',
    ],
    disadvantages: [
      'Swapping sin θ and cos θ reverses inclined-plane gravity and normal reaction.',
      'Dropping minus signs on opposing velocity vectors breaks momentum totals.',
      'Assuming R = mg when a rope pulls at angle α upward ignores vertical lift T sin α!',
    ],
    table: {
      title: 'Standard Dynamics Scenarios & Equations',
      headers: ['System Setup', 'Equation(s)', 'Key Notes'],
      rows: [
        ['Atwood Pulley (m₁ > m₂)', 'm₁g − T = m₁a;  T − m₂g = m₂a', 'Pulley axle thrust = 2T'],
        ['Sliding DOWN Rough θ Slope', 'mg sin θ − μ mg cos θ = ma', 'Friction points UPHILL'],
        ['Dragged UP Rough θ Slope', 'P − mg sin θ − μ mg cos θ = ma', 'Friction points DOWNHILL'],
        ['Head-On Collision', 'm₁u₁+m₂u₂ = m₁v₁+m₂v₂; v₂−v₁ = e(u₁−u₂)', 'Coalescing bodies: e = 0'],
      ],
    },
    diagram: {
      title: 'Free-Body Diagram on Rough Inclined Plane (Moving Downhill)',
      ascii: '     R ^   ^ Friction uR\n       |  /                  Components of Weight mg:\n       | /  [m]  <-- θ       Parallel = mg sin θ (Downhill)\n       |/____/               Normal   = mg cos θ (Into Plane)\n      /      v mg sin θ\n     /_______\\ (Angle θ)',
      description: 'Decomposing vertical weight mg parallel and perpendicular to the slope aligns directly with acceleration and friction.',
    },
    workedExamples: [
      {
        problem: 'A 4 kg block sits on a rough horizontal table (μ = 0.25) attached by a light cord over a smooth edge pulley to a hanging 6 kg block. Taking g = 10 m/s², find acceleration a and Tension T.',
        steps: [
          'For 4 kg on table: Normal Reaction R = 4g = 40 N => Friction F_r = μR = 0.25 × 40 = 10 N.',
          'Horizontal motion: T − 10 = 4a  (Eq 1).',
          'For hanging 6 kg: 6(10) − T = 6a  =>  60 − T = 6a  (Eq 2).',
          'Add Eq 1 + Eq 2: 50 = 10a => a = 5 m/s².',
          'Find Tension T = 10 + 4(5) = 30 N.',
        ],
        answer: 'Acceleration a = 5 m/s²; Tension T = 30 N',
      },
      {
        problem: 'A 3 kg ball moving right at 6 m/s collides head-on with a 2 kg ball moving LEFT at 4 m/s. If the Coefficient of Restitution e = 0.5, find both final velocities and Kinetic Energy lost.',
        steps: [
          'Take RIGHT (+): u₁ = +6, u₂ = −4.',
          'Momentum: 3(6) + 2(−4) = 3v₁ + 2v₂  =>  18 − 8 = 10 = 3v₁ + 2v₂  (Eq 1).',
          'Restitution: v₂ − v₁ = 0.5[6 − (−4)] = 0.5(10) = 5  =>  v₂ = v₁ + 5  (Eq 2).',
          'Substitute into Eq 1: 3v₁ + 2(v₁ + 5) = 10 => 5v₁ = 0 => v₁ = 0 m/s (stops dead!); v₂ = +5 m/s (right).',
          'Initial KE = ½(3)(36) + ½(2)(16) = 54 + 16 = 70 J; Final KE = 0 + ½(2)(25) = 25 J => KE Lost = 70 − 25 = 45 J.',
        ],
        answer: 'v₁ = 0 m/s, v₂ = 5 m/s right; KE Lost = 45 J',
      },
    ],
    keyPoints: [
      'Draw separate Free-Body Diagrams for every connected mass.',
      'On slope θ: R = mg cos θ and downslope gravity = mg sin θ.',
      'Add coupled F = ma equations to eliminate string Tension T.',
      'Momentum m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ holds for every collision without external forces.',
      'Newton’s Law of Impact: v₂ − v₁ = e(u₁ − u₂) with consistent +/- signs.',
    ],
    topicSummary:
      'Newtonian dynamics combines free-body resolution, friction μR, pulley coupling, impulse-momentum conservation, and restitution collisions cleanly.',
    practiceQuestions: [
      { question: 'Two masses 7 kg and 3 kg hang across a smooth pulley (g = 10 m/s²). Find acceleration a and pulley force.', answer: 'a = 4 m/s²; Pulley thrust = 84 N', explanation: '(7−3)10 = 10a => a = 4; T = 3(14) = 42 N; Thrust = 2T = 84 N.' },
      { question: 'A 5 kg parcel slides down a smooth 30° slope (g = 10 m/s²). Find its acceleration.', answer: '5 m/s²', explanation: 'a = g sin 30° = 10(0.5) = 5 m/s² (independent of mass!).' },
      { question: 'A 2 kg ball travelling right at 5 m/s collides and sticks completely to a stationary 3 kg block. Find common velocity and KE lost.', answer: '2 m/s; KE lost = 15 J', explanation: '2(5) = 5v => v = 2; Init KE = 25 J, Final KE = 10 J => Lost 15 J.' },
      { question: 'A ball hits a fixed floor at 10 m/s and rebounds at 6 m/s. Find Coefficient of Restitution e.', answer: '0.6', explanation: 'e = 6 / 10 = 0.6.' },
      { question: 'Find minimum coefficient of friction μ needed so a box stays resting on a 45° ramp.', answer: 'μ ≥ 1', explanation: 'mg sin 45° ≤ μ mg cos 45° => μ ≥ tan 45° = 1.' },
      { question: 'A 0.5 kg football moving left at 8 m/s is kicked right at 12 m/s. Calculate Impulse delivered.', answer: '10 N·s to the right', explanation: 'J = m(v − u) = 0.5[12 − (−8)] = 0.5(20) = 10 N·s.' },
    ],
  },
  {
    id: 'sss-further-maths-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'Third Term',
    order: 22,
    title: 'Projectile Motion and Equilibrium (Lami’s Theorem)',
    summary:
      '2D Projectile Trajectories (Horizontal Range, Max Height, Time of Flight, Trajectory Parabola), Static Equilibrium of Coplanar Forces, Triangle of Forces, and Lami’s Theorem.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Kick a football diagonally upward at 40° and gravity pulls ONLY vertically while horizontal speed cruises effortlessly forward—carving a symmetric parabolic arc! Meanwhile, three cables holding a heavy traffic light motionless over an intersection obey crystal-clean static balance: Lami’s Theorem links each cable tension directly to the sine of the angle opposite it!',
    definitions: [
      { term: 'Projectile Motion', meaning: '2D free-flight motion under uniform downward gravity g where horizontal velocity u cos α stays constant (a_x = 0) and vertical motion obeys a_y = −g.' },
      { term: 'Horizontal Range (R) & Max Height (H)', meaning: 'Range R = (u² sin 2α)/g is total horizontal ground distance across level ground; Max Height H = (u² sin²α)/(2g) occurs at vy = 0.' },
      { term: 'Equation of Trajectory', meaning: 'Direct parabolic path equation eliminating t: y = x tan α − [g x² / (2u² cos²α)].' },
      { term: 'Static Equilibrium', meaning: 'State where a body experiences ZERO net force (ΣF_x = 0, ΣF_y = 0) and ZERO turning moment (ΣM = 0).' },
      { term: 'Lami’s Theorem', meaning: 'When three coplanar non-parallel forces P, Q, R hold a point in equilibrium: P / sin α = Q / sin β = R / sin γ (each force over sine of angle between the OTHER TWO!).' },
    ],
    formulas: [
      { label: 'Core Projectile Formulas (Level Launch Angle α)', expression: 'Time of Flight T = (2u sin α)/g;   Max Height H = (u² sin²α)/(2g);   Range R = (u² sin 2α)/g', notes: 'Maximum Horizontal Range on level ground occurs strictly at α = 45° (giving R_max = u²/g)!' },
      { label: 'Resolving Coplanar Equilibrium & Lami', expression: 'Σ F_x = 0  AND  Σ F_y = 0   |   P / sin α = Q / sin β = R / sin γ', notes: 'Lami’s Theorem works strictly for EXACTLY THREE concurrent coplanar forces!' },
    ],
    sections: [
      {
        heading: 'Independent X and Y Motion in 2D Projectiles',
        paragraphs: [
          'Never mix vertical and horizontal quantities—Time t is the ONLY bridge shared by both axes! At launch: u_x = u cos α (stays constant forever until landing!) and u_y = u sin α.',
          'At ANY time t: x = (u cos α)t, y = (u sin α)t − ½gt², and v_y = u sin α − gt. Note two classic exam twists: (1) Two complementary angles (say 30° and 60°) share the EXACT SAME Range R because sin(60°) = sin(120°)! (2) For horizontal launch from cliff height h (α = 0°), use u_y = 0 so fall time comes directly from h = ½gt²!',
        ],
      },
      {
        heading: 'Solving Static Equilibrium via Component Sums vs Lami’s Theorem',
        paragraphs: [
          'Whenever 3+ forces pull at arbitrary angles (like a 100 N lamp suspended by two ropes inclined 30° and 60° to a ceiling), either resolve horizontally/vertically (T₁ cos 30° = T₂ cos 60° and T₁ sin 30° + T₂ sin 60° = 100) OR apply Lami’s Theorem in two lines!',
          'Check angles carefully for Lami’s Theorem: if ceiling ropes meet at 90° between them, the Weight hangs straight down making 120° with Rope 1 and 150° with Rope 2! Then T₁ / sin 150° = T₂ / sin 120° = 100 / sin 90° => T₁ = 50 N, T₂ = 50√3 N!',
        ],
      },
    ],
    typesList: [
      { name: 'Level-Ground & Cliff Projectiles', description: 'Tracks u_x = u cos α and u_y = u sin α independently via t.', example: 'Clearance over a wall checks vertical y at wall horizontal distance x!' },
      { name: 'Lami’s Theorem (3 Concurrent Forces)', description: 'Quick Sine-Rule force balance around a knot or ring.', example: 'P / sin α = Q / sin β = W / sin γ.' },
      { name: 'Rigid-Body Moment & Friction Equilibrium', description: 'Balances ΣF_x = 0, ΣF_y = 0, AND ΣClockwise Moments = ΣAnticlockwise Moments (ladder problems!).', example: 'Uniform ladder leaning against a smooth wall vs rough floor.' },
    ],
    characteristics: [
      'At the highest peak of a projectile, ONLY vertical velocity v_y = 0 (horizontal velocity u cos α NEVER vanishes!).',
      'Speed at impact on level ground equals initial launch speed u symmetrically.',
      'Complementary angles α and (90° − α) give identical level Range.',
      'Lami’s angles (α + β + γ) around the single point ALWAYS sum to 360°.',
    ],
    advantages: [
      'Lami’s Theorem solves 3-rope tension knots instantly without simultaneous equations.',
      'Independent x/y splitting reduces 2D flight curves to simple 1D motion.',
      'Trajectory y(x) checks height clearance over obstacles cleanly without solving for time t.',
    ],
    disadvantages: [
      'Ideal projectile math neglects real air drag and wind gusts.',
      'Using Lami’s Theorem when 4 forces act at a point fails completely.',
      'Taking the adjacent angle instead of the OPPOSITE angle in Lami’s Theorem swaps T₁ and T₂!',
    ],
    table: {
      title: 'Projectile Peak vs Landing & Equilibrium Methods',
      headers: ['Point / Tool', 'Key Property', 'Exact Formula'],
      rows: [
        ['At Peak Max Height H', 'v_y = 0; v_x = u cos α', 't_up = u sin α / g; H = u² sin²α / (2g)'],
        ['At Level Landing', 'y = 0; Speed = u', 'T = 2u sin α / g; R = u² sin 2α / g'],
        ['Max Level Range', 'Occurs at α = 45°', 'R_max = u² / g'],
        ['Lami’s Theorem', '3 concurrent balanced forces', 'P / sin α = Q / sin β = R / sin γ'],
      ],
    },
    diagram: {
      title: 'Projectile Velocity Components & Lami 3-Force Knot',
      ascii: 'PROJECTILE:     v = u cos α (top!)         LAMI KNOT:   T1 \\     / T2\n               /     \\                                     \\ γ /\n        u    /         \\  H                                 (*)  <-- α+β+γ=360°\n          α/             \\                                   |\n         +-------- R -------+                                v W (Weight)',
      description: 'At peak flight horizontal speed persists untouched; at any 3-force knot each tension scales directly with the opposite sine.',
    },
    workedExamples: [
      {
        problem: 'A stone is fired at 40 m/s at an elevation angle of 30° above level ground (take g = 10 m/s²). Calculate (a) Time of Flight, (b) Maximum Height, (c) Horizontal Range, and (d) Speed at t = 1 s.',
        steps: [
          'u_x = 40 cos 30° = 20√3 ≈ 34.64 m/s;   u_y = 40 sin 30° = 20 m/s.',
          '(a) Time of Flight T = 2(u_y)/g = 2(20)/10 = 4.0 seconds.',
          '(b) Max Height H = u_y² / (2g) = 400 / 20 = 20 metres.',
          '(c) Horizontal Range R = u_x × T = 20√3 × 4 = 80√3 ≈ 138.6 metres.',
          '(d) At t = 1 s: v_x = 20√3, v_y = 20 − 10(1) = 10 m/s => Speed = √[(20√3)² + 10²] = √(1200 + 100) = √1300 ≈ 36.06 m/s.',
        ],
        answer: '(a) 4 s; (b) 20 m; (c) 80√3 ≈ 138.6 m; (d) √1300 ≈ 36.1 m/s',
      },
      {
        problem: 'A 120 N traffic signal hangs motionless supported by two light strings making angles 30° and 60° respectively with a horizontal steel beam overhead. Use Lami’s Theorem to find Tensions T₁ and T₂.',
        steps: [
          'Note angle at junction between T₁ and T₂ = 180° − (30° + 60°) = 90°.',
          'Angle opposite T₁ (between T₂ and vertical downward 120 N) = 90° + 60° = 150°.',
          'Angle opposite T₂ (between T₁ and vertical downward 120 N) = 90° + 30° = 120°.',
          'Lami: T₁ / sin 150° = T₂ / sin 120° = 120 / sin 90°.',
          'Since sin 90° = 1, sin 150° = 0.5, sin 120° = √3/2: T₁ = 120(0.5) = 60 N; T₂ = 120(√3/2) = 60√3 ≈ 103.9 N.',
        ],
        answer: 'T₁ = 60 N; T₂ = 60√3 ≈ 103.9 N',
      },
    ],
    keyPoints: [
      'Projectile x-motion uses constant u cos α; y-motion uses a = −g.',
      'Time t is the shared link bridging horizontal and vertical projectile equations.',
      'Max level Range = u²/g occurs at 45°; complementary angles α and (90° − α) share equal ranges.',
      'At Maximum Height, vertical velocity v_y = 0 while horizontal velocity remains u cos α.',
      'Lami’s Theorem pairs each of 3 balanced forces strictly with the sine of the OPPOSITE angle.',
    ],
    topicSummary:
      'Independent 2D projectile components and coplanar force/moment equilibrium solve ballistic trajectories, obstacle clearances, and multi-cable structural tensions.',
    practiceQuestions: [
      { question: 'What is the Maximum Horizontal Range achieved by a cannon firing at 50 m/s across level terrain (g = 10 m/s²)?', answer: '250 metres (at 45°)', explanation: 'R_max = u²/g = 2500 / 10 = 250 m.' },
      { question: 'A ball rolls horizontally off a 45 m tall cliff at 12 m/s (g = 10 m/s²). How far from the cliff base does it land?', answer: '36 metres', explanation: '45 = ½(10)t² => t² = 9 => t = 3 s; Range = 12 × 3 = 36 m.' },
      { question: 'At the very top of a projectile’s path, is its total velocity zero? Explain.', answer: 'No—only vertical velocity v_y = 0; horizontal velocity u cos α remains non-zero', explanation: 'Otherwise it would drop straight down vertically like a stone!' },
      { question: 'Three forces 5 N, 12 N, and P keep a particle in equilibrium, with 5 N and 12 N acting perpendicular (90°). Find P.', answer: '13 N', explanation: 'Triangle of forces forms a 5-12-13 right triangle: √(25 + 144) = 13 N.' },
      { question: 'State the three mathematical conditions required for a Rigid Body (like a leaning ladder) to stay in Static Equilibrium.', answer: 'ΣF_x = 0, ΣF_y = 0, and Σ Moments about any point = 0', explanation: 'Prevents horizontal sliding, vertical sinking, AND tipping rotation.' },
      { question: 'If a projectile launched at 25° lands 80 m away, what OTHER launch angle at the same speed also lands 80 m away?', answer: '65°', explanation: 'Complementary angle 90° − 25° = 65°.' },
    ],
  },
  {
    id: 'sss-further-maths-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'Third Term',
    order: 23,
    title: 'Probability and Discrete Distributions (Binomial & Poisson)',
    summary:
      'Conditional Probability P(A|B), Bayes’ Theorem trees, Discrete Random Variables E(X) & Var(X), Binomial Distribution B(n, p), and Poisson Distribution Po(λ).',
    readMinutes: 19,
    notes: [],
    introduction:
      'Whether a Nigerian fintech bank flags credit-card fraud, a factory inspects defective bottles in batches of 20, or a clinic predicts emergency arrivals per hour, uncertain chance follows crisp mathematical laws! Conditional Probability updates odds whenever fresh clues appear, while Binomial and Poisson distributions model repeated success/failure trials and rare event counts precisely.',
    definitions: [
      { term: 'Conditional Probability P(A | B)', meaning: 'Probability that A occurs GIVEN B has already occurred: P(A ∩ B) / P(B) (where P(B) > 0).' },
      { term: 'Independent vs Mutually Exclusive', meaning: 'Independent means P(A ∩ B) = P(A)P(B) (knowing B leaves A’s odds unchanged); Mutually Exclusive means P(A ∩ B) = 0 (cannot happen together!).' },
      { term: 'Discrete Random Variable E(X) & Var(X)', meaning: 'Expected Mean μ = E(X) = Σ x·P(X=x), and Variance σ² = E(X²) − [E(X)]².' },
      { term: 'Binomial Distribution X ~ B(n, p)', meaning: 'Counts total successes out of n independent fixed trials each with constant probability p: P(X = r) = ⁿCᵣ pʳ (1 − p)ⁿ⁻ʳ.' },
      { term: 'Poisson Distribution X ~ Po(λ)', meaning: 'Models rare independent events occurring at constant average rate λ per time/space interval: P(X = r) = (e⁻λ λʳ) / r!.' },
    ],
    formulas: [
      { label: 'Binomial & Poisson Probability Laws', expression: 'Binomial B(n, p):  P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ;   Mean = np;   Variance = npq\nPoisson Po(λ):   P(X = r) = e⁻λ λʳ / r!;   Mean = λ;   Variance = λ', notes: 'Wait: For Poisson, Mean EQUALS Variance identically (σ² = μ = λ)!' },
      { label: 'Discrete Variable Variance Shortcut', expression: 'Var(X) = Σ x²·P(x) − [E(X)]²;     E(aX + b) = aE(X) + b;     Var(aX + b) = a² Var(X)', notes: 'Notice adding constant b shifts Mean by +b yet leaves Variance completely unchanged!' },
    ],
    sections: [
      {
        heading: 'Conditional Probability, Independence, and Bayes Tree Diagrams',
        paragraphs: [
          'Always verify whether draws from a marble/card bag are WITH Replacement (independent trials!) or WITHOUT Replacement (probabilities change on the second branch!). Using Probability Trees solves Bayes-style reverse questions effortlessly: e.g., given a defective bolt was drawn, what is the probability Machine A produced it? Compute P(Machine A ∩ Defective) ÷ Total P(Defective)!',
          'Do NOT confuse Independent with Mutually Exclusive: for positive events P(A) > 0, P(B) > 0, Mutually Exclusive events (P(A∩B)=0) are NEVER independent because seeing A immediately guarantees B is 0%!',
        ],
      },
      {
        heading: 'Choosing Between Binomial B(n, p) and Poisson Po(λ)',
        paragraphs: [
          'Check two clues immediately: Does the problem fix a FINITE number of trials n (e.g., 10 coin flips, 8 students passing) with two outcomes (Success/Fail)? Use Binomial B(n, p), where Mean = np and SD = √(npq).',
          'Does it instead give an AVERAGE RATE λ per hour/page/km with NO finite upper trial limit (e.g., "calls arrive at average 3 per minute")—OR a huge n ≥ 50 with tiny p < 0.1 so np stays moderate? Use Poisson Po(λ = np)! Notice P(X ≥ 1) ALWAYS computes fastest via 1 − P(X = 0)!',
        ],
      },
    ],
    typesList: [
      { name: 'Conditional & Bayes Trees', description: 'Tracks P(A|B) = P(A∩B)/P(B) across multi-factory or medical test branches.', example: 'Disease false-positive testing via tree probabilities.' },
      { name: 'Binomial B(n, p)', description: 'Fixed n independent Bernoulli trials; Variance npq always < Mean np.', example: '5 tosses of fair coin: P(3 heads) = ⁵C₃ (0.5)⁵ = 10/32 = 5/16.' },
      { name: 'Poisson Po(λ)', description: 'Rare unbounded rate events where Mean = Variance = λ.', example: 'P(0 defects) = e⁻λ; P(≥ 1) = 1 − e⁻λ.' },
    ],
    characteristics: [
      'Sum of ALL probabilities in a valid discrete table MUST equal exactly 1.',
      'Var(aX + b) = a² Var(X)—constants b vanish from Variance, and scale factors a SQUARE!',
      'In Poisson Po(λ), Mean and Variance are equal (λ).',
      'At least one event: P(X ≥ 1) = 1 − P(X = 0) saves massive algebra!',
    ],
    advantages: [
      'Poisson approximates tedious ⁿCᵣ powers accurately whenever n is large (≥50) and p is tiny (<0.1).',
      'Expected Value E(X) prices insurance premiums and quality-control warranties fairly.',
      'Probability trees visualize conditional/Bayes denominators clearly.',
    ],
    disadvantages: [
      'Applying Binomial when draws happen WITHOUT replacement violates constant-p independence.',
      'Forgetting factor a² in Var(aX) keeps spread understated.',
      'Dividing by P(A) instead of P(B) flips Conditional Probability P(A|B) backwards.',
    ],
    table: {
      title: 'Binomial vs Poisson Discrete Distributions',
      headers: ['Feature', 'Binomial B(n, p)', 'Poisson Po(λ)'],
      rows: [
        ['Required Conditions', 'Fixed n trials, independent, constant p', 'Random independent rate λ per interval'],
        ['Probability Formula', 'ⁿCᵣ pʳ (1 − p)ⁿ⁻ʳ  (r = 0..n)', 'e⁻λ λʳ / r!  (r = 0, 1, 2, ...)'],
        ['Mean μ = E(X)', 'np', 'λ'],
        ['Variance σ² = Var(X)', 'np(1 − p)  (< Mean!)', 'λ  (= Mean!)'],
        ['Poisson Approx. Trigger', 'n ≥ 50 and p < 0.1', 'Set λ = np cleanly'],
      ],
    },
    diagram: {
      title: 'Conditional Bayes Tree for Two Suppliers',
      ascii: '       /--- P(A)=0.6 ---> [A] --- Def=0.05 ---> P(A ∩ D) = 0.030\nStart |\n       \\--- P(B)=0.4 ---> [B] --- Def=0.10 ---> P(B ∩ D) = 0.040\n  Total P(D) = 0.070   ==>   Bayes P(A | D) = 0.030 / 0.070 = 3/7',
      description: 'Multiplying along branch paths finds joint intersections; summing matching leaves builds the Bayes conditional denominator.',
    },
    workedExamples: [
      {
        problem: 'A discrete random variable X takes values 0, 1, 2, 3 with probabilities k, 2k, 3k, 4k. Find (a) constant k, (b) Mean E(X), and (c) Variance Var(X).',
        steps: [
          '(a) Sum probabilities = 1: k + 2k + 3k + 4k = 10k = 1 => k = 0.1.',
          'Probabilities: P(0)=0.1, P(1)=0.2, P(2)=0.3, P(3)=0.4.',
          '(b) E(X) = 0(0.1) + 1(0.2) + 2(0.3) + 3(0.4) = 0 + 0.2 + 0.6 + 1.2 = 2.0.',
          '(c) E(X²) = 0²(0.1) + 1²(0.2) + 2²(0.3) + 3²(0.4) = 0 + 0.2 + 1.2 + 3.6 = 5.0.',
          'Var(X) = E(X²) − [E(X)]² = 5.0 − (2.0)² = 5.0 − 4.0 = 1.0.',
        ],
        answer: '(a) k = 0.1; (b) E(X) = 2.0; (c) Var(X) = 1.0',
      },
      {
        problem: 'Suppose 20% of microchips fail inspection. In a random batch of 5 microchips, find (a) Mean & Variance of failures, and (b) Probability that AT LEAST 1 fails.',
        steps: [
          'Model X ~ B(n = 5, p = 0.2, q = 0.8).',
          '(a) Mean = np = 5(0.2) = 1.0; Variance = npq = 5(0.2)(0.8) = 0.8.',
          '(b) P(X ≥ 1) = 1 − P(X = 0) = 1 − ⁵C₀ (0.2)⁰ (0.8)⁵ = 1 − 0.32768 = 0.67232 (≈ 67.2%).',
        ],
        answer: 'Mean = 1.0, Variance = 0.8; P(X ≥ 1) ≈ 0.6723',
      },
    ],
    keyPoints: [
      'P(A | B) = P(A ∩ B) / P(B); Independent iff P(A ∩ B) = P(A)·P(B).',
      'Always compute Variance via E(X²) − [E(X)]².',
      'Var(aX + b) = a² Var(X); shift constants +b never alter Variance.',
      'Binomial B(n, p) has Mean np and Variance npq; Poisson Po(λ) has Mean = Variance = λ.',
      'Use complement 1 − P(X = 0) whenever finding P(X ≥ 1).',
    ],
    topicSummary:
      'Conditional probability trees, discrete expectations, Binomial trials, and Poisson rare-event counts quantify risk and reliability scientifically.',
    practiceQuestions: [
      { question: 'Given P(A) = 0.5, P(B) = 0.4, and P(A ∪ B) = 0.7, find P(A ∩ B) and test if A & B are independent.', answer: 'P(A ∩ B) = 0.2; YES, Independent!', explanation: '0.5 + 0.4 − 0.7 = 0.2; and P(A)·P(B) = 0.5 × 0.4 = 0.2 matches!' },
      { question: 'If E(X) = 6 and Var(X) = 4, find E(2X − 3) and Var(2X − 3).', answer: 'E = 9; Var = 16', explanation: 'E = 2(6) − 3 = 9; Var = 2²(4) = 16.' },
      { question: 'Emails arrive at average rate λ = 2 per minute. State the exact expression for P(X = 3) under Poisson.', answer: '4 e⁻² / 3 (≈ 0.180)', explanation: 'e⁻² · 2³ / 3! = 8e⁻²/6 = 4e⁻²/3.' },
      { question: 'A Binomial distribution has Mean = 12 and Variance = 9. Find parameters n and p.', answer: 'p = 0.25, n = 48', explanation: 'npq / np = q = 9/12 = 0.75 => p = 0.25; 0.25n = 12 => n = 48!' },
      { question: 'What is P(X ≥ 2) in a Poisson distribution with λ = 1.5 (keep e⁻¹.⁵ exact)?', answer: '1 − 2.5 e⁻¹.⁵', explanation: '1 − [P(0) + P(1)] = 1 − (e⁻¹.⁵ + 1.5e⁻¹.⁵) = 1 − 2.5e⁻¹.⁵.' },
      { question: 'A bag has 3 gold and 5 silver coins. Two coins are drawn WITHOUT replacement. Find P(both gold).', answer: '3/28', explanation: '(3/8) × (2/7) = 6/56 = 3/28.' },
    ],
  },
  {
    id: 'sss-further-maths-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-further-maths',
    term: 'Third Term',
    order: 24,
    title: 'Normal Distribution, Correlation and Regression',
    summary:
      'Continuous Normal Bell Curve Z-score standardization, Empirical 68–95–99.7% rule, Rank Correlation (Spearman ρ), Pearson Product-Moment r, and Least-Squares Regression y = a + bx.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Heights of Nigerian teenagers, exam scores across thousands of WAEC candidates, and precision bolt diameters cluster naturally in symmetric Bell Curves around their average—governed by the Normal Distribution N(μ, σ²)! Meanwhile, checking whether extra study hours reliably boost exam grades relies on Pearson Correlation r, Spearman Rank Correlation ρ, and Least-Squares Regression lines!',
    definitions: [
      { term: 'Normal Distribution X ~ N(μ, σ²)', meaning: 'Symmetric continuous bell-shaped distribution parameterized by Mean μ and Variance σ² (Standard Deviation σ), standardized via Z = (X − μ)/σ onto N(0, 1).' },
      { term: 'Z-Score (Standard Normal Variable)', meaning: 'Signed count of standard deviations a value x sits above (+) or below (−) Mean μ: Z = (x − μ)/σ.' },
      { term: 'Pearson Correlation Coefficient (r)', meaning: 'Dimensionless measure from −1 to +1 gauging strength and direction of LINEAR association between paired variables (x, y).' },
      { term: 'Spearman’s Rank Correlation (ρ)', meaning: 'Non-parametric correlation measuring monotonic agreement between ranked pairs via ρ = 1 − [6 Σ d²] / [n(n² − 1)].' },
      { term: 'Least-Squares Regression Line (y on x)', meaning: 'Best-fit prediction line y = a + bx minimizing squared vertical errors, passing strictly through centroid (x̄, ȳ) with slope b = S_xy / S_xx.' },
    ],
    formulas: [
      { label: 'Normal Standardization & Empirical Rule', expression: 'Z = (X − μ) / σ;     Empirical Rule: ±1σ ≈ 68%,  ±2σ ≈ 95%,  ±3σ ≈ 99.7%', notes: 'WAIT: N(μ, σ²) writes VARIANCE σ² second—so N(50, 16) means Mean = 50, SD σ = √16 = 4 (NOT 16!)!' },
      { label: 'Spearman Rank & Regression Formulas', expression: 'ρ = 1 − 6Σd² / [n(n² − 1)];     b = [nΣxy − (Σx)(Σy)] / [nΣx² − (Σx)²];     a = ȳ − b·x̄', notes: 'Regression line ALWAYS passes directly through (x̄, ȳ)!' },
    ],
    sections: [
      {
        heading: 'Standardizing Normal Scores and Finding Unknown Parameters',
        paragraphs: [
          'Every normal probability question transforms X ~ N(μ, σ²) onto the single Standard Normal table Φ(z) = P(Z ≤ z) using Z = (x − μ)/σ! Because the bell curve is strictly symmetric around 0: Φ(−z) = 1 − Φ(z) and P(Z > z) = 1 − Φ(z)!',
          'Watch carefully: if given 84.13% of students scored below 78 and 50% below 70, immediately recognize Mean μ = 70 (exact median!) and Φ(z) = 0.8413 => z = +1.00! Plugging Z = 1 = (78 − 70)/σ reveals σ = 8 instantaneously! Also note Binomial Normal approximation when n is huge and np, nq > 5: approximate X ~ N(np, npq) with continuity correction ±0.5!',
        ],
      },
      {
        heading: 'Correlation Strength vs Least-Squares Regression Prediction',
        paragraphs: [
          'In Spearman’s Rank Correlation, assign rank 1 to the highest (or consistently lowest!) score in both sets; tied scores share average rank (e.g., two tied at 2nd & 3rd each receive rank 2.5). Compute differences d = R₁ − R₂ (check Σ d = 0 always!), square to find Σ d², and plug into 1 − 6Σd²/[n(n² − 1)].',
          'For linear prediction y = a + bx, compute slope b = S_xy / S_xx FIRST, then find intercept a = ȳ − b·x̄! Remember two critical warnings: (1) Correlation never proves Causation; (2) Avoid Extrapolation far outside observed x-bounds—interpolation inside known x is reliable!',
        ],
      },
    ],
    typesList: [
      { name: 'Standard Normal Z-Scores', description: 'Maps arbitrary bell distributions N(μ, σ²) to standard Z ~ N(0, 1).', example: 'Test score 62 when μ = 50, σ = 6 gives Z = +2.0.' },
      { name: 'Spearman & Pearson Correlation', description: 'r ∈ [−1, +1]: +1 perfect positive, 0 zero linear link, −1 perfect negative.', example: 'r = −0.92 indicates strong inverse linear relationship.' },
      { name: 'Regression Line y on x', description: 'Predicts dependent y from known x using slope b and centroid (x̄, ȳ).', example: 'Only predict y from x using y on x (use x on y if predicting x!).' },
    ],
    characteristics: [
      'Notation N(μ, σ²) puts VARIANCE second—always take square root √σ² to get σ!',
      'Total area under any Normal curve equals 1 (0.5 left of μ, 0.5 right of μ).',
      'Every regression line passes through the mean point (x̄, ȳ).',
      'Slope b of y on x and Correlation r ALWAYS share identical algebraic signs (+ or −).',
    ],
    advantages: [
      'Standard Normal Z-tables score diverse exams, heights, and manufacturing tolerances universally.',
      'Spearman rank correlation detects non-linear monotonic trends and resists extreme outliers.',
      'Regression forecasts sales, rainfall, and crop response directly from historical tables.',
    ],
    disadvantages: [
      'Using Variance 16 instead of SD √16 = 4 destroys every Z-score calculation.',
      'Extrapolating regression lines decades beyond measured data yields absurd predictions.',
      'High Pearson r ≠ Cause-and-Effect without controlled experimentation.',
    ],
    table: {
      title: 'Correlation Coefficient Scale & Normal Key Z Benchmarks',
      headers: ['Metric Value', 'Interpretation / Probability', 'Usage Note'],
      rows: [
        ['r = +0.90 to +1.00', 'Very strong positive linear link', 'Both variables climb together'],
        ['r ≈ 0.00', 'No linear relationship', 'Check scatter plot for curved U-pattern'],
        ['r = −0.90 to −1.00', 'Very strong negative linear link', 'One rises as the other drops'],
        ['|Z| ≤ 1.00  /  1.96  /  2.58', '68.3%  /  95.0%  /  99.0% central area', 'Core confidence & bell benchmarks'],
      ],
    },
    diagram: {
      title: 'Standard Normal Bell Curve Area Split (Z = (X − μ)/σ)',
      ascii: '             _.-""""-._\n           .\'    |     \'.        Mean = Median = Mode = μ (Z = 0)\n         .\'  |   |   |   \'.      ±1σ encloses ~68%\n      __\'____|___|___|____\'__    ±2σ encloses ~95%\n        -2  -1   0  +1  +2  (Z)',
      description: 'Symmetric bell proportions allow rapid probability lookups from any normal distribution.',
    },
    workedExamples: [
      {
        problem: 'Student Physics scores follow X ~ N(60, 64). (a) Find the Z-score for a mark of 72. (b) Using Φ(1.5) = 0.9332, find the percentage scoring MORE than 72 and between 48 and 72.',
        steps: [
          '(a) Variance σ² = 64 => Standard Deviation σ = √64 = 8!',
          'Z = (72 − 60) / 8 = 12 / 8 = +1.50.',
          '(b) P(X > 72) = P(Z > 1.5) = 1 − Φ(1.5) = 1 − 0.9332 = 0.0668 = 6.68%.',
          'For 48 to 72: Z(48) = (48 − 60)/8 = −1.50. P(−1.5 < Z < 1.5) = 2Φ(1.5) − 1 = 2(0.9332) − 1 = 0.8664 = 86.64%.',
        ],
        answer: '(a) Z = 1.5; (b) >72 is 6.68%; 48 to 72 is 86.64%',
      },
      {
        problem: 'Five pairs (x, y) give Σx = 20, Σy = 35, Σx² = 90, Σxy = 160, n = 5. Find the Least-Squares Regression line y = a + bx and estimate y when x = 5.',
        steps: [
          'Means: x̄ = 20/5 = 4; ȳ = 35/5 = 7.',
          'Slope b = [nΣxy − (Σx)(Σy)] / [nΣx² − (Σx)²] = [5(160) − (20)(35)] / [5(90) − 20²] = (800 − 700) / (450 − 400) = 100 / 50 = 2.0.',
          'Intercept a = ȳ − b·x̄ = 7 − 2(4) = −1.',
          'Regression Line: y = 2x − 1. Estimate at x = 5: y = 2(5) − 1 = 9.',
        ],
        answer: 'y = 2x − 1; estimated y(5) = 9',
      },
    ],
    keyPoints: [
      'In X ~ N(μ, σ²), always take σ = √(second number) before computing Z = (X − μ)/σ.',
      'Symmetric Normal shortcuts: Φ(−z) = 1 − Φ(z) and P(−z < Z < z) = 2Φ(z) − 1.',
      'Spearman ρ = 1 − 6Σd²/[n(n² − 1)] measures monotonic rank agreement.',
      'Regression y on x ALWAYS runs through centroid (x̄, ȳ) with slope S_xy / S_xx.',
      'Never confuse high Correlation r with proven Cause-and-Effect.',
    ],
    topicSummary:
      'Normal Z-standardization, Spearman/Pearson correlations, and Least-Squares regression complete the Further Mathematics statistics toolkit for prediction and inference.',
    practiceQuestions: [
      { question: 'Given X ~ N(100, 225), state Mean and Standard Deviation, and find Z for X = 130.', answer: 'μ = 100, σ = 15; Z = +2.0', explanation: 'σ = √225 = 15; Z = (130 − 100)/15 = 2.0.' },
      { question: 'Using Empirical Rule on N(50, 25), approximately what % of observations lie between 40 and 60?', answer: '≈ 95%', explanation: 'σ = 5; 40 to 60 spans μ ± 2σ, enclosing ~95%.' },
      { question: 'Five judges rank 5 dancers giving Σ d² = 2. Compute Spearman’s Rank Correlation ρ.', answer: 'ρ = 0.90', explanation: '1 − [6(2)] / [5(24)] = 1 − 12/120 = 1 − 0.1 = 0.90.' },
      { question: 'What exact point must EVERY Least-Squares Regression Line pass through?', answer: 'The centroid / mean point (x̄, ȳ)', explanation: 'Because a = ȳ − b·x̄ forces y(x̄) = ȳ identically.' },
      { question: 'Why is predicting crop yield at rainfall = 4,000 mm dangerous using a regression fitted across 600–1,400 mm?', answer: 'Extrapolation far outside observed bounds ignores non-linear flooding/waterlogging beyond 1,400 mm', explanation: 'Linear trends rarely hold indefinitely.' },
      { question: 'If Φ(1.28) = 0.90, find score x above which the top 10% fall when X ~ N(50, 100).', answer: 'x = 62.8', explanation: '50 + 1.28(10) = 62.8.' },
    ],
  },
];
