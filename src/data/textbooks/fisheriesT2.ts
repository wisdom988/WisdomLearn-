import type { ExtraSubjectTopic } from '../../types';

export const FISHERIES_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-fisheries-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'Second Term',
    order: 9,
    title: 'Water Quality & Fish Feeding',
    summary: 'Linking Environment to Appetite & Digestion: Morning vs Afternoon Water Checks, Feeding Response Monitoring, Bio-Filtration & Avoiding Overfeeding Waste.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Throwing expensive ₦35,000 floating feed into stagnant toxic water is just like serving fried chicken inside a smoke-filled room—fish choke, spit pellets back out, and uneaten oil rots into deadly ammonia overnight! Mastering **how Water Quality governs Fish Feeding** turns expensive feed bills into blazing rapid muscle gain.',
    definitions: [
      { term: 'Feeding Rate (% Body Weight)', meaning: 'Percentage of total pond fish biomass fed daily—falling smoothly from **8%–10%** for tiny fry down to **1.5%–3%** for big grow-out catfish!' },
      { term: 'Water-Temperature Metabolism Law', meaning: 'Since fish are cold-blooded, optimal appetite occurs at **27°C–30°C**; chilly rain drops (< 22°C) or scorching shallow heatwaves (> 33°C) slash digestion sharply!' },
      { term: 'Point Feeding Response', meaning: 'Observing surface boiling splashes for **10–15 minutes** at one fixed pond corner to confirm vigorous hunger before tossing extra feed scoops.' },
      { term: 'Dissolved Oxygen Digestion Debt', meaning: 'Digestion and protein assimilation consume extra oxygen (**Specific Dynamic Action**), demanding strong aeration around peak afternoon feeding!' },
      { term: 'Siphoning & Partial Flush', meaning: 'Draining settled faeces and uneaten sludge gently from bottom pond sumps BEFORE refilling fresh splashed water.' },
    ],
    formulas: [
      { label: 'Daily Feed Allowance Formula', expression: 'Daily Feed (kg)  =  Total Fish Biomass (kg)  ×  Feeding Rate (%)', notes: 'Wait: Always compute `Total Biomass = Surviving Fish Count × Average Fish Weight (kg)`!' },
      { label: 'Safe Temperature-DO Feeding Threshold', expression: 'Feed Full Ration ONLY when:  DO ≥ 4.0 mg/L  AND  Water Temp = 25°C–31°C  AND  pH = 6.5–8.5!', notes: 'Skip or halve feeds immediately on cold overcast rainy mornings or whenever DO drops low!' },
    ],
    sections: [
      {
        heading: 'How Oxygen, Ammonia & Temperature Control Every Pellet Swallowed',
        paragraphs: [
          'Never feed strictly on blind clock schedules without testing water behaviour first! At **6:00 AM**, dissolved oxygen often sits near its daily minimum—tossing heavy high-protein feed right when fish already gasp gently accelerates gill suffocation! Instead, allow sunlight to warm and oxygenate ponds toward **8:00–9:00 AM**, feed smoothly at one windy sunlit corner (**Point Feeding**), and split heavy juvenile rations into **2–4 spaced daily meals** so delicate tiny stomachs digest efficiently without wasting pellets onto the bottom.',
        ],
      },
      {
        heading: 'Recognizing Warning Appetite Drops & Recovering Water Cleanliness',
        paragraphs: [
          'A sudden drop in aggressive surface feeding ("boil") is the #1 earliest alarm bell in commercial fish farming—appearing **24–48 hours BEFORE dead fish float!** Instead of dumping random antibiotics immediately, check **Water pH**, **Ammonia (`NH₃`)**, **Nitrite**, and bottom foul odour first! Immediately **pause feeding for 24 hours**, siphon grey-black bottom sludge, splash clean fresh water (`30%–50%` exchange), and resume gently with lighter floating pellets once eager splashing returns.',
        ],
      },
    ],
    typesList: [
      { name: 'Demand / Observation Point Feeding', description: 'Tossing feed slowly in handfuls ONLY as fast as fish eat aggressively inside 15 minutes.', example: 'Stops expensive excess floating pellets drifting into mossy corners!' },
      { name: 'Scheduled Biomass Rationing', description: 'Calculating exact kilogram allowances from bi-weekly weight sampling and survival counts.', example: 'Feeding 3.0% of 400 kg catfish biomass = 12 kg spread across two crisp meals.' },
      { name: 'Starve-and-Flush Detox Protocol', description: 'Zero feeding for 24–48h paired with bottom drain flushing during ammonia or low-DO stress.', example: 'Rescues overcrowded urban tarpaulin tanks effortlessly without buying expensive drugs!' },
    ],
    characteristics: [
      'Floating pellets stay visible on water—letting attentive farmers spot weak appetite instantly!',
      'NEVER leave uneaten pellets floating longer than 20 minutes; scoop leftover hulls out cleanly.',
      'Warm afternoon feedings digest fastest when DO is highest (9 AM and 4 PM ideal daily windows!).',
      'Always keep clean dry scoop-cups and avoid scattering pellets over muddy grass margins.',
    ],
    advantages: [
      'Slashes Feed Conversion Ratio (FCR) noticeably by feeding ONLY when water chemistry maximizes digestion.',
      'Protects ponds against rotting ammonia spikes and foul black hydrogen sulphide sludge.',
      'Turns daily feeding time into free live health-check supervision.',
    ],
    disadvantages: [
      'Splitting juvenile meals 3–4 times daily demands reliable disciplined farm attendants.',
      'Blindly following rigid printed chart quantities without adjusting for sudden cold storms causes wasteful overfeeding.',
      'Neglecting bottom drain flushes during heavy grow-out feeding turns concrete tanks toxic within 4 days.',
    ],
    table: {
      title: 'Water Quality vs. Feeding Decision Matrix',
      headers: ['Observed Water / Fish Sign', 'Likely Underlying Cause', 'Smart Feeding Action'],
      rows: [
        ['DO ≥ 5 mg/L, 28°C, lively splash', 'Healthy ideal balance', 'Feed 100% scheduled daily ration smoothly'],
        ['Dawn gasping, cloudy sky, DO < 3', 'Overnight algae DO deficit', 'SKIP morning meal; aerate/flush first!'],
        ['Cold rain (< 22°C), sluggish movement', 'Chilled slow cold-blooded gut', 'Cut ration by 50% until sun warms water'],
        ['Foul bottom smell, swollen red gills', 'Toxic Ammonia / Nitrite spike', 'STOP feed 24–48h; siphon sludge + 50% change!'],
      ],
    },
    diagram: {
      title: 'Vicious Cycle of Overfeeding vs. Clean Controlled Feeding',
      ascii:
        '  [Too Much Feed] ─► [Uneaten Pellets Sink & Rot] ─► [Ammonia ↑ & O₂ ↓] ─► [Fish Refuse Food & Die!]\n\n' +
        '  [Clean Point Feed] ─► [Eaten in 10-15 Min] ─► [Water Stays Clear] ─► [Fast Growth & Low FCR!]',
      description: 'Contrast showing how unconsumed pellets trigger ammonia poisoning whereas timed point-feeding preserves water clarity.',
    },
    workedExamples: [
      {
        problem: 'A tank holds **1,200 catfish** averaging **250 g (`0.25 kg`) each** fed at **3.0% body weight/day**. Calculate total daily feed weight and split cleanly into **morning (40%)** and **evening (60%)** meals.',
        steps: [
          'Total Fish Biomass = `1,200 × 0.25 kg` = **300 kg**.',
          'Total Daily Feed = `300 kg × 3.0%` = `300 × 0.03` = **9.0 kg/day**.',
          'Morning Meal (40%) = `9.0 × 0.40` = **3.6 kg** (after morning sunshine raises DO!).',
          'Evening Meal (60%) = `9.0 × 0.60` = **5.4 kg** (around 4:30–5:00 PM!).',
        ],
        answer: '**Total Daily Feed = 9.0 kg** (**3.6 kg Morning + 5.4 kg Afternoon**).',
      },
      {
        problem: 'On Day 45, cold harmattan winds drop pond temperature to **19°C** and catfish nibble lazily at only half their meal. Should the farmhand dump the remaining 4 kg anyway so they "catch up later"?',
        steps: [
          '**NO!** At **19°C**, a catfish’s cold-blooded enzymes slow drastically; forced excess pellets sink uneaten or pass half-digested, poisoning water with toxic ammonia while wasting expensive feed!',
          'Cut ration immediately to **25%–40%** during chilly weather and restore full meals once afternoon sun returns pond water to **26°C–29°C**.',
        ],
        answer: '**NO—do not dump extra feed!** Skim uneaten pellets and reduce ration until temperatures return cleanly to 26°C–30°C.',
      },
    ],
    keyPoints: [
      'Water quality and appetite are inseparable: never feed stressed, oxygen-starved, or ammonia-burned fish.',
      'Calculate biomass regularly (`Count × Avg Weight`) and scale % feeding downward gently from 8% (fry) to 2% (adults).',
      'Watch surface feeding response for 10–15 minutes at one fixed spot—stop tossing the second frenzy slows!',
      'Flush bottom sludge before adding fresh splashed water so clean inflows do not stir toxic mud clouds.',
      'Skip or halve feeds immediately during heavy cold rains or early dawn oxygen troughs.',
    ],
    topicSummary:
      'Disciplined aquaculture feeding links clean oxygen-rich water directly to timely observation-based rationing, cutting waste ammonia while squeezing maximum growth out of every feed bag.',
    practiceQuestions: [
      { question: 'Why should heavy morning feeding wait until after sunrise clears dawn oxygen lows?', answer: 'Because digestion increases fish oxygen consumption while morning sunlight restarts algal O₂ production.', explanation: 'Feeding at 5:30 AM risks suffocation in dense ponds!' },
      { question: 'Calculate daily feed (kg) for 2,000 catfish averaging 400 g (`0.4 kg`) fed at 2.5% body weight.', answer: '20.0 kg/day.', explanation: 'Biomass = 2,000 × 0.4 = 800 kg; 800 × 0.025 = 20 kg.' },
      { question: 'What is Point Feeding and why is it better than scattering pellets everywhere around pond edges?', answer: 'Feeding slowly at one designated spot so farmers clearly monitor eating speed and stop before pellets drift uneaten into weeds.', explanation: 'Saves 10–15% wasted feed!' },
      { question: 'Give TWO reasons fish suddenly lose appetite besides infectious germs.', answer: 'Sharp ammonia/nitrite buildup, low dissolved oxygen (< 3.5 mg/L), or chilly weather (< 22°C).', explanation: 'Always test water chemistry BEFORE rushing to dose antibiotics!' },
      { question: 'Why do floating pellets help water management far better than sinking dust meals?', answer: 'Floating pellets let farmers watch exact consumption visually and prevent un-eaten chunks rotting invisibly on pond bottoms.', explanation: 'Stops silent bottom ammonia spikes!' },
      { question: 'What should a caretaker do immediately if pellets remain floating untouched after 20 minutes?', answer: 'Scoop leftovers out with a fine hand net, stop feeding for the rest of the day, and inspect water DO, pH, and ammonia.', explanation: 'Early intervention prevents mass die-offs!' },
    ],
  },
  {
    id: 'sss-fisheries-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'Second Term',
    order: 10,
    title: 'Pond Types: Earthen, Concrete & Tarpaulin',
    summary: 'Deep Comparative Design & Cost-Benefit Analysis: Choosing, Siting, Plumping & Managing Earthen, Concrete Block, Fibreglass, Tarpaulin & Cage Culture Units.',
    readMinutes: 15,
    notes: [],
    introduction:
      'A rural fish farmer in Benue excavating two clay ponds on river valley soil faces a totally different investment plan from an urban graduate setting up three collapsible tarpaulin vats on an Abuja concrete backyard! Comparing **Earthen, Concrete, Tarpaulin, Fibreglass, and Floating Cage Ponds** lets every entrepreneur match capital, water volume, and harvest targets smartly.',
    definitions: [
      { term: 'Static / Stagnant Pond', meaning: 'Low-exchange earthen pond relying primarily on rich natural plankton blooms and gentle rainwater/top-ups to support moderate fish densities.' },
      { term: 'Flow-Through Concrete Tank', meaning: 'Masonry holding tank fed with steady fresh oxygenated inflow and bottom sludge outlet allowing **5–10× higher stocking density** per cubic metre!' },
      { term: 'Collapsible Tarpaulin Pond', meaning: 'Portable galvanized-pipe or bamboo frame supporting heavy UV-treated PVC/HDPE waterproof liner—ideal for urban renters and start-up farms.' },
      { term: 'Floating Net Cage Aquaculture', meaning: 'Anchored mesh enclosure suspended inside open clean lakes, dams, or calm lagoon currents giving continuous natural water flush with zero land purchase!' },
      { term: 'Recirculating Aquaculture System (RAS)', meaning: 'Indoor high-tech fibreglass tanks continuously pumping dirty water through **mechanical drum filters**, **biological ammonia beds**, and **UV sterilizers** reusing **95%+ water**!' },
    ],
    formulas: [
      { label: 'Concrete vs. Earthen Harvest Productivity', expression: 'Static Earthen ≈ 5–15 kg fish / m²   vs.   Flow-Through Concrete/Tarpaulin ≈ 40–100+ kg / m³!', notes: 'Higher stocking density demands stricter daily water flushing and 100% nutritionally complete pellets!' },
      { label: 'Starter Tank Cost Efficiency Metric', expression: 'Capital Cost per m³ Held  =  Total Tank Construction Cost (₦)  ÷  Water Volume (m³)', notes: 'Tarpaulin offers the **lowest urban upfront capital/m³**, whereas earthen wins on **large multi-hectare acreage**!' },
    ],
    sections: [
      {
        heading: 'Comparing Structural Lifespan, Maintenance & Disease Control Across Pond Types',
        paragraphs: [
          'Each holding structure hides trade-offs: **Earthen Ponds** last decades when maintained properly and soften feed costs through rich natural green plankton and worms—yet mud harbours **parasite cysts, burrowing frogs/snakes, and uneven bottom trenches** requiring annual liming and draining! **Concrete Block Ponds** give tidy geometric control, clear visibility, rapid draining, and 15–25 year lifespan—yet suffer catastrophic hairline leaks if built lazily on clay heave without steel reinforcement or crack-sealing epoxy.',
          '**Tarpaulin Vats** install cleanly in 2 hours anywhere flat and move house effortlessly if a landlord hikes rent—just beware sharp gravel beneath floor liners, stray rodent teeth, and cheap non-UV black nylon peeling within 18 months (**insist on genuine ≥ 750–1,000 gsm reinforced UV-stabilized PVC tarpaulin!**).',
        ],
      },
      {
        heading: 'Cage Culture & Intensive RAS Innovations Across Nigeria',
        paragraphs: [
          'Farmers near calm deep lakes (like **Shiroro, Kainji, or clean Badagry lagoons**) skip digging ponds entirely with **Floating Net Cages**: drum-floated nylon cages let natural lake currents wash waste cleanly away and bring free oxygen 24 hours daily—though farmers MUST anchor safely away from barge traffic, clean fouling algae off meshes weekly, and guard against storm waves or net-tearing crocodiles!',
          'Meanwhile, high-density **RAS Fibreglass setups** save scarce borehole water completely in mega-cities while pushing rapid uninterrupted 12-month growth—yet require 24/7 uninterrupted solar/inverter pumps because power blackouts kill dense tank stocks inside 30–60 minutes!',
        ],
      },
    ],
    typesList: [
      { name: 'Earthen Pond System', description: 'Low-cost broad natural clay ecosystem suited to semi-intensive polyculture (Tilapia + Catfish).', example: '1,000 m² rural clay pond harvesting 3–5 tonnes per cycle with lower pellet dependency.' },
      { name: 'Urban Concrete / Tarpaulin System', description: 'Intensive manageable backyard/industrial tanks allowing sorted grading and clean harvest.', example: 'Four 3m × 4m tarpaulin tanks producing 2,000 table catfish every 5 months!' },
      { name: 'Lake Cage / Intensive RAS', description: 'High-output flowing water systems replacing earth excavation with natural lake drift or engineered biofilters.', example: 'Floating tilapia net cages anchored in clean deep reservoir bays.' },
    ],
    characteristics: [
      'Higher water exchange capability always permits denser safe stocking without suffocation.',
      'UV-stabilized 800–1,000 gsm tarpaulin lasts 4–6+ years; cheap light tarps tear within 12–18 months.',
      'Always lay smooth dry river sand + old carpet underlayment under tarpaulin liners so stones never puncture.',
      'Concrete corners rounded slightly ("coved") stop foul dirt accumulating in square dead spots!',
    ],
    advantages: [
      'Matching pond type to land tenure stops tenants sinking non-recoverable concrete onto rented plots!',
      'Tarpaulin and fibreglass allow fast expansion one module at a time as reinvestments grow.',
      'Earthen ponds provide natural cooling shade and living insects/worms that slash juvenile feed costs.',
    ],
    disadvantages: [
      'Tarpaulin & fibreglass overheat quickly under blazing unshaded roofs unless covered lightly by 50% shade-netting.',
      'Floating lake cages sit completely vulnerable to wild river floods, water-hyacinth drift, or boat collisions.',
      'RAS electric filter breakdowns suffocate crammed dense tanks astonishingly rapidly without backup batteries!',
    ],
    table: {
      title: 'Side-by-Side Investor Selection Guide for Nigerian Aquaculturists',
      headers: ['Criteria', 'Earthen Pond', 'Concrete Tank', 'Tarpaulin Vat', 'Floating Lake Cage'],
      rows: [
        ['Best Land / Tenure', 'Owned clay valley land', 'Owned urban/farm compound', 'Rented / Urban backyard', 'Clean deep lake / calm lagoon'],
        ['Expected Lifespan', '20+ yrs (with maintenance)', '15–25 yrs (reinforced)', '4–6 yrs (heavy UV liner)', '3–5 yrs (frame/mesh net)'],
        ['Portability', 'Permanent', 'Permanent', '100% Relocatable!', 'Towable along lake!'],
        ['Feed Reliance', 'Semi-intensive (Plankton helps!)', '100% Commercial Pellets', '100% Commercial Pellets', '100% Floating Pellets'],
      ],
    },
    diagram: {
      title: 'Urban Tarpaulin Cushioning & Floating Lake Cage Cross-Section',
      ascii:
        '  PORTABLE TARPAULIN BASE                 FLOATING LAKE CAGE\n' +
        '  │▓▓▓ Heavy UV Tarpaulin ▓▓▓│            [Drum Float]═══[Walkway]═══[Drum Float]\n' +
        '  ├──────────────────────────┤            ~~~~~~~~~│  Submerged Mesh Bag  │~~~~~~~~~\n' +
        '  │ Smooth River Sand + Felt │            Natural Current ──► (Oxygen In / Waste Out!)\n' +
        '  ════════════════════════════            [Heavy Concrete Anchors on Lakebed]',
      description: 'Protective floor layering for collapsible tarpaulin tanks alongside current-flushed floating lake cages.',
    },
    workedExamples: [
      {
        problem: 'Chidi rents a 3-bedroom duplex in Enugu for 2 years and wants to raise **1,000 catfish** cleanly on his paved interlock compound. Should he build **Concrete Block Tanks** or **Tarpaulin Ponds**? Defend three reasons!',
        steps: [
          'Pick **Tarpaulin Ponds (2 × 500-fish mobile vats)** cleanly over concrete!',
          'Reason 1 (**Portability**): When his 2-year tenancy ends, he unscrews galvanized pipes and packs his entire farm cleanly to his new compound!',
          'Reason 2 (**Zero Concrete Damage / Curing**): No breaking rented interlock tiles or losing 14 days flushing alkaline cement!',
          'Reason 3 (**Lower Entry Capital**): Saves 40%–60% upfront masonry outlay—leaving vital working capital free to buy quality floating pellets!',
        ],
        answer: 'Choose **Collapsible Tarpaulin Vats**—portable on rented land, zero concrete damage/curing delay, and saves working capital for feed!',
      },
      {
        problem: 'Why do unshaded shallow **tarpaulin tanks** on dark asphalt driveways turn sluggish at 2:00 PM in Sokoto or Enugu dry season?',
        steps: [
          'Dark/thin tarp walls absorb blazing sun, spiking shallow static water past **34°C–37°C**—plummeting dissolved oxygen while scorching catfish stress levels!',
          'Erecting cheap **overhead shade netting / palm-frond thatch roof** + keeping water depth ≥ **1.0 m** holds midday water calmly at 27°C–29°C.',
        ],
        answer: 'Extreme midday solar heating past 34°C crashes DO; add **overhead shade netting** and keep depth ≥ 1.0 m!',
      },
    ],
    keyPoints: [
      'Pick **Earthen Ponds** on owned clay valley land; **Concrete Tanks** on owned intensive farms; **Tarpaulin Vats** on rented urban spaces!',
      'Always cushion tarpaulin bottoms smoothly with river sand or old carpet to stop sharp stone punctures.',
      'Floating Lake Cages eliminate land cost and utilize free lake oxygen currents yet risk hyacinth/flood storms.',
      'RAS biofilter tanks save 95% borehole water yet demand fail-safe 24/7 power + alarm systems.',
      'Every non-earthen tank requires 100% nutritionally balanced complete feeds because natural pond plankton is minimal.',
    ],
    topicSummary:
      'Selecting the optimal pond type—earthen, concrete, tarpaulin, cage, or RAS—aligns upfront capital, land ownership, water volume, and harvest ease cleanly with every Nigerian farmer’s goals.',
    practiceQuestions: [
      { question: 'Why is a Tarpaulin Vat smarter than Concrete Blocks for a young graduate farming on rented property?', answer: 'It requires no digging/masonry damage, installs in hours, costs far less upfront, and packs neatly to move if the landlord reclaims the yard.', explanation: 'Protects capital cleanly!' },
      { question: 'What exact structural error causes plastered concrete fish blocks to crack and leak badly within 6 months?', answer: 'Skipping iron-reinforced floor slabs and pouring hollow blocks unfilled without waterproof interior mortar plastering.', explanation: 'Water pressure pushes outward fiercely on bottom seams!' },
      { question: 'State TWO big advantages of Floating Cage Aquaculture in dams or lagoons.', answer: 'Zero land purchase/excavation cost AND continuous natural lake current flushing away waste while bringing fresh oxygen!', explanation: 'Ideal for youth cooperatives near large reservoirs!' },
      { question: 'Why must concrete tank corners often be curved slightly ("coved") during plastering?', answer: 'Curved corners stop decaying sludge pockets settling dead and help circular water flow push dirt smoothly toward the center drain!', explanation: 'Makes daily flushing quick and hygienic.' },
      { question: 'Give ONE critical management duty unique to Floating Net Cages.', answer: 'Scrubbing clinging algae/barnacles off cage meshes regularly so water and oxygen flow unobstructed through the bag.', explanation: 'Clogged biofouled nets suffocate crammed fish swiftly!' },
      { question: 'Why do RAS systems suffer high risk during Nigerian grid power failures compared to static earthen ponds?', answer: 'High fish density inside tiny RAS tanks depletes oxygen within minutes the instant circulation pumps stop without inverter/generator backup!', explanation: 'Always wire automatic alarms and backup generators!' },
    ],
  },
  {
    id: 'sss-fisheries-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'Second Term',
    order: 11,
    title: 'Pond Construction, Liming & Fertilizing',
    summary: 'Preparing Ponds Before Stocking: Drying & Cracking Mud, Agricultural vs Quicklime Dosing Rates, Organic Manure vs NPK Fertilizing & Growing Safe Zooplankton Blooms.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Filling a newly dug or harvested earthen pond directly with fingerlings WITHOUT **Drying, Liming, and Fertilizing** is like planting maize straight into choked acidic concrete! Proper **Pond Preparation** wipes out hiding predatory beetle larvae and leeches, neutralizes acidic clay bottoms, and cooks a lush emerald **Plankton Soup** waiting eagerly for hungry young fish!',
    definitions: [
      { term: 'Pond Drying / Sun-Baking', meaning: 'Draining earthen pond bottoms bone-dry for **7–14 days** until mud cracks slightly—killing hiding frogs, fish-eating water scorpions, and anaerobic bacteria via solar UV!' },
      { term: 'Pond Liming', meaning: 'Broadcasting calcium compounds (**Agricultural Lime `CaCO₃`** or **Hydrated/Quicklime**) evenly onto wet/dry pond bottoms to boost low pH, disinfect parasites, and unlock locked phosphorus!' },
      { term: 'Organic Fertilization (Manuring)', meaning: 'Applying clean cured **poultry droppings, cow dung, or pig manure** (via floating sacks or slurry) to fuel natural bacteria → zooplankton → fry growth cheaply.' },
      { term: 'Inorganic Fertilization (NPK / Urea / SSP)', meaning: 'Applying clean mineral **Nitrogen & Phosphorus** fertilizers cleanly to stimulate rapid predictable phytoplankton green blooms without muddy oxygen-rotting straw!' },
      { term: 'Wait-Period Before Stocking', meaning: 'Allowing **7–14 days** after initial liming & fertilizing so water pH settles peacefully and **Zooplankton (`Moina/Rotifers`)** peak cleanly right when tender fry arrive!' },
    ],
    formulas: [
      { label: 'Standard Agricultural Lime (`CaCO₃`) Dosing Guide', expression: 'Typical Maintenance Dose ≈ 1,000 – 2,000 kg / Hectare   (100 – 200 g per m² of Pond Floor!)', notes: 'Wait: Acidic sulphate soils (`pH < 5.0`) require higher measured doses—NEVER dump raw **Quicklime (`CaO`)** into already-stocked fish ponds!' },
      { label: 'Poultry Manure vs. NPK Weekly Bloom Booster', expression: 'Cured Poultry Manure ≈ 50 – 100 g/m² initial (or hung in porous sacks);   NPK / SSP ≈ 2 – 5 g/m²!', notes: 'Always dissolve solid NPK granules inside a bucket of water first—NEVER dump raw crystals onto pond soil where mud locks phosphorus away!' },
    ],
    sections: [
      {
        heading: 'The Four-Step Earthen Pond Preparation Sequence',
        paragraphs: [
          'Never skip a step between harvest cycles: **(1) Drain & Desilt**—pump stagnant puddles empty and shovel excessive black anaerobic ooze cleanly onto garden dike slopes (rich free tomato fertilizer!); **(2) Sun-Dry (7–14 Days)**—let baking sunshine crack top clay gently (`1–2 cm` wide fissures), oxidizing foul toxic hydrogen sulphide gas and killing hidden snail intermediate hosts and predatory *Clarias* lurkers; **(3) Repair Screens & Broadcast Lime**—fix torn dike crab holes, wrap triple mesh around inlets/spills, and rake **Agricultural Limestone (`CaCO₃`)** smoothly into damp mud; **(4) Fill Half-Way & Fertilize**—fill to **30–50 cm depth** through tight inlet screens so sunshine warms water fast, apply **manure/NPK**, wait **7–10 days** until rich emerald plankton (`Secchi 30–40 cm`) blooms safely, THEN top up completely and stock!',
        ],
      },
      {
        heading: 'Comparing Liming Materials & Avoiding Manure Overdose Kills',
        paragraphs: [
          'Know your limes sharply so you do not scorch fish alive! **Agricultural Limestone (`CaCO₃`)** acts gently and safely even near stocked ponds (`pH` rises softly without burning gills); **Quicklime / Burnt Lime (`CaO`)** and **Slaked Lime (`Ca(OH)₂`)** surge pH brutally above **11–12**, sterilizing wild eggs, leeches, and germs cleanly ONLY on **empty bare drained bottoms**—ALWAYS wait **10–14 days** after Quicklime treatment before stocking!',
          'Similarly, treat **Poultry Manure** with deep respect: fresh raw dropping piles decay aggressively overnight, eating every drop of Dissolved Oxygen! Hang clean cured droppings inside **perforated jute/feed sacks** tied at breezy pond corners so nutrients leach slowly—and NEVER manure a pond whose Secchi disc already reads **< 30 cm**!',
        ],
      },
    ],
    typesList: [
      { name: 'Agricultural Limestone (`CaCO₃`)', description: 'Gentle crushed chalk/dolomite buffering low pH safely and supplying calcium for bones/plankton.', example: '100–200 g/m² broadcast evenly; safe around active farms with gradual buffering!' },
      { name: 'Quicklime (`CaO`) / Slaked Lime (`Ca(OH)₂`)', description: 'Fast caustic soil sterilizer wiping out pests, snails, fungus, and wild fish eggs on empty floors.', example: 'Applied strictly onto empty drained mud puddles **10–14 days BEFORE** stocking!' },
      { name: 'Manure vs. NPK Bloom Fertilizers', description: 'Slow nutrient-rich animal droppings vs instant clean mineral Nitrogen + Phosphorus salts.', example: 'Hanging a 25 kg poultry sack in a corner pond produces booming green *Moina* blooms in 6 days!' },
    ],
    characteristics: [
      'Liming BEFORE fertilizing stops acidic mud from locking added Phosphorus into useless iron compounds!',
      'Dissolving NPK inside water buckets and splashing evenly across the sunny water surface doubles algae uptake.',
      'Checking inlet screens before filling stops unwanted wild catfish, tilapia, and predatory frogs entering fresh nurseries!',
      'Never sun-dry concrete/tarpaulin liners under extreme heat—scrub cleanly with salt/dilute disinfectant and rinse instead.',
    ],
    advantages: [
      'Sun-drying + Quicklime wipes out stubborn parasite cysts and snail vectors naturally without costly drugs.',
      'Liming buffers dangerous rainwater pH swings (`Total Alkalinity ≥ 20–50 mg/L`) so morning/afternoon pH stays mild.',
      'Lush green zooplankton blooms boost early fry survival and cut costly 0.5 mm starter feed needs dramatically!',
    ],
    disadvantages: [
      'Dumping excess manure or inorganic fertilizer causes runaway pea-soup algae scums and deadly dawn oxygen crashes.',
      'Handling dusty Quicklime without goggles, rubber gloves, and boots burns workers’ skin and eyes fiercely!',
      'Adding fertilizer without fixing acidic mud first wastes 80% of applied phosphorus straight into clay sediment.',
    ],
    table: {
      title: 'Pond Liming Agents Compared: Safety, Speed & Primary Use',
      headers: ['Liming Agent', 'Chemical Formula', 'Neutralizing Strength', 'Safe When Fish Present?'],
      rows: [
        ['Agricultural Limestone', 'CaCO₃', '100% (Baseline mild slow buffer)', 'YES — gentle safe pH adjustment!'],
        ['Dolomitic Limestone', 'CaMg(CO₃)₂', '~109% (Adds Magnesium too!)', 'YES — gentle safe buffering!'],
        ['Hydrated / Slaked Lime', 'Ca(OH)₂', '~136% (Fast alkaline surge)', 'NO — burns gills; empty wet mud only!'],
        ['Quicklime / Burnt Lime', 'CaO', '~179% (Extreme caustic heat!)', 'STRICTLY NO — empty sterilizing only (wait 14d)!'],
      ],
    },
    diagram: {
      title: '4-Step Pre-Stocking Earthen Pond Preparation Sequence',
      ascii:
        '  [1. Drain & Sun-Dry 7-14d] ─► [2. Scrape Sludge & Fix Screens] ─► [3. Lime Floor (CaCO₃/CaO)]\n' +
        '                                                                                │\n' +
        '  [Stock Fingerlings Safely!] ◄── [5. Wait 7-10d: Secchi 30-45cm] ◄── [4. Fill & Fertilize]',
      description: 'Sequential checklist ensuring predator eradication, pH stability, and prime plankton bloom before introducing fry.',
    },
    workedExamples: [
      {
        problem: 'A farmer owns a **25 m × 20 m** rectangular earthen pond (`pH = 5.4`) needing **Agricultural Limestone** at **150 g/m²** plus initial **NPK 15-15-15** dissolved at **3 g/m²**. Calculate exact **kg** of Lime and NPK required!',
        steps: [
          'Pond Floor Area = `25 m × 20 m` = **500 m²**.',
          '**Agricultural Lime needed** = `500 m² × 150 g/m²` = `75,000 g` = **75 kg** (`1.5 standard 50 kg bags`).',
          '**NPK 15-15-15 needed** = `500 m² × 3 g/m²` = `1,500 g` = **1.5 kg** (dissolved in water bucket AFTER liming!).',
        ],
        answer: 'Broadcast **75 kg Agricultural Lime** evenly first, then splash **1.5 kg dissolved NPK** after half-filling!',
      },
      {
        problem: 'Why MUST farmers **lime an acidic pond FIRST** and wait **3–7 days** before pouring expensive **Superphosphate / NPK fertilizer** in?',
        steps: [
          'In acidic low-pH water/mud (`pH < 6.0`), free iron and aluminium ions bind instantly with added **Phosphate (`PO₄³⁻`)**, locking it permanently as insoluble mud rock completely useless to algae!',
          'Applying **Lime (`CaCO₃`) first** lifts mud pH cleanly into **6.5–7.5**, freeing applied Phosphorus to explode into productive green plankton blooms immediately!',
        ],
        answer: 'Acidic mud locks up Phosphorus chemically; **liming first** lifts pH to 6.5–7.5 so fertilizer fuels lush plankton instead of sinking wasted!',
      },
    ],
    keyPoints: [
      'Always drain, desilt, and sun-dry earthen ponds for **7–14 days** to kill predators, snails, and foul anaerobic gases.',
      'Lime **BEFORE** fertilizing (`100–200 g/m² CaCO₃`) so pH stays buffered and added Phosphorus stays available to algae!',
      'Use **Quicklime (`CaO`)** strictly on **empty ponds** for disinfection—NEVER with live fish present!',
      'Dissolve NPK in buckets or hang poultry manure inside submerged porous sacks; stop fertilizing immediately if Secchi clarity < 30 cm.',
      'Allow **7–10 days** after filling/fertilizing for water pH and natural **Zooplankton** blooms to peak before stocking fry.',
    ],
    topicSummary:
      'Methodical pond preparation—sun-drying, predator-screen sealing, timely liming before balanced fertilization, and waiting for emerald Secchi blooms—launches young fish into clean, predator-free water packed with living food.',
    practiceQuestions: [
      { question: 'State THREE purposes of Liming an earthen fish pond.', answer: 'Neutralizes acidic soil/water pH (`6.5–8.5`), clears muddy clay turbidity, unlocks bound Phosphorus for plankton growth, and disinfects parasites/snails.', explanation: 'Fundamental chemical preparation step!' },
      { question: 'Why is Quicklime (`CaO`) deadly if dumped inside a pond holding live Tilapia?', answer: 'Quicklime generates extreme caustic heat and shoots pH past 11–12 rapidly, burning delicate fish gills and skin fatally.', explanation: 'Use mild Agricultural Limestone (`CaCO₃`) near fish!' },
      { question: 'Calculate total Agricultural Lime (kg) needed for a 40 m × 25 m pond at 120 g/m².', answer: '120 kg.', explanation: 'Area = 1,000 m² × 120 g = 120,000 g = 120 kg.' },
      { question: 'Why do savvy farmers tie poultry manure inside submerged jute sacks rather than shovelling loose heap piles onto pond bottoms?', answer: 'Sacks release nutrients gradually across sunny upper water without creating rotting anaerobic muck heaps that strip dissolved oxygen!', explanation: 'Sacks can also be pulled straight out immediately if algae grows too thick!' },
      { question: 'How does Sun-Drying a drained pond floor for 10 days improve fish health naturally?', answer: 'Solar UV light and drying mud cracks kill dormant fish parasites, carnivorous water-beetle larvae, wild fry, and toxic anaerobic microbes cleanly!', explanation: 'Free natural sanitation between harvests!' },
      { question: 'When is a newly fertilized nursery pond visually READY to receive baby fry?', answer: 'After 7–10 days once water turns rich emerald-green (`Secchi disc 30–45 cm`) and safe test checks confirm pH 6.5–8.5 + abundant swimming zooplankton!', explanation: 'Ensures hungry fry eat immediately upon arrival.' },
    ],
  },
  {
    id: 'sss-fisheries-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'Second Term',
    order: 12,
    title: 'Stocking Density & Species Selection',
    summary: 'Choosing Top Nigerian Farm Species (Clarias, Heteroclarias, Monosex Tilapia), Polyculture vs Monoculture, Safe Stocking Densities & Stress-Free Fingerling Acclimatization.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Jamming **5,000 catfish** into a small 1,000-fish tank expecting five times the cash is the #1 rookie disaster in Nigerian aquaculture! Overcrowded tanks suffer ruthless **cannibalism, stunted runts, raging ammonia spikes, and sky-high feed bills**! Conversely, choosing hardy fast-growing species at optimal **Stocking Density** and gently **acclimatizing** incoming fingerlings unleashes effortless uniform harvests!',
    definitions: [
      { term: 'Stocking Density', meaning: 'Exact number or total kilogram biomass of fish stocked per square metre (`fish/m²`) or cubic metre (`fish/m³`) matching pond oxygen and water exchange rate.' },
      { term: 'Monoculture', meaning: 'Rearing **ONE single species** inside a pond (e.g., 100% *Clarias* catfish)—ideal for uniform commercial pellets, fast sorting, and uniform market harvest.' },
      { term: 'Polyculture', meaning: 'Combining **two or more compatible non-competing species** sharing different ecological niches inside one earthen pond (e.g., bottom-foraging Carp + surface algae-grazing Tilapia + subtle Catfish predator!).' },
      { term: 'All-Male (Monosex) Tilapia', meaning: 'Uniform male tilapia stock (faster-growing than females!) preventing chaotic early breeding that otherwise packs ponds full of tiny unmarketable babies.' },
      { term: 'Acclimatization (Temperature & pH Conditioning)', meaning: 'Floating sealed transport bags atop pond water for **20–30 minutes** then splashing pond water slowly inside bags before gentle release so temperature/pH shock NEVER kills tender fingerlings!' },
    ],
    formulas: [
      { label: 'Practical Nigerian Stocking Benchmarks', expression: 'Static Earthen Catfish = 5–10 fish/m²;   Flow-Through / Regular-Change Tank = 50–100 fish/m³;   Polyculture Tilapia + 10% Catfish!', notes: 'Wait: NEVER mix tiny fingerlings with larger shooters—stock strictly **uniform size batches**!' },
      { label: 'Carrying Capacity Biomass Ceiling', expression: 'Maximum Safe Standing Biomass  =  Pond Volume (m³) × Safe Density Limit (e.g. 50–80 kg/m³ flow-through)', notes: 'Split or harvest largest **shooters** once pond biomass approaches safe carrying ceiling!' },
    ],
    sections: [
      {
        heading: 'Selecting Profitable Nigerian Aquaculture Species & Farming Systems',
        paragraphs: [
          'What traits make a super-star farmed fish? Demand **(1) Fast growth** (`1 kg` within 4–5 months), **(2) Hardy tolerance** to warm weather & handling, **(3) Eager acceptance of cheap compounded pellets**, **(4) Easy reliable hatchery breeding**, and **(5) Eager Nigerian market demand!** West Africa’s undisputed champions are **African Catfish (*Clarias gariepinus*)**, the fast-growing giant **Heteroclarias** cross, and **Nile Tilapia (*Oreochromis niloticus*)**!',
          'Use **Monoculture** in intense urban concrete/tarpaulin setups where catfish devour 100% floating pellets rapidly; use clever **Polyculture** in spacious earthen ponds—pairing plankton-grazing **Tilapia** with ~10%–15% smaller **Catfish** policemen (who cleanly eat nuisance baby tilapia fry so adult tilapias grow plump to 500–800 g without stunting!)',
        ],
      },
      {
        heading: 'Vetting Quality Fingerlings & Executing Zero-Shock Stocking',
        paragraphs: [
          'Cheap stunted "runts" (*starved 5-month-old babies sold as 6-week fingerlings!*) wreck profits silently—always buy bright active **uniform-size 5–10 g fingerlings or 10–15 g juveniles** from trusted disease-free hatcheries, avoiding deformed curved spines or frayed white fins! Stock strictly during **cool early morning (6–8 AM)** or **late evening (5–7 PM)** hours.',
          'Crucially, **NEVER dump transport bags straight into ponds!** Float closed oxygen bags calmly across pond surface for **20–30 minutes** until temperatures match gently; open rims cleanly, scoop handfuls of pond water slowly inside over 10 minutes to match pH smoothly, then tilt bags gently so strong fingerlings swim out voluntarily under their own power!',
        ],
      },
    ],
    typesList: [
      { name: 'Intensive Catfish Monoculture', description: 'Pure uniform *Clarias* or *Heteroclarias* batches fed balanced extruded floating feeds in tanks/ponds.', example: 'Stocking 1,000 uniform 12 g juveniles inside a 15 m³ regular-flush tarpaulin pond.' },
      { name: 'Balanced Tilapia–Catfish Polyculture', description: 'Mostly herbivorous Tilapia grazing natural plankton + small controlled ratio of Catfish devouring excess fry.', example: '850 Tilapia + 150 slightly smaller Catfish yielding giant clean plate tilapias without stunting!' },
      { name: 'All-Male Monosex Tilapia Farming', description: 'Male-sorted or hormone-reversed tilapia growing 30%–40% faster cleanly without chaotic spawning!', example: 'Commercial lake cage farming delivering uniform 600 g supermarket tilapias!' },
    ],
    characteristics: [
      'Stock strictly **uniform-sized fingerlings**—wide initial size gaps trigger cannibalistic **shooters** within 14 days!',
      'Stock during cool early morning or dusk when water temperatures match bag water comfortably.',
      'Hold newly arrived fingerlings unfed for their **first 12–24 hours** to calm transport adrenaline before offering light starter pellets.',
      'Overstocking raises FCR, spreads fungal sores via bumping whiskers, and causes severe growth gaps.',
    ],
    advantages: [
      'Optimal stocking density maximizes pond profit per cubic metre cleanly without choking fish.',
      'Polyculture extracts free natural value from plankton blooms AND bottom detritus inside earthen ponds.',
      'Proper 30-minute bag acclimatization drops first-week stocking deaths cleanly below **1%–2%**!',
    ],
    disadvantages: [
      'Polyculture complicates selective harvesting because spiny tilapias and slippery catfish tangle together inside nets.',
      'Buying cheap un-graded "jumbo + runt" batches guarantees ferocious sibling cannibalism inside catfish nurseries.',
      'Skipping quarantine/acclimatization risks wiping out entire newly purchased fingerling batches overnight.',
    ],
    table: {
      title: 'Monoculture vs. Polyculture Aquaculture Comparison',
      headers: ['Feature', 'Monoculture (e.g. Pure Clarias)', 'Polyculture (e.g. Tilapia + Catfish + Carp)'],
      rows: [
        ['Water Niche Use', 'Single species habitat only', 'Uses top plankton, midwater & bottom detritus fully!'],
        ['Management Ease', 'Simple uniform feed pellet size & harvest', 'Complex feed targeting & mixed sorting at harvest'],
        ['Natural Pond Food Capture', 'Lower (relies heavily on pellets)', 'HIGH — harvests diverse algal & benthic organisms!'],
        ['Best Ideal Pond', 'Concrete / Tarpaulin / Intensive Earthen', 'Large fertilized rural Earthen Ponds'],
      ],
    },
    diagram: {
      title: 'Zero-Shock Fingerling Acclimatization Steps',
      ascii:
        '  [Step 1: Arrive Cool Dawn/Dusk] ─► [Step 2: Float Sealed Bags 20-30 Min]\n' +
        '                                                    │\n' +
        '  [Step 4: Tilt Bag — Swim Out Voluntarily!] ◄─ [Step 3: Open & Mix Pond Water Slowly 10 Min]',
      description: 'Four-stage temperature and pH equilibration workflow preventing thermal and osmotic shock upon arrival.',
    },
    workedExamples: [
      {
        problem: 'A farmer measures an intensive **flow-through concrete tank** (`5 m × 4 m × 1 m` water depth = **20 m³**). At safe intensive capacity of **70 mature 1 kg catfish/m³**, how many healthy juveniles should he stock initially—factoring in an expected **5% mortality** to harvest?',
        steps: [
          'Target Final Harvest Count = `20 m³ × 70 fish/m³` = **1,400 table fish**.',
          'Adjust for expected 5% survival loss (`95% = 0.95` survival): `Initial Stock = 1,400 ÷ 0.95` ≈ **1,474 juveniles** (round cleanly to **1,500 uniform juveniles**!).',
        ],
        answer: 'Stock **1,500 uniform juveniles** cleanly to finish right near the safe **1,400-fish** carrying ceiling!',
      },
      {
        problem: 'What happens inside an earthen Tilapia pond if a farmer stocks **500 mixed-sex Tilapia** with **ZERO predatory Catfish** for 6 months?',
        steps: [
          'Tilapia mature remarkably young (around **3–4 months**, sometimes barely 80 g!), spawning new broods every 4–6 weeks!',
          'Within 6 months, 500 fish explode into **15,000 tiny 30 g starved babies** fighting furiously over scraps—zero fish reach marketable 500 g size!',
          'Adding ~10% slightly smaller **Catfish predators** (or stocking **100% All-Male Monosex Tilapia**) eliminates unwanted recruits cleanly!',
        ],
        answer: '**Over-breeding & Severe Stunting** turns the entire pond into thousands of tiny unmarketable babies; stop via **All-Male Tilapia** or **10% Catfish police**!',
      },
    ],
    keyPoints: [
      'Ideal Nigerian cultured fishes (*Clarias*, *Heteroclarias*, *Oreochromis niloticus*) grow rapidly, eat pellets eagerly, and command huge local demand.',
      'Overstocking triggers cannibalism, sky-high ammonia, stunted weights, and heavy feed losses—respect safe carrying capacities!',
      '**Monoculture** simplifies intensive tanks; **Polyculture** exploits earthen pond depth niches cleanly while controlling Tilapia overcrowding.',
      'NEVER accept visibly stunted thin-headed "runts" or uneven mixed-size fingerling batches.',
      'Always **acclimatize sealed transport bags 20–30 minutes** on cool water surfaces and let fish swim out slowly!',
    ],
    topicSummary:
      'Selecting fast-growing market species, respecting safe pond carrying densities, avoiding un-graded runts, and practicing calm bag acclimatization ensure high survival and uniform profitable harvests.',
    practiceQuestions: [
      { question: 'List FIVE desirable biological traits of an ideal fish species for aquaculture.', answer: 'Rapid growth rate, tolerance to crowding/warm water, readiness to eat formulated pellets, reliable captive breeding, and strong market price/demand.', explanation: 'African catfish checks every single box!' },
      { question: 'Why MUST freshly delivered fingerling transport bags float sealed on pond water for 20–30 minutes before opening?', answer: 'To gently equalize water temperature between the cool transport bag and warm pond water, preventing fatal thermal shock.', explanation: 'Sudden 5°C jumps kill fragile young fry!' },
      { question: 'Explain how adding 10% Catfish improves a mixed-sex Tilapia earthen pond harvest.', answer: 'Catfish devour nuisance newborn Tilapia fry smoothly, leaving original stocked Tilapias abundant room and plankton to grow plump and large!', explanation: 'Classic biological population control.' },
      { question: 'Calculate safe stocking count for a 10 m³ flow-through tank holding up to 80 fish/m³ assuming 100% survival.', answer: '800 fish.', explanation: '10 × 80 = 800 fish.' },
      { question: 'Differentiate Monoculture from Polyculture.', answer: 'Monoculture farms a single fish species per pond; Polyculture mixes compatible species feeding at different water levels and diets.', explanation: 'Polyculture maximizes natural pond resources.' },
      { question: 'Why should newly stocked fingerlings wait 12–24 hours before receiving their first heavy meal?', answer: 'Shipping stress raises cortisol and suppresses digestion; resting quietly in clean water restores normal appetite safely without fouling water.', explanation: 'Offer just a tiny pinch gently the next morning!' },
    ],
  },
  {
    id: 'sss-fisheries-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'Second Term',
    order: 13,
    title: 'Fish Seed Production & Hatchery Care',
    summary: 'Hypophysation Induced Breeding of Clarias: Broodstock Conditioning, Pituitary/Ovaprim Hormone Injection, Latency Time, Wet Stripping, Hatching Mats & Artemia/Fry Weaning.',
    readMinutes: 17,
    notes: [],
    introduction:
      'While Tilapia breed freely inside ponds, **African Catfish (*Clarias*)** refuse to lay eggs in stagnant concrete tanks without natural rainy-season river floods—so Nigeria’s thriving aquaculture industry depends completely on skilled **Catfish Hatchery Technicians**! Using careful **Hormone-Induced Breeding (Hypophysation)**, wet egg fertilization, and tender **Artemia live-fry nursing**, one good pair of broodstock produces **20,000+ baby fingerlings** in a single night!',
    definitions: [
      { term: 'Broodstock', meaning: 'Sexually mature, healthy male and female parent fish (**≥ 1–1.5 kg**, ~10–12+ months old) selected and fed high-protein diets specifically for breeding.' },
      { term: 'Induced Breeding (Hypophysation)', meaning: 'Injecting ripe female broodstock with **Pituitary Gland extract** or synthetic **Ovaprim / Ovulin** hormone to trigger final egg maturation cleanly indoors.' },
      { term: 'Latency Period', meaning: 'Exact waiting hours between hormone injection and ripe egg stripping—governed strictly by **water temperature** (typically **9–12 hours at 27°C–29°C**!).' },
      { term: 'Milt & Dry/Wet Fertilization', meaning: 'Creamy white **sperm fluid (milt)** squeezed gently from macerated male testes over freshly stripped greenish-brown female eggs before adding clean water to activate rapid fertilization!' },
      { term: 'Artemia (Brine Shrimp) Decapsulation', meaning: 'Hatching microscopic nutrient-packed **Artemia nauplii** live cysts (or shelled decapsulated cysts) to nurse fragile 3-day-old catfish hatchlings once their **yolk sacs** absorb!' },
    ],
    formulas: [
      { label: 'Standard Ovaprim / Ovulin Dose Rule', expression: 'Female Injection Dose  =  0.5 mL Hormone  per  1.0 kg Female Body Weight!', notes: 'Wait: Inject carefully into dorsal muscle beside the backbone (`45° angle`)—massaging gently so serum stays inside!' },
      { label: 'Temperature-Driven Latency Countdown', expression: 'Water 25°C → Strip ~12–13h;   27°C → Strip ~10–11h;   29–30°C → Strip ~8–9h!', notes: 'Stripping TOO EARLY yields unripe clumped bloodied eggs; stripping TOO LATE leaves rotting over-ripe eggs stuck inside!' },
    ],
    sections: [
      {
        heading: 'Selecting Ripe Broodstock & Executing Hormone Injection + Stripping',
        paragraphs: [
          'Distinguishing sexes accurately saves wasted hormones: a ripe **Female *Clarias*** exhibits a soft rounded egg-bulged belly plus a swollen **round reddish-pink genital papilla**, whereas a **Male** sports a slim body and an elongated pointed **penile-like papilla** tipped slightly pink at maturity! Weigh the ripe female carefully (e.g., `1.6 kg × 0.5 mL = 0.8 mL Ovaprim`), inject cleanly into clean back muscle beside the dorsal fin, and place her calmly inside a dark covered bowl at **27°C–29°C**.',
          'Ten hours later when gentle belly pressure extrudes dark **olive-green flowing eggs** effortlessly (**Zero blood!**), hold her head securely in a damp soft towel and strip eggs gently into a spotless **DRY plastic bowl**. Quickly harvest creamy **Milt** from the sacrificed male’s excised testes (snipped cleanly and squeezed over the eggs inside normal saline or directly onto eggs), swirl gently with a **clean bird feather** for 30 seconds, add **clean aerated water** (*activating sperm mobility for just ~60 seconds!*), rinse excess milky blood gently, and spread fertilized eggs in **one single non-clumped layer** onto submerged fine **Kakaban hatching nets** inside clean flowing hatching troughs!',
        ],
      },
      {
        heading: 'Incubation, Yolk-Sac Absorption & Critical First Feeding (Artemia)',
        paragraphs: [
          'Inside clean oxygenated troughs (`27–28°C`), **transparent brownish live embryos** hatch dramatically out of shell coats within **22–28 hours**, wriggling rapidly into dark corners away from bright light (**photophobic**!), while opaque chalky-white dead eggs must be siphoned away promptly before deadly fuzzy white **Saprolegnia fungus** spreads across healthy siblings!',
          'For the first **48–72 hours**, tiny hatchlings survive purely off golden belly **Yolk Sacs**—feed NOTHING yet! Around **Day 3**, as yolk shrinks to a pinpoint and mouths swing open actively searching water, switch immediately to **4–6 hourly feeds of newly hatched *Artemia nauplii* / live *Moina* zooplankton** for 10–14 days before slowly weaning onto rich 0.2–0.5 mm starter crumble—sorting **shooters** strictly every 7–10 days so big babies stop swallowing little brothers!',
        ],
      },
    ],
    typesList: [
      { name: 'Synthetic Hormone Induction (Ovaprim/Ovulin)', description: 'Consistent factory-calibrated GnRH + domperidone injection guaranteeing reliable egg ovulation.', example: '0.5 mL per 1 kg female yields predictable high fertilization every month!' },
      { name: 'Natural Pituitary Hypophysation', description: 'Crushing extracted fresh/acetone-dried pituitary glands from donor carp or mature catfish into saline injection.', example: 'Low-cost rural technique taught reliably when imported synthetic vials run scarce!' },
      { name: 'Natural Pond Spawning (Tilapia Hapa Nets)', description: 'Stocking 1 male : 3 female ripe Tilapia inside fine fine-mesh floating Hapa cages in earthen ponds to scoop fertilized swim-up fry weekly.', example: 'Simple zero-hormone fry harvesting for commercial Tilapia farms!' },
    ],
    characteristics: [
      'Fertilization bowl MUST stay **100% DRY** until milt and eggs mix evenly—water activates AND kills fish sperm within ~60 seconds!',
      'Keep fertilized eggs spread cleanly in **single non-overlapping layers** atop shaded hatching nets (stacked eggs suffocate in inner clumps!).',
      'Never expose newly hatched wriggling larvae to blistering direct sunlight—they seek dark shade naturally.',
      'Grade nursery juveniles relentlessly every **1–2 weeks** to save small fry from cannibalistic *shooter* siblings!',
    ],
    advantages: [
      'Turns single mature broodfish into **15,000–30,000 synchronized uniform fingerlings** inside 8 weeks!',
      'Enables year-round dry-season hatchery sales instead of waiting helplessly for August rains.',
      'Allows deliberate genetic crossing (e.g., *♀ Clarias × ♂ Heterobranchus*) for explosive hybrid vigour.',
    ],
    disadvantages: [
      'Requires sacrificing male *Clarias* broodstock surgically because internal anatomy prevents easy live stripping.',
      'Over-chlorinated city water, iron-heavy boreholes, or rotten white unfertilized eggs wipe out 100% of hatchlings in hours!',
      'Imported *Artemia* brine-shrimp cysts cost steep foreign exchange, squeezing careless small hatcheries.',
    ],
    table: {
      title: 'Clarias Catfish Induced Breeding Timeline (at 28°C Water Temp)',
      headers: ['Hour / Day Clock', 'Hatchery Event', 'Critical Success Rule'],
      rows: [
        ['Hour 0 (8:00 PM)', 'Inject 0.5 mL/kg Ovaprim cleanly', 'Keep female calm in dark covered tank'],
        ['Hour 9–10 (5:30 AM)', 'Strip dry eggs + add Milt + add Water', 'Bowl stays bone-DRY until milt covers eggs!'],
        ['Hour 34 (24h post-fert)', 'Active tadpole-like larvae hatch', 'Siphon chalky white dead eggs + dirty mats out!'],
        ['Day 3–14', 'Yolk absorbed → Feed Artemia / Moina', 'Tiny frequent 4-hour meals; siphon bottom waste daily!'],
        ['Day 14–45', 'Wean onto 0.3–0.8 mm high-protein pellets', 'Sort/grade out larger aggressive **Shooters** weekly!'],
      ],
    },
    diagram: {
      title: 'Catfish Hatchery Workflow: Hormone → Dry Strip → Kakaban Mat → Artemia Nursery',
      ascii:
        '  [Inject 0.5mL/kg] ─(Wait 10h)─► [Strip Eggs DRY + Squeeze Milt] ─► [Add Water & Swirl 60s]\n' +
        '                                                                                │\n' +
        '  [Day 3: Feed Artemia!] ◄─ [24h Hatch: Remove Dead White Eggs!] ◄─ [Spread Thinly on Net]',
      description: 'Precision hatchery timing chart linking hormone dosing, dry-bowl fertilization, single-layer net incubation, and yolk weaning.',
    },
    workedExamples: [
      {
        problem: 'A hatchery manager selects two ripe female *Clarias* weighing **1.4 kg** and **2.2 kg**. Using standard **Ovaprim (`0.5 mL/kg`)**, calculate the exact injection volume for each fish AND approximate strip timing if tank temperature sits at **28°C**.',
        steps: [
          'Female 1 (`1.4 kg`): `1.4 × 0.5 mL` = **0.70 mL Ovaprim**.',
          'Female 2 (`2.2 kg`): `2.2 × 0.5 mL` = **1.10 mL Ovaprim**.',
          'At **28°C** warm tropical water, Latency Period sits cleanly around **9.5 – 10 hours** post-injection (test gently at 9h!).',
        ],
        answer: 'Inject **0.70 mL** and **1.10 mL**; expect gentle effortless ripe egg flow around **9.5–10 hours** at 28°C.',
      },
      {
        problem: 'A student accidently rinses eggs with pond water BEFORE squeezing male milt over them inside the mixing bowl—and ZERO eggs hatch 24 hours later! Explain why!',
        steps: [
          'Water immediately seals the tiny entrance pore (**micropyle**) on fish eggs within **30–60 seconds** AND triggers violent brief sperm swimming exhaustion!',
          'Pouring water *before* milt closes the micropyle permanently and kills sperm before sperm ever reaches egg nuclei—ALWAYS keep bowls, towels, and eggs **100% DRY** until milt coats eggs evenly!',
        ],
        answer: 'Water seals egg micropyles and exhausts sperm within ~60 seconds; **always mix milt onto DRY eggs first** before adding clean water!',
      },
    ],
    keyPoints: [
      'Females sport a soft rounded **reddish genital papilla**; males show a slim pointed **elongated papilla**.',
      'Inject **0.5 mL Ovaprim per kg female** cleanly into dorsal muscle and track temperature-based **Latency Period** (~9–12 h).',
      'Keep stripping bowl **bone-DRY** while swirling eggs + milt; add clean water ONLY when ready to activate fertilization for ~60 seconds!',
      'Spread fertilized eggs thinly onto submerged nets, siphon fuzzy white dead eggs out promptly, and wait **~3 days** until yolk sac absorbs before feeding.',
      'Nurse hatchlings intensively with **Artemia nauplii / Moina** every 4 hours and grade aggressive **Shooters** weekly!',
    ],
    topicSummary:
      'Mastering induced catfish breeding—accurate broodstock sexing, calibrated hormone latency, dry-bowl fertilization, hygienic fungal control, and early Artemia nursing—turns hatcheries into reliable seed engines.',
    practiceQuestions: [
      { question: 'Explain visually how to distinguish a mature female *Clarias* from a male before breeding.', answer: 'Female has a plump soft egg-filled belly and round reddish genital papilla; male is slimmer with a pointed elongated genital papilla.', explanation: 'Pressing female belly gently releases green ripe eggs—never rusty watery liquid!' },
      { question: 'What is Latency Period and which water factor controls it most strongly?', answer: 'Time elapsed from hormone injection to ripe ovulation—controlled mainly by **Water Temperature** (shorter in warm water, longer in cool weather).', explanation: 'Cool 24°C nights delay ovulation by 2–3 hours!' },
      { question: 'Calculate Ovaprim dose needed for a 1.8 kg female broodstock at 0.5 mL/kg.', answer: '0.90 mL.', explanation: '1.8 × 0.5 = 0.90 mL.' },
      { question: 'Why must white dead unfertilized eggs be siphoned off hatching nets promptly around Hour 24?', answer: 'White dead eggs rapidly grow smothering cottony **Saprolegnia fungus** that spreads across neighbouring live larvae fatally!', explanation: 'Good clean flow + timely egg cleaning saves whole batches.' },
      { question: 'Why do newborn catfish hatchlings NOT eat Artemia on Day 1?', answer: 'They nourish steadily off their attached golden belly **Yolk Sac** for the first 48–72 hours until mouths and guts open fully!', explanation: 'Tossing feed before Day 3 simply rots and kills larvae!' },
      { question: 'What causes high cannibalism inside 3-week-old catfish nursery troughs, and how is it solved?', answer: 'Wide uneven size gaps creating large aggressive **Shooters** swallowing tiny siblings; solved cleanly by frequent size grading/sorting and generous spaced feeding!', explanation: 'Sort every 7–10 days religiously!' },
    ],
  },
  {
    id: 'sss-fisheries-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'Second Term',
    order: 14,
    title: 'Fish Nutrition & Floating/Sinking Feeds',
    summary: 'Formulating Cost-Effective Fish Diets: High Protein Needs (25%–45%), Local Nigerian Feedstuffs, Pearson Square Ration Formulation, Extruded Floating vs Sinking Pellets & FCR Math.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Feed swallows **65% to 75%** of EVERY Naira spent running a Nigerian catfish farm! Buying blind overpriced imported sacks eats profit margins clean, whereas compounding cheap dusty protein-starved mash leaves stunted skinny fish after six agonizing months! Let us master **Fish Nutritional Biochemistry**, **Pearson Square Formulation**, and **Floating vs. Sinking Pellets**!',
    definitions: [
      { term: 'Crude Protein Requirement', meaning: 'Essential amino-acid building blocks fish need far more heavily than cows/chickens—**42%–45%** for fry/fingerlings, tapering smoothly to **32%–38%** for finishing catfish!' },
      { term: 'Extruded Floating Pellets', meaning: 'Starch-gelatinized pellets cooked under high heat and steam-pressure puffing air pockets inside so pellets **float 15–30 minutes** on surface water without dissolving!' },
      { term: 'Sinking Pellets (Local Pelletizer)', meaning: 'Cheaper cold/warm-pressed feed cylinders sinking straight to tank bottoms—saving 20%–30% feed cost ONLY when fed cautiously to large mature grow-out fish!' },
      { term: 'Pearson Square Method', meaning: 'Simple diagonal subtraction arithmetic mixing a high-protein ingredient (e.g., Fishmeal/Soymeal) with a low-protein energy grain (Maize) to hit an EXACT target crude protein %!' },
      { term: 'Feed Conversion Ratio (FCR)', meaning: 'Total dry feed kilograms consumed divided by net live fish weight gained (`kg Feed ÷ kg Gain`); lower FCR (target **1.0 – 1.3**) equals higher farm profitability!' },
    ],
    formulas: [
      { label: 'Feed Conversion Ratio (FCR) & Feed Cost / kg Fish', expression: 'FCR = Total Feed Fed (kg) ÷ Net Weight Gained (kg);   Feed Cost per kg Gain = FCR × Feed Price (₦/kg)!', notes: 'Wait: Cheap feed (`₦800/kg`) with awful `FCR = 2.2` costs **₦1,760/kg fish**, BEATEN easily by quality feed (`₦1,300/kg`) at `FCR = 1.1` = **₦1,430/kg fish**!' },
      { label: 'Balanced Feed Nutrient Ratio Principle', expression: 'Fry (0.5–15g): ~45% Protein   →   Juvenile (15–150g): ~40%   →   Grow-out Finisher (150g–1kg+): ~35% (Catfish) / ~28% (Tilapia)', notes: 'Always store bagged pellets strictly on raised wooden pallets inside cool dry rooms to stop toxic **Aflatoxin** mould!' },
    ],
    sections: [
      {
        heading: 'Local Nigerian Feed Ingredients & Why Extrusion Costs Extra',
        paragraphs: [
          'Good fish diets combine four functional pillars from local Nigerian markets: **(1) Protein Concentrates**—rich animal **Fishmeal (*Clupeid* waste)**, **Soyabean Meal (roasted cleanly to destroy trypsin inhibitors!)**, **Groundnut Cake (GNC)**, and **Bloodmeal/Black Soldier Fly larvae**; **(2) Energy Fillers**—**Maize**, **Wheat Offal**, or **Garri/Cassava starch** (providing binding starch needed for extrusion!); **(3) Healthy Oils & Lipids** (**Palm Oil / Fish Oil** powering fast sparing energy); and **(4) Micro-Premixes** (**Vitamin C + Dicalcium Phosphate + Methionine/Lysine + Salt** preventing bent "broken-back" Vitamin-C deficiency!).',
          'Why pay extra for **Floating Extruded Pellets** during Month 1–3? Extrusion pressure cooks plant starches thoroughly into highly digestible puff-pellets (**zero water leaching!**) AND lets you watch exact surface feeding appetite clearly—preventing deadly silent bottom rotting on delicate juveniles! Once healthy catfish hit **300–400 g+**, smart farmers often switch smoothly to clean well-bound **local Sinking Pellets** for Months 4–5 to slash final finishing costs without harming survival!',
        ],
      },
      {
        heading: 'Formulating Balanced Rations With Pearson Square & Evaluating True FCR',
        paragraphs: [
          'Never measure feed success solely by **price per 15 kg bag**—measure strictly by **Feed Cost per Kilogram of Fish Produced (`FCR × Price/kg`)**! Using **Pearson Square**, any trained student can balance two or more ingredients mathematically in sixty seconds so protein never lags behind energy.',
        ],
      },
    ],
    typesList: [
      { name: 'Micro-Crumble Starter (0.2–1.5 mm, 45% CP)', description: 'Ultra-digestible floating/slow-sinking crumbles rich in marine fishmeal and Vitamin C for weaned nursery fry.', example: 'Used strictly Days 14–45 before stepping smoothly up to 2 mm extruded pellets.' },
      { name: 'Extruded Floating Pellets (2–6 mm, 38–42% CP)', description: 'Steam-cooked buoyant pellets giving visual feeding control and superior water stability.', example: 'Standard commercial driver through Months 1–3 (15 g up to 400 g juveniles!).' },
      { name: 'Farm-Made Sinking Finisher (4–8 mm, 32–36% CP)', description: 'Locally compounded pelleted diets using roasted soymeal, GNC, fishmeal, maize, and vitamin premix.', example: 'Cuts late finishing feed bills dramatically on seasoned 400 g–1.2 kg harvest fish!' },
    ],
    characteristics: [
      'Match **pellet diameter (mm)** strictly to fish mouth gape (`2 mm → 3 mm → 4 mm → 6 mm → 9 mm`)—oversized pellets choke fish!',
      'Roast/toast raw soyabeans cleanly before grinding to destroy anti-nutritional **trypsin inhibitors**.',
      'Include heat-stable **Vitamin C (Ascorbic Acid)** inside catfish feeds—deficiency triggers curved crooked spines (**Cracked-Skull / Broken-Back**)!',
      'Discard damp mouldy smelling feed bags immediately—deadly **Aflatoxin** causes silent liver cancer and mass die-offs.',
    ],
    advantages: [
      'Floating feeds minimize unobserved bottom waste, keep water clean, and track health appetite instantaneously.',
      'Blending local soyabean meal, wheat offal, and insect larvae cuts costly imported feed dependency.',
      'Tracking FCR across every cycle pinpoints poor feed brands or secret worker feed theft instantly!',
    ],
    disadvantages: [
      'High-end imported floating pellets strain small farmers’ cashflow heavily during FX surges.',
      'Sinking pellets scatter out of sight on pond bottoms, risking unnoticed overfeeding and ammonia spikes.',
      'Poorly stored feed bags spoil within 3 weeks in humid tropical rooms.',
    ],
    table: {
      title: 'Floating Extruded Pellets vs. Local Sinking Pellets',
      headers: ['Comparison Factor', 'Floating Extruded Pellets', 'Farm-Made Sinking Pellets'],
      rows: [
        ['Bag Cost', 'Higher (requires heavy steam extruder)', '20%–35% Cheaper per kg!'],
        ['Visual Waste Control', 'HIGH — farmer watches every bite eaten!', 'Low — uneaten pellets vanish underwater!'],
        ['Digestibility & FCR', 'Superior (cooked starch, FCR ~1.0–1.2)', 'Moderate (FCR ~1.4–1.8 if balanced well)'],
        ['Best Growth Stage', 'Nursery & Fingerling up to 350–400 g', 'Large grow-out finishers (400 g–1.5 kg+)'],
      ],
    },
    diagram: {
      title: 'Pearson Square Diagonal Mixing Rule (Target = 38% Crude Protein)',
      ascii:
        '  [Soy/Fishmeal Mix: 48% CP] ─────────►  [38 − 10] = 28 Parts Protein Mix\n' +
        '                               \\      /\n' +
        '                                 [38%]   (Target Diet!)\n' +
        '                               /      \\\n' +
        '  [Yellow Maize:     10% CP] ─────────►  [48 − 38] = 10 Parts Maize  (Total = 38 Parts)',
      description: 'Visual cross-subtraction method determining exact ingredient weights to hit target dietary protein.',
    },
    workedExamples: [
      {
        problem: 'Using **Pearson Square**, calculate exact kilograms of **Protein Concentrate (`50% CP`)** and **Maize (`10% CP`)** needed to formulate a **1,000 kg** batch of **35% Crude Protein** grow-out catfish feed!',
        steps: [
          'Concentrate part = `|35 − 10|` = **25 parts**; Maize part = `|50 − 35|` = **15 parts**.',
          'Total ratio parts = `25 + 15` = **40 parts**.',
          '**Protein Concentrate weight** = `(25 ÷ 40) × 1,000 kg` = **625 kg**.',
          '**Maize weight** = `(15 ÷ 40) × 1,000 kg` = **375 kg** (`625 + 375 = 1,000 kg`!).',
          'Verify protein: `(625 × 0.50) + (375 × 0.10)` = `312.5 + 37.5 = 350 kg protein ÷ 1,000` = **35.0% CP ✓!**',
        ],
        answer: 'Mix **625 kg Protein Concentrate (50%)** + **375 kg Maize (10%)** per tonne!',
      },
      {
        problem: 'A farmer tests two feed brands on equal 500-fish batches gaining **450 kg net weight** each:\n• **Brand A (₦1,500/kg)**: Consumed **540 kg** total.\n• **Brand B (₦1,100/kg)**: Consumed **810 kg** total.\nCompute **FCR** and **True Feed Cost per kg Fish**—which feed wins cleanly?',
        steps: [
          '**Brand A**: `FCR = 540 ÷ 450` = **1.20** → `Feed Cost/kg Gain = 1.20 × ₦1,500` = **₦1,800/kg** (Total Feed = ₦810,000).',
          '**Brand B**: `FCR = 810 ÷ 450` = **1.80** → `Feed Cost/kg Gain = 1.80 × ₦1,100` = **₦1,980/kg** (Total Feed = ₦891,000 + dirtier pond!).',
        ],
        answer: '**Brand A** wins cleanly (`FCR 1.20`, costing **₦1,800/kg fish**—saving **₦81,000** net over "cheap" Brand B)!',
      },
    ],
    keyPoints: [
      'Feed drives **65%–75%** of operating costs—optimize **Feed Cost per kg Fish Gain (`FCR × Price/kg`)**, NEVER bag price alone!',
      'Fry need **~45% Crude Protein** dropping smoothly to **32%–38%** for finishing adult catfish (**28%–32%** Tilapia).',
      'Extruded **Floating Pellets** maximize early visual observation and water quality; **Sinking Pellets** cut costs safely for large finishers.',
      'Use **Pearson Square** subtraction to balance high-protein meals cleanly against energy grains.',
      'Store all feed bags dry off concrete floors (< 90 days shelf age) to prevent deadly **Aflatoxin** liver poisoning.',
    ],
    topicSummary:
      'Smart fish nutrition combines high-protein digestibility, size-matched pellets, Pearson Square ration accuracy, floating-to-sinking cost strategies, and FCR math to maximize net farm profit.',
    practiceQuestions: [
      { question: 'Why do growing fish require MUCH higher dietary crude protein (35%–45%) than adult cattle (12%–15%)?', answer: 'Fish are cold-blooded carnivores/omnivores burning protein efficiently for energy and fast watery muscle growth rather than relying heavily on carbohydrates.', explanation: 'Carbohydrate excess causes fatty fish livers!' },
      { question: 'Define Feed Conversion Ratio (FCR) and state what FCR = 1.2 means practically.', answer: 'Kilograms of dry feed eaten per kg of fish weight gained; FCR 1.2 means fish eat 1.2 kg feed to grow 1.0 kg heavier.', explanation: 'Lower FCR means superior feed efficiency!' },
      { question: 'Why MUST raw soyabeans be roasted or extruded before feeding to catfish?', answer: 'Raw soyabeans contain anti-nutritional **trypsin inhibitors** that block protein digestion and stunt growth severely.', explanation: 'Heat destroys trypsin inhibitors cleanly!' },
      { question: 'Calculate FCR if 600 kg feed grows fish from 20 kg initial biomass up to 520 kg harvest biomass.', answer: '1.20.', explanation: 'Net weight gained = 520 − 20 = 500 kg; FCR = 600 ÷ 500 = 1.20.' },
      { question: 'Give ONE key nutritional disorder caused by missing Vitamin C inside indoor catfish diets.', answer: 'Broken-back syndrome (scoliosis/lordosis curved spines, soft skulls, and poor wound healing).', explanation: 'Include stabilized Vitamin C premix in all concrete/tarpaulin tank feeds!' },
      { question: 'Why should farmers NEVER buy heavily discounted mouldy caked feed bags?', answer: 'Moulds produce lethal **Aflatoxins** causing liver degeneration, stunted growth, and sudden unexplained mortalities.', explanation: 'Store bags raised on wooden pallets in dry cool stores!' },
    ],
  },
  {
    id: 'sss-fisheries-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'Second Term',
    order: 15,
    title: 'Growth Sampling & Sorting (Grading)',
    summary: 'Tracking Live Pond Performance Monthly: Net Sampling Protocol, Average Body Weight (ABW), Condition Factor, Size-Grading Tools & Stopping Catfish Shooter Cannibalism.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Think every fish stocked at **10 grams** in March grows at the exact same speed through June? Think again! Inside every catfish pond, genetic champions surge ahead into giant **“Shooters”** twice as fat as timid siblings—then quietly swallow smaller pond-mates whole! Regular **Growth Sampling & Size Sorting (Grading)** stops hidden cannibalism AND updates exact feed rations accurately!',
    definitions: [
      { term: 'Growth Sampling', meaning: 'Capturing a gentle representative random sample (`30–100 fish`) every **14–30 days** to measure mean weight, inspect gills/skin health, and recalculate new daily feed weights.' },
      { term: 'Average Body Weight (ABW)', meaning: 'Total sample weight divided by exact number of fish weighed (`grams/fish`), tracking growth trajectory cleanly against standard breed benchmarks.' },
      { term: 'Grading / Sorting', meaning: 'Separating pond populations cleanly into uniform **Small, Medium, and Large (Shooter)** size classes stocked into separate ponds/hapas.' },
      { term: 'Shooters (Jumpers / Cannibals)', meaning: 'Fast-growing dominant juvenile catfish whose wide mouth gapes allow swallowing smaller tank-mates—causing mysterious silent "missing fish" drops!' },
      { term: 'Condition Factor (`K`)', meaning: 'Plumpness wellness index (`K = 100 × W ÷ L³`) verifying whether fish grow fat and muscular or turn thin and big-headed from starvation or worms!' },
    ],
    formulas: [
      { label: 'Average Body Weight & Biomass Sampling Math', expression: 'ABW (g) = Sample Total Weight (g) ÷ Sample Fish Count;   Total Biomass = ABW × Estimated Live Count!', notes: 'Wait: ALWAYS weigh a **tared water bucket first** (`Zero/Tare` button on scale) so wet fingerlings never flop bare on dry pans!' },
      { label: 'Fulton’s Condition Factor (`K`)', expression: 'K  =  (100 × Weight in grams)  ÷  (Total Length in cm)³', notes: 'For healthy plump *Clarias/Tilapia*, `K` sits cleanly near **0.8 – 1.8+** (falling low warns of poor feed or illness!).' },
    ],
    sections: [
      {
        heading: 'Running Stress-Free Bi-Weekly Sampling Without Killing Fish',
        paragraphs: [
          'Sampling clumsily under scorching afternoon heat does more harm than good! Follow the clean **Cool Dawn Sampling Protocol**: (1) **Fast fish gently that morning** (*full bellies vomit feed and burn huge oxygen during net stress!*); (2) Catch ~50 random fish cleanly across multiple pond zones using a knotless soft seine/scoop net (*not ONLY greedy corner bullies at feeding time, which biases ABW upward artificially!*); (3) Weigh gently inside a **pre-tared half-filled water bowl**; (4) Inspect 5–10 fish eyes, fins, mucus skin, and bright red gills closely; and (5) Return swiftly to pond water and feed lightly ONLY hours later once calm!',
        ],
      },
      {
        heading: 'Size-Grading Techniques to Eliminate Cannibalism & Boost Uniform Harvests',
        paragraphs: [
          'Even mild size differences ruin feed distribution: giant shooters knock shy small fish completely away from surface pellets, widening gaps daily until big mouths swallow whole brothers! Install clean **Slotted Plastic/Aluminium Grader Boxes** floating inside ponds: small fish slip downward cleanly through calibrated bottom slots while big **Shooters** remain smoothly inside the basket to carry straight into a dedicated "Fast-Track Tank"!',
          'Grade catfish intensively **3–4 times** during early growth (Weeks 3, 6, 10, and Month 3)—the moment all "smalls" sit together without scary big bullies hovering overhead, their timid appetite explodes immediately!',
        ],
      },
    ],
    typesList: [
      { name: 'Batch Water-Bowl Weighing', description: 'Taring water bucket cleanly on digital scale then counting 50 weighed fish cleanly for fast ABW.', example: '50 fish weigh 4,500 g inside water bowl → ABW = 90 g/fish cleanly without dry stress!' },
      { name: 'Slotted Box Grading (Water Grader)', description: 'Bar-spaced floating basket letting narrow smaller fish swim downward automatically while retaining fat shooters.', example: '6 mm bar gap separates fingerlings effortlessly in water without scraping mucus!' },
      { name: 'Visual Table Sorting (Brood / Table Grade)', description: 'Gentle quick hand separation onto wet foam/tarpaulin tables splitting 400g vs 1kg+ table fish.', example: 'Allows early premium sale of 1.2 kg **Jumbo** stock while smaller 600 g fish finish growing!' },
    ],
    characteristics: [
      'NEVER sample immediately after heavy feeding or during blazing noon heat (`> 32°C`).',
      'Always sample from **multiple spots**—corner-trap samples capture bold heavy feeders exclusively, inflating feed estimates falsely!',
      'Keep hands, bowls, and sorting tables dripping wet so fragile protective skin mucus stays intact.',
      'Give calm clean water exchange or mild anti-stress salt bath (**1–3 g/L** temporary dip) after heavy sorting if gills look slightly flared.',
    ],
    advantages: [
      'Slashes mysterious catfish cannibalism ("ghost shortages") dramatically down toward zero.',
      'Reveals exact **ABW** and **FCR** early so farmers adjust pellet sizes (`2 mm → 3 mm → 4 mm`) right on schedule.',
      'Lets timid smaller cohorts grow swiftly once freed from greedy dominating shooters.',
    ],
    disadvantages: [
      'Sloppy dry-hand rough grading triggers nasty bacterial skin ulcers and white fungal patches 48 hours later!',
      'Requires extra separated holding tanks, hapas, or partitioned net cages to keep sorted sizes apart cleanly.',
      'Over-frequent sorting every few days stunts fish growth momentarily through repeated stress.',
    ],
    table: {
      title: 'Growth Tracking & Sorting Milestones (Typical Catfish Cycle)',
      headers: ['Age Post-Stock', 'Expected Weight Range', 'Recommended Action', 'Target Pellet Size'],
      rows: [
        ['Day 1 (Fingerling)', '5 – 12 g', 'Acclimatize + baseline initial ABW', '1.5 – 2.0 mm Starter'],
        ['Week 4', '30 – 65 g', 'Grade Shooters out! Sample ABW & update ration', '2.0 – 3.0 mm'],
        ['Week 8–10', '150 – 280 g', '2nd Grade + evaluate FCR & water exchange', '4.0 – 4.5 mm'],
        ['Month 4–5', '800 – 1,200+ g', 'Partial/Full Harvest Grading for premium markets!', '6.0 – 9.0 mm Finisher'],
      ],
    },
    diagram: {
      title: 'Slotted Floating Box Grader Mechanics (In-Water Sorting)',
      ascii:
        '  ~~~~~~ [Floating Slotted Grader Basket] ~~~~~~\n' +
        '         │  Big Shooters STAY INSIDE!   │  ──► Move to Jumbo Tank!\n' +
        '         └───┬───┬───┬───┬───┬───┬───┬──┘  (Calibrated Bar Gap)\n' +
        '             ▼   ▼   ▼   ▼   ▼   ▼   ▼      Small Fish Swim Down Safely Free!',
      description: 'Stress-minimizing underwater bar-grader separating wide-bodied shooters without exposing fish to dry air.',
    },
    workedExamples: [
      {
        problem: 'During Month-2 cool morning sampling of a **2,000-fish** pond (`1,920` estimated survivors), a **tared water bucket** rises cleanly by **9,600 g** after adding **60 random fish**. Compute (a) **Average Body Weight (ABW)**, (b) **Total Pond Biomass**, and (c) **Daily Feed Ration at 3.5% body weight**.',
        steps: [
          '(a) `ABW = 9,600 g ÷ 60 fish` = **160 g per fish (`0.16 kg`)**.',
          '(b) `Total Biomass = 1,920 × 0.16 kg` = **307.2 kg**.',
          '(c) `Daily Feed = 307.2 kg × 3.5%` = **10.75 kg/day** (upgrade calmly from 3 mm to **4 mm pellets**!).',
        ],
        answer: '**ABW = 160 g**; **Biomass = 307.2 kg**; **Daily Feed = 10.75 kg/day**.',
      },
      {
        problem: 'Check the Condition Factor (`K`) of a sampled catfish measuring **20 cm long** and weighing **120 g** (`K = 100 × W ÷ L³`). Does this fish appear healthy plump or emaciated?',
        steps: [
          '`L³ = 20 × 20 × 20` = **8,000 cm³**.',
          '`K = (100 × 120) ÷ 8,000` = `12,000 ÷ 8,000` = **1.50**!',
          'Since healthy plump catfish sit comfortably between **0.8 and 1.8+**, `K = 1.50` proves solid muscular well-fed growth!',
        ],
        answer: '**K = 1.50**—confirming plump, healthy, well-nourished muscle growth!',
      },
    ],
    keyPoints: [
      'Sample fish gently every **14–30 days** at cool dawn inside **pre-tared water buckets** after skipping morning feed.',
      'Capture random fish across multiple zones so bold corner feeders do not skew **ABW** artificially high.',
      'Size-grade catfish **3–4 times** using submerged **slotted bar graders** to halt sibling cannibalism cleanly.',
      'Always wet hands/nets/tables cleanly to preserve protective skin mucus against post-sorting fungus.',
      'Track **ABW** and **Condition Factor (`K`)** steadily to adjust pellet sizes and spot hidden starvation early.',
    ],
    topicSummary:
      'Disciplined bi-weekly water-bowl sampling and timely slotted-box grading prevent costly catfish cannibalism, reveal true FCR performance early, and keep feeding budgets accurate right to harvest.',
    practiceQuestions: [
      { question: 'Why should ponds skip their morning meal on Sampling or Grading Day?', answer: 'Full stomachs demand heavy oxygen and vomit decaying pellets inside holding bowls, stressing and suffocating netted fish rapidly.', explanation: 'Resume light feeding hours later once water calms.' },
      { question: 'What is a Catfish "Shooter", and why must it be separated promptly?', answer: 'A fast-growing dominant fish outpacing siblings; separated cleanly because large shooters eat smaller siblings whole and bully shy fish away from pellets.', explanation: 'Grading lets both cohorts thrive peacefully!' },
      { question: 'Calculate ABW if 40 sampled fish add 3,200 g inside a tared water basin.', answer: '80 g per fish.', explanation: '3,200 ÷ 40 = 80 g.' },
      { question: 'Explain how a Slotted Grader Basket protects fish mucus better than dry hand-sorting on grass.', answer: 'Sorting happens gently submerged in cool pond water using smooth spaced bars—avoiding dry grass friction and frantic flapping bruises.', explanation: 'Dramatically slashes post-sorting bacterial rot!' },
      { question: 'Compute Condition Factor `K` for a 10 cm fingerling weighing 10 g (`K = 100W ÷ L³`).', answer: '1.00.', explanation: '(100 × 10) ÷ 10³ = 1,000 ÷ 1,000 = 1.00.' },
      { question: 'Why is sampling fish ONLY from the feeding corner statistically misleading?', answer: 'Aggressive big bullies crowd feeding corners first—producing falsely high ABW estimates that trick farmers into overfeeding the whole pond!', explanation: 'Net across deep and middle zones evenly!' },
    ],
  },
  {
    id: 'sss-fisheries-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-fisheries',
    term: 'Second Term',
    order: 16,
    title: 'Common Fish Diseases & Parasites',
    summary: 'Aquaculture Biosecurity & Health: Snieszko Disease Triad, Bacterial Septicaemia/Ulcers, Saprolegnia Fungal Cotton, Ich White-Spot & Anchor Worms, Plus Prevention First!',
    readMinutes: 16,
    notes: [],
    introduction:
      'In aquaculture, **An Ounce of Clean Water Beats a Tonne of Antibiotics!** Pathogens like *Aeromonas* bacteria and *Saprolegnia* fungi float quietly in virtually every normal pond—only exploding into devastating epidemics when **bad water, overcrowding, or rough handling** crush fish immunity! Mastering the **Disease Triad**, key symptoms, and **Biosecurity** keeps stocks healthy without pouring unsafe chemicals into food!',
    definitions: [
      { term: 'Snieszko Disease Triad', meaning: 'Principle showing clinical fish disease erupts ONLY when three triggers collide simultaneously: **Susceptible Host (Stressed Fish) + Virulent Pathogen + Stressful Poor Environment**!' },
      { term: 'Bacterial Haemorrhagic Septicaemia (*Aeromonas*)', meaning: 'Deadly opportunistic bacterial outbreak producing bloody red fin bases, swollen pop-eyes (**exophthalmia**), fluid-filled bellies (**dropsy**), and ragged bleeding skin ulcers.' },
      { term: 'Saprolegniasis (Cotton-Wool Fungus)', meaning: 'White/grey cottony furry tufts growing rapidly atop wounded bruised skin, scraped mucus patches, or dead eggs—typically invading AFTER rough grading or chilling!' },
      { term: 'Ich (*Ichthyophthirius* / White-Spot)', meaning: 'Microscopic ciliate parasite embedding beneath skin/gills looking like tiny **sprinkled salt grains**, making fish rub frantically ("flashing") against tank walls!' },
      { term: 'Biosecurity & Quarantine', meaning: 'Farm hygiene barrier protecting healthy stock: disinfecting boots/nets in salt/iodophor baths and isolating incoming new fish **14–21 days** before mixing!' },
    ],
    formulas: [
      { label: 'Classic Safe Salt Bath Treatment Rule', expression: 'Prolonged Pond / Tank Salt Bath: 1–3 g/L (1–3 kg / 1,000 L);   Short 5-Min Stress Dip: 10–20 g/L (Watch Closely!)', notes: 'Wait: Common **Non-Iodized Table/Industrial Salt (`NaCl`)** strips external skin slime parasites safely while soothing osmotic shock!' },
      { label: 'Zero-Antibiotic Withdrawal Safety Rule', expression: 'NEVER harvest & sell drug-treated fish inside mandatory **14–28 Day Withdrawal Window**!', notes: 'Antibiotic residues inside marketed catfish endanger Nigerian human consumers and trigger export bans!' },
    ],
    sections: [
      {
        heading: 'Diagnosing Viral, Bacterial, Fungal & Parasitic Outbreaks Early',
        paragraphs: [
          'Healthy fish swim calmly together in smooth schools, dive quickly when shadows pass, feed vigorously, and keep **bright cherry-red gills** and sleek unbroken mucus skin! **Warning Red Flags** demand instant isolation: sluggish **hangers** lingering alone near water inlets, corkscrew erratic spinning, flashing/scratching flanks off tank walls, puffy white cotton tufts (**Fungus**), tiny salt-spot specks (**Ich**), blood-streaked barbels or bloated fluid bellies (**Bacterial *Aeromonas* / Cracked-Head**), or pin-sized copepod **Anchor Worms (*Lernaea*)** dangling visibly off flanks!',
        ],
      },
      {
        heading: 'Why Prevention & Biosecurity Outperform Expensive Drug Cures',
        paragraphs: [
          'Once a catfish stops eating completely, oral antibiotic-coated pellets lie untouched—and dumping harsh banned chemicals (like *Malachite Green* or random veterinary injections) risks wiping out useful pond nitrifying bacteria or poisoning buyers! Smart managers protect ponds proactively: **(1) Buy Certified Clean Seed & Quarantine 14 Days**, **(2) Dip Shared Seine Nets & Boots in Disinfectant Between Ponds** (*NEVER carry wet nets straight from a sick tank into a clean hatchery!*), **(3) Remove Floating Dead Fish Immediately Every Morning** (*carcasses breed millions of bacteria within hours!*), and **(4) Fix Water Oxygen & Ammonia Instantly First**!',
        ],
      },
    ],
    typesList: [
      { name: 'Bacterial Outbreaks (*Aeromonas / Columnaris*)', description: 'Fin rot, bloody red sores, swollen belly dropsy, bulging eyes, and frayed yellowish mouth/saddle patches.', example: 'Triggered rapidly by rotting bottom pellets + low oxygen; halted by clean water + vet-prescribed feed meds!' },
      { name: 'Fungal Infections (*Saprolegnia*)', description: 'Fuzzy white-grey cotton threads colonizing scratches, rough-handled bruises, and dead fish eggs.', example: 'Prevented effortlessly with wet-hand handling + 2 g/L clean salt recovery dips after sorting!' },
      { name: 'External Parasites (*Ich, Trichodina, Lernaea, Argulus*)', description: 'Protozoans and blood-sucking copepods/fish-lice irritating gills and flanks until secondary bacteria invade.', example: 'Fish flash wildly on concrete walls; clean pond sun-drying + quicklime breaks parasite life cycles completely!' },
    ],
    characteristics: [
      'Breaking ANY ONE leg of the **Disease Triad** (especially cleaning poor water!) stops most early outbreaks automatically.',
      'NEVER dump leftover unprescribed human antibiotics (*Ampiclox / Flagyl* overdoses) recklessly into fish water—it breeds resistant superbugs!',
      'Remove dead and hopelessly moribund fish daily inside buried lime-pits—never toss dead fish into streams!',
      'Dedicated colour-coded scoop nets per pond block cross-tank epidemic jumps cleanly.',
    ],
    advantages: [
      'Clean biosecurity + optimal water quality slashes farm disease losses down below **2%–3% per cycle**.',
      'Simple cheap **Non-Iodized Salt (`NaCl`)** heals stress mucus and knocks down many freshwater skin parasites cleanly.',
      'Disinfecting nets, boots, and empty ponds costs pennies compared to losing ₦2,000,000 worth of mature catfish!',
    ],
    disadvantages: [
      'True viral outbreaks (e.g., *Tilapia Lake Virus*) have ZERO chemical cure—relying 100% on strict quarantine and clean broodstock!',
      'Wrong wild dosing of Potassium Permanganate (`KMnO₄`) or Formalin strips dissolved oxygen rapidly, killing stressed fish faster than disease!',
      'Selling treated fish too early leaks harmful antibiotic drug residues directly onto dinner plates.',
    ],
    table: {
      title: 'Quick Field Diagnostic Guide: Symptoms, Agents & First Actions',
      headers: ['Visible Fish Sign', 'Likely Cause Group', 'Immediate Safe Action'],
      rows: [
        ['White cotton tufts on scratches/eggs', 'Fungal (*Saprolegnia*)', 'Isolate; flush clean water + 2–3 g/L mild salt bath; improve handling'],
        ['Bloody fin bases, ulcers, swollen belly', 'Bacterial (*Aeromonas*)', 'Siphon sludge + 50% flush; consult Aquatic Vet before targeted feed med!'],
        ['Sprinkled white salt spots, wall scratching', 'Parasitic (*Ich / Trichodina*)', 'Quarantine! Gentle salt bath + clean tank flush; sun-dry earthen bottom!'],
        ['Broken skull/crooked spine, weak swimming', 'Nutritional (Vit-C) / Ammonia', 'Upgrade fresh stabilized Vit-C balanced diet + purge high ammonia!'],
      ],
    },
    diagram: {
      title: 'Snieszko Epidemiological Disease Triad',
      ascii:
        '                [SUSCEPTIBLE HOST]\n' +
        '               (Crowded / Scraped Fish)\n' +
        '                      /       \\\n' +
        '                     / DISEASE \\\n' +
        '                    /  ERUPTS!  \\\n' +
        '    [PATHOGEN] ────────────────────── [POOR ENVIRONMENT]\n' +
        '  (Bacteria/Fungi)                   (Low DO / High Ammonia)',
      description: 'Disease triangle demonstrating that improving pond environment and lowering host stress prevents pathogens from causing mass outbreaks.',
    },
    workedExamples: [
      {
        problem: 'Two days after rough dry-table grading, **150 juvenile catfish** inside a **2,000-Litre (`2 m³`)** concrete nursery show fluffy white cottony patches around damaged pectoral spines. Diagnose the pathogen and calculate exact **non-iodized salt weight** for a gentle **2 g/L** recovery bath!',
        steps: [
          'Diagnosis: **Secondary *Saprolegnia* Cotton-Wool Fungus** colonizing mucus scratches suffered during rough grading!',
          'Clean 50% bottom water first to strip dirt/ammonia!',
          'Salt needed at **2 g/L** inside `2,000 L`: `2,000 × 2 g = 4,000 g` = **4.0 kg clean dissolved salt** spread evenly across aerated water!',
        ],
        answer: '***Saprolegnia* Fungus** post-grading bruise; flush dirt gently and dissolve **4.0 kg non-iodized salt** evenly into the 2,000 L tank!',
      },
      {
        problem: 'A farmer buys cheap wild river catfish fingerlings and pours them straight into his thriving **10,000-fish commercial grow-out unit** without quarantine. Four days later, fish across ALL four ponds begin scratching walls covered in white salt specks! Identify the biosecurity failure!',
        steps: [
          'Two fatal biosecurity failures collided: (1) mixing unscreened wild fish carrying **Ich (*Ichthyophthirius*) white-spot parasites** without **14–21 day Quarantine**, and (2) sharing wet seine nets across all four ponds!',
          'Enforce strict standalone **Quarantine Tanks** for every outside arrival + separate disinfected gear per tank permanently.',
        ],
        answer: 'Zero **14–21 day Quarantine** on wild stock + cross-pond equipment contamination introduced **Ich White-Spot** farm-wide!',
      },
    ],
    keyPoints: [
      'Disease outbreaks require **Stressed Fish + Pathogen + Bad Environment** colliding together (**Disease Triad**).',
      'Always test and correct **Water Quality (DO, pH, Ammonia)** FIRST—clean water cures mild stress far better than blind chemicals!',
      'Recognize cottony **Saprolegnia fungus**, bloody **Aeromonas ulcers**, salt-spot **Ich parasites**, and visible **Anchor Worms** early.',
      'Practice ironclad **Biosecurity**: quarantine new arrivals 14–21 days, dedicate/disinfect nets between tanks, and bury dead fish promptly.',
      'Respect strict drug withdrawal windows and NEVER dump banned chemicals (*Malachite Green* / random human pills) into food fish!',
    ],
    topicSummary:
      'Effective fish health management prioritizes prevention—clean oxygen-rich water, wet gentle handling, strict quarantine, and targeted biosecurity—stopping costly bacterial, fungal, and parasitic losses before they erupt.',
    practiceQuestions: [
      { question: 'Name all three overlapping circles of the Snieszko Disease Triad.', answer: 'Susceptible Host (fish), Virulent Pathogen (germ/parasite), and Unfavourable/Stressful Environment (bad water/crowding).', explanation: 'Strengthening environment and fish care breaks outbreaks without heavy drugs!' },
      { question: 'Why do fungal cotton patches (*Saprolegnia*) commonly explode 48 hours after careless sorting?', answer: 'Dry hands and rough nets scrape protective mucus skin open, letting water-borne fungal spores anchor onto raw wounds easily.', explanation: 'Always keep hands and tables wet!' },
      { question: 'Calculate non-iodized salt (kg) required for a 2.5 g/L mild bath in a 4,000-Litre tank.', answer: '10.0 kg.', explanation: '4,000 L × 2.5 g/L = 10,000 g = 10.0 kg.' },
      { question: 'Give THREE simple daily Biosecurity rules any small Nigerian farm can enforce for virtually zero cost.', answer: 'Quarantine all newly bought fish 14+ days; disinfect boots & dip nets in salt/bleach between ponds; remove & bury dead fish every morning!', explanation: 'Cheap habits save millions!' },
      { question: 'What is "Flashing" behaviour, and which pathogen group does it warn of?', answer: 'Fish darting sideways and rubbing flanks violently against tank walls or stones—classic irritation from external skin/gill parasites (*Ich / Trichodina*).', explanation: 'Check skin mucus under simple lens or consult a fish vet quickly.' },
      { question: 'Why MUST treated fish NEVER be harvested and sold inside the mandatory Antibiotic Withdrawal Period?', answer: 'Residual active drugs remain inside edible fillets, risking allergies, organ toxicity, and dangerous antibiotic-resistant bacteria in human consumers!', explanation: 'Consumer food safety comes first!' },
    ],
  },
];
