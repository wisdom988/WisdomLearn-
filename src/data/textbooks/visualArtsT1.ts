import type { ExtraSubjectTopic } from '../../types';

export const VISUAL_ARTS_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-visual-arts-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'First Term',
    order: 1,
    title: 'Drawing, Perspective & Shading',
    summary: 'Foundation of Fine Art Drawing, Pencil Grades (9H to 9B), Shading Techniques (Hatching, Cross-Hatching, Stippling, Chiaroscuro), Light/Shadow Anatomy, and Depth Intro.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every towering sculpture, silk batik cloth, and movie poster begins with one timeless superpower: drawing! Learning to control pencil weights from crisp 2H construction lines to velvety 6B shadows—plus reading where sunlight strikes vs recedes—transforms flat 2D paper shapes into solid three-dimensional forms.',
    definitions: [
      { term: 'Drawing', meaning: 'Act of expressing form, contour, light, space, and emotion on a 2D surface using line, tone, and mark-making tools (graphite, charcoal, ink, pastel).' },
      { term: 'Chiaroscuro (Value / Tone)', meaning: 'Italian for "light-dark"—gradual tonal shading from bright highlights to deep shadows giving roundness and dramatic 3D volume to painted/drawn objects.' },
      { term: 'Pencil Grading Scale (H vs B)', meaning: 'H (Hard/Light graphite: 2H, 4H) leaves crisp pale technical marks; HB sits balanced mid-way; B (Black/Soft: 2B, 4B, 6B, 8B) lays rich dark expressive shading.' },
      { term: 'Contour vs Gesture Drawing', meaning: 'CONTOUR traces slow careful outer edges and internal surface ridges; GESTURE captures quick 30-second movement energy across the whole pose.' },
      { term: 'Five Parts of Light & Shadow', meaning: '1. Highlight (brightest reflection), 2. Halftone (mid light), 3. Core Shadow (darkest band on turning curve), 4. Reflected Light (soft bounce along back edge), 5. Cast Shadow (dark shadow thrown onto floor).' },
    ],
    formulas: [
      { label: 'Core Shading Transition', expression: 'Highlight ─▶ Halftone ─▶ Core Shadow ─▶ Reflected Light ─▶ Cast Shadow', notes: 'Never make the very back outer rim solid black—leaving faint Reflected Light makes spheres pop off paper!' },
      { label: 'Pencil Selection Logic', expression: 'Light Construction Frame (2H/HB) ─▶ Structural Contours (2B) ─▶ Deep Shadows (4B/6B/Charcoal)', notes: 'Press lightly with HB first so mistakes erase without ugly paper grooves!' },
    ],
    sections: [
      {
        heading: 'Mastering Shading Techniques & Mark-Making',
        paragraphs: [
          'Artists create tone four distinct ways: HATCHING (clean parallel lines layered closer together for darkness), CROSS-HATCHING (overlapping angled line grids building dramatic ink depth), STIPPLING/POINTILLISM (dense clusters of tiny ink dots), and SMOOTH BLENDING / SMUDGING (gradual graphite tonal washes using paper tortillons).',
          'Beginners make one classic mistake: smudging grey dirt everywhere with sweaty fingertips! Instead, rest a clean sheet under your palm and build smooth crisp tonal steps from soft side-angled pencil strokes.',
        ],
      },
      {
        heading: 'Introductory Spatial Depth & Perspective',
        paragraphs: [
          'Even before vanishing points, five quick illusions inject depth instantly: Overlapping (foreground mango hides part of distant pot), Diminishing Size (trees shrink down distant roads), Vertical Placement (higher objects on flat tables read farther away), Atmospheric Blur (fainter hazy contrast on distant mountains), and Linear Foreshortening.',
        ],
      },
    ],
    typesList: [
      { name: 'Dry Drawing Media', description: 'Graphite pencils (2H–8B), willow/compressed charcoal, chalk pastel, coloured pencils.', example: 'Charcoal + kneaded eraser excels at bold dramatic portrait studies.' },
      { name: 'Wet Drawing Media', description: 'Fountain/India ink pens, bamboo nibs, thinned wash brushes.', example: 'Pen-and-ink cross-hatching for fine architectural sketches.' },
      { name: 'Expressive Shading Methods', description: 'Hatching, Cross-hatching, Stippling, Scribbling/Scumbling, Blending.', example: 'Contour cross-hatching curves along clay pots to emphasize round ribs.' },
    ],
    characteristics: [
      'Always sketch broad outer proportion shapes lightly with HB before sharpening tiny eye/petal details.',
      'Cast shadows look darkest right beneath the touching object and soften gently outward.',
      'Curved hatching lines ("cross-contour") convey cylindrical roundness far better than flat diagonal strokes.',
      'Reflected light lifts 3D spheres magically away from dark table backgrounds.',
    ],
    advantages: [
      'Trains sharp visual observation across engineering, fashion, painting, and architecture.',
      'Requires inexpensive tools (sketchpad, HB/2B/6B pencils, eraser) accessible everywhere.',
      'Cross-hatching & stippling reproduce cleanly in black-and-white textbooks and newspapers.',
    ],
    disadvantages: [
      'Over-blending with oily fingers smears messy shiny patches across cotton paper.',
      'Dark soft 6B charcoal smudges easily in transit unless sprayed gently with fixative.',
      'Pressing too heavily with 2H dents paper permanently so erasures leave ugly ghosts.',
    ],
    table: {
      title: 'Graphite Pencil Grades & Visual Shading Techniques',
      headers: ['Tool / Method', 'Tone Output', 'Best Drawing Role'],
      rows: [
        ['2H – H Pencil', 'Crisp pale fine silver-grey', 'Light guidelines, ruler blueprints, construction frames'],
        ['HB Pencil', 'Medium versatile neutral', 'Everyday writing, initial layout outlines & sketch checks'],
        ['2B – 4B Pencil', 'Smooth rich dark', 'Primary still-life contours, halftones, tonal shading'],
        ['6B – 8B / Charcoal', 'Velvety deep obsidian', 'Core shadows, cast shadows, dramatic drapery folds'],
        ['Cross-Hatching / Stippling', 'Crisp textural ink grids/dots', 'Pen illustrations, crisp comic & print art'],
      ],
    },
    diagram: {
      title: 'Five Light-and-Shadow Zones on a Clay Pot',
      ascii:
        '  SUN ──\\        (1. Bright Highlight)\n' +
        '         v   . - - - .\n' +
        '           /  [  *  ]  \\    <- (2. Smooth Halftone)\n' +
        '          |  [//////]   |   <- (3. Darkest Core Shadow Band)\n' +
        '           \\  [ . . ]  /    <- (4. Subtle Reflected Light Rim!)\n' +
        '   ─────────` - - - \'──────────\n' +
        '             (========)     <- (5. Cast Shadow Along Table)',
      description: 'Leaving soft Reflected Light along the shadowed rim prevents objects from flattening into paper.',
    },
    workedExamples: [
      {
        problem: 'A student draws a black-and-white apple sitting under a left window lamp, shades the entire right half uniformly dark grey-black, and forgets any cast shadow—making it look like a flat sticker! Identify 3 Chiaroscuro fixes.',
        steps: [
          '1. Leave a crisp Highlight spot on the top-left curve facing the window lamp.',
          '2. Grade tone smoothly from Halftone -> darkest Core Shadow curve -> subtle lighter Reflected Light bounce right along the far right table rim!',
          '3. Draw a soft-edged Cast Shadow stretching rightward across the table touching the apple’s base!',
        ],
        answer: 'Add a top-left Highlight, Core-to-Reflected tonal turn, and table Cast Shadow rightward.',
      },
      {
        problem: 'Order these five drawing tools from HARDEST/LIGHTEST mark to SOFTEST/DARKEST mark: 2B, 4H, 6B, HB, 2H.',
        steps: [
          'Hard series goes down from highest H (4H -> 2H) -> neutral HB -> upward through B series (2B -> 6B).',
        ],
        answer: '4H -> 2H -> HB -> 2B -> 6B.',
      },
    ],
    keyPoints: [
      'Graphite grades scale from hard pale H pencils through neutral HB to soft velvety dark B pencils.',
      'Chiaroscuro builds 3D form via five zones: Highlight, Halftone, Core Shadow, Reflected Light, and Cast Shadow.',
      'Four classic shading methods are Hatching, Cross-Hatching, Stippling, and Smooth Tonal Blending.',
      'Draw light construction geometry first; layer deep darks only after proportions lock accurately.',
      'Overlapping, size scaling, and vertical spacing add depth even without ruler grids.',
    ],
    topicSummary:
      'Sound drawing mastery unites graded pencils (2H–8B), patient light-to-dark Chiaroscuro observation (including subtle reflected light), deliberate hatching/stippling textures, and simple spatial depth cues.',
    practiceQuestions: [
      { question: 'What does "H" stand for on a 2H pencil vs "B" on a 6B pencil?', answer: 'H stands for Hard/Light graphite (narrow pale strokes); B stands for Black/Soft graphite (rich dark tonal shading).', explanation: 'Higher numbers amplify hard or soft intensity.' },
      { question: 'List the five tonal light/shadow zones visible on a curved sphere under side lighting.', answer: 'Highlight, Halftone, Core Shadow, Reflected Light, and Cast Shadow.', explanation: 'Reflected light prevents flat silhouettes.' },
      { question: 'Define "Chiaroscuro" in fine arts.', answer: 'Bold use of strong light-and-dark tonal contrasts across a drawing or painting to model dramatic 3D volume.', explanation: 'Italian literally meaning "light-dark".' },
      { question: 'Differentiate between Hatching and Stippling.', answer: 'Hatching builds shading using closely spaced parallel lines; Stippling builds tone through varying densities of tiny dots.', explanation: 'Both avoid finger-smudge grey mud.' },
      { question: 'Why should students sketch initial still-life shapes lightly with HB/2H before shading?', answer: 'Light pencil marks erase cleanly without scarring paper tooth when correcting height or width proportions.', explanation: 'Avoids irreversible grooves and grey smudges.' },
      { question: 'Explain the visual difference between Contour drawing and Gesture drawing.', answer: 'Contour focuses slowly on crisp outer edges and internal surface ridges; Gesture sweeps fast expressive lines capturing motion and weight in seconds.', explanation: 'Gesture warms up figure artists quickly.' },
    ],
  },
  {
    id: 'sss-visual-arts-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'First Term',
    order: 2,
    title: 'Art Elements & Design Principles',
    summary: 'The 7 Elements of Art (Line, Shape, Form, Value/Tone, Colour, Texture, Space) and 7 Principles of Design (Balance, Contrast, Emphasis, Rhythm/Repetition, Unity, Proportion, Movement).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Think of cooking delicious egusi soup: Elements of Art (Line, Shape, Colour, Texture, Space, Value, Form) are your raw ingredients on the kitchen counter; Principles of Design (Balance, Contrast, Emphasis, Rhythm, Proportion, Unity) are the chef’s cooking rules turning ingredients into visual harmony instead of messy clutter!',
    definitions: [
      { term: 'Elements of Art (The Building Blocks)', meaning: 'Seven fundamental visual tools an artist places onto canvas/clay: Line, Shape, Form, Colour, Value (Tone), Texture, and Space.' },
      { term: 'Shape vs Form', meaning: 'SHAPE is flat 2D enclosed space (circle, square, adire stencil); FORM encloses 3D depth with height, width, and thickness (sphere, bronze head, pot)!' },
      { term: 'Texture (Actual vs Implied)', meaning: 'ACTUAL/TACTILE texture can be physically felt by fingertips (woven raffia, rough impasto); IMPLIED/VISUAL texture tricks eyes on smooth paper into seeing scaly tree bark or velvet!' },
      { term: 'Principles of Design', meaning: 'Guidelines organizing Elements cleanly: Balance, Contrast, Emphasis (Focal Point), Rhythm/Pattern, Proportion, Variety, and Unity/Harmony.' },
      { term: 'Negative vs Positive Space', meaning: 'POSITIVE space = main objects/figures; NEGATIVE space = meaningful breathing emptiness wrapped neatly around and between them!' },
    ],
    formulas: [
      { label: 'Universal Design Equation', expression: '7 Art Elements (Ingredients) + Organized by 7 Design Principles (Recipe) = Harmonious Artwork!', notes: 'Missing Unity yields chaos; missing Contrast/Variety yields flat boredom!' },
      { label: 'Three Modes of Visual Balance', expression: 'Symmetrical (Exact Mirror) | Asymmetrical (Unequal Visual Weight Balanced Cleanly!) | Radial (Spokes from Centre!)', notes: 'Notice a giant dark bowl on the left balances neatly against three small bright oranges on the right (Asymmetrical)!' },
    ],
    sections: [
      {
        heading: 'Unpacking the Seven Elements of Art',
        paragraphs: [
          'LINE traces energy—calm horizontals feel peaceful, bold verticals project royal pride, jagged diagonals scream drama! Combining lines encloses geometric or organic 2D SHAPES; shading adds 3D FORM; VALUE adjusts lightness/darkness; COLOUR ignites mood; TEXTURE invites touch; and SPACE arranges Foreground, Middleground, and Background comfortably.',
        ],
      },
      {
        heading: 'Organizing Elements via Design Principles',
        paragraphs: [
          'EMPHASIS locks viewers’ eyes immediately onto a Focal Point (using bright scarlet cloth amidst dull earth tones or isolating figures via Rule of Thirds). RHYTHM repeats recurring adire motifs or carved pillars gently guiding eyes across artworks without monotonous stiffness—while UNITY ties every border, font, and colour family into one cohesive statement.',
        ],
      },
    ],
    typesList: [
      { name: 'Seven Elements of Art', description: 'Line, Shape (2D), Form (3D), Space, Texture, Value, Colour.', example: 'Carved Benin ivory masks showcase deep actual surface texture.' },
      { name: 'Balance, Emphasis & Contrast', description: 'Distributing visual weight and spotlighting focal heroes cleanly.', example: 'Bright yellow gele scarf contrasting cleanly against dark indigo attire.' },
      { name: 'Rhythm, Proportion & Unity', description: 'Visual beat, harmonious relative sizing, and unified cohesion.', example: 'Graduated beaded necklaces stepping neatly in harmonious size ratios.' },
    ],
    characteristics: [
      'Shape has height + width (2D); Form adds depth (3D).',
      'Negative space is NEVER "empty wasted paper"—it frames positive forms so compositions breathe.',
      'Asymmetrical balance feels far livelier and more modern than stiff mirror symmetry.',
      'Contrast (light vs dark, rough vs smooth, giant vs tiny) prevents artworks from turning bland.',
    ],
    advantages: [
      'Provides universal diagnostic vocabulary for critiquing paintings, textiles, posters, and ceramics.',
      'Rule of Thirds + Focal Emphasis turns clumsy snapshots into striking compositions.',
      'Balancing Rhythm with Contrast creates excitement without visual noise.',
    ],
    disadvantages: [
      'Slapping excessive clashing fonts, patterns, and neon tints ruins Unity fast.',
      'Symmetrical dead-centre layouts look static for action sports or market scenes.',
      'Forgetting Negative Space cramps posters into illegible walls of ink.',
    ],
    table: {
      title: 'Elements of Art vs Principles of Design Reference',
      headers: ['Art Elements (Ingredients)', 'Core Role', 'Design Principles (Recipe)', 'Core Role'],
      rows: [
        ['Line & Shape', 'Paths & 2D enclosures', 'Balance', 'Visual weight stability (Sym/Asym/Radial)'],
        ['Form & Space', '3D volume & foreground/background', 'Emphasis (Focal Point)', 'Spots viewer’s main hero first'],
        ['Value & Colour', 'Lightness/darkness & hue mood', 'Contrast & Variety', 'Crisp visual difference stopping boredom'],
        ['Texture', 'Actual feel or implied surface grit', 'Rhythm, Proportion & Unity', 'Visual tempo, scale & whole cohesion'],
      ],
    },
    diagram: {
      title: 'Rule of Thirds Focal Point Grid (Asymmetrical Balance)',
      ascii:
        ' +---------+---------+---------+\n' +
        ' |         |         |         |\n' +
        ' |-----(*) |---------+---------|\n' +
        ' | Focal   |         |         |\n' +
        ' |---------+---------+--(small)|\n' +
        ' |         |         |balance! |\n' +
        ' +---------+---------+---------+',
      description: 'Placing focal heroes on grid intersections instead of dead-centre adds natural energy.',
    },
    workedExamples: [
      {
        problem: 'Identify THREE Art Elements and THREE Design Principles present in an Adire indigo-and-white patterned wrapper showing spiral snail shells alternating with bold horizontal stripes centered around a giant sun medallion.',
        steps: [
          'Art Elements: LINE (spiral coils & horizontal stripes), SHAPE (2D circular sun/spiral shapes), COLOUR (deep indigo blue vs crisp white)!',
          'Design Principles: RADIAL BALANCE (spokes around sun medallion), RHYTHM/REPETITION (alternating shell motifs), CONTRAST (high light-vs-dark indigo/white contrast)!',
        ],
        answer: 'Elements: Line, Shape, Colour; Principles: Radial Balance, Rhythm, Contrast.',
      },
      {
        problem: 'Why is a painted still-life drawing of a shiny metal teapot on glossy Bristol paper classified as "Implied Texture" rather than "Actual Texture"?',
        steps: [
          '1. Touching the finished drawing paper with closed eyes feels completely smooth, flat paper!',
          '2. The metallic sheen or basket weave is an optical illusion drawn skilfully on 2D paper = IMPLIED (Visual) Texture.',
        ],
        answer: 'Because the paper surface remains physically smooth while convincing eyes it looks metallic or woven.',
      },
    ],
    keyPoints: [
      'Seven Art Elements: Line, Shape, Form, Value, Colour, Texture, Space.',
      'Shape is flat 2D; Form has 3D height, width, and depth.',
      'Actual texture can be physically touched; Implied texture is drawn visually on flat surfaces.',
      'Seven Design Principles: Balance, Contrast, Emphasis, Rhythm, Proportion, Variety, Unity.',
      'Negative space around subjects prevents cramped posters and defines silhouettes cleanly.',
    ],
    topicSummary:
      'Every visual discipline combines seven Art Elements (Line, Shape, Form, Value, Colour, Texture, Space) governed thoughtfully by Design Principles (Balance, Contrast, Emphasis, Rhythm, Proportion, Unity) to turn raw marks into clear, compelling composition.',
    practiceQuestions: [
      { question: 'Name all seven Elements of Art.', answer: 'Line, Shape, Form, Value (Tone), Colour, Texture, and Space.', explanation: 'Fundamental visual vocabulary.' },
      { question: 'Distinguish concisely between "Shape" and "Form".', answer: 'Shape is flat and two-dimensional (length × width); Form is three-dimensional possessing length, width, and depth/volume.', explanation: 'Circle = Shape; Sphere = Form.' },
      { question: 'Give one Nigerian textile or sculpture example of Actual Texture vs Implied Texture.', answer: 'Actual: raised beaded Yoruba crown or rough carved tree bark sculpture; Implied: pencil drawing of rough pineapple skin on smooth paper.', explanation: 'Tactile touch vs purely visual illusion.' },
      { question: 'What is "Asymmetrical Balance" in poster or painting layout?', answer: 'Balancing visually different elements of equal visual weight across both sides of a frame without exact mirror copying.', explanation: 'Dynamic yet harmoniously stable.' },
      { question: 'Define "Negative Space" and why designers protect it.', answer: 'Empty/unoccupied background air around and between subjects—essential so focal forms stand out legibly without clutter.', explanation: 'White space elevates visual elegance.' },
      { question: 'Name three quick methods an artist uses to create a clear Focal Point (Emphasis).', answer: 'High value/colour Contrast, placing hero at a Rule-of-Thirds point, or isolating hero amidst calmer negative space.', explanation: 'Guides viewer eyes instantaneously.' },
    ],
  },
  {
    id: 'sss-visual-arts-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'First Term',
    order: 3,
    title: 'Observational Still-Life Drawing',
    summary: 'Composing & Measuring Inanimate Still-Life Groups, Sighting / Thumb-Pencil Proportions, Mastering Ellipses & Cylinders, Drapery Folds, and Grounding Table Planes.',
    readMinutes: 15,
    notes: [],
    introduction:
      'In WAEC Fine Art practical exams, candidates arrange a clay water pot, enamel kettle, rolled woven mat, and pawpaw upon folded cloth and draw strictly from observation! Mastering still life teaches ruthless eye accuracy—catching exact tilt angles, crisp curving ellipses, and unified grounding shadows so objects rest firmly instead of floating in air.',
    definitions: [
      { term: 'Still Life (Nature Morte)', meaning: 'Arrangement of stationary everyday objects—calabashes, bottles, books, fruit, lanterns, draped fabric—composed carefully for observational drawing or painting.' },
      { term: 'Sighting (Thumb-and-Pencil)', meaning: 'Measuring relative object height-to-width ratios by extending one arm rigidly straight, closing one eye, and sliding your thumb cleanly down a pencil!' },
      { term: 'Ellipse (Foreshortened Circle)', meaning: 'Oval geometry of a round cup rim, jar mouth, or bottle base viewed at an oblique angle—ALWAYS symmetrical left-right without pointed football corners!' },
      { term: 'Plumb Line & Axis Line', meaning: 'Imaginary vertical centreline drawn lightly through bottles, pots, and kettles to verify left and right halves balance cleanly without leaning drunkenly.' },
      { term: 'Thumbnail Sketch', meaning: 'Miniature 5 cm boxed quick layout drawing framing arrangement balance BEFORE committing to full A2 sheet size.' },
    ],
    formulas: [
      { label: 'Ellipse Degree Law (Eye Level Trick!)', expression: 'At Eye Level -> Flat Straight Line  |  Just Below Eye Level -> Narrow Skinny Ellipse  |  Low Down near Base -> Wide Open Round Ellipse!', notes: 'Wait: ALWAYS draw the BOTTOM base ellipse of a tall jug WIDER/ROUNDER than the upper mouth ellipse near your eyes!' },
      { label: 'Observational Drawing Sequence', expression: 'Thumbnail Composition ─▶ Sighted Envelope Box + Axis Lines ─▶ Ellipses & Overlapping ─▶ Tonal Grounding Shadows!', notes: 'Never render shiny handle highlights until overall heights and angles align accurately!' },
    ],
    sections: [
      {
        heading: 'Sighting Ratios & Eliminating Pointy Football Ellipses',
        paragraphs: [
          'Two dead giveaways expose beginner drawings immediately: leaning asymmetrical jugs and jagged pointy-cornered cup mouths! Draw a faint vertical central Axis Line down every cylindrical clay pot and balance horizontal tick marks symmetrically left and right of that spine before curving smooth continuous ellipses!',
          'Use Sighting consistently: stretch your arm straight out (never bend the elbow!) so your distance stays constant; measure the height of the enamel kettle rim-to-base, rotate wrist 90° without moving shoulder, and compare straight onto the adjacent pineapple width ("pineapple = 0.7× kettle height!").',
        ],
      },
      {
        heading: 'Arranging Harmonious Setups & Grounding Drapery',
        paragraphs: [
          'Strong still-life groupings overlap smoothly (one tall clay pot behind, medium gourd mid-ground, clusters of mangoes overlapping front edge—an uneven triangle pyramid!). Never line bottles evenly like soldiers on a shelf! Shade crisp dark Contact Shadows where bases press into cloth creases so items sit heavy with real gravity.',
        ],
      },
    ],
    typesList: [
      { name: 'Man-Made Geometric Forms', description: 'Bottles, kerosene lanterns, clay pots, enamel basins, woven baskets.', example: 'Requires symmetrical plumb-axis construction and smooth foreshortened ellipses.' },
      { name: 'Organic / Natural Forms', description: 'Coconuts, sliced watermelon, dry twigs, seashells, skulls.', example: 'Thrives on varied contour thickness and textured surface irregularities.' },
      { name: 'Drapery & Table Plane', description: 'Folds of adire cloth or burlap setting horizon line and table height cleanly.', example: 'Triangular fold V-creases anchor composition weight downward.' },
    ],
    characteristics: [
      'Lower ellipses on upright cylinders below eye level look rounder (deeper curve) than upper mouth ellipses.',
      'Even back rims you cannot see inside an opaque pot curve smoothly across invisible ellipses—sketch whole ellipses lightly to prevent sharp corner kinks!',
      'Place strongest contact shadows right under object bottoms touching tabletop drapery.',
      'Vary composition heights (tall vertical + wide low horizontal + round small fruit) cleanly.',
    ],
    advantages: [
      'Unlike fidgeting live models, still-life pots wait patiently for 3-hour detailed study.',
      'Sharpens universal hand-eye proportion sighting transferable straight to portraits and architecture.',
      'Teaches mastering glass transparency, polished brass shine, and woven raffia contrast simultaneously.',
    ],
    disadvantages: [
      'Direct shifting sunlight through open studio windows rotates shadows rapidly every 30 minutes!',
      'Drawing items tiny in the middle of huge blank paper wastes 70% of WAEC composition marks.',
      'Forgetting to draw an edge behind the pot (table edge!) leaves items floating in white void.',
    ],
    table: {
      title: 'Common Still-Life Mistakes & Exact Fixes',
      headers: ['Fault', 'Visual Symptom', 'Clean Fix'],
      rows: [
        ['Football corners on cup', 'Pointy sharp ends (`< >`) instead of smooth arcs', 'Sketch full round-ended oval lightly through whole axis!'],
        ['Leaning wobbly bottle', 'Left bulge wider than right bulge', 'Draw vertical Plumb/Axis spine + check equal half-widths!'],
        ['Floating items in space', 'No table back edge or dark base shadow', 'Add firm horizontal table-edge line + crisp contact shadow!'],
        ['Flat base = straight line', 'Square line sitting under round cylinder base', 'Curve base downward along wider lower ellipse arc!'],
      ],
    },
    diagram: {
      title: 'Eye-Level Rule on Cylindrical Pot Ellipses',
      ascii:
        ' EYE LEVEL ─────────────────────────── (Flat Straight Line)\n' +
        '\n' +
        '    . - - - - .      <- Rim (Narrow Ellipse!)\n' +
        '   |     |     |        Center Axis Line = Symmetrical!\n' +
        '   |     |     |\n' +
        '    \\    |    /\n' +
        '     ` - - - \'       <- Base (Curved WIDER Ellipse!)',
      description: 'The farther an ellipse sits below Eye Level, the taller and rounder its front-to-back curve opens.',
    },
    workedExamples: [
      {
        problem: 'Looking straight across a studio table whose kettle sits ENTIRELY below your eye level, a candidate draws the top lid rim as a generous open oval, then draws the circular metal bottom sitting flat on the table as a straight horizontal ruler line! Explain why that looks physically impossible.',
        steps: [
          '1. The kettle’s flat circular bottom sits EVEN FARTHER BELOW Eye Level than its top rim!',
          '2. Under perspective ellipse rules, circles farther below Eye Level open WIDER/MORE CURVED—so the bottom front contour MUST curve smoothly downward in a round arc matching a slightly fuller ellipse than the rim (never a flat straight edge!).',
        ],
        answer: 'A circular base below eye level curves in a fuller ellipse arc; drawing it flat breaks 3D cylinder perspective.',
      },
      {
        problem: 'Fill an A2 drawing sheet cleanly with 3 assigned items: tall ceramic pitcher, medium straw basket, 3 small mangoes. State the 3 compositional checks before shading.',
        steps: [
          '1. Fill ~70–80% of page cleanly inside balanced margins (no postage-stamp middle dots!).',
          '2. Overlap items gracefully in an asymmetric pyramid (tall pitcher slightly off-center behind basket, mangoes overlapping front!).',
          '3. Draw crisp table edge line horizontally behind items + confirm sighting height/width proportions.',
        ],
        answer: 'Fill 75% of page comfortably, overlap in an asymmetric pyramid, add back table plane line & confirm sighted ratios.',
      },
    ],
    keyPoints: [
      'Thumb-and-pencil sighting locks accurate height-to-width proportions with extended straight arm.',
      'Vertical center Axis Lines eliminate leaning asymmetrical vases, pots, and bottles.',
      'Draw full light ellipses continuously to prevent sharp pointy "football" rims.',
      'Ellipses closer to Eye Level look thinner; ellipses farther below/above Eye Level open rounder.',
      'Overlapping groupings, background table lines, and dark contact shadows anchor objects in real space.',
    ],
    topicSummary:
      'Convincing observational still life unites straight-arm proportion sighting, vertical axis symmetry, Eye-Level ellipse curvature, asymmetric triangular overlapping, and crisp contact shadows anchoring forms onto drapery and table planes.',
    practiceQuestions: [
      { question: 'Explain how to perform "Thumb-and-Pencil Sighting" accurately in still-life drawing.', answer: 'Lock elbow completely straight, close one eye, align pencil tip with one edge of an object, slide thumb to the opposite edge, then compare that span directly onto neighbouring widths/heights.', explanation: 'Keeps reference distance constant.' },
      { question: 'What is the geometric rule governing cylindrical Ellipses as you move farther below Eye Level?', answer: 'Ellipses grow progressively WIDER (rounder/deeper front-to-back) the farther they sit below Eye Level.', explanation: 'Right at eye level, a circle collapses into a flat straight line.' },
      { question: 'Why should students sketch a vertical Plumb Axis before drawing clay pots or kerosene lamps?', answer: 'It acts as a clean spine ensuring left and right silhouettes stay mirror-symmetrical without tilting.', explanation: 'Cures lopsided bottles immediately.' },
      { question: 'What is a "Contact Shadow" and why does it prevent floating objects?', answer: 'The narrow darkest shadow crevice right where an object’s solid base presses onto the table or cloth—anchoring physical weight.', explanation: 'Without it, bowls look cut-and-pasted.' },
      { question: 'Why are odd-numbered groupings and asymmetric triangular peaks preferred over neat horizontal rows in still-life setups?', answer: 'Varying heights and overlapping edges lead viewers’ eyes naturally across space instead of creating dull marching monotony.', explanation: 'Balances movement with unity.' },
      { question: 'How do you fix a cup rim drawn with sharp pointy corners at both ends?', answer: 'Sketch the whole elliptical oval smoothly past both outer edges without stopping sharply, keeping rounded parabolic turns on left and right sides.', explanation: 'Circles in perspective never develop sharp corners.' },
    ],
  },
  {
    id: 'sss-visual-arts-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'First Term',
    order: 4,
    title: 'Figure Drawing & Basic Anatomy',
    summary: 'Classical 7.5–8 Heads Human Canon, Major Mass Landmarks (Cranium, Ribcage, Pelvis), Contrapposto Balance, Line of Action, Foreshortening, and Hands/Feet/Face Simplification.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Drawing the human body feels intimidating only when artists start blindly at fingernails or eyelashes! Master sculptors from ancient Ife and Renaissance Florence first map three big solid blocks—Head, Ribcage, and Pelvis—strung seamlessly along a lively Line of Action using the famous "7.5-to-8 Heads" ruler.',
    definitions: [
      { term: 'Human Proportion Canon (7.5–8 Heads)', meaning: 'Classical adult standing proportion measuring total height using the vertical height of the model’s own Head (typically ~7.5 heads for average adults, 8 heads for athletic/heroic builds!).' },
      { term: 'Line of Action', meaning: 'Single sweeping imaginary C-curve or S-curve running smoothly from crown through spine to planted heel—capturing pose motion in 2 seconds before muscles are added.' },
      { term: 'Contrapposto', meaning: 'Natural relaxed standing balance where body weight rests onto ONE leg, tilting hips UP on the supporting side while shoulders tilt OPPOSITE to keep balance!' },
      { term: 'Foreshortening', meaning: 'Optical compression making a limb pointing straight toward/away from the viewer (e.g., outstretched pointing fist) look dramatically shorter and overlapping!' },
      { term: 'Three Major Body Masses', meaning: 'Rigid/semi-rigid anatomical blocks driving posture cleanly: Skull/Head ovoid, Ribcage egg, and Pelvis wedge box connected by flexible waist.' },
    ],
    formulas: [
      { label: 'Classic 8-Head Standing Map (Top ─▶ Floor)', expression: 'Head 1: Chin | 2: Chest/Nipples | 3: Navel/Elbows! | 4: Hip Joint/Wrists! | 5: Mid-Thigh | 6: Knees! | 7: Mid-Shin | 8: Soles!', notes: 'Note easy landmarks: Navel sits at ~3 heads (right beside bent Elbows!), Pubic symphysis/Hip sits right at HALF HEIGHT (4 heads)!' },
      { label: 'Facial Proportion Halves ("Crosshair Map")', expression: 'Eyes = EXACT Horizontal Halfway (1/2)! | Nose Base = 1/2 of Lower Half (1/4)! | Mouth = 1/3 Below Nose! | Ears = Eye Level to Nose Base!', notes: 'Beginners draw eyes near the forehead top—forgetting the huge round cranium dome sheltering the brain!' },
    ],
    sections: [
      {
        heading: 'Checking Vertical Human Landmarks & Child Ratios',
        paragraphs: [
          'Check instant self-tests on ANY standing drawing: (1) Hip/groin sits almost DEAD HALFWAY from crown to floor! (2) Elbows hang level with the waist/navel; relaxed fingertips fall down to mid-thigh (Head 5)! (3) Outstretched fingertip-to-fingertip arm span nearly equals total standing height! Meanwhile, a toddler measures only ~4 heads tall (huge cute skull!), and a 7-year-old ~6 heads.',
        ],
      },
      {
        heading: 'Weight Shift (Contrapposto), Hands, & Expressive Faces',
        paragraphs: [
          'People almost NEVER stand stiffly symmetrical like wooden soldiers unless marching! In Contrapposto, shifting weight onto the right foot lifts the right hip upward while lowering the right shoulder cleanly—forming a graceful opposing X-tilt! Simplify boxy hands first as a flat trapezoid palm + thumb wedge + mitten finger block before carving knuckles, and NEVER draw harsh wire teeth lines inside closed lips.',
        ],
      },
    ],
    typesList: [
      { name: 'Quick Gesture Studies (30s–2m)', description: 'Fluid continuous curves trapping balance, twist, and running energy.', example: 'Capturing a market woman balancing a calabash smoothly down a slope.' },
      { name: 'Proportional Constructive Figure', description: 'Egg ribcage, wedge pelvis, cylinder limbs checking foreshortening & joints.', example: 'Setting seated model knees properly foreshortened ahead of waist.' },
      { name: 'Portrait & Facial Mapping', description: 'Center-axis ovoid, halfway eye-line, 5-eye-widths across face.', example: 'Exact spacing: gap between two eyes equals the width of ONE eye!' },
    ],
    characteristics: [
      'Eyes sit halfway down the skull from top of hair/crown to chin tip—NOT one-third down!',
      'Space between left and right eyes equals roughly ONE eye-width; overall face spans ~5 eye-widths.',
      'Elbows touch waist/ribcage bottom; fingertips reach mid-thigh!',
      'In Contrapposto, shoulders and hips ALWAYS slope in opposing tilt directions.',
    ],
    advantages: [
      'Head-count ruler cures giant-head/tiny-leg mistakes instantaneously.',
      'Contrapposto breathes natural living grace into sculptures, murals, and fashion sketches.',
      'Mapping ribcage + pelvis blocks simplifies foreshortened sitting poses immediately.',
    ],
    disadvantages: [
      'Memorizing an 8-head formula rigidly makes young children look weirdly like mini-adults unless scaled down to 4–6 heads.',
      'Over-rendering individual muscles too early loses overall posture balance.',
      'Ignoring joint thickness bends rubber-hose arms unnaturally.',
    ],
    table: {
      title: 'Human Standing & Portrait Landmark Rules',
      headers: ['Landmark', 'Exact Position Rule', 'Common Beginner Error'],
      rows: [
        ['Total Adult Height', '7.5 to 8 Head heights', '5-head bulky compressed proportions'],
        ['Hip / Groin Center', 'Dead Halfway (Head 4 of 8)', 'Making torso too long & legs stumpy'],
        ['Standing Hands', 'Fingertips reach mid-thigh (Head 5)', 'Short T-Rex arms ending at hips'],
        ['Portrait Eye Line', 'Exact horizontal 1/2 crown-to-chin', 'Putting eyes too high near forehead!'],
        ['Eye Spacing', '1 full eye-width apart', 'Crowding eyes together too narrowly'],
      ],
    },
    diagram: {
      title: 'Contrapposto Tilt & Portrait Halfway Map',
      ascii:
        ' PORTRAIT:   ___        CONTRAPPOSTO:\n' +
        '           /     \\      Shoulders tilt:  \\ (Right low)\n' +
        '    1/2 ->| O   O |     Spine curves:     (\n' +
        '          |   L   |     Hips tilt:       / (Right HIGH over planted foot!)\n' +
        '           \\ === /',
      description: 'Opposing shoulder/hip tilts balance body weight naturally over the supporting foot.',
    },
    workedExamples: [
      {
        problem: 'A portrait student draws a person’s eyes roughly 1/4 from the top of the head, squeezes ears up near the forehead, and stops fingertips right at the hip bone! Name the THREE anatomical fixes.',
        steps: [
          '1. Lower Eyes to exact 1/2 (halfway) line between top of skull and chin!',
          '2. Align top of Ears with Eye Line and bottom of Ears with Nose Base (~3/4 down)!',
          '3. Lengthen relaxed Arms so Elbows touch waist/navel and Fingertips reach Mid-Thigh (Head 5)!',
        ],
        answer: 'Place eyes at 1/2 skull height, span ears from eye-to-nose level, and extend fingertips to mid-thigh.',
      },
      {
        problem: 'How tall is a typical standing 3-year-old child measured in their OWN head height compared with an adult?',
        steps: [
          'Human skulls grow fast early while legs lengthen steeply later through puberty.',
          'Therefore an infant/toddler stands only ~4 to 4.5 of their own heads tall (vs ~7.5–8 heads for adults)!',
        ],
        answer: 'Roughly 4 to 4.5 head heights tall.',
      },
    ],
    keyPoints: [
      'Typical adult standing proportion measures 7.5 to 8 head heights with hip/groin at the vertical midpoint.',
      'In Contrapposto, weight shifts onto one supporting leg, causing opposing tilts between hips and shoulders.',
      'Human eyes sit horizontally HALFWAY down the full skull height, spaced one eye-width apart.',
      'Ears generally bridge horizontally from eyebrow/eye level down to the base of the nose.',
      'Foreshortening overlaps nearer rings dramatically so limbs thrusting toward viewers look shorter.',
    ],
    topicSummary:
      'Convincing figure drawing grounds itself in the 7.5–8 head adult canon (4–5 for toddlers), lively Lines of Action, opposing Contrapposto hip-shoulder balance, foreshortened overlapping cylinders, and accurate halfway facial proportions.',
    practiceQuestions: [
      { question: 'Where vertically do the human eyes sit on a straightforward front portrait head?', answer: 'Halfway (50%) between the very top of the skull crown and the bottom of the chin.', explanation: 'Leaves ample upper space for forehead and cranium.' },
      { question: 'Define "Contrapposto" in figure drawing and sculpture.', answer: 'A natural asymmetrical stance resting body weight mainly on one leg, producing opposing counter-tilts between hip line and shoulder line.', explanation: 'Replaced stiff Egyptian frontality in classical art.' },
      { question: 'On an 8-head standing adult canon, where vertically do the Hip Joint, Knees, and Elbows sit?', answer: 'Hip Joint at Halfway (Head 4); Elbows level with waist/navel (~Head 3); Knees at ~Head 6.', explanation: 'Quick visual proportional checkpoints.' },
      { question: 'What is "Foreshortening"?', answer: 'Optical compression causing limbs, barrels, or swords angling directly toward/away from the viewer to appear shorter and overlap sequentially.', explanation: 'Crucial for dynamic action figures.' },
      { question: 'How wide is the normal gap between the left and right eyes on an average human face?', answer: 'Equal to the width of ONE eye.', explanation: 'Total face width measures ~5 eye-widths across.' },
      { question: 'Where do standing relaxed fingertips end along the side of the human leg?', answer: 'Approximately mid-thigh (around Head 5).', explanation: 'Beginners routinely draw arms too short.' },
    ],
  },
  {
    id: 'sss-visual-arts-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'First Term',
    order: 5,
    title: 'Perspective (1-, 2- & 3-Point)',
    summary: 'Linear vs Aerial Perspective, Horizon Line (Eye Level), Vanishing Points (VP), One-Point Street Corridors, Two-Point Architecture Corners, Three-Point Skyscrapers, and Worm’s vs Bird’s Eye.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Look straight down a long Nigerian expressway: both paved white road edges seem to squeeze tightly together until vanishing at a tiny pinpoint right on the horizon—even though you know the road stays 10 metres wide everywhere! Renaissance architect Brunelleschi codified this optical magic into Linear Perspective rules.',
    definitions: [
      { term: 'Horizon Line (Eye Level)', meaning: 'Horizontal line running across the picture plane corresponding strictly to the exact height of the viewer’s eyes—rising or sinking depending on whether you stand or crouch!' },
      { term: 'Vanishing Point (VP)', meaning: 'Exact point (typically resting directly ON the Horizon Line) where parallel lines receding straight away from the viewer appear to converge completely.' },
      { term: 'One-Point Perspective', meaning: 'Single VP setup used when looking flat-on at a box front face or peering straight down corridors, railway tracks, or streets (parallel edges aim at 1 central VP).' },
      { term: 'Two-Point Perspective', meaning: 'Twin Left & Right VPs sitting on the Horizon Line—used whenever viewing the CORNER edge of a building, table, or cube angled obliquely!' },
      { term: 'Three-Point & Aerial Perspective', meaning: 'THREE-POINT adds a 3rd VP far above (Worm’s Eye looking up tall skyscrapers) or below (Bird’s Eye plunging down); AERIAL/ATMOSPHERIC shifts distant colours paler, cooler blue, and blurrier!' },
    ],
    formulas: [
      { label: 'Core Perspective Orientation Law', expression: 'Facing Front Wall Flat -> 1-Point VP  |  Facing Vertical Corner Edge -> 2-Point VPs (L & R)  |  Looking Steeply Up/Down -> 3-Point VPs!', notes: 'In 1-Point & 2-Point, vertical wall edges ALWAYS stay dead-straight 90° plumb!' },
      { label: 'Eye-Level Height Secret', expression: 'Above Horizon Line = You See UNDERNEATH Roof!  |  Below Horizon Line = You See TOP of Roof!', notes: 'Standing person’s heads ALL cross the same flat Horizon Line on level flat ground!' },
    ],
    sections: [
      {
        heading: 'Constructing Accurate 1-Point and 2-Point Drawings',
        paragraphs: [
          'In ONE-POINT: draw Horizon Line across page, mark 1 dot (VP). Draw true vertical/horizontal front rectangles, then lightly connect corners via faint Orthogonals straight to the VP! Cut back vertical/horizontal edges squarely behind.',
          'In TWO-POINT: draw Horizon Line with VP-Left and VP-Right widely spaced near page edges (spacing VPs wide avoids weird warped diamond corners!). Start with ONE vertical corner edge, project top & bottom backward to BOTH VP-Left and VP-Right, slice side verticals neatly, and criss-cross roof edges diagonally back to opposite VPs!',
        ],
      },
      {
        heading: 'Aerial (Atmospheric) Depth & Scale on Flat Ground',
        paragraphs: [
          'Master landscapes combine Linear grids with Aerial Perspective: dust and water vapour scatter crisp contrast across kilometres, making distant Jos Plateau hills look hazy blue-grey with soft edges while foreground palm fronds snap razor-sharp dark green! Also note an unforgettable Horizon rule: on flat ground, EVERY standing pedestrian of equal height has their eyes sitting right ON your Horizon Line whether standing 2 metres or 200 metres away!',
        ],
      },
    ],
    typesList: [
      { name: 'One-Point Linear Perspective', description: 'Front planes remain flat horizontal/vertical; depth rails aim at 1 VP.', example: 'Looking straight down an indoor church aisle or city boulevard.' },
      { name: 'Two-Point Linear Perspective', description: 'Vertical corner closest to viewer; left/right receding walls aim to two VPs.', example: 'Architectural rendering of a two-storey Lagos bungalow from street corner.' },
      { name: 'Three-Point & Aerial Perspective', description: 'Verticals also tilt inward toward zenith/nadir VP + atmospheric fade.', example: 'Dramatic comic-book view looking up from base of a Lagos skyscraper (Worm’s-Eye).' },
    ],
    characteristics: [
      'Horizon Line shifts instantaneously with the artist’s camera height ("Bird’s-Eye" places Horizon high; "Worm’s-Eye" places Horizon low).',
      'Equal-spaced fence posts or streetlights squeeze visually CLOSER together as they approach the VP.',
      'Vertical corners stay purely vertical (90°) in 1-Point and 2-Point views—tilting verticals only occurs in 3-Point.',
      'Close VPs squeezed inside a narrow frame distort boxes awkwardly ("fish-eye warping").',
    ],
    advantages: [
      'Guarantees realistic architectural rooms, furniture, and cityscapes without guesswork.',
      'High Bird’s-Eye vs low Worm’s-Eye horizons amplify heroic drama instantly in illustrations.',
      'Aerial haze automatically separates bustling market foregrounds from calm distant hills.',
    ],
    disadvantages: [
      'Forcing stiff ruler perspective over organic hills or curly trees makes landscapes feel sterile.',
      'Placing two VPs too close together distorts corners into impossible spikes.',
      'Mixing accidental contradictory VPs on table legs ruins realism fast.',
    ],
    table: {
      title: 'Comparing One-, Two-, and Three-Point Perspective',
      headers: ['Type', 'Vanishing Points', 'Vertical Walls Behaviour', 'Best Real-World View'],
      rows: [
        ['One-Point', '1 VP on Horizon', 'Strictly vertical & horizontal front faces', 'Down railroad, hallway, straight street'],
        ['Two-Point', '2 VPs (L & R on Horizon)', 'Strictly vertical (90°); no horizontal box tops', 'Corner view of house, crate, bookshelf'],
        ['Three-Point', '2 on Horizon + 1 High/Low', 'Verticals ALSO tilt toward top or bottom VP!', 'Towering skyscraper up/down drone angle'],
      ],
    },
    diagram: {
      title: 'Two-Point Perspective Box Below Eye Level (Sees Top Lid!)',
      ascii:
        ' (VP-L)─────────────────[HORIZON LINE]─────────────────(VP-R)\n' +
        '    \\       . - ^ - .                              /\n' +
        '     \\   .\'     |     `.                        /\n' +
        '      `-[=======+=======]---------------------\'\n' +
        '        |       |       |\n' +
        '        `───────┴───────\'  (Both sides aim to VP-L & VP-R!)',
      description: 'Because the entire crate sits below the Horizon Line, its top lid tilts visibly open toward you.',
    },
    workedExamples: [
      {
        problem: 'You sketch a row of equally spaced palm trees lining a straight highway receding toward a 1-Point VP. How should BOTH tree height AND gap spacing change moving toward the horizon?',
        steps: [
          '1. Tree Height: shrink steadily along converging Orthogonal lines bounding tree tops and trunks straight into the VP.',
          '2. Spacing Between Trees: do NOT space posts uniformly on paper—squeeze horizontal gaps progressively TIGHTER together as trees approach the VP!',
        ],
        answer: 'Both apparent height AND gap spacing shrink progressively tighter toward the Vanishing Point.',
      },
      {
        problem: 'An illustrator draws a proud superhero standing on a pavement ledge while the camera squats right down near the superhero’s boots looking upward! State where the Horizon Line sits and which perspective view this creates.',
        steps: [
          '1. Camera squats near boots -> Horizon Line sits VERY LOW near the bottom edge of the page!',
          '2. Looking steeply upward -> creates dramatic WORM’S-EYE View (often utilizing a 3rd high zenith VP so skyscrapers tower inward overhead!).',
        ],
        answer: 'Very low Horizon Line; Worm’s-Eye View (often 3-Point Perspective looking steeply upward).',
      },
    ],
    keyPoints: [
      'Horizon Line ALWAYS matches the viewer’s Eye Level height.',
      'Parallel lines receding away from the viewer meet at a Vanishing Point on the Horizon.',
      'Use 1-Point looking straight down streets; 2-Point viewing building corners; 3-Point looking steeply up/down towers.',
      'Boxes below Eye Level expose their tops; boxes above Eye Level expose their undersides.',
      'Aerial Perspective softens distant edges and cools distant colours blue-grey with atmospheric haze.',
    ],
    topicSummary:
      'Linear Perspective (1-, 2-, and 3-Point grids anchored cleanly to Eye-Level Horizons and spaced Vanishing Points) paired with Aerial colour/contrast softening lets artists engineer convincing 3D streets, interiors, and vast vistas.',
    practiceQuestions: [
      { question: 'Define "Horizon Line" in perspective drawing.', answer: 'The horizontal line representing the exact height of the observer’s eye level across the scene.', explanation: 'Rises when standing on cliffs, drops when kneeling.' },
      { question: 'When should an artist choose Two-Point Perspective instead of One-Point Perspective?', answer: 'When looking toward an angled CORNER edge of a building or box so both left and right walls recede away diagonally.', explanation: 'Neither vertical wall sits flat parallel to the viewer.' },
      { question: 'What is "Aerial (Atmospheric) Perspective"?', answer: 'Simulating vast distance by making background mountains lighter in tonal contrast, blurrier in edge detail, and slightly cooler/bluer due to intervening air particles.', explanation: 'Requires zero ruler lines!' },
      { question: 'Differentiate between Bird’s-Eye View and Worm’s-Eye View.', answer: 'Bird’s-Eye places the Horizon Line high so viewers look downward over roofs; Worm’s-Eye drops the Horizon Line low so viewers look dramatically up.', explanation: 'Powerful emotional framing tools.' },
      { question: 'As lampposts walk away down a straight road in 1-Point Perspective, what happens to the gaps between them?', answer: 'The apparent spacing compresses steadily narrower and closer together toward the Vanishing Point.', explanation: 'Equal paper spacing creates unnatural acceleration!' },
      { question: 'If a suspended wall clock hangs completely ABOVE your Horizon Line, do you see its bottom rim or top rim?', answer: 'Its bottom rim (underside), because objects above eye level tilt upward overhead.', explanation: 'Reverse applies below eye level.' },
    ],
  },
  {
    id: 'sss-visual-arts-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'First Term',
    order: 6,
    title: 'Colour Theory & Harmonies',
    summary: 'Subtractive (RYB Pigment) vs Additive (RGB Light) Primaries, 12-Part Colour Wheel, Hue-Value-Chroma (Tint/Shade/Tone), Warm vs Cool, and 6 Colour Harmonies (Complementary, Analogous, Triadic).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Colour shouts loud joy in yellow ankara prints, whispers quiet sorrow in charcoal indigo, or stops drivers instantaneously at scarlet red stop signs! Behind instinctual artist palettes lies a crystal-clear optical science organizing 12 pure hues cleanly into soothing vs electric harmonies.',
    definitions: [
      { term: 'Primary Colours (Pigment vs Light)', meaning: 'PIGMENT (Subtractive Painting): Red, Yellow, Blue (cannot be mixed from other paints!); SCREEN/LIGHT (Additive): Red, Green, Blue (RGB mixing into pure White!).' },
      { term: 'Secondary & Tertiary Colours', meaning: 'SECONDARY mixes 2 primaries (Orange, Green, Violet/Purple); TERTIARY mixes 1 Primary + adjacent Secondary (e.g., Blue-Green, Red-Orange).' },
      { term: 'Hue, Value (Tint/Shade/Tone) & Intensity', meaning: 'HUE = pure colour name (Blue); TINT = Hue + White (pink); SHADE = Hue + Black (maroon); TONE = Hue + Grey; INTENSITY/CHROMA = brightness purity!' },
      { term: 'Complementary Colours', meaning: 'Exact opposite partners across the Colour Wheel (Red↔Green, Blue↔Orange, Yellow↔Purple)—screaming max vibrance side-by-side yet mixing into neutral dark mud when stirred together!' },
      { term: 'Analogous & Monochromatic Schemes', meaning: 'ANALOGOUS picks 3 adjacent wheel neighbours sharing one parent (Yellow, Yellow-Green, Green); MONOCHROMATIC uses light Tints and dark Shades of ONE single Hue!' },
    ],
    formulas: [
      { label: 'Classic Pigment Mixing Grid (RYB)', expression: 'Red + Yellow = Orange  |  Yellow + Blue = Green  |  Blue + Red = Violet/Purple  |  Red + Yellow + Blue = Dark Muddy Brown!', notes: 'Note: Modern printers use CMYK (Cyan, Magenta, Yellow, Black) as sharper subtractive inks!' },
      { label: 'Tints, Shades & Tones Equation', expression: 'Pure Hue + WHITE = Tint (Pastel)  |  Pure Hue + BLACK = Shade (Dark)  |  Pure Hue + GREY = Tone (Muted/Soft)', notes: 'To darken bright Yellow subtly without turning ugly olive-green, darken with a touch of Violet complement instead of Black!' },
    ],
    sections: [
      {
        heading: 'Temperature Psychology & Warm vs Cool',
        paragraphs: [
          'Slice the 12-spoke Colour Wheel right down the middle: Reds, Oranges, and Yellows radiate WARMTH (fire, tropical sun, excitement, appetite—visually ADVANCING toward viewers!); Greens, Blues, and Purples radiate COOLNESS (ocean breeze, rainforest shade, serenity—visually RECEDING gently back!).',
          'Smart painters cool distant shadows slightly and warm glowing foreground sunlit peaks to magnify depth naturally without harsh black outlines!',
        ],
      },
      {
        heading: 'Six Reliable Colour Harmonies',
        paragraphs: [
          '1. MONOCHROMATIC: one hue from white tint to deep shade (ultra-harmonious). 2. ANALOGOUS: 3 neighbouring hues sharing a common base (soothing savannah/forest moods). 3. COMPLEMENTARY: exact opposites (bold poster punch—tip: let 80% one colour dominate and 20% complement accent!). 4. SPLIT-COMPLEMENTARY: one hue + the two neighbours flanking its opposite (rich dynamic yet gentler!). 5. TRIADIC: 3 equidistant triangle spokes (Red-Yellow-Blue vibrant energy). 6. TETRADIC: rectangle of 4 hues.',
        ],
      },
    ],
    typesList: [
      { name: 'Primary -> Secondary -> Tertiary Wheel', description: '3 Primaries, 3 Secondaries, 6 hyphenated Tertiaries (Primary name ALWAYS first: Yellow-Orange, NEVER Orange-Yellow!).', example: 'Mixing mostly Blue with slight Green yields Blue-Green.' },
      { name: 'High-Contrast Complementary & Split-Comp', description: 'Red vs Green; Blue vs Orange; or Blue vs Yellow-Orange & Red-Orange.', example: 'Orange sunset glow dancing fiercely over deep blue lagoon water!' },
      { name: 'Neutral Earth & Achromatic Tones', description: 'White, Grey, Black, plus mixed browns/ochres made by blending complements.', example: 'Adding a drop of Red into bright Green tames neon grass into realistic olive!' },
    ],
    characteristics: [
      'Tertiary names ALWAYS place the Primary word FIRST (Red-Violet, Blue-Green, Yellow-Orange).',
      'Complementary colours mixed together neutralize each other into rich natural shadows far livelier than dead tube black.',
      'Warm hues appear closer and larger; cool hues appear farther and calmer.',
      '70–20–10 balance stops loud complementary colour fights.',
    ],
    advantages: [
      'Split-complementary palettes deliver punchy focal contrast without harsh Christmas red-green glare.',
      'Mixing subtle shadows using a colour’s Complement instead of plain black keeps paintings glowing!',
      'Analogous palettes guarantee harmonious graphic designs quickly.',
    ],
    disadvantages: [
      'Mixing cheap student-grade Red + Blue often looks muddy brown instead of clear Violet (Magenta + Cyan fixes this!).',
      '50/50 split of glowing saturated Red beside glowing Green causes distracting eye vibration.',
      'Adding pure tube black directly into bright Yellow produces sickly greenish mud.',
    ],
    table: {
      title: 'Six Core Colour Harmonies Quick Chart',
      headers: ['Harmony Scheme', 'Wheel Geometry', 'Example Palette', 'Emotional Mood'],
      rows: [
        ['Monochromatic', '1 spoke (Tints + Shades)', 'Sky blue, cobalt, navy', 'Unified calm, sleek elegance'],
        ['Analogous', '3 adjacent neighbours', 'Yellow, Yellow-Green, Green', 'Harmonious organic nature'],
        ['Complementary', '2 exact opposites (180°)', 'Blue + Orange (80/20 ratio)', 'High-energy pop & max focal pull'],
        ['Split-Complementary', '1 hue + 2 flanking opposite', 'Blue + Red-Orange + Yellow-Orange', 'Vibrant contrast without harsh tension'],
        ['Triadic', '3 equidistant triangle points', 'Red + Yellow + Blue', 'Playful energetic balance'],
      ],
    },
    diagram: {
      title: 'The 12-Part Wheel Opposite Complements',
      ascii:
        '               [YELLOW]\n' +
        '         Y-O   /      \\   Y-G\n' +
        '      Orange  |        |  Green\n' +
        '         R-O   \\      /   B-G\n' +
        '       [RED] ───┼────┼─── [BLUE]  <-- Red↔Green, Blue↔Orange, Yellow↔Violet!\n' +
        '             \\ [VIOLET] /',
      description: 'Straight lines crossing through the wheel hub link maximum-contrast Complementary pairs.',
    },
    workedExamples: [
      {
        problem: 'A poster designer wants a bold vibrant festival headline using Royal Purple as the main background colour. Name its direct COMPLEMENTARY colour AND its SPLIT-COMPLEMENTARY pair!',
        steps: [
          '1. Direct opposite of Purple/Violet across the RYB Colour Wheel = YELLOW!',
          '2. Split-Complementary keeps Purple, skips Yellow directly, and picks Yellow’s two immediate neighbours = YELLOW-ORANGE and YELLOW-GREEN!',
        ],
        answer: 'Complementary: Yellow; Split-Complementary: Yellow-Orange + Yellow-Green.',
      },
      {
        problem: 'How does an oil painter naturally darken a bright sunlit Orange tangerine shadow WITHOUT grabbing dull tube Black?',
        steps: [
          '1. Check Orange’s exact Complement across the wheel = BLUE!',
          '2. Mixing a small touch of rich Cobalt/Ultramarine Blue straight into Orange neutralizes the glow smoothly into deep velvety burnt-sienna shadow brown!',
        ],
        answer: 'Mix a small amount of its Complement (Blue) into Orange for luminous natural shadow brown.',
      },
    ],
    keyPoints: [
      'Traditional painter primaries are Red, Yellow, Blue (RYB); digital light primaries are Red, Green, Blue (RGB).',
      'Adding White creates a Tint; adding Black creates a Shade; adding Grey creates a Tone.',
      'Tertiary hues always write Primary first (e.g., Yellow-Orange, Blue-Violet).',
      'Complementary opposites (Red↔Green, Blue↔Orange, Yellow↔Violet) create peak contrast side-by-side and rich neutrals when mixed.',
      'Warm hues advance forward; cool hues recede calmly into background distance.',
    ],
    topicSummary:
      'Mastering Colour Theory unites the 12-hue RYB wheel, Value shifts (Tints, Shades, Tones), Warm/Cool spatial temperature, and balanced schemes (Monochromatic, Analogous, Complementary, Split-Complementary, Triadic) for vivid expressive art.',
    practiceQuestions: [
      { question: 'Differentiate between Subtractive Pigment Primaries and Additive Screen-Light Primaries.', answer: 'Pigment primaries (paints) are Red, Yellow, Blue (combining toward dark mud); Light primaries (screens) are Red, Green, Blue (combining into white light).', explanation: 'Opposing physical mixing behaviours.' },
      { question: 'Define Tint, Shade, and Tone clearly.', answer: 'Tint = Hue + White; Shade = Hue + Black; Tone = Hue + Grey.', explanation: 'Three distinct ways of altering hue value/chroma.' },
      { question: 'Write the three standard Complementary colour pairs on the traditional artist wheel.', answer: 'Red & Green; Blue & Orange; Yellow & Purple (Violet).', explanation: '180° opposite positions.' },
      { question: 'Why is "Orange-Red" grammatically wrong in Colour Wheel naming?', answer: 'Tertiary colour names ALWAYS put the Primary colour first—so it must be written Red-Orange!', explanation: 'Universal standard naming convention.' },
      { question: 'How can a landscape painter create an illusion of receding distant hills using temperature alone?', answer: 'Paint distant background hills in cool pale blue-greys and warm up crisp foreground trees with lively yellows and oranges.', explanation: 'Warm advances; Cool recedes.' },
      { question: 'Describe a "Split-Complementary" scheme built around Red.', answer: 'Red paired with the two hues beside its opposite Green—namely Yellow-Green and Blue-Green!', explanation: 'High visual punch with softer harmony.' },
    ],
  },
  {
    id: 'sss-visual-arts-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'First Term',
    order: 7,
    title: 'Painting Media (Watercolour, Acrylic, Oil)',
    summary: 'Paint Chemistry (Pigment + Binder + Vehicle/Solvent), Comparing Watercolour (Transparent Washes) vs Gouache/Poster vs Acrylic (Fast Polymer) vs Oil ("Fat Over Lean"), Supports & Brush Care.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every tube of paint hides two essential ingredients: dry coloured dust called PIGMENT, and liquid glue called BINDER holding pigment onto paper or canvas! Choosing between luminous transparent Watercolour washes, fast studio Acrylics, or centuries-lasting rich Oils changes completely how fast you layer, blend, and preserve artworks.',
    definitions: [
      { term: 'Pigment + Binder + Solvent', meaning: 'Every paint = PIGMENT (colour powder) + BINDER (glue sticking colour: gum arabic / acrylic resin / linseed oil) + SOLVENT/THINNER (water or turpentine adjusting flow).' },
      { term: 'Watercolour (Transparent Wash)', meaning: 'Gum-arabic bound paint applied in translucent watery layers over cold-press cotton paper—where PURE WHITE comes strictly from untouched glowing paper underneath!' },
      { term: 'Poster Paint / Gouache (Opaque Water)', meaning: 'Chalky matte opaque water-based paints (widely used in Nigerian secondary schools) allowing bright white & light highlights to paint solidly right over dark colours!' },
      { term: 'Acrylic Paint', meaning: 'Modern fast-drying water-based plastic polymer paint drying waterproof & flexible within 15 minutes—painting like watercolour when thinned or thick oil via impasto!' },
      { term: 'Oil Paint & "Fat Over Lean"', meaning: 'Slow-drying linseed-oil binder taking days to cure—obeying the golden "Fat Over Lean" rule (put oilier slow thick layers ABOVE thinner turpentine layers so paint never cracks!).' },
    ],
    formulas: [
      { label: 'Paint Chemistry Formula', expression: 'Paint = Coloured PIGMENT + Adhesive BINDER + Fluid SOLVENT/VEHICLE', notes: 'Watercolour binder = Gum Arabic; Acrylic = Plastic Polymer; Oil = Linseed/Poppy Oil!' },
      { label: 'Golden Layering Rules Per Medium', expression: 'Watercolour: Light ─▶ Dark (Save Whites!)  |  Acrylic/Oil/Poster: Dark ─▶ Light (Opaque Covers Dark Cleanly!)', notes: 'Acrylic brushes left dry unwashed for 10 minutes turn rock-hard plastic forever!' },
    ],
    sections: [
      {
        heading: 'Comparing Transparency, Drying Time & Solvents',
        paragraphs: [
          'WATERCOLOUR rewards glowing spontaneity: painters work Light-to-Dark using Wet-on-Wet washes (blooming clouds softly onto damp paper) and Wet-on-Dry (crisp window frames over dry washes), masking crisp highlights early because paper white sparkles brightest!',
          'ACRYLIC revolutionized 20th-century studios: water-soluble while wet, curing rapidly into durable flexible plastic skin across canvas, wood, masonry murals, and cardboard! Never mix oil over acrylic? Actually you CAN paint Oils safely over dry Acrylic gesso—yet NEVER paint water-based Acrylic atop greasy Oil paint (it peels straight off like wax)!',
        ],
      },
      {
        heading: 'Supports, Gesso Priming & Brush Care',
        paragraphs: [
          'Supports matter just as much as tubes: heavy 300 gsm textured cotton paper prevents soggy watercolour warping (stretch tape borders gently!); stretched cotton/linen canvas and primed wooden boards need white Acrylic Gesso primer first so raw acid linseed oil never rots raw cloth fibres ("support rot")! Wash Acrylic brushes instantly in cool water; clean Oil brushes in mineral spirits/turpentine followed by mild soap and lukewarm palm lather!',
        ],
      },
    ],
    typesList: [
      { name: 'Watercolour & Gouache/Poster', description: 'Water-thinned gum-arabic paints; transparent vs opaque chalky coverage.', example: 'Flat opaque Poster paint shapes in WAEC Graphic Design posters.' },
      { name: 'Acrylic & Mixed Media Collage', description: 'Fast-drying polymer emulsion usable thin or sculpted with palette knife.', example: 'Nigerian contemporary canvas portraits layered cleanly in one afternoon.' },
      { name: 'Oil Colour & Impasto', description: 'Slow-drying linseed paint offering luscious velvety skin blending for days.', example: 'Thick sculpted texture ridges carved using steel Palette Knives ("Impasto").' },
    ],
    characteristics: [
      'Watercolour stays re-wettable forever unless sealed—while dried Acrylic cures permanently waterproof.',
      'Oil paints obey "Fat Over Lean" (gradually more linseed oil per upper layer) to prevent alligator-skin cracking.',
      'Oil over dry Acrylic works securely; Acrylic over Oil peels off completely!',
      'Store damp brushes upright handle-down after cleaning—NEVER smash bristles standing down inside water jars!',
    ],
    advantages: [
      'Watercolour packs ultra-lightweight travel tins ideal for sunny outdoor landscape sketching.',
      'Acrylic dries fast enough for layered vibrant murals and clean classroom studio work.',
      'Oil permits slow subtle portrait blending and archival brilliance spanning 500+ years.',
    ],
    disadvantages: [
      'Watercolour mistakes lift poorly once dark staining pigment sinks into cheap thin paper.',
      'Acrylic dries rapidly during hot Harmattan afternoons unless misted lightly or retarded.',
      'Turpentine and oil solvents emit strong fumes requiring well-ventilated studios and oily-rag fire care.',
    ],
    table: {
      title: 'Side-by-Side Painting Media Comparison',
      headers: ['Medium', 'Binder', 'Solvent', 'Drying Speed & Work Order'],
      rows: [
        ['Watercolour', 'Gum Arabic', 'Clean Water', 'Very fast; Transparent Light -> Dark'],
        ['Poster / Gouache', 'Gum Arabic + chalk filler', 'Clean Water', 'Fast matte; Opaque Dark <-> Light'],
        ['Acrylic', 'Acrylic Polymer Emulsion', 'Water (wet only!)', 'Fast waterproof (10–20 min); Flexible layer'],
        ['Oil Colour', 'Linseed / Walnut Oil', 'Turpentine / Mineral Spirits', 'Very slow (days); Fat Over Lean Dark -> Light'],
      ],
    },
    diagram: {
      title: 'Safe Painting Layer Compatibility ("Water vs Oil")',
      ascii:
        ' ALLOWED:    [Dry Acrylic Gesso Primer] ──▶ [Oil Paint Layers!] (Safe Adhesion!)\n' +
        ' FORBIDDEN:  [Wet/Dry Oil Paint Layer]  ──▶ [Acrylic Paint!]    (Peels Off Wax!)\n' +
        ' OIL RULE:   [Lean Turpentine Underpainting] ─▶ [Fat Linseed Oil Top Layers!]',
      description: 'Water-based plastic acrylic cannot bond onto slippery oil, though oil grips matte acrylic cleanly.',
    },
    workedExamples: [
      {
        problem: 'A student paints a sunlit green hill in Oil Paint thinned heavily with linseed oil as her first bottom layer, lets it sit overnight, then paints a quick layer heavily thinned ONLY with pure turpentine right on top. Months later the surface cracks into spiderwebs! Name the violated painting law and fix.',
        steps: [
          '1. She violated the "Fat Over Lean" Oil Painting Rule! Putting fast-drying rigid "Lean" turpentine layer OVER flexible slow-drying "Fat" linseed oil causes top skin to shrink and crack while oil underneath keeps drying!',
          '2. Fix: Start bottom underpainting "Lean" (thinned with odourless turpentine/spirits), then gradually add richer oil/medium ("Fat") cleanly on successive upper layers.',
        ],
        answer: 'Violated "Fat Over Lean"—always lay lean fast-drying turpentine sketches beneath fatter oil-rich top coats.',
      },
      {
        problem: 'Why MUST art teachers insist students rinse Acrylic brushes right inside water jars the instant they set a brush down, whereas Oil brushes sit calmly for 20 minutes?',
        steps: [
          '1. Oil stays fluid through slow oxidation for days—easily cleaned off later with solvent & soap.',
          '2. Acrylic dries via rapid water evaporation into insoluble solid plastic polymer within minutes—ruining bristles permanently if left dry!',
        ],
        answer: 'Acrylic cures into irreversible waterproof plastic within minutes of water evaporation.',
      },
    ],
    keyPoints: [
      'Every paint combines Pigment (colour), Binder (gum/polymer/linseed oil), and Solvent (water or turpentine).',
      'Watercolour works Light-to-Dark leaving untouched cotton paper as pure sparkling White.',
      'Poster/Gouache and Acrylic cover opaquely; Acrylic dries waterproof in minutes.',
      'Oil paints obey "Fat Over Lean" (flexible oilier layers above faster turpentine underpaintings).',
      'Prime raw canvas with Acrylic Gesso, clean acrylic brushes instantly in water, and never leave brushes standing upside-down.',
    ],
    topicSummary:
      'Understanding paint chemistry—Pigment, Binder, and Solvent—guides artists seamlessly from luminous Light-to-Dark Watercolour washes and fast waterproof Acrylic polymers to rich "Fat-Over-Lean" archival Oil painting and disciplined brush maintenance.',
    practiceQuestions: [
      { question: 'Name the three universal components of any liquid paint.', answer: 'Pigment (colour dust), Binder (adhesive holding colour), and Solvent/Vehicle (fluid carrier adjusting consistency).', explanation: 'Different binders distinguish media.' },
      { question: 'In Watercolour painting, where does pure sparkling White normally come from?', answer: 'From leaving the white surface of untouched heavyweight watercolour paper unpainted.', explanation: 'Opaque white tube paint dulls transparent luminous glazes.' },
      { question: 'Explain the "Fat Over Lean" rule in Oil Painting.', answer: 'Each upper paint coat must contain more flexible oil ("fat") than the faster-drying turpentine-thinned layer beneath ("lean") so upper films do not crack over still-curing bottom paint.', explanation: 'Prevents flaking and alligator cracks.' },
      { question: 'Can you safely paint Acrylic directly on top of an Oil painting? Why or why not?', answer: 'No—water-based acrylic cannot bond permanently onto slick greasy oil and will eventually peel off.', explanation: 'Wait: Oil over dry Acrylic Gesso works excellently!' },
      { question: 'What binder holds traditional Watercolour and Poster colours together, and what binder holds Oil paints?', answer: 'Watercolour/Poster uses Gum Arabic; Oil colour uses Linseed (or poppy/walnut) oil.', explanation: 'Determines water vs spirit cleanup.' },
      { question: 'What does "Impasto" mean in painting technique?', answer: 'Applying very thick sculptural paint ridges with stiff bristle brushes or steel palette knives so marks stand physically raised off canvas.', explanation: 'Adds rich tactile shadow play.' },
    ],
  },
  {
    id: 'sss-visual-arts-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'First Term',
    order: 8,
    title: 'Graphic Design, Typography & Logos',
    summary: 'Visual Communication Goals, Typography Anatomy (Serif vs Sans-Serif vs Script), Kerning/Leading, Poster Layout Hierarchy, Effective Logo Traits (Simplicity/Scalability), and Packaging Briefs.',
    readMinutes: 16,
    notes: [],
    introduction:
      'While Fine Art expresses personal studio vision freely, Graphic Design solves urgent communication jobs on deadlines: stopping busy commuters to read a health poster in 2 seconds flat, making medicine bottles safe to decode, and distilling a whole company’s personality into one crisp logo mark readable even on a tiny app icon!',
    definitions: [
      { term: 'Graphic Design', meaning: 'Art and craft of arranging typography, illustration, photography, icons, and colour cleanly onto print or screen to inform, persuade, or guide specific audiences.' },
      { term: 'Typography (Serif vs Sans-Serif)', meaning: 'SERIF typefaces carry small decorative end-feet ("Times New Roman", traditional authority/books); SANS-SERIF ("Helvetica", "Inter") stay clean without feet—razor-sharp on posters & phone screens!' },
      { term: 'Kerning, Tracking & Leading', meaning: 'KERNING adjusts gap between two specific letter pairs ("A V"); TRACKING spaces a whole word uniformly; LEADING measures vertical gap between horizontal lines of text!' },
      { term: 'Logo vs Logotype vs Monogram', meaning: 'SYMBOL/MARK = pure icon (Nike swoosh); LOGOTYPE = stylized brand wordmark (Coca-Cola); COMBINATION MARK merges crisp icon + name!' },
      { term: 'Visual Hierarchy', meaning: 'Sizing, bold weight, colour contrast, and whitespace cues steering readers smoothly: 1. Headline -> 2. Key Illustration -> 3. Date/CTA Details.' },
    ],
    formulas: [
      { label: '5 Golden Traits of World-Class Logos', expression: 'Simple + Memorable + Timeless + Versatile (Works Black-and-White!) + Appropriate', notes: 'If a complex 12-colour drawing blurs into muddy ink when shrunk down to 16×16 px app icon size, it fails as a logo!' },
      { label: 'Two-Second Billboard Poster Rule', expression: 'Max 1 Bold Illustration + Crisp 5–7 Word Headline + Max 2 Font Families + 30% Clean Whitespace!', notes: 'Cramming 5 crazy fonts and rainbow borders drops comprehension to zero!' },
    ],
    sections: [
      {
        heading: 'Typography Mastery & Colour Contrast in Posters',
        paragraphs: [
          'Good lettering sings quietly without distracting! Pair at most TWO clean fonts on any poster: a bold geometric Sans-Serif display headline paired with calm readable body copy (skip overused novelty/cursive fonts for tiny phone numbers!). Check figure-ground readability relentlessly: bright yellow letters on white paper vanish invisible; crisp white or cream text on deep forest green pops cleanly across a hall!',
        ],
      },
      {
        heading: 'Logo Design & Packaging Discipline',
        paragraphs: [
          'Think how icons scale everywhere—from huge highway billboards down onto embroidered shirt pockets and black-and-white stamp pads! Always sketch logos first in pure solid BLACK AND WHITE! If a mark works starkly in solid monochrome, colour becomes a crowning bonus instead of a crutch hiding weak geometry. Packaging additionally checks net weight, NAFDAC/expiry panels, barcode quiet-zones, and die-cut structural fold flaps.',
        ],
      },
    ],
    typesList: [
      { name: 'Serif vs Sans-Serif vs Script Fonts', description: 'Classic formal books (Serif), modern clean UI/signage (Sans-Serif), decorative hand-brush invitations (Script).', example: 'Never set ALL-CAPS SCRIPT letters—they form illegible tangles!' },
      { name: 'Posters, Flyers & Infographics', description: 'Single-glance visual storytelling guiding eyes top-to-bottom cleanly.', example: 'WAEC Malaria Awareness Poster pairing 1 bold mosquito icon + punchy callout.' },
      { name: 'Brand Identities & Packaging', description: 'Logos, brand guidelines, cartons, bottle wrap labels.', example: 'Distinctive cocoa-pod geometric logo scaling cleanly onto export boxes.' },
    ],
    characteristics: [
      'A brilliant logo passes the "1 cm Monochrome Test"—staying instantly recognizable tiny and black-and-white.',
      'All-Caps Script fonts break visually and remain almost impossible to read smoothly.',
      'Visual Hierarchy tells viewers WHAT to read FIRST, SECOND, and LAST without confusion.',
      'Consistent alignment (flush left or clean grid columns) beats sloppy scattered text floating everywhere.',
    ],
    advantages: [
      'Clear hierarchy turns public-health posters into life-saving highway awareness.',
      'Versatile vector logos build decades of instant customer recognition across apps, shirts, and vans.',
      'Clean packaging typography builds retail shelf trust at Nigerian supermarkets.',
    ],
    disadvantages: [
      'Over-complicated gradient logos fail catastrophically on newspaper ink or fabric embroidery.',
      'Low foreground-background contrast locks elderly or colour-blind readers out completely.',
      'Tiny cluttered text blocks drive pedestrians straight past flyers unread.',
    ],
    table: {
      title: 'Typography & Layout Quick Diagnostic Table',
      headers: ['Term / Font Family', 'Exact Meaning / Trait', 'Ideal Design Application'],
      rows: [
        ['Serif Font', 'Letters carry subtle corner feet/strokes', 'Long printed novels, academic journals, luxury crests'],
        ['Sans-Serif Font', 'Clean geometric terminals ("sans" = without feet)', 'Road signs, posters, websites, mobile UI headlines'],
        ['Script / Display', 'Mimics flowing calligraphy or bold art shapes', 'Short wedding titles or big logo marks ONLY (no small paragraphs!)'],
        ['Kerning vs Leading', 'Letter-pair horizontal spacing vs line vertical height', 'Fixing awkward "W A R" gaps or cramped stacked text lines'],
      ],
    },
    diagram: {
      title: 'Effective Poster Visual Hierarchy Flow',
      ascii:
        ' +----------------------------------+\n' +
        ' |  [BOLD SHORT HEADLINE] (Read #1) |\n' +
        ' |                                  |\n' +
        ' |      (   CRISP CENTRAL   )       |\n' +
        ' |      (  HERO GRAPHIC!   ) (#2)   |\n' +
        ' |                                  |\n' +
        ' |   Clean Time / Venue / CTA (#3)  |\n' +
        ' +----------------------------------+',
      description: 'Generous margins and three clear steps carry viewers naturally to the final Call to Action.',
    },
    workedExamples: [
      {
        problem: 'Critique a student’s "Clean Lagos Waste Day" poster that uses: 5 different rainbow gradient fonts, pale yellow script words over bright white sky, a tiny microscopic dustbin icon in one corner, and ZERO empty whitespace margins.',
        steps: [
          '1. Font Clutter (5 fonts) -> Limit strictly to MAX 2 complementary clean Sans-Serif fonts!',
          '2. Contrast Failure (Yellow script on white) -> Switch to dark navy/emerald crisp legible block lettering over clean background!',
          '3. Weak Hierarchy (Tiny icon + zero margin) -> Blow up ONE bold clean graphic icon centrally and restore crisp whitespace borders!',
        ],
        answer: 'Cut to ≤2 clean sans-serif fonts, fix light-dark contrast, enlarge central hero graphic, and frame margins cleanly.',
      },
      {
        problem: 'Why should graphic designers ALWAYS design and verify a new corporate logo in pure solid BLACK AND WHITE before picking brand colours?',
        steps: [
          '1. Real businesses print logos on stamped paper receipts, single-colour cardboard cartons, engraved medals, and newspaper monochrome ads!',
          '2. Designing in solid monochrome proves silhouette shapes alone stand distinct, balanced, and scalable at tiny sizes without relying on shiny 3D rainbow gradients.',
        ],
        answer: 'Ensures solid shape recognition, crisp tiny scaling, and reliable reproduction across monochrome/ink stamps.',
      },
    ],
    keyPoints: [
      'Graphic Design prioritizes crystal-clear communication through balanced Typography, Contrast, and Visual Hierarchy.',
      'Serif fonts carry end-strokes suited for long print text; Sans-Serif fonts look ultra-clean on posters and screens.',
      'Kerning spaces tight letter pairs; Leading spaces vertical lines of text.',
      'Great logos are Simple, Memorable, Timeless, Appropriate, and scalable in pure Black-and-White.',
      'Protect generous margins (whitespace), restrict posters to ≤2 fonts, and ensure crisp high colour contrast.',
    ],
    topicSummary:
      'Effective Graphic Design marries clean Serif/Sans-Serif typography, disciplined Kerning and Leading, clear Visual Hierarchy with generous whitespace, and simple scalable vector Logos tested first in pure black-and-white.',
    practiceQuestions: [
      { question: 'Differentiate between Serif and Sans-Serif typefaces and name one best use for each.', answer: 'Serif fonts have small decorative feet at stroke ends (great for long printed books); Sans-Serif lack feet ("without") for razor-sharp posters and mobile screens.', explanation: 'Sans = French "without".' },
      { question: 'Distinguish between Kerning and Leading in typography.', answer: 'Kerning adjusts horizontal space between two specific letter characters (e.g., A–V); Leading controls vertical spacing between stacked lines of text.', explanation: 'Vital for smooth comfortable reading.' },
      { question: 'List four essential characteristics of a professional Logo.', answer: 'Simplicity, Memorability, Scalability (readable tiny or huge), and Versatility (works cleanly in 1-colour black-and-white).', explanation: 'Complex illustrations fail when shrunk.' },
      { question: 'Why is setting long blocks of body text in ALL-CAPS SCRIPT font a major graphic design mistake?', answer: 'Connected cursive capitals clash into an almost unreadable tangled scribble lacking uniform word silhouettes.', explanation: 'Reserve script strictly for large headline accents.' },
      { question: 'What is "Visual Hierarchy" on an event poster?', answer: 'Deliberate size, weight, colour, and space ordering telling viewers instantaneously what headline to read first, graphic second, and venue/date third.', explanation: 'Eliminates frantic clutter hunting.' },
      { question: 'Define a "Combination Mark" vs a pure "Logotype".', answer: 'A Logotype styles the brand’s name text alone (e.g., Coca-Cola/FedEx), whereas a Combination Mark joins a distinct visual icon with the styled name.', explanation: 'Flexible across packaging and tiny app favicons.' },
    ],
  },
];
