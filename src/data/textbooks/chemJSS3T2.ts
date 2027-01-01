import type {LessonTopic} from '../../types';

export const CHEM_JSS3_T2_TOPICS: LessonTopic[] = [
  {
    id: 'jss3-chemistry-t2-s1',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 1,
    title: 'Electrolysis Basics',
    summary:
      'Understand how direct electric current decomposes molten or aqueous electrolytes into elements at the anode and cathode.',
    readMinutes: 11,
    notes: [
      'Electrolysis uses direct current (DC) to cause chemical decomposition of an electrolyte.',
      'Cations (positive ions) migrate to the negative cathode and gain electrons (reduction).',
      'Anions (negative ions) migrate to the positive anode and lose electrons (oxidation).',
      'Electrolytes conduct electricity because of free mobile ions, not free electrons.',
    ],
    introduction:
      'Many useful substances in modern industry—such as pure copper for electric cables in Nigerian homes, chlorine for municipal water treatment, and aluminium for roofing sheets—are obtained by electrolysis. Unlike a wire that conducts electricity by moving electrons, an electrolyte conducts electricity because its ions are free to move when molten or dissolved in water.',
    definitions: [
      {term: 'Electrolysis', meaning: 'The chemical decomposition of an ionic compound (molten or aqueous) by passing direct electric current through it.'},
      {term: 'Electrolyte', meaning: 'A liquid or solution containing mobile ions that conducts electricity and undergoes decomposition.'},
      {term: 'Anode', meaning: 'The positive electrode connected to the positive terminal of the battery where oxidation (electron loss) occurs.'},
      {term: 'Cathode', meaning: 'The negative electrode connected to the negative terminal of the battery where reduction (electron gain) occurs.'},
      {term: 'Non-electrolyte', meaning: 'A covalent liquid or solution such as pure water, kerosene, or sugar solution that lacks free ions and cannot conduct.'},
    ],
    formulas: [
      {label: 'Cathode half-equation (Copper plating)', expression: 'Cu²⁺(aq) + 2e⁻ → Cu(s)', notes: 'Reddish-brown copper metal deposits on the cathode.'},
      {label: 'Anode half-equation (Inert electrode in NaCl)', expression: '2Cl⁻(aq) → Cl₂(g) + 2e⁻', notes: 'Greenish-yellow chlorine gas is evolved at the anode.'},
      {label: 'Quantity of electricity', expression: 'Q = I × t', notes: 'Q in coulombs (C), I in amperes (A), t in seconds (s).'},
    ],
    sections: [
      {
        heading: 'How Ions Move in an Electrolytic Cell',
        paragraphs: [
          'When a DC power source is switched on, the battery pushes electrons onto the cathode, making it negatively charged, and pulls electrons from the anode, making it positively charged.',
          'Oppositely charged ions are immediately attracted: positively charged cations travel to the cathode to gain electrons, while negatively charged anions travel to the anode to lose electrons. Use the memory aid OIL RIG (Oxidation Is Loss, Reduction Is Gain of electrons) and CRAO (Cathode Reduction, Anode Oxidation).',
        ],
        bullets: [
          'Solid sodium chloride does not conduct because its ions are fixed in a rigid lattice.',
          'Molten NaCl conducts electricity and produces sodium metal at the cathode and chlorine gas at the anode.',
          'Electroplating uses electrolysis to coat iron or steel objects with a thin protective layer of copper, silver, or chromium.',
        ],
      },
      {
        heading: 'Selective Discharge in Aqueous Solutions',
        paragraphs: [
          'In aqueous solutions, water itself provides H⁺ and OH⁻ ions alongside the ions of the dissolved salt. Only one type of cation is discharged at the cathode and one type of anion at the anode, depending mainly on the position of the ion in the electrochemical series and its concentration.',
        ],
        bullets: [
          'At the cathode, less reactive metal ions (like Cu²⁺ or Ag⁺) are discharged more easily than H⁺; reactive metal ions (like Na⁺, K⁺) stay in solution while H₂ gas forms.',
          'At the anode, OH⁻ is usually discharged to form oxygen gas (4OH⁻ → 2H₂O + O₂ + 4e⁻), except when halide ions (Cl⁻, Br⁻, I⁻) are concentrated.',
        ],
      },
    ],
    typesList: [
      {name: 'Strong Electrolyte', description: 'Ionises completely in water and conducts electricity brightly.', example: 'Dilute H₂SO₄, NaOH, NaCl solution'},
      {name: 'Weak Electrolyte', description: 'Ionises only partially in water, giving a dim bulb glow.', example: 'Ethanoic acid (vinegar), aqueous ammonia'},
      {name: 'Non-electrolyte', description: 'Contains molecules only and does not conduct electricity.', example: 'Distilled water, ethanol, sugar solution, paraffin'},
    ],
    characteristics: [
      'Requires a direct current (DC) power supply so electrodes keep fixed polarity.',
      'Chemical change always accompanies electrical conduction.',
      'Inert electrodes like graphite or platinum do not take part in the reaction.',
      'Active electrodes like copper anode can dissolve to replenish ions during electroplating.',
    ],
    advantages: [
      'Extracts highly reactive metals such as aluminium, sodium, and magnesium.',
      'Purifies impure blister copper to 99.9% purity for electrical wiring.',
      'Prevents rusting and improves appearance through electroplating.',
      'Produces industrial chemicals like chlorine, hydrogen, and caustic soda (NaOH).',
    ],
    disadvantages: [
      'Consumes large amounts of electrical energy, making production costly.',
      'Can release toxic or corrosive gases such as chlorine if poorly ventilated.',
      'Requires regular replacement of consumable electrodes in certain cells.',
    ],
    table: {
      title: 'Electrolysis of Common Electrolytes (Inert Graphite Electrodes)',
      headers: ['Electrolyte', 'Cathode Product', 'Anode Product', 'What Remains in Solution'],
      rows: [
        ['Molten PbBr₂', 'Lead metal (Pb)', 'Bromine vapour (Br₂)', 'Nothing (all decomposed)'],
        ['Acidified water (H₂O/H₂SO₄)', 'Hydrogen gas (2 vols)', 'Oxygen gas (1 vol)', 'More concentrated H₂SO₄'],
        ['Dilute NaCl(aq)', 'Hydrogen gas (H₂)', 'Oxygen gas (O₂)', 'More concentrated NaCl'],
        ['Concentrated NaCl(aq) (brine)', 'Hydrogen gas (H₂)', 'Chlorine gas (Cl₂)', 'Sodium hydroxide (NaOH)'],
        ['CuSO₄(aq) with graphite', 'Copper metal (Cu)', 'Oxygen gas (O₂)', 'Sulphuric acid (H₂SO₄)'],
      ],
    },
    diagram: {
      title: 'Simple Electrolytic Cell',
      ascii:
        '       [ +  DC Battery  - ]\n' +
        '         |              |\n' +
        '     (+) |              | (-)\n' +
        '      [Anode]       [Cathode]\n' +
        '       ^ |            | v\n' +
        '    Cl⁻| |            | |Cu²⁺\n' +
        '   +------------------------+\n' +
        '   |   Aqueous Electrolyte  |\n' +
        '   +------------------------+',
      description:
        'Direct current drives negative anions (Cl⁻) to the positive anode where electrons leave the cell, and positive cations (Cu²⁺) to the negative cathode where electrons enter the electrolyte.',
    },
    workedExamples: [
      {
        problem: 'Calculate the quantity of electricity passed when a current of 2.5 A flows through an electrolytic cell for 4 minutes.',
        steps: [
          'Convert time to seconds: t = 4 × 60 = 240 s.',
          'Recall Q = I × t.',
          'Substitute values: Q = 2.5 A × 240 s = 600 C.',
        ],
        answer: '600 coulombs (C).',
      },
      {
        problem: 'During electrolysis of acidified water, 20 cm³ of hydrogen gas is collected at the cathode. What volume of oxygen gas collects at the anode?',
        steps: [
          'Water decomposes according to 2H₂O(l) → 2H₂(g) + O₂(g).',
          'Volume ratio H₂ : O₂ = 2 : 1.',
          'Volume of O₂ = 20 cm³ ÷ 2 = 10 cm³.',
        ],
        answer: '10 cm³ of oxygen gas.',
      },
      {
        problem: 'Explain why solid lead(II) bromide fails to conduct electricity until it is heated strongly.',
        steps: [
          'In the solid state, Pb²⁺ and Br⁻ ions are locked in fixed crystal positions.',
          'Heating melts the solid, overcoming electrostatic forces between ions.',
          'Free-moving Pb²⁺ and Br⁻ ions can now migrate to the electrodes and carry charge.',
        ],
        answer: 'Ions are immovable in the solid lattice but become mobile when molten.',
      },
    ],
    keyPoints: [
      'Electrolytes conduct via mobile ions; metals conduct via delocalised electrons.',
      'Oxidation occurs at the anode; reduction occurs at the cathode.',
      'Electrolysis of acidified water yields twice as much hydrogen as oxygen by volume.',
      'Concentration can reverse the preferred discharge of halide ions over OH⁻.',
      'Q = I × t connects current, time, and electric charge.',
    ],
    topicSummary:
      'Electrolysis uses DC electricity to decompose molten or aqueous ionic compounds. Cations gain electrons at the cathode (reduction), anions lose electrons at the anode (oxidation), and industrial uses include metal extraction, copper refining, and electroplating.',
    practiceQuestions: [
      {question: '1. Define an electrolyte and give two examples.', answer: 'An electrolyte is a molten or aqueous ionic compound that contains free ions and conducts electricity while decomposing. Examples: aqueous sodium chloride and dilute sulphuric acid.'},
      {question: '2. Why does sugar solution not conduct electricity?', answer: 'Sugar is a covalent molecule that dissolves in water without breaking into ions, so there are no mobile charged particles to carry current.'},
      {question: '3. Which gas is produced at the cathode during electrolysis of dilute NaCl solution?', answer: 'Hydrogen gas (H₂), because H⁺ ions are discharged in preference to Na⁺ ions.'},
      {question: '4. Find the charge passed by a 0.5 A current flowing for 10 minutes.', answer: 't = 10 × 60 = 600 s. Q = I × t = 0.5 × 600 = 300 C.'},
      {question: '5. To electroplate an iron spoon with silver, which electrode should the spoon be?', answer: 'The cathode (negative electrode), so silver ions (Ag⁺) are attracted to the spoon and reduced to solid silver coating.'},
      {question: '6. State one difference between conduction in copper wire and conduction in copper(II) sulphate solution.', answer: 'Copper wire conducts by flow of free electrons without chemical change; CuSO₄ solution conducts by migration of Cu²⁺ and SO₄²⁻ ions and undergoes chemical decomposition.'},
    ],
  },
  {
    id: 'jss3-chemistry-t2-s2',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 2,
    title: 'Rates of Reaction & Catalysts',
    summary:
      'Explore how fast chemical reactions happen, collision theory, factors changing reaction speed, and how catalysts work.',
    readMinutes: 10,
    notes: [
      'Rate of reaction measures how quickly reactants are used up or products are formed per unit time.',
      'For a reaction to occur, particles must collide with sufficient energy (activation energy).',
      'Increasing temperature, concentration, surface area, or adding a catalyst speeds up a reaction.',
      'A catalyst changes reaction rate without being chemically consumed at the end.',
    ],
    introduction:
      'Some chemical reactions happen in a flash, like lighting cooking gas in a kitchen stove. Others take months or years, like an iron gate rusting during Nigeria’s rainy season. Understanding reaction rate helps chemists speed up industrial production of cement and fertilizers while slowing down food spoilage and corrosion.',
    definitions: [
      {term: 'Rate of reaction', meaning: 'The change in amount (mass, volume, or concentration) of a reactant or product per unit time.'},
      {term: 'Activation energy (Ea)', meaning: 'The minimum energy colliding reactant particles must possess to react.'},
      {term: 'Catalyst', meaning: 'A substance that alters the rate of a chemical reaction without itself undergoing permanent chemical change.'},
      {term: 'Effective collision', meaning: 'A collision between reactant particles with enough energy and proper orientation to form products.'},
    ],
    formulas: [
      {label: 'Average rate (mass lost)', expression: 'Rate = Δmass / Δtime', notes: 'Commonly measured in g/s or g/min.'},
      {label: 'Average rate (gas formed)', expression: 'Rate = Δvolume / Δtime', notes: 'Commonly measured in cm³/s or cm³/min.'},
      {label: 'Inverse time estimate', expression: 'Rate ∝ 1 / t', notes: 'Shorter time for a fixed reaction means faster rate.'},
    ],
    sections: [
      {
        heading: 'Collision Theory Explained',
        paragraphs: [
          'Chemical reactions occur only when reactant particles physically collide. However, most collisions merely bounce off without reacting because the particles lack sufficient kinetic energy.',
          'Any factor that increases the frequency of collisions or the fraction of particles with energy equal to or greater than the activation energy increases the rate of reaction.',
        ],
        bullets: [
          'Surface area: Ground marble chips (CaCO₃ powder) react much faster with HCl than large lumps because more surface particles are exposed.',
          'Concentration: More acid particles in the same volume mean more frequent collisions per second.',
          'Temperature: Heating makes particles move faster AND gives them more energy to surpass activation energy.',
          'Pressure (gases only): Compressing gas molecules forces them closer together, increasing collision frequency.',
        ],
      },
      {
        heading: 'Role of Catalysts and Biological Enzymes',
        paragraphs: [
          'A positive catalyst speeds up a reaction by providing an alternative pathway with a lower activation energy. At the end of the reaction, the catalyst can be recovered unchanged in mass and chemical composition.',
          'In living things, protein catalysts called enzymes speed up digestion, respiration, and fermentation (for example, zymase in yeast converts palm wine sugar into ethanol).',
        ],
        bullets: [
          'MnO₂ catalyses the rapid decomposition of hydrogen peroxide (H₂O₂) into water and oxygen.',
          'Iron (Fe) catalyses the Haber process for making ammonia.',
          'Vanadium(V) oxide (V₂O₅) catalyses the Contact process for sulphuric acid.',
        ],
      },
    ],
    typesList: [
      {name: 'Fast Reaction', description: 'Completes within fractions of a second to minutes.', example: 'Neutralisation of acid and alkali; fireworks combustion'},
      {name: 'Moderate Reaction', description: 'Progresses noticeably over minutes to hours.', example: 'Magnesium ribbon reacting with dilute acid'},
      {name: 'Slow Reaction', description: 'Takes days, months, or years to complete.', example: 'Rusting of iron nails; fermentation of fruit juice'},
    ],
    characteristics: [
      'Rate is steepest at the start when reactant concentration is highest.',
      'Rate gradually slows as reactants are consumed and eventually hits zero when limiting reactant finishes.',
      'Total volume of gas produced depends on the amount of limiting reactant, NOT on a catalyst.',
      'Exothermic reactions feel warm; endothermic reactions absorb heat from surroundings.',
    ],
    advantages: [
      'Catalysts lower energy bills in chemical factories by allowing reactions at lower temperatures.',
      'Refrigeration slows food spoilage by lowering temperature and enzyme activity.',
      'Grinding limestone speeds up kiln reactions in cement factories.',
    ],
    disadvantages: [
      'Excessively fast reactions (like coal dust or gas leaks) can cause explosions.',
      'Unwanted catalysts or humidity accelerate metal corrosion and food rancidity.',
      'Industrial catalysts can be poisoned by impurities like sulphur compounds.',
    ],
    table: {
      title: 'Factors Affecting Rate of Reaction',
      headers: ['Factor Increased', 'Effect on Collisions', 'Effect on Rate', 'Everyday Example'],
      rows: [
        ['Temperature', 'Faster motion & higher energy', 'Increases sharply', 'Food cooks faster in boiling water'],
        ['Concentration', 'More particles per unit volume', 'Increases', 'Concentrated acid fizzes faster with Zn'],
        ['Surface area (smaller pieces)', 'More exposed reactant particles', 'Increases', 'Crushed sugar dissolves faster than cubes'],
        ['Catalyst added', 'Lower activation energy path', 'Increases', 'MnO₂ speeds up H₂O₂ breakdown'],
        ['Gas pressure', 'Gas molecules packed closer', 'Increases', 'Ammonia synthesis uses high pressure'],
      ],
    },
    diagram: {
      title: 'Gas Volume vs Time Curve',
      ascii:
        ' Volume |\n' +
        ' of gas |        /------------------  (curve flattens: reaction complete)\n' +
        '  (cm³) |      /   ← catalyst / warm / powdered (steeper)\n' +
        '        |    /   . . . . . . . . . .  (same final volume!)\n' +
        '        |  /  .\n' +
        '        |/._________________________ Time (s)',
      description:
        'A steeper initial slope shows a faster reaction rate. Using a catalyst, smaller lumps, or warmer temperature reaches the same final volume sooner without creating extra product.',
    },
    workedExamples: [
      {
        problem: 'In an experiment, calcium carbonate produces 48 cm³ of CO₂ in 12 seconds. Calculate the average rate of reaction.',
        steps: [
          'Recall Rate = volume of gas ÷ time.',
          'Substitute: Rate = 48 cm³ ÷ 12 s.',
          'Divide: Rate = 4.0 cm³/s.',
        ],
        answer: '4.0 cm³/s.',
      },
      {
        problem: 'A flask containing marble chips and dilute HCl loses 3.6 g in 3 minutes. Find the average rate in g/min and g/s.',
        steps: [
          'In g/min: 3.6 g ÷ 3 min = 1.2 g/min.',
          'Convert time to seconds: 3 × 60 = 180 s.',
          'In g/s: 3.6 g ÷ 180 s = 0.02 g/s.',
        ],
        answer: '1.2 g/min (or 0.02 g/s).',
      },
      {
        problem: 'Explain why adding MnO₂ to H₂O₂ increases the speed of oxygen evolution but does not increase total oxygen volume.',
        steps: [
          'MnO₂ acts as a catalyst, lowering activation energy so H₂O₂ molecules decompose faster.',
          'MnO₂ is not a reactant and does not supply extra oxygen atoms.',
          'Total oxygen depends solely on the starting quantity of H₂O₂.',
        ],
        answer: 'Catalyst lowers activation energy to speed up reaction without adding more reactant.',
      },
    ],
    keyPoints: [
      'Higher temperature boosts both collision frequency and collision energy.',
      'Smaller solid pieces have greater total surface area and react faster.',
      'Reactions stop when the limiting reactant is completely used up.',
      'Catalysts lower activation energy and remain chemically unchanged afterwards.',
      'Refrigeration slows microbial and enzyme-driven decay.',
    ],
    topicSummary:
      'Reaction rate measures how quickly reactants turn into products. According to collision theory, raising temperature, concentration, surface area, or gas pressure—or adding a catalyst to lower activation energy—speeds up chemical change without altering the final yield.',
    practiceQuestions: [
      {question: '1. Define activation energy.', answer: 'Activation energy is the minimum energy that colliding reactant particles must have for a chemical reaction to occur.'},
      {question: '2. Why does powdered chalk react faster with acid than a solid lump of chalk?', answer: 'Powdering increases the exposed surface area, allowing more acid particles to collide with chalk particles every second.'},
      {question: '3. Give the rate if 60 cm³ of hydrogen is collected in 15 seconds.', answer: 'Rate = 60 cm³ ÷ 15 s = 4 cm³/s.'},
      {question: '4. Name the catalyst used in the decomposition of hydrogen peroxide.', answer: 'Manganese(IV) oxide (MnO₂).'},
      {question: '5. State two properties of a catalyst.', answer: 'It alters the rate of a reaction without being chemically changed at the end, and it lowers the activation energy pathway (usually needed in small quantities).'},
      {question: '6. How does keeping cooked stew in a fridge delay spoilage?', answer: 'Lowering the temperature slows down bacterial enzyme reactions and reduces effective collisions, so food decomposes much more slowly.'},
    ],
  },
  {
    id: 'jss3-chemistry-t2-s3',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 3,
    title: 'Carbon, Coal, Coke & Allotropes',
    summary:
      'Examine the crystalline and amorphous allotropes of carbon, destructive distillation of coal, and everyday uses of coke and charcoal.',
    readMinutes: 11,
    notes: [
      'Allotropy is the existence of an element in two or more physical forms in the same state.',
      'Diamond and graphite are crystalline allotropes of carbon with contrasting properties.',
      'Coal, coke, charcoal, soot (lampblack), and carbon black are amorphous forms of carbon.',
      'Destructive distillation of coal yields coal gas, coal tar, ammoniacal liquor, and solid coke.',
    ],
    introduction:
      'Carbon is the backbone of all living things and one of the most versatile elements in chemistry. In Enugu, Nigeria has historic coal deposits that fuelled early railways and power stations. Depending on how carbon atoms bond together, the very same element can become the hardest natural jewel (diamond) or soft pencil lead (graphite).',
    definitions: [
      {term: 'Allotropy', meaning: 'The ability of an element to exist in two or more different structural forms in the same physical state.'},
      {term: 'Crystalline allotrope', meaning: 'A form with a definite, regular repeating geometric arrangement of atoms (e.g., diamond, graphite).'},
      {term: 'Amorphous carbon', meaning: 'Non-crystalline, powdery carbon forms lacking a regular long-range structure (e.g., charcoal, soot, coke).'},
      {term: 'Destructive distillation', meaning: 'Heating a solid strongly in the absence of air to break it down into useful volatile and solid products.'},
    ],
    formulas: [
      {label: 'Complete combustion of carbon', expression: 'C(s) + O₂(g) → CO₂(g)', notes: 'Occurs in excess air; releases heat.'},
      {label: 'Incomplete combustion', expression: '2C(s) + O₂(g) → 2CO(g)', notes: 'Occurs in limited air; forms poisonous CO.'},
      {label: 'Iron oxide reduction by coke', expression: '2Fe₂O₃ + 3C → 4Fe + 3CO₂', notes: 'Coke acts as a reducing agent in metallurgy.'},
    ],
    sections: [
      {
        heading: 'Diamond vs Graphite Structure',
        paragraphs: [
          'In diamond, every carbon atom forms four strong covalent bonds with four neighbouring carbon atoms in a rigid 3D tetrahedral network. Because there are no free electrons, diamond is the hardest natural substance and cannot conduct electricity.',
          'In graphite, each carbon atom bonds covalently to three others in flat hexagonal layers. Weak forces hold the layers together so they slide smoothly, making graphite soft and slippery. Each carbon atom keeps one free delocalised electron, allowing graphite to conduct electricity well.',
        ],
        bullets: [
          'Diamond uses: jewellery, glass cutters, oil-well drilling bits.',
          'Graphite uses: pencil leads, dry lubricants, electrodes in dry cells and electrolysis.',
        ],
      },
      {
        heading: 'Coal, Coke and Charcoal',
        paragraphs: [
          'Coal formed over millions of years from buried ancient swamp vegetation under heat and pressure (peat → lignite → bituminous coal → anthracite). Heating coal without air (destructive distillation) prevents it from burning and splits it into four industrial fractions: coal gas (fuel), coal tar (road surfacing, dyes, drugs), ammoniacal liquor (fertilizers), and coke (smokeless fuel and reducing agent).',
        ],
        bullets: [
          'Wood charcoal is porous and absorbs bad odours and coloured impurities (activated charcoal in water filters).',
          'Animal charcoal decolourises raw sugar syrup during refining.',
          'Soot (lampblack) is used to make printer’s ink, shoe polish, and rubber tyres.',
        ],
      },
    ],
    typesList: [
      {name: 'Diamond', description: 'Hard, transparent, tetrahedral crystalline allotrope; electrical insulator.', example: 'Cutting tools and rings'},
      {name: 'Graphite', description: 'Soft, grey-black, layered hexagonal crystalline allotrope; conductor.', example: 'Battery rods and pencils'},
      {name: 'Coke', description: 'Hard, porous grey solid left after destructive distillation of coal.', example: 'Blast furnace extraction of iron'},
      {name: 'Wood Charcoal', description: 'Lightweight black solid made by heating wood in limited air.', example: 'Domestic fuel and gas masks'},
    ],
    characteristics: [
      'Carbon forms four covalent bonds (tetravalent) and chains readily (catenation).',
      'All carbon allotropes burn in excess oxygen to form the same gas: carbon(IV) oxide (CO₂).',
      'Coke and charcoal are strong reducing agents at high temperature.',
      'Amorphous carbon absorbs gases and dyes due to huge internal surface area.',
    ],
    advantages: [
      'Diamond enables precision cutting of hard stone, glass, and drill rock.',
      'Graphite is inert and conductive, ideal for electrolytic anodes.',
      'Coke burns cleanly with less smoke than raw coal and extracts iron efficiently.',
      'Activated charcoal purifies drinking water and removes poison in hospitals.',
    ],
    disadvantages: [
      'Burning raw coal releases SO₂, soot, and greenhouse CO₂.',
      'Mining coal causes land degradation and respiratory health hazards.',
      'Incomplete charcoal burning indoors produces lethal carbon monoxide (CO).',
    ],
    table: {
      title: 'Comparison of Diamond and Graphite',
      headers: ['Property', 'Diamond', 'Graphite'],
      rows: [
        ['Appearance', 'Colourless, sparkling crystal', 'Dark grey-black, opaque, shiny'],
        ['Hardness', 'Hardest natural substance', 'Very soft, marks paper'],
        ['Bonding / Layers', '4 bonds per C, 3D tetrahedral', '3 bonds per C, flat hexagonal layers'],
        ['Electrical conduction', 'Insulator (no free electrons)', 'Good conductor (delocalised electrons)'],
        ['Density', 'High (3.5 g/cm³)', 'Lower (2.25 g/cm³)'],
        ['Main uses', 'Drills, cutters, jewellery', 'Electrodes, pencils, dry lubricant'],
      ],
    },
    diagram: {
      title: 'Destructive Distillation of Coal',
      ascii:
        ' [Heat coal without air]\n' +
        '          |\n' +
        '          +--> Solid residue: COKE (fuel, reducing agent)\n' +
        '          |\n' +
        '          +--> Volatile products --> [Coal Tar] (roads, dyes)\n' +
        '                               --> [Ammoniacal Liquor] (fertilizers)\n' +
        '                               --> [Coal Gas] (fuel: H₂, CH₄, CO)',
      description:
        'Heating coal strongly in a sealed vessel without air separates volatile gases and liquids from pure carbon-rich coke instead of turning it to ash.',
    },
    workedExamples: [
      {
        problem: 'Give the chemical proof showing that diamond and graphite are both pure forms of carbon.',
        steps: [
          'Burn equal masses (say 1 g) of pure diamond and pure graphite separately in excess oxygen.',
          'Both burn completely leaving no ash residue.',
          'Both produce the exact same mass (3.67 g) of carbon(IV) oxide (CO₂), which turns lime water milky.',
        ],
        answer: 'Complete combustion of equal masses yields identical masses of CO₂ and no residue.',
      },
      {
        problem: 'Why does graphite conduct electricity whereas diamond does not?',
        steps: [
          'Carbon has 4 valence electrons.',
          'In diamond all 4 electrons are locked in covalent bonds with 4 neighbours.',
          'In graphite only 3 electrons bond per atom; the 4th electron moves freely between layers to carry charge.',
        ],
        answer: 'Graphite has delocalised mobile electrons; diamond has none.',
      },
      {
        problem: 'Why must coal NOT be heated in open air during destructive distillation?',
        steps: [
          'In open air, oxygen reacts vigorously with hot coal.',
          'It would simply burn away into CO₂ and ash instead of decomposing.',
          'Excluding air yields useful coke, coal tar, ammoniacal liquor, and coal gas.',
        ],
        answer: 'Open air causes combustion rather than thermal decomposition into useful fractions.',
      },
    ],
    keyPoints: [
      'Diamond and graphite differ in bonding arrangement, not in element identity.',
      'Graphite conducts electricity because of one free electron per carbon atom.',
      'Coke is the major solid residue of destructive distillation of coal.',
      'Activated charcoal traps odour molecules and water impurities.',
      'Never burn charcoal in closed rooms due to CO poisoning risk.',
    ],
    topicSummary:
      'Carbon displays allotropy, appearing as hard insulating diamond, soft conducting graphite, and amorphous forms like coal, coke, charcoal, and soot. Destructive distillation converts coal into coke, coal tar, ammoniacal liquor, and coal gas for industrial use.',
    practiceQuestions: [
      {question: '1. Define allotropy.', answer: 'Allotropy is the existence of an element in two or more different structural forms in the same physical state.'},
      {question: '2. Why is graphite used as a dry lubricant in heavy machines?', answer: 'Its flat hexagonal carbon layers are held by weak forces, allowing the layers to slide easily over one another.'},
      {question: '3. List the four main products of destructive distillation of coal.', answer: 'Coke, coal tar, ammoniacal liquor, and coal gas.'},
      {question: '4. Give two uses of wood charcoal.', answer: 'As a domestic cooking fuel and (as activated charcoal) for purifying water and absorbing bad smells in filters.'},
      {question: '5. Name the product formed when carbon burns in limited oxygen.', answer: 'Carbon(II) oxide (carbon monoxide, CO).'},
      {question: '6. State one use of diamond that depends on its extreme hardness.', answer: 'Making glass cutters and rock-drilling tips for mining and oil exploration.'},
    ],
  },
  {
    id: 'jss3-chemistry-t2-s4',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 4,
    title: 'Oxides of Carbon & Carbonates',
    summary:
      'Compare carbon(IV) oxide (CO₂) and carbon(II) oxide (CO), their laboratory tests, dangers, and the chemistry of trioxocarbonates(IV).',
    readMinutes: 11,
    notes: [
      'Carbon forms two main oxides: carbon(IV) oxide (CO₂) and carbon(II) oxide (CO).',
      'CO₂ turns lime water milky, puts out fires, and dissolves in water to form weak carbonic acid.',
      'CO is a colourless, odourless, deadly neutral gas that binds tightly to haemoglobin.',
      'Most metal trioxocarbonates(IV) decompose on heating to yield metal oxide and CO₂.',
    ],
    introduction:
      'From the fizzy bubbles in soft drinks and fire extinguishers to the dangerous exhaust fumes of a poorly placed generator, the oxides of carbon touch everyday life in Nigeria. Knowing how to distinguish harmless CO₂ from toxic CO—and how limestone (CaCO₃) builds cement—is vital chemistry and vital safety.',
    definitions: [
      {term: 'Carbon(IV) oxide (CO₂)', meaning: 'An acidic, non-flammable, dense gas produced by respiration, combustion, and acid-carbonate reactions.'},
      {term: 'Carbon(II) oxide (CO)', meaning: 'A neutral, flammable, poisonous gas formed by incomplete combustion of carbon fuels.'},
      {term: 'Trioxocarbonate(IV)', meaning: 'A salt containing the CO₃²⁻ ion, such as limestone (CaCO₃) or washing soda (Na₂CO₃).'},
      {term: 'Greenhouse effect', meaning: 'Trapping of outgoing heat radiation in Earth’s atmosphere by gases like CO₂ and methane.'},
    ],
    formulas: [
      {label: 'Lab preparation of CO₂', expression: 'CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)', notes: 'Collected by downward delivery (denser than air).'},
      {label: 'Lime water test for CO₂', expression: 'Ca(OH)₂(aq) + CO₂(g) → CaCO₃(s)↓ + H₂O(l)', notes: 'White precipitate turns lime water milky.'},
      {label: 'Thermal decomposition of limestone', expression: 'CaCO₃(s) → CaO(s) + CO₂(g)', notes: 'Used to make quicklime for cement and mortar.'},
    ],
    sections: [
      {
        heading: 'Testing and Using Carbon(IV) Oxide',
        paragraphs: [
          'CO₂ is about 1.5 times denser than air and does not support combustion, making it ideal for fire extinguishers against electrical and petrol fires. When bubbled through lime water (Ca(OH)₂), it forms insoluble white calcium carbonate—the classic milky test. Passing excess CO₂ dissolves the precipitate again into soluble calcium hydrogen carbonate.',
        ],
        bullets: [
          'Used in fizzy soft drinks (forms mild carbonic acid H₂CO₃).',
          'Solid CO₂ ("dry ice") sublimes directly from solid to gas for refrigeration.',
          'Used by plants during photosynthesis to produce glucose and oxygen.',
        ],
      },
      {
        heading: 'Dangers of Carbon(II) Oxide (CO)',
        paragraphs: [
          'Carbon monoxide forms when charcoal, kerosene, petrol, or firewood burns in an enclosed space with inadequate oxygen. Because CO is colourless and odourless, victims cannot detect it.',
          'Once inhaled, CO binds permanently to haemoglobin (forming carboxyhaemoglobin) over 200 times more strongly than oxygen, starving the brain and heart of oxygen and causing death.',
        ],
        bullets: [
          'Never run a fuel generator indoors, on a closed balcony, or near bedroom windows.',
          'CO burns in air with a clean blue flame to form CO₂.',
          'CO is an industrial reducing agent for extracting iron from iron(III) oxide in the blast furnace.',
        ],
      },
    ],
    typesList: [
      {name: 'Calcium carbonate (CaCO₃)', description: 'Insoluble white solid found as limestone, chalk, marble, and eggshells.', example: 'Raw material for cement and quicklime'},
      {name: 'Sodium carbonate (Na₂CO₃)', description: 'Soluble alkaline salt known as soda ash or washing soda.', example: 'Glass making and softening hard water'},
      {name: 'Sodium hydrogen carbonate (NaHCO₃)', description: 'Mildly alkaline salt known as baking soda.', example: 'Baking cakes and antacid relief'},
    ],
    characteristics: [
      'CO₂ is acidic (turns moist blue litmus red); CO is neutral.',
      'CO₂ does not burn; CO burns with a blue flame.',
      'CO₂ is soluble in water under pressure; CO is nearly insoluble.',
      'Sodium and potassium carbonates do NOT decompose on gentle Bunsen heating.',
    ],
    advantages: [
      'CO₂ sustains photosynthesis and powers safe electrical fire extinguishers.',
      'Limestone produces cement, building stone, and agricultural lime for acidic soils.',
      'Baking soda makes bread and puff-puff rise by releasing CO₂ bubbles.',
    ],
    disadvantages: [
      'Rising atmospheric CO₂ drives global warming and climate shifts.',
      'CO causes fatal silent poisoning in poorly ventilated rooms.',
      'CO₂ dissolved in rain slightly weathers marble statues and limestone buildings.',
    ],
    table: {
      title: 'Comparing Carbon(IV) Oxide and Carbon(II) Oxide',
      headers: ['Property', 'Carbon(IV) Oxide (CO₂)', 'Carbon(II) Oxide (CO)'],
      rows: [
        ['Nature of oxide', 'Acidic', 'Neutral'],
        ['Density vs air', 'Denser than air (~1.5×)', 'Slightly lighter than air'],
        ['Effect on lime water', 'Turns lime water milky', 'No effect'],
        ['Flammability', 'Non-flammable; extinguishes flame', 'Burns with a blue flame'],
        ['Toxicity', 'Non-toxic (suffocates if high %)', 'Highly poisonous (binds haemoglobin)'],
        ['Solubility in water', 'Moderately soluble (forms H₂CO₃)', 'Almost insoluble'],
      ],
    },
    diagram: {
      title: 'Laboratory Preparation of CO₂',
      ascii:
        '   [Thistle funnel: Dilute HCl]\n' +
        '               |\n' +
        '        +------v------+\n' +
        '        |  Flask with |====> gas tube ====> [Gas Jar]\n' +
        '        | Marble CaCO₃|                     (CO₂ collected by\n' +
        '        +-------------+                      downward delivery)',
      description:
        'Dilute HCl drips onto marble chips (CaCO₃) to release CO₂ briskly. Because CO₂ is denser than air, it pushes air upward out of the upright gas jar.',
    },
    workedExamples: [
      {
        problem: 'Explain why dilute hydrochloric acid is preferred over dilute sulphuric acid when preparing CO₂ from marble chips.',
        steps: [
          'Sulphuric acid reacts with CaCO₃ to form insoluble calcium sulphate (CaSO₄).',
          'CaSO₄ coats the surface of the marble chips, stopping the reaction quickly.',
          'Hydrochloric acid yields soluble CaCl₂, so the reaction continues steadily.',
        ],
        answer: 'H₂SO₄ forms an insoluble CaSO₄ coating that halts gas production; HCl forms soluble CaCl₂.',
      },
      {
        problem: 'Write a balanced equation for the milky lime water test and explain what happens with excess CO₂.',
        steps: [
          'Initial reaction: Ca(OH)₂(aq) + CO₂(g) → CaCO₃(s) + H₂O(l) (white precipitate).',
          'Excess CO₂: CaCO₃(s) + H₂O(l) + CO₂(g) → Ca(HCO₃)₂(aq).',
          'Calcium hydrogen carbonate is soluble, so the milkiness clears.',
        ],
        answer: 'Milkiness is insoluble CaCO₃; excess CO₂ clears it by forming soluble Ca(HCO₃)₂.',
      },
      {
        problem: 'Why is a CO₂ fire extinguisher preferred over water for an electrical panel fire?',
        steps: [
          'Tap water conducts electricity and can electrocute the user.',
          'CO₂ does not conduct electricity, leaves no damaging residue, and is denser than air.',
          'It blankets the flames and cuts off oxygen.',
        ],
        answer: 'CO₂ is non-conducting, smothers oxygen, and prevents electrocution or short-circuit damage.',
      },
    ],
    keyPoints: [
      'CO₂ turns lime water milky; excess CO₂ turns it clear again.',
      'Carbon monoxide forms carboxyhaemoglobin and blocks oxygen transport.',
      'All carbonates react with dilute acids to produce salt, water, and CO₂.',
      'Baking soda (NaHCO₃) releases CO₂ when heated or mixed with acid.',
      'Proper outdoor generator placement prevents deadly CO poisoning.',
    ],
    topicSummary:
      'Carbon forms acidic, non-flammable CO₂ and neutral, toxic CO. CO₂ is prepared from carbonates and dilute acid, identified with lime water, and used in fire extinguishers and fizzy drinks; CO must be strictly prevented from accumulating indoors.',
    practiceQuestions: [
      {question: '1. State the chemical test for carbon(IV) oxide gas.', answer: 'Bubble the gas through lime water (Ca(OH)₂); it turns milky due to insoluble calcium carbonate.'},
      {question: '2. Why is CO₂ collected by downward delivery?', answer: 'It is denser than air, so it sinks to the bottom of the gas jar and displaces air upward.'},
      {question: '3. How does carbon monoxide kill people?', answer: 'It binds tightly to haemoglobin in red blood cells to form carboxyhaemoglobin, preventing oxygen from reaching vital organs.'},
      {question: '4. Give two uses of calcium carbonate (limestone).', answer: 'Manufacturing cement and producing quicklime (CaO) for building or reducing soil acidity.'},
      {question: '5. Name one carbonate that resists thermal decomposition in a school Bunsen flame.', answer: 'Sodium carbonate (Na₂CO₃) or potassium carbonate (K₂CO₃).'},
      {question: '6. State one way to tell CO₂ apart from CO without smelling.', answer: 'CO₂ turns lime water milky and puts out a burning splint, whereas CO leaves lime water clear and burns with a blue flame.'},
    ],
  },
  {
    id: 'jss3-chemistry-t2-s5',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 5,
    title: 'Nitrogen, Ammonia & Fertilizers',
    summary:
      'Study atmospheric nitrogen, laboratory and Haber synthesis of ammonia, tests for ammonia, and NPK fertilizers for Nigerian agriculture.',
    readMinutes: 11,
    notes: [
      'Nitrogen makes up about 78% of air by volume and is unreactive due to its strong triple bond (N≡N).',
      'Ammonia (NH₃) is the only common alkaline gas; it turns moist red litmus blue.',
      'The Haber process combines N₂ and H₂ over an iron catalyst at high pressure and ~450 °C.',
      'NPK fertilizers supply nitrogen (N), phosphorus (P), and potassium (K) to boost crop yields.',
    ],
    introduction:
      'Nitrogen surrounds every breath we take yet cannot be absorbed directly by maize, yam, or cassava plants. Converting unreactive nitrogen gas into ammonia (NH₃) and solid NPK fertilizers is one of the greatest achievements in chemistry, feeding billions of people and sustaining farms across Nigeria.',
    definitions: [
      {term: 'Ammonia (NH₃)', meaning: 'A colourless, pungent alkaline gas extremely soluble in water to form aqueous ammonia (NH₄OH).'},
      {term: 'Haber process', meaning: 'The industrial synthesis of ammonia from nitrogen and hydrogen gases using an iron catalyst.'},
      {term: 'Fertilizer', meaning: 'A natural or synthetic substance added to soil to replace essential mineral nutrients lost by crops.'},
      {term: 'Nitrogen fixation', meaning: 'Converting unreactive atmospheric N₂ into usable nitrogen compounds such as nitrates or ammonia.'},
    ],
    formulas: [
      {label: 'Haber process (reversible)', expression: 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)', notes: 'Iron catalyst, 450 °C, 200 atm.'},
      {label: 'Lab preparation of NH₃', expression: '2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃(g)', notes: 'Dried with quicklime (CaO), NOT H₂SO₄.'},
      {label: 'White fume test with HCl', expression: 'NH₃(g) + HCl(g) → NH₄Cl(s)', notes: 'Dense white fumes confirm ammonia gas.'},
    ],
    sections: [
      {
        heading: 'Properties and Laboratory Preparation of Ammonia',
        paragraphs: [
          'In the laboratory, ammonia is prepared by warming an ammonium salt (such as ammonium chloride) with an alkali like slaked lime (Ca(OH)₂). Because ammonia is lighter than air, it is collected by upward delivery.',
          'Ammonia reacts violently with acidic drying agents like concentrated H₂SO₄, so it must be dried using basic quicklime (CaO). It is so soluble in water that it demonstrates the dramatic fountain experiment.',
        ],
        bullets: [
          'Test 1: Turns moist red litmus paper blue (only common alkaline gas).',
          'Test 2: Gives dense white fumes of NH₄Cl with a glass rod dipped in concentrated HCl.',
          'Used in household cleaning liquids, making nitric acid, and producing nylon.',
        ],
      },
      {
        heading: 'NPK Fertilizers and Agriculture',
        paragraphs: [
          'Intensive farming drains soil minerals rapidly. Artificial NPK fertilizers restore the three primary macronutrients needed for healthy plant growth.',
        ],
        bullets: [
          'Nitrogen (N) from urea or (NH₄)₂SO₄: promotes lush green leaves and stem growth.',
          'Phosphorus (P) from superphosphates: strengthens root systems, flowering, and seed formation.',
          'Potassium (K) from KCl/KNO₃: aids fruit quality, disease resistance, and water balance.',
        ],
      },
    ],
    typesList: [
      {name: 'Urea [CO(NH₂)₂]', description: 'Rich white crystalline nitrogen fertilizer (46% N).', example: 'Top-dressing maize and rice farms'},
      {name: 'Ammonium sulphate [(NH₄)₂SO₄]', description: 'Acidic-forming nitrogen and sulphur fertilizer.', example: 'Rice paddies and alkaline soils'},
      {name: 'NPK 15-15-15', description: 'Balanced compound fertilizer with equal % of N, P, and K.', example: 'General arable crop production'},
    ],
    characteristics: [
      'Nitrogen gas is colourless, odourless, inert, and slightly lighter than air.',
      'Liquid nitrogen boils at −196 °C and is used for freezing vaccines and food.',
      'Ammonia has a sharp choking smell, is less dense than air, and is strongly soluble.',
      'Lightning fixes atmospheric nitrogen into nitrates naturally during storms.',
    ],
    advantages: [
      'Fertilizers dramatically increase food crop yields per hectare.',
      'Nitrogen prevents explosions in food packaging (keeps crisps fresh).',
      'Root-nodule bacteria in beans and groundnuts fix nitrogen naturally without cost.',
    ],
    disadvantages: [
      'Overuse of fertilizers washes into rivers, causing eutrophication and algal blooms.',
      'Excess ammonium sulphate makes farmland soil too acidic over time.',
      'Pungent ammonia gas irritates the eyes, nose, and lungs.',
    ],
    table: {
      title: 'Roles of Primary NPK Nutrients',
      headers: ['Nutrient', 'Main Plant Role', 'Deficiency Sign', 'Common Fertilizer Source'],
      rows: [
        ['Nitrogen (N)', 'Leaf & stem growth; chlorophyll', 'Yellowing older leaves, stunted growth', 'Urea, NH₄NO₃, (NH₄)₂SO₄'],
        ['Phosphorus (P)', 'Root growth, flowers & seeds', 'Purplish leaves, weak roots', 'Single/Triple superphosphate'],
        ['Potassium (K)', 'Fruit quality & disease resistance', 'Scorched brown leaf edges', 'Potassium chloride (KCl)'],
      ],
    },
    diagram: {
      title: 'Upward Delivery of Ammonia Gas',
      ascii:
        '      +---------+\n' +
        '      |  NH₃    |  <-- inverted gas jar (lighter than air)\n' +
        '      |    ^    |\n' +
        '      +----+----+\n' +
        '           |  <-- dried through quicklime (CaO) tower\n' +
        '   [Heat NH₄Cl + Ca(OH)₂]',
      description:
        'Warming ammonium chloride with slaked lime releases NH₃, which passes through quicklime to remove moisture before rising into an inverted jar.',
    },
    workedExamples: [
      {
        problem: 'Explain why concentrated sulphuric acid cannot be used to dry ammonia gas.',
        steps: [
          'Concentrated H₂SO₄ is a strong acid.',
          'Ammonia (NH₃) is a basic (alkaline) gas.',
          'They react together to form solid ammonium sulphate: 2NH₃ + H₂SO₄ → (NH₄)₂SO₄.',
        ],
        answer: 'NH₃ is alkaline and reacts chemically with acidic H₂SO₄ instead of merely being dried.',
      },
      {
        problem: 'In the Haber process, 1 volume of N₂ reacts with 3 volumes of H₂ to give 2 volumes of NH₃. What volume of NH₃ forms from 15 dm³ of H₂ with excess N₂?',
        steps: [
          'Mole/volume ratio H₂ : NH₃ = 3 : 2.',
          'Volume of NH₃ = (2/3) × 15 dm³.',
          'Volume of NH₃ = 10 dm³.',
        ],
        answer: '10 dm³ of ammonia gas (theoretical yield at 100% conversion).',
      },
      {
        problem: 'A farmer’s maize leaves turn pale yellow and remain stunted. Which nutrient is most likely lacking?',
        steps: [
          'Chlorophyll requires nitrogen for synthesis.',
          'Nitrogen deficiency causes chlorosis (yellowing) and poor vegetative growth.',
          'Recommend nitrogen-rich fertilizer or legume crop rotation.',
        ],
        answer: 'Nitrogen (N).',
      },
    ],
    keyPoints: [
      'N₂ is inert because of its very strong triple covalent bond.',
      'Ammonia turns moist red litmus blue and gives white fumes with HCl.',
      'Dry NH₃ with quicklime (CaO) and collect by upward delivery.',
      'Haber process uses Fe catalyst, ~450 °C, and ~200 atm pressure.',
      'Excess fertilizer runoff triggers river algal blooms (eutrophication).',
    ],
    topicSummary:
      'Atmospheric nitrogen is converted into alkaline ammonia gas via the Haber process. Ammonia is tested using moist red litmus and concentrated HCl, and serves as the feedstock for NPK fertilizers that sustain modern agriculture.',
    practiceQuestions: [
      {question: '1. Why is nitrogen gas chemically unreactive at room temperature?', answer: 'Its two atoms are joined by a very strong triple covalent bond (N≡N) that takes high energy to break.'},
      {question: '2. State the test for ammonia gas using HCl.', answer: 'Hold a glass rod dipped in concentrated HCl near the gas; dense white fumes of ammonium chloride (NH₄Cl) form.'},
      {question: '3. Which drying agent is suitable for ammonia gas?', answer: 'Quicklime (calcium oxide, CaO).'},
      {question: '4. Name the catalyst used in the Haber process.', answer: 'Finely divided iron (Fe).'},
      {question: '5. What do the letters N, P, K stand for in fertilizers?', answer: 'Nitrogen (N), Phosphorus (P), and Potassium (K).'},
      {question: '6. Describe one harmful environmental effect of overusing fertilizers.', answer: 'Rain washes excess nitrates and phosphates into lakes and rivers, causing eutrophication (excess algal growth that uses up oxygen and kills fish).'},
    ],
  },
  {
    id: 'jss3-chemistry-t2-s6',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 6,
    title: 'Sulphur, SO₂ & Acid Rain',
    summary:
      'Learn the allotropes of sulphur, properties of sulphur(IV) oxide, industrial sulphuric acid basics, and how acid rain damages ecosystems.',
    readMinutes: 10,
    notes: [
      'Sulphur is a yellow non-metal with crystalline allotropes: rhombic (octahedral) and monoclinic.',
      'Burning sulphur in air produces choking, acidic sulphur(IV) oxide (SO₂).',
      'SO₂ dissolves in rainwater to form sulphurous acid, a major cause of acid rain.',
      'Sulphuric acid (H₂SO₄) is made by the Contact process using a V₂O₅ catalyst.',
    ],
    introduction:
      'Sulphur is bright yellow, brittle, and crucial for making car battery acid, vulcanised tyres, matches, and detergents. Yet when sulphur-containing coal or crude oil burns in power plants and vehicle engines, the resulting SO₂ gas returns to earth as acid rain that corrodes roofs, harms crops, and acidifies rivers.',
    definitions: [
      {term: 'Rhombic sulphur', meaning: 'The stable yellow crystalline allotrope of sulphur at room temperature (below 96 °C).'},
      {term: 'Monoclinic sulphur', meaning: 'Needle-shaped crystalline allotrope stable above 96 °C.'},
      {term: 'Acid rain', meaning: 'Rainwater made unusually acidic (pH below 5.6) by dissolved SO₂ and nitrogen oxides (NOₓ).'},
      {term: 'Vulcanisation', meaning: 'Heating raw soft rubber with sulphur to create cross-links that make it tough and elastic.'},
    ],
    formulas: [
      {label: 'Combustion of sulphur', expression: 'S(s) + O₂(g) → SO₂(g)', notes: 'Burns with a faint blue flame.'},
      {label: 'Acid rain formation (SO₂)', expression: 'SO₂(g) + H₂O(l) → H₂SO₃(aq)', notes: 'Forms weak sulphurous acid.'},
      {label: 'Contact process key step', expression: '2SO₂(g) + O₂(g) ⇌ 2SO₃(g)', notes: 'Catalysed by vanadium(V) oxide (V₂O₅) at 450 °C.'},
    ],
    sections: [
      {
        heading: 'Properties and Uses of Sulphur and SO₂',
        paragraphs: [
          'Sulphur occurs naturally as a yellow element underground and in metal ores (pyrites, galena). It is insoluble in water but dissolves in carbon disulphide (CS₂). It also exhibits plastic sulphur when boiling sulphur is poured into cold water.',
          'Sulphur(IV) oxide (SO₂) is a heavy, acidic, pungent gas. Unlike chlorine (which bleaches permanently by oxidation), SO₂ bleaches gently by reduction—so bleached straw hats and wool slowly turn yellow again when exposed to oxygen in air.',
        ],
        bullets: [
          'Sulphur uses: vulcanising vehicle tyres, gunpowder, fungicides for farms, and H₂SO₄ manufacture.',
          'SO₂ uses: bleaching wool/silk/wood pulp, food preservative for dried fruit, disinfectant.',
          'SO₂ turns acidified orange potassium dichromate(VI) solution green (confirmatory test).',
        ],
      },
      {
        heading: 'Causes, Effects and Control of Acid Rain',
        paragraphs: [
          'Unpolluted rain is slightly acidic (pH ~5.6) from dissolved CO₂. When industries and heavy diesel trucks burn high-sulphur fuels, SO₂ and NOₓ dissolve in cloud moisture to form H₂SO₃, H₂SO₄, and HNO₃, lowering rain pH to 3–4.5.',
        ],
        bullets: [
          'Effects: corrodes zinc/iron roofing sheets and limestone buildings, kills aquatic life, damages plant leaves and soil nutrients.',
          'Control: use low-sulphur fuels, fit flue-gas scrubbers (CaO/CaCO₃) to factory chimneys, switch to solar/renewable power, maintain vehicle engines.',
        ],
      },
    ],
    typesList: [
      {name: 'Rhombic Sulphur', description: 'Amber-yellow octahedral crystals stable below 96 °C.', example: 'Normal powdered roll sulphur'},
      {name: 'Monoclinic Sulphur', description: 'Pale yellow needle crystals stable between 96 °C and 119 °C.', example: 'Formed when molten sulphur cools slowly'},
      {name: 'Plastic Sulphur', description: 'Rubbery brown amorphous threads made by pouring hot molten S into cold water.', example: 'Gradually hardens back into rhombic sulphur'},
    ],
    characteristics: [
      'Sulphur melts around 115–119 °C and burns with a pale blue flame.',
      'SO₂ is denser than air, soluble in water, and acidic.',
      'SO₂ acts as a reducing agent (decolourises purple KMnO₄, turns K₂Cr₂O₇ green).',
      'Contact process produces concentrated H₂SO₄ (used in car batteries and fertilizers).',
    ],
    advantages: [
      'Vulcanised rubber resists tearing and heat on Nigerian highways.',
      'Sulphuric acid drives fertilizer, paint, and detergent manufacturing.',
      'SO₂ prevents mould growth in stored dried fruits and wine.',
    ],
    disadvantages: [
      'SO₂ irritates airways and triggers asthma attacks.',
      'Acid rain strips protective minerals from soil and corrodes metal roofs.',
      'Concentrated H₂SO₄ causes severe chemical burns (dehydrates skin).',
    ],
    table: {
      title: 'Bleaching Action: SO₂ vs Chlorine (Cl₂)',
      headers: ['Feature', 'Sulphur(IV) Oxide (SO₂)', 'Chlorine (Cl₂)'],
      rows: [
        ['Mechanism', 'Reduction (removes oxygen)', 'Oxidation (adds oxygen via HOCl)'],
        ['Strength', 'Mild bleach', 'Strong bleach'],
        ['Permanence', 'Temporary (oxygen restores yellow colour)', 'Permanent'],
        ['Suitable materials', 'Delicate wool, silk, straw, newsprint', 'Cotton, linen, wood pulp (damages wool/silk)'],
      ],
    },
    diagram: {
      title: 'Acid Rain Cycle',
      ascii:
        '  [Factories & Vehicles] ---> SO₂ & NOₓ emitted ---> [Clouds + H₂O]\n' +
        '                                                        |\n' +
        '                                                 H₂SO₃ / H₂SO₄ / HNO₃\n' +
        '                                                        v\n' +
        '       [Corroded roofs]   [Acidic lakes/fish death]   [Damaged crops]',
      description:
        'Sulphur and nitrogen oxide gases rise into clouds, react with rainwater to form weak and strong acids, and fall as acid rain impacting buildings, farms, and waterways.',
    },
    workedExamples: [
      {
        problem: 'Explain why newspapers left in sunlight gradually turn yellow.',
        steps: [
          'Cheap newsprint paper is often bleached with sulphur(IV) oxide (SO₂).',
          'SO₂ bleaches by reduction, which is reversible.',
          'Oxygen in the air slowly re-oxidises the paper dye back to its original yellow colour.',
        ],
        answer: 'SO₂ bleaching is temporary; atmospheric oxygen re-oxidises the dye.',
      },
      {
        problem: 'State the colour change when SO₂ gas is bubbled into acidified potassium dichromate(VI) solution.',
        steps: [
          'SO₂ acts as a reducing agent.',
          'It reduces orange dichromate(VI) ions (Cr₂O₇²⁻) to chromium(III) ions (Cr³⁺).',
          'Cr³⁺ ions are green in aqueous solution.',
        ],
        answer: 'From orange to green.',
      },
      {
        problem: 'Why should concentrated sulphuric acid always be added slowly to water, never water to acid?',
        steps: [
          'Diluting concentrated H₂SO₄ is strongly exothermic (releases intense heat).',
          'If water hits concentrated acid, the small drop boils violently and splashes corrosive acid.',
          'Adding acid slowly to large volumes of water spreads and absorbs heat safely.',
        ],
        answer: 'To prevent violent boiling and splashing of corrosive acid ("Add Acid to Water").',
      },
    ],
    keyPoints: [
      'Transition temperature between rhombic and monoclinic sulphur is 96 °C.',
      'SO₂ turns acidified orange K₂Cr₂O₇ solution green.',
      'SO₂ bleaches gently and temporarily by reduction.',
      'Vulcanisation cross-links rubber molecules with sulphur.',
      'Limestone scrubbers capture SO₂ in power plant smokestacks.',
    ],
    topicSummary:
      'Sulphur exists as rhombic and monoclinic allotropes and powers tyre vulcanisation and sulphuric acid production. Its acidic oxide SO₂ bleaches by reduction, tests positive with K₂Cr₂O₇, and contributes heavily to destructive acid rain unless controlled.',
    practiceQuestions: [
      {question: '1. Name the two crystalline allotropes of sulphur.', answer: 'Rhombic (octahedral) sulphur and monoclinic (prismatic) sulphur.'},
      {question: '2. What is vulcanisation of rubber?', answer: 'Heating raw soft rubber with sulphur so sulphur bridges link polymer chains, making rubber stronger, harder, and more elastic.'},
      {question: '3. State the chemical test for SO₂ gas.', answer: 'It turns acidified potassium dichromate(VI) solution from orange to green (or decolourises purple KMnO₄).'},
      {question: '4. Name the catalyst used in the Contact process.', answer: 'Vanadium(V) oxide (V₂O₅).'},
      {question: '5. List two harmful effects of acid rain.', answer: 'Corrosion of metal roofs and limestone buildings, and death of fish/plants in acidified lakes and soils.'},
      {question: '6. Give one practical way factories reduce SO₂ emissions.', answer: 'Passing exhaust gases through lime/limestone scrubbers to neutralise acidic SO₂ before release.'},
    ],
  },
  {
    id: 'jss3-chemistry-t2-s7',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 7,
    title: 'Halogens: Chlorine & Water Treatment',
    summary:
      'Explore Group VII halogens, reactivity trends, laboratory preparation and bleaching of chlorine, and municipal water purification steps.',
    readMinutes: 10,
    notes: [
      'Halogens are Group VII non-metals: Fluorine, Chlorine, Bromine, Iodine, and Astatine.',
      'Each halogen atom has 7 valence electrons and gains 1 electron to form a −1 halide ion.',
      'Reactivity decreases down Group VII as atomic size increases.',
      'Chlorine disinfects municipal drinking water by killing disease-causing microbes.',
    ],
    introduction:
      'Group VII elements are known as halogens ("salt formers") because they react directly with metals to produce salts like table salt (NaCl). Among them, chlorine protects millions of people every day by sterilising borehole and pipe-borne drinking water against cholera and typhoid.',
    definitions: [
      {term: 'Halogen', meaning: 'A reactive Group VII non-metal with seven outer electrons that forms −1 halide ions.'},
      {term: 'Displacement reaction', meaning: 'A more reactive halogen pushes a less reactive halogen out of its aqueous salt solution.'},
      {term: 'Chlorination', meaning: 'Adding controlled amounts of chlorine to water to kill harmful bacteria and pathogens.'},
      {term: 'Sedimentation', meaning: 'Allowing suspended solid dirt particles to settle at the bottom of a water tank.'},
    ],
    formulas: [
      {label: 'Lab preparation of chlorine', expression: 'MnO₂(s) + 4HCl(aq) → MnCl₂(aq) + 2H₂O(l) + Cl₂(g)', notes: 'Heat mixture gently in a fume cupboard.'},
      {label: 'Bleaching action in water', expression: 'Cl₂ + H₂O → HCl + HOCl', notes: 'HOCl (hypochlorous acid) oxidises dyes and kills germs.'},
      {label: 'Halogen displacement example', expression: 'Cl₂(g) + 2KBr(aq) → 2KCl(aq) + Br₂(aq)', notes: 'Colourless solution turns reddish-brown.'},
    ],
    sections: [
      {
        heading: 'Trends Across the Halogen Family',
        paragraphs: [
          'Going down Group VII from fluorine to iodine, atomic size increases, melting/boiling points rise, colours darken, and physical state changes from gas to liquid to solid at room temperature.',
          'Because outer electrons are further from the nucleus down the group, it becomes harder to attract an incoming electron. Thus fluorine is the most reactive halogen, and chlorine displaces both bromine and iodine from halide solutions.',
        ],
        bullets: [
          'Fluorine (F₂): pale yellow gas, extremely reactive.',
          'Chlorine (Cl₂): greenish-yellow gas, choking smell, toxic.',
          'Bromine (Br₂): reddish-brown volatile liquid.',
          'Iodine (I₂): shiny grey-black solid that sublimes into purple vapour; turns starch blue-black.',
        ],
      },
      {
        heading: 'Stages in Town Water Treatment',
        paragraphs: [
          'Raw river or dam water contains mud, leaves, dissolved odours, and dangerous bacteria. Municipal treatment plants make it safe to drink in ordered physical and chemical steps.',
        ],
        bullets: [
          '1. Screening & Sedimentation: wire meshes trap large debris; alum (potash alum) causes fine clay particles to clump (coagulation/flocculation) and sink.',
          '2. Filtration: water passes through sand and gravel beds to remove tiny remaining particles.',
          '3. Chlorination: tiny measured chlorine doses kill bacteria, cholera, and typhoid microbes.',
          '4. pH adjustment & Storage: lime balances acidity before pumping cleanly to homes.',
        ],
      },
    ],
    typesList: [
      {name: 'Chlorine (Cl₂)', description: 'Disinfectant and permanent bleach.', example: 'Swimming pools, bleach (NaOCl), waterworks'},
      {name: 'Bromine (Br₂)', description: 'Brown liquid used in flame retardants and medicines.', example: 'Industrial organic synthesis'},
      {name: 'Iodine (I₂)', description: 'Essential dietary trace element preventing goitre.', example: 'Iodised table salt and antiseptic tincture'},
    ],
    characteristics: [
      'Form diatomic covalent molecules (F₂, Cl₂, Br₂, I₂).',
      'Have seven outer-shell electrons (valency = 1).',
      'More reactive halogen displaces a less reactive halide from solution.',
      'Cl₂ turns damp blue litmus red then bleaches it white.',
    ],
    advantages: [
      'Chlorination dramatically cuts waterborne diseases like cholera and dysentery.',
      'Iodised salt prevents thyroid enlargement (goitre).',
      'Fluoride compounds in toothpaste strengthen tooth enamel against decay.',
    ],
    disadvantages: [
      'Chlorine gas is poisonous and irritates respiratory organs.',
      'Over-chlorination leaves an unpleasant taste and odour in tap water.',
      'Household bleach mixed with acid toilet cleaners releases lethal chlorine gas.',
    ],
    table: {
      title: 'Physical Properties of Common Halogens (at Room Temperature)',
      headers: ['Halogen', 'State', 'Colour', 'Reactivity Rank', 'Key Test / Use'],
      rows: [
        ['Fluorine (F₂)', 'Gas', 'Pale yellow', '1 (most reactive)', 'Toothpaste fluoride'],
        ['Chlorine (Cl₂)', 'Gas', 'Greenish-yellow', '2', 'Bleaches damp litmus; water sterilization'],
        ['Bromine (Br₂)', 'Liquid', 'Reddish-brown', '3', 'Tests alkenes (decolourises)'],
        ['Iodine (I₂)', 'Solid', 'Grey-black (purple vapour)', '4 (least here)', 'Turns starch blue-black; antiseptic'],
      ],
    },
    diagram: {
      title: 'Municipal Water Treatment Flow',
      ascii:
        ' [River/Dam] -> [Screening] -> [Alum/Sedimentation] -> [Sand Filter]\n' +
        '                                                            |\n' +
        '                  [Homes] <--- [Storage Tank] <--- [Chlorination + Lime]',
      description:
        'Coagulation with alum removes muddy silt, sand filtration clears fine suspended matter, and controlled chlorination kills pathogenic bacteria before distribution.',
    },
    workedExamples: [
      {
        problem: 'Predict whether a reaction occurs when aqueous iodine is mixed with potassium chloride solution. Explain.',
        steps: [
          'Compare positions in Group VII: Cl is above I.',
          'Chlorine is more reactive than iodine.',
          'A less reactive halogen cannot displace a more reactive halide ion.',
        ],
        answer: 'No reaction occurs because iodine is less reactive than chlorine.',
      },
      {
        problem: 'Describe the effect of chlorine gas on damp blue litmus paper.',
        steps: [
          'Chlorine dissolves in the moisture to form HCl and HOCl.',
          'Acidic HCl first turns blue litmus red.',
          'Hypochlorous acid (HOCl) then oxidises the dye, bleaching the paper white.',
        ],
        answer: 'First turns red, then bleaches white.',
      },
      {
        problem: 'Why is potash alum added during town water treatment?',
        steps: [
          'Muddy water carries fine clay particles that stay suspended for days.',
          'Alum causes these fine particles to stick together into heavier clumps (coagulation).',
          'Heavy clumps sink quickly during sedimentation.',
        ],
        answer: 'Alum coagulates fine suspended dirt so it settles rapidly to the bottom.',
      },
    ],
    keyPoints: [
      'Halogens are Group VII diatomic non-metals with 7 valence electrons.',
      'Reactivity order: F₂ > Cl₂ > Br₂ > I₂.',
      'Chlorine bleaches permanently via oxidation (HOCl).',
      'Starch turns blue-black in the presence of iodine.',
      'Alum clarifies muddy water; chlorine disinfects it.',
    ],
    topicSummary:
      'Halogens form a reactive family of non-metals whose reactivity decreases down Group VII. Chlorine is a greenish-yellow oxidising bleach vital for killing microbes during municipal water purification alongside alum coagulation and sand filtration.',
    practiceQuestions: [
      {question: '1. Why are Group VII elements called halogens?', answer: 'The word means salt-formers because they react readily with metals to produce ionic salts such as sodium chloride.'},
      {question: '2. State the state and colour of bromine at room temperature.', answer: 'Reddish-brown volatile liquid.'},
      {question: '3. Give the chemical test for iodine.', answer: 'Iodine turns starch solution deep blue-black.'},
      {question: '4. Explain why chlorine water must be kept in dark bottles.', answer: 'Sunlight decomposes hypochlorous acid (HOCl) into HCl and oxygen gas, weakening the chlorine water.'},
      {question: '5. Put F₂, I₂, Cl₂, Br₂ in order from most reactive to least reactive.', answer: 'F₂ > Cl₂ > Br₂ > I₂.'},
      {question: '6. State the main purpose of chlorination in drinking water supply.', answer: 'To kill harmful disease-causing bacteria and microbes such as those causing cholera and typhoid.'},
    ],
  },
  {
    id: 'jss3-chemistry-t2-s8',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 8,
    title: 'Metals Extraction & Alloys',
    summary:
      'Connect the reactivity series to how metals like iron, aluminium, and copper are extracted from ores, and why alloys outperform pure metals.',
    readMinutes: 11,
    notes: [
      'Very reactive metals (K, Na, Ca, Mg, Al) are extracted by electrolysis of molten compounds.',
      'Moderately reactive metals (Zn, Fe, Pb, Cu) are extracted by reducing their oxides with carbon or CO.',
      'Unreactive metals (Ag, Au, Pt) are often found uncombined (native) in nature.',
      'Alloys mix a metal with another metal or carbon to boost strength, hardness, or rust resistance.',
    ],
    introduction:
      'Modern cities stand on steel bridges, aluminium window frames, brass fittings, and copper wires. Almost no useful metal sits pure in the ground—most are trapped chemically inside mineral ores. Chemists use the reactivity series to pick the cheapest, most effective extraction method and blend pure metals into stronger alloys.',
    definitions: [
      {term: 'Ore', meaning: 'A naturally occurring rock containing a metal compound rich enough to make extraction profitable.'},
      {term: 'Blast furnace', meaning: 'A tall refractory tower used to extract iron from haematite (Fe₂O₃) using coke, limestone, and hot air.'},
      {term: 'Alloy', meaning: 'A mixture of a metal with one or more other elements (metals or carbon) designed to improve useful properties.'},
      {term: 'Slag', meaning: 'Waste molten calcium silicate (CaSiO₃) formed in the blast furnace to remove sandy impurities.'},
    ],
    formulas: [
      {label: 'Iron reduction in blast furnace', expression: 'Fe₂O₃(s) + 3CO(g) → 2Fe(l) + 3CO₂(g)', notes: 'CO produced from coke reduces haematite.'},
      {label: 'Slag formation', expression: 'CaO(s) + SiO₂(s) → CaSiO₃(l)', notes: 'Limestone removes sandy silica impurity.'},
      {label: 'Aluminium electrolysis (cathode)', expression: 'Al³⁺ + 3e⁻ → Al(l)', notes: 'Extracted from purified bauxite (Al₂O₃) dissolved in molten cryolite.'},
    ],
    sections: [
      {
        heading: 'Reactivity Series Guides Extraction',
        paragraphs: [
          'The stronger a metal holds onto oxygen in its ore, the more energy is required to pull the metal free. Carbon is cheap and abundant, so it is used whenever possible—but metals above zinc hold oxygen too tightly for carbon to reduce.',
        ],
        bullets: [
          'Above carbon (K, Na, Ca, Mg, Al): extracted by electrolysis (expensive but necessary).',
          'Below carbon (Zn, Fe, Sn, Pb, Cu): extracted by heating ore with carbon or carbon monoxide (blast furnace for iron).',
          'Bottom of series (Ag, Au): found native as shiny nuggets or flakes and separated physically.',
        ],
      },
      {
        heading: 'Why Alloys Are Harder Than Pure Metals',
        paragraphs: [
          'In a pure metal, identical atoms sit in neat flat layers that slide easily over one another when struck—making pure iron too soft for skyscrapers and pure gold too soft for everyday rings.',
          'Adding differently sized atoms (such as carbon in iron to make steel, or zinc in copper to make brass) disrupts those neat layers so atoms cannot slide easily, dramatically increasing hardness and strength.',
        ],
        bullets: [
          'Steel (Fe + C): bridges, rails, nails, construction rods.',
          'Stainless steel (Fe + Cr + Ni): sinks, surgical tools, cutlery (resists rust).',
          'Brass (Cu + Zn): musical instruments, locks, decorative hinges.',
          'Bronze (Cu + Sn): statues, ship propellers, medals.',
          'Duralumin (Al + Cu + Mg): aircraft bodies (strong yet lightweight).',
        ],
      },
    ],
    typesList: [
      {name: 'Haematite (Fe₂O₃)', description: 'Reddish-brown ore of iron reduced in the blast furnace.', example: 'Raw material for cast iron and steel'},
      {name: 'Bauxite (Al₂O₃·2H₂O)', description: 'Main ore of aluminium refined and electrolysed in cryolite.', example: 'Roofing sheets and beverage cans'},
      {name: 'Solder (Pb + Sn)', description: 'Low-melting-point alloy for joining electrical wires.', example: 'Electronics repair'},
    ],
    characteristics: [
      'Blast furnace hot air burns coke to heat the tower and produce CO gas.',
      'Molten slag floats above denser molten iron, preventing iron from re-oxidising.',
      'Cryolite lowers the melting point of Al₂O₃ from ~2,050 °C to ~950 °C, saving electricity.',
      'Alloys often have lower melting points and higher resistance to corrosion than pure metals.',
    ],
    advantages: [
      'Steel transforms brittle pig iron into durable construction material.',
      'Duralumin enables strong, lightweight aeroplanes.',
      'Recycling scrap aluminium saves up to 95% of the electricity used to extract new metal from bauxite.',
    ],
    disadvantages: [
      'Mining ores destroys habitats and pollutes nearby streams.',
      'Blast furnaces release large amounts of CO₂ greenhouse gas.',
      'Aluminium extraction requires massive reliable electrical power.',
    ],
    table: {
      title: 'Common Alloys, Composition and Everyday Uses',
      headers: ['Alloy', 'Main Components', 'Key Improved Property', 'Everyday Uses'],
      rows: [
        ['Steel', 'Iron + Carbon (0.1–1.5%)', 'Much stronger & harder than Fe', 'Buildings, rails, car bodies'],
        ['Stainless steel', 'Iron + Chromium + Nickel', 'Corrosion/rust resistant', 'Cutlery, hospital tools, sinks'],
        ['Brass', 'Copper + Zinc', 'Hard, attractive, resists tarnish', 'Keys, padlocks, trumpets'],
        ['Bronze', 'Copper + Tin', 'Very hard, resists seawater', 'Statues, bells, propellers'],
        ['Solder', 'Lead + Tin', 'Low melting point', 'Joining circuit wires'],
        ['Duralumin', 'Aluminium + Copper + Mg', 'Strong yet very light', 'Aircraft frames'],
      ],
    },
    diagram: {
      title: 'Blast Furnace Summary',
      ascii:
        '       [Haematite Fe₂O₃ + Coke C + Limestone CaCO₃]\n' +
        '                         |\n' +
        '                         v\n' +
        '                  /             \\\n' +
        '   Waste gases <--|  High Heat   |  (CO reduces Fe₂O₃ -> Fe)\n' +
        '                  |   ~1500°C    |\n' +
        '    Hot air blast>|              |< Hot air blast\n' +
        '                  | Molten slag  |--> (road making)\n' +
        '                  | Molten iron  |--> (cast iron / steel)',
      description:
        'Charge enters at the top while hot air blasts upward. Rising CO reduces haematite into liquid iron that sinks beneath floating calcium silicate slag.',
    },
    workedExamples: [
      {
        problem: 'Explain why limestone (CaCO₃) is added to the blast furnace during iron extraction.',
        steps: [
          'Iron ore contains sandy impurities mainly made of silicon(IV) oxide (SiO₂).',
          'Heat decomposes limestone: CaCO₃ → CaO + CO₂.',
          'Basic CaO reacts with acidic SiO₂ to form molten slag (CaSiO₃), easily tapped off.',
        ],
        answer: 'To remove acidic sandy silica impurities as floating molten slag (CaSiO₃).',
      },
      {
        problem: 'Why is aluminium extracted by electrolysis rather than by heating with coke?',
        steps: [
          'Compare aluminium and carbon in the reactivity series.',
          'Aluminium is more reactive than carbon and binds oxygen far too tightly.',
          'Carbon cannot displace aluminium from Al₂O₃, so strong electrical energy is required.',
        ],
        answer: 'Aluminium sits above carbon in the reactivity series, so carbon cannot reduce its oxide.',
      },
      {
        problem: 'Explain why brass is harder than pure copper.',
        steps: [
          'Pure copper has identical atoms arranged in smooth layers that slide easily.',
          'Zinc atoms have a different size from copper atoms.',
          'Disrupted layers resist sliding, making brass stronger and harder.',
        ],
        answer: 'Differently sized zinc atoms disrupt copper atom layers and prevent them from sliding easily.',
      },
    ],
    keyPoints: [
      'Metals above carbon require electrolysis; metals below can be reduced with carbon/CO.',
      'Main iron ore is haematite; main aluminium ore is bauxite.',
      'Limestone removes silica impurities as molten slag.',
      'Alloys are stronger because mismatched atom sizes block layer slipping.',
      'Recycling aluminium and steel saves enormous energy and ore reserves.',
    ],
    topicSummary:
      'Extraction methods depend on a metal’s position in the reactivity series: electrolysis for reactive metals like aluminium, carbon/CO reduction in a blast furnace for iron, and physical recovery for gold. Blending metals into alloys like steel, brass, and duralumin dramatically improves hardness, lightness, and rust resistance.',
    practiceQuestions: [
      {question: '1. Name the chief ore of iron and the chief ore of aluminium.', answer: 'Iron: haematite (Fe₂O₃). Aluminium: bauxite (Al₂O₃·2H₂O).'},
      {question: '2. Why is cryolite used in aluminium extraction?', answer: 'It dissolves Al₂O₃ and lowers its melting point sharply (from ~2,050 °C to ~950 °C), saving electricity.'},
      {question: '3. Which gas acts as the main reducing agent inside the blast furnace?', answer: 'Carbon(II) oxide (carbon monoxide, CO).'},
      {question: '4. Give the composition and one use of bronze.', answer: 'Copper and tin; used for statues, medals, bells, or ship propellers.'},
      {question: '5. Why does molten slag float on top of molten iron?', answer: 'Slag is less dense than molten iron, so it floats above and protects iron from re-oxidising.'},
      {question: '6. State one reason why stainless steel is preferred over plain iron for kitchen cutlery.', answer: 'Chromium and nickel in stainless steel form a protective layer that prevents rusting.'},
    ],
  },
];
