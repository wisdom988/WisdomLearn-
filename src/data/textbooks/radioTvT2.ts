import type {ExtraSubjectTopic} from '../../types';

export const RADIO_TV_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-radio-tv-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-radio-tv',
    term: 'Second Term',
    order: 9,
    title: 'Power Supplies & Speakers',
    summary: 'Audio amplifier split rails (+V/0/−V), speaker protection relays, driver voice coils, impedance faults, and testing open/rubbing cones.',
    readMinutes: 11,
    introduction:
      'Power amplifier stages swing high current back and forth through delicate paper speaker cones. Understanding split dual-polarity DC rails, DC-offset protection relays, and voice-coil checks keeps loud systems booming safely without smoke!',
    definitions: [
      { term: 'Dual Split Rail (±Vcc)', meaning: 'Balanced supply (e.g., +35 V / 0 GND / −35 V) letting output stages push and pull speaker cones cleanly without bulky coupling caps.' },
      { term: 'Voice Coil', meaning: 'Fine enamelled copper wire cylinder suspended inside a permanent magnet gap—pushes air when AC audio passes through.' },
      { term: 'Speaker Protection Relay', meaning: 'Delayed relay keeping speakers disconnected for ~2–3 seconds at turn-on and snapping OPEN instantly if lethal DC hits the output!' },
      { term: 'DC Offset Fault', meaning: 'Dangerous steady DC voltage (>50 mV) appearing on speaker terminals due to a shorted output transistor—fries voice coils rapidly.' },
      { term: 'Rubbing Coil', meaning: 'Scrapey buzzing distortion caused by warped or off-centre voice coil touching magnet poles.' },
      { term: 'Nominal Impedance', meaning: 'Typical 4 Ω/8 Ω AC rating (DC meter reads slightly lower, e.g., ~6.2–7.0 Ω for an 8 Ω speaker!).' },
    ],
    formulas: [
      { label: 'Speaker Power Rating Law', expression: 'P = V_rms² ÷ Z_speaker', notes: 'Dropping Z from 8 Ω down to 4 Ω doubles power drawn from the exact same output voltage!' },
    ],
    notes: [
      'A healthy **8 Ω speaker** normally measures **~6.0–7.2 Ω** on a DC ohmmeter—reading **0 Ω** means burnt melted coil turns; reading **OL** means broken flexible tinsel lead or burnt open coil!',
    ],
    sections: [
      {
        heading: 'Why Protection Relays Refuse to Click!',
        paragraphs: [
          'If a hi-fi amplifier powers ON with glowing lights yet **NO click sound** and silent speakers, do NOT jumper the relay! Measure DC voltage BEFORE the relay contacts—usually one shorted power transistor is dumping +35 V DC straight toward your speakers!',
        ],
      },
      {
        heading: 'Testing Speakers with a 1.5 V Battery',
        paragraphs: [
          'Tap a 1.5 V AA cell briefly across speaker terminals: a healthy speaker gives a clean quiet **pop** and moves slightly out/in. Scrape sounds indicate a warped rubbing coil.',
        ],
      },
    ],
    typesList: [
      { name: 'Dynamic Moving-Coil Speaker', description: 'Standard home, radio, TV, and PA driver.' },
      { name: 'Piezo Tweeter', description: 'High-impedance crystal buzzer horn for sharp treble.' },
      { name: 'Class AB vs Class D Amp', description: 'Class AB = warm linear audio; Class D = ultra-cool compact switching audio.' },
    ],
    characteristics: [
      'Always wire speakers strictly inside manufacturer minimum Ω specs.',
      'Clean dried thermal paste on amplifier output heatsinks during major servicing.',
    ],
    advantages: [
      'Speaker protection relays save expensive woofers whenever output transistors blow.',
    ],
    disadvantages: [
      'Blown dust caps let metal filings slip into narrow magnetic voice-coil gaps.',
    ],
    table: {
      title: 'Quick Speaker Fault Diagnosis',
      headers: ['Meter / Pop Test', 'Diagnosis', 'Remedy'],
      rows: [
        ['6.2–7.2 Ω (on 8 Ω spkr)', 'Healthy DC resistance', 'OK to use'],
        ['OL (infinite ohms)', 'Broken tinsel or burnt open coil', 'Repair lead / recone'],
        ['< 2 Ω (on 8 Ω spkr)', 'Shorted melted coil turns', 'Recone / replace driver'],
        ['Scratchy sound when pressed', 'Warped rubbing coil', 'Re-centre / replace'],
      ],
    },
    diagram: {
      title: 'Split-Rail Amplifier & Protection Relay',
      ascii:
        '   +35V ──[Q1 NPN]──┬──[Relay]──► Speaker (+)\n' +
        '                     │             │\n' +
        '   −35V ──[Q2 PNP]──┘  (DC Sense!) ┴─► 0V GND',
      description: 'Output sits near 0 V DC; relay stays open if Q1 or Q2 shorts rail voltage onto the speaker.',
    },
    workedExamples: [
      {
        problem: 'A Class AB power amplifier outputs a clean 20 V RMS sine wave into an 8 Ω speaker. Calculate the continuous RMS power delivered.',
        steps: [
          'P = V_rms² ÷ Z = 20² ÷ 8 = 400 ÷ 8.',
          'P = 50 W RMS.',
        ],
        answer: '50 Watts RMS.',
      },
    ],
    keyPoints: [
      'Healthy 8 Ω speakers read roughly 6–7 Ω DC resistance.',
      'Never bypass a silent speaker protection relay—check for shorted output transistors first!',
      'Split ±V rails drive speaker cones cleanly without large output coupling capacitors.',
    ],
    topicSummary: 'Split-rail supply checks, DC-offset relay protection, and quick ohm/pop tests protect both amplifiers and speaker voice coils.',
    practiceQuestions: [
      { question: 'What approximate DC resistance does a healthy 8 Ω speaker show on a multimeter?', options: ['0.0 Ω', '6.0–7.2 Ω', '80 Ω', 'OL (open)'], answer: '6.0–7.2 Ω', explanation: 'DC resistance is slightly lower than nominal AC impedance.' },
      { question: 'Why should you NEVER force/jumper a speaker protection relay that refuses to click ON?', options: ['Saves electricity', 'It is protecting speakers from lethal DC voltage from a shorted output transistor', 'Makes sound mono', 'Detunes tuner'], answer: 'It is protecting speakers from lethal DC voltage from a shorted output transistor', explanation: 'Bypassing burns speakers instantly.' },
      { question: 'Power delivered by a 16 V RMS signal into a 4 Ω speaker is:', options: ['16 W', '32 W', '64 W', '128 W'], answer: '64 W', explanation: '16² ÷ 4 = 256 ÷ 4 = 64 W.' },
      { question: 'What happens if you gently press a speaker cone and hear a gritty scratching noise?', options: ['Extra treble', 'Off-centre/warped voice coil rubbing the magnet pole', 'High impedance', 'Normal break-in'], answer: 'Off-centre/warped voice coil rubbing the magnet pole', explanation: 'Needs reconing or replacement.' },
      { question: 'Why do stereo hi-fi amplifiers run a 2–3 second mute delay before clicking speakers online?', options: ['Warns neighbours', 'Eliminates loud turn-on thump while DC rails stabilize', 'Saves fuses', 'Checks Wi-Fi'], answer: 'Eliminates loud turn-on thump while DC rails stabilize', explanation: 'Prevents speaker excursion damage.' },
      { question: 'A dual split-rail supply marked "+30 V / 0 / −30 V" gives total rail-to-rail span of:', options: ['15 V', '30 V', '60 V', '90 V'], answer: '60 V', explanation: '+30 − (−30) = 60 V.' },
    ],
  },
  {
    id: 'sss-radio-tv-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-radio-tv',
    term: 'Second Term',
    order: 10,
    title: 'AM & FM Transmitter Basics',
    summary: 'Block architecture of broadcast transmitters: studio microphone, RF oscillator, buffer, modulator, power amplifier, harmonic filter, and matching network.',
    readMinutes: 12,
    introduction:
      'Before a radio receiver can play a single song, a transmitter must generate a rock-steady carrier frequency, blend voice/music onto it accurately, amplify it safely to kilowatts, and push clean waves up the tower without disturbing aircraft or police bands!',
    definitions: [
      { term: 'Crystal / PLL Oscillator', meaning: 'Produces the ultra-stable target carrier frequency (drifting even 5 kHz violates broadcast licences!).' },
      { term: 'Buffer Stage', meaning: 'Isolates the delicate oscillator from heavy power-amp load swings so frequency never drifts.' },
      { term: 'Modulator', meaning: 'Combines amplified studio audio with the carrier (AM envelope OR FM reactance/varactor swing).' },
      { term: 'RF Power Amplifier (PA)', meaning: 'Boosts modulated carrier from milliwatts up to broadcast watts/kilowatts.' },
      { term: 'Low-Pass Harmonic Filter', meaning: 'Blocks unwanted double/triple harmonic frequencies (e.g., 2f, 3f) from interfering with aviation/TV.' },
      { term: 'Dummy Load', meaning: 'Shielded non-radiating 50 Ω power resistor used safely during transmitter repairs without broadcasting illegally!' },
    ],
    formulas: [
      { label: 'AM Modulation Index', expression: 'm = (V_max − V_min) ÷ (V_max + V_min)   (Ideal ≤ 1.0 or 100%)', notes: 'Over-modulation (m > 100%) clips carrier bottoms creating harsh splatter across neighbouring channels!' },
    ],
    notes: [
      'NEVER key ON an RF power transmitter with **NO antenna or dummy load** attached—reflected power blows expensive RF output MOSFETs instantaneously!',
    ],
    sections: [
      {
        heading: 'Preventing Drift & Harmonic Splatter',
        paragraphs: [
          'Modern Nigerian FM studios lock frequencies using **PLL synthesizers** tied to quartz crystals, holding carrier frequency tightly within ±200 Hz regardless of tropical afternoon heat.',
        ],
      },
      {
        heading: 'FM Pre-Emphasis & De-Emphasis',
        paragraphs: [
          'FM transmitters gently boost crisp high audio frequencies (**pre-emphasis**) before broadcasting; receivers cut them equally back down (**de-emphasis**), slicing hiss dramatically!',
        ],
      },
    ],
    typesList: [
      { name: 'AM Transmitter', description: 'High-level collector/plate modulation into vertical tower mast.' },
      { name: 'FM Exciter + PA', description: 'Direct varactor/PLL modulation with stereo encoder (MPX).' },
      { name: '50 Ω Dummy Load', description: 'Mandatory safe bench test sink for transmitter servicing.' },
    ],
    characteristics: [
      'Transmitters must match 50 Ω coaxial feeder impedance (SWR < 1.5:1).',
      'Always test inside FCC/NCC permitted bands only.',
    ],
    advantages: [
      'PLL oscillators hold rock-solid station frequencies effortlessly without manual retuning.',
    ],
    disadvantages: [
      'Over-driving studio audio causes adjacent-channel splatter and harsh listener distortion.',
    ],
    table: {
      title: 'Key Transmitter Block Functions',
      headers: ['Stage', 'Primary Job', 'If Faulty'],
      rows: [
        ['PLL Oscillator', 'Sets exact carrier f', 'Station off-frequency / dead'],
        ['Buffer Amp', 'Prevents load pulling', 'Audio pitch warbles/drifts'],
        ['Modulator', 'Blends audio onto RF', 'Carrier only (silent hum)'],
        ['Low-Pass Filter', 'Kills 2f/3f harmonics', 'Interferes with aircraft/TV'],
      ],
    },
    diagram: {
      title: 'FM Transmitter Block Chain',
      ascii:
        '   [Mic/Audio] ─► [Pre-Amp/Pre-Emph] ─┐\n' +
        '                                       ▼\n' +
        '   [PLL Osc] ─► [Buffer] ─► [FM Mod] ─► [RF PA] ─► [LPF] ─► Mast',
      description: 'Audio meets a buffered PLL carrier before final high-power amplification and harmonic filtering.',
    },
    workedExamples: [
      {
        problem: 'An AM transmitter oscilloscope trace shows V_max = 160 V and V_min = 40 V. Calculate the modulation index m and percentage modulation.',
        steps: [
          'm = (160 − 40) ÷ (160 + 40) = 120 ÷ 200 = 0.60.',
          'Percentage = 0.60 × 100% = 60% (safe, clean headroom!).',
        ],
        answer: 'm = 0.60 (60% modulation).',
      },
    ],
    keyPoints: [
      'Buffer stages stop heavy PA swings from pulling oscillator frequencies off-channel.',
      'Low-pass filters kill harmful harmonics before the tower antenna.',
      'Always terminate transmitters into a 50 Ω antenna or dummy load before keying power.',
    ],
    topicSummary: 'Stable PLL oscillators, buffer isolation, clean modulation limits, harmonic filters, and 50 Ω loads keep transmitters legal and crisp.',
    practiceQuestions: [
      { question: 'Why is a Buffer Amplifier placed immediately after the RF oscillator inside a transmitter?', options: ['Adds bass', 'Isolates the oscillator so PA load swings cannot pull frequency off-channel', 'Filters mains hum', 'Powers speakers'], answer: 'Isolates the oscillator so PA load swings cannot pull frequency off-channel', explanation: 'Guarantees frequency stability.' },
      { question: 'What happens if an AM transmitter is over-modulated past 100% (m > 1)?', options: ['Sounds cleaner', 'Carrier clips creating distortion and splatter onto adjacent stations', 'Saves electricity', 'Improves stereo'], answer: 'Carrier clips creating distortion and splatter onto adjacent stations', explanation: 'Severe spectral distortion.' },
      { question: 'Compute AM modulation percentage if V_max = 180 V and V_min = 20 V:', options: ['50%', '80%', '90%', '100%'], answer: '80%', explanation: '(180 − 20) ÷ (180 + 20) = 160 ÷ 200 = 0.80 = 80%.' },
      { question: 'What device safely absorbs transmitter output power during bench repairs without broadcasting on-air?', options: ['Paper coil', '50 Ω shielded dummy load', 'Bare screwdriver', 'Speaker box'], answer: '50 Ω shielded dummy load', explanation: 'Converts RF harmlessly into heat while presenting a matched load.' },
      { question: 'Why place a Low-Pass Filter between the RF Power Amplifier and antenna tower?', options: ['Boosts mains voltage', 'Blocks unwanted 2f/3f harmonic signals interfering with aviation/TV', 'Adds echo', 'Removes static'], answer: 'Blocks unwanted 2f/3f harmonic signals interfering with aviation/TV', explanation: 'Enforces clean legal transmission.' },
      { question: 'What happens if you power ON an RF transmitter output stage with NO antenna or dummy load connected?', options: ['Runs cooler', 'High reflected SWR destroys expensive RF output transistors rapidly', 'Saves battery', 'Increases range'], answer: 'High reflected SWR destroys expensive RF output transistors rapidly', explanation: 'Open terminal reflects nearly 100% of power back.' },
    ],
  },
  {
    id: 'sss-radio-tv-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-radio-tv',
    term: 'Second Term',
    order: 11,
    title: 'Superheterodyne Radio Receiver',
    summary: 'Complete signal journey from RF stage, Local Oscillator, Mixer, IF amplifier (455 kHz AM / 10.7 MHz FM), Detector/Discriminator, AGC, to audio output.',
    readMinutes: 13,
    introduction:
      'Invented over a century ago, the **superheterodyne** receiver remains the brilliant heart of AM/FM radios, walkie-talkies, and tuners! By shifting every station down to ONE fixed Intermediate Frequency (IF), filters stay razor-sharp and ultra-sensitive.',
    definitions: [
      { term: 'Local Oscillator (LO)', meaning: 'Internal tunable oscillator always running exactly ONE IF step above the selected station (f_LO = f_station + f_IF).' },
      { term: 'Mixer Stage', meaning: 'Combines incoming station RF and LO signals to create sum & difference frequencies; we keep the fixed **IF**!' },
      { term: 'Intermediate Frequency (IF)', meaning: 'Fixed standard internal frequency: **455 kHz for AM** | **10.7 MHz for FM**.' },
      { term: 'Detector / Discriminator', meaning: 'Strips carrier away leaving raw audio (diode envelope detector for AM; ratio/quadrature detector for FM).' },
      { term: 'AGC (Automatic Gain Control)', meaning: 'Automatically turns gain DOWN on loud nearby masts and UP on weak distant stations so volume stays steady.' },
      { term: 'Selectivity vs Sensitivity', meaning: 'Sensitivity hears faint stations; selectivity separates crowded neighbouring stations cleanly.' },
    ],
    formulas: [
      { label: 'Superhet Local Oscillator Equation', expression: 'f_LO = f_station + f_IF   (AM IF = 455 kHz | FM IF = 10.7 MHz)', notes: 'Notice how fixing f_IF allows rock-steady factory-tuned ceramic IF filters!' },
    ],
    notes: [
      'A classic **superhet troubleshooting rule**: touch the audio volume pot wiper → hum means audio amp is GOOD; dead silence points to speaker/audio; static hiss with zero stations points straight to the RF/LO/Mixer front-end!',
    ],
    sections: [
      {
        heading: 'Image Frequency Rejection',
        paragraphs: [
          'Because a mixer creates f_IF from both (f_LO − f_IF) and (f_LO + f_IF), a front-end RF tuned filter blocks the unwanted "image" station before mixing ever starts.',
        ],
      },
      {
        heading: 'Why Ceramic IF Filters Replaced Manual Coils',
        paragraphs: [
          'Older radios needed delicate brass/ferrite alignment tweaks with non-metallic trimmers. Modern compact radios solder exact **455 kHz / 10.7 MHz ceramic filters** that never drift!',
        ],
      },
    ],
    typesList: [
      { name: 'AM Superhet', description: 'IF = 455 kHz + diode envelope detector.' },
      { name: 'FM Superhet', description: 'IF = 10.7 MHz + limiter + quadrature discriminator.' },
      { name: 'SDR (Software Defined Radio)', description: 'Digitizes RF straight into DSP software filters.' },
    ],
    characteristics: [
      'High-side injection (f_LO above station) reduces tuning-capacitor size range.',
      'AGC voltage clamps down strong local blasts preventing distortion.',
    ],
    advantages: [
      'Fixed IF allows razor-sharp selectivity and massive stable amplification.',
    ],
    disadvantages: [
      'Improper front-end tuning permits faint phantom "image" stations.',
    ],
    table: {
      title: 'Standard Superheterodyne Frequencies',
      headers: ['System', 'Typical Station Band', 'Standard IF', 'Detector Type'],
      rows: [
        ['AM Radio', '530–1,700 kHz', '455 kHz', 'Diode envelope detector'],
        ['FM Radio', '88–108 MHz', '10.7 MHz', 'Discriminator / Ratio / PLL'],
        ['FM Limiter?', 'No (AM needs AGC)', 'Yes (cuts noise!)', '—'],
      ],
    },
    diagram: {
      title: 'Superheterodyne Receiver Block Chain',
      ascii:
        '   Antenna ─► [RF Amp] ─► [Mixer] ─► [IF Filter/Amp] ─► [Detector] ─► [Audio] ─► Spkr\n' +
        '                            ▲                              │\n' +
        '                         [LO Osc] ◄───── Tuning Knob   [AGC Feedback]',
      description: 'Every tuned station converts down to identical IF where sharp filters amplify cleanly.',
    },
    workedExamples: [
      {
        problem: 'Find the required Local Oscillator (LO) frequency (high-side injection) for: (a) an AM station at 1,000 kHz (IF = 455 kHz), and (b) an FM station at 98.5 MHz (IF = 10.7 MHz).',
        steps: [
          '(a) AM: f_LO = 1,000 + 455 = 1,455 kHz.',
          '(b) FM: f_LO = 98.5 + 10.7 = 109.2 MHz.',
        ],
        answer: '(a) 1,455 kHz  and  (b) 109.2 MHz.',
      },
    ],
    keyPoints: [
      'Standard IF values: 455 kHz (AM) and 10.7 MHz (FM).',
      'Superhet shifts every incoming station to ONE fixed IF for peak selectivity.',
      'AGC automatically levels loud nearby and weak distant stations.',
    ],
    topicSummary: 'Mixing incoming stations down to fixed IF stages turns compact radios into ultra-sensitive, razor-selective receivers.',
    practiceQuestions: [
      { question: 'Standard Intermediate Frequency (IF) used in almost all AM Medium-Wave superheterodyne radios is:', options: ['100 kHz', '455 kHz', '10.7 MHz', '88 MHz'], answer: '455 kHz', explanation: 'Industry-standard AM IF.' },
      { question: 'Standard Intermediate Frequency (IF) used inside VHF FM radios is:', options: ['455 kHz', '1.5 MHz', '10.7 MHz', '108 MHz'], answer: '10.7 MHz', explanation: 'Wide enough for 200 kHz stereo FM channels.' },
      { question: 'For high-side injection, what LO frequency tunes an FM station at 92.3 MHz (IF = 10.7 MHz)?', options: ['81.6 MHz', '92.3 MHz', '103.0 MHz', '113.7 MHz'], answer: '103.0 MHz', explanation: '92.3 + 10.7 = 103.0 MHz.' },
      { question: 'Which automatic circuit stops a booming nearby station from blasting the radio speaker while boosting faint distant stations?', options: ['Limiter only', 'AGC (Automatic Gain Control)', 'Power rectifier', 'Heat sink'], answer: 'AGC (Automatic Gain Control)', explanation: 'Balances IF/RF amplifier gain dynamically.' },
      { question: 'If touching the centre tab of the volume knob gives a clear hum/buzz, yet turning the dial yields zero stations, where is the fault?', options: ['Speaker dead', 'Audio amp dead', 'RF/LO/Mixer/IF front-end before detector', 'Power cord'], answer: 'RF/LO/Mixer/IF front-end before detector', explanation: 'Good hum proves audio stage and speaker work!' },
      { question: 'The radio’s ability to clearly separate two closely spaced stations without bleed-over is called:', options: ['Sensitivity', 'Selectivity', 'Efficiency', 'Impedance'], answer: 'Selectivity', explanation: 'Determined primarily by sharp IF filters.' },
    ],
  },
  {
    id: 'sss-radio-tv-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-radio-tv',
    term: 'Second Term',
    order: 12,
    title: 'Audio Amplifier Fault Tracing',
    summary: 'Logical stage-by-stage signal injection and tracing: dead audio, weak sound, distortion, motorboating oscillation, scratchy volume pots, and thermal cutouts.',
    readMinutes: 11,
    introduction:
      'Randomly swapping parts wastes money and lifts copper PCB pads! Master technicians slice audio faults cleanly in half using **back-to-front signal injection**—pinpointing the exact dead transistor or open capacitor in minutes.',
    definitions: [
      { term: 'Signal Injection', meaning: 'Feeding a small clean test tone (e.g., 1 kHz sine) step-by-step backward from speaker toward input until sound disappears.' },
      { term: 'Motorboating', meaning: 'Low-frequency rhythmic "putt-putt-putt" oscillation caused by weak dying power-supply decoupling caps.' },
      { term: 'Scratchy Potentiometer', meaning: 'Dusty worn carbon volume track producing loud crackles when turned (clean with contact cleaner, never cooking oil!).' },
      { term: 'Cold / Dry Solder Joint', meaning: 'Cracked grey ring around heavy hot jack/transistor pins causing intermittent cut-outs when tapped.' },
      { term: 'Half-Split Rule', meaning: 'Test right at the midpoint (volume control wiper) first—instantly eliminates 50% of the board!' },
      { term: 'Thermal Drift / Cutout', meaning: 'Audio cuts off cleanly after 15 minutes hot → clogged dust fan, dried thermal paste, or failing bias diode.' },
    ],
    formulas: [
      { label: 'Class AB Output Symmetry Check', expression: 'Midpoint DC Voltage ≈ 0 V (Split ±Rail)  |  ≈ ½ V_cc (Single Rail)', notes: 'Wrong midpoint voltage immediately pinpoints an unbalanced driver/output transistor!' },
    ],
    notes: [
      'Always clean crackly volume pots and selector switches with **proper electronic contact cleaner**—household WD-40 or engine oil attracts thick dust and ruins tracks fast!',
    ],
    sections: [
      {
        heading: 'Fast 5-Step Audio Diagnostic Flow',
        paragraphs: [
          '1) Check power rails (+/−V) & fuses. 2) Check speaker continuity (~6–7 Ω). 3) Inspect hot joints/swollen caps visually. 4) Inject signal at **volume knob wiper** (half-split!). 5) Work backward into preamp or forward into driver/output.',
        ],
      },
      {
        heading: 'Tracing One-Channel-Dead Stereo',
        paragraphs: [
          'Having ONE working channel is pure gold! Compare DC pin voltages side-by-side between **Good Left** and **Dead Right** channels—any major voltage mismatch exposes the culprit part immediately!',
        ],
      },
    ],
    typesList: [
      { name: 'Dead Audio', description: 'Check fuse, power IC mute pin, speaker jack, relay.' },
      { name: 'Weak/Thin Audio', description: 'Dried coupling electrolytic capacitor or broken preamp rail.' },
      { name: 'Distorted Audio', description: 'Missing one bias rail, mismatched driver transistor, torn speaker.' },
    ],
    characteristics: [
      'Always tap suspicious PCB areas gently with an insulated plastic rod to catch dry solder cracks.',
      'Check 3.5 mm / RCA input jacks—repeated cable plugging breaks solder pads first!',
    ],
    advantages: [
      'Working backward or comparing stereo channels spots defective parts without schematics.',
    ],
    disadvantages: [
      'Shotgun replacing chips often tears fragile PCB tracks and introduces new faults.',
    ],
    table: {
      title: 'Common Audio Symptoms & Root Causes',
      headers: ['Symptom', 'Top Likely Culprit', 'Quick Check'],
      rows: [
        ['Crackles turning knob', 'Dirty volume pot', 'Electronic contact cleaner'],
        ['Putt-putt motorboating', 'Dead decoupling cap', 'Check ESR / bridge test cap'],
        ['Cuts out after 20 min', 'Overheating / dry joint', 'Feel heatsink + fan spin'],
        ['Intermittent tap sound', 'Cracked solder ring', 'Inspect RCA/jack pins with lens'],
      ],
    },
    diagram: {
      title: 'Half-Split Audio Signal Tracing',
      ascii:
        '   [Input] ─► [Preamp] ─► [Volume Pot] ─► [Driver] ─► [Power PA] ─► Spkr\n' +
        '                               ▲\n' +
        '                  Test HERE first! (Splits fault 50/50)',
      description: 'Testing the volume wiper instantly tells you whether the fault hides before or after it.',
    },
    workedExamples: [
      {
        problem: 'In a single-supply 24 V DC car audio amp, the midpoint before the big output coupling capacitor should sit at half supply voltage. What reading indicates healthy bias?',
        steps: [
          'Midpoint = ½ × V_cc = 0.5 × 24 = 12.0 V DC.',
          'Reading 23.5 V or 0.1 V warns one output transistor is shorted or open!',
        ],
        answer: 'Approx. 12.0 V DC.',
      },
    ],
    keyPoints: [
      'Use the half-split rule at the volume wiper to cut troubleshooting time in half.',
      'Compare DC voltages across working Left vs dead Right stereo channels.',
      'Reflow cracked dry joints on heavy jacks and use proper contact cleaner—never oil.',
    ],
    topicSummary: 'Systematic signal injection, stereo comparison, midpoint checks, and dry-joint inspection solve audio faults cleanly without guesswork.',
    practiceQuestions: [
      { question: 'What is the rhythmic "putt-putt-putt" low-frequency feedback oscillation in radios called?', options: ['Clipping', 'Motorboating', 'Rain fade', 'Tracking'], answer: 'Motorboating', explanation: 'Typically caused by dried-out power decoupling capacitors.' },
      { question: 'Where is the smartest "half-split" injection point to diagnose a silent audio amplifier?', options: ['Antenna mast', 'Centre wiper of the volume control', 'Fuse holder', 'Mains cord'], answer: 'Centre wiper of the volume control', explanation: 'Immediately isolates preamp vs power amp half.' },
      { question: 'What should technicians spray into a scratchy dusty carbon volume potentiometer?', options: ['Cooking oil', 'Engine oil', 'Dedicated electronic contact cleaner', 'Tap water'], answer: 'Dedicated electronic contact cleaner', explanation: 'Evaporates cleanly leaving zero sticky dirt residue.' },
      { question: 'In a healthy single-supply 18 V DC audio amplifier stage, output midpoint voltage sits near:', options: ['0 V', '4.5 V', '9.0 V', '18.0 V'], answer: '9.0 V', explanation: 'Half of 18 V allows symmetric positive and negative cone swings.' },
      { question: 'When ONLY the Right channel of a stereo amp is dead, the fastest clue comes from:', options: ['Buying a new amp', 'Comparing DC pin voltages side-by-side against the healthy Left channel', 'Replacing the transformer', 'Increasing bass'], answer: 'Comparing DC pin voltages side-by-side against the healthy Left channel', explanation: 'Healthy mirrored channel acts as a live voltage blueprint.' },
      { question: 'Audio works when gently tapping an RCA input jack but drops out otherwise. Likely cause:', options: ['Bad satellite dish', 'Cracked cold/dry solder joint on the jack pin', 'Blown mains fuse', 'Dead remote'], answer: 'Cracked cold/dry solder joint on the jack pin', explanation: 'Reflow cleanly with fresh fluxed solder.' },
    ],
  },
  {
    id: 'sss-radio-tv-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-radio-tv',
    term: 'Second Term',
    order: 13,
    title: 'Television Signal Fundamentals',
    summary: 'Pixels, RGB additive colour mixing, resolution (HD/FHD/4K), frame rates (50/60 Hz), aspect ratios (16:9), progressive vs interlaced scanning, and HDMI/AV inputs.',
    readMinutes: 11,
    introduction:
      'Whether displaying a live Super Eagles match or a Nollywood drama, every TV slices moving reality into glowing microscopic **Red, Green, and Blue** dots refreshing 50 to 60 times every second so your eyes see seamless motion!',
    definitions: [
      { term: 'Pixel', meaning: 'Smallest controllable dot on a screen containing three sub-pixels: **Red, Green, and Blue (RGB)**.' },
      { term: 'Aspect Ratio', meaning: 'Screen width-to-height ratio: classic old CRT **4:3**, modern widescreen HDTV **16:9**.' },
      { term: 'Resolution', meaning: 'Total grid count (HD **1280×720**, Full HD **1920×1080**, 4K UHD **3840×2160**).' },
      { term: 'Frame Rate (fps / Hz)', meaning: 'Full images painted per second (Nigeria PAL region = 25/50 Hz; smooth sports = 60/120 Hz).' },
      { term: 'Interlaced (i) vs Progressive (p)', meaning: '1080i paints odd/even lines alternately; **1080p** paints every line smoothly every frame.' },
      { term: 'RGB Additive Colour', meaning: 'Combining R+G+B equally yields pure **WHITE**; R+G yields **Yellow**; zero light yields **BLACK**.' },
    ],
    formulas: [
      { label: 'Total Screen Pixel Count', expression: 'Total Pixels = Horizontal Width × Vertical Height', notes: '4K UHD packs FOUR times as many crisp pixels as Full HD (1080p)!' },
    ],
    notes: [
      'Always connect modern decoders, consoles, and laptops via **HDMI** instead of old yellow/red/white RCA cables—composite AV squeezes everything through blurry low-resolution analog!',
    ],
    sections: [
      {
        heading: 'From Composite RCA to Digital HDMI',
        paragraphs: [
          'Old **CVBS Composite** jammed brightness, colour, and sync onto ONE yellow plug (fuzzy text!). **HDMI** streams uncompressed digital Full HD/4K video AND multi-channel stereo audio cleanly over a single slim cable.',
        ],
      },
      {
        heading: 'Video Sync & Flicker Control',
        paragraphs: [
          'Horizontal and vertical sync pulses tell display drivers exactly where line 1 and frame 1 begin. Missing sync causes rolling bars, scrambled diagonals, or black "No Signal" screens.',
        ],
      },
    ],
    typesList: [
      { name: 'HD (720p)', description: '1,280 × 720 (~0.92 million pixels).' },
      { name: 'Full HD (1080p)', description: '1,920 × 1,080 (~2.07 million pixels).' },
      { name: '4K UHD (2160p)', description: '3,840 × 2,160 (~8.29 million pixels).' },
    ],
    characteristics: [
      'Modern digital panels use pure progressive scanning with zero CRT phosphor flicker.',
      'HDMI supports HDCP copy protection and CEC (one remote turns TV + decoder ON!).',
    ],
    advantages: [
      'Digital HDMI eliminates ghosting, rainbow colour bleed, and audio buzz entirely.',
    ],
    disadvantages: [
      'Damaged HDMI ports/ESD spikes from cheap ungrounded decoders blow TV mainboards!',
    ],
    table: {
      title: 'TV Video Inputs Compared',
      headers: ['Connector', 'Signal Type', 'Audio Included?', 'Max Practical Quality'],
      rows: [
        ['Yellow RCA (CVBS)', 'Analog composite', 'No (Red/White sep.)', 'Standard Def (480i/576i)'],
        ['VGA (15-pin)', 'Analog RGB', 'No', '1080p (PC only)'],
        ['HDMI', 'Digital video+audio', 'Yes (multi-ch)', '4K / 8K + HDR'],
      ],
    },
    diagram: {
      title: 'RGB Sub-Pixel Additive Mixing',
      ascii:
        '   [R] + [G] + [B] = WHITE     [R] + [G] = YELLOW\n' +
        '   [R] + [B]       = MAGENTA   [G] + [B] = CYAN\n' +
        '   (Off / Blocked) = BLACK',
      description: 'Every colour on television mixes brightness levels of tiny Red, Green, and Blue dots.',
    },
    workedExamples: [
      {
        problem: 'Compare the total pixel count of a Full HD (1920 × 1080) TV against a 4K UHD (3840 × 2160) TV.',
        steps: [
          'Full HD: 1,920 × 1,080 = 2,073,600 pixels (~2.07 MP).',
          '4K UHD: 3,840 × 2,160 = 8,294,400 pixels (~8.29 MP).',
          'Ratio: 8,294,400 ÷ 2,073,600 = 4× sharper pixel density.',
        ],
        answer: '4K has exactly 4× as many pixels as Full HD.',
      },
    ],
    keyPoints: [
      'Pixels blend R, G, and B light additively (R+G+B = White).',
      '1080p progressive paints every horizontal line cleanly every frame.',
      'HDMI carries crisp uncompressed HD/4K video and digital sound over one cable.',
    ],
    topicSummary: 'RGB pixels, 16:9 progressive frames, resolution scaling, and digital HDMI inputs form modern television video.',
    practiceQuestions: [
      { question: 'What three additive primary colours combine inside every modern TV pixel?', options: ['Red, Yellow, Blue', 'Red, Green, Blue (RGB)', 'Cyan, Magenta, Yellow', 'Black, Grey, White'], answer: 'Red, Green, Blue (RGB)', explanation: 'Light emission mixes RGB additively.' },
      { question: 'What colour appears when Red and Green sub-pixels shine brightly while Blue stays OFF?', options: ['Cyan', 'Magenta', 'Yellow', 'Grey'], answer: 'Yellow', explanation: 'Red light + Green light = Yellow.' },
      { question: 'What does the letter "p" signify in a resolution labelled "1080p"?', options: ['Plasma', 'Progressive scan (all lines drawn sequentially per frame)', 'Power rating', 'Pixel size'], answer: 'Progressive scan (all lines drawn sequentially per frame)', explanation: 'Sharper motion than interlaced 1080i.' },
      { question: 'Standard widescreen aspect ratio of modern flat-screen HDTVs is:', options: ['4:3', '16:9', '1:1', '3:2'], answer: '16:9', explanation: 'Matches modern cinema and sports broadcasts.' },
      { question: 'Which cable carries BOTH uncompressed 4K digital video AND multi-channel audio cleanly?', options: ['Yellow RCA', 'HDMI', '3.5 mm mono jack', 'Two-core speaker wire'], answer: 'HDMI', explanation: 'High-Definition Multimedia Interface.' },
      { question: 'How many times MORE total pixels does a 4K UHD screen hold compared to Full HD (1080p)?', options: ['2×', '4×', '8×', '10×'], answer: '4×', explanation: 'Doubling width AND height multiplies total pixels by 4.' },
    ],
  },
  {
    id: 'sss-radio-tv-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-radio-tv',
    term: 'Second Term',
    order: 14,
    title: 'LCD, LED & OLED Display Basics',
    summary: 'Anatomy of flat-screen TVs: LED backlight strips, diffuser sheets, LCD liquid-crystal matrix, T-CON board, COF tabs, OLED self-emissive pixels, and flashlight test.',
    readMinutes: 12,
    introduction:
      'Flat-screen "LED TVs" are actually **LCD screens lit from behind by bright white LED strips**! Understanding the four main internal boards—Power, Mainboard, T-CON, and Backlight—turns intimidating "black screen" jobs into quick profitable repairs.',
    definitions: [
      { term: 'LED Backlight Strips', meaning: 'Strings of tiny high-brightness LEDs behind the panel shining white light forward (most common cause of **Sound, No Picture**!).' },
      { term: 'LCD Panel (Liquid Crystal)', meaning: 'Microscopic shutter layer twisting polarized light to let colours through or block them.' },
      { term: 'T-CON Board (Timing Controller)', meaning: 'Converts LVDS/V-by-One mainboard signals into exact row/column pixel timing voltages.' },
      { term: 'COF / TAB Flex Cables', meaning: 'Ultra-fragile heat-bonded ribbon chips driving LCD glass edges—NEVER wet them with screen spray!' },
      { term: 'OLED (Organic LED)', meaning: 'Self-emissive pixels needing NO backlight at all—true infinite pitch-black contrast.' },
      { term: 'Flashlight Test', meaning: 'Shining a phone torch close onto a "black screen" TV playing audio—faint moving shapes confirm **DEAD BACKLIGHT**, not dead panel!' },
    ],
    formulas: [
      { label: 'Core Flat-Screen TV Board Trio', expression: 'SMPS Power Board  +  Mainboard (Tuner/HDMI/CPU)  +  T-CON Board  +  LED Backlight', notes: 'Many modern slim 32" TVs merge Power + Main onto one combo board!' },
    ],
    notes: [
      'NEVER spray glass cleaner directly onto an LCD TV screen! Liquid runs straight down behind the bottom bezel corroding microscopic **COF flex tabs** and ruining the entire expensive panel permanently!',
    ],
    sections: [
      {
        heading: 'Sound OK, Black Screen — Classic Repair!',
        paragraphs: [
          'Shine your smartphone flashlight closely against the screen in a dim room. Seeing faint silhouettes instantly proves the Mainboard, T-CON, AND LCD glass are healthy—just replace the ENTIRE set of **LED backlight strips** (not just one burnt diode, or the rest pop weeks later!) and dial backlight current down slightly!',
        ],
      },
      {
        heading: 'Blue/Purple Tint on White Screens',
        paragraphs: [
          'When aged phosphor coatings flake off cheap TV LEDs, bright white turns noticeably **bluish-purple** across the whole screen. A fresh full LED strip kit restores pure crisp whites instantly!',
        ],
      },
    ],
    typesList: [
      { name: 'Direct-Lit LED LCD', description: 'Even LED array directly behind diffuser sheets (common durable design).' },
      { name: 'Edge-Lit LED LCD', description: 'Ultra-slim side LEDs bouncing light through an acrylic guide.' },
      { name: 'OLED', description: 'Individual self-lit pixels; zero backlight, ultra-thin.' },
    ],
    characteristics: [
      'Handle thin LCD glass strictly with suction cups—flexing corners cracks the matrix instantly!',
      'Lower default TV backlight brightness to ~70–80% after repairs to double LED lifespan.',
    ],
    advantages: [
      'LED LCD sets are bright, economical, and far easier to service than glass OLED panels.',
    ],
    disadvantages: [
      'Static news tickers left running all day can cause permanent image **burn-in** on OLED displays.',
    ],
    table: {
      title: 'Quick Flat-Screen Fault Diagnosis',
      headers: ['Symptom', 'Likely Defective Stage', 'First Test'],
      rows: [
        ['Sound OK, faint image with torch', 'LED Backlight strips / LED driver', 'Flashlight test + backlight voltage'],
        ['Backlight glows, pure blank/grey', 'T-CON board or LVDS cable', 'Reseat LVDS + check VGH/VGL/12V'],
        ['Vertical coloured bars / cracks', 'Damaged COF tab / cracked glass', 'Inspect physical edge damage'],
        ['Whole screen looks bluish-purple', 'Degraded LED phosphor coating', 'Replace full LED strip kit'],
      ],
    },
    diagram: {
      title: 'Layered Cross-Section of an LED LCD TV',
      ascii:
        '   [LED Strips] → [Diffuser] → [Polarizer] → [LCD Glass] → [Colour Filter] → Eye\n' +
        '                                   ▲\n' +
        '                        [T-CON Timing Board]',
      description: 'Light originates behind the glass; liquid crystals simply act as fast shutters.',
    },
    workedExamples: [
      {
        problem: 'A 43-inch TV uses 3 LED backlight strips wired in series, each carrying 6 LEDs rated at 6 V each. Calculate the nominal total backlight string voltage.',
        steps: [
          'Total LEDs = 3 × 6 = 18 LEDs.',
          'Total voltage = 18 × 6 V = 108 V DC.',
        ],
        answer: 'Approx. 108 V DC across the complete string.',
      },
    ],
    keyPoints: [
      'Perform the flashlight test first on every "Sound OK, Black Screen" LED TV.',
      'Replace ALL LED backlight strips together—never patch just one single diode.',
      'Spray cleaner onto a microfibre cloth, NEVER straight onto bottom TV bezels (protects COF tabs!).',
    ],
    topicSummary: 'Mastering backlight strings, T-CON timing boards, OLED self-lighting, and the flashlight test cracks the majority of flat-screen faults.',
    practiceQuestions: [
      { question: 'An LED TV plays clear sound, and shining a phone flashlight close to the screen shows faint moving images. What failed?', options: ['Speakers', 'HDMI port', 'LED backlight strips or LED driver circuit', 'Remote batteries'], answer: 'LED backlight strips or LED driver circuit', explanation: 'Panel and mainboard are working normally.' },
      { question: 'Why should you NEVER spray liquid glass cleaner straight onto a flat-screen TV face?', options: ['Scratches plastic', 'Drips down inside the bottom bezel destroying delicate COF flex tabs', 'Dims LEDs', 'Erases channels'], answer: 'Drips down inside the bottom bezel destroying delicate COF flex tabs', explanation: 'Causes irreversible vertical bars or black panels.' },
      { question: 'Which display technology uses self-lighting organic pixels requiring NO backlight strip at all?', options: ['Direct-lit LCD', 'Edge-lit LCD', 'OLED', 'CRT'], answer: 'OLED', explanation: 'Each pixel lights or turns completely black individually.' },
      { question: 'Which internal TV board translates mainboard video into exact timing voltages for the LCD glass?', options: ['SMPS power board', 'T-CON (Timing Controller) board', 'IR sensor board', 'Wifi module'], answer: 'T-CON (Timing Controller) board', explanation: 'Controls row/column pixel drivers.' },
      { question: 'Why should technicians replace ALL LED backlight strips together rather than just one burnt LED?', options: ['Easier soldering', 'Surviving old LEDs are aged equally and will burn out shortly after', 'Adds speakers', 'Doubles warranty'], answer: 'Surviving old LEDs are aged equally and will burn out shortly after', explanation: 'Prevents angry repeat warranty callbacks.' },
      { question: 'A flat-screen TV displays sound, glowing backlight, yet zero picture across a pure lit grey screen. Check first:', options: ['Power cord', 'T-CON board fuse / 12 V supply and LVDS ribbon cable', 'Wall socket', 'Antenna mast'], answer: 'T-CON board fuse / 12 V supply and LVDS ribbon cable', explanation: 'Backlight proves PSU is alive; focus on T-CON.' },
    ],
  },
  {
    id: 'sss-radio-tv-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-radio-tv',
    term: 'Second Term',
    order: 15,
    title: 'Digital TV (DTT) & Satellite Reception',
    summary: 'MPEG-4/DVB-T2/DVB-S2 basics, Dish azimuth/elevation/LNB skew alignment, Universal Ku-band LNBs, DiSEqC switches, and interpreting Signal Strength vs Quality bars.',
    readMinutes: 12,
    introduction:
      'Gone are snowy ghost-filled analog channels! Digital Terrestrial TV (**DVB-T2**) and Satellite TV (**DVB-S2**) deliver razor-sharp HD channels across Nigeria—provided your dish is aligned within **1 degree** and you read **Quality**, not just Strength!',
    definitions: [
      { term: 'DVB-T2 (DTT)', meaning: 'Modern digital rooftop UHF antenna broadcast carrying dozens of HD stations per single channel.' },
      { term: 'DVB-S2 (Satellite)', meaning: 'Digital TV beamed from geostationary satellites ~35,786 km above the equator.' },
      { term: 'LNB (Low-Noise Block)', meaning: 'Feed horn sitting at dish focus converting weak 12 GHz satellite signals down to coax-friendly 950–2,150 MHz.' },
      { term: 'Azimuth / Elevation / Skew', meaning: 'Left–right compass aim (Azimuth), up–down tilt (Elevation), and subtle LNB twist (Skew) aligning polarization.' },
      { term: 'Signal Strength vs Quality', meaning: 'Strength shows LNB cable is alive; **QUALITY** shows pure error-free satellite lock!' },
      { term: 'Digital Cliff Effect', meaning: 'Picture stays crystal-clear down to a threshold, then freezes into blocks or snaps straight to "No Signal"!' },
    ],
    formulas: [
      { label: 'LNB DC Power Switching Rule', expression: '13 V DC = Vertical Polarization  |  18 V DC = Horizontal  |  22 kHz Tone = High Band', notes: 'The decoder literally powers and controls the rooftop LNB right up the coax cable!' },
    ],
    notes: [
      'A classic beginner trap: seeing **85% Strength & 0% Quality** means your coax and LNB are powered fine, **your dish is simply pointed away from the satellite!** Swing slowly millimetre by millimetre while watching Quality!',
    ],
    sections: [
      {
        heading: 'Using a Solid Plumb Pole & Satellite Finder',
        paragraphs: [
          'Bolt the dish mast dead-plumb on concrete walls before starting alignment. Even slight wobble during storms pushes narrow Ku-band focus straight off the satellite 36,000 km overhead!',
        ],
      },
      {
        heading: 'Multiple Decoders & Smart LNBs',
        paragraphs: [
          'Never split one ordinary single-output satellite cable with a passive TV T-splitter—two decoders fight between 13 V and 18 V! Use dedicated **Twin/Quad LNBs** or Unicable smart switches.',
        ],
      },
    ],
    typesList: [
      { name: 'Single / Twin / Quad LNB', description: 'Feeds 1, 2, or 4 independent decoders cleanly.' },
      { name: 'DiSEqC Switch', description: 'Combines multiple dishes pointed at different satellites onto one cable.' },
      { name: 'Set-Top Box (Decoder)', description: 'Demodulates, decrypts smartcards, and outputs crisp HDMI.' },
    ],
    characteristics: [
      'Lock ALL bracket bolts evenly in alternating turns so tightening doesn’t pull focus off target!',
      'Clear tree branches and tall overhangs along the southern/equatorial sky line-of-sight.',
    ],
    advantages: [
      'Digital compression packs crisp HD video and electronic program guides (EPG) effortlessly.',
    ],
    disadvantages: [
      'Sharp digital cliff turns marginal signals straight into freezing blocky mosaics.',
    ],
    table: {
      title: 'Satellite Alignment Diagnostic Guide',
      headers: ['Strength Bar', 'Quality Bar', 'Meaning'],
      rows: [
        ['0%', '0%', 'Open/shorted coax, loose F-connector, dead LNB'],
        ['75–90%', '0%', 'Cable & LNB fine—dish MISALIGNED!'],
        ['75–95%', '65–99%', 'Locked! Crisp zero-dropout HD picture'],
        ['Drops in rain', 'Drops to 0%', 'Marginal skew/dish size or storm rain fade'],
      ],
    },
    diagram: {
      title: 'Geostationary Satellite Dish Geometry',
      ascii:
        '      Satellite (35,786 km over Equator)\n' +
        '               \\\n' +
        '                \\   (Elevation angle)\n' +
        '           )─────● LNB (Skew twist!)\n' +
        '         Dish   \\  → 13/18V DC + RF coax to Decoder',
      description: 'Three axes—Azimuth, Elevation, and LNB Skew—lock maximum Signal Quality.',
    },
    workedExamples: [
      {
        problem: 'A homeowner connects two satellite decoders through a cheap passive splitter off a Single LNB. One decoder loses half its channels whenever the second turns ON. Why?',
        steps: [
          'A Single LNB can only sit on ONE polarization (13 V Vertical OR 18 V Horizontal) and ONE band (22 kHz off/on) at a time.',
          'When Decoder B demands 18 V Horizontal, it overrides Decoder A’s 13 V Vertical channels!',
        ],
        answer: 'Install a Twin/Quad LNB running separate coax cables to each decoder.',
      },
    ],
    keyPoints: [
      '85% Strength with 0% Quality means LNB power is fine—only dish aim is off!',
      'Decoders send 13 V (Vertical) or 18 V (Horizontal) DC straight up the coax.',
      'Always install Twin/Quad LNBs for multiple independent decoders—never passive splitters.',
    ],
    topicSummary: 'Plumb mounts, three-axis alignment, Quality-bar locking, and proper Twin/Quad LNBs deliver razor-sharp digital television.',
    practiceQuestions: [
      { question: 'On a satellite decoder showing 88% Signal Strength and 0% Signal Quality, what is the likeliest issue?', options: ['Dead TV screen', 'Coax/LNB powered properly, but dish is aimed slightly off the satellite', 'No electricity', 'Wrong HDMI port'], answer: 'Coax/LNB powered properly, but dish is aimed slightly off the satellite', explanation: 'Quality measures genuine locked satellite data.' },
      { question: 'Which DC voltage does a decoder send up the coax to switch a Universal LNB into Horizontal polarization?', options: ['5 V', '13 V', '18 V', '230 V'], answer: '18 V', explanation: '13 V = Vertical; 18 V = Horizontal.' },
      { question: 'What is the proper way to feed two independent satellite decoders in separate bedrooms?', options: ['Wire bare copper together', 'Cheap passive T-splitter', 'Twin/Quad LNB with dedicated RG-6 cables to each room', 'Swap cables hourly'], answer: 'Twin/Quad LNB with dedicated RG-6 cables to each room', explanation: 'Allows independent polarization/band control.' },
      { question: 'What happens under the Digital TV "cliff effect" when reception quality falls just below minimum threshold?', options: ['Turns gently snowy black-and-white', 'Picture pixelates into blocks and snaps abruptly to "No Signal"', 'Volume rises', 'Changes aspect ratio'], answer: 'Picture pixelates into blocks and snaps abruptly to "No Signal"', explanation: 'Unlike analog snow, digital either locks cleanly or drops out.' },
      { question: 'Which rotating adjustment tilts the LNB slightly inside its collar to match satellite polarization?', options: ['Azimuth', 'Elevation', 'Skew', 'Focal gain'], answer: 'Skew', explanation: 'Fine skew tuning maximizes Signal Quality.' },
      { question: 'Which digital standard carries terrestrial rooftop UHF TV across Nigeria today?', options: ['DVB-T2', 'VHS', 'FM stereo', 'AM MW'], answer: 'DVB-T2', explanation: 'Digital Video Broadcasting – Second Generation Terrestrial.' },
    ],
  },
  {
    id: 'sss-radio-tv-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-radio-tv',
    term: 'Second Term',
    order: 16,
    title: 'Remote Controls & IR/Bluetooth Links',
    summary: 'How 38 kHz modulated infrared (IR) remotes transmit binary codes, smartphone-camera IR testing, corroded keypad repairs, and modern Bluetooth/RF voice remotes.',
    readMinutes: 10,
    introduction:
      'A tiny dead remote turns a huge smart TV frustrating overnight! Learning how infrared (IR) LEDs flash invisible **38 kHz pulses**—and how to test any remote in **2 seconds with a phone camera**—gives instant workshop magic.',
    definitions: [
      { term: 'Infrared (IR) LED', meaning: 'Invisible near-infrared emitter (~940 nm) on the remote nose flashing binary command codes.' },
      { term: '38 kHz Carrier Modulation', meaning: 'Flashing pulses rapidly at 38 kHz lets the TV ignore bright sunny room light and focus only on remote codes.' },
      { term: 'Photodiode / IR Receiver Module', meaning: '3-pin hooded sensor (VCC, GND, OUT) behind the front TV bezel demodulating IR flashes back to digital bits.' },
      { term: 'Carbon Rubber Keypad', meaning: 'Flexible silicone buttons with conductive black pads bridging PCB copper fingers when pressed.' },
      { term: 'Bluetooth / RF Remote', meaning: 'Uses 2.4 GHz radio waves—works through walls, blankets, and supports voice microphones without line-of-sight!' },
      { term: 'Line-of-Sight Limit', meaning: 'IR light cannot pass through solid wood cabinets, cushions, or walls.' },
    ],
    formulas: [
      { label: 'Classic 2-Second IR Remote Test', expression: 'Point Remote Nose → Smartphone Camera Lens → Press Button → See Purple/White Blink!', notes: 'Human eyes cannot see 940 nm IR, but camera sensors pick it right up cleanly!' },
    ],
    notes: [
      'Before replacing a "dead" TV IR sensor, check leaking **alkaline battery acid** inside the remote AND test the remote with a smartphone camera—80% of faults are dead remotes, not bad TVs!',
    ],
    sections: [
      {
        heading: 'Reviving Sticky/Dead Remote Buttons',
        paragraphs: [
          'Open the clipped plastic shell carefully, wipe sticky oily residue off the green PCB fingers and black carbon button pads gently with **isopropyl alcohol**, and let dry! Replace worn conductive pads with conductive paint/tape if completely rubbed off.',
        ],
      },
      {
        heading: 'Checking the TV 3-Pin IR Receiver',
        paragraphs: [
          'Confirm steady **3.3 V or 5.0 V** at VCC pin. When pressing any healthy remote button, the **OUT** data pin pulses sharply downward—flat dead voltage points to a faulty IR receiver eye or blocked front plastic lens.',
        ],
      },
    ],
    typesList: [
      { name: 'IR Remote (940 nm)', description: 'Ultra-cheap, long battery life, needs direct line-of-sight.' },
      { name: 'Bluetooth / RF Remote', description: 'Non-directional control + voice search + air-mouse features.' },
      { name: 'Universal / Learning Remote', description: 'Replaces lost brand remotes via code library or copying IR pulses.' },
    ],
    characteristics: [
      'Keep spare AA/AAA batteries fresh—corroded cells eat shiny spring contacts fast.',
      'Smart TV Bluetooth remotes must be **paired** first after resets.',
    ],
    advantages: [
      '38 kHz IR modulation works reliably even inside bright sunlit living rooms.',
    ],
    disadvantages: [
      'Oily finger sweat penetrates silicone mats creating unresponsive Power/Volume buttons.',
    ],
    table: {
      title: 'IR vs Bluetooth Smart Remotes',
      headers: ['Feature', 'Infrared (IR)', 'Bluetooth / RF'],
      rows: [
        ['Needs Line-of-Sight?', 'Yes', 'No (works around corners)'],
        ['Carrier', '38 kHz 940 nm light', '2.4 GHz radio link'],
        ['Voice Mic Support?', 'No', 'Yes'],
        ['Battery Life', 'Very long (1–2 yrs)', 'Moderate (months)'],
      ],
    },
    diagram: {
      title: 'Infrared Remote Communication Link',
      ascii:
        '   [Keypad] ─► [Encoder IC] ─► [IR LED ~38kHz] ┄┄► [3-Pin TV Sensor] ─► [Main CPU]\n' +
        '                                (Test w/ Phone Cam!)',
      description: 'Modulated invisible flashes translate button presses safely to the television processor.',
    },
    workedExamples: [
      {
        problem: 'A customer complains their TV refuses to turn ON with the remote, yet the TV power button on the side works normally. Walk through the fastest 3-step diagnosis.',
        steps: [
          '1. Test fresh batteries and inspect rusty/green battery springs.',
          '2. Aim remote tip into a smartphone camera and press Power — look for bright purple/white flash.',
          '3. If it flashes brightly, test the 3-pin IR receiver inside the TV (3.3 V/5 V VCC + pulsing OUT pin).',
        ],
        answer: 'Camera test separates dead remote vs dead TV sensor in seconds.',
      },
    ],
    keyPoints: [
      'Smartphone cameras reveal invisible 940 nm IR remote flashes instantly.',
      'Clean oily unresponsive keypad contacts safely with isopropyl alcohol.',
      'Bluetooth remotes run at 2.4 GHz and require pairing—no line-of-sight needed.',
    ],
    topicSummary: 'Camera IR verification, clean alcohol keypad repairs, and 3-pin sensor checks make remote control servicing fast and reliable.',
    practiceQuestions: [
      { question: 'How can a technician check whether an infrared (IR) remote LED is actually emitting light?', options: ['Stare very closely in sunlight', 'Aim the LED at a smartphone camera lens while pressing a button', 'Touch with wet finger', 'Listen for buzzing'], answer: 'Aim the LED at a smartphone camera lens while pressing a button', explanation: 'Phone sensors detect invisible 940 nm IR light clearly.' },
      { question: 'Why do IR TV remotes pulse their invisible LED rapidly around 38 kHz?', options: ['Saves battery only', 'Allows the TV sensor to reject sunlight and room lamps cleanly', 'Increases range to 1 km', 'Adds audio'], answer: 'Allows the TV sensor to reject sunlight and room lamps cleanly', explanation: 'Bandpass filter inside 3-pin receiver only passes ~38 kHz bursts.' },
      { question: 'Which solvent safely cleans oily unresponsive remote PCB gold fingers and rubber pads?', options: ['Cooking oil', 'Isopropyl alcohol (IPA)', 'Engine fuel', 'Soapy mud'], answer: 'Isopropyl alcohol (IPA)', explanation: 'Removes grease and evaporates residue-free.' },
      { question: 'What major convenience does a 2.4 GHz Bluetooth smart remote offer over classic IR?', options: ['Infinite battery life', 'Works without direct line-of-sight and supports voice search', 'Never needs pairing', 'Free TV channels'], answer: 'Works without direct line-of-sight and supports voice search', explanation: 'Radio waves pass cleanly through blankets and obstacles.' },
      { question: 'What three pins are found on a standard TV front-bezel IR receiver module?', options: ['L, N, Earth', 'VCC, GND, OUT', 'Red, Green, Blue', 'Gate, Drain, Source'], answer: 'VCC, GND, OUT', explanation: 'Power, ground, and demodulated digital output.' },
      { question: 'Power and Volume buttons on an old remote stopped working while other buttons work fine. Most likely cause:', options: ['Dead TV motherboard', 'Oily dirt or worn conductive carbon pads under heavy-use buttons', 'Wrong satellite', 'Blown house fuse'], answer: 'Oily dirt or worn conductive carbon pads under heavy-use buttons', explanation: 'Heaviest-pressed keys accumulate oil fastest.' },
    ],
  },
];
