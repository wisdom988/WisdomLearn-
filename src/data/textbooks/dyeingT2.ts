import type {ExtraSubjectTopic} from '../../types';

export const DYEING_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-dyeing-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'Second Term',
    order: 1,
    title: 'Advanced Indigo Dyeing and Vat Dyes',
    summary: 'Chemistry of natural and synthetic indigo, reduction vats, hydrosulfite, indigo oxidation, and deep blue shades.',
    readMinutes: 14,
    definitions: [
      { term: 'Indigo', meaning: 'A historic organic vat dye producing deep, rich blue shades.' },
      { term: 'Vat Dyeing', meaning: 'Dyeing process where insoluble dye is chemically reduced to a soluble form, absorbed by fabric, then oxidized back to insoluble color.' },
      { term: 'Reduction', meaning: 'Chemical removal of oxygen (using sodium hydrosulfite) turning insoluble indigo yellow-green and water-soluble.' },
      { term: 'Oxidation', meaning: 'Exposure to atmospheric oxygen turning soluble leuco-indigo back into insoluble blue pigment.' },
      { term: 'Indigo Vat', meaning: 'The specialized alkaline reducing bath used for indigo dyeing.' }
    ],
    notes: [
      'Indigo is insoluble in water until chemically reduced in an alkaline reducing vat.',
      'When pulled from an indigo vat, fabric appears yellowish-green before turning bright blue upon oxygen exposure.'
    ],
    sections: [
      {
        heading: 'Chemistry of Indigo Reduction and Oxidation',
        paragraphs: [
          'Natural or synthetic indigo is insoluble in water. To dye fabric, indigo is placed in a vat with caustic soda and sodium hydrosulfite (reducing agent). This removes oxygen, converting indigo into "leuco-indigo" which dissolves into a yellowish-green liquid.',
          'Fabric dipped into this vat absorbs the soluble dye. Upon removal, atmospheric oxygen oxidizes the leuco-indigo back into insoluble blue indigo pigment trapped inside fiber molecules.'
        ]
      },
      {
        heading: 'Multiple Dips for Darker Shades',
        paragraphs: [
          'A single dip in an indigo vat yields light sky blue. Achieving deep navy blue requires multiple successive dips (5 to 10 dips) with oxidation periods between each immersion.'
        ]
      }
    ],
    typesList: [
      { name: 'Natural Plant Indigo', description: 'Extracted from Indigofera plants.' },
      { name: 'Synthetic Indigo', description: 'Laboratory-synthesized identical chemical structure.' },
      { name: 'Multidip Indigo', description: 'Repeating dips and oxidation for deep navy.' }
    ],
    characteristics: [
      'Magical color transformation from yellow-green to deep blue in air.',
      'Insoluble pigment locked permanently within fibers.',
      'Rich traditional heritage worldwide.'
    ],
    advantages: [
      'Produces timeless, classic denim and Adire blue shades.',
      'Exceptional lightfastness and durability.',
      'Fades gracefully over time.'
    ],
    disadvantages: [
      'Vat chemistry requires careful balancing of pH and reducing agents.',
      'Prone to crocking if excess surface pigment is not washed off.'
    ],
    table: {
      title: 'Indigo Dyeing States',
      headers: ['State', 'Chemical Form', 'Color Appearance', 'Solubility'],
      rows: [
        ['Insoluble Pigment', 'Standard Indigo', 'Deep Blue powder', 'Insoluble in water'],
        ['Reduced Vat State', 'Leuco-Indigo', 'Yellow-Green liquid', 'Soluble in alkaline water'],
        ['Oxidized State', 'Fixed Indigo', 'Bright Blue on fabric', 'Insoluble trapped in fibers']
      ]
    },
    diagram: {
      title: 'Indigo Reduction-Oxidation Cycle',
      ascii:
        '   [Blue Indigo (Insoluble)] ──(Reduction via Hydrosulfite)──► [Yellow-Green Leuco (Soluble)]\n' +
        '             ▲                                                            │\n' +
        '             └────────────── (Oxidation in Air) ◄─────────────────────────┘',
      description: 'Chemical cycle of indigo reduction and atmospheric oxidation.'
    },
    workedExamples: [
      {
        problem: 'If an indigo dyeing process requires 6 separate dips to reach deep navy blue, with 10 minutes of oxidation air exposure between each dip, calculate the total time spent solely on oxidation air exposure.',
        steps: [
          'Number of oxidation intervals = 6 dips.',
          'Time per oxidation = 10 minutes.',
          'Total oxidation time = 6 × 10 = 60 minutes.'
        ],
        answer: '60 minutes total oxidation time.'
      }
    ],
    keyPoints: [
      'Indigo is insoluble in water until chemically reduced in an alkaline vat.',
      'Reduction turns indigo yellow-green and soluble; oxidation turns it blue and insoluble.',
      'Achieving dark navy blue requires multiple dips and oxidation cycles.'
    ],
    topicSummary: 'Comprehensive study of indigo chemistry, vat reduction, oxidation, and multi-dip techniques.',
    practiceQuestions: [
      {
        question: 'What color does indigo dye appear when chemically reduced in a vat before oxygen exposure?',
        options: ['Deep navy blue', 'Yellowish-green (leuco-indigo)', 'Bright fiery red', 'Pure snow white'],
        answer: 'Yellowish-green (leuco-indigo)',
        explanation: 'Reduced soluble leuco-indigo appears yellow-green in the vat.'
      },
      {
        question: 'What chemical is typically used as a reducing agent in modern synthetic indigo vats?',
        options: ['Sodium hydrosulfite (hydros)', 'Common table salt', 'Vinegar', 'Cooking oil'],
        answer: 'Sodium hydrosulfite (hydros)',
        explanation: 'Sodium hydrosulfite removes oxygen to reduce indigo into soluble form.'
      },
      {
        question: 'What happens when fabric dyed in reduced indigo is pulled out into the air?',
        options: ['It dissolves completely', 'Atmospheric oxygen oxidizes it back into insoluble blue indigo', 'It turns bright yellow permanently', 'It catches fire'],
        answer: 'Atmospheric oxygen oxidizes it back into insoluble blue indigo',
        explanation: 'Oxygen oxidizes leuco-indigo back into insoluble blue pigment trapped in fibers.'
      },
      {
        question: 'How are deep dark navy blue shades achieved with indigo?',
        options: ['By boiling fabric for 10 hours', 'By performing multiple successive dips with oxidation periods between each', 'By adding black ink', 'By bleaching the cloth first'],
        answer: 'By performing multiple successive dips with oxidation periods between each',
        explanation: 'Multiple dips build up layers of indigo pigment for darker shades.'
      },
      {
        question: 'Why is indigo classified as a "vat dye"?',
        options: ['Because it is stored in wooden barrels', 'Because it requires a chemical reduction vat to become water-soluble', 'Because it is made from vegetables', 'Because it smells like fruit'],
        answer: 'Because it requires a chemical reduction vat to become water-soluble',
        explanation: 'Vat dyes must be reduced in vats because they are insoluble in water.'
      },
      {
        question: 'What natural plant source has historically been used to extract indigo pigment?',
        options: ['Indigofera plants', 'Tomato vines', 'Cassava tubers', 'Orange peels'],
        answer: 'Indigofera plants',
        explanation: 'Indigo pigment is extracted from leaves of Indigofera plant species.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'Second Term',
    order: 2,
    title: 'Screen Printing on Textiles',
    summary: 'Stencil making, emulsion coating, UV exposure, screen mesh counts, squeegee techniques, and pigment inks.',
    readMinutes: 14,
    definitions: [
      { term: 'Screen Printing', meaning: 'A printing technique where ink is forced through a stenciled mesh screen onto fabric using a squeegee.' },
      { term: 'Emulsion', meaning: 'A light-sensitive chemical coating applied to screen mesh that hardens when exposed to UV light.' },
      { term: 'Squeegee', meaning: 'A rubber blade tool used to pull and press ink evenly across a screen mesh.' },
      { term: 'Mesh Count', meaning: 'The number of threads per linear inch in a screen printing mesh (higher count = finer detail).' },
      { term: 'Positive Film', meaning: 'A transparent sheet containing the dark opaque design used to block UV light during exposure.' }
    ],
    notes: [
      'Screen printing enables precise, repeatable multi-color printing on garments and textiles.',
      'Higher mesh counts (e.g., 120T) hold fine photographic details, while lower counts (43T) deposit heavy ink layers.'
    ],
    sections: [
      {
        heading: 'Screen Preparation and Emulsion Coating',
        paragraphs: [
          'Screen printing frames are stretched with monofilament polyester mesh. In a darkroom under safe yellow light, the mesh is coated evenly with liquid photo-emulsion and dried.',
          'A transparent positive film bearing the black design is placed on the dry screen and exposed to UV light. Unexposed emulsion washes away with water, opening stencil pores where ink can pass.'
        ]
      },
      {
        heading: 'Printing and Squeegee Technique',
        paragraphs: [
          'The screen is clamped onto a printing board over fabric. Pigment ink is flooded across the screen, and a rubber squeegee is pulled at a 45-degree angle with firm, even pressure to push ink through mesh openings onto the textile.'
        ]
      }
    ],
    typesList: [
      { name: 'Water-Based Pigment Inks', description: 'Soft hand-feel inks absorbed into cotton fibers.' },
      { name: 'Plastisol Inks', description: 'PVC-based durable inks requiring heat-curing.' },
      { name: 'Discharge Inks', description: 'Bleaches out dark dye on fabric while depositing new color.' }
    ],
    characteristics: [
      'Crisp, sharp graphic repeatability.',
      'Ideal for printing hundreds of identical garments.',
      'Requires photographic exposure equipment.'
    ],
    advantages: [
      'High speed and cost efficiency for bulk textile production.',
      'Durable, wash-fast prints.',
      'Versatile ink choices for various fabrics.'
    ],
    disadvantages: [
      'High setup cost for single custom prints (making screens).',
      'Requires darkroom exposure facilities and washout sinks.'
    ],
    table: {
      title: 'Screen Mesh Counts and Applications',
      headers: ['Mesh Count (Threads/Inch)', 'Detail Level', 'Best Used For'],
      rows: [
        ['43T (Coarse)', 'Heavy ink deposit', 'Printing glitter, thick puff inks, coarse canvas'],
        ['77T (Medium)', 'Standard graphic printing', 'General t-shirt graphics, solid block text'],
        ['120T (Fine)', 'Fine photographic detail', 'Complex halftones, fine lines, high-detail prints']
      ]
    },
    diagram: {
      title: 'Screen Printing Squeegee Stroke',
      ascii:
        '   [Ink Bead] ──► [Squeegee (45° Angle)] ── forces ink through [Open Stencil Mesh] onto [Fabric]',
      description: 'Mechanics of the screen printing squeegee stroke.'
    },
    workedExamples: [
      {
        problem: 'If a screen printing run requires 200 t-shirts, and each shirt takes 45 seconds to align and squeegee print, calculate total printing time in minutes.',
        steps: [
          'Total seconds = 200 shirts × 45 seconds = 9,000 seconds.',
          'Convert seconds to minutes (divide by 60): 9,000 / 60 = 150 minutes.'
        ],
        answer: '150 minutes (2.5 hours).'
      }
    ],
    keyPoints: [
      'Screen printing pushes ink through open mesh stencils using a rubber squeegee.',
      'Photo-emulsion hardens under UV light to create durable stencils.',
      'Higher mesh counts hold finer graphic detail.'
    ],
    topicSummary: 'Comprehensive study of screen printing, emulsion stenciling, mesh counts, and squeegee printing.',
    practiceQuestions: [
      {
        question: 'What tool is used to push ink through a screen printing mesh onto fabric?',
        options: ['A paintbrush', 'A rubber squeegee', 'A rolling pin', 'A metal spatula'],
        answer: 'A rubber squeegee',
        explanation: 'A rubber squeegee is pulled across the screen to push ink through open mesh stencils.'
      },
      {
        question: 'What is the function of photo-emulsion in screen printing?',
        options: ['To color the ink', 'A light-sensitive coating applied to mesh that hardens under UV light to form stencils', 'To wash the screen clean', 'To glue fabric to tables'],
        answer: 'A light-sensitive coating applied to mesh that hardens under UV light to form stencils',
        explanation: 'Emulsion creates the stencil blocking ink where design is absent.'
      },
      {
        question: 'What does a higher screen mesh count (e.g., 120T) provide compared to a lower count?',
        options: ['Coarser ink deposit', 'Finer photographic detail and thinner ink layers', 'Faster drying ink', 'No ink passing through'],
        answer: 'Finer photographic detail and thinner ink layers',
        explanation: 'Higher mesh counts hold finer lines and intricate details.'
      },
      {
        question: 'Why is a positive film used during UV exposure of a coated screen?',
        options: ['To add colorful pictures', 'To block UV light in areas where the design should wash out open', 'To heat the screen', 'To clean dust off glass'],
        answer: 'To block UV light in areas where the design should wash out open',
        explanation: 'Opaque black areas on positive film block UV light, keeping emulsion soft to wash out.'
      },
      {
        question: 'Plastisol inks differ from water-based inks because plastisol requires:',
        options: ['Freezing in a refrigerator', 'Heat-curing to cure and harden permanently', 'Exposure to direct sunlight', 'Mixing with vinegar'],
        answer: 'Heat-curing to cure and harden permanently',
        explanation: 'Plastisol inks must reach high curing temperatures (approx. 160°C) to polymerize.'
      },
      {
        question: 'At what approximate angle should a squeegee be held when pulling a print stroke?',
        options: ['10 degrees flat', '45 degrees angle', '90 degrees straight up', '180 degrees upside down'],
        answer: '45 degrees angle',
        explanation: 'A 45-degree squeegee angle shears ink cleanly through the mesh.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'Second Term',
    order: 3,
    title: 'Block Printing and Stenciling Techniques',
    summary: 'Carving wooden and linoleum printing blocks, fabric paints, registration marks, repeat pattern design, and stenciling.',
    readMinutes: 12,
    definitions: [
      { term: 'Block Printing', meaning: 'Printing patterns on fabric using carved wooden or linoleum stamping blocks.' },
      { term: 'Registration', meaning: 'The precise alignment of multi-color blocks or stencils so patterns align perfectly without gaps.' },
      { term: 'Linoleum Block', meaning: 'A cork-and-linseed-oil carving material used to carve custom relief printing stamps.' },
      { term: 'Repeat Pattern', meaning: 'A design motif repeated continuously across fabric in grid or drop formations.' },
      { term: 'Stenciling', meaning: 'Applying paint through cutouts in card or plastic sheets onto fabric.' }
    ],
    notes: [
      'Block printing is an ancient craft producing charming organic textures and repeating motifs.',
      'Precise registration marks ensure multi-color block prints align flawlessly.'
    ],
    sections: [
      {
        heading: 'Carving Printing Blocks and Stenciling',
        paragraphs: [
          'Printing blocks are carved from seasoned wood (teak, pear) or linoleum using carving gouges. Raised relief areas take ink or paste, while carved-out negative spaces stay blank.',
          'Stencils are cut from durable plastic or waxed card, allowing sponge or brush application of fabric paints.'
        ]
      },
      {
        heading: 'Repeat Pattern Registration',
        paragraphs: [
          'Creating continuous meterage requires precise registration marks (guide notches or chalk lines) so each stamped block impression locks seamlessly against the previous one without overlapping or gaps.'
        ]
      }
    ],
    typesList: [
      { name: 'Wooden Block Printing', description: 'Traditional hand-carved wooden stamps.' },
      { name: 'Linoleum Cut Stamping', description: 'Linoleum carved relief blocks mounted on wooden bases.' },
      { name: 'Cardboard / Foam Stamping', description: 'Simple DIY stamps cut from foam or corrugated card.' }
    ],
    characteristics: [
      'Organic handmade tactile quality with slight natural variations.',
      'Flexible application for borders, all-over repeats, or focal motifs.',
      'Uses textile pigment pastes or dyes.'
    ],
    advantages: [
      'Low equipment barrier to entry; highly accessible.',
      'Unique artisan aesthetic valued in designer textiles.',
      'Infinite repeat pattern possibilities.'
    ],
    disadvantages: [
      'Hand stamping large yardage is physically tiring and slow compared to rotary printing.',
      'Inconsistent hand pressure leads to patchy ink impressions.'
    ],
    table: {
      title: 'Comparison of Printing Techniques',
      headers: ['Technique', 'Tool Used', 'Production Speed'],
      rows: [
        ['Block Printing', 'Carved wood/linoleum block + mallet', 'Slow, artisanal handmade speed'],
        ['Screen Printing', 'Mesh screen + squeegee', 'Moderate to fast bulk production'],
        ['Stenciling', 'Cutout stencil + stencil brush', 'Moderate manual speed']
      ]
    },
    diagram: {
      title: 'Relief Block Printing Principle',
      ascii:
        '   [Carved Relief Block] ──(Inked Raised Surface)──► Stamped onto [Fabric]',
      description: 'Relief stamping principle of wood and linoleum block printing.'
    },
    workedExamples: [
      {
        problem: 'If a textile designer prints a repeating block stamp measuring 10cm by 10cm across a fabric length of 2 meters (200cm) with zero spacing between prints, calculate how many sequential block stamp impressions are needed for one continuous row.',
        steps: [
          'Total length = 200cm.',
          'Block size = 10cm per stamp.',
          'Number of impressions = 200 / 10 = 20 stamps.'
        ],
        answer: '20 block impressions.'
      }
    ],
    keyPoints: [
      'Block printing uses carved raised relief stamps to transfer ink onto fabric.',
      'Precise registration alignment prevents gaps or overlapping in repeat patterns.',
      'Linoleum and seasoned wood are excellent carving materials.'
    ],
    topicSummary: 'Comprehensive guide to block printing, linoleum carving, stenciling, and repeat pattern registration.',
    practiceQuestions: [
      {
        question: 'What is "registration" in multi-color block printing or stenciling?',
        options: ['Registering a business trademark', 'Precise alignment of blocks or stencils so patterns fit together without gaps', 'Weighing dye ingredients on a scale', 'Recording camera shutter speeds'],
        answer: 'Precise alignment of blocks or stencils so patterns fit together without gaps',
        explanation: 'Registration aligns multi-color blocks accurately.'
      },
      {
        question: 'Which areas of a carved block printing stamp transfer ink to the fabric?',
        options: ['The carved-out negative spaces', 'The raised relief surfaces', 'The wooden handle on the back', 'The outer edges only'],
        answer: 'The raised relief surfaces',
        explanation: 'Only raised relief surfaces touch ink and stamp onto the fabric.'
      },
      {
        question: 'What is linoleum commonly used for in textile printing?',
        options: ['Flooring tiles only', 'Carving custom relief printing stamps and blocks', 'Stitching thread together', 'Bleaching cotton white'],
        answer: 'Carving custom relief printing stamps and blocks',
        explanation: 'Linoleum is easily carved using gouges to create custom relief stamps.'
      },
      {
        question: 'Stenciling involves applying paint through:',
        options: ['Solid metal sheets with no holes', 'Cutouts or openings in card or plastic sheets', 'Woven screen mesh only', 'Tied fabric bundles'],
        answer: 'Cutouts or openings in card or plastic sheets',
        explanation: 'Stencils apply paint through cutouts onto underlying surfaces.'
      },
      {
        question: 'What aesthetic quality is characteristic of handmade block-printed textiles?',
        options: ['Robotic mechanical perfection', 'Charming organic tactile variations and handmade imperfections', 'Digital laser precision', 'Plastic glossy shine'],
        answer: 'Charming organic tactile variations and handmade imperfections',
        explanation: 'Hand stamping yields organic variations characteristic of artisan craft.'
      },
      {
        question: 'What is a "repeat pattern" in textile design?',
        options: ['Washing fabric twice', 'A design motif repeated continuously across fabric in grid formations', 'Repeating the same exam question', 'Dyeing fabric twice in indigo'],
        answer: 'A design motif repeated continuously across fabric in grid formations',
        explanation: 'Repeat patterns tile design motifs across continuous meterage.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'Second Term',
    order: 4,
    title: 'Discharge Printing and Color Removal Techniques',
    summary: 'Discharge paste formulation, Rongalite / sodium formaldehyde sulfoxylate, color destruction on dyed fabric, and illuminating designs.',
    readMinutes: 14,
    definitions: [
      { term: 'Discharge Printing', meaning: 'A printing technique where a chemical paste (discharge agent) is applied to dark dyed fabric to bleach out the background color.' },
      { term: 'Discharge Agent', meaning: 'A reducing chemical (such as Rongalite) that destroys dye molecules under heat.' },
      { term: 'Illuminated Print', meaning: 'A design created by discharging background dye while simultaneously printing a new color in its place.' },
      { term: 'Color Destruction', meaning: 'The chemical breakdown of chromophore color groups in dye molecules.' },
      { term: 'Steam Curing', meaning: 'Applying heat and steam to activate discharge chemicals printed on fabric.' }
    ],
    notes: [
      'Discharge printing allows printing light-colored designs onto dark background fabrics without heavy ink buildup.',
      'Not all dyes are dischargeable; reactive and vat dyes on cotton discharge best.'
    ],
    sections: [
      {
        heading: 'Chemistry of Discharge Printing',
        paragraphs: [
          'Standard printing applies opaque ink on top of dark fabric. Discharge printing does the reverse: a chemical discharge paste containing Rongalite (sodium formaldehyde sulfoxylate) is printed onto dark reactive-dyed cotton.',
          'Upon heat pressing or steaming, the discharge paste destroys the underlying dye molecules, bleaching out the printed area to white or cream.'
        ]
      },
      {
        heading: 'Illuminated (Two-Color) Discharge',
        paragraphs: [
          'By mixing a discharge-resistant pigment (like pigment color) into the discharge paste, the printer can simultaneously bleach out the dark background dye and deposit a brand new bright color in a single stroke.'
        ]
      }
    ],
    typesList: [
      { name: 'White / Clear Discharge', description: 'Bleaches dark fabric background down to white or cream.' },
      { name: 'Illuminated Discharge', description: 'Bleaches background and deposits new colored pigment simultaneously.' },
      { name: 'Splash Discharge', description: 'Splattering or brushing discharge paste for organic tie-dye effects.' }
    ],
    characteristics: [
      'Soft fabric hand-feel because no heavy ink sits on top of the fibers.',
      'Striking light designs on dark backgrounds.',
      'Requires heat activation (ironing or heat press).'
    ],
    advantages: [
      'Maintains soft, breathable fabric drape.',
      'Creates sophisticated vintage and distressed apparel effects.',
      'Eliminates thick, cracking plastic ink layers.'
    ],
    disadvantages: [
      'Discharge chemicals have a pungent sulfur odor and require ventilation.',
      'Does not work on all fabric and dye types (e.g., polyester).'
    ],
    table: {
      title: 'Discharge Printing vs. Standard Pigment Printing',
      headers: ['Feature', 'Discharge Printing', 'Standard Pigment Printing'],
      rows: [
        ['Mechanism', 'Chemicals destroy underlying dye in fabric', 'Opaque colored ink printed on top of fabric'],
        ['Fabric Feel (Hand)', 'Soft, breathable (zero ink buildup)', 'Stiff, heavy ink layer on surface'],
        ['Base Fabric', 'Requires dark dischargeable dyed cotton', 'Works on any color fabric']
      ]
    },
    diagram: {
      title: 'Discharge Printing Reaction',
      ascii:
        '   [Dark Dyed Cotton Fabric] ──(Printed with Rongalite Paste + Heat)──► [Background Dye Destroyed (White Design)]',
      description: 'Chemical mechanism of discharge printing on dark fabrics.'
    },
    workedExamples: [
      {
        problem: 'If a discharge printing paste contains 15% Rongalite powder by weight in a 500g total paste batch, calculate the weight of Rongalite powder required.',
        steps: [
          'Identify formula: Rongalite Weight = (Total Batch Weight × Percentage) / 100.',
          'Total Weight = 500g, Percentage = 15%.',
          'Calculate: (500 × 15) / 100 = 75 grams.'
        ],
        answer: '75 grams of Rongalite powder.'
      }
    ],
    keyPoints: [
      'Discharge printing destroys underlying dye molecules chemically using reducing agents like Rongalite.',
      'It maintains a soft fabric hand-feel because no heavy ink sits on top of the cloth.',
      'Illuminated discharge bleaches the background and deposits new pigment simultaneously.'
    ],
    topicSummary: 'Comprehensive study of discharge printing chemistry, Rongalite paste, heat activation, and soft hand-feel printing.',
    practiceQuestions: [
      {
        question: 'What is the primary action of a discharge printing paste on dark dyed fabric?',
        options: ['To add thick plastic paint on top', 'To chemically destroy the underlying dye molecules, bleaching out the printed design', 'To dye the entire fabric black', 'To make the fabric waterproof'],
        answer: 'To chemically destroy the underlying dye molecules, bleaching out the printed design',
        explanation: 'Discharge paste destroys background dye, revealing light designs.'
      },
      {
        question: 'What chemical agent (reducing agent) is commonly used in discharge printing pastes?',
        options: ['Rongalite (sodium formaldehyde sulfoxylate)', 'Common cooking salt', 'Vinegar', 'Engine oil'],
        answer: 'Rongalite (sodium formaldehyde sulfoxylate)',
        explanation: 'Rongalite is the standard reducing chemical used to discharge dyes.'
      },
      {
        question: 'What is a major advantage of discharge printing over opaque screen printing ink on dark shirts?',
        options: ['It makes shirts heavier', 'It maintains a soft, breathable fabric hand-feel with zero ink buildup', 'It requires no heat', 'It only works on polyester'],
        answer: 'It maintains a soft, breathable fabric hand-feel with zero ink buildup',
        explanation: 'Because dye is destroyed rather than covered with ink, fabric remains soft.'
      },
      {
        question: 'What is an "illuminated discharge" print?',
        options: ['Printing that glows in the dark', 'Bleaching out background dye while simultaneously depositing a new colored pigment', 'Printing using a lightbulb', 'Printing on glass'],
        answer: 'Bleaching out background dye while simultaneously depositing a new colored pigment',
        explanation: 'Illuminated discharge bleaches and colors in a single pass.'
      },
      {
        question: 'What activation energy is required to trigger the discharge reaction after printing paste onto fabric?',
        options: ['Freezing in an icebox', 'Heat application (ironing, heat press, or steaming)', 'Washing in cold water', 'Direct sunlight'],
        answer: 'Heat application (ironing, heat press, or steaming)',
        explanation: 'Heat activates the Rongalite reducing agent to destroy dye.'
      },
      {
        question: 'Which fabric and dye combination discharges most successfully?',
        options: ['Polyester with disperse dyes', 'Reactive-dyed 100% cotton', 'Nylon with acid dyes', 'Acrylic synthetic fleece'],
        answer: 'Reactive-dyed 100% cotton',
        explanation: 'Reactive-dyed natural cotton responds best to standard discharge pastes.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'Second Term',
    order: 5,
    title: 'Textile Defect Identification and Quality Control',
    summary: 'Common dyeing faults (patchiness, dye spots, bleeding, uneven soda ash), prevention, and rectification methods.',
    readMinutes: 12,
    definitions: [
      { term: 'Dyeing Fault', meaning: 'Any imperfection, unevenness, or damage occurring during textile preparation or coloration.' },
      { term: 'Patchiness', meaning: 'Uneven, blotchy color distribution across fabric caused by poor stirring or inadequate scouring.' },
      { term: 'Dye Spots', meaning: 'Dark specks caused by undissolved dye powder landing directly on wet fabric.' },
      { term: 'Dye Migration', meaning: 'The accidental shifting or running of dye into uncolored areas during drying.' },
      { term: 'Rectification', meaning: 'Corrective procedures applied to fix faulty dyed fabrics (strip-dyeing or over-dyeing).' }
    ],
    notes: [
      'Quality control prevents costly material waste and customer dissatisfaction.',
      'Thoroughly dissolving dye powder before adding it to dye baths prevents ugly dye spots.'
    ],
    sections: [
      {
        heading: 'Common Dyeing Faults and Their Causes',
        paragraphs: [
          'Patchy or uneven dyeing results from poor stirring, crowded fabric in small baths, or incomplete scouring (residual wax repelling dye).',
          'Dye spots happen when dry dye powder is sprinkled directly onto wet fabric instead of being pre-dissolved in warm water and strained. Crease marks occur when fabric is left twisted in the bath without agitation.'
        ]
      },
      {
        heading: 'Rectification and Prevention',
        paragraphs: [
          'Faulty garments can sometimes be rectified by strip-dyeing (stripping color using bleaching agents) and re-dyeing dark, or over-dyeing in a darker shade to mask unevenness. Prevention relies on strict standard operating procedures.'
        ]
      }
    ],
    typesList: [
      { name: 'Patchiness / Unevenness', description: 'Blotchy color from poor agitation or scouring.' },
      { name: 'Dye Specks / Spots', description: 'Undissolved dye powder landing on fabric.' },
      { name: 'Crease Marks', description: 'Permanent lines from fabric remaining twisted during dyeing.' },
      { name: 'Color Bleeding', description: 'Incomplete soap-off leading to running colors.' }
    ],
    characteristics: [
      'Visual inspection under standard daylight or lightbox.',
      'Systematic troubleshooting of chemical recipes.',
      'Preventive quality assurance protocols.'
    ],
    advantages: [
      'Reduces costly fabric waste and rejection rates.',
      'Ensures consistent commercial product quality.',
      'Improves artisan skill and technical precision.'
    ],
    disadvantages: [
      'Rectifying faulty fabrics is time-consuming and expensive.',
      'Severe damage cannot always be corrected.'
    ],
    table: {
      title: 'Dyeing Fault Troubleshooting Guide',
      headers: ['Dyeing Fault', 'Root Cause', 'Prevention Method'],
      rows: [
        ['Dye Spots / Specks', 'Undissolved dye powder sprinkled on wet fabric', 'Pre-dissolve dye powder in warm water and strain through cheesecloth'],
        ['Patchy Unevenness', 'Inadequate stirring or incomplete fabric scouring', 'Stir dye bath continuously and scour fabric thoroughly beforehand'],
        ['Crease Marks', 'Fabric left twisted without movement in dye bath', 'Agitate and move fabric constantly during dyeing immersion']
      ]
    },
    diagram: {
      title: 'Proper Dye Dissolving Protocol',
      ascii:
        '   [Dry Dye Powder] ──► Add Warm Water ──► Stir to Dissolve ──► Strain Through Sieve into Vat',
      description: 'Correct protocol for dissolving dye powder to prevent speck faults.'
    },
    workedExamples: [
      {
        problem: 'If 5 out of 50 dyed cotton shirts in a batch exhibit dye speck spots due to undissolved powder, calculate the defect percentage.',
        steps: [
          'Identify formula: Defect % = (Defective Count / Total Count) × 100.',
          'Defective = 5, Total = 50.',
          'Calculate: (5 / 50) × 100 = 10%.'
        ],
        answer: '10% defect rate.'
      }
    ],
    keyPoints: [
      'Always pre-dissolve and strain dye powder to prevent dark speck spots.',
      'Continuous stirring and thorough scouring prevent patchy unevenness.',
      'Faulty fabrics can sometimes be rectified via strip-dyeing and re-dyeing.'
    ],
    topicSummary: 'Comprehensive guide to identifying textile dyeing faults, root causes, prevention, and rectification methods.',
    practiceQuestions: [
      {
        question: 'What causes dark dye speck spots to appear on finished dyed fabric?',
        options: ['Using too much water', 'Sprinkling dry, undissolved dye powder directly onto wet fabric', 'Adding salt to the bath', 'Ironing the cloth'],
        answer: 'Sprinkling dry, undissolved dye powder directly onto wet fabric',
        explanation: 'Undissolved powder particles stick to fabric and leave dark speck spots.'
      },
      {
        question: 'How can dye specks be prevented prior to immersion?',
        options: ['By pre-dissolving dye powder in warm water and straining through a sieve', 'By freezing the dye', 'By shouting at the dye', 'By skipping water'],
        answer: 'By pre-dissolving dye powder in warm water and straining through a sieve',
        explanation: 'Straining dissolved dye catches any un-dissolved clumps.'
      },
      {
        question: 'What is the primary cause of patchy, uneven dye distribution across fabric?',
        options: ['Too much stirring', 'Inadequate stirring or incomplete scouring', 'Using cold water', 'New scissors'],
        answer: 'Inadequate stirring or incomplete scouring',
        explanation: 'Poor agitation and residual wax cause uneven blotchy dye absorption.'
      },
      {
        question: 'What causes permanent crease marks during dyeing?',
        options: ['Folding fabric neatly', 'Leaving fabric twisted and stationary without movement in the dye bath', 'Washing in detergent', 'Pressing with a hot iron'],
        answer: 'Leaving fabric twisted and stationary without movement in the dye bath',
        explanation: 'Unmoved twisted folds block dye from reaching inner creases evenly.'
      },
      {
        question: 'What does "rectification" mean in textile processing?',
        options: ['Throwing away all fabric', 'Corrective procedures applied to fix faulty dyed fabrics (such as stripping and over-dyeing)', 'Selling fabric at a loss', 'Weaving new cloth'],
        answer: 'Corrective procedures applied to fix faulty dyed fabrics (such as stripping and over-dyeing)',
        explanation: 'Rectification attempts to fix and salvage imperfect dye batches.'
      },
      {
        question: 'Why is thorough fabric scouring important for preventing dyeing faults?',
        options: ['It adds weight', 'It removes natural waxes and sizing that otherwise repel dye unevenly', 'It colors the cloth blue', 'It dries the fabric'],
        answer: 'It removes natural waxes and sizing that otherwise repel dye unevenly',
        explanation: 'Unscoured wax creates resist patches causing patchy uneven dyeing.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'Second Term',
    order: 6,
    title: 'Garment Dyeing and Upcycling Textiles',
    summary: 'Dyeing pre-made garments, seam thread considerations (cotton vs polyester thread), upcycling old clothes, and over-dyeing.',
    readMinutes: 14,
    definitions: [
      { term: 'Garment Dyeing', meaning: 'The process of dyeing fully constructed, ready-made garments rather than flat bolts of fabric.' },
      { term: 'Upcycling', meaning: 'Reusing discarded or thrifted clothing by dyeing or remodeling them into new fashionable garments.' },
      { term: 'Thread Mismatch', meaning: 'When garment seams remain uncolored because the sewing thread was made of polyester while fabric was cotton.' },
      { term: 'Over-Dyeing', meaning: 'Dyeing a colored or faded garment with a new dye color to refresh or alter its appearance.' },
      { term: 'Vintage Wash', meaning: 'A faded, worn-in aesthetic achieved through special washing and dyeing techniques.' }
    ],
    notes: [
      'Garment dyeing creates unique monochromatic aesthetics and uniform shrinkage.',
      'Check sewing thread composition: polyester thread will not take cotton reactive dye.'
    ],
    sections: [
      {
        heading: 'Principles of Garment Dyeing',
        paragraphs: [
          'Unlike traditional manufacturing where flat fabric bolts are dyed first, garment dyeing dyes finished t-shirts, hoodies, or dresses. This results in soft garments with vintage washed seams and uniform color.',
          'Crucially, sewers must check thread composition: if a cotton t-shirt is sewn with polyester thread, the shirt will dye, but the seams will remain white because polyester requires disperse dye.'
        ]
      },
      {
        heading: 'Upcycling and Over-Dyeing Sustainable Fashion',
        paragraphs: [
          'Upcycling breathing new life into stained or faded vintage clothing through bleaching, tie-dye, over-dyeing, or batik. Over-dyeing a faded yellow shirt with blue reactive dye transforms it into a vibrant green garment.'
        ]
      }
    ],
    typesList: [
      { name: 'Monochrome Garment Dyeing', description: 'Dyeing fully constructed cotton hoodies or tees.' },
      { name: 'Over-Dyeing Vintage Thrift', description: 'Refreshing faded clothes with new dye overlays.' },
      { name: 'Bleach Distressing', description: 'Discharging color from old black jeans for grunge fashion.' }
    ],
    characteristics: [
      'Soft, worn-in comfort and vintage washed aesthetic.',
      'Sustainable fashion upcycling reducing textile waste.',
      'Requires matching fiber and thread composition.'
    ],
    advantages: [
      'Reduces environmental textile waste through upcycling.',
      'Transforms cheap thrift items into high-value designer fashion.',
      'Creates trendy vintage garment aesthetics.'
    ],
    disadvantages: [
      'Polyester sewing threads in cotton garments do not take cotton dye (seam mismatch).',
      'Hardware like metal zippers or buttons can react with dye chemicals.'
    ],
    table: {
      title: 'Garment Dyeing Fiber Compatibility',
      headers: ['Garment Fabric', 'Sewing Thread Type', 'Dye Compatibility Outcome'],
      rows: [
        ['100% Cotton Shirt', 'Cotton Thread', 'Perfect match: both garment and seams dye evenly'],
        ['100% Cotton Shirt', 'Polyester Thread', 'Mismatch: cotton shirt dyes, but polyester seams stay white'],
        ['Faded Yellow Cotton', 'Over-dyed with Blue Dye', 'Transforms into vibrant green garment (Yellow + Blue)'],
        ['Black Denim Jeans', 'Bleach distressed', 'Creates grunge faded white/grey distressing']
      ]
    },
    diagram: {
      title: 'Garment Over-Dyeing Color Mixing',
      ascii:
        '   [Faded Yellow Garment] ──(Over-dyed with Blue Reactive Dye)──► [Result: Vibrant Green Garment]',
      description: 'Color blending outcome when over-dyeing garments.'
    },
    workedExamples: [
      {
        problem: 'If you over-dye a faded red cotton t-shirt with a blue reactive dye bath, what final garment color will you achieve according to color theory?',
        steps: [
          'Base color = Red.',
          'Over-dye color = Blue.',
          'Mixing red and blue yields purple / violet.'
        ],
        answer: 'Purple / violet.'
      }
    ],
    keyPoints: [
      'Garment dyeing dyes fully constructed clothing rather than flat fabric rolls.',
      'Check sewing thread fiber content; polyester thread will not take cotton dye.',
      'Upcycling gives discarded or faded clothing a sustainable second life through creative dyeing.'
    ],
    topicSummary: 'Comprehensive study of garment dyeing, thread composition matching, upcycling, and over-dyeing fashion.',
    practiceQuestions: [
      {
        question: 'What is "garment dyeing"?',
        options: ['Dyeing raw cotton fibers before spinning', 'Dyeing fully constructed, ready-made clothing items', 'Printing posters in a gallery', 'Painting fabric with oil paint'],
        answer: 'Dyeing fully constructed, ready-made clothing items',
        explanation: 'Garment dyeing colors finished sewn clothing items.'
      },
      {
        question: 'What happens if a 100% cotton t-shirt sewn with polyester thread is dyed in a cotton reactive dye bath?',
        options: ['The entire shirt and seams dye perfectly', 'The cotton t-shirt dyes, but the polyester seams remain white', 'The shirt dissolves completely', 'The threads turn red'],
        answer: 'The cotton t-shirt dyes, but the polyester seams remain white',
        explanation: 'Polyester thread has no affinity for cotton reactive dye, resulting in uncolored seams.'
      },
      {
        question: 'What is "upcycling" in sustainable fashion?',
        options: ['Throwing old clothes in the trash', 'Reusing discarded or thrifted clothing through dyeing or remodeling into new fashion', 'Storing clothes in high attics', 'Washing clothes in cold water'],
        answer: 'Reusing discarded or thrifted clothing through dyeing or remodeling into new fashion',
        explanation: 'Upcycling repurposes old or discarded garments into creative new apparel.'
      },
      {
        question: 'If you over-dye a faded yellow cotton shirt with blue reactive dye, what color will it become?',
        options: ['Bright red', 'Vibrant green', 'Pitch black', 'Pure white'],
        answer: 'Vibrant green',
        explanation: 'Yellow plus blue creates green.'
      },
      {
        question: 'What aesthetic benefit does garment dyeing provide to casual apparel?',
        options: ['Stiff plastic texture', 'Soft, worn-in comfort and vintage washed seam aesthetics', 'Glow-in-the-dark visibility', 'Waterproof rain resistance'],
        answer: 'Soft, worn-in comfort and vintage washed seam aesthetics',
        explanation: 'Garment dyeing yields relaxed, soft garments with vintage washed character.'
      },
      {
        question: 'What metal garment components can sometimes react negatively with caustic dye chemicals?',
        options: ['Plastic buttons', 'Metal zippers, riveted buttons, or snaps', 'Cotton drawstrings', 'Paper tags'],
        answer: 'Metal zippers, riveted buttons, or snaps',
        explanation: 'Non-stainless metal hardware can rust or react with caustic dye baths.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'Second Term',
    order: 7,
    title: 'Textile Printing Pastes and Thickeners',
    summary: 'Role of thickeners in printing pastes, sodium alginate, starch pastes, viscosity control, and preventing bleeding.',
    readMinutes: 12,
    definitions: [
      { term: 'Printing Paste', meaning: 'A viscous mixture of dye or pigment, water, and thickener used for printing rather than liquid dyeing.' },
      { term: 'Thickener', meaning: 'A gummy substance (such as sodium alginate) added to dye solutions to increase viscosity and prevent spreading.' },
      { term: 'Viscosity', meaning: 'The state of being thick, sticky, and semifluid in consistency, internal friction of a liquid.' },
      { term: 'Sodium Alginate', meaning: 'A natural seaweed-derived gum used as an ideal thickener for reactive and fiber-reactive printing pastes.' },
      { term: 'Bleed Prevention', meaning: 'Stopping printed designs from blurring or running beyond stamped stencil edges.' }
    ],
    notes: [
      'Printing pastes require a thick, viscous consistency; if too runny, the stamped design bleeds into a messy blob.',
      'Sodium alginate provides smooth, clean-edged printing pastes for blocks and screens.'
    ],
    sections: [
      {
        heading: 'The Function of Thickeners in Printing',
        paragraphs: [
          'If liquid dye is applied directly to fabric through a stencil or block, capillary action causes the liquid to spread uncontrollably, ruining the design.',
          'Thickeners (such as sodium alginate, starch, or gum arabic) add body and viscosity to the dye liquor, turning it into a stable paste that holds its sharp stamped shape until fixed and washed out.'
        ]
      },
      {
        heading: 'Preparing Sodium Alginate Paste',
        paragraphs: [
          'Sodium alginate powder is sprinkled slowly into warm water while stirring vigorously, then left to hydrate overnight into a smooth, clear stock paste. Dye and fixatives are then blended into this stock paste.'
        ]
      }
    ],
    typesList: [
      { name: 'Sodium Alginate', description: 'Seaweed gum ideal for reactive dye printing.' },
      { name: 'Starch Thickeners', description: 'Cornstarch or cassava starch pastes for pigment printing.' },
      { name: 'Synthetic Emulsion Thickeners', description: 'Polymer thickeners for oil-in-water pigment pastes.' }
    ],
    characteristics: [
      'Viscous jam-like consistency preventing capillary bleeding.',
      'Washes out completely during final soap-off rinsing.',
      'Smooth, easy shearing under squeegee or block pressure.'
    ],
    advantages: [
      'Ensures razor-sharp printed motif edges.',
      'Allows precise multi-color block and screen printing.',
      'Prevents dye wastage from running.'
    ],
    disadvantages: [
      'If paste is too thick, it clogs screen mesh openings.',
      'Requires thorough washing to remove dried thickener residue.'
    ],
    table: {
      title: 'Printing Paste Thickeners Comparison',
      headers: ['Thickener Type', 'Source / Origin', 'Best Used For'],
      rows: [
        ['Sodium Alginate', 'Extracted from brown seaweed', 'Reactive and fiber-reactive printing pastes (washes out easily)'],
        ['Starch Paste', 'Corn, cassava, or potato starch', 'Pigment printing and block stamping'],
        ['Synthetic Polymer', 'Petrochemical acrylic polymers', 'Aqueous pigment textile printing']
      ]
    },
    diagram: {
      title: 'Viscosity Control Principle',
      ascii:
        '   [Runny Liquid Dye] ──► Spreads uncontrollably via capillary action (Bleed)\n' +
        '   [Viscous Printing Paste] ──► Holds sharp stencil shape perfectly (Crisp Print)',
      description: 'Comparison of runny dye vs viscous printing paste.'
    },
    workedExamples: [
      {
        problem: 'If a printing paste stock requires 40 grams of sodium alginate powder dissolved in 1 liter (1000g) of water, calculate the percentage concentration of sodium alginate.',
        steps: [
          'Identify formula: Concentration % = (Solute Weight / Total Solution Weight) × 100.',
          'Solute = 40g, Water = 1000g. Total Solution = 1040g.',
          'Calculate: (40 / 1040) × 100 = 3.85%.'
        ],
        answer: 'Approx. 3.85% sodium alginate concentration.'
      }
    ],
    keyPoints: [
      'Thickeners add viscosity to printing pastes, preventing capillary bleeding.',
      'Sodium alginate (seaweed gum) is the premier thickener for reactive printing.',
      'Printing pastes must hold sharp stamped shapes until heat-fixed and washed out.'
    ],
    topicSummary: 'Comprehensive study of textile printing pastes, thickeners, sodium alginate, viscosity, and bleed prevention.',
    practiceQuestions: [
      {
        question: 'What is the primary purpose of adding a thickener to textile printing dye?',
        options: ['To make the fabric heavier', 'To increase viscosity, turning liquid dye into a stable paste that prevents bleeding', 'To bleach the fabric white', 'To add shiny glitter'],
        answer: 'To increase viscosity, turning liquid dye into a stable paste that prevents bleeding',
        explanation: 'Thickeners stop stamped paste from running or bleeding beyond stencil lines.'
      },
      {
        question: 'What is sodium alginate extracted from?',
        options: ['Petroleum oil', 'Brown seaweed', 'Animal bones', 'Crushed stones'],
        answer: 'Brown seaweed',
        explanation: 'Sodium alginate is a natural gum extracted from marine brown seaweed.'
      },
      {
        question: 'What happens if liquid dye without thickener is applied through a screen onto fabric?',
        options: ['It prints a razor-sharp design', 'It spreads uncontrollably via capillary action into a messy blob', 'It evaporates instantly into gas', 'It turns into solid plastic'],
        answer: 'It spreads uncontrollably via capillary action into a messy blob',
        explanation: 'Unthickened liquid bleeds along cotton fibers, ruining print sharpness.'
      },
      {
        question: 'What is "viscosity"?',
        options: ['The color brilliance of a dye', 'The internal friction and resistance to flow of a liquid or paste', 'The drying speed under sunlight', 'The weight of fabric'],
        answer: 'The internal friction and resistance to flow of a liquid or paste',
        explanation: 'Viscosity measures how thick and sticky a fluid paste is.'
      },
      {
        question: 'What happens to dried thickener residue during the final post-printing soap-off wash?',
        options: ['It turns into permanent concrete', 'It dissolves and washes out completely in water', 'It catches fire', 'It turns into gold'],
        answer: 'It dissolves and washes out completely in water',
        explanation: 'Thickeners like sodium alginate dissolve in water and wash away during soap-off.'
      },
      {
        question: 'Why must sodium alginate powder be sprinkled slowly into water while stirring vigorously?',
        options: ['To prevent lumpy gelatinous clumps from forming', 'To make it boil faster', 'To change its color to red', 'To make it explode'],
        answer: 'To prevent lumpy gelatinous clumps from forming',
        explanation: 'Slow sprinkling prevents sticky lumps (fish-eyes) from forming.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'Second Term',
    order: 8,
    title: 'Environmental Safety and Effluent Management in Dyeing',
    summary: 'Dye waste management, pH neutralization, heavy metal avoidance, water conservation, and eco-friendly dyeing practices.',
    readMinutes: 14,
    definitions: [
      { term: 'Effluent', meaning: 'Liquid waste or sewage discharged into a river or the sea from industrial processes.' },
      { term: 'pH Neutralization', meaning: 'Adjusting alkaline or acidic wastewater back to a neutral pH (pH 7) before discharge.' },
      { term: 'Biodegradability', meaning: 'The capacity of materials to be decomposed by bacteria or other natural living organisms.' },
      { term: 'Eco-Friendly Dyeing', meaning: 'Sustainable dyeing practices minimizing water consumption, toxic chemicals, and pollution.' },
      { term: 'Water Footprint', meaning: 'The total volume of freshwater used to produce and process a textile product.' }
    ],
    notes: [
      'Industrial textile dyeing consumes large volumes of water and generates chemical wastewater.',
      'Responsible dyers neutralize wastewater pH and treat effluent before environmental release.'
    ],
    sections: [
      {
        heading: 'Environmental Impact of Textile Dyeing',
        paragraphs: [
          'Uncontrolled discharge of highly alkaline, colored dye effluent into rivers alters aquatic pH, blocks sunlight photosynthesis, and harms aquatic ecosystems. Responsible dye workshops practice chemical containment, water recycling, and pH neutralization.',
          'Using biodegradable natural dyes or eco-certified reactive dyes reduces environmental footprints.'
        ]
      },
      {
        heading: 'Effluent Treatment and Neutralization',
        paragraphs: [
          'Before wastewater is released into municipal drainage, it must be collected in settlement tanks, treated with acid or alkali to achieve neutral pH (pH 7), and filtered to remove suspended solids and residual colorants.'
        ]
      }
    ],
    typesList: [
      { name: 'pH Neutralization', description: 'Balancing alkaline or acidic wastewater to pH 7.' },
      { name: 'Sedimentation Tanks', description: 'Allowing suspended solids and silt to settle out of water.' },
      { name: 'Eco-Friendly Natural Dyes', description: 'Plant-based biodegradable colorants.' }
    ],
    characteristics: [
      'Sustainable resource management and water conservation.',
      'Compliance with environmental protection laws.',
      'Safe wastewater discharge.'
    ],
    advantages: [
      'Protects natural water bodies, rivers, and community health.',
      'Enhances corporate sustainability and eco-friendly brand prestige.',
      'Reduces freshwater consumption.'
    ],
    disadvantages: [
      'Installing effluent treatment and neutralization systems requires capital investment.',
      'Requires diligent monitoring.'
    ],
    table: {
      title: 'Wastewater Parameters and Safe Limits',
      headers: ['Parameter', 'Unsafe Untreated Effluent', 'Safe Treated Discharge Limit'],
      rows: [
        ['pH Level', 'Highly alkaline (pH 11 - 13 from soda/caustic)', 'Neutral pH 6.5 to 8.5'],
        ['Color & Turbidity', 'Deep colored dye wastewater', 'Clear, colorless filtered water'],
        ['Suspended Solids', 'High particulate matter', 'Low sediment filtration']
      ]
    },
    diagram: {
      title: 'Basic Effluent Neutralization Flow',
      ascii:
        '   [Alkaline Dye Wastewater] ──► [Neutralization Tank (Add Acid)] ──► [Settlement Filter] ──► [Safe Release]',
      description: 'Basic wastewater neutralization and filtration workflow.'
    },
    workedExamples: [
      {
        problem: 'If a dye workshop discharges 500 liters of wastewater daily, and installs a water recycling filtration system that recovers 60% of the water, calculate how many liters of wastewater are recycled daily.',
        steps: [
          'Identify formula: Recycled Water = Total Wastewater × Recycling Percentage.',
          'Total = 500 liters, Percentage = 60%.',
          'Calculate: 500 × 0.60 = 300 liters.'
        ],
        answer: '300 liters of recycled water daily.'
      }
    ],
    keyPoints: [
      'Textile dyeing wastewater must be neutralized (pH 7) before environmental release.',
      'Sustainable dyeing practices conserve water and utilize biodegradable colorants.',
      'Effluent treatment protects aquatic ecosystems and community water supplies.'
    ],
    topicSummary: 'Comprehensive study of environmental safety, effluent wastewater treatment, pH neutralization, and eco-friendly dyeing.',
    practiceQuestions: [
      {
        question: 'What is "effluent" in textile dyeing operations?',
        options: ['Clean drinking water', 'Liquid chemical wastewater discharged from dyeing processes', 'Dry dye powder', 'Liquid soap'],
        answer: 'Liquid chemical wastewater discharged from dyeing processes',
        explanation: 'Effluent is industrial wastewater discharged from manufacturing processes.'
      },
      {
        question: 'Why must dye wastewater be neutralized before environmental discharge?',
        options: ['To make it taste sweet', 'To prevent highly alkaline or acidic water from destroying aquatic ecosystems and river pH', 'To make it boil faster', 'To color the soil blue'],
        answer: 'To prevent highly alkaline or acidic water from destroying aquatic ecosystems and river pH',
        explanation: 'Neutralization (pH 7) protects aquatic life and drainage systems.'
      },
      {
        question: 'What is a primary goal of eco-friendly sustainable dyeing?',
        options: ['Maximizing chemical pollution', 'Minimizing water consumption, toxic chemical use, and environmental pollution', 'Discharging raw dye into rivers', 'Using zero water ever'],
        answer: 'Minimizing water consumption, toxic chemical use, and environmental pollution',
        explanation: 'Sustainable dyeing prioritizes environmental preservation and clean water.'
      },
      {
        question: 'What pH level is considered safe and neutral for treated wastewater discharge?',
        options: ['pH 1 to 2 (extremely acidic)', 'pH 6.5 to 8.5 (neutral)', 'pH 13 to 14 (extremely alkaline)', 'Zero pH'],
        answer: 'pH 6.5 to 8.5 (neutral)',
        explanation: 'Environmental discharge limits require neutral pH levels between 6.5 and 8.5.'
      },
      {
        question: 'What is the purpose of sedimentation tanks in wastewater treatment?',
        options: ['To add more dye', 'To allow suspended solids and particulate matter to settle out of water', 'To heat the water to boiling', 'To freeze the water solid'],
        answer: 'To allow suspended solids and particulate matter to settle out of water',
        explanation: 'Sedimentation lets heavy particles settle to the bottom before filtering.'
      },
      {
        question: 'Which colorants are naturally biodegradable and eco-friendly?',
        options: ['Synthetic heavy metal azo dyes', 'Plant-based natural dyes (indigo, camwood)', 'Plastisol screen inks', 'Petroleum chemical solvents'],
        answer: 'Plant-based natural dyes (indigo, camwood)',
        explanation: 'Plant-derived natural colorants decompose naturally in the environment.'
      }
    ]
  }
];
