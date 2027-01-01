import type {LessonTopic} from '../../types';

export const PHY_SS2_T2A_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-phy-4',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'physics',
    order: 9,
    title: 'Heat Capacity, Latent Heat & Gas Laws',
    summary:
      'Heating curve plateaus (latent heat of fusion & vaporization), Boyle’s, Charles’ & Pressure laws, general gas equation, and why 100 °C steam burns far worse than 100 °C boiling water.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Hold a thermometer inside boiling water for twenty minutes and the mercury stubbornly freezes at 100 °C even though the stove roars full blast! Where does all that disappearing heat go? It hides as LATENT HEAT breaking intermolecular bonds—the exact reason steam scalds 6× worse than boiling water!',
    definitions: [
      {term: 'Specific Latent Heat of Fusion (l_f)', meaning: 'Heat energy required to melt 1 kg of solid into liquid at constant melting temperature (water/ice: l_f ≈ 3.36 × 10⁵ J/kg).'},
      {term: 'Specific Latent Heat of Vaporization (l_v)', meaning: 'Heat energy required to boil 1 kg of liquid into vapour at constant boiling temperature (water/steam: l_v ≈ 2.26 × 10⁶ J/kg).'},
      {term: 'Boyle’s Law', meaning: 'At constant temperature, volume of a fixed mass of gas is inversely proportional to pressure: P₁V₁ = P₂V₂.'},
      {term: 'Charles’ Law', meaning: 'At constant pressure, volume of a fixed mass of gas is directly proportional to absolute temperature (K): V₁/T₁ = V₂/T₂.'},
      {term: 'Pressure Law (Gay-Lussac)', meaning: 'At constant volume, pressure of a fixed mass of gas is directly proportional to absolute temperature (K): P₁/T₁ = P₂/T₂.'},
      {term: 'General Gas Equation', meaning: 'Combined ideal gas relationship: P₁V₁ / T₁ = P₂V₂ / T₂ (T MUST be in Kelvin!).'},
    ],
    formulas: [
      {label: 'Sensible vs Latent Heat', expression: 'Q_sens = m c Δθ   |   Q_lat = m L', notes: 'Temperature flat during Q_lat!'},
      {label: 'Combined Gas Law', expression: 'P₁ V₁ / T₁ = P₂ V₂ / T₂', notes: 'Convert °C + 273 = K FIRST!'},
      {label: 'Total Ice → Steam Energy', expression: 'Q = mc_iΔθ + ml_f + mc_wΔθ + ml_v', notes: 'Sum every stage separately!'},
    ],
    sections: [
      {
        heading: 'Why 100 °C Steam Burns Far More Severely Than 100 °C Water',
        paragraphs: ['When 1 kg of 100 °C steam hits cool skin, it FIRST condenses to 100 °C liquid water—dumping an EXTRA 2,260,000 J (2.26 MJ!) of latent heat straight onto your flesh BEFORE even cooling down one single degree!'],
      },
      {
        heading: 'Solving Multi-Stage Gas Law Problems Error-Free',
        paragraphs: ['Always convert °C → K (+273) FIRST! Watch for hidden keywords: "isothermal" = constant T (Boyle’s P₁V₁ = P₂V₂); "isobaric" = constant P (Charles’ V₁/T₁ = V₂/T₂); "isochoric / rigid container" = constant V (Pressure law P₁/T₁ = P₂/T₂); "STP" = 273 K & 760 mmHg (1.01×10⁵ Pa).'],
      },
    ],
    typesList: [
      {name: 'Boyle’s Law (Constant T)', description: 'P ∝ 1/V; hyperbola curve.', example: 'Pumping a bicycle tire.'},
      {name: 'Charles’ Law (Constant P)', description: 'V ∝ T(K); straight line to −273 °C.', example: 'Hot-air balloon expanding in flame.'},
      {name: 'Pressure Law (Constant V)', description: 'P ∝ T(K); rigid cylinder.', example: 'Tire pressure rising on hot afternoon drive.'},
    ],
    characteristics: [
      'A flat horizontal plateau on a heating curve marks a phase change where ALL added heat increases molecular potential energy (spacing), NOT kinetic energy (temperature)!',
      'Vaporization requires ~6.7× more heat than fusion for water because vapour molecules must separate completely apart.',
    ],
    advantages: [
      'Gas laws govern compressors, scuba tanks, car engines, and weather balloons accurately.',
    ],
    disadvantages: [
      'Throwing aerosol cans into fires spikes gas pressure rapidly (P ∝ T), causing violent explosions!',
    ],
    table: {
      title: 'Water Heating Stages & Constants',
      headers: ['Stage', 'Temp Change', 'Formula Used', 'Typical Constant'],
      rows: [
        ['Warming Ice', '−10 °C → 0 °C', 'mc_ice Δθ', 'c_ice ≈ 2,100 J/kg·K'],
        ['Melting Ice', 'Flat at 0 °C', 'm l_f', 'l_f ≈ 3.36 × 10⁵ J/kg'],
        ['Warming Water', '0 °C → 100 °C', 'mc_w Δθ', 'c_w = 4,200 J/kg·K'],
        ['Boiling Water', 'Flat at 100 °C', 'm l_v', 'l_v ≈ 2.26 × 10⁶ J/kg'],
      ],
    },
    diagram: {
      title: 'Heating Curve of Water From −10 °C Ice to 120 °C Steam',
      ascii:
        '   T(°C)\n' +
        '   120 |                        /\n' +
        '   100 |             __________/  (boiling: ml_v)\n' +
        '       |            /\n' +
        '     0 |    _______/   (melting: ml_f)\n' +
        '   -10 |___/\n' +
        '       +-------------------------> Heat Added (Q)',
      description: 'Sloped lines represent sensible heating (mcΔθ); flat horizontal plateaus represent phase changes absorbing latent heat (mL) at constant temperature.',
    },
    workedExamples: [
      {
        problem: 'Calculate the total heat required to convert 0.5 kg of ice at 0 °C into water at 40 °C. (l_f = 3.36×10⁵ J/kg, c_water = 4,200 J/kg·K).',
        steps: [
          'Stage 1 (melt ice at 0 °C): Q₁ = m l_f = 0.5 × 3.36×10⁵ = 168,000 J.',
          'Stage 2 (warm water 0→40 °C): Q₂ = m c Δθ = 0.5 × 4,200 × 40 = 84,000 J.',
          'Total Q = 168,000 + 84,000 = 252,000 J = 252 kJ.',
        ],
        answer: 'Total heat = 252 kJ.',
      },
      {
        problem: 'A fixed mass of gas occupies 300 cm³ at 27 °C and 750 mmHg. Find its volume at 127 °C and 1,000 mmHg.',
        steps: [
          'Convert T to Kelvin: T₁ = 27 + 273 = 300 K; T₂ = 127 + 273 = 400 K.',
          'V₂ = (P₁ V₁ T₂) ÷ (P₂ T₁) = (750 × 300 × 400) ÷ (1,000 × 300).',
          'Cancel 300: V₂ = (750 × 400) ÷ 1,000 = 300 cm³.',
        ],
        answer: 'V₂ = 300 cm³.',
      },
    ],
    keyPoints: [
      'Sensible heat = mcΔθ (temp rises); Latent heat = mL (temp flat!).',
      '100 °C steam delivers extra 2.26×10⁶ J/kg upon condensing → worse burns!',
      'Always convert °C → K (+273) in ALL gas-law equations.',
      'P₁V₁/T₁ = P₂V₂/T₂ covers Boyle, Charles, and Pressure laws together.',
    ],
    topicSummary:
      'Latent heat accounts for hidden energy during phase-change plateaus (Q = mL), while Boyle’s, Charles’, and Pressure laws unite under P₁V₁/T₁ = P₂V₂/T₂ using absolute Kelvin temperature.',
    practiceQuestions: [
      {question: 'Why does the temperature remain constant at 0 °C while ice is melting?', answer: 'Added heat energy (latent heat of fusion) is used solely to break rigid intermolecular bonds, not to raise particle kinetic energy.'},
      {question: 'Explain why steam at 100 °C causes far more severe burns than boiling water at 100 °C.', answer: 'Condensing steam releases an enormous extra latent heat of vaporization (2.26 MJ/kg) onto skin before cooling.'},
      {question: 'Convert 77 °C to K and find the new pressure if a rigid tank at 2 atm, 300 K heats to 450 K.', answer: '77 °C = 350 K. P₂ = 2 × (450/300) = 3.0 atm.'},
      {question: 'State Boyle’s Law and name one everyday example.', answer: 'At constant T, P ∝ 1/V (P₁V₁ = P₂V₂); e.g., squeezing a syringe plunger.'},
      {question: 'Find the heat needed to boil 2 kg of water already at 100 °C into steam (l_v = 2.26×10⁶ J/kg).', answer: 'Q = 2 × 2.26×10⁶ = 4.52 × 10⁶ J (4.52 MJ).'},
      {question: 'Why must aerosol spray cans never be thrown into open fires?', answer: 'Inside a rigid can, pressure rises directly with Kelvin temperature (P ∝ T), causing violent bursting.'},
    ],
  },
  {
    id: 'ss2-phy-5',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'physics',
    order: 10,
    title: 'Waves & Properties of Waves',
    summary:
      'Mechanical vs EM waves, transverse vs longitudinal waves, wave equation (v = fλ), progressive wave formula y = A sin 2π(ft − x/λ), and reflection/refraction/diffraction/interference/polarization.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Ocean swells rolling toward Tarkwa Bay, Wi-Fi beaming across your living room, and music vibrating your eardrums are ALL WAVES—transferring pure ENERGY from place to place without carrying a single permanent drop of water or puff of air along!',
    definitions: [
      {term: 'Wave Motion', meaning: 'Disturbance transferring energy and momentum from one point to another without net transport of the medium.'},
      {term: 'Transverse Wave', meaning: 'Wave whose particle vibrations are strictly PERPENDICULAR (90°) to wave travel direction (e.g., water ripples, rope waves, ALL EM waves!).'},
      {term: 'Longitudinal Wave', meaning: 'Wave whose particle vibrations are strictly PARALLEL to wave travel direction, forming compressions & rarefactions (e.g., sound waves!).'},
      {term: 'Wavelength (λ)', meaning: 'Shortest distance between two successive in-phase points (crest-to-crest or compression-to-compression) (m).'},
      {term: 'Progressive Wave Equation', meaning: 'Instantaneous displacement y = A sin[2π(x/λ − ft)] or A sin(ωt − kx).'},
      {term: 'Polarization', meaning: 'Restricting transverse wave vibrations to ONE single plane—UNIQUE proof that a wave is TRANSVERSE (sound CANNOT be polarized!).'},
    ],
    formulas: [
      {label: 'Universal Wave Equation', expression: 'v = f λ = λ / T', notes: 'v in m/s, f in Hz, λ in m.'},
      {label: 'Wave Number & Phase', expression: 'Δφ = (2π Δx) / λ', notes: 'Δx = path difference.'},
      {label: 'Progressive Wave Form', expression: 'y = A sin[ 2π (x/λ − t/T) ]', notes: 'Read A, λ, T directly by matching!'},
    ],
    sections: [
      {
        heading: 'The Five Core Properties of All Waves',
        paragraphs: ['Ripple tanks show all four universal behaviours—plus polarization strictly for transverse waves!'],
        bullets: [
          '1. Reflection: bounces off a barrier (angle i = angle r).',
          '2. Refraction: bends & changes SPEED and λ entering a new medium (shallow water → slower, shorter λ; FREQUENCY stays CONSTANT!!).',
          '3. Diffraction: spreads around corners or through narrow gaps (widest when gap width ≈ λ!).',
          '4. Interference: overlapping coherent waves add (constructive → loud/bright!) or cancel (destructive → silent/dark!).',
          '5. Polarization: transverse waves ONLY (e.g., Polaroid sunglasses cutting road glare!). Sound CANNOT be polarized!',
        ],
      },
      {
        heading: 'Mechanical Waves vs Electromagnetic Waves',
        paragraphs: ['Mechanical waves (sound, water, seismic) REQUIRE a material medium; EM waves (radio, light, X-rays, UV, IR) travel freely through EMPTY VACUUM at c = 3.0 × 10⁸ m/s!'],
      },
    ],
    typesList: [
      {name: 'Transverse Waves', description: 'Perpendicular vibration; can be polarized.', example: 'Light, radio, X-rays, plucked string.'},
      {name: 'Longitudinal Waves', description: 'Parallel compressions/rarefactions; cannot polarize.', example: 'Sound waves, slinky push pulse.'},
    ],
    characteristics: [
      'When ANY wave crosses from one medium into another, its FREQUENCY (f) NEVER changes—only speed (v) and wavelength (λ) shift proportionally!',
      'Maximum diffraction occurs when obstacle/slit width equals or is smaller than wavelength λ.',
    ],
    advantages: [
      'Polaroid lenses block horizontal road glare; radio/TV/Wi-Fi waves transmit global information at lightspeed.',
    ],
    disadvantages: [
      'Destructive interference creates signal dead zones in large auditoriums and Wi-Fi blind spots.',
    ],
    table: {
      title: 'What Changes When a Wave Refracts Into a Slower Medium?',
      headers: ['Quantity', 'Does It Change?', 'Shift (e.g., Deep → Shallow Water)'],
      rows: [
        ['Frequency (f)', 'NO (strictly constant!)', 'Unchanged'],
        ['Speed (v)', 'YES', 'Decreases'],
        ['Wavelength (λ)', 'YES', 'Decreases (since v = fλ)'],
        ['Direction', 'YES (if oblique angle)', 'Bends toward normal'],
      ],
    },
    diagram: {
      title: 'Transverse Wave Profile vs Longitudinal Compressions',
      ascii:
        '   Transverse:     .--λ--.          Longitudinal (Sound):\n' +
        '                 /       \\          |||||   |   |   |||||   |   |\n' +
        '   ---A---------(---------)----->   C       R       C       R\n' +
        '                 \\       /          |<------ λ ----->|',
      description: 'Transverse waves show crests and troughs perpendicular to travel; longitudinal waves alternate tight compressions (C) and stretched rarefactions (R).',
    },
    workedExamples: [
      {
        problem: 'A progressive wave is described by y = 0.04 sin(20πt − 4πx) metres. Find: (a) amplitude A, (b) frequency f, (c) wavelength λ, and (d) wave speed v.',
        steps: [
          'Compare to y = A sin(2πft − 2πx/λ).',
          '(a) Amplitude A = 0.04 m.',
          '(b) 2πf = 20π → f = 10 Hz.',
          '(c) 2π/λ = 4π → λ = 2π/4π = 0.50 m.',
          '(d) Wave speed v = f λ = 10 × 0.50 = 5.0 m/s.',
        ],
        answer: '(a) 0.04 m; (b) 10 Hz; (c) 0.50 m; (d) 5.0 m/s.',
      },
    ],
    keyPoints: [
      'v = fλ universally; frequency NEVER changes during refraction!',
      'Polarization proves a wave is TRANSVERSE (sound cannot polarize!).',
      'Diffraction is sharpest when slit width ≈ wavelength λ.',
      'All EM waves travel in vacuum at 3.0 × 10⁸ m/s.',
    ],
    topicSummary:
      'Waves carry energy cleanly across space or media via v = fλ, displaying reflection, constant-frequency refraction, diffraction, coherent interference, and polarization exclusively for transverse waves.',
    practiceQuestions: [
      {question: 'Which single property proves beyond doubt that light is a transverse wave and sound is not?', answer: 'Polarization—only transverse waves can be plane-polarized.'},
      {question: 'A radio wave of frequency 100 MHz travels at 3.0 × 10⁸ m/s. Find its wavelength.', answer: 'λ = v/f = (3×10⁸) ÷ (1×10⁸) = 3.0 m.'},
      {question: 'When water waves travel from deep water into shallow water, state what happens to f, v, and λ.', answer: 'f stays constant; both speed v and wavelength λ decrease.'},
      {question: 'Why can you hear someone calling around a concrete corner even when you cannot see them?', answer: 'Sound waves have long wavelengths (~m) that diffract strongly around doorways; visible light wavelengths (~500 nm) are far too tiny to diffract noticeably.'},
      {question: 'Distinguish between constructive and destructive interference.', answer: 'Constructive adds in-phase crests producing max amplitude; destructive cancels crest + trough producing zero amplitude.'},
      {question: 'In y = 5 sin(100πt − 0.5πx) cm, find the wave speed in m/s.', answer: 'f = 50 Hz, λ = 2/0.5 = 4 cm = 0.04 m → v = 50 × 0.04 = 2.0 m/s.'},
    ],
  },
  {
    id: 'ss2-phy-6',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'physics',
    order: 11,
    title: 'Sound Waves & Resonance',
    summary:
      'Speed of sound in solids/liquids/gases, echoes & SONAR (v = 2d/t), factors affecting sound speed, pitch/loudness/quality, infrasound vs ultrasound, and vibrating strings.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Clap your hands inside a giant empty hall and your voice bounces back a split second later! Bats navigate pitch-black caves using ultrasonic echoes, while doctors peek safely inside a mother’s womb using ultrasound—ALL built from longitudinal sound waves!',
    definitions: [
      {term: 'Sound Wave', meaning: 'Longitudinal mechanical pressure wave requiring a material medium—travels FASTEST in solids (~5,000 m/s steel), slower in liquids (~1,500 m/s), slowest in air (~330–340 m/s)!'},
      {term: 'Echo', meaning: 'Reflected sound wave heard distinctly separately after hitting a distant hard barrier (requires min distance ~17 m in air since human ear persistence ≈ 0.1 s!).'},
      {term: 'Pitch, Loudness & Quality (Timbre)', meaning: 'Pitch depends on FREQUENCY; Loudness depends on AMPLITUDE; Quality/Timbre depends on overtone harmonics waveform!'},
      {term: 'Ultrasound (> 20,000 Hz)', meaning: 'Sound above human hearing range (20 Hz–20 kHz); used in SONAR, prenatal scans, and kidney-stone shattering.'},
      {term: 'Reverberation', meaning: 'Persistence of sound inside an auditorium caused by multiple rapid overlapping reflections (controlled with carpets/curtains/acoustic foam!).'},
    ],
    formulas: [
      {label: 'Echo / SONAR Depth Formula', expression: 'v = 2 d / t   ⇒   d = v t / 2', notes: 'Factor of 2 = out AND back!'},
      {label: 'Speed of Sound in Air vs Temp', expression: 'v ∝ √T (Kelvin)', notes: 'Faster on hot afternoons!'},
      {label: 'Vibrating String Fundamental', expression: 'f₀ = (1 / 2L) √(T / μ)', notes: 'μ = mass per unit length (kg/m).'},
    ],
    sections: [
      {
        heading: 'Three Acoustic Characteristics: Pitch, Loudness, Quality',
        paragraphs: ['Why does a flute playing Middle C sound totally different from a violin playing the exact same Middle C?'],
        bullets: [
          'Pitch (high/shrill vs deep/bass) → controlled by FREQUENCY (f)!',
          'Loudness (soft vs loud) → controlled by AMPLITUDE (intensity ∝ A²)!',
          'Quality / Timbre → controlled by the MIX of overtones/harmonics added to the fundamental!',
        ],
      },
      {
        heading: 'Why Sound Travels Farther at Night & NOT in Vacuum',
        paragraphs: ['No particles = ZERO sound! Ring a bell inside an evacuated glass jar (classic vacuum bell-jar experiment) and the clapper bangs silently. At night, cool air near the ground beneath warmer air bends (refracts!) rising sound waves downward—letting distant music carry much farther!'],
      },
    ],
    typesList: [
      {name: 'Infrasound (< 20 Hz)', description: 'Below human hearing.', example: 'Earthquakes, elephants, whales.'},
      {name: 'Audible Sound (20–20,000 Hz)', description: 'Human hearing range.', example: 'Speech, music, thunder.'},
      {name: 'Ultrasound (> 20 kHz)', description: 'High-frequency echoes.', example: 'Medical scanning, ocean depth SONAR, bat echolocation.'},
    ],
    characteristics: [
      'Speed of sound in air is INDEPENDENT of atmospheric pressure (at fixed T!)—it rises with temperature (v ∝ √T) and humidity, and blows faster downwind.',
      'Doubling guitar string tension multiplies frequency by √2; halving string length doubles frequency (one octave higher!).',
    ],
    advantages: [
      'Ultrasound imaging checks unborn babies safely without harmful ionizing X-rays.',
    ],
    disadvantages: [
      'Noise pollution (>85 dB sustained) damages delicate cochlear hair cells permanently.',
    ],
    table: {
      title: 'Typical Speed of Sound Across Media',
      headers: ['Medium', 'Approx. Speed (m/s)', 'Reason'],
      rows: [
        ['Vacuum', '0 m/s', 'No particles to transmit vibrations!'],
        ['Dry Air (0–20 °C)', '330 – 343 m/s', 'Widely spaced gas molecules'],
        ['Water', '~1,500 m/s', 'Closer particles, elastic liquid'],
        ['Steel / Iron', '~5,000 – 5,900 m/s', 'Rigid closely bonded solid lattice!'],
      ],
    },
    diagram: {
      title: 'Echo / SONAR Out-and-Back Path (Factor of 2!)',
      ascii:
        '   Ship [ Tx/Rx ] --->  pulse travels distance d  ---> [ Seabed ]\n' +
        '        [       ] <---  echo returns distance d   <--- [        ]\n' +
        '   Total distance = 2d = v × t   ==>   Depth d = (v × t) / 2!',
      description: 'Never forget the factor of 2 in echo and SONAR depth problems—sound crosses the gap twice (down and back up!).',
    },
    workedExamples: [
      {
        problem: 'A ship sends an ultrasonic pulse straight down to the seabed and receives the echo 0.8 s later. If sound travels at 1,500 m/s in seawater, find the ocean depth.',
        steps: [
          'Use d = (v × t) ÷ 2.',
          'd = (1,500 × 0.8) ÷ 2 = 1,200 ÷ 2 = 600 m.',
        ],
        answer: 'Ocean depth = 600 m.',
      },
      {
        problem: 'A boy standing between two cliffs claps and hears echoes after 0.6 s and 1.4 s. If v_sound = 340 m/s, find the distance between the two cliffs.',
        steps: [
          'Distance to nearer cliff: d₁ = (340 × 0.6)/2 = 102 m.',
          'Distance to farther cliff: d₂ = (340 × 1.4)/2 = 238 m.',
          'Total gap = 102 + 238 = 340 m.',
        ],
        answer: 'Distance between cliffs = 340 m.',
      },
    ],
    keyPoints: [
      'Sound is longitudinal & cannot travel in vacuum; fastest in solids!',
      'Echo/SONAR formula: d = vt/2 (remember the ÷2!).',
      'Pitch = frequency; Loudness = amplitude; Quality = overtones.',
      'Human audible range: 20 Hz to 20,000 Hz.',
      'String fundamental: f₀ = (1/2L)√(T/μ).',
    ],
    topicSummary:
      'Sound travels fastest in rigid solids as longitudinal pressure waves (zero in vacuum), governed by echo reflection (d = vt/2), acoustic quality (pitch/loudness/timbre), ultrasound technology, and vibrating string harmonics.',
    practiceQuestions: [
      {question: 'Prove why sound cannot travel through outer space vacuum using a school lab experiment.', answer: 'Bell-jar experiment: ring an electric bell while pumping air out—sound fades completely silent even though the hammer still vibrates.'},
      {question: 'Arrange steel, water, and air from fastest to slowest speed of sound.', answer: 'Steel > Water > Air.'},
      {question: 'What physical quantity determines (a) pitch, (b) loudness, and (c) quality of a musical note?', answer: '(a) Frequency; (b) Amplitude; (c) Harmonic overtones.'},
      {question: 'Why are concert-hall walls lined with heavy curtains and padded seats?', answer: 'To absorb sound waves and prevent excessive reverberation from muddying music/speech.'},
      {question: 'A hunter hears a mountain echo 3 s after firing. If v = 330 m/s, how far away is the mountain?', answer: 'd = (330 × 3)/2 = 495 m.'},
      {question: 'State the range of audible frequencies for a healthy human ear.', answer: '20 Hz to 20,000 Hz (20 kHz).'},
    ],
  },
  {
    id: 'ss2-physics-t2-s1',
    classLevel: 'SS2',
    term: 'Second Term',
    subject: 'physics',
    order: 12,
    title: 'Gas Laws & Kinetic Theory',
    summary:
      'Postulates of the kinetic theory of ideal gases, how particle collisions create pressure, explaining Boyle’s/Charles’/Pressure laws microscopically, RMS speed (v_rms ∝ √T), and ideal vs real gases.',
    readMinutes: 17,
    notes: [],
    introduction:
      'What IS air pressure really? Invisible zillions of nitrogen and oxygen bullets smashing relentlessly against every square centimetre of your skin! The Kinetic Theory of Gases explains EVERY macroscopic gas law straight from bouncing molecular collisions!',
    definitions: [
      {term: 'Ideal Gas', meaning: 'Theoretical gas obeying PV = nRT strictly at ALL temperatures and pressures (point-mass molecules, zero intermolecular attractions, elastic collisions).'},
      {term: 'Mean Square Speed (c²)', meaning: 'Average of squared speeds of gas molecules; temperature is directly proportional to average molecular KE (½mc² ∝ T)!'},
      {term: 'RMS Speed (c_rms)', meaning: 'Square root of mean square speed: c_rms = √(3RT / M) — lighter gases like H₂ zoom FAR faster than heavy O₂!'},
      {term: 'Kinetic Gas Pressure Equation', meaning: 'P = ⅓ ρ c² = (1/3)(Nm/V) c² linking macroscopic pressure P to microscopic density ρ and molecular speed!'},
      {term: 'Real Gas Deviation', meaning: 'Real gases break ideal laws at HIGH pressure and LOW temperature (molecules crowd close, attractions pull inward, gas liquefies!).'},
    ],
    formulas: [
      {label: 'Ideal Gas Equation', expression: 'P V = n R T', notes: 'R = 8.31 J/(mol·K); T in K.'},
      {label: 'Kinetic Pressure Equation', expression: 'P = ⅓ ρ c²', notes: 'ρ = density (kg/m³); c² = mean square speed.'},
      {label: 'Average Kinetic Energy', expression: 'KE_avg = (3/2) k_B T', notes: 'Strictly proportional to Kelvin T!'},
    ],
    sections: [
      {
        heading: 'Explaining All Three Gas Laws Microscopically',
        paragraphs: ['Watch how effortlessly particle collisions explain macroscopic laws:'],
        bullets: [
          'Boyle’s Law (const T → constant speed!): halve container volume V → molecules crowd twice as densely → hit walls TWICE as often → pressure DOUBLES!',
          'Pressure Law (const V): raise Kelvin temp T → molecules zoom faster → hit walls harder AND more often → pressure rises!',
          'Charles’ Law (const P): raise T → faster collisions push piston outward increasing V until hit-rate balances constant pressure!',
        ],
      },
      {
        heading: 'When Do Real Gases Behave Most Like Ideal Gases?',
        paragraphs: ['Real gases approach ideal perfection at LOW pressure (wide empty spacing!) and HIGH temperature (fast speed overwhelms weak Van der Waals pulls!).'],
      },
    ],
    typesList: [
      {name: 'Ideal Gas', description: 'Zero volume, zero attraction, elastic bounces.', example: 'Approx. He/H₂ at high T, low P.'},
      {name: 'Real Gas', description: 'Finite size + intermolecular attractions.', example: 'CO₂/NH₃ liquefy easily under pressure.'},
    ],
    characteristics: [
      'Two different gases (say H₂ and O₂) at the exact SAME temperature share the exact same AVERAGE KE—so tiny light H₂ zooms 4× faster than heavy O₂!',
    ],
    advantages: [
      'Bridges atomic-scale particle speeds cleanly to engineering pressure gauges and weather physics.',
    ],
    disadvantages: [
      'PV = nRT fails badly near condensation/liquefaction points without van der Waals corrections.',
    ],
    table: {
      title: 'Ideal Gas Assumptions vs Real Gas Reality',
      headers: ['Assumption', 'Ideal Gas', 'Real Gas (High P, Low T)'],
      rows: [
        ['Molecular Volume', 'Negligible (~0)', 'Finite volume takes up space'],
        ['Intermolecular Forces', 'Strictly zero', 'Attractions pull molecules inward'],
        ['Liquefaction', 'Never liquefies', 'Condenses into liquid easily'],
      ],
    },
    diagram: {
      title: 'Gas Molecule Colliding Elastically With Container Wall',
      ascii:
        '     +-----------------+\n' +
        '     |    o-->  |<--o  |  Each elastic wall bounce changes\n' +
        '     |  \\       |      |  momentum by Δp = 2mv -> creates\n' +
        '     |   o      |      |  steady outward PRESSURE P!\n' +
        '     +-----------------+',
      description: 'Billions of elastic wall rebounds per second deliver steady outward force per unit area—experienced macroscopically as gas pressure.',
    },
    workedExamples: [
      {
        problem: 'If the RMS speed of oxygen molecules (M = 32 g/mol) at 300 K is 480 m/s, estimate the RMS speed of hydrogen molecules (M = 2 g/mol) at the same temperature.',
        steps: [
          'At equal T, kinetic energies match: v(H₂) / v(O₂) = √[M(O₂) / M(H₂)].',
          'Ratio = √(32 ÷ 2) = √16 = 4.',
          'v(H₂) = 4 × 480 = 1,920 m/s!',
        ],
        answer: 'v_rms(H₂) = 1,920 m/s.',
      },
    ],
    keyPoints: [
      'PV = nRT (T in Kelvin!); P = ⅓ρc².',
      'Average molecular KE depends STRICTLY on Kelvin temperature T.',
      'Real gases act MOST ideal at LOW pressure and HIGH temperature.',
      'Lighter molecules travel faster than heavier ones at the same temperature.',
    ],
    topicSummary:
      'Kinetic theory derives gas pressure from relentless elastic wall collisions—explaining Boyle’s, Charles’, and Pressure laws microscopically while highlighting ideal-gas limits at high pressure and low temperature.',
    practiceQuestions: [
      {question: 'State three key assumptions of the kinetic theory of an ideal gas.', answer: 'Negligible molecular volume, zero intermolecular forces between collisions, and perfectly elastic collisions in continuous random motion.'},
      {question: 'Under what two conditions does a real gas behave most like an ideal gas?', answer: 'Low pressure and high temperature.'},
      {question: 'Explain microscopically using kinetic theory why squeezing a sealed syringe doubles its pressure at constant temperature.', answer: 'Halving volume doubles molecule number density; moving at the same speed, molecules strike walls twice as frequently, doubling force per area.'},
      {question: 'At equal temperature, which gas has higher average molecular KE: H₂ or CO₂?', answer: 'Equal! Average KE = (3/2)k_B T depends only on Kelvin temperature.'},
      {question: 'Calculate the pressure of 2 mol of ideal gas in a 0.05 m³ vessel at 300 K (R = 8.31 J/mol·K).', answer: 'P = nRT/V = (2 × 8.31 × 300)/0.05 = 99,720 Pa (≈99.7 kPa).'},
      {question: 'What happens to molecular RMS speed if Kelvin temperature increases 4 times?', answer: 'It doubles (c_rms ∝ √4 = 2).'},
    ],
  },
];
