import type {LessonTopic} from '../../types';

export const PHY_SS2_T1A_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-phy-1',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'physics',
    order: 1,
    title: 'Projectiles & Uniform Circular Motion',
    summary:
      'Independence of horizontal and vertical motion, parabolic trajectory, horizontal projection from cliffs, centripetal force on banked roads & conical pendulums, and Newton’s gravitation overview.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Kick a football diagonally across the field or drop relief supplies from a flying plane—the instant an object leaves your hand, gravity bends it into a graceful PARABOLA! Pairing projectile independence with banked circular curves lets you analyze everything from long jumps to highway engineering!',
    definitions: [
      {term: 'Projectile', meaning: 'Any body launched into the air that moves solely under constant downward gravity (neglecting air drag), following a curved parabolic trajectory.'},
      {term: 'Trajectory', meaning: 'The curved parabolic path traced through space by a flying projectile.'},
      {term: 'Horizontal Range (R)', meaning: 'Total horizontal distance covered from launch point until returning to the exact same elevation.'},
      {term: 'Banked Curve', meaning: 'Roadway or railway track tilted inward at angle θ so a horizontal component of normal reaction assists friction in providing centripetal force.'},
      {term: 'Conical Pendulum', meaning: 'A suspended bob swinging steadily in a horizontal circle so the string traces out a cone: tan θ = v² / (rg).'},
      {term: 'Optimum Banking Angle', meaning: 'Exact tilt angle requiring zero sideways friction at design speed v: tan θ = v² / (rg).'},
    ],
    formulas: [
      {label: 'Horizontal Component (Constant!)', expression: 'uₓ = u cos θ   (aₓ = 0, x = uₓ t)', notes: 'Zero horizontal acceleration!'},
      {label: 'Vertical Component (Gravity)', expression: 'u_y = u sin θ   (a_y = −g)', notes: 'Constant downward acceleration g!'},
      {label: 'Horizontal Launch From Height h', expression: 't = √(2h/g),   R = u × √(2h/g)', notes: 'Time depends strictly on height h!'},
      {label: 'Banked Road Angle', expression: 'tan θ = v² / (r g)', notes: 'Zero friction design speed!'},
    ],
    sections: [
      {
        heading: 'The Secret Independence Principle of Projectiles',
        paragraphs: ['Horizontal motion and vertical motion happen COMPLETELY INDEPENDENTLY at the exact same clock time t!'],
        bullets: [
          'Horizontally: ZERO acceleration (ignoring air drag) → velocity uₓ = u cos θ stays CONSTANT throughout the entire flight!',
          'Vertically: constant downward gravity g → behaves identically to a ball thrown straight up and down!',
          'Surprise exam fact: a bullet fired horizontally from a rifle height h and an identical bullet dropped straight from rest at height h hit the flat ground at the EXACT same instant!',
        ],
      },
      {
        heading: 'Circular Motion on Level vs Banked Roads',
        paragraphs: ['On a flat bend, max safe speed is limited strictly by tire friction: v_max = √(μrg). On a banked curve tilted at θ, normal reaction N tilts inward: N sin θ supplies centripetal force while N cos θ balances weight mg—dividing gives tan θ = v²/(rg)!'],
      },
    ],
    typesList: [
      {name: 'Horizontal Projection', description: 'Launched at θ = 0° from height h.', example: 'Aid package dropped from steady plane.'},
      {name: 'Oblique Projection', description: 'Launched at angle θ above ground.', example: 'Javelin throw, football free kick, cannon shell.'},
      {name: 'Banked Circular Track', description: 'Tilted curve assisting centripetal pull.', example: 'Expressway ramps & velodrome cycling tracks.'},
    ],
    characteristics: [
      'At peak height of an oblique projectile, vertical speed v_y = 0, but horizontal speed u cos θ STILL continues (NOT zero total velocity!).',
      'Two complementary launch angles (e.g., 30° and 60° summing to 90°) yield the EXACT SAME horizontal range R!',
    ],
    advantages: [
      'Banking bends dramatically boosts safe cornering speed and cuts tire wear.',
    ],
    disadvantages: [
      'Air drag shortens true range and makes descent steeper than ascent.',
    ],
    table: {
      title: 'Horizontal vs Vertical Motion of a Projectile',
      headers: ['Feature', 'Horizontal (x)', 'Vertical (y)'],
      rows: [
        ['Force (no air drag)', '0 N', 'mg (downward)'],
        ['Acceleration', '0 m/s²', 'g ≈ 10 m/s² downward'],
        ['Velocity', 'Constant (u cos θ)', 'Changes continuously (u sin θ − gt)'],
        ['Equation for Position', 'x = (u cos θ) t', 'y = (u sin θ)t − ½gt²'],
      ],
    },
    diagram: {
      title: 'Horizontal Launch From Cliff Height h & Banked Curve Forces',
      ascii:
        '   Cliff  o---> u (horizontal)\n' +
        '          |  \\\n' +
        '      h   |    \\    t = √(2h/g)\n' +
        '          |      \\  R = u × t\n' +
        '          +-------*--------> ground',
      description: 'Downward gravity drops the projectile vertically as x = ut carries it steadily sideways, tracing a smooth half-parabola.',
    },
    workedExamples: [
      {
        problem: 'A relief plane flies horizontally at 50 m/s at height 180 m above flat ground. How far horizontally before the drop zone must it release a food parcel? (g = 10 m/s²).',
        steps: [
          'Vertical drop time: h = ½gt² → 180 = ½(10)t² → 5t² = 180 → t² = 36 → t = 6.0 s.',
          'Horizontal distance: R = u × t = 50 × 6.0 = 300 m.',
        ],
        answer: 'Release 300 m before the target zone (time of flight = 6.0 s).',
      },
      {
        problem: 'Find the banking angle required for a race-track curve of radius 100 m designed for 20 m/s without friction (g = 10 m/s²).',
        steps: [
          'tan θ = v² ÷ (rg) = 400 ÷ (100 × 10) = 0.40.',
          'θ = tan⁻¹(0.40) ≈ 21.8°.',
        ],
        answer: 'Banking angle θ ≈ 21.8°.',
      },
    ],
    keyPoints: [
      'Horizontal and vertical projectile motions are completely independent at shared time t.',
      'At peak height: v_y = 0, but total speed = u cos θ (NOT zero!).',
      'Dropped and horizontally fired balls hit level ground together!',
      'Banking angle: tan θ = v²/(rg).',
    ],
    topicSummary:
      'Independence of horizontal (constant uₓ) and vertical (constant −g) motions turns parabolic trajectories into crisp 2-line kinematics, while banking angles (tan θ = v²/rg) tilt normal reaction inward to keep high-speed turns safe.',
    practiceQuestions: [
      {question: 'State the value of vertical velocity and horizontal velocity at the highest point of an oblique projectile.', answer: 'Vertical v_y = 0 m/s; horizontal v_x = u cos θ (constant).'},
      {question: 'A marble rolls off a 1.25 m table horizontally at 4 m/s. Find where it lands (g = 10 m/s²).', answer: 't = √(2×1.25/10) = √0.25 = 0.5 s → R = 4 × 0.5 = 2.0 m.'},
      {question: 'Why does a bullet fired horizontally hit the flat floor at the same time as one dropped from the same barrel height?', answer: 'Both start with zero vertical velocity and accelerate downward under the exact same gravity g.'},
      {question: 'State the formula for the zero-friction banking angle θ of a curved track.', answer: 'tan θ = v² / (rg).'},
      {question: 'Name two angles of projection that give the same horizontal range for the same launch speed.', answer: 'Any two complementary angles summing to 90° (e.g., 30° and 60°).'},
      {question: 'What is the maximum safe speed on a flat bend of radius 40 m with μ = 0.4 (g = 10 m/s²)?', answer: 'v = √(μrg) = √(0.4 × 40 × 10) = √160 ≈ 12.6 m/s.'},
    ],
  },
  {
    id: 'ss2-phy-2',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'physics',
    order: 2,
    title: 'Equilibrium of Forces & Moments',
    summary:
      'Two conditions for rigid-body equilibrium, Lami’s theorem & triangle of forces, centre of gravity vs stability states (stable, unstable, neutral), and floating equilibrium (Archimedes).',
    readMinutes: 18,
    notes: [],
    introduction:
      'Stack two tall boxes carelessly and they topple—pack them low and wide and even a bus rounding a sharp bend stays upright! Stability, hanging lamps, seesaws, and floating cargo ships ALL obey the exact physics of static force equilibrium and centre of gravity!',
    definitions: [
      {term: 'Static Equilibrium', meaning: 'State of a resting body experiencing zero net force (zero linear acceleration) AND zero net turning moment (zero rotation).'},
      {term: 'Triangle of Forces', meaning: 'If three coplanar concurrent forces keep a body in equilibrium, they can be represented in magnitude and direction by the three sides of a closed triangle taken in order.'},
      {term: 'Lami’s Theorem', meaning: 'For three coplanar concurrent forces in equilibrium: P/sin α = Q/sin β = R/sin γ, where each angle lies opposite its force.'},
      {term: 'Centre of Gravity (CG)', meaning: 'Fixed point inside (or outside) a body through which the entire resultant weight appears to act vertically downward.'},
      {term: 'Moment (Torque, τ)', meaning: 'Turning effect of a force about a pivot: τ = F × d⊥ (SI unit: N·m).'},
      {term: 'Couple', meaning: 'A pair of equal, parallel, opposite forces separated by distance d producing pure rotation with zero net translational force (Torque = F × d).'},
    ],
    formulas: [
      {label: 'Equilibrium Condition 1 (Forces)', expression: 'ΣF_up = ΣF_down   and   ΣF_left = ΣF_right', notes: 'Zero resultant force!'},
      {label: 'Equilibrium Condition 2 (Moments)', expression: 'Σ Clockwise Moments = Σ Anticlockwise Moments', notes: 'Take moments about any pivot!'},
      {label: 'Torque of a Couple', expression: 'τ = F × d (distance between the 2 forces)', notes: 'SI unit: N·m.'},
    ],
    sections: [
      {
        heading: 'Three States of Equilibrium & How to Maximize Stability',
        paragraphs: ['Tilt an object slightly and watch its Centre of Gravity (CG):'],
        bullets: [
          'Stable equilibrium: CG RISES when tilted, then falls back upright (e.g., wide flat cone resting on base, racing cars!).',
          'Unstable equilibrium: CG FALLS immediately on slightest tilt → topples over (e.g., cone balanced on pointed tip!).',
          'Neutral equilibrium: CG stays at the EXACT SAME height when rolled (e.g., billiard ball, cylinder lying sideways!).',
          'Two golden rules for high stability: (1) LOW centre of gravity (heavy bottom!), (2) WIDE base area!',
        ],
      },
      {
        heading: 'How Ships Float Safely (Archimedes & Law of Flotation)',
        paragraphs: ['A floating body displaces its own WEIGHT of fluid (Upthrust = Weight of floating object!). Steel ships float because their hollow hull traps huge air volume, keeping overall average density far below seawater (~1,025 kg/m³).'],
      },
    ],
    typesList: [
      {name: 'Stable Equilibrium', description: 'Returns upright when nudged.', example: 'Bunsen burner wide base, low-slung bus.'},
      {name: 'Unstable Equilibrium', description: 'Topples away when nudged.', example: 'Pencil balanced on its sharp point.'},
      {name: 'Neutral Equilibrium', description: 'Stays wherever rolled.', example: 'Sphere on flat table.'},
    ],
    characteristics: [
      'A hanging lamina always swings until its CG rests vertically straight beneath the suspension pin (plumb-line method!).',
      'Torque unit (N·m) is NEVER written as joules (J), because torque is a vector turning effect, not energy!',
    ],
    advantages: [
      'Low CG and wide wheelbases keep double-decker buses, F1 race cars, and cargo ships upright in crosswinds and turns.',
    ],
    disadvantages: [
      'Overloading roof racks raises CG dangerously high, causing rollover crashes on curves.',
    ],
    table: {
      title: 'Three States of Equilibrium Compared',
      headers: ['State', 'CG Shift When Tilted', 'After Release', 'Example'],
      rows: [
        ['Stable', 'Rises upward', 'Returns to original position', 'Cone on flat base'],
        ['Unstable', 'Drops downward', 'Topples completely away', 'Cone on sharp tip'],
        ['Neutral', 'No height change', 'Rests in new position', 'Ball on level floor'],
      ],
    },
    diagram: {
      title: 'Three Hanging Forces & Lami’s Triangle',
      ascii:
        '       T1  \\       /  T2            Closed Triangle of Forces:\n' +
        '            \\  o  /                  <--- T1 ---\n' +
        '               |                          \\     /\n' +
        '               v  W = mg                T2 \\   / W\n' +
        '      (concurrent equilibrium!)             \\ /\n' +
        '                                             v',
      description: 'Three concurrent forces in equilibrium add head-to-tail into a closed triangle leaving zero resultant pull.',
    },
    workedExamples: [
      {
        problem: 'A 100 N picture frame hangs symmetrically from two ropes each making 30° above the horizontal. Calculate the tension T in each rope. (sin 30° = 0.5).',
        steps: [
          'Vertical upward components from both ropes = T sin 30° + T sin 30° = 2T sin 30°.',
          'Equate to downward weight: 2T (0.5) = 100 N → T = 100 N.',
          '(Note: horizontal T cos 30° components cancel left and right!).',
        ],
        answer: 'Tension T = 100 N in each rope.',
      },
    ],
    keyPoints: [
      'Two equilibrium laws: ΣF = 0 AND Σ(Clockwise moments) = Σ(Anticlockwise moments).',
      'Stability rises with LOW centre of gravity and WIDE base.',
      'Couple torque = F × perpendicular distance between the two equal opposite forces.',
      'Floating body displaces fluid equal to its own total weight.',
    ],
    topicSummary:
      'Static equilibrium balances both vector forces and turning moments while centre-of-gravity placement determines stable, unstable, and neutral states across engineering structures, vehicles, and floating vessels.',
    practiceQuestions: [
      {question: 'State the two necessary conditions for a rigid body to remain in equilibrium.', answer: 'Zero net resultant force (ΣF = 0) and zero net turning moment (Σ clockwise = Σ anticlockwise) about any point.'},
      {question: 'Give two ways engineers increase the stability of a passenger coach or racing car.', answer: 'Lower its centre of gravity (heavy chassis/engine low down) and widen the wheelbase/base area.'},
      {question: 'Define a couple and give one everyday example.', answer: 'Two equal, opposite, parallel forces producing pure rotation (e.g., turning a car steering wheel or water tap).'},
      {question: 'Calculate the torque produced by a steering-wheel couple of 20 N forces 0.4 m apart.', answer: 'τ = F × d = 20 × 0.4 = 8.0 N·m.'},
      {question: 'Why does a solid iron nail sink in water while a giant steel ship floats?', answer: 'The ship’s hollow hull displaces a huge volume of water, keeping average density below water’s density so upthrust balances ship weight.'},
      {question: 'Describe how to find the CG of an irregular cardboard sheet experimentally.', answer: 'Hang it freely from two different holes with a plumb line; trace both vertical lines—their intersection marks the CG.'},
    ],
  },
  {
    id: 'ss2-phy-3',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'physics',
    order: 3,
    title: 'Simple Harmonic Motion (SHM)',
    summary:
      'Defining SHM (a = −ω²x), amplitude, period, frequency, simple pendulum (T = 2π√(l/g)), mass on a spring (T = 2π√(m/k)), velocity & energy in SHM, and resonance.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Tick-tock of a grandfather clock, a bouncing bungee cord, a vibrating guitar string, and swaying tall bridges—all dance to the exact universal rhythm called Simple Harmonic Motion (SHM), where restoring force ALWAYS tugs back toward the centre!',
    definitions: [
      {term: 'Restoring Acceleration (a = −ω²x)', meaning: 'Characteristic acceleration in oscillatory motion that is strictly proportional to displacement from equilibrium and directed oppositely back toward the equilibrium centre.'},
      {term: 'Amplitude (A)', meaning: 'Maximum displacement from the central equilibrium position (m).'},
      {term: 'Period (T) & Frequency (f)', meaning: 'T = time for one complete oscillation (s); f = 1/T oscillations per second (Hz).'},
      {term: 'Angular Frequency (ω)', meaning: 'Rate of phase change: ω = 2πf = 2π/T (rad/s).'},
      {term: 'Damped Oscillation', meaning: 'Gradual fade-out of amplitude over time due to friction or air resistance.'},
      {term: 'Resonance', meaning: 'Dramatic spike in oscillation amplitude when an external driving frequency matches a system’s natural frequency.'},
    ],
    formulas: [
      {label: 'SHM Defining Equation', expression: 'a = −ω² x', notes: 'Minus sign = always toward centre!'},
      {label: 'Simple Pendulum Period', expression: 'T = 2π √(l / g)', notes: 'Independent of bob MASS!'},
      {label: 'Loaded Spring Period', expression: 'T = 2π √(m / k)', notes: 'Depends on mass m & stiffness k!'},
      {label: 'Velocity & Max Values', expression: 'v = ω √(A² − x²),   v_max = ωA,   a_max = ω²A', notes: 'Max v at centre (x=0); max a at ends (x=±A)!'},
    ],
    sections: [
      {
        heading: 'Where Velocity, Acceleration, KE, and PE Peak in SHM',
        paragraphs: ['Exam favourites test the exact extremes x = 0 (centre) vs x = ±A (turning points):'],
        bullets: [
          'At centre (x = 0): acceleration = 0, PE = 0, VELOCITY = MAX (ωA), KE = MAX (½mω²A²)!',
          'At extreme ends (x = ±A): velocity = 0, KE = 0, ACCELERATION = MAX (ω²A), PE = MAX (½mω²A²)!',
        ],
      },
      {
        heading: 'Finding Gravity (g) With a Simple Pendulum Practical',
        paragraphs: ['From T = 2π√(l/g), squaring gives T² = (4π²/g) l. Plot T² (y-axis) against length l (x-axis) → straight line through origin with gradient m = 4π²/g → g = 4π² / slope! (Always keep swing angle small < 10° and time 20 oscillations twice!).'],
      },
    ],
    typesList: [
      {name: 'Simple Pendulum', description: 'T = 2π√(l/g); depends on l & g only.', example: 'Wall pendulum clock.'},
      {name: 'Mass–Spring Oscillator', description: 'T = 2π√(m/k); works even in zero gravity!', example: 'Car suspension & spring shock absorber.'},
      {name: 'Forced / Resonant Oscillation', description: 'Driving frequency = natural frequency.', example: 'Radio tuning circuit, singing wineglass, Tacoma bridge collapse.'},
    ],
    characteristics: [
      'Changing bob mass on a simple pendulum leaves its period T COMPLETELY UNCHANGED!',
      'Quadrupling pendulum length (l → 4l) only DOUBLES period (T ∝ √l)!',
    ],
    advantages: [
      'Accurate SHM oscillators run wristwatches, metronomes, radio tuners, and seismographs.',
    ],
    disadvantages: [
      'Uncontrolled resonance can shatter glass or topple bridges (why soldiers break step marching across bridges!).',
    ],
    table: {
      title: 'Pendulum Extremes (x = 0 Centre vs x = ±A Ends)',
      headers: ['Quantity', 'Centre (x = 0)', 'Extreme Ends (x = ±A)'],
      rows: [
        ['Displacement (x)', '0', '±A (maximum)'],
        ['Velocity (v)', 'MAX (ωA)', '0 (stops to turn!)'],
        ['Acceleration (a)', '0', 'MAX (−ω²A toward centre)'],
        ['Kinetic / Potential Energy', 'Max KE / 0 PE', '0 KE / Max PE'],
      ],
    },
    diagram: {
      title: 'Simple Pendulum Restoring Force & Energy Profile',
      ascii:
        '           |\n' +
        '          /|\\\n' +
        '         / | \\      l = length to CENTRE of bob\n' +
        '    -A  o  o  o  +A\n' +
        '    PEmax KEmax PEmax\n' +
        '    v=0   a=0   v=0',
      description: 'Restoring force pulls strictly toward x = 0; energy swaps smoothly back and forth between PE at ±A and KE at the centre.',
    },
    workedExamples: [
      {
        problem: 'A simple pendulum of length 0.90 m swings where g = 10 m/s². Calculate: (a) period T, (b) frequency f, and (c) new period if bob mass doubles. (π = 3.14).',
        steps: [
          '(a) T = 2π √(l/g) = 2(3.14) √(0.90 / 10) = 6.28 × √0.09 = 6.28 × 0.30 = 1.884 s.',
          '(b) f = 1 ÷ T = 1 ÷ 1.884 ≈ 0.53 Hz.',
          '(c) Pendulum period is independent of bob mass → stays 1.88 s!',
        ],
        answer: '(a) T = 1.88 s; (b) f = 0.53 Hz; (c) Unchanged (1.88 s).',
      },
      {
        problem: 'A body executes SHM with amplitude 0.05 m and frequency 2 Hz. Find its maximum speed and maximum acceleration (π = 3.14).',
        steps: [
          'ω = 2πf = 2 × 3.14 × 2 = 12.56 rad/s.',
          'v_max = ωA = 12.56 × 0.05 = 0.628 m/s.',
          'a_max = ω²A = (12.56)² × 0.05 ≈ 7.89 m/s².',
        ],
        answer: 'v_max = 0.63 m/s; a_max = 7.89 m/s².',
      },
    ],
    keyPoints: [
      'SHM law: a = −ω²x (directed toward equilibrium!).',
      'Pendulum T = 2π√(l/g) — independent of bob mass!',
      'Spring T = 2π√(m/k) — works anywhere including space.',
      'v_max = ωA (at x=0); a_max = ω²A (at x=±A).',
      'Resonance spikes amplitude when driving f matches natural f.',
    ],
    topicSummary:
      'Simple harmonic motion couples restoring acceleration (a = −ω²x) to sinusoidal periods for pendulums and springs, complete with exact PE/KE interchange, damping, and dramatic resonance phenomena.',
    practiceQuestions: [
      {question: 'State the defining mathematical condition of Simple Harmonic Motion.', answer: 'Acceleration is directly proportional to displacement from equilibrium and always directed opposite to it (a = −ω²x).'},
      {question: 'Does doubling the mass of a pendulum bob change its period? Explain.', answer: 'No—T = 2π√(l/g) depends solely on length l and gravity g.'},
      {question: 'Find the period of a 0.4 kg mass on a spring of constant k = 10 N/m (π = 3.14).', answer: 'T = 2π√(0.4/10) = 6.28 × √0.04 = 6.28 × 0.2 = 1.26 s.'},
      {question: 'Why do soldiers break step when marching across a suspension bridge?', answer: 'To avoid marching in rhythm with the bridge’s natural frequency, which could trigger destructive resonance.'},
      {question: 'If a pendulum length increases 4 times, how does its period change?', answer: 'It doubles (T ∝ √4 = 2).'},
      {question: 'At what point in SHM is acceleration zero and kinetic energy maximum?', answer: 'At the central equilibrium position (x = 0).'},
    ],
  },
  {
    id: 'ss2-physics-t1-s1',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'physics',
    order: 4,
    title: 'Vector Addition & Polygon Law',
    summary:
      'Graphical head-to-tail polygon law for 3+ forces, analytical multi-vector component table method, relative velocity (rain/boat/plane wind triangle), and river-crossing drift.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Paddle a canoe straight across a rushing Niger River and you land far downstream! Fly an aircraft through a fierce crosswind and the pilot aims diagonally into the wind! Relative velocity and multi-vector polygons turn 3D navigation and 4-rope force puzzles into calm, exact vector sums.',
    definitions: [
      {term: 'Polygon Law of Vectors', meaning: 'If any number of concurrent vectors are drawn head-to-tail in order, the closing side drawn from the FIRST tail to the LAST head gives their resultant.'},
      {term: 'Relative Velocity (v_AB)', meaning: 'Velocity of body A observed from moving body B: v_AB = v_A − v_B (vector subtraction!).'},
      {term: 'Headwind vs Tailwind', meaning: 'Headwind subtracts from airspeed; tailwind adds to airspeed to determine ground speed.'},
      {term: 'River Drift', meaning: 'Downstream distance a boat is swept sideways while crossing straight perpendicular to a flowing current (Drift = v_river × t_cross).'},
      {term: 'Zero-Resultant Polygon', meaning: 'A completely closed vector polygon (end touches start) confirming static equilibrium of all forces.'},
    ],
    formulas: [
      {label: 'Relative Velocity', expression: 'v_AB = v_A − v_B', notes: 'Velocity of A relative to B.'},
      {label: 'Multi-Vector Resultant', expression: 'R = √[(ΣFx)² + (ΣFy)²],   tan θ = |ΣFy / ΣFx|', notes: 'Check quadrant signs carefully!'},
      {label: 'Shortest Crossing Time', expression: 't_min = River Width (w) / Boat Speed (v_b)', notes: 'Aim straight perpendicular to bank!'},
    ],
    sections: [
      {
        heading: 'Opposite Directions vs Same Direction (Relative Speed)',
        paragraphs: ['Everyday overtaking and collision speeds follow instant rules:'],
        bullets: [
          'Moving in SAME direction (e.g., overtaking car): relative speed = |v₁ − v₂|.',
          'Moving toward each other (OPPOSITE directions): relative speed = v₁ + v₂ (why head-on crashes are devastating!).',
          'Perpendicular boat + river current: resultant ground speed = √(v_boat² + v_river²); crossing time depends ONLY on boat’s perpendicular component!',
        ],
      },
      {
        heading: 'Analytical Component Table for 4 Forces',
        paragraphs: ['Instead of shaky scale drawings, build a neat 2-column table listing Fx = F cos θ and Fy = F sin θ for every force (Right/Up = +, Left/Down = −), total ΣFx and ΣFy, then apply Pythagoras and tan⁻¹!'],
      },
    ],
    typesList: [
      {name: 'Polygon Law (Graphical)', description: 'Head-to-tail scale diagram for 3–6 forces.', example: 'Closing arrow from start to finish = R.'},
      {name: 'Component Table (Exact)', description: 'Algebraic x/y summation.', example: 'Zero protractor drawing error!'},
      {name: 'River / Wind Triangle', description: 'Combines craft velocity + medium drift.', example: 'Pilot steers upstream angle sin θ = v_wind/v_plane.'},
    ],
    characteristics: [
      'A boat aiming straight across crosses in the SHORTEST possible TIME (but drifts downstream!); aiming slightly upstream crosses in a straight line (zero drift, slightly longer time!).',
    ],
    advantages: [
      'Relative-velocity triangles allow ships, drones, and commercial airliners to arrive straight on schedule despite crosswinds.',
    ],
    disadvantages: [
      'Ignoring vector quadrant signs (± for ΣFx, ΣFy) puts resultant angles in the wrong compass direction.',
    ],
    table: {
      title: 'Quick Relative Velocity Scenarios',
      headers: ['Scenario', 'Relative Speed Formula', 'Example'],
      rows: [
        ['Same direction', '|v₁ − v₂|', 'Car 90 km/h overtaking truck 60 km/h → 30 km/h'],
        ['Opposite directions', 'v₁ + v₂', 'Two buses at 60 & 50 km/h → 110 km/h closing!'],
        ['Perpendicular (90°)', '√(v_b² + v_r²)', 'Boat 4 m/s across 3 m/s river → 5 m/s ground!'],
      ],
    },
    diagram: {
      title: 'Boat Crossing a Flowing River (Drift Triangle)',
      ascii:
        '   Bank B  --------* (Lands here: Drift = v_r × t)\n' +
        '                  /|\n' +
        '   Resultant v   / | w (width)\n' +
        '                /  |\n' +
        '   Bank A  ----*---+---> River current v_r\n' +
        '         Aim straight across (v_b)',
      description: 'Aiming perpendicular to the bank minimizes crossing time t = w/v_b while the river carries the boat downstream by drift = v_r × t.',
    },
    workedExamples: [
      {
        problem: 'A river 120 m wide flows East at 3 m/s. A boat moves at 4 m/s relative to still water, pointing straight North. Find: (a) crossing time, (b) downstream drift, and (c) resultant velocity over the riverbed.',
        steps: [
          '(a) Time to cross: t = width ÷ v_boat = 120 ÷ 4 = 30 s.',
          '(b) Drift downstream: x = v_river × t = 3 × 30 = 90 m East.',
          '(c) Resultant speed: v = √(4² + 3²) = √25 = 5.0 m/s (tan θ = 3/4 → 36.9° East of North).',
        ],
        answer: '(a) 30 s; (b) 90 m East; (c) 5.0 m/s at 36.9° E of N.',
      },
    ],
    keyPoints: [
      'Polygon closing vector runs from FIRST tail to LAST head.',
      'Same direction → subtract speeds; opposite → add speeds.',
      'Shortest crossing time: aim straight perpendicular (t = w/v_b).',
      'Zero drift: aim upstream so sin θ = v_river / v_boat (needs v_boat > v_river!).',
    ],
    topicSummary:
      'Polygon law, exact component summation tables, and relative-velocity triangles solve multi-force static problems, road overtaking speeds, river crossings, and aircraft wind corrections cleanly.',
    practiceQuestions: [
      {question: 'State the polygon law of vector addition.', answer: 'If multiple vectors are drawn head-to-tail sequentially, the closing line from the first tail to the final head represents their resultant.'},
      {question: 'Two trains travel on parallel tracks toward each other at 25 m/s and 15 m/s. What is their relative closing speed?', answer: '25 + 15 = 40 m/s.'},
      {question: 'How should a swimmer aim in a flowing river to reach the opposite bank in the shortest possible time?', answer: 'Swim straight perpendicular to the river bank (all swimming speed crosses the width!).'},
      {question: 'A 10 N force acts East, 10 N North, and 10 N West on a point. Find the resultant.', answer: 'East and West cancel → Resultant = 10 N North.'},
      {question: 'An aircraft flies at 200 km/h airspeed into a 40 km/h headwind. Find its ground speed.', answer: '200 − 40 = 160 km/h.'},
      {question: 'A boat of speed 5 m/s must cross straight across (zero drift) a 3 m/s river. Find its perpendicular crossing speed.', answer: '√(5² − 3²) = √16 = 4.0 m/s.'},
    ],
  },
];
