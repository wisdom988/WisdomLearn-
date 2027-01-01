import type {LessonTopic} from '../../types';

export const PHY_JSS2_T2_TOPICS: LessonTopic[] = [
  {
    id: 'jss2-physics-t2-s1',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'physics',
    order: 1,
    title: 'Work, Energy & Power',
    summary: 'Compute mechanical work done (W = Fd), link kinetic and potential energy with conservation, and measure power in watts.',
    readMinutes: 13,
    notes: [
      'Work is done only when a force moves an object through a distance in the direction of the force: W = F × d (unit: joule, J).',
      'Holding a heavy bag still involves zero mechanical work because distance moved d = 0.',
      'Energy is the capacity to do work (unit: J); KE = ½mv² and PE = mgh.',
      'Law of Conservation of Energy: energy cannot be created or destroyed, only converted from one form to another.',
      'Power is the rate of doing work or transferring energy: P = W / t (unit: watt, W; 1 W = 1 J/s).',
    ],
    introduction:
      'Carrying a heavy bucket of water upstairs leaves you breathless—not just because of the force of the bucket, but because of the vertical distance you lifted it and how fast you ran up. Physics turns those three everyday ideas into precise quantities: work, energy, and power.',
    definitions: [
      { term: 'Work Done (W)', meaning: 'The product of a force and the distance moved in the direction of that force, measured in joules (J).' },
      { term: 'Energy', meaning: 'The capacity or ability to do work, measured in joules (J).' },
      { term: 'Kinetic Energy (KE)', meaning: 'The energy possessed by a body due to its motion (KE = ½mv²).' },
      { term: 'Gravitational Potential Energy (PE)', meaning: 'The stored energy of a body due to its height above a reference level (PE = mgh).' },
      { term: 'Power (P)', meaning: 'The rate at which work is done or energy is transferred, measured in watts (W).' },
    ],
    formulas: [
      { label: 'Work done', expression: 'W = F × d', notes: 'F in newtons (N), d in metres (m) parallel to F, W in joules (J).' },
      { label: 'Potential energy', expression: 'PE = m × g × h', notes: 'm in kg, g ≈ 10 N/kg, h = vertical height in m.' },
      { label: 'Kinetic energy', expression: 'KE = ½ × m × v²', notes: 'Notice velocity is squared: doubling speed multiplies KE by 4.' },
      { label: 'Power', expression: 'P = W / t = E / t', notes: '1 watt (W) = 1 J/s; 1 kilowatt (kW) = 1,000 W.' },
    ],
    sections: [
      {
        heading: 'When Is Work Actually Done?',
        paragraphs: [
          'If you push hard against a solid concrete wall and it does not move, physics says you did 0 J of work because d = 0. Similarly, walking horizontally while carrying a suitcase on your head does zero work against gravity because your upward lift force is perpendicular (90°) to your horizontal motion.',
          'Work against gravity occurs only when an object moves vertically upward, where W = weight × vertical height = mgh.'
        ],
      },
      {
        heading: 'Energy Conversions and Power Ratings',
        paragraphs: [
          'When a stone is dropped from a rooftop, its stored PE smoothly transforms into KE as it speeds up. Ignoring air friction, the total mechanical energy (PE + KE) stays constant all the way down—at the instant just before impact, all original PE has become KE.',
          'Two pupils lifting identical 20 kg rice bags to the same table do the exact same amount of work. However, the pupil who completes the lift in half the time develops TWICE the power because P = W / t.'
        ],
        bullets: [
          '1 kW = 1,000 W; 1 MW = 1,000,000 W; 1 horsepower (hp) ≈ 746 W.',
          'Solar panels convert light energy → electrical energy; electric motors convert electrical → mechanical energy.',
        ],
      },
    ],
    typesList: [
      { name: 'Mechanical Work', description: 'Energy transferred by a force acting across a displacement.', example: 'Pushing a trolley 5 m across a shop floor' },
      { name: 'Kinetic Energy', description: 'Energy of any moving mass.', example: 'Flowing river water turning a hydroelectric turbine' },
      { name: 'Potential Energy', description: 'Stored energy due to position or elastic stretch.', example: 'Water held high behind Kainji Dam or a stretched bow' },
      { name: 'Power', description: 'Speed of transferring energy.', example: 'A 100 W bulb uses energy faster than a 15 W LED bulb' },
    ],
    characteristics: [
      'Work and energy share the exact same SI unit: the joule (J = N·m).',
      'Power is measured in watts (W = J/s).',
      'All three quantities (work, energy, power) are scalars.',
      'Doubling velocity quadruples kinetic energy because v is squared.',
      'Total energy in any closed system remains conserved.',
    ],
    advantages: [
      'Lets engineers compare machine speeds using watt and kilowatt ratings.',
      'PE-to-KE conservation predicts falling speeds without timing every instant.',
      'Links electrical appliances and mechanical tasks in one common energy unit (J).',
    ],
    disadvantages: [
      'Real machines always waste some energy as heat and sound through friction.',
      'Everyday English calls standing with a heavy box "hard work", conflicting with W = Fd.',
      'Forgetting to square velocity is the most common error in KE calculations.',
    ],
    table: {
      title: 'Work, Energy & Power Quick Reference',
      headers: ['Quantity', 'Formula', 'SI Unit', 'Type'],
      rows: [
        ['Work done', 'W = F × d', 'Joule (J)', 'Scalar'],
        ['Potential Energy', 'PE = mgh', 'Joule (J)', 'Scalar'],
        ['Kinetic Energy', 'KE = ½mv²', 'Joule (J)', 'Scalar'],
        ['Power', 'P = W / t', 'Watt (W)', 'Scalar'],
      ],
    },
    diagram: {
      title: 'Energy Shift of a Falling Ball (g = 10 N/kg, m = 2 kg)',
      ascii:
`   h = 5 m   [o]  PE = 100 J | KE =   0 J   (Total = 100 J)
              |
   h = 2.5 m [o]  PE =  50 J | KE =  50 J   (Total = 100 J)
              |
   h = 0 m   [o]  PE =   0 J | KE = 100 J   (Total = 100 J)
   ------------------------------------- Ground`,
      description: 'As height halves, potential energy drops from 100 J to 50 J and becomes 50 J of kinetic energy; total mechanical energy stays 100 J.',
    },
    workedExamples: [
      {
        problem: 'A boy of mass 50 kg runs up a flight of stairs 4 m high in 5 s. Take g = 10 N/kg. Find (a) work done and (b) power developed.',
        steps: [
          'Force lifted = weight = m × g = 50 × 10 = 500 N.',
          '(a) Work done W = F × d = 500 × 4 = 2,000 J.',
          '(b) Power P = W / t = 2,000 / 5 = 400 W.',
        ],
        answer: '(a) 2,000 J; (b) 400 W.',
      },
      {
        problem: 'Calculate the kinetic energy of a 4 kg stone moving at 6 m/s.',
        steps: [
          'Formula: KE = ½ × m × v².',
          'Substitute: KE = 0.5 × 4 × 6² = 2 × 36 = 72 J.',
        ],
        answer: '72 J.',
      },
      {
        problem: 'A 2 kg mango hangs 5 m above the ground (g = 10 N/kg). Ignoring air resistance, find its KE just before hitting the ground.',
        steps: [
          'At the top, PE = mgh = 2 × 10 × 5 = 100 J.',
          'By conservation of energy, all PE turns into KE at ground level.',
        ],
        answer: '100 J.',
      },
    ],
    keyPoints: [
      'Work = F × d (requires movement along the direction of force).',
      'PE = mgh; KE = ½mv²; Power = W / t.',
      'SI units: work & energy = joule (J); power = watt (W).',
      'Energy is always conserved—only transformed from one form to another.',
    ],
    topicSummary: 'Work transfers energy when a force acts through a distance. Potential and kinetic energy interconvert while keeping total energy conserved, and power measures how rapidly that work or energy transfer takes place.',
    practiceQuestions: [
      { question: 'Define work done and state its SI unit.', answer: 'Work done is the product of a force and the distance moved in the direction of the force. Its SI unit is the joule (J).' },
      { question: 'Why is zero mechanical work done when pushing against a rigid brick wall that does not move?', answer: 'Because the distance moved d = 0, so W = F × 0 = 0 J.' },
      { question: 'Calculate the work done lifting a 30 N bucket vertically through 6 m.', answer: 'W = 30 × 6 = 180 J.' },
      { question: 'Find the kinetic energy of a 2 kg ball travelling at 5 m/s.', answer: 'KE = ½ × 2 × 5² = 1 × 25 = 25 J.' },
      { question: 'A pump lifts 200 kg of water up a height of 10 m in 25 s (g = 10 N/kg). Calculate its power.', answer: 'Work = mgh = 200 × 10 × 10 = 20,000 J. Power = 20,000 / 25 = 800 W.' },
      { question: 'State the Law of Conservation of Energy.', answer: 'Energy can neither be created nor destroyed; it can only be converted from one form to another.' },
    ],
  },
  {
    id: 'jss2-physics-t2-s2',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'physics',
    order: 2,
    title: 'Pressure in Solids (P = F / A)',
    summary: 'Apply P = F / A to explain sharp knives, stiletto heels, camels’ feet, and tractor tyres with full unit conversions.',
    readMinutes: 11,
    notes: [
      'Pressure is the normal force acting per unit surface area: P = F / A.',
      'SI unit of pressure is the pascal (Pa), where 1 Pa = 1 N/m².',
      'Reducing contact area multiplies pressure (sharp knife, nail point, needle).',
      'Increasing contact area reduces pressure (tractor tyres, snowshoes, wide building foundations).',
      'Always convert cm² to m² by dividing by 10,000 before computing pascals.',
    ],
    introduction:
      'Have you ever noticed how easily a sharp cutlass slices yam while a blunt one merely squashes it? Both may receive the exact same downward push, yet the sharp blade concentrates that force onto a tiny edge. Pressure explains why contact area completely transforms the effect of a force.',
    definitions: [
      { term: 'Pressure (P)', meaning: 'The perpendicular (normal) force acting per unit area of a surface, measured in pascals (Pa).' },
      { term: 'Pascal (Pa)', meaning: 'The SI unit of pressure equal to one newton of force spread over one square metre (1 N/m²).' },
      { term: 'Contact Area (A)', meaning: 'The surface area over which a force presses, measured in m² (or cm²).' },
      { term: 'Thrust', meaning: 'The total normal force acting perpendicularly against a surface.' },
    ],
    formulas: [
      { label: 'Pressure', expression: 'P = F / A', notes: 'F in newtons (N), A in square metres (m²), P in pascals (Pa).' },
      { label: 'Force from pressure', expression: 'F = P × A', notes: 'Multiply pressure by contact area to find total force.' },
      { label: 'Area from pressure', expression: 'A = F / P', notes: 'Rearrange to find required foundation or tyre area.' },
      { label: 'cm² to m² conversion', expression: 'A (m²) = A (cm²) ÷ 10,000', notes: 'Because 1 m = 100 cm, so 1 m² = 100 × 100 = 10,000 cm².' },
    ],
    sections: [
      {
        heading: 'Maximum vs Minimum Pressure of a Rectangular Block',
        paragraphs: [
          'A heavy concrete brick has constant weight F regardless of how you lay it on sand. However, standing it upright on its SMALLEST face concentrates the force over a tiny area and produces MAXIMUM pressure, sinking deep into the sand.',
          'Laying the same brick flat on its LARGEST face spreads its weight across a wide area and produces MINIMUM pressure, leaving only a shallow mark.'
        ],
      },
      {
        heading: 'Everyday Applications: High vs Low Pressure',
        paragraphs: [
          'Engineers deliberately raise pressure whenever they want to cut, pierce, or hammer: razor blades, sewing needles, drawing pins, and football studs all have narrow contact tips so even a modest force creates enormous pressure.',
          'Conversely, they lower pressure to prevent sinking or damage: heavy tractors wear wide tyres on muddy farms, camels possess broad padded feet to cross desert sand, and skyscrapers stand on wide concrete foundations.'
        ],
        bullets: [
          '1 kPa (kilopascal) = 1,000 Pa; 1 MPa = 1,000,000 Pa.',
          'Be careful: dividing cm² by 100 instead of 10,000 is the #1 exam mistake in pressure problems.',
        ],
      },
    ],
    typesList: [
      { name: 'High-Pressure Tools', description: 'Very small contact area concentrates force to cut or pierce.', example: 'Knives, needles, nails, axes, stiletto heels' },
      { name: 'Low-Pressure Designs', description: 'Large contact area distributes weight to prevent sinking.', example: 'Wide foundations, caterpillar tracks, tractor tyres, camel feet' },
    ],
    characteristics: [
      'Pressure increases when force increases or when contact area decreases.',
      'SI unit is pascal (Pa) = N/m².',
      'Pressure is a scalar quantity.',
      'Solid pressure transmits directly in the direction of the applied force.',
      '1 m² equals 10,000 cm² (10⁴ cm²).',
    ],
    advantages: [
      'Tiny cutting edges allow fast slicing and piercing with little human effort.',
      'Wide tyres and foundations safely support massive vehicles and tall buildings on soft soil.',
      'P = F / A gives simple, exact calculations for structural engineering.',
    ],
    disadvantages: [
      'Stiletto heels damage wooden floors by exerting higher pressure than an elephant’s broad foot.',
      'Narrow bicycle tyres sink rapidly into loose sand compared to wide off-road tyres.',
      'High-pressure edges wear down and blunt quickly with use.',
    ],
    table: {
      title: 'High Pressure vs Low Pressure Applications',
      headers: ['Goal', 'Area Change', 'Pressure Effect', 'Everyday Examples'],
      rows: [
        ['Cutting / Piercing', 'Very small area', 'Very high pressure', 'Knife edge, needle tip, nail point'],
        ['Prevent sinking', 'Very large area', 'Very low pressure', 'Camel feet, wide tyres, house foundation'],
        ['Brick flat vs upright', 'Largest face vs smallest face', 'Minimum vs maximum P', 'Resting a rectangular block on soft sand'],
      ],
    },
    diagram: {
      title: 'Same Force, Different Contact Area',
      ascii:
`   Upright (small A)          Flat (large A)
       +---+               +---------------+
       | W |               |       W       |
       |   |               +---------------+
       +---+              Shallow mark (Low P)
   Deep sink (High P)
   P_max = W / A_min       P_min = W / A_max`,
      description: 'The same block weight W digs deeply when placed on its narrowest face (high pressure) but rests lightly when laid on its widest face (low pressure).',
    },
    workedExamples: [
      {
        problem: 'A box weighing 600 N rests on a floor area of 0.3 m². Calculate the pressure it exerts.',
        steps: [
          'Formula: P = F / A.',
          'Substitute: P = 600 N / 0.3 m² = 2,000 Pa (or 2 kPa).',
        ],
        answer: '2,000 Pa (2 kPa).',
      },
      {
        problem: 'A drawing pin pushes into a board with a force of 20 N. If the tip area is 0.0005 m², calculate the pressure at the tip.',
        steps: [
          'P = F / A = 20 / 0.0005.',
          'Multiply top and bottom by 10,000: 200,000 / 5 = 40,000 Pa.',
        ],
        answer: '40,000 Pa (40 kPa).',
      },
      {
        problem: 'A rectangular brick of weight 30 N measures 20 cm × 10 cm × 5 cm. Find (a) maximum pressure and (b) minimum pressure it can exert.',
        steps: [
          'Smallest face area = 10 × 5 = 50 cm² = 50 ÷ 10,000 = 0.005 m².',
          '(a) P_max = 30 / 0.005 = 6,000 Pa.',
          'Largest face area = 20 × 10 = 200 cm² = 200 ÷ 10,000 = 0.02 m².',
          '(b) P_min = 30 / 0.02 = 1,500 Pa.',
        ],
        answer: '(a) 6,000 Pa (maximum); (b) 1,500 Pa (minimum).',
      },
    ],
    keyPoints: [
      'P = F / A; SI unit is pascal (Pa = N/m²).',
      '1 m² = 10,000 cm² — always convert before finding pascals.',
      'Smallest area gives maximum pressure; largest area gives minimum pressure.',
      'Sharpening tools lowers area and increases pressure.',
    ],
    topicSummary: 'Solid pressure measures how concentrated a force is on a surface (P = F / A). Shrinking contact area boosts pressure for cutting and piercing, while widening area spreads weight safely across soft ground.',
    practiceQuestions: [
      { question: 'Define pressure and state its SI unit.', answer: 'Pressure is the normal force acting per unit surface area (P = F / A). Its SI unit is the pascal (Pa), equal to 1 N/m².' },
      { question: 'Why is a sharp knife better for cutting bread than a blunt knife?', answer: 'A sharp edge has a much smaller contact area, so the same pushing force produces much higher pressure to slice through easily.' },
      { question: 'Why do heavy tractors have very wide tyres?', answer: 'Wide tyres increase the contact area with soft farm mud, reducing pressure so the tractor does not sink.' },
      { question: 'A crate weighs 480 N and covers an area of 0.4 m². Calculate the pressure on the floor.', answer: 'P = 480 / 0.4 = 1,200 Pa.' },
      { question: 'Convert an area of 250 cm² into square metres (m²).', answer: '250 ÷ 10,000 = 0.025 m².' },
      { question: 'A girl exerts a pressure of 25,000 Pa on a total shoe area of 0.02 m². What is her weight?', answer: 'F = P × A = 25,000 × 0.02 = 500 N.' },
    ],
  },
  {
    id: 'jss2-physics-t2-s3',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'physics',
    order: 3,
    title: 'Pressure in Liquids (P = hρg)',
    summary: 'Calculate hydrostatic pressure with P = hρg, understand Pascal’s principle in hydraulic lifts, and see why dams thicken toward the base.',
    readMinutes: 12,
    notes: [
      'Liquid pressure increases with depth h, liquid density ρ, and gravitational strength g: P = hρg.',
      'Liquid pressure acts equally in all directions at a given depth.',
      'It does NOT depend on the shape or width of the container.',
      'Dams are built much thicker at the bottom to withstand higher water pressure at great depth.',
      'Hydraulic presses and car brakes multiply force using Pascal’s principle: pressure transmits equally through an enclosed fluid.',
    ],
    introduction:
      'If you dive deep to the bottom of a swimming pool, your ears begin to ache from the weight of the water above you. Unlike solids that only press straight down, liquids push outward, upward, and downward at the same time—and engineers harness that property inside car brakes and hydraulic jacks.',
    definitions: [
      { term: 'Hydrostatic Pressure', meaning: 'Pressure exerted by a stationary liquid solely due to the weight of the liquid column above a point.' },
      { term: 'Density (ρ)', meaning: 'Mass per unit volume of a substance, measured in kg/m³ (water ρ = 1,000 kg/m³).' },
      { term: 'Pascal’s Principle', meaning: 'Pressure applied to an enclosed, incompressible liquid is transmitted equally and undiminished to every part of the liquid.' },
      { term: 'Hydraulic Machine', meaning: 'A device (such as a car brake or hydraulic press) that uses confined liquid to multiply an input force.' },
    ],
    formulas: [
      { label: 'Liquid pressure', expression: 'P = h × ρ × g', notes: 'h = depth (m), ρ = density (kg/m³), g ≈ 10 N/kg, P in Pa.' },
      { label: 'Hydraulic force multiplier', expression: 'F₁ / A₁ = F₂ / A₂', notes: 'Small force F₁ on small area A₁ creates large lifting force F₂ on wide area A₂.' },
      { label: 'Total pressure under water', expression: 'P_total = P_atm + hρg', notes: 'Includes atmospheric pressure pushing down on the open liquid surface.' },
    ],
    sections: [
      {
        heading: 'Three Classic Liquid Pressure Rules',
        paragraphs: [
          'Poke three identical holes down the side of a tall water bottle. The lowest hole fires the strongest, farthest jet because it sits at the greatest depth h and feels the highest pressure. At any single depth, water squirts with equal strength sideways, upward, and downward.',
          'Pour water into connected tubes of completely different shapes (wide, thin, slanted, coiled): the water settles at the exact same horizontal level in every tube because pressure depends strictly on depth h, density ρ, and g—never on container shape.'
        ],
      },
      {
        heading: 'Dams and Hydraulic Lifts',
        paragraphs: [
          'Hydroelectric dams like Kainji Dam are narrow at the crest and hugely thick at the base because water pressure grows steadily with depth. Building a thick wall uniformly to the top would waste concrete.',
          'In a garage hydraulic lift, pushing gently on a small piston raises the fluid pressure everywhere equally. When that same pressure pushes upward beneath a piston 50 times wider, the output force is multiplied 50 times—easily hoisting an entire car.'
        ],
      },
    ],
    typesList: [
      { name: 'Spouting Can Demo', description: 'Bottom jet travels furthest horizontally, proving P increases with depth h.', example: 'Tall plastic bottle with holes at 5 cm, 10 cm, and 15 cm depths' },
      { name: 'Communicating Vessels', description: 'Interconnected tubes show equal liquid level regardless of shape.', example: 'Water supply towers feeding entire towns through pipes' },
      { name: 'Hydraulic Press / Jack', description: 'Uses F₁/A₁ = F₂/A₂ to multiply a modest push into a giant lift force.', example: 'Car braking system and garage lift platforms' },
    ],
    characteristics: [
      'Liquid pressure depends ONLY on h, ρ, and g (not container shape or cross-section).',
      'Acts equally in all directions at a fixed depth.',
      'Dense liquids (e.g., mercury, 13,600 kg/m³) produce far higher pressure than water (1,000 kg/m³) at equal depth.',
      'Liquids are virtually incompressible, making them ideal for hydraulic systems.',
      'Seawater exerts slightly more pressure than freshwater at the same depth due to dissolved salt.',
    ],
    advantages: [
      'Hydraulic brakes transmit pedal force smoothly to all four wheels at once.',
      'Overhead water towers provide natural gravity pressure without constant pumping.',
      'P = hρg allows precise thickness calculations for submarines and dams.',
    ],
    disadvantages: [
      'Air bubbles trapped inside brake fluid ruin hydraulic action because gases compress easily.',
      'Extreme deep-sea pressure can crush ordinary steel hulls.',
      'Leaks in fluid pipes cause instant loss of system pressure.',
    ],
    table: {
      title: 'Pressure in Solids vs Liquids',
      headers: ['Property', 'Solid Pressure', 'Liquid Pressure'],
      rows: [
        ['Formula', 'P = F / A', 'P = h × ρ × g'],
        ['Direction', 'Mainly along applied force', 'Equally in all directions at a given depth'],
        ['Depends on shape?', 'Depends on contact area', 'Independent of container shape'],
        ['Main application', 'Knives, nails, foundations', 'Dams, water towers, hydraulic brakes'],
      ],
    },
    diagram: {
      title: 'Spouting Bottle & Hydraulic Lift',
      ascii:
`   Spouting Bottle              Hydraulic Lift
   |   |  (top: weak jet)    F1=20N          F2=?
   |   |-->                    v       +-------------+
   |   |------> (mid)         | |      |    Car      |
   |   |----------> (base)    + +======+-------------+
   +---+  (max depth h)     A1=0.01m²    A2=0.5m²
                             P is identical throughout!`,
      description: 'Water pressure grows with depth so the bottom jet shoots farthest; in the hydraulic lift, equal fluid pressure across A₂ multiplies the lifting force 50 times.',
    },
    workedExamples: [
      {
        problem: 'Calculate the water pressure at the bottom of a swimming pool 3 m deep. (Density of water ρ = 1,000 kg/m³, g = 10 N/kg).',
        steps: [
          'Formula: P = h × ρ × g.',
          'Substitute: P = 3 × 1,000 × 10 = 30,000 Pa.',
        ],
        answer: '30,000 Pa (30 kPa).',
      },
      {
        problem: 'Find the pressure exerted by a column of mercury 0.76 m tall. (ρ_mercury = 13,600 kg/m³, g = 10 N/kg).',
        steps: [
          'P = h × ρ × g = 0.76 × 13,600 × 10.',
          'Compute: 7.6 × 13,600 = 103,360 Pa.',
        ],
        answer: '103,360 Pa (≈ 103.4 kPa, close to standard atmospheric pressure).',
      },
      {
        problem: 'In a hydraulic press, a force of 40 N pushes down on a small piston of area 0.02 m². What upward force appears on a large piston of area 0.5 m²?',
        steps: [
          'Apply Pascal’s principle: F₁ / A₁ = F₂ / A₂.',
          'Pressure P = 40 / 0.02 = 2,000 Pa.',
          'Output force F₂ = P × A₂ = 2,000 × 0.5 = 1,000 N.',
        ],
        answer: '1,000 N.',
      },
    ],
    keyPoints: [
      'Liquid pressure: P = h × ρ × g (depth in m, density in kg/m³).',
      'At equal depth, pressure acts equally in all directions and ignores container shape.',
      'Dams thicken toward the bottom because water pressure rises with depth.',
      'Hydraulics multiply force via F₁/A₁ = F₂/A₂ using incompressible fluids.',
    ],
    topicSummary: 'Liquid pressure rises linearly with depth and liquid density (P = hρg) and acts equally in all directions. This underpins dam engineering, town water towers, and force-multiplying hydraulic machines.',
    practiceQuestions: [
      { question: 'Write the formula for pressure in a liquid and explain each symbol.', answer: 'P = hρg, where P is pressure (Pa), h is vertical depth (m), ρ is liquid density (kg/m³), and g is gravitational field strength (N/kg).' },
      { question: 'Why is the base of a hydroelectric dam built much thicker than the top?', answer: 'Because water pressure increases with depth (P = hρg), so the lower wall must resist a much greater outward force.' },
      { question: 'Calculate the pressure 5 m below the surface of a freshwater lake (ρ = 1,000 kg/m³, g = 10 N/kg).', answer: 'P = 5 × 1,000 × 10 = 50,000 Pa (50 kPa).' },
      { question: 'Does a wide lake exert more pressure at 2 m depth than a narrow vertical pipe filled to 2 m depth? Explain.', answer: 'No. Liquid pressure depends only on depth, density, and gravity—not on container width or volume.' },
      { question: 'State Pascal’s principle.', answer: 'Pressure applied to any point of an enclosed, incompressible fluid is transmitted equally throughout the entire fluid.' },
      { question: 'A hydraulic jack has piston areas 0.01 m² and 0.4 m². If 25 N pushes on the small piston, what load can the large piston lift?', answer: 'P = 25 / 0.01 = 2,500 Pa. F₂ = 2,500 × 0.4 = 1,000 N.' },
    ],
  },
  {
    id: 'jss2-physics-t2-s4',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'physics',
    order: 4,
    title: 'Atmospheric Pressure & Uses',
    summary: 'Explore the weight of Earth’s air blanket, how barometers measure atmospheric pressure, and how straws, siphons, and suction cups work.',
    readMinutes: 11,
    notes: [
      'Atmospheric pressure is caused by the weight of the thick layer of air pushing down on Earth’s surface.',
      'Standard atmospheric pressure at sea level is ≈ 101,325 Pa (about 10⁵ Pa or 760 mmHg).',
      'Atmospheric pressure decreases with increasing altitude because there is less air above you.',
      'Barometers (mercury or aneroid) measure atmospheric pressure; falling pressure often signals coming rain/storms.',
      'Drinking straws, rubber suckers, syringes, and siphons all work because outside air pushes fluid from high pressure to lower pressure.',
    ],
    introduction:
      'You live at the bottom of an ocean of air dozens of kilometres deep. Every square metre of your desk carries roughly 10 tonnes of air pushing down on it! You do not feel crushed only because air and fluids inside your body push outward with equal pressure.',
    definitions: [
      { term: 'Atmospheric Pressure', meaning: 'The pressure exerted in all directions by the weight of the column of air surrounding the Earth.' },
      { term: 'Barometer', meaning: 'An instrument used to measure atmospheric pressure (e.g., mercury barometer or aneroid barometer).' },
      { term: 'Siphon', meaning: 'A bent tube used to transfer liquid from a higher container over a barrier into a lower container using atmospheric pressure.' },
      { term: 'Vacuum', meaning: 'A space completely empty of matter (zero air pressure).' },
    ],
    formulas: [
      { label: 'Sea-level pressure', expression: 'P_atm ≈ 101,325 Pa ≈ 760 mmHg', notes: 'Equals a 0.76 m vertical column of mercury (or about 10.3 m of water).' },
      { label: 'Crushing force on a surface', expression: 'F = P_atm × A', notes: 'Atmospheric pressure creates enormous total force even across modest areas.' },
      { label: 'Pressure vs mercury height', expression: 'P = h × 13,600 × 9.8', notes: 'Used to convert barometer height readings in metres to pascals.' },
    ],
    sections: [
      {
        heading: 'Classic Demonstrations of Air Pressure',
        paragraphs: [
          'In the collapsing can experiment, boiling a little water inside an open tin pushes the air out and fills it with steam. Sealing the cap and pouring cold water over it condenses the steam instantly, creating a partial vacuum inside. Unbalanced outside air pressure then crushes the metal can flat.',
          'Another classic demo uses a glass filled with water and covered with a stiff card: turning it upside down keeps the water inside because upward atmospheric pressure on the card exceeds the downward water pressure.'
        ],
      },
      {
        heading: 'Everyday Devices Powered by Air Pressure',
        paragraphs: [
          'When you sip juice through a straw, you do NOT "pull" the juice up directly. Sucking removes air from inside the straw, dropping its internal pressure below atmospheric pressure; the higher outside air pressing down on the juice surface pushes the drink up into your mouth.',
          'Rubber suction cups stick to smooth tiles once you squeeze out the trapped air inside. Syringes, lift pumps, bicycle pumps, and fuel siphons all rely on the same high-to-low pressure push.'
        ],
      },
    ],
    typesList: [
      { name: 'Mercury Barometer', description: 'Vertical mercury column ≈ 760 mm tall held up by outside air pressure.', example: 'Standard laboratory reference barometer' },
      { name: 'Aneroid Barometer', description: 'Portable metal capsule with no liquid that flexes as air pressure shifts.', example: 'Weather stations and aircraft altimeters' },
      { name: 'Drinking Straw / Syringe', description: 'Lowers internal pressure so outside air pushes liquid upward.', example: 'Drawing medicine into a clinic syringe' },
      { name: 'Siphon', description: 'Continuously transfers liquid from a higher tank to a lower one over a rim.', example: 'Draining an aquarium or water drum' },
    ],
    characteristics: [
      'Acts equally in all directions around us.',
      'Highest at sea level (~101 kPa) and decreases steadily up mountains.',
      'Water cannot be lifted higher than ~10 m by atmospheric pressure alone (reason deep borehole pumps are submerged).',
      'Falling barometer readings warn of approaching storms; rising steady readings signal fair weather.',
      'A barometer works even if its glass tube is tilted—the VERTICAL height stays 760 mm.',
    ],
    advantages: [
      'Enables simple everyday tools like syringes, straws, suction hooks, and siphons.',
      'Supports weather forecasting and aircraft altitude measurement (altimeters).',
      'Allows human lungs to breathe in air by expanding the chest cavity to drop internal pressure.',
    ],
    disadvantages: [
      'At high altitudes, thinner lower-pressure air causes nosebleeds and breathing difficulty.',
      'Water boils below 100 °C on high mountains, slowing down cooking.',
      'Limits simple surface suction pumps to depths less than about 10 m.',
    ],
    table: {
      title: 'Mercury Barometer vs Aneroid Barometer',
      headers: ['Feature', 'Mercury Barometer', 'Aneroid Barometer'],
      rows: [
        ['Uses liquid?', 'Yes (toxic mercury)', 'No (sealed empty metal box)'],
        ['Portability', 'Heavy, fragile, kept fixed', 'Light, compact, easily carried'],
        ['Reading format', 'Vertical column height (mmHg)', 'Pointer on a circular dial'],
        ['Main use', 'Reference lab calibration', 'Home weather & aircraft altimeters'],
      ],
    },
    diagram: {
      title: 'Simple Mercury Barometer & Straw Principle',
      ascii:
`   Mercury Barometer                Drinking Straw
       +---+  Vacuum (0 Pa)         Suck -> low P inside
       |   |                               | |
       |███|  h = 760 mm                   |▲| juice pushed
   P_atm ↓ |                   P_atm ↓     |▲| up by air
   [===███===]  Mercury        [===~~~~~~~=====] Juice`,
      description: 'Atmospheric pressure balances a 760 mm vertical mercury column inside a barometer and pushes liquid up a straw whenever internal pressure drops.',
    },
    workedExamples: [
      {
        problem: 'If atmospheric pressure is 100,000 Pa, find the total inward air force pushing against one face of a window measuring 1.5 m × 0.8 m.',
        steps: [
          'Area of window A = 1.5 × 0.8 = 1.2 m².',
          'Force F = P × A = 100,000 × 1.2 = 120,000 N.',
          '(The window does not shatter because air presses outward with an equal 120,000 N on the other side!)',
        ],
        answer: '120,000 N.',
      },
      {
        problem: 'Why is mercury (ρ = 13,600 kg/m³) preferred over water (ρ = 1,000 kg/m³) in a liquid barometer?',
        steps: [
          'A barometer height is inversely proportional to liquid density (P = hρg).',
          'Water would require a tube about 13.6 times taller than mercury: 0.76 m × 13.6 ≈ 10.3 m tall.',
          'Mercury needs only a convenient 0.76 m (76 cm) glass tube.',
        ],
        answer: 'Mercury is very dense, so a compact 76 cm tube balances atmospheric pressure instead of an impractical 10.3 m water tube.',
      },
      {
        problem: 'At sea level a barometer reads 760 mmHg. Explain what happens when it is carried to the top of a tall mountain.',
        steps: [
          'Higher altitude means a shorter, lighter column of air above the barometer.',
          'Atmospheric pressure decreases, so it supports a shorter mercury column.',
          'The reading drops below 760 mmHg (e.g., ~650 mmHg).',
        ],
        answer: 'The mercury level falls below 760 mmHg because air pressure decreases with altitude.',
      },
    ],
    keyPoints: [
      'Sea-level P_atm ≈ 101,325 Pa ≈ 760 mmHg (≈ 10.3 m of water).',
      'Pressure drops with increasing altitude.',
      'Straws, syringes, suction cups, and siphons work by outside air pushing from high to low pressure.',
      'Aneroid barometers are portable and liquid-free; falling pressure signals rain.',
    ],
    topicSummary: 'Atmospheric pressure is the everyday force created by the weight of Earth’s air layer. It powers breathing, straws, syringes, and siphons, is measured by mercury or aneroid barometers, and drops with altitude.',
    practiceQuestions: [
      { question: 'What causes atmospheric pressure?', answer: 'The weight of the thick blanket of air surrounding the Earth pushing downward and outward in all directions.' },
      { question: 'State the approximate value of standard atmospheric pressure at sea level in Pa and mmHg.', answer: 'Approximately 101,325 Pa (about 10⁵ Pa) or 760 mmHg.' },
      { question: 'Explain how liquid rises inside a drinking straw when you sip.', answer: 'Sucking lowers the air pressure inside the straw below atmospheric pressure; the higher outside air pressing on the drink surface pushes the liquid upward into the straw.' },
      { question: 'Why does a metal can collapse when steam inside it cools and condenses after sealing?', answer: 'Condensing steam leaves a partial vacuum inside; the much greater external atmospheric pressure crushes the can inward.' },
      { question: 'Give two advantages of an aneroid barometer over a mercury barometer.', answer: 'It contains no toxic mercury and is compact, lightweight, and portable.' },
      { question: 'How does atmospheric pressure change as you climb a high mountain?', answer: 'It decreases because there is a shorter, less dense column of air pressing down from above.' },
    ],
  },
  {
    id: 'jss2-physics-t2-s5',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'physics',
    order: 5,
    title: 'Thermal Expansion of Solids/Liquids',
    summary: 'Explain why heated metals and liquids expand, calculate linear expansion basics, and describe expansion gaps, bimetallic strips, and water’s anomaly.',
    readMinutes: 12,
    notes: [
      'Most solids, liquids, and gases expand when heated and contract when cooled because particles vibrate faster and push farther apart.',
      'For equal heating: gases expand most, liquids expand moderately, and solids expand least.',
      'Expansion gaps in railway tracks, bridges, and sagging power lines prevent buckling or snapping.',
      'Bimetallic strips bend toward the metal with the lower expansion rate when heated (used in thermostats and fire alarms).',
      'Anomalous expansion of water: water contracts when cooled down to 4 °C, then expands between 4 °C and 0 °C—so ice floats on water.',
    ],
    introduction:
      'Have you ever seen gaps left between concrete slabs on a bridge or heard corrugated zinc roofing creak loudly on a hot afternoon? Heat makes atoms vibrate more vigorously, pushing structures slightly larger. Designing for thermal expansion prevents buckled tracks, burst pipes, and snapped cables.',
    definitions: [
      { term: 'Thermal Expansion', meaning: 'The increase in length, area, or volume of a substance when its temperature rises.' },
      { term: 'Linear Expansivity (α)', meaning: 'The fractional increase in length of a solid per unit length per kelvin (or °C) temperature rise.' },
      { term: 'Bimetallic Strip', meaning: 'Two different metal strips (such as brass and iron) riveted together tightly so they bend when heated or cooled.' },
      { term: 'Anomalous Expansion of Water', meaning: 'The unusual behaviour where water expands instead of contracting as it cools from 4 °C down to 0 °C.' },
    ],
    formulas: [
      { label: 'Increase in length', expression: 'ΔL = α × L₀ × Δθ', notes: 'L₀ = original length, α = linear expansivity (K⁻¹), Δθ = temperature rise (°C or K).' },
      { label: 'New length', expression: 'L = L₀ + ΔL', notes: 'Add expansion ΔL to the original starting length.' },
      { label: 'Temperature change', expression: 'Δθ = θ_final - θ_initial', notes: 'Measured identically in °C or K.' },
    ],
    sections: [
      {
        heading: 'Preventing Damage & Useful Applications',
        paragraphs: [
          'Without small gaps between railway steel rails, hot tropical sun would cause them to buckle sideways and derail trains. Overhead telephone and power lines are intentionally hung slightly slack in warm weather so they do not snap when they contract on cold nights.',
          'Thermal expansion is also put to good use: hot metal tyres are fitted tightly onto wooden or iron wheels by shrinking on cooling, glass lids loosen under warm tap water, and liquid-in-glass thermometers measure temperature by mercury or alcohol expanding up a narrow tube.'
        ],
      },
      {
        heading: 'The Bimetallic Strip and Water’s Unusual 4 °C Rule',
        paragraphs: [
          'Brass expands nearly twice as much as iron for the same temperature rise. When riveted together in a bimetallic strip and heated, brass grows longer than iron, forcing the strip to curve with brass on the outside—automatically switching electric irons and kettles off inside a thermostat.',
          'Water is famous for breaking the normal cooling rule. Below 4 °C, water molecules form open hydrogen-bonded cages that take up MORE space. Consequently, water is densest at 4 °C, and ice floats at 0 °C—insulating the liquid water below so fish survive winter freezes.'
        ],
      },
    ],
    typesList: [
      { name: 'Linear Expansion', description: 'Increase in length of a rod, wire, or rail when heated.', example: 'Steel railway track growing longer in midday sun' },
      { name: 'Volume (Cubical) Expansion', description: 'Increase in 3D volume of liquids, solids, or gases.', example: 'Mercury rising inside a clinical thermometer stem' },
      { name: 'Bimetallic Thermostat', description: 'Differential expansion of two metals bends a strip to break/make circuits.', example: 'Automatic cut-off inside an electric pressing iron' },
      { name: 'Anomalous Water Expansion', description: 'Water expands from 4 °C down to 0 °C; maximum density at 4 °C.', example: 'Frozen lake ice floating on top of liquid water' },
    ],
    characteristics: [
      'Expansion order for equal temperature rise: gases > liquids > solids.',
      'Substances return to original size upon cooling back to starting temperature (reversible physical change).',
      'Different metals expand at different rates (brass > aluminium > copper > iron > steel).',
      'Water has maximum density (1,000 kg/m³) at 4 °C.',
      'Mass stays unchanged during expansion, so density decreases slightly when heated.',
    ],
    advantages: [
      'Enables thermostats, fire alarms, liquid thermometers, and shrink-fit metal joints.',
      'Opening jammed metal jar lids under hot water uses differential expansion.',
      'Floating ice protects aquatic life beneath frozen ponds.',
    ],
    disadvantages: [
      'Cracks thick glass tumblers if boiling water is poured in rapidly (uneven expansion).',
      'Buckles bridges, roads, and railway tracks if expansion gaps are omitted.',
      'Freezing water expands and bursts exposed household water pipes.',
    ],
    table: {
      title: 'Thermal Expansion Across States of Matter',
      headers: ['State', 'Expansion Size', 'Everyday Consequence / Example'],
      rows: [
        ['Solids', 'Smallest (barely visible)', 'Gaps in bridges/rails; bimetallic strips in irons'],
        ['Liquids', 'Moderate (greater than solids)', 'Mercury/alcohol rising inside thermometers'],
        ['Gases', 'Largest', 'Hot-air balloons rising; car tyres heating up'],
        ['Water (0–4 °C)', 'Expands on cooling (anomalous)', 'Ice floats; aquatic life survives under ice'],
      ],
    },
    diagram: {
      title: 'Bimetallic Strip (Brass on Top, Iron on Bottom)',
      ascii:
`   Room Temp (flat):     [====== Brass ======]
                         [------ Iron  ------]

   Heated (curves down):  ___---^^^^---___   (Brass longer: outside)
                         (--- Iron shorter: inside ---)`,
      description: 'Because brass expands faster than iron when heated, the strip bends toward the iron side, breaking an electrical contact in thermostats.',
    },
    workedExamples: [
      {
        problem: 'A steel rail is 20 m long at 15 °C. Calculate its increase in length when heated to 45 °C. (α_steel = 0.000012 /°C).',
        steps: [
          'Temperature rise Δθ = 45 − 15 = 30 °C.',
          'Formula: ΔL = α × L₀ × Δθ = 0.000012 × 20 × 30.',
          'Compute: ΔL = 0.0072 m (or 7.2 mm).',
        ],
        answer: '0.0072 m (7.2 mm).',
      },
      {
        problem: 'Why do power lines droop more in the hot afternoon than early in the cold morning?',
        steps: [
          'Higher midday temperatures cause the metal cables to expand and grow longer.',
          'Longer wire between fixed poles sags closer to the ground.',
          'Overnight cooling contracts the wire taut again.',
        ],
        answer: 'Midday heat expands the metal wires so they lengthen and sag; leaving slack prevents them snapping during cold-night contraction.',
      },
      {
        problem: 'Why does a thick glass cup often crack when boiling water is poured straight into it?',
        steps: [
          'Glass is a poor conductor of heat.',
          'The inside wall heats up and expands rapidly while the outer wall stays cool and unchanged.',
          'This uneven expansion creates large internal stress that cracks the glass.',
        ],
        answer: 'Uneven expansion between the hot inner glass surface and cool outer surface creates cracking stress.',
      },
    ],
    keyPoints: [
      'Gases expand most, liquids moderately, solids least for the same heating.',
      'Expansion formula: ΔL = α L₀ Δθ.',
      'Gaps in bridges/rails, slack wires, and thermostats all manage or apply expansion.',
      'Water expands from 4 °C to 0 °C (densest at 4 °C), allowing ice to float.',
    ],
    topicSummary: 'Heating increases particle vibrations, causing solids, liquids, and gases to expand. Builders prevent damage with expansion gaps and slack cables, while thermostats and thermometers harness differential expansion usefully.',
    practiceQuestions: [
      { question: 'Why are small gaps left between adjacent steel railway tracks?', answer: 'To allow room for the steel rails to expand in hot weather without buckling sideways and derailing trains.' },
      { question: 'Arrange solids, liquids, and gases in order of increasing thermal expansion.', answer: 'Solids (least) < Liquids < Gases (most).' },
      { question: 'What is a bimetallic strip and where is it used?', answer: 'Two different metals bonded together that bend when heated because they expand at different rates; used in thermostats (electric irons) and fire alarms.' },
      { question: 'What happens to the mass and density of an iron rod when it is heated?', answer: 'Its mass remains unchanged, while its volume increases slightly—so its density decreases slightly.' },
      { question: 'At what temperature does water reach its maximum density, and why is this important?', answer: 'At 4 °C. Water expands as it freezes to 0 °C, so ice floats on top of liquid water and insulates life underneath.' },
      { question: 'An aluminium rod of length 10 m is heated by 50 °C (α = 0.000024 /°C). Find its increase in length.', answer: 'ΔL = 0.000024 × 10 × 50 = 0.012 m (12 mm).' },
    ],
  },
  {
    id: 'jss2-physics-t2-s6',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'physics',
    order: 6,
    title: 'Heat Capacity & Cooling Curves',
    summary: 'Compute thermal energy using Q = mcΔθ, compare water’s high specific heat capacity with metals, and read flat plateaus on cooling curves.',
    readMinutes: 12,
    notes: [
      'Heat (thermal energy) flows naturally from a hotter body to a cooler body (SI unit: joule, J).',
      'Specific heat capacity (c) is the heat needed to raise 1 kg of a substance by 1 °C (unit: J/kg·°C).',
      'Formula: Q = m × c × Δθ (where Q is heat energy in J).',
      'Water has a very high specific heat capacity (~4,200 J/kg·°C), making it great for car radiators and coastal climate moderation.',
      'Flat horizontal plateaus on a cooling curve occur during phase changes (condensing/freezing) when temperature stays constant.',
    ],
    introduction:
      'Step barefoot onto beach sand and into ocean water on a sunny afternoon: the sand feels scorching hot while the water remains pleasantly cool, even though both received the same sunshine. That sharp contrast comes from specific heat capacity—a material’s built-in "resistance" to temperature change.',
    definitions: [
      { term: 'Specific Heat Capacity (c)', meaning: 'The quantity of heat energy required to raise the temperature of 1 kg of a substance by 1 °C (or 1 K).' },
      { term: 'Heat Capacity (C)', meaning: 'The quantity of heat required to raise the temperature of an entire object by 1 °C (C = m × c).' },
      { term: 'Cooling Curve', meaning: 'A graph of temperature against time showing how a cooling substance drops in temperature and pauses at phase changes.' },
      { term: 'Latent Heat', meaning: 'Heat released or absorbed during a change of state (melting/freezing or boiling/condensing) with NO change in temperature.' },
    ],
    formulas: [
      { label: 'Heat energy transferred', expression: 'Q = m × c × Δθ', notes: 'm in kg, c in J/kg·°C, Δθ = temperature change (°C or K), Q in J.' },
      { label: 'Heat capacity', expression: 'C = m × c', notes: 'Unit is J/°C (depends on the mass of the whole body).' },
      { label: 'Temperature rise', expression: 'Δθ = Q / (m × c)', notes: 'Materials with small c heat up very quickly for the same heat input.' },
    ],
    sections: [
      {
        heading: 'Why Water’s High Specific Heat Matters',
        paragraphs: [
          'Water takes roughly 4,200 J to warm 1 kg by just 1 °C—more than TEN times the heat needed for copper (~390 J/kg·°C). Because of this, metals heat up rapidly on a cooker and cool quickly afterward, while water stores enormous heat slowly and releases it slowly.',
          'Engineers exploit water’s high c in car engine cooling radiators and hot-water heating bottles. In coastal cities like Lagos or Port Harcourt, the sea absorbs daytime heat and releases it at night, keeping temperatures gentler than far inland.'
        ],
      },
      {
        heading: 'Interpreting a Cooling Curve',
        paragraphs: [
          'Plot temperature (y-axis) against time (x-axis) as melted wax cools down. At first the temperature falls steeply as the liquid loses heat to the room. Then the line goes FLAT (horizontal plateau) right at the freezing point—liquid is turning into solid wax, and releasing latent heat keeps the temperature steady until everything solidifies.',
          'Once completely solid, the curve slopes downward again until it flattens permanently at room temperature.'
        ],
      },
    ],
    typesList: [
      { name: 'Water (c ≈ 4,200 J/kg·°C)', description: 'Very high specific heat; warms and cools slowly.', example: 'Car engine coolants, sea-breeze climate moderation' },
      { name: 'Metals (c ≈ 390–900 J/kg·°C)', description: 'Low specific heat; warm and cool very fast.', example: 'Aluminium cooking pots and copper heating bases' },
      { name: 'Cooling Curve Slope', description: 'Single state losing sensible heat; temperature falls.', example: 'Warm tea cooling down on a kitchen table' },
      { name: 'Cooling Curve Plateau', description: 'Phase change (freezing/condensing); temperature holds constant.', example: 'Liquid candle wax solidifying into solid wax' },
    ],
    characteristics: [
      'Specific heat capacity c depends ONLY on the substance type, not its mass.',
      'Heat capacity C (= mc) depends on both substance and mass.',
      'Flat portions of cooling/heating curves always mark a change of state.',
      'Heat energy always flows from higher temperature to lower temperature.',
      'Temperature stays constant during melting, freezing, boiling, and condensing.',
    ],
    advantages: [
      'Allows exact calculation of kettle boiling energy and electricity costs.',
      'High c of water makes it an affordable, efficient industrial coolant.',
      'Cooling curves cleanly reveal pure substances’ exact freezing/melting points (sharp flat plateau).',
    ],
    disadvantages: [
      'Water’s high c means boiling a large pot of water takes considerable time and fuel.',
      'Impurities blur flat plateaus into sloping ranges on cooling curves.',
      'Ignoring heat lost to the surrounding air skews classroom experiments.',
    ],
    table: {
      title: 'Specific Heat Capacity of Common Materials',
      headers: ['Material', 'Approx. c (J/kg·°C)', 'Response to Heating'],
      rows: [
        ['Water', '4,200', 'Heats up & cools down very slowly'],
        ['Aluminium', '900', 'Warms quickly (good for saucepans)'],
        ['Iron / Steel', '460', 'Warms very fast'],
        ['Copper', '390', 'Warms extremely fast (ideal pot base)'],
      ],
    },
    diagram: {
      title: 'Cooling Curve of Molten Wax',
      ascii:
`Temp (°C)
  80 |\\
     | \\  Liquid cooling
  55 |  \\___________  <-- Freezing plateau (liquid + solid,
     |              \\     constant temp = freezing point)
     |               \\  Solid cooling
  25 |                \\___________  Room temp
     +-----------------------------> Time (min)`,
      description: 'The flat horizontal plateau occurs while the substance changes from liquid to solid; latent heat is released without dropping temperature.',
    },
    workedExamples: [
      {
        problem: 'How much heat energy is needed to raise the temperature of 2 kg of water from 25 °C to 75 °C? (c_water = 4,200 J/kg·°C).',
        steps: [
          'Find Δθ = 75 − 25 = 50 °C.',
          'Apply Q = m × c × Δθ = 2 × 4,200 × 50.',
          'Compute: Q = 420,000 J (or 420 kJ).',
        ],
        answer: '420,000 J (420 kJ).',
      },
      {
        problem: 'A 0.5 kg block of copper (c = 390 J/kg·°C) absorbs 7,800 J of heat. Calculate its temperature rise.',
        steps: [
          'Rearrange Q = mcΔθ to Δθ = Q / (m × c).',
          'Substitute: Δθ = 7,800 / (0.5 × 390) = 7,800 / 195.',
          'Compute: Δθ = 40 °C.',
        ],
        answer: '40 °C.',
      },
      {
        problem: 'Compare the heat needed to warm 1 kg of water and 1 kg of iron (c = 460 J/kg·°C) each by 10 °C.',
        steps: [
          'Water: Q = 1 × 4,200 × 10 = 42,000 J.',
          'Iron: Q = 1 × 460 × 10 = 4,600 J.',
          'Ratio: 42,000 / 4,600 ≈ 9.1 times more energy for water.',
        ],
        answer: 'Water needs 42,000 J; iron needs 4,600 J (over 9× less).',
      },
    ],
    keyPoints: [
      'Q = m × c × Δθ (SI unit of Q is joule, J).',
      'Water has a high c (4,200 J/kg·°C) — ideal coolant and climate moderator.',
      'Metals have low c — heat up and cool down rapidly.',
      'Horizontal plateaus on cooling curves represent phase changes at constant temperature.',
    ],
    topicSummary: 'Specific heat capacity measures how much heat is needed to warm 1 kg of a material by 1 °C. Using Q = mcΔθ quantifies heating energy, while cooling curves expose pure substances’ freezing points through flat phase-change plateaus.',
    practiceQuestions: [
      { question: 'Define specific heat capacity and state its SI unit.', answer: 'The heat energy required to raise the temperature of 1 kg of a substance by 1 °C (or 1 K). Its unit is J/kg·°C (or J/kg·K).' },
      { question: 'Calculate the heat required to warm 3 kg of water from 20 °C to 40 °C (c = 4,200 J/kg·°C).', answer: 'Q = 3 × 4,200 × (40 − 20) = 3 × 4,200 × 20 = 252,000 J (252 kJ).' },
      { question: 'Why is water widely used inside car engine radiators?', answer: 'Water has a very high specific heat capacity, so it absorbs large amounts of engine heat without boiling or rising rapidly in temperature.' },
      { question: 'Why does the temperature stop falling during the flat plateau of a cooling curve?', answer: 'Because the substance is changing state (e.g., freezing) and releasing latent heat to its surroundings instead of dropping in temperature.' },
      { question: 'Which cools faster after removing from a stove: 1 kg of copper or 1 kg of water? Why?', answer: 'Copper cools much faster because its specific heat capacity (~390 J/kg·°C) is over 10 times smaller than water’s (4,200 J/kg·°C).' },
      { question: 'Find the heat capacity of a 2 kg aluminium pot (c = 900 J/kg·°C).', answer: 'C = m × c = 2 × 900 = 1,800 J/°C.' },
    ],
  },
  {
    id: 'jss2-physics-t2-s7',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'physics',
    order: 7,
    title: 'Evaporation vs Boiling',
    summary: 'Contrast surface evaporation with throughout-liquid boiling, explain factors affecting evaporation, and understand evaporative cooling.',
    readMinutes: 10,
    notes: [
      'Both evaporation and boiling turn a liquid into a gas, yet they behave very differently.',
      'Evaporation happens slowly at the surface at ANY temperature below boiling; boiling happens rapidly throughout the liquid at a fixed boiling point.',
      'Factors speeding up evaporation: higher temperature, larger surface area, stronger wind/airflow, and lower humidity.',
      'Evaporation causes cooling because the fastest, highest-energy molecules escape first, lowering the average energy of the rest.',
      'Higher external pressure raises a liquid’s boiling point (pressure cookers); lower pressure lowers it (high mountains).',
    ],
    introduction:
      'A wet shirt hung on a sunny windy line dries within an hour without ever reaching 100 °C, whereas a kettle of water must hit 100 °C before bubbling violently. Both turn liquid water into vapour—knowing how they differ explains sweating, clay water pots, refrigerators, and pressure cookers.',
    definitions: [
      { term: 'Evaporation', meaning: 'The slow conversion of liquid into vapour taking place solely at the free surface at any temperature.' },
      { term: 'Boiling', meaning: 'The rapid conversion of liquid into vapour occurring throughout the entire liquid body at one fixed boiling point.' },
      { term: 'Boiling Point', meaning: 'The constant temperature at which a liquid’s vapour pressure equals external atmospheric pressure (100 °C for pure water at sea level).' },
      { term: 'Humidity', meaning: 'The amount of water vapour already present in the air.' },
    ],
    formulas: [
      { label: 'Pure water boiling point (1 atm)', expression: 'θ_b = 100 °C (373 K)', notes: 'Dissolved impurities (salt) raise boiling point; lower air pressure reduces it.' },
      { label: 'Cooling effect', expression: 'Fastest molecules escape ⇒ average KE drops ⇒ Temp drops', notes: 'Explains why sweat cools skin and clay pots keep drinking water cold.' },
    ],
    sections: [
      {
        heading: 'Four Factors That Speed Up Evaporation',
        paragraphs: [
          'Raising the liquid’s temperature gives more molecules enough kinetic energy to break free from surface attraction. Spreading wet clothes flat increases surface area so far more molecules face open air simultaneously.',
          'Wind blows away humid air hovering directly above the wet surface so fresh dry air can accept more vapour. Finally, dry low-humidity air absorbs vapour rapidly—which is why laundry dries much faster during the dry Harmattan than during heavy rainy season.'
        ],
      },
      {
        heading: 'Evaporative Cooling & Pressure Effects on Boiling',
        paragraphs: [
          'When sweat evaporates from your skin after football, the most energetic liquid molecules leave as vapour, stealing heat energy directly from your body and leaving you cooler. Clay water pots ("randa") stay refreshingly cool because water seeps through tiny pores and evaporates continuously from the outer wall.',
          'Inside a sealed pressure cooker, trapped steam raises the pressure above atmospheric level, pushing water’s boiling point above 100 °C (around 120 °C) so tough beans and meat cook in a fraction of the normal time.'
        ],
      },
    ],
    typesList: [
      { name: 'Surface Evaporation', description: 'Quiet, slow molecule escape from surface alone; cools liquid.', example: 'Puddle drying in morning sunshine; sweating after exercise' },
      { name: 'Bulk Boiling', description: 'Vigorous bubbling inside the entire liquid at a fixed boiling point.', example: 'Water boiling at 100 °C inside a kettle' },
      { name: 'Pressure Cooking', description: 'Raises pressure to elevate boiling point above 100 °C for faster cooking.', example: 'Sealed kitchen pressure cooker preparing beans' },
    ],
    characteristics: [
      'Evaporation occurs at any temperature; boiling occurs only at the boiling point.',
      'Evaporation produces no bubbles; boiling creates bubbles rising from the liquid interior.',
      'Evaporation produces cooling; boiling keeps temperature steady while heat is continuously supplied.',
      'Impurities like salt raise the boiling point of water above 100 °C.',
      'Higher altitude lowers atmospheric pressure and drops boiling point below 100 °C.',
    ],
    advantages: [
      'Natural sweating prevents dangerous human overheating.',
      'Evaporation powers drying of clothes, cocoa beans, stockfish, and salt harvesting.',
      'Refrigerators and air conditioners cycle volatile refrigerants using evaporative cooling.',
    ],
    disadvantages: [
      'High humidity slows drying and makes hot days feel sticky because sweat evaporates poorly.',
      'Unwanted evaporation shrinks reservoir water supplies during dry seasons.',
      'Lower boiling points at high mountain altitudes lengthen cooking times.',
    ],
    table: {
      title: 'Evaporation vs Boiling',
      headers: ['Feature', 'Evaporation', 'Boiling'],
      rows: [
        ['Where it occurs', 'Surface of the liquid only', 'Throughout the entire liquid'],
        ['Temperature', 'Any temperature below boiling', 'One fixed temperature (boiling point)'],
        ['Bubbles formed?', 'No bubbles', 'Yes, vigorous bubbles throughout'],
        ['Speed', 'Slow and quiet', 'Fast and noisy'],
        ['Cooling effect?', 'Yes (causes cooling)', 'No (external heat keeps T constant)'],
      ],
    },
    diagram: {
      title: 'Surface Escape (Evaporation) vs Bulk Bubbles (Boiling)',
      ascii:
`   EVAPORATION (any T)                 BOILING (fixed 100 °C)
     ^   ^     ^  (vapour)               ^  ^  ^  ^  ^ (steam)
   ~~~~~~~~~~~~~~~  surface            ~~~~~~~~~~~~~~~~ surface
   | .   .   .   |  (no bubbles)       |  o  O   o  O | (bubbles)
   |   .   .   . |                     | O  o   O   o |
   +-------------+                     +--------------+
                                            ^^^^ Heat`,
      description: 'Evaporation releases individual fast molecules quietly from the top layer; boiling produces rising bubbles of vapour right inside the heated liquid.',
    },
    workedExamples: [
      {
        problem: 'Explain why rubbing spirit (ethanol) feels noticeably cold on the back of your hand.',
        steps: [
          'Ethanol is volatile and evaporates rapidly at skin temperature.',
          'Its fastest molecules absorb latent heat directly from your skin to escape as vapour.',
          'Loss of heat lowers your skin temperature, producing a sharp cool sensation.',
        ],
        answer: 'Rapid evaporation of ethanol draws heat from the skin, causing evaporative cooling.',
      },
      {
        problem: 'Why do clothes dry much faster when spread out on a windy Harmattan afternoon than folded in a damp room?',
        steps: [
          'Spreading clothes increases exposed surface area.',
          'Wind carries water vapour away continually.',
          'Harmattan air has very low humidity, boosting evaporation speed.',
        ],
        answer: 'Greater surface area, moving air, and low humidity all speed up evaporation dramatically.',
      },
      {
        problem: 'Why does a pressure cooker cook dried beans faster than an open pot?',
        steps: [
          'Trapped steam raises internal pressure above 1 atm.',
          'Higher pressure lifts water’s boiling point above 100 °C (to ~120 °C).',
          'Food cooks at a higher temperature, speeding up chemical softening.',
        ],
        answer: 'Increased pressure raises water’s boiling point above 100 °C so food cooks faster at higher heat.',
      },
    ],
    keyPoints: [
      'Evaporation = surface only, any temp, slow, no bubbles, causes cooling.',
      'Boiling = whole liquid, fixed boiling point, fast, vigorous bubbles.',
      'Evaporation rises with higher temperature, larger area, wind, and lower humidity.',
      'Higher pressure raises boiling point; impurities also raise boiling point.',
    ],
    topicSummary: 'Evaporation turns liquid to vapour quietly at the surface at any temperature and produces cooling, whereas boiling converts the entire liquid rapidly at a fixed pressure-dependent boiling point.',
    practiceQuestions: [
      { question: 'State four differences between evaporation and boiling.', answer: 'Evaporation occurs only at the surface, at any temperature, slowly with no bubbles, and causes cooling; boiling occurs throughout the liquid, at a fixed boiling point, rapidly with bubbles.' },
      { question: 'List four factors that increase the rate of evaporation.', answer: 'Higher temperature, larger surface area, increased wind/airflow, and lower humidity.' },
      { question: 'Explain why sweating cools down your body after playing sports.', answer: 'As sweat evaporates, the highest-energy molecules escape first using heat drawn from the skin, lowering the body’s surface temperature.' },
      { question: 'How does a clay pot keep drinking water cooler than a glass bottle?', answer: 'Water seeps slowly through the porous clay wall and evaporates outside, continuously drawing heat away from the water inside.' },
      { question: 'What happens to the boiling point of pure water when table salt is dissolved in it?', answer: 'The boiling point rises above 100 °C.' },
      { question: 'Why does water boil below 100 °C on top of a tall mountain?', answer: 'Atmospheric pressure is lower at high altitude, so water’s vapour pressure matches it at a lower temperature.' },
    ],
  },
  {
    id: 'jss2-physics-t2-s8',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'physics',
    order: 8,
    title: 'Wave Basics (λ, f, v = fλ)',
    summary: 'Differentiate transverse and longitudinal waves, read wavelength and amplitude from diagrams, and calculate wave speed using v = fλ.',
    readMinutes: 12,
    notes: [
      'A wave transfers energy from one place to another without transferring matter permanently.',
      'Transverse waves vibrate perpendicular to travel direction (light, water ripples, rope waves).',
      'Longitudinal waves vibrate parallel to travel direction (sound, slinky compressions).',
      'Key terms: amplitude (A), wavelength (λ in m), frequency (f in Hz), period (T = 1/f in s).',
      'Wave equation: v = f × λ (speed in m/s = frequency in Hz × wavelength in m).',
    ],
    introduction:
      'Drop a pebble into a calm pond and ripples race outward to the edge—yet a floating leaf simply bobs up and down in place without riding across the water. Waves carry pure energy across space, powering everything from music and sunlight to mobile phone signals.',
    definitions: [
      { term: 'Wave', meaning: 'A disturbance that transfers energy from one point to another without net movement of the medium.' },
      { term: 'Wavelength (λ)', meaning: 'The horizontal distance between two consecutive crests, troughs, or compressions (unit: m).' },
      { term: 'Amplitude (A)', meaning: 'The maximum vertical displacement of a particle from its resting equilibrium line.' },
      { term: 'Frequency (f)', meaning: 'The number of complete wave cycles produced per second, measured in hertz (Hz).' },
      { term: 'Period (T)', meaning: 'The time taken to complete one full oscillation/wave cycle (T = 1/f, measured in s).' },
    ],
    formulas: [
      { label: 'Wave equation', expression: 'v = f × λ', notes: 'v = wave speed (m/s), f = frequency (Hz), λ = wavelength (m).' },
      { label: 'Frequency and period', expression: 'f = 1 / T   and   T = 1 / f', notes: 'If 1 wave takes 0.2 s, frequency f = 1 / 0.2 = 5 Hz.' },
      { label: 'Solving for wavelength', expression: 'λ = v / f', notes: 'For constant speed, doubling frequency halves wavelength.' },
      { label: 'Frequency from count', expression: 'f = number of cycles / time (s)', notes: 'Always divide by time in seconds to get Hz.' },
    ],
    sections: [
      {
        heading: 'Transverse vs Longitudinal Waves',
        paragraphs: [
          'Shake one end of a stretched skipping rope up and down: the wave travels horizontally forward while each piece of rope moves vertically at 90° to the wave. That is a transverse wave, marked by high crests and low troughs. Water ripples and ALL electromagnetic waves (light, radio, X-rays) are transverse.',
          'Push and pull a slinky spring forward and back along its length: pulses travel forward as tight compressions and spread-out rarefactions while coils move parallel to the wave travel. Sound travelling through air is the classic longitudinal wave.'
        ],
      },
      {
        heading: 'Mechanical vs Electromagnetic Waves',
        paragraphs: [
          'Mechanical waves (sound, water waves, seismic waves) strictly require a material medium (solid, liquid, or gas) to travel—sound cannot cross the vacuum of outer space. Electromagnetic waves (light, microwaves, radio) need NO medium and travel through vacuum at 3 × 10⁸ m/s.',
          'Keep amplitude and wavelength distinct: amplitude controls loudness (sound) or brightness/energy, whereas frequency/wavelength controls pitch (sound) or colour (light).'
        ],
      },
    ],
    typesList: [
      { name: 'Transverse Wave', description: 'Oscillations occur perpendicular (90°) to wave propagation.', example: 'Light waves, radio waves, ripples on a pond' },
      { name: 'Longitudinal Wave', description: 'Oscillations occur parallel to wave propagation (compressions & rarefactions).', example: 'Sound waves in air, ultrasound, slinky push-pull waves' },
      { name: 'Mechanical Wave', description: 'Needs matter (solid, liquid, or gas) to travel.', example: 'Sound waves and ocean waves' },
      { name: 'Electromagnetic Wave', description: 'Travels even through empty vacuum at speed of light.', example: 'Sunlight, radio signals, X-rays' },
    ],
    characteristics: [
      'Waves transfer energy without transporting matter along the wave path.',
      'Wave equation v = fλ applies to ALL wave types.',
      'Greater amplitude means greater energy carried by the wave.',
      '1 Hz means 1 complete wave passing a point each second.',
      'Period T and frequency f are reciprocals (f × T = 1).',
    ],
    advantages: [
      'Connects sound, water, seismic, and wireless communication waves under one simple law (v = fλ).',
      'Allows radio and Wi-Fi stations to transmit information at specific frequencies without colliding.',
      'Seismic waves help geologists study Earth’s deep interior.',
    ],
    disadvantages: [
      'Students often measure peak-to-trough height instead of rest-line-to-peak for amplitude.',
      'Forgetting to convert cm to m for λ yields speeds 100× too large.',
      'Sound cannot travel across a vacuum, limiting direct acoustic signalling in space.',
    ],
    table: {
      title: 'Transverse vs Longitudinal Waves',
      headers: ['Feature', 'Transverse Wave', 'Longitudinal Wave'],
      rows: [
        ['Vibration direction', 'Perpendicular (90°) to travel', 'Parallel to travel'],
        ['Distinct features', 'Crests and troughs', 'Compressions and rarefactions'],
        ['Can travel in vacuum?', 'EM waves yes; water/rope no', 'No (always needs a medium)'],
        ['Main examples', 'Light, radio, water ripples', 'Sound, ultrasound, seismic P-waves'],
      ],
    },
    diagram: {
      title: 'Labelled Transverse Wave',
      ascii:
`          <---- λ ---->
         ___           ___    Crest
        /   \\   A     /   \\
  -----+-----+-------+-----+-----+---- Rest line
              \\     /       \\   /
               \\___/         \\_/  Trough
   Amplitude A = height from rest line to crest
   Wavelength λ = distance from crest to next crest`,
      description: 'Amplitude measures vertical distance from the equilibrium line to a crest (or trough), while wavelength λ spans one full horizontal cycle from crest to next crest.',
    },
    workedExamples: [
      {
        problem: 'A water wave has a frequency of 4 Hz and a wavelength of 1.5 m. Calculate its speed.',
        steps: [
          'Formula: v = f × λ.',
          'Substitute: v = 4 Hz × 1.5 m = 6 m/s.',
        ],
        answer: '6 m/s.',
      },
      {
        problem: 'Sound travels through air at 340 m/s. Find the wavelength of a musical note with frequency 680 Hz.',
        steps: [
          'Rearrange v = fλ to λ = v / f.',
          'Substitute: λ = 340 / 680 = 0.5 m (50 cm).',
        ],
        answer: '0.5 m (50 cm).',
      },
      {
        problem: 'A buoy on the sea bobs up and down 15 times in 30 s. Calculate (a) its frequency and (b) its period.',
        steps: [
          '(a) Frequency f = cycles / time = 15 / 30 = 0.5 Hz.',
          '(b) Period T = 1 / f = 1 / 0.5 = 2 s.',
        ],
        answer: '(a) 0.5 Hz; (b) 2 s.',
      },
    ],
    keyPoints: [
      'Waves transfer energy without transferring matter.',
      'Transverse = perpendicular (light, water); Longitudinal = parallel (sound).',
      'Wave equation: v = f × λ (speed in m/s, f in Hz, λ in m).',
      'f = 1 / T; always measure amplitude from the rest line, NOT trough-to-crest.',
    ],
    topicSummary: 'Waves move energy across space as transverse crests/troughs or longitudinal compressions/rarefactions. The universal wave equation v = fλ links speed, frequency, and wavelength for sound, water, and light alike.',
    practiceQuestions: [
      { question: 'Define wavelength and amplitude of a transverse wave.', answer: 'Wavelength (λ) is the distance between two consecutive crests (or troughs). Amplitude (A) is the maximum displacement of a particle from its rest line.' },
      { question: 'State one major difference between a transverse wave and a longitudinal wave, with one example of each.', answer: 'In a transverse wave (e.g., light), vibrations are perpendicular to wave travel; in a longitudinal wave (e.g., sound), vibrations are parallel to wave travel.' },
      { question: 'Calculate the speed of a wave of frequency 25 Hz and wavelength 0.4 m.', answer: 'v = f × λ = 25 × 0.4 = 10 m/s.' },
      { question: 'A radio signal travels at 3 × 10⁸ m/s with frequency 1 × 10⁸ Hz (100 MHz). Find its wavelength.', answer: 'λ = v / f = (3 × 10⁸) / (1 × 10⁸) = 3 m.' },
      { question: 'A pendulum completes 40 swings in 20 s. Find its frequency and period.', answer: 'f = 40 / 20 = 2 Hz; T = 1 / 2 = 0.5 s.' },
      { question: 'Why can sunlight travel from the Sun to Earth, whereas sound from solar explosions cannot?', answer: 'Sunlight is an electromagnetic wave that needs no medium and crosses empty vacuum; sound is a mechanical wave that requires a material medium.' },
    ],
  },
];
