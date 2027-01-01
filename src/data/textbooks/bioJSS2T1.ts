import type {LessonTopic} from '../../types';

export const BIO_JSS2_T1_TOPICS: LessonTopic[] = [
  {
    id: 'jss2-biology-t1-s1',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'biology',
    order: 2,
    title: 'Microorganisms & Microscopy',
    summary: 'Five major groups of microbes (bacteria, viruses, fungi, protozoa, algae), beneficial vs harmful roles, parts of a light microscope, and total magnification.',
    readMinutes: 12,
    notes: [
      '**Microorganisms (microbes)** are living/acellular agents too small for the naked eye — viewed using a **microscope**.',
      'Groups: **Bacteria, Viruses, Fungi (yeast/moulds), Protozoa (*Plasmodium*), Microscopic Algae**.',
      '**Total Magnification = Eyepiece lens × Objective lens** (e.g. `10× × 40× = 400×`).',
    ],
    introduction:
      'A single drop of pond water teems with thousands of swimming microscopic creatures — and inside your gut, helpful bacteria digest food and make vitamins! **Microscopy** opens this invisible universe right on your lab bench.',
    definitions: [
      {term: 'Microorganism', meaning: 'Tiny organism visible **only under a microscope** (bacteria, protozoa, microscopic fungi/algae).'},
      {term: 'Pathogen', meaning: 'Disease-causing microbe (e.g. *Vibrio cholerae* → cholera, *Plasmodium* → malaria).'},
      {term: 'Total Magnification', meaning: 'Product of **eyepiece power × objective power**.'},
    ],
    formulas: [
      {label: 'Microscope Magnification', expression: 'Total Mag = Eyepiece Mag × Objective Mag', notes: 'Always focus first with **LOW power objective** using coarse knob, then switch to **HIGH power** using **FINE knob only**!'},
    ],
    sections: [
      {
        heading: 'Helpful Microbes vs Harmful Pathogens',
        paragraphs: [
          'Not all germs are enemies! **Yeast** ferments dough/brews; **bacteria** turn milk into yoghurt, fix nitrogen in bean roots (*Rhizobium*), and decompose dead waste into soil humus. Harmful pathogens cause **malaria, typhoid, HIV/AIDS, tuberculosis, and ringworm**.',
        ],
      },
      {
        heading: 'Handling a Light Microscope Safely',
        paragraphs: [
          'Carry with **two hands** (one on arm, one under base). Adjust the **mirror/lamp and iris diaphragm** for bright clear contrast, and never lower the objective lens blindly onto the glass slide!',
        ],
      },
    ],
    typesList: [
      {name: 'Bacteria', description: 'Single-celled prokaryotes (spheres, rods, spirals).', example: 'Typhoid, TB; yoghurt & soil nitrogen fixing.'},
      {name: 'Viruses', description: 'Smallest non-cellular parasites — multiply inside host cells only.', example: 'Flu, HIV, measles, COVID-19.'},
      {name: 'Fungi & Protozoa', description: 'Yeasts/moulds & animal-like single cells.', example: 'Ringworm (fungus); *Plasmodium*/Amoeba (protozoa).'},
    ],
    characteristics: [
      'Most microbes reproduce rapidly by **binary fission** or spores.',
      '**Viruses** sit between living and non-living (need host cells to replicate).',
      'Always record magnification beside biological drawings (e.g. `×400`).',
    ],
    advantages: [
      'Essential in bread baking, antibiotics (penicillin), sewage breakdown, and soil fertility.',
    ],
    disadvantages: [
      'Pathogens cause deadly human, crop, and livestock diseases plus food spoilage.',
    ],
    table: {
      title: 'Five Microbe Groups at a Glance',
      headers: ['Group', 'Cell Type', 'Helpful Example', 'Harmful Disease'],
      rows: [
        ['Bacteria', 'Prokaryotic (no true nucleus)', 'Yoghurt, *Rhizobium*', 'Cholera, typhoid, TB'],
        ['Viruses', 'Acellular (protein + DNA/RNA)', 'Vaccines (weakened)', 'Measles, HIV, polio'],
        ['Fungi', 'Eukaryotic (cell wall)', 'Yeast (bread), penicillin', 'Ringworm, athlete’s foot'],
        ['Protozoa', 'Single eukaryotic cell', 'Pond food web base', 'Malaria, amoebic dysentery'],
        ['Algae', 'Photosynthetic eukaryotes', 'Produce ocean O₂', 'Toxic algal blooms'],
      ],
    },
    diagram: {
      title: 'Parts of a Compound Light Microscope',
      ascii:
        '       [ Eyepiece (10×) ]\n' +
        '              ||\n' +
        '         [ Body Tube ]----(Coarse/Fine knobs)\n' +
        '         [ Objectives: 4×, 10×, 40× ]\n' +
        '      =====[ Stage & Clips ]=====  <-- Glass slide\n' +
        '          ( Mirror / Lamp )\n' +
        '         [   Heavy Base   ]',
      description: 'Vertical schematic marking eyepiece, focus knobs, revolving objectives, stage with clips, light source, and base.',
    },
    workedExamples: [
      {
        problem: 'A student views an onion cell using a 10× eyepiece and a 40× objective lens. Calculate total magnification.',
        steps: [
          'Formula: Total Mag = Eyepiece × Objective.',
          '10 × 40 = 400×.',
        ],
        answer: 'Total magnification = **×400**.',
      },
    ],
    keyPoints: [
      'Groups: **Bacteria, Viruses, Fungi, Protozoa, Algae**.',
      '**Total Mag = Eyepiece × Objective**.',
      'Use **fine adjustment knob** on high power to avoid cracking slides.',
      'Many microbes help (**baking, decay, nitrogen fixing, antibiotics**).',
    ],
    topicSummary: 'Microorganisms span beneficial decomposers, fermenters, and nitrogen-fixers alongside harmful pathogens; compound light microscopes reveal them cleanly using eyepiece × objective magnification.',
    practiceQuestions: [
      {question: 'Name the five major groups of microorganisms.', answer: 'Bacteria, viruses, fungi, protozoa, and microscopic algae.'},
      {question: 'Calculate total magnification with a 15× eyepiece and 40× objective.', answer: '15 × 40 = 600×.'},
      {question: 'Give two beneficial uses of microorganisms.', answer: 'Bread baking (yeast) and making yoghurt/antibiotics/decomposing waste.'},
      {question: 'Why are viruses different from bacteria?', answer: 'Viruses are non-cellular and can only multiply inside a living host cell.'},
      {question: 'Which focus knob should you use with the high-power objective?', answer: 'The fine adjustment knob only (to prevent crushing the slide).'},
      {question: 'Name the protozoan that causes malaria.', answer: 'Plasmodium.'},
    ],
  },
  {
    id: 'jss2-biology-t1-s2',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'biology',
    order: 3,
    title: 'Diffusion & Osmosis Lab',
    summary: 'Comparing diffusion of gases/solutes with osmosis of water across semi-permeable membranes, turgor vs plasmolysis, and classic yam/Visking tube labs.',
    readMinutes: 12,
    notes: [
      '**Diffusion**: net movement of **any particles** from **HIGH → LOW concentration** (no membrane required!).',
      '**Osmosis**: special movement of **WATER molecules** from **dilute (high water potential) → concentrated solution** through a **partially permeable membrane**.',
      'Plant cells in pure water become **turgid**; in strong salt water they shrink (**plasmolysed/flaccid**).',
    ],
    introduction:
      'Spray perfume in one corner of a classroom and seconds later the back row smells it (**diffusion**). Soak raw yam strips in strong salt water and they go limp and floppy (**osmosis**)! Both passive processes power every cell alive — using zero ATP energy!',
    definitions: [
      {term: 'Diffusion', meaning: 'Spreading of particles down a concentration gradient (**high → low**).'},
      {term: 'Osmosis', meaning: 'Net diffusion of **water** across a **selectively permeable membrane** from dilute to concentrated solution.'},
      {term: 'Turgidity / Plasmolysis', meaning: '**Turgid** = firm swollen plant cell in pure water; **Plasmolysed** = shrunk membrane pulled away in strong salt/sugar.'},
    ],
    formulas: [
      {label: 'Osmosis Direction Rule', expression: 'Water moves:  Weak/Dilute Solution  --->  Strong/Concentrated Solution', notes: 'Water always chases the **higher solute (salt/sugar) concentration**!'},
    ],
    sections: [
      {
        heading: 'Classic Yam Strip Osmosis Experiment',
        paragraphs: [
          'Cut two equal raw yam strips (**5 cm** each). Place Strip A in **pure water** and Strip B in **concentrated salt solution** for 30 minutes. Strip A grows **longer, stiffer, and heavier** (water entered!). Strip B becomes **shorter, softer, and lighter** (water exited by osmosis!).',
        ],
      },
      {
        heading: 'Why Red Blood Cells Burst (Haemolysis) in Pure Water',
        paragraphs: [
          'Animal cells have **NO rigid cell wall**! In pure water, excess water rushes in by osmosis until red blood cells swell and burst. Plant cells stay safe because their tough **cellulose cell wall** holds firm (**turgor** keeps leaves upright!).',
        ],
      },
    ],
    typesList: [
      {name: 'Diffusion (Gas/Liquid)', description: 'Perfume in air; O₂ entering lungs; CO₂ entering leaves.', example: 'KMnO₄ crystal colouring still water.'},
      {name: 'Osmosis (Water Only)', description: 'Root hairs absorbing soil water; kidney reabsorption.', example: 'Raisins swelling in clean water.'},
    ],
    characteristics: [
      'Both are **passive** (require **no ATP energy**).',
      'Faster at **higher temperatures**, steeper gradients, and larger surface areas.',
      'Osmosis strictly requires a **partially/selectively permeable membrane**.',
    ],
    advantages: [
      'Roots drink soil water and non-woody stems stand upright using osmotic turgor.',
    ],
    disadvantages: [
      'Too much fertiliser around crop roots pulls water OUT by osmosis, killing plants (*wilting*).',
    ],
    table: {
      title: 'Diffusion vs Osmosis Comparison',
      headers: ['Feature', 'Diffusion', 'Osmosis'],
      rows: [
        ['Molecules moving', 'Any gas, liquid, or solute', '**Water molecules ONLY**'],
        ['Needs membrane?', 'No', '**Yes** (selectively permeable)'],
        ['Direction', 'High → Low concentration', 'Dilute → Concentrated solution'],
        ['Energy (ATP)?', 'Passive (no energy)', 'Passive (no energy)'],
        ['Example', 'Scent spreading in a room', 'Yam strip swelling in pure water'],
      ],
    },
    diagram: {
      title: 'Yam Strip Osmosis Lab Result',
      ascii:
        '   Pure Water (Dilute)           Strong Salt (Concentrated)\n' +
        '   [ === Strip A === ]           [ == Strip B == ]\n' +
        '    Water ENTERS cells ->        Water EXITS cells ->\n' +
        '    FIRM, TURGID, LONGER         SOFT, FLACCID, SHORTER',
      description: 'Side-by-side comparison showing water entering yam cells in pure water (turgid) versus exiting in concentrated brine (flaccid).',
    },
    workedExamples: [
      {
        problem: 'A potato strip of length 4.0 cm sits in concentrated sugar syrup for 40 minutes. Predict its new length and texture.',
        steps: [
          'Sugar syrup has lower water concentration than cell sap.',
          'Water leaves potato cells into the syrup by osmosis.',
        ],
        answer: 'Length **< 4.0 cm** (shorter) and **soft/flexible (flaccid)**.',
      },
    ],
    keyPoints: [
      '**Diffusion**: any particle, high → low, no membrane needed.',
      '**Osmosis**: **water only**, through **selectively permeable membrane**, dilute → concentrated.',
      'Pure water makes plant cells **turgid**; strong salt makes them **plasmolysed/flaccid**.',
      'Animal cells **burst** in pure water because they lack a **cell wall**.',
    ],
    topicSummary: 'Diffusion moves any particles down concentration gradients, while osmosis moves water selectively across membranes from dilute to concentrated solutions, driving root uptake and plant turgor.',
    practiceQuestions: [
      {question: 'Define osmosis.', answer: 'Net movement of water molecules from a dilute solution to a more concentrated solution through a selectively permeable membrane.'},
      {question: 'State two differences between diffusion and osmosis.', answer: 'Diffusion moves any particles and needs no membrane; osmosis moves water only and requires a selectively permeable membrane.'},
      {question: 'What happens to a raw yam strip soaked in pure water for 30 minutes?', answer: 'It absorbs water by osmosis and becomes longer, heavier, and turgid (firm).'},
      {question: 'Why do plants wilt on very hot dry days?', answer: 'Cells lose water faster than roots absorb it, causing loss of turgor pressure.'},
      {question: 'Why do plant cells not burst in pure water unlike red blood cells?', answer: 'Plant cells possess a strong rigid cellulose cell wall resisting over-expansion.'},
      {question: 'Give one everyday example of diffusion.', answer: 'Perfume scent spreading across a classroom (or tea colour spreading from a teabag).'},
    ],
  },
  {
    id: 'jss2-biology-t1-s3',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'biology',
    order: 4,
    title: 'Photosynthesis Factors & Test',
    summary: 'Word/symbol equation for photosynthesis, limiting factors (light, CO₂, water, chlorophyll, temp), and the iodine leaf test for starch step by step.',
    readMinutes: 12,
    notes: [
      '**Photosynthesis** turns **CO₂ + H₂O** into **glucose + O₂** using **sunlight + chlorophyll** inside **chloroplasts**.',
      'Excess glucose is stored immediately as insoluble **starch** — tested with **iodine solution (blue-black = starch present!)**.',
      'Key leaf test step: **boil in ethanol (water bath, flame OFF!)** to remove green **chlorophyll**.',
    ],
    introduction:
      'Every bite of rice, yam, mango, and even the oxygen inside your next breath originated inside a humble green leaf running **photosynthesis**! Let us master its exact equation, factors, and the famous **starch test**.',
    definitions: [
      {term: 'Photosynthesis', meaning: 'Process by which green plants make **organic food (glucose)** from **CO₂ and water** using **sunlight trapped by chlorophyll**.'},
      {term: 'Destarching', meaning: 'Keeping a potted plant in **total darkness for 24–48 h** so leaves use up old starch before testing.'},
      {term: 'Limiting Factor', meaning: 'The factor in **shortest supply** that slows down photosynthesis.'},
    ],
    formulas: [
      {label: 'Word Equation', expression: 'Carbon dioxide + Water  --(Light & Chlorophyll)-->  Glucose + Oxygen', notes: 'Balanced symbol: **6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂**.'},
    ],
    sections: [
      {
        heading: 'Four Steps to Test a Leaf for Starch',
        paragraphs: [
          '1. **Boil in water** (1–2 min) to kill the leaf and break cell membranes. 2. **Heat in hot ethanol inside a water bath** (burner OFF — ethanol is **flammable**!) to **decolourise** chlorophyll. 3. **Rinse in warm water** to soften brittle leaf. 4. **Add iodine drops**: **blue-black** = starch PRESENT; **yellow-brown** = NO starch!',
        ],
      },
      {
        heading: 'Five Requirements for Photosynthesis',
        paragraphs: [
          '**Sunlight** (energy), **Chlorophyll** (green pigment in chloroplasts), **Carbon dioxide** (enters via leaf **stomata**), **Water** (absorbed by roots up xylem), and suitable **temperature** (enzymes!).',
        ],
      },
    ],
    typesList: [
      {name: 'Light-Test Control', description: 'Black strip covering part of destarched leaf.', example: 'Covered part stays brown; exposed turns blue-black.'},
      {name: 'Chlorophyll Test', description: 'Variegated leaf (green + white edges).', example: 'Only green parts turn blue-black.'},
      {name: 'CO₂ Test', description: 'Potassium/sodium hydroxide absorbs CO₂ in sealed jar.', example: 'No CO₂ leaf stays yellow-brown.'},
    ],
    characteristics: [
      'Converts **solar light energy → chemical energy**.',
      'Releases **oxygen (O₂)** replenishing Earth’s air.',
      'Only occurs in **light** (respiration happens **24/7 day AND night**!).',
    ],
    advantages: [
      'Sustains virtually all food webs and removes excess CO₂ fighting climate change.',
    ],
    disadvantages: [
      'Dense smog/dust on leaves or drought stunts crop yields sharply.',
    ],
    table: {
      title: 'Iodine Leaf Test Steps & Reasons',
      headers: ['Step', 'Action', 'Why Do It?'],
      rows: [
        ['1', 'Boil in water', 'Kills cells & softens cuticle'],
        ['2', 'Heat in ethanol (water bath)', 'Extracts green chlorophyll so colour shows'],
        ['3', 'Dip in warm water', 'Removes alcohol & softens brittle leaf'],
        ['4', 'Add iodine solution', 'Blue-black confirms **starch**'],
      ],
    },
    diagram: {
      title: 'Iodine Starch Test on a Partly Covered Leaf',
      ascii:
        '   Before Test (Sunlight):          After Iodine Drops:\n' +
        '   [ Green | BLACK STRIP | Green ]  [ BLUE-BLACK | BROWN | BLUE-BLACK ]\n' +
        '      Light    No light     Light      Starch ✓   No starch  Starch ✓',
      description: 'Before-and-after leaf diagram showing blue-black starch staining exclusively on light-exposed regions.',
    },
    workedExamples: [
      {
        problem: 'Why MUST the Bunsen burner be switched OFF before placing a tube of ethanol inside the hot water bath?',
        steps: [
          'Ethanol is **highly flammable** (low boiling point ~78 °C).',
          'Its vapour can easily ignite near an open flame, causing a lab fire.',
        ],
        answer: 'Because ethanol is **flammable** and could ignite near an open flame.',
      },
    ],
    keyPoints: [
      '**6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂** (with light & chlorophyll).',
      'Always **destarch** plants in darkness 24–48 h before experiments.',
      '**Ethanol in water bath (flame OFF!)** removes chlorophyll.',
      '**Iodine → blue-black** proves starch is present.',
    ],
    topicSummary: 'Green leaves synthesise glucose and oxygen from CO₂ and water using sunlight and chlorophyll, verified in lab investigations by destarching, ethanol decolourising, and iodine testing for starch.',
    practiceQuestions: [
      {question: 'Write the balanced word equation for photosynthesis.', answer: 'Carbon dioxide + Water --(Sunlight, Chlorophyll)--> Glucose + Oxygen.'},
      {question: 'Why do we boil the leaf in ethanol during the starch test?', answer: 'To remove green chlorophyll so the iodine colour change is clearly visible.'},
      {question: 'State the positive colour change for starch with iodine solution.', answer: 'Yellow-brown turns blue-black.'},
      {question: 'What is destarching and why is it necessary?', answer: 'Keeping a plant in darkness for 24–48 h to use up existing starch so any new starch formed came solely from the experiment.'},
      {question: 'Which leaf pores allow CO₂ to enter?', answer: 'Stomata.'},
      {question: 'In a variegated leaf test, why do white patches stay brown with iodine?', answer: 'White patches lack chlorophyll, so they cannot perform photosynthesis to make starch.'},
    ],
  },
  {
    id: 'jss2-biology-t1-s4',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'biology',
    order: 5,
    title: 'Digestive Enzymes & Roles',
    summary: 'How biological catalysts break starch, proteins, and fats into absorbable sugars, amino acids, and fatty acids/glycerol along the human gut.',
    readMinutes: 12,
    notes: [
      '**Enzymes** are **protein biological catalysts** that speed up digestion without being used up.',
      '**Amylase** → **Starch → Maltose/Glucose** | **Protease (pepsin/trypsin)** → **Protein → Amino acids** | **Lipase** → **Fats → Fatty acids + Glycerol**.',
      '**Bile** (made by **liver**, stored in **gall bladder**) is **NOT an enzyme** — it **emulsifies fats** into tiny droplets!',
    ],
    introduction:
      'Your lunch of pounded yam, beef, and palm oil is far too bulky to slip straight through intestinal walls into your blood. Your body deploys tiny chemical scissors called **digestive enzymes** to chop big molecules into blood-sized nutrients!',
    definitions: [
      {term: 'Enzyme', meaning: '**Protein catalyst** that speeds up chemical reactions while remaining unchanged.'},
      {term: 'Emulsification', meaning: '**Physical breakdown** of large fat drops into tiny droplets by **bile**, boosting surface area for lipase.'},
      {term: 'Absorption', meaning: 'Passage of digested soluble nutrients across **small-intestine villi** into blood.'},
    ],
    formulas: [
      {label: 'Three Core Enzyme Equations', expression: 'Starch -> Sugars (Amylase)  |  Protein -> Amino acids (Protease)  |  Lipid -> Fatty acids + Glycerol (Lipase)', notes: 'Each enzyme matches only **ONE substrate** (**lock-and-key model**)!'},
    ],
    sections: [
      {
        heading: 'Optimal pH Along the Digestive Tract',
        paragraphs: [
          'Enzymes are fussy about pH and temperature (~**37 °C** body temp!). **Salivary amylase** works best **neutral/slightly alkaline (pH ~7)**; **pepsin** in the stomach thrives in **acid (HCl, pH ~2)**; **pancreatic & intestinal enzymes** work best **alkaline (pH ~8)**.',
        ],
      },
      {
        heading: 'Why Boiling Destroys Enzymes Permanently',
        paragraphs: [
          'Above ~45–60 °C, heat unravels the enzyme’s protein shape (**denaturation**) so the substrate no longer fits — reaction stops permanently!',
        ],
      },
    ],
    typesList: [
      {name: 'Amylase (Mouth & Pancreas)', description: 'Starch → Maltose (then maltase → glucose).', example: 'Chewing bread slowly tastes sweet!'},
      {name: 'Pepsin / Trypsin (Stomach/Small Int.)', description: 'Proteins → Peptides → Amino acids.', example: 'Pepsin needs stomach HCl.'},
      {name: 'Lipase (Pancreas/Small Int.)', description: 'Fats/oils → Fatty acids + glycerol.', example: 'Aided by bile emulsification.'},
    ],
    characteristics: [
      'Protein nature, **specific** (*lock and key*), **reusable**, sensitive to **pH & temperature**.',
      '**Small intestine (ileum)** completes digestion and absorbs nutrients via **villi**.',
      '**Bile** neutralises stomach acid AND emulsifies fats.',
    ],
    advantages: [
      'Digests tough meals cleanly in hours at gentle 37 °C body temperature.',
    ],
    disadvantages: [
      'High fevers or wrong pH can slow/denature vital enzymes.',
    ],
    table: {
      title: 'Digestive Enzymes Summary Chart',
      headers: ['Enzyme', 'Made In', 'Acts On', 'End Product', 'Best pH'],
      rows: [
        ['Salivary amylase', 'Salivary glands', 'Starch', 'Maltose', 'Neutral (~7)'],
        ['Pepsin', 'Stomach wall', 'Proteins', 'Peptides', 'Acidic (~2)'],
        ['Trypsin', 'Pancreas', 'Proteins', 'Peptides / amino acids', 'Alkaline (~8)'],
        ['Lipase', 'Pancreas / Intestine', 'Fats & oils', 'Fatty acids + glycerol', 'Alkaline (~8)'],
      ],
    },
    diagram: {
      title: 'Lock-and-Key Enzyme Specificity',
      ascii:
        '   [ Starch ]  +  [ Amylase ]  -->  [ Enzyme-Substrate ]  -->  [ Sugars ] + [ Amylase ]\n' +
        '    substrate     matches slot           reaction             products      (reused!)',
      description: 'Schematic showing substrate fitting specifically into an enzyme active site, splitting into products, and releasing the reusable enzyme.',
    },
    workedExamples: [
      {
        problem: 'Explain why chewing plain cooked yam for 60 seconds begins to taste slightly sweet.',
        steps: [
          'Yam is rich in **starch**.',
          '**Salivary amylase** breaks starch down into sweet **maltose sugar** right inside the mouth.',
        ],
        answer: 'Salivary amylase digests starch into sweet maltose sugar.',
      },
    ],
    keyPoints: [
      '**Amylase** → starch to sugars; **Protease** → protein to amino acids; **Lipase** → fats to fatty acids + glycerol.',
      '**Bile** is **NOT an enzyme** — it **emulsifies fats** and neutralises acid.',
      'Optimal human enzyme temp = **37 °C**; excessive heat **denatures** them.',
      'Pepsin works in **acidic stomach (HCl)**; intestinal enzymes work **alkaline**.',
    ],
    topicSummary: 'Digestive enzymes act as specific, reusable protein catalysts tuned to local gut pH, breaking starch, proteins, and fats into small soluble molecules absorbed in the small intestine.',
    practiceQuestions: [
      {question: 'Define an enzyme.', answer: 'A biological protein catalyst that speeds up chemical reactions in living cells without being used up.'},
      {question: 'State the end products of digesting (a) protein, (b) fat, (c) starch.', answer: '(a) Amino acids; (b) Fatty acids and glycerol; (c) Glucose (simple sugars).'},
      {question: 'Is bile an enzyme? State its two main roles.', answer: 'No. Bile emulsifies large fat droplets into smaller ones and neutralises acidic chyme from the stomach.'},
      {question: 'What is the role of hydrochloric acid (HCl) in the stomach?', answer: 'Kills swallowed bacteria and provides the acidic pH needed by pepsin to work.'},
      {question: 'What happens to an enzyme heated to 80 °C?', answer: 'It becomes denatured — its shape changes permanently and it stops working.'},
      {question: 'Where does most nutrient absorption occur?', answer: 'Inside the small intestine (ileum), lined with finger-like villi.'},
    ],
  },
  {
    id: 'jss2-biology-t1-s5',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'biology',
    order: 6,
    title: 'Mammalian Teeth & Dentition',
    summary: 'Four tooth types (incisors, canines, premolars, molars), human dental formula (I 2/2 C 1/1 PM 2/2 M 3/3 = 32), tooth anatomy, and preventing decay.',
    readMinutes: 12,
    notes: [
      'Four tooth types: **Incisors** (cutting), **Canines** (tearing), **Premolars & Molars** (chewing/grinding).',
      'Adult human **dental formula (one half!)**: **i 2/2, c 1/1, pm 2/2, m 3/3** → **(2+1+2+3)×4 = 32 teeth**.',
      '**Enamel** is the **hardest substance in the human body** — destroyed by **acid from bacteria feeding on sugar**!',
    ],
    introduction:
      'Look inside your mouth with a mirror: sharp flat blades up front, pointed corners beside them, and wide bumpy millstones in the back! Every mammal’s **dentition** is custom-designed for its exact menu — meat, grass, or both!',
    definitions: [
      {term: 'Dentition', meaning: 'Number, types, and arrangement of **teeth** in a mammal’s jaws.'},
      {term: 'Dental Formula', meaning: 'Shorthand showing teeth in **HALF** the upper jaw over **HALF** the lower jaw (multiply total × 2!).'},
      {term: 'Plaque', meaning: 'Sticky invisible film of **bacteria + leftover food** turning sugar into **enamel-dissolving acid**.'},
    ],
    formulas: [
      {label: 'Human Adult Dental Formula', expression: 'i 2/2   c 1/1   pm 2/2   m 3/3   =  (8/8) × 2  =  32 teeth', notes: 'Child milk set (**20 teeth**) has **NO premolars** and only 2 molars per side!'},
    ],
    sections: [
      {
        heading: 'Comparing Herbivores, Carnivores & Omnivores',
        paragraphs: [
          '**Carnivores** (lion, dog) sport **huge sharp canines** to kill and tear meat. **Herbivores** (goat, cow) have **no upper front incisors** (replaced by a tough **dental pad**) and wide ridged molars for grinding grass. **Omnivores** (humans) carry balanced teeth of all four kinds!',
        ],
      },
      {
        heading: 'Four Habits That Stop Tooth Decay',
        paragraphs: [
          'Brush **twice daily** with **fluoride toothpaste**, floss between teeth, cut down sticky sweets/fizzy drinks, and visit a dentist regularly for check-ups.',
        ],
      },
    ],
    typesList: [
      {name: 'Incisors (8 total)', description: 'Chisel-shaped front teeth.', example: 'Biting/cutting apple or bread.'},
      {name: 'Canines (4 total)', description: 'Sharp pointed corner teeth.', example: 'Tearing meat or sugarcane.'},
      {name: 'Premolars (8) & Molars (12)', description: 'Broad flat cusped crowns.', example: 'Grinding rice, nuts, cassava.'},
    ],
    characteristics: [
      'Visible part above gum = **crown**; hidden inside jawbone = **root**.',
      '**Enamel** (hardest outer coat) protects **dentine** and living **pulp cavity** (nerves + blood!).',
      'Toothache strikes once decay burrows into the **nerve-rich pulp**.',
    ],
    advantages: [
      'Mechanical chewing boosts surface area of food so **digestive enzymes** work far faster.',
    ],
    disadvantages: [
      'Adult teeth do NOT grow back — ignoring plaque causes painful cavities and tooth loss.',
    ],
    table: {
      title: 'The Four Types of Human Teeth',
      headers: ['Tooth Type', 'Shape', 'Function', 'Adult Count'],
      rows: [
        ['Incisor', 'Flat chisel edge', 'Biting & cutting', '8 (2/2 per half)'],
        ['Canine', 'Pointed conical', 'Gripping & tearing', '4 (1/1 per half)'],
        ['Premolar', '2 cusps, broad', 'Crushing & chewing', '8 (2/2 per half)'],
        ['Molar', '4–5 cusps, largest', 'Grinding thoroughly', '12 (3/3 per half)'],
      ],
    },
    diagram: {
      title: 'Vertical Section of a Tooth',
      ascii:
        '          ___/‾‾‾\\___\n' +
        '         |  Enamel   |   <- hardest white coat\n' +
        '         | (Dentine) |   <- bone-like inner layer\n' +
        '     ====|  [Pulp]   |====  <-- Gum line\n' +
        '         |  |n/b|    |   <- nerves & blood vessels\n' +
        '          \\_|___|_ /        <- Root cemented in jawbone',
      description: 'Cross-section of a mammalian tooth marking enamel crown, dentine, central pulp cavity, gum line, and anchored root.',
    },
    workedExamples: [
      {
        problem: 'Calculate the total teeth of a mammal with dental formula: i 3/3, c 1/1, pm 4/4, m 2/3.',
        steps: [
          'Upper half: 3 + 1 + 4 + 2 = 10 → full upper = 20.',
          'Lower half: 3 + 1 + 4 + 3 = 11 → full lower = 22.',
          'Total = 20 + 22 = 42 teeth.',
        ],
        answer: '42 teeth (typical dog!).',
      },
    ],
    keyPoints: [
      'Incisors **cut**, canines **tear**, premolars/molars **grind**.',
      'Adult formula: **i 2/2, c 1/1, pm 2/2, m 3/3 = 32 teeth**.',
      '**Bacteria + sugar → acid → dissolves enamel** (tooth decay!).',
      'Brush twice daily with **fluoride toothpaste**; avoid excess sweets.',
    ],
    topicSummary: 'Mammalian dentition matches diet through incisors, canines, premolars, and molars, protected by hard enamel that must be shielded from bacterial acids via daily fluoride brushing.',
    practiceQuestions: [
      {question: 'Write the adult human dental formula and total number of teeth.', answer: 'i 2/2, c 1/1, pm 2/2, m 3/3 = 32 teeth.'},
      {question: 'State the function of incisors and molars.', answer: 'Incisors cut/bite food; molars crush and grind food thoroughly.'},
      {question: 'Name the hardest substance in the human body covering a tooth crown.', answer: 'Enamel.'},
      {question: 'How does eating sweets cause tooth decay?', answer: 'Mouth bacteria feed on sugars, producing acid that gradually dissolves enamel and exposes sensitive dentine/pulp.'},
      {question: 'Which teeth are largest and sharpest in carnivores like lions?', answer: 'Canines (for gripping and tearing prey).'},
      {question: 'Calculate total teeth for dental formula: i 0/3, c 0/1, pm 3/3, m 3/3.', answer: 'Upper = 6×2 = 12; Lower = 10×2 = 20 → Total = 32 teeth (goat/cow).'},
    ],
  },
  {
    id: 'jss2-biology-t1-s6',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'biology',
    order: 7,
    title: 'Respiratory Gas Exchange',
    summary: 'Human breathing system path (nose -> trachea -> bronchi -> alveoli), inhalation vs exhalation mechanics, alveolar adaptations, and smoking harms.',
    readMinutes: 12,
    notes: [
      'Air path: **Nose → Trachea (windpipe) → Bronchi → Bronchioles → Alveoli (air sacs)**.',
      '**Inhalation**: diaphragm **flattens DOWN**, ribs move **UP & OUT**, lung volume **increases** → air rushes IN.',
      '**Alveoli** swap **O₂ IN** and **CO₂ OUT** into blood capillaries by **diffusion**!',
    ],
    introduction:
      'Take one deep breath right now! Roughly **300 million microscopic air sacs (alveoli)** inside your chest just loaded oxygen into your bloodstream and dumped waste carbon dioxide — **20,000 times every single day**!',
    definitions: [
      {term: 'Alveoli', meaning: 'Tiny grape-like air sacs in the lungs where **gas exchange (O₂ ↔ CO₂)** occurs by diffusion.'},
      {term: 'Breathing (Ventilation)', meaning: 'Mechanical movement of air **into (inhalation)** and **out of (exhalation)** the lungs.'},
      {term: 'Diaphragm', meaning: 'Dome-shaped sheet of muscle under the lungs driving breathing pressure changes.'},
    ],
    formulas: [
      {label: 'Inhaled vs Exhaled Air Key Shift', expression: 'O₂: 21% IN -> 16% OUT   |   CO₂: 0.04% IN -> 4% OUT   |   Nitrogen: 78% unchanged', notes: 'Test exhaled CO₂ with **limewater → turns milky/cloudy!**'},
    ],
    sections: [
      {
        heading: 'Four Features Making Alveoli Brilliant Gas Exchangers',
        paragraphs: [
          '1. **Huge surface area** (millions of tiny sacs). 2. **Ultra-thin walls** (one cell thick!). 3. **Moist lining** (dissolves gases). 4. **Rich capillary network** (maintains steep diffusion gradient).',
        ],
      },
      {
        heading: 'Aerobic Respiration Inside Cells',
        paragraphs: [
          'Once red blood cells deliver **O₂** to body cells, mitochondria run: **Glucose + O₂ → CO₂ + H₂O + Energy (ATP)**!',
        ],
      },
    ],
    typesList: [
      {name: 'Inhalation (Breathing In)', description: 'Diaphragm contracts (flattens); ribs lift UP/OUT; pressure drops.', example: 'Air pulled into lungs.'},
      {name: 'Exhalation (Breathing Out)', description: 'Diaphragm relaxes (domes UP); ribs fall IN/DOWN; pressure rises.', example: 'CO₂-rich air pushed out.'},
    ],
    characteristics: [
      '**Trachea** carries C-shaped **cartilage rings** preventing collapse.',
      'Mucus and **cilia** sweep trapped dust and germs up out of airways.',
      'Fish exchange gases with **gills**; insects use **tracheae**; earthworms use **moist skin**.',
    ],
    advantages: [
      'Continuous efficient gas exchange fuels brain function, exercise, and cell repair.',
    ],
    disadvantages: [
      'Tobacco smoke (**tar, nicotine, CO**) ruins cilia, blackens alveoli, and triggers **lung cancer & emphysema**.',
    ],
    table: {
      title: 'Inhalation vs Exhalation Summary',
      headers: ['Feature', 'Inhalation', 'Exhalation'],
      rows: [
        ['Diaphragm', 'Contracts & flattens down', 'Relaxes & domes upward'],
        ['Ribcage', 'Moves UP and OUT', 'Moves DOWN and IN'],
        ['Chest volume / pressure', 'Volume ↑  |  Pressure ↓', 'Volume ↓  |  Pressure ↑'],
        ['Air flow', 'Into lungs', 'Out of lungs'],
      ],
    },
    diagram: {
      title: 'Gas Exchange at One Alveolus',
      ascii:
        '       Air in/out\n' +
        '           ||\n' +
        '        .------.\n' +
        '       /  O₂ -> \\-----> [ Blood capillary ]  (Red blood cell picks up O₂)\n' +
        '      |  CO₂ <-  |<----- [ CO₂ waste out   ]\n' +
        '       ' + "'" + '--------' + "'" + '   (1-cell thick moist wall!)',
      description: 'Schematic alveolus touching a blood capillary showing O₂ diffusing into blood and CO₂ diffusing into air.',
    },
    workedExamples: [
      {
        problem: 'Explain why exhaled air turns clear limewater milky while inhaled air barely changes it.',
        steps: [
          'Inhaled air holds only **0.04% CO₂**.',
          'Exhaled air holds about **4% CO₂** (100× more!) produced by cell respiration — turning limewater milky!',
        ],
        answer: 'Exhaled air is rich in **CO₂** from cellular respiration, turning clear limewater milky.',
      },
    ],
    keyPoints: [
      'Airway order: **Nose → Trachea → Bronchi → Bronchioles → Alveoli**.',
      '**Inhalation**: diaphragm flattens, ribs up/out, pressure drops.',
      'Alveoli: **large area, 1-cell thick, moist, rich capillaries**.',
      'Exhaled air has **less O₂ (16%)**, **more CO₂ (4%)**, turns **limewater milky**.',
    ],
    topicSummary: 'Ventilation draws oxygen-rich air to millions of thin, moist alveoli where diffusion swaps O₂ into blood and CO₂ out — fuelling aerobic respiration inside every body cell.',
    practiceQuestions: [
      {question: 'Trace the path of inhaled air from nose to alveoli.', answer: 'Nose → Trachea → Bronchi → Bronchioles → Alveoli.'},
      {question: 'State what happens to the diaphragm during inhalation.', answer: 'It contracts and flattens downward.'},
      {question: 'List three adaptations of alveoli for rapid gas exchange.', answer: 'Large surface area, very thin (1-cell thick) walls, moist lining, and rich capillary blood supply.'},
      {question: 'Why does the trachea have cartilage rings?', answer: 'To keep the windpipe open and prevent it from collapsing during breathing.'},
      {question: 'What chemical test proves exhaled air contains CO₂?', answer: 'Bubbling it through clear limewater turns the limewater milky/cloudy.'},
      {question: 'State two harmful effects of tobacco smoking on the lungs.', answer: 'Destroys cilia/traps tar leading to bronchitis, emphysema, and lung cancer (plus CO lowers oxygen transport).'},
    ],
  },
  {
    id: 'jss2-biology-t1-s7',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'biology',
    order: 8,
    title: 'Blood Composition & Groups',
    summary: 'Four components of blood (plasma, RBCs, WBCs, platelets), haemoglobin oxygen transport, clotting, and ABO blood groups/transfusion safety.',
    readMinutes: 12,
    notes: [
      'Four parts: **Plasma (55% liquid)** + **Red Blood Cells (RBC)** + **White Blood Cells (WBC)** + **Platelets**.',
      '**RBC**: carry **O₂** using red **haemoglobin** (biconcave, **NO nucleus**!).',
      'ABO Blood Groups: **O = Universal Donor**; **AB = Universal Recipient**!',
    ],
    introduction:
      'Think of your **5 litres of blood** as Nigeria’s busiest delivery highway — carrying oxygen, digested food, hormones, bodyguards against germs, and instant repair patches (**platelets**) to every single cell in under one minute!',
    definitions: [
      {term: 'Haemoglobin', meaning: 'Iron-rich red protein inside **RBCs** that binds and transports **oxygen**.'},
      {term: 'Platelets', meaning: 'Tiny cell fragments triggering **blood clotting** to stop bleeding and block germs.'},
      {term: 'Blood Transfusion', meaning: 'Safely transferring **compatible blood** from a healthy **donor** into a **recipient**.'},
    ],
    formulas: [
      {label: 'ABO Compatibility Snapshot', expression: 'O -> gives to ALL (A, B, AB, O)   |   AB -> receives from ALL (A, B, AB, O)', notes: 'Mixing incompatible blood causes deadly **agglutination (clumping)**!'},
    ],
    sections: [
      {
        heading: 'How Each Blood Component Works',
        paragraphs: [
          '**Plasma** (straw-yellow fluid) carries digested food, CO₂, urea, hormones, and heat. **RBCs** (biconcave discs, no nucleus) pack maximum haemoglobin for O₂. **WBCs** (have nucleus!) destroy germs by **engulfing (phagocytosis)** or making **antibodies**. **Platelets** form a fibrin mesh sealing cuts!',
        ],
      },
      {
        heading: 'Why Blood Typing Before Transfusion Saves Lives',
        paragraphs: [
          'Every transfusion must **cross-match ABO & Rhesus (+/−)** groups AND screen donor blood strictly for **HIV, Hepatitis B/C, and syphilis**!',
        ],
      },
    ],
    typesList: [
      {name: 'Red Blood Cells (Erythrocytes)', description: 'Biconcave, no nucleus, haemoglobin.', example: 'Carry O₂; deficiency = anaemia.'},
      {name: 'White Blood Cells (Leucocytes)', description: 'Larger, lobed/round nucleus.', example: 'Fight infections & produce antibodies.'},
      {name: 'Platelets (Thrombocytes)', description: 'Tiny fragments (no nucleus).', example: 'Blood clotting over cuts.'},
      {name: 'Plasma (Liquid 55%)', description: 'Water + nutrients + wastes + proteins.', example: 'Transports glucose, urea, hormones.'},
    ],
    characteristics: [
      'Adult human carries roughly **5 litres** of blood.',
      '**Iron deficiency** causes **anaemia** (low haemoglobin → fatigue).',
      'Always verify **compatible donor group** before transfusion.',
    ],
    advantages: [
      'Voluntary blood donation saves accident victims, mothers in childbirth, and sickle-cell patients.',
    ],
    disadvantages: [
      'Wrong blood group transfusion causes fatal **clumping (agglutination)** inside vessels.',
    ],
    table: {
      title: 'ABO Blood Group Compatibility Table',
      headers: ['Blood Group', 'Can Donate To', 'Can Receive From', 'Special Role'],
      rows: [
        ['A', 'A, AB', 'A, O', '—'],
        ['B', 'B, AB', 'B, O', '—'],
        ['AB', 'AB only', 'A, B, AB, O', '**Universal Recipient**'],
        ['O', 'A, B, AB, O', 'O only', '**Universal Donor**'],
      ],
    },
    diagram: {
      title: 'Four Components Inside a Blood Vessel',
      ascii:
        '   ================================================\n' +
        '     (O)  (O)   [*] WBC    . platelet    ~~~ plasma\n' +
        '      RBC       (nucleus)   (clotting)   (55% fluid)\n' +
        '   ================================================',
      description: 'Cutaway vessel showing biconcave RBCs, nucleated WBC, tiny platelet fragments, suspended inside straw-coloured plasma.',
    },
    workedExamples: [
      {
        problem: 'A patient has Blood Group B. Which ABO groups can safely donate blood to him?',
        steps: [
          'Group B can receive matching **Group B** and universal donor **Group O**.',
          'Groups A and AB carry incompatible A-antigens → would clump!',
        ],
        answer: '**Group B** and **Group O** (assuming compatible Rhesus factor).',
      },
    ],
    keyPoints: [
      'Blood = **Plasma (55%) + RBCs + WBCs + Platelets**.',
      '**RBCs**: haemoglobin, **no nucleus**, carry **O₂**.',
      '**WBCs**: have **nucleus**, defend against germs; **Platelets**: **clotting**.',
      '**O = universal donor**; **AB = universal recipient**.',
    ],
    topicSummary: 'Blood combines transport plasma, oxygen-carrying RBCs, germ-fighting WBCs, and clotting platelets — with strict ABO/Rhesus matching safeguarding life-saving transfusions.',
    practiceQuestions: [
      {question: 'Name the four main components of human blood.', answer: 'Plasma, red blood cells, white blood cells, and platelets.'},
      {question: 'Why do mature red blood cells lack a nucleus?', answer: 'To leave maximum room inside the cell for oxygen-carrying haemoglobin.'},
      {question: 'State the main function of platelets.', answer: 'They trigger blood clotting to seal wounds, prevent excessive blood loss, and block germs.'},
      {question: 'Which blood group is the universal donor and which is the universal recipient?', answer: 'Universal donor: O; Universal recipient: AB.'},
      {question: 'What happens if incompatible blood groups are mixed during transfusion?', answer: 'Red blood cells clump together (agglutination), blocking blood vessels.'},
      {question: 'Name two things transported dissolved in blood plasma.', answer: 'Digested food (glucose/amino acids), urea waste, CO₂, or hormones.'},
    ],
  },
];
