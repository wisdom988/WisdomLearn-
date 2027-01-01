import type {LessonTopic} from '../../types';

export const CHEM_JSS1_T1_TOPICS: LessonTopic[] = [
  {
    id: 'jss1-chemistry-t1-s1',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'chemistry',
    order: 2,
    title: 'Chemistry & Daily Nigerian Life',
    summary: 'Connecting chemistry to cooking, soap-making, medicines, agriculture, fuels, clean water, and careers across Nigeria.',
    readMinutes: 11,
    notes: [
      '**Chemistry** studies **matter, its composition, properties, and how it changes**!',
      'Every time you **boil rice, wash with soap, strike a match, or pump petrol**, chemistry is at work!',
    ],
    introduction:
      'Think chemistry only lives inside glass bottles? Look around your home: **baking soda rising chin-chin, palm-oil bar soap, antimalarial tablets, cooking gas (LPG), cement, and purified sachet water** are all practical miracles of chemistry!',
    definitions: [
      {term: 'Chemistry', meaning: 'Branch of science studying the **structure, composition, properties, and transformations of matter**.'},
      {term: 'Matter', meaning: 'Anything that has **mass** and **occupies space** (solids, liquids, gases).'},
      {term: 'Chemical Industry', meaning: 'Factory turning raw materials into useful products (*fertilisers, plastics, paints, soap, medicines*).'},
    ],
    formulas: [
      {label: 'Everyday Chemical Equation Example', expression: 'Fuel (Cooking Gas) + Oxygen  →  Carbon Dioxide + Water + Heat', notes: 'Burning LPG releases clean heat to cook family meals safely!'},
    ],
    sections: [
      {
        heading: 'How Chemistry Improves Nigerian Daily Life',
        paragraphs: [
          '1. **Agriculture**: NPK/urea fertilisers & crop protectors boost food harvests. 2. **Medicine**: clean antibiotics, vaccines, ORS, and antimalarials save lives. 3. **Construction**: limestone cement, glass, steel rods, waterproof paints. 4. **Sanitation**: chlorine water treatment, soaps, disinfectants. 5. **Energy**: petrol, diesel, LPG, solar silicon panels.',
        ],
      },
    ],
    typesList: [
      {name: 'Helpful Applications', description: 'Clean water, drugs, food preservation, housing, soaps.', example: 'Indorama fertilisers, pharmaceuticals.'},
      {name: 'Adverse Effects (Misuse)', description: 'Pollution, fake drugs, toxic waste, oil spills, drug abuse.', example: 'Requires safety laws (NAFDAC/NESREA).'},
    ],
    characteristics: [
      'Chemistry careers include **pharmacist, chemical engineer, doctor, lab analyst, food scientist, petroleum engineer**.',
      'Light, sound, and heat are **energy**, NOT matter (no mass/volume!).',
      'Chemistry overlaps Biology (biochemistry) and Physics (physical chemistry).',
    ],
    advantages: [
      'Creates modern medicines, safe drinking water, strong buildings, and vibrant industries.',
    ],
    disadvantages: [
      'Unregulated chemical dumping, gas flaring, and fake drugs harm public health severely.',
    ],
    table: {
      title: 'Chemistry Inside a Nigerian Household',
      headers: ['Room / Activity', 'Everyday Chemical Product', 'Purpose'],
      rows: [
        ['Kitchen', 'LPG gas / Table salt (NaCl)', 'Cooking heat / seasoning & preserving'],
        ['Bathroom', 'Soap / Fluoride toothpaste', 'Lifts grease germs / prevents cavities'],
        ['Farm / Garden', 'Urea / NPK fertiliser', 'Boosts crop yield'],
        ['Medicine Box', 'Antimalarials / ORS / Antiseptic', 'Cures illness & cleans cuts'],
      ],
    },
    diagram: {
      title: 'Chemistry Serving Society',
      ascii: '  [Raw Materials: Oil / Limestone / Palm Oil / Herbs]\n                          |\n                    [CHEMISTRY]\n                          |\n   +----------+-----------+-----------+----------+\n  Food      Health     Housing      Clean Water',
      description: 'Controlled chemical reactions turn raw natural resources into essentials.',
    },
    workedExamples: [
      {
        problem: 'Explain **two beneficial** and **one harmful** effect of chemistry in a typical Nigerian city.',
        steps: [
          'Beneficial: **chlorinated safe tap water** + **vaccines/medicines** + **cement housing**.',
          'Harmful: **factory smoke / petrol exhaust / plastic litter** polluting air and drains if poorly managed.',
        ],
        answer: 'Benefits: safe water, medicines, building materials. Harm: pollution if chemical wastes go untreated.',
      },
    ],
    keyPoints: [
      'Chemistry studies matter, composition, properties, and changes.',
      'Matter has mass and volume; light and heat are energy (not matter).',
      'Chemistry drives farming, medicine, water treatment, soap, fuels, and cement.',
      'Responsible laws (NAFDAC, NESREA) stop pollution and fake drugs.',
    ],
    topicSummary: 'Chemistry powers daily Nigerian cooking, hygiene, medicine, construction, and industry — demanding safe stewardship.',
    practiceQuestions: [
      {question: 'Define Chemistry and matter clearly.', answer: 'Chemistry studies the composition, properties, and changes of matter. Matter is anything with mass that occupies space.'},
      {question: 'Why are sunlight and sound NOT classified as matter?', answer: 'They are forms of energy with no mass and no occupied volume.'},
      {question: 'List four areas of daily Nigerian life transformed by chemistry.', answer: 'Agriculture (fertilisers), medicine (drugs/vaccines), housing (cement/paint), sanitation (soap/chlorine water).'},
      {question: 'Name two harmful consequences when chemical products or wastes are misused.', answer: 'Water/air pollution (oil spills, exhaust fumes), acid rain, drug abuse, or toxic plastic litter.'},
      {question: 'State three careers open to students who excel in Chemistry.', answer: 'Pharmacist, chemical engineer, medical doctor, petroleum engineer, food scientist, forensic chemist.'},
      {question: 'Which Nigerian agency helps guard citizens against fake or expired medicines and foods?', answer: 'NAFDAC (National Agency for Food and Drug Administration and Control).'},
    ],
  },
  {
    id: 'jss1-chemistry-t1-s2',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'chemistry',
    order: 3,
    title: 'Lab Apparatus & Hazard Symbols',
    summary: 'Identifying core chemistry glassware (beaker, conical flask, burette, pipette, measuring cylinder) and reading GHS lab hazard pictograms safely.',
    readMinutes: 12,
    notes: [
      'Use a **measuring cylinder / burette / pipette** for **accurate volumes** — **NEVER a beaker** (beakers only give rough estimates)!',
      'Read liquid curves (**meniscus**) strictly at **eye level** to prevent parallax errors!',
    ],
    introduction:
      'Every skilled chemist knows both **which glass tool fits the job** and **what every red warning diamond means** before opening a single reagent bottle!',
    definitions: [
      {term: 'Beaker / Conical Flask', meaning: 'Glassware for **holding, mixing, swirling, and heating** solutions (not precise measuring!).'},
      {term: 'Measuring Cylinder / Pipette / Burette', meaning: '**Precise volume glassware** (`pipette` = fixed 25 cm³; `burette` = variable drop-by-drop!).'},
      {term: 'Retort Stand & Tripod', meaning: 'Metal supports holding flasks, burettes, or wire gauze safely over a Bunsen burner.'},
      {term: 'Hazard Symbol', meaning: 'Warning icon signalling **flammable, corrosive, toxic, oxidising, or explosive** dangers.'},
    ],
    formulas: [
      {label: 'Bunsen Flame Selection', expression: 'Air-hole OPEN → Hot blue non-luminous flame (heating!)   |   CLOSED → Sooty yellow safety flame', notes: 'Always light a Bunsen burner with the air-hole **CLOSED** first!'},
    ],
    sections: [
      {
        heading: 'Six Classic Hazard Pictograms to Know',
        paragraphs: [
          '**Flame** = Flammable (ethanol, petrol — keep away from fire!). **Test tube dripping on hand/metal** = Corrosive (`H₂SO₄`, `NaOH` — wear goggles!). **Skull & crossbones** = Toxic/Poison. **Exclamation `!`** = Irritant/Harmful. **Flame over O** = Oxidising. **Exploding bomb** = Explosive.',
        ],
      },
    ],
    typesList: [
      {name: 'Measuring Glassware', description: 'Measuring cylinder, pipette, burette, volumetric flask.', example: 'Exact cm³ readings.'},
      {name: 'Heating / Holding Tools', description: 'Bunsen burner, tripod, wire gauze, tongs, test-tube rack.', example: 'Safe bench heating.'},
    ],
    characteristics: [
      'A **wire gauze** spreads heat evenly underneath glass beakers so they do not crack.',
      'A **round-bottom flask** distributes boiling heat uniformly; a **conical flask** swirls without spilling.',
      'Always read the **bottom of a water meniscus** at horizontal eye level.',
    ],
    advantages: [
      'Choosing the right apparatus speeds practicals and prevents breakage or splashes.',
    ],
    disadvantages: [
      'Using a beaker to measure exact reagents causes large volume errors.',
    ],
    table: {
      title: 'Common Chemistry Apparatus & Uses',
      headers: ['Apparatus', 'Main Function'],
      rows: [
        ['Beaker', 'Holding, stirring, rough volume'],
        ['Conical flask', 'Swirling titrations without splashing'],
        ['Measuring cylinder', 'Measuring approximate/general cm³'],
        ['Burette / Pipette', 'High-accuracy liquid delivery'],
        ['Evaporating dish', 'Heating solution to leave solid crystals'],
      ],
    },
    diagram: {
      title: 'Reading a Liquid Meniscus Correctly',
      ascii: '     |       |   <- Wrong (too high!)\n     |  \\_/  |   <-- EYE LEVEL at BOTTOM of curve! [CORRECT]\n     |       |   <- Wrong (too low!)',
      description: 'Water curves downward in glass tubes; read strictly straight across the lowest centre.',
    },
    workedExamples: [
      {
        problem: 'Pick the **best tool** for: *(a) swirling acid during titration, (b) transferring exactly 25.0 cm³ of alkali, (c) crushing solid chalk into powder.*',
        steps: [
          '(a) Slanted neck prevents spills → **conical flask**.',
          '(b) Exact fixed volume → **25 cm³ pipette** (with filler!).',
          '(c) Crushing solids → **mortar and pestle**.',
        ],
        answer: '(a) Conical flask, (b) Pipette, (c) Mortar and pestle.',
      },
    ],
    keyPoints: [
      'Never rely on a beaker for exact volumes — use measuring cylinder, pipette, or burette.',
      'Read meniscus bottom at eye level.',
      'Light Bunsen burners with air-hole closed; heat with crisp blue flame.',
      'Recognise flammable, corrosive, toxic, and irritant hazard diamonds instantly.',
    ],
    topicSummary: 'Proper apparatus selection, meniscus accuracy, and hazard pictogram literacy keep chemistry labs safe and precise.',
    practiceQuestions: [
      {question: 'Name the apparatus best suited to measure out exactly 25.0 cm³ of NaOH solution.', answer: 'A 25 cm³ pipette (using a pipette filler — never mouth!).'},
      {question: 'Why is a wire gauze placed on a tripod stand before heating a glass beaker?', answer: 'It spreads flame heat evenly across the bottom of the beaker, preventing cracking.'},
      {question: 'State the colour and air-hole position of the hot heating flame on a Bunsen burner.', answer: 'Non-luminous roaring blue flame with the air-hole open.'},
      {question: 'Give one example each of a flammable chemical and a corrosive chemical.', answer: 'Flammable: ethanol/petrol/kerosene. Corrosive: concentrated H₂SO₄, HCl, or NaOH.'},
      {question: 'Why is a conical flask preferred over a beaker during titration swirling?', answer: 'Its narrow sloping neck allows vigorous swirling without splashing liquid out.'},
      {question: 'What hazard does the skull-and-crossbones pictogram warn against?', answer: 'Acute toxic / poisonous chemical (harmful or fatal if swallowed, inhaled, or absorbed).'},
    ],
  },
  {
    id: 'jss1-chemistry-t1-s3',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'chemistry',
    order: 4,
    title: 'States of Matter & Particle Model',
    summary: 'Explaining properties of solids, liquids, and gases (shape, volume, compressibility, flow) using particle spacing, forces, and motion.',
    readMinutes: 12,
    notes: [
      '**Solids** = packed tight, vibrate in place! **Liquids** = close, slide past! **Gases** = far apart, zip wildly!',
      'Only **GASES** compress easily because they contain huge empty spaces between particles!',
    ],
    introduction:
      'Why is a stone hard, water runny, and cooking gas squeezable into a steel cylinder? Zoom in a billion times and everything is built of **tiny moving particles** arranged in three classic states: **solid, liquid, and gas**!',
    definitions: [
      {term: 'Solid', meaning: 'Fixed shape AND fixed volume; particles tightly packed in regular rows, **vibrating in place**.'},
      {term: 'Liquid', meaning: 'Fixed volume, takes **container shape**; particles close together, **sliding freely**.'},
      {term: 'Gas', meaning: 'NO fixed shape or volume; particles **far apart**, moving rapidly in all directions; **easily compressed**.'},
      {term: 'Diffusion', meaning: 'Spontaneous spreading of particles from **higher to lower concentration** (fastest in gases!).'},
    ],
    formulas: [
      {label: 'Particle Speed & Force Order', expression: 'Forces: Solid > Liquid > Gas   |   Particle Speed / Space: Gas > Liquid > Solid', notes: 'Heating adds kinetic energy, weakening forces and pushing particles further apart!'},
    ],
    sections: [
      {
        heading: 'Everyday Proof Particles Move (Diffusion)',
        paragraphs: [
          'Perfume sprayed in one corner soon fills the whole classroom; a crystal of purple `KMnO₄` slowly tints a still jar of water! Gas diffusion is far faster than liquid diffusion because gas molecules race fast with few collisions.',
        ],
      },
    ],
    typesList: [
      {name: 'Solids', description: 'Incompressible, definite shape & volume.', example: 'Iron, ice, salt, wood.'},
      {name: 'Liquids', description: 'Flows smoothly, takes bowl shape, incompressible.', example: 'Water, palm oil, milk.'},
      {name: 'Gases', description: 'Fills entire room, very compressible.', example: 'Oxygen, CO₂, air, steam.'},
    ],
    characteristics: [
      'Particles themselves do **NOT expand** when heated — only the **spaces between them** grow!',
      'Both liquids and gases are called **fluids** because they flow.',
      'Solids generally have the highest density (water ice is a famous exception!).',
    ],
    advantages: [
      'Compressing gases packs huge amounts of oxygen/LPG safely inside small portable cylinders.',
    ],
    disadvantages: [
      'Invisible gas leaks diffuse rapidly — always keep room windows ventilated near LPG stoves!',
    ],
    table: {
      title: 'Comparing Solids, Liquids, and Gases',
      headers: ['Property', 'Solid', 'Liquid', 'Gas'],
      rows: [
        ['Shape', 'Fixed', 'Takes container shape', 'Fills container'],
        ['Volume', 'Fixed', 'Fixed', 'Variable (expands)'],
        ['Compressibility', 'Virtually none', 'Virtually none', 'Very easy!'],
        ['Particle Motion', 'Vibrate in place', 'Slide past neighbours', 'Fast random flight'],
      ],
    },
    diagram: {
      title: 'Particle Arrangement in the Three States',
      ascii: '  [SOLID]          [LIQUID]         [GAS]\n   O O O            O  O O          O        O\n   O O O           O O  O               O\n   O O O            O  O           O        O',
      description: 'Spacing expands dramatically from rigid solids to free-flying gases.',
    },
    workedExamples: [
      {
        problem: 'Explain using the **particle model** why you can squeeze a bicycle pump full of **air**, but NOT a sealed syringe full of **water**.',
        steps: [
          '**Air (gas)** has **huge empty gaps** between fast-moving molecules → pushing plunger packs them closer easily.',
          '**Water (liquid)** particles already touch closely → virtually **zero empty space** left to compress.',
        ],
        answer: 'Gas particles sit far apart with large compressible spaces; liquid particles already touch tightly.',
      },
    ],
    keyPoints: [
      'Solids: fixed shape + volume. Liquids: fixed volume only. Gases: neither fixed.',
      'Only gases compress easily due to large inter-particle gaps.',
      'Heating speeds up particle motion without enlarging individual particles.',
      'Diffusion spreads perfume fast through air and dye slowly through water.',
    ],
    topicSummary: 'Particle spacing, attraction, and kinetic motion explain every property of solids, liquids, and gases.',
    practiceQuestions: [
      {question: 'Compare solids, liquids, and gases in terms of shape, volume, and compressibility.', answer: 'Solid: fixed shape/volume, incompressible. Liquid: container shape, fixed volume, incompressible. Gas: fills container, variable volume, easily compressed.'},
      {question: 'Why does perfume smell reach across a room quickly without any wind blowing?', answer: 'Gas diffusion — fast-moving perfume molecules spread randomly from high to low concentration.'},
      {question: 'Which two states of matter are grouped together as "fluids" and why?', answer: 'Liquids and gases, because their particles slide past one another allowing them to flow.'},
      {question: 'State whether the particles themselves grow larger when an iron rod is heated.', answer: 'No — particles keep identical size; they vibrate wider, expanding the spaces between them.'},
      {question: 'Why is LPG cooking gas stored inside cylinders as a compressed liquid/gas under high pressure?', answer: 'Compression squeezes gas particles tightly so large cooking energy fits inside one small portable cylinder.'},
      {question: 'Arrange solid, liquid, and gas from strongest to weakest forces between particles.', answer: 'Solid > Liquid > Gas.'},
    ],
  },
  {
    id: 'jss1-chemistry-t1-s4',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'chemistry',
    order: 5,
    title: 'Changes of State (Melting/Boiling)',
    summary: 'Naming all six phase transitions (melting, freezing, boiling, condensation, sublimation, deposition) and comparing evaporation vs boiling.',
    readMinutes: 12,
    notes: [
      'Adding heat: **Solid → Liquid (melting)** → **Gas (boiling)**! Removing heat: **Gas → Liquid (condensing)** → **Solid (freezing)**!',
      '**Sublimation** skips liquid completely (**camphor, iodine, dry ice**)!',
    ],
    introduction:
      'Watch ice cubes melt in cold juice, puddles vanish in hot noon sun, and morning dew bead on grass leaves! Matter switches states smoothly **without changing its chemical identity** whenever particles gain or lose thermal energy.',
    definitions: [
      {term: 'Melting / Freezing', meaning: '**Melting**: solid → liquid (`0 °C` for pure ice). **Freezing**: liquid → solid (same temperature!).'},
      {term: 'Boiling vs Evaporation', meaning: '**Boiling**: fast throughout liquid at fixed **boiling point (`100 °C` water)**. **Evaporation**: slow surface-only escape at **any temperature below boiling**.'},
      {term: 'Condensation', meaning: 'Gas cooling back into liquid droplets (*dew on glass, clouds → rain*).'},
      {term: 'Sublimation', meaning: 'Direct change **solid → gas** without becoming liquid (**iodine crystals, camphor/mothballs, dry ice**).'},
    ],
    formulas: [
      {label: 'Pure Water Fixed Points (1 atm)', expression: 'Melting / Freezing Point = 0 °C   |   Boiling / Condensation Point = 100 °C', notes: 'Adding impurities (salt) **LOWERS melting point** and **RAISES boiling point**!'},
    ],
    sections: [
      {
        heading: 'Three Factors Speeding Up Evaporation',
        paragraphs: [
          'Wet clothes dry fastest on a **1) Hot sunny day** (more energy), **2) Windy afternoon** (sweeps vapour away), and **3) Spread wide open** (larger exposed surface area)!',
        ],
      },
    ],
    typesList: [
      {name: 'Heat Absorbed (Endothermic)', description: 'Melting, boiling, evaporation, sublimation.', example: 'Breaks particle bonds.'},
      {name: 'Heat Released (Exothermic)', description: 'Freezing, condensation, deposition.', example: 'Forms stronger attractions.'},
    ],
    characteristics: [
      'Pure substances melt and boil at **sharp constant temperatures**.',
      'During melting or boiling, thermometer temperature **pauses flat** while heat breaks attractions.',
      'Sweat evaporation naturally cools human skin!',
    ],
    advantages: [
      'Water cycle uses evaporation & condensation to supply fresh rain continuously.',
    ],
    disadvantages: [
      'Unwanted boiling over or steam burns require pot lids and careful distance.',
    ],
    table: {
      title: 'Evaporation vs Boiling Comparison',
      headers: ['Feature', 'Evaporation', 'Boiling'],
      rows: [
        ['Temperature', 'ANY temp below boiling', 'Fixed boiling point only'],
        ['Location', 'Liquid surface ONLY', 'Throughout entire liquid (bubbles)'],
        ['Speed', 'Slow & quiet', 'Fast & vigorous'],
      ],
    },
    diagram: {
      title: 'Six Phase-Change Transitions Triangle',
      ascii: '     [SOLID]  ---(Melting)--->  [LIQUID]  ---(Boiling/Evap)--->  [GAS]\n        ^     <--(Freezing)---     ^      <---(Condensing)-----     |\n        +----------------<==== Sublimation / Deposition ====>---------+',
      description: 'Every transition is reversible simply by adding or removing heat energy.',
    },
    workedExamples: [
      {
        problem: 'A beaker of liquid boils steadily at **`103 °C`** at sea level instead of `100 °C`. What does this tell you about the water sample?',
        steps: [
          'Pure water boils sharply at **`100 °C`** (1 atm).',
          'Dissolved impurities (**e.g., salt**) elevate the boiling point above `100 °C`.',
        ],
        answer: 'The water is impure (contains dissolved solutes such as salt).',
      },
    ],
    keyPoints: [
      'Pure water melts at `0 °C` and boils at `100 °C`.',
      'Evaporation happens slowly at the surface at any temperature; boiling bubbles throughout at fixed BP.',
      'Sublimation jumps straight Solid ↔ Gas (`camphor, iodine, dry ice`).',
      'Higher temperature, wind, and wide surface area speed drying/evaporation.',
    ],
    topicSummary: 'Heating and cooling shift particle energy across melting, freezing, boiling, evaporation, condensing, and sublimation.',
    practiceQuestions: [
      {question: 'Give three differences between evaporation and boiling.', answer: 'Evaporation: any temperature, surface only, slow (no bubbles). Boiling: fixed boiling point, throughout liquid, rapid with bubbles.'},
      {question: 'Define sublimation and give two everyday examples.', answer: 'Direct solid-to-gas change skipping liquid; e.g., camphor (mothballs), iodine crystals, dry ice (solid CO₂).'},
      {question: 'State the melting point and boiling point of pure water at sea level.', answer: '0 °C and 100 °C.'},
      {question: 'Name the change of state forming morning dew drops on a cold glass of water.', answer: 'Condensation (water vapour → liquid).'},
      {question: 'Why do clothes spread flat in a sunny breeze dry much faster than bunched indoors?', answer: 'Higher temperature, moving wind, and wider exposed surface area all speed up evaporation.'},
      {question: 'How does dissolving salt affect the boiling point of pure water?', answer: 'It raises (elevates) the boiling point above 100 °C.'},
    ],
  },
  {
    id: 'jss1-chemistry-t1-s5',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'chemistry',
    order: 6,
    title: 'Physical vs Chemical Change',
    summary: 'Distinguishing reversible physical changes (no new substance) from chemical changes (new substance, colour/gas/heat/light/precipitate clues).',
    readMinutes: 11,
    notes: [
      '**Physical change**: **NO new substance** forms, easily **reversed** (`melting ice, cutting paper, dissolving salt`)!',
      '**Chemical change**: **NEW substance** forms, **hard/impossible to reverse** (`burning wood, rusting iron, cooking egg`)!',
    ],
    introduction:
      'Tearing a sheet of paper still leaves paper — **physical change**! Lighting that paper with a match turns it into grey ash, smoke, and heat — **chemical change**! Telling them apart is one of Chemistry’s sharpest foundational skills.',
    definitions: [
      {term: 'Physical Change', meaning: 'Change altering size, shape, or state **without producing any new chemical substance**.'},
      {term: 'Chemical Change', meaning: 'Reaction forming **one or more brand-new substances** with different properties.'},
      {term: 'Indicators of Chemical Change', meaning: 'Colour shift, gas bubbles (fizzing), precipitate forming, light/heat release, new smell.'},
    ],
    formulas: [
      {label: 'Classic Chemical Change Example', expression: 'Iron + Oxygen + Water  →  Hydrated Iron(III) Oxide (Rust)', notes: 'Reddish-brown flaky rust cannot simply be wiped back into shiny steel!'},
    ],
    sections: [
      {
        heading: 'Watch the "Dissolving vs Burning" Trap!',
        paragraphs: [
          '**Dissolving sugar or salt in water** is **physical** (evaporate water → white salt returns!). **Burning a candle wax** involves **BOTH**: melting wax = *physical*; burning wick/wax vapour into `CO₂ + H₂O` = *chemical*!',
        ],
      },
    ],
    typesList: [
      {name: 'Physical Changes', description: 'Same substance, reversible.', example: 'Freezing water, bending wire, crushing chalk.'},
      {name: 'Chemical Changes', description: 'New substance, heat/gas/colour clues.', example: 'Frying egg, rusting nail, souring milk, digestion.'},
    ],
    characteristics: [
      'All changes of state (`melt, boil, freeze, sublime`) are strictly **physical changes**.',
      'Mass is **conserved** in both physical and chemical changes inside closed vessels.',
      'Most chemical changes involve noticeable energy changes (hotter or colder).',
    ],
    advantages: [
      'Chemical changes power cooking, digestion, car engines, and cement hardening.',
    ],
    disadvantages: [
      'Unwanted chemical changes cause iron rusting, food spoiling, and paint fading.',
    ],
    table: {
      title: 'Physical Change vs Chemical Change',
      headers: ['Feature', 'Physical Change', 'Chemical Change'],
      rows: [
        ['New Substance?', 'NO', 'YES'],
        ['Reversibility', 'Easily reversed', 'Usually permanent / hard'],
        ['Heat / Light', 'Small change', 'Often large energy release/absorption'],
        ['Examples', 'Ice melting, tearing paper', 'Burning wood, rusting iron, sour milk'],
      ],
    },
    diagram: {
      title: 'Quick Test Question for Any Change',
      ascii: '  [Did a BRAND-NEW substance form?]\n       /                  \\\n     NO                   YES\n  (Physical!)          (Chemical!)',
      description: 'Check chemical identity first — never guess solely by whether something looks dramatic!',
    },
    workedExamples: [
      {
        problem: 'Classify each event: *(a) boiling yam, (b) dissolving salt in water, (c) lighting firewood, (d) magnetising an iron nail.*',
        steps: [
          '(a) Proteins & starches change irreversibly → **Chemical**.',
          '(b) Salt recovers intact by evaporation → **Physical**.',
          '(c) Ash, smoke, heat formed → **Chemical**.',
          '(d) Still pure iron, demagnetisable → **Physical**.',
        ],
        answer: '(a) Chemical, (b) Physical, (c) Chemical, (d) Physical.',
      },
    ],
    keyPoints: [
      'Physical = no new substance, reversible (melting, dissolving, cutting).',
      'Chemical = brand-new substance (burning, rusting, cooking, souring).',
      'Look for fizzing, colour shift, heat/light, precipitate, or new smell.',
      'Changes of state are always physical changes.',
    ],
    topicSummary: 'Checking whether a new substance forms separates reversible physical shifts cleanly from true chemical reactions.',
    practiceQuestions: [
      {question: 'State three key differences between physical and chemical changes.', answer: 'New substance (no vs yes), reversibility (easy vs hard/irreversible), heat/light change (minor vs often major).'},
      {question: 'List four visible clues that a chemical change has taken place.', answer: 'Gas bubbling/effervescence, colour change, precipitate forming, heat/light emission, or new odour.'},
      {question: 'Classify dissolving sugar in tea as physical or chemical and explain why.', answer: 'Physical — no new substance forms; evaporating the water recovers the original sugar crystals.'},
      {question: 'Give three everyday examples of chemical changes in a kitchen.', answer: 'Cooking/frying an egg, burning LPG cooking gas, souring milk, baking bread dough, rusting knives.'},
      {question: 'Explain why a burning candle shows BOTH physical and chemical changes.', answer: 'Wax melting/dripping is physical; wax vapour burning into CO₂, soot, heat, and light is chemical.'},
      {question: 'Is crushing limestone rock into powder physical or chemical?', answer: 'Physical (size shrinks only; chemically it remains limestone CaCO₃).'},
    ],
  },
  {
    id: 'jss1-chemistry-t1-s6',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'chemistry',
    order: 7,
    title: 'Pure Substances vs Mixtures',
    summary: 'Comparing elements, compounds, and mixtures (homogeneous vs heterogeneous), fixed ratios vs variable composition, and separation ease.',
    readMinutes: 12,
    notes: [
      '**Compound** (`H₂O`, `NaCl`): **chemically joined** in a **fixed ratio**, **sharp MP/BP**! **Mixture** (*air, sea water, rice + beans*): **physically blended**, **no fixed ratio**, keeps **individual properties**!',
      'Air is a **MIXTURE** (not a compound)!',
    ],
    introduction:
      'Compare shiny yellow **sulphur powder + iron filings** stirred on paper (**mixture** — pull iron right out with a magnet!) against heating them red-hot into black **iron sulphide** (**compound** — magnet does *nothing*!). That difference unlocks all of Chemistry!',
    definitions: [
      {term: 'Pure Substance', meaning: 'Single **element** or **compound** with **sharp fixed melting & boiling points**.'},
      {term: 'Element', meaning: 'Simplest pure substance made of **one kind of atom only** (`O₂, Fe, Au, C`).'},
      {term: 'Compound', meaning: 'Two or more elements **chemically combined** in a **fixed ratio** (`H₂O, CO₂, NaCl`).'},
      {term: 'Mixture', meaning: 'Two or more substances **physically mixed** in **any proportion**, easily separated physically (*air, brass, soil, blood*).'},
    ],
    formulas: [
      {label: 'Purity Check Shortcut', expression: 'Sharp fixed MP / BP → PURE Substance   |   Melts / boils over a RANGE → MIXTURE!', notes: 'Adding salt lowers ice melting below `0 °C` and raises water boiling above `100 °C`.'},
    ],
    sections: [
      {
        heading: 'Homogeneous vs Heterogeneous Mixtures',
        paragraphs: [
          '**Homogeneous** looks completely uniform (*salt water, air, steel/brass alloys*). **Heterogeneous** shows visible distinct parts (*sand + water, oil + water, fruit salad, granite*).',
        ],
      },
    ],
    typesList: [
      {name: 'Elements', description: 'Cannot be split chemically.', example: 'Gold, copper, oxygen.'},
      {name: 'Compounds', description: 'Fixed formula; brand-new properties.', example: 'Water (H₂O), table salt (NaCl).'},
      {name: 'Mixtures', description: 'Keep original properties; variable ratio.', example: 'Air, sea water, palm wine.'},
    ],
    characteristics: [
      'Sodium explodes in water and chlorine is poisonous — yet the **compound `NaCl`** is harmless table salt!',
      'Mixtures form **without** big heat/light flashes.',
      'Alloys (**brass = Cu + Zn**, **bronze = Cu + Sn**) are **solid mixtures**!',
    ],
    advantages: [
      'Mixtures let us separate useful components (salt from sea, petrol from crude oil) physically.',
    ],
    disadvantages: [
      'Hidden impurities spoil medicines and skew lab experiments dramatically.',
    ],
    table: {
      title: 'Compounds vs Mixtures Comparison',
      headers: ['Feature', 'Compound (e.g., H₂O)', 'Mixture (e.g., Air / Salt Water)'],
      rows: [
        ['How Combined?', 'Chemically bonded', 'Physically blended'],
        ['Ratio / Formula', 'Fixed formula', 'Any variable proportion'],
        ['Properties', 'Totally new properties', 'Keep original properties'],
        ['Separation', 'Chemical methods only', 'Easy physical methods'],
        ['MP / BP', 'Sharp & constant', 'Melts/boils over a range'],
      ],
    },
    diagram: {
      title: 'Classification Tree of Matter',
      ascii: '                [MATTER]\n               /        \\\n         Pure Subs     Mixtures\n         /      \\      /      \\\n    Elements Compounds Homog. Heterog.',
      description: 'Every material around you slots neatly into pure element, compound, or mixture.',
    },
    workedExamples: [
      {
        problem: 'Classify each strictly as **element, compound, or mixture**: *(a) pure distilled water, (b) clean air, (c) copper wire, (d) salty ocean water.*',
        steps: [
          '(a) `H₂O` fixed formula → **Compound**.',
          '(b) `N₂ + O₂ + CO₂ + Ar` physically blended → **Mixture**.',
          '(c) Pure `Cu` atoms → **Element**.',
          '(d) Water + dissolved salts → **Mixture**.',
        ],
        answer: '(a) Compound, (b) Mixture, (c) Element, (d) Mixture.',
      },
    ],
    keyPoints: [
      'Elements = 1 atom type; Compounds = chemically bonded fixed ratio; Mixtures = physically blended.',
      'Sharp MP/BP proves purity; mixtures boil/melt over a range.',
      'Air, sea water, blood, soil, and brass are all mixtures.',
      'Compounds display totally different properties from their parent elements.',
    ],
    topicSummary: 'Chemical bonding, fixed ratios, and sharp melting/boiling points cleanly separate pure substances from mixtures.',
    practiceQuestions: [
      {question: 'State four differences between a compound and a mixture.', answer: 'Bonding (chemical vs physical), composition (fixed vs variable), properties (new vs kept), separation (chemical vs physical), MP/BP (sharp vs range).'},
      {question: 'Explain why clean air is classified as a mixture rather than a compound.', answer: 'Gases (N₂, O₂, CO₂, Ar) are not chemically bonded, vary in proportion by location, keep individual properties, and separate physically.'},
      {question: 'How does melting point tell a chemist if a white crystal sample is pure?', answer: 'Pure substances melt sharply at one exact fixed temperature; impure mixtures melt over a broader lower range.'},
      {question: 'Distinguish between homogeneous and heterogeneous mixtures with one example each.', answer: 'Homogeneous looks uniform throughout (salt water, air); heterogeneous shows distinct visible phases (sand + water, oil + water).'},
      {question: 'Give one example of a solid–solid mixture (alloy).', answer: 'Brass (copper + zinc), bronze (copper + tin), or steel (iron + carbon).'},
      {question: 'Why does a magnet separate iron filings mixed with sulphur, yet fail after they are heated together?', answer: 'Heating forms a new compound (iron sulphide, FeS) with no magnetic iron properties left.'},
    ],
  },
  {
    id: 'jss1-chemistry-t1-s7',
    classLevel: 'JSS1',
    term: 'First Term',
    subject: 'chemistry',
    order: 8,
    title: 'Elements & Common Symbols (1–20)',
    summary: 'Memorising the first 20 elements (H → Ca), atomic numbers, exact chemical symbol rules, and classic Latin-origin symbols (Na, K, Fe, Cu, Au, Ag, Pb).',
    readMinutes: 12,
    notes: [
      '**Chemical Symbol Rule**: **1st letter ALWAYS CAPITAL**, **2nd letter ALWAYS lowercase** (`Na`, `Ca`, `Cl` — **NEVER `NA` or `CL`**)!',
      'Memorise the **first 20 elements** cleanly: **`H, He, Li, Be, B, C, N, O, F, Ne | Na, Mg, Al, Si, P, S, Cl, Ar, K, Ca`**!',
    ],
    introduction:
      'Instead of writing *"potassium permanganate"* every minute, chemists invented a universal **1–2 letter shorthand** understood identically in Lagos, Tokyo, and London! Mastering the **first 20 symbols** makes Chemistry effortless from JSS1 through university.',
    definitions: [
      {term: 'Chemical Symbol', meaning: 'International 1- or 2-letter abbreviation representing one atom of an element.'},
      {term: 'Atomic Number (Z)', meaning: 'Unique ID count of **protons** ordering elements `1 → 118` along the Periodic Table.'},
      {term: 'Latin Symbol', meaning: 'Symbol derived from historical Latin name (`Na` *Natrium*, `K` *Kalium*, `Fe` *Ferrum*, `Cu` *Cuprum*).'},
    ],
    formulas: [
      {label: 'First 20 Elements Chant (1–10 & 11–20)', expression: '1–10: H He Li Be B C N O F Ne   |   11–20: Na Mg Al Si P S Cl Ar K Ca', notes: 'Say them aloud in rhythm twice daily — locked for life in 3 days!'},
    ],
    sections: [
      {
        heading: 'Why Case Matters Huge (`Co` vs `CO`)!',
        paragraphs: [
          '**`Co`** (capital `C`, small `o`) = **Cobalt** (one metal element!). **`CO`** (both CAPITAL) = **Carbon monoxide** (a deadly compound gas!). Always keep second letters strictly lowercase!',
        ],
      },
    ],
    typesList: [
      {name: 'Single-Letter Symbols', description: 'One capital letter.', example: 'H, B, C, N, O, F, P, S, K.'},
      {name: 'Two-Letter Symbols', description: 'Capital + lowercase.', example: 'He, Li, Mg, Al, Cl, Ca.'},
      {name: 'Latin-Origin Symbols', description: 'Famous metals.', example: 'Na (sodium), K (potassium), Fe (iron), Cu (copper), Au (gold), Ag (silver).'},
    ],
    characteristics: [
      'Hydrogen (`Z=1`) is the lightest element; Calcium (`Z=20`) sits in bones/limestone.',
      'Carbon (`C`), Hydrogen (`H`), Oxygen (`O`), Nitrogen (`N`) build almost all living tissues.',
      'Elements are organised into **metals** (left) and **non-metals** (right).',
    ],
    advantages: [
      'One global symbol system allows effortless chemical formulas and equations everywhere.',
    ],
    disadvantages: [
      'Writing `CA` or `NA` loses automatic symbol marks in WAEC/BECE Chemistry.',
    ],
    table: {
      title: 'Essential Latin-Origin Chemical Symbols',
      headers: ['English Name', 'Latin Name', 'Symbol'],
      rows: [
        ['Sodium', 'Natrium', 'Na'],
        ['Potassium', 'Kalium', 'K'],
        ['Iron', 'Ferrum', 'Fe'],
        ['Copper', 'Cuprum', 'Cu'],
        ['Gold / Silver', 'Aurum / Argentum', 'Au / Ag'],
        ['Lead', 'Plumbum', 'Pb'],
      ],
    },
    diagram: {
      title: 'Reading a Periodic Table Element Tile',
      ascii: '       +----------+\n       |  6       |  <- Atomic Number (Z)\n       |    C     |  <- Symbol (Cap + lower!)\n       |  Carbon  |  <- Name\n       +----------+',
      description: 'Every tile packs atomic number, exact symbol, and full element name cleanly.',
    },
    workedExamples: [
      {
        problem: 'Spot and fix the symbol mistake: *"Table salt is `NA CL`, and limestone contains `ca`, `c`, and `o`."*',
        steps: [
          'Capital + lowercase rule: `NA` → **`Na`**, `CL` → **`Cl`** → **`NaCl`**.',
          'First letters always capital: `ca` → **`Ca`**, `c` → **`C`**, `o` → **`O`**.',
        ],
        answer: 'Table salt is NaCl; limestone contains Ca, C, and O.',
      },
    ],
    keyPoints: [
      'Memorise elements 1–20 (`H → Ca`) smoothly in order.',
      '1st letter ALWAYS uppercase, 2nd letter ALWAYS lowercase.',
      'Distinguish `Co` (cobalt element) from `CO` (carbon monoxide gas).',
      'Learn Latin symbols: `Na, K, Fe, Cu, Au, Ag, Pb`.',
    ],
    topicSummary: 'Accurate chemical symbols give every student instant access to the universal language of Chemistry.',
    practiceQuestions: [
      {question: 'Write the exact chemical symbols for: Sodium, Potassium, Magnesium, Chlorine, Calcium.', answer: 'Na, K, Mg, Cl, Ca.'},
      {question: 'Name the elements represented by: Al, Si, P, S, Ar.', answer: 'Aluminium, Silicon, Phosphorus, Sulphur, Argon.'},
      {question: 'Explain the crucial chemical difference between "Co" and "CO".', answer: 'Co is the single element cobalt; CO is the compound carbon monoxide (carbon + oxygen).'},
      {question: 'List the first ten elements of the Periodic Table in order (1–10).', answer: 'Hydrogen (H), Helium (He), Lithium (Li), Beryllium (Be), Boron (B), Carbon (C), Nitrogen (N), Oxygen (O), Fluorine (F), Neon (Ne).'},
      {question: 'Give the Latin-origin symbols for iron, copper, gold, and lead.', answer: 'Fe (iron), Cu (copper), Au (gold), Pb (lead).'},
      {question: 'State the exact capitalisation rule when writing a two-letter element symbol.', answer: 'First letter uppercase (capital), second letter strictly lowercase (small).'},
    ],
  },
];
