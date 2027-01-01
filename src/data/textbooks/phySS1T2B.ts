import type {LessonTopic} from '../../types';

export const PHY_SS1_T2B_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-physics-t2-s2',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'physics',
    order: 13,
    title: 'Real & Apparent Cubic Expansion',
    summary:
      'Cubic (volume) expansivity of liquids, why the container expands too (γ_r = γ_a + γ_g), density change with temperature, and the anomalous expansion of water (0 °C–4 °C).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Warm a glass flask brimful of coloured water and watch the level DIP briefly before shooting up! That odd initial dip proves the glass container expands first—revealing why scientists distinguish apparent liquid expansion from TRUE real liquid expansion!',
    definitions: [
      {term: 'Real (Absolute) Cubic Expansivity (γ_r)', meaning: 'Actual increase in volume of a liquid per unit original volume per kelvin rise—independent of the container.'},
      {term: 'Apparent Cubic Expansivity (γ_a)', meaning: 'Observed increase in volume of a liquid measured inside an expanding container per unit original volume per kelvin rise.'},
      {term: 'Container Expansivity (γ_g)', meaning: 'Cubic expansivity of the solid vessel holding the liquid (γ_g = 3α_glass).'},
      {term: 'Anomalous Expansion of Water', meaning: 'Unusual behaviour where pure water CONTRACTS on warming from 0 °C to 4 °C, reaching MAXIMUM density (1,000 kg/m³) at 4 °C before expanding above 4 °C!'},
      {term: 'Density–Temperature Shift', meaning: 'Since mass stays constant and volume expands on heating, liquid density decreases as temperature rises: ρ₂ = ρ₁ / (1 + γΔθ).'},
    ],
    formulas: [
      {label: 'Real vs Apparent Link', expression: 'γ_r = γ_a + γ_g = γ_a + 3α', notes: 'All in K⁻¹ (or °C⁻¹).'},
      {label: 'Apparent Formula (Volume)', expression: 'γ_a = (V_expelled) / (V_remaining × Δθ)', notes: 'Used with density bottles.'},
      {label: 'Mass Form (Density Bottle)', expression: 'γ_a = (m₁ − m₂) / (m₂ × Δθ)', notes: 'm₁ = mass liquid at θ₁, m₂ at θ₂.'},
    ],
    sections: [
      {
        heading: 'Why Liquid Level Drops First When Heating a Glass Flask',
        paragraphs: [
          'Heat hits the glass wall FIRST before warming the liquid inside—so the flask expands briefly, making the liquid level dip down. Soon heat conducts into the liquid; because γ_liquid >> γ_glass, the liquid surges past the original mark!',
        ],
      },
      {
        heading: 'Biological Miracle of Water’s Anomalous Expansion (0 °C → 4 °C)',
        paragraphs: [
          'When winter freezes a lake, cooling surface water drops to 4 °C—becoming DENSEST and sinking to the bottom. Surface water below 4 °C (0–3 °C) is LESS dense and floats on top, freezing into an insulating sheet of ice! Beneath the ice, liquid water stays at ~4 °C—keeping fish and aquatic life alive all winter!',
        ],
      },
    ],
    typesList: [
      {name: 'Normal Liquid Expansion', description: 'Expands steadily with temperature.', example: 'Mercury, ethanol, kerosene.'},
      {name: 'Anomalous Water Expansion', description: 'Contracts 0→4 °C; expands >4 °C.', example: 'Burst water pipes in freezing winters!'},
    ],
    characteristics: [
      'Real expansivity (γ_r) is ALWAYS greater than apparent expansivity (γ_a) because γ_g > 0!',
      'At exactly 4 °C, pure water has MAXIMUM density (1.00 g/cm³ = 1,000 kg/m³) and MINIMUM volume.',
    ],
    advantages: [
      'Ice floating on top insulates deep lakes so aquatic ecosystems survive freezing seasons.',
    ],
    disadvantages: [
      'Expanding freezing water bursts sealed glass bottles, car radiators, and outdoor water pipes.',
    ],
    table: {
      title: 'Volume & Density of Water Around 4 °C',
      headers: ['Temperature (°C)', 'Volume Trend', 'Density Trend'],
      rows: [
        ['0 °C (ice)', 'Largest (floats!)', '~917 kg/m³ (lowest)'],
        ['0 °C → 4 °C (water)', 'CONTRACTS!', 'Rises toward 1,000 kg/m³'],
        ['4 °C (water)', 'MINIMUM volume', 'MAXIMUM density (1,000 kg/m³)'],
        ['> 4 °C (water)', 'Expands normally', 'Decreases smoothly'],
      ],
    },
    diagram: {
      title: 'Water Density vs Temperature Curve (Peak at 4 °C)',
      ascii:
        '   Density\n' +
        '    ^          .-\'""\'-.\n' +
        '  1000|      .\'   4°C  \'.\n' +
        '      |    .\'            \'.\n' +
        '      +---/----------------+---> T (°C)\n' +
        '          0     4         100',
      description: 'Pure water’s density peaks sharply at 4 °C, causing colder 0–3 °C water and ice to float above warmer dense 4 °C bottom water.',
    },
    workedExamples: [
      {
        problem: 'A liquid has apparent cubic expansivity 1.5 × 10⁻⁴ K⁻¹ inside a glass vessel whose linear expansivity α is 9.0 × 10⁻⁶ K⁻¹. Calculate the REAL cubic expansivity of the liquid.',
        steps: [
          'First find cubic expansivity of glass: γ_g = 3α = 3 × (9.0 × 10⁻⁶) = 2.7 × 10⁻⁵ K⁻¹ = 0.27 × 10⁻⁴ K⁻¹.',
          'Apply γ_r = γ_a + γ_g = (1.5 × 10⁻⁴) + (0.27 × 10⁻⁴) = 1.77 × 10⁻⁴ K⁻¹.',
        ],
        answer: 'γ_r = 1.77 × 10⁻⁴ K⁻¹.',
      },
    ],
    keyPoints: [
      'γ_r = γ_a + γ_g = γ_a + 3α (watch powers of ten!).',
      'Always convert α → 3α before adding to γ_a!',
      'Water has MAXIMUM density (1,000 kg/m³) and MINIMUM volume at 4 °C.',
      'Floating ice protects lake fish beneath at 4 °C.',
    ],
    topicSummary:
      'Because liquid containers expand too, true cubic expansivity equals apparent expansivity plus container expansivity (3α). Water’s unique contraction from 0–4 °C peaks density at 4 °C, preserving life beneath frozen lakes.',
    practiceQuestions: [
      {question: 'Write the formula connecting real cubic expansivity (γ_r), apparent expansivity (γ_a), and linear expansivity (α) of the vessel.', answer: 'γ_r = γ_a + 3α.'},
      {question: 'Why does the water level in a heated glass flask drop briefly before rising?', answer: 'The glass bulb heats and expands FIRST, briefly increasing container volume before heat reaches and expands the liquid.'},
      {question: 'At what temperature does pure water have maximum density and minimum volume?', answer: '4 °C.'},
      {question: 'Find γ_r if γ_a = 1.6×10⁻⁴ K⁻¹ in a vessel with γ_g = 2.5×10⁻⁵ K⁻¹.', answer: '1.6×10⁻⁴ + 0.25×10⁻⁴ = 1.85 × 10⁻⁴ K⁻¹.'},
      {question: 'Explain why fish survive winter underneath a frozen pond.', answer: 'Water at 4 °C is densest and sinks to the bottom, while colder 0–3 °C water and insulating ice float on top.'},
      {question: 'Why do car owners in cold climates add antifreeze to water-cooled radiators?', answer: 'To stop water freezing and expanding inside the engine block, which could crack the metal.'},
    ],
  },
  {
    id: 'ss1-physics-t2-s3',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'physics',
    order: 14,
    title: 'Specific Heat Capacity & Calorimetry',
    summary:
      'Heat capacity (C) vs specific heat capacity (c), Q = mcΔθ, electrical heater calorimetry (IVt = mcΔθ), method of mixtures, and coastal land/sea breezes.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Walk barefoot on sunny beach sand at noon and it scorches your soles—dash into the ocean right beside it and the water feels refreshingly cool! Water’s massive specific heat capacity (4,200 J/kg·K) lets it soak up enormous solar heat with barely a degree change!',
    definitions: [
      {term: 'Specific Heat Capacity (c)', meaning: 'Heat energy required to raise the temperature of 1 kg of a substance by 1 K (or 1 °C): c = Q / (m Δθ) (SI unit: J kg⁻¹ K⁻¹).'},
      {term: 'Heat Capacity (C)', meaning: 'Heat energy required to raise the temperature of the ENTIRE body by 1 K: C = m c (SI unit: J K⁻¹).'},
      {term: 'Calorimetry', meaning: 'Experimental measurement of heat energy transferred during warming, cooling, or mixing inside an insulated vessel (calorimeter).'},
      {term: 'Method of Mixtures', meaning: 'Determining unknown specific heat capacity by dropping a hot solid into cool water and applying Heat Lost = Heat Gained.'},
      {term: 'Lagging (Thermal Insulation)', meaning: 'Cotton wool or felt jacket wrapping a calorimeter to cut heat loss to the surrounding air.'},
    ],
    formulas: [
      {label: 'Heat Gained / Lost', expression: 'Q = m c Δθ = C Δθ', notes: 'Δθ in °C or K (same difference!).'},
      {label: 'Electrical Heater Method', expression: 'I V t = P t = m c Δθ', notes: 'Assume negligible heat loss.'},
      {label: 'Method of Mixtures', expression: 'm_h c_h (θ_h − θ_f) = m_w c_w (θ_f − θ_w) + m_cal c_cal (θ_f − θ_w)', notes: 'Heat lost = Heat gained.'},
    ],
    sections: [
      {
        heading: 'How to Reduce Heat Loss in Calorimetry Practicals',
        paragraphs: ['Four smart precautions improve accuracy dramatically:'],
        bullets: [
          'Lag the calorimeter tightly with cotton wool / felt and place an insulating lid on top.',
          'Use a bright polished copper outer shield to minimize radiation loss.',
          'Stir gently and continuously for uniform temperature throughout the mixture.',
          'Transfer the hot metal block swiftly and shake off boiling water drops first!',
        ],
      },
      {
        heading: 'Real-World Power of Water’s High Specific Heat Capacity (4,200 J/kg·K)',
        paragraphs: [
          'Water cools car engines (absorbs huge waste heat safely!), keeps coastal towns like Lagos milder than inland deserts, and drives daily sea breezes (by day sand heats fast → warm air rises → cool sea breeze blows inland; reversed at night!).',
        ],
      },
    ],
    typesList: [
      {name: 'High c Substance', description: 'Warms slowly, cools slowly.', example: 'Water (4,200 J/kg·K) — ideal coolant!'},
      {name: 'Low c Substance', description: 'Warms rapidly, cools rapidly.', example: 'Copper (390 J/kg·K), Iron (450 J/kg·K), Lead (130 J/kg·K).'},
    ],
    characteristics: [
      'A small copper calorimeter absorbs part of the heat too—ALWAYS include m_cal c_cal Δθ if given in WAEC problems!',
      '100% power conversion means P × t = m × c × Δθ (always convert minutes → seconds!).',
    ],
    advantages: [
      'High c makes water unmatched for radiators, central heating, and climate buffering.',
    ],
    disadvantages: [
      'Boiling large volumes of water takes much more time and electricity than heating oil or metals.',
    ],
    table: {
      title: 'Specific Heat Capacity (c) vs Heat Capacity (C)',
      headers: ['Feature', 'Specific Heat Capacity (c)', 'Heat Capacity (C = mc)'],
      rows: [
        ['Mass Considered', 'Strictly 1 kg unit mass', 'Entire object mass m'],
        ['SI Unit', 'J kg⁻¹ K⁻¹', 'J K⁻¹'],
        ['Depends on Mass?', 'No (material property!)', 'Yes (bigger object → larger C)'],
        ['Example (Water)', '4,200 J kg⁻¹ K⁻¹', '2 kg water → C = 8,400 J/K'],
      ],
    },
    diagram: {
      title: 'Insulated Method-of-Mixtures Calorimeter',
      ascii:
        '       [Thermometer]   [Stirrer]\n' +
        '       +------o----------o------+\n' +
        '       |      |  (lid)   |      |\n' +
        '       |  ::: | [water]  | :::  |  ::: = wool lagging\n' +
        '       |  ::: |  [hot]   | :::  |  polished inner Cu cup\n' +
        '       +------------------------+',
      description: 'Thermal lagging, lid, gentle stirring, and rapid transfer preserve Heat Lost by Hot Solid = Heat Gained by Water + Calorimeter.',
    },
    workedExamples: [
      {
        problem: 'A 2.0 kW electric kettle heats 1.5 kg of water from 20 °C to 100 °C. Calculate the minimum time needed (c_water = 4,200 J kg⁻¹ K⁻¹).',
        steps: [
          'Δθ = 100 − 20 = 80 K.',
          'Heat needed Q = mcΔθ = 1.5 × 4,200 × 80 = 504,000 J.',
          'Power P = 2.0 kW = 2,000 W (J/s).',
          'Time t = Q ÷ P = 504,000 ÷ 2,000 = 252 s = 4 min 12 s.',
        ],
        answer: 't = 252 s (4 minutes 12 seconds).',
      },
      {
        problem: 'A 0.2 kg metal block at 100 °C is dropped into 0.5 kg of water at 20 °C. Final temperature is 24 °C. Find c_metal (ignore calorimeter; c_water = 4,200 J/kg·K).',
        steps: [
          'Heat lost by metal = 0.2 × c × (100 − 24) = 15.2 c.',
          'Heat gained by water = 0.5 × 4,200 × (24 − 20) = 8,400 J.',
          'Equate: 15.2 c = 8,400 → c = 8,400 ÷ 15.2 ≈ 552.6 J kg⁻¹ K⁻¹.',
        ],
        answer: 'c_metal ≈ 553 J kg⁻¹ K⁻¹.',
      },
    ],
    keyPoints: [
      'Q = mcΔθ (always convert minutes → seconds in Pt = mcΔθ!).',
      'Heat Capacity C = mc (J/K); Specific Heat Capacity c = Q/(mΔθ) (J/kg·K).',
      'Method of mixtures: Heat Lost = Heat Gained (include calorimeter if given).',
      'Water’s c = 4,200 J/kg·K drives car radiators and coastal breezes.',
    ],
    topicSummary:
      'Calorimetry quantifies heat exchange via Q = mcΔθ, uniting electrical heater calculations, method-of-mixtures experiments, and water’s huge thermal inertia in cooling systems and weather.',
    practiceQuestions: [
      {question: 'Calculate the heat required to warm 3 kg of aluminium from 25 °C to 75 °C (c = 900 J/kg·K).', answer: 'Q = 3 × 900 × 50 = 135,000 J (135 kJ).'},
      {question: 'Distinguish between heat capacity and specific heat capacity.', answer: 'Heat capacity (J/K) is for the whole body (mc); specific heat capacity (J/kg·K) is per 1 kg mass.'},
      {question: 'State two precautions taken in a method-of-mixtures experiment to reduce heat loss.', answer: 'Lag the calorimeter with cotton wool + lid, and transfer the hot object swiftly while stirring gently.'},
      {question: 'Why does sea breeze blow from sea to land during hot afternoons?', answer: 'Land has much lower specific heat capacity than water, heats up faster, warm air rises over land, and cooler denser sea air rushes inland.'},
      {question: 'Find the final temperature when 1 kg of water at 80 °C mixes with 1 kg of water at 20 °C.', answer: 'Equal masses & same c → (80 + 20)/2 = 50 °C.'},
      {question: 'A 100 W heater runs for 5 min warming 0.5 kg liquid by 30 K. Find c.', answer: 'Q = 100 × 300 = 30,000 J → c = 30,000/(0.5 × 30) = 2,000 J/kg·K.'},
    ],
  },
  {
    id: 'ss1-physics-t2-s4',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'physics',
    order: 15,
    title: 'Transfer of Heat & Thermos Flask',
    summary:
      'Conduction, convection, and radiation mechanisms; good vs poor conductors; Leslie cube radiation surfaces; and how every part of a vacuum (thermos) flask blocks all three modes.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Leave a steel spoon in hot soup and the handle burns your fingers (conduction); watch boiling pot water roll upward (convection); step outside under noon sunshine and feel warmth across 150 million km of empty vacuum (radiation)! A humble thermos flask brilliantly stops ALL THREE at once!',
    definitions: [
      {term: 'Conduction', meaning: 'Heat transfer through solids (no bulk material movement) by vibrating atoms and rapid free-electron collisions (best in metals!).'},
      {term: 'Convection', meaning: 'Heat transfer through fluids (liquids/gases) by bulk circular currents driven by warmer, less dense fluid rising and cooler, denser fluid sinking.'},
      {term: 'Radiation', meaning: 'Heat transfer as infrared electromagnetic waves—requires NO medium at all (travels through vacuum at the speed of light!).'},
      {term: 'Thermal Conductor vs Insulator', meaning: 'Conductors (Ag, Cu, Al) transfer heat swiftly via free electrons; insulators (wood, air, wool, plastics) trap heat.'},
      {term: 'Blackbody / Dull Black Surface', meaning: 'Best ABSORBER and best EMITTER of thermal infrared radiation; shiny silvery surfaces are worst emitters/absorbers (best reflectors!).'},
    ],
    formulas: [
      {label: 'Conduction Rate Concept', expression: 'Q/t ∝ k A Δθ / L', notes: 'Larger area A & steeper Δθ speed heat flow.'},
    ],
    sections: [
      {
        heading: 'How a Vacuum (Thermos) Flask Defeats All Three Heat Transfers',
        paragraphs: ['Every single layer inside a thermos flask targets one exact heat-loss mode:'],
        bullets: [
          'Vacuum gap between double glass walls → stops CONDUCTION AND CONVECTION completely (no particles!).',
          'Shiny silvered inner surfaces → reflect infrared heat waves, stopping RADIATION!',
          'Cork / plastic stopper & insulating base pads → minimize tiny conduction/evaporation leaks!',
        ],
      },
      {
        heading: 'Everyday Applications of Heat Transfer',
        paragraphs: ['Design choices everywhere exploit surface colour and air trapping:'],
        bullets: [
          'White painted roofs & light clothes reflect tropical sunlight; dull black car radiators & solar collectors absorb/emit strongly.',
          'Heating elements sit at the BOTTOM of electric kettles (warm water rises by convection!); AC cooling units mount near the TOP (cool dense air sinks!).',
          'Woollen blankets and feathered birds trap pockets of still AIR (terrible conductor!).',
        ],
      },
    ],
    typesList: [
      {name: 'Conduction', description: 'Solids; particle vibrations + free e⁻.', example: 'Metal frying pan handle.'},
      {name: 'Convection', description: 'Fluids (liquids & gases); density currents.', example: 'Room ventilation, kettle boiling, sea breeze.'},
      {name: 'Radiation', description: 'Empty space / vacuum; infrared EM waves.', example: 'Sunlight warming Earth, campfire glow.'},
    ],
    characteristics: [
      'Metals conduct heat fast because of mobile free electrons (same electrons conduct electricity!).',
      'Trapped still air is one of the best everyday thermal insulators.',
    ],
    advantages: [
      'Thermos flasks keep hot tea steaming or cold drinks icy for hours without power.',
    ],
    disadvantages: [
      'Poor attic/wall insulation wastes massive electricity on heating and air conditioning.',
    ],
    table: {
      title: 'Conduction vs Convection vs Radiation',
      headers: ['Mode', 'Main Medium', 'Needs Matter?', 'Best Blocked By'],
      rows: [
        ['Conduction', 'Solids (esp. metals)', 'Yes', 'Vacuum, wood, cork, trapped air'],
        ['Convection', 'Liquids & gases', 'Yes', 'Vacuum, sealed lid/stopper'],
        ['Radiation', 'Vacuum / transparent air', 'NO (EM waves!)', 'Shiny silvered reflective surface'],
      ],
    },
    diagram: {
      title: 'Cutaway of a Vacuum (Thermos) Flask',
      ascii:
        '          [ Plastic Cork Stopper ]  <-- stops convection/evaporation\n' +
        '         ||  |                |  ||\n' +
        '         ||  |   Hot Tea /    |  || <-- silvered walls (blocks radiation!)\n' +
        '  vac -->||  |   Cold Drink   |  || <-- vacuum gap (blocks cond. & conv.!)\n' +
        '         ||  |________________|  ||\n' +
        '          \\___[Cork Support]____/   <-- minimizes base conduction',
      description: 'Combining vacuum double walls, silvered glass, and insulating cork supports blocks conduction, convection, and radiation simultaneously.',
    },
    workedExamples: [
      {
        problem: 'Explain why a stainless-steel kettle stays shiny on the outside while the base of a charcoal-fired pot turns dull black, and how each affects cooking efficiency.',
        steps: [
          'Shiny outer steel surface is a POOR emitter of infrared radiation → reduces heat loss from hot water to the kitchen!',
          'Dull black pot bottom is a GREAT absorber of infrared radiation → grabs maximum heat from the glowing fire underneath!',
        ],
        answer: 'Shiny exterior reduces radiated heat loss; dull black base maximizes absorbed heat from the flame.',
      },
    ],
    keyPoints: [
      'Conduction (solids), Convection (fluids), Radiation (vacuum OK — infrared!).',
      'Dull black = best absorber & best emitter; shiny silver = best reflector (worst emitter!).',
      'Thermos: vacuum kills conduction+convection; silvered walls kill radiation; cork kills stopper leak.',
      'Kettle element at BOTTOM; AC vent at TOP (convection currents!).',
    ],
    topicSummary:
      'Heat travels via conduction in solids, convection currents in fluids, and infrared radiation across vacuum—principles engineered masterfully into kettles, AC vents, building roofs, and vacuum flasks.',
    practiceQuestions: [
      {question: 'Name the only mode of heat transfer that works through a vacuum.', answer: 'Radiation (infrared electromagnetic waves).'},
      {question: 'Explain how the vacuum gap and silvered walls work inside a thermos flask.', answer: 'Vacuum eliminates conduction and convection (no particles); silvered walls reflect infrared waves reducing radiation.'},
      {question: 'Why are air conditioners mounted high near the ceiling while water-heater coils sit at the bottom of a tank?', answer: 'Cool air sinks by convection from the ceiling; warm water rises by convection from the tank bottom.'},
      {question: 'Why do people in hot sunny countries prefer white-painted houses and light clothing?', answer: 'White shiny surfaces reflect infrared radiation and absorb far less solar heat than dull dark surfaces.'},
      {question: 'Why does a metal floor tile feel colder than a wooden rug at the exact same room temperature?', answer: 'Metal conducts heat rapidly away from your warm bare foot; wood is an insulator and pulls heat slowly.'},
      {question: 'In Leslie’s cube, which face emits the MOST heat radiation: dull black or polished silver?', answer: 'Dull black face.'},
    ],
  },
  {
    id: 'ss1-physics-t2-s5',
    classLevel: 'SS1',
    term: 'Second Term',
    subject: 'physics',
    order: 16,
    title: 'Evaporation, Boiling & Humidity',
    summary:
      'Cooling effect of evaporation, factors speeding evaporation, boiling vs evaporation, effect of pressure on boiling point (pressure cooker), latent heat concept, and relative humidity.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Why does stepping out of a warm shower make you shiver instantly? Why do clay water pots (randa) keep drinking water icy cool without electricity? Both marvels run on the cooling power of evaporation and latent heat!',
    definitions: [
      {term: 'Evaporation', meaning: 'Slow escape of the fastest, highest-energy molecules from a liquid’s surface into vapour at ANY temperature below boiling point.'},
      {term: 'Boiling (Ebullition)', meaning: 'Rapid vaporization occurring throughout the ENTIRE liquid volume at a fixed boiling temperature when SVP equals external atmospheric pressure.'},
      {term: 'Saturated Vapour Pressure (SVP)', meaning: 'Maximum pressure exerted by vapour in dynamic equilibrium with its own liquid at a given temperature.'},
      {term: 'Relative Humidity (RH)', meaning: '(Actual mass/SVP of water vapour in air ÷ Max mass/SVP needed to saturate air at same T) × 100%.'},
      {term: 'Dew Point', meaning: 'Temperature to which air must cool at constant pressure for water vapour inside it to become saturated and condense into dew.'},
    ],
    formulas: [
      {label: 'Relative Humidity (SVP)', expression: 'RH = (SVP at Dew Point / SVP at Air Temp) × 100%', notes: 'Measured with wet/dry bulb hygrometer.'},
      {label: 'Latent Heat Equation', expression: 'Q = m L', notes: 'L_v (steam) ≈ 2.26 × 10⁶ J/kg; L_f (ice) ≈ 3.36 × 10⁵ J/kg.'},
    ],
    sections: [
      {
        heading: 'Why Evaporation Causes Cooling & Four Speed-Up Factors',
        paragraphs: ['The fastest molecules escape from the liquid surface, carrying away high kinetic energy and dropping the average energy (temperature!) of the remaining liquid!'],
        bullets: [
          'Speed up evaporation by: (1) higher temperature, (2) larger surface area, (3) moving wind/breeze sweeping vapour away, (4) lower humidity (dry harmattan air!).',
          'Examples: sweating cools human skin; clay water pots seep water through pores to evaporate & chill; methylated spirit feels freezing on skin!',
        ],
      },
      {
        heading: 'How Pressure Shifts Boiling Point (Mountains vs Pressure Cooker)',
        paragraphs: ['Liquids boil when SVP = external pressure! Raising pressure inside a sealed PRESSURE COOKER pushes water’s boiling point up to ~120 °C—cooking tough beans in half the time! Climbing a high mountain lowers air pressure, dropping boiling point to ~85–90 °C (food takes longer to cook!).'],
      },
    ],
    typesList: [
      {name: 'Evaporation', description: 'Surface-only, quiet, any temp, cools liquid.', example: 'Clothes drying on a washing line.'},
      {name: 'Boiling', description: 'Whole bulk, bubbles, fixed b.p., temp steady.', example: 'Water bubbling vigorously at 100 °C.'},
    ],
    characteristics: [
      'During boiling or melting, thermometer reading stays FLAT even while heating continues—added energy (latent heat!) breaks intermolecular bonds instead of raising KE!',
      'Low relative humidity (dry air) = huge difference between wet-bulb and dry-bulb thermometers; high RH (rainy/muggy) = clothes dry painfully slowly!',
    ],
    advantages: [
      'Evaporative cooling powers human sweating, clay-pot water storage, and refrigerators (freon loop!).',
    ],
    disadvantages: [
      'High ambient humidity slows sweat evaporation, making tropical heat feel suffocating.',
    ],
    table: {
      title: 'Evaporation vs Boiling Comparison',
      headers: ['Feature', 'Evaporation', 'Boiling'],
      rows: [
        ['Where It Happens', 'Surface only', 'Throughout entire liquid'],
        ['Temperature', 'Any temp below b.p.', 'Fixed exact boiling point'],
        ['Speed & Bubbles', 'Slow, silent, no bubbles', 'Rapid, turbulent bubbles'],
        ['Effect on Liquid Temp', 'Causes cooling!', 'Remains constant'],
        ['Effect of Wind', 'Speeds up strongly', 'No significant effect'],
      ],
    },
    diagram: {
      title: 'Cooling by Sweating / Porous Clay Pot',
      ascii:
        '      Fastest molecules ESCAPE --->  o  o  o (vapour)\n' +
        '      ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~  (surface)\n' +
        '      Slower molecules remain behind -> LOWER average KE -> COOLER liquid!',
      description: 'Because the highest-energy molecules leave the surface first, the remaining liquid cools until heat flows back in from the surroundings.',
    },
    workedExamples: [
      {
        problem: 'If the SVP of water at air temperature (30 °C) is 32 mmHg and the SVP at the dew point (20 °C) is 17.6 mmHg, calculate the relative humidity of the air.',
        steps: [
          'RH = (SVP at dew point ÷ SVP at air temp) × 100%.',
          'RH = (17.6 ÷ 32) × 100% = 0.55 × 100% = 55.0%.',
        ],
        answer: 'Relative humidity = 55.0%.',
      },
    ],
    keyPoints: [
      'Evaporation = surface, any temp, causes cooling; Boiling = whole liquid, fixed b.p., temp steady.',
      'Higher pressure → HIGHER boiling point (pressure cooker ~120 °C!); lower pressure → LOWER b.p.',
      'RH = (SVP at dew point / SVP at air temp) × 100%.',
      'Wet clothes dry fastest on hot, dry (low RH), windy days with wide area spread.',
    ],
    topicSummary:
      'Evaporation removes high-energy surface molecules to cool skin and clay pots, boiling matches SVP to external pressure, and relative humidity governs drying, dew, and human comfort.',
    practiceQuestions: [
      {question: 'State four differences between evaporation and boiling.', answer: 'Evaporation occurs at surface only, at any temp, slowly without bubbles, causing cooling. Boiling occurs throughout bulk, at fixed b.p., rapidly with bubbles, at constant temp.'},
      {question: 'Explain why a pressure cooker cooks beans much faster than an open pot.', answer: 'Trapped steam raises pressure inside, elevating water’s boiling point above 100 °C (~120 °C) so food cooks at a higher temperature.'},
      {question: 'Name four factors that speed up evaporation of wet laundry.', answer: 'Higher temperature, wind/air movement, larger spread-out surface area, and lower humidity (dry air).'},
      {question: 'Define dew point and relative humidity.', answer: 'Dew point is the temp where air cools to saturation; RH = (SVP at dew point ÷ SVP at air temp) × 100%.'},
      {question: 'Why does rubbing methylated spirit on your hand feel very cold?', answer: 'It evaporates rapidly, absorbing latent heat of vaporization straight from your skin.'},
      {question: 'Find RH if SVP at dew point = 12 mmHg and SVP at room temp = 20 mmHg.', answer: '(12/20) × 100% = 60%.'},
    ],
  },
];
