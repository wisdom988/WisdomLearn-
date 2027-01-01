import type { ExtraSubjectTopic } from '../../types';

export const BASIC_ELEC_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-basic-elec-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'Third Term',
    order: 1,
    title: 'Oscillators and Waveform Generators',
    summary: 'Barkhausen Criterion, Positive Feedback, RC Phase-Shift Oscillators, Wien Bridge Oscillators and Astable Multivibrators.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Unlike amplifiers that require an external input signal, oscillators are electronic circuits that generate continuous periodic AC waveforms (sine waves, square waves, triangular waves) from a DC power source autonomously. Oscillators power radio transmitters, clock generators in microprocessors, and audio synthesizers.',
    definitions: [
      { term: 'Oscillator', meaning: 'An electronic circuit that converts DC power into a continuous alternating AC output waveform without external input.' },
      { term: 'Positive Feedback', meaning: 'Feeding a portion of an amplifier output back to its non-inverting input in-phase to sustain oscillation.' },
      { term: 'Barkhausen Stability Criterion', meaning: 'The mathematical condition for sustained oscillation: loop gain (Aβ) must equal 1 and phase shift around the loop must be 0° (or 360°).' },
      { term: 'Wien Bridge Oscillator', meaning: 'An RC oscillator circuit widely used for generating pure, low-distortion audio sine waves.' },
      { term: 'Astable Multivibrator', meaning: 'A free-running oscillator circuit continuously switching between two unstable states, producing a square wave.' },
    ],
    formulas: [
      { label: 'Wien Bridge Oscillator Frequency', expression: 'f = 1 / (2 × π × R × C)', notes: 'Determines oscillation frequency of Wien bridge network.' },
      { label: 'Barkhausen Loop Gain Criterion', expression: 'A · β = 1   (Magnitude = 1, Phase = 0°)', notes: 'Necessary condition for continuous self-sustaining oscillation.' },
    ],
    sections: [
      {
        heading: 'Principles of Oscillation & Barkhausen Criterion',
        paragraphs: [
          'Oscillators rely on positive feedback where output signals are fed back in-phase to reinforce input signals. According to the Barkhausen Criterion, for an amplifier circuit to oscillate autonomously, the total loop gain must equal exactly 1 and the phase shift around the feedback loop must be 0° or 360°.',
          'If loop gain is less than 1, oscillations die out; if loop gain exceeds 1, the waveform clips and distorts.'
        ]
      },
      {
        heading: 'Wien Bridge Sine Wave Oscillators & Astable Multivibrators',
        paragraphs: [
          'The Wien Bridge oscillator uses an op-amp combined with a frequency-selective RC bridge network to produce low-distortion sine waves for audio testing and signal generators.',
          'Astable multivibrators use two cross-coupled transistors or op-amps with RC timing networks to continuously flip states back and forth, generating digital square clock pulses.'
        ]
      }
    ],
    typesList: [
      { name: 'Wien Bridge Oscillators', description: 'RC feedback oscillators generating low-distortion audio sine waves.', example: 'Audio laboratory signal generators.' },
      { name: 'Crystal Oscillators', description: 'Piezoelectric quartz crystal oscillators providing ultra-stable frequency standards.', example: 'Microprocessor clock crystals (e.g., 16 MHz).' },
      { name: 'Astable Multivibrators', description: 'Transistor-based free-running square wave clock generators.', example: 'LED flasher circuits and clock pulse generators.' },
    ],
    characteristics: [
      'Oscillators require no external input signal; they start from background thermal noise.',
      'Positive feedback reinforces circuit loop gain to sustain continuous AC generation.',
      'Quartz crystal oscillators offer exceptional frequency stability unaffected by temperature.',
      'Astable multivibrators produce square or rectangular digital clock pulses.',
    ],
    advantages: [
      'Generates stable AC signals and clock frequencies required by digital and analog systems.',
      'Crystal oscillators achieve parts-per-million frequency precision.',
      'Essential for radio frequency transmission and microcomputer timing.',
    ],
    disadvantages: [
      'Component aging and temperature drift can alter oscillation frequencies slightly.',
      'Amplitude stabilization circuitry is required to prevent sine wave clipping distortion.',
      'Parasitic capacitances can induce unwanted spurious high-frequency oscillations.',
    ],
    table: {
      title: 'Oscillator Types and Output Waveforms',
      headers: ['Oscillator Type', 'Feedback Network', 'Output Waveform', 'Primary Application'],
      rows: [
        ['Wien Bridge Oscillator', 'RC Bridge network', 'Sinusoidal (Low Distortion)', 'Audio signal generators'],
        ['Crystal Oscillator', 'Piezoelectric Quartz Crystal', 'Highly stable square/sine', 'Microprocessor master clocks'],
        ['Astable Multivibrator', 'RC Cross-coupled transistors', 'Square wave / Clock pulses', 'Digital timing and clock pulses'],
        ['Colpitts / Hartley', 'LC Resonant tank circuit', 'Radio Frequency (RF) sine wave', 'Radio transmitters and receivers'],
      ],
    },
    diagram: {
      title: 'Wien Bridge Oscillator Block Diagram',
      ascii:
        '   DC Power ──► [ Op-Amp Amplifier ] ──┬──► AC Sine Output\n' +
        '                     ▲               │\n' +
        '                     └─ [ RC Wien Bridge ] ◄── (Positive Feedback)',
      description: 'Amplifier combined with frequency-selective RC feedback bridge.',
    },
    workedExamples: [
      {
        problem: 'Calculate the oscillation frequency of a Wien Bridge oscillator where R = 15 kΩ (15,000 Ω) and C = 10 nF (0.000000010 F). (Use π ≈ 3.142)',
        steps: [
          'Formula: f = 1 / (2 × π × R × C)',
          'Substitute: R = 15,000 Ω, C = 10⁻⁸ F',
          'Calculation: f = 1 / (2 × 3.142 × 15,000 × 0.000000010) = 1 / 0.0009426 ≈ 1,061 Hz'
        ],
        answer: 'Oscillation frequency is approximately **1,061 Hz** (1.06 kHz).'
      },
      {
        problem: 'State the two conditions of the Barkhausen Criterion required for sustained oscillation.',
        steps: [
          'Condition 1: Total loop gain (Aβ) must equal exactly 1.',
          'Condition 2: Total phase shift around the feedback loop must be 0° (or 360°).'
        ],
        answer: 'Loop gain magnitude must equal 1, and total loop phase shift must be 0°.'
      }
    ],
    keyPoints: [
      'Oscillators convert DC power into continuous AC waveforms without external input.',
      'Barkhausen Criterion requires loop gain of 1 and 0° phase shift for sustained oscillation.',
      'Wien Bridge oscillators generate pure sinusoidal waves for audio testing.',
      'Quartz crystal oscillators provide ultra-stable clock frequencies for microprocessors.',
    ],
    topicSummary:
      'Mastering oscillators and feedback criteria enables engineers to design reliable signal generators and system clock circuits.',
    practiceQuestions: [
      { question: 'What is the primary function of an oscillator circuit?', answer: 'To generate continuous AC waveforms from a DC power source without external input.', explanation: 'Autonomous signal generation.' },
      { question: 'State the two conditions of the Barkhausen Criterion.', answer: 'Loop gain (Aβ) = 1, and total loop phase shift = 0° (or 360°).', explanation: 'Required for sustained oscillation.' },
      { question: 'What type of feedback is used in oscillator circuits?', answer: 'Positive feedback (in-phase reinforcement).', explanation: 'Sustains signal generation.' },
      { question: 'What oscillator circuit is widely used for generating low-distortion audio sine waves?', answer: 'Wien Bridge oscillator.', explanation: 'RC feedback network.' },
      { question: 'Why are quartz crystal oscillators used in microprocessors?', answer: 'They provide exceptional frequency stability unaffected by temperature.', explanation: 'Piezoelectric mechanical resonance.' },
      { question: 'What waveform does an astable multivibrator produce?', answer: 'Square wave / clock pulses.', explanation: 'Free-running switching between two states.' },
    ],
  },
  {
    id: 'sss-basic-elec-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'Third Term',
    order: 2,
    title: 'Communication Systems & Modulation',
    summary: 'Radio Frequency Spectrum, Amplitude Modulation (AM), Frequency Modulation (FM), Demodulation and Superheterodyne Receivers.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Wireless communication relies on modulating high-frequency radio carrier waves with low-frequency audio or data signals. Without modulation, audio signals would require impractically massive antennas. Understanding Amplitude Modulation (AM) and Frequency Modulation (FM) is key to radio broadcasting and telecommunications.',
    definitions: [
      { term: 'Modulation', meaning: 'The process of varying a high-frequency carrier wave property in accordance with an information message signal.' },
      { term: 'Carrier Wave', meaning: 'A high-frequency sinusoidal waveform transmitted through space to carry information.' },
      { term: 'Amplitude Modulation (AM)', meaning: 'A modulation technique where carrier wave amplitude varies in proportion to the message signal.' },
      { term: 'Frequency Modulation (FM)', meaning: 'A technique where carrier wave frequency varies in proportion to the message signal amplitude.' },
      { term: 'Demodulation', meaning: 'The process of extracting the original message signal from a received modulated radio wave.' },
    ],
    formulas: [
      { label: 'AM Modulated Waveform Expression', expression: 'v(t) = Vc (1 + m·cos(ωm·t)) · cos(ωc·t)', notes: 'm is modulation index, Vc is carrier amplitude.' },
      { label: 'Modulation Index (m)', expression: 'm = (Vmax - Vmin) / (Vmax + Vmin)', notes: 'Ratio of message amplitude to carrier amplitude.' },
    ],
    sections: [
      {
        heading: 'Amplitude Modulation (AM) vs Frequency Modulation (FM)',
        paragraphs: [
          'In Amplitude Modulation (AM), audio signals vary the height (amplitude) of the radio carrier wave. AM is simple to demodulate using envelope detectors, but is susceptible to static noise caused by electrical storms and ignition sparks.',
          'In Frequency Modulation (FM), audio signals vary the instantaneous frequency of the carrier while keeping amplitude constant. FM offers superior audio fidelity and noise immunity, making it the standard for commercial music broadcasting.'
        ]
      },
      {
        heading: 'Superheterodyne Radio Receivers & Demodulation',
        paragraphs: [
          'Modern radio receivers use the superheterodyne architecture, mixing incoming RF signals from the antenna with a local oscillator frequency to produce a fixed Intermediate Frequency (IF) for efficient amplification and filtering.',
          'Demodulation extracts the original audio signal, which is then amplified and fed to speakers.'
        ]
      }
    ],
    typesList: [
      { name: 'Amplitude Modulation (AM)', description: 'Carrier amplitude varies with audio; prone to static noise.', example: 'Medium wave (MW) shortwave broadcasts.' },
      { name: 'Frequency Modulation (FM)', description: 'Carrier frequency varies with audio; static-free high fidelity.', example: 'VHF commercial radio stations (88–108 MHz).' },
      { name: 'Superheterodyne Receivers', description: 'Heterodynes RF signals to an intermediate frequency for stable reception.', example: 'Standard domestic radio receivers.' },
    ],
    characteristics: [
      'AM varies carrier wave amplitude; FM varies carrier frequency.',
      'FM offers superior noise immunity because atmospheric static affects signal amplitude, not frequency.',
      'Superheterodyne receivers mix incoming RF with a local oscillator to produce a fixed IF.',
      'Antenna length is inversely proportional to broadcast frequency.',
    ],
    advantages: [
      'Modulation allows long-distance wireless transmission using practical antenna sizes.',
      'FM broadcasting provides crystal-clear stereophonic audio free from static interference.',
      'Superheterodyne receivers offer exceptional selectivity and sensitivity.',
    ],
    disadvantages: [
      'AM broadcasts are easily disrupted by electrical storms and industrial static noise.',
      'FM requires wider broadcast channel bandwidths than AM.',
      'Multipath signal reflections can cause distortion in mobile radio receivers.',
    ],
    table: {
      title: 'Comparison of AM and FM Radio Broadcasting',
      headers: ['Parameter', 'Amplitude Modulation (AM)', 'Frequency Modulation (FM)'],
      rows: [
        ['Carrier Property Varied', 'Amplitude', 'Frequency'],
        ['Noise Immunity', 'Poor (Static affects amplitude)', 'Excellent (Amplitude limiters remove static)'],
        ['Audio Fidelity', 'Standard (Narrow bandwidth)', 'High Fidelity (Wide stereo bandwidth)'],
        ['Frequency Band', 'Medium Wave (530–1700 kHz)', 'Very High Frequency (88–108 MHz)'],
      ],
    },
    diagram: {
      title: 'AM vs FM Modulated Waveforms',
      ascii:
        '   AM: ──/\___/\___/\── (Amplitude envelope follows audio)\n' +
        '   FM: ──|__|____|__|── (Frequency crowds and spaces with audio)',
      description: 'Comparison of carrier wave variations in Amplitude vs Frequency Modulation.',
    },
    workedExamples: [
      {
        problem: 'An AM waveform has a maximum peak voltage Vmax = 15V and minimum trough voltage Vmin = 5V. Calculate the modulation index (m).',
        steps: [
          'Formula: m = (Vmax - Vmin) / (Vmax + Vmin)',
          'Substitute: Vmax = 15V, Vmin = 5V',
          'Calculation: m = (15 - 5) / (15 + 5) = 10 / 20 = 0.5 (or 50%)'
        ],
        answer: 'Modulation index is **0.5** (50% modulation).'
      },
      {
        problem: 'Why are radio broadcast signals modulated before transmission through space?',
        steps: [
          'Unmodulated audio frequencies (20 Hz to 20 kHz) have extremely long wavelengths requiring impossibly massive antennas.',
          'Modulating audio onto a high-frequency radio carrier wave allows efficient transmission using compact antennas.',
          'Conclusion: Enables practical wireless communication.'
        ],
        answer: 'To allow efficient wireless transmission through space using practical, compact antennas.'
      }
    ],
    keyPoints: [
      'Modulation superimposes low-frequency information onto high-frequency radio carrier waves.',
      'AM varies carrier amplitude; FM varies carrier frequency for static-free audio.',
      'Superheterodyne receivers convert incoming RF to a fixed Intermediate Frequency (IF).',
      'Demodulation extracts the original message signal from received radio waves.',
    ],
    topicSummary:
      'Understanding modulation and radio receivers provides the foundation for wireless broadcasting and telecommunications.',
    practiceQuestions: [
      { question: 'What property of the carrier wave is varied in Amplitude Modulation (AM)?', answer: 'Amplitude.', explanation: 'Carrier height varies with audio signal.' },
      { question: 'Why does FM have superior noise immunity compared to AM?', answer: 'Atmospheric static changes signal amplitude, which FM limiters ignore since information is stored in frequency.', explanation: 'Frequency variations are immune to amplitude spikes.' },
      { question: 'Calculate modulation index (m) if Vmax = 12V and Vmin = 4V.', answer: '0.5 (50%).', explanation: '(12 - 4) / (12 + 4) = 8 / 16 = 0.5.' },
      { question: 'What architecture do modern radio receivers use to process signals at a fixed frequency?', answer: 'Superheterodyne receiver.', explanation: 'Mixes RF with local oscillator to produce IF.' },
      { question: 'What frequency band is allocated to commercial FM radio broadcasting?', answer: 'VHF (88–108 MHz).', explanation: 'Very High Frequency band.' },
      { question: 'What is demodulation?', answer: 'The process of extracting the original message audio signal from a received modulated carrier wave.', explanation: 'Reverse of modulation.' },
    ],
  },
  {
    id: 'sss-basic-elec-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'Third Term',
    order: 3,
    title: 'Microcontrollers & Embedded Systems',
    summary: 'Microcontroller Architecture, Central Processing Unit (CPU), GPIO Pins, Analog-to-Digital Converters (ADC) and Embedded Firmware.',
    readMinutes: 15,
    notes: [],
    introduction:
      'An embedded system is a microprocessor-based computer system designed to perform dedicated functions within a larger mechanical or electrical system. Unlike desktop computers, microcontrollers integrate a CPU, memory, and input/output peripherals on a single silicon chip, powering everything from washing machines to automotive ABS brakes.',
    definitions: [
      { term: 'Microcontroller', meaning: 'A compact integrated circuit designed to govern a specific operation in an embedded system, containing CPU, memory, and I/O.' },
      { term: 'GPIO (General Purpose Input/Output)', meaning: 'Programmable digital pins on a microcontroller configured as inputs (sensors) or outputs (actuators).' },
      { term: 'ADC (Analog-to-Digital Converter)', meaning: 'A peripheral circuit converting continuous analog sensor voltages into discrete digital numbers.' },
      { term: 'Firmware', meaning: 'Permanent software programmed into a microcontroller’s non-volatile flash memory.' },
      { term: 'PWM (Pulse Width Modulation)', meaning: 'A technique for generating simulated analog power by rapidly pulsing a digital output signal.' },
    ],
    formulas: [
      { label: 'ADC Digital Output Resolution', expression: 'Digital Value = Vin / (Vref / 2^n)', notes: 'n is ADC bit resolution (e.g., 10-bit ADC yields 1024 discrete steps).' },
      { label: 'PWM Duty Cycle Formula', expression: 'Duty Cycle (%) = (Ton / (Ton + Toff)) × 100', notes: 'Controls average DC power delivered to motors or LEDs.' },
    ],
    sections: [
      {
        heading: 'Microcontroller Architecture & Peripherals',
        paragraphs: [
          'A microcontroller integrates a CPU core, RAM data memory, Flash program memory, and peripherals like Timers, UART communication ports, and Analog-to-Digital Converters (ADCs) onto a single silicon die.',
          'General Purpose Input/Output (GPIO) pins interface directly with external hardware, reading pushbuttons or driving LED indicator lights.'
        ]
      },
      {
        heading: 'Analog-to-Digital Conversion (ADC) & PWM Control',
        paragraphs: [
          'Because microcontrollers only process digital 1s and 0s, an Analog-to-Digital Converter (ADC) translates variable sensor voltages (like a temperature thermistor) into numeric digital data for processing.',
          'Pulse Width Modulation (PWM) varies the ON time of digital pulses to dim LED brightness or control DC motor speeds efficiently without resistive heating.'
        ]
      }
    ],
    typesList: [
      { name: '8-bit Microcontrollers', description: 'Simple, robust microcontrollers for basic control tasks.', example: 'Classic AVR Atmega328 (Arduino Uno).' },
      { name: '32-bit ARM Cortex', description: 'High-performance microcontrollers for complex processing.', example: 'STM32 and Raspberry Pi Pico RP2040.' },
      { name: 'System-on-Chip (SoC)', description: 'Microcontrollers integrated with Wi-Fi and Bluetooth wireless stacks.', example: 'ESP32 IoT microcontrollers.' },
    ],
    characteristics: [
      'Microcontrollers combine CPU, memory, and peripherals on a single silicon chip.',
      'GPIO pins can be configured programmatically as digital inputs or outputs.',
      'ADCs convert analog sensor voltages into multi-bit digital integers.',
      'PWM controls average power delivery by modulating digital pulse duty cycles.',
    ],
    advantages: [
      'Replaces complex analog circuitry with flexible, updatable embedded firmware.',
      'Compact single-chip design reduces component count and production costs.',
      'Integrated wireless SoCs enable effortless Internet of Things (IoT) connectivity.',
    ],
    disadvantages: [
      'Limited RAM and flash memory compared to full desktop computers.',
      'Debugging embedded firmware requires specialized hardware programmers and serial monitors.',
      'Prone to firmware crashes or watchdog resets if code contains infinite loops or memory leaks.',
    ],
    table: {
      title: 'Microcontroller Peripherals and Their Functions',
      headers: ['Microcontroller Peripheral', 'Primary Function', 'Typical Application'],
      rows: [
        ['GPIO Pins', 'Read digital inputs / drive digital outputs', 'Reading switches, flashing indicator LEDs'],
        ['ADC (Analog-to-Digital)', 'Converts analog voltages to digital numbers', 'Reading temperature sensors, potentiometers'],
        ['PWM (Pulse Width Modulation)', 'Simulates analog output via pulsed digital signals', 'Dimming LEDs, controlling DC motor speed'],
        ['UART / SPI / I2C', 'Serial data communication between chips', 'Interfacing LCD displays, sensor modules'],
      ],
    },
    diagram: {
      title: 'Microcontroller Embedded System Block Diagram',
      ascii:
        '   [Sensors/Inputs] ──► [ ADC / GPIO ] ──► [ CPU Core & Firmware ] ──► [ PWM / GPIO ] ──► [ Actuators ]',
      description: 'Signal flow from physical sensors through microcontroller core to output actuators.',
    },
    workedExamples: [
      {
        problem: 'A 10-bit ADC has a reference voltage Vref = 5.0 V. Calculate the voltage represented by each digital step (quantization step size).',
        steps: [
          'Total steps for 10-bit ADC = 2^10 = 1,024 discrete steps',
          'Step size = Vref / Total steps = 5.0V / 1,024',
          'Calculation: 5.0 / 1,024 ≈ 0.0048828 V ≈ 4.88 mV per step'
        ],
        answer: 'Each digital step represents approximately **4.88 mV**.'
      },
      {
        problem: 'Calculate the PWM duty cycle if a digital pulse remains ON for 3 milliseconds and OFF for 7 milliseconds.',
        steps: [
          'Formula: Duty Cycle (%) = (Ton / (Ton + Toff)) × 100',
          'Substitute: Ton = 3 ms, Toff = 7 ms (Total period = 10 ms)',
          'Calculation: (3 / 10) × 100 = 30%'
        ],
        answer: 'PWM duty cycle is **30%**.'
      }
    ],
    keyPoints: [
      'Microcontrollers integrate a CPU, memory, and I/O peripherals on a single silicon chip.',
      'GPIO pins interface with switches and actuators under firmware control.',
      'ADCs convert analog sensor voltages into digital numbers for processing.',
      'PWM varies digital pulse duty cycles to control motor speeds and LED brightness.',
    ],
    topicSummary:
      'Microcontrollers and embedded systems form the intelligent core of modern automation, robotics, and smart appliances.',
    practiceQuestions: [
      { question: 'What components are integrated onto a single microcontroller chip?', answer: 'CPU core, RAM, Flash memory, and I/O peripherals.', explanation: 'Complete single-chip computer.' },
      { question: 'What does ADC stand for in microcontroller systems?', answer: 'Analog-to-Digital Converter.', explanation: 'Converts analog voltages to digital numbers.' },
      { question: 'Calculate voltage step size for an 8-bit ADC with Vref = 5V.', answer: '19.53 mV.', explanation: '5V / 256 steps = 0.01953 V.' },
      { question: 'What technique uses rapid digital pulses to control simulated analog power?', answer: 'PWM (Pulse Width Modulation).', explanation: 'Modulates pulse duty cycle.' },
      { question: 'What is permanent software programmed into microcontroller flash memory called?', answer: 'Firmware.', explanation: 'Embedded executable code.' },
      { question: 'What peripheral allows microcontrollers to communicate serially with external chips?', answer: 'UART, SPI, or I2C communication interfaces.', explanation: 'Synchronous and asynchronous serial buses.' },
    ],
  },
  {
    id: 'sss-basic-elec-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'Third Term',
    order: 4,
    title: 'Printed Circuit Boards (PCBs) & Soldering',
    summary: 'PCB Design, Copper Clad Laminates, Etching, Through-Hole vs Surface Mount Technology (SMT), Soldering Flux and Desoldering.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Printed Circuit Boards (PCBs) provide the mechanical support and electrical copper interconnections required to build reliable electronic circuits without messy wiring. Mastering soldering techniques ensures strong, low-resistance electrical joints between component leads and copper tracks.',
    definitions: [
      { term: 'PCB (Printed Circuit Board)', meaning: 'A board mechanically supporting and electrically connecting electronic components using conductive copper tracks.' },
      { term: 'Soldering', meaning: 'The process of joining metal electronic components using a molten tin-lead or lead-free alloy solder.' },
      { term: 'Flux', meaning: 'A chemical cleaning agent applied during soldering to remove metal oxides and promote wetting.' },
      { term: 'SMT (Surface Mount Technology)', meaning: 'A method where components are soldered directly onto the surface of a PCB rather than through holes.' },
      { term: 'Etching', meaning: 'The chemical removal of unwanted exposed copper from a PCB laminate using ferric chloride.' },
    ],
    formulas: [
      { label: 'Solder Alloy Composition (Standard Sn63/Pb37)', expression: '63% Tin (Sn) / 37% Lead (Pb) - Eutectic Alloy', notes: 'Melts instantly at exact temperature of 183°C without a plastic slushy phase.' },
      { label: 'Trace Current Capacity Estimation', expression: 'Trace Width ∝ Maximum Current (e.g., 1 oz copper trace ~1mm wide carries ~1A)', notes: 'Prevents copper traces from overheating.' },
    ],
    sections: [
      {
        heading: 'PCB Fabrication, Copper Clad Laminates & Etching',
        paragraphs: [
          'A PCB consists of a non-conductive fiberglass-epoxy substrate (FR4) laminated with a thin layer of copper foil. Circuit layouts are transferred onto the copper via photographic or laser toner transfer methods.',
          'Unwanted copper is dissolved away by chemical etching solutions (such as ferric chloride), leaving behind the precise conductive tracks connecting circuit nodes.'
        ]
      },
      {
        heading: 'Soldering Techniques, Flux & Thermal Management',
        paragraphs: [
          'Successful soldering requires heating both the copper pad and component lead simultaneously with a soldering iron tip (set to ~350°C), then feeding rosin-core solder until it flows smoothly into a shiny concave fillet.',
          'Rosin flux cleans microscopic metal oxides from joint surfaces. Avoid "cold solder joints" (dull, grainy joints caused by moving components while cooling) which introduce high electrical resistance.'
        ]
      }
    ],
    typesList: [
      { name: 'Through-Hole Technology (THT)', description: 'Components with wire leads inserted through drilled PCB holes.', example: 'Resistors, capacitors, and DIP IC sockets.' },
      { name: 'Surface Mount Technology (SMT)', description: 'Miniature flat components soldered directly onto PCB pads.', example: 'Modern smartphone and computer motherboards.' },
      { name: 'Single-Sided vs Double-Sided PCBs', description: 'Copper tracks on one or both sides of the fiberglass board.', example: 'Basic power supplies versus complex motherboards.' },
    ],
    characteristics: [
      'Solder eutectic alloy (Sn63/Pb37) melts instantly at 183°C.',
      'Rosin flux removes metal oxides to ensure clean, reliable metallurgical bonding.',
      'Through-hole components feature wire leads passing through drilled copper-plated holes.',
      'SMT components allow high-density compact board assembly.',
    ],
    advantages: [
      'Eliminates loose wiring errors, providing rugged mechanical and electrical reliability.',
      'Enables mass production of electronic devices via automated pick-and-place and wave soldering.',
      'Compact size and lightweight PCB construction.',
    ],
    disadvantages: [
      'Chemical etchants like ferric chloride are corrosive and hazardous if mishandled.',
      'De-soldering multi-pin integrated circuits requires specialized desoldering pumps or hot air stations.',
      'PCB layout mistakes require tedious trace cutting and jumper wire repairs.',
    ],
    table: {
      title: 'Soldering Defects and Troubleshooting',
      headers: ['Soldering Defect', 'Visual Appearance', 'Root Cause', 'Corrective Action'],
      rows: [
        ['Cold Solder Joint', 'Dull, grainy, rough texture', 'Component moved while solder cooled / insufficient heat', 'Reheat joint with iron and fresh flux until shiny'],
        ['Solder Bridge', 'Excess solder shorting two adjacent pins', 'Too much solder applied / iron tip too wide', 'Remove excess solder using copper desoldering braid'],
        ['Dry Joint', 'Solder ball formed without wetting pad', 'Oxidized pad or component lead / lack of flux', 'Clean pad with sandpaper/flux, then resolder'],
        ['Insufficient Solder', 'Incomplete concave fillet around lead', 'Insufficient solder wire fed or low iron temperature', 'Apply fresh solder and heat until smooth fillet forms'],
      ],
    },
    diagram: {
      title: 'Proper Soldering Iron Angle and Component Joint',
      ascii:
        '   Soldering Iron Tip (350°C) ──┐\n' +
        '                              ▼\n' +
        '       [Component Lead] ──\\___╱___/── [Copper Pad on FR4 Board]\n' +
        '                        Shiny Concave Solder Fillet',
      description: 'Correct thermal transfer positioning touching both lead and copper pad simultaneously.',
    },
    workedExamples: [
      {
        problem: 'What is the melting temperature of standard eutectic 63/37 tin-lead solder alloy?',
        steps: [
          'Eutectic 63/37 solder transitions directly from solid to liquid at a precise fixed temperature without passing through a slushy plastic phase.',
          'Exact melting point: 183°C (361°F).'
        ],
        answer: '183°C (361°F).'
      },
      {
        problem: 'Why is rosin flux essential during electronic soldering?',
        steps: [
          'Metal surfaces exposed to air form microscopic oxide layers that prevent molten solder from bonding.',
          'Rosin flux chemically cleans away these metal oxides when heated, allowing solder to wet and bond to copper tracks.',
          'Conclusion: Ensures low-resistance, reliable metallurgical joints.'
        ],
        answer: 'To remove metal oxides from joint surfaces and promote clean solder wetting.'
      }
    ],
    keyPoints: [
      'PCBs provide mechanical support and copper electrical interconnections for electronic circuits.',
      'Soldering joins metal components using molten solder alloy (eutectic 63/37 tin-lead at 183°C).',
      'Rosin flux cleans metal oxides and promotes clean solder wetting.',
      'Avoid cold solder joints by keeping components stationary while solder solidifies into a shiny fillet.',
    ],
    topicSummary:
      'Mastering PCB fabrication and soldering techniques ensures reliable, professional electronic circuit assembly.',
    practiceQuestions: [
      { question: 'What is the melting temperature of eutectic 63/37 solder?', answer: '183°C (361°F).', explanation: 'Eutectic alloy melts instantly at fixed temperature.' },
      { question: 'What is the purpose of rosin flux in solder wire?', answer: 'To remove metal oxides from component leads and copper pads, promoting clean solder wetting.', explanation: 'Chemical cleaning agent.' },
      { question: 'What causes a dull, grainy "cold solder joint"?', answer: 'The component moved while the solder was cooling, or insufficient heat was applied.', explanation: 'Disturbed metallurgical crystal formation.' },
      { question: 'What chemical solution is commonly used to etch copper from PCB laminates?', answer: 'Ferric chloride (FeCl3).', explanation: 'Dissolves exposed copper tracks.' },
      { question: 'What does SMT stand for in modern electronics manufacturing?', answer: 'Surface Mount Technology.', explanation: 'Components soldered directly onto PCB pads.' },
      { question: 'How should a soldering iron tip be positioned on a joint?', answer: 'Touching both the component lead and the copper pad simultaneously for optimal heat transfer.', explanation: 'Thermal bridging.' },
    ],
  },
  {
    id: 'sss-basic-elec-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'Third Term',
    order: 5,
    title: 'Electrical Safety, Earthing & Protection',
    summary: 'Electrical Shock Hazards, Body Resistance, Fuses, Circuit Breakers (MCBs), Earth Leakage Circuit Breakers (ELCB/GFCI) and Earthing.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Electricity is a powerful servant but a lethal master. Currents as small as 50 mA passing through the human heart can cause fatal ventricular fibrillation. Implementing rigorous safety standards, earthing systems, fuses, and circuit breakers protects human operators and prevents electrical fires.',
    definitions: [
      { term: 'Electric Shock', meaning: 'The physiological reaction and pathological damage caused by electric current passing through the human body.' },
      { term: 'Earthing (Grounding)', meaning: 'Connecting non-current-carrying metal parts of electrical equipment safely to the general mass of the earth.' },
      { term: 'Fuse', meaning: 'A sacrificial safety device containing a thin wire that melts and breaks the circuit when current exceeds safe limits.' },
      { term: 'MCB (Miniature Circuit Breaker)', meaning: 'An electromagnetic or bimeric switch that automatically trips and opens a circuit during overload or short-circuit.' },
      { term: 'GFCI / ELCB', meaning: 'A safety device that detects imbalance between live and neutral currents, tripping instantly to prevent electrocution.' },
    ],
    formulas: [
      { label: 'Ohm’s Law Shock Current Calculation', expression: 'I_shock = V_mains / R_body', notes: 'Human body dry skin resistance ~100 kΩ; wet skin drops to ~1 kΩ.' },
      { label: 'Fuse Rating Selection', expression: 'Fuse Current ≥ Normal Load Current × 1.25', notes: 'Prevents nuisance blowing while ensuring short-circuit protection.' },
    ],
    sections: [
      {
        heading: 'Physiological Effects of Electric Shock & Body Resistance',
        paragraphs: [
          'Human body electrical resistance varies from 100 kΩ with dry skin down to 1 kΩ or less when wet or sweating. According to Ohm’s Law, touching 230V AC with wet skin drives 230 mA through the body—far exceeding the 50 mA threshold for fatal cardiac arrest.',
          'Safety precautions dictate never touching live terminals with bare hands, wearing insulated rubber boots, and working with one hand behind your back to prevent current crossing the chest cavity.'
        ]
      },
      {
        heading: 'Protective Devices: Fuses, MCBs and Earth Leakage Breakers',
        paragraphs: [
          'Fuses provide sacrificial overcurrent protection; when current exceeds the rating, the internal wire melts instantly, cutting power. Unlike fuses which must be replaced, Miniature Circuit Breakers (MCBs) use bimetallic strips and magnetic coils to trip open automatically and can be reset.',
          'Earth Leakage Circuit Breakers (ELCBs or GFCIs) monitor live and neutral current balance, tripping within milliseconds if current leaks to earth, protecting users against electrocution.'
        ]
      }
    ],
    typesList: [
      { name: 'Cartridge Fuses', description: 'Sacrificial glass or ceramic tubes protecting household and electronic appliances.', example: '3A and 13A fuses in UK mains plugs.' },
      { name: 'Miniature Circuit Breakers (MCBs)', description: 'Resettable electromagnetic switches protecting building wiring.', example: 'Distribution board circuit breakers.' },
      { name: 'GFCI / ELCB Earth Leakage Breakers', description: 'Differential current sensors preventing fatal electric shock.', example: 'Bathroom and kitchen electrical socket protection.' },
    ],
    characteristics: [
      'Currents exceeding 50 mA passing through the heart cause fatal ventricular fibrillation.',
      'Earthing directs fault currents safely into the earth, tripping protective breakers.',
      'Fuses are sacrificial components requiring physical replacement after blowing.',
      'MCBs provide both thermal overload and magnetic short-circuit protection.',
    ],
    advantages: [
      'Protects human operators from fatal electrocution and equipment from destruction.',
      'Prevents electrical fires caused by overheated short-circuit wiring.',
      'Resettable circuit breakers restore power rapidly after fault clearance.',
    ],
    disadvantages: [
      'Fuses blow unexpectedly during normal power surges if improperly rated.',
      'Poor earthing installations render earth leakage breakers ineffective.',
      'Working on live electrical installations presents constant electrocution risks.',
    ],
    table: {
      title: 'Physiological Effects of AC Electric Current on Humans',
      headers: ['Current Magnitude (mA)', 'Physiological Effect on Human Body'],
      rows: [
        ['1 mA - 5 mA', 'Threshold of perception; faint tingling sensation'],
        ['10 mA - 20 mA', 'Muscle contraction; "let-go" threshold exceeded (cannot release grip)'],
        ['50 mA - 100 mA', 'Ventricular fibrillation of the heart; potentially fatal'],
        ['> 1,000 mA (1 A)', 'Severe cardiac arrest, severe internal organ burns, and unconsciousness'],
      ],
    },
    diagram: {
      title: 'Household Earthing and GFCI Protection Loop',
      ascii:
        '   Live (L) ──┬──► [ Appliance Load ] ──► Neutral (N)\n' +
        '              │\n' +
        '   Earth (E) ──┴──► [ Metal Chassis to Earth Copper Rod ]',
      description: 'Chassis earthing diverting fault currents safely to earth rod.',
    },
    workedExamples: [
      {
        problem: 'A human with wet skin has a body resistance of 1,200 Ω. If they accidentally touch a 230V AC live wire, calculate the shock current passing through their body.',
        steps: [
          'Formula: I = V / R',
          'Substitute: V = 230V, R = 1,200 Ω',
          'Calculation: I = 230 / 1,200 = 0.1916 A ≈ 191.6 mA'
        ],
        answer: 'Shock current is **191.6 mA** (fatal ventricular fibrillation threshold).'
      },
      {
        problem: 'Why must an appliance metal chassis be connected to an earth wire?',
        steps: [
          'If a loose live wire touches the metal chassis inside an unearthered appliance, the entire outer casing becomes live at 230V.',
          'If a user touches it, current flows through their body to earth.',
          'With proper earthing, the fault current flows instantly to earth via the low-resistance wire, blowing the fuse or tripping the MCB instantly.'
        ],
        answer: 'To blow the fuse or trip the breaker instantly during a fault, preventing the metal chassis from becoming dangerously live.'
      }
    ],
    keyPoints: [
      'Currents exceeding 50 mA through the heart cause fatal ventricular fibrillation.',
      'Earthing connects metal appliance frames to the ground, diverting fault currents safely.',
      'Fuses provide sacrificial overcurrent protection by melting during overloads.',
      'GFCIs/ELCBs detect current imbalances and trip within milliseconds to prevent electrocution.',
    ],
    topicSummary:
      'Rigorous electrical safety practices, earthing, fuses, and circuit breakers are mandatory to protect human life and property.',
    practiceQuestions: [
      { question: 'What current magnitude through the human body is generally considered the threshold for fatal ventricular fibrillation?', answer: '50 mA to 100 mA.', explanation: 'Disrupts normal heart electrical rhythm.' },
      { question: 'What is the purpose of connecting an appliance metal chassis to earth?', answer: 'To blow the fuse or trip the breaker during a fault, preventing the casing from becoming live.', explanation: 'Provides a safe low-resistance fault path.' },
      { question: 'What is the difference between a fuse and a Miniature Circuit Breaker (MCB)?', answer: 'Fuses are sacrificial and must be replaced after blowing; MCBs are resettable switches.', explanation: 'Electromechanical resettable trip mechanism.' },
      { question: 'What does a GFCI (Ground Fault Circuit Interrupter) monitor?', answer: 'Balance between live and neutral currents.', explanation: 'Trips if current leaks to earth.' },
      { question: 'Why does wet skin increase electric shock danger?', answer: 'Moisture drastically lowers human body electrical resistance, increasing shock current (I = V/R).', explanation: 'Salt water conducts electricity easily.' },
      { question: 'How should a voltmeter be handled when testing electrical safety?', answer: 'Ensure test lead insulation is rated for the voltage and never touch metal probe tips.', explanation: 'Prevents accidental hand contact with live pins.' },
    ],
  },
  {
    id: 'sss-basic-elec-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'Third Term',
    order: 6,
    title: 'Renewable Energy & Solar Power Systems',
    summary: 'Photovoltaic (PV) Cells, Solar Panels, Inverters, Charge Controllers, Deep Cycle Batteries and Off-Grid Solar Systems.',
    readMinutes: 15,
    notes: [],
    introduction:
      'With unreliable electrical grids and rising fossil fuel costs, renewable energy systems—particularly photovoltaic (PV) solar power—have become vital across Nigeria and the tropics. Solar systems convert sunlight directly into DC electricity, storing it in batteries and converting it to AC via inverters for household use.',
    definitions: [
      { term: 'Photovoltaic (PV) Cell', meaning: 'A semiconductor diode that converts sunlight photons directly into DC electricity via the photoelectric effect.' },
      { term: 'Solar Charge Controller', meaning: 'An electronic device regulating voltage and current from solar panels to prevent battery overcharging.' },
      { term: 'Solar Inverter', meaning: 'An electronic power device converting DC electricity from solar panels and batteries into 230V AC mains power.' },
      { term: 'Deep Cycle Battery', meaning: 'A specialized rechargeable battery designed to be discharged regularly down to low state-of-charge without damage.' },
      { term: 'MPPT (Maximum Power Point Tracking)', meaning: 'An electronic DC-DC converter optimizing solar panel operating voltage for maximum power harvest.' },
    ],
    formulas: [
      { label: 'Daily Solar Energy Yield', expression: 'Energy (Wh) = Panel Wattage (W) × Peak Sun Hours (h) × Efficiency Factor (0.75)', notes: 'Accounts for thermal and inverter system losses.' },
      { label: 'Battery Capacity Sizing', expression: 'Capacity (Ah) = (Daily Energy Load (Wh) × Days Autonomy) / (System Voltage (V) × Depth of Discharge)', notes: 'Determines required battery bank size.' },
    ],
    sections: [
      {
        heading: 'Photovoltaic Cells & Solar Panel Operation',
        paragraphs: [
          'Photovoltaic solar cells are made of silicon semiconductors. When sunlight photons strike the P-N junction, their energy liberates free electrons, generating a DC voltage and current (photovoltaic effect).',
          'Solar panels connect multiple PV cells in series and parallel to deliver higher voltages and currents. Maximum Power Point Tracking (MPPT) charge controllers continuously adjust operating voltage to extract peak wattage regardless of sunlight angle.'
        ]
      },
      {
        heading: 'Solar Balance of System: Inverters and Battery Banks',
        paragraphs: [
          'An off-grid solar installation requires three core components: solar panels (generation), a charge controller and deep cycle battery bank (storage), and a solar inverter (conversion to 230V AC).',
          'Deep cycle batteries (Lithium-ion or Lead-Acid AGM) store energy for nighttime use, while inverters invert DC battery power into clean 230V AC sine waves for household appliances.'
        ]
      }
    ],
    typesList: [
      { name: 'Monocrystalline Solar Panels', description: 'High-efficiency solar panels cut from single-crystal silicon ingots.', example: 'Premium rooftop residential solar installations.' },
      { name: 'PWM vs MPPT Charge Controllers', description: 'Simple switch controllers versus high-efficiency DC-DC tracking chargers.', example: 'MPPT controllers yielding 30% more solar harvest.' },
      { name: 'Lithium-Ion Deep Cycle Batteries', description: 'High-energy-density long-lifespan rechargeable energy storage.', example: 'Modern solar inverter battery banks.' },
    ],
    characteristics: [
      'Photovoltaic cells generate DC electricity via the photoelectric effect when exposed to sunlight.',
      'Solar charge controllers protect battery banks from overcharging and deep discharge.',
      'Inverters convert DC battery power into 230V AC household mains voltage.',
      'MPPT charge controllers optimize panel voltage to harvest maximum available solar energy.',
    ],
    advantages: [
      'Provides reliable independent power in regions with unstable electrical grids.',
      'Clean renewable energy with zero fuel costs and minimal ongoing maintenance.',
      'Scalable from small portable home kits to massive commercial solar farms.',
    ],
    disadvantages: [
      'High initial capital investment for solar panels, lithium batteries, and quality inverters.',
      'Energy generation drops significantly during cloudy weather, rainy seasons, and nighttime.',
      'Lead-acid batteries require periodic maintenance and have limited operational lifespans.',
    ],
    table: {
      title: 'Solar Power System Components and Functions',
      headers: ['System Component', 'Primary Function', 'Key Specification'],
      rows: [
        ['Solar Panels (PV)', 'Converts sunlight into DC electricity', 'Rated in Watts (e.g., 400W monocrystalline)'],
        ['Charge Controller', 'Regulates charging to protect batteries', 'Rated in Amps (e.g., 60A MPPT controller)'],
        ['Battery Bank', 'Stores electrical energy for nighttime use', 'Rated in Amp-hours and Volts (e.g., 200Ah 24V)'],
        ['Solar Inverter', 'Converts DC battery power to 230V AC', 'Rated in Watts/kVA (e.g., 3kVA pure sine wave)'],
      ],
    },
    diagram: {
      title: 'Off-Grid Solar Power System Layout',
      ascii:
        '   [Solar Panels] ──► [MPPT Charge Controller] ──┬──► [Deep Cycle Battery Bank]\n' +
        '                                               │\n' +
        '                                               └──► [Inverter] ──► [230V AC Home Loads]',
      description: 'Power flow from solar panels through charge controller, battery bank, and inverter.',
    },
    workedExamples: [
      {
        problem: 'A solar installation has four 300W solar panels operating for an average of 5 peak sun hours per day. Assuming an overall system efficiency of 75% (0.75), calculate the daily energy yield in watt-hours (Wh).',
        steps: [
          'Total panel wattage = 4 × 300W = 1,200 W',
          'Formula: Daily Energy = Total Wattage × Peak Sun Hours × Efficiency',
          'Calculation: 1,200 W × 5 hours × 0.75 = 4,500 Wh (4.5 kWh per day)'
        ],
        answer: 'Daily energy yield is **4,500 Wh** (4.5 kWh).'
      },
      {
        problem: 'Why is an MPPT charge controller more efficient than a basic PWM controller?',
        steps: [
          'PWM controllers simply clamp panel voltage down to match battery voltage, wasting surplus voltage wattage.',
          'MPPT (Maximum Power Point Tracking) converters dynamically adjust voltage and current to harvest the absolute peak wattage point from the panels.',
          'Result: MPPT yields up to 20% to 30% more energy harvest from the same panels.'
        ],
        answer: 'MPPT dynamically matches voltage and current to harvest peak panel wattage, yielding up to 30% more energy.'
      }
    ],
    keyPoints: [
      'Photovoltaic cells convert sunlight into DC electricity via the photoelectric effect.',
      'Solar charge controllers regulate panel voltage to protect batteries from overcharging.',
      'Inverters convert DC battery storage into 230V AC household mains power.',
      'MPPT charge controllers maximize energy harvest compared to basic PWM controllers.',
    ],
    topicSummary:
      'Understanding solar power systems enables technicians to design reliable renewable energy installations for homes and businesses.',
    practiceQuestions: [
      { question: 'What effect converts sunlight into DC electricity in solar cells?', answer: 'Photoelectric effect.', explanation: 'Photons liberate free electrons in silicon semiconductor.' },
      { question: 'What is the primary function of a solar charge controller?', answer: 'To regulate voltage and current from solar panels, protecting batteries from overcharging.', explanation: 'Prevents battery boiling and damage.' },
      { question: 'Calculate daily energy yield for a 2,000W solar array operating for 4 peak sun hours at 75% efficiency.', answer: '6,000 Wh (6 kWh).', explanation: '2,000 × 4 × 0.75 = 6,000 Wh.' },
      { question: 'What device converts DC battery power into 230V AC household electricity?', answer: 'Solar inverter.', explanation: 'Inverts DC to AC mains.' },
      { question: 'Why is an MPPT charge controller preferred over PWM?', answer: 'It dynamically tracks peak power voltage, yielding up to 30% more energy harvest.', explanation: 'Higher conversion efficiency.' },
      { question: 'What battery type is most commonly used in modern high-performance solar installations?', answer: 'Lithium-ion (LiFePO4) deep cycle batteries.', explanation: 'High energy density and long lifespan.' },
    ],
  },
  {
    id: 'sss-basic-elec-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'Third Term',
    order: 7,
    title: 'Troubleshooting and Circuit Diagnostics',
    summary: 'Systematic Troubleshooting, Continuity Testing, Half-Split Method, Component Testing and Diagnostic Flowcharts.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Troubleshooting is the methodical process of identifying, isolating, and correcting faults in electronic equipment. Rather than guessing and replacing random parts, professional technicians apply logical diagnostic methodologies—such as visual inspection, voltage tracing, and the half-split method—to locate faults efficiently.',
    definitions: [
      { term: 'Troubleshooting', meaning: 'A logical, systematic search for the source of a problem in an electronic or electrical system.' },
      { term: 'Continuity Test', meaning: 'A quick check using an ohmmeter to verify whether an electrical circuit path is complete (zero resistance).' },
      { term: 'Half-Split Method', meaning: 'A diagnostic strategy testing the midpoint of a circuit to determine which half contains the fault.' },
      { term: 'Open-Circuit Fault', meaning: 'A break in a circuit path stopping current flow completely (infinite resistance).' },
      { term: 'Short-Circuit Fault', meaning: 'An unintended low-resistance connection bypassing circuit loads, causing excessive current.' },
    ],
    formulas: [
      { label: 'Diagnostic Step Efficiency', expression: 'Remaining Fault Space = Total Circuit Blocks / 2^n', notes: 'Half-split method halves troubleshooting search space with every test n.' },
      { label: 'Ohm’s Law Fault Tracing', expression: 'Abnormal Voltage Drop ∝ Defective Component Resistance', notes: 'Voltage testing reveals open or shorted components instantly.' },
    ],
    sections: [
      {
        heading: 'Systematic Troubleshooting Methodologies & Half-Split Method',
        paragraphs: [
          'Effective troubleshooting starts with gathering symptoms: ask what the device does or does not do. Perform a thorough visual inspection looking for burnt resistors, bulging electrolytic capacitors, loose connectors, or fractured solder joints.',
          'For linear circuits with sequential stages, use the Half-Split Method: test the midpoint of the signal path. If the midpoint signal is correct, the fault lies in the second half; if incorrect, the fault lies in the first half, cutting diagnostic search time in half.'
        ]
      },
      {
        heading: 'Component Testing: Diodes, Transistors and Fuses',
        paragraphs: [
          'Use a digital multimeter in diode test mode to check P-N junctions: a good diode reads ~0.7V forward and infinite reverse. Transistors can be tested similarly by checking base-emitter and base-collector diode junctions.',
          'Check fuses for continuity: a healthy fuse reads 0 Ω; a blown fuse reads infinite resistance (OL).'
        ]
      }
    ],
    typesList: [
      { name: 'Visual Inspection', description: 'Checking for burnt components, leaks, and broken solder joints.', example: 'Spotting a swollen electrolytic capacitor.' },
      { name: 'Voltage Tracing', description: 'Measuring node voltages comparing against schematic expected values.', example: 'Tracing power supply rails from transformer to regulator.' },
      { name: 'Half-Split Method', description: 'Testing circuit midpoints to isolate faulty stages rapidly.', example: 'Isolating audio amplifier stages.' },
    ],
    characteristics: [
      'Open-circuit faults exhibit infinite resistance (OL) and zero current flow.',
      'Short-circuit faults exhibit near-zero resistance, causing blown fuses or tripped breakers.',
      'Continuity testing verifies complete conductive paths using ohmmeter beepers.',
      'Systematic troubleshooting prevents random guess-and-replace component swapping.',
    ],
    advantages: [
      'Reduces diagnostic repair time and prevents unnecessary component replacement.',
      'Ensures accurate fault isolation in complex multi-stage circuits.',
      'Builds technician competence and diagnostic confidence.',
    ],
    disadvantages: [
      'Intermittent thermal faults can be difficult to replicate during bench testing.',
      'Complex microcontrolled systems require specialized diagnostic oscilloscopes and logic analyzers.',
      'Lack of complete schematic diagrams can complicate industrial troubleshooting.',
    ],
    table: {
      title: 'Common Circuit Faults, Symptoms and Diagnostic Tests',
      headers: ['Fault Type', 'Circuit Symptom', 'DMM Test Reading', 'Likely Cause'],
      rows: [
        ['Open-Circuit', 'Device completely dead, zero current', 'Infinite resistance (OL)', 'Broken wire, blown fuse, dry solder joint'],
        ['Short-Circuit', 'Fuse blows instantly, excessive heat', 'Near-zero resistance (0 Ω)', 'Shorting copper trace, failed semiconductor breakdown'],
        ['Leaky Capacitor', 'Excessive power supply ripple, hum', 'Low DC resistance reading', 'Internal dielectric breakdown in electrolytic capacitor'],
        ['Failed Diode', 'AC power supply dead or blowing fuse', '0V across output / Shorted diode', 'Diode punch-through due to voltage surge'],
      ],
    },
    diagram: {
      title: 'Half-Split Troubleshooting Decision Flowchart',
      ascii:
        '   [Input Stage] ──► [Stage 2 (Midpoint)] ──► [Output Stage]\n' +
        '                          │\n' +
        '                Test here first! (If OK, fault is right; if bad, fault is left)',
      description: 'Half-split diagnostic testing strategy dividing troubleshooting search space in half.',
    },
    workedExamples: [
      {
        problem: 'A power supply fuse blows instantly every time it is replaced. What type of fault is indicated, and how should it be investigated?',
        steps: [
          'Blown fuses instantly upon replacement indicate a severe short-circuit fault drawing excessive current.',
          'Investigation: Use a DMM ohmmeter to check resistance across power supply rails while unpowered.',
          'A reading of 0 Ω indicates a shorted rectifier diode or low-impedance shorted component.'
        ],
        answer: 'Indicates a short-circuit fault; check for shorted diodes or bridge rectifiers using a DMM ohmmeter.'
      },
      {
        problem: 'A technician tests a fuse with a digital multimeter in continuity mode. The meter beeps and displays 0.2 Ω. Is the fuse good or blown?',
        steps: [
          'Continuity beeper and low resistance (near 0 Ω) indicate an unbroken conductive path.',
          'Conclusion: The fuse element is intact and healthy.'
        ],
        answer: 'The fuse is **good** (intact conductive element).'
      }
    ],
    keyPoints: [
      'Troubleshooting is a logical, systematic search for the source of equipment faults.',
      'Open-circuit faults show infinite resistance; short-circuits show near-zero resistance.',
      'The Half-Split Method tests circuit midpoints to isolate faulty stages rapidly.',
      'Always perform visual inspections and safety checks before powering up suspect equipment.',
    ],
    topicSummary:
      'Mastering systematic troubleshooting methodologies and DMM testing ensures fast, accurate repair of electronic equipment.',
    practiceQuestions: [
      { question: 'What is an open-circuit fault?', answer: 'A break in the conductive path stopping current flow completely (infinite resistance).', explanation: 'Broken wire or blown fuse.' },
      { question: 'What resistance reading indicates a short-circuit fault?', answer: 'Near-zero resistance (0 Ω).', explanation: 'Bypasses normal load impedance.' },
      { question: 'What is the Half-Split troubleshooting method?', answer: 'Testing the midpoint of a sequential circuit to determine which half contains the fault.', explanation: 'Cuts search space in half.' },
      { question: 'How does a healthy fuse read on a DMM continuity test?', answer: 'Near 0 Ω (continuous beeper).', explanation: 'Unbroken conductive element.' },
      { question: 'What should be checked first before powering up suspect faulty electronic equipment?', answer: 'Thorough visual inspection for burnt parts, swollen capacitors, or loose wires.', explanation: 'Catches obvious physical damage.' },
      { question: 'How is a P-N junction diode tested with a DMM in diode mode?', answer: 'Checks for ~0.7V forward drop and infinite reverse resistance.', explanation: 'Verifies one-way rectification.' },
    ],
  },
  {
    id: 'sss-basic-elec-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-basic-elec',
    term: 'Third Term',
    order: 8,
    title: 'Project Design & Final Integration',
    summary: 'Electronic Project Lifecycle, Schematic Capture, Prototype Breadboarding, PCB Prototyping and Enclosure Integration.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Designing a complete electronic project from concept to finished product brings together all theoretical and practical skills learned in Basic Electronics. Whether building a regulated power supply, an automated solar tracker, or a digital thermometer, following a disciplined engineering design lifecycle ensures project success.',
    definitions: [
      { term: 'Prototyping', meaning: 'Building an initial working model of an electronic circuit to test design concepts and functionality.' },
      { term: 'Breadboard', meaning: 'A reusable solderless construction base used for prototyping electronic circuits.' },
      { term: 'Schematic Capture', meaning: 'Drawing a circuit diagram using electronic design automation (EDA) software.' },
      { term: 'Enclosure Integration', meaning: 'Mounting a finished PCB and power supply securely inside a protective physical housing.' },
      { term: 'Design Lifecycle', meaning: 'The systematic stages of a project: specification, schematic, breadboard prototype, PCB layout, assembly, and testing.' },
    ],
    formulas: [
      { label: 'Total Project Cost Estimation', expression: 'Total Cost = Component BOM Cost + PCB Fabrication + Enclosure + Labor', notes: 'Bill of Materials (BOM) budgeting.' },
      { label: 'Thermal Dissipation Limit', expression: 'T_junction = T_ambient + (Power Dissipated × Thermal Resistance)', notes: 'Ensures heat sinks are sized correctly.' },
    ],
    sections: [
      {
        heading: 'The Electronic Project Design Lifecycle',
        paragraphs: [
          'Every successful electronic project follows a structured engineering lifecycle: (1) Defining functional specifications and requirements; (2) Designing circuit schematics; (3) Assembling and testing a temporary prototype on a solderless breadboard; (4) Designing a printed circuit board (PCB) layout; (5) Soldering components onto the etched PCB; and (6) Final enclosure integration and quality testing.',
          'Skipping breadboard prototyping often leads to costly PCB redesigns due to oversight in component connections or voltage ratings.'
        ]
      },
      {
        heading: 'Prototyping, Enclosure Integration & Testing',
        paragraphs: [
          'Solderless breadboards allow rapid connection of resistors, ICs, and jumper wires for testing circuit behavior and tweaking resistor values before permanent assembly.',
          'Once functional, transfer the circuit to a permanent PCB, house it in an insulated plastic or metal enclosure with proper strain relief on power cords, and perform final stress testing.'
        ]
      }
    ],
    typesList: [
      { name: 'Solderless Breadboard Prototyping', description: 'Temporary plug-in circuit assembly for testing.', example: 'Initial Arduino and op-amp test setups.' },
      { name: 'PCB Prototyping', description: 'Etched or manufactured copper board for permanent assembly.', example: 'Final soldered circuit boards.' },
      { name: 'Enclosure Integration', description: 'Housing electronics securely with switches, displays, and connectors.', example: 'Bench power supply desktop boxes.' },
    ],
    characteristics: [
      'Solderless breadboards use internal spring clips connected in rows for rapid jumper wire insertion.',
      'Bill of Materials (BOM) lists every component part number, quantity, and package type required.',
      'Enclosures protect user operators from high voltages and provide mechanical ruggedness.',
      'Comprehensive final testing verifies compliance with original design specifications.',
    ],
    advantages: [
      'Structured project lifecycles ensure reliable, professional finished electronic products.',
      'Breadboard prototyping prevents costly PCB fabrication errors.',
      'Proper enclosure integration ensures electrical safety and mechanical durability.',
    ],
    disadvantages: [
      'Breadboard stray capacitance and parasitic inductance can cause high-frequency circuit instability.',
      'Multiple prototype iterations increase development time and financial cost.',
      'Inadequate thermal management inside closed enclosures can cause component overheating.',
    ],
    table: {
      title: 'Stages of the Electronic Project Design Lifecycle',
      headers: ['Lifecycle Stage', 'Primary Objective', 'Key Tools / Methods'],
      rows: [
        ['1. Specification', 'Define project requirements and operating parameters', 'Requirement document, functional brief'],
        ['2. Schematic Design', 'Draft circuit connections and component values', 'EDA software, circuit symbols'],
        ['3. Breadboard Prototype', 'Build and test temporary circuit functionality', 'Solderless breadboard, jumper wires, DMM'],
        ['4. PCB Layout & Build', 'Design copper tracks and fabricate permanent board', 'PCB CAD software, etching, drilling, soldering'],
        ['5. Enclosure Integration', 'Mount PCB, power supply, switches, and displays safely', 'Plastic housing, drill, mounting standoffs'],
        ['6. Final Testing', 'Verify performance, safety, and reliability under load', 'Oscilloscope, DMM, load testing'],
      ],
    },
    diagram: {
      title: 'Project Design Flowchart: Concept to Finished Product',
      ascii:
        '   [Concept] ──► [Breadboard Prototype] ──► [PCB Design] ──► [Soldering] ──► [Enclosure] ──► [Final Test]',
      description: 'Sequential engineering workflow from initial concept to tested final product.',
    },
    workedExamples: [
      {
        problem: 'What is the purpose of building a temporary circuit on a solderless breadboard before fabricating a permanent PCB?',
        steps: [
          'Breadboards allow rapid component connection and resistor value adjustments without permanent soldering.',
          'Errors in circuit design or incorrect pin connections can be tested and corrected instantly.',
          'Conclusion: Prevents costly PCB fabrication errors and ensures schematic correctness.'
        ],
        answer: 'To test circuit functionality and correct design errors rapidly without permanent soldering.'
      },
      {
        problem: 'Why must high-voltage power supplies be housed inside properly insulated enclosures?',
        steps: [
          'Exposed 230V AC mains terminals present a lethal electrocution hazard to human operators.',
          'Insulated plastic or earthed metal enclosures prevent accidental human contact with live internal components.',
          'Conclusion: Essential for electrical safety compliance.'
        ],
        answer: 'To protect human operators from accidental contact with lethal live internal voltages.'
      }
    ],
    keyPoints: [
      'The electronic project lifecycle moves from specification to schematic, breadboard prototype, PCB layout, assembly, and enclosure integration.',
      'Solderless breadboards enable rapid, risk-free circuit prototyping.',
      'Bill of Materials (BOM) management tracks all required components and costs.',
      'Enclosures provide essential electrical safety isolation and mechanical protection.',
    ],
    topicSummary:
      'Executing a disciplined project design lifecycle ensures successful creation of reliable, professional electronic systems.',
    practiceQuestions: [
      { question: 'What is the primary purpose of a solderless breadboard?', answer: 'To build and test temporary electronic circuit prototypes without soldering.', explanation: 'Enables rapid testing and component adjustments.' },
      { question: 'What document lists all component part numbers, quantities, and specifications needed for a project?', answer: 'Bill of Materials (BOM).', explanation: 'Essential procurement list.' },
      { question: 'Why is enclosure integration important for electronic projects powered by mains voltage?', answer: 'To protect human operators from accidental electrocution by enclosing live internal terminals.', explanation: 'Electrical safety barrier.' },
      { question: 'What is schematic capture?', answer: 'Drawing a circuit diagram using electronic design automation (EDA) software.', explanation: 'Digital circuit design step.' },
      { question: 'What potential issue can breadboard stray capacitance cause in high-frequency circuits?', answer: 'Parasitic oscillation or signal distortion.', explanation: 'Distributed capacitance between parallel breadboard rows.' },
      { question: 'What is the final step in the electronic project design lifecycle before deployment?', answer: 'Comprehensive final testing and verification under load.', explanation: 'Ensures specifications are met.' },
    ],
  },
];
