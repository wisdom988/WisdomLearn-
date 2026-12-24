import type {LessonTopic} from '../types';

export const SS_PHYSICS_TOPICS: LessonTopic[] = [
  // ===================== SS1 FIRST TERM =====================
  {
    id: 'ss1-phy-1',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'physics',
    order: 1,
    title: 'Fundamental & Derived Quantities, Units and Dimensions',
    summary: 'SI units, base vs derived quantities, measuring instruments (vernier caliper, micrometer screw gauge), and dimensional analysis.',
    readMinutes: 10,
    definitions: [
      {term: 'Fundamental Quantity', meaning: 'An independent physical quantity not defined in terms of other quantities (mass, length, time, current, temperature, amount of substance, luminous intensity).'},
      {term: 'Derived Quantity', meaning: 'A quantity formed by combining fundamental quantities through multiplication or division (velocity, force, energy).'},
    ],
    formulas: [
      {label: 'Vernier Caliper Reading', expression: 'MSR + (VSR × 0.01 cm)'},
      {label: 'Micrometer Reading', expression: 'Sleeve + (Thimble × 0.01 mm)'},
      {label: 'Dimensions of Force', expression: '[F] = [M][L][T⁻²]'},
    ],
    notes: [
      'A vernier caliper measures internal/external diameters to 0.01 cm (0.1 mm), while a micrometer screw gauge measures wire diameter or paper thickness to 0.001 cm (0.01 mm).',
      'Always check for zero error before recording measurements in WAEC Physics practicals.',
      'Dimensions help verify whether a physical equation is homogeneous (valid).',
    ],
    workedExamples: [
      {
        problem: 'A micrometer screw gauge has a sleeve reading of 3.5 mm and thimble reading of 24. Find the wire diameter.',
        steps: ['Reading = 3.5 mm + (24 × 0.01 mm).', '= 3.5 mm + 0.24 mm = 3.74 mm.'],
        answer: '3.74 mm',
      },
    ],
    diagram: {
      title: 'Micrometer Screw Gauge Scale',
      ascii: `  0  1  2  3     |25
  ─┴─┴─┴─┴─┴─    |─24  <-- datum line aligns at 24
     ┴  ┴  ┴     |23
  Sleeve = 3.5mm   Thimble = 0.24mm => Total = 3.74mm`,
      description: 'Read the last visible millimeter and half-millimeter mark on the sleeve, then add the thimble division aligned with the horizontal datum line.',
    },
    practiceQuestions: [
      {question: 'State the SI unit of pressure in fundamental units.', answer: 'kg m⁻¹ s⁻² (Pascal, Pa)', explanation: 'Force/Area = (kg m s⁻²) / m² = kg m⁻¹ s⁻².'},
      {question: 'Which instrument best measures the thickness of a single sheet of paper?', answer: 'Micrometer screw gauge', explanation: 'It reads precisely to 0.01 mm.'},
    ],
  },
  {
    id: 'ss1-phy-2',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'physics',
    order: 2,
    title: 'Position, Distance, Displacement & Motion',
    summary: 'Types of motion (translational, rotational, oscillatory, random), speed, velocity, acceleration, and equations of uniformly accelerated motion.',
    readMinutes: 12,
    definitions: [
      {term: 'Distance', meaning: 'Total length of path travelled (scalar, unit: m).'},
      {term: 'Displacement', meaning: 'Distance moved in a specified direction (vector, unit: m).'},
      {term: 'Acceleration', meaning: 'Rate of change of velocity with time (unit: m/s²).'},
    ],
    formulas: [
      {label: 'First Equation', expression: 'v = u + at'},
      {label: 'Second Equation', expression: 's = ut + ½at²'},
      {label: 'Third Equation', expression: 'v² = u² + 2as'},
      {label: 'Average Velocity', expression: 's = ½(u + v)t'},
    ],
    notes: [
      'A car travelling from Lagos to Ibadan covers a curved distance, whereas its displacement is the straight-line vector pointing North-East.',
      'For a body starting from rest, u = 0. When a body comes to rest (braking), v = 0 and a is negative (retardation/deceleration).',
      'On a velocity-time graph, the gradient equals acceleration and the area under the graph equals distance travelled.',
    ],
    workedExamples: [
      {
        problem: 'A bus accelerates uniformly from 10 m/s to 26 m/s in 8 s. Find its acceleration and distance covered.',
        steps: [
          'u = 10 m/s, v = 26 m/s, t = 8 s.',
          'a = (v − u)/t = (26 − 10)/8 = 2 m/s².',
          's = ½(u + v)t = ½(10 + 26)(8) = 18 × 8 = 144 m.',
        ],
        answer: 'a = 2 m/s², s = 144 m',
      },
    ],
    diagram: {
      title: 'Velocity–Time Graph Anatomy',
      ascii: ` v ^
   |    ┌─────────┐
   |   /  const v  \\   Slope = acceleration (a)
   |  /   (a = 0)   \\  Area under = distance (s)
   +─/───────────────\\──> t`,
      description: 'An upward straight line shows uniform acceleration, a flat top shows constant velocity, and a downward slope shows deceleration.',
    },
    practiceQuestions: [
      {question: 'A stone falls from rest for 3 s (g = 10 m/s²). How far does it fall?', answer: '45 m', explanation: 's = ½gt² = ½ × 10 × 9 = 45 m.'},
    ],
  },
  {
    id: 'ss1-phy-3',
    classLevel: 'SS1',
    term: 'First Term',
    subject: 'physics',
    order: 3,
    title: 'Scalar & Vector Quantities and Forces',
    summary: 'Distinguishing scalars from vectors, friction, weight vs mass, and finding resultants.',
    readMinutes: 10,
    definitions: [
      {term: 'Scalar Quantity', meaning: 'Has magnitude only (mass, speed, time, energy, temperature).'},
      {term: 'Vector Quantity', meaning: 'Has both magnitude and direction (force, velocity, acceleration, displacement).'},
      {term: 'Friction', meaning: 'Force opposing relative motion between two surfaces in contact.'},
    ],
    formulas: [
      {label: 'Weight', expression: 'W = mg   (g ≈ 10 m/s² on Earth)'},
      {label: 'Coefficient of Friction', expression: 'μ = F / R'},
      {label: 'Resultant of Perpendicular Vectors', expression: 'R = √(A² + B²)'},
    ],
    notes: [
      'Mass stays constant anywhere in the universe (measured with a beam balance in kg). Weight changes with gravity (measured with a spring balance in Newtons).',
      'Friction is reduced by lubrication (engine oil), ball bearings, streamlining, and polishing surfaces.',
    ],
    workedExamples: [
      {
        problem: 'Two forces of 6 N East and 8 N North act at a point. Find the resultant force.',
        steps: ['Since forces are perpendicular: R = √(6² + 8²) = √(36 + 64) = √100 = 10 N.'],
        answer: '10 N',
      },
    ],
    diagram: {
      title: 'Block on Horizontal Surface',
      ascii: `         ^ R (Normal reaction)
         |
  f <──[ m ]──> P (Applied force)
         |
         v W = mg`,
      description: 'At uniform speed, applied force P balances friction f, and normal reaction R balances weight W.',
    },
    practiceQuestions: [
      {question: 'Find the limiting friction for a 5 kg block with μ = 0.4 (g = 10 m/s²).', answer: '20 N', explanation: 'R = mg = 50 N ⇒ F = μR = 0.4 × 50 = 20 N.'},
    ],
  },
  // ===================== SS1 SECOND TERM =====================
  {
    id: 'ss1-phy-4',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'physics',
    order: 4,
    title: 'Work, Energy and Power',
    summary: 'Kinetic and potential energy, conservation of mechanical energy, and power rating of machines.',
    readMinutes: 11,
    definitions: [
      {term: 'Work', meaning: 'Product of force and distance moved in the direction of the force (unit: Joule, J).'},
      {term: 'Power', meaning: 'Rate of doing work or transferring energy (unit: Watt, W = J/s).'},
    ],
    formulas: [
      {label: 'Work Done', expression: 'W = F × d × cos θ'},
      {label: 'Kinetic Energy', expression: 'KE = ½mv²'},
      {label: 'Potential Energy', expression: 'PE = mgh'},
      {label: 'Power', expression: 'P = W / t = F × v'},
    ],
    notes: [
      '1 kilowatt (kW) = 1,000 W. 1 horsepower (hp) ≈ 746 W.',
      'Energy can neither be created nor destroyed, only transformed (e.g. Kainji Dam converts gravitational PE of water → KE → electrical energy).',
    ],
    workedExamples: [
      {
        problem: 'A 2 kg stone is lifted 5 m vertically (g = 10 m/s²). Find the potential energy gained.',
        steps: ['PE = mgh = 2 × 10 × 5 = 100 J.'],
        answer: '100 J',
      },
    ],
    diagram: {
      title: 'Pendulum Energy Transformation',
      ascii: `  (Max PE, KE=0)        (Max PE, KE=0)
        ●                       ●
         \\                     /
          \\_______ ● _________/
             (Max KE, Min PE)`,
      description: 'At the extreme ends velocity is zero (maximum PE). At the lowest point speed peaks (maximum KE).',
    },
    practiceQuestions: [
      {question: 'Find the KE of a 4 kg ball moving at 5 m/s.', answer: '50 J', explanation: 'KE = ½ × 4 × 25 = 50 J.'},
    ],
  },
  {
    id: 'ss1-phy-5',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'physics',
    order: 5,
    title: 'Heat Energy, Thermal Expansion & Heat Transfer',
    summary: 'Linear, area, and volume expansivity, anomalous expansion of water, conduction, convection, radiation, and thermos flask.',
    readMinutes: 12,
    definitions: [
      {term: 'Linear Expansivity (α)', meaning: 'Fractional increase in length per unit original length per degree rise in temperature.'},
      {term: 'Convection', meaning: 'Heat transfer in fluids by actual bulk movement of warmer, less dense fluid.'},
    ],
    formulas: [
      {label: 'Linear Expansion', expression: 'Δl = l₁ · α · Δθ'},
      {label: 'Expansivity Relations', expression: 'β = 2α,   γ = 3α'},
      {label: 'Real vs Apparent Cubical', expression: 'γ_r = γ_a + γ_c'},
    ],
    notes: [
      'Gaps are left between railway tracks and overhead power cables sag slightly to allow for expansion in hot weather and contraction during Harmattan.',
      'A thermos flask minimizes conduction (vacuum & cork), convection (vacuum & stopper), and radiation (silvered glass walls).',
    ],
    workedExamples: [
      {
        problem: 'A brass rod of length 2 m at 20°C is heated to 70°C (α = 1.9 × 10⁻⁵ K⁻¹). Find the increase in length.',
        steps: ['Δθ = 70 − 20 = 50 K.', 'Δl = 2 × (1.9 × 10⁻⁵) × 50 = 1.9 × 10⁻³ m = 1.9 mm.'],
        answer: '0.0019 m (1.9 mm)',
      },
    ],
    diagram: {
      title: 'Vacuum (Thermos) Flask Design',
      ascii: `    [===stopper===]  <-- stops convection
    |  (vacuum)   |  <-- stops conduction & convection
    | | silvered | | <-- stops radiation
    | |  liquid  | |
    | |__________| |`,
      description: 'Each barrier targets one of the three heat transfer modes so hot water stays hot for hours.',
    },
    practiceQuestions: [
      {question: 'If α of steel is 1.2 × 10⁻⁵ K⁻¹, find its cubic expansivity γ.', answer: '3.6 × 10⁻⁵ K⁻¹', explanation: 'γ = 3α.'},
    ],
  },
  {
    id: 'ss1-phy-6',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'physics',
    order: 6,
    title: 'Elasticity & Hooke’s Law',
    summary: 'Elastic limit, yield point, spring constant, Young modulus, and energy stored in a stretched wire.',
    readMinutes: 10,
    definitions: [
      {term: 'Hooke’s Law', meaning: 'Provided the elastic limit is not exceeded, extension is directly proportional to the applied force.'},
      {term: 'Young Modulus (E)', meaning: 'Ratio of tensile stress to tensile strain within the elastic limit.'},
    ],
    formulas: [
      {label: 'Hooke’s Law', expression: 'F = k · e'},
      {label: 'Elastic Potential Energy', expression: 'W = ½Fe = ½ke²'},
      {label: 'Young Modulus', expression: 'E = Stress / Strain = (F/A) ÷ (e/l)'},
    ],
    notes: [
      'A material returns to its original shape after removing the load as long as it stays below the elastic limit.',
      'For springs in parallel, force is shared; for springs in series, total extension equals the sum of individual extensions.',
    ],
    workedExamples: [
      {
        problem: 'A 20 N weight extends a spring by 4 cm. Find the spring constant k and energy stored.',
        steps: ['e = 0.04 m. k = F/e = 20 / 0.04 = 500 N/m.', 'W = ½Fe = ½ × 20 × 0.04 = 0.4 J.'],
        answer: 'k = 500 N/m, W = 0.4 J',
      },
    ],
    diagram: {
      title: 'Force–Extension Graph',
      ascii: ` F ^       /--- yield
   |      /
   |     /  E (elastic limit)
   |    /   *
   |   /
   +──/────────> e`,
      description: 'The straight line up to proportionality limit obeys F = ke. Area under this triangle equals stored elastic energy.',
    },
    practiceQuestions: [
      {question: 'State the SI unit of Young Modulus.', answer: 'N/m² (or Pascal, Pa)', explanation: 'Strain is dimensionless, so E takes the unit of stress.'},
    ],
  },
  // ===================== SS1 THIRD TERM =====================
  {
    id: 'ss1-phy-7',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'physics',
    order: 7,
    title: 'Electrostatics (Static Electricity)',
    summary: 'Charging by friction, contact, and induction, gold-leaf electroscope, Coulomb’s law basics, and lightning conductors.',
    readMinutes: 10,
    definitions: [
      {term: 'Electrostatic Induction', meaning: 'Charging a conductor without direct contact by bringing a charged body nearby and earthing.'},
    ],
    formulas: [
      {label: 'Coulomb’s Law', expression: 'F = k · (q₁ q₂) / r²'},
    ],
    notes: [
      'Like charges repel; unlike charges attract.',
      'Sharp points accumulate high charge density and discharge easily — the working principle of lightning conductors on tall buildings.',
    ],
    workedExamples: [
      {
        problem: 'What happens to the force between two charges if their separation is doubled?',
        steps: ['F ∝ 1/r². Doubling r makes r² four times larger.', 'Therefore F becomes 1/4 of its original value.'],
        answer: 'It decreases to one-quarter (F/4)',
      },
    ],
    diagram: {
      title: 'Gold-Leaf Electroscope',
      ascii: `     [===]  brass cap
       |    insulated plug
    ┌──┴──┐
    | / \\ | gold leaves diverge
    └─────┘ when charged`,
      description: 'Identical charges on the stem and gold leaf cause mutual repulsion; greater divergence indicates greater charge.',
    },
    practiceQuestions: [
      {question: 'Why does a positively charged rod attract tiny neutral pieces of paper?', answer: 'Electrostatic induction pulls negative charges closer to the rod.', explanation: 'Induced attraction on the nearer side exceeds repulsion on the farther side.'},
    ],
  },
  {
    id: 'ss1-phy-8',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'physics',
    order: 8,
    title: 'Current Electricity & Ohm’s Law',
    summary: 'Electric current, voltage, resistance, Ohm’s law, series and parallel resistors, and electrical energy/power.',
    readMinutes: 12,
    definitions: [
      {term: 'Ohm’s Law', meaning: 'Current through a metallic conductor is directly proportional to potential difference across it, provided temperature and physical conditions stay constant.'},
    ],
    formulas: [
      {label: 'Ohm’s Law', expression: 'V = I · R'},
      {label: 'Series Resistors', expression: 'R_total = R₁ + R₂ + R₃'},
      {label: 'Parallel Resistors', expression: '1/R_total = 1/R₁ + 1/R₂'},
      {label: 'Electrical Power', expression: 'P = IV = I²R = V²/R'},
    ],
    notes: [
      'Ammeters are connected in SERIES (very low resistance); voltmeters are connected in PARALLEL (very high resistance).',
      'Household sockets in Nigeria (220–240 V) are wired in parallel so every appliance receives full voltage and works independently.',
    ],
    workedExamples: [
      {
        problem: 'Two resistors 6 Ω and 3 Ω are in parallel across a 6 V battery. Find total resistance and current.',
        steps: ['1/R = 1/6 + 1/3 = 3/6 = 1/2 ⇒ R = 2 Ω.', 'I = V/R = 6 / 2 = 3 A.'],
        answer: 'R = 2 Ω, I = 3 A',
      },
    ],
    diagram: {
      title: 'Simple Ohm’s Law Circuit',
      ascii: `   ┌──[ R ]──(V)──┐
   │              │
   └──(A)──||─────┘   Battery + Ammeter (series) + Voltmeter (parallel)`,
      description: 'Current flows around the closed loop through the ammeter while the voltmeter taps across the resistor.',
    },
    practiceQuestions: [
      {question: 'Find the resistance of a bulb rated 60 W, 240 V.', answer: '960 Ω', explanation: 'R = V²/P = 240² / 60 = 960 Ω.'},
    ],
  },
  {
    id: 'ss1-phy-9',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'physics',
    order: 9,
    title: 'Particulate Nature of Matter & Pressure in Fluids',
    summary: 'Brownian motion, diffusion, surface tension, capillarity, density, upthrust, and Archimedes’ principle.',
    readMinutes: 10,
    definitions: [
      {term: 'Archimedes’ Principle', meaning: 'A body wholly or partly immersed in a fluid experiences an upthrust equal to the weight of fluid displaced.'},
      {term: 'Law of Flotation', meaning: 'A floating body displaces its own weight of the liquid in which it floats.'},
    ],
    formulas: [
      {label: 'Fluid Pressure', expression: 'P = h · ρ · g'},
      {label: 'Density', expression: 'ρ = m / V'},
      {label: 'Relative Density', expression: 'RD = (Weight in air) / (Loss of weight in water)'},
    ],
    notes: [
      'Oil rises up a lantern wick and water climbs narrow soil pores due to capillarity.',
      'Pressure in a liquid increases with depth and density, but does NOT depend on the shape of the container.',
    ],
    workedExamples: [
      {
        problem: 'Find the pressure at a depth of 5 m in water (ρ = 1000 kg/m³, g = 10 m/s²).',
        steps: ['P = hρg = 5 × 1000 × 10 = 50,000 Pa (50 kPa).'],
        answer: '50,000 Pa',
      },
    ],
    diagram: {
      title: 'Liquid Pressure vs Depth',
      ascii: `  |~~~~~~~~|  h₁ (short jet)
  |       ─-->
  |       ───---> h₂ (longer jet)
  |       ─────-----> h₃ (strongest jet)`,
      description: 'Water escapes fastest from the lowest hole because P = hρg increases with depth h.',
    },
    practiceQuestions: [
      {question: 'An object weighs 50 N in air and 40 N in water. Find its relative density.', answer: '5', explanation: 'RD = 50 / (50 − 40) = 5.'},
    ],
  },

  // ===================== SS2 FIRST TERM =====================
  {
    id: 'ss2-phy-1',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'physics',
    order: 1,
    title: 'Projectiles & Uniform Circular Motion',
    summary: 'Time of flight, maximum height, horizontal range of projectiles, and centripetal force.',
    readMinutes: 12,
    definitions: [
      {term: 'Projectile', meaning: 'Any object thrown into the air moving solely under the influence of gravity along a parabolic path.'},
    ],
    formulas: [
      {label: 'Time of Flight', expression: 'T = (2u sin θ) / g'},
      {label: 'Maximum Height', expression: 'H = (u² sin²θ) / (2g)'},
      {label: 'Horizontal Range', expression: 'R = (u² sin 2θ) / g'},
      {label: 'Centripetal Force', expression: 'F = mv² / r'},
    ],
    notes: [
      'Horizontal velocity u·cos θ stays constant throughout flight (neglecting air resistance).',
      'Maximum horizontal range occurs at projection angle θ = 45°.',
    ],
    workedExamples: [
      {
        problem: 'A ball is kicked at 20 m/s at 30° to the horizontal (g = 10 m/s²). Find time of flight and max height.',
        steps: ['sin 30° = 0.5.', 'T = 2(20)(0.5)/10 = 2 s.', 'H = (400 × 0.25)/20 = 5 m.'],
        answer: 'T = 2 s, H = 5 m',
      },
    ],
    diagram: {
      title: 'Parabolic Projectile Path',
      ascii: `         ● (H max, v_y = 0)
       /   \\
      /     \\
    u/θ      \\
  ──●─────────●──> Range (R)`,
      description: 'At the peak, vertical velocity is zero while horizontal velocity u·cos θ remains unchanged.',
    },
    practiceQuestions: [
      {question: 'At what launch angle is horizontal range maximum?', answer: '45°', explanation: 'sin 2θ peaks at 1 when 2θ = 90°.'},
    ],
  },
  {
    id: 'ss2-phy-2',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'physics',
    order: 2,
    title: 'Equilibrium of Forces & Moments',
    summary: 'Principle of moments, center of gravity, stable/unstable/neutral equilibrium, and couples.',
    readMinutes: 10,
    definitions: [
      {term: 'Moment (Torque)', meaning: 'Turning effect of a force about a pivot: force multiplied by perpendicular distance.'},
      {term: 'Principle of Moments', meaning: 'At equilibrium, sum of clockwise moments equals sum of anticlockwise moments about any pivot.'},
    ],
    formulas: [
      {label: 'Moment', expression: 'M = F × d⊥   (unit: N·m)'},
      {label: 'Equilibrium Condition', expression: 'ΣF = 0   and   ΣM_cw = ΣM_acw'},
    ],
    notes: [
      'A uniform meter rule has its weight acting at its exact midpoint (the 50 cm mark).',
      'Lowering the center of gravity and widening the base increases stability (like wide-bottomed buses).',
    ],
    workedExamples: [
      {
        problem: 'A 10 N weight sits 0.3 m left of a pivot. What force at 0.5 m right balances it?',
        steps: ['0.5 × F = 10 × 0.3 = 3 ⇒ F = 6 N.'],
        answer: '6 N',
      },
    ],
    diagram: {
      title: 'Balanced Lever',
      ascii: `   10 N        pivot       F
    ↓            ▲         ↓
  [══════════════╪══════════]
      0.3 m            0.5 m`,
      description: 'Anticlockwise turning effect equals clockwise turning effect when balanced.',
    },
    practiceQuestions: [
      {question: 'What is the SI unit of moment of a force?', answer: 'Newton-meter (N·m)', explanation: 'Product of force (N) and perpendicular distance (m).'},
    ],
  },
  {
    id: 'ss2-phy-3',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'physics',
    order: 3,
    title: 'Simple Harmonic Motion (SHM)',
    summary: 'Restoring acceleration, simple pendulum, loaded spring, amplitude, period, and frequency.',
    readMinutes: 11,
    definitions: [
      {term: 'SHM', meaning: 'Periodic motion where acceleration is directed toward a fixed equilibrium point and proportional to displacement from it.'},
    ],
    formulas: [
      {label: 'Defining Equation', expression: 'a = −ω²x'},
      {label: 'Simple Pendulum Period', expression: 'T = 2π √(l / g)'},
      {label: 'Mass–Spring Period', expression: 'T = 2π √(m / k)'},
      {label: 'Frequency', expression: 'f = 1 / T   and   ω = 2πf'},
    ],
    notes: [
      'The period of a simple pendulum depends ONLY on its length (l) and gravity (g) — NOT on the mass of the bob!',
    ],
    workedExamples: [
      {
        problem: 'Find the period of a pendulum of length 1.0 m (g = 10 m/s², π = 3.14).',
        steps: ['T = 2(3.14)√(1/10) = 6.28 × 0.316 ≈ 1.99 s ≈ 2.0 s.'],
        answer: '≈ 2.0 s',
      },
    ],
    diagram: {
      title: 'Simple Pendulum Oscillation',
      ascii: `        ┬
       /|\\
     l/ | \\
     ●  ●  ●
   -A   0  +A`,
      description: 'One complete oscillation moves from +A to −A and back to +A.',
    },
    practiceQuestions: [
      {question: 'What happens to a pendulum period if its length is quadrupled?', answer: 'It doubles (×2)', explanation: 'T ∝ √l, so √4 = 2.'},
    ],
  },
  // ===================== SS2 SECOND TERM =====================
  {
    id: 'ss2-phy-4',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'physics',
    order: 4,
    title: 'Heat Capacity, Latent Heat & Gas Laws',
    summary: 'Specific heat capacity, latent heat of fusion/vaporization, method of mixtures, Boyle’s, Charles’, and Pressure laws.',
    readMinutes: 12,
    definitions: [
      {term: 'Specific Heat Capacity (c)', meaning: 'Heat required to raise 1 kg of a substance by 1 K (or 1°C).'},
      {term: 'Specific Latent Heat (L)', meaning: 'Heat absorbed or released during a change of state of 1 kg at constant temperature.'},
    ],
    formulas: [
      {label: 'Sensible Heat', expression: 'Q = mcΔθ'},
      {label: 'Latent Heat', expression: 'Q = mL'},
      {label: 'General Gas Law', expression: 'P₁V₁ / T₁ = P₂V₂ / T₂   (T in Kelvin!)'},
    ],
    notes: [
      'Always convert temperature to KELVIN (T = °C + 273) when using Charles’, Pressure, or General Gas Law.',
      'Steam burns more severely than boiling water at 100°C because steam releases huge latent heat of vaporization on condensing.',
    ],
    workedExamples: [
      {
        problem: 'How much heat warms 2 kg of water from 25°C to 75°C? (c = 4200 J/kg·K)',
        steps: ['Δθ = 50 K.', 'Q = 2 × 4200 × 50 = 420,000 J = 420 kJ.'],
        answer: '420 kJ',
      },
    ],
    diagram: {
      title: 'Heating Curve of Water',
      ascii: ` T ^           / steam
100|      ┌───/  (boiling: Q=mL_v)
   |     /
  0| ┌──/        (melting: Q=mL_f)
   +─┴────────────> Heat Added`,
      description: 'Temperature stays flat during phase changes because energy breaks intermolecular bonds instead of speeding molecules up.',
    },
    practiceQuestions: [
      {question: 'Convert 27°C to Kelvin.', answer: '300 K', explanation: '27 + 273 = 300 K.'},
    ],
  },
  {
    id: 'ss2-phy-5',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'physics',
    order: 5,
    title: 'Waves & Properties of Waves',
    summary: 'Transverse vs longitudinal waves, wave equation, reflection, refraction, diffraction, interference, and polarization.',
    readMinutes: 11,
    definitions: [
      {term: 'Wavelength (λ)', meaning: 'Distance between two successive crests or troughs in phase.'},
      {term: 'Polarization', meaning: 'Restricting vibrations to a single plane (proves light is a transverse wave).'},
    ],
    formulas: [
      {label: 'Wave Speed', expression: 'v = f · λ'},
      {label: 'Wave Equation', expression: 'y = A sin(2πft ± 2πx/λ)'},
    ],
    notes: [
      'When a wave passes from one medium to another (refraction), speed and wavelength change, while FREQUENCY stays constant.',
      'Only transverse waves (like light) can be polarized; longitudinal waves (like sound) cannot.',
    ],
    workedExamples: [
      {
        problem: 'A radio wave travels at 3 × 10⁸ m/s with frequency 100 MHz. Find its wavelength.',
        steps: ['f = 100 × 10⁶ = 1 × 10⁸ Hz.', 'λ = v/f = (3 × 10⁸) / (1 × 10⁸) = 3 m.'],
        answer: '3 m',
      },
    ],
    diagram: {
      title: 'Transverse Wave Profile',
      ascii: `      crest          crest
        .-.            .-.
  ─────/───\\──────────/───\\────  equilibrium
            \\   λ    /
             '-'    '-'
            trough`,
      description: 'Amplitude is peak height from equilibrium; wavelength λ spans one complete wave cycle.',
    },
    practiceQuestions: [
      {question: 'Which wave property proves light is transverse?', answer: 'Polarization', explanation: 'Longitudinal waves cannot be polarized.'},
    ],
  },
  {
    id: 'ss2-phy-6',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'physics',
    order: 6,
    title: 'Sound Waves & Resonance',
    summary: 'Speed of sound, echoes, pitch/loudness/quality, beats, and standing waves in pipes and strings.',
    readMinutes: 10,
    definitions: [
      {term: 'Echo', meaning: 'Reflected sound heard distinctly after the original sound.'},
      {term: 'Resonance', meaning: 'Large-amplitude vibration occurring when driving frequency matches natural frequency.'},
    ],
    formulas: [
      {label: 'Echo Speed', expression: 'v = 2d / t'},
      {label: 'Closed Pipe Fundamental', expression: 'f₀ = v / (4L)'},
      {label: 'Open Pipe / String Fundamental', expression: 'f₀ = v / (2L)'},
    ],
    notes: [
      'Sound cannot travel through a vacuum; it requires a material medium (travels fastest in solids, then liquids, slowest in gases).',
      'Pitch depends on frequency; loudness depends on amplitude; quality (timbre) depends on overtones.',
    ],
    workedExamples: [
      {
        problem: 'A clap echoes from a cliff after 2 s. If speed of sound is 330 m/s, find distance to the cliff.',
        steps: ['d = (v × t) / 2 = (330 × 2) / 2 = 330 m.'],
        answer: '330 m',
      },
    ],
    diagram: {
      title: 'Closed vs Open Pipe Fundamental',
      ascii: `Closed pipe (L = λ/4):  | N ──< A
Open pipe   (L = λ/2):  A >── N ──< A`,
      description: 'N = node (zero vibration at closed end); A = antinode (maximum vibration at open end).',
    },
    practiceQuestions: [
      {question: 'What quantity determines the pitch of a musical note?', answer: 'Frequency', explanation: 'Higher frequency produces a higher pitch.'},
    ],
  },
  // ===================== SS2 THIRD TERM =====================
  {
    id: 'ss2-phy-7',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'physics',
    order: 7,
    title: 'Light: Reflection & Curved Mirrors',
    summary: 'Laws of reflection, plane mirrors, concave and convex mirror ray rules, mirror formula, and magnification.',
    readMinutes: 11,
    definitions: [
      {term: 'Real Image', meaning: 'Formed by actual intersection of rays; can be cast on a screen (always inverted).'},
      {term: 'Virtual Image', meaning: 'Formed where rays only appear to meet; cannot be cast on a screen (always erect).'},
    ],
    formulas: [
      {label: 'Mirror Formula', expression: '1/f = 1/u + 1/v'},
      {label: 'Magnification', expression: 'm = v/u = Image height / Object height'},
      {label: 'Plane Mirror Images', expression: 'n = (360° / θ) − 1'},
    ],
    notes: [
      'Real-is-positive sign convention: focal length f is positive for concave mirrors and negative for convex mirrors.',
      'Convex mirrors give wide upright virtual views — ideal as vehicle side mirrors.',
    ],
    workedExamples: [
      {
        problem: 'An object sits 30 cm from a concave mirror of focal length 10 cm. Find image distance v.',
        steps: ['1/v = 1/f − 1/u = 1/10 − 1/30 = 2/30 = 1/15.', 'v = +15 cm (real, inverted, diminished).'],
        answer: 'v = 15 cm',
      },
    ],
    diagram: {
      title: 'Concave Mirror Principal Rays',
      ascii: `  Object ──►─────┐
                 │  (reflects through F)
  ──────F───C────┤)
                 │`,
      description: 'Rays parallel to the principal axis reflect through the principal focus F.',
    },
    practiceQuestions: [
      {question: 'How many images are formed by two plane mirrors inclined at 60°?', answer: '5 images', explanation: '(360/60) − 1 = 5.'},
    ],
  },
  {
    id: 'ss2-phy-8',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'physics',
    order: 8,
    title: 'Refraction, Total Internal Reflection & Lenses',
    summary: 'Snell’s law, refractive index, critical angle, optical fibers, thin lenses, and defects of vision.',
    readMinutes: 12,
    definitions: [
      {term: 'Total Internal Reflection', meaning: 'Occurs when light travels from denser to rarer medium at an angle of incidence exceeding the critical angle.'},
    ],
    formulas: [
      {label: 'Snell’s Law', expression: 'n = sin i / sin r = Real depth / Apparent depth'},
      {label: 'Critical Angle', expression: 'sin c = 1 / n'},
      {label: 'Lens Formula', expression: '1/f = 1/u + 1/v'},
    ],
    notes: [
      'Short-sightedness (myopia) is corrected with a CONCAVE (diverging) lens. Long-sightedness (hypermetropia) is corrected with a CONVEX (converging) lens.',
      'Mirages on hot Nigerian highways are caused by total internal reflection in heated air layers.',
    ],
    workedExamples: [
      {
        problem: 'A swimming pool of refractive index 4/3 appears 3 m deep. Find its real depth.',
        steps: ['Real depth = n × Apparent depth = (4/3) × 3 = 4 m.'],
        answer: '4 m',
      },
    ],
    diagram: {
      title: 'Total Internal Reflection (i > c)',
      ascii: `   air (n₁)     ───────── boundary
   glass (n₂)     \\   /
                i  \\ /  reflected completely`,
      description: 'No light refracts into air once the angle of incidence exceeds critical angle c.',
    },
    practiceQuestions: [
      {question: 'Which lens corrects myopia (short-sightedness)?', answer: 'Concave (diverging) lens', explanation: 'Spreads incoming rays so image lands on the retina.'},
    ],
  },
  {
    id: 'ss2-phy-9',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'physics',
    order: 9,
    title: 'Simple Machines & Efficiency',
    summary: 'Mechanical advantage, velocity ratio, efficiency, levers, pulleys, inclined plane, and screw jack.',
    readMinutes: 10,
    definitions: [
      {term: 'Mechanical Advantage (MA)', meaning: 'Ratio of load lifted to effort applied (Load / Effort).'},
      {term: 'Velocity Ratio (VR)', meaning: 'Ratio of distance moved by effort to distance moved by load.'},
    ],
    formulas: [
      {label: 'Efficiency', expression: 'η = (MA / VR) × 100%'},
      {label: 'Inclined Plane VR', expression: 'VR = 1 / sin θ = l / h'},
    ],
    notes: [
      'Due to friction and weight of moving parts, no practical machine reaches 100% efficiency (always MA < VR).',
      'For a block-and-tackle pulley system, VR equals the number of pulleys (or number of rope strands supporting the lower block).',
    ],
    workedExamples: [
      {
        problem: 'A pulley system of VR = 4 lifts 400 N using 125 N effort. Find its efficiency.',
        steps: ['MA = 400 / 125 = 3.2.', 'η = (3.2 / 4) × 100% = 80%.'],
        answer: '80%',
      },
    ],
    diagram: {
      title: 'Inclined Plane Geometry',
      ascii: `           /|
      l   / | h
         /θ |
        /___|`,
      description: 'A gentler slope (smaller θ) yields a larger VR = l/h, requiring less effort to raise a load.',
    },
    practiceQuestions: [
      {question: 'If MA = 3 and VR = 5, find machine efficiency.', answer: '60%', explanation: '(3/5) × 100% = 60%.'},
    ],
  },

  // ===================== SS3 FIRST TERM =====================
  {
    id: 'ss3-phy-1',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'physics',
    order: 1,
    title: 'Electromagnetic Waves & Electric Fields',
    summary: 'EM spectrum order, electric field intensity, electric potential, and capacitance (series/parallel).',
    readMinutes: 11,
    definitions: [
      {term: 'Capacitance (C)', meaning: 'Ratio of charge stored on a capacitor plate to the potential difference across it (unit: Farad, F).'},
    ],
    formulas: [
      {label: 'Capacitor Charge', expression: 'Q = C · V'},
      {label: 'Energy in Capacitor', expression: 'W = ½CV² = ½QV'},
      {label: 'Parallel Capacitors', expression: 'C_total = C₁ + C₂'},
      {label: 'Series Capacitors', expression: '1/C_total = 1/C₁ + 1/C₂'},
    ],
    notes: [
      'Notice capacitors combine OPPOSITE to resistors: parallel capacitors ADD directly!',
      'EM spectrum from longest wavelength to shortest: Radio → Microwave → Infrared → Visible → UV → X-rays → Gamma rays.',
    ],
    workedExamples: [
      {
        problem: 'Find the energy stored in a 10 μF capacitor charged to 100 V.',
        steps: ['W = ½ × (10 × 10⁻⁶) × 100² = ½ × 10⁻⁵ × 10⁴ = 0.05 J.'],
        answer: '0.05 J',
      },
    ],
    diagram: {
      title: 'EM Spectrum Wavelength Trend',
      ascii: `Radio | Micro | IR | Visible | UV | X-ray | Gamma
<──── Longer λ, Lower f       Shorter λ, Higher f ────>`,
      description: 'All EM waves travel in vacuum at c = 3 × 10⁸ m/s.',
    },
    practiceQuestions: [
      {question: 'Two 4 μF capacitors are connected in series. Find equivalent capacitance.', answer: '2 μF', explanation: '1/C = 1/4 + 1/4 = 1/2 ⇒ C = 2 μF.'},
    ],
  },
  {
    id: 'ss3-phy-2',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'physics',
    order: 2,
    title: 'Magnetic Fields & Electromagnetism',
    summary: 'Right-hand grip rule, Fleming’s left-hand rule, force on a current-carrying wire, electric motors, and galvanometers.',
    readMinutes: 11,
    definitions: [
      {term: 'Magnetic Flux Density (B)', meaning: 'Force per unit current per unit length on a conductor perpendicular to a magnetic field (unit: Tesla, T).'},
    ],
    formulas: [
      {label: 'Force on Conductor', expression: 'F = B · I · L · sin θ'},
      {label: 'Force on Moving Charge', expression: 'F = q · v · B · sin θ'},
    ],
    notes: [
      'Fleming’s Left-Hand Rule applies to ELECTRIC MOTORS (current + field → motion).',
      'To convert a galvanometer into an ammeter, connect a low-resistance SHUNT in parallel. To make a voltmeter, connect a high-resistance MULTIPLIER in series.',
    ],
    workedExamples: [
      {
        problem: 'A 0.5 m wire carrying 4 A sits perpendicular to a 0.2 T field. Find the force on the wire.',
        steps: ['F = BIL = 0.2 × 4 × 0.5 = 0.4 N.'],
        answer: '0.4 N',
      },
    ],
    diagram: {
      title: 'Ammeter vs Voltmeter Conversion',
      ascii: `Ammeter:   ──┬─(G)─┬──   (low-R shunt in parallel)
             └─[S]─┘
Voltmeter: ──(G)─[M]──   (high-R multiplier in series)`,
      description: 'Shunt diverts excess current around the galvanometer; multiplier limits current across high voltage.',
    },
    practiceQuestions: [
      {question: 'Which rule gives the direction of force in an electric motor?', answer: 'Fleming’s Left-Hand Rule', explanation: 'Thumb = Motion, First finger = Field, Second finger = Current.'},
    ],
  },
  {
    id: 'ss3-phy-3',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'physics',
    order: 3,
    title: 'Electromagnetic Induction & Transformers',
    summary: 'Faraday’s law, Lenz’s law, AC/DC generators, eddy currents, and step-up / step-down transformers.',
    readMinutes: 12,
    definitions: [
      {term: 'Faraday’s Law', meaning: 'Induced e.m.f. is directly proportional to the rate of change of magnetic flux linkage.'},
      {term: 'Lenz’s Law', meaning: 'Induced current always opposes the change producing it (conservation of energy).'},
    ],
    formulas: [
      {label: 'Transformer Ratio', expression: 'V_s / V_p = N_s / N_p = I_p / I_s (ideal)'},
      {label: 'Transformer Efficiency', expression: 'η = (P_out / P_in) × 100%'},
    ],
    notes: [
      'Transformers ONLY work with Alternating Current (AC) because they require a changing magnetic flux.',
      'Electricity from power stations is stepped UP to very high voltage for long-distance transmission to minimize I²R heat losses.',
    ],
    workedExamples: [
      {
        problem: 'A transformer has 500 primary turns and 100 secondary turns across 240 V AC. Find secondary voltage.',
        steps: ['V_s = V_p × (N_s / N_p) = 240 × (100 / 500) = 48 V.'],
        answer: '48 V (step-down)',
      },
    ],
    diagram: {
      title: 'Step-Down Transformer Core',
      ascii: `Primary (N_p)     Laminated Soft Iron Core     Secondary (N_s)
  ~~  ┌────────────────────────────────────┐  ~
  ~~  │  ┌──────────────────────────────┐  │  ~
  ~~  │  └──────────────────────────────┘  │  ~
      └────────────────────────────────────┘`,
      description: 'The laminated soft iron core minimizes eddy current heat losses while linking magnetic flux between coils.',
    },
    practiceQuestions: [
      {question: 'Why are transformer cores laminated?', answer: 'To reduce eddy current energy losses.', explanation: 'Thin insulated sheets break large eddy current loops.'},
    ],
  },
  // ===================== SS3 SECOND TERM =====================
  {
    id: 'ss3-phy-4',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'physics',
    order: 4,
    title: 'Alternating Current (AC) Circuits',
    summary: 'RMS vs peak values, reactance of inductors and capacitors, impedance, resonance, and power factor.',
    readMinutes: 12,
    definitions: [
      {term: 'RMS Value', meaning: 'Root-mean-square AC value equivalent to DC delivering the same heating power.'},
      {term: 'Impedance (Z)', meaning: 'Total opposition offered by a circuit containing R, L, and C to AC flow.'},
    ],
    formulas: [
      {label: 'RMS Relation', expression: 'I_rms = I₀ / √2,   V_rms = V₀ / √2'},
      {label: 'Reactances', expression: 'X_L = 2πfL,   X_C = 1 / (2πfC)'},
      {label: 'RLC Impedance', expression: 'Z = √[R² + (X_L − X_C)²]'},
      {label: 'Resonant Frequency', expression: 'f₀ = 1 / [2π√(LC)]'},
    ],
    notes: [
      'At resonance, X_L = X_C, impedance Z drops to its minimum (Z = R), and current peaks.',
      'True power consumed in an AC circuit: P = I_rms · V_rms · cos θ.',
    ],
    workedExamples: [
      {
        problem: 'An RLC circuit has R = 3 Ω, X_L = 8 Ω, and X_C = 4 Ω. Find its impedance Z.',
        steps: ['Z = √[3² + (8 − 4)²] = √(9 + 16) = √25 = 5 Ω.'],
        answer: '5 Ω',
      },
    ],
    diagram: {
      title: 'RLC Impedance Phasor Triangle',
      ascii: `        /|
   Z   / | (X_L − X_C)
      /θ |
     /___|
       R`,
      description: 'Impedance is the hypotenuse combining resistance R and net reactance (X_L − X_C).',
    },
    practiceQuestions: [
      {question: 'Find I_rms when peak AC current I₀ = 10 A.', answer: '7.07 A', explanation: '10 / √2 ≈ 7.07 A.'},
    ],
  },
  {
    id: 'ss3-phy-5',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'physics',
    order: 5,
    title: 'Atomic Physics, Photoelectric Effect & X-Rays',
    summary: 'Bohr energy levels, Einstein’s photoelectric equation, threshold frequency, work function, and X-ray production.',
    readMinutes: 12,
    definitions: [
      {term: 'Photoelectric Effect', meaning: 'Emission of electrons from a metal surface when illuminated by light above its threshold frequency.'},
      {term: 'Work Function (W₀)', meaning: 'Minimum photon energy needed to eject an electron from a metal surface.'},
    ],
    formulas: [
      {label: 'Photon Energy', expression: 'E = hf = hc / λ'},
      {label: 'Einstein Photoelectric Eq.', expression: 'hf = W₀ + ½mv²_max'},
      {label: 'Work Function', expression: 'W₀ = hf₀'},
    ],
    notes: [
      'Increasing light intensity increases the NUMBER of emitted photoelectrons (current), NOT their maximum kinetic energy.',
      'Increasing frequency raises the maximum kinetic energy of emitted electrons.',
    ],
    workedExamples: [
      {
        problem: 'Find photon energy of frequency 5 × 10¹⁴ Hz (h = 6.6 × 10⁻³⁴ J·s).',
        steps: ['E = hf = (6.6 × 10⁻³⁴)(5 × 10¹⁴) = 3.3 × 10⁻¹⁹ J.'],
        answer: '3.3 × 10⁻¹⁹ J',
      },
    ],
    diagram: {
      title: 'Electron Emission at Metal Surface',
      ascii: `  photon (hf) ↘     ↗ e⁻ (KE_max)
  ═════════════[ Metal ]═══════════
     (work function W₀ = hf₀)`,
      description: 'An electron escapes only when incoming photon energy hf equals or exceeds work function W₀.',
    },
    practiceQuestions: [
      {question: 'What happens to electron KE_max if light intensity doubles (constant frequency)?', answer: 'It remains unchanged.', explanation: 'Only frequency controls KE_max.'},
    ],
  },
  {
    id: 'ss3-phy-6',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'physics',
    order: 6,
    title: 'Radioactivity & Nuclear Energy',
    summary: 'Alpha, beta, gamma radiation, half-life calculations, nuclear fission vs fusion, and Einstein’s mass-energy relation.',
    readMinutes: 11,
    definitions: [
      {term: 'Half-Life (T½)', meaning: 'Time taken for half the radioactive nuclei in a sample to decay.'},
      {term: 'Nuclear Fission', meaning: 'Splitting a heavy nucleus (e.g. U-235) into lighter nuclei with huge energy release.'},
    ],
    formulas: [
      {label: 'Decay Formula', expression: 'N = N₀ · (½)^(t / T½)'},
      {label: 'Decay Constant', expression: 'λ = 0.693 / T½'},
      {label: 'Mass–Energy', expression: 'E = Δm · c²'},
    ],
    notes: [
      'Alpha (α = ⁴₂He): heaviest, highest ionizing, stopped by paper. Beta (β = ⁰₋₁e): medium, stopped by thin aluminum. Gamma (γ): pure wave, highest penetration, reduced by thick lead.',
    ],
    workedExamples: [
      {
        problem: 'A 80 g sample has a half-life of 5 days. How much remains after 15 days?',
        steps: ['Number of half-lives n = 15 / 5 = 3.', 'Remaining = 80 → 40 → 20 → 10 g.'],
        answer: '10 g',
      },
    ],
    diagram: {
      title: 'Penetration Power Comparison',
      ascii: `α ──► | Paper |
β ──► | Paper | Aluminum |
γ ──► | Paper | Aluminum | Thick Lead |`,
      description: 'Ionizing power is opposite to penetrating power: alpha ionizes strongest but penetrates least.',
    },
    practiceQuestions: [
      {question: 'Which nuclear radiation has NO mass and NO charge?', answer: 'Gamma (γ) rays', explanation: 'Gamma is high-frequency electromagnetic radiation.'},
    ],
  },
  // ===================== SS3 THIRD TERM =====================
  {
    id: 'ss3-phy-7',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'physics',
    order: 7,
    title: 'Electrolysis & Cells (Physics View)',
    summary: 'Primary vs secondary cells, e.m.f., internal resistance, terminal p.d., and Faraday’s laws of electrolysis.',
    readMinutes: 10,
    definitions: [
      {term: 'Electromotive Force (E)', meaning: 'Total energy supplied per coulomb of charge by a cell on open circuit.'},
      {term: 'Internal Resistance (r)', meaning: 'Opposition to current flow inside the cell itself.'},
    ],
    formulas: [
      {label: 'Closed Circuit Formula', expression: 'E = V + Ir = I(R + r)'},
      {label: 'Faraday First Law', expression: 'm = Z · I · t'},
    ],
    notes: [
      'Lead-acid car batteries are secondary (rechargeable) cells; dry Leclanché torch batteries are primary cells.',
    ],
    workedExamples: [
      {
        problem: 'A cell of e.m.f. 1.5 V and internal resistance 0.5 Ω drives a 2.5 Ω resistor. Find current I.',
        steps: ['I = E / (R + r) = 1.5 / (2.5 + 0.5) = 1.5 / 3 = 0.5 A.'],
        answer: '0.5 A',
      },
    ],
    diagram: {
      title: 'Cell with Internal Resistance',
      ascii: `   ┌──( ||──[ r ] )──┐   dashed = inside cell
   └──────[ R ]──────┘   external load`,
      description: 'Lost volts equals Ir; terminal p.d. V = E − Ir is always less than e.m.f. when current flows.',
    },
    practiceQuestions: [
      {question: 'Find lost volts when I = 2 A flows through r = 0.5 Ω.', answer: '1 V', explanation: 'Ir = 2 × 0.5 = 1 V.'},
    ],
  },
  {
    id: 'ss3-phy-8',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'physics',
    order: 8,
    title: 'Basic Electronics & Semiconductors',
    summary: 'Conductors vs insulators vs semiconductors, n-type and p-type doping, p-n junction diode, and rectification.',
    readMinutes: 10,
    definitions: [
      {term: 'Doping', meaning: 'Adding tiny controlled impurities to pure silicon or germanium to increase conductivity.'},
      {term: 'Rectification', meaning: 'Converting alternating current (AC) into direct current (DC) using diodes.'},
    ],
    formulas: [
      {label: 'Diode Action', expression: 'Forward bias (P→+, N→−) conducts; Reverse bias blocks.'},
    ],
    notes: [
      'n-type uses pentavalent donors (Phosphorus, Arsenic) giving extra electrons. p-type uses trivalent acceptors (Boron, Aluminium) giving holes.',
      'A single diode gives half-wave rectification; a 4-diode bridge gives full-wave rectification.',
    ],
    workedExamples: [
      {
        problem: 'Explain why doping silicon with Boron produces a p-type semiconductor.',
        steps: ['Boron has 3 valence electrons, one fewer than silicon’s 4.', 'This creates a mobile positive “hole” acting as the majority charge carrier.'],
        answer: 'Holes become the majority carriers (p-type).',
      },
    ],
    diagram: {
      title: 'Diode Symbol & Bias',
      ascii: `Anode (P) ──►|── Cathode (N)
  Forward (+ to P): CURRENT FLOWS
  Reverse (+ to N): BLOCKED`,
      description: 'The triangle points in the allowed direction of conventional current flow.',
    },
    practiceQuestions: [
      {question: 'Name the majority charge carriers in an n-type semiconductor.', answer: 'Free electrons', explanation: 'Donor atoms donate extra negatively charged electrons.'},
    ],
  },
  {
    id: 'ss3-phy-9',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'physics',
    order: 9,
    title: 'Gravitational Field & Satellite Motion',
    summary: 'Newton’s law of universal gravitation, gravitational field strength, escape velocity, and geostationary satellites.',
    readMinutes: 10,
    definitions: [
      {term: 'Escape Velocity', meaning: 'Minimum launch speed needed to break free completely from a planet’s gravity without further thrust.'},
    ],
    formulas: [
      {label: 'Universal Gravitation', expression: 'F = G · (M m) / r²'},
      {label: 'Field Strength', expression: 'g = GM / r²'},
      {label: 'Escape Velocity', expression: 'v_e = √(2gR)'},
    ],
    notes: [
      'A geostationary communication satellite (like NigComSat-1R) orbits above the Equator with period 24 hours, appearing fixed over Nigeria.',
    ],
    workedExamples: [
      {
        problem: 'Estimate Earth’s escape velocity (g = 10 m/s², R = 6.4 × 10⁶ m).',
        steps: ['v_e = √(2 × 10 × 6.4 × 10⁶) = √(1.28 × 10⁸) ≈ 11,300 m/s = 11.3 km/s.'],
        answer: '≈ 11.3 km/s',
      },
    ],
    diagram: {
      title: 'Geostationary Orbit Over Equator',
      ascii: `          🛰️ (T = 24 h)
        .───.
       /  ●  \\  Earth rotates every 24 h
       '.___.'`,
      description: 'Because orbital period matches Earth’s rotation, satellite dishes stay pointed at one spot in the sky.',
    },
    practiceQuestions: [
      {question: 'What is the orbital period of a geostationary satellite?', answer: '24 hours', explanation: 'It matches one full rotation of Earth.'},
    ],
  },
];
