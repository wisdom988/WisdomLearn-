import type { ExtraSubjectTopic } from '../../types';

export const HEALTH_ED_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-health-ed-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'Second Term',
    order: 9,
    title: 'Body Systems & Posture',
    summary: 'Integration of Skeletal, Muscular, Respiratory, Circulatory & Nervous Systems with Biomechanical Spine Alignment During Standing, Sitting & Lifting.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every sprint down a school track and every calm breath during a three-hour exam depends on coordinated organ systems working silently together! Just as critical is **Posture**—how bones, muscles, and ligaments stack against gravity—because chronic slouching over desks compresses lungs, strains lumbar discs, and causes early fatigue across adolescence.',
    definitions: [
      { term: 'Body System', meaning: 'A group of specialized organs collaborating toward a vital life function—such as the circulatory system pumping oxygenated blood or the respiratory system exchanging gases.' },
      { term: 'Posture', meaning: 'The habitual alignment of head, neck, shoulders, spine, hips, and limbs while standing, sitting, walking, or lifting loads against gravity.' },
      { term: 'Kyphosis / Lordosis / Scoliosis', meaning: 'Three spinal curvature defects: Kyphosis (excessive upper-back rounding/hunchback), Lordosis (excessive inward lower-back sway), and Scoliosis (sideways S- or C-shaped curve).' },
      { term: 'Core Musculature', meaning: 'Deep abdominal, back extensor, diaphragm, and pelvic floor muscles forming a natural muscular corset that stabilizes the vertebral column.' },
      { term: 'Ergonomics', meaning: 'Designing school desks, chairs, computer screens, and work heights to fit human anatomy cleanly without forcing neck craning or wrist strain.' },
    ],
    formulas: [
      { label: 'Neutral Standing Plum-Line Rule', expression: 'Ear Lobe  →  Shoulder Joint  →  Hip Joint  →  Knee  →  Just Front of Ankle', notes: 'When these five landmarks align vertically from the side, spinal disc compression stays minimal!' },
      { label: 'Safe Heavy Lifting Mechanics', expression: 'Wide Stance + Straight Spine + Bent Knees + Load Close to Navel  =  Zero Lumbar Disc Tear', notes: 'Never bend at the waist with locked knees to lift heavy buckets or rice bags!' },
    ],
    sections: [
      {
        heading: 'How Major Organ Systems Coordinate Movement & Endurance',
        paragraphs: [
          'Healthy movement begins when the **Nervous System** fires action potentials down motor neurons into **Skeletal Muscles** anchored via tough tendons onto **Bones** acting as levers across synovial joints. Simultaneously, the **Respiratory System** draws oxygen across moist alveoli into red blood cells while expelling carbon dioxide waste.',
          'The **Circulatory System** boosts cardiac output so working leg and core muscles receive steady glucose and oxygen, while the **Excretory & Integumentary Systems** dissipate heat through sweat and filter metabolic nitrogenous wastes smoothly through the kidneys.',
        ],
      },
      {
        heading: 'Correct Sitting, Standing & Backpack Habits for Students',
        paragraphs: [
          'Slumping forward over low benches forces the head’s 5 kg mass inches ahead of the cervical spine, multiplying neck muscle tension by four! Proper desk posture keeps both feet flat on the floor, knees bent near **90°**, lower back supported against the backrest, and textbooks propped slightly upward rather than tucked into the lap.',
          'Heavy school bags worn over a single shoulder pull the ribcage asymmetrically and encourage **scoliosis-like** muscle imbalance; straps should always sit evenly across **both** shoulders with total bag weight kept below **10–15%** of body weight.',
        ],
      },
    ],
    typesList: [
      { name: 'Lordosis (Swayback)', description: 'Exaggerated inward arch of the lumbar spine coupled with protruding abdomen and tilted pelvis.', example: 'Often worsened by weak abdominal muscles or wearing high heels daily.' },
      { name: 'Kyphosis (Roundback)', description: 'Excessive outward rounding of the thoracic upper spine causing forward-rolled shoulders.', example: 'Common among teenagers perpetually hunched over smartphones or low desks.' },
      { name: 'Scoliosis (Lateral Curve)', description: 'Sideways curvature and slight rotation of vertebrae creating uneven shoulder or hip heights.', example: 'Early school nurse forward-bend screening detects rib humps before adulthood.' },
    ],
    characteristics: [
      'Good posture distributes body weight symmetrically across both feet and both hip joints.',
      'Neutral spine preserves three gentle natural curves: cervical inward, thoracic outward, lumbar inward.',
      'Shallow chest breathing replaces deep diaphragmatic breathing whenever shoulders slump tightly inward.',
      'Strong hamstrings, glutes, and abdominal muscles hold pelvic tilt balanced effortlessly.',
    ],
    advantages: [
      'Maximizes lung expansion and oxygen uptake during class concentration and athletics.',
      'Prevents premature lower-back pain, tension headaches, and herniated intervertebral discs.',
      'Projects calm physical confidence, balance, and athletic agility.',
    ],
    disadvantages: [
      'Habitual slouching compresses digestive organs and triggers midday drowsiness.',
      'Improper bent-back lifting can rupture lumbar discs even in fit teenagers.',
      'Poor classroom desk sizing locks entire classes into neck and eye strain daily.',
    ],
    table: {
      title: 'Common Postural Defects, Causes & Corrective Measures',
      headers: ['Defect', 'Spinal Deviation', 'Primary Causes', 'Corrective Action'],
      rows: [
        ['Kyphosis', 'Excessive upper thoracic outward curve', 'Desk slouching, weak upper back extensors, rickets', 'Chest-opening stretches, rows, ergonomic desk height'],
        ['Lordosis', 'Deep lumbar inward sway', 'Weak abs, tight hip flexors, obesity/pregnancy', 'Planks, pelvic tilts, hamstring & hip flexor stretching'],
        ['Scoliosis', 'Sideways S/C curve', 'Congenital/idiopathic, carrying bag on one shoulder', 'Twin-strap backpacks, medical brace, physiotherapy'],
        ['Flat Foot', 'Collapsed medial foot arch', 'Ligament laxity, tight calves, unsupportive footwear', 'Arch-strengthening toe curls, supportive athletic shoes'],
      ],
    },
    diagram: {
      title: 'Side-View Plumb Line vs. Forward-Head Slouch',
      ascii:
        '     CORRECT POSTURE (Balanced)             SLOUCHED POSTURE (Strained)\n' +
        '            (Ear)                                     (Ear way forward!)\n' +
        '              |                                         \\  Neck strain 3x\n' +
        '          (Shoulder)                                  (Rounded upper back)\n' +
        '              |                                          |\n' +
        '            (Hip)                                      (Tilted Pelvis)\n' +
        '              |                                         /\n' +
        '           (Ankle)                                   (Ankle)',
      description: 'Side comparison showing how vertical ear-shoulder-hip-ankle alignment minimizes shear force across cervical and lumbar joints.',
    },
    workedExamples: [
      {
        problem: 'A 50 kg SS2 student carries a school backpack weighing 9.5 kg on one shoulder strap while walking 25 minutes daily. Check against the safe 15% backpack limit and state two risks.',
        steps: [
          'Calculate maximum safe backpack weight: 15% × 50 kg = 0.15 × 50 = 7.5 kg.',
          'Compare actual load (9.5 kg) against limit (7.5 kg): exceeds safe threshold by 2.0 kg.',
          'Single-strap carry concentrates all 9.5 kg on one trapezius muscle, tilting the spine sideways.',
        ],
        answer: 'Exceeds safe limit by 2.0 kg; risks lateral spinal strain (scoliosis tendency) and unilateral shoulder nerve compression. Switch to twin padded straps and leave unnecessary books at school.',
      },
      {
        problem: 'A student feels sharp lower-back spasms after yanking a 25-litre water jerrycan off the floor with straight knees. Explain mechanically what happened.',
        steps: [
          'Bending at the waist with straight legs turns the lumbar spine into a long lever arm.',
          'Torso weight plus 25 kg water multiplies torque across L4–L5 intervertebral discs dramatically.',
          'Correct technique bends knees and hips, keeps spine straight, tightens core, and lifts through strong quadriceps.',
        ],
        answer: 'Excessive lumbar shear/compression from straight-leg waist bending overloaded the spinal erectors and discs.',
      },
    ],
    keyPoints: [
      'Skeletal, muscular, respiratory, circulatory, and nervous systems cooperate smoothly in every movement.',
      'True neutral posture maintains the spine’s gentle natural S-curve rather than forcing rigid military stiffness.',
      'Ergonomic desks, balanced backpacks (<15% body weight), and bent-knee lifting guard lifelong spine health.',
      'Early detection of kyphosis, lordosis, and scoliosis in school screening simplifies non-surgical correction.',
      'Core strength and regular movement breaks counter long classroom sitting hours.',
    ],
    topicSummary: 'Body systems work in seamless coordination to power breath, blood flow, and motion; maintaining ergonomic posture prevents spinal deformities, boosts lung capacity, and protects lifelong musculoskeletal health.',
    practiceQuestions: [
      { question: 'Define posture and list the five landmarks of the vertical standing plumb line.', answer: 'Habitual alignment of body segments against gravity; ear lobe, shoulder joint, hip joint, knee, and ankle.', explanation: 'Vertical stacking distributes forces directly down bone shafts rather than straining ligaments.' },
      { question: 'Distinguish between kyphosis, lordosis, and scoliosis.', answer: 'Kyphosis = upper-back rounding; Lordosis = lower-back sway; Scoliosis = sideways curvature.', explanation: 'Each affects a distinct plane or region of the vertebral column.' },
      { question: 'Which two organ systems deliver oxygen directly to working leg muscles during a race?', answer: 'Respiratory system (gas exchange) and Circulatory system (blood transport).', explanation: 'Alveoli oxygenate blood, and the heart pumps it through arteries to muscle capillaries.' },
      { question: 'State three rules for lifting a heavy bucket of water safely.', answer: 'Stand with feet apart, bend at knees and hips with back straight, and hold load close to the body.', explanation: 'Recruiting large leg muscles spares delicate lumbar discs.' },
      { question: 'What is the maximum recommended school backpack load for a 40 kg student?', answer: '4 to 6 kg (10–15% of body mass).', explanation: '15% × 40 kg = 6 kg upper limit.' },
      { question: 'Why does prolonged forward-head slouching reduce concentration in class?', answer: 'It compresses the ribcage/diaphragm, shallowing breath and inducing neck fatigue and headaches.', explanation: 'Restricted diaphragmatic excursion cuts oxygen efficiency and strains cervical muscles.' },
    ],
  },
  {
    id: 'sss-health-ed-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'Second Term',
    order: 10,
    title: 'Communicable Diseases & Transmission',
    summary: 'Chain of Infection, Pathogens (Bacteria, Viruses, Fungi, Protozoa, Helminths), Modes of Transmission & Breaking Outbreak Links Early.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every infectious outbreak—whether seasonal flu racing across dormitories or cholera spreading through a flood zone—follows a predictable six-link **Chain of Infection**. Understanding the five major pathogen groups and exact transmission pathways gives health educators power to snap just ONE link and halt epidemics before classrooms close!',
    definitions: [
      { term: 'Communicable Disease', meaning: 'Any illness caused by an infectious agent or its toxin that passes directly or indirectly from an infected person, animal, or reservoir to a susceptible host.' },
      { term: 'Pathogen', meaning: 'Disease-causing microorganism or parasite—including bacteria, viruses, fungi, protozoa, and parasitic worms (helminths).' },
      { term: 'Reservoir of Infection', meaning: 'The natural habitat where a pathogen lives, multiplies, and survives before spreading—human carriers, livestock, wildlife, soil, or stagnant water.' },
      { term: 'Vector', meaning: 'An organism—typically an arthropod like an Anopheles mosquito, housefly, or tsetse fly—that transfers pathogens mechanically or biologically between hosts.' },
      { term: 'Incubation Period', meaning: 'Time interval between initial entry of a pathogen into the body and the appearance of the very first noticeable symptoms.' },
    ],
    formulas: [
      { label: 'Six-Link Chain of Infection', expression: 'Pathogen → Reservoir → Portal of Exit → Mode of Transmission → Portal of Entry → Susceptible Host', notes: 'Break ANY single link (e.g., mask, soap, mosquito net, vaccine) and the disease stops spreading!' },
      { label: 'Fecal-Oral Transmission Shield (5 Fs)', expression: 'Fluids (Water) · Fingers · Flies · Fields (Soil) · Food', notes: 'Safe VIP toilets + clean handwashing + covered food block nearly all fecal-oral pathogens at once!' },
    ],
    sections: [
      {
        heading: 'Five Classes of Pathogens & Their Distinctive Signatures',
        paragraphs: [
          '**Bacteria** are single-celled prokaryotes (*Vibrio cholerae*, *Salmonella typhi*, *Mycobacterium tuberculosis*) that respond to targeted **antibiotics** when taken for the full prescribed course. **Viruses** (influenza, measles, HIV, Lassa virus) hijack living host cells to replicate and **do not respond to antibiotics**—making vaccines, barrier prevention, and specific antivirals vital!',
          '**Protozoa** (*Plasmodium* causing malaria, *Entamoeba histolytica* causing amoebic dysentery) thrive in blood or damp gut tissues; **Fungi** (*Tinea* causing ringworm and athlete’s foot) spread via damp towels and locker floors; and **Helminths** (roundworm, hookworm, *Schistosoma*) enter through contaminated soil, barefoot skin contact, or freshwater snails.',
        ],
      },
      {
        heading: 'Direct vs. Indirect Routes & How Control Measures Break Chains',
        paragraphs: [
          '**Direct transmission** jumps immediately via skin-to-skin contact (scabies, ringworm), sexual contact (syphilis, HIV), or respiratory droplets expelled within two metres during coughs and sneezes (COVID-19, tuberculosis). **Indirect transmission** rides through intermediate vehicles: contaminated food/water (cholera, typhoid), unwashed door handles or towels (**fomites**), airborne droplet nuclei, or biting **vectors**.',
          'Smart public health attacks the weakest link in each chain: chlorinating wells destroys water reservoirs; insecticide-treated bed nets block mosquito portals of entry; cough etiquette blocks portals of exit; and immunization turns a **susceptible host** into an immune barrier.',
        ],
      },
    ],
    typesList: [
      { name: 'Airborne & Droplet Route', description: 'Microbes carried via respiratory spray or suspended dust particles into nose and lungs.', example: 'Tuberculosis, measles, influenza, meningitis.' },
      { name: 'Fecal-Oral (Water & Food) Route', description: 'Pathogens shed in faeces contaminating unwashed hands, flies, raw vegetables, or drinking wells.', example: 'Cholera, typhoid fever, poliomyelitis, hepatitis A.' },
      { name: 'Vector-Borne & Contact Routes', description: 'Bites from blood-feeding arthropods or direct skin/mucosal contact.', example: 'Malaria (Anopheles), yellow fever (Aedes), Lassa fever (rodent urine), ringworm (fomites).' },
    ],
    characteristics: [
      'Asymptomatic carriers can shed live pathogens silently throughout the community.',
      'Antibiotics kill bacteria but are completely useless against viral colds, flu, or measles.',
      'Breaking just one link in the six-part infection chain halts onward transmission.',
      'Overcrowding, poor ventilation, stagnant puddles, and open defecation amplify infection speed.',
    ],
    advantages: [
      'Mapping the exact transmission mode guides cheap targeted prevention instead of panic.',
      'Routine hygiene habits (handwashing, safe water, food covers) block dozens of diseases simultaneously.',
      'Quarantine and contact tracing contain rare hemorrhagic fevers early before wide spread.',
    ],
    disadvantages: [
      'Misusing antibiotics on viral sore throats breeds dangerous antimicrobial resistance (AMR).',
      'Stigma against infected patients drives cases underground, delaying early isolation and care.',
      'Uncontrolled stagnant waste invites vector breeding right beside residential homes.',
    ],
    table: {
      title: 'Five Major Pathogen Groups & Transmission Profiles',
      headers: ['Pathogen Type', 'Example Diseases', 'Main Transmission Route', 'Key Prevention / Treatment'],
      rows: [
        ['Bacteria', 'Cholera, Typhoid, TB, Gonorrhoea', 'Water/food, droplets, sexual contact', 'Sanitation, antibiotics (full course), BCG vaccine'],
        ['Viruses', 'Measles, HIV, Lassa fever, Polio', 'Droplets, blood/sex, rodent excreta, fecal-oral', 'Vaccines (MMR/OPV), rodent proofing, antivirals/ART'],
        ['Protozoa', 'Malaria, Amoebic dysentery', 'Female Anopheles mosquito, contaminated water', 'ITNs, drainage, antimalarials (ACTs)'],
        ['Fungi', 'Ringworm, Athlete’s foot, Candidiasis', 'Direct contact, shared damp combs/towels', 'Dry clean skin, no towel sharing, topical antifungals'],
        ['Helminths', 'Hookworm, Roundworm, Bilharzia', 'Barefoot soil contact, polluted snail ponds', 'Footwear, safe toilets, deworming tablets (albendazole)'],
      ],
    },
    diagram: {
      title: 'Six-Link Chain of Infection & Snapping Points',
      ascii:
        '  [1. Pathogen] ──▶ [2. Reservoir] ──▶ [3. Portal of Exit]\n' +
        '                          │                  (Mask / Tissue)\n' +
        '                     (Clean Water)                   │\n' +
        '                                                     ▼\n' +
        '  [6. Susceptible Host] ◀── [5. Entry] ◀── [4. Transmission Mode]\n' +
        '    (Immunization!)        (Bed Net / Shoes)   (20s Soap Handwash)',
      description: 'Circular model illustrating the six sequential links required for communicable disease spread and practical barriers at each link.',
    },
    workedExamples: [
      {
        problem: 'In a boarding school, 18 students develop watery diarrhoea two days after eating cold unwashed salad prepared by a kitchen worker with unwashed hands. Identify every link in this Chain of Infection.',
        steps: [
          'Pathogen & Reservoir: Enteric bacteria/protozoa residing in the infected food handler’s gut.',
          'Portal of Exit -> Transmission: Shed in stool -> transferred via unwashed fingers (vehicle: cold salad).',
          'Portal of Entry -> Host: Ingested through mouth by susceptible students.',
        ],
        answer: 'Snapping the transmission link with mandatory 20-second soap handwashing after toilet use and excluding symptomatic food handlers would have prevented all 18 cases.',
      },
      {
        problem: 'A student demands amoxicillin capsules for a runny nose and viral common cold. Why should the health educator advise against antibiotics?',
        steps: [
          'Amoxicillin targets bacterial cell wall synthesis.',
          'Common cold is caused by rhinoviruses, which have no bacterial cell walls.',
          'Unnecessary antibiotics kill helpful gut flora and encourage resistant superbugs.',
        ],
        answer: 'Antibiotics cannot kill viruses; supportive rest, fluids, and tissue hygiene speed viral recovery without breeding antibiotic resistance.',
      },
    ],
    keyPoints: [
      'Every communicable disease depends on six continuous links from pathogen to susceptible host.',
      'Bacteria, viruses, fungi, protozoa, and helminths differ fundamentally in structure and drug sensitivity.',
      'Blocking portals of entry/exit or sanitizing reservoirs halts epidemics faster than hospital treatment alone.',
      'Misusing antibiotics for viral colds accelerates dangerous drug-resistant infections.',
      'Handwashing with soap, safe toilets, bed nets, and childhood vaccines form the core preventive shield.',
    ],
    topicSummary: 'Communicable diseases propagate through a six-link chain involving specific pathogen classes; targeting transmission routes—airborne, fecal-oral, contact, and vector-borne—allows communities to break outbreaks efficiently.',
    practiceQuestions: [
      { question: 'List the six links in the Chain of Infection in order.', answer: 'Pathogen, Reservoir, Portal of Exit, Mode of Transmission, Portal of Entry, Susceptible Host.', explanation: 'Removing any single link prevents infection spread.' },
      { question: 'What is the difference between a carrier and a vector?', answer: 'A human/animal carrier harbours a pathogen internally without always showing symptoms; a vector (usually an arthropod like a mosquito) transfers the pathogen between hosts.', explanation: 'Typhoid Mary was a human carrier; Anopheles mosquito is a biological vector.' },
      { question: 'Name one disease caused by each: bacterium, virus, protozoon, fungus, helminth.', answer: 'Cholera (bacterium), Measles (virus), Malaria (protozoon), Ringworm (fungus), Hookworm (helminth).', explanation: 'Each class requires distinct diagnosis and therapy.' },
      { question: 'Define incubation period and state why it makes airport screening tricky.', answer: 'Time from pathogen entry to first symptoms; infected travellers appear healthy and pass fever checks while carrying microbes.', explanation: 'Hidden incubation explains why quarantine lasts days beyond exposure.' },
      { question: 'Give three examples of fomites commonly found inside schools.', answer: 'Shared hair combs, damp towels, doorknobs, or unwashed sports bibs.', explanation: 'Fomites are inanimate objects capable of transferring infectious agents.' },
      { question: 'Why does wearing closed shoes prevent hookworm infection?', answer: 'Hookworm larvae in faeces-contaminated soil penetrate bare foot skin directly.', explanation: 'Footwear breaks the portal-of-entry link cleanly.' },
    ],
  },
  {
    id: 'sss-health-ed-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'Second Term',
    order: 11,
    title: 'Malaria, Typhoid, Cholera & TB Control',
    summary: 'Causative Agents, Life Cycles, Hallmark Symptoms, Oral Rehydration Therapy (ORT), DOTS Treatment & Vector/Water Control in West Africa.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Four major communicable illnesses account for vast hospital admissions and missed school weeks across Nigeria: **Malaria**, **Typhoid Fever**, **Cholera**, and **Tuberculosis (TB)**. Recognizing hallmark symptoms early—and understanding why **ORS saves cholera lives within hours** or why **TB requires six months of DOTS pills**—empowers families to protect every household cleanly.',
    definitions: [
      { term: 'Malaria', meaning: 'Mosquito-borne parasitic disease caused by Plasmodium protozoa (most dangerously P. falciparum), transmitted via bites of infected female Anopheles mosquitoes.' },
      { term: 'Typhoid Fever', meaning: 'Systemic bacterial infection caused by Salmonella enterica serotype Typhi, spreading via water or food contaminated with human faeces or urine.' },
      { term: 'Cholera', meaning: 'Acute watery diarrhoeal disease caused by Vibrio cholerae bacteria; its toxin flushes huge amounts of water and salts out of the small intestine, risking fatal dehydration within hours.' },
      { term: 'Tuberculosis (TB)', meaning: 'Chronic airborne bacterial infection caused by Mycobacterium tuberculosis, damaging lungs (pulmonary TB) via cough droplets in crowded, poorly ventilated spaces.' },
      { term: 'DOTS (Directly Observed Treatment, Short-Course)', meaning: 'WHO-recommended TB treatment strategy ensuring patients take full multi-drug combinations for 6 months under supportive observation to guarantee cure and stop multi-drug resistance.' },
    ],
    formulas: [
      { label: 'Life-Saving Homemade Salt-Sugar Solution (SSS)', expression: '1 Litre Clean Boiled/Safe Water  +  6 Level Teaspoons Sugar  +  ½ Level Teaspoon Salt', notes: 'Wait until cool; taste should never be saltier than tears! Use commercial ORS packets whenever available.' },
      { label: 'Test-Treat-Track Malaria Rule', expression: 'Suspected Fever  →  Rapid Diagnostic Test (RDT) or Microscopy  →  Full Artemisinin-Based Combination Therapy (ACT)', notes: 'Always confirm malaria before dosing; finishing the full 3-day ACT clears hidden blood parasites!' },
    ],
    sections: [
      {
        heading: 'Malaria & Tuberculosis: Airborne & Vector-Borne Giants',
        paragraphs: [
          'Only the **female *Anopheles* mosquito** bites humans at dusk and night to nourish her eggs, injecting *Plasmodium* sporozoites that multiply inside the liver before bursting red blood cells—triggering cyclical high fever, chills, body aches, and anaemia. Effective control pairs sleeping nightly under **Long-Lasting Insecticidal Nets (LLINs)**, clearing stagnant tyre/gutter water, screening windows, and completing **ACT** drugs only after RDT/microscopy confirmation.',
          '**Tuberculosis** spreads via microscopic droplets suspended when an untreated pulmonary patient coughs or sneezes indoors. Any cough lasting **longer than two weeks**, paired with evening night sweats, unexplained weight loss, or blood-streaked sputum, requires free government clinic sputum testing (**GeneXpert**) and faithful **6-month DOTS therapy** inside well-ventilated rooms.',
        ],
      },
      {
        heading: 'Typhoid & Cholera: Defeating Waterborne Killer Outbreaks',
        paragraphs: [
          'Though both spread along the fecal-oral route, **Cholera** hits explosively with sudden painless “rice-water” stools and vomiting that can kill via hypovolemic shock inside **12 hours** unless **Oral Rehydration Salts (ORS)** and intravenous fluids immediately replace lost electrolytes. Antibiotics merely shorten shedding; **rehydration is the true life-saver!**',
          '**Typhoid fever** develops more gradually over 1–3 weeks with step-ladder fever, headache, abdominal pain, constipation or diarrhoea, and risk of intestinal perforation if poorly treated with improper over-the-counter pills. Boiling or chlorinating water, sealing pit latrines away from wells, washing raw fruits thoroughly, and vaccinating food handlers defeat both diseases permanently.',
        ],
      },
    ],
    typesList: [
      { name: 'Vector Control (Malaria)', description: 'Eliminating mosquito breeding water and blocking nocturnal human-vector bites.', example: 'LLIN bed nets, indoor residual spraying, larviciding puddles, window mesh.' },
      { name: 'Rapid Rehydration (Cholera)', description: 'Restoring lost water, sodium, potassium, and glucose continuously to prevent kidney/circulatory collapse.', example: 'Sipping ORS after every loose stool plus zinc tablets for children.' },
      { name: 'Airborne Containment (TB)', description: 'Prompt diagnosis, cross-ventilation, cough etiquette, BCG newborn vaccination, and 6-month DOTS cure.', example: 'Opening opposite classroom windows wide to dilute airborne droplet nuclei.' },
    ],
    characteristics: [
      'Female Anopheles mosquitoes feed primarily indoors between dusk and dawn.',
      'Cholera kills swiftly through extreme salt-water dehydration rather than high fever.',
      'Stopping TB drugs early after feeling better at Week 4 breeds deadly MDR-TB.',
      'Blood smear or RDT avoids misdiagnosing typhoid or viral pneumonia as “automatic malaria.”',
    ],
    advantages: [
      'ORS/SSS saves over 90% of severe watery diarrhoea patients at negligible cost.',
      'Completing free DOTS therapy renders infectious TB patients non-contagious within weeks.',
      'Consistent LLIN net use slashes child malaria morbidity and school absenteeism drastically.',
    ],
    disadvantages: [
      'Self-medicating unconfirmed fevers wastes money and hides true bacterial sepsis or typhoid.',
      'Open sewage drainage near market borehole taps turns minor cholera cases into citywide outbreaks.',
      'Closing bus and bedroom windows tightly traps infectious TB droplets indoors for hours.',
    ],
    table: {
      title: 'Comparative Control Profile: Nigeria’s Top Four Communicable Threats',
      headers: ['Disease', 'Causative Agent', 'Hallmark Clue', 'Core Cure & Community Shield'],
      rows: [
        ['Malaria', 'Plasmodium falciparum (Protozoon)', 'Cyclic fever, chills, headache, anaemia', 'RDT + full 3-day ACT; LLIN nets + clean drainage'],
        ['Typhoid', 'Salmonella Typhi (Bacterium)', 'Rising step-ladder fever, gut pain, weakness', 'Prescribed antibiotic (culture/Widal caution); safe water + toilets'],
        ['Cholera', 'Vibrio cholerae (Bacterium)', 'Sudden painless “rice-water” stool, sunken eyes', 'Immediate ORS/IV fluids + zinc; chlorination + handwashing'],
        ['Tuberculosis', 'Mycobacterium tuberculosis', 'Cough >2 weeks, night sweats, weight loss', '6-month DOTS combo drugs; open ventilation + BCG'],
      ],
    },
    diagram: {
      title: 'Four-Corner Defense Against Endemic Nigerian Infections',
      ascii:
        '     [LLIN BED NET & DRAINAGE] ──▶ Blocks Malaria (Anopheles)\n' +
        '     [CHLORINE WATER + SOAP]   ──▶ Blocks Cholera & Typhoid\n' +
        '     [AIRY ROOMS + 6m DOTS]    ──▶ Blocks Tuberculosis (MDR-TB)\n' +
        '     [ORS / SSS ON STANDBY]    ──▶ Prevents Shock in Watery Stools',
      description: 'Summary action map matching each endemic pathogen to its fastest household and community shield.',
    },
    workedExamples: [
      {
        problem: 'A father wakes at 2 a.m. with repeated watery stools looking like cloudy rice water and dry cracked lips, hours from the nearest hospital. State the immediate home action before travel.',
        steps: [
          'Painless “rice-water” diarrhoea signals suspected acute cholera dehydration.',
          'Waiting passively until morning transport can cause fatal hypovolemic shock.',
          'Mix clean boiled-and-cooled water (1 L) + 6 level tsp sugar + ½ level tsp salt (or ORS sachet) and give frequent small sips during immediate transfer to clinic.',
        ],
        answer: 'Begin continuous ORS/SSS hydration immediately and transport urgently to the nearest clinic for IV fluids and evaluation.',
      },
      {
        problem: 'A TB patient feels completely strong after taking DOTS tablets for 6 weeks and decides to stop the remaining 18 weeks of pills. Why must the health worker intervene urgently?',
        steps: [
          'Slow-growing Mycobacterium tuberculosis bacteria remain dormant inside lung granulomas.',
          'Stopping treatment at Week 6 leaves hardier mutant bacteria alive.',
          'Those survivors multiply into Multi-Drug Resistant TB (MDR-TB) that is harder, costlier, and toxic to treat.',
        ],
        answer: 'Complete the full 6-month DOTS regimen to eradicate dormant bacteria and prevent deadly MDR-TB relapse.',
      },
    ],
    keyPoints: [
      'Malaria requires parasite confirmation (RDT/microscopy) followed by full ACT completion plus nightly bed nets.',
      'Cholera emergencies demand instant ORS/IV fluid replacement—never delay waiting for fever.',
      'Typhoid spreads through faecal contamination of water and cold food; boiling/chlorination breaks the link.',
      'Coughs lasting over two weeks warrant free TB screening and strict 6-month DOTS completion.',
      'Clean drainage, cross-ventilation, safe VIP toilets, and handwashing prevent all four together.',
    ],
    topicSummary: 'Endemic illnesses—malaria, typhoid, cholera, and tuberculosis—have distinct pathogens and telltale signs, yet simple proven measures (LLINs, ORS, safe water, ventilation, and completed DOTS/ACT therapy) prevent deaths reliably.',
    practiceQuestions: [
      { question: 'Name the exact vector and causative protozoon of severe malaria in Nigeria.', answer: 'Female Anopheles mosquito; Plasmodium falciparum.', explanation: 'Only the female mosquito requires human blood protein for egg development.' },
      { question: 'Why is Oral Rehydration Therapy (ORS) more urgent than antibiotics in severe cholera?', answer: 'Severe salt-and-water loss causes deadly shock within hours; ORS restores circulating volume immediately.', explanation: 'Electrolytes and glucose co-transport pulls water swiftly across intestinal cells.' },
      { question: 'Give the exact home recipe for 1 litre of Salt-Sugar Solution (SSS).', answer: '1 litre safe/boiled cooled water + 6 level teaspoons sugar + ½ level teaspoon salt.', explanation: 'Exact proportions prevent dangerous salt overload.' },
      { question: 'List three warning symptoms suggesting pulmonary tuberculosis.', answer: 'Persistent cough >2 weeks, drenching night sweats, unintentional weight loss (or blood in sputum).', explanation: 'Prompt sputum testing enables free early cure.' },
      { question: 'What dangerous consequence arises if a patient quits TB medication after one month?', answer: 'Relapse and creation of Multi-Drug Resistant Tuberculosis (MDR-TB).', explanation: 'Surviving resistant bacilli spread directly to household contacts.' },
      { question: 'State two ways cholera and typhoid prevention overlap completely.', answer: 'Drinking boiled/chlorinated water and washing hands with soap before eating and after toileting.', explanation: 'Both travel along the fecal-oral pathway.' },
    ],
  },
  {
    id: 'sss-health-ed-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'Second Term',
    order: 12,
    title: 'HIV/AIDS, STIs & Prevention',
    summary: 'Pathology of HIV vs AIDS, Common STIs (Gonorrhoea, Syphilis, Chlamydia, HPV), ABCDE Prevention, Antiretroviral Therapy (ART) & Zero Stigma.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Understanding **Sexually Transmitted Infections (STIs)** and **HIV/AIDS** replaces urban myths with lifesaving medical science! Today, **HIV** is a manageable chronic viral condition when treated consistently with **Antiretroviral Therapy (ART)**—and learning exact transmission truths alongside empathetic anti-stigma protection keeps youths safe, informed, and compassionate.',
    definitions: [
      { term: 'HIV (Human Immunodeficiency Virus)', meaning: 'A retrovirus that gradually destroys white blood cells called CD4+ T-lymphocytes, weakening the body’s immune defense against opportunistic infections.' },
      { term: 'AIDS (Acquired Immune Deficiency Syndrome)', meaning: 'The advanced clinical stage of untreated HIV infection when severe CD4 depletion lets rare infections (like TB, oral thrush, or Kaposi sarcoma) attack the body.' },
      { term: 'STI (Sexually Transmitted Infection)', meaning: 'Bacterial, viral, or protozoan infection transmitted primarily during unprotected vaginal, anal, or oral sexual contact (e.g., chlamydia, gonorrhoea, syphilis, genital herpes, HPV).' },
      { term: 'Antiretroviral Therapy (ART)', meaning: 'Daily lifelong combination medication suppressing HIV replication down to undetectable levels—keeping patients healthy and eliminating sexual transmission (U=U).' },
      { term: 'PMTCT (Prevention of Mother-to-Child Transmission)', meaning: 'Testing pregnant mothers early and providing ART so HIV-positive mothers deliver healthy HIV-negative babies safely.' },
    ],
    formulas: [
      { label: 'Strict Four Routes of HIV Transmission', expression: 'Unprotected Sex  +  Infected Blood / Unsterile Needles  +  Mother-to-Child (Pregnancy/Birth/Milk)', notes: 'HIV NEVER spreads through handshakes, mosquitoes, shared spoons, swimming pools, or hugging!' },
      { label: 'U = U Medical Breakthrough', expression: 'Daily ART Adherence  →  Undetectable Viral Load  =  Untransmittable Sexually!', notes: 'Consistent free ART transforms HIV from a fatal crisis into normal full lifespan!' },
    ],
    sections: [
      {
        heading: 'Bacterial vs. Viral STIs & Long-Term Consequences If Untreated',
        paragraphs: [
          'Bacterial STIs—**Gonorrhoea**, **Chlamydia**, and **Syphilis**—plus protozoan **Trichomoniasis** are completely curable with targeted antibiotics when BOTH partners complete full therapy! Left untreated silently (many women show mild or zero early symptoms), gonorrhoea and chlamydia scar fallopian tubes, triggering **Pelvic Inflammatory Disease (PID)**, ectopic pregnancy, and permanent infertility, while untreated syphilis damages heart valves and the brain years later.',
          'Viral STIs—**HIV**, **Herpes Simplex (HSV)**, **Hepatitis B**, and **Human Papillomavirus (HPV)**—stay in the body longer-term, though vaccines now powerfully prevent **Hepatitis B** and cancer-causing **HPV** strains! Notice too that any open STI sore multiplies HIV transmission risk severalfold by giving the virus easy bloodstream entry.',
        ],
      },
      {
        heading: 'Evidence-Based Prevention, Voluntary Testing & Ending Stigma',
        paragraphs: [
          'Public health summarizes STI protection cleanly: **Abstinence** (100% effective during adolescence), **Be Faithful** to one mutually tested uninfected partner, **Consistent Condom Use** (correct latex barrier use), **Avoiding Unsterile Blades/Needles**, and **Early Voluntary Counselling & Testing (HCT)**. Pre-Exposure Prophylaxis (**PrEP**) and Post-Exposure Prophylaxis (**PEP** taken within 72 hours of needle-stick or assault) also block HIV establishment dramatically.',
          'Crucially, mocking or firing people living with HIV (**stigma and discrimination**) violates Nigerian law and scares people away from testing and life-saving **ART**. Casual classroom sitting, sharing plates, mosquitoes, and friendly hugs carry **zero** HIV risk!',
        ],
      },
    ],
    typesList: [
      { name: 'Curable Bacterial STIs', description: 'Treatable completely with prescribed antibiotics and simultaneous partner treatment.', example: 'Gonorrhoea, Syphilis, Chlamydia.' },
      { name: 'Preventable / Manageable Viral STIs', description: 'Controlled via vaccines, barrier methods, or lifelong viral suppression.', example: 'HIV (ART), HPV (vaccine stops cervical cancer), Hepatitis B (vaccine).' },
      { name: 'Post- & Pre-Exposure Shields (PEP / PrEP)', description: 'Emergency 28-day antiretroviral pills started within 72 hours of accidental exposure (PEP) or preventive daily dosing (PrEP).', example: 'Nurse receiving PEP promptly after an accidental hospital needle-stick.' },
    ],
    characteristics: [
      'HIV attacks CD4 T-helper white blood cells slowly over years before AIDS ever appears.',
      'Many dangerous STIs like chlamydia show NO obvious early symptoms yet still scar fertility.',
      'Mosquitoes digest HIV rather than injecting it—insect bites NEVER transmit HIV.',
      'Early maternal ART enables HIV-positive mothers to raise healthy HIV-negative children.',
    ],
    advantages: [
      'Routine confidential HCT testing catches infections before permanent organ or fertility injury.',
      'HPV vaccination in pre-teen girls prevents the vast majority of adult cervical cancers.',
      'Free government ART restores normal immunity, careers, marriage, and life expectancy.',
    ],
    disadvantages: [
      'Treating only one sexual partner while leaving the other untreated triggers instant re-infection (“ping-pong effect”).',
      'Sharing unsterilized manicure clippers, tattoo needles, or razor blades carries real blood-borne HIV/Hepatitis B risk.',
      'Social stigma silences youths from seeking free PEP within the vital 72-hour window after assault.',
    ],
    table: {
      title: 'Major STIs & HIV: Pathogens, Risks & Modern Protection',
      headers: ['Infection', 'Pathogen Type', 'Key Risk If Ignored', 'Prevention / Standard Care'],
      rows: [
        ['HIV / AIDS', 'Retrovirus', 'Severe CD4 collapse & fatal opportunistic infections', 'Abstinence, condoms, sterile blades, free daily ART, PEP/PrEP'],
        ['Gonorrhoea / Chlamydia', 'Bacteria', 'Pelvic Inflammatory Disease (PID), tubal infertility', 'Prescribed antibiotics for BOTH partners; condom barrier'],
        ['Syphilis', 'Bacterium (Treponema)', 'Painless chancre → heart/brain damage years later', 'Penicillin cure; prenatal screening protects unborn foetus'],
        ['HPV', 'Virus', 'Genital warts & cervical/throat cancer', 'HPV vaccination (ages 9–14), regular cervical Pap/VIA screening'],
        ['Hepatitis B', 'Virus', 'Chronic liver cirrhosis & liver cancer', '3-dose HBV vaccine, safe blood screening, sterile instruments'],
      ],
    },
    diagram: {
      title: 'HIV Transmission Truths vs. Zero-Risk Myths',
      ascii:
        '  REAL TRANSMISSION ROUTES (Act!):         ZERO-RISK DAILY CONTACT (No Fear!):\n' +
        '  • Unprotected sexual fluids             • Handshakes, hugs, sitting in class\n' +
        '  • Unscreened blood / shared needles     • Mosquitoes or bedbug bites\n' +
        '  • Mother-to-child (without ART)         • Sharing bowls, spoons, or toilets',
      description: 'Side-by-side clarification distinguishing verified body-fluid transmission routes from harmless everyday social interactions.',
    },
    workedExamples: [
      {
        problem: 'A community volunteer accidentally steps on a freshly discarded clinical syringe in a health outreach waste bin. What time-critical protocol must occur immediately?',
        steps: [
          'Wash the puncture wound gently with clean running water and soap immediately (do NOT squeeze violently or scrub with harsh bleach).',
          'Report straight to the clinic doctor within 72 hours (ideally within 2 hours).',
          'Evaluate HIV/Hepatitis B status and initiate a 28-day Post-Exposure Prophylaxis (PEP) course plus HBV booster if needed.',
        ],
        answer: 'Wash with soap and water immediately and begin hospital PEP evaluation within 72 hours.',
      },
      {
        problem: 'A young man finishes a clinic antibiotic prescription for gonorrhoea, feels cured, and refuses to inform his girlfriend. Explain what happens next.',
        steps: [
          'His untreated girlfriend may still harbour symptomless gonorrhoea bacteria.',
          'Upon resuming unprotected sex, she passes the bacteria right back to him (“ping-pong re-infection”) while facing PID infertility risk.',
        ],
        answer: 'Both partners must always be tested and cured simultaneously with abstinence or condoms until treatment finishes.',
      },
    ],
    keyPoints: [
      'HIV attacks CD4 white blood cells; consistent ART prevents progression to AIDS and stops transmission.',
      'Mosquito bites, shared dishes, hugging, and classroom contact NEVER transmit HIV.',
      'Bacterial STIs (gonorrhoea, chlamydia, syphilis) cure fully only when both partners finish antibiotics.',
      'Vaccines safely protect youth against Hepatitis B and cancer-causing HPV strains.',
      'Zero stigma empowers testing, early PMTCT for mothers, and emergency 72-hour PEP access.',
    ],
    topicSummary: 'HIV/AIDS and common STIs spread specifically via sexual fluids, unscreened blood, or mother-to-child pathways; science-backed prevention, HPV/HBV vaccines, partner treatment, ART, and compassionate anti-stigma policies protect communities effectively.',
    practiceQuestions: [
      { question: 'Explain the exact clinical difference between HIV and AIDS.', answer: 'HIV is the virus attacking CD4 T-cells; AIDS is the late stage when severe immune collapse causes opportunistic infections.', explanation: 'People on daily ART with HIV may never develop AIDS.' },
      { question: 'List three myths that NEVER transmit HIV.', answer: 'Mosquito bites, handshakes/hugging, and sharing plates/utensils or toilets.', explanation: 'HIV dies rapidly outside specific warm body fluids and is not vector-borne.' },
      { question: 'Why must both sexual partners receive treatment for bacterial STIs even if one feels fine?', answer: 'Asymptomatic partners re-infect cured partners (“ping-pong effect”) and suffer silent PID/infertility.', explanation: 'Simultaneous cure breaks the re-infection loop.' },
      { question: 'What does PEP stand for, and within how many hours of exposure must it start?', answer: 'Post-Exposure Prophylaxis; within 72 hours.', explanation: 'Starting ART within 72 hours blocks viral integration before systemic spread.' },
      { question: 'Name two viral STIs against which safe preventive vaccines exist.', answer: 'Hepatitis B and Human Papillomavirus (HPV).', explanation: 'Both prevent chronic liver or cervical cancer decades later.' },
      { question: 'How does PMTCT help an HIV-positive expectant mother?', answer: 'Through early prenatal ART, safe delivery care, and infant prophylaxis, ensuring the baby is born HIV-free.', explanation: 'Viral suppression cuts vertical transmission below 1–2%.' },
    ],
  },
  {
    id: 'sss-health-ed-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'Second Term',
    order: 13,
    title: 'Immunization & Herd Immunity',
    summary: 'Active vs Passive Immunity, Nigerian National Immunization Schedule (BCG, OPV, Penta, Measles, Yellow Fever, HPV), Cold Chain & Herd Protection.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Why have smallpox and wild poliovirus vanished across Nigeria while measles still flares wherever clinic coverage drops? The hero is **Immunization**—training the body’s memory B- and T-lymphocytes safely BEFORE wild deadly germs ever strike, and weaving **Herd Immunity** so tightly across a town that epidemics run out of victims!',
    definitions: [
      { term: 'Immunity', meaning: 'The body’s defensive capacity—via antibodies, memory cells, and phagocytes—to recognize and neutralize specific invading pathogens or toxins.' },
      { term: 'Active Immunity', meaning: 'Long-lasting protection built when a person’s OWN immune system produces antibodies and memory cells after vaccination (artificial) or natural recovery (natural).' },
      { term: 'Passive Immunity', meaning: 'Immediate but temporary protection gained by receiving ready-made antibodies—across mother’s placenta/breastmilk (natural) or anti-tetanus serum injections (artificial).' },
      { term: 'Vaccine', meaning: 'Safe biological preparation containing weakened (live-attenuated), killed, toxoid, or subunit antigen fragments that stimulate lasting immune memory without causing full disease.' },
      { term: 'Cold Chain', meaning: 'Unbroken temperature-controlled storage and transport network (typically +2°C to +8°C) preserving vaccine potency from factory to remote rural health posts.' },
    ],
    formulas: [
      { label: 'Active vs. Passive Trade-Off', expression: 'Active (Vaccine) = Slow Start + Years/Lifelong Memory   |   Passive (Antiserum) = Instant Shield + Weeks Duration', notes: 'Newborns enjoy maternal colostrum antibodies passively while building active shots step-by-step!' },
      { label: 'Herd Immunity Firewall', expression: 'High Vaccination Coverage (e.g., 85–95%)  →  Breaks Transmission Chains  →  Shields Unvaccinated Infants & Cancer Patients', notes: 'Skipping measles shots tears holes straight through that protective community shield!' },
    ],
    sections: [
      {
        heading: 'How Vaccines Train Memory Cells & Nigeria’s EPI Schedule',
        paragraphs: [
          'When a child receives a safe measles or pentavalent shot, immune **B-cells** manufacture targeted antibodies while long-lived **memory cells** memorize the invader’s surface signature. If wild measles virus later enters the classroom, memory cells launch a lightning **secondary response** within hours—crushing infection silently before spots or pneumonia develop!',
          'Nigeria’s National Primary Health Care Development Agency (**NPHCDA**) schedule starts immediately **at birth** with **BCG** (severe TB), **OPV-0** (polio drops), and **Hepatitis B-0**; continues at **6, 10, and 14 weeks** with **Pentavalent** (Diphtheria, Pertussis, Tetanus, Hib, HepB), **PCV** (pneumonia), **Rotavirus**, **OPV/IPV**; delivers **Measles & Yellow Fever** at **9 months** (plus second measles dose at 15 months); and offers **HPV** for girls aged **9–14** plus **Tetanus-Diphtheria** boosters for mothers.',
        ],
      },
      {
        heading: 'Safeguarding Vaccine Cold Chain & Herd Protection',
        paragraphs: [
          'Even the best vaccine spoils permanently if frozen incorrectly or baked in a hot car! Solar direct-drive vaccine refrigerators (**+2°C to +8°C**), Vaccine Vial Monitors (**VVMs**—little square colour stickers proving a vial stayed cool), and insulated cold boxes with conditioned ice packs protect rural clinic potency daily.',
          'When roughly **95%** of children in a community hold measles immunity (**Herd Immunity**), each stray spark meets immune walls and dies out automatically—shielding fragile newborn babies under 9 months and immunocompromised children who cannot yet take live shots.',
        ],
      },
    ],
    typesList: [
      { name: 'Live-Attenuated Vaccines', description: 'Live microbes weakened in laboratories to multiply gently without causing full illness.', example: 'BCG, Oral Polio (OPV), Measles, Yellow Fever.' },
      { name: 'Inactivated / Subunit & Toxoid Vaccines', description: 'Killed microbes, purified surface proteins, or inactivated bacterial toxins.', example: 'IPV (injected polio), Hepatitis B, Tetanus toxoid, Diphtheria toxoid.' },
      { name: 'Artificial Passive Sera', description: 'Pre-formed emergency antibodies injected after high-risk exposure.', example: 'Anti-Tetanus Serum (ATS) after rusty nail wounds, anti-rabies immunoglobulin.' },
    ],
    characteristics: [
      'Natural passive colostrum protects newborns during the dangerous first months of life.',
      'Booster doses refresh fading memory cell levels across childhood and adulthood.',
      'Herd immunity shields even tiny unvaccinated infants once community coverage crosses threshold.',
      'A darkened inner square on a Vaccine Vial Monitor (VVM) flags heat-spoiled vaccine that MUST be discarded.',
    ],
    advantages: [
      'Eradicated smallpox globally and wiped out wild poliovirus across Africa.',
      'Costs tiny fractions compared with hospital intensive care for tetanus, diphtheria, or measles brain swelling.',
      'Prevents lifelong polio paralysis, deafness from rubella, and liver cancer from Hepatitis B.',
    ],
    disadvantages: [
      'Cold chain power failures can silently ruin entire clinic vaccine batches if VVM checks are ignored.',
      'Online vaccine rumours create coverage pockets where measles outbreaks rebound fatally.',
      'Mild transient arm soreness or low 24-hour fever occasionally scares uninformed parents away from second doses.',
    ],
    table: {
      title: 'Key Vaccines in Nigeria’s Routine Child & Adolescent Schedule',
      headers: ['Age Window', 'Vaccines Given', 'Diseases Prevented'],
      rows: [
        ['At Birth', 'BCG, OPV-0, Hep B-0', 'Severe childhood TB, Polio, early Hepatitis B'],
        ['6, 10, 14 Weeks', 'Penta (DPT-HepB-Hib), PCV, Rota, OPV/IPV', 'Diphtheria, Pertussis, Tetanus, Pneumonia, Diarrhoea, Polio'],
        ['9 Months (+15m)', 'Measles (MCV1/2), Yellow Fever, MenA', 'Measles, Yellow Fever, Meningococcal Meningitis'],
        ['Ages 9–14 / Antenatal', 'HPV (girls), Tetanus-Diphtheria (Td)', 'Cervical cancer (HPV); Maternal & Neonatal Tetanus'],
      ],
    },
    diagram: {
      title: 'Cold Chain & Herd Immunity Shield',
      ascii:
        '  Vaccine Factory ──(+2°C..+8°C)──▶ Solar Clinic Fridge ──▶ Cold Box ──▶ Child!\n' +
        '                                       (Check VVM Sticker!)\n\n' +
        '  HERD IMMUNITY:   [I][I][I][I][V][I][I]  (I = Immune; V = Vulnerable infant)\n' +
        '                   Wild Measles hits [I] and DIES OUT before reaching [V]!',
      description: 'End-to-end vaccine temperature control (+2°C to +8°C) paired with herd protection shielding vulnerable infants.',
    },
    workedExamples: [
      {
        problem: 'A boy steps deeply onto a rusty nail on a farm and never completed his Pentavalent/Tetanus shots. Compare why the clinic gives BOTH Anti-Tetanus Serum (ATS) AND a Tetanus Toxoid (TT) vaccine in opposite limbs.',
        steps: [
          'Tetanus toxin kills fast; Tetanus Toxoid takes ~10–14 days to train new active antibodies.',
          'ATS supplies immediate ready-made antibodies (artificial passive immunity) to neutralize free toxin today.',
          'TT stimulates his own immune memory (artificial active immunity) for long-term protection afterward.',
        ],
        answer: 'ATS bridges the dangerous 2-week gap passively right away, while TT builds lasting active immunity for future years.',
      },
      {
        problem: 'During an immunization outreach, a nurse inspects the Vaccine Vial Monitor (VVM) and notices the inner square has turned darker than the outer blue circle. What must she do?',
        steps: [
          'A VVM darker inner square indicates cumulative heat exposure beyond safe limits (+8°C exceeded too long).',
          'Injecting heat-inactivated vaccine gives false reassurance with zero protection.',
        ],
        answer: 'Discard that spoiled vial immediately according to clinic waste rules and draw a potent vial whose inner square remains clearly lighter.',
      },
    ],
    keyPoints: [
      'Active immunity builds lasting memory cells; passive immunity acts instantly via transferred antibodies.',
      'Nigeria’s routine schedule protects children from birth (BCG/OPV/HepB) through adolescence (HPV).',
      'Cold chain integrity (+2°C to +8°C) verified by VVM stickers ensures every shot retains real potency.',
      'Herd immunity breaks transmission networks, protecting newborns and medically fragile neighbours.',
      'Never rely solely on mild side-effect fears—vaccines are millions of times safer than wild diseases.',
    ],
    topicSummary: 'Immunization trains memory immunity safely before wild pathogens invade; keeping vaccines potent within the +2°C–+8°C cold chain and achieving high coverage establishes herd immunity across whole communities.',
    practiceQuestions: [
      { question: 'Differentiate between active and passive immunity with one natural example of each.', answer: 'Active: immune system makes its own antibodies (e.g., recovering from chickenpox); Passive: receiving pre-made antibodies (e.g., maternal antibodies in breastmilk/placenta).', explanation: 'Active lasts years; passive fades over weeks to months.' },
      { question: 'Which three vaccines are administered to a Nigerian newborn at birth?', answer: 'BCG, OPV-0, and Hepatitis B-0.', explanation: 'Early dosing prevents neonatal transmission and severe infant TB.' },
      { question: 'State the safe cold chain temperature range for routine vaccines.', answer: '+2°C to +8°C.', explanation: 'Both overheating and accidental freezing ruin sensitive vaccines.' },
      { question: 'How does Herd Immunity protect a 3-month-old baby who is too young for the measles shot?', answer: 'Because nearly everyone around the baby is immunized, measles cannot find enough chains to reach the baby.', explanation: 'High coverage breaks transmission chains completely.' },
      { question: 'What does a Vaccine Vial Monitor (VVM) tell a health worker?', answer: 'Whether cumulative heat exposure has degraded the vaccine (inner square darker than outer ring = discard).', explanation: 'Visual indicator prevents administering ineffective dead vaccine.' },
      { question: 'Why is Tetanus Toxoid called a toxoid vaccine rather than a live vaccine?', answer: 'It uses chemically inactivated tetanus toxin—safe yet still able to train anti-toxin antibodies.', explanation: 'Bacteria themselves aren’t injected; neutralized toxin teaches immunity cleanly.' },
    ],
  },
  {
    id: 'sss-health-ed-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'Second Term',
    order: 14,
    title: 'Non-Communicable Diseases',
    summary: 'Silent Lifestyle & Genetic Conditions (Hypertension, Diabetes Mellitus, Sickle Cell Disease, Asthma, Cancer) — Risk Factors & Early Control.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Not every killer travels via cough droplets or dirty wells! Across modern Nigeria, **Non-Communicable Diseases (NCDs)**—especially **Hypertension (“the silent killer”)**, **Type 2 Diabetes**, **Asthma**, **Cancer**, and genetic **Sickle Cell Disease**—cause rising premature deaths. Because they cannot be “caught” from a classmate, preventing modifiable lifestyle risks and screening early saves decades of healthy life!',
    definitions: [
      { term: 'Non-Communicable Disease (NCD)', meaning: 'A chronic medical condition NOT passed from person to person, arising from combinations of genetic inheritance, lifestyle habits, and environmental exposures.' },
      { term: 'Hypertension', meaning: 'Persistent high blood pressure (resting readings ≥140/90 mmHg across repeated checks) forcing the heart to pump against excessive arterial strain.' },
      { term: 'Diabetes Mellitus', meaning: 'Metabolic disorder of chronically elevated blood glucose caused either by missing insulin production (Type 1) or insulin resistance (Type 2).' },
      { term: 'Sickle Cell Disease (HbSS)', meaning: 'Inherited autosomal recessive blood disorder where abnormal haemoglobin S bends red blood cells into rigid crescent shapes during low oxygen, blocking small vessels and causing painful crises.' },
      { term: 'Carcinogen', meaning: 'Any chemical, radiation, or biological agent capable of triggering uncontrolled abnormal cell division (**Cancer**)—such as tobacco smoke, aflatoxin mould, or excessive UV rays.' },
    ],
    formulas: [
      { label: 'Hypertension Risk Threshold', expression: 'Normal BP < 120/80 mmHg   |   Hypertension ≥ 140/90 mmHg (Repeated Resting Checks)', notes: 'Often shows ZERO headache or dizziness until stroke or kidney failure strikes—check yearly!' },
      { label: 'HbAS × HbAS Genetic Risk (Sickle Cell)', expression: '25% HbAA (Normal)  :  50% HbAS (Healthy Carrier)  :  25% HbSS (Sickle Cell Disease)', notes: 'Pre-marital genotype testing empowers couples BEFORE marriage rather than grieving preventable crises later!' },
    ],
    sections: [
      {
        heading: 'Cardiovascular Disease, Hypertension & Diabetes Mellitus',
        paragraphs: [
          'Excessive Maggi/salt intake, trans-fat fried snacks, sedentary screen hours, obesity, smoking, and chronic unaddressed stress stiffen blood vessels silently—pushing resting pressure above **140/90 mmHg** (**Hypertension**). Uncontrolled pressure enlarges the heart muscle, ruptures brain vessels (**stroke**), and scars kidney filters (**renal failure**). Cutting salt, eating potassium-rich fruits/vegetables, walking briskly 30 minutes daily, and faithfully taking prescribed blood-pressure pills keep pressure safe!',
          '**Type 2 Diabetes** develops similarly when surplus visceral fat dulls muscle response to **insulin**, causing frequent urination, relentless thirst, blurred vision, slow-healing foot sores, and tingling nerves. Unlike autoimmune **Type 1 Diabetes** (which needs lifelong insulin injections from youth), Type 2 responds powerfully to low-sugar whole-grain diets, weight control, and oral medications.',
        ],
      },
      {
        heading: 'Genetic & Environmental NCDs: Sickle Cell, Asthma & Cancer Screening',
        paragraphs: [
          '**Sickle Cell Disease (HbSS)** is NOT contagious or caused by witches—two healthy **HbAS** carriers carry a **1-in-4 chance per pregnancy** of having an HbSS child! Staying warmly hydrated, preventing malaria/infections, taking daily folic acid and penicillin prophylaxis in childhood, and avoiding extreme cold/dehydration drastically drop painful vaso-occlusive crises. Similarly, knowing your **AS/AA genotype** early supports informed marriage choices.',
          '**Asthma** inflames and narrows bronchial airways upon encountering dust mites, firewood smoke, perfume sprays, or cold air; carrying a prescribed quick-relief inhaler saves lives. Meanwhile, early screening (**breast self-checks/mammograms**, **HPV vaccines/Pap smears**, **avoiding aflatoxin-mouldy groundnuts and tobacco**) slashes **Cancer** mortality dramatically!',
        ],
      },
    ],
    typesList: [
      { name: 'Cardiovascular & Metabolic NCDs', description: 'Heart disease, hypertension, stroke, and Type 2 diabetes.', example: 'Driven heavily by excess salt, refined sugar, inactivity, and tobacco.' },
      { name: 'Inherited Genetic Conditions', description: 'Passed strictly via parental genes at conception.', example: 'Sickle Cell Anaemia (HbSS), G6PD deficiency, Haemophilia.' },
      { name: 'Chronic Respiratory & Malignant NCDs', description: 'Airway hyper-reactivity and uncontrolled mutant cell growth.', example: 'Asthma triggered by smoke/dust; Cervical or Liver cancer.' },
    ],
    characteristics: [
      'NCDs cannot spread by touch, coughing, blood transfusion (except donor red cell traits), or shared plates.',
      'Hypertension frequently stays completely symptomless for years (“silent killer”).',
      'Modifiable risks (diet, exercise, tobacco, alcohol) and non-modifiable risks (age, family genes) interact.',
      'Daily prescribed medication controls blood pressure and diabetes safely—never quit pills just because readings normalize temporarily!',
    ],
    advantages: [
      'Routine blood pressure and blood sugar checks catch silent spikes before stroke or amputation.',
      'Genotype screening (AA/AS/SS) empowers calm, scientifically informed family planning.',
      'Balanced traditional whole foods (beans, leafy greens, okro, modest oil/salt) shield against diabetes and hypertension.',
    ],
    disadvantages: [
      'Misleading herbal “miracle cure” claims tempt hypertensive/diabetic patients to abandon proven drugs until kidney failure hits.',
      'High salt bouillon cubes and sugary soft drinks accelerate early adult NCD rates.',
      'Stigma around childhood asthma inhalers or sickle cell crises causes avoidable school emergencies.',
    ],
    table: {
      title: 'Five Prominent Non-Communicable Diseases in Nigeria',
      headers: ['Disease', 'Primary Risk / Cause', 'Early Warning Clues', 'Prevention & Control'],
      rows: [
        ['Hypertension', 'High salt, stress, obesity, genetics', 'Usually silent! Rare morning headache', 'Routine BP check, low salt, exercise, daily meds'],
        ['Type 2 Diabetes', 'Insulin resistance, sugary diet, inactivity', 'Excess thirst, frequent urination, slow wounds', 'Whole grains, weight control, brisk walks, glucose checks'],
        ['Sickle Cell (HbSS)', 'Two HbAS parents passing HbS genes', 'Bone pain crises, anaemia, yellow eyes', 'Hydration, malaria guard, folic acid, pre-marital genotype'],
        ['Asthma', 'Dust, smoke, cold air, allergens', 'Wheezing, chest tightness, night cough', 'Avoid smoke triggers, rescue bronchodilator inhaler'],
        ['Cancer', 'Tobacco, HPV, HepB, aflatoxins, genetics', 'Unusual lumps, bleeding, chronic sores', 'Vaccines (HPV/HBV), no smoke, fresh unmouldy grains, screening'],
      ],
    },
    diagram: {
      title: 'Punnett Cross: Two Healthy HbAS Parents',
      ascii:
        '            Parent 1: Hb A       Hb S\n' +
        '          ┌─────────────┬─────────────┐\n' +
        '  Hb A    │   Hb AA     │   Hb AS     │  -> 25% AA, 50% AS (Healthy carriers)\n' +
        '          ├─────────────┼─────────────┤\n' +
        '  Hb S    │   Hb AS     │   Hb SS     │  -> 25% SS (Sickle Cell Disease)\n' +
        '          └─────────────┴─────────────┘',
      description: 'Genetic Punnett grid showing why two symptom-free HbAS carriers hold a 25% probability of having an HbSS child in every pregnancy.',
    },
    workedExamples: [
      {
        problem: 'Two engaged university students learn their genotypes are both HbAS. Calculate the probability that their first child inherits HbSS, and state whether that changes for their second child.',
        steps: [
          'Cross HbAS × HbAS produces four equally likely combinations: AA, AS, AS, SS.',
          'Probability of HbSS = 1 out of 4 = 25% (or 0.25).',
          'Each pregnancy is an independent genetic draw—having one HbSS child does NOT make the next three automatically safe; every single pregnancy retains a 25% risk!',
        ],
        answer: '25% risk of HbSS on the first pregnancy AND the exact same 25% risk independently on every subsequent pregnancy.',
      },
      {
        problem: 'A 48-year-old market trader takes hypertension tablets for 3 months until her blood pressure reaches 118/78 mmHg, then stops taking them saying “God has healed me completely.” What happens next and why?',
        steps: [
          'Hypertension tablets do not permanently cure arterial stiffness; they hold blood pressure down while taken daily.',
          'Stopping abruptly causes rebound blood pressure spikes well past 160/100 mmHg, risking sudden stroke.',
        ],
        answer: 'Her pressure normalized *because* the pills were working; stopping risks fatal rebound stroke. Continue daily treatment with regular clinic reviews.',
      },
    ],
    keyPoints: [
      'Non-communicable diseases arise from lifestyle, environmental carcinogens, and genes—never person-to-person contagion.',
      'Check blood pressure regularly because hypertension damages heart, brain, and kidneys silently.',
      'Healthy salt-light meals, daily walking, and zero tobacco curb hypertension, Type 2 diabetes, and heart disease.',
      'Pre-marital genotype checks prevent unexpected HbSS births; good hydration and malaria protection reduce crises.',
      'Early detection saves lives across breast, cervical, and liver cancers.',
    ],
    topicSummary: 'Hypertension, diabetes, asthma, cancer, and sickle cell disease dominate chronic non-communicable illness; modifiable lifestyle habits, genotype awareness, screening, and lifelong treatment adherence keep communities healthy and productive.',
    practiceQuestions: [
      { question: 'Why is hypertension commonly called the “silent killer”?', answer: 'Blood pressure can stay dangerously high for years without obvious pain until sudden stroke or heart attack occurs.', explanation: 'Only periodic cuff measurement reveals silent elevation.' },
      { question: 'Distinguish between Type 1 and Type 2 Diabetes Mellitus.', answer: 'Type 1 lacks insulin production completely (needs daily insulin); Type 2 involves cellular insulin resistance linked heavily to diet/weight/age.', explanation: 'Type 2 responds strongly to lifestyle plus oral medication.' },
      { question: 'List three everyday triggers that can provoke an acute asthma attack.', answer: 'Household dust mites, firewood/cigarette smoke, cold air, pollen, or strong chemical sprays.', explanation: 'Avoiding triggers prevents bronchial constriction.' },
      { question: 'If an HbAA man marries an HbAS woman, can any of their biological children inherit HbSS?', answer: 'No (0% chance)—children will be 50% HbAA and 50% HbAS carriers.', explanation: 'One parent must donate an S allele from each side to form HbSS.' },
      { question: 'Name two dietary habits that markedly cut hypertension and Type 2 diabetes risks.', answer: 'Reducing excess table salt/seasoning cubes and replacing sugary drinks with plain water and fibre-rich greens.', explanation: 'Low sodium relieves vascular fluid load; fibre stabilizes glucose spikes.' },
      { question: 'Why should mouldy groundnuts or maize never be ground into peanut butter?', answer: 'Aspergillus mould produces aflatoxins, potent liver carcinogens.', explanation: 'Proper dry storage prevents cancer-causing mycotoxin buildup.' },
    ],
  },
  {
    id: 'sss-health-ed-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'Second Term',
    order: 15,
    title: 'Substance Abuse & Mental Wellness',
    summary: 'Drug Classes (Depressants, Stimulants, Hallucinogens, Opioids), Addiction Cycle, Stress Coping Skills, Mental Disorders & Youth Help Pathways.',
    readMinutes: 16,
    notes: [],
    introduction:
      'True fitness includes a calm, resilient mind alongside a strong body! Yet rising misuse of **tramadol**, **codeine cough syrups**, **cannabis**, **alcohol**, and **nicotine**—alongside unspoken academic anxiety and **depression**—threatens teenage futures quietly. Knowing how addictive substances hijack brain reward wiring and how healthy stress coping protects mental wellness gives every student clear lifelong armour.',
    definitions: [
      { term: 'Drug Abuse / Substance Misuse', meaning: 'Using any legal medicine without prescription, exceeding safe dosage, or taking illicit psychoactive chemicals that harm health, schoolwork, or safety.' },
      { term: 'Addiction (Substance Use Disorder)', meaning: 'Chronic brain condition marked by compulsive craving and continued substance use despite severe physical, academic, financial, or social harm.' },
      { term: 'Tolerance & Withdrawal', meaning: 'Tolerance: needing steadily larger doses to feel the same initial high; Withdrawal: painful physical/mental crash (tremors, vomiting, panic) when the drug wears off.' },
      { term: 'Mental Health / Wellness', meaning: 'Emotional, psychological, and social wellbeing allowing a person to cope with everyday stress, study productively, form caring relationships, and enjoy life.' },
      { term: 'Depression & Anxiety Disorders', meaning: 'Recognized medical conditions involving persistent crushing sadness/loss of interest (Depression) or overwhelming relentless fear/panic (Anxiety)—NOT moral weakness or spiritual failure!' },
    ],
    formulas: [
      { label: 'Escalating Trap of Addiction', expression: 'Experimentation  →  Tolerance (Need Higher Dose!)  →  Physical Dependence  →  Painful Withdrawal Loop', notes: 'Stopping BEFORE experimentation—or asking a counsellor at stage one—keeps you completely free!' },
      { label: 'Healthy 4-S Stress Coping Model', expression: 'Sleep (8 hrs)  +  Sport / Exercise  +  Share with Trusted Adult  +  Structured Study Plan', notes: 'Exercise releases natural endorphins cleanly without frying dopamine receptors!' },
    ],
    sections: [
      {
        heading: 'How Common Abused Drugs Hijack Brain Circuits & Organs',
        paragraphs: [
          'Psychoactive drugs fall into distinct pharmacological groups: **Depressants** (*alcohol*, sleeping pills) slow brain reflexes, slurring speech and risking fatal road crashes or respiratory arrest when mixed; **Stimulants** (*cocaine*, *methamphetamine*, high-dose *caffeine*, *nicotine*) spike heart rate dangerously, provoking aggression, paranoia, and sudden cardiac arrest; and **Opioids** (*tramadol*, *codeine*, *heroin*) hijack pain receptors and suppress breathing centres fatally on overdose!',
          '**Cannabis** impairs teenage memory formation, slows reaction speed, and can trigger acute psychosis in vulnerable young brains; while **inhalants** (petrol fumes, glue) destroy liver, kidney, and brain white matter rapidly. Crucially, even **prescription codeine or antibiotics** become toxic substance abuse when taken for stress relief rather than medical guidance!',
        ],
      },
      {
        heading: 'Recognizing Teenage Mental Distress & Seeking Real Support',
        paragraphs: [
          'Exams, peer teasing, family bereavement, and social media comparison naturally spark passing stress—yet **clinical depression** signals help is overdue when deep sadness, hopelessness, appetite swings, insomnia, plummeting grades, or withdrawal from friends lasts **more than two consecutive weeks**. Any mention of self-harm or “everyone would be better without me” is an **urgent medical emergency**, never attention-seeking!',
          'Mental health improves remarkably with **early support**: talking honestly with school counsellors, parents, or trained clinicians, cognitive-behavioural coping strategies, peer sports/music clubs, adequate sleep, and medical treatment when needed. Replacing quiet shame with caring conversation saves young lives every week.',
        ],
      },
    ],
    typesList: [
      { name: 'Depressants & Opioids', description: 'Slow central nervous system activity, coordination, and breathing drive.', example: 'Alcohol, diazepam, tramadol, codeine syrup.' },
      { name: 'Stimulants', description: 'Accelerate heart rate, blood pressure, alertness, and anxiety/paranoia.', example: 'Nicotine/vapes, cocaine, methamphetamine (“mkpuru mmiri”).' },
      { name: 'Hallucinogens & Cannabinoids', description: 'Distort sensory perception, time judgment, and teenage memory circuits.', example: 'Cannabis (skunk/marijuana), LSD, inhalant glues.' },
    ],
    characteristics: [
      'Addiction hijacks the brain’s dopamine reward centre, making quitting hard without support—yet recovery IS possible!',
      'Mixing alcohol with tramadol or sleeping pills multiplies fatal breathing arrest risk rapidly.',
      'Mental illnesses like depression and anxiety respond effectively to therapy and clinical care just like asthma or diabetes.',
      'Peer pressure and unaddressed trauma rank among top drivers of teenage drug initiation.',
    ],
    advantages: [
      'Building firm refusal skills (“No thanks, I protect my brain for football/exams”) diffuses peer pressure cleanly.',
      'Regular physical exercise, music, faith/community belonging, and sleep buffer academic anxiety safely.',
      'Early confidential counselling reverses mild depression long before crisis.',
    ],
    disadvantages: [
      'Mocking depressed friends as “weak” or “possessed” silences help-seeking until tragedies occur.',
      'Buying loose unlabelled “energy” or pain pills from street hawkers risks lethal tramadol/fentanyl overdose.',
      'Smoking/vaping nicotine traps adolescent lungs and wallets in decades-long dependence.',
    ],
    table: {
      title: 'Abused Substance Classes, Effects & Safe Alternatives',
      headers: ['Drug Class', 'Examples', 'Acute & Long-Term Harms', 'Healthy Alternative for Youth'],
      rows: [
        ['Opioids', 'Tramadol, Codeine, Heroin', 'Constipation, seizures, fatal breathing stop', 'Doctor-guided pain care, rest, physiotherapy'],
        ['Depressants', 'Alcohol, Rohypnol, Diazepam', 'Liver cirrhosis, accidents, slurred judgment', 'Sports socials, clean mocktails, sleep hygiene'],
        ['Stimulants', 'Nicotine, Methamphetamine, Cocaine', 'Heart attack, psychosis, lung cancer, tooth loss', 'Structured study schedules, morning exercise'],
        ['Cannabis / Inhalants', 'Marijuana, Glue/Petrol fumes', 'Memory loss, panic attacks, brain nerve damage', 'Creative arts, music, peer study clubs'],
      ],
    },
    diagram: {
      title: 'Warning Flags & Peer Support Bridge for Mental Wellness',
      ascii:
        '  WARNING SIGNS (>2 Weeks):                ACTION BRIDGE:\n' +
        '  • Grades crash + loses joy in hobbies    1. Listen calmly WITHOUT judging\n' +
        '  • Sleeps too little/much + skips meals   2. Walk them to School Counsellor / Parent\n' +
        '  • Talks of self-harm or gives away items 3. NEVER keep suicide talk a "secret"!',
      description: 'Three-step peer rescue checklist showing how classmates recognize warning signs and escalate safely to trusted adults.',
    },
    workedExamples: [
      {
        problem: 'A close classmate whispers that life feels pointless, he cannot sleep, and he plans to swallow a whole strip of sleeping pills tonight—then begs you to swear total secrecy. What must you do immediately?',
        steps: [
          'A live self-harm threat overrides any promise of secrecy cleanly—saving a friend’s life comes first!',
          'Stay calmly beside him (do NOT argue, lecture, or leave him completely alone).',
          'Alert his parents, school principal, nurse, or emergency medical services right away.',
        ],
        answer: 'Break the secrecy immediately, stay with him calmly, and involve a parent, school nurse, or doctor right away.',
      },
      {
        problem: 'An SS2 athlete starts taking unprescribed tramadol tablets before track meets to “kill tired muscle pain,” gradually needing four capsules instead of one. Explain the twin medical dangers.',
        steps: [
          'Needing four tablets instead of one shows dangerous opioid tolerance and physical dependence.',
          'High-dose tramadol triggers sudden epileptic seizures, dehydration collapse on track, and respiratory arrest.',
        ],
        answer: 'He has developed tolerance/dependence and faces imminent seizure and breathing-arrest collapse; refer promptly for medical withdrawal care and sports recovery coaching.',
      },
    ],
    keyPoints: [
      'Substance misuse covers illicit drugs PLUS unprescribed or over-dosed pharmaceuticals like tramadol and codeine.',
      'Tolerance forces ever-larger toxic doses until overdose or organ failure strikes.',
      'Depression and anxiety are treatable medical health conditions—seeking help shows strength, not shame.',
      'Never promise secrecy around self-harm or suicidal thoughts; mobilize trusted adults immediately.',
      'Sleep, sports, honest conversations, and purposeful hobbies build rock-solid mental resilience.',
    ],
    topicSummary: 'Protecting brain health requires avoiding psychoactive substance traps (opioids, stimulants, depressants, cannabis) while cultivating healthy stress coping and prompt compassionate support for depression and anxiety.',
    practiceQuestions: [
      { question: 'Differentiate between drug tolerance and withdrawal symptoms.', answer: 'Tolerance means needing higher doses for the same effect; withdrawal is the painful physical/mental crash when stopping abruptly.', explanation: 'Both signal established physiological dependence.' },
      { question: 'Why is mixing alcohol and tramadol far more dangerous than taking either alone?', answer: 'Both depress central breathing centres synergistically, causing sudden fatal respiratory arrest.', explanation: 'Depressant effects multiply rather than simply add.' },
      { question: 'List four warning signs suggesting a classmate may be experiencing clinical depression.', answer: 'Persistent sadness >2 weeks, losing joy in hobbies, sleep/appetite swings, dropping grades, or isolation.', explanation: 'Duration beyond two weeks distinguishes clinical illness from brief bad moods.' },
      { question: 'What are three effective ways to turn down peer pressure to vape or try codeine syrup?', answer: 'Direct calm refusal (“No thanks”), shifting focus to sports/exams, or walking away from risky hangouts.', explanation: 'Confident short boundaries prevent prolonged arguments.' },
      { question: 'Why must a student NEVER keep a friend’s suicide plan secret?', answer: 'Self-harm intent is a medical emergency requiring immediate adult and professional rescue to save a life.', explanation: 'Keeping a dangerous secret risks permanent tragedy.' },
      { question: 'State four daily lifestyle habits that boost natural mental resilience.', answer: '8–9 hours nightly sleep, regular exercise, nutritious meals, and open talks with supportive friends/mentors.', explanation: 'Biological balance regulates mood neurotransmitters cleanly.' },
    ],
  },
  {
    id: 'sss-health-ed-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'Second Term',
    order: 16,
    title: 'First Aid, CPR Basics & Emergencies',
    summary: 'Golden Rules of First Aid (DR-ABC), CPR Chest Compressions, Choking Heimlich Rescue, Bleeding Pressure, Shock, Burns, Fractures & Snakebite Care.',
    readMinutes: 17,
    notes: [],
    introduction:
      'In the critical 5–10 minutes BEFORE an ambulance arrives, calm **First Aid** marks the exact boundary between complete recovery and permanent tragedy! From checking scene safety (**Danger first!**) to halting spurting blood, cooling scald burns under tap water, or pumping continuous **CPR compressions**, knowing exact evidence-based emergency steps empowers every student to save lives safely.',
    definitions: [
      { term: 'First Aid', meaning: 'Immediate, temporary, skilled emergency care given to an injured or suddenly ill casualty using available supplies until professional medical personnel take over.' },
      { term: 'DR-ABC Primary Survey', meaning: 'Standard emergency sequence: **D**anger (check scene safety), **R**esponse (tap & shout), **A**irway (head-tilt chin-lift), **B**reathing (look/listen/feel), **C**irculation / Compressions.' },
      { term: 'CPR (Cardiopulmonary Resuscitation)', meaning: 'Emergency chest compressions (30 pushes at 100–120/min, ~5 cm deep in centre of chest) plus optional rescue breaths keeping oxygenated blood flowing to the brain during cardiac arrest.' },
      { term: 'Shock (Circulatory Shock)', meaning: 'Life-threatening state where inadequate blood flow starves vital organs of oxygen—marked by pale cold clammy skin, rapid weak pulse, confusion, and fainting.' },
      { term: 'Recovery Position', meaning: 'Safe side-lying posture for an unconscious casualty who IS breathing normally—keeping the tongue clear and draining vomit safely away from the airway.' },
    ],
    formulas: [
      { label: 'Adult CPR Compression Rhythm', expression: '30 Chest Compressions (Center of Chest, 5 cm deep, 100–120/min)  :  2 Rescue Breaths  (or Hands-Only Continuous!)', notes: 'Push hard, push fast, let chest recoil completely—NEVER stop until breathing returns or medics take over!' },
      { label: 'Thermal Burn Rule (Cool Water Only!)', expression: 'Cool Running Tap Water for 20 Full Minutes  +  Clean Cling Film/Gauze  =  Stops Deep Tissue Cooking!', notes: 'NEVER smear butter, toothpaste, engine oil, palm oil, or egg yolk onto burns—they trap heat and cause severe infection!' },
    ],
    sections: [
      {
        heading: 'Primary Survey (DR-ABC), CPR & Choking Relief',
        paragraphs: [
          'Always check **D — Danger** first! Running blindly onto a live fallen electrical cable or busy highway simply creates TWO casualties. Once safe, tap shoulders firmly and shout (**R — Response**). If unresponsive, shout for bystanders to summon emergency help, tilt the head gently back and lift the chin (**A — Airway**), and check normal breathing for up to **10 seconds** (**B**). If breathing normally, roll smoothly into the **Recovery Position**. If NOT breathing (or merely gasping irregularly), start **CPR chest compressions** immediately on the lower half of the breastbone!',
          'For a conscious choking victim clutching their throat silently (**complete airway blockage**), deliver **5 firm back blows** between shoulder blades followed by **5 inward-and-upward abdominal thrusts (Heimlich manoeuvre)** just above the navel until the stuck food pops free!',
        ],
      },
      {
        heading: 'Treating Bleeding, Shock, Fractures & Dangerous Myths',
        paragraphs: [
          'Control severe external bleeding using **direct firm pressure** over clean gauze/cloth (wearing gloves if available); apply a second pad on top rather than peeling off clotted dressings, and treat for **shock** by laying the patient flat (legs gently raised if no spine/leg fracture) and keeping them warm without giving food or water! Immobilize suspected **fractures** cleanly above and below the joint without trying to “snap bones back.”',
          'For **snakebites**, calm the victim completely, keep the bitten limb immobilized **below heart level**, wash gently without cutting or sucking venom with your mouth (which poisons the rescuer!), avoid tight arterial tourniquets that cause gangrene, and transport straight to a hospital stocking antivenom!',
        ],
      },
    ],
    typesList: [
      { name: 'Cardiac / Respiratory Emergencies', description: 'Unresponsive non-breathing casualties, drowning, electrocution (switch power off first!), choking.', example: 'Immediate Hands-Only CPR at 100–120 compressions per minute.' },
      { name: 'Wounds, Burns & Shock', description: 'Arterial/venous bleeding, thermal/chemical burns, hypovolemic collapse.', example: 'Direct bandage pressure for bleeding; 20 minutes cool running water for burns.' },
      { name: 'Musculoskeletal & Envenomation', description: 'Sprains, fractures, dislocations, and snake or scorpion bites.', example: 'RICE (Rest, Ice, Compression, Elevation) for ankle sprains; calm splinting for snakebites.' },
    ],
    characteristics: [
      'First Aid aims to Preserve Life, Prevent Worsening, and Promote Recovery (the 3 Ps).',
      'Always clear scene hazards (traffic, live wires, fire) BEFORE approaching the victim.',
      'Do NOT force water into an unconscious or severely shocked casualty’s mouth (choking hazard!).',
      'Suspected neck/spine injuries from dives or car crashes require rigid head stabilization—avoid twisting.',
    ],
    advantages: [
      'Immediate CPR doubles or triples survival chances after sudden cardiac arrest.',
      '20 minutes of cool running water stops mild second-degree kitchen scalds from turning into deep scars.',
      'Replacing deadly myths (cutting snakebites, toothpaste on burns) cuts hospital amputations and sepsis.',
    ],
    disadvantages: [
      'Applying tight rope tourniquets indiscriminately causes tissue death and limb amputation.',
      'Pouring raw eggs, palm oil, or toothpaste on fresh burns seals in heat and breeds tetanus.',
      'Shaking or sitting up a shocked fainting person deprives the brain of oxygen further.',
    ],
    table: {
      title: 'Emergency Action vs. Dangerous Myths to Avoid',
      headers: ['Emergency', 'Correct Evidence-Based Action', 'Dangerous Myth NEVER to Do'],
      rows: [
        ['Scald / Fire Burn', 'Cool running water 20 min; loose cling-wrap cover', 'Smearing toothpaste, butter, palm oil, or breaking blisters'],
        ['Severe Bleeding', 'Firm direct pressure with clean pad + elevate if safe', 'Pouring sand/ash on wound or removing soaked pad'],
        ['Snakebite', 'Keep calm/still, splint below heart, rapid hospital antivenom', 'Cutting with razor, sucking venom by mouth, tight rope tourniquet'],
        ['Choking (Conscious)', '5 firm back blows + 5 abdominal thrusts (Heimlich)', 'Shoving fingers blindly down throat or giving water'],
        ['Epileptic Seizure', 'Protect head with coat, time fit, roll onto side once fit stops', 'Shoving spoons/fingers into clenched mouth!'],
      ],
    },
    diagram: {
      title: 'DR-ABC Action Decision Tree',
      ascii:
        '  [D] Safe Scene? ──▶ [R] Responds? ──(NO)──▶ Shout for Help + Call Ambulance\n' +
        '                                                    │\n' +
        '                 ┌──(YES)─── [A/B] Normal Breath? ◀─┘\n' +
        '                 ▼                      │\n' +
        '        RECOVERY POSITION              (NO)\n' +
        '      (On side, drain airway)           ▼\n' +
        '                            START CPR: 30 Pushes : 2 Breaths!',
      description: 'Logical flowchart guiding a lone first aider cleanly from initial scene safety to either Recovery Position or immediate CPR.',
    },
    workedExamples: [
      {
        problem: 'Hot boiling soup spills over a classmate’s forearm in the kitchen, causing red blistering skin. Another student rushes up with toothpaste and cold butter. Who is right and what exact step comes first?',
        steps: [
          'Reject toothpaste, butter, and palm oil completely—they trap heat inside skin layers and invite bacterial infection.',
          'Hold the burned arm under cool clean running tap water continuously for 20 full minutes.',
          'Remove tight watches/bangles gently before swelling, cover loosely with clean cling film or sterile gauze, and visit the clinic.',
        ],
        answer: 'Cool under running tap water for 20 minutes immediately and apply clean loose sterile dressing—never apply toothpaste or butter.',
      },
      {
        problem: 'During a football match, a spectator collapses clutching his chest, does not respond when tapped, and is NOT breathing normally. Outline the exact sequence in the first 60 seconds.',
        steps: [
          'D & R: Ensure ball play stops cleanly (safe area); tap shoulders firmly and ask loudly “Are you okay?”',
          'Call out directly to a bystander: “Call emergency ambulance and bring an AED if available!”',
          'A & B: Tilt head/lift chin, check chest rise for max 10 seconds—absent.',
          'C: Lock hands on lower centre of sternum and pump 100–120 compressions/min (5 cm deep) continuously.',
        ],
        answer: 'Confirm safety & unresponsiveness, summon ambulance, verify absent breathing within 10s, and begin continuous 100–120/min CPR chest compressions immediately.',
      },
    ],
    keyPoints: [
      'Follow DR-ABC calmly: Danger first, Response, Airway, Breathing, Circulation/Compressions.',
      'Only place someone in the Recovery Position if they ARE breathing normally; non-breathing casualties need immediate CPR!',
      'Cool thermal burns under clean running water for 20 minutes—never apply oils, eggs, or toothpaste.',
      'Never shove spoons into a seizing person’s mouth or suck snakebite wounds.',
      'Control bleeding using steady firm direct pressure and monitor closely for pale clammy shock.',
    ],
    topicSummary: 'Calm First Aid grounded in DR-ABC—rapid CPR for cardiac arrest, Heimlich thrusts for choking, cool water for burns, direct pressure for bleeding, and zero harmful folk myths—saves lives before ambulance arrival.',
    practiceQuestions: [
      { question: 'Write out what every letter in DR-ABC stands for.', answer: 'D = Danger, R = Response, A = Airway, B = Breathing, C = Circulation / Chest Compressions.', explanation: 'Systematic order prevents fatal oversights under panic.' },
      { question: 'How many chest compressions per minute and what depth are used for adult CPR?', answer: '100 to 120 compressions per minute at roughly 5 cm depth.', explanation: 'Fast deep pushes keep brain circulation alive.' },
      { question: 'Why should you NEVER force spoons or wooden sticks between the teeth during an epileptic seizure?', answer: 'It breaks teeth and risks choking; cushion the head gently and roll onto the side once shaking ends.', explanation: 'Humans cannot actually swallow their own tongue.' },
      { question: 'State the single best home first-aid treatment for a minor scald burn.', answer: 'Hold under cool running tap water for 20 minutes.', explanation: 'Dissipates residual deep heat without contaminating tissue.' },
      { question: 'When should a first aider use the Recovery Position instead of CPR?', answer: 'When the casualty is unconscious BUT still breathing normally.', explanation: 'Side posture keeps airway open without needing chest compressions.' },
      { question: 'Give two serious mistakes people make when treating venomous snakebites.', answer: 'Cutting/sucking the wound by mouth and tying an ultra-tight tourniquet that cuts off limb blood flow.', explanation: 'Immobilize calmly below heart level and rush straight to antivenom care.' },
    ],
  },
];
