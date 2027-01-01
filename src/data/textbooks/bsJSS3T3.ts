import type {LessonTopic} from '../../types';

export const BS_JSS3_T3_TOPICS: LessonTopic[] = [
  {
    id: 'jss3-basic-science-t3-s1',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'basic-science',
    order: 4,
    title: 'Acids, Bases & Salts Full Review',
    summary:
      'Consolidate properties, natural and synthetic indicators, the pH scale, neutralisation reactions, and everyday Nigerian examples of acids, bases, and salts.',
    readMinutes: 10,
    notes: [
      'Acids taste sour, turn blue litmus red, have pH < 7, and release H⁺ ions in water.',
      'Bases/alkalis feel soapy, taste bitter, turn red litmus blue, have pH > 7, and release OH⁻ ions.',
      'Neutralisation: Acid + Base → Salt + Water.',
      'Common indicators: litmus, phenolphthalein, methyl orange, and hibiscus/red-cabbage extract.',
    ],
    introduction:
      'From tangy lime juice and car battery acid to antacid tablets curing heartburn and table salt seasoning soup, acids, bases, and salts shape our kitchens, farms, and bodies every single day. This review ties together all key BECE tests, pH values, and neutralisation uses.',
    definitions: [
      {term: 'Acid', meaning: 'Substance that produces hydrogen ions (H⁺) in water and turns blue litmus red.'},
      {term: 'Alkali', meaning: 'A water-soluble base producing hydroxide ions (OH⁻) and turning red litmus blue.'},
      {term: 'Neutralisation', meaning: 'Reaction between an acid and a base producing a salt and water only.'},
      {term: 'pH scale', meaning: 'Numerical scale from 0 to 14 measuring acidity (<7), neutrality (7), or alkalinity (>7).'},
    ],
    formulas: [
      {label: 'Neutralisation', expression: 'HCl + NaOH → NaCl + H₂O', notes: 'Always yields salt + water.'},
      {label: 'Acid + Carbonate', expression: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑', notes: 'Releases fizzing CO₂.'},
      {label: 'Acid + Reactive metal', expression: 'Zn + H₂SO₄ → ZnSO₄ + H₂↑', notes: 'Hydrogen pops with lighted splint.'},
    ],
    sections: [
      {
        heading: 'Organic vs Mineral Acids & Indicator Colours',
        paragraphs: [
          'Weak organic acids occur safely in foods (citric in orange, ethanoic in vinegar, lactic in milk). Strong mineral acids (HCl, H₂SO₄, HNO₃) are corrosive lab/industrial reagents.',
        ],
        bullets: [
          'Litmus: red in acid, blue in alkali.',
          'Phenolphthalein: colourless in acid, pink in alkali.',
          'Methyl orange: red/pink in acid, yellow in alkali.',
          'Universal indicator: shows full pH rainbow (red = strong acid, green = neutral pH 7, purple = strong alkali).',
        ],
      },
      {
        heading: 'Everyday Uses of Neutralisation',
        paragraphs: [
          'Balancing excessive acid with a safe mild base solves practical everyday problems.',
        ],
        bullets: [
          'Indigestion / heartburn: antacid milk of magnesia [Mg(OH)₂] neutralises excess stomach HCl.',
          'Acidic soil on farms: farmers add lime (CaO/CaCO₃) so crops absorb nutrients well.',
          'Bee sting (acidic): soothe with mild baking soda paste. Wasp sting (alkaline): soothe with dilute vinegar.',
          'Tooth decay: slightly alkaline toothpaste neutralises mouth acids after eating sugar.',
        ],
      },
    ],
    typesList: [
      {name: 'Strong Acid', description: 'Corrosive mineral acid (pH 0–2).', example: 'HCl, H₂SO₄, HNO₃'},
      {name: 'Weak Acid', description: 'Mild food acid (pH 3–6).', example: 'Vinegar, lemon juice, rainwater'},
      {name: 'Alkali (Soluble Base)', description: 'Soapy solution (pH 8–14).', example: 'NaOH, KOH, lime water, soap'},
      {name: 'Salt', description: 'Ionic compound made from neutralisation.', example: 'NaCl, CaSO₄, CuSO₄'},
    ],
    characteristics: [
      'Lower pH = stronger acid; higher pH = stronger alkali.',
      'Pure distilled water has neutral pH 7.',
      'All bases react with acids, though only soluble bases are called alkalis.',
    ],
    advantages: [
      'Neutralisation relieves stomach pain, restores farm soil, and treats acidic factory waste.',
    ],
    disadvantages: [
      'Strong acids and caustic soda cause severe chemical burns to eyes and skin.',
    ],
    table: {
      title: 'Indicator Colour Changes Summary',
      headers: ['Indicator', 'In Acid (pH < 7)', 'Neutral (pH 7)', 'In Alkali (pH > 7)'],
      rows: [
        ['Litmus', 'Red', 'Purple', 'Blue'],
        ['Methyl orange', 'Red / pink', 'Orange', 'Yellow'],
        ['Phenolphthalein', 'Colourless', 'Colourless', 'Pink'],
        ['Universal', 'Red / Orange / Yellow', 'Green', 'Blue / Violet'],
      ],
    },
    diagram: {
      title: 'The pH Scale (0 to 14)',
      ascii:
        '  0----2----4----6--[7]--8----10----12----14\n' +
        '  Strong Acid  Weak  N  Weak   Strong Alkali\n' +
        '  (HCl,batt.) (vineg)(H₂O)     (NaOH, bleach)',
      description:
        'Acidity increases toward 0, alkalinity increases toward 14, and pH 7 marks pure neutral water.',
    },
    workedExamples: [
      {
        problem: 'A farmer finds her farm soil has pH 4.5, too acidic for maize. What should she apply?',
        steps: [
          'Soil below pH 7 is acidic.',
          'Adding an alkaline/basic substance raises soil pH back near 6.5–7.',
        ],
        answer: 'Agricultural lime (calcium oxide, slaked lime, or powdered limestone).',
      },
      {
        problem: 'Predict the salt formed when nitric acid reacts with potassium hydroxide.',
        steps: [
          'Base supplies K⁺; nitric acid supplies NO₃⁻.',
          'Equation: HNO₃ + KOH → KNO₃ + H₂O.',
        ],
        answer: 'Potassium nitrate (KNO₃) and water.',
      },
      {
        problem: 'Identify solutions X (pH 2), Y (pH 7), and Z (pH 12).',
        steps: [
          'pH 2 = strong acid; pH 7 = neutral; pH 12 = strong alkali.',
        ],
        answer: 'X = strong acid; Y = neutral; Z = strong alkali.',
      },
    ],
    keyPoints: [
      'Acid + Base → Salt + Water (neutralisation).',
      'Acids turn blue litmus red (pH < 7); alkalis turn red litmus blue (pH > 7).',
      'Remember safe rule: Add Acid slowly to Water, never water to conc. acid.',
      'Lime treats acidic farm soils; antacids treat stomach acid.',
      'Every alkali is a base, but insoluble bases are not alkalis.',
    ],
    topicSummary:
      'Acids (pH < 7), bases/alkalis (pH > 7), and salts are identified via indicators and combined cleanly through neutralisation—supporting agriculture, digestion relief, safe waste treatment, and food chemistry.',
    practiceQuestions: [
      {question: '1. Define neutralisation.', answer: 'The chemical reaction of an acid with a base to produce a salt and water only.'},
      {question: '2. State the pH of pure water.', answer: 'pH 7 (neutral).'},
      {question: '3. Give two natural acids found in foods.', answer: 'Citric acid (oranges/lemons), ethanoic acid (vinegar), or lactic acid (sour milk).'},
      {question: '4. What colour does phenolphthalein turn in NaOH solution?', answer: 'Pink.'},
      {question: '5. How can a painful acidic bee sting be relieved safely?', answer: 'By rubbing mild alkaline baking soda (NaHCO₃) solution onto the sting.'},
      {question: '6. Name the gas evolved when zinc reacts with dilute HCl.', answer: 'Hydrogen gas (H₂), which gives a squeaky pop with a lighted splint.'},
    ],
  },
  {
    id: 'jss3-basic-science-t3-s2',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'basic-science',
    order: 5,
    title: 'Metals, Alloys & Rust Control',
    summary:
      'Compare metals and non-metals, review useful alloys (steel, brass, bronze, duralumin), and master rusting requirements and prevention.',
    readMinutes: 10,
    notes: [
      'Metals are lustrous, malleable, ductile, sonorous, and good conductors of heat and electricity.',
      'Alloys blend elements to increase hardness, strength, or rust resistance.',
      'Rusting of iron requires BOTH oxygen (air) AND water (moisture) simultaneously.',
      'Prevention: painting, oiling/greasing, galvanising (zinc coat), tin-plating, alloying (stainless steel).',
    ],
    introduction:
      'Look at an unpainted iron gate after one Nigerian rainy season: shiny silver turns flaky reddish-brown rust! Understanding how metals differ from non-metals, why alloys outlast pure metals, and how to block moisture/oxygen saves huge repair costs on roofs, cars, and bridges.',
    definitions: [
      {term: 'Malleable', meaning: 'Capable of being hammered or rolled into thin sheets without snapping (e.g., aluminium foil).'},
      {term: 'Ductile', meaning: 'Capable of being drawn out into long thin wires (e.g., copper cables).'},
      {term: 'Rusting', meaning: 'Slow oxidation of iron/steel in the presence of oxygen and water forming flaky Fe₂O₃·xH₂O.'},
      {term: 'Galvanising', meaning: 'Coating iron or steel roofing sheets with a thin protective layer of zinc.'},
    ],
    formulas: [
      {label: 'Rusting conditions', expression: 'Iron + Oxygen + Water → Hydrated Iron(III) oxide (Rust)', notes: 'Saltwater speeds rusting dramatically.'},
    ],
    sections: [
      {
        heading: 'Metals vs Non-Metals & Common Alloys',
        paragraphs: [
          'Nearly every engineering material chooses between conducting metals, insulating non-metals, and tough engineered alloys.',
        ],
        bullets: [
          'Exceptions to remember: Mercury is a liquid metal; Graphite is a conducting non-metal; Diamond is hard & lustrous.',
          'Steel (Fe + C): buildings & rails. Brass (Cu + Zn): locks & hinges. Bronze (Cu + Sn): bells & statues.',
          'Stainless steel (Fe + Cr + Ni): resists rust completely in sinks & cutlery.',
        ],
      },
      {
        heading: 'Blocking Rust Effectively',
        paragraphs: [
          'Removing EITHER air OR water stops rusting completely. Coastal towns like Port Harcourt and Lagos face faster rusting because salty sea spray accelerates corrosion.',
        ],
        bullets: [
          'Barrier coats: paint (gates), oil/grease (bicycle chains), plastic coating (dish racks).',
          'Metal plating: galvanising (zinc roofing sheets—sacrificial protection even when scratched!), tin-plating (food cans), chrome-plating (taps).',
          'Alloying: mixing chromium & nickel into iron to make stainless steel.',
        ],
      },
    ],
    typesList: [
      {name: 'Barrier Protection', description: 'Blocks air/water contact directly.', example: 'Painting, greasing, oiling'},
      {name: 'Galvanising', description: 'Zinc layer corrodes preferentially before iron.', example: 'Corrugated zinc roofing sheets'},
      {name: 'Alloying', description: 'Builds corrosion resistance inside the metal itself.', example: 'Stainless steel kitchenware'},
    ],
    characteristics: [
      'Dry air alone OR boiled air-free water alone will NOT rust iron nails.',
      'Only iron and steel "rust"; other metals undergo general corrosion/tarnishing.',
      'Zinc protects iron even if scratched because zinc is more reactive than iron.',
    ],
    advantages: [
      'Rust prevention extends bridge, car, and roofing lifespans by decades.',
    ],
    disadvantages: [
      'Annual rust damage costs billions in weakened vehicles, pipes, and structures.',
    ],
    table: {
      title: 'Metals vs Non-Metals Comparison',
      headers: ['Property', 'Metals', 'Non-Metals'],
      rows: [
        ['Appearance', 'Shiny (lustrous)', 'Usually dull'],
        ['Heat & electricity', 'Good conductors', 'Poor conductors (except graphite)'],
        ['Malleability / Ductility', 'Malleable & ductile', 'Brittle when solid'],
        ['State at room temp', 'Mostly solid (except Hg)', 'Gas, liquid (Br₂), or solid'],
      ],
    },
    diagram: {
      title: 'Classic 3-Tube Rusting Experiment',
      ascii:
        '  Tube A (Air + Water)     -> RUSTS heavily!\n' +
        '  Tube B (Boiled H₂O + oil)-> NO rust (no oxygen!)\n' +
        '  Tube C (Dry air + CaCl₂) -> NO rust (no water!)',
      description:
        'Proof that iron requires BOTH oxygen and water together—blocking either element halts rusting completely.',
    },
    workedExamples: [
      {
        problem: 'Why is a layer of cooking oil poured over boiled water in Tube B of the rust experiment?',
        steps: [
          'Boiling drives dissolved oxygen out of water.',
          'The floating oil seal stops fresh air from re-dissolving into the water.',
        ],
        answer: 'To block atmospheric oxygen from dissolving back into the boiled water.',
      },
      {
        problem: 'Why do bicycle chains use grease instead of paint to prevent rust?',
        steps: [
          'Moving chain links scrape paint off quickly.',
          'Grease blocks moisture AND reduces friction smoothly at the same time.',
        ],
        answer: 'Grease both stops rust and lubricates moving links without flaking off.',
      },
      {
        problem: 'Explain why cars parked near the sea in Lagos rust faster than cars in dry Abuja.',
        steps: [
          'Sea breeze carries humid moisture and dissolved salt.',
          'Saltwater acts as an electrolyte that speeds up rust oxidation.',
        ],
        answer: 'High humidity and salty sea air accelerate iron rusting.',
      },
    ],
    keyPoints: [
      'Rusting strictly needs iron + oxygen + water.',
      'Saltwater accelerates corrosion.',
      'Galvanising coats iron with zinc for sacrificial protection.',
      'Paint/oil blocks air and moisture; stainless steel resists internally.',
      'Mercury is a liquid metal; graphite is a conducting non-metal.',
    ],
    topicSummary:
      'Metals conduct electricity, bend without snapping, and strengthen further when blended into alloys. Protecting iron from its twin enemies—oxygen and water—via paint, grease, galvanising, or stainless alloys prevents costly rust damage.',
    practiceQuestions: [
      {question: '1. State the two conditions required for iron to rust.', answer: 'Presence of BOTH oxygen (air) and water (moisture).'},
      {question: '2. What is galvanising?', answer: 'Coating iron or steel with a thin layer of zinc to prevent rusting.'},
      {question: '3. Define ductility.', answer: 'The ability of a metal to be drawn into thin wires without breaking (e.g., copper).'},
      {question: '4. Give two methods to stop rusting on outdoor gates.', answer: 'Painting and greasing/oiling hinges (or galvanising).'},
      {question: '5. Name one metal that is liquid at room temperature.', answer: 'Mercury (Hg).'},
      {question: '6. What is the role of anhydrous CaCl₂ in a dry-air rust experiment?', answer: 'It acts as a drying agent absorbing moisture from the air inside the tube.'},
    ],
  },
  {
    id: 'jss3-basic-science-t3-s3',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'basic-science',
    order: 6,
    title: 'Crude Oil & Fractional Distillation',
    summary:
      'Trace crude oil refining by boiling points, list major fractions (LPG, petrol, kerosene, diesel, bitumen), and weigh economic benefits vs pollution.',
    readMinutes: 10,
    notes: [
      'Crude oil (petroleum) is a complex mixture of hydrocarbons formed from ancient marine organisms.',
      'Fractional distillation separates crude oil into useful fractions based on different boiling points.',
      'Lighter fractions (low boiling point, small molecules) rise to the top of the fractionating tower.',
      'Heavier fractions (high boiling point, large molecules) condense near the bottom (bitumen, fuel oil).',
    ],
    introduction:
      'Raw black crude oil pumped from the Niger Delta cannot be poured straight into a car tank or cooking stove. Inside a towering refinery column, heating separates that thick mixture into crystal-clear petrol, jet kerosene, clean cooking gas (LPG), diesel, lubricants, and road-tarring bitumen.',
    definitions: [
      {term: 'Crude oil (petroleum)', meaning: 'Naturally occurring dark oily mixture of hydrocarbons trapped underground.'},
      {term: 'Fractional distillation', meaning: 'Separating a mixture of miscible liquids with different boiling points by evaporation and condensation.'},
      {term: 'Fraction', meaning: 'A group of hydrocarbons boiling within a narrow temperature range.'},
      {term: 'Petrochemical', meaning: 'Industrial chemical made from crude oil fractions (plastics, detergents, paints, fertilizers).'},
    ],
    formulas: [
      {label: 'Tower gradient rule', expression: 'Top = COOL, Low BP, Small chains  |  Bottom = HOT, High BP, Long chains', notes: 'Smaller molecules ignite easily and flow freely.'},
    ],
    sections: [
      {
        heading: 'Fractions from Top to Bottom of the Tower',
        paragraphs: [
          'Heated crude vapour rises up a tall tower packed with cool trays. Each fraction condenses precisely at the height matching its boiling point.',
        ],
        bullets: [
          'Refinery gas / LPG (top, <40 °C): domestic cooking gas cylinders.',
          'Petrol / Gasoline (40–180 °C): cars, motorcycles, small generators.',
          'Naphtha: raw feedstock for plastics and petrochemical plants.',
          'Kerosene / Aviation fuel (180–250 °C): jet aircraft engines, lamps, stoves.',
          'Diesel (250–350 °C): trucks, buses, heavy generators, ships.',
          'Lubricating oil & paraffin wax: engine oils, grease, candles, vaseline.',
          'Bitumen / Asphalt (bottom, >350 °C): surfacing roads and waterproof roofs.',
        ],
      },
      {
        heading: 'Economic Impact vs Environmental Stewardship',
        paragraphs: [
          'Refining crude oil locally cuts imported fuel costs and creates skilled engineering jobs—yet spills, gas flaring, and illegal bush refineries destroy mangrove wetlands and farm soil.',
        ],
      },
    ],
    typesList: [
      {name: 'Light Fractions', description: 'Low boiling point, colourless, easy to light.', example: 'LPG gas, petrol'},
      {name: 'Medium Fractions', description: 'Moderate thickness and energy density.', example: 'Kerosene, diesel'},
      {name: 'Heavy Residue', description: 'Thick black sticky material at tower base.', example: 'Lubricating oil, bitumen'},
    ],
    characteristics: [
      'Fractional distillation is a PHYSICAL separation—no new element is created.',
      'As molecular size rises: boiling point ↑, viscosity (thickness) ↑, sootiness ↑, flammability ↓.',
      'Major Nigerian refineries sit at Port Harcourt, Warri, Kaduna, and Lekki (Dangote).',
    ],
    advantages: [
      'Supplies dense fuels for global transport and raw materials for plastics/drugs.',
      'Major source of government revenue and export earnings.',
    ],
    disadvantages: [
      'Oil spills poison rivers and devastate fishing livelihoods.',
      'Gas flaring wastes valuable fuel while releasing CO₂ and soot.',
      'Burning fossil fuels accelerates global warming.',
    ],
    table: {
      title: 'Major Crude Oil Fractions in Order',
      headers: ['Fraction', 'Position in Tower', 'Relative BP', 'Primary Use'],
      rows: [
        ['LPG / Refinery gas', 'Very top', 'Lowest', 'Cooking gas'],
        ['Petrol (Gasoline)', 'Upper', 'Low', 'Cars, motorcycles'],
        ['Kerosene', 'Middle', 'Medium', 'Jet fuel, stoves'],
        ['Diesel', 'Lower-middle', 'Medium-high', 'Lorries, generators'],
        ['Lubricating oil', 'Near bottom', 'High', 'Motor oil, grease'],
        ['Bitumen', 'Bottom residue', 'Highest', 'Road tarring, roofing'],
      ],
    },
    diagram: {
      title: 'Crude Oil Fractionating Tower',
      ascii:
        '      [COOL]  ---> LPG Gas (top)\n' +
        '              ---> Petrol\n' +
        '              ---> Kerosene\n' +
        '              ---> Diesel\n' +
        '              ---> Lubricating Oil\n' +
        '   Crude ===> [HOT FURNACE] ---> Bitumen (bottom)',
      description:
        'Hot vapour enters near the base; lighter low-boiling molecules climb highest before condensing into trays while sticky bitumen collects at the hot bottom.',
    },
    workedExamples: [
      {
        problem: 'Why does petrol evaporate much faster and catch fire easier than diesel or bitumen?',
        steps: [
          'Petrol contains shorter hydrocarbon molecules with weaker forces between them.',
          'Therefore petrol has a much lower boiling point and ignites readily.',
        ],
        answer: 'Petrol has smaller molecules, lower boiling point, and higher volatility/flammability.',
      },
      {
        problem: 'Explain why fractional distillation is classified as a physical change.',
        steps: [
          'It separates hydrocarbons already present in crude oil purely by boiling point.',
          'No chemical bonds are broken and no new substance is formed.',
        ],
        answer: 'It separates existing components by boiling point without creating new chemical substances.',
      },
      {
        problem: 'Name two petrochemicals made from crude oil besides transport fuels.',
        steps: [
          'Naphtha and refinery gases feed plastics, detergents, synthetic fibres, and paints.',
        ],
        answer: 'Plastics (polythene/PVC), soapless detergents, nylon, paints, or synthetic rubber.',
      },
    ],
    keyPoints: [
      'Fractional distillation separates crude oil by boiling point.',
      'Order top → bottom: LPG, Petrol, Kerosene, Diesel, Lube oil, Bitumen.',
      'Heavier fractions = higher boiling point & thicker viscosity.',
      'Stop oil spills and gas flaring to protect Niger Delta ecosystems.',
      'Bitumen surfaces roads; kerosene powers jet aircraft.',
    ],
    topicSummary:
      'Crude oil is a vital hydrocarbon mixture separated by fractional distillation into LPG, petrol, kerosene, diesel, lubricating oil, and bitumen according to boiling point—requiring strict pollution control to protect rivers and air.',
    practiceQuestions: [
      {question: '1. On what physical property does fractional distillation depend?', answer: 'Differences in boiling points of the liquid fractions.'},
      {question: '2. Which fraction is collected at the very bottom of the tower?', answer: 'Bitumen (asphalt), used for surfacing roads.'},
      {question: '3. Name the fraction used mainly as jet aircraft fuel.', answer: 'Kerosene (aviation turbine fuel).'},
      {question: '4. Give two environmental hazards linked to crude oil production.', answer: 'Oil spills harming aquatic life/farms, and gas flaring causing air pollution/global warming.'},
      {question: '5. Which fraction burns cleanest and condenses near the top?', answer: 'Refinery gas / LPG.'},
      {question: '6. State two everyday non-fuel products made from petrochemicals.', answer: 'Plastics, detergents, paints, nylon clothes, or cosmetics.'},
    ],
  },
  {
    id: 'jss3-basic-science-t3-s4',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'basic-science',
    order: 7,
    title: 'Sense Organs & Nervous Coordination',
    summary:
      'Review the five sense organs, brain, spinal cord, nerves, and rapid protective reflex actions coordinating human responses.',
    readMinutes: 10,
    notes: [
      'The Central Nervous System (CNS) consists of the brain and spinal cord.',
      'Five sense organs detect stimuli: Eye (sight), Ear (sound/balance), Nose (smell), Tongue (taste), Skin (touch/heat/pain).',
      'Reflex actions are instant, automatic, protective responses bypassing conscious brain thought.',
      'Sensory nerves carry signals IN to CNS; motor nerves carry commands OUT to muscles/glands.',
    ],
    introduction:
      'Touch a hot cooking pot and your hand jerks back BEFORE you even finish feeling the pain! That lightning reflex—guided by nerves, spinal cord, and brain—keeps your body safe while coordinating every breath, thought, step, and memory.',
    definitions: [
      {term: 'Stimulus', meaning: 'Any change in the environment that triggers a sense organ response (light, heat, loud bang).'},
      {term: 'Central Nervous System (CNS)', meaning: 'Brain and spinal cord acting as the body’s command centre.'},
      {term: 'Reflex action', meaning: 'Fast, involuntary, automatic response to a sudden stimulus protecting the body.'},
      {term: 'Neuron (nerve cell)', meaning: 'Specialised cell transmitting electrical impulses rapidly through the body.'},
    ],
    formulas: [
      {label: 'Reflex arc pathway', expression: 'Stimulus → Receptor → Sensory Nerve → Spinal Cord → Motor Nerve → Effector', notes: 'Muscle pulls away immediately!'},
    ],
    sections: [
      {
        heading: 'The Five Sense Organs & Brain Regions',
        paragraphs: [
          'Specialized receptors turn light, sound, chemicals, and heat into electrical signals read by the brain.',
        ],
        bullets: [
          'Eye: retina detects light (rods = dim light, cones = colour); iris controls pupil size.',
          'Ear: cochlea hears sound; semicircular canals maintain balance.',
          'Nose: olfactory cells detect odours. Tongue: taste buds detect sweet, sour, salty, bitter, umami.',
          'Skin: largest organ—detects touch, pressure, pain, cold, and heat.',
          'Brain parts: Cerebrum (thinking, memory, senses), Cerebellum (balance, coordination), Medulla (heartbeat, breathing).',
        ],
      },
      {
        heading: 'Voluntary vs Reflex Actions',
        paragraphs: [
          'Choosing to answer a question or kick a football uses conscious cerebrum decisions (voluntary). Pulling a finger off a pin or blinking when dust approaches fires instantly via the spinal cord (reflex) to prevent injury.',
        ],
      },
    ],
    typesList: [
      {name: 'Sensory Neuron', description: 'Carries message from sense organ to CNS.', example: 'Heat signal from finger to spinal cord'},
      {name: 'Relay Neuron', description: 'Connects sensory to motor inside CNS.', example: 'Decision hop inside spinal cord'},
      {name: 'Motor Neuron', description: 'Carries command from CNS to muscle/gland.', example: 'Tells arm muscle to pull back'},
    ],
    characteristics: [
      'Nerve impulses travel rapidly as tiny electrical signals.',
      'Medulla works automatically even while you sleep (breathing, heartbeat).',
      'Alcohol and drugs dangerously slow nerve reaction times.',
    ],
    advantages: [
      'Reflexes protect vital organs like eyes and skin from burns or cuts instantly.',
    ],
    disadvantages: [
      'Spinal cord injuries interrupt signals and can cause permanent paralysis.',
    ],
    table: {
      title: 'Major Brain Parts and Main Functions',
      headers: ['Brain Part', 'Main Control Role', 'Example Activity'],
      rows: [
        ['Cerebrum', 'Intelligence, memory, speech, voluntary moves', 'Solving maths & reading'],
        ['Cerebellum', 'Balance, posture, smooth coordination', 'Riding a bicycle'],
        ['Medulla oblongata', 'Involuntary life functions', 'Breathing, heartbeat, swallowing'],
      ],
    },
    diagram: {
      title: 'Reflex Arc Pathway',
      ascii:
        '  [Hot Pot] -> [Skin Receptor] -> (Sensory) -> [Spinal Cord]\n' +
        '                                                     |\n' +
        '                     [Hand Pulls Back!] <- (Motor) <-+',
      description:
        'The signal takes a fast shortcut through the spinal cord straight to the arm muscle—saving precious split seconds before the brain even registers pain.',
    },
    workedExamples: [
      {
        problem: 'Explain why blinking when dust flies toward your face is a reflex action.',
        steps: [
          'It happens automatically without conscious planning.',
          'It acts instantly to shield the delicate eye cornea from injury.',
        ],
        answer: 'It is fast, involuntary, and protects the eye from physical harm.',
      },
      {
        problem: 'Which part of the brain is affected if a person staggers and loses balance?',
        steps: [
          'Balance and smooth muscle coordination are controlled by the cerebellum.',
        ],
        answer: 'The cerebellum.',
      },
      {
        problem: 'Contrast sensory and motor nerves in one clear sentence.',
        steps: [
          'Sensory goes IN (sense organ → CNS); motor goes OUT (CNS → effector).',
        ],
        answer: 'Sensory nerves transmit impulses from receptors to the CNS, while motor nerves carry commands from the CNS to muscles or glands.',
      },
    ],
    keyPoints: [
      'CNS = Brain + Spinal cord.',
      'Cerebrum = thinking; Cerebellum = balance; Medulla = breathing/heartbeat.',
      'Reflex arc bypasses conscious brain delay for instant protection.',
      'Skin is the largest human sense organ.',
      'Never abuse drugs/alcohol—they impair brain speed and balance.',
    ],
    topicSummary:
      'The five sense organs gather environmental information while the brain, spinal cord, and nerves coordinate every voluntary thought and split-second protective reflex across the body.',
    practiceQuestions: [
      {question: '1. Name the two organs making up the Central Nervous System (CNS).', answer: 'The brain and the spinal cord.'},
      {question: '2. Which brain region controls breathing and heartbeat?', answer: 'The medulla oblongata.'},
      {question: '3. Name the light-sensitive inner layer at the back of the eye.', answer: 'The retina.'},
      {question: '4. Give two examples of protective reflex actions.', answer: 'Pulling hand off a hot object, blinking at flying dust, or sneezing/coughing.'},
      {question: '5. State the role of a motor neuron.', answer: 'It carries response commands from the CNS to muscles or glands (effectors).'},
      {question: '6. Mention the sense organ responsible for hearing and balance.', answer: 'The ear.'},
    ],
  },
  {
    id: 'jss3-basic-science-t3-s5',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'basic-science',
    order: 8,
    title: 'Skill Acquisition & Eco Entrepreneurship',
    summary:
      'Connect science learning to real Nigerian careers—soap making, solar servicing, recycling businesses, urban farming, and digital skills.',
    readMinutes: 9,
    notes: [
      'Skill acquisition means gaining practical abilities to solve real problems and earn lawful income.',
      'Eco entrepreneurship builds profitable businesses that protect or restore the environment.',
      'Examples: recycled plastic paving bricks, liquid soap/black soap, solar kit repair, organic compost, fish/poultry farming.',
      'Success combines technical skill, honesty, savings, record keeping, and quality control.',
    ],
    introduction:
      'Science is not just about passing BECE—it is a launchpad for creating useful businesses right inside your community. Across Nigeria today, young entrepreneurs turn chemistry into soap brands, physics into rooftop solar installations, and recycling into plastic paving tiles while keeping streets cleaner.',
    definitions: [
      {term: 'Skill acquisition', meaning: 'Training in practical technical, digital, or craft abilities for self-reliance and career readiness.'},
      {term: 'Entrepreneurship', meaning: 'Identifying a community need and organising skills/resources to build a sustainable business.'},
      {term: 'Eco entrepreneurship', meaning: 'Creating profitable enterprises that reduce pollution, save energy, or recycle waste.'},
      {term: 'Self-reliance', meaning: 'Using your own skills and wise planning to support yourself productively.'},
    ],
    formulas: [
      {label: 'Basic profit equation', expression: 'Profit = Total Sales Revenue − Total Costs', notes: 'Always track raw materials, transport, and packaging.'},
    ],
    sections: [
      {
        heading: 'Science-Based Youth Skills in Nigeria',
        paragraphs: [
          'Practical skills pair low startup cost with steady everyday demand.',
        ],
        bullets: [
          'Chemistry skills: liquid dish soap, antiseptic handwash, shea-butter creams, tie-dye fabrics.',
          'Physics & Tech skills: solar lamp/panel servicing, phone/computer repair, coding, basic electronics.',
          'Biology & Agric skills: organic vegetable sacks, snail/catfish/poultry farming, composting.',
          'Eco Recycling skills: turning sorted PET bottles and sachet waste into paving bricks, craft bags, or pellets.',
        ],
      },
      {
        heading: 'Traits of an Honest, Successful Entrepreneur',
        paragraphs: [
          'Talent starts a business, but discipline and trust keep customers coming back.',
        ],
        bullets: [
          'Start small with real demand; keep clean records of money in and out.',
          'Maintain consistent safe quality (e.g., accurate soap/chemical ratios, gloves & goggles).',
          'Reinvest early profit, communicate honestly, and obey safety/NAFDAC rules as you scale.',
        ],
      },
    ],
    typesList: [
      {name: 'Eco Waste-to-Wealth', description: 'Converts plastic/organic trash into value.', example: 'PET-bottle paving tiles, compost manure'},
      {name: 'Clean Energy Trade', description: 'Installs and maintains solar lights/inverters.', example: 'Solar technician'},
      {name: 'Agro & Consumer Chemistry', description: 'Produces everyday food or hygiene supplies.', example: 'Soap making, organic vegetables'},
    ],
    characteristics: [
      'Lowers youth unemployment and drives community resilience.',
      'Solves visible local problems (power outages, gutter plastic, food cost).',
      'Always pairs practical trade with safety and environmental responsibility.',
    ],
    advantages: [
      'Creates independent income, jobs for others, and cleaner neighbourhoods.',
      'Turns classroom science concepts directly into visible life value.',
    ],
    disadvantages: [
      'Poor record keeping, skipping safety gear, or rushing quality can cause losses.',
    ],
    table: {
      title: 'Classroom Science Linked to Eco Business',
      headers: ['Science Topic', 'Practical Skill', 'Community Benefit'],
      rows: [
        ['Saponification', 'Liquid/black soap making', 'Affordable local hygiene'],
        ['Solar PV physics', 'Solar kit installation & repair', 'Quiet fume-free lighting'],
        ['Polymer recycling', 'Plastic waste sorting / bricks', 'Stops gutter flooding'],
        ['Composting/Biology', 'Organic vegetable & manure sales', 'Healthy pesticide-free food'],
      ],
    },
    diagram: {
      title: 'Steps to Launch a Small Eco Skill',
      ascii:
        '  [Spot Local Need] -> [Learn Skill Safely] -> [Test Small Batch]\n' +
        '                                                    |\n' +
        '              [Grow + Protect Environment] <--- [Track Costs & Quality]',
      description:
        'Start small, learn safely from mentors, record every expense accurately, and grow gradually based on happy repeat customers.',
    },
    workedExamples: [
      {
        problem: 'A student spent ₦4,000 on materials making 20 bottles of liquid soap and sold all at ₦350 each. Find total profit.',
        steps: [
          'Total revenue = 20 × ₦350 = ₦7,000.',
          'Profit = ₦7,000 − ₦4,000 = ₦3,000.',
        ],
        answer: '₦3,000 profit.',
      },
      {
        problem: 'Why should young soap makers wear gloves and eye goggles when mixing caustic soda?',
        steps: [
          'Caustic soda (NaOH) is a strong corrosive alkali.',
          'Splashes cause painful skin and eye burns.',
        ],
        answer: 'To prevent severe corrosive burns to skin and eyes.',
      },
      {
        problem: 'Explain how a PET-bottle recycling business helps fight urban flooding.',
        steps: [
          'Paying collectors to gather discarded bottles removes plastic before rain sweeps it into gutters.',
          'Clear drains stop flash floods and give collectors lawful income.',
        ],
        answer: 'Removes gutter-clogging plastics while creating green income.',
      },
    ],
    keyPoints: [
      'Skill acquisition builds self-reliance alongside academic certificates.',
      'Eco entrepreneurship earns income while cleaning and protecting nature.',
      'Profit = Revenue − Costs (keep simple notebooks!).',
      'Always wear proper safety gear with chemicals or tools.',
      'Honesty and reliable quality retain loyal customers.',
    ],
    topicSummary:
      'Linking classroom science to practical skills—such as soap making, solar servicing, organic farming, and plastic recycling—builds youth self-reliance, jobs, and cleaner, greener Nigerian communities.',
    practiceQuestions: [
      {question: '1. Define skill acquisition.', answer: 'Gaining practical abilities and hands-on training to solve problems and become economically self-reliant.'},
      {question: '2. What is eco entrepreneurship?', answer: 'Starting profitable businesses that also protect, clean, or sustain the environment.'},
      {question: '3. Give three science-related skills suitable for youths.', answer: 'Liquid soap making, solar panel repair, plastic recycling, organic farming, or digital/computer servicing.'},
      {question: '4. Find profit if materials cost ₦6,500 and sales bring ₦10,000.', answer: 'Profit = ₦10,000 − ₦6,500 = ₦3,500.'},
      {question: '5. State two personal qualities needed to run a lasting business.', answer: 'Honesty, discipline, neat record keeping, patience, and commitment to safe quality.'},
      {question: '6. State one benefit of waste-to-wealth recycling businesses.', answer: 'They reduce litter/flooding while creating jobs and affordable recycled goods.'},
    ],
  },
  {
    id: 'jss3-basic-science-t3-s6',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'basic-science',
    order: 9,
    title: 'BECE Objective Revision Drills',
    summary:
      'High-speed multiple-choice concept drills across JSS3 Basic Science—heredity, environment, waves, electricity, chemistry, and human systems.',
    readMinutes: 12,
    notes: [
      'Use elimination: cross out two obviously wrong distractors first.',
      'Watch trap words: EXCEPT, NOT, FALSE, LEAST, ALWAYS.',
      'Double-check paired concepts: ozone (CFCs/UV) vs global warming (CO₂/heat), arteries vs veins, metals vs non-metals.',
      'Never leave any objective item blank—answer every question carefully.',
    ],
    introduction:
      'Objective questions reward calm reading, sharp recall, and rapid elimination across the entire JSS3 Basic Science syllabus. Work through these structured drills actively—cover the answers first, test yourself, and note any chapter worth revisiting.',
    definitions: [
      {term: 'Distractor', meaning: 'A plausible-looking wrong option inside a multiple-choice question.'},
      {term: 'Elimination strategy', meaning: 'Systematically ruling out wrong answers to boost accuracy on tricky items.'},
    ],
    formulas: [
      {label: 'Speed drill formulas', expression: 'i=r | d=vt/2 | Cost=kW×h×rate | Profit=Sales−Cost', notes: 'Quick mental math beats guessing.'},
    ],
    sections: [
      {
        heading: 'Ten Rapid-Fire Fact Checks',
        paragraphs: [
          'Verify each high-frequency BECE fact before starting the mock questions below.',
        ],
        bullets: [
          '1. Human chromosome count = 46 (23 pairs); AS × AS = 25% SS risk.',
          '2. Worst water erosion = gully erosion; tree belt = shelterbelt.',
          '3. Ozone layer (O₃) blocks UV; damaged by CFCs (NOT CO₂!).',
          '4. NAFDAC = legal food/drugs quality; NDLEA = illicit drugs.',
          '5. Enugu = coal; Jos = tin/columbite; Itakpe = iron ore; Ewekoro/Obajana = limestone.',
          '6. Plane mirror = virtual, upright, laterally inverted, same size.',
          '7. Sound cannot cross vacuum; cochlea hears, semicircular canals balance.',
          '8. Repulsion is the ONLY sure test of a magnet.',
          '9. Rust needs iron + oxygen + water; galvanising uses zinc.',
          '10. Fractional distillation separates crude oil by boiling point.',
        ],
      },
    ],
    typesList: [
      {name: 'Concept Contrast Items', description: 'Spot differences between paired terms.', example: 'Excretion vs Egestion; Ozone vs Global warming'},
      {name: 'Quick Calculations', description: 'One-step echo, mirror angle, power cost, or genotype ratio.', example: 'N = (360/90) − 1 = 3 images'},
    ],
    characteristics: [
      'Balanced coverage of Biology, Chemistry, Physics, Environment, and Technology.',
      'Designed for fast active-recall sessions under 15 minutes.',
    ],
    advantages: [
      'Highlights weak facts immediately and sharpens exam timing.',
    ],
    disadvantages: [
      'Guessing blindly without reading carefully causes avoidable errors.',
    ],
    table: {
      title: 'Top 6 Paired Terms Frequently Tested Together',
      headers: ['Term A', 'Key Clue', 'Term B', 'Key Clue'],
      rows: [
        ['Ozone depletion', 'CFCs → UV rays', 'Global warming', 'CO₂/CH₄ → trapped heat'],
        ['Excretion', 'Urea / CO₂ (cells)', 'Egestion', 'Undigested faeces'],
        ['NAFDAC', 'Safe food & drugs', 'NDLEA', 'Illegal narcotics'],
        ['Acid', 'pH < 7, blue→red', 'Alkali', 'pH > 7, red→blue'],
        ['Live wire', 'Brown + fuse/switch', 'Earth wire', 'Green/yellow safety'],
        ['Food crop', 'Family meals (yam)', 'Cash crop', 'Export/industry (cocoa)'],
      ],
    },
    diagram: {
      title: 'Smart Objective Question Routine',
      ascii:
        '  [Read stem twice] -> [Spot keywords: NOT/EXCEPT] -> [Cross out 2 wrong] -> [Pick best answer]',
      description:
        'A steady 4-step routine eliminates rush mistakes and rescues extra marks on unfamiliar questions.',
    },
    workedExamples: [
      {
        problem: '[Drill] Which of the following is NOT a greenhouse gas? (A) CO₂ (B) Methane (C) Oxygen (D) Nitrous oxide',
        steps: [
          'Notice the keyword NOT.',
          'CO₂, methane, and nitrous oxide all trap heat; oxygen does not.',
        ],
        answer: '(C) Oxygen.',
      },
      {
        problem: '[Drill] Which fraction of crude oil is used for tarring highways? (A) Petrol (B) Kerosene (C) LPG (D) Bitumen',
        steps: [
          'Bitumen is the thick high-boiling residue at the tower base used on roads.',
        ],
        answer: '(D) Bitumen.',
      },
      {
        problem: '[Drill] Which part of the brain controls posture and balance? (A) Cerebrum (B) Cerebellum (C) Medulla (D) Retina',
        steps: [
          'Cerebrum = thinking; Medulla = breathing; Retina = eye; Cerebellum = balance.',
        ],
        answer: '(B) Cerebellum.',
      },
    ],
    keyPoints: [
      'Watch negative wording (NOT, EXCEPT, INCORRECT).',
      'Always eliminate obviously wrong options first.',
      'Master the 6 paired contrast terms in the table above.',
      'Verify units on one-step calculations.',
      'Finish all questions and review flagged items cleanly.',
    ],
    topicSummary:
      'These objective revision drills sharpen recall, elimination skills, and exam speed across every JSS3 Basic Science unit—spotlighting common traps, Nigerian mineral locations, and key paired concepts.',
    practiceQuestions: [
      {question: '1. [Obj] Which genotype cross has a 25% chance of SS? (A) AA×AA (B) AA×AS (C) AS×AS (D) AA×SS', answer: '(C) AS × AS.'},
      {question: '2. [Obj] Which metal coats iron in galvanising? (A) Copper (B) Zinc (C) Lead (D) Tin', answer: '(B) Zinc.'},
      {question: '3. [Obj] Which ray is blocked by thin paper? (A) Alpha (B) Beta (C) Gamma (D) X-ray', answer: '(A) Alpha.'},
      {question: '4. [Obj] Which inner-ear organ sends hearing impulses? (A) Pinna (B) Eardrum (C) Cochlea (D) Stirrup', answer: '(C) Cochlea.'},
      {question: '5. [Obj] What is the surest test for a magnet? (A) Attraction (B) Weight (C) Repulsion (D) Colour', answer: '(C) Repulsion.'},
      {question: '6. [Obj] Jos (Plateau State) is famous for mining? (A) Coal (B) Tin (C) Crude oil (D) Limestone', answer: '(B) Tin (and columbite).'},
    ],
  },
  {
    id: 'jss3-basic-science-t3-s7',
    classLevel: 'JSS3',
    term: 'Third Term',
    subject: 'basic-science',
    order: 10,
    title: 'BECE Theory & Diagram Revision',
    summary:
      'Master high-scoring written answers, neat labelled scientific diagrams, comparison tables, and structured BECE mock theory practice.',
    readMinutes: 12,
    notes: [
      'Draw scientific diagrams with a sharp pencil, straight ruler lines, NO shading, and neat horizontal labels.',
      'Answer exactly what the command verb asks: Define, State, List, Explain, Compare/Differentiate.',
      'Number your answers clearly matching the question paper (e.g., 2a, 2b).',
      'Always pair matching traits in "differences" questions (side-by-side table works best).',
    ],
    introduction:
      'Even brilliant students lose marks in BECE theory papers from sloppy diagrams, one-word answers where "Explain" was requested, or mismatched points in comparison tables. This final capstone chapter shows you exactly how examiners award full marks on every diagram and essay question.',
    definitions: [
      {term: 'Command verb', meaning: 'Action word telling you how much detail examiners expect (List vs Define vs Explain vs Compare).'},
      {term: 'Labelled diagram', meaning: 'Clear pencil sketch using straight non-crossing guide lines pointing cleanly to named parts.'},
    ],
    formulas: [
      {label: 'Full-mark theory structure', expression: 'Direct Point + Short Reason/Mechanism + Everyday Example', notes: 'Earns maximum marks on Explain questions.'},
    ],
    sections: [
      {
        heading: 'Must-Know BECE Diagrams Checklist',
        paragraphs: [
          'Practise sketching each of these cleanly in under 2 minutes with a sharp pencil.',
        ],
        bullets: [
          '1. Punnett square (AS × AS genotype cross).',
          '2. Ray reflection (normal, i, r) and prism dispersion (ROYGBIV).',
          '3. Simple 3-pin plug (Live/brown/fuse, Neutral/blue, Earth/green-yellow).',
          '4. Bar magnet field lines (N → S) and nail electromagnet.',
          '5. Three-test-tube rusting experiment (air+water, boiled+oil, dry+CaCl₂).',
          '6. Crude oil fractionating tower (LPG → Petrol → Kerosene → Diesel → Bitumen).',
          '7. Reflex arc pathway (receptor → sensory → spinal cord → motor → effector).',
        ],
      },
      {
        heading: 'Command Verb Scoring Guide',
        paragraphs: [
          'Match the depth of your sentence to the verb in the question.',
        ],
        bullets: [
          'List / State / Name: brief accurate points (no long story needed).',
          'Define: exact textbook sentence naming the core feature.',
          'Explain / Describe: state the fact AND tell how/why it happens.',
          'Differentiate / Compare: use a neat 2-column table contrasting matching features.',
        ],
      },
    ],
    typesList: [
      {name: 'Diagram Rules', description: 'Pencil only, large size, ruled horizontal pointer lines, title underneath.', example: 'Fig 1: Simple 3-Pin Plug Wiring'},
      {name: 'Explanation Rules', description: 'Cause → Process → Result.', example: 'Why plastics cause urban flooding'},
    ],
    characteristics: [
      'Clean presentation makes marking effortless and earns every deserved credit.',
      'Avoid vague phrases like "it helps things" — name exact substances, organs, or forces.',
      'Leave one blank line between sub-questions (a), (b), (c).',
    ],
    advantages: [
      'Secures strong credit and distinction scores even on challenging theory sections.',
    ],
    disadvantages: [
      'Rushing messy pen sketches costs easy diagram marks immediately.',
    ],
    table: {
      title: 'Diagram Quality Checklist Before Handing In',
      headers: ['Check', 'Standard Required'],
      rows: [
        ['Tool used', 'Sharp HB pencil (never biro ink for drawings)'],
        ['Label lines', 'Straight with ruler, touching exact part, never crossing'],
        ['Arrowheads', 'Included on ray paths, magnetic fields, and reflex arcs'],
        ['Title', 'Short clear underlined caption beneath diagram'],
      ],
    },
    diagram: {
      title: 'Five-Part Model Theory Answer Template',
      ascii:
        '  [1. Title/Sub-number] -> [2. Clear Definition/Rule] -> [3. Numbered Points]\n' +
        '                                                              |\n' +
        '               [5. Check Units/Spelling] <--- [4. Neat Labelled Diagram]',
      description:
        'Structuring written answers neatly helps examiners spot every correct keyword rapidly for full marks.',
    },
    workedExamples: [
      {
        problem: 'Model Theory Q1: State the two conditions for rusting and describe one experiment proving them.',
        steps: [
          'Conditions: BOTH oxygen (air) and water (moisture).',
          'Setup 3 tubes: A (iron nail + tap water + air), B (boiled water + oil layer), C (dry air + CaCl₂ drying agent).',
          'Result after days: ONLY nail A rusts; B and C remain shiny, proving both are required.',
        ],
        answer: 'Both oxygen and water are needed; 3-tube control experiment confirms only Tube A (both present) rusts.',
      },
      {
        problem: 'Model Theory Q2: Differentiate between Ozone Depletion and Global Warming (2 matching points).',
        steps: [
          'Gas: CFCs cause ozone depletion | CO₂/CH₄ cause global warming.',
          'Effect: Excess UV causes skin cancer/cataracts | Trapped heat causes rising seas/floods/heatwaves.',
        ],
        answer: 'Ozone depletion: CFCs thin O₃ letting in UV. Global warming: CO₂/CH₄ trap outgoing heat raising Earth’s temperature.',
      },
      {
        problem: 'Model Theory Q3: Draw/outline the reflex arc pathway when touching a hot iron.',
        steps: [
          'Stimulus (heat) → Skin pain receptor → Sensory neuron → Spinal cord (relay neuron) → Motor neuron → Arm muscle contracts (hand pulls away).',
        ],
        answer: 'Heat → Receptor → Sensory → Spinal cord → Motor → Effector muscle contracts.',
      },
    ],
    keyPoints: [
      'Always use a sharp pencil and ruler for diagrams.',
      'Include arrows on light rays, magnetic fields, and reflex paths.',
      'Put differences in matched two-column tables.',
      'Explain = What + How/Why.',
      'Review every sub-question so none is accidentally skipped.',
    ],
    topicSummary:
      'Mastering command verbs, clean pencil diagrams, matched comparison tables, and structured explanations turns solid JSS3 Basic Science knowledge into top BECE theory distinction marks.',
    practiceQuestions: [
      {question: '1. [Theory] Name three diseases whose spread increases after urban flooding.', answer: 'Cholera, typhoid, dysentery, and malaria.'},
      {question: '2. [Theory] State the colours and roles of the three wires in a 3-pin plug.', answer: 'Live (brown: supplies voltage via fuse), Neutral (blue: return path), Earth (green/yellow: grounds metal casing safely).'},
      {question: '3. [Theory] List the first four fractions obtained from the top of a crude-oil tower.', answer: 'Refinery gas (LPG), petrol (gasoline), naphtha/kerosene, and diesel.'},
      {question: '4. [Theory] Differentiate between voluntary and reflex actions with one example each.', answer: 'Voluntary: conscious brain decision (writing/kicking a ball). Reflex: instant involuntary spinal-cord response (blinking or pulling off hot pot).'},
      {question: '5. [Theory] Give two reasons bush burning hurts farming soil.', answer: 'It destroys organic humus and kills beneficial earthworms and nitrogen-fixing microbes, leaving soil prone to erosion.'},
      {question: '6. [Theory] State two golden rules for drawing neat BECE science diagrams.', answer: 'Draw large with a sharp pencil (no shading), and use straight ruler-drawn non-crossing label lines with a clear title.'},
    ],
  },
];
