import type {LessonTopic} from '../../types';

export const BIO_SS1_T3A_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-bio-7',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'biology',
    order: 17,
    title: 'Tissues, Supporting Systems & Skeletons',
    summary:
      'Types of skeletons (hydrostatic, exoskeleton, endoskeleton), mammalian vertebral column, bones/cartilage/tendons/ligaments, and supporting plant tissues (xylem, collenchyma, sclerenchyma).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Without a strong supporting framework, humans would collapse into a soft puddle on the ground, insects could not resist drying air, and towering iroko trees would snap flat under the first tropical storm! Animals achieve support with three distinct skeleton types, while plants rely on turgid cells and tough woody strengthening tissues.',
    definitions: [
      {term: 'Skeleton', meaning: 'The rigid or fluid-filled internal or external framework giving shape, protection, anchorage for muscles, and movement support to an animal.'},
      {term: 'Hydrostatic Skeleton', meaning: 'A fluid-filled body cavity kept under pressure by surrounding muscles (e.g., earthworm, Hydra, roundworm).'},
      {term: 'Exoskeleton', meaning: 'A hard protective outer covering made of chitin (insects, crabs) or calcium shell (snails) lying outside the body muscles.'},
      {term: 'Endoskeleton', meaning: 'An internal supporting framework of living bone and cartilage located inside the body (fish, frogs, reptiles, birds, mammals).'},
      {term: 'Tendon vs Ligament', meaning: 'A tendon joins MUSCLE to BONE (non-elastic, strong); a ligament joins BONE to BONE across a joint (slightly elastic to stop dislocation).'},
      {term: 'Turgidity (Plant Support)', meaning: 'Internal hydrostatic pressure created when water fills plant cell vacuoles, holding soft green herbaceous stems upright.'},
      {term: 'Moulting (Ecdysis)', meaning: 'Periodic shedding of an insect’s rigid outer chitin exoskeleton so its soft body can expand and grow larger.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'The Mammalian Skeleton: Axial vs Appendicular',
        paragraphs: ['The adult human skeleton contains 206 living bones grouped cleanly into two main divisions:'],
        bullets: [
          'Axial Skeleton (Central Core): Skull (protects brain), Vertebral Column (33 bones: 7 Cervical, 12 Thoracic, 5 Lumbar, 5 Sacral, 4 Coccyx), Ribs & Sternum (protect heart and lungs).',
          'Appendicular Skeleton (Limbs & Girdles): Pectoral girdle (clavicle + scapula) + Arms (humerus, radius, ulna, carpals, metacarpals, phalanges); Pelvic girdle + Legs (femur, tibia, fibula, tarsals, metatarsals, phalanges).',
          'Joints: Fixed/immovable (skull sutures), Slightly movable (vertebrae discs), Freely movable Synovial joints—Ball-and-socket (shoulder/hip, all directions) vs Hinge (elbow/knee, one plane like a door!).',
        ],
      },
      {
        heading: 'Supporting Tissues in Flowering Plants',
        paragraphs: ['Plants stay upright without bones using specialized strengthening tissues:'],
        bullets: [
          'Parenchyma: Thin-walled living packing cells storing food and giving support when TURGID.',
          'Collenchyma: Living cells with extra thick cellulose at their CORNERS—flexible support in young growing stems and leaf petioles.',
          'Sclerenchyma: Dead thick-walled cells reinforced with hard LIGNIN (fibres and stone cells)—rigid tensile strength.',
          'Xylem (Wood): Dead hollow lignified tubes carrying water upward AND providing massive tree-trunk support!',
        ],
      },
    ],
    typesList: [
      {name: 'Hydrostatic Skeleton', description: 'Internal fluid pressure ringed by muscles.', example: 'Earthworm, sea anemone, caterpillar.'},
      {name: 'Exoskeleton', description: 'Tough non-living outer armour of chitin or calcium.', example: 'Grasshopper, crab, spider, snail.'},
      {name: 'Endoskeleton', description: 'Living internal bones & cartilage growing with the animal.', example: 'Humans, goats, tilapia, birds.'},
      {name: 'Plant Lignified Tissues', description: 'Hard dead cells coated in waterproof lignin.', example: 'Xylem vessels & sclerenchyma fibres.'},
    ],
    characteristics: [
      'Bones are living tissue containing bone marrow (makes red and white blood cells!) and calcium/phosphorus.',
      'Cartilage acts as a smooth shock-absorbing cushion at joint ends preventing painful bone-on-bone grinding.',
      'Collenchyma is LIVING with cellulose thickening; Sclerenchyma & Xylem are DEAD with lignin thickening.',
    ],
    advantages: [
      'Endoskeletons grow continuously alongside the animal without risky shedding (moulting).',
      'Exoskeletons protect insects against drying out (desiccation) and predators.',
      'Lignified xylem lets giant African rainforest trees climb 40+ metres toward sunlight.',
    ],
    disadvantages: [
      'Exoskeletons restrict growth, forcing arthropods to moult while soft and vulnerable to predators.',
      'Hydrostatic skeletons offer poor protection against crushing or sharp wounds.',
      'Endoskeletons sit inside, leaving soft skin/organs more exposed than armoured crabs.',
    ],
    table: {
      title: 'Plant Supporting Tissues Compared',
      headers: ['Tissue', 'Living or Dead?', 'Thickening Material', 'Location & Role'],
      rows: [
        ['Parenchyma', 'Living', 'Thin cellulose', 'Pith/cortex; support via turgidity & storage'],
        ['Collenchyma', 'Living', 'Extra cellulose at corners', 'Young herbaceous stems; flexible bending'],
        ['Sclerenchyma', 'Dead', 'Hard lignin walls', 'Nut shells, stem fibres; rigid strength'],
        ['Xylem Vessels', 'Dead', 'Lignin rings/spirals', 'Vascular bundles; water transport & wood support'],
      ],
    },
    diagram: {
      title: 'Mammalian Hinge Joint (Elbow) & Synovial Cushion',
      ascii:
        '      [ Humerus ]  (Upper arm bone)\n' +
        '      ===Cartilage===\n' +
        '   ( Synovial Fluid )  <-- enclosed by Ligaments (Bone-to-Bone)\n' +
        '      ===Cartilage===\n' +
        '     [ Radius / Ulna ] <--- Tendon joins Biceps Muscle to Bone',
      description: 'Cartilage cushions impact, synovial fluid oils frictionless motion, ligaments stop dislocation, and tendons pull bones when muscles contract.',
    },
    workedExamples: [
      {
        problem: 'Match each joint/structure to its exact role: (a) Shoulder joint, (b) Knee joint, (c) Tendon, (d) Ligament.',
        steps: [
          'Shoulder rotates 360° in all planes -> Ball-and-socket.',
          'Knee bends backward/forward in one plane -> Hinge.',
          'Tendon links muscle to bone; Ligament links bone to bone.',
        ],
        answer: '(a) Ball-and-socket joint; (b) Hinge joint; (c) Attaches muscle to bone; (d) Attaches bone to bone.',
      },
    ],
    keyPoints: [
      'Vertebral order: Cervical (7) → Thoracic (12) → Lumbar (5) → Sacral (5) → Coccyx (4).',
      'Tendon = Muscle to Bone; Ligament = Bone to Bone.',
      'Collenchyma = living (cellulose corners); Sclerenchyma & Xylem = dead (lignin).',
      'Arthropods must moult (ecdysis) periodically because rigid chitin exoskeletons cannot stretch.',
    ],
    topicSummary:
      'Support systems allow life to resist gravity and move cleanly—hydrostatic fluid in earthworms, chitin exoskeletons in insects, living bony endoskeletons in vertebrates, and turgid/lignified tissues (parenchyma, collenchyma, sclerenchyma, xylem) in flowering plants.',
    practiceQuestions: [
      {question: 'Name the three types of animal skeletons with two examples of each.', answer: 'Hydrostatic (earthworm, caterpillar), Exoskeleton (grasshopper, crab), Endoskeleton (human, fish/bird).'},
      {question: 'Distinguish clearly between a tendon and a ligament.', answer: 'Tendon connects muscle to bone (inelastic); ligament connects bone to bone across a joint (slightly elastic).'},
      {question: 'State two advantages of an endoskeleton over an exoskeleton.', answer: 'Grows continuously with the animal (no vulnerable moulting needed) and allows larger body sizes.'},
      {question: 'Differentiate between collenchyma and sclerenchyma in plants.', answer: 'Collenchyma is living with thickened cellulose corners providing flexible support; sclerenchyma is dead with thick lignin providing rigid strength.'},
      {question: 'Give one example each of a ball-and-socket joint and a hinge joint in humans.', answer: 'Ball-and-socket: hip or shoulder. Hinge: elbow or knee.'},
    ],
  },
  {
    id: 'ss1-bio-8',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'biology',
    order: 18,
    title: 'Digestive System & Enzymes',
    summary:
      'Mammalian alimentary canal step by step (mouth, stomach, duodenum, ileum, colon), digestive enzymes & exact pH, bile emulsification, villi adaptations, and dental formula.',
    readMinutes: 16,
    notes: [],
    introduction:
      'A plate of yam, egusi soup, and fried fish contains huge insoluble starch, protein, and fat molecules—far too giant to pass through intestinal walls into your bloodstream! The digestive system acts like a finely tuned chemical disassembly line: teeth chew food physically, while exact enzymes slice molecules small enough for tiny finger-like villi inside the small intestine to absorb.',
    definitions: [
      {term: 'Digestion', meaning: 'The physical and chemical breakdown of large insoluble food molecules into tiny soluble molecules ready for absorption into blood.'},
      {term: 'Peristalsis', meaning: 'Automatic wave-like contraction and relaxation of smooth muscles along the oesophagus and intestines pushing food steadily forward.'},
      {term: 'Emulsification', meaning: 'Physical breaking of large fat globs into tiny droplets by alkaline BILE salts (made in liver) to give lipase a huge surface area.'},
      {term: 'Villus (pl. Villi)', meaning: 'Millions of microscopic finger-like projections lining the small intestine (ileum) that enormously boost absorption surface area.'},
      {term: 'Lacteal', meaning: 'The tiny central lymph vessel inside each villus that absorbs digested fatty acids and glycerol.'},
      {term: 'Dental Formula', meaning: 'A shorthand fraction showing half the upper and lower teeth of a mammal: Humans = I 2/2, C 1/1, PM 2/2, M 3/3 (= 32 total adult teeth).'},
    ],
    formulas: [
      {label: 'Human Adult Dental Formula', expression: 'i 2/2, c 1/1, pm 2/2, m 3/3  × 2 = 32 teeth'},
    ],
    sections: [
      {
        heading: 'Journey of Food & Key Digestive Enzymes',
        paragraphs: ['Every organ along the gut supplies exact pH conditions matching its enzymes:'],
        bullets: [
          'Mouth (pH ~7 neutral): Teeth chew; Salivary Amylase (Ptyalin) converts Starch → Maltose.',
          'Stomach (pH ~2 acid via HCl): HCl kills swallowed germs and activates Pepsin (Proteins → Peptides) and Rennin (curdles milk protein in infants).',
          'Duodenum (pH ~8 alkaline): Bile from gall bladder emulsifies fats (NO enzymes in bile!). Pancreatic Amylase (Starch → Maltose), Trypsin (Proteins → Peptides), and Lipase (Fats → Fatty acids + Glycerol).',
          'Ileum (Small Intestine): Maltase (Maltose → Glucose), Peptidase (Peptides → Amino acids). Villi absorb glucose & amino acids into blood capillaries, fats into lacteals!',
          'Colon (Large Intestine): Absorbs water and mineral salts, leaving semi-solid faeces stored in rectum.',
        ],
      },
      {
        heading: 'Four Adaptations of the Ileum & Villi for Rapid Absorption',
        paragraphs: ['The small intestine is ~6 metres long and engineered for speed:'],
        bullets: [
          'Enormous surface area: Long coiled tube lined with millions of villi and microvilli.',
          'One-cell-thick lining epithelium: Shortens diffusion distance directly into blood.',
          'Dense capillary network & central lacteal: Quickly whisk absorbed food away keeping a steep gradient.',
          'Thin muscle coat & peristalsis: Mixes digested food (chyme) continuously against the wall.',
        ],
      },
    ],
    typesList: [
      {name: 'Mechanical Digestion', description: 'Physical crushing, chewing, churning, and bile emulsification (no bonds broken).', example: 'Teeth chewing yam; bile breaking oil drops.'},
      {name: 'Chemical Digestion', description: 'Enzyme-catalyzed hydrolysis splitting giant polymers into monomers.', example: 'Amylase splitting starch into maltose.'},
      {name: 'Carnivore vs Herbivore Teeth', description: 'Carnivores have sharp tearing canines/carnassials; herbivores have flat grinding molars and a tooth gap (diastema).', example: 'Lion vs Goat.'},
    ],
    characteristics: [
      'Bile is NOT an enzyme—it contains bile salts that emulsify fats physically and neutralize stomach acid.',
      'Liver stores excess glucose as glycogen and receives nutrient-rich blood via the hepatic portal vein.',
      'Carbohydrates end as Glucose; Proteins end as Amino Acids; Fats end as Fatty Acids + Glycerol.',
    ],
    advantages: [
      'Compartmentalized pH zones (acid stomach vs alkaline intestine) protect enzymes and maximize digestion speed.',
      'HCl inside the stomach forms a strong chemical shield killing swallowed bacteria.',
    ],
    disadvantages: [
      'When acid splashes up into the oesophagus (acid reflux/ulcer), it burns delicate tissue.',
      'Low-fibre junk diets slow peristalsis causing constipation.',
    ],
    table: {
      title: 'Summary of Human Digestive Enzymes',
      headers: ['Region', 'pH', 'Enzyme / Juice', 'Substrate → Product'],
      rows: [
        ['Mouth', 'Neutral (~7)', 'Salivary amylase (ptyalin)', 'Starch → Maltose'],
        ['Stomach', 'Acid (~2, HCl)', 'Pepsin', 'Protein → Peptides'],
        ['Duodenum', 'Alkaline (~8)', 'Bile (NO enzyme!)', 'Large fat drops → Tiny droplets'],
        ['Duodenum', 'Alkaline (~8)', 'Pancreatic amylase / Trypsin / Lipase', 'Starch→Maltose; Prot→Peptides; Fat→FA+Glycerol'],
        ['Ileum', 'Alkaline (~8)', 'Maltase / Sucrase / Peptidase', 'Sugars→Glucose; Peptides→Amino acids'],
      ],
    },
    diagram: {
      title: 'Structure of a Single Intestinal Villus',
      ascii:
        '       /=== Epithelium (1 cell thick) ===\\\n' +
        '      |   [Capillaries -> Glucose/AA]     |\n' +
        '      |   || Central Lacteal -> Fats ||   |\n' +
        '      |                                   |\n' +
        '   ---+-----------------------------------+---',
      description: 'Glucose and amino acids diffuse into blood capillaries (to liver); fatty acids & glycerol enter the lacteal.',
    },
    workedExamples: [
      {
        problem: 'Calculate the total number of teeth of a mammal whose dental formula is: i 0/3, c 0/1, pm 3/3, m 3/3.',
        steps: [
          'Upper half jaw = 0 + 0 + 3 + 3 = 6 teeth.',
          'Lower half jaw = 3 + 1 + 3 + 3 = 10 teeth.',
          'One side total = 6 + 10 = 16 teeth.',
          'Multiply by 2 (both left & right sides) = 16 × 2 = 32 teeth.',
        ],
        answer: '32 teeth total (this is a herbivore like a goat/cow — notice 0 upper incisors and a dental pad!).',
      },
    ],
    keyPoints: [
      'End products of digestion: Carbohydrates → Glucose; Proteins → Amino Acids; Fats → Fatty Acids + Glycerol.',
      'Bile is made in the LIVER, stored in the GALL BLADDER, and contains NO enzymes.',
      'Capillaries absorb glucose/amino acids; Lacteals absorb fatty acids/glycerol.',
      'Stomach HCl kills germs, provides pH 2 for pepsin, and neutralizes alkaline saliva.',
    ],
    topicSummary:
      'Digestion transforms complex meals into absorbable glucose, amino acids, fatty acids, and glycerol using coordinated mechanical chewing, bile emulsification, and pH-matched enzymes. Millions of thin-walled villi inside the ileum then rapidly absorb nutrients into blood capillaries and lacteals.',
    practiceQuestions: [
      {question: 'State the final absorbable end-products of: (a) Carbohydrates, (b) Proteins, (c) Fats.', answer: '(a) Glucose (simple sugars); (b) Amino acids; (c) Fatty acids and glycerol.'},
      {question: 'Where is bile produced, where is it stored, and what two jobs does it perform?', answer: 'Produced in the liver, stored in the gall bladder. Emulsifies fats physically and neutralizes acidic stomach chyme.'},
      {question: 'State two functions of hydrochloric acid (HCl) in the human stomach.', answer: 'Kills swallowed pathogenic bacteria and creates the acidic pH (~2) needed for pepsin enzyme.'},
      {question: 'Give three ways the ileum villi are adapted for efficient absorption.', answer: 'Huge surface area (millions of villi/microvilli), one-cell-thick lining, and rich capillary + lacteal network.'},
      {question: 'What is peristalsis?', answer: 'Wave-like smooth muscle contractions along the alimentary canal pushing food forward from mouth to anus.'},
    ],
  },
  {
    id: 'ss1-bio-9',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'biology',
    order: 19,
    title: 'Transport System in Plants & Animals',
    summary:
      'Why large organisms need transport systems, mammalian heart/double circulation, arteries vs veins vs capillaries, blood cells, and xylem vs phloem transport in plants.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Simple Amoeba lets oxygen diffuse straight across its tiny membrane—yet in a tall human or a 30-metre iroko tree, simple diffusion would take YEARS to carry glucose from gut to toe or water from roots to treetop! Large organisms solve this with pressurized transport highways: the mammalian heart-and-blood system, and the plant xylem-and-phloem vascular system.',
    definitions: [
      {term: 'Double Circulation', meaning: 'Blood passing through the mammalian heart TWICE during one complete loop: pulmonary circuit (to lungs) and systemic circuit (to whole body).'},
      {term: 'Artery', meaning: 'A thick-walled elastic blood vessel carrying high-pressure blood AWAY from the heart (no valves except at heart exit).'},
      {term: 'Vein', meaning: 'A thinner-walled wider blood vessel returning low-pressure blood TOWARD the heart, fitted with valves to stop backflow.'},
      {term: 'Capillary', meaning: 'A microscopic one-cell-thick blood vessel connecting arteries to veins where oxygen, food, and CO₂ exchange directly with body tissues.'},
      {term: 'Xylem', meaning: 'Dead hollow lignified plant vessels carrying water and dissolved mineral salts UPWARD only from roots to leaves (transpiration pull).'},
      {term: 'Phloem (Translocation)', meaning: 'Living sieve-tube plant cells transporting manufactured sucrose sugars BOTH upward AND downward from leaves to roots, fruits, and growing tips.'},
      {term: 'Haemoglobin', meaning: 'Iron-containing red pigment inside red blood cells that binds oxygen loosely as oxyhaemoglobin to deliver O₂ to body tissues.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'The Mammalian Heart & Four Blood Components',
        paragraphs: ['The heart’s left ventricle wall is MUCH thicker than the right ventricle because it pumps oxygenated blood all around the whole body (not just nearby lungs!):'],
        bullets: [
          'Red Blood Cells (Erythrocytes): Biconcave discs with NO nucleus when mature -> packs more haemoglobin & flexes smoothly through capillaries.',
          'White Blood Cells (Leucocytes): Nucleated immune defenders engulfing germs (phagocytes) or making antibodies (lymphocytes).',
          'Platelets (Thrombocytes): Cell fragments triggering fibrin clotting webs to stop bleeding at cuts.',
          'Plasma: Pale yellow liquid (~55% of blood) carrying dissolved glucose, amino acids, urea, CO₂, hormones, and heat.',
        ],
      },
      {
        heading: 'Transpiration Pull in Plants (Xylem vs Phloem)',
        paragraphs: ['How does water climb 40 metres up a giant tree with NO heart?'],
        bullets: [
          'Water evaporates from leaf stomata (transpiration), creating upward suction pull.',
          'Cohesion (water molecules sticking to each other) & adhesion (sticking to xylem walls) pull an unbroken water column up from roots!',
          'Phloem uses active ATP loading at leaf sources to push sucrose both UP to flowers/fruits and DOWN to yam/cassava storage roots (translocation).',
        ],
      },
    ],
    typesList: [
      {name: 'Open Circulatory System', description: 'Heart pumps blood (haemolymph) loosely into open body spaces bathing organs.', example: 'Insects (cockroach, grasshopper).'},
      {name: 'Closed Double Circulation', description: 'Blood stays strictly inside vessels passing heart twice per full loop.', example: 'Birds and mammals (humans).'},
      {name: 'Xylem Transport', description: 'Unidirectional (UPWARD only), passive physical pull, dead hollow tubes.', example: 'Water & dissolved nitrates.'},
      {name: 'Phloem Translocation', description: 'Bidirectional (UP and DOWN), active ATP needed, living sieve tubes + companion cells.', example: 'Sucrose sugar & amino acids.'},
    ],
    characteristics: [
      'Exception rule: Pulmonary ARTERY carries DEOXYGENATED blood; Pulmonary VEIN carries OXYGENATED blood!',
      'Valves inside veins prevent blood pooling backwards in your legs under gravity.',
      'Potometer measures the rate of water uptake (estimating transpiration rate) in a leafy shoot.',
    ],
    advantages: [
      'Double circulation keeps oxygenated and deoxygenated blood cleanly separated at high pressure.',
      'Transpiration cools hot tropical leaves and lifts mineral ions cheaply to treetops.',
    ],
    disadvantages: [
      'Excessive transpiration during harmattan drought causes plants to wilt if roots run dry.',
      'Blocked coronary arteries trigger deadly heart attacks; faulty vein valves cause varicose veins.',
    ],
    table: {
      title: 'Arteries vs Veins vs Capillaries',
      headers: ['Feature', 'Artery', 'Vein', 'Capillary'],
      rows: [
        ['Direction', 'AWAY from heart', 'TOWARD heart', 'Links arteries → veins'],
        ['Wall Thickness', 'Thick, muscular, elastic', 'Thin, less elastic', 'One cell thick ONLY'],
        ['Lumen Size', 'Narrow', 'Wide', 'Microscopic'],
        ['Valves?', 'No (except heart base)', 'Yes — prevent backflow', 'No'],
        ['Blood Pressure', 'High (pulsing)', 'Low (smooth)', 'Drops from high to low'],
      ],
    },
    diagram: {
      title: 'Human Double Circulation & Plant Vascular Flow',
      ascii:
        '      [ LUNGS ] <--pulm.art-- [ R.Heart ] <--body-- [ BODY ]\n' +
        '          |                       ^                    ^\n' +
        '      pulm.vein                   |                    |\n' +
        '          v                       |                    |\n' +
        '      [ L.Heart ] ------------- Aorta -----------------+ \n\n' +
        '  Plant:  XYLEM (H2O UP ONLY ^)   |   PHLOEM (Sugar UP ^ & DOWN v)',
      description: 'Left heart pumps oxygenated blood to the entire body; right heart sends deoxygenated blood to lungs.',
    },
    workedExamples: [
      {
        problem: 'Explain why the muscular wall of the left ventricle is about three times thicker than the right ventricle wall.',
        steps: [
          'Right ventricle pumps blood only a short distance to the nearby lungs.',
          'Left ventricle must generate high pressure to pump blood around the entire body from head to toes.',
        ],
        answer: 'The left ventricle needs stronger thicker muscle to push oxygenated blood at high pressure throughout the entire body.',
      },
    ],
    keyPoints: [
      'Artery = Away (thick wall, no valves); Vein = Toward (thin wall, valves!); Capillary = 1-cell-thick exchange.',
      'Red cells carry O₂ (no nucleus); White cells fight germs; Platelets clot blood; Plasma carries nutrients/CO₂/urea.',
      'Xylem = dead, UP only (water/minerals); Phloem = living, UP & DOWN (sucrose translocation).',
    ],
    topicSummary:
      'Large multicellular plants and animals overcome slow diffusion using dedicated transport highways: pressurized double blood circulation powered by the four-chambered heart in mammals, and unidirectional xylem plus bidirectional living phloem inside flowering plants.',
    practiceQuestions: [
      {question: 'State four structural differences between arteries and veins.', answer: 'Wall thickness (thick elastic vs thin), lumen (narrow vs wide), valves (absent vs present), and direction (away from heart vs toward heart).'},
      {question: 'Name the single artery that carries deoxygenated blood and the single vein that carries oxygenated blood.', answer: 'Pulmonary artery (deoxygenated, heart → lungs); Pulmonary vein (oxygenated, lungs → heart).'},
      {question: 'State one major function each for: red blood cells, white blood cells, platelets, and plasma.', answer: 'Red: carry O₂; White: fight infection; Platelets: clot blood; Plasma: transport food/urea/CO₂/hormones.'},
      {question: 'Give three differences between xylem and phloem.', answer: 'Xylem is dead, carries water/minerals UP only; Phloem is living, carries sucrose UP and DOWN.'},
      {question: 'Why do mature mammalian red blood cells lack a nucleus?', answer: 'To create more internal space to pack extra oxygen-carrying haemoglobin and maintain a flexible biconcave shape.'},
    ],
  },
  {
    id: 'ss1-biology-t3-s1',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'biology',
    order: 20,
    title: 'Ecosystems, Biomes & Sampling',
    summary:
      'Major Nigerian and world biomes (tropical rainforest, Guinea/Sudan/Sahel savanna, mangrove, desert), plus quadrat and capture-recapture population sampling math.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Travel from coastal Port Harcourt to arid Maiduguri and the vegetation changes dramatically right outside the bus window—from salt-tolerant mangrove swamps and tall evergreen rainforest to wide Guinea savanna grasses and thorny Sahel scrub! Biologists call these massive climate-shaped communities BIOMES, and measure how many plants or animals live inside them using fair sampling techniques.',
    definitions: [
      {term: 'Biome', meaning: 'A vast regional community of plants and animals adapted to a distinct major climate zone (e.g., tropical rainforest, savanna, desert).'},
      {term: 'Quadrat', meaning: 'A rigid square frame (commonly 1 m × 1 m) thrown randomly multiple times to estimate plant or slow-moving invertebrate populations.'},
      {term: 'Population Density', meaning: 'The average number of individuals of a species per unit area (e.g., plants per m²).'},
      {term: 'Capture-Recapture Method', meaning: 'A humane sampling method for counting mobile animals (fish, grasshoppers, snails) by marking a first sample, releasing, and recapturing a second sample.'},
      {term: 'Transect (Line / Belt)', meaning: 'A straight measured rope/strip laid across a changing habitat (e.g., pond edge to dry land) to study how species distribution shifts.'},
    ],
    formulas: [
      {label: 'Population Density (Quadrat)', expression: 'Density = Total Counted in All Throws ÷ (Number of Throws × Area of 1 Quadrat)'},
      {label: 'Lincoln Index (Capture-Recapture)', expression: 'Estimated Population (N) = (First Marked M₁ × Second Total M₂) ÷ Marked Recaptured (R)'},
    ],
    sections: [
      {
        heading: 'Major Biomes Found in Nigeria (South → North)',
        paragraphs: ['Rainfall drops steadily moving north away from the Atlantic Ocean, shaping clear vegetation belts:'],
        bullets: [
          'Mangrove & Freshwater Swamp: Heavy rainfall (>2,500 mm), muddy salty creeks, prop/breathing roots (pneumatophores), raffia & mangrove trees (Niger Delta).',
          'Tropical Rainforest: High rainfall (2,000–3,000 mm), tall multi-layered canopy, buttress roots, woody climbers, iroko, mahogany, oil palm, cocoa (Cross River, Edo, Ondo).',
          'Guinea Savanna (Broadest belt): Moderate rain (1,000–1,500 mm), tall elephant grass + scattered trees (shea butter, locust bean/parkia) (Benue, Kwara, Oyo, Kaduna).',
          'Sudan & Sahel Savanna (Far North): Low rain (250–700 mm), short grass, thorny acacia/baobab trees, long dry harmattan (Kano, Sokoto, Borno, Yobe).',
        ],
      },
      {
        heading: 'Assumptions for Capture-Recapture Accuracy',
        paragraphs: ['When estimating mobile lizards or fish using Lincoln Index, scientists assume:'],
        bullets: [
          'Marks are harmless, waterproof, and do NOT make prey easier for predators to spot.',
          'Marked animals mix thoroughly and randomly back into the population.',
          'No major births, deaths, immigration, or emigration happen between the two catches.',
        ],
      },
    ],
    typesList: [
      {name: 'Quadrat Sampling', description: 'Best for stationary plants and slow snails/worms.', example: 'Counting spear grass inside ten 1 m² random throws.'},
      {name: 'Capture-Mark-Recapture', description: 'Best for moving fish, grasshoppers, or lizards.', example: 'Marking pond tilapia harmlessly with tiny fin clip/tag.'},
      {name: 'Sweep Net / Pitfall Trap', description: 'Collects flying insects or crawling ground beetles.', example: 'Grassland biodiversity surveys.'},
    ],
    characteristics: [
      'Rainforest trees develop buttress roots (support heavy trunks) and drip-tip leaves (shed heavy rain quickly).',
      'Savanna trees grow thick corky fire-resistant bark to survive seasonal bush fires.',
      'Random quadrat throws eliminate personal bias (never deliberately pick only thick grassy patches!).',
    ],
    advantages: [
      'Sampling lets ecologists estimate thousands of plants or fish accurately without counting every single one.',
      'Understanding Nigerian biomes matches exact crops cleanly to rainfall zones (cocoa south, groundnut/millet north).',
    ],
    disadvantages: [
      'Harmful visible paint marks in capture-recapture bias results by attracting predators.',
      'Throwing quadrats only near footpaths gives inaccurate non-random estimates.',
    ],
    table: {
      title: 'Nigeria’s Vegetation Biomes South to North',
      headers: ['Biome', 'Annual Rainfall', 'Key Plant Adaptations', 'Typical Crops'],
      rows: [
        ['Mangrove Swamp', '>2,500 mm', 'Prop/breathing roots, salt-tolerant', 'Fisheries, coconut, oil palm edge'],
        ['Tropical Rainforest', '2,000–3,000 mm', 'Buttress roots, tall canopy, drip-tips', 'Cocoa, oil palm, rubber, yam, cassava'],
        ['Guinea Savanna', '1,000–1,500 mm', 'Thick fireproof bark, tall grasses', 'Yam, maize, soy, cashew, sesame'],
        ['Sudan / Sahel', '250–700 mm', 'Thorny tiny leaves, deep roots, baobab', 'Millet, sorghum, groundnut, cowpea, cotton'],
      ],
    },
    diagram: {
      title: 'Nigeria Biome Gradient (South Atlantic → North Sahara)',
      ascii:
        '  NORTH (Dry)    [ Sahel / Sudan Savanna ]  ~300–700 mm  (Millet, Groundnut)\n' +
        '                        |\n' +
        '  MIDDLE BELT    [    Guinea Savanna     ] ~1200 mm      (Yam, Maize, Soy)\n' +
        '                        |\n' +
        '  SOUTH (Wet)    [  Tropical Rainforest  ] ~2500 mm      (Cocoa, Oil Palm)\n' +
        '                        |\n' +
        '  COAST          [ Mangrove / Swamp Belt ] >2500 mm      (Delta Creeks)',
      description: 'Decreasing rainfall from South to North governs tree height, bark thickness, and major Nigerian farm belts.',
    },
    workedExamples: [
      {
        problem: 'A biologist catches, marks, and releases 40 grasshoppers on a school field. Next week, she catches 50 grasshoppers and finds 10 are marked. Estimate the total grasshopper population.',
        steps: [
          'M₁ = 40, M₂ = 50, R = 10.',
          'N = (M₁ × M₂) ÷ R = (40 × 50) ÷ 10 = 2,000 ÷ 10 = 200.',
        ],
        answer: 'Estimated population = 200 grasshoppers.',
      },
      {
        problem: 'A 1 m² quadrat is tossed randomly 10 times across a 500 m² lawn. The total Tridax plants counted across all 10 throws is 60. Find (a) Density per m², (b) Total estimated population.',
        steps: [
          'Density = 60 ÷ (10 × 1 m²) = 6 plants/m².',
          'Total population on 500 m² = 6 × 500 = 3,000 plants.',
        ],
        answer: '(a) 6 plants/m²; (b) 3,000 Tridax plants.',
      },
    ],
    keyPoints: [
      'Rainforest = buttress roots + drip-tip leaves; Savanna = thick fire-resistant bark; Mangrove = prop/breathing roots.',
      'Capture-Recapture: N = (M₁ × M₂) ÷ R.',
      'Throw quadrats randomly and repeat many times to ensure fair unbiased averages.',
    ],
    topicSummary:
      'Nigeria’s biomes progress smoothly from wet mangrove and tropical rainforest in the south to Guinea, Sudan, and Sahel savannas in the north. Using unbiased random quadrats and capture-recapture math enables ecologists to monitor plant and animal populations accurately.',
    practiceQuestions: [
      {question: 'Name two special adaptations of: (a) Mangrove plants, (b) Rainforest trees, (c) Savanna trees.', answer: '(a) Prop/breathing roots (pneumatophores); (b) Buttress roots & drip-tip leaves; (c) Thick fire-resistant bark & deep roots.'},
      {question: 'In a capture-recapture study, 30 tilapia were tagged and released. Later, 60 were caught and 15 had tags. Estimate the pond population.', answer: '120 tilapia.', explanation: '(30 × 60) ÷ 15 = 120.'},
      {question: 'Why must quadrat throws be random rather than placed where plants look thickest?', answer: 'Random throwing prevents human bias and produces a representative average density.'},
      {question: 'State two assumptions required for the capture-recapture formula to be valid.', answer: 'Harmless durable marks that do not attract predators, full random mixing, and minimal births/deaths/migration between catches.'},
      {question: 'When should a line transect be chosen instead of random quadrats?', answer: 'When studying how species change gradually across a clear environmental gradient (such as from a pond bank uphill onto dry land).'},
    ],
  },
];
