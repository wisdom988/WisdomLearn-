import type {ExtraSubjectTopic} from '../../types';

export const DYEING_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-dyeing-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'Third Term',
    order: 1,
    title: 'Advanced Resist Techniques: Marble, Plangi and Tritik',
    summary: 'Marble dyeing (suminagashi), plangi (string binding resist), and tritik (stitched gathered resist) traditions.',
    readMinutes: 12,
    definitions: [
      { term: 'Marble Dyeing', meaning: 'Floating dye colors on water or a thickened size bath, creating swirling marbled patterns transferred to fabric.' },
      { term: 'Plangi', meaning: 'An ancient tie-resist technique where small areas of cloth are tightly bound with thread to create intricate dotted patterns.' },
      { term: 'Tritik', meaning: 'A resist technique using simple stitched running stitches that are gathered and pulled extremely tight before dyeing.' },
      { term: 'Suminagashi', meaning: 'Japanese floating ink marbling technique meaning "floating ink".' },
      { term: 'Size Bath', meaning: 'A thickened water bath (using carrageenan or methylcellulose) supporting floating colors in marbling.' }
    ],
    notes: [
      'Advanced resist techniques offer breathtaking artistic variety beyond standard tie-dye.',
      'Tritik and plangi create delicate, intricate dotted and linear motifs.'
    ],
    sections: [
      {
        heading: 'Marble Dyeing (Suminagashi / Water Marbling)',
        paragraphs: [
          'Marble dyeing floats colored inks or dyes on the surface of a thickened water bath. Artisans swirl the colors into intricate geometric or organic marble patterns using stylus pins or combs, then gently lay fabric or paper on top to absorb the floating design instantly.'
        ]
      },
      {
        heading: 'Plangi and Tritik Resist Traditions',
        paragraphs: [
          'Plangi involves pinching tiny points of fabric and wrapping thread tightly around each stem to form starry dotted patterns. Tritik uses simple running stitches sewn along curves; pulling threads tight compresses the fabric into dense protective shields against dye.'
        ]
      }
    ],
    typesList: [
      { name: 'Water Marbling', description: 'Floating inks transferred from water surface.' },
      { name: 'Plangi (Seed Bindings)', description: 'Tying tiny seeds or pebbles into cloth.' },
      { name: 'Tritik Stitching', description: 'Stitched and gathered linear resist.' }
    ],
    characteristics: [
      'Exquisite, delicate dotted textures (plangi).',
      'Fluid, organic swirling marble motifs.',
      'Requires nimble finger dexterity.'
    ],
    advantages: [
      'Creates unique one-of-a-kind wearable art.',
      'Deep historical and cultural artisan pedigree.',
      'Stunning visual sophistication.'
    ],
    disadvantages: [
      'Extremely labor-intensive and time-consuming handcraft.',
      'Requires patience and steady hands.'
    ],
    table: {
      title: 'Advanced Resist Techniques Comparison',
      headers: ['Technique', 'Resist Mechanism', 'Visual Result'],
      rows: [
        ['Marble Dyeing', 'Floating dyes on thickened water surface', 'Swirling, fluid marble veins'],
        ['Plangi', 'Tying tiny seed points with thread', 'Starry constellations of tiny white dots'],
        ['Tritik', 'Stitched running lines pulled tight', 'Graphic linear dashes and organic curves']
      ]
    },
    diagram: {
      title: 'Water Marbling Transfer Principle',
      ascii:
        '   [Floating Dyes on Water Size] ──► [Fabric Gently Laid on Surface] ──► [Design Transferred Instantly]',
      description: 'Transferring floating marble ink designs onto fabric.'
    },
    workedExamples: [
      {
        problem: 'If a plangi artisan ties 120 tiny seed dots into a silk scarf before indigo dyeing, approximately how many white resist dots will appear upon untying?',
        steps: [
          'Each seed tie protects a point from dye absorption.',
          'Number of seed ties = 120.',
          'Therefore, 120 white resist dots will appear.'
        ],
        answer: '120 white resist dots.'
      }
    ],
    keyPoints: [
      'Marble dyeing transfers floating colors from a water size bath onto fabric.',
      'Plangi creates starry dotted motifs by binding tiny points with thread.',
      'Tritik uses stitched and gathered running lines for linear resist patterns.'
    ],
    topicSummary: 'Comprehensive study of marble dyeing, suminagashi, plangi, and tritik advanced resist techniques.',
    practiceQuestions: [
      {
        question: 'What is "marble dyeing" (suminagashi)?',
        options: ['Carving marble stone sculptures', 'Floating dye colors on a thickened water surface and transferring them to fabric', 'Boiling fabric in mud', 'Printing with metal blocks'],
        answer: 'Floating dye colors on a thickened water surface and transferring them to fabric',
        explanation: 'Water marbling floats inks on water, transferring swirling patterns to cloth.'
      },
      {
        question: 'What pattern does "Plangi" produce on fabric?',
        options: ['Solid black squares', 'Starry constellations of tiny white resist dots from bound seed points', 'Thick plastic stripes', 'Straight grid lines'],
        answer: 'Starry constellations of tiny white resist dots from bound seed points',
        explanation: 'Plangi binds tiny points to create delicate starry dot constellations.'
      },
      {
        question: 'What is "Tritik"?',
        options: ['A sewing machine brand', 'A resist technique using stitched running lines pulled tight before dyeing', 'A chemical bleaching powder', 'A synthetic dye class'],
        answer: 'A resist technique using stitched running lines pulled tight before dyeing',
        explanation: 'Tritik uses stitched gathering threads to create linear resist patterns.'
      },
      {
        question: 'What is the purpose of a thickened "size bath" in water marbling?',
        options: ['To wash dirty clothes', 'To support floating colors on the water surface without dissolving instantly', 'To glue fabric together', 'To bleach fabric white'],
        answer: 'To support floating colors on the water surface without dissolving instantly',
        explanation: 'Thickened size baths support floating inks so they can be swirled and transferred.'
      },
      {
        question: 'Which technique is known in Japanese tradition as "suminagashi"?',
        options: ['Floating ink marbling', 'Wood block carving', 'Screen printing', 'Screen washing'],
        answer: 'Floating ink marbling',
        explanation: 'Suminagashi translates to "floating ink" in Japanese marbling.'
      },
      {
        question: 'What characteristic do plangi and tritik share?',
        options: ['Both use hot molten wax', 'Both are manual hand-manipulated thread-resist techniques', 'Both require printing presses', 'Both use polyester inks'],
        answer: 'Both are manual hand-manipulated thread-resist techniques',
        explanation: 'Plangi and tritik both use thread binding and stitching to resist dye.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'Third Term',
    order: 2,
    title: 'Textile Testing and Quality Assurance Standards',
    summary: 'Testing washfastness, crocking, lightfastness, tensile strength, pH testing, and standard laboratory protocols.',
    readMinutes: 14,
    definitions: [
      { term: 'Quality Assurance (QA)', meaning: 'Systematic processes ensuring textile products meet specified quality and safety standards.' },
      { term: 'Tensile Strength', meaning: 'The resistance of a material to breaking under tension or pulling force.' },
      { term: 'Grey Scale', meaning: 'A standardized scale of contrast chips used to visually rate color fading and staining in fastness tests.' },
      { term: 'Crockmeter', meaning: 'A laboratory machine testing color transfer (crocking) by rubbing white cloth against dyed fabric.' },
      { term: 'AATCC / ISO', meaning: 'International organizations publishing standardized textile testing test methods.' }
    ],
    notes: [
      'Commercial textile buyers require certified test reports verifying washfastness and durability.',
      'Standardized testing guarantees consistent consumer performance.'
    ],
    sections: [
      {
        heading: 'Laboratory Fastness Testing',
        paragraphs: [
          'Textiles undergo rigorous laboratory testing. Washfastness is tested by agitating dyed fabric samples with multi-fiber strips in hot detergent baths, then evaluating color staining using standard Grey Scales.',
          'Crocking resistance is measured using a crockmeter, rubbing dry and wet white cotton cloths against the dyed fabric to check for color transfer.'
        ]
      },
      {
        heading: 'Physical and Chemical Testing',
        paragraphs: [
          'Tensile strength testing measures fabric breaking load on tensile machines. pH testing ensures fabric acidity/alkalinity falls within safe skin-contact limits (pH 6.0 to 7.5).'
        ]
      }
    ],
    typesList: [
      { name: 'Washfastness Testing', description: 'Evaluating color bleeding and fading in laundering.' },
      { name: 'Crocking Testing', description: 'Measuring color transfer from rubbing.' },
      { name: 'Tensile Strength', description: 'Testing fabric tearing and breaking resistance.' }
    ],
    characteristics: [
      'Standardized, repeatable laboratory test procedures.',
      'Objective rating using ISO/AATCC Grey Scales.',
      'Ensures consumer safety and garment durability.'
    ],
    advantages: [
      'Prevents defective fabrics from reaching retail markets.',
      'Builds international buyer trust and export compliance.',
      'Guarantees high performance.'
    ],
    disadvantages: [
      'Requires specialized laboratory testing equipment and climate-controlled rooms.',
      'Testing adds production time.'
    ],
    table: {
      title: 'Standard Textile Tests and Equipment',
      headers: ['Test Type', 'Testing Equipment', 'Purpose'],
      rows: [
        ['Washfastness', 'Launder-Ometer machine + Grey Scales', 'Evaluates color fading and staining during laundering'],
        ['Crocking', 'Crockmeter machine + white cotton cloth', 'Measures dry and wet color rubbing transfer'],
        ['Tensile Strength', 'Tensile strength breaking machine', 'Measures fabric tearing and breaking load'],
        ['pH Testing', 'pH meter or indicator strips', 'Checks residual acidity/alkalinity for skin safety']
      ]
    },
    diagram: {
      title: 'Grey Scale Rating Principle',
      ascii:
        '   [Rating 5 (No Color Change)] ──► [Rating 1 (Severe Color Fading)]',
      description: 'ISO Grey Scale rating system for evaluating textile color fastness.'
    },
    workedExamples: [
      {
        problem: 'If a dyed cotton fabric sample receives an ISO washfastness rating of 4 out of 5 on the Grey Scale, how would you rate its color fastness performance?',
        steps: [
          'ISO Grey Scale rates fastness from 1 (very poor) to 5 (excellent / negligible change).',
          'A rating of 4 indicates very good fastness with only slight color change.'
        ],
        answer: 'Very good fastness (slight color change).'
      }
    ],
    keyPoints: [
      'Quality assurance testing guarantees textiles meet international ISO/AATCC standards.',
      'Washfastness and crocking tests evaluate color durability during washing and rubbing.',
      'Grey Scales provide objective visual ratings for fading and staining.'
    ],
    topicSummary: 'Comprehensive study of textile testing standards, washfastness, crocking, tensile strength, and quality assurance.',
    practiceQuestions: [
      {
        question: 'What laboratory machine is used to test color transfer caused by rubbing dyed fabric?',
        options: ['A launder-ometer', 'A crockmeter', 'A tensile strength tester', 'A sewing machine'],
        answer: 'A crockmeter',
        explanation: 'A crockmeter rubs white cloth against dyed fabric to measure crocking fastness.'
      },
      {
        question: 'What is the purpose of the ISO Grey Scale in textile testing?',
        options: ['To weigh fabric on a scale', 'To visually rate and evaluate color fading and staining objectively', 'To measure fabric temperature', 'To calculate dye price'],
        answer: 'To visually rate and evaluate color fading and staining objectively',
        explanation: 'Grey Scales provide standardized chips to rate fastness from 1 to 5.'
      },
      {
        question: 'What does tensile strength testing measure in fabrics?',
        options: ['Color brightness', 'The resistance of fabric to breaking under pulling tension', 'Water absorption speed', 'Fabric weight per square meter'],
        answer: 'The resistance of fabric to breaking under pulling tension',
        explanation: 'Tensile testing measures breaking load and tear resistance.'
      },
      {
        question: 'What is the ideal safe pH range for finished garments touching human skin?',
        options: ['pH 1 to 3 (acidic)', 'pH 6.0 to 7.5 (neutral)', 'pH 12 to 14 (alkaline)', 'Zero pH'],
        answer: 'pH 6.0 to 7.5 (neutral)',
        explanation: 'Skin-safe garments should have a neutral pH between 6.0 and 7.5.'
      },
      {
        question: 'What do AATCC and ISO publish for the textile industry?',
        options: ['Fashion magazines', 'Standardized laboratory testing methods', 'Sewing patterns', 'Dye recipes'],
        answer: 'Standardized laboratory testing methods',
        explanation: 'AATCC and ISO establish global standardized testing protocols.'
      },
      {
        question: 'A washfastness rating of 5 on the Grey Scale indicates:',
        options: ['Severe color destruction', 'Excellent fastness with negligible or zero color change', 'Fabric dissolved in water', 'Completely washed-out color'],
        answer: 'Excellent fastness with negligible or zero color change',
        explanation: 'Rating 5 represents top-tier fastness with zero visible color change.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'Third Term',
    order: 3,
    title: 'Textile Printing Paste Additives and Auxiliaries',
    summary: 'Hygroscopic agents (urea), anti-foaming agents, binders for pigments, emulsifiers, and printing auxiliaries.',
    readMinutes: 12,
    definitions: [
      { term: 'Hygroscopic Agent', meaning: 'A substance (like urea) that attracts and retains moisture from the air, keeping printing paste moist.' },
      { term: 'Binder', meaning: 'A synthetic resin adhesive that locks pigment particles permanently onto fabric during heat curing.' },
      { term: 'Anti-Foaming Agent', meaning: 'An additive that prevents undesirable bubbles and foam from forming in printing pastes.' },
      { term: 'Emulsifier', meaning: 'A chemical compound assisting the mixing of oil and water phases in pigment printing emulsions.' },
      { term: 'Auxiliary', meaning: 'Chemical additives used in textile processing to enhance efficiency, penetration, or fixation.' }
    ],
    notes: [
      'Printing pastes require chemical auxiliaries like urea to keep moisture active during steaming and dye fixation.',
      'Pigment printing requires synthetic resin binders because pigments have no chemical affinity for fibers on their own.'
    ],
    sections: [
      {
        heading: 'Role of Auxiliaries in Printing Pastes',
        paragraphs: [
          'Textile printing pastes are complex formulations. Hygroscopic agents like urea attract moisture during steaming, helping reactive dyes dissolve and penetrate cellulose fibers. Binders act as glues, binding insoluble pigment particles permanently onto fabric.',
          'Anti-foaming agents eliminate bubbles that cause pinhole printing defects.'
        ]
      },
      {
        heading: 'Pigment Binders and Curing',
        paragraphs: [
          'Unlike reactive dyes that bond chemically, pigment colorants require acrylic or polyurethane resin binders. After printing and drying, garments must be cured in a heat press or oven at 150°C - 160°C to cross-link the binder resin.'
        ]
      }
    ],
    typesList: [
      { name: 'Urea (Hygroscopic Agent)', description: 'Retains moisture during steaming for dye fixation.' },
      { name: 'Acrylic Resin Binders', description: 'Glues pigment particles to fabric during heat curing.' },
      { name: 'Anti-Foaming Agents', description: 'Prevents pinhole air bubbles in paste.' }
    ],
    characteristics: [
      'Optimizes printing paste viscosity and fixation performance.',
      'Ensures washfast pigment adhesion.',
      'Prevents premature drying on screens.'
    ],
    advantages: [
      'Improves print clarity, depth of shade, and wash durability.',
      'Prevents screen clogging from dried paste.',
      'Reliable industrial performance.'
    ],
    disadvantages: [
      'Incorrect binder proportions make printed areas stiff and cardboard-like.',
      'Requires precise chemical formulation.'
    ],
    table: {
      title: 'Printing Paste Auxiliaries and Functions',
      headers: ['Auxiliary Additive', 'Chemical Role', 'Benefit'],
      rows: [
        ['Urea', 'Hygroscopic moisture retainer', 'Keeps paste moist during steaming, aiding dye penetration'],
        ['Resin Binder', 'Adhesive glue for pigments', 'Locks insoluble pigment particles permanently to fabric'],
        ['Anti-Foaming Agent', 'Bubble suppressor', 'Eliminates pinhole defects in screen printing'],
        ['Emulsifier', 'Oil-in-water stabilizer', 'Ensures smooth homogeneous pigment paste texture']
      ]
    },
    diagram: {
      title: 'Pigment Binder Curing Mechanism',
      ascii:
        '   [Pigment Particle] + [Resin Binder] ──(Heat 160°C)──► [Cross-linked Permanent Washfast Bond]',
      description: 'Thermal curing of pigment binders onto textile fibers.'
    },
    workedExamples: [
      {
        problem: 'If a pigment printing formula requires 100g of acrylic binder in a total 1000g paste batch, calculate the percentage of binder in the formulation.',
        steps: [
          'Identify formula: Binder % = (Weight of Binder / Total Batch Weight) × 100.',
          'Binder = 100g, Total = 1000g.',
          'Calculate: (100 / 1000) × 100 = 10%.'
        ],
        answer: '10% binder concentration.'
      }
    ],
    keyPoints: [
      'Urea acts as a hygroscopic agent retaining moisture during dye steaming.',
      'Pigment printing requires synthetic resin binders to glue pigments to fabric.',
      'Heat curing polymerizes resin binders for washfast adhesion.'
    ],
    topicSummary: 'Comprehensive study of printing paste auxiliaries, urea moisture retention, resin binders, and heat curing.',
    practiceQuestions: [
      {
        question: 'What is the function of urea in reactive textile printing pastes?',
        options: ['To add bad smell', 'To act as a hygroscopic agent attracting moisture during steaming to aid dye fixation', 'To bleach fabric white', 'To thicken screens'],
        answer: 'To act as a hygroscopic agent attracting moisture during steaming to aid dye fixation',
        explanation: 'Urea retains moisture, helping reactive dyes dissolve and penetrate fibers during steaming.'
      },
      {
        question: 'Why do pigment printing inks require synthetic resin binders?',
        options: ['To make them smell like flowers', 'Because pigments have no natural chemical affinity for fibers and need a glue binder', 'To dissolve the screen mesh', 'To change colors in sunlight'],
        answer: 'Because pigments have no natural chemical affinity for fibers and need a glue binder',
        explanation: 'Pigments are insoluble colored powders requiring resin binders to stick to cloth.'
      },
      {
        question: 'What is the purpose of an anti-foaming agent in printing pastes?',
        options: ['To create soapy bubbles', 'To eliminate air bubbles that cause pinhole printing defects', 'To make paste run faster', 'To color prints green'],
        answer: 'To eliminate air bubbles that cause pinhole printing defects',
        explanation: 'Anti-foam stops bubbles from creating unprinted pinholes in screens.'
      },
      {
        question: 'What post-printing process is mandatory to cure acrylic resin binders in pigment printing?',
        options: ['Freezing in an ice chest', 'Heat curing in a heat press or oven (approx. 150°C - 160°C)', 'Soaking in vinegar', 'Washing in cold river water'],
        answer: 'Heat curing in a heat press or oven (approx. 150°C - 160°C)',
        explanation: 'Heat cross-links resin binders, locking pigment particles permanently.'
      },
      {
        question: 'What happens if excessive binder is added to a pigment printing paste?',
        options: ['The print becomes wonderfully soft', 'The printed areas become stiff, harsh, and cardboard-like', 'The ink evaporates into gas', 'The fabric turns invisible'],
        answer: 'The printed areas become stiff, harsh, and cardboard-like',
        explanation: 'Too much binder over-glues fibers, making printed sections stiff and harsh.'
      },
      {
        question: 'What is a "hygroscopic" substance?',
        options: ['A chemical that repels water completely', 'A substance that attracts and retains moisture from the surrounding air', 'A waterproof coating', 'A metal carving tool'],
        answer: 'A substance that attracts and retains moisture from the surrounding air',
        explanation: 'Hygroscopic agents like urea absorb and hold moisture.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'Third Term',
    order: 4,
    title: 'Natural Dyes and Extraction Methods',
    summary: 'Sourcing natural colorants (indigo, camwood, henna, onion skins, kolanut), extraction boiling, and mordanting natural fibers.',
    readMinutes: 14,
    definitions: [
      { term: 'Natural Dye', meaning: 'Colorant extracted directly from plants, insects, or minerals without synthetic laboratory creation.' },
      { term: 'Extraction', meaning: 'Boiling raw plant materials (roots, barks, leaves) in water to release soluble coloring pigments.' },
      { term: 'Alum (Aluminum Potassium Sulfate)', meaning: 'A safe, non-toxic metallic salt mordant used extensively in natural dyeing.' },
      { term: 'Tannin', meaning: 'A natural plant polyphenol found in oak galls, tea, and barks that helps anchor natural dyes to cellulose.' },
      { term: 'Substantive Dye', meaning: 'A natural dye that colors fibers directly without requiring a metallic mordant.' }
    ],
    notes: [
      'Natural dyeing connects textile craft directly to botanical agriculture and indigenous tradition.',
      'Most natural plant dyes require mordanting with alum to achieve wash-fast color retention.'
    ],
    sections: [
      {
        heading: 'Sourcing and Extracting Natural Colorants',
        paragraphs: [
          'Natural dyes are sourced from botanical barks (camwood, acacia), leaves (indigo), roots (madder, turmeric), husks (onion skins), and nuts (kolanut). Extraction involves chopping plant matter and simmering it in water for 1 to 2 hours to release pigments into the extraction liquor.',
          'Straining removes plant debris.'
        ]
      },
      {
        heading: 'Mordanting Natural Fibers',
        paragraphs: [
          'Cellulose (cotton) and protein (wool/silk) fibers often lack natural affinity for plant pigments. Pre-mordanting fabric in an alum or tannin solution creates chemical bridge sites that lock natural dye molecules permanently into the fiber.'
        ]
      }
    ],
    typesList: [
      { name: 'Botanical Barks & Roots', description: 'Camwood, madder, turmeric for yellows, reds, and browns.' },
      { name: 'Leaf Dyes', description: 'Indigo for blues.' },
      { name: 'Fruit & Husk Dyes', description: 'Onion skins and walnut hulls for rich earth tones.' }
    ],
    characteristics: [
      'Earthy, harmonious, sustainable color palettes.',
      'Biodegradable and eco-friendly dye extracts.',
      'Requires botanical extraction and mordant preparation.'
    ],
    advantages: [
      'Eco-friendly sustainability and zero synthetic petrochemical pollution.',
      'Beautiful organic, harmonious earth-tone aesthetics.',
      'Supports agricultural botanical harvesting.'
    ],
    disadvantages: [
      'Color consistency varies with plant harvest season, soil, and weather.',
      'Extracting natural dyes is labor-intensive.'
    ],
    table: {
      title: 'Natural Dye Sources and Resulting Colors',
      headers: ['Botanical Source', 'Plant Part Used', 'Resulting Color / Shade'],
      rows: [
        ['Indigofera Plant', 'Leaves', 'Deep blue shades (via vat reduction)'],
        ['Turmeric Root', 'Rhizome / Root', 'Bright vibrant yellow'],
        ['Camwood / Barwood', 'Heartwood bark', 'Warm reddish-brown / terracotta'],
        ['Yellow Onion Skins', 'Dry outer husks', 'Warm golden yellow, orange, and olive browns']
      ]
    },
    diagram: {
      title: 'Natural Dye Processing Workflow',
      ascii:
        '   [Plant Material] ──► [Boiling Extraction] ──► [Strain Liquor] ──► [Mordanted Fabric Immersed] ──► [Dyed Cloth]',
      description: 'Chronological workflow for natural botanical dyeing.'
    },
    workedExamples: [
      {
        problem: 'If 200g of alum mordant is dissolved in 5 liters of water to mordant 1kg of cotton fabric, calculate the percentage concentration of alum in the mordant bath.',
        steps: [
          'Identify formula: Concentration % = (Alum Weight / Total Solution Weight) × 100.',
          'Alum = 200g, Water = 5000g. Total Solution = 5200g.',
          'Calculate: (200 / 5200) × 100 = 3.85%.'
        ],
        answer: 'Approx. 3.85% alum concentration.'
      }
    ],
    keyPoints: [
      'Natural dyes are extracted by simmering botanical barks, roots, and leaves in water.',
      'Alum is the standard safe metallic mordant used to fix natural dyes onto fibers.',
      'Natural palettes offer harmonious earth tones and sustainable eco-friendly appeal.'
    ],
    topicSummary: 'Comprehensive study of natural dye sources, extraction boiling, botanical colors, and alum mordanting.',
    practiceQuestions: [
      {
        question: 'What is the primary method used to extract color pigments from natural plant roots and barks?',
        options: ['Freezing in a deep freezer', 'Simmering and boiling chopped plant matter in water', 'Mixing with gasoline', 'Exposing to X-rays'],
        answer: 'Simmering and boiling chopped plant matter in water',
        explanation: 'Boiling extraction releases soluble botanical pigments into water liquor.'
      },
      {
        question: 'Which metallic salt mordant is widely used and considered safe for natural dyeing?',
        options: ['Alum (Aluminum Potassium Sulfate)', 'Arsenic powder', 'Lead chromate', 'Mercury liquid'],
        answer: 'Alum (Aluminum Potassium Sulfate)',
        explanation: 'Alum is a safe, non-toxic mordant locking natural dyes to fibers.'
      },
      {
        question: 'What color is typically extracted from turmeric root?',
        options: ['Pitch black', 'Bright vibrant yellow', 'Deep navy blue', 'Pure snow white'],
        answer: 'Bright vibrant yellow',
        explanation: 'Turmeric rhizomes yield rich, vibrant yellow natural dye.'
      },
      {
        question: 'Why do most natural plant dyes require pre-mordanting fabric with alum or tannin?',
        options: ['To make the fabric smell like vinegar', 'To create chemical bridge sites that lock natural dye molecules permanently into fibers', 'To dissolve the cloth', 'To bleach fabric white'],
        answer: 'To create chemical bridge sites that lock natural dye molecules permanently into fibers',
        explanation: 'Mordants bond natural pigments to textile fibers, preventing wash-out.'
      },
      {
        question: 'Camwood or barwood heartwood yields which natural color tones?',
        options: ['Neon green', 'Warm reddish-brown / terracotta', 'Bright electric blue', 'Pitch black'],
        answer: 'Warm reddish-brown / terracotta',
        explanation: 'Camwood produces warm reddish-brown and terracotta earth tones.'
      },
      {
        question: 'What is a major characteristic of natural dye color palettes?',
        options: ['Harsh neon artificial brightness', 'Harmonious, organic earth tones', 'Glow-in-the-dark fluorescence', 'Metallic silver shine'],
        answer: 'Harmonious, organic earth tones',
        explanation: 'Botanical dyes produce naturally harmonious, earthy color palettes.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'Third Term',
    order: 5,
    title: 'Textile Entrepreneurship and Business Planning',
    summary: 'Starting a tie-dye or batik business, costing pricing strategies, market branding, packaging, and scale production.',
    readMinutes: 14,
    definitions: [
      { term: 'Textile Enterprise', meaning: 'A commercial business venture producing and selling dyed or printed fabrics and garments.' },
      { term: 'Costing', meaning: 'Calculating all expenses (materials, labor, utilities, packaging) required to produce a textile item.' },
      { term: 'Markup', meaning: 'The amount added to the cost price of goods to determine the selling retail price ensuring profit.' },
      { term: 'Brand Identity', meaning: 'The visible elements of a brand (logo, packaging, tags, aesthetic) that distinguish it in the market.' },
      { term: 'Batch Production', meaning: 'Manufacturing items in groups or batches rather than continuous individual custom units.' }
    ],
    notes: [
      'Turning textile artistry into a profitable business requires disciplined financial costing and marketing.',
      'Professional packaging and branded tags elevate artisan fabrics into luxury retail products.'
    ],
    sections: [
      {
        heading: 'Costing and Pricing Strategies in Textile Craft',
        paragraphs: [
          'Many artisans fail because they underprice their work. Pricing must cover raw materials (fabric, dyes, chemicals), labor hours, workspace utilities, packaging, and a healthy profit margin.',
          'Formula: Retail Price = (Total Production Cost per unit) × Markup Multiplier (typically 2x to 2.5x wholesale, 3x retail).'
        ]
      },
      {
        heading: 'Branding, Packaging and Market Expansion',
        paragraphs: [
          'Professional branding includes custom fabric labels, swing tags washing instructions, and elegant eco-friendly packaging. Selling through social media, artisan boutiques, and fashion exhibitions expands market reach.'
        ]
      }
    ],
    typesList: [
      { name: 'Boutique Artisan Brand', description: 'High-end custom designer dyed apparel and fabrics.' },
      { name: 'Bulk Wholesale Production', description: 'Supplying meterage fabrics in volume to uniform makers and tailors.' },
      { name: 'Craft Workshop Training', description: 'Hosting tie-dye and batik masterclass workshops.' }
    ],
    characteristics: [
      'Structured financial bookkeeping and inventory tracking.',
      'Distinct visual branding and professional packaging.',
      'Clear wholesale and retail pricing tiers.'
    ],
    advantages: [
      'Generates sustainable income and financial independence.',
      'Empowers creative entrepreneurial fulfillment.',
      'Scalable business growth potential.'
    ],
    disadvantages: [
      'Demands administrative discipline alongside artistic creation.',
      'Market competition from cheap imported synthetic textiles.'
    ],
    table: {
      title: 'Textile Business Cost Breakdown Example',
      headers: ['Cost Element', 'Calculation / Expense Item'],
      rows: [
        ['Raw Materials', 'Cost of 1 yard cotton fabric + dyes + soda ash + threads'],
        ['Direct Labor', 'Hourly wage multiplied by production hours per garment'],
        ['Overhead Expenses', 'Pro-rated studio rent, electricity, water, and equipment wear'],
        ['Packaging & Branding', 'Swing tags, branded labels, and poly bags']
      ]
    },
    diagram: {
      title: 'Retail Pricing Formula',
      ascii:
        '   [Total Production Cost] ──(Multiplied by 2.5x to 3x)──► [Retail Selling Price (Includes Profit)]',
      description: 'Standard retail pricing multiplier formula for artisan textiles.'
    },
    workedExamples: [
      {
        problem: 'If the total production cost to produce one hand-dyed Adire boubou gown is ₦12,000, and your retail pricing markup multiplier is 2.5x, calculate the retail selling price.',
        steps: [
          'Identify formula: Retail Price = Production Cost × Markup Multiplier.',
          'Substitute values: ₦12,000 × 2.5.',
          'Calculate: ₦30,000.'
        ],
        answer: '₦30,000 retail selling price.'
      }
    ],
    keyPoints: [
      'Textile pricing must cover raw materials, labor, overheads, packaging, and profit margins.',
      'Professional swing tags and branded labels elevate artisan crafts into premium retail products.',
      'Batch production increases manufacturing efficiency and profit margins.'
    ],
    topicSummary: 'Comprehensive guide to textile business planning, financial costing, pricing formulas, and branding.',
    practiceQuestions: [
      {
        question: 'Why do many artisan textile businesses fail financially?',
        options: ['They make too many sales', 'They underprice their work by failing to calculate labor and overhead costs', 'They use too much water', 'Their fabrics are too colorful'],
        answer: 'They underprice their work by failing to calculate labor and overhead costs',
        explanation: 'Underpricing without factoring in labor and overhead leads to financial loss.'
      },
      {
        question: 'What does a retail pricing markup multiplier of 3x achieve when applied to a ₦5,000 production cost?',
        options: ['Sells the item at a loss', 'Sets retail price at ₦15,000 covering costs and profit margin', 'Sets retail price at ₦5,000', 'Makes the product free'],
        answer: 'Sets retail price at ₦15,000 covering costs and profit margin',
        explanation: 'Multiplying production cost by 3 covers expenses and yields profit.'
      },
      {
        question: 'What is the purpose of branded swing tags and fabric labels on artisan clothing?',
        options: ['To make garments heavier', 'To elevate brand identity and provide professional care instructions', 'To replace buttons', 'To make clothing waterproof'],
        answer: 'To elevate brand identity and provide professional care instructions',
        explanation: 'Branded tags build professional brand recognition and guide customer care.'
      },
      {
        question: 'What does "overhead expenses" include in textile business costing?',
        options: ['Only raw cotton fabric', 'Studio rent, electricity, water, and equipment maintenance', 'Direct sewing labor wages only', 'Personal grocery shopping'],
        answer: 'Studio rent, electricity, water, and equipment maintenance',
        explanation: 'Overheads cover general operating expenses required to run the studio workspace.'
      },
      {
        question: 'What is "batch production"?',
        options: ['Making clothes one at a time over ten years', 'Manufacturing items in organized groups or batches for efficiency', 'Throwing bad batches in the trash', 'Washing clothes in batches'],
        answer: 'Manufacturing items in organized groups or batches for efficiency',
        explanation: 'Batch production streamlines manufacturing tasks for higher efficiency.'
      },
      {
        question: 'What should be secured before executing a custom bulk textile order for a corporate client?',
        options: ['Nothing; verbal promises are enough', 'A signed contract and non-refundable deposit (retainer)', 'Free gifts', 'An airline ticket'],
        answer: 'A signed contract and non-refundable deposit (retainer)',
        explanation: 'Signed contracts and deposits protect artisans legally and financially.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'Third Term',
    order: 6,
    title: 'Cultural Heritage and Contemporary African Textile Design',
    summary: 'History of African textile arts (Adire, Kente, Bogolanfini / Mudcloth), global runway influence, and modern adaptations.',
    readMinutes: 14,
    definitions: [
      { term: 'Bogolanfini (Mudcloth)', meaning: 'Traditional Malian mud-dyed cotton fabric featuring fermented mud resist designs.' },
      { term: 'Kente Cloth', meaning: 'Brightly colored strip-woven silk and cotton cloth originating from the Ashanti people of Ghana.' },
      { term: 'Contemporary Design', meaning: 'Modern artistic styles blending traditional indigenous textile techniques with current global fashion trends.' },
      { term: 'Cultural Appropriation', meaning: 'The unacknowledged adoption of cultural elements from a minority or indigenous community without respect.' },
      { term: 'Heritage Textile', meaning: 'Fabrics carrying deep ancestral, historical, and cultural storytelling identity.' }
    ],
    notes: [
      'African textile traditions (Adire, Kente, Mudcloth) possess rich symbolic meanings and world-class craftsmanship.',
      'Modern designers bridge ancestral heritage with high-fashion global runways.'
    ],
    sections: [
      {
        heading: 'Iconic African Heritage Textiles',
        paragraphs: [
          'Africa boasts legendary textile heritages. Nigerian Adire utilizes indigo resist dyeing. Ghanaian Kente features brilliant hand-woven geometric silk strips with royal symbolic colors. Malian Bogolanfini (Mudcloth) uses fermented mineral-rich river mud to draw permanent geometric symbols on hand-woven cotton.',
          'Each pattern and color communicates specific proverbs, royalty, and historical identity.'
        ]
      },
      {
        heading: 'Contemporary Global Fashion Integration',
        paragraphs: [
          'Today, African heritage textiles are celebrated on international Paris, New York, and Milan fashion runways. Modern designers reinterpret traditional Adire and mudcloth into contemporary streetwear, luxury evening wear, and interior architecture.'
        ]
      }
    ],
    typesList: [
      { name: 'Nigerian Adire', description: 'Yoruba indigo resist-dyed textile artistry.' },
      { name: 'Ghanaian Kente', description: 'Hand-woven strip silk cloth with royal symbolic patterns.' },
      { name: 'Malian Bogolanfini', description: 'Fermented mud-painted cotton cloth.' }
    ],
    characteristics: [
      'Deep ancestral symbolism and storytelling motifs.',
      'Mastery of hand-crafted artisan techniques.',
      'Bold color palettes and striking geometric symmetry.'
    ],
    advantages: [
      'Preserves and honors rich African cultural history.',
      'High global demand in luxury and ethical fashion markets.',
      'Inspires creative innovation.'
    ],
    disadvantages: [
      'Threat of mass-produced counterfeit imports undermining local artisan weavers and dyers.',
      'Protection of intellectual property rights.'
    ],
    table: {
      title: 'Iconic African Heritage Textiles Comparison',
      headers: ['Textile Name', 'Country of Origin', 'Technique / Characteristic'],
      rows: [
        ['Adire', 'Nigeria (Yoruba)', 'Indigo resist dyeing (tie, stitch, wax batik)'],
        ['Kente', 'Ghana (Ashanti / Ewe)', 'Hand-woven narrow loom silk/cotton geometric strip cloth'],
        ['Bogolanfini (Mudcloth)', 'Mali', 'Hand-woven cotton painted with fermented mineral mud'],
        ['Aso Oke', 'Nigeria (Yoruba)', 'Hand-loomed festive ceremonial cloth woven with metallic lurex threads']
      ]
    },
    diagram: {
      title: 'Heritage Textile Cultural Flow',
      ascii:
        '   [Ancestral Tradition & Proverb Symbolism] ──► [Hand-Crafted Execution] ──► [Global Runway Fashion]',
      description: 'Journey of African heritage textiles from ancestral roots to global fashion.'
    },
    workedExamples: [
      {
        problem: 'If a weaver takes 5 days to hand-weave a ceremonial Kente strip cloth measuring 3 meters long, calculate the average weaving speed in centimeters per day.',
        steps: [
          'Convert meters to centimeters: 3 meters = 300 cm.',
          'Divide by number of days: 300 cm / 5 days.',
          'Calculate: 60 cm per day.'
        ],
        answer: '60 cm per day.'
      }
    ],
    keyPoints: [
      'African heritage textiles like Adire, Kente, and Mudcloth carry profound ancestral symbolism.',
      'Hand-crafted textile traditions represent world-class artisan craftsmanship.',
      'Modern designers bridge traditional techniques with global fashion runways.'
    ],
    topicSummary: 'Comprehensive study of African textile heritage (Adire, Kente, Mudcloth), cultural symbolism, and contemporary fashion.',
    practiceQuestions: [
      {
        question: 'Bogolanfini, famously known as "Mudcloth," originates from which African country?',
        options: ['Nigeria', 'Mali', 'Kenya', 'South Africa'],
        answer: 'Mali',
        explanation: 'Bogolanfini mudcloth is a celebrated hand-crafted textile tradition from Mali.'
      },
      {
        question: 'What characterizes Ghanaian Kente cloth?',
        options: ['Indo-Pakistani block printing', 'Brightly colored hand-woven narrow loom silk and cotton geometric strip cloth', 'Plain white cotton bedsheets', 'Machine-printed nylon'],
        answer: 'Brightly colored hand-woven narrow loom silk and cotton geometric strip cloth',
        explanation: 'Kente is hand-woven on narrow looms into striking geometric strip cloths.'
      },
      {
        question: 'What cultural significance do traditional African heritage textiles carry?',
        options: ['None; they are random paint splatters', 'Profound ancestral storytelling, royal identity, and proverbs', 'Only waterproof functionality', 'Temporary disposable fashion'],
        answer: 'Profound ancestral storytelling, royal identity, and proverbs',
        explanation: 'Patterns, colors, and weaving techniques communicate history and proverbs.'
      },
      {
        question: 'What is Aso Oke in Nigerian textile culture?',
        options: ['A cheap plastic raincoat', 'Hand-loomed festive ceremonial cloth woven by Yoruba weavers', 'A brand of laundry detergent', 'A sewing needle'],
        answer: 'Hand-loomed festive ceremonial cloth woven by Yoruba weavers',
        explanation: 'Aso Oke is prestigious hand-loomed festive cloth worn for celebrations.'
      },
      {
        question: 'What major challenge threatens authentic hand-crafted African textile traditions?',
        options: ['Too many customers', 'Cheap mass-produced counterfeit fabric imports undermining local artisans', 'Lack of cotton worldwide', 'Sunlight fading'],
        answer: 'Cheap mass-produced counterfeit fabric imports undermining local artisans',
        explanation: 'Counterfeit printed imports threaten the livelihood of traditional artisans.'
      },
      {
        question: 'How are contemporary designers utilizing traditional textile techniques?',
        options: ['Banning them entirely', 'Reinterpreting traditional Adire, Kente, and mudcloth into modern global runway fashion', 'Burning old garments', 'Hiding them in museums'],
        answer: 'Reinterpreting traditional Adire, Kente, and mudcloth into modern global runway fashion',
        explanation: 'Modern designers bridge heritage craft with high-fashion global appeal.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'Third Term',
    order: 7,
    title: 'Digital Textile Design and Modern CAD Systems',
    summary: 'Digital textile printing (DTG), computer-aided design (CAD) software, repeating patterns, color palettes, and digital mockups.',
    readMinutes: 14,
    definitions: [
      { term: 'CAD (Computer-Aided Design)', meaning: 'Software programs used to create, simulate, and manipulate textile patterns and garment designs digitally.' },
      { term: 'DTG (Direct-to-Garment)', meaning: 'Digital printing technology that sprays water-based pigment inks directly onto garments using inkjet printheads.' },
      { term: 'Digital Textile Printing', meaning: 'Printing digital image files directly onto fabric rolls using high-speed inkjet textile printers.' },
      { term: 'Vector Graphic', meaning: 'Computer graphics defined by mathematical points and curves that scale infinitely without pixelation.' },
      { term: 'Seamless Tile', meaning: 'A digital pattern graphic designed to repeat infinitely in all directions without visible seams.' }
    ],
    notes: [
      'Digital textile design bridges traditional handcrafts with modern computer software and inkjet printing.',
      'CAD systems allow rapid colorway testing and virtual 3D garment rendering before physical sampling.'
    ],
    sections: [
      {
        heading: 'Computer-Aided Design (CAD) for Textiles',
        paragraphs: [
          'Textile designers use software like Adobe Illustrator and Photoshop or specialized CAD suites (Clo3D, NedGraphics) to create vector prints, repeat patterns, and colorways. CAD allows instant color palette testing and virtual 3D simulation on avatars before wasting physical fabric.'
        ]
      },
      {
        heading: 'Direct-to-Garment (DTG) and Digital Roll Printing',
        paragraphs: [
          'Digital textile printing sprays reactive or pigment inks directly onto fabrics from digital files. This enables photographic-quality prints, infinite color gradients, and on-demand custom printing without making physical screens or blocks.'
        ]
      }
    ],
    typesList: [
      { name: 'Vector Pattern Design', description: 'Scalable graphic motifs created in Illustrator.' },
      { name: 'Digital Raster Painting', description: 'Painterly textures created in Photoshop.' },
      { name: 'Direct-to-Garment (DTG)', description: 'Inkjet printing directly onto finished shirts.' }
    ],
    characteristics: [
      'Infinite colorways and photographic-quality gradients.',
      'Rapid digital prototyping and pattern repetition.',
      'Zero screen or block setup required.'
    ],
    advantages: [
      'Enables on-demand custom printing with zero minimum order quantities.',
      'Eliminates chemical screen washout and water waste associated with traditional printing.',
      'Rapid design iteration.'
    ],
    disadvantages: [
      'High initial equipment investment for industrial DTG and digital textile printers.',
      'Requires computer technical literacy.'
    ],
    table: {
      title: 'Traditional Screen Printing vs. Digital Textile Printing',
      headers: ['Feature', 'Traditional Screen Printing', 'Digital Textile Printing (DTG / Roll)'],
      rows: [
        ['Setup Requirement', 'Requires making physical screens/stencils per color', 'Zero physical screens; prints straight from digital file'],
        ['Color Limits', 'Limited by number of screens (e.g., 4-6 colors max)', 'Millions of colors & photographic gradients simultaneously'],
        ['Minimum Order', 'High minimum quantities to justify screen setup', 'Zero minimums; perfect for on-demand custom printing']
      ]
    },
    diagram: {
      title: 'Digital Textile Workflow',
      ascii:
        '   [CAD Vector Art / Seamless Tile] ──► [Digital RIP Software] ──► [Inkjet Textile Printer] ──► [Finished Fabric]',
      description: 'Chronological workflow for digital computer-aided textile design and printing.'
    },
    workedExamples: [
      {
        problem: 'If a digital textile printer prints at a high resolution of 300 DPI (dots per inch), calculate how many ink dots are printed across a 1-inch square line.',
        steps: [
          'Resolution = 300 dots per inch.',
          'Line length = 1 inch.',
          'Total dots = 300 dots.'
        ],
        answer: '300 dots.'
      }
    ],
    keyPoints: [
      'CAD software enables digital textile pattern creation, colorway testing, and seamless tile repeats.',
      'Digital printing (DTG / roll) prints photographic gradients directly from computer files without physical screens.',
      'Digital printing enables on-demand custom production with zero minimum order quantities.'
    ],
    topicSummary: 'Comprehensive study of digital textile design, CAD software, vector graphics, seamless tiles, and DTG printing.',
    practiceQuestions: [
      {
        question: 'What does CAD stand for in textile design?',
        options: ['Computer-Aided Design', 'Creative Art Department', 'Color Analysis Device', 'Cloth Assembly Division'],
        answer: 'Computer-Aided Design',
        explanation: 'CAD stands for Computer-Aided Design software used for digital patterns.'
      },
      {
        question: 'What is a primary advantage of digital textile printing over traditional screen printing?',
        options: ['It requires making 10 wooden screens', 'It prints millions of photographic colors instantly from digital files with zero screen setup', 'It only works in black and white', 'It is slower than hand carving'],
        answer: 'It prints millions of photographic colors instantly from digital files with zero screen setup',
        explanation: 'Digital printing eliminates physical screens, allowing photographic gradients on demand.'
      },
      {
        question: 'What is a "seamless tile" in digital pattern design?',
        options: ['A ceramic floor tile', 'A digital pattern graphic designed to repeat infinitely in all directions without visible edges', 'A broken image file', 'A woven carpet'],
        answer: 'A digital pattern graphic designed to repeat infinitely in all directions without visible edges',
        explanation: 'Seamless tiles tile across continuous fabric rolls without visible seamlines.'
      },
      {
        question: 'What technology does Direct-to-Garment (DTG) printing use?',
        options: ['Carved wooden mallets', 'Inkjet printheads spraying pigment inks directly onto garments', 'Hot batik wax dipping', 'Manual tie-dye strings'],
        answer: 'Inkjet printheads spraying pigment inks directly onto garments',
        explanation: 'DTG uses specialized inkjet technology to print straight onto clothing.'
      },
      {
        question: 'What is a "vector graphic" characterized by?',
        options: ['Pixelated dots that blur when zoomed', 'Mathematical points and curves that scale infinitely without losing quality', 'Hand-painted watercolors', 'Scanned photographs'],
        answer: 'Mathematical points and curves that scale infinitely without losing quality',
        explanation: 'Vectors scale infinitely without pixelation or loss of clarity.'
      },
      {
        question: 'What benefit does on-demand digital textile printing offer inventory management?',
        options: ['Requires massive warehouse storage', 'Eliminates overproduction waste by printing only what is ordered', 'Doubles fabric weight', 'Forces minimum orders of 10,000 yards'],
        answer: 'Eliminates overproduction waste by printing only what is ordered',
        explanation: 'On-demand printing reduces surplus inventory and waste.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'Third Term',
    order: 8,
    title: 'Dyeing and Bleaching Practical Revision and WAEC/JAMB Examination Prep',
    summary: 'Comprehensive revision of dye chemistry, fiber affinities, tie-dye, batik, screen printing, discharge, and past exam practice.',
    readMinutes: 14,
    definitions: [
      { term: 'Revision', meaning: 'The active review and consolidation of theoretical dyeing science and practical craft techniques.' },
      { term: 'Examination Strategy', meaning: 'Methodical approach to answering objective and essay questions accurately under time pressure.' },
      { term: 'Practical Skill', meaning: 'Demonstrating technical proficiency in folding, waxing, printing, and dye bath formulation.' },
      { term: 'Formulation Calculation', meaning: 'Computing exact chemical weights (OWG, caustic soda, soda ash, dye percentages).' },
      { term: 'Quality Standard', meaning: 'Upholding professional standards in color fastness, scouring, and finishing.' }
    ],
    notes: [
      'Thorough revision of all three terms prepares students for excellence in WAEC and JAMB examinations.',
      'Practice with past questions builds confidence and exam time-management skills.'
    ],
    sections: [
      {
        heading: 'Summary of Key Dyeing & Bleaching Modules',
        paragraphs: [
          'Students have mastered workshop safety, fiber preparation (scouring and bleaching), dye classes and affinities (reactive, acid, disperse, vat/indigo), resist techniques (tie-dye, batik, stitch-resist, Itajime), printing methods (screen printing, block printing, discharge), color theory, fault troubleshooting, garment dyeing, natural botanical dyes, and business entrepreneurship.',
          'Success in WAEC requires clear technical definitions, structured explanations with sub-headings, accurate chemical calculations (OWG percentages), and diagram descriptions.'
        ]
      },
      {
        heading: 'Examination Techniques and Tips',
        paragraphs: [
          'Read exam instructions carefully. Allocate time wisely between objective items and structured essay prompts. Use precise technical terminology (e.g., mordant, covalent bonding, levelling, crocking, vat reduction, sodium alginate, Rongalite) and illustrate answers with clear diagrams.'
        ]
      }
    ],
    typesList: [
      { name: 'Objective Questions', description: 'Multiple-choice testing technical knowledge across the entire syllabus.' },
      { name: 'Structured Essay Questions', description: 'In-depth questions requiring detailed chemical explanations and calculations.' },
      { name: 'Practical Assessment', description: 'Examining practical folding, waxing, and dye formulation skills.' }
    ],
    characteristics: [
      'Comprehensive syllabus review.',
      'Rigorous analytical practice with past exam questions.',
      'Strong emphasis on textile chemistry and artisan craft.'
    ],
    advantages: [
      'Ensures excellent grades in WAEC, NECO, and JAMB examinations.',
      'Builds professional technical confidence for entry into the textile industry.',
      'Solidifies theoretical and practical mastery.'
    ],
    disadvantages: [
      'Requires dedicated study discipline and revision time.',
      'Pressure during examination periods.'
    ],
    table: {
      title: 'Syllabus Revision Checklist',
      headers: ['Term', 'Core Focus Areas'],
      rows: [
        ['First Term', 'Introduction, safety, fiber classification, scouring/bleaching, tie-dye patterns, batik/wax resist, stitch-resist, color theory, post-dyeing washing'],
        ['Second Term', 'Indigo vat chemistry, screen printing, block/stenciling, discharge printing, fault troubleshooting, garment dyeing, printing thickeners, effluent safety'],
        ['Third Term', 'Advanced resists (marble/plangi/tritik), textile testing, paste auxiliaries, natural plant dyes, entrepreneurship, heritage textiles, digital CAD design, exam prep']
      ]
    },
    diagram: {
      title: 'Examination Success Formula',
      ascii:
        '   [Textile Chemistry Mastery] + [Syllabus Review] + [Past Exam Practice] = [Distinction Grade]',
      description: 'Formula for achieving excellence in dyeing and bleaching examinations.'
    },
    workedExamples: [
      {
        problem: 'Review: If a reactive dye formulation requires 3% OWG on 500g of dry cotton fabric, and soda ash requirement is 20g per liter in a 2-liter bath, calculate the exact weight of dye and soda ash needed.',
        steps: [
          'Dye Weight = (500g × 3) / 100 = 15 grams of dye.',
          'Soda Ash = 20g/L × 2 Liters = 40 grams of soda ash.'
        ],
        answer: '15g of dye and 40g of soda ash.'
      }
    ],
    keyPoints: [
      'Mastery of fiber preparation, dye classes, and chemical fixation is essential for exams.',
      'Understand resist techniques (tie-dye, batik, Itajime) and printing methods (screen, block, discharge).',
      'Read exam questions thoroughly and structure answers with technical terms and calculations.'
    ],
    topicSummary: 'Comprehensive syllabus revision and examination preparation for WAEC and JAMB dyeing and bleaching candidates.',
    practiceQuestions: [
      {
        question: 'What is the function of a mordant in textile dyeing?',
        options: ['To bleach fabric white', 'To set and fix dye molecules permanently onto textile fibers', 'To dissolve wax', 'To wash screens clean'],
        answer: 'To set and fix dye molecules permanently onto textile fibers',
        explanation: 'Mordants create chemical bridges fixing dyes permanently to fibers.'
      },
      {
        question: 'Which chemical is used as a reducing agent in indigo vat dyeing?',
        options: ['Sodium hydrosulfite (hydros)', 'Table salt', 'Vinegar', 'Cooking oil'],
        answer: 'Sodium hydrosulfite (hydros)',
        explanation: 'Sodium hydrosulfite removes oxygen to reduce indigo into soluble leuco form.'
      },
      {
        question: 'What is the primary action of a discharge printing paste?',
        options: ['Adding thick plastic ink on top', 'Chemically destroying underlying background dye to reveal light designs', 'Dyeing fabric black', 'Gluing patches together'],
        answer: 'Chemically destroying underlying background dye to reveal light designs',
        explanation: 'Discharge paste destroys background dye using reducing agents like Rongalite.'
      },
      {
        question: 'What is sodium alginate used for in textile printing?',
        options: ['As a thickener providing viscosity to printing pastes preventing bleed', 'As a bleaching agent', 'As a fabric softener', 'As a sewing thread'],
        answer: 'As a thickener providing viscosity to printing pastes preventing bleed',
        explanation: 'Sodium alginate gum thickens printing pastes for crisp, bleed-free prints.'
      },
      {
        question: 'Why must raw grey goods be scoured prior to dyeing?',
        options: ['To make them smell like perfume', 'To remove loom sizing and natural waxes that repel dye unevenly', 'To dye them black instantly', 'To make them waterproof'],
        answer: 'To remove loom sizing and natural waxes that repel dye unevenly',
        explanation: 'Scouring strips away sizing and waxes, ensuring uniform absorbency.'
      },
      {
        question: 'What does AATCC and ISO test methods evaluate in textiles?',
        options: ['Fashion runway modeling speed', 'Color fastness, tensile strength, and quality assurance standards', 'Sewing machine motor speed', 'Dye retail prices'],
        answer: 'Color fastness, tensile strength, and quality assurance standards',
        explanation: 'AATCC and ISO standardize laboratory durability and fastness testing.'
      }
    ]
  }
];
