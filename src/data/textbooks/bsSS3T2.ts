import type {LessonTopic} from '../../types';

export const BS_SS3_T2_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-basic-science-t2-s1',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'basic-science',
    order: 1,
    title: 'Energy Sustainability & Climate Science',
    summary: 'Greenhouse effect, radiative forcing, carbon footprint, ozone depletion (CFCs vs CO₂), Paris Agreement targets, and clean-energy transitions.',
    readMinutes: 14,
    notes: [
      'Do **NOT confuse** **global warming** (CO₂/CH₄ trapping infrared heat) with **ozone depletion** (CFCs breaking stratospheric O₃ blocking UV)!',
      'Carbon dioxide absorbs outgoing **long-wave infrared (IR)** radiation—NOT incoming sunlight!',
    ],
    introduction:
      'Rising Atlantic tides around Victoria Island, erratic Nigerian rainy seasons, and hotter heatwaves all trace back to Earth’s **radiative energy budget**. **Climate science** explains how greenhouse gases tip the heat balance and how **sustainable energy transitions** protect civilisation.',
    definitions: [
      {term: 'Enhanced Greenhouse Effect', meaning: 'Excess atmospheric `CO₂`, `CH₄`, `N₂O`, and water vapour absorbing outgoing infrared heat, warming Earth’s lower atmosphere.'},
      {term: 'Ozone Layer (O₃)', meaning: 'Stratospheric shield (15–35 km altitude) absorbing harmful solar **UV-B / UV-C** radiation before it reaches living DNA.'},
      {term: 'Carbon Footprint', meaning: 'Total annual greenhouse gas emissions (in tonnes `CO₂e`) produced directly or indirectly by a person, school, or nation.'},
      {term: 'Net Zero', meaning: 'Balancing any remaining greenhouse emissions with equal carbon removal (reforestation, capture) so net additions hit zero.'},
      {term: 'Albedo', meaning: 'Fraction of sunlight reflected by a surface (bright ice/snow = high albedo; dark ocean/asphalt = low albedo).'},
    ],
    formulas: [
      {label: 'Ozone Destruction Chain (CFC)', expression: 'CFCl₃ --[UV]--> Cl• + CFCl₂•   |   Cl• + O₃ → ClO• + O₂', notes: 'A single free chlorine radical destroys **thousands of ozone molecules** catalytically!'},
      {label: 'Planetary Energy Balance', expression: 'Energy In (short-wave sunlight) ≈ Energy Out (long-wave IR radiation)', notes: 'When Energy In > Energy Out, global mean ocean/surface temperature rises steadily.'},
    ],
    sections: [
      {
        heading: 'Natural vs Enhanced Greenhouse Effect',
        paragraphs: [
          'The **natural greenhouse effect** is essential—without it Earth would freeze at −18 °C instead of +15 °C! Burning fossil fuels, flaring gas, and deforestation inject extra `CO₂` and `CH₄`, thickening the thermal blanket and driving extreme floods, droughts, and coral bleaching.',
        ],
      },
      {
        heading: 'Mitigation vs Adaptation Strategies',
        paragraphs: [
          '**Mitigation** cuts root causes: solar/wind grids, electric buses, LED efficiency, stopping gas flaring, tree planting. **Adaptation** reduces harm from unavoidable change: drought-tolerant crops, coastal sea-walls, elevated drainage, and flood early-warning alerts.',
        ],
      },
    ],
    typesList: [
      {name: 'Carbon Dioxide (CO₂)', description: 'Main anthropogenic greenhouse gas from coal/oil/gas & cement.', example: 'Petrol generators.'},
      {name: 'Methane (CH₄)', description: 'Potent short-lived GHG (~28× stronger than CO₂ per tonne).', example: 'Cattle, rice paddies, gas leaks, landfills.'},
      {name: 'CFCs / HFCs', description: 'Halocarbons from old fridges/ACs damaging stratospheric ozone.', example: 'Banned globally under Montreal Protocol.'},
    ],
    characteristics: [
      'Oceans absorb ~30% of emitted `CO₂`, causing **ocean acidification** (`CO₂ + H₂O ⇌ H₂CO₃`) harming coral reefs and shells.',
      'Ice melt lowers Earth’s albedo, creating a **positive warming feedback loop**.',
      'The **1987 Montreal Protocol** proves global science treaties succeed—the ozone hole is slowly healing!',
    ],
    advantages: [
      'Transitioning to solar/clean tech cuts diesel spending, improves urban air quality, and creates green jobs.',
    ],
    disadvantages: [
      'Climate extremes disproportionately hurt agriculture-dependent communities with fewer financial buffers.',
    ],
    table: {
      title: 'Global Warming vs Ozone Layer Depletion',
      headers: ['Feature', 'Global Warming', 'Ozone Depletion'],
      rows: [
        ['Main Gases', 'CO₂, CH₄, N₂O', 'CFCs (chlorofluorocarbons)'],
        ['Radiation Involved', 'Outgoing Infrared (heat)', 'Incoming Ultraviolet (UV)'],
        ['Atmosphere Layer', 'Troposphere (lower)', 'Stratosphere (upper)'],
        ['Main Harm', 'Heatwaves, floods, sea-level rise', 'Skin cancer, cataracts, crop damage'],
      ],
    },
    diagram: {
      title: 'Greenhouse Thermal Trapping Mechanism',
      ascii: '  Sun (Short-wave UV/Vis) ====> [Greenhouse Layer] ====> Warms Earth\n  Space <==== (some escapes) <=== [CO2 / CH4 Blanket] <--- IR Heat Re-emitted',
      description: 'Atmosphere transmits incoming sunlight easily but absorbs and radiates back outgoing infrared heat.',
    },
    workedExamples: [
      {
        problem: 'A school replaces a 5 kW diesel generator running 6 h/day with solar PV. Diesel emits ~2.7 kg CO₂ per litre and the generator uses 1.5 L/h. Estimate daily CO₂ saved.',
        steps: [
          'Daily diesel consumed = `1.5 L/h × 6 h = 9.0 litres/day`.',
          'Daily CO₂ avoided = `9.0 × 2.7 = 24.3 kg CO₂/day` (~8.9 tonnes/year!).',
        ],
        answer: '24.3 kg CO₂ avoided every day (~8.9 tonnes per year).',
      },
    ],
    keyPoints: [
      'Separate CO₂/IR warming cleanly from CFC/UV ozone depletion on exams.',
      'Mitigation cuts emissions; adaptation prepares communities for impacts.',
      'Ocean acidification threatens marine calcium-carbonate shells and coral reefs.',
      'Montreal Protocol successfully phased out ozone-destroying CFCs.',
    ],
    topicSummary: 'Protecting Earth’s thermal and ozone balances requires clean energy, reforestation, efficient grids, and proactive adaptation.',
    practiceQuestions: [
      {question: 'Explain why Earth would be uninhabitably cold without any natural greenhouse gases.', answer: 'Without CO₂ and water vapour trapping outgoing infrared heat, Earth’s average temperature would plunge to around −18 °C, freezing surface oceans.'},
      {question: 'Distinguish between the gases and radiation types involved in global warming versus ozone depletion.', answer: 'Global warming: CO₂/CH₄ trapping outgoing infrared heat in the troposphere. Ozone depletion: CFCs destroying stratospheric O₃ that blocks incoming UV radiation.'},
      {question: 'Give two examples each of climate mitigation and climate adaptation in Nigeria.', answer: 'Mitigation: rooftop solar deployment, ending gas flaring, afforestation. Adaptation: flood barriers/drainage upgrades, drought-tolerant crop varieties.'},
      {question: 'How does rising atmospheric CO₂ lower ocean pH and harm shellfish?', answer: 'Dissolved CO₂ forms weak carbonic acid (H₂CO₃), increasing acidity and reducing carbonate ions needed by corals and molluscs to build CaCO₃ shells.'},
      {question: 'Why does melting Arctic sea ice accelerate global warming further?', answer: 'Bright reflective ice (high albedo) is replaced by dark heat-absorbing ocean water (low albedo), trapping even more solar energy (positive feedback).'},
      {question: 'Name the international treaty that successfully phased out CFC production worldwide.', answer: 'The Montreal Protocol (1987).'},
    ],
  },
  {
    id: 'ss3-basic-science-t2-s2',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'basic-science',
    order: 2,
    title: 'WAEC Physics Calculations Marathon',
    summary: 'Timed high-yield drills spanning kinematics, forces, work/energy, heat capacity, waves, optics, electricity, and radioactivity with full SI workings.',
    readMinutes: 16,
    notes: [
      'Always use the **G-U-E-S-S** routine: **G**iven (convert to SI!), **U**nknown, **E**quation, **S**ubstitute, **S**olve with units.',
      'Check **prefixes**: `m = 10⁻³`, `μ = 10⁻⁶`, `k = 10³`, `M = 10⁶`, `cm → m (÷100)`, `g → kg (÷1000)`!',
    ],
    introduction:
      'Paper 2 Physics awards massive method marks even when arithmetic slips slightly—**provided you write formulas cleanly, convert to SI units, and show every step**. This marathon drills the **eight highest-frequency WAEC calculation patterns** side by side.',
    definitions: [
      {term: 'Specific Heat Capacity (c)', meaning: 'Heat raising **1 kg** of substance by **1 K / 1 °C** (`Q = mcΔθ`).'},
      {term: 'Specific Latent Heat (L)', meaning: 'Heat changing phase of **1 kg** at **constant temperature** (`Q = mL`).'},
      {term: 'Wave Equation', meaning: 'Speed equals frequency times wavelength (**`v = fλ`**).'},
      {term: 'EMF & Internal Resistance', meaning: 'Total source voltage `E = I(R + r) = V + Ir`, where `Ir` is **lost volts** inside the cell.'},
    ],
    formulas: [
      {label: 'Mechanics & Energy Core', expression: 'v² = u² + 2as  |  F = ma  |  W = Fs cosθ  |  KE = ½mv²  |  PE = mgh  |  P = W/t', notes: 'Velocity changes in free fall use `g = 10 m/s²` unless stated `9.8`.'},
      {label: 'Thermal, Waves & Electricity', expression: 'Q = mcΔθ + mL  |  v = fλ  |  n = sin i/sin r  |  E = I(R+r)  |  P = VI = I²R', notes: 'Always match Joule heat to `VIt` or `Pt` in electrical heater problems!'},
    ],
    sections: [
      {
        heading: 'SI Unit Conversion Traps to Catch First',
        paragraphs: [
          '1. Speed **`km/h → m/s`**: divide by **`3.6`** (`72 km/h = 20 m/s`). 2. Time in **minutes**: multiply by **`60`** (`5 min = 300 s`). 3. Mass in **grams**: divide by **`1,000`**. 4. Length in **cm**: divide by **`100`**. 5. Area in **cm²**: divide by **`10,000`**!',
        ],
      },
      {
        heading: 'Dimensional Sanity Check',
        paragraphs: [
          'After solving, pause 3 seconds to ask: *Does this number make physical sense?* A car does not travel at `4,500 m/s`, a schoolboy does not weigh `2 N`, and a real convex-lens image distance cannot be smaller than `f`!',
        ],
      },
    ],
    typesList: [
      {name: 'Kinematics & Free Fall', description: 'Pick the SUVAT equation missing the unmentioned variable.', example: 'No time `t` → use `v² = u² + 2as`.'},
      {name: 'Calorimetry (Mixtures)', description: 'Heat lost by hot body = Heat gained by cold body.', example: 'Hot metal dropped in water.'},
      {name: 'Internal Resistance', description: 'Always subtract `Ir` lost volts from cell EMF `E`.', example: 'Terminal pd `V = E − Ir`.'},
    ],
    characteristics: [
      'Write the symbolic equation first before plugging numbers to lock in method marks.',
      'Box or underline your final answer with **correct SI unit** and **2–3 sig. figs**.',
      'Sketch quick arrows for vectors (+ right / up; − left / down).',
    ],
    advantages: [
      'Structured step-by-step substitution recovers partial credit and eliminates silly mental errors.',
    ],
    disadvantages: [
      'Skipping unit conversions (`g` instead of `kg`, `cm` instead of `m`) ruins otherwise perfect physics.',
    ],
    table: {
      title: 'High-Frequency WAEC Physics Constants & Conversions',
      headers: ['Quantity', 'Typical Value / Rule'],
      rows: [
        ['g (gravity)', '10 m/s² (or 9.8 m/s² if given)'],
        ['c (speed of light)', '3.0 × 10⁸ m/s'],
        ['km/h → m/s', 'Divide by 3.6'],
        ['c_water (specific heat)', '4,200 J/(kg·K)'],
        ['1 kWh in Joules', '3.6 × 10⁶ J'],
      ],
    },
    diagram: {
      title: 'G-U-E-S-S Problem Solving Pipeline',
      ascii: '  [Given + SI Convert] -> [Unknown] -> [Equation] -> [Substitute] -> [Solve + Unit!]',
      description: 'Never plug raw un-converted numbers straight into a calculator.',
    },
    workedExamples: [
      {
        problem: 'A 2.0 kW electric kettle heats 1.5 kg of water from 20 °C to 100 °C (c = 4,200 J/kg·K). Assuming 100% efficiency, find the minimum heating time.',
        steps: [
          'Heat needed `Q = mcΔθ = 1.5 × 4200 × (100 − 20) = 1.5 × 4200 × 80 = 504,000 J`.',
          'Power `P = 2.0 kW = 2,000 W (J/s)`.',
          'Time `t = Q / P = 504,000 / 2,000 = 252 s` (**4 min 12 s**).',
        ],
        answer: 't = 252 s (4.2 minutes).',
      },
    ],
    keyPoints: [
      'Convert km/h ÷ 3.6 = m/s; g ÷ 1000 = kg; min × 60 = s.',
      'For mixtures, write Heat Lost = Heat Gained cleanly.',
      'Always state formulas symbolically before plugging digits.',
      'End every numerical answer with its exact SI unit.',
    ],
    topicSummary: 'Consistent SI conversions, clean formula selection, and sanity checks unlock full marks across WAEC Physics calculations.',
    practiceQuestions: [
      {question: 'A car accelerates uniformly from 36 km/h to 108 km/h in 5 s. Find its acceleration and distance covered.', answer: 'u = 10 m/s, v = 30 m/s. a = (30−10)/5 = 4 m/s². s = ½(10+30)×5 = 100 m.'},
      {question: 'A cell of EMF 1.5 V and internal resistance 1 Ω connects to a 4 Ω resistor. Find current and terminal p.d.', answer: 'I = E/(R+r) = 1.5/(4+1) = 0.3 A. Terminal p.d. V = IR = 0.3×4 = 1.2 V.'},
      {question: 'Find the frequency of a radio wave of wavelength 150 m (c = 3×10⁸ m/s).', answer: 'f = c/λ = 3×10⁸ / 150 = 2.0 × 10⁶ Hz (2.0 MHz).'},
      {question: 'How much heat melts 0.5 kg of ice at 0 °C into water at 0 °C (L_f = 336,000 J/kg)?', answer: 'Q = mL = 0.5 × 336,000 = 168,000 J (168 kJ).'},
      {question: 'A 40 kg student runs up stairs 5 m high in 4 s. Calculate useful power output (g = 10 m/s²).', answer: 'Work = mgh = 40×10×5 = 2,000 J. Power = 2000 / 4 = 500 W.'},
      {question: 'An object placed 12 cm from a concave mirror forms a real image at 24 cm. Find focal length f.', answer: '1/f = 1/12 + 1/24 = 3/24 = 1/8 → f = 8 cm.'},
    ],
  },
  {
    id: 'ss3-basic-science-t2-s3',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'basic-science',
    order: 3,
    title: 'WAEC Chemistry Equations Marathon',
    summary: 'Rapid mastery of balancing equations, ionic equations, redox half-equations, mole stoichiometry, gas volumes at STP, and organic reactions.',
    readMinutes: 16,
    notes: [
      '1 mole of ANY gas at **STP (0 °C, 1 atm)** occupies **`22.4 dm³`** (at RTP ~24 dm³).',
      'To write an **ionic equation**, split only **strong aqueous electrolytes (`aq`)**—keep solids (`s`), liquids (`l`), and gases (`g`) intact!',
    ],
    introduction:
      'In Chemistry, a single unbalanced coefficient derails every following mole calculation. This marathon sharpens **equation balancing, net ionic equations, redox half-equations, gas stoichiometry, and organic functional-group transformations** for peak exam speed.',
    definitions: [
      {term: 'Spectator Ion', meaning: 'Aqueous ion remaining identical on both sides of an equation, cancelled out in **net ionic equations**.'},
      {term: 'Limiting Reagent', meaning: 'Reactant **completely used up first**, capping maximum theoretical product yield.'},
      {term: 'Molar Volume at STP', meaning: 'Volume occupied by 1 mole of any ideal gas at 273 K & 1 atm (**`22.4 dm³`**).'},
      {term: 'Esterification', meaning: 'Reversible reaction between **alkanol + alkanoic acid** (conc. `H₂SO₄` catalyst) forming sweet-smelling **ester + water**.'},
    ],
    formulas: [
      {label: 'Universal Mole Bridge', expression: 'n = m / M   |   n = C × V(dm³)   |   n = Vol(dm³) / 22.4 (at STP)   |   n = N / 6.02×10²³', notes: 'Convert **ANY quantity into moles first**, jump via equation ratio, then convert back!'},
      {label: 'Percentage Yield', expression: '% Yield = (Actual Yield / Theoretical Yield) × 100%', notes: 'Actual yield is always ≤ theoretical yield in real labs.'},
    ],
    sections: [
      {
        heading: 'Fast Balancing Order (MINOH Rule)',
        paragraphs: [
          'Balance **M**etals first → **I**ons/Polyatomic groups → **N**on-metals → **O**xygen → **H**ydrogen last! Always verify both **atom counts** AND **total electrical charge** on left and right.',
        ],
      },
      {
        heading: 'Essential High-Yield Organic Reactions',
        paragraphs: [
          '1. **Alkene + `Br₂`** (decolourises orange bromine — unsaturation test!). 2. **Alkane + `Cl₂` (UV)** (substitution). 3. **Ethanol oxidation (`KMnO₄/K₂Cr₂O₇`)** → ethanoic acid. 4. **Ethanol + Ethanoic acid** → ethyl ethanoate + water (**esterification**).',
        ],
      },
    ],
    typesList: [
      {name: 'Neutralisation', description: 'Acid + Base → Salt + Water.', example: 'H⁺(aq) + OH⁻(aq) → H₂O(l).'},
      {name: 'Precipitation', description: 'Two soluble salts form one insoluble solid.', example: 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s).'},
      {name: 'Redox Displacement', description: 'More reactive metal/halogen displaces weaker ion.', example: 'Zn + Cu²⁺ → Zn²⁺ + Cu.'},
    ],
    characteristics: [
      'Include state symbols `(s)`, `(l)`, `(g)`, `(aq)` whenever requested.',
      'In redox reactions, **total electrons lost = total electrons gained**.',
      'Check diatomics (`H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂`) — never write bare `O` or `Cl`!',
    ],
    advantages: [
      'Mastering the central mole hub (`m/M`, `CV`, `V/22.4`) solves 90% of WAEC quantitative chemistry.',
    ],
    disadvantages: [
      'Forgetting `diatomic` formulas (`O₂`, `Cl₂`) or omitting `cm³ ÷ 1000` causes immediate loss of marks.',
    ],
    table: {
      title: 'Top 4 Must-Know Balanced Reactions',
      headers: ['Reaction Type', 'Balanced Equation'],
      rows: [
        ['Thermal Decomposition', '2KClO₃(s) → 2KCl(s) + 3O₂(g)'],
        ['Carbonate + Acid', 'CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)'],
        ['Combustion of Alkane', 'CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)'],
        ['Iron Displacement', 'Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)'],
      ],
    },
    diagram: {
      title: 'The Central Mole Conversion Hub',
      ascii: '     Mass (g) ÷ M  --->  +-----------+  <--- C × V (dm3)\n                         |   MOLES   |\n     Gas STP ÷ 22.4 ---> +-----------+  <--- Particles ÷ 6.02e23',
      description: 'Never convert grams directly to litres—always pass through the mole bridge and balanced equation ratio!',
    },
    workedExamples: [
      {
        problem: 'Calculate the volume of `CO₂` produced at STP when 25 g of pure `CaCO₃` reacts with excess `HCl` (`Ca=40, C=12, O=16`, molar volume `22.4 dm³`).',
        steps: [
          'Equation: `CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂` (ratio `1 : 1`).',
          'Molar mass `CaCO₃ = 40 + 12 + 48 = 100 g/mol`.',
          'Moles `CaCO₃ = 25 / 100 = 0.25 mol` → moles `CO₂ = 0.25 mol`.',
          'Volume `= 0.25 × 22.4 = 5.6 dm³`.',
        ],
        answer: '5.6 dm³ of CO₂ at STP.',
      },
    ],
    keyPoints: [
      'Balance Metals → Non-metals → Oxygen → Hydrogen last.',
      'Cancel spectator ions strictly when writing net ionic equations.',
      'Convert cm³ → dm³ (÷1000) before multiplying by molarity `C`.',
      'Equalise lost and gained electrons in redox half-equations.',
    ],
    topicSummary: 'Accurate balancing, mole-hub routing, and state-symbol discipline make WAEC Chemistry equations fast and reliable.',
    practiceQuestions: [
      {question: 'Balance: Fe₂O₃ + CO → Fe + CO₂.', answer: 'Fe₂O₃(s) + 3CO(g) → 2Fe(s) + 3CO₂(g).'},
      {question: 'Write the net ionic equation for aqueous BaCl₂ reacting with aqueous Na₂SO₄.', answer: 'Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s).'},
      {question: 'Calculate the mass of NaOH needed to prepare 250 cm³ of 0.40 mol/dm³ solution (Na=23, O=16, H=1).', answer: 'V = 0.25 dm³. n = 0.40×0.25 = 0.10 mol. M = 40 g/mol → mass = 0.10×40 = 4.0 g.'},
      {question: 'Identify the oxidising agent and reducing agent in: Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s).', answer: 'Reducing agent: Zn (loses electrons, oxidised). Oxidising agent: Cu²⁺/CuSO₄ (gains electrons, reduced).'},
      {question: 'How does bromine water distinguish between ethane (C₂H₆) and ethene (C₂H₄)?', answer: 'Ethene rapidly decolourises orange-brown bromine water (addition reaction); ethane shows no immediate change in the dark.'},
      {question: 'Find the volume of hydrogen gas at STP released when 0.46 g of sodium reacts with excess water (Na=23).', answer: '2Na + 2H₂O → 2NaOH + H₂ (2:1). n(Na)=0.46/23=0.02 mol → n(H₂)=0.01 mol → V = 0.01×22.4 = 0.224 dm³ (224 cm³).'},
    ],
  },
  {
    id: 'ss3-basic-science-t2-s4',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'basic-science',
    order: 4,
    title: 'WAEC Biology Diagrams & Essays Marathon',
    summary: 'Mastering top WAEC essay blueprints, structure-to-function links, high-yield labelled diagrams, tabular comparisons, and scientific keywords.',
    readMinutes: 15,
    notes: [
      'WAEC Biology essays mark **one distinct scientific point per bullet** — skip flowery intros and hit exact keywords!',
      'Every comparison table states **both sides explicitly** on each row.',
    ],
    introduction:
      'High-scoring Biology essays read like sharp engineering manuals: **exact terminology, linked structure-to-function statements, crisp labelled diagrams, and direct tabular comparisons**. This marathon drills the **most repeated WAEC Biology drawings and essay prompts**.',
    definitions: [
      {term: 'Structure-to-Function Rule', meaning: 'Always name the **physical feature FIRST**, then state **how it enables the job** (e.g., *"Villi have one-cell-thick walls **to shorten diffusion distance**"*).'},
      {term: 'Diagnostic Diagram Checklist', meaning: 'Title + View/Section + Magnification + Smooth Continuous HB Pencil Lines + Zero Shading + Horizontal Ruler Labels (no arrows).'},
      {term: 'Key Essay Action Verbs', meaning: '**Define** (exact meaning), **Explain** (cause + mechanism), **State** (brief point), **Differentiate** (paired table!).'},
    ],
    formulas: [
      {label: 'Essay Point-Scoring Formula', expression: '[Feature / Process] + [Mechanism / Reason] + [Result / Adaptation]', notes: 'E.g.: "RBCs are **biconcave discs** → **raising surface-area-to-volume ratio** → **faster O₂ diffusion**."'},
      {label: 'Top 8 Repeated Diagrams', expression: 'Leaf TS · Dicot Stem/Root · Heart · Nephron · Eye · Hibiscus Flower · Alimentary Canal · Reflex Arc', notes: 'Practise sketching each neatly within **4 minutes** from memory!'},
    ],
    sections: [
      {
        heading: 'Adapting Organs for Exchange (Universal Essay Key)',
        paragraphs: [
          'Whether asked about **lungs (alveoli), small intestine (villi), fish gills, or leaf spongy mesophyll**, quote the four magic exchange adaptations: **1) Large surface area, 2) Thin (one-cell-thick) walls, 3) Rich capillary blood supply / ventilation maintaining steep gradient, 4) Moist surface!**',
        ],
      },
      {
        heading: 'Writing Crisp Comparison Tables',
        paragraphs: [
          'Draw three columns (`Feature | Specimen A | Specimen B`). Never write *"Present | Not present"* vaguely when you can name the exact trait (e.g., *"Mitosis: 1 division, 2 identical diploid cells | Meiosis: 2 divisions, 4 diverse haploid cells"*).',
        ],
      },
    ],
    typesList: [
      {name: 'Transport Diagrams', description: '4-chamber mammalian heart showing thicker left ventricle & valves.', example: 'Left ventricle pumps system-wide.'},
      {name: 'Coordination Diagrams', description: 'Human eye (cornea, iris, lens, retina) & spinal reflex arc.', example: 'Accommodation for near/far sight.'},
      {name: 'Plant Anatomy Diagrams', description: 'TS Dicot leaf (cuticle, palisade, spongy, stomata, xylem/phloem).', example: 'Photosynthesis adaptations.'},
    ],
    characteristics: [
      'Underline or clearly space major sub-headings inside long essay answers.',
      'Never write biological binomial names carelessly — capitalise **Genus**, lowercase **species**, underline separately (*Homo sapiens*).',
      'Watch exact mark allocations: a 6-mark "explain" question needs **6 distinct points**, not one giant sentence.',
    ],
    advantages: [
      'Keyword-rich essays and neat pencil diagrams let examiners award marks effortlessly.',
    ],
    disadvantages: [
      'Decorative artistic shading or vague everyday words ("food goes down nicely") forfeit easy marks.',
    ],
    table: {
      title: 'High-Yield Comparison: Mitosis vs Meiosis',
      headers: ['Feature', 'Mitosis', 'Meiosis'],
      rows: [
        ['Site', 'Somatic (body) cells', 'Gonads (ovary/testis)'],
        ['Number of Divisions', 'One division', 'Two divisions'],
        ['Daughter Cells', '2 identical diploid (2n)', '4 genetically varied haploid (n)'],
        ['Biological Role', 'Growth, repair, asexual cloning', 'Gamete production & variation'],
      ],
    },
    diagram: {
      title: 'Quick Schematic: 4-Chamber Mammalian Heart',
      ascii: '     [Right Atrium] <-- Vena Cava    [Left Atrium] <-- Pulmonary Vein\n            | (Tricuspid)                   | (Bicuspid)\n            v                               v\n   [Right Ventricle] -> Lungs       [Left Ventricle (THICK!)] -> Aorta/Body',
      description: 'Oxygenated left side stays walled off from deoxygenated right side by the muscular septum.',
    },
    workedExamples: [
      {
        problem: 'Explain four structural adaptations of the small intestine (ileum) for efficient absorption of digested food (8 marks).',
        steps: [
          '1. **Very long (~6 m)** → provides ample transit time for complete absorption.',
          '2. **Millions of finger-like villi and microvilli** → massively expand absorptive surface area.',
          '3. **One-cell-thick epithelium** → minimises diffusion distance into capillaries/lacteals.',
          '4. **Dense capillary network & central lacteal** → continuously carry absorbed glucose/amino acids (blood) and fatty acids/glycerol (lymph), preserving steep concentration gradient.',
        ],
        answer: 'Length, villi/microvilli surface area, thin epithelium, and rich capillary/lacteal drainage.',
      },
    ],
    keyPoints: [
      'Always connect physical structure directly to biological function.',
      'Quote the 4 universal exchange adaptations (area, thin wall, rich blood flow, moisture).',
      'Draw sharp, unshaded HB-pencil diagrams with straight arrowless label lines.',
      'Use paired 3-column tables whenever asked to compare or differentiate.',
    ],
    topicSummary: 'Disciplined keyword phrasing, structure-function links, and clean diagrams unlock top WAEC Biology essay marks.',
    practiceQuestions: [
      {question: 'Why is the muscular wall of the left ventricle noticeably thicker than the right ventricle?', answer: 'The left ventricle pumps oxygenated blood at high pressure throughout the entire body (long distance), whereas the right ventricle pumps only short-distance to the nearby lungs.'},
      {question: 'Give three structural adaptations of a green leaf for photosynthesis.', answer: 'Broad flat lamina (maximises light capture), thin blade (short CO₂ diffusion path), palisade layer packed with chloroplasts near upper surface, stomata for gas exchange, xylem/phloem veins.'},
      {question: 'State the exact rule for writing a scientific binomial name by hand.', answer: 'Write Genus with a capital initial letter followed by species in lowercase, underlining both words separately (e.g., Zea mays).'},
      {question: 'Compare arteries and veins across three structural features.', answer: 'Arteries: thick elastic muscular wall, narrow lumen, no valves (except semilunars at heart base). Veins: thinner wall, wide lumen, pocket valves preventing backflow.'},
      {question: 'Explain why red blood cells lack a nucleus when mature.', answer: 'To create more internal space packed with oxygen-carrying haemoglobin and form a thin biconcave disc increasing surface-area-to-volume ratio.'},
      {question: 'List two key functions of stomata and name the specialised cells controlling their opening.', answer: 'Functions: gas exchange (CO₂ in, O₂ out) and transpiration (water vapour release). Controlled by paired bean-shaped guard cells.'},
    ],
  },
  {
    id: 'ss3-basic-science-t2-s5',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'basic-science',
    order: 5,
    title: 'Experimental Error & Practical Graphs',
    summary: 'Linearising non-linear laws (y = mx + c), extracting physical constants from slopes/intercepts, cooling curves, and WAEC alternative-to-practical drills.',
    readMinutes: 14,
    notes: [
      'Always map your equation onto **`y = mx + c`**: compare the plotted axes strictly to spot **slope `m`** and **intercept `c`**!',
      'A straight line **not through origin** means either a **constant offset `c`** or a **systematic zero error**.',
    ],
    introduction:
      'Examiners love disguising physics and chemistry equations inside graphs! By converting curves like `T = 2π√(l/g)` into straight lines (`T² = (4π²/g) l`), you extract constants like **gravity `g`**, **focal length `f`**, and **internal resistance `r`** straight from a crisp ruler slope.',
    definitions: [
      {term: 'Linearisation', meaning: 'Algebraically transforming a curved relationship into **`Y = mX + c`** so it plots as a straight line.'},
      {term: 'Slope / Gradient (m)', meaning: 'Steepness of best-fit line: **`(y₂ − y₁)/(x₂ − x₁)`** carrying units `(unit y)/(unit x)`.'},
      {term: 'Intercept (c)', meaning: 'Value of `y` where the extrapolated line crosses **`x = 0`** (watch out for **false origins**!).'},
      {term: 'Cooling Curve Plateau', meaning: 'Flat constant-temperature segment where **latent heat** releases/absorbs during freezing, melting, or boiling.'},
    ],
    formulas: [
      {label: 'Pendulum Linearisation', expression: 'T² = (4π² / g) × l   →   Plot T² vs l   |   Slope m = 4π² / g  →  g = 4π² / m', notes: 'Convert `l` from cm → m if expressing `g` in `m/s²`!'},
      {label: 'Internal Resistance Graph', expression: 'V = −rI + E   →   Plot V vs I   |   y-intercept = E  |  Slope = −r', notes: 'Negative downward slope equals **`−r`** (report `r` as a positive Ohm value!).'},
    ],
    sections: [
      {
        heading: 'Watch Out for False Origins!',
        paragraphs: [
          'If the x-axis starts at `x = 10` instead of `0`, you **CANNOT read the y-intercept directly off that axis!** Substitute one point `(x, y)` on the line and your computed slope `m` into **`c = y − mx`** to solve the true intercept cleanly.',
        ],
      },
      {
        heading: 'Reading Analog Scales Correctly',
        paragraphs: [
          'Always compute **value per small grid division** first! Example: if 5 small boxes lie between `0` and `1.0 A`, each tiny tick equals **`0.2 A`**. Estimate readings cleanly to half a division where appropriate.',
        ],
      },
    ],
    typesList: [
      {name: 'Ohm’s Law Line (V vs I)', description: 'Positive line through origin; slope = R.', example: 'Linear ohmic wire.'},
      {name: 'Internal Resistance (V vs I)', description: 'Negative straight line; intercept = E, slope = −r.', example: 'Dry cell under variable load.'},
      {name: 'Rate of Reaction Curve', description: 'Volume gas vs time; steepest initially, flattens when limiting reagent finishes.', example: 'Marble chips + HCl.'},
    ],
    characteristics: [
      'A straight line through `(0, 0)` proves **direct proportionality**.',
      'Use sharp `×` or circled dots `⊙` so crosses remain visible after drawing the line.',
      'Show **every coordinate pair** used in `m = Δy/Δx` right on your graph sheet with dashed triangle lines.',
    ],
    advantages: [
      'Linearised graphs expose systematic offsets and outliers immediately to the eye.',
    ],
    disadvantages: [
      'Reading intercepts off non-zero starting axes yields completely wrong physical constants.',
    ],
    table: {
      title: 'Classic WAEC Linearised Equations',
      headers: ['Physical Equation', 'Plot (y vs x)', 'Slope (m)', 'y-Intercept (c)'],
      rows: [
        ['V = IR', 'V vs I', 'R (Ω)', '0'],
        ['V = E − Ir', 'V vs I', '−r (Ω)', 'E (V)'],
        ['T² = (4π²/g)l', 'T² vs l', '4π²/g', '0'],
        ['1/v = −1/u + 1/f', '1/v vs 1/u', '−1', '1/f'],
      ],
    },
    diagram: {
      title: 'Battery Terminal p.d. Graph (V = E − Ir)',
      ascii: '  V(V) |\n     E *\\\n       |  \\   Slope = -r (internal resistance)\n       |    \\\n       |      \\\n       +----------> I(A)',
      description: 'As current draw increases, lost volts `Ir` grow and terminal voltage drops linearly from `E`.',
    },
    workedExamples: [
      {
        problem: 'In a pendulum experiment plotting `T² (s²)` against `l (m)`, a straight line passes through `(0.20, 0.80)` and `(0.90, 3.60)`. Calculate `g` (`π² ≈ 9.87`).',
        steps: [
          'Slope `m = (3.60 − 0.80) / (0.90 − 0.20) = 2.80 / 0.70 = 4.00 s²/m`.',
          'From `m = 4π² / g` → `g = 4π² / m = (4 × 9.87) / 4.00 = 9.87 m/s²`.',
        ],
        answer: 'g ≈ 9.87 m/s² (≈ 9.9 m/s²).',
      },
    ],
    keyPoints: [
      'Match equations strictly against `y = mx + c` before calculating constants.',
      'Check for false origins before reading any intercept off an axis.',
      'Calculate grid-tick scale value before reading dial/ammeter diagrams.',
      'Cooling curve plateaus represent constant-temperature phase changes.',
    ],
    topicSummary: 'Linearised practical graphs reveal exact physical constants while flagging false origins, scale errors, and outliers instantly.',
    practiceQuestions: [
      {question: 'A graph of V against I for a cell has y-intercept 3.0 V and passes through (2.0 A, 2.0 V). Find EMF and internal resistance.', answer: 'E = y-intercept = 3.0 V. Slope = (2.0−3.0)/(2.0−0) = −0.5 → r = 0.5 Ω.'},
      {question: 'Why must a flat plateau appear when molten naphthalene cools to a solid on a temperature-time graph?', answer: 'During freezing, latent heat of fusion is released while particles form crystal bonds, keeping temperature constant until solidification finishes.'},
      {question: 'A straight line of slope 2 passes through (5, 14) on a graph whose x-axis begins at 4. Calculate the true y-intercept.', answer: 'c = y − mx = 14 − (2 × 5) = 4 (never read straight off the x=4 false origin!).'},
      {question: 'Explain what the initial gradient of a gas-volume vs time graph represents in Chemistry.', answer: 'The initial rate of reaction (fastest at t = 0 when reactant concentration is highest).'},
      {question: 'If a plot of 1/v against 1/u gives y-intercept 0.05 cm⁻¹, calculate the lens focal length f.', answer: '1/f = 0.05 → f = 1/0.05 = 20 cm.'},
      {question: 'Between 0 and 5 N on a spring balance scale there are 10 equal divisions. What is the reading 7 divisions past zero?', answer: 'Each division = 5/10 = 0.5 N. Reading = 7 × 0.5 = 3.5 N.'},
    ],
  },
  {
    id: 'ss3-basic-science-t2-s6',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'basic-science',
    order: 6,
    title: 'Science Ethics, Health & Technology',
    summary: 'Examining bioethics, AI in healthcare, digital privacy, nuclear responsibility, research integrity, anti-plagiarism, and equitable tech access.',
    readMinutes: 13,
    notes: [
      'Scientific progress asks *"CAN we build it?"*; **ethics** asks *"SHOULD we build it—and who bears the risk?"*',
      'Four pillars of medical bioethics: **Autonomy, Beneficence, Non-maleficence, Justice**.',
    ],
    introduction:
      'Discoveries that split atoms, edit human embryos, and run hospital diagnostics carry extraordinary power to save lives—or cause lasting harm. **Science ethics** ensures innovation serves human dignity, truth, safety, and fairness across Nigeria and the world.',
    definitions: [
      {term: 'Bioethics', meaning: 'Moral evaluation of decisions in medicine, genetics, animal testing, cloning, and public health.'},
      {term: 'Informed Consent', meaning: 'Voluntary agreement by a patient or study participant after clearly understanding risks, benefits, and alternatives.'},
      {term: 'Research Integrity', meaning: 'Honest reporting of real data—forbidding **fabrication** (inventing), **falsification** (altering), and **plagiarism** (stealing work).'},
      {term: 'Dual-Use Technology', meaning: 'Science capable of both peaceful benefit and destructive misuse (e.g., nuclear fission, AI, viral engineering).'},
    ],
    formulas: [
      {label: 'Four Bioethics Principles', expression: 'Autonomy (choice) + Beneficence (help) + Non-maleficence (no harm) + Justice (fairness)', notes: 'Used worldwide by hospital ethics boards reviewing clinical trials and surgery.'},
      {label: 'FFP Scientific Misconduct', expression: 'Fabrication  ·  Falsification  ·  Plagiarism  =  Strict Unacceptable Violation', notes: 'Peer review and replication catch misconduct and protect public trust.'},
    ],
    sections: [
      {
        heading: 'Modern Technology Dilemmas',
        paragraphs: [
          '1. **Gene Editing (CRISPR)**: Curing sickle-cell anaemia in somatic cells is widely celebrated, whereas altering future embryos raises safety and equity fears. 2. **Medical AI**: Flags malaria parasites or X-ray tumours faster, yet requires clean unbiased data and patient privacy. 3. **E-Waste**: Dumping broken phones leaks toxic lead, mercury, and cadmium into soil and water unless recycled properly.',
        ],
      },
      {
        heading: 'Vaccine Safety & Combating Misinformation',
        paragraphs: [
          'Evidence-based medicine relies on **double-blind randomised trials** reviewed openly by independent scientists—not viral social-media rumours. Critical scientific literacy protects communities from fake miracle cures and harmful self-medication.',
        ],
      },
    ],
    typesList: [
      {name: 'Informed Consent', description: 'Patients decide freely without coercion.', example: 'Signing surgery/trial consent.'},
      {name: 'Peer Review', description: 'Independent experts inspect methods & stats before publication.', example: 'Medical journal vetting.'},
      {name: 'Electronic Waste (E-Waste)', description: 'Discarded electronics holding recoverable gold + toxic heavy metals.', example: 'Certified recycling hubs.'},
    ],
    characteristics: [
      'Honest null/negative findings still advance science by warning others away from dead ends.',
      'Equitable technology bridges urban–rural gaps in power, clinics, and clean water.',
      'Confidentiality protects personal medical and genetic DNA records.',
    ],
    advantages: [
      'Strong ethics sustains public trust in hospitals, vaccines, food safety, and clean tech.',
    ],
    disadvantages: [
      'Cutting ethical corners for fast profit risks deadly drug recalls, data leaks, and ecological damage.',
    ],
    table: {
      title: 'Beneficial Use vs Misuse of Dual-Use Science',
      headers: ['Technology', 'Beneficial Application', 'Ethical Risk / Misuse'],
      rows: [
        ['Nuclear Physics', 'Clean electricity & cancer therapy', 'Weapons & radioactive waste leaks'],
        ['Gene Editing', 'Curing sickle-cell disease', 'Unethical embryo "enhancement"'],
        ['Artificial Intelligence', 'Rapid X-ray & malaria screening', 'Privacy loss, algorithmic bias'],
      ],
    },
    diagram: {
      title: 'Scientific Peer-Review & Trust Pipeline',
      ascii: '  [Experiment] -> [Honest Report] -> [Independent Peer Review] -> [Replication]\n                                                                     |\n                                                          [Public Benefit & Policy]',
      description: 'Independent checks filter honest mistakes and fraud before discoveries guide hospital care.',
    },
    workedExamples: [
      {
        problem: 'A pharmaceutical company hides minor trial side effects to rush a fever drug to market. Identify which bioethical and research-integrity rules are violated.',
        steps: [
          '**Non-maleficence**: knowingly exposes patients to hidden harm.',
          '**Autonomy / Informed Consent**: denies doctors and patients accurate risk facts.',
          '**Falsification**: selectively omitting unfavourable trial data violates research integrity.',
        ],
        answer: 'Violates non-maleficence, informed consent (autonomy), and research integrity (data falsification).',
      },
    ],
    keyPoints: [
      'Apply Autonomy, Beneficence, Non-maleficence, and Justice to medical dilemmas.',
      'Never fabricate, falsify, or plagiarise lab results or essays.',
      'Double-blind trials and peer review verify medicine safely.',
      'Recycle e-waste safely to keep heavy metals out of groundwater.',
    ],
    topicSummary: 'Responsible science combines factual honesty, patient rights, peer oversight, and fair access so technology lifts everyone safely.',
    practiceQuestions: [
      {question: 'Name the four core principles of medical bioethics.', answer: 'Autonomy (respect for choice), Beneficence (doing good), Non-maleficence (doing no harm), and Justice (fair equitable access).'},
      {question: 'Differentiate between fabrication, falsification, and plagiarism in science reports.', answer: 'Fabrication: inventing fake data. Falsification: altering or hiding real data. Plagiarism: copying another author’s words or work without credit.'},
      {question: 'What is informed consent and why is it mandatory before clinical drug trials?', answer: 'Voluntary participant agreement after explaining risks, benefits, and purpose honestly; it safeguards human rights and autonomy.'},
      {question: 'Why are double-blind clinical trials more trustworthy than online testimonials?', answer: 'Neither patients nor doctors know who receives the real drug vs placebo, eliminating bias and placebo effects for objective statistical proof.'},
      {question: 'State two environmental hazards caused by burning or dumping discarded phones and laptops (e-waste).', answer: 'Toxic heavy metals (lead, mercury, cadmium) leach into soil/groundwater; open burning releases poisonous fumes and dioxins.'},
      {question: 'Distinguish between somatic gene therapy (e.g., curing sickle-cell in an adult) and germline editing.', answer: 'Somatic therapy treats only the patient’s body cells and is not inherited; germline editing alters eggs/sperm/embryos passing permanent changes to future generations.'},
    ],
  },
  {
    id: 'ss3-basic-science-t2-s7',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'basic-science',
    order: 7,
    title: 'Cross-Topic Quantitative Drills',
    summary: 'Mixed rapid-fire calculation practice fusing Physics electricity/optics, Chemistry moles/gas laws/pH, and Biology genetics/magnification/ecology.',
    readMinutes: 16,
    notes: [
      'Real exams switch topics every 60 seconds—practising **interleaved mixed drills** builds calm fast retrieval!',
      'Keep key constants ready: `R = 8.31`, `F = 96,500`, `V_m = 22.4 dm³`, `g = 10 m/s²`, `c = 3×10⁸ m/s`.',
    ],
    introduction:
      'Studying one topic at a time feels easy; **switching instantly between a titration mole question, a lens equation, a Punnett ratio, and a half-life problem** tests true exam readiness. Solve each mixed drill systematically below.',
    definitions: [
      {term: 'pH Scale', meaning: 'Logarithmic acidity measure: **`pH = −log₁₀[H⁺]`** (neutral = 7; pH 3 is **10× more acidic** than pH 4!).'},
      {term: 'Interleaving', meaning: 'Mixing unrelated quantitative topics inside one practice block to strengthen formula selection speed.'},
      {term: 'Significant Figures Rule', meaning: 'Keep full precision through intermediate steps; round only at the **final answer**.'},
    ],
    formulas: [
      {label: 'Mixed Quick Bank', expression: 'pH = −log[H⁺]  |  N = N₀(½)^(t/T½)  |  Q = It  |  P = V²/R  |  Mag = I / O  |  N_pop = (n₁n₂)/m', notes: 'Always identify **which domain** a problem hits in the first 3 seconds!'},
      {label: 'Gas Volume Shortcut', expression: 'n = V(dm³) / 22.4   |   V₁/T₁ = V₂/T₂ (K)   |   P₁V₁ = P₂V₂', notes: 'Convert `°C + 273 = K` automatically whenever temperature appears.'},
    ],
    sections: [
      {
        heading: 'Mental Estimation Speed Tricks for JAMB (No Full Calculator Stress!)',
        paragraphs: [
          'Cancel common factors **before multiplying**: `(22.4 × 0.25) = 22.4 / 4 = 5.6`! Memorise `√2 ≈ 1.414`, `√3 ≈ 1.732`, `π ≈ 3.142`, and `1/96,500` clean ratios (`965 C = 0.01 F`, `1,930 C = 0.02 F`). Round answers slightly to spot distant multiple-choice distractors fast!',
        ],
      },
      {
        heading: 'Fast Unit Audit Checklist',
        paragraphs: [
          'Before bubbling any CBT option, check for **10× or 1,000× traps**: `mA` vs `A`, `cm³` vs `dm³`, `mm` vs `cm`, `kW` vs `W`, `hours` vs `seconds`!',
        ],
      },
    ],
    typesList: [
      {name: 'Biology Quantitative', description: 'Microscope magnification, quadrat/Lincoln population, genetics probabilities.', example: '120 mm / 0.04 mm = ×3,000.'},
      {name: 'Chemistry Quantitative', description: 'pH jumps, titration ratios, Faraday mass, empirical formula, STP gas volumes.', example: '[H⁺] = 0.001 M → pH = 3.'},
      {name: 'Physics Quantitative', description: 'Half-life, transformers, mirrors/lenses, energy cost, momentum, waves.', example: '1/10 = 1/u + 1/v.'},
    ],
    characteristics: [
      'Factor-cancelling beats messy long multiplication every time.',
      'Checking units rules out 2 out of 4 multiple-choice options immediately.',
      'Time budget: ~45–60 s per CBT objective calculation.',
    ],
    advantages: [
      'Mixed practice eliminates the panic of jumping abruptly across syllabus sections.',
    ],
    disadvantages: [
      'Rounding too early inside multi-step algebra introduces avoidable error.',
    ],
    table: {
      title: 'Instant Power-of-10 & Logarithm Shortcuts',
      headers: ['[H⁺] (mol/dm³)', 'pH', 'Acidic Strength vs pH 7'],
      rows: [
        ['10⁻¹ (0.1 M)', '1', '1,000,000× more acidic'],
        ['10⁻³ (0.001 M)', '3', '10,000× more acidic'],
        ['10⁻⁷', '7', 'Neutral (pure water at 25 °C)'],
        ['10⁻¹²', '12', 'Strong alkali (pOH = 2)'],
      ],
    },
    diagram: {
      title: '3-Step CBT Calculation Speed Loop',
      ascii: '  [Spot Domain & Units] -> [Cancel Factors Mentally] -> [Sanity-Check Power of 10]',
      description: 'Saves 20–30 seconds per question across timed JAMB and WAEC Objective papers.',
    },
    workedExamples: [
      {
        problem: 'Mixed Pair: (a) Find the pH of `0.005 mol/dm³ H₂SO₄` (fully dissociated). (b) A microscope draws a 0.02 mm cell at 60 mm width; find magnification.',
        steps: [
          '(a) `H₂SO₄` is dibasic → `[H⁺] = 2 × 0.005 = 0.01 = 10⁻² mol/dm³` → **`pH = 2`**.',
          '(b) `Magnification = Drawing / Actual = 60 / 0.02 = 3,000` (**`×3,000`**).',
        ],
        answer: '(a) pH = 2; (b) ×3,000.',
      },
    ],
    keyPoints: [
      'Remember `H₂SO₄` yields `2 H⁺` per mole when computing pH!',
      'Each 1-unit drop in pH multiplies acidity by **10×**.',
      'Cancel fractions before multiplying large numbers.',
      'Watch `m/k/c/μ` prefixes on every CBT answer choice.',
    ],
    topicSummary: 'Cross-subject calculation agility blends factor cancellation, unit audits, and rapid formula recall across all three sciences.',
    practiceQuestions: [
      {question: 'Find the empirical formula of a compound containing 40% C, 6.7% H, and 53.3% O (C=12, H=1, O=16).', answer: 'C: 40/12=3.33; H: 6.7/1=6.7; O: 53.3/16=3.33. Divide by 3.33 → 1:2:1 → CH₂O.'},
      {question: 'A 100 W bulb runs on 200 V. Calculate its operating resistance.', answer: 'P = V²/R → R = V²/P = 40,000 / 100 = 400 Ω.'},
      {question: 'How much more acidic is gastric juice at pH 2 compared to black coffee at pH 5?', answer: 'Difference = 3 pH units → 10³ = 1,000 times more acidic.'},
      {question: 'In a cross between `Rr × rr`, what percentage of offspring will be homozygous recessive?', answer: '50% (1 Rr : 1 rr).'},
      {question: 'Find the wavelength of a 500 Hz sound wave travelling at 340 m/s in air.', answer: 'λ = v/f = 340 / 500 = 0.68 m.'},
      {question: 'A 10 m² field sampled with five 0.5 m² quadrats yields 30 dandelions total. Estimate total population.', answer: 'Sampled area = 2.5 m² → density = 30/2.5 = 12/m² → total = 12 × 10 = 120 dandelions.'},
    ],
  },
  {
    id: 'ss3-basic-science-t2-s8',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'basic-science',
    order: 8,
    title: 'Post-UTME Science Screening Prep',
    summary: 'Tackling high-speed Nigerian university Post-UTME aptitude style, trap elimination, negative-marking caution, conceptual reasoning, and timing.',
    readMinutes: 13,
    notes: [
      'Post-UTME favours **deep conceptual twists + speed** (~30–60 seconds per question) over long messy algebra!',
      'Read **every word of the stem** — words like **EXCEPT, NOT, FALSE, LEAST** flip the entire answer.',
    ],
    introduction:
      'After scoring strongly in WAEC and JAMB, university admission screening (**Post-UTME**) separates careful thinkers from rushed guessers. Sharp **option-elimination, conceptual comparison, and steady pacing** win spots in Medicine, Engineering, Pharmacy, and Computer Science.',
    definitions: [
      {term: 'Distractor Option', meaning: 'A cleverly wrong choice crafted around a classic student mistake (e.g., forgetting to square, skipping Kelvin conversion, flipping `pH`).'},
      {term: 'Two-Pass CBT Strategy', meaning: 'Pass 1 sweeps all instant recall & easy sums; Pass 2 returns strictly to flagged tough calculations.'},
      {term: 'Process of Elimination (PoE)', meaning: 'Crossing out physically impossible or wrong-unit choices to lift accuracy sharply on hard items.'},
    ],
    formulas: [
      {label: 'Time Pacing Rule', expression: 'Time per Q = Total Minutes / Total Questions  (reserve last 5 min for review!)', notes: 'Never burn 5 minutes fighting one tough item while 15 easy marks wait ahead.'},
      {label: 'Proportional Scaling Trick', expression: 'E_k ∝ v²  |  P ∝ I²  |  F_g ∝ 1/r²  |  Period T ∝ √l', notes: 'Solves 40% of conceptual Post-UTME questions in **under 5 seconds** without plugging constants!'},
    ],
    sections: [
      {
        heading: 'Fast Scaling Shortcuts Examiners Love',
        paragraphs: [
          'If speed **triples**, KE jumps **`3² = 9×`**. If wire radius **doubles**, cross-sectional area jumps `4×` so resistance drops to **`¼`**. If pendulum length quadruples (`4l`), period **doubles (`√4 = 2×`)**. Learn scaling laws cold!',
        ],
      },
      {
        heading: 'Handling Trick Conceptual Negatives',
        paragraphs: [
          'Circle/mentally flag **`EXCEPT / INCORRECT / NOT TRUE`**. Test each option as a standalone **True/False statement** — the single odd one out jumps straight off the screen.',
        ],
      },
    ],
    typesList: [
      {name: 'Dimensional Analysis Check', description: 'Verify SI units to spot wrong formulas immediately.', example: 'Work = N·m = kg·m²/s².'},
      {name: 'Conceptual Exception Items', description: 'Classic edge cases (e.g., water expanding 4→0 °C, graphite conducting electricity, mammals laying eggs).', example: 'Platypus, mercury, graphite.'},
      {name: 'Rapid Assertion-Reason', description: 'Judge Statement 1, Statement 2, and whether 2 explains 1.', example: 'Often tests osmosis/electrolysis logic.'},
    ],
    characteristics: [
      'High-yield edge cases appear frequently: **graphite** (non-metal conductor), **mercury** (liquid metal), **bromine** (liquid non-metal), **CO** (neutral oxide), **Al₂O₃/ZnO** (amphoteric oxides).',
      'Check if screening uses **negative marking** before guessing blindly.',
      'Stay calm during computer glitches — immediately raise your hand for the invigilator.',
    ],
    advantages: [
      'Two-pass pacing and proportional scaling secure maximum scores inside tight 30–45 min screening windows.',
    ],
    disadvantages: [
      'Overthinking correct first instincts or rushing past the word "NOT" costs crucial cutoff points.',
    ],
    table: {
      title: 'Classic Post-UTME Science Edge Cases',
      headers: ['Rule', 'Famous Exception'],
      rows: [
        ['Non-metals do not conduct', 'Graphite (free delocalised electrons)'],
        ['Metals are solid at room temp', 'Mercury (Hg, liquid at 25 °C)'],
        ['Mammals give live birth', 'Platypus & echidna (egg-laying monotremes)'],
        ['Metal oxides are basic', 'ZnO, Al₂O₃, PbO (amphoteric!)'],
        ['Veins carry deoxygenated blood', 'Pulmonary vein & umbilical vein (oxygenated!)'],
      ],
    },
    diagram: {
      title: 'Two-Pass CBT Pacing Strategy',
      ascii: '  [Pass 1: 0–60% time] --> Answer ALL fast recall & clean sums; Flag hard Qs\n  [Pass 2: 60–90% time] -> Tackle flagged calculations with Elimination\n  [Final 10% time] ------> Audit "NOT/EXCEPT" stems & blank bubbles!',
      description: 'Guarantees every single easy mark on the entire paper gets captured safely.',
    },
    workedExamples: [
      {
        problem: 'A copper wire of resistance `16 Ω` is melted and stretched uniformly to **twice** its original length (same volume). What is its new resistance?',
        steps: [
          'Constant volume: `A × l = constant`. Doubling length (`2l`) halves area (`A/2`).',
          'Formula `R = ρl / A` → `R_new = ρ(2l) / (A/2) = 4 × (ρl / A) = 4R`.',
          '`R_new = 4 × 16 = 64 Ω`! (Huge Post-UTME trap: NOT `32 Ω`!).',
        ],
        answer: '64 Ω (4× original resistance).',
      },
    ],
    keyPoints: [
      'Watch scaling ratios (`v²`, `I²`, `1/r²`, `√l`) to save massive calculation time.',
      'Re-check every `EXCEPT / NOT / FALSE` stem before submitting.',
      'Memorise classic edge-case exceptions (graphite, amphoteric oxides, pulmonary vein).',
      'Use two-pass pacing so tough items never block easy trailing questions.',
    ],
    topicSummary: 'Concept sharpness, exception awareness, scaling tricks, and disciplined CBT pacing push Post-UTME scores well past competitive cutoffs.',
    practiceQuestions: [
      {question: 'Which statement about the pulmonary vein and umbilical vein is TRUE regarding blood oxygen?', answer: 'Both are exceptions among veins because they carry oxygenated blood (from lungs/placenta toward the heart).'},
      {question: 'If the length of a simple pendulum is reduced to ¼ of its original value, how does its period T change?', answer: 'T ∝ √l → √(¼) = ½. Its period is halved.'},
      {question: 'Identify the amphoteric oxide from the set: CaO, SO₂, CO, ZnO.', answer: 'ZnO (zinc oxide reacts with both acids and strong alkalis).'},
      {question: 'If an electric wire’s diameter is doubled while keeping length unchanged, what happens to its resistance?', answer: 'Area ∝ d² increases 4×, so resistance drops to ¼ of its original value.'},
      {question: 'Name the liquid metal and liquid non-metal at standard room temperature.', answer: 'Liquid metal: Mercury (Hg). Liquid non-metal: Bromine (Br₂).'},
      {question: 'Why does ice float on liquid water even though most solids sink in their own liquids?', answer: 'Between 4 °C and 0 °C, hydrogen bonds lock water molecules into an open hexagonal lattice, expanding volume and lowering density below 1 g/cm³.'},
    ],
  },
];
