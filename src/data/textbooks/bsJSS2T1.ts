import type {LessonTopic} from '../../types';

export const BS_JSS2_T1_TOPICS: LessonTopic[] = [
  {
    id: 'jss2-basic-science-t1-s1',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'basic-science',
    order: 2,
    title: 'Family Health & Disease Prevention',
    summary: 'Distinguish communicable and non-communicable diseases, understand vectors and transmission routes, and practise effective community prevention.',
    readMinutes: 11,
    notes: [
      'Health is complete physical, mental, and social well-being—not merely the absence of disease (WHO).',
      'Communicable diseases spread from person to person via pathogens (bacteria, viruses, fungi, protozoa) or vectors (mosquitoes, houseflies).',
      'Non-communicable diseases (diabetes, hypertension, asthma, sickle cell) do NOT spread by contact.',
      'Core prevention pillars: clean water, proper sanitation, vaccination, mosquito nets (ITNs), and balanced diet.',
      'Personal and community hygiene sharply cut outbreaks of cholera, typhoid, malaria, and ringworm.',
    ],
    introduction:
      'A healthy family saves money on hospital bills, keeps children active in school, and builds a stronger community. Knowing how everyday illnesses such as malaria, cholera, and measles travel—and how simple daily habits stop them—puts disease prevention right in your own hands.',
    definitions: [
      { term: 'Health', meaning: 'A state of complete physical, mental, and social well-being, not merely the absence of disease or infirmity.' },
      { term: 'Communicable Disease', meaning: 'An infectious illness caused by pathogens that can spread from one infected person or animal to another.' },
      { term: 'Non-communicable Disease', meaning: 'A chronic or genetic illness that cannot be transmitted from person to person (e.g., diabetes, sickle cell anaemia).' },
      { term: 'Vector', meaning: 'An organism (often an insect such as a mosquito or tsetse fly) that carries pathogens from host to host without necessarily getting sick itself.' },
      { term: 'Immunisation (Vaccination)', meaning: 'Giving a harmless vaccine to stimulate the body’s immune system to produce protective antibodies against future infection.' },
    ],
    formulas: [
      { label: 'Disease chain', expression: 'Pathogen → Source/Vector → Route of entry → Susceptible host', notes: 'Breaking ANY link in the chain (e.g., sleeping under ITNs) prevents infection.' },
      { label: 'Handwashing rule', expression: 'Soap + running water for 20 s before eating & after toilet', notes: 'Removes bacteria and viruses that cause diarrhoea and typhoid.' },
    ],
    sections: [
      {
        heading: 'How Communicable Diseases Spread in Nigeria',
        paragraphs: [
          'Malaria spreads when an infected female Anopheles mosquito bites a person and injects Plasmodium parasites into the bloodstream. Water-borne diseases such as cholera and typhoid spread through drinking water or food contaminated by human sewage (faecal–oral route).',
          'Air-borne infections such as measles, tuberculosis, and common colds spread through droplets coughed or sneezed into the air. Contact infections like ringworm spread by sharing combs, towels, or clothes.'
        ],
      },
      {
        heading: 'Practical Prevention for Families & Schools',
        paragraphs: [
          'Stop mosquitoes from breeding by clearing stagnant puddles, covering water drums, cutting tall grass around compounds, and sleeping every night under insecticide-treated nets (ITNs).',
          'Ensure safe food and water by boiling or filtering questionable drinking water, washing fruits thoroughly, using covered toilets instead of open defecation, and completing childhood immunisation schedules (polio, BCG, measles, yellow fever).'
        ],
      },
    ],
    typesList: [
      { name: 'Vector-Borne Diseases', description: 'Transmitted by insect bites carrying parasites/viruses.', example: 'Malaria (Anopheles mosquito), sleeping sickness (tsetse fly)' },
      { name: 'Water/Food-Borne Diseases', description: 'Swallowed in contaminated water or poorly handled food.', example: 'Cholera, typhoid fever, dysentery' },
      { name: 'Air-Borne Diseases', description: 'Passed via tiny cough/sneeze droplets.', example: 'Tuberculosis, measles, influenza' },
      { name: 'Non-Communicable Diseases', description: 'Lifestyle, environmental, or genetic—not contagious.', example: 'Hypertension, diabetes, asthma, sickle cell disease' },
    ],
    characteristics: [
      'Communicable diseases always involve living pathogens (viruses, bacteria, fungi, protozoa).',
      'Clean sanitation breaks the faecal–oral route of typhoid and cholera.',
      'Vaccines teach immunity ahead of real exposure.',
      'Balanced nutrition strengthens natural body defences against infections.',
      'Proper waste disposal denies breeding sites to rats, flies, and mosquitoes.',
    ],
    advantages: [
      'Prevention (nets, clean water, vaccines) is far cheaper and safer than hospital treatment.',
      'Herd immunity protects infants and elderly neighbours during outbreaks.',
      'Good hygiene boosts school attendance and family productivity.',
    ],
    disadvantages: [
      'Skipping prescribed malaria or antibiotic courses leads to drug resistance.',
      'Stagnant drains and uncovered refuse bins fuel seasonal malaria and cholera surges.',
      'Vaccine myths leave children dangerously exposed to preventable diseases.',
    ],
    table: {
      title: 'Common Diseases, Causes & Prevention',
      headers: ['Disease', 'Pathogen / Cause', 'Mode of Spread', 'Key Prevention'],
      rows: [
        ['Malaria', 'Plasmodium (protozoa)', 'Female Anopheles mosquito bite', 'Sleep under ITN; clear stagnant water'],
        ['Cholera', 'Vibrio cholerae (bacteria)', 'Contaminated water/food', 'Boil water; proper toilets; handwashing'],
        ['Measles', 'Measles virus', 'Airborne cough droplets', 'Childhood measles vaccination'],
        ['Diabetes', 'Insulin failure (non-infectious)', 'Not contagious (genetic/lifestyle)', 'Balanced diet, exercise, medical care'],
      ],
    },
    diagram: {
      title: 'Breaking the Chain of Infection',
      ascii:
`   [Infected Host] --(mosquito/water/air)--> [New Host]
                          X
            Break here: ITN net, boil water,
            wash hands, cover coughs, vaccinate!`,
      description: 'Blocking the transmission route—through nets, safe water, sanitation, or vaccines—stops pathogens before they ever reach a healthy family member.',
    },
    workedExamples: [
      {
        problem: 'After heavy rains, stagnant pools fill empty tyres behind a compound. Which disease is likely to rise and how should the family respond?',
        steps: [
          'Stagnant clean water is an ideal breeding site for Anopheles mosquito larvae.',
          'More mosquitoes lead directly to a surge in malaria cases.',
          'Response: empty or puncture tyres, drain puddles, cover storage drums, and sleep under ITNs.',
        ],
        answer: 'Malaria; remove stagnant water sources immediately and use insecticide-treated mosquito nets.',
      },
      {
        problem: 'Why can you safely share a classroom bench with a friend who has asthma or sickle cell disease, but should avoid sharing towels with someone who has ringworm?',
        steps: [
          'Asthma and sickle cell are non-communicable (not caused by contagious germs).',
          'Ringworm is a communicable fungal skin infection spread by direct contact or shared towels/combs.',
        ],
        answer: 'Asthma and sickle cell cannot spread between people, whereas ringworm is a contagious fungus spread by shared items.',
      },
      {
        problem: 'State three habits that protect a school canteen from causing a typhoid outbreak.',
        steps: [
          'Ensure food handlers wash hands with soap after toilet use.',
          'Keep cooked food tightly covered away from houseflies.',
          'Use clean treated/boiled drinking water and wash utensils safely.',
        ],
        answer: 'Strict handwashing, fly-proof covered food storage, and clean boiled/treated water.',
      },
    ],
    keyPoints: [
      'Health = physical + mental + social well-being.',
      'Communicable = caused by pathogens (malaria, cholera); Non-communicable = not contagious (diabetes, asthma).',
      'Female Anopheles mosquito transmits malaria (NOT all mosquitoes!).',
      'Clean water, sanitation, ITNs, and vaccination are the four pillars of prevention.',
    ],
    topicSummary: 'Protecting family health means knowing how communicable diseases travel via water, air, contact, and vectors—and breaking that chain daily with hygiene, safe water, mosquito control, nutrition, and vaccination.',
    practiceQuestions: [
      { question: 'Give the WHO definition of health.', answer: 'A state of complete physical, mental, and social well-being, and not merely the absence of disease or infirmity.' },
      { question: 'Distinguish between communicable and non-communicable diseases with one example of each.', answer: 'Communicable diseases spread from person to person via pathogens (e.g., malaria or cholera); non-communicable diseases cannot be transmitted (e.g., diabetes or hypertension).' },
      { question: 'Name the vector that transmits malaria and the pathogen it carries.', answer: 'The female Anopheles mosquito transmits the protozoan parasite Plasmodium.' },
      { question: 'List three practical ways to prevent cholera in a community.', answer: 'Boil or treat drinking water, wash hands thoroughly with soap, and use proper sanitary toilets (avoid open defecation).' },
      { question: 'What is immunisation and why is it important for children?', answer: 'Immunisation introduces a harmless vaccine so the body builds protective antibodies early, preventing dangerous diseases like measles, polio, and yellow fever.' },
      { question: 'Explain why open garbage dumps increase the spread of disease.', answer: 'Garbage attracts houseflies, cockroaches, and rats that pick up pathogens and deposit them directly onto household food and water.' },
    ],
  },
  {
    id: 'jss2-basic-science-t1-s2',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'basic-science',
    order: 3,
    title: 'Human Growth & Development',
    summary: 'Trace human life stages from infancy to adulthood, compare growth vs development, and understand the physical and emotional changes of puberty.',
    readMinutes: 11,
    notes: [
      'Growth is an irreversible physical increase in size, height, and mass; development is the progressive gaining of new skills and maturity.',
      'Human life stages: infancy, childhood, adolescence (puberty), adulthood, and old age.',
      'Growth is influenced by heredity (genes), nutrition, exercise, rest, hormones, and health.',
      'Puberty (typically 10–16 years) brings rapid physical, emotional, and reproductive changes triggered by sex hormones.',
      'Good sleep, balanced diet (proteins, calcium, iron), exercise, and personal hygiene support healthy teen growth.',
    ],
    introduction:
      'Think back to a photograph from Primary 1: not only are you much taller and heavier today, you also reason, write, play sports, and manage emotions completely differently! Science separates measurable body enlargement (growth) from maturing abilities (development).',
    definitions: [
      { term: 'Growth', meaning: 'A permanent, irreversible increase in the physical size, height, and dry mass of an organism.' },
      { term: 'Development', meaning: 'The qualitative improvement in body function, mental ability, coordination, and emotional maturity over time.' },
      { term: 'Puberty', meaning: 'The stage of adolescence during which a child’s body matures physically and becomes capable of reproduction.' },
      { term: 'Hormones', meaning: 'Chemical messengers released into the blood by endocrine glands to regulate growth and bodily changes.' },
      { term: 'Adolescence', meaning: 'The transitional life stage between childhood and adulthood (roughly ages 10 to 19).' },
    ],
    formulas: [
      { label: 'Growth rate estimate', expression: 'Growth rate = change in height or mass ÷ time taken', notes: 'Two sharp growth spurts occur: infancy and adolescence.' },
    ],
    sections: [
      {
        heading: 'Factors That Shape Healthy Growth',
        paragraphs: [
          'Heredity sets your baseline potential (height tendency, bone build), yet environment shapes how well you reach it. Balanced nutrition rich in proteins (beans, eggs, fish), calcium (milk, crayfish), iron (leafy greens), and vitamins fuels tissue building.',
          'Regular physical exercise strengthens bones and muscles, while 8–9 hours of sleep allow the pituitary gland to release growth hormone. Chronic infections such as malaria or intestinal worms drain nutrients and slow childhood growth.'
        ],
      },
      {
        heading: 'Physical Changes During Puberty',
        paragraphs: [
          'In boys, testosterone deepens the voice, broadens shoulders, stimulates facial/underarm/pubic hair growth, and enlarges reproductive organs. In girls, oestrogen widens hips, develops breasts, grows underarm/pubic hair, and triggers the onset of menstruation (menarche).',
          'Both boys and girls experience acne/oilier skin, stronger body odour (requiring daily bathing and clean clothes), mood swings, and a sudden growth spurt. These changes are completely normal signs of healthy maturation.'
        ],
      },
    ],
    typesList: [
      { name: 'Infancy (0–2 yrs)', description: 'Fastest physical growth spurt; learning to sit, walk, and speak first words.', example: 'Doubling birth weight within months' },
      { name: 'Childhood (2–10 yrs)', description: 'Steady physical growth, strong curiosity, refining motor and social skills.', example: 'Primary school years' },
      { name: 'Adolescence (10–19 yrs)', description: 'Puberty growth spurt, hormonal changes, emotional independence.', example: 'Secondary school years' },
      { name: 'Adulthood & Old Age', description: 'Peak strength gives way gradually to ageing; bone density and vision decline.', example: 'Working life and senior years' },
    ],
    characteristics: [
      'Growth is quantitative (measurable in cm or kg) and stops at adulthood.',
      'Development is qualitative (learning, wisdom, maturity) and continues lifelong.',
      'Different children enter puberty at slightly different ages—all within a healthy normal range.',
      'Good menstrual hygiene and daily bathing prevent infections and odour during puberty.',
      'Rapid height spurts temporarily make limbs feel awkward until muscles catch up.',
    ],
    advantages: [
      'Understanding puberty removes fear, shame, and peer misinformation.',
      'Tracking height and weight helps clinics spot malnutrition early.',
      'Balanced eating and exercise during teen years build peak lifelong bone strength.',
    ],
    disadvantages: [
      'Poor diet (deficiency in protein/calcium/iron) causes stunted growth or anaemia.',
      'Unrealistic social-media comparisons harm adolescent self-esteem.',
      'Lack of sleep and excessive screen time impair concentration and hormone balance.',
    ],
    table: {
      title: 'Growth vs Development',
      headers: ['Feature', 'Growth', 'Development'],
      rows: [
        ['Meaning', 'Increase in size, height, and mass', 'Improvement in skills, organs & maturity'],
        ['Measurable?', 'Yes (ruler in cm, scale in kg)', 'Observed qualitatively (speech, reasoning)'],
        ['Duration', 'Stops once adult height is reached', 'Continues throughout entire life'],
        ['Example', 'Growing from 140 cm to 165 cm', 'Learning algebra and emotional self-control'],
      ],
    },
    diagram: {
      title: 'Human Life Growth Curve (Height Spurts)',
      ascii:
`Height
  |                              _________ Adulthood (flat)
  |                           /
  |                        /   <-- Adolescence spurt
  |             _________/
  |         /
  |      /  <-- Infancy spurt
  +-----+-------+---------+------+---------> Age (yrs)
        0       2        10     18`,
      description: 'Human growth climbs fastest during infancy and again during the adolescent puberty spurt before levelling off in early adulthood.',
    },
    workedExamples: [
      {
        problem: 'A JSS2 pupil grows from 148 cm to 156 cm in 12 months. Calculate the average monthly growth rate.',
        steps: [
          'Change in height = 156 − 148 = 8 cm.',
          'Time = 12 months.',
          'Rate = 8 cm / 12 months ≈ 0.67 cm/month.',
        ],
        answer: 'Approximately 0.67 cm per month.',
      },
      {
        problem: 'Give two changes seen ONLY in boys, two ONLY in girls, and two shared by BOTH during puberty.',
        steps: [
          'Boys only: voice deepens noticeably; facial beard/moustache develops.',
          'Girls only: onset of menstruation; breast development / widening hips.',
          'Shared: pubic/underarm hair growth; sudden height spurt and sweat/body odour increase.',
        ],
        answer: 'Boys: deep voice & facial hair. Girls: menstruation & breast growth. Both: height spurt & pubic/underarm hair.',
      },
      {
        problem: 'Why do adolescents need more iron and protein in their diet than older sedentary adults?',
        steps: [
          'Rapid muscle, bone, and tissue building demands abundant protein.',
          'Expanding blood volume (and menstrual blood loss in girls) requires extra iron to prevent anaemia.',
        ],
        answer: 'Protein builds rapidly growing tissues and bones; iron supports expanding blood volume and prevents anaemia.',
      },
    ],
    keyPoints: [
      'Growth = quantitative size/mass increase; Development = qualitative skill/maturity progress.',
      'Two main human growth spurts: infancy and puberty (adolescence).',
      'Heredity sets potential; diet, exercise, sleep, and health determine full growth.',
      'Puberty is a normal, healthy transition driven by hormones.',
    ],
    topicSummary: 'Growth enlarges the body while development matures skills and judgement across life stages. Understanding nutrition, rest, hygiene, and hormonal puberty changes helps every teenager thrive physically and emotionally.',
    practiceQuestions: [
      { question: 'Differentiate between growth and development.', answer: 'Growth is a measurable irreversible increase in body size and mass that stops in adulthood; development is the progressive gaining of skills, organ maturity, and mental ability throughout life.' },
      { question: 'Name five stages of human growth and development in order.', answer: 'Infancy, childhood, adolescence, adulthood, and old age.' },
      { question: 'State four factors that affect human growth.', answer: 'Heredity (genes), nutrition, exercise, rest/sleep, hormones, and freedom from disease.' },
      { question: 'List three physical changes common to both boys and girls during puberty.', answer: 'Rapid growth spurt, growth of pubic and underarm hair, increased sweating/body odour, and occasional acne.' },
      { question: 'Why is daily bathing and changing clothes especially important during adolescence?', answer: 'Puberty hormones make sweat and oil glands much more active, increasing body odour, skin infections, and acne if hygiene is neglected.' },
      { question: 'Which nutrient group is primarily responsible for repairing and building growing body tissues?', answer: 'Proteins (found in beans, fish, eggs, meat, milk, and groundnuts).' },
    ],
  },
  {
    id: 'jss2-basic-science-t1-s3',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'basic-science',
    order: 4,
    title: 'Drug Abuse & Mental Well-Being',
    summary: 'Recognise proper medicine use versus drug abuse, identify commonly abused substances and health harms, and build refusal and mental-health habits.',
    readMinutes: 10,
    notes: [
      'A drug is any chemical substance that changes the way the body or mind works.',
      'Drug abuse is taking unprescribed drugs, overdosing, or using illegal substances—harming health, studies, and family life.',
      'Commonly abused substances include tobacco/cigarettes, alcohol, cannabis (Indian hemp), tramadol, codeine, and sniffing glue/solvents.',
      'Mental well-being means coping calmly with stress, building supportive friendships, getting enough sleep, and asking trusted adults for help.',
      'Never accept unmarked drinks, sweets, or pills from strangers or peer pressure.',
    ],
    introduction:
      'Prescribed medicines heal malaria, stop pain, and save lives when used properly under a doctor’s or pharmacist’s guidance. Yet taking those very same drugs without advice—or experimenting with harmful street substances—can trap young people in addiction and damage the developing teenage brain.',
    definitions: [
      { term: 'Drug', meaning: 'Any chemical substance (other than food) that alters normal physical or mental functioning of the body.' },
      { term: 'Drug Abuse', meaning: 'Misusing legal drugs (wrong dose/no prescription) or taking illegal substances for non-medical effects.' },
      { term: 'Addiction (Dependence)', meaning: 'A strong physical or psychological compulsion to keep taking a substance despite serious harm.' },
      { term: 'Peer Pressure', meaning: 'Influence from friends or classmates pushing a person to adopt certain attitudes, clothing, or risky habits.' },
      { term: 'Mental Well-Being', meaning: 'A balanced emotional and psychological state enabling healthy learning, relationships, and stress coping.' },
    ],
    formulas: [
      { label: 'Safe medicine rule', expression: 'Right patient + Right drug + Right dose + Right time + Prescribed', notes: 'Always check expiry dates and complete the full prescribed course.' },
    ],
    sections: [
      {
        heading: 'Harmful Effects of Commonly Abused Substances',
        paragraphs: [
          'Smoking tobacco damages lungs with tar and causes heart disease and cancer; nicotine makes quitting very hard. Alcohol slows reaction times, impairs judgement (leading to fatal road crashes), and scars the liver.',
          'Illegal stimulants, tramadol, codeine syrup, and cannabis disrupt concentration, memory, and emotional stability—often leading to failing exams, aggressive behaviour, depression, road accidents, and arrest under NDLEA laws.'
        ],
      },
      {
        heading: 'Saying NO to Peer Pressure & Caring for Your Mind',
        paragraphs: [
          'Strong refusal skills protect your future: give a clear calm "No, thanks," suggest a safe activity instead (football, music, gaming), or walk away from risky settings. Never leave a drink unattended at a party.',
          'Care for your mental health by getting 8–9 hours of sleep, exercising regularly, balancing study with hobbies, limiting negative social media, and talking openly to a parent, school counsellor, or trusted teacher whenever you feel overwhelmed.'
        ],
      },
    ],
    typesList: [
      { name: 'Medicinal Use (Safe)', description: 'Doctor/pharmacist-prescribed drugs taken at correct dose.', example: 'ACT tablets for diagnosed malaria' },
      { name: 'Drug Misuse', description: 'Wrong dosage, sharing leftover prescriptions, or taking expired pills.', example: 'Taking double painkillers without medical advice' },
      { name: 'Illegal / Street Abuse', description: 'Taking banned or controlled drugs for a "high".', example: 'Cannabis, cocaine, non-prescribed tramadol or codeine' },
      { name: 'Healthy Coping Habits', description: 'Safe activities protecting mental and emotional health.', example: 'Sports, art, journaling, talking with trusted mentors' },
    ],
    characteristics: [
      'Even first-time overdose of unprescribed opioids can stop breathing fatally.',
      'Addiction hijacks brain reward pathways, making willpower alone hard.',
      'Drug abuse harms academics, finances, family trust, and long-term organs.',
      'Healthy friendships encourage goals rather than risky dares.',
      'Seeking help early makes recovery far easier.',
    ],
    advantages: [
      'Choosing drug-free living keeps your brain sharp, lungs strong, and future careers open.',
      'Good mental-health routines reduce exam anxiety and improve sleep quality.',
    ],
    disadvantages: [
      'Self-medication masks dangerous underlying illnesses until they worsen.',
      'Peer silence lets struggling friends fall deeper into addiction.',
    ],
    table: {
      title: 'Commonly Abused Substances & Major Effects',
      headers: ['Substance', 'Short-Term Effect', 'Long-Term Damage'],
      rows: [
        ['Tobacco / Cigarettes', 'Raised pulse, dizziness, bad breath', 'Lung cancer, heart disease, addiction'],
        ['Alcohol', 'Slow reactions, slurred speech, poor judgement', 'Liver disease, road crashes, dependence'],
        ['Cannabis (Indian hemp)', 'Confusion, memory lapse, anxiety', 'Poor grades, mood disorders, addiction'],
        ['Unprescribed Tramadol / Codeine', 'Extreme drowsiness, nausea', 'Seizures, organ damage, fatal overdose'],
      ],
    },
    diagram: {
      title: 'Safe Refusal Steps (Standing Strong)',
      ascii:
`   [Pressure to try a drug]
              |
              v
   1. SAY NO FIRMLY  -->  2. STATE REASON / CHANGE TOPIC
                                       |
                                       v
                         3. WALK AWAY & TELL A TRUSTED ADULT`,
      description: 'Planning calm, firm responses ahead of time makes resisting peer pressure fast and natural.',
    },
    workedExamples: [
      {
        problem: 'A classmate offers you an energy tablet before an exam, claiming "it keeps you awake all night." What is the safest response?',
        steps: [
          'Unprescribed pills can contain dangerous stimulants causing palpitations, panic, or blackouts.',
          'Decline firmly ("No thanks, I revise properly and sleep well").',
          'Report the offer confidentially to a school counsellor or teacher if peers are distributing pills.',
        ],
        answer: 'Refuse firmly, avoid taking unprescribed pills, and inform a trusted teacher or parent.',
      },
      {
        problem: 'Give three positive alternatives to cope with heavy exam stress.',
        steps: [
          'Break study into short timed sessions with short breaks.',
          'Exercise briskly or play football to clear stress hormones.',
          'Sleep well and talk through worries with parents or a school counsellor.',
        ],
        answer: 'Timed revision with breaks, physical exercise, adequate sleep, and talking to trusted adults.',
      },
      {
        problem: 'Why should you NEVER share leftover antibiotics prescribed for your sibling?',
        steps: [
          'Different infections require different medicines and exact doses based on age and body weight.',
          'Wrong or incomplete antibiotics fail to cure you and breed drug-resistant bacteria.',
        ],
        answer: 'Leftover drugs may be the wrong drug/dose for your illness and encourage dangerous antibiotic resistance.',
      },
    ],
    keyPoints: [
      'Drug abuse harms the developing brain, lungs, liver, heart, and academic future.',
      'Only take medicines prescribed by a qualified doctor or pharmacist.',
      'Never leave drinks unattended or take unmarked pills from peers.',
      'Sleep, exercise, hobbies, and open communication protect mental well-being.',
    ],
    topicSummary: 'Knowing the difference between proper medicine use and drug abuse protects both physical organs and future goals. Strong refusal skills and healthy daily coping habits build resilient mental well-being.',
    practiceQuestions: [
      { question: 'Define drug abuse.', answer: 'The improper use of legal medicines (wrong dose, expired, or without prescription) or the use of illegal substances in ways that harm physical, mental, or social health.' },
      { question: 'Name four commonly abused substances in Nigeria.', answer: 'Tobacco/cigarettes, alcohol, cannabis (Indian hemp), and unprescribed tramadol or codeine.' },
      { question: 'State two long-term health effects of cigarette smoking.', answer: 'Lung cancer and heart disease (also chronic cough, emphysema, and severe nicotine addiction).' },
      { question: 'Give three practical ways a student can resist negative peer pressure.', answer: 'Say "No" clearly and firmly, suggest a healthy alternative activity, and walk away to spend time with positive friends.' },
      { question: 'Name the Nigerian government agency responsible for curbing illegal drug trafficking and abuse.', answer: 'The National Drug Law Enforcement Agency (NDLEA).' },
      { question: 'List three everyday habits that support good mental well-being.', answer: 'Getting 8–9 hours of sleep, exercising regularly, and talking openly with parents, teachers, or school counsellors when stressed.' },
    ],
  },
  {
    id: 'jss2-basic-science-t1-s4',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'basic-science',
    order: 5,
    title: 'Habitat Types & Adaptations',
    summary: 'Classify aquatic, terrestrial, and arboreal habitats and match structural and behavioural adaptations of Nigerian plants and animals to their homes.',
    readMinutes: 11,
    notes: [
      'A habitat is the natural home or environment where an organism lives, feeds, and reproduces.',
      'Main habitat groups: Aquatic (freshwater, marine, estuarine), Terrestrial (forest, savanna, desert), and Arboreal (trees).',
      'Adaptation is any special structural, physiological, or behavioural feature helping an organism survive in its habitat.',
      'Aquatic adaptations: gills, fins, streamlined body (fish); floating air spaces (water hyacinth).',
      'Desert adaptations: spines/waxy cuticle/deep roots (cactus); broad feet, hump fat store, little urine (camel).',
    ],
    introduction:
      'Why does a tilapia suffocate on dry land while a camel walks effortlessly across blazing desert dunes without drinking for days? Every living thing carries built-in "survival tools"—adaptations—finely tuned to the water, forest, savanna, or desert habitat it calls home.',
    definitions: [
      { term: 'Habitat', meaning: 'The natural environment where a plant or animal lives and finds food, shelter, and mates.' },
      { term: 'Adaptation', meaning: 'A special inherited feature (body part or behaviour) that improves an organism’s survival in its habitat.' },
      { term: 'Aquatic Habitat', meaning: 'Water-based habitats including freshwater (rivers, ponds), marine (oceans), and estuarine (brackish lagoons).' },
      { term: 'Terrestrial Habitat', meaning: 'Land-based habitats such as tropical rainforest, savanna grassland, and desert.' },
      { term: 'Arboreal', meaning: 'Living primarily up in trees (e.g., monkeys, squirrels, tree frogs, weaver birds).' },
    ],
    formulas: [
      { label: 'Estuary salinity rule', expression: 'Freshwater < Estuarine (brackish) < Marine (salty)', notes: 'Lagos Lagoon is a classic Nigerian estuarine habitat where river meets sea.' },
    ],
    sections: [
      {
        heading: 'Comparing Nigerian Terrestrial & Aquatic Habitats',
        paragraphs: [
          'Southern Nigeria’s tropical rainforest receives heavy annual rain, supporting tall evergreen trees, climbing vines, monkeys, and snails. Moving north, the Guinea and Sudan savannas display wide grasslands with scattered baobab and acacia trees suited to dry seasons, hosting antelopes, lizards, and birds.',
          'Nigeria’s Atlantic coastline forms a marine habitat rich in sharks, sea turtles, and crabs; inland rivers like the Niger and Benue are freshwater homes for catfish and tilapia; and brackish coastal creeks support red mangroves with arching prop roots.'
        ],
      },
      {
        heading: 'Key Survival Adaptations',
        paragraphs: [
          'Fish breathe dissolved oxygen with gills, steer with fins, and glide smoothly thanks to streamlined slippery scales. Desert cacti shrink leaves into sharp spines to cut water loss, store water in thick green stems, and wrap themselves in a waxy cuticle.',
          'Arboreal monkeys grip branches with opposable thumbs and long balancing tails; nocturnal owls hunt silently at night using wide sensitive eyes and hooked talons.'
        ],
      },
    ],
    typesList: [
      { name: 'Freshwater Habitat', description: 'Very low salt; rivers, streams, lakes, ponds.', example: 'Tilapia, catfish, water lily, frog' },
      { name: 'Marine Habitat', description: 'High salt concentration; oceans and seas.', example: 'Shark, whale, dolphin, seaweed, crab' },
      { name: 'Estuarine (Brackish)', description: 'Mixed river and sea water; tidal mudflats.', example: 'Mangrove trees, mudskippers, periwinkles' },
      { name: 'Terrestrial & Arboreal', description: 'Land forests, savannas, deserts, and treetops.', example: 'Camel (desert), baobab (savanna), monkey (arboreal)' },
    ],
    characteristics: [
      'Adaptations may be structural (fins, claws), physiological (concentrated urine), or behavioural (hibernation, nocturnal hunting).',
      'Organisms placed in the wrong habitat quickly struggle or die.',
      'Mangrove prop roots anchor firmly in soft muddy tidal shores and breathe air at low tide.',
      'Camouflage colouration hides prey and predators alike.',
      'Deep taproots help desert plants tap hidden groundwater.',
    ],
    advantages: [
      'Adaptations reduce fierce competition by letting species specialize in distinct niches.',
      'Protecting diverse habitats preserves Nigeria’s rich wildlife biodiversity.',
    ],
    disadvantages: [
      'Deforestation, oil spills, and plastic dumping destroy specialized habitats faster than species can adapt.',
      'Highly specialized organisms cannot easily relocate if their home disappears.',
    ],
    table: {
      title: 'Habitat Adaptations Summary',
      headers: ['Habitat', 'Example Organism', 'Key Adaptations'],
      rows: [
        ['Freshwater', 'Tilapia fish', 'Gills for O₂, streamlined body, fins, swim bladder'],
        ['Freshwater', 'Water hyacinth', 'Hollow spongy air-filled stalks for floating'],
        ['Estuarine', 'Red mangrove', 'Prop roots for mud support & aerial breathing roots'],
        ['Desert', 'Camel', 'Fat-storing hump, wide padded feet, concentrated urine'],
        ['Desert', 'Cactus', 'Leaves reduced to spines, thick green water-storing stem'],
        ['Arboreal', 'Monkey', 'Gripping fingers/toes, long balancing tail, keen vision'],
      ],
    },
    diagram: {
      title: 'Major Habitat Categories',
      ascii:
`                        [HABITATS]
               /            |             \\
         [Aquatic]    [Terrestrial]   [Arboreal]
         /   |   \\      /   |   \\      (treetops)
   Fresh  Marine Est. Forest Sav. Desert`,
      description: 'Every habitat poses unique challenges of oxygen, water, salt, and temperature that shape the bodies and habits of its resident organisms.',
    },
    workedExamples: [
      {
        problem: 'Explain three adaptations that help a cactus survive extreme desert heat and dryness.',
        steps: [
          'Leaves modified into sharp spines → drastically lowers water loss by transpiration and deters grazing animals.',
          'Thick fleshy green stem → stores water and carries out photosynthesis.',
          'Waxy waterproof coating (cuticle) and widespread shallow/deep roots → trap rare rainfall fast.',
        ],
        answer: 'Spine leaves, thick water-storing photosynthetic stem, waxy cuticle, and extensive roots.',
      },
      {
        problem: 'How does a fish stay effortlessly upright and glide forward smoothly through river water?',
        steps: [
          'Streamlined body shape cuts water drag.',
          'Paired fins steer and balance; tail fin pushes forward.',
          'Swim bladder adjusts buoyancy so the fish stays at depth without sinking.',
        ],
        answer: 'Streamlined shape reduces friction, fins steer/propel, and the swim bladder controls buoyancy.',
      },
      {
        problem: 'Classify the habitat of (a) mudskipper in Lagos creeks, (b) weaver bird nest, and (c) baobab tree.',
        steps: [
          'Mudskipper lives where tidal seawater mixes with river water → estuarine (brackish).',
          'Weaver bird lives high in tree branches → arboreal.',
          'Baobab thrives on dry grassland → terrestrial (savanna).',
        ],
        answer: '(a) Estuarine; (b) Arboreal; (c) Terrestrial (savanna).',
      },
    ],
    keyPoints: [
      'Habitat = natural home; Adaptation = built-in survival feature.',
      'Aquatic = freshwater, marine, estuarine; Terrestrial = forest, savanna, desert; Arboreal = trees.',
      'Fish use gills, fins, streamlined shape; cacti use spines, fleshy stems, waxy cuticles.',
      'Protecting habitats protects biodiversity.',
    ],
    topicSummary: 'Organisms survive inside freshwater, marine, estuarine, forest, savanna, desert, and arboreal habitats because of specialized structural and behavioural adaptations fitted precisely to their surroundings.',
    practiceQuestions: [
      { question: 'Define habitat and adaptation.', answer: 'A habitat is the natural home where an organism lives and reproduces. An adaptation is a special feature that helps an organism survive well in that habitat.' },
      { question: 'Name the three types of aquatic habitat and give one Nigerian example of each.', answer: 'Freshwater (River Niger), marine (Atlantic Ocean), and estuarine/brackish (Lagos Lagoon or Niger Delta creeks).' },
      { question: 'State three adaptations of a tilapia fish for living in water.', answer: 'Gills for breathing dissolved oxygen, streamlined body with slippery scales to reduce drag, and fins for swimming and balancing.' },
      { question: 'Why are cactus leaves reduced to spines?', answer: 'To minimise water loss through transpiration in hot dry deserts and protect the plant from being eaten.' },
      { question: 'Give two adaptations of a monkey for an arboreal life.', answer: 'Opposable thumbs/gripping limbs for holding branches and a long tail for balance (also binocular forward-facing eyes for judging distance).' },
      { question: 'How do mangrove trees stay anchored in soft coastal mud?', answer: 'They grow wide arching prop (stilt) roots that brace firmly into shifting mud and absorb air during low tide.' },
    ],
  },
  {
    id: 'jss2-basic-science-t1-s5',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'basic-science',
    order: 6,
    title: 'Food Chains, Webs & Pyramids',
    summary: 'Build food chains and food webs, trace unidirectional energy flow (arrows point to eater!), and interpret pyramids of numbers and energy.',
    readMinutes: 11,
    notes: [
      'Every food chain begins with a green plant PRODUCER capturing sunlight energy via photosynthesis.',
      'Arrows ALWAYS point in the direction of ENERGY FLOW (from the eaten → to the eater!).',
      'Consumers: primary (herbivore), secondary (carnivore/omnivore), tertiary (top predator).',
      'Decomposers (bacteria, fungi) recycle dead matter back into soil nutrients.',
      'Only about 10% of energy passes from one trophic level to the next; 90% is lost as heat, movement, and waste.',
    ],
    introduction:
      'Every bite of yam, fish, or chicken connects you to the Sun! Sunlight captured by green plants travels step by step through grasshoppers, chickens, hawks, and humans before decomposers finally return nutrients to the soil. Ecologists map those feeding links with food chains, webs, and pyramids.',
    definitions: [
      { term: 'Producer', meaning: 'A green plant or alga that manufactures its own food using sunlight during photosynthesis.' },
      { term: 'Consumer', meaning: 'An animal that obtains energy by eating plants or other animals (primary, secondary, tertiary).' },
      { term: 'Decomposer', meaning: 'Bacteria and fungi that break down dead organisms and waste, returning mineral nutrients to the soil.' },
      { term: 'Food Chain', meaning: 'A linear feeding sequence showing how energy passes from one organism to the next.' },
      { term: 'Food Web', meaning: 'A network of interconnected food chains showing realistic multiple feeding relationships in a habitat.' },
    ],
    formulas: [
      { label: '10% energy transfer rule', expression: 'Energy at next level ≈ 10% × energy at previous level', notes: 'Remaining ~90% is lost as body heat, respiration, movement, and undigested waste.' },
      { label: 'Arrow direction rule', expression: 'Grass  --->  Grasshopper  --->  Lizard  --->  Hawk', notes: 'Read arrow as "is eaten by" / "gives energy to".' },
    ],
    sections: [
      {
        heading: 'From Single Food Chains to Stable Food Webs',
        paragraphs: [
          'A food chain is neat but fragile: if a drought wipes out grass, every organism strictly tied to it suffers. Real habitats contain overlapping food webs—for example, a hawk eats rats, snakes, AND lizards—so if one prey becomes scarce, predators survive by eating another.',
          'Decomposers (moulds, mushrooms, soil bacteria) close the nutrient loop by breaking down fallen leaves and dead bodies into mineral salts that new plants absorb again.'
        ],
      },
      {
        heading: 'Why Energy Pyramids Always Taper Upward',
        paragraphs: [
          'Suppose grass captures 10,000 J of solar energy. Grasshoppers eating the grass pass on only about 1,000 J to lizards (most energy was burnt hopping and keeping alive). Lizards pass about 100 J to snakes, and snakes pass barely 10 J to a hawk.',
          'That sharp 90% loss at each step explains why food chains rarely exceed 4 or 5 links and why every savanna has thousands of blades of grass but only a handful of lions or eagles.'
        ],
      },
    ],
    typesList: [
      { name: 'Producers (1st level)', description: 'Autotrophs making food via photosynthesis.', example: 'Guinea grass, maize, phytoplankton' },
      { name: 'Primary Consumers', description: 'Herbivores eating plants directly.', example: 'Grasshopper, goat, cow, antelope' },
      { name: 'Secondary / Tertiary Consumers', description: 'Carnivores and omnivores preying on other animals.', example: 'Lizard, frog, snake, hawk, lion' },
      { name: 'Decomposers', description: 'Break down dead matter and recycle nutrients.', example: 'Soil bacteria, mushrooms, moulds' },
    ],
    characteristics: [
      'Energy flows in ONE direction only (Sun → producers → consumers → heat lost); it does NOT recycle.',
      'Nutrients (carbon, nitrogen, minerals) RECYCLE continuously via decomposers.',
      'Pyramid of energy is ALWAYS upright (widest at the bottom).',
      'Pyramid of numbers can occasionally be inverted (e.g., 1 giant mango tree feeding 10,000 insects).',
      'Human over-hunting or pesticides disrupt entire food webs.',
    ],
    advantages: [
      'Food webs clarify how removing one pest or predator cascades across a whole farm or ecosystem.',
      'Explains why eating plant crops directly supports far more people than feeding crops to livestock first.',
    ],
    disadvantages: [
      'Pesticides like DDT build up increasingly toward top predators (bioaccumulation).',
      'Simple textbook chains leave out omnivores and decomposers unless added deliberately.',
    ],
    table: {
      title: 'Trophic Levels in a Nigerian Savanna Chain',
      headers: ['Level', 'Organism', 'Feeding Role', 'Approx. Energy'],
      rows: [
        ['1st (Base)', 'Guinea grass', 'Producer', '10,000 J'],
        ['2nd', 'Grasshopper', 'Primary consumer (herbivore)', '1,000 J'],
        ['3rd', 'Agama lizard', 'Secondary consumer (carnivore)', '100 J'],
        ['4th (Apex)', 'Hawk / Eagle', 'Tertiary consumer (top predator)', '10 J'],
      ],
    },
    diagram: {
      title: 'Pyramid of Energy (10% Rule)',
      ascii:
`          [  Hawk: 10 J  ]        Tertiary consumer
        [   Lizard: 100 J   ]     Secondary consumer
      [  Grasshopper: 1,000 J  ]  Primary consumer
    [   Guinea Grass: 10,000 J   ] Producer`,
      description: 'Each higher trophic level shrinks roughly tenfold because ~90% of energy is spent in life processes or lost as heat.',
    },
    workedExamples: [
      {
        problem: 'In the food chain Maize → Rat → Snake → Owl, identify (a) the producer, (b) the primary consumer, and (c) what happens if all snakes are killed.',
        steps: [
          '(a) Producer = Maize (green plant making food).',
          '(b) Primary consumer = Rat (eats maize).',
          '(c) Fewer snakes mean rats multiply rapidly (destroying more maize!) while owls lose food and decline or hunt elsewhere.',
        ],
        answer: '(a) Maize; (b) Rat; (c) Rat population explodes (damaging maize crops) and owl numbers drop.',
      },
      {
        problem: 'Phytoplankton capture 25,000 J of energy in a river. Using the 10% rule, estimate how much energy reaches small fish (2nd level) and large catfish (3rd level).',
        steps: [
          'Small fish (primary consumer) = 10% of 25,000 = 2,500 J.',
          'Large catfish (secondary consumer) = 10% of 2,500 = 250 J.',
        ],
        answer: 'Small fish: 2,500 J; Large catfish: 250 J.',
      },
      {
        problem: 'Why do arrows in a food chain point from Grass TO Goat, never from Goat TO Grass?',
        steps: [
          'Arrows show the direction ENERGY travels when food is eaten.',
          'Chemical energy stored inside the grass moves into the goat’s body when consumed.',
        ],
        answer: 'Arrows show the direction of energy transfer—from the organism eaten to the organism eating it.',
      },
    ],
    keyPoints: [
      'Every food chain starts with a green plant producer.',
      'Arrows always point: Eaten → Eater (direction of energy flow).',
      'Only ~10% of energy moves up each level; ~90% is lost as heat/waste.',
      'Decomposers recycle mineral nutrients back into the soil.',
    ],
    topicSummary: 'Food chains and webs trace solar energy from green producers through herbivores and carnivores while decomposers recycle soil nutrients. The sharp 90% loss at each feeding step keeps energy pyramids broad at the bottom and limits chain length.',
    practiceQuestions: [
      { question: 'What is a food chain and what does the arrow represent?', answer: 'A food chain is a linear sequence showing feeding links from a producer to consumers. Each arrow points in the direction of energy flow (from the organism eaten to the eater).' },
      { question: 'Define producer, consumer, and decomposer with one example of each.', answer: 'Producer makes food via photosynthesis (grass); consumer eats other organisms (goat); decomposer breaks down dead matter to recycle nutrients (bacteria/fungi).' },
      { question: 'Why is a food web more realistic and stable than a single food chain?', answer: 'Because most animals eat several different prey; if one food source disappears, predators can switch to alternatives.' },
      { question: 'If grass stores 5,000 J, how much energy reaches a hawk at the 4th level (Grass → Grasshopper → Lizard → Hawk)?', answer: 'Grasshopper: 500 J → Lizard: 50 J → Hawk: 5 J.' },
      { question: 'Give two reasons why energy is lost between trophic levels.', answer: 'Lost as heat during respiration/movement, and lost in undigested food/faeces or uneaten body parts.' },
      { question: 'Give an example where a pyramid of numbers is upside down (inverted).', answer: 'One single large mango tree (base) supporting hundreds of caterpillars and thousands of aphids (top).' },
    ],
  },
  {
    id: 'jss2-basic-science-t1-s6',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'basic-science',
    order: 7,
    title: 'Chemical Elements & Symbols',
    summary: 'Learn the rules for writing chemical symbols correctly, memorise the first 20 elements plus common metals, and distinguish elements, compounds, and mixtures.',
    readMinutes: 11,
    notes: [
      'An element is a pure substance made of only ONE type of atom; it cannot be split chemically into simpler substances.',
      'Chemical symbols always start with a CAPITAL letter; if there is a second letter, it is ALWAYS lowercase (e.g., Na, Cl, Ca — NEVER NA or CL).',
      'Some symbols come from Latin names: Na (Natrium/Sodium), K (Kalium/Potassium), Fe (Ferrum/Iron), Cu (Cuprum/Copper), Au (Aurum/Gold).',
      'A compound contains two or more elements CHEMICALLY joined in a fixed ratio (e.g., H₂O, CO₂, NaCl).',
      'A mixture contains substances physically mixed in any proportion, easily separated physically.',
    ],
    introduction:
      'Every drop of ocean water, every bar of steel, and every breath of air is built from the same set of just over 100 basic chemical building blocks called elements. Using clean one- or two-letter international symbols lets scientists in Lagos, Tokyo, and London share the exact same chemical formulas effortlessly.',
    definitions: [
      { term: 'Element', meaning: 'A pure substance made of only one kind of atom that cannot be broken down further by chemical means.' },
      { term: 'Chemical Symbol', meaning: 'A shorthand one- or two-letter international notation representing one atom of an element.' },
      { term: 'Compound', meaning: 'Two or more elements chemically combined in a fixed mass ratio with new properties (e.g., NaCl).' },
      { term: 'Mixture', meaning: 'Two or more substances physically combined in any ratio, keeping their original properties.' },
      { term: 'Chemical Formula', meaning: 'A combination of element symbols and subscripts showing exact atoms in a compound (e.g., H₂O).' },
    ],
    formulas: [
      { label: 'Capitalisation rule', expression: 'First letter UPPERCASE, second letter lowercase', notes: 'Compare CO (carbon monoxide: 2 elements!) vs Co (cobalt: 1 element!).' },
      { label: 'Reading subscripts', expression: 'H₂O = 2 H atoms + 1 O atom | CO₂ = 1 C + 2 O', notes: 'A small subscript number multiplies ONLY the symbol immediately before it.' },
    ],
    sections: [
      {
        heading: 'The First 20 Elements & Famous Latin Symbols',
        paragraphs: [
          'Every JSS2 student should recognise the first 20 elements by symbol and name: 1 H (Hydrogen), 2 He (Helium), 3 Li (Lithium), 4 Be (Beryllium), 5 B (Boron), 6 C (Carbon), 7 N (Nitrogen), 8 O (Oxygen), 9 F (Fluorine), 10 Ne (Neon), 11 Na (Sodium), 12 Mg (Magnesium), 13 Al (Aluminium), 14 Si (Silicon), 15 P (Phosphorus), 16 S (Sulphur), 17 Cl (Chlorine), 18 Ar (Argon), 19 K (Potassium), 20 Ca (Calcium).',
          'Watch carefully for Latin symbols: iron is Fe (from ferrum), copper is Cu (cuprum), silver is Ag (argentum), gold is Au (aurum), lead is Pb (plumbum), and mercury is Hg (hydrargyrum).'
        ],
      },
      {
        heading: 'Elements vs Compounds vs Mixtures',
        paragraphs: [
          'Mix iron filings (grey magnetic element) and yellow sulphur powder together: you can still see yellow specks and pull all the iron straight out with a magnet—that is a MIXTURE. Heat them together strongly and they glow to form black iron(II) sulphide (FeS)—a brand-new COMPOUND that a magnet can no longer separate!'
        ],
      },
    ],
    typesList: [
      { name: 'Single-Letter Symbols', description: 'One capital letter.', example: 'H, C, N, O, F, P, S, K, I' },
      { name: 'Two-Letter Symbols', description: 'One capital + one lowercase letter.', example: 'He, Mg, Al, Cl, Ca, Zn' },
      { name: 'Latin-Origin Symbols', description: 'Derived from classical Latin names.', example: 'Na (sodium), Fe (iron), Cu (copper), Au (gold), Ag (silver), Pb (lead)' },
      { name: 'Compounds', description: 'Chemically bonded elements with fixed formulas.', example: 'H₂O (water), CO₂ (carbon dioxide), NaCl (table salt)' },
    ],
    characteristics: [
      'Symbols never change across languages worldwide.',
      'Case matters completely: Co is cobalt metal, CO is deadly carbon monoxide gas!',
      'Compounds have completely different properties from their parent elements.',
      'Mixtures separate physically (filtration, magnets, evaporation); compounds need chemical reactions.',
      'Elements are neatly divided into metals (left) and non-metals (right).',
    ],
    advantages: [
      'Chemical shorthand makes equations compact and unambiguous globally.',
      'Subscripts quickly reveal exact atomic recipes of medicines, salts, and fuels.',
    ],
    disadvantages: [
      'Writing both letters uppercase (e.g., NA or CL) is marked wrong in exams.',
      'Confusing K (potassium) with P (phosphorus) is a classic beginner slip.',
    ],
    table: {
      title: 'Common Latin-Origin Element Symbols',
      headers: ['English Name', 'Latin Name', 'Symbol', 'Category'],
      rows: [
        ['Sodium', 'Natrium', 'Na', 'Metal'],
        ['Potassium', 'Kalium', 'K', 'Metal'],
        ['Iron', 'Ferrum', 'Fe', 'Metal'],
        ['Copper', 'Cuprum', 'Cu', 'Metal'],
        ['Silver', 'Argentum', 'Ag', 'Metal'],
        ['Gold', 'Aurum', 'Au', 'Metal'],
        ['Lead', 'Plumbum', 'Pb', 'Metal'],
      ],
    },
    diagram: {
      title: 'Element vs Compound vs Mixture',
      ascii:
`   [Element: O₂]       [Compound: H₂O]       [Mixture: O₂ + N₂]
    (o-o)  (o-o)        (o-•-o) (o-•-o)       (o-o)  (•-•)
   One atom type       Chemically bonded     Physically mingled`,
      description: 'Elements contain only one atom type, compounds lock different atoms together in fixed ratios, and mixtures blend substances freely without bonding.',
    },
    workedExamples: [
      {
        problem: 'Count the total number of atoms and name each element in CaCO₃ (limestone/chalk).',
        steps: [
          'Ca = 1 Calcium atom.',
          'C = 1 Carbon atom.',
          'O₃ = 3 Oxygen atoms.',
          'Total atoms = 1 + 1 + 3 = 5 atoms.',
        ],
        answer: '3 elements (calcium, carbon, oxygen) and 5 atoms in total.',
      },
      {
        problem: 'Explain the chemical difference between writing "Co" and writing "CO".',
        steps: [
          '"Co" has one uppercase and one lowercase letter → represents a single element, cobalt (metal).',
          '"CO" has two uppercase letters → represents two elements bonded (carbon + oxygen), carbon monoxide gas.',
        ],
        answer: 'Co is the metal element cobalt; CO is the poisonous compound carbon monoxide.',
      },
      {
        problem: 'Correct the wrongly written symbols: (a) NA, (b) MG, (c) fe, (d) cl.',
        steps: [
          'First letter MUST be capital; second letter MUST be lowercase.',
          '(a) Na, (b) Mg, (c) Fe, (d) Cl.',
        ],
        answer: '(a) Na (sodium); (b) Mg (magnesium); (c) Fe (iron); (d) Cl (chlorine).',
      },
    ],
    keyPoints: [
      'Capital first letter + lowercase second letter ALWAYS (e.g., Na, Cl, Fe).',
      'Memorise elements 1–20 plus Latin symbols (Na, K, Fe, Cu, Ag, Au, Pb).',
      'Compounds = fixed ratio, chemically bonded; Mixtures = any ratio, physically separated.',
      'Subscript applies only to the element symbol directly before it.',
    ],
    topicSummary: 'Chemical symbols give every element a universal one- or two-letter code following strict capitalisation rules. Distinguishing elements, compounds, and mixtures sets the stage for understanding the periodic table and chemical reactions.',
    practiceQuestions: [
      { question: 'Define an element and give four examples.', answer: 'A pure substance containing only one type of atom that cannot be broken down chemically. Examples: hydrogen, oxygen, iron, carbon.' },
      { question: 'Write the exact chemical symbols for: sodium, potassium, iron, copper, and chlorine.', answer: 'Na, K, Fe, Cu, and Cl.' },
      { question: 'State why "CO" and "Co" mean completely different substances.', answer: 'Co (capital C, small o) is the element cobalt; CO (two capitals) is the compound carbon monoxide (carbon + oxygen).' },
      { question: 'List two differences between a compound and a mixture.', answer: 'Compounds are chemically bonded in fixed ratios and need chemical reactions to separate; mixtures are physically combined in any ratio and separate physically.' },
      { question: 'Name the elements and total number of atoms present in H₂SO₄.', answer: 'Hydrogen (2), Sulphur (1), Oxygen (4) — total 7 atoms.' },
      { question: 'Why does the symbol for iron use "Fe" instead of "Ir"?', answer: 'Because "Fe" comes from iron’s Latin name, ferrum.' },
    ],
  },
  {
    id: 'jss2-basic-science-t1-s7',
    classLevel: 'JSS2',
    term: 'First Term',
    subject: 'basic-science',
    order: 8,
    title: 'Periodic Table Groups Intro',
    summary: 'Read rows (periods) and columns (groups) of the periodic table and recognise alkali metals, halogens, noble gases, and metals vs non-metals.',
    readMinutes: 11,
    notes: [
      'The modern periodic table arranges elements in order of increasing atomic number (proton number).',
      'Vertical columns are called GROUPS (same outer electrons → similar chemical properties).',
      'Horizontal rows are called PERIODS (same number of electron shells).',
      'Key families: Group 1 (alkali metals), Group 2 (alkaline earth metals), Group 7 (halogens), Group 0/8 (noble gases).',
      'Metals lie on the left and centre; non-metals lie on the right, separated by a zig-zag metalloid staircase.',
    ],
    introduction:
      'Imagine walking into a huge library where books were tossed onto shelves at random—finding anything would take hours! Chemists faced that exact problem until Dmitri Mendeleev organised the elements into a neat grid where chemical "cousins" sit right beneath one another.',
    definitions: [
      { term: 'Periodic Table', meaning: 'A systematic tabular arrangement of all chemical elements in order of increasing atomic number.' },
      { term: 'Group', meaning: 'A vertical column in the periodic table containing elements with the same number of outer electrons and similar properties.' },
      { term: 'Period', meaning: 'A horizontal row across the periodic table containing elements with the same number of electron shells.' },
      { term: 'Alkali Metals (Group 1)', meaning: 'Soft, reactive metals (Li, Na, K) that react vigorously with water to form alkaline solutions.' },
      { term: 'Noble Gases (Group 0 / 18)', meaning: 'Colourless, unreactive gases (He, Ne, Ar) with full outer electron shells.' },
    ],
    formulas: [
      { label: 'Reading coordinates', expression: 'Group number = outer electrons  |  Period number = shell count', notes: 'Example: Sodium (2,8,1) has 1 outer electron (Group 1) and 3 shells (Period 3).' },
    ],
    sections: [
      {
        heading: 'Meet the Four Famous Chemical Families',
        paragraphs: [
          'Group 1 (Alkali Metals: Li, Na, K) are soft enough to cut with a knife, float on water, and fizz fiercely—potassium even bursts into a lilac flame! Reactivity INCREASES going down Group 1.',
          'Group 7 (Halogens: F, Cl, Br, I) are coloured, toxic non-metal salt-formers; chlorine disinfects drinking water and swimming pools. Group 0 (Noble Gases: He, Ne, Ar) are completely unreactive—helium safely lifts party balloons, neon lights glowing signs, and argon protects lightbulb filaments.'
        ],
      },
      {
        heading: 'Metals vs Non-Metals Across the Table',
        paragraphs: [
          'More than three-quarters of all elements are metals, occupying the left and central sections. Metals are shiny, malleable, ductile, and great conductors of heat and electricity. Non-metals occupy the upper-right corner—they are dull, brittle solids or gases, and poor conductors (except graphite carbon).'
        ],
      },
    ],
    typesList: [
      { name: 'Group 1 (Alkali Metals)', description: 'Soft, very reactive metals stored under oil.', example: 'Lithium (Li), Sodium (Na), Potassium (K)' },
      { name: 'Group 2 (Alkaline Earth)', description: 'Reactive shiny metals harder than Group 1.', example: 'Magnesium (Mg), Calcium (Ca)' },
      { name: 'Group 7 (Halogens)', description: 'Reactive non-metals that form salts with metals.', example: 'Fluorine (F), Chlorine (Cl), Bromine (Br), Iodine (I)' },
      { name: 'Group 0 (Noble Gases)', description: 'Inert, unreactive gases with full outer shells.', example: 'Helium (He), Neon (Ne), Argon (Ar)' },
    ],
    characteristics: [
      'Elements are ordered by atomic number (number of protons), NOT mass.',
      'Same vertical group = similar chemical behaviour.',
      'Going down Group 1 makes metals MORE reactive (K > Na > Li).',
      'Going down Group 7 makes non-metals LESS reactive (F > Cl > Br > I).',
      'Zig-zag boundary separates metals (left) from non-metals (right).',
    ],
    advantages: [
      'Lets chemists predict reactions of unfamiliar elements simply from their group position.',
      'Organises all 118 known elements cleanly onto one single chart.',
    ],
    disadvantages: [
      'Hydrogen sits awkwardly above Group 1 even though it is a non-metal gas.',
      'Confusing horizontal rows (periods) with vertical columns (groups) is a frequent test mistake.',
    ],
    table: {
      title: 'Metals vs Non-Metals Quick Comparison',
      headers: ['Property', 'Metals (Left/Centre)', 'Non-Metals (Upper Right)'],
      rows: [
        ['Appearance', 'Shiny lustre', 'Dull (when solid)'],
        ['Electrical conduction', 'Good conductors', 'Poor conductors (insulators; except graphite)'],
        ['Malleability', 'Malleable & ductile (bendable)', 'Brittle (shatter if hammered)'],
        ['State at room temp', 'Mostly solid (except Hg liquid)', 'Gases, bromine (liquid), or solids'],
      ],
    },
    diagram: {
      title: 'Simplified Periodic Table Map',
      ascii:
`   G1  G2              Transition           G7   G0
  [Li][Be]             Metals (Fe,Cu)       [F]  [He]
  [Na][Mg]                                  [Cl] [Ne]
  [K ][Ca]                                  [Br] [Ar]
   <--- METALS (Left) ---> | Staircase | <-- NON-METALS -->`,
      description: 'Vertical groups hold chemically similar families; metals dominate the left and middle, while halogens and noble gases sit along the far right.',
    },
    workedExamples: [
      {
        problem: 'Sodium has electron arrangement 2, 8, 1. State its Group and Period in the periodic table.',
        steps: [
          'Count electron shells: 3 shells (2, then 8, then 1) ⇒ Period 3.',
          'Count outer electrons: 1 outer electron ⇒ Group 1 (alkali metal).',
        ],
        answer: 'Group 1, Period 3.',
      },
      {
        problem: 'Which is more reactive: sodium (Na) or potassium (K)? Why are both stored under paraffin oil?',
        steps: [
          'In Group 1 (alkali metals), reactivity INCREASES going down the group.',
          'Potassium sits below sodium, so potassium is more reactive.',
          'Both react vigorously with oxygen and moisture in open air, so paraffin oil seals air and water away.',
        ],
        answer: 'Potassium is more reactive; both are kept under oil to prevent dangerous reactions with air and moisture.',
      },
      {
        problem: 'Why is helium—instead of hydrogen—used inside modern party balloons and airships?',
        steps: [
          'Both gases are much less dense than air and float upward.',
          'However, hydrogen is violently flammable, whereas helium is a Group 0 noble gas and completely unreactive.',
        ],
        answer: 'Helium is a completely unreactive noble gas, so it lifts safely without catching fire.',
      },
    ],
    keyPoints: [
      'Vertical column = GROUP (similar properties); Horizontal row = PERIOD (same shells).',
      'Group 1 = Alkali metals (Na, K); Group 7 = Halogens (Cl); Group 0 = Noble gases (He, Ne, Ar).',
      'Metals = left (shiny, conductive); Non-metals = right (dull, insulators).',
      'Ordered strictly by increasing atomic number.',
    ],
    topicSummary: 'The periodic table groups elements cleanly by atomic number, aligning families with matching outer electrons in vertical columns. Recognising alkali metals, halogens, noble gases, and the metal/non-metal divide lets you predict chemical behaviour at a glance.',
    practiceQuestions: [
      { question: 'How are elements arranged in the modern periodic table?', answer: 'In order of increasing atomic number (number of protons in the nucleus).' },
      { question: 'Distinguish between a group and a period in the periodic table.', answer: 'A group is a vertical column of elements with similar chemical properties (same outer electrons); a period is a horizontal row of elements with the same number of electron shells.' },
      { question: 'Name the chemical family found in (a) Group 1, (b) Group 7, and (c) Group 0.', answer: '(a) Alkali metals; (b) Halogens; (c) Noble (inert) gases.' },
      { question: 'Why are noble gases such as argon and helium virtually unreactive?', answer: 'Because they already have completely full outermost electron shells.' },
      { question: 'Give one common practical use for (a) chlorine, (b) helium, and (c) copper.', answer: '(a) Chlorine disinfects drinking water; (b) Helium fills floating balloons safely; (c) Copper makes electrical cables.' },
      { question: 'Chlorine has electron arrangement 2, 8, 7. Find its group and period.', answer: 'Group 7 (7 outer electrons), Period 3 (3 electron shells).' },
    ],
  },
];
