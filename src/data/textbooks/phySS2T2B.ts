import type {LessonTopic} from '../../types';

export const PHY_SS2_T2B_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-physics-t2-s2',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'physics',
    order: 13,
    title: 'Heat Energy & Latent Heat Problems',
    summary:
      'Advanced calorimetry mixing ice + hot water + steam, measuring specific latent heat of fusion (l_f) & vaporization (l_v) electrically, and ice–steam equilibrium checks.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Drop ice cubes into warm juice or bubble steam into cold water—who wins, ice or water? These classic multi-stage WAEC latent-heat calculations look scary until you list every single phase-change box cleanly before solving!',
    definitions: [
      {term: 'Ice–Water Mixing Check', meaning: 'Before solving final temperature θ, ALWAYS check whether hot water cools to 0 °C releasing enough heat to melt ALL the ice first!'},
      {term: 'Calorimetric Heat Balance', meaning: 'Total heat lost by cooling/condensing species equals total heat gained by warming/melting species (ignoring surroundings).'},
      {term: 'Electrical Latent Heat Method', meaning: 'Supplying electric heat P t = m l_f (or m l_v) while collecting melted ice mass m (subtracting room-temp control melt!).'},
      {term: 'Control Funnel (Zero-Heater Check)', meaning: 'Identical unpowered funnel holding crushed ice beside the heater funnel to measure and subtract natural background room-heat melting.'},
      {term: 'Regelation', meaning: 'Melting of ice under high pressure (lowering melting point below 0 °C!) and immediate refreezing when pressure releases (wire passing straight through an ice block!).'},
    ],
    formulas: [
      {label: 'Electrical Latent Heat', expression: 'm l_v = I V t = P t', notes: 'Subtract background mass loss!'},
      {label: 'Steam Condensation Mix', expression: 'm_s l_v + m_s c_w(100 − θ) = m_w c_w(θ − θ_w)', notes: 'Always include cooling condensed water!'},
      {label: 'Ice Melting Mix', expression: 'm_i l_f + m_i c_w(θ − 0) = m_w c_w(θ_w − θ)', notes: 'Include warming melted ice water!'},
    ],
    sections: [
      {
        heading: 'The #1 Multi-Stage Calorimetry Trap!',
        paragraphs: ['When 10 g of ice melts in hot water, students compute m_i l_f and FORGET the next step: that melted 0 °C water MUST ALSO warm up to final mixture temperature θ! Always write BOTH terms: m_i l_f + m_i c_w (θ − 0)! Similarly, condensed 100 °C steam MUST ALSO cool down from 100 °C to θ!'],
      },
      {
        heading: 'Effect of Pressure & Dissolved Salt on Melting Point',
        paragraphs: ['Adding impurities (salt!) lowers water’s freezing point below 0 °C (de-icing snowy roads and making ice cream!). Raising pressure lowers ice’s melting point (why ice skates glide effortlessly on a microscopic pressure-melted water film and why regelation lets a weighted copper wire slice cleanly through solid ice without splitting it!).'],
      },
    ],
    typesList: [
      {name: 'Ice + Hot Water Mix', description: 'Check if all ice melts first!', example: 'If hot water heat < m_i l_f, final T stays 0 °C!'},
      {name: 'Steam + Cold Water Mix', description: 'Condenses + cools from 100 °C → θ.', example: 'Rapid industrial heating via steam pipes!'},
      {name: 'Background-Corrected Heater', description: 'Control funnel cancels room heat.', example: 'True mass = m_heated − m_control.'},
    ],
    characteristics: [
      'Impurities (salt) LOWER melting point of ice AND RAISE boiling point of water!',
      'Using crushed ice ensures tight contact around heating coils and exact 0 °C equilibrium.',
    ],
    advantages: [
      'Steam condensation heats giant industrial boilers and hospital sterilizers far faster than hot water alone.',
    ],
    disadvantages: [
      'Forgetting background melting or calorimeter mass skews lab l_f and l_v estimates badly.',
    ],
    table: {
      title: 'Effects of Impurities & Pressure on Water Phase Changes',
      headers: ['Change Applied', 'Melting Point (Ice)', 'Boiling Point (Water)'],
      rows: [
        ['Dissolved Salt (Impurity)', 'LOWERS (< 0 °C)', 'RAISES (> 100 °C)'],
        ['Increased Pressure', 'LOWERS slightly (regelation!)', 'RAISES sharply (~120 °C!)'],
        ['Decreased Pressure', 'Raises slightly', 'LOWERS (< 100 °C on mountains!)'],
      ],
    },
    diagram: {
      title: 'Electrical l_f Apparatus With Background Control Funnel',
      ascii:
        '   [ Powered Heater Funnel ]     [ Unpowered Control Funnel ]\n' +
        '       (crushed ice, 0°C)            (crushed ice, 0°C)\n' +
        '          |                              |\n' +
        '     m₁ g water                     m₂ g water (room heat!)\n' +
        '   Net ice melted by heater = (m₁ − m₂)  ==>  l_f = (I·V·t)/(m₁−m₂)',
      description: 'Running an identical unpowered funnel alongside the heater funnel subtracts ambient room melting directly for accurate l_f.',
    },
    workedExamples: [
      {
        problem: '50 g of dry steam at 100 °C is bubbled into 0.50 kg of water at 20 °C (ignore calorimeter). Find final temperature θ. (l_v = 2.26×10⁶ J/kg, c_w = 4,200 J/kg·K).',
        steps: [
          'Check if all steam condenses to 100 °C: max heat water absorbs 20→100 °C = 0.5 × 4,200 × 80 = 168,000 J.',
          'Heat from condensing 0.05 kg steam = 0.05 × 2.26×10⁶ = 113,000 J (< 168,000 J → ALL steam condenses!).',
          'Equate Lost = Gained: 113,000 + (0.05 × 4,200)(100 − θ) = (0.50 × 4,200)(θ − 20).',
          '113,000 + 210(100 − θ) = 2,100(θ − 20) → 113,000 + 21,000 − 210θ = 2,100θ − 42,000.',
          '176,000 = 2,310θ → θ = 76.2 °C.',
        ],
        answer: 'Final equilibrium temperature θ ≈ 76.2 °C.',
      },
    ],
    keyPoints: [
      'ALWAYS check whether all ice melts / all steam condenses first!',
      'Don’t forget the second term: melted ice warming up OR condensed steam cooling down!',
      'Salt LOWERS freezing point & RAISES boiling point.',
      'Control funnel cancels room-heat error in electrical l_f practicals.',
    ],
    topicSummary:
      'Multi-stage latent-heat mixtures combine sensible and phase-change terms accurately, safeguarded by ice/steam boundary checks, background control funnels, and pressure/impurity rules.',
    practiceQuestions: [
      {question: 'Why is a second unpowered funnel used in the electrical experiment to measure l_f of ice?', answer: 'To measure background ice melted by surrounding room air so it can be subtracted from the heated funnel’s total mass.'},
      {question: 'Define regelation and give one vivid demonstration of it.', answer: 'Ice melts under pressure and refreezes once pressure lifts; e.g., a thin weighted wire slicing straight through an ice block while the block stays intact behind it.'},
      {question: 'How does adding table salt change (a) the melting point of ice and (b) the boiling point of water?', answer: '(a) Lowers melting point below 0 °C; (b) Raises boiling point above 100 °C.'},
      {question: 'A 500 W immersion heater boils off 0.2 kg of water already at 100 °C in 904 s. Calculate l_v.', answer: 'Q = 500 × 904 = 452,000 J → l_v = 452,000 ÷ 0.2 = 2.26 × 10⁶ J/kg.'},
      {question: 'Why must steam be "dry" (passed through a steam trap) when finding l_v by mixtures?', answer: 'Wet water droplets already condensed carry zero latent heat, giving a falsely low measured value of l_v.'},
      {question: 'What is the final temperature if 1 kg of ice at 0 °C mixes with only 0.2 kg of water at 20 °C?', answer: 'Hot water releases only 16,800 J (far less than 336,000 J to melt all ice) → stays at 0 °C!' },
    ],
  },
  {
    id: 'ss2-physics-t2-s3',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'physics',
    order: 14,
    title: 'Vapour Pressure & Dew Point',
    summary:
      'Saturated vs unsaturated vapours, why SVP ignores Boyle’s law, wet-and-dry bulb hygrometer, dew-point formation (fog, mist, clouds, frost), and boiling vs atmospheric altitude.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Step outside at dawn and sparkling dew coats every blade of grass—yet by 9 a.m. it vanishes without a trace! Understanding saturated vapour pressure and dew point explains weather forecasts, fog, harmattan dryness, and why your freezer builds frost!',
    definitions: [
      {term: 'Saturated Vapour', meaning: 'Vapour in dynamic equilibrium with its own liquid surface—rate of evaporation strictly equals rate of condensation.'},
      {term: 'Unsaturated Vapour', meaning: 'Vapour NOT yet in equilibrium with its liquid; obeys Boyle’s and Charles’ laws approximately until squeezed to saturation.'},
      {term: 'Wet-and-Dry Bulb Hygrometer', meaning: 'Dual-thermometer weather station device measuring relative humidity from the cooling depression of a damp muslin wick.'},
      {term: 'Mist & Fog', meaning: 'Clouds formed right near ground level when moist air cools below its dew point and condenses around dust particles.'},
      {term: 'Frost / Hail / Snow', meaning: 'Solid precipitation when water vapour desublimes or freezes below 0 °C.'},
    ],
    formulas: [
      {label: 'Relative Humidity (%)', expression: 'RH = (SVP at Dew Point / SVP at Air Temp) × 100%', notes: 'Also = (mass vapour / max saturation mass) × 100%.'},
      {label: 'Hygrometer Depression', expression: 'Depression = T_dry − T_wet', notes: 'Large gap = DRY air (low RH)!'},
    ],
    sections: [
      {
        heading: 'Saturated vs Unsaturated Vapour (Key Law Difference!)',
        paragraphs: ['Squeeze unsaturated vapour in a syringe → pressure rises obeying Boyle’s law! Squeeze SATURATED vapour at constant temperature → pressure stays COMPLETELY CONSTANT (excess vapour simply condenses back into liquid!). SVP depends STRICTLY on TEMPERATURE (rising sharply as T climbs!).'],
      },
      {
        heading: 'Reading a Wet-and-Dry Bulb Hygrometer',
        paragraphs: ['If the air is DRY (harmattan, low RH), water evaporates rapidly off the wet bulb muslin, absorbing latent heat → wet bulb drops FAR BELOW dry bulb! On a rainy muggy day (RH ≈ 95–100%), evaporation nearly stops → both thermometers read almost identically!'],
      },
    ],
    typesList: [
      {name: 'Dew', description: 'Water droplets condensing on cool night grass.', example: 'Grass cools below dew point.'},
      {name: 'Mist vs Fog', description: 'Suspended micro-droplets near ground.', example: 'Fog cuts visibility < 1 km.'},
      {name: 'Clouds', description: 'Rising moist air cools past dew point high aloft.', example: 'Cumulus & rain clouds.'},
    ],
    characteristics: [
      'Air at 100% RH feels clammy and stops sweat drying; RH around 45–60% feels crisp and comfortable.',
      'SVP equals 760 mmHg for pure water at exactly 100 °C!',
    ],
    advantages: [
      'Hygrometers guide agriculture, greenhouse farming, textile mills, and aviation weather briefings.',
    ],
    disadvantages: [
      'Morning fog disrupts road and airport visibility; extreme dryness cracks skin and sparks bushfires.',
    ],
    table: {
      title: 'Saturated Vapour vs Unsaturated Vapour',
      headers: ['Property', 'Unsaturated Vapour', 'Saturated Vapour'],
      rows: [
        ['In Equilibrium w/ Liquid?', 'No', 'Yes (evap rate = cond rate)'],
        ['Obeys Boyle’s Law?', 'Approximately YES', 'NO (P constant at fixed T!)'],
        ['Effect of Compressing (const T)', 'Pressure rises', 'Excess vapour condenses!'],
        ['Depends On', 'Volume AND Temperature', 'Temperature ONLY'],
      ],
    },
    diagram: {
      title: 'Wet-and-Dry Bulb Hygrometer Comparison',
      ascii:
        '    Dry Bulb [30°C]      Wet Bulb [22°C] (damp wick)\n' +
        '       |                    |  <-- fast evap cools wet bulb!\n' +
        '       |                    [=== muslin ===]---> [water]\n' +
        '    Gap = 8°C  ==>  DRY air (low Relative Humidity)!',
      description: 'A wide temperature gap between dry and wet bulbs reveals rapid evaporation in dry air; a near-zero gap indicates humid saturated air.',
    },
    workedExamples: [
      {
        problem: 'In a room at 25 °C, the SVP of water is 24 mmHg. If dew forms when a shiny metal can cools to 15 °C (where SVP = 12.6 mmHg), calculate the relative humidity.',
        steps: [
          'RH = (SVP at dew point ÷ SVP at room temp) × 100%.',
          'RH = (12.6 ÷ 24) × 100% = 52.5%.',
        ],
        answer: 'Relative humidity = 52.5%.',
      },
    ],
    keyPoints: [
      'SVP depends strictly on temperature — compressing saturated vapour condenses it instead of raising P!',
      'At water’s boiling point (100 °C), SVP = external air pressure (760 mmHg).',
      'Large wet/dry bulb gap = LOW humidity (dry harmattan); zero gap = 100% RH.',
      'Fog and dew form whenever air cools down to its dew point.',
    ],
    topicSummary:
      'Saturated vapours resist Boyle’s law by condensing under pressure and govern boiling when SVP matches ambient pressure, while wet/dry hygrometers link dew-point cooling directly to relative humidity.',
    practiceQuestions: [
      {question: 'Does saturated vapour obey Boyle’s law at constant temperature? Explain.', answer: 'No—reducing volume condenses excess vapour into liquid, keeping vapour pressure strictly constant.'},
      {question: 'What does it mean if wet-bulb and dry-bulb thermometers show the exact same reading?', answer: 'The air is completely saturated (100% relative humidity), so zero net evaporation occurs.'},
      {question: 'Why does moisture mist form outside an icy cold soda can on a humid afternoon?', answer: 'Air touching the cold can cools below its dew point, condensing invisible water vapour into liquid droplets.'},
      {question: 'Define boiling point strictly in terms of Saturated Vapour Pressure.', answer: 'Temperature at which a liquid’s SVP equals the external atmospheric pressure.'},
      {question: 'If water vapour mass in 1 m³ of air is 10 g and saturation needs 25 g at that temp, find RH.', answer: '(10/25) × 100% = 40%.'},
      {question: 'Why does wet laundry dry so fast during dry Harmattan mornings?', answer: 'Relative humidity is very low, allowing rapid evaporation from fabrics.'},
    ],
  },
  {
    id: 'ss2-physics-t2-s4',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'physics',
    order: 15,
    title: 'Wave Properties & Stationary Waves',
    summary:
      'Superposition principle, standing (stationary) waves vs progressive waves, nodes (N) & antinodes (A), spacing (λ/2 and λ/4), harmonics on stretched strings (fₙ = n f₁), and Young’s double-slit concept.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Pluck a taut guitar string and blur! Instead of racing away off the fretboard, the string hums in graceful glowing loops frozen in place! Those trapped rhythms are STATIONARY (standing) waves—responsible for every guitar chord, drumbeat, and flute melody ever played!',
    definitions: [
      {term: 'Stationary (Standing) Wave', meaning: 'Wave pattern formed by superposing two identical waves travelling in opposite directions—no net energy travels along the medium!'},
      {term: 'Node (N)', meaning: 'Fixed point of permanently ZERO displacement/amplitude along a stationary wave.'},
      {term: 'Antinode (A)', meaning: 'Point oscillating with MAXIMUM possible amplitude midway between two nodes.'},
      {term: 'Fundamental Mode (1st Harmonic)', meaning: 'Lowest natural vibrating frequency (one loop N–A–N, length L = ½λ).'},
      {term: 'Overtones & Harmonics', meaning: 'Higher allowed resonant modes (2nd harmonic = 2f₁, 3rd harmonic = 3f₁ on strings!).'},
      {term: 'Superposition Principle', meaning: 'Total displacement at any overlap point equals the algebraic sum of individual wave displacements.'},
    ],
    formulas: [
      {label: 'Node-to-Node Spacing', expression: 'N → N = λ / 2,   N → A = λ / 4', notes: 'CRITICAL spacing rule!'},
      {label: 'Stretched String Harmonics', expression: 'L = n (λ / 2)   ⇒   fₙ = n f₁ = (n / 2L) √(T / μ)', notes: 'n = 1, 2, 3… (all integers!).'},
      {label: 'Young’s Double Slit Fringe', expression: 'y = (λ D) / d', notes: 'Fringe spacing y rises with larger λ or D!'},
    ],
    sections: [
      {
        heading: 'Counting Loops on a Vibrating String (Instant Exam Rule!)',
        paragraphs: ['Count the number of fat loops (n): each loop = ½λ!'],
        bullets: [
          '1 loop (N–A–N): L = ½λ → f₁ (fundamental / 1st harmonic).',
          '2 loops (N–A–N–A–N): L = λ → f₂ = 2f₁ (1st overtone / 2nd harmonic!).',
          '3 loops: L = (3/2)λ → f₃ = 3f₁ (2nd overtone / 3rd harmonic!).',
        ],
      },
      {
        heading: 'Coherence & Young’s Double-Slit Proof',
        paragraphs: ['Thomas Young proved light acts as a wave by shining coherent monochromatic light through two tiny slits—producing alternating bright (constructive, Δx = nλ) and dark (destructive, Δx = (n+½)λ) interference fringes on a screen!'],
      },
    ],
    typesList: [
      {name: 'Progressive Wave', description: 'Transports energy forward; all points hit same A.', example: 'Ocean ripples, radio broadcast.'},
      {name: 'Stationary Wave', description: 'Energy trapped locally; nodes stay frozen at 0.', example: 'Violin string, microwave oven hot spots.'},
    ],
    characteristics: [
      'Two consecutive nodes sit ½λ apart; node to adjacent antinode sits ¼λ apart.',
      'All particles inside the same loop oscillate strictly IN PHASE; particles in adjacent loops are 180° out of phase!',
    ],
    advantages: [
      'Standing-wave harmonics tune every string, brass, and wind instrument cleanly.',
    ],
    disadvantages: [
      'Uneven microwave standing waves create hot/cold food spots (solved by spinning turntables!).',
    ],
    table: {
      title: 'Progressive Waves vs Stationary (Standing) Waves',
      headers: ['Feature', 'Progressive Wave', 'Stationary Wave'],
      rows: [
        ['Energy Transfer', 'Travels steadily outward', 'Zero net energy transfer (trapped)'],
        ['Amplitude Along Wave', 'Equal everywhere (ideal)', 'Varies 0 (nodes) → Max (antinodes)'],
        ['Fixed Zero Points?', 'No (nodes move!)', 'Yes (nodes stay stationary!)'],
        ['Phase Between Neighbours', 'Varies continuously', 'Same inside loop; 180° flip across node'],
      ],
    },
    diagram: {
      title: 'First Three Standing-Wave Modes on a Stretched String',
      ascii:
        '   n=1 (f₁):  N-------A-------N   (L = λ/2, 1 loop)\n' +
        '   n=2 (2f₁): N---A---N---A---N   (L = λ,   2 loops)\n' +
        '   n=3 (3f₁): N--A--N--A--N--A--N (L = 3λ/2, 3 loops)',
      description: 'Each fixed end must be a node; adding one extra loop adds ½λ and raises frequency by one integer multiple of f₁.',
    },
    workedExamples: [
      {
        problem: 'A stretched string 0.80 m long vibrates in its 2nd harmonic (2 loops) at frequency 200 Hz. Find: (a) wavelength λ, (b) wave speed on the string, and (c) fundamental frequency f₁.',
        steps: [
          '2 loops = 1 full wavelength → λ = L = 0.80 m.',
          '(b) Wave speed v = f λ = 200 × 0.80 = 160 m/s.',
          '(c) Fundamental f₁ = f₂ ÷ 2 = 200 ÷ 2 = 100 Hz.',
        ],
        answer: '(a) λ = 0.80 m; (b) v = 160 m/s; (c) f₁ = 100 Hz.',
      },
    ],
    keyPoints: [
      'N → N = λ/2; N → A = λ/4.',
      'Stationary waves trap energy locally with fixed zero-amplitude nodes.',
      'Strings produce ALL integer harmonics: f₁, 2f₁, 3f₁, 4f₁…',
      'Fringe spacing y = λD/d (wider slits shrink fringe spacing!).',
    ],
    topicSummary:
      'Opposing wave superposition locks standing waves into fixed node/antinode patterns (λ/2 spacing) powering musical harmonics, Young’s interference proof, and cavity resonators.',
    practiceQuestions: [
      {question: 'State three differences between progressive and stationary waves.', answer: 'Progressive transfers energy outward, has equal amplitude, no fixed nodes; stationary traps energy locally, varies amplitude 0→max, has fixed nodes.'},
      {question: 'The distance between two adjacent nodes on a vibrating rope is 15 cm. Calculate the wavelength.', answer: 'λ/2 = 15 cm → λ = 30 cm (0.30 m).'},
      {question: 'What is the distance between a node and its nearest antinode if λ = 40 cm?', answer: 'λ/4 = 10 cm.'},
      {question: 'A string has fundamental frequency 120 Hz. Find the frequencies of its 1st and 2nd overtones.', answer: '1st overtone (2nd harmonic) = 240 Hz; 2nd overtone (3rd harmonic) = 360 Hz.'},
      {question: 'Why does a microwave oven need a rotating glass turntable?', answer: 'To move food steadily through standing-wave nodes (cold spots) and antinodes (hot spots) for even heating.'},
      {question: 'State the two conditions required for a visible steady double-slit interference pattern.', answer: 'The two sources must be coherent (constant phase difference, same frequency) and monochromatic (single wavelength) with similar amplitudes.'},
    ],
  },
  {
    id: 'ss2-physics-t2-s5',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'physics',
    order: 16,
    title: 'Sound Pipes, Beats & Resonance Tube',
    summary:
      'Closed vs open air-column pipes (odd vs all harmonics!), end correction (c), resonance-tube measurement of speed of sound, and beat frequency (f_beat = |f₁ − f₂|).',
    readMinutes: 19,
    notes: [],
    introduction:
      'Blow across the top of a soda bottle and hear a haunting musical hum! Hold two tuning forks slightly out of tune together and hear a rhythmic "WAA–waa–WAA–waa" pulse! Closed pipes, open flutes, and beats turn simple tubes into precision instruments measuring the exact speed of sound!',
    definitions: [
      {term: 'Closed Organ Pipe', meaning: 'Pipe closed at one end (node N) and open at the other (antinode A); produces ODD harmonics ONLY (f₀, 3f₀, 5f₀…)!'},
      {term: 'Open Organ Pipe', meaning: 'Pipe open at BOTH ends (antinodes A–N–A); produces ALL integer harmonics (f₀, 2f₀, 3f₀…)!'},
      {term: 'End Correction (c)', meaning: 'Tiny extra distance past a pipe’s open rim where the true air antinode actually forms (~0.6 × radius r).'},
      {term: 'Resonance Tube Trick', meaning: 'Subtracting first (l₁) and second (l₂) resonant water lengths cancels end correction completely: l₂ − l₁ = λ/2 → v = 2f(l₂ − l₁)!'},
      {term: 'Beats', meaning: 'Periodic loudness swelling heard when two sound waves of slightly different frequencies overlap: f_beat = |f₁ − f₂|.'},
    ],
    formulas: [
      {label: 'Closed Pipe (1 end closed)', expression: 'f₀ = v / (4 L)   (odd: f₀, 3f₀, 5f₀…)', notes: 'Fundamental L = λ/4.'},
      {label: 'Open Pipe (both ends open)', expression: 'f₀ = v / (2 L)   (all: f₀, 2f₀, 3f₀…)', notes: 'Twice the pitch of same-length closed pipe!'},
      {label: 'Resonance Tube (Eliminates c!)', expression: 'λ = 2(l₂ − l₁)   ⇒   v = 2 f (l₂ − l₁)', notes: '1st res l₁ + c = λ/4; 2nd l₂ + c = 3λ/4.'},
      {label: 'Beat Frequency', expression: 'f_beat = |f₁ − f₂|', notes: 'Piano tuners aim for 0 beats/s!'},
    ],
    sections: [
      {
        heading: 'Closed Pipe vs Open Pipe (Exam Favourite!)',
        paragraphs: ['At the SAME physical pipe length L, an OPEN pipe gives a fundamental note EXACTLY ONE OCTAVE HIGHER (2× frequency!) than a closed pipe — AND sounds richer because it includes ALL even + odd harmonics (flute vs clarinet!).'],
      },
      {
        heading: 'Cancelling End Correction in the Resonance Tube Lab',
        paragraphs: ['Because l₁ + c = λ/4 and l₂ + c = 3λ/4, subtracting equation 1 from equation 2 kills the unknown end correction c cleanly: l₂ − l₁ = λ/2! Also note c = (l₂ − 3l₁)/2 if asked directly!'],
      },
    ],
    typesList: [
      {name: 'Closed Air Column', description: 'N at bottom, A at open mouth.', example: '1st: λ/4, 2nd: 3λ/4, 3rd: 5λ/4 (odd only!).'},
      {name: 'Open Air Column', description: 'A at both open ends.', example: '1st: λ/2, 2nd: λ, 3rd: 3λ/2 (all integers!).'},
      {name: 'Beats', description: 'f_beat = |f₁ − f₂|.', example: 'Guitar/piano string tuning.'},
    ],
    characteristics: [
      'Even harmonics (2f₀, 4f₀) are strictly MISSING from closed organ pipes.',
      'Humans can distinguish beats up to ~10–15 Hz clearly before hearing a rough harsh buzz.',
    ],
    advantages: [
      'Beats allow musicians to tune instruments accurately to within 1 Hz purely by ear.',
    ],
    disadvantages: [
      'Ignoring end correction c slightly underestimates speed of sound unless two resonance lengths (l₁ and l₂) are used.',
    ],
    table: {
      title: 'Closed Pipe vs Open Pipe Harmonics Comparison',
      headers: ['Feature', 'Closed Pipe (1 End Closed)', 'Open Pipe (Both Ends Open)'],
      rows: [
        ['Fundamental Length', 'L = λ / 4', 'L = λ / 2'],
        ['Fundamental Freq f₀', 'v / (4L)', 'v / (2L)  (2× higher!)'],
        ['Allowed Harmonics', 'ODD only (f₀, 3f₀, 5f₀…)', 'ALL (f₀, 2f₀, 3f₀, 4f₀…)'],
        ['First Overtone', '3f₀ (3rd harmonic)', '2f₀ (2nd harmonic)'],
      ],
    },
    diagram: {
      title: 'Resonance Tube First (l₁) & Second (l₂) Water Positions',
      ascii:
        '   A  [Tuning Fork f]          A  [Tuning Fork f]\n' +
        '       \\   /  l₁ + c = λ/4          \\   /  l₂ + c = 3λ/4\n' +
        '        \\ /                          > < (N)\n' +
        '   N ===~~~=== water            N ===~~~=== water\n' +
        '   Subtract:  l₂ − l₁ = λ/2  ==>  v = 2f(l₂ − l₁)!',
      description: 'Raising the air column from first resonance to second resonance adds exactly one half-wavelength (λ/2), cancelling unknown end correction c.',
    },
    workedExamples: [
      {
        problem: 'In a resonance-tube experiment using a 512 Hz tuning fork, loud resonances occur at air-column lengths 15.0 cm and 48.0 cm. Calculate: (a) speed of sound in air, and (b) end correction c.',
        steps: [
          '(a) l₂ − l₁ = 48.0 − 15.0 = 33.0 cm = 0.33 m = λ/2 → λ = 0.66 m.',
          'v = f λ = 512 × 0.66 ≈ 337.9 m/s.',
          '(b) λ/4 = 0.66/4 = 0.165 m = 16.5 cm → c = 16.5 − 15.0 = 1.5 cm.',
        ],
        answer: '(a) v ≈ 338 m/s; (b) End correction c = 1.5 cm.',
      },
      {
        problem: 'A 256 Hz tuning fork sounded with a guitar string produces 4 beats per second. What are the two possible frequencies of the string?',
        steps: [
          '|f_string − 256| = 4 → f_string = 256 ± 4.',
        ],
        answer: 'Either 252 Hz OR 260 Hz.',
      },
    ],
    keyPoints: [
      'Closed pipe: f₀ = v/(4L), ODD harmonics ONLY (f₀, 3f₀, 5f₀…).',
      'Open pipe: f₀ = v/(2L), ALL harmonics (2× pitch of closed!).',
      'Resonance tube: v = 2f(l₂ − l₁) cancels end correction c.',
      'Beats: f_beat = |f₁ − f₂|.',
    ],
    topicSummary:
      'Air-column standing waves distinguish odd-harmonic closed pipes from full-harmonic open pipes, measure speed of sound cleanly via resonance subtraction, and explain tuning beats.',
    practiceQuestions: [
      {question: 'Which harmonics are present in (a) a closed pipe and (b) an open pipe?', answer: '(a) Odd only (f₀, 3f₀, 5f₀…); (b) All integer harmonics (f₀, 2f₀, 3f₀…).'},
      {question: 'Find the fundamental frequency of a 0.5 m open pipe if v = 340 m/s.', answer: 'f₀ = 340 ÷ (2 × 0.5) = 340 Hz.'},
      {question: 'What would the fundamental frequency be if one end of the pipe in Q2 is sealed closed?', answer: 'Half: 340 ÷ 2 = 170 Hz.'},
      {question: 'Two sirens sound at 440 Hz and 446 Hz together. Find the beat frequency heard.', answer: '|446 − 440| = 6 beats/s (6 Hz).'},
      {question: 'Why does the first resonance length l₁ slightly fall short of true λ/4?', answer: 'Because the air antinode forms slightly OUTSIDE the open rim (end correction c).'},
      {question: 'In a resonance tube with f = 400 Hz, l₁ = 20 cm and l₂ = 62 cm. Find v.', answer: 'v = 2 × 400 × (0.62 − 0.20) = 800 × 0.42 = 336 m/s.'},
    ],
  },
];
