import type {ExtraSubjectTopic} from '../../types';

export const DYEING_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-dyeing-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'First Term',
    order: 1,
    title: 'Introduction to Dyeing and Bleaching',
    summary: 'History of textile coloration, tie-dye, batik (adire), safety precautions, and workshop organization.',
    readMinutes: 12,
    definitions: [
      { term: 'Dyeing', meaning: 'The process of imparting color to textile materials (fibers, yarns, or fabrics) using coloring agents.' },
      { term: 'Bleaching', meaning: 'The chemical process of removing natural color or impurities from fibers to achieve a pure white base.' },
      { term: 'Mordant', meaning: 'A chemical substance used to set or fix dyes on textile fibers, improving washfastness.' },
      { term: 'Adire', meaning: 'Traditional Nigerian indigo-dyed cloth produced by Yoruba artisans using resist-dyeing techniques.' },
      { term: 'Resist Dyeing', meaning: 'Methods of dyeing cloth by protecting certain areas from absorbing dye (tie, fold, stitch, wax).' }
    ],
    notes: [
      'Dyeing and bleaching combine chemistry, artistic design, and rich cultural heritage.',
      'Workshop safety requires wearing rubber gloves, aprons, and working in well-ventilated spaces.'
    ],
    sections: [
      {
        heading: 'History and Cultural Significance of Textile Coloring',
        paragraphs: [
          'Textile dyeing dates back thousands of years using natural pigments from plants, insects, and minerals. In Nigeria, Adire cloth traditions among the Yoruba people represent sophisticated resist-dyeing artistry.',
          'Modern dyeing incorporates synthetic reactive and disperse dyes providing brilliant, wash-fast color fastness.'
        ]
      },
      {
        heading: 'Workshop Safety and Equipment',
        paragraphs: [
          'Dyeing workshops handle caustic chemicals, boiling water, and sodium hydrosulfite. Safety rules require wearing chemical-resistant gloves, protective eye goggles, rubber aprons, and keeping fire extinguishers and running wash water nearby.'
        ]
      }
    ],
    typesList: [
      { name: 'Tie-Dye', description: 'Resist dyeing using strings, rubber bands, and clamps.' },
      { name: 'Batik (Adire Eleko)', description: 'Resist dyeing using molten wax applied with feathers or metal stamps.' },
      { name: 'Stitch Resist (Adire Oniko)', description: 'Sewing patterns into cloth before dyeing to create geometric designs.' },
      { name: 'Screen Printing', description: 'Pushing ink through stenciled mesh screens onto fabric.' }
    ],
    characteristics: [
      'Chemical reactions altering molecular coloration of fibers.',
      'Cultural heritage expression through traditional patterns.',
      'Precise temperature and pH measurement requirements.'
    ],
    advantages: [
      'Transforms plain white fabric into vibrant, colorful masterpieces.',
      'Lucrative entrepreneurship and craft business opportunities.',
      'Preserves indigenous African textile arts.'
    ],
    disadvantages: [
      'Chemical handling requires strict safety precautions.',
      'Stains skin and clothing permanently if protective gear is ignored.'
    ],
    table: {
      title: 'Traditional Nigerian Adire Styles',
      headers: ['Adire Style', 'Resist Technique', 'Characteristic Appearance'],
      rows: [
        ['Adire Eleko', 'Cassava starch / wax hand-painted or stamped', 'Intricate dark indigo patterns with fine blue lines'],
        ['Adire Oniko', 'Tying raffia or thread tightly around pebbles/folds', 'Circular ring motifs and starburst patterns'],
        ['Adire Aladamo', 'Stitching patterns with needle and thread', 'Linear stitched resist patterns and ribbed textures']
      ]
    },
    diagram: {
      title: 'Resist Dyeing Principle',
      ascii:
        '   [Fabric] ──► [Resist Applied (Wax / Tie / Stitch)] ──► [Dye Bath Immersion]\n' +
        '                                                              │\n' +
        '                         [Protected areas stay white; exposed areas take color]',
      description: 'Core scientific principle of resist dyeing.'
    },
    workedExamples: [
      {
        problem: 'If 50 grams of synthetic reactive dye is required for 1 kilogram of dry cotton fabric, calculate the required dye weight for 3.5 kilograms of cotton fabric.',
        steps: [
          'Identify proportion: 50g dye per 1kg fabric.',
          'Multiply by fabric weight: 50g × 3.5kg.',
          'Calculate: 175 grams of dye.'
        ],
        answer: '175 grams of dye.'
      }
    ],
    keyPoints: [
      'Dyeing imparts permanent color; bleaching removes natural pigments.',
      'Resist dyeing blocks dye penetration using wax, thread ties, or starch paste.',
      'Safety gear (gloves, goggles, aprons) is mandatory in dye workshops.'
    ],
    topicSummary: 'Introduction to dyeing history, resist-dyeing traditions (Adire), workshop safety, and equipment.',
    practiceQuestions: [
      {
        question: 'What is a "mordant" used for in textile dyeing?',
        options: ['To bleach fabric white', 'To set and fix dyes on textile fibers permanently', 'To dissolve wax quickly', 'To clean the workshop floor'],
        answer: 'To set and fix dyes on textile fibers permanently',
        explanation: 'Mordants chemically bind dyes to fiber molecules, improving washfastness.'
      },
      {
        question: 'Adire cloth is a traditional indigo-dyed textile originating primarily from which Nigerian people?',
        options: ['Hausa', 'Yoruba', 'Igbo', 'Tiv'],
        answer: 'Yoruba',
        explanation: 'Adire is renowned Yoruba indigo resist-dyed textile art.'
      },
      {
        question: 'What is the purpose of applying molten wax in Batik (Adire Eleko)?',
        options: ['To make the fabric waterproof forever', 'To act as a resist blocking dye absorption in waxed areas', 'To glue two fabrics together', 'To add shiny glitter'],
        answer: 'To act as a resist blocking dye absorption in waxed areas',
        explanation: 'Wax acts as a resist barrier, preventing dye from penetrating covered areas.'
      },
      {
        question: 'Which safety item is mandatory when handling caustic dyeing chemicals?',
        options: ['Sunglasses', 'Chemical-resistant rubber gloves and eye goggles', 'Cotton swimming trunks', 'Paper party hats'],
        answer: 'Chemical-resistant rubber gloves and eye goggles',
        explanation: 'Gloves and goggles protect skin and eyes from caustic soda and chemical splashes.'
      },
      {
        question: 'Bleaching in textile processing is used to:',
        options: ['Add dark black color', 'Remove natural color and impurities to achieve a pure white base', 'Make fabric stretchy', 'Add heavy starch stiffness'],
        answer: 'Remove natural color and impurities to achieve a pure white base',
        explanation: 'Bleaching removes natural pigments to prepare fabrics for bright dyeing.'
      },
      {
        question: 'Adire Oniko achieves its resist pattern through:',
        options: ['Painting with oil paint', 'Tying raffia or thread tightly around folds and objects', 'Printing with metal rollers', 'Soaking in vinegar'],
        answer: 'Tying raffia or thread tightly around folds and objects',
        explanation: 'Oniko involves tying threads around fabric folds to create resist circles.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'First Term',
    order: 2,
    title: 'Classification of Dyes and Fibers',
    summary: 'Natural vs synthetic dyes, direct, reactive, acid, disperse, and vat dyes, and fiber affinities (cotton, silk, polyester).',
    readMinutes: 14,
    definitions: [
      { term: 'Direct Dye', meaning: 'Water-soluble dyes that color cellulosic fibers (cotton, rayon) directly without mordants.' },
      { term: 'Reactive Dye', meaning: 'Dyes forming covalent chemical bonds with fiber molecules, offering exceptional washfastness.' },
      { term: 'Disperse Dye', meaning: 'Water-insoluble dyes used specifically for synthetic polyester and acetate fibers.' },
      { term: 'Vat Dye', meaning: 'Water-insoluble dyes (like indigo) rendered soluble by reduction for dyeing, then oxidized on fabric.' },
      { term: 'Fiber Affinity', meaning: 'The chemical attraction and bonding affinity between a specific dye and textile fiber.' }
    ],
    notes: [
      'Different fibers require specific dye classes; a dye that colors cotton will not necessarily color polyester.',
      'Cellulosic fibers (cotton) love reactive and direct dyes; synthetic fibers (polyester) require disperse dyes.'
    ],
    sections: [
      {
        heading: 'Classification of Dyes',
        paragraphs: [
          'Dyes are classified by chemical structure and fiber affinity. Direct dyes color cotton easily but have low washfastness. Reactive dyes form permanent chemical bonds with cotton, yielding brilliant, wash-fast colors.',
          'Acid dyes color protein fibers (wool, silk, nylon). Disperse dyes color synthetic polyester fibers under high heat.'
        ]
      },
      {
        heading: 'Natural vs. Synthetic Dyes',
        paragraphs: [
          'Natural dyes are extracted from plants (indigo leaves, camwood, kola nut) and minerals. Synthetic dyes are laboratory-synthesized chemical compounds offering consistency, vast color ranges, and high fastness.'
        ]
      }
    ],
    typesList: [
      { name: 'Reactive Dyes', description: 'Permanent covalent bonding for cotton and cellulose.' },
      { name: 'Acid Dyes', description: 'For protein fibers like wool, silk, and nylon.' },
      { name: 'Disperse Dyes', description: 'For synthetic polyester and nylon under boiling heat.' },
      { name: 'Vat Dyes (Indigo)', description: 'Insoluble dyes requiring reduction and oxidation.' }
    ],
    characteristics: [
      'Specific chemical affinity for matching fiber types.',
      'Varying levels of lightfastness and washfastness.',
      'Solubility in water or chemical solvents.'
    ],
    advantages: [
      'Wide spectrum of brilliant colors available in synthetic dye classes.',
      'Eco-friendly natural dye alternatives.',
      'Permanent molecular bonding ensures longevity.'
    ],
    disadvantages: [
      'Using the wrong dye class for a fiber results in complete color washout.',
      'Synthetic dye effluent requires proper environmental waste treatment.'
    ],
    table: {
      title: 'Dye Classes and Fiber Affinities',
      headers: ['Dye Class', 'Target Fiber Affinity', 'Fixing Method'],
      rows: [
        ['Reactive Dyes', 'Cotton, linen, rayon (Cellulosic)', 'Soda ash (alkali) fixation'],
        ['Acid Dyes', 'Wool, silk, nylon (Protein)', 'Vinegar / acetic acid (acid) fixation'],
        ['Disperse Dyes', 'Polyester, acetate (Synthetics)', 'Boiling heat (high temperature)'],
        ['Direct Dyes', 'Cotton, silk, wool', 'Salt (sodium chloride) exhaustion']
      ]
    },
    diagram: {
      title: 'Reactive Dye Covalent Bonding',
      ascii:
        '   [Dye Molecule] ──(Covalent Chemical Bond)──► [Cellulose Fiber Molecule]',
      description: 'Permanent chemical bonding of reactive dyes to cotton cellulose.'
    },
    workedExamples: [
      {
        problem: 'If you want to dye a 100% polyester fabric, should you select Acid dye, Reactive dye, or Disperse dye?',
        steps: [
          'Polyester is a synthetic hydrophobic fiber.',
          'Reactive dyes target cotton cellulose. Acid dyes target protein wool/silk.',
          'Disperse dyes are specifically formulated for synthetic polyester fibers under heat.'
        ],
        answer: 'Disperse dye.'
      }
    ],
    keyPoints: [
      'Different dye classes bond only with specific fiber types.',
      'Reactive dyes form permanent chemical bonds with cotton.',
      'Disperse dyes require high heat to penetrate synthetic polyester fibers.'
    ],
    topicSummary: 'Comprehensive study of dye classes, natural vs synthetic dyes, and fiber chemical affinities.',
    practiceQuestions: [
      {
        question: 'Which dye class is specifically formulated to color synthetic polyester fibers?',
        options: ['Acid dyes', 'Direct dyes', 'Disperse dyes', 'Natural indigo'],
        answer: 'Disperse dyes',
        explanation: 'Disperse dyes are designed to penetrate hydrophobic synthetic polyester under heat.'
      },
      {
        question: 'What chemical is typically used to fix reactive dyes on cotton cellulose?',
        options: ['Vinegar (acetic acid)', 'Soda ash (sodium carbonate / alkali)', 'Common table salt only', 'Cooking oil'],
        answer: 'Soda ash (sodium carbonate / alkali)',
        explanation: 'Soda ash creates an alkaline environment required for reactive dye covalent bonding.'
      },
      {
        question: 'Protein fibers such as wool and silk have strong affinity for which dye class?',
        options: ['Disperse dyes', 'Acid dyes', 'Reactive dyes', 'Vat dyes'],
        answer: 'Acid dyes',
        explanation: 'Acid dyes bond effectively with protein fibers in an acidic bath.'
      },
      {
        question: 'What is a major advantage of synthetic dyes over natural dyes?',
        options: ['They are harder to use', 'They offer greater color consistency, brilliance, and washfastness', 'They wash out immediately', 'They require no water'],
        answer: 'They offer greater color consistency, brilliance, and washfastness',
        explanation: 'Synthetic dyes provide reliable, brilliant colors and strong fastness.'
      },
      {
        question: 'What is the fixing mechanism for natural indigo (vat dye)?',
        options: ['Reduction followed by oxidation in air', 'Baking in a hot oven', 'Freezing in a refrigerator', 'Adding strong vinegar'],
        answer: 'Reduction followed by oxidation in air',
        explanation: 'Vat dyes are reduced to soluble form for dyeing, then oxidized blue in air.'
      },
      {
        question: 'Direct dyes are water-soluble colorants that color which fibers without a mordant?',
        options: ['Polyester only', 'Cellulosic fibers like cotton', 'Glass fibers', 'Metallic wires'],
        answer: 'Cellulosic fibers like cotton',
        explanation: 'Direct dyes color cotton directly without requiring mordants.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'First Term',
    order: 3,
    title: 'Preparation of Fabrics: Scouring and Bleaching',
    summary: 'Removing sizing, natural waxes, and impurities from raw grey goods, scouring chemistry, and chlorine/peroxide bleaching.',
    readMinutes: 12,
    definitions: [
      { term: 'Grey Goods', meaning: 'Raw, untreated woven or knitted textile fabrics straight from the loom.' },
      { term: 'Sourcing / Scouring', meaning: 'The chemical washing of raw fabrics to remove sizing, oils, and natural waxes.' },
      { term: 'Sizing', meaning: 'Starch or gelatin applied to warp yarns to strengthen them during weaving.' },
      { term: 'Hydrogen Peroxide', meaning: 'A chemical bleaching agent used safely on cellulosic fibers.' },
      { term: 'Absorbency', meaning: 'The ability of cleaned fabric to soak up water and dye liquids uniformly.' }
    ],
    notes: [
      'Unscoured fabric repels water and dye unevenly due to natural waxes and manufacturing sizing.',
      'Scouring and bleaching ensure uniform, blotch-free dye absorption.'
    ],
    sections: [
      {
        heading: 'Scouring (Desizing and Washing)',
        paragraphs: [
          'Raw grey goods contain manufacturing sizing (starch) and natural waxes that repel water. Scouring boils fabric in a solution of caustic soda (sodium hydroxide) or washing soda and detergent to strip away these impurities.',
          'Good absorbency is verified when a water droplet sinks into the fabric in under 2 seconds.'
        ]
      },
      {
        heading: 'Bleaching Methods',
        paragraphs: [
          'Bleaching removes natural yellowish pigments from fibers to achieve a pure white base. Hydrogen peroxide is favored for cotton because it is safe and does not damage cellulose when controlled properly. Chlorine bleach (sodium hypochlorite) is also used with careful rinsing.'
        ]
      }
    ],
    typesList: [
      { name: 'Alkaline Scouring', description: 'Boiling in caustic soda to remove waxes and sizing.' },
      { name: 'Peroxide Bleaching', description: 'Oxidizing natural pigments white using hydrogen peroxide.' },
      { name: 'Chlorine Bleaching', description: 'Using sodium hypochlorite for rapid whitening.' }
    ],
    characteristics: [
      'Transforms water-repellent raw fabric into highly absorbent white material.',
      'Removes all residual manufacturing chemicals.',
      'Prepares even chemical foundation for dyeing.'
    ],
    advantages: [
      'Ensures level, blotch-free dye penetration.',
      'Improves fabric softness and whiteness.',
      'Prevents patchy dye failures.'
    ],
    disadvantages: [
      'Excessive caustic soda or bleach weakens or dissolves textile fibers.',
      'Requires thorough rinsing.'
    ],
    table: {
      title: 'Fabric Preparation Stages',
      headers: ['Stage', 'Chemical Agent', 'Purpose'],
      rows: [
        ['Desizing / Scouring', 'Caustic soda (NaOH) / Detergent', 'Removes loom sizing, natural waxes, and oils'],
        ['Bleaching', 'Hydrogen Peroxide (H₂O₂)', 'Removes natural yellowish pigment for pure white'],
        ['Rinsing / Neutralizing', 'Clean water / Acetic acid', 'Neutralizes residual alkali and removes chemical traces']
      ]
    },
    diagram: {
      title: 'Water Droplet Absorbency Test',
      ascii:
        '   [Unscoured Fabric] ──► Droplet beads up on surface (Repellent)\n' +
        '   [Scoured Fabric]   ──► Droplet sinks in immediately < 2 seconds (Absorbent)',
      description: 'Simple drop test verifying successful fabric scouring.'
    },
    workedExamples: [
      {
        problem: 'If 20 grams of caustic soda is dissolved in 2 liters of water to scour 500g of cotton fabric, calculate the percentage concentration of caustic soda solution.',
        steps: [
          'Identify formula: Concentration % = (Weight of Solute / Weight of Solution) × 100.',
          'Solute = 20g, Water = 2000g (2 liters). Total solution = 2020g.',
          'Calculate: (20 / 2020) × 100 = 0.99%.'
        ],
        answer: 'Approx. 1% caustic soda concentration.'
      }
    ],
    keyPoints: [
      'Scouring removes loom sizing and natural waxes, ensuring fabric absorbency.',
      'Hydrogen peroxide is the preferred safe bleaching agent for cotton cellulose.',
      'Always neutralize scoured fabrics before dyeing.'
    ],
    topicSummary: 'Comprehensive guide to fabric scouring, desizing, bleaching chemistry, and absorbency testing.',
    practiceQuestions: [
      {
        question: 'Why must raw grey goods be scoured before dyeing?',
        options: ['To make them smell like perfume', 'To remove manufacturing sizing and natural waxes that repel dye', 'To dye them black instantly', 'To make them waterproof'],
        answer: 'To remove manufacturing sizing and natural waxes that repel dye',
        explanation: 'Scouring strips away sizing and waxes, allowing uniform dye absorption.'
      },
      {
        question: 'What simple test verifies that a fabric has been successfully scoured?',
        options: ['Burning a corner with fire', 'A water droplet sinking into the fabric in under 2 seconds', 'Tearing the fabric in half', 'Weighing it on a scale'],
        answer: 'A water droplet sinking into the fabric in under 2 seconds',
        explanation: 'Quick water absorption confirms wax and sizing have been removed.'
      },
      {
        question: 'Which chemical is commonly used for safe peroxide bleaching of cotton cellulose?',
        options: ['Hydrogen peroxide (H₂O₂)', 'Engine oil', 'Table salt', 'Liquid soap'],
        answer: 'Hydrogen peroxide (H₂O₂)',
        explanation: 'Hydrogen peroxide effectively whitens cotton without destroying cellulose.'
      },
      {
        question: 'What chemical is typically boiled with detergent during alkaline scouring?',
        options: ['Caustic soda (sodium hydroxide)', 'Pure fruit juice', 'Vinegar', 'Sugar syrup'],
        answer: 'Caustic soda (sodium hydroxide)',
        explanation: 'Caustic soda saponifies natural fats and dissolves sizing starches.'
      },
      {
        question: 'What are "grey goods"?',
        options: ['Painted canvas artworks', 'Raw, untreated woven or knitted fabrics straight from the loom', 'Old recycled clothing', 'Waterproof raincoats'],
        answer: 'Raw, untreated woven or knitted fabrics straight from the loom',
        explanation: 'Grey goods are unfinished, unwashed raw fabrics.'
      },
      {
        question: 'Why is thorough rinsing required after scouring and bleaching?',
        options: ['To make the fabric wet', 'To remove residual caustic chemicals that would interfere with dyeing', 'To add weight to the cloth', 'To cool the room down'],
        answer: 'To remove residual caustic chemicals that would interfere with dyeing',
        explanation: 'Residual alkali prevents proper dye fixation and leveling.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'First Term',
    order: 4,
    title: 'Tie-Dye Techniques and Folding Patterns',
    summary: 'Folding, pleating, crumpling, binding with strings and rubber bands, and creating spirals, bullseyes, and stripes.',
    readMinutes: 14,
    definitions: [
      { term: 'Tie-Dye', meaning: 'A resist-dyeing technique where fabric is folded, twisted, pleated, or crumpled and bound with string or rubber bands before dyeing.' },
      { term: 'Spiral / Pinwheel', meaning: 'A tie-dye pattern created by pinching the center of fabric and twisting it into a flat disc.' },
      { term: 'Bullseye', meaning: 'A concentric ring pattern created by pinching small fabric points and binding them tightly at intervals.' },
      { term: 'Pleating', meaning: 'Folding fabric back and forth in parallel accordion pleats before binding.' },
      { term: 'Resist', meaning: 'A barrier preventing dye from penetrating bound or waxed areas.' }
    ],
    notes: [
      'The tightness of string bindings determines how sharp the resist lines will appear.',
      'Pre-soaking fabric in soda ash solution is essential for reactive tie-dye.'
    ],
    sections: [
      {
        heading: 'Tie-Dye Folding and Binding Patterns',
        paragraphs: [
          'Tie-dye designs rely on how fabric is folded before dyeing. A spiral pattern is made by pinching the center and twisting flat. Bullseye patterns are made by pulling small peaks of fabric and binding tightly down the stem.',
          'Accordion pleating creates diagonal or horizontal geometric stripes.'
        ]
      },
      {
        heading: 'Dye Application and Rinsing',
        paragraphs: [
          'Bound fabric is immersed in dye baths or squeezed with liquid dye bottles. After chemical fixation time (batching), bindings are removed while rinsing under cold running water before washing out excess dye with hot detergent.'
        ]
      }
    ],
    typesList: [
      { name: 'Spiral / Swirl', description: 'Pinching and twisting fabric into a circular pinwheel.' },
      { name: 'Bullseye / Concentric Rings', description: 'Pulling points and binding stems at intervals.' },
      { name: 'Accordion Pleating', description: 'Folding back and forth for striped patterns.' },
      { name: 'Crumple Tie-Dye', description: 'Random crushing of fabric for organic textured tie-dye.' }
    ],
    characteristics: [
      'Vibrant multi-color geometric patterns.',
      'Spontaneous, organic artistic results.',
      'Accessible craft requiring minimal specialized machinery.'
    ],
    advantages: [
      'Inexpensive and fun creative activity.',
      'Endless pattern variations.',
      'High commercial appeal for casual wear and fashion.'
    ],
    disadvantages: [
      'Prone to dye bleeding if ties are loose.',
      'Messy process requiring outdoor or protected workspaces.'
    ],
    table: {
      title: 'Tie-Dye Patterns and Folding Methods',
      headers: ['Tie-Dye Pattern', 'Folding / Manipulation Method', 'Visual Outcome'],
      rows: [
        ['Spiral / Swirl', 'Pinch center, twist flat into disc, bind with 3 intersecting strings', 'Multi-color radiating spiral pinwheel'],
        ['Bullseye', 'Pinch small fabric peaks, bind tightly with string at intervals', 'Concentric target rings'],
        ['Stripes / Pleats', 'Accordion fold fabric back and forth, bind at intervals', 'Parallel geometric color stripes'],
        ['Crumple', 'Crush fabric randomly into tight ball, bind loosely', 'Organic cloud-like textured tie-dye']
      ]
    },
    diagram: {
      title: 'Spiral Tie-Dye Folding Steps',
      ascii:
        '   [Flat Fabric] ──► Pinch Center ──► Twist into Flat Disc ──► Bind with 3 Strings (6 wedges)',
      description: 'Step-by-step folding method for classic spiral tie-dye.'
    },
    workedExamples: [
      {
        problem: 'If a spiral tie-dye pattern uses 3 intersecting rubber bands across a circular disc, into how many distinct triangular wedges is the fabric divided for multi-color application?',
        steps: [
          '3 intersecting rubber bands pass through the center point.',
          'Each band creates 2 dividing lines, dividing the circle into 2 × 3 = 6 wedges.',
          'Therefore, 6 distinct color sections are created.'
        ],
        answer: '6 triangular wedge sections.'
      }
    ],
    keyPoints: [
      'Tie-dye patterns depend on precise folding, pleating, twisting, and binding.',
      'Tying bindings tightly ensures sharp, clean resist lines.',
      'Pre-soaking cotton in soda ash ensures permanent reactive dye fixation.'
    ],
    topicSummary: 'Comprehensive guide to tie-dye folding techniques, spirals, bullseyes, pleating, and binding methods.',
    practiceQuestions: [
      {
        question: 'How is a classic spiral tie-dye pattern created?',
        options: ['By folding fabric into accordion squares', 'By pinching the center of the fabric and twisting it flat into a disc', 'By crumpling fabric into a ball', 'By soaking fabric in oil'],
        answer: 'By pinching the center of the fabric and twisting it flat into a disc',
        explanation: 'Pinched center twisting creates the iconic radiating spiral pinwheel.'
      },
      {
        question: 'What determines how sharp and distinct resist lines appear in tie-dye?',
        options: ['The color of the string', 'How tightly the bindings (strings or rubber bands) are tied', 'The water temperature', 'The brand of laundry detergent'],
        answer: 'How tightly the bindings (strings or rubber bands) are tied',
        explanation: 'Tight bindings compress fabric firmly, preventing dye from seeping underneath.'
      },
      {
        question: 'What pattern is produced by pinching small peaks of fabric and binding them tightly down their stems at intervals?',
        options: ['Spiral', 'Bullseye (concentric rings)', 'Plain stripes', 'Polka dots'],
        answer: 'Bullseye (concentric rings)',
        explanation: 'Binding bound stems at intervals creates concentric rings (bullseye).'
      },
      {
        question: 'Accordion pleating fabric back and forth before binding produces which pattern?',
        options: ['A random cloud', 'Parallel geometric stripes', 'A radiating spiral', 'A starburst'],
        answer: 'Parallel geometric stripes',
        explanation: 'Pleating fabric in folds creates parallel stripe patterns when dyed.'
      },
      {
        question: 'Why is pre-soaking cotton fabric in soda ash solution important for reactive tie-dye?',
        options: ['To soften the fabric', 'To create the alkaline environment required for permanent covalent dye bonding', 'To bleach the fabric white', 'To make it smell nice'],
        answer: 'To create the alkaline environment required for permanent covalent dye bonding',
        explanation: 'Soda ash (alkali) fixes reactive dyes permanently to cotton.'
      },
      {
        question: 'What is the "crumple" tie-dye technique characterized by?',
        options: ['Precise geometric folding', 'Random crushing of fabric into a tight ball for organic texture', 'Stitching with needles', 'Ironing flat'],
        answer: 'Random crushing of fabric into a tight ball for organic texture',
        explanation: 'Crumpling creates organic, mottled cloud-like tie-dye textures.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'First Term',
    order: 5,
    title: 'Batik and Wax Resist Techniques (Adire Eleko)',
    summary: 'Properties of batik wax (beeswax and paraffin), tjanting tools, stamps, wax melting pots, and cracking effects.',
    readMinutes: 14,
    definitions: [
      { term: 'Batik', meaning: 'A wax-resist dyeing method applied to cloth, traditionally practiced in Indonesia and West Africa (Adire Eleko).' },
      { term: 'Tjanting', meaning: 'A traditional pen-like tool with a tiny spout used to draw fine lines of molten wax.' },
      { term: 'Paraffin Wax', meaning: 'A brittle petroleum wax that cracks easily when bent, allowing dye to seep through in spiderweb lines.' },
      { term: 'Beeswax', meaning: 'A flexible natural wax that resists cracking and adheres strongly to fabric.' },
      { term: 'De-waxing', meaning: 'The final process of boiling fabric in water with detergent to melt and remove all resist wax.' }
    ],
    notes: [
      'Batik relies on wax as a resist barrier; wherever wax adheres, dye cannot penetrate.',
      'A blend of 30% beeswax and 70% paraffin wax offers ideal flexibility and cracking.'
    ],
    sections: [
      {
        heading: 'Batik Tools and Wax Formulation',
        paragraphs: [
          'Batik uses a mixture of beeswax (flexible) and paraffin wax (brittle and cracking). Tools include tjanting pens for fine lines, metal stamps (chap), foam brushes, and electric wax melting pots.',
          'Molten wax is applied to dry fabric. When immersed in dye, waxed areas resist color.'
        ]
      },
      {
        heading: 'Cracking and De-waxing Techniques',
        paragraphs: [
          'Cracking occurs when paraffin wax is crumpled gently before dyeing, allowing dye to seep through cracks into fine spiderweb vein patterns. After dyeing, wax is removed by boiling the fabric in water with washing soda or detergent and skimming floating wax off the surface.'
        ]
      }
    ],
    typesList: [
      { name: 'Tjanting Drawn Batik', description: 'Freehand fine-line drawing using a spouted tjanting pen.'},
      { name: 'Stamped Batik (Chap)', description: 'Using metal blocks dipped in molten wax to stamp repeating patterns.' },
      { name: 'Brush Painted Batik', description: 'Painting molten wax onto fabric using hog-bristle brushes.' }
    ],
    characteristics: [
      'Fine characteristic crackle lines where dye seeps through brittle wax.',
      'Crisp, intricate motifs protected by wax resist.',
      'Requires heated wax pots and ventilation.'
    ],
    advantages: [
      'Produces highly sophisticated, intricate artistic textile patterns.',
      'Crackle effect adds unique organic beauty.',
      'High commercial value in African and global fashion.'
    ],
    disadvantages: [
      'Working with hot molten wax carries burn risks.',
      'De-waxing requires boiling water and proper wax disposal.'
    ],
    table: {
      title: 'Comparison of Beeswax vs. Paraffin Wax in Batik',
      headers: ['Wax Type', 'Flexibility', 'Cracking Tendency', 'Purpose in Mixture'],
      rows: [
        ['Beeswax', 'Flexible and sticky', 'Resists cracking', 'Provides adhesion and prevents wax from flaking off too early'],
        ['Paraffin Wax', 'Brittle and hard', 'Cracks easily when bent', 'Creates characteristic fine spiderweb crackle lines in dye']
      ]
    },
    diagram: {
      title: 'Tjanting Pen Tool Anatomy',
      ascii:
        '   [Wooden Handle] ──► [Copper Reservoir Bowl (Holds Molten Wax)] ──► [Tiny Spout Tip]',
      description: 'Anatomy of a traditional tjanting pen for drawing wax lines.'
    },
    workedExamples: [
      {
        problem: 'If a batik wax mixture requires 30% beeswax and 70% paraffin wax, calculate the weight of beeswax needed for a total 1 kilogram (1000g) wax batch.',
        steps: [
          'Identify percentage: 30% beeswax.',
          'Multiply total weight by percentage: 1000g × 0.30.',
          'Calculate: 300g beeswax (and 700g paraffin).'
        ],
        answer: '300 grams of beeswax.'
      }
    ],
    keyPoints: [
      'Batik uses wax as a resist barrier against dye absorption.',
      'A blend of beeswax and paraffin wax balances flexibility and crackle effects.',
      'De-waxing requires boiling fabric in water with detergent to melt and remove wax.'
    ],
    topicSummary: 'Comprehensive guide to batik wax-resist techniques, tjanting tools, wax formulations, and de-waxing.',
    practiceQuestions: [
      {
        question: 'What is the function of molten wax in batik textile production?',
        options: ['To dye the fabric black', 'To act as a resist barrier blocking dye absorption in covered areas', 'To make fabric stretchy', 'To bleach fabric white'],
        answer: 'To act as a resist barrier blocking dye absorption in covered areas',
        explanation: 'Wax protects covered areas from absorbing dye during immersion.'
      },
      {
        question: 'What is a "tjanting" pen used for?',
        options: ['Sewing cloth together', 'Drawing fine freehand lines of molten wax onto fabric', 'Weaving cotton threads', 'Ironing wrinkles'],
        answer: 'Drawing fine freehand lines of molten wax onto fabric',
        explanation: 'A tjanting has a tiny spouted bowl holding molten wax for fine drawing.'
      },
      {
        question: 'What creates the characteristic fine spiderweb "crackle" lines in batik?',
        options: ['Using pure flexible beeswax', 'Cracking brittle paraffin wax before dyeing so dye seeps through', 'Tied string bindings', 'Bleaching the cloth'],
        answer: 'Cracking brittle paraffin wax before dyeing so dye seeps through',
        explanation: 'Cracking paraffin wax allows dye to enter fine hairline cracks.'
      },
      {
        question: 'Why is a blend of beeswax and paraffin wax recommended?',
        options: ['Beeswax is too cheap', 'Beeswax provides flexibility and adhesion, while paraffin provides crisp crackling', 'Paraffin prevents melting', 'They smell like flowers'],
        answer: 'Beeswax provides flexibility and adhesion, while paraffin provides crisp crackling',
        explanation: 'Blending both waxes balances adhesion and crackling properties.'
      },
      {
        question: 'How is wax removed from fabric at the end of the batik process (de-waxing)?',
        options: ['Washing in cold water only', 'Boiling the fabric in water with detergent/washing soda', 'Scraping with a razor blade', 'Leaving it in the sun'],
        answer: 'Boiling the fabric in water with detergent/washing soda',
        explanation: 'Boiling melts the wax, floating it off into the water where detergent emulsifies it.'
      },
      {
        question: 'What safety precaution is vital when working with molten batik wax?',
        options: ['Wear winter gloves', 'Avoid burns from hot wax heated on stoves', 'Work underwater', 'Wear sunglasses'],
        answer: 'Avoid burns from hot wax heated on stoves',
        explanation: 'Molten wax is extremely hot and can cause severe skin burns.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'First Term',
    order: 6,
    title: 'Stitch Resist and Fold-Resist Techniques (Adire Oniko / Aladamo)',
    summary: 'Stitch-resist sewing, gathering, clamping (itajime), folding and binding blocks, and creating geometric patterns.',
    readMinutes: 12,
    definitions: [
      { term: 'Stitch Resist', meaning: 'Sewing tight running stitches through fabric, pulling threads tight to gather and resist dye.' },
      { term: 'Itajime', meaning: 'A Japanese folding and clamp-resist technique placing wood or acrylic blocks on folded fabric.' },
      { term: 'Gathering', meaning: 'Pulling stitched threads tightly to pleat fabric into compressed ridges.' },
      { term: 'Clamping', meaning: 'Using C-clamps or wooden blocks to compress folded fabric tightly against dye penetration.' },
      { term: 'Shibori', meaning: 'Japanese manual resist-dyeing techniques including stitching, folding, twisting, and binding.' }
    ],
    notes: [
      'Stitch resist yields precise, delicate linear patterns and organic dotted lines when pulled.',
      'Clamping folded fabric between wooden shapes creates striking geometric block patterns.'
    ],
    sections: [
      {
        heading: 'Stitch-Resist (Adire Oniko) Method',
        paragraphs: [
          'Stitch-resist involves sewing firm running stitches through fabric using strong synthetic thread. When the thread is pulled extremely tight, the fabric gathers into compressed pleats. Dye cannot penetrate the tightly compressed folds inside the stitches.',
          'Removing threads reveals delicate white lines and dotted patterns.'
        ]
      },
      {
        heading: 'Fold and Clamp Resist (Itajime Shibori)',
        paragraphs: [
          'Itajime folding involves folding fabric neatly into squares or triangles, then sandwiching the folded package tightly between two identical wooden or acrylic shapes secured with C-clamps or rubber bands. Un-clamped edges take dye; clamped areas stay white.'
        ]
      }
    ],
    typesList: [
      { name: 'Running Stitch Resist', description: 'Simple straight or curved stitched lines pulled tight.' },
      { name: 'Itajime Clamping', description: 'Folding fabric into squares/triangles clamped between wooden blocks.' },
      { name: 'Pole Wrapping (Arashi)', description: 'Wrapping fabric tightly around a PVC pipe and scrunching.' }
    ],
    characteristics: [
      'Precise linear and geometric resist patterns.',
      'Organic dotted lines created by needle stitches.',
      'Controlled architectural folds.'
    ],
    advantages: [
      'Creates sophisticated graphic patterns without wax or messy paste.',
      'High repeatability and precision.',
      'Wonderful texture upon thread removal.'
    ],
    disadvantages: [
      'Stitching by hand through heavy layers of fabric is labor-intensive and tiring on fingers.',
      'Requires strong industrial thread.'
    ],
    table: {
      title: 'Resist Methods Comparison',
      headers: ['Method', 'Tool Used', 'Visual Outcome'],
      rows: [
        ['Stitch Resist (Oniko)', 'Needle and strong synthetic thread', 'Fine dotted lines and organic organic curves'],
        ['Itajime Clamping', 'Wooden blocks and C-clamps', 'Symmetrical geometric grids and squares'],
        ['Pole Wrapping (Arashi)', 'PVC pipe and string', 'Diagonal striped wave patterns']
      ]
    },
    diagram: {
      title: 'Itajime Folding and Clamping Setup',
      ascii:
        '   [Folded Fabric Triangle] ── sandwiched between ──► [Wood Blocks] ── secured by ──► [C-Clamp]',
      description: 'Setup for Itajime fold-and-clamp resist dyeing.'
    },
    workedExamples: [
      {
        problem: 'If a piece of fabric is folded into 8 equal accordion layers before being clamped between two square wood blocks, how many identical square pattern blocks will appear when dyed and unfolded?',
        steps: [
          'Fabric is folded into 8 layers.',
          'Each layer is clamped identically by the wood block.',
          'Therefore, 8 identical pattern squares will appear across the cloth.'
        ],
        answer: '8 identical pattern blocks.'
      }
    ],
    keyPoints: [
      'Stitch resist uses tight needle stitches pulled into compressed gathers.',
      'Itajime clamping sandwiches folded fabric between wooden blocks using clamps.',
      'Strong synthetic threads and tight bindings prevent dye seepage.'
    ],
    topicSummary: 'Comprehensive guide to stitch-resist sewing, gathering, Itajime clamping, and geometric folding.',
    practiceQuestions: [
      {
        question: 'How is stitch-resist dyeing (Adire Oniko) executed?',
        options: ['By painting with wax', 'By sewing running stitches through fabric and pulling threads tight to gather folds', 'By dipping cloth in bleach', 'By ironing fabric flat'],
        answer: 'By sewing running stitches through fabric and pulling threads tight to gather folds',
        explanation: 'Stitching and pulling threads tight compresses fabric into resist gathers.'
      },
      {
        question: 'What is "Itajime Shibori"?',
        options: ['A Japanese folding and clamp-resist technique using wood blocks', 'A type of sewing needle', 'A chemical bleaching agent', 'A silk weaving loom'],
        answer: 'A Japanese folding and clamp-resist technique using wood blocks',
        explanation: 'Itajime sandwiches folded fabric between wooden blocks and clamps.'
      },
      {
        question: 'Why must threads used for stitch-resist be pulled extremely tight?',
        options: ['To make the thread break', 'To compress fabric folds firmly so dye cannot penetrate inside', 'To make the fabric heavier', 'To add color to the thread'],
        answer: 'To compress fabric folds firmly so dye cannot penetrate inside',
        explanation: 'Tight gathering blocks dye from entering compressed folds.'
      },
      {
        question: 'What pattern is typically produced by Itajime square folding and wood block clamping?',
        options: ['A radiating spiral', 'Symmetrical geometric square grids', 'Random organic splatters', 'A portrait silhouette'],
        answer: 'Symmetrical geometric square grids',
        explanation: 'Square folding and clamping creates repeating geometric grid patterns.'
      },
      {
        question: 'What is pole-wrapping (Arashi shibori) characterized by?',
        options: ['Wrapping fabric around a pole or pipe and scrunching it tightly', 'Stitching flowers with embroidery', 'Printing with metal stamps', 'Boiling wax'],
        answer: 'Wrapping fabric around a pole or pipe and scrunching it tightly',
        explanation: 'Arashi wrapping creates diagonal wave patterns resembling rain.'
      },
      {
        question: 'What type of thread is best suited for hand-stitching in stitch-resist dyeing?',
        options: ['Weak cotton sewing thread that snaps easily', 'Strong synthetic nylon or waxed polyester thread', 'Elastic rubber bands', 'Copper wire'],
        answer: 'Strong synthetic nylon or waxed polyester thread',
        explanation: 'Strong synthetic threads withstand heavy pulling tension without snapping.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'First Term',
    order: 7,
    title: 'Color Mixing, Matching and Dye Bath Formulation',
    summary: 'Primary, secondary, and tertiary colors, color wheel, shade tinting, measuring formulas, and color consistency.',
    readMinutes: 14,
    definitions: [
      { term: 'Primary Colors', meaning: 'Colors that cannot be created by mixing other colors (Red, Yellow, Blue in traditional color theory).' },
      { term: 'Secondary Colors', meaning: 'Colors formed by mixing two primary colors (Orange, Green, Purple).' },
      { term: 'Color Gamut', meaning: 'The entire range of colors that can be achieved or displayed.' },
      { term: 'Shade', meaning: 'A color darker than the base hue, created by adding black.' },
      { term: 'Tint', meaning: 'A color lighter than the base hue, created by adding white or diluting dye concentration.' }
    ],
    notes: [
      'Accurate weighing on digital scales is vital for reproducing exact dye bath shades.',
      'Always perform small test swatches before dyeing large yards of fabric.'
    ],
    sections: [
      {
        heading: 'Color Theory in Textile Dyeing',
        paragraphs: [
          'Understanding color theory is essential for mixing custom dye shades. Red, yellow, and blue are primary colors. Mixing yellow and blue yields green; red and yellow yields orange; blue and red yields purple.',
          'Complementary colors (opposite on the color wheel) neutralize each other when mixed.'
        ]
      },
      {
        heading: 'Formulating Dye Baths and Accuracy',
        paragraphs: [
          'Dye baths must be formulated using precise measurements (grams of dye per kilogram of fabric, grams of salt, and soda ash per liter of water). Digital scales and graduated measuring cylinders ensure professional consistency.'
        ]
      }
    ],
    typesList: [
      { name: 'Primary Colors', description: 'Red, Yellow, Blue.' },
      { name: 'Secondary Colors', description: 'Orange, Green, Purple.' },
      { name: 'Tertiary Colors', description: 'Blue-green, red-orange, yellow-green.' }
    ],
    characteristics: [
      'Systematic color matching and formula record-keeping.',
      'Exact weighing using digital gram scales.',
      'Predictable color mixing outcomes.'
    ],
    advantages: [
      'Empowers creation of custom bespoke designer colors.',
      'Ensures repeat consistency for bulk fabric production.',
      'Eliminates guesswork.'
    ],
    disadvantages: [
      'Wet fabric looks darker than dry fabric, leading to estimation errors if swatches are not dried first.',
      'Inaccurate weighing ruins entire dye batches.'
    ],
    table: {
      title: 'Color Mixing Guide',
      headers: ['Base Primary Mix', 'Resulting Secondary Color'],
      rows: [
        ['Red + Yellow', 'Orange'],
        ['Yellow + Blue', 'Green'],
        ['Blue + Red', 'Purple / Violet'],
        ['Red + Yellow + Blue', 'Brown / Neutral Dark']
      ]
    },
    diagram: {
      title: 'Traditional Color Wheel Relationships',
      ascii:
        '         [Yellow]\n' +
        '      /     |     \\\n' +
        ' [Orange]   |   [Green]\n' +
        '      \\     |     /\n' +
        '      [Red] ── [Purple] ── [Blue]',
      description: 'Color wheel relationships between primary, secondary, and tertiary colors.'
    },
    workedExamples: [
      {
        problem: 'If a dye recipe requires 2% depth of shade (OWG - On Weight of Goods), calculate how many grams of dye are needed to dye 400 grams of dry cotton fabric.',
        steps: [
          'Identify formula: Dye Weight = (Fabric Weight in grams × Percentage) / 100.',
          'Fabric Weight = 400g, Percentage = 2%.',
          'Calculate: (400 × 2) / 100 = 8 grams of dye.'
        ],
        answer: '8 grams of dye.'
      }
    ],
    keyPoints: [
      'Primary colors (Red, Yellow, Blue) mix to create secondary and tertiary colors.',
      'Always use digital gram scales for accurate dye bath formulation.',
      'Wet fabric appears darker than dry fabric; always dry swatches before checking color matches.'
    ],
    topicSummary: 'Comprehensive study of color theory, color wheel mixing, dye bath formulation, and digital scale measurements.',
    practiceQuestions: [
      {
        question: 'Which of the following are traditional primary colors in color theory?',
        options: ['Red, Yellow, Blue', 'Orange, Green, Purple', 'Black, White, Grey', 'Pink, Brown, Gold'],
        answer: 'Red, Yellow, Blue',
        explanation: 'Red, yellow, and blue are primary colors from which other colors are mixed.'
      },
      {
        question: 'Mixing yellow and blue dye yields which secondary color?',
        options: ['Orange', 'Purple', 'Green', 'Brown'],
        answer: 'Green',
        explanation: 'Yellow mixed with blue produces green.'
      },
      {
        question: 'What does OWG (On Weight of Goods) mean in dye formulation calculations?',
        options: ['Only Water Guaranteed', 'Percentage of dye weight calculated relative to the dry weight of the fabric', 'Overweight Goods shipping fee', 'Old Wool Garment'],
        answer: 'Percentage of dye weight calculated relative to the dry weight of the fabric',
        explanation: 'OWG calculates chemical quantities as a percentage of dry fabric weight.'
      },
      {
        question: 'Why should dye swatches be dried before evaluating color accuracy?',
        options: ['Wet fabric looks darker than dry fabric', 'Wet fabric is too heavy', 'Drying makes fabric shrink', 'Dry swatches smell better'],
        answer: 'Wet fabric looks darker than dry fabric',
        explanation: 'Wet fibers reflect light differently; dry swatches reveal true dry color.'
      },
      {
        question: 'What is a "tint" created by?',
        options: ['Adding black to a hue', 'Adding white or diluting a hue to make it lighter', 'Burning the fabric', 'Adding salt'],
        answer: 'Adding white or diluting a hue to make it lighter',
        explanation: 'Tints are lighter variations of a base hue.'
      },
      {
        question: 'What tool is mandatory for accurate professional dye bath formulation?',
        options: ['A kitchen spoon', 'A precision digital gram scale', 'A ruler', 'A thermometer only'],
        answer: 'A precision digital gram scale',
        explanation: 'Digital gram scales ensure precise, repeatable dye weighings.'
      }
    ]
  },
  {
    id: 'sss-dyeing-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-dyeing',
    term: 'First Term',
    order: 8,
    title: 'Post-Dyeing Treatments: Washing, Fixing and Quality Control',
    summary: 'Rinsing protocols, soaping off unbonded dye, fixing agents, color fastness testing, and ironing/finishing.',
    readMinutes: 14,
    definitions: [
      { term: 'Soaping Off', meaning: 'Washing dyed fabric in hot water with detergent to remove unbonded surplus surface dye.' },
      { term: 'Color Fastness', meaning: 'The resistance of dyed textile color to fading or bleeding when washed, exposed to light, or rubbed.' },
      { term: 'Fixing Agent', meaning: 'Chemical treatments applied after dyeing to enhance washfastness and prevent bleeding.' },
      { term: 'Crocking', meaning: 'The transfer of dye from a colored fabric onto another surface by rubbing.' },
      { term: 'Finishing', meaning: 'Final processes including starching, pressing, and folding ready for market.' }
    ],
    notes: [
      'Proper post-dyeing washing is critical; failure to soap off unbonded dye causes bleeding during customer laundering.',
      'Color fastness testing ensures commercial quality standards.'
    ],
    sections: [
      {
        heading: 'Washing and Soap-Off Procedures',
        paragraphs: [
          'After dye batching and chemical fixation, fabric must undergo rigorous rinsing: first in cold water to remove loose dye, followed by hot soaping with detergent near boiling temperature to wash away unbonded reactive dye molecules.',
          'Clear rinse water confirms complete removal of surplus dye.'
        ]
      },
      {
        heading: 'Color Fastness Testing and Finishing',
        paragraphs: [
          'Color fastness tests check resistance to washing (laundry fastness), light (sunlight fading), and rubbing (crocking). Finished fabrics are ironed smoothly, folded neatly, and packaged for commercial retail sale.'
        ]
      }
    ],
    typesList: [
      { name: 'Wash Fastness', description: 'Resistance to color bleeding during domestic washing.' },
      { name: 'Light Fastness', description: 'Resistance to fading under ultraviolet sunlight exposure.' },
      { name: 'Crock Fastness', description: 'Resistance to rubbing off onto other garments.' }
    ],
    characteristics: [
      'Rigorous quality control inspection before packaging.',
      'Clean rinse water free of residual loose dye.',
      'Professional pressed and folded presentation.'
    ],
    advantages: [
      'Guarantees customer satisfaction and prevents embarrassing color bleeding.',
      'Builds brand reputation for professional textile quality.',
      'Ensures long-lasting garment vibrancy.'
    ],
    disadvantages: [
      'Skipping soap-off steps ruins otherwise beautiful dye jobs.',
      'Requires hot water and energy.'
    ],
    table: {
      title: 'Post-Dyeing Processing Steps',
      headers: ['Processing Step', 'Action / Water Temperature', 'Purpose'],
      rows: [
        ['Initial Cold Rinse', 'Cold running tap water', 'Removes bulk unreacted dye liquor and surface chemicals'],
        ['Hot Soap-Off', 'Near boiling water + detergent', 'Strips away unbonded dye molecules to prevent future bleeding'],
        ['Final Rinse & Softening', 'Warm to cold water + optional softener', 'Ensures clean fabric pH and pleasant hand-feel'],
        ['Pressing & Finishing', 'Hot iron / steam press', 'Smooths creases and prepares fabric for retail presentation']
      ]
    },
    diagram: {
      title: 'Soap-Off Process Flow',
      ascii:
        '   [Dyed Fabric] ──► [Cold Rinse] ──► [Hot Soap-Off (Boiling + Detergent)] ──► [Clear Rinse]',
      description: 'Sequential post-dyeing washing and soap-off protocol.'
    },
    workedExamples: [
      {
        problem: 'If dyed fabric bleeds color into wash water during the first home laundry test, which critical post-dyeing step was likely rushed or omitted?',
        steps: [
          'Color bleeding in laundry indicates unbonded surplus dye remaining on fibers.',
          'Unbonded dye is removed during the hot soap-off washing phase.',
          'Therefore, hot soap-off was rushed or omitted.'
        ],
        answer: 'Hot soap-off washing step.'
      }
    ],
    keyPoints: [
      'Hot soap-off washing removes unbonded surplus dye to prevent future bleeding.',
      'Color fastness tests evaluate wash, light, and crock resistance.',
      'Professional pressing and finishing prepare textiles for commercial market display.'
    ],
    topicSummary: 'Comprehensive study of post-dyeing washing protocols, soap-off procedures, color fastness, and finishing.',
    practiceQuestions: [
      {
        question: 'What is the purpose of the "soap-off" washing step after dyeing?',
        options: ['To add extra perfume', 'To strip away unbonded surplus dye molecules and prevent future color bleeding', 'To shrink the fabric size', 'To bleach the cloth white'],
        answer: 'To strip away unbonded surplus dye molecules and prevent future color bleeding',
        explanation: 'Soap-off removes loose dye that would otherwise bleed during customer laundering.'
      },
      {
        question: 'What does "crocking" refer to in textile quality control?',
        options: ['Making ceramic pottery pots', 'The transfer of dye from a colored fabric onto another surface by rubbing', 'Shrinking wool in hot water', 'Weaving cloth on a loom'],
        answer: 'The transfer of dye from a colored fabric onto another surface by rubbing',
        explanation: 'Crocking measures how much color rubs off onto other garments.'
      },
      {
        question: 'What water temperature is recommended during the crucial soap-off phase for reactive dyed cotton?',
        options: ['Freezing cold water', 'Hot to near-boiling water with detergent', 'Lukewarm water only', 'No water required'],
        answer: 'Hot to near-boiling water with detergent',
        explanation: 'Hot water helps release unbonded dye molecules trapped in fiber pores.'
      },
      {
        question: 'What does "color fastness" measure?',
        options: ['How fast the dyer can work', 'The resistance of textile color to fading or bleeding when washed or exposed to light', 'How fast fabric dries in the sun', 'The speed of the sewing machine'],
        answer: 'The resistance of textile color to fading or bleeding when washed or exposed to light',
        explanation: 'Color fastness evaluates durability against washing, light, and rubbing.'
      },
      {
        question: 'What indicates that post-dyeing rinsing is complete and successful?',
        options: ['Water remains dark blue forever', 'Rinse water runs completely clear', 'Fabric turns pure white', 'Fabric becomes stiff like plastic'],
        answer: 'Rinse water runs completely clear',
        explanation: 'Clear rinse water confirms all surplus loose dye has been washed away.'
      },
      {
        question: 'What is the final step before packaging dyed fabric for retail sale?',
        options: ['Leaving it soaking in mud', 'Smooth pressing, ironing, and neat folding', 'Cutting it into tiny scraps', 'Freezing it solid'],
        answer: 'Smooth pressing, ironing, and neat folding',
        explanation: 'Pressing and folding ensure professional retail presentation.'
      }
    ]
  }
];
