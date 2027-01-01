import type {LessonTopic} from '../../types';

export const BIO_SS3_T1B_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-biology-t1-s2',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'biology',
    order: 5,
    title: 'Nervous Coordination & Sense Organs',
    summary:
      'Advanced impulse conduction (resting vs action potential, saltatory conduction), autonomic nervous system (sympathetic vs parasympathetic), and skin/tongue/nose sensory integration.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Step off a bus and suddenly spot a speeding car honking right beside you—before you consciously plan a move, your heart pounds, pupils widen, breathing spikes, and muscles spring onto the pavement! That emergency reflex reveals how fast electrochemical action potentials and the autonomic nervous system keep every organ synchronized.',
    definitions: [
      {term: 'Resting Potential', meaning: 'The steady electrical voltage (~−70 mV inside relative to outside) maintained across a resting neurone membrane by active Na⁺/K⁺ ion pumps.'},
      {term: 'Action Potential', meaning: 'The brief rapid reversal of membrane voltage (depolarization to ~+30 mV) travelling down an axon as a nerve impulse.'},
      {term: 'Saltatory Conduction', meaning: 'Ultra-fast "jumping" of an electrical impulse from one Node of Ranvier to the next along a myelinated axon.'},
      {term: 'Node of Ranvier', meaning: 'A tiny bare gap between adjacent fatty myelin sheath segments where ion channels concentrate to regenerate impulses rapidly.'},
      {term: 'Autonomic Nervous System (ANS)', meaning: 'The involuntary branch of the PNS controlling smooth muscles, heart rate, digestion, and glands without conscious effort.'},
      {term: 'Sympathetic Nervous System', meaning: 'The "fight-or-flight" ANS branch accelerating heart rate, breathing, and pupil dilation during danger, fear, or stress.'},
      {term: 'Parasympathetic Nervous System', meaning: 'The "rest-and-digest" ANS branch slowing heart rate, constricting pupils, and stimulating digestion during calm relaxation.'},
      {term: 'Threshold Stimulus', meaning: 'The minimum stimulus strength required to trigger a full all-or-none action potential in a neurone.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'How a Nerve Impulse Fires (All-or-None Principle)',
        paragraphs: ['Neurones communicate using rapid waves of sodium (Na⁺) and potassium (K⁺) ions crossing their membranes:'],
        bullets: [
          'Resting state: Inside of axon is negative (−70 mV); Na⁺ pumped OUT, K⁺ pumped IN via active transport (ATP required!).',
          'Depolarization: Strong stimulus opens voltage-gated Na⁺ channels → Na⁺ floods IN → inside flips briefly positive (+30 mV).',
          'Repolarization: K⁺ channels open → K⁺ rushes OUT restoring negative charge; Na⁺/K⁺ pump resets exact balance for next impulse.',
          'All-or-none law: Once threshold is reached, impulse fires at FULL strength; louder sounds or stronger pain are coded by HIGHER frequency (more impulses per second), NOT taller spikes.',
        ],
      },
      {
        heading: 'Autonomic Balance & Chemical Sense Organs (Skin, Nose, Tongue)',
        paragraphs: ['While eyes and ears map light and sound, chemical and skin receptors anchor safety and flavour:'],
        bullets: [
          'Tongue (Taste buds): Detect five primary tastes—sweet, sour, salty, bitter, and umami (savoury)—working together with nose smell for full food flavour.',
          'Nose (Olfactory epithelium): Dissolved odour molecules stimulate sensitive hair receptors sending impulses via the olfactory nerve to the brain.',
          'Skin receptors: Separate endings for touch (Meissner), deep pressure (Pacinian), pain (free nerve endings), warmth, and cold.',
        ],
      },
    ],
    typesList: [
      {name: 'Sympathetic Branch', description: 'Prepares body for emergencies ("fight or flight") using noradrenaline.', example: 'Heart races, airways widen, digestion pauses during exam fright or chasing dog.'},
      {name: 'Parasympathetic Branch', description: 'Restores calm recovery ("rest and digest") using acetylcholine.', example: 'Heart slows, saliva flows, gut digests meal smoothly during sleep.'},
      {name: 'Chemoreceptors', description: 'Detect dissolved chemical molecules in air or saliva.', example: 'Olfactory cells (nose) and taste buds (tongue).'},
      {name: 'Mechanoreceptors', description: 'Respond to physical distortion, stretch, touch, pressure, or sound wave vibration.', example: 'Skin Pacinian corpuscles & inner-ear cochlear hair cells.'},
    ],
    characteristics: [
      'Myelinated axons conduct impulses ~50× faster (up to 120 m/s) than unmyelinated axons using saltatory conduction.',
      'During the brief refractory period right after firing, an axon cannot fire again—guaranteeing impulses move one way.',
      'Pain and cold signals alert the brain to danger before permanent tissue necrosis occurs.',
    ],
    advantages: [
      'Rapid autonomic switching optimizes survival energy between intense emergencies and calm growth/digestion.',
      'Combined smell and taste prevent eating spoiled or toxic food.',
    ],
    disadvantages: [
      'Demyelinating diseases (like multiple sclerosis) destroy myelin sheaths, sharply slowing impulses and coordination.',
      'Chronic psychological stress keeps the sympathetic system over-activated, raising blood pressure and stomach ulcer risk.',
    ],
    table: {
      title: 'Sympathetic vs Parasympathetic Autonomic Effects',
      headers: ['Target Organ', 'Sympathetic ("Fight or Flight")', 'Parasympathetic ("Rest & Digest")'],
      rows: [
        ['Heart Rate', 'Increases & beats harder', 'Slows down to calm resting pace'],
        ['Eye Pupil', 'Dilates (lets in more light)', 'Constricts (sharpens close reading)'],
        ['Bronchi / Airways', 'Dilates (more O₂ to muscles)', 'Constricts gently to normal'],
        ['Digestion / Gut', 'Inhibited (blood sent to limbs)', 'Stimulated (peristalsis & enzymes rise)'],
        ['Blood Sugar (Liver)', 'Breaks glycogen → raises glucose', 'Promotes storage as glycogen'],
      ],
    },
    diagram: {
      title: 'Saltatory Conduction Along a Myelinated Axon',
      ascii:
        '      +--> Jump! -->+--> Jump! -->+--> Jump! -->+\n' +
        '  ====[ Myelin ]====|[ Myelin ]===|[ Myelin ]===> [Axon Terminal]\n' +
        '                  Node          Node\n' +
        '                of Ranvier    of Ranvier',
      description: 'Fatty myelin insulates axon stretches so electrical depolarization leaps swiftly from Node of Ranvier to Node of Ranvier.',
    },
    workedExamples: [
      {
        problem: 'Explain why food suddenly tastes almost "bland" when you catch a heavy head cold with a blocked nose.',
        steps: [
          'Tongue taste buds detect only five basic categories (sweet, sour, salty, bitter, umami).',
          'Rich food "flavour" (spicy suya, roasted plantain aroma) actually comes ~80% from volatile odour molecules reaching nasal olfactory receptors.',
          'Heavy mucus coats olfactory endings and blocks airflow, silencing smell while leaving only basic tongue taste.',
        ],
        answer: 'Blocked nasal mucus stops volatile food aromas from reaching olfactory receptors; since flavour blends smell + taste, meals feel bland.',
      },
    ],
    keyPoints: [
      'Resting potential ≈ −70 mV; Action potential depolarization flips inside positive (~+30 mV).',
      'Saltatory conduction leaps between Nodes of Ranvier for high-speed signalling.',
      'All-or-none law: stimulus strength is coded by impulse FREQUENCY, not height.',
      'Sympathetic = fight/flight (fast heart, wide pupils); Parasympathetic = rest/digest.',
      'Flavour = tongue taste buds + nasal olfactory smell combined.',
    ],
    topicSummary:
      'Advanced nervous coordination pairs rapid all-or-none ionic action potentials and saltatory conduction with balanced sympathetic and parasympathetic autonomic control. Working alongside skin, nose, and tongue receptors, this network adapts heart, lungs, gut, and posture instantly to changing danger or calm.',
    practiceQuestions: [
      {question: 'Distinguish between resting potential and action potential inside an axon.', answer: 'Resting potential (~−70 mV) is the stable polarized state with inside negative while Na⁺ stays outside; action potential (~+30 mV) is the brief electrical reversal caused when Na⁺ rushes inward during an impulse.'},
      {question: 'Explain why myelinated nerve fibres transmit impulses much faster than unmyelinated fibres.', answer: 'Myelin insulates segments so impulses jump directly between Nodes of Ranvier (saltatory conduction) instead of depolarizing every tiny patch of membrane continuously.'},
      {question: 'State the "all-or-none law" of nerve conduction.', answer: 'Any stimulus meeting threshold fires a full maximum-strength action potential; stronger stimuli trigger a higher frequency of identical impulses rather than larger spikes.'},
      {question: 'Contrast four body effects of the sympathetic and parasympathetic nervous systems.', answer: 'Sympathetic speeds heart, dilates pupils & bronchi, and pauses digestion; parasympathetic slows heart, constricts pupils & bronchi, and boosts digestion.'},
      {question: 'Name the five basic tastes detected by tongue taste buds.', answer: 'Sweet, sour, salty, bitter, and umami (savoury).'},
      {question: 'Why does a patient with severe leprosy or diabetic neuropathy injure their feet without feeling pain?', answer: 'Destroyed peripheral sensory pain receptors cannot send warning impulses to the brain, so cuts, blisters, and burns go unnoticed and become infected.'},
    ],
  },
  {
    id: 'ss3-biology-t1-s3',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'biology',
    order: 6,
    title: 'Endocrine Glands & Hormonal Control',
    summary:
      'Major human endocrine glands (pituitary, thyroid, adrenal, pancreas, gonads, parathyroid), hormones secreted, exact target effects, and over-/under-secretion disorders.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Why does a tiny pea-sized gland tucked right under your brain steer human height, puberty, breastfeeding, egg ovulation, and water balance? Welcome to the endocrine system—ductless glands that release potent chemical messengers straight into your bloodstream to sculpt growth, metabolism, mood, stress survival, and reproduction.',
    definitions: [
      {term: 'Endocrine Gland', meaning: 'A ductless gland secreting hormones directly into surrounding blood capillaries (contrast with exocrine glands like salivary/sweat glands which use ducts).'},
      {term: 'Hormone', meaning: 'A specific chemical messenger (protein, peptide, or steroid) secreted in tiny amounts by an endocrine gland that acts on distant target organs.'},
      {term: 'Pituitary Gland', meaning: 'The pea-sized "master gland" at the base of the brain controlling most other endocrine glands via tropic hormones (GH, TSH, FSH, LH, ADH, oxytocin).'},
      {term: 'Thyroxine', meaning: 'An iodine-containing hormone from the thyroid gland regulating basal metabolic rate, body warmth, and childhood brain/body growth.'},
      {term: 'Adrenaline', meaning: 'The emergency hormone poured from the adrenal medulla during fright or excitement to boost blood sugar, heart rate, and muscle oxygen.'},
      {term: 'Insulin', meaning: 'A pancreatic hormone lowering high blood glucose by telling liver and muscle cells to absorb glucose and store it as glycogen.'},
      {term: 'Goitre', meaning: 'Visible painless swelling of the thyroid gland in the front neck caused primarily by dietary iodine deficiency reducing thyroxine production.'},
      {term: 'Target Organ', meaning: 'A specific organ or tissue whose cells carry matching protein receptors allowing them to respond to a particular hormone.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Over-Secretion & Under-Secretion Diseases (WAEC High-Yield)',
        paragraphs: ['Hormones operate within razor-thin balances—too little or too much causes dramatic clinical syndromes:'],
        bullets: [
          'Growth Hormone (Pituitary): Under-secretion in children → Dwarfism (small but normal proportions); Over-secretion in children → Gigantism; Over-secretion in adults → Acromegaly (enlarged hands, feet, jaw).',
          'Thyroxine (Thyroid): Iodine lack → Simple Goitre; Severe lack in infants → Cretinism (stunted body + intellectual disability); Severe lack in adults → Myxoedema (weight gain, cold sensitivity, lethargy); Excess → Exophthalmic goitre (bulging eyes, fast heart, weight loss).',
          'Insulin (Pancreas): Deficiency or resistance → Diabetes Mellitus (high blood sugar spilling into urine, intense thirst, fatigue, slow wound healing).',
        ],
      },
      {
        heading: 'Plant Hormones (Phytohormones)',
        paragraphs: ['Plants coordinate growth toward light (phototropism) and gravity (geotropism) using chemical hormones too!'],
        bullets: [
          'Auxins (IAA): Promote stem cell elongation, apical dominance, root initiation, and bending toward sunlight (accumulate on shaded side of stem!).',
          'Gibberellins: Stimulate rapid stem elongation, break seed dormancy, and boost fruit size.',
          'Cytokinins: Stimulate cell division and delay leaf yellowing/senescence.',
          'Abscisic Acid (ABA): Growth inhibitor—closes stomata during drought and induces seed/bud dormancy.',
          'Ethylene (Ethene gas): Triggers uniform fruit ripening (used naturally by ripe bananas!).',
        ],
      },
    ],
    typesList: [
      {name: 'Pituitary ("Master Gland")', description: 'Directs thyroid, adrenals, kidneys, uterus, and gonads.', example: 'GH, TSH, FSH, LH, ADH, Prolactin, Oxytocin.'},
      {name: 'Pancreas (Dual Gland)', description: 'Both exocrine (digestive enzymes via duct) AND endocrine (Islets of Langerhans).', example: 'Insulin (lowers glucose) & Glucagon (raises glucose).'},
      {name: 'Adrenal Glands', description: 'Sit atop each kidney; power emergency stress & salt balance.', example: 'Adrenaline (medulla) & Aldosterone/Cortisol (cortex).'},
      {name: 'Gonads (Testes / Ovaries)', description: 'Drive secondary sexual traits, gametes & menstrual cycle.', example: 'Testosterone (male); Oestrogen & Progesterone (female).'},
    ],
    characteristics: [
      'Hormones travel everywhere in blood yet act ONLY on target cells carrying complementary receptor proteins.',
      'After finishing their job, hormones are broken down by the liver and excreted by the kidneys.',
      'Using iodized table salt completely prevents endemic iodine-deficiency goitre.',
    ],
    advantages: [
      'Hormonal coordination sustains long-term, smooth, body-wide regulation (growth, puberty, pregnancy, metabolism).',
      'Plant hormones allow farmers to ripen fruits uniformly, induce root cuttings, and kill broad-leaf weeds selectively.',
    ],
    disadvantages: [
      'Because hormones act slowly over long durations, endocrine tumours or deficiencies can affect the entire body before symptoms show.',
    ],
    table: {
      title: 'Quick Revision: Major Endocrine Glands, Hormones & Disorders',
      headers: ['Gland', 'Hormone(s)', 'Primary Function', 'Deficiency / Excess Effect'],
      rows: [
        ['Pituitary', 'GH, ADH, FSH, LH, TSH', 'Growth, water saving, master control', 'Dwarfism / Gigantism; Diabetes insipidus'],
        ['Thyroid', 'Thyroxine (needs Iodine)', 'Controls metabolic rate & growth', 'Goitre, Cretinism / Exophthalmic goitre'],
        ['Parathyroid', 'Parathormone', 'Raises blood calcium (Ca²⁺)', 'Muscle cramps (tetany) / weak bones'],
        ['Pancreas', 'Insulin & Glucagon', 'Balances blood glucose level', 'Diabetes mellitus (low insulin)'],
        ['Adrenal', 'Adrenaline', 'Prepares body for emergency fight/flight', 'Shock vulnerability / hypertension'],
        ['Testis / Ovary', 'Testosterone / Oestrogen', 'Puberty traits & reproduction', 'Delayed puberty / infertility'],
      ],
    },
    diagram: {
      title: 'Major Endocrine Glands Along the Human Body',
      ascii:
        '      [ Pituitary ]  <-- Base of brain ("Master Gland")\n' +
        '      [  Thyroid  ]  <-- Front of neck (uses Iodine)\n' +
        '      [ Adrenals  ]  <-- Right on top of both kidneys\n' +
        '      [ Pancreas  ]  <-- Below stomach (Insulin/Glucagon)\n' +
        '      [  Ovaries / Testes ] <-- Reproductive hormones',
      description: 'Ductless endocrine glands release hormones straight into blood to regulate distant organs.',
    },
    workedExamples: [
      {
        problem: 'Explain why a young plant stem bends TOWARD a sunny window while its root bends DOWNWARD into dark soil.',
        steps: [
          'Sunlight pushes plant AUXIN (IAA) to accumulate on the SHADED side of the stem.',
          'In STEMS, higher auxin SPEEDS UP cell elongation → shaded side grows longer than lit side → stem bends toward light (positive phototropism).',
          'In ROOTS, gravity pools auxin along the LOWER side—and high auxin INHIBITS root elongation → top side grows faster → root curves downward (positive geotropism).',
        ],
        answer: 'High auxin stimulates elongation in stems (bending toward light) but inhibits elongation in roots (bending downward with gravity).',
      },
    ],
    keyPoints: [
      'Endocrine = DUCTLESS (into blood); Exocrine = uses DUCTS (saliva, sweat, bile).',
      'Pituitary is the "master gland"; Pancreas is BOTH exocrine and endocrine.',
      'Iodine is essential for thyroxine → iodized salt prevents goitre and cretinism.',
      'Auxin stimulates stem growth but inhibits root growth.',
      'Ethylene gas ripens fruits naturally (keep unripe mangoes in a bag with a ripe banana!).',
    ],
    topicSummary:
      'Ductless endocrine glands secrete blood-borne hormones orchestrating metabolism, stress survival, glucose balance, water saving, growth, and reproduction. In plants, phytohormones like auxin, gibberellin, cytokinin, ABA, and ethylene govern tropisms, seed sprouting, and fruit ripening.',
    practiceQuestions: [
      {question: 'Distinguish between an endocrine gland and an exocrine gland with two examples of each.', answer: 'Endocrine glands are ductless and release hormones into blood (pituitary, thyroid, adrenal); exocrine glands discharge secretions through ducts (salivary, sweat, tear glands).'},
      {question: 'Why is the pancreas called a dual (mixed) gland?', answer: 'It acts as an exocrine gland pouring digestive enzymes through the pancreatic duct into the duodenum, AND as an endocrine gland releasing insulin and glucagon from Islets of Langerhans straight into blood.'},
      {question: 'State the dietary mineral lacking in simple goitre and name two food sources rich in it.', answer: 'Iodine. Rich sources: iodized table salt, sea fish/seafood, kelp/seaweed.'},
      {question: 'Distinguish between Diabetes mellitus and Diabetes insipidus.', answer: 'Diabetes mellitus results from insulin deficiency causing sweet glucose-rich urine; Diabetes insipidus results from ADH deficiency causing massive volumes of watery, sugar-free urine.'},
      {question: 'Explain why placing an unripe avocado inside a closed paper bag beside a ripe banana speeds ripening.', answer: 'Ripe bananas emit ethylene (ethene) plant hormone gas, which triggers rapid starch-to-sugar conversion and softening in the enclosed avocado.'},
      {question: 'Why do farmers avoid high-fat diet deficiencies during pregnancy to protect unborn babies from cretinism?', answer: 'Adequate maternal iodine ensures healthy fetal thyroxine production essential for normal bone elongation and brain development.'},
    ],
  },
  {
    id: 'ss3-biology-t1-s4',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'biology',
    order: 7,
    title: 'Homeostatic Diseases & First Aid',
    summary:
      'Causes, symptoms, prevention, and management of kidney stones/nephritis, diabetes mellitus, liver cirrhosis, hepatitis, heat stroke, and essential life-saving first aid.',
    readMinutes: 16,
    notes: [],
    introduction:
      'When a homeostatic organ like the kidney, liver, or pancreas breaks down—or when extreme heat, electric shock, bleeding, or choking strikes suddenly—minutes matter! Understanding major homeostatic diseases alongside calm, correct first aid can prevent permanent disability and save a human life right inside your school, home, or road.',
    definitions: [
      {term: 'First Aid', meaning: 'The immediate, temporary, life-saving care given to an injured or suddenly ill person using available materials before professional medical help arrives.'},
      {term: 'Nephritis', meaning: 'Inflammation of the kidney nephrons (often following untreated bacterial throat/skin infections or malaria), leaking blood and protein into urine.'},
      {term: 'Cirrhosis', meaning: 'Irreversible hardening and scarring of liver tissue caused mainly by chronic heavy alcohol consumption or untreated Hepatitis B/C infection.'},
      {term: 'Kidney Stones (Renal Calculi)', meaning: 'Hard crystal lumps of calcium oxalate or uric acid forming inside kidneys when urine stays overly concentrated due to low water intake.'},
      {term: 'Heat Stroke', meaning: 'A life-threatening medical emergency where body temperature surges past 40°C after thermoregulation fails under extreme heat and dehydration.'},
      {term: 'Dialysis', meaning: 'Artificial mechanical blood cleaning through a semi-permeable membrane replacing kidney filtration for patients in chronic renal failure.'},
      {term: 'CPR (Cardiopulmonary Resuscitation)', meaning: 'Emergency chest compressions and rescue breaths keeping oxygenated blood flowing to the brain when breathing and heartbeat stop.'},
      {term: 'Hypoglycaemia', meaning: 'Dangerous crash in blood sugar (< 70 mg/dL) causing trembling, cold sweats, confusion, and fainting—treated immediately with fast sugar.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Major Homeostatic Organ Diseases',
        paragraphs: ['Preventing organ failure costs far less than lifelong dialysis or transplant:'],
        bullets: [
          'Diabetes Mellitus (Type 1 vs Type 2): Type 1 (autoimmune destruction of insulin cells, needs insulin injections); Type 2 (linked to excess sugar, obesity, low exercise; managed via diet, exercise, tablets). Symptoms: frequent urination, intense thirst, fatigue, slow wound healing.',
          'Kidney Disease (Nephritis & Stones): Symptoms include puffy face/ankles, foamy bloody urine, lower-back pain. Prevention: drink plenty clean water, cut excess salt, treat strep infections early, avoid unprescribed herbal mixtures/heavy painkillers.',
          'Liver Diseases (Hepatitis B & Cirrhosis): Symptoms include yellow eyes/skin (jaundice), swollen abdomen, dark urine. Prevention: Hepatitis B vaccination, avoiding alcohol abuse, never sharing blades/needles.',
        ],
      },
      {
        heading: 'Essential Life-Saving First Aid Protocols',
        paragraphs: ['Follow the ABC rule first: check Airway (clear?), Breathing (chest rising?), and Circulation (pulse/heavy bleeding?):'],
        bullets: [
          'Severe bleeding: Apply firm direct pressure with clean folded cloth; elevate injured limb above heart; do NOT remove soaked cloths—add more on top; seek urgent hospital care.',
          'Minor burns / scalds: Flush immediately under cool running water for 10–20 minutes! NEVER apply toothpaste, palm oil, raw egg, or ice (traps heat & causes infection).',
          'Fainting: Lay flat on back, loosen tight collars, raise legs gently ~30 cm to restore brain blood flow, fan lightly.',
          'Choking (conscious adult): Give 5 firm back blows between shoulder blades, then 5 upward abdominal thrusts (Heimlich manoeuvre).',
          'Snakebite / Electrocution: For electrocution, SWITCH OFF power first before touching victim! For snakebite, keep victim calm & still, immobilize limb below heart, rush to hospital for antivenom (do NOT cut or suck wound!).',
        ],
      },
    ],
    typesList: [
      {name: 'Type 1 Diabetes', description: 'Pancreas makes zero insulin from youth; requires daily insulin injections.', example: 'Insulin-dependent diabetes.'},
      {name: 'Type 2 Diabetes', description: 'Cells resist insulin; strongly linked to sedentary lifestyle and obesity.', example: 'Managed with low-sugar diet, walking, medication.'},
      {name: 'Renal Failure / Stones', description: 'Kidneys stop clearing urea or crystallize mineral stones.', example: 'Treated by lithotripsy, hydration, or haemodialysis.'},
      {name: 'Heat Exhaustion / Stroke', description: 'Overheating after heavy sweat loss or prolonged sun exposure.', example: 'Move to shade, loosen clothes, sponge cool water, sip ORS.'},
    ],
    characteristics: [
      'Dark strong-smelling urine is an early daily warning signal of dehydration straining the kidneys.',
      'Hepatitis B vaccine safely prevents the leading viral cause of liver cirrhosis and liver cancer in Nigeria.',
      'Applying palm oil or toothpaste to burns seals heat inside deeper flesh and sparks nasty bacterial infections.',
    ],
    advantages: [
      'Correct immediate first aid stops fatal blood loss, prevents brain damage during cardiac arrest, and speeds burn healing.',
      'Regular annual screening of blood pressure, blood glucose, and urine catches silent organ diseases early while treatable.',
    ],
    disadvantages: [
      'Wrong traditional myths (cutting snakebites, giving salt water for fits, running oil on burns) worsen injuries severely.',
      'Advanced kidney failure dialysis is extremely expensive and requires sessions 3 times weekly for life.',
    ],
    table: {
      title: 'First Aid Quick Action Reference (Do’s vs Dangerous Myths)',
      headers: ['Emergency', 'CORRECT First Aid Action', 'AVOID This Dangerous Mistake'],
      rows: [
        ['Hot Water Burn', 'Cool running water for 10–20 min; clean wrap', 'NEVER put toothpaste, palm oil, or ice'],
        ['Severe Bleeding', 'Firm direct cloth pressure + elevate limb', 'Do NOT pack with dirt or leaves'],
        ['Snakebite', 'Keep calm/still; rush for hospital antivenom', 'Do NOT cut, suck venom, or tie tight tourniquet'],
        ['Electrocution', 'Switch OFF main power FIRST; call help', 'NEVER grab victim directly with bare hands'],
        ['Fainting', 'Lay flat, loosen collar, elevate legs 30 cm', 'Do NOT pour water down an unconscious throat'],
      ],
    },
    diagram: {
      title: 'First Aid Priority Check: The Golden D-R-A-B-C Sequence',
      ascii:
        '  [D] Danger   -> Is the scene safe from fire/traffic/power?\n' +
        '  [R] Response -> Tap shoulders loudly: "Are you okay?"\n' +
        '  [A] Airway   -> Tilt head gently, lift chin, clear blockage\n' +
        '  [B] Breathing-> Look, listen & feel chest for 10 seconds\n' +
        '  [C] Circulation -> Control heavy bleeding / start CPR if needed',
      description: 'Checking Danger first guarantees rescuers do not become second victims before stabilizing airway, breathing, and bleeding.',
    },
    workedExamples: [
      {
        problem: 'A student collapses unconscious on a sunny sports field during Inter-House athletics after refusing water all morning. Outline three immediate safe first aid steps.',
        steps: [
          'Check scene safety and carry/move the student straight into cool shade or airy classroom.',
          'Loosen tight sportswear/collar, lay flat (raise legs if fainting; recovery position if breathing & unconscious), and gently fan while sponging neck/armpits with cool damp cloth.',
          'Do NOT force liquids down an unconscious throat—wait until fully awake before offering cool ORS sips, and send for medical evaluation.',
        ],
        answer: 'Move to shade, loosen clothes and cool skin with damp cloths, keep safe airway position (no forced drinks while unconscious), and summon medical help immediately.',
      },
    ],
    keyPoints: [
      'Always check DANGER first before touching any injured person (especially electricity/fire).',
      'Burns = 10–20 minutes cool running water—NO toothpaste, NO oil, NO ice!',
      'Snakebite = immobilize & rush to hospital for antivenom—do NOT cut or suck.',
      'Hepatitis B vaccine + avoiding alcohol protects the liver from cirrhosis.',
      'Drink ample clean water daily to prevent kidney stones and urinary strain.',
    ],
    topicSummary:
      'Protecting homeostatic organs—kidneys, liver, and pancreas—depends on clean hydration, balanced diet, vaccination, and avoiding alcohol and unprescribed drugs. Knowing evidence-based first aid (DRABC, direct bleeding pressure, cool-water burn flushing, safe snakebite and choking response) saves lives before hospital care begins.',
    practiceQuestions: [
      {question: 'State three preventive measures against kidney stones and nephritis.', answer: 'Drink plenty of clean water daily, reduce excessive table salt intake, treat bacterial throat/skin infections promptly, and avoid abusing painkillers or unverified herbal concoctions.'},
      {question: 'Explain why toothpaste and palm oil should NEVER be applied to a fresh hot-water burn.', answer: 'They trap heat inside the burned tissue making deeper damage worse, introduce bacteria causing infection, and force doctors to scrub the burn painfully later.'},
      {question: 'State the exact meaning of the first-aid acronym DRABC.', answer: 'Danger, Response, Airway, Breathing, Circulation.'},
      {question: 'Why must a rescuer switch off electrical power BEFORE touching a person being electrocuted?', answer: 'Human bodies conduct electricity well; touching a live victim turns the rescuer into a second shock casualty. Switch off mains or push wire away with a dry wooden stick.'},
      {question: 'Distinguish between Type 1 and Type 2 diabetes mellitus.', answer: 'Type 1 occurs when the pancreas stops making insulin (usually starting young, treated with insulin injections); Type 2 involves insulin resistance strongly linked to lifestyle/obesity and often managed by diet, exercise, and tablets.'},
      {question: 'State three safe actions to take immediately if someone is bitten by a venomous snake.', answer: 'Keep the victim completely calm and still (slowing venom spread), immobilize the bitten limb below heart level, remove rings/tight shoes before swelling starts, and transport urgently to hospital for antivenom.'},
    ],
  },
  {
    id: 'ss3-biology-t1-s5',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'biology',
    order: 8,
    title: 'Development of New Organisms',
    summary:
      'Cell cleavage, morula, blastocyst, gastrulation, germ layers (ectoderm, mesoderm, endoderm), growth measurement curves, and metamorphosis/embryonic development in animals.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Within just eight weeks after fertilization, a single round human zygote transforms into a tiny beating-heart embryo with miniature eyes, fingers, brain folds, and lungs! That breathtaking construction follows an exact universal blueprint shared by frogs, chickens, and humans: cleavage, hollow blastula, three primary germ layers, and organ differentiation.',
    definitions: [
      {term: 'Zygote', meaning: 'The single diploid (2n) cell created immediately when a haploid sperm nucleus fuses with a haploid egg nucleus.'},
      {term: 'Cleavage', meaning: 'Rapid series of mitotic cell divisions splitting the zygote into smaller and smaller cells (blastomeres) without increasing overall embryo size initially.'},
      {term: 'Morula', meaning: 'A solid raspberry-shaped ball of 16–32 embryonic cells produced shortly after early cleavage divisions.'},
      {term: 'Blastocyst (Blastula)', meaning: 'A hollow fluid-filled sphere of cells ready to implant firmly into the maternal uterine wall (around Day 6–7 in humans).'},
      {term: 'Gastrulation', meaning: 'Crucial folding stage rearranging the single-layered blastula into three distinct primary germ layers: ectoderm, mesoderm, and endoderm.'},
      {term: 'Organogenesis / Differentiation', meaning: 'The specialization of unspecialized embryonic germ-layer cells into distinct tissues and organs such as brain, muscle, heart, and liver.'},
      {term: 'Growth', meaning: 'An irreversible permanent increase in dry mass, cell number, size, and complexity of an organism over time.'},
      {term: 'Extra-Embryonic Membranes', meaning: 'Protective outer support sheets (amnion, chorion, allantois, yolk sac) sheltering and nourishing vertebrate embryos.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'The Three Primary Germ Layers & What Each Builds',
        paragraphs: ['Every single organ in your adult body traces straight back to one of three embryonic germ layers:'],
        bullets: [
          'Ectoderm (Outer layer): Brain, spinal cord, nerves, outer skin epidermis, hair, nails, sweat glands, eye lens & retina.',
          'Mesoderm (Middle layer): All muscles (heart, skeletal, smooth), bone & cartilage, kidneys, blood vessels, blood cells, gonads.',
          'Endoderm (Inner layer): Lining of digestive gut tube, liver, pancreas, lining of lungs/trachea, thyroid gland.',
        ],
      },
      {
        heading: 'Measuring Growth & Sigmoid Growth Curve',
        paragraphs: ['Scientists measure growth via height/length, fresh mass, or MOST accurately via dry mass (oven-dried to remove fluctuating water):'],
        bullets: [
          'Lag phase: Slow start while embryo/cells build enzymes and organelles.',
          'Log / Exponential phase: Fastest rapid cell division and size expansion.',
          'Decelerating phase: Growth slows as adulthood approaches and space/nutrients tighten.',
          'Stationary (Plateau) phase: Adult maturity—cell replacement equals cell loss.',
          'Intermittent growth (stepped curve): Arthropods (grasshoppers, crabs) show flat horizontal plateaus interrupted by sharp vertical jumps immediately after each moult (ecdysis)!',
        ],
      },
    ],
    typesList: [
      {name: 'Amnion', description: 'Inner fluid-filled sac cushioning embryo from shock and dehydration.', example: 'Forms the "bag of waters" breaking before childbirth.'},
      {name: 'Chorion', description: 'Outermost membrane forming foetal half of the placenta for gas & nutrient exchange.', example: 'Lines inside of bird eggshell or embeds into human uterus.'},
      {name: 'Yolk Sac', description: 'Holds rich food reserves in birds/reptiles; produces earliest blood cells in humans.', example: 'Yellow yolk feeding a developing chick inside egg.'},
      {name: 'Allantois', description: 'Stores harmless uric-acid waste in shelled eggs; contributes to umbilical blood vessels in mammals.', example: 'Gas-exchange sac lining chick shell.'},
    ],
    characteristics: [
      'Fertilization happens on Day 0 → Morula (~Day 3–4) → Blastocyst implants (~Day 6–7) → Heart starts beating (~Week 4)!',
      'Dry mass is the MOST reliable growth measurement because water content shifts wildly with meals, rain, or sweating.',
      'In plants, growth occurs indefinitely at localized apical meristems (shoot/root tips) — unlike animals where growth occurs throughout the body and stops at maturity.',
    ],
    advantages: [
      'Shelled amniotic eggs allowed reptiles, birds, and egg-laying mammals to conquer dry land far from ponds.',
      'Internal placental development boosts human embryonic safety dramatically.',
    ],
    disadvantages: [
      'The first 12 weeks (organogenesis) are ultra-sensitive to teratogens—alcohol, rubella virus, smoking, or unprescribed drugs can cause permanent birth defects.',
    ],
    table: {
      title: 'Origin of Human Organs from the Three Primary Germ Layers',
      headers: ['Germ Layer', 'Position', 'Major Adult Organs Derived'],
      rows: [
        ['Ectoderm', 'Outer layer', 'Brain, spinal cord, nerves, skin epidermis, hair, eye lens'],
        ['Mesoderm', 'Middle layer', 'Heart, blood, vessels, bones, cartilage, muscles, kidneys'],
        ['Endoderm', 'Inner layer', 'Gut lining, liver, pancreas, lungs/trachea lining, thyroid'],
      ],
    },
    diagram: {
      title: 'Early Embryonic Development Sequence',
      ascii:
        '  [Zygote (1 cell)] -> [Cleavage] -> [Morula] -> [Blastocyst] -> [Gastrula]\n' +
        '                                      (solid)     (hollow!)     (3 germ\n' +
        '                                     16-32 cells  implants      layers)\n' +
        '                                                        |\n' +
        '                                                 [Organogenesis]\n' +
        '                                                 (tissues & organs)',
      description: 'Rapid cleavage splits the zygote into a solid morula, hollow implanting blastocyst, and three-layered gastrula forming all adult organs.',
    },
    workedExamples: [
      {
        problem: 'Explain why a biologist measures the DRY MASS of 50 bean seedlings—rather than just weighing fresh wet seedlings—to plot an accurate growth curve.',
        steps: [
          'Fresh mass fluctuates wildly hour to hour depending on watering, humidity, and transpiration loss.',
          'Oven-drying to constant mass removes all variable water, leaving strictly true newly synthesized organic matter (cellulose, protein, starch).',
        ],
        answer: 'Dry mass eliminates misleading daily water fluctuations, measuring only true permanent increase in organic living matter.',
      },
    ],
    keyPoints: [
      'Sequence: Zygote → Cleavage → Morula → Blastocyst → Gastrula → Organogenesis.',
      'Ectoderm = skin & nerves; Mesoderm = muscle, bone, blood, kidney; Endoderm = gut, lungs, liver.',
      'Insects grow in STEPS (intermittent curve) with vertical jumps right after moulting.',
      'Dry mass is the most accurate true measure of organism growth.',
      'First trimester is critical—avoid alcohol, tobacco, and unprescribed drugs completely.',
    ],
    topicSummary:
      'From a single zygote, cleavage, blastocyst formation, gastrulation, and differentiation construct complete multicellular organisms from three germ layers—ectoderm, mesoderm, and endoderm. Growth follows a smooth sigmoid curve in mammals and a stepped intermittent curve in moulting arthropods.',
    practiceQuestions: [
      {question: 'Arrange the following embryonic stages in correct chronological order: gastrula, zygote, blastocyst, morula.', answer: 'Zygote → Morula → Blastocyst → Gastrula.'},
      {question: 'Name two adult human organs formed from each germ layer: (a) ectoderm, (b) mesoderm, (c) endoderm.', answer: '(a) Brain/spinal cord and skin epidermis/nails; (b) Heart/blood and skeleton/muscles/kidneys; (c) Lungs/trachea lining and liver/pancreas/gut lining.'},
      {question: 'Why does the growth curve of a grasshopper look like a staircase rather than a smooth S-curve?', answer: 'Because its rigid chitin exoskeleton prevents continuous stretching; size increases in sudden jumps right after each moult (ecdysis) separated by flat plateaus.'},
      {question: 'State the main function of the amnion and yolk sac in a developing chicken egg.', answer: 'Amnion encloses watery amniotic fluid cushioning the chick embryo against shocks and drying; yolk sac holds rich food reserves fuelling embryo growth.'},
      {question: 'Why is early pregnancy (first 12 weeks) the most vulnerable period for birth defects?', answer: 'Because organogenesis (building the brain, heart, limbs, and eyes) happens rapidly during those first weeks, making developing tissues hypersensitive to alcohol, rubella, radiation, or harmful drugs.'},
      {question: 'Give two differences between growth in flowering plants and growth in mammals.', answer: 'Plant growth continues indefinitely throughout life and happens mostly at localized meristems (tips/cambium); mammal growth stops at maturity and occurs across the whole body.'},
    ],
  },
];
