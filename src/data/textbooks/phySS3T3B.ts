import type {LessonTopic} from '../../types';

export const PHY_SS3_T3B_TOPICS: LessonTopic[] = [
  {
    "id": "ss3-physics-t3-s2",
    "classLevel": "SS3",
    "term": "Third Term",
    "subject": "physics",
    "order": 21,
    "title": "WAEC Electricity Practicals",
    "summary": "High-scoring techniques for WAEC electricity labs: metre bridge, potentiometer, Ohm’s law / resistivity wire, finding cell EMF and internal resistance r, tight contacts, and avoiding wire heating.",
    "readMinutes": 20,
    "notes": [],
    "introduction": "Electricity practicals—metre bridge unknown resistance, potentiometer EMF comparison, Ohm’s law resistivity wire, and finding a battery’s internal resistance r—are staples of WAEC Paper III. Unlike mechanics, loose crocodile clips, dirty jockey tips, and Joule heating can corrupt readings invisibly within seconds. This chapter walks you through exact circuit diagrams, linear graph forms, null-deflection technique, and examiner-approved electrical precautions.",
    "definitions": [
      {
        "term": "Null Deflection Method",
        "meaning": "Adjusting a sliding jockey along a bridge or potentiometer wire until the centre-zero galvanometer reads strictly 0, meaning zero current is drawn from the test branch."
      },
      {
        "term": "Metre Bridge",
        "meaning": "A practical 100 cm uniform-wire version of the Wheatstone bridge used to determine an unknown resistance R from the balance length l: R / X = l / (100 − l)."
      },
      {
        "term": "Potentiometer",
        "meaning": "A long uniform resistance wire (usually 100 cm) carrying steady current that measures true cell EMF without drawing current, unlike an ordinary voltmeter."
      },
      {
        "term": "Balance Point (l)",
        "meaning": "The exact position along a metre-bridge or potentiometer wire at which the galvanometer needle stays undeflected at zero."
      },
      {
        "term": "Jockey",
        "meaning": "A knife-edged metallic sliding contact tapped lightly (never dragged!) onto a resistance wire to locate the balance point without scraping wire thickness."
      },
      {
        "term": "Key / Switch Precaution",
        "meaning": "Opening the battery key between successive readings to stop continuous current from heating the wire (changing its resistance) and draining the cell."
      },
      {
        "term": "Internal Resistance Plot (V vs I or 1/I vs R)",
        "meaning": "Linearization of V = E − Ir (slope = −r, intercept = E) or 1/I = (1/E)R + (r/E) used to extract EMF E and internal resistance r accurately."
      }
    ],
    "formulas": [
      {
        "label": "Metre Bridge Balance Equation",
        "expression": "R / X = l / (100 − l)",
        "notes": "Swap R and X and average to cancel end-correction errors!"
      },
      {
        "label": "Potentiometer EMF Comparison",
        "expression": "E₁ / E₂ = l₁ / l₂",
        "notes": "Valid only while driver cell maintains constant current along the wire."
      },
      {
        "label": "Internal Resistance via Ammeter & Resistance Box",
        "expression": "1 / I = (1 / E) R + (r / E)",
        "notes": "Plot 1/I (y) vs R (x): slope = 1/E, y-intercept = r/E, x-intercept = −r."
      },
      {
        "label": "Resistivity of a Resistance Wire",
        "expression": "ρ = (π d² / 4) × slope   (of R vs L)",
        "notes": "Measure wire diameter d at 3–5 points with a micrometer screw gauge."
      }
    ],
    "sections": [
      {
        "heading": "Mastering the Metre Bridge & Potentiometer",
        "paragraphs": [
          "In a metre bridge, always confirm first that touching the jockey near the 0 cm end and the 100 cm end deflects the galvanometer to OPPOSITE sides—if both deflect the same way, check polarity, loose brass-strip screws, or broken resistors! Tap the jockey gently rather than sliding it forcefully (scraping ruins the wire’s uniform cross-section). Ideal balance points fall between 30 cm and 70 cm where percentage error is smallest. In a potentiometer, make sure the driver battery’s EMF exceeds every test cell’s EMF and that both positive terminals join the exact same 0 cm end of the wire."
        ]
      },
      {
        "heading": "Linearizing Ohm’s Law, Resistivity & Internal Resistance",
        "paragraphs": [
          "WAEC often omits a voltmeter and asks you to read current I while changing resistance box values R (typically 1, 2, 3, 4, 5, 6 Ω). Since E = I(R + r), taking reciprocals gives the straight-line form 1/I = (1/E)R + r/E. Plotting 1/I (A⁻¹) on the y-axis against R (Ω) on the x-axis produces a clean rising straight line: E = 1/slope, and the negative x-intercept equals −r directly! For wire resistivity, plot resistance R (or V/I) against length L (m): ρ = A × slope, remembering to halve micrometer diameter d (in metres!) when computing area A = πd²/4."
        ]
      },
      {
        "heading": "Diagnostic Checklist & High-Scoring Electrical Precautions",
        "paragraphs": [
          "Before recording a single value, inspect terminals, remove oxide with emery paper if needed, verify zero error on ammeter/voltmeter/micrometer, and make a quick test run across the full range. During the exam, keep the key closed ONLY while taking each reading so current never heats the nichrome/constantan wire and battery EMF stays steady. Report 2–3 exact past-tense precautions referencing these real actions."
        ]
      }
    ],
    "typesList": [
      {
        "name": "Metre bridge",
        "description": "determine unknown resistance X or series/parallel resistor combinations"
      },
      {
        "name": "Potentiometer",
        "description": "compare two EMFs E₁/E₂ or find internal resistance r = R(l₁/l₂ − 1 — )"
      },
      {
        "name": "Resistance-wire Ohm’s law",
        "description": "determine resistivity ρ or EMF & internal resistance"
      },
      {
        "name": "Voltmeter–ammeter method",
        "description": "V = E − Ir graph → E and r"
      },
      {
        "name": "Kirchhoff / parallel-branch verification",
        "description": "current/voltage readings across networks"
      }
    ],
    "characteristics": [
      "Metre-bridge balance fails to show opposite deflections if wiring polarity or contact strips are loose.",
      "Percentage error in l/(100−l) is minimized when l ≈ 50 cm (keep within 30–70 cm).",
      "Potentiometer measures true EMF because zero current flows from the test cell at balance.",
      "Opening the key between readings prevents both wire heating and cell polarization.",
      "Always convert wire diameter from mm to m (×10⁻³) before computing resistivity ρ in Ω m."
    ],
    "advantages": [
      "Null-deflection instruments avoid voltmeter loading errors and yield high accuracy.",
      "1/I vs R plots require only a single ammeter and resistance box to extract both E and r.",
      "Swapping bridge gaps eliminates contact/end-resistance asymmetry.",
      "Graphical averaging cancels small random reading fluctuations cleanly."
    ],
    "disadvantages": [
      "Sliding a jockey harshly flattens resistance wire and permanently ruins uniformity.",
      "Weak or dying driver cells cause balance points to drift continuously during a lab.",
      "Kinks in connecting wires create intermittent high-resistance faults.",
      "Failure to check micrometer zero error produces huge squared error in πd²/4."
    ],
    "table": {
      "title": "WAEC Electricity Practicals — Key Comparison",
      "headers": [
        "Experiment",
        "Circuit Graph",
        "Slope",
        "Intercept"
      ],
      "rows": [
        [
          "Ohm’s Law (wire)",
          "V (V) vs I (A)",
          "Resistance R (Ω)",
          "(0, 0)"
        ],
        [
          "Cell Terminal PD",
          "V (V) vs I (A)",
          "−r (negative internal R)",
          "y-intercept = EMF (E)"
        ],
        [
          "Resistance Box",
          "1/I (A⁻¹) vs R (Ω)",
          "1 / E",
          "y = r/E; x = −r"
        ],
        [
          "Potentiometer r",
          "1/l (cm⁻¹) vs 1/R (Ω⁻¹)",
          "r / l₁",
          "y-intercept = 1 / l₁"
        ]
      ]
    },
    "diagram": {
      "title": "Standard WAEC Metre Bridge Circuit Schematic",
      "ascii": "         [ Unknown X ]        [ Known Box R ]\n    +----(===gap 1===)---+---(===gap 2===)----+\n    |                    |                    |\n    |                 ( G )                   |\n    |                   |  Jockey (tap!)      |\n  0 |===================v=====================| 100 cm\n    |<------ l ------>|<----- (100 - l) ----->|\n    |                                         |\n    +--------[ Driver Cell ]---( Key K )------+",
      "description": "At null deflection on galvanometer G, the ratio X / R equals l / (100 − l). Always tap the jockey gently and verify opposite deflections near 0 cm and 100 cm first."
    },
    "workedExamples": [
      {
        "problem": "Unknown Resistance from Metre Bridge Balance: In a metre bridge, a known resistance R = 5.0 Ω sits in the right gap and unknown wire X in the left gap. Null deflection occurs at l = 38.5 cm from the left end. Find X.",
        "steps": [
          "Balance rule: X / R = l / (100 − l).",
          "100 − l = 100.0 − 38.5 = 61.5 cm.",
          "X = 5.0 × (38.5 / 61.5) = 5.0 × 0.6260 ≈ 3.13 Ω."
        ],
        "answer": "X ≈ 3.13 Ω."
      },
      {
        "problem": "Extracting E and r from a 1/I vs R Graph: A straight-line plot of 1/I (y-axis, A⁻¹) against resistance box R (x-axis, Ω) has slope 0.333 A⁻¹ Ω⁻¹ and y-intercept 0.40 A⁻¹. Determine cell EMF E and internal resistance r.",
        "steps": [
          "Compare 1/I = (1/E)R + (r/E) with y = mx + c.",
          "Slope m = 1/E = 0.333 ⇒ E = 1 / 0.333 ≈ 3.00 V.",
          "y-intercept c = r/E = 0.40 ⇒ r = c × E = 0.40 × 3.00 = 1.20 Ω."
        ],
        "answer": "E ≈ 3.00 V; r ≈ 1.20 Ω."
      },
      {
        "problem": "Finding Cell Internal Resistance with a Potentiometer: A Leclanché cell balances a potentiometer at l₁ = 68.0 cm on open circuit. When shunted by a 4.0 Ω resistor, the balance length drops to l₂ = 51.0 cm. Calculate its internal resistance r.",
        "steps": [
          "Use r = R (l₁ − l₂) / l₂.",
          "r = 4.0 × (68.0 − 51.0) / 51.0 = 4.0 × (17.0 / 51.0) = 4.0 × (1/3) ≈ 1.33 Ω."
        ],
        "answer": "r ≈ 1.33 Ω."
      }
    ],
    "keyPoints": [
      "Always test metre-bridge ends first to ensure opposite galvanometer deflections.",
      "Tap the jockey lightly—never drag or scrape it across the resistance wire.",
      "Open the key between readings so Joule heating does not alter wire resistance.",
      "On a 1/I vs R graph: E = 1/slope and r = E × (y-intercept) = −(x-intercept).",
      "Check zero errors on ammeters, voltmeters, and micrometers before taking measurements."
    ],
    "topicSummary": "Success in WAEC electricity practicals depends on tight clean connections, opening keys between readings, tapping jockeys gently, verifying null deflections on bridges and potentiometers, and linearizing circuit equations (V vs I, 1/I vs R, R vs L) to extract EMF, internal resistance, and resistivity accurately.",
    "practiceQuestions": [
      {
        "question": "1. Why must the jockey NEVER be dragged across the wire of a metre bridge or potentiometer?",
        "answer": "Dragging scrapes and flattens the wire unevenly, destroying its uniform cross-sectional area and invalidating the assumption that resistance is strictly proportional to length."
      },
      {
        "question": "2. State why a potentiometer measures a cell’s true EMF more accurately than a moving-coil voltmeter.",
        "answer": "At balance, zero current flows from the test cell through the potentiometer, so there is no Ir internal voltage drop. A voltmeter draws a small current, reading terminal voltage V = E − Ir slightly below E."
      },
      {
        "question": "3. Give three specific past-tense precautions for an Ohm’s law / resistance-wire practical.",
        "answer": "(1) I ensured all electrical connections were clean and tight. (2) I opened the switch immediately after each reading to avoid heating the wire. (3) I avoided parallax error when reading the ammeter and voltmeter pointers."
      },
      {
        "question": "4. What could cause a metre-bridge galvanometer to deflect to the SAME side at both 0 cm and 100 cm ends?",
        "answer": "An open circuit or broken connection in one gap, a reversed/faulty connection, or a balance point outside the wire because the unknown and known resistors differ drastically."
      },
      {
        "question": "5. A straight line of V (y) vs I (x) passes through (0.20 A, 1.40 V) and (1.20 A, 0.90 V). Find the cell EMF E and internal resistance r.",
        "answer": "Slope = (0.90 − 1.40)/(1.20 − 0.20) = −0.50 Ω ⇒ r = 0.50 Ω. Using V = E − Ir at I = 0.20 A: 1.40 = E − 0.20(0.50) ⇒ E = 1.50 V."
      },
      {
        "question": "6. Why should you aim for a metre-bridge balance length between 30 cm and 70 cm?",
        "answer": "Near the extreme ends (0 cm or 100 cm), a small reading error (±0.1 cm) creates a large percentage error in the ratio l/(100 − l) and end-correction errors become dominant."
      }
    ]
  },
  {
    "id": "ss3-physics-t3-s3",
    "classLevel": "SS3",
    "term": "Third Term",
    "subject": "physics",
    "order": 22,
    "title": "Dimensional Checks & Error Analysis",
    "summary": "Fundamental vs derived SI dimensions ([M], [L], [T], [I], [Θ]), homogeneity testing of equations, deriving formula exponents, absolute/relative/percentage errors, and uncertainty propagation.",
    "readMinutes": 19,
    "notes": [],
    "introduction": "Before memorizing a formula or submitting an experimental result, a sharp physicist asks two fast sanity-check questions: \"Do the dimensions match on both sides?\" and \"How uncertain is my final answer?\" Dimensional analysis catches algebraic slips immediately and reveals how physical quantities scale (e.g., pendulum period T ∝ √(L/g)), while error propagation shows whether your measured value of g = 9.7 ± 0.3 m s⁻² agrees cleanly with the accepted 9.81 m s⁻².",
    "definitions": [
      {
        "term": "Physical Dimension",
        "meaning": "The fundamental nature of a physical quantity expressed strictly in powers of base quantities: mass [M], length [L], time [T], electric current [I], and temperature [Θ]."
      },
      {
        "term": "Dimensional Homogeneity",
        "meaning": "The principle that every additive term on both sides of any valid physical equation must possess the exact same dimensions."
      },
      {
        "term": "Dimensionless Constant",
        "meaning": "A pure numerical factor or ratio (such as 2, π, ½, sin θ, refractive index, or strain) whose dimensions are [M⁰ L⁰ T⁰] = 1."
      },
      {
        "term": "Absolute Error (Δx)",
        "meaning": "The magnitude of uncertainty associated with a single measurement (often half the smallest scale division or ±1 least count), carrying the same unit as x."
      },
      {
        "term": "Relative (Fractional) Error",
        "meaning": "The dimensionless ratio of absolute error to the measured value: Δx / x."
      },
      {
        "term": "Percentage Error",
        "meaning": "The fractional error expressed as a percentage: (Δx / x) × 100%, or |measured − accepted| / accepted × 100%."
      },
      {
        "term": "Random vs Systematic Error",
        "meaning": "Random errors scatter readings unpredictably above and below the true value (reduced by averaging); systematic errors bias every reading the same way (e.g., zero error, fixed by calibration)."
      }
    ],
    "formulas": [
      {
        "label": "Key Derived Mechanics Dimensions",
        "expression": "v: [L T⁻¹],  a: [L T⁻²],  F: [M L T⁻²],  E/W: [M L² T⁻²],  P: [M L² T⁻³]",
        "notes": "Pressure = [M L⁻¹ T⁻²]; Momentum = [M L T⁻¹]."
      },
      {
        "label": "Uncertainty in Sums & Differences",
        "expression": "Z = A ± B   ⇒   ΔZ = ΔA + ΔB",
        "notes": "Absolute errors ALWAYS add—even when subtracting A − B!"
      },
      {
        "label": "Uncertainty in Products, Quotients & Powers",
        "expression": "Z = k Aᵐ Bⁿ / Cᵖ   ⇒   ΔZ/Z = |m|(ΔA/A) + |n|(ΔB/B) + |p|(ΔC/C)",
        "notes": "Multiply percentage error of each variable by the magnitude of its exponent."
      },
      {
        "label": "Percentage Error vs Accepted Value",
        "expression": "% Error = (|Experimental − Accepted| / Accepted) × 100%",
        "notes": "Dimensionless ratio expressed with % sign."
      }
    ],
    "sections": [
      {
        "heading": "Using Dimensions to Verify & Derive Equations",
        "paragraphs": [
          "To test homogeneity of an equation like s = ut + ½at², replace each variable with its base dimensions: [s] = [L]; [ut] = [L T⁻¹][T] = [L]; [½at²] = [L T⁻²][T²] = [L]. Every term matches, so the equation is dimensionally valid! Note carefully the limitation: dimensional analysis CANNOT detect wrong pure numbers (it would accept s = 99 ut + 7 at² as homogeneous) and cannot distinguish dimensionless ratios like radians vs degrees. To derive a formula—say drag force F = k ηᵃ rᵇ vᶜ—equate exponents of [M], [L], and [T] on both sides to solve simultaneously for a, b, and c (yielding Stokes’ law F = k η r v)."
        ]
      },
      {
        "heading": "Random Errors, Systematic Errors & Least Count",
        "paragraphs": [
          "Precision tells how tightly repeated readings agree with each other (low random error); accuracy tells how close their average lies to the true value (low systematic error). Zero errors on rulers, vernier calipers, or stopwatches shift every reading identically and CANNOT be removed by averaging—you must subtract them! Human reaction variations and slight wind drafts scatter readings randomly and shrink rapidly when you take multiple repeated readings."
        ]
      },
      {
        "heading": "Propagating Uncertainties Through Powers & Formulas",
        "paragraphs": [
          "When combining measured quantities: for addition/subtraction, ADD absolute errors (Δ(x−y) = Δx + Δy). For multiplication/division/powers, ADD percentage errors weighted by each exponent’s magnitude! That reveals why squared and cubed quantities dominate experimental uncertainty: if g = 4π²L / T², a 2% error in period T contributes 2 × 2% = 4% to the error in g—twice as damaging as a 2% error in length L!"
        ]
      }
    ],
    "typesList": [
      {
        "name": "SI Base Dimensions",
        "description": "[M], [L], [T], [I], [Θ], [N], [J]"
      },
      {
        "name": "Dimensionless quantities",
        "description": "strain, refractive index, efficiency, coefficient of friction, angles (rad)"
      },
      {
        "name": "Systematic errors",
        "description": "zero offset, miscalibrated scale, parallax from fixed viewing angle"
      },
      {
        "name": "Random errors",
        "description": "reaction time, air currents, rounding limits, ambient temperature jitter"
      },
      {
        "name": "Significant-figure rounding rules matching instrument precision",
        "description": "Significant-figure rounding rules matching instrument precision"
      }
    ],
    "characteristics": [
      "Only quantities with identical dimensions can be added, subtracted, or equated.",
      "Arguments inside sin, cos, tan, log, and eˣ must always be strictly dimensionless.",
      "Exponents amplify percentage errors linearly: x³ triples the percentage error of x.",
      "When subtracting two nearly equal numbers (e.g., 52.4 − 52.1 = 0.3 cm), relative error explodes!",
      "Final uncertainty ΔZ is typically quoted to 1 (occasionally 2) significant figure, matching Z’s decimal place."
    ],
    "advantages": [
      "Dimensional checks catch algebraic inversion slips in seconds during WAEC/JAMB exams.",
      "Predicts scaling laws (e.g., wave speed on string v = √(T/μ)) without complex calculus.",
      "Error propagation pinpoints which lab instrument limits overall accuracy most severely.",
      "Honest error bounds allow fair scientific comparison between competing lab teams."
    ],
    "disadvantages": [
      "Dimensional analysis cannot determine numerical prefactors (such as 2π, ½, or 6π).",
      "Fails to decide between formulas containing sums of terms with identical dimensions.",
      "Simple addition of ΔA + ΔB slightly overestimates combined random error (worst-case bound).",
      "Cannot fix systematic bias that goes unnoticed during calibration."
    ],
    "table": {
      "title": "Dimensional Checks & Error Analysis — Key Comparison",
      "headers": [
        "Physical Quantity",
        "Defining Relation",
        "SI Unit",
        "Dimensions"
      ],
      "rows": [
        [
          "Force (F)",
          "m × a",
          "N (kg m s⁻²)",
          "[M L T⁻²]"
        ],
        [
          "Work / Energy (W, E)",
          "F × s",
          "J (kg m² s⁻²)",
          "[M L² T⁻²]"
        ],
        [
          "Power (P)",
          "W / t",
          "W (kg m² s⁻³)",
          "[M L² T⁻³]"
        ],
        [
          "Pressure / Stress",
          "F / A",
          "Pa (N m⁻²)",
          "[M L⁻¹ T⁻²]"
        ],
        [
          "Coefficient of Viscosity (η)",
          "F / (A dv/dx)",
          "N s m⁻²",
          "[M L⁻¹ T⁻¹]"
        ],
        [
          "Gravitational Constant (G)",
          "F r² / (m₁ m₂)",
          "N m² kg⁻²",
          "[M⁻¹ L³ T⁻²]"
        ]
      ]
    },
    "diagram": {
      "title": "Accuracy vs Precision (Dartboard Analogy for Errors)",
      "ascii": "  High Accuracy,      Low Accuracy,        Low Accuracy,\n  High Precision      High Precision       Low Precision\n   (tight at centre)  (systematic bias!)   (large random scatter)\n      .-----.            .-----.              .-----.\n     /   +   \\          /     x \\            / x     \\\n    |   xxx   |        |     xx  |          |   x   x |\n     \\   +   /          \\       /            \\ x   x /\n      '-----'            '-----'              '-----'",
      "description": "Left: Tight cluster on bullseye (small random and systematic errors). Middle: Tight cluster off-centre (systematic zero error). Right: Wide scatter (large random errors)."
    },
    "workedExamples": [
      {
        "problem": "Deriving the Simple Pendulum Formula by Dimensions: Assume pendulum period T depends on mass m, length L, and gravity g as T = k mᵃ Lᵇ gᶜ. Find a, b, and c.",
        "steps": [
          "Write dimensions: [T] = [M]ᵃ [L]ᵇ [L T⁻²]ᶜ = [M]ᵃ [L]ᵇ⁺ᶜ [T]⁻²ᶜ.",
          "Equate exponents of [M]: a = 0 (period does NOT depend on bob mass!).",
          "Equate exponents of [T]: −2c = 1 ⇒ c = −½.",
          "Equate exponents of [L]: b + c = 0 ⇒ b = −c = +½.",
          "Thus T = k L¹/² g⁻¹/² = k √(L / g). (Experiment sets k = 2π.)"
        ],
        "answer": "a = 0, b = +½, c = −½ ⇒ T = k √(L / g)."
      },
      {
        "problem": "Percentage Uncertainty in Calculated Value of g: A student measures L = 1.00 ± 0.01 m and T = 2.00 ± 0.02 s, then computes g = 4π²L / T². Find g and its absolute uncertainty.",
        "steps": [
          "Compute g: g = 4 × (3.142)² × 1.00 / (2.00)² = 39.48 / 4.00 = 9.87 m s⁻².",
          "Percentage error in L: (0.01 / 1.00) × 100% = 1.0%.",
          "Percentage error in T: (0.02 / 2.00) × 100% = 1.0%.",
          "Combined percentage error in g: %Δg = %ΔL + 2(%ΔT) = 1.0% + 2(1.0%) = 3.0%.",
          "Absolute uncertainty: Δg = 0.030 × 9.87 ≈ 0.30 m s⁻²."
        ],
        "answer": "g = 9.87 ± 0.30 m s⁻² (±3.0%)."
      },
      {
        "problem": "Checking Dimensions of Universal Gravitational Constant G: Determine the dimensions of G from F = G m₁ m₂ / r², and check if v = √(GM/r) is dimensionally consistent.",
        "steps": [
          "Rearrange: G = F r² / (m₁ m₂) ⇒ [G] = ([M L T⁻²][L²]) / [M²] = [M⁻¹ L³ T⁻²].",
          "Check RHS √(GM/r): [G][M]/[r] = [M⁻¹ L³ T⁻²][M]/[L] = [L² T⁻²].",
          "Square root gives [L T⁻¹], matching velocity [v] identically!"
        ],
        "answer": "[G] = [M⁻¹ L³ T⁻²]; v = √(GM/r) is dimensionally homogeneous."
      }
    ],
    "keyPoints": [
      "Every term added, subtracted, or equated in a physics formula must share identical dimensions.",
      "Dimensions check consistency and exponents, NOT dimensionless constants like 2π or ½.",
      "For A ± B, add absolute errors. For Aᵐ Bⁿ / Cᵖ, add |m|(ΔA/A) + |n|(ΔB/B) + |p|(ΔC/C).",
      "Systematic errors shift all readings identically (zero error); random errors scatter readings unpredictably.",
      "High powers (like d² in area or T² in pendulum) dominate total experimental uncertainty."
    ],
    "topicSummary": "Dimensional analysis verifies equation homogeneity, derives scaling laws, and identifies unit structures using [M], [L], [T], [I], and [Θ]. Error propagation combines absolute errors for sums/differences and exponent-weighted percentage errors for products/quotients, distinguishing systematic bias from random scatter.",
    "practiceQuestions": [
      {
        "question": "1. Find the dimensions of (a) momentum, (b) impulse, and (c) Planck’s constant h (from E = hf).",
        "answer": "(a) Momentum p = mv: [M L T⁻¹]. (b) Impulse = Ft: [M L T⁻²][T] = [M L T⁻¹]. (c) h = E/f: [M L² T⁻²]/[T⁻¹] = [M L² T⁻¹]."
      },
      {
        "question": "2. State two limitations of dimensional analysis.",
        "answer": "(1) It cannot determine dimensionless numerical constants (like ½, 2π, or 6π). (2) It cannot distinguish between different physical quantities that share the same dimensions (e.g., work and torque, both [M L² T⁻²])."
      },
      {
        "question": "3. A sphere’s radius is measured as r = 5.0 ± 0.1 cm. Calculate the percentage error in its volume V = (4/3)πr³.",
        "answer": "% error in r = (0.1/5.0) × 100% = 2.0%. Since V ∝ r³, % error in V = 3 × 2.0% = 6.0%."
      },
      {
        "question": "4. Two lengths are recorded as L₁ = 45.6 ± 0.1 cm and L₂ = 40.2 ± 0.1 cm. Find L₁ − L₂ and its percentage error.",
        "answer": "L₁ − L₂ = 5.4 cm. Absolute errors ADD: ΔL = 0.1 + 0.1 = 0.2 cm. % error = (0.2 / 5.4) × 100% ≈ 3.7%."
      },
      {
        "question": "5. Distinguish clearly between accuracy and precision.",
        "answer": "Accuracy measures how close readings lie to the true accepted value (governed by systematic error). Precision measures how closely repeated readings agree with one another (governed by random error and instrument resolution)."
      },
      {
        "question": "6. Test whether the equation v² = u² + 2as is dimensionally homogeneous.",
        "answer": "[v²] = [L T⁻¹]² = [L² T⁻²]; [u²] = [L² T⁻²]; [2as] = [L T⁻²][L] = [L² T⁻²]. All three terms match identically, so it is homogeneous."
      }
    ]
  },
  {
    "id": "ss3-physics-t3-s4",
    "classLevel": "SS3",
    "term": "Third Term",
    "subject": "physics",
    "order": 23,
    "title": "WAEC Paper I & II Full Mock",
    "summary": "Integrated WAEC exam blueprint and full cross-topic worked mock spanning Mechanics, Heat, Waves/Optics, Electricity/Magnetism, and Atomic/Nuclear Physics with marking-scheme tips.",
    "readMinutes": 24,
    "notes": [],
    "introduction": "WAEC Senior School Certificate Physics tests speed, accuracy, unit discipline, and clear structured reasoning across Paper I (50 objective questions, 75 min), Paper II (structured Part A short questions + Part B long-answer essay/calculations, 90 min), and Paper III (Practical). Scoring an A1 requires linking topics cleanly—connecting energy conservation to projectile motion, heat capacity to electrical power, and Faraday induction to AC transformers. This chapter presents a timed strategy, formula cross-map, and fully worked Paper I & II mock questions with marking-scheme notes.",
    "definitions": [
      {
        "term": "Marking-Scheme Method Mark (M1)",
        "meaning": "Partial credit awarded strictly for quoting the correct physical equation AND substituting values in compatible SI units—even if a final calculator slip changes the answer."
      },
      {
        "term": "Accuracy Mark (A1)",
        "meaning": "Credit awarded only when the numerical result AND its correct SI unit match the examiner’s accepted range (typically 2–3 significant figures)."
      },
      {
        "term": "Statement / Explanation Mark (B1)",
        "meaning": "Independent mark awarded for stating a required physics law, principle, or qualitative reason cleanly with essential keywords (e.g., \"closed system\", \"constant temperature\")."
      },
      {
        "term": "Unit-Check Trap",
        "meaning": "Common exam trap mixing non-SI inputs (cm, g, km h⁻¹, mA, µF, minutes, °C in gas laws) with SI constants like g = 10 m s⁻² or c = 4200 J kg⁻¹ K⁻¹."
      },
      {
        "term": "Part A vs Part B (Paper II)",
        "meaning": "Part A contains 7 compulsory short-answer questions (usually answer 5 in current format, 3 marks each); Part B contains longer 15-mark essay/calculation questions covering all major branches."
      },
      {
        "term": "Conservation Trio",
        "meaning": "The three overarching pillars solving most multi-step WAEC calculations: conservation of linear momentum, conservation of energy, and conservation of charge/mass-number."
      }
    ],
    "formulas": [
      {
        "label": "Mechanics & Energy Backbone",
        "expression": "v = u+at,  s = ut+½at²,  v² = u²+2as,  m₁u₁+m₂u₂ = m₁v₁+m₂v₂",
        "notes": "Check sign convention for upward throws (g negative) and opposite velocities!"
      },
      {
        "label": "Heat & Gas Laws Backbone",
        "expression": "Q = mcΔθ,  Q = mL,  P₁V₁/T₁ = P₂V₂/T₂",
        "notes": "Always convert Celsius to Kelvin (T = θ + 273) inside gas laws!"
      },
      {
        "label": "Waves, Optics & Modern Physics",
        "expression": "v = fλ,  1/u + 1/v = 1/f,  n = sin i/sin r,  E = hf = hc/λ,  N/N₀ = (½)ⁿ",
        "notes": "Use Real-is-Positive sign convention consistently for lenses and mirrors."
      },
      {
        "label": "Electricity, Magnetism & AC",
        "expression": "V = IR,  P = IV = I²R = V²/R,  F = BIl sin θ,  Z = √[R²+(X_L−X_C)²]",
        "notes": "Power factor cos φ = R/Z; transformer V_s/V_p = N_s/N_p."
      }
    ],
    "sections": [
      {
        "heading": "Exam Timing, Question Selection & Unit Discipline",
        "paragraphs": [
          "In Paper I (50 MCQs in 75 minutes), sweep through easy definition and quick ratio questions first (<45 s each), skipping heavy multi-step arithmetic to revisit in the final 25 minutes. In Paper II, scan ALL Part B questions for 3 minutes before writing: pick the three questions where you know BOTH the definitions/explanations AND every calculation step. Never leave an equation bare—write Formula → SI Conversion → Substitution → Arithmetic → Final Answer with Unit."
        ]
      },
      {
        "heading": "High-Yield WAEC Examiner Traps to Avoid",
        "paragraphs": [
          "Watch five classic traps: (1) Leaving temperature in °C instead of K in Boyle’s/Charles’/pressure gas laws; (2) Forgetting to double the distance in echo sonar problems (2d = vt); (3) Treating concave/convex mirror focal lengths with the wrong sign (convex f is negative in Real-is-Positive!); (4) Leaving time in minutes when computing E = Pt or m = zIt; (5) Neglecting to subtract background count rate in radioactivity half-life questions."
        ]
      },
      {
        "heading": "Integrated Cross-Topic Synthesis Strategy",
        "paragraphs": [
          "WAEC Part B loves hybrid questions joining two chapters: e.g., an electric kettle (IVt) boiling water (mcΔθ + mL_v), a projectile hitting a block (kinematics + momentum), or a falling magnet inducing current in a coil (gravitational PE → electrical energy via Faraday’s law). Break every hybrid question into Stage 1 output → Stage 2 input so units stay transparent and every method mark (M1) is secured."
        ]
      }
    ],
    "typesList": [
      {
        "name": "Mechanics",
        "description": "projectiles, inclined planes, friction, machines (MA/VR/η), pressure/upthrust"
      },
      {
        "name": "Thermal",
        "description": "expansion, calorimetry (mixtures + latent heat), gas laws, boiling/evaporation"
      },
      {
        "name": "Waves & Optics",
        "description": "standing waves in strings/pipes, mirrors/lenses, prisms, sound echoes"
      },
      {
        "name": "Electricity",
        "description": "series/parallel networks, internal resistance, cost of electricity (kWh), induction"
      },
      {
        "name": "Modern",
        "description": "photoelectric threshold, X-ray λ_min, half-life, α/β equations, logic gates"
      }
    ],
    "characteristics": [
      "Paper II awards separate method marks (M1) and final accuracy marks (A1) with unit.",
      "Definitions must state exact qualifiers (\"per unit mass\", \"at constant temperature\", \"closed system\").",
      "Neat labelled diagrams automatically earn 1–3 easy marks on essays and optics questions.",
      "Rounding intermediate values too early shifts final answers outside WAEC’s tolerance band.",
      "Every non-zero numerical answer without a unit loses its final A1 mark automatically."
    ],
    "advantages": [
      "Full mock practice builds real exam pacing and exposes weak syllabus pockets before exam day.",
      "Structured Formula → Sub → Answer layout captures maximum partial credit even under pressure.",
      "Cross-topic mental maps stop panic when WAEC blends heat with electricity or optics with waves.",
      "Reviewing examiner traps alone frequently lifts borderline B2/C4 scripts to A1."
    ],
    "disadvantages": [
      "Reading mock solutions passively without solving blind on paper creates false confidence.",
      "Skipping timed practice leaves slow calculators stranded on the last two Part B questions.",
      "Over-reliance on memorized formulas without checking physical reasonableness risks silly errors.",
      "Poor handwriting and cramped arithmetic hide valid working from human markers."
    ],
    "table": {
      "title": "WAEC Paper I & II Full Mock — Key Comparison",
      "headers": [
        "WAEC Branch",
        "Core Weight",
        "Most-Tested Quantitative Task",
        "Classic Trap"
      ],
      "rows": [
        [
          "Mechanics",
          "~25%",
          "Projectiles, momentum, machines, upthrust",
          "Mixing g and kg or missing vertical/horizontal split"
        ],
        [
          "Heat & Gases",
          "~15%",
          "Method of mixtures, latent heat, P₁V₁/T₁",
          "Using °C instead of K in gas equations"
        ],
        [
          "Waves & Optics",
          "~20%",
          "Echoes, lens/mirror formula, pipe harmonics",
          "Forgetting 2d = vt or wrong convex-mirror sign"
        ],
        [
          "Electricity & AC",
          "~25%",
          "Networks, r = (E−V)/I, transformers, RLC",
          "Leaving kW/min instead of W/s or ignoring cos φ"
        ],
        [
          "Modern Physics",
          "~15%",
          "Half-life, nuclear balancing, hf = W₀ + K_max",
          "Forgetting background count or eV↔J conversion"
        ]
      ]
    },
    "diagram": {
      "title": "WAEC Paper II High-Scoring Answer Layout Template",
      "ascii": "+----------------------------------------------------------+\n| Q1(b)(ii)  GIVEN: m = 2.0 kg, c = 4200 J/kgK, Δθ = 30 K  |\n|  1. Quote formula:    Q = m c Δθ                    [M1] |\n|  2. Substitute SI:    Q = 2.0 × 4200 × 30           [M1] |\n|  3. Compute + Unit:   Q = 252,000 J (252 kJ)        [A1] |\n+----------------------------------------------------------+",
      "description": "Presenting given SI data, exact formula, clean substitution, and boxed unit-bearing result secures every available method and accuracy mark."
    },
    "workedExamples": [
      {
        "problem": "Mock Essay 1 (Mechanics + Machines): Inclined Plane Efficiency: A smooth-to-rough inclined plane of angle 30° and length 4.0 m raises a 100 kg crate to a platform 2.0 m high using an effort of 625 N along the plane. Calculate (a) VR, (b) MA, (c) efficiency, and (d) energy wasted against friction. (g = 10 m s⁻²)",
        "steps": [
          "(a) Velocity ratio: VR = length / height = 4.0 / 2.0 = 2.0 (or 1/sin 30° = 2.0).",
          "(b) Load L = mg = 100 × 10 = 1000 N. MA = L / E = 1000 / 625 = 1.60.",
          "(c) Efficiency: η = (MA / VR) × 100% = (1.60 / 2.0) × 100% = 80%.",
          "(d) Work input = E × d = 625 × 4.0 = 2500 J; Work output = mgh = 1000 × 2.0 = 2000 J.",
          "Energy wasted against friction = 2500 − 2000 = 500 J."
        ],
        "answer": "VR = 2.0; MA = 1.60; η = 80%; wasted energy = 500 J."
      },
      {
        "problem": "Mock Essay 2 (Electricity + Heat): Immersion Heater Boiling Time: A 240 V, 10 A electric heater rated 80% efficient heats 2.0 kg of water from 25 °C to 100 °C and then vaporizes 0.10 kg of it. Find total time required. (c = 4200 J kg⁻¹ K⁻¹, L_v = 2.26 × 10⁶ J kg⁻¹)",
        "steps": [
          "Electrical power input: P_in = IV = 10 × 240 = 2400 W.",
          "Useful power delivered to water: P_useful = 0.80 × 2400 = 1920 W.",
          "Sensible heat: Q₁ = mcΔθ = 2.0 × 4200 × (100 − 25) = 630,000 J.",
          "Latent heat: Q₂ = m_vap L_v = 0.10 × 2.26 × 10⁶ = 226,000 J.",
          "Total heat: Q = 630,000 + 226,000 = 856,000 J.",
          "Time t = Q / P_useful = 856,000 / 1920 ≈ 445.8 s (≈7 min 26 s)."
        ],
        "answer": "t ≈ 446 s (7 min 26 s)."
      },
      {
        "problem": "Mock Essay 3 (Optics + Modern): Lens & Photoelectric Combo: (a) An object sits 12 cm in front of a convex lens of focal length 18 cm. Locate the image and state its nature. (b) Light of photon energy 4.2 eV hits a metal with work function 2.7 eV. Find the stopping potential V_s.",
        "steps": [
          "(a) Lens formula: 1/u + 1/v = 1/f ⇒ 1/v = 1/18 − 1/12 = (2 − 3)/36 = −1/36 ⇒ v = −36 cm.",
          "Since v < 0 and |v| > u (M = 36/12 = 3): image is virtual, erect, magnified 3×, and 36 cm on the same side as the object.",
          "(b) eV_s = E − W₀ = 4.2 − 2.7 = 1.5 eV ⇒ stopping potential V_s = 1.5 V."
        ],
        "answer": "(a) v = −36 cm (virtual, erect, 3× magnified); (b) V_s = 1.5 V."
      }
    ],
    "keyPoints": [
      "Always follow Formula → SI conversion → Substitution → Final Answer with SI unit.",
      "Convert °C→K in gas laws, min→s in power/charge, cm→m in mechanics, eV→J with Planck’s constant.",
      "Remember 2d = vt for echoes, Real-is-Positive signs for curved mirrors/lenses, and background subtraction for half-life.",
      "Choose Part B questions you can explain AND calculate completely.",
      "Draw crisp labelled diagrams whenever requested—they offer guaranteed marks."
    ],
    "topicSummary": "Mastering WAEC Paper I & II pairs fast conceptual recall with disciplined multi-step working (M1 + A1 marks). Reviewing hybrid calculations across mechanics, thermal physics, waves/optics, electricity/AC, and modern physics eliminates unit traps and maximizes exam-day marks.",
    "practiceQuestions": [
      {
        "question": "1. [MCQ] A stone is thrown vertically upward at 20 m s⁻¹ (g = 10 m s⁻²). What is its total time of flight?",
        "answer": "Time to peak t_up = u/g = 20/10 = 2.0 s. Total time of flight T = 2t_up = 4.0 s."
      },
      {
        "question": "2. [MCQ] A sound wave returns as an echo 0.80 s after a whistle blows near a cliff (v = 340 m s⁻¹). How far is the cliff?",
        "answer": "d = vt / 2 = (340 × 0.80) / 2 = 136 m."
      },
      {
        "question": "3. [Part A] State the principle of conservation of linear momentum and give one practical example.",
        "answer": "In a closed/isolated system with zero net external force, total linear momentum before collision equals total linear momentum after collision. Example: recoil of a fired rifle or propulsion of a rocket."
      },
      {
        "question": "4. [Part A] Two resistors of 6 Ω and 3 Ω in parallel are connected in series with a 4 Ω resistor across a 12 V supply. Find total current.",
        "answer": "R_p = (6×3)/(6+3) = 2 Ω. R_total = 2 + 4 = 6 Ω. I = V/R_total = 12/6 = 2.0 A."
      },
      {
        "question": "5. [Part A] Calculate the monthly (30-day) electricity bill for running a 2.0 kW AC for 5 hours daily at ₦100 per kWh.",
        "answer": "Energy = 2.0 kW × 5 h/day × 30 days = 300 kWh. Cost = 300 × ₦100 = ₦30,000."
      },
      {
        "question": "6. [Part B] A sample of a radioisotope decays from 640 counts/s to 40 counts/s in 2 hours (background = 0). Calculate its half-life in minutes.",
        "answer": "A/A₀ = 40/640 = 1/16 = (½)⁴ ⇒ n = 4 half-lives. T½ = 120 min / 4 = 30 min."
      }
    ]
  },
  {
    "id": "ss3-physics-t3-s5",
    "classLevel": "SS3",
    "term": "Third Term",
    "subject": "physics",
    "order": 24,
    "title": "JAMB Physics Rapid Revision",
    "summary": "High-speed UTME/JAMB Physics mastery: 40-question pacing, mental ratio shortcuts, frequently tested traps, vector/wave/circuit elimination tricks, and rapid worked drills.",
    "readMinutes": 22,
    "notes": [],
    "introduction": "JAMB/UTME Physics puts 40 multiple-choice questions on screen with barely ~45–50 seconds per question—rewarding sharp physical intuition, proportionality shortcuts, unit elimination, and instant formula recall over long written derivations. Almost every year repeats core high-yield ideas: inverse-square laws, projectile range symmetry, pipe harmonics, transformer efficiency, mirror/lens magnification, gas ratios, and half-life steps. This final chapter equips you with speed shortcuts, trap checklists, and rapid-fire worked UTME drills.",
    "definitions": [
      {
        "term": "Proportionality Shortcut",
        "meaning": "Finding a new physical quantity directly by scaling the factor change (e.g., if v doubles, KE becomes 2² = 4×) without wasting time plugging full numbers."
      },
      {
        "term": "Dimensional Elimination",
        "meaning": "Instantly deleting wrong multiple-choice options whose units or base dimensions cannot match the physical quantity asked for."
      },
      {
        "term": "Boundary-Case Testing",
        "meaning": "Plugging an extreme easy number (such as θ = 0° or 90°, or m = 0) into symbolic MCQ choices to identify the uniquely correct formula fast."
      },
      {
        "term": "Complementarity of Projectile Angles",
        "meaning": "The fact that complementary launch angles (θ and 90°−θ, e.g., 30° and 60°) yield identical horizontal range R = u² sin 2θ / g for the same launch speed u."
      },
      {
        "term": "Harmonic Ratio Rule (Pipes)",
        "meaning": "Open pipes support ALL integer harmonics (1f₀, 2f₀, 3f₀, ...); closed pipes support ONLY odd harmonics (1f₀, 3f₀, 5f₀, ...)."
      },
      {
        "term": "Specific-Value Anchors",
        "meaning": "Fast reference numbers worth memorizing for instant UTME sanity checks: c_air = 3×10⁸ m s⁻¹, v_sound ≈ 330–340 m s⁻¹, g = 10 m s⁻², v_e(Earth) = 11.2 km s⁻¹, 1 eV = 1.6×10⁻¹⁹ J."
      }
    ],
    "formulas": [
      {
        "label": "Fast Kinematics & Projectiles",
        "expression": "R_max = u²/g (at 45°),  H_max = u²sin²θ/(2g),  T = 2u sinθ/g",
        "notes": "For level-ground projectile: R/H = 4 / tan θ."
      },
      {
        "label": "Fast Scaling Ratios (Waves, Springs, Gravitation)",
        "expression": "f_string ∝ √T / L,  P_loss ∝ I²,  g ∝ M/R²,  T_sat ∝ r³/²,  λ_e ∝ 1/√V",
        "notes": "Mental ratio laws solve ~30% of JAMB calculation questions in <15 s!"
      },
      {
        "label": "Fast Optics & Capacitors",
        "expression": "M = v/u = f/(u−f),  C_series = C₁C₂/(C₁+C₂),  U_cap = ½CV² = ½Q²/C",
        "notes": "Notice capacitors add opposite to resistors!"
      },
      {
        "label": "Fast Thermal & Modern Shortcuts",
        "expression": "η_Carnot = 1 − T_c/T_h,  λ_min(nm) ≈ 1240 / V(V),  I_rms = 0.707 I₀",
        "notes": "Remember: in Carnot efficiency, BOTH T_c and T_h MUST be in Kelvin!"
      }
    ],
    "sections": [
      {
        "heading": "The Two-Pass UTME Speed System",
        "paragraphs": [
          "In the computer-based UTME, never freeze for 3 minutes on one tough calculation. Run Pass 1 smoothly across all 40 questions in ~20 minutes—answering every conceptual definition, diagram, and one-line ratio question immediately and flagging multi-step calculations. Use Pass 2 (remaining ~15–20 minutes) to knock out the flagged calculations calmly with scratch-sheet neatness, and always answer every question (UTME has zero negative marking!)."
        ]
      },
      {
        "heading": "Ten Most-Repeated JAMB Physics Traps",
        "paragraphs": [
          "(1) Mixing scalar/vector labels (displacement, velocity, weight, force, momentum, impulse, electric field are vectors; distance, speed, mass, energy, work, pressure, potential are scalars). (2) Capacitors in series reduce total C, opposite to resistors! (3) Closed organ pipes miss ALL even harmonics (no 2f₀, 4f₀). (4) Convex mirror and diverging lens always yield virtual, erect, diminished images regardless of distance! (5) Raising temperature lowers semiconductor resistance but raises metal resistance. (6) Transformers do NOT work on steady DC. (7) Adding pressure does NOT change speed of sound in an ideal gas at constant T. (8) Weight changes on the Moon (÷6), mass never changes! (9) Angle of deviation/incidence in optics is measured from the NORMAL. (10) Gas law temperatures MUST always be Kelvin."
        ]
      },
      {
        "heading": "Mental Arithmetic & Elimination Tactics",
        "paragraphs": [
          "With g = 10 m s⁻² and clean round options, approximate boldly! For example, √(9.8 × 6400 × 10³ × 2) quickly simplifies to √(12.5 × 10⁷) ≈ 11.2 × 10³ m s⁻¹—no long square-root algorithm needed. When options differ by powers of 10 (e.g., 2.5×10⁻⁶ vs 2.5×10⁻⁴), track ONLY the exponents first! When facing a wordy assertion, check extreme cases (\"zero friction\", \"infinite resistance\", \"vertical launch\")."
        ]
      }
    ],
    "typesList": [
      {
        "name": "Scalars vs Vectors & Measurement",
        "description": "vernier/micrometer reading drills"
      },
      {
        "name": "Motion, Equilibrium, Work/Energy & Machines",
        "description": "ratio shortcuts"
      },
      {
        "name": "Thermal Physics, Expansion & Gas Laws",
        "description": "Kelvin trap checks"
      },
      {
        "name": "Waves, Sound, Mirrors, Lenses & Dispersion",
        "description": "image-nature memory table"
      },
      {
        "name": "Electricity, Magnetism, Induction, AC & Modern Physics",
        "description": "high-frequency UTME favourites"
      }
    ],
    "characteristics": [
      "Every calculation in JAMB Physics is engineered to simplify cleanly without heavy scientific calculators.",
      "Proportionality questions (double radius, halve length, quadruple voltage) dominate Paper I speed.",
      "Negative marking does NOT apply—educated elimination always beats leaving a blank.",
      "Image-nature tables for concave/convex mirrors and lenses unlock 3–4 guaranteed free marks.",
      "Dimensional elimination catches inverted formulas immediately."
    ],
    "advantages": [
      "Proportionality shortcuts cut calculation time by 60–75% under CBT clock pressure.",
      "Memorizing key traps prevents losing easy marks on tricked distractors.",
      "Two-pass pacing guarantees you never leave easy final questions unread.",
      "Mastering high-yield core topics secures top-percentile UTME Physics scores (80–95+)."
    ],
    "disadvantages": [
      "Over-approximating when two MCQ options are very close (e.g., 4.2 vs 4.5) can pick the wrong neighbour.",
      "Guessing blindly without eliminating implausible units lowers accuracy steeply.",
      "Forgetting one squared power in a ratio law (like I²R or r²) selects the exact trap distractor!",
      "Skipping scratch-paper sign tracking invites careless minus-sign flips."
    ],
    "table": {
      "title": "JAMB Physics Rapid Revision — Key Comparison",
      "headers": [
        "High-Yield Topic",
        "Instant Speed Rule",
        "Common Distractor Trap"
      ],
      "rows": [
        [
          "Closed vs Open Pipe",
          "Closed: f₀, 3f₀, 5f₀ (odd); Open: f₀, 2f₀, 3f₀",
          "Giving 2f₀ as 1st overtone of closed pipe"
        ],
        [
          "Convex Mirror / Concave Lens",
          "Always Virtual, Erect, Diminished",
          "Claiming real image beyond F"
        ],
        [
          "String Frequency f = (1/2L)√(T/μ)",
          "4× tension → 2× f; 2× length → ½ f",
          "Claiming 4× tension gives 4× f"
        ],
        [
          "Capacitors vs Resistors",
          "Caps: C_p = sum; Res: R_s = sum",
          "Using series-resistor sum for series caps"
        ],
        [
          "Transformer Power Loss",
          "10× voltage → 1/100 cable loss",
          "Claiming 10× voltage gives 1/10 loss"
        ],
        [
          "Micrometer Reading",
          "Main scale (mm) + sleeve × 0.01 mm",
          "Misreading 0.5 mm half-tick marks"
        ]
      ]
    },
    "diagram": {
      "title": "Instant Optics Image-Nature Quick Memory Grid",
      "ascii": "Converging Lens / Concave Mirror:\n  Object Position    | Image Nature & Size\n  -------------------+---------------------------------\n  Beyond 2F (C)      | Real, Inverted, Diminished (F–2F)\n  At 2F (C)          | Real, Inverted, Same Size (at 2F)\n  Between F and 2F   | Real, Inverted, Magnified (>2F)\n  At F               | At Infinity (parallel beam)\n  Inside F (< f)     | Virtual, Erect, Magnified (lens/shaving)\n\nDiverging Lens / Convex Mirror (ANY position):\n  --> ALWAYS Virtual, Erect, Diminished!",
      "description": "Rapid UTME visual reference showing how real images grow and move outward as an object approaches F, turning virtual and magnified inside F, while diverging lenses and convex mirrors always yield small erect virtual images."
    },
    "workedExamples": [
      {
        "problem": "Rapid Drill 1: Projectile Range Ratio & Symmetry: A projectile fired at 30° gives horizontal range R. What angle (>45°) gives the exact same range? And by what factor does maximum range grow if launch speed u is tripled?",
        "steps": [
          "Complementary angle: 90° − 30° = 60° gives the same range R.",
          "Range R_max = u²/g ∝ u². Tripling u multiplies R_max by 3² = 9×."
        ],
        "answer": "60°; maximum range increases by a factor of 9."
      },
      {
        "problem": "Rapid Drill 2: Closed Pipe Overtone & String Scaling: A closed organ pipe has fundamental frequency 200 Hz. Find its second overtone. Separately, a guitar string vibrates at 300 Hz under 16 N tension; find its frequency when tension rises to 36 N.",
        "steps": [
          "Closed pipe harmonics: f₁ = 200 Hz (fundamental), f₃ = 600 Hz (1st overtone), f₅ = 1000 Hz (2nd overtone).",
          "String tension scaling: f₂ / f₁ = √(T₂ / T₁) = √(36 / 16) = 6 / 4 = 1.5.",
          "f₂ = 1.5 × 300 = 450 Hz."
        ],
        "answer": "Closed pipe 2nd overtone = 1000 Hz; string frequency = 450 Hz."
      },
      {
        "problem": "Rapid Drill 3: Equivalent Capacitance & Energy Stored: Two 6 µF capacitors are connected in series across a 10 V battery. Calculate equivalent capacitance and total energy stored.",
        "steps": [
          "Equal series capacitors: C_eq = C / 2 = 6 / 2 = 3 µF = 3.0 × 10⁻⁶ F.",
          "Stored energy: U = ½ C_eq V² = ½ × (3.0 × 10⁻⁶) × 10² = 1.5 × 10⁻⁴ J (150 µJ)."
        ],
        "answer": "C_eq = 3 µF; U = 1.5 × 10⁻⁴ J (150 µJ)."
      }
    ],
    "keyPoints": [
      "Use two-pass UTME pacing: fast conceptual sweep first, flagged calculations second, leave zero blanks.",
      "Scale ratios mentally: KE ∝ v², R_max ∝ u², P_loss ∝ 1/V², f ∝ √T, T_sat ∝ r³/², λ_e ∝ 1/√V.",
      "Closed pipes play only odd harmonics; open pipes play all integer harmonics.",
      "Capacitors combine opposite to resistors; check energy formula U = ½CV² = ½QV.",
      "Always verify units: Kelvin in gas/Carnot laws, metres/seconds in kinematics, normal-referenced angles in optics."
    ],
    "topicSummary": "JAMB/UTME Physics rewards rapid conceptual accuracy, two-pass time management, proportionality shortcuts, dimensional elimination, and immunity to classic distractors across vectors, projectiles, pipes, optics, capacitors, transformers, and radioactivity. Practicing fast drills locks in complete SSS Physics mastery.",
    "practiceQuestions": [
      {
        "question": "1. If a car’s speed doubles, by what factor does its minimum braking distance increase (same friction)?",
        "answer": "Since ½mv² = Fs, stopping distance s ∝ v². Doubling v increases braking distance by 2² = 4×."
      },
      {
        "question": "2. Which of the following is NOT a vector quantity: impulse, momentum, electric potential, weight, acceleration?",
        "answer": "Electric potential (voltage) is a scalar quantity; the other four are vectors."
      },
      {
        "question": "3. A Carnot engine operates between 327 °C and 27 °C. What is its maximum theoretical efficiency?",
        "answer": "Convert to Kelvin: T_h = 327 + 273 = 600 K; T_c = 27 + 273 = 300 K. η = (1 − 300/600) × 100% = 50%."
      },
      {
        "question": "4. Find the equivalent capacitance of two 4 µF capacitors in parallel wired in series with an 8 µF capacitor.",
        "answer": "Parallel pair: 4 + 4 = 8 µF. That 8 µF in series with 8 µF gives C_eq = 8 / 2 = 4 µF."
      },
      {
        "question": "5. A convex lens of focal length 10 cm produces a real image of equal size to the object. Where is the object placed?",
        "answer": "Equal-size real images form strictly at 2F = 2 × 10 = 20 cm from the lens."
      },
      {
        "question": "6. A radioactive substance drops to 1/32 of its original mass in 25 days. What is its half-life?",
        "answer": "1/32 = (½)⁵ ⇒ 5 half-lives elapsed. T½ = 25 days / 5 = 5.0 days."
      }
    ]
  }
];
