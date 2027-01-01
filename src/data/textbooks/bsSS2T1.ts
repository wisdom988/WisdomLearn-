import type {LessonTopic} from '../../types';

export const BS_SS2_T1_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-basic-science-t1-s1',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'basic-science',
    order: 2,
    title: 'Projectiles, Momentum & Equilibrium',
    summary: 'Analysing parabolic projectile trajectories, linear momentum, impulse, elastic/inelastic collisions, and static equilibrium via moments.',
    readMinutes: 15,
    notes: ['In ideal projectiles, **horizontal velocity (u_x) stays CONSTANT** while **vertical velocity** accelerates downward at `g`!'],
    introduction:
      'Whether a football striker bends a long free kick, two billiard balls collide, or a seesaw balances perfectly, **vectors, momentum, and turning moments** govern motion and structural stability.',
    definitions: [
      {term: 'Projectile', meaning: 'Any object launched into flight moving solely under gravity (neglecting air drag), following a **parabolic path**.'},
      {term: 'Momentum (p)', meaning: 'Product of mass and velocity (**p = mv**, vector, unit **kg·m/s**).'},
      {term: 'Impulse (J)', meaning: 'Change in momentum equal to force × time (**J = FΔt = m(v − u)**).'},
      {term: 'Law of Conservation of Momentum', meaning: 'Total momentum of an isolated system remains **constant** before and after collision.'},
      {term: 'Moment of a Force (Torque)', meaning: 'Turning effect about a pivot (**M = F × d⊥**, unit **N·m**).'},
      {term: 'Principle of Moments', meaning: 'In rotational equilibrium, **sum of clockwise moments = sum of anticlockwise moments**.'},
    ],
    formulas: [
      {label: 'Projectile Maximum Height & Range', expression: 'H = u²sin²θ / (2g)   |   R = u²sin(2θ) / g   |   T = 2u sinθ / g', notes: 'Maximum horizontal range occurs at launch angle **θ = 45°**!'},
      {label: 'Momentum Conservation', expression: 'm₁u₁ + m₂u₂  =  m₁v₁ + m₂v₂', notes: 'Use signed directions (+ right, − left) strictly!'},
    ],
    sections: [
      {
        heading: 'Crumple Zones, Airbags & Impulse',
        paragraphs: ['From `F = Δp / Δt`, **stretching collision time (Δt)** drastically slashes peak force **F**—that is why car bumpers crumple, helmets pad skulls, and wicketkeepers draw hands backward when catching!'],
      },
      {
        heading: 'Two Conditions for Complete Static Equilibrium',
        paragraphs: ['1) **Net force = 0** (no linear acceleration). 2) **Net moment about any pivot = 0** (no rotation).'],
      },
    ],
    typesList: [
      {name: 'Elastic Collision', description: 'Both momentum AND kinetic energy conserved.', example: 'Hard steel/billiard spheres.'},
      {name: 'Inelastic Collision', description: 'Momentum conserved, but KE converts to heat/sound; objects stick.', example: 'Truck coupling/car crash.'},
      {name: 'Stable Equilibrium', description: 'Low centre of gravity; returns upright when tilted.', example: 'Wide-base racing car.'},
      {name: 'Unstable Equilibrium', description: 'High CG; topples easily on slight nudge.', example: 'Cone balanced on tip.'},
    ],
    characteristics: [
      'Vertical velocity at the peak of projectile flight is **zero**, yet acceleration is still **g downward**.',
      'Complementary angles (e.g., 30° and 60°) achieve the exact same horizontal range.',
      'Longer lever arm multiplies turning moment from modest force.',
    ],
    advantages: [
      'Impulse safety design slashes fatal crash forces tremendously.',
    ],
    disadvantages: [
      'Real air resistance shortens projectile range slightly below ideal theory.',
    ],
    table: {
      title: 'Elastic vs Inelastic Collisions',
      headers: ['Quantity', 'Elastic', 'Inelastic'],
      rows: [
        ['Total Momentum', 'Conserved', 'Conserved'],
        ['Total Kinetic Energy', 'Conserved', 'NOT conserved (lost as heat/sound)'],
        ['Bodies After Impact', 'Separate cleanly', 'Often stick together'],
      ],
    },
    diagram: {
      title: 'Parabolic Projectile Flight',
      ascii: '             Peak (vy = 0, a = g ↓)\n                . - - - .\n            . \'     |H    \' .\n          /         |         \\\n   u --->           |           ---> R (Range)',
      description: 'Horizontal component u cosθ stays unchanged while gravity curves the vertical flight symmetrically.',
    },
    workedExamples: [
      {
        problem: 'A 2 kg trolley moving right at 6 m/s collides and sticks to a stationary 4 kg trolley. Calculate their common final velocity.',
        steps: [
          'Total momentum before = (2 × 6) + (4 × 0) = **12 kg·m/s**.',
          'Combined mass after = 2 + 4 = **6 kg**.',
          'By conservation: 6v = 12 → **v = 2 m/s right**.',
        ],
        answer: 'Common final velocity = 2 m/s to the right.',
      },
    ],
    keyPoints: [
      'Projectiles combine constant u_x with downward gravity g; max range at 45°.',
      'Momentum is ALWAYS conserved in isolated collisions; increasing Δt reduces crash force.',
      'Equilibrium requires zero net force AND balanced clockwise/anticlockwise moments.',
    ],
    topicSummary: 'Projectile trajectories, momentum conservation, impulse safety, and static moments explain athletic flight, collisions, and bridge balance.',
    practiceQuestions: [
      {question: 'Find the maximum horizontal range of a ball kicked at 20 m/s at 45° (g = 10 m/s²).', answer: 'R = u²sin(90°)/g = 400 × 1 / 10 = 40 m.'},
      {question: 'Explain why catching a fast cricket ball by pulling hands backward hurts far less.', answer: 'Increasing stopping time Δt reduces impact force F = Δp / Δt for the same momentum change.'},
      {question: 'A uniform 4 m seesaw balances at its midpoint. A 300 N boy sits 1.5 m left; where must a 450 N girl sit right?', answer: '300 × 1.5 = 450 × d → d = 450 / 450 = 1.0 m right of pivot.'},
      {question: 'A 0.5 kg ball changes velocity from +10 m/s to −8 m/s hitting a wall. Find the magnitude of impulse.', answer: 'Δp = m(v − u) = 0.5(−8 − 10) = −9 N·s → magnitude = 9 N·s (or kg·m/s).'},
      {question: 'State the two conditions necessary for a rigid body to stay in complete equilibrium.', answer: 'Sum of net forces equals zero, and sum of clockwise moments equals sum of anticlockwise moments about any pivot.'},
      {question: 'At the highest point of a projectile’s flight, what are its vertical velocity and acceleration?', answer: 'Vertical velocity = 0 m/s; acceleration = g (~10 m/s²) downward.'},
    ],
  },
  {
    id: 'ss2-basic-science-t1-s2',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'basic-science',
    order: 3,
    title: 'Waves, Optics & Optical Instruments',
    summary: 'Mastering Snell’s law of refraction, total internal reflection, lens/mirror equation, magnification, human eye defects, and optical instruments.',
    readMinutes: 15,
    notes: ['**Convex (converging)** lenses fix **hypermetropia (long sight)**; **Concave (diverging)** lenses fix **myopia (short sight)**!'],
    introduction:
      'From crystal-clear **eyeglasses and hospital microscopes** to lightning-fast **undersea fibre-optic internet cables**, geometric optics steers light rays precisely using reflection, refraction, and curved lenses.',
    definitions: [
      {term: 'Refractive Index (n)', meaning: 'Ratio of light speed in vacuum to speed in a medium (**n = c/v = sin i / sin r**).'},
      {term: 'Total Internal Reflection (TIR)', meaning: '100% reflection occurring inside denser medium when **i > critical angle (c)**.'},
      {term: 'Focal Length (f)', meaning: 'Distance from lens optical centre to the principal focus where parallel rays meet.'},
      {term: 'Myopia (Short Sight)', meaning: 'Distant objects focus **in front** of retina; corrected with **concave (diverging)** lens.'},
      {term: 'Hypermetropia (Long Sight)', meaning: 'Near objects focus **behind** retina; corrected with **convex (converging)** lens.'},
      {term: 'Optical Fibre', meaning: 'Hair-thin glass strand trapping internet laser pulses continuously via **TIR**.'},
    ],
    formulas: [
      {label: 'Snell’s Law & Critical Angle', expression: 'n = sin i / sin r   |   sin c = 1 / n', notes: 'Glass (n ≈ 1.5) has critical angle c ≈ 42°.'},
      {label: 'Lens / Mirror Equation & Magnification', expression: '1/f = 1/u + 1/v   |   M = v / u = h_i / h_o', notes: 'Real images use +v; virtual images use −v.'},
    ],
    sections: [
      {
        heading: 'How Optical Instruments Magnify Worlds',
        paragraphs: ['**Magnifying glass**: convex lens with object inside `f` → upright virtual magnified image. **Compound microscope**: objective lens + eyepiece producing huge enlargement. **Telescope**: long-focal objective gathering faint starlight from distant planets.'],
      },
      {
        heading: 'Real vs Virtual Images',
        paragraphs: ['**Real images** form where rays genuinely converge (can project onto a screen, always inverted). **Virtual images** only appear to diverge from behind mirrors/lenses (cannot sit on a screen, upright).'],
      },
    ],
    typesList: [
      {name: 'Converging (Convex) Lens', description: 'Thick centre; focuses parallel light inward.', example: 'Camera, human eye, magnifying glass.'},
      {name: 'Diverging (Concave) Lens', description: 'Thin centre; spreads rays outward.', example: 'Myopia spectacles.'},
      {name: 'TIR Applications', description: 'Zero-loss internal reflections.', example: 'Fibre-optic cables, endoscopes, diamond sparkle.'},
    ],
    characteristics: [
      'Light slows down and bends **toward the normal** entering denser glass.',
      'Higher refractive index means **smaller critical angle**.',
      'Image inversion flips cleanly across the real–virtual transition.',
    ],
    advantages: [
      'Fibre-optics deliver huge internet bandwidth across oceans with tiny loss.',
    ],
    disadvantages: [
      'Chromatic aberration splits white light edges unless multi-element lenses are used.',
    ],
    table: {
      title: 'Common Eye Defects & Corrective Lenses',
      headers: ['Eye Defect', 'Where Image Focuses', 'Cause', 'Corrective Lens'],
      rows: [
        ['Myopia (Short sight)', 'In front of retina', 'Eyeball too long / strong lens', 'Concave (diverging)'],
        ['Hypermetropia (Long sight)', 'Behind retina', 'Eyeball too short / weak lens', 'Convex (converging)'],
      ],
    },
    diagram: {
      title: 'Total Internal Reflection in Fibre Optic Cable',
      ascii: '  Laser ===>  /\\      /\\      /\\  ===> Data Output\n             /  \\    /  \\    /  \\   (i > critical angle c!)\n  ===========----\\--/----\\--/----==========',
      description: 'Rays striking glass cladding above the critical angle reflect 100% internally down curved cables.',
    },
    workedExamples: [
      {
        problem: 'An object stands 30 cm from a convex lens of focal length 10 cm. Find (a) image distance v, (b) magnification, and (c) image nature.',
        steps: [
          '1/v = 1/f − 1/u = 1/10 − 1/30 = (3 − 1)/30 = 2/30 = 1/15 → **v = +15 cm**.',
          'M = v / u = 15 / 30 = **0.5**.',
          'Since v > 0, the image is **real, inverted, and diminished** (half size).',
        ],
        answer: '(a) v = +15 cm; (b) M = 0.5; (c) Real, inverted, diminished.',
      },
    ],
    keyPoints: [
      'Snell’s law: n = sin i / sin r; TIR occurs for denser→less dense only when i > c.',
      'Lens equation: 1/f = 1/u + 1/v; Magnification M = v/u.',
      'Myopia uses concave lenses; Hypermetropia uses convex lenses.',
    ],
    topicSummary: 'Snell’s law, total internal reflection, lens formulas, and vision correction drive cameras, microscopes, glasses, and fibre optics.',
    practiceQuestions: [
      {question: 'State the two conditions required for total internal reflection (TIR).', answer: 'Light must travel from an optically denser medium toward a less dense medium, and angle of incidence must exceed the critical angle (i > c).'},
      {question: 'Calculate the critical angle for glass having refractive index n = 1.5.', answer: 'sin c = 1/1.5 = 0.667 → c ≈ 41.8°.'},
      {question: 'An object is placed 20 cm from a converging lens of focal length 15 cm. Find image distance v.', answer: '1/v = 1/15 − 1/20 = (4−3)/60 = 1/60 → v = +60 cm (real, inverted, magnified 3×).'},
      {question: 'Compare myopia and hypermetropia and state each corrective lens.', answer: 'Myopia (distant blurry, focuses front of retina) → concave lens. Hypermetropia (near blurry, focuses behind retina) → convex lens.'},
      {question: 'Why are optical fibres used in modern telecommunications and surgery endoscopes?', answer: 'TIR traps light reliably even around bends with negligible signal loss and huge data capacity.'},
      {question: 'Distinguish between a real image and a virtual image.', answer: 'Real images can be formed on a screen (actual ray convergence, inverted); virtual images cannot (apparent divergence, upright).'},
    ],
  },
  {
    id: 'ss2-basic-science-t1-s3',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'basic-science',
    order: 4,
    title: 'Thermal Physics & Gas Behaviour',
    summary: 'Connecting kinetic molecular theory with Boyle’s Law, Charles’ Law, Pressure Law, the Combined/Ideal Gas Equation, and absolute zero.',
    readMinutes: 14,
    notes: ['**ALWAYS convert °C to KELVIN (`T = t + 273`)** before using ANY gas law equation!'],
    introduction:
      'Why does a tightly pumped car tyre feel firmer after driving down a scorching highway, or a sealed aerosol spray burst near fire? Billions of racing gas molecules obey crisp universal **gas laws** linking **pressure, volume, and kelvin temperature**.',
    definitions: [
      {term: 'Kinetic Theory of Gases', meaning: 'Gases consist of tiny fast particles colliding elastically with container walls, exerting steady **pressure**.'},
      {term: 'Absolute Zero (0 K)', meaning: 'Lowest theoretical temperature (−273 °C) where molecular thermal motion reaches its minimum.'},
      {term: 'Boyle’s Law', meaning: 'At constant T, pressure of fixed gas mass is **inversely proportional to volume** (**P₁V₁ = P₂V₂**).'},
      {term: 'Charles’ Law', meaning: 'At constant P, volume of fixed gas mass is **directly proportional to kelvin temperature** (**V₁/T₁ = V₂/T₂**).'},
      {term: 'Pressure Law (Gay-Lussac)', meaning: 'At constant V, pressure is **directly proportional to kelvin temperature** (**P₁/T₁ = P₂/T₂**).'},
    ],
    formulas: [
      {label: 'Combined Gas Law', expression: '(P₁V₁) / T₁  =  (P₂V₂) / T₂', notes: 'Hold any single variable constant and this collapses straight into Boyle, Charles, or Pressure Law!'},
      {label: 'Ideal Gas Equation', expression: 'P × V  =  n × R × T', notes: 'R ≈ 8.31 J/mol·K; V in m³, P in Pa, T in K.'},
    ],
    sections: [
      {
        heading: 'Explaining Gas Laws With Collisions',
        paragraphs: ['Halving a syringe’s volume packs molecules **twice as tightly** → twice as many wall hits per second → **double pressure (Boyle)**. Heating gas speeds molecules up → harder, more frequent hits → **higher pressure or expanded volume**!'],
      },
      {
        heading: 'Everyday Safety & Engineering',
        paragraphs: ['Never throw empty aerosol cans into trash fires (rigid V + huge T = **explosive P**!). Refrigerators and diesel engines compress and expand gases smoothly following exact thermodynamic cycles.'],
      },
    ],
    typesList: [
      {name: 'Isothermal (Boyle)', description: 'Constant temperature; hyperbola P–V curve.', example: 'Slow bicycle-pump squeeze.'},
      {name: 'Isobaric (Charles)', description: 'Constant pressure; V ∝ T straight line.', example: 'Balloon expanding in warm sun.'},
      {name: 'Isochoric (Pressure)', description: 'Constant volume; P ∝ T straight line.', example: 'Pressure cooker / sealed spray.'},
    ],
    characteristics: [
      'Gas pressure acts equally in all directions inside a container.',
      'Real gases behave most ideally at **high temperature and low pressure**.',
      'STP = 0 °C (273 K) and 1 atm (101.3 kPa).',
    ],
    advantages: [
      'Unified gas laws enable safe LPG cylinders, engines, weather balloons, and scuba tanks.',
    ],
    disadvantages: [
      'Forgetting to convert °C → K causes massive calculation errors on exams!',
    ],
    table: {
      title: 'Summary of the Three Classic Gas Laws',
      headers: ['Law', 'Held Constant', 'Relationship', 'Equation'],
      rows: [
        ['Boyle’s Law', 'Temperature (T)', 'P ∝ 1/V', 'P₁V₁ = P₂V₂'],
        ['Charles’ Law', 'Pressure (P)', 'V ∝ T (K)', 'V₁/T₁ = V₂/T₂'],
        ['Pressure Law', 'Volume (V)', 'P ∝ T (K)', 'P₁/T₁ = P₂/T₂'],
      ],
    },
    diagram: {
      title: 'Kinetic Compression (Boyle’s Law)',
      ascii: '  [  *  *  *  *  ]   Volume 2V  ->  Pressure P\n  [ * * * * ]        Volume  V  ->  Pressure 2P (2× hits/sec!)',
      description: 'Compressing the same molecules into half the space doubles wall collision frequency and pressure.',
    },
    workedExamples: [
      {
        problem: 'A gas occupies 4.0 L at 27 °C and 100 kPa. Find its volume at 127 °C and 200 kPa.',
        steps: [
          'Convert to Kelvin: T₁ = 27 + 273 = **300 K**; T₂ = 127 + 273 = **400 K**.',
          'V₂ = (P₁V₁T₂) / (P₂T₁) = (100 × 4.0 × 400) / (200 × 300).',
          'V₂ = 160,000 / 60,000 = **2.67 L**.',
        ],
        answer: 'New volume V₂ ≈ 2.67 L.',
      },
    ],
    keyPoints: [
      'Always convert Celsius to Kelvin (T = t + 273) inside every gas-law calculation.',
      'Combined gas law: (P₁V₁)/T₁ = (P₂V₂)/T₂.',
      'Heat accelerates molecules, increasing collision frequency and force on container walls.',
    ],
    topicSummary: 'Kinetic theory and gas laws predict exactly how pressure, volume, and temperature interact inside cylinders, tyres, engines, and atmospheres.',
    practiceQuestions: [
      {question: 'State Boyle’s Law and calculate final pressure if 6.0 L at 1 atm compresses to 2.0 L at constant temperature.', answer: 'P ∝ 1/V at constant T. P₂ = (1 × 6.0) / 2.0 = 3.0 atm.'},
      {question: 'A balloon has volume 3.0 L at 300 K. Find its volume at 450 K under constant pressure.', answer: 'V₂ = (3.0 × 450) / 300 = 4.5 L.'},
      {question: 'Explain using kinetic theory why throwing a sealed aerosol can into a fire is dangerous.', answer: 'Fixed volume plus rapid heating drastically accelerates gas molecules, raising internal pressure until the steel can ruptures explosively.'},
      {question: 'Why must kelvin temperature (not °C) be used in Charles’ Law?', answer: 'Volume is directly proportional to absolute temperature measured from 0 K (zero molecular motion), not arbitrary 0 °C.'},
      {question: 'Convert −73 °C and 57 °C to kelvin.', answer: '−73 + 273 = 200 K; 57 + 273 = 330 K.'},
      {question: 'Under what conditions do real gases deviate most from ideal behaviour?', answer: 'Very low temperature and very high pressure, where intermolecular attractions and molecular volume become significant.'},
    ],
  },
  {
    id: 'ss2-basic-science-t1-s4',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'basic-science',
    order: 5,
    title: 'Redox & Electrochemistry Mastery',
    summary: 'Applying OIL RIG, oxidation numbers, oxidizing/reducing agents, electrolysis discharge rules, Faraday’s law, and electroplating.',
    readMinutes: 15,
    notes: ['**AN OX / RED CAT**: **AN**ode = **OX**idation (electrons lost); **CAT**hode = **RED**uction (electrons gained)!'],
    introduction:
      'Every smartphone battery, car alternator, aluminium smelter, and silver-plated trophy runs on **electron-transfer (redox) chemistry** and **electrolysis**.',
    definitions: [
      {term: 'Oxidation', meaning: 'Loss of electrons, gain of oxygen, OR **increase in oxidation number** (**OIL**).'},
      {term: 'Reduction', meaning: 'Gain of electrons, loss of oxygen, OR **decrease in oxidation number** (**RIG**).'},
      {term: 'Oxidizing Agent', meaning: 'Substance that **accepts electrons** (causes oxidation and gets **reduced** itself).'},
      {term: 'Reducing Agent', meaning: 'Substance that **donates electrons** (causes reduction and gets **oxidized** itself).'},
      {term: 'Electrolysis', meaning: 'Using DC electric current to decompose molten or aqueous ionic **electrolytes**.'},
      {term: 'Faraday’s First Law', meaning: 'Mass deposited at an electrode is directly proportional to total charge passed (**Q = It**).'},
    ],
    formulas: [
      {label: 'Charge & Moles of Electrons', expression: 'Q = I × t   |   n(e⁻) = Q / F  (F ≈ 96,500 C/mol)', notes: '1 mole of electrons equals 1 Faraday = 96,500 Coulombs.'},
    ],
    sections: [
      {
        heading: 'Selective Discharge in Aqueous Electrolysis',
        paragraphs: ['At the **cathode (−)**, the **least reactive cation** discharges preferentially (e.g., Cu²⁺ or H⁺ beats Na⁺!). At the **anode (+)**, concentrated halides (**Cl⁻, Br⁻**) beat **OH⁻**; otherwise OH⁻ discharges releasing **O₂ gas**.'],
      },
      {
        heading: 'Practical Electroplating',
        paragraphs: ['Make the **object to be plated the CATHODE (−)**, the pure coating metal (e.g., Ag/Cr) the **ANODE (+)**, and dip both into a solution containing **coating metal ions**!'],
      },
    ],
    typesList: [
      {name: 'Galvanic (Voltaic) Cell', description: 'Spontaneous redox reaction → Electricity.', example: 'Dry cell, Li-ion battery.'},
      {name: 'Electrolytic Cell', description: 'External DC electricity → Chemical decomposition.', example: 'Aluminium extraction, electroplating.'},
      {name: 'Refining Copper', description: 'Impure Cu anode dissolves; pure Cu deposits on cathode.', example: '99.99% wiring copper.'},
    ],
    characteristics: [
      'Oxidation and reduction ALWAYS happen simultaneously in equal electron counts.',
      'Oxidation state of any free uncombined element (O₂, Na, Fe) is **0**.',
      'Electrolysis requires **DC**, never AC.',
    ],
    advantages: [
      'Produces ultra-pure copper, chlorine, sodium hydroxide, and durable chrome finishes.',
    ],
    disadvantages: [
      'Large-scale smelting (like Al₂O₃) consumes massive electricity.',
    ],
    table: {
      title: 'Electrodes in Electrolysis (Always Remember!)',
      headers: ['Electrode', 'Charge (Electrolytic)', 'Process', 'Ions Attracted'],
      rows: [
        ['Anode', 'Positive (+)', 'Oxidation (lose e⁻)', 'Anions (−)'],
        ['Cathode', 'Negative (−)', 'Reduction (gain e⁻)', 'Cations (+)'],
      ],
    },
    diagram: {
      title: 'Simple Electroplating Setup (Silver Plating a Spoon)',
      ascii: '   [+  DC Power  -]\n    |             |\n [Ag Anode]   [Spoon Cathode]\n    |  Ag⁺ -> e⁻  |\n  === AgNO₃(aq) Electrolyte ===',
      description: 'Silver anode replenishes Ag⁺ ions continuously while smooth metallic silver plates onto the spoon cathode.',
    },
    workedExamples: [
      {
        problem: 'A steady current of 2.0 A passes through `CuSO₄(aq)` for 965 seconds. Find mass of copper deposited (`Cu²⁺ + 2e⁻ → Cu`, Cu = 64, F = 96,500 C/mol).',
        steps: [
          'Q = I × t = 2.0 × 965 = **1,930 C**.',
          'Moles e⁻ = 1,930 / 96,500 = **0.02 mol e⁻**.',
          '2 mol e⁻ deposit 1 mol Cu → mol Cu = 0.02 / 2 = **0.01 mol**.',
          'Mass = 0.01 × 64 = **0.64 g Cu**.',
        ],
        answer: '0.64 g of copper is deposited on the cathode.',
      },
    ],
    keyPoints: [
      'OIL RIG: Oxidation Is Loss, Reduction Is Gain (of electrons).',
      'Anode = Oxidation; Cathode = Reduction (in both galvanic & electrolytic cells).',
      'Q = It and 1 Faraday = 96,500 C per mole of electrons.',
    ],
    topicSummary: 'Redox electron tracking, selective discharge rules, and Faraday’s calculations master batteries, purification, and electroplating.',
    practiceQuestions: [
      {question: 'Determine the oxidation number of S in H₂SO₄ and Cr in K₂Cr₂O₇.', answer: 'In H₂SO₄: 2(+1)+S+4(−2)=0 → S = +6. In K₂Cr₂O₇: 2(+1)+2Cr+7(−2)=0 → Cr = +6.'},
      {question: 'In `Zn + Cu²⁺ → Zn²⁺ + Cu`, identify the species oxidized, reduced, oxidizing agent, and reducing agent.', answer: 'Oxidized: Zn (reducing agent). Reduced: Cu²⁺ (oxidizing agent).'},
      {question: 'Predict the products at anode and cathode during electrolysis of dilute NaCl(aq).', answer: 'Cathode: H₂ gas (H⁺ beats Na⁺). Anode: O₂ gas (OH⁻ beats dilute Cl⁻).'},
      {question: 'Calculate charge passed when 5 A flows for 10 minutes.', answer: 't = 10 × 60 = 600 s; Q = 5 × 600 = 3,000 C.'},
      {question: 'Which electrode must hold the iron key when electroplating it with silver?', answer: 'The cathode (−), where Ag⁺ ions gain electrons and coat the key.'},
      {question: 'Why is alternating current (AC) unsuitable for electroplating?', answer: 'AC reverses polarity continuously, repeatedly depositing and stripping metal instead of building a coat.'},
    ],
  },
  {
    id: 'ss2-basic-science-t1-s5',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'basic-science',
    order: 6,
    title: 'Equilibrium & Reaction Kinetics',
    summary: 'Connecting collision theory, activation energy, catalysts, and rate factors with reversible reactions and Le Chatelier’s Principle.',
    readMinutes: 14,
    notes: ['A **catalyst** speeds up **forward AND reverse rates equally** — it reaches equilibrium FASTER without shifting the yield!'],
    introduction:
      'Making **ammonia fertilizer (Haber Process)** quickly AND cheaply demands controlling both **how fast molecules collide (kinetics)** and **how far reversible reactions go (equilibrium)**.',
    definitions: [
      {term: 'Rate of Reaction', meaning: 'Speed at which reactants disappear or products form per unit time.'},
      {term: 'Activation Energy (E_a)', meaning: 'Minimum collision energy needed to break bonds and launch a reaction.'},
      {term: 'Catalyst', meaning: 'Substance speeding a reaction by offering an **alternative lower-E_a pathway**, remaining chemically unchanged.'},
      {term: 'Dynamic Equilibrium', meaning: 'Reversible closed-system state where **forward rate = reverse rate** and concentrations remain constant.'},
      {term: 'Le Chatelier’s Principle', meaning: 'When stress (T, P, conc.) hits equilibrium, the system **shifts to oppose/minimize that change**.'},
    ],
    formulas: [
      {label: 'Haber Process Equilibrium', expression: 'N₂(g) + 3H₂(g)  ⇌  2NH₃(g)   ΔH = −92 kJ/mol  (Fe catalyst)', notes: '4 gas moles → 2 gas moles (high P favours NH₃; exothermic so lower T favours NH₃!).'},
    ],
    sections: [
      {
        heading: 'Five Factors Speeding Reaction Rates',
        paragraphs: ['1) **Higher temperature** (faster, more energetic hits). 2) **Higher concentration/pressure** (closer crowding). 3) **Smaller particle size / larger surface area** (powders react faster!). 4) **Catalyst** (lowers E_a). 5) **Light** (photochemical reactions).'],
      },
      {
        heading: 'Applying Le Chatelier Quickly',
        paragraphs: ['Add reactant → shifts **right**. Increase pressure → shifts to **fewer gas moles**. Increase temperature → shifts in the **endothermic (+ΔH)** direction!'],
      },
    ],
    typesList: [
      {name: 'Exothermic (ΔH < 0)', description: 'Releases heat; surroundings warm up.', example: 'Combustion, neutralization, Haber forward.'},
      {name: 'Endothermic (ΔH > 0)', description: 'Absorbs heat; surroundings cool down.', example: 'Photosynthesis, dissolving NH₄NO₃.'},
      {name: 'Compromise Conditions', description: 'Balancing speed vs equilibrium yield economically.', example: 'Haber: 450 °C, 200 atm, Fe.'},
    ],
    characteristics: [
      'Equilibrium requires a **closed system** so gases cannot escape.',
      'Concentrations at equilibrium are **constant**, NOT necessarily equal!',
      'Catalysts never alter overall enthalpy change ΔH.',
    ],
    advantages: [
      'Optimizing Haber & Contact processes feeds billions via affordable fertilizers.',
    ],
    disadvantages: [
      'Extreme high pressures cost heavy steel vessels and energy.',
    ],
    table: {
      title: 'Le Chatelier’s Quick Shift Rules',
      headers: ['Change Applied', 'Equilibrium Shift Direction'],
      rows: [
        ['Add more reactant', 'Toward products (right)'],
        ['Increase gas pressure', 'Toward side with FEWER gas moles'],
        ['Raise temperature', 'In the ENDOTHERMIC direction (absorbs heat)'],
        ['Add catalyst', 'NO shift — reaches equilibrium faster only'],
      ],
    },
    diagram: {
      title: 'Catalyst Lowering Activation Energy',
      ascii: 'Energy\n  |       /--- Uncatalysed (High Ea)\n  |      / .-- Catalysed (Lower Ea)\n  | [R] /      \\___ [Products]\n  +-----------------------------> Reaction Progress',
      description: 'A catalyst lowers the hill height so far more collisions succeed at the same temperature.',
    },
    workedExamples: [
      {
        problem: 'In `N₂(g) + 3H₂(g) ⇌ 2NH₃(g)` (ΔH = −92 kJ/mol), predict the yield shift if (a) pressure rises, (b) temperature drops, (c) Fe catalyst is added.',
        steps: [
          '(a) Left has 4 mol gas, right has 2 mol → higher P shifts **right** (higher NH₃ yield).',
          '(b) Forward is exothermic → lower T shifts **right** (higher NH₃ yield, though slower).',
          '(c) Catalyst speeds BOTH directions equally → **no yield shift**, just faster!',
        ],
        answer: '(a) Shifts right; (b) Shifts right; (c) No shift (faster only).',
      },
    ],
    keyPoints: [
      'More frequent successful collisions (E ≥ E_a) raise reaction rate.',
      'Catalysts lower E_a without changing ΔH or equilibrium position.',
      'Dynamic equilibrium balances equal forward and reverse rates in a closed system.',
    ],
    topicSummary: 'Collision theory, activation energy, catalysts, and Le Chatelier’s Principle optimize both speed and yield in chemical manufacturing.',
    practiceQuestions: [
      {question: 'Why does powdered limestone react faster with HCl than a single large lump of equal mass?', answer: 'Powdering vastly increases exposed surface area, causing more frequent effective acid-carbonate collisions per second.'},
      {question: 'Define dynamic equilibrium in one sentence.', answer: 'A state in a closed reversible system where forward and reverse reaction rates are equal and all macroscopic concentrations stay constant.'},
      {question: 'Explain why adding a catalyst does NOT increase equilibrium yield of ammonia.', answer: 'It lowers activation energy equally for both forward and reverse reactions, speeding attainment without shifting the balance.'},
      {question: 'How does raising temperature increase reaction rate?', answer: 'Particles move faster (more collisions/s) AND a much larger fraction possess kinetic energy ≥ activation energy (E_a).'},
      {question: 'In `2SO₂(g) + O₂(g) ⇌ 2SO₃(g)` (exothermic), state the shift when O₂ is removed.', answer: 'Shifts LEFT toward reactants to replace removed oxygen.'},
      {question: 'Why does Haber synthesis use ~450 °C instead of room temperature?', answer: 'Room temperature gives high equilibrium yield theoretically, but the reaction rate would be far too slow commercially.'},
    ],
  },
  {
    id: 'ss2-basic-science-t1-s6',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'basic-science',
    order: 7,
    title: 'Organic Chemistry Foundations',
    summary: 'Mastering homologous series, functional groups, IUPAC naming, structural isomerism, and key reactions of alkanes, alkenes, alkanols, and alkanoic acids.',
    readMinutes: 15,
    notes: ['**Bromine water test** distinguishes unsaturated **alkenes (decolourizes brown → colourless!)** from saturated **alkanes (stays brown)**!'],
    introduction:
      'Over 90% of all known chemical compounds are **organic carbon molecules**—fuels, ethanol, soaps, medicines, proteins, and DNA! Four clean **functional groups** organize the entire field effortlessly.',
    definitions: [
      {term: 'Homologous Series', meaning: 'Family sharing a **general formula**, same **functional group**, similar chemistry, and gradation by **−CH₂−**.'},
      {term: 'Functional Group', meaning: 'Reactive atom or bond giving an organic family its signature reactions (`C=C`, `−OH`, `−COOH`).'},
      {term: 'Saturated vs Unsaturated', meaning: '**Saturated** = single `C−C` bonds only (alkanes). **Unsaturated** = `C=C` or `C≡C` multiple bonds (alkenes/alkynes).'},
      {term: 'Isomers', meaning: 'Compounds sharing the **same molecular formula** but **different structural arrangements**.'},
      {term: 'Esterification', meaning: 'Alkanol + Alkanoic acid ⇌ **Sweet-smelling Ester + Water** (conc. H₂SO₄ catalyst).'},
    ],
    formulas: [
      {label: 'Four Core General Formulas', expression: 'Alkanes: CₙH₂ₙ₊₂ | Alkenes: CₙH₂ₙ | Alkanols: CₙH₂ₙ₊₁OH | Acids: CₙH₂ₙ₊₁COOH', notes: 'Count longest continuous carbon chain first when naming!'},
    ],
    sections: [
      {
        heading: 'Prefix Count (1–6 Carbons)',
        paragraphs: ['**1 = meth-, 2 = eth-, 3 = prop-, 4 = but-, 5 = pent-, 6 = hex-**. Combine prefix + suffix (**-ane, -ene, -anol, -anoic acid**)!'],
      },
      {
        heading: 'Signature Reactions to Know',
        paragraphs: ['Alkanes undergo **substitution** (UV light + Cl₂). Alkenes undergo rapid **addition** (H₂, Br₂, H₂O). Ethanol oxidizes to **ethanoic acid**; ethanol + ethanoic acid yields fruity **ethyl ethanoate** ester!'],
      },
    ],
    typesList: [
      {name: 'Alkanes (−ane)', description: 'Unreactive saturated fuels; substitution reactions.', example: 'Methane CH₄, Propane C₃H₈.'},
      {name: 'Alkenes (−ene)', description: 'Reactive C=C; addition & polymerization.', example: 'Ethene C₂H₄, Propene C₃H₆.'},
      {name: 'Alkanols (−ol)', description: '−OH group; fuels, solvents, fermentation.', example: 'Ethanol C₂H₅OH.'},
      {name: 'Alkanoic Acids (−oic)', description: '−COOH weak acids turning litmus red.', example: 'Ethanoic acid CH₃COOH.'},
    ],
    characteristics: [
      'Successive family members differ by exactly `CH₂` (mass 14).',
      'Hydrogen bonding gives alkanols and acids far higher boiling points than alkanes.',
      'Isomers differ in boiling point and branching shape.',
    ],
    advantages: [
      'Functional groups let chemists predict thousands of reactions from 4 core patterns.',
    ],
    disadvantages: [
      'Ethanol misuse harms liver/brain; unburned hydrocarbon fumes pollute cities.',
    ],
    table: {
      title: 'Core Organic Functional Groups',
      headers: ['Series', 'Functional Group', 'Suffix', 'Key Test / Reaction'],
      rows: [
        ['Alkanes', 'Single C−C only', '-ane', 'Substitution (UV); burns clean'],
        ['Alkenes', 'Double C=C', '-ene', 'Decolourizes bromine water'],
        ['Alkanols', '−OH (hydroxyl)', '-anol', 'Oxidizes to acid; esterifies'],
        ['Alkanoic Acids', '−COOH (carboxyl)', '-anoic acid', 'Fizzes CO₂ with NaHCO₃'],
      ],
    },
    diagram: {
      title: 'Two Structural Isomers of Butane (C₄H₁₀)',
      ascii: 'CH3-CH2-CH2-CH3  (Butane)        CH3-CH(CH3)-CH3  (2-methylpropane)',
      description: 'Same atom counts (C₄H₁₀), distinct branching architectures, and slightly different boiling points.',
    },
    workedExamples: [
      {
        problem: 'Name the ester formed when **ethanol** reacts with **ethanoic acid** in the presence of warm concentrated H₂SO₄.',
        steps: [
          'First word comes from the **alkanol** (`ethanol` → **ethyl**).',
          'Second word comes from the **alkanoic acid** (`ethanoic acid` → **ethanoate**).',
          'Equation: `C₂H₅OH + CH₃COOH ⇌ CH₃COOC₂H₅ + H₂O`.',
        ],
        answer: 'Ethyl ethanoate (+ water).',
      },
    ],
    keyPoints: [
      'Know prefixes 1–6 (meth, eth, prop, but, pent, hex) and suffixes (-ane, -ene, -ol, -oic acid).',
      'Alkenes decolourize brown bromine water instantly via addition.',
      'Alkanol + Alkanoic Acid ⇌ Ester + Water (conc. H₂SO₄ catalyst).',
    ],
    topicSummary: 'Functional groups, IUPAC prefixes, isomerism, and core reactions bring crystal clarity to organic carbon chemistry.',
    practiceQuestions: [
      {question: 'State a simple chemical test distinguishing ethene from ethane.', answer: 'Bubble each into brown bromine water: ethene (unsaturated) turns it colourless rapidly; ethane leaves it brown.'},
      {question: 'Define structural isomers and draw/name the two isomers of C₄H₁₀.', answer: 'Same molecular formula, different structural arrangement: butane (straight) and 2-methylpropane (branched).'},
      {question: 'Write the molecular formula of (a) propene, (b) butanol, (c) ethanoic acid.', answer: '(a) C₃H₆; (b) C₄H₉OH; (c) CH₃COOH.'},
      {question: 'Which catalyst is used in esterification and why?', answer: 'Concentrated H₂SO₄ — acts as both catalyst and dehydrating agent shifting equilibrium toward ester.'},
      {question: 'Why does ethanol (C₂H₅OH) boil much higher than propane (C₃H₈)?', answer: 'Ethanol’s −OH group forms strong hydrogen bonds between molecules requiring extra heat to break.'},
      {question: 'State the chemical reaction between ethanoic acid and sodium carbonate.', answer: '2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑ (effervescence).'},
    ],
  },
  {
    id: 'ss2-basic-science-t1-s7',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'basic-science',
    order: 8,
    title: 'Plant & Animal Support Systems',
    summary: 'Comparing hydrostatic, exo-, and endoskeletons, bone/joint mechanics, antagonistic muscles, and plant supporting tissues (turgor, collenchyma, xylem).',
    readMinutes: 14,
    notes: ['Muscles can ONLY **pull (contract)**, never push — that is why they work in **antagonistic pairs** (biceps + triceps)!'],
    introduction:
      'Why does an earthworm wriggle, a crab crunch in armour, a human sprint upright, and a towering iroko tree stand firm against tropical storms? Evolution engineered brilliant **support systems** across both animals and plants!',
    definitions: [
      {term: 'Hydrostatic Skeleton', meaning: 'Fluid-filled cavity pressurized by muscles supporting soft-bodied animals (**earthworms**).'},
      {term: 'Exoskeleton', meaning: 'Rigid outer protective chitin shell covering **insects and crabs** (must **moult** to grow!).'},
      {term: 'Endoskeleton', meaning: 'Internal living **bone and cartilage** frame supporting vertebrates (grows seamlessly with body!).'},
      {term: 'Antagonistic Muscles', meaning: 'Pairs pulling oppositely across joints (**biceps flexes elbow; triceps extends elbow**).'},
      {term: 'Tendon vs Ligament', meaning: '**Tendon** connects **Muscle → Bone**; **Ligament** connects **Bone → Bone** stabilizing joints.'},
      {term: 'Xylem & Sclerenchyma', meaning: 'Lignified dead thick-walled plant tissues giving woody stems immense mechanical rigidity.'},
    ],
    formulas: [
      {label: 'Four Functions of Vertebrate Skeleton', expression: 'Support  +  Protection (Skull/Ribs)  +  Movement (Levers)  +  Blood-Cell Making (Marrow)', notes: 'Bones also store vital calcium and phosphate minerals!'},
    ],
    sections: [
      {
        heading: 'Three Major Joint Types',
        paragraphs: ['**Ball-and-socket** (shoulder, hip — 360° swing); **Hinge joint** (knee, elbow — 180° door swing); **Immovable sutures** (skull protecting the brain). Synovial fluid lubricates movable joints cleanly!'],
      },
      {
        heading: 'How Non-Woody & Woody Plants Stay Upright',
        paragraphs: ['Young herbaceous stems rely on **cell turgor + collenchyma**; tall trees add tough **lignified sclerenchyma & xylem wood**!'],
      },
    ],
    typesList: [
      {name: 'Axial Skeleton', description: 'Skull, vertebral column, ribs, sternum protecting core organs.', example: '33 vertebrae.'},
      {name: 'Appendicular Skeleton', description: 'Limb bones and shoulder/pelvic girdles enabling locomotion.', example: 'Femur, humerus.'},
      {name: 'Plant Turgor & Collenchyma', description: 'Flexible living support inside young petioles and shoots.', example: 'Crisp spinach stem.'},
      {name: 'Lignified Xylem / Sclerenchyma', description: 'Hard woody dead-walled strength.', example: 'Iroko trunk & coconut shell.'},
    ],
    characteristics: [
      'Cartilage pads cushion bone ends preventing painful grinding.',
      'Exoskeletons restrict size and leave animals briefly soft while moulting.',
      'Lignin waterproofs and hardens plant xylem vessels permanently.',
    ],
    advantages: [
      'Living endoskeletons grow continuously and mend clean fractures rapidly.',
    ],
    disadvantages: [
      'Arthritis wears synovial cartilage; osteoporosis weakens ageing bones.',
    ],
    table: {
      title: 'Animal Skeleton Systems Compared',
      headers: ['Skeleton Type', 'Material', 'Examples', 'Grows Smoothly?'],
      rows: [
        ['Hydrostatic', 'Fluid pressure', 'Earthworm, jellyfish', 'Yes'],
        ['Exoskeleton', 'Hard outer chitin', 'Grasshopper, crab', 'No — must moult (ecdysis)'],
        ['Endoskeleton', 'Internal bone/cartilage', 'Fish, bird, human', 'Yes (living tissue)'],
      ],
    },
    diagram: {
      title: 'Antagonistic Muscles at the Elbow Joint',
      ascii: '   [Shoulder] === Biceps (contracts -> pulls up) ===\\\n                                                      [Radius/Ulna]\n              === Triceps (relaxes) ===============/',
      description: 'Flexing contracts biceps while relaxing triceps; straightening reverses both smoothly.',
    },
    workedExamples: [
      {
        problem: 'Explain why a young potted plant wilts rapidly when dry, whereas a woody mango stem remains stiff and upright.',
        steps: [
          'Soft young stems rely heavily on **water-filled turgid parenchyma cells** for mechanical support.',
          'Woody stems hold rigid **lignified xylem and sclerenchyma fibres** that stand firmly even without high turgor.',
        ],
        answer: 'Young stems lose turgor pressure when dry; woody stems stay rigid due to lignified xylem/sclerenchyma.',
      },
    ],
    keyPoints: [
      'Tendons link muscle→bone; ligaments link bone→bone.',
      'Antagonistic muscle pairs pull oppositely because muscles cannot push.',
      'Plants stay upright via turgor/collenchyma (soft) and lignified xylem/sclerenchyma (woody).',
    ],
    topicSummary: 'Skeletons, synovial joints, antagonistic muscles, and plant supporting tissues keep animals agile and towering trees upright.',
    practiceQuestions: [
      {question: 'Distinguish between tendons and ligaments.', answer: 'Tendons attach muscles to bones (transmit pull); ligaments join bone to bone (stabilize joints).'},
      {question: 'State two advantages of an endoskeleton over an exoskeleton.', answer: 'Grows continuously without vulnerable moulting phases, and supports much larger body sizes efficiently.'},
      {question: 'Why must biceps and triceps work as an antagonistic pair?', answer: 'Muscles can only pull when contracting; they cannot push actively, so one bends the joint while its partner straightens it.'},
      {question: 'Name the two main movable synovial joint types and give one body example each.', answer: 'Ball-and-socket (hip/shoulder) and hinge joint (elbow/knee).'},
      {question: 'Name two supporting tissues found in woody plants and state the toughening chemical inside them.', answer: 'Xylem and sclerenchyma, strengthened by hard waterproof lignin.'},
      {question: 'Explain why arthropods must undergo moulting (ecdysis).', answer: 'Their rigid chitin exoskeleton cannot stretch, so it must be shed periodically to allow body growth.'},
    ],
  },
];
