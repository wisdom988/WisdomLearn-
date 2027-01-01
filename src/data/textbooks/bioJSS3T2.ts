import type {LessonTopic} from '../../types';

export const BIO_JSS3_T2_TOPICS: LessonTopic[] = [
  {
    id: 'jss3-biology-t2-s1',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'biology',
    order: 1,
    title: 'Nervous System, Brain & Reflexes',
    summary: 'Distinguish CNS vs PNS, map brain regions (cerebrum, cerebellum, medulla), and trace the lightning-fast reflex arc pathway.',
    readMinutes: 12,
    notes: [
      'CNS (Central Nervous System) = brain + spinal cord; PNS = cranial and spinal nerves.',
      'Brain parts: Cerebrum (memory, thinking, voluntary actions), Cerebellum (balance & coordination), Medulla oblongata (breathing, heartbeat — involuntary!).',
      'Three neuron types: Sensory (receptor → CNS), Relay/intermediate (inside CNS), Motor (CNS → effector muscle/gland).',
      'Reflex action = automatic, rapid, involuntary protective response bypassing conscious brain thinking!',
      'Reflex arc order: Stimulus → Receptor → Sensory neuron → Relay neuron (spinal cord) → Motor neuron → Effector → Response.',
    ],
    introduction:
      'Jerk your hand off a sizzling pot and you pull back BEFORE your brain even feels "ouch!" That split-second reflex arc saves you from deep burns by wiring straight through the spinal cord.',
    definitions: [
      { term: 'Reflex Action', meaning: 'A rapid, automatic, involuntary response protecting the body from sudden danger without conscious brain processing.' },
      { term: 'Neuron', meaning: 'A specialised nerve cell transmitting high-speed electrical impulses.' },
      { term: 'Synapse', meaning: 'The tiny junction gap between two neurons where impulses jump using chemical neurotransmitters.' },
      { term: 'Effector', meaning: 'A muscle or gland carrying out the body’s response.' },
    ],
    formulas: [
      { label: 'Reflex arc sequence', expression: 'Receptor → Sensory → Relay (spinal cord) → Motor → Effector', notes: 'Memorise this 5-step order cold!' },
    ],
    sections: [
      {
        heading: 'Three Key Parts of the Brain',
        paragraphs: [
          'The folded **cerebrum** handles speech, maths, conscious choices, and memory. The wrinkled **cerebellum** at the back coordinates smooth posture and balance (why riding a bicycle works cleanly). The **medulla oblongata** at the brainstem keeps involuntary life basics—breathing, heartbeat, swallowing—running even while you sleep!'
        ],
      },
    ],
    typesList: [
      { name: 'Sensory Neuron', description: 'Receptor → CNS.', example: 'Heat sensors in fingertips' },
      { name: 'Relay Neuron', description: 'Connects sensory to motor inside CNS.', example: 'Spinal cord junction' },
      { name: 'Motor Neuron', description: 'CNS → muscle/gland effector.', example: 'Arm muscle pulling back' },
    ],
    characteristics: [
      'Electrical nerve impulses travel ultra-fast (much faster than blood hormones).',
      'Reflexes are automatic, consistent, and protective.',
      'Chemical neurotransmitters cross synapses one way only.',
    ],
    advantages: [
      'Protects eyes (blinking), hands (hot pan), and posture instantly.',
    ],
    disadvantages: [
      'Spinal cord damage breaks communication to limbs, causing paralysis.',
    ],
    table: {
      title: 'Nervous System vs Hormonal Control',
      headers: ['Feature', 'Nervous System', 'Hormones (Endocrine)'],
      rows: [
        ['Signal type', 'Electrical impulses (+ synapse chemicals)', 'Chemical messengers in blood'],
        ['Speed', 'Very fast (milliseconds)', 'Slower (seconds to years)'],
        ['Duration', 'Very short-lived', 'Longer lasting'],
        ['Target area', 'Precise local muscle/gland', 'Wide target organs'],
      ],
    },
    diagram: {
      title: 'Simple Reflex Arc (Hot Pot Pull-Back)',
      ascii:
`   [Hot Pot] -> [Skin Receptor] -> (Sensory) -> [Spinal Cord Relay]
                                                        |
        [Hand Pulls Back!] <- [Arm Muscle] <- (Motor) <-+`,
      description: 'Routing the signal straight through the spinal cord cuts precious milliseconds compared with waiting for conscious brain decision.',
    },
    workedExamples: [
      {
        problem: 'Match the brain part damaged if a patient (a) loses balance walking, (b) forgets names, (c) stops breathing rhythmically.',
        steps: ['Balance = cerebellum; memory = cerebrum; breathing = medulla.'],
        answer: '(a) Cerebellum; (b) Cerebrum; (c) Medulla oblongata.',
      },
      {
        problem: 'Give two everyday examples of protective reflex actions.',
        steps: ['Think involuntary instant reactions.'],
        answer: 'Blinking when dust flies toward the eye; knee-jerk or pulling hand away from a sharp pin/hot iron.',
      },
      {
        problem: 'Why do nerve impulses slow slightly at a synapse?',
        steps: ['Signal switches briefly from electrical to chemical diffusion across the gap.'],
        answer: 'Chemical neurotransmitter molecules must diffuse across the tiny synaptic gap to trigger the next neuron.',
      },
    ],
    keyPoints: [
      'Cerebrum = thought/memory; Cerebellum = balance; Medulla = heartbeat/breathing.',
      'Reflex arc: Receptor → Sensory → Relay → Motor → Effector.',
      'Nervous = fast & brief; Endocrine = slower & longer-lasting.',
    ],
    topicSummary: 'The CNS and lightning-fast neurons coordinate thought, balance, breathing, and instant protective reflex arcs across the body.',
    practiceQuestions: [
      { question: 'Name the two organs forming the Central Nervous System (CNS).', answer: 'The brain and the spinal cord.' },
      { question: 'State one main function each of the cerebrum, cerebellum, and medulla oblongata.', answer: 'Cerebrum: intelligence/memory/voluntary action; Cerebellum: balance/coordination; Medulla: involuntary breathing and heartbeat.' },
      { question: 'Trace the five-step pathway of a simple reflex arc.', answer: 'Receptor → Sensory neuron → Relay neuron (spinal cord) → Motor neuron → Effector (muscle/gland).' },
      { question: 'What is a synapse?', answer: 'The tiny gap between two neurons across which chemical neurotransmitters pass nerve signals.' },
      { question: 'Give two differences between nervous control and hormonal control.', answer: 'Nervous uses fast, short-lived electrical impulses to precise targets; hormones travel slower via blood with longer-lasting broad effects.' },
      { question: 'Why is a reflex action described as involuntary?', answer: 'It occurs automatically without waiting for conscious thought or decision in the cerebrum.' },
    ],
  },
  {
    id: 'jss3-biology-t2-s2',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'biology',
    order: 2,
    title: 'Hormones & Endocrine Balance',
    summary: 'Identify key ductless endocrine glands (pituitary, thyroid, pancreas, adrenal, gonads) and understand insulin, adrenaline, and diabetes.',
    readMinutes: 11,
    notes: [
      'Hormones are chemical messengers made by DUCTLESS endocrine glands and carried directly in the BLOOD.',
      'Pituitary ("master gland") controls growth hormone and other glands.',
      'Pancreas makes insulin (lowers high blood glucose → liver stores glycogen) and glucagon (raises low blood glucose).',
      'Adrenal glands release adrenaline ("fight-or-flight" surge during fear/danger).',
      'Thyroid makes thyroxine (controls metabolism; needs IODINE to prevent goitre!).',
    ],
    introduction:
      'Why does your heart pound wildly before stepping onto a debate stage, and why do diabetics need insulin injections? Chemical hormones carried quietly in your bloodstream steer metabolism, growth, fear responses, puberty, and blood sugar around the clock.',
    definitions: [
      { term: 'Hormone', meaning: 'A chemical messenger secreted straight into the blood by an endocrine gland to regulate specific target organs.' },
      { term: 'Endocrine Gland', meaning: 'A ductless gland discharging hormones directly into the bloodstream (unlike exocrine sweat/salivary glands).' },
      { term: 'Diabetes Mellitus', meaning: 'A condition where pancreas fails to produce or respond to insulin, causing dangerously high blood sugar.' },
      { term: 'Goitre', meaning: 'Enlargement/swelling of the thyroid gland in the neck caused by dietary iodine deficiency.' },
    ],
    formulas: [
      { label: 'Blood sugar balance', expression: 'High glucose → Insulin (stores glycogen) | Low glucose → Glucagon', notes: 'Negative feedback keeps glucose steady.' },
    ],
    sections: [
      {
        heading: 'Adrenaline: The Fight-or-Flight Hormone',
        paragraphs: [
          'When startled by a barking dog, adrenal glands flood blood with adrenaline: heartbeat speeds up, breathing deepens, pupils widen, and stored liver glycogen releases extra glucose to leg muscles—instantly priming you to run faster or defend yourself!'
        ],
      },
    ],
    typesList: [
      { name: 'Pituitary (Brain base)', description: 'Master gland regulating growth & other glands.', example: 'Growth hormone' },
      { name: 'Thyroid (Neck)', description: 'Controls metabolic rate; needs iodine.', example: 'Thyroxine (deficiency = goitre)' },
      { name: 'Pancreas', description: 'Controls blood glucose levels.', example: 'Insulin (deficiency = diabetes)' },
      { name: 'Adrenal (Above kidneys)', description: 'Emergency stress surge.', example: 'Adrenaline' },
      { name: 'Ovaries / Testes', description: 'Puberty & reproductive cycles.', example: 'Oestrogen / Testosterone' },
    ],
    characteristics: [
      'Transported exclusively via blood plasma.',
      'Act slowly compared to nerves, yet effects last longer.',
      'Regulated tightly by negative feedback loops.',
    ],
    advantages: [
      'Coordinates long-term body changes (growth, puberty, metabolic balance).',
    ],
    disadvantages: [
      'Hormonal imbalances cause diabetes, dwarfism/gigantism, or goitre.',
    ],
    table: {
      title: 'Key Endocrine Glands & Hormones',
      headers: ['Gland', 'Hormone', 'Main Effect / Disorder if Low'],
      rows: [
        ['Pituitary', 'Growth hormone', 'Normal height / dwarfism if low'],
        ['Thyroid', 'Thyroxine', 'Metabolism / goitre (needs iodine)'],
        ['Pancreas', 'Insulin', 'Lowers blood glucose / diabetes'],
        ['Adrenal', 'Adrenaline', 'Fight-or-flight boost'],
        ['Testes / Ovaries', 'Testosterone / Oestrogen', 'Puberty traits & fertility'],
      ],
    },
    diagram: {
      title: 'Negative Feedback: Blood Glucose Regulation',
      ascii:
`   [Meal → High Glucose] --> [Pancreas releases INSULIN] --> [Liver stores glycogen]
   [Exercise → Low Glucose] -> [Pancreas releases GLUCAGON] -> [Releases glucose]`,
      description: 'Insulin and glucagon act oppositely to hold blood sugar safely within narrow healthy bounds.',
    },
    workedExamples: [
      {
        problem: 'Explain three body changes caused by adrenaline right before a 100 m race.',
        steps: ['Heart, lungs, and glucose mobilisation all surge.'],
        answer: 'Faster heartbeat, quicker deeper breathing, and release of extra glucose from the liver to muscles.',
      },
      {
        problem: 'Why is table salt in Nigeria iodised?',
        steps: ['Thyroid needs iodine to make thyroxine.'],
        answer: 'To supply iodine needed for thyroxine synthesis and prevent goitre.',
      },
      {
        problem: 'What happens to excess glucose in the blood when insulin acts?',
        steps: ['Insulin drives liver & muscle storage.'],
        answer: 'The liver converts excess soluble glucose into insoluble glycogen for safe storage.',
      },
    ],
    keyPoints: [
      'Endocrine glands are DUCTLESS and release straight into blood.',
      'Insulin lowers blood glucose (missing = diabetes).',
      'Thyroxine needs iodine (missing = goitre).',
      'Adrenaline drives rapid fight-or-flight readiness.',
    ],
    topicSummary: 'Hormones maintain steady metabolism, blood sugar, growth, puberty, and emergency readiness through ductless glands regulated by balanced feedback.',
    practiceQuestions: [
      { question: 'Define a hormone and explain what "ductless gland" means.', answer: 'A chemical messenger released directly into the bloodstream by a gland that has no tube/duct carrying its secretion.' },
      { question: 'Which gland is called the "master gland" and why?', answer: 'The pituitary gland, because it secretes hormones controlling several other endocrine glands.' },
      { question: 'Name the hormone that lowers high blood glucose and the disorder if it is lacking.', answer: 'Insulin; lacking it causes diabetes mellitus.' },
      { question: 'What mineral deficiency leads to goitre?', answer: 'Iodine deficiency.' },
      { question: 'State two visible effects of adrenaline during sudden fear.', answer: 'Increased heart rate, rapid breathing, widened pupils, and trembling/sweaty palms.' },
      { question: 'Name the male and female sex hormones produced by testes and ovaries.', answer: 'Testosterone (testes) and oestrogen/progesterone (ovaries).' },
    ],
  },
  {
    id: 'jss3-biology-t2-s3',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'biology',
    order: 3,
    title: 'Human Reproduction & Family Health',
    summary: 'Identify male and female reproductive structures, trace fertilisation and the menstrual cycle, and understand STIs, HIV/AIDS myths, and healthy family choices.',
    readMinutes: 11,
    notes: [
      'Male gametes (sperm) form in testes; female gametes (ova/eggs) mature in ovaries.',
      'Fertilisation normally happens inside the OVIDUCT (Fallopian tube), NOT the uterus!',
      'Implantation embeds the early embryo inside the soft thickened lining of the UTERUS (womb).',
      'Placenta exchanges O₂, glucose, and CO₂/wastes between mother and foetus without mixing blood directly.',
      'HIV spreads through unprotected sex, infected blood/sharps, and mother-to-child—NEVER via shaking hands, hugging, sharing plates, or mosquitoes!',
    ],
    introduction:
      'Accurate scientific knowledge about human reproduction, menstrual hygiene, prenatal care, and STI prevention empowers teenagers to respect their bodies, reject harmful myths, and make healthy life decisions.',
    definitions: [
      { term: 'Fertilisation', meaning: 'Fusion of a haploid male sperm nucleus with a haploid female ovum nucleus to form a diploid zygote.' },
      { term: 'Placenta', meaning: 'Disk-shaped exchange organ linking mother and foetus for nutrients, oxygen, and waste removal (no direct blood mixing!).' },
      { term: 'Menstrual Cycle', meaning: 'Roughly 28-day monthly cycle preparing the uterine lining for possible pregnancy, shedding it if unfertilised.' },
      { term: 'HIV / AIDS', meaning: 'Human Immunodeficiency Virus weakening immune cells; AIDS is the advanced illness stage if untreated.' },
    ],
    formulas: [
      { label: 'Development timeline', expression: 'Zygote (oviduct) → Embryo (implants in uterus) → Foetus (~9 months)', notes: 'Gestation lasts roughly 38–40 weeks.' },
    ],
    sections: [
      {
        heading: 'Protecting Reproductive & Family Health',
        paragraphs: [
          'Good menstrual hygiene uses clean sanitary pads changed regularly and daily bathing. Avoiding risky behaviour, never sharing unsterilised razor blades or syringes, and relying on verified medical clinics protect young people from STIs (syphilis, gonorrhoea, HIV). Pregnant mothers need balanced iron/protein diets, antenatal clinic check-ups, and zero alcohol or tobacco.'
        ],
      },
    ],
    typesList: [
      { name: 'Oviduct (Fallopian Tube)', description: 'Site of fertilisation.', example: 'Cilia sweep egg toward uterus' },
      { name: 'Uterus (Womb)', description: 'Site of implantation & foetal growth.', example: 'Thick muscular wall' },
      { name: 'Placenta & Umbilical Cord', description: 'Nutrient/O₂ exchange & waste removal.', example: 'Protects foetus from maternal pressure' },
    ],
    characteristics: [
      'Ovulation happens around Day 14 of a typical 28-day cycle.',
      'Mother’s and baby’s blood NEVER mix directly inside the placenta.',
      'HIV cannot spread via casual touch, cups, toilets, or mosquitoes.',
    ],
    advantages: [
      'Fact-based health education cuts stigma, teen pregnancy, and preventable STIs.',
    ],
    disadvantages: [
      'Myths around HIV/menstruation cause unfair shame and delayed medical care.',
    ],
    table: {
      title: 'Key Reproductive Organs & Exact Roles',
      headers: ['Organ', 'Function'],
      rows: [
        ['Testes', 'Produce sperm cells & testosterone'],
        ['Ovaries', 'Produce egg cells (ova) & oestrogen/progesterone'],
        ['Oviduct', 'Normal site of fertilisation'],
        ['Uterus', 'Houses & nourishes developing embryo/foetus'],
        ['Placenta', 'Diffuses O₂/food in and CO₂/urea out'],
      ],
    },
    diagram: {
      title: 'From Fertilisation to Birth',
      ascii:
`   [Ovary: egg] -> [Oviduct: fertilisation!] -> [Uterus: implantation]
                                                         |
                         [Birth (~9 months)] <-- [Foetus + Placenta]`,
      description: 'Fertilisation occurs high inside the oviduct before the dividing embryo travels down and implants inside the uterus lining.',
    },
    workedExamples: [
      {
        problem: 'Why must maternal blood and foetal blood NOT mix directly inside the placenta?',
        steps: ['Mother’s higher blood pressure and differing blood groups would harm the baby.'],
        answer: 'To protect the fragile foetus from the mother’s higher blood pressure and prevent dangerous blood-group clumping.',
      },
      {
        problem: 'State three TRUE ways HIV spreads and three myths of how it does NOT spread.',
        steps: ['Blood/body fluids only vs casual everyday contact.'],
        answer: 'True: unprotected sex, unsterilised needles/infected blood, mother-to-child. Myths (cannot spread): hugging/shaking hands, sharing cutlery, mosquito bites.',
      },
      {
        problem: 'Give two reasons why antenatal clinic visits are essential during pregnancy.',
        steps: ['Tracks baby growth & screens iron/malaria/BP.'],
        answer: 'Monitors foetal growth/maternal blood pressure and supplies malaria prevention, vitamins, and safe delivery planning.',
      },
    ],
    keyPoints: [
      'Fertilisation = oviduct; Implantation = uterus.',
      'Placenta swaps O₂/food/wastes WITHOUT mixing blood.',
      'HIV NEVER spreads by casual touch, food sharing, or mosquitoes.',
    ],
    topicSummary: 'Understanding reproductive organs, fertilisation, placental care, and science-based STI/HIV prevention builds respect, destroys myths, and protects healthy families.',
    practiceQuestions: [
      { question: 'Where in the female body does fertilisation normally take place?', answer: 'In the oviduct (Fallopian tube).' },
      { question: 'State two functions of the placenta.', answer: 'Supplies oxygen and nutrients to the foetus and removes carbon dioxide and urea waste (without mixing blood).' },
      { question: 'Define ovulation and state roughly when it occurs in a 28-day cycle.', answer: 'Release of a mature egg from an ovary, occurring around Day 14.' },
      { question: 'List three myths about how HIV is transmitted.', answer: 'Sharing plates/cups, shaking hands or hugging, and mosquito bites (HIV cannot spread via any of these).' },
      { question: 'State two healthy habits a pregnant woman should follow.', answer: 'Attend regular antenatal check-ups, eat a balanced iron/protein diet, and avoid alcohol, smoking, and unprescribed drugs.' },
      { question: 'Why is the amniotic fluid around the foetus important?', answer: 'It acts as a shock absorber cushioning the developing baby against bumps and keeps temperature steady.' },
    ],
  },
  {
    id: 'jss3-biology-t2-s4',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'biology',
    order: 4,
    title: 'Heredity, Genes & DNA Intro',
    summary: 'Trace chromosomes → DNA → genes, contrast dominant vs recessive alleles, and solve simple monohybrid Punnett-square crosses.',
    readMinutes: 12,
    notes: [
      'DNA (double-helix molecule) forms chromosomes inside the nucleus; short sections coding for traits are GENES.',
      'Different versions of the same gene are called ALLELES (e.g., T = tall dominant, t = short recessive).',
      'Dominant allele (capital T) masks recessive (lowercase t) whenever present; recessive trait shows ONLY in tt.',
      'Genotype = letter code (TT, Tt, tt); Phenotype = physical visible trait (Tall, Short).',
      'Monohybrid cross Tt × Tt gives genotype ratio 1 TT : 2 Tt : 1 tt and phenotype ratio 3 Tall : 1 Short!',
    ],
    introduction:
      'Why do you share your mother’s eyes, your father’s smile, or a sickle-cell trait passed silently from both parents? Gregor Mendel’s pea-plant rules and DNA genetics decode exactly how traits travel across generations.',
    definitions: [
      { term: 'Gene', meaning: 'A short segment of DNA on a chromosome carrying instructions for a specific inherited trait.' },
      { term: 'Allele', meaning: 'An alternative version of a gene (e.g., T for tall, t for short).' },
      { term: 'Genotype vs Phenotype', meaning: 'Genotype = exact allele letters (Tt); Phenotype = outward physical appearance (Tall).' },
      { term: 'Homozygous / Heterozygous', meaning: 'Homozygous = identical alleles (TT or tt); Heterozygous = different alleles (Tt, carrier).' },
    ],
    formulas: [
      { label: 'Classic Tt × Tt ratios', expression: 'Genotype: 1 TT : 2 Tt : 1 tt  |  Phenotype: 3 Dominant : 1 Recessive', notes: 'Guaranteed BECE/WAEC exam favourite!' },
    ],
    sections: [
      {
        heading: 'Sickle Cell Trait (AS × AS) Example in Nigeria',
        paragraphs: [
          'Understanding Punnett squares saves lives! Two healthy carriers (**AS × AS**) have a **25% (1 in 4) chance** each pregnancy of having a child with **SS (sickle cell anaemia)**, 50% AS (healthy carrier), and 25% AA (normal). That is why knowing genotypes BEFORE marriage is vital public health advice in Nigeria!'
        ],
      },
    ],
    typesList: [
      { name: 'Dominant Allele (T)', description: 'Shows even with one copy (TT or Tt).', example: 'Tall pea stem, normal haemoglobin A' },
      { name: 'Recessive Allele (t)', description: 'Shows ONLY when two copies meet (tt).', example: 'Short stem, sickle-cell S' },
      { name: 'Carrier (Heterozygous)', description: 'Carries hidden recessive allele (Tt or AS).', example: 'Healthy AS parent' },
    ],
    characteristics: [
      'Genes come in pairs (one from mother’s egg, one from father’s sperm).',
      'Always define letters cleanly before drawing a Punnett square.',
      'A homozygous dominant × recessive cross (TT × tt) yields 100% Tt offspring.',
    ],
    advantages: [
      'Pre-marital genotype testing empowers families to prevent painful sickle cell crises.',
    ],
    disadvantages: [
      'Confusing genotype (letters) with phenotype (words) loses marks instantly.',
    ],
    table: {
      title: 'Sickle Cell Cross Outcomes (AS × AS)',
      headers: ['Genotype', 'Fraction / %', 'Condition'],
      rows: [
        ['AA', '1/4 (25%)', 'Normal haemoglobin'],
        ['AS', '2/4 (50%)', 'Healthy carrier'],
        ['SS', '1/4 (25%)', 'Sickle cell disease'],
      ],
    },
    diagram: {
      title: 'Punnett Square for Tt × Tt',
      ascii:
`          |   T   |   t
      ----+-------+-------
        T |  TT   |  Tt
      ----+-------+-------
        t |  Tt   |  tt     => 3 Tall : 1 Short (75% : 25%)`,
      description: 'Each box pairs one gamete allele from Parent 1 with one from Parent 2, giving exact offspring probabilities.',
    },
    workedExamples: [
      {
        problem: 'Cross a pure tall pea plant (TT) with a short plant (tt). State genotypes and phenotypes of all F₁ offspring.',
        steps: ['All boxes pair T with t → 100% Tt.'],
        answer: 'Genotype: 100% Tt (heterozygous). Phenotype: 100% Tall.',
      },
      {
        problem: 'Two brown-eyed parents (Bb × Bb) have children (B = brown dominant, b = blue recessive). Find the probability of a blue-eyed child.',
        steps: ['Offspring: BB, Bb, Bb, bb → 1 out of 4 is bb.'],
        answer: '1/4 (25%).',
      },
      {
        problem: 'Arrange smallest to largest: chromosome, gene, nucleus, cell.',
        steps: ['Order from tiny DNA segment outward to whole cell.'],
        answer: 'gene → chromosome → nucleus → cell.',
      },
    ],
    keyPoints: [
      'DNA → genes → chromosomes inside nucleus.',
      'Genotype = letters (Tt); Phenotype = trait (Tall).',
      'Tt × Tt → 1:2:1 genotype, 3:1 phenotype.',
      'AS × AS → 25% AA, 50% AS, 25% SS.',
    ],
    topicSummary: 'Inherited traits pass via DNA genes and paired alleles from both parents; simple Punnett squares predict exact ratios for both crops and crucial human genotypes like AS/SS.',
    practiceQuestions: [
      { question: 'Distinguish between genotype and phenotype.', answer: 'Genotype is the genetic allele combination (e.g., Tt); phenotype is the observable physical trait (e.g., tall).' },
      { question: 'Define dominant and recessive alleles.', answer: 'A dominant allele masks a recessive allele when present together; a recessive allele expresses only when homozygous (two copies).' },
      { question: 'In an AS × AS cross, what percentage chance exists of an SS child?', answer: '25% (1 in 4).' },
      { question: 'What is a homozygous organism? Give an example.', answer: 'An organism carrying two identical alleles for a trait (e.g., TT or tt).' },
      { question: 'Complete cross: Tt × tt. State the phenotypic ratio.', answer: '2 Tt : 2 tt ⇒ 1 Tall : 1 Short (50% each).' },
      { question: 'Where inside a cell are chromosomes located?', answer: 'Inside the nucleus.' },
    ],
  },
  {
    id: 'jss3-biology-t2-s5',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'biology',
    order: 5,
    title: 'Variation, Adaptation & Evolution Intro',
    summary: 'Contrast continuous vs discontinuous variation, link genetic variation to natural selection, and understand camouflage and antibiotic resistance.',
    readMinutes: 10,
    notes: [
      'Variation = differences among individuals of the same species.',
      'Continuous variation (height, mass, shoe size) shows smooth range → histogram bell curve (influenced by genes + environment).',
      'Discontinuous variation (blood group, tongue rolling, sex) falls into clear separate groups → bar chart (genes ONLY).',
      'Natural selection ("survival of the fittest"): better-adapted individuals survive, reproduce, and pass advantageous genes onward.',
      'Overuse/incomplete antibiotics drive rapid evolution of resistant bacteria!',
    ],
    introduction:
      'Look around your classroom: no two pupils share the exact same height, fingerprint, voice, or blood group! That natural variety is not accidental—it gives species the raw material to adapt and survive changing environments.',
    definitions: [
      { term: 'Variation', meaning: 'Observable or genetic differences among individuals belonging to the same species.' },
      { term: 'Continuous Variation', meaning: 'Traits spanning an unbroken spectrum between extremes (e.g., height, weight).' },
      { term: 'Discontinuous Variation', meaning: 'Traits falling cleanly into distinct separate categories with no intermediates (e.g., ABO blood group).' },
      { term: 'Natural Selection', meaning: 'Process where individuals better adapted to their environment survive longer and pass helpful alleles to offspring.' },
    ],
    formulas: [
      { label: 'Natural selection steps', expression: 'Variation → Competition → Better adapted survive → Reproduce → Pass trait', notes: 'Slow cumulative shift across generations.' },
    ],
    sections: [
      {
        heading: 'Camouflage & Antibiotic Resistance',
        paragraphs: [
          'A grasshopper matching green leaves escapes sharp-eyed lizards better than a bright yellow mutant, living to breed more green offspring. Likewise, stopping prescribed antibiotics halfway kills only weak bacteria while tougher mutated bacteria survive and multiply into resistant super-strains!'
        ],
      },
    ],
    typesList: [
      { name: 'Continuous Variation', description: 'Measured scale; genes + diet/environment.', example: 'Height, skin tone, mass, IQ' },
      { name: 'Discontinuous Variation', description: 'Distinct boxes; genes strictly.', example: 'Blood group (A/B/AB/O), sex, fingerprints' },
    ],
    characteristics: [
      'Fingerprints are unique even between identical twins.',
      'Natural selection acts on existing genetic variation — organisms cannot "choose" to mutate.',
    ],
    advantages: [
      'Diverse populations survive droughts, diseases, and shifting climates.',
    ],
    disadvantages: [
      'Pesticide/antibiotic resistance evolves quickly when chemicals are misused.',
    ],
    table: {
      title: 'Continuous vs Discontinuous Variation',
      headers: ['Feature', 'Continuous', 'Discontinuous'],
      rows: [
        ['Intermediates?', 'Yes (smooth range)', 'No (distinct categories)'],
        ['Caused by', 'Many genes + environment', 'Single/few genes ONLY'],
        ['Best graph', 'Histogram / bell curve', 'Bar chart with gaps'],
        ['Examples', 'Height, weight, leaf length', 'Blood group, tongue rolling'],
      ],
    },
    diagram: {
      title: 'Bell Curve (Continuous) vs Bars (Discontinuous)',
      ascii:
`   Continuous (Height)           Discontinuous (Blood Group)
         __█__                         █
      __█     █__                   █  █     █
   __█           █__                █  █  █  █
   Short  Avg   Tall                A  O  B  AB`,
      description: 'Continuous traits peak smoothly around an average; discontinuous traits separate cleanly into fixed distinct bars.',
    },
    workedExamples: [
      {
        problem: 'Classify each trait as continuous or discontinuous: (a) blood group, (b) hand span, (c) tongue rolling.',
        steps: ['Check for smooth measurable intermediates vs fixed categories.'],
        answer: '(a) Discontinuous; (b) Continuous; (c) Discontinuous.',
      },
      {
        problem: 'Explain why skipping the last two days of prescribed antibiotics is dangerous.',
        steps: ['Toughest bacteria survive and reproduce resistant offspring.'],
        answer: 'Partially treated infections leave resistant mutant bacteria alive to multiply, making future infections far harder to cure.',
      },
      {
        problem: 'Name two causes of variation within a species.',
        steps: ['Genetic mixing + environmental differences.'],
        answer: 'Genetic differences (meiosis/fertilisation/mutations) and environmental factors (diet, sunlight, exercise).',
      },
    ],
    keyPoints: [
      'Continuous = smooth range (height, mass); Discontinuous = clear boxes (blood group).',
      'Natural selection passes traits of better-adapted survivors onward.',
      'Always finish prescribed antibiotic courses completely.',
    ],
    topicSummary: 'Genetic and environmental variation fuels natural selection, helping well-adapted organisms survive while reminding us to use antibiotics responsibly.',
    practiceQuestions: [
      { question: 'Differentiate continuous and discontinuous variation with one example each.', answer: 'Continuous has an unbroken range affected by genes + environment (height); discontinuous has distinct separate categories controlled by genes alone (blood group).' },
      { question: 'State the main idea of Darwin’s natural selection.', answer: 'Individuals with traits best suited to their environment survive and reproduce more successfully, passing those helpful traits to offspring.' },
      { question: 'Why is a patient told to complete an entire antibiotic course?', answer: 'To kill all harmful bacteria including tougher mutants, preventing antibiotic-resistant strains from evolving.' },
      { question: 'How does camouflage act as an adaptation for prey animals?', answer: 'It blends them into their background so predators struggle to spot them.' },
      { question: 'Give one human trait controlled purely by genes (discontinuous) and one influenced by diet (continuous).', answer: 'Genes only: blood group (or sex); Influenced by diet: body mass/height.' },
      { question: 'What is a mutation?', answer: 'A sudden random change in the DNA sequence of a gene or chromosome.' },
    ],
  },
  {
    id: 'jss3-biology-t2-s6',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'biology',
    order: 6,
    title: 'Ecology: Biomes of Nigeria',
    summary: 'Locate Nigeria’s major biomes (Mangrove, Tropical Rainforest, Guinea/Sudan/Sahel Savannas, Montane) and match rainfall, plants, and animals.',
    readMinutes: 10,
    notes: [
      'Nigeria’s biomes shift smoothly south → north as annual rainfall drops from > 2,500 mm to < 500 mm.',
      'Mangrove Swamp (coastal Niger Delta/Lagos): salt-tolerant prop roots, mudskippers, crabs.',
      'Tropical Rainforest (South: Ondo, Edo, Cross River): tall layered canopy, mahogany, oil palm, monkeys.',
      'Savannas (Guinea → Sudan → Sahel northward): grasslands with scattered baobab, acacia, shea butter, antelopes, grazing cattle.',
      'Montane (Jos/Mambilla/Obudu plateaus): cooler high altitude grasslands.',
    ],
    introduction:
      'Drive straight north from coastal Lagos up to Sokoto and the landscape transforms dramatically—from swampy mangrove creeks and towering rainforest mahogany into sunlit savanna grasslands dotted with giant baobabs and hardy thorny acacia!',
    definitions: [
      { term: 'Biome', meaning: 'A large regional ecosystem defined primarily by climate (rainfall & temperature) and dominant vegetation.' },
      { term: 'Canopy', meaning: 'The thick upper leafy roof formed by interlocking tall rainforest tree crowns.' },
      { term: 'Sahel Savanna', meaning: 'Nigeria’s driest far-northern semi-arid grassland belt bordering the Sahara desert.' },
    ],
    formulas: [
      { label: 'South → North rainfall trend', expression: 'Mangrove > Rainforest > Guinea > Sudan > Sahel', notes: 'Rainfall drives plant height and tree density!' },
    ],
    sections: [
      {
        heading: 'How Vegetation Tracks Rainfall Across Nigeria',
        paragraphs: [
          'Southern **rainforests** grow three tall tree layers rich in epiphytes, cocoa, rubber, and oil palm. Moving through the Middle Belt (**Guinea Savanna**), thick tall elephant grass and scattered fire-resistant locust bean and shea trees appear. Farther north (**Sudan** and **Sahel**), trees shrink, grow tiny thorny leaves and thick corky bark to survive months of drought.'
        ],
      },
    ],
    typesList: [
      { name: 'Mangrove Swamp', description: 'Brackish tidal coast; prop roots.', example: 'Niger Delta, Lagos creeks' },
      { name: 'Tropical Rainforest', description: 'Heavy rain, evergreen dense canopy.', example: 'Cross River, Edo, Ogun' },
      { name: 'Savannas (Guinea/Sudan/Sahel)', description: 'Grasses + scattered drought-hardy trees.', example: 'Benue, Kaduna, Kano, Borno' },
      { name: 'Montane Grassland', description: 'Cool highland plateau.', example: 'Jos, Mambilla, Obudu' },
    ],
    characteristics: [
      'Annual rainfall decreases steadily from south to north.',
      'Baobab trunks store massive water for dry-season survival.',
      'Bush burning destroys young saplings across savannas.',
    ],
    advantages: [
      'Diverse Nigerian biomes support varied crops: cocoa/oil palm (south), yams/maize (middle), groundnuts/millet (north).',
    ],
    disadvantages: [
      'Desertification pushes southward rapidly when northern trees are felled for firewood.',
    ],
    table: {
      title: 'Nigeria’s Biomes South → North',
      headers: ['Biome', 'Key Vegetation', 'Typical Animals', 'Major Crops'],
      rows: [
        ['Mangrove Swamp', 'Red/white mangroves', 'Mudskippers, crabs, herons', 'Fishing / aquaculture'],
        ['Rainforest', 'Mahogany, iroko, oil palm', 'Monkeys, snails, forest birds', 'Cocoa, rubber, cassava'],
        ['Guinea Savanna', 'Tall grass, shea, locust bean', 'Antelopes, guinea fowl', 'Yam, maize, soybean'],
        ['Sudan / Sahel', 'Short grass, baobab, acacia', 'Camels, cattle, goats', 'Millet, sorghum, groundnut'],
      ],
    },
    diagram: {
      title: 'Nigeria Rainfall & Biome Gradient',
      ascii:
`   NORTH (Dry <500mm)   : Sahel  (thorny acacia, camels)
                        : Sudan  (baobab, millet/cattle)
   MIDDLE               : Guinea (tall grass, yams/maize)
   SOUTH (Wet >2500mm)  : Rainforest (tall canopy, cocoa)
   COAST                : Mangrove Swamp (prop roots, creeks)`,
      description: 'Latitude and Atlantic moisture shape every ecological zone from the Delta up to the Sahara edge.',
    },
    workedExamples: [
      {
        problem: 'Explain why baobab trees in northern Nigeria survive a 6-month dry season effortlessly.',
        steps: ['Massive water-storing trunk + shedding leaves during drought cuts water loss.'],
        answer: 'Their huge swollen trunks store rainwater and they shed leaves in the dry season to minimise transpiration.',
      },
      {
        problem: 'Which biome supports Nigeria’s largest cocoa and oil-palm plantations?',
        steps: ['Both require heavy year-round rainfall.'],
        answer: 'Tropical rainforest.',
      },
      {
        problem: 'Why do mangrove trees grow breathing roots sticking upward above mud?',
        steps: ['Waterlogged tidal mud holds almost zero dissolved oxygen.'],
        answer: 'To absorb oxygen directly from the air at low tide because salty tidal mud lacks oxygen.',
      },
    ],
    keyPoints: [
      'South → North: Mangrove → Rainforest → Guinea → Sudan → Sahel.',
      'Rainfall falls sharply moving northward.',
      'Match crops & adaptations accurately to each zone.',
    ],
    topicSummary: 'Nigeria’s remarkable north–south rainfall gradient produces distinct mangrove, rainforest, savanna, and montane biomes shaping agriculture and wildlife across the country.',
    practiceQuestions: [
      { question: 'List Nigeria’s main biomes in order from the Atlantic coast northward.', answer: 'Mangrove swamp, tropical rainforest, Guinea savanna, Sudan savanna, and Sahel savanna (plus montane plateaus).' },
      { question: 'State two adaptations of northern acacia or baobab trees to dry seasons.', answer: 'Small/thorny leaves reducing water loss, thick fire-resistant bark, deep roots, or swollen water-storing trunks.' },
      { question: 'Name two states found in the tropical rainforest zone.', answer: 'Cross River, Edo, Ondo, Ogun, Rivers (any two).' },
      { question: 'Why is the Sahel savanna vulnerable to desertification?', answer: 'Very low rainfall combined with overgrazing and cutting trees for firewood exposes dry soil to wind erosion.' },
      { question: 'Which biome features cool highland temperatures suited to cattle ranching and potatoes?', answer: 'Montane grassland (e.g., Jos, Obudu, and Mambilla plateaus).' },
      { question: 'How does rainfall differ between Port Harcourt and Maiduguri?', answer: 'Port Harcourt receives heavy tropical rain (>2,500 mm/yr); Maiduguri receives far less (<650 mm/yr) with a long dry season.' },
    ],
  },
  {
    id: 'jss3-biology-t2-s7',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'biology',
    order: 7,
    title: 'Population, Competition & Succession',
    summary: 'Estimate population density with quadrats, compare intraspecific vs interspecific competition, and trace primary/secondary ecological succession.',
    readMinutes: 10,
    notes: [
      'Population = all members of the SAME species living together in a given habitat.',
      'Population density = total number of individuals ÷ area of habitat (e.g., plants per m²).',
      'Competition: intraspecific (same species — fiercest!) vs interspecific (different species).',
      'Ecological succession = gradual orderly replacement of simple pioneer plants (lichens/mosses) by mature climax forest.',
      'Secondary succession (after fire/farm clearing) is MUCH faster than primary succession (bare rock) because soil already exists!',
    ],
    introduction:
      'Leave an abandoned school farm untouched for ten years and weeds quickly turn into tall shrubs, then young trees, then dense woodland! Ecology tracks how populations grow, compete, and transform habitats over time.',
    definitions: [
      { term: 'Population', meaning: 'All organisms of the same species inhabiting a particular area at a given time.' },
      { term: 'Quadrat', meaning: 'A square sampling frame (e.g., 1 m × 1 m) tossed randomly to estimate plant populations.' },
      { term: 'Ecological Succession', meaning: 'Gradual sequential change in species composition of a habitat leading to a stable climax community.' },
      { term: 'Pioneer Species', meaning: 'First hardy organisms (e.g., lichens, mosses) colonising barren land to begin soil formation.' },
    ],
    formulas: [
      { label: 'Quadrat estimate', expression: 'Total pop. ≈ mean count per quadrat × (total field area ÷ quadrat area)', notes: 'Toss randomly multiple times to avoid bias!' },
    ],
    sections: [
      {
        heading: 'Biotic Interactions & Carrying Capacity',
        paragraphs: [
          'Populations cannot expand forever because food, water, space, light, and predators set a ceiling (**carrying capacity**). **Intraspecific** competition (two goats fighting for the same grass) is fiercer than **interspecific** competition because identical species need the exact same resources.'
        ],
      },
    ],
    typesList: [
      { name: 'Primary Succession', description: 'Starts on bare rock/lava; takes centuries.', example: 'Lichens → moss → grass → forest' },
      { name: 'Secondary Succession', description: 'Starts on existing soil after clearing/fire; faster.', example: 'Abandoned farmland turning back to bush' },
      { name: 'Mutualism / Parasitism', description: 'Both benefit vs one harms host.', example: 'Bees & flowers vs tapeworm & human' },
    ],
    characteristics: [
      'Random quadrat throws eliminate personal bias.',
      'Climax community stays relatively stable unless disturbed.',
    ],
    advantages: [
      'Sampling lets ecologists estimate thousands of plants without counting every blade.',
    ],
    disadvantages: [
      'Quadrats work poorly for fast-moving animals (use capture–recapture instead).',
    ],
    table: {
      title: 'Primary vs Secondary Succession',
      headers: ['Feature', 'Primary', 'Secondary'],
      rows: [
        ['Starting surface', 'Bare rock (no soil)', 'Existing soil after disturbance'],
        ['Pioneer species', 'Lichens & mosses', 'Weeds & hardy grasses'],
        ['Speed', 'Very slow (hundreds of years)', 'Much faster (years to decades)'],
      ],
    },
    diagram: {
      title: 'Classic Ecological Succession Ladder',
      ascii:
`   [Bare Rock/Soil] -> [Pioneers] -> [Grasses] -> [Shrubs] -> [Climax Forest]`,
      description: 'Each plant wave enriches soil depth and shade, making way for taller, longer-lived species.',
    },
    workedExamples: [
      {
        problem: 'A student tosses a 1 m² quadrat 5 times on a 200 m² lawn and counts 4, 6, 5, 3, and 7 dandelions. Estimate total population.',
        steps: [
          'Mean per m² = (4+6+5+3+7)/5 = 25/5 = 5.',
          'Total ≈ 5 × 200 = 1,000 dandelions.',
        ],
        answer: 'Approximately 1,000 dandelions.',
      },
      {
        problem: 'Why is intraspecific competition usually fiercer than interspecific competition?',
        steps: ['Identical species share 100% overlapping needs.'],
        answer: 'Members of the same species require the exact same food, shelter, mates, and space.',
      },
      {
        problem: 'State two factors that increase and two that decrease a rabbit population.',
        steps: ['Natality/immigration vs mortality/emigration.'],
        answer: 'Increase: births and immigration. Decrease: deaths (predation/disease) and emigration.',
      },
    ],
    keyPoints: [
      'Density = count ÷ area.',
      'Random quadrats estimate plant populations without bias.',
      'Primary starts on bare rock; Secondary starts on existing soil (much faster!).',
    ],
    topicSummary: 'Quadrat sampling quantifies populations cleanly while competition, carrying capacity, and orderly succession explain how ecosystems mature after disturbance.',
    practiceQuestions: [
      { question: 'Define population and population density.', answer: 'Population = all individuals of one species in a habitat; density = number of individuals per unit area.' },
      { question: 'Distinguish between intraspecific and interspecific competition.', answer: 'Intraspecific occurs between members of the SAME species; interspecific occurs between DIFFERENT species.' },
      { question: 'Why must quadrats be thrown randomly?', answer: 'To prevent unconscious bias (like picking only crowded or empty patches) so the sample represents the whole field.' },
      { question: 'Why is secondary succession faster than primary succession?', answer: 'Soil, humus, and buried seeds are already present after disturbance.' },
      { question: 'Give one example of a pioneer species on bare rock.', answer: 'Lichens or mosses.' },
      { question: 'Name the stable final stage of ecological succession.', answer: 'The climax community.' },
    ],
  },
  {
    id: 'jss3-biology-t2-s8',
    classLevel: 'JSS3',
    term: 'Second Term',
    subject: 'biology',
    order: 8,
    title: 'Nutrient Cycles (C, N, Water)',
    summary: 'Trace how carbon, nitrogen, and water recycle endlessly through photosynthesis, respiration, decay, bacteria, evaporation, and rainfall.',
    readMinutes: 11,
    notes: [
      'Energy flows ONE way; Matter (Carbon, Nitrogen, Water) RECYCLES forever!',
      'Carbon cycle: photosynthesis REMOVES CO₂ from air; respiration, decay, and burning fossil fuels RETURN CO₂.',
      'Nitrogen cycle: lightning & nitrogen-fixing bacteria (Rhizobium in legume root nodules!) turn N₂ gas into soil nitrates; denitrifying bacteria return N₂ to air.',
      'Water cycle: evaporation + transpiration → condensation (clouds) → precipitation (rain) → runoff/infiltration.',
      'Decomposers (bacteria & fungi) are the essential recycling engine in BOTH carbon and nitrogen cycles!',
    ],
    introduction:
      'The carbon atom inside your school uniform or the water inside your flask has cycled through clouds, oceans, forests, and ancient creatures for millions of years! Nature wastes nothing—cycling carbon, nitrogen, and water endlessly to sustain life.',
    definitions: [
      { term: 'Nitrogen Fixation', meaning: 'Converting inert atmospheric N₂ gas into soluble soil nitrates usable by plants (via Rhizobium bacteria or lightning).' },
      { term: 'Nitrification', meaning: 'Soil bacteria converting ammonia into nitrites and then absorbable nitrates.' },
      { term: 'Denitrification', meaning: 'Anaerobic bacteria converting soil nitrates back into atmospheric N₂ gas.' },
      { term: 'Combustion', meaning: 'Burning fuels/wood releasing stored carbon rapidly into air as CO₂.' },
    ],
    formulas: [
      { label: 'Carbon balance', expression: 'Removed by: Photosynthesis  |  Returned by: Respiration + Decay + Burning', notes: 'Cutting forests + burning coal disrupts balance → global warming!' },
    ],
    sections: [
      {
        heading: 'Why Nigerian Farmers Plant Beans & Groundnuts',
        paragraphs: [
          'Legumes (cowpea/beans, groundnut, soybean) carry tiny pink **root nodules** packed with *Rhizobium* bacteria. Those bacteria trap free air nitrogen and turn it into natural nitrates—fertilising the soil for FREE when farmers rotate legumes with maize or yam!'
        ],
      },
    ],
    typesList: [
      { name: 'Carbon Cycle', description: 'Photosynthesis ↔ Respiration/Combustion/Decay.', example: 'Balanced forests absorb CO₂' },
      { name: 'Nitrogen Cycle', description: 'N₂ ↔ soil nitrates via Rhizobium, lightning & decay.', example: 'Legume crop rotation' },
      { name: 'Water Cycle', description: 'Evaporation/transpiration → condensation → rain.', example: 'Atlantic rainclouds feeding Nigerian rivers' },
    ],
    characteristics: [
      'Decomposers release CO₂ and ammonia from dead plants/animals.',
      'Plant roots cannot absorb N₂ gas straight from air — they need nitrates!',
      'Deforestation raises atmospheric CO₂.',
    ],
    advantages: [
      'Keeps soil fertile and fresh drinking water renewable naturally.',
    ],
    disadvantages: [
      'Excess fossil-fuel burning pushes CO₂ up faster than forests can absorb it.',
    ],
    table: {
      title: 'Key Bacteria Inside the Nitrogen Cycle',
      headers: ['Bacteria Type', 'Role / Conversion'],
      rows: [
        ['Nitrogen-fixing (Rhizobium)', 'Air N₂ → soil nitrates (in legume nodules)'],
        ['Putrefying / Decomposers', 'Dead protein → ammonia'],
        ['Nitrifying bacteria', 'Ammonia → nitrites → nitrates'],
        ['Denitrifying bacteria', 'Soil nitrates → back to air N₂ (reduces fertility!)'],
      ],
    },
    diagram: {
      title: 'Simplified Carbon Cycle',
      ascii:
`               [ Atmospheric CO₂ ]
                /              ^
  Photosynthesis                Respiration / Decay / Burning
              v                  |
         [ Green Plants ] -> [ Animals / Fossil Fuels ]`,
      description: 'Photosynthesis is the single major natural process removing CO₂ from Earth’s atmosphere.',
    },
    workedExamples: [
      {
        problem: 'Explain why rotating maize with groundnuts restores tired farm soil without artificial urea.',
        steps: ['Groundnuts are legumes carrying Rhizobium bacteria that fix atmospheric N₂ into nitrates.'],
        answer: 'Legume root nodules contain Rhizobium bacteria that convert air nitrogen into soil nitrates, naturally replenishing fertility for maize.',
      },
      {
        problem: 'Name the ONLY major process that removes CO₂ directly from the atmosphere.',
        steps: ['Green plant synthesis.'],
        answer: 'Photosynthesis.',
      },
      {
        problem: 'How does clearing a tropical forest worsen global warming?',
        steps: ['Fewer trees absorb less CO₂; burning felled timber adds extra CO₂.'],
        answer: 'It reduces CO₂ removal by photosynthesis and releases stored carbon when cut wood burns or decays.',
      },
    ],
    keyPoints: [
      'Carbon removed by photosynthesis; returned by respiration, decay, burning.',
      'Rhizobium (legume nodules) + lightning fix N₂ into usable nitrates.',
      'Water cycle: Evaporation/Transpiration → Condensation → Precipitation.',
    ],
    topicSummary: 'Carbon, nitrogen, and water recycle continuously through plants, microbes, soil, and clouds—keeping Earth’s atmosphere breathable, soils fertile, and freshwater renewed.',
    practiceQuestions: [
      { question: 'Name three processes that return carbon dioxide to the atmosphere.', answer: 'Respiration, decomposition (decay), and combustion (burning fuels).' },
      { question: 'What is the role of Rhizobium bacteria inside bean or groundnut root nodules?', answer: 'They fix atmospheric nitrogen gas (N₂) into soluble nitrates that plants can absorb.' },
      { question: 'Why can green plants NOT use nitrogen gas straight from the air?', answer: 'Because N₂ molecules are very unreactive; plants can only absorb dissolved nitrogen compounds like nitrates from soil.' },
      { question: 'Name the four main stages of the water cycle.', answer: 'Evaporation (and transpiration), condensation, precipitation (rain), and collection/runoff.' },
      { question: 'How do denitrifying bacteria affect soil fertility?', answer: 'They reduce fertility by converting useful soil nitrates back into nitrogen gas escaping into air.' },
      { question: 'Why are decomposers essential to both the carbon and nitrogen cycles?', answer: 'They break down dead organisms and wastes, releasing CO₂ and mineral compounds (ammonia) back for new plants.' },
    ],
  },
];
