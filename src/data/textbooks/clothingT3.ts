import type { ExtraSubjectTopic } from '../../types';

export const CLOTHING_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-clothing-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'Third Term',
    order: 17,
    title: 'Pattern Drafting & Garment Care',
    summary: 'Drafting Foundational Skirt & Bodice Slopers Step-by-Step from Body Measurements (Quarter-Width Maths, Ease & Dart Placement), Style Adaptation (Slash & Spread A-Line), Plus Daily Wardrobe Care & Seasonal Storage.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Step across from following someone else’s envelopes into **Real Textile Architecture**: drafting your very own **Custom Basic Skirt & Bodice Block** directly from tape measurements, transforming flat rectangles into flared A-lines via **Slash-and-Spread**, and pairing smart crafting with **Post-Wear Garment Care** (brushing dust, padded hangers, air-drying sweat) so masterpieces endure crisply for years!',
    definitions: [
      { term: 'Pattern Drafting (Quarter-Frame Grid)', meaning: 'Constructing half-front and half-back symmetric pattern blocks cleanly on a rectangular construction box built from ¼ Hip/Bust width × Garment Length!' },
      { term: 'Ease Distribution on Blocks', meaning: 'Adding comfortable breathing allowance cleanly into draft boxes—typically making Front ¼ slightly larger (+0.5–1 cm) than Back ¼ to allow graceful forward bust/tummy contour!' },
      { term: 'Dart Suppression Calculation', meaning: 'Calculating exact excess fabric wedged out as waist darts: **Hip Quarter Box Width − Waist Quarter Size = Total Excess Suppression** split smoothly into crisp darts!' },
      { term: 'Slash-and-Spread Manipulation', meaning: 'Classic flat pattern magic: slicing straight up from skirt hem to dart tip, closing the waist dart cleanly, and watching the hem swing open automatically into a graceful **A-Line Flare**!' },
      { term: 'Garment Resting & Rotation', meaning: 'Hanging worn dresses/suits freely for 24 hours post-wear before re-wearing or boxing so natural wool/cotton moisture evaporates and fibres bounce back wrinkle-free.' },
    ],
    formulas: [
      { label: 'Quarter-Block Skirt Draft Width & Dart Formula', expression: 'Block Width = (Full Hip + 4 cm Ease) ÷ 4   |   Excess at Waist = Block Width − [(Waist + 2 cm Ease) ÷ 4] = Side Curve + Dart!', notes: 'Wait: Always leave Front & Back center lines strictly square 90° so hems never poke awkwardly up or down!' },
      { label: 'Slash & Spread A-Line Conservation Principle', expression: 'Close Waist Dart Width Completely  ══▶  Hem Automatically Spreads Open Into Smooth Zero-Dart A-Line Flare!', notes: 'Notice total cloth shape shifts cleanly without needing weird math guesswork!' },
    ],
    sections: [
      {
        heading: 'Drafting a Basic Skirt Sloper Step by Step',
        paragraphs: [
          'Drafting your own flawless **Basic Skirt Block** takes nothing scarier than a sharp pencil, L-square, meter ruler, and crisp arithmetic! Suppose Full Hip = 100 cm (+4 cm ease = 104 cm -> Half = 52 cm), Natural Waist = 72 cm (+2 cm ease = 74 cm -> Half = 37 cm), Hip Drop = 20 cm, Skirt Length = 60 cm. Draw a clean rectangle **52 cm wide × 60 cm long**: divide evenly down center into **Back (26 cm − 0.5 cm = 25.5 cm)** and **Front (26 + 0.5 cm = 26.5 cm)**, mark **Hip Line 20 cm** straight down!',
          'Calculate total waist excess cleanly: `52 − 37 = 15 cm` excess shaping needed across half-skirt! Distribute smoothly without pinching sharp hips: curve **3 cm** off at the Side Seam (1.5 cm Front, 1.5 cm Back—curving softly down to zero at Hip Line!), curve **Center Back slightly down 1 cm**, place **two ~3 cm Back Darts** and **one/two Front Darts** stopping cleanly 3–5 cm *above* the Hip Line so hips never poke pointy! Finally, check curves smoothly with a French Curve before adding **1.5 cm seam + 4 cm hem** margins!',
        ],
      },
      {
        heading: 'Style Adaptation & Post-Wear Garment Preservation',
        paragraphs: [
          'Once your Basic Block fits cleanly in cheap muslin calico test cloth (**Toile**), unlock endless styles! Want a breezy **A-Line Skirt**? Cut vertically straight from hem right up to your Front/Back Dart tips, swing waist darts SHUT cleanly with tape—and like origami magic, the bottom hem swings open evenly into an effortless flared A-line! Add waistband strip `(Waist + 3 cm overlap + seams) × double finished height` cleanly.',
          'Preserve finished masterpieces faithfully: brush dry dust gently off skirts/jackets after outings, empty heavy pockets immediately so jackets never sag lopsided, slip coats onto **wide contoured wooden/padded hangers** (NEVER thin bent wire cleaners leaving shoulder horns!), keep damp smoky party clothes airing cleanly 24 hours outdoors/indoors before shelving, and protect folded wool/linen cleanly inside breathable cotton dust bags instead of stuffy sealed sweating nylon covers!',
        ],
      },
    ],
    typesList: [
      { name: 'Foundational Block Drafting', description: 'Basic Skirt, Basic Bodice (with Bust & Waist Darts), One-Piece Sleeve, and Straight Trouser Blocks.', example: 'Constructing personal bodice sloper from C7 Nape, Bust & Waist numbers.' },
      { name: 'Pattern Manipulation (Dart Relocation)', description: 'Pivoting or Slash-and-Spread transferring waist darts cleanly into side seams, armholes, gathers, or A-line flares.', example: 'Turning basic straight skirt block cleanly into flared A-line skirt.' },
      { name: 'Preventive Everyday Garment Care', description: 'Empty pockets, immediate spot-airing, proper wide padded hanging vs heavy knit folding.', example: 'Folding knitted sweaters flat rather than hanging wet/dry off shoulder pegs!' },
    ],
    characteristics: [
      'True pattern blocks maintain crisp 90° right angles at Center Front, Center Back, and Hem Corners so joined seams never form jagged V-peaks.',
      'Testing brand-new drafted slopers first in inexpensive plain **Calico/Muslin Toile** protects costly Ankara/lace from costly mistakes.',
      'Knitted sweaters and beaded gowns stretch lengthwise if hung; always fold heavy knits neatly flat on dry shelves!',
      'Breathable cotton storage bags shield outfits safely from dust while allowing slight air exchange.',
    ],
    advantages: [
      'One verified personal block drafts dozens of distinct dresses, skirts, and blouses effortlessly forever.',
      'Dart relocation keeps fitted dresses creative while guaranteeing identical chest/waist accuracy.',
      'Wide contoured hangers & 24-hour airing double the fresh crisp lifespan of tailored jackets.',
    ],
    disadvantages: [
      'Drawing crooked non-90° center lines produces drooping pointy center seams down skirts.',
      'Forgetting to add seam & hem allowances onto pure net drafted blocks slices tight unusable pieces.',
      'Hanging heavy wet/beaded garments on thin metal hooks permanently stretches grotesque shoulder bumps.',
    ],
    table: {
      title: 'Pattern Manipulation & Garment Storage Decision Matrix',
      headers: ['Task / Garment Type', 'Recommended Method', 'Why / Critical Caution'],
      rows: [
        ['Drafting Skirt Block', '½ Hip + Ease Box; suppress waist smoothly into Side Seam & Darts', 'Keep Center Lines strictly 90° square!'],
        ['Creating Flared A-Line', 'Slash vertical hem to dart tip -> Tape dart shut!', 'Eliminates waist darts while expanding hem cleanly'],
        ['Testing New Custom Fit', 'Sew quick basted **Calico / Muslin Toile** first', 'Catches shoulder/bust drag BEFORE cutting expensive silk!'],
        ['Tailored Jackets & Dresses', 'Broad contoured wooden/padded hangers, buttons done up', 'Prevents thin wire hanger shoulder spikes'],
        ['Knitted Cardigans & Beaded Gowns', 'Fold neatly flat with tissue inside creases on dry shelf', 'Weight pulling downward stretches hanging knits out of shape!'],
      ],
    },
    diagram: {
      title: 'Slash-and-Spread Dart-to-A-Line Conversion',
      ascii:
        '   [ BASIC STRAIGHT SKIRT ]             [ FLARED A-LINE SKIRT ]\n' +
        '      ┌────\\  /────┐                         ┌──────────┐ (Dart Closed!)\n' +
        '      │     \\/     │ (Slash Up To Tip!) ══▶ │          │\n' +
        '      │      │     │                         │          │\n' +
        '      └──────┴─────┘                         /──────────\\ (Wide Clean Flare!)',
      description: 'Closing the waist dart physically rotates lower hem panels outward automatically.',
    },
    workedExamples: [
      {
        problem: 'Drafting a Half-Skirt Block for **Hip = 96 cm (+4 cm ease = 100 cm)** and **Waist = 72 cm (+2 cm ease = 74 cm)**: compute (a) Half-Skirt Rectangle Width, (b) Total Waist Suppression needed across Half-Skirt, and (c) Clean split into Side Curve + Back Dart + Front Dart.',
        steps: [
          '(a) Half-Skirt Box Width = 100 ÷ 2 = **50 cm** (split cleanly Front ~25.5 cm, Back ~24.5 cm).',
          '(b) Half-Waist Needed = 74 ÷ 2 = **37 cm** -> Excess to remove = 50 − 37 = **13 cm**!',
          '(c) Distribute smoothly: Side Seam curve removes **4 cm** (2 cm Front + 2 cm Back); Back gets two **3 cm** darts (6 cm); Front gets one **3 cm** dart -> `4 + 6 + 3 = 13 cm` exact fit!',
        ],
        answer: 'Half-Box = 50 cm; Total suppression = 13 cm distributed evenly via 4 cm side curve + 6 cm back darts + 3 cm front dart.',
      },
      {
        problem: 'Why should heavy hand-knitted wool cardigans and heavily beaded Ankara lace boubous be **folded flat on cedar-aired shelves** rather than hung vertically on standard hangers?',
        steps: [
          '1. Looped knitwear and heavy beadwork pull relentlessly downward under gravity.',
          '2. Hanging concentrates all weight onto two narrow shoulder points, stretching cardigans sleeves longer while leaving ugly protruding hanger horns!',
        ],
        answer: 'Gravity pulls heavy beaded/knitted structures downward on hangers, stretching sleeves and distorting shoulder lines permanently.',
      },
    ],
    keyPoints: [
      'Draft foundational blocks using Quarter/Half measurements plus Wearing Ease, checking strictly for square 90° center/hem intersections.',
      'Calculate waist suppression cleanly as Box Width minus Ease-Adjusted Waist Width, balancing smoothly across side curves and tapered darts.',
      'Use Slash-and-Spread manipulation (e.g., closing waist darts to flare A-line hems) and test complex blocks in cheap Calico Toiles first!',
      'Air worn clothing 24 hours post-wear, brush off dust, empty pockets, and hang jackets cleanly on contoured broad hangers.',
      'Fold heavy knitwear and heavily beaded garments flat inside breathable cloth bags—never hang from narrow pegs!',
    ],
    topicSummary:
      'Custom block drafting empowers flexible pattern design through mathematical waist suppression and slash-and-spread artistry, preserved long-term via breathable, weight-conscious garment storage.',
    practiceQuestions: [
      { question: 'Define a "Toile" (Test Garment) and explain why skilled tailors sew one before cutting luxury wedding fabric.', answer: 'An inexpensive plain cotton/calico prototype basted from a fresh drafted pattern to verify fit, dart heights, and balance safely before risking costly silk or lace.', explanation: 'Cheap insurance against errors.' },
      { question: 'Explain step-by-step how to transform a Basic Straight Skirt block into a gentle A-Line Skirt using Slash-and-Spread.', answer: 'Draw a straight vertical line from hem to waist-dart tip, slash up to the tip cleanly, swing and tape the waist dart flat closed—which spreads the lower hem naturally open!', explanation: 'Dart rotation principle.' },
      { question: 'Calculate total Waist Suppression required across a Half-Skirt Block if Ease-Added Half-Hip measures 54 cm and Ease-Added Half-Waist measures 39 cm.', answer: '54 cm − 39 cm = 15 cm total suppression across side seam and darts.', explanation: 'Exact block shaping.' },
      { question: 'Why MUST Center Front and Center Back meet Waist and Hemlines at crisp 90° right angles on drafted patterns?', answer: 'Acute or obtuse center corners create awkward pointing V-peaks or sagging dips along finished central seams and hems.', explanation: 'Smooth continuous horizontal line.' },
      { question: 'State two serious mistakes people make when hanging wet/dry wardrobes inside tight closets.', answer: 'Using thin wire hangers (stretching sharp shoulder bumps), crowding clothes damp/un-aired (breeding mildew & crushed pleats), and hanging heavy knitted sweaters vertically.', explanation: 'Space & broad contoured support.' },
      { question: 'Why do breathable cotton garment covers beat sealed plastic dry-cleaner sleeves for long-term dress storage?', answer: 'Trapped humidity inside plastic bags breeds yellowing mildew and breaks down delicate silk/linen fibres; cotton allows dry air circulation while blocking dust.', explanation: 'Dry-clean plastic is for transit only!' },
    ],
  },
  {
    id: 'sss-clothing-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'Third Term',
    order: 18,
    title: 'Care Labels, Laundering & Pressing',
    summary: 'Decoding International GINETEX Wash, Bleach, Dry, Iron & Dry-Clean Care Symbols Precisely; Choosing Dry-Cleaning vs Wet Laundering; Ironing vs Pressing Technique & Temperature Calibration.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Snipping itchy neck tags blindly off brand-new coats throws away the manufacturer’s **Secret Survival Manual**! Every tiny symbol inside clothing seams—the **Washtub, Triangle, Square, Iron, and Circle**—communicates universal **International Care Label Instructions** understood from Aba to Tokyo! Master those 5 icons alongside crisp **Pressing vs Ironing** craft so you never melt acetate pleats or crush delicate velvet pile again.',
    definitions: [
      { term: 'International Care Labelling (5 Core Symbols)', meaning: 'Standard pictograms sewn inside garments dictating safe **Washing (Tub)**, **Bleaching (Triangle)**, **Drying (Square)**, **Ironing (Iron)**, and **Dry Cleaning (Circle)** limits.' },
      { term: 'Care Label Dot & Bar System', meaning: 'Single Dot (•) = Cool (~110°C synthetics); Two Dots (••) = Warm (~150°C wool/silk); Three Dots (•••) = Hot (~200°C cotton/linen)! Horizontal BARS beneath tubs warn: 1 Bar = Mild cycle; 2 Bars = Ultra-gentle!' },
      { term: 'Dry Cleaning (Organic Solvent)', meaning: 'Water-free commercial cleaning immersing delicate structured wool suits, pleated silk, or velvet inside safe organic solvents (perchloroethylene / hydrocarbon) so water never shrinks or warps linings!' },
      { term: 'Ironing vs Pressing', meaning: 'Ironing GLIDES smoothly forward & backward across flat damp cloth; Pressing LIFTS and SETS heated iron straight down & straight up over a damp pressing cloth without sliding—vital for darts, pleats, wool & knits!' },
      { term: 'Pressing Aids (Tailor’s Ham, Sleeve Board, Damp Cloth)', meaning: 'Curved stuffed cushion supporting rounded bust/hip darts smoothly flat, narrow mini-board preventing ugly double-crease sleeve lines, and clean damp cotton muslin protecting dark suits from ugly glossy "shine" scorches!' },
    ],
    formulas: [
      { label: 'Five Core Care Icons Quick Memory Map', expression: 'TUB = Wash (°C/Bars)  |  TRIANGLE = Bleach (X = NO!)  |  SQUARE = Dry (Line/Flat/Tumble)  |  IRON = Heat Dots  |  CIRCLE = Dry-Clean!', notes: 'Wait: A big **X** stamped right over ANY symbol strictly means **"DO NOT DO THIS!"** (e.g., X over Iron = Zero Iron!).' },
      { label: 'Ironing Heat Ascending Safety Ladder', expression: '1. Cool Synthetics/Acetate (• ~110°C) FIRST!  ─▶  2. Warm Silk/Wool (•• ~150°C)  ─▶  3. Hot Damp Cotton/Linen (••• ~200°C) LAST!', notes: 'Pressing cools-first lets you step dial warmth smoothly upward without waiting 20 mins for scorching hot soleplates to cool!' },
    ],
    sections: [
      {
        heading: 'Reading International Care Symbols Like a Pro',
        paragraphs: [
          'Next time you inspect a shirt collar label, spot all **5 International GINETEX Icons** effortlessly: **1. Washtub** displays max water temperature inside (**30°C / 40°C / 60°C**), a **Hand** dipping in water = *Hand Wash Only*, an **X over Tub** = *Do Not Wash in Water!* **2. Triangle**: blank open = any safe bleach; **diagonal stripes** inside = *Oxygen/Colour-safe Bleach ONLY* (zero chlorine!); **solid black crossed X** = *NEVER Bleach!*',
          '**3. Drying Square**: a **circle inside square** signals Tumble Dryer (1 dot cool, 2 dots medium, X = never tumble!); plain square lines signal natural drying—vertical stripes (**Drip Dry**), curved sag (**Line Dry**), single horizontal line (**Dry Flat**—mandatory for stretching wool sweaters!), diagonal corner stripe (**Dry in Shade**!). **4. Iron Dots**: 1 = Synthetics, 2 = Wool/Silk, 3 = Cotton/Linen; **X under steam jets** = *Iron DRY with Zero Steam!* **5. Circle**: Professional Dry Cleaning symbols (**P** or **F** solvents; **X over Circle** = *Do Not Dry Clean!*).',
        ],
      },
      {
        heading: 'Pressing vs Ironing Craft & Preventing Scorch or Velvet Shine',
        paragraphs: [
          'Never treat delicate wool jackets or knife-pleated skirts like flat cotton bedsheets! **Ironing** sweeps back-and-forth horizontally over sturdy flat cotton/linen sheets, whereas **Pressing** picks the iron vertically **UP, moves sideways, sets softly DOWN gently through a damp cotton Pressing Cloth, and lifts straight UP again**! Why? Sliding an iron fiercely over bias hems or pleated wool stretches seams wavy and rubs shiny metallic mirrors onto dark serge trousers!',
          'Master boutique pressing aids cleanly: curve seams smoothly over a **Tailor’s Ham** (never flatten curved bust darts dead flat on bare wooden planks!), slip trousers/sleeves over narrow **Sleeve Boards**, place stiff strips of brown kraft paper neatly under pocket/seam flaps while steaming so deep seam indentations never imprint onto garment exteriors, and ALWAYS steam/press **velvet strictly face-down onto a soft plush dry terry towel** so delicate upright piles never crush flat!',
        ],
      },
    ],
    typesList: [
      { name: 'Wet Washing vs Dry Cleaning', description: 'Water-based soap/detergent cycles vs non-aqueous solvent cleaning protecting structured tailoring & dry-clean silks.', example: 'Wash cotton uniforms wet; Dry-clean lined wool blazers.' },
      { name: 'Natural Drying Icons', description: 'Line Hang, Flat Drying (knits/rayons), Drip Dry, and Shade Drying (preserving bright dye hues!).', example: 'Horizontal dash inside Square = Dry Wool Flat on Towel!' },
      { name: 'Pressing Craft Tools', description: 'Thermostat steam iron, damp pressing cloth, sleeve board, Tailor’s Ham, terry-towel velvet pad.', example: 'Shielding dark navy school trousers with damp muslin pressing cloth.' },
    ],
    characteristics: [
      'Sorting irons coolest-to-hottest (• -> •• -> •••) prevents melted polyester globs staining cotton whites afterward!',
      'Using distilled or clean rain water inside steam irons prevents ugly chalky mineral stains spitting onto white collars.',
      'Pressing ALWAYS lifts UP-and-DOWN cleanly on bias seams, wool, pleats, and knits to prevent stretching.',
      'Diagonal corner stripes inside Square Care Icons command **Shade Drying** so intense tropical sun never fades vibrant fabrics.',
    ],
    advantages: [
      'Heeding care symbols prevents tragic one-wash shrunk woolens, dissolved prints, and scorched silk scarves.',
      'Using a damp pressing cloth totally eliminates ugly "iron shine" glazing dark suit trousers.',
      'Dry-cleaning structured lined jackets keeps horsehair chest canvas smooth without water bubbling.',
    ],
    disadvantages: [
      'Failing to test hidden inside seams before pressing mysterious modern synthetics melts soleplates fast.',
      'Repeatedly dry-cleaning light sweaty cottons wastes cash when gentle wet washing removes water-soluble salt sweat far cleaner!',
      'Leaving wet starch crust baked onto iron bottoms burns golden scorch tracks across future clothes.',
    ],
    table: {
      title: 'International Care Label Symbols & Pressing Guide',
      headers: ['Care Symbol Description', 'Exact Instruction Meaning', 'Typical Garment Carrying It'],
      rows: [
        ['Washtub + Hand dipping in water', 'Hand wash gently cool (no vigorous machine spin!)', 'Delicate silk/beadwork/cashmere cardigan'],
        ['Triangle with Diagonal Lines', 'Non-chlorine colour-safe Oxygen bleach ONLY', 'Coloured polycotton school shirts'],
        ['Solid Crossed-Out Triangle (X)', 'DO NOT USE ANY BLEACH!', 'Wool, silk, elastane sports gear'],
        ['Square with 1 Horizontal Line (─)', 'Dry FLAT horizontally on clean towel (no hanging!)', 'Heavy wool sweaters & stretchy rayon knits'],
        ['Iron with 2 Dots (••) + X Steam', 'Warm iron max 150°C, NO STEAM!', 'Delicate acetate / silk prone to water spots!'],
        ['Circle (P) vs Crossed Circle (X)', 'Professional Dry Clean Safely vs DO NOT Dry Clean!', 'Lined suit blazer (P) vs PVC coated raincoat (X)'],
      ],
    },
    diagram: {
      title: 'Five Core International Care Symbol Shapes',
      ascii:
        '   [ ╲___╱ ] WASH TUB     /\\ BLEACH TRIANGLE     ┌───┐ DRY SQUARE\n' +
        '                          /  \\                    │ ◯ │ (Tumble / ─ Flat)\n' +
        '   ┌──────                 ────                   └───┘\n' +
        '   └─••──┘  IRON DOTS     ( P ) DRY-CLEAN CIRCLE  (X = STRICTLY FORBIDDEN!)',
      description: 'Five compact geometric icons govern safe laundry globally regardless of spoken language.',
    },
    workedExamples: [
      {
        problem: 'Decode this exact sequence of 4 sewn garment care tags inside a dark navy jacket: `[Hand in Tub]`, `[Crossed X Triangle]`, `[Square with Horizontal Dash ─]`, `[Iron •• with Crossed Steam]`.',
        steps: [
          '1. Hand in Tub = **Hand wash gently** in cool/lukewarm water (never machine wash!).',
          '2. Crossed Triangle = **Do NOT bleach** (chlorine strips dark dye / damages fibres).',
          '3. Square with Horizontal Bar = **Dry FLAT** horizontally away from hanging gravity.',
          '4. Two-Dot Iron + X below steam = **Warm iron (~150°C) DRY with zero steam** (protect via pressing cloth!).',
        ],
        answer: 'Gentle cool hand wash only -> No bleach -> Dry flat -> Press warm dry without steam.',
      },
      {
        problem: 'Explain cleanly why **Ironing** glides back-and-forth across flat cotton tablecloths, whereas **Pressing** lifts straight UP-and-DOWN on wool pleats and curved darts.',
        steps: [
          '1. Cotton tablecloth weaves sit straight on grain and tolerate flat friction smoothing.',
          '2. Sliding an iron hard across folded wool pleats, bias seams, or knitwear stretches curves out of shape and polishes wool scales into ugly shiny stripes—lifting UP-and-DOWN over a damp pressing cloth sets sharp folds zero-distortion!',
        ],
        answer: 'Pressing (lift-set-lift over damp cloth) sets bias curves and pleats cleanly without stretching fibres or causing shine.',
      },
    ],
    keyPoints: [
      'Master the 5 universal Care Symbol shapes: Tub (Wash), Triangle (Bleach), Square (Dry), Iron (Heat Dots), Circle (Dry-Clean)—with X strictly forbidding that action.',
      'Begin ironing sessions coolest-to-hottest (• Synthetics -> •• Wool/Silk -> ••• Cotton/Linen) to prevent scorched melts.',
      'Distinguish sliding **Ironing** (flat stable cottons) from vertical **Pressing** (bias seams, darts, wool pleats, knits) over a damp Pressing Cloth.',
      'Use a Tailor’s Ham for curved bust/hip darts, Sleeve Boards for tight arms, and plush terry pads face-down for Velvet.',
      'Respect "Dry Flat" horizontal square tags on sweaters and rayon dresses to avoid stretched dangling hems.',
    ],
    topicSummary:
      'Decoding international care symbols alongside heat-sequenced laundering and lift-and-set pressing crafts preserves structural tailoring lines, vivid dyes, and fibre resilience.',
    practiceQuestions: [
      { question: 'Name the five basic geometric symbols used on International Textile Care Labels and what each governs.', answer: 'Washtub (Washing), Triangle (Bleaching), Square (Drying), Iron (Pressing Heat), and Circle (Professional Dry Cleaning).', explanation: 'GINETEX universal code.' },
      { question: 'Interpret an Iron symbol showing TWO dots (••) AND a crossed-out steam puff underneath.', answer: 'Press at Medium/Warm setting (~150°C max) STRICTLY DRY without steam (ideal for water-spotting silk or sensitive trims).', explanation: 'Dry moderate press.' },
      { question: 'Why MUST dark navy/black wool or polycotton trousers always be pressed through a damp Pressing Cloth on the wrong side?', answer: 'Direct hot metal soleplates polish synthetic/wool fibres into ugly shiny glossy streaks; pressing cloth absorbs excess heat & spreads moisture smoothly.', explanation: 'Prevents glazing.' },
      { question: 'State the structural job of a "Tailor’s Ham" during garment construction.', answer: 'Firm stuffed oval cushion replicating curved bust, shoulder, and hip contours so curved darts press smoothly without creating flat creases.', explanation: '3D pressing support.' },
      { question: 'What does a Square drying icon containing ONE single horizontal line inside mean?', answer: 'Dry completely FLAT horizontally on a towel/mesh rack rather than hanging vertically.', explanation: 'Stops wet weight stretching.' },
      { question: 'Explain why ironing a mixed basket should always run from Cool (•) up toward Hot (•••) instead of Hot down toward Cool.', answer: 'Hot iron soleplates take many minutes to cool safely—moving cool-to-hot lets you work swiftly without accidentally melting delicate nylon or acetate!', explanation: 'Smart heat staging.' },
    ],
  },
  {
    id: 'sss-clothing-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'Third Term',
    order: 19,
    title: 'Mending, Darning & Garment Remodelling',
    summary: 'Economical Textile Stewardship: Repairing Split Seams & Ripped Hem Drops Immediately; Traditional Woven Darning of Sock/Sweater Holes; Invisible vs Decorative Patching (Calico/Print Patch) & Creative Remodelling (Upcycling).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Throwing away a crisp ₦25,000 embroidered kaftan over one tiny cigarette-burn pinhole or outgrown wrist cuff wastes BOTH hard-earned Naira AND precious craft! Skilled **Mending, Darning, and Creative Garment Remodelling (Upcycling)** turn worn thin heels, torn denim knees, and outgrown school dresses cleanly back into strong stylish wearables—stretching household budgets with smart needlecraft pride.',
    definitions: [
      { term: 'Mending ("A Stitch in Time")', meaning: 'Prompt repair of minor split seams, dangling hem drops, loose buttons, or broken zippers BEFORE laundry agitation destroys clothes irreparably.' },
      { term: 'Darning', meaning: 'Hand-reweaving strong matching warp & weft thread bridges smoothly across worn-thin areas or tiny holes (e.g., knitted socks, sweater elbows, moth pinholes) over a rounded **Darning Mushroom**!' },
      { term: 'Patching (Calico / Print / Decorative Appliqué)', meaning: 'Replacing severely torn large holes cleanly with matching or contrast fabric square patches stitched edges neat—using **Calico/Plain Patch** (workwear) or **Print Patch** aligned seamlessly along stripes/motifs!' },
      { term: 'Remodelling (Renovation / Upcycling)', meaning: 'Creative structural transformation turning outgrown, stained, or dated adult clothes cleanly into fresh stylish garments—e.g., adult denim jeans into kids’ dungarees, or worn long shirt into short-sleeve blouse!' },
      { term: 'Fray-Guard & Hedge Tear Repair', meaning: 'Zig-zagging or backstitching **L-shaped Hedge Tears** carefully from outward corners inward so sharp right-angle tears lock strong and never rip again.' },
    ],
    formulas: [
      { label: 'Golden Darning Grid Rule ("Weave Wide Beyond Thin Spots!")', expression: 'Start Thread 1 cm OUTSIDE Hole Rim (No Knots!)  ─▶  Lay Parallel Lengthwise Strands  ─▶  Weave Over-1/Under-1 Crosswise!', notes: 'Wait: Leave tiny hairline edge loops at turns so darning never pulls worn socks tight into puckered cups!' },
      { label: 'Smart Remodelling Value Check', expression: 'Remaining Good Cloth Area + Design Effort  >  New Purchase Replacement Cost?  ══▶  REMODEL & SAVE!', notes: 'Never waste 6 hours patching rotten brittle sun-rotted cotton that tears right beside every new stitch!' },
    ],
    sections: [
      {
        heading: 'Darning Thin Knits vs Patching & L-Tear Repairs Cleanly',
        paragraphs: [
          'Always **Mend BEFORE Washing**—soaked spinning rips tiny 2 cm split seams wide open! Choose the exact repair method matching damage size cleanly: for **small worn holes & thinned knit heels**, grab a smooth wooden **Darning Mushroom** (or clean rounded light bulb/spoon!), anchor unknotted matching yarn **~1 cm OUTSIDE the weak frayed edge**, lay neat parallel vertical warp bridges across the hole leaving microscopic slack turn loops (preventing shrinkage!), then turn 90° and **weave Over-1, Under-1** smoothly across every bridge into brand-new woven fabric!',
          'For **wider torn holes** in woven trousers or sheets where darning looks weak, reach for a **Patch**: cut a square/rectangular patch slightly **larger** than the hole using **pre-shrunk matching grain fabric** (never slap brand-new shrinkable cotton onto old pre-washed shirts—washing shrinks the patch tight!). Turn raw edges under cleanly, centre **Print Patches** precisely matching Ankara motifs or plaid lines invisibly, and stitch smoothly around BOTH outer rim AND trimmed inner hole edge! For sharp **L-shaped ("Hedge") tears**, reinforce cleanly behind with **lightweight fusible interfacing** before subtle zig-zagging over matched torn edges!',
        ],
      },
      {
        heading: 'Creative Garment Remodelling (Upcycling Outgrown Treasures)',
        paragraphs: [
          'Before tossing a beloved dad’s crisp poplin shirt whose collar edge frayed—or an outgrown school dress too short in the hem—remodel imaginatively! **1. Quick Fixes:** Convert frayed long-sleeve men’s shirts into cool tailored **short-sleeve tops**; add vibrant contrasting **Ankara bias hem bands or pockets** onto too-short kids’ skirts for +8 cm graceful growth length; swap worn trouser knees into crisp tailored **summer shorts**!',
          '**2. Complete Makeovers:** Rip worn adult A-line denim jeans apart flat along seams, iron crisp, and re-cut clean **toddler pinafores, tote bags, or sturdy kitchen aprons** right out of unworn strong lower leg panels! Always inspect fabric durability first by gently tugging worn areas toward window daylight—if cloth tears easily like wet tissue everywhere, repurpose rags cleanly as dusting cloths instead of remodelling.',
        ],
      },
    ],
    typesList: [
      { name: 'Darning (Plain / Knit / Hedge-Tear)', description: 'Rebuilding missing weave intersections hand-by-hand over tiny holes or thin heels.', example: 'Plain weaving yarn across moth hole in cardigan elbow.' },
      { name: 'Structural Patching (Calico / Print / Fused)', description: 'Replacing blown knees or elbows using matched-grain pre-washed squares neatly tucked.', example: 'Matched plaid Print Patch replacing torn pocket corner.' },
      { name: 'Upcycling / Remodelling', description: 'Recutting sound unworn panels of dated/outgrown garments into smaller modern outfits or bags.', example: 'Turning oversized father’s shirt into charming child’s pleated dress.' },
    ],
    characteristics: [
      'NEVER tie thick knots when beginning or ending Darning—knots rub painful blisters inside socks and snag sweaters!',
      'Patches MUST match the base fabric’s **grain direction (Warp to Warp!)**, **weight**, and **pre-washed shrinkage state**!',
      'Print Patches align stripes/floral repeats carefully over torn faces before tacking down.',
      'Re-sewing loose buttons or torn zippers immediately protects garments from secondary strain tears.',
    ],
    advantages: [
      'Extends family uniform, linen, and luxury wear lifespans dramatically—saving major annual cash.',
      'Sharpens practical sustainability by slashing textile landfill trash cleanly.',
      'Unlocks creative fashion design challenges turning dated hand-me-downs into stylish one-of-one outfits.',
    ],
    disadvantages: [
      'Patching brittle sun-rotted rags only causes fresh rips along outer patch stitch lines days later.',
      'Using heavy thick denim patches on light thin cotton shirts pulls delicate cloth downward into weird saggy lumps.',
      'Pulling darning threads taut without slack turn loops shrinks sock openings tightly deformed.',
    ],
    table: {
      title: 'Choosing the Exact Repair Method for Every Garment Damage',
      headers: ['Garment Damage', 'Best Repair / Upcycle Tool', 'Critical Success Secret'],
      rows: [
        ['Tiny pinhole / worn sock heel', 'Hand Plain Darning over Mushroom', 'No knots; start 1 cm wide; leave tiny slack loop turns'],
        ['Straight or L-Shaped snag tear', 'Fusible knit backing + fine matching zig-zag', 'Reinforce sharp L-corner point twice securely!'],
        ['Wide torn knee / sheet hole', 'Pre-shrunk Matched-Grain Calico/Print Patch', 'Align Warp grain & pattern repeat; turn edges neatly under'],
        ['Frayed collar / worn trouser knees', 'Remodel: cut short sleeves / summer shorts!', 'Keep clean crisp proportional hem finishes'],
        ['Outgrown sturdy adult jeans / shirt', 'Unpick, press flat & cut kids’ pinafore / tote bag', 'Check cloth strength against window light before cutting!'],
      ],
    },
    diagram: {
      title: 'Plain Woven Darning Over a Rounded Darning Mushroom',
      ascii:
        '     1. Lay Vertical Warp Bridges (Leave tiny slack turn loops!)\n' +
        '        │  │  │  │  │   <- Starts 1 cm past hole rim cleanly (NO knots!)\n' +
        '     2. Weave Horizontal Weft Over-1 / Under-1:\n' +
        '        ─┼──┼──┼──┼──┼─ (Diamond / Rectangular coverage spreads stress!)',
      description: 'Rebuilding woven intersections restores natural flexibility cleanly without stiff scars.',
    },
    workedExamples: [
      {
        problem: 'Baba’s favourite old cotton striped work shirt caught a clean 4 cm hole on its elbow. Musa grabbed a stiff square cut diagonally from a brand-new unwashed Ankara scrap and slapped it straight on without matching stripes. List THREE repair errors Musa made!',
        steps: [
          '1. Unwashed New Patch: First hot wash shrinks the new patch tightly inside pre-shrunk shirt cloth, puckering ugly wrinkles!',
          '2. Off-Grain Cut: Cutting diagonally (45° bias) against a straight Warp shirt sleeve twists unevenly whenever washed/pressed.',
          '3. Pattern / Weight Mismatch: Ignored vertical stripe alignment and mismatched fabric weight/weave.',
        ],
        answer: 'Errors: (1) Used unwashed shrinkable scrap; (2) Placed patch off-grain diagonally; (3) Failed to match stripes & fabric weight cleanly.',
      },
      {
        problem: 'Give TWO smart creative Remodelling uses for a crisp man’s cotton dress shirt whose cuffs frayed terribly while its main torso and back panels remain rock-solid.',
        steps: [
          '1. Quick Remodel: Cut frayed long sleeves evenly above elbows and stitch crisp tailored **short sleeves** (or use crisp inner front collar/cuff flip trick reversing worn underside)!',
          '2. Child Garment Upcycle: Unpick shirt flat and cut an adorable toddler **button-front sundress or pleated pinafore**, reusing the neat pre-made button placket cleanly!',
        ],
        answer: 'Convert cleanly into a crisp short-sleeved shirt OR harvest the intact button placket & back fabric into a neat toddler sundress/apron.',
      },
    ],
    keyPoints: [
      'Always mend split seams, hems, and loose zippers BEFORE laundering so water agitation never widens tears.',
      'Use **Darning** (no knots, 1 cm wide margin, slack turn loops, Over-1/Under-1 weave) for small pinholes & thin knitted heels.',
      'Use matched-grain, pre-washed **Patching** for larger holes—matching Ankara prints seamlessly across Print Patches.',
      'Reinforce crisp L-shaped hedge tears cleanly behind with fusible interfacing before fine darning/zig-zagging.',
      'Practice creative **Garment Remodelling (Upcycling)** ONLY when main fabric retains strong un-rotted tear resistance.',
    ],
    topicSummary:
      'Prompt mending, structured darning, grain-matched patching, and imaginative remodelling champion textile economy, sustainability, and tailored ingenuity.',
    practiceQuestions: [
      { question: 'Why is mending split seams BEFORE tossing dirty clothes into the washbucket crucial?', answer: 'Wet friction and scrubbing tug tiny split gaps rapidly into ragged wide tears needing ugly patches.', explanation: 'Prevention saves time.' },
      { question: 'List three golden rules for neat hand Darning on woollen socks or elbows.', answer: 'Use no end knots, extend weaving ~1 cm beyond weak margins into strong cloth, and leave tiny slack end loops so repairs don’t shrink tight.', explanation: 'Flexible smooth darn.' },
      { question: 'Why MUST any fabric patch cut for an older garment be pre-shrunk and aligned strictly on identical grain?', answer: 'Unwashed patches shrink tighter than aged surrounding fabric and off-grain patches pull lopsided diagonal wrinkles when pressed.', explanation: 'Match Warp to Warp.' },
      { question: 'Describe an "Hedge Tear" (L-shaped snag) and how to reinforce its sharp inner corner neatly.', answer: 'An angled right-angle rip where cloth snags on nails; stabilize behind with lightweight fusible interfacing and stitch overlapping fine darning/zig-zag densely at the corner tip.', explanation: 'Protects stressed corner.' },
      { question: 'Name two creative ways to remodel an adult pair of sound jeans worn thin strictly at the knees.', answer: 'Cut evenly above knees into durable hemmed summer shorts, OR harvest lower un-worn calf panels cleanly into stylish denim aprons or bookbags.', explanation: 'Smart upcycling.' },
      { question: 'When should a tailoress advise AGAINST spending hours remodelling an old donated dress?', answer: 'When gently tugging worn fabric toward light reveals brittle rotten threads snapping everywhere (sun/sweat rot)—repurpose as clean rags instead.', explanation: 'Respect time & effort value.' },
    ],
  },
  {
    id: 'sss-clothing-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'Third Term',
    order: 20,
    title: 'Nigerian Traditional Textiles',
    summary: 'Exploring Iconic Indigenous Nigerian Crafts: Narrow-Strip Woven Aso-Oke (Etu, Sanyan, Alaari), Igbo Akwete Hand-Woven Cloth, Yoruba Indigo Adire (Oniko/Eleko/Alabere), Kano Pit-Dyed Cloth, Northern Hausa Babban Riga Embroidery & Cultural Preservation.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Long before European looms sailed south, Nigeria stood tall among Africa’s greatest textile civilizations! From gleaming royal **Sanyan Silk & Aso-Oke** woven cleanly on Yoruba narrow treadle looms in Iseyin and Oyo, to geometric Igbo **Akwete** masterpieces in Abia, dazzling **Abeokuta Indigo Adire**, centuries-old **Kano Dye Pits**, and majestic **Hausa Hand-Embroidered Babban Riga**, Nigerian textiles weave living history, status, and sustainable local genius into every warp thread!',
    definitions: [
      { term: 'Aso-Oke (Yoruba Narrow-Strip Loom)', meaning: 'Prestigious heavy hand-woven strip cloth (~11–14 cm strips sewn cleanly edge-to-edge!) famed in three classic royal lineages: **Sanyan** (tan wild silk), **Etu** (deep indigo cotton), and **Alaari** (rich crimson magenta)!' },
      { term: 'Akwete Cloth (Ndoki Igbo Loom)', meaning: 'Wide upright vertical hand-woven cotton/silk masterpiece crafted proudly by Igbo women in Akwete, Abia State—famous for raised **Ikaki (Tortoise)** and **Ebe (Cross)** motifs visible reversibly on wide un-cut panels!' },
      { term: 'Adire ("Tie and Dye") Heritage', meaning: 'Traditional Abeokuta & Ibadan resist-dyed cotton wearing bold cassava-paste stencils (**Eleko**), raffia-knotted patterns (**Oniko**), or stitched pleated folds (**Alabere**) bathed in fermented **Elu indigo vats**!' },
      { term: 'Kofar Mata Dye Pits (Kano)', meaning: 'Legendary centuries-old subterranean clay indigo dye pits in Kano City producing lustrous hammered-sheen dark indigo turbans (**Rawani**) for West African royalty!' },
      { term: 'Adire / Aso-Oke Value Addition (Modernization)', meaning: 'Blending ancestral artisanal weaves with lighter softer **cotton/metallic threads** and modern tailored cuts (blazers, skirts, bags, cushion runners) winning global fashion runways!' },
    ],
    formulas: [
      { label: 'Three Royal Lineages of Classic Yoruba Aso-Oke', expression: 'SANYAN (Beige Wild Anaphe Silk)  |  ETU (Deep Indigo-White Striped)  |  ALAARI (Rich Crimson Red)', notes: 'Modern contemporary weddings pair lightweight breezy Aso-Oke strips with sleek netted **Net-Oke** inlays!' },
      { label: 'Igbo Akwete vs Yoruba Aso-Oke Structural Loom Key', expression: 'Aso-Oke = Narrow Horizontal Double-Heddle Strip (~12 cm Joined!)   vs   Akwete = Wide Upright Vertical Woman’s Loom (~100+ cm Seamless!)', notes: 'Akwete’s famous raised supplementary weft inlays give heavy embossed embroidery texture straight off the loom!' },
    ],
    sections: [
      {
        heading: 'Master Weaves: Yoruba Aso-Oke, Igbo Akwete & Ebira/Okene Cloth',
        paragraphs: [
          'Picture an artisan in **Iseyin (Oyo State)** sitting rhythmically at a wooden horizontal double-heddle foot loom—shooting tiny shuttles swiftly back-and-forth to weave exquisite **Aso-Oke** ("top cloth") strips just ~12 cm wide! Joined cleanly side-by-side by hand, **Sanyan** glows pale-gold from indigenous wild silk (*Anaphe*), **Etu** shines in crisp guinea-fowl indigo stripes, and vibrant crimson **Alaari** adorns chieftaincy coronations and radiant wedding *aso-ebi*!',
          'Travel southeast to **Akwete (Abia State)** where masterful Igbo women weave extraordinarily wide ~115 cm panels seamlessly on upright vertical looms (**Ozi**) using continuous supplementary weft floats—producing over 100 intricate sacred motifs like **Ikaki (tortoise)** and royal diamond lattices treasured along the Niger Delta as **George/Popo cloth**! Across central Nigeria too, **Okene (Kogi)** Ebira weavers, **Tiv Anger (black-and-white zebra stripes)**, and **Nupe Bida looms** enrich our dazzling national fabric mosaic.',
        ],
      },
      {
        heading: 'Indigo Chemistry, Hausa Embroidery & Protecting Heritage Today',
        paragraphs: [
          'Northern and Western dye masters perfected organic **Elu / Indigofera leaf vat fermentation** long before synthetic dyes existed! At **Kano’s ancient Kofar Mata dye pits** (operating proudly over 500 years!), cloth dips dozens of times into 3-metre clay ash-and-indigo wells before wooden mallets beat dried cloth (**Buga**) into shimmering purplish sheen! In **Abeokuta & Osogbo**, **Adire Oniko** (raffia knots), **Alabere** (needle-stitched pleats), and **Eleko** (cassava paste painted freehand or zinc-stencilled!) turn crisp shirting into living canvas poetry—while Zaria/Kano artisans hand-stitch towering knot spirals (**Aska Biyu / Dagi**) across **Babban Riga** flowing robes!',
          'Safeguarding this heritage demands smart care & youth apprenticeship: wash traditional natural indigo/Aso-Oke strictly **separately cool inside-out with mild neutral soap**, dry flat in cool shade (sunlight & chlorine bleach ruin ancient indigo & metallic threads swiftly!), and blend lighter soft yarns so modern Nigerian students rock homegrown weaves daily—not solely at yearly weddings!',
        ],
      },
    ],
    typesList: [
      { name: 'Hand-Loom Strip & Wide Weaves', description: 'Yoruba Aso-Oke (Iseyin/Oyo), Igbo Akwete (Abia), Ebira Okene (Kogi), Tiv Anger (Benue).', example: 'Three-piece Sanyan Agbada, Gele head-tie, and Ipele shoulder sash.' },
      { name: 'Indigenous Dye & Resist Arts', description: 'Abeokuta/Osogbo Indigo Adire (Oniko, Eleko, Alabere) & Kano Kofar Mata Pit-Dyeing.', example: 'Zinc-stencil geometric Adire Eleko festival gown.' },
      { name: 'Ornamental Cultural Embroidery', description: 'Hausa/Fulani hand-couched Dagi knot & knife patterns across flowing Babban Riga robes & caps (Zanna Bukar).', example: 'Intricate chest-and-pocket filigree on Northern formal Kaftans.' },
    ],
    characteristics: [
      'Traditional Aso-Oke runs ~11–14 cm narrow loom strips sewn harmoniously together into full wrappers or Gele.',
      'Akwete wide vertical weaving creates intricate raised weft embroidery built directly during loom weaving—no post-stitching!',
      'Authentic natural fermented indigo occasionally rubs faint dry blue crocking onto pale skin during first wears unless rinsed cool with vinegar/salt water.',
      'Regional motifs carry deep oral proverbs, lineage prestige, chieftaincy rank, and celebration identity.',
    ],
    advantages: [
      'Powers massive sustainable rural employment across weavers, spinners, dyers, tailors, and fashion exporters.',
      'Eco-friendly biodegradable cotton, wild silk, and natural plant/indigo dyes celebrate zero-plastic craft.',
      'Contemporary lighter "Soft Aso-Oke" & vibrant modern Adire compete proudly across Paris, London, and Lagos Fashion Weeks!',
    ],
    disadvantages: [
      'Classic heavy stiff Aso-Oke feels scorching hot indoors during humid afternoons unless woven lighter.',
      'Cheap imported factory-printed fake "Ankara imitations" of Adire and Akwete undercut genuine hand-weaving youth incomes brutally!',
      'Washing vibrant metallic Aso-Oke or genuine indigo inside hot bleach machines destroys handcraft instantly.',
    ],
    table: {
      title: 'Famous Indigenous Nigerian Textiles & Craft Centres Matrix',
      headers: ['Textile Craft', 'Major Nigerian Centre', 'Production Technique', 'Laundering & Preservation Care'],
      rows: [
        ['Aso-Oke (Etu/Sanyan/Alaari)', 'Iseyin, Oyo, Ibadan, Lagos', 'Horizontal narrow-strip (~12cm) double-heddle loom', 'Spot-clean or dry-clean gently; NEVER machine tumble/bleach!'],
        ['Akwete Cloth', 'Akwete (Abia State)', 'Wide upright vertical loom with inlaid motif floats', 'Cool gentle hand wash/dry-clean; wrap flat round paper tubes'],
        ['Adire (Oniko / Eleko)', 'Abeokuta, Ibadan, Osogbo', 'Raffia-tying or cassava-starch resist dyed in indigo/vats', 'Cold separate gentle wash inside-out; dry flat in cool SHADE!'],
        ['Kofar Mata Indigo Cloth', 'Kano Old City', 'Deep clay-pit leaf indigo fermentation + mallet sheen beat', 'Rinse separately cool; avoid detergents/bleach stripping glaze!'],
        ['Tiv Anger / Okene Woven', 'Benue / Kogi States', 'Bold black-white striped weaves & brocade stripes', 'Mild cool hand soak, flat shade air-dry, press inside-out'],
      ],
    },
    diagram: {
      title: 'Narrow Strip vs Wide Vertical Loom Craft Comparison',
      ascii:
        '   Yoruba ASO-OKE (Horizontal Foot Loom):  [12cm] + [12cm] + [12cm]... sewn into Wrapper!\n' +
        '   Igbo AKWETE (Vertical Upright Loom):    [══════ 115 cm Single Seamless Panel ══════]',
      description: 'Two brilliant indigenous Nigerian loom traditions producing enduring artistic beauty.',
    },
    workedExamples: [
      {
        problem: 'A foreign museum curator inspects two authentic traditional Nigerian cloths: Cloth 1 consists of twelve 12-cm woven stripes stitched meticulously side-by-side in muted beige/tan natural sheen; Cloth 2 is a seamless 110-cm wide white cotton panel inlaid boldly with raised woven tortoise silhouettes. Identify BOTH cloths and their famous craft origins!',
        steps: [
          '1. Cloth 1: Twelve narrow ~12 cm strips joined cleanly edge-to-edge in muted pale tan wild *Anaphe* silk -> **Yoruba Aso-Oke ("Sanyan" lineage!)** famously woven in **Iseyin / Oyo**!',
          '2. Cloth 2: Wide ~110 cm seamless upright loom weave featuring raised supplementary weft tortoise (*Ikaki*) motif -> **Igbo Akwete Cloth** woven by master craftswomen in **Akwete, Abia State**!',
        ],
        answer: 'Cloth 1 = Yoruba Sanyan Aso-Oke (Iseyin/Oyo); Cloth 2 = Igbo Akwete Cloth (Abia State).',
      },
      {
        problem: 'Why should genuine traditional indigo **Adire** wrappers ALWAYS be washed separately inside-out in COOL water and hung strictly in outdoor **SHADE** rather than fierce noon sunlight?',
        steps: [
          '1. Authentic plant/vat indigo binds onto outer cotton surfaces and bleeds faint blue onto white laundry during early washes.',
          '2. Harsh UV noon sunlight chemically fades natural indigo rapidly while hot water accelerates colour loss—cool water + shade preserves vibrant contrast decades!',
        ],
        answer: 'Cool inside-out separate washing stops dye-bleed onto whites while drying in shade protects indigo motifs from UV sun fading.',
      },
    ],
    keyPoints: [
      'Yoruba **Aso-Oke** (narrow horizontal strips joined cleanly) shines in three classic styles: **Sanyan** (tan wild silk), **Etu** (deep indigo), and **Alaari** (crimson).',
      'Igbo **Akwete Cloth** weaves wide seamless upright panels embedded with iconic raised cultural motifs like *Ikaki* (tortoise).',
      '**Adire** resist dyeing (Oniko raffia-tie, Alabere stitched-pleat, Eleko cassava-starch) thrives prominently across Abeokuta & Osogbo alongside **Kano’s Kofar Mata dye pits**.',
      'Northern **Babban Riga** showcases majestic hand-stitched Dagi knot embroidery, while **Tiv Anger** and **Okene** celebrate rhythmic striped weaving.',
      'Defend indigenous weavers from cheap factory imitations by cherishing authentic craft, washing cool inside-out in shade, and innovating light modern cuts!',
    ],
    topicSummary:
      'Nigeria’s traditional woven and resist-dyed textiles unite world-class craftsmanship, cultural storytelling, and vibrant sustainable entrepreneurship across every geopolitical region.',
    practiceQuestions: [
      { question: 'Name the three classic historic colour/fibre lineages of traditional Yoruba Aso-Oke.', answer: 'Sanyan (pale beige wild Anaphe silk), Etu (deep speckled indigo cotton), and Alaari (rich crimson magenta).', explanation: 'Foundational royal trio.' },
      { question: 'Contrast the loom width of Yoruba Aso-Oke against Igbo Akwete Cloth.', answer: 'Aso-Oke weaves narrow ~11–14 cm strips subsequently joined side-by-side; Akwete weaves wide ~100+ cm single unbroken cloth panels on upright vertical looms.', explanation: 'Horizontal vs upright loom heritage.' },
      { question: 'Explain what makes Abeokuta’s "Adire Alabere" technique distinct from "Adire Eleko".', answer: 'Adire Alabere creates resist folds by stitching pleated patterns tightly with thread/raffia before dyeing, whereas Adire Eleko paints resist patterns using cassava-starch paste.', explanation: 'Stitch-resist vs paste-resist.' },
      { question: 'Mention Nigeria’s famous centuries-old northern indigo pit-dyeing heritage site.', answer: 'Kofar Mata Dye Pits in Kano City.', explanation: 'Operating over 500 years.' },
      { question: 'How can careless laundering ruin an heirloom heavy hand-woven Aso-Oke bridal Gele?', answer: 'Hot machine agitation shrinks warp threads, snags delicate metallic inlays, and warps crisp woven stiffness—clean gently cool or dry-clean flat instead.', explanation: 'Dry-clean or gentle spot care.' },
      { question: 'State one major economic threat facing indigenous Nigerian weavers today and how modern designers help fight back.', answer: 'Cheap factory-printed synthetic imitations undercut handmade pricing; designers defend craft by blending ultra-light trendy Aso-Oke/Adire cuts for everyday wear and educating buyers on authentic provenance.', explanation: 'Supporting local textile value chains.' },
    ],
  },
  {
    id: 'sss-clothing-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'Third Term',
    order: 21,
    title: 'Fashion Sketching & Wardrobes',
    summary: 'Drawing Stylized 9-Head Fashion Croquis Proportions, Rendering Fabric Drape, Pleats & Print Scale on Paper; Planning Functional Capsule Wardrobes (Audit, Mix-and-Match 3-Outfits-Per-Piece Rule) for School, Work & Events.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Have you ever stood staring at a bursting closet stacked ceiling-high with random impulse clothes—sighing *"I have NOTHING good to wear!"*? Top fashion stylists cure wardrobe chaos cleanly BEFORE sewing a single stitch! By pairing simple **9-Head Fashion Sketching** (visualizing how pleats and colours harmonize on paper!) with disciplined **Capsule Wardrobe Planning**, even 12 thoughtfully coordinated pieces multiply effortlessly into 30+ sharp outfits!',
    definitions: [
      { term: 'Fashion Croquis (9-Head Proportion)', meaning: 'Elongated stylized mannequin template (~9–10 equal head-heights tall vs natural ~7.5 heads!) drawn lightly in pencil so clothing drape, collars, and skirt flares display dramatically and clearly!' },
      { term: 'Flat Working Drawing (Technical Flat)', meaning: 'Simple front-and-back ruler outline sketch WITHOUT any human body inside—showing tailors exact seam placements, dart lines, pocket flaps, and button counts!' },
      { term: 'Wardrobe Inventory Audit', meaning: 'Emptying entire closets cleanly onto the bed once yearly to sort everything into 4 honest piles: **Wear Weekly**, **Mend/Alter Now**, **Donate/Sell** (unworn >1 year!), and **Discard/Rag**.' },
      { term: 'Capsule Wardrobe', meaning: 'Streamlined versatile collection of ~15–25 high-quality coordinating garments anchored on 2–3 calm neutrals plus 2 lively accent colours where virtually EVERY top matches 3+ bottoms!' },
      { term: 'Cost-Per-Wear (CPW)', meaning: 'True value formula dividing garment price by actual times worn—proving a ₦24,000 versatile blazer worn 80 times (₦300/wear!) beats an impulse ₦12,000 shiny party dress worn once (₦12,000/wear!).' },
    ],
    formulas: [
      { label: 'True Garment Value = Cost-Per-Wear (CPW)', expression: 'Cost-Per-Wear (₦)  =  Purchase / Tailoring Cost (₦)  ÷  Actual Number of Times Worn Cleanly!', notes: 'Wait: Splurge calmly on durable everyday shoes, school bags & neutral trousers; save sharply on single-event fads!' },
      { label: 'Smart "Rule of Three" Shopping Filter', expression: 'Before Buying ANY New Top / Skirt:  Can I Match It Effortlessly With AT LEAST 3 Existing Bottoms / Tops At Home?!', notes: 'If the answer is zero ("I’d have to buy matching shoes, bag & blouse too!"), leave it quietly on the rack!' },
    ],
    sections: [
      {
        heading: 'Sketching Ideas Before Cutting: Croquis vs Technical Flats',
        paragraphs: [
          'Great dressmakers sketch ideas calmly on paper first so costly fabric mistakes vanish before scissors ever open! Start cleanly with a **9-Head Croquis grid**: divide vertical paper into 9 equal head blocks—Head 1 crowns the skull, **Head 2 sits at shoulders/chest**, **Head 3 hits natural narrow Waist** (note tilted S-curve hip posture adds lively movement!), **Head 4 hits full Hip bone**, **Head 6 reaches Knees**, and **Head 9 anchors sweeping ankles/heels**! Shade soft curved S-folds gently to show flowing chiffon versus crisp triangular ridges for boxy cotton pleats.',
          'Remember too: tailors sewing from your sketch ALSO need a **Technical Flat Drawing**—clean symmetrical front and back schematics drawn flat on hangers displaying exact collar shapes, zipper stops, dart lines, and topstitch lines unmistakably!',
        ],
      },
      {
        heading: 'Building a Stress-Free, High-Mix Capsule Wardrobe',
        paragraphs: [
          'Audit your closet ruthlessly every holiday: anything tight, faded, torn beyond neat repair, or untouched for 12 full months steals precious hanger breathability! Rebuild smartly around a **Capsule Core**: pick **2 Versatile Neutral Anchors** (e.g., Navy & Cream, or Black & Khaki), **2 Expressive Accent Hues** (e.g., Emerald Green & Coral), plus **classic multi-use staples** (crisp white poplin shirt, well-fitted dark trousers, versatile plain cardigan, sturdy black leather shoes, one proud traditional **Ankara/Aso-Oke** event outfit!).',
          'Apply **Accessory Refreshing**: swapping just a vibrant silk scarf, woven belt, crisp brooch, or colourful beaded necklace transforms one plain solid navy sheath dress effortlessly from **morning formal interview -> afternoon family lunch -> evening concert**—multiplying confidence on a smart student budget!',
        ],
      },
    ],
    typesList: [
      { name: 'Stylized Fashion Croquis', description: 'Elongated 9-head figure sketches displaying full-outfit mood, posture, colourway, and fabric drape.', example: 'Client bridal gown presentation illustration.' },
      { name: 'Technical Production Flats', description: 'Symmetrical front/back flat schematics detailing construction stitches, zips, darts & buttons cleanly.', example: 'Exact workshop guide handed to cutting-room tailors.' },
      { name: 'Multi-Occasion Capsule Closet', description: 'Coordinated school/work essentials, leisure wear, weather protection & cultural occasion staples.', example: '4 coordinating tops × 3 bottoms + 2 jackets = 24 distinct clean outfits!' },
    ],
    characteristics: [
      'Croquis figures intentionally elongate legs (~Heads 4 to 9) to showcase skirt fluidity without overcrowding seams.',
      'Technical Flats strictly match left and right seam widths symmetrically unless an asymmetrical one-shoulder style is drawn.',
      'Cohesive Capsule colours let every blouse match multiple skirts/trousers without forcing one-off accessory panic.',
      'True Wardrobe Success tracks **Cost-Per-Wear**, NEVER raw total hanger counts!',
    ],
    advantages: [
      'Paper sketching settles collar proportions, pocket sizes, and colour pairings cleanly before risking scissors.',
      'Capsule wardrobes slash morning getting-dressed stress to 3 minutes flat.',
      'Smart accessories refresh classic solid basics into dozens of varied looks without bursting closet shelves.',
    ],
    disadvantages: [
      'Designing exclusively wild trend colors ("neon lime + hot magenta") leaves every item marooned matching nothing else!',
      'Drawing *only* dramatic swirling croquis without clear Technical Flats confuses seamstresses on exact back zipper placement!',
      'Hoarding unworn outgrown sentimental clothes crushes good clothes into deep permanent wrinkles.',
    ],
    table: {
      title: 'Fashion Illustration Types & Capsule Wardrobe Maths Matrix',
      headers: ['Concept / Piece', 'Key Feature / Function', 'Practical Outcome'],
      rows: [
        ['9-Head Fashion Croquis', 'Stylized vertical frame (Waist @ Head 3, Knee @ 6, Foot @ 9)', 'Clearly visualizes silhouette, movement & drape before cutting'],
        ['Technical Flat Drawing', 'Zero-body symmetrical front/back line blueprint', 'Tells tailors exact pocket, dart, zip & stitch positions!'],
        ['Capsule Core (4 Tops + 3 Bottoms)', 'Coordinated 2 Neutrals + 2 Accents color scheme', 'Unlocks 12+ base pairs (24+ with blazer/cardigan layers!)'],
        ['Impulse Glitter Dress (₦30k / 1 wear)', 'Worn once at cousin’s party -> sits 3 years untouched', 'Shocking Cost-Per-Wear = ₦30,000 per single evening!'],
        ['Quality Classic Shoes (₦30k / 150 wears)', 'Resoled clean, worn daily across semesters', 'Super low Cost-Per-Wear = ₦200 per wear!'],
      ],
    },
    diagram: {
      title: 'Classic 9-Head Fashion Croquis Vertical Ruler',
      ascii:
        '   Head 1: Skull / Chin       ───╮\n' +
        '   Head 2: Shoulders / Bust   ───┼─ Upper Torso\n' +
        '   Head 3: Natural WAIST      ───╯\n' +
        '   Head 4: Full HIP / Crotch  ───╮\n' +
        '   Head 6: KNEES              ───┼─ Elongated Graceful Legs!\n' +
        '   Head 9: Ankles / Tip-Toe   ───╯',
      description: 'Light 9-block guidelines prevent stumpy squashed drawings and align hem proportions cleanly.',
    },
    workedExamples: [
      {
        problem: 'Tolu compares two purchases during December sales: Option A is a bright feathered sequined lime-green mini-dress costing **₦24,000** she expects to wear roughly **2 times**; Option B is a sharp tailored navy blazer costing **₦28,000** matching her school/internship trousers worn easily **70 times** over 2 years. Compute Cost-Per-Wear for BOTH!',
        steps: [
          '1. Option A CPW = ₦24,000 ÷ 2 wears = **₦12,000 per wear**!',
          '2. Option B CPW = ₦28,000 ÷ 70 wears = **₦400 per wear**!',
          '3. Despite costing ₦4,000 more upfront, Option B delivers **30× better wardrobe value per wear**!',
        ],
        answer: 'Option A = ₦12,000/wear; Option B = ₦400/wear. The versatile navy blazer wins hands-down on wardrobe value!',
      },
      {
        problem: 'State why a professional bridal designer delivers BOTH a colour-shaded **9-Head Croquis** AND a crisp black-and-white **Technical Flat** when sending a gown to production tailors.',
        steps: [
          '1. The **9-Head Croquis** shows the bride and stylist overall silhouette drama, sheer veil flow, colour gradient, and elegance.',
          '2. The **Technical Flat** flips cleanly front-and-back showing tailors exact invisible zip placement, seam princess panels, dart numbers, and stitch finishes hidden under stylized croquis poses!',
        ],
        answer: 'Croquis inspires client/aesthetic vision; Technical Flat provides exact symmetric construction engineering for the sewing table.',
      },
    ],
    keyPoints: [
      'Use a 9-Head Fashion Croquis grid (Waist @ 3, Hip @ 4, Knees @ 6, Foot @ 9) to plan figure balance and drape gracefully on paper.',
      'Pair artistic Croquis sketches with clean symmetrical front-and-back Technical Flats showing exact seams, darts, and closures.',
      'Perform annual Wardrobe Audits sorting clothes cleanly into Wear, Mend, Donate, or Rag piles to beat closet clutter.',
      'Build Capsule Wardrobes anchored in 2–3 neutrals + 2 accents ensuring every new buy matches AT LEAST 3 items already owned.',
      'Evaluate smart shopping value via **Cost-Per-Wear (Price ÷ Wears)** rather than impulsive sale price tags alone!',
    ],
    topicSummary:
      'Harmonizing paper fashion visualization with disciplined wardrobe auditing, capsule coordination, and Cost-Per-Wear budgeting builds effortless personal style without wasteful closet clutter.',
    practiceQuestions: [
      { question: 'What is a "Fashion Croquis", and how many head-lengths tall is it typically proportioned?', answer: 'An elongated stylized mannequin drawing (~9 to 10 head-heights tall) used to visualize garment drape, line, and colour clearly before cutting.', explanation: 'Taller than real ~7.5 heads.' },
      { question: 'Distinguish between an artistic Fashion Illustration and a Technical Flat Drawing.', answer: 'A Fashion Illustration depicts posed moody movement on an elongated figure; a Technical Flat displays flat front/back ruler outlines without a body showing exact seams, darts, zippers, and stitches for tailors.', explanation: 'Vision vs sewing spec.' },
      { question: 'Explain how to conduct an effective seasonal "Wardrobe Audit" in four piles.', answer: 'Empty closet completely and divide into: (1) Active Keepers, (2) Repair/Alter Pile, (3) Donate/Sell Clean Unworn Items (>1 year untouched), and (4) Discard/Dust-Rags.', explanation: 'Reclaims closet breathability.' },
      { question: 'State the "Rule of Three" before buying any unplanned new blouse or trousers.', answer: 'Verify clearly that the new garment mixes smoothly with at least THREE existing bottom/top items already hanging safely inside your wardrobe.', explanation: 'Stops orphaned single-wear buys.' },
      { question: 'Calculate Cost-Per-Wear for durable black leather school shoes bought at ₦25,000 worn 200 times across the school year.', answer: '₦25,000 ÷ 200 = ₦125 per wear.', explanation: 'High durability crushes cheap disposable footwear.' },
      { question: 'Why should bright flashy trend garments make up only ~10–15% of a smart student Capsule Wardrobe?', answer: 'Bold fleeting trends clash easily, date quickly, and score high Cost-Per-Wear compared to timeless neutral essentials refreshed via affordable accessories.', explanation: 'Anchor on durable neutrals.' },
    ],
  },
  {
    id: 'sss-clothing-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'Third Term',
    order: 22,
    title: 'Wardrobe Budgeting & Consumer Ethics',
    summary: 'Planning Annual Household Clothing Budgets (Life Cycle Shifts, Sinking Funds, Make vs Buy Analysis), Spotting Quality Tailoring Marks in Stores, and Practicing Ethical Sustainable Fashion (Anti-Counterfeit, Green Laundry & Fair Labour).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Have you noticed how shiny cheap boutique tops often split right down the side seam before wash #3, while a thoughtfully inspected dress outlasts three younger cousins cleanly? Mastering **Wardrobe Budgeting & Ethical Consumption** trains students to allocate seasonal clothing Naira fairly across the whole family, inspect hidden **Store Quality Benchmarks** (plaid matching, wide seam margins, tidy backtacking!), and resist wasteful **"Fast Fashion"** and fake counterfeit textiles!',
    definitions: [
      { term: 'Wardrobe Budget', meaning: 'Planned annual or seasonal cash allocation covering family clothing needs (school uniforms, underwear, work shoes, festive wear, laundry & mending) strictly inside net household income.' },
      { term: 'Make vs Buy Decision', meaning: 'Comparing whether home/bespoke tailoring (higher fabric choice + custom fit + time investment) or ready-to-wear retail (instant pickup + factory uniform efficiency) gives superior value!' },
      { term: 'Ready-to-Wear Quality Audit', meaning: 'Hands-on shop inspection checking generous **seam margins (≥1.2 cm)**, **matched stripes at seams**, **smooth hidden hems**, **strong secured buttons**, and **no puckered zippers** BEFORE paying!' },
      { term: 'Fast Fashion Waste', meaning: 'Ultra-cheap poorly sewn trendy micro-season outfits engineered to disintegrate quickly into huge overflowing global textile landfills while wasting massive freshwater and dye chemicals!' },
      { term: 'Ethical Textile Consumption', meaning: 'Conscious buying avoiding dangerous child-labour sweatshops, rejecting pirated counterfeit Ankara stamps stealing Nigerian artists’ patterns, choosing durable classic cuts, and donating/remodelling safely!' },
    ],
    formulas: [
      { label: 'Practical Wardrobe Spend Priority Pyramid', expression: '1. Daily Needs (Uniforms, Shoes, Undergarments)  ─▶  2. Repairs & Weather Gear  ─▶  3. Occasion / Trend Extras!', notes: 'Wait: Growing teenagers need slightly more wardrobe turnover cash than stable-sized adults—reserve uniform sinking funds early!' },
      { label: 'Make vs Buy Value Break-Even Check', expression: 'Total DIY Cost (Yardage + Lining + Zip + Thread + Fair Time)  <  Equal-Quality Boutique Price?  ══▶  Make or Custom Tailor!', notes: 'Tip: Simple gathered skirts & custom fitted Ankara shine DIY/Bespoke, whereas mass-woven jeans & seamless underwear win Ready-to-Wear!' },
    ],
    sections: [
      {
        heading: 'Smart Family Wardrobe Budgeting & Ready-to-Wear Quality Checks',
        paragraphs: [
          'Clothes never wear out evenly across a household! Toddlers shoot out of shoes every 6 months (pass clean sturdy basics down through siblings!), school-age teens burn through socks, raincoats, and sports kits rapidly, whereas working adults spend steadily on durable professional attire and tough leather footwear. Spread annual costs cleanly by setting aside a monthly **Clothing Sinking Fund** and buying winter sweaters/rain boots slightly off-season cleanly free of frantic September spikes!',
          'Never buy ready-to-wear clothes blindly from pretty shop mannequins! Flip EVERY shop garment **inside-out** first and run the **5-Point Quality Audit**: **1. Tug gently along side seams** (do stitches grin wide open showing gaps? Skip it!); **2. Inspect raw inside margins** (crisp clean overlocking + generous ≥1.2 cm width vs microscopic 3 mm frayed scraps!); **3. Check stripe/print matching** across side zippers; **4. Test zippers smoothly 3 times**; **5. Tug buttons politely** (loose dangling single-thread factory buttons signal sloppy construction overall!).',
        ],
      },
      {
        heading: 'Slow Sustainable Style & Ethical Consumer Choices',
        paragraphs: [
          'Ultra-cheap "throwaway" polyester Fast Fashion harms BOTH household pockets AND Nigeria’s waterways—shedding synthetic microfibres while piling non-biodegradable scraps across open dumpsites! Meanwhile, **pirated counterfeit copies** steal authentic copyrighted motifs created by hardworking Nigerian wax-print artists and indigenous weavers, offering harsh toxic dyes that irritate skin and wash pale grey in two weeks.',
          'Champion **Sustainable Ethical Fashion** daily: **Buy Less, Choose Better**; wash cool full loads gently (fewer harsh heat cycles cut energy & shedding!); swap gently worn festive outfits cleanly among trusted friends/relatives; repair zippers promptly; and support verified local tailors and authentic artisan looms proudly!',
        ],
      },
    ],
    typesList: [
      { name: 'Make vs Buy Evaluation', description: 'Tailoring custom fit & rare prints at home/bespoke studio vs purchasing mass factory staples cleanly.', example: 'Tailoring custom Ankara event attire cleanly vs buying mass knitted sports socks.' },
      { name: 'Inside-Out Store Audit', description: 'Checking seam allowance width, tight balanced stitches, matched plaids, finished buttonholes & secure hems.', example: 'Rejecting flimsy dresses with 3 mm frayed inner seams grinning under light pull.' },
      { name: 'Circular Textile Ethics', description: 'Repair -> Swap/Thrift -> Remodel -> Donate -> Repurpose as cleaning cloths cleanly.', example: 'Community uniform swap banks helping junior students cleanly!' },
    ],
    characteristics: [
      'True Wardrobe Budgets cover BOTH buying AND upkeep (detergent, cobbler heel taps, dry cleaning, mending).',
      'Quality factory garments align grain straight so side seams never twist awkwardly around legs after wash #1.',
      'Reputable brands disclose genuine fibre percentages honestly (e.g., "65% Polyester / 35% Cotton") rather than vague labels.',
      'Hand-me-downs and ethical second-hand vintage ("Okrika/Bend-Down Select" washed & sanitized thoroughly!) cut textile landfill footprint markedly when chosen cleanly.',
    ],
    advantages: [
      'Checking inside seams BEFORE buying saves hundreds of thousands of Naira lost on instant tear-apart fakes.',
      'Planning clothing allocations by family life-cycle stage keeps parents free of stressful September debt.',
      'Ethical slow-fashion habits safeguard clean local streams from synthetic dye runoff and textile dumps.',
    ],
    disadvantages: [
      'Sewing simple plain white cotton T-shirts from scratch at retail yard prices often costs *more* than good factory packs—know what to Make vs Buy!',
      'Buying super-tight cheap trendy items purely on "70% discount flash" bloats wardrobes with unwearable regrets.',
      'Failing to sanitize thrifted clothes via hot water/detergent + hot pressing risks fungal skin transfer.',
    ],
    table: {
      title: 'High-Quality Tailoring vs Poor Fast-Fashion Red Flags',
      headers: ['Inspection Zone', 'Sign of Genuine Quality Craft', 'Fast-Fashion Red Flag (Walk Away!)'],
      rows: [
        ['Inner Seam Allowance', 'Generous ≥1.2–1.5 cm, neatly overlocked/bound', 'Tiny 3 mm un-neatened edge fraying open at touch'],
        ['Seam Pull Test', 'Tight balanced stitches stay closed cleanly', 'Gaps open visibly showing stretched grinning thread ladders!'],
        ['Plaid / Print Alignment', 'Stripes/checks match smoothly across side & zip lines', 'Mismatched wild crooked diagonals down center zip'],
        ['Buttonholes & Hems', 'Dense snag-free satin edges; deep invisible blind hem', 'Stray loose whisker threads; crooked shallow wavy top-stitch'],
        ['Fabric Hand & Grain', 'Straight vertical Warp parallel to front buttons', 'Twisted diagonal grain curling awkwardly before wash #1!'],
      ],
    },
    diagram: {
      title: 'Sustainable Circular Wardrobe Lifecycle',
      ascii:
        '   BUY / MAKE WISELY ──▶ WEAR & CARE GENTLY ──▶ MEND / ALTER EARLY\n' +
        '          ▲                                             │\n' +
        '          └─── REMODEL / SWAP / DONATE CLEANLY ◀────────┘',
      description: 'Keeping quality textiles circulating smoothly cuts both family costs and environmental waste.',
    },
    workedExamples: [
      {
        problem: 'Nnamdi spots two crisp white shirts at a boutique: Shirt X costs **₦6,500** with shiny thin stiff cloth, single-row flapping loose buttons, and ragged 4 mm seams splitting when tugged lightly; Shirt Y costs **₦11,000** in soft breathable combed polycotton with tight matched seams, reinforced gussets, and crisp wrapped thread-shank buttons. Apply Wardrobe Budgeting & Quality Auditing to advise him.',
        steps: [
          '1. Shirt X fails the **Seam Pull & Construction Audit** immediately—it will likely split seams or tear collars within 5 washes (~₦1,300/wear + new replacement cost soon!).',
          '2. Shirt Y passes grain, seam allowance, and shank-button checks—lasting cleanly >80 wears (~₦138/wear!) while looking razor-sharp.',
        ],
        answer: 'Select Shirt Y (₦11,000)—superior seam durability and shanked construction deliver vastly lower Cost-Per-Wear than defective cheap Shirt X.',
      },
      {
        problem: 'Explain clearly why pirated counterfeit Ankara prints hurt BOTH consumers AND Nigeria’s wider economy ethically.',
        steps: [
          '1. To Consumers: Pirated fakes typically substitute flimsy starch-filled thin grey cloth and unstable toxic dyes that bleed muddy streaks and shrink violently on Wash #1.',
          '2. Ethically/Economically: Stealing original artistic designs bankrupts honest Nigerian textile mills and heritage designers, killing local manufacturing jobs.',
        ],
        answer: 'Counterfeit prints cheat buyers with toxic fading flimsy cloth while stealing artistic copyright and destroying honest local jobs.',
      },
    ],
    keyPoints: [
      'Allocate family Wardrobe Budgets fairly across growing teens, daily work needs, repairs, and laundry care via steady sinking funds.',
      'Weigh **Make vs Buy** rationally: DIY/tailor custom fits & expressive Ankara; buy mass-engineered basics like knit socks & denim ready-to-wear.',
      'Always flip ready-to-wear items **inside-out** before buying to perform the 5-Point Quality Audit (seam width, pull test, print match, zipper smoothness, button shanks).',
      'Reject wasteful disposable Fast Fashion and counterfeit prints harming local artisans and waterways.',
      'Keep garments active through mending, community uniform swaps, clean donation, and sustainable low-heat care.',
    ],
    topicSummary:
      'Disciplined wardrobe budgeting, inside-out garment quality inspection, smart make-vs-buy choices, and ethical anti-waste fashion protect family finances, workers’ rights, and Nigeria’s environment.',
    practiceQuestions: [
      { question: 'List four concrete construction clues checked during an "Inside-Out Quality Audit" of a ready-made jacket or dress.', answer: 'Generous cleanly finished seam allowances (≥1.2 cm), tight stitch tension surviving gentle seam pull, matched prints/stripes across seams, and tidy dense buttonholes with secured buttons.', explanation: 'Spotting shoddy factory shortcuts.' },
      { question: 'Give one garment category generally smarter to **Make/Custom-Tailor** and one smarter to **Buy Ready-to-Wear**, explaining why.', answer: 'Make/Tailor: Custom-fit Ankara wedding gown (bespoke fit & unique print); Buy Ready-to-Wear: Cotton knit socks/briefs or factory rivets-set jeans (specialized knitting/hardware machinery far cheaper at scale).', explanation: 'Rational resource allocation.' },
      { question: 'Explain two serious environmental costs of disposable "Fast Fashion".', answer: 'Massive microplastic/toxic dye water pollution during quick production plus mountainous non-biodegradable synthetic textile waste piling into landfills.', explanation: 'Slow sustainable buying cuts impact.' },
      { question: 'Why should wardrobe sinking funds include shoe repair (cobbler), buttons, and mild laundry care costs alongside purchase prices?', answer: 'Consistent minor upkeep preserves costly durable clothes twice as long—preventing early costly replacements.', explanation: 'Total ownership care.' },
      { question: 'What quick mechanical flaw catches crooked off-grain cutting right on a shop coat rack?', answer: 'Hanging trousers/skirts unevenly twisted diagonally around legs or lapels curling asymmetrically upward without pressing flat.', explanation: 'Off-grain garment warning.' },
      { question: 'State one practical ethical habit students can practice when outgrowing clean uniform sweaters or blazers.', answer: 'Wash spotless, mend loose buttons, and pass cleanly to school uniform swap banks or younger siblings/charities.', explanation: 'Circular garment stewardship.' },
    ],
  },
  {
    id: 'sss-clothing-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'Third Term',
    order: 23,
    title: 'Starting a Tailoring Business',
    summary: 'Launching a Sustainable Bespoke Fashion & Garment Studio: Choosing Niche & Location, Essential Capital Equipment Checklist, Measuring-Cutting-Sewing-QC Workflow, Transparent Price Costing & Handling Client Fittings Professionally.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Nigeria’s vibrant fashion scene—from Aba’s booming garment clusters to Abuja bridal ateliers—proves **Clothing & Textiles is a goldmine entrepreneurial craft**! Yet brilliant artistic needlework alone cannot rescue a tailoring studio that underprices electricity/lining, misses wedding deadlines, or loses client measurements on loose scraps of paper! Discover how organized **Workflow, Accurate Job Costing, and Rock-Solid Customer Care** build a trusted, profitable tailoring brand.',
    definitions: [
      { term: 'Tailoring / Fashion Entrepreneurship', meaning: 'Building a legally registered commercial garment design, bespoke tailoring, alteration, or ready-to-wear small-batch manufacturing enterprise solving real client wardrobe needs profitably.' },
      { term: 'Bespoke vs Ready-to-Wear (RTW) Niche', meaning: 'Bespoke = one-of-a-kind custom garments drafted strictly to an individual client’s exact measurements; RTW = standardized S/M/L batches produced cleanly across grading charts for instant retail sale.' },
      { term: 'Bill of Materials (BOM) + Labour Costing', meaning: 'Exact tallied pricing summing ALL cloth, lining, fusible interfacing, zipper, thread, generator fuel/electricity, apprentice share, shop rent share, AND owner’s profit margin BEFORE quoting clients!' },
      { term: 'Job Card / Client Order Slip', meaning: 'Standard printed/digital record carrying Client Name/Phone, Full Date-Stamped Measurements, Fabric Swatch Clip, Agreed Style Sketch, Deposit Paid, Fitting Date & Final Pickup Deadline!' },
      { term: 'Client Quality Control (QC) Check', meaning: 'Pre-handover checklist verifying trimmed loose threads, crisp steam press, functioning zipper, matching hem length, and safe garment hanger bag BEFORE client arrives!' },
    ],
    formulas: [
      { label: 'Bespoke Dressmaking Price Quote Formula (Never Guess!)', expression: 'Price Quote  =  Notions/Trims (Zip + Lining + Stay)  +  (Labour Hours × Hourly Rate)  +  Shop Overheads (Power/Rent/Wear)  +  Net Profit (25%+)', notes: 'Wait: Always collect **50%–60% Upfront Deposit** before cutting fabric cleanly—protects you from ghosted custom orders!' },
      { label: 'Golden Studio Schedule Rule ("Promise Realistic Buffers!")', expression: 'Actual Expected Finish Day + 48 Hours QC Buffer  =  Promised Client Pickup Date!', notes: 'Under-promising and delivering crisply 1 day EARLY earns lifelong viral referrals far faster than missed weekend vows!' },
    ],
    sections: [
      {
        heading: 'Setting Up Studio Flow, Essential Machines & Client Order Discipline',
        paragraphs: [
          'Launch lean and smart without drowning in debt! Prioritize **four core capital workhorses**: one reliable **Industrial Straight Lockstitch Machine**, one clean **3/4-Thread Overlock Serger** (nothing signals pro tailoring faster than crisp serged insides!), one heavy **Steam Iron + Tailor’s Ham + Sturdy Padded Board**, and a smooth flat **Cutting Table** at comfortable hip height! Lay your room smartly in clean production order: **Consult/Measure Corner -> Cutting Table -> Sewing/Serging Line -> Pressing Station -> Finished Rack**.',
          'Cure Nigeria’s #1 notorious tailoring complaint—*"Come back next Tuesday!"*—forever using disciplined **Job Cards**! Staple a tiny 2 cm corner swatch of the client’s raw fabric right onto their printed **Client Measurement & Sketch Card** (zero awkward *"Wait, is this lace Mrs. Bello’s or Miss Chioma’s?!"*), snap a clear phone photo of their chosen sketch, collect **60% deposit + signed pickup date**, and schedule ONE calm **First Fitting** cleanly basted for tricky bridal/corporate suits BEFORE final permanent seams!',
        ],
      },
      {
        heading: 'Transparent Job Pricing, Quality Control & Growth Marketing',
        paragraphs: [
          'Never quote prices purely by guessing *"I’ll just charge ₦5,000 because the shop next door charges ₦5,500"*! Factor EVERY subtle hidden bill cleanly: **bridal boning, stiff waistbands, 3 reels matching thread, heavy satin lining, generator petrol during grid blackouts, sharp needles, AND your own skilled hours**—otherwise busy 14-hour workdays yield zero savings when machines break! Separate business till cleanly from kitchen expenses.',
          'Conduct a crisp **Final QC Inspection** in bright natural light before texting pickup alerts: clip EVERY dangling 1 mm thread whisker, verify button security, glide zipper up/down smoothly, steam crisp final creases, and present outfits neatly on clean hangers inside simple branded dust covers! Satisfied guests at weddings become walking glowing billboards bringing twenty steady paying clients straight to your door!',
        ],
      },
    ],
    typesList: [
      { name: 'Bespoke Aso-Ebi & Bridal Atelier', description: 'High-craft individual fitted couture charging premium custom design margins.', example: 'Structured beaded lace bridal reception gowns.' },
      { name: 'Uniform & Bulk Institutional Supply', description: 'Steady predictable school, hospital, chef, and corporate shirt contracts using graded patterns.', example: 'Contracting 300 neatly serged secondary school polo/khaki sets.' },
      { name: 'High-Turnover Express Alterations & RTW', description: 'Quick steady cashflow fixing trouser hems, zipper swaps, or retailing small S/M/L Ankara shifts.', example: 'Same-day jean hemming & zipper repair hub near busy markets.' },
    ],
    characteristics: [
      'Stapled fabric swatch + signed Job Card eliminates lost client cloth & style confusion 100%.',
      'Mandatory Serger / Overlock finishing turns interiors from amateur home craft into pro boutique wear.',
      'Requiring 50–60% upfront deposit filters serious clients and funds notions/trims cleanly without personal debt.',
      'Honest transparent pickup dates (including power/buffer time) earn sky-high word-of-mouth reputation.',
    ],
    advantages: [
      'Evergreen everyday demand across births, graduations, weddings, work uniforms, and festive seasons.',
      'Scalable gradually from one bedroom corner up to multi-machine workshops training paid apprentices.',
      'Digital Instagram/WhatsApp lookbooks plus neat packaging reach customers nationwide effortlessly.',
    ],
    disadvantages: [
      'Accepting 15 rush Friday wedding orders simultaneously guarantees broken deadlines and angry clients!',
      'Power grid interruptions without modest backup solar/inverter/generator stall iron pressing during tight deliveries.',
      'Mixing client cash deposits casually with personal snacks creates painful cash crunches on fabric deadlines.',
    ],
    table: {
      title: 'Tailoring Business Costing & Quality Control Checklist',
      headers: ['Business Pillar', 'Concrete Practical Practice', 'Protects Against...'],
      rows: [
        ['Client Order Intake', 'Printed Job Card + pinned fabric swatch + exact measurements + 60% deposit', 'Mixed-up lace bundles, style arguments & ghosted orders'],
        ['Transparent Job Quote', 'Sum cloth/trims + skilled labour hours + fuel/rent overhead + ≥25% profit', 'Working exhausted weeks for invisible net loss!'],
        ['Production Layout', 'Clean straight flow: Cut -> Sew -> Overlock -> Steam Press -> Hang Rack', 'Tangled cloth clutter, oily stains & lost pins'],
        ['Pre-Delivery QC Check', 'Inspect zipper, clip loose threads, check hem level, cover cleanly on hanger', 'Embarrassing frayed whiskers noticed at client’s home!'],
        ['Deadline Honesty', 'Add 48-hr buffer safely before stating final pickup time; communicate early', 'Broken trust and frantic stressful sleepless sewing nights!'],
      ],
    },
    diagram: {
      title: 'Five-Stage Bespoke Atelier Workflow Pipeline',
      ascii:
        '  1. INTAKE (Measure + Swatch + Deposit) ─▶ 2. CUT & MARK ─▶ 3. BASTE & FIT\n' +
        '                                                                      │\n' +
        '  5. QC + HANGER HANDOVER ◀────────────── 4. SEW + SERGE + PRESS ◀────┘',
      description: 'Structured step gating prevents rushed errors while securing steady client confidence.',
    },
    workedExamples: [
      {
        problem: 'Madam Grace quotes **₦10,000** for a lined beaded Ankara blouse. Inside costs actually add up: satin lining + stiffener + invisible zip + matching thread = **₦3,200**; power/generator share + rent/machine wear = **₦1,800**; skilled cutting & sewing = 6 hours @ **₦700/hr** (**₦4,200**). Check Madam Grace’s true net profit and suggest a healthy business adjustment if aiming for **25% Profit Markup** over full cost!',
        steps: [
          '1. Total True Full Cost = ₦3,200 (trims) + ₦1,800 (overhead) + ₦4,200 (labour) = **₦9,200**.',
          '2. Current Profit at ₦10,000 quote = ₦10,000 − ₦9,200 = **₦800** (~8.7% tiny razor-thin margin—zero cushion if one needle snaps or zipper jams!).',
          '3. Target 25% Profit Quote = ₦9,200 × 1.25 = **₦11,500** (round neatly to **₦12,000**!).',
        ],
        answer: 'Full cost = ₦9,200; old ₦10,000 price earned barely ₦800 net profit. Price at **₦11,500–₦12,000** cleanly to sustain a healthy 25%+ studio growth margin.',
      },
      {
        problem: 'Why do savvy tailoring studios perform an intermediate **Basted First Fitting** on complex lined bridal gowns before permanently serging and trimming side seams?',
        steps: [
          '1. Once inner seams are cut narrow and tightly serged away, letting out tight bust or hip curves becomes nearly impossible!',
          '2. Long basting keeps generous 2 cm allowances intact during try-on so tweaks adjust effortlessly in 5 minutes before permanent locking.',
        ],
        answer: 'Basted fittings verify exact drape and let side/bust seams tweak smoothly before permanent serging trims away excess allowance.',
      },
    ],
    keyPoints: [
      'Start smart with core industrial essentials: straight lockstitch machine, crisp overlock serger, steam iron, pressing hams, and waist-high cutting table.',
      'Use printed Client Job Cards stapling fabric swatches, exact date-stamped measurements, style sketches, and 50–60% upfront deposits.',
      'Calculate ALL job quotes rigorously: Trims/Linings + Fair Skilled Labour Hours + Power/Rent Overheads + Profit Margin (25%+).',
      'Build 48-hour reliability buffers into pickup dates and run final QC checks (threads snipped, zips tested, crisp pressed & bagged) before handover.',
      'Protect working capital strictly by keeping atelier cash completely separate from personal family groceries.',
    ],
    topicSummary:
      'Launching a profitable tailoring business pairs craftsmanship with streamlined order job cards, realistic deadline buffers, full-cost transparent pricing, and boutique quality control.',
    practiceQuestions: [
      { question: 'Distinguish between Bespoke Tailoring and Ready-to-Wear (RTW) apparel manufacturing.', answer: 'Bespoke tailors unique custom garments drafted to individual client measurements; RTW manufactures standardized graded size runs (S/M/L) for off-the-rack stock sales.', explanation: 'Two distinct studio models.' },
      { question: 'Why MUST a bespoke tailor clip a tiny cloth swatch onto every Client Job Card immediately upon intake?', answer: 'Prevents catastrophic mix-ups among multiple similar-looking Ankara or lace bundles in busy workshops while preserving style clarity.', explanation: 'Zero client confusion.' },
      { question: 'State three hidden overhead expenses often forgotten by beginner tailors when quoting dress prices.', answer: 'Generator fuel / electricity units, thread/zipper/interfacing trims, and monthly machine servicing/shop rent depreciation.', explanation: 'Omission destroys profit!' },
      { question: 'List four items verified during a final Pre-Delivery Quality Control (QC) Inspection.', answer: 'Trim all loose whisker threads cleanly, test zipper smoothness twice, check even hem level & crisp pressed seams, and hang neatly inside a clean protective bag.', explanation: 'Professional impression.' },
      { question: 'Why should studios ALWAYS collect a 50–60% deposit BEFORE cutting custom bespoke client fabric?', answer: 'Covers immediate trim/lining outlays, locks genuine client commitment, and prevents massive financial loss if a client cancels mid-project.', explanation: 'Protects studio cashflow.' },
      { question: 'Why is an Overlock Serger considered one of the highest-return second equipment investments for growing fashion studios?', answer: 'Trims and binds neat commercial stretch/woven inner edges effortlessly in seconds, slashing finishing labour time and winning high-end client trust.', explanation: 'Speed + boutique finish.' },
    ],
  },
  {
    id: 'sss-clothing-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'Third Term',
    order: 24,
    title: 'Ergonomics & Sewing Room Safety',
    summary: 'Designing an Ergonomic Needlecraft Studio (Correct Chair-to-Table Heights, Eye-Friendly Lighting, Ventilation), Strict Sharp-Tool, Pin-Magnet & Machine-Guard Safety Rules, Electrical Cord Discipline & First-Aid Readiness.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Tailoring looks calm and gentle—until a distracted moment sends a flying steel needle chip near an eye, a heavy hot iron crashes onto bare toes, or twelve straight hours hunched over low dining chairs leave a young designer nursing chronic neck pain at twenty-two! **Ergonomics & Sewing Room Safety** arrange chairs, lamps, shears, irons, and cords scientifically so creativity thrives injury-free for decades.',
    definitions: [
      { term: 'Sewing Ergonomics', meaning: 'Designing cutting table heights, chair lumbar posture, pedal angles, and glare-free lighting harmoniously around human anatomy so strain, backache, and carpal wrist pain disappear.' },
      { term: 'Standing Cutting Table Height', meaning: 'Ideal counter height (~88–95 cm, sitting cleanly right below bent elbow height!) allowing brisk scissor cuts upright WITHOUT arching or bending the spine forward!' },
      { term: 'Pin Safety Discipline', meaning: 'GOLDEN LAW: NEVER hold sewing pins or hand needles clamped between your lips/mouth! Keep magnetic pin trays or wrist pincushions handy—always remove crosswise pins BEFORE sewing machine needle reaches them!' },
      { term: 'Machine Motor & Finger Guard Discipline', meaning: 'Unplugging electric machines completely before changing needles, clearing bobbin jams, or threading bulbs—and keeping fingers safely outside the moving needle foot zone!' },
      { term: 'Ironing Station Safety', meaning: 'Resting hot steam irons securely upright on heat-proof silicone/metal heels out of children’s dangling-cord reach, using dry hands and dedicated grounded wall sockets.' },
    ],
    formulas: [
      { label: 'Ergonomic Chair & Table Geometry Check', expression: 'Seated Feet = Flat on Floor (90° Knees)  |  Seated Elbows = Level with Sewing Machine Bed!  |  Standing Cutting Table = ~5–8 cm Below Bent Elbow!', notes: 'Wait: Setting high portable machines atop normal tall dining tables hikes shoulders painfully up toward ears!' },
      { label: '20–20–20 Eye Strain Relief Habit', expression: 'Every 20 Minutes of Fine Black-Cloth Stitching ─▶ Look Away 20 Feet (6 m) Out Window for 20 Seconds + Stretch Wrists!', notes: 'Relaxing eye focusing muscles prevents evening migraines and blurry needle-threading strain!' },
    ],
    sections: [
      {
        heading: 'Ergonomics: Saving Your Back, Wrists & Eyes While Tailoring',
        paragraphs: [
          'Check your **Seated Sewing Posture** right away: set chair height so both feet rest calmly flat onto foot pedal/floor with knees bent cleanly ~90° and lower back supported against a firm cushion—your forearms should glide **horizontally level straight onto the sewing machine flatbed** without hunching shoulders upward! Whenever cutting patterns for an hour, shift strictly to a **waist/elbow-height Standing Cutting Table**—never kneel bent double over bedroom carpets curving your lumbar spine!',
          'Eliminate squinting fatigue cleanly: pair soft overall ambient light with an **adjustable cool bright LED gooseneck task lamp** aimed straight onto your presser-foot needle area from the opposite shadow-free shoulder, and use the crisp **20-20-20 Eye Rule** every twenty minutes especially when stitching dark black serge with black thread!',
        ],
      },
      {
        heading: 'Non-Negotiable Safety Habits: Pins, Blades, Machines & Hot Irons',
        paragraphs: [
          'Enforce FIVE sacred workshop safety commandments without compromise: **1. ZERO PINS IN MOUTHS!** One sudden sneeze, cough, or laugh turns a mouthful of brass pins into an emergency hospital bronchoscopy—always slap pins onto a magnetic dish or wrist pincushion! **2. Pull Pins Out Ahead of Needles!** Striking metal pins at high motor speed snaps needle tips into high-velocity eye hazards (wear clear safety glasses when serging stiff heavy canvas/denim!). **3. Pass Shears Handles-First!** Close blades cleanly and rest scissors flat away from table rims so heavy blades never spear falling feet!',
          '**4. Unplug Power BEFORE Fingers Touch Needles/Bobbins!** One accidental knee nudge against a live floor pedal while changing a needle stitches straight through your fingertip—ALWAYS switch wall power OFF or remove foot completely off pedal before touching needle screws! **5. Cord & Iron Vigilance:** Route extension wires safely along walls (zero tripping loops!), keep a tidy **First-Aid Kit** (plasters, antiseptic, burn gel, clean tweezers) inside every classroom/studio, and stand irons upright unplugging firmly by the solid plug head every pause!',
        ],
      },
    ],
    typesList: [
      { name: 'Ergonomic Workstation Zones', description: 'Adjusted chair lumbar height, recessed/flat machine bed, hip-high cutting table, angled LED light.', example: 'Adding a sturdy wooden footrest if high chairs dangle short legs!' },
      { name: 'Mechanical & Sharp-Tool Safety', description: 'Magnetic sweepers for dropped pins, wrist pincushions, handle-first shear passing, rotary blade locking.', example: 'Locking circular rotary cutter safety shield immediately after every slice!' },
      { name: 'Electrical & Thermal Protection', description: 'Dedicated grounded sockets, heat-proof iron rests, unplugged needle-changes, clear aisle pathways.', example: 'Keeping dry rubber sandals on tiled floors while steam-ironing.' },
    ],
    characteristics: [
      'True workshop comfort eliminates hunched necks, aching wrists, and squint headaches across busy production weeks.',
      'Good housekeeping (sweeping trimmed scraps daily, emptying floor bin regularly) eliminates sudden slips on slick satin offcuts!',
      'Safety locks on rotary cutters and closed sharp scissors protect distracted apprentices immediately.',
      'Cross-ventilation carries fine synthetic/cotton lint dust and chemical spray-starch fumes cleanly away from lungs.',
    ],
    advantages: [
      'Prevents chronic slipped discs, repetitive wrist carpal tunnel, and costly hospital eye/finger accidents.',
      'Bright glare-free LED lighting cuts stitching crooked seams and accidental unpicking waste dramatically.',
      'Clean swept floors + disciplined pin magnets shield bare feet, toddlers, and pets at home.',
    ],
    disadvantages: [
      'Ignoring minor lower-back or neck twinges across 3 years builds permanent painful postural strain.',
      'Draping loose long scarves, unbuttoned sleeves, or dangling braids near open spinning balance-wheel belts risks nasty entanglement injuries!',
      'Plugging industrial high-speed sewing motors + 2000W steam irons into ONE flimsy shared extension strip sparks workshop fires!',
    ],
    table: {
      title: 'Sewing Room Ergonomics & Hazard Prevention Matrix',
      headers: ['Studio Zone / Hazard', 'Unsafe Mistake to BAN', 'Safe Ergonomic / Workshop Rule'],
      rows: [
        ['Cutting Cloth', 'Kneeling bent forward on hard bedroom floor', 'Stand comfortably upright at ~90 cm elbow-height table'],
        ['Sewing Chair', 'Low stool forcing raised hunched shoulders', 'Adjust chair so forearms sit flat horizontal + knees 90°'],
        ['Pins & Needles', 'Holding spare pins clamped between lips!', 'Use wrist pincushion or magnetic bowl; sweep dropped pins cleanly'],
        ['Machine Needle Swap', 'Leaving foot resting near live power pedal', 'Switch OFF wall socket / unplug completely BEFORE touching needle!'],
        ['Rotary Cutter / Shears', 'Leaving sharp blades open near table edges', 'Click safety guard shut immediately; pass handles-first'],
        ['Steam Iron & Cords', 'Dangling cords across walkway; iron flat on cloth', 'Cord clear along wall; rest upright on insulated pad; unplug break!'],
      ],
    },
    diagram: {
      title: 'Ergonomic Seated Sewing Alignment Check',
      ascii:
        '   [ Bright Task LED Behind Shoulder ] ──▶ Eyes Clear (~40 cm away, zero squint)\n' +
        '                                            Back Upright Supported (90°)\n' +
        '   Machine Flatbed == Horizontal Forearm ─▶ Relaxed Wrists & Shoulders!\n' +
        '   Pedal Easy Reach ──▶ Knees ~90° & Feet Flat/Supported',
      description: 'Neutral 90-degree joint angles preserve energy, steady precision, and protect lifelong spinal health.',
    },
    workedExamples: [
      {
        problem: 'During a frantic school project, Chinedu kept spare brass pins tucked between his teeth, changed a bent sewing needle with the machine still switched ON and his foot hovering over the pedal, and tossed loose slippery Ankara trimmings onto tiled floors around his chair. Spot ALL THREE urgent hazards!',
        steps: [
          '1. **Swallowing/Choking Hazard**: Pins held between lips can easily be inhaled or swallowed if startled.',
          '2. **Live Needle Puncturing Hazard**: Changing needles while foot-pedal power remains ON risks accidentally tapping the pedal and driving steel straight through a finger!',
          '3. **Slip & Trip Hazard**: Slick woven/satin scraps scattered on smooth tiles cause painful falls onto heavy sharp shears or hot irons!',
        ],
        answer: 'Fix all 3 immediately: move pins to wrist pincushion/magnet, switch power OFF before needle changes, and keep waste basket beside table for slick offcuts.',
      },
      {
        problem: 'After three weeks cutting Aso-Oke on her low living-room coffee table sitting hunched on the carpet, Sade developed fierce neck stiffness and lower-back pain. Give TWO ergonomic studio upgrades fixing her posture immediately.',
        steps: [
          '1. Stop cutting on low coffee tables/floors—move cutting tasks strictly onto an **elbow-height (~88–95 cm) flat sturdy counter** (e.g., high kitchen island or raised trestle table) so her spine stands comfortably tall!',
          '2. Add a firm lumbar chair cushion and glare-free overhead/task LED light so her head stops craning forward closely to read chalk lines.',
        ],
        answer: 'Shift cutting to a waist/elbow-height standing table and add task LED lighting + lumbar seat support.',
      },
    ],
    keyPoints: [
      'Practice neutral 90° sewing ergonomics: feet flat, forearms horizontal with machine bed, and stand upright at elbow-height cutting tables.',
      'NEVER hold pins or needles in your mouth—use wrist pincushions or magnetic bowls, and pull crosswise pins BEFORE the needle strikes!',
      'ALWAYS switch off or unplug the sewing machine completely before swapping needles, oiling, or freeing jammed bobbins.',
      'Keep shears closed handles-first, lock rotary guards immediately, tie back dangling hair/scarves, and keep slick trimmings swept off floors.',
      'Observe the 20-20-20 eye rest rule, maintain clean cross-ventilation against lint dust, and keep a basic studio First-Aid Kit stocked.',
    ],
    topicSummary:
      'Harmonizing ergonomic posture and lighting with vigilant pin, shear, electrical-iron, and motor safety protocols fosters joyful, fatigue-free tailoring craftsmanship.',
    practiceQuestions: [
      { question: 'Why is holding spare sewing pins between your lips strictly forbidden in every sewing workshop?', answer: 'Sudden laughter, coughing, breathing, or surprise causes pins to be swallowed or aspirated dangerously into lungs requiring emergency surgery.', explanation: 'Use wrist pincushions/magnets.' },
      { question: 'State the mandatory electrical safety precaution BEFORE loosening the screw to replace a blunt sewing machine needle.', answer: 'Switch off wall power or unplug the machine cord completely so no accidental brush against the foot pedal drives the needle into fingers.', explanation: 'Zero-power maintenance.' },
      { question: 'Compare the optimal ergonomic height of a Seated Sewing Desk versus a Standing Pattern-Cutting Table.', answer: 'Seated sewing desk aligns horizontal forearms comfortably at elbow level with knees ~90°; Standing cutting tables sit slightly (~5–8 cm) below upright bent elbows so spines never stoop.', explanation: 'Prevents chronic backache.' },
      { question: 'Explain the "20-20-20 Eye Rule" for dressmakers sewing dark fabrics at night.', answer: 'Every 20 minutes of close focus, look calmly at an object at least 20 feet (6 m) away for 20 seconds to relax ocular focusing muscles.', explanation: 'Curbs eye strain & headaches.' },
      { question: 'List three items every well-prepared Clothing & Textiles classroom or studio First-Aid Kit should hold.', answer: 'Sterile adhesive bandages/plasters, antiseptic solution/wipes, soothing minor burn gel (plus clean fine tweezers & clean gauze).', explanation: 'Handles pin-pricks & minor iron touches.' },
      { question: 'Why should trailing loose braids, scarves, or wide unbuttoned cuffs NEVER dangle near running sewing motors?', answer: 'Spinning belts and handwheels can catch loose cloth or hair violently, snapping limbs or scalps inward toward machinery.', explanation: 'Tie hair back & roll cuffs.' },
    ],
  },
];
