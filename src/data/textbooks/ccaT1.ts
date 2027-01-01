import type {ExtraSubjectTopic} from '../../types';

export const CCA_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-cca-t1-s1',
    levelId: 'jss',
    subjectId: 'ng-cca',
    term: 'First Term',
    order: 1,
    title: 'Elements & Principles of Art',
    summary: 'Overview of the visual building blocks (elements) and organizing guidelines (principles) that turn simple marks into harmonious artworks.',
    readMinutes: 9,
    introduction:
      'Every striking fabric pattern, Benin bronze plaque, poster, and mural starts from the same visual grammar. **Elements of art** are the ingredients—line, shape, form, colour, texture, space, and value—while **principles of design** are the recipes arranging them harmoniously.',
    definitions: [
      { term: 'Elements of Art', meaning: 'The basic visual tools artists use to build any drawing, painting, sculpture, or graphic layout.' },
      { term: 'Principles of Design', meaning: 'The guidelines governing how art elements are arranged for **balance, rhythm, contrast, unity, and emphasis**.' },
      { term: 'Line', meaning: 'A continuous mark left by a moving point; lines can be straight, curved, zigzag, dashed, thick, or thin.' },
      { term: 'Value (Tone)', meaning: 'Relative lightness or darkness of a colour or shaded grey surface.' },
      { term: 'Texture', meaning: 'How a surface feels (actual texture) or appears to feel (implied/visual texture) such as rough bark or smooth silk.' },
      { term: 'Unity', meaning: 'The satisfying sense that every part of an artwork belongs together as one complete design.' },
    ],
    formulas: [
      { label: 'Core Design Formula', expression: 'Elements (Ingredients)  +  Principles (Arrangement)  =  Harmonious Composition', notes: 'Strong visual communication relies on balancing both.' },
    ],
    notes: [
      'A classic distinction: **Elements** tell *what* is drawn (line, colour, shape); **Principles** tell *how* those pieces are organized (balance, contrast, emphasis).',
    ],
    sections: [
      {
        heading: 'How Artists Guide the Viewer’s Eye',
        paragraphs: [
          'By placing a bright warm circle against a cool muted background (**emphasis** and **contrast**), an artist makes your eye land immediately on the focal point before travelling gently along repeating curves (**rhythm**) to the rest of the picture.',
        ],
      },
      {
        heading: 'Elements and Principles in Nigerian Everyday Design',
        paragraphs: [
          'Think of **Adire** indigo patterns, **Akwete** woven cloth, roadside barber signboards, and Nollywood movie posters—every successful example deliberately uses bold colour contrast, clear proportion, and repeating motifs.',
        ],
      },
    ],
    typesList: [
      { name: 'Seven Art Elements', description: 'Line, Shape, Form, Colour, Value (Tone), Texture, and Space.' },
      { name: 'Key Design Principles', description: 'Balance, Rhythm/Movement, Contrast, Emphasis, Proportion, Variety, and Unity.' },
      { name: '2D vs 3D Art', description: 'Shapes are flat (2D); forms add depth and volume (3D).' },
      { name: 'Actual vs Visual Texture', description: 'Clay bark you can touch versus shaded drawings that look rough on smooth paper.' },
    ],
    characteristics: [
      'Elements exist inside every artwork, even simple sketches.',
      'Principles guide viewer focus and emotional mood.',
      'Balanced proportions make portraits and buildings look believable.',
      'Effective contrast ensures poster text stays readable from afar.',
    ],
    advantages: [
      'Gives beginners a clear checklist for planning artworks.',
      'Helps students critique art constructively instead of saying only “it’s nice.”',
      'Applies across painting, fashion, graphic design, and architecture.',
    ],
    disadvantages: [
      'Overusing too many contrasting colours or shapes creates visual clutter.',
      'Ignoring proportion can make drawings unintentionally distorted.',
    ],
    table: {
      title: 'Elements of Art vs Principles of Design',
      headers: ['Elements (What You Draw)', 'Principles (How You Arrange)'],
      rows: [
        ['Line', 'Balance (Symmetrical / Asymmetrical)'],
        ['Shape & Form', 'Proportion & Scale'],
        ['Colour & Value', 'Contrast & Emphasis'],
        ['Texture', 'Rhythm & Repetition'],
        ['Space (Positive / Negative)', 'Unity & Variety'],
      ],
    },
    diagram: {
      title: 'Building a Composition',
      ascii: '[Line + Shape + Colour + Texture + Space]\n                   |\n        (organized by Balance, Contrast, Rhythm)\n                   v\n      [UNIFIED ARTWORK / POSTER / TEXTILE]',
      description: 'Combining basic visual elements through thoughtful principles produces clear, memorable design.',
    },
    workedExamples: [
      {
        problem: 'A student designs a school recycling poster with yellow letters on a white background, and the words are hard to read. Which principle is missing and how can they fix it?',
        steps: [
          'Identify the flaw: yellow and white share nearly identical light **value**, so there is almost zero **contrast**.',
          'Fix using strong **contrast** and **emphasis**: switch the letters to dark green or black on white (or yellow on dark blue).',
        ],
        answer: 'Contrast is missing; pair dark text against a light background (or light text on dark) for instant readability.',
      },
    ],
    keyPoints: [
      'Art elements are the visual ingredients; design principles organize them.',
      'Strong contrast and emphasis guide the viewer’s eye to the main message.',
      'Balance, rhythm, and unity hold every successful composition together.',
    ],
    topicSummary: 'Elements of art and principles of design provide the universal visual language behind drawings, textiles, posters, and crafts.',
    practiceQuestions: [
      { question: 'Which of the following is an element of art?', options: ['Balance', 'Rhythm', 'Texture', 'Unity'], answer: 'Texture', explanation: 'Texture is a visual ingredient; balance, rhythm, and unity are principles.' },
      { question: 'Which principle draws attention directly to the main focal point?', options: ['Emphasis', 'Texture', 'Line', 'Space'], answer: 'Emphasis', explanation: 'Emphasis creates a clear centre of interest.' },
      { question: 'The lightness or darkness of a colour is known as:', options: ['Value (tone)', 'Rhythm', 'Proportion', 'Texture'], answer: 'Value (tone)', explanation: 'Value ranges from bright highlights to deep shadows.' },
      { question: 'A flat enclosed area defined by a line is a:', options: ['Form', 'Shape', 'Texture', 'Harmony'], answer: 'Shape', explanation: 'Shapes are 2D flat areas; forms are 3D volumes.' },
      { question: 'Light yellow text placed on a white poster lacks:', options: ['Texture', 'Contrast', 'Lines', 'Space'], answer: 'Contrast', explanation: 'Insufficient light-dark difference destroys readability.' },
      { question: 'When all parts of a painting feel like they belong together, it has:', options: ['Clutter', 'Unity', 'Chaos', 'Distortion'], answer: 'Unity', explanation: 'Unity creates visual harmony across the entire artwork.' },
    ],
  },
  {
    id: 'ng-cca-t1-s2',
    levelId: 'jss',
    subjectId: 'ng-cca',
    term: 'First Term',
    order: 2,
    title: 'Meaning & Branches of Creative Arts',
    summary: 'Understanding how Visual Arts, Music, Drama, and Dance unite inside Cultural and Creative Arts (CCA) to express identity and build careers.',
    readMinutes: 8,
    introduction:
      'Think of Nigerian culture without **drums, masquerade dances, Adire cloth, Nollywood films, or sculpture**—it would lose its heartbeat! **Cultural and Creative Arts (CCA)** brings together visual art, music, dance, and drama into one lively discipline.',
    definitions: [
      { term: 'Cultural & Creative Arts (CCA)', meaning: 'Integrated school subject covering **Fine & Applied Arts, Music, Drama, and Dance** alongside Nigerian cultural heritage.' },
      { term: 'Fine Art', meaning: 'Art created primarily for beauty, emotion, and self-expression (drawing, painting, sculpture).' },
      { term: 'Applied Art', meaning: 'Functional, useful art designed for everyday living and commerce (textiles, ceramics, graphic design, jewellery).' },
      { term: 'Performing Arts', meaning: 'Live expressive arts performed before an audience: **Music, Drama, and Dance**.' },
      { term: 'Craft', meaning: 'Skilled handmade creation of useful items like woven baskets, carved calabashes, leatherwork, and beadwork.' },
      { term: 'Aesthetics', meaning: 'The appreciation and study of beauty, harmony, and emotional impact in art.' },
    ],
    formulas: [
      { label: 'Three Pillars of CCA', expression: 'CCA  =  Visual Arts (Fine & Applied)  +  Music  +  Drama & Dance', notes: 'All three communicate stories, values, and emotions creatively.' },
    ],
    notes: [
      'Both **Fine Art** and **Applied Art** require real skill—the main difference is whether the item is admired on a gallery wall or actively used in daily life!',
    ],
    sections: [
      {
        heading: 'Functions of Art in Nigerian Society',
        paragraphs: [
          'Creative arts **preserve history** (Ifẹ̀ bronzes, royal palaces), **educate** (health posters, stage plays), **entertain** (Afrobeats, folk tales), **support worship and festivals**, and **create livelihoods** for designers, weavers, actors, and musicians.',
        ],
      },
      {
        heading: 'Art vs Everyday Craft',
        paragraphs: [
          'Traditional Nigerian crafts such as **Bida brassware**, **Kano leatherwork**, **Abuja pottery**, and **Iseyin Aso-Oke** combine practical durability with exquisite ornamental beauty.',
        ],
      },
    ],
    typesList: [
      { name: 'Visual Arts', description: 'Drawing, painting, sculpture, ceramics, textiles, photography, and graphics.' },
      { name: 'Music', description: 'Vocal singing, traditional drumming, orchestral instruments, and songwriting.' },
      { name: 'Drama / Theatre', description: 'Playwriting, acting, stage lighting, costume design, and storytelling.' },
      { name: 'Dance', description: 'Rhythmic expressive body movement such as Bata, Atilogwu, Swange, and contemporary dance.' },
    ],
    characteristics: [
      'Celebrates both indigenous Nigerian heritage and modern creativity.',
      'Encourages teamwork, confidence, and original problem-solving.',
      'Bridges imagination with practical entrepreneurship.',
      'Communicates messages across language barriers.',
    ],
    advantages: [
      'Builds self-confidence and expressive communication skills.',
      'Preserves endangered local crafts, songs, and languages.',
      'Opens diverse careers in media, fashion, architecture, and tourism.',
    ],
    disadvantages: [
      'Tools, quality paints, and instruments can cost money for learners.',
      'Creative talent needs steady practice and patience to master.',
    ],
    table: {
      title: 'Fine Art vs Applied Art vs Performing Art',
      headers: ['Branch', 'Primary Purpose', 'Examples'],
      rows: [
        ['Fine Art', 'Beauty & emotional expression', 'Portrait painting, marble sculpture'],
        ['Applied Art', 'Utility + visual appeal', 'Poster design, pottery, Adire fabric'],
        ['Performing Art', 'Live audience storytelling', 'Choir music, stage play, Atilogwu dance'],
      ],
    },
    diagram: {
      title: 'Family Tree of Creative Arts',
      ascii: '            [CULTURAL & CREATIVE ARTS]\n           /            |             \\\n   [Visual Arts]     [Music]    [Drama & Dance]\n   /          \\        |               |\n Fine       Applied   Vocal /      Stage / Folk\n(Paint)     (Craft)  Instrument   Storytelling',
      description: 'CCA unifies visual creation, musical sound, and live movement/theatre under one roof.',
    },
    workedExamples: [
      {
        problem: 'Classify each item as Fine Art, Applied Art, or Performing Art: (a) a carved clay water pot, (b) a stage play on road safety, (c) a landscape painting in a museum.',
        steps: [
          'Clay water pot serves an everyday drinking/storage use → **Applied Art (Ceramics)**.',
          'Stage play uses live actors before an audience → **Performing Art (Drama)**.',
          'Museum landscape painting exists purely for visual enjoyment → **Fine Art**.',
        ],
        answer: '(a) Applied Art; (b) Performing Art; (c) Fine Art.',
      },
    ],
    keyPoints: [
      'CCA covers Visual Arts, Music, Drama, and Dance.',
      'Fine art focuses on beauty/expression; applied art adds daily practical use.',
      'Creative arts preserve culture, educate communities, and generate income.',
    ],
    topicSummary: 'Creative arts unite visual craft, music, drama, and dance to express human values, celebrate Nigerian heritage, and inspire careers.',
    practiceQuestions: [
      { question: 'Which branch covers art made mainly for everyday functional use?', options: ['Fine art', 'Applied art', 'Abstract mime', 'Choral music'], answer: 'Applied art', explanation: 'Applied art combines beauty with practical utility (e.g., textiles, posters, ceramics).' },
      { question: 'Drama, dance, and music belong to:', options: ['Applied crafts', 'Performing arts', 'Ceramics', 'Architecture'], answer: 'Performing arts', explanation: 'Performing arts are presented live before an audience.' },
      { question: 'A painted canvas displayed purely for admiration is an example of:', options: ['Fine art', 'Leatherwork', 'Graphic logo', 'Pottery'], answer: 'Fine art', explanation: 'Fine art prioritizes beauty and emotional expression.' },
      { question: 'Bida brassware and Kano leatherwork represent traditional Nigerian:', options: ['Drama scripts', 'Crafts', 'Keyboarding', 'Solfa notes'], answer: 'Crafts', explanation: 'Both are renowned handmade Nigerian craft traditions.' },
      { question: 'The appreciation and study of beauty in art is called:', options: ['Aesthetics', 'Acoustics', 'Accounting', 'Anatomy'], answer: 'Aesthetics', explanation: 'Aesthetics examines what makes art pleasing and expressive.' },
      { question: 'Which of the following is NOT a branch of CCA?', options: ['Music', 'Visual Arts', 'Bookkeeping', 'Drama'], answer: 'Bookkeeping', explanation: 'Bookkeeping belongs to Business Studies, not Creative Arts.' },
    ],
  },
  {
    id: 'ng-cca-t1-s3',
    levelId: 'jss',
    subjectId: 'ng-cca',
    term: 'First Term',
    order: 3,
    title: 'Elements of Art (Line, Shape, Colour)',
    summary: 'Exploring how distinct lines, geometric and organic shapes, 3D forms, colours, textures, and space communicate mood and structure.',
    readMinutes: 9,
    introduction:
      'Think of how one **vertical line** feels tall and dignified like a skyscraper, while a **jagged zigzag line** radiates sudden lightning energy! Understanding **line, shape, form, colour, texture, and space** unlocks confident drawing.',
    definitions: [
      { term: 'Geometric Shape', meaning: 'Precise, mathematically named shapes like squares, circles, triangles, and rectangles.' },
      { term: 'Organic (Freeform) Shape', meaning: 'Natural, irregular curving shapes seen in leaves, clouds, puddles, and hills.' },
      { term: 'Form', meaning: 'Three-dimensional object having **height, width, and depth** (sphere, cube, cone, cylinder).' },
      { term: 'Positive Space', meaning: 'The area occupied directly by the **main subject** of the artwork.' },
      { term: 'Negative Space', meaning: 'The empty background area **around and between** main objects.' },
      { term: 'Contour Line', meaning: 'Outer boundary line defining the visible edge and silhouette of an object.' },
    ],
    formulas: [
      { label: 'Shape to Form Transformation', expression: '2D Shape (Height + Width)  +  Shading / Depth  =  3D Form', notes: 'Circle → Sphere; Triangle → Cone; Square → Cube; Rectangle → Cylinder.' },
    ],
    notes: [
      'A classic artist secret: check your **negative space** around a chair or cup—it immediately exposes wrong drawing proportions!',
    ],
    sections: [
      {
        heading: 'Emotional Meanings of Lines',
        paragraphs: [
          '**Horizontal lines** suggest calm horizons and rest; **vertical lines** imply strength and growth; **diagonal lines** suggest speed and action; **curved lines** feel gentle and natural; **zigzag lines** spark tension or excitement.',
        ],
      },
      {
        heading: 'Depth and Space on Flat Paper',
        paragraphs: [
          'Artists trick flat paper into showing deep 3D space by **overlapping** front objects over rear ones, drawing distant items **smaller and higher**, and lightening far-away colours (**atmospheric perspective**).',
        ],
      },
    ],
    typesList: [
      { name: 'Contour & Structural Lines', description: 'Outline edges cleanly or map inner fold lines inside figures.' },
      { name: 'Geometric Forms', description: 'Cube, sphere, cylinder, pyramid, and cone—found inside everyday mugs and buildings.' },
      { name: 'Implied Texture', description: 'Dot, hatching, or wavy strokes making flat paper look hairy, wooden, or rocky.' },
      { name: 'Positive & Negative Space', description: 'Subject plus breathing room around it creating comfortable visual flow.' },
    ],
    characteristics: [
      'Every complex object can be sketched first from simple geometric shapes.',
      'Diagonal lines add lively dynamic energy compared to flat horizontals.',
      'Well-balanced negative space prevents crowded posters.',
      'Colour immediately sets warm cheerful or cool calm moods.',
    ],
    advantages: [
      'Simplifies drawing real objects accurately from observation.',
      'Adds realistic 3D solidity instead of flat cartoon outlines.',
      'Enhances graphic design, fashion sketches, and architectural plans.',
    ],
    disadvantages: [
      'Ignoring negative space leads to cramped off-centre pages.',
      'Heavy dark outlines flatten realistic shading if overdone.',
    ],
    table: {
      title: '2D Shapes vs Their 3D Forms',
      headers: ['2D Flat Shape', '3D Form Equivalent', 'Real Everyday Object'],
      rows: [
        ['Circle', 'Sphere', 'Football, orange'],
        ['Square', 'Cube', 'Die, cardboard box'],
        ['Rectangle', 'Cylinder / Cuboid', 'Tin can, textbook'],
        ['Triangle', 'Cone / Pyramid', 'Traffic cone, roof peak'],
      ],
    },
    diagram: {
      title: 'Expressive Character of Basic Lines',
      ascii: 'Horizontal  ---------   Calm, rest, horizon\nVertical    | | | | |   Strength, height, dignity\nDiagonal    / / / / /   Movement, speed, energy\nZigzag      /\\/\\/\\/\\/   Shock, excitement, tension\nCurved      ~~~~~~~     Grace, flow, nature',
      description: 'Before adding colour, simple line directions already speak clear emotional language.',
    },
    workedExamples: [
      {
        problem: 'Break down a simple clay cooking pot and lid into basic 2D/3D geometric forms to sketch it easily.',
        steps: [
          'Main round belly of the pot → **Sphere** (slightly flattened at base).',
          'Short neck opening at top → **Cylinder**.',
          'Sloping curved lid → **Shallow Cone** with small top sphere knob.',
        ],
        answer: 'Draw a flattened sphere base + narrow cylinder neck + shallow cone lid.',
      },
    ],
    keyPoints: [
      'Lines convey mood: horizontal (calm), vertical (strength), diagonal (action).',
      'Shapes are 2D flat areas; forms add 3D depth using shading.',
      'Managing negative space keeps drawings balanced and readable.',
    ],
    topicSummary: 'Mastering line direction, shape-to-form construction, texture, and space builds confident observation and expressive art.',
    practiceQuestions: [
      { question: 'Which line type best suggests calmness and rest?', options: ['Zigzag', 'Horizontal', 'Diagonal', 'Broken jagged'], answer: 'Horizontal', explanation: 'Horizontal lines mirror flat water and calm horizons.' },
      { question: 'A leaf or cloud edge is an example of:', options: ['Geometric shape', 'Organic shape', '3D cube', 'Negative rule'], answer: 'Organic shape', explanation: 'Natural irregular curves form organic shapes.' },
      { question: 'Adding shading to a 2D circle transforms it into a 3D:', options: ['Cylinder', 'Cube', 'Sphere', 'Pyramid'], answer: 'Sphere', explanation: 'A sphere is the three-dimensional equivalent of a circle.' },
      { question: 'The empty space surrounding the main subject of a drawing is:', options: ['Positive space', 'Negative space', 'Contour line', 'Value'], answer: 'Negative space', explanation: 'Negative space frames and highlights the main positive subject.' },
      { question: 'A tin of milk most closely resembles which 3D form?', options: ['Cone', 'Cylinder', 'Pyramid', 'Triangle'], answer: 'Cylinder', explanation: 'Cylinders have two flat circular ends connected by a curved wall.' },
      { question: 'Drawing distant trees smaller than nearby trees creates an illusion of:', options: ['Texture', 'Depth / Space', 'Texturelessness', 'Rhythm'], answer: 'Depth / Space', explanation: 'Size reduction signals distance and depth on flat paper.' },
    ],
  },
  {
    id: 'ng-cca-t1-s4',
    levelId: 'jss',
    subjectId: 'ng-cca',
    term: 'First Term',
    order: 4,
    title: 'Principles of Design (Balance, Rhythm)',
    summary: 'Applying symmetrical and asymmetrical balance, repetition, rhythm, proportion, contrast, and harmony to compose balanced artworks.',
    readMinutes: 9,
    introduction:
      'Have you ever looked at a room or magazine cover that felt slightly “tipped over” to one side? That happens when **principles of design**—especially **balance, rhythm, and proportion**—are ignored. Good composition feels effortless and natural.',
    definitions: [
      { term: 'Symmetrical (Formal) Balance', meaning: 'Mirror-image arrangement where left and right halves carry identical visual weight around a central axis.' },
      { term: 'Asymmetrical (Informal) Balance', meaning: 'Different objects on each side balanced by equal **visual weight** (e.g., one large dark circle balances three small light circles).' },
      { term: 'Radial Balance', meaning: 'Elements radiating evenly outward from one central point like a bicycle wheel, sunflower, or mandalas.' },
      { term: 'Rhythm', meaning: 'Visual beat created by repeating shapes, lines, or colours so the viewer’s eye flows smoothly across the page.' },
      { term: 'Proportion', meaning: 'Correct relative **size relationship** between parts of one object or between objects in a scene.' },
      { term: 'Harmony', meaning: 'Pleasing agreement among colours, shapes, and textures that avoids harsh jarring clashes.' },
    ],
    formulas: [
      { label: 'Visual Balance Principle', expression: 'Visual Weight (Left)  ≈  Visual Weight (Right)', notes: 'Large/dark items feel visually heavier than small/pale ones.' },
    ],
    notes: [
      'A classic distinction: **Repetition** uses the exact same motif again; **Rhythm** adds slight variation or spacing so the eye moves like music!',
    ],
    sections: [
      {
        heading: 'Three Ways to Achieve Balance',
        paragraphs: [
          'Use **symmetrical balance** for formal certificates, church facades, and traditional crowns. Use **asymmetrical balance** for lively modern posters and book covers. Use **radial balance** for decorative plates, woven mats, and clock dials.',
        ],
      },
      {
        heading: 'Mastering Variety Without Losing Unity',
        paragraphs: [
          'Repeating only identical grey squares looks boring; throwing random unrelated shapes everywhere looks messy. Pairing **consistent colours** with **gentle size variety** achieves exciting harmony.',
        ],
      },
    ],
    typesList: [
      { name: 'Regular Rhythm', description: 'Evenly spaced identical beats (brick walls, Ankara geometric borders).' },
      { name: 'Alternating Rhythm', description: 'Switching between two motifs (AB AB AB) such as dark-light weaving.' },
      { name: 'Progressive Rhythm', description: 'Gradual change in size or tone across space (ripples expanding on water).' },
      { name: 'Emphasis / Dominance', description: 'Making one hero object larger, brighter, or sharper than supporting elements.' },
    ],
    characteristics: [
      'Directs viewer attention deliberately instead of leaving it to chance.',
      'Makes textile prints and logos memorable and professional.',
      'Keeps portraits anatomically believable through proportion.',
      'Prevents heavy clustering on only one corner of the paper.',
    ],
    advantages: [
      'Turns simple geometric shapes into captivating pattern fabrics.',
      'Improves legibility in posters, textbooks, and web layouts.',
      'Builds natural aesthetic intuition for every creative craft.',
    ],
    disadvantages: [
      'Strict symmetry can sometimes look stiff or overly formal.',
      'Excessive contrast everywhere eliminates any clear focal point.',
    ],
    table: {
      title: 'Three Types of Visual Balance',
      headers: ['Balance Type', 'Arrangement', 'Real-World Example'],
      rows: [
        ['Symmetrical', 'Mirror halves across centre', 'National coat of arms, butterfly wings'],
        ['Asymmetrical', 'Unequal items with equal visual weight', 'Magazine cover, tree beside distant hut'],
        ['Radial', 'Spokes radiating from centre', 'Bicycle wheel, kola-nut dish, sunflower'],
      ],
    },
    diagram: {
      title: 'Visual Balance Comparison',
      ascii: 'SYMMETRICAL:     [O]   |   [O]\nASYMMETRICAL:    [###] |  (o) (o) (o)\nRADIAL:              \\ | /\n                    -- * --\n                     / | \\',
      description: 'Each layout achieves stability differently: mirroring, visual weight, or central radiation.',
    },
    workedExamples: [
      {
        problem: 'In a traditional human portrait, if the eyes are drawn too near the very top edge of the head, which principle is broken?',
        steps: [
          'Human eyes sit roughly **halfway** between the crown of the head and the chin.',
          'Placing them near the top misjudges relative **size and position** of facial parts.',
        ],
        answer: 'Proportion is broken (eyes should lie near the horizontal midline of the head).',
      },
    ],
    keyPoints: [
      'Balance comes in symmetrical, asymmetrical, and radial forms.',
      'Rhythm creates smooth visual flow through planned repetition.',
      'Proportion keeps sizes realistic; harmony ties variety into unity.',
    ],
    topicSummary: 'Balance, rhythm, proportion, contrast, and harmony turn scattered marks into intentional, pleasing design.',
    practiceQuestions: [
      { question: 'A bicycle wheel and a sunflower both show:', options: ['Asymmetrical balance', 'Radial balance', 'Distortion', 'Linear chaos'], answer: 'Radial balance', explanation: 'Parts radiate evenly outward from a central hub.' },
      { question: 'Mirror-image left and right sides illustrate:', options: ['Symmetrical balance', 'Random clutter', 'Progressive rhythm', 'Negative space'], answer: 'Symmetrical balance', explanation: 'Formal symmetry reflects identical weight across a centre axis.' },
      { question: 'Creating a musical sense of flow by repeating motifs is called:', options: ['Rhythm', 'Contour', 'Perspective', 'Shading'], answer: 'Rhythm', explanation: 'Visual rhythm guides the eye across repeated intervals.' },
      { question: 'The relative size relationship between parts of a drawing is:', options: ['Proportion', 'Texture', 'Contrast', 'Hue'], answer: 'Proportion', explanation: 'Good proportion keeps heads, hands, and furniture believable.' },
      { question: 'On a book cover, placing one large title left and a small photo right achieves:', options: ['Radial balance', 'Asymmetrical balance', 'Zero balance', 'Symmetry'], answer: 'Asymmetrical balance', explanation: 'Unequal objects balance visually without mirroring identically.' },
      { question: 'Why should a designer avoid making every part equally bright and loud?', options: ['Paper tears', 'Nothing stands out as the focal point (emphasis)', 'Pencils smudge', 'Colours turn grey'], answer: 'Nothing stands out as the focal point (emphasis)', explanation: 'Hierarchy and emphasis guide readers to the key message first.' },
    ],
  },
  {
    id: 'ng-cca-t1-s5',
    levelId: 'jss',
    subjectId: 'ng-cca',
    term: 'First Term',
    order: 5,
    title: 'Drawing & Shading Techniques',
    summary: 'Mastering graphite pencil grades (H to B) and five core shading methods—hatching, cross-hatching, stippling, smudging, and scribbling—to show light and shadow.',
    readMinutes: 9,
    introduction:
      'A plain pencil circle looks flat like a coin—add thoughtful **shading**, and suddenly it pops off the page like a juicy orange! Shading maps **light hitting an object** so viewers instantly sense solid 3D form.',
    definitions: [
      { term: 'Shading', meaning: 'Gradual application of light and dark tones to create an illusion of **3D volume and light**.' },
      { term: 'Light Source', meaning: 'Direction from which light hits the object (sun, lamp, or window), fixing highlights and shadows.' },
      { term: 'Highlight', meaning: 'Brightest spot on a surface facing directly toward the light source (often left white paper).' },
      { term: 'Cast Shadow', meaning: 'Dark shadow projected by the object onto the table or floor **away from** the light source.' },
      { term: 'Hatching', meaning: 'Drawing neat parallel diagonal lines closer together for darker tones and wider apart for lighter tones.' },
      { term: 'Pencil Grades (H & B)', meaning: '**H (Hard)** gives faint crisp lines for sketching; **B (Black/Soft)** gives rich dark tones for shading (HB is middle).' },
    ],
    formulas: [
      { label: 'Five Value Zones on a Lit Sphere', expression: 'Highlight  →  Mid-tone  →  Core Shadow  →  Reflected Light  →  Cast Shadow', notes: 'Reflected light bounces softly off the table back onto the dark bottom edge.' },
    ],
    notes: [
      'Avoid smearing soft 6B graphite wildly with sweaty fingers—use a clean **blending stump** or tissue, and lay a scrap sheet under your hand!',
    ],
    sections: [
      {
        heading: 'Five Classic Shading Methods',
        paragraphs: [
          '**Hatching** uses parallel strokes; **Cross-hatching** layers angled intersecting strokes for deep shadows; **Pointillism/Stippling** builds tone from tiny dots; **Blending/Smudging** creates silky skin and metal gradients; **Scribbling/Contour hatching** follows curved surfaces like curly hair or tree bark.',
        ],
      },
      {
        heading: 'Choosing the Right Pencil Grade',
        paragraphs: [
          'Sketch light layout guides with **2H or HB** so erasers lift them cleanly. Switch to **2B, 4B, and 6B** once outlines are sure to unlock velvety deep shadows and dramatic contrast.',
        ],
      },
    ],
    typesList: [
      { name: 'Hatching', description: 'Parallel straight or curved lines spaced tightly for dark areas.' },
      { name: 'Cross-Hatching', description: 'Overlapping crossed layers building rich dark shadow texture.' },
      { name: 'Pointillism (Stippling)', description: 'Dense clusters of fine ink or pencil dots—no smudges!' },
      { name: 'Blending / Smudging', description: 'Smooth continuous tonal transitions created with light pressure and tissue.' },
    ],
    characteristics: [
      'Shadow always falls directly opposite the light source.',
      'Closer strokes and heavier pressure deepen shadow values.',
      'Consistent light direction keeps multiple objects believable together.',
      'Highlights stay cleanest when bare white paper is preserved.',
    ],
    advantages: [
      'Transforms flat sketches into lifelike solid drawings.',
      'Requires only inexpensive pencils, eraser, and plain paper.',
      'Develops sharp observation of real light and form.',
    ],
    disadvantages: [
      'Heavy-handed sketching with B pencils scars paper and resists erasing.',
      'Over-blending can turn crisp drawings muddy and flat.',
    ],
    table: {
      title: 'Pencil Grades Guide',
      headers: ['Grade', 'Lead Character', 'Best Use'],
      rows: [
        ['2H / 4H', 'Hard & pale', 'Technical drawing & light guide lines'],
        ['HB', 'Balanced medium', 'Everyday writing & light sketching'],
        ['2B', 'Moderately soft & dark', 'General shading & outlines'],
        ['4B / 6B', 'Very soft & velvety black', 'Deep core shadows & expressive art'],
      ],
    },
    diagram: {
      title: 'Light & Shadow on a 3D Sphere',
      ascii: 'Light ->  *  (Highlight: bright white)\n            .::ooOO##  (Mid-tone -> Core shadow)\n         ============########   <- Cast shadow opposite light',
      description: 'Tone smoothly shifts from crisp white highlight through mid-tone into core shadow and grounded cast shadow.',
    },
    workedExamples: [
      {
        problem: 'A window lights a ceramic cup strictly from the LEFT side. Where do the highlight and cast shadow appear?',
        steps: [
          'Light hits the **left face** of the cup directly → **Highlight** sits on the left curve.',
          'Light is blocked behind the cup → **Core shadow** hugs the right side.',
          'Shadow falls across the table away from the window → **Cast shadow** stretches to the **right**.',
        ],
        answer: 'Highlight on the left; core shadow and cast shadow on the right.',
      },
    ],
    keyPoints: [
      'H pencils are hard and light; B pencils are soft and rich dark.',
      'Know the 5 shading techniques: hatching, cross-hatching, stippling, blending, scribbling.',
      'Always anchor cast shadows opposite the light source.',
    ],
    topicSummary: 'Consistent light direction, suitable pencil grades, and varied shading strokes give flat drawings believable 3D solidity.',
    practiceQuestions: [
      { question: 'Which pencil grade produces the darkest, softest shadow tones?', options: ['4H', '2H', 'HB', '6B'], answer: '6B', explanation: 'Higher B numbers indicate softer graphite that lays down deeper blacks.' },
      { question: 'Shading built exclusively from tiny dots is called:', options: ['Cross-hatching', 'Pointillism / Stippling', 'Smudging', 'Contouring'], answer: 'Pointillism / Stippling', explanation: 'Stippling uses dot density to represent light and dark.' },
      { question: 'Overlapping angled sets of parallel lines is known as:', options: ['Cross-hatching', 'Blending', 'Erasing', 'Wash'], answer: 'Cross-hatching', explanation: 'Layers crossing at angles deepen shadows neatly.' },
      { question: 'If sunlight hits a vase from the right, its cast shadow falls to the:', options: ['Right', 'Left', 'Top', 'Inside only'], answer: 'Left', explanation: 'Shadows always fall away from the light source.' },
      { question: 'The brightest patch receiving direct light is called the:', options: ['Core shadow', 'Highlight', 'Cast shadow', 'Mid-tone'], answer: 'Highlight', explanation: 'Highlights often leave the bright paper surface untouched.' },
      { question: 'Which pencil is best for faint initial construction lines?', options: ['6B', '8B', '2H', 'Charcoal'], answer: '2H', explanation: 'Hard H leads draw faint lines that erase cleanly without smudging.' },
    ],
  },
  {
    id: 'ng-cca-t1-s6',
    levelId: 'jss',
    subjectId: 'ng-cca',
    term: 'First Term',
    order: 6,
    title: 'Colour Theory & Colour Wheel',
    summary: 'Understanding primary, secondary, and tertiary colours, warm vs cool palettes, tints and shades, and harmonious colour schemes.',
    readMinutes: 10,
    introduction:
      'Red warns of danger, deep green celebrates Nigerian fertile soil, sky blue calms a clinic room, and sunshine yellow cheers a classroom! The **12-part colour wheel** reveals exactly how pigments mix and harmonize.',
    definitions: [
      { term: 'Primary Colours', meaning: 'Pure foundation pigments that **cannot be mixed** from others: **Red, Yellow, and Blue**.' },
      { term: 'Secondary Colours', meaning: 'Created by mixing two equal primary colours: **Orange (R+Y), Green (Y+B), Violet/Purple (B+R)**.' },
      { term: 'Tertiary Colours', meaning: 'Mixed from one primary plus one neighbouring secondary (e.g., **Red-Orange, Blue-Green**).' },
      { term: 'Complementary Colours', meaning: 'Colours sitting **directly opposite** each other on the wheel (Red–Green, Blue–Orange, Yellow–Purple) giving bold contrast.' },
      { term: 'Tint & Shade', meaning: '**Tint** = Colour + **White** (lighter, e.g. pink). **Shade** = Colour + **Black** (darker, e.g. maroon).' },
      { term: 'Analogous Colours', meaning: 'Three neighbouring colours sitting side by side on the wheel (e.g., Yellow, Yellow-Green, Green) creating calm harmony.' },
    ],
    formulas: [
      { label: 'Secondary Pigment Recipes', expression: 'Red + Yellow = Orange  |  Yellow + Blue = Green  |  Blue + Red = Violet', notes: 'Adding white makes a tint; adding black makes a shade.' },
    ],
    notes: [
      'A classic colour fact: **Black, White, and Grey** are **neutral (achromatic) colours**—they do not appear as hues on the standard colour wheel!',
    ],
    sections: [
      {
        heading: 'Warm Colours vs Cool Colours',
        paragraphs: [
          '**Warm colours** (Red, Orange, Yellow) remind us of fire and sunlight; they visually **advance** forward and spark energy. **Cool colours** (Blue, Green, Violet) recall water, shade, and forest; they visually **recede** and calm the eye.',
        ],
      },
      {
        heading: 'Symbolic Meanings in Nigerian Culture',
        paragraphs: [
          'In Nigeria, **Green** stands for agriculture and wealth, **White** signifies peace and purity, **Red** often signals energy, courage, or warning, and royal **Gold/Purple** convey honour and celebration.',
        ],
      },
    ],
    typesList: [
      { name: 'Monochromatic Scheme', description: 'One single hue expanded using its lighter tints and darker shades.' },
      { name: 'Analogous Scheme', description: 'Neighbours sharing a common parent colour for gentle, restful unity.' },
      { name: 'Complementary Scheme', description: 'Opposite wheel pairs that energize posters, sports kits, and logos.' },
      { name: 'Neutral Colours', description: 'Black, white, grey, and earthy brown supporting bright hues without clashing.' },
    ],
    characteristics: [
      'Three primary pigments generate the full 12-hue wheel.',
      'Complementary pairs pop strongly side by side yet mix toward dull grey/brown.',
      'Warm hues feel energetic and close; cool hues feel distant and soothing.',
      'Tints lighten value; shades darken value without changing hue family.',
    ],
    advantages: [
      'Saves paint by mixing secondary and tertiary hues from just 3 primaries + white/black.',
      'Prevents ugly accidental clashes in clothing, rooms, and posters.',
      'Strengthens emotional storytelling inside illustrations.',
    ],
    disadvantages: [
      'Cheap impure pigments can mix muddy instead of vivid purple or orange.',
      'Too much black added hastily dulls bright yellows into olive mud.',
    ],
    table: {
      title: 'Colour Wheel Pairs & Mixing Guide',
      headers: ['Colour Group', 'Members / Pairs', 'Visual Effect'],
      rows: [
        ['Primary', 'Red, Yellow, Blue', 'Pure base pigments'],
        ['Secondary', 'Orange, Green, Violet', 'Equal pairs of primaries'],
        ['Complementary', 'Red↔Green, Blue↔Orange, Yellow↔Violet', 'Highest vibrant contrast'],
        ['Warm', 'Red, Orange, Yellow', 'Cheerful, energetic, advances'],
        ['Cool', 'Blue, Green, Violet', 'Calm, fresh, recedes'],
      ],
    },
    diagram: {
      title: 'Simplified 6-Part Colour Wheel',
      ascii: '             [YELLOW]\n          /           \\\n    [ORANGE]         [GREEN]\n        |               |\n      [RED]          [BLUE]\n          \\           /\n            [VIOLET]',
      description: 'Opposite points (e.g., Red across from Green) are complements; neighbours blend harmoniously.',
    },
    workedExamples: [
      {
        problem: 'A student wants to paint a calm ocean sunrise background using ONLY Red, Yellow, Blue, White, and Black. How do they mix (a) sky pink, (b) sea teal/blue-green, and (c) deep night navy?',
        steps: [
          'Sky pink (tint of red) = **Red + generous White**.',
          'Sea blue-green (tertiary) = **Blue + touch of Yellow**.',
          'Deep navy (shade of blue) = **Blue + small amount of Black**.',
        ],
        answer: '(a) Red + White; (b) Blue + little Yellow; (c) Blue + little Black.',
      },
    ],
    keyPoints: [
      'Primary pigments are Red, Yellow, and Blue.',
      'Tint adds White; Shade adds Black; Neutral colours are Black, White, and Grey.',
      'Complementary opposites pop dramatically; analogous neighbours blend calmly.',
    ],
    topicSummary: 'The colour wheel organizes pigment mixing, warm-cool psychology, and harmonious combinations for confident painting and design.',
    practiceQuestions: [
      { question: 'Which group consists purely of primary pigment colours?', options: ['Red, Green, Blue', 'Red, Yellow, Blue', 'Orange, Green, Violet', 'Black, White, Grey'], answer: 'Red, Yellow, Blue', explanation: 'In pigment theory, primary colours are Red, Yellow, and Blue.' },
      { question: 'Mixing equal Yellow and Blue produces:', options: ['Orange', 'Purple', 'Green', 'Brown'], answer: 'Green', explanation: 'Yellow + Blue yields the secondary colour Green.' },
      { question: 'Adding White to a pure hue creates a:', options: ['Shade', 'Tint', 'Complement', 'Tertiary'], answer: 'Tint', explanation: 'Tints lighten a colour by mixing in white.' },
      { question: 'Which colour is directly complementary to Blue on the colour wheel?', options: ['Green', 'Orange', 'Violet', 'Cyan'], answer: 'Orange', explanation: 'Orange sits directly opposite Blue.' },
      { question: 'Which palette creates a calm, receding background?', options: ['Warm colours (red/orange)', 'Cool colours (blue/green/violet)', 'Neon flashes', 'Random dots'], answer: 'Cool colours (blue/green/violet)', explanation: 'Cool colours feel soothing and visually step backward.' },
      { question: 'Black, white, and grey are classed as:', options: ['Tertiary colours', 'Secondary colours', 'Neutral (achromatic) colours', 'Warm hues'], answer: 'Neutral (achromatic) colours', explanation: 'Neutrals contain no vivid hue on the colour wheel.' },
    ],
  },
  {
    id: 'ng-cca-t1-s7',
    levelId: 'jss',
    subjectId: 'ng-cca',
    term: 'First Term',
    order: 7,
    title: 'Still-Life & Nature Drawing',
    summary: 'Setting up balanced everyday arrangements and botanical specimens, applying observation, overlapping, ellipse accuracy, and honest shading.',
    readMinutes: 9,
    introduction:
      'Artists train their eyes best by drawing real objects sitting right in front of them! **Still-life drawing** studies arranged man-made items (kettles, books, bottles), while **nature drawing** observes living organic specimens (leaves, shells, maize cobs, flowers).',
    definitions: [
      { term: 'Still-Life Drawing', meaning: 'Observational drawing of **inanimate, arranged man-made objects** such as jugs, baskets, shoes, or fruits on a table.' },
      { term: 'Nature Drawing', meaning: 'Careful study of **natural objects** like branches, feathers, seashells, seed pods, fish, or fresh leaves.' },
      { term: 'Ellipse', meaning: 'The flattened oval appearance of a **circle** (like a cup rim or plate) viewed at an angle rather than straight overhead.' },
      { term: 'Overlapping', meaning: 'Placing one object slightly in front of another so it hides part of the rear object, creating instant depth.' },
      { term: 'Composition Setup', meaning: 'Arranging 3–5 objects of varied heights, textures, and shapes in a unified natural group.' },
      { term: 'Eye Level (Horizon)', meaning: 'Horizontal height of the artist’s eyes; rims below eye level appear as wider open ellipses.' },
    ],
    formulas: [
      { label: 'Observation Workflow', expression: 'Block Shapes  →  Check Proportions  →  Refine Contours  →  Shade Light & Shadows', notes: 'Spend 50% of your time looking at the object, not just the paper!' },
    ],
    notes: [
      'A classic mistake in cup rims: NEVER draw pointed **football / almond corners** on ellipses—keep both left and right ends softly rounded!',
    ],
    sections: [
      {
        heading: 'Setting Up a Winning Still-Life Group',
        paragraphs: [
          'Combine **varied heights** (tall bottle beside low bowl), **contrasting textures** (shiny metal kettle next to woven basket or rough yam), and **gentle overlapping** on a plain draped cloth—never line objects up rigidly like soldiers in one flat row!',
        ],
      },
      {
        heading: 'Capturing Details in Nature Drawing',
        paragraphs: [
          'Trace central veins, serrated leaf edges, insect notches, and subtle bends honestly. Natural forms are rarely mathematically identical—those tiny imperfections make nature drawings feel alive.',
        ],
      },
    ],
    typesList: [
      { name: 'Kitchen Still-Life', description: 'Enamel mug, kettle, mortar & pestle, onions, tomatoes.' },
      { name: 'Study Desk Still-Life', description: 'Stacked textbooks, open pencil case, spectacles, water flask.' },
      { name: 'Botanical Nature Study', description: 'Hibiscus flower, mango branch, palm frond, cut pawpaw showing seeds.' },
      { name: 'Marine / Zoological Study', description: 'Conch shell, dried starfish, bird feather, snail shell spirals.' },
    ],
    characteristics: [
      'Drawn directly from real physical sight (observation), not guesswork.',
      'Objects sit firmly on a table surface anchored by contact shadows.',
      'Ellipses flatten closer to eye level and open wider far below eye level.',
      'Strong tonal contrast separates foreground shiny items from soft cloth folds.',
    ],
    advantages: [
      'Sharpens hand-eye coordination faster than copying flat cartoons.',
      'Still subjects never move or blink while beginners practise.',
      'Builds deep understanding of proportion, texture, and light.',
    ],
    disadvantages: [
      'Fresh flowers and cut fruit wilt or brown over long drawing sessions.',
      'Shifting your chair sideways alters every angle and ruins ellipses.',
    ],
    table: {
      title: 'Still-Life vs Nature Drawing',
      headers: ['Feature', 'Still-Life Drawing', 'Nature Drawing'],
      rows: [
        ['Main Subjects', 'Man-made everyday objects', 'Plants, leaves, shells, feathers'],
        ['Typical Edges', 'Geometric & precise curves', 'Organic, uneven, flowing forms'],
        ['Key Challenge', 'Smooth ellipses & straight symmetry', 'Fine textures, veins & organic growth'],
        ['Lighting', 'Steady indoor lamp or window', 'Soft natural daylight preferred'],
      ],
    },
    diagram: {
      title: 'How Eye Level Shapes an Ellipse',
      ascii: 'At Eye Level:        ========    (flat straight line)\nSlightly Below:      (------)    (narrow oval)\nWell Below Eyes:    (        )   (wide open oval)\n  Keep left & right corners SMOOTHLY ROUNDED — never pointy!',
      description: 'As a circular cup rim drops further below your eye line, the visible ellipse opens wider.',
    },
    workedExamples: [
      {
        problem: 'A student places a bottle, a bowl, and a spoon side by side with big gaps between them on the table. How can they improve the composition?',
        steps: [
          'Slide the **bowl slightly in front of** the tall bottle base to create **overlapping**.',
          'Angle the **spoon diagonally** pointing toward the bowl to lead the viewer’s eye inward.',
          'Add one soft **folded cloth** underneath to tie all three items into a single connected triangle.',
        ],
        answer: 'Overlap the bowl in front of the bottle, angle the spoon diagonally, and ground them on a draped cloth.',
      },
    ],
    keyPoints: [
      'Still-life studies man-made items; nature drawing studies living/natural forms.',
      'Always keep ellipse ends smoothly rounded, never pointed.',
      'Overlapping and grounded contact shadows instantly create 3D depth.',
    ],
    topicSummary: 'Observing real objects honestly—checking proportions, rounded ellipses, overlapping, and consistent shadows—turns everyday scenes into convincing art.',
    practiceQuestions: [
      { question: 'A circle viewed from a side angle appears as an:', options: ['Angle', 'Ellipse', 'Triangle', 'Square'], answer: 'Ellipse', explanation: 'Perspective foreshortens a circle into an oval ellipse.' },
      { question: 'Drawing a hibiscus branch and seashell is an example of:', options: ['Still-life only', 'Nature drawing', 'Graphic poster', 'Abstract logo'], answer: 'Nature drawing', explanation: 'Organic plants and shells fall under nature drawing.' },
      { question: 'Which arrangement gives the strongest sense of depth?', options: ['Wide gaps between objects in a straight line', 'Varied heights with gentle overlapping', 'All objects same size floating high', 'Hiding cast shadows'], answer: 'Varied heights with gentle overlapping', explanation: 'Overlapping clearly shows which object stands closer to the viewer.' },
      { question: 'As a cup rim sits closer to exact eye level, its ellipse looks:', options: ['Wider like a full circle', 'Flatter toward a straight line', 'Pointed like a star', 'Square'], answer: 'Flatter toward a straight line', explanation: 'At exact eye level, a horizontal circular rim flattens into a straight line.' },
      { question: 'Which mistake makes cylindrical jugs look wrong?', options: ['Rounded sides', 'Pointed football corners on ellipses', 'Consistent shadows', 'Light guide lines'], answer: 'Pointed football corners on ellipses', explanation: 'Real circular rims never form sharp pointed corners.' },
      { question: 'Why should students keep their chair in one exact spot while drawing?', options: ['To save ink', 'Moving changes perspective angles and proportions', 'Pencils break', 'Lighting turns off'], answer: 'Moving changes perspective angles and proportions', explanation: 'Changing viewpoint shifts every overlap and ellipse.' },
    ],
  },
  {
    id: 'ng-cca-t1-s8',
    levelId: 'jss',
    subjectId: 'ng-cca',
    term: 'First Term',
    order: 8,
    title: 'Lettering & Simple Poster Design',
    summary: 'Designing clean Gothic block lettering and eye-catching school or health posters using clear hierarchy, spacing, margins, and bold colour contrast.',
    readMinutes: 9,
    introduction:
      'A brilliant message dies instantly if nobody can read the sign from across the street! **Lettering and poster design** combine crisp typography, short punchy slogans, bold illustrations, and generous breathing room to inform or inspire in **three seconds**.',
    definitions: [
      { term: 'Lettering', meaning: 'The art of carefully constructing clear, well-proportioned alphabetic characters by hand or computer.' },
      { term: 'Graphic Design', meaning: 'Visual communication combining text, colour, layout, and symbols to advertise, inform, or educate.' },
      { term: 'Poster', meaning: 'Large printed or hand-painted sheet displayed publicly to announce events, promote goods, or teach safety/health habits.' },
      { term: 'Sans-Serif (Block/Gothic)', meaning: 'Clean bold letters **without tiny decorative feet**—ideal for distance readability on posters.' },
      { term: 'Serif', meaning: 'Traditional letters bearing small strokes/feet at line ends (common inside newspapers and books).' },
      { term: 'Visual Hierarchy', meaning: 'Ranking headline largest, subtext medium, and venue/date neatly so readers scan effortlessly.' },
    ],
    formulas: [
      { label: 'Three-Second Poster Rule', expression: 'Short Punchy Headline  +  Strong Relevant Image  +  High Colour Contrast  +  Clear Call-to-Action', notes: 'Cut extra paragraphs—a poster is a shout, not an essay!' },
    ],
    notes: [
      'Always rule faint **cap height, waist height, and baseline** guidelines lightly with an H pencil before constructing block letters!',
    ],
    sections: [
      {
        heading: 'Spacing and Neat Alignment',
        paragraphs: [
          'Keep equal visual gaps between letters (**kerning**) and generous **margins** around all four outer edges so text never feels squeezed against the paper border. Align headlines centrally or cleanly flush-left.',
        ],
      },
      {
        heading: 'Popular Poster Categories in Nigeria',
        paragraphs: [
          '**Educational/Civic posters** (handwashing, anti-malaria, tree planting), **Commercial posters** (new juice launch, barber shop rates), and **Event posters** (inter-house sports, cultural day, choir concert).',
        ],
      },
    ],
    typesList: [
      { name: 'Block / Gothic (Sans-Serif)', description: 'Even stroke thickness; fastest to read from far across a school hall.' },
      { name: 'Roman (Serif)', description: 'Thick-thin elegant strokes with small feet for formal certificates and books.' },
      { name: 'Script / Calligraphy', description: 'Flowing connected handwriting ideal for wedding cards and invitations.' },
      { name: 'Decorative / Display', description: 'Creative themed letters used sparingly for titles or logos.' },
    ],
    characteristics: [
      'Uses minimal words (often under 12–15 main words).',
      'Headline reads clearly from several metres away.',
      'One strong relevant illustration reinforces the message immediately.',
      'Maximum 2–3 harmonious high-contrast colours.',
    ],
    advantages: [
      'Spreads vital health, civic, and event news cheaply to crowds.',
      'Builds transferable graphic design skills for digital media.',
      'Reinforces clarity and concise writing.',
    ],
    disadvantages: [
      'Crowded tiny paragraphs make passers-by walk straight past.',
      'Poor outdoor weather protection fades hand-painted paper posters.',
    ],
    table: {
      title: 'Common Lettering Families',
      headers: ['Style', 'Key Feature', 'Best Use'],
      rows: [
        ['Gothic / Sans-Serif', 'Even strokes, no serifs/feet', 'Posters, road signs, headlines'],
        ['Roman / Serif', 'Small end feet, thick-thin contrast', 'Books, certificates, newspapers'],
        ['Script / Italic', 'Flowing slanted handwriting', 'Invitations, greeting cards'],
      ],
    },
    diagram: {
      title: 'Effective Poster Layout Blueprint',
      ascii: '+------------------------------------+\n|  [BIG BOLD HEADLINE: STAY SAFE!]   |\n|                                    |\n|         [ Clear Single             |\n|           Illustration ]           |\n|                                    |\n|  Wash hands with soap & clean H2O  |\n|    Venue: School Hall | Fri 10am   |\n+------------------------------------+',
      description: 'Generous margins, giant top headline, central visual, and crisp bottom details catch eyes in 3 seconds.',
    },
    workedExamples: [
      {
        problem: 'Draft the layout plan for a JSS “Keep Our School Clean” awareness poster using only 3 colours.',
        steps: [
          'Choose high-contrast palette: **White background**, **Forest Green** (cleanliness/nature), **Bright Red** accent only for key action word.',
          'Headline at top in bold Gothic block letters: **“BIN IT, DON’T DROP IT!”**.',
          'Central simple drawing: smiling student placing a wrapper into a green waste bin.',
          'Small neat footer: **“Clean School, Healthy Minds — Eco Club.”**',
        ],
        answer: '3-colour bold layout with crisp slogan, clean central visual, generous margins, and clear footer.',
      },
    ],
    keyPoints: [
      'Rule light top and base guide lines before lettering any poster.',
      'Sans-serif block letters read fastest from a distance.',
      'Great posters keep text brief, margins wide, and contrast strong.',
    ],
    topicSummary: 'Clear lettering proportions, visual hierarchy, bold colour contrast, and concise slogans make posters communicate immediately.',
    practiceQuestions: [
      { question: 'Which lettering style lacks small decorative feet and reads best on posters?', options: ['Gothic / Sans-Serif', 'Script', 'Old cursive', 'Tiny handwriting'], answer: 'Gothic / Sans-Serif', explanation: 'Sans-serif letters stay bold and legible from far away.' },
      { question: 'Why should posters use very few words?', options: ['Ink is banned', 'Passers-by should grasp the message within seconds', 'Teachers dislike spelling', 'Paper shrinks'], answer: 'Passers-by should grasp the message within seconds', explanation: 'Short punchy slogans communicate immediately in public spaces.' },
      { question: 'The small decorative strokes on the ends of Roman letters are called:', options: ['Margins', 'Serifs', 'Guidelines', 'Ellipses'], answer: 'Serifs', explanation: 'Serifs distinguish traditional Roman lettering from sans-serif.' },
      { question: 'Which text combination offers the highest outdoor readability?', options: ['Yellow on white', 'Black on bright yellow', 'Light blue on sky blue', 'Pale grey on white'], answer: 'Black on bright yellow', explanation: 'Dark black against luminous yellow creates maximum contrast.' },
      { question: 'Empty space left cleanly around all four edges of a poster is the:', options: ['Margin', 'Serif', 'Headline', 'Stencil'], answer: 'Margin', explanation: 'Margins frame the design neatly and prevent crowded edges.' },
      { question: 'Making the main title largest and details smallest demonstrates:', options: ['Randomness', 'Visual hierarchy', 'Symmetry', 'Stippling'], answer: 'Visual hierarchy', explanation: 'Hierarchy guides the reader’s eye in logical order.' },
    ],
  },
];
