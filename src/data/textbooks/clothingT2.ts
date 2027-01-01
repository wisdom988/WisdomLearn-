import type { ExtraSubjectTopic } from '../../types';

export const CLOTHING_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-clothing-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'Second Term',
    order: 9,
    title: 'Sewing Equipment & Basic Stitches',
    summary: 'Needle-Size Selection, Preparation of Work Surface & Posture, Mastering Temporary Hand Basting/Tacking vs Essential Permanent & Decorative Hand Stitches (Running, Backstitch, Hemming, Blanket).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Before ever touching an electric pedal or fast foot-treadle, every master dressmaker trains crisp **Hand Needle Control**! Think of temporary hand stitches (**Tacking / Basting**) as invisible scaffolding holding slippery silk or dart points squarely aligned before sewing—while permanent hand stitches (**Backstitch**, **Invisible Hemming**, **Blanket Stitch**) finish delicate collars, loose buttons, and bespoke hems cleanly where clunky machines look harsh!',
    definitions: [
      { term: 'Hand Sewing Needles (Sharps vs Betweens vs Crewel)', meaning: 'Sharps = medium all-purpose tailoring needles; Betweens = short fine needles for tiny quilt/tailor stitches; Crewel = long-eyed embroidery needles carrying thick strands.' },
      { term: 'Temporary Stitches (Tacking / Basting)', meaning: 'Long loose removable stitches holding two fabric layers temporarily together prior to fitting or permanent machine sewing—pulled cleanly out afterward!' },
      { term: 'Permanent Joining Stitches', meaning: 'Strong durable hand seams meant to stay inside garments permanently—especially **Backstitch** (strongest hand stitch mimicking machine lockstitch!) and **Running Stitch**.' },
      { term: 'Hemming & Neatening Stitches', meaning: 'Fine nearly invisible edge-securing stitches (Slip Hemming, Herringbone) or loop-edge overcasting (Blanket / Loop Stitch) preventing raw fabric fray.' },
      { term: 'Embroidery / Decorative Stitches', meaning: 'Surface embellishment stitches adding beauty to necklines and tray cloths—Chain Stitch, Satin Stitch, Stem Stitch, and French Knots.' },
    ],
    formulas: [
      { label: 'Golden Thread-Length & Safety Thimble Rule', expression: 'Cut Thread = Forearm Tip to Elbow (~45 cm Max!)   |   Metal Thimble on Middle Finger (Pushes Needle Smoothly!)', notes: 'Longer metre-long threads tangle into knots every five stitches; biting thread breaks tooth enamel!' },
      { label: 'Starting Without Big Bulky Back-Knots', expression: '2–3 Tiny Overlapping Backstitches at Edge  =  Neat Flat Invisible Anchor (Zero Lump Marks Through Ironing!)', notes: 'Reserve end knots strictly for temporary tacking threads that you will snip and pull away later!' },
    ],
    sections: [
      {
        heading: 'Needle ergonomics, Thread Prep & Temporary Tacking Styles',
        paragraphs: [
          'Sit comfortably upright facing bright natural/task light so your shoulders never hunch over pins! Cut thread cleanly with snips at a crisp 45° angle (~45 cm—armpit-to-elbow length prevents constant tangling knots!), slip a fitted **metal thimble** onto your dominant middle finger to push needle heads steadily without bruised fingertips, and match needle thickness finely to cloth (**Fine #9–10** for silk/voile; **Medium #6–8** for Ankara/cotton; **Heavy #3–5** for canvas).',
          'Use **Even Tacking** (uniform 1 cm in-and-out stitches) along high-stress curves or zippers needing secure fitting grip; choose **Uneven Tacking** (long 2 cm float, short 0.5 cm bite) along flat long skirt seams for speed; and use **Diagonal Basting** to clamp slick linings smoothly flat onto wool/Ankara jacket fronts so layers never shift sideways!',
        ],
      },
      {
        heading: 'Permanent Joining, Edge-Neatening & Embroidery Stitches',
        paragraphs: [
          'When stitching a split trouser seam *without* a machine nearby, NEVER rely on weak Running Stitch—use **Full Backstitch**! Stepping one stitch backward into the previous exit hole before stepping two lengths forward builds a solid overlapping thread line nearly as tough as a lockstitch machine! For soft gathered frills, work neat fine **Running / Gathering Stitches**.',
          'Hold folded trouser cuffs and skirt bottoms cleanly from turning inside out using tiny **Slip Hemming** (catching 1–2 invisible inner threads inside the fold!), finish thick wool/felt hems softly with **Herringbone Stitch**, protect fraying blanket edges cleanly with **Blanket Stitch**, and embellish festive yokes neatly using **Stem, Chain, Lazy Daisy, and Satin Stitches**!',
        ],
      },
    ],
    typesList: [
      { name: 'Temporary Basting Family', description: 'Even tacking, uneven tacking, diagonal basting, and loose tailor’s tacks.', example: 'Holding a zipper taped/pinned cleanly straight before stitching.' },
      { name: 'Permanent Seam & Hem Family', description: 'Running stitch, Backstitch (strongest!), Overcasting, Blanket/Buttonhole, Slip Hemming.', example: 'Backstitching torn school bag straps or slip-hemming a pleated skirt.' },
      { name: 'Decorative Embroidery Family', description: 'Stem, Chain, Satin, Lazy Daisy, Cross-Stitch, and French Knots.', example: 'Floral stem-and-chain trim along linen table runners.' },
    ],
    characteristics: [
      'Temporary tacking ALWAYS uses light contrasting colour thread so you never miss pulling pieces out after machining!',
      'NEVER machine-stitch directly OVER basting threads—always stitch smoothly slightly beside them so tacking slides right out cleanly!',
      'Keep permanent hand-stitch tensions even—too tight puckers cloth into ugly gathers; too loose gaps open under slight tug.',
      'Start & finish permanent hand seams with 2–3 tiny backstitches rather than bulky knots that press ugly bumps onto outer satin.',
    ],
    advantages: [
      'Temporary tacking eliminates twisted zippers, uneven collar tips, and costly seam-ripping.',
      'Backstitch rescues broken garments robustly even during long power cuts without machines.',
      'Fine Slip Hemming delivers smooth bespoke couture hems completely invisible on the garment exterior.',
    ],
    disadvantages: [
      'Pulling long 1-metre threads snags and knots furiously mid-seam.',
      'Removing basting stitched *straight through* by machine lockstitch breaks threads piecemeal awkwardly.',
      'Skipping a thimble pushes dull needles painfully back into sore fingers, slowing handwork.',
    ],
    table: {
      title: 'Classification of Essential Hand Sewing Stitches',
      headers: ['Stitch Name', 'Category', 'Visual / Action Feature', 'Primary Tailoring Use'],
      rows: [
        ['Even & Uneven Tacking', 'Temporary', 'Long removable stitches in contrasting thread', 'Holding seams, pleats & zips for try-on fitting'],
        ['Tailor’s Tacking', 'Temporary Marking', 'Double loop thread snipped open between two cloth layers', 'Transferring dart tips cleanly onto both halves at once!'],
        ['Running Stitch', 'Permanent / Utility', 'Tiny uniform forward dashes top & bottom', 'Light seams, fine mending, pulling even gathers'],
        ['Backstitch', 'Permanent Joining', 'Solid unbroken top line; overlapping double back inside!', 'Strongest hand seam repair & zipper corners'],
        ['Slip Hemming', 'Hemming / Neatening', 'Hides thread cleanly inside folded hem tunnel', 'Invisible neat skirt, dress & trouser hems'],
        ['Blanket / Loop Stitch', 'Neatening / Trim', 'Looped locked edge rim', 'Preventing wool/felt edge fray & scalloped borders'],
      ],
    },
    diagram: {
      title: 'Running Stitch vs Strong Overlapping Backstitch',
      ascii:
        '   RUNNING STITCH:    ───   ───   ───   ───  (Gaps inside -> stretches/snaps easily)\n\n' +
        '   BACKSTITCH:        ──◀──◀──◀──◀──        (Step back into old hole -> continuous rock-solid seam!)',
      description: 'Stepping back into each prior exit hole gives Backstitch solid machine-like strength.',
    },
    workedExamples: [
      {
        problem: 'Tunde stitched an uneven skirt side seam cleanly *right on top of* his white contrasting tacking thread using his sewing machine! When he tried pulling the white tacking string out afterward, it snapped cleanly into tiny jammed pieces. Explain how to prevent this every time.',
        steps: [
          '1. Always position hand basting/tacking **1–2 mm beside (inside or slightly beside)** the real final chalk/machine line, NEVER squarely underneath the needle line!',
          '2. That way, machine lockstitches never pierce tacking loops—allowing single smooth one-pull basting removal.',
        ],
        answer: 'Place basting 1–2 mm neatly beside the intended machine seam line so the machine never locks the basting thread down.',
      },
      {
        problem: 'Contrast **Even Tacking**, **Uneven Tacking**, and **Tailor’s Tacking** cleanly by usage.',
        steps: [
          '1. Even Tacking (~1 cm equal top/under): Strong hold for curves, fitted armholes, and zippers undergoing try-on tension.',
          '2. Uneven Tacking (long top dash, tiny bottom pick): Fast flat joining along straight skirt side seams.',
          '3. Tailor’s Tacking (loose clipped thread loops): Transfers identical dart marks simultaneously onto two pinned symmetrical cut fabric pieces!',
        ],
        answer: 'Even holds curves/fit firmly; Uneven speeds long straight seams; Tailor’s Tacking marks symmetrical pattern points onto paired pieces.',
      },
    ],
    keyPoints: [
      'Match needle type & thread length (~45 cm max) cleanly to fabric thickness and use a protective metal thimble.',
      'Temporary stitches (Even, Uneven, Diagonal Tacking, Tailor’s Tacks) anchor layers for fitting without leaving bulky knots.',
      'Place machine lines 1–2 mm beside tacking threads so temporary stitches pull cleanly out afterward.',
      'Backstitch is the strongest permanent hand seam; Slip Hemming hides garment hems nearly invisibly.',
      'Anchor permanent hand seams discreetly with 2–3 tiny overlapping backstitches instead of big lumps.',
    ],
    topicSummary:
      'Disciplined sewing-kit organization paired with mastery of temporary basting, tough permanent backstitching, invisible hemming, and decorative stitches elevates every tailored garment.',
    practiceQuestions: [
      { question: 'Why should a sewing thread cut for handwork generally stay around 45 cm (fingertip-to-elbow) rather than a full metre?', answer: 'Longer threads twist, knot, fray, and pull unevenly across dozens of pulls, wasting time untangling snags.', explanation: '45 cm glides smoothly.' },
      { question: 'Identify the strongest permanent hand sewing stitch and explain why it resists pulling apart.', answer: 'Backstitch—overlapping backward stitches create a continuous unbroken double thread ridge mirroring machine lockstitch strength.', explanation: 'Ideal for hand repairs.' },
      { question: 'Differentiate between Even Tacking and Tailor’s Tacking.', answer: 'Even Tacking joins two fabric layers snugly with equal 1 cm stitches for fitting; Tailor’s Tacking creates loose snipped thread tufts strictly to transfer dart/notch markings simultaneously onto paired cloth pieces.', explanation: 'Basting vs marking.' },
      { question: 'How do you anchor the start and finish of a delicate satin hem WITHOUT leaving a visible lumpy knot?', answer: 'Make 2–3 tiny overlapping backstitches cleanly tucked inside the fold margin.', explanation: 'Smooth flat finish.' },
      { question: 'Which temporary stitch stops slippery outer silk and smooth lining layers from shifting diagonally out of alignment?', answer: 'Diagonal Basting (slanted flat grip stitches holding wide layers evenly).', explanation: 'Tailoring flat control.' },
      { question: 'Compare "Sharps" needles with "Crewel" needles.', answer: 'Sharps have small round eyes & medium shafts for general garment sewing; Crewel needles feature long wide eyes easily threaded with multi-strand embroidery floss.', explanation: 'Right needle matches thread.' },
    ],
  },
  {
    id: 'sss-clothing-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'Second Term',
    order: 10,
    title: 'Commercial vs Drafted Patterns',
    summary: 'Understanding Standardized Commercial Paper Patterns (Envelopes, Yardage Charts, Universal Symbols: Grainline, Place-on-Fold, Notches, Cutting vs Stitch Lines) vs Custom Pattern Drafting & Freehand Adaptation.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Think of dressmaking patterns as **architectural blueprints for fabric**! Whether pulling clean tissue sheets straight out of a **Commercial Pattern Envelope** (McCall’s/Burda/Vogue) or drawing custom geometric curves cleanly onto brown kraft paper (**Drafted Block Patterns**) from your client’s personal tape measurements, reading pattern **symbols** fluently prevents sleeves from getting cut upside down or skirts sewn back-to-front!',
    definitions: [
      { term: 'Commercial Pattern', meaning: 'Ready-made multi-size paper tissue pattern package bought in craft stores—containing multi-view design drawings, body-measurement sizing tables, cutting layouts, and sewing instructions.' },
      { term: 'Drafted Block / Sloper', meaning: 'Custom basic card-paper template (Bodice, Skirt, Sleeve, Trouser) constructed mathematically from an INDIVIDUAL person’s exact body measurements—serving as master foundation for unlimited custom styles!' },
      { term: 'Pattern Symbols (Grainline & Place-on-Fold)', meaning: 'Universal graphic icons: long double-ended arrow (**Grainline** = align parallel to Selvedge!); bracketed double-bent arrow pointing to straight edge (**Place on Fold** = NEVER cut that fold edge!).' },
      { term: 'Notches & Circles/Squares', meaning: 'Diamond or triangle edge ticks (**Notches** — Single = Front, Double = Back!) ensuring sleeves and princess seams align smoothly step-by-step without bunching!' },
      { term: 'Cutting Line vs Seam/Stitch Line', meaning: 'Outer solid scissor line (often already includes 1.5 cm Seam Allowance on commercial patterns!) vs inner dashed Stitch Line—always verify whether drafted blocks already include seam allowance BEFORE cutting!' },
    ],
    formulas: [
      { label: 'Commercial Sizing Selection Smart Check', expression: 'Blouse / Dress Fit = Choose Size Closest to BUST!  |  Skirt / Trouser Fit = Choose Size Closest to FULL HIP!', notes: 'Wait: Narrowing a slightly wide waist is trivial compared to fighting tight sleeve armholes or bursting bust darts!' },
      { label: 'Critical Drafted vs Commercial Difference', expression: 'Commercial Pattern  =  Ready-Made Seam Allowances INCLUDED!   vs   Raw Drafted Sloper  =  NET Ease (Add 1.5 cm Seams Yourself!)', notes: 'Forgetting to add seam allowances onto raw drafted blocks shrinks finished clothes by 3+ cm all around!' },
    ],
    sections: [
      {
        heading: 'Decoding Commercial Pattern Envelopes & Universal Pattern Symbols',
        paragraphs: [
          'Never skip the **Back of a Commercial Pattern Envelope**! It reveals five vital secrets BEFORE you buy fabric: **1. Suggested Fabrics** (e.g., *crisp cotton poplin* vs *"stretchy knits only"*—cutting a knit pattern out of stiff Ankara won’t even slide over your head!); **2. Exact Yardage Matrix** matching your size & cloth width (90 cm vs 115 cm vs 150 cm wide!); **3. Required Notions** (exact zip cm, buttons, interfacing); **4. Finished Garment Measurements**; and **5. Front/Back View Sketches**.',
          'Once unpacked, press wrinkled tissue dry-cool, select your exact cut line, and obey EVERY printed symbol strictly: **Double-headed Grainline Arrow** MUST stay measured equidistantly from the fabric **Selvedge**; **Bracketed Fold Symbol** hugs folded fabric cleanly so an unbroken seamless bodice front unfolds in ONE piece; **Single Front vs Double Back Notches** match front/back sleeve armholes effortlessly!',
        ],
      },
      {
        heading: 'Drafted Blocks vs Commercial Patterns vs Freehand Cutting',
        paragraphs: [
          'Why do Nigerian tailors prize **Drafted Block Patterns** alongside **Commercial Patterns**? Standard store envelopes match average proportions—yet real human beings have sloped shoulders, fuller busts, longer torsos, or asymmetrical hips! Custom **Drafting** builds personalized cardboard blocks (Front/Back Bodice, Basic Skirt, One-Piece Sleeve) mathematically from exact body numbers, then lets creative designers slash, flare, gather, or shift darts endlessly (**Flat Pattern Manipulation**)!',
          'Contrast both cleanly with casual **Freehand Cutting** directly on chalked fabric: while fast for experienced artisans sewing loose kaftans, freehand mistakes ruin expensive yardage irreparably—whereas tested paper patterns save cloth cleanly and produce consistent repeatable client sizes every single time.',
        ],
      },
    ],
    typesList: [
      { name: 'Commercial Tissue Patterns', description: 'Standardized pre-tested patterns with full instructions, seam margins & lay plans.', example: 'Multi-size pleated shirt-dress envelope.' },
      { name: 'Custom Drafted Blocks (Slopers)', description: 'Zero-seam-allowance foundational card shapes drafted to individual measurements.', example: 'Bespoke fitted Ankara bodice block.' },
      { name: 'Adapted / Manipulated Styles', description: 'Adding pleats, A-line flare, raised yokes, or puffy sleeves cleanly onto basic drafted slopers.', example: 'Slashing a straight skirt block open evenly for a 6-panel flared gown.' },
    ],
    characteristics: [
      'Pattern envelope yardage tables adjust automatically for narrower 115 cm African prints vs wider 150 cm suiting.',
      'Single edge notches ALWAYS signify Garment Front; Double notches ALWAYS signify Garment Back!',
      'Extension/Shorten parallel twin lines across patterns let tall/petite sewists resize length cleanly WITHOUT distorting hemlines.',
      'Drafted basic slopers intentionally omit seam allowances so pattern-makers manipulate darts smoothly before final margin addition.',
    ],
    advantages: [
      'Commercial patterns empower beginners immediately with clear illustrated step-by-step layouts & zero drafting math.',
      'Drafted blocks guarantee exact tailored fit on unique individual body shapes unmatched by generic S/M/L tags.',
      'Re-usable stiff kraft paper patterns let bespoke workshops replicate winning client styles fast.',
    ],
    disadvantages: [
      'Commercial envelopes rarely mirror unique cultural proportions without careful chest/torso alteration.',
      'Tissue paper tears effortlessly if handled clumsily without backing or careful ironing.',
      'Drafting from scratch takes mathematical accuracy, L-squares, French curves, and solid practice.',
    ],
    table: {
      title: 'Commercial Patterns vs Custom Drafted Patterns Comparison',
      headers: ['Dimension', 'Commercial Pattern', 'Custom Drafted Block Pattern'],
      rows: [
        ['Sizing Basis', 'Standard factory measurement charts (S/M/L or 8–20)', 'Tailored 100% to specific person’s exact body readings'],
        ['Seam Allowances', 'Already INCLUDED cleanly (usually 1.5 cm)', 'Usually OMITTED on block—must be added before cutting!'],
        ['Instructions Included', 'Full illustrated layout & step guide inside', 'Requires personal/trained sewing knowledge'],
        ['Cost & Upkeep', 'Recurring purchase per new style; delicate tissue', 'Low-cost durable kraft/manila reused endlessly for new styles!'],
        ['Universal Symbols', 'Grainline arrow, Fold bracket, Notches, Dots', 'Same symbols drawn cleanly by pattern maker'],
      ],
    },
    diagram: {
      title: 'Essential Paper Pattern Symbols Dictionary',
      ascii:
        '   ┌──────────────  PLACE ON FOLD  (Do NOT cut along this straight fold!)\n' +
        '   ◀────────────▶  GRAINLINE       (Measure parallel & equal to Selvedge!)\n' +
        '   ▲  /  ▲▲        NOTCHES         (Single = Front; Double = Back alignment)\n' +
        '   ───═══───       LENGTHEN / SHORTEN LINE (Fold or slash straight here!)',
      description: 'Four non-negotiable graphic instructions preventing upside-down panels and uneven hems.',
    },
    workedExamples: [
      {
        problem: 'Folake’s measurements fit Commercial Size **12** across her Waist/Hips, yet fit Size **14** across her Bust/Shoulders! Should she buy Size 12 or Size 14—and why?',
        steps: [
          '1. For upper-body dresses/blouses, shoulders, neckline, and bust curves are vastly harder to enlarge cleanly after cutting than simply taking in two straight waist/hip side seams!',
          '2. Therefore select Size **14** (matching Bust) or trace neatly between multi-size lines **14 at Bust tapering down smoothly to 12 at Waist/Hips**!',
        ],
        answer: 'Select Size 14 to fit Bust/Shoulders properly (or blend Size 14 bust neatly down to Size 12 waist/hip on multi-size sheets).',
      },
      {
        problem: 'Explain the dangerous consequence of laying the **"Place on Fold"** edge of a shirt-front pattern cleanly along an open *cut* edge rather than a *folded* fabric edge!',
        steps: [
          '1. Place-on-Fold lines carry ZERO center seam allowance because cloth is meant to open symmetrically double-wide!',
          '2. Cutting down a Place-on-Fold edge splits the shirt front straight down the middle with zero material left to install buttons cleanly!',
        ],
        answer: 'Cutting along a Place-on-Fold edge leaves two split narrow halves missing center seam/closure allowances entirely.',
      },
    ],
    keyPoints: [
      'Commercial patterns use standardized size tables, tissue sheets, fabric guides, and clear step-by-step instructions.',
      'Custom Drafted Blocks tailor basic slopers precisely to individual measurements for flawless bespoke fit and easy design manipulation.',
      'Obey universal symbols strictly: Grainline parallel to Selvedge, Place-on-Fold uncut, Single/Double notches matching Front/Back.',
      'Buy dress/blouse commercial sizes by Bust measurement and skirts/trousers by Hip measurement.',
      'Always confirm whether seam allowances are already included (Commercial) or need adding (Raw Drafted Block) BEFORE cutting cloth!',
    ],
    topicSummary:
      'Mastering both commercial paper pattern interpretation and custom block drafting ensures precise grain alignment, smooth matched seams, and repeatable professional garment fit.',
    practiceQuestions: [
      { question: 'Name four crucial pieces of planning information found on the BACK of a commercial pattern envelope.', answer: 'Fabric suggestions, yardage chart by width & size, required notions (zips/buttons), and body/finished garment measurements.', explanation: 'Read before buying cloth!' },
      { question: 'Distinguish between Commercial Paper Patterns and Custom Drafted Blocks.', answer: 'Commercial patterns follow factory standard sizes and include seam allowances & step instructions; Drafted Blocks use exact individual measurements and add design ease/seams purposefully.', explanation: 'Ready-made vs bespoke.' },
      { question: 'Identify the meaning of: (a) Bracketed bent arrows touching a straight edge; (b) Double diamond notch.', answer: '(a) Place-on-Fold line (keep cloth folded uncut); (b) Double Notch aligning Garment Back pieces cleanly.', explanation: 'Standard pattern language.' },
      { question: 'What happens if a dressmaker cuts straight down the line marked "Lengthen or Shorten Here" improperly versus folding a clean horizontal tuck?', answer: 'Folding a uniform horizontal tuck (or spreading smoothly) adjusts skirt/sleeve length evenly WITHOUT ruining delicate curved hemlines or waist darts!', explanation: 'Preserves bottom shape.' },
      { question: 'Why should dresses and jackets be sized primarily to match Bust/Chest rather than Waist?', answer: 'Altering bust darts and narrow armholes is structurally awkward compared to cleanly taking in straight waist side seams.', explanation: 'Upper-frame anchor rule.' },
      { question: 'State one critical thing sewists MUST double-check on a student-drafted pattern sloper before pinning onto real fabric.', answer: 'Verify clearly whether 1.5 cm Seam Allowances and Hem Allowances have been drafted outward cleanly around the net sewing lines!', explanation: 'Avoids undersized cuts.' },
    ],
  },
  {
    id: 'sss-clothing-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'Second Term',
    order: 11,
    title: 'Fabric Layout, Cutting & Transfer Marks',
    summary: 'Pre-Shrinking Cloth & Aligning Twisted Grains; Handling One-Way Naps, Checks & Plaids; Optimal Zero-Waste Pattern Layout & Pinning Angles; Crisp Cutting Technique & Marking Transfers (Tracing Wheel, Chalk, Tailor’s Tacks).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Measure twice, lay thoughtfully, **CUT ONCE!** A hurried scissor snip can wreck six yards of expensive Aso-Oke or printed Ankara before the sewing machine ever turns on! Before pinning a single pattern sheet, smart tailors straighten crooked ends by **Pulling a Crosswise Thread**, check for **One-Way Directional Prints or Velvet Pile**, anchor every **Grainline Arrow strictly straight**, and transfer darts cleanly onto BOTH cut pieces simultaneously!',
    definitions: [
      { term: 'Straightening Grain (Truing Up)', meaning: 'Pulling one single crosswise Weft thread gently across uneven cut fabric ends to reveal the exact 90° grain path, trimming neatly, then gently pulling diagonally across off-grain corners until Selvedges meet flat!' },
      { term: 'With-Nap / One-Way Layout', meaning: 'Mandatory pattern layout placing ALL pattern tops pointing the EXACT SAME DIRECTION—vital for brushed velvet/corduroy pile, unidirectional Ankara motifs (upside-down birds/faces!), and sleek sheen!' },
      { term: 'Pinning Perpendicular vs Parallel', meaning: 'Pinning cleanly perpendicular/diagonal inside corners along smooth edges (NEVER overhanging pins sticking past cut lines where shears hit pins!).' },
      { term: 'Notch Cutting Rule (Outward!)', meaning: 'Cutting matching pattern notches cleanly **OUTWARD** as tiny triangles into waste margin—NEVER slashing inward notches deep into seam allowances where they fray holes!' },
      { term: 'Carbon Tracing Wheel & Tailor’s Tacks', meaning: 'Two premier transfer tools copying darts, pleats, and pocket marks cleanly onto fabric wrong sides immediately before removing paper patterns.' },
    ],
    formulas: [
      { label: 'Pre-Cut Fabric Preparation Sequence', expression: 'Pre-Shrink / Wash Check ─▶ Straighten Ends (Pull Thread) ─▶ Pull Off-Grain Diagonally Flat ─▶ Press Smooth ─▶ Fold Right Sides IN!', notes: 'Wait: Folding **Right Sides IN** lets tailor’s chalk and carbon marks stay discreetly on the **WRONG SIDE**!' },
      { label: 'Grainline Precision Tolerance Rule', expression: 'Distance (Arrow Top ◀─▶ Selvedge)  ==  EXACT Distance (Arrow Tail ◀─▶ Selvedge)!  (Check Both Ends With Ruler!)', notes: 'Being off by even 1.5 cm twists finished trouser seams right around your shin!' },
    ],
    sections: [
      {
        heading: 'Prepping Grain, Naps, Plaids & Zero-Waste Layout Planning',
        paragraphs: [
          'Bolt fabrics wound round cardboard rolls often arrive mildly skewed off-grain! Always pre-wash/steam-shrink crisp cottons first so shirts never shrink after sewing, snip the raw edge slightly, pull one crosswise Weft thread gently across width, and trim cleanly along that plucked groove. Next, fold fabric smoothly **Right Sides Together (RST)** with both **Selvedges aligned**: if wrinkled corners curl unevenly, stretch gently diagonally opposite until cloth settles flat without tucks!',
          'Watch carefully for **"Nap" or Directional Prints**: stroke corduroy or velvet up vs down—one direction gleams darker/richer, the other feels rough and pale! Likewise, check Ankara prints containing upright trees, drums, or portraits: NEVER reverse sleeves upside-down to squeeze yardage ("Crosswise/Two-way save"), or one sleeve’s birds will fly upside down! Always use a **With-Nap Layout** keeping ALL pattern tops facing one consistent head-end! On bold **Checks & Plaids**, lay single-layer open and match horizontal/vertical stripes symmetrically across side seams!',
        ],
      },
      {
        heading: 'Pinning, Crisp Scissor Cutting & Transferring Construction Marks',
        paragraphs: [
          'Lay ALL large patterns down FIRST alongside **Fold Edges** before slotting small cuffs, pockets, and collar stands into tight gaps—never start cutting piece #1 before verifying EVERY piece fits on your cloth! Pin grainlines securely first using a ruler equal to Selvedge, then anchor perimeter points smoothly with flat hands keeping fabric **resting dead flat on the table** (NEVER lift cloth high in mid-air while cutting, or top and bottom layers shift crooked!). Use long confident **Dressmaker Shear** strokes, cutting **Notches OUTWARD** gently rather than inward V-cuts!',
          'BEFORE pulling a single pattern pin out, transfer EVERY interior dart, pleat, buttonhole line, and pocket dot cleanly onto **wrong sides**: slide **waxed dressmaker’s carbon paper** face-down between layers under cardboard table guards and roll a serrated **Tracing Wheel** smoothly on sturdy crisp cottons, OR stitch loose **Tailor’s Tacks** through fragile sheers, lace, and dark wool so zero waxy stains mar fine fabrics!',
        ],
      },
    ],
    typesList: [
      { name: 'Lengthwise Centre Fold & Double Fold', description: 'Classic symmetrical layout folding selvedges neatly in to meet down the middle or edge.', example: 'Bodice fronts & flared skirts needing two folded sections.' },
      { name: 'With-Nap Single-Direction Layout', description: 'Head-to-toe unidirectional layout preserving velvet pile shading and upright Ankara print orientation.', example: 'Velvet wrappers & patterned portrait Ankara dresses.' },
      { name: 'Marking Transfer Toolkit', description: 'Chalk pencils (fast outer lines), Tracing Wheel + Carbon (firm opaque cottons), Tailor’s Tacks (delicate lace/silks).', example: 'Double-loop Tailor’s Tacks marking invisible chest darts.' },
    ],
    characteristics: [
      'Cutting strictly with Right Sides Together produces mirrored Left & Right garment halves automatically AND hides construction chalk marks inside.',
      'Placing large pieces first avoids frantic late realizations that two yards ran 15 cm short for sleeves.',
      'Lifting fabric with left hand off the cutting table shifts layers unevenly; rest flat and hold gently behind shears.',
      'Notches trimmed OUTWARD into seam allowance preserve maximum stitch-line integrity.',
    ],
    advantages: [
      'Accurate grain alignment yields smooth balanced hems hanging evenly around ankles.',
      'Pre-planning ALL pieces flat before first scissor cut eliminates tragic fabric shortages.',
      'Immediate wrong-side marking before unpinning guarantees razor-sharp dart symmetry.',
    ],
    disadvantages: [
      'Cutting inward notch slashes too deep straight through a narrow 1.5 cm margin destroys seam safety!',
      'Using bright dark carbon paper onto sheer white organza shows ugly permanent oily shadow lines from outside.',
      'Cutting with dull blunt paper scissors chews fuzzy jagged edges that fray wildly.',
    ],
    table: {
      title: 'Choosing Safe Layout & Marking Methods by Fabric Type',
      headers: ['Fabric Scenario', 'Mandatory Layout Rule', 'Best Safe Marking Transfer Tool'],
      rows: [
        ['Standard Plain Cotton / Ankara (All-over print)', 'Lengthwise fold, RST, align grain arrows strictly', 'Tailor’s chalk or Tracing Wheel + mild colour carbon'],
        ['Corduroy / Velvet / Satin / Directional Print', 'Strict ONE-WAY (With-Nap) layout—never flip upside down!', 'Tailor’s Tacks or gentle chalk/pins on wrong side'],
        ['Plaid / Bold Tartan Checks', 'Single-layer open cut matching horizontal & vertical stripes!', 'Careful pin/baste & matching chalk ticks'],
        ['Delicate Sheer Silk / Lace / Organza', 'Pin cleanly inside seam margins on flat tissue backing paper', 'Tailor’s Tacks strictly (NO oily carbon/wax!)'],
      ],
    },
    diagram: {
      title: 'Outward Notch Cutting vs Dangerous Inward Slash',
      ascii:
        '   RIGHT (Outward Triangle):  ────/\\────   (Seam integrity 100% intact!)\n' +
        '   WRONG (Deep Inward V):     ────\\/────   (Weakens seam & causes frayed holes!)',
      description: 'Always point scissors gently outward into margin when trimming matching notches.',
    },
    workedExamples: [
      {
        problem: 'Amara cut her velvet bridesmaid dress smoothly front and back—one piece angled North and the back bodice squeezed upside-down South to fit inside tight cloth! Once sewn together in bright sunlight, the front looked deep rich ruby while the back looked washed-out shiny pink! Why?',
        steps: [
          '1. Velvet has directional raised vertical brushed threads (**Pile / Nap**) that absorb light differently depending on stroke direction!',
          '2. Flipping the back bodice upside down reversed the pile angle 180°, causing dramatic mismatched light reflection between identical dye-lot pieces!',
        ],
        answer: 'Velvet pile/nap reflects light oppositely when inverted; napped, satin, and one-way prints MUST always use a strict single-direction With-Nap layout.',
      },
      {
        problem: 'Explain the exact danger of rolling dark blue dressmaker’s carbon paper + tracing wheel heavily across thin white silk chiffon.',
        steps: [
          '1. Waxed dressmaker carbon leaves semi-permanent pigmented marks visible straight through semi-transparent chiffon—and hard metal tracing wheel teeth can snag delicate silk filaments!',
          '2. Switch cleanly to light thread **Tailor’s Tacks** leaving zero pigment residue or snags.',
        ],
        answer: 'Waxy carbon shows permanently through sheers and serrated wheels snag silk; use soft contrasting cotton Tailor’s Tacks instead.',
      },
    ],
    keyPoints: [
      'Pre-shrink washable cottons, straighten crooked ends by pulling a Weft thread, and press cloth smoothly flat BEFORE cutting.',
      'Check every Grainline Arrow at BOTH ends cleanly against Selvedge with a ruler.',
      'Use strict single-direction **With-Nap layouts** for velvet, corduroy, shiny satin, and directional motifs; cut bold plaids single-layer to match stripes.',
      'Lay ALL paper pieces flat cleanly before making a single cut, keep fabric flat on the table, and cut notches OUTWARD.',
      'Transfer darts, dots, and seam lines onto wrong sides BEFORE removing pattern pins (Tracing Wheel for opaque cottons; Tailor’s Tacks for delicate sheers).',
    ],
    topicSummary:
      'Disciplined grain truing, directional nap/plaid respect, flat table cutting, outward notch trimming, and clean mark transfer transform bolts of fabric into exact mirrored garment pieces ready for seamless stitching.',
    practiceQuestions: [
      { question: 'Explain the practical method for finding the true crosswise grain ("Truing Up") on unevenly torn bolt cloth.', answer: 'Snip slightly near an edge, gently pull out ONE continuous crosswise weft thread across width, and trim cleanly along that revealed channel.', explanation: 'Guarantees square 90° cuts.' },
      { question: 'Why should fabric normally be folded "Right Sides Together" before chalking and pinning standard opaque cotton patterns?', answer: 'Produces mirrored Left and Right garment pieces simultaneously while hiding chalk/carbon marks cleanly on the interior wrong sides.', explanation: 'Saves time & keeps fronts spotless.' },
      { question: 'Name three types of fabrics requiring a strict One-Way ("With-Nap") pattern layout.', answer: 'Velvet/corduroy (brushed pile), directional one-way prints (upright houses/animals/text), and high-lustre Satins.', explanation: 'Prevents two-tone shading mismatches.' },
      { question: 'Why should sewists NEVER cut V-shaped notches *inward* toward the garment seam line?', answer: 'Cutting inward slashes eats away protective seam allowance, causing weak seams that fray open easily after washing.', explanation: 'Always snip outward triangular peaks.' },
      { question: 'When should a seamstress choose Tailor’s Tacks instead of Carbon Paper + Tracing Wheel?', answer: 'On delicate, sheer, embossed, woollen, or pale silky fabrics where waxy carbon marks would bleed through or serrated metal wheels snag threads.', explanation: 'Soft removable thread marks.' },
      { question: 'Why is arranging ALL pattern pieces across the cloth BEFORE cutting piece #1 so important?', answer: 'Verifies total yardage is sufficient and allows optimal nesting of small collars/cuffs into gaps, preventing stranded half-cut garments.', explanation: 'Zero-waste foresight.' },
    ],
  },
  {
    id: 'sss-clothing-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'Second Term',
    order: 12,
    title: 'Permanent & Temporary Stitches',
    summary: 'Deep Mastery of Machine vs Hand Permanent Joining Stitches (Lockstitch, Zig-Zag, Overlock Serging, Backstitch), Controlling Elastic/Gather Basting, Stay-Stitching Neck Curves & Pressing Seams Flat as You Sew.',
    readMinutes: 16,
    notes: [],
    introduction:
      'What turns homemade craft outfits into boutique-ready crisp tailored clothes? Two subtle **Construction Stitch Habits** professionals never skip: placing invisible protective **Stay-Stitching** inside delicate curved necklines BEFORE curves stretch out of shape, and **Pressing Every Seam Open** flat immediately before crossing another stitch line! Discover how machine and hand permanent stitches team smoothly together.',
    definitions: [
      { term: 'Stay-Stitching', meaning: 'Single row of regular permanent machine stitches run slightly inside seam allowance (e.g., 1.2 cm from raw edge) right after cutting—strictly directional on bias curves (shoulder-to-centre neck!) to stop necklines and armholes from stretching wide!' },
      { term: 'Understitching', meaning: 'Line of machine stitches securing seam allowances invisibly onto the **Facing** ONLY (~2 mm from fold)—forcing necklines and collars to roll neatly inward cleanly without peeking outward!' },
      { term: 'Machine Ease-Basting & Gathering', meaning: 'Lengthening machine stitch length (4.0–5.0 mm) WITHOUT backtacking at ends so pulling the bobbin thread cleanly slides cloth into graceful even ruffles or gently eased sleeve caps!' },
      { term: 'Lockstitch Backtacking / Reverse Stitch', meaning: 'Securing start and end of permanent machine seams cleanly by reversing 3–4 stitches right atop the line so threads never unravel in wash!' },
      { term: 'Serging / Overlock Stitch', meaning: 'Specialized multi-thread edge machine stitching seam trimming and loop-overcasting simultaneously in ONE clean pass—ideal for stretch knits and commercial interior finish!' },
    ],
    formulas: [
      { label: 'Directional Stay-Stitching Rule ("With Grain Downhill!")', expression: 'Shoulder to Neck Base (Out ──▶ In)   |   Shoulder Tip Down into Armhole Base (Top ──▶ Bottom!)', notes: 'Stitching against the bias pulls cloth open wider; stitching WITH the grain locks sleek curve curves permanently!' },
      { label: 'Professional "Press-As-You-Sew" Discipline', expression: 'Stitch Seam ─▶ Finger Press / Iron Flat ─▶ Press Seam Open (or to Side) ─▶ THEN Cross Next Perpendicular Seam!', notes: 'Never cross an unpressed puffy seam—it permanently traps bulky crooked creases!' },
    ],
    sections: [
      {
        heading: 'Preventing Stretched Curves: Stay-Stitching, Understitching & Topstitching',
        paragraphs: [
          'Remember how **45° True Bias** stretches freely? Rounded necklines, curved waistlines, and curved armholes slice straight across bias weaves—stretching wide and sloppy within 5 minutes of handling! Immediately after unpinning fresh cut pieces, run crisp **Stay-Stitching** (regular 2.5 mm stitch, 3 mm inside the actual 1.5 cm seam line) moving strictly downhill from shoulder toward center front/back—freezing curves at exact millimeter dimension!',
          'Next, meet the secret behind expensive crisp collars: **Understitching**! After joining a neckline facing cleanly and trimming seam layers slightly (**Grading**), press BOTH seam margins toward the Facing, and stitch cleanly through Facing + Seam Margins ONLY—never catching outside garment cloth! Instantly, the facing snaps obediently inside like magic!',
        ],
      },
      {
        heading: 'Machine Control, Gathering Threads & Pressing Discipline',
        paragraphs: [
          'Control machine speed smoothly across stitch jobs: use **short tight stitches (1.5–2.0 mm)** to turn tight collar corners cleanly (leave needle **DOWN inside corner point**, lift Presser Foot, pivot fabric 90°, lower foot & resume—razor-sharp collar points every time!); use **standard 2.5 mm** for woven side seams; and crank **4.5–5.0 mm** for **Double-Row Gathering**!',
          'Pro gathering hack: ALWAYS run **TWO parallel gathering rows** inside the seam margin (pulling BOTH **Bobbin** threads simultaneously while holding top threads!). Two parallel rows distribute puffed sleeve caps and gathered waist skirts into gorgeous even accordion folds without awkward snapping! Finally, obey **Press-as-You-Sew**: iron every dart toward center/downward and every side seam crisp flat BEFORE intersecting waistbands or hems!',
        ],
      },
    ],
    typesList: [
      { name: 'Structural Stabilizing Stitches', description: 'Directional Stay-Stitching, Understitching, and Shoulder Taping preventing bias sag.', example: 'Stay-stitching curved scoop necklines immediately after cutting.' },
      { name: 'Temporary Machine Control Stitches', description: 'Long 4.5 mm machine basting, double-row gathering threads, ease-stitching sleeve caps.', example: 'Pulling paired bobbin threads to gather gathered peplum flares evenly.' },
      { name: 'Visible Functional Topstitching', description: 'Bold 3.0–3.5 mm edge stitching along denim pockets, collar rims, and placket edges reinforcing strength and style.', example: 'Contrast gold thread topstitching along denim jeans pockets.' },
    ],
    characteristics: [
      'Stay-stitching runs INSIDE seam allowance (around 1.2 cm from raw edge) so it stays hidden harmlessly outside the 1.5 cm final seam.',
      'Machine gathering NEVER backtacks ends—pulling BOBBIN threads slides freely because upper tension holds slight friction.',
      'Pivoting corners strictly with Needle LEFT DOWN keeps exact stitch alignment unbroken.',
      'Understitching lies strictly on the hidden inner Facing side, forcing crisp hidden roll edge.',
    ],
    advantages: [
      'Stay-stitching prevents gaping ugly drooping necklines completely.',
      'Understitching stops annoying blouse facings from popping out cleanly around collars.',
      'Double-row bobbin gathering slashes skirt/sleeve puffing frustration cleanly without snapped threads.',
    ],
    disadvantages: [
      'Skipping directional stay-stitching on stretchy loose weaves stretches necklines 3+ cm wider before assembly even begins!',
      'Using thick standard pressing flat irons WITHOUT grading/understitching turns curved neck edges thick and wavy.',
      'Tugging top threads during machine gathering snags tight loops awkwardly compared to sliding bobbin threads.',
    ],
    table: {
      title: 'Precision Machine & Construction Stitch Reference Chart',
      headers: ['Stitch Technique', 'Stitch Length / Setup', 'Where Placed', 'Core Tailoring Benefit'],
      rows: [
        ['Standard Construction Seam', '2.5 mm + 3-stitch reverse backtack', 'On 1.5 cm Seam Line', 'Strong, smooth woven garment joins'],
        ['Tight Curve / Corner Reinforcement', '1.5–2.0 mm short stitch', 'V-neck tips / collar points', 'Stops unravelling when clipping close to corner!'],
        ['Directional Stay-Stitching', '2.5 mm (single cloth layer!)', '1.2 cm from raw curve edge', 'Locks bias neck/armhole curves from stretching'],
        ['Understitching', '2.5 mm through Facing + Margins', '2 mm along Facing edge', 'Holds inner facing flatly tucked out of sight'],
        ['Double Gathering Basting', '4.5–5.0 mm (ZERO backtack!)', 'Twin lines (1.0 & 1.3 cm)', 'Smooth even ruffles via pulled bobbin threads'],
        ['Bold Decorative Topstitch', '3.0–3.5 mm crisp neat line', 'Right side along jeans/collars', 'Crisp sports edge + extra seam strength'],
      ],
    },
    diagram: {
      title: 'Understitching Magic Inside a Neckline Facing',
      ascii:
        '   [ GARMENT OUTSIDE ] ──(Clean Smooth Fold!)──▶ [ Hidden Seam Margins + FACING ]\n' +
        '                                                          ▲\n' +
        '                                            Understitch (2mm here) pulls facing INSIDE!',
      description: 'Stitching Facing + Margins together keeps facings neatly tucked inward invisibly.',
    },
    workedExamples: [
      {
        problem: 'Whenever Kemi sews rounded scoop necklines, the collar facing keeps rolling awkwardly outward onto the bright Ankara outside even after heavy steaming! Which missing permanent stitch fixes this immediately?',
        steps: [
          '1. Identify missing step: **Understitching** (plus trimming/clipping curved seam allowance cleanly!).',
          '2. Action: Clip small wedges around curved margin carefully, press ALL margins toward the **Facing**, and stitch 2 mm inside Facing + Seam Allowances ONLY. Facing rolls cleanly inside effortlessly!',
        ],
        answer: 'Grade/clip curved margin, press toward Facing, and apply **Understitching** strictly onto the Facing layer.',
      },
      {
        problem: 'Compare adjusting a machine for **Reinforcing a sharp V-neck point** versus **Preparing a gathered waist ruffle**.',
        steps: [
          '1. Sharp V-Neck Corner: Shorten stitch length to **1.5–2.0 mm** for 3 cm around the bottom V-point (pivot cleanly with needle DOWN) so clipping right near the corner leaves stitches intact without opening!',
          '2. Gathered Waist Ruffle: Lengthen stitch to **4.5–5.0 mm**, leave long 10 cm tails WITHOUT backtacking, sew two parallel lines inside margin, and draw BOTH **bobbin** threads evenly.',
        ],
        answer: 'V-neck uses tight 1.5–2.0 mm reinforcement stitches; Gathering uses long 4.5–5.0 mm un-locked parallel basting pulling bobbin threads.',
      },
    ],
    keyPoints: [
      'Apply directional Stay-Stitching (with grain) immediately after cutting necklines, armholes, and curved hips.',
      'Understitching joins Facing + Seam Margins invisibly so necklines and cuffs never roll awkwardly outward.',
      'Pivot sharp collar and pocket corners strictly with the machine Needle DOWN inside the turn point.',
      'Sew double parallel long-basting lines (4.5 mm, no backtack) and pull Bobbin threads smoothly for uniform gathers.',
      'Follow the golden rule of Press-As-You-Sew: press every seam flat BEFORE intersecting it with another seam!',
    ],
    topicSummary:
      'Mastering precision structural stitches—stay-stitching, understitching, pivoting corners, double-row gathering, and press-as-you-sew habits—bridges amateur craft and crisp tailored excellence.',
    practiceQuestions: [
      { question: 'Define "Stay-Stitching" and explain why it must be sewn directionally around necklines.', answer: 'A permanent single stitch line sewn ~3 mm inside raw bias edges before assembly; sewn downhill with the grain to prevent curved edges from stretching out of shape.', explanation: 'Protects bias curves.' },
      { question: 'State the purpose and exact layer placement of "Understitching".', answer: 'Secures pressed seam allowances cleanly onto the inner Facing ~2 mm from the seam fold so facings roll discreetly inward and stay hidden.', explanation: 'Crisp neckline secret.' },
      { question: 'Which thread (Upper Spool or Lower Bobbin) should be pulled gently when drawing up machine gathers, and why?', answer: 'Pull the Lower Bobbin thread(s)—upper tension grips lightly around straight upper paths while loose bobbin loops glide cleanly without snapping!', explanation: 'Two parallel rows give neat ruffles.' },
      { question: 'How do you sew a crisp square pocket corner cleanly on a sewing machine without jagged curved turns?', answer: 'Stitch straight to corner turn point, stop with Needle LEFT DOWN cleanly inside fabric, lift Presser Foot, pivot cloth 90°, drop foot, and stitch straight ahead.', explanation: 'Clean pivot maneuver.' },
      { question: 'Explain the tailoring rule "Press As You Sew".', answer: 'Iron every dart and seam cleanly flat right after stitching it—BEFORE crossing it with perpendicular collars, waistbands, or side hems.', explanation: 'Prevents permanently baked wrinkles.' },
      { question: 'Why should tight 1.5 mm machine stitches replace standard 2.5 mm stitches specifically at sharp V-neck tips?', answer: 'Tight stitches resist splitting open when sharp seam-allowance V-cuts snip close to the corner point for flat turning.', explanation: 'Extra tip durability.' },
    ],
  },
  {
    id: 'sss-clothing-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'Second Term',
    order: 13,
    title: 'Seams & Neatening Raw Edges',
    summary: 'Choosing & Constructing Core Garment Seams (Plain Open Seam, French Seam, Run-and-Fell / Flat-Felled Seam, Overlaid Seam) and Selecting Edge-Neatening Finishes (Zig-Zag, Pinked, Overlocked, Bound, Folded-Edge).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Think seams are just straight lines gluing fabric pieces together? Hold a delicate chiffon blouse up to the light versus rugged blue jeans! Transparent chiffon demands a clean enclosed **French Seam** hiding every raw fuzz neatly inside, while heavy denim school shorts demand rugged double-stitched **Run-and-Fell Flat Seams** surviving rough playground tumbles! Selecting the right **Seam & Edge Finish** determines whether a garment outlasts five years or unravels in wash #2!',
    definitions: [
      { term: 'Plain (Open) Seam', meaning: 'Universal foundational seam joining two pieces Right Sides Together along 1.5 cm line, pressed cleanly OPEN flat—requiring an edge-neatening finish on fraying fabrics!' },
      { term: 'French Seam (Self-Enclosed)', meaning: 'Elegant double-stitch enclosed seam hiding ALL raw edges cleanly inside a neat narrow tunnel—sewn FIRST **Wrong Sides Together (0.6 cm)**, trimmed close, folded **Right Sides Together**, and stitched again **0.9 cm**—zero visible raw threads inside! Ideal for sheer chiffons, organza & baby dresses!' },
      { term: 'Run-and-Fell (Flat-Felled) Seam', meaning: 'Super-strong durable enclosed seam where one margin trims short, the wider margin folds smoothly flat over it, and a visible twin topstitch anchors flat—classic rugged denim jeans & boys’ school shirts!' },
      { term: 'Overlaid (Lapped) Seam', meaning: 'Decorative top-stitched join folding one edge under and laying it cleanly atop another flat—ideal for curved chest yokes, pleats, and contrasting patchwork!' },
      { term: 'Seam Neatening (Edge Finishing)', meaning: 'Protecting exposed plain-seam raw edges from unravelling in wash via **Pinked Edges**, **Edge-Stitched Turned-Under Hem**, **Machine Zig-Zag / Overlock**, **Hand Overcasting**, or **Bias Binding (Hong Kong finish)**!' },
    ],
    formulas: [
      { label: 'French Seam Magic Width Arithmetic (Total 1.5 cm Margin!)', expression: 'Step 1 (WST): Sew 0.6 cm ─▶ Trim to 0.3 cm ─▶ Flip RST & Press Sharp ─▶ Step 2 (RST): Sew 0.9 cm!  (0.6 + 0.9 = 1.5 cm!)', notes: 'Wait: Verify trimmed 0.3 cm fuzz NEVER pokes through onto the clean garment right side!' },
      { label: 'Choosing Right Seam by Fabric Thickness', expression: 'Sheer / Silk / Baby Cloth = FRENCH Seam  |  Rugged Denim / Khaki = RUN-AND-FELL  |  Medium Cotton / Wool = PLAIN Open Seam + Neatening!', notes: 'Never sew a thick bulky French Seam on heavy corduroy/denim—it creates rock-hard ridges chafing skin!' },
    ],
    sections: [
      {
        heading: 'Constructing Four Classic Garment Seams Step by Step',
        paragraphs: [
          'Start with the **Plain Seam**: align **Right Sides Together (RST)**, stitch smoothly along the 1.5 cm line, press closed first to meld threads, then press **OPEN cleanly flat**! Look closely before finishing: on non-bulk medium cotton skirts or tailored trousers, Plain Seam lies flatter and alters size effortlessly.',
          'When raw threads look unsightly through transparent silk organza or fray horribly on soft baby clothes, switch to the graceful **French Seam**: flip our usual start upside-down—pin **WRONG SIDES TOGETHER (WST)** first, stitch narrow **0.6 cm** seam, trim margin neatly down to **0.3 cm** (zero loose whiskers!), flip cleanly **Right Sides Together**, press knife-sharp right along the seam ridge, and stitch **0.9 cm** down completely encasing every raw edge inside a sleek spotless tube! Meanwhile, for heavy work shirts and jeans, execute a **Run-and-Fell (Flat-Felled) Seam**: sew flat, trim *one* margin narrow (0.4 cm), tuck the wider 1.5 cm margin neatly underneath around it flat to the garment, and topstitch cleanly along the tucked lip—producing bulletproof comfort with zero scratchy inner edges!',
        ],
      },
      {
        heading: 'Six Reliable Edge-Neatening Finishes Against Fraying',
        paragraphs: [
          'Plain Open Seams left completely raw on loose-woven Ankara or linen unravel into tangled rope clouds inside washing machines! Seal every raw edge neatly matching cloth weight: **1. Edge-Turned & Stitched** (fold 3 mm under smoothly on each open wing and stitch cleanly—zero extra tools needed on crisp light cottons!); **2. Machine Zig-Zag or Overlock Serging** (fast, flat, stretch-friendly—perfect on knits and medium wool/cottons!); **3. Pinking Shears + Edge Stay-Line** (crisp zig-zag cut strictly for ultra-firm low-fray cottons/taffetas—never loose linens!); **4. Hand Overcasting / Blanket Stitch** (neat manual slanted loops where machines lack zig-zag); and **5. Bound / Hong Kong Bias Finish** (encasing heavy unlined jacket margins cleanly inside delicate satin bias tape for couture beauty!).',
        ],
      },
    ],
    typesList: [
      { name: 'Plain & Overlaid Seams', description: 'Flat versatile Plain Open Seam (medium garments) & topstitched Overlaid Seam (curved yokes/borders).', example: 'Tailored trousers & pleated blouse chest yokes.' },
      { name: 'Self-Enclosed (French & Flat-Felled)', description: 'Zero exposed raw edges: dainty French Seam (sheers/lingerie) vs tough Flat-Felled Run-and-Fell (denim/shirts).', example: 'Sheer chiffon scarf dresses vs rugged jeans inseams.' },
      { name: 'Edge Neatening Methods', description: 'Zig-zag, Serged Overlock, Turned-and-Stitched, Pinked, Hand Overcast, Hong Kong Bias Bound.', example: 'Turning & stitching crisp cotton Ankara side margins cleanly.' },
    ],
    characteristics: [
      'A neat seam shows completely even 1.5 cm tension, flat non-puckered hang, and zero loose inner threads.',
      'French Seams begin **Wrong Sides Together (WST)** first—opposite of nearly every other seam!',
      'Curved seams (armholes, princess seams, necklines) are trimmed narrow ("Graded") and **clipped/notched** smoothly rather than leaving bulky thick seams inside.',
      'Always press seams **before** sewing across hems or waistbands.',
    ],
    advantages: [
      'French Seams look pristine both inside and outside—zero itchy scratchy edges on newborn baby gowns!',
      'Run-and-Fell Seams resist heavy ripping pressure along school trousers, bags, and work uniforms.',
      'Plain Open Seams allow fast size let-outs or take-ins seamlessly as teenagers grow taller.',
    ],
    disadvantages: [
      'Trying to sew a French Seam onto thick stiff denim/tweed leaves a bulky rigid rope!',
      'Pinking Shears alone fail quickly on loose-woven linens and rayons unless combined with a straight edge stay-stitch.',
      'Leaving Plain Open Seams completely un-neatened guarantees shredded fraying within two launderings.',
    ],
    table: {
      title: 'Seam Selection & Edge Neatening Decision Matrix',
      headers: ['Garment / Fabric', 'Best Seam Choice', 'Key Step / First Side Facing', 'Why Ideal Here?'],
      rows: [
        ['Sheer Chiffon / Organza / Baby Silk', 'French Seam', 'Start WRONG Sides Together (0.6 cm) -> flip RST (0.9 cm)', 'Completely hides fuzzy raw threads cleanly inside translucent cloth!'],
        ['Denim Jeans / Boys’ Khaki Shorts', 'Run-and-Fell (Flat-Felled)', 'Stitch, trim 1 side narrow, fold other flat & topstitch', 'Ultra-tough flat zero-fray comfort seam!'],
        ['Curved Bodice Yoke / Skirt Panel', 'Overlaid (Lapped) Seam', 'Turn top piece under, lap squarely over lower line & topstitch', 'Follows crisp pointed/scalloped curves cleanly!'],
        ['Standard Ankara Dress / Trousers', 'Plain Open Seam + Neatening', 'Stitch RST 1.5 cm, press open flat, zig-zag or turn-stitch edges', 'Lies super flat; easy future size alteration!'],
        ['Heavy Unlined Jacket Wool', 'Plain Open + Bound Hong Kong / Overlock', 'Bind exposed inner margins with slick silky bias strip', 'Luxury non-bulky protection!'],
      ],
    },
    diagram: {
      title: 'Step-by-Step French Seam Cross-Section',
      ascii:
        '   Step 1 (WST):  Wrong Sides Touch ─▶ Sew 0.6 cm ─▶ Trim Raw Edge to 0.3 cm\n' +
        '   Step 2 (Flip): Fold Right Sides Together (Crease Right on Seam Ridge!)\n' +
        '   Step 3 (RST):  Sew 0.9 cm ─▶ Raw Edges 100% LOCKED INSIDE! (Zero Fray!)',
      description: 'Total margin consumed equals exact 1.5 cm while enclosing delicate threads completely.',
    },
    workedExamples: [
      {
        problem: 'A student sewed a **French Seam** onto her sheer white chiffon graduation top—yet after flipping it right side out, tiny hairy white whiskers still poked visibly out along the outer seam! What critical Step-1 mistake did she make?',
        steps: [
          '1. She skipped trimming the Step-1 seam allowance closely down to ~0.3 cm (or forgot to crease the Step-2 fold crisply right along the stitching ridge!).',
          '2. Because trimmed allowance exceeded the 0.9 cm enclosing width (or rolled softly short), whiskers got trapped poking out onto the public side!',
        ],
        answer: 'She failed to trim the Step-1 allowance close to ~0.3 cm and press the fold sharply before stitching the final 0.9 cm enclosing pass.',
      },
      {
        problem: 'Explain why a tailor selects a **Plain Open Seam (overlocked/turned)** for a teenage boy’s tailored trousers rather than a **Run-and-Fell Flat Seam** down the outer leg.',
        steps: [
          '1. Plain Open Seams leave generous neat 1.5–2 cm allowances tucked cleanly inside so tight waist/hip seams can easily be **let out** as teenagers grow!',
          '2. Flat-felled seams trim excess margin tightly away and lock two topstitches permanently down, making size expansion nearly impossible.',
        ],
        answer: 'Plain Open Seams preserve alterable seam margins cleanly for growing teenagers while lying crisp flat under tailored wool/cotton.',
      },
    ],
    keyPoints: [
      'Choose seams strictly matching fabric weight and wear stress: Plain Open (medium/alterable), French (sheer/baby clothes), Run-and-Fell (heavy durable), Overlaid (curved decorative yokes).',
      'French Seams begin WRONG Sides Together (0.6 cm), trim close to 0.3 cm, fold Right Sides Together, and enclose cleanly at 0.9 cm.',
      'Flat-Felled / Run-and-Fell seams lock edges securely with visible twin topstitching ideal for work uniforms and denim.',
      'ALWAYS neaten exposed Plain Seam margins (Zig-zag, Overlock, Turned-under Stitch, Binding, or Pinking + stay-line) to stop wash fraying.',
      'Grade/trim bulky curved margins and clip concave curves cleanly before pressing flat.',
    ],
    topicSummary:
      'Selecting fabric-matched seams and clean edge-neatening finishes prevents wash-day unravelling, adds structural toughness, and produces polished interiors worthy of fine boutique garments.',
    practiceQuestions: [
      { question: 'Trace the exact two-pass side orientation (WST vs RST) used to build a flawless French Seam.', answer: 'First sew Wrong Sides Together (0.6 cm) & trim close to 0.3 cm; then press flat Right Sides Together and sew 0.9 cm to lock edges neatly inside.', explanation: '0.6 + 0.9 = 1.5 cm total.' },
      { question: 'Why is a French Seam unsuitable for sewing heavy denim jeans or thick corduroy jackets?', answer: 'Four folded thick layers trapped inside a tunnel create stiff bulky ridges that chafe skin and break sewing needles.', explanation: 'Use Run-and-Fell on heavy cloth.' },
      { question: 'Describe how a Run-and-Fell (Flat-Felled) seam achieves extraordinary toughness.', answer: 'One seam margin is trimmed short while the opposite margin folds flat over it and is double-stitched directly down onto the garment surface.', explanation: 'Zero raw inside fuzz + twin stitch grip.' },
      { question: 'List three clean ways to neaten raw edges on a Plain Open Seam when your machine has straight-stitch ONLY (no zig-zag/serger).', answer: 'Turn each raw margin 3 mm under and stitch neatly along the fold; use Pinking Shears + edge stay-line; hand-work Overcasting/Blanket loops; or bind with bias tape.', explanation: 'Zero special foot needed.' },
      { question: 'Which seam works best for attaching a sharp curved chest yoke cleanly atop a pleated blouse front?', answer: 'An Overlaid (Lapped) Seam—turning the yoke margin cleanly under and topstitching smoothly atop the bodice line.', explanation: 'Follows curves precisely.' },
      { question: 'What happens if curved concave armhole margins are NOT clipped gently before turning right-side out?', answer: 'Tight outer curve threads pull awkwardly taut, creating wrinkly puckered dimples along the finished armhole!', explanation: 'Clip up to 2 mm before stitch line.' },
    ],
  },
  {
    id: 'sss-clothing-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'Second Term',
    order: 14,
    title: 'Darts, Pleats, Gathers & Tucks',
    summary: 'Controlling Fullness to Sculpt Flat Two-Dimensional Cloth onto 3D Human Curves: Plain/Double-Pointed Darts, Knife/Box/Inverted Pleats, Even Gathers & Shirring, and Decorative Pin/Shell Tucks.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Cloth rolls off the bolt completely **flat as cardboard**—yet human shoulders, busts, waists, and hips are gracefully **3-Dimensional curves**! How do tailors sculpt flat fabric smoothly around a fitted bodice waist or give wide school skirts swishing swing room? By mastering the four architectural **Fullness Controls**: tapering **Darts**, crisp folded **Pleats**, soft undulating **Gathers**, and slender stitched **Tucks**!',
    definitions: [
      { term: 'Dart', meaning: 'Tapering triangular tuck stitched cleanly on the **WRONG SIDE** from a wide open base down cleanly to a vanishing zero-point (**Dart Tip**)—turning flat cloth seamlessly over curved bust, shoulder, elbow, and hip contours!' },
      { term: 'Pleats (Knife, Box, Inverted)', meaning: 'Crisp measured fabric folds pinned or pressed sharply into waistbands (**Knife Pleats** all face ONE direction; **Box Pleats** face AWAY symmetrically; **Inverted Pleats** fold TOWARD each other hiding excess beneath!).' },
      { term: 'Gathers & Shirring', meaning: 'Pulling soft fullness cleanly along double-basting threads (or elastic **Shirring** bobbins) to squeeze wide skirts/sleeves smoothly onto compact waistbands or cuffs.' },
      { term: 'Tucks (Pin, Wide, Dart-Tuck)', meaning: 'Uniform narrow folds stitched completely flat on the **RIGHT SIDE** (decorative parallel stripes on blouse yokes!) or released halfway (**Dart-Tuck**) for gentle waist comfort.' },
      { term: 'Pressing Direction of Darts', meaning: 'Universal pressing law: press **Vertical Waist/Skirt Darts INWARD toward Centre Front/Back**; press **Horizontal Bust/Elbow Darts DOWNWARD** toward hems cleanly over a curved Tailor’s Ham!' },
    ],
    formulas: [
      { label: 'Razor-Smooth Dart Tip Sewing Rule (No "Bubble Tip"!)', expression: 'Stitch Wide Base ──▶ Taper Gradually ──▶ Last 2–3 Stitches Parallel Right OFF Fold Edge! (Tie Thread Tails—NEVER Backtack Point!)', notes: 'Backtacking at the sharp bust tip creates ugly pointy bubbles right on the chest!' },
      { label: 'Fullness Calculation Guidelines', expression: 'Gathered Skirt Width  ≈  2× to 2.5× Waist Size   |   Full Knife-Pleated Skirt Width  ≈  3× Waist Size!', notes: 'Under-estimating 3× pleat width forces pleats to split wide open awkwardly whenever wearers walk!' },
    ],
    sections: [
      {
        heading: 'Sculpting Curves with Darts (Single & Double-Pointed)',
        paragraphs: [
          'Think of a **Dart** as a small triangle folded cleanly out of cloth so excess waist width disappears while fullest bust/hip volume remains intact! Remember one golden rule: **bust darts ALWAYS stop 2–3 cm SHORT of the exact chest nipple apex**—never aiming dead-sharp onto the peak! Fold Wrong Sides Out matching both dart legs accurately with pins, stitch cleanly from the **WIDE base** narrowing gradually right onto the **folded edge**, and step **2–3 final tiny stitches right along the crease edge** before tying soft square thread tails (zero bulky backtack lumps!).',
          'Want sleek hourglass fit down a sheath gown without a bulky waist seam? Sew **Double-Pointed Contour Darts** tapering from narrow center waist outward in BOTH directions toward bust above and hips below—clipping tiny careful snips right at the waist bend ONLY if cloth pulls tight! Always press darts softly over a rounded **Tailor’s Ham** (vertical darts INWARD toward center; horizontal bust darts DOWNWARD so shadows fall cleanly smoothly!).',
        ],
      },
      {
        heading: 'Architectural Fold & Soft Volume: Pleats, Gathers & Tucks',
        paragraphs: [
          'School uniforms and tailored skirts show off **Pleats** beautifully: **Knife Pleats** march cleanly round in one crisp clockwise direction; **Box Pleats** fold outer edges symmetrically *away* from center creating wide clean flat panels (popular centre-back shirt movement pleats!); **Inverted Pleats** fold twin creases sharply *toward* a middle line creating smooth straight elegance that expands effortlessly with every walking step!',
          'Contrast crisp structured pleats against soft feminine **Gathers** (requiring 2×–2.5× base width, distributed evenly quarter-by-quarter around waistbands so clumps never bunch on one hip!) and dainty **Pin Tucks**—crisp 2–3 mm decorative folds stitched straight down **Right Sides Out** across formal christening dresses and tailored guayabera shirts!',
        ],
      },
    ],
    typesList: [
      { name: 'Darts (Bust, Waist, Elbow, Double-Pointed)', description: 'Stitched inside (Wrong Side) tapering to vanishing zero tips over curved body zones.', example: 'Waist darts shaping a fitted Ankara pencil skirt.' },
      { name: 'Pleats (Knife, Box, Inverted, Accordion)', description: 'Folded fullness consuming 3× width; stitched down briefly at upper hips or free-hanging.', example: 'Box/Knife pleated girls’ school pinafore skirt.' },
      { name: 'Gathers & Decorative Tucks', description: 'Drawn soft gathers (2–2.5× cloth) & narrow Right-Side stitched Pin/Shell Tucks.', example: 'Gathered puff sleeves & pin-tucked baby frock yokes.' },
    ],
    characteristics: [
      'Darts taper cleanly off fold edges with hand-tied tails—NEVER machine-reversed at delicate tips.',
      'Box Pleats and Inverted Pleats are structural mirror opposites (folded out vs folded in toward centre!).',
      'Always press Vertical Darts toward Center Front/Back and Horizontal Darts Downward.',
      'Gathers require firm crisp notches dividing fabric cleanly into Quarters (Front-Right, Front-Left, Back-Right, Back-Left) before stitching to waistbands.',
    ],
    advantages: [
      'Darts carve crisp bespoke silhouettes effortlessly out of flat un-stretchy woven cottons.',
      'Box and Inverted Pleats supply graceful concealed striding space inside straight tailored skirts.',
      'Pin Tucks add timeless low-cost textured elegance using zero extra lace or beads.',
    ],
    disadvantages: [
      'Backtacking straight across dart tips puckers ugly cone bumps ("Madonna points") right across chests!',
      'Insufficient pleat yardage (<2.5× waist) makes pleats gape awkwardly open across hips.',
      'Pinning gathers unevenly dumps dense messy bunches beside zippers while leaving fronts flat!',
    ],
    table: {
      title: 'Four Methods of Controlling Garment Fullness Compared',
      headers: ['Control Method', 'Side Stitched / Folded', 'Cloth Ratio Needed', 'Best Design / Fit Use'],
      rows: [
        ['Darts (Single / Contour)', 'WRONG Side (hidden)', 'Exact surplus wedge cm', 'Sculpting bust, waist, shoulder blades & hips cleanly'],
        ['Knife Pleats', 'Pressed directional folds', '~3× finished waist width', 'Uniform skirts & energetic full swinging fullness'],
        ['Box vs Inverted Pleat', 'Symmetrical Out vs In folds', '3× pleat underlay depth', 'Shirt back movement yoke (Box) / slim walking skirts (Inverted)'],
        ['Gathers / Ruffles', 'Double basting pulled tight', '2× to 2.5× finished band', 'Puff sleeves, tiered peasant skirts, soft waist fullness'],
        ['Pin / Wide Tucks', 'RIGHT Side (visible folds!)', '+2× tuck width per fold', 'Decorative bodice texture & kids’ growth-release cuffs!'],
      ],
    },
    diagram: {
      title: 'Dart Stitching Path & Mirror-Folded Box vs Inverted Pleats',
      ascii:
        '   DART:   [Wide Base] ═══════\\   <-- Sew Base to Tip; Last 2mm flush off Fold!\n' +
        '                               \\── (Tie Tails Softly — NO Backtack!)\n\n' +
        '   BOX PLEAT (Top View):       ┌──┐      ┌──┐   (Folds face OUTWARD!)\n' +
        '   INVERTED PLEAT (Top View):  └───▶ ◀───┘      (Folds MEET at Centre!)',
      description: 'Clean fold geometry determines both sleek smoothness and structural drape.',
    },
    workedExamples: [
      {
        problem: 'Tola wants to sew a crisp full **Knife-Pleated** school skirt for a student with a **70 cm** finished Waist circumference (plus 3 cm overlap/seam ease). Roughly how wide should her skirt fabric panel measure BEFORE pleating?',
        steps: [
          '1. Standard crisp full Knife Pleats fold cleanly edge-to-edge consuming **3× finished circumference** (Front + Underlay + Return!).',
          '2. Width = 3 × 70 cm = **210 cm** (+ ~6 cm seam/zipper margins = ~216 cm total width, i.e., ~2 standard 115 cm fabric widths joined smoothly!).',
        ],
        answer: 'Approximately 210–216 cm total skirt panel width (2 standard widths joined neatly) so pleats hang flat without gaping.',
      },
      {
        problem: 'Explain clearly why a tailor ALWAYS presses **Bust Darts DOWNWARD** and **Vertical Skirt Waist Darts INWARD toward the Center Line**!',
        steps: [
          '1. Pressing Horizontal Bust Darts **DOWNWARD** prevents little upward shelf ridges catching dust/shadows awkwardly across the front chest.',
          '2. Pressing Vertical Waist Darts **INWARD** toward Center Front/Back aligns bulk smoothly away from curved hips and sheds flattering vertical eye lines.',
        ],
        answer: 'Downward horizontal darts and inward vertical darts lie flattest against anatomy without trapping pockets, lint, or unflattering shadows.',
      },
    ],
    keyPoints: [
      'Darts turn flat woven cloth seamlessly over 3D curves (bust, waist, hip, elbow); ALWAYS sew from wide base toward vanishing tip and hand-tie tip tails.',
      'Press Vertical Darts INWARD toward Center Front/Back and Horizontal Darts DOWNWARD over a Tailor’s Ham.',
      'Pleats fold fullness crisply (~3× width): Knife (one direction), Box (folds outward), Inverted (folds meeting inward).',
      'Gathers need 2×–2.5× fabric anchored on twin basting rows divided carefully into Quarter sections before stitching.',
      'Tucks stitch uniform folds on the RIGHT side for neat tailored trim or baby growth-release seams.',
    ],
    topicSummary:
      'Darts, pleats, gathers, and tucks enable dressmakers to contour flat fabric gracefully over three-dimensional bodies while adding functional striding room and crisp texture.',
    practiceQuestions: [
      { question: 'Why should machine backtacking NEVER be stitched at the pointed tip of a Bust or Waist Dart?', answer: 'Reversing stitches at the sharp apex builds stiff thread tension that forces ugly cone puckers ("bubbles") onto the front fabric.', explanation: 'Step smoothly off fold and knot.' },
      { question: 'State the exact traditional pressing direction for: (a) Horizontal Bust Darts; (b) Vertical Skirt Waist Darts.', answer: '(a) Downward toward the hem; (b) Inward toward Center Front or Center Back.', explanation: 'Lies sleek & hides shadows.' },
      { question: 'Contrast a Box Pleat with an Inverted Pleat clearly.', answer: 'A Box Pleat folds two edges symmetrically AWAY from a raised flat center strip, while an Inverted Pleat folds both edges TOWARD each other meeting down the center line.', explanation: 'Reverse faces of the exact same fold!' },
      { question: 'Calculate ideal total fabric width for a **Gathered** skirt fitting a 65 cm waist at standard 2.5× fullness.', answer: '2.5 × 65 cm = 162.5 cm (+ ~3–4 cm seam allowances = ~166 cm total width).', explanation: 'Rich soft uniform gather.' },
      { question: 'Differentiate between a Dart and a Decorative Pin Tuck.', answer: 'A Dart is stitched tapering on the WRONG side solely for curved 3D structural shaping; a Pin Tuck is a tiny straight uniform fold stitched on the RIGHT side purely for surface texture/decoration.', explanation: 'Hidden shape vs visible design.' },
      { question: 'Why should double-row machine gathers be divided and pinned to Waistbands at matching Quarter points first?', answer: 'Locks fullness evenly across all four quadrants so heavy clumps do not crowd one side while leaving another sparse.', explanation: 'Balanced distribution.' },
    ],
  },
  {
    id: 'sss-clothing-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'Second Term',
    order: 15,
    title: 'Necklines, Collars, Facings & Sleeves',
    summary: 'Finishing Necklines Smoothly with Shaped Facings vs True Bias Binding; Constructing Flat, Rolled & Stand Collars (Interfacing + Grading + Clipping); Fitting Set-In, Raglan & Kimono Sleeves Without Puckers.',
    readMinutes: 17,
    notes: [],
    introduction:
      'People judge a shirt or dress within three seconds by two focal spotlights: **how smoothly the Neckline & Collar frame the face** and **how cleanly the Sleeves curve around the armhole without tight dimples!** Master three boutique finishing secrets—**Fusible Interfacing, Shaped Facings vs 45° Bias Strips, and Double-Row Sleeve-Cap Easing**—and every handmade top hangs like precision couture.',
    definitions: [
      { term: 'Shaped Facing vs Bias Facing/Binding', meaning: 'Shaped Facing = flat duplicate pattern ring matching the EXACT neck/armhole curve & grainline (ideal for V-necks & squares!); Bias Facing/Binding = stretchy 45° strip curving smoothly around simple oval/scoop edges.' },
      { term: 'Interfacing', meaning: 'Supporting inner layer (fusible iron-on or sew-in cotton/non-woven) pressed cleanly onto the underside of collars, cuffs, and facings to add crisp body and prevent limp sagging!' },
      { term: 'Grading & Notching/Clipping', meaning: 'Grading trims two enclosed seam allowances to STAGGERED widths (one 4 mm, one 7 mm) so edges taper silently flat; Clipping snips inward curves, Notching cuts tiny triangles out of outer curves!' },
      { term: 'Collar Types (Flat, Rolled, Standing/Mandarin)', meaning: 'Flat Collar (Peter Pan) lies calmly against chest; Rolled Collar (Shirt Collar) stands smoothly slightly up the back neck before folding down; Mandarin/Stand Collar stands cleanly upright without fold!' },
      { term: 'Sleeve Styles (Set-In, Raglan, Kimono)', meaning: 'Set-In Sleeve eases softly into a rounded armhole ring; Raglan cuts diagonally straight from neck collarbone to armpit for athletic swing; Kimono cuts sleeve & bodice continuously in ONE unbroken piece!' },
    ],
    formulas: [
      { label: 'Crisp Curved Edge Turn Formula (No Lumpy Borders!)', expression: 'Stitch Curve ─▶ Grade Layers (4mm / 7mm) ─▶ CLIP Inner Curves / NOTCH Outer Curves ─▶ Understitch Facing ─▶ Press Crisp!', notes: 'Wait: Skipping Grading creates ugly stepped ridges pressed right across shirt collars!' },
      { label: 'Set-In Sleeve Ease Magic Formula', expression: 'Sleeve Cap Circumference  =  Armhole Perimeter  +  2.5 to 4 cm EXTRA EASE!  (Ease Strictly Over Top Cap—ZERO Gathers!)', notes: 'Double-row ease-basting shrinks that extra 3 cm cleanly into a smooth rounded shoulder dome over a Tailor’s Ham!' },
    ],
    sections: [
      {
        heading: 'Mastering Necklines, Interfacing & Collars cleanly',
        paragraphs: [
          'Always match your neckline finish to its geometry! Sharp geometric **V-necks and Square necklines** demand **Shaped Facings** cut on the exact identical Warp/Weft grain as the dress—remembering to reinforce thin facings with lightweight **fusible interfacing**, trim corners cleanly diagonally, and stitch tight 1.5 mm tip stitches before flipping sharp corners! Smooth curved **Scoop or Round necklines** shine beautifully with either Shaped Facings OR stretchy narrow **45° Bias Binding** peeking delicately as a contrast trim.',
          'When assembling classic **Peter Pan** or **2-Piece Shirt Collars**, apply medium fusible interfacing strictly to the **Upper Collar** (never both halves on light cotton—double stiffness pops points rigid!), sew slightly longer seam sides leaving rounded tips trim and **notched** (removing tiny outer triangles so excess fabric doesn’t bunch inside!), turn right-side out gently using a rounded wooden point-turner (**never poke needle shears through thin corner cloth!**), roll seam bias fractionally underneath so stitch lines stay invisible on top, and press crisp!',
        ],
      },
      {
        heading: 'Sleeves That Move Naturally: Set-In, Raglan & Kimono',
        paragraphs: [
          'Know the three architectural sleeve families: **Set-In Sleeves** define classic fitted shirts and tailored blazers—check **Single Front vs Double Back Notches** before sewing! Notice the sleeve cap purposely cuts **~3 cm wider** than the shirt’s armhole opening: sew two ease-basting lines right between the Front and Back Notches over the curved crown, pin underarm seam smoothly first, match shoulder dot to shoulder seam, draw bobbin threads gently until cap fits **smoothly flat without tiny pinches or ruffles**, steam-shrink tiny ripples lightly over a rounded Sleeve Ham, then machine stitch **Sleeve Side Up** slowly checking smoothly!',
          'Need ultra-fast comfortable sportswear or flowing boubou dresses? Choose **Raglan Sleeves** (angled sporty diagonal seams running up to neck—zero tricky easing!) or **Kimono / Dolman Sleeves** cut straight onto the bodice in one flowing sweep (always add a diamond **Underarm Gusset** or deep curved armpit curve + stay-tape if fitted so lifting hands doesn’t rip the underarm seam!).',
        ],
      },
    ],
    typesList: [
      { name: 'Neck Finishes (Shaped Facing vs Bias Strip)', description: 'Exact-curve grain-matched Shaped Facings (V/Square/Armhole) vs narrow 45° Bias Trim (round curves).', example: 'V-neck Ankara blouse finished crisply with interfaced shaped facing.' },
      { name: 'Collar Architecture (Flat / Rolled / Stand)', description: 'Flat Peter Pan (lying flush), Rolled Shirt Collar (folded neck stand), Standing Mandarin/Nehru band.', example: 'Two-piece school uniform shirt collar with stand.' },
      { name: 'Three Master Sleeve Families', description: 'Set-In (tailored eased dome), Raglan (sporty collarbone diagonal), Kimono (one-piece flowing cut).', example: 'Fitted office shirt (Set-In) vs jersey sports tee (Raglan) vs breezy kaftan (Kimono).' },
    ],
    characteristics: [
      'Always **Clip** inward concave curves (necklines/armholes) and **Notch** outward convex curves (collar tips/sleeve caps)!',
      'Interfacing stiffens ONLY ONE collar/cuff layer (typically Upper Collar) for natural curved roll.',
      'Set-in sleeve ease distributes smoothly strictly across the TOP crown between front/back notches—leaving lower armpit curves flat!',
      'Pressing seams **Toward Sleeves** (for fitted structured shirts) or grading helps armhole caps look sculpted cleanly.',
    ],
    advantages: [
      'Grading and understitching transform bumpy beginner collars into razor-flat crisp finishes.',
      'Proper top-cap sleeve easing grants extra arm reach without sagging baggy armpit folds.',
      'Raglan and Kimono cuts speed beginner sewing projects cleanly while giving generous shoulder ease.',
    ],
    disadvantages: [
      'Applying thick heavy interfacing onto limp sheer rayon collars creates stiff cardboard flapping collars!',
      'Neglecting diagonal underarm stay-taping or clipping on tight Kimono sleeves tears armpits right when wearers reach high shelves!',
      'Easing sleeve caps unevenly pinches ugly pleats straight atop the shoulder seam!',
    ],
    table: {
      title: 'Neckline, Collar & Sleeve Construction Troubleshooting Guide',
      headers: ['Component', 'Recommended Construction Technique', 'Common Pitfall Avoided'],
      rows: [
        ['V-Neck / Square Neck', 'Interfaced Shaped Facing + tiny 1.5 mm corner pivot + clip tip', 'Gaping distorted corners or flipped facing peeking out'],
        ['Round Scoop Neck', 'Shaped Facing OR neat 45° True Bias Binding + understitching', 'Ruffled puckers from straight-grain bias attempts'],
        ['Peter Pan / Shirt Collar', 'Interface Upper Collar only, grade seam (4mm/7mm), notch curves', 'Thick rigid collar tips & lumpy ridges inside edges'],
        ['Set-In Tailored Sleeve', '2-row cap ease between Single Front/Double Back notches', 'Pinched shoulder pleats or tight pinching armholes'],
        ['Kimono One-Piece Sleeve', 'Generous curved armpit drop + stay-tape / diamond gusset', 'Torn underarms when raising hands upward!'],
      ],
    },
    diagram: {
      title: 'Clipping Concave Curves vs Notching Convex Collar Curves',
      ascii:
        '   CONCAVE (Neckline / Armhole):      \\  |  |  /  (CLIP slits inward -> fans smoothly open!)\n' +
        '   CONVEX (Collar Tip / Scallop):     ▲  ▲  ▲     (NOTCH wedges out -> folds flat zero bunch!)',
      description: 'Clips spread tight inside curves; Notches erase overlapping bulk inside outer rounded curves.',
    },
    workedExamples: [
      {
        problem: 'Distinguish cleanly between **Clipping** and **Notching** a curved seam allowance—and state which one belongs on a round Collar edge vs a rounded Neckline!',
        steps: [
          '1. **Clipping**: Making short perpendicular straight snips *almost* up to (stopping 2 mm short of!) the stitch line on **Inward Concave Curves** (Neckline, Waistband curve) so outer edge spreads wider smoothly when turned right-side out.',
          '2. **Notching**: Cutting tiny V-shaped wedges OUT of the margin on **Outward Convex Curves** (rounded Collar tips, pocket bottoms) so excess outer fabric vanishes instead of piling bulky pleats underneath when turned inward!',
        ],
        answer: 'Clip concave Necklines to expand smoothly; Notch convex Collar tips to remove overlapping bunching wedges.',
      },
      {
        problem: 'Why does a Set-In Sleeve pattern deliberately measure ~3 cm LONGER around its rounded top cap than the shirt’s armhole opening?',
        steps: [
          '1. Our human upper arm muscle sits rounded like a 3D shoulder dome—sewn flat 1:1 with zero ease, sleeves flatten stiffly pulling ugly diagonal drag creases across chest!',
          '2. That extra ~3 cm gets eased invisibly via double basting across the upper crown (between Front & Back Notches), shaping clean rounded 3D room over shoulder bones without gathers!',
        ],
        answer: 'Extra top-cap ease sculpts 3D rounded comfort room over the human shoulder joint cleanly without pinched pleats.',
      },
    ],
    keyPoints: [
      'Choose Shaped Facings for sharp V/Square necklines and stretchy 45° Bias strips or Shaped Facings for smooth round curves.',
      'Apply lightweight/medium Interfacing inside collars and facings cleanly; Grade thick layers to staggered widths so borders press flat.',
      'CLIP inward concave necklines/armholes; NOTCH outward convex collar tips.',
      'Identify Sleeve styles cleanly: Set-In (eased ~3 cm smoothly across top cap between notches), Raglan (sporty diagonal seam), Kimono (one-piece flowing cut).',
      'Always match Single Front & Double Back armhole notches before pinning or sewing sleeves!',
    ],
    topicSummary:
      'Cleanly interfaced, graded, and understitched necklines and collars paired with smoothly eased set-in, raglan, or kimono sleeves give tailored clothing flawless upper-body poise.',
    practiceQuestions: [
      { question: 'Differentiate between a Shaped Facing and a 45° Bias Facing.', answer: 'A Shaped Facing cuts identically to the garment’s curve & grain (best for V-necks/squares); a Bias Facing cuts stretchy 45° strips easing effortlessly around gentle curves.', explanation: 'Grain match vs curve flex.' },
      { question: 'Explain what "Grading" a collar seam allowance achieves and how it is done.', answer: 'Trimming enclosed seam margins to unequal staggered widths (e.g., 4 mm and 7 mm) eliminates thick abrupt ridges along folded collar rims.', explanation: 'Smooth flat step-down.' },
      { question: 'Why should an upward curved Collar tip be NOTCHED rather than merely clipped straight?', answer: 'When turned right-side out into a smaller inner ring, excess margin overlaps—cutting V-wedges removes bulk cleanly so rounded rims lie flat.', explanation: 'Convex curve rule.' },
      { question: 'How can you tell Front from Back instantly on an unmarked loose Set-In Sleeve pattern?', answer: 'Single Notch marks the **Front** (also slightly deeper scooped armhole curve); Double Notches mark the **Back**!', explanation: 'Universal notch standard.' },
      { question: 'Compare Set-In, Raglan, and Kimono sleeves in terms of seam location and movement ease.', answer: 'Set-In joins around shoulder armhole ring (tailored look); Raglan runs slanted seams from neck to armpit (sporty ease); Kimono extends uncut directly from bodice (breezy comfort, needs low curve/gusset).', explanation: '3 core sleeve silhouettes.' },
      { question: 'Why is fusible interfacing typically fused onto ONLY ONE half (Upper Layer) of a two-piece collar?', answer: 'Interfacing both layers doubles stiffness unnaturally and prevents crisp smooth downward roll around the neck curve.', explanation: 'Natural crispness.' },
    ],
  },
  {
    id: 'sss-clothing-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-clothing',
    term: 'Second Term',
    order: 16,
    title: 'Fasteners: Zips, Buttons & Press Studs',
    summary: 'Choosing & Installing Zippers (Centred, Lapped, Invisible), Calculating Buttonhole Width & Shank Allowances, Sewing Sew-Through vs Shank Buttons Properly, Plus Hooks/Eyes, Press Studs & Velcro Safely.',
    readMinutes: 17,
    notes: [],
    introduction:
      'What good is a razor-sharp fitted dress if a puckered zipper waves like a snake down the spine—or a shirt button pops off cleanly on day two because zero **Thread Shank** left room for the buttonhole thickness?! **Garment Fasteners** unite precision engineering with sleek final polish: matching **Centred, Lapped, or Invisible Zippers** cleanly alongside properly shanked **Buttons, Hooks & Eyes, and Press Studs**!',
    definitions: [
      { term: 'Lapped vs Centred vs Invisible Zipper', meaning: 'Centred = twin symmetrical fold lips meeting neatly over zip teeth; Lapped = one side folds cleanly hiding zip entirely underneath (trouser/skirt standard!); Invisible = teeth hide completely behind seam looking like plain closed stitches!' },
      { term: 'Buttonhole Length Formula', meaning: 'Exact safe cut opening calculated cleanly as **Button Diameter + Button Thickness** (typically +3 mm extra over diameter) so buttons glide in smoothly WITHOUT popping loose!' },
      { term: 'Thread Shank (Matchstick Trick!)', meaning: 'Intentional tiny ~2–3 mm wrapped thread stem formed beneath sew-through buttons by laying a toothpick/pin atop the button while sewing—giving overlapping buttonhole cloth space to sit cleanly flat!' },
      { term: 'Hooks & Eyes (Straight vs Round Loop)', meaning: 'Hidden metal fastener anchoring high-stress top edges of waistbands & zippers: Straight metal **Bar Eye** meets lapped flat waistbands; Round **Loop Eye** meets kissing slit edges!' },
      { term: 'Press Studs (Snaps) & Velcro', meaning: 'Ball-and-socket light snap fasteners sewn invisibly inside cuffs/plackets (no bulky outside buttons!), plus Nylon Hook-and-Loop **Velcro** ideal for kids’ shoes and adaptable wear.' },
    ],
    formulas: [
      { label: 'Universal Horizontal vs Vertical Buttonhole Placement Law', expression: 'Tight Waistbands / Cuffs / High-Stress Fronts = HORIZONTAL Buttonhole!  |  Loose Shirt Plackets = VERTICAL Buttonhole!', notes: 'Horizontal openings pull AGAINST stitched side ends—resisting embarrassing gaping gaps across busts & waists!' },
      { label: 'Exact Buttonhole Size & Overlap Extension Check', expression: 'Buttonhole Length  =  Button Diameter + Button Thickness (~ +3 mm)   |   Overlap Edge Margin ≥ Half Button Width + 1 cm!', notes: 'Never stitch buttons smack on raw hem edge—they’ll poke right past the placket!' },
    ],
    sections: [
      {
        heading: 'Clean Zipper Insertion Without Waves, Bulges or Jammed Feet',
        paragraphs: [
          'Always attach a specialized **Zipper Foot** (single-toed narrow metal foot sliding right beside raised teeth without riding sideways over teeth!). Prep wisely first: baste the entire seam CLOSED down the zipper opening with long 4.5 mm temporary stitches, press open dead flat, and **stay-baste zipper tape cleanly onto margins** BEFORE ever touching your final machine stitch—NEVER pull or stretch bias skirt cloth over stiff zipper tape while sewing, or you’ll create wavy buckled ripples!',
          'Choose style wisely: **Centred Zippers** suit sporty hoodies and straight cushion backs; **Lapped Zippers** tuck cleanly left-over-right under one neat flap ideal down tailored trouser flies and skirt sides; **Invisible Zippers** open seams flat BEFORE closing lower seam, flattening tiny rolled teeth gently with a cool dry tip so final dresses look 100% seamless!',
        ],
      },
      {
        heading: 'Buttons, Thread Shanks, Hooks/Eyes & Press Stud Precision',
        paragraphs: [
          'Observe how **Buttons** sit on clothing: flat 2-hole/4-hole **Sew-Through Buttons** sewn tightly flush straight down onto thick coats leave ZERO vertical breathing space—pinching overlapping cloth into ugly buckled lumps and ripping threads swiftly! Solve this like a master tailor: lay a clean **toothpick or thick metal pin across the top of the button**, stitch 6 crisp passes loosely over the pin, slip the pin out, lift the button gently, and wind thread firmly 4–5 times around the stem underneath (**Thread Shank**) before anchoring cleanly behind (**zero visible back knots!**)!',
          'Remember gender overlap customs cleanly too: classic **Women’s blouses lap Right-over-Left**, while **Men’s shirts lap Left-over-Right**; always place a discreet **Hook & Bar Eye** strictly *above* every trouser/skirt zipper so pulling zips up never splits waist teeth; and sew **Press Studs (Snaps)** carefully through inner facing layers ONLY using tiny neat **Buttonhole / Overcast** loops so stitches NEVER bleed onto the outside garment!',
        ],
      },
    ],
    typesList: [
      { name: 'Zippers (Centred, Lapped, Invisible, Open-End)', description: 'Closed-bottom dress/skirt zips vs separating Open-End jacket zips.', example: 'Invisible zip on formal evening gown; Heavy open-end zip on sports hoodie.' },
      { name: 'Buttons & Buttonholes (Machine vs Bound)', description: 'Sew-Through buttons (need thread shank!) vs Moulded Shank buttons; Horizontal vs Vertical openings.', example: 'Horizontal buttonhole anchoring high-tension coat waists.' },
      { name: 'Metal & Hook-Loop Closures', description: 'Hooks & Bars (waistbands), Press Studs/Snaps (light zero-strain plackets), Velcro strips.', example: 'Hidden press studs keeping blouse collars neat beside buttons.' },
    ],
    characteristics: [
      'Using a **Zipper Foot** aligns final stitch lines straight at exact ~2–6 mm closeness beside zip teeth.',
      'Opening zipper seams by basting CLOSED FIRST prevents crooked mismatched waist seams across back zippers!',
      'Buttonholes ALWAYS measure **Button Diameter + Thickness**, positioned at least half-button-width + 1 cm inward from edge.',
      'Press Studs (Ball half on overlap underside; Socket half on underlap topside!) work solely on light zero-pull closures.',
    ],
    advantages: [
      'Toothpick Thread Shanks double button security and keep overlapping plackets lying flat without tugging.',
      'Horizontal buttonholes on fitted chests & waistbands lock securely against outward pulling force.',
      'Basting zippers onto flat pressed seams beforehand virtually guarantees straight ripple-free finishes.',
    ],
    disadvantages: [
      'Sewing with a regular wide two-toe presser foot over bulging zipper teeth bends stitches into wavy hills and breaks needles!',
      'Cutting buttonholes strictly with wide pointed shears instead of placing a **stop-pin safely across the end** frequently slices right past bar-tacks!',
      'Washing exposed Velcro tapes unfastened allows hook teeth to snag and shred lacy socks inside the same wash bucket!',
    ],
    table: {
      title: 'Garment Fasteners Selection & Installation Guide',
      headers: ['Fastener', 'Best Garment Location', 'Critical Tailoring Rule', 'Avoid / Safety Note'],
      rows: [
        ['Centred Zipper', 'Back skirts, cushions, sporty sleeves', 'Baste seam shut -> press flat -> stitch equal sides', 'Do NOT stretch bias fabric while feeding!'],
        ['Lapped Zipper', 'Side skirts, trouser flies', 'One clean 1.2 cm fold hides teeth completely', 'Keep overlap clean & parallel'],
        ['Invisible Zipper', 'Formal gowns, fitted tops', 'Install BEFORE closing bottom seam; press coil lightly', 'Check special grooved invisible zip foot!'],
        ['Sew-Through Button', 'Shirts, blazers, coats', 'Always form 2–3 mm **Thread Shank** over toothpick', 'Never sew flat flush tight onto thick wool!'],
        ['Hook & Bar Eye', 'Top of skirt/trouser waistbands', 'Takes upward strain OFF top zipper teeth', 'Anchor securely onto interfaced waistband'],
        ['Press Studs (Snaps)', 'Cuffs, light bodice gaps, baby wear', 'Ball on upper underside; Socket on lower topside; stitch facing ONLY', 'Fails under heavy tight waist tension!'],
      ],
    },
    diagram: {
      title: 'Forming a Professional Thread Shank (Toothpick Method)',
      ascii:
        '      [ Toothpick / Matchstick on Top ]  <-- Gives 2–3mm slack!\n' +
        '      ┌───( O   O )───┐  <-- Button\n' +
        '          │ │ │ │        <-- Remove pick, lift button & WRAP STEM 5×!\n' +
        '      ═════════════════  <-- Garment Placket (Zero ugly puckering!)',
      description: 'Wrapped stem separates button cleanly from fabric to house thick buttonhole borders comfortably.',
    },
    workedExamples: [
      {
        problem: 'Calculate the exact **Buttonhole Length** required for a thick dome shirt button measuring **2.0 cm** in diameter and **0.4 cm** thick. Also state how to cut it cleanly without accidentally slicing the bar-tack end!',
        steps: [
          '1. Formula: Buttonhole Cut = Diameter (2.0 cm) + Thickness (0.4 cm) = **2.4 cm**.',
          '2. Safe Cutting Method: Push a strong straight **Pin squarely crosswise right in front of BOTH stitched end bar-tacks**, then push your Seam Ripper tip from outside-middle gently inward—the pin acts as a steel safety bumper stopping blades dead before cutting stitches!',
        ],
        answer: 'Length = 2.4 cm; insert crosswise safety pins inside both end bar-tacks before opening gently with a seam ripper.',
      },
      {
        problem: 'Why do bespoke tailors ALWAYS sew a sturdy **Hook & Bar Eye** strictly at the top edge of a fitted trouser/skirt waistband directly above the zipper?',
        steps: [
          '1. Zippers hold wonderfully vertically once locked down, yet pull awkwardly apart sideways at the top open mouth while trying to zip up!',
          '2. Latching the sturdy metal **Hook & Bar Eye** first holds the strained waistband together cleanly while you glide the zipper smoothly upward zero-stress!',
        ],
        answer: 'Hooks & Bars absorb sideways waist tension first, shielding top zipper teeth and sliders from splitting or snapping.',
      },
    ],
    keyPoints: [
      'Match zippers cleanly to style: Centred (even lips), Lapped (concealed trouser/skirt flap), Invisible (seamless formal gowns)—always installing via a Zipper Foot after basting closed flat.',
      'Calculate safe Buttonhole length as Button Diameter + Thickness, and place pins crosswise as bumpers before slicing open.',
      'Form a crisp **Thread Shank** on flat sew-through buttons using a toothpick/pin so overlapping buttonholes sit neatly flat.',
      'Use Horizontal buttonholes across high-pull chests/waists and Vertical ones down calm front plackets.',
      'Anchor top trouser/skirt openings with Hooks & Bars, sew Press Studs strictly through inner facing layers only, and fasten Velcro shut before washing.',
    ],
    topicSummary:
      'Selecting and precision-installing zippers, shanked buttons, buttonholes, hooks/eyes, and snaps equips garments with durable, tension-balanced, visually crisp closures.',
    practiceQuestions: [
      { question: 'Differentiate cleanly between a Lapped Zipper and an Invisible Zipper in final exterior appearance.', answer: 'A Lapped Zipper folds one neat topstitch flap concealing teeth from view, whereas an Invisible Zipper hides teeth cleanly beneath an un-topstitched seam mimicking a plain closed seam.', explanation: 'Trouser flap vs formal seamless.' },
      { question: 'Why is forming a "Thread Shank" essential when sewing flat 4-hole buttons onto medium or thick coats?', answer: 'Creates ~2–3 mm stem height between button underside and garment so thick buttonhole fabric rests cleanly underneath without bulging or ripping stitches.', explanation: 'Toothpick wrap method.' },
      { question: 'Calculate the proper buttonhole opening length for a flat button 1.8 cm wide and 0.2 cm thick.', answer: '1.8 cm + 0.2 cm = 2.0 cm opening.', explanation: 'Diameter + thickness.' },
      { question: 'Why should fitted waistbands and bust plackets strictly feature HORIZONTAL buttonholes rather than vertical ones?', answer: 'Horizontal strain pulls evenly against the strong stitched side bar-tack rather than gaping straight open mid-slot.', explanation: 'Stops embarrassing bust gaps.' },
      { question: 'How do you keep stitches attaching tiny metallic Press Studs completely hidden from the garment exterior?', answer: 'Pick up threads solely through the inner **Facing / Interfacing layer** without piercing down into outer fashion fabric!', explanation: 'Neat invisible inside finish.' },
      { question: 'State one critical washing precaution before laundering garments fitted with Velcro strips.', answer: 'Press Velcro strips firmly shut together so stiff hook teeth cannot grab and shred delicate lace or knits in the wash!', explanation: 'Prevents snag damage.' },
    ],
  },
];
