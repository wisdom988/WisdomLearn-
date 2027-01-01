import type { ExtraSubjectTopic } from '../../types';

export const FISHERIES_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-fisheries-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'Third Term',
    order: 17,
    title: 'Harvesting & Fish Preservation',
    summary: 'Timing Optimal Harvest Size, Stress-Free Pre-Harvest Purging, Rigor Mortis Spoilage Clock & Why Immediate Chilling, Salting, Smoking or Freezing Saves Farm Margins.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Fish begins losing prime freshness the very instant its gills stop pumping water—and tropical 30°C Nigerian afternoons turn un-chilled harvests sour and soft inside **6 to 8 hours**! Mastering **Smart Harvest Timing**, **Pre-Harvest Off-Flavour Purging**, and immediate **Post-Harvest Preservation** ensures every kilogram you spent months feeding reaches buyers firm, glossy, sweet-smelling, and fetching top Naira!',
    definitions: [
      { term: 'Pre-Harvest Purging (Starving)', meaning: 'Withholding feed cleanly for **24–48 hours** inside clean flowing water before harvest so guts empty completely—eliminating muddy pond off-flavours and slowing post-harvest gut rot!' },
      { term: 'Rigor Mortis', meaning: 'Temporary post-death muscle stiffening locking flesh firm for several hours; rapid **icing** preserves this prime freshness stage dramatically longer before bacteria soften flesh!' },
      { term: 'Autolysis (Self-Digestion)', meaning: 'Natural gut and tissue enzymes breaking down delicate fish muscle proteins from *inside out* even before external bacteria multiply heavily!' },
      { term: 'Harvest Cropping (Partial vs Total)', meaning: 'Selecting only prime market-size (`≥ 1 kg`) fish sequentially via seine/grader (**Partial**) vs draining ponds completely dry to harvest 100% of stock at once (**Total**).' },
      { term: 'Water Activity (`a_w`)', meaning: 'Free unbound moisture inside fish tissue fueling bacteria/mould growth; drying, smoking, and heavy salting slash `a_w` down so germs starve dormant!' },
    ],
    formulas: [
      { label: 'Optimal Harvest Economic Trigger', expression: 'Harvest When Marginal Feed Cost / kg Gain  Approaches  Live Farmgate Price / kg!', notes: 'Wait: Old huge fish eat more feed per extra gram gained (`FCR climbs steeply past 1.5–2 kg`)—sell right at peak **800 g–1.2 kg** market sweet spot!' },
      { label: 'Quick Icing Ratio for Tropical Fresh Fish', expression: '1 kg Flaked Clean Ice  :  1 kg Fresh Fish (Layered Ice–Fish–Ice Inside Insulated Coolers!)', notes: 'Crushed/flaked ice wraps flesh smoothly at **0°C**—block ice with sharp jagged lumps bruises delicate skins!' },
    ],
    sections: [
      {
        heading: 'Timing Harvest Size, Cool-Hour Cropping & Pre-Harvest Purging',
        paragraphs: [
          'Harvest ONLY when cool morning calm rules (`6:00–9:00 AM`) and buyers stand completely ready with transport bowls or insulated ice boxes! Starve fish for **24–36 hours** beforehand in clean exchanged water so bellies sit spotless—fish stuffed with undigested pellets vomit foul muck inside haulage drums (killing live truck loads via ammonia!) and rot from the stomach wall outward within hours if sold dead!',
          'Choose **Partial Cropping** with smooth knotless seine nets when prices peak selectively or mixed sizes demand staggered cashflow—releasing small 500 g swimmers gently back to grow plump—while executing **Total Drain-Down Harvests** smoothly into the deep **Harvest Sump** at cycle end so zero mud-burrowed catfish escape behind!',
        ],
      },
      {
        heading: 'Understanding Why Tropical Fish Spoil So Fast & Stopping Decay Immediately',
        paragraphs: [
          'Fresh fish flesh spoils faster than beef or goat because aquatic muscle carries high **water content (`75%–80%`)**, near-neutral pH, soft connective tissue, unsaturated **Omega-3 fats** that turn rancid rapidly in warm sun, and aggressive **psychrotrophic/gut bacteria** (`*Pseudomonas*`, `*Vibrio*`). The moment a fish dies, three spoilage forces race forward: **(1) Autolytic Enzymes**, **(2) Bacterial Multiplication**, and **(3) Fat Oxidation (Rancidity)**!',
          'Every preservation method simply attacks those three enemies: **Chilling/Freezing** slows enzymes and bacteria down via cold; **Salting & Sun/Kiln Drying** steals free moisture away; and **Hot Kiln Smoking** combines drying heat + antioxidant antimicrobial wood-smoke phenols cleanly!',
        ],
      },
    ],
    typesList: [
      { name: 'Live Tank Haulage Sale', description: 'Keeping starved purged catfish alive inside cool oxygenated water vats straight to restaurants & pepper-soup joints.', example: 'Commanding highest Nigerian "point-and-kill" farmgate prices (₦/kg live weight)!' },
      { name: 'Chilling on Flaked Ice (0°C)', description: 'Layering gutted/whole fish between clean crushed ice inside insulated coolers with meltwater drain plugs.', example: 'Extends prime glossy fresh shelf life smoothly from 6 hours up to **7–14 days** cleanly!' },
      { name: 'Thermal / Dehydration Preservation', description: 'Removing free moisture via clean salting, solar/kiln hot smoking, or −18°C deep blast freezing.', example: 'Turns seasonal surplus gluts cleanly into shelf-stable exportable dried/smoked fish!' },
    ],
    characteristics: [
      'Prime **Fresh Fish Signs**: clear bulging glossy eyes, bright cherry-red slime-free gills, firm springy flesh (finger dent bounces straight back!), and clean sea/freshwater scent.',
      'Spoiled **Stale Fish Signs**: sunken cloudy white eyes, brownish-grey slimy gills, soft mushy flesh holding finger dents, and sharp sour ammonia odour!',
      'NEVER drag harvested fish across muddy dirt floors—mud coats gills with millions of soil bacteria immediately.',
      'Ice meltwater MUST drain cleanly out cooler bottom plugs so fish do not soak inside dirty warm puddle water!',
    ],
    advantages: [
      '24–36 hour clean purging prevents foul muddy taste and keeps live haulage truck water crystal clean.',
      'Immediate icing preserves prime fresh flavour, glossy skin, and full market price across distant cities.',
      'Strategic partial cropping brings early working cash while relieving crowded tank biomass safely.',
    ],
    disadvantages: [
      'Harvesting un-purged fish during blazing noon sun triggers rapid live suffocation and mushy spoiled fillets.',
      'Repeatedly dipping clumsy seine nets tears mucus off leftover unharvested pond fish.',
      'Weak rural ice supply forces distressed rush giveaways whenever harvest trucks arrive late.',
    ],
    table: {
      title: 'Visual Freshness Audit: Prime Fresh vs. Spoiling Fish',
      headers: ['Inspection Point', 'Prime Grade Fresh Fish', 'Spoiled / Rejected Fish'],
      rows: [
        ['Eyes', 'Bright, clear, plump & convex', 'Sunken, milky/cloudy & bloodshot'],
        ['Gills', 'Bright cherry-red, clean fresh smell', 'Dark brown/grey, thick slime, sour odour'],
        ['Flesh Firmness', 'Firm & elastic (dent springs back fast!)', 'Soft, mushy (finger dent stays sunk!)'],
        ['Belly & Vent', 'Firm intact wall, tight pale vent', 'Swollen, mushy burst belly / protruding vent'],
      ],
    },
    diagram: {
      title: 'Three Forces of Fish Spoilage vs. Clean Preservation Barriers',
      ascii:
        '  [Dead Fish at 30°C] ─► (Enzymes + Bacteria + Fat Rancidity) ─► [Spoils in 6–8 Hours!]\n' +
        '                                      │\n' +
        '       ┌──────────────────────────────┼──────────────────────────────┐\n' +
        '       ▼ [Ice / Freeze: Cold Slows!]  ▼ [Salt / Dry: Cuts Water!]    ▼ [Smoking Kiln: Heat + Smoke!]',
      description: 'Post-harvest spoilage clock contrasting rapid tropical decay against cold, moisture-removal, and smoke barriers.',
    },
    workedExamples: [
      {
        problem: 'A farmer prepares **400 kg of fresh harvested Tilapia** to haul cleanly 300 km from Niger State to Abuja inside insulated coolers using a **1:1 Flaked Ice-to-Fish** ratio. How much ice is needed, and why MUST ice wrap *under, between, and on top* of the fish rather than dumped strictly on top?',
        steps: [
          'At **1:1 Ice-to-Fish Ratio**, `400 kg fish` requires **400 kg clean crushed/flaked ice**!',
          'Warm heat enters insulated coolers through BOTH the **floor**, **side walls**, and **top lid**! Placing a solid 5 cm ice bed underneath, thin ice between every single fish layer, and ice atop shields *all* fish rapidly down to **0°C**—while open bottom cooler plugs drain warm meltwater cleanly out!',
        ],
        answer: 'Use **400 kg flaked ice** packed **below, between, and on top** of fish layers with bottom meltwater drains clear!',
      },
      {
        problem: 'Why should farmers **STOP feeding** catfish completely **36 hours** before hauling live market fish to Lagos restaurants?',
        steps: [
          'Full fish regurgitate undigested pellets and pump heavy **toxic Ammonia (`NH₃`)** + faeces straight into narrow haulage water tanks—consuming scarce O₂ and choking entire truckloads dead along highway traffic jams!',
          'Clean **36-hour purging** empties guts safely, halves fish oxygen demand, keeps haulage water clear, AND cleans away muddy *geosmin* taste completely!',
        ],
        answer: 'Purging empties guts so fish do not vomit/poison small haulage tanks with **ammonia**, cutting oxygen use and eliminating muddy pond taste!',
      },
    ],
    keyPoints: [
      'Purge fish calmly for **24–36 hours** in clean flowing water prior to harvest to empty guts and remove muddy tastes.',
      'Tropical un-chilled fish spoils rapidly within **6–8 hours** via **Enzymes (Autolysis)**, **Bacteria**, and **Fat Oxidation**.',
      'Layer clean **1:1 Flaked Ice** beneath, between, and atop fresh fish inside drained insulated coolers to hold freshness **7–14 days**.',
      'Inspect **bright clear eyes, cherry-red gills, firm springy flesh, and fresh scent** before buying or grading fresh stock.',
      'Harvest cool early mornings (`6–9 AM`) with confirmed buyers ready beforehand—never pile live fish onto hot mud!',
    ],
    topicSummary:
      'Disciplined pre-harvest purging, cool-morning cropping, strict freshness checks, and immediate cold/drying preservation convert months of pond labour into spotless high-value market sales.',
    practiceQuestions: [
      { question: 'Define Rigor Mortis and state how chilling affects it.', answer: 'Temporary natural post-death stiffening of muscle fibres; rapid icing delays bacteria long enough to hold prime firm Rigor freshness safely for days.', explanation: 'Soft flabby fish after Rigor signals advancing spoilage!' },
      { question: 'Describe THREE visual features distinguishing fresh fish from stale spoiled fish.', answer: 'Bright clear convex eyes (not sunken cloudy), cherry-red slime-free gills (not brown), and firm elastic flesh bouncing back when pressed lightly.', explanation: 'Trust your nose too—stale fish smells sharp sour ammonia!' },
      { question: 'Why is Flaked/Crushed Ice far superior to giant solid Ice Blocks when packing fresh Tilapia?', answer: 'Fine flaked ice wraps softly around fish curves giving rapid 0°C contact without bruising flesh or denting tender skins.', explanation: 'Sharp jagged blocks tear delicate skins inviting bacterial rot.' },
      { question: 'Explain Autolysis in freshly harvested fish.', answer: 'Self-digestion of fish tissues from within by the fish’s own powerful digestive gut and muscle enzymes shortly after death.', explanation: 'Gutting + immediate icing halts autolysis swiftly!' },
      { question: 'How much crushed ice is needed for 250 kg of Croaker packed at a 1:1 ice ratio?', answer: '250 kg of clean flaked ice.', explanation: '1:1 ratio means equal mass of ice and fish.' },
      { question: 'Why should bottom drain plugs inside iced fish coolers stay gently open or checked during transit?', answer: 'Pooling warm bloody meltwater softens skin, spreads gut bacteria rapidly, and speeds spoilage!', explanation: 'Keep cold meltwater draining cleanly away!' },
    ],
  },
  {
    id: 'sss-fisheries-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'Third Term',
    order: 18,
    title: 'Harvesting Techniques & Live Handling',
    summary: 'Safe Fish Capture & Haulage Logistics: Seine Net Sweeps, Cast Net Sampling, Harvest Sump Drainage, Oxygen-Bag Packing & Transporting Live Brood/Table Fish Safely.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Handling **1,500 thrashing 1-kilogram catfish** inside a draining muddy pond takes skill, teamwork, and speed! Dragging tight knotted nets violently bruises skin and snaps sharp pectoral spines right through plastic drums—whereas smooth **knotless seine sweeps**, **drained harvest sumps**, and **oxygen-sealed live transport** deliver lively spotless fish ready for top restaurant kitchens!',
    definitions: [
      { term: 'Knotless Seine Net', meaning: 'Soft woven drag-net weighted with bottom lead sinkers and buoyed by surface floats swept cleanly from shallow to deep pond ends without abrasive knots scraping fish skins!' },
      { term: 'Total Drain-Down Sump Harvest', meaning: 'Draining pond water slowly down into the deep concrete/clay corner **Harvest Sump** so 100% of concentrated fish are dipped effortlessly with zero stragglers!' },
      { term: 'Oxygen-Charged Polythene Bag', meaning: 'Heavy double-layered polythene bag filled **1/3 cool clean water + 2/3 pure compressed Oxygen gas**, sealed tight inside cardboard cartons for clean long-distance fingerling haulage!' },
      { term: 'Live Haulage Plastic Tank (Drum)', meaning: 'Wide clean open/ventilated transport drum holding purged table fish in **cool 22–25°C splashed clean water** (plus tiny mild ice chill in transit!) keeping fish vigorous to market.' },
      { term: 'Haulage Shock / Handling Stress', meaning: 'Spiking blood lactic acid and lost skin slime triggered by crushing heaps in baskets, overheating, or water sloshing violently.' },
    ],
    formulas: [
      { label: 'Fingerling Oxygen-Bag Packing Law', expression: '1/3 Cool Clean Water (22–25°C)   +   2/3 Pure Compressed Oxygen Gas   +   Tightly Twisted Rubber Seal!', notes: 'Wait: NEVER pack 90% water + tiny 10% air bubble—oxygen-poor water suffocates fingerlings inside 45 minutes!' },
      { label: 'Table-Catfish Live Drum Ratio', expression: 'Roughly 1 kg Live Table Catfish : 1–2 Litres Cool Clean Water  (Shorter Trips < 4h; More Water/Aerator Longer!)', notes: 'Avoid packing overflowing heaps dry—bottom fish crush under weight and suffocate cleanly!' },
    ],
    sections: [
      {
        heading: 'Executing Clean Seine Sweeps vs. Total Drain-Down Sump Harvests',
        paragraphs: [
          'For **Partial Harvesting** inside full earthen ponds, start at the **shallow inlet end** at cool dawn: two strong crews stretch the weighted bottom footrope cleanly right down into mud *so smart catfish do not wriggle underneath!* Advance slowly together like a closing pocket toward the deep bank without lifting the bottom rope—then hold fish **submerged inside a loose netted pocket (bag)** while sorting graded table sizes cleanly out with smooth wet scoops!',
          'For **Total Cycle Drain-Down**, lower the outlet standpipe screen gently overnight so cool dawn reveals fish gathered calmly inside the deep **Harvest Sump**: keep clean fresh borehole water splashing gently right into the sump while scooping fish rapidly into clean **perforated plastic crates**—NEVER bury panicked fish inside choking hot mud!',
        ],
      },
      {
        heading: 'Best Practices for Safe Live Fingerling & Table-Fish Transportation',
        paragraphs: [
          'Hauling thousands of fragile **Fingerlings** smoothly across Nigerian highways from Ijebu-Ode or Ibadan to Abuja demands cool discipline: **(1) Purge 24h**, **(2) Fill heavy double bags 1/3 cool clean borehole water (`~24°C`) + 2/3 medical/industrial Oxygen**, **(3) Drive mainly cool night/early morning hours inside shaded cartons** (one stray sunbeam heats transparent bags like a greenhouse boiling fry alive!), and **(4) Never transport Tilapia with spiked Catfish inside bare thin bags!**',
          'For **Live Table Catfish Drums**, use smooth plastic barrels (never rusty oil/chemical drums!), avoid filling right to the rim (*leave splash air headroom!*), add small **1–2 g/L non-iodized salt** to calm mucus osmotic loss, and cover perforated lids cleanly so agitated fish never leap onto asphalt!',
        ],
      },
    ],
    typesList: [
      { name: 'Seine Net Partial Cropping', description: 'Sweeping full ponds selectively without draining water—ideal for market grading & polyculture.', example: 'Pulling 400 kg of 1 kg shooters cleanly out for Easter weekend while leaving 600 g fish behind!' },
      { name: 'Total Drain & Sump Dip-Harvest', description: 'Complete pond emptying funneling every remaining fish into a clean sump basin.', example: 'Ends cycle cleanly with 100% accurate survival counting and opens pond immediately for sun-drying!' },
      { name: 'Pressurized Oxygen-Bag vs Aerated Drum Haulage', description: 'Closed O₂-gassed bags for tiny high-density fry/fingerlings vs aerated/open clean drums for rugged adult catfish.', example: 'Shipping 3,000 fingerlings in six light oxygen bags cleanly inside a cooled sedan boot!' },
    ],
    characteristics: [
      'Knotless soft nylon nets protect delicate skin scales and slimy coats far better than rough knotted twines.',
      'Hold netted catches submerged inside water—NEVER hoist a heavy squirming net full of fish high out in dry air!',
      'Tilapia spines pierce single polythene bags instantly; pack young Tilapia in rigid aerated tanks or double extra-thick cushioned bags.',
      'Shade every transport bag inside cardboard/foam cartons—direct heat plus sunlight triggers fatal hypoxia!',
    ],
    advantages: [
      'Proper sump harvesting finishes total cropping neatly in 2–3 morning hours with zero escaped pond squatters.',
      'Cool dawn oxygen-bag transport cuts highway fingerling deaths smoothly below **1%–2% even on 10-hour drives!**',
      'Live unbruised spotless catfish command top-tier restaurant premiums over pale battered stock.',
    ],
    disadvantages: [
      'Rough mud-seining stirs blinding bottom silt into fish gills—always splash fresh water quickly afterward!',
      'Relying on rusty former engine-oil or pesticide drums leaks fatal trace toxins directly into haulage water.',
      'Forgetting shaded insulation during afternoon traffic jams cooks fragile packed fingerlings fast.',
    ],
    table: {
      title: 'Live Fish Transport Protocols: Fingerlings vs. Mature Table Catfish',
      headers: ['Transport Parameter', 'Catfish / Tilapia Fingerlings', 'Adult Table Catfish (800 g–1.5 kg)'],
      rows: [
        ['Recommended Container', 'Double heavy polythene bag in shaded box', 'Smooth food-grade ventilated plastic drum/tank'],
        ['Water : Oxygen Ratio', '1/3 Cool Water : 2/3 Pure O₂ Gas!', '50%–70% Cool Water + Air Vent / Battery Pump'],
        ['Pre-Travel Fasting', '18–24 hours', '24–36 hours'],
        ['Water Chill Trick', 'Small wrapped ice block between boxes (NOT touching fish!)', '22–25°C shaded water + 2 g/L mild soothing salt!'],
      ],
    },
    diagram: {
      title: 'Oxygen Bag Packing Ratio & Seine Sweep Footrope Control',
      ascii:
        '  FINGERLING OXYGEN BAG                        SEINE HARVEST SWEEP\n' +
        '      [Rubber Band Seal]                       Float Line ── o─o─o─o─o (Surface)\n' +
        '    ┌────────────────────┐                                 │▓▓▓▓▓▓▓▓▓│\n' +
        '    │   2/3 PURE O₂ GAS  │  ◄── Huge Oxygen Headroom!      │▓▓▓▓▓▓▓▓▓│\n' +
        '    │~~~~~~~~~~~~~~~~~~~~│                     Sinker Rope ●─●─●─●─● (Drag Smoothly on Mud!)\n' +
        '    └─[1/3 Cool Water]───┘',
      description: 'Proper one-third water to two-thirds oxygen bag geometry alongside maintaining bottom footrope ground contact during seining.',
    },
    workedExamples: [
      {
        problem: 'A courier packs **500 fingerlings** inside a 20-Litre clear plastic bag filled **18 Litres full of pond water** and only **2 Litres air headspace**, tying it tightly for a 6-hour trip. Predict what happens and correct the exact error!',
        steps: [
          'Water holds tiny dissolved oxygen (`~7 mg/L`), whereas pure gaseous oxygen at top holds **hundreds of times more oxygen** ready to diffuse downward under truck sloshing!',
          'Filling 90% heavy water traps CO₂ waste and leaves barely any O₂ reservoir—killing nearly all 500 fingerlings within 90 minutes!',
          'Fix cleanly: use **6–7 Litres cool clean borehole water (1/3)** + **13–14 Litres compressed pure O₂ gas (2/3)** inside shaded foam cartons!',
        ],
        answer: 'Fish suffocate inside 90 minutes from excess water/tiny gas headspace; correct cleanly to **1/3 cool water + 2/3 pure compressed O₂**!',
      },
      {
        problem: 'During a partial seine sweep across an earthen pond, why must two workers walk steadily **slightly ahead of the bulging net pocket** with poles/feet gently pressing the bottom lead footrope down?',
        steps: [
          'Smart bottom-hugging *Clarias* immediately probe downward under floating footropes the instant nets bunch upward!',
          'Keeping the weighted **footrope pinned snugly against pond mud** while advancing calmly traps catfish forward cleanly inside the deep harvest bag!',
        ],
        answer: 'Pressing the **weighted footrope firmly onto bottom mud** prevents bottom-hugging catfish from wriggling cleanly underneath the net!',
      },
    ],
    keyPoints: [
      'Always keep net gear **knotless and wet**; hold sorted fish submerged until scooped cleanly into smooth plastic crates.',
      'During seining, pin bottom weighted footropes down against pond mud so sly catfish cannot escape beneath.',
      'Pack live fingerlings strictly **1/3 cool clean water (`~24°C`) + 2/3 pure compressed Oxygen** inside shaded boxes!',
      'Starve all haulage fish cleanly (`24–36h`) beforehand and travel strictly during cool early dawn or night hours.',
      'NEVER reuse old chemical/oil drums for live haulage—use clean food-grade barrels with mild `2 g/L` soothing salt.',
    ],
    topicSummary:
      'Calm dawn harvesting—using knotless seines, drained corner sumps, pre-trip purging, 1/3-water + 2/3-oxygen bag physics, and clean cool drums—delivers lively unbruised harvests with virtually zero transit losses.',
    practiceQuestions: [
      { question: 'What is the exact golden Water-to-Oxygen ratio for sealed polythene fingerling transport bags?', answer: 'One-third (1/3) cool clean water to two-thirds (2/3) pure compressed oxygen gas.', explanation: 'High oxygen gas volume sustains long-distance highway survival!' },
      { question: 'Give TWO reasons knotless seine nets outperform knotted nets when cropping live ponds.', answer: 'Knotless nets avoid rubbing off protective fish skin mucus and stop sharp catfish pectoral spines snagging painfully in meshes.', explanation: 'Reduces post-harvest bacterial sores dramatically!' },
      { question: 'Why MUST packed oxygen transport bags travel inside cardboard cartons or dark booths?', answer: 'Direct sunlight overheats closed water bags rapidly like miniature greenhouses, slashing oxygen and killing fry!', explanation: 'Cool darkness lowers fish metabolism cleanly.' },
      { question: 'How does building a deeper corner Harvest Sump simplify earthen pond harvesting?', answer: 'As water drains cleanly, every remaining fish naturally concentrates inside one accessible spot for fast scooping with clean water splashes.', explanation: 'Zero fish stranded in scattered dry mud holes!' },
      { question: 'Why should small Tilapia NEVER travel inside single thin bags alongside spiny juvenile Catfish?', answer: 'Both species wield sharp defensive spines that puncture bags rapidly, draining water mid-trip—plus catfish attack stressed tank-mates!', explanation: 'Double extra-thick bags or transport separately!' },
      { question: 'What calm step helps keep adult live catfish stable during 4-hour truck rides?', answer: 'Cool clean water (`22–25°C`), 36h prior fasting, mild `2 g/L` non-iodized salt, and avoiding overcrowded crushing piles.', explanation: 'Deliver energetic live fish straight to buyers!' },
    ],
  },
  {
    id: 'sss-fisheries-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'Third Term',
    order: 19,
    title: 'Processing: Smoking, Drying & Freezing',
    summary: 'Value-Added Post-Harvest Technologies: Gutting & Brining Prep, Traditional Banda vs Improved Smoking Kilns (Chorkor/NIOMR), Salting/Solar Drying, Cold Blast Freezing & PAH Safety.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Visit Makoko or Argungu markets and behold golden-brown **smoked catfish**, crisp **salted stockfish**, and shimmering **frozen fillets**—processing turns delicate 6-hour-perishable fresh fish into **3-to-9-month shelf-stable national food wealth!** Upgrading from smoky choking open mud drums to hygienic **Improved Smoking Kilns** and rapid **Blast Freezing** unlocks lucrative urban supermarkets and diaspora export orders!',
    definitions: [
      { term: 'Fish Dressing (Gutting, Scaling & Steaming/Bending)', meaning: 'Cleaning scales/viscera hygienically, washing away kidney blood clots thoroughly, optional light salt brining, and bending catfish cleanly (*round horseshoe style* or straight fillets) before smoking.' },
      { term: 'Hot Smoking (`60°C–85°C`)', meaning: 'Simultaneously **cooking, dehydrating (`< 10–15%` moisture), and infusing antimicrobial wood-smoke phenols** so smoked catfish keeps cleanly at room temperature for months!' },
      { term: 'Chorkor & NIOMR Smoking Kilns', meaning: 'Improved fuel-efficient enclosed clay/galvanized multi-tray kilns cutting firewood by **60%**, shielding smokers’ lungs from toxic soot, and lowering carcinogenic **PAH smoke tar**!' },
      { term: 'Salting & Drying (Brining / Dry-Salt / Solar Tent)', meaning: 'Drawing moisture out of muscle cleanly via **osmosis** using food-grade salt (`15%–25%` dry or brine) followed by clean enclosed **Solar Tent Dryers** blocking flies and blowfly maggots!' },
      { term: 'Blast Freezing (`−30°C to −40°C` down to `−18°C` core)', meaning: 'Ultra-rapid industrial cold air freezing passing cleanly through the critical ice-crystal zone (`0°C to −5°C`) inside minutes so **tiny micro-ice crystals** preserve firm juicy cell structure without mushy drip!' },
    ],
    formulas: [
      { label: 'Smoked Catfish Drying Yield Conversion', expression: '3.0 – 3.5 kg Fresh Catfish  ──(Gutted & Kiln Dried to ≤12% Moisture)──►  ~1.0 kg Shelf-Stable Dry Smoked Fish!', notes: 'Wait: ALWAYS factor that **~3.3× weight shrinkage** plus firewood/gas/pack costs before pricing finished smoked packs!' },
      { label: 'Safe Moisture Ceiling Against Mould', expression: 'Dry/Smoked Fish Target Final Moisture  ≤  10% – 12%   (Vacuum-packed cleanly for 6+ months!)', notes: 'Half-dried soft smoked fish (`> 25%` moisture) spoils quickly inside sealed polythene bags with furry white mould inside 5 days!' },
    ],
    sections: [
      {
        heading: 'Pre-Processing Hygiene & Improved Smoking Kilns (Chorkor / NIOMR / Gas-Charcoal)',
        paragraphs: [
          'Great smoked fish starts BEFORE lighting fire: wash live slimy mucus cleanly off catfish skin using brief **warm water (`~50°C`) or coarse salt/alum/pap-water scrub**, gut neatly removing **all bile, intestines, and dark backbone blood** (*zero bitter black belly tastes!*), soak 15–20 minutes in clean **5%–10% brine (salt + optional ginger/garlic spice)** to lock flavour and deter blowflies, and drain thoroughly on slanted clean mesh!',
          'Avoid rickety open **oil-drum pits** scorching lower fish layers jet-black while leaving top fish soggy! Modern **Chorkor mud-brick kilns** and **NIOMR steel/charcoal-gas cabinet kilns** channel heat evenly upward across stacked rotating wire trays using **60% less fuelwood**, collect clean dripping fish oil cleanly in grease trays (stopping smoky flare-ups loaded with harmful **PAHs / benzopyrene carcinogens**!), and dry bright golden export-grade batches cleanly inside **6–10 hours**!',
        ],
      },
      {
        heading: 'Clean Solar Drying, Osmotic Salting & Flash vs. Slow Freezing Science',
        paragraphs: [
          'Open dirt-ground sun drying invites dust storms, wandering goats, and blowflies laying hidden maggots inside drying fillets! Instead, stretch **Elevated Mosquito-Screened Solar Tent Dryers** (`45°C–55°C` clean solar heat) after brisk salting so moisture drops fast while insects stay strictly locked outside.',
          'Meanwhile, frozen seafood factories demand **Rapid Blast Freezing (`−35°C` airflow)** rather than stuffing hot whole cartons slowly inside weak home deep-freezers! Slow home freezing grows **giant jagged ice spears** that puncture muscle cell walls—causing buckets of flavourful bloody **drip loss** upon thawing—whereas rapid flash freezing creates **microscopic gentle crystals** keeping thawed Croaker and fillets firm, moist, and fresh!',
        ],
      },
    ],
    typesList: [
      { name: 'Hot Kiln Smoking (NIOMR / Chorkor)', description: 'Controlled enclosed wood/charcoal/gas smoke drying to crisp golden-brown ≤12% moisture.', example: 'Export-standard bent or butterflied smoked catfish vacuum-sealed for Lagos malls & UK diaspora!' },
      { name: 'Dry Salting + Solar Tent Drying', description: 'Heavy osmotic moisture pull (`Kench` / Brine) paired with fly-proof raised solar cabinet drying.', example: 'Crisp clean dried Bonga, *stockfish* cod-style fillets, and clean un-sanded dried Crayfish!' },
      { name: 'Quick Blast Freezing + Ice Glazing', description: 'Rapid core freeze to **−18°C** dipped lightly in cold clean water to coat an airtight protective ice glaze.', example: 'Stops freezer-burn dehydration and fat rancidity on export Pink Shrimps for 9–12 months!' },
    ],
    characteristics: [
      'Avoid smoky resinous pine/rubber/plastic fuels—burn clean dry hardwood (**Mangrove, Mango, Orange, or Charcoal**) so bitter tar never spoils taste!',
      'Hold kiln smoking heat smoothly around **60–80°C**—scorching past 120°C chars crisp outer skin shut while sealing wet soggy raw meat inside (*Case Hardening*)!',
      'NEVER freeze already-spoiled soft fish expecting recovery—freezing ONLY pauses spoilage right where quality already stood!',
      'Cool hot smoked fish **completely to room temperature** on clean screened racks BEFORE sealing inside plastic pouches (hot steam condenses inside bags causing instant mould!).',
    ],
    advantages: [
      'Improved kilns slash firewood waste by ~60%, protect women processors’ eyes/lungs, and unlock export grades.',
      'Clean drying & salting preserve bumper seasonal harvests cheaply without needing 24/7 electric freezers.',
      'Rapid blast freezing + thin water-glazing keeps fresh fish practically indistinguishable from just-caught quality.',
    ],
    disadvantages: [
      'Careless high heat triggers **Case Hardening** (burnt crust, rotting raw centre) or excessive carcinogenic **PAH** soot!',
      'Sealing warm moist smoked fish inside airtight nylon creates green mould within 72 hours.',
      'Power failures interrupting frozen storage (−18°C thawing/refreezing cycles) ruin muscle texture fatally.',
    ],
    table: {
      title: 'Fish Preservation Methods: Shelf Life, Equipment & Key Quality Trap',
      headers: ['Method', 'Target Temp / Moisture', 'Shelf Life', 'Critical Quality Trap to Avoid!'],
      rows: [
        ['Chilling (Flaked Ice)', '0°C to +2°C', '7 – 14 days', 'Dirty meltwater soaking or jagged block bruises'],
        ['Blast Freezing + Glaze', '−18°C core (frozen fast)', '6 – 12 months', 'Slow freezing drip-loss & thawed/refrozen cycles'],
        ['Improved Kiln Smoking', '≤ 10–12% moisture', '3 – 9 months (sealed)', '**Case Hardening**, bitter soot tars & warm-bag mould!'],
        ['Salting + Solar Tent', '≤ 12–15% moisture', '3 – 6 months', 'Blowfly maggot eggs & dirty sand contamination'],
      ],
    },
    diagram: {
      title: 'NIOMR Improved Multi-Tray Smoking Kiln Airflow & Grease Shield',
      ascii:
        '     [Clean Vent Stack — Carries Smoke Out Safely!]\n' +
        '    ┌────────────────────────────────────────────┐\n' +
        '    │ === Tray 4 === === Tray 3 === === Tray 2 ===│  ◄── Rotate Trays Evenly!\n' +
        '    │ ░░░░░░░░ [Sloped Oil Drip Tray] ░░░░░░░░░░ │  ◄── Stops Fat Dripping Onto Coals!\n' +
        '    │      🔥 Controlled Hardwood / Charcoal 🔥  │\n' +
        '    └────────────────────────────────────────────┘',
      description: 'Improved enclosed kiln layout blocking fat-flare soot (PAHs) while circulating clean uniform drying heat.',
    },
    workedExamples: [
      {
        problem: 'A fish processor smokes **140 kg of fresh gutted catfish** down to **40 kg** crisp golden smoked fish (`Moisture ~11%`). Fresh fish cost **₦2,200/kg** (`₦308,000`), charcoal/packaging/labour add **₦42,000**. Calculate minimum break-even price per **1 kg pack** of finished smoked fish!',
        steps: [
          'Total Input + Processing Cost = `₦308,000 + ₦42,000` = **₦350,000**.',
          'Finished Dry Output Weight = **40 kg** (Weight shrinkage ratio = `140 ÷ 40 = 3.5×`!).',
          'Minimum Break-Even Selling Price = `₦350,000 ÷ 40 kg` = **₦8,750 per kg** (add healthy 25%–30% profit margin → sell around **₦11,000–₦11,500/kg**!).',
        ],
        answer: 'Shrinkage ratio = **3.5:1**; break-even cost is **₦8,750/kg** (target **~₦11,000+/kg** retail!).',
      },
      {
        problem: 'A new smoker rushes fire flames fiercely so her batch looks dark crisp outside after 2 hours—yet two days later, every fish splits open oozing sour grey worms/rot inside! Name this defect cleanly and explain how to stop it!',
        steps: [
          'Defect: **Case Hardening**!',
          'Fierce excessive early heat cooked and sealed a hard dry outer crust shut BEFORE inner moisture could escape, trapping moist raw flesh inside to rot rapidly!',
          'Fix: Start gently at low heat (`50–60°C`) first 2 hours so internal moisture evaporates freely, then lift cleanly to **70–80°C** while rotating stacked kiln trays evenly!',
        ],
        answer: '**Case Hardening**; always dry gently at lower initial heat (`50–60°C`) first before finishing at `70–80°C`!',
      },
    ],
    keyPoints: [
      'Wash off catfish slime cleanly, remove **every bit of gut/bile/kidney blood**, and brine lightly (`5%–10%`) before smoking.',
      'Improved kilns (**Chorkor / NIOMR**) cut firewood by ~60%, shield fat drips from coals (lowering **PAH carcinogens**), and smoke evenly.',
      'Avoid fierce early flames causing **Case Hardening**; dry smoked fish down to **≤ 10–12% moisture** and **cool completely** before bagging!',
      '**Rapid Blast Freezing (`−35°C`)** prevents giant ice crystals that tear cell walls and cause mushy thawed drip loss.',
      'Elevated **Solar Tent Dryers** eliminate highway dust, stray animals, and blowfly maggots cleanly during sun-drying.',
    ],
    topicSummary:
      'Clean value-addition through hygienic gutting, improved low-PAH smoking kilns, fly-proof solar drying, and rapid blast freezing multiplies shelf life safely from hours to months while boosting farm revenue.',
    practiceQuestions: [
      { question: 'Explain Case Hardening during fish smoking and how it ruins shelf life.', answer: 'Excessive early heat seals a hard charred outer skin before interior moisture escapes, trapping wet soggy meat inside that rots swiftly.', explanation: 'Keep gentle heat initially (`50–60°C`) and rotate trays!' },
      { question: 'Why are Chorkor and NIOMR kilns far safer and cheaper than open rusty steel oil-drum pits?', answer: 'Enclosed insulated walls cut firewood/charcoal by ~60%, direct noxious smoke safely away from eyes/lungs, and catch dripping fat before PAH carcinogens form.', explanation: 'Essential for supermarket & export approval!' },
      { question: 'Why MUST freshly smoked hot catfish cool completely to room temperature before vacuum sealing in nylon?', answer: 'Sealing warm fish traps steam condensation droplets inside pouches—causing rapid mould growth within days!', explanation: 'Cool cleanly under screened insect nets!' },
      { question: 'Compare Rapid Blast Freezing vs Slow Home Deep-Freezing on fish fillet texture.', answer: 'Blast freezing forms microscopic crystals leaving cells intact and juicy; slow freezing grows jagged large ice spears tearing muscles into mushy drip.', explanation: 'Commercial seafood exporters insist on blast freezers!' },
      { question: 'If 300 kg fresh catfish dries at 3:1 shrinkage ratio down to crisp smoked fish, what final output weight results?', answer: '100 kg smoked fish.', explanation: '300 ÷ 3 = 100 kg.' },
      { question: 'Why do hygienic processors scrub catfish skin slime off with warm water/salt BEFORE smoking?', answer: 'Slimy raw catfish skin turns sticky, ugly dull black, and holds bitter pond flavours when smoked un-scrubbed.', explanation: 'Yields shiny golden-brown clean skins!' },
    ],
  },
  {
    id: 'sss-fisheries-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'Third Term',
    order: 20,
    title: 'Packaging, Cold Chain & Spoilage Control',
    summary: 'Protecting Processed & Fresh Fish From Factory to Fork: Vacuum/MAP Pouches, Food-Grade Labels, Unbroken Cold-Chain Logistics (−18°C / 0°C), HACCP & Spoilage Prevention.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Spend ten hours smoking golden catfish or chilling spotless fillets—then dump them into dusty woven market sacks beside hot bus exhausts, and half your hard work rots or draws mould before arriving! Modern fisheries combine **Airtight Barrier Packaging**, **Unbroken Cold Chains**, and **HACCP Food Hygiene** so Nigerian seafood looks clean, stays nutritious, and earns supermarket and export trust!',
    definitions: [
      { term: 'Vacuum Packaging', meaning: 'Drawing virtually **100% of air (Oxygen)** out of thick multi-layer nylon pouches before heat-sealing tight—halting aerobic moulds and **fat rancidity** cleanly for months!' },
      { term: 'Cold Chain', meaning: 'Unbroken temperature-controlled supply pipeline (`0°C` fresh iced / `−18°C` frozen) stretching smoothly from **Harvest Boat → Cold Room → Insulated Reefer Truck → Supermarket Display**!' },
      { term: 'Lipid Oxidation (Rancidity)', meaning: 'Atmospheric oxygen reacting with rich fish oils (especially in oily *Mackerel/Bonga/Catfish*) producing stale cardboard taste and yellow-rust surface grease!' },
      { term: 'HACCP (Hazard Analysis & Critical Control Points)', meaning: 'Proactive preventive food-safety system pinpointing exact risky processing steps (e.g., *gutting table cleanliness*, *kiln drying core temp*, *cooler chiller temp*) BEFORE contaminated batches reach buyers!' },
      { term: 'Tamper-Evident Traceability Label', meaning: 'Clear NAFDAC-compliant product sticker listing **Product Name, Net Weight, Ingredients, Production Date, Best-Before Date, Batch Code, Storage Rule, and Producer Contact**!' },
    ],
    formulas: [
      { label: 'Q10 Temperature Spoilage Acceleration Law', expression: 'Every +10°C Rise Roughly DOUBLES – TRIPLES Bacterial Spoilage Speed!  (e.g., 20°C vs 0°C spoils ~6×–8× FASTER!)', notes: 'One single **2-hour break** leaving frozen fish on a hot sunny loading bay shrinks remaining safe shelf life by whole days!' },
      { label: 'Moisture & Oxygen Dual Barrier Rule', expression: 'Dry Smoked Shelf Stability  =  Moisture ≤ 12%  +  High-Barrier Oxygen/Water-Proof Pouch (Vacuum or Desiccant)', notes: 'Thin flimsy bread-bags let humid Lagos air seep straight back inside smoked fish within 2 weeks!' },
    ],
    sections: [
      {
        heading: 'Choosing High-Barrier Packaging & Designing Compliant Retail Labels',
        paragraphs: [
          'Packaging serves three jobs simultaneously: **(1) Physical Protection** against crushing bone punctures and dust; **(2) Chemical/Biological Barrier** blocking humid rainwater vapour, ants, beetles (*Dermestes* skin-beetles devour unsealed dried fish!), and Oxygen (**preventing oily rancidity!**); and **(3) Silent Brand Salesman** inside supermarkets! Use **thick food-grade laminated PA/PE vacuum pouches** (typically 90–120 microns so sharp smoked rib-bones do not poke pinholes!) or clean lined corrugated cartons with silica/airtight inner liners—NEVER pack hot greasy smoked fish inside recycled **ink-printed cement bags or dirty newspapers** dripping toxic lead inks!',
        ],
      },
      {
        heading: 'Eliminating Weak Links Along Nigeria’s Cold Chain & Applying HACCP',
        paragraphs: [
          'A cold chain is ONLY as strong as its **warmest 30-minute link**! Freezing fillets cleanly to `−20°C` means nothing if careless loaders stack cartons onto un-refrigerated open pickups for two hours under afternoon sun before entering cold storage! Enforce rapid insulated dock transfers, calibrate dial/digital **thermometers** twice daily inside chillers (`0–2°C`) and freezers (`≤ −18°C`), clean wooden fish tables strictly with **food-safe stainless steel + sanitized bleach rinses**, and enforce **HACCP rules**: clean hairnets, washed hands, zero sick workers touching raw fillets, and separate colour-coded knives for raw guts vs finished ready-to-eat smoked packs!',
        ],
      },
    ],
    typesList: [
      { name: 'Vacuum-Sealed Laminated Pouches', description: 'Heavy oxygen- and moisture-barrier bags evacuated tightly by chamber vacuum machines.', example: 'Keeps clean crisp smoked catfish fresh & mould-free **6–12 months** at room temp!' },
      { name: 'Insulated EPS / Cooler Boxes (0°C)', description: 'Thick polystyrene or rotomolded cooler chests holding iced fresh fish cleanly across highway hauls.', example: 'Maintains **0°C–2°C** cleanly for 12–24 hours even inside un-refrigerated vans!' },
      { name: 'Refrigerated Reefer Cold Stores & Vans (−18°C)', description: 'Mechanized solar/diesel insulated cold trucks & cold rooms holding deep-frozen export seafood.', example: 'Guarantees unbroken **−18°C** compliance right from Lagos wharf to northern supermarkets!' },
    ],
    characteristics: [
      'NEVER pierce vacuum pouches with sharp un-trimmed dorsal spines—pad or trim jagged spikes first or use ≥ 100-micron nylon!',
      'Keep raw un-gutted fish strictly separated from clean finished smoked fish (**Zero Cross-Contamination**!).',
      'Solar-hybrid cold hubs offer rural river communities game-changing ice/chill reliability off the shaky national grid.',
      'Print crisp honest **Best-Before dates, Net Weights, and Batch Numbers** directly on every commercial pouch.',
    ],
    advantages: [
      'Vacuum + high-barrier packaging blocks beetle larvae, dust, rancid yellow oxidation, and soggy humidity.',
      'Unbroken cold-chain logistics eliminates post-harvest truck dumping losses across hot southern/northern highways.',
      'Clean NAFDAC-labelled HACCP packs fetch **30%–80% higher unit prices** in upscale malls and export stores!',
    ],
    disadvantages: [
      'Vacuum machines, 100-micron laminated pouches, and solar cold rooms demand noticeable capital investment.',
      'Even one tiny invisible rib-bone pinhole breaks vacuum seal quietly, inviting mould growth inside packs.',
      'Frequent diesel/grid outages raise refrigerated holding costs steeply across un-insulated warehouses.',
    ],
    table: {
      title: 'Cold-Chain & Packaging Spoilage Failures vs. Exact Fixes',
      headers: ['Supply Chain Failure', 'Resulting Product Damage', 'Clean Preventive Control'],
      rows: [
        ['Hot Smoked Fish Bagged Too Early', 'Condensation trapped → fast green mould!', 'Cool 100% completely on screened racks first'],
        ['Thin Cheap Bread-Bag Storage', 'Humidity re-absorbs; Dermestes beetles bore in', 'Thick PA/PE vacuum pouch + dry outer carton'],
        ['Un-Chilled Dock Loading (32°C)', 'Frozen thaw + mushy bacteria surge', 'Pre-cooled reefer van + quick insulated dock!'],
        ['Same Knife for Guts & Smoked Meat', 'Cross-contamination (*Salmonella / E. coli*)', 'Strict HACCP zone separation + clean steel tables!'],
      ],
    },
    diagram: {
      title: 'Unbroken Cold-Chain & HACCP Flow (Harvest → Processing → Consumer)',
      ascii:
        '  [0°C Flaked Ice Harvest] ─► [Clean Gutting / −35°C Blast OR ≤12% Kiln + Cool]\n' +
        '                                                    │\n' +
        '  [Safe Consumer Kitchen] ◄─ [−18°C Reefer / Dry Sealed Store] ◄─ [100µm Vacuum Pack + Label]',
      description: 'End-to-end temperature and hygiene chain isolating raw risks from clean packaged final goods.',
    },
    workedExamples: [
      {
        problem: 'A small agribusiness invests in hygienic kiln drying (`10% moisture`), then packs crisp hot catfish immediately straight out of the oven into airtight **100-micron vacuum pouches**. Five days later, buyers return spoiled **fuzzy green mouldy fish**! Identify BOTH fatal mistakes!',
        steps: [
          'Mistake 1 (**Warm Steam Condensation**): Packaging piping-hot fish releases trapped warm water vapour straight onto cold inner pouch walls—creating sparkling wet condensation puddles ideal for mould spores!',
          'Mistake 2 (**Cooling Hygiene**): Cool finished smoked fish **completely to ambient room temp** inside an insect-proof screened rack BEFORE vacuum-sealing—so sealed air holds **zero hot moisture**!',
        ],
        answer: '**Bagging fish while still hot** caused internal steam condensation and mould; **always cool completely in screened racks before sealing!**',
      },
      {
        problem: 'A retailer sells thawed frozen mackerel at afternoon stall temperature (`28°C`) all day, then freezes unsold remainders overnight (`−18°C`) repeatedly to resell next week! Why does HACCP ban this completely?',
        steps: [
          'During hot `28°C` display hours, surviving bacteria multiply explosively and release **heat-stable toxins** while ice crystal refreezing shreds remaining cell walls into soggy mush!',
          'Cold-chain integrity bans refreezing thawed raw fish—keep unsold chilled stock on clean `0°C` ice briefly or cook/smoke promptly the same day instead!',
        ],
        answer: 'Thaw-refreeze cycles explode **bacterial/toxin counts** and shred muscle cells into mush; NEVER refreeze thawed raw fish!',
      },
    ],
    keyPoints: [
      'Always **cool dried/smoked fish completely** before sealing inside thick **PA/PE vacuum barrier pouches** against moisture & beetles.',
      'Never pack edible fish inside dirty newspaper, cement sacks, or leaky used chemical drums.',
      'Maintain an unbroken **Cold Chain** (`0–2°C` fresh iced / `−18°C` frozen)—every +10°C jump accelerates spoilage roughly **2–3×**!',
      'Enforce strict **HACCP** sanitation: separate raw gutting zones/knives cleanly from ready-to-eat packaged goods.',
      'Clear traceable labels (Weight, Batch #, Date, Best-Before, Contact) unlock modern retail malls and NAFDAC compliance.',
    ],
    topicSummary:
      'Effective barrier packaging, disciplined HACCP hygiene, and unbroken 0°C/−18°C cold-chain logistics prevent post-harvest spoilage, protecting both consumer health and premium farmer earnings.',
    practiceQuestions: [
      { question: 'Why does Vacuum Packaging prevent oily fish from smelling stale and rancid on shelves?', answer: 'Evacuating air strips out atmospheric **Oxygen**, stopping lipid oxidation (rancidity) and starving aerobic moulds completely.', explanation: 'Keeps smoked omega fats tasting sweet!' },
      { question: 'Name the destructive dried-fish storage beetle that chews holes right into thin nylon pouches.', answer: '*Dermestes maculatus* (Hide/Dried-Fish Beetle).', explanation: 'Heavy laminated vacuum bags + clean dry cartons block infestations!' },
      { question: 'What does HACCP stand for, and name ONE Critical Control Point inside a smoking workshop.', answer: 'Hazard Analysis & Critical Control Points; example CCP: checking final moisture (`≤ 12%`) & cooling cleanly before pouch sealing (or raw vs cooked table separation).', explanation: 'Stops hazards proactively!' },
      { question: 'Explain why frozen seafood must NEVER be left sitting 2 hours on sunny loading asphalt before stacking into freezers.', answer: 'Surface temperatures warm past danger zones (`4°C–60°C`), multiplying surface bacteria rapidly before refreezing damages muscle texture.', explanation: 'Keep transfer times under 10–15 minutes!' },
      { question: 'List FIVE essential items belonging on a compliant retail dried-catfish pouch label.', answer: 'Product name, Net weight, Ingredients (e.g., Catfish, Salt), Production & Best-Before dates, Batch code, Storage instructions, and Producer details.', explanation: 'Required for NAFDAC and retail supermarkets!' },
      { question: 'Why are solar-powered ice & cold-room hubs transforming rural river fishing ports in Nigeria?', answer: 'They give off-grid artisanal fishers reliable clean flaked ice immediately at landing beaches, cutting 30%–40% distress spoilage waste!', explanation: 'Preserves catch value locally!' },
    ],
  },
  {
    id: 'sss-fisheries-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'Third Term',
    order: 21,
    title: 'Fish Farm Records & Profitability',
    summary: 'Running Aquaculture as a Crisp Agribusiness: Operational Logs (Water/Feed/Mortality/Stock), Capital vs Recurrent Costs, Depreciation, Break-Even & Net Profit Calculations.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Ask ten struggling backyard fish farmers how much profit they made last harvest—eight smile proudly pointing at **₦2,500,000 cash sales** without realizing they spent **₦2,750,000 on feed, diesel, fingerlings, and tank depreciation!** True aquaculture professionals keep crisp **Farm Records** and calculate **Gross Margin, Net Profit, Break-Even Price, and ROI** down to the last Kobo!',
    definitions: [
      { term: 'Operational (Production) Records', meaning: 'Daily/weekly pond logbooks tracking **Stocking Count & Cost**, **Feed Fed Daily**, **Water Checks**, **Bi-weekly Sample Weights**, **Mortalities Removed**, and **Harvest Sales**.' },
      { term: 'Fixed (Capital) Costs & Depreciation', meaning: 'Long-term asset outlays (**Land, Concrete/Tarpaulin Ponds, Borehole, Generator, Seine Nets**) spread fairly across useful years via annual **Depreciation** (`(Cost − Salvage) ÷ Years`).' },
      { term: 'Variable (Operating / Recurrent) Costs', meaning: 'Direct inputs rising immediately with every batch raised—**Fingerlings, Feed Bags, Borehole Fuel/Power, Casual Harvest Labour, Medications, and Ice**!' },
      { term: 'Gross Margin vs. Net Profit', meaning: '**Gross Margin** = `Total Revenue − Variable Costs`; **Net Profit** = `Gross Margin − Fixed Costs (Depreciation, Rent, Fixed Salaries)`!' },
      { term: 'Break-Even Price (₦/kg)', meaning: 'Exact minimum selling price per kilogram (`Total Cycle Cost ÷ Total kg Sold`) needed just to cover every expense cleanly with **₦0 loss**!' },
    ],
    formulas: [
      { label: 'Profitability & Straight-Line Depreciation', expression: 'Annual Depreciation = (Asset Cost − Scrap Value) ÷ Lifespan Years;   Net Profit = Total Revenue − (Variable Costs + Cycle Depreciation & Fixed Costs)!', notes: 'Wait: For a **5-month (0.42-year)** cycle, charge ONLY `~0.5 year` (half-year!) of annual depreciation against that single cycle!' },
      { label: 'ROI & Break-Even Price Formulas', expression: 'ROI (%) = (Net Profit ÷ Total Cycle Cost) × 100%;   Break-Even Price (₦/kg) = Total Cycle Cost (₦) ÷ Total Harvest Weight (kg)!', notes: 'Knowing your **Break-Even Price** (e.g., ₦1,950/kg) stops desperate farmers accepting loss-making middleman offers!' },
    ],
    sections: [
      {
        heading: 'Essential Daily & Cycle Records Every Profitable Fish Farm Keeps',
        paragraphs: [
          'Keep paper simple, waterproof, and hanging right inside the feed store (**plus weekly smartphone spreadsheet photos!**): **(1) Pond Stocking & Inventory Card** (Date, Source Hatchery, Size, Count, Cost); **(2) Daily Feeding & Mortality Sheet** (Morning kg + Evening kg + Dead fish removed—sudden feed spikes reveal leaks/theft immediately!); **(3) Water & Sampling Log** (pH, Temp, ABW every 14 days, cumulative FCR check); and **(4) Cashbook & Sales Ledger** (Every single feed sack receipt, fuel refill, and customer harvest weight slip!).',
          'Never skip recording **“Own Family Consumption & Staff Gifts”**! Giving 40 plump 1-kg catfish free to visiting relatives silently eats ₦100,000+ of unrecorded profit while wrecking calculated FCR!',
        ],
      },
      {
        heading: 'Separating Cashflow Illusions From True Net Aquaculture Profit',
        paragraphs: [
          'Many beginners confuse **Cash Received at Harvest** with **Profit**, forgetting two huge silent items: **(1) Feed bills eaten over 5 months** and **(2) Pond/Pump Wear-and-Tear (Depreciation)** plus owner labour! Checking **Break-Even Yield & Price** BEFORE stocking lets you negotiate wholesale feed discounts early, lock reliable restaurant buyers ahead of time, and spot cleanly which pond sizes deliver the fattest Return on Investment (ROI)!',
        ],
      },
    ],
    typesList: [
      { name: 'Production & Biological Logs', description: 'Tracks survival %, ABW curve, cumulative feed fed, real-time FCR, and water alerts.', example: 'Revealing Week 10 FCR jumped from 1.15 to 1.65—catching worker feed wastage immediately!' },
      { name: 'Financial Variable vs Fixed Ledgers', description: 'Separates batch inputs (fingerlings/feed/fuel) cleanly from long-term capital assets (ponds/borehole).', example: 'Charging ₦80k cycle depreciation fairly on a ₦800k tarpaulin farm lasting 5 years (10 cycles)!' },
      { name: 'Cost-Benefit & Break-Even Forecast', description: 'Pre-cycle budget verifying expected harvest kilograms, market price, and cash runway *before* buying seed.', example: 'Confirming ₦2.5M cash covers ALL 5 months’ pellets right to harvest without starving Month 4!' },
    ],
    characteristics: [
      'Always log feed usage **per individual pond** (not lumped vaguely across five ponds!), pinning star vs underperforming units cleanly.',
      'Record free home-eaten or gifted fish transparently as "Drawings/Non-Cash Sales" so biological FCR stays accurate!',
      'Keep separate farm cash accounts away from personal household pocket cash—avoiding sudden Month-4 feed starvation crises.',
      'Archive past cycle summaries so Cycle #2 improves feeding, stocking, and buyer timing cleanly past Cycle #1.',
    ],
    advantages: [
      'Catches rising FCR, hidden worker feed pilferage, or chronic low survival weeks BEFORE bankruptcy strikes!',
      'Clean historical financial statements unlock agricultural bank loans, NIRSAL grants, and serious co-investors effortlessly.',
      'Establishes exact **Break-Even Selling Prices** for sharp confident farmgate negotiations.',
    ],
    disadvantages: [
      'Busy solo farmers occasionally neglect writing small daily fuel or casual labour slips cleanly during harvest rush.',
      'Failing to separate capital setup costs from cycle operating costs makes Cycle #1 look falsely unprofitable.',
      'Optimistic fantasy budgets ignoring realistic 5%–10% mortality trap careless beginners out of cash mid-cycle!',
    ],
    table: {
      title: 'Typical Nigerian Catfish Agribusiness Cost Structure Breakdown',
      headers: ['Cost Category', 'Type (Variable / Fixed)', 'Approx Share of Cycle Cost', 'Smart Cost-Saving Lever'],
      rows: [
        ['Formulated Pellets (Starter → Finisher)', 'Variable', '65% – 75% (Dominant!)', 'Point feeding + switch to clean finisher @ 400g'],
        ['Quality Juveniles / Fingerlings', 'Variable', '6% – 10%', 'Buy uniform healthy non-stunted stock!'],
        ['Water Pumping / Fuel / Labour / Meds', 'Variable', '8% – 14%', 'Gravity slopes or solar hybrid borehole pumps'],
        ['Pond & Pump Depreciation / Rent', 'Fixed', '5% – 12%', 'Proper care stretching asset life to 10+ cycles!'],
      ],
    },
    diagram: {
      title: 'Aquaculture Profit Waterfall (Revenue → Variable → Gross Margin → Net Profit)',
      ascii:
        '  [Total Harvest + Smoked Sales Revenue] ──► (100%)\n' +
        '     └─ MINUS [Variable Costs: Feed + Seed + Fuel]  =  GROSS MARGIN\n' +
        '          └─ MINUS [Fixed Costs: Depreciation + Fixed Staff + Rent]  =  TRUE NET PROFIT!',
      description: 'Financial step-down separating direct batch costs (Gross Margin) from overhead asset depreciation (Net Profit).',
    },
    workedExamples: [
      {
        problem: 'A youth raises **1,000 juveniles** across a **6-month (`0.5 yr`) cycle** inside two tarpaulin tanks costing **₦600,000** (lasting 5 years, ₦0 scrap).\n• Juveniles: **₦70,000**; Feed (`1,100 kg`): **₦1,430,000**; Fuel/Water/Misc: **₦100,000**.\n• Harvested **920 kg live catfish** sold cleanly at **₦2,300/kg**.\nCalculate (a) **Cycle Depreciation**, (b) **Total Cycle Cost**, (c) **Net Profit & ROI %**, and (d) **Break-Even Selling Price/kg**!',
        steps: [
          '(a) Annual Depreciation = `₦600,000 ÷ 5 yrs` = `₦120,000/yr` → **6-Month Cycle Depreciation** = `₦120,000 × 0.5` = **₦60,000**.',
          '(b) **Variable Costs** = `70k + 1,430k + 100k` = **₦1,600,000**; **Total Cycle Cost** = `₦1,600,000 + ₦60,000` = **₦1,660,000**.',
          '(c) **Total Revenue** = `920 kg × ₦2,300` = **₦2,116,000**. **Net Profit** = `₦2,116,000 − ₦1,660,000` = **₦456,000**! `ROI = (456,000 ÷ 1,660,000) × 100%` = **27.5% in 6 months**!',
          '(d) **Break-Even Selling Price** = `₦1,660,000 ÷ 920 kg` = **₦1,804.35 / kg**!',
        ],
        answer: '**Net Profit = ₦456,000 (27.5% ROI in 6 months)**; **Break-Even Price = ₦1,804/kg**!',
      },
      {
        problem: 'In the example above, suppose the farmer already had **₦1,000,000** saved in cash after buying tanks and assumed it was enough until harvest—yet ran out of money completely in **Month 4**! Why? Check total upfront **Working Capital** needed!',
        steps: [
          'Total Variable cash required across all 6 months was **₦1,600,000** (`70k` seed + `1,430k` feed + `100k` water/misc)!',
          'Having only **₦1,000,000** working cash meant leaving a **₦600,000 cash gap** right at Month 4 when big hungry fish eat their heaviest rations—forcing starving stunted fish!',
          'Rule: **NEVER stock 1,000 fish if your cash only feeds 600 fish to harvest cleanly!**',
        ],
        answer: 'Total variable cash needed was **₦1,600,000** (`₦600k` shortfall!); **scale initial stocking count strictly to match verified working capital!**',
      },
    ],
    keyPoints: [
      'Feed eats **65%–75%** of cycle expenses—always secure full working-capital cash *before* stocking fingerlings!',
      'Keep clear daily/weekly logs of **Stock, Feed, Mortality, Water, ABW, and Sales** (including home gifts!).',
      'Always charge proportional **Fixed Asset Depreciation** cleanly against each cycle to find **True Net Profit**, not fake cash illusions.',
      'Calculate **Break-Even Price (`Total Cost ÷ Harvest kg`)** so buyers never bully you into hidden losses.',
      'Consistent financial & biological records unlock bank/CBN agro-loans and reveal profitable growth levers cycle after cycle.',
    ],
    topicSummary:
      'Disciplined farm record-keeping and realistic agribusiness accounting—separating variable working costs from asset depreciation and matching stock size to cash budgets—turn fish farming into predictable profitable enterprise.',
    practiceQuestions: [
      { question: 'Differentiate Variable Costs from Fixed Costs using two aquaculture examples each.', answer: 'Variable costs change with batch count (feed, fingerlings, water fuel); Fixed costs stay fixed regardless of output (pond depreciation, annual land rent).', explanation: 'Helps calculate clear Gross Margins!' },
      { question: 'A concrete pond costs ₦900,000, lasts 15 years, with ₦0 salvage value. Compute its 6-month cycle Depreciation.', answer: '₦30,000 per 6-month cycle.', explanation: 'Annual dep = 900,000 ÷ 15 = ₦60,000/yr; 6 months = ₦30,000.' },
      { question: 'Why MUST fish given free to relatives or eaten at home still be logged in Farm Records?', answer: 'Otherwise total harvest weight looks artificially low, falsely worsening calculated FCR and hiding real profit!', explanation: 'Log as "Owner Consumption" cleanly.' },
      { question: 'Calculate Break-Even Price/kg if Total Cycle Cost = ₦1,500,000 and Total Harvest = 750 kg.', answer: '₦2,000 per kg.', explanation: '1,500,000 ÷ 750 = ₦2,000/kg.' },
      { question: 'What is the #1 fatal budgeting trap causing many beginner Nigerian catfish farms to collapse in Month 4?', answer: 'Overstocking too many fingerlings relative to cash reserves—running dry of feed cash right when fish enter heaviest Month-4 appetite!', explanation: 'Better raise 500 plump well-fed fish than starve 1,200!' },
      { question: 'Give TWO reasons commercial banks demand clean 2-year Fish Farm Records before approving expansion loans.', answer: 'Proof of real FCR survival performance AND verified steady net cash profit capable of repaying principal safely.', explanation: 'Good paper trails build instant bank credibility!' },
    ],
  },
  {
    id: 'sss-fisheries-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'Third Term',
    order: 22,
    title: 'Marketing Fish & Value Addition',
    summary: 'Maximizing Naira Per Harvest Kilogram: Distribution Channels (Middlemen vs Direct B2B/Pepper-Soup/Retail), Value-Added Products (Smoked Packs, Fish Burgers, Crayfish Powder) & Grading Pricing.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Growing plump healthy catfish is only HALF the battle—selling blindly at harvest morning to opportunistic farmgate *“basket brokers”* often gives away half your year’s profit! Smart aquaculturists master **Fish Marketing Channels**, **Size-Grading Price Tiers**, and creative **Value Addition** (*spicy smoked packs, gutted fresh delivery, fish flour, and oil*) to capture maximum consumer Naira!',
    definitions: [
      { term: 'Marketing Margin / Middleman Spread', meaning: 'Price gap between raw **Farmgate Price** paid to farmers and final retail **Consumer Price** earned by wholesalers, smokers, and restaurants.' },
      { term: 'Value Addition', meaning: 'Transforming raw whole wet fish via cleaning, spice-marinating, smoking, filleting, vacuum-packing, or milling into **higher-priced convenient shelf-ready food products**!' },
      { term: 'Market Segmentation & Size Grading', meaning: 'Sorting harvested stock cleanly by weight tiers (**Melange 400–600 g**, **Table 800–1,000 g**, **Jumbo 1.5 kg+**) because smoked processors, homes, and *point-and-kill* lounges pay vastly different rates per size!' },
      { term: 'Direct / Forward Off-Take Contract', meaning: 'Locking verified buyers (hotels, pepper-soup joints, supermarkets, caterers) 3–4 weeks BEFORE harvest date at agreed floor prices!' },
      { term: 'Co-operative Collective Marketing', meaning: 'Small fish farmers pooling harvests together to supply large industrial smokers, freeze-trucks, or export contracts on stronger bargaining terms.' },
    ],
    formulas: [
      { label: 'Value-Addition Incremental Profit Gain', expression: 'Net Value-Add Gain  =  (Value-Added Revenue − Processing/Pack Cost)  −  Raw Fresh Farmgate Revenue!', notes: 'Always confirm value-added smoked/filleted margins beat simple raw live sales BEFORE investing extra charcoal and labour!' },
      { label: 'Farmer’s Share of Consumer Naira (%)', expression: 'Farmer Share (%)  =  (Farmgate Price ÷ Final Retail Consumer Price)  ×  100%', notes: 'Cutting redundant middlemen through **Direct Social/Restaurant/Supermarket Sales** lifts farmer share dramatically from ~50% past **85%–95%**!' },
    ],
    sections: [
      {
        heading: 'Comparing Nigerian Fish Marketing Channels & Smart Size-Tiered Pricing',
        paragraphs: [
          'Harvested fish travels down several distinct routes: **(1) Direct Farmgate Middlemen (*Bulk Off-takers*)**—instant cash clearing 1,000 kg in 2 hours, yet lowest unit Naira/kg!; **(2) Live *Point-and-Kill* Restaurants & Lounges**—steady high premium specifically for lively **1.0–1.8 kg Jumbo catfish**; **(3) Direct Home/Office Delivery (WhatsApp/Social Pre-Orders)**—cleaning, gutting, and portioning into hygienic 2 kg home packs fetches rich retail prices straight to busy families; and **(4) Supermarket / Diaspora Smoked Packs**!',
          'Never sell mixed un-graded baskets at one flat discounted rate! Smart farmers **grade before pricing**: **400–600 g fish** bend and smoke crisp fast at highest margins (**Smoke Size!**), whereas **1.2 kg+ giants** command top premium **Live Restaurant Prices**!',
        ],
      },
      {
        heading: 'High-Margin Value-Added Fish Products & Cooperative Leverage',
        paragraphs: [
          'Busy modern Nigerian families pay gladly for **convenience and hygiene**: **Spice-Marinated Ready-to-Grill Catfish**, **Oven/Kiln-Dried Bone-Free Catfish Flakes** (instant seasoning inside *egusi/okro* soups!), **Packaged Crayfish & Smoked Bonga Powder**, **Fish Croquettes / Sausages**, and **Filtered Bottled Catfish Oil** drained off clean NIOMR kilns! Meanwhile, pooling output across **Farmer Cooperatives** lets ten 500-fish micro-farms negotiate direct wholesale pellet discounts AND supply mega-supermarket contracts seamlessly!',
        ],
      },
    ],
    typesList: [
      { name: 'B2B Live / Restaurant Off-Take', description: 'Scheduled weekly/monthly deliveries of clean purged 1+ kg catfish directly to hotels & pepper-soup lounges.', example: 'Higher steady price + recurring predictable harvest calendar!' },
      { name: 'D2C Dressed & Vacuum Smoked Packs', description: 'Direct consumer home delivery of gutted chilled cuts or spicy vacuum-sealed smoked catfish.', example: 'Captures nearly 100% retail price via WhatsApp community pre-orders!' },
      { name: 'Cooperative Wholesale Pooling', description: 'Local farm cluster aggregating stock to attract bulk refrigerated trucks and export processors.', example: 'Eliminates lonely farmers accepting exploitative roadside lowball offers!' },
    ],
    characteristics: [
      'Secure confirmed buyer off-take commitments **3–4 weeks BEFORE target harvest date**—never harvest blindly first!',
      'Clean hygienic dressed packaging wins wealthy urban repeat buyers immediately over flies and dirty buckets.',
      'Smart **size grading** puts 500 g fish into smoking kilns and 1.2 kg+ fish onto live pepper-soup trucks!',
      'Clear digital marketing (sharp photos, honest weights, neat labels, WhatsApp broadcasts) multiplies direct sales effortlessly.',
    ],
    advantages: [
      'Value addition shields farmers completely from middlemen crash prices during rainy-season harvest gluts.',
      'Size-grading extracts maximum Naira cleanly across every single fish cohort in the pond.',
      'Direct restaurant and household contracts stabilize cashflow and eliminate desperate rush spoiling.',
    ],
    disadvantages: [
      'Direct retail selling (gutting, delivering small 2 kg bags across city traffic) consumes heavy extra staff time & logistics.',
      'Selling to restaurants on 14-day credit risks painful bad debts unless signed invoices/deposits stay strict.',
      'Weak cooperative trust or sloppy grading destroys group brand reputation fast.',
    ],
    table: {
      title: 'Distribution Channel Trade-Offs for Nigerian Fish Farms',
      headers: ['Channel', 'Unit Price (₦/kg)', 'Cash Speed', 'Logistics Effort', 'Best Fish Size'],
      rows: [
        ['Bulk Farmgate Middleman', 'Lowest', 'Instant cash on pond bank', 'Lowest (buyer hauls!)', 'Mixed / Any volume'],
        ['Hotels / Pepper-Soup Lounges', 'High Premium', 'Cash or 7-day invoice', 'Moderate (live haul)', 'Large 1.0–1.8 kg+'],
        ['Direct Home Dressed Packs', 'Highest Fresh Retail', 'Instant / Pre-paid transfer', 'High (gut/pack/ride)', '700 g–1.1 kg'],
        ['Kiln-Smoked Vacuum Packs', 'Highest Export Margin', 'Retail / Supermarket shelf', 'High (kiln + seal)', '450 g–700 g!'],
      ],
    },
    diagram: {
      title: 'Fish Value-Addition Ladder: Boosting Revenue Per Kilogram',
      ascii:
        '  [Stage 1: Raw Pond-Gate] ──► [Stage 2: Graded & Cleaned] ──► [Stage 3: Spicy Kiln Smoked & Sealed]\n' +
        '       (Base Price)                 (+20%–35% Value!)               (+50%–100%+ Value + Shelf Life!)',
      description: 'Progressive value escalation moving from bulk raw pond-gate sales up to branded sealed convenience food products.',
    },
    workedExamples: [
      {
        problem: 'A farmer harvests **600 kg** of mixed catfish:\n• **Option A (Bulk Un-Graded Middleman)**: Offers **₦2,100/kg** flat for all 600 kg = **₦1,260,000**.\n• **Option B (Graded Smart Split)**: Sells **350 kg Jumbo (`1.2 kg+`)** live to restaurants @ **₦2,600/kg**, smokes remaining **250 kg (`500 g`)** down to **80 kg dried packs** sold @ **₦11,000/kg** (after **₦70,000** charcoal/pack/transport cost). Compare Net Revenue!',
        steps: [
          '**Option A Bulk Revenue** = **₦1,260,000**.',
          '**Option B Restaurant Live Sales** = `350 × ₦2,600` = **₦910,000**.',
          '**Option B Smoked Net Sales** = `(80 × ₦11,000) − ₦70,000` = `₦880,000 − ₦70,000` = **₦810,000**.',
          '**Option B Combined Net Revenue** = `₦910,000 + ₦810,000` = **₦1,720,000** (**+₦460,000 extra profit!**).',
        ],
        answer: '**Option B earns ₦1,720,000 net**—generating **+₦460,000 (+36.5%)** higher income through simple **Grading + Smoking Value Addition**!',
      },
      {
        problem: 'If fresh farmgate catfish sells at **₦2,200/kg** while an urban stall sells the same whole raw kilogram for **₦3,200/kg**, compute the **Farmer’s Share of Consumer Naira (%)**.',
        steps: [
          '`Farmer Share = (₦2,200 ÷ ₦3,200) × 100%` = **68.75%** (while middleman transport & stall profit take `31.25%`).',
        ],
        answer: '**68.75%** farmer share of consumer price.',
      },
    ],
    keyPoints: [
      'Lock confirmed buyers weeks **before harvest** so perishable live harvests never face panic price drops.',
      'Practice **Smart Size Grading**: direct heavy `1 kg+` stock to *point-and-kill* lounges while smoking uniform `500 g` sizes!',
      'Value addition—cleaning, spicing, boneless catfish flakes, smoked vacuum packs, and bottled kiln oil—breaks raw price ceilings.',
      'Organize into **Fish Farmer Cooperatives** to bargain cheaper feeds and win major urban contracts collectively.',
      'Always verify extra smoking/delivery expenses against raw live sales so value addition truly increases **Net Profit**!',
    ],
    topicSummary:
      'Strategic fish marketing replaces distressed farmgate dumping with scheduled buyer contracts, smart size-grading, clean hygienic convenience value-addition, and cooperative market leverage.',
    practiceQuestions: [
      { question: 'What is Value Addition in fish marketing? Give THREE tasty local examples.', answer: 'Processing/packaging raw fish into higher-convenience premium items—such as spicy vacuum-smoked catfish, boneless soup fish-flakes, or ready-to-fry marinated fillets.', explanation: 'Commands far stronger retail pricing!' },
      { question: 'Explain WHY grading harvested catfish by weight boosts total sales revenue.', answer: 'Different buyers pay top premiums for specific sizes—lounges prize big `1.2 kg+` live fish while kiln processors seek fast-drying `500 g` fish!', explanation: 'Avoids one low mixed-basket discount!' },
      { question: 'Compute Farmer’s Share % if a fisherman gets ₦1,800/kg for Croaker retailing at ₦3,000/kg.', answer: '60.0%.', explanation: '(1,800 ÷ 3,000) × 100 = 60%.' },
      { question: 'Give TWO major advantages of Fish Farmers joining a local Aquaculture Cooperative.', answer: 'Bulk-buying discounts on floating feed/fingerlings AND collective volume able to supply big hotels or supermarkets.', explanation: 'Unity strengthens weak individual farm leverage!' },
      { question: 'Why should farmers NEVER drain a full pond completely BEFORE contacting buyers?', answer: 'Trapped gasping fish die within hours, forcing terrified distress sales at rock-bottom prices to any passing middleman!', explanation: 'Confirm buyers AND ice boxes days ahead!' },
      { question: 'Name one hidden valuable by-product smoked-catfish processors collect cleanly from NIOMR kiln drip trays.', answer: 'Pure golden Catfish Oil—usable for cooking, poultry feed energy, or natural omega supplements!', explanation: 'Zero-waste circular processing!' },
    ],
  },
  {
    id: 'sss-fisheries-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'Third Term',
    order: 23,
    title: 'Fisheries Regulations & Agencies',
    summary: 'Laws Protecting Aquatic Resources & Food Safety: Federal/State Fisheries Acts, 5-NM Artisanal Zone, TED Rules, NIOMR, FDF, NAFDAC, NESREA & FAO Code of Conduct.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Without clear laws and active fisheries agencies, greedy poachers would poison every river with *Gamalin-20*, foreign trawlers would scrape coastal village canoes bare, and unsafe mouldy fish would poison market shelves! Understanding **Nigeria’s Fisheries Laws, Licensing Rules, and Research/Regulatory Agencies** empowers responsible citizens, licensed trawler crews, and compliant agribusiness owners alike!',
    definitions: [
      { term: 'Sea Fisheries Act & Inland Fisheries Act', meaning: 'Core Nigerian national statutes regulating vessel licensing, legal stretched net **mesh sizes**, prohibited poisons/explosives, TED turtle grids, and Nigeria’s **5-Nautical-Mile artisanal inshore buffer**!' },
      { term: 'FDF (Federal Department of Fisheries & Aquaculture)', meaning: 'Primary national government agency under the Federal Ministry of Agriculture enforcing fishing vessel licences, national aquaculture policy, and fish import quotas.' },
      { term: 'NIOMR & NIFFR (Research Institutes)', meaning: '**NIOMR** (Nigerian Institute for Oceanography & Marine Research, Lagos) + **NIFFR** (National Institute for Freshwater Fisheries Research, New Bussa)—Nigeria’s premier science hubs building smoking kilns, broodstock genetics, and stock surveys!' },
      { term: 'NAFDAC & NESREA', meaning: '**NAFDAC** ensures hygienic processed/packaged food-fish safety & vet-drug compliance; **NESREA** protects rivers, coastal mangroves, and effluent ponds against industrial pollution!' },
      { term: 'IUU Fishing', meaning: '**Illegal, Unreported, and Unregulated** poaching by rogue un-licensed vessels or toxic-chemical poachers stealing marine wealth.' },
    ],
    formulas: [
      { label: 'Core Nigerian Marine Conservation Pillars', expression: '0–5 Nautical Miles = Artisanal Canoes ONLY;   Legal Trawl Mesh + TED Grid;   Zero Explosives/Poisons!', notes: 'Wait: Nigerian Navy + NIMASA + FDF patrol offshore against foreign **IUU** pirate trawlers!' },
      { label: 'Export Seafood Dual Clearance Gate', expression: 'Clean Catch Certificate (FDF / TED Compliance)  +  Hygienic Food Clearance (NAFDAC / Quarantine)', notes: 'Missing *either* export certificate blocks containers instantly at European and US customs ports!' },
    ],
    sections: [
      {
        heading: 'Key Provisions of Nigeria’s Inland & Sea Fisheries Laws',
        paragraphs: [
          'Nigeria’s **Inland Fisheries Act** and **Sea Fisheries Act** establish clear enforceable rules: **(1) Compulsory Licensing**—commercial trawlers and large boats must carry valid FDF licences and log accurate catch reports; **(2) Minimum Stretched Mesh Sizes**—banning fine undersized nets (`< 44 mm` trawl cod-end for fish / `< 76 mm` gillnets inland) so juvenile fish escape to spawn; **(3) Total Ban on Toxic & Explosive Methods**—outlawing *Gamalin-20*, plant poisons (*Tephrosia*), dynamite, and electrical shockers; **(4) Mandatory Turtle Excluder Devices (TEDs)** on shrimp trawls; and **(5) Protected Closed Seasons & Sanctuaries** safeguarding peak spawning migrations!',
        ],
      },
      {
        heading: 'Nigeria’s Key Fisheries, Environmental & Food-Safety Agencies',
        paragraphs: [
          'Know exactly which Nigerian institution handles what on WAEC/NECO papers AND in real business: **FDF** issues fishing licences and regulates aquaculture standards; **NIOMR (Lagos)** leads marine biology, oceanography, and invented the famous **NIOMR Smoking Kiln**; **NIFFR (New Bussa)** drives freshwater river/Kainji studies and improved freshwater breeding; **NAFDAC** inspects packaged smoked/frozen fish plants and bans toxic antibiotics/preservatives; **NESREA** prosecutes oil/factory/pond-effluent water polluters; and globally, the **FAO Code of Conduct for Responsible Fisheries** sets shared sustainable stewardship benchmarks!',
        ],
      },
    ],
    typesList: [
      { name: 'Licensing & Quota Regulation (FDF)', description: 'Controlling vessel numbers, gear limits, and catch reporting across coastal & EEZ waters.', example: 'Mandatory annual inspection of commercial trawlers before port departure.' },
      { name: 'Research & Innovation Institutes (NIOMR / NIFFR)', description: 'Developing better local feeds, resilient *Clarias* genetics, smoking kilns, and wild stock surveys.', example: 'NIOMR kiln blueprints saving thousands of artisanal women processors from blinding smoke!' },
      { name: 'Food Safety & Environmental Enforcers (NAFDAC / NESREA)', description: 'Protecting consumers from pesticide/antibiotic residues and defending rivers against dirty factory wastewater.', example: 'Testing market smoked catfish batches for illegal insecticide sprays (*Sniper/DDVP*)!' },
    ],
    characteristics: [
      'Ignorance of Nigerian fisheries law never excuses an illegal fine-mesh catch or unregistered trawler!',
      'Using toxic pesticides like **Sniper (DDVP)** to chase flies off dried market fish is strictly illegal and fatally toxic!',
      'Aquaculture hatcheries & commercial farms increasingly require environmental effluent screens before draining dirty sludge directly into public streets/rivers.',
      'Joint patrols (**Nigerian Navy + NIMASA + FDF**) combat foreign pirate IUU fishing offshore.',
    ],
    advantages: [
      'Clear gear & 5-NM rules protect tiny artisanal fishing villages from giant industrial trawler destruction.',
      'NAFDAC hygienic food enforcement opens lucrative clean export lanes across Africa, Europe, and North America.',
      'NIOMR/NIFFR research continuously cuts local feed costs and trains modern Nigerian aquaculturists.',
    ],
    disadvantages: [
      'Enforcement capacity across vast remote creeks and deep Atlantic EEZ stretches remains under-patrolled against IUU poachers.',
      'Slow bureaucratic licensing paperwork frustrates honest small agribusiness processors seeking NAFDAC export stamps.',
      'Weak local market fines occasionally fail to deter desperate repeat chemical poachers.',
    ],
    table: {
      title: 'Quick Directory of Major Fisheries & Food Regulatory Agencies in Nigeria',
      headers: ['Agency / Body', 'Core Mandate', 'Impact on Farmers / Fishermen'],
      rows: [
        ['FDF (Federal Dept. of Fisheries)', 'National policy, trawler licences, mesh laws', 'Enforces 5-NM inshore safety & export catch docs'],
        ['NIOMR (Lagos)', 'Marine & coastal fisheries research', 'Builds NIOMR smoking kilns & marine mariculture'],
        ['NIFFR (New Bussa)', 'Inland freshwater lakes, rivers & feed tech', 'Guides Kainji/river ecology & freshwater aquaculture'],
        ['NAFDAC', 'Food/drug hygiene, clean labels & residue checks', 'Approves packaged smoked/frozen packs; bans DDVP sprays!'],
        ['NESREA / State Ministries', 'Environmental water & effluent protection', 'Stops toxic river dumping & industrial oil pollution'],
      ],
    },
    diagram: {
      title: 'Regulatory Governance Ecosystem Around Nigerian Fisheries',
      ascii:
        '       [FAO Global Code of Conduct]  ──►  [FDF National Law & Licences]\n' +
        '                                              │\n' +
        '  ┌──────────────────┬────────────────────────┼────────────────────────┐\n' +
        '  ▼ [NIOMR & NIFFR]  ▼ [Navy/NIMASA Patrols]  ▼ [NAFDAC: Safe Food!]   ▼ [NESREA: Clean Water!]',
      description: 'Institutional map showing science, offshore law enforcement, consumer hygiene, and environmental oversight working together.',
    },
    workedExamples: [
      {
        problem: 'A small dried-fish trader in a rural market secretly sprays diluted **DDVP insecticide (*Sniper*)** over stacked dried catfish to kill blowflies! Identify TWO illegal crimes committed and name the primary Nigerian agencies mandated to arrest/prosecute!',
        steps: [
          '1) **Severe Consumer Poisoning / Food Adulteration**: Organophosphate *DDVP* lingers inside dry fish muscle causing fatal liver, nerve, and kidney poisoning in families—strictly criminal under **NAFDAC Food Safety Regulations**!',
          '2) **Unsafe Chemical Handling / Environmental Hazard**: Violates **NAFDAC** + **NESREA** hazardous chemical laws! Clean safe fly prevention requires **hygienic brining, clean ≤12% kiln drying, and thick airtight PA/PE vacuum packaging**!',
        ],
        answer: 'Criminal food poisoning violating **NAFDAC** and **NESREA** laws; replace dangerous pesticides completely with **clean kiln drying + airtight vacuum packaging**!',
      },
      {
        problem: 'Match each specific scenario to the exact Nigerian fisheries agency:\n• (a) Developing improved *Heteroclarias* broodstock & river cage tech around Kainji Lake.\n• (b) Issuing a commercial license and inspecting TED grids on a Lagos ocean shrimp trawler.',
        steps: [
          '(a) Freshwater inland lake/river research at New Bussa = **NIFFR** (National Institute for Freshwater Fisheries Research)!',
          '(b) Commercial marine trawler licensing & TED inspection = **FDF** (Federal Department of Fisheries & Aquaculture, aided by NIOMR/Navy inspections)!',
        ],
        answer: '(a) **NIFFR (New Bussa)**; (b) **FDF**!',
      },
    ],
    keyPoints: [
      'Nigerian Sea & Inland Fisheries Acts mandate valid licences, minimum stretched mesh sizes, TEDs, and ban poisons/explosives.',
      'The first **5 Nautical Miles** inshore protects artisanal canoe fishers exclusively from industrial steel trawlers.',
      '**FDF** governs licensing/policy; **NIOMR (Lagos)** & **NIFFR (New Bussa)** pioneer research & smoking kiln tech.',
      '**NAFDAC** polices hygienic retail food safety and bans toxic fly-sprays like DDVP on dried fish; **NESREA** guards clean waters.',
      'Zero tolerance against **IUU pirate fishing** preserves sovereign marine fish wealth for Nigeria permanently.',
    ],
    topicSummary:
      'Fisheries regulations and research bodies—FDF, NIOMR, NIFFR, NAFDAC, and NESREA—work together to protect breeding stocks, uphold safe 5-NM coastal zones, drive smoking/feed innovation, and guarantee safe wholesome seafood.',
    practiceQuestions: [
      { question: 'Differentiate NIOMR from NIFFR by exact focus zone and headquarters location.', answer: 'NIOMR (Lagos) researches Marine & Oceanography ecosystems; NIFFR (New Bussa) researches Inland Freshwater rivers, lakes, and freshwater aquaculture.', explanation: 'Both invent vital tech for Nigerian farmers!' },
      { question: 'What does IUU Fishing stand for, and why does it hurt coastal nations badly?', answer: 'Illegal, Unreported, and Unregulated fishing; steals millions of dollars of marine stocks untaxed and wrecks sustainable catch data.', explanation: 'Combated via satellite VMS tracking and Navy patrols.' },
      { question: 'Why MUST market traders NEVER spray insecticides on dried fish to chase beetles away?', answer: 'Toxic chemical residues cannot wash out and cause fatal acute poisoning or cancer in human consumers—strictly illegal under NAFDAC!', explanation: 'Proper ≤12% drying + thick sealed bags stop beetles safely!' },
      { question: 'Which agency grants official retail safety registration for sealed packaged Nigerian smoked catfish?', answer: 'NAFDAC (National Agency for Food and Drug Administration and Control).', explanation: 'Opens formal domestic malls and export trade.' },
      { question: 'Name TWO illegal methods banned under the Inland Fisheries Act.', answer: 'Using chemical poisons (*Gamalin-20* / plant toxins), dynamite/explosives, electro-fishing, or undersized mosquito-net seines.', explanation: 'Every citizen shares duty to report creek poisoning!' },
      { question: 'State the role of the FAO Code of Conduct for Responsible Fisheries.', answer: 'Provides globally agreed voluntary principles guiding nations to balance wild conservation, safe aquaculture, and ethical fair trade.', explanation: 'Shapes Nigeria’s modern fisheries rules.' },
    ],
  },
  {
    id: 'sss-fisheries-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'Third Term',
    order: 24,
    title: 'Setting Up a Backyard Catfish Farm',
    summary: 'Capstone Entrepreneurship Project: Planning a 500–1,000 Fish Urban Tarpaulin / Concrete Unit, Full Start-Up Budget, Monthly Action Calendar, Water Routine & WAEC/NECO Synthesis.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Congratulations on mastering every biological, technical, and economic pillar of Fisheries! Now let us tie everything together into one real, launch-ready **Backyard Urban Catfish Enterprise (`500` to `1,000` Fish Start-Up)**! From choosing a portable **tarpaulin vat** on a clean shaded yard, budgeting working feed cash realistically upfront, nursing 12 g juveniles across a **20-week calendar**, to harvesting and selling **₦2.2M+** profitably—here is your complete launch blueprint!',
    definitions: [
      { term: 'Starter Minimum Viable Unit (MVU)', meaning: 'Sensible first-cycle beginner setup—typically **ONE or TWO 500-fish Tarpaulin Vats** (`~8–10 m³` water each)—big enough to earn solid profit yet small enough to prevent rookie mega-bankruptcy!' },
      { term: 'Full-Cycle Working Capital Buffer', meaning: 'Ring-fenced cash kept securely upfront covering **100% of Fingerlings + 5 Months of Feed + Water/Misc** *before* stocking Day 1 so fish never starve mid-cycle!' },
      { term: 'Integrated Backyard Synergy (Aquaponics / Vegetable Bed)', meaning: 'Pumping nutrient-rich nitrogen/phosphorus pond wastewater straight onto lush backyard **Ugu, Spinach, or Tomato beds**—giving free organic garden crops while cleaning discharge drains!' },
      { term: 'Cycle Milestones (Week 1 → Week 20)', meaning: 'Structured calendar coordinating Arrival Acclimatization → Week 4/8 Sorting → Month-3 Finisher Transition → Week-18 Buyer Lock → Week-20 Purged Harvest!' },
      { term: 'Re-Investment Compounding Strategy', meaning: 'Rolling 60%–70% of Cycle #1 Net Profit directly into adding Tank #3 or a small NIOMR smoking cabinet in Cycle #2!' },
    ],
    formulas: [
      { label: 'Complete 1,000-Fish Feed Budget Estimator', expression: 'Expected Harvest Weight (~950 kg)  ×  Target FCR (1.2)   =   ~1,140 kg Total Feed Needed (~76 bags of 15 kg)!', notes: 'Budgeting **75–80 feed bags** cleanly right on Day 1 stops nasty Month-4 financial surprises permanently!' },
      { label: 'Water Drainage Conservation Integration', expression: 'Tank Siphon Sludge + Nutrient Water  ──►  Garden Crop Furrows (Ugu/Maize)  =  Zero Pollution + Free Vegetables!', notes: 'Zero foul stink flowing into public street gutters—turns urban fish waste into crisp side income!' },
    ],
    sections: [
      {
        heading: 'Phase-by-Phase Blueprint: Launching a 1,000-Fish Tarpaulin Farm Safely',
        paragraphs: [
          'Follow five crisp launch phases cleanly: **(1) Yard Prep & Tank Setup (Week −1)**: Pick a level drained spot away from loud traffic, spread smooth sand + felt underlayment, assemble **two 3 m × 4 m × 1.2 m UV tarpaulin tanks** (`~11–12 m³` active water each), rig tight overhead **shade netting**, test borehole flow & pH (`6.8–7.8`), and flush tanks clean! **(2) Verified Seed Purchase (Week 1)**: Source **1,050 uniform healthy 10–15 g juveniles** (*buying two tanks lets you split fast Shooters cleanly into Tank B at Week 4!*), acclimatize bags calmly 30 minutes at dawn, and feed lightly Day 2!',
          '**(3) Disciplined Feeding & Water Routine (Weeks 2–16)**: Feed **2–3 times daily** by visual surface observation, measure bi-weekly **ABW**, siphon dirty bottom sludge every **2–3 days** before topping up splashed fresh borehole water (piping dirty nutrient water onto backyard **ugu & pawpaw**!), and swap neatly from `2 mm → 3 mm → 4 mm → 6 mm` pellets; **(4) Market Lock & Clean Harvest (Weeks 17–20)**: Contact pepper-soup lounges and WhatsApp buyers 3 weeks early, starve 36h, sort and sell plump `1.0+ kg` table beauties live at premium rates—while smoking sleek `600 g` leftovers cleanly!',
        ],
      },
      {
        heading: 'Avoid the Five Deadliest Beginner Catfish Pitfalls',
        paragraphs: [
          'Every failed backyard start-up falls into one of five preventable traps: **(1) Under-budgeting Feed** (stocking 2,000 babies with money for only 600!); **(2) Buying Cheap Stunted Runts** from shady roadside hawkers; **(3) Skipping Sorting/Grading** until 400 cannibals eat 300 brothers; **(4) Neglecting Tank Water Flushes** until toxic ammonia turns gills blood-red; and **(5) Draining Ponds Before Finding Buyers!** Avoid those five errors cleanly, keep crisp records from Day 1, and watch aquaculture compound steadily into a resilient Nigerian enterprise!',
        ],
      },
    ],
    typesList: [
      { name: 'Solo 500-Fish Starter Tank', description: 'Single `~8 m³` portable vat needing modest capital—perfect learning sandbox for students & first-timers.', example: 'Uses ~38 bags of 15 kg feed to yield ~470 kg plump table catfish in 20 weeks!' },
      { name: 'Twin-Vat 1,000-Fish Farm (Recommended!)', description: 'Two parallel `10 m³` vats allowing stress-free Week-4 **Shooter vs Small** split from Day 1!', example: 'Separating fast & slow cohorts boosts uniform harvest weight noticeably above 95% survival!' },
      { name: 'Integrated Fish + Ugu/Tomato Backyard', description: 'Directing siphoned ammonia/nitrate drain water onto raised leafy vegetable beds.', example: 'Eliminates street gutter smell while adding weekly vegetable sales alongside main harvests!' },
    ],
    characteristics: [
      'Two medium tanks ALWAYS beat one giant single tank because Week-4 sorting needs an empty/split destination!',
      'Keep water depth calmly around **0.9–1.0 m** with **30 cm freeboard** plus covered top bird/jump netting.',
      'Pre-calculate full **~75–80 bags feed budget** inside ring-fenced savings before paying for a single juvenile.',
      'Track **Survival %, Total kg Feed, ABW, and Net Profit** to grade your personal skill accurately at Week 20!',
    ],
    advantages: [
      'Starts inside a small 6 m × 8 m backyard corner without buying distant multi-million-Naira hectares!',
      'Produces complete animal protein, garden organic fertilizer, and fast 5-month working-capital turnover.',
      'Scalable modular design lets successful farmers reinvest profits cleanly into smoking kilns or tanks #3–#6!',
    ],
    disadvantages: [
      'Requires disciplined morning/evening caretaker presence—neglecting water flushes for 5 days crashes tanks rapidly!',
      'Relies heavily on steady borehole pumping electricity/fuel unless paired with elevated solar storage tanks.',
      'Urban neighbourhood drainage laws require routing wastewater neatly into soakaways or garden beds—NEVER streets!',
    ],
    table: {
      title: '20-Week Action Calendar: Backyard 1,000-Fish Catfish Farm',
      headers: ['Timeline', 'Core Biological / Engineering Task', 'Feed Pellet & Focus'],
      rows: [
        ['Week −1', 'Assemble sand base + 2 shaded tarpaulin tanks; test borehole pH & flush', 'Verify zero leaks + shade + garden drain!'],
        ['Week 1', 'Stock 1,050 uniform 12g juveniles (525/tank) at dawn; 30m bag acclimatize', 'Hold 24h calm; start 2.0 mm gently!'],
        ['Weeks 4–8', 'Grade **Shooters into Tank A, Medium/Small into Tank B**; test ABW/FCR', 'Step smoothly 2.0 mm → 3.0 mm → 4.0 mm'],
        ['Weeks 9–16', '2–3 day bottom sludge siphon + splashed top-up; guard night theft/jumps', '4.5 mm → 6.0 mm (optional finisher save)'],
        ['Weeks 17–20', 'Confirm buyers + ice/drums; purge 36h; harvest, weigh, profit review!', 'Log FCR, ROI %, reinvest net profit!'],
      ],
    },
    diagram: {
      title: 'Integrated Backyard Twin-Tank Layout (Zero-Waste Nutrient Loop)',
      ascii:
        '  [Overhead Solar/Borehole Water] ──► [Tank A: Shooters] & [Tank B: Regulars] (Shaded!)\n' +
        '                                                │\n' +
        '                                       (Daily Bottom Siphon)\n' +
        '                                                ▼\n' +
        '                     [Raised Ugu / Tomato / Vegetable Garden Beds — Zero Gutter Stink!]',
      description: 'Backyard layout unifying two sortable shaded tarpaulin vats with organic vegetable garden wastewater recycling.',
    },
    workedExamples: [
      {
        problem: 'Tunde plans a **1,000-fish backyard setup** with **₦2,200,000 total cash**. Setup (2 tarpaulin tanks + pipes + nets + plumbing) costs **₦520,000**. One 15 kg feed bag averages **₦21,000**, juveniles cost **₦75,000**, and water/misc run **₦120,000**. Calculate how many **15 kg feed bags** his leftover working capital actually buys—and can he safely feed all **1,000 fish** (needing ~76 bags) to 1 kg harvest?',
        steps: [
          'Total Remaining Working Cash after Setup = `₦2,200,000 − ₦520,000` = **₦1,680,000**.',
          'Subtract Juveniles + Misc (`₦75,000 + ₦120,000 = ₦195,000`): Cash left specifically for Feed = `₦1,680,000 − ₦195,000` = **₦1,485,000**.',
          'Bags Affordable = `₦1,485,000 ÷ ₦21,000` ≈ **70.7 bags (70 bags)**!',
          'Check: `70 bags` (`1,050 kg` feed) safely finishes roughly **`1,050 ÷ 1.2 = 875 kg`** live harvest (`~875–900` fish)—whereas stocking 1,000 risks a slight 6-bag shortfall unless Tunde starts safely with **850–900 fish** OR trims setup cost slightly!',
        ],
        answer: 'Cash buys **70 feed bags** (`1,050 kg` feed); adjusting Day-1 stock cleanly down to **850–900 juveniles** guarantees 100% full-bellied plump harvest with zero Month-5 cash crunch!',
      },
      {
        problem: 'Synthesize ALL 3 terms of Fisheries: State the exact **4 sequential links** uniting Site/Pond Prep, Feeding/Water, Processing, and Records into one bulletproof agribusiness!',
        steps: [
          '1) **Clean Habitat & Quality Seed**: Leak-free cured tank/pond + healthy uniform acclimatized juveniles.',
          '2) **Water-Guided Nutrition & Sorting**: Clean oxygen-rich water + observed point-feeding + Week-4 shooter grading + zero-drug biosecurity.',
          '3) **Smart Harvest & Value Addition**: 36-hour purge + cool harvest + size-graded live/NIOMR-smoked vacuum packs.',
          '4) **Crisp Agribusiness Accounting**: Daily logs, honest depreciation, Break-Even pricing, and disciplined profit reinvestment!',
        ],
        answer: '**(1) Habitat + Clean Seed → (2) Water-First Feeding + Grading → (3) Purged Value-Added Harvest → (4) Honest Break-Even Reinvestment**!',
      },
    ],
    keyPoints: [
      'Start smart with a **Twin-Tank Setup** (`500–1,000 fish`) so Week-4 Shooter grading has a clean ready destination!',
      'Secure **100% of Working Capital (Seed + ~75–80 bags Feed/1,000 fish)** BEFORE stocking a single juvenile.',
      'Install overhead **50% sun-shade**, anti-jump netting, and pipe dirty siphoned water neatly onto backyard vegetables.',
      'Avoid the 5 fatal traps: under-funded feed, stunted runts, zero grading, skipped flushes, and blind un-marketed draining.',
      'Synthesize full cycle mastery: **Water Care + FCR Control + Clean Biosecurity + Size-Graded Sales + Crisp Financial Records**!',
    ],
    topicSummary:
      'Launching a backyard catfish farm brings the entire Fisheries curriculum to life—turning careful planning, working-capital discipline, clean water/feeding routines, smart grading, and value-added marketing into sustainable Nigerian profit.',
    practiceQuestions: [
      { question: 'Why is starting with TWO medium 500-fish tanks vastly smarter than buying ONE big 1,000-fish tank?', answer: 'Two tanks allow separating aggressive fast-growing **Shooters** cleanly at Week 4 so timid fish grow equally fast without cannibalism.', explanation: 'Raises overall harvest tonnage dramatically!' },
      { question: 'Calculate total dry feed (kg and 15-kg bags) needed to grow 500 catfish cleanly to 500 kg live harvest at FCR = 1.2.', answer: '600 kg total feed (40 bags of 15 kg).', explanation: '500 × 1.2 = 600 kg ÷ 15 = 40 bags.' },
      { question: 'Give ONE eco-friendly zero-smell way to dispose of nitrogen-rich siphoned tarpaulin tank water in cities.', answer: 'Channel wastewater directly onto backyard vegetable beds (*ugu*, okra, spinach, pawpaw)—acting as free liquid organic fertilizer instead of flooding street drains!', explanation: 'Protects neighbours and boosts household food!' },
      { question: 'Name FIVE fatal mistakes responsible for most beginner backyard catfish failures.', answer: 'Running out of feed money mid-cycle, buying cheap stunted runts, skipping Week-4 sorting, neglecting tank flushes, and harvesting without pre-confirmed buyers.', explanation: 'Every single one is 100% preventable!' },
      { question: 'Why cover portable backyard tarpaulin vats with top netting and partial shade cloth?', answer: 'Shade cloth stops afternoon heat from scorching water past 33°C, while netting blocks night-jumping catfish and swooping fish-eating birds!', explanation: 'Saves both oxygen and survival counts!' },
      { question: 'What should a wise young aquaculturist do with Cycle #1 Net Profit before buying luxuries?', answer: 'Verify full accounts cleanly, pay yourself a fair modest salary, and reinvest 60%–70% into Tank #3 or a NIOMR smoking kiln to double future output!', explanation: 'Compounding discipline builds enduring wealth!' },
    ],
  },
];
