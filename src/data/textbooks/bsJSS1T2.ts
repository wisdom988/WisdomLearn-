import type {LessonTopic} from '../../types';

export const BS_JSS1_T2_TOPICS: LessonTopic[] = [
  {
    id: 'jss1-basic-science-t2-s1',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'basic-science',
    order: 3,
    title: 'States of Matter & Properties',
    summary: 'Particle arrangement in solids, liquids, and gases, fixed/variable shape & volume, and phase changes (melting, boiling, condensation, freezing).',
    readMinutes: 11,
    notes: [
      '**Matter** is anything that has **mass and occupies space (volume)**.',
      'Three common states: **Solid, Liquid, Gas** — determined by how tightly **particles** are packed and moving.',
      'Heating adds kinetic energy (**Solid → Liquid → Gas**); cooling removes energy (**Gas → Liquid → Solid**).',
    ],
    introduction:
      'One single substance — pure **water** — shows up in your kitchen as hard **ice cubes** (solid), cool **drinking water** (liquid), and invisible **steam** (gas)! The secret behind all three appearances lies in how tightly its tiny invisible particles stick together.',
    definitions: [
      {term: 'Matter', meaning: 'Anything that possesses **mass** and occupies **space**.'},
      {term: 'Melting / Freezing', meaning: 'Melting: **solid → liquid** on heating; Freezing: **liquid → solid** on cooling.'},
      {term: 'Evaporation vs Boiling', meaning: 'Evaporation occurs slowly at the **surface** at any temp; boiling occurs throughout the liquid at a **fixed temp (100 °C for water)**.'},
    ],
    formulas: [
      {label: 'State Change Triangle', expression: 'SOLID  <--(freeze/melt)-->  LIQUID  <--(condense/boil)-->  GAS', notes: '**Sublimation** skips liquid straight from **solid ↔ gas** (e.g., iodine, camphor).'},
    ],
    sections: [
      {
        heading: 'Explaining Properties Using Particles',
        paragraphs: [
          'In **solids**, particles vibrate tightly in fixed rows — giving fixed shape and hardness. In **liquids**, particles touch yet slide past each other — so liquids flow and match their container’s shape. In **gases**, particles fly far apart rapidly — making gases light and easy to compress into cooking gas cylinders!',
        ],
      },
      {
        heading: 'Why Wet Clothes Dry in Harmattan',
        paragraphs: [
          'During Harmattan, dry wind swiftly sweeps surface water vapour away, speeding **evaporation** even without boiling heat.',
        ],
      },
    ],
    typesList: [
      {name: 'Solid', description: 'Fixed shape & volume; tightly packed; incompressible.', example: 'Stone, ice, wood, iron nail.'},
      {name: 'Liquid', description: 'No fixed shape, fixed volume; flows; incompressible.', example: 'Water, palm oil, milk, kerosene.'},
      {name: 'Gas', description: 'No fixed shape or volume; easily compressed.', example: 'Air, oxygen, cooking gas (LPG), steam.'},
    ],
    characteristics: [
      'Heating speeds up particles and widens spaces between them (**thermal expansion**).',
      'Cooling slows particles so attractions pull them closer (**contraction**).',
      '**Mass stays constant** during every change of state.',
    ],
    advantages: [
      'Understanding state changes explains refrigeration, water cycles, cooking, and safe LPG storage.',
    ],
    disadvantages: [
      'Overheating sealed gas cylinders increases pressure dangerously, risking explosions.',
    ],
    table: {
      title: 'Comparing Solids, Liquids, and Gases',
      headers: ['Property', 'Solid', 'Liquid', 'Gas'],
      rows: [
        ['Shape', 'Fixed', 'Takes container shape', 'Fills whole container'],
        ['Volume', 'Fixed', 'Fixed', 'Not fixed (expands)'],
        ['Particle packing', 'Tightly packed, ordered', 'Close, sliding freely', 'Far apart, random'],
        ['Compressibility', 'Cannot compress', 'Almost incompressible', 'Easily compressed'],
      ],
    },
    diagram: {
      title: 'Particle Model of the Three States',
      ascii:
        '   SOLID              LIQUID              GAS\n' +
        '  [ooo]             .-------.           o       o\n' +
        '  [ooo]            / oo o oo \\             o\n' +
        '  [ooo]           |  o oo o   |        o        o\n' +
        '  Fixed rows       Slide freely        Spread & zoom!',
      description: 'Schematic circles illustrating tightly packed vibrating solids, flowing close liquids, and widely spaced fast gases.',
    },
    workedExamples: [
      {
        problem: 'Explain why you can squeeze a sealed plastic bottle full of air, but cannot squeeze the same bottle filled completely with water.',
        steps: [
          'Air is a gas with wide empty spaces between particles — pushing forces particles closer.',
          'Water is a liquid whose particles are already touching with almost no gaps to squeeze.',
        ],
        answer: 'Gases are compressible due to large particle gaps; liquids have virtually no empty space between particles.',
      },
    ],
    keyPoints: [
      '**Matter** has **mass and volume**.',
      '**Solids**: fixed shape & volume; **Liquids**: fixed volume only; **Gases**: neither fixed.',
      '**Heating** causes melting/boiling; **cooling** causes condensation/freezing.',
      'Only **gases** compress easily because particles sit far apart.',
    ],
    topicSummary: 'Solids, liquids, and gases differ in particle spacing and motion, explaining fixed/changing shapes, flow, and compressibility. Heating and cooling drive reversible changes of state without altering mass.',
    practiceQuestions: [
      {question: 'Define matter and give one non-matter example.', answer: 'Matter has mass and occupies space. Non-matter examples: light, heat, sound, electricity.'},
      {question: 'Why do liquids flow while solids stay rigid?', answer: 'Liquid particles can slide past one another, whereas solid particles are locked tightly in fixed positions.'},
      {question: 'Name the change of state from gas directly to liquid.', answer: 'Condensation.'},
      {question: 'What is sublimation? Give one example.', answer: 'Direct change from solid to gas without becoming liquid first, e.g., iodine or camphor (naphthalene).'},
      {question: 'Give two differences between evaporation and boiling.', answer: 'Evaporation occurs slowly at the surface at any temperature; boiling happens rapidly throughout the liquid at a fixed boiling point.'},
      {question: 'Which state of matter can be compressed easily into gas cylinders, and why?', answer: 'Gas, because its particles have large empty spaces between them.'},
    ],
  },
  {
    id: 'jss1-basic-science-t2-s2',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'basic-science',
    order: 4,
    title: 'Physical vs Chemical Changes',
    summary: 'Separating reversible physical changes (no new substance) from chemical changes (new substance, colour/gas/heat clues, usually irreversible).',
    readMinutes: 11,
    notes: [
      '**Physical change**: **NO new substance** forms — usually **easily reversible** (melting ice, tearing paper, dissolving salt).',
      '**Chemical change**: **NEW substance(s)** form — usually **hard to reverse** (burning wood, rusting iron, cooking egg).',
      'Clues of chemical change: **colour change, gas bubbles, heat/light, smell, precipitate**.',
    ],
    introduction:
      'Compare **melting butter** with **frying an egg**! Cool melted butter and it hardens right back into butter — a **physical change**. Cool a fried egg and it NEVER turns liquid again — a brand-new substance formed through a **chemical change**!',
    definitions: [
      {term: 'Physical Change', meaning: 'Change in **state, shape, or size** without creating any new chemical substance.'},
      {term: 'Chemical Change', meaning: 'Process forming **one or more new substances** with different properties.'},
      {term: 'Rusting', meaning: 'Slow chemical reaction of **iron + oxygen + water** forming reddish-brown iron oxide.'},
    ],
    formulas: [
      {label: 'Classic Test Question', expression: 'Did a NEW substance form?   NO -> Physical   |   YES -> Chemical', notes: 'Always check for **new substances** — not just appearance!'},
    ],
    sections: [
      {
        heading: 'Five Telltale Signs of a Chemical Reaction',
        paragraphs: [
          'Watch for (1) **permanent colour change** (cut apple browning), (2) **bubbles/gas** (vinegar + baking soda), (3) **heat or light given off** (burning candle), (4) **new odour** (spoiled milk), and (5) **solid precipitate** forming from two clear liquids.',
        ],
      },
      {
        heading: 'Physical & Chemical Change in a Burning Candle',
        paragraphs: [
          'A burning candle shows **both**: the **wax melting** and dripping is a **physical change**, while the **wax vapour burning** into CO₂, water, light, and heat is a **chemical change**!',
        ],
      },
    ],
    typesList: [
      {name: 'Physical Changes', description: 'No new substance; energy change small.', example: 'Freezing water, bending wire, grinding pepper.'},
      {name: 'Chemical Changes', description: 'New substance formed; often releases/absorbs heat.', example: 'Baking bread, digesting food, rusting nails.'},
    ],
    characteristics: [
      'Dissolving sugar in water is **physical** (evaporate water to recover sugar).',
      'Total mass is conserved in **both** physical and chemical changes.',
      'Chemical changes rearrange **atoms** into new molecules.',
    ],
    advantages: [
      'Chemical changes power cooking, digestion, medicine making, batteries, and metal extraction.',
    ],
    disadvantages: [
      'Unwanted chemical changes cause rusting, food spoilage, and house fires.',
    ],
    table: {
      title: 'Physical vs Chemical Changes',
      headers: ['Feature', 'Physical Change', 'Chemical Change'],
      rows: [
        ['New substance formed?', 'No', 'Yes'],
        ['Reversibility', 'Usually easily reversed', 'Usually irreversible'],
        ['Heat/light change', 'Small or none', 'Often noticeable (flame, warmth)'],
        ['Examples', 'Melting ice, tearing paper, salt dissolving', 'Burning wood, rusting iron, souring milk'],
      ],
    },
    diagram: {
      title: 'Decision Flowchart: Physical or Chemical?',
      ascii:
        '            [ Observe Change ]\n' +
        '                   |\n' +
        '        Did a NEW substance form?\n' +
        '             /            \\\n' +
        '           NO              YES\n' +
        '           |                |\n' +
        '   PHYSICAL CHANGE   CHEMICAL CHANGE\n' +
        '   (e.g. Melt ice)   (e.g. Burn paper)',
      description: 'Quick yes/no flowchart testing whether a new substance forms to distinguish physical from chemical changes.',
    },
    workedExamples: [
      {
        problem: 'Classify each as physical or chemical: (a) boiling water, (b) frying plantain, (c) crushing chalk into powder, (d) iron gate rusting.',
        steps: [
          '(a) Boiling water stays H₂O (steam) → Physical.',
          '(b) Frying alters starches/sugars irreversibly → Chemical.',
          '(c) Crushing only changes size → Physical.',
          '(d) Rust forms new iron oxide → Chemical.',
        ],
        answer: '(a) Physical; (b) Chemical; (c) Physical; (d) Chemical.',
      },
    ],
    keyPoints: [
      '**Physical**: no new substance, easily reversible (melting, tearing, dissolving).',
      '**Chemical**: new substance formed, usually irreversible (burning, rusting, cooking).',
      'Look for **colour change, gas bubbles, heat/light, smell, or precipitate**.',
      'A burning candle involves **both** types of change.',
    ],
    topicSummary: 'Physical changes alter only state or shape with no new substance created, whereas chemical changes rearrange atoms into new substances with distinct properties and observable clues.',
    practiceQuestions: [
      {question: 'State two differences between physical and chemical changes.', answer: 'Physical forms no new substance and is easily reversible; chemical forms new substance(s) and is usually irreversible.'},
      {question: 'Give three examples of physical changes.', answer: 'Melting ice, dissolving salt in water, tearing paper (or bending wire).'},
      {question: 'Give three examples of chemical changes.', answer: 'Burning firewood, rusting iron nails, cooking an egg (or souring milk).'},
      {question: 'List three signs that show a chemical change has taken place.', answer: 'Gas bubbles, permanent colour change, and heat or light released (also new smell or precipitate).'},
      {question: 'Is dissolving sugar in tea a physical or chemical change? Explain.', answer: 'Physical, because no new substance forms and the sugar can be recovered by evaporating the water.'},
      {question: 'Name the two substances besides iron needed for rusting to occur.', answer: 'Oxygen (from air) and water (moisture).'},
    ],
  },
  {
    id: 'jss1-basic-science-t2-s3',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'basic-science',
    order: 5,
    title: 'Elements, Compounds & Mixtures',
    summary: 'Classifying pure substances (elements & compounds) vs physical mixtures, fixed vs variable ratios, and everyday Nigerian examples.',
    readMinutes: 12,
    notes: [
      '**Element**: pure substance made of **one kind of atom** (e.g. **O₂, Fe, Au, Na**).',
      '**Compound**: two or more elements **chemically joined in a fixed ratio** (e.g. **H₂O, NaCl, CO₂**).',
      '**Mixture**: two or more substances **physically combined** in **any ratio**, keeping their own properties (e.g. **air, sea water, rice + beans**).',
    ],
    introduction:
      'Take **iron filings** and **yellow sulphur powder**: mix them in a dish and a magnet pulls the iron right back out (**mixture**). Heat that same dish until it glows red, and it fuses into a brittle black solid **iron sulphide** that ignores the magnet completely (**compound**)!',
    definitions: [
      {term: 'Element', meaning: 'Simplest pure substance that **cannot be split** chemically into simpler substances.'},
      {term: 'Compound', meaning: 'Pure substance formed by **chemical bonding** of two or more elements in a **fixed ratio**.'},
      {term: 'Mixture', meaning: 'Physical blend of substances **not chemically bonded**, separable by physical methods.'},
    ],
    formulas: [
      {label: 'Common Element Symbols & Compounds', expression: 'O (Oxygen)  |  H₂O (Water)  |  NaCl (Table Salt)  |  CO₂ (Carbon dioxide)', notes: 'Always capitalise the **first letter** of a chemical symbol (e.g. **Fe**, not fe!).'},
    ],
    sections: [
      {
        heading: 'Properties Change Completely in a Compound',
        paragraphs: [
          'Pure **sodium (Na)** explodes in water, and **chlorine (Cl₂)** is a deadly green gas — yet chemically combined as **NaCl (table salt)** they safely season your jollof rice! By contrast, in a **mixture** like **salt water**, both salt and water keep their own properties.',
        ],
      },
      {
        heading: 'Air & Brass Are Famous Mixtures',
        paragraphs: [
          '**Air** is a gaseous mixture (~78% nitrogen, ~21% oxygen, ~1% other gases). **Alloys** like **brass** (copper + zinc) and **bronze** (copper + tin) are solid mixtures made stronger than pure metals.',
        ],
      },
    ],
    typesList: [
      {name: 'Elements (Single atom type)', description: 'Metals (iron, copper, gold) & non-metals (oxygen, carbon).', example: 'Aluminium foil (Al), Oxygen (O₂).'},
      {name: 'Compounds (Chemically bonded)', description: 'Fixed ratio; fixed melting/boiling point.', example: 'Water (H₂O), chalk (CaCO₃), sugar.'},
      {name: 'Mixtures (Physically blended)', description: 'Any proportion; easy physical separation.', example: 'Air, crude oil, soil, garri + water.'},
    ],
    characteristics: [
      'Elements and compounds are **pure substances** with **sharp melting/boiling points**.',
      'Mixtures have **no chemical formula** and melt/boil over a **range of temperatures**.',
      'Compounds need **chemical reactions** (e.g., electrolysis) to split back into elements.',
    ],
    advantages: [
      'Mixing alloys improves metal strength; forming compounds creates medicines, plastics, and salts.',
    ],
    disadvantages: [
      'Unwanted mixtures (impurities in drinking water or fuel) reduce quality and harm health.',
    ],
    table: {
      title: 'Compound vs Mixture Comparison',
      headers: ['Feature', 'Compound', 'Mixture'],
      rows: [
        ['How combined?', 'Chemically bonded', 'Physically blended'],
        ['Composition ratio', 'Fixed (e.g. H₂O always 2:1)', 'Variable (any proportion)'],
        ['Original properties', 'Completely changed', 'Retained by each substance'],
        ['Separation method', 'Chemical reaction / electrolysis', 'Physical (filter, sieve, magnet, boil)'],
        ['Examples', 'Water, NaCl, CO₂', 'Air, sea water, rice & beans'],
      ],
    },
    diagram: {
      title: 'Atomic View: Element, Compound & Mixture',
      ascii:
        '   ELEMENT (O)       COMPOUND (H2O)       MIXTURE (Air)\n' +
        '    o   o   o          o-O-o   o-O-o       o   O   x\n' +
        '    o   o   o          o-O-o   o-O-o       x   o   O\n' +
        '   (1 atom type)     (Bonded, fixed)     (Unbonded blend)',
      description: 'Particle sketches distinguishing uniform single-atom elements, bonded fixed compounds, and unbonded mixed particles.',
    },
    workedExamples: [
      {
        problem: 'Classify each as element, compound, or mixture: (a) gold ring, (b) air, (c) carbon dioxide, (d) salt water.',
        steps: [
          '(a) Pure gold = only Au atoms → Element.',
          '(b) Air contains unbonded N₂, O₂, CO₂, Ar → Mixture.',
          '(c) CO₂ has C and O chemically bonded in 1:2 ratio → Compound.',
          '(d) Salt water is physically mixed NaCl + H₂O → Mixture.',
        ],
        answer: '(a) Element; (b) Mixture; (c) Compound; (d) Mixture.',
      },
    ],
    keyPoints: [
      '**Element**: one type of atom (**Fe, O, Au**).',
      '**Compound**: elements **chemically bonded** in a **fixed ratio** (**H₂O, NaCl**).',
      '**Mixture**: substances **physically mixed** in any ratio (**air, soil, alloys**).',
      'Mixtures keep individual properties; compounds get **brand-new properties**.',
    ],
    topicSummary: 'Matter splits into pure elements (one atom type), pure compounds (chemically bonded fixed ratios), and mixtures (physically blended variable ratios easily separated without reactions).',
    practiceQuestions: [
      {question: 'Define an element and give two examples.', answer: 'A pure substance made of only one kind of atom that cannot be split chemically, e.g., iron (Fe) and oxygen (O₂).'},
      {question: 'State three differences between a compound and a mixture.', answer: 'A compound is chemically bonded, has a fixed ratio, and loses original properties; a mixture is physically blended, has variable ratio, and keeps original properties.'},
      {question: 'Why is air classified as a mixture and not a compound?', answer: 'Its gases (nitrogen, oxygen, CO₂) are not chemically bonded, keep their own properties, and vary slightly in proportion.'},
      {question: 'Give two examples of everyday compounds.', answer: 'Water (H₂O) and common salt (NaCl) (also carbon dioxide CO₂).'},
      {question: 'What is an alloy? Give one example.', answer: 'A solid mixture of two or more metals (or metal + carbon), e.g., brass (copper + zinc) or steel (iron + carbon).'},
      {question: 'Which has a sharp, fixed boiling point: pure water or salty sea water?', answer: 'Pure water (a pure compound); sea water is a mixture and boils over a range above 100 °C.'},
    ],
  },
  {
    id: 'jss1-basic-science-t2-s4',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'basic-science',
    order: 6,
    title: 'Separation Techniques Intro',
    summary: 'Choosing physical methods (sieving, magnetic separation, filtration, evaporation, decantation, distillation) based on particle properties.',
    readMinutes: 12,
    notes: [
      'Every separation method exploits a **physical difference** — **size, magnetism, solubility, density, or boiling point**.',
      '**Insoluble solid + liquid** → **Filtration** (residue + filtrate) or **Decantation**.',
      '**Soluble solid + liquid** → **Evaporation** (recover solid) or **Distillation** (recover pure liquid too!).',
    ],
    introduction:
      'Suppose someone accidentally drops **sand, salt, and iron pins** into one bucket of water! Using clever physical tricks — **magnet → filter → boil** — you can rescue every single ingredient cleanly back into separate jars!',
    definitions: [
      {term: 'Filtration', meaning: 'Pouring a suspension through **filter paper** to catch the insoluble **residue** and let the **filtrate** pass.'},
      {term: 'Evaporation', meaning: 'Heating a solution so the liquid **escapes as vapour**, leaving dissolved solid crystals behind.'},
      {term: 'Distillation', meaning: 'Boiling a liquid and **condensing its pure vapour** back into liquid to separate mixtures.'},
      {term: 'Decantation', meaning: 'Carefully pouring off a clear top liquid after heavier solid settles at the bottom.'},
    ],
    formulas: [
      {label: 'Match Property -> Method', expression: 'Size: Sieve | Magnetic: Magnet | Insoluble: Filter | Boiling Point: Distil', notes: 'Always pick the technique matching the **difference between the components**!'},
    ],
    sections: [
      {
        heading: 'Recovering Pure Drinking Water vs Table Salt',
        paragraphs: [
          'If you only want dry **salt** from sea water, **evaporation** works cheaply — steam simply escapes. If you want **pure distilled water** (like for car batteries or drinking on a ship), use **distillation** with a cooled condenser tube to catch the condensed steam!',
        ],
      },
      {
        heading: 'Separating Two Immiscible Liquids (Oil & Water)',
        paragraphs: [
          'Because cooking oil floats above water without dissolving, a **separating funnel** drains the heavier bottom water layer cleanly while keeping the lighter oil trapped inside.',
        ],
      },
    ],
    typesList: [
      {name: 'Sieving & Winnowing', description: 'Separates dry solids of different size or weight.', example: 'Garri/flour sieving; blowing chaff off rice.'},
      {name: 'Magnetic Separation', description: 'Pulls magnetic iron/steel away from non-magnetic solids.', example: 'Iron filings from sand or sulphur.'},
      {name: 'Filtration & Decantation', description: 'Separates insoluble solids from liquids.', example: 'Muddy water poured through filter paper.'},
      {name: 'Evaporation & Distillation', description: 'Separates dissolved solids or liquids by boiling point.', example: 'Salt from brine; pure water from salt water.'},
    ],
    characteristics: [
      'Purely **physical methods** — no new chemicals created.',
      '**Residue** stays trapped ON the filter paper; **filtrate** passes THROUGH.',
      '**Simple distillation** works best for liquids with very different boiling points.',
    ],
    advantages: [
      'Powers waterworks purification, salt mining, palm oil extraction, and crude oil refining.',
    ],
    disadvantages: [
      'Simple evaporation loses the liquid solvent and can burn heat-sensitive solids like sugar.',
    ],
    table: {
      title: 'Guide to Choosing the Right Separation Method',
      headers: ['Mixture', 'Best Method', 'Property Used'],
      rows: [
        ['Iron filings + sand', 'Magnetic separation', 'Magnetism'],
        ['Stones + garri / flour', 'Sieving', 'Particle size'],
        ['Chalk/sand + water', 'Filtration / decantation', 'Insolubility / size'],
        ['Salt + water (want salt)', 'Evaporation', 'Different boiling points'],
        ['Salt + water (want pure water)', 'Simple distillation', 'Boiling & condensation'],
        ['Palm oil + water', 'Separating funnel', 'Immiscibility & density'],
      ],
    },
    diagram: {
      title: 'Filtration Setup (Sand + Water)',
      ascii:
        '      [ Beaker: muddy water ]\n' +
        '                 |\n' +
        '                 v\n' +
        '           \\ [Filter] /   <-- Sand stays (RESIDUE)\n' +
        '            \\ paper  /\n' +
        '             \\__  __/\n' +
        '                ||\n' +
        '                vv\n' +
        '          [ Clear Water ] <-- Passes through (FILTRATE)',
      description: 'Laboratory filtration funnel trapping solid sand residue on filter paper while clear water filtrate drips below.',
    },
    workedExamples: [
      {
        problem: 'Design a 3-step plan to separate a mixture of iron filings, table salt, and dry sand.',
        steps: [
          '1. Pass a magnet over the dry mixture → removes **iron filings**.',
          '2. Add water to remaining sand + salt (salt dissolves, sand does not) and **filter** → collects **sand** as residue.',
          '3. Gently **evaporate** the salty filtrate → recovers dry **table salt**.',
        ],
        answer: 'Step 1: Magnet (iron); Step 2: Dissolve & filter (sand); Step 3: Evaporate filtrate (salt).',
      },
    ],
    keyPoints: [
      'Match technique to physical difference (**size, magnetism, solubility, boiling point, density**).',
      'Filtration gives **residue** (solid on paper) and **filtrate** (liquid passing through).',
      '**Evaporation** recovers dissolved salt; **distillation** recovers pure liquid too.',
      '**Separating funnel** splits immiscible liquids like oil and water.',
    ],
    topicSummary: 'Separation techniques — sieving, magnetic separation, decantation, filtration, evaporation, distillation, and separating funnels — isolate mixture components cleanly by exploiting physical differences.',
    practiceQuestions: [
      {question: 'Which method separates iron filings from sand?', answer: 'Magnetic separation using a bar magnet.'},
      {question: 'In filtration, define residue and filtrate.', answer: 'Residue is the insoluble solid remaining on the filter paper; filtrate is the clear liquid passing through.'},
      {question: 'How would you obtain pure water from salty sea water?', answer: 'By simple distillation (boiling and condensing the steam).'},
      {question: 'Name the piece of apparatus used to separate kerosene from water.', answer: 'A separating funnel.'},
      {question: 'Why does sieving fail to separate dissolved sugar from water?', answer: 'Dissolved sugar particles are tiny enough to pass right through the sieve pores along with water.'},
      {question: 'What physical property allows winnowing to separate light chaff from rice grains?', answer: 'Difference in weight/density (wind blows lighter chaff away).'},
    ],
  },
  {
    id: 'jss1-basic-science-t2-s5',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'basic-science',
    order: 7,
    title: 'Energy: Forms & Conservation',
    summary: 'Overview of energy forms, converting stored energy into useful work, tracing real-world energy chains, and conserving electricity at home.',
    readMinutes: 11,
    notes: [
      '**Energy** is the **ability to do work**, measured in **joules (J)**.',
      'Common forms: **Chemical, Kinetic, Potential, Heat, Light, Sound, Electrical, Nuclear**.',
      '**Conservation of Energy**: Energy is **never created or destroyed** — only changed from one form to another.',
    ],
    introduction:
      'Every morning your breakfast transfers **chemical energy** into your muscles so you can walk to school (**kinetic**), talk with friends (**sound**), and stay warm (**heat**). Energy never vanishes — it simply changes shape in endless chains!',
    definitions: [
      {term: 'Energy', meaning: 'Capacity to do work or cause physical change (SI unit: **joule, J**).'},
      {term: 'Kinetic Energy', meaning: 'Energy of any **moving object** (wind, flowing river, running child).'},
      {term: 'Potential Energy', meaning: '**Stored energy** due to height, stretched rubber, or chemical bonds.'},
    ],
    formulas: [
      {label: 'Conservation Law', expression: 'Total Input Energy  =  Useful Output  +  Wasted Output', notes: 'Wasted energy usually spreads out into air as **heat or noise**.'},
    ],
    sections: [
      {
        heading: 'Energy Chains Around the Home',
        paragraphs: [
          'A **radio** changes Electrical → Sound (+ heat). A **kerosene lamp** changes Chemical → Light + Heat. A **solar streetlamp** changes Light → Electrical → Chemical (battery) → Light at night!',
        ],
      },
      {
        heading: 'Why Saving Energy Saves Money & Earth',
        paragraphs: [
          'Switching off unused lights/fans, swapping old filament bulbs for **LED bulbs**, and ironing clothes in one batch lowers electricity bills, extends battery life, and cuts generator smoke.',
        ],
      },
    ],
    typesList: [
      {name: 'Mechanical (KE + PE)', description: 'Motion and stored height/elasticity.', example: 'Swinging pendulum; falling waterfall.'},
      {name: 'Chemical Energy', description: 'Locked inside food, fuels, and batteries.', example: 'Yam, petrol, LPG, AA torch cell.'},
      {name: 'Light, Sound & Electrical', description: 'Wave and current energies.', example: 'Sunlight, drumbeat, wall socket power.'},
    ],
    characteristics: [
      'The **Sun** is the primary source of almost all energy on Earth.',
      'Energy flows smoothly through food chains: Sun → Plants → Animals → Humans.',
      'No machine is 100% efficient — friction always wastes some heat.',
    ],
    advantages: [
      'Conserving energy reduces bills, reduces air pollution, and keeps appliances lasting longer.',
    ],
    disadvantages: [
      'Wasting electrical energy strains the national grid and increases carbon emissions.',
    ],
    table: {
      title: 'Common Energy Conversions',
      headers: ['Device / Process', 'From (Input)', 'To (Main Output)'],
      rows: [
        ['Green leaf (photosynthesis)', 'Light (Sun)', 'Chemical (food)'],
        ['Battery torch', 'Chemical', 'Electrical → Light (+ heat)'],
        ['Blender', 'Electrical', 'Kinetic (+ sound/heat)'],
        ['Gas stove', 'Chemical', 'Heat (+ light)'],
        ['Talking drum', 'Kinetic (hitting)', 'Sound'],
      ],
    },
    diagram: {
      title: 'Energy Flow From the Sun to a Student Running',
      ascii:
        '  [ SUN ] --(Light)--> [ MAIZE PLANT ] --(Chemical)--> [ STUDENT ] --(Kinetic)\n' +
        '                          (Photosynthesis)                (Food)     (+ Heat!)',
      description: 'Food-to-motion energy chain tracing sunlight captured by plants into muscular kinetic energy.',
    },
    workedExamples: [
      {
        problem: 'A phone charger uses 100 J of electrical energy; 85 J charges the battery and the rest warms the adapter. How much energy becomes wasted heat?',
        steps: [
          'By conservation: Input = Useful + Wasted.',
          '100 J = 85 J + Wasted heat.',
          'Wasted heat = 100 − 85 = 15 J.',
        ],
        answer: '15 J is wasted as heat.',
      },
    ],
    keyPoints: [
      'Energy is measured in **joules (J)** and **never created or destroyed**.',
      'The **Sun** drives food chains, wind, rain, and solar electricity.',
      'Trace chains carefully: Input → Intermediate → Useful + Wasted output.',
      'Switching to **LEDs** and unplugging idle devices saves energy.',
    ],
    topicSummary: 'Energy powers every change across mechanical, chemical, thermal, light, sound, and electrical forms. Because energy is conserved, saving energy focuses on reducing wasteful heat and using clean efficient appliances.',
    practiceQuestions: [
      {question: 'State the law of conservation of energy.', answer: 'Energy cannot be created or destroyed; it can only be converted from one form to another.'},
      {question: 'Name the ultimate source of most energy on Earth.', answer: 'The Sun.'},
      {question: 'Give the main energy conversion in (a) solar panel, (b) ceiling fan.', answer: '(a) Light → Electrical; (b) Electrical → Kinetic (+ sound/heat).'},
      {question: 'If 200 J enters a bulb and 160 J becomes heat, how much becomes light?', answer: '200 − 160 = 40 J.'},
      {question: 'Suggest two practical ways to conserve electricity at home.', answer: 'Switch off lights/fans when leaving a room and use energy-saving LED bulbs.'},
      {question: 'Give two examples of chemical energy stores.', answer: 'Food (e.g., rice/yam) and fuels/batteries (e.g., petrol, cooking gas, dry cell).'},
    ],
  },
  {
    id: 'jss1-basic-science-t2-s6',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'basic-science',
    order: 8,
    title: 'Renewable vs Non-Renewable Energy',
    summary: 'Comparing replenishable clean sources (solar, hydro, wind, biomass) with finite fossil fuels (crude oil, gas, coal) in Nigeria’s energy mix.',
    readMinutes: 11,
    notes: [
      '**Renewable energy** comes from natural sources that **replenish quickly and never run out** (solar, hydro, wind, biomass).',
      '**Non-renewable energy** exists in **limited underground stores** taking millions of years to form (crude oil, natural gas, coal).',
      'Nigeria uses both — **Kainji/Shiroro hydro & rooftop solar** alongside **oil & natural gas**.',
    ],
    introduction:
      'Nigeria sits blessed with blazing tropical **sunshine**, mighty rivers like the **Niger**, and vast **crude oil** reserves. Choosing wisely between **renewable** and **non-renewable** energy determines our air quality, electricity reliability, and climate future!',
    definitions: [
      {term: 'Renewable Energy', meaning: 'Energy source **naturally replenished** on a human timescale (e.g. Sun, flowing water, wind).'},
      {term: 'Non-Renewable Energy', meaning: 'Finite energy source that **cannot be quickly replaced** once used up (e.g. petrol, coal, gas).'},
      {term: 'Fossil Fuel', meaning: 'Carbon-rich fuel (**coal, oil, natural gas**) formed from ancient dead plants/animals over millions of years.'},
    ],
    formulas: [
      {label: 'Clean Sustainability Rule', expression: 'Renewable = Replenished + Low Smoke  |  Fossil = Finite + High CO₂', notes: 'Switching to solar mini-grids cuts **diesel generator fumes & noise** across Nigeria!'},
    ],
    sections: [
      {
        heading: 'Nigeria’s Renewable Opportunities',
        paragraphs: [
          'Northern states receive strong year-round sunshine ideal for **solar farms and solar boreholes**. Coastal/highland zones tap **wind**, rural farms convert animal waste into **biogas**, and **Kainji, Jebba, and Shiroro dams** generate clean **hydroelectricity**.',
        ],
      },
      {
        heading: 'Why Fossil Fuels Cannot Last Forever',
        paragraphs: [
          'Every litre of petrol burnt releases carbon dioxide stored underground for millions of years — warming the planet and shrinking remaining oil/coal reserves faster than Earth can ever rebuild them.',
        ],
      },
    ],
    typesList: [
      {name: 'Solar & Wind (Renewable)', description: 'Clean, silent energy from sunlight and moving air.', example: 'Solar streetlamps, home inverter panels.'},
      {name: 'Hydro & Biomass (Renewable)', description: 'Energy from falling river water and organic waste.', example: 'Kainji Dam; cooking biogas.'},
      {name: 'Crude Oil, Gas & Coal (Non-Renewable)', description: 'Fossil fuels powering cars, stoves, and gas turbines.', example: 'Petrol, diesel, LPG, Egbin gas plant.'},
    ],
    characteristics: [
      'Renewables cut **greenhouse gases** and never run out.',
      'Some renewables depend on weather (clouds/calm wind) → solved with **batteries**.',
      'Fossil fuels pack **high energy density** but pollute heavily when burnt.',
    ],
    advantages: [
      'Solar/hydro provide clean, quiet electricity with low running costs after installation.',
    ],
    disadvantages: [
      'Solar panels have high upfront purchase cost; fossil fuels cause air pollution, oil spills, and climate change.',
    ],
    table: {
      title: 'Renewable vs Non-Renewable Energy Sources',
      headers: ['Feature', 'Renewable Sources', 'Non-Renewable Sources'],
      rows: [
        ['Will it run out?', 'No (replenishes naturally)', 'Yes (finite reserves)'],
        ['Air pollution / CO₂', 'Very low or zero', 'High (smoke & greenhouse gases)'],
        ['Examples', 'Solar, hydro, wind, biomass', 'Crude oil, coal, natural gas, uranium'],
        ['Main challenge', 'Weather-dependent; setup cost', 'Pollution, spills, depletion'],
      ],
    },
    diagram: {
      title: 'Energy Sources Tree',
      ascii:
        '                   ENERGY SOURCES\n' +
        '                          |\n' +
        '          +---------------+---------------+\n' +
        '          |                               |\n' +
        '      RENEWABLE                     NON-RENEWABLE\n' +
        '   (Never runs out)                (Limited/finite)\n' +
        '  - Solar    - Hydro              - Crude oil (petrol)\n' +
        '  - Wind     - Biomass            - Natural gas   - Coal',
      description: 'Classification diagram contrasting renewable clean energy sources against finite non-renewable fossil fuels.',
    },
    workedExamples: [
      {
        problem: 'A rural Nigerian clinic replaces its noisy diesel generator with solar panels and lithium batteries. List two benefits and one challenge.',
        steps: [
          'Benefits: zero toxic exhaust smoke/noise, no daily fuel cost, renewable sunshine.',
          'Challenge: high initial cost of buying panels/batteries (or cloudy rainy seasons needing backup).',
        ],
        answer: 'Benefits: clean quiet air and free sunlight fuel. Challenge: high upfront setup cost.',
      },
    ],
    keyPoints: [
      '**Renewable**: solar, hydro, wind, biomass (**replenished, low pollution**).',
      '**Non-renewable**: oil, gas, coal (**finite, high CO₂ smoke**).',
      'Nigeria generates clean hydroelectricity at **Kainji, Jebba, and Shiroro**.',
      'Batteries store daytime solar energy for **night-time** use.',
    ],
    topicSummary: 'Renewable sources (solar, hydro, wind, biomass) replenish naturally with minimal pollution, whereas finite fossil fuels (oil, coal, natural gas) release greenhouse gases and will eventually run out.',
    practiceQuestions: [
      {question: 'Define renewable energy and name three examples.', answer: 'Energy from natural sources replenished rapidly that will not run out, e.g., solar, hydro, and wind (or biomass).'},
      {question: 'Name three non-renewable fossil fuels.', answer: 'Crude oil (petroleum), natural gas, and coal.'},
      {question: 'State two environmental problems caused by burning fossil fuels.', answer: 'Air pollution (smoke causing respiratory illness) and greenhouse gas emissions causing climate change.'},
      {question: 'Why are batteries often paired with home solar panels?', answer: 'To store excess electrical energy generated during sunny daytime for use at night or during cloudy weather.'},
      {question: 'Name one major hydroelectric dam in Nigeria.', answer: 'Kainji Dam (also Shiroro or Jebba Dam).'},
      {question: 'Give one advantage of renewable energy over diesel generators.', answer: 'Produces no noisy fumes/smoke and requires no recurring fuel purchases.'},
    ],
  },
  {
    id: 'jss1-basic-science-t2-s7',
    classLevel: 'JSS1',
    term: 'Second Term',
    subject: 'basic-science',
    order: 9,
    title: 'Forces: Contact & Non-Contact',
    summary: 'Reviewing push/pull forces, contact forces (friction, tension, upthrust) vs field forces (gravity, magnetism, electrostatics), and simple weight calculation.',
    readMinutes: 11,
    notes: [
      'A **force** is a **push or pull** (SI unit: **newton, N**) measured with a **spring balance**.',
      '**Contact forces**: require physical touch (**friction, tension, push, upthrust**).',
      '**Non-contact forces**: act across space (**gravity, magnetic force, electrostatic force**).',
    ],
    introduction:
      'From a canoe floating on the River Niger (**upthrust**) to a magnet snapping onto a fridge door (**magnetic force**) and mangoes dropping to the soil (**gravity**), invisible and visible forces constantly shape every movement around us.',
    definitions: [
      {term: 'Force', meaning: 'A push or pull that alters **motion, speed, direction, or shape** (unit: **N**).'},
      {term: 'Upthrust', meaning: 'Upward **contact force** exerted by water/air helping boats and balloons float.'},
      {term: 'Gravity', meaning: 'Non-contact pull exerted by Earth toward its **centre**, giving objects **weight**.'},
    ],
    formulas: [
      {label: 'Weight From Mass', expression: 'Weight (N) = mass (kg) × 10 N/kg', notes: 'Mass (kg) stays the **same on Earth and Moon**, while weight (N) changes with gravity!'},
    ],
    sections: [
      {
        heading: 'How to Spot Electrostatic Force at Home',
        paragraphs: [
          'Rub a plastic ruler briskly on dry hair, then hover it just above tiny bits of paper — the paper jumps upward **without touching**! That non-contact pull is **electrostatic force** caused by tiny electric charges.',
        ],
      },
      {
        heading: 'Balancing Forces Keeps Objects Safe',
        paragraphs: [
          'When upward force equals downward weight (a parked car, a floating wooden raft), forces are **balanced** and motion does not change. When one side is stronger, acceleration happens.',
        ],
      },
    ],
    typesList: [
      {name: 'Friction & Tension (Contact)', description: 'Surface grip and rope pull.', example: 'Tyre grip; drawing well water.'},
      {name: 'Upthrust (Contact)', description: 'Fluid lift pushing upward on immersed bodies.', example: 'Boat floating on Lagos Lagoon.'},
      {name: 'Gravity & Magnetism (Non-Contact)', description: 'Distance fields pulling objects without touch.', example: 'Falling rain; compass needle.'},
    ],
    characteristics: [
      'Forces have **size (N)** and **direction**.',
      'Spring balance measures **force/weight (N)**; beam balance measures **mass (kg)**.',
      'Non-contact forces get **weaker** as distance increases.',
    ],
    advantages: [
      'Gravity keeps our atmosphere, oceans, and bodies firmly on Earth; friction enables safe walking and braking.',
    ],
    disadvantages: [
      'Too much friction causes machine wear; heavy loads without support collapse under gravity.',
    ],
    table: {
      title: 'Quick Classification of Everyday Forces',
      headers: ['Example', 'Force Name', 'Contact or Non-Contact?'],
      rows: [
        ['Rubbed comb lifting paper bits', 'Electrostatic', 'Non-contact'],
        ['Mango falling from branch', 'Gravitational', 'Non-contact'],
        ['Compass pointing North', 'Magnetic', 'Non-contact'],
        ['Bicycle brakes stopping tyre', 'Friction', 'Contact'],
        ['Boat floating on river', 'Upthrust', 'Contact'],
      ],
    },
    diagram: {
      title: 'Forces Acting on a Floating Boat',
      ascii:
        '            ^  Upthrust (Water pushes UP — Contact)\n' +
        '            |\n' +
        '     ~~~~~~~[__BOAT__]~~~~~~~\n' +
        '            |\n' +
        '            v  Weight / Gravity (Earth pulls DOWN — Non-contact)',
      description: 'Force diagram showing upward contact upthrust balancing downward non-contact gravitational weight on a floating boat.',
    },
    workedExamples: [
      {
        problem: 'A school bag has mass 6 kg. Calculate its weight on Earth (g = 10 N/kg) and state what happens to its mass on the Moon.',
        steps: [
          'Weight on Earth: W = m × g = 6 × 10 = 60 N.',
          'Mass measures amount of matter — unchanged by location!',
        ],
        answer: 'Weight on Earth = 60 N; mass on the Moon remains **6 kg** (though weight drops to ~10 N).',
      },
    ],
    keyPoints: [
      'Force = push/pull in **newtons (N)** measured by **spring balance**.',
      '**Contact**: friction, tension, push, upthrust.',
      '**Non-contact**: gravity, magnetism, electrostatic force.',
      '**Weight (N) = mass (kg) × 10**; mass never changes on the Moon.',
    ],
    topicSummary: 'Forces are pushes or pulls measured in newtons, grouped into contact forces (friction, tension, upthrust) and non-contact field forces (gravity, magnetism, electrostatics). Weight depends on gravity, while mass stays constant.',
    practiceQuestions: [
      {question: 'Name the three non-contact forces.', answer: 'Gravitational force, magnetic force, and electrostatic force.'},
      {question: 'State the difference between mass and weight.', answer: 'Mass is the amount of matter (kg, constant everywhere); weight is the gravitational pull on an object (N, changes with gravity).'},
      {question: 'Find the weight of an 8 kg yam tuber on Earth (g = 10 N/kg).', answer: 'W = 8 × 10 = 80 N.'},
      {question: 'What upward contact force allows a wooden canoe to float on water?', answer: 'Upthrust.'},
      {question: 'Which instrument measures force directly in newtons?', answer: 'A spring balance (forcemeter).'},
      {question: 'Give one simple demonstration of electrostatic force.', answer: 'Rubbing a plastic ruler/comb on dry hair so it attracts tiny pieces of dry paper across an air gap.'},
    ],
  },
];
