import type { ExtraSubjectTopic } from '../../types';

export const FOOD_NUT_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-food-nut-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-food-nut',
    term: 'Second Term',
    order: 9,
    title: 'Cooking Methods: Moist, Dry & Fat',
    summary:
      'Heat transfer physics (conduction, convection, radiation) and culinary cooking classes: Moist-Heat methods (boiling, simmering, poaching, steaming, stewing, braising, pressure cooking), Dry-Heat methods (roasting, baking, grilling, toasting), and Fat/Oil methods (shallow, deep, stir-frying) — matched to nutrition retention and food cuts.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Why does tough cow-leg meat turn melt-in-your-mouth tender after slow moist stewing while delicate eggs turn rubbery and green if boiled furiously? Because cooking is applied food physics and chemistry! Choosing the right heat transfer medium—bubbling water, rising steam, dry oven radiation, or hot oil—transforms tough collagen into silky gelatin, crisp starch into golden crusts, and locks precious vitamins inside every bite!',
    definitions: [
      { term: 'Heat Transfer Modes (Conduction, Convection, Radiation)', meaning: 'Conduction passes heat atom-by-atom through pan bottoms; Convection circulates hot water, oil, or oven air currents; Radiation beams infrared rays straight from glowing grill coils onto suya or fish!' },
      { term: 'Moist-Heat Methods (Water / Steam)', meaning: 'Cooking via liquid or vapour: Boiling (100 °C rapid bubbles), Simmering (85–95 °C gentle), Steaming (100+ °C vapour WITHOUT touching water—maximum Vitamin C/B conservation!), Poaching (<85 °C gentle for eggs/fish), and Stewing (slow covered pot).' },
      { term: 'Dry-Heat Methods (Hot Air / Radiant)', meaning: 'Cooking WITHOUT added water or bath oil: Baking (enclosed dry oven for bread/cakes), Roasting (oven/open spit with basting fat), and Grilling (fast radiant heat for tender steaks/suya).' },
      { term: 'Frying Methods (Shallow, Deep, Stir-Fry, Dry)', meaning: 'Fast high-temperature oil conduction (~175–190 °C): Shallow pan-frying (dodo, pancakes), Deep immersion frying (akara, chin-chin), Flash Stir-frying (vegetables), and Dry oil-free frying (groundnuts, garri!).' },
      { term: 'Pressure Cooking Advantage', meaning: 'Sealed lid traps steam above atmospheric pressure (~121 °C), slashing tough beans and cow-foot cooking time by 60–75% while locking in fuel and water-soluble nutrients!' },
    ],
    formulas: [
      { label: 'Collagen Tough Cut vs Delicate Egg Rule', expression: '• Tough Sinewy Cuts (Shank/Brisket) ──▶ LOW-HEAT MOIST STEWING (converts collagen → soft gelatin slowly!)\n• Delicate Tender Protein (Eggs/Tilapia/Tenderloin) ──▶ GENTLE POACH / FAST GRILL (never over-boil rubbery!)', notes: 'Boiling tough beef at 100 °C rapidly shrinks muscle fibres tight and squeezes juice out—always SIMMER gently (~85–95 °C)!' },
      { label: 'Deep-Frying Smoke-Point Golden Rule', expression: 'Wait until oil reaches ~180 °C (bread cube browns in 60s) BEFORE dropping food!\n(Too cool = oil-soaked soggy akara!  Too hot/smoking = burnt outside, raw raw centre + toxic acrolein!)', notes: 'Never crowd a deep-fryer with wet icy batches all at once—cold food plunges oil temperature!' },
    ],
    sections: [
      {
        heading: 'Moist-Heat Cookery: Steaming, Simmering, Stewing & Nutrient Protection',
        paragraphs: [
          'Steaming stands out as the gold-medal nutrient-preserving method! Because food (moi-moi, fish fillets, yams, greens) sits cleanly above bubbling water inside a perforated steamer or leaf wrap, ZERO water-soluble Vitamin C, B-vitamins, or potassium wash away into discarded liquid—making steamed meals light, digestible, and ideal for infants, invalids, and elderly elders!',
          'Stewing and Braising simmer inexpensive tough cuts slowly in a covered pot with tomato-onion stock: collagen connective tissue melts smoothly into rich gelatin gravy, and because you eat the savoury sauce WITH the meat, leached minerals stay inside your bowl rather than going down the sink! Watch boiling closely: reserve fast boiling strictly for pasta/tubers briefly, then drop straight down to a gentle simmer for soups and meats.',
        ],
      },
      {
        heading: 'Dry-Heat, Frying Physics & Selecting Heat to Match Ingredients',
        paragraphs: [
          'Grilling (suya/grilled croaker) drains excess melted fat away cleanly while creating delicious toasted Maillard browning crusts—yet demands naturally tender cuts since zero water softens sinew! Baking relies on trapped moisture, rising steam, and hot air convection inside preheated ovens—never slam heavy oven doors mid-bake or cold drafts will collapse rising sponge cakes!',
          'Deep-frying delivers crisp golden puff-puff, akara, and yam chips within minutes by instantly crust-sealing moisture inside—provided oil stays cleanly around 175–190 °C and drains well on absorbent paper! Never reuse blackened smoking oil repeatedly, because broken-down glycerol forms acrid irritating acrolein smoke and free radicals.',
        ],
      },
    ],
    typesList: [
      { name: 'Steaming & Poaching (Gentle Moist)', description: '100 °C vapour or <85 °C gentle liquid; preserves shape and nutrients.', example: 'Moi-moi, poached fish/egg, steamed vegetables.' },
      { name: 'Stewing & Pressure Cooking', description: 'Long gentle simmer or high-pressure 121 °C steam melting tough fibres.', example: 'Cowpea/beans soup, tough beef shank stew.' },
      { name: 'Baking, Grilling & Deep-Frying', description: 'Dry convection/radiation or 180 °C hot oil; crisp golden Maillard crust.', example: 'Oven bread, suya, crisp bean akara.' },
    ],
    characteristics: [
      'Boiling bubbles fiercely at 100 °C; Simmering holds tiny quiet bubbles around 85–95 °C.',
      'Steaming keeps food strictly out of pot water, cutting vitamin leaching dramatically.',
      'Pressure cookers raise boiling temperature above 100 °C, cutting fuel and bean time cleanly.',
      'Deep frying requires dry food surfaces and hot ~180 °C oil to prevent greasy oil-soak.',
    ],
    advantages: [
      'Matching moist heat to cheap tough meat cuts yields tender succulent stews at low cost.',
      'Steaming & stir-frying retain bright green vegetable colours and Vitamin C far better than long boiling.',
      'Grilling lets unwanted animal fat drip away cleanly from meats and poultry.',
    ],
    disadvantages: [
      'Vigorous prolonged boiling toughens eggs/meat and drains water-soluble vitamins into waste water.',
      'Deep-frying adds high calorie density and spoils quickly if oil temperature drops or smokes.',
      'Grilling or roasting over-chars meats if held too close to naked flame (creating bitter carcinogenic soot).',
    ],
    table: {
      title: 'Cooking Methods: Temperature, Nutrient Effect & Best Uses',
      headers: ['Method', 'Medium & Temp', 'Best Foods', 'Nutrient Retention'],
      rows: [
        ['Steaming', 'Vapour (~100 °C)', 'Moi-moi, fish, greens, babies’ food', 'Excellent (zero water leaching!)'],
        ['Stewing', 'Covered liquid (85–95 °C)', 'Tough meat cuts, beans, offal', 'Good (sauce eaten, though long heat lowers Vit C)'],
        ['Pressure Cook', 'Pressurized steam (~121 °C)', 'Dried cowpeas, cow-foot, tough grains', 'Very High (cuts cook time ~70%!)'],
        ['Grilling', 'Radiant dry rays (>200 °C)', 'Tender beef suya, mackerel, corn', 'Fair (fat drips off; watch B-vitamins & charring)'],
        ['Deep Frying', 'Submerged oil (~180 °C)', 'Akara, yam fries, chin-chin, puff-puff', 'High fat calories; fast sealing protects interior'],
      ],
    },
    diagram: {
      title: 'Heat Transfer Modes Across a Kitchen Cooker',
      ascii:
        '  OVEN / GRILL COILS ──▶ Infrared RADIATION browns suya top!\n' +
        '  BOILING POT LIQUID ──▶ Circulating CONVECTION heats rice/stew!\n' +
        '  FLAT FRYING SKILLET──▶ Direct Metal CONDUCTION sears pancake base!',
      description: 'Three physical heat paths driving kitchen transformations.',
    },
    workedExamples: [
      {
        problem: 'Two cooks prepare bean cakes (akara) simultaneously: Cook A drops whipped bean batter into lukewarm 130 °C oil; Cook B waits until oil reaches 185 °C and fries small batches cleanly. Compare both outcomes.',
        steps: [
          'Cook A (130 °C too cool): Outer crust seals slowly, so heavy oil seeps deep inside the batter—yielding soggy, oily, heavy akara!',
          'Cook B (185 °C ideal): Surface steam bursts out instantly and forms a crisp golden waterproof crust, blocking oil absorption so the inside cooks light and fluffy!',
        ],
        answer: 'Cook B yields crisp light non-greasy akara; Cook A yields heavy oil-logged cakes.',
      },
      {
        problem: 'Why does cooking tough goat shank gently at 90 °C in a covered stewpot tenderize it, whereas grilling that same shank rapidly over high embers turns it leathery?',
        steps: [
          'Tough shanks contain high COLLAGEN connective fibres.',
          'Slow moist heat (steaming/stewing at ~85–95 °C) slowly hydrolyses tough collagen into soft melt-in-mouth GELATIN!',
          'Fast dry grilling dries out juices before collagen converts, locking tough shrunk muscle tight!',
        ],
        answer: 'Moist gentle stewing melts collagen into gelatin; fast dry grilling toughens sinewy cuts.',
      },
    ],
    keyPoints: [
      'Cooking transfers heat by Conduction (solid pans), Convection (water/oil/air), and Radiation (grills).',
      'Steaming preserves water-soluble Vitamin C and B-vitamins best; stewing keeps minerals inside eaten sauce.',
      'Simmer tough collagen meats slowly in moist heat; poach or grill delicate tender proteins briefly.',
      'Pressure cooking raises boiling point to ~121 °C, cutting dried bean time & gas bills sharply.',
      'Deep-fry strictly around ~180 °C in small dry batches without overheating oil past its smoke point.',
    ],
    topicSummary:
      'Understanding moist, dry, and fat cooking physics lets chefs match heat transfer and temperature precisely to tender vs tough foods while guarding vitamins and preventing oil sogginess.',
    practiceQuestions: [
      { question: 'Which cooking method preserves the highest level of Vitamin C and B-vitamins in green vegetables and fish, and why?', answer: 'Steaming (or rapid flash stir-frying) because food avoids direct immersion in discarded boiling water.', explanation: 'Zero water leaching protects water-soluble nutrients.' },
      { question: 'Differentiate Boiling from Simmering by temperature and visual bubble action.', answer: 'Boiling occurs at 100 °C with rapid rolling bubbles; Simmering occurs at 85–95 °C with gentle occasional surface bubbles.', explanation: 'Simmering prevents rubbery protein toughening.' },
      { question: 'Why should deep-frying oil NEVER be heated until thick acrid blue smoke pours off it?', answer: 'Overheating breaks fats down into toxic irritating acrolein smoke and scorches food exteriors raw inside.', explanation: 'Target ~175–190 °C clean shimmering oil.' },
      { question: 'Which cooking appliance dramatically cuts fuel costs when cooking dried cowpeas (beans) or tough cow-foot?', answer: 'A Pressure Cooker (traps pressurized steam at ~121 °C).', explanation: 'Higher temperature softens cellulose and collagen 2–3× faster.' },
      { question: 'Explain why a grilled mackerel fillet loses far more saturated/body fat than a deep-fried one.', answer: 'Radiant grilling melts surface oil and lets excess grease drip downward cleanly onto a drip tray, whereas frying coats/adds oil.', explanation: 'Great for low-fat heart-healthy menus.' },
      { question: 'Give one Nigerian dish cooked by: (a) Steaming, (b) Dry Frying, (c) Stewing, (d) Baking.', answer: '(a) Moi-moi / Okpa; (b) Roasted groundnuts / Garri processing; (c) Beef/goat stew; (d) Meat pie / Bread.', explanation: 'Local repertoire covers every heat mode.' },
    ],
  },
  {
    id: 'sss-food-nut-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-food-nut',
    term: 'Second Term',
    order: 10,
    title: 'Cereals, Legumes, Roots & Tubers',
    summary:
      'Structure and extraction rates of cereals (rice, maize, millet, sorghum, wheat — endosperm, bran, germ), gelatinization & dextrinization of starches, Legumes & Pulses (cowpeas, soybeans, groundnuts — anti-nutrients soaked/cooked away, protein boost), and Nigerian Roots & Tubers (yam, cassava cyanide safety, cocoyam, sweet potato, plantain).',
    readMinutes: 17,
    notes: [],
    introduction:
      'From golden northern Tuwo Masara and crunchy southern Garri to velvety Pounded Yam and hearty Akara, Nigeria’s daily diet beats to the rhythm of Grains, Beans, and Tubers! Understanding the microscopic grain layers (Bran, Endosperm, Germ), how heat swells starch granules into silky sauces (Gelatinization!), and why peeling/fermenting bitter Cassava protects nerves against natural cyanide turns kitchen staples into pure nutritional powerhouses!',
    definitions: [
      { term: 'Cereal Grain Anatomy (Bran, Germ, Endosperm)', meaning: 'Every rice/maize/wheat grain holds three zones: fibrous outer BRAN (fibre + B-vitamins + iron), oily nutrient-rich GERM (Vit E + B₁ + protein), and inner white STARCHY ENDOSPERM (75% carbohydrate!).' },
      { term: 'Flour Extraction Rate', meaning: 'Percentage of whole grain milled into flour: 100% Wholemeal keeps ALL bran/germ; low ~70% White Flour sifts away bran & germ (longer shelf life, lower fibre/B₁!).' },
      { term: 'Starch Gelatinization vs Dextrinization', meaning: 'Gelatinization happens in MOIST heat (~65–85 °C): starch granules absorb water, swell, burst, and thicken hot pap/custard; Dextrinization happens in DRY heat (~160 °C+): starch breaks into sweet brown dextrins when toasting bread!' },
      { term: 'Legumes / Pulses (High-Protein Seeds)', meaning: 'Pod-bearing seeds (cowpeas/beans, soybeans, Bambara groundnuts/okpa, melon/egusi seeds) supplying 20–40% plant protein, B-vitamins, iron, and soluble fibre—requiring soaking & boiling to destroy raw trypsin inhibitors!' },
      { term: 'Cyanogenic Glycosides (in Raw Cassava)', meaning: 'Natural toxic compound (linamarin) concentrated inside raw cassava peel and bitter pulp—safely eliminated by peeling, grating, fermenting, pressing out water, and thorough roasting (garri) or sun-drying!' },
    ],
    formulas: [
      { label: 'Lump-Free Custard / Pap Mixing Rule', expression: 'NEVER tip dry cornstarch/custard powder straight into boiling water!  ──▶  Always mix smooth COLD-WATER PASTE first, THEN stir continuously into boiling liquid!', notes: 'Boiling water instantly gelatinizes outer starch shells around dry flour pockets, locking dry powder inside permanent rubbery lumps!' },
      { label: 'Safe Cassava Detoxification Chain', expression: 'Peel Thick Skin → Wash → Grate → Ferment 2–3 Days & Squeeze Out Liquid → Fry/Roast Dry (Garri!)', notes: 'Fermentation + dewatering + high heat volatilize over 98% of toxic hydrocyanic acid safely!' },
    ],
    sections: [
      {
        heading: 'Cereals, Milling Losses, Gelatinization & Gluten Elasticity',
        paragraphs: [
          'Cereal grains (rice, maize, millet, sorghum/guinea corn, wheat) anchor Nigerian carbohydrate calories cleanly—yet how grains are milled decides what nutrients remain! Parboiling paddy rice BEFORE milling steams outer B-vitamins deep into the inner starchy endosperm (so Nigerian parboiled rice preserves far more Thiamine B₁ than plain polished white rice!). Whole-grain oats, Ofada brown rice, and traditional ogi millet keep generous bran fibre and minerals.',
          'Observe two gorgeous starch transformations every cook sees: mixing cold water with cornstarch/ogi and stirring over flame swells starch granules past ~70 °C into thick translucent gel (Gelatinization—keep stirring so starch doesn’t burn on the pot bottom!), whereas toasting dry yam slices or bread browns outer starch into crispy golden Dextrins! Remember too: ONLY Wheat (strongly) and Rye contain elastic protein GLUTEN (gliadin + glutenin)—which is why wheat dough traps yeast gas to bake tall spongy bread loaves, whereas cassava or maize flour bakes crumbly flatbreads unless bound!',
        ],
      },
      {
        heading: 'Legumes ("Poor Man’s Meat") & Safe Roots/Tubers Handling',
        paragraphs: [
          'Legumes like brown/white cowpeas (beans), soybeans (~40% protein!), and Bambara nuts (okpa) pack double to triple the protein of rice or yam! Soaking dried beans briefly cuts cooking time and washes out some flatulence-causing oligosaccharides, while thorough boiling destroys raw protease/trypsin inhibitors and lectins so proteins digest smoothly! Even better, pairing legumes + cereals builds complete essential amino acids.',
          'Roots & Tubers (yam, cassava, cocoyam, Irish & sweet potatoes) hold ~70% water + rich starch (~20–25%)—note bright orange-fleshed Sweet Potato delivers valuable Pro-Vitamin A while green unripe Plantain yields resistant starch plus potassium! Peel yams thinly right under the skin where minerals concentrate, never soak peeled slices overnight, and ALWAYS ferment, press, and cook cassava cleanly to guard against residual cyanide!',
        ],
      },
    ],
    typesList: [
      { name: 'Cereals & Parboiled Grains', description: 'Maize, sorghum, millet, rice (Ofada/parboiled), wheat.', example: 'Parboiling drives outer Thiamine inside before husk milling.' },
      { name: 'Protein Pulses & Oilseeds', description: 'Cowpeas (beans), soybeans, Bambara nut, groundnut, egusi.', example: 'Soy-fortified pap upgrades weaning protein density.' },
      { name: 'Starchy Roots, Tubers & Plantains', description: 'White/water yam, fermented cassava (garri/fufu), sweet potato, cocoyam.', example: 'Orange sweet potato supplies Vitamin A + Potassium.' },
    ],
    characteristics: [
      'Whole grains retain fibrous Bran + oily Germ (Vit B₁/E); refined white flours keep mostly Endosperm.',
      'Starch thickens moist liquid by Gelatinization and browns dry surfaces by Dextrinization.',
      'Wheat flour develops stretchy Gluten elastic web when kneaded with water.',
      'Raw cassava peels/pulps contain cyanogenic compounds requiring grating, fermentation, dewatering & heat.',
    ],
    advantages: [
      'Cereals & tubers yield affordable baseline calories across West Africa year-round.',
      'Legumes supply 20–40% budget protein and fix nitrogen back into farm soil.',
      'Parboiled and unpolished Ofada rice drastically curb Vitamin B₁ (Beriberi) risk.',
    ],
    disadvantages: [
      'Over-polishing rice strips away the germ/bran, leaving low-fibre empty starch.',
      'Undercooked beans cause severe stomach cramps due to raw anti-nutritional trypsin inhibitors.',
      'Improperly fermented shortcut garri can retain harmful levels of hydrogen cyanide.',
    ],
    table: {
      title: 'Staple Food Groups: Key Nutrients & Processing Science',
      headers: ['Food Group', 'Primary Nutrients', 'Signature Culinary / Safety Process'],
      rows: [
        ['Cereals (Wheat, Rice, Maize)', 'Starch (70%), B₁, Fibre (whole), Gluten (wheat)', 'Milling extraction %; Parboiling rice; Cold-slurry Gelatinization'],
        ['Legumes (Beans, Soy, Okpa)', 'High Plant Protein (20–40%), Lysine, Iron, B-vits', 'Soaking & thorough boiling destroys trypsin inhibitors; pairs w/ cereals'],
        ['Tubers (Yam, Cassava, Sweet Potato)', 'Starch (20–30%), Potassium, Vit C (fresh), Vit A (orange)', 'Thin peeling; Ferment/press/roast Cassava safely (removes cyanide!)'],
      ],
    },
    diagram: {
      title: 'Cross-Section of a Whole Cereal Grain',
      ascii:
        '      ╭──────────────────────────────╮\n' +
        '      │   BRAN (Fibre, Fe, B-vits)   │  ◀── Stripped out in White Flour!\n' +
        '      │  ╭────────────────────────╮  │\n' +
        '      │  │ ENDOSPERM (Pure Starch │  │\n' +
        '      │  │   + Gluten Protein!)   │  │\n' +
        '      │  ╰───────────┬────────────╯  │\n' +
        '      │   [ GERM ]   │  (Vit E, Fat) │\n' +
        '      ╰──────────────┴───────────────╯',
      description: 'Three distinct anatomical parts explaining nutritional drop from 100% Wholemeal down to 70% White Flour.',
    },
    workedExamples: [
      {
        problem: 'Explain clearly why stirred corn-pap (ogi) thickens suddenly from milky water into smooth pudding over medium heat—and what caused lumpy curds when another student poured boiling kettle water onto dry custard powder.',
        steps: [
          'Smooth Stirred Cook: Mixing cold water separates every starch grain evenly first. As heat crosses ~65–80 °C, granules absorb water, swell dramatically, and burst into viscous smooth paste = GELATINIZATION.',
          'Lumpy Pouring Mistake: Pouring boiling water straight onto dry powder instantly gelatinizes ONLY the outer rim of flour clumps, sealing dry raw powder trapped inside waterproof skins!',
        ],
        answer: 'Controlled heat swells separated slurry smoothly via Gelatinization; boiling water onto dry flour cooks outer shells into permanent raw-centred lumps.',
      },
      {
        problem: 'A bakery blends 80% cassava flour with 20% wheat flour to make bread without improvers, and complains the loaf turns flat, dense, and crumbly. Identify the missing protein behaviour.',
        steps: [
          'Wheat naturally forms elastic stretchy GLUTEN networks when kneaded—trapping rising yeast CO₂ gas bubbles inside stretchy balloons!',
          'Cassava starch has ZERO gluten! Replacing 80% wheat leaves too weak a protein web so CO₂ escapes and loaves collapse dense.',
        ],
        answer: 'Lack of Wheat Gluten elasticity to trap fermentation gases cleanly inside the rising crumb.',
      },
    ],
    keyPoints: [
      'A cereal grain has fibrous Bran, vitamin-rich Germ (Vit E/B₁), and starchy Endosperm.',
      'Parboiling rice drives outer B-vitamins inward before milling; Ofada keeps full bran nutrition.',
      'Gelatinization thickens moist starch pastes (~70 °C+); Dextrinization browns dry heated starch.',
      'Legumes need thorough cooking to deactivate raw trypsin inhibitors and pair ideally with grains.',
      'Peel, grate, ferment, press, and dry-roast Cassava thoroughly to eliminate cyanogenic toxins.',
    ],
    topicSummary:
      'Cereals, protein-packed legumes, and roots/tubers provide Nigeria’s nutritional bedrock—requiring smart milling, cold-slurry gelatinization, thorough bean boiling, and safe cassava fermentation.',
    practiceQuestions: [
      { question: 'Name the three structural parts of a wheat grain and state which two are largely removed to produce 70%-extraction white flour.', answer: 'Bran, Endosperm, and Germ; Bran (fibre/iron) and Germ (Vit B₁/E & oil) are sifted away, leaving white Endosperm.', explanation: 'Improves shelf stability yet slashes fibre & vitamins.' },
      { question: 'Contrast Starch Gelatinization vs Dextrinization with one cooking example each.', answer: 'Gelatinization swells starch in moist heat to thicken sauces/pap (custard); Dextrinization breaks starch dry at high heat into golden sweet dextrins (toasted bread).', explanation: 'Moist thickness vs dry surface browning.' },
      { question: 'Why is soy flour or cowpea powder often blended into fermented maize pap for toddlers?', answer: 'Because soybeans (38–40% protein) supply rich Lysine complementing maize’s methionine, raising total protein quantity and biological value cleanly.', explanation: 'Directly prevents infant kwashiorkor.' },
      { question: 'Describe the processing steps that make potentially toxic raw bitter cassava completely safe as Garri.', answer: 'Peeling thick outer skin, grating finely, fermenting in sacks for days, pressing out toxic juice completely, and dry-roasting hotly in a cast pan.', explanation: 'Breaks down and drives off volatile hydrogen cyanide.' },
      { question: 'Which unique cereal protein makes Wheat superior to maize or yam flour for yeast-raised loaf bread?', answer: 'Gluten (formed by mixing gliadin + glutenin with water and kneading).', explanation: 'Forms elastic gas-trapping dough pockets.' },
      { question: 'Why should raw kidney/soy beans NEVER be served lightly warmed or under-boiled?', answer: 'Raw legumes contain heat-sensitive trypsin inhibitors and lectins that block protein digestion and irritate intestines unless boiled thoroughly.', explanation: 'Heat unlocks clean safe protein digestibility.' },
    ],
  },
  {
    id: 'sss-food-nut-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-food-nut',
    term: 'Second Term',
    order: 11,
    title: 'Meat, Poultry, Fish & Eggs',
    summary:
      'High Biological Value animal proteins: Beef/Goat muscle structure (actin/myosin vs collagen connective tissue, ageing/rigor mortis, tough vs tender cuts & natural tenderizers like papain), Poultry dressing & Salmonella control, Fish classification (oily mackerel/sardine vs lean tilapia/cod & freshness checks), and Egg anatomy, freshness candling/float tests, culinary functions (binding, foaming, emulsifying, glazing).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Why does a fresh cold egg dropped into salty water sink flat on its side while a stale rotting egg bobs cork-up near the surface? Why does wrapping tough beef in green pawpaw leaves tenderize it naturally without hours of stove gas? Animal foods—Meat, Poultry, Fish, and Eggs—pack elite High Biological Value proteins, iron, B₁₂, and healthy marine omega-3 fats, yet spoil faster than almost anything in the market unless selected fresh and cooked skillfully!',
    definitions: [
      { term: 'Muscle Fibres vs Connective Tissue (Collagen / Elastin)', meaning: 'Meat consists of bundles of contractile muscle fibres (actin/myosin) wrapped inside sheaths of connective tissue: white COLLAGEN (melts slowly into soft gelatin in moist stewing!) and tough yellow ELASTIN (gristle—never softens even with boiling!).' },
      { term: 'Rigor Mortis & Meat Hanging (Ageing)', meaning: 'Temporary post-slaughter muscle stiffening caused by lactic acid buildup; hanging carcasses cleanly chilled (~1–4 °C) lets natural enzymes tenderize fibres vastly.' },
      { term: 'Lean White Fish vs Oily Fish (+ Shellfish)', meaning: 'White fish (tilapia, catfish, croaker, cod) store tiny oil solely in the LIVER (<2% flesh fat—easy digestion!); Oily fish (mackerel/titus, sardine, herring, salmon) distribute omega-3 oil & Vit A/D throughout dark flesh (>5–20% fat!).' },
      { term: 'Egg Anatomy (Shell, Chalazae, Albumen, Yolk, Air Cell)', meaning: 'Porous CaCO₃ shell + protective bloom; two twisted protein cords (CHALAZAE) anchoring the fatty Vitamin-rich Yolk centrally inside thick/thin egg white (ALBUMEN) with a tiny Air Cell at the blunt end!' },
      { term: 'Egg Culinary Functions (Six Classic Roles)', meaning: 'Emulsifying (lecithin binds mayonnaise!), Coagulating/Binding (holding burger patties/meatballs), Foaming/Aerating (whisked meringue), Thickening (custards), Coating (breadcrumbs), and Glazing (pastry sheen!).' },
    ],
    formulas: [
      { label: 'Egg Float / Brine Freshness Physics', expression: '• Fresh Egg: Tiny air cell → Sinks and lies FLAT horizontally on bottom!\n• Ageing Egg (~1–2 weeks): Tilts blunt-end UP at 45°–90°!\n• Rotten Stale Egg: Moisture evaporates + bacterial gas fills huge air cell → FLOATS upright on top! (DISCARD!)', notes: 'Because shells are porous, moisture evaporates continuously while air enters—never wash eggs UNTIL right before cracking, or washing strips away the protective natural cuticle "bloom"!' },
      { label: 'Natural Meat Tenderizing Chemistry', expression: '1) Papain Enzyme (Unripe Pawpaw skin/sap) + Bromelain (Fresh Pineapple) → Cleaves tough collagen/fibres!\n2) Acid Marinades (Lemon/Vinegar/Yoghurt) + Mechanical Pounding/Mincing + Slow Moist Stewing!', notes: 'Wait: Don’t marinate beef in fresh pawpaw sap overnight or fibres dissolve completely mushy!' },
    ],
    sections: [
      {
        heading: 'Selecting Quality Meat & Poultry & Tenderizing Tough Cuts',
        paragraphs: [
          'Always inspect market beef, chevon (goat), or poultry sharply: good fresh beef shows bright cherry-red firm flesh lightly marbled with creamy fat and clean neutral odour (avoid slimy green sheen or sour ammonia smell!). Fresh poultry feels plump on the breastbone with dry clean skin and zero bruising. Watch offal meats (liver, kidney, heart, tripe/shaki): packed tightly with Iron, Vitamin A, and B₁₂—cook liver briefly so it stays tender instead of turning leather-hard, and cook fresh day-of-purchase!',
          'Know cut anatomy to save money: heavily exercised muscles (neck, brisket, foreshank/leg, oxtail) contain thick white collagen bundles—cheap, ultra-flavourful, yet MUST cook slowly via moist stewing or pressure cooking (or marinate gently with crushed unripe pawpaw/papain)! Conversely, lightly exercised back muscles (fillet/sirloin/rib) contain tiny delicate collagen—perfect for fast dry grilling, roasting, or frying!',
        ],
      },
      {
        heading: 'Fresh Fish Judging & The Multi-Talented Egg Inside Your Kitchen',
        paragraphs: [
          'Spotting truly fresh Nigerian market fish vs stale spoiled fish takes four rapid sensory checks: 1) Eyes MUST be bright, clear, and bulging cleanly outward (NEVER sunken, cloudy milky grey!); 2) Gills under the flap MUST shine bright cherry-red (NOT slimy brown/grey); 3) Flesh bounces back immediately when pressed cleanly with a fingertip (zero lasting dent!); 4) Scales cling tightly and smell cleanly like mild fresh water/sea breeze—NEVER strong rotten fishy ammonia!',
          'Meanwhile, eggs rank among nature’s neatest nutritional capsules—delivering 100%-reference HBV protein, Vitamins A, D, B₁₂, iron, and yolk lecithin (missing ONLY Vitamin C and carbs/fibre!). Remember egg white albumin begins coagulating firmly around ~60–65 °C while yolk thickens around ~65–70 °C: boiling eggs furiously in bubbling water for 20 minutes causes harmless yet ugly green-black Iron(II) Sulphide rings around the yolk (cool boiled eggs immediately under cold water to stop that reaction cleanly!).',
        ],
      },
    ],
    typesList: [
      { name: 'Red Meats & Offal', description: 'Beef, mutton, pork, chevon + liver/kidney; HBV protein, haem Iron, Zinc, B₁₂.', example: 'Neck/shank = slow stew; Fillet/sirloin = fast grill.' },
      { name: 'White vs Oily Fish', description: 'Lean white (croaker/tilapia) vs Omega-3 rich oily fish (mackerel/sardine).', example: 'Soft-boned whole sardines boost Calcium too!' },
      { name: 'Eggs (6 Culinary Superpowers)', description: 'Bind, thicken, aerate foams, emulsify mayo, glaze crusts, enrich sauces.', example: 'Never scramble/boil eggs on raging flame—curdles watery!' },
    ],
    characteristics: [
      'Fresh fish shows bright bulging eyes, bright red gills, firm springy flesh, and mild ocean/river smell.',
      'Egg yolk naturally emulsifies oil + vinegar into smooth mayonnaise via natural LECITHIN.',
      'Fresh eggs lie flat underwater; rotten gas-filled eggs float cleanly to the top.',
      'Cooked over-boiled eggs form green FeS rings when H₂S from white meets yolk iron.',
    ],
    advantages: [
      'Meat, fish, poultry, and eggs provide complete HBV amino acids + absorbable haeme iron & Vitamin B₁₂.',
      'Oily fish supply heart- and brain-protective Omega-3 fatty acids + Vitamin D.',
      'Unripe pawpaw enzyme (papain) tenderizes tough local beef cuts fast without chemical additives.',
    ],
    disadvantages: [
      'Warm tropical markets spoil fish and raw chicken within hours unless iced or cooked promptly.',
      'High-cholesterol egg yolks & fatty processed meats should stay moderated in cardiovascular diets.',
      'Overheating egg custards scrambles proteins ("syneresis"), squeezing watery whey out.',
    ],
    table: {
      title: 'Fresh vs Spoiled Sensory Inspection Checklist',
      headers: ['Protein Food', 'Signs of Peak Freshness', 'Warning Signs (REJECT!)'],
      rows: [
        ['Fresh Whole Fish', 'Bright bulging eyes, red gills, springy flesh, firm scales', 'Sunken cloudy eyes, brown slimy gills, finger-dent stays, sour odour'],
        ['Fresh Raw Beef', 'Bright red moist cut, firm pale fat, neutral clean smell', 'Greenish/grey slimy film, tacky surface, foul ammonia odour'],
        ['Fresh Shell Egg', 'Dull clean shell, sinks flat underwater, thick domed white & tight yolk', 'Floats upright in water, loud sloshing shake, greenish pink tint inside'],
        ['Dressed Poultry', 'Plump pale pink/cream breast, intact skin, dry clean joints', 'Sticky under-wing slime, bruised dark clots, pungent sour smell'],
      ],
    },
    diagram: {
      title: 'Egg Freshness Float Test & Internal Parts',
      ascii:
        '     [FRESH]            [1–2 WEEKS]           [STALE / ROTTEN!]\n' +
        '  ───────────────     ───────────────     ╭──  (Floating Up!) ──╮\n' +
        '                                              ╲____Air Cell____/\n' +
        '   (___Flat___)       (__Tilted 45°__)',
      description: 'Expanding blunt-end air cell lifts aging eggs upright until rotten eggs float straight to the surface.',
    },
    workedExamples: [
      {
        problem: 'While mixing fresh custard sauce with beaten egg yolks and warm milk directly over a high gas flame, a student notices sudden lumpy scrambled specks floating inside watery liquid. Name this culinary defect and explain how to avoid it.',
        steps: [
          'Defect: Over-coagulation / Syneresis ("Curdling")! Milk-egg proteins coagulate smoothly around ~75–82 °C, yet high direct boiling (>85–90 °C) tightens protein clumps sharply and squeezes watery whey out.',
          'Prevention: Always thicken egg custards gently in a Double Boiler (bain-marie over simmering water) stirring continuously off direct scorching heat!',
        ],
        answer: 'Curdling (syneresis) from overheating egg proteins; cook gently in a double boiler below boiling.',
      },
      {
        problem: 'Why should raw eggs bought at an open market NEVER be scrubbed clean in warm soapy water and stored wet for 10 days before baking?',
        steps: [
          'Hens lay eggs coated in an invisible natural protective protein seal ("bloom / cuticle") blocking pores.',
          'Washing eggs prematurely scrubs off that barrier AND lets bacteria draw straight through porous shells as the egg cools!',
          'Store unwashed dry blunt-end UP in cool racks, washing ONLY right before cracking!',
        ],
        answer: 'Washing strips the protective cuticle bloom, inviting Salmonella bacteria inside through microscopic shell pores.',
      },
    ],
    keyPoints: [
      'Tough heavily used beef cuts contain abundant collagen → tenderize via slow moist stewing or papain.',
      'Check fish freshness by bright bulging eyes, bright red gills, springy flesh, and fresh smell.',
      'Egg yolk Lecithin binds oil and vinegar permanently in mayonnaise; whisked whites trap air foams.',
      'Fresh eggs sink flat underwater; stale/rotten eggs tilt upright or float—discard floating eggs!',
      'Always cook poultry core cleanly ≥75 °C and never wash shell eggs long before storage.',
    ],
    topicSummary:
      'Selecting crisp fresh meat, poultry, fish, and eggs and applying gentle controlled heat preserves High Biological Value proteins, stops spoilage, and unlocks versatile culinary chemistry.',
    practiceQuestions: [
      { question: 'List four physical checks confirming a tilapia or mackerel in the market is genuinely fresh.', answer: '1) Clear bulging bright eyes; 2) Bright cherry-red clean gills; 3) Firm flesh springing back from finger press; 4) Tightly attached scales & clean fresh smell.', explanation: 'Fish spoils extremely rapidly by bacterial & enzymatic decay.' },
      { question: 'Which specific protein found in beef brisket softens slowly into gelatin during stewing, vs yellow Elastin?', answer: 'White COLLAGEN softens smoothly into gelatin in moist stewing; yellow ELASTIN ("gristle") never dissolves during normal cooking.', explanation: 'Cut out tough yellow tendons before stewing.' },
      { question: 'What is the role of the Chalazae inside a cracked raw hen’s egg?', answer: 'Two twisted white protein cords anchoring the yolk cleanly in the centre of the albumen cushioned away from shell impacts.', explanation: 'Prominent thick chalazae indicate peak egg freshness!' },
      { question: 'Why does mayonnaise stay creamy and united instead of separating into pooled oil over lemon juice?', answer: 'Egg yolk LECITHIN acts as a natural emulsifier coating oil droplets cleanly inside water/acid.', explanation: 'Classic oil-in-water emulsion.' },
      { question: 'How does unripe pawpaw skin tenderize tough goat meat when wrapped or crushed together briefly?', answer: 'Its natural proteolytic enzyme PAPAIN cleaves tough peptide bonds in muscle fibres and collagen prior to cooking.', explanation: 'Avoid overnight papain soaking so meat doesn’t turn pasty.' },
      { question: 'Why do hard-boiled eggs sometimes show an unsightly greenish-grey ring around the yolk, and how do you prevent it?', answer: 'Excess boiling releases sulphur (H₂S) from the white reacting with yolk iron into Iron(II) Sulphide; prevent by simmering gently ~8–10 min and plunging straight into cold water!', explanation: 'Harmless cosmetically yet indicates overcooking.' },
    ],
  },
  {
    id: 'sss-food-nut-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-food-nut',
    term: 'Second Term',
    order: 12,
    title: 'Milk, Dairy & Vegetarian Diets',
    summary:
      'Milk composition (~87% water, Casein & Whey protein, emulsified butterfat, Lactose sugar, Calcium, Riboflavin B₂—lacking Iron & Vitamin C), Milk heat-treatment & preservation (Pasteurization, UHT, Evaporated, Condensed, Skimmed, Milk Powder, Fermented Yoghurt/Nono), Cheese making (rennet curdling + whey), plus Vegetarian classifications (Lacto-ovo, Lacto, Vegan) and smart plant protein + B₁₂/Iron/Calcium balancing.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Called "Nature’s Nearly Complete Food", milk supplies growing bones with abundant Calcium, Vitamin B₂ (riboflavin), and elite Casein protein—yet carries almost ZERO Iron or Vitamin C! Meanwhile, fresh northern Nigerian Nono, smooth cheddar cheese, long-life UHT packs, and meat-free Vegetarian menus all turn either on mastering safe milk pasteurization OR smartly combining plant proteins, soy milk, beans, and B₁₂-fortified foods!',
    definitions: [
      { term: 'Milk Composition (~87% Water)', meaning: 'Rich biological emulsion containing Casein & Whey HBV proteins, easily digested butterfat, Lactose disaccharide sugar, Calcium, Phosphorus, Vitamins A/D/B₂—lacking Iron, Vitamin C, and dietary fibre!' },
      { term: 'Pasteurization vs UHT Sterilization', meaning: 'HTST Pasteurization heats raw milk to 72 °C for 15 seconds (kills TB/pathogens while preserving fresh taste; requires fridge ~5 days!); UHT blasts ≥135 °C for 2–4 seconds in aseptic cartons (lasts 6+ months unrefrigerated unopened!).' },
      { term: 'Evaporated vs Sweetened Condensed Milk', meaning: 'Evaporated milk removes ~60% water unsweetened and sterilizes tins; Condensed milk removes water AND adds ~40–45% sugar as a chemical preservative!' },
      { term: 'Yoghurt / Nono Fermentation & Cheese Making', meaning: 'Lactic acid bacteria (Lactobacillus) convert lactose → lactic acid souring Nono/yoghurt cleanly; Rennet enzyme coagulates casein into solid Cheese Curds pressed apart from liquid Whey!' },
      { term: 'Vegetarian Classifications (Lacto-Ovo, Lacto, Vegan)', meaning: 'Lacto-Ovo eats dairy + eggs (no meat/fish); Lacto eats dairy (no eggs/meat); Strict Vegan avoids ALL animal products (requiring careful Vitamin B₁₂, Calcium, Iron, Omega-3 & legume-cereal protein pairing!).' },
    ],
    formulas: [
      { label: 'Two Classic Milk Thermal Treatments', expression: '• HTST Pasteurization:  72 °C for 15 sec → Rapid chill ≤4 °C (Fresh Fridge Milk)\n• UHT Sterilization:    135–140 °C for 2–4 sec → Aseptic Foil Carton (Shelf-Stable!)', notes: 'Always boil raw farm cow milk before drinking if unpasteurized to prevent Brucellosis and Bovine Tuberculosis!' },
      { label: 'Vegan Nutritional Safeguard Formula', expression: '[Cereals + Legumes/Soy] + [Vit C + Leafy Iron] + [Fortified B₁₂ / Plant Calcium] + [Morning Sun Vit D]', notes: 'Strictly avoid zero-B₁₂ traps: natural unfortified plant foods contain NO active Vitamin B₁₂—vegans MUST use fortified cereals/soy milk or supplements!' },
    ],
    sections: [
      {
        heading: 'Milk Nutrition, Processing, Yoghurt (Nono) & Cheese Chemistry',
        paragraphs: [
          'Milk is super gentle to digest yet lacks Iron, Vitamin C, and fibre (which is why infants MUST start iron-rich weaning solids around 6 months!). Notice what happens when boiling fresh milk lazily in an open saucepan: soluble Whey proteins (lactalbumin) coagulate into a floating surface skin trapping steam bubbles underneath until the pot suddenly boils over cleanly across your cooker—always warm gently with stirring and store milk covered in the dark so sunlight does NOT destroy light-sensitive Riboflavin (Vitamin B₂)!',
          'Processing stretches milk shelf-life ingeniously: removing water produces Evaporated milk (popular in Nigerian tea!), adding heavy sucrose creates thick Condensed milk, spray-drying hot droplets makes instant Skimmed/Full-Cream Milk Powder (skim drops fat to <0.5% for heart diets!), fermenting with beneficial bacteria makes probiotic Yoghurt/Nono (easier to digest for mild lactose intolerance!), and coagulating warm milk with acid/rennet separates protein/fat Cheese Curds cleanly from nutritious liquid Whey!',
        ],
      },
      {
        heading: 'Planning Balanced Vegetarian and Strict Vegan Diets Safely',
        paragraphs: [
          'Millions thrive vibrantly on meat-free diets for health, religious, ecological, or ethical reasons—provided meals replace meat intelligently rather than simply eating plain white rice + plain lettuce! Lacto-Ovo vegetarians effortlessly obtain HBV protein, Calcium, and Vitamin B₁₂ from milk, yoghurt, cheese, and eggs alongside beans and vegetables.',
          'Strict VEGANS omit eggs, honey, and dairy altogether, creating FOUR crucial nutritional checkpoints: 1) Pair cereals + legumes daily (ofada rice + beans, millet pap + soybean milk, bread + groundnut peanut butter) for complete amino acids; 2) Include calcium-set tofu/soy milk, sesame seeds, okra, and fortified drinks for Calcium; 3) Boost plant Iron (beans, ugwu, lentils) with fresh citrus Vitamin C; 4) Secure Vitamin B₁₂ via fortified yeast/cereals or B₁₂ supplements to prevent irreversible nerve damage and megaloblastic anaemia!',
        ],
      },
    ],
    typesList: [
      { name: 'Processed Milks', description: 'Pasteurized, UHT long-life, Evaporated, Condensed, Skimmed/Whole Powder.', example: 'UHT cartons last months sealed at room temperature.' },
      { name: 'Fermented Dairy & Cheese', description: 'Nono / Greek Yoghurt (bacterial acid), Hard/Soft Cheese (rennet curds).', example: 'Fura da Nono pairs fermented milk protein with spiced millet balls!' },
      { name: 'Vegetarian Tiers', description: 'Pescatarian (eats fish), Lacto-Ovo (dairy+eggs), Lacto (dairy), Strict Vegan (plants only).', example: 'Moi-moi + Ofada rice + fortified soy milk feeds Vegans cleanly.' },
    ],
    characteristics: [
      'Fresh cow milk is ~87% water and excels in Calcium, Phosphorus, Casein, and Vitamin B₂—yet lacks Iron & Vit C.',
      'Sunlight destroys Riboflavin (Vit B₂) rapidly in clear glass milk bottles.',
      'Cheese curd holds mainly Casein protein + fat + calcium; drained Whey holds water, lactose, and water-soluble whey protein.',
      'Strict Vegan diets require explicit fortified/supplemented Vitamin B₁₂ since true B₁₂ exists naturally ONLY in animal/microbial foods.',
    ],
    advantages: [
      'Dairy & yoghurt strengthen growing bones/teeth cleanly and boost gut probiotics.',
      'Powdered & UHT milk distribute dairy nutrition safely into rural zones lacking uninterrupted fridge power.',
      'Well-planned plant-based vegetarian meals run naturally high in fibre and low in saturated cholesterol.',
    ],
    disadvantages: [
      'Unpasteurized raw milk transmits Tuberculosis (Mycobacterium bovis) and Brucellosis.',
      'Lactase deficiency in many adults triggers gas/diarrhoea with fresh milk (often tolerated better as fermented yoghurt!).',
      'Poorly planned vegan diets risk Vitamin B₁₂ anaemia, Zinc/Iron depletion, and childhood growth lag.',
    ],
    table: {
      title: 'Dairy Preservation & Vegetarian Nutrition Quick Matrix',
      headers: ['Product / Diet Type', 'Key Process / Allowed Foods', 'Main Nutrient Feature / Watchpoint'],
      rows: [
        ['Pasteurized Milk (72 °C/15s)', 'Mild heat kills pathogens, preserves fresh taste', 'Keep chilled ≤4 °C; use within ~4–5 days; light destroys B₂'],
        ['Evaporated vs Condensed', '60% water evaporated (+ 45% sugar in Condensed)', 'Condensed preserved by sugar (very high sugar/calories!)'],
        ['Hard / Local Wara Cheese', 'Coagulated Casein curds pressed from liquid Whey', 'Concentrated HBV protein + Calcium + Fat; zero Vit C'],
        ['Lacto-Ovo Vegetarian', 'Plant foods + Milk, Cheese, Yoghurt, Eggs', 'Easy B₁₂ & HBV protein; pair beans + Vit C for Iron'],
        ['Strict Vegan', '100% Plant foods ONLY (no meat, fish, egg, dairy)', 'MUST get fortified Vitamin B₁₂ + soy/bean complementation!'],
      ],
    },
    diagram: {
      title: 'Separating Milk into Cheese Curds vs Whey',
      ascii:
        '  Warm Milk ──(+ Rennet / Sodom Apple / Lemon Juice)──▶ Coagulates Casein!\n' +
        '                                                          │\n' +
        '                        ┌─────────────────────────────────┴────────────────────────────────┐\n' +
        '                        ▼                                                                  ▼\n' +
        '        [SOLID CURDS: Casein + Fat + Calcium]                              [LIQUID WHEY: Water + Lactose + Whey Protein]',
      description: 'Traditional cheese/wara coagulation separating solid protein-calcium curds from liquid whey.',
    },
    workedExamples: [
      {
        problem: 'Design ONE hearty Nigerian dinner strictly suitable for a Strict VEGAN adult supplying complete essential amino acids, adequate Iron uptake, Calcium, and Vitamin B₁₂.',
        steps: [
          'Complete Protein: Steamed Ofada brown rice paired with thick Tomato-Bean Stew / Steamed Moi-Moi cooked with melon seeds (egusi) — cereal + legume mutual supplementation!',
          'Calcium & Iron + Vit C: Sautéed fluted pumpkin (ugu) & okra garnished with fresh tomatoes + sliced fresh orange (Vit C unlocks bean/ugu iron!).',
          'Vitamin B₁₂: A glass of B₁₂- & Calcium-fortified Soy Milk (or fortified nutritional yeast sprinkled on stew) — ZERO animal meat, fish, eggs, or cow dairy used!',
        ],
        answer: 'Ofada rice + bean moi-moi + sautéed ugu/okra + fresh orange + B₁₂/Calcium-fortified soy milk.',
      },
      {
        problem: 'Explain why traditional West African fermented Nono/Yoghurt is often gentler on adults with mild Lactose Intolerance than drinking plain fresh chilled milk.',
        steps: [
          'During fermentation, live lactic acid bacteria digest a large share of milk sugar (Lactose) straight into soothing Lactic Acid!',
          'Lower remaining lactose reduces gut bloating and cramps sharply.',
        ],
        answer: 'Beneficial bacteria pre-digest milk lactose into lactic acid during fermentation.',
      },
    ],
    keyPoints: [
      'Milk supplies elite Casein/Whey protein, Calcium, Phosphorus, and Riboflavin (B₂) yet lacks Iron and Vitamin C.',
      'HTST Pasteurization (72 °C/15s) keeps milk fresh refrigerated; UHT (135 °C/2–4s) keeps cartons shelf-stable months.',
      'Store milk in dark opaque bottles/cartons to shield Riboflavin from UV light.',
      'Lacto-Ovo vegetarians rely on eggs + dairy alongside beans; Strict Vegans require fortified/supplemented Vitamin B₁₂.',
      'Always boil raw unpasteurized farm milk safely before consumption.',
    ],
    topicSummary:
      'Milk processing technologies safely preserve dairy nutrition across pasteurized, UHT, fermented, and cheese products, while thoughtful legume-grain pairing and B₁₂/iron planning make vegetarian diets thrive.',
    practiceQuestions: [
      { question: 'Name two essential nutrients conspicuously absent or deficient in plain whole cow’s milk.', answer: 'Iron and Vitamin C (plus dietary fibre).', explanation: 'Why exclusive milk feeding past 6 months risks infant iron-deficiency anaemia.' },
      { question: 'Contrast HTST Pasteurized Milk with UHT (Ultra-High Temperature) Milk regarding processing heat and shelf storage.', answer: 'Pasteurized uses 72 °C for 15 sec and MUST be refrigerated (~5 days); UHT heats ~135–140 °C for 2–4 sec aseptically and stores unrefrigerated sealed for months.', explanation: 'UHT sterilizes heat-resistant bacterial spores.' },
      { question: 'What is the primary difference between tinned Evaporated Milk and Sweetened Condensed Milk?', answer: 'Evaporated milk is unsweetened concentrated milk heat-sterilized in cans, whereas Condensed milk adds ~40–45% cane sugar as a preservative.', explanation: 'Never substitute condensed milk inside savoury white sauces!' },
      { question: 'Which specific vitamin MUST strict Vegans obtain from fortified foods or supplements to protect nerves and red blood cells?', answer: 'Vitamin B₁₂ (Cobalamin).', explanation: 'Plants do not synthesize Vitamin B₁₂ naturally.' },
      { question: 'Explain how soft local Nigerian Wara cheese or European cheese is coagulated from warm milk.', answer: 'Adding coagulants like Rennet enzymes, Sodom apple leaf extract, or acid precipitates insoluble Casein protein + fat into solid Curds drained from liquid Whey.', explanation: 'Concentrates dairy protein cleanly.' },
      { question: 'Why does milk boil over so suddenly compared with plain water when heated uncovered?', answer: 'Coagulated surface skin traps rising steam vapour underneath until expanding pressure lifts foam explosively over the rim.', explanation: 'Stir gently or heat via low simmer.' },
    ],
  },
  {
    id: 'sss-food-nut-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-food-nut',
    term: 'Second Term',
    order: 13,
    title: 'Raising Agents & Flour Cookery',
    summary:
      'Physical, Chemical, and Biological Leavening physics expanding batters and doughs: Air incorporation (sieving, creaming, whisking), Steam expansion (popovers, choux pastry, puff pastry), Chemical CO₂ (Baking Powder, Bicarbonate of Soda + Acid), Biological Fermentation (Yeast Saccharomyces cerevisiae converting sugars → CO₂ + ethanol), Gluten strength vs Weak Cake Flours.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Pour plain flour and water into a hot pan and you bake a hard flat cracker biscuit; capture microscopic gas bubbles inside that exact same paste BEFORE hitting oven heat, and you pull out airy tall sandwich bread, feather-light sponge cakes, and puffed choux buns! Every tall baked treat runs on ONE golden gas-expansion principle: trap tiny Air, Steam, or Carbon Dioxide bubbles cleanly inside stretchy wheat protein or beaten egg walls until oven heat sets the airy honeycomb permanent!',
    definitions: [
      { term: 'Raising (Leavening) Agent', meaning: 'Any physical gas, steam, chemical reaction, or living yeast generating expanding gas bubbles inside batters or doughs so oven heat puffs and sets them light and porous!' },
      { term: 'Mechanical Air Incorporation', meaning: 'Physical trapping of air bubbles via fine wire sieving of flour, brisk creaming of butter + sugar, rubbing-in fat, or high-speed egg whisking (fatless sponge!).' },
      { term: 'Steam Leavening (Moisture Vaporization)', meaning: 'Rapidly expanding water vapour (expanding >1,600× liquid volume at 100 °C!) that puffs wet batters, choux pastry éclairs, and layered puff pastry inside hot 210–230 °C ovens!' },
      { term: 'Chemical Raising Agents (Baking Soda vs Baking Powder)', meaning: 'Baking Soda (NaHCO₃) is pure alkali requiring added acid (buttermilk/lemon/cream of tartar) to fizz CO₂ without soapy yellow taste; Baking Powder ALREADY blends NaHCO₃ + dry acid salt + dry starch stabilizer!' },
      { term: 'Biological Yeast (Saccharomyces cerevisiae)', meaning: 'Living single-celled fungus feeding anaerobically on sugars around 27–38 °C ("proving") to release Carbon Dioxide gas bubbles + trace flavourful alcohol boiled off cleanly during baking!' },
    ],
    formulas: [
      { label: 'Chemical & Yeast Gas Reactions', expression: '• Baking Soda + Acid:  NaHCO₃ + H⁺ ──▶ Na⁺ + H₂O + CO₂(gas)↑   [Needs acid!]\n• Double-Acting Baking Powder: Releases some CO₂ wet cold, MORE CO₂ hot in oven!\n• Yeast Fermentation: C₆H₁₂O₆ ──(Yeast ~30–35 °C)──▶ 2 C₂H₅OH + 2 CO₂(gas)↑', notes: 'Wait: Boiling >60 °C or ice-cold 0 °C kills or freezes yeast! Always warm water/milk strictly lukewarm ("blood heat" ~37 °C)!' },
      { label: 'Selecting Flour Strength Safely', expression: 'Strong Hard Wheat Flour (11–14% Gluten) ──▶ Yeast Bread & Puff Pastry (needs strong stretch!)\nSoft Weak Wheat Flour (7–9% Gluten)   ──▶ Tender Sponge Cakes, Scones & Shortcrust Biscuits!', notes: 'Adding starch/cornflour weakens strong bread flour cleanly when baking extra-delicate sponge cakes!' },
    ],
    sections: [
      {
        heading: 'Physical (Air + Steam) and Chemical Leavening Mechanisms',
        paragraphs: [
          'Fatless Swiss Roll sponge cakes contain ZERO baking powder—they rise magically purely on AIR beaten vigorously with a wire whisk into warm whole eggs + caster sugar until thick ribbon trails hold for 3 seconds, then folding sieved flour gently with a metal spoon (a wooden spoon crushes trapped air bubbles!). Similarly, choux pastry buns and crispy Yorkshire batters hold ZERO baking powder—simply shoving wet high-moisture paste into a blazing hot ~220 °C oven flashes liquid water straight into roaring STEAM that blasts hollow crispy domes!',
          'Baking Powder works reliably inside medium-moisture cakes and scones because it contains BOTH bicarbonate of soda AND dry acid salts (e.g. monocalcium phosphate / cream of tartar) separated safely by dry cornstarch! Always store baking powder lids tightly shut in dry cupboards—damp kitchen steam triggers premature fizzing right inside the tin! If using pure Bicarbonate of Soda ALONE (like dark gingerbread or soda bread), you MUST supply sour milk, buttermilk, treacle, or lemon juice acid—otherwise excess un-neutralized soda leaves a bitter soapy yellow-brown spot inside the crumb!',
        ],
      },
      {
        heading: 'Biological Yeast Fermentation & Balancing Gluten Structure',
        paragraphs: [
          'Baker’s Yeast (fresh compressed blocks or instant dry granules) is alive! Give yeast three comforts: mild sugar/maltose food (too much concentrated sugar/salt draws water out by osmosis and slows yeast down!), moist warm liquid (~30–38 °C, NEVER hot scalding water!), and time to "prove" in a draft-free warm corner until dough doubles in airy volume!',
          'Just as vital is matching FLOUR strength to the raising method: bread doughs require high-protein Strong Flour kneaded vigorously so elastic Gluten forms strong stretchy balloons holding yeast CO₂ over hours; conversely, shortcrust meat-pie pastry and delicate Queen cakes need Soft Weak Flour handled minimally (rubbing fat gently into flour coats gluten grains waterproof so pastry melts short and crumbly rather than chewy and rubbery!).',
        ],
      },
    ],
    typesList: [
      { name: 'Physical Agents (Air & Steam)', description: 'Sieving, creaming, whisking + 100 °C steam explosion in high-heat batters.', example: 'Choux éclairs, flaky pastry & fatless Swiss roll.' },
      { name: 'Chemical Agents (Soda / Baking Powder)', description: 'Rapid acid-alkali CO₂ bubbles in scones, quick breads & Queen cakes.', example: 'Double-acting baking powder (cornstarch keeps dry!).' },
      { name: 'Biological Yeast (Fermentation)', description: 'Saccharomyces cerevisiae converts dough sugars slowly into CO₂ + aroma.', example: 'Agege bread, doughnuts & cinnamon rolls.' },
    ],
    characteristics: [
      'Air expands in oven heat while steam expands >1,600× liquid water volume.',
      'Baking Powder already contains dry acid + dry starch stabilizer; pure Baking Soda requires an outside acid.',
      'Yeast thrives around ~28–38 °C and dies instantly above ~55–60 °C.',
      'Over-mixing/beating cake or shortcrust batter toughens gluten, making baked goods leathery.',
    ],
    advantages: [
      'Matching raising agents cleanly creates diverse textures from crispy wafers to tall spongy bread.',
      'Yeast fermentation produces unmatched savoury fermented bread aroma alongside airy crumb.',
      'Chemical baking powder lets quick biscuits and cakes enter the oven immediately with zero wait.',
    ],
    disadvantages: [
      'Excess baking soda without acid imparts unpleasant soapy alkalinity and yellow specks.',
      'Opening hot oven doors early collapses delicate setting steam/air cells flat!',
      'Using scalding milk kills yeast completely, yielding rock-hard flat bread bricks.',
    ],
    table: {
      title: 'The Four Leavening Gases & Culinary Triggers',
      headers: ['Raising Agent', 'Gas Produced', 'How Incorporated', 'Signature Examples'],
      rows: [
        ['Air', 'Heated Nitrogen/O₂ expansion', 'Sieving, Creaming butter+sugar, Whisking eggs', 'Swiss Roll, Pound/Madeira cake'],
        ['Steam', 'Water vapour (>1,600× expansion)', 'High liquid batter + very hot 210–230 °C oven', 'Choux pastry, Puff pastry, Pancakes'],
        ['Baking Powder / Soda', 'Carbon Dioxide (CO₂)', 'Moisture + Heat (Acid + NaHCO₃)', 'Queen cakes, Scones, Banana bread'],
        ['Baker’s Yeast', 'Carbon Dioxide (CO₂) + Ethanol', 'Living yeast fermenting warm dough (~35 °C)', 'Loaf bread, Ring doughnuts'],
      ],
    },
    diagram: {
      title: 'Oven Heat Curve: Gas Expansion vs Protein Setting',
      ascii:
        '  Warm Oven Entry ──▶ [Air / Steam / CO₂ Bubbles EXPAND & Stretch Gluten/Egg!] \n' +
        '                                       │\n' +
        '  Peak (~75–95 °C) ──▶ [Gluten & Egg SET Rigid + Starch Gelatinizes!] ──▶ Permanent Airy Crumb!',
      description: 'Gas bubbles must expand BEFORE flour/egg proteins coagulate solid, yet NOT escape before walls set!',
    },
    workedExamples: [
      {
        problem: 'A baker substitutes 2 teaspoons of pure Bicarbonate of Soda directly in place of Baking Powder inside a plain vanilla milk sponge cake (zero lemon or sour milk added). Describe TWO defects in the baked cake.',
        steps: [
          'Without an acidic ingredient (like cream of tartar, buttermilk, or lemon juice), part of the alkaline sodium carbonate remains unreacted inside the batter!',
          'Defect 1: Bitter, soapy metallic alkaline taste!',
          'Defect 2: Ugly yellow-brown blotched crumb (plus poorer volume than balanced acid-base CO₂ release)!',
        ],
        answer: 'Unreacted alkaline soda produces a bitter soapy flavour and yellow-brown crumb spots.',
      },
      {
        problem: 'Why does folding flour into whipped fatless egg-sugar sponge demand a flat METAL tablespoon cutting softly in figure-8s rather than whipping briskly with a heavy wooden spoon?',
        steps: [
          'Fatless sponge relies 100% on delicate air bubbles suspended in whipped egg albumin (zero baking powder!).',
          'A sharp-edged thin METAL spoon cuts cleanly through foam with minimal bubble collapse, whereas vigorous wooden stirring knocks air straight out and triggers tough gluten!',
        ],
        answer: 'Gentle figure-8 metal-spoon folding incorporates flour without knocking out trapped air foams or building tough gluten.',
      },
    ],
    keyPoints: [
      'Four raising vehicles power baked food: Air, Steam, Chemical CO₂ (Baking Powder/Soda), and Biological Yeast CO₂.',
      'Baking Powder is complete (Soda + Acid + Starch); Baking Soda alone MUST pair with sour/acidic liquid.',
      'Yeast needs lukewarm moisture (~30–38 °C), food sugar, and time—boiling water kills yeast cells dead!',
      'Use Strong high-gluten flour for yeast bread; Soft low-gluten flour for tender cakes & crumbly shortcrust.',
      'Avoid slamming oven doors early before proteins & gelatinized starch set rigid walls around expanded gas.',
    ],
    topicSummary:
      'Flour cookery succeeds by pairing tailored gluten strength with controlled Air, Steam, Chemical CO₂, and Yeast fermentation until oven heat sets a crisp airy crumb.',
    practiceQuestions: [
      { question: 'Name the THREE ingredients pre-blended inside standard commercial Baking Powder.', answer: 'Sodium bicarbonate (alkali), a dry acid salt (e.g., cream of tartar / monocalcium phosphate), and dry cornstarch (prevents damp premature reaction).', explanation: 'Adds water and heat to fizz CO₂ automatically.' },
      { question: 'What primary physical raising agent puffs hollow choux pastry cream buns and crispy layered puff pastry?', answer: 'STEAM (rapid water vaporization at high oven temperatures ~210–230 °C).', explanation: 'Water expands over 1,600 times upon boiling inside sealed dough.' },
      { question: 'State why mixing yeast granules into hot 70 °C water stops bread dough from rising.', answer: 'High heat above ~55–60 °C kills living Saccharomyces yeast fungi so zero fermentation CO₂ is produced.', explanation: 'Always test warm water comfortably against the inner wrist (~37 °C).' },
      { question: 'Why should flour ALWAYS be sieved from a slight height before folding into cake mixtures?', answer: 'Sieving removes dry lumps AND traps light pockets of Air evenly throughout the flour particles.', explanation: 'Boosts light mechanical aeration effortlessly.' },
      { question: 'Why is Salt added to yeast bread dough in small measured quantities—never dumped directly on top of raw yeast?', answer: 'Small salt strengthens gluten elasticity and flavours bread, yet direct high salt concentration pulls water out of yeast cells by osmosis, killing/stunting fermentation!', explanation: 'Keep raw yeast and salt on opposite sides of the mixing bowl initially!' },
      { question: 'What causes a cake baked with Baking Powder to sink cleanly into a hollow crater right down the middle?', answer: 'Too much raising agent stretching walls too thin, underbaking, OR jarring/opening the oven door before egg/gluten structure sets!', explanation: 'Gas escapes before starch & egg walls solidify.' },
    ],
  },
  {
    id: 'sss-food-nut-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-food-nut',
    term: 'Second Term',
    order: 14,
    title: 'Cakes, Biscuits & Bread Making',
    summary:
      'Step-by-step mastery of the four basic cake methods (Rubbing-in, Creaming, Whisking, Melting), biscuit dough ratios & crispness science, complete Yeast Bread pipeline (kneading, first fermentation/proving, knocking back, shaping, final proof, baking, cooling on wire rack), plus systematic Cake/Bread Fault Diagnosis (sunken middle, cracked peak, heavy streak, dry crumbly loaf).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Walk into any bakery and smell warm bread loaves and golden vanilla sponge cakes cooling on wire racks—behind those four iconic cake styles and crusty bread loaves lie exact fat-to-flour ratios! Rubbing cool butter gently into flour makes crumbly rock buns; creaming soft butter + sugar pale & fluffy lifts rich Victoria Queen cakes; whisking eggs alone builds airy Swiss Rolls; while kneading elastic bread dough transforms wheat gluten into springy artisan loaves!',
    definitions: [
      { term: 'Rubbing-In Method (Fat ≤ ½ Flour)', meaning: 'Coating sieved flour gently using fingertips with cool hard fat (ratio ~1:4 to 1:2 fat:flour) to fine breadcrumb texture before mixing quick rock buns, scones, and shortcrust pastry.' },
      { term: 'Creaming Method (Equal Fat : Sugar : Flour)', meaning: 'Beating softened butter/margarine + fine sugar vigorously until pale, light, and fluffy—trapping millions of tiny air bubbles around sugar crystals—for Queen cakes, Pound cakes, and Wedding cakes!' },
      { term: 'Whisking Method (Fatless Sponge)', meaning: 'Zero added butter/oil! Whisking whole eggs + sugar furiously over mild warm steam until pale thick ribbons trap pure mechanical air—ideal for Swiss Rolls & Genoese sponges.' },
      { term: 'Melting Method (Sticky Spiced Cakes)', meaning: 'Gently melting fat, sugar, syrup/honey/treacle together in a saucepan before stirring into flour + bicarbonate soda—creating moist, dense gingerbreads and flapjacks!' },
      { term: 'Knocking Back & Gluten Windowpane', meaning: 'Gently punching risen bread dough after first fermentation to redistribute warm yeast cells, release giant uneven gas pockets, and relax elastic gluten for fine uniform crumb!' },
    ],
    formulas: [
      { label: 'Classic Fat-to-Flour Cake Ratio Ladder', expression: '• Rubbing-In (Rock Buns/Scones): Fat = 1/4 to 1/2 Flour  (Needs Milk + Baking Powder!)\n• Creaming (Queen / Rich Cake):   Fat ≈ Sugar ≈ Flour (1:1:1 — Rich, velvety, keeps days!)\n• Whisking (Fatless Sponge):      Zero Fat (25g Flour + 25g Sugar per Egg!)', notes: 'Notice how fat coats flour particles: MORE fat gives softer velvety keeping quality, LESS fat dries out quickly unless eaten warm!' },
      { label: 'Bread Making 7-Stage Pipeline', expression: '1. Mix (Strong Flour + Yeast + Warm Liquid)  ──▶  2. Knead 10 min (Elastic Gluten!)  ──▶  3. 1st Proof (Double!)\n──▶  4. Knock Back & Shape  ──▶  5. 2nd Proof in Tin  ──▶  6. Bake ~220 °C (Tap base = Hollow!)\n──▶  7. Cool Unwrapped on WIRE RACK (prevents soggy sweaty crust!)', notes: 'Cooling hot loaves directly on solid wooden boards traps underside steam condensation and turns bottoms soggy!' },
    ],
    sections: [
      {
        heading: 'Comparing the Four Cake Methods & Troubleshooting Cake Faults',
        paragraphs: [
          'Pick the exact cake method for the right richness and fat budget: Rubbing-In stretches tiny butter (100 g fat : 200 g flour) into rugged economical Rock Buns—cool palms ONLY using fingertips from high above the bowl so heat never melts butter! Creaming uses equal/near-equal softened butter, sugar, eggs, and self-raising flour; add beaten eggs SLOWLY one spoon at a time with 1 tbsp flour if batter starts separating ("curdling")!',
          'Know classic cake diagnostics: Sunken Middle = too much sugar/raising agent, undercooked centre, or jarring oven door early! Peaked & Cracked Top = oven too HOT (crust bakes stiff while centre erupts upward!) OR tin too small! Heavy Sticky Streak at Bottom = cake batter curled ("curdled") during egg beating OR over-liquefied fruit sunk down! Dry Tough Rock Cake = over-mixed after adding flour or baked too cool slowly!',
        ],
      },
      {
        heading: 'Biscuit Crispness & Step-by-Step Yeast Bread Science',
        paragraphs: [
          'Crisp shortbread and chin-chin biscuits rely on LOW water (often ZERO liquid other than fat + sugar + egg yolk!) so minimal gluten forms and baked moisture drops almost zero—store cooled biscuits strictly in airtight tins immediately before Nigerian humid air softens them limp! Note the fun contrast: cooling cakes left exposed turn stale/hard, whereas damp humid air turns crisp biscuits soft & soggy!',
          'In Yeast Bread, kneading vigorously for 8–10 minutes stretches hydrated gliadin and glutenin into a thin translucent "windowpane" sheet without tearing! After the 1st fermentation doubles volume, Knock Back firmly, shape smooth tight loaves (seam tucked underneath into greased tins!), proof gently until risen cleanly ~1 cm above tin rim, and bake fiercely (~220 °C) initially so yeast gets one final thermal surge ("oven spring") before dying around 60 °C while starch gelatinizes firm! Un-tin onto an open wire rack immediately when the bottom thumps crisp and hollow!',
        ],
      },
    ],
    typesList: [
      { name: 'Rubbing-In & Melting Methods', description: 'Low-cost quick family cakes (rock buns, scones) & spiced syrup loaves (gingerbread).', example: 'Use cool fingertips cleanly so butter never oils flour prematurely.' },
      { name: 'Creaming & Whisking Methods', description: 'Velvety rich Queen/celebration cakes vs featherweight Swiss roll sponges.', example: 'Add 1 tbsp flour if creamed eggs threaten to curdle.' },
      { name: 'Biscuits & Yeast Loaves', description: 'Low-moisture crisp shortbread vs kneaded strong-flour fermented bread.', example: 'Tap baked loaf base cleanly—hollow drum sound = done!' },
    ],
    characteristics: [
      'Higher fat proportions ("Creaming") extend freshness and soft crumb days longer than low-fat Rubbing-In scones.',
      'Room-temperature eggs added gradually prevent fatty creamed mixtures from curdling.',
      'Cold air turns biscuits crisp in airtight tins; humid air makes biscuits go soft while bread goes stale!',
      'Bread kneading develops strong elastic gluten; cake folding minimizes gluten completely.',
    ],
    advantages: [
      'Understanding fat-sugar-flour ratios empowers custom recipe scaling without wasting costly butter/eggs.',
      'Pinpointing exact cake faults (cracked peak vs sunken hollow) fixes oven settings on the very next bake.',
      'Kneading + double proving builds bakery-soft sandwich loaves cleanly at home.',
    ],
    disadvantages: [
      'Dumping cold fridge eggs fast into creamed butter causes instant separated curdling and coarse heavy crumb.',
      'Over-proving bread past double size stretches gluten webs past breaking point, collapsing loaves flat in the oven!',
      'Leaving fresh bread sealed warm inside plastic wraps traps steam and invites rapid mould growth.',
    ],
    table: {
      title: 'WAEC Bakery Fault Diagnosis Chart (Cakes & Bread)',
      headers: ['Observed Defect', 'Most Probable Cause(s)', 'How to Prevent Next Time'],
      rows: [
        ['Sunken crater in Cake centre', 'Excess baking powder/sugar; oven door slammed/opened early; underbaked', 'Measure accurately; NEVER open oven before 75% time!'],
        ['Cracked pointed peak on Cake', 'Oven temperature TOO HIGH; tin too small; over-stiff mix', 'Lower oven ~15 °C; fill tins only 2/3 full!'],
        ['Curdled mixture → Heavy bottom streak', 'Cold eggs added too fast into creamed fat/sugar', 'Use room-temp eggs; beat 1 tbsp at a time + pinch flour'],
        ['Heavy dense small Bread loaf', 'Over-heated liquid killed yeast; under-kneaded weak flour; too short proof', 'Use strong bread flour, ~37 °C warm water, full 10-min knead'],
        ['Large gaping holes in Bread slice', 'Skipped "Knocking Back" cleanly between 1st & 2nd proofs', 'Knock back evenly after 1st proof to even out gas cells'],
      ],
    },
    diagram: {
      title: 'Cake Methods Spectrum: Light Air vs Rich Fat',
      ascii:
        '  [WHISKING (0% Fat)] ──▶ [RUBBING-IN (25–50% Fat)] ──▶ [CREAMING (100% Fat)] ──▶ [MELTING (Syrup/Fat)]\n' +
        '    Feather-light!          Economical / Scones          Rich Velvet Crumb!        Sticky Dark Loaves',
      description: 'Progression across all four standard cake-making techniques.',
    },
    workedExamples: [
      {
        problem: 'A student bakes a rich Victoria Queen Cake that looks golden brown outside after just 12 minutes, yet pulls out with a huge volcanic crack down the middle and gooey raw batter inside. Diagnose the oven setting and state the fix.',
        steps: [
          'Heat set TOO HIGH: intense oven temperature baked and solidified the outside skin instantly at minute 10 while interior gas continued expanding violently—blowing open a cracked volcano peak!',
          'Fix: Preheat moderately (~175–180 °C instead of 220 °C) and place tin cleanly on the middle shelf for even golden baking through the core.',
        ],
        answer: 'Oven temperature too hot; bake evenly on middle shelf at ~175–180 °C.',
      },
      {
        problem: 'Contrast why freshly baked crispy chin-chin/shortbread turns soft if left uncovered overnight in Lagos, while fresh bread slices go dry and hard if left uncovered overnight.',
        steps: [
          'Dry crisp biscuits hold ultra-low moisture (~2%), so humid tropical air (~80% RH) transfers moisture INTO the biscuit, turning it soggy!',
          'Moist fresh bread (~35% moisture) loses water OUT into air AND undergoes starch retrogradation (crystallizing firm = staling)!',
        ],
        answer: 'Dry biscuits absorb humid air and soften; moist bread loses moisture and undergoes starch retrogradation (stales).',
      },
    ],
    keyPoints: [
      'Master the four cake techniques: Rubbing-in, Creaming, Whisking, and Melting.',
      'Prevent curdled creamed batter by using room-temp eggs added slowly with 1 tbsp flour.',
      'Cracked top = oven too hot; Sunken middle = excess raising/sugar or jarring/opening door early.',
      'Bread needs Strong Flour + 10 min Kneading + Warm (~37 °C) Yeast + 1st Proof + Knock Back + 2nd Proof.',
      'Always cool cakes and baked bread loaves directly on open wire racks so steam escapes underneath.',
    ],
    topicSummary:
      'Understanding fat-flour ratios, mechanical air/egg stability, systematic yeast bread kneading/proving, and exact fault diagnostics empowers consistent bakery quality across cakes, biscuits, and loaves.',
    practiceQuestions: [
      { question: 'Why should butter or margarine be rubbed into flour using cool fingertips lifted slightly above the mixing bowl?', answer: 'Cool light lifting traps air bubbles cleanly while preventing warm palms from melting fat unevenly into sticky greasy flour.', explanation: 'Fine dry breadcrumbs ensure crisp tender scones and pastry.' },
      { question: 'State two ways to rescue a creamed butter-sugar-egg mixture that has started to curdle.', answer: 'Beat in 1 tablespoon of measured dry flour immediately to absorb excess egg water, and ensure subsequent egg additions are small & room-temperature.', explanation: 'Resets clean smooth emulsion.' },
      { question: 'Give two reasons why bread dough is "Knocked Back" cleanly after its first fermentation rise.', answer: '1) Breaks up large uneven gas tunnels into uniform fine bubbles; 2) Redistributes fresh food/warmth to hungry yeast cells before shaping.', explanation: 'Guarantees even bouncy loaf slices.' },
      { question: 'How can a baker verify cleanly without cutting a hot bread loaf that the inside crumb is fully baked?', answer: 'Turn the loaf out briefly and tap its underside firmly with knuckles—a fully baked loaf gives a crisp hollow drum sound!', explanation: 'Soggy raw interiors sound dull and thudding.' },
      { question: 'Why is Strong High-Protein Wheat Flour ideal for bread yet undesirable for tender shortbread biscuits?', answer: 'Bread needs elastic gluten networks to trap CO₂ gas over hours, whereas shortbread wants crisp crumbly fat-coated starch without chewy toughness.', explanation: 'Use soft low-protein flour for crumbly biscuits/cakes.' },
      { question: 'Why must freshly baked hot loaves NEVER be wrapped tight inside polythene bags while still steaming?', answer: 'Trapped hot steam condenses into liquid water inside the crust, ruining crunch and growing fuzzy mould rapidly.', explanation: 'Cool completely on an open wire rack first.' },
    ],
  },
  {
    id: 'sss-food-nut-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-food-nut',
    term: 'Second Term',
    order: 15,
    title: 'Food Preservation & Packaging',
    summary:
      'Principles of interrupting microbial enzymes and moisture: Physical methods (Dehydration/Sun-drying, Refrigeration/Blanching + Freezing, Canning/Bottling heat sterilization, Vacuum/MAP sealing, Pasteurization) vs Chemical/Traditional methods (Salting, Sugaring jam/marmalade, Pickling in vinegar, Smoking/Curing, Fermentation), plus safe modern food-grade packaging selection.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Right at Nigerian tomato and mango harvest peak, glut drives baskets dirt-cheap—yet within four days unpreserved ripe tomatoes rot to mush while mangoes waste away! Four months later during dry off-season, prices triple! Food Preservation breaks this boom-and-bust trap scientifically by stealing away one of bacteria/mould’s essential lifelines—water, oxygen, neutral pH, or safe warmth—so harvests last months safely inside jars, freezers, and clean dry packs!',
    definitions: [
      { term: 'Food Preservation Principle', meaning: 'Slowing or halting microbial spoilage and natural fruit self-enzymes (autolysis) by removing Water (drying/osmosis), denying Heat (chilling/freezing), killing Microbes (canning), lowering pH (vinegar/fermentation), or excluding Air.' },
      { term: 'Blanching (Pre-Freezing / Drying Step)', meaning: 'Brief 1–3 minute dip of fresh vegetables (corn, green beans, okra) into boiling water followed immediately by ice-cold plunge—deactivating spoilage enzymes BEFORE freezing so colour and flavour never turn grey!' },
      { term: 'Osmotic Preservation (Salting & Sugaring)', meaning: 'High salt (dried fish/beef) or high ≥65% sugar (fruit jams) draws liquid water cleanly OUT of bacteria and mould cells by osmosis ("high osmotic pressure"), dehydrating microbes dead!' },
      { term: 'Canning / Bottling (Appertisation)', meaning: 'Sealing fresh food inside airtight sterile tins or glass jars and heating above 100–121 °C to destroy spores + create an airtight vacuum seal blocking re-entry!' },
      { term: 'MAP & Vacuum Packaging', meaning: 'Removing oxygen completely (Vacuum pack) or replacing bag air with protective Nitrogen/CO₂ gas (Modified Atmosphere Packaging) to prevent fat rancidity and mould growth!' },
    ],
    formulas: [
      { label: 'How Jam Gelation & Sugar Preservation Work Together', expression: 'Pectin (Cell-Wall Gum) + Natural Fruit Acid (pH ~3.0–3.5) + High Sugar (~65%) + Boiling\n──▶ Firm Clear Jam Gel (Sugar locks water so moulds starve!)', notes: 'Too little sugar (<60%) lets mould grow cleanly on damp jam tops; adding lemon juice rescues low-pectin fruits like pawpaw/strawberry!' },
      { label: 'Blanching → Freezing Sequence for Crisp Vegetables', expression: 'Wash/Trim → Dip in Boiling Water (1–2 min) → Plunge in Ice Water → Drain Dry → Seal Freezer Bag ≤ -18 °C', notes: 'Skip blanching on raw green beans in the freezer and natural enzymes still brown and sour them slowly even at −18 °C!' },
    ],
    sections: [
      {
        heading: 'Physical Preservation: Drying, Freezing, Canning & Blanching',
        paragraphs: [
          'Drying/Dehydration is Africa’s oldest solar gift: stripping water below ~10–15% halts bacteria completely—turning fresh tomatoes into lightweight dried tomato flakes, peppers, fish (stockfish/bonga), and egusi! Modern spray-dryers and solar cabinet dryers protect food cleanly from roadside dust, houseflies, and sudden tropical showers compared to open street mats.',
          'Freezing (≤ −18 °C) locks moisture into tiny ice crystals without killing bacteria: freeze fresh meats fast so TINY smooth ice crystals don’t rupture cell walls (slow domestic freezing forms giant jagged ice needles that weep red drip when thawed!), and ALWAYS blanch vegetables briefly first to turn off natural browning enzymes! Canning goes further by using intense steam retorts (~115–121 °C) inside hermetic tins—keeping sardines, tomato paste, and baked beans edible on pantry shelves for years!',
        ],
      },
      {
        heading: 'Chemical & Traditional Methods + Smart Food-Grade Packaging',
        paragraphs: [
          'Traditional and chemical techniques modify food chemistry safely: Pickling submerges onions, ginger, or cucumbers in acidic Vinegar (Acetic acid, pH <4.0) stopping pathogen growth; Heavy Salting/Curing and Wood Smoking dry fish and meat surfaces while depositing antimicrobial phenolic wood compounds (keep smoking clean and indirect rather than tar-choked black soot!); High Sugaring (~65%) turns surplus guava, mango, and citrus into sparkling Jams & Marmalades!',
          'Even the best preservation fails inside sloppy wrappers: pair each item with proper Barrier Packaging—moisture-proof tinplate cans, inert non-reactive glass jars (best for acidic tomatoes & pickles!), heavy-gauge freezer polythene (blocks "freezer burn" moisture loss!), or nitrogen-flushed foil pouches blocking UV light so oily plantain chips stay crisp without oxidizing rancid!',
        ],
      },
    ],
    typesList: [
      { name: 'Thermal & Cold Preservation', description: 'Canning/Bottling (kills spores ≥115 °C) vs Deep Freezing (−18 °C pauses growth).', example: 'Blanch green vegetables first before freezing cleanly!' },
      { name: 'Moisture & Osmotic Removal', description: 'Solar cabinet drying, freeze-drying, dry salting, high-sugar jams (~65%).', example: 'Solar-dried tomatoes & guava fruit jam.' },
      { name: 'Acidity, Smoke & Packaging Barriers', description: 'Vinegar pickling, clean kiln smoking, lactic fermentation, vacuum/foil seals.', example: 'Glass jars for pickles; foil bags for fried chin-chin.' },
    ],
    characteristics: [
      'Freezing pauses bacteria & slows enzymes cleanly—it NEVER sterilizes spoiled food!',
      'Blanching vegetables before freezing destroys natural enzymes that ruin taste even below 0 °C.',
      'Jam needs balanced Pectin + Acid + ~65% Sugar to gel firmly and resist mould.',
      'Glass & enameled jars resist acidic tomato/vinegar corrosion better than bare unlined metal.',
    ],
    advantages: [
      'Slashes massive post-harvest spoilage of tomatoes, mangoes, fish, and plantains across Nigeria.',
      'Preserves out-of-season surpluses, stabilizing household prices year-round.',
      'Light dehydrated and vacuum-packed goods ship far cheaper across distant cities.',
    ],
    disadvantages: [
      'Re-freezing thawed raw meat multiplies bacteria vastly and ruptures muscle cells mushy.',
      'Open-ground roadside sun-drying exposes stockfish and peppers to dust, insects, and mould.',
      'Excessive dark tarry wood smoke coats dried fish with carcinogenic PAH soot.',
    ],
    table: {
      title: 'Food Preservation Mechanisms & Best Applications',
      headers: ['Method', 'How It Stops Spoilage', 'Key Nutrient / Quality Effect', 'Examples'],
      rows: [
        ['Solar Cabinet Drying', 'Removes moisture (<15%); denies microbes water', 'Concentrates calories/minerals; drops Vit C', 'Dried tomatoes, pepper, fish, yam chips'],
        ['Blanch + Deep Freeze', 'Freezes water to ice (≤ −18 °C); deactivates enzymes', 'Best colour, taste & Vitamin C retention!', 'Frozen maize, chopped ugu/okra, fish'],
        ['Canning / Bottling', 'High retort heat kills spores + airtight vacuum seal', 'Years of shelf stability; lowers heat-labile C/B₁', 'Tinned sardines, tomato paste, peaches'],
        ['Sugaring (Jam)', 'High ~65% osmotic sugar + pectin + acid gel', 'Sweet high-energy fruit spread; lasts months', 'Mango, guava, pineapple jam'],
        ['Salting & Smoking', 'Osmotic salt water-draw + phenolic dry smoke crust', 'Raises sodium load; watch soot levels', 'Smoked catfish, salted cod, beef kilishi'],
      ],
    },
    diagram: {
      title: 'How Preservation Defeats the 4 Microbial Needs',
      ascii:
        '  [Moisture] ◀── Drying, Salting, Jam Sugar (65%), Freezing!\n' +
        '  [Warmth]   ◀── Chilling (≤4 °C) & Freezing (≤-18 °C)!\n' +
        '  [Neutral pH]◀─ Vinegar Pickling & Fermentation (Lactic Acid)!\n' +
        '  [Oxygen]   ◀── Canning, Vacuum Packs & Oil Coating!',
      description: 'Every preservation method shuts down one or more FATTOM microbial lifelines.',
    },
    workedExamples: [
      {
        problem: 'A farmer wants to freeze 10 kg of fresh harvest sweetcorn kernels and okra slices cleanly for dry-season stews 5 months later. Why must she BLANCH both first instead of washing, slicing, and packing raw bags straight into the −18 °C chest freezer?',
        steps: [
          'Even at −18 °C, raw plant tissues keep active oxidative enzymes (like polyphenol oxidase & lipoxygenase) slowly turning unblanched green okra dull brown and sweetcorn stale/grassy!',
          'Dipping briefly 1–2 min in boiling water (Blanching), plunging instantly into ice-water to stop cooking, draining dry, and sealing airtight freezes bright crisp colour and clean fresh flavour for months!',
        ],
        answer: 'Blanching deactivates native plant enzymes that otherwise dull colour and spoil frozen vegetable flavour even at −18 °C.',
      },
      {
        problem: 'Explain what goes wrong when making homemade Mango Jam using fully over-ripe sweet mangoes without adding a splash of fresh lime/lemon juice.',
        steps: [
          'Firm jam needs THREE partners: Pectin + Acid + Sugar.',
          'Over-ripe sweet mangoes lose natural acidity AND drop in firm pectin—so the jam boils sticky runny syrup that fails to set cleanly until sharp lime/lemon juice restores optimal ~3.2 gelation pH!',
        ],
        answer: 'Under-acidic over-ripe mango fails to gel; adding lemon/lime juice lowers pH cleanly for firm pectin setting.',
      },
    ],
    keyPoints: [
      'Preservation targets microbes and natural enzymes via Drying, Freezing, Canning, Osmosis (Salt/Sugar), Acid, or Smoke.',
      'ALWAYS blanch fresh vegetables briefly (1–2 min + ice plunge) BEFORE freezing to stop enzymatic browning.',
      'High ~65% sugar + pectin + natural fruit acid forms stable mould-resistant jam gels.',
      'Never re-freeze thawed raw meat/fish; cook thawed foods straight away.',
      'Use inert glass for acid pickles, airtight moisture-proof wraps against freezer burn, and dark foil for oily snacks.',
    ],
    topicSummary:
      'Preservation and barrier packaging protect seasonal harvests from waste by interrupting moisture, enzymes, pH, oxygen, and microbial heat limits cleanly.',
    practiceQuestions: [
      { question: 'What is "Blanching", and why is it essential before freezing fresh vegetables like green beans or okra?', answer: 'Briefly dipping vegetables in boiling water (1–3 min) then plunging into ice water to destroy spoilage enzymes that otherwise discolour and sour frozen veg.', explanation: 'Freezing alone slows microbes without destroying plant enzymes.' },
      { question: 'Explain the scientific principle by which heavy dry salt preserves catfish or kilishi.', answer: 'High external salt creates strong osmotic pressure, pulling free water out of both fish flesh and microbial cells so bacteria shrivel and cannot multiply.', explanation: 'Denies essential moisture.' },
      { question: 'Name the three mandatory ingredients required together to set a firm sparkling Fruit Jam.', answer: 'Pectin, Acid (e.g. citrus/tart fruit), and ~65% Sugar (boiled together cleanly to ~105 °C setting point).', explanation: 'Missing any single one yields runny syrup.' },
      { question: 'What is "Freezer Burn", and how does proper packaging prevent it?', answer: 'Dry leathery grey patches on poorly wrapped frozen meat caused by surface ice sublimating into dry freezer air; prevented by tight airtight freezer wraps/vacuum bags!', explanation: 'Harmless nutritionally yet ruins texture & flavour.' },
      { question: 'Why is using an enclosed solar cabinet dryer far healthier than drying sliced tomatoes/pepper on open mats beside a street?', answer: 'Enclosed transparent cabinets block street dust, vehicle exhaust, rodents, flies, and sudden rain while drying cleaner and hotter.', explanation: 'Slashes mould and bacterial contamination.' },
      { question: 'Why must acidic vinegar pickles or tomato sauce be stored in glass/enameled jars rather than bare reactive steel tins?', answer: 'Acetic and citric acids corrode bare uncoated steel/aluminium, causing metallic taint and leaks.', explanation: 'Inert glass never reacts with acid.' },
    ],
  },
  {
    id: 'sss-food-nut-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-food-nut',
    term: 'Second Term',
    order: 16,
    title: 'Consumer Education & Food Labels',
    summary:
      'Smart food purchasing habits, reading mandatory Nigerian food label details (Product name, Ingredients ordered descending by weight, Allergen highlights, Net Weight, Batch/Lot code, Manufacturer address, NAFDAC Reg. No., "Best Before" vs "Use By" dates, Nutritional Panel), detecting food adulteration & short-weight fraud, and roles of NAFDAC, SON, and FCCPC.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Pick up two juice cartons in a supermarket: one reads "100% Pure Orange Juice" at ₦2,500, while the brightly pictured bottle beside it says "Orange-Flavoured Drink" whose ingredient #1 is plain Water and #2 is Sugar! Without knowing how to decode Food Labels—spot descending ingredient weights, distinguish "Use By" safety deadlines from "Best Before" quality dates, verify real NAFDAC registration numbers, and recognize market adulteration tricks—shoppers lose both money and family health!',
    definitions: [
      { term: 'Consumer Education', meaning: 'Equipping buyers with knowledge and critical comparison skills to choose safe, nutritious, genuine products at fair value while knowing lawful redress rights.' },
      { term: 'Descending Weight Ingredient Rule', meaning: 'Mandatory global/NAFDAC rule listing ALL ingredients from HEAVIEST down to LIGHTEST by weight—so if "Sugar" appears first on a cereal box, sugar outweighs the grain itself!' },
      { term: '"Use By" vs "Best Before" Dates', meaning: 'USE BY = strict SAFETY deadline on highly perishable meat/milk/salads (NEVER eat past this date!); BEST BEFORE = QUALITY guide on dry rice/biscuits/tins (safe past date if sealed intact, though crunch/flavour fades!).' },
      { term: 'Food Adulteration', meaning: 'Illegal, dangerous practice of lowering food purity or masking spoilage by adding harmful cheap substances—e.g. Sudan red dye in palm oil, sawdust in pepper, watery dilution of milk, or carbide fruit ripening!' },
      { term: 'NAFDAC, SON & FCCPC', meaning: 'Nigeria’s consumer safety shield: NAFDAC (foods, bottled water, drugs, cosmetics safety/registration), SON (Standards Organisation of Nigeria — weights, industrial product standards), and FCCPC (Federal Competition & Consumer Protection Commission — fraud/redress!).' },
    ],
    formulas: [
      { label: 'Unit-Price Smart Comparison Formula', expression: 'Unit Cost (₦ per 100g / Litre) = Total Shelf Price ÷ Net Weight (or Volume)', notes: 'Always compare UNIT PRICE on net contents—a giant puffed-up chip bag may hold 40% air and less actual net grams than a compact pack!' },
      { label: '6-Point Market Label Audit Before Paying', expression: '1. Real Product Name (Juice vs "Drink")?   2. Ingredient #1–#3?   3. Allergen BOLD warnings?\n4. Clear Net Weight?   5. Valid "Use By" / "Best Before" + Batch No.?   6. Real NAFDAC Reg. No. & Address?', notes: 'NEVER buy erased-date cans, dented/bulging tins, or unlabelled mystery repacks!' },
    ],
    sections: [
      {
        heading: 'Decoding Food Labels, Dates, Allergens & Nutrition Panels',
        paragraphs: [
          'Every legitimate packaged food in Nigeria carries legally required details designed to protect YOU! Read Ingredient Lists from TOP TO BOTTOM: because ingredients list strictly in descending order of weight, a "Whole Wheat Bread" loaf listing "Unbleached White Flour, Water, Sugar, Whole Wheat (5%)" reveals itself instantly as mostly white flour! Watch BOLD allergen highlights cleanly identifying Peanut, Soy, Milk, Egg, Wheat Gluten, Fish, Crustacean, or Sesame risks.',
          'Check Dates cleanly: respect "USE BY" dates strictly on chilled meat, fresh pastries, dairy, and ready meals—eating past "Use By" risks silent bacterial poisoning even if it smells fine! Conversely, "BEST BEFORE" on dried pasta, tinned beans, or salt marks peak flavour/texture—though NEVER eat bulging, leaking, or rusted tins regardless of date! Also read Nutrition Panels per 100 g/ml (not tiny arbitrary "1/4 cookie" serving sizes!) to spot hidden high Sodium (>1.5 g salt/100g) and Sugar (>22.5 g/100g)!',
        ],
      },
      {
        heading: 'Spotting Food Adulteration, Bulk Buying & Nigerian Agencies',
        paragraphs: [
          'Wise Nigerian shoppers look out for sneaky open-market adulteration: avoid unnaturally neon-scarlet palm oil spiked with industrial toxic Sudan IV textile dye; inspect blended melon/groundnut pastes and powdered spices for chalk, starch, or dyed sawdust bulk; refuse mangoes/bananas artificially forced yellow overnight with toxic Calcium Carbide (dull stem green skin with blotchy burnt-yellow soft spots and foul garlic-acetylene smell!). Buy intact grains free of weevil powder and test fresh eggs/fish using sensory hygiene rules.',
          'Know Nigeria’s three protective regulators: NAFDAC inspects food/water factories, issues authentic NAFDAC Registration Numbers, and runs mobile verification against fakes; SON sets mandatory NIS industrial quality/packaging and metric weight rules (stopping short-measure mudus/scales!); and FCCPC prosecutes false advertising, expired-stock dumping, and unfair pricing!',
        ],
      },
    ],
    typesList: [
      { name: 'Mandatory Label Checklist', description: 'Name, weight-ordered ingredients, allergens, net weight, NAFDAC No., batch & dates.', example: 'Distinguishes "100% Juice" from sugar-water "Fruit Drink".' },
      { name: 'Impulse vs Planned Bulk Buying', description: 'Comparing unit cost per kg; buying dry non-perishables bulk while buying perishables small.', example: '50 kg rice bag splits unit price vs tiny retail mudus.' },
      { name: 'Consumer Redress Agencies', description: 'NAFDAC (Food/Drugs safety), SON (Standards/Weights), FCCPC (Consumer Rights).', example: 'Report expired supermarket tins or fake NAFDAC batches.' },
    ],
    characteristics: [
      'Ingredients ALWAYS list in descending order from heaviest weight first to tiniest spice/additive last.',
      '"Use By" is a strict microbial SAFETY deadline; "Best Before" indicates peak QUALITY.',
      'Checking Price per 100 g ("Unit Pricing") exposes misleading giant half-empty boxes.',
      'Food adulteration adds undeclared cheap or toxic fillers (e.g. Sudan IV dye in palm oil).',
    ],
    advantages: [
      'Label literacy cuts hidden excess sugar, salt, and counterfeit purchases cleanly.',
      'Bulk buying stable dry staples (beans, rice, oil) lowers family food bills dramatically.',
      'Knowing NAFDAC/SON/FCCPC empowers families to demand safe, un-tampered food goods.',
    ],
    disadvantages: [
      'Shoppers attracted purely by cheap prices or pretty box photos overlook tiny water/sugar ingredient tricks.',
      'Buying giant bulk sacks of damp perishable grains without airtight drums loses everything to weevils/mould!',
      'Tampered re-stamped expiry dates on market cans endanger unwary families.',
    ],
    table: {
      title: 'Food Label Dates & Regulatory Agencies Reference',
      headers: ['Term / Agency', 'Exact Meaning / Mandate', 'Practical Shopper Action'],
      rows: [
        ['"Use By" Date', 'Safety cut-off on chilled meat, milk, salads', 'DO NOT eat or freeze past date—discard cleanly!'],
        ['"Best Before" Date', 'Quality/flavour guideline on dry/tinned foods', 'Inspect intact pack; edible past date if unspoiled'],
        ['NAFDAC', 'National Agency for Food & Drug Admin & Control', 'Verify clear authentic Reg No. + Batch & Expiry'],
        ['SON', 'Standards Organisation of Nigeria', 'Verify MANCAP/NIS marks & fair net weights'],
        ['FCCPC', 'Fed. Competition & Consumer Protection Comm.', 'Report expired stock sales, short weights, fake claims'],
      ],
    },
    diagram: {
      title: 'Smart 3-Second Label Reality Check',
      ascii:
        '  FRONT BOX SAYS: "MANGO SUPER NECTAR!"   ──▶  FLIP OVER & READ INGREDIENTS:\n' +
        '  "Ingredients: Water (78%), Cane Sugar (16%), Citric Acid, Mango Puree (5%), Colouring"\n' +
        '  REALITY: First Ingredient = WATER; Second = SUGAR! Always flip to the Ingredients List!',
      description: 'Front packaging markets hype; back descending-weight ingredients reveal true nutritional value.',
    },
    workedExamples: [
      {
        problem: 'Compare two jars of peanut butter cleanly by Unit Price: Brand A (400 g jar costs ₦2,800) vs Brand B (250 g jar costs ₦1,900). Which jar delivers better financial value per 100 g—assuming both list 100% Roasted Groundnuts?',
        steps: [
          'Brand A Unit Cost per 100 g = (₦2,800 ÷ 400 g) × 100 = ₦700 per 100 g.',
          'Brand B Unit Cost per 100 g = (₦1,900 ÷ 250 g) × 100 = ₦760 per 100 g.',
          'Brand A saves ₦60 per 100 g (nearly 8% cheaper for pure roasted groundnuts!).',
        ],
        answer: 'Brand A is better value at ₦700 per 100 g vs Brand B’s ₦760 per 100 g.',
      },
      {
        problem: 'Identify TWO dangerous forms of market food adulteration common in Nigeria and state why each harms consumers.',
        steps: [
          '1) Dyeing low-grade stale palm oil with toxic industrial Sudan IV azo dye to look bright red — Sudan IV is a proven carcinogen damaging liver and kidneys!',
          '2) Forcing green mangoes/plantains yellow using Calcium Carbide — emits toxic acetylene plus arsenic/phosphorus trace impurities triggering severe gut/nerve harm!',
        ],
        answer: 'Sudan IV dye in palm oil (carcinogenic liver/kidney damage) and Calcium Carbide fruit ripening (toxic arsenic/phosphorus trace poisoning).',
      },
    ],
    keyPoints: [
      'Ingredients are legally ordered heaviest-to-lightest by weight—always check the top 3 items first.',
      'Never eat perishable foods past "Use By"; treat "Best Before" as a quality guideline.',
      'Compare products by Unit Price (cost per 100 g/ml) rather than flashy box size.',
      'Watch out for illegal adulteration (Sudan red dye in palm oil, carbide fruit ripening, diluted honey/milk).',
      'Verify genuine NAFDAC Registration Numbers, intact seals, and clean readable Batch/Expiry codes.',
    ],
    topicSummary:
      'Informed consumer habits—checking descending-weight labels, "Use By" vs "Best Before" dates, unit prices, adulteration red flags, and NAFDAC/SON standards—protect health and stretch food budgets.',
    practiceQuestions: [
      { question: 'What does the legal order of an Ingredients List tell a shopper automatically?', answer: 'Ingredients appear strictly in descending order by weight—the first item weighs the most in the product and the last item weighs the least.', explanation: 'Helps spot hidden added water and sugar instantly.' },
      { question: 'Distinguish "Use By" from "Best Before" on food packaging.', answer: '"Use By" marks a strict food-safety expiry on chilled perishables (never eat past date); "Best Before" marks optimal taste/texture on dry/canned staples.', explanation: 'Crucial distinction prevents both poisoning and needless food waste.' },
      { question: 'Calculate which cooking oil pack is cheaper per litre: 750 ml bottle at ₦2,400 or 2 Litre keg at ₦6,000.', answer: '750 ml rate = ₦2,400 ÷ 0.75 = ₦3,200/L; 2 L keg rate = ₦6,000 ÷ 2 = ₦3,000/L → The 2 L keg is better value!', explanation: 'Unit comparison exposes hidden markups.' },
      { question: 'Match NAFDAC, SON, and FCCPC to their primary consumer-protection focus in Nigeria.', answer: 'NAFDAC regulates safety/registration of foods, water & drugs; SON regulates industrial product standards & metric weights; FCCPC defends consumer rights against fraud & unfair trade.', explanation: 'All three safeguard Nigerian households.' },
      { question: 'Give two practical clues suggesting fruits like bananas/plantains were artificially ripened with Calcium Carbide rather than natural ripening.', answer: 'Uniform unnatural blotchy yellow skin over dead green rock-hard stems, tasteless watery flesh inside, and faint garlic/acetylene surface smell.', explanation: 'Wash peels thoroughly or buy naturally tree-ripened bunches.' },
      { question: 'Why should shoppers NEVER purchase canned meats or vegetables whose metal lids bulge slightly outward or have erased expiry stamps?', answer: 'Bulging indicates dangerous internal gas buildup (potential Clostridium botulinum neurotoxin), while erased dates indicate illegal expired/counterfeit tampering.', explanation: 'Risk outweighs any discount.' },
    ],
  },
];
