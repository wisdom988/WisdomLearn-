import type {LessonTopic} from '../../types';

export const BIO_SS3_T3A_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-bio-7',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'biology',
    order: 17,
    title: 'Development of New Organisms & Embryology',
    summary:
      'Comparative vertebrate embryology (fish, toad, lizard, bird, human), foetal development milestones by trimester, umbilical circulation, parturition (birth), and lactation.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Peek inside a fertilized chicken egg incubated for 3 days, a frog embryo in pond jelly, and a 4-week-old human embryo: remarkably, all three show tiny matching gill arches, curved tails, and beating tube hearts! Comparing vertebrate embryology illuminates how every species builds complex adult anatomy from universal shared blueprints—and how human pregnancy culminates in birth and breastfeeding.',
    definitions: [
      {term: 'Embryology', meaning: 'The branch of biology studying the formation, growth, and differentiation of gametes, embryos, and foetuses from fertilization until birth or hatching.'},
      {term: 'Foetus', meaning: 'The developing unborn mammal from the end of the 8th week (when major organs are already formed) until birth.'},
      {term: 'Umbilical Cord', meaning: 'The flexible lifeline rope linking the foetus to the placenta, containing TWO arteries (deoxygenated waste blood TO placenta) and ONE vein (oxygenated rich blood TO foetus).'},
      {term: 'Parturition', meaning: 'The physiological process of childbirth driven by uterine muscle contractions triggered by the pituitary hormone oxytocin.'},
      {term: 'Oxytocin', meaning: 'A posterior pituitary hormone triggering rhythmic labour contractions during childbirth and milk let-down during breastfeeding.'},
      {term: 'Colostrum', meaning: 'The thick yellowish first breastmilk produced right after delivery, packed with vital maternal antibodies (IgA) shielding newborns from infection.'},
      {term: 'Identical (Monozygotic) Twins', meaning: 'Twins formed when ONE fertilized zygote splits into two embryos—always identical sex and 100% shared DNA.'},
      {term: 'Fraternal (Dizygotic) Twins', meaning: 'Twins formed when TWO separate eggs are fertilized simultaneously by TWO different sperm—may be same or different sex with ~50% shared DNA.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Three Trimesters of Human Foetal Development',
        paragraphs: ['Human pregnancy (~40 weeks / 280 days) progresses through three clear milestones:'],
        bullets: [
          'First Trimester (Weeks 1–12): Implantation, gastrulation, beating heart (Week 4), brain folds, limb buds, fingers, eyes, and all major organ blueprints built. Highest sensitivity to alcohol/drugs/rubella!',
          'Second Trimester (Weeks 13–26): Rapid bone elongation, mother feels kicking movements, hair/fingernails appear, hearing matures, lungs practice breathing fluid.',
          'Third Trimester (Weeks 27–40): Massive weight gain & insulating fat stored, brain connections explode, baby turns head-down ready for safe delivery.',
        ],
      },
      {
        heading: 'Birth (Parturition) & Importance of Exclusive Breastfeeding',
        paragraphs: ['Oxytocin works via a rare POSITIVE feedback loop pushing delivery forward:'],
        bullets: [
          'Stage 1 (Dilation): Cervix widens to ~10 cm; amniotic sac breaks ("water breaks").',
          'Stage 2 (Expulsion): Strong uterine contractions push baby smoothly out through vagina head-first; umbilical cord clamped & cut.',
          'Stage 3 (Afterbirth): Placenta and membranes detach and exit safely to stop heavy bleeding.',
          'Breastfeeding benefits: Prolactin makes milk; Oxytocin releases milk. Colostrum gives instant passive immunity, balanced nutrition, zero contamination risk, and strong mother-child bonding.',
        ],
      },
    ],
    typesList: [
      {name: 'Monozygotic (Identical) Twins', description: '1 egg + 1 sperm → splits early into 2 embryos.', example: 'Always BOTH boys or BOTH girls; matching blood group.'},
      {name: 'Dizygotic (Fraternal) Twins', description: '2 separate eggs + 2 sperm → grow together in womb.', example: 'Can be boy + girl; no more alike than ordinary siblings.'},
      {name: 'Umbilical Arteries (×2)', description: 'Carry deoxygenated blood + urea/CO₂ from baby TO placenta.', example: 'Unique reversal: arteries carrying deoxygenated blood!'},
      {name: 'Umbilical Vein (×1)', description: 'Carries oxygen- and nutrient-rich blood from placenta TO baby.', example: 'Unique reversal: vein carrying oxygenated blood!'},
    ],
    characteristics: [
      'Early vertebrate embryos (fish, amphibian, reptile, bird, mammal) share gill pouches & tails—strong embryological evidence of common ancestry.',
      'Oxytocin labour contractions represent a classic POSITIVE feedback loop (stronger push → more oxytocin → even stronger push until birth!).',
      'WHO recommends exclusive breastfeeding for the first 6 months—no water or formula needed in healthy infants!',
    ],
    advantages: [
      'Antenatal clinic check-ups detect dangerous anaemia, malaria, high blood pressure (pre-eclampsia), and breech positioning early.',
      'Colostrum slashes newborn deaths from diarrhoea and pneumonia dramatically.',
    ],
    disadvantages: [
      'Skipping skilled birth attendance increases risks of obstructed labour, severe bleeding, or neonatal infection.',
      'Poor maternal nutrition (low iron/folic acid) triggers maternal anaemia and neural-tube defects (spina bifida).',
    ],
    table: {
      title: 'Comparison: Identical Twins vs Fraternal Twins',
      headers: ['Feature', 'Identical (Monozygotic)', 'Fraternal (Dizygotic)'],
      rows: [
        ['Number of Eggs & Sperm', '1 egg + 1 sperm', '2 separate eggs + 2 separate sperm'],
        ['Sex of Twins', 'ALWAYS identical sex', 'Same OR opposite sex'],
        ['Genetic Similarity', '100% identical DNA', '~50% shared (ordinary siblings)'],
        ['Blood Group', 'ALWAYS identical', 'May differ'],
        ['Placenta', 'Usually share one placenta', 'Two separate placentas (sometimes fused)'],
      ],
    },
    diagram: {
      title: 'Umbilical Cord Blood-Flow Reversal Inside the Womb',
      ascii:
        '                     [ PLACENTA ] (in Uterine Wall)\n' +
        '                      |        ^\n' +
        '  1 Umbilical VEIN    |        |   2 Umbilical ARTERIES\n' +
        '  (O2 + Glucose +     |        |   (CO2 + Urea waste\n' +
        '   Antibodies!)       v        |    OUT to mother)\n' +
        '                     [ FOETUS ]',
      description: 'In foetal circulation, the umbilical vein uniquely carries oxygenated rich blood TO the baby while paired umbilical arteries carry wastes back TO the placenta.',
    },
    workedExamples: [
      {
        problem: 'Explain why pregnant women are strongly advised by doctors to take daily FOLIC ACID and IRON tablets alongside attending antenatal clinics.',
        steps: [
          'Folic acid (Vitamin B9) is vital during early weeks to close the baby’s developing neural tube properly—preventing spina bifida.',
          'Iron builds extra maternal and foetal haemoglobin needed to carry oxygen and prevent life-threatening anaemia during blood loss at delivery.',
        ],
        answer: 'Folic acid prevents neural-tube birth defects (spina bifida) while iron prevents dangerous maternal and foetal anaemia.',
      },
    ],
    keyPoints: [
      '2 umbilical arteries carry waste/deoxygenated blood OUT; 1 umbilical vein brings O₂/nutrients IN.',
      'Identical twins = 1 egg + 1 sperm (always same sex); Fraternal = 2 eggs + 2 sperm.',
      'Parturition (birth) = positive feedback driven by OXYTOCIN; milk production = PROLACTIN.',
      'Colostrum provides newborns instant natural passive antibody immunity.',
      'Shared early gill arches/tails across vertebrate embryos prove common evolutionary ancestry.',
    ],
    topicSummary:
      'Embryology reveals both the shared developmental patterns uniting all vertebrates and the intricate three-trimester journey shaping a human baby. Safe umbilical exchange, skilled childbirth care (oxytocin-driven parturition), and antibody-rich colostrum breastfeeding give every newborn the strongest start in life.',
    practiceQuestions: [
      {question: 'State four clear differences between identical twins and fraternal twins.', answer: 'Identical come from 1 egg + 1 sperm, share 100% DNA, are always the same sex, and usually share one placenta; fraternal come from 2 eggs + 2 sperm, share ~50% DNA, can differ in sex, and have separate placentas.'},
      {question: 'Why do umbilical arteries carry deoxygenated blood while the umbilical vein carries oxygenated blood?', answer: 'Because arteries always carry blood AWAY from the foetal heart (toward the placenta to dump CO₂/urea), and veins return blood TO the foetal heart (freshly oxygenated from the placenta).'},
      {question: 'Name the two key hormones controlling: (a) labour contractions & milk let-down, and (b) milk production in breasts.', answer: '(a) Oxytocin; (b) Prolactin.'},
      {question: 'What is colostrum and why should newborns receive it immediately after birth?', answer: 'The thick yellowish first breastmilk packed with antibodies, white cells, and proteins that deliver immediate passive immunity against infections.'},
      {question: 'Explain why childbirth contractions are classified as positive feedback rather than negative feedback.', answer: 'Instead of stopping a change, each uterine contraction stretches the cervix to trigger MORE oxytocin, creating even stronger contractions until delivery completes.'},
      {question: 'Name the three main stages of normal human childbirth (parturition).', answer: 'Stage 1: cervical dilation and rupture of amniotic sac; Stage 2: expulsion/delivery of the baby; Stage 3: expulsion of the placenta (afterbirth).'},
    ],
  },
  {
    id: 'ss3-bio-8',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'biology',
    order: 18,
    title: 'Public Health, Immunity & Vaccines',
    summary:
      'Pathogens and transmission routes, active vs passive immunity, natural vs artificial immunity, vaccination & herd immunity, sanitation, HIV/AIDS, malaria, and cholera control.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Before vaccines and clean piped water existed, smallpox killed 300 million people in a single century and cholera routinely emptied entire towns within weeks. Today, a tiny harmless vaccine drop teaches your memory lymphocytes to recognize deadly measles, polio, or tetanus viruses instantly—saving millions of Nigerian children every single year!',
    definitions: [
      {term: 'Pathogen', meaning: 'Any disease-causing microorganism—virus, bacterium, fungus, or protozoan—that invades a host and causes illness.'},
      {term: 'Vector', meaning: 'An animal (usually insect) carrying a pathogen from an infected host to a healthy one—e.g. female Anopheles mosquito spreading Plasmodium (malaria).'},
      {term: 'Immunity', meaning: 'The body’s specific defensive ability to resist, neutralize, or destroy invading pathogens and their toxins.'},
      {term: 'Vaccine', meaning: 'A safe medical preparation containing weakened, killed, or harmless parts (antigens) of a pathogen that trains memory cells without causing severe disease.'},
      {term: 'Active Immunity', meaning: 'Long-lasting immunity where YOUR OWN lymphocytes actively produce antibodies and memory cells after infection or vaccination.'},
      {term: 'Passive Immunity', meaning: 'Short-term instant immunity gained by receiving pre-made antibodies from another source—no memory cells built (e.g. breastmilk, antivenom, tetanus antitoxin).'},
      {term: 'Herd Immunity', meaning: 'Indirect protection of an entire community when a high percentage (~85–95%) is vaccinated, breaking transmission chains so outbreaks cannot spread.'},
      {term: 'Antibiotic', meaning: 'A medicine that kills or stops growth of BACTERIA only—completely useless against VIRUSES like HIV, measles, flu, or COVID-19!'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'The Four Categories of Specific Immunity',
        paragraphs: ['Always check two questions in exams: WHO made the antibodies? Was it natural or medical?'],
        bullets: [
          'Natural Active: Catching chickenpox/measles and recovering → own memory cells last years/lifelong.',
          'Artificial Active: Receiving vaccines (BCG, Polio, Hepatitis B, Yellow Fever, Measles, Tetanus toxoid) → own memory cells last years.',
          'Natural Passive: Baby receiving maternal antibodies across the placenta or via colostrum breastmilk → instant, temporary (~few months).',
          'Artificial Passive: Emergency injection of ready-made antivenom (snakebite) or tetanus immunoglobulin → instant, short-lived (~weeks).',
        ],
      },
      {
        heading: 'Controlling Major Public Health Diseases in Nigeria',
        paragraphs: ['Targeted interruption of transmission stops epidemics cheaply and effectively:'],
        bullets: [
          'Malaria (Plasmodium via female Anopheles mosquito): Sleep under insecticide-treated nets (ITNs), drain stagnant puddles/tyres, clear bush around homes, prompt ACT treatment.',
          'Cholera & Typhoid (Bacteria via contaminated water/food): Boil/chlorinate drinking water, wash hands with soap after toilet, cover food from houseflies, use clean toilets (end open defecation); treat dehydration urgently with ORS.',
          'HIV/AIDS (Virus via unprotected sex, unscreened blood, shared sharps, mother-to-child): ABC abstinence/faithfulness/condoms, blood screening, sterile needles, PMTCT antiretroviral drugs (ARVs). Note: HIV is NOT spread by hugging, handshakes, sharing plates, or mosquitoes!',
          'Personal & public hygiene: Waste recycling, ventilated homes, school deworming, safe food handling, and completing childhood immunization schedules.',
        ],
      },
    ],
    typesList: [
      {name: 'Viral Diseases', description: 'Non-living packets hijacking host cells; NOT cured by antibiotics.', example: 'HIV/AIDS, Measles, Polio, Yellow Fever, Lassa Fever.'},
      {name: 'Bacterial Diseases', description: 'Single-celled prokaryotes; treatable with proper antibiotics.', example: 'Cholera, Typhoid, Tuberculosis (TB), Tetanus, Gonorrhoea.'},
      {name: 'Protozoan Diseases', description: 'Microscopic eukaryotic parasites often carried by vectors.', example: 'Malaria (Plasmodium), Sleeping sickness (Trypanosoma).'},
      {name: 'Fungal Diseases', description: 'Thriving in warm damp skin folds or lungs.', example: 'Ringworm, Athlete’s foot, Candidiasis.'},
    ],
    characteristics: [
      'Only FEMALE Anopheles mosquitoes bite for blood meals (needed to develop eggs) and transmit malaria; male mosquitoes sip harmless plant nectar.',
      'Antibiotics kill bacteria ONLY—taking antibiotics for viral colds wastes money and fuels deadly antibiotic resistance.',
      'ORS (Oral Rehydration Salt solution: clean water + salt + sugar) saves over 90% of cholera diarrhoea patients from fatal dehydration!',
    ],
    advantages: [
      'Vaccines completely eradicated smallpox worldwide and slashed polio, measles, and tetanus deaths dramatically.',
      'Clean sanitation, handwashing, and treated nets stop outbreaks far cheaper than hospitalizing thousands.',
    ],
    disadvantages: [
      'Skipping vaccination boosters collapses herd immunity, allowing lethal measles or polio outbreaks to return quickly.',
      'Misusing antibiotics creates superbugs resistant to standard clinic drugs.',
    ],
    table: {
      title: 'Quick Comparison: Active Immunity vs Passive Immunity',
      headers: ['Feature', 'Active Immunity', 'Passive Immunity'],
      rows: [
        ['Who Makes Antibodies?', 'Patient’s own lymphocytes', 'Borrowed ready-made from mother/serum'],
        ['Speed of Protection', 'Slow (takes 1–2 weeks to build)', 'Immediate (works instantly)'],
        ['Memory Cells Formed?', 'YES', 'NO'],
        ['Duration', 'Long-lasting (years to lifelong)', 'Short-lived (weeks to few months)'],
        ['Examples', 'Recovery from measles; BCG/Polio vaccine', 'Colostrum breastmilk; snake antivenom'],
      ],
    },
    diagram: {
      title: 'Breaking Disease Spread: Key Public Health Barriers',
      ascii:
        '  [Pathogen Reservoir] --X--> [Route / Vector] --X--> [Healthy Host]\n' +
        '       (Treat early)      (ITN nets, clean water,    (Vaccination &\n' +
        '                           soap, condoms, sanitation)   balanced diet)',
      description: 'Public health stops epidemics cheaply by blocking any link—treating patients, cutting transmission vectors, and boosting host immunity via vaccines.',
    },
    workedExamples: [
      {
        problem: 'A farmer steps on a rusty nail and has never had a tetanus booster. Explain why the doctor gives him BOTH an immediate tetanus antitoxin shot AND a tetanus toxoid vaccine.',
        steps: [
          'Tetanus toxin kills fast—active vaccine takes ~1–2 weeks to build antibodies, which is too slow for today’s wound.',
          'The antitoxin shot provides instant ARTIFICIAL PASSIVE immunity neutralizing toxin right now.',
          'The toxoid vaccine builds long-lasting ARTIFICIAL ACTIVE immunity (memory cells) shielding him for years ahead.',
        ],
        answer: 'Antitoxin gives instant short-term passive protection today, while toxoid vaccine builds long-term active memory immunity for the future.',
      },
    ],
    keyPoints: [
      'Active = own antibodies + memory cells (slow, long-lasting); Passive = borrowed antibodies (fast, temporary).',
      'Antibiotics kill BACTERIA only—never viruses!',
      'Female Anopheles spreads malaria (NOT male); use ITNs + drain stagnant water.',
      'ORS + clean water + soap handwashing stops cholera deaths rapidly.',
      'HIV is NOT spread by mosquitoes, hugging, sharing cups, or shaking hands.',
    ],
    topicSummary:
      'Public health safeguards whole populations through clean sanitation, vector control, health education, safe hygiene, and vaccination-driven herd immunity. Mastering the four types of immunity—and knowing why antibiotics fight bacteria rather than viruses—equips students to protect themselves and their communities.',
    practiceQuestions: [
      {question: 'State four differences between active immunity and passive immunity with one example each.', answer: 'Active produces own antibodies & memory cells, acts slowly, lasts long (vaccination/recovery). Passive uses borrowed ready-made antibodies, builds no memory, works instantly, lasts briefly (colostrum/antivenom).'},
      {question: 'Classify each disease by pathogen type AND name its vector or main transmission route: (a) Malaria, (b) Cholera, (c) HIV/AIDS.', answer: '(a) Protozoan (Plasmodium) via female Anopheles mosquito; (b) Bacterium (Vibrio cholerae) via contaminated water/food; (c) Virus (HIV) via unprotected sex, unscreened blood, shared sharps, mother-to-child.'},
      {question: 'Why are antibiotics completely ineffective against measles, influenza, and HIV?', answer: 'Antibiotics target bacterial cell walls and metabolism; viruses lack cell walls/ribosomes and hide inside host cells, making antibiotics useless.'},
      {question: 'Explain the principle of herd immunity and why high vaccination coverage protects newborn babies too young for vaccines.', answer: 'When most people (~85–95%) are immune, pathogens find almost no susceptible hosts to jump between, stopping outbreaks before they reach vulnerable infants.'},
      {question: 'State three myths about HIV transmission that promote unfair stigma and should be rejected.', answer: 'HIV CANNOT spread through hugging/handshakes, sharing spoons/plates/toilets, mosquito bites, or sitting next to someone in class.'},
      {question: 'Why is clean Oral Rehydration Solution (ORS) the immediate life-saving treatment for cholera?', answer: 'Cholera kills rapidly through severe water and electrolyte loss (dehydration) from watery diarrhoea; ORS swiftly replaces lost water, sodium, and glucose.'},
    ],
  },
  {
    id: 'ss3-bio-9',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'biology',
    order: 19,
    title: 'Courtship, Social Insects & Territoriality',
    summary:
      'Adaptive animal behaviours: courtship displays, territorial defence, seasonal migration, and caste division inside honeybee, termite, and ant colonies.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Watch a bright yellow male weaver bird weave a neat hanging nest while fluttering frantically upside down—or peek inside a towering termite mound air-conditioned precisely to 30°C without electricity! Animal behaviour is never random: courtship, territory, and social insect castes are evolved masterpieces maximizing survival and successful reproduction.',
    definitions: [
      {term: 'Courtship Behaviour', meaning: 'Species-specific displays, songs, dances, scents (pheromones), or gifts performed before mating to attract a compatible mate and synchronize fertilization.'},
      {term: 'Territoriality', meaning: 'Active defence of an exclusive area (territory) against rivals of the same species to guard food, nests, shelters, and mates.'},
      {term: 'Social Insects', meaning: 'Insects living cooperatively inside highly organized colonies featuring division of labour among specialized castes (e.g. honeybees, termites, ants).'},
      {term: 'Caste', meaning: 'A distinct physical and functional group within a social insect colony—typically Queen, King/Drones, Workers, and Soldiers.'},
      {term: 'Pheromone', meaning: 'A volatile chemical scent released outside the body to communicate danger, trail food, attract mates, or regulate colony castes.'},
      {term: 'Pairing / Mating Display', meaning: 'Synchronized visual or acoustic courtship signals ensuring males and females of the EXACT same species mate safely.'},
      {term: 'Nuptial Flight', meaning: 'Mass swarming flight during which winged reproductive queen and king termites or bees fly out to mate and establish brand-new colonies.'},
      {term: 'Waggle Dance', meaning: 'Figure-eight dance performed by returning honeybee workers telling hive mates the exact direction and distance to rich nectar flowers.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Functions of Courtship Displays & Territoriality',
        paragraphs: ['Both behaviours cut wasted energy and protect precious young:'],
        bullets: [
          'Courtship examples: Male agama lizard brightly nodding red head; peacock spreading iridescent tail feathers; male frog croaking at pond edges; fireflies flashing timed light pulses; female moths releasing sex pheromones.',
          'Functions of courtship: Species recognition (stops sterile cross-species mating), lowers aggression between mates, proves strong healthy genes, synchronizes egg and sperm release (vital in fish/frogs!).',
          'Territoriality examples: Male robins/sunbirds singing on branch edges; lions scent-marking pride boundaries; male agama lizards fighting intruders on rocky walls.',
          'Functions of territoriality: Guarantees sufficient food/nesting sites for young, spreads populations apart reducing disease and overcrowding.',
        ],
      },
      {
        heading: 'Colony Organization: Termites vs Honeybees',
        paragraphs: ['No single termite or bee can survive long alone—survival belongs to the super-organism colony:'],
        bullets: [
          'Termites (Incomplete metamorphosis): King + giant egg-laying Queen (lives years, lays thousands daily!); wingless sterile Workers (build mound, farm fungus, feed others, care for eggs); large-jawed sterile Soldiers (defend mound fiercely against ants!).',
          'Honeybees (Complete metamorphosis): ONE fertile Queen (lays up to 1,500 eggs/day, secretes queen pheromone); male Drones (haploid, sole job = mate with new queen, die afterward); sterile female Workers (clean cells, feed larvae royal jelly, build wax comb, guard gate, forage nectar/pollen).',
        ],
      },
    ],
    typesList: [
      {name: 'Queen (Bee / Termite)', description: 'Largest fertile reproductive female; keeps colony unified with pheromones.', example: 'Termite queen swells hugely laying thousands of eggs daily.'},
      {name: 'King / Drones', description: 'Fertile reproductive males; bee drones develop from unfertilized eggs (parthenogenesis).', example: 'Mate during nuptial flight.'},
      {name: 'Workers (Sterile)', description: 'Smallest, most numerous caste performing food gathering, building, and nursery duties.', example: 'Honeybee workers build hexagonal wax combs & collect nectar.'},
      {name: 'Soldiers (Termites/Ants)', description: 'Armoured heads with massive crushing mandibles or chemical spray nozzles.', example: 'Sacrifice themselves sealing breached mound walls.'},
    ],
    characteristics: [
      'Honeybee larvae fed plain pollen/honey become sterile workers; larvae fed rich ROYAL JELLY throughout become new fertile queens!',
      'A honeybee worker’s barbed stinger rips out when stinging mammals, killing the guard bee to save the colony.',
      'Termite mounds incorporate clever vertical chimney tunnels regulating indoor warmth and fresh O₂ naturally.',
    ],
    advantages: [
      'Division of labour lets social insects build gigantic nests, store food across dry seasons, and overwhelm large predators.',
      'Courtship synchronizes spawning so external fertilization succeeds with minimal wasted gametes.',
    ],
    disadvantages: [
      'Strict specialization means queens and soldiers starve quickly if separated from foraging workers.',
      'Defending territories fiercely burns energy and risks fatal combat injuries.',
    ],
    table: {
      title: 'Structural & Role Comparison: Honeybee Colony vs Termite Colony',
      headers: ['Feature', 'Honeybee Colony', 'Termite Colony'],
      rows: [
        ['Metamorphosis Type', 'Complete (Egg→Larva→Pupa→Adult)', 'Incomplete (Egg→Nymph→Adult)'],
        ['King Caste', 'NO permanent king (drones die after mating)', 'YES — King stays beside Queen for life'],
        ['Soldiers Caste', 'NO separate soldier caste (older workers guard)', 'YES — large-jawed blind soldiers'],
        ['Food & Nest', 'Nectar/pollen; hexagonal beeswax comb', 'Dead wood/cellulose + fungus; hard mud mound'],
        ['Economic Value', 'Honey, beeswax & vital crop pollination!', 'Recycles dead wood (but destroys wooden roofs!)'],
      ],
    },
    diagram: {
      title: 'Division of Labour Inside a Termite Mound Colony',
      ascii:
        '                 [ TERMITE COLONY ]\n' +
        '         +---------------+---------------+\n' +
        '         |               |               |\n' +
        '  [Queen & King]     [Workers]       [Soldiers]\n' +
        '   (Royal chamber:    (build tunnels, (huge jaws: guard\n' +
        '    lay thousands      feed young &    against raiding\n' +
        '    of eggs/day)       forage wood)    driver ants)',
      description: 'Specialized termite castes operate cooperatively like organs inside one giant living body.',
    },
    workedExamples: [
      {
        problem: 'Explain why farmers should NEVER spray heavy insecticides on flowering mango orchards when honeybees are actively foraging.',
        steps: [
          'Honeybees are essential insect pollinators transferring mango pollen between blossoms.',
          'Killing foraging honeybees halts pollination drastically, collapsing mango fruit set and harvest profits—plus wiping out honey and beeswax income.',
        ],
        answer: 'Killing pollinating honeybees slashes mango fruit production sharply and harms ecosystem biodiversity and honey harvests.',
      },
    ],
    keyPoints: [
      'Courtship ensures exact species match, reduces aggression, and synchronizes gamete release.',
      'Territoriality guards food/nesting space and reduces overcrowding.',
      'Termites = Incomplete metamorphosis + permanent King + dedicated Soldiers.',
      'Honeybees = Complete metamorphosis + NO permanent king + Drones (haploid) + wax combs.',
      'Honeybee "waggle dance" maps exact direction and distance to flowers!',
    ],
    topicSummary:
      'Evolved animal behaviours such as species-specific courtship displays, territorial defence, and cooperative social insect castes (queen, king/drones, workers, soldiers) guarantee safe mating, efficient resource sharing, and astonishing ecological success.',
    practiceQuestions: [
      {question: 'State four biological functions of courtship behaviour in animals.', answer: 'Species recognition (prevents fruitless cross-mating), lowers mate aggression, signals healthy vigorous genes, and synchronizes egg/sperm release.'},
      {question: 'Give three differences between a honeybee colony and a termite colony.', answer: 'Honeybees undergo complete metamorphosis, lack a permanent king, and lack a distinct soldier caste (using wax combs); termites undergo incomplete metamorphosis, retain a permanent king, and possess large-jawed sterile soldiers (building mud mounds).'},
      {question: 'What determines whether a fertilized female honeybee egg grows into a worker or a queen?', answer: 'Nutrition! Larvae fed continuously on protein-rich royal jelly develop into fertile queens; those switched to ordinary nectar/pollen develop into sterile workers.'},
      {question: 'Explain why worker termites are described as sterile and list three jobs they perform.', answer: 'They have undeveloped reproductive organs so they cannot mate. Jobs: build/repair mound tunnels, forage wood/cellulose, feed queen/king/soldiers, and tend eggs/nymphs.'},
      {question: 'State the role of the honeybee "waggle dance".', answer: 'Returning scout workers communicate exact direction (angle relative to sun) and distance of rich nectar/pollen flowers to hive mates.'},
      {question: 'Give one beneficial ecological role and one harmful economic impact of termites.', answer: 'Beneficial: decompose dead wood/fallen branches recycling nutrients and aerating soil. Harmful: destroy wooden house roofs, furniture, electric poles, and crops.'},
    ],
  },
  {
    id: 'ss3-biology-t3-s1',
    classLevel: 'SS3',
    term: 'Third Term',
    subject: 'biology',
    order: 20,
    title: 'Biotechnology, Cloning & Genetic Health',
    summary:
      'Traditional vs modern biotechnology (fermentation, recombinant DNA, GMOs), human insulin production via bacteria, cloning (Dolly), DNA fingerprinting, IVF, and bioethics.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every time you enjoy rising bread, tangy yoghurt, or life-saving diabetic insulin—or watch forensic DNA catch a criminal—you are seeing biotechnology at work! Moving from ancient yeast brewing to precision gene editing and cloning, modern biology turns living microbes and cells into tiny factories serving medicine, food security, and justice.',
    definitions: [
      {term: 'Biotechnology', meaning: 'Using living organisms, cells, enzymes, or biological systems to manufacture useful medicines, foods, fuels, or industrial products.'},
      {term: 'Genetic Engineering (Recombinant DNA)', meaning: 'Directly cutting a desired gene from one organism (e.g. human insulin gene) and splicing it into another organism’s DNA (e.g. E. coli bacterium).'},
      {term: 'Plasmid', meaning: 'A tiny circular loop of bacterial DNA separate from the main chromosome, widely used as a carrier vector to transfer foreign genes into bacteria.'},
      {term: 'Restriction Enzyme', meaning: 'Molecular "DNA scissors" that recognize and snip specific DNA base sequences accurately for splicing genes.'},
      {term: 'GMO (Genetically Modified Organism)', meaning: 'A plant, animal, or microbe whose genome has been deliberately altered to gain helpful traits—e.g. Vitamin-A Golden Rice or pest-resistant Bt cotton.'},
      {term: 'Cloning', meaning: 'Creating a genetically identical living copy of an organism, tissue, or gene without sexual fertilization (e.g. Dolly the sheep, 1996).'},
      {term: 'DNA Fingerprinting (Profiling)', meaning: 'Lab comparison of unique repeating DNA band patterns (gel electrophoresis) to confirm paternity or match crime-scene tissue samples.'},
      {term: 'IVF (In-Vitro Fertilization)', meaning: 'Assisting infertile couples by fertilizing an egg with sperm outside the body in a sterile lab dish before implanting the embryo into the uterus.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'How Bacteria Manufacture Human Insulin (Step-by-Step)',
        paragraphs: ['Before 1982, diabetics depended on scarce pig/cow insulin that caused allergies. Recombinant DNA transformed treatment:'],
        bullets: [
          '1. Cut out the human INSULIN gene using specific restriction enzymes.',
          '2. Slice open a circular bacterial PLASMID ring using the exact same restriction enzyme.',
          '3. Paste the human insulin gene into the plasmid using DNA LIGASE enzyme ("molecular glue").',
          '4. Insert the recombinant plasmid into harmless E. coli bacteria and multiply billions inside sterile fermenters.',
          '5. Harvest and purify pure human insulin safely in huge quantities!',
        ],
      },
      {
        heading: 'Traditional Nigerian Biotechnology vs Modern Bioethics',
        paragraphs: ['Nigeria has practised traditional fermentation biotechnology for centuries—long before modern labs:'],
        bullets: [
          'Traditional examples: Garri & fufu fermentation (removes toxic cyanide from cassava!), ogi/akamu, dawadawa/iru locust-bean seasoning, palm wine, bread yeast, yoghurt.',
          'Modern medical wins: Recombinant hepatitis B vaccine, IVF fertility care, gene therapy, bone-marrow stem cells, rapid PCR tests.',
          'Key bioethical concerns: Allergies or gene escape from GMOs, high seed costs from patent monopolies, privacy of personal DNA databases, moral objections to human reproductive cloning.',
        ],
      },
    ],
    typesList: [
      {name: 'Traditional Fermentation', description: 'Microbes convert sugars anaerobically without gene splicing.', example: 'Garri, iru, yoghurt, bread, ethanol biofuel.'},
      {name: 'Recombinant DNA Medicine', description: 'Engineered bacteria produce pure human proteins.', example: 'Human insulin, growth hormone, Hepatitis B vaccine.'},
      {name: 'Agricultural GMOs', description: 'Crops boosted for yield, vitamin content, or pest resistance.', example: 'Golden Rice (pro-Vitamin A), Bt cowpea (resists pod borer!).'},
      {name: 'Tissue Culture / Cloning', description: 'Multiplying uniform disease-free seedlings rapidly in sterile jelly.', example: 'Clean plantain & banana suckers; Dolly the sheep.'},
    ],
    characteristics: [
      'Restriction enzymes act as SCISSORS; DNA ligase acts as GLUE; Plasmids act as DELIVERY TRUCKS (vectors).',
      'Bt cowpea developed by Nigerian scientists resists devastating Maruca pod-borer insects, slashing toxic pesticide sprays!',
      'Every human (except identical twins) holds a completely unique DNA fingerprint band profile.',
    ],
    advantages: [
      'Pure recombinant insulin and vaccines save millions of lives with fewer allergic reactions.',
      'Disease-free tissue-cultured crops and Vitamin-A enriched foods strengthen African food security and nutrition.',
      'DNA profiling frees innocent suspects wrongly accused of crimes and settles disputed paternity reliably.',
    ],
    disadvantages: [
      'Potential ethical debates over "designer babies", human cloning, and corporate control over patented GMO seeds.',
      'Uncontrolled cross-pollination could accidentally spread engineered traits into wild weed relatives.',
    ],
    table: {
      title: 'Key Molecular Tools Used in Genetic Engineering',
      headers: ['Tool / Material', 'Everyday Analogy', 'Exact Biological Role'],
      rows: [
        ['Restriction Enzyme', 'Molecular scissors', 'Cuts DNA cleanly at specific palindromic sites'],
        ['DNA Ligase', 'Molecular glue', 'Seals sugar-phosphate bonds pasting gene into vector'],
        ['Bacterial Plasmid', 'Delivery truck (vector)', 'Carries foreign gene safely inside host bacterium'],
        ['Gel Electrophoresis', 'DNA barcode scanner', 'Separates DNA fragments by size to profile matches'],
        ['PCR Machine', 'DNA photocopier', 'Multiplies tiny trace DNA sample into millions of copies'],
      ],
    },
    diagram: {
      title: 'Recombinant DNA Manufacturing of Human Insulin',
      ascii:
        '  [Human Insulin Gene] + [Open Plasmid] --(DNA Ligase)--> [Recombinant Plasmid]\n' +
        '                                                                  |\n' +
        '                                                        (Inserted into E. coli)\n' +
        '                                                                  v\n' +
        '  [Pure Human Insulin!] <--(Purify)-- [Fermenter Tank: Billions of Bacteria]',
      description: 'Splicing the human insulin gene into bacterial plasmids converts fast-dividing bacteria into clean insulin factories.',
    },
    workedExamples: [
      {
        problem: 'In a forensic DNA fingerprint test, crime-scene DNA shows bands at positions 2, 5, and 8. Suspect A shows bands at 2, 4, 8; Suspect B shows bands at 2, 5, 8; Suspect C shows bands at 1, 5, 7. Identify the match and explain why DNA profiling is more reliable than ABO blood grouping.',
        steps: [
          'Every single band position in the crime-scene sample MUST match the source suspect.',
          'Suspect B matches ALL three bands (2, 5, 8) identically.',
          'Millions of Nigerians share blood group O or A—blood grouping can only rule out suspects, whereas DNA profiling narrows down to ~1 in billions!',
        ],
        answer: 'Suspect B matches the crime-scene DNA exactly. DNA profiling is vastly more unique than ABO blood groups shared by millions.',
      },
    ],
    keyPoints: [
      'Restriction enzymes = scissors; DNA ligase = glue; Plasmid = carrier vector.',
      'Traditional Nigerian biotech: garri fermentation (removes cyanide!), iru/dawadawa, bread, yoghurt.',
      'Bt cowpea resists Maruca pod borer; Golden Rice supplies beta-carotene (Vitamin A).',
      'DNA fingerprinting matches unique banding via gel electrophoresis (except identical twins).',
      'Bioethics weighs life-saving benefits against safety testing, privacy, and fair seed access.',
    ],
    topicSummary:
      'Biotechnology harnesses living microbes and molecular tools—restriction enzymes, ligase, plasmids, PCR, and tissue culture—to manufacture pure human insulin, vaccines, disease-resistant Nigerian crops like Bt cowpea, IVF solutions, and accurate forensic DNA profiles while balancing strict bioethical safeguards.',
    practiceQuestions: [
      {question: 'State the exact role of: (a) restriction enzyme, (b) DNA ligase, and (c) bacterial plasmid in genetic engineering.', answer: '(a) Cuts DNA at specific base sequences; (b) Joins/pastes spliced DNA fragments together; (c) Serves as a circular carrier vector transporting the foreign gene into host bacteria.'},
      {question: 'Give two advantages of recombinant human insulin over insulin extracted from slaughtered pigs or cows.', answer: 'Identical to human insulin so far fewer allergic reactions, produced cheaply in unlimited sterile supply, and zero risk of transmitting animal infections.'},
      {question: 'List three traditional Nigerian biotechnology food products and name the main organism involved where known.', answer: 'Garri/fufu (lactic acid bacteria/yeast), bread & palm wine (Saccharomyces yeast), yoghurt (Lactobacillus), iru/dawadawa (Bacillus bacteria).'},
      {question: 'Distinguish between therapeutic cloning/tissue culture and reproductive cloning.', answer: 'Tissue culture/therapeutic cloning multiplies cells, organs, or uniform disease-free crop seedlings; reproductive cloning attempts to create a whole genetically identical newborn animal (e.g. Dolly).'},
      {question: 'Why does Nigeria evaluate GMO crops like Bt cowpea carefully before full commercial release?', answer: 'To confirm human food safety, monitor insect resistance and wild cross-pollination risks, and ensure smallholder farmers benefit fairly.'},
      {question: 'Why can two identical twins NOT be distinguished by standard DNA fingerprinting?', answer: 'Because identical (monozygotic) twins came from one fertilized egg splitting in two, sharing 100% identical nuclear DNA sequences.'},
    ],
  },
];
