import type { ExtraSubjectTopic } from '../../types';

export const AUTO_MECH_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-auto-mech-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'Third Term',
    order: 17,
    title: 'Automotive Braking Systems',
    summary: 'Hydraulic Principles, Disc Brakes (Calipers, Rotors, Pads), Drum Brakes (Shoes, Wheel Cylinders), Master Cylinders, ABS & Brake Bleeding.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Brakes are the single most critical safety system on any motor vehicle. Converting kinetic motion into thermal energy through hydraulic pressure requires absolute mechanical integrity. Mastering master cylinders, disc calipers, drum mechanisms, and Anti-lock Braking Systems (ABS) is essential for professional automotive technicians.',
    definitions: [
      { term: 'Pascal’s Law', meaning: 'Pressure applied to an enclosed fluid is transmitted undiminished in every direction throughout the fluid.' },
      { term: 'Master Cylinder', meaning: 'The hydraulic pump translating driver foot pedal force into hydraulic brake fluid pressure.' },
      { term: 'Brake Caliper', meaning: 'A hydraulic clamp housing pistons that push brake pads against both sides of a spinning brake rotor.' },
      { term: 'Brake Bleeding', meaning: 'The process of purging trapped air bubbles from hydraulic brake lines to ensure firm pedal feel.' },
      { term: 'ABS (Anti-lock Braking System)', meaning: 'An electronic safety system preventing wheel lock-up during emergency braking by modulating hydraulic pressure.' },
    ],
    formulas: [
      { label: 'Hydraulic Pressure Formula', expression: 'Pressure (P) = Force (F) ÷ Piston Area (A)', notes: 'Measured in Pascals (Pa) or psi.' },
      { label: 'Braking Force Multiplication', expression: 'Brake Force = Pedal Effort × Mechanical Leverage Ratio × Hydraulic Area Ratio', notes: 'Multiplies driver foot pressure into immense clamping force.' },
    ],
    sections: [
      {
        heading: 'Hydraulic Principles & Master Cylinder Operation',
        paragraphs: [
          'Hydraulic braking operates on Pascal’s Law. When the driver depresses the brake pedal, mechanical leverage pushes the master cylinder primary and secondary pistons forward, pressurizing DOT 3 or DOT 4 brake fluid. This hydraulic pressure travels instantly through steel lines and flexible hoses to wheel brakes.',
          'Dual-circuit master cylinders provide fail-safe redundancy, separating front and rear circuits so a single hydraulic leak does not cause complete brake failure.'
        ]
      },
      {
        heading: 'Disc Brakes vs Drum Brakes & ABS Technology',
        paragraphs: [
          'Disc brakes use a hydraulic caliper clamping friction pads against a ventilated steel rotor, offering superior heat dissipation and fade resistance. Drum brakes use wheel cylinder pistons pushing curved brake shoes outward against the interior of a rotating steel drum, commonly utilized on rear axles for parking brake anchorage.',
          'ABS wheel speed sensors monitor individual wheel rotation. If a wheel locks up during panic braking, ABS solenoid valves instantly pulse hydraulic pressure, allowing the tire to maintain rolling traction and steerable control.'
        ]
      }
    ],
    typesList: [
      { name: 'Disc Brake Systems', description: 'Floating and fixed calipers clamping vented steel rotors.', example: 'Superior stopping power and heat dissipation.' },
      { name: 'Drum Brake Systems', description: 'Leading-trailing brake shoes expanding inside cast-iron drums.', example: 'Cost-effective rear axle and parking brakes.' },
      { name: 'Anti-lock Braking Systems (ABS)', description: 'Wheel speed sensors, hydraulic modulator valves, and ECU controller.', example: 'Prevents wheel skidding during emergency stops.' },
    ],
    characteristics: [
      'Brake fluid is hygroscopic and must be flushed every two years to prevent moisture contamination and vapor lock.',
      'Disc brake pads feature wear indicator tabs that squeal when pad friction material runs thin.',
      'Air trapped in hydraulic lines causes a spongy, low brake pedal feel requiring brake bleeding.',
      'Parking brakes mechanically actuate rear brake shoes or calipers via cables.',
    ],
    advantages: [
      'Hydraulic brake systems multiply driver foot effort into immense stopping force effortlessly.',
      'Disc brakes resist brake fade during repeated high-speed stops due to open-air cooling.',
      'ABS allows drivers to steer around obstacles during emergency panic braking without skidding.',
    ],
    disadvantages: [
      'Brake fluid spills strip vehicle paint and corrode metal surfaces instantly.',
      'Overheated brakes ("brake fade") lose friction coefficient during long mountain descents.',
      'Worn rotors or warped drums cause steering wheel shudder and pedal pulsation during braking.',
    ],
    table: {
      title: 'Disc Brakes vs Drum Brakes Comparison',
      headers: ['Feature', 'Disc Brakes', 'Drum Brakes'],
      rows: [
        ['Cooling Efficiency', 'Excellent (open to ambient airflow)', 'Poor (enclosed inside iron drum)'],
        ['Brake Fade Resistance', 'High (withstands repeated heavy stops)', 'Low (prone to fade when hot)'],
        ['Self-Energizing Effect', 'None', 'High (shoes wedge into drum rotation)'],
        ['Typical Placement', 'Front wheels (all 4 on sporty cars)', 'Rear wheels on economical vehicles'],
      ],
    },
    diagram: {
      title: 'Hydraulic Brake Pressure Circuit',
      ascii:
        '  [Brake Pedal] ──► [Master Cylinder] ──(Hydraulic Lines)──► [Caliper Pistons / Wheel Cylinders]',
      description: 'Hydraulic force transmission from pedal effort to brake clamping action.',
    },
    workedExamples: [
      {
        problem: 'Why does the brake pedal feel spongy and sink toward the floor, and how is it corrected?',
        steps: [
          'A spongy brake pedal indicates air bubbles are trapped inside the hydraulic brake lines.',
          'Air is compressible (unlike incompressible brake fluid), absorbing master cylinder pressure instead of transmitting it to calipers.',
          'Action: Bleed the brake system by opening bleed valves sequentially while pumping the pedal to purge all trapped air.'
        ],
        answer: 'Caused by trapped air bubbles; corrected by bleeding hydraulic brake lines.'
      },
      {
        problem: 'Calculate the hydraulic pressure generated in a master cylinder if a driver applies 100 N of force to a master cylinder piston with an area of 5 cm².',
        steps: [
          'Formula: Pressure (P) = Force (F) ÷ Area (A)',
          'Substitute values: F = 100 N, A = 5 cm² (0.0005 m²)',
          'Calculation: P = 100 N ÷ 5 cm² = 20 N/cm² (200 kPa)'
        ],
        answer: 'Generated hydraulic pressure is **20 N/cm² (200 kPa)**.'
      }
    ],
    keyPoints: [
      'Hydraulic brakes operate on Pascal’s Law, multiplying driver foot effort into immense stopping force.',
      'Disc brakes offer superior cooling and fade resistance; drum brakes provide economical rear braking and parking anchorage.',
      'Brake fluid is hygroscopic and must be flushed every two years to prevent vapor lock.',
      'ABS prevents wheel lock-up during panic stops, maintaining steering control.',
    ],
    topicSummary:
      'Automotive braking systems convert kinetic energy into thermal energy using Pascal’s hydraulic law across disc and drum assemblies managed by ABS safety controls.',
    practiceQuestions: [
      { question: 'What physical law governs hydraulic braking systems?', answer: 'Pascal’s Law.', explanation: 'Pressure in enclosed fluid is transmitted undiminished.' },
      { question: 'Why does air in hydraulic brake lines cause a spongy pedal?', answer: 'Air is compressible, absorbing hydraulic pressure instead of transmitting it to brake calipers.', explanation: 'Brake fluid is incompressible.' },
      { question: 'What is the main advantage of disc brakes over drum brakes?', answer: 'Superior cooling and resistance to brake fade.', explanation: 'Exposed to open airflow.' },
      { question: 'What is the purpose of an Anti-lock Braking System (ABS)?', answer: 'To prevent wheel lock-up and skidding during emergency braking, maintaining steering control.', explanation: 'Modulates hydraulic pressure.' },
      { question: 'Why must brake fluid be flushed every two years?', answer: 'To remove absorbed atmospheric moisture that causes vapor lock and internal corrosion.', explanation: 'Hygroscopic property.' },
      { question: 'What component generates hydraulic pressure when the brake pedal is depressed?', answer: 'Master cylinder.', explanation: 'Piston pump assembly.' },
    ],
  },
  {
    id: 'sss-auto-mech-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'Third Term',
    order: 18,
    title: 'Suspension & Steering Systems',
    summary: 'Suspension Types (Independent vs Rigid Axle), Springs, Shock Absorbers, Steering Geometry (Camber, Caster, Toe) and Power Steering.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Suspension and steering systems ensure ride comfort, vehicle stability, and precise directional control. Isolating vehicle occupants from road shocks while maintaining firm tire contact with the tarmac requires careful spring rates, damping control, and steering alignment geometry.',
    definitions: [
      { term: 'Shock Absorber (Damper)', meaning: 'A hydraulic device controlling spring oscillation by converting kinetic suspension energy into heat.' },
      { term: 'Independent Suspension', meaning: 'A suspension design where each wheel moves vertically independent of the opposite wheel.' },
      { term: 'Camber', meaning: 'The tilt of vehicle wheels inward or outward when viewed from the front.' },
      { term: 'Caster', meaning: 'The forward or backward tilt of the steering axis pivot line when viewed from the side.' },
      { term: 'Toe', meaning: 'The directional alignment of tires pointing inward (toe-in) or outward (toe-out) when viewed from above.' },
    ],
    formulas: [
      { label: 'Spring Hooke’s Law', expression: 'Force (F) = Spring Constant (k) × Displacement (x)', notes: 'Determines suspension stiffness and load-bearing deflection.' },
      { label: 'Steering Ratio', expression: 'Steering Ratio = Degrees of Steering Wheel Turn ÷ Degrees of Wheel Turn', notes: 'Typical passenger cars range from 14:1 to 20:1.' },
    ],
    sections: [
      {
        heading: 'Suspension Components: Springs, Dampers & Layouts',
        paragraphs: [
          'Vehicle suspension uses springs (coil, leaf, or torsion bars) to support vehicle weight and absorb road bumps. Uncontrolled springs would cause endless bouncing; hydraulic shock absorbers (dampers) suppress this oscillation by forcing fluid through restricted orifices, converting kinetic energy into thermal heat.',
          'Independent front suspensions (like McPherson struts) allow each wheel to react to bumps without disturbing the opposite wheel, improving road handling and tire contact.'
        ]
      },
      {
        heading: 'Steering Geometry & Alignment (Camber, Caster & Toe)',
        paragraphs: [
          'Precise steering geometry ensures directional stability and even tire wear. **Camber** controls cornering grip; **Caster** provides straight-line self-centering stability (like bicycle fork angles); and **Toe** ensures tires roll parallel without scrubbing tread sideways.',
          'Hydraulic and electric power steering (EPS) systems reduce steering effort, making low-speed parking effortless while maintaining high-speed road feel.'
        ]
      }
    ],
    typesList: [
      { name: 'McPherson Strut Suspension', description: 'Combines shock absorber and coil spring into a single structural strut.', example: 'Standard independent front suspension.' },
      { name: 'Leaf Spring Rigid Axle', description: 'Heavy-duty rear leaf springs supporting truck cargo beds.', example: 'Rugged load-bearing suspension.' },
      { name: 'Rack and Pinion Steering', description: 'Pinion gear turning a linear toothed steering rack.', example: 'Precise, direct steering mechanism.' },
    ],
    characteristics: [
      'Worn shock absorbers cause excessive body roll, nose-diving during braking, and tire cupping wear.',
      'Incorrect toe alignment scrubs tire tread off rapidly, destroying tires within thousands of kilometers.',
      'Hydraulic power steering uses engine-driven pumps; Electric Power Steering (EPS) uses electric motors.',
      'Anti-roll (sway) bars connect opposite wheels to reduce body lean during sharp cornering.',
    ],
    advantages: [
      'Independent suspension provides superior ride comfort and road handling across uneven potholes.',
      'Rack and pinion steering offers precise, direct steering feedback with minimal mechanical play.',
      'Proper wheel alignment minimizes tire rolling resistance and uneven tread wear.',
    ],
    disadvantages: [
      'Worn ball joints and suspension bushings cause wandering steering and suspension clunking noises.',
      'Rigid leaf spring axles provide a harsh, bumpy ride when the vehicle is unladen.',
      'Hydraulic power steering pumps consume continuous engine power and can leak fluid.',
    ],
    table: {
      title: 'Steering Alignment Angles and Tire Wear Symptoms',
      headers: ['Alignment Angle', 'Definition', 'Symptoms of Incorrect Adjustment'],
      rows: [
        ['Camber', 'Wheel tilt inward/outward from vertical', 'Severe inner or outer shoulder tire wear'],
        ['Caster', 'Steering axis tilt forward/backward', 'Pulling to one side, heavy steering, poor self-centering'],
        ['Toe', 'Wheels pointing inward or outward', 'Feathered tire tread wear, rapid tire destruction, squealing'],
      ],
    },
    diagram: {
      title: 'Steering Alignment Angles Overview',
      ascii:
        '  [Camber: Tilt In/Out]    [Caster: Axis Tilt Forward/Back]    [Toe: Point In/Out]',
      description: 'The three primary wheel alignment angles defining steering geometry.',
    },
    workedExamples: [
      {
        problem: 'A vehicle exhibits rapid outer shoulder wear on both front tires and wanders slightly on the highway. Which steering alignment angle is most likely misadjusted?',
        steps: [
          'Outer shoulder wear and wandering steering point directly to incorrect TOE alignment (excessive toe-in) or positive camber.',
          'Toe-in causes tires to scrub inward against the road surface, wearing out outer shoulders rapidly.',
          'Action: Perform a four-wheel alignment to adjust toe and camber back to factory specification.'
        ],
        answer: 'Incorrect toe alignment (excessive toe-in) causing tire scrubbing and shoulder wear.'
      },
      {
        problem: 'What is the function of a hydraulic or electric shock absorber in a vehicle suspension system?',
        steps: [
          'Springs absorb road bumps but store and release energy, causing continuous vehicle bouncing.',
          'Shock absorbers damp this spring oscillation by forcing hydraulic fluid through restricted valves, converting bounce energy into heat.',
          'Conclusion: Prevents endless bouncing and maintains tire contact with the road.'
        ],
        answer: 'To damp spring oscillation, preventing endless vehicle bouncing and maintaining tire-to-road contact.'
      }
    ],
    keyPoints: [
      'Suspension systems use springs to absorb bumps and shock absorbers to damp oscillations.',
      'Independent front suspensions allow each wheel to move without affecting the opposite side.',
      'Steering geometry relies on Camber, Caster, and Toe angles for stability and even tire wear.',
      'Rack and pinion steering provides direct, precise directional control.',
    ],
    topicSummary:
      'Suspension and steering systems provide ride comfort and directional control through spring damping, independent linkages, and precise wheel alignment geometry.',
    practiceQuestions: [
      { question: 'What is the primary function of a shock absorber?', answer: 'To damp spring oscillation and control vehicle bounce.', explanation: 'Converts kinetic energy to thermal heat.' },
      { question: 'What does incorrect toe alignment cause?', answer: 'Rapid tire wear (feathered tread) and steering scrub.', explanation: 'Tires pointing inward or outward.' },
      { question: 'What is camber?', answer: 'The tilt of vehicle wheels inward or outward when viewed from the front.', explanation: 'Vertical wheel angle.' },
      { question: 'What steering mechanism is standard on most modern passenger cars?', answer: 'Rack and pinion steering.', explanation: 'Pinion gear meshing with a toothed rack.' },
      { question: 'What is the purpose of an anti-roll (sway) bar?', answer: 'To reduce body roll and lean during sharp cornering.', explanation: 'Links opposite suspension arms.' },
      { question: 'What does positive caster provide?', answer: 'Straight-line stability and steering wheel self-centering.', explanation: 'Steering axis tilt.' },
    ],
  },
  {
    id: 'sss-auto-mech-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'Third Term',
    order: 19,
    title: 'Wheels, Tires & Safety Systems',
    summary: 'Tire Construction (Radial vs Bias), Tread Patterns, Sidewall Markings, Wheel Balancing, TPMS, Airbags and Crash Safety.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Tires are the only contact points between a vehicle and the road. Understanding tire construction, sidewall size codes, tread wear indicators, wheel balancing, and active/passive safety systems like airbags and electronic stability control is vital for vehicle safety.',
    definitions: [
      { term: 'Radial Tire', meaning: 'A tire construction where body plies run at 90 degrees to the tread centerline, with stabilizing steel belts underneath.' },
      { term: 'Aspect Ratio', meaning: 'The ratio of tire sidewall height to tire section width, expressed as a percentage.' },
      { term: 'TPMS (Tire Pressure Monitoring System)', meaning: 'An electronic system monitoring tire inflation pressures and alerting drivers to low pressure.' },
      { term: 'Hydroplaning', meaning: 'A hazardous condition where a wedge of water builds up beneath tire tread, causing complete loss of steering and braking traction.' },
      { term: 'Passive Safety', meaning: 'Vehicle features protecting occupants during a crash without driver intervention (e.g., airbags, crumple zones, seatbelts).' },
    ],
    formulas: [
      { label: 'Tire Size Breakdown (e.g., 205/55R16)', expression: '205 = Width (mm) | 55 = Aspect Ratio (%) | R = Radial | 16 = Rim Diameter (inches)', notes: 'Standard ISO metric tire sizing nomenclature.' },
      { label: 'Sidewall Height Calculation', expression: 'Sidewall Height = Section Width × (Aspect Ratio ÷ 100)', notes: 'Example: 205 mm × 0.55 = 112.75 mm sidewall height.' },
    ],
    sections: [
      {
        heading: 'Tire Construction, Sidewall Markings & Tread Dynamics',
        paragraphs: [
          'Modern tires are engineering masterpieces. Radial tires feature steel belts laid directly under the tread, providing flexible sidewalls for superior ride comfort and rigid treads for high-mileage wear resistance. Sidewall markings like "205/55R16 91V" specify width, aspect ratio, construction, rim diameter, and load/speed ratings.',
          'Tread grooves channel water away from the contact patch during rain. When tread depth falls below the legal limit (1.6 mm), tires lose water-channeling capacity, causing dangerous hydroplaning.'
        ]
      },
      {
        heading: 'Active and Passive Vehicle Safety Systems',
        paragraphs: [
          'Active safety systems (ABS, Traction Control, Electronic Stability Control) actively intervene to prevent accidents by managing braking and engine torque. Passive safety systems (three-point seatbelts, SRS airbags, side-impact beams, and energy-absorbing steering columns) minimize occupant injury during unavoidable collisions.',
          'Airbags deploy via pyrotechnic inflators within milliseconds of a crash impact, cushioning occupants against hard interior surfaces.'
        ]
      }
    ],
    typesList: [
      { name: 'Radial Ply Tires', example: 'Standard passenger car tires with steel tread belts.', description: 'Flexible sidewalls, long tread life.' },
      { name: 'Active Safety Systems', example: 'ABS, ESC, Traction Control, and TPMS.', description: 'Prevent accidents before they occur.' },
      { name: 'Passive Safety Systems', example: 'Seatbelts, SRS Airbags, and collapsible steering columns.', description: 'Protect occupants during crash impacts.' },
    ],
    characteristics: [
      'Under-inflated tires flex excessively, generating dangerous heat and causing shoulder tread wear and blowouts.',
      'Over-inflated tires wear out rapidly down the center of the tread and reduce ride comfort and wet traction.',
      'Wheel balancing eliminates high-speed steering wheel vibrations caused by weight imbalances.',
      'SRS airbags require strict safety protocols (disconnecting battery and waiting 10 minutes) before servicing steering wheels.',
    ],
    advantages: [
      'Radial tire construction provides superior fuel economy, high-speed stability, and long tread life.',
      'Electronic stability control (ESC) prevents vehicle skids and rollovers during emergency evasive maneuvers.',
      'Advanced airbag and crumple zone systems have saved millions of lives in severe vehicle collisions.',
    ],
    disadvantages: [
      'Neglecting tire pressures leads to premature tread wear and catastrophic highway blowouts.',
      'Damaged or worn tire treads drastically increase stopping distances on wet roads.',
      'Airbag deployment incurs high replacement costs following collisions.',
    ],
    table: {
      title: 'Tire Inflation Pressure Symptoms and Causes',
      headers: ['Inflation Condition', 'Wear Pattern Symptom', 'Handling Consequence'],
      rows: [
        ['Under-inflation', 'Outer shoulders worn on both sides', 'Excessive heat, sidewall flexing, blowout risk, poor fuel economy'],
        ['Over-inflation', 'Center tread worn down rapidly', 'Harsh ride, reduced contact patch, reduced wet traction'],
        ['Misalignment / Wear', 'Feathering, cupping, or one-sided shoulder wear', 'Vehicle pulling to one side, steering vibration'],
      ],
    },
    diagram: {
      title: 'ISO Metric Tire Sizing Breakdown',
      ascii:
        '  [205] / [55] R [16]\n' +
        '   │     │   │   │\n' +
        '   │     │   │   └── Rim Diameter (16 inches)\n' +
        '   │     │   └────── Radial Construction\n' +
        '   │     └────────── Aspect Ratio (55% of width)\n' +
        '   └──────────────── Section Width (205 mm)',
      description: 'Decoding standard metric tire sidewall specifications.',
    },
    workedExamples: [
      {
        problem: 'Calculate the sidewall height of a tire marked "225/60R16".',
        steps: [
          'Section width = 225 mm',
          'Aspect ratio = 60% (0.60)',
          'Sidewall Height = Width × Aspect Ratio = 225 mm × 0.60 = 135 mm'
        ],
        answer: 'Sidewall height is **135 mm**.'
      },
      {
        problem: 'Why is hydroplaning dangerous, and how do tire tread patterns prevent it?',
        steps: [
          'Hydroplaning occurs when water pools ahead of a tire faster than it can be displaced, lifting the tire off the road surface onto a water film.',
          'This causes complete loss of steering and braking control.',
          'Tread grooves (sipes and channels) act as drainage canals, pumping water away from the contact patch to maintain road grip.'
        ],
        answer: 'Hydroplaning causes complete loss of control; tread grooves channel water away to maintain contact.'
      }
    ],
    keyPoints: [
      'Radial tires feature steel tread belts providing flexible sidewalls and durable tread life.',
      'Tire sidewall codes specify width, aspect ratio, construction, and rim diameter (e.g., 205/55R16).',
      'Maintain correct tire pressures to prevent blowouts, shoulder wear, and poor fuel economy.',
      'Active safety systems prevent crashes; passive safety systems protect occupants during impacts.',
    ],
    topicSummary:
      'Wheels, tires, and safety systems (ABS, airbags, TPMS) form the vital bridge between vehicle dynamics and occupant protection.',
    practiceQuestions: [
      { question: 'What does the "R" stand for in tire size 195/65R15?', answer: 'Radial tire construction.', explanation: 'Standard passenger car tire design.' },
      { question: 'What causes hydroplaning?', answer: 'A wedge of water building up beneath tire tread, lifting tires off the road surface.', explanation: 'Loss of water drainage at high speed.' },
      { question: 'What is the difference between active and passive safety systems?', answer: 'Active systems (ABS, ESC) prevent accidents; passive systems (airbags, seatbelts) protect occupants during a crash.', explanation: 'Intervention vs protection.' },
      { question: 'What wear pattern does an under-inflated tire exhibit?', answer: 'Wear on both outer shoulder edges.', explanation: 'Excessive sidewall flexing.' },
      { question: 'What is the legal minimum tire tread depth?', answer: '1.6 mm.', explanation: 'Indicated by tread wear indicator bars.' },
      { question: 'What is the aspect ratio of a 215/65R15 tire?', answer: '65% (sidewall height is 65% of section width).', explanation: 'Percentage profile descriptor.' },
    ],
  },
  {
    id: 'sss-auto-mech-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'Third Term',
    order: 20,
    title: 'Hybrid, Electric Vehicles & Alternative Powertrains',
    summary: 'HEV, PHEV, BEV Architecture, Lithium-Ion Battery Packs, Regenerative Braking, Electric Drive Motors and Fuel Cell Technology.',
    readMinutes: 16,
    notes: [],
    introduction:
      'The global automotive industry is undergoing a historic transition from fossil-fueled internal combustion engines to electrified powertrains. Understanding Hybrid Electric Vehicles (HEVs), Plug-in Hybrids (PHEVs), Battery Electric Vehicles (BEVs), and regenerative braking systems is essential for modern automotive technicians.',
    definitions: [
      { term: 'BEV (Battery Electric Vehicle)', meaning: 'A vehicle powered exclusively by rechargeable battery packs and electric motors, producing zero tailpipe emissions.' },
      { term: 'HEV (Hybrid Electric Vehicle)', meaning: 'A vehicle combining an internal combustion engine with an electric motor and small battery, recharged via engine and regenerative braking.' },
      { term: 'Regenerative Braking', meaning: 'A kinetic energy recovery system operating electric drive motors as generators during deceleration, recharging vehicle batteries.' },
      { term: 'Lithium-Ion Battery', meaning: 'High-energy-density rechargeable battery technology utilizing lithium ions moving between cathode and anode.' },
      { term: 'Inverter', meaning: 'An electronic power unit converting DC battery power into AC power for electric drive motors (and vice versa).' },
    ],
    formulas: [
      { label: 'Electric Power Formula', expression: 'Power (P) = Voltage (V) × Current (I)', notes: 'High-voltage EV systems operate at 400V to 800V DC.' },
      { label: 'Energy Efficiency Comparison', expression: 'Electric Motor Efficiency ≈ 85% – 95%   vs.   ICE Thermal Efficiency ≈ 30% – 40%', notes: 'Electrified powertrains waste vastly less energy as heat.' },
    ],
    sections: [
      {
        heading: 'Electrified Powertrain Architectures: HEV, PHEV and BEV',
        paragraphs: [
          'Electrified vehicles are categorized by their degree of electrical propulsion. HEVs (like standard hybrids) blend engine and electric motor power seamlessly, recovering braking energy automatically but cannot plug into grid chargers. PHEVs feature larger battery packs and plug-in charging ports, providing 30–80 km of pure electric driving before the petrol engine engages.',
          'BEVs discard internal combustion entirely, utilizing large battery packs (60–100+ kWh) to power electric axle motors, offering instant torque, whisper-quiet operation, and zero tailpipe emissions.'
        ]
      },
      {
        heading: 'Regenerative Braking & High-Voltage Safety Protocols',
        paragraphs: [
          'Regenerative braking transforms kinetic deceleration into electrical current. When the driver lifts off the accelerator, the electric motor acts as a generator, slowing the vehicle down while pumping electricity back into the high-voltage battery pack.',
          'Servicing high-voltage EV/HEV systems (operating at 400V–800V DC) requires strict safety precautions: wearing insulated high-voltage gloves (Class 0), removing service disconnect plugs, and verifying zero potential with a calibrated CAT III/IV multimeter before touching orange high-voltage cables.'
        ]
      }
    ],
    typesList: [
      { name: 'Full Hybrid (HEV)', example: 'Self-charging hybrid vehicles combining ICE and electric drive.', description: 'Improves urban fuel economy without plug charging.' },
      { name: 'Plug-in Hybrid (PHEV)', example: 'Dual-fuel vehicles with plug-in grid charging capability.', description: 'Provides daily electric commuting plus long-range petrol backup.' },
      { name: 'Battery Electric (BEV)', example: 'Pure electric vehicles powered solely by lithium-ion battery packs.', description: 'Zero tailpipe emissions, high instantaneous torque.' },
    ],
    characteristics: [
      'High-voltage EV cables are colored bright orange to warn technicians of lethal electrical hazard.',
      'Electric motors deliver maximum torque instantly from 0 RPM, providing exhilarating acceleration.',
      'Lithium-ion battery packs require sophisticated thermal management systems (liquid cooling/heating) to prevent degradation.',
      'Inverters convert high-voltage DC battery power into 3-phase AC power for electric drive motors.',
    ],
    advantages: [
      'Electric motors boast 85%–95% energy efficiency, vastly outperforming internal combustion engines.',
      'Regenerative braking captures energy normally lost as friction heat during stopping.',
      'Zero tailpipe emissions significantly reduce urban air pollution and greenhouse gases.',
    ],
    disadvantages: [
      'High initial purchase cost driven by expensive lithium-ion battery raw materials (cobalt, lithium, nickel).',
      'Public charging infrastructure limitations and longer refueling (charging) times compared to petrol pumps.',
      'High-voltage electrical systems present severe electrocution and thermal runaway fire hazards if damaged in crashes.',
    ],
    table: {
      title: 'Comparison of Electrified Powertrain Types',
      headers: ['Powertrain', 'Energy Source', 'Plug-in Required?', 'Typical EV Range'],
      rows: [
        ['HEV (Hybrid)', 'Petrol + Small Battery', 'No (Self-charging)', 'Minimal (Short electric creeps)'],
        ['PHEV (Plug-in)', 'Petrol + Medium Battery', 'Yes', '30 km – 80 km'],
        ['BEV (Battery EV)', 'Large Battery Pack Only', 'Yes', '300 km – 600+ km'],
      ],
    },
    diagram: {
      title: 'BEV Power Flow & Regenerative Braking Loop',
      ascii:
        '  [Battery Pack (DC)] ──(Inverter)──► [Electric Motor (AC)] ──► [Wheels]\n' +
        '  [Battery Pack (DC)] ◄──(Regen Gen)── [Electric Motor (Decel)] ◄─ [Wheels]',
      description: 'Bidirectional power flow during acceleration and regenerative braking in an electric vehicle.',
    },
    workedExamples: [
      {
        problem: 'An electric vehicle battery pack operates at 400V DC and delivers a current of 250 Amps during heavy acceleration. Calculate the electrical power output in kilowatts (kW).',
        steps: [
          'Formula: Power (P) = Voltage (V) × Current (I)',
          'Substitute values: V = 400 V, I = 250 A',
          'Calculation: P = 400 × 250 = 100,000 Watts',
          'Convert to kW: 100,000 ÷ 1,000 = 100 kW'
        ],
        answer: 'Electrical power output is **100 kW** (approx. 134 horsepower).'
      },
      {
        problem: 'What safety precautions must a technician take before servicing the high-voltage orange cables on a hybrid or electric vehicle?',
        steps: [
          'Wear certified high-voltage insulating gloves (Class 0) and safety glasses.',
          'Remove the high-voltage service disconnect plug (manual safety switch) to isolate the battery pack.',
          'Wait 5–10 minutes for capacitor discharge, then verify zero voltage using a CAT III/IV digital multimeter before touching components.'
        ],
        answer: 'Wear insulating gloves, pull the service disconnect plug, and verify zero voltage with a multimeter.'
      }
    ],
    keyPoints: [
      'Electrified powertrains include HEVs, PHEVs, and pure Battery Electric Vehicles (BEVs).',
      'Electric motors achieve 85%–95% energy efficiency, delivering instant torque with zero tailpipe emissions.',
      'Regenerative braking recovers deceleration energy, recharging battery packs during braking.',
      'Servicing 400V–800V high-voltage EV systems requires strict safety protocols, insulated tools, and service disconnect procedures.',
    ],
    topicSummary:
      'Hybrid and electric vehicles represent the future of mobility, utilizing high-voltage battery packs, inverters, and electric drive motors for high-efficiency propulsion.',
    practiceQuestions: [
      { question: 'What do the acronyms HEV, PHEV, and BEV stand for?', answer: 'Hybrid Electric Vehicle, Plug-in Hybrid Electric Vehicle, Battery Electric Vehicle.', explanation: 'Electrified powertrain classifications.' },
      { question: 'How does regenerative braking work?', answer: 'It operates electric drive motors as generators during deceleration, slowing the vehicle and recharging batteries.', explanation: 'Kinetic energy recovery.' },
      { question: 'What color are high-voltage cables on hybrid and electric vehicles?', answer: 'Bright orange.', explanation: 'Universal safety warning indicator.' },
      { question: 'What is the function of an inverter in an electric vehicle?', answer: 'To convert DC battery power into AC power for drive motors (and convert AC regen power back to DC for charging).', explanation: 'Power electronics converter.' },
      { question: 'Why are electric motors more energy-efficient than internal combustion engines?', answer: 'They convert electrical energy directly to rotation with 85%–95% efficiency, avoiding thermal combustion heat losses.', explanation: 'Fewer energy conversion steps.' },
      { question: 'What safety step must be performed first when servicing high-voltage EV circuits?', answer: 'Remove the high-voltage service disconnect plug and verify zero potential with a multimeter.', explanation: 'Isolates battery pack voltage.' },
    ],
  },
  {
    id: 'sss-auto-mech-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'Third Term',
    order: 21,
    title: 'Automotive Ignition & Electrical Systems',
    summary: 'Battery Construction, Charging Systems (Alternators & Regulators), Starting Systems (Starter Motors), Conventional vs Electronic Ignition Systems.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Electrical systems power everything in a modern vehicle, from starter motors and headlights to engine management computers and ignition spark. Mastering lead-acid batteries, alternator charging circuits, starter motor solenoids, and electronic ignition timing is essential for electrical troubleshooting.',
    definitions: [
      { term: 'Alternator', meaning: 'An engine-driven generator converting mechanical energy into alternating current (AC), rectified to DC for charging the battery.' },
      { term: 'Starter Motor', meaning: 'A powerful electric DC motor engaging the flywheel ring gear to crank the engine during starting.' },
      { term: 'Ignition Coil', meaning: 'A step-up transformer converting 12V battery voltage into 20,000+ volts required to jump spark plug gaps.' },
      { term: 'State of Charge (SoC)', meaning: 'The percentage of battery capacity currently available relative to its fully charged state.' },
      { term: 'Diode Rectifier', meaning: 'An electronic component converting AC current generated inside the alternator into DC vehicle electrical current.' },
    ],
    formulas: [
      { label: 'Ohm’s Law', expression: 'Voltage (V) = Current (I) × Resistance (R)', notes: 'Fundamental electrical relationship governing circuits.' },
      { label: 'Alternator Charging Voltage', expression: 'Normal Charging Voltage = 13.5V to 14.5V (with engine running)', notes: 'Voltage below 13V indicates charging failure; above 15V indicates voltage regulator failure.' },
    ],
    sections: [
      {
        heading: 'Battery Construction & Charging Systems',
        paragraphs: [
          'The 12V lead-acid battery stores chemical energy and converts it to electrical energy for starting. Inside, positive and negative lead plates are submerged in a liquid electrolyte solution of sulfuric acid and water. When cranking, lead sulfate forms on plates, discharging the battery; the alternator reverses this chemical reaction while driving.',
          'The alternator generates AC current via rotating magnetic fields and stator coils. Built-in diodes rectify this to DC current, while voltage regulators maintain steady 13.5V–14.5V output to protect sensitive electronics.'
        ]
      },
      {
        heading: 'Starting Systems & Electronic Ignition',
        paragraphs: [
          'When the ignition key is turned, the starter solenoid acts as a heavy-duty relay, pushing the starter pinion gear into mesh with the flywheel ring gear while simultaneously closing high-current contacts to spin the starter motor.',
          'Electronic ignition systems replace mechanical breaker points with magnetic or Hall-effect sensors. The ECU or ignition module triggers ignition coils at exact crank angles, delivering high-voltage sparks to ignite air-fuel charges cleanly.'
        ]
      }
    ],
    typesList: [
      { name: 'Lead-Acid Batteries', example: 'Flooded wet cell and AGM (Absorbent Glass Mat) 12V batteries.', description: 'Standard vehicle energy storage.' },
      { name: 'Alternators', example: 'Internal fan belt-driven generators with built-in diode rectifiers.', description: 'Vehicle electrical generation.' },
      { name: 'Electronic Ignition Systems', example: 'Distributorless Ignition Systems (DIS) and Coil-on-Plug (COP).', description: 'Precision high-voltage spark timing.' },
    ],
    characteristics: [
      'Alternator output voltage must remain steady between 13.5V and 14.5V across all engine speeds.',
      'Starter motors draw massive electrical current (150–300+ Amps) during cranking.',
      'Coil-on-Plug (COP) systems mount an individual ignition coil directly over each spark plug.',
      'Battery electrolyte specific gravity indicates state of charge using a hydrometer.',
    ],
    advantages: [
      'Electronic ignition eliminates mechanical point wear, ensuring maintenance-free spark timing.',
      'Alternators provide robust electrical power at low idle speeds compared to old DC dynamos.',
      'Coil-on-Plug ignition delivers maximum spark energy with zero high-voltage spark plug wire losses.',
    ],
    disadvantages: [
      'Deep discharging lead-acid batteries permanently sulfates plates, ruining battery capacity.',
      'Corroded battery terminals create high electrical resistance, preventing starter motor operation.',
      'Electronic ignition modules and sensors are sensitive to voltage spikes and heat damage.',
    ],
    table: {
      title: 'Electrical System Troubleshooting Guide',
      headers: ['Symptom', 'Likely Cause', 'Diagnostic Test'],
      rows: [
        ['Engine Cranks Slowly', 'Weak battery, loose/corroded terminals', 'Battery load test, voltage drop test on cables'],
        ['Battery Parasitic Drain', 'Stuck relay, glovebox light, shorted module', 'Measure parasitic amp draw with multimeter in series'],
        ['Charging Light Glowing', 'Worn alternator brushes, faulty diode/regulator', 'Measure alternator charging voltage (should be 13.5–14.5V)'],
        ['Engine Misfire / No Spark', 'Faulty ignition coil, worn spark plug gap', 'Spark tester check, coil primary/secondary resistance'],
      ],
    },
    diagram: {
      title: 'Charging Circuit Power Flow',
      ascii:
        '  [Engine Rotation] ──► [Alternator (AC)] ──(Rectifier Diodes)──► [DC Output (13.5-14.5V) ──► [Battery]',
      description: 'Conversion of mechanical engine rotation into regulated DC charging power.',
    },
    workedExamples: [
      {
        problem: 'A multimeter measures 12.2V across a car battery with the engine off, and 14.2V with the engine running at 2,500 RPM. Evaluate the charging system condition.',
        steps: [
          '12.2V engine-off indicates a partially discharged or resting 12V battery (fully charged is ~12.6V).',
          '14.2V engine-running indicates the alternator is actively charging the battery within normal specification (13.5–14.5V).',
          'Conclusion: Alternator charging system is operating correctly.'
        ],
        answer: 'Charging system is healthy (14.2V output); battery is slightly undercharged at rest (12.2V).'
      },
      {
        problem: 'Why do starter motors feature a solenoid switch rather than a simple dashboard push-button connected directly to battery power?',
        steps: [
          'Starter motors draw massive electrical currents (up to 300+ Amps).',
          'Running 300A through thin dashboard wires and switches would melt the wires instantly and cause fires.',
          'The solenoid acts as a heavy-duty relay, allowing a small dashboard switch current to control the massive starter motor current safely.'
        ],
        answer: 'Solenoid acts as a heavy-duty relay to handle 300+ Amp cranking current without melting dashboard wiring.'
      }
    ],
    keyPoints: [
      'Alternators convert mechanical engine power into regulated DC electricity (13.5V–14.5V) to power systems and charge batteries.',
      'Starter solenoids act as heavy-duty relays engaging starter pinions while switching high cranking currents.',
      'Electronic and distributorless ignition systems deliver precise, high-energy sparks without mechanical contact points.',
      'Lead-acid batteries require clean, tight terminals and proper electrolyte levels to maintain state of charge.',
    ],
    topicSummary:
      'Vehicle electrical systems rely on lead-acid batteries, alternators, starter motors, and electronic ignition circuits to start engines and power all electrical accessories.',
    practiceQuestions: [
      { question: 'What is the normal charging voltage range of an automotive alternator with the engine running?', answer: '13.5V to 14.5V.', explanation: 'Regulated DC charging output.' },
      { question: 'What is the function of the starter solenoid?', answer: 'To engage the starter pinion gear with the flywheel and switch high cranking current.', explanation: 'Heavy-duty electrical relay.' },
      { question: 'What component converts AC current inside an alternator into DC vehicle current?', answer: 'Diode rectifier bridge.', explanation: 'Allows current flow in one direction only.' },
      { question: 'What is the electrolyte solution inside a standard lead-acid battery?', answer: 'Diluted sulfuric acid (H₂SO₄) and water.', explanation: 'Conducts ionic charge between lead plates.' },
      { question: 'Why does an ignition coil produce high voltage (20,000+ V)?', answer: 'To jump the spark plug gap under high cylinder compression pressures.', explanation: 'Step-up transformer action.' },
      { question: 'What does Coil-on-Plug (COP) ignition eliminate?', answer: 'High-voltage spark plug wires.', explanation: 'Mounts individual coils directly onto spark plugs.' },
    ],
  },
  {
    id: 'sss-auto-mech-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'Third Term',
    order: 22,
    title: 'Lighting, Wipers & Horn Circuits',
    summary: 'Headlight Relays, Fuses, Turn Signal Flashers, Windshield Wiper Motors and Horn Circuit Wiring.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Accessory electrical systems—headlights, taillights, turn signals, windshield wipers, and horns—are vital for night visibility and driver communication. Understanding fuses, relays, flasher units, and multi-function switches ensures reliable accessory troubleshooting.',
    definitions: [
      { term: 'Fuse', meaning: 'A sacrificial safety device containing a thin metal link that melts and breaks circuit continuity when overloaded.' },
      { term: 'Relay', meaning: 'An electromagnetic switch allowing a low-current control circuit to switch a high-current load circuit.' },
      { term: 'Flasher Unit', meaning: 'An electronic or thermal relay pulsing current to turn signal lamps on and off.' },
      { term: 'Multifunction Switch', meaning: 'A steering column switch combining headlights, turn signals, wipers, and horn controls.' },
      { term: 'Circuit Breaker', meaning: 'A resettable thermal safety switch protecting circuits from sustained overloads.' },
    ],
    formulas: [
      { label: 'Fuse Rating Calculation', expression: 'Fuse Rating (Amps) = Total Circuit Power (Watts) ÷ System Voltage (Volts)', notes: 'Select fuses rated slightly above normal operating current.' },
      { label: 'Power Consumption', expression: 'Power (Watts) = Voltage (V) × Current (A)', notes: 'Determines wire gauge and relay requirements.' },
    ],
    sections: [
      {
        heading: 'Fuses, Relays & Headlight Circuits',
        paragraphs: [
          'Vehicle electrical accessories draw significant current. To protect wiring harnesses from melting during shorts, fuses are installed in central fuse boxes. When current exceeds rated limits, the fuse link melts, breaking the circuit.',
          'High-current devices like headlights and horn compressors use relays. A dashboard switch sends a tiny control current (e.g., 0.1A) to energize the relay electromagnet, which closes heavy-duty contacts supplying 10A+ directly to headlights.'
        ]
      },
      {
        heading: 'Wiper Motors, Turn Signals & Accessory Troubleshooting',
        paragraphs: [
          'Windshield wiper systems use electric DC motors coupled with mechanical linkages and internal park switches to return wiper blades automatically to the base of the windshield when switched off.',
          'Turn signal circuits rely on thermal or electronic flasher units to pulse current rhythmically to indicator bulbs.'
        ]
      }
    ],
    typesList: [
      { name: 'Blade Fuses', example: 'Standard automotive ATC/ATO color-coded plastic blade fuses.', description: 'Pluggable circuit protection.' },
      { name: 'Electromagnetic Relays', example: 'Four-pin and five-pin relays switching high-current loads.', description: 'Remote switching switches.' },
      { name: 'Wiper Park Mechanisms', example: 'Internal cam switch returning wipers to rest.', description: 'Ensures wipers park correctly.' },
    ],
    characteristics: [
      'Blown fuses indicate an underlying short circuit or component overload; never replace with a higher amperage fuse.',
      'Relays protect delicate dashboard switches from high current arcing and heat.',
      'Turn signal flashers require a minimum bulb load to flash correctly (LED retrofits often need load resistors).',
      'Headlight alignment ensures road illumination without blinding oncoming drivers.',
    ],
    advantages: [
      'Fuses and fusible links prevent catastrophic electrical fires during wiring short circuits.',
      'Relays allow thin dashboard wiring to control powerful headlights and horns safely.',
      'Modular fuse boxes simplify troubleshooting and component testing.',
    ],
    disadvantages: [
      'Repeatedly blowing fuses points to elusive short circuits that require tedious wiring inspection.',
      'Corroded relay pins cause intermittent accessory failures.',
      'Faulty multifunction switches disable wipers, signals, and headlights simultaneously.',
    ],
    table: {
      title: 'Automotive Fuse Color Coding (Standard ATC Blade Fuses)',
      headers: ['Ampere Rating', 'Plastic Body Color'],
      rows: [
        ['3 Amp', 'Violet / Purple'],
        ['5 Amp', 'Tan / Brown'],
        ['10 Amp', 'Red'],
        ['15 Amp', 'Blue'],
        ['20 Amp', 'Yellow'],
        ['30 Amp', 'Green'],
      ],
    },
    diagram: {
      title: 'Headlight Relay Control Circuit',
      ascii:
        '  [Dash Switch (Low Current)] ──► [Relay Coil] ──(Closes Contacts)──► [Battery ──► Headlights (High Current)]',
      description: 'Using a relay to switch heavy headlight currents safely away from dash switches.',
    },
    workedExamples: [
      {
        problem: 'A pair of headlights draws a total of 120 Watts in a 12V vehicle electrical system. Calculate the required fuse amperage rating.',
        steps: [
          'Formula: Current (I) = Power (P) ÷ Voltage (V)',
          'Substitute values: P = 120 W, V = 12 V',
          'Calculation: I = 120 ÷ 12 = 10 Amps',
          'Select standard fuse rating slightly above operating current: 15 Amp fuse.'
        ],
        answer: 'Operating current is **10 Amps**; standard fuse rating is **15 Amps**.'
      },
      {
        problem: 'Why must a blown fuse never be replaced with a higher-amperage fuse or a piece of copper wire?',
        steps: [
          'A fuse blows because circuit current exceeded safety limits due to a short circuit or overload.',
          'Installing a higher-amperage fuse or copper wire allows excessive current to flow through thin wires.',
          'This melts wire insulation, causing electrical fires and destroying vehicle wiring harnesses.'
        ],
        answer: 'It removes circuit protection, allowing excessive current to melt wires and cause electrical fires.'
      }
    ],
    keyPoints: [
      'Fuses protect wiring harnesses from melting during circuit overloads and short circuits.',
      'Relays allow low-current dashboard switches to control high-current loads safely.',
      'Windshield wiper systems use electric motors and internal park switches for automated wiping.',
      'Never replace a blown fuse with a higher-amperage fuse or wire jumper.',
    ],
    topicSummary:
      'Accessory circuits—lighting, wipers, and horns—depend on fuses, relays, and switches for safe, reliable operation.',
    practiceQuestions: [
      { question: 'What is the function of an automotive fuse?', answer: 'To melt and break circuit continuity when current exceeds safe operating limits.', explanation: 'Sacrificial circuit protection.' },
      { question: 'Why are relays used in headlight circuits?', answer: 'To allow low-current dashboard switches to control high-current headlights safely.', explanation: 'Prevents switch melting.' },
      { question: 'What happens if you replace a blown 10A fuse with a 30A fuse?', answer: 'Circuit wiring can overheat and cause an electrical fire during a short circuit.', explanation: 'Removes overcurrent protection.' },
      { question: 'What color body indicates a standard 15-Amp automotive blade fuse?', answer: 'Blue.', explanation: 'Standard ISO color coding.' },
      { question: 'What component causes turn signal bulbs to flash on and off?', answer: 'Flasher unit (thermal or electronic relay).', explanation: 'Pulses circuit current.' },
      { question: 'What ensures windshield wipers return to the base of the windshield when switched off?', answer: 'Internal park switch mechanism inside the wiper motor.', explanation: 'Maintains power until parked.' },
    ],
  },
  {
    id: 'sss-auto-mech-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'Third Term',
    order: 23,
    title: 'Exhaust Systems & Emission Control',
    summary: 'Exhaust Manifolds, Catalytic Converters, Mufflers, Exhaust Gas Recirculation (EGR), Oxygen Sensors and Emission Standards.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Exhaust systems channel toxic combustion byproducts away from vehicle occupants while reducing noise and treating harmful tailpipe emissions. Understanding catalytic converters, oxygen sensors, EGR valves, and global emission standards is vital for environmental compliance and engine performance.',
    definitions: [
      { term: 'Catalytic Converter', meaning: 'An emissions control device using precious metal catalysts (platinum, palladium, rhodium) to convert toxic gases into harmless compounds.' },
      { term: 'Oxygen Sensor (Lambda Sensor)', meaning: 'An exhaust sensor measuring unburnt oxygen content to help the ECU maintain stoichiometric air-fuel ratios.' },
      { term: 'EGR (Exhaust Gas Recirculation)', meaning: 'A valve routing a portion of inert exhaust gases back into intake cylinders to lower combustion temperatures and reduce NOx.' },
      { term: 'DPF (Diesel Particulate Filter)', meaning: 'An exhaust filter trapping microscopic soot particles in diesel engine exhaust.' },
      { term: 'Tailpipe Emissions', meaning: 'Gaseous byproducts exiting vehicle exhaust pipes, including CO, HC, NOx, and CO₂.' },
    ],
    formulas: [
      { label: 'Catalytic Conversion Reactions', expression: '2CO + O₂ → 2CO₂   |   2NOx → N₂ + O₂   |   HC + O₂ → CO₂ + H₂O', notes: 'Converts carbon monoxide, nitrogen oxides, and unburnt hydrocarbons.' },
      { label: 'Lambda Ratio', expression: 'Lambda (λ) = Actual Air-Fuel Ratio ÷ Stoichiometric Ratio (14.7)', notes: 'λ = 1.0 is ideal stoichiometric combustion.' },
    ],
    sections: [
      {
        heading: 'Exhaust Components & Catalytic Converter Operation',
        paragraphs: [
          'The exhaust system begins at the exhaust manifold, collecting hot gases from cylinder ports and routing them through front pipes, catalytic converters, resonators, and mufflers. Mufflers use internal baffling chambers and sound-absorbing fiberglass packing to cancel out deafening combustion pressure waves.',
          'Catalytic converters feature ceramic honeycomb matrices coated in platinum, palladium, and rhodium. A three-way catalyst simultaneously oxidizes carbon monoxide and unburnt hydrocarbons into carbon dioxide and water vapor, while reducing nitrogen oxides into harmless nitrogen and oxygen gas.'
        ]
      },
      {
        heading: 'Emission Control Systems: EGR, O2 Sensors and DPF',
        paragraphs: [
          'To meet strict environmental emission standards, modern engines employ multiple auxiliary controls. Oxygen sensors upstream and downstream of the catalytic converter monitor combustion efficiency, sending real-time feedback to the ECU.',
          'EGR valves lower peak combustion temperatures to suppress toxic nitrogen oxide (NOx) formation, while Diesel Particulate Filters (DPF) trap black soot on diesel vehicles, periodically burning it off during high-speed regeneration cycles.'
        ]
      }
    ],
    typesList: [
      { name: 'Three-Way Catalytic Converters', example: 'Standard on petrol vehicles oxidizing CO and HC while reducing NOx.', description: 'Comprehensive emission reduction.' },
      { name: 'Exhaust Gas Recirculation (EGR)', example: 'Recirculating inert exhaust gases to lower combustion temperature.', description: 'Suppresses NOx emissions.' },
      { name: 'Diesel Particulate Filters (DPF)', example: 'Ceramic trap capturing soot in diesel exhaust.', description: 'Eliminates black diesel smoke.' },
    ],
    characteristics: [
      'Catalytic converters require high operating temperatures (approx. 400°C+) to achieve chemical conversion efficiency.',
      'Leaded petrol destroys catalytic converters instantly by coating precious metal catalyst sites.',
      'Clogged catalytic converters cause severe engine power loss, sluggish acceleration, and overheating exhaust pipes.',
      'Oxygen sensors degrade over time, causing poor fuel economy and black exhaust smoke.',
    ],
    advantages: [
      'Catalytic converters eliminate over 90% of toxic carbon monoxide, hydrocarbons, and nitrogen oxides.',
      'EGR systems reduce harmful smog-forming NOx emissions without sacrificing engine reliability.',
      'Mufflers quiet ear-splitting engine combustion noise to peaceful levels.',
    ],
    disadvantages: [
      'Damaged or clogged exhaust systems choke engine breathability, destroying fuel economy and power.',
      'Precious metal catalysts (platinum, rhodium) make replacement catalytic converters expensive.',
      'Diesel DPF filters can clog if vehicles only take short urban trips without high-speed regeneration runs.',
    ],
    table: {
      title: 'Major Pollutants and Emission Control Devices',
      headers: ['Pollutant', 'Source', 'Controlled By'],
      rows: [
        ['Carbon Monoxide (CO)', 'Incomplete fuel combustion', 'Three-way catalytic converter (oxidation)'],
        ['Hydrocarbons (HC)', 'Unburnt fuel / fuel evaporation', 'Catalytic converter & EVAP carbon canister'],
        ['Nitrogen Oxides (NOx)', 'High combustion chamber temperature', 'EGR valve & catalytic converter (reduction)'],
        ['Particulate Matter (PM)', 'Diesel soot combustion', 'Diesel Particulate Filter (DPF)'],
      ],
    },
    diagram: {
      title: 'Exhaust Gas Flow Path',
      ascii:
        '  [Exhaust Manifold] ──► [Oxygen Sensor] ──► [Catalytic Converter] ──► [Resonator] ──► [Muffler] ──► [Tailpipe]',
      description: 'Sequential routing of exhaust gases from engine block to tailpipe.',
    },
    workedExamples: [
      {
        problem: 'A vehicle suffers from severe lack of power, sluggish acceleration, and a glowing red-hot exhaust manifold after a long drive. What is the most likely exhaust system fault?',
        steps: [
          'A glowing red-hot exhaust manifold combined with severe power loss indicates trapped exhaust gases unable to escape.',
          'This is caused by a collapsed or severely clogged catalytic converter acting as a cork in the exhaust pipe.',
          'Action: Replace or clear the blocked catalytic converter.'
        ],
        answer: 'Severely clogged or collapsed catalytic converter choking exhaust flow.'
      },
      {
        problem: 'What is the function of the Exhaust Gas Recirculation (EGR) valve?',
        steps: [
          'High combustion temperatures cause nitrogen and oxygen in the air to bond into toxic nitrogen oxides (NOx).',
          'The EGR valve routes a metered amount of inert exhaust gas back into the intake airstream.',
          'This dilutes the mixture slightly, lowering peak combustion temperature and suppressing NOx formation.'
        ],
        answer: 'Routes inert exhaust gas into intake to lower combustion temperature and suppress toxic NOx.'
      }
    ],
    keyPoints: [
      'Exhaust systems channel toxic gases away from occupants, quiet noise, and clean emissions.',
      'Three-way catalytic converters use platinum, palladium, and rhodium to convert CO, HC, and NOx into harmless gases.',
      'Oxygen sensors provide real-time feedback to the ECU to maintain stoichiometric air-fuel ratios.',
      'EGR valves and DPF filters suppress NOx and diesel soot emissions respectively.',
    ],
    topicSummary:
      'Exhaust and emission control systems utilize catalytic converters, oxygen sensors, and EGR valves to eliminate toxic pollutants and quiet engine noise.',
    practiceQuestions: [
      { question: 'What are the three main toxic pollutants targeted by a three-way catalytic converter?', answer: 'Carbon Monoxide (CO), Unburnt Hydrocarbons (HC), and Nitrogen Oxides (NOx).', explanation: 'Primary tailpipe emissions.' },
      { question: 'What precious metals coat the honeycomb matrix inside a catalytic converter?', answer: 'Platinum, Palladium, and Rhodium.', explanation: 'Precious metal catalysts.' },
      { question: 'What is the function of the Exhaust Gas Recirculation (EGR) valve?', answer: 'To lower peak combustion temperatures and suppress toxic NOx emissions.', explanation: 'Inert exhaust gas dilution.' },
      { question: 'What causes a catalytic converter to clog or fail prematurely?', answer: 'Unburnt fuel from engine misfires, oil consumption, or using leaded petrol.', explanation: 'Melts ceramic honeycomb or poisons catalyst.' },
      { question: 'What does an oxygen (Lambda) sensor measure?', answer: 'Unburnt oxygen content in exhaust gases.', explanation: 'ECU feedback for air-fuel ratio.' },
      { question: 'What device traps black soot particles in diesel exhaust?', answer: 'Diesel Particulate Filter (DPF).', explanation: 'Trap and regeneration filter.' },
    ],
  },
  {
    id: 'sss-auto-mech-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-auto-mech',
    term: 'Third Term',
    order: 24,
    title: 'Garage Diagnostics, Fault Finding & Capstone Synthesis',
    summary: 'OBD-II Diagnostic Trouble Codes (DTCs), Multimeter Testing, Compression Testing, Exhaust Gas Analysis & Capstone Synthesis of Automotive Engineering.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Professional automotive repair culminates in systematic diagnostic fault finding. When a check engine light illuminates or an engine misfires, guessing wastes time and money. Mastering OBD-II scan tools, digital multimeters, engine compression testing, and synthesizing all three terms of automobile technology turns apprentice mechanics into master master technicians.',
    definitions: [
      { term: 'OBD-II (On-Board Diagnostics II)', meaning: 'A standardized computerized vehicle diagnostic system monitoring emissions and powertrain performance via 16-pin scan ports.' },
      { term: 'DTC (Diagnostic Trouble Code)', meaning: 'A standardized alpha-numeric code (e.g., P0300) stored by the ECU indicating a specific vehicle system fault.' },
      { term: 'Engine Compression Test', meaning: 'A diagnostic procedure measuring peak cylinder pressure during cranking to assess piston ring and valve sealing.' },
      { term: 'Voltage Drop Test', meaning: 'A multimeter test measuring electrical resistance and voltage loss across faulty connections or wiring.' },
      { term: 'Capstone Synthesis', meaning: 'The integrated mastery of safety, engine theory, fuel/ignition systems, drivetrains, brakes, suspension, and electrical diagnostics.' },
    ],
    formulas: [
      { label: 'Standard Compression Test Specification', expression: 'Normal Compression Pressure ≈ 1,000 – 1,400 kPa (150 – 200 psi)', notes: 'All cylinders should read within 10% of each other.' },
      { label: 'Voltage Drop Limit', expression: 'Maximum Acceptable Voltage Drop across Power/Ground Cables ≤ 0.2V to 0.5V', notes: 'Excessive voltage drop indicates high electrical resistance (corrosion/loose ground).' },
    ],
    sections: [
      {
        heading: 'Systematic Fault Finding: OBD-II Scans & Multimeter Testing',
        paragraphs: [
          'Modern diagnostic troubleshooting follows logical flowcharts. When facing an engine fault, the technician first connects an OBD-II scan tool to retrieve Diagnostic Trouble Codes (DTCs). A code like P0300 indicates a random/multiple cylinder misfire, guiding testing toward ignition coils, spark plugs, or fuel injectors rather than blind guessing.',
          'Digital multimeters verify electrical integrity. Voltage drop testing pinpoints hidden corrosion in starter cables by measuring voltage loss across a circuit under load, instantly exposing high resistance.'
        ]
      },
      {
        heading: 'Mechanical Diagnostics: Compression Testing & Exhaust Gas Analysis',
        paragraphs: [
          'When an engine lacks power or misfires despite good spark and fuel, mechanical health must be tested via a cylinder compression gauge. Low compression on adjacent cylinders indicates a blown head gasket, while low compression on a single cylinder points to stuck valves or worn piston rings.',
          'Four-gas exhaust analyzers measure CO, HC, CO₂, and NOx concentrations, revealing rich or lean fuel mixtures and catalytic converter efficiency.'
        ]
      }
    ],
    typesList: [
      { name: 'Computerized OBD-II Diagnostics', example: 'Retrieving DTC fault codes and live sensor data streams.', description: 'Primary electronic diagnostic method.' },
      { name: 'Electrical Multimeter Testing', example: 'Measuring voltage, resistance, and voltage drop across circuits.', description: 'Essential electrical troubleshooting.' },
      { name: 'Mechanical Compression & Leak-Down Tests', example: 'Assessing cylinder ring and valve sealing integrity.', description: 'Core engine mechanical diagnostic test.' },
    ],
    characteristics: [
      'Diagnostic Trouble Codes (DTCs) point to a symptom area, requiring technician testing to confirm root cause.',
      'Compression test pressures across all cylinders should not vary by more than 10%.',
      'Voltage drop testing is superior to resistance testing because it tests circuits under actual operating current loads.',
      'Comprehensive vehicle service integrates safety, mechanics, hydraulics, and electronics seamlessly.',
    ],
    advantages: [
      'Systematic diagnostic procedures eliminate guesswork, saving repair time and customer expense.',
      'OBD-II live data streaming allows technicians to view sensor performance while the engine is running.',
      'Mastery of automotive technology unlocks rewarding careers in fleet management, racing, and service engineering.',
    ],
    disadvantages: [
      'Over-reliance on scan codes without understanding underlying mechanical principles leads to misdiagnoses.',
      'Advanced diagnostic scanners and lab scopes require ongoing software updates and training.',
      'Complex wiring harnesses and computer networks make electrical troubleshooting challenging.',
    ],
    table: {
      title: 'Diagnostic Trouble Code (DTC) Categories',
      headers: ['DTC Prefix', 'System Category', 'Example Code & Meaning'],
      rows: [
        ['P (Powertrain)', 'Engine, transmission, emissions', 'P0301: Cylinder 1 Misfire Detected'],
        ['B (Body)', 'Airbags, climate control, lighting', 'B0010: Driver Airbag Deployment Loop Malfunction'],
        ['C (Chassis)', 'ABS brakes, steering, suspension', 'C0035: Left Front Wheel Speed Sensor Circuit'],
        ['U (Network)', 'CAN bus communication between computers', 'U0100: Lost Communication with ECM/PCM'],
      ],
    },
    diagram: {
      title: 'Four-Step Diagnostic Troubleshooting Process',
      ascii:
        '  [1. Verify Customer Complaint] ──► [2. Retrieve OBD-II Codes / Inspect] ──► [3. Test Root Cause] ──► [4. Repair & Verify]',
      description: 'The standardized diagnostic workflow for professional automotive technicians.',
    },
    workedExamples: [
      {
        problem: 'During a cylinder compression test on a 4-cylinder engine, cylinders 1, 2, and 4 read 160 psi, but cylinder 3 reads 0 psi. A squirt of engine oil into cylinder 3 raises compression to 15 psi. What is the diagnosis?',
        steps: [
          'Cylinders 1, 2, and 4 have healthy, even compression (160 psi). Cylinder 3 is extremely low (0 psi).',
          'Adding oil temporarily seals worn piston rings, but compression only rose slightly to 15 psi (not up to 160 psi).',
          'This proves the loss of compression is not due to worn piston rings, but rather a burnt, stuck, or cracked valve (or blown head gasket between cylinder 3 and an oil/coolant passage).'
        ],
        answer: 'Burnt/stuck valve or cylinder head gasket failure (piston rings are not the primary cause since oil did not restore pressure).'
      },
      {
        problem: 'A starter motor cranks slowly despite a fully charged 12.6V battery. A voltage drop test between battery positive terminal and starter solenoid terminal shows 2.5V while cranking. Evaluate this result.',
        steps: [
          'Normal voltage drop across a heavy positive battery cable under cranking load should not exceed 0.2V to 0.5V.',
          'A reading of 2.5V indicates immense electrical resistance in the cable or terminals.',
          'Conclusion: Clean or replace corroded/loose battery cables.'
        ],
        answer: 'Excessive voltage drop (2.5V) indicates high resistance due to corroded or loose battery cables.'
      }
    ],
    keyPoints: [
      'Systematic fault finding uses OBD-II scan tools, multimeters, and mechanical testing to isolate root causes without guesswork.',
      'OBD-II DTCs categorize faults into Powertrain (P), Body (B), Chassis (C), and Network (U) systems.',
      'Cylinder compression testing evaluates piston ring and valve sealing integrity.',
      'Voltage drop testing pinpoints hidden electrical resistance in high-current circuits.',
    ],
    topicSummary:
      'Garage diagnostics and fault finding integrate electronic scan data, electrical testing, and mechanical engine testing into a cohesive problem-solving workflow.',
    practiceQuestions: [
      { question: 'What does OBD-II stand for?', answer: 'On-Board Diagnostics II.', explanation: 'Standardized vehicle computer diagnostic system.' },
      { question: 'What does a Diagnostic Trouble Code starting with "P" represent?', answer: 'Powertrain (Engine and Transmission) systems.', explanation: 'P-codes cover engine management.' },
      { question: 'What does a cylinder compression test diagnose?', answer: 'Piston ring sealing and valve closing integrity.', explanation: 'Measures peak cylinder cranking pressure.' },
      { question: 'Why is a voltage drop test preferred over resistance testing for heavy electrical circuits?', answer: 'It tests circuits under actual operating current load.', explanation: 'Accurately reveals hidden corrosion.' },
      { question: 'What causes low compression on two adjacent cylinders?', answer: 'A blown head gasket between the two cylinders.', explanation: 'Loss of inter-cylinder sealing.' },
      { question: 'What is the capstone synthesis of automobile technology?', answer: 'The integrated mastery of safety, engine theory, fuel systems, drivetrains, brakes, suspension, and diagnostics.', explanation: 'Holistic mechanical engineering competence.' },
    ],
  },
];
