import type {LessonTopic} from '../../types';

export const BIO_JSS2_T2_TOPICS: LessonTopic[] = [
  {
    id: 'jss2-biology-t2-s1',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'biology',
    order: 1,
    title: 'Heart Structure & Double Circulation',
    summary: 'Four heart chambers, valves, pulmonary vs systemic circuits, comparing arteries/veins/capillaries, and keeping the heart healthy.',
    readMinutes: 12,
    notes: [
      'Human heart has **4 chambers**: **Left/Right Atria** (top, receive) and **Left/Right Ventricles** (bottom, pump).',
      '**Left ventricle** has the **thickest muscular wall** because it pumps blood to the **ENTIRE body**!',
      '**Arteries** carry blood **AWAY** from the heart (thick elastic); **Veins** carry **BACK** (**have valves!**).',
    ],
    introduction:
      'Clench your fist — that is roughly the exact size of your **heart**, an unstoppable muscular pump beating **~100,000 times a day** to push blood through **two connected loops** every minute!',
    definitions: [
      {term: 'Double Circulation', meaning: 'Blood passes through the heart **twice** per full body trip: **pulmonary** (lungs) + **systemic** (body).'},
      {term: 'Artery / Vein / Capillary', meaning: '**Artery** = away from heart; **Vein** = toward heart; **Capillary** = 1-cell exchange network.'},
      {term: 'Valve', meaning: 'One-way flap ensuring blood flows **forward** without backflow.'},
    ],
    formulas: [
      {label: 'Remember Vessel Direction', expression: 'Artery = Away (A-A)   |   Vein = Valves / Return   |   Capillary = Exchange', notes: 'NOTE: **Pulmonary artery** carries **deoxygenated** blood; **Pulmonary vein** carries **oxygenated** blood!'},
    ],
    sections: [
      {
        heading: 'Right Side vs Left Side of the Heart',
        paragraphs: [
          'The **RIGHT side** receives **deoxygenated** blood from the body via the **vena cava** and pumps it to the **lungs**. The **LEFT side** receives fresh **oxygenated** blood from the lungs via the **pulmonary vein** and blasts it through the **aorta** to the whole body!',
        ],
      },
      {
        heading: 'Heart Care Habits',
        paragraphs: [
          'Regular exercise, low-salt/low-fat meals, fruits/vegetables, zero smoking, and managing stress keep arteries wide, flexible, and free from fatty blockage (**hypertension/heart attack**).',
        ],
      },
    ],
    typesList: [
      {name: 'Pulmonary Circuit', description: 'Heart ↔ Lungs (gas exchange).', example: 'Right ventricle → pulmonary artery → lungs.'},
      {name: 'Systemic Circuit', description: 'Heart ↔ Rest of body (delivers O₂).', example: 'Left ventricle → aorta → organs.'},
      {name: 'Heart Valves', description: 'Tricuspid, bicuspid, semilunar.', example: 'Produce the "lub-dub" heartbeat sound.'},
    ],
    characteristics: [
      'A muscular **septum** separates left (O₂-rich) and right (O₂-poor) sides — zero mixing!',
      '**Left ventricle** wall is ~3× thicker than right ventricle.',
      '**Veins** contain pocket valves to defeat gravity returning from legs.',
    ],
    advantages: [
      'Double circulation keeps high blood pressure feeding active tissues cleanly without flooding delicate lungs.',
    ],
    disadvantages: [
      'Blocked coronary arteries starve heart muscle of oxygen, causing heart attacks.',
    ],
    table: {
      title: 'Arteries vs Veins vs Capillaries',
      headers: ['Feature', 'Arteries', 'Veins', 'Capillaries'],
      rows: [
        ['Direction', 'Away from heart', 'Back to heart', 'Connect arteries → veins'],
        ['Wall thickness', 'Thick, elastic, muscular', 'Thinner, less elastic', '1 cell thick'],
        ['Valves?', 'No (except leaving heart)', '**Yes** (stops backflow)', 'No'],
        ['Blood pressure', 'High (pulsing)', 'Low (smooth)', 'Dropping steadily'],
      ],
    },
    diagram: {
      title: 'Four-Chamber Double Circulation Map',
      ascii:
        '            [  LUNGS (picks up O₂)  ]\n' +
        '              ^                  |\n' +
        '   Pulm. Art  |                  v  Pulm. Vein\n' +
        '       +-------------+    +-------------+\n' +
        '       | Right Atrium|    | Left Atrium |\n' +
        '       | Right Vent. |    | Left Vent.* | (*thickest wall!)\n' +
        '       +-------------+    +-------------+\n' +
        '              ^                  |\n' +
        '     Vena Cava|                  v  Aorta\n' +
        '            [   REST OF BODY    ]',
      description: 'Schematic heart flow contrasting right-side pulmonary loop to lungs and thick left-side systemic loop to body.',
    },
    workedExamples: [
      {
        problem: 'Explain why the wall of the left ventricle is much thicker than that of the right ventricle.',
        steps: [
          'Right ventricle pumps blood only a short distance to the nearby **lungs** (low pressure needed).',
          'Left ventricle must generate high pressure to pump blood around the **entire body** (head to toes!).',
        ],
        answer: 'To generate high pressure needed to pump blood around the entire body.',
      },
    ],
    keyPoints: [
      '**4 chambers**: 2 top atria, 2 bottom ventricles; **septum** stops O₂ mixing.',
      '**Left ventricle** has the **thickest wall**.',
      '**Arteries** = Away, thick walls; **Veins** = Return, **have valves**.',
      '**Pulmonary artery** carries **deoxygenated** blood (the famous exception!).',
    ],
    topicSummary: 'The four-chambered heart drives double circulation — sending deoxygenated blood to the lungs and oxygenated blood through thick arteries to the body, returning via valved veins.',
    practiceQuestions: [
      {question: 'Name the four chambers of the human heart.', answer: 'Right atrium, right ventricle, left atrium, and left ventricle.'},
      {question: 'What is the function of the septum?', answer: 'It separates left and right sides so oxygenated and deoxygenated blood do not mix.'},
      {question: 'Which blood vessel carries deoxygenated blood AWAY from the heart?', answer: 'The pulmonary artery.'},
      {question: 'State two structural differences between arteries and veins.', answer: 'Arteries have thick elastic walls without valves; veins have thinner walls and contain valves.'},
      {question: 'Why are capillaries only one cell thick?', answer: 'To allow fast diffusion of oxygen, food, and waste between blood and body cells.'},
      {question: 'What is meant by double circulation?', answer: 'Blood passes through the heart twice during one complete journey around the body (pulmonary + systemic circuits).'},
    ],
  },
  {
    id: 'jss2-biology-t2-s2',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'biology',
    order: 2,
    title: 'Transport in Plants (Xylem/Phloem)',
    summary: 'How roots absorb water, xylem vessels carrying water/minerals upward, phloem translocating sugars, and transpiration factors.',
    readMinutes: 12,
    notes: [
      '**Xylem**: dead hollow tubes carrying **WATER & MINERAL SALTS** strictly **UPWARD** (*roots → leaves*).',
      '**Phloem**: living tubes carrying **MANUFACTURED FOOD (sugars)** **BOTH UP & DOWN** (*translocation*).',
      '**Transpiration** = evaporation of water vapour from **leaf stomata**, pulling more water upward!',
    ],
    introduction:
      'How does a towering **30-metre iroko tree** hoist buckets of cool water up to its highest leaves with **NO heart and NO motor pump**? Inside its bark sit microscopic pipes called **xylem and phloem** powered purely by sunlight and evaporation!',
    definitions: [
      {term: 'Xylem', meaning: 'Hollow lignified **dead vessels** transporting **water and dissolved minerals upward**.'},
      {term: 'Phloem', meaning: 'Living **sieve tubes** carrying **sugars (sucrose)** up and down to growing parts/storage (**translocation**).'},
      {term: 'Transpiration', meaning: 'Loss of **water vapour** from aerial plant parts, mainly through leaf **stomata**.'},
    ],
    formulas: [
      {label: 'Easy Memory Key', expression: 'Xylem -> Water UP (W-X!)   |   Phloem -> Food BOTH ways (Ph-F!)', notes: 'Root hairs absorb soil water by **osmosis**!'},
    ],
    sections: [
      {
        heading: 'Factors Speeding Up Transpiration',
        paragraphs: [
          'Plants lose water FASTER on **hot, windy, dry, bright sunny** days! High **humidity** slows transpiration because surrounding air is already packed with moisture.',
        ],
      },
      {
        heading: 'How Plants Survive Dry Seasons',
        paragraphs: [
          'Leaf **stomata** close partially during drought; waxy cuticles block surface leak; desert/Harmattan plants grow **narrow spines or shed leaves** to conserve water!',
        ],
      },
    ],
    typesList: [
      {name: 'Xylem Vessels', description: 'One-way upward flow; strengthened with lignin.', example: 'Also gives stems woody support!'},
      {name: 'Phloem Sieve Tubes', description: 'Two-way translocation with companion cells.', example: 'Delivers sugar to developing yams/fruits.'},
      {name: 'Root Hair Cells', description: 'Long finger-like extensions boosting soil contact.', example: 'Absorb water via osmosis.'},
    ],
    characteristics: [
      'Xylem flow is **unidirectional (upward)**; phloem flow is **bidirectional**.',
      'Transpiration stream cools hot leaves AND pulls dissolved minerals upward.',
      'Red/blue ink stalk test stains **ONLY xylem bundles**!',
    ],
    advantages: [
      'Delivers water for photosynthesis, minerals for growth, and cools sunlit leaves.',
    ],
    disadvantages: [
      'Excessive transpiration without soil water causes **wilting** and crop death.',
    ],
    table: {
      title: 'Xylem vs Phloem Comparison',
      headers: ['Feature', 'Xylem', 'Phloem'],
      rows: [
        ['Substance carried', 'Water & mineral salts', 'Manufactured food (sugars)'],
        ['Flow direction', '**Upward ONLY**', '**Up and Down** (bidirectional)'],
        ['Cell status', 'Dead hollow tubes (lignified)', 'Living cells (sieve plates)'],
        ['Extra role', 'Mechanical stem support', 'Stores/feeds fruits & tubers'],
      ],
    },
    diagram: {
      title: 'Water & Food Transport in a Plant',
      ascii:
        '      [ Sun / Wind ] ---> Transpiration (water vapour out via stomata)\n' +
        '              ^\n' +
        '   Xylem  |   |   Phloem  ^ v\n' +
        '  (Water) |   |   (Food)  | |\n' +
        '          |   |           | |\n' +
        '      [ Roots: absorb water by OSMOSIS ]',
      description: 'Vertical stem arrows separating one-way upward xylem water transport from two-way phloem sugar translocation.',
    },
    workedExamples: [
      {
        problem: 'A celery stalk stands in red-dyed water for 2 hours. When sliced crosswise, only tiny dots turn red. What are those red dots?',
        steps: [
          'Only water-transporting tubes pull dyed water upward.',
          'Water moves exclusively inside **xylem vessels**.',
        ],
        answer: '**Xylem vessels** inside the vascular bundles.',
      },
    ],
    keyPoints: [
      '**Xylem** = dead tubes, **water/minerals UP** (+ support).',
      '**Phloem** = living tubes, **sugars UP & DOWN** (*translocation*).',
      '**Transpiration** speeds up with **heat, wind, light**; slows with **humidity**.',
      'Root hairs absorb soil water by **osmosis**.',
    ],
    topicSummary: 'Vascular bundles pair one-way xylem (water, minerals, support) with two-way phloem (food translocation), driven upward by root osmosis and stomatal transpiration pull.',
    practiceQuestions: [
      {question: 'State the main function of xylem and phloem.', answer: 'Xylem transports water and minerals upward (and supports stems); phloem transports manufactured sugars up and down.'},
      {question: 'Define transpiration.', answer: 'The loss of water vapour from plant leaves (mainly through stomata) into the atmosphere.'},
      {question: 'By what process do root hair cells absorb soil water?', answer: 'Osmosis.'},
      {question: 'List three environmental factors that increase the rate of transpiration.', answer: 'High temperature, strong wind, bright light (and low humidity).'},
      {question: 'Define translocation in plants.', answer: 'Movement of dissolved manufactured food (sugars) through phloem to growing or storage organs.'},
      {question: 'Why does high humidity slow down transpiration?', answer: 'Moist air reduces the water-vapour concentration gradient outside the leaf stomata.'},
    ],
  },
  {
    id: 'jss2-biology-t2-s3',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'biology',
    order: 3,
    title: 'Excretory Organs & Kidney Basics',
    summary: 'Distinguishing excretion from egestion, four human excretory organs (kidneys, lungs, skin, liver), urine formation, and kidney care habits.',
    readMinutes: 11,
    notes: [
      '**Excretion** removes **toxic metabolic wastes** produced *inside body cells* (urea, CO₂, excess salt/water).',
      'Four organs: **Kidneys (urea/urine)**, **Lungs (CO₂/water)**, **Skin (sweat)**, **Liver (deamination → urea)**.',
      '**Egestion** (passing faeces) is **NOT excretion** — faeces are undigested food!',
    ],
    introduction:
      'Just like a generator cannot keep running if exhaust smoke clogs its pipe, your body would poison itself within days without its **four built-in sanitation workers**: kidneys, lungs, skin, and liver!',
    definitions: [
      {term: 'Excretion', meaning: 'Removal of **chemical waste products** made inside cells (**urea, CO₂, excess water/salts**).'},
      {term: 'Egestion', meaning: 'Expelling **undigested food remains (faeces)** from the anus — **NOT** excretion!'},
      {term: 'Urea', meaning: 'Nitrogenous waste made by the **liver** from excess protein and filtered by the **kidneys**.'},
    ],
    formulas: [
      {label: 'Urinary Tract Path', expression: 'Kidneys -> Ureters -> Urinary Bladder -> Urethra', notes: 'Watch spelling: **Ureters** (2 tubes from kidneys) vs **Urethra** (1 exit tube)!'},
    ],
    sections: [
      {
        heading: 'How Kidneys Clean Your Blood',
        paragraphs: [
          'Two bean-shaped **kidneys** sit near your lower back. Millions of tiny filters (**nephrons**) filter **urea, excess water, and extra salts** out as **urine**, while **reabsorbing ALL glucose** and useful water back into blood! Finding **glucose in urine** warns of **diabetes**!',
        ],
      },
      {
        heading: 'Protecting Your Kidneys',
        paragraphs: [
          'Drink plenty of **clean water**, cut back excessive salt/painkiller abuse, treat throat/skin infections promptly, and avoid toxic herbal/unprescribed concoctions.',
        ],
      },
    ],
    typesList: [
      {name: 'Kidneys', description: 'Filter urea, excess salts & water into urine.', example: 'Also balance body water level.'},
      {name: 'Lungs', description: 'Excrete CO₂ & water vapour.', example: 'Breathing onto cold mirror fogs it.'},
      {name: 'Skin', description: 'Sweat glands release water, salts, tiny urea.', example: 'Also cools body temperature.'},
      {name: 'Liver', description: 'Breaks excess amino acids into **urea**.', example: 'Detoxifies alcohol & drugs.'},
    ],
    characteristics: [
      'Urine is normally **water + urea + salts** (NO glucose, NO protein, NO blood!).',
      'Plants excrete **O₂** (day), **CO₂** (night), water vapour, gums, resins, and latex.',
      'Drink **clean water** so urine stays pale yellow (not dark concentrated amber).',
    ],
    advantages: [
      'Maintains stable internal balance (**homeostasis**) preventing toxic poisoning.',
    ],
    disadvantages: [
      'Kidney failure demands costly **dialysis** machines or kidney transplants.',
    ],
    table: {
      title: 'Human Excretory Organs & Wastes',
      headers: ['Organ', 'Main Waste Excreted', 'Exit Form'],
      rows: [
        ['Kidneys', 'Urea, excess water, excess salts', 'Urine'],
        ['Lungs', 'Carbon dioxide, water vapour', 'Exhaled air'],
        ['Skin', 'Water, mineral salts, trace urea', 'Sweat'],
        ['Liver', 'Forms urea & bile pigments', 'Sent to kidneys/gut'],
      ],
    },
    diagram: {
      title: 'Human Urinary System Layout',
      ascii:
        '      [ Left Kidney ]   [ Right Kidney ]   <-- filter blood\n' +
        '            \\                 /\n' +
        '      Ureter \\               / Ureter      <-- 2 carry tubes\n' +
        '              v             v\n' +
        '             [ Urinary Bladder ]           <-- stores urine\n' +
        '                     ||\n' +
        '                  Urethra                  <-- exits body',
      description: 'Schematic urinary system connecting paired bean-shaped kidneys via ureters to bladder and single exit urethra.',
    },
    workedExamples: [
      {
        problem: 'Explain why passing faeces is called egestion and NOT excretion.',
        steps: [
          'Excretion eliminates **metabolic chemical wastes made inside cells**.',
          'Faeces consist of undigested food that never even entered body cells.',
        ],
        answer: 'Faeces are undigested food remains, not cellular metabolic waste.',
      },
    ],
    keyPoints: [
      '**Excretion ≠ Egestion** (cellular waste vs undigested faeces).',
      'Path: **Kidneys → Ureters → Bladder → Urethra**.',
      '**Liver** produces **urea**; **kidneys** filter urea into urine.',
      'Healthy urine contains **no glucose, protein, or blood**.',
    ],
    topicSummary: 'Excretion clears toxic metabolic wastes via kidneys (urine), lungs (CO₂), skin (sweat), and liver (urea formation), preserving internal balance distinct from egestion.',
    practiceQuestions: [
      {question: 'Distinguish between excretion and egestion.', answer: 'Excretion removes metabolic wastes made inside cells (e.g., urea, CO₂); egestion removes undigested food (faeces).'},
      {question: 'Name the four main human excretory organs.', answer: 'Kidneys, lungs, skin, and liver.'},
      {question: 'List the urinary tract organs in exact order.', answer: 'Kidneys → Ureters → Urinary bladder → Urethra.'},
      {question: 'Which organ converts excess amino acids into urea?', answer: 'The liver.'},
      {question: 'Name two substances that should NEVER appear in healthy urine.', answer: 'Glucose and blood (or protein).'},
      {question: 'Give two ways to keep your kidneys healthy.', answer: 'Drink plenty of clean water daily and avoid excessive salt or self-medication.'},
    ],
  },
  {
    id: 'jss2-biology-t2-s4',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'biology',
    order: 4,
    title: 'Joints, Muscles & Antagonistic Pairs',
    summary: 'Movable vs immovable joints (ball-and-socket, hinge, pivot), ligaments vs tendons, cartilage/synovial fluid, and biceps–triceps antagonistic action.',
    readMinutes: 12,
    notes: [
      '**Ligaments** join **BONE to BONE**; **Tendons** join **MUSCLE to BONE** (*remember: **M-T-B**!*).',
      'Muscles can **ONLY PULL (contract)** — they **never push**, so they work in **antagonistic pairs**!',
      '**Bending elbow**: **Biceps CONTRACTS** (thickens/shortens), **Triceps RELAXES**.',
    ],
    introduction:
      'Pick up your water bottle and bend your elbow — feel the hard bulge rising on the front of your upper arm (**biceps contracting**)! Your skeleton, lubricated **joints**, and paired **antagonistic muscles** team up like living cranes!',
    definitions: [
      {term: 'Joint', meaning: 'Point where **two or more bones meet** (fixed, slightly movable, or freely movable).'},
      {term: 'Ligament vs Tendon', meaning: '**Ligament** = bone-to-bone (stretchy stability); **Tendon** = muscle-to-bone (tough pulling rope).'},
      {term: 'Antagonistic Pair', meaning: 'Two muscles acting in **opposite directions**: when one **contracts**, the other **relaxes**.'},
    ],
    formulas: [
      {label: 'Bending vs Straightening Arm', expression: 'BEND: Biceps CONTRACT + Triceps RELAX  |  STRAIGHTEN: Triceps CONTRACT + Biceps RELAX', notes: 'Always use **"contracts"** and **"relaxes"** — NEVER "pushes"!'},
    ],
    sections: [
      {
        heading: 'How Freely Movable (Synovial) Joints Stay Pain-Free',
        paragraphs: [
          'Smooth **cartilage** cushions bone ends so they never scrape dry; oily **synovial fluid** inside the joint capsule reduces **friction** like engine oil; tough **ligaments** prevent dislocation.',
        ],
      },
      {
        heading: 'Common Joint Injuries & Care',
        paragraphs: [
          'A **sprain** stretches/tears a **ligament**; a **dislocation** pops a bone out of its joint socket; a **fracture** cracks a bone. Warm-ups, calcium/Vitamin D, and proper posture protect joints lifelong!',
        ],
      },
    ],
    typesList: [
      {name: 'Ball-and-Socket Joint', description: 'Allows rotation in **all directions**.', example: 'Shoulder & hip joints.'},
      {name: 'Hinge Joint', description: 'Moves in **one plane only** (like a door).', example: 'Elbow, knee, finger joints.'},
      {name: 'Pivot / Fixed Joints', description: 'Twisting (neck) / immovable fusion (skull).', example: 'Atlas-axis neck; skull sutures.'},
    ],
    characteristics: [
      'Muscles pull via **contraction only**.',
      '**Cartilage + synovial fluid** prevent wear and friction.',
      '**Ligament = Bone–Bone**; **Tendon = Muscle–Bone**.',
    ],
    advantages: [
      'Enables smooth walking, lifting, writing, sports, and protection of vital organs.',
    ],
    disadvantages: [
      'Arthritis wears down cartilage; sports twists tear ligaments or dislocate shoulders.',
    ],
    table: {
      title: 'Key Types of Joints in the Human Body',
      headers: ['Joint Type', 'Movement Allowed', 'Body Example'],
      rows: [
        ['Ball-and-socket', '360° all directions', 'Shoulder, hip'],
        ['Hinge', '180° one plane (back/forth)', 'Elbow, knee'],
        ['Pivot', 'Rotation / turning side-to-side', 'Top of neck (head turn)'],
        ['Fixed / Immovable', 'Zero movement', 'Skull bones (sutures)'],
      ],
    },
    diagram: {
      title: 'Antagonistic Biceps & Triceps Action',
      ascii:
        '   BENDING ELBOW:               STRAIGHTENING ELBOW:\n' +
        '     [BICEPS: CONTRACTED]         [biceps: relaxed]\n' +
        '     ====(O)=====                 ====(O)=====\n' +
        '     [triceps: relaxed]           [TRICEPS: CONTRACTED]\n' +
        '        ^ pulls arm UP                v pulls arm DOWN',
      description: 'Side-by-side upper-arm muscle diagrams showing opposite contraction/relaxation during elbow flexion and extension.',
    },
    workedExamples: [
      {
        problem: 'Explain why a single muscle cannot both bend AND straighten the elbow by itself.',
        steps: [
          'Muscle fibres can **only pull (shorten/contract)** — they cannot actively push longer.',
          'Therefore a **second opposite muscle** (triceps) must pull the forearm straight again!',
        ],
        answer: 'Muscles can only pull (contract), never push; an antagonistic partner is needed to reverse the movement.',
      },
    ],
    keyPoints: [
      '**Ligament = Bone ↔ Bone**; **Tendon = Muscle ↔ Bone**.',
      '**Ball-and-socket** = hip/shoulder; **Hinge** = elbow/knee; **Fixed** = skull.',
      '**Cartilage + synovial fluid** lubricate & cushion movable joints.',
      'Muscles **only pull** in **antagonistic pairs** (biceps/triceps).',
    ],
    topicSummary: 'Skeletal movement pairs lubricated joints (ball-and-socket, hinge, pivot) with ligaments, tendons, and antagonistic muscles that pull oppositely through contraction and relaxation.',
    practiceQuestions: [
      {question: 'Distinguish between a ligament and a tendon.', answer: 'A ligament connects bone to bone; a tendon connects muscle to bone.'},
      {question: 'Name two ball-and-socket joints and two hinge joints.', answer: 'Ball-and-socket: shoulder & hip. Hinge: elbow & knee.'},
      {question: 'What is the role of synovial fluid and cartilage in a joint?', answer: 'Synovial fluid lubricates to reduce friction; cartilage cushions bone ends to prevent wear.'},
      {question: 'State what biceps and triceps do when you straighten your arm.', answer: 'Triceps contracts and biceps relaxes.'},
      {question: 'Give one example of an immovable (fixed) joint.', answer: 'The sutures joining bones of the skull.'},
      {question: 'What is an antagonistic muscle pair?', answer: 'Two muscles pulling in opposite directions so when one contracts, the other relaxes.'},
    ],
  },
  {
    id: 'jss2-biology-t2-s5',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'biology',
    order: 5,
    title: 'Nervous System & Reflex Arc',
    summary: 'CNS (brain & spinal cord) vs PNS, three neuron types (sensory, relay, motor), automatic reflex arcs vs voluntary actions, and synapse basics.',
    readMinutes: 12,
    notes: [
      '**CNS (Central Nervous System)** = **Brain + Spinal Cord**; **PNS** = branching **nerves**.',
      'Three neurons: **Sensory** (*receptor → CNS*), **Relay** (*inside CNS*), **Motor** (*CNS → muscle/gland*).',
      '**Reflex action** is **fast, automatic, involuntary** — bypasses conscious thought in the brain to **prevent injury**!',
    ],
    introduction:
      'Accidentally brush a scorching iron and your hand snaps backward **before your brain even yells "OUCH!"** That lightning life-saving shortcut is a **reflex arc** wired straight through your spinal cord!',
    definitions: [
      {term: 'Neuron', meaning: 'Specialised **nerve cell** carrying fast electrical impulses around the body.'},
      {term: 'Reflex Action', meaning: '**Rapid, automatic, involuntary response** to a stimulus protecting the body (e.g. blinking, knee-jerk).'},
      {term: 'Synapse', meaning: 'Tiny microscopic **gap** between two neurons crossed by **chemical messengers (neurotransmitters)**.'},
    ],
    formulas: [
      {label: 'Reflex Arc Pathway', expression: 'Stimulus -> Receptor -> Sensory Neuron -> Relay (Spinal Cord) -> Motor Neuron -> Effector -> Response', notes: 'Memorise this exact **7-step arrow chain** — top exam favourite!'},
    ],
    sections: [
      {
        heading: 'Voluntary vs Reflex Actions',
        paragraphs: [
          '**Voluntary actions** (writing notes, kicking a ball) are **conscious choices** planned by the **brain’s cerebrum** — slightly slower. **Reflex actions** (pulling from flame, pupil shrinking in bright light) skip brain deliberation for instant protection.',
        ],
      },
      {
        heading: 'Three Main Brain Regions',
        paragraphs: [
          '**Cerebrum**: memory, thinking, speech, conscious movement. **Cerebellum**: **balance & muscle coordination**. **Medulla oblongata**: automatic survival (**heartbeat, breathing, swallowing**).',
        ],
      },
    ],
    typesList: [
      {name: 'Sensory Neuron', description: 'Carries impulse FROM sense organ TO CNS.', example: 'Heat pain from fingertip to spine.'},
      {name: 'Relay (Connector) Neuron', description: 'Links sensory to motor inside spinal cord/brain.', example: 'Fast switching hub.'},
      {name: 'Motor Neuron', description: 'Carries impulse FROM CNS TO muscle/gland.', example: 'Orders biceps to pull hand away.'},
    ],
    characteristics: [
      'Nerve impulses travel at lightning speed (**electrical signals** along axons).',
      '**Cerebellum** = balance; **Medulla** = heartbeat & breathing.',
      'Effectors are **muscles** (contract) or **glands** (secrete).',
    ],
    advantages: [
      'Instant reflexes prevent severe burns, choking, and eye injuries.',
    ],
    disadvantages: [
      'Alcohol and illegal drugs **slow reaction times**, multiplying road crash risk!',
    ],
    table: {
      title: 'Voluntary vs Reflex Actions',
      headers: ['Feature', 'Voluntary Action', 'Reflex Action'],
      rows: [
        ['Conscious thought?', 'Yes (brain decides)', 'No (automatic)'],
        ['Speed', 'Slower', 'Very fast / instant'],
        ['Control centre', 'Cerebrum (brain)', 'Spinal cord (or medulla)'],
        ['Examples', 'Reading, waving, running', 'Pulling from pin/flame, blinking'],
      ],
    },
    diagram: {
      title: 'Spinal Reflex Arc Pathway',
      ascii:
        '   [Hot Pot] -> [Skin Receptor] -> Sensory Neuron -> [ SPINAL CORD ]\n' +
        '                                                          (Relay)\n' +
        '   [Pull Back!] <- [Arm Muscle]  <-  Motor Neuron  <---------+',
      description: 'Circuit diagram tracing a pain stimulus from skin receptor through sensory, spinal relay, and motor neurons to arm muscle.',
    },
    workedExamples: [
      {
        problem: 'Arrange in order: Motor neuron, Stimulus, Effector, Sensory neuron, Receptor, Relay neuron.',
        steps: [
          'Start with cause (Stimulus → Receptor) → carry IN (Sensory) → switch (Relay) → carry OUT (Motor) → act (Effector).',
        ],
        answer: 'Stimulus → Receptor → Sensory → Relay → Motor → Effector.',
      },
    ],
    keyPoints: [
      'CNS = **Brain + Spinal Cord**.',
      'Reflex arc: **Stimulus → Receptor → Sensory → Relay → Motor → Effector → Response**.',
      '**Cerebrum** = thinking; **Cerebellum** = balance; **Medulla** = breathing/heartbeat.',
      '**Synapse** = tiny gap crossed chemically between neurons.',
    ],
    topicSummary: 'The nervous system coordinates rapid electrical responses via the CNS, PNS, and three neuron types — protecting the body with automatic spinal reflex arcs and brain centres for thought, balance, and vital functions.',
    practiceQuestions: [
      {question: 'Name the two organs making up the central nervous system (CNS).', answer: 'The brain and the spinal cord.'},
      {question: 'List the three types of neurons and their direction.', answer: 'Sensory (receptor → CNS), Relay (inside CNS), and Motor (CNS → effector).'},
      {question: 'Define a reflex action and give two examples.', answer: 'A fast, automatic, involuntary response to a stimulus, e.g., blinking and pulling a hand from a hot object.'},
      {question: 'State the role of the cerebellum.', answer: 'Maintains posture, balance, and smooth muscle coordination.'},
      {question: 'What is a synapse?', answer: 'The tiny gap between two neurons across which chemical signals pass.'},
      {question: 'Which brain region controls involuntary heartbeat and breathing?', answer: 'The medulla oblongata.'},
    ],
  },
  {
    id: 'jss2-biology-t2-s6',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'biology',
    order: 6,
    title: 'Endocrine Glands & Hormones Intro',
    summary: 'Chemical coordination by ductless glands, major hormones (insulin, adrenaline, thyroxine, growth/sex hormones), and nervous vs hormonal control.',
    readMinutes: 11,
    notes: [
      '**Hormones** are **chemical messengers** secreted directly into the **blood** by **ductless (endocrine) glands**.',
      'Key hormones: **Insulin** (pancreas → **lowers blood sugar**); **Adrenaline** (adrenal → **fight or flight!**); **Thyroxine** (thyroid → **metabolic rate**).',
      '**Nervous** = fast electrical, short-lived; **Hormonal** = slower chemical in blood, **longer-lasting**!',
    ],
    introduction:
      'Ever felt your heart pound wildly before a sprint race or exam results day? That instant surge comes from **adrenaline** flooding your bloodstream — one of the remarkable chemical messengers of your **endocrine system**!',
    definitions: [
      {term: 'Hormone', meaning: 'Chemical messenger released directly into the **blood** by an endocrine gland to act on a **target organ**.'},
      {term: 'Endocrine (Ductless) Gland', meaning: 'Gland with **no tubes (ducts)** — pours hormones straight into blood capillaries.'},
      {term: 'Diabetes Mellitus', meaning: 'Condition caused by **insufficient insulin**, leaving **blood sugar dangerously high**.'},
    ],
    formulas: [
      {label: 'Blood Sugar Balance', expression: 'High Sugar -> Pancreas releases INSULIN -> Liver stores glucose as GLYCOGEN', notes: 'Lack of **iodine** prevents **thyroxine** production → **goitre (swollen neck)**!'},
    ],
    sections: [
      {
        heading: 'Meet the "Master Gland" — Pituitary',
        paragraphs: [
          'Sitting beneath the brain, the **pituitary gland** secretes **growth hormone** and chemical orders telling the thyroid, adrenals, ovaries, and testes when to act!',
        ],
      },
      {
        heading: 'Adrenaline: Fight-or-Flight Fuel',
        paragraphs: [
          'During sudden fright or excitement, **adrenal glands** release **adrenaline** — speeding up **heart rate, breathing, blood flow to muscles, and glucose release**!',
        ],
      },
    ],
    typesList: [
      {name: 'Pancreas (Insulin)', description: 'Lowers blood glucose after meals.', example: 'Deficiency → Diabetes.'},
      {name: 'Adrenal Glands (Adrenaline)', description: 'Prepares body for emergency action.', example: 'Fast heartbeat during danger.'},
      {name: 'Thyroid (Thyroxine)', description: 'Controls growth & metabolic speed.', example: 'Needs **iodine**; lack → goitre.'},
      {name: 'Testes & Ovaries', description: 'Testosterone / Oestrogen & Progesterone.', example: 'Drive puberty changes.'},
    ],
    characteristics: [
      'Carried strictly inside the **bloodstream**.',
      'Affect only specific **target organs** carrying matching receptors.',
      'Usually slower to start than nerves, yet **last much longer**.',
    ],
    advantages: [
      'Coordinates gradual body-wide changes like growth, puberty, metabolism, and blood sugar.',
    ],
    disadvantages: [
      'Too little or too much hormone triggers disorders (diabetes, goitre, dwarfism/gigantism).',
    ],
    table: {
      title: 'Nervous System vs Endocrine (Hormonal) System',
      headers: ['Feature', 'Nervous System', 'Endocrine System'],
      rows: [
        ['Message type', 'Electrical impulse', 'Chemical (hormone)'],
        ['Pathway', 'Along nerve fibres', 'Carried in **bloodstream**'],
        ['Speed', 'Very fast (milliseconds)', 'Slower (seconds to years)'],
        ['Duration', 'Short-lived', 'Long-lasting'],
      ],
    },
    diagram: {
      title: 'Major Human Endocrine Glands',
      ascii:
        '       (o)  Pituitary (brain base — master gland)\n' +
        '       [=]  Thyroid (neck — thyroxine, needs iodine)\n' +
        '      ^   ^ Adrenals (top of kidneys — adrenaline)\n' +
        '       <=>  Pancreas (near stomach — insulin)\n' +
        '      (o o) Ovaries / Testes (puberty hormones)',
      description: 'Vertical torso outline mapping positions of pituitary, thyroid, adrenal, pancreas, and reproductive endocrine glands.',
    },
    workedExamples: [
      {
        problem: 'Explain why health agencies recommend using iodised table salt in Nigerian kitchens.',
        steps: [
          'The **thyroid gland** needs **iodine** to manufacture **thyroxine**.',
          'Without iodine, the gland swells noticeably in the neck — causing **goitre**.',
        ],
        answer: 'Iodine enables **thyroxine** production and prevents **goitre**.',
      },
    ],
    keyPoints: [
      'Hormones travel via **blood** from **ductless glands** to target organs.',
      '**Insulin** (pancreas) lowers sugar; lack → **diabetes**.',
      '**Adrenaline** = emergency fight/flight; **Thyroxine** needs **iodine** (lack → goitre).',
      '**Nerves** = fast/short; **Hormones** = slower/long-lasting.',
    ],
    topicSummary: 'Endocrine glands secrete blood-borne hormones (insulin, adrenaline, thyroxine, growth and sex hormones) delivering slower, long-lasting chemical regulation complementing rapid nerves.',
    practiceQuestions: [
      {question: 'Define a hormone.', answer: 'A chemical messenger secreted directly into the bloodstream by a ductless (endocrine) gland.'},
      {question: 'State the gland and function of insulin.', answer: 'Pancreas; lowers blood glucose level (lack causes diabetes).'},
      {question: 'Name two effects of adrenaline on the body.', answer: 'Increases heart rate and breathing rate (also releases extra glucose to muscles).'},
      {question: 'Which mineral prevents goitre, and which hormone needs it?', answer: 'Iodine, needed to make thyroxine.'},
      {question: 'Give two differences between nervous and hormonal coordination.', answer: 'Nervous uses electrical impulses along nerves (fast, short-lived); hormonal uses chemicals in blood (slower, long-lasting).'},
      {question: 'Why is the pituitary gland called the "master gland"?', answer: 'Because its hormones regulate the activity of several other endocrine glands.'},
    ],
  },
  {
    id: 'jss2-biology-t2-s7',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'biology',
    order: 7,
    title: 'Eye & Ear Structure Basics',
    summary: 'Key parts and roles of the mammalian eye (cornea, iris, pupil, lens, retina, optic nerve) and ear (pinna, eardrum, ossicles, cochlea, balance canals).',
    readMinutes: 12,
    notes: [
      '**Eye**: **Iris** controls pupil size; **Lens** focuses light onto **Retina** (light receptors → **Optic nerve** → brain).',
      '**Ear**: **Eardrum + Ossicles (3 tiny bones)** amplify vibrations into fluid inside the **Cochlea** (**Auditory nerve** → brain).',
      '**Bonus**: Your **ear** also controls **BALANCE** via three **semicircular canals**!',
    ],
    introduction:
      'Your eyes turn light waves into vivid full-colour movies, while your ears translate vibrating air into music AND stop you falling sideways on a moving bike! Let us map both masterpiece sense organs.',
    definitions: [
      {term: 'Retina', meaning: 'Light-sensitive inner back screen of the eye containing **rods (dim light)** and **cones (colour)**.'},
      {term: 'Cochlea', meaning: 'Snail-shaped fluid-filled **inner ear** tube turning vibrations into **nerve impulses**.'},
      {term: 'Semicircular Canals', meaning: 'Three inner-ear loops detecting head movement to maintain **body balance**.'},
    ],
    formulas: [
      {label: 'Light Path & Sound Path', expression: 'Eye: Cornea -> Pupil -> Lens -> Retina -> Optic Nerve  |  Ear: Pinna -> Eardrum -> Ossicles -> Cochlea -> Auditory Nerve', notes: 'Image on the retina is **inverted** — your **brain flips it upright**!'},
    ],
    sections: [
      {
        heading: 'How the Eye Protects Itself in Bright Light',
        paragraphs: [
          'In **bright sunlight**, circular iris muscles make the **pupil shrink (constrict)** to protect the retina. In **dim dusk light**, the pupil **widens (dilates)** to capture maximum light.',
        ],
      },
      {
        heading: 'Caring for Your Eyes & Ears',
        paragraphs: [
          'Never read in dim light, never stare at the Sun, wear **sunglasses/safety goggles** when needed, NEVER poke **sharp sticks/cotton buds deep** inside ear canals, and keep earphone volume **moderate**!',
        ],
      },
    ],
    typesList: [
      {name: 'Eye Focusing Parts', description: 'Cornea (bends light) + Lens (fine focus via ciliary muscles).', example: 'Adjusts for near vs far books.'},
      {name: 'Short vs Long Sight', description: 'Short-sight (concave lens); Long-sight (convex lens).', example: 'Corrected cleanly with spectacles.'},
      {name: 'Three Ear Zones', description: 'Outer (pinna, canal), Middle (eardrum, 3 ossicles), Inner (cochlea, canals).', example: 'Eustachian tube equalises air pressure!'},
    ],
    characteristics: [
      '**Blind spot**: exact exit point of optic nerve (zero rods/cones).',
      'Three tiny ossicles: **hammer, anvil, stirrup** (smallest bones in your body!).',
      '**Rods** = dim/black-white; **Cones** = bright **colour** vision.',
    ],
    advantages: [
      'Dual precision sensors warn of danger, enable speech/reading, and preserve balance.',
    ],
    disadvantages: [
      'Loud noise blasts damage cochlear hair cells permanently; untreated eye defects impair learning.',
    ],
    table: {
      title: 'Key Parts of Eye & Ear',
      headers: ['Organ', 'Part', 'Primary Function'],
      rows: [
        ['Eye', 'Iris / Pupil', 'Controls amount of light entering eye'],
        ['Eye', 'Lens', 'Focuses light sharply onto retina'],
        ['Eye', 'Retina & Optic nerve', 'Detects light & sends signal to brain'],
        ['Ear', 'Eardrum & Ossicles', 'Vibrate and amplify sound waves'],
        ['Ear', 'Cochlea', 'Converts vibrations to nerve impulses (hearing)'],
        ['Ear', 'Semicircular canals', 'Detects motion & maintains **balance**'],
      ],
    },
    diagram: {
      title: 'Simplified Sound Pathway in the Ear',
      ascii:
        '   [ Pinna ] -> Canal -> [ Eardrum ] -> [ 3 Ossicles ] -> [ Cochlea ] -> Brain\n' +
        '   (collect)              (vibrates)      (amplify!)      (nerve signal)\n' +
        '                                                +--- [ Semicircular Canals = BALANCE ]',
      description: 'Left-to-right pathway linking outer pinna through middle-ear ossicles to cochlear hearing and balance canals.',
    },
    workedExamples: [
      {
        problem: 'Explain what happens to your pupil size when you walk out of a dark cinema into bright midday sunlight.',
        steps: [
          'Bright light could dazzle/damage the sensitive retina.',
          'The iris reflexively **constricts (shrinks) the pupil** to admit less light.',
        ],
        answer: 'The iris **shrinks (constricts) the pupil** to protect the retina from bright light.',
      },
    ],
    keyPoints: [
      'Eye path: **Cornea → Pupil → Lens → Retina → Optic nerve**.',
      '**Iris** adjusts pupil size; **retina** holds rods (dim) and cones (colour).',
      'Ear path: **Pinna → Eardrum → 3 Ossicles → Cochlea → Auditory nerve**.',
      '**Semicircular canals** control **balance** — never poke buds deep in ears!',
    ],
    topicSummary: 'The eye focuses light via cornea, iris, and lens onto the receptor-rich retina, while the ear amplifies vibrations through eardrum and ossicles into the cochlea (hearing) and semicircular canals (balance).',
    practiceQuestions: [
      {question: 'State the function of the iris in the human eye.', answer: 'It controls the size of the pupil to regulate the amount of light entering the eye.'},
      {question: 'Which part of the eye contains light-sensitive rods and cones?', answer: 'The retina.'},
      {question: 'Name the three tiny bones (ossicles) in the middle ear.', answer: 'Hammer (malleus), anvil (incus), and stirrup (stapes).'},
      {question: 'Which structure inside the ear maintains body balance?', answer: 'The semicircular canals.'},
      {question: 'What is the role of the Eustachian tube?', answer: 'It equalises air pressure on both sides of the eardrum.'},
      {question: 'Which type of lens corrects short-sightedness (myopia)?', answer: 'A concave (diverging) lens.'},
    ],
  },
  {
    id: 'jss2-biology-t2-s8',
    classLevel: 'JSS2',
    term: 'Second Term',
    subject: 'biology',
    order: 8,
    title: 'Skin Structure & Temperature Care',
    summary: 'Largest human organ: epidermis, dermis, sweat glands, blood vessels, hair/erector muscles, cooling in heat vs conserving warmth, and skin hygiene.',
    readMinutes: 11,
    notes: [
      'Skin is the **largest organ** of the body — layers: **Epidermis (outer)**, **Dermis (middle)**, **Subcutaneous fat**.',
      '**When HOT**: sweat evaporates (cooling!), blood vessels near skin **widen (vasodilation)**, hairs **lie flat**.',
      '**When COLD**: sweating stops, blood vessels **narrow (vasoconstriction)**, hairs **stand up** trapping warm air, **shivering** makes heat!',
    ],
    introduction:
      'Whether jogging under the scorching Lagos sun or stepping out into a crisp Jos Harmattan dawn, your body holds core temperature stubbornly near **37 °C**! Your **skin** acts as armour, touch sensor, vitamin factory, and smart thermostat all in one!',
    definitions: [
      {term: 'Epidermis', meaning: 'Outer protective skin layer holding **melanin** (guards against UV rays) and dead keratin cells.'},
      {term: 'Melanin', meaning: 'Brown/dark pigment protecting deep skin cells from harmful **solar UV radiation**.'},
      {term: 'Vasodilation / Vasoconstriction', meaning: '**Widening** of skin vessels to lose heat vs **narrowing** to conserve heat.'},
    ],
    formulas: [
      {label: 'Skin Thermostat Target', expression: 'Normal Human Core Temperature  ≈  37 °C (98.6 °F)', notes: 'Water **evaporating** from sweat carries heat away from skin!'},
    ],
    sections: [
      {
        heading: 'Five Vital Roles of Human Skin',
        paragraphs: [
          '1. **Protection** against germs, knocks, and UV light (**melanin**). 2. **Temperature regulation** (sweat & blood flow). 3. **Excretion** (water/salts in sweat). 4. **Sensation** (pain, touch, pressure, heat/cold receptors). 5. **Vitamin D synthesis** in gentle morning sunlight!',
        ],
      },
      {
        heading: 'Safe Skin Care Habits',
        paragraphs: [
          'Bathe daily with mild soap, moisturise dry Harmattan skin, wear clean breathable cotton, and **avoid harsh bleaching creams** (they destroy protective melanin and expose skin to cancer!).',
        ],
      },
    ],
    typesList: [
      {name: 'Sweat Glands', description: 'Produce salty sweat onto skin pores.', example: 'Evaporation cools body rapidly.'},
      {name: 'Sebaceous (Oil) Glands', description: 'Secrete oily sebum waterproofing hair/skin.', example: 'Excess oil traps bacteria → acne.'},
      {name: 'Subcutaneous Fat Layer', description: 'Inner insulating fatty cushion.', example: 'Stores energy & prevents heat loss.'},
    ],
    characteristics: [
      'Skin sheds millions of dead surface cells daily.',
      'Receptors in the dermis detect **heat, cold, pressure, touch, pain**.',
      '**Melanin** is a priceless natural sunscreen — protect it!',
    ],
    advantages: [
      'Keeps enzymes working smoothly near **37 °C** across hot and cold weather.',
    ],
    disadvantages: [
      'Cuts break germ barriers; bleaching creams and severe burns risk fatal infection.',
    ],
    table: {
      title: 'Skin Responses: Hot Day vs Cold Harmattan',
      headers: ['Structure', 'When Body Is HOT', 'When Body Is COLD'],
      rows: [
        ['Sweat glands', 'Active (sweat evaporates to cool)', 'Inactive (no sweating)'],
        ['Surface blood vessels', '**Vasodilation** (widen — lose heat)', '**Vasoconstriction** (narrow — save heat)'],
        ['Hairs / erector muscle', 'Relax & lie flat', 'Contract & stand up (traps warm air)'],
        ['Muscles', 'Normal', 'Shivering generates heat'],
      ],
    },
    diagram: {
      title: 'Cross-Section of Mammalian Skin',
      ascii:
        '      \\    (hair)     o sweat pore     /\n' +
        '   =======================================  <- Epidermis (melanin)\n' +
        '      |  [oil]   (o) [sweat]   ~nerves~\n' +
        '      |  [gland]     [gland]   ==cap==      <- Dermis\n' +
        '   ---------------------------------------\n' +
        '      o o o o  Subcutaneous Fat  o o o o    <- Insulation',
      description: 'Vertical skin slice highlighting epidermis, dermis (hair, oil/sweat glands, nerves, capillaries), and insulating fat layer.',
    },
    workedExamples: [
      {
        problem: 'Explain why fanning yourself helps you feel much cooler right after football practice.',
        steps: [
          'Moving air whisks humid vapour away from sweaty skin.',
          'Sweat **evaporates faster**, absorbing heat energy from your skin!',
        ],
        answer: 'Moving air speeds **evaporation of sweat**, carrying body heat away faster.',
      },
    ],
    keyPoints: [
      'Layers: **Epidermis** (melanin) → **Dermis** (glands, nerves, vessels) → **Subcutaneous fat**.',
      '**Hot**: sweat + vasodilation + flat hair.',
      '**Cold**: no sweat + vasoconstriction + raised hair + shivering.',
      'Skin protects, regulates temp, senses, excretes, and makes **Vitamin D**.',
    ],
    topicSummary: 'Skin safeguards the body from germs and UV rays while maintaining 37 °C via sweat evaporation, vessel dilation/constriction, hair posture, and insulating fat.',
    practiceQuestions: [
      {question: 'Name the three main layers of mammalian skin from outside inward.', answer: 'Epidermis, dermis, and subcutaneous fat layer.'},
      {question: 'State the protective role of melanin in the epidermis.', answer: 'It absorbs harmful ultraviolet (UV) rays from sunlight, protecting deep skin cells.'},
      {question: 'List three changes that cool the body on a hot sunny day.', answer: 'Increased sweating, vasodilation (widening of surface capillaries), and hairs lying flat.'},
      {question: 'Which vitamin is formed when gentle sunlight hits the skin?', answer: 'Vitamin D.'},
      {question: 'Distinguish between sweat glands and sebaceous (oil) glands.', answer: 'Sweat glands release watery sweat for cooling/excretion; sebaceous glands release oily sebum keeping skin/hair waterproof and supple.'},
      {question: 'Why are harsh skin-bleaching creams medically dangerous?', answer: 'They destroy protective melanin and thin the skin, increasing risks of burns, infections, and skin cancer.'},
    ],
  },
];
