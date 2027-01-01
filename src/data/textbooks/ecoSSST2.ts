import type { ExtraSubjectTopic } from '../../types';

export const ECO_SSS_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'eco-2',
    levelId: 'sss',
    subjectId: 'sss-economics',
    term: 'Second Term',
    order: 9,
    title: 'Elasticity, Price Determination & Consumer Equilibrium',
    summary:
      'Price, Income, and Cross elasticity of demand; total revenue test; consumer surplus; and cardinal marginal-utility equilibrium (MUₓ/Pₓ = MUᵧ/Pᵧ).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Knowing that a price rise reduces quantity demanded is not enough for a business executive or Finance Minister—you need to know HOW MUCH sales drop! Elasticity measures buyer responsiveness precisely, while Consumer Equilibrium explains how shoppers divide scarce budgets across goods to maximize total satisfaction.',
    definitions: [
      { term: 'Price Elasticity of Demand (PED)', meaning: 'Degree of responsiveness of quantity demanded to a small percentage change in the good’s own price: |%ΔQd ÷ %ΔP|.' },
      { term: 'Income Elasticity of Demand (YED)', meaning: 'Responsiveness of demand to income change: %ΔQd ÷ %ΔY (Positive for Normal/Luxury goods; Negative for Inferior goods).' },
      { term: 'Cross Elasticity of Demand (XED)', meaning: 'Responsiveness of demand for Good A to a price change in Good B: %ΔQd_A ÷ %ΔP_B (+ for Substitutes, − for Complements).' },
      { term: 'Consumer Surplus', meaning: 'Difference between the maximum price a consumer was willing to pay and the lower actual market price paid.' },
      { term: 'Equimarginal Principle (Consumer Equilibrium)', meaning: 'Consumer maximizes satisfaction when the last Naira spent on every good buys identical Marginal Utility: MUₓ/Pₓ = MUᵧ/Pᵧ.' },
    ],
    formulas: [
      { label: 'PED Calculation Formula', expression: 'PED = (%ΔQd / %ΔP) = (ΔQ / Q₁) × (P₁ / ΔP)', notes: 'Always use original Q₁ and P₁ unless midpoint/arc formula is specified!' },
      { label: 'Total Revenue Test (TR = P × Q)', expression: 'Elastic (PED > 1): P ↑ ⇒ TR ↓  |  Inelastic (PED < 1): P ↑ ⇒ TR ↑', notes: 'Wait: Unitary elastic (PED = 1) keeps Total Expenditure P × Q constant!' },
    ],
    sections: [
      {
        heading: 'Revenue Strategy, Indirect Tax Burden & Elasticity',
        paragraphs: [
          'If a telecom firm slashes data prices in an ELASTIC market (PED = 2.0 > 1), quantity surges faster than price falls—so Total Revenue RISES! Conversely, raising bus fares or salt prices (INELASTIC, PED < 1) barely cuts ridership/purchases, so Total Revenue RISES.',
          'Tax incidence depends directly on elasticity: when government imposes an excise tax on cigarettes or petrol (highly INELASTIC demand), sellers pass nearly the entire tax burden onto buyers through higher prices! For luxuries with elastic demand, producers absorb most of the tax.',
        ],
      },
      {
        heading: 'Consumer Equilibrium & Consumer Surplus',
        paragraphs: [
          'At a single good, a rational consumer keeps buying until Marginal Utility equals Price (MU = P, assuming 1 util = ₦1). Across two goods (say Rice and Beans), the buyer adjusts spending until MU_rice / P_rice = MU_beans / P_beans while exhausting total income.',
          'If MU_rice / P_rice = 12 utils/₦ while MU_beans / P_beans = 6 utils/₦, shifting ₦100 from beans to rice lifts Total Utility—until Diminishing Marginal Utility brings ratios into equality.',
        ],
      },
    ],
    typesList: [
      { name: 'Elastic (PED > 1) vs Inelastic (PED < 1)', description: 'Many close substitutes/luxuries are elastic; necessities/addictions/tiny budget share are inelastic.', example: 'Pepsi (Elastic) vs Insulin/Salt (Inelastic).' },
      { name: 'Unitary Elastic (PED = 1)', description: 'Rectangular hyperbola curve keeping Total Outlay P×Q constant at every price.', example: '10% price cut yields exact 10% quantity jump.' },
      { name: 'Perfectly Inelastic (0) & Elastic (∞)', description: 'Vertical curve (life-saving insulin) vs Horizontal curve (perfectly competitive wheat farm).', example: 'PED = 0 ⇒ Zero quantity change regardless of price.' },
    ],
    characteristics: [
      'Sign of Income Elasticity (YED) distinguishes Normal (+), Luxury (> +1), and Inferior (−) goods',
      'Sign of Cross Elasticity (XED) distinguishes Substitutes (+), Complements (−), and Unrelated goods (0)',
      'Consumer Surplus shrinks when indirect taxes or monopolies raise market price',
      'Long-run PED is always MORE elastic than short-run PED because buyers discover substitutes over time',
    ],
    advantages: [
      'Total Revenue Test guides firms instantly on whether discounts raise or destroy sales revenue',
      'Helps Finance Ministries target inelastic goods (tobacco/alcohol) for reliable tax yield',
      'Equimarginal utility models household substitution accurately during inflation',
    ],
    disadvantages: [
      'Taxing inelastic food necessities (cooking gas, garri) hits low-income households regressively',
      'Point elasticity varies along a straight downward demand line (not constant!)',
      'Utility utils cannot be directly measured with a thermometer in real shops (cardinal flaw)',
    ],
    table: {
      title: 'Elasticity Signs & Classification Cheat Sheet',
      headers: ['Elasticity Type', 'Formula Value / Sign', 'Economic Meaning'],
      rows: [
        ['PED', '|PED| > 1 / |PED| < 1', 'Elastic (sensitive) / Inelastic (insensitive)'],
        ['YED (Income)', 'YED > +1  vs  0 < YED < 1', 'Luxury good vs Basic normal necessity'],
        ['YED (Income)', 'YED < 0 (Negative)', 'Inferior good (demand drops as income rises)'],
        ['XED (Cross)', 'XED > 0  vs  XED < 0', 'Substitutes (+) vs Complements (−)'],
      ],
    },
    diagram: {
      title: 'Consumer Equilibrium & Tax Burden Split',
      ascii: `  Price ^  |\\  Consumer Surplus (Triangle above P*)
        |  |  \\
    P* ─┼──●───\\──── Demand (MU curve)
        |  |    \\
        └──┴─────┴──► Quantity  |  At P*: MU/P equalized across all goods!`,
      description: 'Consumer Surplus measures extra utility gained above market price P*; optimal spending equates MU/P.',
    },
    workedExamples: [
      {
        problem: 'When price of bread rises from ₦500 to ₦600, weekly quantity demanded falls from 200 to 180 loaves. Calculate PED, classify it, and check Total Revenue.',
        steps: [
          '%ΔP = (+100 / 500) × 100% = +20%.',
          '%ΔQ = (−20 / 200) × 100% = −10%.',
          'PED = |−10% ÷ 20%| = 0.5 (< 1 ⇒ Price Inelastic!).',
          'TR before = 500 × 200 = ₦100,000; TR after = 600 × 180 = ₦108,000 (TR ROSE!).',
        ],
        answer: 'PED = 0.5 (Inelastic); Total Revenue rises from ₦100,000 to ₦108,000.',
      },
      {
        problem: 'A consumer spends ₦1,000 on Apples (₦200 each) and Oranges (₦100 each). At current basket, MU_apple = 40 utils and MU_orange = 30 utils. Is the consumer in equilibrium?',
        steps: [
          'Check MU/P ratios: Apples = 40 / 200 = 0.20 utils/₦; Oranges = 30 / 100 = 0.30 utils/₦.',
          'Since 0.30 > 0.20, NOT in equilibrium! Oranges give MORE joy per Naira.',
          'Rational fix: Buy MORE oranges (lowering MU_orange) and FEWER apples (raising MU_apple) until ratios match.',
        ],
        answer: 'No (0.30 > 0.20); buy more Oranges and fewer Apples until MU_A/P_A = MU_O/P_O.',
      },
    ],
    keyPoints: [
      'PED = |%ΔQ ÷ %ΔP|; >1 Elastic, <1 Inelastic, =1 Unitary',
      'Raise price to boost TR ONLY when demand is Inelastic (PED < 1)',
      'YED < 0 means Inferior good; XED > 0 Substitutes; XED < 0 Complements',
      'Consumer equilibrium equates MUₓ/Pₓ = MUᵧ/Pᵧ',
      'Inelastic buyers bear most of any indirect excise tax',
    ],
    topicSummary:
      'Elasticity quantifies sensitivity across prices and incomes while consumer equilibrium and surplus show how buyers maximize satisfaction per Naira.',
    practiceQuestions: [
      { question: 'If a 10% fall in price raises quantity demanded by 25%, compute PED and state its type.', answer: '2.5 (Price Elastic).', explanation: '25% ÷ 10% = 2.5 > 1.' },
      { question: 'What is the Cross Elasticity sign between petrol and petrol cars?', answer: 'Negative (XED < 0).', explanation: 'They are complements—rising petrol cost cuts car demand.' },
      { question: 'When does raising price REDUCE a firm’s Total Revenue?', answer: 'When demand is Price Elastic (|PED| > 1).', explanation: 'Percentage drop in units sold outweighs price gain.' },
      { question: 'State the two-good Equimarginal Equilibrium condition.', answer: 'MUₓ / Pₓ = MUᵧ / Pᵧ (with full budget spent).', explanation: 'Equal marginal utility per final Naira spent.' },
      { question: 'If YED = −0.4, what category of commodity is it?', answer: 'An Inferior Good.', explanation: 'Higher income causes consumers to buy less of it.' },
      { question: 'Who bears the greater share of an indirect tax when demand is perfectly inelastic (PED = 0)?', answer: 'The Consumer bears 100% of the tax.', explanation: 'Buyers purchase the exact same quantity even at P + Tax.' },
    ],
  },
  {
    id: 'sss-economics-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-economics',
    term: 'Second Term',
    order: 10,
    title: 'Elasticity of Demand & Supply',
    summary:
      'Arc vs point elasticity, all five geometric cases of PES and PED, determinants of Price Elasticity of Supply (time period, spare capacity, stockability), and tax incidence.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Why do cocoa and tomato prices swing wildly across seasons while plastic-bucket factory prices stay calm? Price Elasticity of Supply (PES) reveals how fast farmers and factories can adjust output when prices jump—completing the full elasticity toolkit alongside Arc Demand calculations.',
    definitions: [
      { term: 'Price Elasticity of Supply (PES)', meaning: 'Responsiveness of quantity supplied to a percentage change in commodity price: %ΔQs ÷ %ΔP (always non-negative for normal supply).' },
      { term: 'Arc (Midpoint) Elasticity', meaning: 'Symmetric elasticity calculated using AVERAGE price and AVERAGE quantity [(ΔQ / Q_avg) ÷ (ΔP / P_avg)] so upward and downward estimates match.' },
      { term: 'Elastic Supply (PES > 1)', meaning: 'Producers expand output sharply when price nudges up (abundant spare capacity, non-perishable stocks).' },
      { term: 'Inelastic Supply (PES < 1)', meaning: 'Output responds sluggishly to price hikes—typical of tree crops requiring 4–7 years to mature or congested factories.' },
      { term: 'Tax Incidence', meaning: 'Final economic split of an indirect tax burden between consumers (higher price) and producers (lower net proceeds).' },
    ],
    formulas: [
      { label: 'Point vs Arc Elasticity', expression: 'Point PES = (ΔQs / Q₁) × (P₁ / ΔP)   |   Arc PED = [ΔQ / ½(Q₁+Q₂)] ÷ [ΔP / ½(P₁+P₂)]', notes: 'Straight supply passing through origin (0,0) ALWAYS has PES = 1!' },
      { label: 'Origin Intercept Geometric Rule for Supply', expression: 'Cuts +Price axis ⇒ PES > 1 (Elastic)  |  Through Origin ⇒ PES = 1  |  Cuts +Qty axis ⇒ PES < 1', notes: 'Fast 2-second visual trick for linear supply graphs!' },
    ],
    sections: [
      {
        heading: 'Five Categories & Determinants of Elasticity of Supply',
        paragraphs: [
          'PES ranges across five textbook curves: (1) Perfectly Inelastic (Vertical, PES = 0: tomorrow’s fresh harvest already picked); (2) Fairly Inelastic (0 < PES < 1: steep slope cutting Quantity axis, e.g. cocoa/rubber trees); (3) Unitary (PES = 1: straight ray through origin); (4) Fairly Elastic (PES > 1: gentle slope cutting Price axis, e.g. bottled water with idle lines); and (5) Perfectly Elastic (Horizontal, PES = ∞).',
          'Four factors govern PES: Time Horizon (momentary market period is inelastic; Long Run is highly elastic as new factories open!), Spare Capacity & Factor Mobility, Perishability & Warehousing (dry maize stores easily ⇒ elastic; ripe tomatoes rot fast ⇒ inelastic!), and Production Complexity.',
        ],
      },
      {
        heading: 'Joint Tax Incidence of PED and PES',
        paragraphs: [
          'Whenever demand is MORE inelastic than supply, consumers bear the larger tax slice; whenever supply is MORE inelastic than demand (e.g., fixed land or perishable seasonal fruit), producers absorb the heavier burden because cutting supply rapidly is impossible!',
        ],
      },
    ],
    typesList: [
      { name: 'Momentary / Short-Run / Long-Run PES', description: 'Elasticity climbs steadily from fixed harvest today (0) to factory-expansion horizon (>1).', example: 'Housing supply takes years to expand (short-run inelastic).' },
      { name: 'Arc Elasticity Formula', description: 'Prevents getting two different PED numbers between P=₦10→₦12 vs ₦12→₦10.', example: 'Uses ½(P₁+P₂) and ½(Q₁+Q₂) bases.' },
      { name: 'Tax Incidence Split', description: 'Inelastic side of market pays more of the per-unit tax.', example: 'Addictive tobacco tax falls heavily on smokers.' },
    ],
    characteristics: [
      'PES carries a positive sign because Law of Supply moves price and quantity together',
      'Any linear supply curve crossing the positive Price axis has PES > 1 everywhere',
      'Fresh perishable crops exhibit very low PES in the immediate market day',
      'Midpoint/Arc elasticity gives identical answer regardless of direction (A→B vs B→A)',
    ],
    advantages: [
      'Origin-intercept trick classifies linear supply graphs instantly without plugging numbers',
      'Time-period PES explains why sudden housing demand spikes urban rents sharply first',
      'Arc formula eliminates base-year bias across large price jumps',
    ],
    disadvantages: [
      'Assuming a steeper supply line automatically means smaller slope vs forgetting axis intercept rule',
      'Confusing demand’s negative slope with supply’s positive elasticity',
      'Ignoring seasonal perishability when estimating agricultural supply responsiveness',
    ],
    table: {
      title: 'Five Supply Elasticity Curves',
      headers: ['Case', 'PES Value', 'Graph Shape', 'Real Example'],
      rows: [
        ['Perfectly Inelastic', 'PES = 0', 'Vertical line', 'Fresh catch brought to dock today'],
        ['Inelastic Supply', '0 < PES < 1', 'Steep (cuts Q-axis)', 'Cocoa pods, trained neurosurgeons'],
        ['Unitary Elastic', 'PES = 1', 'Ray through (0, 0)', 'Proportional % output match'],
        ['Elastic Supply', 'PES > 1', 'Gentle (cuts P-axis)', 'Mass factory plastic buckets with idle shifts'],
        ['Perfectly Elastic', 'PES = ∞', 'Horizontal line', 'Constant-cost infinite import pool'],
      ],
    },
    diagram: {
      title: 'Geometric Shortcut for Linear Supply Curves',
      ascii: `  Price ^   / S_elastic (cuts +P axis ⇒ PES > 1)
        |  /    / S_unitary (passes through Origin ⇒ PES = 1)
        | /   /    / S_inelastic (cuts +Q axis ⇒ PES < 1)
        └────┴────┴──────► Quantity`,
      description: 'Checking where a straight supply line hits the axes identifies PES > 1, = 1, or < 1 instantly.',
    },
    workedExamples: [
      {
        problem: 'When price of gari rises from ₦400 to ₦500 per paint bucket, weekly supply rises from 100 to 150 buckets. Calculate PES (initial-base method) and interpret.',
        steps: [
          '%ΔP = (100 / 400) × 100% = +25%.',
          '%ΔQs = (50 / 100) × 100% = +50%.',
          'PES = 50% ÷ 25% = 2.0.',
          'Since PES > 1, supply is Price Elastic.',
        ],
        answer: 'PES = 2.0 (Supply is Price Elastic).',
      },
      {
        problem: 'Compute Arc PED when price changes between ₦40 and ₦60 and quantity changes between 30 and 20 units.',
        steps: [
          'ΔQ = 20 − 30 = −10; Average Q = ½(30 + 20) = 25.',
          'ΔP = 60 − 40 = +20; Average P = ½(40 + 60) = 50.',
          'Arc PED = | (−10/25) ÷ (20/50) | = | −0.40 ÷ 0.40 | = 1.0 (Unitary!).',
        ],
        answer: 'Arc PED = 1.0 (Unitary Elastic).',
      },
    ],
    keyPoints: [
      'PES = %ΔQs ÷ %ΔP (positive sign)',
      'Time horizon, spare capacity, storage durability, and factor mobility drive PES',
      'Straight supply through origin has PES = 1; cutting +P axis has PES > 1; cutting +Q axis < 1',
      'Arc formula uses average P and Q to stay direction-symmetric',
      'Whichever side (buyer or seller) is MORE inelastic bears the bigger tax burden',
    ],
    topicSummary:
      'Price Elasticity of Supply and Arc Demand measure output agility over time and space, determining price volatility and tax incidence.',
    practiceQuestions: [
      { question: 'Calculate PES if a 15% rise in price triggers only a 6% increase in quantity supplied.', answer: '0.4 (Inelastic Supply).', explanation: '6% ÷ 15% = 0.4 < 1.' },
      { question: 'Why is agricultural supply typically price-inelastic in the short run?', answer: 'Crops follow fixed biological growing seasons and storage constraints prevent instant output expansion.', explanation: 'Takes months or years to harvest new plantings.' },
      { question: 'What is the PES of a straight supply curve passing right through the origin (0,0)?', answer: 'Equal to 1 (Unitary Elastic).', explanation: 'Percentage change in Q equals percentage change in P.' },
      { question: 'How does excess spare machinery capacity affect a factory’s PES?', answer: 'Makes supply MORE elastic (PES > 1) because extra shifts ramp output up smoothly.', explanation: 'No bottleneck waiting on new plants.' },
      { question: 'Under what supply condition do producers bear ZERO share of a per-unit indirect tax?', answer: 'Perfectly Elastic supply (horizontal curve, PES = ∞).', explanation: 'Producers pass 100% of tax into higher price.' },
      { question: 'Why do economists use the Arc Elasticity formula across large price jumps?', answer: 'To avoid getting two conflicting values depending on whether price moved up or down.', explanation: 'Uses midpoint averages.' },
    ],
  },
  {
    id: 'sss-economics-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-economics',
    term: 'Second Term',
    order: 11,
    title: 'Theory of Utility (TU & MU)',
    summary:
      'Total Utility, Marginal Utility, Law of Diminishing Marginal Utility, utility schedules, Consumer Equilibrium, Paradox of Value (Diamond–Water), and Indifference Curves.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Why does the first chilled glass of water after football training taste heavenly while a fifth glass feels uncomfortable? Understanding Total and Marginal Utility solves Adam Smith’s famous "Water–Diamond Paradox" and underpins modern downward-sloping demand curves.',
    definitions: [
      { term: 'Utility', meaning: 'The psychological power or satisfaction a consumer derives from consuming a good or service (measured hypothetically in "utils"—distinct from moral usefulness!).' },
      { term: 'Total Utility (TU)', meaning: 'Cumulative satisfaction obtained from consuming a given total quantity of a commodity.' },
      { term: 'Marginal Utility (MU)', meaning: 'Extra satisfaction gained from consuming ONE additional unit: MU = ΔTU ÷ ΔQ = TUₙ − TUₙ₋₁.' },
      { term: 'Law of Diminishing Marginal Utility', meaning: 'As successive identical units of a good are consumed continuously within a short span, each extra unit yields smaller marginal utility until saturation (MU = 0) and disutility (MU < 0).' },
      { term: 'Indifference Curve (Ordinal Approach)', meaning: 'A convex curve showing combinations of two goods giving a consumer identical satisfaction—avoiding hypothetical cardinal "utils".' },
    ],
    formulas: [
      { label: 'TU & MU Relationship', expression: 'TUₙ = Σ MUᵢ   |   MUₙ = TUₙ − TUₙ₋₁', notes: 'Total Utility hits MAXIMUM strictly where Marginal Utility drops to ZERO!' },
      { label: 'Ordinal Budget Equilibrium', expression: 'MRS_XY = Pₓ / Pᵧ   (Budget line tangent to highest Indifference Curve)', notes: 'Modern ordinal upgrade matching Equimarginal cardinal law MUₓ/Pₓ = MUᵧ/Pᵧ.' },
    ],
    sections: [
      {
        heading: 'Schedule & Curve Relationship Between TU and MU',
        paragraphs: [
          'Eating mangoes 1 through 6 illustrates the cycle cleanly: Mango 1 gives MU = 20 (TU = 20); Mango 2 adds MU = 15 (TU = 35); Mango 3 adds MU = 8 (TU = 43); Mango 4 adds MU = 2 (TU = 45); Mango 5 yields MU = 0 (Saturation point—TU peaks at 45!); Mango 6 causes stomach upset with MU = −5 (Disutility—TU drops to 40!).',
          'Notice the exact three-stage rule: while MU > 0, TU rises at a slowing rate; when MU = 0, TU stands at its peak; once MU < 0, TU declines.',
        ],
      },
      {
        heading: 'Solving the Diamond–Water Paradox & Indifference Curves',
        paragraphs: [
          'Why does life-saving water cost almost nothing per litre while useless decorative diamonds cost millions? Water’s TOTAL Utility is immense, yet its vast abundance drops its MARGINAL Utility of the next bucket near zero—whereas extreme diamond scarcity leaves its Marginal Utility enormous! Market price follows MARGINAL Utility, not Total Utility.',
          'Ordinal economists (Hicks & Allen) avoid imaginary "utils" using Indifference Curves (downward-sloping, convex to origin, never intersecting) tangent to the household Budget Line (M = PₓX + PᵧY).',
        ],
      },
    ],
    typesList: [
      { name: 'Form, Place & Time Utility', description: 'Wheat → bread (Form); Kano leather → Lagos shoe shop (Place); umbrella in July (Time).', example: 'Production creates all three utilities.' },
      { name: 'Cardinal vs Ordinal Utility', description: 'Cardinal assigns numbers (10 utils); Ordinal simply ranks Basket A preferred over Basket B.', example: 'Indifference curves represent Ordinal preferences.' },
      { name: 'Saturation Point (Point of Satiety)', description: 'Exact consumption unit where MU = 0 and TU peaks.', example: '4th/5th bottle before discomfort begins.' },
    ],
    characteristics: [
      'Utility is subjective (varies by person/hunger) and morally neutral (harmful cigarettes still possess economic utility if buyers want them)',
      'Diminishing MU assumes continuous consumption of identical units without taste changes',
      'TU reaches peak strictly at MU = 0',
      'Two indifference curves belonging to the same consumer can NEVER intersect',
    ],
    advantages: [
      'Explains downward-sloping demand directly ("I will only buy unit 4 if price falls to match my lower MU!")',
      'Resolves the Water–Diamond Paradox cleanly using Marginal vs Total utility',
      'Budget-line tangency separates Income and Substitution effects cleanly',
    ],
    disadvantages: [
      'Rare collector stamps, fine art, or cash accumulation can temporarily seem to violate diminishing MU',
      'Cardinal utils cannot actually be measured across different people',
      'Ignores habit formation and addiction shifts over months',
    ],
    table: {
      title: 'Mango Consumption Utility Schedule',
      headers: ['Units Consumed (Q)', 'Total Utility (TU)', 'Marginal Utility (MU)', 'Stage'],
      rows: [
        ['1', '20', '20', 'High marginal satisfaction'],
        ['2', '35', '15', 'TU rising, MU diminishing'],
        ['3', '43', '8', 'TU rising slower'],
        ['4', '45', '2', 'Nearing satisfaction peak'],
        ['5', '45', '0', 'Satiety (Max TU!)'],
        ['6', '40', '−5', 'Disutility (TU falling)'],
      ],
    },
    diagram: {
      title: 'TU Peak Directly Above MU Zero-Crossing',
      ascii: `  TU ^        ● (Max TU at Q = 5)
     |      /   \\
     |    /       \\
     └───┴────┬────┴───► Q
  MU ^   \\    │
     |    \\   │
     └─────●──┴────────► Q  (MU crosses 0 right under Max TU!)
            \\ (Negative Disutility)`,
      description: 'Maximum Total Utility aligns vertically with MU = 0.',
    },
    workedExamples: [
      {
        problem: 'If TU for 3 oranges is 54 utils and MU of the 4th orange is 9 utils, find TU at 4 oranges. If eating the 5th orange reduces TU to 58, find MU of the 5th orange.',
        steps: [
          'TU₄ = TU₃ + MU₄ = 54 + 9 = 63 utils.',
          'MU₅ = TU₅ − TU₄ = 58 − 63 = −5 utils (disutility!).',
        ],
        answer: 'TU₄ = 63 utils; MU₅ = −5 utils.',
      },
      {
        problem: 'Explain Adam Smith’s Diamond–Water Paradox using Marginal Utility.',
        steps: [
          'Water is essential for life, giving it immense Total Utility—yet oceans/rain make extra units abundant, so MU of the last litre is tiny.',
          'Diamonds are decorative yet super scarce, keeping MU of one extra diamond sky-high.',
          'Since buyers pay according to MARGINAL Utility rather than Total Utility, diamonds fetch far higher prices.',
        ],
        answer: 'Price tracks Marginal Utility (low for abundant water, high for scarce diamonds), not Total Utility.',
      },
    ],
    keyPoints: [
      'Utility = satisfaction capacity (morally neutral, distinct from usefulness)',
      'TU reaches MAXIMUM strictly where MU = 0',
      'Law of Diminishing MU explains why demand curves slope downward',
      'Market price reflects Marginal Utility, solving the Water–Diamond Paradox',
      'Indifference curves slope downward, bow convexly, and never intersect',
    ],
    topicSummary:
      'Utility theory links consumer spending and downward-sloping demand to diminishing marginal satisfaction, TU/MU intersections, and ordinal indifference curves.',
    practiceQuestions: [
      { question: 'Define "Disutility" in a consumption schedule.', answer: 'Negative marginal utility where an extra unit reduces Total Utility (e.g., overeating causes discomfort).', explanation: 'Occurs past the satiety point MU = 0.' },
      { question: 'What is the value of Marginal Utility when Total Utility is at its maximum?', answer: 'Zero (MU = 0).', explanation: 'Turning point before MU becomes negative.' },
      { question: 'State the three key properties of normal Indifference Curves.', answer: 'Downward-sloping, convex to the origin, and never intersecting one another.', explanation: 'Consistency and diminishing Marginal Rate of Substitution.' },
      { question: 'Given TU values for 1, 2, 3 units are 18, 30, 38, calculate MU of the 3rd unit.', answer: '8 utils.', explanation: '38 − 30 = 8.' },
      { question: 'Does a harmful product like cigarettes still possess "utility" in Economics?', answer: 'Yes—if smokers desire and pay for it, it yields subjective satisfaction.', explanation: 'Economic utility is strictly amoral.' },
      { question: 'Give one situation where Diminishing Marginal Utility appears paused.', answer: 'Hobbies/collections (seeking the final rare stamp to complete a set) or additive money wealth.', explanation: 'Unit homogeneity/continuity assumptions break briefly.' },
    ],
  },
  {
    id: 'sss-economics-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-economics',
    term: 'Second Term',
    order: 12,
    title: 'Cost Concepts (TC, FC, VC, AC, MC)',
    summary:
      'Explicit vs implicit cost, short-run Fixed/Variable/Total Cost, Average Fixed/Variable/Total Cost (AFC/AVC/ATC), Marginal Cost (MC) intersection, and WAEC cost schedules.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every bakery or factory must separate bills paid every month regardless of baking a single loaf (shop rent, watchman salary) from costs that rise with every extra bag of flour baked! Completing WAEC Cost Tables and sketching where MC pierces AVC and ATC at their exact minimum points is one of the highest-yield skills in Microeconomics.',
    definitions: [
      { term: 'Explicit vs Implicit (Accounting vs Economic) Cost', meaning: 'Explicit costs are cash payments to outsiders (wages, flour); Implicit costs are unpaid opportunity costs of owner-used resources (owner’s own shop building/forgone salary).' },
      { term: 'Total Fixed Cost (TFC)', meaning: 'Short-run costs that stay strictly constant regardless of output volume—even at Q = 0 (rent, insurance, machinery depreciation).' },
      { term: 'Total Variable Cost (TVC)', meaning: 'Costs varying directly with output (raw materials, packaging, casual wages, machine fuel); TVC = 0 when Q = 0.' },
      { term: 'Total Cost (TC) & Average Cost (AC / ATC)', meaning: 'TC = TFC + TVC; ATC = TC ÷ Q = AFC + AVC.' },
      { term: 'Marginal Cost (MC)', meaning: 'Extra total cost incurred by producing ONE additional unit of output: MC = ΔTC ÷ ΔQ = ΔTVC ÷ ΔQ.' },
    ],
    formulas: [
      { label: 'Short-Run Cost Identities', expression: 'TC = TFC + TVC   |   ATC = AFC + AVC   |   AFC = TFC ÷ Q', notes: 'Wait: at Q = 0, Total Cost equals Total Fixed Cost (TC₀ = TFC)!' },
      { label: 'Marginal Cost Identity', expression: 'MC = ΔTC ÷ ΔQ = TCₙ − TCₙ₋₁ = TVCₙ − TVCₙ₋₁', notes: 'Notice Fixed Cost NEVER affects Marginal Cost because ΔTFC = 0!' },
    ],
    sections: [
      {
        heading: 'Behaviour of TFC, TVC, AFC, AVC, ATC & MC Curves',
        paragraphs: [
          'Because TFC is fixed (say ₦1,000), Average Fixed Cost (AFC = 1000/Q) falls continuously toward zero as output rises ("spreading overheads")—forming a rectangular hyperbola. Meanwhile, Variable Cost rises slowly first, then steeply under Diminishing Returns, making AVC, ATC, and MC all U-shaped!',
          'Watch two crucial geometric relationships: (1) Vertical distance between ATC and AVC equals AFC, so ATC and AVC draw closer together as Q increases yet NEVER touch! (2) MC cuts BOTH AVC and ATC strictly at their MINIMUM points (when MC < AC, AC falls; when MC > AC, AC pulls upward!).',
        ],
      },
      {
        heading: 'Accounting Cost vs Economic Cost (Normal vs Supernormal Profit)',
        paragraphs: [
          'An entrepreneur earning ₦5M cash minus ₦3.5M explicit bills books ₦1.5M Accounting Profit. Yet if that owner gave up a ₦1.2M bank job and used their own warehouse rentable for ₦500k (₦1.7M Implicit Cost), total Economic Cost = ₦5.2M—leaving an Economic Loss of −₦200k!',
          'Zero Economic Profit ("Normal Profit") still pays the entrepreneur just enough to remain happily in business.',
        ],
      },
    ],
    typesList: [
      { name: 'Total Fixed Cost (TFC)', description: 'Horizontal flat line independent of output.', example: 'Factory rent, loan interest, salaried manager.' },
      { name: 'Total Variable Cost (TVC)', description: 'Starts at origin (0,0) and climbs as output expands.', example: 'Raw cocoa, electricity meter, piece-rate labour.' },
      { name: 'Marginal Cost (MC)', description: 'J-shaped / U-shaped cost of the next unit; drives firm supply curve above shutdown.', example: 'MC = TC₅ − TC₄.' },
    ],
    characteristics: [
      'At output Q = 0: TVC = 0, therefore TC = TFC immediately!',
      'MC depends ONLY on changes in Variable Cost (fixed cost drops out completely!)',
      'MC passes strictly through the lowest point of BOTH AVC and ATC',
      'In the LONG RUN, ALL factors become variable—there are ZERO fixed costs!',
    ],
    advantages: [
      'TC₀ = TFC lets students unlock every blank cell in incomplete WAEC cost schedules in seconds',
      'Separating FC from VC reveals why airlines fly half-empty seats off-peak as long as ticket price beats AVC',
      'Implicit-cost tracking prevents business owners from overstating real profitability',
    ],
    disadvantages: [
      'Forgetting that MC cuts AC at its minimum (not at zero or peak!)',
      'Dividing TFC by 0 at Q = 0 (AFC is undefined at Q = 0!)',
      'Confusing Accounting Profit with Economic Profit by omitting owner’s forgone salary/rent',
    ],
    table: {
      title: 'Complete Short-Run Cost Table (TFC = ₦120)',
      headers: ['Q', 'TFC', 'TVC', 'TC (TFC+TVC)', 'AFC', 'AVC', 'ATC', 'MC (ΔTC)'],
      rows: [
        ['0', '120', '0', '120', '—', '—', '—', '—'],
        ['1', '120', '60', '180', '120', '60', '180', '60'],
        ['2', '120', '100', '220', '60', '50', '110', '40'],
        ['3', '120', '150', '270', '40', '50 (Min)', '90', '50 (= AVC!)'],
        ['4', '120', '240', '360', '30', '60', '90 (Min)', '90 (= ATC!)'],
      ],
    },
    diagram: {
      title: 'U-Shaped Cost Curves & MC Minimum Intersection',
      ascii: `  Cost ^    \\ MC   /
       |     \\    /  ATC
       |      \\  /  /  AVC
       |       \\/  /  (MC pierces bottom of AVC & ATC!)
       |       /\\●/
       |      /  ●   (AFC falls steadily toward 0)
       └─────────────────► Q`,
      description: 'MC always hits the minimum of AVC first, then the minimum of ATC further to the right.',
    },
    workedExamples: [
      {
        problem: 'At Q = 0, a firm’s Total Cost is ₦500. At Q = 5, Total Cost is ₦1,300, and producing the 6th unit raises TC to ₦1,540. Find (a) TFC, (b) TVC at Q = 5, (c) ATC at Q = 5, and (d) MC of the 6th unit.',
        steps: [
          '(a) At Q = 0, TVC = 0, so TFC = TC(0) = ₦500.',
          '(b) TVC(5) = TC(5) − TFC = 1,300 − 500 = ₦800.',
          '(c) ATC(5) = TC(5) ÷ 5 = 1,300 ÷ 5 = ₦260.',
          '(d) MC of 6th unit = TC(6) − TC(5) = 1,540 − 1,300 = ₦240.',
        ],
        answer: '(a) ₦500   (b) ₦800   (c) ₦260   (d) ₦240.',
      },
      {
        problem: 'Explain why the gap between ATC and AVC gets smaller as output Q grows.',
        steps: [
          'Since ATC = AFC + AVC, vertical gap = ATC − AVC = AFC = TFC / Q.',
          'Because TFC is constant while Q rises, AFC shrinks steadily—drawing AVC and ATC closer without ever intersecting (since TFC > 0).',
        ],
        answer: 'The vertical gap equals AFC (= TFC/Q), which shrinks continuously as output Q increases.',
      },
    ],
    keyPoints: [
      'TC = TFC + TVC; at Q = 0, TVC = 0 so TC = TFC',
      'AFC = TFC/Q drops continuously; TVC, AVC, ATC, and MC shape around diminishing returns',
      'MC = ΔTC/ΔQ is completely unaffected by Fixed Cost',
      'MC intersects BOTH AVC and ATC strictly at their minimum points',
      'Long run contains zero fixed costs—every factor is variable',
    ],
    topicSummary:
      'Short-run cost theory tracks fixed vs variable expenses across TC, AFC, AVC, ATC, and MC to anchor shutdown and profit decisions.',
    practiceQuestions: [
      { question: 'How do you identify Total Fixed Cost immediately from a Total Cost column?', answer: 'Read TC at output Q = 0.', explanation: 'Variable cost equals zero when zero units are produced.' },
      { question: 'Write the formula connecting ATC, AFC, and AVC.', answer: 'ATC = AFC + AVC.', explanation: 'Dividing TC = TFC + TVC through by Q gives ATC = AFC + AVC.' },
      { question: 'If doubling Total Fixed Cost occurs, what happens to Marginal Cost (MC)?', answer: 'Marginal Cost stays completely unchanged.', explanation: 'Fixed cost does not vary with extra units produced.' },
      { question: 'Where does the Marginal Cost curve intersect the Average Total Cost curve?', answer: 'At the exact minimum point of ATC.', explanation: 'MC < ATC pulls ATC down; MC > ATC pulls ATC up.' },
      { question: 'Distinguish Explicit Cost from Implicit Cost.', answer: 'Explicit cost is cash paid to outside suppliers/workers; implicit cost is the opportunity cost of owner-supplied capital or time.', explanation: 'Economic cost includes both.' },
      { question: 'If TFC = ₦200 and AVC = ₦30 at Q = 10, find Total Cost TC.', answer: '₦500.', explanation: 'TVC = 10 × 30 = ₦300; TC = 200 + 300 = ₦500.' },
    ],
  },
  {
    id: 'sss-economics-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-economics',
    term: 'Second Term',
    order: 13,
    title: 'Revenue Concepts (TR, AR, MR)',
    summary:
      'Total, Average, and Marginal Revenue curves under Perfect Competition vs Monopoly, profit-maximization rule (MR = MC), and shutdown point (P < AVC).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Costs show only half of a firm’s ledger; Revenue completes the profit equation (Profit = TR − TC). Comparing how Marginal Revenue tracks Average Revenue in a tiny competitive farm versus a price-setting Monopoly unlocks the universal golden rule of profit maximization: MR = MC!',
    definitions: [
      { term: 'Total Revenue (TR)', meaning: 'Total cash receipts collected from selling Q units at price P: TR = P × Q.' },
      { term: 'Average Revenue (AR)', meaning: 'Revenue earned per unit sold: AR = TR ÷ Q = (P × Q) ÷ Q = P (identical to the firm’s demand curve!).' },
      { term: 'Marginal Revenue (MR)', meaning: 'Extra revenue generated by selling ONE additional unit: MR = ΔTR ÷ ΔQ = TRₙ − TRₙ₋₁.' },
      { term: 'Profit Maximization Rule (MC = MR)', meaning: 'A firm maximizes economic profit (or minimizes loss) where Marginal Cost equals Marginal Revenue (with MC cutting MR from below).' },
      { term: 'Shutdown Point (Short Run)', meaning: 'Firm should temporarily shut down in the short run if Price falls below minimum Average Variable Cost (P < AVC), since continuing loses even more than Fixed Cost alone!' },
    ],
    formulas: [
      { label: 'Core Revenue Equations', expression: 'TR = P × Q   |   AR = TR ÷ Q = P   |   MR = ΔTR ÷ ΔQ', notes: 'Wait: Total Revenue reaches MAXIMUM when Marginal Revenue equals ZERO!' },
      { label: 'Profit & Equilibrium Rules', expression: 'Profit (π) = TR − TC   |   Max Profit when MR = MC (and MC rising)', notes: 'Always check whether Price ≥ AVC before staying open in the short run.' },
    ],
    sections: [
      {
        heading: 'Perfect Competition vs Imperfect/Monopoly Revenue Curves',
        paragraphs: [
          'In Perfect Competition, a single tomato grower is a tiny Price Taker: selling an extra basket never changes the ₦3,000 market price, so P = AR = MR—all represented by a single horizontal straight line, while TR rises steadily in a straight diagonal ray from the origin!',
          'By contrast, a Monopolist faces the entire downward-sloping market demand curve (P = AR): to sell a 5th unit, the monopolist must cut price on ALL units (say from ₦10 to ₦9). TR rises slower (4×10=₦40 to 5×9=₦45, so MR = ₦5 < Price ₦9!). Therefore, under Monopoly and Monopolistic Competition, MR ALWAYS sits strictly BELOW the downward AR curve (with twice the slope!), turning negative once TR passes its peak.',
        ],
      },
      {
        heading: 'Using MR = MC and Breakeven vs Shutdown Thresholds',
        paragraphs: [
          'Why produce up to MR = MC? As long as the next unit brings MORE extra cash than it costs (MR > MC), producing it adds to profit! Stop right when MR = MC—never push past into MC > MR, where the extra unit costs more than it brings in.',
          'At optimal Q*, compare Price (AR) with ATC and AVC: if P > ATC ⇒ Supernormal Profit; if P = ATC ⇒ Normal Profit (Breakeven); if AVC ≤ P < ATC ⇒ Loss-making YET stay open short-run (covers all variable bills + chips in toward rent TFC!); if P < AVC ⇒ Shut down immediately!',
        ],
      },
    ],
    typesList: [
      { name: 'Price-Taker Revenue (Perfect Comp.)', description: 'Horizontal demand: P = AR = MR.', example: 'TR = P × Q grows linearly.' },
      { name: 'Price-Maker Revenue (Monopoly)', description: 'Downward AR (Demand) with steeper MR lying below AR.', example: 'At Q = 4, P = 10, Q = 5, P = 9 ⇒ MR = 5 < 9.' },
      { name: 'Loss-Minimization vs Shutdown', description: 'Continue operating if P ≥ AVC even when P < ATC.', example: 'Hotel staying open off-season while room rate beats cleaning/staff variable cost.' },
    ],
    characteristics: [
      'Average Revenue is ALWAYS identical to Price (AR ≡ P) in single-price markets',
      'Under Monopoly, MR falls TWICE as steeply as straight-line Demand AR and turns negative past peak TR',
      'TR maximizes where MR = 0 (at PED = 1)',
      'Profit maximizes strictly where MC = MR (not at maximum TR or minimum AC!)',
    ],
    advantages: [
      'MR = MC provides one universal profit-maximizing rule across EVERY market structure',
      'Distinguishing ATC breakeven from AVC shutdown prevents panic closures during brief downturns',
      'Connects TR directly to Price Elasticity of Demand (MR > 0 ⇔ Elastic)',
    ],
    disadvantages: [
      'Firms rarely know exact continuous MR and MC values in messy day-to-day shops (rely on cost-plus pricing)',
      'Confusing Maximum Revenue (MR = 0) with Maximum Profit (MR = MC)',
      'Assuming a firm with negative profit must shut down instantly even when P > AVC',
    ],
    table: {
      title: 'Monopoly Revenue Schedule Example (Downward AR)',
      headers: ['Q', 'Price (= AR)', 'TR (P × Q)', 'MR (ΔTR)'],
      rows: [
        ['1', '₦12', '₦12', '₦12'],
        ['2', '₦10', '₦20', '₦8 (< AR!)'],
        ['3', '₦8', '₦24', '₦4'],
        ['4', '₦6', '₦24 (Peak TR)', '₦0 (PED = 1!)'],
        ['5', '₦4', '₦20', '−₦4 (Inelastic)'],
      ],
    },
    diagram: {
      title: 'Monopoly Revenue Curves vs Perfect Competition',
      ascii: `  Perfect Comp:  P = AR = MR (Flat)   |   Monopoly:  P ^
                                      |              |\\ AR (Demand)
  P* ────────────────────────────► Q  |              | \\
  (MR never drops below P)            |              |  \\ MR (Twice as steep!)`,
      description: 'Price-takers enjoy P = AR = MR horizontally; monopolists face downward AR with MR lying underneath.',
    },
    workedExamples: [
      {
        problem: 'A firm sells 10 units at ₦50 each. To sell an 11th unit, price drops to ₦48 for all units. Calculate (a) TR at Q = 10 & Q = 11, (b) AR at Q = 11, and (c) MR of the 11th unit.',
        steps: [
          '(a) TR₁₀ = 10 × 50 = ₦500;  TR₁₁ = 11 × 48 = ₦528.',
          '(b) AR₁₁ = 528 ÷ 11 = ₦48 (= Price!).',
          '(c) MR₁₁ = TR₁₁ − TR₁₀ = 528 − 500 = ₦28 (< Price ₦48!).',
        ],
        answer: '(a) ₦500 & ₦528   (b) ₦48   (c) ₦28.',
      },
      {
        problem: 'A bakery has TFC = ₦10,000, AVC = ₦300/loaf, and can sell bread at ₦350/loaf (ATC = ₦400). Should it stay open in the short run?',
        steps: [
          'Compare Price (₦350) with ATC (₦400): bakery makes a loss of ₦50/loaf.',
          'Compare Price (₦350) with AVC (₦300): Price BEATS Variable Cost by +₦50/loaf!',
          'That extra ₦50/loaf pays down part of Fixed Rent (₦10,000), losing LESS than shutting down completely.',
        ],
        answer: 'Stay open in the short run because Price (₦350) > AVC (₦300).',
      },
    ],
    keyPoints: [
      'AR = TR ÷ Q = Price always',
      'Under Perfect Competition: P = AR = MR (horizontal line)',
      'Under Monopoly: MR lies strictly below downward-sloping AR',
      'Maximum Total Revenue occurs at MR = 0; Maximum Profit occurs at MC = MR',
      'Short-run shutdown occurs only when Price falls strictly below AVC (P < AVC)',
    ],
    topicSummary:
      'Revenue schedules separate horizontal price-taking demand from steeper monopoly MR curves, locating profit maximization at MR = MC and short-run shutdown below AVC.',
    practiceQuestions: [
      { question: 'Why does Average Revenue always equal Price when all units sell at one price?', answer: 'AR = TR/Q = (P × Q)/Q = P.', explanation: 'Q cancels cleanly.' },
      { question: 'Under Perfect Competition, how are Price, AR, and MR related?', answer: 'P = AR = MR horizontally.', explanation: 'Price-taking firms do not lower price to sell extra units.' },
      { question: 'What is the value of Marginal Revenue when Total Revenue reaches its peak?', answer: 'Zero (MR = 0).', explanation: 'Selling extra units beyond MR = 0 forces MR negative and lowers TR.' },
      { question: 'State the two conditions for profit maximization.', answer: 'MR = MC, AND the MC curve must cut MR from below (MC rising).', explanation: 'Prevents choosing a profit-minimum intersection.' },
      { question: 'If TR = ₦400 at 8 units and ₦425 at 9 units, find MR of the 9th unit.', answer: '₦25.', explanation: '425 − 400 = ₦25.' },
      { question: 'When MUST a loss-making firm shut down immediately even in the short run?', answer: 'Whenever market price falls below Average Variable Cost (P < AVC).', explanation: 'Each unit sold loses more cash than paying fixed cost idle.' },
    ],
  },
  {
    id: 'sss-economics-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-economics',
    term: 'Second Term',
    order: 14,
    title: 'Market Structures (Perfect to Monopoly)',
    summary:
      'Four classic market forms (Perfect Competition, Monopoly, Monopolistic Competition, Oligopoly), short-run vs long-run equilibrium (Normal profit), and price discrimination.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Compare a village tomato market where fifty stalls sell identical tomatoes side-by-side against a city’s sole electricity utility or Nigeria’s few giant telecom operators! Economists classify markets by seller count, product differentiation, and entry barriers to predict whether firms earn runaway monopoly profits or long-run normal profits.',
    definitions: [
      { term: 'Perfect Competition', meaning: 'Ideal market with countless small buyers/sellers, homogeneous identical goods, free entry/exit, and perfect knowledge—every firm is a Price Taker (P = AR = MR).' },
      { term: 'Monopoly', meaning: 'Single sole seller of a unique good with NO close substitutes, shielded by high entry barriers (patents, natural scale, statutory licence); Price Maker.' },
      { term: 'Monopolistic Competition', meaning: 'Many sellers offering slightly DIFFERENTIATED products via branding, packaging, and location (e.g., barbers, fashion boutiques, fast-food joints) with free entry.' },
      { term: 'Oligopoly', meaning: 'Market dominated by a FEW giant interdependent firms (e.g., MTN/Airtel/Glo/9mobile or cement firms) exhibiting price rigidity (kinked demand) or collusion/cartels.' },
      { term: 'Price Discrimination', meaning: 'Monopoly charging different prices for identical goods to separate buyer groups (e.g., student vs adult cinema tickets, peak vs off-peak flights) without cost differences.' },
    ],
    formulas: [
      { label: 'Long-Run Normal Profit Condition (Free Entry)', expression: 'Perfect Comp & Monopolistic Comp Long Run: P = ATC  ⇒  Zero Economic Profit!', notes: 'Short-run supernormal profits attract new entrants, shifting firm demand down until P = ATC!' },
      { label: 'Monopoly Deadweight Outcome', expression: 'P_monopoly > MC  and  Q_monopoly < Q_competitive', notes: 'Monopolists restrict output and charge higher price than competitive firms.' },
    ],
    sections: [
      {
        heading: 'Perfect Competition vs Monopoly Equilibrium & Control',
        paragraphs: [
          'In the Short Run, a competitive firm can enjoy Supernormal Profit (P > ATC), Normal Profit, or even short-run losses. Because entry is completely FREE, supernormal profits pull rival farms in—expanding market supply and pushing price down until ONLY Normal Profit (P = Min ATC = MC) survives in the Long Run (achieving both Productive and Allocative Efficiency!).',
          'A Monopolist sustains Supernormal Profit EVEN IN THE LONG RUN because patents, state charters, sole control of mineral deposits, or massive Natural Monopoly infrastructure block newcomers. Governments regulate monopolies via price caps, anti-trust competition commissions (FCCPC), or public ownership.',
        ],
      },
      {
        heading: 'Monopolistic Competition & Oligopoly Interdependence',
        paragraphs: [
          'Monopolistic competitors (e.g., Indomie/rival noodles, toothpaste brands, local bakeries) enjoy slight downward-sloping brand loyalty in the short run, rely heavily on Non-Price Competition (advertising, packaging, customer service), yet still converge to Long-Run Normal Profit tangency because entry stays easy.',
          'Oligopolists watch rivals nervously: cutting prices sparks ruinous price wars (yielding the famous Kinked Demand Curve model predicting rigid prices), tempting giants into illegal Price-Fixing Cartels (like OPEC internationally) or heavy ad battles.',
        ],
      },
    ],
    typesList: [
      { name: 'Perfect Competition', description: 'Homogeneous output, countless firms, zero entry barriers, zero ads needed.', example: 'Foreign exchange / farm grains benchmark.' },
      { name: 'Natural / Statutory Monopoly', description: 'Single massive grid infrastructure or legal patent/copyright holder.', example: 'State water utility; patented medicine.' },
      { name: 'Oligopoly & Duopoly', description: 'Handful of firms commanding >70–90% market share.', example: 'Nigerian telecoms & cement industry.' },
    ],
    characteristics: [
      'Free entry/exit forces Long-Run Normal Profit in BOTH Perfect and Monopolistic Competition',
      'Monopoly can sustain Long-Run Supernormal Profit thanks to high entry barriers',
      'Product differentiation and heavy advertising define Monopolistic Competition',
      'Price discrimination requires monopoly power, separable market segments (no resale!), and differing PED across groups',
    ],
    advantages: [
      'Perfect competition achieves lowest unit cost (Min ATC) and efficient output (P = MC)',
      'Monopoly’s massive scale lowers unit costs in natural utilities (water pipes) and funds R&D via patents',
      'Monopolistic competition gives consumers wide brand variety, styling, and quality innovation',
    ],
    disadvantages: [
      'Monopolists exploit consumers with higher prices, lower output, and sluggish customer service ("X-inefficiency")',
      'Monopolistic competition creates "excess capacity" (produces left of Min ATC) and costly persuasive ads',
      'Oligopoly collusion/cartels harm households artificially',
    ],
    table: {
      title: 'Comparison of Four Market Structures',
      headers: ['Feature', 'Perfect Comp.', 'Monopolistic Comp.', 'Oligopoly', 'Monopoly'],
      rows: [
        ['Number of Sellers', 'Very many tiny', 'Many', 'Few giants', 'One sole firm'],
        ['Product Type', 'Identical (Homogeneous)', 'Differentiated brands', 'Identical or branded', 'Unique (No close sub)'],
        ['Entry Barriers', 'None (Free)', 'Low / Easy', 'High (Capital/Scale)', 'Very High / Blocked'],
        ['Long-Run Supernormal Profit?', 'No (Normal only)', 'No (Normal only)', 'Often Yes', 'Yes'],
      ],
    },
    diagram: {
      title: 'Free-Entry Squeeze on Long-Run Supernormal Profits',
      ascii: `  Short-Run Supernormal Profit (P > ATC)
         │  attracts New Entrants (Free Entry)
         ▼
  Market Supply Shifts Right ──► Market Price Drops ──► Long-Run Equilibrium (P = ATC = Normal Profit)`,
      description: 'Without entry barriers, supernormal profits evaporate automatically in the long run.',
    },
    workedExamples: [
      {
        problem: 'State three strict conditions required before a Monopoly can practise successful Price Discrimination.',
        steps: [
          'Market Power: The seller must possess some monopoly price-setting control (not a price-taker).',
          'Market Separation (Zero Resale): Low-price buyers (students/rural towns) must NOT be able to buy cheap and resell to high-price adults/cities.',
          'Different Elasticities Across Groups: One segment must have relatively inelastic demand (pays high fare, e.g., weekday business flights) while another is elastic (leisure holidaymakers).',
        ],
        answer: 'Monopoly power, zero arbitrage/resale between segments, and differing elasticities across groups.',
      },
      {
        problem: 'List four real-world barriers preventing rival firms from entering a Monopoly industry.',
        steps: [
          'Legal Barriers: Patents, copyrights, and government statutory franchises.',
          'Control of Essential Raw Materials (owning sole mine/spring).',
          'Economies of Scale / Natural Monopoly (huge upfront power-grid or railway cost deters duplicates).',
          'Predatory Pricing & Heavy Brand Loyalty.',
        ],
        answer: 'Patents/licences, raw-material control, natural scale economies, and strategic brand/price deterrence.',
      },
    ],
    keyPoints: [
      'Perfect Competition: many tiny firms, identical product, free entry, P = AR = MR',
      'Monopoly: 1 seller, high barriers, earns long-run supernormal profit, P > MC',
      'Monopolistic Competition: many differentiated sellers, heavy ads, free entry ⇒ LR Normal profit',
      'Oligopoly: few interdependent giants facing price rigidity or cartel collusion',
      'Price discrimination splits markets with different elasticities where resale is blocked',
    ],
    topicSummary:
      'Market structures range from price-taking perfect competition and branded monopolistic competition to interdependent oligopolies and barrier-shielded monopolies.',
    practiceQuestions: [
      { question: 'Why can a Monopolist keep earning supernormal profit in the long run while a Perfect Competitor cannot?', answer: 'High entry barriers block rivals from copying the monopolist, whereas free entry erodes competitive profit to normal.', explanation: 'Entry conditions dictate long-run profitability.' },
      { question: 'What is the key feature separating Monopolistic Competition from Perfect Competition?', answer: 'Product differentiation (branding, packaging, location, advertising) rather than identical homogeneous goods.', explanation: 'Gives each brand a mildly downward demand curve.' },
      { question: 'Give two Nigerian examples of an Oligopoly industry.', answer: 'Mobile telecommunications (MTN, Airtel, Glo, 9mobile) and cement manufacturing (Dangote, BUA, Lafarge).', explanation: 'A few large firms dominate market share.' },
      { question: 'What causes a "Natural Monopoly"?', answer: 'Massive fixed infrastructure economies of scale where ONE grid/pipe network serves the city far cheaper than two duplicate networks.', explanation: 'Typical of urban water pipelines and power transmission.' },
      { question: 'Why must resale between groups be impossible for Price Discrimination to work?', answer: 'Otherwise cheap-segment buyers would buy excess stock and undercut the monopolist in the high-price segment.', explanation: 'Arbitrage collapses price gaps immediately.' },
      { question: 'What happens to a Perfectly Competitive firm’s output in the long run if it tries raising price above market P*?', answer: 'Sales drop immediately to ZERO because buyers switch effortlessly to identical rivals.', explanation: 'Horizontal perfectly elastic firm demand.' },
    ],
  },
  {
    id: 'sss-economics-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-economics',
    term: 'Second Term',
    order: 15,
    title: 'Money: Functions, Value & Inflation',
    summary:
      'Barter defects, four core functions and attributes of money, Keynes’ motives for holding money, Fisher Quantity Theory (MV = PT), and Demand-Pull vs Cost-Push inflation.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Imagine a yam farmer needing shoes hunting all day for a cobbler who happens to crave yams right now! Money eliminated barter’s frustrating "double coincidence of wants", powering trade and savings—yet printing excess currency without rising goods erodes Money’s Value through painful Inflation.',
    definitions: [
      { term: 'Money', meaning: 'Anything generally acceptable by law and custom as a medium of exchange and settlement of debts.' },
      { term: 'Double Coincidence of Wants', meaning: 'Barter difficulty requiring each trader to want EXACTLY what the other brings in matched value at the exact same moment.' },
      { term: 'Value of Money & Quantity Theory (MV = PT)', meaning: 'Purchasing power of one currency unit (1/P); Irving Fisher’s equation links Money Supply (M) and Velocity (V) to Price Level (P) and Transactions (T).' },
      { term: 'Demand-Pull Inflation', meaning: 'Persistent rise in general prices caused by "too much money chasing too few goods" when aggregate spending outpaces full-employment output.' },
      { term: 'Cost-Push Inflation', meaning: 'Rising general price level triggered from the supply side by higher wages, diesel/power tariffs, exchange-rate import costs, or indirect taxes.' },
    ],
    formulas: [
      { label: 'Fisher Equation of Exchange', expression: 'M · V = P · T   ⇒   P = (M · V) ÷ T', notes: 'Wait: if V and T stay constant, doubling Money Supply M doubles the Price Level P (halving Value of Money!).' },
      { label: 'Keynesian Money Demand Motives', expression: 'M_d = Transaction + Precautionary + Speculative (Interest-sensitive!)', notes: 'Speculative demand rises when bond/interest rates are low and vice versa.' },
    ],
    sections: [
      {
        heading: 'Functions, Qualities & Keynesian Motives for Holding Money',
        paragraphs: [
          'Money solves every barter flaw via four classic functions: (1) Medium of Exchange (ends double coincidence); (2) Unit of Account / Measure of Value (expresses shoes and cars in clean ₦ prices); (3) Store of Value (saves wealth into the future—damaged during high inflation!); and (4) Standard for Deferred Payments (makes credit, loans, and salaries possible!).',
          'Good money needs General Acceptability, Portability, Divisibility (₦1,000 down to ₦50), Durability, Homogeneity, Stability of Value, and Relative Scarcity. John Maynard Keynes explained households hold liquid cash for Transactions (daily transport/groceries), Precautionary emergencies (illness/car repair), and Speculative waiting for better bond/share yields.',
        ],
      },
      {
        heading: 'Causes, Effects & Control of Inflation vs Deflation',
        paragraphs: [
          'Demand-Pull Inflation hits when budget deficits, cheap bank credit, or post-war spending surge beyond factories’ supply capacity. Cost-Push Inflation strikes when FX depreciation, fuel hikes, or trade-union wage demands raise business costs even during sluggish output! Hyperinflation (runaway >50%/month) destroys savings completely.',
          'Inflation hurts fixed-salary pensioners, savers, and creditors (repaid in cheaper Naira!), while temporarily favouring debtors and profit-earning speculators. Control combines Tight Monetary Policy (CBN hikes MPR interest rate & Cash Reserve Ratio), Tight Fiscal Policy (cut wasteful deficits, raise direct taxes), and Supply-Side farm/power expansion. Persistent falling prices (Deflation) triggers business losses and mass unemployment.',
        ],
      },
    ],
    typesList: [
      { name: 'Commodity vs Fiat / Legal Tender', description: 'Cowries/gold held intrinsic metal value; Naira notes/coins are Legal Tender backed by CBN statute rather than gold.', example: '₦1,000 note cannot legally be refused for domestic debts.' },
      { name: 'Demand-Pull vs Cost-Push Inflation', description: 'Excess aggregate demand ("too much money") vs rising production/import input costs.', example: 'Excess fiscal deficit (Pull) vs diesel & FX import jump (Push).' },
      { name: 'Creeping vs Galloping / Hyperinflation', description: 'Mild 2–5% inflation lubricates trade; hyperinflation wrecks currency trust.', example: 'Zimbabwe 2008 / Weimar Germany 1923.' },
    ],
    characteristics: [
      'Value of money varies INVERSELY with the general price level (Price Index × 2 ⇒ Value of ₦1 × ½)',
      'Credit cards and cheques function as payment instruments ("near-money" orders), NOT legal tender cash themselves',
      'Fixed-income pensioners lose during inflation; debtors repaying fixed nominal loans gain in real terms',
      'Stagflation mixes painful rising Cost-Push inflation simultaneously with high unemployment/recession',
    ],
    advantages: [
      'Mild creeping inflation (2–3%) encourages business investment and wage flexibility',
      'Money enables instant specialization, multi-year contracts, and international banking',
      'Clear CBN monetary tightening cools demand-pull overheating predictably',
    ],
    disadvantages: [
      'High inflation destroys household savings, pension purchasing power, and export competitiveness',
      'Severe deflation triggers consumer hoarding, debt-default spirals, and factory layoffs',
      'Excessive interest-rate hikes to curb inflation can slow real manufacturing growth',
    ],
    table: {
      title: 'Gainers & Losers During Unanticipated Inflation',
      headers: ['Group', 'Impact of Inflation', 'Reason'],
      rows: [
        ['Debtors (Borrowers)', 'GAIN', 'Repay fixed cash loans with lower-value Naira'],
        ['Creditors (Lenders)', 'LOSE', 'Receive money back with less real purchasing power'],
        ['Fixed-Wage & Pensioners', 'LOSE Heavily', 'Nominal cash stays fixed while food/rent jump'],
        ['Real-Asset / Equity Owners', 'GAIN / Protected', 'Land, gold, and stock values tend to rise with prices'],
      ],
    },
    diagram: {
      title: 'Inverse Link: Price Level vs Purchasing Power of ₦1',
      ascii: `  Price Level (CPI) ▲          Value of Money (1/P) ▼
    100 ──► 200 (Doubles)  ==>   1.00 ──► 0.50 (Halves!)`,
      description: 'Doubling the general price index cuts the real purchasing power of each Naira cleanly in half.',
    },
    workedExamples: [
      {
        problem: 'In Fisher’s equation MV = PT, Money Supply M = ₦400B, Velocity V = 5, and real transactions T = 1,000 units. Find P. If M doubles to ₦800B while V and T stay constant, what happens to P and the value of ₦1?',
        steps: [
          'Initially: P = (M × V) / T = (400 × 5) / 1,000 = 2,000 / 1,000 = ₦2.00.',
          'When M doubles to ₦800B: P_new = (800 × 5) / 1,000 = ₦4.00.',
          'Price Level DOUBLED (+100% inflation), meaning the real Value of ₦1 was HALVED!',
        ],
        answer: 'P rises from ₦2 to ₦4; purchasing power of ₦1 halves.',
      },
      {
        problem: 'Recommend two monetary measures and two fiscal/supply measures the Nigerian government can deploy to curb Demand-Pull Inflation.',
        steps: [
          'Monetary (CBN): Raise Monetary Policy Rate (MPR) to make borrowing costlier, and raise Cash Reserve Ratio (CRR) / sell OMO Treasury bills to mop up excess bank liquidity.',
          'Fiscal & Supply: Reduce wasteful deficit spending, raise direct taxes slightly to cool aggregate demand, and boost domestic food supply via rural roads and storage.',
        ],
        answer: 'CBN MPR/CRR hikes & OMO sales (Monetary); cut deficit spending & boost farm supply (Fiscal/Real).',
      },
    ],
    keyPoints: [
      'Four functions of money: Medium of Exchange, Unit of Account, Store of Value, Deferred Payment Standard',
      'Money cured barter’s Double Coincidence of Wants and indivisibility',
      'Fisher Equation MV = PT ties rapid Money Supply growth directly to rising Price Level P',
      'Demand-Pull = excess spending; Cost-Push = rising wage/fuel/import costs',
      'Inflation penalizes creditors, savers, and pensioners while benefiting fixed-rate debtors',
    ],
    topicSummary:
      'Money eliminates barter friction via four essential functions, while Fisher’s MV = PT and Keynesian motives explain purchasing-power swings, inflation, and anti-inflation policy.',
    practiceQuestions: [
      { question: 'Explain the "double coincidence of wants" problem in barter trade.', answer: 'Both traders must simultaneously want the exact item the other possesses in matched quantity.', explanation: 'Eliminated immediately by money as universal medium.' },
      { question: 'List Keynes’ three motives for holding liquid cash balances.', answer: 'Transactions motive, Precautionary motive, and Speculative motive.', explanation: 'Speculative demand reacts inversely to interest rates.' },
      { question: 'Distinguish Demand-Pull from Cost-Push inflation.', answer: 'Demand-pull arises from excess total spending chasing limited output; Cost-push comes from rising wages, energy, or imported raw-material costs.', explanation: 'Demand-side vs supply-side price pressure.' },
      { question: 'If the Consumer Price Index rises from 100 to 250, what happens to the real value of money?', answer: 'It falls to 40% (100/250 = 0.40) of its initial purchasing power.', explanation: 'Value of money = 1 ÷ Price index ratio.' },
      { question: 'Why do fixed-rate creditors lose out during unexpected inflation?', answer: 'Loans repaid later buy far fewer real goods than the cash originally lent.', explanation: 'Unless interest rates exceed inflation (positive real rate).' },
      { question: 'What is "Stagflation"?', answer: 'A painful simultaneous mix of economic stagnation (slow growth/unemployment) AND high cost-push inflation.', explanation: 'Challenging because tightening money worsens jobs while printing worsens prices.' },
    ],
  },
  {
    id: 'sss-economics-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-economics',
    term: 'Second Term',
    order: 16,
    title: 'Central Bank (CBN) & Commercial Banks',
    summary:
      'Functions of Central Bank (currency issue, lender of last resort, monetary policy tools), Commercial Bank credit creation (1/r multiplier), and Money vs Capital Markets.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Commercial banks do not just lock your deposits inside steel vaults—they lend out most of every Naira deposited, multiplying total credit across the economy! Overseeing them all sits the Central Bank of Nigeria (CBN), steering interest rates, defending the Naira, and preventing banking panics.',
    definitions: [
      { term: 'Central Bank of Nigeria (CBN)', meaning: 'Nigeria’s apex non-profit monetary authority (established 1958/59) holding sole right to issue Naira, supervise commercial banks, and run monetary policy.' },
      { term: 'Lender of Last Resort', meaning: 'CBN role extending emergency liquidity loans to temporarily cash-strapped (yet solvent) commercial banks when interbank markets freeze.' },
      { term: 'Open Market Operations (OMO)', meaning: 'CBN buying or selling short-term Treasury Bills/securities in the money market to expand or shrink commercial banks’ cash reserves.' },
      { term: 'Credit (Money) Multiplier (1 / r)', meaning: 'Multiple by which commercial banking turns an initial fresh cash deposit into total bank deposits given reserve ratio r: Max Total Deposits = Initial Deposit ÷ r.' },
      { term: 'Money Market vs Capital Market', meaning: 'Money market trades SHORT-TERM (<1 year) liquid funds (Treasury bills, commercial paper); Capital market trades LONG-TERM (>1 year) stocks and bonds (e.g., NGX).' },
    ],
    formulas: [
      { label: 'Credit Creation Multiplier', expression: 'Total Deposits Created = Initial Deposit × (1 / r)   |   Net Credit = Total − Initial', notes: 'Wait: check carefully whether question asks TOTAL deposits (D/r) OR ADDITIONAL/NET credit created ((D/r) − D)!' },
      { label: 'CBN Contractionary (Tight) Tools', expression: 'Inflation Control ⇒ Sell OMO Bills + Raise MPR (Bank Rate) + Raise Cash Reserve Ratio (CRR)', notes: 'Every tool pulls excess cash OUT of commercial banks to cool inflation!' },
    ],
    sections: [
      {
        heading: 'Central Bank Functions & Monetary Policy Instruments',
        paragraphs: [
          'Unlike profit-seeking Access or Zenith Bank, the CBN serves five national duties: (1) Sole Currency Issuer (prints/mints Naira notes/coins); (2) Banker, Financial Adviser & Debt Manager to the Federal Government; (3) Bankers’ Bank (holds commercial bank statutory reserves and clears interbank cheques via NIBSS); (4) Lender of Last Resort during liquidity crunches; and (5) Foreign-Reserve Custodian & Monetary Policy Controller.',
          'CBN controls money supply via Quantitative instruments—Open Market Operations (selling Treasury bills drains cash; buying injects cash), Monetary Policy Rate (MPR / Bank Rate), and Cash Reserve Ratio (CRR)—plus Qualitative directives like Sectoral Credit Guidelines (directing loans to agriculture/SMEs) and Moral Suasion.',
        ],
      },
      {
        heading: 'How Commercial Banks Create Credit & Money vs Capital Markets',
        paragraphs: [
          'Suppose a customer deposits ₦100,000 fresh cash into Bank A while CBN’s Cash Reserve Ratio is r = 20% (0.20). Bank A keeps ₦20,000 idle reserve and lends ₦80,000 to a trader, who pays a supplier depositing ₦80,000 into Bank B! Bank B keeps ₦16,000 (20%) and lends ₦64,000—continuing infinitely up to Total Deposits = ₦100,000 ÷ 0.20 = ₦500,000 (₦400,000 of brand-new created bank credit!).',
          'Leakages—citizens hoarding cash under mattresses, conservative banks holding excess idle reserves, or scarce creditworthy borrowers—shrink the real-world multiplier well below 1/r.',
        ],
      },
    ],
    typesList: [
      { name: 'Commercial Banks (Deposit Money Banks)', description: 'Profit-driven banks accepting current/savings/fixed deposits and extending short/medium loans.', example: 'Zenith, GTBank, First Bank, UBA.' },
      { name: 'Development & Merchant Banks', description: 'Specialized long-term finance for industry, farming, and mortgages.', example: 'Bank of Industry (BOI), Bank of Agriculture (BOA), Federal Mortgage Bank.' },
      { name: 'Capital Market (NGX & SEC)', description: 'Long-term equity shares and federal/corporate bonds regulated by Securities & Exchange Commission.', example: 'Nigerian Exchange (NGX) secondary share trading.' },
    ],
    characteristics: [
      'Central Bank holds a monopoly on printing currency notes and manages external reserves',
      'Commercial banks operate on fractional reserves—always balancing Profitability (loans) against Liquidity (cash for withdrawals)',
      'Selling Treasury Bills via OMO shrinks commercial-bank lending capacity immediately',
      'Money market matures under 1 year; Capital market finances multi-year factories and roads',
    ],
    advantages: [
      'Fractional-reserve credit creation multiplies national savings into factory and trade working capital',
      'CBN Lender of Last Resort prevents healthy banks from collapsing under panic runs',
      'Capital market channels pension and household funds into multi-decade industrial growth',
    ],
    disadvantages: [
      'Reckless excessive credit creation fuels demand-pull inflation and bad-debt bank failures',
      'High MPR interest rates choke small farmers and startups out of affordable loans',
      'Heavy cash hoarding outside banks weakens CBN monetary policy transmission',
    ],
    table: {
      title: 'CBN Monetary Policy Tools: Fighting Inflation vs Recession',
      headers: ['CBN Policy Tool', 'To Curb Inflation (Tighten)', 'To Fight Recession (Ease)'],
      rows: [
        ['Open Market Ops (OMO)', 'SELL Treasury Bills (soak up cash)', 'BUY Treasury Bills (inject cash)'],
        ['Bank Rate / MPR', 'RAISE MPR (loans cost more)', 'LOWER MPR (cheap borrowing)'],
        ['Cash Reserve Ratio (CRR)', 'RAISE CRR (less lending room)', 'LOWER CRR (expand lending room)'],
        ['Moral Suasion', 'Urge banks to curb luxury loans', 'Urge credit flow to farms/SMEs'],
      ],
    },
    diagram: {
      title: 'Fractional-Reserve Credit Creation Chain (r = 20%)',
      ascii: `  Deposit ₦100k (Bank A) ──► Keeps ₦20k Reserve ──► Lends ₦80k
                                                          │
  ₦500k Total Deposits  ◄── ... ◄── Keeps ₦16k (Bank B) ◄─┘ (Lends ₦64k)`,
      description: 'Each round retains reserve r and lends (1 − r), summing geometrically to Initial ÷ r.',
    },
    workedExamples: [
      {
        problem: 'A customer deposits ₦250,000 fresh cash into a commercial bank facing a 10% Cash Reserve Ratio. Assuming zero cash leakage, calculate (a) Credit Multiplier, (b) Maximum Total Deposits, and (c) Maximum New Credit Created.',
        steps: [
          '(a) Credit Multiplier = 1 / r = 1 / 0.10 = 10.',
          '(b) Maximum Total Deposits = ₦250,000 × 10 = ₦2,500,000.',
          '(c) Maximum New Credit Created = Total Deposits − Initial Cash = ₦2,500,000 − ₦250,000 = ₦2,250,000.',
        ],
        answer: '(a) 10   (b) ₦2,500,000   (c) ₦2,250,000.',
      },
      {
        problem: 'Explain three practical factors limiting commercial banks’ ability to create the full theoretical credit 1/r in Nigeria.',
        steps: [
          'High Cash-Drain / Hoarding: Many traders withdraw loan proceeds as physical cash instead of redepositing in cheques/transfers.',
          'CBN Liquidity & CRR Hikes: Statutory reserves lock away large deposit shares automatically.',
          'Lack of Creditworthy Borrowers & Collateral: Fear of loan defaults makes banks hold excess precautionary reserves voluntarily.',
        ],
        answer: 'Public cash withdrawals/hoarding, high statutory reserve ratios, and scarcity of collateralized borrowers.',
      },
    ],
    keyPoints: [
      'CBN is sole currency issuer, government banker, bankers’ bank, and Lender of Last Resort',
      'To cool inflation: CBN SELLS OMO bills, RAISES MPR, and RAISES CRR',
      'Credit multiplier = 1 / r; Net New Credit = (Initial Deposit ÷ r) − Initial Deposit',
      'Commercial banks balance Profitability (lending) against Liquidity (cash reserves)',
      'Money market = short-term (<1 yr); Capital market (NGX) = long-term stocks/bonds',
    ],
    topicSummary:
      'Commercial banks multiply fractional-reserve deposits into business credit under CBN monetary tools (OMO, MPR, CRR) across short-term money and long-term capital markets.',
    practiceQuestions: [
      { question: 'Differentiate a Central Bank from a Commercial Bank by primary motive.', answer: 'Central Bank is a non-profit monetary regulator; Commercial Banks are profit-seeking firms accepting public deposits.', explanation: 'CBN serves macroeconomic stability, not shareholder dividends.' },
      { question: 'If the Cash Reserve Ratio is 25%, what is the credit multiplier?', answer: '4.', explanation: '1 ÷ 0.25 = 4.' },
      { question: 'What open-market action does CBN take to REDUCE excess money supply during inflation?', answer: 'Sells Treasury Bills / government securities to banks and the public.', explanation: 'Buyers pay cash to CBN, shrinking commercial-bank lending reserves.' },
      { question: 'What does "Lender of Last Resort" mean?', answer: 'CBN’s willingness to grant emergency loans to sound commercial banks facing sudden temporary cash shortages.', explanation: 'Prevents contagious bank runs.' },
      { question: 'Differentiate the Money Market from the Capital Market.', answer: 'Money market trades short-term debt (<1 yr like T-Bills); Capital market trades long-term equities and bonds (>1 yr like NGX).', explanation: 'Maturity horizon distinguishes the two financial markets.' },
      { question: 'Give two factors limiting credit creation by Nigerian commercial banks.', answer: 'Public preference for holding physical cash (cash leakage) and lack of qualified borrowers with valid collateral.', explanation: 'Both interrupt the redeposit cycle.' },
    ],
  },
];
