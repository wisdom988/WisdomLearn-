import type { ExtraSubjectTopic } from '../../types';

export const CLOTHING_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-clothing-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'First Term',
    order: 1,
    title: 'Natural & Synthetic Textile Fibres',
    summary: 'Fibre -> Yarn -> Fabric Manufacturing Hierarchy, Plant (Cellulose) vs Animal (Protein) vs Man-Made (Regenerated & Synthetic) Classification, and Physical Burn-Test Identification.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Look closely at your school shirt collar or favourite Ankara wrapper—it looks like one solid sheet of cloth, yet underneath a magnifying glass it is an intricate city of **thousands of twisted microscopic hairs called Textile Fibres**! Knowing how **Natural** and **Man-Made** fibres differ scientifically explains why crisp cotton keeps you cool under midday sun while cheap polyester traps sweat—and how a 5-second **Burn Test** exposes fake "100% pure silk" immediately!',
    definitions: [
      { term: 'Textile Fibre', meaning: 'Smallest hair-like basic raw building unit spun into continuous Yarn and woven/knitted into Fabric (minimum length-to-width ratio ≥ 100:1).' },
      { term: 'Staple vs Filament Fibres', meaning: 'Staple = short natural or cut fibres measured in centimetres (cotton, wool); Filament = ultra-long continuous unbroken strands measured in hundreds of metres (silk cocoon thread, nylon, polyester)!' },
      { term: 'Natural Fibres', meaning: 'Fibres harvested straight from Nature—either Plant/Cellulose origin (Cotton, Linen, Jute) or Animal/Protein origin (Wool, Silk).' },
      { term: 'Man-Made Fibres', meaning: 'Human-engineered fibres divided into Regenerated (wood pulp/cotton linters chemically reshaped: Viscose Rayon, Acetate) and Synthetic (petrochemical polymers: Polyester, Nylon, Acrylic).' },
      { term: 'Burn Test (Flame Identification)', meaning: 'Safe practical laboratory test observing how a small fabric snip smells, burns, and leaves ash/bead residue to tell Cellulose, Protein, and Synthetic fibres apart!' },
    ],
    formulas: [
      { label: 'Universal Textile Production Chain', expression: 'FIBRE (Microscopic Strand)  ─▶  YARN (Twisted Thread)  ─▶  FABRIC (Woven/Knitted Cloth)  ─▶  FINISHED GARMENT', notes: 'Wait: Weak brittle fibres break early during spinning before ever reaching fabric!' },
      { label: 'Instant Burn Test Diagnostic Clue', expression: 'Paper Smell + Grey Ash = COTTON/LINEN   |   Burnt Hair Smell + Crushable Bead = WOOL/SILK   |   Melts Plastic Drip + Hard Bead = POLYESTER/NYLON!', notes: 'Never perform flame tests near flowing sleeves—use metal tweezers over a safe dish!' },
    ],
    sections: [
      {
        heading: 'From Microscopic Fibre to Wearable Cloth',
        paragraphs: [
          'Not every hair can weave a durable dress! A true textile fibre needs four engineering gifts: **Tensile Strength** (resisting snaps during wear), **Cohesiveness / Twist** (clinging neatly when spun into yarn), **Flexibility**, and balanced **Moisture Absorbency**. Short furry **Staple fibres** like cotton (2–5 cm) spin fuzzy breathable comfort yarns, whereas endless smooth **Filament fibres** like raw silk or nylon spin glossy crisp fabrics effortlessly!',
          'Chemically, all common clothing fibres fall cleanly into **3 Giant Families**: **Cellulose** (plant carbs: cotton, linen, viscose rayon), **Protein** (animal amino chains: sheep wool, silkworm silk), and **Thermoplastic Synthetics** (fossil-oil polymers: polyester, nylon, acrylic, spandex).',
        ],
      },
      {
        heading: 'Blended Fabrics & Identifying Mystery Cloth Scientifically',
        paragraphs: [
          'Modern designers rarely rely solely on one fibre—they engineer **Blends** like classic **65% Polyester / 35% Cotton ("Polycotton")** school shirts! Why? Cotton lends soft breathable sweat absorption while Polyester contributes crisp wrinkle resistance and strong seam durability, shrinking laundry ironing time in half!',
          'Never trust a tricky market trader shouting *"Genuine pure silk!"* for cheap nylon satin! Snip three loose threads cleanly into metal tweezers over a porcelain plate: **Cellulose** flares brightly like dry paper leaving feathery light ash; **Protein** sizzles slowly smelling sharply of burnt feathers/hair and self-extinguishes; **Synthetics** curl away melting cleanly into hard uncrushable plastic beads!',
        ],
      },
    ],
    typesList: [
      { name: 'Plant Cellulose Fibres', description: 'Cotton (seed hairs), Linen (flax stem), Jute/Sisal (bast/leaf); breathable, absorbent, high-heat iron safe.', example: '100% Cotton Nigerian Ankara & Linen agbada.' },
      { name: 'Animal Protein Fibres', description: 'Wool (sheep fleece — warm elastic crimp) & Silk (silkworm cocoon filament — lustrous drape).', example: 'Fine wool suit blazer; luxury silk scarf.' },
      { name: 'Man-Made Fibres', description: 'Regenerated (Rayon from wood cellulose) & Synthetic (Polyester, Nylon, Acrylic from petrochemicals).', example: 'Nylon stockings, stretchy spandex sports leggings, crisp polycotton uniform.' },
    ],
    characteristics: [
      'Cellulose plant fibres withstand high ironing heat & mild alkalis but wrinkle easily unless blended/finished.',
      'Protein animal fibres hate strong alkalis/bleach (chlorine dissolves wool/silk!) and shrink under hot agitation.',
      'Synthetic fibres shed water rapidly ("quick-dry"), resist creases, yet melt violently under hot irons!',
      'Blends pair contrasting strengths—like Polycotton uniforms combining breathability with crisp zero-crease bounce.',
    ],
    advantages: [
      'Understanding fibre chemistry prevents ruined clothes from wrong bleach or scorching iron settings.',
      'Simple burn/feel tests shield smart shoppers and tailors from paying silk prices for cheap polyester.',
      'Engineered blends create durable, low-maintenance, affordable clothing for schools and hospitals.',
    ],
    disadvantages: [
      '100% pure cotton/linen creases deeply after five minutes sitting unless starched or blended.',
      '100% synthetic polyester traps sticky body sweat inside Nigeria’s humid weather and generates static clings.',
      'Synthetic microfibres shed invisible non-biodegradable plastic lint into rivers during washing.',
    ],
    table: {
      title: 'Fibre Family Classification & Laboratory Burn Test Matrix',
      headers: ['Fibre Family', 'Examples', 'Flame Behaviour', 'Odour & Cold Residue'],
      rows: [
        ['Natural Plant (Cellulose)', 'Cotton, Linen, Hemp', 'Ignites fast, bright yellow flame, burns cleanly', 'Burnt paper smell; light feathery grey ash'],
        ['Regenerated Plant', 'Viscose Rayon', 'Burns rapidly like cotton', 'Burnt paper smell; delicate soft ash'],
        ['Natural Animal (Protein)', 'Wool, Mulberry Silk', 'Sizzles slowly, curls away, often self-extinguishes', 'Burnt hair/feather smell; brittle crushable black bead'],
        ['Synthetic (Thermoplastic)', 'Polyester, Nylon, Acrylic', 'Shrinks away & MELTS dripping hot liquid!', 'Sweet chemical / celery smell; HARD uncrushable bead!'],
      ],
    },
    diagram: {
      title: 'Textile Classification Hierarchy Tree',
      ascii:
        '                          [ TEXTILE FIBRES ]\n' +
        '                 /                                \\\n' +
        '           [ NATURAL ]                       [ MAN-MADE ]\n' +
        '           /         \\                       /          \\\n' +
        '     Plant/Cellulose  Animal/Protein    Regenerated    Synthetic\n' +
        '    (Cotton, Linen)   (Wool, Silk)    (Rayon, Acetate) (Nylon, Polyester)',
      description: 'Every wearable textile fabric springs cleanly from one of these four source roots.',
    },
    workedExamples: [
      {
        problem: 'A fabric vendor offers two identical white brocade bundles claiming both are "100% pure natural cotton." A tiny hidden snip from Bundle A smells like burnt paper turning into soft grey ash; Bundle B shrinks away from the match melting into a rock-hard shiny black bead smelling slightly chemical. Diagnose both bundles!',
        steps: [
          '1. Bundle A: Burnt paper odour + feathery grey ash -> classic Plant Cellulose signature (**genuine Cotton**!).',
          '2. Bundle B: Melts away from flame + chemical smell + hard uncrushable bead -> classic Thermoplastic Polymer (**Synthetic Polyester / Nylon**, NOT cotton!).',
        ],
        answer: 'Bundle A is genuine Plant Cellulose (Cotton); Bundle B is Synthetic Thermoplastic fibre (Polyester/Nylon).',
      },
      {
        problem: 'Why do school uniform manufacturers blend **65% Polyester + 35% Cotton** instead of using 100% plain Polyester or 100% pure Cotton?',
        steps: [
          '1. 100% Cotton feels cool and absorbent yet creases heavily and fades/wears faster along elbows.',
          '2. 100% Polyester never creases yet feels hot and clammy under afternoon sun.',
          '3. Blending marries Cotton’s sweat absorption with Polyester’s crisp wrinkle recovery and strength!',
        ],
        answer: 'Polycotton blends balance breathable skin comfort with easy-care crease resistance and long seam life.',
      },
    ],
    keyPoints: [
      'Textile production builds upward: Microscopic Fibre -> Spun Yarn -> Woven/Knitted Fabric -> Garment.',
      'Natural fibres divide cleanly into Plant Cellulose (Cotton, Linen) and Animal Protein (Wool, Silk).',
      'Man-Made fibres divide into Regenerated plant-pulp (Rayon, Acetate) and petrochemical Synthetics (Polyester, Nylon, Acrylic).',
      'Use the Burn Test cleanly to distinguish Paper-ash Cellulose, Hair-scent Protein, and Melting-bead Synthetics.',
      'Fibre blends like Polycotton merge comfort and crease durability intelligently.',
    ],
    topicSummary:
      'Classifying natural and man-made textile fibres by chemical origin, staple/filament length, and burn-test behaviour equips students to select, care for, and verify fabrics confidently.',
    practiceQuestions: [
      { question: 'Differentiate between a "Staple" fibre and a "Filament" fibre with one example each.', answer: 'Staple fibres are short finite lengths (e.g., cotton, wool); Filament fibres are continuous long unbroken strands (e.g., silk, polyester).', explanation: 'Shapes fabric texture & sheen.' },
      { question: 'Classify Wool, Linen, Viscose Rayon, and Nylon under their exact textile sub-groups.', answer: 'Wool = Natural Animal Protein; Linen = Natural Plant Cellulose; Viscose Rayon = Man-made Regenerated; Nylon = Man-made Synthetic.', explanation: '4-branch map.' },
      { question: 'Describe the odour and residue formed when pure Mulberry Silk is tested gently with a flame.', answer: 'Burns slowly with a distinct burnt-hair/feather odour and leaves a dark brittle bead that crushes easily between fingers.', explanation: 'Protein amino-acid signature.' },
      { question: 'Why is 100% Polyester clothing risky near open kitchen flames compared to pure Wool?', answer: 'Thermoplastic polyester melts into clinging molten plastic that sticks deeply into skin burns, whereas wool chars slowly and tends to self-extinguish.', explanation: 'Kitchen apron safety favours cotton/wool!' },
      { question: 'List four properties a raw strand must possess to qualify as a practical textile fibre.', answer: 'Adequate tensile strength, length-to-width ratio, cohesiveness (twist grip), and flexibility/absorbency.', explanation: 'Engineering prerequisites.' },
      { question: 'Why must chlorine bleach NEVER touch animal protein garments like wool cardigans or silk scarves?', answer: 'Strong alkalis/chlorine bleach chemically attack peptide bonds, yellowing, weakening, and dissolving wool/silk fibres!', explanation: 'Protein sensitivity.' },
    ],
  },
  {
    id: 'sss-clothing-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'First Term',
    order: 2,
    title: 'Natural Fibres: Cotton, Linen, Wool, Silk',
    summary: 'Origin, Harvest Processing, Microscopic Structure, Key Properties & Tailoring/Care Guidelines for the Four Classic Natural Fibres: Cotton, Linen, Wool & Mulberry Silk.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Thousands of years before laboratories invented plastic threads, farmers, shepherds, and weavers clothed kings and students alike in **Nature’s Four Crown Jewels**: cool versatile **Cotton**, crisp regal **Linen**, warm springy **Wool**, and shimmering queenly **Silk**! Each carries an extraordinary microscopic fingerprint giving it unique strengths—and exact laundry care needs.',
    definitions: [
      { term: 'Cotton (Gossypium Seed Hair)', meaning: 'White fluffy cellulose seed-boll fibre twisted naturally like a flat ribbon (convolutions)—absorbing moisture rapidly and gaining EXTRA strength when wet!' },
      { term: 'Linen (Flax Stem Bast Fibre)', meaning: 'Ancient strong cellulose fibre extracted via Retting from inside tall flax plant stalks—marked by bamboo-like joints ("nodes"), high lustre, and crisp cool hand.' },
      { term: 'Wool (Sheep Fleece Keratin)', meaning: 'Springy, crimped animal protein fibre shingled externally with overlapping **Cuticle Scales**—trapping warm air pockets and felting if rubbed hot!' },
      { term: 'Silk (Bombyx mori Filament)', meaning: 'Smooth triangular-prism natural protein thread unwound continuously ("Reeling") from silkworm cocoons—prized for luminous shimmer and gentle fluid drape.' },
      { term: 'Retting & Ginning', meaning: 'Ginning separates cotton lint cleanly from cotton seeds; Retting uses controlled moisture/bacteria to rot outer flax bark cleanly off linen stem fibres.' },
    ],
    formulas: [
      { label: 'Unique Cotton Wet-Strength Advantage', expression: 'Dry Cotton = Strong   ───▶   WET COTTON = ~15–20% STRONGER! (Boil & Friction Safe!)', notes: 'Contrast starkly with Rayon, Wool & Silk—ALL of which turn delicate/weaker when soaking wet!' },
      { label: 'Why Wool Felt-Shrinks in Hot Wash', expression: 'Overlapping Wool Scales + Hot Water + Soap Rubbing  ───▶  Scales Lock Intermeshed Forever  =  FELTED SHRINKAGE!', notes: 'Always squeeze wool cool gently and dry flat—NEVER boil or scrub!' },
    ],
    sections: [
      {
        heading: 'Plant Kings: Cotton & Linen Under the Microscope',
        paragraphs: [
          'Harvested proudly across northern Nigerian savannas (Katsina, Zamfara, Gombe) as well as globally, **Cotton** passes through **Ginning** before spinning into everything from airy white voile and school poplin to sturdy woven **Aso-Oke** and **Adire**! Look down a microscope: cotton looks like a collapsed twisted ribbon, letting air circulate freely while drinking up sweat smoothly—and unlike fragile silks, wet cotton strengthens ~20%, shrugging off crisp steam-hot ironing!',
          '**Linen**, harvested from golden-blue flax stalks via **Retting** and **Scutching**, carries thick bamboo-like stalk nodes giving unmatched dry-warm cool crispness and **3x Cotton’s conductivity** (shedding tropical heat fastest!). Watch its downside cleanly: linen has ultra-low elasticity, snapping into sharp creases whenever folded without damp high-heat pressing.',
        ],
      },
      {
        heading: 'Animal Royalty: Warm Springy Wool & Shimmering Silk',
        paragraphs: [
          'Nature wraps sheep in **Wool**—spiral crimped protein strands coated with tiny shingle **scales** like fish or pine cones! Those tiny crimps trap millions of calm dead-air warmth pockets—making knitted wool sweaters superb against cold Harmattan mornings even when lightly damp! Respect those scales carefully though: boiling or scrubbing wool wedges scales permanently together (**Felting shrinkage**), while careless moths adore chewing stored wool unless washed spotless and stored sealed!',
          'Meanwhile, the delicate **Bombyx mori** caterpillar spins twin **Fibroin** threads glued with *Sericin* gum into a mile-long cocoon filament! Boiled gently to release clean unwound strands (**Reeling**), **Silk** bends light along triangular prism cross-sections—glowing with subtle shimmer unmatched by plastic! Protect silk religiously from deodorants, sunlight yellowing, and hot damp irons (press cool on wrong side only!).',
        ],
      },
    ],
    typesList: [
      { name: 'Cotton (Everyday Comfort)', description: 'Twisted ribbon cellulose; breathable, static-free, hot-washable, affordable.', example: 'Wax-print Ankara, white poplin uniforms, denim jeans, terry towels.' },
      { name: 'Linen (Ultra-Cool Crisp)', description: 'Bamboo-noded bast fibre; sleek lustre, super absorbent, creases deeply without finish.', example: 'Formal warm-weather agbada, crisp dining napkins, tailored trousers.' },
      { name: 'Wool & Silk (Animal Luxuries)', description: 'Warm elastic scaled Wool vs lustrous lightweight continuous Silk.', example: 'Harmattan knit cardigans (Wool); flowing wedding wrappers & ties (Silk).' },
    ],
    characteristics: [
      'Cotton & Linen withstand high iron heats (200°C+) when slightly damp and resist alkalis safely.',
      'Wool boasts supreme elasticity & warmth insulation yet felts sharply under friction + heat.',
      'Silk absorbs up to 30% of its weight in moisture without feeling clammy and drapes gorgeously.',
      'Damp stored cotton/linen grows black **mildew** fast unless aired bone-dry first.',
    ],
    advantages: [
      'All four natural fibres breathe comfortably against tropical skin without trapping sweat odour.',
      '100% biodegradable at garment end-of-life, unlike microplastic synthetics.',
      'High moisture wicking + zero static shock makes cotton/linen safe even around sparks.',
    ],
    disadvantages: [
      'Cotton & Linen shrink on first un-Sanforized hot wash and crease rapidly during daily sit/wear.',
      'Wool loses strength wet, suffers moth larva holes during storage, and irritates super-sensitive skin.',
      'Silk yellows gently under bright tropical sunlight, spots permanently under harsh perspiration/deodorant, and costs heavily.',
    ],
    table: {
      title: 'Side-by-Side Comparison of the Four Major Natural Fibres',
      headers: ['Property', 'Cotton (Seed)', 'Linen (Stem)', 'Wool (Fleece)', 'Silk (Cocoon)'],
      rows: [
        ['Chemical Class', 'Cellulose', 'Cellulose', 'Protein (Keratin)', 'Protein (Fibroin)'],
        ['Microscopic Look', 'Twisted flat ribbon', 'Bamboo-jointed tube', 'Overlapping fish-like scales', 'Smooth triangular glass rod'],
        ['Wet Strength', '+15–20% STRONGER wet!', 'Stronger wet!', 'WEAKER wet (-25%)', 'Weaker wet (-15%)'],
        ['Thermal Comfort', 'Cool & breathable', 'Coolest heat conductor!', 'Warmest insulator (crimped)', 'Cool summer / warm winter'],
        ['Enemy Pest / Hazard', 'Mildew in damp storage', 'Sharp fold cracking + mildew', 'Clothes moths + hot felting!', 'Sunlight, sweat, alkalis/bleach'],
        ['Iron Heat Safe', 'Hot (up to 210°C)', 'Very Hot (220°C damp)', 'Warm over damp cloth only', 'Low-Warm inside-out dry!'],
      ],
    },
    diagram: {
      title: 'Microscopic Cross-Sections & Side Silhouettes',
      ascii:
        '   COTTON:   ~~~~(Twisted Flat Ribbon)~~~~   |  LINEN:  ═══╪══════╪═══ (Bamboo Nodes)\n' +
        '   WOOL:     /[Scale]/[Scale]/[Scale]\\      |  SILK:   ─────────── (Smooth Prism)',
      description: 'Distinct surface geometry explains why cotton absorbs, linen sheds heat, wool insulates/felts, and silk gleams.',
    },
    workedExamples: [
      {
        problem: 'A tailor accidentally boiled his favourite wool sweater in soapy hot water and scrubbed it briskly—pulling out a shrunken, stiff tiny doll-sized jumper! Explain the exact microscopic reason.',
        steps: [
          '1. Wool is covered externally in directional overlapping **Cuticle Scales** pointing one way.',
          '2. Boiling heat + alkaline soap softened and opened the scales, while brisk rubbing pushed adjacent fibres one-way until scales locked irreversibly (**Felting Shrinkage**)!',
        ],
        answer: 'Heat, alkaline soap, and mechanical scrubbing caused Wool’s overlapping outer scales to lock irreversibly into dense felted shrinkage.',
      },
      {
        problem: 'Why should an ironer press an expensive **Linen** shirt slightly damp at high heat, whereas **Silk** scarves must be ironed gently cool on the wrong side without spitting water drops directly onto dry fabric?',
        steps: [
          '1. Linen has stiff crystalline cellulose chains requiring damp steam + high heat (220°C) to soften crisp deep creases flat.',
          '2. Silk protein scorches easily at high heat, and loose water drops leave temporary or permanent mineral water-rings on shiny silk surfaces!',
        ],
        answer: 'Damp high heat relaxes stiff cellulose Linen, whereas fragile Protein Silk scorches and water-spots unless pressed gently inside-out on low warmth.',
      },
    ],
    keyPoints: [
      'Cotton (twisted ribbon cellulose) strengthens when wet, breathes superbly, and resists hot washes cleanly.',
      'Linen (retted flax stem with bamboo nodes) conducts heat away fastest and shines richly yet wrinkles easily.',
      'Wool (crimped keratin scales) insulates warmth even in damp weather yet shrinks via felting if scrubbed hot.',
      'Silk (continuous cocoon prism filament) delivers royal lustre and fluid drape yet weakens under bleach, sun, and fierce iron heat.',
      'Store dry plant fibres airing-free from mildew, and clean wool/silk thoroughly before moth-safe dry storage.',
    ],
    topicSummary:
      'Cotton, linen, wool, and silk deliver extraordinary natural comfort, breathability, warmth, and lustre when processed and laundered strictly in harmony with their cellulose or protein structures.',
    practiceQuestions: [
      { question: 'Name the specific agricultural extraction step separating cotton lint from seeds vs flax bast fibres from stalks.', answer: 'Ginning separates cotton lint from seeds; Retting frees flax stem fibres cleanly for Linen.', explanation: 'Key primary harvest processes.' },
      { question: 'Why is Cotton preferred over Silk or Polyester for heavy-duty hospital bedsheets sterilized at high temperatures?', answer: 'Cotton grows ~15–20% stronger when wet and tolerates boiling wash sterilization and hot steam pressing without melting or weakening.', explanation: 'Unmatched wet toughness.' },
      { question: 'Explain what causes a hand-knitted wool cardigan to turn stiff and tiny inside a hot washing machine.', answer: 'Cuticle scales on wool fibres open under heat/soap and interlock permanently via agitation—called Felting.', explanation: 'Always wash wool cool by hand.' },
      { question: 'Describe the microscopic difference between Cotton and Linen fibres.', answer: 'Cotton appears as a flat twisted ribbon; Linen appears as a straight cylinder marked with bamboo-like cross-nodes.', explanation: 'Diagnostic lab clues.' },
      { question: 'Which natural fibre is the ONLY true continuous filament harvested straight from nature?', answer: 'Silk (unwound continuously from Bombyx mori silkworm cocoons).', explanation: 'All others are natural staples.' },
      { question: 'State two enemies of stored Wool garments and stored Cotton garments respectively.', answer: 'Wool suffers clothes moth/carpet-beetle damage; damp Cotton/Linen suffers dark fungal Mildew spots.', explanation: 'Store spotless and completely dry.' },
    ],
  },
  {
    id: 'sss-clothing-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'First Term',
    order: 3,
    title: 'Synthetic & Regenerated Fibres',
    summary: 'Spinneret Extrusion Chemistry; Regenerated Cellulosics (Viscose Rayon, Acetate, Lyocell) vs Petrochemical Synthetics (Nylon, Polyester, Acrylic, Elastane/Spandex); Static, Pilling & Heat-Setting Care.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Step inside modern textile chemistry where **pine wood pulp** and **crude petroleum** transform magically through microscopic showerheads called **Spinnerets** into shimmering "artificial silk" (**Rayon**), bulletproof **Nylon**, crisp non-wrinkle **Polyester**, and ultra-stretchy **Spandex**! Knowing how **Regenerated** fibres behave totally differently from **True Synthetics** prevents embarrassing melted iron holes and clammy discomfort.',
    definitions: [
      { term: 'Spinneret Extrusion', meaning: 'Steel nozzle pierced with dozens of microscopic pinholes through which thick liquid polymer solution is pumped and hardened into endless man-made filaments.' },
      { term: 'Regenerated Fibres (Semi-Synthetic)', meaning: 'Man-made fibres dissolved from NATURAL plant wood-pulp cellulose and re-spun cleanly—e.g., **Viscose Rayon** and **Acetate** (absorb sweat, yet turn WEAK when wet!).' },
      { term: 'Synthetic Fibres (True Polymer)', meaning: '100% lab-synthesized petrochemical polymers—**Polyester**, **Nylon (Polyamide)**, **Acrylic**, and **Elastane/Spandex** (strong, hydrophobic quick-dry, heat-sensitive!).' },
      { term: 'Thermoplastic / Heat-Setting', meaning: 'Property of synthetics softening under controlled heat to lock permanent crisp pleats—or melting instantly into holes if pressed with a cotton-hot iron!' },
      { term: 'Pilling & Static Cling', meaning: 'Tiny tangled fuzzy balls ("pills") forming on rubbed polyester cuffs, plus crackling electric static attraction clinging lightweight nylon skirts awkwardly to legs.' },
    ],
    formulas: [
      { label: 'Two Branches of Man-Made Fibres', expression: 'Wood Pulp Cellulose + Chemistry ─▶ REGENERATED (Rayon/Acetate)   vs   Petroleum Chemicals ─▶ SYNTHETIC (Nylon/Polyester/Acrylic)', notes: 'Wait: Acetone nail-polish remover DISSOLVES Acetate completely—never use nail polish remover near shiny lining!' },
      { label: 'Hydrophobic Synthetic Drip-Dry Advantage', expression: 'Low Moisture Regain (< 4%)  =  Water Rolls Cleanly Off  ───▶  Dries Ultra-Fast With Almost Zero Shrinkage!', notes: 'Flip side: Poor sweat absorption makes pure nylon/polyester feel sticky unless woven airy or blended with cotton!' },
    ],
    sections: [
      {
        heading: 'Regenerated Pioneers: Viscose Rayon & Acetate',
        paragraphs: [
          'Long before plastics, textile chemists asked: *"Could human beings copy silkworms by turning tree cellulose into liquid honey and squirting silk-like threads?"* Yes—giving birth to **Viscose Rayon** ("artificial silk")! Because Rayon begins as real **plant wood cellulose**, it breathes wonderfully cool in tropical heat, drapes like fluid silk, and takes dazzling bright dyes for Nigerian flowing gowns! Watch its sneaky weakness: **wet Viscose Rayon loses up to 50% of its strength**—never wring, scrub violently, or hang soggy heavy rayon dresses from thin wire pegs!',
          'Related sister **Cellulose Acetate** mimics crisp taffeta bridal gowns and shiny suit linings beautifully, yet shares a famous lab trap: drops of **acetone nail-polish remover** dissolve acetate instantly into gooey holes!',
        ],
      },
      {
        heading: 'Petrochemical Workhorses: Polyester, Nylon, Acrylic & Elastane',
        paragraphs: [
          'Meet the four modern champions forged from crude oil and gas: **Polyester** (world’s #1 fibre—unmatched wrinkle resistance, UV resistance, ideal blended with cotton into durable uniforms); **Nylon / Polyamide** (strongest elastic everyday fibre—socks, parachute straps, rain jackets, toothbrush bristles, lace trims); **Acrylic** (soft fluffy warm synthetic substitute mimicking wool in school cardigans without moth attacks!); and **Elastane / Spandex / Lycra** (stretches 500% and snaps cleanly back into athletic wear and fitted waistbands!).',
          'Because ALL true synthetics are **Thermoplastic**, manufacturers lock permanent knife-sharp pleats into school skirts with calibrated steam heat—meaning YOUR household iron MUST stay dialed low to cool **"Synthetics / •"**, otherwise soleplates melt shiny scorched plastic marks permanently!',
        ],
      },
    ],
    typesList: [
      { name: 'Regenerated (Rayon & Lyocell/Tencel)', description: 'Wood cellulose reshaped cleanly; soft cool drape, breathable, drops strength heavily when soaked.', example: 'Flowing cool summer gowns, silky embroidery threads.' },
      { name: 'Polyester & Nylon (Strength & Bounce)', description: 'Hydrophobic drip-dry plastics; super durable, abrasion-tough, zero-shrinkage, static/heat prone.', example: 'Uniforms, raincoats, school backpacks, lace stockings.' },
      { name: 'Acrylic & Elastane (Warmth & Stretch)', description: 'Wool-like fluffy warm Acrylic sweaters + hyper-elastic Spandex waistbands/leggings.', example: 'School cardigan knitwear & athletic stretch collars.' },
    ],
    characteristics: [
      'Spinneret hole shapes alter man-made fibre cross-sections cleanly (round, star, hollow-insulating).',
      'Regenerated Rayon/Acetate weaken markedly when wet; synthetics (Nylon/Polyester) lose practically zero wet strength!',
      'Synthetics are completely immune to wool moths and mildew decay—yet cling statically and pill under friction.',
      'True synthetics resist stretching out of shape and drip-dry fast within 1–2 breezy hours.',
    ],
    advantages: [
      'Unrivaled abrasion strength and wrinkle recovery cut family ironing labour sharply.',
      'Mothproof, rot-proof, affordable, and infinitely consistent in yarn gauge without harvest droughts.',
      'Elastane recovery and Nylon toughness enable swimsuits, athletic kits, and safety harnesses impossible with cotton alone.',
    ],
    disadvantages: [
      'Traps body heat/sweat and locks oily underarm smells inside fibres ("perma-stink") unless enzyme-washed cleanly.',
      'Melts into skin-sticking hot plastic near stove sparks or hot irons.',
      'Non-biodegradable synthetics release microplastic lint during machine/hand washing.',
    ],
    table: {
      title: 'Regenerated vs Synthetic Fibre Properties & Care Comparison',
      headers: ['Fibre Name', 'Class & Source', 'Wet Strength / Absorbency', 'Ideal Uses & Care Rule'],
      rows: [
        ['Viscose Rayon', 'Regenerated (Wood Pulp)', 'WEAK (-50% wet!); High absorbency', 'Cool gowns; wash gently cool, press warm damp!'],
        ['Acetate', 'Regenerated (Cellulose Acetate)', 'Weak wet; Low absorbency', 'Crisp linings & satin; KEEP AWAY from acetone!'],
        ['Polyester', 'Synthetic (Petrochemical)', '100% Strong wet; Very low absorbency', 'Uniforms, curtains; wrinkle-proof, warm-low iron'],
        ['Nylon', 'Synthetic (Polyamide)', 'High elastic strength; Low absorbency', 'Socks, bags, lace; cool wash, low/no iron (yellows hot!)'],
        ['Acrylic', 'Synthetic (Polyacrylonitrile)', 'Good wet; Fluffy wool mimic', 'Warm cardigans, blankets; wash cool (stretches hot!)'],
        ['Elastane (Spandex)', 'Synthetic Polyurethane', '500% elastic snap-back!', 'Waistbands, activewear; NEVER chlorine bleach!'],
      ],
    },
    diagram: {
      title: 'How the Spinneret Shapes Man-Made Filaments',
      ascii:
        '   [ Liquid Polymer / Cellulose Pulp ]\n' +
        '                 │ (Pumped Under Pressure)\n' +
        '                 ▼\n' +
        '       ┌───[ SPINNERET ]───┐  (Microscopic Showerhead Holes)\n' +
        '       │  │  │  │  │  │  │ │\n' +
        '       ▼  ▼  ▼  ▼  ▼  ▼  ▼ ▼  ──▶ Cooled/Hardened ─▶ Wound as Endless Yarn!',
      description: 'Controlled chemical extrusion replaces seasonal plant harvests and animal shearing.',
    },
    workedExamples: [
      {
        problem: 'Bisi spotted dried red nail polish on her shiny white satin dress lining (labelled **100% Acetate**) and grabbed acetone nail-polish remover to dab it out. Predict what happened instantly!',
        steps: [
          '1. Acetate is cellulose ester soluble specifically in **acetone** and strong organic ketone solvents!',
          '2. Within seconds of dabbing acetone onto Acetate lining, the threads literally melt and dissolve into a stiff gummy hole!',
        ],
        answer: 'Acetone chemically dissolves Acetate fibres—creating an irreversible jagged hole; always test solvent spotters inside hidden seams!',
      },
      {
        problem: 'Why should athletic waistbands containing **Elastane (Spandex)** NEVER be bleached in strong chlorine or tumble-dried piping hot?',
        steps: [
          '1. Chlorine oxidizers break polyurethane elastic bonds cleanly, making waistbands go permanently saggy and brittle ("snap crackle")!',
          '2. Fierce dryer heat similarly melts microscopic elastic coils prematurely.',
        ],
        answer: 'Chlorine bleach and high heat destroy polyurethane elasticity, ruining snap-back fit forever.',
      },
    ],
    keyPoints: [
      'Man-made fibres form by pumping liquid dope through microscopic Spinnerets: Regenerated (from natural wood cellulose) vs Synthetic (100% petrochemicals).',
      'Regenerated Viscose Rayon absorbs sweat well and drapes softly, yet drops up to 50% strength when wet—handle gently!',
      'NEVER spill acetone nail-polish remover on Cellulose Acetate linings—it melts holes instantly.',
      'Polyester, Nylon, Acrylic, and Spandex offer strong quick-dry, moth-proof, crease-resistant performance yet melt under hot irons.',
      'Watch oil retention, static cling, and pilling on pure synthetics—cotton blends solve breathability comfortably.',
    ],
    topicSummary:
      'Understanding how regenerated cellulosics and petrochemical synthetics are extruded and care-tested prevents scorching melts, acetone holes, and saggy waistbands while harnessing modern fabric durability.',
    practiceQuestions: [
      { question: 'Differentiate cleanly between Regenerated fibres and True Synthetic fibres based on raw origin.', answer: 'Regenerated fibres (Rayon, Acetate) chemically reform natural plant wood cellulose; Synthetic fibres (Nylon, Polyester) are synthesized purely from petrochemical polymers.', explanation: 'Semi-synthetic vs purely plastic.' },
      { question: 'What exact device turns thick liquid chemical polymer into endless textile strands?', answer: 'A Spinneret (microscopic multi-hole extrusion nozzle).', explanation: 'Mimics silkworm spinneret glands.' },
      { question: 'Why must soaked Viscose Rayon dresses NEVER be twisted dry harshly by hand?', answer: 'Rayon loses nearly half its tensile strength when saturated wet, tearing easily along wet seams.', explanation: 'Squeeze gently in a towel.' },
      { question: 'Name the synthetic fibre best known as an affordable, moth-proof replacement for Wool in school sweaters.', answer: 'Acrylic.', explanation: 'Warm lightweight fluffy staple.' },
      { question: 'What two laundry mistakes quickly ruin stretchy Elastane/Spandex waistbands?', answer: 'Soaking in chlorine bleach and exposing to scorching hot iron/dryer temperatures.', explanation: 'Breaks elastic chains.' },
      { question: 'Define "Pilling" in knitted polyester blends and suggest one cause.', answer: 'Tiny tangled fuzzy lint balls clinging across high-friction zones (underarms/cuffs) because super-strong synthetic broken ends refuse to snap cleanly off!', explanation: 'Shave pills gently with fabric comb.' },
    ],
  },
  {
    id: 'sss-clothing-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'First Term',
    order: 4,
    title: 'Yarn Construction & Fabric Weaves',
    summary: 'Spinning Staple Fibres into Single/Ply/Novelty Yarns (S vs Z Twist), Selvedge & Warp vs Weft Grain Anatomy, Three Basic Weaves (Plain, Twill, Satin), Knitting & Non-Woven Felting.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Hand two tailors identical pure cotton fibres—one spins tight **Warp** threads woven crisply into rugged school khaki, while the other knits bouncy interlocking **Loops** into stretchy gym T-shirts! Understanding **Yarn Twist** and **Fabric Construction (Weaving, Knitting, Non-Wovens)** explains why diagonal jeans (**Twill**) never tear easily, why true **Bias** stretches gently around curved necklines, and why knitted sleeves snap neatly back!',
    definitions: [
      { term: 'Yarn Spinning & Twist (S vs Z)', meaning: 'Drawing and twisting parallel fibres into continuous thread; High twist makes crisp tough hard yarns (crepe/voile), whereas Low twist yields soft fluffy sweaters!' },
      { term: 'Ply Yarn vs Single Yarn', meaning: 'Single = one twisted strand; 2-Ply / 3-Ply twists two or more singles smoothly together for balanced seam strength and sewing thread durability.' },
      { term: 'Warp vs Weft & Selvedge', meaning: 'Warp (Lengthwise threads running parallel to the tight finished edge called **Selvedge**) vs Weft/Woof (Crosswise threads woven back-and-forth across the loom!).' },
      { term: 'True Bias (45° Grain Line)', meaning: 'Diagonal 45° line slicing across Warp and Weft threads—providing smooth natural stretch without puckering around curved armholes and bias bindings!' },
      { term: 'Weaving vs Knitting', meaning: 'Weaving interlaces crisp perpendicular Warp & Weft threads at right angles (stable crisp shapes); Knitting loops ONE continuous yarn into interlocking columns (**Wales**) and rows (**Courses**) for comfy stretch!' },
    ],
    formulas: [
      { label: 'Three Foundation Fabric Weaves', expression: 'PLAIN (1-over-1 Balanced Grid)   |   TWILL (Diagonal Wale Ridge e.g., Denim!)   |   SATIN (Long Glossy Floats Over 4+ Threads!)', notes: 'Notice Strength Order: Twill (strongest rugged uniform weave!) > Plain > Satin (snags easily on rings!).' },
      { label: 'Grain-Line Tailoring Compass', expression: 'Lengthwise WARP (Strongest: Zero Stretch!)  |  Crosswise WEFT (Slight Give)  |  Diagonal 45° TRUE BIAS (Maximum Curvy Stretch!)', notes: 'Always lay straight skirt panels along Lengthwise Warp so hems never sag crooked!' },
    ],
    sections: [
      {
        heading: 'Spinning Yarns & Finding Fabric Grain Lines Like a Pro',
        paragraphs: [
          'Spinning pulls tangled raw cotton/wool tufts straight (**Carding & Combing**) before twisting into **Single Yarn** or twisting multiple strands cleanly together into strong **Multi-Ply Sewing Threads** (plus decorative knobby **Bouclé / Slub Novelty Yarns** for textured jackets!). Look along any woven yard from Balogun or Kano textile stalls: you’ll spot two firm neatly locked side borders called **Selvedges**!',
          'Every dressmaker checks **Three Grain Lines** before touching scissors: **Lengthwise Grain (Warp)** running strictly parallel to Selvedge—strongest with virtually zero sag; **Crosswise Grain (Weft)** running edge-to-edge perpendicular to Selvedge; and **45° True Bias** stretching gracefully around curves! Cut crooked **off-grain** sleeves and garments twist awkwardly round your ribs forever after one wash!',
        ],
      },
      {
        heading: 'Plain, Twill & Satin Weaves Plus Knits & Non-Wovens',
        paragraphs: [
          'Every woven shirt uses variations of **3 Master Loom Structures**: **1. Plain Weave** (Over-1, Under-1 checkerboard like Poplin, Muslin, Calico, Basket-weave Oxford—reversible, crisp, breathable, tough!); **2. Twill Weave** (stepping Over-2, Under-1 cleanly row by row to carve rugged diagonal **Wale Ridges**—Denim jeans, Gabardine, Khaki school trousers! Tight packing resists dirt, tearing, and wind brilliantly!); and **3. Satin / Sateen Weave** (floating one warp thread gracefully over 4 to 7 weft cross-threads—producing dazzling smooth lustre on bridal gowns, though exposed long floats snag fast on watch clasps!).',
          'Meanwhile, **Knitting** (**Warp Knits** like stable lingerie tricot vs **Weft Knits** like stretchy jersey T-shirts and ribbed sweater cuffs) traps cosy air inside elastic loops requiring zero darts—watch **laddering ("runs")** if a single jersey loop snaps! Finally, **Non-Woven Felts & Bonded Interfacings** fuse tangled fibres directly using moisture/heat/glue without spinning yarn at all—creating firm crisp collar stiffeners (**Stay/Fusible Interfacing**) cleanly with zero edge fraying!',
        ],
      },
    ],
    typesList: [
      { name: 'Plain Weave (Calico, Poplin, Gingham)', description: 'Simple tight 1-over-1 interlacing; strongest balanced light/medium cloth, prints clearly.', example: 'Checked school gingham dresses & printed Ankara cotton.' },
      { name: 'Twill Weave (Denim, Khaki, Gabardine)', description: 'Diagonal ridges packing more threads per cm; supreme tear & abrasion toughness.', example: 'Blue jeans, pleated khaki uniform shorts, chef jackets.' },
      { name: 'Satin Weave & Knits/Non-Wovens', description: 'Glossy smooth floating Satin; stretchy looped Knits; fray-free pressed Felt/Fusible interfacing.', example: 'Jersey polo shirts (Weft Knit) & crisp iron-on shirt collars (Non-woven).' },
    ],
    characteristics: [
      'Lengthwise Warp threads are spun tighter/stronger than Crosswise Weft to survive fierce loom tension.',
      'Checking pulled Selvedge alignment ensures patterns lie strictly On-Grain before cutting.',
      'Twill diagonals shed wrinkles and hide stains vastly better than shiny flat Satin.',
      'Non-woven fusible interfacings never fray along cut edges—making collar reinforcement crisp and effortless.',
    ],
    advantages: [
      'Knowing Plain vs Twill vs Satin helps shoppers choose rugged Twill for workwear and cool Plain for hot afternoons.',
      'True Bias cuts mould smoothly around scooped necklines and curved armholes without puckered wrinkles.',
      'Weft-knitted jersey T-shirts flex easily across active shoulders needing minimal zippers or darts.',
    ],
    disadvantages: [
      'Satin’s exposed long floating threads snag easily on fingernails, rings, and rough benches.',
      'Jersey weft knits curl along raw edges and unravel fast into vertical ladders once snagged.',
      'Cutting woven fabrics slightly off-grain guarantees permanently twisted trouser legs or uneven side seams.',
    ],
    table: {
      title: 'Fabric Construction Methods & Structural Behaviour Chart',
      headers: ['Structure', 'How Threads Join', 'Stretch / Drape / Durability', 'Classic Garment Examples'],
      rows: [
        ['Plain Weave', '1-over-1 perpendicular grid', 'Firm, zero stretch on grain, crisp, easy print', 'Ankara, school white poplin, handkerchief, gingham'],
        ['Twill Weave', 'Stepped diagonal Over-2/Under-1', 'Super tough, drapes well, hides soil & creases', 'Denim jeans, khaki trousers, serge suitings'],
        ['Satin Weave', 'Long floats over 4–7 cross yarns', 'Mirror gloss & liquid drape; low snag resistance!', 'Wedding satin, evening slip, slick suit lining'],
        ['Weft Knitting', 'Interlocking horizontal loops', 'High side stretch, moulds body curves effortlessly', 'Polo T-shirts, sports jerseys, ribbed sock cuffs'],
        ['Non-Woven Bonded', 'Heat/adhesive/needle matted fibres', 'Zero yarn grain, never frays! Low drape flexibility', 'Fusible shirt collar interfacing, surgical masks, craft felt'],
      ],
    },
    diagram: {
      title: 'Woven Cloth Grain & Weave Grid Sketch',
      ascii:
        '   SELVEDGE ║  │  │  │  │  │   WARP (Lengthwise — Strongest!)\n' +
        '            ║ ─┼──┼──┼──┼──┼─ WEFT (Crosswise)\n' +
        '            ║  │  \\  │  │  │\n' +
        '            ║ ─┼───\\─┼──┼──┼─  45° TRUE BIAS (Stretches Smoothly!)',
      description: 'Warp runs parallel to Selvedge; Weft runs across; Bias cuts cleanly diagonally at 45°.',
    },
    workedExamples: [
      {
        problem: 'Compare why school boys’ heavy play shorts use **Twill Weave Khaki** rather than **Satin**, even though both might weigh the same per square metre.',
        steps: [
          '1. Twill steps tightly Over-2/Under-1 diagonally, packing high thread density firmly locked—resisting playground friction, dirt, and tears effortlessly.',
          '2. Satin leaves exposed loose threads floating across 4–7 cross threads—catching immediately on wooden benches and splinters into pulled snags!',
        ],
        answer: 'Twill locks yarns snugly with tight diagonal density for maximum abrasion strength, while Satin’s exposed long floats snag rapidly.',
      },
      {
        problem: 'Why MUST bias binding strips used to neaten rounded necklines be cut strictly along the **45° True Bias** instead of straight lengthwise Warp grain?',
        steps: [
          '1. Lengthwise Warp threads have near-zero stretch—forcing straight strips around a curved circle creates ugly stiff pleats and puckers!',
          '2. 45° True Bias pulls obliquely across diamond weave intersections, stretching smoothly flat around neck curves and armholes.',
        ],
        answer: 'True Bias stretches flexibly along curves to lie smoothly flat without puckers, whereas straight Warp grain resists bending.',
      },
    ],
    keyPoints: [
      'Fibres twist into Single or balanced multi-Ply yarns; tighter twist boosts strength while softer twist improves warmth/loft.',
      'Lengthwise Warp runs parallel to finished Selvedges (strongest); Crosswise Weft weaves across; 45° Bias gives natural curve stretch.',
      'Three core weaves are Plain (1-over-1 balanced), Twill (diagonal ridge durability), and Satin (glossy long floats).',
      'Knitting interlocks continuous loops (Wales & Courses) for natural stretch; Non-wovens bond fibres directly without fray.',
      'Always align pattern grain arrows strictly parallel to Selvedge before pinning or cutting!',
    ],
    topicSummary:
      'Understanding yarn twist, selvedge grain geometry, and woven, knitted, and non-woven structures guides smart fabric buying, precise pattern cutting, and durable garment construction.',
    practiceQuestions: [
      { question: 'Define "Selvedge" and explain why tailors rely on it before laying paper patterns.', answer: 'The tightly woven finished lengthwise edge on both sides of fabric; confirms exact Warp grain direction so cut pieces hang straight.', explanation: 'Prevents twisted seams.' },
      { question: 'Identify the three foundational woven fabric structures and name one garment using each.', answer: 'Plain Weave (cotton poplin shirt), Twill Weave (denim jeans/khaki trousers), Satin Weave (bridal gown/lining).', explanation: 'Core weave triad.' },
      { question: 'Compare Plain Weave and Knitting in terms of stretch, breathability, and edge unravelling.', answer: 'Plain weaves stay firm/stable and fray straight threads; Knits stretch elastically across loops and can unravel ("ladder") when snagged.', explanation: 'Interlaced vs looped.' },
      { question: 'What is "45° True Bias", and name two tailoring trims where it works best?', answer: 'Diagonal cut bisecting Warp & Weft at 45 degrees; ideal for rounded neckline bias bindings and flared circular skirts.', explanation: 'Smooth curve stretch.' },
      { question: 'Why is Non-Woven Fusible Interfacing used inside crisp shirt collars and waistbands?', answer: 'Bonded fibres add uniform stiffness cleanly without adding bulky seams or fraying along cut edges.', explanation: 'Fast tidy reinforcement.' },
      { question: 'Distinguish between a Single Yarn and a 2-Ply Sewing Thread.', answer: 'Single yarn has one spun strand; 2-Ply twists two single yarns securely together for balanced anti-snarl seam strength.', explanation: 'Stronger stitch thread.' },
    ],
  },
  {
    id: 'sss-clothing-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'First Term',
    order: 5,
    title: 'Fabric Finishes & Dyeing Intro',
    summary: 'Routine & Special Performance Finishes (Bleaching, Mercerization, Sanforization, Calendering, Waterproofing, Flame-Retardant); Natural/Vat Dyeing Stages, Batik/Tie-Dye (Adire) & Direct vs Resist Printing.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Cloth fresh off a noisy weaving loom—called **"Grey Goods"**—looks stiff, dull cream, hairy, and shrinks sharply! Before reaching markets as gleaming emerald **Mercerized Cotton**, non-shrink school uniforms (**Sanforized**), crisp water-shedding raincoats, or rich Yoruba **Adire Indigo**, raw fabric enters the transformative world of **Textile Finishes & Dyeing**!',
    definitions: [
      { term: 'Grey Goods (Greige Fabric)', meaning: 'Rough, dull, unfinished cloth straight off the loom containing starch sizing and natural waxes before scouring, bleaching, and finishing.' },
      { term: 'Mercerization', meaning: 'Soaking cotton under tension inside cool caustic soda (**NaOH**) so flat ribbons swell round—boosting permanent sheen, +20% strength, and brilliant dye uptake!' },
      { term: 'Sanforization (Pre-Shrinking)', meaning: 'Controlled steam-compressive mechanical finishing shrinking cotton/linen cleanly BEFORE retail sale so future home washes shrink less than 1%!' },
      { term: 'Calendering & Waterproofing', meaning: 'Calendering presses fabric smoothly between heated steel rollers for mirror polish; Waterproofing/Repellency coats fibres to shed rain cleanly.' },
      { term: 'Resist Dyeing (Adire / Tie-Dye & Batik)', meaning: 'Traditional Nigerian and global craft tying tight raffia knots (**Adire Oniko/Eleko**) or stamping cassava paste/hot wax to block dye selectively into dramatic patterns!' },
    ],
    formulas: [
      { label: 'Core Conversion: Loom Cloth -> Consumer Fabric', expression: 'Scouring (Clean Wax) ─▶ Bleaching (White Base) ─▶ Mercerization / Dyeing ─▶ Functional Finish (Sanforize/Stain Guard!)', notes: 'Skipping Scouring leaves natural cotton oils repelling dyes into blotchy streaks!' },
      { label: 'Three Visual Patterning Pathways', expression: 'PIECE DYE (Solid Uniform Colour)   |   DIRECT ROLLER/SCREEN PRINT (Stamp Ink On Top)   |   RESIST (Tie/Wax Blocks Dye!)', notes: 'Direct prints look fainter on the reverse side, whereas dyed yarns/Adire show rich colour deep inside!' },
    ],
    sections: [
      {
        heading: 'Transforming Grey Goods: Aesthetic & Functional Finishes',
        paragraphs: [
          'Every crisp poplin shirt undergoes four major beauty & science upgrades: first **Singeing & Scouring** burns loose fuzz off and washes sizing starch out; **Bleaching** yields snow-white cotton; **Mercerization** bathes cotton smoothly in stretched caustic soda—making flat cotton ribbon swell round into gleaming smooth rods that drink deep vibrant dyes! Next, **Sanforization** forces cotton to pre-shrink inside factory steam chambers—look for **"Sanforized / Pre-Shrunk < 1%"** tags when buying school uniforms!',
          'Add specialty safety and lifestyle shields too: **Crease-Resistant resins** tame linen/cotton wrinkles; **Flame-Retardant finishes** protect children’s pyjamas and chef aprons from erupting rapidly; and **Water-Repellent vs Waterproof coatings** distinguish breathable sprayed rain jackets from solid plastic tarpaulins!',
        ],
      },
      {
        heading: 'Fundamentals of Dyeing & Proud Nigerian Resist Crafts (Adire)',
        paragraphs: [
          'Colouring can enter textiles at ANY stage: **Fibre/Stock Dyeing** (deep even tweed mixtures before spinning), **Yarn Dyeing** (weaving striped **Aso-Oke** and checked **Gingham** cleanly across both sides!), **Piece Dyeing** (dipping whole woven white yards smoothly into one vat), or **Printing** (stamping colourful Ankara wax motifs cleanly onto finished cloth).',
          'Celebrate Nigeria’s iconic textile heritage across Abeokuta, Osogbo, and Kano: **Adire Oniko** binds pebbles, pleats, or concentric stitches tightly with raffia thread before vat-dipping; **Adire Eleko** paints crisp cassava starch paste stencils across white cotton shirting so indigo dye colours only uncovered lines—proving fine chemistry and African artistry go hand in hand!',
        ],
      },
    ],
    typesList: [
      { name: 'Appearance & Feel Finishes', description: 'Mercerization (gloss & dye depth), Calendering (temporary press shine), Brushing/Napping (soft cosy flannel fleece!).', example: 'Fuzzy warm baby flannelette blankets (Napping).' },
      { name: 'Performance & Safety Finishes', description: 'Sanforization (anti-shrink), Crease-Resist, Water-Repellent, Flame-Retardant, Moth-Proofing.', example: 'Firefighters’ coats & Sanforized school khaki.' },
      { name: 'Coloration (Dyeing & Printing)', description: 'Yarn-dyed woven checks, Solid Piece-dyes, Ankara Wax Prints, and Tie-Dye / Cassava Resist (Adire).', example: 'Checking reverse side of gingham vs screen-printed T-shirt!' },
    ],
    characteristics: [
      'Temporary finishes (cheap starch sizing or light calender gloss) wash straight out after 1–2 launderings—rub corner cloth lightly to spot sneaky starch filler!',
      'Permanent finishes (Mercerization, Sanforization, chemical flame guard) survive dozens of washes cleanly.',
      'Yarn-dyed fabrics (genuine plaid/gingham) show identical crisp patterns on BOTH front and back faces.',
      'Water-Repellent fabrics remain comfortably breathable while shedding rain droplets; fully Waterproof rubber/PVC traps sweat inside.',
    ],
    advantages: [
      'Mercerization gives cotton near-silk lustre, higher tensile strength, and richer dye brilliance.',
      'Sanforization eliminates heartbreaking post-wash shrunken cuffs and tight collars.',
      'Adire, Batik, and Tie-Dye turn simple plain calico into high-value indigenous fashion & export crafts.',
    ],
    disadvantages: [
      'Excessive heavy starch sizing hides loose shoddy cheap weaves until the very first home wash turns cloth rag-thin!',
      'Harsh formaldehyde-based anti-crease resins weaken cotton durability slightly and irritate ultra-sensitive skin unless washed before first wear.',
      'Careless unfixed indigo/vat dyeing bleeds colour rapidly into white laundry loads unless washed cold & salt/fixative rinsed first.',
    ],
    table: {
      title: 'Key Textile Finishes & How to Verify Quality in the Market',
      headers: ['Finish Name', 'How It Works', 'Key Benefit to Wearer', 'Test / Label Clue'],
      rows: [
        ['Mercerization', 'Stretched cotton dipped in caustic soda', 'Silky lustre, +20% strength, brighter dye', '"Mercerized Cotton" tag; deep glow'],
        ['Sanforization', 'Steam-compressed mechanical pre-shrinking', 'Virtually zero future shrinkage (<1%)', '"Sanforized / Pre-Shrunk" stamp'],
        ['Napping / Brushing', 'Wire rollers tease tiny fluffy loop nap', 'Soft warm cosy fleece air trap', 'Fuzzy soft flannel surface'],
        ['Flame-Retardant', 'Phosphorus/chemical barrier coats fibres', 'Self-extinguishes sparks safely', 'Mandatory on kids’ sleepwear / safety gear'],
        ['Water-Repellent vs Proof', 'Silicone bead finish vs sealed plastic film', 'Beads rain calmly (breathable) vs zero leak', 'Breathable outdoor coat vs rubber poncho'],
        ['Resist (Adire/Batik)', 'Tied twine, wax, or cassava paste blocks dye', 'Unique bold hand-crafted geometric art', 'Colour penetrates evenly front & back!'],
      ],
    },
    diagram: {
      title: 'Yarn-Dyed Woven Check vs Printed Pattern Diagnostic',
      ascii:
        '   YARN-DYED (Gingham / Aso-Oke) :  Front Pattern  ==  Identical Back Pattern!\n' +
        '   SURFACE PRINT (Cheap Stamp)   :  Bright Front   !=  Pale Faint White Back!',
      description: 'Flip fabric over at the market stall—yarn-dyed weaves show crisp solid threads on both sides!',
    },
    workedExamples: [
      {
        problem: 'Amaka rubbed a corner of ultra-smooth shiny cheap white cotton fabric briskly between both thumbs over black paper—and fine white powder dust rained onto the paper while the fabric turned limp and loose! What deceptive temporary finish caught her eye?',
        steps: [
          '1. Dishonest weavers overload thin, wide-spaced grey cloth with heavy **chalk/starch Filling & Calendering** shine so it feels thick and polished at the stall!',
          '2. Rubbing cloth against itself flakes the hidden starch dust straight out, exposing flimsy loose gaps underneath before paying!',
        ],
        answer: 'Excessive temporary Starch/Chalk Sizing & Calendering disguise flimsy cloth; the thumb-rub dust test exposes it instantly.',
      },
      {
        problem: 'Explain the technical difference between **Adire Oniko** and **Adire Eleko** in traditional Nigerian textile coloration.',
        steps: [
          '1. Adire Oniko: Uses physical binding—tying tight raffia cord, pleats, or pebbles around cloth sections before dipping into dye vat so tied knots stay pale white.',
          '2. Adire Eleko: Uses chemical/paste resist—painting crisp geometric motifs with cooked cassava starch paste (*lafun*) before dyeing, then scraping dry starch off to reveal white lines!',
        ],
        answer: 'Oniko resists dye via tight raffia tying/knotting; Eleko resists dye via painted cassava starch paste stencils.',
      },
    ],
    keyPoints: [
      'Raw woven cloth ("Grey Goods") undergoes scouring, bleaching, and aesthetic/functional finishes before sale.',
      'Mercerization boosts cotton sheen, strength, and dye absorption; Sanforization locks pre-shrunk size (<1% shrink).',
      'Spot dishonest heavy starch sizing at markets by rubbing cloth softly over dark surfaces to check loose dust flaking.',
      'Distinguish breathable Water-Repellent finishes from non-breathable plastic Waterproof coatings.',
      'Dyeing occurs at Fibre, Yarn, Piece, or Printing stages—with traditional Adire Oniko/Eleko ranking among Nigeria’s finest resist textile arts.',
    ],
    topicSummary:
      'Fabric finishes transform rough grey loom cloth into durable, shrink-proof, colourfast textiles, while dyeing and indigenous Adire resist methods supply enduring artistry and value.',
    practiceQuestions: [
      { question: 'What are "Grey Goods" (Greige Cloth) in textile processing?', answer: 'Unbleached, un-dyed, unfinished cloth fresh off the weaving loom containing natural waxes and starch sizing.', explanation: 'Raw base prior to finishing.' },
      { question: 'State three dramatic improvements conferred onto cotton by Mercerization.', answer: 'Higher silk-like lustre, ~20% increased strength, and deeper brighter dye absorption.', explanation: 'Swelled round fibre tube.' },
      { question: 'Why should shoppers always look for "Sanforized" on school uniform fabrics?', answer: 'Guarantees fabric was mechanically pre-shrunk at the mill so later washes will not shrink cuffs or hems badly.', explanation: 'Saves resizing misery.' },
      { question: 'Compare a Water-Repellent jacket with a Waterproof PVC poncho.', answer: 'Water-repellent coats shed light droplets while letting body sweat vapour breathe out; waterproof PVC seals pores 100%, keeping heavy downpours out yet trapping hot perspiration inside.', explanation: 'Comfort vs total seal.' },
      { question: 'How can a buyer instantly distinguish genuine Yarn-Dyed Gingham from a surface-printed imitation?', answer: 'Inspect the reverse side: yarn-dyed checks look crisply identical front and back, while printed imitations appear faint/white underneath.', explanation: 'Flips cloth to check.' },
      { question: 'Distinguish between Adire Oniko and Adire Eleko.', answer: 'Adire Oniko uses tight raffia knots/ties to resist dye; Adire Eleko uses painted cassava-starch paste stencils to block dye selectively.', explanation: 'Proud Abeokuta textile art.' },
    ],
  },
  {
    id: 'sss-clothing-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'First Term',
    order: 6,
    title: 'Choosing Fabrics for Climate & Body',
    summary: 'Matching Fibre Conductivity & Colour to Tropical Heat vs Cold Rain; Selecting Optimal Prints, Stripes & Textures for Different Figure Silhouettes (Tall/Thin, Short/Full, Pear, Broad-Shouldered); Occasion Wardrobe Fit.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Have you noticed how the SAME tailored gown makes one cousin look effortlessly tall and poised, yet makes another look wide or swallowed whole? Tailoring genius isn’t luck—it’s **Optical Illusion & Climate Physics**! Knowing how **vertical seams, matte medium colours, and crisp draping weaves** flatter different body shapes alongside cool breathable Nigerian **cotton/linen** turns every Naira spent on cloth into confident comfort.',
    definitions: [
      { term: 'Thermal Conductivity & Breathability', meaning: 'Ability of open-woven cellulose fabrics (Cotton, Linen) to draw skin sweat moisture outward and dissipate body heat swiftly under sunny skies.' },
      { term: 'Optical Illusion in Clothing', meaning: 'Using line direction (vertical vs horizontal), colour brightness, print scale, and fabric shine deliberately to lengthen, widen, slim, or balance body proportions visually.' },
      { term: 'Matte vs Glossy Texture', meaning: 'Matte dull weaves (cotton crepe, soft gabardine) absorb light and visually slim areas; shiny reflective weaves (glossy satin, metallic brocade) bounce light outward making contours look fuller!' },
      { term: 'Figure Proportions (Silhouettes)', meaning: 'Natural body structural shapes—Hourglass, Pear (fuller hips), Inverted Triangle (broad shoulders), Tall Slender, Petite Short, or Full Figure.' },
      { term: 'Garment Scale Harmony', meaning: 'Matching print motif size, collar width, and belt thickness proportionately to the wearer’s height and bone frame!' },
    ],
    formulas: [
      { label: 'Core Figure-Flattering Optical Rules', expression: 'VERTICAL Lines / One Solid Colour = Taller & Slimmer!   |   HORIZONTAL Belts / Bold Shiny Prints = Shorter & Wider!', notes: 'Wait: Wearing contrasting dark skirt + bright white blouse cuts the torso visually into two shorter halves!' },
      { label: 'Climate-Matched Wardrobe Equation', expression: 'Humid Tropical Day = Light Tint + Loose Airy Cotton/Linen  |  Harmattan Chill = Layered Trapped Air (Wool/Cotton Knit!)', notes: 'Light colours REFLECT fierce sunlight heat, whereas dark black absorbs heat steadily!' },
    ],
    sections: [
      {
        heading: 'Dressing Comfortably for Tropical Sun, Humidity & Harmattan',
        paragraphs: [
          'Nigeria spans humid coastal rains, blazing afternoons, and crisp dusty Harmattan mornings! Under midday tropical heat, reach straight for **light-tinted, loose-cut open-weave Cotton, Linen, or Viscose Rayon**—light white/pastel tints reflect radiant sunrays while natural cellulose absorbs perspiration cleanly without breeding clammy skin rashes! Tight dark synthetic bodycon dresses trap hot sweat like mobile greenhouses!',
          'When chilly **Harmattan winds** sweep south in December/January, beat morning goosebumps without looking bulky via **lightweight trapped-air Layers**: cotton tee underneath + fine Acrylic/Wool cardigan + smooth tightly woven wind-blocking cotton/gabardine jacket over top—peeling effortlessly back down once midday sun warms up!',
        ],
      },
      {
        heading: 'Flattering Every Body Frame with Line, Print Scale & Texture',
        paragraphs: [
          'Celebrate EVERY human build thoughtfully through calm design illusions: for a **Petite / Short figure**, draw eyes smoothly head-to-toe using **monochromatic matching top-and-bottom tones**, narrow delicate V-necklines, fine vertical princess seams, and miniature scaled prints—skipping wide contrasting belts and giant overwhelming flowers that cut height in half!',
          'For a **Tall Slender figure**, enjoy horizontal yokes, wide bold sashes, tiered flared hems, chunky textures, and lively large Ankara medallions adding pleasing graceful breadth! Meanwhile, **Full Figures** look effortlessly tailored in firm smooth **matte** medium-drape weaves (soft crepe, gabardine, fluid cotton—avoiding BOTH tight clinging jersey AND bulky puffy organza!), subtle **V-necks**, and vertical open jackets; **Pear silhouettes** (wider hips) balance cleanly by placing bright detail/boat-necks near shoulders paired with calm dark straight/A-line skirts!',
        ],
      },
    ],
    typesList: [
      { name: 'Climate & Occasion Suitability', description: 'Absorbent airy cotton/linen for hot daily errands; durable crease-free blends for office travel.', example: 'Washable cool polycotton school uniform vs evening silk wedding wrapper.' },
      { name: 'Height & Width Illusions', description: 'Vertical lines & single-tone continuity elongate; horizontal stripes & contrast separates shorten/widen.', example: 'Princess-seamed shift dress elongating shorter figures cleanly.' },
      { name: 'Print Scale & Surface Shine', description: 'Small scattered motifs + matte drape flatter petite/full builds; bold wide prints + crisp taffeta add volume to tall slim frames.', example: 'Avoiding huge giant shiny satin bows on heavy hips.' },
    ],
    characteristics: [
      'True elegance prioritizes fit, posture, and ease of breathing—never cramped squeezing into tiny sizes!',
      'Bright shiny textures (satin, metallic sequins) advance visually and enlarge areas they cover.',
      'Matte smooth dark/medium shades recede quietly, refining busy contours.',
      'Horizontal contrast seams cut across height right where the colour changes!',
    ],
    advantages: [
      'Boosts personal self-confidence instantly without spending fortunes on expensive tailoring.',
      'Reduces prickly heat rash, sweat odour, and wardrobe discomfort in tropical classrooms/offices.',
      'Prevents costly impulsive fabric purchases that look stunning on racks yet awkward on your build.',
    ],
    disadvantages: [
      'Following rigid fashion fads blindly regardless of Nigerian heat or body frame causes constant tugging and sweat!',
      'Wearing shiny stiff brocade/taffeta across wide areas amplifies perceived bulk noticeably.',
      'Tight constricting waistbands/hems impede walking stride, blood flow, and comfortable sitting.',
    ],
    table: {
      title: 'Fabric, Line & Silhouette Selection Guide',
      headers: ['Figure / Climate Need', 'Best Line / Colour / Texture', 'AVOID / Watch Out For!'],
      rows: [
        ['Hot Humid Day', 'Light tints, loose airy Cotton/Linen/Voile', 'Tight dark 100% polyester or PVC coatings'],
        ['Harmattan Cold Wind', 'Layered cotton tee + tight windweave + wool knit', 'Single massive suffocating heavy coat (can’t peel midday!)'],
        ['Short / Petite', 'Single-colour head-to-toe, V-neck, fine vertical seams', 'Wide contrasting belt, giant prints, heavy ankle cuffs'],
        ['Tall Very Slender', 'Horizontal chest yokes, wide belts, lively large prints', 'Ultra-tight straight vertical stripes alone'],
        ['Full / Curvy Figure', 'Medium matte fluid drape (crepe/cotton), V-neck, fitted waist seam', 'Clinging thin jersey, shiny bright satin, stiff puffy ruffles!'],
        ['Pear Shape (Full Hips)', 'Bright necklines/puff sleeves top + calm dark A-line skirt', 'Shiny tight skirts or bright wide hip pockets'],
      ],
    },
    diagram: {
      title: 'Muller-Lyer Optical Illusion in Tailoring Lines',
      ascii:
        '   VERTICAL FLOW (TALL/SLIMMING):       HORIZONTAL BREAK (WIDER/SHORTER):\n' +
        '        │         V-Neck                          ┌─────────┐\n' +
        '        │   Unbroken 1-Tone                       │ Contrasting Top\n' +
        '        │    Princess Line             ═══════►   ├─────────┤ (Wide Belt!)\n' +
        '        │       Look!                             │ Contrasting Skirt',
      description: 'Vertical eye travel lengthens stature; bold horizontal breaks halt the eye and widen.',
    },
    workedExamples: [
      {
        problem: 'Chinyere is 1.52 m (petite) with fuller hips (Pear shape) shopping for an Ankara skirt-and-blouse wedding outfit. Give THREE smart tailoring and fabric recommendations.',
        steps: [
          '1. Choose **medium-to-small print motifs** in a crisp matte cotton rather than giant bold circles that overwhelm a 1.52m frame.',
          '2. Draw attention upward toward shoulders/face via a bright detailed neckline/sleeve top paired with a smooth dark-ground A-line skirt (no shiny hip ruffles!).',
          '3. Keep skirt-to-shoe tone harmonious and drop overly wide contrasting waistbands so vertical height flows smoothly.',
        ],
        answer: 'Small/medium print scale, detailed top balancing hips, smooth A-line dark skirt, and continuous vertical shoe/hem harmony.',
      },
      {
        problem: 'Why does wearing two light cotton shirts layered under a jacket keep a student warmer during chilly January Harmattan morning assembly than wearing ONE thick tight synthetic sweater directly over bare skin?',
        steps: [
          '1. Still air is one of nature’s finest thermal insulators!',
          '2. Multiple light layers trap calm warming air pockets cleanly between fabric layers while letting midday heat peel cleanly off layer-by-layer.',
        ],
        answer: 'Layered clothing traps warm insulating dead-air pockets efficiently while offering easy ventilation as midday sun warms up.',
      },
    ],
    keyPoints: [
      'Select cool, breathable light-tinted Cotton, Linen, or Rayon for hot Nigerian afternoons; layer breathable air-traps for chilly Harmattan mornings.',
      'Vertical seams, V-necks, and continuous monochrome outfits optically lengthen and slim silhouettes.',
      'Horizontal contrast stripes, wide belts, and shiny bright textures draw eyes sideways—widening tall slender frames cleanly.',
      'Match fabric drape & print scale to body bone structure (small motifs for petite frames, crisp matte medium drapes for fuller builds).',
      'True wardrobe elegance balances comfort, unrestricted movement, occasion modesty, and proportional style.',
    ],
    topicSummary:
      'Harmonizing fabric breathability, colour brightness, optical seam lines, and print scale lets every individual dress comfortably for Nigeria’s climate while highlighting natural figure balance.',
    practiceQuestions: [
      { question: 'Why are light pastel 100% Cotton or Linen outfits cooler than dark Polyester under fierce tropical sun?', answer: 'Light hues reflect solar radiation instead of absorbing heat, while open cellulose fibres absorb and evaporate sweat rapidly.', explanation: 'Comfort physics.' },
      { question: 'State two tailoring optical illusions helping a short person look taller and more balanced.', answer: 'Wear unbroken single-colour outfits head-to-toe with V-necklines and subtle vertical princess seams, avoiding wide contrasting belts.', explanation: 'Uninterrupted vertical eye path.' },
      { question: 'Why should shiny stiff fabrics like glossy brocade or taffeta generally be avoided over wide hips?', answer: 'Shiny crisp surfaces reflect light outward and stand stiffly away from skin, amplifying perceived width and volume.', explanation: 'Matte gentle drapes slim naturally.' },
      { question: 'Recommend two flattering features for balancing an "Inverted Triangle" figure (broad shoulders, narrow hips).', answer: 'Keep necklines calm/vertical (V-neck/halter) and add gentle volume below the waist via pleated, flared A-line, or soft-pocketed skirts/trousers.', explanation: 'Visual symmetry.' },
      { question: 'How should print motif size relate to body frame?', answer: 'Small-to-medium prints suit petite frames cleanly; bold large medallions sit gracefully on tall spacious frames.', explanation: 'Scale harmony.' },
      { question: 'Explain the principle behind "Layering" for chilly Harmattan mornings.', answer: 'Multiple thinner layers trap insulating warm air cushions efficiently while letting you remove outer layers easily as daytime temperature climbs.', explanation: 'Adaptable warmth.' },
    ],
  },
  {
    id: 'sss-clothing-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'First Term',
    order: 7,
    title: 'Basic Sewing Tools & Machine Parts',
    summary: 'Classifying Small Sewing Equipment (Measuring, Cutting, Marking, Stitching, Pressing); Anatomy & Threading Logic of Lockstitch Sewing Machines; Routine Oiling, Tension Fixes & Troubleshooting.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Think sewing only means pushing a needle up and down? Ask any master tailor in Aba or Kaduna—clean crisp hems start cleanly inside an organized **Small Sewing Box** AND a smoothly tuned **Lockstitch Sewing Machine**! Knowing why fabric shears MUST NEVER slice paper, how **Bobbin & Upper Spool Threads** twist cleanly inside cloth, and how **Upper Tension dials** fix ugly looped seams makes sewing frustration vanish!',
    definitions: [
      { term: 'Dressmaker’s Shears vs Pinking Shears', meaning: 'Dressmaker’s Shears = long bent-handle blades slicing fabric flat on cutting tables; Pinking Shears = zig-zag toothed blades trimming seam edges to curb fraying!' },
      { term: 'Tracing Wheel & Tailor’s Chalk', meaning: 'Marking tools transferring darts, pleats, and seam lines temporarily onto cloth without leaving permanent ink scars.' },
      { term: 'Lockstitch Mechanism', meaning: 'Classic domestic sewing-machine stitch interlocking ONE upper spool thread (passed down through needle eye) cleanly around ONE lower **Bobbin thread** inside fabric layers!' },
      { term: 'Feed Dogs & Presser Foot', meaning: 'Presser Foot holds cloth gently downward while jagged **Feed Dogs** beneath push fabric evenly forward step-by-step under the needle—NEVER yank fabric forcefully by hand!' },
      { term: 'Thread Tension Balance', meaning: 'Calibrated drag squeezing upper & lower threads so knots meet invisibly RIGHT INSIDE the middle thickness of two stitched fabric layers!' },
    ],
    formulas: [
      { label: 'Golden Sewing Shear Hygiene Law', expression: 'FABRIC SHEARS CUT CLOTH ONLY!   (Paper / Cardboard Dulls Blade Edges Rapidly — Use Separate Paper Scissors!)', notes: 'Also wipe blades softly dry and oil hinge screw occasionally so smooth gliding cuts never chew Ankara!' },
      { label: 'Tension Fault Instant Diagnostic Trick', expression: 'Loops Hanging UNDERNEATH Cloth?  ───▶  Fix UPPER Tension Too Loose!  |  Loops On TOP?  ───▶  Check Bobbin / Upper Too Tight!', notes: 'Always check BOTH threading paths with Presser Foot RAISED UP first!' },
    ],
    sections: [
      {
        heading: 'Five Essential Tool Groups Inside Every Sewing Kit',
        paragraphs: [
          'Organize your sewing box smartly by job: **1. Measuring** (**150 cm fibreglass tape measure**—replace stretched-out flimsy plastic tapes yearly!—clear grid ruler, seam gauge); **2. Cutting** (**bent-handle dressmaker shears**, tiny quick embroidery snips, toothed **pinking shears**, and a hooked **seam ripper** freeing mistaken stitches without nicking cloth!); **3. Marking** (chalk wedges, washable pencil, tracing wheel + carbon paper).',
          '**4. Stitching & Holding** (sharp fine glass-head pins, **pincushion** & magnetic pin tray, curved **metal thimble** shielding middle fingers cleanly, **hand needles**: Sharps for regular sewing vs Crewel for embroidery); **5. Pressing** (steam iron, sturdy padded board, sleeve board, damp pressing cloth preventing shiny scorches on dark serge trousers!).',
        ],
      },
      {
        heading: 'Mastering Lockstitch Machine Anatomy, Threading & Care',
        paragraphs: [
          'Trace the smooth **Upper Threading Path** with the **Presser Foot UP** (lifting the foot opens steel tension discs so thread seats neatly inside!): **Spool Pin -> Thread Guide -> Tension Discs -> Take-Up Lever** (never skip the Take-Up Lever—or thread snaps in two seconds!) -> **Needle Clamp Guide -> Needle Eye**! Meanwhile underneath, wind smooth even **Bobbin** thread, snap into the **Bobbin Case**, click into the shuttle hook, turn the **Balance Wheel** gently *toward you* once, and sweep both threads neatly backward behind the Presser Foot before lowering it!',
          'Protect your machine like gold: wipe lint dust out of **Feed Dogs** with a dry brush every project, apply **1 tiny drop of light sewing-machine oil** cleanly at marked oil points (wiping excess off on scrap cloth before good sewing!), **turn the Balance Wheel strictly TOWARD yourself**, match fresh **Needle Size** (#11 fine silk, #14 regular cotton, #16/#18 heavy denim!), and NEVER pull fabric violently past the needle or needles snap into flying splinters!',
        ],
      },
    ],
    typesList: [
      { name: 'Measuring & Marking Kit', description: 'Non-stretch tape measure, L-square/hem gauge, tailor’s chalk, tracing wheel + dressmaker’s carbon.', example: 'Marking crisp 1.5 cm seam allowances cleanly.' },
      { name: 'Cutting & Ripping Kit', description: '20 cm dressmaker shears, zig-zag pinking shears, seam ripper, thread snips.', example: 'Unpicking crooked stitches rapidly using seam ripper ball-tip.' },
      { name: 'Machine Controls & Stitch Parts', description: 'Spool pin, tension dial, take-up lever, presser foot lever, feed dogs, bobbin case, stitch-length regulator.', example: 'Shortening stitch length (2.0 mm) cleanly for delicate curves.' },
    ],
    characteristics: [
      'Always raise the Presser Foot UP before upper threading so thread enters deep inside Tension Discs!',
      'Lower thread loops on the UNDERSIDE of seams almost always indicate loose or mis-threaded UPPER tension!',
      'Bent handles on Dressmaker’s Shears let lower blade rest smoothly flat on cutting tables without distorting fabric layers.',
      'Turning the Balance Wheel backward jams bobbin thread horribly around shuttle hooks!',
    ],
    advantages: [
      'Dedicated sharp fabric shears cut smooth un-jagged seam allowances speeding sewing accuracy dramatically.',
      'Balanced lockstitch tension creates tough invisible seams tolerating brisk washing effortlessly.',
      'Simple 5-minute weekly brushing and 1-drop oiling extends sewing-machine lifespans beyond 30 years!',
    ],
    disadvantages: [
      'Cutting paper patterns with good fabric shears blunts microscopic precision edges immediately.',
      'Sewing thick denim with dull tiny #11 needles or pulling cloth forcibly causes dangerous flying broken needle shards!',
      'Dumping thick kitchen vegetable oil instead of clear refined sewing-machine oil gums mechanisms sticky solid!',
    ],
    table: {
      title: 'Sewing Machine Faults Diagnostic & Fix Guide',
      headers: ['Problem Observed', 'Most Likely Cause', 'Quick Corrective Fix'],
      rows: [
        ['Loops / bird’s-nest UNDER fabric', 'Upper thread missed tension discs or take-up lever!', 'Raise foot UP, completely re-thread top strictly!'],
        ['Skipped stitches on seam', 'Bent/blunt needle or inserted backwards!', 'Install crisp new needle matching fabric weight'],
        ['Upper thread keeps snapping', 'Tension too tight, rough needle eye, missed lever', 'Loosen upper dial slightly; re-thread cleanly'],
        ['Fabric won’t move / bunches', 'Feed dogs lowered or presser foot left UP!', 'Lower presser foot; check feed dog switch'],
        ['Needle snaps cleanly', 'Pulling cloth hard or hitting heavy brass pin!', 'Guide softly without pulling; pull pins before needle!'],
      ],
    },
    diagram: {
      title: 'Key Sewing Machine Parts & Balanced Lockstitch Profile',
      ascii:
        '   Spool Pin ─▶ Tension Discs ─▶ Take-Up Lever ─▶ Needle Eye\n' +
        '                                                      │\n' +
        '   BALANCED STITCH:  ═══✕═══✕═══✕═══  (Twist Locked Right Inside Cloth!)\n' +
        '   Presser Foot (Top)  +  Feed Dogs (Bottom Push Cloth Forward)',
      description: 'Clean lockstitches hide every twist junction neatly inside the middle fabric layer.',
    },
    workedExamples: [
      {
        problem: 'While stitching a clean cotton seam, Ada finds messy tangled thread loops bunching strictly **underneath** the lower fabric layer, even though the top surface stitch looks straight! Diagnose what went wrong and her exact fix.',
        steps: [
          '1. Golden rule: Bottom loops = UPPER threading/tension issue (NOT bottom bobbin!). Usually threaded while presser foot stayed DOWN, leaving upper thread outside the tight Tension Discs!',
          '2. Fix: Cut jam gently, lift Presser Foot ALL THE WAY UP so discs swing open, re-thread top cleanly through tension discs and Take-Up Lever, then test on scrap cloth.',
        ],
        answer: 'Upper thread missed tension discs (threaded with foot down); lift presser foot up and re-thread top cleanly.',
      },
      {
        problem: 'Why MUST a beginner turn the machine Balance Wheel **strictly toward themselves** rather than spinning it backward?',
        steps: [
          '1. The internal rotary/oscillating Bobbin Shuttle Hook is geared symmetrically for forward rotation only.',
          '2. Spinning backward tangles slack top thread into hard knots locked tightly inside the bobbin race!',
        ],
        answer: 'Turning backward jams upper and bobbin threads inside the shuttle race; always turn balance wheel gently forward toward yourself.',
      },
    ],
    keyPoints: [
      'Separate sewing tools cleanly by task: Measuring, Cutting (never cut paper with fabric shears!), Marking, Stitching, and Pressing.',
      'Always raise the Presser Foot UP while upper threading so tension discs open properly.',
      'Lower loops underneath seams signal loose UPPER tension or missed upper threading; re-thread top first!',
      'Guide cloth lightly—let serrated Feed Dogs move fabric evenly rather than tugging hands forcibly.',
      'Brush away lint after use, oil lightly with sewing-machine oil ONLY, and match needle size to cloth thickness.',
    ],
    topicSummary:
      'Mastering organized sewing tools alongside accurate lockstitch threading, tension diagnosis, needle matching, and gentle machine maintenance yields flawless seams and long tool life.',
    practiceQuestions: [
      { question: 'Why should true Dressmaker’s Shears NEVER be used to trim paper patterns or cardboard?', answer: 'Paper fibres rapidly microscopic-nick and dull sharp steel blades, making shears chew fabric edges awkwardly afterward.', explanation: 'Keep separate paper scissors.' },
      { question: 'State the specific role of (a) Pinking Shears, (b) Thimble, and (c) Feed Dogs.', answer: '(a) Cut zig-zag non-fraying seam edges; (b) Shields middle finger when pushing hand needles; (c) Serrated metal teeth pulling fabric evenly past the needle.', explanation: 'Key tool functions.' },
      { question: 'Why is raising the Presser Foot mandatory BEFORE threading the top of a sewing machine?', answer: 'Raising the presser foot opens the spring-loaded Tension Discs so the thread slides properly between them instead of floating loosely outside.', explanation: 'Prevents instant bottom bird’s-nests.' },
      { question: 'If loose messy loops keep appearing on the UNDERSIDE of stitched cloth, which thread needs re-threading or tightening?', answer: 'The UPPER spool thread (usually mis-threaded or loose upper tension)!', explanation: 'Fault shows opposite side.' },
      { question: 'State two dangerous bad habits that frequently break machine needles mid-seam.', answer: 'Sewing over thick pins left crosswise in cloth, or yanking fabric sharply backward/forward against the needle.', explanation: 'Remove pins as needle approaches.' },
      { question: 'What is the protective tip at the end of a Seam Ripper designed to do?', answer: 'The small red safety ball slides smoothly inside seams lifting stitches cleanly without slicing delicate woven cloth threads.', explanation: 'Safe fast unpicking.' },
    ],
  },
  {
    id: 'sss-clothing-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'First Term',
    order: 8,
    title: 'Taking Accurate Body Measurements',
    summary: 'Preparation Etiquette & Landmark Strings; Complete Guide to Upper-Body, Sleeve & Lower-Body Measurements; Distinguishing Tight Net Body Measurements vs Wearing Ease & Seam Allowances.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Even million-naira Swiss silk cut with crooked tape readings turns into an unwearable sack! Everything in dressmaking stands or falls cleanly on **Accurate Body Measurements**! Learning to tie a light waist reference cord, keep tape levels **strictly horizontal**, insert **two breathing fingers** politely where needed, and distinguish **Net Body Size** from **Wearing Ease** turns shaky guesswork into bespoke first-try fit.',
    definitions: [
      { term: 'Waist Anchor Cord', meaning: 'Thin ribbon or cord tied snugly around the wearer’s natural narrowest waistline first—providing one rock-steady anchor point for ALL vertical lengths (Back Waist, Skirt Length, Trouser Outseam)!' },
      { term: 'Bust / Chest Circumference', meaning: 'Fullest horizontal girth measured cleanly across shoulder blades behind and nipple apex/fullest chest in front with normal bra/posture.' },
      { term: 'Across Back & Across Chest', meaning: 'Narrow horizontal widths measured carefully halfway between neck shoulder socket and armpit creases so sleeves never pinch or sag off shoulders.' },
      { term: 'Net Body Measurement vs Wearing Ease', meaning: 'Net Measurement = snug exact tape measure over undergarments; Wearing Ease = intentional extra cm added (e.g., +4–8 cm on Bust!) so wearers breathe, sit, and raise arms freely!' },
      { term: 'Garment / Design Ease + Seam Allowance', meaning: 'Design Ease creates extra fullness (flared smock/agbada); Seam Allowance adds structural 1.5 cm stitch margins along pattern outer borders.' },
    ],
    formulas: [
      { label: 'Complete Pattern Width Calculation Formula', expression: 'Final Fabric Cut Width  =  Net Body Measure  +  Wearing Ease (+4 to 8 cm!)  +  Design Ease  +  Seam Allowances!', notes: 'Wait: Cutting strictly to Net Body Bust WITHOUT Wearing Ease yields a blouse impossible to zip or breathe in!' },
      { label: 'Vertical Length Anchor Rule', expression: 'Neck Bone (Nape C7) ──▶ Waist Cord  =  Back Waist Length   |   Waist Cord ──▶ Knee/Ankle  =  Skirt Length!', notes: 'Never measure waistlines loosely over bulky hoodies or heavy cargo belts!' },
    ],
    sections: [
      {
        heading: 'Rules for Taking Faultless, Respectful Body Measurements',
        paragraphs: [
          'Great measurement sessions follow five clean etiquette steps: **1. Wear Light Fitted Undergarments** (never jeans or thick sweaters!); **2. Stand Naturally Tall & Relaxed** looking straight ahead (sucking stomachs in or slouching ruins hems forever!); **3. Tie a Thin Waist String** cleanly around the natural bending waist; **4. Check Tape Measure Zero-End** and keep tape strictly level parallel to the floor all the way around hips and chest (**Stand Slightly Sideways**, never awkwardly nose-to-nose!).',
          '**5. Record Measurements Immediately in Ink** into a labeled notebook (**Name, Date, Exact cm**), measuring Bust, Waist, and Hips cleanly over **2 fingers tucked gently inside** or snug net reading with clear margin notes showing whether Ease is included yet!',
        ],
      },
      {
        heading: 'Key Vertical, Horizontal & Limb Readings Plus Wearing Ease',
        paragraphs: [
          'Follow a logical head-to-toe sequence so zero key numbers get skipped: **Upper Torso** (**Bust/Chest**, **Natural Waist**, **High Hip & Full Seat Hip ~18–20 cm below waist**, **Shoulder Width** bone-to-bone, **Across Back**, **Nape-to-Waist** from prominent back neck bone down to waist cord, and **Shoulder-to-Bust Apex** + **Front Waist Length** over fullest chest curve!).',
          '**Arms & Lower Limbs**: gently bend the wearer’s **Elbow ~45°** before measuring **Sleeve Length** from shoulder tip around bent elbow down to wrist bone—otherwise straight-arm sleeves pull awkwardly tight up forearms whenever elbows bend! Finish with **Wrist Girth**, **Upper Arm (Bicep)**, **Crotch Depth / Rise** (best read cleanly while sitting flat upright on a hard wooden chair from waist cord straight down to chair seat!), and **Waist-to-Hem Skirt/Trouser Lengths**.',
        ],
      },
    ],
    typesList: [
      { name: 'Circumference (Horizontal) Girths', description: 'Neck base, Bust/Chest, Natural Waist, Full Hip (18–20cm down), Upper Arm, Wrist.', example: 'Full Hip measured horizontally across fullest seat curve.' },
      { name: 'Vertical & Back Torso Lengths', description: 'Back Waist (Nape C7 to Waist), Front Waist, Bust Apex drop, Skirt/Dress Length.', example: 'Measuring Skirt Length consistently down from the tied waist cord.' },
      { name: 'Special Joint & Seated Readings', description: 'Bent-Elbow Sleeve Length and Seated Chair Crotch Depth.', example: 'Bending arm before running tape over elbow point avoids tight sleeves!' },
    ],
    characteristics: [
      'Uses pliable non-stretch fibreglass metric tape (always check end tip hasn’t snapped off!).',
      'Waist string acts as fixed zero-horizon eliminating overlapping/gapping vertical blouse-to-skirt errors.',
      'Circumferences hold strictly level parallel to the floor across back and front.',
      'Records clearly distinguish raw Net Body readings from Ease-added cutting totals.',
    ],
    advantages: [
      'First-time garments fit comfortably without endless awkward side-seam unpicking.',
      'Seated Crotch Depth prevents painful tight trousers or baggy drooping seats.',
      'Systematic top-to-bottom measurement sheets speed custom client orders cleanly.',
    ],
    disadvantages: [
      'Using old stretched cloth tapes yields false small numbers ruining entire yards of cut cloth!',
      'Measuring Bust/Hips over thick pockets, belts, or padded jackets distorts sizing wildly.',
      'Forgetting to add Wearing Ease to woven cottons guarantees popped side zippers on first wear!',
    ],
    table: {
      title: 'Standard Measurement Guide & Recommended Woven Wearing Ease',
      headers: ['Measurement Name', 'Exact Anatomical Landmark Path', 'Typical Woven Ease Added'],
      rows: [
        ['Bust / Chest', 'Fullest chest front + horizontal across shoulder blades behind', '+5 cm to +8 cm (fitted dress/shirt)'],
        ['Natural Waist', 'Narrowest torso crease marked cleanly by tied waist cord', '+1.5 cm to +2.5 cm breathing comfort'],
        ['Full Hip / Seat', 'Widest seat bulge (~18–20 cm below waist cord), tape level', '+4 cm to +6 cm walking/sitting ease'],
        ['Back Waist Length', 'Prominent C7 neck bone straight down spine to waist cord', 'Zero (Exact structural fit!)'],
        ['Sleeve Length', 'Shoulder bone tip around **BENT 45° elbow** to wrist bone', '+1 to +2 cm wrist comfort'],
        ['Crotch Depth (Rise)', 'Sitting straight on flat hard chair: waist cord down to chair seat', '+1.5 to +2.5 cm sitting comfort'],
      ],
    },
    diagram: {
      title: 'Front & Side Anatomical Landmark Guide',
      ascii:
        '       (C7 Neck Bone) ───┬── Shoulder Tip ──┐ (Bend Elbow 45°!)\n' +
        '                        │  Across Back/Chest │\n' +
        '        Bust (Apex) ────┼────────────────────┼── Elbow ─▶ Wrist\n' +
        '        WAIST CORD  ════╪════════════════════╪═ (Anchor Horizon!)\n' +
        '        Full Hip    ────┼────────────────────┼─ (~18–20cm down)',
      description: 'Tying a waist cord first anchors both upper-bodice drops and lower skirt/trouser lengths.',
    },
    workedExamples: [
      {
        problem: 'Halima’s Net Body measurements read: Bust = 88 cm, Waist = 70 cm, Hips = 96 cm. How wide should a tailored fitted woven cotton blouse pattern cut around her Bust (using +6 cm Wearing Ease + 1.5 cm seam allowance on all 4 panel edges: Front Left/Right + Back Left/Right -> 4 × 1.5 = 6 cm total circumference seam allowance)?',
        steps: [
          '1. Net Bust = 88 cm.',
          '2. Add Wearing Ease (+6 cm) = 88 + 6 = 94 cm finished garment circumference.',
          '3. Add 1.5 cm seam allowance on each side seam (Front Left + Front Right + Back Left + Back Right = 4 × 1.5 cm = +6 cm total) -> 94 + 6 = 100 cm total fabric cut width (assuming 2 side seams cleanly)!',
        ],
        answer: 'Finished blouse circumference = 94 cm; Total cut fabric including 1.5 cm side seam margins = 100 cm.',
      },
      {
        problem: 'Explain clearly why a student’s sleeve always turns 3 cm TOO SHORT when sitting or writing if measured with their arm hanging rigidly straight down at their side!',
        steps: [
          '1. Bending the human elbow stretches outer arm skin cleanly forward around the elbow joint by ~2.5–3.5 cm!',
          '2. Always place wearer’s hand gently on their hip (45° bent elbow) while running the tape from shoulder bone over elbow apex to wrist.',
        ],
        answer: 'Straight-arm measuring ignores elbow joint flexion extension; bending the arm gently onto the hip captures true comfortable sleeve reach.',
      },
    ],
    keyPoints: [
      'Measure over slim fitted under-layers using a firm, unstretched metric fibreglass tape.',
      'Tie a light string around the natural waistline FIRST to anchor both upper torso drops and lower skirt lengths accurately.',
      'Keep horizontal circumference tapes strictly level parallel to the floor and bend elbows 45° for sleeve lengths.',
      'Measure trouser Crotch Depth accurately while seated upright on a flat hard chair.',
      'Never confuse snug Net Body measurements with finished pattern cuts—ALWAYS add Wearing Ease + Seam Allowances cleanly.',
    ],
    topicSummary:
      'Accurate, respectful body measurement using fixed waist landmarks, level tapes, elbow flexion, and proper ease calculations provides the indispensable blueprint for comfortable bespoke tailoring.',
    practiceQuestions: [
      { question: 'Why do tailors tie a light string snugly around the waist BEFORE taking measurements?', answer: 'It locks an exact fixed natural-waistline landmark so upper Back/Front Waist Lengths meet lower Skirt/Trouser lengths seamlessly without gaps.', explanation: 'Eliminates vertical drift.' },
      { question: 'Differentiate between "Net Body Measurement" and "Wearing Ease".', answer: 'Net measurement is snug anatomical size; Wearing Ease is extra fabric room added intentionally (+4 to +8 cm on bust/hips) for breathing, sitting, and movement.', explanation: 'Prevents tight bursting seams.' },
      { question: 'Describe the correct posture for measuring Trouser Crotch Depth accurately without awkward guesswork.', answer: 'Have wearer sit upright flat on a hard wooden chair and measure vertically down the side from the waist cord straight to the chair seat.', explanation: 'Exact seated depth.' },
      { question: 'Why should flexible plastic cloth tape measures be replaced occasionally?', answer: 'Cheap cloth/soft plastic tapes stretch slowly over months of pulling, reading falsely small numbers on garments.', explanation: 'Use non-stretch fibreglass.' },
      { question: 'What happens to a dress’s back/front hang if horizontal hip tape dips downward at the back?', answer: 'It inflates hip reading inaccurately and distorts pattern darts.', explanation: 'Stand sideways to verify level horizontal.' },
      { question: 'Calculate total finished Waist circumference if a client’s Net Waist is 72 cm and pattern requires +2.5 cm Wearing Ease.', answer: '72 cm + 2.5 cm = 74.5 cm (plus seam allowances added separately on cut edges).', explanation: 'Comfort fit calculation.' },
    ],
  },
];
