import type {LessonTopic} from '../../types';

export const PHY_JSS2_T1_TOPICS: LessonTopic[] = [
  {
    id: 'jss2-physics-t1-s1',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'physics',
    order: 2,
    title: 'Scalars vs Vectors Intro',
    summary: 'Learn the difference between scalar and vector quantities, how direction changes measurements, and how simple 1D vectors are combined.',
    readMinutes: 11,
    notes: [
      'A scalar quantity has magnitude (size and unit) only; it does not need a direction.',
      'A vector quantity has both magnitude and a specific direction.',
      'Examples of scalars include distance, speed, mass, time, temperature, energy, and density.',
      'Examples of vectors include displacement, velocity, acceleration, force, weight, and momentum.',
      'Vectors in the same direction add together; vectors in opposite directions subtract to give the resultant.',
    ],
    introduction:
      'If a friend says, "Walk 50 metres from the school gate," you still would not know which way to go unless they added "due east." Physics handles this exact problem by sorting all physical quantities into two families: scalars and vectors. Mastering this distinction early makes motion, forces, and energy calculations far clearer.',
    definitions: [
      { term: 'Scalar Quantity', meaning: 'A physical quantity that is completely described by its magnitude (numerical value and unit) alone.' },
      { term: 'Vector Quantity', meaning: 'A physical quantity that requires both magnitude and direction for its complete description.' },
      { term: 'Magnitude', meaning: 'The size or numerical amount of a physical quantity, always expressed with an appropriate SI unit.' },
      { term: 'Resultant Vector', meaning: 'A single vector that produces the same overall effect as two or more vectors acting together.' },
      { term: 'Displacement', meaning: 'The shortest straight-line distance from a starting point to a finishing point in a stated direction.' },
    ],
    formulas: [
      { label: 'Same-direction resultant', expression: 'R = A + B', notes: 'When two collinear vectors act in the same direction, add their magnitudes and keep that direction.' },
      { label: 'Opposite-direction resultant', expression: 'R = A - B', notes: 'Subtract the smaller magnitude from the larger; the resultant points in the direction of the larger vector.' },
      { label: 'Perpendicular resultant', expression: 'R = √(A² + B²)', notes: 'For two vectors meeting at 90°, apply Pythagoras’ theorem to find the resultant magnitude.' },
      { label: 'Average speed vs velocity', expression: 'v = s / t (vector), speed = d / t (scalar)', notes: 'Displacement s gives average velocity; total path length d gives average speed.' },
    ],
    sections: [
      {
        heading: 'Why Direction Matters in Physics',
        paragraphs: [
          'Two pupils pushing a wooden desk with forces of 20 N each will move it strongly if they both push east (resultant 40 N east), but the desk will not budge at all if one pushes east and the other pushes west (resultant 0 N). The size of each push did not change, yet the outcome changed completely because force is a vector.',
          'By contrast, pouring 200 cm³ of water into a beaker containing 300 cm³ of water always gives 500 cm³ regardless of the direction from which you pour. Volume has no direction, so it is a scalar quantity.'
        ],
        bullets: [
          'Scalar arithmetic follows ordinary addition and subtraction (e.g., 5 kg + 3 kg = 8 kg).',
          'Vector arithmetic must consider sign (+ or −) or arrows on a scale diagram.',
          'A vector is drawn as a straight arrow: its length represents magnitude and its arrowhead shows direction.',
        ],
      },
      {
        heading: 'Distance vs Displacement and Speed vs Velocity',
        paragraphs: [
          'Suppose a runner completes one full 400 m lap around a school athletic track and returns to the starting line in 80 s. The total distance covered is 400 m, so average speed is 400 / 80 = 5 m/s. However, the runner’s displacement is 0 m because start and finish are the same point, so average velocity is 0 m/s.',
          'Always state direction when giving velocity, displacement, acceleration, or force (for example, 12 m/s north or 45 N downward). Omitting the direction turns a vector answer into an incomplete statement.'
        ],
      },
    ],
    typesList: [
      { name: 'Scalar Quantities', description: 'Described by size and unit only; no directional arrow needed.', example: 'Mass (60 kg), time (15 s), temperature (32 °C), distance (120 m)' },
      { name: 'Vector Quantities', description: 'Described by size, unit, and direction; represented by arrows.', example: 'Displacement (50 m east), force (25 N up), velocity (10 m/s south)' },
      { name: 'Collinear Vectors', description: 'Vectors acting along the same straight line (same or opposite directions).', example: 'Tug-of-war forces pulling left and right along one rope' },
      { name: 'Perpendicular Vectors', description: 'Two vectors meeting at a right angle (90°).', example: 'A boat sailing north while a river current pushes it east' },
    ],
    characteristics: [
      'Scalars are always added using ordinary arithmetic rules.',
      'Vectors depend on both numerical magnitude and line of action.',
      'A negative sign on a 1D vector indicates the opposite direction to the chosen positive direction.',
      'Two vectors are equal only if both their magnitude and direction are identical.',
      'Zero resultant occurs when equal and opposite vectors balance each other.',
    ],
    advantages: [
      'Separating scalars from vectors prevents errors when combining opposing forces or journeys.',
      'Arrow diagrams allow students to visualize motion and balance without complex algebra.',
      'Clearly distinguishes total effort (distance/speed) from net progress (displacement/velocity).',
    ],
    disadvantages: [
      'Forgetting to state a direction makes a vector answer incomplete in exams.',
      'Mixing up distance with displacement leads to wrong average velocity results.',
      'Adding vectors acting at angles requires scale drawing or Pythagoras’ theorem, not simple addition.',
    ],
    table: {
      title: 'Comparison of Scalars and Vectors',
      headers: ['Feature', 'Scalar Quantity', 'Vector Quantity'],
      rows: [
        ['Information needed', 'Magnitude (size + unit) only', 'Magnitude + direction'],
        ['How to represent', 'Number and unit (e.g., 5 kg)', 'Arrow, bearing, or signed value'],
        ['Motion pair', 'Distance, speed', 'Displacement, velocity, acceleration'],
        ['Force/mass pair', 'Mass, energy, power, density', 'Force, weight, momentum'],
        ['Addition rule', 'Ordinary arithmetic (3 + 4 = 7)', 'Directional rules (3 + 4 may be 7, 1, or 5)'],
      ],
    },
    diagram: {
      title: '1D and Right-Angle Vector Addition',
      ascii:
`Same direction:     [---> 6 N] + [---> 4 N]  =  [-------> 10 N east]
Opposite direction: [---> 6 N] + [<-- 4 N]   =  [-> 2 N east]

Right angle (90°):
         ^
         | 3 km North (end)
         |   /
         |  /  R = √(4² + 3²) = 5 km
         | /
  Start  +--------> 4 km East`,
      description: 'Arrows in the same line add or subtract directly; perpendicular arrows form a right-angled triangle whose hypotenuse is the resultant vector.',
    },
    workedExamples: [
      {
        problem: 'A girl walks 80 m east from her house, stops, and then walks 30 m west back towards her house. Find (a) total distance walked and (b) her displacement from home.',
        steps: [
          'Total distance = sum of path lengths regardless of direction = 80 m + 30 m = 110 m.',
          'Take east as positive (+) and west as negative (−).',
          'Displacement = (+80 m) + (−30 m) = +50 m, which means 50 m east.',
        ],
        answer: '(a) 110 m; (b) 50 m east.',
      },
      {
        problem: 'Two boys push a crate: Ade pushes north with 40 N and Bola pushes north with 35 N, while friction opposes them southward with 25 N. Find the resultant force.',
        steps: [
          'Combine northward forces: 40 N + 35 N = 75 N north.',
          'Subtract opposing friction: R = 75 N − 25 N = 50 N.',
          'Direction follows the larger total force (north).',
        ],
        answer: 'Resultant force = 50 N north.',
      },
      {
        problem: 'A canoe paddles 6 km east and then 8 km north. Calculate the magnitude of its resultant displacement.',
        steps: [
          'East and north meet at 90°, forming a right-angled triangle.',
          'Apply Pythagoras’ theorem: R = √(6² + 8²) = √(36 + 64) = √100.',
          'Take the square root: √100 = 10 km.',
        ],
        answer: '10 km (in a north-easterly direction).',
      },
    ],
    keyPoints: [
      'Scalars = magnitude only; Vectors = magnitude + direction.',
      'Common vector exam traps: weight, displacement, velocity, acceleration, momentum, and force.',
      'Common scalar exam traps: mass, distance, speed, time, work, energy, and pressure.',
      'A full closed journey always has a displacement of 0 m.',
    ],
    topicSummary: 'Scalars have size and unit alone, whereas vectors include direction as well. Using arrows and sign conventions lets you accurately combine collinear and perpendicular quantities such as displacements and forces.',
    practiceQuestions: [
      { question: 'Define a scalar quantity and give three examples.', answer: 'A scalar quantity has magnitude (size and unit) only, with no direction. Examples: mass, time, temperature (or distance, speed, energy).' },
      { question: 'Define a vector quantity and give three examples.', answer: 'A vector quantity has both magnitude and direction. Examples: force, velocity, displacement (or weight, acceleration, momentum).' },
      { question: 'State the difference between mass and weight in terms of scalars and vectors.', answer: 'Mass is a scalar quantity measuring the amount of matter (in kg), while weight is a vector quantity measuring the downward gravitational pull (in N).' },
      { question: 'A cyclist rides 12 km north and 5 km south. Calculate the total distance and displacement.', answer: 'Total distance = 12 + 5 = 17 km. Displacement = 12 − 5 = 7 km north.' },
      { question: 'Two tug-of-war teams pull with 300 N east and 300 N west. What is the resultant force?', answer: 'R = 300 N − 300 N = 0 N (balanced forces, no motion).' },
      { question: 'A hiker walks 9 km east then 12 km north. Find the magnitude of the resultant displacement.', answer: 'R = √(9² + 12²) = √(81 + 144) = √225 = 15 km.' },
    ],
  },
  {
    id: 'jss2-physics-t1-s2',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'physics',
    order: 3,
    title: 'Motion Types & Speed Graphs',
    summary: 'Classify the major types of motion and interpret distance–time graphs to find constant speed, rest, and average speed.',
    readMinutes: 12,
    notes: [
      'Motion is a continuous change in an object’s position relative to a reference point over time.',
      'Main types of motion: translational (linear), rotational, oscillatory (vibratory), and random (Brownian) motion.',
      'Speed = distance ÷ time; its SI unit is metres per second (m/s).',
      'On a distance–time graph, the gradient (slope) equals the speed of the moving object.',
      'A horizontal line on a distance–time graph means the object is stationary (speed = 0 m/s).',
    ],
    introduction:
      'From a ceiling fan spinning overhead to a danfo bus cruising down the expressway and pollen grains dancing in water, everything moves in identifiable patterns. By classifying motion and plotting distance against time, physicists turn real journeys into clear pictures you can read at a glance.',
    definitions: [
      { term: 'Motion', meaning: 'The change in position of a body with respect to a fixed reference point as time passes.' },
      { term: 'Speed', meaning: 'The rate of change of distance with time, measured in m/s or km/h.' },
      { term: 'Uniform Speed', meaning: 'Covering equal distances in equal intervals of time, shown by a straight sloping line on a distance–time graph.' },
      { term: 'Gradient (Slope)', meaning: 'The steepness of a graph line, calculated as rise (change in vertical axis) divided by run (change in horizontal axis).' },
      { term: 'Random Motion', meaning: 'Irregular, unpredictable zig-zag movement with no fixed path, such as smoke particles in air.' },
    ],
    formulas: [
      { label: 'Average speed', expression: 'v = total distance / total time', notes: 'Use metres and seconds for m/s, or kilometres and hours for km/h.' },
      { label: 'Distance–time gradient', expression: 'Speed = (d₂ - d₁) / (t₂ - t₁)', notes: 'Pick two clear points on the straight-line segment to compute the slope.' },
      { label: 'Unit conversion (km/h to m/s)', expression: 'v (m/s) = v (km/h) ÷ 3.6', notes: 'Because 1 km = 1,000 m and 1 h = 3,600 s (1000/3600 = 1/3.6).' },
      { label: 'Distance covered', expression: 'd = v × t', notes: 'Rearrange the speed formula to find distance when speed and time are known.' },
    ],
    sections: [
      {
        heading: 'The Four Everyday Types of Motion',
        paragraphs: [
          'Translational (rectilinear) motion carries every part of an object along the same straight or curved path, like a car driving straight down a road. Rotational motion occurs when a body turns around a fixed axis, like bicycle wheels or the blades of an electric fan.',
          'Oscillatory (vibratory) motion repeats to and fro about a mean position, such as a swinging pendulum or a plucked guitar string. Random motion has no regular pattern at all—dust specks dancing in a sunbeam move in random directions due to collisions with invisible air molecules.'
        ],
        bullets: [
          'Relative motion: a seated passenger is at rest relative to the bus, yet moving fast relative to trees outside.',
          'A moving bicycle combines translational motion (forward frame) and rotational motion (spinning wheels).',
        ],
      },
      {
        heading: 'Reading Distance–Time Graphs',
        paragraphs: [
          'Time is always plotted on the horizontal x-axis and distance on the vertical y-axis. A straight diagonal line sloping upward represents constant (uniform) speed; the steeper the line, the faster the object travels.',
          'A flat horizontal segment means time is passing while distance stays unchanged—the object has stopped. A line sloping back downward toward the x-axis means the object is returning toward its starting point, and a curving line shows changing speed (accelerating if curving upward, slowing down if curving flatter).'
        ],
      },
    ],
    typesList: [
      { name: 'Translational Motion', description: 'Whole object shifts from one place to another along a path.', example: 'A train moving along a straight railway track' },
      { name: 'Rotational Motion', description: 'Object spins around an internal or fixed axis.', example: 'A ceiling fan, spinning top, or Earth rotating on its axis' },
      { name: 'Oscillatory Motion', description: 'Periodic to-and-fro movement about a central equilibrium point.', example: 'Simple pendulum, playground swing, vibrating tuning fork' },
      { name: 'Random Motion', description: 'Erratic, unpredictable zig-zag movement caused by collisions.', example: 'Smoke particles in still air or pollen grains in water' },
    ],
    characteristics: [
      'Gradient of a distance–time graph always equals speed.',
      'Flat horizontal lines on a distance–time graph indicate rest (zero speed).',
      'Steeper slope means greater speed over the same time interval.',
      '1 m/s is faster than 1 km/h because 1 m/s = 3.6 km/h.',
      'Many real machines display two types of motion simultaneously.',
    ],
    advantages: [
      'Graphs reveal stops, fast stretches, and return trips instantly without reading tables of numbers.',
      'Converting km/h to m/s standardises measurements across science and engineering.',
      'Classifying motion helps predict forces needed (e.g., central force for rotation).',
    ],
    disadvantages: [
      'A distance–time graph cannot distinguish east from west without extra direction labels.',
      'Average speed hides brief stops and bursts of high speed during a journey.',
      'Curved segments need tangents to find instantaneous speed accurately.',
    ],
    table: {
      title: 'Interpreting Distance–Time Graph Shapes',
      headers: ['Line Shape', 'What It Shows', 'Speed Value'],
      rows: [
        ['Straight diagonal upward', 'Constant (uniform) speed away from start', 'Steady positive gradient'],
        ['Steeper straight diagonal', 'Higher constant speed', 'Larger positive gradient'],
        ['Horizontal flat line', 'Stationary / at rest', '0 m/s'],
        ['Curve getting steeper', 'Speeding up (accelerating)', 'Increasing gradient'],
        ['Straight line downward', 'Returning toward starting point', 'Constant return speed'],
      ],
    },
    diagram: {
      title: 'Sample Distance–Time Graph',
      ascii:
`Distance (m)
  100 |            ___________  (At rest: 0 m/s)
      |           /           \\
   50 |          /  Fast       \\ Returning
      |    ____/   steady       \\
      |   /        speed         \\
    0 +--+---------+----------+---+----> Time (s)
      0  5        15         25  35`,
      description: 'An upward straight segment shows uniform speed, a flat plateau marks a stop, and a downward line shows the journey back toward the starting point.',
    },
    workedExamples: [
      {
        problem: 'A bus travels 180 km in 2.5 hours. Find its average speed in (a) km/h and (b) m/s.',
        steps: [
          '(a) speed = distance / time = 180 km / 2.5 h = 72 km/h.',
          '(b) Convert to m/s by dividing by 3.6: 72 ÷ 3.6 = 20 m/s.',
        ],
        answer: '(a) 72 km/h; (b) 20 m/s.',
      },
      {
        problem: 'On a distance–time graph, a cyclist is at 20 m when t = 4 s and reaches 80 m when t = 16 s along a straight line. Calculate the cyclist’s speed.',
        steps: [
          'Find change in distance: d₂ − d₁ = 80 − 20 = 60 m.',
          'Find change in time: t₂ − t₁ = 16 − 4 = 12 s.',
          'Gradient (speed) = 60 m / 12 s = 5 m/s.',
        ],
        answer: '5 m/s.',
      },
      {
        problem: 'A student walks 300 m in 200 s, rests for 100 s, and walks another 300 m in 200 s. Calculate the average speed for the whole trip.',
        steps: [
          'Total distance = 300 m + 0 m + 300 m = 600 m.',
          'Total time (including rest!) = 200 s + 100 s + 200 s = 500 s.',
          'Average speed = 600 m / 500 s = 1.2 m/s.',
        ],
        answer: '1.2 m/s.',
      },
    ],
    keyPoints: [
      'Four basic motion types: translational, rotational, oscillatory, and random.',
      'Slope of a distance–time graph = speed; flat segment = stationary.',
      'Always include rest time when computing average speed for a complete journey.',
      'Divide km/h by 3.6 to convert to m/s; multiply m/s by 3.6 to convert to km/h.',
    ],
    topicSummary: 'Objects undergo translational, rotational, oscillatory, or random motion. Plotting distance against time turns a journey into a visual graph whose gradient directly gives speed and whose flat regions reveal stops.',
    practiceQuestions: [
      { question: 'Name the four main types of motion and give one example of each.', answer: 'Translational (a moving car), rotational (a spinning ceiling fan), oscillatory (a swinging pendulum), and random (smoke particles in air).' },
      { question: 'What does the gradient of a distance–time graph represent?', answer: 'The gradient represents the speed of the moving object.' },
      { question: 'What does a horizontal line on a distance–time graph indicate?', answer: 'It indicates that the object is stationary (at rest), so its speed is 0 m/s.' },
      { question: 'Convert 90 km/h into m/s.', answer: '90 ÷ 3.6 = 25 m/s.' },
      { question: 'A runner moves from 15 m at t = 3 s to 60 m at t = 12 s at uniform speed. Find the speed.', answer: 'Speed = (60 − 15) / (12 − 3) = 45 / 9 = 5 m/s.' },
      { question: 'Why is the motion of a bicycle considered a combination of two types of motion?', answer: 'The frame and rider undergo translational motion forward while the wheels and pedals undergo rotational motion about their axles.' },
    ],
  },
  {
    id: 'jss2-physics-t1-s3',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'physics',
    order: 4,
    title: 'Acceleration & Deceleration',
    summary: 'Calculate acceleration and deceleration using a = (v − u)/t and read velocity–time graphs to find both acceleration and distance.',
    readMinutes: 12,
    notes: [
      'Acceleration is the rate of change of velocity with time; its SI unit is m/s².',
      'Deceleration (retardation) is negative acceleration when an object slows down.',
      'If an object starts from rest, initial velocity u = 0 m/s; if it comes to rest, final velocity v = 0 m/s.',
      'On a velocity–time graph, the gradient equals acceleration.',
      'The area under a velocity–time graph equals the total distance (displacement) travelled.',
    ],
    introduction:
      'A car pulling away from a traffic light does not jump instantly from 0 to 60 km/h; its velocity increases steadily every second. Acceleration measures how rapidly velocity changes, whether speeding up, slowing down for a speed bump, or changing direction.',
    definitions: [
      { term: 'Acceleration', meaning: 'The rate of change of velocity per unit time, measured in metres per second squared (m/s²).' },
      { term: 'Deceleration (Retardation)', meaning: 'Negative acceleration occurring when the final velocity is less than the initial velocity (slowing down).' },
      { term: 'Uniform Acceleration', meaning: 'Acceleration in which velocity increases by equal amounts in equal intervals of time.' },
      { term: 'Initial Velocity (u)', meaning: 'The velocity of a body at the start of the observed time interval.' },
      { term: 'Final Velocity (v)', meaning: 'The velocity of a body at the end of the observed time interval.' },
    ],
    formulas: [
      { label: 'Acceleration', expression: 'a = (v - u) / t', notes: 'u = initial velocity (m/s), v = final velocity (m/s), t = time taken (s).' },
      { label: 'Final velocity', expression: 'v = u + at', notes: 'Rearranged form to find velocity after accelerating uniformly for time t.' },
      { label: 'Area of triangle (v–t graph)', expression: 's = ½ × base × height', notes: 'Distance covered during uniform acceleration from rest or deceleration to rest.' },
      { label: 'Area of rectangle (v–t graph)', expression: 's = v × t', notes: 'Distance covered during constant (uniform) velocity.' },
    ],
    sections: [
      {
        heading: 'Positive vs Negative Acceleration',
        paragraphs: [
          'If a motorbike speeds up from 4 m/s to 16 m/s in 4 s, its velocity changes by +12 m/s over 4 s, so a = +3 m/s². This means its speed grows by 3 m/s every single second.',
          'When the rider applies the brakes and slows from 16 m/s to 0 m/s in 8 s, a = (0 − 16) / 8 = −2 m/s². The minus sign shows deceleration (or a retardation of 2 m/s²).'
        ],
        bullets: [
          'The SI unit m/s² is read as "metres per second squared" (metres per second, per second).',
          'Constant velocity means v = u, so acceleration a = 0 m/s².',
          'Do not forget the square on seconds when writing acceleration units.',
        ],
      },
      {
        heading: 'Two Facts You Get from a Velocity–Time Graph',
        paragraphs: [
          'Unlike a distance–time graph, a horizontal line on a velocity–time graph does NOT mean the object is stopped—it means the object is moving at a constant steady velocity (zero acceleration). It is stopped only when the line lies right on the time axis (v = 0).',
          'Second, the shaded geometric area between the graph line and the time axis equals the total distance travelled. Split the shape into simple rectangles and triangles (or use a trapezium) to calculate total distance accurately.'
        ],
      },
    ],
    typesList: [
      { name: 'Positive Acceleration', description: 'Velocity increases with time (v > u); upward slope on a v–t graph.', example: 'A sprinter bursting out of the starting blocks' },
      { name: 'Zero Acceleration', description: 'Constant velocity (v = u); horizontal line on a v–t graph.', example: 'A car on cruise control along a straight highway' },
      { name: 'Deceleration (Retardation)', description: 'Velocity decreases with time (v < u); downward slope on a v–t graph.', example: 'A train braking as it approaches a station' },
      { name: 'Non-uniform Acceleration', description: 'Rate of change of velocity itself changes; curved v–t graph.', example: 'A car accelerating in heavy city traffic' },
    ],
    characteristics: [
      'Acceleration is a vector quantity; its direction matches the net force.',
      'SI unit is m/s².',
      'Gradient of a v–t graph = acceleration.',
      'Area under a v–t graph = total distance travelled.',
      '"From rest" means u = 0; "comes to rest" means v = 0.',
    ],
    advantages: [
      'v–t graphs capture acceleration, steady cruise, braking, and total distance in one diagram.',
      'Clear sign convention (+ for speedup, − for braking) keeps calculations tidy.',
      'Essential foundation for understanding Newton’s second law (F = ma) and road safety stopping distances.',
    ],
    disadvantages: [
      'Students often confuse horizontal lines on d–t graphs (rest) with v–t graphs (constant velocity).',
      'Forgetting to convert km/h to m/s before using seconds causes large unit errors.',
      'Area calculations fail if graph segments are not neatly split into triangles and rectangles.',
    ],
    table: {
      title: 'Distance–Time vs Velocity–Time Graphs',
      headers: ['Feature', 'Distance–Time Graph', 'Velocity–Time Graph'],
      rows: [
        ['Horizontal line', 'At rest (v = 0)', 'Constant velocity (a = 0)'],
        ['Upward straight line', 'Constant speed', 'Uniform positive acceleration'],
        ['Downward straight line', 'Returning to start', 'Uniform deceleration'],
        ['Meaning of gradient', 'Speed (m/s)', 'Acceleration (m/s²)'],
        ['Meaning of area under curve', 'Not used for distance', 'Total distance / displacement (m)'],
      ],
    },
    diagram: {
      title: 'Velocity–Time Graph of a Bus Journey',
      ascii:
`Velocity (m/s)
   20 |        ______________  (a = 0, constant 20 m/s)
      |       /              \\
      |  Acc /    Area =      \\ Decel
      |     /    distance      \\
    0 +----+------------------+---+----> Time (s)
      0    5                 15  25
         Triangle  Rectangle  Triangle`,
      description: 'The upward slope shows acceleration (20/5 = 4 m/s²), the flat top shows steady velocity, the downward slope shows deceleration (−20/10 = −2 m/s²), and the total shaded area equals total distance.',
    },
    workedExamples: [
      {
        problem: 'A car starts from rest and reaches a velocity of 24 m/s in 6 s. Calculate its acceleration.',
        steps: [
          'List knowns: u = 0 m/s ("from rest"), v = 24 m/s, t = 6 s.',
          'Apply a = (v − u) / t = (24 − 0) / 6.',
          'Compute: a = 4 m/s².',
        ],
        answer: '4 m/s².',
      },
      {
        problem: 'A lorry travelling at 30 m/s applies its brakes and stops in 10 s. Find its acceleration and state its deceleration.',
        steps: [
          'List knowns: u = 30 m/s, v = 0 m/s, t = 10 s.',
          'Apply a = (v − u) / t = (0 − 30) / 10 = −3 m/s².',
          'Negative acceleration means retardation/deceleration of 3 m/s².',
        ],
        answer: 'Acceleration = −3 m/s² (deceleration = 3 m/s²).',
      },
      {
        problem: 'Using the bus v–t graph above (0 to 20 m/s in 5 s, steady 20 m/s for 10 s, then down to 0 m/s in 10 s), find the total distance travelled.',
        steps: [
          'First triangle (0–5 s): Area = ½ × 5 × 20 = 50 m.',
          'Middle rectangle (5–15 s): Area = 10 × 20 = 200 m.',
          'Final triangle (15–25 s): Area = ½ × 10 × 20 = 100 m.',
          'Total distance = 50 + 200 + 100 = 350 m.',
        ],
        answer: '350 m.',
      },
    ],
    keyPoints: [
      'a = (v − u) / t with SI unit m/s².',
      'Negative acceleration is called deceleration or retardation.',
      'On a v–t graph: gradient = acceleration; area under graph = distance.',
      'A horizontal line on a v–t graph means constant velocity, NOT rest.',
    ],
    topicSummary: 'Acceleration tracks how quickly velocity changes each second. Using a = (v − u)/t and velocity–time graphs lets you measure acceleration, deceleration, steady motion, and total distance covered in a single framework.',
    practiceQuestions: [
      { question: 'Define acceleration and state its SI unit.', answer: 'Acceleration is the rate of change of velocity with time. Its SI unit is metres per second squared (m/s²).' },
      { question: 'What is the difference between acceleration and deceleration?', answer: 'Acceleration usually means speeding up (positive value, v > u), whereas deceleration means slowing down (negative acceleration, v < u).' },
      { question: 'A cyclist speeds up from 3 m/s to 15 m/s in 4 s. Find the acceleration.', answer: 'a = (15 − 3) / 4 = 12 / 4 = 3 m/s².' },
      { question: 'What does a flat horizontal line at v = 10 m/s mean on a velocity–time graph?', answer: 'The object is moving at a constant velocity of 10 m/s with zero acceleration (it is NOT stationary).' },
      { question: 'How do you find total distance from a velocity–time graph?', answer: 'By calculating the total area enclosed between the graph line and the time axis.' },
      { question: 'A car accelerates uniformly from rest to 18 m/s in 6 s. Find the distance it travels during this time.', answer: 'Distance = area of triangle = ½ × 6 × 18 = 54 m.' },
    ],
  },
  {
    id: 'jss2-physics-t1-s4',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'physics',
    order: 5,
    title: 'Newton’s Three Laws Intro',
    summary: 'Understand inertia, F = ma, and action–reaction pairs through everyday Nigerian examples and clear force calculations.',
    readMinutes: 13,
    notes: [
      'Newton’s 1st Law (Law of Inertia): a body stays at rest or constant velocity unless an unbalanced force acts on it.',
      'Newton’s 2nd Law: resultant force equals mass times acceleration (F = ma); unit of force is the newton (N).',
      'Newton’s 3rd Law: for every action force there is an equal and opposite reaction force acting on different bodies.',
      '1 newton (1 N) is the force needed to give a mass of 1 kg an acceleration of 1 m/s².',
      'Seat belts and airbags protect passengers from injury caused by inertia during sudden braking.',
    ],
    introduction:
      'Why do you lurch forward when a bus brakes suddenly? Why is an empty wheelbarrow easier to accelerate than one full of sand? And how does a rocket push itself upward in outer space where there is no air? In 1687, Sir Isaac Newton answered all three questions with three simple, universal laws of motion.',
    definitions: [
      { term: 'Inertia', meaning: 'The natural tendency of a body to resist any change in its state of rest or uniform motion in a straight line.' },
      { term: 'Unbalanced (Resultant) Force', meaning: 'A non-zero net force that causes an object to start moving, stop, speed up, slow down, or change direction.' },
      { term: 'Newton (N)', meaning: 'The SI unit of force; 1 N accelerates a 1 kg mass by 1 m/s².' },
      { term: 'Action–Reaction Pair', meaning: 'Two equal and opposite forces created by one interaction, acting on two different bodies.' },
      { term: 'Balanced Forces', meaning: 'Forces of equal magnitude and opposite direction producing a resultant force of 0 N (no acceleration).' },
    ],
    formulas: [
      { label: 'Newton’s Second Law', expression: 'F = m × a', notes: 'F = resultant force (N), m = mass (kg), a = acceleration (m/s²).' },
      { label: 'Solving for acceleration', expression: 'a = F / m', notes: 'Greater force increases acceleration; greater mass reduces acceleration.' },
      { label: 'Solving for mass', expression: 'm = F / a', notes: 'Mass must always be converted to kilograms (kg) before substituting.' },
      { label: 'Action and reaction', expression: 'F_A→B = -F_B→A', notes: 'Equal in size, opposite in direction, acting on two different objects.' },
    ],
    sections: [
      {
        heading: 'Inertia and Everyday Safety (1st Law)',
        paragraphs: [
          'Mass is a measure of inertia: a heavy truck has far more inertia than a bicycle, so it takes a much greater braking force to stop it. When a danfo stops abruptly, your feet stop with the floor, but your upper body keeps moving forward because of inertia—which is why wearing a seat belt is vital.',
          'Similarly, pulling a smooth tablecloth quickly from under a plastic cup leaves the cup almost motionless because its inertia resists sudden acceleration.'
        ],
      },
      {
        heading: 'F = ma and Action–Reaction Pairs (2nd & 3rd Laws)',
        paragraphs: [
          'Newton’s second law connects force, mass, and acceleration quantitatively: doubling the net force doubles the acceleration, while doubling the mass cuts the acceleration in half for the same force. Always use the RESULTANT force (applied force minus friction) in F = ma.',
          'Newton’s third law reminds us forces always come in pairs. When you kick a football, your foot pushes the ball forward (action) and the ball pushes back on your foot (reaction). When you jump from a canoe, you push the canoe backward and the canoe pushes you forward.'
        ],
        bullets: [
          'Action and reaction NEVER cancel each other out because they act on DIFFERENT objects.',
          'A balanced pair acting on the SAME object (e.g., gravity down and table normal force up on a book) is an equilibrium pair, NOT an action–reaction pair.',
        ],
      },
    ],
    typesList: [
      { name: 'Newton’s First Law', description: 'Objects maintain constant velocity (including 0 m/s) unless acted on by a net force.', example: 'Passengers leaning back when a bus accelerates forward' },
      { name: 'Newton’s Second Law', description: 'Net force equals mass multiplied by acceleration (F = ma).', example: 'Pushing an empty shopping trolley faster than a loaded one' },
      { name: 'Newton’s Third Law', description: 'Every force creates an equal, opposite force on the partner object.', example: 'Recoil of a hose spraying water or a rocket expelling hot gas' },
    ],
    characteristics: [
      'Greater mass directly means greater inertia.',
      'Acceleration always points in the same direction as the resultant force.',
      'Action and reaction act simultaneously and are always equal in size.',
      'Friction opposes motion and reduces the net driving force.',
      '1 N is equivalent to 1 kg·m/s².',
    ],
    advantages: [
      'Explains and predicts motion of vehicles, sports balls, machines, and spacecraft.',
      'Provides the science behind safety features such as seat belts, headrests, and crumple zones.',
      'F = ma lets engineers size engines and brakes accurately.',
    ],
    disadvantages: [
      'Common misconception: assuming an object needs a continuous net force just to keep moving at steady speed (ignoring friction).',
      'Misidentifying weight and normal force on the same book as a Newton’s 3rd Law pair.',
      'Forgetting to subtract friction before substituting into F = ma.',
    ],
    table: {
      title: 'Summary of Newton’s Three Laws of Motion',
      headers: ['Law', 'Core Idea', 'Key Equation', 'Everyday Example'],
      rows: [
        ['1st Law', 'Inertia resists change in motion', 'F_net = 0 ⇒ a = 0', 'Wearing a seat belt in a bus'],
        ['2nd Law', 'Net force causes acceleration', 'F_net = m × a', 'Kicking a football harder speeds it up more'],
        ['3rd Law', 'Equal & opposite force pairs', 'F₁ = −F₂', 'Swimmer pushes water back; water pushes forward'],
      ],
    },
    diagram: {
      title: 'Newton’s Second & Third Laws in Action',
      ascii:
`2nd Law (Resultant Force):
  Friction 10 N <--- [ 5 kg Crate ] ---> Push 35 N
  Resultant F = 35 - 10 = 25 N right
  a = F / m = 25 / 5 = 5 m/s² right

3rd Law (Two Different Bodies):
  [Foot] --(action)--> [Ball]
  [Foot] <--(reaction)-- [Ball]`,
      description: 'Subtract opposing friction to get the net force in F = ma; in action–reaction pairs, the two equal arrows always act on two separate objects.',
    },
    workedExamples: [
      {
        problem: 'Calculate the resultant force needed to give a 12 kg bicycle an acceleration of 2.5 m/s².',
        steps: [
          'Knowns: m = 12 kg, a = 2.5 m/s².',
          'Formula: F = m × a = 12 × 2.5.',
          'Compute: F = 30 N.',
        ],
        answer: '30 N.',
      },
      {
        problem: 'A car of mass 800 kg has an engine driving force of 2,600 N against a total resistive friction force of 1,000 N. Find its acceleration.',
        steps: [
          'Calculate resultant force: F_net = 2,600 N − 1,000 N = 1,600 N.',
          'Apply a = F_net / m = 1,600 / 800.',
          'Compute: a = 2 m/s².',
        ],
        answer: '2 m/s² forward.',
      },
      {
        problem: 'A constant net force of 45 N accelerates an unknown box at 3 m/s². Find the mass of the box.',
        steps: [
          'Rearrange F = ma to get m = F / a.',
          'Substitute: m = 45 / 3 = 15 kg.',
        ],
        answer: '15 kg.',
      },
    ],
    keyPoints: [
      '1st Law = Inertia; 2nd Law = F_net = ma; 3rd Law = Action and reaction on two different bodies.',
      'Always use the NET (resultant) force when calculating acceleration.',
      'Mass must be in kg (divide grams by 1,000) to obtain force in newtons.',
      'Zero net force can mean either stationary OR constant velocity in a straight line.',
    ],
    topicSummary: 'Newton’s three laws tie force and motion together: inertia explains resistance to change, F = ma quantifies how net force accelerates mass, and action–reaction pairs show forces arise from mutual interactions between objects.',
    practiceQuestions: [
      { question: 'State Newton’s First Law of Motion.', answer: 'A body remains at rest or continues to move at a constant velocity in a straight line unless acted upon by an external unbalanced force.' },
      { question: 'Explain why a passenger lurches forward when a moving bus brakes suddenly.', answer: 'Because of inertia, the passenger’s upper body tries to continue moving forward at the bus’s original speed while the feet slow down with the bus floor.' },
      { question: 'Calculate the force required to accelerate a 4 kg mass at 3.5 m/s².', answer: 'F = m × a = 4 × 3.5 = 14 N.' },
      { question: 'A 2 kg trolley is pulled with 14 N against 4 N of friction. What is its acceleration?', answer: 'F_net = 14 − 4 = 10 N. a = F_net / m = 10 / 2 = 5 m/s².' },
      { question: 'State Newton’s Third Law and give one example.', answer: 'For every action force there is an equal and opposite reaction force acting on another body. Example: a swimmer pushes water backward and the water pushes the swimmer forward.' },
      { question: 'Why do action and reaction forces NOT cancel each other out?', answer: 'Because they act on two different objects, whereas only forces acting on the same object can cancel each other.' },
    ],
  },
  {
    id: 'jss2-physics-t1-s5',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'physics',
    order: 6,
    title: 'Momentum & Collisions Intro',
    summary: 'Calculate linear momentum (p = mv), link it to safety and impulse, and apply conservation of momentum to simple 1D collisions.',
    readMinutes: 12,
    notes: [
      'Linear momentum is the product of an object’s mass and velocity: p = m × v.',
      'Momentum is a vector quantity; its SI unit is kg·m/s (or N·s).',
      'Law of Conservation of Momentum: total momentum before a collision equals total momentum after, if no external force acts.',
      'Increasing the stopping time (e.g., bending knees when landing or using airbags) reduces the impact force.',
      'Inelastic collisions stick objects together; elastic collisions bounce them apart cleanly.',
    ],
    introduction:
      'A heavy trailer rolling slowly and a light football kicked very fast can both be hard to stop. Physics captures this "quantity of motion" using momentum. Understanding momentum explains everything from catching a cricket ball safely to why two colliding bumper cars change speed.',
    definitions: [
      { term: 'Momentum (p)', meaning: 'The product of a body’s mass and its velocity, measured in kg·m/s.' },
      { term: 'Conservation of Momentum', meaning: 'The principle that in a closed system with no external net force, total momentum before an interaction equals total momentum after.' },
      { term: 'Impulse', meaning: 'The product of force and the time during which it acts (F × t), equal to the change in momentum.' },
      { term: 'Elastic Collision', meaning: 'A collision in which colliding bodies bounce apart and total kinetic energy is conserved.' },
      { term: 'Inelastic Collision', meaning: 'A collision in which colliding bodies lose some kinetic energy (often sticking together after impact).' },
    ],
    formulas: [
      { label: 'Momentum', expression: 'p = m × v', notes: 'p in kg·m/s, m in kg, v in m/s.' },
      { label: 'Conservation of momentum (sticking)', expression: 'm₁u₁ + m₂u₂ = (m₁ + m₂)v', notes: 'Used when two trolleys or bodies couple together and share one final velocity v.' },
      { label: 'Impulse & Force', expression: 'F × t = m(v - u)', notes: 'Longer stopping time t produces a smaller impact force F for the same change in momentum.' },
      { label: 'Solving for mass/velocity', expression: 'v = p / m', notes: 'A stationary body (v = 0) always has zero momentum.' },
    ],
    sections: [
      {
        heading: 'Momentum Depends on Both Mass and Velocity',
        paragraphs: [
          'A stationary boulder has huge mass, yet its momentum is 0 kg·m/s because its velocity is zero. Meanwhile, a 0.05 kg bullet travelling at 400 m/s has momentum 20 kg·m/s—enough to cause severe impact damage because of its high speed.',
          'Because velocity is a vector, momentum is also a vector. Always assign a positive sign (+) to one direction (say, right) and a negative sign (−) to the opposite direction (left) before solving collision problems.'
        ],
      },
      {
        heading: 'Conservation of Momentum and Safety Features',
        paragraphs: [
          'When two trolleys bump on a smooth track with no external push, total momentum before the bump equals total momentum afterward. One trolley loses momentum while the other gains the exact same amount.',
          'When you jump down from a wall, you bend your knees on landing. This stretches out the stopping time t, dramatically cutting the impact force F = Δp / t on your joints. Crumple zones, padded dashboards, and airbags in cars work on the exact same principle.'
        ],
      },
    ],
    typesList: [
      { name: 'Elastic Collision', description: 'Objects rebound without sticking and total kinetic energy is preserved.', example: 'Hard billiard balls bouncing off each other' },
      { name: 'Inelastic Collision', description: 'Objects deform or stick together, converting some motion energy into heat/sound.', example: 'Two lumps of clay colliding and sticking together' },
      { name: 'Explosion / Recoil', description: 'A stationary system splits into parts moving in opposite directions with equal and opposite momenta.', example: 'A cannon recoiling backward as it fires a cannonball forward' },
    ],
    characteristics: [
      'Momentum is directly proportional to mass and to velocity.',
      'SI unit is kg·m/s (equivalent to N·s).',
      'Momentum is a vector quantity; opposite directions take opposite signs.',
      'Total momentum is conserved in any isolated collision or explosion.',
      'Extending collision time lowers peak impact force.',
    ],
    advantages: [
      'Explains why crumple zones, airbags, and padded gloves prevent injuries.',
      'Allows investigators to estimate vehicle speeds before road collisions.',
      'Describes rocket propulsion and recoil cleanly without complex force profiles.',
    ],
    disadvantages: [
      'Real-world friction introduces small external forces that slowly reduce total momentum.',
      'Forgetting negative signs for opposite velocities gives completely wrong answers.',
      'Students sometimes confuse momentum (kg·m/s) with kinetic energy (J).',
    ],
    table: {
      title: 'Collision Comparison Table',
      headers: ['Type', 'After Impact', 'Total Momentum', 'Kinetic Energy'],
      rows: [
        ['Elastic collision', 'Bounce apart cleanly', 'Conserved', 'Conserved'],
        ['Inelastic collision', 'Deform or stick together', 'Conserved', 'Not conserved (lost as heat/sound)'],
        ['Recoil / Explosion', 'Separate in opposite directions', 'Conserved (remains 0 if started at rest)', 'Increases (from stored energy)'],
      ],
    },
    diagram: {
      title: '1D Inelastic Collision (Two Trolleys Coupling)',
      ascii:
`BEFORE:   [2 kg] ---> 6 m/s     [4 kg] (at rest, 0 m/s)
          p_before = (2×6) + (4×0) = 12 kg·m/s

AFTER:    [2 kg | 4 kg] ---> v = ?
          p_after  = (2 + 4) × v = 6v
          Since p_before = p_after:  6v = 12  =>  v = 2 m/s right`,
      description: 'Total momentum stays constant at 12 kg·m/s; after coupling, the combined 6 kg mass moves at one-third the original speed (2 m/s).',
    },
    workedExamples: [
      {
        problem: 'Calculate the momentum of a 60 kg athlete running east at 7 m/s.',
        steps: [
          'Formula: p = m × v.',
          'Substitute: p = 60 kg × 7 m/s = 420 kg·m/s.',
          'Include direction since momentum is a vector.',
        ],
        answer: '420 kg·m/s east.',
      },
      {
        problem: 'A 3 kg trolley moving right at 4 m/s collides and sticks to a stationary 1 kg trolley. Find their common velocity after impact.',
        steps: [
          'Total momentum before = (3 × 4) + (1 × 0) = 12 kg·m/s.',
          'Combined mass after = 3 + 1 = 4 kg.',
          'By conservation: 4 × v = 12 ⇒ v = 12 / 4 = 3 m/s right.',
        ],
        answer: '3 m/s to the right.',
      },
      {
        problem: 'A 0.2 kg ball moving at 15 m/s is caught and brought to rest in (a) 0.1 s and (b) 0.5 s. Compare the average stopping forces.',
        steps: [
          'Change in momentum = m(v − u) = 0.2 × (0 − 15) = −3 kg·m/s (magnitude 3 kg·m/s).',
          '(a) F = 3 / 0.1 = 30 N.',
          '(b) F = 3 / 0.5 = 6 N.',
        ],
        answer: '(a) 30 N; (b) 6 N. Pulling hands back to take 5× longer cuts the force by 5×.',
      },
    ],
    keyPoints: [
      'Momentum p = m × v; SI unit is kg·m/s.',
      'Stationary objects always have zero momentum.',
      'Conservation: total p before = total p after (remember signs for opposite directions!).',
      'Longer stopping time reduces impact force — the principle behind airbags and bent knees.',
    ],
    topicSummary: 'Momentum combines mass and velocity into a single vector quantity that stays conserved in isolated collisions. Relating force to the rate of change of momentum explains why cushioning and longer stopping times make impacts safer.',
    practiceQuestions: [
      { question: 'Define linear momentum and state its SI unit.', answer: 'Linear momentum is the product of a body’s mass and velocity (p = mv). Its SI unit is kg·m/s (or N·s).' },
      { question: 'Calculate the momentum of a 1,200 kg car travelling north at 10 m/s.', answer: 'p = 1,200 × 10 = 12,000 kg·m/s north.' },
      { question: 'State the Law of Conservation of Momentum.', answer: 'In an isolated system with no external resultant force, the total momentum before a collision equals the total momentum after the collision.' },
      { question: 'A 4 kg ball moving at 5 m/s hits and sticks to a stationary 6 kg ball. Find their combined speed.', answer: '4 × 5 + 0 = (4 + 6)v ⇒ 20 = 10v ⇒ v = 2 m/s.' },
      { question: 'Why does a goalkeeper pull their hands backward when catching a fast football?', answer: 'Pulling hands backward increases the stopping time, which reduces the average force of impact on the hands (F = Δp / t).' },
      { question: 'Give one difference between an elastic and an inelastic collision.', answer: 'In an elastic collision, bodies bounce apart and kinetic energy is conserved; in an inelastic collision, kinetic energy is not conserved (some becomes heat and sound).' },
    ],
  },
  {
    id: 'jss2-physics-t1-s6',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'physics',
    order: 7,
    title: 'Gravity, Mass & Weight (W = mg)',
    summary: 'Distinguish mass from weight, use W = mg with Earth and Moon gravities, and identify the right measuring instrument for each.',
    readMinutes: 11,
    notes: [
      'Gravity is the non-contact attractive force pulling objects with mass toward one another.',
      'Mass is the amount of matter in a body (kg), measured with a beam or electronic balance; it never changes with location.',
      'Weight is the downward gravitational force on a body (N), measured with a spring balance; it changes with g.',
      'Formula: W = m × g (on Earth, g ≈ 10 m/s² or 9.8 m/s²; on the Moon, g ≈ 1.6 m/s²).',
      'In free fall (ignoring air resistance), all objects accelerate downward at the same rate g.',
    ],
    introduction:
      'In everyday market talk we say "I weigh 50 kg," yet in physics that statement mixes up two completely different quantities! A bag of rice has the same amount of matter on Earth, on the Moon, or floating in space, but its downward pull changes dramatically from one place to another.',
    definitions: [
      { term: 'Mass', meaning: 'The quantity of matter contained in an object; a scalar measured in kilograms (kg).' },
      { term: 'Weight', meaning: 'The gravitational force pulling a body toward the centre of a planet; a vector measured in newtons (N).' },
      { term: 'Gravitational Field Strength (g)', meaning: 'The gravitational force exerted per kilogram of mass (N/kg, equivalent to m/s²).' },
      { term: 'Free Fall', meaning: 'Motion of an object falling solely under the influence of gravity with no air resistance.' },
      { term: 'Terminal Velocity', meaning: 'The constant maximum falling speed reached when upward air resistance balances downward weight.' },
    ],
    formulas: [
      { label: 'Weight', expression: 'W = m × g', notes: 'W in newtons (N), m in kilograms (kg), g ≈ 10 N/kg on Earth.' },
      { label: 'Mass from weight', expression: 'm = W / g', notes: 'Divide weight in N by local gravitational field strength g.' },
      { label: 'Gravitational field strength', expression: 'g = W / m', notes: 'Earth g ≈ 10 m/s² (more precisely 9.8 m/s²); Moon g ≈ 1.6 m/s².' },
      { label: 'Grams to kilograms', expression: 'm (kg) = m (g) ÷ 1,000', notes: 'Always convert grams to kg before using W = mg.' },
    ],
    sections: [
      {
        heading: 'Mass vs Weight Across the Solar System',
        paragraphs: [
          'An astronaut with a mass of 60 kg has a weight of 60 × 10 = 600 N on Earth. On the Moon, where gravity is roughly one-sixth as strong (g ≈ 1.6 m/s²), the astronaut’s weight drops to 60 × 1.6 = 96 N—allowing giant bounding leaps. Yet the astronaut’s mass stays strictly 60 kg everywhere.',
          'Beam balances compare an unknown mass against standard reference masses, so they give the same reading on the Moon as on Earth. A spring balance stretches according to downward pull, so it actually measures weight in newtons.'
        ],
      },
      {
        heading: 'Falling Objects and Air Resistance',
        paragraphs: [
          'In a vacuum chamber with no air, a heavy hammer and a light feather dropped together hit the floor at the exact same instant because both experience the same acceleration g. In ordinary air, the feather flutters down slowly because air resistance quickly balances its tiny weight.',
          'A parachutist first accelerates downward under weight, then opens a wide canopy to increase air resistance until upward drag equals downward weight, giving a safe, steady terminal velocity.'
        ],
      },
    ],
    typesList: [
      { name: 'Mass', description: 'Invariant measure of matter and inertia; scalar quantity.', example: '5 kg bag of garri anywhere in the universe' },
      { name: 'Weight', description: 'Gravitational pull directed toward the planet’s centre; vector quantity.', example: '50 N pull on a 5 kg bag of garri on Earth' },
      { name: 'Free Fall', description: 'Unimpeded downward acceleration at g ≈ 9.8 m/s².', example: 'Coin and feather falling simultaneously in an evacuated tube' },
      { name: 'Terminal Velocity', description: 'Zero-acceleration steady falling speed when air drag equals weight.', example: 'Skydiver drifting gently under an open parachute' },
    ],
    characteristics: [
      'Mass is constant everywhere; weight varies with gravitational strength g.',
      'Weight always acts vertically downward toward the centre of the Earth.',
      '1 kg of mass weighs roughly 10 N on Earth (exact value ≈ 9.8 N).',
      'Spring balances measure weight (N); beam/lever balances measure mass (kg).',
      'Gravity decreases as you climb far above Earth’s surface.',
    ],
    advantages: [
      'Distinguishing mass and weight prevents serious errors in space science and engineering.',
      'W = mg rapidly converts between market kilograms and physics force values.',
      'Terminal velocity principles allow safe parachute landings.',
    ],
    disadvantages: [
      'Everyday language uses "weight in kg", creating persistent student confusion.',
      'Forgetting to convert grams to kilograms makes weight answers 1,000× too large.',
      'Spring balances give slightly wrong readings if taken to a different planet or high altitude.',
    ],
    table: {
      title: 'Mass vs Weight Comparison',
      headers: ['Property', 'Mass', 'Weight'],
      rows: [
        ['Definition', 'Amount of matter in a body', 'Gravitational force acting on a body'],
        ['SI unit', 'Kilogram (kg)', 'Newton (N)'],
        ['Type of quantity', 'Scalar (no direction)', 'Vector (acts downward)'],
        ['Measuring instrument', 'Beam / electronic balance', 'Spring balance (newtonmeter)'],
        ['Changes on the Moon?', 'No (stays the same)', 'Yes (becomes ~1/6 of Earth weight)'],
      ],
    },
    diagram: {
      title: 'Same Astronaut on Earth vs Moon',
      ascii:
`   EARTH (g = 10 N/kg)             MOON (g = 1.6 N/kg)
      [Astronaut]                      [Astronaut]
       m = 60 kg                        m = 60 kg
           |                                |
           v  W = 600 N                     v  W = 96 N
   (Beam balance: 60 kg)            (Beam balance: 60 kg)
   (Spring balance: 600 N)          (Spring balance: 96 N)`,
      description: 'Mass stays identical (60 kg) on both worlds, while weight drops dramatically on the Moon because g is much weaker.',
    },
    workedExamples: [
      {
        problem: 'Take g = 10 N/kg. Find the weight of (a) a 4 kg textbook pile and (b) a 500 g packet of sugar on Earth.',
        steps: [
          '(a) W = m × g = 4 kg × 10 N/kg = 40 N.',
          '(b) Convert 500 g to kg: 500 ÷ 1,000 = 0.5 kg.',
          'W = 0.5 kg × 10 N/kg = 5 N.',
        ],
        answer: '(a) 40 N; (b) 5 N.',
      },
      {
        problem: 'A crate weighs 750 N on Earth (g = 10 N/kg). Find (a) its mass and (b) its weight on Mars where g = 3.7 N/kg.',
        steps: [
          '(a) m = W / g = 750 / 10 = 75 kg.',
          '(b) W_Mars = m × g_Mars = 75 × 3.7 = 277.5 N.',
        ],
        answer: '(a) 75 kg; (b) 277.5 N.',
      },
      {
        problem: 'On a distant moon, a 12 kg rock has a weight of 30 N. Calculate the gravitational field strength g on that moon.',
        steps: [
          'Formula: g = W / m.',
          'Substitute: g = 30 N / 12 kg = 2.5 N/kg.',
        ],
        answer: '2.5 N/kg (or 2.5 m/s²).',
      },
    ],
    keyPoints: [
      'W = m × g; Earth g ≈ 10 N/kg (or 9.8 N/kg).',
      'Mass (kg) = constant scalar, beam balance. Weight (N) = varying vector, spring balance.',
      'Convert grams to kilograms before applying W = mg.',
      'In a vacuum, all falling objects accelerate at the exact same rate regardless of mass.',
    ],
    topicSummary: 'Gravity pulls every mass downward as weight (W = mg). Mass stays constant anywhere in space, whereas weight changes with the local gravitational field strength and is measured in newtons with a spring balance.',
    practiceQuestions: [
      { question: 'Define weight and state its SI unit and measuring instrument.', answer: 'Weight is the downward gravitational pull on an object. Its SI unit is the newton (N) and it is measured with a spring balance.' },
      { question: 'A bag of rice has a mass of 25 kg. Find its weight on Earth (take g = 10 N/kg).', answer: 'W = 25 × 10 = 250 N.' },
      { question: 'Calculate the weight of a 250 g apple on Earth (g = 10 N/kg).', answer: 'm = 250 / 1,000 = 0.25 kg. W = 0.25 × 10 = 2.5 N.' },
      { question: 'A student weighs 540 N on Earth (g = 10 N/kg). What is the student’s mass and weight on the Moon (g = 1.6 N/kg)?', answer: 'Mass = 540 / 10 = 54 kg. Moon weight = 54 × 1.6 = 86.4 N.' },
      { question: 'State three differences between mass and weight.', answer: 'Mass is measured in kg, is a scalar, and never changes with location; weight is measured in N, is a vector, and changes with gravitational field strength.' },
      { question: 'Why do a coin and a feather reach the floor at the same time inside a vacuum tube?', answer: 'Without air resistance, gravity is the only force acting on both objects, so both accelerate downward at the same rate g regardless of their masses.' },
    ],
  },
  {
    id: 'jss2-physics-t1-s7',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'physics',
    order: 8,
    title: 'Centre of Gravity & Stability',
    summary: 'Locate the centre of gravity of regular and irregular laminae and explain the three states of equilibrium and stability design.',
    readMinutes: 11,
    notes: [
      'Centre of gravity (CG) is the point where the entire weight of a body appears to act.',
      'For uniform regular shapes (rectangle, circle, ruler), the CG lies at the geometric centre.',
      'For an irregular flat sheet (lamina), the CG is found experimentally using a plumb line suspended from two or more holes.',
      'Three states of equilibrium: stable, unstable, and neutral.',
      'To increase stability: lower the centre of gravity and widen the base area.',
    ],
    introduction:
      'Why do racing cars hug the ground with wide tyres while tall, overloaded buses topple easily on sharp bends? Both depend on the exact position of the centre of gravity relative to the base. Understanding stability is essential for safe architecture, furniture, ships, and vehicle design.',
    definitions: [
      { term: 'Centre of Gravity (CG)', meaning: 'The single point in or near a body through which its total weight appears to act vertically downward.' },
      { term: 'Plumb Line', meaning: 'A thin string with a small heavy bob hanging freely, used to show the true vertical direction.' },
      { term: 'Stable Equilibrium', meaning: 'State where a body returns to its original position after being tilted slightly (its CG rises slightly when tilted).' },
      { term: 'Unstable Equilibrium', meaning: 'State where a body topples further away after the slightest tilt (its CG drops when tilted).' },
      { term: 'Neutral Equilibrium', meaning: 'State where a body remains resting in its new position after being displaced (its CG stays at the same height).' },
    ],
    formulas: [
      { label: 'Tipping condition', expression: 'Line of action of W passes outside base ⇒ topples', notes: 'An object remains upright as long as the vertical arrow from its CG falls inside its base support.' },
      { label: 'CG of uniform rod', expression: 'x_CG = L / 2', notes: 'Located exactly halfway along a uniform metre rule of length L (at the 50 cm mark).' },
      { label: 'CG of solid triangle', expression: 'h_CG = h / 3 above base', notes: 'Intersects at the centroid where the three medians meet.' },
    ],
    sections: [
      {
        heading: 'Finding the Centre of Gravity of an Irregular Lamina',
        paragraphs: [
          'Cut an irregular card shape and punch two or three small holes near its edge. Hang the card from a nail through the first hole so it swings freely, then suspend a plumb line from the same nail and trace a pencil line straight down along the string.',
          'Repeat the procedure from a second hole (and a third hole as a check). The exact intersection point where all straight vertical lines cross is the lamina’s centre of gravity—you can verify it by balancing the card neatly on your fingertip at that point.'
        ],
      },
      {
        heading: 'Three States of Equilibrium and Real-World Design',
        paragraphs: [
          'A cone standing on its flat base is in stable equilibrium because nudging it lifts its CG slightly, creating a restoring pull back to the base. Balancing the same cone on its sharp tip creates unstable equilibrium—the tiniest breeze lowers its CG and it tumbles. Lying on its curved side gives neutral equilibrium because rolling keeps the CG level.',
          'Engineers lower the CG and widen the base to stop things from tipping: Bunsen burners have heavy wide bases, luggage racks sit low on double-decker buses, and football players widen their stance when defending.'
        ],
        bullets: [
          'A heavy base pulls the combined centre of gravity closer to the floor.',
          'Overloading the roof rack of a bus raises its CG dangerously and increases rollover risk on curves.',
        ],
      },
    ],
    typesList: [
      { name: 'Stable Equilibrium', description: 'Returns upright after a slight push; CG rises when displaced.', example: 'Heavy-based Bunsen burner, traffic cone standing on its base' },
      { name: 'Unstable Equilibrium', description: 'Topples over after a tiny push; CG lowers when displaced.', example: 'Cone balanced on its apex, upright pencil on its tip' },
      { name: 'Neutral Equilibrium', description: 'Stays put in its new position; CG height stays constant.', example: 'A ball or cylinder rolling on a flat table' },
    ],
    characteristics: [
      'A suspended body always settles with its CG directly vertically below the pivot point.',
      'CG can lie outside the solid material (for example, in the middle of a hollow ring or boomerang).',
      'Lower CG + wider base = maximum stability.',
      'Higher CG + narrower base = easily toppled.',
      'An object tips the moment the vertical line from its CG falls past the edge of its base.',
    ],
    advantages: [
      'Guides safe loading of commercial trucks, buses, and cargo ships.',
      'Explains design of wide-base laboratory glassware, tripods, and racing cars.',
      'Plumb-line method locates CG accurately without difficult mathematics.',
    ],
    disadvantages: [
      'High-speed cornering shifts vehicles sideways, causing high-CG trucks to roll.',
      'Plumb-line method works cleanly only for thin flat laminae, not bulky 3D objects.',
      'Draughts or stiff pivots introduce errors when tracing vertical lines.',
    ],
    table: {
      title: 'The Three States of Equilibrium',
      headers: ['State', 'Position of CG When Displaced', 'Result After Small Tilt', 'Example'],
      rows: [
        ['Stable', 'Rises', 'Returns to original position', 'Cone on flat base'],
        ['Unstable', 'Falls (lowers)', 'Topples to a new lower position', 'Cone on its pointed tip'],
        ['Neutral', 'Remains at same height', 'Stays in the new displaced position', 'Sphere on flat table'],
      ],
    },
    diagram: {
      title: 'Stability Tipping Condition & Plumb-Line Method',
      ascii:
`   [Stable Box]        [Tilted past edge]       [Plumb Line]
     +------+               /\\                  Nail (o)
     |  CG  |              /CG\\                   |  \\
     +------+             / |  \\                  |   * CG
        |                   v (outside base       |  /  (lines cross)
        v (inside base)        => TOPPLES)        v`,
      description: 'As long as the vertical weight arrow falls inside the base, the body stays upright; the plumb line locates the exact CG where two suspension lines intersect.',
    },
    workedExamples: [
      {
        problem: 'A uniform wooden metre rule has mass 120 g. Where is its centre of gravity, and what is the downward weight acting there (g = 10 N/kg)?',
        steps: [
          'For a uniform rule of length 100 cm, CG is at the midpoint: 100 / 2 = 50 cm mark.',
          'Convert mass to kg: 120 g = 0.12 kg.',
          'Weight W = m × g = 0.12 × 10 = 1.2 N acting downward at the 50 cm mark.',
        ],
        answer: 'At the 50 cm mark; downward weight = 1.2 N.',
      },
      {
        problem: 'Explain quantitatively why loading heavy crates on the roof of a minibus makes it less stable than placing them on the floor.',
        steps: [
          'Placing heavy mass high up raises the combined centre of gravity of the minibus.',
          'With a higher CG, a smaller sideways tilt angle pushes the vertical weight line outside the wheelbase.',
          'Keeping heavy luggage on the floor lowers the CG and greatly increases the safe tilt angle.',
        ],
        answer: 'Roof loads raise the centre of gravity, reducing the tipping angle and making the minibus far more likely to overturn on bends.',
      },
      {
        problem: 'A student hangs an irregular card from hole A, draws vertical line 1, then hangs it from hole B and draws line 2. What extra step checks the result?',
        steps: [
          'The crossing point of lines 1 and 2 gives the approximate CG.',
          'Hang the card from a third hole C and trace line 3 with the plumb line.',
          'If line 3 also passes through the exact same crossing point, the CG is confirmed accurate.',
        ],
        answer: 'Repeat from a third hole C to verify all three lines meet at one point (and test balance on a fingertip).',
      },
    ],
    keyPoints: [
      'Centre of gravity = single point where total weight appears to act.',
      'Stability increases with a LOWER CG and a WIDER base.',
      'Three states: stable (CG rises), unstable (CG drops), neutral (CG level).',
      'Plumb-line suspension locates the CG of any flat irregular lamina.',
    ],
    topicSummary: 'The centre of gravity governs whether an object balances, rolls smoothly, or topples. Keeping centres of gravity low and bases wide makes vehicles, laboratory tools, and buildings safer and more stable.',
    practiceQuestions: [
      { question: 'Define centre of gravity.', answer: 'The centre of gravity is the single point through which the entire weight of a body appears to act vertically downward.' },
      { question: 'State the two main ways to make a laboratory tripod or bus more stable.', answer: 'Lower its centre of gravity (e.g., heavier bottom) and widen its base area.' },
      { question: 'Name the three states of equilibrium and give one example of each.', answer: 'Stable (traffic cone on its base), unstable (cone on its tip), and neutral (football resting on a flat pitch).' },
      { question: 'Where is the centre of gravity of a uniform 1 m ruler?', answer: 'At its geometric midpoint, the 50 cm mark.' },
      { question: 'Why must a vertical line from the CG fall inside the base to prevent toppling?', answer: 'If the vertical weight line passes outside the base, gravity creates a turning moment that tips the object further over instead of restoring it upright.' },
      { question: 'What tool is used alongside a pin to find the centre of gravity of an irregular lamina?', answer: 'A plumb line (a thread carrying a small dense bob) to trace vertical lines from at least two suspension holes.' },
    ],
  },
];
