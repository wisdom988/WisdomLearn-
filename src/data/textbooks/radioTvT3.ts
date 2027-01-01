import type {ExtraSubjectTopic} from '../../types';

export const RADIO_TV_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-radio-tv-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-radio-tv',
    term: 'Third Term',
    order: 17,
    title: 'Fault Finding & Safety',
    summary: 'Structured 6-step diagnostic workflow: customer interview, visual inspection, power-rail check, half-split isolation, substitution test, and burn-in verification.',
    readMinutes: 11,
    introduction:
      'Top repair engineers rarely guess! Following a calm, repeatable diagnostic sequence finds the exact root cause of dead TVs, radios, and inverters quickly—saving customer devices, workshop reputation, and your own life!',
    definitions: [
      { term: 'Visual Inspection ("Cold Check")', meaning: 'Examining unplugged boards under bright light for burnt resistors, bulging caps, cracked solder, insect/gecko nests, and liquid trails.' },
      { term: 'Short-Circuit Resistance Check', meaning: 'Testing resistance across power rails with power OFF before plugging in—catches dead shorts safely.' },
      { term: 'Root Cause vs Symptom', meaning: 'A blown glass fuse is only a **symptom**; the shorted bridge rectifier or MOSFET behind it is the **root cause**!' },
      { term: 'Intermittent Fault', meaning: 'Slippery defects triggered by heat, vibration, or humidity—caught with gentle tapping, hairdryer warmth, or freeze spray.' },
      { term: 'Burn-In Test', meaning: 'Running a repaired TV or amp continuously for 2–4 hours under normal load before calling the customer!' },
      { term: 'Hot Ground vs Cold Ground', meaning: 'SMPS primary side ("HOT" live mains ground) vs secondary isolated side ("COLD" safe touch ground)—NEVER clip scope ground directly onto HOT ground!' },
    ],
    formulas: [
      { label: 'Classic 6-Step Repair Loop', expression: 'Ask → Inspect → Power Check → Isolate (Half-Split) → Fix Root Cause → Burn-In Test', notes: 'Never skip the burn-in test—repeat callbacks destroy repair shop trust faster than anything!' },
    ],
    notes: [
      'A dead glass fuse NEVER blows by itself! Replacing only the fuse creates another loud bang—ALWAYS trace and fix the shorted part downstream first!',
    ],
    sections: [
      {
        heading: 'Tropical Environmental Faults in Nigeria',
        paragraphs: [
          'Always check for **wall gecko droppings/carcasses**, cockroach eggs bridging SMPS primary pins, fine Harmattan dust blankets overheating heatsinks, and lightning-blackened surge varistors (MOVs).',
        ],
      },
      {
        heading: 'Keeping Customer Sets Safe',
        paragraphs: [
          'Label removed screws neatly inside magnetic trays, lay LCD screens strictly face-down on soft foam blankets, photograph cable connectors before unplugging, and never deliver a repaired set un-tested!',
        ],
      },
    ],
    typesList: [
      { name: 'Cold Checks (Power Off)', description: 'Continuity, shorts, diodes, fuses,ESR, visual burn checks.' },
      { name: 'Hot Checks (Power On)', description: 'DC rail voltages, ripples, clocks via Series Lamp Limiter & isolation transformer.' },
      { name: 'Thermal / Vibration Tests', description: 'Exposing sneaky intermittent shutdowns.' },
    ],
    characteristics: [
      'Always ask the customer: "Did NEPA surge, lightning strike, rain wet it, or did it just shut off silently?"',
      'Clean dust and spider webs thoroughly out of vents before closing the back cover.',
    ],
    advantages: [
      'Systematic root-cause tracing fixes sets permanently on the very first visit.',
    ],
    disadvantages: [
      'Skipping half-split isolation encourages frantic guesswork and lifted PCB pads.',
    ],
    table: {
      title: 'Cold Check vs Hot Check Guide',
      headers: ['Check Stage', 'Power State', 'Key Measurement'],
      rows: [
        ['1. Visual & Smell', 'Unplugged (Discharged)', 'Bulging caps, burns, geckos, cracked joints'],
        ['2. Fuse & Rail Shorts', 'Unplugged', 'Ohm/continuity across fuse & DC outputs'],
        ['3. Initial Power-Up', 'Via Series Lamp Limiter', 'Watch bulb flash dim (no sustained bright!)'],
        ['4. Voltage Rails', 'ON (One-Hand Rule)', 'Verify +3.3 V, +5 V, +12 V, +24 V stability'],
      ],
    },
    diagram: {
      title: 'HOT vs COLD Grounds Inside a TV Power Board',
      ascii:
        '   230V AC ─► [Bridge/Primary] ──┤ ║ ├──► [Secondary +5V/+12V]\n' +
        '              ↑ HOT GROUND       │TX │     ↑ COLD GROUND\n' +
        '              (Lethal mains!)   Isolation  (Safe chassis ref)',
      description: 'Optical couplers and ferrite transformers strictly separate HOT primary from COLD secondary.',
    },
    workedExamples: [
      {
        problem: 'A customer brings a dead radio/TV decoder after a loud thunderstorm. Name the 3 most likely entry-point components to inspect FIRST during a cold check.',
        steps: [
          '1. Input glass/ceramic fuse (open?) and MOV surge varistor (split/charred?).',
          '2. Bridge rectifier diodes (shorted 0.00 V?) and primary SMPS MOSFET.',
          '3. HDMI/Antenna ESD protection diodes (lightning travels down rooftop coax too!).',
        ],
        answer: 'Fuse/MOV, primary rectifier/MOSFET, and coax/HDMI input surge path.',
      },
    ],
    keyPoints: [
      'Always fix the root cause behind a blown fuse—never just swap fuses blindly.',
      'Respect the boundary between lethal HOT primary ground and safe COLD secondary ground.',
      'Always run a 2–4 hour burn-in test before returning serviced equipment.',
    ],
    topicSummary: 'Disciplined cold-to-hot checks, tropical pest/dust inspection, and root-cause verification ensure safe first-time repairs.',
    practiceQuestions: [
      { question: 'Why should a technician NEVER simply replace a blackened blown glass fuse and immediately plug the TV into wall power?', options: ['Fuses cost too much', 'A blown fuse is a symptom of a hidden dead short that will blow again dangerously', 'Changes brightness', 'Erases channels'], answer: 'A blown fuse is a symptom of a hidden dead short that will blow again dangerously', explanation: 'Always check bridge diodes, MOV, and MOSFET first.' },
      { question: 'What is the crucial safety difference between HOT ground and COLD ground inside an SMPS TV power board?', options: ['Wire colour only', 'HOT ground connects directly to lethal rectified mains; COLD ground is transformer-isolated', 'HOT ground is cooler', 'Both are identical'], answer: 'HOT ground connects directly to lethal rectified mains; COLD ground is transformer-isolated', explanation: 'Mixing grounds destroys scopes and risks fatal shock.' },
      { question: 'Why run a repaired TV continuously for 2–4 hours ("burn-in test") before calling the owner?', options: ['Uses up warranty', 'Catches sneaky thermal shutdowns and intermittent faults before handover', 'Charges remote', 'Warms room'], answer: 'Catches sneaky thermal shutdowns and intermittent faults before handover', explanation: 'Prevents embarrassing repeat callbacks.' },
      { question: 'Which common Nigerian household pest often crawls inside warm TV backs and short-circuits live SMPS pins?', options: ['Butterfly', 'Wall gecko / cockroach', 'Eagle', 'Butterfly moth'], answer: 'Wall gecko / cockroach', explanation: 'Always inspect unplugged boards visually first!' },
      { question: 'What smart question gives the fastest diagnostic clue during a customer intake interview?', options: ['What colour is your sofa?', 'Did it die after a NEPA surge, lightning storm, liquid spill, or gradually?', 'How many remotes do you own?', 'What show was playing?'], answer: 'Did it die after a NEPA surge, lightning storm, liquid spill, or gradually?', explanation: 'Matches external event directly to likely fault zone.' },
      { question: 'Before flipping a slim flat-screen LED TV face-down for disassembly, always place it on:', options: ['Bare concrete floor', 'Soft flat lint-free foam/blanket clear of stray screws', 'Two uneven stools', 'Wet table'], answer: 'Soft flat lint-free foam/blanket clear of stray screws', explanation: 'One tiny stray screw cracks an entire LCD panel instantly.' },
    ],
  },
  {
    id: 'sss-radio-tv-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-radio-tv',
    term: 'Third Term',
    order: 18,
    title: 'SMPS Power Supply Troubleshooting',
    summary: 'How Switched-Mode Power Supplies work: EMI filter, bridge, 320 V bulk cap, PWM controller IC, MOSFET, ferrite transformer, optocoupler + TL431 feedback.',
    readMinutes: 13,
    introduction:
      'Nearly every modern TV, decoder, phone charger, laptop brick, and LED driver uses a **Switched-Mode Power Supply (SMPS)**! Tiny, light, and 85–95% efficient, SMPS boards are remarkably logical to repair once you master the feedback loop.',
    definitions: [
      { term: 'EMI Filter & NTC Thermistor', meaning: 'Blocks switching noise going back into house wiring and tames huge turn-on inrush surge current.' },
      { term: 'Primary Bulk Capacitor (~320 V DC)', meaning: 'Large 400–450 V electrolytic holding rectified mains DC (dangerously lethal when unplugged!).' },
      { term: 'PWM Controller & Switching MOSFET', meaning: 'Chops 320 V DC into ultra-fast pulses (40–100+ kHz) feeding a tiny high-efficiency ferrite transformer.' },
      { term: 'Optocoupler (e.g., PC817)', meaning: 'Tiny 4-pin light bridge passing feedback safely across the HOT–COLD isolation barrier without electrical contact!' },
      { term: 'TL431 Precision Reference', meaning: '3-pin adjustable Zener sensing secondary voltage (e.g., 12.0 V) and driving the optocoupler LED to hold outputs rock-steady.' },
      { term: 'Hiccup / Pulsing Standby', meaning: 'Output rails jump up then crash repeatedly → classic shorted secondary Schottky diode or dried PWM Vcc startup cap!' },
    ],
    formulas: [
      { label: 'Rectified Mains Bulk DC Voltage', expression: 'V_bulk ≈ V_AC × 1.414   (230 V × 1.414 ≈ 325 V DC)', notes: 'Always verify ~310–330 V DC on the main 400 V bulk cap first when diagnosing a dead SMPS!' },
    ],
    notes: [
      'A **missing PWM startup voltage** (tiny 10–47 µF 50 V electrolytic cap dried beside the PWM chip) leaves the main cap full at 325 V DC yet **0 V on every output**—one of the cheapest ₦100 fixes in electronics!',
    ],
    sections: [
      {
        heading: 'How Feedback Keeps Output Rock-Steady',
        paragraphs: [
          'If secondary +12 V climbs slightly to 12.2 V, the **TL431** lights the **PC817 optocoupler LED** brighter → primary phototransistor signals the **PWM IC** to narrow its pulses → voltage locks right back to exact 12.0 V even during NEPA dips!',
        ],
      },
      {
        heading: 'Primary Blowout Repair Kit Rule',
        paragraphs: [
          'When a high-voltage MOSFET explodes short, it often drags its **low-ohm source sense resistor (0.22–0.47 Ω)**, **gate resistor (10–47 Ω)**, and **PWM IC** down with it. Check ALL FOUR before powering through your Series Lamp Limiter!',
        ],
      },
    ],
    typesList: [
      { name: 'Flyback SMPS', description: 'Most common topology for phone chargers, decoders, and 32–55" TVs.' },
      { name: 'PFC Boost Stage', description: 'Steps 325 V DC up to ~380–400 V DC inside larger TVs for high efficiency.' },
      { name: 'Fast Secondary Schottky', description: 'Handles 50–100 kHz pulses (normal slow 1N4007 diodes overheat instantly!).' },
    ],
    characteristics: [
      'Switching frequency sits far above human hearing (typically 40–130 kHz).',
      'Compact ferrite cores cannot run at 50 Hz—they need ultra-fast high-frequency chopping.',
    ],
    advantages: [
      'Tiny weight, wide input range (100–240 V AC surviving NEPA brownouts!), and cool efficiency.',
    ],
    disadvantages: [
      'Complex feedback loops and lethal primary voltages require disciplined troubleshooting.',
    ],
    table: {
      title: 'Classic SMPS Fault Patterns',
      headers: ['Symptom', 'Top Likely Culprit', 'Where to Measure'],
      rows: [
        ['Dead; fuse open & black', 'Shorted bridge / MOSFET / MOV', 'Cold ohm checks across HOT side'],
        ['325 V present; 0 V outputs', 'Open startup resistor / PWM IC / dry Vcc cap', 'Check PWM IC Vcc pin voltage'],
        ['Output pulses up/down ("hiccup")', 'Shorted secondary diode or overload', 'Diode-test secondary Schottkys'],
        ['Outputs too HIGH / runaway', 'Open TL431 or PC817 optocoupler', 'Inspect feedback resistors & opto'],
      ],
    },
    diagram: {
      title: 'Flyback SMPS Regulation Loop',
      ascii:
        '   230V AC ─► [Bridge] ─► 325V ─► [Ferrite TX] ─► [Schottky] ─► +12V\n' +
        '                                      │                        │\n' +
        '                                 [MOSFET] ◄─ [PWM IC] ◄─ [Opto] ◄─ [TL431]',
      description: 'Light inside the optocoupler sends regulation feedback across high-voltage isolation.',
    },
    workedExamples: [
      {
        problem: 'Nigerian wall mains drops temporarily to 180 V AC. Estimate the rectified bulk capacitor voltage inside a wide-range (100–240 V) SMPS charger.',
        steps: [
          'V_bulk ≈ 180 × 1.414 = 254.5 V DC.',
          'The PWM controller automatically widens pulse duty cycle so output holds steady 5.0 V or 12.0 V!',
        ],
        answer: 'Approx. 255 V DC bulk (secondary output stays perfectly steady!).',
      },
    ],
    keyPoints: [
      'Expect ~310–330 V DC on the main 400 V bulk cap at normal 230 V AC mains.',
      'Check MOSFET, sense resistor, gate resistor, and PWM IC together after blowouts.',
      'Optocoupler (PC817) + TL431 keep output voltages steady across isolation.',
    ],
    topicSummary: 'Tracing 325 V bulk DC, PWM startup rails, opto-TL431 feedback, and secondary Schottkys cracks virtually any SMPS fault.',
    practiceQuestions: [
      { question: 'Expected DC voltage across the main 400 V bulk filter capacitor of an SMPS plugged into 230 V AC is closest to:', options: ['12 V', '110 V', '325 V DC', '600 V'], answer: '325 V DC', explanation: '230 × 1.414 ≈ 325 V DC.' },
      { question: 'Which component passes voltage feedback safely as LIGHT across the HOT-to-COLD SMPS barrier?', options: ['NTC thermistor', 'Optocoupler (e.g., PC817)', 'Fuse', 'Ferrite bead'], answer: 'Optocoupler (e.g., PC817)', explanation: 'Maintains thousands of volts of galvanic safety isolation.' },
      { question: 'Why can you NOT substitute a standard slow 1N4007 mains diode for a shorted secondary Schottky diode inside a 65 kHz SMPS?', options: ['Wrong leg colour', 'Slow recovery causes instant overheating and failure at high switching frequencies', 'Too low voltage only', 'Blocks DC'], answer: 'Slow recovery causes instant overheating and failure at high switching frequencies', explanation: 'Always use fast-recovery or Schottky diodes on SMPS outputs.' },
      { question: 'After a shorted SMPS switching MOSFET explodes, which neighbouring parts MUST also be checked before installing a new one?', options: ['Remote control', 'Low-ohm source sense resistor, gate resistor, and PWM driver IC', 'Speaker wire', 'TV stand'], answer: 'Low-ohm source sense resistor, gate resistor, and PWM driver IC', explanation: 'High-voltage drain-to-gate punch-through damages drive components too.' },
      { question: 'An SMPS output voltage bounces rhythmically up and down ("hiccup mode"). Classic suspect:', options: ['Dead LED screen', 'Shorted secondary diode or heavy load tripping over-current restart', 'Bad HDMI cable', 'Dust on bezel'], answer: 'Shorted secondary diode or heavy load tripping over-current restart', explanation: 'Controller continuously tries to start and shuts down on short.' },
      { question: 'Which tiny 3-pin adjustable reference IC pairs with a PC817 optocoupler to hold secondary +12 V exact?', options: ['7805', 'TL431', 'LM386', '1N4148'], answer: 'TL431', explanation: 'Precision programmable shunt voltage reference.' },
    ],
  },
  {
    id: 'sss-radio-tv-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-radio-tv',
    term: 'Third Term',
    order: 19,
    title: 'Oscilloscope & Signal Generator Use',
    summary: 'Reading voltage/div and time/div grids, Vpp/Vrms/frequency measurement, trigger stabilization, ×10 probe compensation, and injecting clean test waveforms.',
    readMinutes: 11,
    introduction:
      'A multimeter shows average numbers—an **oscilloscope** gives technicians X-ray vision to WATCH live invisible ripples, crystal clocks, audio clipping, and PWM switching pulses dancing in real time!',
    definitions: [
      { term: 'Volts per Division (V/div)', meaning: 'Vertical scale setting controlling how many volts each square grid box high represents.' },
      { term: 'Time per Division (s/div, ms/div, µs/div)', meaning: 'Horizontal scale setting showing elapsed time per square grid box wide.' },
      { term: 'Peak-to-Peak Voltage (Vpp)', meaning: 'Total vertical height from lowest wave trough up to highest wave peak.' },
      { term: 'Trigger Control', meaning: 'Freezes a fast repeating wave cleanly on screen instead of scrolling sideways wildly!' },
      { term: '×10 Probe Compensation', meaning: 'Adjusting the probe trim capacitor on the 1 kHz square test tab until corners look crisp flat (not rounded or spiky).' },
      { term: 'Function / Signal Generator', meaning: 'Produces calibrated sine, square, or triangle test tones to inject into amplifiers, filters, and logic boards.' },
    ],
    formulas: [
      { label: 'Frequency from Period', expression: 'f = 1 ÷ T   (T = Horizontal Boxes × Time/div)', notes: 'Always convert milliseconds (×10⁻³) or microseconds (×10⁻⁶) to seconds first!' },
    ],
    notes: [
      'Remember **earth ground warning**: a bench oscilloscope’s black alligator ground clip connects directly to **WALL EARTH**! Clipping it onto a live non-isolated HOT primary track causes an instant explosive short!',
    ],
    sections: [
      {
        heading: 'AC vs DC Coupling Switch',
        paragraphs: [
          'Use **DC Coupling** to see true steady rails PLUS ripples (e.g., 5 V logic pulses). Switch to **AC Coupling** to strip away a huge DC offset and zoom deeply into tiny 50 mV audio ripple riding atop a 12 V rail!',
        ],
      },
      {
        heading: 'Injecting Audio & RF Signals',
        paragraphs: [
          'Keep generator amplitude tiny (e.g., 10 mVpp for microphones, 200 mVpp for line inputs) and insert a small blocking capacitor in series if probing biased transistor bases so you never disturb DC bias!',
        ],
      },
    ],
    typesList: [
      { name: 'Digital Storage Oscilloscope (DSO)', description: 'Captures single-shot transients and auto-reads Vpp, Vrms, and f.' },
      { name: '×10 Passive Probe', description: 'Minimizes circuit loading with high 10 MΩ input impedance.' },
      { name: 'Audio / RF Signal Generator', description: 'Supplies clean traceable test signals from Hz to MHz.' },
    ],
    characteristics: [
      'Check probe switch matches scope menu (both set to ×10!).',
      'Set trigger edge (Rising/Falling) near midpoint of waveform height for rock-steady lock.',
    ],
    advantages: [
      'Exposes subtle oscillations, clipping, missing crystal clocks, and noisy supply rails instantly.',
    ],
    disadvantages: [
      'Careless ground-clip placement on non-isolated mains boards destroys probes and boards immediately.',
    ],
    table: {
      title: 'Reading Common Test Signals on Scope',
      headers: ['Signal', 'Expected Wave Shape', 'Coupling'],
      rows: [
        ['Clean Audio Sine', 'Smooth rounded wave', 'AC'],
        ['Clamped Crystal Clock', 'Fast steady square/sine (MHz)', 'DC (×10 probe!)'],
        ['Bad SMPS Filter Cap', 'Sawtooth ripple riding DC rail', 'AC zoom-in'],
        ['Distorted Audio Amp', 'Flat-topped clipped sine peaks', 'AC'],
      ],
    },
    diagram: {
      title: 'Counting Grid Divisions (Oscilloscope Screen)',
      ascii:
        '   +2 div  ┌─/‾‾\\─────/‾‾\\──┐   (Height = 4 div × V/div = Vpp)\n' +
        '    0 div  ┼─/──\\─────/──\\──┼\n' +
        '   −2 div  └──────\\__/──────┘   (Width = 4 div × Time/div = T)',
      description: 'Read vertical boxes for amplitude (Vpp) and horizontal boxes for period (T = 1/f).',
    },
    workedExamples: [
      {
        problem: 'A sine wave spans 4 vertical boxes at 5 V/div and completes ONE full cycle in 2 horizontal boxes at 0.5 ms/div. Find Vpp and frequency f.',
        steps: [
          'Vpp = 4 div × 5 V/div = 20 Vpp.',
          'Period T = 2 div × 0.5 ms/div = 1.0 ms = 0.001 s.',
          'Frequency f = 1 ÷ 0.001 = 1,000 Hz = 1 kHz.',
        ],
        answer: 'Vpp = 20 V  and  f = 1 kHz.',
      },
    ],
    keyPoints: [
      'Vpp = vertical divisions × V/div; f = 1 ÷ (horizontal divisions × Time/div).',
      'Use AC coupling to zoom closely into tiny noise ripple hiding atop big DC rails.',
      'Never clip a grounded bench oscilloscope alligator straight onto live HOT mains rails!',
    ],
    topicSummary: 'Accurate scale reading, proper ×10 probing, safe grounding, and controlled signal injection expose invisible circuit faults effortlessly.',
    practiceQuestions: [
      { question: 'A waveform measures 6 vertical boxes tall at 2 V/div. What is its peak-to-peak voltage (Vpp)?', options: ['3 Vpp', '8 Vpp', '12 Vpp', '24 Vpp'], answer: '12 Vpp', explanation: '6 × 2 = 12 Vpp.' },
      { question: 'One complete cycle fills 4 horizontal boxes at 0.25 ms/div. What is the signal frequency?', options: ['250 Hz', '500 Hz', '1,000 Hz (1 kHz)', '4 kHz'], answer: '1,000 Hz (1 kHz)', explanation: 'T = 1 ms = 0.001 s → f = 1,000 Hz.' },
      { question: 'Which scope coupling setting lets you zoom in on tiny 50 mV ripple riding atop a steady 12 V DC rail?', options: ['GND', 'AC coupling', 'DC ×1', 'Peak hold'], answer: 'AC coupling', explanation: 'Blocks the 12 V DC offset leaving only the AC ripple.' },
      { question: 'Why is the ×10 probe setting preferred over ×1 when testing high-frequency quartz crystal oscillators?', options: ['Shorter cord', 'Much lower capacitance and 10 MΩ load prevents stalling the delicate oscillator', 'Brighter screen', 'Reads higher ohms'], answer: 'Much lower capacitance and 10 MΩ load prevents stalling the delicate oscillator', explanation: 'Protects sensitive HF nodes.' },
      { question: 'What happens if you attach a standard mains-grounded oscilloscope alligator clip straight onto a live HOT SMPS primary node?', options: ['Cleaner wave', 'Violent short circuit through wall earth damaging probe and board', 'Auto-calibrates', 'Measures ohms'], answer: 'Violent short circuit through wall earth damaging probe and board', explanation: 'Use an isolation transformer on the device under test!' },
      { question: 'Which oscilloscope control stops a repeating waveform from racing sideways across the screen?', options: ['Brightness', 'Trigger level', 'Probe zoom', 'Beep volume'], answer: 'Trigger level', explanation: 'Locks every sweep to the exact same voltage crossing point.' },
    ],
  },
  {
    id: 'sss-radio-tv-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-radio-tv',
    term: 'Third Term',
    order: 20,
    title: 'PCB Soldering & SMD Rework Basics',
    summary: 'Temperature control (320–360°C), rosin flux mastery, solder wick & pump desoldering, hot-air SMD rework, protecting nearby plastics, and shiny concave fillets.',
    readMinutes: 11,
    introduction:
      'Electronics repair happens right at the tip of a soldering iron! Clean temperature control, generous rosin flux, and zero-force heating turn sloppy grey blobs into bright factory-grade joints without ever ripping delicate copper PCB pads!',
    definitions: [
      { term: 'Wettable Shiny Fillet', meaning: 'Ideal concave volcano-shaped joint bonding BOTH component lead and copper pad smoothly.' },
      { term: 'Rosin Flux', meaning: 'Chemical cleanser burning off invisible metal oxides so molten solder flows smoothly like water!' },
      { term: 'Cold / Dry Joint', meaning: 'Dull grainy cracked blob formed by moving the lead before solder froze or starving heat/flux.' },
      { term: 'Desoldering Braid (Wick)', meaning: 'Fine braided copper ribbon soaking up molten solder cleanly via capillary action.' },
      { term: 'Hot-Air Rework Station', meaning: 'Controlled warm airflow nozzle melting all legs of tiny SMD chips simultaneously for damage-free lift-off.' },
      { term: 'Kapton Heat Tape', meaning: 'Amber high-temp tape shielding plastic HDMI/ribbon connectors from melting during hot-air chip removal!' },
    ],
    formulas: [
      { label: 'Practical Iron Tip Temperature Guide', expression: 'Leaded (63/37 Sn/Pb): ~320–340°C   |   Lead-Free (SAC): ~350–380°C', notes: 'Wait 100% until solder is fully liquid before lifting chips—pulling early tears copper pads right off the board!' },
    ],
    notes: [
      'A **damp brass sponge/tip tinner** beats soaking wet rags—ice-cold wet wipes thermal-shock iron tips and crack their shiny outer iron plating!',
    ],
    sections: [
      {
        heading: 'Clean Through-Hole Soldering (3-Second Rule)',
        paragraphs: [
          'Heat **pad + lead together** for ~1–2 seconds → feed solder onto the OPPOSITE side of the hot joint (not straight on the iron tip!) → pull solder wire off → lift iron smoothly. Hold completely STILL for 2 seconds as it freezes bright!',
        ],
      },
      {
        heading: 'Safe SMD Hot-Air Technique',
        paragraphs: [
          'Apply liquid tacky flux around chip legs, mask nearby plastic sockets with Kapton tape, circle hot air gently (~350°C, medium-low airflow so tiny resistors don’t fly away!), and wait until the IC **nudges effortlessly** with tweezers before lifting vertically!',
        ],
      },
    ],
    typesList: [
      { name: '63/37 Eutectic Solder', description: 'Snaps straight from liquid to solid with zero mushy phase (fewer cold joints!).' },
      { name: 'RMA/No-Clean Flux', description: 'Essential secret weapon fixing stubborn bridges instantly.' },
      { name: 'Solder Sucker / Wick', description: 'Cleanly clears plated holes before fitting replacement caps.' },
    ],
    characteristics: [
      'Keep iron tip freshly tinned with a thin silvery coat before turning off (stops black oxidation!).',
      'Clean sticky dark flux residue off repaired RF/SMD areas with isopropyl alcohol.',
    ],
    advantages: [
      'Generous flux eliminates ugly solder bridges between crowded multi-pin IC legs effortlessly.',
    ],
    disadvantages: [
      'Cranking cheap irons past 430°C lifts copper pads off fiberglass boards within seconds.',
    ],
    table: {
      title: 'Solder Joint Defect Guide',
      headers: ['Joint Look', 'Defect Name', 'Fix'],
      rows: [
        ['Smooth shiny concave cone', 'Ideal factory joint', 'Pass!'],
        ['Dull grey grainy cracked ball', 'Cold / dry joint', 'Add flux + reheat smoothly'],
        ['Fat round bulbous sphere', 'Excess solder / poor pad heat', 'Wick excess + reheat pad'],
        ['Blob linking two adjacent legs', 'Solder bridge (short!)', 'Flux + drag tip or braid wick'],
      ],
    },
    diagram: {
      title: 'Good Concave vs Bad Cold Joint',
      ascii:
        '     Good Fillet:   /│\\      (Smooth shiny slope onto pad!)\n' +
        '     Bad Blob:     ( ● )     (Round ball — poor pad bond!)',
      description: 'Solder should feather seamlessly onto both vertical lead and flat copper pad.',
    },
    workedExamples: [
      {
        problem: 'While soldering an SMD voltage regulator, two neighbouring pins merge together under a stubborn solder bridge. How do you separate them cleanly?',
        steps: [
          '1. Coat the bridge generously with fresh tacky rosin flux.',
          '2. Wipe the iron tip spotless on brass wool (no extra solder blob).',
          '3. Lay fine copper desoldering braid flat across the bridge and press lightly — excess solder wicks right into the braid leaving crisp separate pins!',
        ],
        answer: 'Flux + clean copper braid wick eliminates bridges safely.',
      },
    ],
    keyPoints: [
      'Heat pad AND lead together, then flow solder directly onto the work.',
      'Flux clears oxides and prevents bridges—never blame your iron before adding flux!',
      'Wait for molten freedom before lifting SMD chips so copper pads never rip off.',
    ],
    topicSummary: 'Controlled temperatures, generous flux, Kapton shielding, and zero-force SMD lifting deliver factory-clean PCB rework.',
    practiceQuestions: [
      { question: 'Why is rosin flux essential during electronics soldering and SMD rework?', options: ['Cools the iron', 'Removes metal oxides so molten solder wets pads smoothly without bridging', 'Glues capacitors', 'Changes solder colour'], answer: 'Removes metal oxides so molten solder wets pads smoothly without bridging', explanation: 'Without flux, solder balls up stubbornly.' },
      { question: 'What amber tape safely protects plastic HDMI or ribbon connectors from melting during hot-air SMD chip removal?', options: ['Masking paper tape', 'Kapton heat-resistant tape', 'Electrical PVC tape', 'Clear Sellotape'], answer: 'Kapton heat-resistant tape', explanation: 'Withstands high rework temperatures cleanly.' },
      { question: 'What causes a tiny SMD copper pad to tear completely off the PCB when lifting a chip?', options: ['Too much flux', 'Pulling the chip upward before every pin’s solder has melted completely liquid', 'Low room light', 'Clean tweezers'], answer: 'Pulling the chip upward before every pin’s solder has melted completely liquid', explanation: 'Wait until the chip nudges freely with zero force.' },
      { question: 'Which visual shape signals a healthy, reliable through-hole solder joint?', options: ['Dull rough cracked ball', 'Shiny smooth concave cone/fillet wetting both pad and lead', 'Half-empty hole', 'Tall jagged spike'], answer: 'Shiny smooth concave cone/fillet wetting both pad and lead', explanation: 'Strong mechanical and electrical bond.' },
      { question: 'Why use slightly lower airflow on a hot-air station when removing tiny SMD components?', options: ['Uses less electricity', 'Stops accidentally blowing neighbouring micro-resistors off the board', 'Cools solder faster', 'Adds rosin'], answer: 'Stops accidentally blowing neighbouring micro-resistors off the board', explanation: 'Keeps adjacent 0402/0603 parts untouched.' },
      { question: 'Ideal tip temperature range for standard eutectic 63/37 leaded solder work is:', options: ['150–180°C', '320–340°C', '450–500°C', '700°C'], answer: '320–340°C', explanation: 'Hot enough for swift 2–3 s joints without burning copper pads.' },
    ],
  },
  {
    id: 'sss-radio-tv-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-radio-tv',
    term: 'Third Term',
    order: 21,
    title: 'Smartphones, Audio Docks & Inverters',
    summary: 'Servicing everyday Nigerian electronics: USB charging ports, Li-ion battery swelling safety, Bluetooth audio docks, solar charge controllers, and home inverters.',
    readMinutes: 12,
    introduction:
      'Modern Nigerian repair benches service far more than radios! Smartphones, rechargeable fans, Bluetooth speakers, MP3 docks, and **solar/battery power inverters** keep homes lit and connected daily—creating massive skilled-tech income!',
    definitions: [
      { term: 'USB-C / Micro-USB Charging Port', meaning: 'Most frequently damaged socket on phones and Bluetooth docks—often fixed by replacing corroded ports or cleaning pocket lint!' },
      { term: 'Swollen Li-Ion / LiPo Battery', meaning: 'Puffy "spicy pillow" pack leaking flammable gas—**NEVER puncture or crush it!** Swap safely and dispose properly.' },
      { term: 'BMS (Battery Management System)', meaning: 'Tiny safety board guarding lithium cells against overcharge, dead short, and deep discharge.' },
      { term: 'Modified vs Pure Sine Inverter', meaning: 'Modified sine runs bulbs/TVs roughly (causes fan hum); **Pure Sine Wave** cleanly drives ACs, fridges, fans, and sensitive audio.' },
      { term: 'DC-to-AC H-Bridge MOSFETs', meaning: 'Bank of high-current MOSFETs chopping 12 V/24 V/48 V battery DC into step-up transformer AC power.' },
      { term: 'MPPT Solar Controller', meaning: 'Tracks solar panel peak power point cleanly extracting ~20–30% more charging energy than cheap PWM boxes.' },
    ],
    formulas: [
      { label: 'Inverter Battery Runtime Estimate', expression: 'Hours ≈ (Battery V × Ah × 0.8) ÷ Load Watts', notes: 'Assumes ~80% usable efficiency/depth margin—heavy loads drain batteries way faster than bulbs!' },
    ],
    notes: [
      'Before ever condemning a "dead charging port", inspect inside carefully with bright light and a **non-conductive wooden toothpick**—compacted pocket lint stops charger plugs clicking home all the way!',
    ],
    sections: [
      {
        heading: 'Servicing Home Inverters Safely',
        paragraphs: [
          'Huge 12 V/24 V/48 V bank currents weld steel spanners instantly! Remove metal rings/watches, disconnect battery negative FIRST before opening covers, and test matched MOSFET banks side-by-side—never replace just ONE shorted MOSFET inside a parallel pair!',
        ],
      },
      {
        heading: 'Safe Li-Ion Battery Handling',
        paragraphs: [
          'Discharge swollen batteries cautiously outdoors, pry with flat plastic spudgers (zero sharp metal knives!), keep a dry sand bucket nearby, and avoid cheap fake chargers lacking thermal/voltage cutoff.',
        ],
      },
    ],
    typesList: [
      { name: 'USB Charging Docks', description: 'High-volume quick repairs (lint clear, port swap, fuse).' },
      { name: 'Pure Sine Inverter', description: 'Ideal clean backup power for sensitive TVs, fans, and sound systems.' },
      { name: 'MPPT vs PWM Controller', description: 'MPPT maximizes rainy-season solar harvest cleanly.' },
    ],
    characteristics: [
      'Tighten inverter battery cable lugs solidly—loose lugs melt plastic and cause fires!',
      'Check solar DC breaker polarity (+/−) twice before flipping ON.',
    ],
    advantages: [
      'Expanding solar/inverter skills doubles workshop revenue beyond TV repairs alone.',
    ],
    disadvantages: [
      'Punctured lithium batteries erupt swiftly into fierce self-feeding chemical flames.',
    ],
    table: {
      title: 'Modified vs Pure Sine Wave Inverter',
      headers: ['Feature', 'Modified Sine Wave', 'Pure Sine Wave'],
      rows: [
        ['Wave Shape', 'Stepped square blocks', 'Smooth grid-identical sine'],
        ['Ceiling Fans / Fridges', 'Loud hum & extra heat', 'Cool silent smooth operation'],
        ['Audio Amplifiers', 'Buzzing background noise', 'Crystal-quiet audio'],
        ['Cost', 'Lower', 'Higher (worth it for homes!)'],
      ],
    },
    diagram: {
      title: 'Home Solar / Inverter Power Chain',
      ascii:
        '   [Solar Panels] ─► [MPPT Controller] ─► [12/24/48V Battery]\n' +
        '                                                │ (DC Breaker!)\n' +
        '                                                ▼\n' +
        '   Home TVs/Fans ◄── 230V AC Pure Sine ◄── [Inverter H-Bridge]',
      description: 'Proper DC breakers and tight lugs protect heavy low-voltage battery feeds.',
    },
    workedExamples: [
      {
        problem: 'Estimate approximate backup runtime for a 12 V 200 Ah battery bank (80% efficiency/depth factor) powering a 160 W TV + decoder + fan.',
        steps: [
          'Usable energy = 12 × 200 × 0.8 = 1,920 Wh.',
          'Runtime = 1,920 ÷ 160 = 12 hours (keep lead-acid above 50% discharge for long battery life → ~7.5 hrs ideal!).',
        ],
        answer: 'Approx. 12 hours max (around 7–8 hrs healthy lead-acid cycling).',
      },
    ],
    keyPoints: [
      'Never puncture a swollen Li-ion battery—swap carefully with plastic tools.',
      'Pure sine wave inverters protect fans, fridges, and audio systems from hum and heat.',
      'Remove metal jewellery and tighten battery lugs firmly when servicing inverters.',
    ],
    topicSummary: 'Lint-free ports, safe lithium handling, pure-sine inverter servicing, and MPPT solar basics expand modern technician earnings.',
    practiceQuestions: [
      { question: 'What immediate danger surrounds a swollen "puffy" smartphone or Bluetooth speaker Li-ion battery?', options: ['Just smells bad', 'Flammable gas buildup that erupts fiercely if punctured or crushed', 'Increases capacity', 'Turns alkaline'], answer: 'Flammable gas buildup that erupts fiercely if punctured or crushed', explanation: 'Handle gently with plastic spudgers and replace safely.' },
      { question: 'Which inverter waveform runs ceiling fans, refrigerators, and sensitive audio amps silently and coolly?', options: ['Raw DC', 'Square wave', 'Modified sine', 'Pure sine wave'], answer: 'Pure sine wave', explanation: 'Matches clean utility AC smoothness.' },
      { question: 'What simple safe first check fixes thousands of phones/docks that won’t click onto USB charging cables?', options: ['Soak in water', 'Clear compacted pocket lint gently with a wooden toothpick', 'Smash plug harder', 'Heat in oven'], answer: 'Clear compacted pocket lint gently with a wooden toothpick', explanation: 'Avoid metal needles that short charging pins.' },
      { question: 'Approximate maximum energy (usable at 0.8 factor) inside a 24 V 100 Ah battery bank is:', options: ['240 Wh', '1,920 Wh', '2,400 Wh', '4,800 Wh'], answer: '1,920 Wh', explanation: '24 × 100 × 0.8 = 1,920 Wh.' },
      { question: 'Why replace ALL matched MOSFETs in a failed parallel inverter bank leg rather than only one visibly cracked chip?', options: ['Looks neater', 'Weakened surviving pairs unbalance currents and blow right back out', 'Adds watts', 'Raises voltage'], answer: 'Weakened surviving pairs unbalance currents and blow right back out', explanation: 'Balanced switching resistance keeps legs cool.' },
      { question: 'Which solar charge controller harvests roughly 20–30% more charging energy than simple PWM models?', options: ['Simple fuse box', 'MPPT controller', 'Linear 7812', 'Bridge diode'], answer: 'MPPT controller', explanation: 'Maximum Power Point Tracking converts extra panel voltage to current.' },
    ],
  },
  {
    id: 'sss-radio-tv-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-radio-tv',
    term: 'Third Term',
    order: 22,
    title: 'Earthing, Surge & Lightning Protection',
    summary: 'Protecting homes and workshops from NEPA high/low voltage swings, lightning strikes, earth rods, SPD arresters, AVS voltage guards, and grounding coaxial masts.',
    readMinutes: 11,
    introduction:
      'One single rainy-season lightning strike or NEPA neutral-fault surge (400 V into a 230 V TV!) wipes out thousands of homes’ electronics in Nigeria every year. Smart **earthing, AVS guards, and surge arresters** save customers millions!',
    definitions: [
      { term: 'Earthing (Grounding)', meaning: 'Low-resistance copper rod driven deeply into moist soil giving dangerous fault current a harmless highway straight to Earth.' },
      { term: 'SPD (Surge Protective Device)', meaning: 'Fast arrester installed at the main DB clamping split-second thousands-volt lightning spikes safely to Earth.' },
      { term: 'AVS (Automatic Voltage Switcher)', meaning: 'Delay guard disconnecting TVs/fridges instantly if mains drops too low (<170 V) or climbs high (>260 V) with a 30–180 s reconnect wait.' },
      { term: 'MOV (Metal Oxide Varistor)', meaning: 'Sacrificial disc inside power strips absorbing modest voltage surges before bursting open to protect loads.' },
      { term: 'Coax Grounding Block', meaning: 'Bonds outdoor satellite dish masts and RG-6 shields cleanly to Earth so lightning never rides straight into HDMI/decoder ports.' },
      { term: 'Unplugging During Storms', meaning: 'Physical air gap—the ONLY 100% guarantee against a direct overhead lightning hit!' },
    ],
    formulas: [
      { label: 'Healthy Nigerian Single-Phase Mains', expression: 'Nominal = 220–240 V AC   |   Safe AVS Window ≈ 180–255 V AC', notes: 'Wait-delay timers stop compressor/SMPS burnout from rapid blinking "NEPA flashes"!' },
    ],
    notes: [
      'A surge-strip power bar **DOES NOT PROTECT** unless its **green Earth pin** actually connects down to a working buried Earth rod—fake 2-pin earth wiring leaves surge arresters useless!',
    ],
    sections: [
      {
        heading: 'How Neutral Loss Sends 400 V Into Homes',
        paragraphs: [
          'When an external overhead street **Neutral wire snaps** on a 3-phase transformer, 230 V sockets jump wildly up to 380–415 V AC destroying every unprotected TV simultaneously! **AVS guards** cut power cleanly before damage starts.',
        ],
      },
      {
        heading: 'Bonding Rooftop Dishes & Aerials',
        paragraphs: [
          'Tall metallic roof masts attract static and side-flash currents. Ground the metal dish bracket via thick green/yellow copper cable (≥6–10 mm²) down to the building Earth bar!',
        ],
      },
    ],
    typesList: [
      { name: 'AVS Voltage Guard', description: 'Must-have wall plug protector for TVs, decoders, and fridges.' },
      { name: 'Stabilizer (AVR)', description: 'Auto-taps transformers upward/downward during steady brownouts.' },
      { name: 'Type 2 Main DB SPD', description: 'Whole-house surge protection connected right to Earth rod.' },
    ],
    characteristics: [
      'Check surge strip "Protected" LED—once internal MOVs blow, it acts like a plain unguarded socket!',
      'Keep earth resistance low in dry sandy soil using copper rods + salt/charcoal/bentonite conditioning.',
    ],
    advantages: [
      'Spending ₦15k on an AVS guard routinely saves ₦600k+ smart TVs every rainy season.',
    ],
    disadvantages: [
      'Cheap fake plastic "stabilizers" lack heavy copper coils and fail right during real surges.',
    ],
    table: {
      title: 'Protection Device Comparison',
      headers: ['Device', 'Guards Against', 'Needs Real Earth?'],
      rows: [
        ['AVS Guard', 'Sustained over/under-voltage & rapid blinking', 'Helpful (cuts L/N)'],
        ['Stabilizer (AVR)', 'Persistent low mains (~150–190 V)', 'Yes'],
        ['SPD / MOV Strip', 'Microsecond lightning/switching spikes', 'YES — mandatory!'],
        ['Unplugging', 'Direct overhead lightning strike', 'Best 100% shield'],
      ],
    },
    diagram: {
      title: 'Safe Home TV & Satellite Protection Setup',
      ascii:
        '   NEPA ──► [DB SPD] ──► [AVS Guard] ──► TV / Decoder\n' +
        '               │                         ▲\n' +
        '        [Earth Rod] ◄── [Coax Ground] ◄──┴── Rooftop Dish',
      description: 'Protecting BOTH mains power AND rooftop coaxial cable blocks twin lightning entry paths.',
    },
    workedExamples: [
      {
        problem: 'A homeowner bought a quality surge-protected extension strip yet lost both a TV and decoder during a storm. What two wiring oversights most often explain this?',
        steps: [
          '1. The house wall socket had NO functioning connected Earth rod, leaving the MOV nowhere to dump spikes.',
          '2. The lightning surge bypassed the mains strip entirely, travelling down the ungrounded rooftop satellite dish coax straight into the decoder and HDMI port!',
        ],
        answer: 'Missing real Earth connection + ungrounded rooftop coaxial cable.',
      },
    ],
    keyPoints: [
      'Surge protectors (SPDs/MOVs) require a REAL buried Earth connection to work.',
      'Pair AVS voltage guards with rapid-blink delay timers on TVs and decoders.',
      'Ground rooftop satellite dishes AND coax shields—lightning enters via HDMI too!',
    ],
    topicSummary: 'Real earthing, AVS voltage windows, main SPDs, and grounded aerial masts defend electronics against harsh surges and storms.',
    practiceQuestions: [
      { question: 'What is required for a surge-protected power strip (MOV/SPD) to actually dump high-voltage spikes away safely?', options: ['Neon switch light', 'A real functioning Earth ground connection back to a buried rod', 'Long cord', 'Wood table'], answer: 'A real functioning Earth ground connection back to a buried rod', explanation: 'Without Earth, spikes have no safe discharge path.' },
      { question: 'Why does an AVS guard wait 30–180 seconds before reconnecting power after NEPA blinks back ON?', options: ['Saves meter units', 'Lets wildly unstable turn-on grid voltage settle safely before feeding TVs', 'Checks Wi-Fi', 'Cools cord'], answer: 'Lets wildly unstable turn-on grid voltage settle safely before feeding TVs', explanation: 'Rapid on-off flashes destroy SMPS capacitors and fridge motors.' },
      { question: 'Which dangerous street fault can send ~380–415 V straight into ordinary 230 V Nigerian wall sockets?', options: ['Rain on roof', 'Broken/snapped overhead street Neutral wire', 'Blown TV fuse', 'Dead remote'], answer: 'Broken/snapped overhead street Neutral wire', explanation: 'Unbalanced 3-phase voltage floats violently high.' },
      { question: 'How can lightning still destroy an unplugged-from-wall smart TV during a severe storm?', options: ['Wi-Fi signal', 'Surge travels down the rooftop satellite dish coax into decoder and across HDMI', 'Remote control', 'Room fan'], answer: 'Surge travels down the rooftop satellite dish coax into decoder and across HDMI', explanation: 'Always ground masts AND unplug coax during extreme lightning!' },
      { question: 'What is the ONLY 100% foolproof defence against a direct nearby overhead lightning strike?', options: ['Bigger glass fuse', 'Physically unplugging both power AND antenna cables', 'Cheap power bar', 'Painting wall'], answer: 'Physically unplugging both power AND antenna cables', explanation: 'Air gap stops intense surge currents completely.' },
      { question: 'If the "Surge Protected" LED indicator on an old power strip goes permanently OFF while sockets still supply power, what happened?', options: ['Needs batteries', 'Internal sacrificial MOV discs blew open—the strip NO LONGER protects!', 'Upgraded mode', 'Lower voltage'], answer: 'Internal sacrificial MOV discs blew open—the strip NO LONGER protects!', explanation: 'Replace the strip immediately.' },
    ],
  },
  {
    id: 'sss-radio-tv-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-radio-tv',
    term: 'Third Term',
    order: 23,
    title: 'Repair Ethics & Service Costing',
    summary: 'Transparent bench diagnostic fees, genuine spare parts vs fakes, never swapping healthy customer boards, intake receipts, warranties, and profitable repair pricing.',
    readMinutes: 10,
    introduction:
      'Skill gets customers inside your shop once; **unbreakable honesty** keeps them referring their entire family and office for ten years! Fair diagnostic fees, genuine parts, clear receipts, and solid warranties build respected electronics brands.',
    definitions: [
      { term: 'Diagnostic / Bench Fee', meaning: 'Small honest upfront check fee paying technician skill/time even if the customer declines expensive repairs.' },
      { term: 'Intake Job Card / Receipt', meaning: 'Written tag recording owner name, phone, TV serial/model, accessories left, visible cracks, and agreed fault.' },
      { term: 'Genuine vs Counterfeit Parts', meaning: 'Fake cheap MOSFETs and low-grade capacitors blow within weeks—saving ₦500 ruins your entire shop name!' },
      { term: 'Board Swapping (Unethical)', meaning: 'Stealing healthy original boards/parts from customer sets and fitting junk—fraudulent and career-ending!' },
      { term: 'Service Warranty', meaning: 'Written 30–90 day guarantee covering ONLY the exact repaired stage (excluding fresh lightning/water/physical drops).' },
      { term: 'Costing Formula', meaning: 'Honest quote = Genuine Parts + Consumables + Skilled Bench Labour + Overhead/Risk Margin.' },
    ],
    formulas: [
      { label: 'Fair Repair Service Quote', expression: 'Price = (Parts × 1.15–1.30 markup) + Diagnostic/Labour Time + Overhead Margin', notes: 'Always confirm customer approval BEFORE buying pricey replacement mainboards or LCD LED kits!' },
    ],
    notes: [
      'Take a **smartphone photo** of every TV screen/frame at drop-off before unscrewing a single bolt—protects you politely if a customer wrongly claims a pre-existing scratch happened in your shop!',
    ],
    sections: [
      {
        heading: 'Handing Back Old Replaced Parts',
        paragraphs: [
          'Always show customers the **bulging capacitors, burnt MOSFET, or charred LED strips** you replaced! Physical proof builds massive instant trust and shows why skilled repair beats reckless guesswork.',
        ],
      },
      {
        heading: 'Honest Data & Privacy Ethics',
        paragraphs: [
          'When servicing smart TVs, phones, or decoders, NEVER browse private photos, messages, banking apps, or saved streaming passwords—professional confidentiality separates true engineers from street hustlers.',
        ],
      },
    ],
    typesList: [
      { name: 'Job Intake Tag', description: 'Tracks serial number, fault, remote/cable count, and date.' },
      { name: 'Clear Estimate Call', description: 'Wait for written/WhatsApp approval before expensive part buys.' },
      { name: 'Honest Return Policy', description: 'If unrepairable (cracked glass), return intact with zero parts missing.' },
    ],
    characteristics: [
      'Charge fairly for labour and expertise—not wildly guessing prices by how fancy a customer’s car looks!',
      'Label warranties clearly so storm/spill damage isn’t confused with repair defects.',
    ],
    advantages: [
      'Trustworthy shops quickly earn lucrative school, hotel, church, and corporate maintenance retainers.',
    ],
    disadvantages: [
      'Using fake bargain capacitors triggers painful angry repeat callbacks that kill profit.',
    ],
    table: {
      title: 'Ethical Standards vs Bad Habits',
      headers: ['Situation', 'Poor Habit (Kills Business)', 'Ethical Professional Standard'],
      rows: [
        ['Customer declines repair', 'Steal good fuse/capacitor out', 'Reassemble cleanly intact; collect bench fee'],
        ['Spare part sourcing', 'Cheapest unbranded fake', 'Genuine/tested 105°C quality parts'],
        ['Old damaged parts', 'Hide them secretly', 'Return/show owner burnt components removed'],
        ['Pre-existing screen crack', 'Ignore at drop-off', 'Photograph & log on intake receipt immediately'],
      ],
    },
    diagram: {
      title: 'Transparent Repair Workflow',
      ascii:
        '   Intake Photo/Receipt ─► Diagnose ─► Quote & Approval\n' +
        '                                              │\n' +
        '   Warranty + Old Parts ◄─ 2hr Burn-In ◄─ Fix w/ Genuine Parts',
      description: 'Every transparent step locks customer respect and protects your workshop legally.',
    },
    workedExamples: [
      {
        problem: 'A 43-inch LED TV repair uses a genuine LED backlight kit costing ₦32,000, consumables (tape/paste/solder) ₦2,000, and bench labour/risk fee ₦26,000. Calculate total fair bill and net labour earnings.',
        steps: [
          'Total parts + consumables = 32,000 + 2,000 = ₦34,000.',
          'Total client quote = 34,000 + 26,000 = ₦60,000.',
          'After workshop rent/power (~₦6,000 allocation), net take-home ≈ ₦20,000 (with 90-day warranty!).',
        ],
        answer: '₦60,000 transparent quote (far cheaper than buying a new TV!).',
      },
    ],
    keyPoints: [
      'Photograph physical condition and record serial numbers on intake job tags.',
      'Always obtain approval before costly parts and return replaced burnt components.',
      'Respect customer privacy and install genuine parts backed by clear written warranties.',
    ],
    topicSummary: 'Honest job cards, genuine components, privacy ethics, and fair diagnostic pricing build enduring profitable repair studios.',
    practiceQuestions: [
      { question: 'Why should technicians photograph a TV’s screen and casing upon drop-off before opening it?', options: ['For social media', 'Documents pre-existing scratches or cracks fairly on the intake record', 'Tests backlight', 'Measures ohms'], answer: 'Documents pre-existing scratches or cracks fairly on the intake record', explanation: 'Prevents unfair blame disputes at pickup.' },
      { question: 'What is the smartest practice when replacing burnt capacitors or LED backlight strips on a customer’s TV?', options: ['Toss secretly immediately', 'Keep and show the customer the removed faulty parts as transparent proof', 'Charge extra to hide them', 'Paint them'], answer: 'Keep and show the customer the removed faulty parts as transparent proof', explanation: 'Builds instant lasting customer trust.' },
      { question: 'If a customer drops off a phone or smart TV for repair, viewing their private gallery or messages is:', options: ['Standard test', 'Serious violation of professional privacy ethics', 'Required by warranty', 'Good marketing'], answer: 'Serious violation of professional privacy ethics', explanation: 'Always maintain strict customer confidentiality.' },
      { question: 'Why do cheap counterfeit MOSFETs/capacitors actually hurt workshop profit in the long run?', options: ['Better shine', 'Rapid early failures cause angry repeat callbacks wasting extra labour and reputation', 'Higher warranty', 'Safer'], answer: 'Rapid early failures cause angry repeat callbacks wasting extra labour and reputation', explanation: 'Quality parts pay for themselves immediately.' },
      { question: 'When should a technician purchase an expensive replacement mainboard for a client’s TV?', options: ['Without telling client', 'ONLY after stating total price clearly and obtaining approval', 'Before diagnosing', 'Using random board'], answer: 'ONLY after stating total price clearly and obtaining approval', explanation: 'Avoids abandoned unpaid repaired TVs sitting on shelves.' },
      { question: 'What fair upfront charge covers diagnostic skill and bench time if a client rejects a repair quote?', options: ['Confiscate remote', 'Agreed diagnostic / inspection fee', 'Double TV price', 'Keep battery'], answer: 'Agreed diagnostic / inspection fee', explanation: 'Honours professional knowledge transparently.' },
    ],
  },
  {
    id: 'sss-radio-tv-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-radio-tv',
    term: 'Third Term',
    order: 24,
    title: 'E-Waste Disposal Safety',
    summary: 'Hazardous metals in electronics (lead, mercury, cadmium, brominated plastics), never burning scrap PCBs, CRT implosion danger, battery recycling, and Nigerian NESREA compliance.',
    readMinutes: 10,
    introduction:
      'Throwing dead TVs into drainage gutters or open-burning copper wires poisons Nigeria’s soil, rivers, and children’s lungs with **lead, mercury, and dioxins**! Responsible technicians follow safe **Reduce–Repair–Reuse–Recycle** practices every day.',
    definitions: [
      { term: 'E-Waste (WEEE)', meaning: 'Discarded electrical and electronic gadgets: dead TVs, phones, PCBs, batteries, fluorescent tubes, cables.' },
      { term: 'Heavy Metal Toxins', meaning: '**Lead** (old solder/CRT glass), **Mercury** (old CCFL LCD backlights), **Cadmium** (older NiCd batteries)—damage brains & kidneys!' },
      { term: 'Open-Burning Hazard', meaning: 'Torching PVC cable jackets and circuit boards releases deadly **dioxin fumes** and black toxic ash contaminating food crops.' },
      { term: 'CRT Implosion & Lead Glass', meaning: 'Old thick box-TV picture tubes hold strong vacuum pressure and toxic leaded glass—never smash with hammers!' },
      { term: 'Component Harvesting (Reuse)', meaning: 'Safely pulling healthy speakers, heatsinks, fuses, and relays from dead donor boards to repair other gadgets.' },
      { term: 'NESREA Guidelines', meaning: 'National Environmental Standards and Regulations Enforcement Agency regulating responsible Nigerian e-waste collection.' },
    ],
    formulas: [
      { label: 'Sustainable E-Waste Hierarchy', expression: '1. Repair  →  2. Reuse/Harvest  →  3. Licensed Recycle  →  4. Never Open-Burn!', notes: 'Every TV repaired cleanly keeps kilograms of toxic metals OUT of community landfills!' },
    ],
    notes: [
      'Older pre-2010 flat-screen LCDs used thin glass **CCFL fluorescent tubes** containing **mercury vapour**—never snap them bare-handed inside closed rooms!',
    ],
    sections: [
      {
        heading: 'Safe Sorting Inside the Workshop',
        paragraphs: [
          'Keep separate labeled bins for: (1) scrap lithium/lead-acid batteries (tape terminals to stop short fires!), (2) bare aluminium/copper metal scrap, (3) whole donor PCBs for spare parts, and (4) hazardous tubes/bulging caps awaiting licensed recyclers.',
        ],
      },
      {
        heading: 'Protecting Your Own Long-Term Health',
        paragraphs: [
          'Wash hands thoroughly with soap and water after sorting dusty scrap boards, avoid eating food directly at soldering/scrapping benches, and wear N95 dust masks and safety glasses when dismantling aged cracked electronics.',
        ],
      },
    ],
    typesList: [
      { name: 'Lead (Pb)', description: 'Brain/kidney toxin in older solder and CRT funnel glass.' },
      { name: 'Mercury (Hg)', description: 'Neurotoxin inside aged CCFL LCD backlight tubes.' },
      { name: 'Lithium / Acid Batteries', description: 'Fire & corrosive acid leak risk if dumped loose.' },
    ],
    characteristics: [
      'Tape exposed terminals on scrap lithium batteries before placing inside recycling buckets.',
      'Route scrap metals and dead boards to certified licensed e-waste hubs (not gutters!).',
    ],
    advantages: [
      'Salvaging healthy relays, connectors, and heatsinks cuts spare-part costs while shrinking waste.',
    ],
    disadvantages: [
      'Open-burning cables leaks permanent poisons straight into local air, soil, and groundwater.',
    ],
    table: {
      title: 'Common E-Waste Components & Hazards',
      headers: ['Item', 'Toxic Risk', 'Safe Action'],
      rows: [
        ['Old PVC cable scrap', 'Dioxin gas when burned', 'Strip mechanically / sell to recycler'],
        ['Dead Li-ion / Car batteries', 'Fire / acid / lead contamination', 'Tape terminals → licensed recycler'],
        ['Old CCFL LCD tubes', 'Mercury vapour', 'Keep unbroken → hazardous collection'],
        ['Old CRT glass tubes', 'Implosion shards + lead glass', 'Never smash → authorized e-waste centre'],
      ],
    },
    diagram: {
      title: 'Circular Responsible Workshop Flow',
      ascii:
        '   Dead Device ─► [Repair?] ─Yes─► Back to Customer!\n' +
        '                     │ No\n' +
        '                     ▼\n' +
        '             [Harvest Good Parts] ─► [Sorted Bins] ─► Licensed Recycler',
      description: 'Repairs and safe component harvesting keep valuable resources circulating cleanly.',
    },
    workedExamples: [
      {
        problem: 'A small repair shop collects 18 dead lithium-ion batteries and 24 scrap circuit boards over two months. State the safest 3 steps to store and dispose of them.',
        steps: [
          '1. Tape over every exposed battery terminal to prevent accidental short-circuit workshop fires.',
          '2. Store batteries separately inside a cool dry non-metal fire-safe bucket away from direct sun.',
          '3. Hand BOTH sorted batteries and non-harvestable PCBs to an authorized NESREA-registered e-waste recycler—never burn or dump in gutters!',
        ],
        answer: 'Tape terminals, separate safely, and deliver to a licensed e-waste recycler.',
      },
    ],
    keyPoints: [
      'Never burn scrap PVC cables or circuit boards in open air (deadly dioxins!).',
      'Older CCFL LCD tubes hold mercury; CRT tubes hold leaded glass under vacuum.',
      'Tape battery terminals, harvest reusable parts, and use licensed NESREA-compliant recyclers.',
    ],
    topicSummary: 'Repairing first, harvesting spares safely, taping battery terminals, and using licensed recyclers protect Nigerian health and rivers.',
    practiceQuestions: [
      { question: 'Why is open-air burning of scrap electronics and PVC wires to recover copper extremely dangerous?', options: ['Wastes matches', 'Releases poisonous dioxins, heavy-metal fumes, and toxic ash into air and soil', 'Hardens copper', 'Too cold'], answer: 'Releases poisonous dioxins, heavy-metal fumes, and toxic ash into air and soil', explanation: 'Causes severe respiratory, cancer, and water pollution risks.' },
      { question: 'Which toxic neurotoxin hides inside thin glass CCFL backlight tubes of older LCD TVs?', options: ['Plain water', 'Mercury vapour', 'Nitrogen gas', 'Salt'], answer: 'Mercury vapour', explanation: 'Handle intact without snapping.' },
      { question: 'Before tossing scrap lithium batteries into a dry recycling box, technicians should ALWAYS:', options: ['Soak in water', 'Hammer them flat', 'Tape over exposed terminals to prevent short-circuit fires', 'Burn the plastic'], answer: 'Tape over exposed terminals to prevent short-circuit fires', explanation: 'Prevents metal contacts touching and igniting.' },
      { question: 'Which Nigerian federal agency oversees proper environmental e-waste collection and disposal standards?', options: ['FRSC', 'NESREA', 'NIPOST', 'NFF'], answer: 'NESREA', explanation: 'National Environmental Standards and Regulations Enforcement Agency.' },
      { question: 'What is the highest-priority eco-friendly choice on the e-waste hierarchy?', options: ['Dump in river', 'Repair and reuse equipment safely', 'Open-burn cables', 'Smash CRT tubes'], answer: 'Repair and reuse equipment safely', explanation: 'Extends product life and keeps toxic metals out of landfills.' },
      { question: 'Why should technicians NEVER smash old thick glass CRT TV picture tubes with hammers?', options: ['Attracts dust', 'Dangerous vacuum implosion shards and toxic leaded glass dust', 'Loud echo', 'Breaks hammers'], answer: 'Dangerous vacuum implosion shards and toxic leaded glass dust', explanation: 'Heavy implosion throws razor glass forcefully outward.' },
    ],
  },
];
