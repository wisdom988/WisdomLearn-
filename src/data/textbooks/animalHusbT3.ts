import type { ExtraSubjectTopic } from '../../types';

export const ANIMAL_HUSB_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-animal-husb-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'Third Term',
    order: 17,
    title: 'Processing Meat, Milk & Eggs',
    summary:
      'Hygienic abattoir slaughtering (ante-mortem check, stunning, bleeding, scalding/flaying, evisceration, chilling), milk pasteurisation & dairy derivatives, and commercial egg candling, grading, and cold storage.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Animal products spoil rapidly in Nigeria’s warm climate because meat, raw milk, and cracked eggs supply water, protein, and warmth for bacterial explosion! Turning live broilers, cattle, goats, and raw milk into safe, high-value consumer food demands hygienic processing chains—from veterinary ante-mortem inspection and clean bleeding to pasteurisation, candling, and cold-chain preservation.',
    definitions: [
      { term: 'Ante-Mortem & Post-Mortem Inspection', meaning: 'Veterinary examination of animals BEFORE slaughter (ante-mortem) for fever, anthrax, or lameness, and of internal organs/lymph nodes AFTER dressing (post-mortem) to condemn diseased meat.' },
      { term: 'Pasteurisation', meaning: 'Controlled heating of raw milk (e.g., 72 °C for 15 seconds HTST, or 63 °C for 30 minutes LTLT) followed by instant cooling to 4 °C to kill tuberculosis, Brucella, and Salmonella bacteria while keeping nutrients.' },
      { term: 'Egg Candling', meaning: 'Holding an egg before a bright focused beam in a dark room to inspect air-cell depth, hairline shell cracks, blood/meat spots, or dead embryos.' },
      { term: 'Dressing Percentage (Carcass Yield)', meaning: 'Weight of the chilled dressed carcass expressed as a percentage of live slaughter weight: (Carcass Weight / Live Weight) × 100%.' },
      { term: 'Rigor Mortis & Ageing', meaning: 'Post-slaughter stiffening of muscles due to ATP depletion and lactic acid build-up (dropping pH to ~5.5); controlled cold ageing tenderises beef over 7–14 days.' },
    ],
    formulas: [
      { label: 'Carcass Dressing Percentage', expression: 'Dressing % = (Chilled Carcass Weight ÷ Fasted Live Weight) × 100%', notes: 'Typical values: Broiler chickens ~70–75%; Pigs ~72–78%; Beef cattle ~50–58%; Sheep/Goats ~45–52%.' },
      { label: 'HTST Milk Pasteurisation', expression: '72 °C for 15 seconds  ──▶  Rapid Chill to ≤ 4 °C', notes: 'Wait-less continuous plate heat exchanger destroys pathogens without scorching milk flavour.' },
    ],
    sections: [
      {
        heading: 'Hygienic Slaughtering & Meat Processing Chain',
        paragraphs: [
          'Quality beef, pork, and poultry processing begins with fasting animals 12–18 hours (water provided freely) to calm gut stress and empty intestines so dressing cuts stay sterile. After ante-mortem sign-off, humane stunning renders the animal unconscious before clean jugular/carotid sticking allows thorough bleeding—poor bleeding leaves dark, fast-spoilage meat.',
          'Poultry carcasses undergo scalding (55–60 °C for ~60 s), mechanical plucking, evisceration, cold-water chilling, and vacuum packing. Red meat is flayed cleanly without dragging hair across fat, split, washed, stamped safe by the meat inspector, and chilled below 4 °C.',
        ],
      },
      {
        heading: 'Dairy Hygiene & Egg Quality Grading',
        paragraphs: [
          'Raw milk leaves healthy udders nearly sterile, yet dirty buckets, flies, or mastitis milk turn it sour within hours. Hygienic milking cleans teats with mild disinfectant, filters milk through sterile cloth, cools immediately below 4 °C, and pasteurises before processing into yoghurt (Lactobacillus fermentation), butter (cream churning), wara/cheese (rennet or Sodom-apple coagulant), or powdered milk.',
          'Table eggs are gathered 3–4 times daily, dry-cleaned (never soaked in cold dirty water that draws bacteria through shell pores!), candled for tiny air cells (<5 mm for Grade A) and intact shells, weighed into Large/Medium/Small trays, and stored pointy-end DOWN at 12–15 °C.',
        ],
      },
    ],
    typesList: [
      { name: 'Meat Preservation Methods', description: 'Chilling (0–4 °C), freezing (-18 °C), hot-smoking/kilishi sun-drying, salting/curing, canning.', example: 'Kilishi and suya spice-curing + gentle drying cut moisture below bacterial growth thresholds.' },
      { name: 'Dairy Products Spectrum', description: 'Pasteurised liquid milk, fermented nono/yoghurt, local cheese (wara), butter, ghee.', example: 'Wara uses Calotropis procera leaf extract as plant coagulant.' },
      { name: 'Egg Quality Grades', description: 'Grade AA/A (clean shell, firm thick albumen, tiny air cell), Grade B (slightly thin white), Cracked/Leaker (rejected for whole sale).', example: 'Fresh eggs sink flat in clean cold water; stale eggs float upright due to expanded air cell.' },
    ],
    characteristics: [
      'Animals MUST be rested and fasted (with water) before slaughter so muscle glycogen produces protective lactic acid.',
      'Thorough bleeding removes iron-rich blood where spoilage microbes multiply explosively.',
      'Eggs are always packed pointed-end DOWN so the blunt air cell stays upward away from yolk.',
      'Cold-chain breaks above 8 °C double bacterial counts every 20–30 minutes in meat and milk.',
    ],
    advantages: [
      'Pasteurisation and abattoir inspection eliminate zoonotic diseases like bovine TB and brucellosis.',
      'Value addition (yoghurt, smoked broilers, kilishi, graded egg packs) raises farm profits 40–100%.',
      'Standardised grading wins urban supermarket, hotel, and export contracts.',
    ],
    disadvantages: [
      'Unreliable grid electricity makes cold rooms expensive, requiring solar or diesel backup.',
      'Traditional open-slab slaughtering mixes gut contents, flies, and blood on bare concrete.',
      'Improper egg washing removes the protective cuticle bloom, accelerating spoilage.',
    ],
    table: {
      title: 'Meat, Milk & Egg Processing Comparison',
      headers: ['Commodity', 'Key Contamination Risk', 'Primary Safety Control', 'Shelf-Stable Value Product'],
      rows: [
        ['Beef / Poultry Meat', 'E. coli, Salmonella from gut rupture', 'Fasting, clean bleeding, evisceration & <4 °C chill', 'Kilishi, smoked chicken, corned beef'],
        ['Raw Cow / Goat Milk', 'Mycobacterium bovis, Brucella, souring', 'Udder washing, rapid chilling & 72 °C HTST pasteurisation', 'Yoghurt, wara cheese, butter, milk powder'],
        ['Table Eggs', 'Salmonella through wet pores', 'Dry wiping, candling, pointy-end-down cool storage', 'Graded egg trays, pasteurised liquid/powdered egg'],
      ],
    },
    diagram: {
      title: 'Hygienic Abattoir Processing Flow',
      ascii:
        'Live Animal ─▶ [Ante-Mortem Vet Check & 12h Fast] ─▶ [Humane Stunning & Bleeding]\n' +
        '     │\n' +
        '     ▼\n' +
        '[Scalding / Flaying] ─▶ [Evisceration (Clean Gut Removal)] ─▶ [Post-Mortem Inspection]\n' +
        '     │\n' +
        '     ▼\n' +
        '[Wash & Rapid Chill <4 °C] ─▶ [Cutting, Packaging & Cold-Chain Distribution]',
      description: 'Sequential separation of dirty live/gut zones from clean carcass chilling eliminates cross-contamination.',
    },
    workedExamples: [
      {
        problem: 'A fattened steer has a fasted live weight of 360 kg and yields a chilled carcass weighing 198 kg. Calculate its dressing percentage and identify the non-carcass fractions.',
        steps: [
          'Formula: Dressing % = (Chilled Carcass Weight ÷ Live Weight) × 100%.',
          'Substitute: (198 ÷ 360) × 100% = 0.55 × 100% = 55.0%.',
          'Non-carcass ("fifth quarter") mass = 360 − 198 = 162 kg (hide, blood, head, hooves, and digestive tract + offals).',
        ],
        answer: 'Dressing percentage = 55.0%; non-carcass weight = 162 kg (useful by-products like hide and edible offals).',
      },
      {
        problem: 'Why does submerging dirty eggs in cold water cause rapid internal rotting compared with dry sanding or warm damp wiping?',
        steps: [
          'A chicken eggshell has ~7,000–17,000 microscopic pores sealed weakly by an outer protein cuticle ("bloom").',
          'Cold water causes the warm egg interior to contract slightly, creating negative suction pressure that pulls surface bacteria straight through open pores.',
          'Dry buffing or swift warm-sanitised wiping (warmer than egg temperature) creates slight outward pressure, preventing microbial entry.',
        ],
        answer: 'Cold soaking strips the bloom and sucks surface bacteria inside through shell pores via thermal contraction.',
      },
    ],
    keyPoints: [
      'Both ante-mortem and post-mortem veterinary inspections protect consumers from zoonotic meat.',
      'Dressing % measures carcass yield relative to live weight (pigs/poultry exceed cattle because of smaller gut fractions).',
      'HTST pasteurisation (72 °C for 15 s) sanitises milk safely before chilling or fermentation into yoghurt and cheese.',
      'Egg candling checks air cell size, blood spots, and hidden cracks; store eggs pointed-end down at 12–15 °C.',
      'Keeping cold chains unbroken below 4 °C or converting surplus into smoked/dried meats eliminates spoilage waste.',
    ],
    topicSummary:
      'Hygienic slaughtering, carcass dressing, dairy pasteurisation, egg candling, and cold/dried preservation turn perishable animal harvests into safe, profitable foods.',
    practiceQuestions: [
      { question: 'Calculate the dressing percentage of a 2.4 kg live broiler whose dressed chilled carcass weighs 1.74 kg.', answer: '72.5%', explanation: '(1.74 / 2.4) × 100 = 72.5%.' },
      { question: 'State two dangerous diseases prevented by pasteurising raw cow milk before consumption.', answer: 'Bovine tuberculosis (Mycobacterium bovis) and brucellosis (Brucella abortus).', explanation: 'Unpasteurised milk transmits both directly from infected cattle to humans.' },
      { question: 'Give three defects detectable inside a whole egg during dark-room candling.', answer: 'Large stale air cell, internal blood/meat spots, and hairline shell cracks (or dead embryos in fertile eggs).', explanation: 'Bright transmitted light highlights shell breaks and internal shadows.' },
      { question: 'Why are animals fasted for 12–18 hours with free water before slaughter?', answer: 'To reduce stomach/gut fill so accidental puncture during evisceration is avoided, while preserving muscle glycogen via calm hydration.', explanation: 'Empty guts keep carcass meat cleaner.' },
      { question: 'Which way should table eggs sit inside retail cartons, and why?', answer: 'Pointed-end down (blunt air-cell end up), keeping the yolk centred away from shell pores and keeping the air sac stable.', explanation: 'Prevents air pocket detachment and internal spoilage.' },
      { question: 'Name two indigenous Nigerian meat/dairy preservation methods.', answer: 'Drying/spicing beef into kilishi (or smoking), and coagulating milk into wara cheese or fermenting into nono.', explanation: 'Both reduce free water or drop pH below spoilage levels.' },
    ],
  },
  {
    id: 'sss-animal-husb-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'Third Term',
    order: 18,
    title: 'Hides, Skins & Manure Utilization',
    summary:
      'Tanning cattle hides (Red Sokoto goat skins & Kano leather industry), wool/hair/feathers, bone & blood meal processing, and composting/biogas digestion of livestock manure.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Nothing on a well-run livestock farm goes to waste! The hide covering a steer, the feathers plucked from broilers, crushed abattoir bones, and tonnes of daily cattle or poultry dung represent huge secondary revenue streams—supporting Nigeria’s famous Kano/Sokoto leather industry, low-cost animal feeds, biogas cooking fuel, and organic soil fertility.',
    definitions: [
      { term: 'Hides vs Skins', meaning: 'HIDES are thick pelts removed from large mature animals (cattle, horses, camels); SKINS are thinner pelts removed from smaller livestock (goats like Red Sokoto/Maradi, sheep, rabbits).' },
      { term: 'Tanning', meaning: 'Chemical or vegetable preservation process (using acacia/bagaruwa bark tannins or chromium salts) that turns perishable raw hides/skins into rot-proof, flexible leather.' },
      { term: 'Flaying & Curing', meaning: 'FLAYING is careful knife or puller separation of hide from carcass without score cuts; CURING is salting or shade-drying raw pelts rapidly so bacteria do not rot collagen fibres.' },
      { term: 'Blood Meal & Bone Meal', meaning: 'Dry-cooked abattoir blood (~80% CP rich in lysine) and steamed/calcined crushed bones (~24% Ca, 12% P) recycled safely into livestock feeds.' },
      { term: 'Anaerobic Biogas Digester', meaning: 'Sealed oxygen-free tank where methanogenic bacteria ferment cattle/pig dung slurry into clean methane cooking gas (CH4) plus nutrient-rich liquid digestate.' },
    ],
    formulas: [
      { label: 'Carbon-to-Nitrogen (C:N) Compost Rule', expression: 'Optimal Compost C:N ≈ 25:1 to 30:1  (Blend N-rich Poultry/Pig Dung + C-rich Sawdust/Straw)', notes: 'Pure poultry manure smells of escaping ammonia until mixed with dry straw/crop stalks!' },
      { label: 'Biogas Composition Estimate', expression: 'Biogas ≈ 55–70% Methane (CH4) + 30–45% CO2 (+ trace H2S)', notes: '1 kg fresh cow dung yields roughly 0.04 m³ of combustible biogas.' },
    ],
    sections: [
      {
        heading: 'Preserving Hides, Skins & Abattoir By-Products',
        paragraphs: [
          'Nigeria’s Red Sokoto goat produces world-renowned Morocco leather prized globally for fine shoes and handbags. Unfortunately, careless branding on the rump, tick scars, horn wounds, and knife gouges during sloppy abattoir flaying slash leather grades by over 50%. Immediate wet-salting (spreading clean coarse salt on the flesh side) or suspension frame-drying in shade locks out bacterial hair-slip ("putrefaction").',
          'Beyond leather, clean abattoirs turn condemned/excess slaughter residues into gold: steam-sterilised bone meal supplies affordable Calcium and Phosphorus, cooked dried blood meal boosts starter chick protein, horn/hoof meal enriches slow-release orchard soil, and rendered tallow/lard supplies soap and candle industries.',
        ],
      },
      {
        heading: 'Manure Composting, Biogas & Integrated Farming',
        paragraphs: [
          'Uncontrolled poultry litter or piggery slurry washes nitrates and pathogens into village wells and releases foul ammonia. Instead, farmers heap litter with dry grass/rice husks in aerated compost windrows reaching 55–65 °C for 2 weeks—killing weed seeds, fly maggots, and coccidia oocysts while creating dark crumbly organic fertiliser.',
          'Better still, feeding cattle or pig slurry into an airtight biogas digester captures clean methane gas for brooding chicks, sterilising dairy utensils, or kitchen cooking, while discharging pathogen-reduced nutrient slurry that grows plump tilapia algae in integrated fish ponds or feeds elephant grass pastures.',
        ],
      },
    ],
    typesList: [
      { name: 'Leather Curing Methods', description: 'Suspension frame-drying in shade, wet-salting with NaCl, pickling for export.', example: 'Ground sun-drying cooks hide collagen unevenly and should NEVER replace frame drying!' },
      { name: 'Abattoir Feed By-Products', description: 'Steamed bone meal, dried blood meal, hydrolysed feather meal, rumen content silage.', example: 'Dried poultry droppings (heat-treated) can even supplement up to 15% of adult ruminant feed.' },
      { name: 'Manure Valorisation Pathways', description: 'Thermophilic composting, anaerobic biogas + bio-slurry, direct maggot-farming (black soldier fly), fish-pond fertilisation.', example: 'Black soldier fly larvae turn wet pig/poultry waste into ~42% protein chicken feed!' },
    ],
    characteristics: [
      'Brand cattle ONLY on lower jaw/thigh margins—never across valuable side-rib hide panels.',
      'Vegetable tanning (Acacia nilotica / bagaruwa pods) gives firm brown shoe leather; chrome tanning gives soft fast leather.',
      'Hot aerobic composting (55–65 °C) kills weed seeds and parasite eggs naturally.',
      'Poultry droppings contain highest nitrogen (N), phosphorus (P), and potassium (K) among farm manures.',
    ],
    advantages: [
      'Reduces livestock pollution, flies, and foul farm odours dramatically.',
      'Replaces costly imported inorganic NPK fertilisers and chemical cooking fuels.',
      'Turns zero-value slaughterhouse offcuts into leather exports and domestic feed ingredients.',
    ],
    disadvantages: [
      'Knife flay cuts, tick bites, and hot iron branding permanently ruin top-grade hides.',
      'Applying raw uncomposted poultry dung directly onto tender vegetables burns roots via excess ammonia.',
      'Chrome-tannery wastewater pollutes rivers fatally unless treated cleanly in settlement lagoons.',
    ],
    table: {
      title: 'Livestock By-Products & High-Value Uses',
      headers: ['By-Product', 'Processing Step', 'End Product / Industry', 'Major Quality Defect to Avoid'],
      rows: [
        ['Goat / Cattle Pelt', 'Clean flaying, wet-salting, chrome/bagaruwa tanning', 'Shoes, bags, belts, upholstery', 'Flay knife cuts, tick scars, sun-rotting hair slip'],
        ['Abattoir Bones', 'Steam pressure-cooking & hammer-milling', 'Steamed bone meal (Ca & P feed)', 'Uncooked bones spreading anthrax/botulism'],
        ['Poultry / Cattle Dung', 'Aerobic composting or biogas digestion', 'Humus fertiliser & methane gas', 'Ammonia burn or leaching into boreholes'],
        ['Broiler Feathers', 'High-pressure steam hydrolysis & drying', 'Feather meal (~80% CP) or pillows', 'Undigested keratin without steam hydrolysis'],
      ],
    },
    diagram: {
      title: 'Closed-Loop Livestock Biogas & Compost Integration',
      ascii:
        '[Dairy / Piggery Manure] ─▶ [Anaerobic Biogas Digester] ─▶ [CH4 Gas: Brooding & Cooking]\n' +
        '                                     │\n' +
        '                          [Nutrient Bio-Slurry]\n' +
        '                          ╱                   ╲\n' +
        '                         ▼                     ▼\n' +
        '              [Napier / Maize Plots]    [Tilapia Fish Pond Plankton]',
      description: 'Capturing methane gas first preserves mineral nutrients in the outflow slurry for crops and aquaculture.',
    },
    workedExamples: [
      {
        problem: 'A livestock farm generates 250 kg of fresh cattle dung daily. Estimate daily biogas volume (at 0.04 m³/kg) and explain why the leftover slurry remains rich fertiliser.',
        steps: [
          'Daily Biogas Output = 250 kg × 0.04 m³/kg = 10.0 m³ of biogas per day (sufficient to cook 3 meals for ~25 people or run gas brooders).',
          'Why Slurry stays rich: Anaerobic bacteria consume ONLY Carbon, Hydrogen, and Oxygen to emit CH4 and CO2 gas; Nitrogen (ammonium), Phosphorus, and Potassium stay completely dissolved in the effluent slurry!',
        ],
        answer: '10.0 m³/day of methane-rich biogas, while 100% of N, P, and K nutrients remain inside the odour-free liquid fertiliser.',
      },
      {
        problem: 'State four on-farm and abattoir steps to ensure Red Sokoto goat skins earn top Grade-1 export leather prices.',
        steps: [
          'Control ectoparasites (ticks/mange) and thorny fences to prevent live skin scars.',
          'Eliminate hot-iron flank branding and beatings.',
          'Use curved flaying knives/pneumatic pullers cleanly after slaughter without scoring flesh side.',
          'Salt or frame-dry pelts under shade within 2 hours of flaying to stop bacterial hair-slip.',
        ],
        answer: 'Parasite control, zero flank branding, score-free flaying, and prompt salting/shade frame-drying.',
      },
    ],
    keyPoints: [
      'Hides come from large cattle/camels; skins come from sheep/goats (Red Sokoto skins are globally prized).',
      'Preventing tick scars, thorn scratches, flank brands, and flaying knife cuts preserves maximum leather value.',
      'Boiling/steaming blood and bones sterilises dangerous pathogens before mixing into livestock feeds.',
      'Composting manure with carbon-rich straw hits 55–65 °C, destroying weed seeds and fly larvae.',
      'Biogas digesters harvest clean methane fuel while retaining N-P-K nutrients inside liquid bio-slurry.',
    ],
    topicSummary:
      'Proper flaying, tanning, bone/blood meal rendering, composting, and biogas digestion transform livestock wastes and pelts into lucrative leather, feed, energy, and organic soil wealth.',
    practiceQuestions: [
      { question: 'Differentiate between a hide and a skin in leather processing.', answer: 'A hide is the thick pelt from large livestock (cattle, buffalo, camel), while a skin is the thinner pelt from small animals (goats, sheep, rabbits).', explanation: 'Classification is based on mature animal size and pelt thickness.' },
      { question: 'Name the traditional Northern Nigerian plant pod used in vegetable tanning.', answer: 'Bagaruwa (Acacia nilotica) pods.', explanation: 'Rich natural tannins convert raw goat skins into durable reddish-brown leather.' },
      { question: 'Why should raw wet hides NOT be spread flat on hot sunny concrete to dry?', answer: 'Hot concrete bakes the outer layer hard ("case-hardening") while trapping moisture inside, rotting inner collagen fibres and causing hair-slip.', explanation: 'Frame-suspension in breezy shade dries both sides evenly.' },
      { question: 'List three feed ingredients produced from safe abattoir waste.', answer: 'Steamed bone meal, dried blood meal, and hydrolysed feather meal (or meat-and-bone meal).', explanation: 'They supply dense Ca/P and amino acids cleanly when heat-sterilised.' },
      { question: 'Why must fresh poultry manure be blended with straw or sawdust and aged before applying to seedling beds?', answer: 'Pure poultry dung has a low C:N ratio and high soluble ammonia that scorches tender seedling roots and attracts flies.', explanation: 'Composting stabilizes nitrogen into gentle humus.' },
      { question: 'Name the primary flammable gas produced inside a livestock manure biogas plant.', answer: 'Methane (CH4), typically making up 55–70% of raw biogas.', explanation: 'Generated by anaerobic methanogenic bacteria breaking down organic matter without oxygen.' },
    ],
  },
  {
    id: 'sss-animal-husb-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'Third Term',
    order: 19,
    title: 'Rabbit, Snail & Grasscutter Farming',
    summary:
      'Micro-livestock (backyard protein) biology and housing: Doe nest boxes & coprophagy in rabbits (Oryctolagus cuniculus), African giant snail (Archachatina marginata) aestivation & calcium, and grasscutter (Thryonomys swinderianus) concrete-proof colony pens.',
    readMinutes: 17,
    notes: [],
    introduction:
      'While cattle ranches demand vast hectares and heavy capital, urban families and young agripreneurs can produce lean white protein quietly right behind a city flat! Micro-livestock—rabbits, giant African land snails, and domesticated grasscutters (cane rats)—eat cheap weeds, kitchen peels, and elephant grass, occupy minimal backyard space, make almost zero noise, and command premium restaurant prices.',
    definitions: [
      { term: 'Micro-Livestock', meaning: 'Small domesticated or semi-domesticated meat animals suited for low-capital, high-density urban/peri-urban backyard production (rabbits, snails, grasscutters, guinea pigs, quail).' },
      { term: 'Coprophagy (Caecotrophy) in Rabbits', meaning: 'Rabbits excrete soft vitamin-rich caecal pellets at night and re-ingest them straight from the anus, doubling B-vitamin and protein digestion efficiency!' },
      { term: 'Kindling & Nest Box', meaning: 'KINDLING is the act of giving birth in rabbits (gestation ~30–32 days); does pluck chest fur to line an enclosed wooden nest box for blind, hairless kits.' },
      { term: 'Aestivation in Snails', meaning: 'Dry-season dormancy where snails seal their shell aperture with a chalky white epiphragm to survive drought; regular watering keeps snails feeding and laying year-round!' },
      { term: 'Archachatina marginata vs Achatina achatina', meaning: 'Archachatina marginata has a blunt, wide-lipped brownish shell (largest meat snail in Southern Nigeria); Achatina achatina has a pointed spire and lays larger egg clutches (100–400 eggs).' },
    ],
    formulas: [
      { label: 'Rabbit Breeding Arithmetic', expression: 'Gestation = 30–32 days | Weaning = 5–6 weeks | Litters/Doe/Year ≈ 4–6 × 6–8 kits = ~30–40 fryers!', notes: 'Always bring the DOE TO THE BUCK’S hutch for mating (bucks defend scent territory poorly in strange hutches!).' },
      { label: 'Snail Calcium Rule', expression: 'Crushed Eggshell / Oyster Shell / Limestone = Mandatory Daily Calcium for Shell & Clutch Growth', notes: 'Calcium-starved snails rasp and eat each other’s shells!' },
    ],
    sections: [
      {
        heading: 'Commercial Rabbit Production (Cuniculture)',
        paragraphs: [
          'New Zealand White, Chinchilla, California White, and Dutch rabbits thrive across Nigeria when housed inside raised wire-floor timber or metal hutches shaded from direct hot sun (heat stress >32 °C causes bucks temporary infertility!). Feed wild Tridax procumbens, dry potato/cassava leaves, hay, and pelleted growers—never dump wet rain-soaked greens that trigger deadly mucoid bloat.',
          'Hold rabbits gently by the loose scruff skin behind shoulders while supporting hindquarters with your other palm—NEVER lift a rabbit by its delicate ears! Provide a 30 × 40 cm nest box at Day 26 of pregnancy, count kits gently, and wean onto separate grow-out cages around 6 weeks.',
        ],
      },
      {
        heading: 'Snailery (Heliculture) & Grasscutter Farming',
        paragraphs: [
          'Giant snails (Archachatina marginata) thrive inside shaded, predator-proof trench pens, drum snaileries, or tyre stacks lined with loose loamy humus soil (never acidic or waterlogged!). Keep soldier ants out with oil-water moat gutters, sprinkle ground eggshell/limestone weekly, feed pawpaw fruit, cocoyam leaves, waterleaf, and mist soil every evening so snails stay active instead of aestivating.',
          'Grasscutters ("Nchi" in Igbo, "Oya" in Yoruba) are big herbivorous rodents prized across West Africa for tasty, low-cholesterol white bushmeat without forest hunting. Because they chew soft timber easily, raise colonies (1 male : 4 females) inside plastered cement-block cages with heavy weldmesh doors, feeding thick elephant grass/sugarcane stalks supplemented with cassava chips and palm fruits. Lift grasscutters strictly by the base of the tail—their fragile skin slips off if grabbed roughly!',
        ],
      },
    ],
    typesList: [
      { name: 'Popular Rabbit Breeds', description: 'New Zealand White (fast meat), Chinchilla (grey fur + meat), California White (black-eared meat breed).', example: 'Rabbit meat is white, fine-grained, low cholesterol, and ~21% protein.' },
      { name: 'Giant Snail Species', description: 'Archachatina marginata (blunt apex, 5–15 large eggs/clutch) & Achatina achatina (sharp apex, 100+ tiny eggs/clutch).', example: 'Snail meat ("Congo meat") is ultra-high in iron and zero-fat.' },
      { name: 'Grasscutter Colony Setup', description: 'Two-tier plastered concrete hutches: dark sleeping chamber + bright feeding porch.', example: 'Gestation lasts ~150 days (5 months), bearing precocial furred, open-eyed young!' },
    ],
    characteristics: [
      'Take the female rabbit (doe) to the male’s (buck’s) cage—never buck to doe’s cage—to avoid territorial fights.',
      'Never lift rabbits by their ears; support hindquarters under the scruff.',
      'Snails are hermaphrodites (each individual carries both male & female organs yet cross-mates!).',
      'Grasscutters require plastered concrete walls because wooden planks are gnawed open overnight.',
    ],
    advantages: [
      'Requires tiny urban plot space, low capital, and quiet odourless management.',
      'Utilises abundant free weeds (Tridax, elephant grass, pawpaw leaves, kitchen vegetable peels).',
      'Eliminates bushfire poaching while supplying healthy low-cholesterol meat.',
    ],
    disadvantages: [
      'Soldier ants, monitor lizards, rats, and snakes wipe out poorly sealed snaileries overnight.',
      'Snails grow slowly (12–18 months to market size) compared with 8-week broilers.',
      'Grasscutters grow aggressive if rival adult males are penned together.',
    ],
    table: {
      title: 'Micro-Livestock Biological & Housing Comparison',
      headers: ['Species', 'Gestation / Incubation', 'Ideal Housing Material', 'Signature Feed / Handling Rule'],
      rows: [
        ['Rabbit (Oryctolagus)', '30–32 days (blind hairless kits)', 'Shaded wire-mesh & wood hutches above ground', 'Wilt Tridax overnight; hold scruff + rump—NEVER ears!'],
        ['Giant Snail (Archachatina)', '28–35 days (eggs under loose soil)', 'Shaded loam-filled trench/box + ant water moat', 'Pawpaw/cocoyam leaves + limestone; never salt snails!'],
        ['Grasscutter (Thryonomys)', '~150 days (precocial open-eyed pups)', 'Double-compartment plastered cement-block pens', 'Elephant grass, sugarcane; hold ONLY at tail base!'],
      ],
    },
    diagram: {
      title: 'Ant-Proof Trench Snailery Cross-Section',
      ascii:
        '      Shade Roof / Palm Fronds (Blocks Hot Sun)\n' +
        '  ┌──────────────────────────────────────────────┐\n' +
        '  │  Fine Wire Mesh Lid (Stops Rats & Birds)     │\n' +
        '══╡═══╦══════════════════════════════════════╦═══╞══ [Water/Oil Ant Moat]\n' +
        '      ║  Humid Loamy Soil (15 cm) + Leaf     ║\n' +
        '      ║  Litter + Pawpaw Slices + Limestone  ║\n' +
        '      ╚══════════════════════════════════════╝  (Drainage Holes Below)',
      description: 'Surrounding water channels stop driver ants while shade cloths and moist humus keep snails growing year-round.',
    },
    workedExamples: [
      {
        problem: 'A rabbit farmer keeps 8 breeding does averaging 4.5 kindlings/year and 7 weaned fryers per litter (sold at ₦5,500 each at 14 weeks). Calculate annual fryer output and gross sales.',
        steps: [
          'Annual litters per doe = 4.5 × 8 does = 36 litters/year.',
          'Total fryers weaned = 36 × 7 = 252 market rabbits.',
          'Gross Annual Revenue = 252 × ₦5,500 = ₦1,386,000.',
        ],
        answer: '252 weaned rabbits yielding ₦1,386,000 gross yearly from just 8 does.',
      },
      {
        problem: 'Why do grasscutters need concrete walls while rabbits thrive happily in hardwood/wire hutches, and how do newborns differ between them?',
        steps: [
          'Grasscutters are giant hystricomorph rodents with continuously growing chisel incisors able to chew hardwood cleanly—only plastered cement walls contain them.',
          'Newborn differences: Rabbit kits (30-day gestation) are born blind, naked, and helpless inside a fur nest; grasscutter pups (150-day gestation) are precocial—born fully furred, eyes wide open, and walking within hours!',
        ],
        answer: 'Grasscutters chew wood with rodent incisors (requiring cement pens) and birth open-eyed precocial pups unlike helpless naked rabbit kits.',
      },
    ],
    keyPoints: [
      'Micro-livestock (rabbits, snails, grasscutters) generate high-value lean meat quietly on small urban compounds.',
      'Rabbits practise nocturnal coprophagy, require scruff-plus-rump handling (never by ears), and mate inside the buck’s cage.',
      'Giant snails are cross-mating hermaphrodites needing daily moisture, zero salt, abundant calcium, and ant moats.',
      'Always wilt green rabbit forages overnight to avoid bloat, and protect hutches from stray dogs and heat >32 °C.',
      'Grasscutters require plastered concrete cages and careful tail-base lifting because their body skin tears easily.',
    ],
    topicSummary:
      'Backyard micro-livestock turn local grasses, pawpaw waste, and shaded hutches into lucrative, sustainable protein with low space and capital barriers.',
    practiceQuestions: [
      { question: 'Why is the female rabbit always carried into the male’s hutch for mating rather than the reverse?', answer: 'Does are fiercely territorial and may attack a strange buck inside their own hutch, whereas a buck mounts calmly inside his own familiar cage.', explanation: 'Reduces stress and boosts conception rates.' },
      { question: 'Give two signs that snails have entered dry-season aestivation and how to reverse it.', answer: 'Snails retract inside their shell sealing the mouth with a chalky white membrane (epiphragm); regular shade, mulch, and evening watering reactivate feeding.', explanation: 'Aestivation is triggered by dry heat.' },
      { question: 'What fatal mistake happens if someone throws kitchen salt near snails or picks a rabbit up by its ears?', answer: 'Salt dehydrates snail soft tissue fatally via osmosis; ear-lifting tears delicate neck/ear cartilage and nerves in rabbits.', explanation: 'Hold rabbits by neck scruff while supporting the rump.' },
      { question: 'How does coprophagy benefit a domestic rabbit?', answer: 'Eating soft night caecal pellets recycles microbial B-vitamins and bacterial amino acids back through the small intestine for absorption.', explanation: 'Greatly improves roughage utilisation.' },
      { question: 'Why are grasscutter cages built with concrete rather than wooden planks?', answer: 'Grasscutters gnaw aggressively with sharp rodent incisors and quickly chew escape holes through wood.', explanation: 'Cement plaster with steel mesh doors prevents escape.' },
      { question: 'Mention two predators that wipe out unprotected snail pens in Nigeria.', answer: 'Soldier/driver ants, rodents/rats, snakes, or monitor lizards.', explanation: 'Solved using raised wire covers plus oil-water perimeter channels.' },
    ],
  },
  {
    id: 'sss-animal-husb-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'Third Term',
    order: 20,
    title: 'Animal Welfare & Humane Handling',
    summary:
      'The Five Freedoms of Animal Welfare, humane livestock restraint/transport (flight zone, point of balance, non-slip ramps), painless husbandry procedures, heat stress relief, and Nigerian cruelty laws.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Cruel farms never stay profitable! Beating cattle with metal bars, stuffing 40 goats tightly into hot iron truck boots without water, or slinging hens upside-down by one broken wing spikes adrenaline and cortisol—bruising meat ("dark-cutting beef"), dropping milk let-down, and breaking bones. Modern Animal Welfare proves that calm, respectful livestock handling protects both animal dignity and farmer bank accounts.',
    definitions: [
      { term: 'The Five Freedoms (FAWC Standard)', meaning: 'Global welfare benchmark: Freedom (1) from hunger/thirst, (2) from discomfort, (3) from pain/injury/disease, (4) to express normal behaviour, and (5) from fear/distress.' },
      { term: 'Flight Zone & Point of Balance', meaning: 'Flight Zone is an animal’s personal comfort bubble—stepping quietly into its edge moves livestock calmly without shouting; Point of Balance sits at the shoulder (step behind shoulder to move forward, step ahead to back up!).' },
      { term: 'Dark-Cutting Beef (DFD Meat)', meaning: 'Pre-slaughter exhaustion, fighting, and terror burn up muscle glycogen reserves so post-slaughter lactic acid cannot form—leaving sticky, dark purplish meat that spoils fast!' },
      { term: 'Stocking Density', meaning: 'Safe floor/perch area allotted per animal (e.g., ≥0.1 m² per adult broiler; ≥0.18 m² per battery/deep-litter layer) preventing suffocation, cannibalism, and wet sores.' },
      { term: 'Humane Restraint', meaning: 'Calm, brief physical holding using padded cattle crushes, halters, pig boards, or dark holding pens rather than twisting tails or beating flanks.' },
    ],
    formulas: [
      { label: 'Poultry Heat-Stress Danger Index', expression: 'Ambient Temp > 32 °C + High Humidity  ──▶  Open-mouth panting, wings dropped, egg shell thinning!', notes: 'Provide cool water, reflective zinc-white roofs, trees, and avoid daytime bird catching!' },
      { label: 'Space Check Example', expression: 'Required Floor Area = Bird Count × Minimum Area/Bird (e.g., 500 broilers × 0.10 m² = 50 m² pen min)', notes: 'Overcrowding slashes weight gain and spikes coccidiosis & feather-pecking.' },
    ],
    sections: [
      {
        heading: 'Low-Stress Movement Using Flight Zones & Proper Transport',
        paragraphs: [
          'Cattle, sheep, and goats see almost 330° around their heads—with just a small blind spot directly behind the rump! Walking calmly inside a cow’s flight zone just behind her shoulder ("point of balance") makes the whole herd stroll smoothly up a non-slip ribbed loading ramp without electric prods, twisted tails, or barking dogs.',
          'Long-distance livestock trucks transporting zebu cattle from Sokoto or Maiduguri southward must provide non-slip wooden/sawdust bedding, roof shade against sunburn, solid side partitions separating horned bulls from calves, rest/watering stops every 12–18 hours, and gentle night/early-morning travel.',
        ],
      },
      {
        heading: 'Humane Farm Procedures & Heat-Stress Relief',
        paragraphs: [
          'Necessary interventions—castration, dehorning/disbudding, hoof trimming, ear-tagging, and beak trimming—must happen young using proper clean tools, skilled operators, and local pain relief where required rather than crude knife hacks on frightened adults (disbudding calves within 2 weeks avoids painful saw amputation later!).',
          'Under Nigeria’s Criminal Code (Section 495 on Cruelty to Animals) and veterinary public health rules, torturing, starving, or slaughtering conscious stressed livestock brutally is illegal. Smart farmers add shade trees, clean deep bedding, windbreak fans, and clean cool water troughs—turning peaceful barns into top milk and egg factories!',
        ],
      },
    ],
    typesList: [
      { name: 'The 5 Freedoms Checklist', description: 'Water/Feed; Shade/Bedding; Vet Care/No Pain; Room to Roost/Graze; Calm Handling.', example: 'Deep dry wood shavings satisfy dust-bathing hens and cushion heavy broiler hocks.' },
      { name: 'Low-Stress Handling Tools', description: 'Canvas rattle paddles, pig sorting boards, curved cattle crushes, padded lamb cradles.', example: 'Visual solid chutes stop cattle baulking at sudden shadows ahead.' },
      { name: 'Bruising & Stress Defects', description: 'Carcass bruises (trimmed lost beef), broken poultry wings, pale soft pork (PSE), dark firm dry beef (DFD).', example: 'One bruised beef rump cut costs thousands of naira at the butcher table.' },
    ],
    characteristics: [
      'Calm handlers avoid shouting, waving sticks, or standing directly in an animal’s rear blind spot.',
      'Step behind a cow’s shoulder point of balance to move her gently forward; step forward of the shoulder to stop/back her.',
      'Hold poultry gently across BOTH wings against your body or by both legs briefly—never dangle birds by one leg/wing.',
      'Dehorn/castrate livestock during infancy when tissue trauma and healing recovery are minimal.',
    ],
    advantages: [
      'Oxytocin flows calmly during peaceful milking, lifting daily milk yield noticeably.',
      'Eliminates carcass trim losses from horn goring, stick bruises, and broken wings.',
      'Meets export and ethical retail food-safety standards cleanly.',
    ],
    disadvantages: [
      'Curved chutes, shade roofs, and multi-tier ventilated transport trucks cost more initially than bare lorry beds.',
      'Low-stress livestock herding requires trained, patient attendants rather than hurried casual labour.',
      'Strict space caps lower raw headcount inside an existing barn (though profit per bird rises!).',
    ],
    table: {
      title: 'Five Freedoms Applied to Nigerian Livestock Barns',
      headers: ['Freedom', 'Cruel / Poor Practice', 'Humane High-Profit Practice', 'Measurable Farm Benefit'],
      rows: [
        ['1. Hunger & Thirst', 'Empty hot water troughs at noon', 'Continuous clean cool drinkers & balanced feed', '+15–25% feed intake & growth'],
        ['2. Discomfort', 'Wet ammonia-soaked floor; zero shade', 'Dry litter + high reflective ventilated roofs', 'No hock burns or heat-stroke deaths'],
        ['3. Pain & Disease', 'Crude knife castration at 2 years', 'Early Elastrator/Burdizzo + prompt vet treatment', 'Fast recovery; low mortality'],
        ['4. Normal Behaviour', 'Overcrowded cages preventing movement', 'Adequate perch, dust-bath & grazing space', 'Zero cannibalism or tail-biting'],
        ['5. Fear & Distress', 'Beating cattle; catching broilers at noon', 'Flight-zone calm herding; dim blue light catching', 'Tender normal-pH carcass without bruises'],
      ],
    },
    diagram: {
      title: 'Cattle Flight Zone & Point of Balance Handler Position',
      ascii:
        '                 [Head / Blind Spot Behind Tail]\n' +
        '       (Move Back) ◀──   [Point of Balance: Shoulder]   ──▶ (Move Forward)\n' +
        '                       ╭──────────────────────────╮\n' +
        '    Stand AHEAD ─────▶ │    Cow  (330° Vision)    │ ◀───── Stand BEHIND\n' +
        '    of Shoulder        ╰──────────────────────────╯        of Shoulder\n' +
        '                   (Edge of Circular Flight Zone)',
      description: 'Handlers control herd speed smoothly simply by walking past the shoulder line along the curved flight-zone edge.',
    },
    workedExamples: [
      {
        problem: 'A farmer wants to house 600 broilers on deep litter allowing a humane minimum of 0.10 m² per adult bird. If the pen is 10 m wide, what minimum length does the pen need, and what happens if 900 birds are squeezed inside?',
        steps: [
          'Minimum Floor Area = 600 birds × 0.10 m²/bird = 60 m².',
          'Pen Length = 60 m² ÷ 10 m width = 6 m minimum (6 m × 10 m pen).',
          'Overstocking 900 birds (0.067 m²/bird) triggers smothering pile-ups, wet litter ammonia burns, rapid coccidiosis spread, uneven weights, and heat-stroke mortalities.',
        ],
        answer: 'Minimum 6 m × 10 m (60 m²) pen; overcrowding 900 birds collapses welfare and profits simultaneously.',
      },
      {
        problem: 'Explain why frightened, beaten cattle often yield dark, sticky, fast-spoiling meat ("DFD beef").',
        steps: [
          'Adrenaline triggered by sticks, dogs, and prolonged transport panic burns muscle glycogen rapidly before death.',
          'After slaughter, little glycogen remains to ferment into protective lactic acid.',
          'Meat pH stays abnormally high (>6.2 instead of ~5.5), locking water tightly inside dark muscle fibres and letting spoilage microbes multiply quickly.',
        ],
        answer: 'Pre-slaughter stress depletes glycogen, preventing normal lactic-acid pH drop and creating dark, short-shelf-life DFD beef.',
      },
    ],
    keyPoints: [
      'The Five Freedoms anchor modern animal welfare across nutrition, housing, health, behaviour, and stress protection.',
      'Working quietly along a cow’s flight zone behind the shoulder ("point of balance") moves herds calmly without beating.',
      'Pre-slaughter exhaustion causes dark-cutting (DFD) beef and bruised carcasses that lose butcher value.',
      'Catch poultry under dim/blue light holding gently by both legs/wings, and provide cool shade during hot Nigerian afternoons.',
      'Perform disbudding, castration, and hoof trimming humanely while animals are young.',
    ],
    topicSummary:
      'Applying the Five Freedoms, flight-zone stockmanship, cool transport, and gentle husbandry protects animal welfare while maximising meat, egg, and milk quality.',
    practiceQuestions: [
      { question: 'List all Five Freedoms of Animal Welfare.', answer: 'Freedom from hunger/thirst; from discomfort; from pain, injury and disease; to express normal behaviour; and from fear and distress.', explanation: 'Standard FAWC framework applied globally.' },
      { question: 'Where is a cow’s "point of balance", and which way does she walk if a handler steps calmly behind it?', answer: 'At her shoulder; stepping quietly behind the shoulder inside her flight zone makes her walk forward.', explanation: 'Walking forward past the shoulder stops or reverses her.' },
      { question: 'Why is early-morning or evening catching best for harvesting market broilers?', answer: 'Dark/dim cool air calms flock panic, cuts flapping/wing bruises, and avoids fatal midday heat-stroke inside transport crates.', explanation: 'Birds settle quietly under dim or blue lights.' },
      { question: 'What is DFD ("dark-cutting") meat and what triggers it?', answer: 'Dark, firm, dry, fast-spoiling beef caused by pre-slaughter stress, fighting, or exhaustion depleting muscle glycogen.', explanation: 'Without lactic acid formation, muscle pH stays too high.' },
      { question: 'State two inhumane practices during traditional livestock transport in lorries.', answer: 'Overcrowding mixed ages/horned bulls without bedding or partitions, and driving long distances without water or shade.', explanation: 'Causes trampling, broken horns, dehydration, and deaths.' },
      { question: 'At what rough age is horn disbudding least stressful in calves?', answer: 'Within the first 1–2 weeks of life before horn buds fuse onto the skull.', explanation: 'Later horn sawing causes heavy bleeding and shock.' },
    ],
  },
  {
    id: 'sss-animal-husb-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'Third Term',
    order: 21,
    title: 'Farm Records & Feed Conversion Ratio',
    summary:
      'Essential livestock farm records (breeding, mortality, production, financial cashbook), Feed Conversion Ratio (FCR), hen-day egg production %, mortality rate, and simple enterprise profit calculation.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Can a poultry farmer feeding 2,000 layers tell whether her business is quietly losing ₦80,000 every week simply because stale mash is wasting out of torn feeders? Without crisp written daily records, feed theft, dipping egg %, and poor-performing culls hide silently until capital collapses! Measuring Feed Conversion Ratio (FCR), Mortality %, and Hen-Day Production turns guesswork into precision agribusiness.',
    definitions: [
      { term: 'Feed Conversion Ratio (FCR)', meaning: 'Kilograms of dry feed consumed divided by kilograms of live weight gain (or kg of eggs produced)—LOWER FCR means sharper feed efficiency!' },
      { term: 'Hen-Day Egg Production (%)', meaning: 'Daily egg laying percentage measured against surviving hens on that day: (Total Eggs Today ÷ Number of Live Hens Today) × 100%.' },
      { term: 'Mortality Rate (%)', meaning: 'Percentage of stock lost to death over a cycle: (Total Birds/Animals Dead ÷ Initial Flock Number) × 100%.' },
      { term: 'Breeding / Stud Record', meaning: 'Logbook capturing ear-tag/dam/sire IDs, service/AI dates, expected calving/farrowing dates, litter sizes, and weaning weights to prevent accidental inbreeding.' },
      { term: 'Gross Margin vs Net Profit', meaning: 'Gross Margin = Total Sales Revenue minus Variable Costs (feed, chicks, drugs); Net Profit = Gross Margin minus Fixed Costs (rent, depreciation, permanent salaries).' },
    ],
    formulas: [
      { label: 'Feed Conversion Ratio (Meat & Eggs)', expression: 'Meat FCR = Total Feed Consumed (kg) ÷ Total Weight Gain (kg)\nEgg FCR = Total Feed Consumed (kg) ÷ Dozens (or kg) of Eggs Produced', notes: 'Target Broiler FCR ≈ 1.6–1.9 at 6 weeks; Pig FCR ≈ 2.8–3.3; Beef Cattle FCR ≈ 6–8!' },
      { label: 'Hen-Day Egg Production & Mortality %', expression: 'Hen-Day % = (Eggs Laid Today ÷ Live Hens Today) × 100%\nMortality % = (Cumulative Deaths ÷ Starting Count) × 100%', notes: 'Peak commercial layers sustain 80–90%+ Hen-Day production cleanly.' },
    ],
    sections: [
      {
        heading: 'Core Livestock Records & Why Each Matters',
        paragraphs: [
          'Every professional farm splits books into Production Records (daily eggs laid, daily milk litres, weekly broiler sample weights), Health & Vaccination Log (Newcastle, Gumboro, PPR dates, batch numbers, drug withdrawal periods), Breeding Cards (heat dates, sire tags preventing cousin mating, birth weights), Inventory Register (feed sacks, drugs, tools), and Financial Cashbook (every naira received and paid out).',
          'Recording deaths immediately flags disease outbreaks within hours rather than weeks! If 500 day-old chicks lose 1–2 chicks during week 1 transport stress, that stays normal (<3% cycle mortality target), whereas sudden jumps to 15 deaths/day demand immediate veterinary necropsy before the whole house collapses.',
        ],
      },
      {
        heading: 'Benchmarking Feed Efficiency (FCR) & Farm Profitability',
        paragraphs: [
          'Because feed equals ~70% of farm costs, dropping Broiler FCR from an inefficient 2.4 down to a tight 1.8 saves 0.6 kg of feed on EVERY kilogram of chicken meat—worth millions across multiple cycles! High wasteful FCR reveals spilled mash under unguarded troughs, hidden rats, low-protein adulterated feed, intestinal worms, or drafty cold pens burning calories.',
          'Always compute Gain = Final Weight − Initial Weight accurately rather than dividing feed by raw final weight alone when chicks or feeder pigs already carry starting weight, and compare Gross Margin accurately before declaring a "profit" without counting shed depreciation!',
        ],
      },
    ],
    typesList: [
      { name: 'Production & Growth Logs', description: 'Daily milk cards, egg collection sheets, weekly broiler average weights.', example: 'Helps detect silent slumps from stale water or sub-clinical worms early.' },
      { name: 'Breeding & Pedigree Records', description: 'Dam/Sire ear tags, mating dates, expected due dates, weaning weights.', example: 'Exposes low-milk cows or poor-mothering sows for timely culling.' },
      { name: 'Financial & Inventory Ledgers', description: 'Cashbook (sales vs feed/drug receipts), depreciation register, debtors book.', example: 'Shows true Net Profit and keeps loans/grants bankable.' },
    ],
    characteristics: [
      'Lower FCR numbers (e.g., 1.7 vs 2.5) represent SUPERIOR feed-to-meat efficiency!',
      'Records must be dated cleanly at the barn door daily—never guessed from memory at month-end.',
      'Good breeding records prevent accidental inbreeding depression across successive generations.',
      'Fixed costs (concrete pens, cages, feeders) spread across years via depreciation.',
    ],
    advantages: [
      'Identifies non-laying loafers or chronically low-yielding cows for profitable culling.',
      'Provides documented production history required for agricultural bank loans and insurance.',
      'Catches feed pilferage, spilled mash waste, and rising mortality immediately.',
    ],
    disadvantages: [
      'Busy farm owners sometimes neglect daily entry during stressful harvests or rainy seasons.',
      'Untrained attendants may miscount cracked eggs or alter feed bag logs without random audits.',
      'Complex software spreadsheets fail without solar/power or simple clipboard backups.',
    ],
    table: {
      title: 'Key Livestock Performance Formulas & Benchmarks',
      headers: ['Metric', 'Formula', 'Good Commercial Target', 'Red Flag Warning Sign'],
      rows: [
        ['Broiler FCR', 'Feed (kg) ÷ Live Weight Gain (kg)', '1.60 – 1.90', '> 2.30 (feed spillage, worms, poor mash)'],
        ['Hen-Day Production', '(Eggs Today ÷ Live Hens) × 100%', '80% – 92% (peak)', '< 65% (heat stress, mites, disease, age)'],
        ['Broiler Mortality', '(Dead Birds ÷ Started Chicks) × 100%', '< 3% – 5%', '> 8% (Newcastle, IBD, brooding cold)'],
        ['Calving Interval', 'Days between two successive calves', '365 – 400 days', '> 500 days (missed heats, low nutrition)'],
      ],
    },
    diagram: {
      title: 'How Poor FCR Drains Poultry Profit',
      ascii:
        '  Target:   1.75 kg Feed  ──▶  [Healthy Well-Managed Broiler]  ──▶  1.0 kg Meat (High Profit!)\n' +
        '  Wasteful: 2.50 kg Feed  ──▶  [Spilled Troughs + Worms + Draft] ──▶ 1.0 kg Meat (+43% Extra Feed Cost!)',
      description: 'Every 0.1 improvement in FCR across 1,000 broilers saves hundreds of kilograms of expensive compounded feed.',
    },
    workedExamples: [
      {
        problem: 'A farmer starts 1,000 day-old broiler chicks (total initial weight 40 kg). Over 6 weeks, 30 birds die, and the 970 survivors reach a combined final live weight of 2,240 kg after eating 3,960 kg of feed. Calculate (a) Mortality %, (b) Total Weight Gain, and (c) Feed Conversion Ratio (FCR).',
        steps: [
          '(a) Mortality % = (30 ÷ 1,000) × 100% = 3.0% (well within good target <5%!).',
          '(b) Total Live Weight Gain = Final Weight − Initial Weight = 2,240 − 40 = 2,200 kg.',
          '(c) Feed Conversion Ratio (FCR) = Total Feed Consumed ÷ Total Weight Gain = 3,960 kg ÷ 2,200 kg = 1.80.',
        ],
        answer: 'Mortality = 3.0%; Weight Gain = 2,200 kg; FCR = 1.80 (efficient commercial performance!).',
      },
      {
        problem: 'On a given Tuesday, a laying house holds 750 live hens and workers collect 630 eggs. Calculate the Hen-Day Egg Production %.',
        steps: [
          'Formula: Hen-Day % = (Eggs Collected ÷ Live Hens) × 100%.',
          'Substitute: (630 ÷ 750) × 100% = 0.84 × 100% = 84.0%.',
        ],
        answer: '84.0% Hen-Day egg production.',
      },
    ],
    keyPoints: [
      'Complete records split into Production, Health/Vaccination, Breeding/Pedigree, Inventory, and Financial books.',
      'FCR = Feed Consumed ÷ Weight Gain; lower values mean cheaper, sharper feed conversion.',
      'Hen-Day % measures daily laying rate against surviving hens rather than initial pullets housed.',
      'Track mortality % daily so infectious diseases are diagnosed within hours rather than days.',
      'Accurate books unlock agricultural credit, isolate unprofitable stock for culling, and prevent inbreeding.',
    ],
    topicSummary:
      'Disciplined production, breeding, health, and financial record-keeping coupled with FCR and mortality calculations protect farm cashflow and herd productivity.',
    practiceQuestions: [
      { question: 'Calculate FCR if 50 pigs gain 3,200 kg live weight collectively after eating 9,920 kg of concentrate feed.', answer: '3.10', explanation: '9,920 kg ÷ 3,200 kg = 3.10.' },
      { question: 'Which is more efficient: Batch A with FCR 1.75 or Batch B with FCR 2.25? Why?', answer: 'Batch A (1.75), because those animals required 0.50 kg less feed per kilogram of meat produced.', explanation: 'Lower FCR saves feed costs directly.' },
      { question: 'State four sudden causes of worsening FCR on a broiler farm.', answer: 'Spilled mash from overfilled feeders, intestinal worms/coccidiosis, wild rats eating feed overnight, and poor-protein adulterated feed.', explanation: 'Fixing feeders and deworming quickly restores FCR.' },
      { question: 'If 420 hens lay 357 eggs today, find the Hen-Day egg production percentage.', answer: '85.0%', explanation: '(357 / 420) × 100 = 85.0%.' },
      { question: 'Give two reasons why a cattle breeder maintains individual dam-sire pedigree records.', answer: 'To avoid accidental inbreeding between close relatives and to identify superior high-milk/fast-growth genetic lines for breeding.', explanation: 'Inbreeding reduces fertility and calf vigour.' },
      { question: 'Distinguish between Variable Costs and Fixed Costs in poultry bookkeeping.', answer: 'Variable costs change with flock size (day-old chicks, feed bags, vaccines), while fixed costs stay constant per cycle (pen rent, cage depreciation, permanent guard wages).', explanation: 'Both must be covered for sustainable net profit.' },
    ],
  },
  {
    id: 'sss-animal-husb-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'Third Term',
    order: 22,
    title: 'Marketing Livestock & Value Chains',
    summary:
      'Livestock marketing channels in Nigeria (farm-gate, rural assembly, urban cattle/poultry depots, cold-chain processors), grading/weighing vs eye-ball pricing, value addition, and cooperative bargaining.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Growing plump broilers or fat rams only accomplishes half the job—if middlemen buy your stock cheaply on credit or seasonal gluts crash egg prices below feed cost, hard farm labour earns zero reward! Effective livestock marketing connects clean grading, scale-based pricing, strategic festive timing (Sallah, Christmas, Easter), value-added processing, and farmer cooperatives directly to profitable retail tables.',
    definitions: [
      { term: 'Livestock Value Chain', meaning: 'Full connected sequence of activities carrying animal products from breeder/feed millers ─▶ farmer ─▶ processor/abattoir ─▶ cold logistics ─▶ retailer ─▶ final consumer.' },
      { term: 'Marketing Channel', meaning: 'Pathway through which live animals or meat travel from farm gate to consumer (e.g., Direct Farm-Gate, Wholesaler/Speculator, Processor Contract, Cooperative Union).' },
      { term: 'Value Addition', meaning: 'Transforming raw perishable farm output (live chickens, raw milk) into longer-lasting, convenient, higher-priced goods (dressed frozen cut-ups, spiced smoked birds, bottled yoghurt).' },
      { term: 'Middlemen (Assemblers / Speculators)', meaning: 'Intermediaries who aggregate small dispersed herds from remote villages and bear transport risk to distant city markets—helpful yet sometimes exploitative when credit-locked.' },
      { term: 'Marketing Margin', meaning: 'Difference between final retail price paid by consumers and raw farm-gate price received by the farmer (covering transport, slaughter, shrink, cold storage, and profit).' },
    ],
    formulas: [
      { label: 'Farmer Share & Marketing Margin', expression: 'Total Marketing Margin = Retail Price − Farm-Gate Price\nFarmer Share (%) = (Farm-Gate Price ÷ Retail Price) × 100%', notes: 'Cutting unnecessary middleman steps via cooperatives or frozen processing raises Farmer Share!' },
      { label: 'Transport Shrinkage Loss', expression: 'Shrinkage % = [(Origin Weight − Destination Weight) ÷ Origin Weight] × 100%', notes: 'Unwatered multi-day lorry cattle treks shed 6–12% live weight before auction!' },
    ],
    sections: [
      {
        heading: 'From Visual Guesswork to Transparent Scale Grading & Festive Timing',
        paragraphs: [
          'Traditional Nigerian cattle and ram markets often rely on visual "eyeball" haggling between brokers, which penalises rural herders who lack live scale weights. Moving to digital livestock scales ("price per kg liveweight"), egg tray grading (Jumbo, Large, Medium), and hygienic supermarket cold packs eliminates price cheating and rewards genuine quality feed management.',
          'Smart producers align breeding calendars cleanly with Nigeria’s highest-margin seasonal demand spikes: fattening broilers for 6–8 weeks ahead of December Christmas/New Year and Easter feasts, and launching 90-day intensive ram/bull fattening ahead of Eid-el-Kabir (Ileya) festivals when prime well-fleshed rams command 30–60% seasonal premiums.',
        ],
      },
      {
        heading: 'Cooperative Bargaining, Cold Storage & Export Channels',
        paragraphs: [
          'Smallholder farmers selling 50 crates of eggs alone face transport rip-offs and glut price crashes. Forming Poultry or Dairy Cooperatives pools daily harvests cleanly into cold-van deliveries, negotiates bulk maize/soya discounts directly from Northern grain silos, and invests jointly in blast freezers or egg-powder plants so surplus summer eggs are never dumped below cost.',
          'Across the value chain, modern Nigerian agribusinesses now contract clean broiler processing directly with quick-service restaurant chains and supermarkets, capturing retail value-addition margins that once flowed exclusively to imported frozen chicken!',
        ],
      },
    ],
    typesList: [
      { name: 'Direct Farm-Gate & Online Pre-Order', description: 'Selling straight to local households, caterers, and WhatsApp estate groups.', example: 'Zero middleman commission; maximizes farmer profit per bird/tray.' },
      { name: 'Processor / QSR Contract Farming', description: 'Guaranteed off-take contracts delivering uniform 2.0 kg broilers to slaughtering plants.', example: 'Protects farmers against sudden glut price crashes.' },
      { name: 'Cooperative Cold-Hub & Value Chain', description: 'Joint blast-freezing, smoked chicken, kilishi, and bottled yoghurt branding.', example: 'Extends shelf life from 24 hours to 6 months!' },
    ],
    characteristics: [
      'Live animals travel far more safely and cheaply when processed near production belts into chilled/frozen carcasses.',
      'Egg demand drops transiently during mid-year school holidays—when cold/powder storage or culling timing stabilizes cashflow.',
      'Festive demand (Eid-el-Kabir, Christmas, Easter) offers predictable peak pricing windows for planned fattening cycles.',
      'Weighing scales reward genuine fast-growing breeds fairly compared with subjective eyeball bargaining.',
    ],
    advantages: [
      'Value addition (cut-up packs, smoked broilers, yoghurt) earns 40–80% higher gross income per animal.',
      'Cooperatives unlock bulk input discounts and collective cold-room infrastructure.',
      'Contract off-take stabilizes farm cashflow for continuous chick/feed restocking.',
    ],
    disadvantages: [
      'Multiple informal road levies and long-distance lorry shrinkage inflate city meat prices.',
      'Lack of reliable rural electricity forces expensive diesel generator use in cold rooms.',
      'Smuggled frozen poultry periodically undercuts honest local broiler producers on price.',
    ],
    table: {
      title: 'Marketing Bottlenecks & Practical Solutions',
      headers: ['Bottleneck', 'Impact on Farmer', 'Practical Agribusiness Fix'],
      rows: [
        ['Eyeball Pricing (No Scale)', 'Underpaid for heavy meat yield', 'Sell strictly by calibrated kg live/carcass weight'],
        ['Perishable Glut Crashes', 'Forced distress sales below feed cost', 'Blast-freeze, smoke, dry into kilishi, or egg-powder'],
        ['High Transport Mortality/Shrink', '6–12% cattle weight loss + dead birds', 'Process near farms; ship chilled vans at night'],
        ['Tiny Individual Volume', 'Zero bargaining leverage with feed mills', 'Form active poultry/dairy marketing cooperatives'],
      ],
    },
    diagram: {
      title: 'Farm-to-Table Livestock Value Chain Map',
      ascii:
        '[Hatchery / Breeder & Feed Mill]\n' +
        '         │\n' +
        '         ▼\n' +
        '[Commercial Livestock Farm] ─(Direct / Coop)─▶ [Abattoir / Cold Processor]\n' +
        '                                                        │\n' +
        '                                       (Grading, Cut-Ups, Packaging, Cold Van)\n' +
        '                                                        │\n' +
        '                                                        ▼\n' +
        '                                     [Supermarkets / Hotels / Family Kitchens]',
      description: 'Each clean value-adding link increases product shelf life, food safety, and market reach.',
    },
    workedExamples: [
      {
        problem: 'A goat leaves a Katsina market weighing 32.0 kg and arrives in Lagos after 36 hours without water weighing 28.8 kg. Calculate transport shrinkage %, and explain how cold-chain carcass shipping cuts this loss.',
        steps: [
          'Weight Lost = 32.0 − 28.8 = 3.2 kg.',
          'Shrinkage % = (3.2 ÷ 32.0) × 100% = 10.0%.',
          'Why cold carcass shipping helps: Slaughtering hygienically at origin abattoirs removes 45–50% non-edible gut/waste weight first, packs dense chilled/frozen meat neatly in refrigerated vans without animal stress, eliminates deaths, and turns hides/bones into local Kano/Katsina value!',
        ],
        answer: '10.0% live shrinkage loss; hygienic origin slaughter plus refrigerated meat transport eliminates live stress, deaths, and wasted haulage space.',
      },
      {
        problem: 'Compare selling 1,000 live broilers at ₦5,200 each versus dressing & smoking them (₦300 processing cost/bird) for retail sale at ₦6,800 each.',
        steps: [
          'Live Sale Revenue = 1,000 × ₦5,200 = ₦5,200,000.',
          'Value-Added Smoked Gross = 1,000 × ₦6,800 = ₦6,800,000.',
          'Less Processing Cost = 1,000 × ₦300 = ₦300,000  ──▶  Net Smoked Value = ₦6,500,000.',
          'Extra Value-Added Margin = ₦6,500,000 − ₦5,200,000 = +₦1,300,000 extra profit (+25%)!',
        ],
        answer: 'Dressing and smoking adds +₦1,300,000 extra net revenue across the 1,000-bird batch.',
      },
    ],
    keyPoints: [
      'A livestock value chain links feed/breeder inputs through farms, abattoirs, cold logistics, and retail consumers.',
      'Weighing scales and clear egg/meat grading beat subjective eyeball haggling for honest producer pay.',
      'Aligning fattening schedules with Eid-el-Kabir and Christmas spikes captures seasonal premiums.',
      'Value addition (cut-up frozen packs, smoked birds, bottled yoghurt) prevents distress dumping during gluts.',
      'Livestock cooperatives cut input prices, share cold rooms, and strengthen farmer bargaining power.',
    ],
    topicSummary:
      'Strategic livestock marketing replaces distress live-selling with scale grading, festive fattening calendars, cooperative cold chains, and profitable value addition.',
    practiceQuestions: [
      { question: 'Calculate Farmer Share % if a poultry farmer sells dressed chicken at ₦4,200/kg farm-gate and a supermarket retails it at ₦5,600/kg.', answer: '75.0% (marketing margin = ₦1,400/kg).', explanation: '(4,200 / 5,600) × 100 = 75.0%.' },
      { question: 'Name three value-added products made from surplus fresh eggs or raw cow milk.', answer: 'Pasteurised liquid/powdered egg, bottled yoghurt, wara/cheese, and butter/ghee.', explanation: 'Each dramatically extends shelf life.' },
      { question: 'Why is slaughtering cattle near Northern grazing belts and shipping chilled carcasses southward often better than hauling live cattle in open trucks?', answer: 'Eliminates live transit deaths, 8–12% stress shrinkage, road-crush bruises, and wasted truck payload spent hauling heavy gut wastes.', explanation: 'Refrigerated vans carry nearly double the edible meat per trip.' },
      { question: 'Mention two functions performed positively by rural livestock aggregators/middlemen.', answer: 'Assembling scattered small-farm herds into full truckloads and absorbing long-distance transport and price-swing risks.', explanation: 'Middlemen only hurt farmers when monopolizing credit unfairly.' },
      { question: 'Give two ways a cooperative society lowers costs for smallholder poultry farmers.', answer: 'Bulk-buying maize/soya feed directly from silos at wholesale rates and sharing cold storage/veterinary visits.', explanation: 'Scale lowers unit production costs.' },
      { question: 'List three egg quality classes/sizes sorted before packaging.', answer: 'Jumbo/Extra-Large, Large, Medium, and Small (plus cracked/seconds separated).', explanation: 'Uniform tray sizing attracts premium supermarket buyers.' },
    ],
  },
  {
    id: 'sss-animal-husb-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'Third Term',
    order: 23,
    title: 'Government Livestock Policies',
    summary:
      'Nigeria’s National Livestock Transformation Plan (NLTP), grazing reserves vs ranching, Veterinary Quarantine & Import Ban policies, NAPRI/NVRI research roles, ACGSF credit, and farmer-herder peace frameworks.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Individual farmers cannot build national quarantine borders, eradicate rinderpest continent-wide, enforce import bans against dumped foreign chicken, or resolve transhumance grazing clashes alone! Government livestock policy shapes veterinary disease security, soft agricultural credit, breeding research institutes (NAPRI & NVRI), and Nigeria’s shift from nomadic trekking toward modern settled ranching.',
    definitions: [
      { term: 'National Livestock Transformation Plan (NLTP)', meaning: 'Federal-state policy framework guiding Nigeria’s transition from extensive open grazing toward productive settled ranches, grazing reserves, pasture banks, dairy hubs, and peacebuilding.' },
      { term: 'Quarantine & Border Biosecurity', meaning: 'Mandatory holding/testing of imported or trans-border livestock at port/border posts (e.g., 14–30 days) to block exotic plagues like foot-and-mouth strains or avian flu.' },
      { term: 'NAPRI & NVRI', meaning: 'NAPRI (National Animal Production Research Institute, Shika-Zaria) develops improved breeds/pastures (like ShikaBrown layers); NVRI (National Veterinary Research Institute, Vom) produces livestock vaccines!' },
      { term: 'ACGSF & NIRSAL', meaning: 'Agricultural Credit Guarantee Scheme Fund & NIRSAL de-risk commercial bank loans for livestock farmers via partial credit guarantees and interest rebates.' },
      { term: 'Import Substitution & Poultry Protection', meaning: 'Tariffs and border restrictions on frozen poultry and milk imports designed to protect domestic Nigerian farms and hatcheries from cheap foreign dumping.' },
    ],
    formulas: [
      { label: 'Policy Pillars Summary', expression: 'Research & Vaccines (NVRI/NAPRI) + Border Quarantine + Settled Ranches (NLTP) + De-Risked Finance (ACGSF) = Food Security!', notes: 'Missing ANY pillar weakens national self-sufficiency in meat, milk, and eggs.' },
      { label: 'Nigeria Dairy Self-Sufficiency Gap', expression: 'Settled Fed Dairy Ranches (~10–15 L/day/cow)  vs  Nomadic Trekking Cows (~1–2 L/day/cow)', notes: 'Ranching + artificial insemination + pasture banks multiply milk yield 5–8×!' },
    ],
    sections: [
      {
        heading: 'Research Institutes, Vaccine Security & Border Biosecurity',
        paragraphs: [
          'Two historic Nigerian institutes underpin livestock science: NVRI Vom (Plateau State) manufactures billions of reliable doses of Newcastle, Gumboro, PPR, CBPP, and Blackquarter vaccines tailored to local strains, while NAPRI Shika (Kaduna State) bred the famous Nigerian ShikaBrown laying hen and high-yielding Shika pastures.',
          'Nigeria’s Animal Diseases (Control) Act requires veterinary movement permits, meat inspection stamps at registered abattoirs, mandatory outbreak reporting (especially avian influenza and anthrax), and border quarantine inspections so smuggled cattle do not spark nationwide epidemics.',
        ],
      },
      {
        heading: 'Settled Ranching (NLTP), Credit Access & Extension Reforms',
        paragraphs: [
          'Climate drought across the Sahel pushes nomadic pastoralists steadily southward into farmland belts—sparking tragic farmer-herder crop-destruction conflicts. Policies like the NLTP promote voluntary state-owned ranches stocked with boreholes, veterinary clinics, hydroponic/silage fodder banks, and milk collection chillers so pastoralists earn far higher dairy incomes without damaging neighbours’ maize farms.',
          'Complemented by the Bank of Agriculture (BOA), CBN/ACGSF loan guarantees, school-feeding egg procurement programs, and ADP veterinary extension officers, effective livestock policy bridges laboratory science cleanly to rural livelihoods.',
        ],
      },
    ],
    typesList: [
      { name: 'Disease Control & Quarantine Laws', description: 'Animal Diseases (Control) Act, Meat Inspection Laws, border quarantine stations.', example: 'Mandates culling + compensation during highly pathogenic Avian Influenza outbreaks.' },
      { name: 'Research & Breeding Institutions', description: 'NVRI Vom (vaccines/diagnostics), NAPRI Shika (ShikaBrown layers, crossbred cattle), NITR (tsetse/trypanosomiasis control).', example: 'NITR fights tsetse flies across Middle Belt pasture zones.' },
      { name: 'Credit & Market Policies', description: 'BOA soft loans, ACGSF guarantees, National School Feeding Egg Program, frozen poultry import bans.', example: 'School feeding creates steady weekly egg demand for smallholder women!' },
    ],
    characteristics: [
      'NVRI Vom serves as Nigeria’s premier veterinary vaccine producer and national diagnostic reference lab.',
      'NAPRI Shika leads livestock genetics, artificial insemination, and pasture seed research.',
      'Transitioning from nomadic open grazing to settled paddock ranching solves both low milk yields and farmer-herder conflict.',
      'Border smuggling undermines both import-protection tariffs and national disease quarantine barriers.',
    ],
    advantages: [
      'Local NVRI vaccines save scarce foreign exchange and preserve cold-chain potency.',
      'Settled ranches with boreholes and silage multiply cow calving and milk yields while keeping peace.',
      'Guaranteed egg off-take and ACGSF loan guarantees bring youth and women into poultry farming.',
    ],
    disadvantages: [
      'Porous land borders allow uninspected cattle and smuggled frozen chicken to bypass quarantine.',
      'Delayed veterinary funding and poor extension vehicle fleets slow rapid outbreak containment.',
      'Smallholder farmers still struggle with strict bank collateral rules despite guarantee schemes.',
    ],
    table: {
      title: 'Key Nigerian Livestock Policy Institutions & Mandates',
      headers: ['Institution / Policy', 'Location / Scope', 'Core Function in Livestock Sector'],
      rows: [
        ['NVRI (National Vet Research Inst.)', 'Vom, Plateau State', 'Produces animal vaccines (ND, IBD, PPR, CBPP) & diagnoses outbreaks'],
        ['NAPRI (Animal Production Inst.)', 'Shika, Zaria', 'Breeds improved livestock (ShikaBrown hen) & pasture/forage research'],
        ['NITR (Trypanosomiasis Inst.)', 'Kaduna', 'Controls tsetse fly & nagana/sleeping sickness opening lush pastures'],
        ['NLTP (Livestock Transformation)', 'Federal / States', 'Establishes modern pasture-fed ranches, dairy hubs & peace frameworks'],
        ['ACGSF / Bank of Agriculture', 'Nationwide', 'Provides subsidized credit guarantees & soft agricultural loans'],
      ],
    },
    diagram: {
      title: 'Public Policy Ecosystem Supporting Livestock Farms',
      ascii:
        '         [Border Quarantine & Import Rules]\n' +
        '                        │\n' +
        '[NVRI Vaccines] ──▶ [NIGERIAN LIVESTOCK FARM] ◀── [NAPRI Breeds & Pasture]\n' +
        '                        ▲\n' +
        '         [BOA / ACGSF Loans + NLTP Ranches & Vet Extension]',
      description: 'Integrated public research, finance, quarantine, and ranch infrastructure safeguard farm profitability.',
    },
    workedExamples: [
      {
        problem: 'Explain three economic and social gains Nigeria achieves by transitioning from nomadic open grazing to settled pasture ranches.',
        steps: [
          'Productivity Jump: Settled cows avoid 20 km/day calorie-wasting walks, eat silage/concentrates, and lift milk yield from ~1.5 L to 10+ L/day!',
          'Conflict Resolution: Fenced pastures stop cattle trampling neighbouring maize/cassava fields, restoring rural peace.',
          'Disease & Genetics Control: Controlled ranches enable clean tick dipping, timely vaccinations, and artificial insemination with high-yield bulls.',
        ],
        answer: 'Multiplied milk/beef output, elimination of farmer-herder crop conflicts, and effective tick/disease/breeding control.',
      },
      {
        problem: 'Distinguish cleanly between the primary mandates of NVRI (Vom) and NAPRI (Shika).',
        steps: [
          'NVRI (National Veterinary Research Institute, Vom): Focuses on animal HEALTH—diagnosing plagues and manufacturing livestock vaccines.',
          'NAPRI (National Animal Production Research Institute, Shika): Focuses on ANIMAL GENETICS, NUTRITION & PASTURES—developing breeds like ShikaBrown hens and high-protein forages.',
        ],
        answer: 'NVRI Vom specializes in animal vaccines and disease diagnostics; NAPRI Shika specializes in livestock breeding, nutrition, and pastures.',
      },
    ],
    keyPoints: [
      'NVRI (Vom) produces Nigeria’s livestock vaccines; NAPRI (Shika) develops improved livestock breeds and pastures.',
      'Border quarantine and movement permits prevent contagious diseases like avian flu and foot-and-mouth from spreading.',
      'The NLTP supports settled ranching, fodder banks, and boreholes to resolve farmer-herder clashes and lift dairy yield.',
      'ACGSF, NIRSAL, and Bank of Agriculture expand affordable credit for young agripreneurs.',
      'Domestic poultry import tariffs protect local hatcheries, maize farmers, and rural jobs—provided borders are enforced.',
    ],
    topicSummary:
      'Sound veterinary quarantine, NVRI/NAPRI science, settled NLTP ranch infrastructure, and de-risked farm credit form the backbone of Nigeria’s livestock food security.',
    practiceQuestions: [
      { question: 'Where is NVRI located and what critical input does it supply to Nigerian farmers?', answer: 'Vom, Plateau State; it manufactures animal vaccines (Newcastle, Gumboro, PPR, CBPP, Anthrax) and runs disease diagnostics.', explanation: 'Vital pillar of national veterinary biosecurity.' },
      { question: 'Name the famous Nigerian commercial laying hen breed developed at NAPRI Shika.', answer: 'ShikaBrown.', explanation: 'Adapted to tropical heat while laying brown commercial eggs reliably.' },
      { question: 'State two ways settled ranching benefits pastoralists compared with nomadic grazing.', answer: 'Higher milk/calf yields due to saved walking energy and rich silage, plus peaceful coexistence without crop-damage disputes.', explanation: 'Also simplifies artificial insemination and veterinary dipping.' },
      { question: 'Why does the Federal Government restrict frozen chicken imports?', answer: 'To protect domestic poultry farms, feed millers, and maize growers against subsidized foreign meat dumping.', explanation: 'Supports millions of local agribusiness jobs.' },
      { question: 'What is the role of quarantine stations at international livestock borders?', answer: 'Isolate and test incoming animals for 14–30 days to stop contagious foreign diseases from entering domestic herds.', explanation: 'Blocks trans-boundary epidemics like FMD or rinderpest.' },
      { question: 'Identify the full meaning of ACGSF in Nigerian agricultural finance.', answer: 'Agricultural Credit Guarantee Scheme Fund.', explanation: 'Helps guarantee commercial bank farm loans.' },
    ],
  },
  {
    id: 'sss-animal-husb-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-animal-husb',
    term: 'Third Term',
    order: 24,
    title: 'Third Term WAEC Animal Husb Review',
    summary:
      'Complete WAEC/NECO Animal Husbandry synthesis: Ruminant vs non-ruminant anatomy, Pearson Square ration balancing, livestock genetics & AI, notifiable disease prophylaxis, farm arithmetic (FCR, Hen-Day %, Dressing %), and specimen identification mastery.',
    readMinutes: 18,
    notes: [],
    introduction:
      'WAEC and NECO Animal Husbandry reward candidates who connect barn practice cleanly with biological science and fast farm calculations! Whether Paper 3 hands you a fresh cattle rumen vs chicken gizzard, asks for a Pearson Square grower mix, probes Newcastle vs Coccidiosis symptoms, or tests micro-livestock handling—this capstone synthesizes every high-yield concept for an A1 finish!',
    definitions: [
      { term: 'Ruminant vs Monogastric (Pseudo-Ruminant)', meaning: 'Ruminants (cattle, sheep, goats) have 4-chamber stomachs (Rumen, Reticulum, Omasum, Abomasum) fermenting cellulose; Monogastrics (pigs, poultry) have single simple stomachs (poultry add crop + gizzard); Rabbits are hindgut pseudo-ruminants practising coprophagy.' },
      { term: 'Biosecurity & Quarantine Triad', meaning: 'Isolation (new stock kept separate 21–30 days), Traffic Control (footbaths, visitor bans), and Sanitation/Vaccination (clean water + NVRI schedules).' },
      { term: 'Notifiable Disease', meaning: 'Deadly fast-spreading contagion (Anthrax, Avian Influenza, Foot-and-Mouth, Rinderpest history) that MUST be reported immediately to state veterinary authorities by law.' },
      { term: 'Zoonosis', meaning: 'Infectious disease naturally transmitted between vertebrate animals and humans (e.g., Anthrax, Rabies, Bovine TB, Brucellosis, Bird Flu).' },
      { term: 'Dry Matter Intake (DMI)', meaning: 'Feed weight stripped of all water content—standard benchmark ensuring rations compare high-moisture silage fairly against dry concentrates.' },
    ],
    formulas: [
      { label: 'Core WAEC Paper 2/3 Calculations Master Pack', expression: '1) Pearson Square: Cross-subtract |Feed% − Target%| along diagonals!\n2) FCR = Feed Consumed (kg) ÷ Live Weight Gain (kg)\n3) Dressing % = (Dressed Carcass ÷ Live Weight) × 100%\n4) Hen-Day % = (Eggs Today ÷ Live Hens) × 100%\n5) Mortality % = (Total Dead ÷ Starting Count) × 100%', notes: 'ALWAYS show formula first, substitute units clearly, and double-check decimal places!' },
      { label: 'High-Frequency Livestock Gestation & Incubation Table', expression: 'Hen: 21d | Duck/Turkey: 28d | Rabbit: 31d | Sow: 114d (3m-3w-3d) | Ewe/Doe: 150d | Cow: 280–285d', notes: 'Memorize 21-31-114-150-283 cleanly—appears almost every WAEC year!' },
    ],
    sections: [
      {
        heading: 'Mastering Specimen Identification (WAEC Practical Paper 3)',
        paragraphs: [
          'Practical Animal Husbandry routinely places real specimens on the laboratory bench: Maize, Soybean meal, Fishmeal, Oyster shell, Bone meal, Tick/Louse/Roundworm jars, Candler/Egg tray, Burdizzo/Elastrator, Ear tag, Milking bucket, Hay/Silage, and Chicken Crop/Gizzard vs Cattle Rumen ("honeycomb" reticulum vs "towel" rumen).',
          'For EVERY specimen, prepare crisp 4-part answers: (1) Common Name & Class, (2) Primary Function/Nutrient or Damage Caused, (3) One Processing/Handling Precaution (e.g., roast soybean to destroy trypsin inhibitor; NEVER open an anthrax-suspect carcass!), and (4) Economic Importance on the farm.',
        ],
      },
      {
        heading: 'Exam-Proof Distinctions That Earn Full Marks',
        paragraphs: [
          'Avoid classic WAEC mark traps: Distinguish Flushing (before mating for twin eggs) from Steaming-Up (late pregnancy for birth weight + colostrum); distinguish Bone Meal (Ca + P) from Oyster Shell (mostly pure Ca); distinguish Vaccination (preventive antibodies before outbreak) from Medication/Antibiotics (curative treatment of bacterial illness); and remember Coccidiosis is a PROTOZOAN (Eimeria), Gumboro/Newcastle/PPR are VIRAL, and Anthrax/CBPP/Fowl Typhoid are BACTERIAL!',
          'Never confuse Artificial Insemination benefits (eliminates venereal disease and stretches top bull semen to thousands of cows) with Breeding soundness errors (always detect heat standing-reflex accurately using teaser/AM-PM rule!).',
        ],
      },
    ],
    typesList: [
      { name: 'Disease Causal Agent Shortcuts', description: 'Viral (Newcastle, IBD/Gumboro, PPR, FMD); Bacterial (Anthrax, CBPP, Brucellosis, Pullorum); Protozoan (Coccidiosis, Trypanosomiasis).', example: 'Viral plagues CANNOT be cured by antibiotics—prevent ONLY via strict vaccination!' },
      { name: 'Digestive Chamber Highlights', description: 'Rumen (microbial fermentation), Reticulum (honeycomb traps nails/hardware), Omasum (water squeezing), Abomasum (true acid enzyme stomach).', example: 'Only Abomasum corresponds biologically to the pig/human simple stomach!' },
      { name: 'Restraint & Management Tools', description: 'Burdizzo/Elastrator (bloodless castration), Trocar & Cannula (relieves acute frothy bloat gas in cattle), Candler (egg check), Nose Ring (bull restraint).', example: 'Always pierce the LEFT flank hollow triangle cautiously with a trocar during emergency bloat!' },
    ],
    characteristics: [
      'Colostrum (first yellowish milk 1–3 days post-birth) transfers irreplaceable maternal antibodies across newborn gut walls within the first 24 hours.',
      'Standing heat ("mounts standing still") lasts only ~12–18 hours in cows—follow AM-PM AI insemination timing.',
      'Never open the carcass of a cattle sudden-death bleeding dark unclotted blood from nose/anus—burn/deep-bury with lime immediately (Anthrax suspect!).',
      'Poultry lack teeth; swallowed pebbles/grit inside muscular gizzard grind whole grains mechanically.',
    ],
    advantages: [
      'Mastering core calculations (FCR, Pearson Square, Dressing %, Hen-Day %) secures near-automatic full marks in Section B essays.',
      'Organizing specimens by Nutrients, Diseases, Tools, and Anatomy accelerates Paper 3 recall.',
      'Real farm integration turns WAEC knowledge directly into profitable backyard agribusiness.',
    ],
    disadvantages: [
      'Confusing causative agents (e.g., prescribing penicillin for viral Newcastle or IBD) loses marks rapidly.',
      'Omitting units (kg, %, days) inside worked farm calculations forfeits calculation method marks.',
      'Relying solely on rote words without explaining why ("destroy trypsin inhibitor by toasting", "prevent zoonotic anthrax spores") misses Grade A1 explanation points.',
    ],
    table: {
      title: 'High-Yield WAEC Specimen & Tool Quick-Recall Sheet',
      headers: ['Specimen / Tool', 'Key Identification Clue', 'Primary Farm Use', 'Critical Exam Precaution'],
      rows: [
        ['Reticulum', 'Inner honeycomb hexagon lining', 'Traps swallowed nails/wire from damaging heart', 'Contrast against towel-like Rumen & true Abomasum'],
        ['Trocar & Cannula', 'Sharp metal spike inside hollow sleeve', 'Punctures left rumen flank to vent emergency bloat gas', 'Withdraw trocar immediately leaving cannula venting slowly'],
        ['Burdizzo / Elastrator', 'Heavy blunt pincer / tight rubber-ring pliers', 'Bloodless castration / tail docking', 'Crush one spermatic cord at a time—never across scrotal base'],
        ['Oyster Shell vs Bone Meal', 'Flaky white shell vs dull grey powder', 'Oyster = Ca for shells; Bone = Ca + P for skeletons', 'Do not feed 4% Layer Ca mash to starter chicks!'],
        ['Foot-Bath + Disinfectant', 'Shallow doorway trough', 'Biosecurity against tracking Newcastle/IBD on boots', 'Change dirty organic-fouled disinfectant regularly'],
      ],
    },
    diagram: {
      title: 'Four-Chambered Ruminant Stomach Anatomy',
      ascii:
        'Oesophagus ──▶ [1. RUMEN: Microbial Cellulose Vat] ◀──▶ [2. RETICULUM: Honeycomb Hardware Trap]\n' +
        '                                │                                     (Regurgitates Cud!)\n' +
        '                                ▼\n' +
        '               [3. OMASUM: Manyplies Water Squeeze] ──▶ [4. ABOMASUM: True Acid Stomach] ──▶ Small Intestine',
      description: 'Only the fourth chamber (Abomasum) secretes pepsin and HCl like a monogastric simple stomach.',
    },
    workedExamples: [
      {
        problem: 'Formulate 120 kg of 16% CP pig grower mash using Maize (9% CP) and Groundnut Cake GNC (44% CP) via Pearson Square, then compute feed cost if Maize costs ₦650/kg and GNC costs ₦950/kg.',
        steps: [
          'Diagonal differences around 16%: Maize Parts = |44 − 16| = 28 parts; GNC Parts = |9 − 16| = 7 parts.',
          'Total Parts = 28 + 7 = 35 parts.',
          'Maize Weight = (28 ÷ 35) × 120 kg = 0.80 × 120 = 96 kg.',
          'GNC Weight = (7 ÷ 35) × 120 kg = 0.20 × 120 = 24 kg.',
          'Feed Cost = (96 × ₦650) + (24 × ₦950) = ₦62,400 + ₦22,800 = ₦85,200.',
        ],
        answer: '96 kg Maize + 24 kg GNC (120 kg at 16% CP) costing ₦85,200.',
      },
      {
        problem: 'A veterinary officer finds a goat dead overnight with dark unclotted tarry blood oozing from nostrils and anus. State the likely notifiable disease, its causal organism, and why the carcass MUST NOT be opened.',
        steps: [
          'Likely Disease: Anthrax (acute septicaemic zoonosis).',
          'Causal Organism: Bacillus anthracis (spore-forming bacterium).',
          'Why DO NOT open: Exposing blood to open oxygen turns bacteria into virtually indestructible heat-resistant spores that contaminate soil for decades and fatally infect handlers via skin cuts or inhalation!',
        ],
        answer: 'Anthrax caused by Bacillus anthracis; keep carcass unopened and burn or deep-bury ≥2 m under quicklime immediately.',
      },
    ],
    keyPoints: [
      'Memorize gestation/incubation durations: Chicken 21d, Rabbit 31d, Pig 114d, Sheep/Goat 150d, Cow 283d.',
      'Ruminants digest cellulose via microbes inside the Rumen; only the Abomasum matches a simple stomach.',
      'Show clear formulas and units for Pearson Square, FCR, Hen-Day %, Mortality %, and Dressing %.',
      'Classify viral (Newcastle, Gumboro, PPR), bacterial (Anthrax, CBPP), and protozoan (Coccidiosis, Nagana) threats cleanly.',
      'Never open Anthrax-suspect carcasses, always administer colostrum within 24 hours, and practise strict biosecurity.',
    ],
    topicSummary:
      'Comprehensive mastery of anatomy, genetics, ration arithmetic, disease prevention, specimen identification, and farm economics prepares candidates for top WAEC/NECO Animal Husbandry scores.',
    practiceQuestions: [
      { question: 'Which chamber of a cow’s stomach is structurally lined like a honeycomb and traps accidentally swallowed nails?', answer: 'The Reticulum ("hardware stomach").', explanation: 'Sits close to the diaphragm and catches heavy metal objects.' },
      { question: 'Calculate the Dressing % of a ram weighing 40 kg live that produces an 18.8 kg chilled carcass.', answer: '47.0%', explanation: '(18.8 / 40) × 100 = 47.0%.' },
      { question: 'Name the causal organism of poultry coccidiosis and give two clear farm symptoms.', answer: 'Protozoan (Eimeria species); symptoms include bloody/brownish watery droppings, ruffled feathers, pale combs, and huddled chicks.', explanation: 'Controlled by dry litter + amprolium/toltrazuril coccidiostats.' },
      { question: 'What is the gestation period of (a) a pig sow and (b) a goat doe?', answer: '(a) ~114 days (3 months, 3 weeks, 3 days); (b) ~150 days (5 months).', explanation: 'Standard reproductive benchmarks for livestock breeding records.' },
      { question: 'Why must calves, piglets, and lambs suckle colostrum within the first 6–24 hours of life?', answer: 'Newborn gut walls absorb large maternal antibodies (immunoglobulins) intact only during the first day before gut closure—conferring vital passive immunity.', explanation: 'Also provides vitamin A and gentle laxative action clearing meconium.' },
      { question: 'Name the surgical emergency tool used on a bloated cow’s left flank and state its exact purpose.', answer: 'Trocar and cannula; punctures the distended rumen through the left paralumbar fossa to release trapped lethal gas safely.', explanation: 'Acute frothy bloat suffocates cows quickly if unvented.' },
    ],
  },
];
