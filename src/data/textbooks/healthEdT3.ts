import type { ExtraSubjectTopic } from '../../types';

export const HEALTH_ED_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-health-ed-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'Third Term',
    order: 17,
    title: 'First Aid & Epidemiology',
    summary: 'Connecting Emergency Triage & Field Epidemiology: Incidence vs Prevalence, Endemic/Epidemic/Pandemic Patterns, Contact Tracing & Outbreak Control.',
    readMinutes: 16,
    notes: [],
    introduction:
      'While **First Aid** rescues single injured casualties right on the spot, **Epidemiology** acts as medical detective work protecting entire towns and nations simultaneously! By counting **who** falls sick, **where** cases cluster, and **when** spikes begin—just like John Snow tracing London’s 1854 cholera pump—health workers halt outbreaks smoothly and deploy emergency triage kits where needed most.',
    definitions: [
      { term: 'Epidemiology', meaning: 'The scientific study of the distribution, frequency, and determinants of health events and diseases within human populations to guide public-health prevention.' },
      { term: 'Incidence vs. Prevalence', meaning: 'Incidence counts ONLY NEW disease cases emerging in a fixed period; Prevalence counts ALL existing active cases (new + old) present at a specific time.' },
      { term: 'Endemic / Epidemic / Pandemic', meaning: 'Endemic = steady baseline presence in a region (malaria in Nigeria); Epidemic = sudden spike well above normal baseline locally; Pandemic = epidemic crossing multiple continents globally.' },
      { term: 'Triage', meaning: 'Rapid emergency sorting of multiple mass-casualty victims by clinical urgency (Red = immediate life threat, Yellow = urgent, Green = walking minor, Black = expectant/deceased).' },
      { term: 'Contact Tracing & Quarantine', meaning: 'Identifying everyone exposed to a contagious case and monitoring or separating exposed healthy contacts (quarantine) vs isolating sick patients (isolation).' },
    ],
    formulas: [
      { label: 'Incidence Rate Formula', expression: 'Incidence Rate  =  (New Cases in Period ÷ Population at Risk) × 1,000', notes: 'Measures speed/risk of catching an illness right now!' },
      { label: 'John Snow Outbreak Principle', expression: 'Plot Cases on Map  +  Trace Shared Exposure (Water/Food/Vector)  →  Shut Down Source Early!', notes: 'Field epidemiology solves outbreaks even BEFORE microscopes confirm every microbe!' },
    ],
    sections: [
      {
        heading: 'How Epidemiologists Map Outbreaks & Mass-Casualty Triage',
        paragraphs: [
          'When Lassa fever or cholera erupts inside a state, field teams built by Nigeria’s **NCDC (Nigeria Centre for Disease Control)** run **Descriptive Epidemiology** asking three crisp questions: **Person** (age, occupation, vaccination status), **Place** (shared stream, dormitory block, market stall), and **Time** (epidemic curve showing common-source food poisoning vs. person-to-person spread). Identifying a shared polluted well lets authorities shut down the tap immediately!',
          'Meanwhile, during road traffic crashes or market fires involving dozens of victims, **First Aid Triage** prevents chaotic hospitals from treating scraped knees ahead of collapsing airways: **Red tags** receive immediate bleeding/airway stabilization first, **Yellow tags** follow next, **Green “walking wounded”** move cleanly aside, saving maximum lives with scarce paramedics.',
        ],
      },
      {
        heading: 'Differentiating Isolation, Quarantine & Outbreak Surveillance',
        paragraphs: [
          'Two terms get mixed up constantly in news broadcasts: **Isolation** separates people who are **already visibly sick** with a contagious illness (like active pulmonary TB or viral haemorrhagic fever) inside negative-pressure or barrier wards. **Quarantine** restricts apparently **healthy people** who had close exposure during the pathogen’s **incubation period** so they cannot seed silent secondary clusters if symptoms sprout!',
          'Continuous **disease surveillance**—hospitals reporting suspicious measles, cholera, meningitis, or acute flaccid paralysis cases weekly—acts like a radar system giving emergency teams days of lead time to stage ORS stock, vaccines, and first-aid ambulance corridors.',
        ],
      },
    ],
    typesList: [
      { name: 'Point-Source Epidemic', description: 'Sharp spike of cases sharing one single contaminated meal or event within hours/days.', example: 'Wedding rice spoiled with Staphylococcus toxin sickening 60 guests the same evening.' },
      { name: 'Propagated Epidemic', description: 'Wave after wave of growing cases spread person-to-person across incubation cycles.', example: 'Measles sweeping through unvaccinated classrooms over six weeks.' },
      { name: 'Emergency Triage Categories', description: 'Colour-coded priority tags during mass accidents.', example: 'Red (airway/bleed), Yellow (open fracture), Green (bruise), Black (beyond resuscitation).' },
    ],
    characteristics: [
      'Prevalence exceeds Incidence in chronic long-lived diseases like HIV on ART or hypertension.',
      'Endemic diseases stay predictable year-round until floods or lost vaccines trigger epidemics.',
      'Active surveillance seeks hidden cases in communities rather than waiting passively at clinics.',
      'Effective first-aid triage saves the highest total number of lives during multi-casualty crashes.',
    ],
    advantages: [
      'Spot-mapping outbreak clusters isolates polluted boreholes or food stalls swiftly.',
      'Incidence tracking measures instantly whether a new mosquito net or vaccine drive worked.',
      'Clear Red/Yellow/Green triage eliminates panic bottlenecks at small rural emergency clinics.',
    ],
    disadvantages: [
      'Under-reporting stigma hides early epidemic waves until communities are already overwhelmed.',
      'Confusing correlation on sloppy surveys with true biological causation wastes intervention money.',
      'Harsh forced quarantines without food/water support make frightened contacts flee!',
    ],
    table: {
      title: 'Core Epidemiological Concepts & Real-World Nigerian Examples',
      headers: ['Term', 'Precise Definition', 'Concrete Example'],
      rows: [
        ['Sporadic', 'Rare scattered unrelated cases', 'Isolated single tetanus wound in a district'],
        ['Endemic', 'Steady predictable local baseline', 'Year-round malaria in coastal Niger Delta'],
        ['Epidemic', 'Sudden sharp surge above local norm', 'Dry-season cerebrospinal meningitis spike in a state'],
        ['Pandemic', 'Multi-continent global epidemic wave', 'COVID-19 across six continents in 2020'],
        ['Isolation vs Quarantine', 'Sick patient separated vs Exposed healthy person watched', 'Isolating Lassa patient in ward; quarantining close contacts 21 days'],
      ],
    },
    diagram: {
      title: 'NCDC Outbreak Investigation Funnel & Triage',
      ascii:
        '  1. Verify Cluster ──▶ 2. Case Definition ──▶ 3. Spot Map (Person/Place/Time)\n' +
        '                                                        │\n' +
        '  5. Halt Source & Trace Contacts ◀── 4. Lab Confirm ◀──┘\n\n' +
        '  TRIAGE PRIORITY:  [RED: Airway/Bleed Now!] > [YELLOW: Urgent] > [GREEN: Minor]',
      description: 'Stepwise outbreak detective workflow paired with mass-casualty colour triage priorities.',
    },
    workedExamples: [
      {
        problem: 'In a town of 20,000 people, 400 already live with chronic hypertension on Jan 1, and 50 brand-new cases are diagnosed during the year. Calculate annual Incidence per 1,000 and total year-end Prevalence (%) assuming zero deaths.',
        steps: [
          'Population at risk for new cases = 20,000 − 400 = 19,600 (or ~20,000 total denominator; using 19,600 at risk: 50 ÷ 19,600 × 1,000 = 2.55 per 1,000; using total 20,000: 2.50 per 1,000).',
          'Total existing cases at year-end = 400 old + 50 new = 450 cases.',
          'Point prevalence = (450 ÷ 20,000) × 100% = 2.25%.',
        ],
        answer: 'Annual Incidence ≈ 2.55 new cases per 1,000 at risk; Year-end Prevalence = 2.25% (450 total cases).',
      },
      {
        problem: 'Two bus crash survivors reach a rural clinic simultaneously: Victim A has a bleeding forearm fracture and talks clearly; Victim B sits mute, pale, and wheezing through noisy blood-clotted airways. Assign triage tags.',
        steps: [
          'Victim B faces immediate fatal airway obstruction and severe shock (minutes to live without clearing airway).',
          'Victim A needs urgent fracture stabilization and wound bandaging once airway threats are secured.',
        ],
        answer: 'Victim B = RED (Immediate priority); Victim A = YELLOW (Urgent once Red airway is cleared).',
      },
    ],
    keyPoints: [
      'Epidemiology analyzes disease patterns by Person, Place, and Time to trace root transmission sources.',
      'Incidence counts NEW cases only; Prevalence counts ALL living cases (old plus new).',
      'Endemic stays baseline locally; Epidemic surges locally; Pandemic spans continents globally.',
      'Isolation separates sick patients; Quarantine monitors exposed healthy contacts through incubation.',
      'Mass-casualty Triage (Red > Yellow > Green) saves maximum lives under limited staff.',
    ],
    topicSummary: 'First aid triage prioritizes acute survival at the injury scene, while field epidemiology tracks incidence, prevalence, spot maps, and isolation/quarantine steps to stop community epidemics at their source.',
    practiceQuestions: [
      { question: 'Distinguish cleanly between Incidence and Prevalence.', answer: 'Incidence measures ONLY newly diagnosed cases over a period; Prevalence measures ALL existing cases (new + old) at a point in time.', explanation: 'Chronic curable vs incurable conditions differ sharply between the two.' },
      { question: 'Differentiate between Endemic, Epidemic, and Pandemic diseases.', answer: 'Endemic = steady local baseline; Epidemic = sudden sharp local spike; Pandemic = global multi-continent epidemic.', explanation: 'Scale and deviation from normal baseline define each level.' },
      { question: 'Why is quarantine different from medical isolation?', answer: 'Quarantine observes healthy exposed contacts during incubation; isolation separates confirmed sick patients.', explanation: 'Each targets a different link in the chain.' },
      { question: 'State the three descriptive pillars an epidemiologist plots first in any outbreak.', answer: 'Person, Place, and Time.', explanation: 'They quickly expose common contaminated sources or vulnerable groups.' },
      { question: 'Which triage colour gets immediate lifesaving treatment ahead of broken arms?', answer: 'RED (Immediate threat to airway, breathing, or severe haemorrhage).', explanation: 'Airway/circulation failures kill within minutes.' },
      { question: 'How did John Snow halt the 1854 London cholera outbreak before germ theory was widely accepted?', answer: 'He spot-mapped patient homes around the Broad Street water pump and had the pump handle removed.', explanation: 'Spatial epidemiology exposed the waterborne link immediately.' },
    ],
  },
  {
    id: 'sss-health-ed-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'Third Term',
    order: 18,
    title: 'Environmental Health & Waste Systems',
    summary: 'Solid Waste Hierarchy (Reduce-Reuse-Recycle), Sanitary Landfills vs Open Dumps, Liquid Sewage (VIP Latrines, Septic Tanks) & Rodent/Fly Vector Control.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Take one stroll past an overflowing uncollected market refuse heap in July rain and you immediately witness **Environmental Health** failing in real time: breeding houseflies ferrying cholera to tomatoes, clogged culverts flooding homes into malaria swamps, and rats shedding **Lassa fever** virus across stored food! Designing clean solid-waste and sewage systems safeguards every town before illness starts.',
    definitions: [
      { term: 'Environmental Health', meaning: 'Public-health science controlling physical, chemical, and biological hazards in air, water, soil, waste, housing, and workplaces to prevent human disease.' },
      { term: 'Refuse (Solid Waste)', meaning: 'Discarded solid or semi-solid materials from homes, schools, markets, farms, and hospitals—kitchen scraps, plastics, tins, paper, and clinical sharps.' },
      { term: 'Sewage (Liquid Waste)', meaning: 'Used wastewater carrying human faeces, urine, kitchen grease, bathwater, and industrial runoff through drains or septic pipes.' },
      { term: 'Sanitary Landfill', meaning: 'Engineered waste disposal site lined with clay/plastic membranes to stop groundwater leaching, where refuse is compacted and covered daily with soil.' },
      { term: 'VIP Latrine (Ventilated Improved Pit)', meaning: 'Improved rural toilet using a dark pit and screened tall vent pipe whose rising air current traps flies inside and draws odours upward silently.' },
    ],
    formulas: [
      { label: 'Waste Management Hierarchy (Best → Last Resort)', expression: 'Reduce  >  Reuse  >  Recycle / Compost  >  Energy Incineration  >  Sanitary Landfill', notes: 'Avoid single-use sachets first rather than burning toxic plastics in backyard air!' },
      { label: 'Safe Pit / Septic-to-Well Setback Rule', expression: 'Minimum ≥ 30 Metres Horizontal Distance  +  Pit Placed DOWNSLOPE from Drinking Borehole/Well', notes: 'Locating a soakaway upslope from a shallow well guarantees faecal seepage straight into drinking water!' },
    ],
    sections: [
      {
        heading: 'Safe Solid Waste Disposal vs. Hazardous Open Dumping & Burning',
        paragraphs: [
          'Dumping unsorted garbage onto vacant plots or burning mixed nylon plastics outdoors creates twin nightmares: open dumps attract **Mastomys natalensis** multimammate rats (vector of **Lassa fever**), cockroaches, and houseflies, while open burning releases toxic **dioxins and black soot** directly into children’s lungs!',
          'Sustainable towns separate **biodegradable kitchen/farm scraps** into shaded **compost pits** generating rich garden manure, crush clean cans and PET bottles for recycling, lock **infectious hospital sharps** inside colour-coded puncture boxes for high-temperature autoclaving/incineration, and haul non-recyclables to lined **sanitary landfills** with leachate drains.',
        ],
      },
      {
        heading: 'Liquid Sewage Engineering: VIP Latrines & Septic Systems',
        paragraphs: [
          'Open defecation into bushes or storm gutters lets hookworm larvae and diarrhoeal pathogens wash directly into streams with every rainstorm. Where piped municipal sewers do not yet reach, **VIP Latrines** and **Two-Chamber Septic Tanks with Soakaway Pits** provide clean, affordable sanitation!',
          'A **Septic Tank** settles heavy faeces into bottom anaerobic **sludge**, floats grease as top **scum**, and allows clarified effluent to trickle gently into sandy soil pores inside the **soakaway** for natural bacterial breakdown—provided it always sits **downhill** and at least **30 metres** away from any drinking well!',
        ],
      },
    ],
    typesList: [
      { name: 'Composting & Biogas', description: 'Microbial breakdown of organic food/crop waste into clean soil fertilizer or cooking methane.', example: 'School garden compost heap turning kitchen peelings into vegetable humus.' },
      { name: 'VIP Latrine Engineering', description: 'Screened tall vertical vent pipe + shadowed interior pit trapping phototropic flies neatly.', example: 'Rural primary school toilet blocks eliminating open bush defecation.' },
      { name: 'Hospital Clinical Waste Segregation', description: 'Strict colour-coded bins keeping infectious blood/sharps out of general domestic dumps.', example: 'Yellow puncture-proof safety boxes for used syringes.' },
    ],
    characteristics: [
      'Sanitary landfills seal groundwater using bottom liners and prevent wind scatter using daily earth cover.',
      'Placing a VIP toilet door on the shaded side keeps flies flying upward toward the bright screened vent trap!',
      'Hospital sharps must NEVER mix with general street dustbins where waste pickers work barefoot.',
      'Covered household dustbins deny food scraps to Lassa-carrying rats and stray dogs.',
    ],
    advantages: [
      'Drastically cuts cholera, dysentery, Lassa fever, malaria, and urban flooding simultaneously.',
      'Composting and plastic/metal recycling turn costly urban waste into profitable farm/factory inputs.',
      'Proper septic-to-well spacing keeps community borehole aquifers crystal-clear year-round.',
    ],
    disadvantages: [
      'Siting soakaways upslope from shallow hand-dug wells turns toilets into silent typhoid factories.',
      'Burning PVC plastics and tyres releases carcinogenic dioxins and triggers severe asthma.',
      'Uncollected street refuse blocks storm gutters, causing stagnant mosquito floods.',
    ],
    table: {
      title: 'Refuse & Sewage Systems Compared',
      headers: ['System', 'Best Setting', 'How It Protects Health', 'Key Maintenance Rule'],
      rows: [
        ['Sanitary Landfill', 'Cities / LGAs', 'Lined pit + daily soil cover stops odour, flies & leachate', 'Monitor methane vents & leachate drains'],
        ['Composting', 'Homes / Farms / Schools', 'Recycles organic scraps cleanly into rich manure', 'Exclude plastics, glass, and hospital waste'],
        ['VIP Latrine', 'Rural homes / Schools', 'Vent pipe + fly screen traps flies & lifts odour up', 'Keep seat lid closed/dark inside; never pour harsh bleach killing helpful microbes'],
        ['Septic Tank + Soakaway', 'Flush toilets off-grid', 'Settles sludge anaerobically; infiltrates effluent in soil', 'Desludge every 3–5 years; keep ≥30 m downslope from wells'],
      ],
    },
    diagram: {
      title: 'Safe Septic-to-Well Downslope Placement',
      ascii:
        '   [HOUSE] ─▶ [HAND-DUG WELL (Upslope!)]   ···· ≥ 30 m Gap ····   [SEPTIC TANK + SOAKAWAY]\n' +
        '                ▲ Clean groundwater                                ▼ Effluent drains AWAY\n' +
        '   ─────────────┴──────────────────────────────────────────────────┴──────────────────────\n' +
        '   Water table slopes LEFT ──▶ RIGHT (Never let toilet flow downhill INTO drinking well!)',
      description: 'Terrain slope cross-section illustrating why drinking wells sit uphill and ≥30 metres away from septic soakaways.',
    },
    workedExamples: [
      {
        problem: 'A builder plans a shallow household well 8 metres directly downhill from a neighbour’s leaking pit latrine. Explain the danger and give the corrective specification.',
        steps: [
          'Gravity pulls faecal effluent from the pit downhill along groundwater flow directly toward the 8 m well.',
          'Sand filtration over only 8 m fails to stop enteric viruses, cholera, or typhoid bacteria.',
        ],
        answer: 'High faecal contamination risk! Site any well uphill and at least 30 metres away from any pit latrine or soakaway.',
      },
      {
        problem: 'A school burns plastic water sachets and used medical syringes together behind Classroom 4 every Friday. Identify two severe hazards and the safer alternative.',
        steps: [
          'Plastic combustion emits toxic dioxins and fine soot right into student lungs.',
          'Unmelted needle tips left in cooled ash injure barefoot cleaners and spread Hepatitis B/HIV.',
        ],
        answer: 'Separate clean plastics for recycling, send sealed medical sharps to a licensed clinical incinerator, and compost biodegradable leaf/food scraps.',
      },
    ],
    keyPoints: [
      'Follow the waste hierarchy: Reduce first, then Reuse, Recycle/Compost, and reserve sanitary landfills for leftovers.',
      'Open dumping and backyard plastic burning poison lungs and breed rats, flies, and flooded mosquitoes.',
      'VIP latrines and septic tanks break fecal-oral chains affordably without piped sewers.',
      'Always keep latrines/soakaways at least 30 metres downslope from drinking wells.',
      'Keep clinical sharps rigidly separated inside yellow puncture-proof boxes.',
    ],
    topicSummary: 'Effective environmental health replaces open dumps and unsafe burning with sorted recycling, composting, lined sanitary landfills, and properly sited VIP or septic sanitation systems.',
    practiceQuestions: [
      { question: 'List the five levels of the Waste Management Hierarchy from most preferred to least preferred.', answer: 'Reduce, Reuse, Recycle/Compost, Incineration (with energy recovery), Sanitary Landfill.', explanation: 'Preventing waste creation at source saves the greatest cost and pollution.' },
      { question: 'How does a VIP latrine trap flies without chemical sprays?', answer: 'Phototropic flies inside the dim pit fly upward toward light at the top of the vent pipe, hitting a fine fly screen and dying.', explanation: 'Smart airflow + light psychology controls both smell and flies.' },
      { question: 'State the two siting rules connecting a septic soakaway and a drinking borehole.', answer: 'Keep at least 30 metres horizontal distance and place the soakaway downslope from the well.', explanation: 'Prevents effluent from draining directly into potable groundwater.' },
      { question: 'Why is a sanitary landfill vastly safer than an open town rubbish dump?', answer: 'Sanitary landfills use bottom liners to protect groundwater plus daily soil cover to block flies, rats, and wind-blown litter.', explanation: 'Engineering containment eliminates vector and leachate hazards.' },
      { question: 'Name one deadly rodent-borne Nigerian disease fueled by uncovered household rubbish.', answer: 'Lassa fever (spread by urine/droppings of multimammate rats).', explanation: 'Sealed food containers and clean rubbish disposal deter rodents indoors.' },
      { question: 'What must NEVER be burned slowly in an open schoolyard bonfire?', answer: 'Plastics (PVC/sachets) and clinical sharps/medical waste.', explanation: 'Both emit carcinogenic fumes or leave sharp infectious needles behind.' },
    ],
  },
  {
    id: 'sss-health-ed-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'Third Term',
    order: 19,
    title: 'Water Purification & Air Quality',
    summary: 'Safe Water Sources, Municipal Treatment Stages (Screening, Coagulation, Sedimentation, Filtration, Chlorination), Home Boiling/SODIS & Indoor/Outdoor Air Pollution.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Clear sparkling river water can still hide millions of invisible *Vibrio cholerae* bacteria and *Cryptosporidium* cysts! Ensuring **potable water** from catchment to cup alongside clean **indoor and outdoor air** prevents both acute gut epidemics and silent chronic lung destruction across rapidly growing African cities.',
    definitions: [
      { term: 'Potable Water', meaning: 'Water that is clean, clear, odourless, tasteless, free of disease-causing microbes and toxic chemicals, and completely safe for human drinking and cooking.' },
      { term: 'Coagulation & Flocculation', meaning: 'Adding coagulants like alum (aluminium sulphate) to muddy raw water so tiny suspended clay particles clump into heavy visible “flocs” that sink easily.' },
      { term: 'Chlorination', meaning: 'Adding measured chlorine compounds at the final stage of water purification to kill surviving bacteria and viruses while leaving tiny safe residual protection in pipes.' },
      { term: 'SODIS (Solar Water Disinfection)', meaning: 'Low-cost emergency purification exposing clear water inside transparent PET plastic bottles to bright tropical sunlight for 6+ hours so UV-A rays and heat destroy pathogens.' },
      { term: 'Indoor Air Pollution', meaning: 'Harmful accumulation of particulate smoke (PM2.5), carbon monoxide, and nitrogen oxides inside poorly ventilated kitchens burning firewood, charcoal, kerosene, or indoor generators.' },
    ],
    formulas: [
      { label: 'Five Municipal Waterworks Steps', expression: 'Screening  →  Coagulation (Alum)  →  Sedimentation  →  Sand Filtration  →  Chlorination', notes: 'Wait until filtration clears turbidity BEFORE adding chlorine—mud shields bacteria from chlorine!' },
      { label: 'Silent Indoor Killer Gas', expression: 'Petrol Generator / Charcoal Stove in Closed Room  →  Incomplete Combustion  →  Carbon Monoxide (CO)', notes: 'Odourless, colourless CO binds haemoglobin 200× tighter than oxygen—NEVER run generators indoors or beside bedroom windows!' },
    ],
    sections: [
      {
        heading: 'From Muddy River to Safe Tap: Municipal & Household Water Treatment',
        paragraphs: [
          'Municipal waterworks purify raw river or reservoir water cleanly in five stages: **1. Screening** catches leaves and plastic bags via metal bars; **2. Coagulation** mixes **alum** gently so ultra-fine suspended mud loses surface charges and forms fluffy **flocs**; **3. Sedimentation** settles heavy flocs to tank bottoms; **4. Rapid Sand Filtration** traps remaining fine particles and protozoan cysts; and **5. Chlorination** disinfects bacteria/viruses down the distribution pipes.',
          'When rural families lack piped treated taps, reliable **household treatment** works wonders: **boiling water to a rolling boil** for 1 full minute (kills bacteria, viruses, AND parasites!), dosing measured household chlorine (**WaterGuard**), using ceramic/biosand filters, or applying **SODIS** in sunny climates for clear water!',
        ],
      },
      {
        heading: 'Combating Outdoor Smog & Deadly Indoor Carbon Monoxide',
        paragraphs: [
          'Outdoor air suffers from diesel exhausts, industrial smoke, dust storms, and open waste fires rich in **PM2.5 fine particulates**, sulphur dioxide, and lead—aggravating asthma, bronchitis, and heart disease. Equally urgent inside homes is **Indoor Air Pollution**: cooking over smoky three-stone firewood stoves inside windowless kitchens exposes mothers and babies to daily soot matching packs of cigarettes!',
          'Even deadlier overnight is **Carbon Monoxide (CO)** poisoning from placing running petrol generators in corridors or balconies to stop theft. Because CO has **zero smell and zero colour**, whole sleeping families suffocate silently—always site generators strictly **outdoors downwind away from all doors and windows**, and swap smoky indoor fires for ventilated chimneys or clean gas/LPG stoves.',
        ],
      },
    ],
    typesList: [
      { name: 'Boiling (Thermal Disinfection)', description: 'Heating water until large rolling bubbles rise continuously for at least 1 minute.', example: 'Safest universal emergency method against cholera, typhoid, and worms.' },
      { name: 'Slow / Rapid Sand Filtration', description: 'Passing water downward through layered sand and gravel beds to trap debris and cysts.', example: 'Municipal waterworks stage #4 and rural household BioSand filters.' },
      { name: 'Clean Indoor Air Upgrades', description: 'Switching from smoky indoor biomass to ventilated improved cookstoves or LPG and externalizing generators.', example: 'Installing kitchen chimneys and banning corridor generator placement.' },
    ],
    characteristics: [
      'Clarity alone never proves safety—microbes are completely invisible to naked eyes.',
      'Alum clarifies muddy particles BEFORE disinfection; alum alone does NOT sterilize viruses/bacteria fully.',
      'Carbon monoxide gives zero cough warning, making corridor generator placement swiftly fatal.',
      'Covered narrow-mouth storage jerrycans prevent clean boiled water from getting re-contaminated by dipped cups!',
    ],
    advantages: [
      'Five-stage municipal treatment + residual chlorine shields whole cities from waterborne death.',
      'Boiling and clean tap storage slash infant diarrhoea deaths immediately.',
      'Ventilated clean cookstoves drop mothers’ and infants’ chronic pneumonia rates markedly.',
    ],
    disadvantages: [
      'Dipping unwashed communal cups into clean covered water buckets ruins purification instantly.',
      'Old cracked water pipes running beside open sewage gutters suck dirty drain water inward whenever pump pressure drops.',
      'Running noisy petrol generators on covered verandas traps CO fumes indoors quietly.',
    ],
    table: {
      title: 'Water Purification Stages & Air Quality Hazards',
      headers: ['Stage / Hazard', 'Agent / Cause', 'Action / Effect', 'Practical Tip'],
      rows: [
        ['Coagulation', 'Alum (Aluminium sulphate)', 'Clumps tiny clay mud into heavy sinking flocs', 'Stir rapidly then slowly before settling'],
        ['Sand Filtration', 'Graded quartz sand/gravel', 'Strains trapped particles & parasite cysts', 'Clean filter backwash regularly'],
        ['Chlorination', 'Chlorine gas / bleach tablets', 'Kills surviving bacteria/viruses in pipes', 'Allow 30 min contact time before drinking'],
        ['Firewood Smoke', 'PM2.5 soot, PAH toxins', 'Pneumonia, asthma, eye irritation, COPD', 'Use ventilated chimneys or clean LPG/electric'],
        ['Carbon Monoxide', 'Indoor generators / charcoal pots', 'Blocks O₂ transport fatally while sleeping', 'Place generators strictly outside away from windows!'],
      ],
    },
    diagram: {
      title: 'Five-Stage Waterworks Flow',
      ascii:
        '  [Raw River] ─▶ [1. Screen] ─▶ [2. Alum Mix] ─▶ [3. Settling Basin] ─▶ [4. Sand Filter] ─▶ [5. Chlorine] ─▶ [Safe Tap!]',
      description: 'Sequential municipal purification pipeline clarifying turbidity before final chemical disinfection.',
    },
    workedExamples: [
      {
        problem: 'During heavy floods, a student pours household bleach straight into thick muddy brown pond water and drinks it two minutes later. Identify TWO critical errors.',
        steps: [
          'Error 1: Organic mud binds chlorine immediately and shields embedded bacteria from disinfection—turbid water MUST be settled/filtered through clean cloth or alum first!',
          'Error 2: Drinking after just two minutes skips the mandatory 30-minute chlorine contact period.',
        ],
        answer: 'Clarify muddy water first (alum/settling + cloth filter), dose measured chlorine properly, and wait at least 30 minutes before drinking.',
      },
      {
        problem: 'To guard against thieves during a rainy power blackout, a family rolls a running petrol generator inside their tiled hallway and closes all doors. What invisible danger threatens everyone sleeping?',
        steps: [
          'Petrol exhaust emits odourless, colourless Carbon Monoxide (CO).',
          'CO binds haemoglobin roughly 200 times tighter than oxygen, starving brain and heart tissues silently during sleep.',
        ],
        answer: 'Lethal Carbon Monoxide poisoning! Shut off immediately, open every door/window wide, move victims to fresh air, and NEVER run generators indoors.',
      },
    ],
    keyPoints: [
      'Potable water must be free from microbes AND toxic chemicals—clear appearance alone is not enough.',
      'Municipal plants follow Screening → Coagulation → Sedimentation → Filtration → Chlorination.',
      'Clarify muddy water before chlorinating, allow 30 minutes contact time, and store inside covered tap containers.',
      'Rolling boiling kills all waterborne bacteria, viruses, and protozoa safely.',
      'Never run generators indoors or inside verandas due to fatal invisible carbon monoxide gas.',
    ],
    topicSummary: 'Safe drinking water demands multi-stage turbidity removal plus disinfection and clean storage, while clean indoor air relies on ventilated cooking fuels and keeping fuel generators strictly outdoors.',
    practiceQuestions: [
      { question: 'List the five municipal water purification stages in exact sequence.', answer: 'Screening, Coagulation, Sedimentation, Filtration, Chlorination.', explanation: 'Suspended mud must be removed before chlorine can sterilize microbes reliably.' },
      { question: 'What role does alum play during water treatment?', answer: 'It acts as a coagulant, clumping fine suspended clay particles into heavy flocs that settle out.', explanation: 'Alum clarifies water physically; chlorine disinfects biologically afterward.' },
      { question: 'How does SODIS purify water when fuel and chlorine are unavailable?', answer: 'Clear water in transparent PET bottles sits under bright sun for 6+ hours so solar UV-A and warmth destroy microbes.', explanation: 'Muddy water must be filtered clear first so sunlight penetrates.' },
      { question: 'Why is Carbon Monoxide from indoor generators so dangerously deceptive?', answer: 'It is completely colourless and odourless yet binds haemoglobin ~200× tighter than oxygen, knocking sleeping people unconscious silently.', explanation: 'Victims feel sleepy rather than choking on sharp smoke.' },
      { question: 'Why is dipping a communal metal cup into a clean boiled water pot bad practice?', answer: 'Unwashed fingers and wet rims re-introduce bacteria straight into clean water.', explanation: 'Always use a clean narrow-mouth spout or tap container.' },
      { question: 'State two effective ways families reduce smoky indoor kitchen pollution.', answer: 'Cooking outdoors/under vented chimneys or transitioning to clean gas/LPG or improved fuel-efficient stoves.', explanation: 'Venting PM2.5 particulates protects women’s and infants’ lungs.' },
    ],
  },
  {
    id: 'sss-health-ed-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'Third Term',
    order: 20,
    title: 'Maternal, Child & School Health',
    summary: 'Antenatal Care (ANC), Skilled Birth Attendance, Exclusive Breastfeeding (6 Months), Growth Monitoring, Child Survival (GOBI-FFF) & School Health Services.',
    readMinutes: 16,
    notes: [],
    introduction:
      'A nation’s future health shines brightest inside its maternity wards, infant weighing clinics, and primary classrooms! Through **Antenatal Care (ANC)**, skilled safe deliveries, **six months of exclusive breastfeeding**, and proactive **School Health Programmes**, communities slash preventable maternal deaths and help every child enter adulthood vibrant and ready to learn.',
    definitions: [
      { term: 'Antenatal Care (ANC)', meaning: 'Regular skilled medical checkups throughout pregnancy monitoring blood pressure, blood haemoglobin, foetal growth, malaria prevention, and emergency birth readiness.' },
      { term: 'Skilled Birth Attendant (SBA)', meaning: 'Accredited midwife, nurse, or doctor trained to manage normal deliveries cleanly and stabilize sudden haemorrhage or obstructed labour swiftly.' },
      { term: 'Exclusive Breastfeeding (EBF)', meaning: 'Feeding a newborn **ONLY breastmilk**—with zero extra plain water, pap, or formula—from birth through **6 full months** of life.' },
      { term: 'GOBI-FFF Child Survival Strategy', meaning: 'UNICEF/WHO pillars: **G**rowth monitoring, **O**ral rehydration, **B**reastfeeding, **I**mmunization, **F**ood security/supplementation, **F**emale education, **F**amily spacing.' },
      { term: 'Exclusive School Health Appraisal', meaning: 'Periodic nursing checks in school measuring height/weight charts, Snellen vision, hearing, teeth, and skin to remove hidden barriers to learning.' },
    ],
    formulas: [
      { label: '0–6 Month Gold Feeding Standard', expression: 'Breastmilk ONLY (Even in Hot Harmattan Weather! No Water Needed!)  =  88% Water + Living Antibodies!', notes: 'Giving unboiled plain water to a 2-month baby triggers diarrhoea and cuts milk supply!' },
      { label: 'Safe Birth Spacing Benefit', expression: '≥ 24 Months Between Deliveries  →  Rebuilds Maternal Iron Stores  +  Halves Infant Mortality', notes: 'Spaced pregnancies give mothers time to heal fully before raising another newborn!' },
    ],
    sections: [
      {
        heading: 'Safe Motherhood: Antenatal Clinics, Danger Signs & Nutrition',
        paragraphs: [
          'Most maternal deaths arise from preventable emergencies: severe **postpartum bleeding**, **eclampsia** (untreated pregnancy high blood pressure), obstructed labour, unsafe abortions, and severe infection. Routine **ANC clinics** catch rising blood pressure and anaemia early, administer **Tetanus-Diphtheria** protection and **malaria intermittent preventive treatment (IPTp)**, provide iron-folate tablets, and ensure **skilled hospital delivery** within safe reach of blood transfusion or emergency Caesarean care.',
          'Any pregnant mother showing **severe sudden headache, blurred vision, swollen hands/face, vaginal bleeding, high fever, or reduced baby kicks** must reach hospital **immediately**—never wait at home!',
        ],
      },
      {
        heading: 'Early Child Survival (GOBI-FFF) & School-Age Health Screening',
        paragraphs: [
          'Within the first hour of life, skin-to-skin warmth and golden yellowish **colostrum** transfer concentrated antibodies protecting newborns before clinic shots start. After **6 months of exclusive breastfeeding**, safe mashed protein-rich complementary foods (beans, egg yolk, fish, mashed pawpaw, enriched pap) join continued nursing up to 2 years! Monthly weight plotting on the **Road-to-Health growth card** catches stunting early.',
          'Once children start school, the **School Health Programme** bridges home and clinic: clean VIP toilets with soap taps, deworming tablets, **Snellen eye charts**, ear screening, healthy canteen hygiene, and supportive first-aid sickbays keep children thriving academically!',
        ],
      },
    ],
    typesList: [
      { name: 'Colostrum (First Milk)', description: 'Thick yellowish antibodies-rich breastmilk produced in the first 2–4 days after birth.', example: 'Acts as the newborn’s very first natural “immunization” shot!' },
      { name: 'Postnatal Care (PNC)', description: 'Critical checks for mother and baby at Day 1, Day 3, Week 1, and Week 6 after delivery.', example: 'Spotting neonatal jaundice, umbilical cord infection, or maternal infection early.' },
      { name: 'School Health Screening', description: 'Routine non-invasive height, vision, dental, and hearing inspections on campus.', example: 'Snellen eye test finding short-sightedness so a quiet student receives glasses.' },
    ],
    characteristics: [
      'Breastmilk already contains ~88% pure sterile water—healthy babies under 6 months need ZERO plain water.',
      'Educating girls (**Female Education**) dramatically drops infant mortality rates across generations.',
      'Treating umbilical cords cleanly (chlorhexidine gel/dry clean care—NEVER cow dung!) stops neonatal tetanus.',
      'Healthy school canteens screen food handlers routinely for typhoid and skin infections.',
    ],
    advantages: [
      'Exclusive breastfeeding cuts newborn diarrhoea and respiratory deaths sharply while saving families cash.',
      'Regular ANC reduces devastating maternal obstetric complications and premature low-birth-weight babies.',
      'Routine school health checks catch vision/hearing issues before bright children get unfairly labelled “dull.”',
    ],
    disadvantages: [
      'Delivering at home with untrained attendants delays emergency bleeding or obstructed-labour rescue.',
      'Mixing unhygienic plastic feeding bottles with impure tap water triggers fatal infant diarrhoea.',
      'Lack of menstrual hygiene pads and private school toilets forces teenage girls to skip classes monthly.',
    ],
    table: {
      title: 'Lifespan Care: Maternal, Infant & School Health Milestones',
      headers: ['Stage', 'Essential Health Service', 'Lives Saved / Key Outcome'],
      rows: [
        ['Pregnancy (ANC)', 'BP checks, iron/folate, IPTp malaria guard, HIV/HBV screening', 'Stops eclampsia, maternal anaemia, and mother-to-child transmission'],
        ['Delivery & Week 1', 'Skilled Birth Attendant, clean cord care, early skin-to-skin + colostrum', 'Stops birth haemorrhage, asphyxia, and neonatal sepsis/tetanus'],
        ['0–6 Months', 'Exclusive breastfeeding ONLY + routine vaccines (Birth–14w)', 'Prevents deadly infant diarrhoea & builds early immunity'],
        ['6–59 Months', 'Enriched weaning foods, Road-to-Health growth card, Vitamin A, ORS', 'Halts malnutrition/kwashiorkor & catches growth faltering'],
        ['School Age (6–18)', 'Snellen vision/hearing checks, clean VIP toilets, hygiene & mental care', 'Lifts school attendance, adolescent equity & exam focus'],
      ],
    },
    diagram: {
      title: 'UNICEF GOBI-FFF Child Survival Umbrella',
      ascii:
        '      ┌────────── G (Growth Chart) · O (ORS) · B (Breastmilk 6m) · I (Immunize) ─────────┐\n' +
        '      │     +  F (Food Security) · F (Female Education) · F (Family Spacing)         │\n' +
        '      └──────────────────────────────▼───────────────────────────────────────────────┘\n' +
        '                       HEALTHY, WELL-NOURISHED, SCHOOL-READY CHILD!',
      description: 'Integrated seven-pillar shield protecting children from birth through primary school entry.',
    },
    workedExamples: [
      {
        problem: 'During hot dry season, a grandmother insists on feeding plain borehole water with a spoon to her 6-week-old grandson between breastfeeds. Explain gently why Exclusive Breastfeeding is safer.',
        steps: [
          'Breastmilk is ~88% pure sterile water balanced naturally for newborn kidneys.',
          'Adding plain unsterile water introduces diarrhoeal germs AND fills the tiny stomach, reducing nutritious milk suckling and mother’s milk production.',
        ],
        answer: 'Breastmilk hydrates completely even in intense heat; feed on demand exclusively without water for the first 6 full months.',
      },
      {
        problem: 'An 11-year-old boy sits at the back of class, squints continuously, copies board notes wrongly, and develops afternoon headaches. Which simple school health check addresses this?',
        steps: [
          'Afternoon headaches plus squint errors point strongly toward uncorrected refractive myopia (short-sightedness), not laziness.',
          'A 2-minute school nurse **Snellen eye chart screening** identifies visual loss early for prescription glasses and front-row seating.',
        ],
        answer: 'Perform a Snellen visual acuity check at the school sickbay and refer to an optometrist for spectacles.',
      },
    ],
    keyPoints: [
      'Skilled antenatal care and hospital births prevent deadly maternal bleeding, eclampsia, and sepsis.',
      'Exclusive breastfeeding for 6 full months requires zero extra water—milk provides hydration plus living antibodies.',
      'Road-to-Health growth charts catch childhood undernutrition long before visible kwashiorkor.',
      'GOBI-FFF highlights how clean girls’ education and healthy child spacing lift community survival.',
      'School health services screen vision, hearing, teeth, and sanitation to guard learning equity.',
    ],
    topicSummary: 'Maternal clinics, skilled births, exclusive 6-month breastfeeding, GOBI-FFF child survival tools, and campus screening programmes protect mothers and help every child thrive physically and academically.',
    practiceQuestions: [
      { question: 'Name every letter in the child survival acronym GOBI-FFF.', answer: 'Growth monitoring, Oral rehydration, Breastfeeding, Immunization, Food supplementation, Female education, Family spacing.', explanation: 'Combined clinical and social strategies halve child deaths rapidly.' },
      { question: 'Why is yellowish colostrum milk during the first 3 days after birth invaluable?', answer: 'It concentrates antibodies, white blood cells, and Vitamin A acting as the newborn’s first natural immune shield.', explanation: 'Never discard colostrum—feed within the first hour of life!' },
      { question: 'List four pregnancy danger signs demanding urgent hospital care.', answer: 'Vaginal bleeding, severe headache/blurred vision, swollen face/hands, high fever, or absent foetal movement.', explanation: 'Prompt emergency triage prevents maternal and foetal loss.' },
      { question: 'Why do experts recommend at least 24 months spacing between births?', answer: 'It lets mothers replenish depleted iron/calcium stores and gives toddlers full undivided nutrition and care.', explanation: 'Closely spaced births raise maternal anaemia and infant mortality.' },
      { question: 'Name three core components checked during School Health medical screening.', answer: 'Visual acuity (Snellen chart), hearing/ears, dental hygiene, height/weight growth, and immunization records.', explanation: 'Early detection eliminates silent physical obstacles to learning.' },
      { question: 'What traditional error on umbilical stumps causes fatal neonatal tetanus?', answer: 'Applying cow dung, mud, ash, or herbs instead of clean chlorhexidine/dry cord care.', explanation: 'Clostridium tetani spores thrive in soil and animal dung.' },
    ],
  },
  {
    id: 'sss-health-ed-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'Third Term',
    order: 21,
    title: 'Consumer Health & Quackery Risks',
    summary: 'Consumer Rights in Healthcare, Reading Drug/Food Labels, Regulatory Agencies (NAFDAC, SON, FCCPC), Health Frauds & Spotting Quacks Safely.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Step onto a crowded commercial bus and someone immediately offers an unmarked brown liquid guaranteed to “cure diabetes, kidney failure, arthritis, and poor eyesight in three days”! **Consumer Health** trains citizens to read **NAFDAC numbers**, check **expiry dates**, reject dangerous **quacks and counterfeit pills**, and demand honest value whenever buying medicines, cosmetics, or packaged foods.',
    definitions: [
      { term: 'Consumer Health', meaning: 'Informed selection, evaluation, and safe use of health products, foods, cosmetics, medications, and clinical services based on sound scientific facts.' },
      { term: 'Quackery', meaning: 'Fraudulent promotion of unproven medical gadgets, miracle tonics, or uncertified procedures—or practising medicine/surgery without accredited training and valid license.' },
      { term: 'Counterfeit / Fake Drugs', meaning: 'Deceptively packaged medicines containing zero active ingredient, wrong dosage, chalk, or toxic contaminants—threatening fatal treatment failure or poisoning.' },
      { term: 'NAFDAC (National Agency for Food and Drug Administration and Control)', meaning: 'Nigerian federal regulator verifying the safety, quality, registration, and truthful labelling of packaged foods, bottled water, medicines, cosmetics, and medical devices.' },
      { term: 'FCCPC & SON', meaning: 'Federal Competition and Consumer Protection Commission (defending buyers from scams/unsafe goods) and Standards Organisation of Nigeria (setting product safety benchmarks).' },
    ],
    formulas: [
      { label: '5-Second Safe Medicine Check', expression: 'Intact Tamper Seal  +  Valid NAFDAC Reg. No.  +  Unexpired Date  +  Verified Licensed Pharmacy', notes: 'Never swallow loose unlabelled tablets poured from unsealed plastic bags by bus hawkers!' },
      { label: 'Spot the Classic Quack Red Flag', expression: '"Secret Ancient Formula"  +  "Cures ALL Diseases 100% Overnight"  +  "Hospitals Hide This!"  =  RUN AWAY!', notes: 'Genuine science invites clinical peer testing—only fraud hides behind miracle all-in-one promises!' },
    ],
    sections: [
      {
        heading: 'How to Evaluate Food & Drug Labels & Spot Quackery',
        paragraphs: [
          'Wise consumers inspect every packaged item BEFORE paying: check the **Ingredient List** (ingredients appear from highest weight to lowest—if “sugar” leads a breakfast cereal, skip it!), **Batch Number & Expiry Date** (NEVER accept faded or rubbed-out dates), **Storage Instructions** (insulin and eye drops spoil outside prescribed cool limits), and an authentic **NAFDAC Registration Number** (verify suspicious antimalarials via SMS scratch-PIN codes where fitted!).',
          '**Health quacks** rely on dramatic bus testimonials, fear-mongering (“doctors just want your money”), and impossible one-bottle claims curing cancer, HIV, fibroids, and baldness simultaneously. Beyond wasting scarce family money, dangerous quack mixtures often secretly spike herbal bitters with harsh unregistered **steroids**, heavy metals (lead/mercury), or kidney-destroying painkillers!',
        ],
      },
      {
        heading: 'Consumer Rights & Nigeria’s Regulatory Protections',
        paragraphs: [
          'Every Nigerian consumer holds clear legal rights: the **Right to Safety** (unadulterated food/drugs), **Right to Honest Information** (clear side-effect leaflets and truthful nutrition labels), **Right to Choose** freely without coercion, and **Right to Redress** when harmed by defective goods!',
          'When consumers spot bulging rusted canned fish, bleached skin creams containing banned hydroquinone/mercury, expired supermarket drinks, or fake drugs, reporting straight to **NAFDAC**, **SON**, or **FCCPC** protects entire neighbourhoods—not just one buyer!',
        ],
      },
    ],
    typesList: [
      { name: 'Drug & Food Quackery', description: 'Unregistered “cure-all” potions, fake slimming teas, or chalk counterfeits sold on street buses.', example: 'Unlabelled brown root tonic claiming to cure diabetes and HIV in 7 days.' },
      { name: 'Medical / Cosmetic Fraud', description: 'Unlicensed backyard clinics performing dangerous surgeries or selling toxic mercury bleaching creams.', example: 'Illegal abortion dens or hydroquinone-spiked creams destroying skin pigmentation.' },
      { name: 'Gadget & Testimonial Scams', description: 'Magnetic bracelets or “energy pendants” promising to heal arthritis via dramatic paid testimonies.', example: 'Fake detox foot-baths turning rusty water brown via simple salt electrolysis!' },
    ],
    characteristics: [
      'Genuine licensed clinicians display verifiable credentials (MDCN, NMCN, PCN) and NEVER guarantee 100% miracle cures.',
      'Skin-bleaching mercury/steroid creams cause irreversible kidney injury, stretch marks, and thin fragile skin.',
      'Checking SMS Mobile Authentication Service (MAS) scratch codes defeats fake antimalarials instantly.',
      'Nutrition panels expose hidden excessive sodium, trans fats, and added syrups in processed snacks.',
    ],
    advantages: [
      'Protects families from toxic poisoning, organ damage, and lethal counterfeit drug failures.',
      'Saves household cash wasted on useless quack pills and misleading beauty gadgets.',
      'Consumer complaints drive crooked distributors out of local markets via NAFDAC raids.',
    ],
    disadvantages: [
      'Delayed hospital visits caused by weeks spent drinking quack cures let treatable cancers turn terminal.',
      'Open-sun pavement drug hawking degrades real antibiotics even if originally genuine.',
      'Ignorance of SMS authentication lets deadly fake cough syrups circulate unchecked.',
    ],
    table: {
      title: 'Evidence-Based Medicine vs. Quackery Warning Flags',
      headers: ['Feature', 'Genuine Evidence-Based Care', 'Quackery / Consumer Fraud'],
      rows: [
        ['Claims', 'Specific clear indication + known side effects listed', 'Secret miracle claiming to cure 15 unrelated illnesses'],
        ['Regulation', 'Valid NAFDAC Reg No., pharmacist license, sealed box', 'Unlabelled bottles, faded dates, street hawker bags'],
        ['Proof', 'Controlled clinical trials + diagnostic lab tests', 'Anonymous loud bus stories & paid social ads'],
        ['Cost Risk', 'Transparent fee + real health outcome', 'Cheap lure turning into costly kidney/liver hospital bills'],
      ],
    },
    diagram: {
      title: 'Four-Step Safe Consumer Shield',
      ascii:
        '  1. INSPECT LABEL (NAFDAC No., Batch, Unexpired Date, Ingredients)\n' +
        '          │\n' +
        '  2. VERIFY SOURCE (Registered Pharmacy / Accredited Clinic ONLY)\n' +
        '          │\n' +
        '  3. REJECT ALL-CURE HYPE (Verify via Doctor, Never Street Bus Hawkers!)\n' +
        '          │\n' +
        '  4. REPORT FAULTS ──▶ NAFDAC / FCCPC / SON to Shield Your Town!',
      description: 'Daily buyer checklist protecting households from adulterated foods, counterfeit drugs, and unlicensed quacks.',
    },
    workedExamples: [
      {
        problem: 'At a motor park, a seller pours green tablets from an unlabelled plastic jar into old newspaper and promises they cure stubborn typhoid overnight for ₦300. List four reasons to refuse immediately.',
        steps: [
          '1. Zero NAFDAC number, batch code, active ingredient list, or expiry date.',
          '2. Unhygienic open jar exposed to sun heat degrades medication potency.',
          '3. Real typhoid requires lab assessment and a full prescribed antibiotic course—never an overnight miracle.',
          '4. Risk of toxic counterfeit chalk or kidney-damaging adulterants.',
        ],
        answer: 'Refuse completely; buy only sealed, registered, unexpired drugs from a licensed pharmacy after medical diagnosis.',
      },
      {
        problem: 'A skincare shop recommends an unlabelled fast-whitening cream that clears pimples within 48 hours and fades knuckles brightly. Why is this a classic consumer health trap?',
        steps: [
          'Ultra-fast bleaching creams illegally pack high-potency steroids, mercury, or hydroquinone.',
          'Long-term use thins skin irreversibly, worsens dark rebound patches (ochronosis), triggers fungal blooms, and poisons kidneys.',
        ],
        answer: 'Likely contains toxic illegal steroids/mercury; stick to NAFDAC-registered gentle sun-protective skincare.',
      },
    ],
    keyPoints: [
      'Always verify NAFDAC numbers, tamper seals, intact batch codes, and valid expiry dates.',
      'Reject street bus drugs, “secret miracle” multi-disease cures, and anonymous testimonial ads.',
      'Sun-baked pavement storage ruins even genuine antibiotics and eye drops.',
      'Consumers possess enforceable rights to product safety, honest labels, choice, and redress via NAFDAC/FCCPC/SON.',
      'Early referral to accredited doctors saves lives that quackery delays fatally.',
    ],
    topicSummary: 'Consumer health vigilance—inspecting labels and expiry dates, buying from licensed outlets, recognizing quack red flags, and reporting violations to NAFDAC, SON, and FCCPC—protects wallets, organs, and lives.',
    practiceQuestions: [
      { question: 'Define quackery and give two examples common in communities.', answer: 'Promoting unproven remedies or practising medicine without valid training/license; e.g., unlabelled bus “cure-all” bitters and unlicensed injection hawkers.', explanation: 'Quacks trade real safety for quick cash.' },
      { question: 'List four vital items to inspect on a packaged food or medicine label before buying.', answer: 'NAFDAC registration number, expiry date, intact tamper seal, and ingredient/dosage list.', explanation: 'Missing or altered dates indicate tampering or spoilage.' },
      { question: 'State the full names of NAFDAC, SON, and FCCPC.', answer: 'National Agency for Food and Drug Administration and Control; Standards Organisation of Nigeria; Federal Competition and Consumer Protection Commission.', explanation: 'Together they protect buyers from unsafe goods and deceit.' },
      { question: 'Why is buying blister-packed medicines from sunny open wheelbarrows hazardous even if the brand looks genuine?', answer: 'High heat and UV sunlight break down active drug molecules into useless or toxic breakdown products.', explanation: 'Registered pharmacies protect stock in cool, shaded shelves.' },
      { question: 'Name two dangerous illegal chemicals commonly slipped into counterfeit skin-lightening creams.', answer: 'Mercury salts, excessive hydroquinone, or strong unprescribed corticosteroids.', explanation: 'They cause permanent skin scarring and systemic kidney harm.' },
      { question: 'Why do quacks frequently boast “hospitals do not want you to know this secret”?', answer: 'To build paranoia against real diagnostic testing so victims keep paying without demanding scientific proof.', explanation: 'Real medical science publishes findings openly for verification.' },
    ],
  },
  {
    id: 'sss-health-ed-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'Third Term',
    order: 22,
    title: 'Occupational & Industrial Safety',
    summary: 'Workplace Hazard Classes (Physical, Chemical, Biological, Ergonomic, Psychosocial), Hierarchy of Controls, PPE & Safe Agricultural/Factory Practices.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Whether welding steel gates, spraying cocoa pesticides, typing eight hours at a bank desk, or nursing patients inside a busy ward, every occupation carries distinct hazards! **Occupational Health & Safety** designs workplaces around human safety—replacing guesswork and risky shortcuts with engineering guards, safe ventilation, and reliable **Personal Protective Equipment (PPE)**.',
    definitions: [
      { term: 'Occupational Health', meaning: 'Multidisciplinary field preventing work-related illnesses and injuries while adapting jobs safely to fit physical and mental human capabilities.' },
      { term: 'Occupational Hazard', meaning: 'Any workplace source, substance, posture, or practice capable of causing physical trauma, organ poisoning, hearing loss, or chronic stress.' },
      { term: 'PPE (Personal Protective Equipment)', meaning: 'Specialized protective gear worn by workers—helmets, goggles, ear defenders, N95 respirators, chemical gloves, steel-toe boots—as the LAST line of defense when engineering controls cannot remove hazards fully.' },
      { term: 'Hierarchy of Hazard Controls', meaning: 'Five-tier safety ranking from strongest to weakest: **1. Elimination → 2. Substitution → 3. Engineering Controls → 4. Administrative Controls → 5. PPE**.' },
      { term: 'Material Safety Data Sheet (MSDS / SDS)', meaning: 'Standardized safety sheet accompanying industrial chemicals detailing toxicity, safe storage, spill cleanup, and exact emergency first aid.' },
    ],
    formulas: [
      { label: 'Hierarchy of Controls (Top = Best!)', expression: 'Eliminate  >  Substitute  >  Engineering Guard / Vent  >  Administrative Rotation  >  PPE Gear', notes: 'NEVER slap cheap goggles onto workers and ignore installing exhaust fans—fix the factory machine first!' },
      { label: 'Noise Hearing-Loss Danger Zone', expression: 'Continuous Workplace Noise ≥ 85 dBA (8-Hour Shift)  →  Permanent Inner-Ear Hair Cell Death!', notes: 'Once tiny cochlear hair cells snap, hearing loss NEVER grows back—wear ear defenders around mills & generators!' },
    ],
    sections: [
      {
        heading: 'Five Categories of Workplace Hazards Across Farms, Offices & Factories',
        paragraphs: [
          'Industrial and everyday jobs expose workers to five hazard families: **1. Physical hazards** (unguarded saw blades, loud factory noise above **85 dBA**, welding UV flash, heat stress, wet slippery floors); **2. Chemical hazards** (farm organophosphate pesticides, spray-paint solvents, asbestos insulation, cement dust); **3. Biological hazards** (hospital needle-sticks, slaughterhouse anthrax/brucellosis, sewage bacteria); **4. Ergonomic hazards** (slouched computer chairs, repetitive wrist typing, heavy warehouse sacks); and **5. Psychosocial hazards** (harassment, exhaustion from double night shifts, burnout).',
          'In Nigeria’s large agricultural and informal artisan sectors, simple omissions—such as spraying herbicides upwind without masks or grinding granite barefoot without dust respirators (**silicosis**)—cause preventable disability decades early.',
        ],
      },
      {
        heading: 'Applying Engineering Safeguards, Safe Signage & Emergency Drills',
        paragraphs: [
          'Safety works best **before** anyone reaches for gloves: enclosing loud diesel engines behind acoustic walls (**Engineering Control**), swapping toxic benzene glue for water-based glue (**Substitution**), rotating noisy mill shifts (**Administrative Control**), locking out power breakers before repairing machines (**Lockout-Tagout**), and pairing these with crisp **PPE**—welding visors, waterproof aprons, chemical respirators, and steel-toe safety boots!',
          'Accessible workplace eye-wash stations, ABC fire extinguishers, clearly marked green fire exits, and clean safety-data sheets transform workplaces from accident traps into proud, productive teams.',
        ],
      },
    ],
    typesList: [
      { name: 'Physical & Mechanical Hazards', description: 'Moving belts, unguarded saws, noise >85 dBA, high voltage, extreme heat.', example: 'Rice-mill operator wearing ear muffs and fixed belt cages.' },
      { name: 'Chemical & Dust Hazards', description: 'Inhaled fumes, corrosive acids, pesticides, quarry silica dust.', example: 'Spraying farm crops downwind wearing mask + waterproof gloves + overalls.' },
      { name: 'Ergonomic & Biological Hazards', description: 'Repetitive awkward strain or exposure to blood, needles, and zoonotic germs.', example: 'Adjustable lab stools and hospital sharps boxes protecting nurses.' },
    ],
    characteristics: [
      'PPE stands at the BOTTOM of the Hierarchy of Controls—engineering fixes come first!',
      'Noise-induced deafness creeps silently without sharp pain until conversations sound muffled forever.',
      'Welding “arc eye” burns corneas via intense invisible UV rays whenever dark UV filters are skipped.',
      'Never eat lunch or smoke with unwashed pesticide-stained hands in farm sheds.',
    ],
    advantages: [
      'Slashes costly amputations, eye blindness, asthma, and chemical poisonings.',
      'Boosts worker morale, speed, and factory retention while preventing lawsuits.',
      'Simple safety guards protect inexperienced apprentices on day one.',
    ],
    disadvantages: [
      'Buying cheap oversized PPE that feels suffocating tempts workers to pull it off mid-shift.',
      'Informal roadside welders and panel-beaters rarely inspect electrical cables or fire extinguishers.',
      'Ignoring ergonomic desk strain creates expensive chronic carpal-tunnel and back claims.',
    ],
    table: {
      title: 'Workplace Hazards, Resulting Illnesses & Targeted Controls',
      headers: ['Hazard Class', 'Example Occupation / Risk', 'Health Harm', 'Priority Control'],
      rows: [
        ['Physical', 'Grinding mill / welder (>90 dBA, UV)', 'Permanent deafness, “arc eye” burns', 'Acoustic enclosures, dark UV visor, ear muffs'],
        ['Chemical', 'Spraying organophosphate pesticide', 'Nerve poisoning, skin/lung burns', 'Substitute safer bio-pest, spray downwind, respirator + gloves'],
        ['Biological', 'Lab phlebotomist / abattoir worker', 'HBV, HIV, Anthrax, Brucellosis', 'Vaccination, sharps boxes, heavy boots & aprons'],
        ['Ergonomic', 'Data typist / brick carrier', 'Carpal tunnel, lumbar disc tear', 'Adjustable chair, frequent pauses, bent-knee trolley use'],
        ['Psychosocial', 'Overworked shift nurse / clerk', 'Burnout, high blood pressure, errors', 'Fair shift breaks, respectful anti-bullying policy'],
      ],
    },
    diagram: {
      title: 'Inverted Pyramid: Hierarchy of Hazard Controls',
      ascii:
        '  [MOST EFFECTIVE]   1. ELIMINATION  (Remove hazard completely!)\n' +
        '                     2. SUBSTITUTION (Swap toxic chemical for safe one)\n' +
        '                     3. ENGINEERING  (Machine guards, exhaust hoods)\n' +
        '                     4. ADMIN RULES  (Shift rotation, Lockout-Tagout)\n' +
        '  [LAST RESORT!]     5. PPE GEAR     (Helmets, Goggles, Ear Muffs, Gloves)',
      description: 'Five-level inverted hierarchy proving structural elimination and engineering guards outrank PPE alone.',
    },
    workedExamples: [
      {
        problem: 'Quarry stone-crushers breathe clouds of fine white granite dust daily without respirators and suffer hacking coughs after 5 years. Name the lung disease and list two controls HIGHER than dust masks.',
        steps: [
          'Crystalline silica dust scars alveoli permanently, causing **Silicosis** (plus heightened TB risk!).',
          'Engineering control above PPE: wet-drilling water sprays to trap dust before it floats, plus enclosed dust-extractor hoods.',
          'Administrative/PPE complement: shorter rotation shifts + snug certified N95/P100 dust respirators.',
        ],
        answer: 'Silicosis; deploy wet-suppression sprays and exhaust extractor hoods (Engineering) alongside certified N95/P100 respirators.',
      },
      {
        problem: 'A farmer prepares to spray insecticide on windy morning rows while barefoot in shorts. Identify three errors and correct the protocol.',
        steps: [
          'Error 1: Bare skin/feet absorb toxic pesticide directly.',
          'Error 2: Spraying in high wind blows mist straight back onto his face.',
          'Correct: Wait for calm morning breeze, wear long coveralls, rubber boots, chemical gloves, goggles, and respirator, walk upwind, and wash clothes separately afterward.',
        ],
        answer: 'Never spray barefoot or into wind; wear full waterproof PPE, spray only in calm air walking carefully away from mist, and bathe thoroughly after work.',
      },
    ],
    keyPoints: [
      'Workplace hazards fall into Physical, Chemical, Biological, Ergonomic, and Psychosocial classes.',
      'Always prioritize Elimination, Substitution, and Engineering guards ahead of relying solely on PPE.',
      'Continuous factory noise above 85 dBA destroys permanent inner-ear hearing cells silently.',
      'Safe farming requires full waterproof PPE, calm winds, and separate pesticide laundry.',
      'Visible SDS sheets, emergency eye-washes, and clear fire exits prevent minor accidents turning fatal.',
    ],
    topicSummary: 'Occupational safety protects workers across farms, factories, hospitals, and offices by eliminating hazards at source, engineering safe ventilation and machine guards, enforcing fair shifts, and equipping proper PPE.',
    practiceQuestions: [
      { question: 'List the five tiers of the Hierarchy of Hazard Controls from strongest to weakest.', answer: 'Elimination, Substitution, Engineering Controls, Administrative Controls, PPE.', explanation: 'Removing the hazard beats relying solely on individual compliance.' },
      { question: 'Why is PPE classified as the LAST line of defense rather than the first?', answer: 'If goggles fog, gloves tear, or workers forget masks, the full hazard strikes immediately.', explanation: 'Machine guards and exhaust hoods protect automatically.' },
      { question: 'Name the five main categories of occupational hazards with one example each.', answer: 'Physical (loud noise), Chemical (pesticide mist), Biological (needle-stick), Ergonomic (poor desk height), Psychosocial (shift burnout).', explanation: 'Every workplace exhibits a mix of these five.' },
      { question: 'What incurable chronic lung condition affects unprotected quarry or sand-blasting workers?', answer: 'Silicosis (scarring from inhaled silica dust).', explanation: 'Wet suppression + extraction + P100 respirators prevent it.' },
      { question: 'Give the daily noise threshold above which ear protection becomes essential.', answer: '85 dBA over an 8-hour work shift.', explanation: 'Above 85 dBA, sensory cochlear hair cells suffer progressive irreversible death.' },
      { question: 'What is a Material Safety Data Sheet (SDS) used for?', answer: 'Providing chemical toxicity facts, safe storage limits, spill cleanup, and emergency first aid instructions.', explanation: 'Every workshop storing solvents or acids should display them.' },
    ],
  },
  {
    id: 'sss-health-ed-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'Third Term',
    order: 23,
    title: 'Primary Health Care in Nigeria',
    summary: 'Alma-Ata Declaration, Three-Tier Nigerian Health System (PHC, Secondary, Tertiary), Eight+ Essential PHC Elements, CHWs & Health Insurance (NHIA).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Must a mother trek 60 kilometres to a federal teaching hospital merely for polio drops, malaria RDT, or dehydration salts? Never! Built around the global **1978 Alma-Ata Declaration**, Nigeria’s **Primary Health Care (PHC)** system anchors essential, affordable medical care right inside every local ward—freeing big teaching hospitals to handle complex heart surgeries and intensive emergencies!',
    definitions: [
      { term: 'Primary Health Care (PHC)', meaning: 'Essential, scientifically sound, socially acceptable healthcare made universally accessible to individuals and families in their community at a cost the community and country can afford.' },
      { term: 'Alma-Ata Declaration (1978)', meaning: 'Historic WHO/UNICEF global pact declaring Primary Health Care the key path toward “Health for All” based on equity, prevention, and community participation.' },
      { term: 'Three-Tier Referral System', meaning: 'Organized ladder connecting local **Primary Care (PHCs/dispensaries)** → **Secondary Care (General Hospitals)** → **Tertiary Care (Teaching Hospitals & Federal Medical Centres)**.' },
      { term: 'Community Health Workers (CHEWs / JCHEWs)', meaning: 'Frontline trained health personnel delivering vaccines, antenatal screening, wound dressing, ORT corners, and health talks inside rural PHCs and villages.' },
      { term: 'NHIA (National Health Insurance Authority)', meaning: 'Nigerian federal agency pooling insurance funds (replacing older NHIS) so families avoid catastrophic out-of-pocket hospital bills during illness.' },
    ],
    formulas: [
      { label: 'Classic 8+ Pillars of Primary Health Care', expression: 'Health Ed + Nutrition + Safe Water/Sanitation + MCH/Family Planning + Immunization + Endemic Control + Minor Injury Care + Essential Drugs (+ Mental/Dental)', notes: 'Nigeria expanded Alma-Ata’s 8 elements specifically to add Mental Health & Primary Eye/Dental Care!' },
      { label: 'Proper Two-Way Referral Flow', expression: 'Ward PHC (Screen & Stabilize)  ──▶  General Hospital (Surgery/Inpatient)  ──▶  Teaching Hospital (Sub-Specialist)', notes: 'Jumping straight to Teaching Hospitals for minor malaria clogs trauma rooms and drains specialist time!' },
    ],
    sections: [
      {
        heading: 'How Nigeria’s Three-Tier Health System & PHC Under One Roof Work',
        paragraphs: [
          'Nigeria structures healthcare across three cooperative tiers aligned with government levels: **1. Primary Tier (Local Government Areas + NPHCDA)** operates Ward Primary Health Centres delivering daily immunizations, antenatal checkups, malaria tests, ORT, and minor wound care; **2. Secondary Tier (State Governments)** runs **General Hospitals** offering caesarean sections, blood banks, X-rays, and inpatient wards; and **3. Tertiary Tier (Federal Government)** manages **University Teaching Hospitals** (e.g., UCH Ibadan, LUTH, UNTH, ABUTH) and **Federal Medical Centres** handling neurosurgery, oncology, and specialist training.',
          'Under Nigeria’s **Primary Health Care Under One Roof (PHCUOR)** policy and **Basic Health Care Provision Fund (BHCPF)**, fragmented agencies unite under State PHC Boards so rural clinics maintain steady **Essential Drugs**, functional solar vaccine fridges, and clean delivery rooms!',
        ],
      },
      {
        heading: 'Community Participation, Essential Drugs & Health Insurance (NHIA)',
        paragraphs: [
          'True PHC is NEVER a passive handout! **Ward Development Committees (WDCs)**—elected local elders, women leaders, youths, and teachers—help guard clinic boreholes, rally mothers for measles campaigns, and audit transparency alongside **CHEWs**.',
          'Meanwhile, paying hospital cash out-of-pocket during emergencies pushes millions into poverty every year; expanding prepaid risk-pooling through the **NHIA** and **State Health Insurance Schemes** lets healthy and sick citizens share healthcare costs smoothly.',
        ],
      },
    ],
    typesList: [
      { name: 'Primary Tier (Ward PHCs)', description: 'Closest clinic to homes: prevention, maternal/child checks, basic cures, referrals.', example: 'Community Primary Health Centre led by trained CHEWs & midwives.' },
      { name: 'Secondary Tier (General Hospitals)', description: 'District referral hubs with surgery, emergency labs, maternity C-sections, and general wards.', example: 'State General Hospital handling obstructed labour referred from a PHC.' },
      { name: 'Tertiary Tier (Teaching / Specialist)', description: 'Highest complex research, dialysis, cancer, cardiology, and specialist doctor training.', example: 'University College Hospital (UCH) or National Eye/Orthopaedic Hospital.' },
    ],
    characteristics: [
      'PHC emphasizes prevention, community ownership, and appropriate affordable technology over flashy gadgets.',
      'Intersectoral action links health directly with safe water ministries, agriculture, and girls’ schools.',
      'Essential Drugs Lists focus budgets on proven life-saving generic medicines rather than costly brands.',
      'Two-way referral slips guide patients up to specialists AND smoothly back to local PHCs for follow-up!',
    ],
    advantages: [
      'Saves pregnant mothers and children early within walking/short-trip distance of home.',
      'Keeps minor fevers out of overloaded federal teaching hospital emergency rooms.',
      'Prepaid NHIA insurance shields families from selling farmland to pay sudden hospital bills.',
    ],
    disadvantages: [
      'Neglected rural PHCs lacking 24-hour staff, power, or water force families back toward risky quacks.',
      'Low public awareness bypasses PHCs straight to overburdened tertiary clinics (“self-referral”).',
      'Poor road transport delays timely emergency transfer from remote PHCs to General Hospitals.',
    ],
    table: {
      title: 'Nigeria’s Three-Tier Health Delivery Pyramid',
      headers: ['Tier', 'Government Anchor', 'Example Facilities', 'Core Scope of Care'],
      rows: [
        ['Primary', 'LGA + State PHC Board + NPHCDA', 'Health Posts, Ward PHCs', 'Vaccines, ANC, ORT, malaria RDT, sanitation talks, normal births'],
        ['Secondary', 'State Ministry of Health', 'State General Hospitals', 'Emergency C-sections, blood transfusion, X-ray, medical wards'],
        ['Tertiary', 'Federal Ministry of Health', 'Teaching Hospitals, FMCs, Specialist Centres', 'Cancer therapy, heart/brain surgery, ICU, doctor/nurse training'],
      ],
    },
    diagram: {
      title: 'Three-Tier Health Care & Referral Pyramid',
      ascii:
        '                 /\\       TERTIARY (Teaching Hospitals / FMCs — Specialist Care)\n' +
        '                /  \\      ▲ Complex referrals up │ Stable follow-up down ▼\n' +
        '               /────\\     SECONDARY (State General Hospitals — Surgery / Labs)\n' +
        '              /      \\    ▲ Emergency referrals up\n' +
        '             /────────\\   PRIMARY (Ward PHCs, CHEWs, Prevention, 1st Contact!)',
      description: 'Health system pyramid showing broad community PHC coverage at the base supporting selective secondary and tertiary referrals upward.',
    },
    workedExamples: [
      {
        problem: 'A pregnant woman at a remote Ward PHC begins prolonged obstructed labour needing an emergency Caesarean section. Which tier handles this safely and how should the PHC act?',
        steps: [
          'Normal PHCs handle preventive ANC and uncomplicated deliveries, NOT major surgical C-sections.',
          'The PHC midwife immediately stabilizes her (IV fluids if needed), writes a clear clinical **referral note**, notifies the nearest **Secondary State General Hospital** maternity theatre, and arranges urgent ambulance/vehicle transfer.',
        ],
        answer: 'Refer swiftly up to the Secondary Tier (State General Hospital) equipped with surgical theatre, blood bank, and obstetric doctors.',
      },
      {
        problem: 'A student asks why Federal Teaching Hospitals refuse to be turned into walk-in vaccination and runny-nose clinics. Explain using the three-tier design.',
        steps: [
          'Tertiary hospitals house expensive rare specialists, ICUs, and medical research labs.',
          'Flooding tertiary clinics with simple colds and routine baby shots wastes rare specialist hours and delays life-saving trauma surgeries—Ward PHCs handle those cleanly right near home!',
        ],
        answer: 'PHCs deliver fast local prevention and minor cures near home, keeping scarce Tertiary specialists free for life-threatening complex cases.',
      },
    ],
    keyPoints: [
      'Primary Health Care (1978 Alma-Ata) brings affordable, preventive, essential care right into neighbourhoods.',
      'Nigeria runs a three-tier ladder: Primary (PHCs) → Secondary (General Hospitals) → Tertiary (Teaching Hospitals).',
      'Essential elements span health education, nutrition, water/sanitation, MCH, vaccines, endemic control, minor care, essential drugs, plus mental/dental care.',
      'Ward Development Committees and CHEWs anchor true community ownership.',
      'NHIA health insurance protects households against sudden catastrophic medical bills.',
    ],
    topicSummary: 'Primary Health Care anchors Nigeria’s three-tier health pyramid—combining Ward PHCs, Community Health Workers, essential drugs, two-way referrals, and NHIA risk-pooling to deliver equitable health for all.',
    practiceQuestions: [
      { question: 'Define Primary Health Care according to the 1978 Alma-Ata principles.', answer: 'Essential, scientifically sound healthcare made universally accessible to families through community participation at affordable cost.', explanation: 'Focuses on equity, prevention, and local accessibility.' },
      { question: 'Name the three tiers of Nigeria’s public health system with one facility example each.', answer: 'Primary (Ward PHC), Secondary (State General Hospital), Tertiary (University Teaching Hospital / FMC).', explanation: 'Each tier matches ascending clinical complexity.' },
      { question: 'List six core elements of Primary Health Care.', answer: 'Health education, safe water/sanitation, maternal & child health, immunization, proper nutrition, endemic disease control (plus essential drugs, minor treatment, mental/dental care).', explanation: 'Preventive pillars dominate over late curative care.' },
      { question: 'Who serves as the main frontline workforce inside rural Ward PHCs?', answer: 'Community Health Extension Workers (CHEWs/JCHEWs), nurses, and midwives.', explanation: 'Specially trained to bridge villages and district hospitals.' },
      { question: 'What major financial problem does the National Health Insurance Authority (NHIA) solve?', answer: 'Prevents sudden catastrophic out-of-pocket medical bills by pooling prepaid health insurance contributions.', explanation: 'Healthy contributors subsidize care cleanly for those falling sick.' },
      { question: 'How does intersectoral collaboration strengthen PHC?', answer: 'Health partners with Water, Agriculture, Education, and Works ministries because roads, safe water, food, and girls’ literacy drive real health.', explanation: 'Hospitals alone cannot cure dirty-well cholera!' },
    ],
  },
  {
    id: 'sss-health-ed-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-health-ed',
    term: 'Third Term',
    order: 24,
    title: 'Family Life & Healthy Relationships',
    summary: 'Adolescent Puberty & Self-Respect, Healthy vs Toxic Relationships, Clear Consent, Pre-Marital Screening (Genotype/Blood Group/HIV), Parenting & Family Planning.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Adolescence bridges childhood dependence and responsible adulthood—bringing physical **puberty**, shifting emotions, intense peer dynamics, and lifelong questions about love, trust, marriage, and family! **Family Life Education** equips young people to set respectful boundaries, recognize healthy vs. manipulative relationships, understand **blood & genotype compatibility**, and plan stable, nurturing homes.',
    definitions: [
      { term: 'Family Life Education', meaning: 'Holistic instruction preparing young people for healthy human development, respectful friendships, reproductive responsibility, gender equality, and nurturing parenting.' },
      { term: 'Informed Consent', meaning: 'Clear, freely given, sober, enthusiastic agreement between capable equals—NEVER forced by blackmail, gifts, age imbalance, alcohol, or threats—that can be withdrawn at any moment.' },
      { term: 'Pre-Marital Medical Screening', meaning: 'Essential laboratory tests completed well before wedding commitments—especially **Haemoglobin Genotype (AA/AS/SS)**, **ABO & Rhesus Blood Group**, **HIV**, and **Hepatitis B**.' },
      { term: 'Rhesus Incompatibility', meaning: 'Pregnancy risk when an **Rh-negative** mother carries an **Rh-positive** foetus; timely postpartum **Anti-D injection** completely prevents maternal antibodies from harming future babies!' },
      { term: 'Family Planning / Child Spacing', meaning: 'Voluntary, informed choice of medically safe methods enabling couples to decide when to have children and space births by at least 24 months for maternal/child health.' },
    ],
    formulas: [
      { label: 'Healthy Relationship Pillars (R.E.S.P.E.C.T.)', expression: 'Mutual Respect  +  Honest Trust  +  Safe Boundaries  +  Zero Violence/Control', notes: 'Jealousy, monitoring your phone, or forcing secrets is CONTROL—never true love!' },
      { label: 'Smart Pre-Marital Compatibility Check', expression: 'Genotype (Avoid AS+AS / AS+SS surprises!)  +  Rhesus Factor Check  +  HIV/HBV Status', notes: 'Ask kindly and verify accredited lab results BEFORE emotional wedding plans lock in!' },
    ],
    sections: [
      {
        heading: 'Navigating Puberty, Healthy Boundaries & Rejecting Abuse',
        paragraphs: [
          'During **puberty**, rising hormones (testosterone in boys, oestrogen/progesterone in girls) spark growth spurts, secondary sex traits, menstruation, and deep emotional shifts. Respecting your own body includes clean menstrual hygiene (clean absorbent pads changed every 4–6 hours—never shameful!) and refusing false myths around peer sexual pressure.',
          'Healthy teenage friendships and adult courtships share equal dignity: both partners talk openly without mockery, encourage each other’s studies, accept “NO” immediately with respect, and resolve disagreements calmly. **Toxic warning flags**—checking messages suspiciously, isolating you from family, belittling your dreams, demanding risky sexual favours as “proof of love,” or hitting in anger—demand walking away promptly and telling trusted guardians!',
        ],
      },
      {
        heading: 'Pre-Marital Screening, Rhesus Care & Responsible Parenting',
        paragraphs: [
          'Modern marriage thrives on clear-eyed compassion alongside romance! Checking **Haemoglobin Genotype** prevents heartbreaking surprises when two healthy carriers (AS × AS) learn too late of 25% sickle cell risk; checking **Rhesus factor** alerts an **Rh−** mother married to an **Rh+** husband to take a simple protective **Anti-D (RhoGAM)** shot within 72 hours after birth so later pregnancies stay safe; and testing HIV/Hepatitis B empowers early care.',
          'Within marriage, responsible parenting combines emotional warmth, financial planning, non-violent discipline, equal educational support for **both sons and daughters**, and doctor-guided **birth spacing** (natural lactational amenorrhoea early on, barrier condoms, implants, pills, or IUDs) to raise thriving confident children.',
        ],
      },
    ],
    typesList: [
      { name: 'Healthy Mutual Relationship', description: 'Built on safety, honesty, shared goals, personal space, and calm respect for boundaries.', example: 'Encouraging each other’s exam preparation and respecting “No.”' },
      { name: 'Manipulative / Abusive Relationship', description: 'Marked by jealousy, financial traps, verbal put-downs, isolation, or physical/sexual coercion.', example: 'Demanding intimate photos or isolating someone from supportive parents.' },
      { name: 'Pre-Marital Health Tests', description: 'Four routine checks protecting future spouses and babies before vows.', example: 'Genotype, Rhesus Blood Group, HIV, and Hepatitis B surface antigen.' },
    ],
    characteristics: [
      'True consent must always be sober, unforced, clear, and freely revocable—silence is NOT consent.',
      'Menstruation is a healthy biological cycle—every school owes girls clean private toilets and water.',
      'Violence or coercion in dating never improves “after marriage”—seek safety early!',
      'Daughters and sons deserve identical nutrition, respect, chores, and career education.',
    ],
    advantages: [
      'Early pre-marital genotype and Rhesus screening prevents avoidable neonatal haemolytic crises and HbSS heartbreak.',
      'Assertive communication and clear boundaries shield teenagers from STIs, unsafe pregnancies, and exploitation.',
      'Planned 2–3 year child spacing keeps mothers energetic and cuts child undernutrition.',
    ],
    disadvantages: [
      'Ignoring verbal abuse or controlling jealousy traps young adults inside escalating domestic violence.',
      'Skipping Rhesus Anti-D prophylaxis after a first Rh+ birth risks fatal severe anaemia in later pregnancies.',
      'Gender bias denying girls secondary education impoverishes entire family health outcomes.',
    ],
    table: {
      title: 'Healthy vs. Toxic Relationships & Pre-Marital Health Checklist',
      headers: ['Dimension', 'Healthy Relationship', 'Warning Sign of Harm'],
      rows: [
        ['Boundaries / Consent', 'Respects “No” calmly without guilt-tripping', 'Pressures, sulks, bribes, or threatens until you yield'],
        ['Communication', 'Honest, calm problem-solving; celebrates your success', 'Mocks you in public, screams, blames you for their anger'],
        ['Privacy & Friends', 'Supports your friendships & study goals freely', 'Demands phone passwords; cuts you off from family'],
        ['Pre-Marital Checks', 'Shares verified accredited Genotype, Blood, HIV/HBV openly', 'Refuses testing or brings forged clinic slips'],
      ],
    },
    diagram: {
      title: 'Pre-Marital Screening & Rhesus Guard Flow',
      ascii:
        '  1. GENOTYPE CHECK (Avoid surprise AS + AS risk)\n' +
        '  2. ABO + RHESUS   ──▶ If Mother Rh(-) & Father Rh(+): Give Anti-D Shot after birth!\n' +
        '  3. HIV & HEP B    ──▶ Early vaccine (HBV) or ART/PMTCT protection\n' +
        '  4. MUTUAL RESPECT ──▶ Healthy, Stable, Violence-Free Family Home!',
      description: 'Four-point medical and relational foundation paving the way to healthy marriage and child wellbeing.',
    },
    workedExamples: [
      {
        problem: 'A newly married Rh-negative mother delivers her first healthy Rh-positive baby boy at a clinic, and the doctor recommends an Anti-D injection within 72 hours. Why is it essential even though the first baby looks perfectly fine?',
        steps: [
          'During delivery, tiny amounts of the baby’s Rh+ red blood cells can enter the mother’s Rh− bloodstream.',
          'Without Anti-D, her immune system produces anti-Rh antibodies ready to attack the red blood cells of her SECOND Rh+ foetus (**Haemolytic Disease of the Newborn**).',
          'Anti-D clears stray foetal cells silently before her immune system sensitizes.',
        ],
        answer: 'Anti-D given within 72 hours prevents her immune system from forming antibodies that could fatally damage her second Rh+ baby.',
      },
      {
        problem: 'An older boyfriend buys a schoolgirl a smartphone and insists she owes him private weekend hotel visits “to prove she truly loves him.” Evaluate this using Consent & Healthy Relationship standards.',
        steps: [
          'Gifts NEVER purchase sexual consent or waive personal dignity.',
          'Pressuring a minor or using material favours to force intimacy is coercion and exploitation—NOT healthy love.',
          'Safe action: Refuse firmly, keep zero private isolated meetups, return manipulative gifts if needed, and alert a trusted parent or school counsellor immediately.',
        ],
        answer: 'Clear emotional/material coercion violating consent and youth safety; refuse firmly and seek immediate guardian/counsellor support.',
      },
    ],
    keyPoints: [
      'True consent is sober, enthusiastic, free from pressure or gifts, and respected immediately.',
      'Controlling jealousy, isolation from friends, or threats signal abuse—never romantic care.',
      'Complete verified Genotype, ABO/Rhesus, HIV, and Hepatitis B testing well before marriage commitments.',
      'Rh-negative mothers carrying Rh-positive babies need Anti-D within 72 hours of delivery to protect later pregnancies.',
      'Responsible child spacing and equal education for boys and girls strengthen whole communities.',
    ],
    topicSummary: 'Family Life Education empowers adolescents and young adults with clear consent boundaries, ability to exit toxic dynamics, lifesaving pre-marital genetic/Rhesus/STI checks, and nurturing, equitable parenting practices.',
    practiceQuestions: [
      { question: 'Give four qualities distinguishing a healthy relationship from a toxic/controlling one.', answer: 'Mutual respect for “No,” encouragement of studies/friends, calm honest talk, and zero physical or verbal intimidation.', explanation: 'Safety and equality mark healthy love; fear and isolation mark control.' },
      { question: 'List the four essential medical screening tests wise couples take before marriage.', answer: 'Haemoglobin Genotype, ABO & Rhesus Blood Group, HIV test, and Hepatitis B screening.', explanation: 'Protects partner health and shields unborn children cleanly.' },
      { question: 'Explain Rhesus incompatibility simply and name the preventive injection.', answer: 'When an Rh− mother carries an Rh+ foetus, maternal antibodies can attack later Rh+ babies unless prevented by an Anti-D (RhoGAM) injection after birth.', explanation: 'Given within 72 hours of delivery to block antibody sensitization.' },
      { question: 'Why is material gift-giving never valid proof of sexual consent?', answer: 'Gifts or favours cannot buy or coerce intimate access; consent must remain completely free and unpressured.', explanation: 'Trading gifts for intimacy is exploitation.' },
      { question: 'State two health benefits of spacing pregnancies by at least 24 months.', answer: 'Allows full maternal nutritional/iron recovery and cuts infant mortality and stunting rates sharply.', explanation: 'Older toddlers also gain better care before a newborn arrives.' },
      { question: 'Why must school sanitation specifically support girls’ menstrual hygiene?', answer: 'Clean private toilets, water, and disposal bins prevent infections and stop monthly school absenteeism.', explanation: 'Menstruation is normal biology requiring dignified infrastructure.' },
    ],
  },
];
