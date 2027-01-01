import type {ExtraSubjectTopic} from '../../types';

export const AGRIC_TERM1_PART2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-agric-t1-2',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'First Term',
    order: 2,
    title: 'Branches & Systems of Farming',
    summary:
      'Detailed study of the major branches of agriculture and Nigerian farming systems—subsistence, commercial, mixed, pastoral, arable, shifting cultivation, and crop rotation.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Farming across Nigeria looks very different depending on rainfall, land size, capital, and family goals. A small backyard vegetable plot in Enugu, a large mechanized maize estate in Kaduna, and a nomadic cattle herd moving across Plateau and Taraba all belong to agriculture, yet they follow completely different systems.\n\nUnderstanding the branches of agriculture helps students see every career path available in food production, engineering, medicine, and trade. Understanding farming systems helps farmers match land use to soil fertility, rainfall, labour, and market demand so yields stay high year after year.',
    definitions: [
      {
        term: 'Farming System',
        meaning:
          'The organized pattern and combination of crops, livestock, tools, labour, and land-management practices used on a farm to achieve food or profit.',
      },
      {
        term: 'Subsistence Agriculture',
        meaning:
          'Small-scale farming practiced mainly to feed the farmer’s immediate family, using simple hand tools, family labour, and little or no purchased chemical inputs.',
      },
      {
        term: 'Commercial Agriculture',
        meaning:
          'Large-scale, capital-intensive farming aimed primarily at selling produce for profit in local or export markets, often using tractors, hybrid seeds, and hired labour.',
      },
      {
        term: 'Mixed Farming',
        meaning:
          'A farming system in which the farmer grows crops and rears farm animals together on the same piece of land so each enterprise supports the other.',
      },
      {
        term: 'Mixed Cropping',
        meaning:
          'Growing two or more different crops simultaneously on the same plot during the same season—for example, planting maize, cassava, and melon together.',
      },
      {
        term: 'Crop Rotation',
        meaning:
          'Growing different classes of crops in a planned sequence on the same piece of land across successive seasons to maintain fertility and break pest cycles.',
      },
      {
        term: 'Shifting Cultivation',
        meaning:
          'A traditional system where a farmer cultivates a plot for two to three years until fertility falls, then abandons it completely to clear a fresh plot elsewhere.',
      },
      {
        term: 'Pastoral Farming',
        meaning:
          'An animal-focused system involving the rearing of grazing livestock (cattle, sheep, goats) on natural grass pastures, either settled (ranching) or moving seasonally (nomadism).',
      },
    ],
    sections: [
      {
        heading: 'Major Branches of Agriculture',
        paragraphs: [
          'Modern agriculture is divided into specialized disciplines so experts can solve problems in soil chemistry, crop breeding, animal health, machinery, and farm finance:',
        ],
        bullets: [
          'Agronomy & Crop Science: Field crop production (maize, rice, yam, cassava, millet), seed breeding, and plant spacing.',
          'Horticulture: Growing vegetables (tomato, pepper, okro), fruits (mango, citrus, plantain), and ornamental flowers for homes and parks.',
          'Soil Science: Studying soil physics, chemistry, fertility testing, fertilizers, and erosion control.',
          'Animal Science & Veterinary Medicine: Breeding, feeding, housing, vaccinating, and treating cattle, goats, poultry, pigs, and rabbits.',
          'Fisheries & Aquaculture: Harvesting rivers/oceans and rearing catfish or tilapia in earthen or concrete ponds.',
          'Forestry & Wildlife Conservation: Managing timber reserves, tree nurseries, windbreaks, and protected national parks.',
          'Agricultural Economics & Extension: Budgeting, farm records, loans, cooperatives, marketing, and teaching farmers improved research methods.',
          'Agricultural Engineering: Designing and maintaining tractors, ploughs, harvesters, pumps, silos, and processing mills.',
        ],
      },
      {
        heading: 'Mixed Farming vs Mixed Cropping vs Crop Rotation',
        paragraphs: [
          'Students often confuse these three terms in WAEC and NECO exams. Remember the exact difference: mixed farming combines crops + animals on one farm; mixed cropping grows two or more crops together at the same time; crop rotation changes crops in order from year to year.',
          'In a classic 4-year Nigerian crop rotation (Yam → Maize → Cowpea/Groundnut → Cassava), deep-rooted and shallow-rooted crops alternate with a legume that fixes atmospheric nitrogen through Rhizobium bacteria in root nodules.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Subsistence Farming',
        description:
          'Small plots (<2 ha) worked with hoe and cutlass using family labour to feed the household; low capital and low yield per hectare.',
        example: 'Small backyard cassava and vegetable plots in rural Nigerian villages.',
      },
      {
        name: 'Commercial Farming',
        description:
          'Large estates using tractors, improved seeds, fertilizers, irrigation, and hired staff to produce high surpluses for sale or export.',
        example: 'Large-scale cocoa estates in Ondo, oil palm plantations in Edo, or rice farms in Kebbi.',
      },
      {
        name: 'Mixed Farming',
        description:
          'Combining crop cultivation with livestock rearing on one farm; animal dung fertilizes soil while crop residues feed livestock.',
        example: 'A Kaduna farm growing maize and sorghum alongside dairy cattle and poultry.',
      },
      {
        name: 'Nomadic Pastoralism & Ranching',
        description:
          'Raising cattle, sheep, and goats on natural pasture. Nomads move seasonally for water and grass; ranches fence and manage herds permanently.',
        example: 'Fulani pastoral herds migrating south during the dry season; Obudu Cattle Ranch.',
      },
      {
        name: 'Monocropping (Monoculture)',
        description:
          'Growing only a single crop species continuously on a large area of land to simplify mechanization and spraying.',
        example: 'A 100-hectare estate growing exclusively sugarcane or exclusively oil palm.',
      },
    ],
    characteristics: [
      'Traditional systems rely on rainfall, hand tools, family labour, and mixed cropping for household food security.',
      'Modern commercial systems depend on specialized machinery, hybrid seeds, credit, organized storage, and market contracts.',
      'Good farming systems protect long-term soil fertility while minimizing risk from pests, drought, and price drops.',
    ],
    advantages: [
      'Mixed farming recycles crop stalks into animal feed and converts animal dung into free organic manure.',
      'Mixed cropping provides continuous ground cover against erosion and insures the farmer if one crop fails.',
      'Crop rotation controls soil-borne pests and weeds naturally while replenishing nitrogen through legumes.',
      'Commercial farming creates high food output, lowers unit cost, and earns export revenue.',
    ],
    disadvantages: [
      'Subsistence farming rarely lifts families out of poverty or supplies enough food for Nigeria’s growing cities.',
      'Monocropping speeds up pest outbreaks and exhausts specific soil nutrients rapidly.',
      'Shifting cultivation wastes large tracts of forestland and cannot work where population density is high.',
      'Commercial farming requires heavy capital for tractors, diesel, land clearing, and skilled labour.',
    ],
    table: {
      title: 'Subsistence Farming vs Commercial Farming',
      headers: ['Feature', 'Subsistence Farming', 'Commercial Farming'],
      rows: [
        ['Main Purpose', 'Feed the farmer and family', 'Sell produce locally or export for profit'],
        ['Farm Size', 'Small, often scattered plots', 'Very large, contiguous estates'],
        ['Tools & Power', 'Cutlass, hoe, human muscle', 'Tractors, planters, combine harvesters'],
        ['Labour Source', 'Mostly unpaid family labour', 'Skilled and paid hired workers'],
        ['Capital Required', 'Very low', 'High (often uses bank loans/investment)'],
        ['Crop Pattern', 'Mixed cropping (many crops together)', 'Often monocropping or specialized enterprises'],
        ['Yield & Surplus', 'Low yield; little or nothing left to sell', 'Very high yield and large market surplus'],
      ],
    },
    workedExamples: [
      {
        problem:
          'Design a practical 4-year crop rotation plan using Yam, Maize, Cowpea, and Cassava, and explain the scientific reason behind placing Cowpea after Maize.',
        steps: [
          'Year 1: Yam (deep-rooted heavy feeder, clears land well).',
          'Year 2: Maize (shallow-rooted cereal using remaining surface nutrients).',
          'Year 3: Cowpea (legume with Rhizobium root nodules that fix nitrogen back into the soil).',
          'Year 4: Cassava (hardy deep-rooted crop tolerating lower fertility before repeating).',
        ],
        answer: 'Year 1 Yam → Year 2 Maize → Year 3 Cowpea → Year 4 Cassava. Cowpea restores soil nitrogen depleted by yam and maize.',
      },
    ],
    keyPoints: [
      'Agriculture spans crops, horticulture, soil science, livestock, veterinary medicine, fisheries, forestry, economics, and engineering.',
      'Subsistence feeds the family with simple tools; commercial sells for profit using high capital and machines.',
      'Mixed farming combines crops + livestock; mixed cropping mixes 2+ crops at once; crop rotation changes crops by season.',
      'Always include at least one legume (cowpea, groundnut, soybean) in a crop rotation to replenish nitrogen.',
    ],
    topicSummary:
      'Nigeria’s agricultural sector consists of diverse branches and farming systems shaped by land, capital, climate, and family needs. Choosing the right system—such as crop rotation or mixed farming—protects soil fertility, breaks pest cycles, and boosts both household food security and farm profit.',
    practiceQuestions: [
      {question: 'State four major differences between subsistence and commercial agriculture.', answer: 'Purpose (family food vs profit sale), farm size (small vs large), tools (hand tools vs tractors/machines), and capital/labour (low/family vs high/hired).'},
      {question: 'Differentiate clearly between mixed farming and mixed cropping.', answer: 'Mixed farming raises crops and livestock together on one farm; mixed cropping grows two or more different crops simultaneously on the same plot.'},
      {question: 'Why must a legume be included in a good crop rotation plan?', answer: 'Legumes host Rhizobium bacteria in their root nodules, which fix atmospheric nitrogen into soil nitrates, restoring fertility.'},
      {question: 'Give two reasons why shifting cultivation is no longer practical in densely populated parts of Nigeria.', answer: 'Land scarcity prevents farmers from leaving plots fallow for long periods, and repeated clearing destroys forests and habitats.'},
      {question: 'State three advantages of mixed farming.', answer: 'Animal dung supplies free manure for crops, crop residues feed livestock, and the farmer earns steady year-round income from both sources.'},
    ],
  },
  {
    id: 'ng-agric-t1-5',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'First Term',
    order: 5,
    title: 'Simple Farm Tools & Maintenance',
    summary:
      'Identification, exact functions, parts, safe handling, and rust-prevention maintenance of common Nigerian hand tools used on school and smallholder farms.',
    readMinutes: 14,
    notes: [],
    introduction:
      'Simple farm tools are handheld instruments powered by human muscle. Across most Nigerian schools and smallholder farms, tools such as the cutlass, hoe, rake, spade, shovel, watering can, wheelbarrow, and secateurs perform almost every daily operation from bush clearing to harvesting and nursery watering.\n\nUsing the right tool makes farm work faster, safer, and cleaner. Just as importantly, caring properly for metal blades and wooden handles prevents rust, breakage, accidents, and wasted money replacing damaged tools every planting season.',
    definitions: [
      {
        term: 'Simple Farm Tool',
        meaning:
          'A handheld agricultural implement operated directly by human energy without fuel, motors, or animal traction.',
      },
      {
        term: 'Rusting (Corrosion)',
        meaning:
          'The reddish-brown chemical reaction (oxidation) between iron or steel blades, water, and oxygen in air that gradually weakens and eats away metal tools.',
      },
      {
        term: 'Secateurs',
        meaning:
          'Strong handheld pruning shears with curved blades used for trimming branches, cutting flower stems, and pruning cocoa or citrus twigs.',
      },
      {
        term: 'Hand Trowel',
        meaning:
          'A small boat-shaped digging blade with a short wooden handle used for lifting seedlings carefully during transplanting in nursery beds.',
      },
      {
        term: 'Head Pan',
        meaning:
          'A wide, shallow metal or plastic bowl used on farms for carrying soil, harvested grains, tubers, manure, or mortar.',
      },
      {
        term: 'Dibber',
        meaning:
          'A pointed wooden or metal peg pressed into moist soil to make neat, uniform holes for sowing seeds or setting out cuttings.',
      },
    ],
    sections: [
      {
        heading: 'Grouping Farm Tools by Operation',
        paragraphs: [
          'Grouping tools by the job they perform makes them easier to identify in practical WAEC and BECE oral/specimen exams:',
        ],
        bullets: [
          'Cutting & Clearing Tools: Cutlass (machete) for clearing bush and harvesting yam/maize stalks; axe for felling trees and splitting firewood; sickle for harvesting rice and cutting grass.',
          'Digging & Tillage Tools: West African hoe (for making heaps, ridges, and weeding), spade (flat blade for digging straight trenches and turning compost), shovel (curved scoop for moving loose sand or manure), pickaxe (breaking hard stony soil).',
          'Levelling & Gathering Tools: Rake (breaking clods, levelling seedbeds, gathering dry weeds), garden fork (loosening hard soil and turning compost heaps).',
          'Nursery & Planting Tools: Hand trowel (transplanting seedlings with root ball intact), watering can with rose (gentle sprinkler watering), dibber (making seed holes).',
          'Transporting & Harvesting Tools: Wheelbarrow (moving heavy fertilizer bags, harvest baskets, or manure), head pan, pruning saw, secateurs, bud-grafting knife.',
        ],
      },
      {
        heading: 'General Maintenance & Safe Storage Rules',
        paragraphs: [
          'Iron tools rust quickly during Nigeria’s rainy season if dumped on damp soil overnight. Follow this strict after-use routine on every school farm:',
        ],
        bullets: [
          'Wash off mud, wet soil, and plant sap with clean water right after work, then wipe dry with a cloth or dry in the sun.',
          'Rub a thin film of used engine oil, palm oil, or grease over iron/steel blades to block oxygen and moisture (prevents rust).',
          'Sharpen blunt cutlass, hoe, and axe blades with a metal file or whetstone so they cut cleanly with less effort.',
          'Tighten loose bolts, nuts, and wooden handle wedges before starting work so blades never fly off during swinging.',
          'Store wooden handles upright or hanging inside a dry, ventilated tool shed—away from rain, termites, and direct ground moisture.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Cutting Tools',
        description: 'Bladed implements designed for slashing weeds, clearing bush, felling wood, or pruning stems.',
        example: 'Cutlass, axe, sickle, pruning saw, secateurs.',
      },
      {
        name: 'Tillage & Digging Tools',
        description: 'Strong broad blades or prongs used to break, turn, loosen, or heap soil.',
        example: 'Hoe, spade, shovel, pickaxe, garden fork.',
      },
      {
        name: 'Watering & Nursery Tools',
        description: 'Lightweight precision tools that protect delicate roots and young seedlings.',
        example: 'Watering can (with rose), hand trowel, hand fork, dibber.',
      },
      {
        name: 'Haulage & Transport Tools',
        description: 'Containers and wheeled frames reducing back strain when carrying bulky farm inputs or harvests.',
        example: 'Wheelbarrow, head pan, woven harvest basket.',
      },
    ],
    characteristics: [
      'Lightweight, portable, and simple enough for one person to operate and repair.',
      'Constructed mostly from forged steel/iron working ends fitted securely onto hardwood handles.',
      'Low purchase price requiring zero diesel, electricity, or complex spare parts.',
    ],
    advantages: [
      'Affordable for rural smallholders and school farms with tight budgets.',
      'Works easily on steep slopes, stumpy forest plots, and tiny backyard beds where tractors cannot enter.',
      'Easy to operate without specialized mechanical training.',
    ],
    disadvantages: [
      'Slow work rate—requires heavy human effort and many hours to clear one hectare.',
      'Limited digging depth compared with tractor-mounted ploughs.',
      'Causes physical fatigue and hand blisters during prolonged peak planting seasons.',
    ],
    table: {
      title: 'Common Nigerian Farm Tools: Functions & Maintenance',
      headers: ['Tool', 'Primary Farm Use', 'Key Maintenance Step'],
      rows: [
        ['Cutlass (Machete)', 'Clearing bush, weeding, cutting yam stakes, digging small holes', 'Clean sap/mud, sharpen edge with file, oil blade'],
        ['Hoe', 'Making heaps/ridges, weeding between crop rows, tilling soil', 'Wash dry, check handle wedge tightness, oil metal'],
        ['Spade vs Shovel', 'Spade digs straight holes/cuts roots; Shovel scoops loose sand/manure', 'Wash off clay, dry thoroughly, coat blade with grease'],
        ['Rake', 'Breaking clods, levelling seedbeds, collecting cut grass/leaves', 'Remove tangled debris, straighten bent tines, hang dry'],
        ['Watering Can', 'Sprinkling water gently on seedbeds and nursery seedlings', 'Empty water, rinse rose holes to stop blocking, invert to dry'],
        ['Wheelbarrow', 'Moving manure, fertilizer bags, soil, and harvested tubers', 'Grease wheel axle, inflate tyre properly, paint chipped metal'],
        ['Secateurs', 'Pruning woody stems, flowers, and cocoa/citrus branches', 'Wipe resin off blades, oil pivot bolt, close safety catch'],
      ],
    },
    workedExamples: [
      {
        problem: 'A student notices a classmate leaving a wet iron hoe lying on bare grass overnight after weeding. State two defects this will cause and how to prevent them.',
        steps: [
          'Moisture + oxygen in the air will oxidize the iron blade, causing rust.',
          'Damp ground moisture will weaken and rot the wooden handle or attract termites.',
          'Prevention: wash clean, dry completely, apply a thin coat of oil/grease to the blade, and hang it inside a dry store.',
        ],
        answer: 'Rusting of the iron blade and rotting/termite damage of the wooden handle. Prevent by washing, drying, oiling metal, and storing upright in a dry shed.',
      },
    ],
    keyPoints: [
      'A spade has a flat cutting blade for digging straight trenches; a shovel has a curved scooped blade for lifting loose materials.',
      'Rust occurs when iron contacts both water and oxygen; oiling, drying, and painting metal stop rust.',
      'Never run with sharp cutlasses, and always check that hoe/axe heads are firmly wedged before swinging.',
      'Use a watering can fitted with a perforated rose on seedbeds so heavy streams do not wash seeds away.',
    ],
    topicSummary:
      'Simple hand tools power everyday Nigerian smallholder and school farming. Knowing each tool’s exact function—and practicing consistent cleaning, drying, sharpening, tightening, and oiling—extends tool life, prevents farm accidents, and saves replacement money.',
    practiceQuestions: [
      {question: 'State the exact difference between a spade and a shovel.', answer: 'A spade has a flat rectangular blade used for cutting soil and digging neat straight-walled holes, whereas a shovel has a curved scooped blade for lifting and throwing loose soil, sand, or manure.'},
      {question: 'Give four maintenance practices for metal farm tools.', answer: 'Wash mud off immediately, dry thoroughly, rub oil or grease on metal parts to prevent rust, and sharpen blunt cutting edges with a file.'},
      {question: 'Why must a watering can have a perforated rose when watering newly sown nursery seeds?', answer: 'It breaks the water stream into fine droplets like gentle rain so seeds and seedlings are not washed out of the soil.'},
      {question: 'Which tool is best suited for lifting tomato seedlings gently from a nursery tray?', answer: 'Hand trowel.'},
      {question: 'Explain why wooden tool handles should be stored off damp earth.', answer: 'Constant contact with damp soil causes wood to swell, rot from fungi, and suffer termite attacks.'},
    ],
  },
  {
    id: 'ng-agric-t1-6',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'First Term',
    order: 6,
    title: 'Farm Machinery (Tractor, Plough, Harrow & Implements)',
    summary:
      'How agricultural mechanization works: tractor parts, primary and secondary tillage implements (plough, harrow, ridger), planters, sprayers, harvesters, and daily servicing.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Agricultural mechanization replaces heavy human muscle with engine-powered machinery so one farmer can cultivate dozens or hundreds of hectares on time before the planting rains pass. At the centre of modern Nigerian farm mechanization is the diesel tractor, which pulls, pushes, or powers specialized attachments called implements through its three-point hitch and Power Take-Off (PTO) shaft.',
    definitions: [
      {
        term: 'Farm Mechanization',
        meaning:
          'The use of engine-powered machines and precision implements instead of manual hand tools to perform farm operations rapidly and uniformly.',
      },
      {
        term: 'Primary Tillage',
        meaning:
          'The first deep breaking, cutting, and turning of compacted virgin or fallow soil using heavy implements like the disc plough or mouldboard plough.',
      },
      {
        term: 'Secondary Tillage',
        meaning:
          'Follow-up soil cultivation done after ploughing to break large clods into a fine, smooth seedbed—typically performed with a disc harrow or spike-tooth harrow.',
      },
      {
        term: 'Power Take-Off (PTO)',
        meaning:
          'A spinning splined shaft at the rear of a tractor that transfers engine rotation directly to attached machines such as rotary slashers, pumps, or seed broadcasters.',
      },
      {
        term: 'Three-Point Hitch',
        meaning:
          'The hydraulic linkage system at the back of a tractor (two lower lift arms and one top link) that raises, lowers, and stabilizes attached implements.',
      },
      {
        term: 'Combine Harvester',
        meaning:
          'A large self-propelled machine that simultaneously cuts, threshes, winnows, and bags mature cereal crops like wheat, rice, or maize in one single field pass.',
      },
    ],
    sections: [
      {
        heading: 'Core Tractor-Coupled Implements',
        paragraphs: [
          'A bare tractor cannot till or plant by itself. Its strength comes from attaching the right implement in the proper sequence:',
        ],
        bullets: [
          'Disc Plough: Heavy concave rotating steel discs that slice, lift, and invert hard soil—preferred over mouldboard ploughs in Nigeria because discs roll smoothly over hidden tree stumps and stones without snapping.',
          'Mouldboard Plough: Curved solid steel share that turns soil cleanly upside down, burying weeds and crop residues completely; best on deep, stone-free, stump-free soils.',
          'Disc Harrow: Rows of smaller scalloped discs set at angles to crush large plough clods, mix in manure/fertilizer, and produce a fine level tilth.',
          'Ridger: Twin mouldboard bodies that scoop loose harrowed soil into neat parallel ridges ready for yam, cassava, maize, or groundnut.',
          'Seed Drill / Planter: Opens furrows at exact depth, drops seeds evenly at calibrated spacing, and covers them automatically.',
          'Boom / Knapsack Sprayer: Breaks liquid herbicides or insecticides into fine uniform mist to control weeds and insect pests safely.',
        ],
      },
      {
        heading: 'Daily Tractor Servicing Checks',
        paragraphs: [
          'Expensive tractors break down rapidly if operators skip morning inspections before driving to the field:',
        ],
        bullets: [
          'Check engine oil dipstick level and top up clean recommended oil if below the mark.',
          'Check radiator coolant/water level only when the engine is cool to avoid scalding.',
          'Inspect fuel gauge/tank level and check fuel pipes for leaks.',
          'Check tyre pressure (front steering tyres and rear traction tyres) and tighten loose wheel nuts.',
          'Clean air-cleaner dust bowl and inspect fan belt tension.',
          'Test brakes, steering play, PTO guard cover, and hydraulic lift response before attaching workers or implements.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Primary Tillage Implements',
        description: 'Cut and invert hard unbroken soil deeply to bury surface weeds and loosen roots.',
        example: 'Disc plough, mouldboard plough, chisel plough.',
      },
      {
        name: 'Secondary Tillage Implements',
        description: 'Break large clods after ploughing to create a smooth, crumbly seedbed.',
        example: 'Disc harrow, spike-tooth harrow, spring-tine cultivator, ridger.',
      },
      {
        name: 'Planting & Application Machines',
        description: 'Place seeds, fertilizers, or crop sprays uniformly across wide acreage.',
        example: 'Seed drill, precision maize planter, fertilizer broadcaster, boom sprayer.',
      },
      {
        name: 'Harvesting & Processing Machines',
        description: 'Gather, thresh, shell, or mill ripe crops with minimal grain loss.',
        example: 'Combine harvester, maize sheller, cassava grater, rice mill.',
      },
    ],
    characteristics: [
      'Powered mainly by high-torque diesel engines suited to heavy pulling at low speeds.',
      'Uses large, deeply treaded rear tyres to maximize soil grip and reduce wheel slip.',
      'Hydraulic three-point hitch allows smooth depth control and safe transport along farm roads.',
    ],
    advantages: [
      'Multiplies speed and timeliness—ploughs a hectare in a couple of hours instead of days.',
      'Prepares deeper, more uniform seedbeds that improve root growth and rainwater soaking.',
      'Reduces drudgery and makes farming attractive to educated Nigerian youths.',
      'Lowers post-harvest waste when mechanical shellers, dryers, and harvesters replace slow manual beating.',
    ],
    disadvantages: [
      'Very high purchase price, spare-part cost, and diesel expenses beyond most individual smallholders.',
      'Repeated heavy wheel traffic compacts soil and can worsen erosion on steep slopes.',
      'Requires clean, stump-free fields and trained operators/mechanics.',
      'Displaces unskilled manual farm labourers if alternative agro-processing jobs are unavailable.',
    ],
    table: {
      title: 'Disc Plough vs Mouldboard Plough',
      headers: ['Feature', 'Disc Plough', 'Mouldboard Plough'],
      rows: [
        ['Cutting Part', 'Rotating concave steel discs', 'Fixed curved share and mouldboard'],
        ['Stumpy / Stony Soil', 'Rolls safely over roots and stones', 'Easily catches, bends, or snaps on hidden stumps'],
        ['Soil Inversion', 'Partial inversion; mixes residues', 'Complete inversion; buries weeds cleanly'],
        ['Sticky Clay Soil', 'Scours (cleans) fairly well with scrapers', 'Sticky wet clay clings heavily to plate'],
        ['Best Nigerian Use', 'Savanna & newly cleared forest lands', 'Clean, flat, stone-free, older cultivated estates'],
      ],
    },
    workedExamples: [
      {
        problem: 'A newly cleared farm in Ogun State still contains buried tree roots and hard pebbles. Which primary tillage implement should the farmer hire—a disc plough or a mouldboard plough—and why?',
        steps: [
          'Hidden roots and stones break rigid shares easily.',
          'A disc plough uses circular rolling discs that ride smoothly over obstacles without breaking.',
        ],
        answer: 'Disc plough — its rolling concave discs glide over hidden stumps and stones, reducing breakage and downtime.',
      },
    ],
    keyPoints: [
      'Correct tillage sequence: Land Clearing → Ploughing (Primary) → Harrowing (Secondary) → Ridging → Planting.',
      'The disc plough is preferred over the mouldboard plough on most Nigerian soils due to hidden stumps and stones.',
      'A combine harvester performs cutting, threshing, and winnowing in one single pass.',
      'Always keep PTO safety guards covered and check oil, water, tyres, and brakes every morning.',
    ],
    topicSummary:
      'Farm mechanization multiplies land coverage, speed, and crop uniformity using tractors coupled to ploughs, harrows, ridgers, planters, sprayers, and harvesters. Choosing the right implement for soil conditions—especially disc ploughs on stumpy fields—and performing daily servicing keep machinery reliable, safe, and profitable.',
    practiceQuestions: [
      {question: 'State the correct order of tractor operations from virgin land to planting.', answer: 'Clearing/stumping → Ploughing → Harrowing → Ridging → Planting.'},
      {question: 'Give two reasons why a disc plough is preferred to a mouldboard plough in Nigeria.', answer: 'It rolls over hidden tree stumps and stones without easily breaking, and it handles hard, dry, or slightly sticky soils more reliably.'},
      {question: 'What are the three jobs performed together by a combine harvester?', answer: 'Reaping (cutting), threshing (separating grain), and winnowing (cleaning chaff from grain).'},
      {question: 'Explain the function of the PTO shaft on a tractor.', answer: 'The Power Take-Off shaft transfers rotating mechanical power from the tractor engine to drive attached implements such as slashers or water pumps.'},
      {question: 'List four daily checks a tractor operator must perform before starting work.', answer: 'Check engine oil level, radiator water level (when cool), fuel level, tyre pressure/wheel nuts, and brakes/steering.'},
    ],
  },
  {
    id: 'ng-agric-t1-7',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'First Term',
    order: 7,
    title: 'Land Clearing & Seedbed Preparation',
    summary:
      'Site selection, bush clearing methods (manual, mechanical, burning pros/cons), stumping, tillage types (zero vs conventional), and preparing ridges, mounds, and flat nursery beds.',
    readMinutes: 14,
    notes: [],
    introduction:
      'Good crop yields start long before the first seed touches the ground. Preparing land carefully removes competing weeds and thick bush, loosens compacted soil so roots can breathe and drink rain easily, and shapes clean seedbeds tailored to the specific crop being grown—whether yam heaps, cassava ridges, flat rice paddies, or raised tomato nursery beds.',
    definitions: [
      {
        term: 'Bush Clearing',
        meaning:
          'Cutting down grasses, shrubs, and unwanted trees on a chosen site so sunlight reaches crops and tillage tools can move freely.',
      },
      {
        term: 'Stumping',
        meaning:
          'Digging out and removing underground tree stumps and thick woody roots left behind after felling trees, essential before tractor ploughing.',
      },
      {
        term: 'Seedbed',
        meaning:
          'A carefully loosened, weed-free, levelled area of topsoil—such as a flat bed, raised bed, ridge, or mound—prepared to receive seeds or seedlings.',
      },
      {
        term: 'Tillage',
        meaning:
          'Mechanical manipulation of the soil (digging, ploughing, harrowing, ridging) to improve aeration, water infiltration, weed control, and root penetration.',
      },
      {
        term: 'Zero Tillage (No-Till)',
        meaning:
          'A conservation practice where crops are planted directly into undisturbed soil covered with protective crop mulch after controlling weeds, reducing erosion.',
      },
      {
        term: 'Contour Ridging',
        meaning:
          'Constructing ridges across a sloping field following lines of equal elevation so rainwater slows down and soaks in instead of rushing downhill.',
      },
    ],
    sections: [
      {
        heading: 'Steps in Site Selection & Land Preparation',
        paragraphs: [
          'Before lifting a cutlass or hiring a bulldozer, wise farmers check land suitability and follow a logical sequence:',
        ],
        bullets: [
          'Site Selection: Look for fertile loamy soil, gentle slope (to prevent waterlogging and gully erosion), good sunlight, nearby water source for dry-season irrigation, and road access to markets.',
          'Bush Clearing & Trash Removal: Slash tall grass and undergrowth manually with cutlasses (light bush) or mechanically (heavy commercial estates). Avoid reckless uncontrolled bush burning!',
          'Stumping: Uproot thick stumps with pickaxes, mattocks, or bulldozers so tractor ploughs and hoes do not strike hard roots.',
          'Primary & Secondary Tillage: Dig or plough deeply to turn soil, then break clods into a fine crumbly tilth suitable for seed germination.',
          'Shaping Seedbeds: Form mounds/heaps (yam), long ridges (cassava, maize, groundnut), sunken beds (dry savanna moisture saving), or raised flat beds (vegetables/nurseries in rainy zones).',
        ],
      },
      {
        heading: 'Effects of Bush Burning on Soil',
        paragraphs: [
          'Some farmers burn dry cleared grass because it feels fast and adds a quick layer of wood ash. However, agricultural science warns strongly against repeated bush burning because its long-term damage far outweighs the short-term ash boost:',
        ],
        bullets: [
          'Destroys organic matter (humus) and burns away volatile nitrogen and sulphur as smoke.',
          'Kills beneficial living organisms—earthworms, termites, nitrogen-fixing bacteria, and mycorrhizal fungi.',
          'Leaves topsoil bare and exposed to violent raindrops, causing severe splash and sheet erosion.',
          'Triggers uncontrolled wildfires that destroy neighbouring cocoa/oil palm farms, homes, and electric poles.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Ridges',
        description: 'Long raised parallel strips of loosened topsoil separated by shallow furrows.',
        example: 'Standard for cassava, maize, groundnut, cowpea, and sweet potato across Nigeria.',
      },
      {
        name: 'Mounds / Heaps',
        description: 'Broad cone-shaped piles of rich loose topsoil gathered individually by hoe.',
        example: 'Traditional ideal bed for large yam tubers needing deep soft soil to expand.',
      },
      {
        name: 'Raised Nursery Beds',
        description: 'Rectangular flat-topped beds raised 15–20 cm above ground level with smooth paths around them.',
        example: 'Used for tomato, pepper, cabbage, onion, and oil palm seedlings during the rainy season.',
      },
      {
        name: 'Sunken Beds',
        description: 'Shallow recessed beds dug slightly below surrounding soil level to trap precious irrigation/rain water.',
        example: 'Used in dry northern Nigeria during the harmattan/dry season.',
      },
    ],
    characteristics: [
      'A well-prepared seedbed is loose, airy, weed-free, and finely crumbled near the surface.',
      'Allows rapid seed germination and unobstructed deep root growth.',
      'Balances surface drainage (in wet south) or water capture (in dry north).',
    ],
    advantages: [
      'Proper tillage opens pores for rainwater soaking and oxygen supply to roots.',
      'Buries early weed seeds and exposes soil pest larvae to birds and sunlight.',
      'Ridges and mounds concentrate deep fertile topsoil directly around root and tuber zones.',
      'Zero tillage protects soil humus, cuts fuel/labour costs, and sharply reduces erosion.',
    ],
    disadvantages: [
      'Excessive repeated ploughing breaks down soil crumbs and creates a hard subsurface "plough pan".',
      'Heavy bulldozers used in commercial land clearing scrape away precious dark A-horizon topsoil.',
      'Bush burning causes severe humus loss, air pollution, and wildfire hazards.',
    ],
    table: {
      title: 'Manual Clearing vs Mechanical Clearing vs Bush Burning',
      headers: ['Method', 'Speed & Scale', 'Impact on Topsoil', 'Best Situation'],
      rows: [
        ['Manual (Cutlass & Hoe)', 'Slow; suits <2 ha', 'Very gentle; keeps topsoil intact', 'Smallholder plots, school farms, slopes'],
        ['Mechanical (Bulldozer)', 'Very fast; suits large estates', 'High risk of scraping topsoil if careless', 'Large commercial farms with careful blade height'],
        ['Bush Burning', 'Fast surface cleanup', 'Destroys humus, microbes, and soil cover', 'Not recommended; compost or mulch cleared grass instead'],
      ],
    },
    workedExamples: [
      {
        problem: 'A farmer wants to prepare land on a gently sloping hillside in Enugu for maize. Should the ridges run straight down the slope or across the slope? Explain.',
        steps: [
          'Ridges running straight downhill act like gutters, speeding up rainwater and washing topsoil away into gullies.',
          'Ridges built across the slope (contour ridging) trap rainwater inside each furrow so it slowly soaks into the soil.',
        ],
        answer: 'Across the slope (contour ridging) — this slows runoff, stops erosion, and stores moisture for maize roots.',
      },
    ],
    keyPoints: [
      'Always clear grass into compost piles or use it as protective mulch instead of burning it.',
      'Stumping is compulsory before tractor ploughing so hidden woody roots do not wreck ploughs.',
      'Use raised beds in wet rainy zones to prevent waterlogging; use sunken beds in dry zones to conserve water.',
      'Contour ridges across slopes prevent soil erosion and trap rainwater.',
    ],
    topicSummary:
      'Effective land clearing and seedbed preparation create a clean, loose, aerated root zone matched to local rainfall and crop type. Avoiding destructive bush burning, stumping safely before mechanization, and shaping contour ridges or raised beds protect topsoil fertility for high, reliable harvests.',
    practiceQuestions: [
      {question: 'Explain why stumping must be carried out before tractor ploughing.', answer: 'Tree stumps and thick underground roots can snag, bend, or break expensive ploughs and injure the tractor operator.'},
      {question: 'State four harmful effects of bush burning on agricultural soil.', answer: 'Burns away humus/organic matter, kills beneficial earthworms and microbes, loses nitrogen as smoke, and exposes bare soil to erosion.'},
      {question: 'When should a farmer choose raised beds instead of sunken beds?', answer: 'Raised beds are used in high-rainfall zones or heavy clay soils to drain excess water and stop root rot; sunken beds are used in dry regions to trap and conserve water.'},
      {question: 'What is zero tillage, and name one key advantage of practicing it?', answer: 'Zero tillage plants directly into undisturbed mulched soil without ploughing; it preserves soil structure, saves fuel/labour, and drastically reduces erosion.'},
      {question: 'Why are yam mounds made taller and looser than maize ridges?', answer: 'Yam produces large heavy tubers underground that need deep, soft, loose soil to expand cleanly without bending or hitting hard subsoil.'},
    ],
  },
  {
    id: 'ng-agric-t1-8',
    levelId: 'sss',
    subjectId: 'ng-agric',
    term: 'First Term',
    order: 8,
    title: 'Planting Methods, Seed Rate & Spacing',
    summary:
      'Sexual vs vegetative planting materials, seed viability tests, broadcasting/drilling/dibbling/transplanting, correct planting depth and spacing, and plant-population math.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Even on fertile, well-prepared land, planting poor seeds too closely, too deeply, or at the wrong time ruins yields. Seeds placed too shallow dry out or get eaten by birds; seeds buried too deep run out of food reserves before reaching sunlight. Learning proper planting methods, spacing calculations, and simple viability tests helps farmers get strong, even crop stands from every bag of seed.',
    definitions: [
      {
        term: 'Planting Material',
        meaning:
          'Any healthy part of a plant used to start a new crop—either seeds (sexual) or stems, tubers, suckers, bulbs, and cuttings (vegetative).',
      },
      {
        term: 'Seed Viability',
        meaning:
          'The ability of a seed to remain alive and germinate vigorously when provided with moisture, air, and warmth.',
      },
      {
        term: 'Seed Rate',
        meaning:
          'The exact weight or quantity of seeds required to plant a given area of farmland (usually expressed in kg per hectare).',
      },
      {
        term: 'Plant Spacing',
        meaning:
          'The measured distance kept between crop rows (inter-row) and between adjacent plants along the same row (intra-row).',
      },
      {
        term: 'Supplying (Gapping Up)',
        meaning:
          'Replanting empty holes where original seeds failed to germinate about 1–2 weeks after initial sowing to maintain a full stand.',
      },
      {
        term: 'Thinning',
        meaning:
          'Removing weak extra seedlings from a stand where several seeds were sown together, leaving only the healthiest 1–2 plants to avoid overcrowding.',
      },
    ],
    formulas: [
      {
        label: 'Plant Population (per hectare)',
        expression: 'Population = (10,000 m² ÷ [Row spacing (m) × Intra-row spacing (m)]) × Plants per stand',
        notes: '1 hectare = 10,000 m². Always convert centimetres to metres first (e.g., 75 cm = 0.75 m).',
      },
      {
        label: 'Germination Percentage Test',
        expression: '% Germination = (Number of seeds germinated ÷ Total seeds tested) × 100',
        notes: 'Good commercial seed should test at 85% or higher before planting.',
      },
    ],
    sections: [
      {
        heading: 'Choosing Good Seeds & Simple Viability Testing',
        paragraphs: [
          'Always select clean, plump, pest-free seeds of an improved variety suited to your rainfall zone (e.g., drought-tolerant maize for northern savanna). Test viability cheaply before sowing a large farm:',
        ],
        bullets: [
          'Float Test: Drop seeds in a bucket of clean water. Dense, viable seeds sink to the bottom; hollow, insect-damaged, or dead seeds float and should be discarded.',
          'Rag-Doll / Wet Tissue Test: Place 100 seeds between damp cloths or paper towels for 5–7 days, keeping moist (not flooded). Count how many sprout to compute exact % germination.',
        ],
      },
      {
        heading: 'Main Planting Methods in Nigeria',
        paragraphs: [
          'Different seed sizes and crops require different sowing techniques to save seed and achieve uniform growth:',
        ],
        bullets: [
          'Broadcasting: Scattering small seeds evenly by hand or spinner across a prepared surface and raking lightly. Fast for millet, rice, or cover-crop grasses, but uses extra seed and makes weeding harder.',
          'Drilling: Dropping seeds continuously in shallow parallel rows (furrows) and covering evenly—common for wheat, beans, and rice.',
          'Dibbling / Precision Planting: Pressing a dibber or hoe tip into soil at exact measured spacing and dropping 1–3 seeds per hole—standard for maize, cowpea, okro, and groundnut.',
          'Transplanting: Growing delicate small seeds first in a shaded nursery bed (tomato, pepper, cabbage, oil palm) and moving strong seedlings to the main field in cool late afternoon.',
          'Vegetative Planting: Setting cassava stem cuttings (slanted at ~45°), yam setts, sweet potato vines, or plantain suckers directly into moist soil.',
        ],
      },
    ],
    typesList: [
      {
        name: 'Broadcasting',
        description: 'Scattering seeds widely by hand over prepared land without strict rows.',
        example: 'Upland rice, millet, pasture grasses, and green manure seeds.',
      },
      {
        name: 'Drilling',
        description: 'Placing seeds continuously inside neat shallow rows for easy hoe weeding.',
        example: 'Soybean, cowpea, and mechanized wheat/rice farms.',
      },
      {
        name: 'Dibbling / Hill Planting',
        description: 'Placing 2–3 seeds into measured holes at exact inter-row and intra-row spacing.',
        example: 'Maize (75 cm × 25 cm or 75 cm × 50 cm), groundnut, melon.',
      },
      {
        name: 'Transplanting',
        description: 'Moving young healthy seedlings from protected nursery beds into permanent field beds.',
        example: 'Tomato, pepper, garden egg, onion, cocoa, oil palm.',
      },
    ],
    characteristics: [
      'Rule of thumb for planting depth: bury seeds about 2 to 3 times their own diameter.',
      'Plant at the onset of steady rains (or under irrigation) so sprouting seeds do not dry out.',
      'Late afternoon/cloudy days are best for transplanting to reduce wilting shock.',
    ],
    advantages: [
      'Correct spacing gives every plant fair sunlight, air, water, and root nutrients—boosting yields.',
      'Neat rows make weeding, spraying, and harvesting far faster.',
      'Pre-testing seed germination prevents wasting land and labour on dead seed lots.',
    ],
    disadvantages: [
      'Broadcasting wastes large quantities of expensive seed and encourages tangled crowding.',
      'Over-close spacing produces tall, thin stems, poor flowering, and rapid fungal spread.',
      'Over-wide spacing leaves bare soil exposed to sunlight, weeds, and rain erosion.',
    ],
    table: {
      title: 'Recommended Nigerian Crop Spacing & Planting Material',
      headers: ['Crop', 'Planting Material', 'Typical Spacing', 'Depth / Notes'],
      rows: [
        ['Maize', 'Dry grain seed', '75 cm × 25 cm (1 plant) or 75 cm × 50 cm (2 plants)', '3–5 cm deep; thin at 2 weeks'],
        ['Cassava', 'Healthy stem cutting (20–25 cm)', '1 m × 1 m', 'Slant at 45° with 2/3 buried'],
        ['Yam', 'Yam sett / mini-sett', '1 m × 1 m on mounds/ridges', 'Place cut side up, cover 8–10 cm'],
        ['Cowpea (Beans)', 'Viable seed', '75 cm × 25 cm', '2–3 cm deep; avoid waterlogging'],
        ['Tomato / Pepper', 'Nursery seedlings (4–6 weeks)', '60 cm × 45 cm', 'Transplant in cool evening & water'],
      ],
    },
    workedExamples: [
      {
        problem: 'Calculate the total number of cassava stands that can be planted on a 1-hectare (10,000 m²) farm at a spacing of 1 m × 1 m (1 cutting per stand).',
        steps: [
          'Area of 1 stand = 1 m × 1 m = 1 m².',
          'Area of 1 hectare = 10,000 m².',
          'Total stands = 10,000 ÷ 1 = 10,000 stands.',
        ],
        answer: '10,000 cassava stands per hectare.',
      },
      {
        problem: 'A student tests 80 maize seeds on damp tissue paper. After 6 days, 68 seeds sprout cleanly. Calculate the germination percentage and decide if the seed lot is good.',
        steps: [
          '% Germination = (68 ÷ 80) × 100 = 85%.',
          '85% meets the good quality standard for commercial planting.',
        ],
        answer: '85% germination — good, viable seed lot ready for planting.',
      },
      {
        problem: 'How many maize plants fit on 1 hectare spaced at 75 cm × 50 cm with 2 plants per stand?',
        steps: [
          'Convert cm to metres: 75 cm = 0.75 m; 50 cm = 0.50 m.',
          'Area per stand = 0.75 × 0.50 = 0.375 m².',
          'Number of stands = 10,000 ÷ 0.375 = 26,666.7 ≈ 26,666 stands.',
          'Plants = 26,666 × 2 = 53,332 plants per hectare.',
        ],
        answer: '≈ 53,332 maize plants per hectare (≈ 26,666 stands).',
      },
    ],
    keyPoints: [
      'Always convert centimetres to metres before dividing 10,000 m² when calculating plant population per hectare.',
      'Good seed lots should achieve at least 85% germination in a pre-planting test.',
      'Thinning removes weak extra seedlings; supplying replaces empty failed stands.',
      'Transplant delicate seedlings in cool late afternoon with soil attached to the roots.',
    ],
    topicSummary:
      'High crop yields depend on healthy viable planting material placed at the correct depth, timing, and spacing. Mastering float/rag-doll viability tests, exact row spacing math, thinning, supplying, and safe transplanting gives crops a strong uniform start from day one.',
    practiceQuestions: [
      {question: 'State the difference between thinning and supplying (gapping up).', answer: 'Thinning removes extra weak seedlings from crowded stands to leave healthy plants; supplying replants empty holes where original seeds failed to sprout.'},
      {question: 'How do you run a quick float test on bean or maize seeds?', answer: 'Drop seeds in a bucket of water: healthy dense seeds sink to the bottom, while dead, hollow, or insect-eaten seeds float to the top.'},
      {question: 'Calculate the number of yam stands on 0.5 hectare (5,000 m²) spaced at 1 m × 1 m.', answer: '5,000 stands.', explanation: '5,000 ÷ (1 × 1) = 5,000 stands.'},
      {question: 'If 45 out of 60 tomato seeds germinate, what is the germination percentage?', answer: '75%.', explanation: '(45 ÷ 60) × 100 = 75%.'},
      {question: 'Why should seedlings be transplanted late in the afternoon rather than at hot midday?', answer: 'Cooler evening temperatures and lower sunlight sharply reduce water loss (transpiration) and prevent transplanting shock or wilting.'},
    ],
  },
];
