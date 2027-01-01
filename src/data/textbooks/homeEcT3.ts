import type {ExtraSubjectTopic} from '../../types';

export const HOME_EC_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-home-ec-t3-s1',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'Third Term',
    order: 17,
    title: 'Simple Stitches & Home Care',
    summary: 'Overview linking basic hand-sewing stitches (temporary, permanent, decorative) to neat uniform upkeep, simple repairs, and creative home soft furnishings.',
    readMinutes: 9,
    introduction:
      'Knowing how to thread a needle and tie a neat knot saves uniforms before exams, trims cushions cleanly, and builds pride in caring for your home—no tailor wait required for a fallen button or tiny hem rip!',
    definitions: [
      { term: 'Temporary Stitch (Tacking / Basting)', meaning: 'Long loose running stitches holding fabric layers together briefly while fitting or sewing—removed afterward!' },
      { term: 'Permanent Stitch', meaning: 'Strong durable stitches left inside garments forever: **running stitch, backstitch, hemming, oversewing**.' },
      { term: 'Decorative / Embroidery Stitch', meaning: 'Colourful ornamental stitches beautifying pillowcases, table runners, and aprons (*chain, blanket, satin, cross stitch*).' },
      { term: 'Backstitch', meaning: 'Strongest hand-sewing stitch—mimics a sewing machine seam for sturdy rips!' },
      { term: 'Hemming Stitch', meaning: 'Nearly invisible small angled stitch holding skirt/trouser bottom edges crisp.' },
      { term: 'Home Care & Soft Furnishings', meaning: 'Keeping curtains, cushions, mats, and bedding clean, mended, and welcoming.' },
    ],
    formulas: [
      { label: 'Three Hand-Stitch Families', expression: 'Temporary (Tacking)  |  Permanent (Backstitch / Running / Hem)  |  Decorative (Chain / Cross)', notes: 'Start every permanent seam with a tiny double-back tack knot—avoid giant lumpy knots!' },
    ],
    notes: [
      'Always cut thread only **arm’s length (~45–50 cm)**—extra-long thread tangles into annoying knots every single pull!',
    ],
    sections: [
      {
        heading: 'When to Hand-Sew vs Machine-Sew',
        paragraphs: [
          'Hand stitches shine on delicate invisible **hems, fast school-morning button fixes, tacking pleats**, and fine embroidery. Sewing machines power long strong side seams cleanly.',
        ],
      },
      {
        heading: 'Safe Needle Etiquette',
        paragraphs: [
          'Park sharp needles inside a **pincushion**—never stick needles into mouths, shirt collars, or bare armchairs where someone can sit straight on them!',
        ],
      },
    ],
    typesList: [
      { name: 'Tacking / Basting', description: 'Even long temporary holding stitch (pulled out later!).' },
      { name: 'Backstitch', description: 'Ultra-strong repair seam matching machine lockstitch strength.' },
      { name: 'Blanket / Chain Stitch', description: 'Neat thick decorative edging for mats and aprons.' },
    ],
    characteristics: [
      'Match thread colour slightly **darker** than fabric—threads naturally appear lighter once stitched flat.',
      'Keep stitch lengths small and uniform (~2–3 mm for neat hems).',
    ],
    advantages: [
      'Fixing a tiny loose seam early stops the entire skirt or uniform ripping wide open!',
    ],
    disadvantages: [
      'Giant knots and sloppy wide uneven stitches pull apart on the very first wash.',
    ],
    table: {
      title: 'Three Main Hand-Stitch Groups',
      headers: ['Group', 'Example Stitches', 'Left in Garment?'],
      rows: [
        ['Temporary', 'Even/uneven tacking', 'No — removed after final seam'],
        ['Permanent', 'Running, backstitch, hemming', 'Yes — holds clothes together'],
        ['Decorative', 'Chain, cross, blanket, satin', 'Yes — adds beauty & trim'],
      ],
    },
    diagram: {
      title: 'Visual Guide to Core Stitches',
      ascii:
        '   Tacking (temp):   ─────   ─────   ─────  (Long loose)\n' +
        '   Running (perm):   ─── ─── ─── ─── ───    (Short even)\n' +
        '   Backstitch:       ═══════════════════    (Solid, strongest!)',
      description: 'Backstitch overlaps backward each step creating continuous rock-solid strength.',
    },
    workedExamples: [
      {
        problem: 'Your school trouser seam splits 4 cm open along the side. Which hand stitch repairs it strongest: tacking, running, or backstitch?',
        steps: [
          'Tacking is temporary and pulls straight apart.',
          'Running stitch can gap open under stretching.',
          '**Backstitch** overlaps backward seamlessly giving near sewing-machine strength!',
        ],
        answer: 'Use neat tight **backstitch**.',
      },
    ],
    keyPoints: [
      'Keep thread ~arm’s length (45–50 cm) to prevent tangles.',
      'Know the 3 groups: Temporary (tacking), Permanent (backstitch/hemming), Decorative (chain/cross).',
      'Always store needles strictly inside a pincushion—never in mouths or chairs.',
    ],
    topicSummary: 'Mastering neat temporary, strong permanent, and bright decorative hand stitches keeps clothes and home textiles looking sharp.',
    practiceQuestions: [
      { question: 'Which hand stitch is the **STRONGEST** permanent seam for mending split uniform pockets or trouser seams?', options: ['Loose tacking', 'Backstitch', 'Basting', 'Paper clip'], answer: 'Backstitch', explanation: 'Overlapping stitches lock together like a sewing machine.' },
      { question: 'Which temporary stitch holds fabric layers flat only while fitting and is pulled out after sewing?', options: ['Hemming', 'Tacking / basting', 'Cross stitch', 'Backstitch'], answer: 'Tacking / basting', explanation: 'Saves frustration during pinning and pressing.' },
      { question: 'Why should sewing thread be cut no longer than about arm’s length (45–50 cm)?', options: ['Saves scissors', 'Longer thread tangles and knots constantly while stitching', 'Matches buttons', 'Cuts sharper'], answer: 'Longer thread tangles and knots constantly while stitching', explanation: 'Smooth fast sewing with zero frustration.' },
      { question: 'Which decorative hand stitch is popular for neat borders along felt crafts, kitchen aprons, and mats?', options: ['Tacking', 'Blanket / buttonhole stitch', 'Loose knot', 'Staple'], answer: 'Blanket / buttonhole stitch', explanation: 'Both decorative and prevents fraying edges.' },
      { question: 'Where should a student park a sharp sewing needle when pausing for two minutes?', options: ['Between lips', 'Stuck inside classroom cushion', 'Inside a pincushion or needle case', 'On the floor'], answer: 'Inside a pincushion or needle case', explanation: 'Prevents painful swallowed or stepped-on needle injuries.' },
      { question: 'Which nearly invisible stitch holds folded skirt or trouser bottoms neatly inside?', options: ['Long tacking', 'Hemming stitch', 'Chain stitch', 'Safety pin'], answer: 'Hemming stitch', explanation: 'Catches only one tiny thread on the right side.' },
    ],
  },
  {
    id: 'ng-home-ec-t3-s2',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'Third Term',
    order: 18,
    title: 'Fibres & Fabrics (Cotton, Silk, Nylon)',
    summary: 'Natural plant/animal fibres (cotton, linen, wool, silk) vs man-made synthetics (nylon, polyester, viscose), Nigerian climate comfort, and basic fabric care.',
    readMinutes: 10,
    introduction:
      'Ever noticed how crisp **cotton shirts** keep you breezy in hot Lagos traffic while **polyester jerseys** trap sweaty heat? Knowing the difference between **natural and synthetic fibres** helps you pick comfy, long-lasting clothes!',
    definitions: [
      { term: 'Fibre', meaning: 'Tiny hair-like thread spun into **yarn**, then woven or knitted into **fabric**!' },
      { term: 'Natural Plant Fibres', meaning: '**Cotton** (fluffy bolls—cool, absorbent!) and **Linen** (flax stem—crisp, strong, breathes wonderfully!).' },
      { term: 'Natural Animal Fibres', meaning: '**Wool** (sheep fleece—warm jumper!) and **Silk** (silkworm cocoon—glossy luxury!).' },
      { term: 'Synthetic Fibres', meaning: 'Man-made petroleum fibres: **Nylon** (strong/stretchy!), **Polyester** (wrinkle-free, fast dry, less sweat-absorbent).' },
      { term: 'Blended Fabric', meaning: 'Mixing cotton + polyester (e.g., *school uniform shirts*!) for **cool comfort + easy ironing**.' },
      { term: 'Absorbency', meaning: 'Ability to soak up sweat easily—vital inside Nigeria’s warm humid climate!' },
    ],
    formulas: [
      { label: 'Fabric Building Chain', expression: 'Tiny Fibres  ─(spin)─►  Yarn  ─(weave / knit)─►  Cloth / Fabric  ─(sew)─►  Garment!', notes: 'Woven cloth holds stiff neat shapes (shirts/Ankara); knitted cloth stretches comfortably (T-shirts/socks)!' },
    ],
    notes: [
      'A classic safety warning: **nylon and polyester melt straight onto skin** near open gas/fire flames—wear **100% cotton aprons** when cooking over flames!',
    ],
    sections: [
      {
        heading: 'Best Fabrics for Hot Tropical Nigeria',
        paragraphs: [
          'Pure **cotton** (like vibrant *Ankara* and *Adire*!) and **linen** breathe freely, soak sweat gently, and wash cleanly. Heavy dark **polyester** feels clammy unless blended lightly with cotton.',
        ],
      },
      {
        heading: 'Simple Fibre Burn Clue (Teacher Demo Only!)',
        paragraphs: [
          '**Cotton/Linen** smells like burnt paper leaving soft grey ash. **Wool/Silk** smells like burnt hair. **Nylon/Polyester** melts into a hard black plastic bead!',
        ],
      },
    ],
    typesList: [
      { name: 'Cotton & Linen (Plant)', description: 'Cool, breathable, washable; wrinkles slightly (iron damp!).' },
      { name: 'Silk & Wool (Animal)', description: 'Soft luxury / warm insulation; hand-wash gently cool.' },
      { name: 'Nylon & Polyester (Synthetic)', description: 'Strong, wrinkle-free, fast-drying; watch high iron heat!' },
    ],
    characteristics: [
      'Keep hot irons turned **LOW** on silk, nylon, and polyester—high cotton heat melts them instantly!',
      'Cotton-poly blends give everyday school uniforms durability with less creasing.',
    ],
    advantages: [
      'Cotton stays gentle on sensitive baby skin and hot Nigerian afternoons.',
    ],
    disadvantages: [
      'Pure synthetics build static electricity and melt near blazing kitchen stoves.',
    ],
    table: {
      title: 'Common Fibres & Properties',
      headers: ['Fibre', 'Source', 'Tropical Comfort', 'Iron Heat Setting'],
      rows: [
        ['Cotton', 'Cotton plant boll', 'Excellent (cool & absorbent)', 'High (steam)'],
        ['Linen', 'Flax plant stem', 'Excellent (crisp & airy)', 'High (damp)'],
        ['Silk', 'Silkworm cocoon', 'Light, smooth, delicate', 'Low / inside-out'],
        ['Wool', 'Sheep fleece', 'Warm (cool Harmattan)', 'Low–Medium (steam cloth)'],
        ['Nylon / Polyester', 'Petroleum synthetic', 'Low absorbency (warm)', 'LOW — melts high!'],
      ],
    },
    diagram: {
      title: 'Natural vs Man-Made Fibre Tree',
      ascii:
        '                 [ TEXTILE FIBRES ]\n' +
        '            ┌────────────┴─────────────┐\n' +
        '       [Natural]                  [Synthetic]\n' +
        '    Plant: Cotton, Linen       Nylon, Polyester, Acrylic\n' +
        '    Animal: Silk, Wool',
      description: 'Origin dictates absorbency, iron heat limit, and best climate wear.',
    },
    workedExamples: [
      {
        problem: 'Explain why a **100% cotton apron** is much safer for cooking over open flames than a shiny thin **nylon** dress.',
        steps: [
          'Nylon is a petroleum thermoplastic synthetic—if sparks catch it, it **melts furiously into hot sticky burns** glued onto skin!',
          'Cotton burns slower without melting plastic drips, giving precious seconds to extinguish safely.',
        ],
        answer: 'Cotton does not melt onto skin; nylon melts dangerously near open flame.',
      },
    ],
    keyPoints: [
      'Fibres spin into yarn, then weave or knit into fabric.',
      'Cotton and linen (plant) stay coolest in Nigeria; silk and wool come from animals.',
      'Use LOW iron heat on nylon/polyester/silk and wear cotton while cooking near flames.',
    ],
    topicSummary: 'Understanding plant, animal, and synthetic fibres guides cool Nigerian clothing choices and melt-free ironing.',
    practiceQuestions: [
      { question: 'Which natural **PLANT** fibre is coolest, most sweat-absorbent, and ideal for Nigerian school weather (*Ankara/Adire*)?', options: ['Nylon', 'Polyester', 'Cotton', 'Wool'], answer: 'Cotton', explanation: 'Breathes comfortably and handles high-heat ironing.' },
      { question: 'Which luxurious natural fibre is spun from delicate **silkworm cocoons**?', options: ['Linen', 'Silk', 'Nylon', 'Polyester'], answer: 'Silk', explanation: 'Animal protein fibre with soft natural sheen.' },
      { question: 'What happens if you press a blistering-HOT cotton-setting iron straight onto a **nylon** shirt?', options: ['Turns extra crisp', 'Melts instantly ruining the shirt and coating the iron sole', 'Becomes silk', 'Brightens colour'], answer: 'Melts instantly ruining the shirt and coating the iron sole', explanation: 'Synthetics demand LOW gentle iron heat.' },
      { question: 'Why are cotton + polyester **blends** so popular for everyday school uniforms?', options: ['Never need washing', 'Combine cotton’s cool comfort with polyester’s wrinkle-free strength', 'Melt in sunlight', 'Too heavy'], answer: 'Combine cotton’s cool comfort with polyester’s wrinkle-free strength', explanation: 'Easy care and longer crisp wear.' },
      { question: 'Which fabric type is safer to wear while cooking over open gas flames?', options: ['Shiny nylon', '100% cotton', 'Thin polyester net', 'Plastic raincoat'], answer: '100% cotton', explanation: 'Never melts sticky burns onto skin.' },
      { question: 'In textile manufacturing, tiny hair-like fibres are twisted first into:', options: ['Buttons', 'Yarn / thread', 'Iron plates', 'Zippers'], answer: 'Yarn / thread', explanation: 'Yarn is then woven or knitted into fabric.' },
    ],
  },
  {
    id: 'ng-home-ec-t3-s3',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'Third Term',
    order: 19,
    title: 'Sewing Tools & Basic Stitches',
    summary: 'Safe kit essentials: dressmaker shears, tape measure, tailor’s chalk, pins/pincushion, thimble, seam ripper, needles, and neat sewing box habits.',
    readMinutes: 9,
    introduction:
      'Every neat seam starts inside a well-stocked **sewing box**! Knowing why fabric **shears** never touch paper, why a **thimble** saves sore fingers, and how a **seam ripper** fixes mistakes cleanly makes sewing pure joy.',
    definitions: [
      { term: 'Dressmaker’s Shears', meaning: 'Heavy angled scissors dedicated **STRICTLY to cutting cloth**—never paper or cardboard!' },
      { term: 'Tape Measure (Flexible)', meaning: 'Soft plastic ribbon measuring curved body waists, chests, and sleeves cleanly in cm/inches.' },
      { term: 'Tailor’s Chalk', meaning: 'Waxy coloured marker drawing crisp temporary pattern lines on fabric that brush off cleanly!' },
      { term: 'Thimble', meaning: 'Small dimpled metal/plastic cap worn on the **middle finger** pushing tough needles smoothly through thick denim/canvas.' },
      { term: 'Seam Ripper (Unpicker)', meaning: 'Tiny forked blade slicing sloppy stitches cleanly without tearing expensive cloth!' },
      { term: 'Pins & Pincushion', meaning: 'Sharp slender pins anchoring pattern papers flat—always counted and parked inside a padded pincushion!' },
    ],
    formulas: [
      { label: 'Core Tailor’s Scissors Rule', expression: 'Fabric Shears = CLOTH ONLY!   |   Paper Scissors = Paper Patterns ONLY!', notes: 'Cutting tough fibrous paper blunts razor fabric shears rapidly causing ragged chewed hems!' },
    ],
    notes: [
      'A classic workshop habit: always **close scissors flat** when passing them handle-first to a friend—never toss sharp blades across a table!',
    ],
    sections: [
      {
        heading: 'Grouping Sewing Tools Smartly',
        paragraphs: [
          '1) **Measuring**: flexible tape measure, metre rule. 2) **Marking**: tailor’s chalk, tracing wheel. 3) **Cutting**: shears, pinking shears (zig-zag anti-fray!), seam ripper. 4) **Sewing & Holding**: assorted needles, pins, thimble, thread spools.',
        ],
      },
      {
        heading: 'Caring for Your Sewing Kit',
        paragraphs: [
          'Store thread spools neat inside lidded boxes away from dust/sun fading; wipe steel blades dry lightly against humid rust; keep sharp needles inside closed magnetic or padded cases far from babies!',
        ],
      },
    ],
    typesList: [
      { name: 'Pinking Shears', description: 'Zig-zag teeth trimming edges to slow fabric fraying.' },
      { name: 'Hand Needles (Sharps/Crewels)', description: 'Thin eyes for cotton; wider eyes for thick embroidery thread.' },
      { name: 'Pressing Iron', description: 'Secret pro tool pressing crisp flat seams between steps!' },
    ],
    characteristics: [
      'Hold **tailor’s chalk** sharp for ultra-thin accurate pattern lines.',
      'Use a **seam ripper** pointing slightly upward away from fabric weave.',
    ],
    advantages: [
      'Organized sewing boxes let you mend loose buttons or hems cleanly in 5 minutes flat.',
    ],
    disadvantages: [
      'Loose scattered pins on carpets become nasty barefoot injuries.',
    ],
    table: {
      title: 'Essential Sewing Box Tools',
      headers: ['Tool', 'Group', 'Main Use'],
      rows: [
        ['Tape Measure', 'Measuring', 'Measure waists, hems, lengths'],
        ['Tailor’s Chalk', 'Marking', 'Temporary washable pattern lines'],
        ['Dressmaker’s Shears', 'Cutting', 'Crisp clean cloth cuts ONLY'],
        ['Thimble', 'Safety/Sewing', 'Protects finger pushing needle through thick cloth'],
        ['Seam Ripper', 'Correction', 'Undoes wrong stitches safely'],
      ],
    },
    diagram: {
      title: 'Four Essential Sewing Tool Groups',
      ascii:
        '   [Measure] ─► [Mark] ─► [Cut] ─► [Pin & Sew] ─► [Press Flat!]',
      description: 'Orderly preparation makes even beginner hems look tailor-finished.',
    },
    workedExamples: [
      {
        problem: 'Match each small sewing job to its exact tool: (a) Protecting your pushing finger on thick jeans denim, (b) Undoing a crooked sleeve seam safely, (c) Reducing cut cloth edge fraying.',
        steps: [
          '(a) Thick denim pushing guard → Thimble.',
          '(b) Removing wrong stitches → Seam ripper.',
          '(c) Anti-fray zig-zag cut → Pinking shears.',
        ],
        answer: '(a) Thimble, (b) Seam ripper, (c) Pinking shears.',
      },
    ],
    keyPoints: [
      'Reserve dressmaker shears strictly for fabric—never cut paper with them.',
      'Wear a thimble on the pushing finger when sewing heavy denim or uniform seams.',
      'Pass scissors handle-first and store all pins/needles safely inside pincushions.',
    ],
    topicSummary: 'Properly grouped, sharp, safely stored sewing tools turn repairs and creative crafts into smooth precision work.',
    practiceQuestions: [
      { question: 'Why should expensive dressmaker’s fabric shears NEVER be used to cut paper or cardboard?', options: ['Too heavy', 'Paper fibres dull blades quickly causing ragged fabric cuts', 'Stains paper', 'Wrong colour'], answer: 'Paper fibres dull blades quickly causing ragged fabric cuts', explanation: 'Keep separate paper scissors alongside!' },
      { question: 'Which protective cap worn on the pushing finger helps drive needles safely through thick denim jeans?', options: ['Chalk', 'Thimble', 'Tape measure', 'Seam ripper'], answer: 'Thimble', explanation: 'Stops painful needle-eye punctures.' },
      { question: 'Which tiny forked tool cleanly slices and removes crooked hand or machine stitches without tearing fabric?', options: ['Pinking shears', 'Seam ripper (unpicker)', 'Tailor’s chalk', 'Pins'], answer: 'Seam ripper (unpicker)', explanation: 'Saves garments cleanly during corrections.' },
      { question: 'Which special scissors cut a neat **zig-zag** edge that helps slow down cloth fraying?', options: ['Pinking shears', 'Wire cutter', 'Nail clipper', 'Paper trimmer'], answer: 'Pinking shears', explanation: 'Limits continuous unravelled threads.' },
      { question: 'Which tool is flexible enough to measure curved shoulders, waists, and sleeves accurately?', options: ['Wooden ruler', 'Flexible plastic tape measure', 'Try square', 'Chalk'], answer: 'Flexible plastic tape measure', explanation: 'Curves naturally around body contours.' },
      { question: 'How should you hand a closed pair of sharp scissors politely and safely to a classmate?', options: ['Blades pointing toward them', 'Handle-first with blades closed safely', 'Toss gently', 'Wide open'], answer: 'Handle-first with blades closed safely', explanation: 'Standard safe school rule.' },
    ],
  },
  {
    id: 'ng-home-ec-t3-s4',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'Third Term',
    order: 20,
    title: 'Mending, Patching & Button Fixing',
    summary: 'Extending garment life economically: sewing flat 2-hole/4-hole/shank buttons with a thread shank, darning small holes, patching worn knees/tears cleanly.',
    readMinutes: 9,
    introduction:
      'Throwing away a crisp school shirt just because **one button popped off** or a sleeve tore wastes hard-earned family cash! Learning neat **patching, darning, and button-shank sewing** rescues favourites cleanly in minutes.',
    definitions: [
      { term: 'Mending', meaning: 'Restoring torn, frayed, or button-missing garments promptly before tiny damage grows huge.' },
      { term: 'Patching', meaning: 'Sewing a matching fabric piece neatly over a worn tear or wide hole (strongest for elbows, knees, pockets!).' },
      { term: 'Darning', meaning: 'Weaving criss-cross matching threads across **small holes** (especially socks and knit sweaters!) so gaps close tightly.' },
      { term: 'Thread Shank', meaning: 'Tiny wrapped neck underneath a sewn button giving space for the **thick buttonhole fabric** to button flat without puckering!' },
      { term: '2-Hole / 4-Hole / Shank Button', meaning: 'Flat buttons (2 or 4 holes sewn X or parallel) vs dome buttons with a built-in rear loop!' },
      { term: 'Stitch in Time', meaning: 'Classic proverb: *"A stitch in time saves nine!"* — fix tiny rips straight away before they unzip the whole shirt!' },
    ],
    formulas: [
      { label: 'Button Shank Spacer Trick', expression: 'Lay One Matchstick / Toothpick Atop Button While Sewing  →  Pull Out  →  Wrap Neck 4×!', notes: 'Creates the EXACT perfect breathing space so buttons glide easily without ripping cloth!' },
    ],
    notes: [
      'When cutting a patch from matching cloth, **cut the patch grain parallel to the garment grain** and fold raw edges inward before hemming so it never shrinks crooked or frays after washing!',
    ],
    sections: [
      {
        heading: 'Darning vs Patching',
        paragraphs: [
          'Use **darning** for tiny pinholes in stretchy knitted socks/cardigans (**darning egg/mushroom** holds stretch evenly!). Use **patching** (calico/print/hemmed patch) for wider worn rips in firm woven uniforms and jeans.',
        ],
      },
      {
        heading: 'Saving Torn Belt Loops & Hems',
        paragraphs: [
          'Reinforce heavy corners (pocket tops, schoolbag straps) with tight repeated **bar-tacks**—tiny clustered backstitches carrying heavy pulling force effortlessly!',
        ],
      },
    ],
    typesList: [
      { name: 'Flat Button Fixing', description: 'Use doubled thread + toothpick shank spacer + wrapped neck.' },
      { name: 'Hemmed Patch', description: 'Neat durable double-stitched patch for uniform tears.' },
      { name: 'Stocking Darning', description: 'Interwoven basket-weave rows closing tiny sock holes.' },
    ],
    characteristics: [
      'Always iron patches flat afterward so repairs blend almost invisibly!',
      'Keep spare buttons clipped neatly inside a tiny envelope labeled by shirt.',
    ],
    advantages: [
      'Saves thousands of naira yearly while slashing wasteful textile landfill garbage.',
    ],
    disadvantages: [
      'Sewing buttons too tight with ZERO shank pulls fabric ugly and rips threads faster.',
    ],
    table: {
      title: 'Choosing the Right Repair Method',
      headers: ['Damage Type', 'Best Repair', 'Why'],
      rows: [
        ['Popped shirt button', 'Sew w/ doubled thread + thread shank', 'Withstands repeated buttoning smoothly'],
        ['Small hole in knitted sock', 'Matching yarn darning weave', 'Preserves soft comfortable stretch'],
        ['Wide rip on school trouser knee', 'Matching hemmed fabric patch', 'Restores strong solid wear area'],
        ['Loose hanging trouser hem', 'Invisible neat hemming stitch', 'Stops heels tripping and tearing cloth'],
      ],
    },
    diagram: {
      title: 'Thread Shank Under a Flat Button',
      ascii:
        '      [== BUTTON ==]\n' +
        '           ║║  ← Wrapped thread shank (~3 mm space)\n' +
        '   ────────┴┴──────── Garment cloth (fits buttonhole flat!)',
      description: 'Wrapped thread stems stop flat buttons pinching thick shirt plackets tight.',
    },
    workedExamples: [
      {
        problem: 'Explain the neat 4-step procedure to re-attach a **2-hole shirt button** strongly so it never pops off next week.',
        steps: [
          '1. Thread doubled matching thread with tiny knot hidden on the underside where the old button sat.',
          '2. Lay a matchstick/toothpick across the button face; sew up/down through both holes 5–6 times.',
          '3. Pull out the toothpick, lift the button slightly, and **wrap thread tightly 4–5 times** around the stem underneath (*shank!*).',
          '4. Pass needle to wrong side, tie tiny back-tack double knot, and clip neatly!',
        ],
        answer: 'Doubled thread + toothpick spacer + 4–5 shank wraps + underside knot.',
      },
    ],
    keyPoints: [
      'Fix small rips promptly ("a stitch in time saves nine").',
      'Always add a **thread shank** underneath flat buttons so thick buttonholes glide flat.',
      'Use **darning** for tiny knit/sock holes and **matching patches** for wide woven tears.',
    ],
    topicSummary: 'Simple button shanks, neat darning weaves, and matching hemmed patches rescue clothes affordably and sustainably.',
    practiceQuestions: [
      { question: 'Why is a small **thread shank** wrapped underneath a sewn flat coat or uniform button?', options: ['Adds extra colour', 'Gives breathing room for thick buttonhole cloth so the garment lays flat', 'Makes thread rust', 'Hides pins'], answer: 'Gives breathing room for thick buttonhole cloth so the garment lays flat', explanation: 'Prevents puckering and snapped threads.' },
      { question: 'Which simple repair method closes a **tiny round hole** in a knitted sock by weaving criss-cross yarn threads?', options: ['Bleaching', 'Darning', 'Ironing only', 'Zipping'], answer: 'Darning', explanation: 'Keeps soft stretch without stiff lumps.' },
      { question: 'Which repair method works BEST for a wide jagged tear across the knee of school trousers?', options: ['Tacking loosely', 'Hemmed matching fabric patch', 'Glue dot', 'Safety pin forever'], answer: 'Hemmed matching fabric patch', explanation: 'Strongest durable cloth reinforcement.' },
      { question: 'What simple household item works nicely as a spacer atop a flat button while sewing a thread shank?', options: ['Wet sponge', 'Toothpick or matchstick', 'Heavy stone', 'Scissors'], answer: 'Toothpick or matchstick', explanation: 'Pulled out right before wrapping the neck.' },
      { question: 'When applying a matching fabric patch over a uniform hole, how should the patch weave (grain) align?', options: ['Crooked diagonally randomly', 'Parallel to the garment’s own weave grain', 'Upside-down only', 'Doesn’t matter'], answer: 'Parallel to the garment’s own weave grain', explanation: 'Prevents crooked puckering after laundry.' },
      { question: 'What timeless proverb highlights why mending small rips immediately saves major expense?', options: ['Too many cooks spoil soup', 'A stitch in time saves nine', 'Look before leaping', 'Slow and steady'], answer: 'A stitch in time saves nine', explanation: 'Prevents tiny holes ripping whole seams wide.' },
    ],
  },
  {
    id: 'ng-home-ec-t3-s5',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'Third Term',
    order: 21,
    title: 'Laundry Steps & Stain Removal',
    summary: 'Complete laundry sequence (sorting, mending, soaking, washing, rinsing, drying, ironing), hard vs soft water, and removing blood, grease, ink, and rust stains safely.',
    readMinutes: 10,
    introduction:
      'Ever turned an entire pile of **bright white school shirts pink** with one bleeding red T-shirt? Proper **laundry sorting**, fast **stain rules**, and sun-smart drying keep uniforms sparkling bright year after year!',
    definitions: [
      { term: 'Sorting', meaning: 'Separating **WHITES**, **LIGHTS**, **DARKS/COLOURS**, and **heavily soiled items** BEFORE touching water!' },
      { term: 'Colourfast Test', meaning: 'Dabbing a hidden wet hem onto white tissue—if dye bleeds onto the tissue, wash that cloth **ALONE**!' },
      { term: 'Blotting (Not Rubbing!)', meaning: 'Gently pressing fresh stains to lift liquid out—wild rubbing pushes ink/oil deeper and ruins cloth nap!' },
      { term: 'Cold vs Hot Water Rule', meaning: '**Protein stains (blood, egg, milk)** demand **COLD water** first (hot water cooks protein permanently into cloth!).' },
      { term: 'Blueing / Mild Bleach', meaning: 'Brightens dingy whites (never pour straight bleach on coloured clothes or silk/wool!).' },
      { term: 'Line Drying in Shade', meaning: 'Sunlight sanitizes whites beautifully, while **bright prints/coloured clothes** dry inside-out in shade so UV won’t fade dyes!' },
    ],
    formulas: [
      { label: 'Complete 8-Step Laundry Order', expression: 'Sort ─► Empty Pockets/Mend ─► Stain Treat ─► Soak/Wash ─► Rinse Clear ─► Wring/Air ─► Iron ─► Store!', notes: 'Always check pockets for **pens, tissues, and coins** before tossing clothes in soapy water!' },
    ],
    notes: [
      'A classic laundry rescue: fresh **palm oil / grease** responds fast to a drop of **dishwashing liquid soap** rubbed gently before washing—dish soap breaks thick oil molecules cleanly!',
    ],
    sections: [
      {
        heading: 'Targeted Everyday Stain Removal',
        paragraphs: [
          '**Blood / Egg**: **COLD water** + salt/mild soap (never hot!). **Palm Oil / Grease**: dishwashing soap / chalk powder absorbs grease. **Ballpoint Ink**: dab gently with **isopropyl alcohol / methylated spirit** over a towel backing. **Sweat / Yellow Collar**: baking soda paste!',
        ],
      },
      {
        heading: 'Safe Crisp Ironing Tips',
        paragraphs: [
          'Sort clothes **coolest to hottest** (iron **nylon/silk FIRST** on low heat → **polyester** → **cotton/linen LAST** on high heat!). Unplug irons immediately after finishing and stand upright to cool!',
        ],
      },
    ],
    typesList: [
      { name: 'Protein Stains', description: 'Blood, milk, egg — ALWAYS cold water first!' },
      { name: 'Grease / Oil Stains', description: 'Palm oil, butter, groundnut — dish soap/absorbent chalk.' },
      { name: 'Ink & Dye Stains', description: 'Ballpoint pen — dab spirit carefully (test hidden seam first).' },
    ],
    characteristics: [
      'Rinse ALL soapy suds thoroughly—leftover detergent makes clothes stiff and itchy!',
      'Dry white cottons in bright sunshine; flip dark/bright clothes **inside-out** in airy shade.',
    ],
    advantages: [
      'Smart sorting and fast cold-water stain action double the crisp lifespan of school uniforms.',
    ],
    disadvantages: [
      'Leaving forgotten tissue paper or ballpoint pens in pockets ruins an entire wash load.',
    ],
    table: {
      title: 'Quick Stain Removal Rescue Guide',
      headers: ['Stain', 'Best Immediate Treatment', 'Avoid!'],
      rows: [
        ['Blood / Egg', 'Soak in COLD water + mild soap', 'NEVER hot water (sets permanently!)'],
        ['Palm Oil / Grease', 'Dishwashing soap + gentle wash', 'Leaving days to soak deeper'],
        ['Ballpoint Pen Ink', 'Blot with methylated spirit/alcohol', 'Smearing hard across shirt'],
        ['Mud / Clay', 'Let dry first, brush off, then wash', 'Smearing wet mud wider'],
      ],
    },
    diagram: {
      title: 'Smart Sorting Before Washing',
      ascii:
        '   [WHITES]   [LIGHTS]   [DARKS / COLOURS]   [BLEEDERS: Wash ALONE!]',
      description: 'Never mix brand-new bright reds or dark indigo *Adire* with crisp white shirts!',
    },
    workedExamples: [
      {
        problem: 'A student accidentally gets fresh red **blood** from a minor knee scrape on white school socks. Which water temperature must they rinse with FIRST, and why?',
        steps: [
          'Use **COLD running water** (with a little mild soap/salt) immediately.',
          'Hot water **coagulates (cooks)** blood protein right inside cotton fibres turning the stain permanently brown!',
        ],
        answer: 'COLD water first—never hot water on protein stains!',
      },
    ],
    keyPoints: [
      'Always sort whites, lights, darks, and check pockets before washing.',
      'Treat blood/milk/egg stains strictly with **COLD water** first.',
      'Iron coolest fabrics first (silk/nylon) up to hottest (cotton/linen) and unplug safely.',
    ],
    topicSummary: 'Proper sorting, instant stain-matched care, shade-smart drying, and temp-ordered ironing keep garments fresh and bright.',
    practiceQuestions: [
      { question: 'What water temperature MUST be used FIRST when rinsing fresh **blood or egg** stains out of white cloth?', options: ['Boiling hot water', 'COLD water', 'Hot soapy bleach', 'Steam iron'], answer: 'COLD water', explanation: 'Hot water cooks protein stains permanently into fibres.' },
      { question: 'Why should students always sort **WHITES** separately from bright reds and dark jeans before soaking?', options: ['Easier to fold', 'Prevents loose fabric dyes bleeding and ruining crisp white shirts', 'Uses less sun', 'Cools water'], answer: 'Prevents loose fabric dyes bleeding and ruining crisp white shirts', explanation: 'Simple habit saves entire wardrobes.' },
      { question: 'Which household liquid lifts fresh greasy **palm-oil** stains remarkably effectively before regular washing?', options: ['Pure sugar water', 'Liquid dishwashing soap', 'Cold milk', 'Dust'], answer: 'Liquid dishwashing soap', explanation: 'Formulated specifically to break down oily fats.' },
      { question: 'When ironing a mixed basket of silk, nylon, and cotton shirts, which fabric should be ironed **FIRST** on lowest heat?', options: ['Heavy cotton jeans', 'Damp linen tablecloth', 'Delicate nylon / silk', 'Wet canvas'], answer: 'Delicate nylon / silk', explanation: 'Avoids scorching fragile synthetic/protein clothes.' },
      { question: 'Why should bright coloured prints and dark *Adire* clothes be dried **inside-out in breezy shade**?', options: ['Gets wetter', 'Protects rich dyes from fading rapidly under harsh direct sunlight', 'Adds wrinkles', 'Attracts dust'], answer: 'Protects rich dyes from fading rapidly under harsh direct sunlight', explanation: 'Keep direct sun for sanitizing whites!' },
      { question: 'Checking uniform pockets before washing prevents disaster from forgotten items like:', options: ['Buttons sewn on', 'Ballpoint pens and tissue paper', 'Cotton collars', 'Hem stitches'], answer: 'Ballpoint pens and tissue paper', explanation: 'One uncapped pen ruins an entire laundry bucket.' },
    ],
  },
  {
    id: 'ng-home-ec-t3-s6',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'Third Term',
    order: 22,
    title: 'Care Labels & Clothes Storage',
    summary: 'Decoding universal garment care symbols (wash tub, iron dots, bleach triangle, tumble square, dry-clean circle), moth/mildew prevention, and smart folding/hanging.',
    readMinutes: 9,
    introduction:
      'Those tiny silky tags sewn inside collars aren’t scratchy nuisances—they are **secret life-savers** telling you exact wash heat, iron dots, and bleach bans so favourite jackets and blazers never shrink or melt!',
    definitions: [
      { term: 'Care Label', meaning: 'International pictogram tag inside garments showing exact safe washing, bleaching, drying, ironing, and dry-clean instructions.' },
      { term: 'Wash Tub Symbol', meaning: 'Shows water wash heat (**30°/40°/60°**), **hand inside tub** (= hand-wash gently!), or **X** (= do not wash!).' },
      { term: 'Triangle (Bleach)', meaning: 'Empty triangle = bleach OK; **Crossed-out X triangle** = **NO BLEACH!**' },
      { term: 'Iron Dots Symbol', meaning: '**1 dot** = Low (nylon/silk) | **2 dots** = Medium (wool/poly) | **3 dots** = High (cotton/linen)!' },
      { term: 'Circle (Dry Clean)', meaning: 'Plain circle = professional dry clean; crossed **X** = do not dry clean.' },
      { term: 'Mildew & Wardrobe Storage', meaning: 'Store ONLY **100% bone-dry clean** garments inside airy wardrobes—dampness breeds sour mildew spots and stains!' },
    ],
    formulas: [
      { label: 'Five Core Universal Care Shapes', expression: 'Tub = Wash  |  Triangle = Bleach  |  Square = Dry  |  Iron = Heat Dots  |  Circle = Dry-Clean', notes: 'An **X** stamped straight across ANY symbol means **DO NOT** do that step!' },
    ],
    notes: [
      'NEVER hang heavy stretched **knitted wool sweaters** on skinny wire hangers—they stretch ugly shoulder bumps! **Fold knitwear flat** on dry shelves instead!',
    ],
    sections: [
      {
        heading: 'Smart Safe Folding vs Hanging',
        paragraphs: [
          '**Hang** pressed shirts, blazers, silk dresses, and trousers on broad wooden/plastic hangers (**top button fastened!**). **Fold flat** T-shirts, socks, underwear, and heavy knitted sweaters cleanly so stacks stay visible!',
        ],
      },
      {
        heading: 'Stopping Tropical Wardrobe Damp & Insects',
        paragraphs: [
          'During rainy months, add dried **camphor/cedar blocks** (keep safely out of toddler reach!), air packed wardrobes open weekly, and wipe out dust—**never stash sweaty unwashed shirts** back beside clean clothes (attracts moths & odour!).',
        ],
      },
    ],
    typesList: [
      { name: '1 / 2 / 3 Iron Dots', description: 'Low (110°C) / Medium (150°C) / High (200°C).' },
      { name: 'Square Drying Symbols', description: 'Circle inside = tumble dry; horizontal bar = dry flat (sweaters!).' },
      { name: 'Crossed Triangle', description: 'Never use chlorine bleach!' },
    ],
    characteristics: [
      'Read garment care tags **BEFORE** throwing brand-new clothes in wash.',
      'Close zippers and fasten hooks before washing so teeth don’t snag delicate lace.',
    ],
    advantages: [
      'Reading five simple icons prevents shrunken wool, melted lace, and faded dark tees.',
    ],
    disadvantages: [
      'Packing slightly damp folded clothes during humid seasons causes permanent black mildew specks.',
    ],
    table: {
      title: 'Quick Care Label Decoder',
      headers: ['Shape', 'Meaning', 'Common Variation'],
      rows: [
        ['Washtub', 'Washing method', 'Hand icon = hand-wash cool only'],
        ['Triangle', 'Bleaching', 'Crossed X = DO NOT bleach'],
        ['Square', 'Drying', 'Flat bar = dry flat; vertical = hang'],
        ['Iron', 'Ironing temperature', '1 dot Low | 2 dots Med | 3 dots High'],
        ['Circle', 'Dry cleaning', 'P / F = professional solvent clean'],
      ],
    },
    diagram: {
      title: 'Iron Dot Heat Guide',
      ascii:
        '   [●  ]  LOW    (Nylon, Silk, Acrylic)\n' +
        '   [●● ]  MEDIUM (Polyester, Wool)\n' +
        '   [●●●]  HIGH   (Cotton, Linen)',
      description: 'Match dial dots directly to garment care label dots for scorch-free ironing.',
    },
    workedExamples: [
      {
        problem: 'A blazer tag displays: **Crossed Washtub (X) + Crossed Triangle (X) + Circle with "P"**. Explain clearly how to clean it safely.',
        steps: [
          'Crossed tub = **Do NOT wash in water**.',
          'Crossed triangle = **Do NOT bleach**.',
          'Circle with "P" = take to a professional **dry cleaner**!',
        ],
        answer: 'Do not water-wash or bleach; professional dry clean only.',
      },
    ],
    keyPoints: [
      'Five universal symbols: Tub (wash), Triangle (bleach), Square (dry), Iron (dots), Circle (dry clean).',
      'Fold heavy sweaters flat and hang structured shirts/blazers on broad hangers.',
      'Store only 100% clean bone-dry clothes to stop rainy-season mildew and odours.',
    ],
    topicSummary: 'Decoding five simple care symbols and dry breathable storage keep wardrobes sharp, mould-free, and long-lasting.',
    practiceQuestions: [
      { question: 'On a clothing care tag, which shape tells you whether **bleaching** is allowed?', options: ['Circle', 'Triangle', 'Square', 'Washtub'], answer: 'Triangle', explanation: 'A crossed-out triangle strictly forbids bleach.' },
      { question: 'What does an **iron symbol with ONLY ONE DOT (●)** inside mean?', options: ['Use blazing maximum steam', 'Use LOW cool iron temperature', 'Do not hang', 'Tumble dry'], answer: 'Use LOW cool iron temperature', explanation: 'Protects delicate nylon, silk, and synthetics.' },
      { question: 'What does a **hand reaching inside a washtub** symbol instruct?', options: ['Boil strongly', 'Dry clean only', 'Hand-wash gently', 'Bleach twice'], answer: 'Hand-wash gently', explanation: 'Avoid rough machine tumbling.' },
      { question: 'How should heavy knitted wool sweaters be stored to stop ugly stretched shoulder bumps?', options: ['Hung wet on thin wire hangers', 'Folded flat neatly on a dry shelf', 'Crumpled on floor', 'Pinned in sun'], answer: 'Folded flat neatly on a dry shelf', explanation: 'Gravity stretches hanging knitwear out of shape.' },
      { question: 'What ugly problem ruins folded cotton clothes packed away inside dark wardrobes while **still slightly damp**?', options: ['Turns shiny gold', 'Sour smell and black fungal mildew spots', 'Becomes waterproof', 'Cools room'], answer: 'Sour smell and black fungal mildew spots', explanation: 'Dry clothes 100% thoroughly before storing!' },
      { question: 'What does a **plain circle** icon on a luxury suit care label refer to?', options: ['Ironing speed', 'Professional dry cleaning', 'Hand-stitch size', 'Bleach type'], answer: 'Professional dry cleaning', explanation: 'Preserves tailored linings and wool shape.' },
    ],
  },
  {
    id: 'ng-home-ec-t3-s7',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'Third Term',
    order: 23,
    title: 'Consumer Rights & Redress',
    summary: 'Eight universal consumer rights, Nigeria’s FCCPC, NAFDAC, and SON protections, spotting scams/expired goods, and polite steps to seek fair redress.',
    readMinutes: 9,
    introduction:
      'Every time you buy bread, school shoes, phone airtime, or medicine, **YOU are a consumer**! Knowing your **legal rights** protects your hard-earned pocket money from expired snacks, rigged scales, and silent "no refund" tricks.',
    definitions: [
      { term: 'Consumer', meaning: 'Anyone who buys and uses goods or services for personal/family needs—not for reselling.' },
      { term: 'Consumer Rights', meaning: 'Protected guarantees: **Safety, Information, Choice, Hearing/Voice, Redress, Education, Basic Needs, Healthy Environment**!' },
      { term: 'Redress', meaning: 'Fair fix owed when sold defective or fake items: **replacement, repair, or full cash refund**!' },
      { term: 'FCCPC', meaning: '**Federal Competition & Consumer Protection Commission**—Nigeria’s chief watchdog defending fair honest markets!' },
      { term: 'Receipt / Proof of Purchase', meaning: 'Dated printed/written slip proving WHAT you bought, WHERE, WHEN, and HOW MUCH—vital for refunds!' },
      { term: 'Consumer Responsibilities', meaning: 'Read labels, ask questions, **keep receipts**, check expiry/seals, and report dishonest frauds honestly.' },
    ],
    formulas: [
      { label: 'Polite 4-Step Redress Ladder', expression: '1. Return Calmly w/ Receipt  →  2. Speak to Manager  →  3. Written Complaint  →  4. FCCPC / NAFDAC / SON!', notes: 'Stay calm and polite—screaming loses sympathy while calm receipts win swift refunds!' },
    ],
    notes: [
      'A classic Nigerian shop myth: a sign reading **"NO REFUND AFTER PAYMENT"** does **NOT** let a seller legally dump expired, rotten, or broken fake goods onto you!',
    ],
    sections: [
      {
        heading: 'Smart Questions Before Paying',
        paragraphs: [
          'Check **expiry date & NAFDAC/SON seal**, verify exact weight/price clearly, inspect fragile goods/clothes inside good lighting, and **test electronics inside the shop** before leaving!',
        ],
      },
      {
        heading: 'Avoiding Online & Social-Media Scams',
        paragraphs: [
          'Beware absurdly cheap *"pay first to unknown account"* ads with zero physical address or reviews! Use trusted verified stores, cash-on-delivery where safe, and keep transfer screenshots.',
        ],
      },
    ],
    typesList: [
      { name: 'Right to Safety', description: 'Zero toxic foods, exploding fakes, or expired meds.' },
      { name: 'Right to Information', description: 'Clear ingredients, exact weights, expiry dates, honest prices.' },
      { name: 'Right to Redress', description: 'Fair refund/swap/repair when goods arrive faulty.' },
    ],
    characteristics: [
      'Always collect and keep receipts for shoes, electronics, and major groceries.',
      'Check **NAFDAC** for consumables and **SON** for cables, appliances, and bulbs.',
    ],
    advantages: [
      'Informed consumers force markets to improve quality, safety, and honest pricing for everyone.',
    ],
    disadvantages: [
      'Throwing receipts away immediately makes proving faulty warranty claims very tough.',
    ],
    table: {
      title: 'Consumer Watchdog Agencies in Nigeria',
      headers: ['Agency', 'What They Protect'],
      rows: [
        ['FCCPC', 'General consumer rights, unfair contracts, refunds & pricing'],
        ['NAFDAC', 'Safe packaged foods, water, cosmetics, and medicines'],
        ['SON', 'Quality standards on cables, appliances, tyres & industrial goods'],
      ],
    },
    diagram: {
      title: 'Consumer Redress Pathway',
      ascii:
        '   Faulty Item + Receipt ─► Polite Shop Return ─► Manager ─► FCCPC / NAFDAC / SON',
      description: 'Documentation and calm persistence resolve most unfair sales smoothly.',
    },
    workedExamples: [
      {
        problem: 'You buy a sealed box of cereal at a supermarket, open it at home, and find it **already expired by 2 months**. Outline your calm smart redress steps.',
        steps: [
          '1. Stop eating it immediately and keep the **box + payment receipt** intact.',
          '2. Return politely to the shop’s customer-service desk asking calmly for a **fresh in-date swap or full refund**.',
          '3. If refused rudely, escalate to the manager and report the outlet to **FCCPC / NAFDAC**!',
        ],
        answer: 'Keep receipt + box, request calm swap/refund, escalate to FCCPC/NAFDAC if denied.',
      },
    ],
    keyPoints: [
      'Core rights include Safety, Honest Information, Choice, and Fair Redress.',
      'Keep receipts and test items before leaving—report dishonest sales to FCCPC/NAFDAC/SON.',
      '"No refund" signs never excuse selling rotten, expired, or counterfeit goods.',
    ],
    topicSummary: 'Checking labels, saving receipts, and knowing FCCPC/NAFDAC/SON protections turn buyers into confident smart consumers.',
    practiceQuestions: [
      { question: 'Which Nigerian watchdog agency champions general consumer rights, fair competition, and refund complaints?', options: ['NFF', 'FCCPC', 'WAEC', 'NTA'], answer: 'FCCPC', explanation: 'Federal Competition and Consumer Protection Commission.' },
      { question: 'Getting a fair refund, free repair, or replacement when sold a defective product is called the Right to:', options: ['Silence', 'Redress', 'Danger', 'Secrecy'], answer: 'Redress', explanation: 'Protects buyers from cheated transactions.' },
      { question: 'Why is keeping your **printed receipt** crucial after buying a blender or new pair of school shoes?', options: ['For paper airplanes', 'Acts as dated proof of purchase if you need warranty repair or refund', 'Lowers price later', 'Tests electricity'], answer: 'Acts as dated proof of purchase if you need warranty repair or refund', explanation: 'Essential evidence for redress.' },
      { question: 'Which consumer **RESPONSIBILITY** pairs naturally with the Right to Safety?', options: ['Closing eyes when buying', 'Reading expiry dates, checking seals, and following usage labels', 'Throwing receipts immediately', 'Ignoring warnings'], answer: 'Reading expiry dates, checking seals, and following usage labels', explanation: 'Alert buyers stay safer.' },
      { question: 'Does a shop’s small printed sign saying "NO REFUND AFTER PAYMENT" legally permit selling **expired milk**?', options: ['Yes always', 'NO — selling expired unsafe consumables breaks Nigerian law regardless of signs!', 'Only on Mondays', 'Only to students'], answer: 'NO — selling expired unsafe consumables breaks Nigerian law regardless of signs!', explanation: 'Safety laws override unfair disclaimers.' },
      { question: 'What is the calm FIRST step upon discovering a brand-new radio bought today doesn’t turn ON?', options: ['Smash it in the road', 'Return politely with receipt and packaging requesting swap/refund', 'Insult online immediately', 'Throw receipt away'], answer: 'Return politely with receipt and packaging requesting swap/refund', explanation: 'Professional polite action gets quickest results.' },
    ],
  },
  {
    id: 'ng-home-ec-t3-s8',
    levelId: 'jss',
    subjectId: 'ng-home-ec',
    term: 'Third Term',
    order: 24,
    title: 'Home Crafts & Small Enterprise',
    summary: 'Creative Nigerian home crafts (beadwork, tie-dye/Adire, knitting, soap/liquid-wash making, baking snacks), costing/profit math, packaging, and honest entrepreneurship.',
    readMinutes: 10,
    introduction:
      'Imagine turning skills from JSS Home Economics—**liquid soap, beaded bracelets, *Adire* scarves, or oven-warm meat pies**—into your own clean honest income! Smart costing, attractive packaging, and spotless hygiene build thriving micro-businesses!',
    definitions: [
      { term: 'Home Craft', meaning: 'Useful decorative items created skillfully by hand at home: beadwork, *Adire*, crocheted caps, braided mats, throw pillows.' },
      { term: 'Entrepreneurship', meaning: 'Spotting an everyday community need, organizing materials creatively, and delivering honest value for fair profit.' },
      { term: 'Cost Price (CP)', meaning: 'TOTAL spent creating one item: ingredients/beads + packaging + cooking gas/transport + labels!' },
      { term: 'Selling Price (SP) & Profit', meaning: '**Profit = Selling Price − Cost Price** (must cover effort + leave cash to buy fresh stock!).' },
      { term: 'Branding & Packaging', meaning: 'Clean sealed food wraps, clear expiry labels, neat logos, and hygienic presentation boosting customer trust.' },
      { term: 'Customer Service', meaning: 'Smiling politely, delivering exact promised quantities ON TIME, and keeping prices fair!' },
    ],
    formulas: [
      { label: 'Core Small-Business Profit Formula', expression: 'Profit = Total Sales Revenue − Total Costs (Materials + Gas + Packaging + Transport)', notes: 'Never spend **your whole sales cash**—always keep the Cost Price money untouched to restock tomorrow!' },
    ],
    notes: [
      'If making **food snacks or liquid soaps** to sell commercially, obey strict hygiene and register properly with **NAFDAC** as your business scales up!',
    ],
    sections: [
      {
        heading: 'Low-Startup Home-Craft Ideas in Nigeria',
        paragraphs: [
          '1) **Liquid dish/laundry soap** (high daily repeat demand!). 2) **Healthy packaged snacks** (*chin-chin, coconut candy, plantain chips, meat pies*). 3) ***Adire* / tie-dye totes & shirts**. 4) **Beaded jewellery & hair accessories**.',
        ],
      },
      {
        heading: 'Record-Keeping From Day One',
        paragraphs: [
          'Keep a tiny notebook tracking **Date | Money In | Money Out | Profit**. Guessing profits from your pocket empties capital silently!',
        ],
      },
    ],
    typesList: [
      { name: 'Food & Snack Micro-Ventures', description: 'Chin-chin, *puff-puff*, zobo, baked cupcakes.' },
      { name: 'Household Chemical Crafts', description: 'Liquid dish soap, air fresheners, safe disinfectants.' },
      { name: 'Textile & Decor Crafts', description: '*Adire* tees, throw pillows, beadwork, crocheted bags.' },
    ],
    characteristics: [
      'Wear gloves and clean aprons consistently when mixing soaps or packing snacks.',
      'Reinvest early small profits steadily to grow bigger packaging batches.',
    ],
    advantages: [
      'Transforms classroom knowledge into honest financial self-reliance with low startup capital.',
    ],
    disadvantages: [
      'Spending business capital on personal treats kills growing micro-enterprises overnight.',
    ],
    table: {
      title: 'Key Pillars of a Successful Home Business',
      headers: ['Pillar', 'Action That Builds Growth'],
      rows: [
        ['Quality & Hygiene', 'Fresh clean ingredients & spotless sealed packaging'],
        ['Honest Costing', 'Count gas, nylon packs, transport — not flour alone!'],
        ['Punctuality', 'Deliver ordered event snacks strictly on time'],
        ['Record-Keeping', 'Write every sale & expense down daily'],
      ],
    },
    diagram: {
      title: 'Growing a Small Home Enterprise',
      ascii:
        '   Skill ─► Clean Sample ─► Fair Cost+Profit ─► Happy Buyers ─► Reinvest & Grow!',
      description: 'Keeping capital separate from profit fuels steady honest expansion.',
    },
    workedExamples: [
      {
        problem: 'Amaka bakes **20 packs of chin-chin** spending ₦6,000 on ingredients, ₦1,000 on gas, and ₦1,000 on crisp sealed pouches. She sells all 20 packs at **₦550 each**. Calculate Total Cost, Total Sales, and Profit!',
        steps: [
          'Total Cost = 6,000 + 1,000 + 1,000 = ₦8,000.',
          'Total Sales = 20 × ₦550 = ₦11,000.',
          'Profit = 11,000 − 8,000 = **₦3,000** (keep ₦8,000 untouched to bake the next batch!).',
        ],
        answer: 'Total Cost ₦8,000 | Sales ₦11,000 | Profit ₦3,000.',
      },
    ],
    keyPoints: [
      'Always count gas, packaging, and transport inside Cost Price—not raw ingredients alone.',
      'Keep capital strictly separated from profit so businesses never stall.',
      'Spotless hygiene, clear packaging, honest records, and punctuality win loyal repeat buyers.',
    ],
    topicSummary: 'Combining Home Economics craft mastery with honest costing, hygiene, and bookkeeping launches thriving small enterprises.',
    practiceQuestions: [
      { question: 'If baking 10 meat pies costs ₦3,500 total (flour, meat, gas, bags) and all 10 sell at ₦500 each, what is the NET PROFIT?', options: ['₦500', '₦1,500', '₦3,500', '₦5,000'], answer: '₦1,500', explanation: 'Sales (₦5,000) − Total Cost (₦3,500) = ₦1,500.' },
      { question: 'Why should small-business beginners NEVER spend their entire daily sales cash on personal treats?', options: ['Coins are heavy', 'Spending the Cost Price capital leaves zero money to buy fresh materials tomorrow', 'Attracts ants', 'Unlawful'], answer: 'Spending the Cost Price capital leaves zero money to buy fresh materials tomorrow', explanation: 'Always protect working capital first.' },
      { question: 'Which item is often FORGOTTEN by beginners calculating the true cost of homemade *chin-chin* or snacks?', options: ['Wheat flour', 'Cooking gas, packaging pouches, and transport', 'Selling price', 'Customer name'], answer: 'Cooking gas, packaging pouches, and transport', explanation: 'Hidden consumables eat directly into profits.' },
      { question: 'What simple habit helps a young entrepreneur track honestly whether their craft business is growing or losing cash?', options: ['Guessing at midnight', 'Writing down every daily sale and expense inside a cash notebook', 'Hiding coins under pillows', 'Ignoring costs'], answer: 'Writing down every daily sale and expense inside a cash notebook', explanation: 'Foundation of real business success.' },
      { question: 'Why do neat sealed pouches and crisp printed labels boost sales of homemade snacks?', options: ['Makes snacks heavier', 'Shows hygiene, professionalism, and builds instant buyer trust', 'Hides bad taste', 'Blocks oxygen only'], answer: 'Shows hygiene, professionalism, and builds instant buyer trust', explanation: 'Presentation adds real market value.' },
      { question: 'Which Nigerian home craft makes use of resist tying and indigo dye to create gorgeous patterned fabrics?', options: ['Beading', '*Adire* / tie-dye craft', 'Crocheting', 'Wood carving'], answer: '*Adire* / tie-dye craft', explanation: 'Iconic creative heritage supporting thriving fashion brands.' },
    ],
  },
];
