import type {ExtraSubjectTopic} from '../../types';

export const HOME_EC_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-home-ec-t1-s1',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'First Term',
    order: 1,
    title: 'Personal Grooming & Puberty Hygiene',
    summary: 'Overview of personal grooming, skin/hair/nail/oral care, neat dressing, body-odour control, and confident self-care habits for Nigerian teenagers.',
    readMinutes: 9,
    introduction:
      'Stepping into junior secondary school means growing independence—and **personal grooming** becomes your very first polite introduction before you say a word! Clean uniform, fresh breath, neat hair, and trimmed nails radiate quiet confidence.',
    definitions: [
      { term: 'Personal Grooming', meaning: 'Daily care routines keeping your body, hair, teeth, clothes, and shoes clean, neat, and pleasant.' },
      { term: 'Body Odour', meaning: 'Unpleasant smell caused when harmless skin bacteria break down trapped warm sweat—prevented easily by soap bathing!' },
      { term: 'Deodorant / Antiperspirant', meaning: 'Clean products keeping underarms dry and fresh after bathing (never spray perfume OVER dirty sweat!).' },
      { term: 'Uniform Maintenance', meaning: 'Washing shirts, socks, and underwear frequently, pressing collars crisply, and polishing school shoes cleanly.' },
      { term: 'Hair & Scalp Care', meaning: 'Washing hair regularly, keeping braids/low-cuts neat, and avoiding sharing combs or hair clippers.' },
      { term: 'Nail Hygiene', meaning: 'Trimming fingernails short and scrubbing dirt underneath so food germs never hide near your mouth.' },
    ],
    formulas: [
      { label: 'Core Freshness Rule', expression: 'Soap + Clean Water Bath (Morning & Evening)  →  Clean Underwear  →  Crisp Uniform!', notes: 'Spraying strong body perfume over unwashed armpits creates an even worse mix!' },
    ],
    notes: [
      'Change **cotton socks and underwear daily**—damp unwashed fabric breeds painful fungal rashes (*athlete’s foot* and *jock itch*) in warm tropical weather!',
    ],
    sections: [
      {
        heading: 'Caring for Skin & Hair in Nigerian Weather',
        paragraphs: [
          'During humid rainy months, bathe thoroughly twice daily paying extra attention to armpits, neck, groin, and between toes. During dry dusty **Harmattan**, apply gentle petroleum jelly or shea butter/lotion so lips and heels never crack painfully!',
        ],
      },
      {
        heading: 'Confidence Without Expensive Brands',
        paragraphs: [
          'Neatness does NOT require costly imported perfumes! Ordinary bathing soap, clean ironed modest clothes, polished shoes, and a bright smile win instant respect anywhere.',
        ],
      },
    ],
    typesList: [
      { name: 'Morning Routine', description: 'Bath, brush teeth, comb/brush hair, clean socks, crisp uniform.' },
      { name: 'After-Play / Evening', description: 'Rinse off dust & sweat before bed, brush teeth again.' },
      { name: 'Weekly Care', description: 'Trim nails short, wash combs/hairbrushes, air shoes in sun.' },
    ],
    characteristics: [
      'Keep breath fresh by brushing teeth AND gently cleaning your tongue.',
      'Air school shoes dry after heavy rainstorms to stop sour smells.',
    ],
    advantages: [
      'Neat personal grooming boosts self-esteem, health, friendships, and teacher respect.',
    ],
    disadvantages: [
      'Poor hygiene spreads ringworm, dandruff, cavities, and invites teasing.',
    ],
    table: {
      title: 'Daily Personal Grooming Checklist',
      headers: ['Body Area', 'Daily / Weekly Habit', 'Why It Matters'],
      rows: [
        ['Skin & Underarms', 'Soap bath 2× daily + dry well', 'Stops body odour & fungal rashes'],
        ['Teeth & Tongue', 'Brush morning & night (fluoride)', 'Prevents cavities & bad breath'],
        ['Fingernails', 'Trim short weekly & scrub', 'Blocks stomach/cholera germs'],
        ['Uniform & Socks', 'Wash & change underwear daily', 'Prevents sweat skin irritation'],
      ],
    },
    diagram: {
      title: 'Five Pillars of Neat Grooming',
      ascii:
        '   [Clean Skin] + [Fresh Teeth] + [Short Nails] + [Neat Hair] + [Crisp Clothes]\n' +
        '                                    ▼\n' +
        '                     Healthy Confident Student!',
      description: 'Simple inexpensive daily hygiene outperforms fancy perfumes every time.',
    },
    workedExamples: [
      {
        problem: 'A classmate sprays strong perfume heavily after football practice without showering, hoping to hide sweat smell. Explain kindly why this fails and suggest the smarter routine.',
        steps: [
          'Perfume only masks odour briefly while sweat bacteria keep multiplying rapidly underneath—mixing into a harsh unpleasant smell.',
          'Smarter habit: wash with soap + clean water (or wet towel wipe), dry completely, apply light deodorant, and wear a fresh dry shirt!',
        ],
        answer: 'Soap bath + dry towel + fresh clothes beat spraying perfume over sweat.',
      },
    ],
    keyPoints: [
      'Bathe twice daily with soap, focusing on sweat folds and drying completely.',
      'Change socks and underwear daily; brush teeth and tongue morning and night.',
      'Never share combs, towels, sponges, or toothbrushes.',
    ],
    topicSummary: 'Consistent soap bathing, oral care, trimmed nails, and crisp uniforms build lasting health and quiet confidence.',
    practiceQuestions: [
      { question: 'What actually causes unpleasant body odour when people sweat heavily?', options: ['Clean water alone', 'Harmless skin bacteria breaking down trapped sweat', 'Ironing clothes', 'Short fingernails'], answer: 'Harmless skin bacteria breaking down trapped sweat', explanation: 'Soap bathing stops bacteria feeding on stale sweat.' },
      { question: 'Why is spraying heavy perfume straight over unwashed armpits a poor grooming habit?', options: ['Stains shoes', 'Mixes badly with multiplying sweat bacteria without removing dirt', 'Fixes tooth decay', 'Kills mosquitoes'], answer: 'Mixes badly with multiplying sweat bacteria without removing dirt', explanation: 'Clean skin must always come before deodorant.' },
      { question: 'Which dry-season Nigerian weather calls for gentle moisturizing lotion/shea butter and lip balm?', options: ['Flooding monsoon', 'Dry dusty Harmattan', 'Heavy fog only', 'Sea breeze'], answer: 'Dry dusty Harmattan', explanation: 'Prevents painful cracked lips and dry flaky skin.' },
      { question: 'Why should students keep fingernails trimmed short and scrubbed clean?', options: ['Writes faster', 'Removes hidden dirt and germs that enter the mouth while eating', 'Looks expensive', 'Prevents sweat'], answer: 'Removes hidden dirt and germs that enter the mouth while eating', explanation: 'Protects against diarrhoea and worm infections.' },
      { question: 'How often should school socks and cotton underwear be changed?', options: ['Once a month', 'Once a week', 'Daily after washing', 'Only during exams'], answer: 'Daily after washing', explanation: 'Prevents fungal rashes and unpleasant odours.' },
      { question: 'Cleaning which mouth surface alongside teeth greatly improves fresh breath?', options: ['Lips only', 'The tongue gently', 'Chin skin', 'Eyebrows'], answer: 'The tongue gently', explanation: 'Removes odour-causing plaque film.' },
    ],
  },
  {
    id: 'ng-home-ec-t1-s2',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'First Term',
    order: 2,
    title: 'Scope & Importance of Home Economics',
    summary: 'Three core branches (Food & Nutrition, Home Management, Clothing & Textiles), careers for both boys and girls, and real-world entrepreneurship.',
    readMinutes: 9,
    introduction:
      'Think Home Economics is "just cooking"? Not even close! It combines **nutrition science, interior design, fashion, budgeting, childcare, and hospitality**—launching exciting high-income careers for **both men and women** worldwide!',
    definitions: [
      { term: 'Home Economics', meaning: 'Practical science teaching individuals and families how to manage food, shelter, clothing, money, and relationships wisely.' },
      { term: 'Food & Nutrition', meaning: 'Branch studying nutrients, balanced meal planning, cooking methods, baking, catering, and food safety.' },
      { term: 'Home Management', meaning: 'Branch covering cleaning, decorating, time/money budgeting, housing, and wise family consumer choices.' },
      { term: 'Clothing & Textiles', meaning: 'Branch exploring fabrics, sewing, fashion design, mending, dyeing (*Adire*), and laundry care.' },
      { term: 'Family Living / Child Care', meaning: 'Understanding healthy growth, hygiene, family harmony, and respectful communication.' },
      { term: 'Career Opportunities', meaning: 'Dietitian, executive chef, fashion designer, hotel manager, baker, interior decorator, textile scientist, teacher!' },
    ],
    formulas: [
      { label: 'Three Core Pillars of Home Economics', expression: 'Food & Nutrition   +   Home Management   +   Clothing & Textiles  =  Quality Living!', notes: 'Boys AND girls excel equally as world-famous chefs, tailors, decorators, and nutritionists!' },
    ],
    notes: [
      'Remember **Nigeria’s booming hospitality and fashion industries**—skilled bakers, event caterers, and fashion designers employ thousands of thriving youths!',
    ],
    sections: [
      {
        heading: 'How Home Economics Improves Everyday Life',
        paragraphs: [
          'Every graduate eats 3 meals daily, wears clothes, rents rooms, and spends salaries! Studying Home Economics helps families **eat healthier on smaller budgets**, keep homes sparkling clean, and avoid wasteful impulse buying.',
        ],
      },
      {
        heading: 'Breaking Stereotypes',
        paragraphs: [
          'From Michelin-star chefs to top Nigerian menswear tailors, Home Economics belongs equally to **boys and girls**—everyone deserves lifelong self-reliance!',
        ],
      },
    ],
    typesList: [
      { name: 'Food & Nutrition', description: 'Dietetics, baking, catering, food science, hospitality.' },
      { name: 'Clothing & Textiles', description: 'Fashion design, tailoring, *Adire* fabric crafts, laundry.' },
      { name: 'Home Management', description: 'Interior design, housekeeping, budgeting, consumer education.' },
    ],
    characteristics: [
      'Blends practical hands-on skills directly with biology, art, and basic accounting.',
      'Equips youth to start small profitable side-businesses immediately after school.',
    ],
    advantages: [
      'Builds healthy families, smart consumers, and self-reliant entrepreneurs.',
    ],
    disadvantages: [
      'Dismissing Home Economics leaves adults struggling with nutrition, bills, and home upkeep.',
    ],
    table: {
      title: 'Home Economics Branches & Careers',
      headers: ['Branch', 'Core Focus', 'Exciting Career Paths'],
      rows: [
        ['Food & Nutrition', 'Balanced meals, baking, hygiene', 'Chef, Nutritionist, Baker, Caterer'],
        ['Home Management', 'Budgeting, cleaning, decor', 'Hotel Manager, Interior Decorator'],
        ['Clothing & Textiles', 'Fabrics, sewing, care labels', 'Fashion Designer, Stylist, Textile Engineer'],
      ],
    },
    diagram: {
      title: 'Umbrella of Home Economics',
      ascii:
        '                 [ HOME ECONOMICS ]\n' +
        '        ┌────────────────┼────────────────┐\n' +
        ' [Food & Nutrition] [Home Mgmt] [Clothing & Textiles]',
      description: 'Three interconnected branches manage everything needed for joyful family living.',
    },
    workedExamples: [
      {
        problem: 'Name ONE thriving small business a student can launch straight from skills learned in each of the 3 branches of Home Economics.',
        steps: [
          'Food & Nutrition → healthy snack/puff-puff/baking or catering business.',
          'Home Management → professional home-cleaning, organizing, or interior-styling service.',
          'Clothing & Textiles → custom tailoring, *Adire* tie-dye, or alteration studio.',
        ],
        answer: 'Catering/baking, home organizing/decor, and fashion/tie-dye tailoring.',
      },
    ],
    keyPoints: [
      'Home Economics rests on three pillars: Food & Nutrition, Home Management, and Clothing & Textiles.',
      'Essential life skills and rewarding careers belong equally to both boys and girls.',
      'It boosts health, smart budgeting, clean homes, and entrepreneurial independence.',
    ],
    topicSummary: 'Home Economics unites nutrition science, smart home management, and clothing design to power healthy lives and creative careers.',
    practiceQuestions: [
      { question: 'Which branch of Home Economics focuses directly on fabrics, sewing stitches, and laundry care?', options: ['Food & Nutrition', 'Clothing & Textiles', 'Civil Engineering', 'Geography'], answer: 'Clothing & Textiles', explanation: 'Covers fibres, garments, and fashion design.' },
      { question: 'Which career grows directly from strong training in **Food & Nutrition**?', options: ['Pilot', 'Hospital dietitian / executive chef', 'Welder', 'Bus driver'], answer: 'Hospital dietitian / executive chef', explanation: 'Applies nutrient science and culinary skills.' },
      { question: 'Who benefits from studying Home Economics life skills in Nigerian schools?', options: ['Only girls', 'Only cooks', 'Both boys and girls equally', 'Only elders'], answer: 'Both boys and girls equally', explanation: 'Every human eats, dresses, budgets, and keeps a home.' },
      { question: 'Planning family budgets, cleaning schedules, and interior room layouts belongs under:', options: ['Home Management', 'Astronomy', 'Clothing & Textiles', 'Music'], answer: 'Home Management', explanation: 'Organizes household resources wisely.' },
      { question: 'Which Nigerian traditional textile craft fits right inside Clothing & Textiles?', options: ['Coal mining', '*Adire* tie-dye and *Aso-Oke* weaving', 'Roof trussing', 'Car tyres'], answer: '*Adire* tie-dye and *Aso-Oke* weaving', explanation: 'Proud creative textile heritage.' },
      { question: 'One major practical benefit of Home Economics to families is:', options: ['Encouraging junk food', 'Healthier meals on smarter budgets and cleaner comfortable homes', 'Spending blindly', 'Avoiding chores'], answer: 'Healthier meals on smarter budgets and cleaner comfortable homes', explanation: 'Raises overall family wellbeing.' },
    ],
  },
  {
    id: 'ng-home-ec-t1-s3',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'First Term',
    order: 3,
    title: 'Personal Hygiene & Grooming',
    summary: 'Deep dive into caring for eyes, ears, nose, teeth, feet, and hands safely, choosing gentle soap, and preventing skin/foot infections.',
    readMinutes: 9,
    introduction:
      'Every sense organ—your bright eyes, sharp ears, clean teeth, and strong feet—works tirelessly all day! Caring for each organ safely (and avoiding dangerous myths like poking ears!) protects your comfort for life.',
    definitions: [
      { term: 'Ear Safety', meaning: 'Clean ONLY the outer curved shell with a damp towel—**NEVER poke cotton buds, matchsticks, or feathers deep inside!**' },
      { term: 'Eye Care', meaning: 'Read under bright steady light, wash face gently daily, avoid rubbing dirty fingers across eyes, and limit harsh dark-room screen glare.' },
      { term: 'Foot Hygiene', meaning: 'Wash between toes, dry thoroughly, air school shoes overnight, and wear flip-flops in shared hostel showers!' },
      { term: 'Dental Plaque', meaning: 'Sticky invisible film of bacteria + sugar eating tooth enamel overnight—removed smoothly by brushing **2 minutes**!' },
      { term: 'Sweat & Skin Pores', meaning: 'Dead skin + oil + dirt block pores triggering pimples/rashes; gentle washing clears pores naturally.' },
      { term: 'Manicure / Pedicure Care', meaning: 'Cutting toenails **straight across** prevents painful ingrown toenails!' },
    ],
    formulas: [
      { label: 'Classic 2–2–2 Toothbrush Habit', expression: 'Brush 2× Daily   ×   2 Minutes Each   +   Swap Brush Every 3 Months', notes: 'Avoid harsh scrubbing sideways—gentle circular sweeps protect delicate pink gums!' },
    ],
    notes: [
      'A classic **dangerous habit**: digging deep into your ear canal with cotton swabs or hairpins packs earwax tighter against the eardrum and risks **painful tearing or hearing loss**!',
    ],
    sections: [
      {
        heading: 'Caring for Shared-Shower Feet',
        paragraphs: [
          'In boarding hostels or sports changing rooms, damp bare floors spread **athlete’s foot fungus** rapidly. Always slip on rubber slippers, dry thoroughly **between every toe**, and dust shoes dry in sunshine!',
        ],
      },
      {
        heading: 'Protecting Eyes from Strain & Dust',
        paragraphs: [
          'Never stare straight at the blinding sun or bright welding arcs; rinse blown dust gently with clean cool water (never dirty spit or random drops!); follow the **20–20–20 rule** on screens (every 20 min, gaze 20 ft away for 20 s!).',
        ],
      },
    ],
    typesList: [
      { name: 'Eyes & Ears', description: 'Bright light reading; zero poking objects deep inside ear canals.' },
      { name: 'Teeth & Gums', description: 'Gentle fluoride circles twice daily; low sugary drinks.' },
      { name: 'Hands & Feet', description: 'Dry between toes; cut toenails straight across.' },
    ],
    characteristics: [
      'Use clean handkerchiefs—never wipe runny noses on uniform sleeves.',
      'Replace frayed worn toothbrushes regularly so bristles clean effectively.',
    ],
    advantages: [
      'Protects priceless vision, hearing, smiles, and healthy skin effortlessly.',
    ],
    disadvantages: [
      'Using sharp pins in ears or sharing dirty towels invites painful infections.',
    ],
    table: {
      title: 'Safe Care of Sense Organs & Limbs',
      headers: ['Part', 'Safe Daily Care', 'Dangerous Habit to Avoid'],
      rows: [
        ['Ears', 'Wipe outer ear gently with damp cloth', 'Poking pins, matchsticks, deep buds'],
        ['Eyes', 'Bright reading light + clean wash', 'Rubbing with dusty hands / staring at sun'],
        ['Teeth', '2 min gentle fluoride brushing 2×/day', 'Sleeping after sweets without brushing'],
        ['Feet', 'Dry between toes + hostel slippers', 'Walking barefoot on damp hostel tiles'],
      ],
    },
    diagram: {
      title: '20–20–20 Eye Comfort Rule',
      ascii:
        '   Every 20 min of Reading/Screen  ─►  Look 20 ft Away  for  20 seconds!',
      description: 'Relaxes tiny focusing eye muscles preventing headaches and blurry fatigue.',
    },
    workedExamples: [
      {
        problem: 'A boarding-school student notices itchy flaky peeling skin strictly between the 4th and 5th toes. Explain the likely cause and 3 simple hygiene fixes.',
        steps: [
          'Likely **athlete’s foot** (fungal infection thriving in damp dark sweaty spaces).',
          '1. Wash feet with soap & towel **bone-dry between every toe**.',
          '2. Wear rubber slippers inside damp hostel bathrooms and clean dry cotton socks daily.',
          '3. Air shoes in sunlight and ask the school nurse for safe antifungal cream if persistent.',
        ],
        answer: 'Likely athlete’s foot—dry between toes, use slippers, clean socks & sun-dry shoes.',
      },
    ],
    keyPoints: [
      'Never poke sharp objects, pins, or deep cotton buds into the ear canal.',
      'Cut toenails straight across and dry carefully between toes to stop fungus.',
      'Follow the 20–20–20 eye rest rule and brush teeth twice daily for 2 minutes.',
    ],
    topicSummary: 'Gentle organ-specific hygiene protects sharp vision, safe hearing, healthy smiles, and fungus-free skin.',
    practiceQuestions: [
      { question: 'What is the SAFEST way to clean your ears during daily bathing?', options: ['Poke a hairpin inside', 'Push deep matchsticks', 'Wipe ONLY the outer ear gently with a clean damp towel', 'Pour hot oil inside'], answer: 'Wipe ONLY the outer ear gently with a clean damp towel', explanation: 'Deep poking packs wax and risks eardrum injury.' },
      { question: 'How should toenails be trimmed to prevent painful ingrown nails?', options: ['Deeply rounded into corners', 'Straight across cleanly', 'Torn off by hand', 'Never trimmed'], answer: 'Straight across cleanly', explanation: 'Prevents sharp nail edges poking into side skin.' },
      { question: 'Why should students wear rubber slippers inside shared boarding-school bathrooms?', options: ['Run faster', 'Protects feet from picking up fungal athlete’s foot off wet floors', 'Makes noise', 'Adds height'], answer: 'Protects feet from picking up fungal athlete’s foot off wet floors', explanation: 'Fungi thrive in damp warm communal floors.' },
      { question: 'In the **20–20–20** eye care rule, every 20 minutes of close reading you should:', options: ['Rub eyes hard', 'Look at something ~20 ft away for 20 seconds', 'Close eyes 20 hours', 'Turn off all light'], answer: 'Look at something ~20 ft away for 20 seconds', explanation: 'Relieves focusing muscle fatigue.' },
      { question: 'How often should you replace a worn frayed toothbrush?', options: ['Every 5 years', 'Roughly every 3 months (or after illness)', 'Never', 'Every morning'], answer: 'Roughly every 3 months (or after illness)', explanation: 'Worn bent bristles miss plaque effectively.' },
      { question: 'Sticky invisible bacteria-and-sugar film causing cavities overnight is called:', options: ['Enamel', 'Dental plaque', 'Saliva', 'Fluoride'], answer: 'Dental plaque', explanation: 'Brushing morning and night clears it cleanly.' },
    ],
  },
  {
    id: 'ng-home-ec-t1-s4',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'First Term',
    order: 4,
    title: 'Puberty, Body Changes & Dignity',
    summary: 'Normal biological changes of adolescence in boys and girls, emotional balance, menstrual hygiene with zero shame, skin care, and personal body dignity.',
    readMinutes: 10,
    introduction:
      'Growing from child to young adult is completely **normal, healthy, and exciting**! Understanding physical and emotional changes during **puberty** replaces confusion or embarrassment with calm **confidence, hygiene, and self-respect**.',
    definitions: [
      { term: 'Puberty / Adolescence', meaning: 'Natural growth stage (roughly ages **9–16**) when hormones transform children into physically mature young men and women.' },
      { term: 'Hormones', meaning: 'Natural chemical messengers triggering growth spurts, voice changes, oilier skin, and reproductive maturity.' },
      { term: 'Menstruation (Period)', meaning: 'Healthy monthly biological cycle in girls shedding the womb lining—**ZERO shame, ZERO dirty myth!**' },
      { term: 'Menstrual Hygiene', meaning: 'Changing clean sanitary pads/cloths every **4–6 hours**, gentle soap/water washing, wrapping used pads neatly in paper/bins (never flush!).' },
      { term: 'Self-Dignity & Boundaries', meaning: 'Respecting your own changing body and refusing inappropriate touches, mockery, or peer teasing.' },
      { term: 'Emotional Changes', meaning: 'Temporary mood swings, shyness, or craving independence—calmed by rest, trusted parent talk, and sports!' },
    ],
    formulas: [
      { label: 'Healthy Puberty Mindset', expression: 'Normal Biology  +  Extra Clean Hygiene  +  Respect for Others  =  Confident Growth!', notes: 'Boys and girls grow on **different personal timelines**—never tease anyone for being taller, shorter, early, or late!' },
    ],
    notes: [
      'A **menstruating girl is healthy, clean, and strong**! Classmates—especially boys—should show mature **respect and empathy**, never teasing or embarrassment!',
    ],
    sections: [
      {
        heading: 'Changes in Boys vs Girls (and Both!)',
        paragraphs: [
          '**Both**: rapid height growth, underarm/pubic hair, stronger sweat scent, occasional facial pimples (acne—wash gently, don’t pop!). **Boys**: deeper cracking voice, broader shoulders, facial hair, occasional wet dreams (normal!). **Girls**: breast growth, wider hips, monthly menstrual cycle.',
        ],
      },
      {
        heading: 'Safe Sanitary Disposal & Pimples Care',
        paragraphs: [
          'Wrap used sanitary pads cleanly in paper/bags inside covered waste bins—never flush down WCs (blocks pipes!). For mild acne pimples, wash face gently twice daily with mild soap; **squeezing leaves permanent dark scars**!',
        ],
      },
    ],
    typesList: [
      { name: 'Shared Changes', description: 'Growth spurt, hair growth, body scent, oilier skin, emotions.' },
      { name: 'Female Hygiene', description: 'Clean pads changed every 4–6 hrs; track cycle calmly on calendar.' },
      { name: 'Male Hygiene', description: 'Daily sweat wash, clean shaving care later, respectful voice maturity.' },
    ],
    characteristics: [
      'Extra sleep (8–9 hours) and balanced protein/fruits fuel rapid adolescent growth.',
      'Ask trusted parents, aunts, uncles, or school nurses whenever questions arise!',
    ],
    advantages: [
      'Accurate puberty education removes fear, shame, myths, and unsafe teen curiosity.',
    ],
    disadvantages: [
      'Teasing classmates over voice cracks or periods hurts dignity and school confidence.',
    ],
    table: {
      title: 'Puberty Changes Overview',
      headers: ['Change Type', 'Boys', 'Girls'],
      rows: [
        ['Voice & Frame', 'Deeper voice, broader shoulders', 'Gentle deepening, wider hips'],
        ['Skin & Hair', 'Facial/chest/body hair, sweat', 'Underarm/pubic hair, sweat'],
        ['Key Natural Event', 'Nocturnal emissions (normal!)', 'Monthly menstruation (normal!)'],
        ['Hygiene Need', 'Daily baths, clean underwear', 'Daily baths + 4–6 hr pad changes'],
      ],
    },
    diagram: {
      title: 'Four Keys to Confident Adolescence',
      ascii:
        '   [Open Trusted Talk] + [Daily Hygiene] + [Good Sleep/Food] + [Kind Respect]\n' +
        '                                      ▼\n' +
        '                      Healthy Dignified Young Adult!',
      description: 'Knowledge turns awkward growth years into proud confident development.',
    },
    workedExamples: [
      {
        problem: 'A girl gets her very first unexpected period at school and feels frightened. What calm helpful steps should happen?',
        steps: [
          'Reassure her warmly—it is completely normal healthy growing up!',
          'Help her speak quietly with a trusted female teacher/matron/nurse for a clean sanitary pad and spare clean cloth/wrap.',
          'Change pads every 4–6 hours, wrap used ones in paper into a covered bin, and inform Mum calmly at home.',
        ],
        answer: 'Calm reassurance, nurse/matron pad help, clean change every 4–6 hrs, polite privacy.',
      },
    ],
    keyPoints: [
      'Puberty changes arrive naturally on slightly different timelines—zero teasing!',
      'Menstruation is normal healthy biology; change pads every 4–6 hrs and bin wrapped neatly.',
      'Protect body dignity, avoid squeezing facial pimples, and ask trusted adults questions.',
    ],
    topicSummary: 'Accurate puberty knowledge, clean menstrual and sweat care, and mutual respect build joyful dignified adolescence.',
    practiceQuestions: [
      { question: 'What natural chemical messengers trigger body growth and voice changes during puberty?', options: ['Vitamins only', 'Hormones', 'Sweat drops', 'Antibiotics'], answer: 'Hormones', explanation: 'Guide normal physical and emotional maturation.' },
      { question: 'Roughly how often should a sanitary pad be changed during heavy daytime menstruation for clean hygiene?', options: ['Once a week', 'Every 4–6 hours', 'Only at night', 'Never'], answer: 'Every 4–6 hours', explanation: 'Prevents odour, leaks, and skin/bacterial irritation.' },
      { question: 'How should used disposable sanitary pads ALWAYS be discarded?', options: ['Flushed down school toilets', 'Thrown onto open compound', 'Wrapped neatly in paper/bag inside a covered waste bin', 'Hidden inside desks'], answer: 'Wrapped neatly in paper/bag inside a covered waste bin', explanation: 'Prevents severe WC blockages and spreads dignity.' },
      { question: 'Why should teenagers avoid squeezing or popping facial acne pimples with dirty fingernails?', options: ['Makes them disappear faster', 'Pushes infection deeper causing ugly dark permanent scars', 'Cools skin', 'Controls sweat'], answer: 'Pushes infection deeper causing ugly dark permanent scars', explanation: 'Gentle soap washing and patience clear skin safely.' },
      { question: 'Which statement about a classmate starting puberty earlier or later than friends is TRUE?', options: ['Something is broken', 'Completely normal—every teenager grows on their own healthy timeline!', 'Must skip sports', 'Should hide indoors'], answer: 'Completely normal—every teenager grows on their own healthy timeline!', explanation: 'Respectful zero-teasing kindness matters.' },
      { question: 'What is the MOST respectful attitude boys and girls should show regarding menstruation?', options: ['Mock and laugh loudly', 'Treat it calmly with privacy, respect, and zero shame', 'Ban girls from class', 'Spread rumours'], answer: 'Treat it calmly with privacy, respect, and zero shame', explanation: 'Normal healthy human biology.' },
    ],
  },
  {
    id: 'ng-home-ec-t1-s5',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'First Term',
    order: 5,
    title: 'Good Posture & Healthy Rest',
    summary: 'Proper sitting, standing, walking, and lifting posture, preventing back pain and spinal curves, benefits of 8–9 hrs sleep, and active exercise/relaxation.',
    readMinutes: 9,
    introduction:
      'Notice how tall, poised people walk into a room effortlessly? **Good posture** protects your growing spine from lifelong backaches, helps your lungs breathe deeper, and boosts alertness—paired cleanly with deep nightly **sleep and rest**!',
    definitions: [
      { term: 'Good Posture', meaning: 'Holding head upright, shoulders relaxed back, and spine aligned naturally when sitting, standing, walking, or sleeping.' },
      { term: 'Poor Posture / Slouching', meaning: 'Hunching shoulders forward over phones or crooked desks—strains neck, spine, and squashes breathing!' },
      { term: 'Ergonomic Lifting', meaning: 'Bending **knees**, keeping back flat straight, and lifting heavy buckets/bags close to your chest.' },
      { term: 'Sleep & Rest', meaning: 'Essential nightly brain and muscle recharge—teenagers need **8 to 9 full hours** of sleep every night!' },
      { term: 'Active Recreation / Exercise', meaning: 'Football, skipping, dancing, brisk walking—strengthens heart, lungs, mood, and restful sleep.' },
      { term: 'Fatigue', meaning: 'Deep physical/mental exhaustion from too little sleep, overwork, or heavy stress—lowers exam memory sharply!' },
    ],
    formulas: [
      { label: 'Balanced 24-Hour Teen Rhythm', expression: '8–9 hrs Sleep  +  School/Study  +  1 hr Active Play  +  Balanced Meals  =  Peak Energy!', notes: 'Cramming past midnight before exams actually **erases** memory consolidation built during sleep!' },
    ],
    notes: [
      'Wear **both backpack straps** evenly across both shoulders (never dangling heavy textbooks on just ONE shoulder, which tilts the spine sideways)!',
    ],
    sections: [
      {
        heading: 'Sitting & Standing Tall',
        paragraphs: [
          'Sitting: feet flat on the floor, lower back resting gently against the chair, eyes level (lift phones up instead of bending necks painfully downward!). Standing: weight spread evenly on both feet, chin parallel to the floor.',
        ],
      },
      {
        heading: 'Power of Screen-Free Bedtime',
        paragraphs: [
          'Bright blue phone light tricks your brain into thinking it’s noon! Put devices down **30–60 minutes before bed**, dim bedroom lights, keep rooms cool and airy, and fall asleep swiftly.',
        ],
      },
    ],
    typesList: [
      { name: 'Physical Rest (Sleep)', description: 'Repairs muscles, fuels height growth, locks exam memories.' },
      { name: 'Mental Rest (Relaxation)', description: 'Reading for joy, music, prayer/quiet breathing, hobbies.' },
      { name: 'Active Exercise', description: 'Brisk walking, athletics, skipping, dancing 30–60 min/day.' },
    ],
    characteristics: [
      'Firm flat supportive mattresses protect growing spines better than deeply sagging foam.',
      'Stand and stretch briefly every 45–60 minutes during long study sessions.',
    ],
    advantages: [
      'Sharp posture prevents chronic neck/back pain and radiates poised confidence.',
    ],
    disadvantages: [
      'Late-night phone scrolling causes foggy headaches, irritability, and poor test recall.',
    ],
    table: {
      title: 'Posture Habits: Wrong vs Right',
      headers: ['Activity', 'Poor Habit (Hurts Spine)', 'Good Posture Habit'],
      rows: [
        ['Carrying schoolbag', 'Heavy load slung on ONE shoulder', 'Use BOTH padded straps snugly'],
        ['Reading / Desk work', 'Slouching chin onto desk', 'Back supported, feet flat, head up'],
        ['Lifting heavy bucket', 'Bending straight legs at waist', 'Squat knees bent, back straight'],
        ['Smartphone viewing', 'Neck curved sharply down', 'Raise phone nearer eye level'],
      ],
    },
    diagram: {
      title: 'Natural Balanced Standing Line',
      ascii:
        '   Ear ─┐\n' +
        '   Shld ├── Straight gentle vertical alignment!\n' +
        '   Hip  ├── (No hunching! Chest open, breathe deep!)\n' +
        '   Ankl ┘',
      description: 'Aligned ears, shoulders, hips, and ankles minimize joint strain all day long.',
    },
    workedExamples: [
      {
        problem: 'Titi wakes up at 5:30 AM for school. To get **8½ solid hours** of sleep, what latest time should she be asleep in bed?',
        steps: [
          'Count backwards from 5:30 AM by 8 hrs → 9:30 PM.',
          'Subtract another 30 min → **9:00 PM** asleep (so put phone away by 8:30 PM!).',
        ],
        answer: 'Asleep by 9:00 PM.',
      },
    ],
    keyPoints: [
      'Wear backpacks using BOTH straps and lift heavy items by bending your knees.',
      'Good posture opens lungs, protects growing spines, and radiates poised confidence.',
      'Teenagers need 8–9 hours of screen-free sleep nightly for height growth and exam memory.',
    ],
    topicSummary: 'Aligned daily posture, balanced active play, and 8–9 hours of restful sleep keep growing bodies energized and pain-free.',
    practiceQuestions: [
      { question: 'How many hours of sleep should junior secondary teenagers aim for EVERY night for peak growth and memory?', options: ['3–4 hours', '5 hours', '8–9 hours', '15 hours'], answer: '8–9 hours', explanation: 'Deep sleep releases growth hormone and locks in learning.' },
      { question: 'Which way of carrying a heavy textbook backpack protects a growing spine best?', options: ['Slung loosely on left shoulder only', 'Balanced evenly using BOTH shoulder straps', 'Held overhead', 'Dragged behind on concrete'], answer: 'Balanced evenly using BOTH shoulder straps', explanation: 'Prevents sideways spinal curvature stress.' },
      { question: 'Which body parts should bend when lifting a heavy bucket of water safely off the floor?', options: ['Straight legs + curved back', 'Neck only', 'Bent knees keeping the back straight', 'One elbow'], answer: 'Bent knees keeping the back straight', explanation: 'Strong thigh muscles protect delicate lower-back discs.' },
      { question: 'Why should phones and bright tablets be turned OFF ~30–60 minutes before bedtime?', options: ['Saves paint', 'Bright blue screen light delays sleep hormones keeping brains alert', 'Makes pillows harder', 'Attracts rain'], answer: 'Bright blue screen light delays sleep hormones keeping brains alert', explanation: 'Helps faster deeper sleep.' },
      { question: 'How does sitting slouched forward all afternoon hurt your body?', options: ['Strengthens spine', 'Strains back/neck muscles and squashes full lung breathing', 'Improves height', 'Sharpens eyes'], answer: 'Strains back/neck muscles and squashes full lung breathing', explanation: 'Reduces oxygen flow and causes fatigue.' },
      { question: 'If a student must wake at 6:00 AM after **9 hours** of sleep, they should be asleep by:', options: ['7:00 PM', '9:00 PM', '11:00 PM', '1:00 AM'], answer: '9:00 PM', explanation: '9:00 PM + 9 hours = 6:00 AM.' },
    ],
  },
  {
    id: 'ng-home-ec-t1-s6',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'First Term',
    order: 6,
    title: 'Home Hygiene & Cleaning Schedules',
    summary: 'Daily, weekly, and seasonal home cleaning routines, right cleaning agents/tools, safe toilet/bathroom care, and keeping kitchens sparkling.',
    readMinutes: 9,
    introduction:
      'A sparkling clean house doesn’t require exhausting all-day Saturday suffering! Simple **daily, weekly, and seasonal schedules**—working **top-to-bottom**—keep dust, germs, and cockroaches away effortlessly.',
    definitions: [
      { term: 'Daily Cleaning', meaning: 'Quick daily upkeep: making beds, sweeping floors, washing dishes, wiping counters, emptying kitchen bin.' },
      { term: 'Weekly Cleaning', meaning: 'Deeper care: scrubbing bathrooms/toilets, changing bedsheets, dusting ceiling fans, mopping corners thoroughly.' },
      { term: 'Seasonal / Occasional Cleaning', meaning: 'Big periodic jobs: washing curtains, clearing cobwebs, cleaning fridge coils, airing mattresses in hot sunshine!' },
      { term: 'Top-to-Bottom Rule', meaning: 'ALWAYS dust high ceilings/fans/shelves **FIRST** before sweeping and mopping floors LAST!' },
      { term: 'Disinfectant vs Detergent', meaning: '**Detergent** lifts grease & dirt; **disinfectant** (bleach/antiseptic) kills hidden bathroom/toilet bacteria.' },
      { term: 'Safe Chemical Storage', meaning: 'Keep bleach, Dettol, and strong cleaners tightly capped in original labeled bottles **HIGH away from children**!' },
    ],
    formulas: [
      { label: 'Smart Room Cleaning Direction', expression: 'High (Cobwebs/Fans)  ─►  Middle (Tables/Windows)  ─►  Low (Sweep & Mop Floor!)', notes: 'Never sweep dust onto an already-mopped clean floor—saves half your energy!' },
    ],
    notes: [
      'NEVER mix **bleach (hypo/jik)** together with **acidic toilet cleaners or ammonia**—the mix emits **deadly choking chlorine gas**!',
    ],
    sections: [
      {
        heading: 'Kitchen & Bathroom Hotspots',
        paragraphs: [
          'Scrub **toilet seats, flush handles, light switches, door knobs, and kitchen chopping boards** consistently—those high-touch surfaces collect germs way faster than empty bedroom corners!',
        ],
      },
      {
        heading: 'Eco-Friendly & Low-Cost Cleaners',
        paragraphs: [
          'Warm soapy water, baking soda (lifts greasy pots/fridge smells!), and lemon/vinegar clean brilliantly at tiny cost without harsh chemical fumes!',
        ],
      },
    ],
    typesList: [
      { name: 'Dry Dusting Tools', description: 'Broom, long cobweb brush, microfibre cloths, dustpan.' },
      { name: 'Wet Cleaning Tools', description: 'Mop, scrubbing brush, bucket, rubber gloves, squeegee.' },
      { name: 'Cleaning Agents', description: 'Mild detergent, scouring powder, bathroom disinfectant, vinegar.' },
    ],
    characteristics: [
      'Always wear rubber gloves and keep windows open when scrubbing toilets with strong disinfectants.',
      'Rinse, wring, and sun-dry mops and dish sponges regularly so they never smell sour!',
    ],
    advantages: [
      'Structured schedules keep homes fresh, guest-ready, and pest-free in tiny daily steps.',
    ],
    disadvantages: [
      'Neglecting grease crumbs overnight immediately invites armies of ants, roaches, and mice.',
    ],
    table: {
      title: 'Sample Home Cleaning Rhythm',
      headers: ['Frequency', 'Key Tasks'],
      rows: [
        ['Daily', 'Make beds, sweep, wash dishes, wipe stove, empty bin'],
        ['Weekly', 'Change bedsheets, scrub toilets, mop corners, dust fans'],
        ['Monthly / Seasonal', 'Wash curtains, clean behind fridge, air mattresses in sun'],
      ],
    },
    diagram: {
      title: 'Top-to-Bottom Cleaning Order',
      ascii:
        '   1. Ceiling / Fans  ──►  2. Shelves / Tables  ──►  3. Sweep  ──►  4. Mop Outward!',
      description: 'Back out smoothly toward the room door so clean wet tiles keep zero footprints.',
    },
    workedExamples: [
      {
        problem: 'A student mops the bedroom tile floor gleaming clean, then notices thick cobwebs overhead and sweeps them down! Why was the effort wasted?',
        steps: [
          'Loose dust and spider webs rained straight back onto the freshly mopped floor, forcing them to mop TWICE!',
          'Always follow **top-to-bottom** order: cobwebs/fans first → tables → sweep → mop last!',
        ],
        answer: 'Always clean high surfaces first and mop floors last.',
      },
    ],
    keyPoints: [
      'Work strictly top-to-bottom and mop backing out toward the doorway.',
      'Schedule tasks into quick daily, deeper weekly, and occasional seasonal routines.',
      'NEVER mix bleach with acid toilet cleaners—deadly chlorine gas!',
    ],
    topicSummary: 'Top-to-bottom schedules, safe labeled cleaners, and sun-dried mops keep homes spotless without exhausting effort.',
    practiceQuestions: [
      { question: 'What is the smartest sequence when deeply cleaning a dusty living room?', options: ['Mop floor → dust fans → sweep', 'Cobwebs/fans FIRST → dust furniture → sweep → mop floor LAST', 'Wash curtains last over wet floor', 'Random order'], answer: 'Cobwebs/fans FIRST → dust furniture → sweep → mop floor LAST', explanation: 'Stops falling dust ruining freshly washed floors.' },
      { question: 'Which household chemical combination is EXTREMELY DANGEROUS because it releases choking chlorine gas?', options: ['Soap + warm water', 'Lemon + baking soda', 'Bleach mixed with acidic toilet cleaners', 'Plain water + cloth'], answer: 'Bleach mixed with acidic toilet cleaners', explanation: 'Always use one cleaner at a time and ventilate well!' },
      { question: 'Which task belongs BEST inside a **DAILY** home cleaning routine rather than seasonal?', options: ['Washing living room curtains', 'Repainting walls', 'Sweeping floors, washing dishes, and emptying kitchen bin', 'Overhauling ceiling'], answer: 'Sweeping floors, washing dishes, and emptying kitchen bin', explanation: 'Prevents overnight odours and cockroaches.' },
      { question: 'Why should damp cleaning mops and kitchen sponges be rinsed well and dried in fresh air/sun?', options: ['Changes colour', 'Kills sour mildew bacteria so they never spread bad smells', 'Makes mops heavier', 'Adds grease'], answer: 'Kills sour mildew bacteria so they never spread bad smells', explanation: 'UV sunlight naturally sanitizes fabrics.' },
      { question: 'Which agent specifically kills invisible disease-causing bacteria around toilets and door handles?', options: ['Disinfectant', 'Cooking oil', 'Plain perfume', 'Chalk powder'], answer: 'Disinfectant', explanation: 'Detergent lifts grease; disinfectant destroys germs.' },
      { question: 'How should strong bleach and toilet cleaners ALWAYS be stored in homes with young toddlers?', options: ['In recycled juice bottles on floor', 'Tightly capped in ORIGINAL labeled bottles high out of children’s reach', 'Open under kitchen sink', 'Inside fridge'], answer: 'Tightly capped in ORIGINAL labeled bottles high out of children’s reach', explanation: 'Prevents tragic accidental poisoning.' },
    ],
  },
  {
    id: 'ng-home-ec-t1-s7',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'First Term',
    order: 7,
    title: 'Household Pests & Safe Prevention',
    summary: 'Common Nigerian pests (mosquitoes, cockroaches, houseflies, rats, bedbugs, ants), diseases they carry, integrated prevention, and safe insecticide handling.',
    readMinutes: 9,
    introduction:
      'Cockroaches crawling across dinner plates, rats chewing wires, and mosquitoes buzzing at midnight aren’t just annoying—they carry **malaria, Lassa fever, cholera, and typhoid**! Starving pests of **food, water, and hiding spots** beats spraying endless poison.',
    definitions: [
      { term: 'Household Pest', meaning: 'Unwanted insect or rodent living in/near homes that damages property, spoils food, or spreads disease.' },
      { term: 'Vector', meaning: 'Living carrier transporting dangerous germs (female **Anopheles mosquito** → malaria; **housefly** → cholera; **rat** → Lassa fever!).' },
      { term: 'Starve-Seal-Sanitize', meaning: 'Cutting pests off from **crumbs**, **leaking water**, and **wall cracks** so they move out permanently!' },
      { term: 'Bedbugs', meaning: 'Tiny flat nighttime blood-sucking insects hiding inside mattress seams—killed by **hot sun/washing & heat treatment**!' },
      { term: 'Lassa Fever Risk', meaning: 'Serious viral illness spread by urine/droppings of *Mastomys* rats contaminating uncovered garri, rice, or dried foods!' },
      { term: 'Safe Pesticide Use', meaning: 'Store strictly locked away from food/kids; cover pots, leave closed rooms ventilated, and wash hands thoroughly!' },
    ],
    formulas: [
      { label: 'Core Pest Triangle', expression: 'Pests Thrive on:   FOOD  +  WATER  +  SHELTER (Clutter/Cracks)   →   Remove ANY ONE!', notes: 'Spraying chemical coils daily while leaving uncovered food overnight is throwing money straight down the drain!' },
    ],
    notes: [
      'Always store dry **garri, rice, beans, and maize** tightly inside **rat-proof airtight plastic or metal drums**—protects your family from deadly **Lassa fever**!',
    ],
    sections: [
      {
        heading: 'Blocking Specific Pests Smartly',
        paragraphs: [
          '**Mosquitoes**: wire window mesh + ITN nets + drain stagnant puddles. **Rats**: seal door bottoms, secure airtight food drums, trim tall grass outside walls. **Cockroaches & Ants**: wipe counters crumb-free, empty kitchen trash every evening!',
        ],
      },
      {
        heading: 'Safe Chemical Precaution',
        paragraphs: [
          'NEVER store rat poison inside food cupboards or mix kerosene/insecticides inside soft-drink bottles! Keep sprays away from cooking flames (**flammable!**) and wash fruit thoroughly before eating.',
        ],
      },
    ],
    typesList: [
      { name: 'Mosquitoes', description: 'Malaria, dengue — controlled by nets & removing stagnant water.' },
      { name: 'Houseflies & Cockroaches', description: 'Cholera, typhoid, dysentery — thrive on open food & damp drains.' },
      { name: 'Rats & Mice', description: 'Lassa fever, chewed electrical wires — blocked by sealed airtight drums.' },
      { name: 'Bedbugs & Ants', description: 'Itchy bites & sweet spills — clean seams, sun-air mattresses, wipe sugars.' },
    ],
    characteristics: [
      'Seal narrow wall cracks and torn window mesh promptly.',
      'Never leave soaked dishcloths or uncovered pet/sugar bowls overnight.',
    ],
    advantages: [
      'Prevention stops pests naturally without exposing young lungs to harsh chemical sprays.',
    ],
    disadvantages: [
      'Rats chew through live PVC cables inside roofs triggering dangerous electrical house fires!',
    ],
    table: {
      title: 'Common Household Pests & Key Diseases',
      headers: ['Pest', 'Disease / Damage', 'Best Prevention'],
      rows: [
        ['Anopheles Mosquito', 'Malaria', 'ITN net + mesh + clear stagnant water'],
        ['Housefly / Roach', 'Cholera, typhoid, food poisoning', 'Cover food + lidded bins + dry sinks'],
        ['House Rat', 'Lassa fever + chewed wires', 'Airtight garri/rice drums + seal holes'],
        ['Bedbug', 'Painful itchy bites, lost sleep', 'Wash bedding hot + air mattress in sun'],
      ],
    },
    diagram: {
      title: 'Breaking the Pest Triangle',
      ascii:
        '       [FOOD]          Seal tightly in drums!\n' +
        '       /    \\\n' +
        '   [WATER]─[SHELTER]   Fix leaks & clear clutter!',
      description: 'Clean dry airtight homes stay pest-free far cheaper than nonstop spraying.',
    },
    workedExamples: [
      {
        problem: 'A kitchen suffers heavy cockroaches every night even though sprays are used weekly. Identify 3 everyday hygiene fixes that will solve the root problem.',
        steps: [
          '1. Wash dirty greasy plates BEFORE bedtime and wipe stove/counters clean.',
          '2. Empty kitchen waste bin nightly and keep lid snapped tightly shut.',
          '3. Fix dripping under-sink pipes and seal dark wood/wall cracks with filler.',
        ],
        answer: 'No overnight dirty dishes, closed nightly trash, dry pipes & sealed cracks.',
      },
    ],
    keyPoints: [
      'Store garri, rice, and grains inside airtight drums to protect against Lassa fever rats.',
      'Break the pest triangle by removing food crumbs, standing water, and dark clutter.',
      'Keep poisons strictly labeled away from kitchens, flames, and young children.',
    ],
    topicSummary: 'Starving, sealing, and sanitizing homes stops malaria, cholera, Lassa fever, and chewed wiring cleanly and safely.',
    practiceQuestions: [
      { question: 'Which deadly Nigerian viral illness can spread when infected house rats contaminate uncovered garri or rice?', options: ['Malaria', 'Lassa fever', 'Tooth decay', 'Athlete’s foot'], answer: 'Lassa fever', explanation: 'Store dry foods strictly in rat-proof sealed containers!' },
      { question: 'Which three things form the "Pest Triangle" that attracts insects and rodents into homes?', options: ['Light, music, paint', 'Food, water, and dark shelter/clutter', 'Books, pens, chairs', 'Soap, bleach, air'], answer: 'Food, water, and dark shelter/clutter', explanation: 'Remove any one and pests struggle to survive.' },
      { question: 'Why is leaving dirty dishes soaked in the sink overnight a magnet for cockroaches?', options: ['Attracts sunlight', 'Provides free moist food crumbs and drinking water in the dark', 'Cools tiles', 'Kills flies'], answer: 'Provides free moist food crumbs and drinking water in the dark', explanation: 'Nightly clean dry kitchens starve roaches out.' },
      { question: 'Which living carrier (vector) spreads **malaria** from person to person in Nigeria?', options: ['Housefly', 'Bedbug', 'Female Anopheles mosquito', 'Ant'], answer: 'Female Anopheles mosquito', explanation: 'Sleep under insecticide-treated nets nightly.' },
      { question: 'Besides spreading germs, what dangerous hidden structural harm do rats cause inside house ceilings?', options: ['Paint beams', 'Chew live electrical PVC wire insulation triggering house fires', 'Clean dust', 'Fix leaks'], answer: 'Chew live electrical PVC wire insulation triggering house fires', explanation: 'Rats file constantly growing front teeth on cables!' },
      { question: 'What is the SAFEST precaution before spraying aerosol insecticide inside a bedroom?', options: ['Spray straight onto uncovered food', 'Remove/cover food, open windows afterward, keep away from flames & kids', 'Sleep immediately inside mist', 'Store spray beside sugar'], answer: 'Remove/cover food, open windows afterward, keep away from flames & kids', explanation: 'Aerosols are flammable and irritate lungs.' },
    ],
  },
  {
    id: 'ng-home-ec-t1-s8',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'First Term',
    order: 8,
    title: 'Decision Making & Goal Setting',
    summary: 'Steps in wise decision making, SMART goals, prioritizing time/money/effort, managing peer influence, and evaluating outcomes honestly.',
    readMinutes: 9,
    introduction:
      'Every single day brings hundreds of choices: *revise now or scroll TikTok? Save pocket money or blow it? Follow the crowd or stand firm?* Mastering **wise decision-making** and **SMART goals** puts YOU in the driver’s seat of your future!',
    definitions: [
      { term: 'Decision Making', meaning: 'Choosing the BEST thoughtful option after weighing consequences among several alternatives.' },
      { term: 'Goal', meaning: 'Clear positive target you intentionally work toward (short-term = this week; long-term = career/university!).' },
      { term: 'SMART Goal', meaning: '**S**pecific, **M**easurable, **A**chievable, **R**elevant, **T**ime-bound!' },
      { term: 'Prioritizing', meaning: 'Doing **important urgent duties FIRST** (exam prep, health, chores) before fun entertainment!' },
      { term: 'Consequence', meaning: 'The good OR painful real outcome following any choice you make.' },
      { term: 'Self-Discipline', meaning: 'Sticking steadily to your plan even on mornings when you feel lazy or distracted.' },
    ],
    formulas: [
      { label: 'Classic 5-Step Decision Process', expression: '1. Define Problem  →  2. List Options  →  3. Weigh Pros/Cons  →  4. Act!  →  5. Review Result', notes: 'Pausing even 10 seconds to ask *"What happens next?"* prevents huge regrets!' },
    ],
    notes: [
      'Compare a **vague wish** (*"I want to pass"*) vs a **SMART goal** (*"I will solve 10 Maths exercises every weekday at 5 PM for 4 weeks to score 80%+!"*).',
    ],
    sections: [
      {
        heading: 'Short-Term vs Long-Term Goals',
        paragraphs: [
          'Long-term dreams (becoming a surgeon, architect, chef, or software engineer) feel huge—break them down into **tiny daily short-term goals** you can actually finish today!',
        ],
      },
      {
        heading: 'Learning Safely From Mistakes',
        paragraphs: [
          'Nobody makes 100% perfect choices every time! Wise students own mistakes honestly, review what went wrong calmly, adjust their strategy, and bounce back stronger.',
        ],
      },
    ],
    typesList: [
      { name: 'Daily / Short-Term Goals', description: 'Finish homework, save ₦200 today, revise 1 chapter.' },
      { name: 'Medium-Term Goals', description: 'Score A’s in BECE, learn baking or sewing this term.' },
      { name: 'Long-Term Goals', description: 'Graduate proudly, launch an honest business, build a loving home.' },
    ],
    characteristics: [
      'Write goals down where you see them every morning.',
      'Seek wise advice from trusted parents, teachers, and mentors on big life choices.',
    ],
    advantages: [
      'Clear goals shrink distraction, cut wasted money, and turn big dreams into real milestones.',
    ],
    disadvantages: [
      'Making decisions purely on angry emotions or peer pressure brings avoidable regret.',
    ],
    table: {
      title: 'The SMART Goal Framework',
      headers: ['Letter', 'Meaning', 'Example'],
      rows: [
        ['S', 'Specific', 'Raise my Home Economics test score'],
        ['M', 'Measurable', 'From 62% up to 80%'],
        ['A', 'Achievable', 'Realistic with daily 30 min revision'],
        ['R', 'Relevant', 'Prepares me for BECE distinction'],
        ['T', 'Time-bound', 'By the end of Second Term exams'],
      ],
    },
    diagram: {
      title: 'Goal Turning Dreams Into Reality',
      ascii:
        '   Big Dream ─► SMART Goal ─► Tiny Daily Action ─► Real Achievement!',
      description: 'Consistent small daily wins build unstoppable momentum.',
    },
    workedExamples: [
      {
        problem: 'Rewrite the vague wish **"I want to get better at saving money"** into a crisp **SMART** goal.',
        steps: [
          'Specific & Measurable: save **₦500 every week**.',
          'Achievable & Relevant: from weekly pocket allowance toward new school sneakers.',
          'Time-bound: for the next **10 weeks** (total = ₦5,000!).',
        ],
        answer: '"I will save ₦500 from my allowance every Friday for 10 weeks to reach ₦5,000."',
      },
    ],
    keyPoints: [
      'Follow the 5 decision steps: define, list options, weigh outcomes, choose, review.',
      'Make goals SMART: Specific, Measurable, Achievable, Relevant, Time-bound.',
      'Prioritize important duties before fun distractions and never decide wildly in anger.',
    ],
    topicSummary: 'Thoughtful 5-step decisions, clear SMART goals, and daily self-discipline turn student dreams into reality.',
    practiceQuestions: [
      { question: 'What does the letter "M" represent inside a **SMART** goal?', options: ['Magical', 'Measurable (track exact progress!)', 'Minimal', 'Monthly only'], answer: 'Measurable (track exact progress!)', explanation: 'Numbers let you know clearly when you succeed.' },
      { question: 'Which statement is the BEST example of a crisp **SMART** goal?', options: ['I will try to read more', 'I will read 1 textbook chapter every evening at 7 PM for 14 days', 'Maybe I will pass someday', 'I wish I was rich'], answer: 'I will read 1 textbook chapter every evening at 7 PM for 14 days', explanation: 'Specific, measurable, realistic, and time-bound.' },
      { question: 'In the 5-step decision process, what MUST you do RIGHT BEFORE picking your final choice?', options: ['Close eyes and guess', 'Weigh the pros, cons, and likely consequences of each option', 'Copy the loudest friend', 'Wait ten years'], answer: 'Weigh the pros, cons, and likely consequences of each option', explanation: 'Thinking ahead avoids costly regrets.' },
      { question: 'Saving ₦1,000 every month to afford a uniform next term is an example of a:', options: ['Short/medium-term goal', 'Careless waste', 'Bad habit', 'Mistake'], answer: 'Short/medium-term goal', explanation: 'Achievable target guiding daily spending.' },
      { question: 'Why should students avoid making BIG decisions while furiously angry or pressured by loud peers?', options: ['Takes less time', 'Strong emotions cloud judgement and trigger regrettable choices', 'Wins arguments', 'Better luck'], answer: 'Strong emotions cloud judgement and trigger regrettable choices', explanation: 'Calm minds make far wiser choices.' },
      { question: 'Choosing to finish tomorrow’s assignment BEFORE playing video games shows smart:', options: ['Procrastination', 'Prioritizing', 'Peer pressure', 'Selfishness'], answer: 'Prioritizing', explanation: 'Handles key duties first.' },
    ],
  },
];
