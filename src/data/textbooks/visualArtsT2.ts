import type { ExtraSubjectTopic } from '../../types';

export const VISUAL_ARTS_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-visual-arts-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'Second Term',
    order: 9,
    title: 'Color Theory & Painting',
    summary: 'Applying Colour Harmony in Finished Paintings, Wet-on-Wet vs Glazing vs Scumbling vs Dry Brush, Underpainting Values, Atmospheric Landscape Depth, and Studio Critiques.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Knowing colour wheels in notebooks is step one—bringing a vibrant Nigerian market square or serene coastal palm sunset alive onto canvas takes real brushwork control! Combining limited colour harmonies, value-checked underpaintings, luminous glazes, and expressive brushwork transforms flat paint blocks into living depth.',
    definitions: [
      { term: 'Underpainting (Grisaille / Monochrome)', meaning: 'Initial single-colour tonal sketch (e.g., burnt umber or cobalt grey) mapping light and shadow geometry cleanly BEFORE layering vivid colour!' },
      { term: 'Glazing vs Scumbling', meaning: 'GLAZING brushes thin transparent pigment over fully dry paint letting underlayers glow like stained glass; SCUMBLING drags broken opaque lighter paint dryly across dark texture!' },
      { term: 'Wet-on-Wet (Alla Prima)', meaning: 'Direct expressive painting applying fresh wet strokes straight into wet paint so colours fuse softly on canvas in one vibrant sitting.' },
      { term: 'Dry Brush & Sgraffito', meaning: 'DRY BRUSH whisks barely-loaded bristles across paper texture to mimic sparkling sun waves or dry grass; SGRAFFITO scratches sharp tree bark or hair lines through wet paint using a palette handle tip!' },
      { term: 'Simultaneous Contrast', meaning: 'Optical illusion where surrounding colours alter perception—making identical grey look warmer beside cold blue or dazzlingly brighter inside dark charcoal!' },
    ],
    formulas: [
      { label: 'Value Over Hue Golden Maxim', expression: 'Value (Light vs Dark) Does All the Work  |  Colour Gets All the Glory!', notes: 'Squint your eyes! If a black-and-white photo of your painting looks murky mid-grey everywhere, bright colours alone cannot save it!' },
      { label: 'Limited Palette Mastery (Zorn / Triad)', expression: 'Warm/Cool Red + Yellow + Blue + White = Crisp Unified Colour Harmony Without Mud!', notes: 'Four tubes prevent chaotic rainbow clashes far better than 24 wild pigments!' },
    ],
    sections: [
      {
        heading: 'Brushwork Techniques: From Smooth Glaze to Crisp Texture',
        paragraphs: [
          'Varying stroke energy separates skilled painters from timid colour-book fillers! Use soft mop washes for clear sky gradients; crisp flat chiselled edges to carve sunlit mud-brick walls; broken Dry Brush flickers to sparkle sunlit Lagos Lagoon ripples; thick sculpted Impasto dabs for sparkling market head-ties; and sharp handle-tip Sgraffito scratches to spark silver hair or banana-leaf veins.',
        ],
      },
      {
        heading: 'Using Limited Palettes & Squint-Tests for Unity',
        paragraphs: [
          'Notice how Nigerian masters like Ben Enwonwu and Kolade Oshinowo achieve glowing atmosphere effortlessly: they pick ONE dominant mood temperature (sun-baked ochre-amber OR rainy indigo-teal) covering 70% of canvas, drop crisp cool violet-browns into shadow creases (never muddy dead tube black!), and save tiny jewel spots of intense red or cadmium orange purely for the central market dancer or sun flare!',
        ],
      },
    ],
    typesList: [
      { name: 'Transparent Glazing (Luminous Depth)', description: 'Thin translucent layers glowing softly over bright dry undercoats.', example: 'Glazing golden yellow transparently over cool blue gives luminous emerald leaves!' },
      { name: 'Wet-on-Wet (Alla Prima) & Scumbling', description: 'Soft blended edges vs dusty light veil hovering over dry dark texture.', example: 'Scumbling thin pale dusty clouds softly across deep slate sky.' },
      { name: 'Palette Knife & Dry Brush Texture', description: 'Sculptural rich paint peaks & sparkling broken highlights.', example: 'Crisp sunlit palm bark and choppy coastal ocean foam.' },
    ],
    characteristics: [
      'Warm sunlit patches look brighter beside cool shadowed edges ("Simultaneous Contrast").',
      'Squinting through half-closed lashes strips colour away instantly to test true Light/Dark composition!',
      'Using 3–4 core tubes + White creates instant unified paintings.',
      'Soft blurred edges belong in shadows/backgrounds; razor-crisp edges belong at your central Focal Point!',
    ],
    advantages: [
      'Limited palettes save money while eliminating muddy beginner over-mixing.',
      'Value underpaintings fix compositional flaws early while paint stays cheap and fast.',
      'Layering Glazing + Impasto yields tactile gallery vibrancy impossible to print flatly.',
    ],
    disadvantages: [
      'Glazing over still-tacky acrylic or gouache smears muddy grey instantly.',
      'Over-mixing three dirty brushes in dirty water turns gorgeous skies grey.',
      'Uniform razor-sharp outlines everywhere flatten scenes into colouring-book cartoons.',
    ],
    table: {
      title: 'Five Expressive Brush & Knife Techniques',
      headers: ['Technique', 'How Executed', 'Best Visual Effect'],
      rows: [
        ['Wet-on-Wet', 'Brush fresh paint straight into damp paint', 'Soft clouds, glowing reflections, delicate skin tones'],
        ['Glazing', 'Transparent wash over 100% dry underlayer', 'Jewel-like luminous richness & glowing depth'],
        ['Scumbling', 'Thin light broken paint brushed lightly over dark dry layer', 'Misty haze, chalky stone texture, soft fog'],
        ['Dry Brush', 'Wipe excess paint off bristles, whisk fast', 'Water ripples, dry straw roofs, rough tree bark'],
        ['Sgraffito', 'Scratch fine lines into wet coat with stick/knife', 'Crisp grass stems, hair highlights, basket weaves'],
      ],
    },
    diagram: {
      title: 'Three-Value Landscape Depth Recipe',
      ascii:
        ' [BACKGROUND SKY/HILLS: Pale Light Values, Soft Edges, Cool Hues!]\n' +
        ' [MIDDLEGROUND TREES/ROOFS: Balanced Midtones, Moderate Detail]\n' +
        ' [FOREGROUND MARKET HERO: Bold High Contrast (Dark+Bright!), Crisp Sharp Edges!]',
      description: 'Contrast, saturation, and edge sharpness peak up close and dissolve gently with distance.',
    },
    workedExamples: [
      {
        problem: 'A student paints a noisy market scene using equal neon strength across background distant palm hills AND foreground head-scarf trader—leaving viewers dizzy wondering where to look first! Give 3 painterly fixes.',
        steps: [
          '1. Tone Down Background: Mute distant hills and roofs using softer cool greys/tints with hazy blended edges.',
          '2. Reserve Peak Contrast at Hero: Place sharpest dark shadows right next to cleanest vibrant warm colour ONLY on the main foreground market trader!',
          '3. Run a Squint Test (or convert photo to monochrome) verifying clean dark/mid/light separation!',
        ],
        answer: 'Soften/cool distant background, concentrate sharpest value & saturation contrast solely on foreground hero, and verify with a Squint Test.',
      },
      {
        problem: 'Explain the visual difference between Glazing and Scumbling when layering over a dry burnt-umber rock painting.',
        steps: [
          '1. Glazing lays a see-through transparent darker/bright stain smoothly over dry rock—glowing richly like tinted varnish.',
          '2. Scumbling lightly scrubs broken opaque lighter paint (chalky buff/grey) catching only raised grain peaks for dusty weathered stone texture!',
        ],
        answer: 'Glazing = smooth transparent stain letting light bounce back through; Scumbling = broken opaque lighter highlight skimming top texture.',
      },
    ],
    keyPoints: [
      'True Value structure (Light, Mid, Dark) outweighs bright colour tricks—verify continuously via Squint Tests.',
      'Underpainting locks solid tonal layout before expensive full-colour passages start.',
      'Glazing adds see-through luminous colour; Scumbling drags broken light grain; Dry Brush & Sgraffito sparkle highlights.',
      'Limited palettes (1 red, 1 yellow, 1 blue + white) build effortless colour unity without mud.',
      'Sharpest edges and boldest colour contrast belong at the Focal Hero; soften distant edges.',
    ],
    topicSummary:
      'Translating Colour Theory onto canvas rests on solid tonal Underpaintings verified by Squint Tests, limited harmonious palettes, deliberate control of edge sharpness and temperature across depth planes, and expressive Wet-on-Wet, Glazing, Scumbling, Dry-Brush, and Sgraffito techniques.',
    practiceQuestions: [
      { question: 'Explain the painter’s saying: "Value does all the work, colour gets all the glory."', answer: 'If light-and-dark tonal contrast between forms is strong, a painting reads clearly in any palette; weak value ruins even dazzling tubes.', explanation: 'Always check tonal contrast via squinting or grayscale photo.' },
      { question: 'Distinguish between Glazing and Scumbling.', answer: 'Glazing coats thin transparent paint smoothly over dry work for stained-glass glow; Scumbling scrubs thin broken opaque lighter paint dryly across texture.', explanation: 'Opposite transparency and light-scattering traits.' },
      { question: 'What is "Simultaneous Contrast"?', answer: 'An optical effect where adjacent colours shift how our eyes perceive a hue—such as grey looking warmer beside cold blue or brighter next to charcoal black.', explanation: 'Exploited skilfully in colourist portraits.' },
      { question: 'Define "Sgraffito" in painting and ceramics.', answer: 'Scratching lines through an upper wet coat/slip to expose contrasting underlying colours cleanly.', explanation: 'Derived from Italian "to scratch".' },
      { question: 'Why does painting with a 4-tube Limited Palette often produce superior results over using 24 bright tubes?', answer: 'Every mixed shadow and highlight shares overlapping parent pigments automatically—eliminating garish disharmonious chaos.', explanation: 'Guarantees unified atmosphere.' },
      { question: 'Where in a landscape painting should edges stay sharpest vs softest?', answer: 'Crisp sharp edges at the foreground Focal Point; soft gentle lost edges along distant haze and deep shadowed zones.', explanation: 'Guides viewer eyes effortlessly.' },
    ],
  },
  {
    id: 'sss-visual-arts-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'Second Term',
    order: 10,
    title: 'Printmaking (Linocut, Woodcut, Screen)',
    summary: 'Four Major Printmaking Families (Relief: Lino/Woodcut; Intaglio: Etching; Planographic: Lithography; Stencil: Serigraphy/Screenprint), Mirror Reversal Rule, Registration, and Edition Numbering (e.g., 3/25).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Want to produce 50 identical crisp posters, stamped textile yards, or gallery editions from one creative carving? Printmaking transfers ink cleanly from a crafted matrix onto paper or cloth—spanning bold gouged African Linocuts and Woodcuts up to vibrant commercial Screenprints powering every band tee and bookshop tote!',
    definitions: [
      { term: 'Printmaking Matrix', meaning: 'Physical carved block, etched copper plate, flat limestone, or taut silk mesh holding the artist’s image to produce repeatable numbered "Original Editions".' },
      { term: 'Relief Printing (Woodcut / Linocut)', meaning: 'Print method where non-printing areas are carved away with gouges so ONLY raised uncut surfaces catch roller ink and stamp paper (like an office rubber stamp!).' },
      { term: 'Serigraphy (Screen Printing)', meaning: 'Stencil mesh method pressing thick ink with a rubber Squeegee through open silk/polyester pores while blocked/coated stencil areas stay clean ink-free.' },
      { term: 'Intaglio & Planographic (Lithography)', meaning: 'INTAGLIO incises ink INTO recessed scratched metal grooves (Etching/Engraving); LITHOGRAPHY prints from flat smooth stone relying strictly on oil-and-water repulsion!' },
      { term: 'Edition Number (e.g., 4/20 & A/P)', meaning: 'Pencil notation under bottom edge: 4/20 = 4th genuine signed print pulled out of a strictly limited edition of 20 total; A/P = Artist’s Proof.' },
    ],
    formulas: [
      { label: 'Crucial Relief Mirror-Image Law', expression: 'Carve Text BACKWARDS (Mirror!) on Linoleum/Wood ─▶ Stamped Paper Reads CORRECTLY Forward!', notes: 'Wait: Screenprinting pushes straight DOWN through mesh—so screen text is NOT reversed on the stencil view!' },
      { label: 'Four Printmaking Families Summary', expression: 'RELIEF (Raised tops ink!) | INTAGLIO (Recessed grooves hold ink!) | PLANOGRAPHIC (Flat grease repels water!) | STENCIL/SCREEN (Ink drops through holes!)', notes: 'Master all 4 mechanical mechanisms—frequent WAEC multiple-choice core!' },
    ],
    sections: [
      {
        heading: 'Carving Safely & Pulling Crisp Linocuts',
        paragraphs: [
          'In Linocut and Woodcut (made famous across Nigeria by Bruce Onobrakpeya and Solomon Wangboje!), artists roll thick ink thinly with a rubber Brayer/Roller until it hisses faintly like velvet—NEVER sloshing thick puddles! Keep carving fingers safely BEHIND V-gouge and U-gouge blades always pointing away from your holding hand! For text, draw letters forward on tracing paper and rub graphite face-down onto the block so text prints forward!',
        ],
      },
      {
        heading: 'Screen Printing (Serigraphy) & Multi-Colour Registration',
        paragraphs: [
          'Screen printing stretches fine mesh tightly over timber frames, masks background shapes using paper stencils, block-out glue, or UV photo-emulsion, then pulls smooth Squeegee strokes cleanly at 45° across the screen! Multi-colour prints use Registration T-marks or hinge pins so Yellow, Red, and Black plates line up cleanly with zero overlapping white halo gaps!',
        ],
      },
    ],
    typesList: [
      { name: 'Relief (Linocut, Woodcut, Potato/Yam Print)', description: 'Carve negative background away; ink raised surface with Brayer roller.', example: 'Bold stark black-and-white expressive carved Nigerian festival woodcuts.' },
      { name: 'Stencil / Screen Printing (Serigraphy)', description: 'Push ink via rubber Squeegee through open fabric screen mesh.', example: 'Commercial T-shirts, tote bags, election banners, vibrant posters.' },
      { name: 'Intaglio & Lithography', description: 'Etched metal grooves wiped clean before high-pressure press vs grease-water flat stone.', example: 'Bruce Onobrakpeya’s deep etching & plastograph relief masterworks!' },
    ],
    characteristics: [
      'Relief blocks (lino/wood/yam) print horizontal MIRROR images of what sits on the block.',
      'Carving tool safety rule: ALWAYS point sharp U/V gouges AWAY from non-carving hands.',
      'Edition markings (e.g., 5/15, title, signature) are always written cleanly in PENCIL right below the image border.',
      'Too much ink on a roller ("over-inking") clogs fine carved detail lines cleanly.',
    ],
    advantages: [
      'Duplicates dozens of crisp affordable genuine artworks from one master block.',
      'Screen printing works effortlessly across cloth, wood, curved bottles, paper, and metal.',
      'Relief carving breeds bold graphic light-dark clarity unmatched by timid drawing.',
    ],
    disadvantages: [
      'Accidentally carving away a facial nose on lino cannot be glued back seamlessly.',
      'Forgetting mirror reversal stamps backward gibberish headlines across posters!',
      'Thick screen ink dries inside mesh permanently if screens aren’t rinsed immediately after sessions.',
    ],
    table: {
      title: 'The Four Classical Printmaking Processes',
      headers: ['Family', 'Examples', 'Where Does Ink Sit?', 'Key Tool / Principle'],
      rows: [
        ['Relief', 'Woodcut, Linocut, Yam Stamp', 'Raised uncut flat tops', 'Gouges, Brayer roller, Baren spoon'],
        ['Intaglio', 'Etching, Drypoint, Engraving', 'Recessed cut grooves inside plate', 'Acid/Burin needle & damp heavy rag press'],
        ['Planographic', 'Stone/Metal Lithography', 'Flat smooth stone surface', 'Greasy crayon + water chemical repulsion'],
        ['Stencil / Serigraphy', 'Silkscreen, Stencil', 'Pushed straight through open mesh holes', 'Mesh screen frame + 45° Rubber Squeegee'],
      ],
    },
    diagram: {
      title: 'Relief vs Intaglio vs Screenprint Ink Mechanics',
      ascii:
        ' RELIEF:     [INK][INK]     [INK]  (Raised peaks print!)\n' +
        ' INTAGLIO:   ────\\INK/──────\\INK/─ (Sunken etched grooves print!)\n' +
        ' SCREEN:     █████|INK PASSES|████ (Squeegee pushes straight down!)',
      description: 'Each printmaking branch prints mechanically from opposite heights or open holes.',
    },
    workedExamples: [
      {
        problem: 'A printmaker carves the bold word "LAGOS" straight forward left-to-right onto a rubber linoleum slab, inks it neatly with a Brayer, and presses crisp white paper flat down onto the block. Explain what appears on paper and how to fix it!',
        steps: [
          '1. Relief blocks flip images horizontally like rubber ink stamps—so forward "LAGOS" on the block prints backward ("SOGAL" mirrored!) on paper!',
          '2. Fix: Write "LAGOS" forward on thin tracing paper, flip tracing paper INK/GRAPHITE-DOWN onto the linoleum slab, burnish, and carve the reversed mirror letters cleanly!',
        ],
        answer: 'It prints mirrored backwards; trace letters face-down onto block so carved mirror letters stamp forward "LAGOS".',
      },
      {
        problem: 'An artist pulls 30 identical prints from a woodblock, ruins 2 smudged sheets, signs 25 crisp prints numbered "1/25" through "25/25", and keeps 3 extra flawless prints marked "A/P". Why should she destroy or deface the woodblock afterward? What does "A/P" mean?',
        steps: [
          '1. "A/P" = Artist’s Proof (small personal archive/test pulls reserved outside the numbered commercial 25-print limit).',
          '2. Defacing/cancelling the plate ("strike-off") proves ethically to collectors that ONLY those exact 25 numbered originals can EVER exist—protecting scarcity value!',
        ],
        answer: 'A/P = Artist’s Proof; cancelling the block guarantees edition scarcity ethically.',
      },
    ],
    keyPoints: [
      'Printmaking spans Relief (raised tops), Intaglio (sunken grooves), Planographic/Lithography (grease-water repulsion), and Screen/Stencil.',
      'Relief blocks print mirror-reversed—always carve lettering backwards onto wood or linoleum.',
      'Carve safely away from holding hands; roll ink sparingly into crisp velvety texture with a Brayer.',
      'Screenprinting pushes thick ink via a Squeegee through open fabric mesh pores.',
      'Sign print editions cleanly in pencil bottom-right and number bottom-left (e.g., 7/25).',
    ],
    topicSummary:
      'Printmaking multiplies original graphic works across four distinct mechanisms—Relief (Linocut/Woodcut with mirror carving), Intaglio (Etching), Planographic (Lithography), and Screenprinting (Squeegee stencils)—signed and numbered ethically as limited Editions.',
    practiceQuestions: [
      { question: 'Name the four primary Printmaking processes and explain briefly where ink sits in each.', answer: 'Relief (ink on raised tops), Intaglio (ink inside incised grooves), Planographic/Lithography (flat grease-vs-water stone), and Stencil/Screenprint (ink squeezed through mesh openings).', explanation: 'Core technical classification.' },
      { question: 'What tool rolls ink evenly onto a carved linocut block vs what tool pulls ink across a silkscreen?', answer: 'Brayer (rubber roller) inks linocuts; Squeegee pulls ink across screen meshes.', explanation: 'Distinct transfer tools.' },
      { question: 'Why must lettering carved into woodcut or linocut plates be etched backwards (mirror-reversed)?', answer: 'Pressing paper straight onto the block flips left and right horizontally like an office stamp.', explanation: 'Screenprinting prints directly downward without flipping.' },
      { question: 'Decode the pencil mark "12/30" written beneath a gallery etching.', answer: 'Print number 12 pulled from a strictly limited edition totaling 30 signed prints.', explanation: 'Establishes verifiable authenticity and scarcity.' },
      { question: 'State one critical carving safety rule when holding V-gouge and U-gouge knives.', answer: 'Always keep BOTH hands safely behind the cutting edge and push blades away from your body/palm.', explanation: 'Prevents painful studio hand slips.' },
      { question: 'Name the famous Nigerian master artist renowned for Deep Etching and Plastograph printmaking.', answer: 'Bruce Onobrakpeya (alongside Solomon Wangboje).', explanation: 'Pioneered modern Nigerian print innovation.' },
    ],
  },
  {
    id: 'sss-visual-arts-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'Second Term',
    order: 11,
    title: 'Sculpture: Carving, Modelling, Casting',
    summary: 'Sculpture-in-the-Round vs Bas/High Relief, Four Methods (Subtractive Carving, Additive Modelling, Liquid Casting, Assemblage/Construction), Armature Support, and Benin Lost-Wax Brass Casting.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Step off flat 2D paper into solid walkable three-dimensional space! From majestic carved Yoruba Olowe wooden palace doors and wet terracotta Nok figures up to shimmering 16th-century Benin Lost-Wax Brass plaques and welded roadside scrap-metal giraffes, Sculpture shapes solid space you can walk completely around and touch.',
    definitions: [
      { term: 'Sculpture-in-the-Round vs Relief', meaning: 'IN-THE-ROUND: freestanding 3D statue viewable cleanly from all 360° angles; RELIEF: figures project outward from a flat back wall (Bas/Low Relief like coins vs High Relief projecting deeply!).' },
      { term: 'Subtractive Method (Carving)', meaning: 'Chipping/chiselling away unwanted wood, soapstone, or marble block cleanly down until the trapped hidden statue emerges—ZERO mistakes can be stuck back on!' },
      { term: 'Additive Method (Modelling)', meaning: 'Building up soft wet clay, plastilina wax, or papier-mâché piece by piece onto an internal wire frame—freely adding or trimming shapes anytime!' },
      { term: 'Casting (Lost-Wax / Cire Perdue)', meaning: 'Pouring molten bronze, brass, concrete, or plaster inside a hollow mould—most famously traditional Benin/Ife Cire Perdue melting wax out of fired clay moulds!' },
      { term: 'Armature', meaning: 'Rigid internal skeleton built from twisted wire, wooden dowels, or welded rebar supporting heavy wet clay figures from sagging flat under gravity.' },
    ],
    formulas: [
      { label: 'Four Sculpture Techniques Map', expression: 'CARVING (Subtract Wood/Stone) | MODELLING (Add Clay/Wax) | CASTING (Pour Liquid Mould) | CONSTRUCTION (Weld/Assemble Scrap!)', notes: 'Notice Carving is irreversible Subtraction; Modelling is flexible Addition!' },
      { label: 'Lost-Wax (Cire Perdue) Sequence', expression: 'Clay Core ─▶ Wax Layer ─▶ Refractory Clay Jacket ─▶ Heat Melt Wax Out! ─▶ Pour Molten Brass! ─▶ Break Clay Reveal Bronze!', notes: 'Produces one-of-a-kind hollow detailed royal Benin/Ife metal statues!' },
    ],
    sections: [
      {
        heading: 'Comparing Subtractive Carving vs Additive Modelling',
        paragraphs: [
          'Wood and marble carvers must think strictly 3D BEFORE touching a mallet—because once one heavy chisel blow slices off an ear, marble never glues back invisibly! Seasoned Nigerian iroko/ebony carvers rough-cut overall geometric block planes first using adzes and chisels before carving delicate eyes last.',
          'Conversely, Clay/Wax Modelling works additively like building muscle onto bone: sculptors anchor twisted aluminium wire onto wooden baseboards ("Armature"), pack moist wedged clay tightly without trapped air bubbles, cover damp pieces in polythene wraps between classes so clay stays plastic, and hollow out solid statues ≥2 cm thick before firing so kiln steam doesn’t explode them!',
        ],
      },
      {
        heading: 'Casting & Modern Assemblage Sculpture',
        paragraphs: [
          'Ancient Nigeria perfected Cire Perdue (Lost-Wax Casting) centuries before European contact—crafting lifelike Ife copper/brass heads and Igun Street Benin plaques! Meanwhile, modern 20th-century Assemblage/Construction welds bolted scrap car exhausts, wood planks, beads, and plastics into dynamic public roundabouts (like Lagos welded monuments and Olu Amoda’s welded steel gates!).',
        ],
      },
    ],
    typesList: [
      { name: 'Freestanding vs Relief (Bas / High / Sunken)', description: '360° full statue vs attached flat slab projection.', example: 'Kobo/Naira coins show crisp Low (Bas) Relief; sunken Egyptian hieroglyphs.' },
      { name: 'Carving (Wood / Stone) & Modelling (Clay / Wax)', description: 'Subtractive chiselling vs additive soft shaping on wire Armatures.', example: 'Olowe of Ise carved veranda posts vs Nok modelled terracotta heads.' },
      { name: 'Casting & Welded Assemblage', description: 'Mould-poured brass/cement/POP vs welded metal & found junk.', example: 'Benin Lost-Wax Brass Plaques & Olu Amoda welded iron screens.' },
    ],
    characteristics: [
      'Modelling needs a rigid internal wire/wood Armature if tall standing figures lack wide thick clay legs.',
      'NEVER fire clay containing trapped internal metal wire inside kilns—metal expands and shatters clay!',
      'Lost-Wax Cire Perdue creates unique hollow bronze castings requiring zero duplicate flat seams.',
      'Relief works best viewed from front/oblique light casting crisp shadow depth.',
    ],
    advantages: [
      'Sculptures withstand outdoor plazas, parks, and sun-rain centuries longer than fragile paper.',
      'Modelling clay encourages bold fearless experimentation and smooth revision.',
      'Welded scrap assemblage cleans metal junkyards cleanly into striking civic art!',
    ],
    disadvantages: [
      'Marble or hardwood carving errors are permanent and costly.',
      'Thick solid clay statues without hollow vents burst violently inside kilns.',
      'Molten bronze furnaces and arc-welding arcs demand strict heat/eye/fume protective gear.',
    ],
    table: {
      title: 'The Four Sculpture Methods Compared',
      headers: ['Method', 'Action', 'Common Materials', 'Reversible?'],
      rows: [
        ['Carving', 'Subtractive (chip/cut away)', 'Wood (Iroko, Ebony), Soapstone, Marble', 'NO — once cut, gone forever'],
        ['Modelling', 'Additive (build/press on)', 'Moist Clay, Beeswax, Papier-mâché, Plastilina', 'YES — freely pinched, added & reshaped'],
        ['Casting', 'Liquid pour into hollow mould', 'Molten Brass/Bronze, Cement, Plaster (POP)', 'Produces moulds/duplicates (except unique Cire Perdue)'],
        ['Construction / Assemblage', 'Joining/welding solid parts', 'Scrap steel, car gears, wire, planks, plastics', 'Modifiable via bolts, solder & weld cuts'],
      ],
    },
    diagram: {
      title: 'Lost-Wax (Cire Perdue) Casting Steps',
      ascii:
        ' [1. Clay Core + Detailed Wax Skin] ──> [2. Wrap Thick Outer Clay Mould]\n' +
        '                                                    │\n' +
        ' [4. Crack Mould = Crisp Brass!] <── [3. Heat -> Wax Runs Out -> Pour Molten Brass!]',
      description: 'Molten bronze fills the exact hollow millimeter pocket vacated by melted beeswax.',
    },
    workedExamples: [
      {
        problem: 'A studio beginner packs heavy wet terracotta clay thickly straight around a sturdy twisted iron wire Armature to build a 35 cm standing dancer, lets it bone-dry rock hard, and puts it directly into a hot electric pottery kiln! Explain why the statue shattered badly inside the kiln.',
        steps: [
          '1. Iron wire expands sharply when heated to 1,000°C inside a kiln, whereas drying clay SHRINKS!',
          '2. Opposing shrink-vs-expand stress cracks clay apart catastrophically! (Wait: ONLY bake/fire hollow Armature-free clay, OR sculpt clay with metal armature purely as a mould template for Plaster/Cement/Bronze casting—never kiln-fire trapped wire!).',
        ],
        answer: 'Clay shrinks as metal wire expands in kiln heat—never kiln-fire trapped internal wire armatures!',
      },
      {
        problem: 'Distinguish between Bas Relief (Low Relief) and Sculpture-in-the-Round using Nigerian art examples.',
        steps: [
          '1. Bas Relief projects gently off a flat background slab viewed mainly from the front (e.g., faces stamped onto Naira coins or shallow Benin bronze wall plaques).',
          '2. Sculpture-in-the-Round stands completely detached on its own pedestal viewable all 360° around (e.g., Nok terracotta heads or Ife bronze royal busts).',
        ],
        answer: 'Bas Relief stays bound to a flat back plane (Naira coins/wall plaques); In-the-Round stands freestanding 360° (Ife heads).',
      },
    ],
    keyPoints: [
      'Sculpture splits into freestanding In-the-Round (360°) vs wall-bound Relief (Bas/High/Sunken).',
      'Four primary methods: Subtractive Carving, Additive Modelling, Liquid Casting, and Welded/Constructed Assemblage.',
      'Armatures support tall heavy soft clay while shaping—yet never leave rigid wire inside firing kilns.',
      'Cire Perdue (Lost-Wax Casting) melts beeswax out of clay jackets to pour exquisite Benin/Ife bronze masterpieces.',
      'Hollow out thick solid clay forms cleanly before firing so steam escapes safely.',
    ],
    topicSummary:
      'Sculpture conquers 3D space through freestanding In-the-Round and wall-attached Relief via Subtractive Carving, Additive Modelling around temporary Armatures, Liquid Lost-Wax Casting (Nigeria’s heritage pride), and creative Scrap Assemblage.',
    practiceQuestions: [
      { question: 'Distinguish between Subtractive and Additive sculpture using one example material for each.', answer: 'Subtractive removes excess material from a solid block (wood/stone Carving); Additive builds soft mass piece-by-piece onto a frame (clay/wax Modelling).', explanation: 'Carving is irreversible; modelling invites constant adjustments.' },
      { question: 'What is a sculpture "Armature" and why do modellers build one?', answer: 'An internal rigid wire, wood, or metal skeleton built to stop heavy soft clay or plaster limbs from drooping or collapsing under gravity.', explanation: 'Supports form during construction.' },
      { question: 'Outline briefly the steps of Lost-Wax (Cire Perdue) bronze casting.', answer: 'Model beeswax over a clay core, encase in outer clay vents, heat to drain melted wax out, pour molten bronze/brass into empty cavity, cool and break clay outer shell.', explanation: 'Perfected in ancient Ife and Benin.' },
      { question: 'Compare Bas Relief vs High Relief sculpture.', answer: 'Bas (Low) Relief projects gently a small depth from the background slab (like a coin); High Relief projects dramatically over half its 3D depth outward.', explanation: 'Both remain attached to a flat back.' },
      { question: 'Why must solid thick clay statues be hollowed out cleanly before firing in a kiln?', answer: 'Trapped internal moisture turning into expanding steam inside thick walls causes violent cracking or kiln explosions.', explanation: 'Consistent thin walls dry and fire safely.' },
      { question: 'Give one famous Nigerian example of Welded Metal Assemblage.', answer: 'Public roundabout iron sculptures or Olu Amoda’s welded steel gates/figures crafted from salvaged bolts and scrap steel.', explanation: 'Turns urban scrap into monumental art.' },
    ],
  },
  {
    id: 'sss-visual-arts-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'Second Term',
    order: 12,
    title: 'Ceramics, Throwing & Firing Basics',
    summary: 'Clay Origins (Primary Kaolin vs Secondary Ball/Terracotta), Three Hand-Building Methods (Pinch, Coil, Slab), Potter’s Wheel Throwing, Stages of Dryness (Leather-Hard -> Bone-Dry), Kiln Bisque vs Glaze Firing, and Ladi Kwali!',
    readMinutes: 16,
    notes: [],
    introduction:
      'Scoop ordinary riverside mud, wedge out trapped air pockets, shape cool water-holding pots with thumbs, coils, or spinning wheel—and bake it in roaring 1,000°C kiln fire until stone-hard forever! From Abuja Pottery Centre’s legendary Dr Ladi Kwali (whose portrait graces Nigeria’s ₦20 banknote!) to modern ceramic insulators, Ceramics transforms humble earth into immortal utility and beauty.',
    definitions: [
      { term: 'Ceramics & Clay', meaning: 'Inorganic non-metallic art hardened permanently by high kiln heat ("firing"); CLAY is naturally weathered fine hydrous aluminium silicate rock flexible when moist.' },
      { term: 'Wedging / Kneading', meaning: 'Spiral pressing wet clay repeatedly against a clean canvas/plaster table before shaping—squeezing out hidden air pockets that would otherwise explode pots in kilns!' },
      { term: 'Slip & Score ("Clay Glue")', meaning: 'Essential pot-joining bond: SCORE rough crisscross scratch lines along both dryish seams, dab creamy muddy SLIP clay paste between, and press firmly shut!' },
      { term: 'Leather-Hard vs Bone-Dry (Greenware)', meaning: 'LEATHER-HARD clay feels cool firm like leather—ideal for carving foot-rings & attaching teapot handles cleanly; BONE-DRY ("greenware") feels chalky warm & super-fragile ready ONLY for kiln!' },
      { term: 'Bisque Firing vs Glaze Firing', meaning: '1st BISQUE FIRE (~950°C) turns fragile dry clay into strong porous biscuit-ware; 2nd GLAZE FIRE melts brushed silica mineral glaze smoothly into shiny waterproof glass skin!' },
    ],
    formulas: [
      { label: 'Complete Ceramic Firing Life Cycle', expression: 'Raw Clay ─▶ Wedge ─▶ Shape ─▶ Leather-Hard (Handles/Carve!) ─▶ Bone-Dry ─▶ 1st BISQUE Fire ─▶ Apply Glaze ─▶ 2nd GLAZE Fire!', notes: 'Wait: NEVER glaze the very bottom foot resting on kiln shelves—melted glass glues pots straight onto bricks!' },
      { label: 'Traditional Hand-Building Trio + Wheel', expression: 'PINCH (Thumb Hollow) | COIL (Stacked Snakes) | SLAB (Rolled Flat Walls) | WHEEL THROWING (Centrifugal Spin!)', notes: 'Always Slip-and-Score every coil seam or slab corner or joints pop open cleanly in drying!' },
    ],
    sections: [
      {
        heading: 'Clay Preparation, Hand-Building & Wheel Throwing',
        paragraphs: [
          'Good pottery starts before shaping: dig/soak clay ("slaking"), sieve stones, dry slightly on plaster bats, and **Wedge** thoroughly like bread dough! Three timeless hand methods build any form: **Pinch Pots** (pressing thumb steadily into wedged clay ball spinning in palm), **Coiling** (stacking uniform clay snakes smoothed vertically inside using Slip-and-Score—mastered gloriously by Abuja’s Dr Ladi Kwali!), and **Slab Building** (rolling uniform clay pancakes joined cleanly at leather-hard 45° mitred seams).',
          'On the electric or kick **Potter’s Wheel**, smooth symmetrical bowls start with three crucial steps: **Centering** (locking wobbling clay dead-centre spinning), **Opening** (pressing thumbs safely down leaving thick 1 cm floor!), and **Pulling** upward smoothly with wet sponge!',
        ],
      },
      {
        heading: 'Dryness Stages, Kiln Heat & Nigeria’s Ladi Kwali Heritage',
        paragraphs: [
          'Watch drying patience! If you rush soaking damp greenware straight into hot flame, steam blows clay shards everywhere—always dry completely away from scorching sun until pale chalky **Bone-Dry**, preheat gently ("candling"), fire **Bisque**, wipe clear of dust, dip/brush liquid **Glaze** leaving the bottom "dry foot" wiped clean, and fire to vitrification! Crucially celebrate Nigeria’s icon **Dr Ladi Kwali** (Gwari potter trained by Michael Cardew at Suleja/Abuja Pottery)—who elevated traditional coiled Gwari water jars using fine lizard motifs and high-fired stoneware glazes onto world museum stages!',
        ],
      },
    ],
    typesList: [
      { name: 'Earthenware / Terracotta', description: 'Iron-rich red/brown clay fired low (~950–1,100°C); remains slightly porous unless glazed (traditional flower & water pots!).', example: 'Unglazed porous clay water pots keep drinking water cool naturally via tiny evaporation!' },
      { name: 'Stoneware & Porcelain', description: 'High-fired vitrified tough grey/buff clay (1,200°C+) vs translucent ultra-pure white Kaolin clay (1,300°C+).', example: 'Heavy hotel dinner plates (stoneware) and delicate teacups (porcelain).' },
      { name: 'Traditional Open Pit Firing vs Modern Kilns', description: 'Open-air brushwood/dung bonfires (~750°C smoky flashes) vs insulated electric/gas kilns.', example: 'Traditional Nigerian village pottery markets firing smoothly under straw & logs.' },
    ],
    characteristics: [
      'Wedging removes deadly air pockets and aligns flaky clay platelets smoothly.',
      'Score-and-Slip glues clay pieces reliably—dry clay sticking onto wet handle shrinks at clashing rates and snaps off!',
      'NEVER glaze the flat base touching kiln bricks—wipe glaze cleanly 5 mm up from bottom ("Dry Foot").',
      'Porous unglazed earthen water pots naturally cool water inside tropical kitchens ("Randa" / "Amụ").',
    ],
    advantages: [
      'Glazed stoneware ceramics resist stains, acids, insects, and scratches for millennia—archaeology’s oldest time capsules!',
      'Locally harvested Nigerian clays empower self-reliant pottery studios.',
      'Natural evaporative clay water jugs cool village homes cleanly using zero electricity.',
    ],
    disadvantages: [
      'Trapped air bubbles or hurried wet kiln firing causes violent shrapnel explosions inside electric coils.',
      'Inhaling dry airborne bone-dry silica clay dust over years harms lungs—ALWAYS wet-mop studio floors instead of dry sweeping!',
      'Dropped ceramics shatter irreversibly.',
    ],
    table: {
      title: 'Clay Moisture Stages & What Works Best at Each',
      headers: ['Stage', 'Feel & Look', 'Safe Studio Action'],
      rows: [
        ['Slip', 'Liquid creamy mud yoghurt', 'Use as brush-on "glue" between scored seams & decorating'],
        ['Plastic / Wet', 'Soft pliable smooth putty', 'Wedging, wheel-throwing, pinching & bending coils'],
        ['Leather-Hard', 'Cool damp cheese/leather firm', 'Trimming bases, carving sgraffito, attaching handles cleanly'],
        ['Bone-Dry (Greenware)', 'Chalky pale room-temp brittle', 'HANDLE GENTLY! Zero water edits—ready for 1st Bisque Kiln'],
        ['Bisque-Fired', 'Hard pink/white porous stone', 'Dust clean, paint/dip liquid Glaze smoothly, re-fire!'],
      ],
    },
    diagram: {
      title: 'Slip-and-Score Handle Attachment & Dry-Foot Rule',
      ascii:
        '   Mug Body (Leather-Hard)  ══[ # # # ]══ <─ Scratch BOTH sides & Dab Slip!\n' +
        '                                      \\\n' +
        '                       [Glazed Side Wall]\n' +
        '   KILN SHELF: ═══════[ Wipe Base Clean! (5mm Dry Foot!) ]═══════',
      description: 'Scratching seams fuses clay particles; wiping the bottom dry keeps melted glass from welding onto kiln shelves.',
    },
    workedExamples: [
      {
        problem: 'A pottery student shapes a cute clay elephant, sticks wet clay ears onto the drying head with plain tap water WITHOUT scratching grooves, leaves a coin-sized air bubble inside the belly, and dips the raw bone-dry clay directly into glaze before firing only ONCE! Identify 3 ceramic mistakes!',
        steps: [
          '1. Sticking ears with plain water -> Ears pop cleanly off as clay shrinks! Fix: Always SCORE crisscross teeth + dab SLIP paste on leather-hard joints!',
          '2. Trapped air bubble in thick belly -> Expands into deadly cracking burst inside kiln! Fix: Wedge thoroughly + hollow out thick bellies cleanly with pin-vent!',
          '3. Dipping raw bone-dry greenware straight into liquid glaze -> Fragile raw clay slakes/melts back into mud! Fix: Always BISQUE FIRE greenware FIRST before dipping liquid glaze!',
        ],
        answer: 'Always Slip-and-Score joints, wedge/hollow air pockets, and Bisque Fire before applying wet glaze.',
      },
      {
        problem: 'Honouring Nigeria’s ceramic legend Dr Ladi Kwali: name the region/pottery centre where she worked, her signature building technique, and which currency note preserves her legacy.',
        steps: [
          '1. Trained traditional Gwari pottery in Niger/Abuja zone, collaborating brilliantly at the Abuja Pottery Training Centre (Suleja) founded with Michael Cardew.',
          '2. Signature method: Monumental hand-coiled stoneware water jugs etched with crisp scorpion, lizard, and geometric band reliefs!',
          '3. Currency honour: First Nigerian woman featured on Nigeria’s ₦20 polymer/paper banknote!',
        ],
        answer: 'Abuja/Suleja Pottery Centre; Gwari hand-coiling with incised lizard motifs; honoured on Nigeria’s ₦20 note.',
      },
    ],
    keyPoints: [
      'Wedge raw clay thoroughly first to expel air bubbles and homogenize moisture.',
      'Master four shaping methods: Pinch, Coil, Slab, and Centrifugal Wheel Throwing.',
      'Join seams strictly using Slip-and-Score at matching Leather-Hard dryness.',
      'Fire Bone-Dry greenware first into Bisque-ware (~950°C), wipe clean, glaze (leaving Dry Foot!), and Glaze-Fire.',
      'Wet-clean pottery floors to avoid dry silica dust, and celebrate Dr Ladi Kwali’s coiled stoneware legacy.',
    ],
    topicSummary:
      'Ceramic craftsmanship progresses carefully from air-free Wedging and Pinch/Coil/Slab/Wheel forming through Slip-and-Score leather-hard joins, chalky Bone-Dry patience, two-stage Bisque + Dry-Foot Glaze firing, and safe dust hygiene—epitomized by Dr Ladi Kwali.',
    practiceQuestions: [
      { question: 'Why MUST wet pottery clay be "Wedged" thoroughly before shaping?', answer: 'To squeeze out trapped internal air bubbles (preventing kiln explosions) and equalize moisture smoothness.', explanation: 'Skipped wedging ruins hours of shaping inside kilns.' },
      { question: 'Explain the "Slip and Score" technique in hand-building.', answer: 'Scratching deep crisscross hatch marks (Scoring) onto both leather-hard edges, coating them with creamy liquid clay (Slip), and pressing firmly together.', explanation: 'Creates locked mechanical fusion across seams.' },
      { question: 'Distinguish between "Leather-Hard" clay and "Bone-Dry" greenware.', answer: 'Leather-hard feels cool firm like cheese—safe for carving and adding handles; Bone-dry is pale chalky, room-temp, super brittle, and ready solely for Bisque firing.', explanation: 'Attaching wet clay onto bone-dry snaps every time.' },
      { question: 'What happens if you forget to wipe glaze cleanly off the bottom "foot" of a mug resting on a kiln shelf?', answer: 'Molten glaze melts into liquid glass around 1,200°C and welds your mug permanently onto the brick shelf!', explanation: 'Always leave a crisp 5 mm unglazed Dry Foot.' },
      { question: 'Why do unglazed Nigerian terracotta water pots keep drinking water noticeably cool indoors?', answer: 'Slightly porous baked clay walls weep tiny micro-beads of moisture that evaporate off the outside surface, drawing latent heat out of the water inside!', explanation: 'Genius zero-electricity evaporative cooling.' },
      { question: 'Name the pioneering female Nigerian potter celebrated on the ₦20 banknote.', answer: 'Dr Ladi Kwali (famous for Abuja/Suleja coiled glazed stoneware pots).', explanation: 'Elevated traditional Nigerian coiling onto international gallery acclaim.' },
    ],
  },
  {
    id: 'sss-visual-arts-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'Second Term',
    order: 13,
    title: 'Textile Design (Batik, Adire, Weaving)',
    summary: 'Resist-Dyeing Arts (Nigerian Adire Oniko/Eleko/Alabere & Wax Batik), Dye Chemistry (Indigo, Hydrosulphite & Caustic Soda), Traditional Narrow-Strip & Broad Loom Weaving (Aso-Oke, Akwete, Okene), and Motif Design.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Nowhere in global culture does fabric carry living poetry like Nigerian textiles! Every royal Yoruba **Aso-Oke** narrow strip, Igbo **Akwete** diamond weave, and Abeokuta **Adire** indigo cloth weaves history, proverbs, and dazzling chemical artistry right into cotton threads you wear proudly.',
    definitions: [
      { term: 'Adire ("Tie and Dye")', meaning: 'Iconic Yoruba resist-dyed cloth centered in Abeokuta & Ibadan using knots, cassava starch, or stitched raffia to block blue indigo dye cleanly into crisp white patterns!' },
      { term: 'Three Adire Resist Styles', meaning: 'ADIRE ONIKO (bound/knotted raffia tie-dye!); ADIRE ELEKO (painted/stencilled cassava-starch paste resist!); ADIRE ALABERE (stitched-pattern needle resist!).' },
      { term: 'Batik (Hot Wax Resist)', meaning: 'Melted beeswax/paraffin applied onto cotton using a spouted brass TJANTING tool or foam stamp—shielding areas from successive Light-to-Dark dye baths before boiling/ironing wax off!' },
      { term: 'Warp vs Weft (Loom Weaving)', meaning: 'WARP: stationary taut lengthwise threads stretched along the loom frame; WEFT: horizontal crosswise threads shuttled tightly over-and-under Warps to weave solid fabric!' },
      { term: 'Mordant / Vat Fixing (Hydros + Caustic)', meaning: 'Chemical agents activating insoluble Indigo/Vat dyes inside alkaline hot dye baths (Sodium Hydrosulphite reduces dye soluble; Caustic Soda opens cotton pores!).' },
    ],
    formulas: [
      { label: 'Core Resist-Dyeing Law (Batik & Tie-Dye)', expression: 'Dye Strictly LIGHT ─▶ DARK!   (White Cloth -> Yellow Bath -> Wax/Tie -> Red Bath -> Wax/Tie -> Deep Indigo/Black!)', notes: 'Always lock protected white & pale tints FIRST before dipping dark midnight indigo/black!' },
      { label: 'Loom Interlace Geometry', expression: 'Vertical taut WARP + Shuttled horizontal WEFT = Woven Cloth (Plain, Twill, or Satin Weaves!)', notes: 'Memory hack: "Weft goes LEFT-to-right; Warp stays taut!"' },
    ],
    sections: [
      {
        heading: 'Adire Heritage & Batik Wax Chemistry',
        paragraphs: [
          'Notice how **Adire Eleko** artisans showcase astonishing kitchen genius: instead of costly imported paraffin wax, they boil smooth fermented **cassava flour starch (eko/lafun)** mixed with alum/copper-sulphate, brush crisp snail-shell spirals ("Ejo", "Oba’s umbrella") onto unbleached cotton using palm-rib twigs or pierced zinc metal stencils, dip calmly into cool **Elu** leaf indigo vats, and flake off dry white cassava crust leaving sharp patterns! **Batik** melts hot 70% beeswax + 30% candle paraffin—prized for deliberate delicate **crackle veins** created when dry cooled wax bends softly before dark final dye immersion!',
        ],
      },
      {
        heading: 'Loom Weaving Mastery Across Nigeria',
        paragraphs: [
          'Nigeria preserves two extraordinary weaving traditions: (1) Male Horizontal **Double-Heddle Narrow-Strip Loom** weaving crisp 12–15 cm **Aso-Oke** bands (Sanyan tan silk, Alaari crimson, Etu dark indigo) later hand-sewn edge-to-edge into flowing bridal robes across Iseyin, Oyo, and Ede; and (2) Female Vertical **Broad Loom** weaving wide single panels—famed across **Akwete** (Abia State, thick embossed geometric inlay motifs) and **Okene/Ebira** (Kogi State)!',
        ],
      },
    ],
    typesList: [
      { name: 'Tie-Dye (Adire Oniko & Alabere)', description: 'Twisting, pleating, marbelling, knotting, or stitching tightly with nylon/raffia before dye baths.', example: 'Sunburst rings, crisp vertical stripes, and stitched cassava-leaf shapes.' },
      { name: 'Paste & Wax Resist (Adire Eleko & Batik)', description: 'Hand-brushed cassava starch or hot beeswax-paraffin poured cleanly by Tjanting.', example: 'Classic Abeokuta "Ibadandun" cassava stencil motifs & crackling Batik paintings.' },
      { name: 'Indigenous Woven Textiles', description: 'Aso-Oke (Iseyin), Akwete (Abia), Okene (Kogi), Kano/Bida traditional looms.', example: 'Akwete weavers interlace thick supplementary weft gold/silk yarn motifs cleanly!' },
    ],
    characteristics: [
      'Natural 100% Cotton or Silk absorbs cold/vat dyes richly; shiny polyester rejects cold batik dyes poorly!',
      'Safety first: ALWAYS wear heavy rubber gloves, goggles, and masks outdoors when mixing sharp Caustic Soda (NaOH) & Sodium Hydrosulphite!',
      'Keep hot Batik wax over double-boiler indirect heat cleanly—direct naked gas flame ignites melted paraffin fast!',
      'Warp threads stay taut and strong; Weft shuttles cross alternately left-to-right.',
    ],
    advantages: [
      'Supports thriving women-led Abeokuta Adire guilds and Iseyin/Akwete weaving cooperatives.',
      'Lightweight handcrafted Adire fashions command lively global export boutiques today.',
      'Teaches repeatable rhythmic pattern design directly transferable into fashion wallpaper and prints.',
    ],
    disadvantages: [
      'Dumping untreated caustic-soda dye baths into open village gutters poisons neighbourhood boreholes and fish creeks!',
      'Synthetic mass factory-printed imitation "Ankara/Fake Aso-Oke" undercuts genuine labour-intensive weavers.',
      'Overheating wax emits acrid toxic fumes and risks painful arm burns.',
    ],
    table: {
      title: 'Famous Nigerian Traditional Resist & Loom Fabrics',
      headers: ['Textile', 'Primary Region / People', 'Technique & Defining Look'],
      rows: [
        ['Adire Oniko / Alabere', 'Abeokuta / Ibadan (Yoruba)', 'Raffia-knotted & needle-stitched indigo resist cotton'],
        ['Adire Eleko', 'Abeokuta / Ibadan (Yoruba)', 'Cassava-starch paste hand-painted/stencilled indigo'],
        ['Aso-Oke (Etu/Sanyan/Alaari)', 'Iseyin / Ede / Oyo (Yoruba)', 'Narrow horizontal strips sewn into ceremonial agbada & gele'],
        ['Akwete Cloth', 'Ndoki / Abia (Igbo)', 'Wide vertical loom heavy cloth with raised geometric weft motifs'],
        ['Okene / Pelete Bite', 'Kogi (Ebira) / Rivers (Kalabari)', 'Broad-loom woven robes / intricate cut-thread Kalabari cloth'],
      ],
    },
    diagram: {
      title: 'Warp & Weft Interlacing + Multi-Step Batik Flow',
      ascii:
        ' WEAVING:   │  │  │  (WARP fixed vertical)\n' +
        '           ─┼──┼──┼─ (WEFT shuttled over-under horizontally!)\n' +
        '\n' +
        ' BATIK:    [White Cotton] ─▶ [Wax] ─▶ [Yellow] ─▶ [Wax] ─▶ [Red] ─▶ [Crackle Dark Blue] ─▶ [Boil Wax Off!]',
      description: 'Lightest dye baths enter first; repeated waxing shields bright designs under darker final dips.',
    },
    workedExamples: [
      {
        problem: 'A textile student mixes melted Batik wax directly inside an aluminium pan sitting over high open flame until thick blue smoke curls up, dips 100% polyester shiny satin lining, and plunges it straight into boiling red vat dye! List THREE critical errors!',
        steps: [
          '1. Wax Fire Hazard -> Never heat wax directly on high open flame; use a water-bath Double Boiler around ~110°C so wax never smokes or flashes fire!',
          '2. Wrong Fabric (100% Polyester!) -> Synthetic plastic polyester resists cool cotton vat dyes cleanly; ALWAYS use pre-washed 100% Cotton ("Baft" / Guinea brocade) or silk!',
          '3. Boiling Dye Bath -> Hot boiling dye melts all protective Batik wax right off the cloth, destroying your resist pattern completely! Keep Batik baths cool/lukewarm!',
        ],
        answer: 'Use a Double Boiler (not high flame), 100% natural Cotton (not polyester), and cool dye baths so wax stays solid!',
      },
      {
        problem: 'Explain clearly why traditional Abeokuta "Adire Eleko" workers boil smooth cassava starch instead of hot paraffin wax, and identify how finished cloth reveals its crisp white patterns.',
        steps: [
          '1. Smooth boiled cassava starch paste applies cleanly at room temperature using feather ribs or cut zinc stencils—requiring zero dangerous boiling wax pots!',
          '2. After cool indigo vat dipping oxidizes deep blue in fresh air, the stiff dry cassava crust is gently washed/scraped off—revealing sharp ivory white patterns underneath!',
        ],
        answer: 'Cassava paste acts as an affordable safe room-temp dye-resist scraped clean after cool indigo air-oxidation.',
      },
    ],
    keyPoints: [
      'Adire Oniko uses knotted/bound raffia; Adire Alabere uses stitched threads; Adire Eleko uses painted/stencilled cassava starch.',
      'Batik seals Light-to-Dark colours sequentially with beeswax/paraffin applied via Tjanting spout or stamp—always dipped in COOL dye baths.',
      'Wear rubber gloves & goggles with caustic soda/hydrosulphite and neutralize/dispose dye water responsibly away from streams.',
      'In weaving, taut vertical WARP threads interlock with horizontal shuttled WEFT threads.',
      'Celebrate Aso-Oke (Iseyin narrow strip), Akwete (Abia broad loom), and Okene (Kogi) weaves.',
    ],
    topicSummary:
      'Nigerian textile artistry unites chemical ingenuity (Adire cassava/indigo vats and Light-to-Dark Batik waxing) with architectural loom mastery (Warp-and-Weft interlocking across Aso-Oke, Akwete, and Okene looms).',
    practiceQuestions: [
      { question: 'Differentiate between Adire Oniko, Adire Eleko, and Adire Alabere.', answer: 'Oniko ties/binds fabric with raffia/twine; Eleko paints or stencils liquid cassava starch resist; Alabere stitches tight needle-and-thread patterns before dyeing.', explanation: 'Three proud Abeokuta resist pillars.' },
      { question: 'Why MUST Batik cloths only be dipped in COOL or lukewarm dye baths rather than boiling hot dye?', answer: 'Hot dye melts protective beeswax/paraffin straight off the fabric, erasing all un-dyed white and light resist areas!', explanation: 'Boiling water is reserved strictly for removing wax at the end!' },
      { question: 'Distinguish between WARP and WEFT threads on a weaving loom.', answer: 'Warp threads stretch tightly lengthwise vertically along the loom; Weft threads pass crosswise horizontally over-and-under via a shuttle.', explanation: 'Memory aid: Weft runs West-to-East.' },
      { question: 'Name the traditional female broad-loom geometric cloth originating in Abia State.', answer: 'Akwete Cloth.', explanation: 'Famous for thick colourful raised geometric motifs.' },
      { question: 'What is the brass-spouted pen tool used to draw delicate hot wax lines in Batik called?', answer: 'Tjanting (or Canting).', explanation: 'Holds melted wax cleanly in a tiny copper cup.' },
      { question: 'Explain why plain 100% cotton Baft outperforms shiny 100% nylon/polyester in classroom Tie-Dye.', answer: 'Natural cellulose cotton fibres open cleanly in alkaline caustic/soda solutions and lock dye molecules inside, whereas synthetic plastics repel water dyes.', explanation: 'Pre-wash new cotton first to strip factory starch sizing!' },
    ],
  },
  {
    id: 'sss-visual-arts-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'Second Term',
    order: 14,
    title: 'Ancient African Art (Nok, Ife, Benin)',
    summary: 'Classical Nigerian Civilization Sequence: Nok Terracotta (500 BCE–200 CE), Igbo-Ukwu Castings (9th C), Ife Naturalistic Bronzes & Terracottas (12th–15th C), Benin Royal Guild Plaques, Esie Soapstone, and Owo.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Centuries before European ships mapped the Atlantic coast, Nigerian artists mastered sophisticated furnace metallurgy, surreal stylized clay proportions, and astonishing royal realism! From Nok’s perforated terracotta eyes (~500 BCE) and Igbo-Ukwu snail-shell copper filigree to gleaming Ife and Benin court bronzes, Nigeria owns Africa’s deepest sculptural crown.',
    definitions: [
      { term: 'Nok Culture (c. 500 BCE – 200 CE)', meaning: 'Oldest known Sub-Saharan figurative sculpture tradition found across Kaduna/Plateau/Nasarawa tin mines—hollow expressive TERRACOTTA figures with bold perforated triangular/D-shaped eyes!' },
      { term: 'Igbo-Ukwu Culture (9th Century CE)', meaning: 'Earliest sophisticated leaded-bronze & pure copper castings in West Africa (Anambra State)—famed for lace-like beaded roped ceremonial pot, bronze leopard skull, and coiled snakes.' },
      { term: 'Ife Art (12th–15th Century CE)', meaning: 'Golden peak of serene AFRICAN NATURALISM in Ile-Ife (Osun State)—lifelike Lost-Wax brass/copper royal Ooni busts marked by calm dignity, fine parallel facial striations (scarifications), and holes holding crown beads.' },
      { term: 'Benin Court Art (13th–19th Century)', meaning: 'Royal guild masterpieces crafted exclusively for the Oba of Benin (Igun Street Brass Casters + Ivory Carvers)—famous for flat narrative Palace Plaques, Queen Idia ivory hip mask, and coral-beaded heads.' },
      { term: 'Esie Stone Figures (Kwara State)', meaning: 'World’s largest single hoard of over 800–1,000 carved grey SOAPSTONE human statues seated mystically in Esie Grove, Kwara State.' },
    ],
    formulas: [
      { label: 'Chronological Nigerian Art Timeline', expression: 'NOK (500 BCE, Terracotta) ─▶ IGBO-UKWU (9th C, Ornate Copper/Bronze) ─▶ IFE (12th–15th C, Naturalist Brass) ─▶ BENIN (14th–19th C, Royal Court!)', notes: 'Notice how Ife sits right BEFORE peak Benin Court plaques—oral history records master caster Iguegha came from Ife to Benin!' },
      { label: 'Spot the Culture Instantly by Visual Clues!', expression: 'Pierced Triangle Eyes = NOK | Lacy Roped Pot = IGBO-UKWU | Calm Lifelike Face + Striations = IFE | High Coral Collar + Narrative Plaques = BENIN', notes: 'Wait: Esie = Soapstone figures; Owo = Bridging Ife realism with fierce Benin rituals!' },
    ],
    sections: [
      {
        heading: 'Nok & Igbo-Ukwu: Antiquity & Intricate Metallurgy',
        paragraphs: [
          'Discovered by Bernard Fagg around tin shafts near Nok village (Kaduna State), **Nok** terracottas stand ~1–1.2 metres tall with monumental cylindrical heads, ornate hair buns, flaring nostrils, and **triangular or semi-circular pierced eye pupils** (cleverly letting kiln steam vent safely out during open firing!).',
          'Excavated by Thurstan Shaw in 1959 in Anambra State, **Igbo-Ukwu** stunned metallurgists: delicate copper snail-shells, flies perched atop beaded bowls, and the famous bronze **Roped Pot** cast using complex multi-stage lost-wax copper/leaded bronze alloys centuries earlier than previously imagined!',
        ],
      },
      {
        heading: 'Ife Naturalism, Benin Court Glory & Esie Mystery',
        paragraphs: [
          'Unlike stylized tribal masks, **Ife** brass and terracotta portraits (like the iconic Ori Olokun / Ooni heads) radiate serene, idealistic **Naturalism**—true-to-life jawlines, delicate lips, parallel vertical facial striations, and neat pinholes securing beaded crowns.',
          'Southward in **Benin**, the Oba patronized rigid Igun Street guilds to cast towering coral-collar **Commemorative Bronze Heads** balancing carved elephant tusks, rectangular **Brass Wall Plaques** picturing battles and Portuguese visitors, and the exquisite **Queen Mother Idia Ivory Mask** (emblem of FESTAC ’77!). Looted violently during the **1897 British Punitive Expedition**, Benin bronzes remain the centrepiece of Nigeria’s global museum restitution triumph today.',
        ],
      },
    ],
    typesList: [
      { name: 'Terracotta Masters (Nok & Early Ife/Owo)', description: 'Hollow hand-modelled fired clay sculptures with perforated eye/nostril steam vents.', example: 'Jemaa Head (Nok) & Owo terracotta leopard/sacrifice offerings.' },
      { name: 'Lost-Wax Metallurgy (Igbo-Ukwu, Ife, Benin)', description: 'Intricate copper filigree vs lifelike Ife court heads vs thick Benin commemorative plaques.', example: 'Igbo-Ukwu Roped Vase, Ife Ori Olokun, Benin Oba plaques.' },
      { name: 'Carved Stone & Ivory (Esie, Ikom, Benin)', description: '800+ Esie Soapstone elders (Kwara), Cross River carved Akwanshi monoliths, Benin Ivory Idia mask.', example: 'FESTAC ’77 Ivory Mask of Queen Idia.' },
    ],
    characteristics: [
      'Nok sculptors stylized heads into 1/3rd oversized ("African proportion" honouring head/intellect!) with pierced triangular eyes.',
      'Igbo-Ukwu castings love rich surface busy-ness: tiny beetles, frogs, snails, and woven rope lattices.',
      'Ife heads achieve peaceful serene Naturalism without loud grimaces.',
      'Benin court art strictly served the Oba palace—showing high rolled coral bead chokers and narrative scale (Oba depicted largest!).',
    ],
    advantages: [
      'Shattered racist colonial myths that ancient Africa lacked fine metallurgy or realist portraiture.',
      'Provides inexhaustible pride and motif inspiration for modern Nigerian painters, architects, and fashioners.',
      'Archaeological carbon dating locks clear historical timelines across Nigerian civilizations.',
    ],
    disadvantages: [
      'Over 4,000 priceless Benin treasures remain scattered in European museums after the 1897 raid, though repatriations are actively returning pieces!',
      'Illegal treasure-hunting smugglers loot unexcavated Nok sites, destroying priceless archaeological soil context.',
      'Esie outdoor stone heads suffer lichen weathering without protective shelter.',
    ],
    table: {
      title: 'Six Classical Nigerian Art Traditions Summary',
      headers: ['Tradition', 'Peak Era', 'Primary Medium', 'Signature Diagnostic Clue'],
      rows: [
        ['Nok', 'c. 500 BCE – 200 CE', 'Terracotta clay', 'Pierced triangular eyes & flaring nostrils'],
        ['Igbo-Ukwu', 'c. 9th Century CE', 'Leaded bronze & copper', 'Intricate insects, snail shells & Roped Pot'],
        ['Ife', '12th – 15th Century CE', 'Brass/copper & terracotta', 'Calm serene Naturalism & facial striations'],
        ['Benin', '13th – 19th Century CE', 'Brass plaques & Ivory', 'High coral-bead chokers, Idia mask, 1897 loot'],
        ['Esie', 'c. 12th – 16th Century?', 'Carved grey Soapstone', '800+ mysterious seated stone figures (Kwara)'],
        ['Owo', '15th Century CE', 'Terracotta & Ivory', 'Crossroads style uniting Ife beauty & Benin rituals'],
      ],
    },
    diagram: {
      title: 'Classical Nigerian Art Geography & Timeline',
      ascii:
        ' [NOK: 500 BCE Kaduna/Plateau Clay] ───> [ESIE: Kwara Soapstone]\n' +
        '        │                                       │\n' +
        '        v                                       v\n' +
        ' [IGBO-UKWU: 9th C Anambra] <──> [IFE: 12th C Osun] ──> [OWO] ──> [BENIN: 14th C+ Edo]',
      description: 'Across two millennia, mastery spread gracefully between terracotta valleys, Anambra smiths, Ife casters, and Benin royal guilds.',
    },
    workedExamples: [
      {
        problem: 'An archaeologist unearths two broken ancient Nigerian heads: Head X is hollow fired clay with bold D-shaped/triangular pierced eyes and flared nostrils; Head Y is cast smooth gleaming brass showing lifelike cheeks, fine vertical scar lines across face, and small crown pinholes around hairline. Identify BOTH cultures cleanly!',
        steps: [
          'Head X: Hollow clay + pierced triangular/D-shaped eyes = NOK TERRACOTTA (Plateau/Kaduna belt, ~500 BCE–200 CE)!',
          'Head Y: Cast gleaming brass + calm serene realism + parallel facial striations + hairline crown holes = IFE NATURALISTIC BRONZE (Ile-Ife, ~12th–15th C)!',
        ],
        answer: 'Head X = Nok Terracotta; Head Y = Ife Classical Brass.',
      },
      {
        problem: 'Identify the iconic ancient ivory pendant worn on the Oba’s waist that became the official emblem of FESTAC ’77 in Lagos, and state which 1897 event took it away.',
        steps: [
          '1. Emblem of FESTAC ’77 = 16th-century Ivory Waist Mask of Queen Mother **Idia** (mother of Oba Esigie) from Benin Kingdom!',
          '2. Seized during the **1897 British Punitive Expedition** into Benin City.',
        ],
        answer: 'Queen Mother Idia Ivory Mask (Benin); looted in the 1897 British Expedition.',
      },
    ],
    keyPoints: [
      'Nok (c. 500 BCE–200 CE) is Sub-Saharan Africa’s oldest figurative terracotta tradition—spotted by pierced triangular eyes.',
      'Igbo-Ukwu (9th century) excels in ultra-intricate leaded bronze/copper lost-wax castings like the Roped Pot.',
      'Ife (12th–15th century) defines serene African Naturalism with striated brass/terracotta royal busts.',
      'Benin court art crafted royal coral-beaded brass heads, wall plaques, and the Queen Idia ivory mask until the 1897 British raid.',
      'Esie (Kwara) preserves 800+ soapstone figures, while Owo bridges Ife realism and Benin iconography.',
    ],
    topicSummary:
      'Nigeria’s ancient art heritage spans two millennia—evolving from Nok perforated terracottas and intricate Igbo-Ukwu copper-bronzes to serene Ife Naturalism, Benin royal plaques and Queen Idia ivory, Owo fusions, and mystical Esie soapstones.',
    practiceQuestions: [
      { question: 'Name the two diagnostic physical features identifying almost every Nok Terracotta head.', answer: 'Hollow cylindrical firing structure with bold pierced triangular or D-shaped eye openings (plus flared nostrils/ornate hair).', explanation: 'Hole openings vented expanding air during firing.' },
      { question: 'Which 9th-century Anambra tradition pioneered ornate copper-bronze lost-wax casting, exemplified by the "Roped Vase"?', answer: 'Igbo-Ukwu Culture (excavated by Thurstan Shaw).', explanation: 'Predates Ife and Benin metalwork by centuries.' },
      { question: 'Distinguish visually between a classical Ife Bronze Head and a later Benin Commemorative Brass Head.', answer: 'Ife heads feature soft lifelike naturalism, uncovered neck/shoulder realism, and parallel facial striations; Benin heads wear tall stacked coral-bead chin collars supporting ivory tusks and bold stylized royal scale.', explanation: 'Reflects shift from naturalism to sacred royal court prestige.' },
      { question: 'What tragic 1897 historical event scattered thousands of Benin Bronzes into foreign museums?', answer: 'The 1897 British Punitive Expedition / invasion of Benin Kingdom.', explanation: 'Nigeria continues securing international restitutions today.' },
      { question: 'In which Nigerian State are over 800 mysterious carved Soapstone statues housed?', answer: 'Kwara State (Esie Museum / Sacred Grove).', explanation: 'Largest collection of carved soapstone figures in Africa.' },
      { question: 'Which historic Benin ivory sculpture served as the symbol of FESTAC ’77?', answer: 'The 16th-century Ivory Pendant Mask of Queen Mother Idia.', explanation: 'Depicts carved miniature Portuguese mudfish/heads along her tiara.' },
    ],
  },
  {
    id: 'sss-visual-arts-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'Second Term',
    order: 15,
    title: 'Modern Nigerian Art Pioneers',
    summary: 'Father of Modern Nigerian Art (Aina Onabolu), Kenneth Murray & Early Modernists, Ben Enwonwu ("Anyanwu" & "Tutu"), The Zaria Art Society ("Natural Synthesis" — Uche Okeke, Bruce Onobrakpeya, Yusuf Grillo, Demas Nwoko), Oshogbo School (Twins Seven-Seven), and Contemporary Icons.',
    readMinutes: 16,
    notes: [],
    introduction:
      'In the early 1900s, colonial British tutors insisted Africans could ONLY carve wooden masks and never master oil portraiture! One defiant Lagos scholar—Chief Aina Onabolu—proved them utterly wrong by painting hyper-realistic oil portraits, launching a century-long renaissance crowned by Ben Enwonwu, the revolutionary Zaria Rebels, and global contemporary legends!',
    definitions: [
      { term: 'Aina Onabolu (1882–1963)', meaning: 'Revered "Father of Modern Nigerian Art"—self-taught Lagos academic realist portraitist who sailed to London/Paris (1920), returned to lobby the colonial government to introduce Fine Art into Nigerian secondary schools!' },
      { term: 'Ben Enwonwu (1917–1994)', meaning: 'Africa’s towering post-independence modernist master—sculptor of iconic bronze "Anyanwu" (Awakening sun statue outside Lagos Museum & UN HQ!) and painter of long-lost royal "Tutu" ("African Mona Lisa").' },
      { term: 'Zaria Art Society ("Zaria Rebels", 1958)', meaning: 'Student group at Nigerian College of Arts, Science & Technology (Zaria) advocating "Natural Synthesis"—fusing elite Western technical mastery smoothly with authentic Nigerian Uli, Nsibidi, folklore, and bronze traditions!' },
      { term: 'Natural Synthesis (Uche Okeke)', meaning: 'Creative philosophy Rejecting blind European mimicry AND stale antique copying—instead harmonizing Western art grammar seamlessly with Igbo Uli line elegance, Yoruba blues, and northern architecture!' },
      { term: 'Osogbo Art Movement (1960s)', meaning: 'Informal experimental workshop founded by Ulli Beier, Georgina Beier & Susanne Wenger nurturing self-taught folk masters like Twins Seven-Seven, Jimoh Buraimoh (bead paintings!), and Nike Davies-Okundaye!' },
    ],
    formulas: [
      { label: 'Generational Torch Relay of Modern Nigerian Art', expression: 'Aina Onabolu (1920 Academic Pioneer) ─▶ Ben Enwonwu (Synthesis Giant) ─▶ Zaria Art Society 1958 (Natural Synthesis!) ─▶ Osogbo & Global Contemporary', notes: 'Wait: Akinola Lasekan was ALSO a great pioneer realist & first Nigerian political newspaper cartoonist!' },
      { label: 'Natural Synthesis Equation (Zaria Rebels)', expression: 'Modern Academic Technique (Oil/Etching/Sculpture) + Indigenous Heritage (Uli / Folklore / Adire) = Authentic Modern Nigerian Art!', notes: 'Key Zaria names to memorize: Uche Okeke, Yusuf Grillo, Bruce Onobrakpeya, Demas Nwoko!' },
    ],
    sections: [
      {
        heading: 'From Aina Onabolu’s Petition to Ben Enwonwu’s Global Fame',
        paragraphs: [
          'Before 1922, British schools taught zero art classes in Lagos! **Chief Aina Onabolu** proved mastery painting crisp Lagos notables ("Spencer Savage", 1906) AND petitioned London successfully—bringing British tutor **Kenneth Murray** (who later championed preserving Nigerian traditional heritage alongside training young **Ben Enwonwu** and **C.C. Ibeto**!).',
          '**Ben Enwonwu** bridged worlds gloriously: sculpting Queen Elizabeth II, crowning the National Museum Lagos courtyard with soaring **Anyanwu**, capturing vibrant dancing **Ogolo** spirits, and painting iconic **Tutu** (rediscovered in London in 2018!). Meanwhile, **Akinola Lasekan** painted rich everyday market realism and sharp nationalist anti-colonial cartoons in the *West African Pilot*!',
        ],
      },
      {
        heading: 'Zaria Rebels ("Natural Synthesis"), Nsukka & Osogbo',
        paragraphs: [
          'On the eve of Independence (1958–1961), young Zaria art students—**Uche Okeke** (later transforming UNN Nsukka into the famous swirling **Uli School** alongside El Anatsui!), **Yusuf Grillo** (cool cobalt-blue Yoruba elongated figures!), **Bruce Onobrakpeya** (etchings, deep Plastographs & Agbarha-Otor Harmattan Workshops!), and architect-sculptor **Demas Nwoko**—rejected boring still-life apples for "Natural Synthesis"! Simultaneously in the South-West, **Osogbo workshops** unleashed **Twins Seven-Seven’s** fantastical pen-and-wash legends, **Jimoh Buraimoh’s** dazzling glued glass-bead canvases, and **Chief Nike Davies-Okundaye’s** international Adire revival!',
        ],
      },
    ],
    typesList: [
      { name: 'Early Academic Pioneers (1900–1950)', description: 'Aina Onabolu (Father of Modern Art), Akinola Lasekan (Cartoons/Realism), Kenneth Murray (Art Teacher).', example: 'Onabolu fought to establish formal Art curriculum in Nigerian schools.' },
      { name: 'Zaria Art Society ("Natural Synthesis")', description: 'Uche Okeke, Yusuf Grillo, Bruce Onobrakpeya, Demas Nwoko, Simon Okeke.', example: 'Elongated serene cool blue musicians by Yusuf Grillo ("Drummer").' },
      { name: 'Osogbo & Contemporary Icons', description: 'Twins Seven-Seven, Jimoh Buraimoh, Nike Davies-Okundaye, El Anatsui, Peju Alatise, Njideka Akunyili Crosby.', example: 'El Anatsui weaving flattened recycled bottle tops into shimmering golden wall tapestries!' },
    ],
    characteristics: [
      'Aina Onabolu stressed disciplined perspective, anatomy, and oil portrait accuracy.',
      'Zaria Rebels harmonized Western drawing discipline with living local motifs (Uli, Yoruba carvings, Nok terra-cotta).',
      'Nsukka School excels in lyrical curving Igbo **Uli** body/wall-painting calligraphy.',
      'Osogbo bypassed stiff university entrance exams—thriving on fearless vibrant folklore colour and beadwork.',
    ],
    advantages: [
      'Placed contemporary Nigerian paintings and tapestries atop Venice Biennale, Tate Modern, and record auctions.',
      'Established Nigeria’s thriving Fine Art & Industrial Design departments at ABU Zaria, UNN Nsukka, Yaba Tech, and OAU Ife.',
      'Harmattan Workshops (founded by Bruce Onobrakpeya) mentor young Nigerian artists annually.',
    ],
    disadvantages: [
      'Lack of abundant domestic public museum acquisition budgets sends top contemporary Nigerian works abroad.',
      'Forgery rings target deceased legends like Ben Enwonwu and Yusuf Grillo without strict provenance authentication.',
      'Early colonial dismissal left persistent family bias discouraging youths from picking Fine Art.',
    ],
    table: {
      title: 'Hall of Fame: Modern Nigerian Art Pioneers',
      headers: ['Artist', 'Movement / Role', 'Signature Medium / Famous Work'],
      rows: [
        ['Aina Onabolu', 'Father of Modern Nigerian Art', 'Academic oil portraits ("Spencer Savage"); school art curriculum'],
        ['Akinola Lasekan', 'Pioneer Realist & Cartoonist', 'Lagos market genre paintings & West African Pilot cartoons'],
        ['Ben Enwonwu', 'Post-Colonial Master', '"Anyanwu" bronze sculpture, "Tutu" painting, "Ogolo"'],
        ['Uche Okeke', 'Zaria Rebels / Nsukka Uli Leader', 'Pen/ink folklore ("Oja"), Igbo Uli synthesis & UNN revival'],
        ['Yusuf Grillo', 'Zaria Rebel / Yabatech Dean', 'Cool cobalt-blue stained-glass-like Yoruba figures'],
        ['Bruce Onobrakpeya', 'Zaria Rebel / Print Master', 'Deep Etchings, Plastographs & Agbarha-Otor Workshops'],
        ['Twins Seven-Seven / Nike', 'Osogbo Workshop Masters', 'Mythological ink-wash paintings / Adire textiles & Nike Gallery'],
      ],
    },
    diagram: {
      title: 'The Zaria "Natural Synthesis" Bridge (1958)',
      ascii:
        '   [Academic Art Skills: Anatomy, Oils, Etching]\n' +
        '                      + (FUSED WITH)\n' +
        '   [Indigenous Soul: Igbo Uli Lines, Folklore, Nok, Adire]\n' +
        '                      ||\n' +
        '                      \\/\n' +
        '      [AUTHENTIC MODERN NIGERIAN ART! (Zaria -> Nsukka -> Today)]',
      description: 'Neither sterile European imitation nor frozen museum copying—living modern African voice.',
    },
    workedExamples: [
      {
        problem: 'Match each iconic Nigerian work or philosophy cleanly to its creator: (a) "Anyanwu" bronze & "Tutu" portrait; (b) "Natural Synthesis" manifesto & Nsukka Uli revival; (c) Father of Modern Nigerian Art; (d) First Nigerian newspaper political cartoonist.',
        steps: [
          '(a) "Anyanwu" & "Tutu" -> Ben Enwonwu.',
          '(b) "Natural Synthesis" & Uli -> Uche Okeke (Zaria Art Society / UNN).',
          '(c) Father of Modern Nigerian Art -> Chief Aina Onabolu.',
          '(d) First newspaper cartoonist -> Akinola Lasekan.',
        ],
        answer: '(a) Ben Enwonwu; (b) Uche Okeke; (c) Aina Onabolu; (d) Akinola Lasekan.',
      },
      {
        problem: 'Contrast the formal Zaria Art Society training path against the 1960s Osogbo Art Movement.',
        steps: [
          '1. Zaria Rebels were university-trained fine art students deliberately synthesizing European academic perspective/etching with local African motifs.',
          '2. Osogbo Workshop artists (Twins Seven-Seven, Jimoh Buraimoh, Muraina Oyelami) had zero formal academic training—creating spontaneous colourful mythological paintings, bead mosaics, and monoprints directly from Yoruba folklore!',
        ],
        answer: 'Zaria fused university academic technique with native motifs; Osogbo sparked spontaneous non-academic folk creativity.',
      },
    ],
    keyPoints: [
      'Chief Aina Onabolu is revered as Father of Modern Nigerian Art for pioneering oil portraiture and securing school art education.',
      'Ben Enwonwu sculpted iconic "Anyanwu" and painted celebrated "Tutu".',
      'Zaria Art Society ("Zaria Rebels", 1958) championed "Natural Synthesis"—led by Uche Okeke, Yusuf Grillo, Bruce Onobrakpeya, and Demas Nwoko.',
      'Nsukka School flourished around curving Igbo Uli art; Yabatech shone through Grillo’s stained-glass blues.',
      'Osogbo Workshop produced visionary self-taught icons like Twins Seven-Seven, Jimoh Buraimoh, and Nike Davies-Okundaye.',
    ],
    topicSummary:
      'Modern Nigerian Art evolved boldly from Aina Onabolu’s academic struggle and Ben Enwonwu’s iconic "Anyanwu" & "Tutu", through the 1958 Zaria Art Society’s "Natural Synthesis" and Osogbo’s vibrant folklore workshops, into global contemporary renown.',
    practiceQuestions: [
      { question: 'Who is recognized as the "Father of Modern Nigerian Art" and what historic educational milestone did he champion?', answer: 'Chief Aina Onabolu — fought to introduce formal Fine Art instruction into Nigerian secondary schools in the 1920s.', explanation: 'Mentored generations of early modernists.' },
      { question: 'Explain the philosophy of "Natural Synthesis" coined by the Zaria Art Society in 1958.', answer: 'Combining rigorous Western academic art techniques (perspective, oils, etching) harmoniously with indigenous Nigerian visual motifs, myths, and crafts (such as Uli and Adire).', explanation: 'Core independence-era artistic declaration.' },
      { question: 'Name FOUR prominent members of the Zaria Art Society ("Zaria Rebels").', answer: 'Uche Okeke, Bruce Onobrakpeya, Yusuf Grillo, and Demas Nwoko (also Simon Okeke / Jimoh Akolo).', explanation: 'Shaped every major Nigerian university art faculty.' },
      { question: 'Which famous bronze statue stands welcoming visitors outside the National Museum Onikan, Lagos (and UN HQ) — and who sculpted it?', answer: '"Anyanwu" (The Awakening), sculpted by Ben Enwonwu.', explanation: 'Tribute to rising independent Nigerian spirit.' },
      { question: 'What distinctive medium made Osogbo artist Jimoh Buraimoh famous internationally?', answer: 'Vibrant textured "Bead Paintings" gluing tiny colourful glass/plastic beads onto painted plywood alongside Yoruba figures.', explanation: 'Modern innovation of royal Yoruba beading!' },
      { question: 'Identify the indigenous Igbo traditional body-and-wall drawing style revived cleanly by Uche Okeke at UNN Nsukka.', answer: 'Uli (Igbo fluid asymmetrical calligraphic curves & motifs).', explanation: 'Inspired decades of Nsukka paintings and sculptures.' },
    ],
  },
  {
    id: 'sss-visual-arts-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'Second Term',
    order: 16,
    title: 'World Art Movements Overview',
    summary: 'Prehistoric Caves -> Egypt (Frontal Canon) -> Classical Greek/Roman -> Renaissance (Da Vinci/Michelangelo) -> Impressionism (Light!) -> Cubism (Picasso + African Masks!) -> Surrealism & Abstract Pop.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Why did ancient Egyptian kings pose sideways from waist-up yet face chests square forward, why did Claude Monet paint fuzzy haystacks outside in sunlight, and HOW did carved African masks spark Pablo Picasso’s geometric Cubism revolution in Paris? Touring World Art Movements reveals how every era mirrors humanity’s changing science, faith, and eyes!',
    definitions: [
      { term: 'Prehistoric Cave Art', meaning: 'Ice-age charcoal/ochre hunting murals hidden inside deep caverns (Lascaux France, Altamira Spain, plus Sahara Tassili n’Ajjer rock art!) painted for hunting/ritual vitality.' },
      { term: 'Renaissance ("Rebirth", 14th–16th C)', meaning: 'European flowering centered in Italy (Leonardo da Vinci, Michelangelo, Raphael) mastering Linear Perspective, human anatomy, and Chiaroscuro realism.' },
      { term: 'Impressionism (1870s France)', meaning: 'Outdoor ("Plein Air") broken-brushstroke revolution led by Claude Monet & Renoir capturing fleeting natural sunlight colour reflections instead of stiff studio outlines!' },
      { term: 'Cubism (1907 — Picasso & Braque)', meaning: 'Shattering single-angle perspective to show FRONT + SIDE angles simultaneously in fractured geometric cubes—deeply inspired by carved West/Central African masks!' },
      { term: 'Surrealism & Pop Art', meaning: 'SURREALISM (Salvador Dalí) paints uncanny dream-world paradoxes (melting clocks!); POP ART (Andy Warhol) turns everyday soup cans, comics, and celebrity billboards into vivid screenprints!' },
    ],
    formulas: [
      { label: 'Major Global Style Timeline', expression: 'Caves ─▶ Egypt/Greece ─▶ Renaissance (Realism!) ─▶ Impressionism (Light!) ─▶ Cubism (African-Inspired Geometry!) ─▶ Surrealism & Pop!', notes: 'Notice how cameras (1839) freed artists from copying photographic faces—launching Impressionism & Abstract invention!' },
      { label: 'Africa’s Pivotal Gift to Modern Art', expression: 'Fang / Baule / Dan Carved Masks ─▶ Studied by Pablo Picasso & Matisse (1907) ─▶ Ignited CUBISM & Modern Abstraction!', notes: 'Modern Western art owes its geometric breakthrough directly to classic African sculptural abstraction!' },
    ],
    sections: [
      {
        heading: 'From Ancient Canons Through Renaissance Realism',
        paragraphs: [
          'Ancient **Egyptian Art** prioritized eternal order over fleeting snapshot cameras—drawing Pharaohs in **Hierarchical Scale** (giant kings beside tiny servants) using **Composite Profile** (head side-profile, eye front-on, chest front-on, both legs striding sideways!). Classical **Greece & Rome** liberated marble statues into lifelike idealized Contrapposto balance.',
          'After medieval flat religious mosaics, the **High Renaissance** unleashed **Leonardo da Vinci** (*Mona Lisa* soft *sfumato* shading, *The Last Supper* 1-point perspective) and **Michelangelo** (*David* marble anatomy, Sistine Chapel ceiling).',
        ],
      },
      {
        heading: 'Camera Shock -> Impressionism, African-Inspired Cubism & Beyond',
        paragraphs: [
          'Once photography arrived in the 1840s, painters asked: "Why compete with a 1-second lens?" **Impressionists** (Monet, Degas, Renoir) dashed outside with portable paint tubes painting quick shimmering light with unblended colourful dabs! Soon **Post-Impressionist** Van Gogh swirled starry emotion (*Starry Night*), and by **1907**, **Pablo Picasso** (*Les Demoiselles d’Avignon*) studied African masks in Paris—replacing dull Western shading with bold angular **Cubism**, paving the road straight to **Expressionism** (raw emotion), **Surrealism** (Freudian dreams), **Abstract Expressionism** (drip energy), and **Pop Art**!',
        ],
      },
    ],
    typesList: [
      { name: 'Ancient & Classical Traditions', description: 'Prehistoric Rock Art, Egyptian Tomb Relief, Greek Contrapposto & Parthenon.', example: 'Tassili n’Ajjer rock giraffes (Sahara) & Roman arches.' },
      { name: 'Renaissance & Realism', description: 'Scientific anatomy, 1-point vanishing depth, lifelike sfumato oil portraiture.', example: 'Leonardo da Vinci’s "Mona Lisa" & Michelangelo’s "David".' },
      { name: 'Modernist Revolutions (1870–1970)', description: 'Impressionism, Expressionism, Cubism, Surrealism, Pop Art.', example: 'Picasso’s Cubism born directly alongside African mask geometry!' },
    ],
    characteristics: [
      'Egyptian composite view always aims the single eye straight at viewers even on a sideways head.',
      'Impressionists avoided muddy tube blacks—painting snow shadows purple and blue!',
      'Cubism flattens depth cleanly to display side ear + front nose simultaneously on one face.',
      'Surrealism draws dream objects with razor-sharp realism inside impossible floating gravity.',
    ],
    advantages: [
      'Studying world movements sharpens critical thinking on HOW society and technology reshape art.',
      'Recognizing Africa’s decisive impact on Cubism counters outdated Eurocentric textbooks.',
      'Exposes young artists to vast tools—from precise Renaissance anatomy to fearless abstract colour.',
    ],
    disadvantages: [
      'Confusing Impressionism ("fuzzy fleeting sunlight") with Expressionism ("distorted raw emotion") mixes two distinct vibes.',
      'Copying famous European canvases without appreciating local heritage delays original creative voice.',
      'Dismissing modern Abstract art carelessly as "a kid’s splash" overlooks rigorous design discipline behind great abstraction.',
    ],
    table: {
      title: 'Quick Reference: Landmark World Art Movements',
      headers: ['Movement', 'Key Era / Place', 'Hallmark Visual Trait', 'Notable Artist(s)'],
      rows: [
        ['Egyptian Canon', 'c. 3000–30 BCE', 'Hierarchical scale + sideways/frontal composite body', 'Royal tomb artisans (Nefertiti, Tutankhamun)'],
        ['Renaissance', '14th–16th C Italy', 'Linear perspective, human anatomy, chiaroscuro', 'Leonardo da Vinci, Michelangelo, Raphael'],
        ['Impressionism', '1870s–1880s France', 'Outdoor dappled sunlight, rapid broken brush strokes', 'Claude Monet, Pierre-Auguste Renoir, Degas'],
        ['Cubism', '1907–1920s Paris', 'Fractured cubes, multiple angles at once (African mask cue!)', 'Pablo Picasso, Georges Braque'],
        ['Surrealism', '1920s–1940s', 'Dreamlike irrational illusions painted sharply real', 'Salvador Dalí, René Magritte'],
        ['Pop Art', '1950s–1960s UK/US', 'Bold comic dots, bright adverts, soup cans, consumer icons', 'Andy Warhol, Roy Lichtenstein'],
      ],
    },
    diagram: {
      title: 'Shift From Renaissance Single Window -> Fractured Cubism',
      ascii:
        ' RENAISSANCE (1450):  [1 Fixed Camera Eye] ──> (Exact Realistic 1-Point Room)\n' +
        ' IMPRESSIONISM (1874): [Outdoor Painter Eye] ──> (Dappled Loose Sunlight Colour!)\n' +
        ' CUBISM (1907):       [Walking Around Subject!] ──> (Front + Side Angles Fused Together!)',
      description: 'Each modern movement peeled back one rigid convention to explore light, geometry, or dream psychology.',
    },
    workedExamples: [
      {
        problem: 'How did the invention of Photography around 1839 indirectly trigger Impressionism and Cubism?',
        steps: [
          '1. Previously, wealthy nobles paid oil painters strictly to record exact likenesses and historical battles.',
          '2. Once cheap black-and-white cameras captured exact faces in seconds, forward-thinking artists stopped copying outer photographic reality—pivoting boldly to vibrant dappled sunlight (Impressionism), raw personal emotion (Expressionism), and multi-angle mask geometry (Cubism)!',
        ],
        answer: 'Cameras took over literal optical recording, freeing painters to explore pure light, emotion, and multi-angle abstraction.',
      },
      {
        problem: 'Identify THREE classic features visible on an ancient Egyptian limestone wall relief depicting a Pharaoh beside three tiny field workers.',
        steps: [
          '1. Hierarchical Scale: Pharaoh drawn towering twice as tall as small servants solely to signal divine rank!',
          '2. Composite Pose: Head & striding legs shown in crisp side-profile while eye & broad chest turn flatly toward viewers.',
          '3. Flat Register Bands & Hieroglyphs: Arranged neatly along horizontal ground strips.',
        ],
        answer: 'Hierarchical scale sizing, side/front composite torso, and neat horizontal narrative registers.',
      },
    ],
    keyPoints: [
      'Egyptian art uses Hierarchical Scale and Composite Pose; Greek/Roman art champions idealized anatomical Contrapposto.',
      'The Italian Renaissance (Da Vinci, Michelangelo) perfected scientific Perspective, Chiaroscuro, and Sfumato.',
      'Impressionists (Monet, Renoir) painted outdoors capturing fleeting sunlight sparkles without dark outlines.',
      'Pablo Picasso and Georges Braque launched Cubism (1907) deeply inspired by the stylized geometry of carved African masks.',
      'Surrealism (Dalí) depicts crisp irrational dreams, while Pop Art (Warhol) elevates billboards and consumer goods.',
    ],
    topicSummary:
      'World Art History flows logically from cave hunting magic, Egyptian composite order, and Renaissance realism into camera-triggered modern movements—Impressionist light, African-inspired Cubist geometry, Surrealist dreams, and Pop consumer icons.',
    practiceQuestions: [
      { question: 'What is "Hierarchical Scale" in ancient Egyptian art (and also found in Benin plaques!)?', answer: 'Sizing figures according to social/spiritual importance rather than real physical distance—drawing kings much larger than attendants.', explanation: 'Visual symbol of authority.' },
      { question: 'Name the three towering masters of the Italian High Renaissance.', answer: 'Leonardo da Vinci, Michelangelo Buonarroti, and Raphael Sanzio.', explanation: 'Defined Western perspective and anatomical mastery.' },
      { question: 'Why did Impressionists paint quickly outdoors ("en plein air") using bright unblended dabs instead of mixing grey in dark studios?', answer: 'To capture real flickering natural sunlight reflections directly on water, snow, and grass before light shifted.', explanation: 'Made shadows colourful violet/blue instead of black.' },
      { question: 'How did traditional carved African masks influence Pablo Picasso’s birth of Cubism?', answer: 'Studying Fang, Dan, and Baule masks showed Picasso how bold simplified geometric planes communicate fierce vitality without literal European realism.', explanation: 'Sparked 1907 "Les Demoiselles d’Avignon".' },
      { question: 'Distinguish concisely between Surrealism and Pop Art.', answer: 'Surrealism explores uncanny dream worlds and subconscious paradoxes (e.g., Dalí’s melting clocks); Pop Art boldly appropriates everyday consumer products, comic strips, and celebrity icons (Warhol).', explanation: 'Inner dreams vs outer mass media.' },
      { question: 'Define Leonardo da Vinci’s famous painting term "Sfumato".', answer: 'Blending soft smoke-like tonal transitions imperceptibly between light and shadow without sharp borders—famously giving the "Mona Lisa" her mysterious gentle smile.', explanation: 'Italian literally meaning "vanished like smoke".' },
    ],
  },
];
