import type {LessonTopic} from '../../types';

export const BIO_SS2_T1B_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-biology-t1-s2',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'biology',
    order: 5,
    title: 'Digestive System & Mammalian Teeth',
    summary:
      'Structure of a mammalian tooth, tooth decay prevention, adaptations of herbivore/carnivore/omnivore dentition, and digestive tracts across invertebrates & birds (crop, gizzard).',
    readMinutes: 15,
    notes: [],
    introduction:
      'Look closely inside the mouth of a goat, a lion, and a human—their teeth immediately reveal what each animal eats! Hard-enamel teeth start mechanical digestion by slicing, tearing, or grinding food, while varied digestive tracts (from crop-and-gizzard in chickens to long cellulose-fermenting guts in herbivores) extract maximum nutrition from every diet.',
    definitions: [
      {term: 'Enamel', meaning: 'The dead, glistening white, hardest biological substance in the mammalian body, capping the crown of each tooth against chewing wear.'},
      {term: 'Dentine', meaning: 'The bone-like living layer beneath enamel forming the main bulk of a tooth.'},
      {term: 'Pulp Cavity', meaning: 'The soft central hollow inside a tooth housing living blood capillaries (nourishment) and nerve endings (pain sensitivity).'},
      {term: 'Diastema', meaning: 'The wide toothless gap between incisors and premolars found in herbivores (like goats and rabbits) used to roll chewed grass back.'},
      {term: 'Carnassial Teeth', meaning: 'Blade-like enlarged back teeth in carnivores (lions, dogs) designed to shear flesh and crack bones cleanly like scissors.'},
      {term: 'Crop & Gizzard', meaning: 'Specialized bird gut organs: the thin-walled CROP softens and stores swallowed grain; the thick muscular GIZZARD grinds grain with swallowed grit stones.'},
    ],
    formulas: [
      {label: 'Typical Herbivore (Sheep/Cow) Formula', expression: 'i 0/3, c 0/1, pm 3/3, m 3/3  × 2 = 32 teeth'},
      {label: 'Typical Carnivore (Dog) Formula', expression: 'i 3/3, c 1/1, pm 4/4, m 2/3  × 2 = 42 teeth'},
    ],
    sections: [
      {
        heading: 'How Tooth Decay (Dental Caries) Happens',
        paragraphs: ['Enamel is tough against biting, yet dissolves rapidly under weak acid!'],
        bullets: [
          'Sugary food residues cling to teeth -> mouth bacteria ferment sugar into LACTIC ACID.',
          'Acid steadily erodes outer enamel -> eats into softer dentine -> reaches nerve-rich pulp cavity causing severe toothache and abscess!',
          'Prevention: Brush twice daily with fluoride toothpaste, rinse after sweets, limit sugary snacks, eat crunchy fibrous fruits.',
        ],
      },
      {
        heading: 'Comparing Gut Adaptations (Earthworm, Bird, Herbivore, Carnivore)',
        paragraphs: ['Diet governs gut length: tough plant cellulose requires much LONGER guts and big fermentation chambers than soft protein meat!'],
        bullets: [
          'Birds (Chicken/Pigeon): Beak (no teeth) → Oesophagus → Crop (storage/soften) → Proventriculus (acid/enzymes) → Gizzard (grinds with grit!) → Intestine → Cloaca.',
          'Herbivores: Very long small intestine + enlarged caecum/rumen full of cellulase bacteria.',
          'Carnivores: Short gut (meat digests easily and rapidly!).',
        ],
      },
    ],
    typesList: [
      {name: 'Incisors (Chisel-shaped)', description: 'Sharp flat front teeth for biting and cutting food.', example: 'Biting an apple or cropping grass.'},
      {name: 'Canines (Pointed)', description: 'Long dagger-like teeth for seizing, piercing, and tearing meat.', example: 'Very prominent in lions and dogs.'},
      {name: 'Premolars & Molars (Ridged)', description: 'Broad flat cusped back teeth for crushing and grinding.', example: 'Grinding maize or grass mash.'},
    ],
    characteristics: [
      'Enamel resists mechanical scratching but dissolves in bacterial acid.',
      'Mammals have heterodont dentition (different shapes for different jobs) and diphyodont teeth (milk set → permanent set).',
      'Herbivores lack upper incisors in front—using a tough upper horny dental pad instead.',
    ],
    advantages: [
      'Heterodont teeth process tough meats, grains, and grasses swiftly before swallowing, speeding enzyme digestion.',
      'Muscular gizzards let flying birds stay lightweight without carrying heavy bony jaws and teeth.',
    ],
    disadvantages: [
      'Permanent teeth do NOT regrow naturally once decayed or knocked out.',
      'Neglecting dental hygiene causes agonizing pulp infections and gum disease.',
    ],
    table: {
      title: 'Dentition Comparison: Herbivore vs Carnivore vs Omnivore',
      headers: ['Feature', 'Herbivore (Cow/Goat)', 'Carnivore (Lion/Dog)', 'Omnivore (Human)'],
      rows: [
        ['Incisors', 'Lower only + horny upper pad', 'Small, sharp pointing', 'Chisel-shaped cutting (2/2)'],
        ['Canines', 'Absent or tiny', 'Long, sharp curved fangs', 'Moderate (1/1)'],
        ['Diastema Gap?', 'Yes — prominent gap', 'No', 'No'],
        ['Back Teeth', 'Wide flat ridged grinders', 'Sharp shearing carnassials', 'Blunt cusped crushers'],
        ['Gut Length', 'Very long (digests cellulose)', 'Short (meat digests fast)', 'Medium length'],
      ],
    },
    diagram: {
      title: 'Vertical Section of a Mammalian Molar Tooth',
      ascii:
        '       /=== ENAMEL (hardest outer cap) ===\\\n' +
        '      |   --- DENTINE (bone-like) ---      |  <- Crown (above gum)\n' +
        '  ====|  (   PULP: Nerves + Blood   )      |==== Gum Line\n' +
        '      |   |       Root Canal       |       |  <- Root (Cementum)\n' +
        '       \\__|                        |______/',
      description: 'Enamel shields sensitive nerves inside the pulp cavity; cementum anchors the root firmly inside the jawbone.',
    },
    workedExamples: [
      {
        problem: 'Explain why a goat’s small intestine and caecum are proportionately much longer than a lion’s.',
        steps: [
          'Goats eat tough cellulose grass walls that digest very slowly using symbiotic bacteria.',
          'Lions eat protein-rich meat that enzymes break down quickly with minimal residue.',
        ],
        answer: 'Tough plant cellulose requires far more digestion time, surface area, and microbial fermentation than meat.',
      },
    ],
    keyPoints: [
      'Enamel = hardest layer; Pulp cavity = living nerves & blood; Cementum = holds tooth inside jaw.',
      'Sugar + mouth bacteria → Lactic Acid → dissolves enamel (dental caries!).',
      'Bird Crop stores/softens grain; Bird Gizzard grinds grain with tiny grit stones.',
      'Diastema = gap in herbivore jaws; Carnassials = meat-shearing blades in carnivores.',
    ],
    topicSummary:
      'Mammalian dentition and gut design match exact diets—flat grinders and diastema gaps for herbivores, fangs and carnassials for carnivores, versatile teeth for omnivores, and toothless gizzards in birds. Brushing with fluoride protects enamel from acid tooth decay.',
    practiceQuestions: [
      {question: 'Name the three main internal layers of a mammalian tooth from outside inward.', answer: 'Enamel (outer hardest), Dentine (middle bone-like), and Pulp cavity (inner nerves and blood vessels).'},
      {question: 'Explain step by step how eating sweets without brushing causes tooth decay.', answer: 'Mouth bacteria break down trapped sugar into lactic acid, which dissolves protective enamel and reaches inner dentine/pulp nerves.'},
      {question: 'Distinguish between a diastema and carnassial teeth.', answer: 'Diastema is the toothless gap in herbivore jaws; carnassials are sharp blade-like teeth in carnivores used for shearing flesh.'},
      {question: 'State the exact function of the crop and the gizzard in a chicken.', answer: 'Crop stores and moistens swallowed grain; gizzard grinds it mechanically with swallowed grit.'},
      {question: 'Why does fluoride toothpaste help prevent cavities?', answer: 'Fluoride strengthens outer enamel minerals making them more resistant to bacterial acid erosion.'},
    ],
  },
  {
    id: 'ss2-biology-t1-s3',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'biology',
    order: 6,
    title: 'Transport Systems & Lymphatic Flow',
    summary:
      'Tissue fluid formation, lymphatic system & lymph nodes, blood clotting cascade, ABO blood groups/Rhesus factor, and safe blood transfusion rules.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Capillaries leak a small stream of watery plasma into the tiny gaps surrounding every living cell—forming tissue fluid that bathes organs with oxygen and glucose. A silent parallel highway called the LYMPHATIC SYSTEM drains excess tissue fluid back into the bloodstream, filters out invading bacteria inside lymph nodes, and carries digested fats from intestinal villi!',
    definitions: [
      {term: 'Tissue Fluid', meaning: 'Pale liquid squeezed out of blood capillaries that surrounds body cells directly, delivering oxygen/food and picking up CO₂/urea.'},
      {term: 'Lymph', meaning: 'Tissue fluid once it enters thin-walled lymphatic vessels; milky with fat droplets after meals (especially inside lacteals).'},
      {term: 'Lymph Node', meaning: 'Bean-shaped filtering stations (neck, armpit, groin) packed with white blood cells that trap and destroy germs before lymph re-enters veins.'},
      {term: 'Blood Clotting', meaning: 'Protective enzyme cascade (platelets → thromboplastin → thrombin → insoluble FIBRIN mesh) sealing cuts against bleeding and infection.'},
      {term: 'Agglutination', meaning: 'Dangerous clumping together of mismatched red blood cells caused when donor antigens meet matching recipient antibodies during an unsafe blood transfusion.'},
      {term: 'Rhesus Factor (Rh)', meaning: 'An extra surface antigen (D) on red blood cells: Rh⁺ possesses it (~85% people), Rh⁻ lacks it.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'How Blood Clotting Seals a Cut (4 Key Steps)',
        paragraphs: ['Vitamin K and Calcium ions (Ca²⁺) are BOTH compulsory for normal clotting!'],
        bullets: [
          '1. Damaged blood vessels + exposed platelets release thromboplastin.',
          '2. With Ca²⁺ and Vitamin K, thromboplastin turns plasma prothrombin → active THROMBIN enzyme.',
          '3. Thrombin turns soluble plasma fibrinogen → sticky insoluble FIBRIN threads.',
          '4. Fibrin forms a dense mesh trapping red blood cells -> hardens into a protective SCAB.',
        ],
      },
      {
        heading: 'Safe ABO Blood Transfusion Rules',
        paragraphs: ['Type O lacks A & B antigens (Universal Donor — safest in emergencies!), while Type AB lacks anti-A & anti-B antibodies (Universal Recipient!):'],
        bullets: [
          'Group A (Antigen A, Anti-B): Receives from A and O; donates to A and AB.',
          'Group B (Antigen B, Anti-A): Receives from B and O; donates to B and AB.',
          'Group AB (Antigens A & B, NO antibodies): Receives from A, B, AB, O (Universal Recipient!).',
          'Group O (NO antigens, Anti-A & Anti-B): Receives ONLY from O; donates to ALL (Universal Donor!).',
        ],
      },
    ],
    typesList: [
      {name: 'Lymphatic Capillaries & Lacteals', description: 'Blind-ended permeable tubes draining excess tissue fluid and absorbed fats.', example: 'Central lacteal inside ileum villus.'},
      {name: 'Lymph Nodes', description: 'Filter bacteria and produce lymphocytes; swell painfully during throat infections!', example: 'Tonsils, neck, armpit, groin nodes.'},
      {name: 'Universal Donor (O⁻)', description: 'Carries zero A, B, or Rh antigens—cannot trigger recipient clumping.', example: 'Emergency trauma blood supply.'},
      {name: 'Universal Recipient (AB⁺)', description: 'Carries zero anti-A, anti-B, or anti-Rh antibodies.', example: 'Safe receiving blood from A, B, AB, O.'},
    ],
    characteristics: [
      'Lymphatic vessels have thin walls and VALVES just like veins—no heart pumps lymph (squeezed along by body muscle motion!).',
      'Haemophilia is an inherited X-linked disorder where blood fails to clot properly.',
      'Always screen donor blood for HIV, Hepatitis B/C, malaria, and syphilis before transfusion!',
    ],
    advantages: [
      'Prevents painful swelling (oedema) by draining excess tissue fluid back into chest veins.',
      'Lymph nodes trap invading germs early before infections spread into the whole bloodstream.',
      'Blood clotting stops fatal blood loss and seals wounds against tetanus/bacteria.',
    ],
    disadvantages: [
      'Blocked lymph vessels (e.g., filarial worms) cause massive leg swelling called Elephantiasis!',
      'Giving mismatched blood triggers fatal agglutination blocking kidney and brain capillaries.',
    ],
    table: {
      title: 'ABO Blood Compatibility Matrix',
      headers: ['Blood Group', 'Red Cell Antigen', 'Plasma Antibody', 'Can Donate To', 'Can Receive From'],
      rows: [
        ['A', 'A', 'Anti-B', 'A, AB', 'A, O'],
        ['B', 'B', 'Anti-A', 'B, AB', 'B, O'],
        ['AB (Universal Recipient)', 'A & B', 'None', 'AB only', 'A, B, AB, O'],
        ['O (Universal Donor)', 'None', 'Anti-A & Anti-B', 'A, B, AB, O', 'O only'],
      ],
    },
    diagram: {
      title: 'Blood Clotting Cascade & Capillary-Lymph Loop',
      ascii:
        '  Injury + Platelets -> Thromboplastin (+ Ca2+, Vit K)\n' +
        '                              v\n' +
        '            Prothrombin -> THROMBIN -> Fibrinogen -> FIBRIN MESH (Clot!)',
      description: 'Calcium and Vitamin K enable thrombin to weave soluble fibrinogen into an insoluble fibrin clot.',
    },
    workedExamples: [
      {
        problem: 'A patient of blood group B suffers severe bleeding. Which donor blood groups are SAFE to transfuse, and why would group A kill him?',
        steps: [
          'Group B blood holds Anti-A antibodies in its plasma.',
          'Transfusing Group A introduces Antigen A -> Anti-A antibodies clump (agglutinate) the donor red cells, blocking vessels!',
          'Safe donors: Group B and Group O (neither carries Antigen A).',
        ],
        answer: 'Safe: Group B or O. Group A triggers fatal agglutination because Group B plasma contains Anti-A antibodies.',
      },
    ],
    keyPoints: [
      'Lymphatic system drains excess tissue fluid, transports fats (lacteals), and filters germs in lymph nodes.',
      'Blood clotting requires Platelets + Ca²⁺ + Vitamin K → Fibrin mesh.',
      'O = Universal Donor (no antigens); AB = Universal Recipient (no antibodies).',
      'Elephantiasis results when parasitic worms block lymph vessels causing severe swelling.',
    ],
    topicSummary:
      'Tissue fluid links blood directly to living cells while the lymphatic system returns surplus fluid, absorbs fats, and defends against pathogens. Reliable fibrin clotting and strict ABO/Rhesus blood matching prevent fatal bleeding and transfusion clumping.',
    practiceQuestions: [
      {question: 'State three vital functions of the mammalian lymphatic system.', answer: 'Drains excess tissue fluid back to blood (preventing oedema), absorbs/transports digested fats via lacteals, and filters germs in lymph nodes.'},
      {question: 'Name the mineral ion and vitamin strictly needed for normal blood clotting.', answer: 'Calcium ion (Ca²⁺) and Vitamin K.'},
      {question: 'Why is blood group O called the Universal Donor?', answer: 'Group O red blood cells carry neither A nor B antigens, so recipient antibodies cannot clump them.'},
      {question: 'Explain why lymph nodes inside your neck sometimes swell and ache when you have a sore throat.', answer: 'White blood cells multiply rapidly inside the nodes to trap and destroy invading throat bacteria.'},
      {question: 'What happens if an Rh⁻ mother carries an Rh⁺ baby during a second pregnancy without medical care?', answer: 'Maternal anti-Rh antibodies can cross the placenta and destroy the baby’s red blood cells (haemolytic disease of the newborn).'},
    ],
  },
  {
    id: 'ss2-biology-t1-s4',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'biology',
    order: 7,
    title: 'Respiratory Surfaces Comparison',
    summary:
      'Deep comparative biology of respiratory organs: amoeba membrane, earthworm skin, tadpole/fish gills, insect tracheal system, frog lungs/buccal, bird air-sacs, and plant stomata/lenticels.',
    readMinutes: 14,
    notes: [],
    introduction:
      'Every organism breathes within the exact physics of its habitat: water holds 30 times less oxygen than air, insects need ultra-lightweight fast delivery without heavy red blood, and tall woody trees exchange gases silently through bark pores called lenticels! Comparing all respiratory surfaces side by side shows evolution’s smartest engineering solutions.',
    definitions: [
      {term: 'Spiracle', meaning: 'Tiny adjustable side breathing pores along an insect’s thorax and abdomen letting air enter and exit tracheae while reducing water loss.'},
      {term: 'Operculum', meaning: 'The bony protective hinged flap covering a bony fish’s gills that pumps water steadily across gill filaments.'},
      {term: 'Gill Raker', meaning: 'Comb-like inner prongs on fish gill arches that filter dirt and food scraps away from delicate feathery gill filaments.'},
      {term: 'Lenticel', meaning: 'Small spongy raised pores found on woody stems and tree bark allowing gas exchange inside thick waterproof cork.'},
      {term: 'Pneumatophore', meaning: 'Vertical upward-pointing breathing roots produced by waterlogged mangrove trees sticking above muddy tides to absorb air.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'How Plants Exchange Gases Day & Night',
        paragraphs: ['Plants have NO lungs—yet every root, stem, and leaf cell respires 24 hours a day!'],
        bullets: [
          'Daytime: Photosynthesis runs faster than respiration -> NET intake of CO₂ and release of O₂ through leaf stomata.',
          'Nighttime: Photosynthesis stops -> respiration continues -> NET intake of O₂ and release of CO₂!',
          'Woody Stems: Gases diffuse through tiny bark lenticels; Roots absorb dissolved soil air through root hairs.',
        ],
      },
      {
        heading: 'Four Ways Frogs & Toads Breathe',
        paragraphs: ['Amphibians live half in water, half on land—so adult toads juggle three surfaces while tadpoles use a fourth!'],
        bullets: [
          'Tadpole: External feathery gills → internal gills (aquatic).',
          'Adult Moist Skin: Main underwater surface during quiet resting/hibernation.',
          'Buccal (Mouth) Cavity Lining: Moist blood-rich roof of throat pumping air continuously.',
          'Simple Sac-Like Lungs: Used during active hopping and calling on land.',
        ],
      },
    ],
    typesList: [
      {name: 'Body Surface Diffusion', description: 'Gases cross outer membrane/skin directly.', example: 'Amoeba, Hydra, earthworm.'},
      {name: 'Gill Arch System', description: 'Filaments + lamellae supported on bony arches.', example: 'Tilapia, shark, tadpole.'},
      {name: 'Tracheal Air Tubes', description: 'Direct gas delivery bypassing blood entirely.', example: 'Grasshopper, bee, cockroach.'},
      {name: 'Stomata, Lenticels & Pneumatophores', description: 'Passive plant air pores across leaves, bark, and mud roots.', example: 'Maize, iroko, mangrove.'},
    ],
    characteristics: [
      'Birds use extra air-sacs for continuous ONE-way airflow—enabling high-altitude flight!',
      'Earthworm skin stays slimy via mucus glands AND dwells in damp soil to stop suffocation in hot sun.',
      'Fish gill arches hold 3 parts: Rakers (filter), Arch (bone support), and Filaments (gas exchange!).',
    ],
    advantages: [
      'Insects deliver O₂ straight to wing muscles without wasting energy pumping heavy red blood.',
      'Mangrove pneumatophores let trees colonize anoxic muddy tidal swamps.',
    ],
    disadvantages: [
      'Cutaneous skin breathers (earthworms, frogs) die rapidly in scorching dry sun once skin dries out.',
      'Tracheal tube diffusion limits insects from growing giant (no insects the size of dogs!).',
    ],
    table: {
      title: 'Comparative Respiratory Surfaces Across Species',
      headers: ['Organism', 'Surface Used', 'Medium', 'Ventilation Mechanism'],
      rows: [
        ['Amoeba', 'Cell membrane', 'Freshwater', 'Simple passive diffusion'],
        ['Earthworm', 'Moist vascular skin', 'Damp soil air', 'Diffusion (mucus keeps moist)'],
        ['Grasshopper', 'Tracheae & tracheoles', 'Air', 'Abdominal pumping + spiracles'],
        ['Tilapia (Fish)', 'Gill filaments / lamellae', 'Water', 'Mouth + operculum pump'],
        ['Adult Frog', 'Skin, mouth, simple lungs', 'Air / Water', 'Throat swallowing action'],
        ['Human (Mammal)', 'Alveoli in lungs', 'Air', 'Ribs + diaphragm bellows'],
        ['Mangrove / Plant', 'Stomata, lenticels, pneumatophores', 'Air', 'Passive diffusion'],
      ],
    },
    diagram: {
      title: 'Parts of a Single Fish Gill Arch',
      ascii:
        '   Gill Rakers (\\\\\\)  --filter dirt-->  [ Bony Gill Arch ]  --->  Gill Filaments (===) [O2 in!]',
      description: 'Water enters mouth, passes gill rakers (trapping grit), bathes thin blood-rich gill filaments, and exits under the operculum.',
    },
    workedExamples: [
      {
        problem: 'Explain why an earthworm crawls onto pavements during heavy rainstorms yet dries up and dies quickly if morning sun hits it.',
        steps: [
          'Heavy rain fills soil air spaces with water, driving earthworms upward to find oxygen.',
          'Once sunlight dries their slimy skin, oxygen can no longer dissolve and diffuse into skin capillaries—causing suffocation.',
        ],
        answer: 'Rainwater forces them out of flooded soil; hot sun dries their moist skin halting gas exchange.',
      },
    ],
    keyPoints: [
      'Insect tracheoles skip blood entirely—oxygen reaches cells directly!',
      'Fish Gill Rakers filter grit; Gill Filaments exchange gases.',
      'Plants exchange gases via leaf STOMATA, woody stem LENTICELS, and mangrove PNEUMATOPHORES.',
    ],
    topicSummary:
      'Every organism tailors its gas-exchange organ cleanly to its environment: cell membranes and moist skins for tiny or damp-dwelling creatures, operculum-pumped gills for fish, direct air-tube tracheoles for insects, bellows lungs for mammals, and stomata/lenticels/pneumatophores for plants.',
    practiceQuestions: [
      {question: 'State the exact function of gill rakers vs gill filaments inside a tilapia.', answer: 'Gill rakers filter food/debris from injuring delicate tissue; gill filaments carry out gaseous exchange.'},
      {question: 'Why do insects NOT use haemoglobin inside their blood to transport oxygen?', answer: 'Branching tracheoles deliver atmospheric oxygen directly from spiracles straight to tissue cells.'},
      {question: 'Name three different gas-exchange structures found in flowering plants.', answer: 'Stomata (leaves), lenticels (woody stems/bark), and pneumatophores (mangrove breathing roots).'},
      {question: 'What happens to gas exchange in a green leaf at 2 AM in total darkness?', answer: 'Photosynthesis stops completely, so the leaf takes IN oxygen and releases carbon dioxide from continuous respiration.'},
      {question: 'State two adaptations of mangrove trees for breathing inside oxygen-poor swamp mud.', answer: 'Upward-growing breathing roots (pneumatophores) pierced with lenticels sticking above tidal mud.'},
    ],
  },
  {
    id: 'ss2-biology-t1-s6',
    classLevel: 'SS2',
    term: 'First Term',
    subject: 'biology',
    order: 8,
    title: 'Feeding Mechanisms & Modes of Nutrition',
    summary:
      'Specialized animal feeding structures (filter feeders, fluid feeders, biting/chewing, swallowing, sucking), insect mouthparts (housefly, mosquito, butterfly, cockroach), and ecological roles.',
    readMinutes: 14,
    notes: [],
    introduction:
      'Watch a mosquito pierce skin, a butterfly uncoil its coiled tongue into a hibiscus flower, a whale strain microscopic plankton, and a housefly sponge liquid sugar! Animal evolution sculpted dazzlingly precise feeding tools matched to exact food textures so rival species avoid fighting over identical meals.',
    definitions: [
      {term: 'Filter Feeder', meaning: 'An aquatic animal that strains microscopic plankton and food particles straight out of flowing water using fine sieves (e.g., mosquito larvae, clams, baleen whale).'},
      {term: 'Fluid Feeder', meaning: 'An organism feeding strictly on liquid blood, nectar, or plant sap using sucking/piercing mouthparts (e.g., mosquito, butterfly, aphid, hummingbird).'},
      {term: 'Proboscis', meaning: 'A specialized tubular sucking or sponging mouthpart adapted for liquid meals (coiled in butterflies, needle-like in mosquitoes, sponge-pad in houseflies).'},
      {term: 'Mandibles', meaning: 'Strong pair of hard jaw-like cutting plates in biting/chewing insects (grasshopper, cockroach, ant) used to slice leaves or grains.'},
      {term: 'Saprophyte / Detritivore', meaning: 'Organisms feeding on dead decaying organic matter (detritivores like earthworms chew dead litter internally; saprophytes like fungi digest externally).'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Four Classic Insect Mouthpart Modifications',
        paragraphs: ['Every insect shares the same basic ancestral mouth pieces—modified ingeniously for different diets:'],
        bullets: [
          'Cockroach / Grasshopper (Biting & Chewing): Heavy toothed mandibles slice tough grass, leaves, and paper.',
          'Female Mosquito (Piercing & Sucking): Razor-sharp stylets puncture skin capillaries while saliva stops clotting to suck blood.',
          'Butterfly / Moth (Siphoning): Long coiled tube (proboscis) unrolls cleanly into deep flower nectaries.',
          'Housefly (Sponging / Lapping): Fleshy swollen labellum pad vomits saliva dissolving solid sugar, then sponges liquid up.',
        ],
      },
      {
        heading: 'Other Specialized Feeding Strategies',
        paragraphs: ['From tiny protists to giant pythons:'],
        bullets: [
          'Engulfing / Pseudopodia: Amoeba wraps flowing cytoplasm lobes around algae/bacteria forming food vacuoles (phagocytosis).',
          'Swallowing Whole: Snakes unhinge elastic jaws to swallow prey whole; earthworms swallow rich humus soil whole.',
          'Absorptive Parasites: Tapeworms lack a mouth AND gut completely—they absorb pre-digested food directly through body skin!',
        ],
      },
    ],
    typesList: [
      {name: 'Filter Feeders', description: 'Strain suspended plankton from water currents.', example: 'Mosquito larva brushes, clam, whale.'},
      {name: 'Fluid Feeders', description: 'Drink nectar, blood, or sugary phloem sap.', example: 'Butterfly, mosquito, aphid, bee.'},
      {name: 'Biting & Chewing', description: 'Crush solid leaves, grain, wood, or prey flesh.', example: 'Locust, cockroach, lion, goat.'},
      {name: 'Absorptive / Detritivores', description: 'Digest/absorb dead matter or pre-digested host chyme.', example: 'Tapeworm, Rhizopus, earthworm.'},
    ],
    characteristics: [
      'Insect mouthparts evolved from identical building blocks (labrum, mandibles, maxillae, labium).',
      'Endoparasitic tapeworms lose unused organs (mouth, gut, eyes) while enlarging hooks, suckers, and reproductive segments.',
      'Specialization reduces direct competition between insects visiting the same meadow.',
    ],
    advantages: [
      'Dividing food types (leaf vs nectar vs sap vs blood) lets thousands of insect species share one Nigerian rainforest peacefully.',
      'Nectar feeders (bees, butterflies) inadvertently pollinate vital crops like cocoa, melon, and mango.',
    ],
    disadvantages: [
      'Blood-sucking fluid feeders spread deadly germs (malaria, sleeping sickness, yellow fever) directly into blood.',
      'Chewing locust swarms strip entire fields bare in hours.',
    ],
    table: {
      title: 'Insect Mouthparts vs Food Type',
      headers: ['Insect', 'Mouthpart Type', 'Food Taken', 'Economic Impact'],
      rows: [
        ['Grasshopper / Locust', 'Biting & chewing (mandibles)', 'Solid green leaves', 'Severe crop defoliator'],
        ['Female Mosquito', 'Piercing & sucking (stylets)', 'Human/animal blood', 'Malaria vector'],
        ['Butterfly', 'Siphoning (coiled proboscis)', 'Liquid flower nectar', 'Major crop pollinator'],
        ['Housefly', 'Sponging / lapping (labellum)', 'Dissolved sugar / filth', 'Cholera/typhoid mechanical vector'],
        ['Aphid / Whitefly', 'Piercing & sucking', 'Plant phloem sap', 'Transmits viral mosaic/rosette'],
      ],
    },
    diagram: {
      title: 'Amoeba Phagocytosis (Engulfing Food)',
      ascii:
        '   ( Amoeba )  *food*  -->  (  C  *food* )  -->  ( (food vacuole) )\n' +
        '                           Pseudopodia wrap       Enzymes digest!',
      description: 'Flowing false feet (pseudopodia) surround food completely inside a digestive food vacuole.',
    },
    workedExamples: [
      {
        problem: 'Explain why a tapeworm living inside a pig’s intestine does NOT need a mouth, teeth, or stomach.',
        steps: [
          'The pig’s own digestive enzymes have already broken food down into soluble glucose and amino acids.',
          'The tapeworm simply absorbs those ready-made liquid nutrients directly across its thin body surface.',
        ],
        answer: 'It lives surrounded by pre-digested liquid nutrients and absorbs them straight through its outer body wall.',
      },
    ],
    keyPoints: [
      'Cockroach = biting/chewing; Mosquito = piercing/sucking; Butterfly = siphoning; Housefly = sponging.',
      'Amoeba feeds by engulfing food with pseudopodia (phagocytosis).',
      'Tapeworm absorbs pre-digested food directly through its body surface—no gut needed!',
    ],
    topicSummary:
      'Animals exploit every available food source through precision feeding adaptations—filter-feeding brushes, biting mandibles, siphoning flower tubes, sponging housefly pads, engulfing pseudopodia, and absorptive parasite bodies—reducing competition while shaping crop pollination and disease spread.',
    practiceQuestions: [
      {question: 'Name the exact mouthpart type of: (a) Butterfly, (b) Housefly, (c) Female mosquito, (d) Cockroach.', answer: '(a) Siphoning; (b) Sponging/lapping; (c) Piercing & sucking; (d) Biting & chewing.'},
      {question: 'Differentiate between a detritivore and a saprophyte with one example each.', answer: 'A detritivore ingests dead organic litter internally (earthworm); a saprophyte digests dead matter externally with enzymes (bread mould).'},
      {question: 'How does Amoeba engulf a microscopic food particle?', answer: 'By extending cytoplasm lobes (pseudopodia) around the particle to enclose it inside a food vacuole.'},
      {question: 'Give one way specialized fluid feeding helps flowers AND one way it harms humans.', answer: 'Helps: butterflies/bees pollinate flowers drinking nectar. Harms: mosquitoes/tsetse flies transmit malaria and sleeping sickness drinking blood.'},
      {question: 'Why does a housefly vomit saliva onto solid cube sugar before eating it?', answer: 'Its sponging proboscis can only suck liquid food, so saliva dissolves the solid sugar first.'},
    ],
  },
];
