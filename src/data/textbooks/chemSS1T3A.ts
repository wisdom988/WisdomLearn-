import type {LessonTopic} from '../../types';

export const CHEM_SS1_T3A_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-chem-7',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 17,
    title: 'Carbon and Its Compounds (Intro)',
    summary:
      'Allotropes of carbon (diamond, graphite, coal/charcoal), destructive distillation of coal, CO₂ vs CO properties & tests, fire extinguishers, and metallic carbonates.',
    readMinutes: 18,
    notes: [],
    introduction:
      'The sparkling diamond on a wedding ring and the soft dark pencil lead scratching your notebook are 100% IDENTICAL atoms—pure Carbon! Because carbon bonds to itself endlessly in chains, rings, and 3D cages (catenation), it builds millions of organic compounds alongside vital oxides like CO₂ (fizzy drinks, photosynthesis) and deadly silent CO.',
    definitions: [
      {term: 'Allotropy', meaning: 'The existence of the SAME element in two or more distinct physical forms within the SAME physical state (e.g. diamond & graphite are solid carbon allotropes).'},
      {term: 'Catenation', meaning: 'Carbon’s unique ability to form long stable chains, branches, and rings covalently bonded to other carbon atoms.'},
      {term: 'Diamond', meaning: 'Hardest known natural crystalline carbon allotrope; each carbon bonds tetrahedrally to 4 others (no free e⁻ → insulator!).'},
      {term: 'Graphite', meaning: 'Soft, slippery, dark crystalline carbon allotrope; hexagonal flat layers bonded to 3 neighbours with 1 delocalized free e⁻ per atom (conducts electricity!).'},
      {term: 'Destructive Distillation of Coal', meaning: 'Heating bituminous coal strongly in the ABSENCE of air to yield coke, coal tar, ammoniacal liquor, and coal gas.'},
      {term: 'Activated Charcoal', meaning: 'Porous amorphous carbon treated with steam giving huge surface area to adsorb odours, poisons, and brown sugar colourants.'},
      {term: 'Carbon(II) Oxide (CO)', meaning: 'Colourless, odourless, neutral, poisonous gas formed by incomplete combustion—binds haemoglobin 200× tighter than O₂!'},
      {term: 'Carbon(IV) Oxide (CO₂)', meaning: 'Colourless, dense, weakly acidic gas turning limewater milky (CaCO₃↓); essential for photosynthesis and fire extinguishers.'},
    ],
    formulas: [
      {label: 'Limewater Test for CO₂', expression: 'Ca(OH)₂(aq) + CO₂(g) → CaCO₃(s)↓ (milky!) + H₂O(l)'},
      {label: 'Excess CO₂ Clears Milkiness', expression: 'CaCO₃(s) + H₂O(l) + CO₂(g) → Ca(HCO₃)₂(aq) (soluble!)'},
    ],
    sections: [
      {
        heading: 'Destructive Distillation of Coal & Four Useful Products',
        paragraphs: ['Heating coal strongly WITHOUT oxygen prevents it from burning to CO₂, splitting it instead into four rich industrial treasures:'],
        bullets: [
          'Coke (solid residue): Almost pure carbon; clean smokeless fuel & reducing agent in blast-furnace iron extraction.',
          'Coal tar (thick black liquid): Source of benzene, phenol, dyes, drugs, plastics, road pitch.',
          'Ammoniacal liquor (aqueous): Converted into (NH₄)₂SO₄ nitrogen fertilizer.',
          'Coal gas (fuel gas: H₂, CH₄, CO): Industrial heating fuel.',
        ],
      },
      {
        heading: 'Comparing Carbon(IV) Oxide (CO₂) vs Carbon(II) Oxide (CO)',
        paragraphs: ['Never confuse these two oxides—one feeds plants, the other kills silently inside closed generator rooms!'],
        bullets: [
          'CO₂ (Acidic, heavier than air, non-flammable): Lab prep = CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑ (collected by downward delivery). Turns damp blue litmus faint pink & limewater milky. Used in fizzy sodas, fire extinguishers, dry ice.',
          'CO (Neutral, lighter/similar to air, flammable blue flame): Formed when petrol/charcoal burns in scarce air. Burns: 2CO + O₂ → 2CO₂. Strong reducing agent extracting iron: Fe₂O₃ + 3CO → 2Fe + 3CO₂. Deadly blood poison!',
        ],
      },
    ],
    typesList: [
      {name: 'Diamond (Crystalline)', description: '3D tetrahedral giant covalent; hardest solid; insulator.', example: 'Glass cutters, rock drill bits, jewellery.'},
      {name: 'Graphite (Crystalline)', description: 'Hexagonal flat slippery layers + free electrons → conducts!', example: 'Pencils, dry lubricant, battery/electrolysis electrodes.'},
      {name: 'Amorphous Carbon', description: 'Non-crystalline powdery forms (coal, coke, charcoal, soot).', example: 'Sugar decolourizing, gas masks, black printer ink.'},
      {name: 'Carbonate Decomposition', description: 'Most CO₃²⁻ decompose on heating EXCEPT Na₂CO₃ & K₂CO₃!', example: 'CaCO₃ —heat→ CaO + CO₂↑.'},
    ],
    characteristics: [
      'Both diamond and graphite burn completely in pure O₂ leaving ONLY CO₂ gas (proving both are pure carbon!).',
      'Graphite layers glide easily across each other because ONLY weak van der Waals forces hold separate sheets apart.',
      'All trioxocarbonates(IV) fizz briskly with dilute acids liberating CO₂.',
    ],
    advantages: [
      'CO₂ fire extinguishers smother electrical & oil fires safely without electrocuting firefighters or soaking electronics.',
      'Activated charcoal saves poisoning patients in hospitals and purifies drinking water filters.',
    ],
    disadvantages: [
      'Excess atmospheric CO₂ drives global greenhouse warming; CO poisoning from indoor generators kills hundreds yearly.',
    ],
    table: {
      title: 'Diamond vs Graphite (Classic WAEC Comparison)',
      headers: ['Property', 'Diamond', 'Graphite'],
      rows: [
        ['3D Structure', 'Rigid tetrahedral network (4 bonds/C)', 'Flat hexagonal sheets (3 bonds/C)'],
        ['Hardness', 'Hardest natural substance', 'Soft, greasy & flaky'],
        ['Electrical Conductivity', 'Insulator (no free e⁻)', 'Good conductor (1 free e⁻ per C!)'],
        ['Appearance', 'Transparent, sparkling', 'Opaque dark grey, metallic sheen'],
        ['Major Uses', 'Drills, cutting tools, gems', 'Pencils, electrodes, solid lubricant'],
      ],
    },
    diagram: {
      title: 'Laboratory Limewater Test for CO₂ Gas',
      ascii:
        '  [CaCO₃ + dil. HCl] --(CO₂ gas)--> [Delivery Tube] --> [Limewater Ca(OH)₂]\n' +
        '     (effervescence!)                                   turns MILKY white!\n' +
        '                                                        (CaCO₃↓ precipitate)',
      description: 'Bubbling CO₂ through clear limewater precipitates milky CaCO₃; bubbling EXCESS CO₂ re-dissolves it back to clear Ca(HCO₃)₂.',
    },
    workedExamples: [
      {
        problem: 'Explain why graphite conducts electricity efficiently while diamond is an electrical insulator, even though both contain purely carbon atoms.',
        steps: [
          'Carbon has 4 outer valence electrons.',
          'In diamond, ALL 4 electrons are locked tightly into 4 covalent C–C bonds → zero free electrons to carry current.',
          'In graphite, each carbon forms only 3 bonds, leaving 1 delocalized free electron per atom roaming between hexagonal layers to conduct current!',
        ],
        answer: 'Graphite has 1 mobile delocalized electron per carbon atom; diamond locks all 4 valence electrons in rigid bonds.',
      },
    ],
    keyPoints: [
      'Diamond = 4 bonds/C (hard, insulator); Graphite = 3 bonds/C (soft, conductor).',
      'Destructive distillation of coal (NO air!) → coke, coal tar, ammoniacal liquor, coal gas.',
      'CO₂ turns limewater milky; EXCESS CO₂ turns it clear again.',
      'CO is neutral, burns with a blue flame, reduces iron ore, and poisons haemoglobin!',
      'Na₂CO₃ and K₂CO₃ are thermally stable — do NOT decompose on ordinary Bunsen heating.',
    ],
    topicSummary:
      'Carbon’s tetravalent catenation builds diamond, graphite, amorphous fuels, and millions of organic substances. Understanding coal distillation, carbonate chemistry, CO₂ limewater tests, and CO poisoning connects lab theory straight to industry and home safety.',
    practiceQuestions: [
      {question: 'Define allotropy and state three differences between diamond and graphite.', answer: 'Same element existing in multiple physical forms in the same state. Diamond is ultra-hard, transparent, and insulating (4 bonds/C); graphite is soft, opaque grey, and conducts electricity (3 bonds/C + 1 free e⁻).'},
      {question: 'Name the four main products obtained by destructive distillation of coal and give one use of each.', answer: 'Coke (iron blast-furnace reducer/fuel), coal tar (drugs/dyes/road bitumen), ammoniacal liquor (nitrogen fertilizers), coal gas (industrial fuel).'},
      {question: 'Write balanced equations explaining why CO₂ turns limewater milky and why EXCESS CO₂ clears the milkiness.', answer: 'Ca(OH)₂ + CO₂ → CaCO₃↓ (milky) + H₂O; excess: CaCO₃ + H₂O + CO₂ → Ca(HCO₃)₂ (soluble clear).'},
      {question: 'State three key differences between carbon(II) oxide (CO) and carbon(IV) oxide (CO₂).', answer: 'CO is neutral, flammable (blue flame), and violently toxic to blood; CO₂ is weakly acidic, extinguishes flame, and turns limewater milky.'},
      {question: 'Why must CO₂ fire extinguishers NOT be used on burning magnesium ribbon?', answer: 'Hot burning magnesium is strong enough to rip oxygen straight out of CO₂ (2Mg + CO₂ → 2MgO + C), feeding the fire instead of putting it out!'},
      {question: 'Name two common metal carbonates that do NOT decompose when heated over an ordinary Bunsen flame.', answer: 'Sodium carbonate (Na₂CO₃) and potassium carbonate (K₂CO₃).'},
    ],
  },
  {
    id: 'ss1-chem-8',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 18,
    title: 'Water, Hardness & Solubility',
    summary:
      'Polar solvent properties, temporary vs permanent water hardness (causes, soap scum equation, removal), saturated/unsaturated/supersaturated solutions, and solubility curve reading.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Wash clothes in borehole water in parts of Enugu or Ogun and your bar soap refuses to lather, leaving stubborn grey rings around the bucket! That "hard water" contains dissolved calcium and magnesium salts—and knowing how to soften it and read temperature-solubility curves unlocks both clean domestic water and pure salt crystallization.',
    definitions: [
      {term: 'Hard Water', meaning: 'Water that does NOT easily form a rich lather with soap because it contains dissolved calcium (Ca²⁺) or magnesium (Mg²⁺) ions.'},
      {term: 'Temporary Hardness', meaning: 'Hardness caused by dissolved calcium or magnesium hydrogencarbonates — Ca(HCO₃)₂ or Mg(HCO₃)₂ — easily REMOVED by boiling!'},
      {term: 'Permanent Hardness', meaning: 'Hardness caused by dissolved calcium or magnesium sulphates/chlorides (CaSO₄, MgSO₄, CaCl₂) — NOT removed by boiling!'},
      {term: 'Solubility', meaning: 'The maximum mass (g) or moles of solute that dissolves in 100 g (or 1 dm³) of solvent at a specific temperature to form a saturated solution.'},
      {term: 'Saturated Solution', meaning: 'A solution holding the MAXIMUM dissolved solute possible at that temperature in equilibrium with undissolved solid.'},
      {term: 'Supersaturated Solution', meaning: 'An unstable solution temporarily holding MORE dissolved solute than its normal saturation limit—crystallizes abruptly if disturbed!'},
      {term: 'Efflorescence', meaning: 'Hydrated crystals losing lattice water spontaneously to dry air and crumbling to powder (e.g. Na₂CO₃·10H₂O).'},
      {term: 'Deliquescence vs Hygroscopy', meaning: 'Deliquescent solids absorb moisture until dissolving into liquid (NaOH, CaCl₂); hygroscopic solids absorb moisture staying solid (conc. H₂SO₄, CuO).'},
    ],
    formulas: [
      {label: 'Boiling Removes Temporary Hardness', expression: 'Ca(HCO₃)₂(aq) —heat→ CaCO₃(s)↓ + H₂O(l) + CO₂(g)↑'},
      {label: 'Solubility Formula (per dm³)', expression: 'Solubility (mol/dm³) = (m ÷ M) ÷ V(dm³)'},
    ],
    sections: [
      {
        heading: 'How to Remove Temporary vs Permanent Water Hardness',
        paragraphs: ['Choose the softening method matching the exact dissolved anion:'],
        bullets: [
          'Boiling: Removes TEMPORARY ONLY (precipitates CaCO₃ kettle fur/scale!).',
          'Slaked lime (Clark’s method): Removes TEMPORARY ONLY: Ca(HCO₃)₂ + Ca(OH)₂ → 2CaCO₃↓ + 2H₂O.',
          'Washing soda (Na₂CO₃): Removes BOTH temporary & permanent! CaSO₄ + Na₂CO₃ → CaCO₃↓ + Na₂SO₄.',
          'Ion-exchange resin / Permutit & Distillation: Remove BOTH completely (ion-exchanger swaps Ca²⁺/Mg²⁺ for harmless Na⁺!).',
        ],
      },
      {
        heading: 'Reading Solubility Curves (WAEC Calculation Favourite)',
        paragraphs: ['Most ionic solids grow MORE soluble as water warms up—with two famous twists:'],
        bullets: [
          'KNO₃ curve climbs super steeply → cools down to dump huge piles of crystals!',
          'NaCl curve stays almost flat → warming changes solubility very little (recover by evaporation!).',
          'Gases (O₂, CO₂) do the exact OPPOSITE: solubility DROPS sharply as water gets hotter (warm rivers lose oxygen!).',
          'Mass of crystals deposited on cooling = Solubility(at hot T) − Solubility(at cool T)!',
        ],
      },
    ],
    typesList: [
      {name: 'Temporary Hardness', description: 'Ca(HCO₃)₂ / Mg(HCO₃)₂; cured by boiling or lime.', example: 'Forms white crusty "fur" inside kettles.'},
      {name: 'Permanent Hardness', description: 'CaSO₄ / MgSO₄ / CaCl₂; needs washing soda, ion-exchange, or distillation.', example: 'Boiling leaves it completely unchanged!'},
      {name: 'Deliquescent', description: 'Absorbs air moisture until liquefying into puddle.', example: 'NaOH pellets, KOH, CaCl₂, FeCl₃.'},
      {name: 'Efflorescent', description: 'Loses crystal water into dry Harmattan air.', example: 'Washing soda Na₂CO₃·10H₂O → powder.'},
    ],
    characteristics: [
      'Soap wastes away reacting with Ca²⁺ first to precipitate insoluble scum (calcium stearate) before ANY lather appears.',
      'Modern synthetic detergents (soapless) do NOT form scum in hard water—big advantage!',
      'Concentrated H₂SO₄ is hygroscopic (dries acidic/neutral gases like HCl, SO₂, CO₂—NOT alkaline NH₃!).',
    ],
    advantages: [
      'Hard water supplies dietary calcium for strong bones/teeth, prevents lead pipe corrosion, and tastes crisper.',
    ],
    disadvantages: [
      'Wastes soap, leaves grey laundry scum, clogs industrial boilers and pipes with rock-hard scale causing overheating explosions.',
    ],
    table: {
      title: 'Quick Comparison: Methods of Softening Hard Water',
      headers: ['Method', 'Removes Temporary?', 'Removes Permanent?', 'Best Practical Use'],
      rows: [
        ['Boiling', 'YES ✓', 'NO ✗', 'Small household kettle volumes'],
        ['Slaked Lime Ca(OH)₂', 'YES ✓', 'NO ✗', 'Large municipal water works (Clark’s)'],
        ['Washing Soda Na₂CO₃', 'YES ✓', 'YES ✓', 'Laundry & home softening'],
        ['Ion-Exchange (Permutit)', 'YES ✓', 'YES ✓', 'Factories, hotels & boilers'],
        ['Distillation', 'YES ✓', 'YES ✓', 'Pure lab & hospital battery water'],
      ],
    },
    diagram: {
      title: 'Typical Solubility vs Temperature Curves',
      ascii:
        '  Sol. |\n' +
        '       |               /  KNO₃ (steep climb!)\n' +
        '       |         .----´\n' +
        '       |    .---´--------- NaCl (nearly flat!)\n' +
        '       |   /      \\  Gas (O₂/CO₂ drops with heat!)\n' +
        '       +-----------------------------> Temp (°C)',
      description: 'Solid solubility usually rises with temperature (steeply for KNO₃, flatly for NaCl), whereas dissolved gas solubility falls steadily as water warms.',
    },
    workedExamples: [
      {
        problem: 'Solubility of KNO₃ is 80 g per 100 g water at 50°C and 20 g per 100 g water at 20°C. If a saturated solution containing 250 g of water at 50°C is cooled to 20°C, calculate the exact mass of KNO₃ crystals deposited.',
        steps: [
          'Per 100 g water, crystals deposited = 80 − 20 = 60 g.',
          'Scale proportionally to 250 g water: (250 ÷ 100) × 60 = 2.5 × 60 = 150 g.',
        ],
        answer: '150 g of pure KNO₃ crystals crystallize out.',
      },
    ],
    keyPoints: [
      'Temporary = HCO₃⁻ (boiling removes!); Permanent = SO₄²⁻/Cl⁻ (boiling fails!).',
      'Washing soda (Na₂CO₃), ion-exchange, and distillation remove BOTH types.',
      'Soapless detergents lather cleanly even in hard water (zero scum!).',
      'Gas solubility DROPS when water warms; most solid solubility RISES.',
      'Deliquescent = turns liquid (NaOH); Hygroscopic = stays solid (conc. H₂SO₄); Efflorescent = loses H₂O.',
    ],
    topicSummary:
      'Water’s hardness stems from dissolved Ca²⁺/Mg²⁺ hydrogencarbonates (temporary) or sulphates/chlorides (permanent), treated effectively with boiling, lime, washing soda, ion exchange, or distillation. Solubility curves guide crystal recovery and highlight declining oxygen in warm rivers.',
    practiceQuestions: [
      {question: 'Name the specific salts responsible for: (a) temporary hardness, and (b) permanent hardness of water.', answer: '(a) Ca(HCO₃)₂ and Mg(HCO₃)₂; (b) CaSO₄, MgSO₄, CaCl₂, and MgCl₂.'},
      {question: 'Write a balanced equation showing how boiling removes temporary hardness AND explain why boiling fails for permanent hardness.', answer: 'Ca(HCO₃)₂(aq) —heat→ CaCO₃↓ + H₂O + CO₂↑. Sulphates/chlorides are thermally stable and do not decompose or precipitate on boiling.'},
      {question: 'Give two advantages and two disadvantages of hard water.', answer: 'Advantages: supplies calcium for teeth/bones, reduces lead poisoning from old pipes. Disadvantages: wastes soap via scum, blocks boilers/kettles with insulating scale.'},
      {question: 'Distinguish between efflorescence, deliquescence, and hygroscopy with one example each.', answer: 'Efflorescence loses crystal water to air (Na₂CO₃·10H₂O); deliquescence absorbs moisture turning liquid (NaOH/CaCl₂); hygroscopy absorbs moisture staying solid/liquid without changing state drastically (conc. H₂SO₄, CuO).'},
      {question: 'Why does a warm shallow river hold less dissolved oxygen for fish than a cool rushing mountain stream?', answer: 'Solubility of gases decreases sharply as water temperature rises.'},
      {question: '4.0 g of solute saturates 25 g of water at 30°C. Calculate its solubility in g per 100 g water.', answer: '(4.0 ÷ 25) × 100 = 16 g per 100 g water.'},
    ],
  },
  {
    id: 'ss1-chem-9',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 19,
    title: 'Introduction to Hydrocarbons & Crude Oil',
    summary:
      'Hydrocarbons classification (alkanes, alkenes, alkynes, aromatics), homologous series, crude oil formation & fractional distillation tower fractions, cracking, reforming, and octane rating.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Hidden deep under the Niger Delta sits thick dark crude oil—formed over millions of years from buried ancient marine plankton! One towering steel fractionating column slices that black mixture into LPG cooking gas, petrol, aviation kerosene, diesel, lubricating oils, and road bitumen powering Nigeria’s entire economy.',
    definitions: [
      {term: 'Hydrocarbon', meaning: 'An organic compound composed EXCLUSIVELY of Carbon (C) and Hydrogen (H) atoms only (e.g. CH₄, C₂H₄, C₆H₆).'},
      {term: 'Homologous Series', meaning: 'A family of organic compounds sharing the same general formula, functional group, similar chemical properties, and differing between neighbours by –CH₂– (mass 14).'},
      {term: 'Saturated vs Unsaturated', meaning: 'Saturated hydrocarbons contain ONLY single C–C bonds (alkanes); unsaturated hold double C=C (alkenes) or triple C≡C bonds (alkynes).'},
      {term: 'Fractional Distillation (Refining)', meaning: 'Separating crude oil into boiling-range fractions inside a tall heated tower (smaller molecules cool high up; heavy tars drop at bottom!).'},
      {term: 'Cracking', meaning: 'Breaking large low-demand heavy hydrocarbon molecules into smaller high-demand petrol + useful alkenes (ethene) using heat and/or catalysts.'},
      {term: 'Reforming', meaning: 'Rearranging straight-chain alkanes into branched or aromatic shapes to raise fuel octane rating and stop engine knocking.'},
      {term: 'Octane Rating', meaning: 'Measure of petrol’s resistance to premature explosive detonation ("knocking") inside car engine cylinders (branched iso-octane = 100!).'},
      {term: 'Petrochemicals', meaning: 'Valuable industrial chemicals (plastics, synthetic fibres, detergents, solvents, fertilizers) manufactured from crude oil/natural gas fractions.'},
    ],
    formulas: [
      {label: 'Alkanes (Single bonds)', expression: 'CₙH₂ₙ₊₂   (e.g. Methane CH₄, Ethane C₂H₆)'},
      {label: 'Alkenes (One C=C double)', expression: 'CₙH₂ₙ     (e.g. Ethene C₂H₄, Propene C₃H₆)'},
      {label: 'Alkynes (One C≡C triple)', expression: 'CₙH₂ₙ₋₂   (e.g. Ethyne C₂H₂)'},
    ],
    sections: [
      {
        heading: 'Fractions of Crude Oil (From Top Coolest to Bottom Hottest!)',
        paragraphs: ['Small volatile hydrocarbons climb all the way to the cool top; heavy viscous chains condense near the hot furnace bottom:'],
        bullets: [
          '1. Refinery Gas (C₁–C₄, <40°C): LPG cooking gas & heating fuel.',
          '2. Petrol / Gasoline (C₅–C₁₀, 40–180°C): Motor-car & generator spark-ignition fuel.',
          '3. Kerosene / Paraffin (C₁₀–C₁₆, 180–250°C): Jet aviation fuel, lamps & stoves.',
          '4. Diesel / Gas Oil (C₁₅–C₂₀, 250–350°C): Trucks, buses, generators, trains.',
          '5. Lubricating Oil & Wax (C₂₀–C₃₅): Engine oils, greases, candles, Vaseline.',
          '6. Bitumen / Asphalt (>C₃₅, >350°C): Road surfacing tarmac & waterproof roofs.',
        ],
      },
      {
        heading: 'Why Cracking Is Essential in Modern Refineries',
        paragraphs: ['Natural crude contains FAR too much heavy thick oil and NOT enough petrol!'],
        bullets: [
          'Thermal cracking: High heat (~500–800°C) & pressure splits long alkanes.',
          'Catalytic cracking: Uses zeolite/alumina/silica catalyst at lower temperature (~450–500°C) → cheaper AND produces higher-octane petrol + ethene (plastic feedstock)!',
          'Example: C₁₂H₂₆ —catalyst/heat→ C₈H₁₈ (petrol!) + 2C₂H₄ (ethene for polythene!).',
        ],
      },
    ],
    typesList: [
      {name: 'Alkanes (CₙH₂ₙ₊₂)', description: 'Saturated single bonds; undergo substitution & combustion.', example: 'CH₄ (methane), C₂H₆, C₃H₈ (propane), C₄H₁₀ (butane).'},
      {name: 'Alkenes (CₙH₂ₙ)', description: 'Unsaturated C=C double bond; decolourize bromine water!', example: 'Ethene C₂H₄ (makes polythene plastic!).'},
      {name: 'Alkynes (CₙH₂ₙ₋₂)', description: 'Unsaturated C≡C triple bond; hot oxy-acetylene welding flame.', example: 'Ethyne C₂H₂ (welding torch!).'},
      {name: 'Aromatics (Arenes)', description: 'Ring with delocalized π-electrons (sooty flame).', example: 'Benzene C₆H₆, toluene.'},
    ],
    characteristics: [
      'Moving up a homologous series (+CH₂): boiling point, viscosity, and density INCREASE steadily; flammability decreases!',
      'Unsaturated hydrocarbons (alkenes/alkynes) quickly decolourize reddish-brown bromine water (Br₂) AND purple KMnO₄—alkanes do NOT!',
      'Nigeria’s crude oil ("Bonny Light") is famously low in sulphur ("sweet crude") and high in petrol yield.',
    ],
    advantages: [
      'Crude oil powers transport, aviation, power generation, plastics, agriculture fertilizers, and export revenue.',
    ],
    disadvantages: [
      'Pipeline spills destroy Niger Delta mangroves/fisheries; burning hydrocarbons emits CO₂ (climate change), CO, and SO₂ (acid rain).',
    ],
    table: {
      title: 'Quick Comparison: Alkanes vs Alkenes vs Alkynes',
      headers: ['Series', 'General Formula', 'Bond Type', 'Bromine Water Test', 'Main Reaction'],
      rows: [
        ['Alkanes', 'CₙH₂ₙ₊₂', 'Single C–C (Saturated)', 'Remains orange-brown', 'Substitution (UV light)'],
        ['Alkenes', 'CₙH₂ₙ', 'Double C=C (Unsaturated)', 'Decolourizes instantly!', 'Addition (e.g. +H₂, +Br₂)'],
        ['Alkynes', 'CₙH₂ₙ₋₂', 'Triple C≡C (Unsaturated)', 'Decolourizes instantly!', 'Addition (twice!)'],
      ],
    },
    diagram: {
      title: 'Crude Oil Fractional Distillation Tower',
      ascii:
        '       (Cool top < 40°C)     -->  Refinery / LPG Gas (C₁-C₄)\n' +
        '       (40-180°C)            -->  Petrol / Gasoline (C₅-C₁₀)\n' +
        '       (180-250°C)           -->  Kerosene / Jet Fuel (C₁₀-C₁₆)\n' +
        '       (250-350°C)           -->  Diesel / Gas Oil (C₁₅-C₂₀)\n' +
        '  Crude ===>[HOT FURNACE]    -->  Lubricating Oil & Bitumen (>350°C)',
      description: 'Short low-boiling chains rise high before condensing; long high-boiling heavy chains condense near the bottom.',
    },
    workedExamples: [
      {
        problem: 'Write a balanced catalytic cracking equation converting decane (C₁₀H₂₂) into one molecule of octane (C₈H₁₈) and one alkene.',
        steps: [
          'Subtract atoms: C: 10 − 8 = 2; H: 22 − 18 = 4.',
          'Remaining molecule = C₂H₄ (ethene, an unsaturated alkene used for plastics!).',
        ],
        answer: 'C₁₀H₂₂ —(heat/catalyst)→ C₈H₁₈ (petrol) + C₂H₄ (ethene).',
      },
    ],
    keyPoints: [
      'Hydrocarbons hold ONLY Carbon and Hydrogen.',
      'Formulas: Alkane CₙH₂ₙ₊₂ | Alkene CₙH₂ₙ | Alkyne CₙH₂ₙ₋₂.',
      'Tower order top→bottom: LPG → Petrol → Kerosene → Diesel → Lube Oil → Bitumen.',
      'Cracking boosts petrol supply AND creates ethene; Reforming boosts octane rating.',
      'Unsaturated test: decolourizes brown bromine water instantly!',
    ],
    topicSummary:
      'Hydrocarbons form homologous families of saturated alkanes and unsaturated alkenes/alkynes refined from crude oil by fractional distillation. Cracking multiplies petrol and plastic-making ethene, while reforming upgrades fuel octane ratings for smoother engines.',
    practiceQuestions: [
      {question: 'State the general molecular formula for: (a) alkanes, (b) alkenes, and (c) alkynes, naming the C₃ member of each.', answer: '(a) CₙH₂ₙ₊₂ — Propane (C₃H₈); (b) CₙH₂ₙ — Propene (C₃H₆); (c) CₙH₂ₙ₋₂ — Propyne (C₃H₄).'},
      {question: 'Why does petrol condense higher up the fractionating column than diesel oil?', answer: 'Petrol molecules are shorter and lighter with weaker van der Waals forces, giving them lower boiling points so they travel higher before cooling enough to condense.'},
      {question: 'Describe ONE simple chemical test to distinguish ethane gas from ethene gas.', answer: 'Bubble each through reddish-brown bromine water: ethene (unsaturated) decolourizes it immediately, while ethane (saturated) leaves it orange-brown.'},
      {question: 'Distinguish between cracking and reforming in petroleum refining.', answer: 'Cracking breaks large heavy hydrocarbons into smaller petrol + alkene molecules; reforming reshapes straight chains into branched/cyclic molecules to increase octane rating.'},
      {question: 'State three environmental problems associated with crude oil extraction and burning in Nigeria.', answer: 'Oil spills destroying mangrove ecosystems/farmland, gas flaring wasting energy & emitting toxic soot/CO₂, and vehicle exhaust driving air pollution/acid rain.'},
      {question: 'Why is Nigerian "Bonny Light" crude highly valued on the global market?', answer: 'It is low in sulphur ("sweet crude") causing less acid-rain pollution/corrosion, and yields a high percentage of lucrative petrol and diesel.'},
    ],
  },
  {
    id: 'ss1-chemistry-t3-s1',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'chemistry',
    order: 20,
    title: 'Gas Laws: Boyle, Charles, General',
    summary:
      'Master calculation practice applying Boyle’s, Charles’, Pressure, and Combined General Gas laws, graphical plots, Dalton’s Partial Pressures, and STP conversions.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Now that you know how gas molecules behave qualitatively, SS1 Third Term turns those ideas into rapid, guaranteed calculation marks! From finding a balloon’s volume soaring into cold clouds to mixing nitrogen and oxygen inside a diver’s cylinder (Dalton’s Law), every gas question unlocks smoothly in three clean algebraic lines.',
    definitions: [
      {term: 'Partial Pressure', meaning: 'The individual pressure each separate gas in a non-reacting mixture would exert if it filled the entire container completely alone.'},
      {term: 'Dalton’s Law of Partial Pressures', meaning: 'Total pressure of a mixture of non-reacting gases equals the sum of their individual partial pressures: P_total = P₁ + P₂ + P₃…'},
      {term: 'Aqueous Tension (Saturated Vapour Pressure)', meaning: 'Small upward pressure exerted by water vapour mixed inside any gas collected OVER water: P_dry gas = P_total − P_water vapour.'},
      {term: 'Isotherm', meaning: 'A curved hyperbola graph plotting P vs V at strictly constant temperature (Boyle’s Law).'},
      {term: 'Isobar', meaning: 'A straight line graph plotting V vs T(K) at strictly constant pressure (Charles’ Law).'},
      {term: 'Combined General Gas Equation', meaning: 'Unifies Boyle, Charles, and Pressure laws simultaneously: (P₁V₁)/T₁ = (P₂V₂)/T₂.'},
    ],
    formulas: [
      {label: 'Combined Gas Law', expression: '(P₁V₁) / T₁ = (P₂V₂) / T₂'},
      {label: 'Dalton’s Partial Pressure', expression: 'P_total = P₁ + P₂ + …   |   P_dry = P_bar − SVP_water'},
      {label: 'Ideal Gas Equation', expression: 'PV = nRT   (R = 0.082 atm·dm³·K⁻¹·mol⁻¹ or 8.314 J·K⁻¹·mol⁻¹)'},
    ],
    sections: [
      {
        heading: 'Recognizing Classic Gas Law Graphs (JAMB Instant Marks!)',
        paragraphs: ['Match the straight line vs curve axes accurately every single time:'],
        bullets: [
          'P vs V (const T): Smooth decreasing curve (hyperbola).',
          'P vs 1/V (const T): Straight line through the origin (0, 0)!',
          'PV vs P (const T): Flat horizontal straight line!',
          'V vs T(K) (const P): Straight line passing straight through (0 K, 0)!',
          'V vs t(°C) (const P): Straight line cutting x-axis backward at −273°C!',
        ],
      },
      {
        heading: 'Collecting Gases Over Water (Don’t Forget SVP!)',
        paragraphs: ['Oxygen or hydrogen collected over water is ALWAYS slightly damp with water vapour:'],
        bullets: [
          'Always subtract Saturated Vapour Pressure (SVP) of water from total atmospheric pressure FIRST before plugging P₁ into the General Gas Equation!',
        ],
      },
    ],
    typesList: [
      {name: 'Boyle’s Graph (PV=k)', description: 'P vs 1/V is linear; P vs V is curved hyperbola.', example: 'Compressing bicycle pump.'},
      {name: 'Charles’ Graph (V/T=k)', description: 'V vs K passes through origin; V vs °C intercepts −273°C.', example: 'Balloon swelling in sunlight.'},
      {name: 'Dalton’s Partial Pressure', description: 'Add pressures or subtract water SVP.', example: 'Air = P_N₂ + P_O₂ + P_Ar + P_CO₂.'},
      {name: 'Ideal Gas Law (PV=nRT)', description: 'Links moles directly to P, V, and T at ANY condition.', example: 'Computing gas cylinder mass safely.'},
    ],
    characteristics: [
      'Both pressures (P₁, P₂) must share identical units (both mmHg, both kPa, or both atm) — NO mixing!',
      'Both volumes (V₁, V₂) must share identical units (both cm³ or both dm³).',
      'Temperatures MUST ALWAYS be in Kelvin (+273)!',
    ],
    advantages: [
      'General gas math converts messy lab conditions straight to global STP (273 K, 760 mmHg) for fair comparisons.',
    ],
    disadvantages: [
      'Forgetting to subtract water vapour SVP or mixing °C with Kelvin ruins the entire numerical answer.',
    ],
    table: {
      title: 'Quick Unit & STP Conversion Reference',
      headers: ['Quantity', 'Standard Value at STP', 'Equivalent Conversions'],
      rows: [
        ['Temperature', '0°C = 273 K', 'K = °C + 273'],
        ['Pressure', '1 atm', '760 mmHg = 101.3 kPa = 101,325 Pa'],
        ['Volume', '22.4 dm³ (for 1 mol)', '1 dm³ = 1 L = 1,000 cm³ = 10⁻³ m³'],
      ],
    },
    diagram: {
      title: 'Charles’ Law Straight-Line Graph Showing Absolute Zero (−273°C)',
      ascii:
        '    Vol |\n' +
        '        |            /\n' +
        '        |          /   (measured line)\n' +
        '        |        /\n' +
        '        |  . . /\n' +
        '  ------+----+-------------> Temp (°C)\n' +
        '      -273°C  0°C',
      description: 'Extending the straight V–t(°C) line backward hits zero volume at exactly −273°C (0 K, absolute zero).',
    },
    workedExamples: [
      {
        problem: '250 cm³ of hydrogen is collected OVER water at 27°C and 780 mmHg total pressure. If the saturated vapour pressure (SVP) of water at 27°C is 20 mmHg, calculate the volume of DRY hydrogen at STP.',
        steps: [
          'Subtract water SVP first: P₁ = 780 − 20 = 760 mmHg.',
          'T₁ = 27 + 273 = 300 K; V₁ = 250 cm³.',
          'STP target: P₂ = 760 mmHg; T₂ = 273 K.',
          'V₂ = (P₁V₁T₂) ÷ (T₁P₂) = (760 × 250 × 273) ÷ (300 × 760) = 227.5 cm³.',
        ],
        answer: 'Volume of dry hydrogen at STP = 227.5 cm³.',
      },
    ],
    keyPoints: [
      'Always subtract water SVP when gas is collected OVER water!',
      'Keep P units identical, V units identical, and T ALWAYS in Kelvin.',
      'P vs 1/V = straight line through origin; V vs t(°C) cuts at −273°C.',
      'Dalton: P_total = P₁ + P₂ + P₃…',
      'PV = nRT connects gas pressure directly to moles!',
    ],
    topicSummary:
      'Combined gas equations, Dalton’s partial pressures, SVP corrections for wet gases, and graphical slopes convert lab measurements seamlessly to STP and predict real-world gas pressure/volume shifts accurately.',
    practiceQuestions: [
      {question: 'A balloon holds 2.0 dm³ of helium at 27°C and 100 kPa. Calculate its volume at −73°C and 50 kPa.', answer: 'T₁ = 300 K, T₂ = 200 K. V₂ = (100 × 2.0 × 200) ÷ (300 × 50) = 2.67 dm³.'},
      {question: 'Why does a plot of V against t(°C) cut the horizontal temperature axis at −273°C?', answer: 'That point corresponds to Absolute Zero (0 K), where theoretical ideal gas volume extrapolates to zero.'},
      {question: 'A steel tank holds N₂ at 2.5 atm and O₂ at 1.2 atm and Ar at 0.3 atm. State the total gas pressure.', answer: 'By Dalton’s Law: P_total = 2.5 + 1.2 + 0.3 = 4.0 atm.'},
      {question: '300 cm³ of oxygen is collected over water at 20°C and 758 mmHg (SVP = 18 mmHg). What is the dry gas pressure?', answer: 'P_dry = 758 − 18 = 740 mmHg.'},
      {question: 'What is the shape of a graph plotting: (a) P against V, and (b) PV against P at constant temperature?', answer: '(a) Curved hyperbola sloping downward; (b) Flat horizontal straight line.'},
      {question: 'Find the volume of 2 mol of ideal gas at 27°C and 1 atm (R = 0.082 atm·dm³·K⁻¹·mol⁻¹).', answer: 'V = nRT ÷ P = (2 × 0.082 × 300) ÷ 1 = 49.2 dm³.'},
    ],
  },
];
