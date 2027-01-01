import type {LessonTopic} from '../../types';

export const PHY_SS2_T1B_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-physics-t1-s2',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'physics',
    order: 5,
    title: 'Projectiles: Range, Time & Max Height',
    summary:
      'Complete oblique projectile derivations and calculations: time to max height (t = u sin θ / g), total time of flight (T = 2u sin θ / g), maximum height (H = u² sin²θ / 2g), and horizontal range (R = u² sin 2θ / g).',
    readMinutes: 19,
    notes: [],
    introduction:
      'At what exact angle should a javelin thrower launch to hit the world record? Why does 45° send a soccer ball farthest across flat grass—and why do 30° and 60° land on the EXACT same spot? Derive and master the big four WAEC projectile formulas once and solve every question in 20 seconds!',
    definitions: [
      {term: 'Time of Flight (T)', meaning: 'Total airborne duration from launch until returning to the same horizontal level: T = 2u sin θ / g.'},
      {term: 'Maximum Height (H)', meaning: 'Greatest vertical elevation reached above the launch level: H = u² sin²θ / (2g).'},
      {term: 'Horizontal Range (R)', meaning: 'Total horizontal distance from launch to landing point at equal height: R = u² sin 2θ / g.'},
      {term: 'Maximum Range Condition (θ = 45°)', meaning: 'Since sin(2 × 45°) = sin 90° = 1 (maximum!), launching at 45° gives R_max = u² / g.'},
      {term: 'Angle of Projection (θ)', meaning: 'Initial launch angle measured upward above the horizontal ground line.'},
    ],
    formulas: [
      {label: 'Time of Flight', expression: 'T = (2 u sin θ) / g', notes: 'Time to peak = ½T = (u sin θ)/g.'},
      {label: 'Maximum Height', expression: 'H = (u² sin²θ) / (2 g)', notes: 'Square sin θ FIRST!'},
      {label: 'Horizontal Range', expression: 'R = (u² sin 2θ) / g', notes: 'Use sin(2θ), NOT 2 sin θ!'},
      {label: 'Max Range (at 45°)', expression: 'R_max = u² / g', notes: 'Height at 45° = ¼ R_max!'},
    ],
    sections: [
      {
        heading: 'Three Instant Exam Shortcuts for Oblique Projectiles',
        paragraphs: ['Spot these mathematical identities instantly on JAMB & WAEC objectives:'],
        bullets: [
          '1. At θ = 45°: Range is MAXIMUM (R_max = u²/g), and R_max = 4 × H!',
          '2. Complementary angles (e.g., 20° & 70°, or 35° & 55°) give IDENTICAL range R because sin(2θ) = sin(180° − 2θ)!',
          '3. Notice the ratio trap: in H use (sin θ)²; in R use sin(2θ)!',
        ],
      },
      {
        heading: 'How to Double-Check Every Projectile Answer',
        paragraphs: ['Compute T first, then multiply by u cos θ: R = (u cos θ) × T ALWAYS matches u² sin 2θ / g identically! (Proof: 2 sin θ cos θ = sin 2θ!).'],
      },
    ],
    typesList: [
      {name: 'Low-Angle Shot (θ < 45°)', description: 'Short flight time, flat arc.', example: 'Bullet / tennis smash.'},
      {name: 'Optimal 45° Shot', description: 'Maximum horizontal range.', example: 'Long-jump / shot-put ideal.'},
      {name: 'High-Angle Lob (θ > 45°)', description: 'Long hang time, steep drop.', example: 'Basketball arc / mortar shell.'},
    ],
    characteristics: [
      'Doubling launch speed u quadruples BOTH H AND R (both scale with u²!), while doubling T (scales linearly with u).',
      'At peak height, kinetic energy is NOT zero—it equals ½m(u cos θ)²!',
    ],
    advantages: [
      'Ballistics equations guide irrigation sprinkler angles, sports biomechanics, and rocket launch paths.',
    ],
    disadvantages: [
      'Crosswinds and air resistance reduce true range significantly (real shot-put optimum is ~42°, slightly under 45°!).',
    ],
    table: {
      title: 'Projectile Values for u = 40 m/s, g = 10 m/s² at Three Angles',
      headers: ['Launch Angle θ', 'Time of Flight T (s)', 'Max Height H (m)', 'Range R (m)'],
      rows: [
        ['30°', '4.0 s', '20.0 m', '138.6 m'],
        ['45°', '5.66 s', '40.0 m', '160.0 m (MAX!)'],
        ['60°', '6.93 s', '60.0 m', '138.6 m (same as 30°!)'],
        ['90° (vertical)', '8.0 s', '80.0 m (MAX!)', '0 m'],
      ],
    },
    diagram: {
      title: 'Complementary Angles 30° & 60° Landing on Identical Range',
      ascii:
        '      H(60°)  ...\n' +
        '            .     .\n' +
        '      H(30°). ... .  \n' +
        '          .         .\n' +
        '        o-------------*---> R (equal for 30° & 60°!)\n' +
        '              45° -> farthest R_max!',
      description: '30° and 60° share the exact same horizontal range R, while 45° reaches farthest overall.',
    },
    workedExamples: [
      {
        problem: 'A football is kicked at 20 m/s at an angle of 30° above flat ground. Find: (a) time of flight, (b) maximum height, and (c) horizontal range. (g = 10 m/s², sin 30° = 0.5, sin 60° = 0.866).',
        steps: [
          '(a) T = (2 × 20 × sin 30°) ÷ 10 = (40 × 0.5) ÷ 10 = 2.0 s.',
          '(b) H = (20² × (0.5)²) ÷ (2 × 10) = (400 × 0.25) ÷ 20 = 100 ÷ 20 = 5.0 m.',
          '(c) R = (20² × sin 60°) ÷ 10 = (400 × 0.866) ÷ 10 = 34.64 m.',
        ],
        answer: '(a) T = 2.0 s; (b) H = 5.0 m; (c) R = 34.6 m.',
      },
    ],
    keyPoints: [
      'T = 2u sin θ / g; H = u² sin²θ / (2g); R = u² sin 2θ / g.',
      'Maximum range occurs at θ = 45° (R_max = u²/g = 4H).',
      'Angles adding to 90° (e.g., 30° & 60°) yield equal ranges.',
      'Always check sin²θ vs sin 2θ!',
    ],
    topicSummary:
      'Oblique projectile formulas cleanly derive time of flight, max height, and range from launch speed and angle—highlighted by the 45° max-range rule and complementary-angle symmetry.',
    practiceQuestions: [
      {question: 'Find the maximum possible range of a ball kicked at 30 m/s over flat ground (g = 10 m/s²).', answer: 'R_max = u²/g = 900/10 = 90 m (at 45°).'},
      {question: 'At what angle of projection does a projectile’s horizontal range equal 4 times its maximum height?', answer: '45° (since H/R = ¼ tan θ → 1/4 = ¼ tan θ → tan θ = 1 → θ = 45°!).'},
      {question: 'If a projectile achieves range 80 m at 35°, what other launch angle gives the same 80 m range?', answer: '90° − 35° = 55°.'},
      {question: 'A shell is fired at 100 m/s at 30° above ground. Calculate its time of flight (g = 10 m/s²).', answer: 'T = (2 × 100 × 0.5)/10 = 10.0 s.'},
      {question: 'Find the maximum height for the shell in Q4 above.', answer: 'H = (100² × 0.25)/20 = 2,500/20 = 125 m.'},
      {question: 'If launch speed doubles from u to 2u at the same angle, how do T and R change?', answer: 'T doubles (2T); R quadruples (4R).'},
    ],
  },
  {
    id: 'ss2-physics-t1-s3',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'physics',
    order: 6,
    title: 'Momentum, Impulse & Rocket Thrust',
    summary:
      'Linear momentum (p = mv), Newton’s three laws of motion, impulse (J = Ft = Δp), elastic vs inelastic collisions, conservation of momentum, gun recoil, and rocket propulsion.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Why do cricketers pull their hands backward when catching a blazing ball? Why do cars have crumple zones and airbags? Why does a rocket accelerate straight upward in empty vacuum with NOTHING to push against? One single golden law answers all three: CONSERVATION OF MOMENTUM!',
    definitions: [
      {term: 'Linear Momentum (p)', meaning: 'Product of mass and velocity: p = mv (vector quantity; SI unit: kg·m/s or N·s).'},
      {term: 'Impulse (J)', meaning: 'Product of force and contact time: J = Ft = m(v − u) = change in momentum (SI unit: N·s).'},
      {term: 'Newton’s First Law (Inertia)', meaning: 'Every body stays at rest or constant velocity unless acted upon by a net external force.'},
      {term: 'Newton’s Second Law', meaning: 'Rate of change of momentum is directly proportional to applied force: F = (mv − mu)/t = ma.'},
      {term: 'Newton’s Third Law', meaning: 'For every action force, there is an equal and strictly opposite reaction force acting on the other body.'},
      {term: 'Conservation of Linear Momentum', meaning: 'In any closed system with zero external net force, total momentum BEFORE collision equals total momentum AFTER collision: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂.'},
    ],
    formulas: [
      {label: 'Momentum & Impulse', expression: 'p = m v,   J = F t = m(v − u)', notes: 'SI unit: kg·m/s (N·s).'},
      {label: 'Conservation (Elastic / Separate)', expression: 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂', notes: 'WATCH +/− direction signs!'},
      {label: 'Inelastic (Stick Together)', expression: 'm₁u₁ + m₂u₂ = (m₁ + m₂) v', notes: 'KE is NOT conserved (turns to heat/sound!).'},
      {label: 'Gun Recoil / Rocket', expression: 'm_gun v_recoil = − m_bullet v_bullet', notes: 'Zero initial momentum = 0!'},
    ],
    sections: [
      {
        heading: 'How Airbags, Crumple Zones & Catching Save Hands and Lives',
        paragraphs: ['From F = Δp / t: in a crash, Δp is fixed! Crumple zones, airbags, cushioned mats, and bending your knees on landing ALL stretch contact time (t)—dramatically SLASHING peak impact force (F)!'],
      },
      {
        heading: 'How Rockets Push Forward in Empty Space',
        paragraphs: ['A rocket does NOT push against ground or air! Burning fuel shoots hot exhaust gas backward at huge speed (negative momentum); by Newton’s 3rd law and momentum conservation, the rocket receives an equal forward thrust (+Δp)!'],
      },
    ],
    typesList: [
      {name: 'Elastic Collision', description: 'Momentum AND kinetic energy BOTH conserved.', example: 'Hard billiard balls, gas molecules.'},
      {name: 'Inelastic Collision', description: 'Momentum conserved; KE lost as heat/sound.', example: 'Car crash crumpling bumpers.'},
      {name: 'Completely Inelastic', description: 'Objects stick together moving at common v.', example: 'Bullet embedded inside wooden block.'},
    ],
    characteristics: [
      'Total momentum is ALWAYS conserved in ALL isolated collisions (elastic OR inelastic)!',
      'Always define ONE direction positive (+ right) and opposite negative (− left) before substituting!',
    ],
    advantages: [
      'Crumple zones, airbags, and padded gloves slash fatal peak impact forces.',
    ],
    disadvantages: [
      'High-speed collisions carry enormous momentum and kinetic energy, demanding strict seat-belt and braking discipline.',
    ],
    table: {
      title: 'Elastic vs Inelastic Collisions',
      headers: ['Quantity', 'Elastic Collision', 'Inelastic Collision'],
      rows: [
        ['Total Momentum', 'Conserved', 'Conserved'],
        ['Total Kinetic Energy', 'Conserved', 'NOT conserved (lost as heat/sound)'],
        ['After Collision', 'Bounce cleanly apart', 'Deform or stick together'],
      ],
    },
    diagram: {
      title: 'Gun Recoil Conservation (Total p = 0 Before & After)',
      ascii:
        '   BEFORE:  [ Gun (M) + Bullet (m) ]  at rest -> p_total = 0\n' +
        '   AFTER:   <--- V (slow recoil) [Gun]    [bullet] ---> v (very fast!)\n' +
        '            M·V = m·v  (equal opposite momenta!)',
      description: 'Because total momentum starts at zero, the heavy gun kicks gently backward while the tiny bullet rockets forward with equal opposite momentum.',
    },
    workedExamples: [
      {
        problem: 'A 1,000 kg car moving East at 20 m/s collides head-on with a stationary 1,500 kg van and they lock together. Find their common velocity immediately after impact.',
        steps: [
          'Before: m₁u₁ + m₂u₂ = (1,000 × 20) + (1,500 × 0) = 20,000 kg·m/s.',
          'After (stick together): (m₁ + m₂) v = (1,000 + 1,500) v = 2,500 v.',
          'Equate: 2,500 v = 20,000 → v = 8.0 m/s East.',
        ],
        answer: 'Common velocity = 8.0 m/s East.',
      },
      {
        problem: 'A 4 kg rifle fires a 0.02 kg bullet at 400 m/s. Find the recoil velocity of the rifle.',
        steps: [
          'M V = −m v → 4 V = −(0.02 × 400) = −8.',
          'V = −8 ÷ 4 = −2.0 m/s (backward).',
        ],
        answer: 'Recoil velocity = 2.0 m/s backward.',
      },
    ],
    keyPoints: [
      'Momentum p = mv (vector); Impulse J = Ft = Δp.',
      'Airbags/crumple zones increase impact time t to slash peak force F!',
      'Momentum is conserved in ALL isolated collisions; KE only in ELASTIC ones.',
      'Rocket thrust works in vacuum by ejecting exhaust momentum backward.',
    ],
    topicSummary:
      'Newton’s laws connect force directly to rate of change of momentum—unifying impact-absorbing safety design, gun recoil, rocket propulsion in space, and elastic/inelastic collision math.',
    practiceQuestions: [
      {question: 'State the law of conservation of linear momentum.', answer: 'In an isolated system with no external net force, total linear momentum remains constant before and after collision.'},
      {question: 'Explain why car airbags and crumple zones reduce passenger injuries.', answer: 'They prolong the stopping time (t) during a crash, reducing the average impact force (F = Δp/t) for the same momentum change.'},
      {question: 'Distinguish between elastic and inelastic collisions.', answer: 'Both conserve momentum; only elastic collisions also conserve total kinetic energy.'},
      {question: 'A 0.5 kg ball hitting a wall at +10 m/s bounces straight back at −8 m/s. Find the magnitude of impulse.', answer: 'Δp = 0.5 × (−8 − 10) = −9 N·s → Magnitude = 9.0 N·s.'},
      {question: 'How does a rocket accelerate in the vacuum of outer space where there is no air?', answer: 'It expels hot exhaust gases rapidly backward; by Newton’s 3rd law and momentum conservation, the rocket gains equal forward momentum.'},
      {question: 'A 2 kg trolley at 6 m/s hits and sticks to a stationary 1 kg trolley. Find common speed.', answer: '(2 × 6) = (2 + 1) v → 12 = 3v → v = 4.0 m/s.'},
    ],
  },
  {
    id: 'ss2-physics-t1-s4',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'physics',
    order: 7,
    title: 'Equilibrium of Rigid Bodies (Moments)',
    summary:
      'Principle of moments, uniform metre-rule balancing (including rule’s own weight at 50 cm!), two-support bridge beams, and finding unknown mass of a metre rule.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Ever watched a tiny child balance a heavy adult on a playground seesaw simply by sitting farther from the pivot? The Principle of Moments explains lever balance, cranes, bridge support reactions, and the classic WAEC metre-rule balancing practical!',
    definitions: [
      {term: 'Moment of a Force', meaning: 'Turning effect about a pivot: Moment = Force × perpendicular distance from line of action to pivot (N·m).'},
      {term: 'Principle of Moments', meaning: 'When a body is in rotational equilibrium, sum of clockwise moments equals sum of anticlockwise moments about ANY pivot.'},
      {term: 'Uniform Beam / Metre Rule', meaning: 'A rigid straight bar whose entire own weight (W) acts downward exactly at its geometric midpoint (50.0 cm mark for a 100 cm rule!).'},
      {term: 'Line of Action', meaning: 'Straight line drawn through a force vector showing its exact direction; distance must be measured perpendicular (90°) to it!'},
      {term: 'Reaction at Pivot (R)', meaning: 'Upward support force holding a balanced beam: R = total downward forces (loads + beam’s own weight!).'},
    ],
    formulas: [
      {label: 'Moment of Force', expression: 'M = F × d⊥', notes: 'SI unit: N·m (NOT joules!).'},
      {label: 'Rotational Balance', expression: 'Σ(F × d)_CW = Σ(F × d)_ACW', notes: 'Measure EVERY d from the pivot!'},
      {label: 'Vertical Balance', expression: 'Σ Upward Reactions = Σ Downward Weights', notes: 'For two-support bridges: R₁ + R₂ = W_total.'},
    ],
    sections: [
      {
        heading: 'How to Solve ANY Two-Support Beam Problem',
        paragraphs: ['Choose one support (say A) as your temporary pivot! That makes the unknown reaction R_A vanish (distance = 0!), instantly solving R_B in one line. Then find R_A = (Total Weight) − R_B!'],
      },
      {
        heading: 'The #1 Metre-Rule Exam Trap: Don’t Forget the Rule’s Own Weight!',
        paragraphs: ['If the knife-edge sits off-centre (say at 40 cm instead of 50 cm!), the uniform rule’s own weight W acts downward at 50 cm — creating a clockwise moment of W × (50 − 40) = 10W! Ignoring that single force loses half the question!'],
      },
    ],
    typesList: [
      {name: 'Central Pivot Balance', description: 'Pivot at 50 cm; beam weight gives 0 moment.', example: 'Simple seesaw balance.'},
      {name: 'Off-Centre Pivot', description: 'Beam weight acts at 50 cm → finds rule mass!', example: 'Classic WAEC Paper 3 practical.'},
      {name: 'Two-Support Beam', description: 'Bridge resting on pillars A and B.', example: 'Take moments about A to find R_B.'},
    ],
    characteristics: [
      'Take moments about ANY convenient point—picking an unknown support kills that unknown immediately.',
      'Consistent distance units (all cm or all m) cancel cleanly on both sides of ΣCW = ΣACW.',
    ],
    advantages: [
      'Allows measuring heavy unknown masses cheaply using a balanced wooden rule and small slotted weights.',
    ],
    disadvantages: [
      'Measuring distances from the END of the rule instead of the PIVOT ruins every moment calculation.',
    ],
    table: {
      title: 'Step-by-Step Checklist for Moment Calculations',
      headers: ['Step', 'Action'],
      rows: [
        ['1', 'Sketch beam showing ALL downward weights (incl. rule weight at midpoint!)'],
        ['2', 'Mark pivot clearly and measure EVERY distance FROM that pivot'],
        ['3', 'Label each force CW (clockwise) or ACW (anticlockwise)'],
        ['4', 'Equate ΣCW = ΣACW and solve; check ΣUp = ΣDown for reaction'],
      ],
    },
    diagram: {
      title: 'Off-Centre Uniform Metre Rule Balanced on a Knife Edge',
      ascii:
        '   0 cm        20 cm       40 cm   50 cm               100 cm\n' +
        '   |------------o------------^-------o---------------------|\n' +
        '               40 N         Pivot  W_rule (own weight!)\n' +
        '             d = 20 cm             d = 10 cm\n' +
        '   ACW: 40 × 20 = 800  =  CW: W × 10  ==>  W_rule = 80 N!',
      description: 'Because the uniform rule pivots at 40 cm, its own weight acting at 50 cm creates a 10 cm clockwise moment balancing the 40 N load.',
    },
    workedExamples: [
      {
        problem: 'A uniform 100 cm metre rule balances horizontally on a knife edge at the 40 cm mark when a 40 N weight hangs at the 20 cm mark. Find: (a) weight of the rule, (b) upward reaction at the knife edge.',
        steps: [
          'Distances from pivot (40 cm): 40 N load is at 40 − 20 = 20 cm left (ACW); rule’s weight W acts at 50 − 40 = 10 cm right (CW).',
          '(a) ΣACW = ΣCW → 40 × 20 = W × 10 → 800 = 10W → W = 80 N.',
          '(b) Vertical balance: R = 40 N + 80 N = 120 N upward.',
        ],
        answer: '(a) W_rule = 80 N; (b) Reaction R = 120 N.',
      },
      {
        problem: 'A uniform 4 m bridge weighing 600 N rests on supports at A (0 m) and B (4 m). A 400 N child stands 1 m from A. Find support reactions R_A and R_B.',
        steps: [
          'Take moments about A: CW = (400 × 1) + (600 × 2) = 400 + 1,200 = 1,600 N·m.',
          'ACW = R_B × 4 → 4 R_B = 1,600 → R_B = 400 N.',
          'Vertical balance: R_A + R_B = 400 + 600 = 1,000 N → R_A = 600 N.',
        ],
        answer: 'R_A = 600 N; R_B = 400 N.',
      },
    ],
    keyPoints: [
      'Always measure distances FROM the pivot, NOT the beam end!',
      'Uniform metre rule’s own weight acts at the 50 cm mark.',
      'Reaction at knife-edge = sum of ALL downward weights.',
      'Two-support beams: take moments about one support to isolate the other.',
    ],
    topicSummary:
      'Applying ΣCW = ΣACW alongside ΣUp = ΣDown solves seesaws, off-centre metre rules, levers, cranes, and two-support bridge reactions cleanly.',
    practiceQuestions: [
      {question: 'State the Principle of Moments.', answer: 'For a rigid body in equilibrium, total clockwise moments equal total anticlockwise moments about any pivot.'},
      {question: 'Why must a force’s moment be measured in N·m and NOT joules (J)?', answer: 'Moment is a rotational vector (F × d⊥), whereas joule measures scalar energy/work.'},
      {question: 'Where does the weight of a uniform 1.2 m plank act?', answer: 'At its midpoint (0.6 m from either end).'},
      {question: 'A 30 N child sits 2 m left of a seesaw pivot. Where must a 20 N child sit on the right to balance?', answer: '30 × 2 = 20 × d → d = 3.0 m right of pivot.'},
      {question: 'What is the upward reaction at the pivot in Q4 (ignoring seesaw weight)?', answer: '30 + 20 = 50 N.'},
      {question: 'Why is a heavy door handle placed far from the hinges?', answer: 'Maximizing distance d produces a large turning moment using a small hand push.'},
    ],
  },
  {
    id: 'ss2-physics-t1-s5',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'physics',
    order: 8,
    title: 'Simple Harmonic Motion (SHM) Intro',
    summary:
      'Phase difference, sinusoidal displacement/velocity/acceleration graphs (x = A sin ωt), energy vs displacement parabola, spring constant from graph, and SHM numerical drills.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Connect a pen to an oscillating spring and slide paper smoothly underneath—out appears a flawless SINE wave! Linking SHM equations directly to sine/cosine graphs and energy parabolas reveals the deep unity connecting pendulums, AC electricity, sound waves, and light!',
    definitions: [
      {term: 'Phase (φ)', meaning: 'Fraction of a full cycle completed by an oscillator, measured in radians or degrees (one full cycle = 2π rad = 360°).'},
      {term: 'Phase Difference', meaning: 'Angle lag or lead between two oscillators (e.g., velocity leads displacement by π/2 rad = 90°!).'},
      {term: 'Displacement Equation', meaning: 'x = A sin(ωt) (starting at centre) or x = A cos(ωt) (starting at extreme +A).'},
      {term: 'Total Energy of SHM', meaning: 'Constant sum E = ½kA² = ½mω²A², proportional to the SQUARE of amplitude!'},
      {term: 'Critical Damping', meaning: 'Exact damping level that returns an instrument needle or car shock absorber straight to rest in shortest time with ZERO overshoot.'},
    ],
    formulas: [
      {label: 'Sinusoidal SHM Equations', expression: 'x = A sin(ωt),   v = Aω cos(ωt),   a = −Aω² sin(ωt)', notes: 'a is 180° (π) out of phase with x!'},
      {label: 'Total SHM Energy', expression: 'E = ½ m ω² A² = ½ k A²', notes: 'Constant ignoring friction!'},
      {label: 'Effective Gravity Pendulum', expression: 'T = 2π √(l / g)', notes: 'On Moon (g/6), clock ticks slower!'},
    ],
    sections: [
      {
        heading: 'Three Phase Shifts Every Exam Tests',
        paragraphs: ['Compare x, v, and a waveforms cleanly:'],
        bullets: [
          'Velocity (v) leads displacement (x) by 90° (π/2 rad) — peaks at zero crossing!',
          'Acceleration (a) is strictly 180° (π rad) out of phase with x — positive peak when x = −A!',
          'KE and PE swap TWICE per complete cycle (frequency of energy oscillation = 2f!).',
        ],
      },
      {
        heading: 'Three Types of Damping in Real Instruments',
        paragraphs: ['Light damping (pendulum fades slowly), heavy/over-damping (oil damper creeps back slowly), and CRITICAL damping (analog voltmeters & car suspension snap smoothly to zero with zero bouncing!).'],
      },
    ],
    typesList: [
      {name: 'Undamped (Ideal)', description: 'Constant amplitude forever.', example: 'Theoretical frictionless spring.'},
      {name: 'Lightly Damped', description: 'Amplitude decays gradually over many swings.', example: 'Pendulum in air.'},
      {name: 'Critically Damped', description: 'Settles immediately without overshoot.', example: 'Car shock absorbers & speedometer needle.'},
    ],
    characteristics: [
      'Doubling amplitude A quadruples total SHM energy (E ∝ A²), while leaving period T completely unchanged (isochronous!).',
    ],
    advantages: [
      'Isochronous period keeps pendulum clocks ticking accurately even as amplitude slowly shrinks.',
    ],
    disadvantages: [
      'Worn-out car dampers allow under-damped bouncing after every pothole.',
    ],
    table: {
      title: 'Phase & Peak Summary for x, v, and a in SHM',
      headers: ['Quantity', 'Equation (start x=0)', 'Peak Value', 'Phase vs x'],
      rows: [
        ['Displacement (x)', 'A sin(ωt)', 'A', '0° (reference)'],
        ['Velocity (v)', 'Aω cos(ωt)', 'ωA', 'Leads by 90° (π/2)'],
        ['Acceleration (a)', '−Aω² sin(ωt)', 'ω²A', 'Opposite: 180° (π)'],
      ],
    },
    diagram: {
      title: 'SHM Energy Parabola (KE + PE = Constant E)',
      ascii:
        '   Energy\n' +
        '    ^  ____Total E = ½kA²____\n' +
        '    |  \\        PE         /   (U-shape PE = ½kx²)\n' +
        '    |    \\     .--.      /\n' +
        '    |      \\ .\' KE \'.  /       (∩-shape KE)\n' +
        '    +-------/---o----\\-------> x\n' +
        '          -A    0    +A',
      description: 'At every displacement x, kinetic energy plus potential energy sums strictly to the flat horizontal total energy line ½kA².',
    },
    workedExamples: [
      {
        problem: 'A 0.2 kg mass on a spring (k = 50 N/m) oscillates with amplitude 0.10 m. Find: (a) total energy, (b) angular frequency ω, and (c) speed at x = 0.06 m.',
        steps: [
          '(a) E = ½kA² = ½ × 50 × (0.10)² = 25 × 0.01 = 0.25 J.',
          '(b) ω = √(k/m) = √(50/0.2) = √250 ≈ 15.81 rad/s.',
          '(c) v = ω√(A² − x²) = 15.81 × √(0.01 − 0.0036) = 15.81 × √0.0064 = 15.81 × 0.08 ≈ 1.26 m/s.',
        ],
        answer: '(a) E = 0.25 J; (b) ω = 15.8 rad/s; (c) v = 1.26 m/s.',
      },
    ],
    keyPoints: [
      'v leads x by 90° (π/2); a is 180° (π) out of phase with x.',
      'Total energy E = ½kA² = ½mω²A² (scales as A²!).',
      'Period T is independent of amplitude A (isochronous!).',
      'Critical damping returns needles/suspension swiftly with zero overshoot.',
    ],
    topicSummary:
      'Sinusoidal SHM equations expose exact phase relationships between x, v, and a, constant parabolic PE/KE exchange, and real-world critical damping inside car shocks and laboratory meters.',
    practiceQuestions: [
      {question: 'State the phase difference between (a) displacement and velocity, and (b) displacement and acceleration in SHM.', answer: '(a) 90° (π/2 rad); (b) 180° (π rad).'},
      {question: 'If SHM amplitude triples from A to 3A, how does total energy change?', answer: 'It increases 9 times (E ∝ A²).'},
      {question: 'Explain the purpose of critical damping in an analogue ammeter.', answer: 'Allows the pointer to settle swiftly at the true reading without oscillating back and forth.'},
      {question: 'Given x = 0.04 sin(10t) metres, state amplitude A, angular frequency ω, and maximum speed.', answer: 'A = 0.04 m; ω = 10 rad/s; v_max = ωA = 0.40 m/s.'},
      {question: 'Why does a pendulum clock run SLOWER if taken to the Moon?', answer: 'g on the Moon is ~6× smaller, and T = 2π√(l/g) increases!' },
      {question: 'How many times does kinetic energy peak during one complete SHM oscillation?', answer: 'Twice (passing left and passing right through x = 0).'},
    ],
  },
];
