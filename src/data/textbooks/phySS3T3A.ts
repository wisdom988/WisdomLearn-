import type {LessonTopic} from '../../types';

export const PHY_SS3_T3A_TOPICS: LessonTopic[] = [
  {
    "id": "ss3-phy-7",
    "classLevel": "SS3",
    "term": "Third Term",
    "subject": "physics",
    "order": 17,
    "title": "Electrolysis & Cells (Physics View)",
    "summary": "Conduction of electricity through liquids, Faraday’s first and second laws of electrolysis, electrochemical equivalent z, copper voltameter calibration, and primary vs secondary cells.",
    "readMinutes": 19,
    "notes": [],
    "introduction": "While free electrons carry electric current through copper wires, mobile positive and negative ions carry charge through aqueous salt solutions and molten compounds. Electrolysis converts electrical energy into chemical change—plating metals, refining pure copper, and calibrating ammeters—while electrochemical cells reverse the process to turn chemical energy into electrical EMF. This chapter focuses on the quantitative physics of ionic conduction, Faraday’s laws, voltameters, and real cell performance (internal resistance, polarization, and secondary battery storage).",
    "definitions": [
      {
        "term": "Electrolyte",
        "meaning": "An aqueous solution or molten ionic compound containing free mobile cations and anions capable of conducting electric current accompanied by chemical decomposition."
      },
      {
        "term": "Electrochemical Equivalent (z)",
        "meaning": "The mass of a substance deposited or liberated at an electrode when a steady electric charge of 1 coulomb (1 A for 1 s) passes through the electrolyte; measured in kg C⁻¹ (or g C⁻¹)."
      },
      {
        "term": "Faraday’s Constant (F)",
        "meaning": "The total electric charge carried by one mole of singly charged ions (electrons): F = N_A × e ≈ 96,500 C mol⁻¹."
      },
      {
        "term": "Voltameter (Coulometer)",
        "meaning": "An electrolytic cell (e.g., copper or silver voltameter) used to measure electric charge passed or calibrate an ammeter accurately from the mass of metal deposited."
      },
      {
        "term": "Polarization (in Primary Cells)",
        "meaning": "The accumulation of insulating hydrogen gas bubbles on the positive copper electrode of a simple voltaic cell, raising internal resistance and sharply dropping terminal voltage."
      },
      {
        "term": "Local Action",
        "meaning": "Wasteful chemical corrosion of an impure zinc anode in an acid cell even when no external current is drawn, prevented by amalgamating the zinc with mercury."
      },
      {
        "term": "Battery Capacity (Ah)",
        "meaning": "The total electric charge a rechargeable cell can deliver before full discharge, measured in ampere-hours (1 Ah = 3,600 C)."
      }
    ],
    "formulas": [
      {
        "label": "Faraday’s First Law of Electrolysis",
        "expression": "m = z Q = z I t",
        "notes": "m in kg (or g); z in kg C⁻¹ (or g C⁻¹); I in A; t in s."
      },
      {
        "label": "Faraday’s Second Law & Chemical Equivalent",
        "expression": "m₁ / m₂ = z₁ / z₂ = (M₁/n₁) / (M₂/n₂)",
        "notes": "Same charge Q passing through series voltameters deposits masses proportional to M/n."
      },
      {
        "label": "Electrochemical Equivalent from Molar Mass",
        "expression": "z = M / (n F)",
        "notes": "M = molar mass; n = ionic valency (electrons per ion); F = 96,500 C mol⁻¹."
      },
      {
        "label": "Cell Terminal Voltage & Energy Efficiency",
        "expression": "V = E − I r,   P_out = I V,   E_elec = E I t",
        "notes": "During charging of a secondary battery: V_charge = E + I r."
      }
    ],
    "sections": [
      {
        "heading": "Faraday’s Laws & Ammeter Calibration with a Voltameter",
        "paragraphs": [
          "Michael Faraday established two exact quantitative laws of electrolysis. First, the mass m of substance liberated at an electrode is directly proportional to the total electric charge Q = It passed (m = zIt). Second, when the same quantity of charge passes through different electrolytes connected in series, the masses liberated are proportional to their chemical equivalents (molar mass divided by valency, M/n). In physics practicals, a copper voltameter placed in series with a suspect ammeter measures the true steady current I_true = Δm / (zt), allowing students to calculate the ammeter’s exact scale error (ΔI = I_meter − I_true)."
        ]
      },
      {
        "heading": "Primary Cells, Defects & Depolarization",
        "paragraphs": [
          "A simple voltaic cell (copper and zinc dipped in dilute H₂SO₄) produces ~1.0 V but suffers two serious defects: local action (zinc impurities form miniature short-circuits, cured by zinc amalgamation) and polarization (hydrogen bubbles coat the copper plate, cured by oxidizing depolarizers such as MnO₂ in Leclanché dry cells or K₂Cr₂O₇ in bichromate cells). Modern alkaline cells replace acidic ammonium chloride paste with potassium hydroxide, achieving higher current capability and longer shelf life."
        ]
      },
      {
        "heading": "Secondary (Rechargeable) Accumulators",
        "paragraphs": [
          "Unlike primary cells discarded once chemicals exhaust, secondary cells—lead-acid car batteries (2.0 V per cell, 6 cells = 12 V) and lithium-ion phone packs (3.7 V nominal)—restore their original chemistry when driven backward by an external DC charger (V_charge = E + Ir). Lead-acid plates stay immersed in dilute H₂SO₄ whose relative density falls from ~1.28 (fully charged) to ~1.15 (discharged), easily checked with a hydrometer. Proper care forbids deep discharge, short-circuiting, or dry plates."
        ]
      }
    ],
    "typesList": [
      {
        "name": "Strong electrolytes",
        "description": "dilute H₂SO₄, NaCl(aq — , CuSO₄(aq)) vs Weak (ethanoic acid)"
      },
      {
        "name": "Copper / silver voltameters",
        "description": "precision coulometry & ammeter calibration"
      },
      {
        "name": "Simple voltaic cell & Leclanché dry cell",
        "description": "primary, non-rechargeable"
      },
      {
        "name": "Daniell cell",
        "description": "stable 1.08 V reference cell using CuSO₄ depolarizer"
      },
      {
        "name": "Lead-acid accumulator & Lithium-ion cell",
        "description": "secondary, rechargeable"
      }
    ],
    "characteristics": [
      "In liquids, positive ions (cations) migrate to the cathode (−) and negative ions (anions) to the anode (+).",
      "Raising electrolyte temperature lowers ionic viscosity and decreases resistance (opposite to metals).",
      "Electroplating connects the object to be coated as the cathode and the pure coating metal as the anode.",
      "Series voltameters always receive identical charge Q = It, directly testing Faraday’s second law.",
      "Rechargeable cells have very low internal resistance (r ~0.01–0.1 Ω), enabling huge car-starter currents."
    ],
    "advantages": [
      "Electroplating protects steel tools and bumpers from rust while adding attractive metallic finishes.",
      "Electrolytic refining produces 99.99% pure copper essential for low-loss electrical cables.",
      "Lead-acid batteries supply high surge currents reliably for engines and backup inverters.",
      "Lithium-ion cells pack high energy density into light, portable phones, laptops, and EVs."
    ],
    "disadvantages": [
      "Primary dry cells generate non-reusable landfill waste and drop voltage sharply under heavy loads.",
      "Lead-acid batteries are heavy, contain corrosive acid, and vent explosive hydrogen during overcharging.",
      "High-current electrolysis consumes substantial electrical energy in industrial aluminium smelting.",
      "Polarization and internal resistance waste chemical energy as heat inside working cells."
    ],
    "table": {
      "title": "Electrolysis & Cells (Physics View) — Key Comparison",
      "headers": [
        "Feature",
        "Simple Voltaic Cell",
        "Leclanché Dry Cell",
        "Lead-Acid Accumulator",
        "Lithium-Ion Cell"
      ],
      "rows": [
        [
          "Type",
          "Primary",
          "Primary",
          "Secondary (rechargeable)",
          "Secondary (rechargeable)"
        ],
        [
          "EMF per Cell",
          "~1.0 V",
          "1.5 V",
          "2.0 V (12 V = 6 cells)",
          "3.6 – 3.7 V"
        ],
        [
          "Electrolyte",
          "Dilute H₂SO₄",
          "NH₄Cl paste",
          "Dilute H₂SO₄",
          "Lithium salt organic gel"
        ],
        [
          "Internal Resistance",
          "High",
          "Moderate (~0.5–1 Ω)",
          "Very low (~0.02 Ω)",
          "Very low (~0.05 Ω)"
        ],
        [
          "Typical Use",
          "Lab demonstration",
          "Torches, remotes, clocks",
          "Cars, solar inverters",
          "Phones, laptops, EVs"
        ]
      ]
    },
    "diagram": {
      "title": "Copper Voltameter Circuit for Ammeter Calibration",
      "ascii": "      +----[ Battery ]----( Switch )----[ Rheostat ]----+\n      |                                                 |\n      |                                             [Ammeter A]\n      |                                                 |\n      +--- Anode (+)   CuSO4(aq)   Cathode (-) ---------+\n           (Cu plate)  solution    (clean weighed Cu)\n                       Cu²⁺ ===>   (gains mass Δm = z I t)",
      "description": "A DC source drives steady current through a rheostat, test ammeter, and copper voltameter. Comparing Δm/(zt) with the ammeter reading reveals the exact instrument error."
    },
    "workedExamples": [
      {
        "problem": "Mass of Copper Deposited & Ammeter Calibration: A steady current indicated as 1.95 A by an ammeter passes through a copper voltameter for 30 minutes, increasing the cathode mass by 1.188 g. Calculate the true current and ammeter error. (z_Cu = 3.30 × 10⁻⁴ g C⁻¹)",
        "steps": [
          "Convert time: t = 30 × 60 = 1800 s.",
          "From m = z I_true t: I_true = m / (z t) = 1.188 / (3.30 × 10⁻⁴ × 1800).",
          "Denominator = 0.594 g A⁻¹ ⇒ I_true = 1.188 / 0.594 = 2.00 A.",
          "Ammeter error = I_meter − I_true = 1.95 − 2.00 = −0.05 A (reads 0.05 A too low)."
        ],
        "answer": "I_true = 2.00 A; ammeter reads 0.05 A low."
      },
      {
        "problem": "Faraday’s Second Law: Series Silver & Copper Voltameters: A copper voltameter and a silver voltameter are wired in series. If 0.635 g of copper deposits on the copper cathode, what mass of silver deposits? (z_Cu = 3.30 × 10⁻⁴ g C⁻¹, z_Ag = 1.118 × 10⁻³ g C⁻¹)",
        "steps": [
          "Since they are in series, charge Q is identical: m_Ag / m_Cu = z_Ag / z_Cu.",
          "m_Ag = 0.635 × (1.118 × 10⁻³) / (3.30 × 10⁻⁴) = 0.635 × 3.388 ≈ 2.15 g."
        ],
        "answer": "m_Ag ≈ 2.15 g."
      },
      {
        "problem": "Computing Electrochemical Equivalent & Charging Voltage: (a) Calculate z for trivalent aluminium (M = 27 g mol⁻¹, n = 3, F = 96,500 C mol⁻¹). (b) A 12 V lead-acid battery (r = 0.08 Ω) is charged at 5.0 A. Find the required charger terminal voltage.",
        "steps": [
          "(a) z_Al = M / (nF) = 27 / (3 × 96,500) = 27 / 289,500 ≈ 9.33 × 10⁻⁵ g C⁻¹ (9.33 × 10⁻⁸ kg C⁻¹).",
          "(b) During charging, charger must overcome EMF and internal drop: V_charge = E + Ir = 12 + (5.0 × 0.08) = 12.4 V."
        ],
        "answer": "z_Al ≈ 9.33 × 10⁻⁸ kg C⁻¹; V_charge = 12.4 V."
      }
    ],
    "keyPoints": [
      "Faraday’s first law: m = zIt. Second law: m₁/m₂ = z₁/z₂ for equal charge in series.",
      "Electrochemical equivalent z = M/(nF), where F = 96,500 C mol⁻¹.",
      "Always connect the object to be electroplated as the cathode (−).",
      "Amalgamating zinc stops local action; MnO₂ depolarizers stop hydrogen polarization.",
      "When discharging: V = E − Ir. When charging a secondary battery: V = E + Ir."
    ],
    "topicSummary": "Ionic conduction obeys Faraday’s laws (m = zIt, m₁/m₂ = z₁/z₂), turning electrolysis into a precision charge-measurement tool via copper and silver voltameters. Electrochemical cells reverse the process: primary cells rely on depolarizers to combat polarization, while secondary batteries recharge when driven at V = E + Ir.",
    "practiceQuestions": [
      {
        "question": "1. State Faraday’s first and second laws of electrolysis.",
        "answer": "First law: the mass of a substance deposited or liberated at an electrode is directly proportional to the total electric charge passed (m = zIt). Second law: when the same charge passes through different electrolytes, the masses deposited are proportional to their chemical equivalents (M/n)."
      },
      {
        "question": "2. Why should a metal spoon being silver-plated be connected to the negative terminal of the battery?",
        "answer": "Because positive silver ions (Ag⁺) are attracted to the negative cathode, where they gain electrons and deposit cleanly onto the spoon as solid silver metal."
      },
      {
        "question": "3. Explain the difference between local action and polarization in a simple voltaic cell and how each is corrected.",
        "answer": "Local action is hydrogen bubbling off impure zinc even on open circuit (fixed by amalgamating zinc with mercury). Polarization is hydrogen gas insulating the copper anode during current flow (fixed by adding an oxidizing depolarizer like MnO₂)."
      },
      {
        "question": "4. How long must a steady 4.0 A current flow through CuSO₄ solution to deposit 3.96 g of copper? (z_Cu = 3.30 × 10⁻⁴ g C⁻¹)",
        "answer": "t = m / (zI) = 3.96 / (3.30×10⁻⁴ × 4.0) = 3.96 / 1.32×10⁻³ = 3000 s = 50 minutes."
      },
      {
        "question": "5. A 12 V, 60 Ah car battery is charged from flat. How many coulombs of charge does it hold?",
        "answer": "Q = 60 Ah × 3600 s h⁻¹ = 216,000 C (2.16 × 10⁵ C)."
      },
      {
        "question": "6. How do you check the state of charge of a lead-acid battery without connecting a voltmeter?",
        "answer": "Measure the relative density (specific gravity) of its sulphuric acid electrolyte using a hydrometer: ~1.28 indicates fully charged, while ~1.15 indicates discharged."
      }
    ]
  },
  {
    "id": "ss3-phy-8",
    "classLevel": "SS3",
    "term": "Third Term",
    "subject": "physics",
    "order": 18,
    "title": "Basic Electronics & Semiconductors",
    "summary": "AC-to-DC rectification (half-wave & full-wave bridge), capacitor ripple smoothing, Zener diode voltage regulation, basic op-amp/amplifier circuits, sensors, and integrated circuits.",
    "readMinutes": 19,
    "notes": [],
    "introduction": "Nearly every modern appliance plugs into 230 V, 50 Hz alternating mains yet its microchips require rock-steady 5 V or 12 V direct current. Converting messy AC into smooth regulated DC—and amplifying tiny microphone or sensor signals into loudspeaker power—is the core job of practical basic electronics. Building on diode and transistor fundamentals, this chapter examines half-wave and full-wave bridge rectifiers, capacitor filter smoothing, Zener voltage stabilizers, sensor dividers (LDR/thermistor), and integrated circuits (ICs).",
    "definitions": [
      {
        "term": "Rectification",
        "meaning": "The process of converting bidirectional alternating current (AC) into unidirectional direct current (DC) using one or more semiconductor diodes."
      },
      {
        "term": "Ripple Voltage (V_ripple)",
        "meaning": "The small residual periodic AC fluctuation remaining superimposed on the smoothed DC output voltage after a rectifier and filter capacitor."
      },
      {
        "term": "Smoothing Capacitor (Filter)",
        "meaning": "A large electrolytic capacitor placed in parallel across a rectifier’s load resistor that charges at voltage peaks and discharges gently during troughs to keep DC steady."
      },
      {
        "term": "Zener Diode",
        "meaning": "A specially doped silicon diode engineered to operate continuously in reverse breakdown at a sharp, fixed Zener voltage (V_Z) to regulate DC supply rails."
      },
      {
        "term": "Light-Dependent Resistor (LDR)",
        "meaning": "A cadmium-sulphide photoresistor whose electrical resistance falls sharply from megohms in darkness to hundreds of ohms in bright sunlight."
      },
      {
        "term": "Thermistor (NTC)",
        "meaning": "A thermally sensitive semiconductor resistor whose resistance drops markedly as temperature rises, widely used in digital thermometers and overheat cutouts."
      },
      {
        "term": "Integrated Circuit (IC)",
        "meaning": "A complete miniature electronic circuit containing dozens to billions of transistors, diodes, resistors, and capacitors fabricated together on a single tiny silicon chip."
      }
    ],
    "formulas": [
      {
        "label": "Peak-to-Peak Ripple Voltage (Full-Wave)",
        "expression": "V_ripple ≈ I_load / (2 f C)",
        "notes": "For half-wave rectifier, factor of 2 disappears: V_ripple ≈ I_load / (f C)."
      },
      {
        "label": "Voltage Divider Sensor Output",
        "expression": "V_out = V_in × [ R₂ / (R₁ + R₂) ]",
        "notes": "Connect an LDR or thermistor as R₁ or R₂ to trigger transistor switches."
      },
      {
        "label": "Voltage Gain of Amplifier Stage",
        "expression": "A_v = V_out / V_in,   Power Gain A_p = A_v × A_i",
        "notes": "In decibels: Gain(dB) = 20 log₁₀(V_out / V_in)."
      },
      {
        "label": "Zener Series Current-Limiting Resistor",
        "expression": "R_s = (V_in − V_Z) / (I_Z + I_load)",
        "notes": "Protects the Zener diode while holding load voltage strictly at V_Z."
      }
    ],
    "sections": [
      {
        "heading": "Half-Wave vs Full-Wave Bridge Rectification",
        "paragraphs": [
          "A single diode in series with an AC transformer secondary allows only positive half-cycles through—blocking negative half-cycles completely (half-wave rectification). Its output pulsates at supply frequency f (50 Hz) with large gaps and wastes half the available energy. A four-diode bridge rectifier solves this elegantly: during positive half-cycles two diagonal diodes conduct downward through the load; during negative half-cycles the other two diodes steer current the SAME direction through the load! Output pulses twice per cycle (ripple frequency = 2f = 100 Hz) with far higher average DC voltage."
        ]
      },
      {
        "heading": "Capacitor Smoothing & Zener Voltage Regulation",
        "paragraphs": [
          "Pulsating DC hums audibly in radios and resets digital processors. Adding a large electrolytic capacitor (say 1000 µF) across the load smooths those dips: the capacitor charges rapidly to peak voltage (~V₀ − 1.4 V in a silicon bridge) and discharges slowly through the load between peaks. Using a larger capacitance C or drawing less current cuts ripple dramatically (V_ripple ≈ I / 2fC). Finally, a reverse-biased Zener diode paired with a series resistor clamps the output strictly to V_Z (e.g., 5.1 V or 9.0 V) even if mains voltage surges or dips."
        ]
      },
      {
        "heading": "Sensor Circuits, Amplifiers & Integrated Circuits",
        "paragraphs": [
          "Automated electronics combines sensors with voltage dividers and transistor switches. Putting an LDR in the lower leg of a divider makes V_out drop in bright daylight (turning streetlamps OFF) and rise above 0.7 V at dusk (turning a switching transistor and relay ON). Similarly, an NTC thermistor replaces the LDR in fire alarms and battery temperature monitors. Operational amplifiers (op-amps) and packaged ICs (like the 555 timer or 7805 regulator) shrink complex multi-transistor stages into reliable, low-cost black epoxy chips."
        ]
      }
    ],
    "typesList": [
      {
        "name": "Half-wave rectifier",
        "description": "1 diode; output ripple = f = 50 Hz; low efficiency"
      },
      {
        "name": "Full-wave centre-tapped rectifier",
        "description": "2 diodes + split transformer"
      },
      {
        "name": "Full-wave bridge rectifier",
        "description": "4 diodes; standard in phone chargers; ripple = 2f = 100 Hz"
      },
      {
        "name": "Shunt Zener diode regulator",
        "description": "clamps reverse voltage at fixed V_Z"
      },
      {
        "name": "Analog ICs",
        "description": "op-amps, 7805 linear regulators — vs Digital ICs (microcontrollers, CPUs)"
      },
      {
        "name": "Electronic sensors",
        "description": "LDR (light), NTC thermistor (heat), piezoelectric crystal (pressure/sound)"
      }
    ],
    "characteristics": [
      "A silicon bridge drops ~1.4 V (two forward diodes in series) below peak transformer voltage V₀.",
      "Full-wave rectification doubles ripple frequency (50 Hz → 100 Hz), making smoothing twice as effective.",
      "A Zener diode is ALWAYS operated in reverse bias to regulate voltage.",
      "Larger time constant τ = R_load C yields smoother DC with lower ripple voltage.",
      "Electrolytic smoothing capacitors are polarized and explode if installed backward across DC."
    ],
    "advantages": [
      "Full-wave bridge + capacitor + Zener gives clean, stable DC from noisy 230 V mains.",
      "ICs dramatically reduce solder joints, wiring faults, power consumption, and board size.",
      "LDR and thermistor dividers automate lighting, irrigation, and safety alarms cheaply.",
      "Solid-state regulators respond in microseconds to sudden load or mains fluctuations."
    ],
    "disadvantages": [
      "Linear Zener and 7805 regulators dissipate excess voltage difference as waste heat.",
      "Electrolytic filter capacitors dry out and lose capacitance over years in hot climates.",
      "Static electricity (ESD) or reversed polarity quickly destroys sensitive ICs and MOSFETs.",
      "High-frequency switch-mode supplies (SMPS) produce electromagnetic interference unless shielded."
    ],
    "table": {
      "title": "Basic Electronics & Semiconductors — Key Comparison",
      "headers": [
        "Rectifier Feature",
        "Half-Wave (1 Diode)",
        "Full-Wave Bridge (4 Diodes)",
        "Bridge + Capacitor + Zener"
      ],
      "rows": [
        [
          "Number of Diodes",
          "1",
          "4",
          "4 + Zener diode"
        ],
        [
          "Output Ripple Frequency",
          "f (50 Hz)",
          "2f (100 Hz)",
          "Minimal ripple (regulated)"
        ],
        [
          "Diode Voltage Drop",
          "~0.7 V",
          "~1.4 V",
          "Clamped tightly at V_Z"
        ],
        [
          "Waveform Shape",
          "Isolated positive humps",
          "Continuous positive humps",
          "Flat steady DC line"
        ],
        [
          "Typical Application",
          "Simple battery trickle",
          "DC heaters / motors",
          "Phones, radios, computers"
        ]
      ]
    },
    "diagram": {
      "title": "Complete Regulated AC-to-DC Power Supply Block Diagram",
      "ascii": "230V AC     Step-Down      Bridge      Smoothing     Zener       Load\n 50 Hz ---> Transformer -> Rectifier -> Capacitor -> Regulator -> (5V DC)\n  ~~~         (12V AC)     (4 diodes)    (===)        (V_Z)\n                 ~~~        /\\/\\/\\      ~~~~~~       -------",
      "description": "Standard linear DC power supply pipeline: transformer lowers mains voltage, four-diode bridge converts AC to pulsating 100 Hz DC, parallel capacitor smooths troughs, and Zener diode clamps output to constant DC."
    },
    "workedExamples": [
      {
        "problem": "DC Peak Output & Ripple Voltage of a Bridge Rectifier: A step-down transformer delivers 12 V r.m.s. at 50 Hz to a silicon bridge rectifier (2 × 0.7 V drop) feeding a 1000 µF smoothing capacitor and a 0.15 A load. Calculate (a) peak smoothed voltage and (b) approximate peak-to-peak ripple voltage.",
        "steps": [
          "(a) Transformer secondary peak: V₀ = V_rms × √2 = 12 × 1.414 = 16.97 V.",
          "Subtract two conducting silicon diodes: V_DC(peak) = 16.97 − 1.40 ≈ 15.6 V.",
          "(b) Full-wave ripple: V_ripple ≈ I_load / (2 f C) = 0.15 / (2 × 50 × 1.0 × 10⁻³) = 0.15 / 0.10 = 1.50 V."
        ],
        "answer": "V_DC(peak) ≈ 15.6 V; V_ripple ≈ 1.50 V peak-to-peak."
      },
      {
        "problem": "Sizing a Zener Diode Series Resistor: An unregulated 12.0 V DC rail feeds a 5.0 V Zener diode holding a load drawing 40 mA. If the minimum Zener current for tight regulation is 10 mA, calculate the required series resistor R_s and power wasted in R_s.",
        "steps": [
          "Total current through R_s: I_total = I_load + I_Z = 40 mA + 10 mA = 50 mA = 0.050 A.",
          "Voltage dropped across R_s: V_R = 12.0 − 5.0 = 7.0 V.",
          "R_s = V_R / I_total = 7.0 / 0.050 = 140 Ω.",
          "Power dissipated in R_s: P = V_R × I_total = 7.0 × 0.050 = 0.35 W (use a 0.5 W or 1 W resistor)."
        ],
        "answer": "R_s = 140 Ω; power dissipated = 0.35 W."
      },
      {
        "problem": "LDR Dusk-Activated Streetlight Voltage Divider: A 9.0 V battery powers a fixed 10 kΩ resistor in series with an LDR connected to ground. Calculate V_out across the LDR (a) in bright sunlight (R_LDR = 500 Ω) and (b) at dusk (R_LDR = 40 kΩ).",
        "steps": [
          "(a) Bright daylight: V_out = 9.0 × [500 / (10,000 + 500)] = 9.0 × 0.0476 ≈ 0.43 V (<0.7 V, transistor OFF).",
          "(b) At dusk: V_out = 9.0 × [40,000 / (10,000 + 40,000)] = 9.0 × 0.80 = 7.20 V (>0.7 V, transistor ON!)."
        ],
        "answer": "Daylight: 0.43 V (lamp OFF); Dusk: 7.20 V (lamp ON)."
      }
    ],
    "keyPoints": [
      "A full-wave bridge rectifier converts both half-cycles of AC into unidirectional DC at ripple frequency 2f.",
      "Smoothing capacitor C placed in parallel reduces ripple: V_ripple ≈ I / (2fC).",
      "Zener diodes operate in reverse breakdown to clamp DC output strictly at V_Z.",
      "LDR resistance drops in light; NTC thermistor resistance drops with heat.",
      "Voltage divider V_out = V_in [R₂/(R₁+R₂)] converts sensor changes into switching signals for transistors."
    ],
    "topicSummary": "Practical DC power supplies step down AC mains, rectify both half-cycles with a four-diode bridge (ripple 2f), smooth troughs with a parallel electrolytic capacitor, and stabilize output via a reverse-biased Zener diode. Voltage-divider sensors (LDR, thermistor) and integrated circuits automate sensing, timing, and amplification.",
    "practiceQuestions": [
      {
        "question": "1. State two advantages of a full-wave bridge rectifier over a half-wave rectifier.",
        "answer": "(1) It utilizes both positive and negative half-cycles, producing roughly double the average DC power. (2) Its output ripple frequency is 2f (100 Hz vs 50 Hz), requiring a much smaller smoothing capacitor for the same ripple voltage."
      },
      {
        "question": "2. Explain briefly how a parallel capacitor smooths the pulsating output of a bridge rectifier.",
        "answer": "As voltage rises to each peak, the capacitor charges rapidly. As rectifier voltage falls between peaks, the capacitor discharges slowly through the load resistor, bridging the troughs and keeping DC output nearly constant."
      },
      {
        "question": "3. How must a Zener diode be connected across a load to act as a voltage stabilizer, and why is a series resistor mandatory?",
        "answer": "It must be connected in parallel with the load in REVERSE bias. The series resistor drops the excess supply voltage (V_in − V_Z) and limits current so the Zener does not overheat and burn out."
      },
      {
        "question": "4. An amplifier accepts a 20 mV input signal and outputs 1.6 V. Calculate its linear voltage gain and gain in decibels.",
        "answer": "A_v = 1.6 / 0.020 = 80. Gain(dB) = 20 log₁₀(80) = 20 × 1.903 ≈ 38.1 dB."
      },
      {
        "question": "5. A 50 Hz full-wave rectifier uses a 2000 µF capacitor supplying 0.40 A. Estimate the ripple voltage.",
        "answer": "V_ripple ≈ I / (2fC) = 0.40 / (2 × 50 × 2.0×10⁻³) = 0.40 / 0.20 = 2.0 V peak-to-peak."
      },
      {
        "question": "6. Sketch or describe how you would wire an NTC thermistor in a voltage divider to switch ON a cooling fan when temperature rises.",
        "answer": "Connect the NTC thermistor in the TOP leg (to +V) and a fixed resistor in the BOTTOM leg (to ground), taking V_out across the fixed resistor to a transistor base. As temperature rises, thermistor resistance drops, pushing V_out above 0.7 V and switching the fan ON."
      }
    ]
  },
  {
    "id": "ss3-phy-9",
    "classLevel": "SS3",
    "term": "Third Term",
    "subject": "physics",
    "order": 19,
    "title": "Gravitational Field & Satellite Motion",
    "summary": "Newton’s universal law of gravitation, gravitational field intensity and potential, orbital velocity, Kepler’s third law, geostationary parking orbits, escape velocity, and total satellite energy.",
    "readMinutes": 21,
    "notes": [],
    "introduction": "The very same inverse-square pull that drops a mango from a tree keeps the Moon circling Earth, planets orbiting the Sun, and Nigerian communications satellites (such as NigComSat-1R) parked permanently above the equator. Newton’s law of universal gravitation unites earthly falling with celestial mechanics. In this chapter we quantify gravitational field strength, gravitational potential energy, circular orbital speed, Kepler’s harmonic law, geostationary orbits, escape velocity, and total orbital energy.",
    "definitions": [
      {
        "term": "Gravitational Field Strength (g)",
        "meaning": "The gravitational force experienced per unit mass placed at a point in a gravitational field (g = F/m = GM/r²), measured in N kg⁻¹ (equivalent to m s⁻²)."
      },
      {
        "term": "Gravitational Potential (φ or V_g)",
        "meaning": "The work done per unit mass in bringing a small test mass from infinity to a point in a gravitational field (φ = −GM/r), measured in J kg⁻¹ (always negative for attractive mass)."
      },
      {
        "term": "Orbital Velocity (v_o)",
        "meaning": "The exact tangential speed required for a satellite to remain in a stable circular orbit of radius r around a planet: v_o = √(GM/r)."
      },
      {
        "term": "Escape Velocity (v_e)",
        "meaning": "The minimum vertical launch speed required for an unpowered object to leave a planet’s gravitational field completely and reach infinity with zero speed: v_e = √(2GM/R) = √(2gR)."
      },
      {
        "term": "Geostationary (Parking) Orbit",
        "meaning": "A circular equatorial orbit located ~35,800 km above Earth’s surface in which a satellite travels west-to-east with period exactly 24 hours, appearing motionless above one spot."
      },
      {
        "term": "Kepler’s Third Law",
        "meaning": "The square of a planet’s or satellite’s orbital period is directly proportional to the cube of its mean orbital radius: T² = (4π² / GM) r³."
      },
      {
        "term": "Weightlessness (Free Fall)",
        "meaning": "The apparent zero-weight sensation experienced by astronauts inside an orbiting spacecraft because both astronaut and cabin accelerate continuously downward at the same g toward Earth."
      }
    ],
    "formulas": [
      {
        "label": "Newton’s Law of Universal Gravitation",
        "expression": "F = G M m / r²",
        "notes": "G = 6.67 × 10⁻¹¹ N m² kg⁻²; r = centre-to-centre distance (m)."
      },
      {
        "label": "Field Strength & Variation with Altitude",
        "expression": "g = GM / r²,   g_h = g₀ [ R / (R + h) ]²",
        "notes": "R_Earth ≈ 6.37 × 10⁶ m (6,400 km); g₀ ≈ 9.81 m s⁻²."
      },
      {
        "label": "Circular Orbital Speed & Escape Speed",
        "expression": "v_o = √(GM / r) = √(g r),   v_e = √(2GM / R) = √(2 g R)",
        "notes": "At Earth’s surface: v_o ≈ 7.9 km s⁻¹; v_e = √2 v_o ≈ 11.2 km s⁻¹."
      },
      {
        "label": "Kepler’s 3rd Law & Total Satellite Energy",
        "expression": "T² = (4π² / GM) r³,   E_total = K + U = −GMm / (2r)",
        "notes": "Note K = +GMm/(2r) and U = −GMm/r; negative E_total confirms a bound orbit."
      }
    ],
    "sections": [
      {
        "heading": "Newton’s Inverse-Square Law & Gravitational Potential",
        "paragraphs": [
          "Every two masses attract each other with force F = GMm/r². Doubling separation cuts the pull to one quarter. Near Earth’s surface, g = GM/R² ≈ 9.8 m s⁻²; at an altitude equal to one Earth radius (r = 2R), gravity falls to g/4 ≈ 2.45 m s⁻²—NOT zero! Astronauts float not because gravity vanishes in space (at the ISS, 400 km up, g is still ~8.7 m s⁻²!), but because the station falls continuously around Earth’s curvature. Because gravity is purely attractive, physicists assign zero potential at infinity; bound locations inside the field therefore carry negative gravitational potential φ = −GM/r."
        ]
      },
      {
        "heading": "Orbital Mechanics, Kepler’s Third Law & Geostationary Satellites",
        "paragraphs": [
          "Equating gravitational pull to required centripetal force (GMm/r² = mv²/r) yields circular orbital speed v_o = √(GM/r). Remarkably, satellite mass m cancels out—every satellite at the same altitude travels at the same speed! Substituting v_o = 2πr/T produces Kepler’s third law: T² = (4π²/GM)r³. A geostationary satellite orbits eastward right above the equator at r ≈ 42,200 km from Earth’s centre (altitude ~35,800 km), matching Earth’s 24-hour spin so satellite TV dishes stay pointed at one fixed spot in the sky."
        ]
      },
      {
        "heading": "Escape Velocity & Total Mechanical Energy of Orbits",
        "paragraphs": [
          "To escape Earth’s gravity well completely, initial kinetic energy ½mv_e² must cancel negative potential energy −GMm/R, yielding v_e = √(2GM/R) = √(2gR) ≈ 11.2 km s⁻¹ (independent of projectile mass). Notice v_e = √2 × v_o! Because an orbiting satellite has K = +½GMm/r and U = −GMm/r, its total energy is E = −GMm/(2r). Counter-intuitively, light atmospheric drag makes a low-Earth satellite LOSE total energy, fall to a smaller radius r, and actually SPEED UP!"
        ]
      }
    ],
    "typesList": [
      {
        "name": "Low-Earth Orbit",
        "description": "LEO, 300–2,000 km — ISS, Earth-observation, weather imaging"
      },
      {
        "name": "Medium-Earth Orbit",
        "description": "MEO, ~20,200 km — GPS / navigation satellite constellations"
      },
      {
        "name": "Geostationary Equatorial Orbit",
        "description": "GEO, ~35,800 km — communications, TV broadcast (NigComSat)"
      },
      {
        "name": "Polar orbit",
        "description": "passes over North & South Poles for full-globe daily mapping"
      },
      {
        "name": "Natural satellites",
        "description": "Earth’s Moon, Jupiter’s Galilean moons"
      }
    ],
    "characteristics": [
      "Gravitational force is always attractive and obeys the exact inverse-square law (1/r²).",
      "Both orbital speed v_o and escape speed v_e are independent of the satellite’s mass.",
      "Closer orbits require HIGHER speed and SHORTER period (T² ∝ r³).",
      "Geostationary satellites must orbit directly over the equator, eastward, with T = 24 hours.",
      "Escape velocity is always exactly √2 ≈ 1.414 times the surface circular orbital speed."
    ],
    "advantages": [
      "Just three geostationary satellites spaced 120° apart provide near-global TV and telecom coverage.",
      "GPS satellites allow centimetre-to-metre positioning for aviation, shipping, and mapping.",
      "Weather satellites give days of advance warning for cyclones, droughts, and floods.",
      "Space telescopes escape atmospheric distortion to observe deep-universe phenomena."
    ],
    "disadvantages": [
      "Launching 1 kg to orbit costs thousands of dollars and consumes vast rocket propellant.",
      "Geostationary distance (~35,800 km) causes ~0.24 s round-trip signal delay (latency).",
      "Growing orbital space debris threatens active satellites with catastrophic collisions.",
      "Solar storms and cosmic radiation degrade satellite solar panels and electronics."
    ],
    "table": {
      "title": "Gravitational Field & Satellite Motion — Key Comparison",
      "headers": [
        "Orbit Type",
        "Typical Altitude (h)",
        "Orbital Period (T)",
        "Approx. Speed",
        "Main Application"
      ],
      "rows": [
        [
          "Low-Earth (LEO)",
          "400 – 1,500 km",
          "~90 – 115 min",
          "~7.7 km s⁻¹",
          "ISS, earth imaging, Starlink"
        ],
        [
          "Medium-Earth (MEO)",
          "~20,200 km",
          "~12 hours",
          "~3.9 km s⁻¹",
          "GPS / GNSS navigation"
        ],
        [
          "Geostationary (GEO)",
          "~35,800 km",
          "24 hours",
          "~3.07 km s⁻¹",
          "TV broadcast, telecoms"
        ],
        [
          "Lunar Orbit",
          "~384,400 km",
          "27.3 days",
          "~1.02 km s⁻¹",
          "Earth’s natural Moon"
        ]
      ]
    },
    "diagram": {
      "title": "Circular Satellite Orbit & Gravitational Potential Well",
      "ascii": "              --> v_o = √(GM/r)  (tangential)\n                  o  Satellite (mass m)\n                / |\n               /  | F_g = GMm/r² (toward Earth centre)\n              |   v   r = R + h\n              |  (E) Earth (mass M, radius R)\n               \\      /\n                '----'  Geostationary: T = 24 h, h ≈ 35,800 km",
      "description": "A satellite moves tangentially at v_o = √(GM/r) while Earth’s gravitational attraction continuously supplies the exact inward centripetal force mv_o²/r needed to bend its path into a circle."
    },
    "workedExamples": [
      {
        "problem": "Escape Velocity from Earth & Altitude Gravity: Taking R = 6.40 × 10⁶ m and g₀ = 9.80 m s⁻², calculate (a) Earth’s surface escape velocity and (b) gravitational field strength at an altitude of 6,400 km.",
        "steps": [
          "(a) v_e = √(2 g₀ R) = √(2 × 9.80 × 6.40 × 10⁶) = √(1.2544 × 10⁸) = 1.12 × 10⁴ m s⁻¹ = 11.2 km s⁻¹.",
          "(b) Total radius r = R + h = 6,400 + 6,400 = 12,800 km = 2R.",
          "g_h = g₀ (R / r)² = 9.80 × (1/2)² = 9.80 / 4 = 2.45 m s⁻²."
        ],
        "answer": "v_e = 11.2 km s⁻¹; g_h = 2.45 m s⁻²."
      },
      {
        "problem": "Geostationary Satellite Orbital Radius & Altitude: Calculate the orbital radius r and altitude h above Earth for a geostationary satellite (T = 86,400 s). Given: G = 6.67 × 10⁻¹¹ N m² kg⁻², M = 5.98 × 10²⁴ kg, R = 6.37 × 10⁶ m.",
        "steps": [
          "Kepler’s 3rd law: r³ = G M T² / (4π²).",
          "Numerator: 6.67 × 10⁻¹¹ × 5.98 × 10²⁴ × (86,400)² = 2.977 × 10²⁴.",
          "Divide by 4π² (39.478): r³ = 7.541 × 10²² m³.",
          "Cube root: r = (7.541 × 10²²)^(1/3) ≈ 4.225 × 10⁷ m (42,250 km).",
          "Altitude: h = r − R = 42,250 − 6,370 = 35,880 km."
        ],
        "answer": "r ≈ 4.23 × 10⁷ m; altitude h ≈ 35,880 km."
      },
      {
        "problem": "Total Mechanical Energy of a 500 kg Satellite: A 500 kg satellite orbits Earth at r = 7.0 × 10⁶ m. Calculate its kinetic energy K, potential energy U, and total energy E. (GM = 3.99 × 10¹⁴ m³ s⁻²)",
        "steps": [
          "Kinetic energy: K = +GMm / (2r) = (3.99 × 10¹⁴ × 500) / (2 × 7.0 × 10⁶) = 1.425 × 10¹⁰ J (+14.25 GJ).",
          "Potential energy: U = −GMm / r = −2K = −2.85 × 10¹⁰ J (−28.5 GJ).",
          "Total energy: E = K + U = −1.425 × 10¹⁰ J (−14.25 GJ)."
        ],
        "answer": "K = +14.25 GJ; U = −28.5 GJ; E = −14.25 GJ."
      }
    ],
    "keyPoints": [
      "Newton’s law: F = GMm/r²; g = GM/r²; potential φ = −GM/r.",
      "Orbital speed v_o = √(GM/r); escape speed v_e = √(2GM/R) = √2 v_o (≈11.2 km s⁻¹ on Earth).",
      "Kepler’s third law: T² = (4π²/GM) r³ — T² is proportional to r³.",
      "Geostationary satellites orbit eastward above the equator with T = 24 h at h ≈ 35,800 km.",
      "Total satellite energy E = −GMm/(2r) is negative because the satellite is gravitationally bound."
    ],
    "topicSummary": "Universal gravitation (F = GMm/r²) governs falling bodies, planetary orbits, and space satellites. Balancing gravity with centripetal force yields v_o = √(GM/r), Kepler’s third law (T² ∝ r³), geostationary orbits at ~35,800 km, escape speed v_e = √(2gR), and bound total energy E = −GMm/(2r).",
    "practiceQuestions": [
      {
        "question": "1. State the three conditions a satellite must satisfy to remain in a geostationary orbit above Nigeria.",
        "answer": "(1) Orbital period exactly equal to Earth’s rotation period (24 hours). (2) Moves in the same west-to-east direction as Earth’s spin. (3) Lies directly in Earth’s equatorial plane at an altitude of ~35,800 km."
      },
      {
        "question": "2. Why do astronauts inside the International Space Station feel weightless even though Earth’s gravity there is ~89% as strong as on the ground?",
        "answer": "Both astronauts and the station are in continuous free fall toward Earth with the same centripetal acceleration g, so the floor exerts zero normal contact reaction force on their feet."
      },
      {
        "question": "3. Show that escape velocity equals √2 times the circular orbital velocity just above a planet’s surface.",
        "answer": "Orbital speed: v_o = √(GM/R). Escape speed requires ½mv_e² = GMm/R ⇒ v_e = √(2GM/R) = √2 × √(GM/R) = √2 v_o."
      },
      {
        "question": "4. If a planet’s orbital radius around the Sun is 4 times Earth’s orbital radius, find its orbital period in Earth years.",
        "answer": "By Kepler’s 3rd law, (T_p / T_E)² = (r_p / r_E)³ = 4³ = 64 ⇒ T_p / T_E = √64 = 8 Earth years."
      },
      {
        "question": "5. Why is gravitational potential defined as negative everywhere near a massive planet?",
        "answer": "Because potential is set to zero at infinite separation, and gravity is purely attractive; positive external work must be supplied to pull a mass out to infinity, so bound points have energy below zero."
      },
      {
        "question": "6. A planet has twice Earth’s mass and twice Earth’s radius. Find its surface gravity g_p in terms of g_E.",
        "answer": "g_p = G(2M)/(2R)² = (2/4)(GM/R²) = 0.5 g_E (≈4.9 m s⁻²)."
      }
    ]
  },
  {
    "id": "ss3-physics-t3-s1",
    "classLevel": "SS3",
    "term": "Third Term",
    "subject": "physics",
    "order": 20,
    "title": "WAEC Optics & Mechanics Practicals",
    "summary": "Step-by-step mastery of WAEC Physics Paper III practical exams: simple pendulum, helical spring, moments, optical pins/rectangular glass prism, converging lens, table formatting, graph plotting, and precautions.",
    "readMinutes": 21,
    "notes": [],
    "introduction": "Paper III (Practical Physics) contributes a decisive share of your final WAEC grade—yet students routinely lose easy marks on table formatting, decimal places, cramped graphs, misread slopes, and vague precautions. Mechanics experiments (simple pendulum, metre-rule moments, helical spring) and optics experiments (rectangular glass block, triangular prism, converging lens) appear repeatedly every year. This chapter gives you an examiner-tested toolkit covering exact procedures, derived tables, slope triangles, and high-scoring precautions.",
    "definitions": [
      {
        "term": "Composite Data Table",
        "meaning": "A single neat ruled table listing raw readings (to exact instrument precision) alongside calculated columns (e.g., T, T², 1/u, 1/v) with full name, symbol, and SI unit in every column header."
      },
      {
        "term": "Line of Best Fit",
        "meaning": "A single crisp straight line drawn with a transparent ruler through plotted data points so that points lie as symmetrically balanced on both sides of the line as possible."
      },
      {
        "term": "Large Slope Triangle",
        "meaning": "A right-angled triangle drawn directly on the best-fit line spanning at least 50–70% of the plotted graph length to minimize percentage reading error when calculating Δy / Δx."
      },
      {
        "term": "Parallax Error",
        "meaning": "Apparent shift in the position of a pointer, pin, or meniscus relative to a scale when viewed obliquely; eliminated by placing the eye strictly perpendicular to the scale."
      },
      {
        "term": "Zero Error",
        "meaning": "A systematic offset read by an instrument (stop-watch, metre rule, vernier caliper, spring balance) when the true quantity being measured is zero."
      },
      {
        "term": "Concordant Oscillation Timing",
        "meaning": "Timing 20 complete small-angle swings twice (t₁ and t₂), averaging t_avg = (t₁+t₂)/2, and dividing by 20 to sharply reduce human reaction-time error."
      },
      {
        "term": "Method of No-Parallax (Optics)",
        "meaning": "Aligning a search pin with an optical image so that both move together without relative separation when the observer shifts their head slightly sideways."
      }
    ],
    "formulas": [
      {
        "label": "Simple Pendulum Slope Formula for g",
        "expression": "T² = (4π² / g) L   ⇒   g = 4π² / slope",
        "notes": "Plot T² (s²) on y-axis against L (m) on x-axis; ensure L is in metres!"
      },
      {
        "label": "Helical Spring Slope Formula for Force Constant k",
        "expression": "m = (k / g) e   ⇒   k = g × slope (of m vs e)",
        "notes": "Or plot extension e (m) vs load F (N): slope = 1/k."
      },
      {
        "label": "Converging Lens Reciprocal Graph",
        "expression": "1/v = −1/u + 1/f",
        "notes": "Plot 1/v vs 1/u: slope ≈ −1; both x- and y-intercepts equal 1/f."
      },
      {
        "label": "Glass Block Refraction Graph",
        "expression": "sin i = n × sin r   ⇒   n = slope",
        "notes": "Plot sin i (y-axis) vs sin r (x-axis) passing through origin (0,0)."
      }
    ],
    "sections": [
      {
        "heading": "Scoring Full Marks on Tables, Calculations & Graphs",
        "paragraphs": [
          "WAEC examiners check decimal consistency strictly: every metre-rule length must be recorded to 1 d.p. in cm (e.g., 50.0, 60.0) or 3 d.p. in m (0.500, 0.600); stopwatch times to 2 d.p. (or 1 d.p. if analogue); calculated trig ratios like sin i and sin r to 3 or 4 d.p. Label BOTH graph axes with quantity, symbol, and unit (e.g., T² (s²)), choose simple scales (1, 2, 5, 10 units per 2 cm—never 3, 7, or 9!), plot small neat crosses (×) or circled dots (⊙) covering at least 70% of the graph sheet, and pick triangle vertices that fall cleanly on grid intersections."
        ]
      },
      {
        "heading": "Core Mechanics Practicals (Pendulum, Moments & Spring)",
        "paragraphs": [
          "For the simple pendulum, measure length L from the underside of the split cork/clamp to the CENTRE of the brass bob (L_eff = thread + radius). Keep swing angle small (<10°), avoid draughts/ceiling fans, and time 20 oscillations twice. For principle of moments on a metre rule, first record the natural centre of gravity G (usually near 50.0 cm), balance carefully away from fans, and read knife-edge positions vertically to avoid parallax. For Hooke’s law springs, verify the pointer returns to original zero reading after removing each mass so the elastic limit is never exceeded."
        ]
      },
      {
        "heading": "Core Optics Practicals (Glass Block, Prism & Lens)",
        "paragraphs": [
          "In rectangular glass block and triangular prism pin-tracing experiments, press optical pins strictly vertical, keep pins P₁ and P₂ at least 5–6 cm apart for accurate sighting, trace block outlines sharply with a fine pencil, and measure angles from the NORMAL (never the glass face!) with a protractor. In converging lens experiments, focus a distant window cleanly on a white screen first to estimate focal length f, then place object distances u > f (e.g., 1.2f to 2.5f) so real inverted images remain crisp on the screen."
        ]
      }
    ],
    "typesList": [
      {
        "name": "Simple pendulum",
        "description": "T² vs L → find g and bob/clamp offset"
      },
      {
        "name": "Helical spring / cantilever",
        "description": "extension e vs mass m → find spring constant k and g"
      },
      {
        "name": "Metre rule moments",
        "description": "clockwise vs anticlockwise balances → find unknown mass or G"
      },
      {
        "name": "Rectangular glass block / triangular prism",
        "description": "sin i vs sin r → find refractive index n"
      },
      {
        "name": "Converging lens",
        "description": "uv vs u+v, or 1/v vs 1/u → determine focal length f"
      }
    ],
    "characteristics": [
      "At least 5 distinct sets of readings (typically 5–6 rows) are required for a valid WAEC best-fit line.",
      "Never connect data points dot-to-dot in a zig-zag; draw one smooth best-fit straight line.",
      "Write precautions in PAST TENSE (\"I avoided parallax error...\"), specific to the apparatus used.",
      "Never force a best-fit line through the origin unless theory specifically demands it AND data agrees.",
      "Always evaluate calculated slope and final constant to 3 significant figures with correct SI units."
    ],
    "advantages": [
      "Large slope triangles slash reading uncertainty below 1–2%.",
      "Repeating 20-oscillation timings twice catches accidental miscounts immediately.",
      "Plotting linear graphs automatically averages random errors and exposes outlier readings.",
      "Past-tense specific precautions guarantee full marks on the WAEC precaution rubric."
    ],
    "disadvantages": [
      "Badly chosen scales (e.g., 3 units per 2 cm) make plotting slow and invite arithmetic blunders.",
      "Measuring angle from the glass surface instead of the normal invalidates the entire refraction graph.",
      "Conical/circular swinging ruins simple pendulum period accuracy.",
      "Dull pencils and thick dots lose marks for imprecise plotting."
    ],
    "table": {
      "title": "WAEC Optics & Mechanics Practicals — Key Comparison",
      "headers": [
        "Experiment",
        "y-axis vs x-axis",
        "Slope Meaning",
        "Key Precaution (Past Tense)"
      ],
      "rows": [
        [
          "Simple Pendulum",
          "T² (s²) vs L (m)",
          "4π² / g",
          "I kept angular amplitude small (<10°) and avoided draughts."
        ],
        [
          "Hooke’s Law Spring",
          "e (m) vs m (kg)",
          "g / k",
          "I avoided parallax when reading the pointer and stayed within elastic limit."
        ],
        [
          "Glass Block Refraction",
          "sin i vs sin r",
          "Refractive index n",
          "I kept optical pins strictly vertical and spaced ≥5 cm apart."
        ],
        [
          "Converging Lens",
          "1/v (cm⁻¹) vs 1/u (cm⁻¹)",
          "−1 (intercepts = 1/f)",
          "I ensured optical centres of screen, lens, and object were collinear."
        ]
      ]
    },
    "diagram": {
      "title": "Standard WAEC Graph Layout with Large Slope Triangle",
      "ascii": "T² (s²)\n 2.8 +                          /  x\n 2.4 +                       / x\n 2.0 +                    / |\n 1.6 +              x  /    | Δy = 2.40 - 1.20\n 1.2 +               /|     |    = 1.20 s²\n 0.8 +          x  /  +-----+\n 0.4 +        /         Δx = 0.60 - 0.30 = 0.30 m\n   0 +----+----+----+----+----+----> L (m)\n     0   0.2  0.4  0.6  0.8  1.0\n   Slope = Δy / Δx = 4.00 s² m⁻¹  ==>  g = 4π² / 4.00 = 9.87 m s⁻²",
      "description": "A compliant WAEC graph with clear axis labels and units, balanced points around one straight best-fit line, and a large dashed slope triangle spanning more than half the line."
    },
    "workedExamples": [
      {
        "problem": "Calculating g from a Simple Pendulum T² vs L Graph: From a neat best-fit line of T² (y-axis, s²) against L (x-axis, m), two widely spaced grid intersections read (0.200 m, 0.80 s²) and (0.850 m, 3.42 s²). Determine the slope and acceleration due to gravity g.",
        "steps": [
          "Slope s = ΔT² / ΔL = (3.42 − 0.80) / (0.850 − 0.200) = 2.62 / 0.650 = 4.031 s² m⁻¹.",
          "Since T² = (4π²/g) L: g = 4π² / s = 4 × (3.142)² / 4.031.",
          "4π² = 39.48 ⇒ g = 39.48 / 4.031 ≈ 9.79 m s⁻²."
        ],
        "answer": "Slope = 4.03 s² m⁻¹; g ≈ 9.79 m s⁻²."
      },
      {
        "problem": "Refractive Index from a Glass Block Refraction Table: In a rectangular glass block trace, an angle of incidence i = 40.0° gives angle of refraction r = 25.0°. Compute sin i, sin r (to 4 d.p.), and the refractive index n.",
        "steps": [
          "sin 40.0° = 0.6428.",
          "sin 25.0° = 0.4226.",
          "n = sin i / sin r = 0.6428 / 0.4226 ≈ 1.52."
        ],
        "answer": "sin i = 0.6428, sin r = 0.4226, n ≈ 1.52."
      },
      {
        "problem": "Focal Length from Converging Lens Intercepts: A student plots 1/v against 1/u for a converging lens. The best-fit line cuts the 1/u axis at 0.066 cm⁻¹ and the 1/v axis at 0.068 cm⁻¹. Estimate the focal length f.",
        "steps": [
          "Both intercepts approximate 1/f. Average them: 1/f = (0.066 + 0.068) / 2 = 0.067 cm⁻¹.",
          "f = 1 / 0.067 ≈ 14.9 cm (≈15.0 cm)."
        ],
        "answer": "f ≈ 14.9 cm."
      }
    ],
    "keyPoints": [
      "Always include full physical name, symbol, and unit in every table header and graph axis.",
      "Record raw measurements consistently to instrument precision (e.g., 50.0 cm, NOT 50 cm).",
      "Use neat simple scales (1, 2, 5, 10 per 2 cm) covering ≥70% of the graph page.",
      "Draw a LARGE slope triangle directly on the best-fit line; read coordinates strictly from the line, not raw table rows.",
      "Write 2–3 specific past-tense precautions linked directly to the apparatus used."
    ],
    "topicSummary": "High scores in WAEC Paper III optics and mechanics practicals rest on disciplined technique: consistent decimal places, composite unit-labelled tables, clean best-fit lines with large slope triangles, exact normal-referenced angles, small-angle pendulum timing, and specific past-tense precautions.",
    "practiceQuestions": [
      {
        "question": "1. Why do examiners instruct students to time 20 oscillations of a simple pendulum instead of a single oscillation?",
        "answer": "Human stopwatch reaction-time error (~0.2 s) causes a huge ~10–20% error on one swing. Spreading that same 0.2 s error across 20 swings reduces percentage error to ~0.5–1%."
      },
      {
        "question": "2. State three mistakes students commonly make when plotting WAEC Physics graphs.",
        "answer": "(1) Using awkward scales like 3 or 7 units per 2 cm. (2) Connecting points dot-to-dot instead of drawing one best-fit straight line. (3) Drawing tiny slope triangles or forgetting axis labels and units."
      },
      {
        "question": "3. In a rectangular glass block experiment, why should sighting pins P₁ and P₂ be placed at least 5 cm apart?",
        "answer": "Greater pin separation minimizes angular alignment error when sighting the incident ray line, yielding much cleaner angles of incidence and refraction."
      },
      {
        "question": "4. Give two specific past-tense precautions for a converging lens focal-length experiment.",
        "answer": "(1) I avoided parallax error when reading object and image positions on the metre rule. (2) I ensured the illuminated object, lens optical centre, and screen lay along the same horizontal principal axis (or I switched to a darkened corner to obtain sharp images)."
      },
      {
        "question": "5. A pendulum graph of L (y-axis, m) vs T² (x-axis, s²) has slope 0.248 m s⁻². Calculate g.",
        "answer": "Since L = (g / 4π²) T², slope = g / 4π² ⇒ g = 4π² × 0.248 = 39.48 × 0.248 ≈ 9.79 m s⁻²."
      },
      {
        "question": "6. What is wrong with a student writing \"Length = 40, 50, 60, 70\" in a metre-rule column?",
        "answer": "Missing unit (cm or m) and missing consistent decimal place matching metre-rule precision (0.1 cm). It should read \"L / cm: 40.0, 50.0, 60.0, 70.0\"."
      }
    ]
  }
];
