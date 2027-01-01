import type {LessonTopic} from '../../types';

export const BIO_SS2_T3A_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-bio-7',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'biology',
    order: 17,
    title: 'Mitosis, Meiosis & Cell Division',
    summary:
      'Cell cycle (interphase), stages of mitosis (PMAT) for growth and repair, meiosis I & II for haploid gamete formation, crossing over, and chromosome numbers.',
    readMinutes: 18,
    notes: [],
    introduction:
      'You started life as a single microscopic zygote smaller than a full stop—yet today your body holds roughly 37 trillion living cells, almost every one carrying an identical copy of your 46 chromosomes! Two master division processes make life possible: mitosis clones identical cells for growth and healing a scraped knee, while meiosis halves chromosome numbers inside testes and ovaries so future offspring inherit a healthy 23 + 23 = 46.',
    definitions: [
      {term: 'Cell Cycle', meaning: 'The ordered sequence of growth, DNA replication (interphase), nuclear division, and cytoplasmic splitting a dividing cell completes.'},
      {term: 'Interphase', meaning: 'The active preparation phase before cell division during which a cell grows larger, synthesizes proteins, and replicates its DNA exactly.'},
      {term: 'Mitosis', meaning: 'Nuclear division producing two genetically identical diploid daughter cells with the exact same chromosome number as the parent cell.'},
      {term: 'Meiosis', meaning: 'Reduction division occurring in gonads that halves chromosome number from diploid (2n) to haploid (n), producing four genetically varied gametes.'},
      {term: 'Diploid (2n)', meaning: 'Having two complete matching sets of chromosomes (one paternal, one maternal)—46 in normal human body cells.'},
      {term: 'Haploid (n)', meaning: 'Having a single unpaired set of chromosomes—23 in human sperm and egg cells.'},
      {term: 'Crossing Over', meaning: 'Exchange of corresponding DNA segments between non-sister chromatids of homologous chromosomes during Prophase I of meiosis.'},
      {term: 'Cytokinesis', meaning: 'The physical division of the cell cytoplasm into separate daughter cells following nuclear division.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'The Four Stages of Mitosis (PMAT)',
        paragraphs: [
          'Mitosis operates in somatic (body) cells for growth, tissue repair, replacement of worn skin/blood cells, and asexual reproduction:',
        ],
        bullets: [
          'Prophase: Chromatin condenses into visible X-shaped duplicated chromosomes (two sister chromatids joined at a centromere); nuclear membrane dissolves; spindle fibres form.',
          'Metaphase: Chromosomes line up single-file neatly along the MIDDLE (equator) of the cell attached to spindle fibres.',
          'Anaphase: Centromeres split; spindle fibres shorten and pull identical sister chromatids APART toward opposite poles.',
          'Telophase: New nuclear membranes wrap around each chromosome cluster; chromosomes uncoil. Cytokinesis pinches animal cells (cleavage furrow) or builds a cell plate in plants.',
        ],
      },
      {
        heading: 'Meiosis I & II: Halving Chromosomes & Creating Variation',
        paragraphs: [
          'Meiosis completes TWO consecutive divisions after just ONE DNA replication, slashing chromosome number in half (2n → n):',
        ],
        bullets: [
          'Prophase I (Synapsis & Crossing Over): Homologous chromosomes pair closely (bivalents) and swap DNA segments at chiasmata—shuffling parental alleles!',
          'Metaphase I & Anaphase I (Reduction): Homologous PAIRS align on the equator and separate to opposite poles (independent assortment mixes maternal/paternal chromosomes randomly). Sister chromatids stay joined.',
          'Meiosis II (Prophase II → Telophase II): Proceeds much like mitosis, pulling sister chromatids apart to yield FOUR genetically distinct haploid (n) gametes.',
        ],
      },
      {
        heading: 'Errors in Cell Division: Cancer & Non-Disjunction',
        paragraphs: [
          'Strict checkpoints normally police DNA accuracy; failures can cause serious human conditions:',
        ],
        bullets: [
          'Uncontrolled mitosis produces malignant tumours (cancer) that invade healthy tissues and metastasize through blood or lymph.',
          'Non-disjunction (failure of homologous chromosomes to separate during meiosis) yields gametes with an extra or missing chromosome—for example, Trisomy 21 causes Down syndrome (47 chromosomes instead of 46).',
        ],
      },
    ],
    typesList: [
      {name: 'Mitosis', description: 'One division; yields 2 identical diploid (2n) daughter cells; no crossing over.', example: 'Root-tip meristems, skin replacement, embryo growth.'},
      {name: 'Meiosis', description: 'Two divisions (I & II); yields 4 genetically varied haploid (n) gametes.', example: 'Sperm in testes, ova in ovaries, pollen & ovules in flowers.'},
      {name: 'Animal Cytokinesis', description: 'Cleavage furrow pinches cell membrane inward from outside.', example: 'Dividing human white blood cell progenitor.'},
      {name: 'Plant Cytokinesis', description: 'Golgi vesicles assemble a rigid cell plate growing outward from the centre.', example: 'Dividing onion root-tip cell.'},
    ],
    characteristics: [
      'DNA replication ALWAYS occurs once during Interphase—NEVER between Meiosis I and Meiosis II.',
      'In Mitosis, chromosomes align singly at the equator; in Metaphase I of Meiosis, homologous PAIRS align together.',
      'Human somatic cells contain 2n = 46 chromosomes (23 pairs); human gametes contain n = 23.',
    ],
    advantages: [
      'Mitosis guarantees genetic stability so every liver, nerve, or leaf cell carries the exact instructions needed.',
      'Meiosis maintains constant chromosome number across generations while crossing over + independent assortment fuel evolution.',
    ],
    disadvantages: [
      'Errors in mitotic checkpoints trigger cancerous tumours.',
      'Meiotic non-disjunction leads to genetic disorders such as Down syndrome (Trisomy 21) or Klinefelter syndrome (XXY).',
    ],
    table: {
      title: 'Comprehensive Comparison: Mitosis vs Meiosis',
      headers: ['Feature', 'Mitosis', 'Meiosis'],
      rows: [
        ['Site of Occurrence', 'Somatic (body) cells & meristems', 'Reproductive gonads (testes, ovaries, anthers)'],
        ['Number of Divisions', 'ONE division', 'TWO consecutive divisions (Meiosis I & II)'],
        ['Daughter Cells Formed', '2 daughter cells', '4 daughter cells (gametes/spores)'],
        ['Chromosome Number', 'Maintained (2n → 2n)', 'Halved (2n → n)'],
        ['Crossing Over', 'Does NOT occur', 'Occurs in Prophase I (chiasmata)'],
        ['Genetic Identity', 'Identical clones of parent', 'Genetically unique / varied'],
      ],
    },
    diagram: {
      title: 'Chromosome Count Comparison: Mitosis vs Meiosis (2n = 4)',
      ascii:
        '      MITOSIS (Growth)               MEIOSIS (Gametes)\n' +
        '         [ 2n = 4 ]                    [ 2n = 4 ]\n' +
        '             |                             |   (Meiosis I: pairs split)\n' +
        '      +------+------+               +------+------+\n' +
        '      |             |               |             |\n' +
        '  [ 2n = 4 ]    [ 2n = 4 ]      [ n = 2 ]     [ n = 2 ]\n' +
        '  (2 identical clones)             /  \\          /  \\  (Meiosis II)\n' +
        '                                [n=2][n=2]    [n=2][n=2] (4 varied gametes)',
      description: 'Mitosis copies and preserves diploid count (2n → 2n); meiosis halves chromosome number across two divisions (2n → n) after crossing over.',
    },
    workedExamples: [
      {
        problem: 'A flowering plant species has 2n = 16 chromosomes in its leaf cells. State the exact chromosome number found in: (a) a root-tip cell undergoing mitosis, (b) a mature pollen grain nucleus, and (c) the zygote right after fertilization.',
        steps: [
          'Leaf and root-tip cells are somatic diploid cells → mitosis preserves 2n = 16.',
          'Pollen grains carry haploid male gametes produced by meiosis → n = 16 ÷ 2 = 8.',
          'Fertilization fuses haploid sperm (8) + haploid egg (8) → diploid zygote 2n = 16.',
        ],
        answer: '(a) Root-tip cell = 16 chromosomes; (b) Pollen grain nucleus = 8 chromosomes; (c) Zygote = 16 chromosomes.',
      },
    ],
    keyPoints: [
      'PMAT mnemonic: Prophase (Pack), Metaphase (Middle), Anaphase (Apart), Telophase (Two nuclei).',
      'Mitosis = 2 identical diploid (2n) cells; Meiosis = 4 varied haploid (n) gametes.',
      'Crossing over happens ONLY during Prophase I of meiosis—major source of variation.',
      'DNA replicates during Interphase, NOT between Meiosis I and II.',
      'Without meiosis, chromosome count would double every single generation!',
    ],
    topicSummary:
      'Mitosis drives growth, wound healing, and asexual reproduction by producing two genetically identical diploid cells via PMAT. Meiosis operates inside reproductive organs across two divisions—incorporating crossing over and independent assortment—to generate four unique haploid gametes and preserve species chromosome counts.',
    practiceQuestions: [
      {question: 'Name the four phases of mitosis in exact sequence and state one key event happening in each.', answer: 'Prophase (chromosomes condense & nuclear envelope breaks down), Metaphase (chromosomes align at equator), Anaphase (sister chromatids separate to opposite poles), Telophase (new nuclear envelopes form around daughter nuclei).'},
      {question: 'State five differences between mitosis and meiosis.', answer: 'Site (body cells vs gonads), divisions (1 vs 2), daughter cells (2 vs 4), chromosome count (2n→2n vs 2n→n), crossing over (absent vs present in Prophase I), genetic identity (identical vs varied).'},
      {question: 'Why is crossing over in Prophase I biologically significant?', answer: 'It exchanges DNA segments between homologous chromosomes, creating fresh allele combinations (genetic variation) that aid adaptation and evolution.'},
      {question: 'What would happen to human chromosome number after three generations if gametes formed by mitosis instead of meiosis?', answer: 'Chromosome number would double every generation: 46 → 92 → 184 → 368 chromosomes, causing immediate fatal cell abnormalities.'},
      {question: 'An onion cell has 16 chromosomes. How many chromosomes are present in each daughter cell after (a) mitosis, (b) meiosis I, and (c) meiosis II?', answer: '(a) 16 chromosomes, (b) 8 chromosomes (each still doubled as sister chromatids), (c) 8 single chromosomes.'},
      {question: 'Distinguish between cytokinesis in an animal cell and a plant cell.', answer: 'Animal cells pinch inward via a cleavage furrow in the flexible membrane; plant cells lay down a rigid cell plate from the centre outward to form a new cell wall.'},
    ],
  },
  {
    id: 'ss2-bio-8',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'biology',
    order: 18,
    title: 'Aquatic & Terrestrial Ecological Succession',
    summary:
      'Primary vs secondary succession, pioneer species (lichens, mosses), sere stages, bare rock and pond-to-forest hydrosere pathways, and climax community stability.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Leave a freshly paved tarmac road, a bare granite quarry, or a shallow muddy pond completely untouched for fifty years and nature quietly takes over. First come microscopic lichens cracking stone into dust; then weeds, grasses, shrubs, and finally towering forest trees. That predictable, stepwise replacement of plant and animal communities is ecological succession.',
    definitions: [
      {term: 'Ecological Succession', meaning: 'The gradual, orderly, natural replacement of simpler plant and animal communities by more complex ones in an area over time until stability is reached.'},
      {term: 'Primary Succession', meaning: 'Succession starting on completely bare, lifeless surfaces with NO pre-existing soil or seeds—such as newly cooled volcanic lava, bare rock, or sand dunes.'},
      {term: 'Secondary Succession', meaning: 'Succession occurring in an area where a previous community was disturbed or cleared (by fire, farming, or logging) but fertile soil and dormant seeds remain.'},
      {term: 'Pioneer Species', meaning: 'The first hardy colonizing organisms (such as lichens, algae, or mosses) able to survive extreme harsh conditions on bare substrate and initiate soil formation.'},
      {term: 'Sere (Seral Stage)', meaning: 'Each temporary intermediate community during succession that gradually alters the environment for the next arriving stage.'},
      {term: 'Climax Community', meaning: 'The final, stable, self-perpetuating mature community (such as tropical rainforest) in long-term equilibrium with local climate and soil.'},
      {term: 'Hydrosere', meaning: 'An aquatic ecological succession transforming an open freshwater pond or lake gradually into marsh, meadow, and dry woodland.'},
      {term: 'Xerosere', meaning: 'A terrestrial succession starting on dry bare rock or shifting sand with extremely scarce moisture.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Primary Succession on Bare Rock (Xerosere)',
        paragraphs: [
          'Because no soil exists initially, primary succession unfolds slowly over centuries:',
        ],
        bullets: [
          'Stage 1 — Pioneers (Crustose lichens & blue-green algae): Survive scorching sun and drought; secrete weak acids that etch rock minerals and trap wind-blown dust.',
          'Stage 2 — Mosses & tiny ferns: Thin primitive soil builds up from dead lichens; mosses hold moisture like sponges.',
          'Stage 3 — Herbaceous weeds & grasses: Deeper humus layer supports fibrous roots that crack rocks wider and attract insects and worms.',
          'Stage 4 — Shrubs & woody bushes: Shade out shorter sun-loving grasses; drop thick leaf litter boosting soil fertility.',
          'Stage 5 — Climax Forest: Tall hardwood trees (e.g. iroko/mahogany in southern Nigeria) cast deep shade, maintain humid microclimate, and sustain complex food webs.',
        ],
      },
      {
        heading: 'Hydrosere: Pond Turning Slowly into Woodland',
        paragraphs: [
          'Over decades, trapped silt and rotting vegetation gradually shallow a freshwater pond from edge to centre:',
        ],
        bullets: [
          'Submerged aquatic plants (Elodea, Ceratophyllum) → Floating plants (water lily, duckweed, water lettuce) → Emergent reeds & sedges (papyrus, bullrushes) → Marsh grasses → Dry savanna shrubs → Climax forest trees.',
        ],
      },
    ],
    typesList: [
      {name: 'Primary Succession', description: 'Starts from zero soil (bare rock, volcanic ash, new mudbank); very slow (hundreds of years).', example: 'Colonization of bare granite inselberg rock in Jos/Idanre.'},
      {name: 'Secondary Succession', description: 'Starts on intact soil after farming, logging, or bushfire; much faster (years to decades).', example: 'Abandoned cassava farm regrowing back into thick secondary bush.'},
      {name: 'Hydrosere', description: 'Succession starting inside open aquatic freshwater habitat progressing toward land.', example: 'Silted village pond turning gradually into swamp marsh.'},
      {name: 'Xerosere', description: 'Succession starting on dry bare rock or sandy ground.', example: 'Shifting dunes along coastal lagoon edges.'},
    ],
    characteristics: [
      'As succession progresses: total biomass increases, soil depth/humus rises, species diversity grows, and food webs shift from simple chains to intricate networks.',
      'Each seral stage subtly changes light, moisture, and soil—often making the site LESS suitable for itself and MORE suitable for its successor!',
      'Climax communities vary by climate zone: rainforest in Wet South Nigeria vs Guinea/Sudan savanna in drier North Nigeria.',
    ],
    advantages: [
      'Natural succession heals scarred mining pits, burned bushlands, and abandoned farms back into living ecosystems without human planting.',
      'Increasing root cover and leaf litter steadily lower soil erosion and trap rainwater.',
    ],
    disadvantages: [
      'Early natural recovery takes decades to centuries—far slower than human destruction by illegal logging or strip mining.',
      'Unwanted invasive pioneers (like spear grass or water hyacinth) can choke ponds or farmland during disturbed succession.',
    ],
    table: {
      title: 'Comparison: Primary Succession vs Secondary Succession',
      headers: ['Feature', 'Primary Succession', 'Secondary Succession'],
      rows: [
        ['Starting Surface', 'Bare rock, lava, new sand (NO soil)', 'Cleared farmland, burnt forest (soil PRESENT)'],
        ['Organic Matter / Seeds', 'Absent initially', 'Humus, buried roots & dormant seeds remain'],
        ['Pioneer Organisms', 'Lichens, cyanobacteria, mosses', 'Fast annual weeds & grasses (e.g. Tridax, Siam weed)'],
        ['Speed / Duration', 'Very slow (100–1,000+ years)', 'Much faster (10–100 years)'],
        ['Example in Nigeria', 'Exposed granite rock outcrops (Zuma/Idanre)', 'Abandoned yam plot returning to bush fallow'],
      ],
    },
    diagram: {
      title: 'Hydrosere & Xerosere Progression Toward Climax Community',
      ascii:
        '  XEROSERE (Dry Rock):   Bare Rock -> Lichens -> Mosses -> Grass -> Shrubs -> CLIMAX FOREST\n' +
        '  HYDROSERE (Pond):      Open Water -> Submerged -> Floating -> Reeds -> Marsh -> CLIMAX FOREST\n' +
        '                         [Simple, low biomass] --------------------> [Complex, stable, high diversity]',
      description: 'Both aquatic and terrestrial pathways gradually build richer soil and deeper shade until reaching a stable regional climax community.',
    },
    workedExamples: [
      {
        problem: 'Explain why an abandoned cassava farm in Ondo State reverts to dense young forest within 15 years, whereas a bare granite quarry takes over 200 years to support trees.',
        steps: [
          'The abandoned farm undergoes SECONDARY succession: fertile topsoil, humus, moisture, microbes, and buried seeds/rootstocks already exist.',
          'The bare granite quarry undergoes PRIMARY succession: zero soil exists, so slow-growing lichens and mosses must first weather solid rock across centuries before trees can anchor roots.',
        ],
        answer: 'The abandoned farm undergoes fast secondary succession on intact seed-rich soil, while the granite quarry requires slow primary succession starting from bare lifeless rock.',
      },
    ],
    keyPoints: [
      'Primary = NO soil initially (slow, lichens first); Secondary = soil ALREADY present (fast, weeds first).',
      'Sere = intermediate stage; Climax = stable final balanced community.',
      'Hydrosere fills ponds inward: submerged → floating → reeds → marsh → trees.',
      'Diversity, soil depth, humus, and food-web complexity all INCREASE toward climax.',
      'Local rainfall determines whether climax is rainforest (south) or savanna (north).',
    ],
    topicSummary:
      'Ecological succession drives predictable ecosystem recovery as hardy pioneers gradually build soil, shade, and organic matter for more complex successors. Primary succession builds life from bare rock or water across centuries, while secondary succession rapidly reclaims disturbed farmland until reaching a balanced climax community.',
    practiceQuestions: [
      {question: 'Distinguish between primary succession and secondary succession with one example of each.', answer: 'Primary starts on bare lifeless substrate with no soil (e.g. bare rock or volcanic lava) and is slow; secondary occurs on disturbed land where soil and seeds remain (e.g. abandoned farm or burnt forest) and is much faster.'},
      {question: 'State the role of lichens as pioneer species on bare rock.', answer: 'Lichens withstand extreme heat and drought, secrete weak acids that chemically weather rock into mineral particles, and add organic humus upon dying to initiate soil formation.'},
      {question: 'Arrange the following hydrosere stages from earliest to climax: shrubs, floating plants, emergent reeds, submerged weeds, hardwood forest.', answer: 'Submerged weeds → floating plants → emergent reeds → shrubs → hardwood forest.'},
      {question: 'State three major changes that occur in biomass, soil depth, and species diversity as succession advances toward a climax community.', answer: 'Total living biomass increases, soil depth and humus content increase, and species diversity (food-web complexity) increases.'},
      {question: 'What is a climax community, and why is Nigeria’s climax vegetation different in Kano compared to Cross River?', answer: 'A climax community is a stable, mature self-sustaining ecosystem. Because Cross River has high year-round rainfall (>2,500 mm), its climax is tropical rainforest; Kano has lower seasonal rainfall (~800 mm), so its climax is Sudan savanna.'},
      {question: 'How does traditional bush fallowing make practical use of secondary succession?', answer: 'By resting tired farmland for several years so fast secondary weeds, shrubs, and legumes naturally drop organic litter, rebuild soil structure, restore nitrates, and suppress crop pests.'},
    ],
  },
  {
    id: 'ss2-bio-9',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'biology',
    order: 19,
    title: 'Pests, Diseases of Crops & Food Storage',
    summary:
      'Major Nigerian insect/vertebrate crop pests (weevils, locusts, stem borers, rodents), fungal/viral/bacterial crop diseases, modern food storage, and food preservation methods.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Growing a bumper harvest of maize, yam, or cowpea is only half the battle—weevils, rats, mould fungi, and rotting bacteria quietly destroy nearly 30–40% of harvested food across West Africa before it ever reaches the cooking pot! Understanding pest life cycles, plant pathogens, and proven storage and preservation techniques protects both farmers’ income and national food security.',
    definitions: [
      {term: 'Crop Pest', meaning: 'Any organism (insect, rodent, bird, nematode, or weed) that attacks growing crops or stored food, lowering yield, quality, or market value.'},
      {term: 'Vector', meaning: 'An insect or organism that transmits a disease-causing pathogen from one plant to another—for example, whiteflies spreading cassava mosaic virus.'},
      {term: 'Blight / Smut / Rust', meaning: 'Common fungal crop diseases appearing as dark leaf scorches, black powdery spore masses, or orange-brown pustules.'},
      {term: 'Biological Control', meaning: 'Managing pests using their natural living enemies—predators, parasites, or harmless pathogens—instead of toxic synthetic chemicals.'},
      {term: 'Food Preservation', meaning: 'Treating raw food by drying, salting, smoking, freezing, or canning to kill or halt spoilage microbes and extend shelf life.'},
      {term: 'Pasteurization', meaning: 'Heating liquid food like milk to a controlled temperature (~72°C for 15 seconds) and cooling fast to destroy pathogens without ruining taste.'},
      {term: 'Silo', meaning: 'A tall, airtight, waterproof cylindrical metal or concrete tower built for large-scale dry grain storage away from rodents and weevils.'},
      {term: 'Aflatoxin', meaning: 'A dangerous liver-damaging poison produced by Aspergillus mould growing on damp, poorly dried groundnuts and maize.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Major Categories of Crop Pests & Diseases in Nigeria',
        paragraphs: [
          'Pest mouthparts dictate how they injure crops and which control method hits them best:',
        ],
        bullets: [
          'Biting & chewing pests: Locusts, grasshoppers, leaf beetles, stem borers (maize), yam beetles—chew holes in leaves, bore stems, or hollow tubers.',
          'Piercing & sucking pests: Aphids, cotton stainers, whiteflies, mealybugs, capsids—suck sap, stunt plants, and inject destructive viral diseases.',
          'Stored-product & vertebrate pests: Maize/rice/bean weevils (Sitophilus, Callosobruchus), weaver birds (Quelea), bush rats, and grasscutters.',
          'Key Crop Diseases: Cassava Mosaic (virus via whitefly), Maize Streak (virus via leafhopper), Groundnut Rosette (virus via aphid), Cassava Bacterial Blight (bacteria), Black Pod of Cocoa & Maize Smut (fungi).',
        ],
      },
      {
        heading: 'Effective Food Storage Structures & Preservation Principles',
        paragraphs: [
          'Spoilage microbes (bacteria, yeasts, moulds) require moisture, warmth, oxygen, and neutral pH to multiply. Every preservation method removes one or more of those needs:',
        ],
        bullets: [
          'Sun-drying / Dehydration: Drops grain moisture below 12–13% so moulds and weevils cannot survive (maize, beans, pepper, fish).',
          'Salting & Sugaring (Osmosis): Draws water OUT of microbe cells so they shrivel and die (salted stockfish, jam, honey).',
          'Smoking & Curing: Combines heat drying with antiseptic smoke chemicals (catfish, meat, suya kilishi).',
          'Freezing & Refrigeration: Slows enzyme reactions and stops bacterial division (frozen chicken, fresh tomatoes, milk).',
          'Canning / Bottling & Airtight PICS bags: Heat-sterilizes food then seals out air and re-infection completely.',
          'Traditional vs Modern storage: Cribs/rhumbus/barns (cheap, local ventilation) vs airtight silos, cold rooms, and hermetic triple-layer bags.',
        ],
      },
    ],
    typesList: [
      {name: 'Cultural Control', description: 'Non-chemical farming habits that outsmart pests.', example: 'Crop rotation, early planting, weeding, burning infected stalks.'},
      {name: 'Biological Control', description: 'Releasing natural predators/parasites to suppress pest numbers.', example: 'Ladybirds eating aphids; cats guarding grain stores.'},
      {name: 'Chemical Control', description: 'Targeted use of insecticides, fungicides, or rodenticides.', example: 'Dusting seed grain with approved protectant; spraying cocoa black pod.'},
      {name: 'Physical / Mechanical Control', description: 'Hands-on traps, nets, barriers, or airtight storage.', example: 'Scarecrows, rodent traps, sealed hermetic grain bags.'},
    ],
    characteristics: [
      'Insect mouthparts predict damage: chewing insects leave ragged holes; sucking insects cause curling, yellowing, and mosaic patches.',
      'Triple-layer hermetic (PICS) bags suffocate bean weevils naturally by starving them of oxygen—with zero toxic pesticide.',
      'All viral plant diseases cannot be cured with fungicides; control focuses on resistant varieties and killing insect vectors.',
    ],
    advantages: [
      'Proper preservation stabilizes year-round food supply, prevents seasonal market gluts/shortages, and lowers post-harvest waste.',
      'Biological and hermetic controls avoid chemical poison residues on family meals.',
    ],
    disadvantages: [
      'Misuse of chemical pesticides poisons farmers, kills pollinating bees, pollutes streams, and triggers pest resistance.',
      'Damp storage silently breeds deadly carcinogenic aflatoxin moulds in groundnuts and maize.',
    ],
    table: {
      title: 'Common Nigerian Crop Diseases & Their Control',
      headers: ['Disease', 'Crop Affected', 'Pathogen Type', 'Vector / Spread', 'Key Control'],
      rows: [
        ['Cassava Mosaic', 'Cassava', 'Virus', 'Whitefly (Bemisia)', 'Plant resistant stems; roguing'],
        ['Groundnut Rosette', 'Groundnut', 'Virus', 'Aphids', 'Early planting; resistant seed'],
        ['Black Pod Disease', 'Cocoa', 'Fungus (Phytophthora)', 'Rain splash & humidity', 'Pruning, drainage, copper fungicide'],
        ['Maize Streak', 'Maize', 'Virus', 'Leafhopper', 'Resistant hybrid varieties'],
        ['Cassava Bacterial Blight', 'Cassava', 'Bacteria', 'Infected cuttings / tools', 'Clean cuttings; disinfect knives'],
      ],
    },
    diagram: {
      title: 'How Food Preservation Methods Stop Spoilage Microbes',
      ascii:
        '               [ BACTERIA / MOULD GROWTH NEEDS ]\n' +
        '       Moisture      Warmth       Oxygen      Neutral pH\n' +
        '          |             |            |             |\n' +
        '     Sun-Drying/    Freezing/     Canning /     Pickling/\n' +
        '      Salting       Cooling      Hermetic Bag    Vinegar',
      description: 'Every proven preservation method works by removing one essential requirement—water, warmth, oxygen, or safe pH—needed by spoilage microbes.',
    },
    workedExamples: [
      {
        problem: 'Explain why fresh beef heavily rubbed with salt keeps safe for weeks without a refrigerator, whereas unsalted beef rots within 24 hours in Lagos heat.',
        steps: [
          'Concentrated salt forms a strongly HYPERTONIC surface solution outside meat-spoiling bacteria.',
          'By osmosis, water flows rapidly OUT of bacterial cells into the salty brine, dehydrating and killing or halting the microbes.',
        ],
        answer: 'High salt concentration draws water out of spoilage bacteria by osmosis (plasmolysis), stopping their enzyme activity and reproduction.',
      },
    ],
    keyPoints: [
      'Chewing pests = holes/bored stems (locust, stem borer); Sucking pests = sap loss + viruses (aphid, whitefly).',
      'Viral crop diseases (Cassava Mosaic, Rosette) have no chemical cure—use resistant varieties & vector control.',
      'Damp maize/groundnuts breed deadly liver-toxic AFLATOXINS.',
      'Preservation removes moisture (drying/salting), warmth (freezing), oxygen (canning/hermetic bags), or neutral pH (pickling).',
      'Integrated Pest Management (IPM) combines cultural, biological, physical, and minimal safe chemical steps.',
    ],
    topicSummary:
      'Protecting Nigerian harvests from insects, rodents, and viral/fungal pathogens demands accurate pest identification and Integrated Pest Management. Drying, salting, smoking, freezing, pasteurization, and airtight silos/bags starve spoilage microbes and slash dangerous post-harvest losses.',
    practiceQuestions: [
      {question: 'State two examples each of biting/chewing crop pests and piercing/sucking crop pests.', answer: 'Chewing: locusts, grasshoppers, stem borers, yam beetles. Sucking: aphids, whiteflies, cotton stainers, mealybugs.'},
      {question: 'Why are piercing and sucking insects doubly harmful to crops compared to simple chewing insects?', answer: 'Besides draining plant sap directly, they act as vectors injecting destructive viral diseases such as Cassava Mosaic and Groundnut Rosette.'},
      {question: 'Define biological control and give two practical agricultural examples.', answer: 'Using natural predators or parasites to manage pest populations—e.g. ladybird beetles feeding on aphids, owls/cats controlling store rats.'},
      {question: 'Explain the scientific principle behind: (a) sun-drying maize, (b) salting fish, and (c) pasteurizing milk.', answer: '(a) Removes moisture microbes need; (b) Osmotically draws water out of bacteria (dehydration); (c) Controlled heat kills pathogens without destroying flavour or nutrients.'},
      {question: 'What is aflatoxin, and how can farmers prevent it in stored groundnuts?', answer: 'Aflatoxin is a toxic substance made by Aspergillus mould on damp stored nuts/grains. Prevent it by drying thoroughly to <12% moisture and storing in cool, dry, airtight containers.'},
      {question: 'State three advantages of airtight modern silos over traditional open mud barns.', answer: 'Keep out rats/birds/insects completely, block rain moisture/mould, allow bulk mechanized storage for long periods with minimal chemical residues.'},
    ],
  },
  {
    id: 'ss2-biology-t3-s1',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'biology',
    order: 20,
    title: 'Aquatic & Terrestrial Habitats',
    summary:
      'Detailed features and adaptive traits of marine, estuarine (brackish), freshwater, marsh, forest, grassland, and desert organisms.',
    readMinutes: 17,
    notes: [],
    introduction:
      'How does a mudskipper breathe both in salty creek mud and on tree roots while a camel crosses scorching dunes drinking only once a week? Every habitat—deep ocean trench, brackish lagoon, quiet lily pond, damp marsh, shady rainforest, or burning desert—demands a tailored toolkit of physical and behavioural adaptations.',
    definitions: [
      {term: 'Marine Habitat', meaning: 'High-salinity ocean and sea waters (~35 g dissolved salts per litre) covering over 70% of Earth’s surface.'},
      {term: 'Freshwater Habitat', meaning: 'Inland low-salinity (< 0.5‰) bodies of water such as rivers, streams (lotic/running), ponds, and lakes (lentic/standing).'},
      {term: 'Estuarine Habitat', meaning: 'A coastal transition zone (lagoon/delta) where freshwater rivers meet salty ocean tides creating fluctuating brackish salinity.'},
      {term: 'Hydrophyte', meaning: 'A water-adapted plant possessing air-filled spongy aerenchyma tissues, thin waxy cuticles, and poorly developed xylem (e.g. water lily, water lettuce).'},
      {term: 'Xerophyte', meaning: 'A drought-adapted desert plant conserving water with thick cuticles, sunken stomata, needle-like spines, and swollen water-storing stems (e.g. cactus, aloe).'},
      {term: 'Mesophyte', meaning: 'A land plant thriving under moderate average moisture conditions (e.g. maize, hibiscus, mango).'},
      {term: 'Lotic vs Lentic', meaning: 'Lotic describes fast-flowing water (rivers, streams); lentic describes calm standing water (ponds, lakes, pools).'},
      {term: 'Plankton', meaning: 'Microscopic floating algae (phytoplankton) and tiny drifting animals (zooplankton) forming the vital base of aquatic food webs.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Aquatic Habitats: Marine, Estuarine & Freshwater',
        paragraphs: [
          'Water density supports organism weight, moderates temperature swings, and shapes oxygen, light, and salt levels:',
        ],
        bullets: [
          'Marine zones: Intertidal (crabs, barnacles surviving crashing waves & drying tides), Neritic/pelagic sunlit surface (phytoplankton, sharks, tuna), Abyssal deep dark zone (extreme pressure, bioluminescent anglerfish).',
          'Estuaries (Lagos Lagoon, Niger Delta creeks): Daily tidal mixing shifts salinity, mud turbidity, and exposure. Organisms (oysters, periwinkles, mangroves, mudskippers) tolerate wide salt swings (euryhaline).',
          'Freshwater: Lower buoyancy and zero excess salt—freshwater amoebae use contractile vacuoles and tilapia excrete copious dilute urine to dump constantly entering osmosis water.',
        ],
      },
      {
        heading: 'Terrestrial Habitats & Key Plant/Animal Adaptations',
        paragraphs: [
          'Land life demands strong mechanical skeletons against gravity and strict barriers against drying out:',
        ],
        bullets: [
          'Marshes / Swamps: Permanently waterlogged anaerobic soil; plants use air spaces (aerenchyma) and tall slender stems (papyrus, reeds).',
          'Tropical Forest: Vertical layering creates intense light competition; climbers (lianas), epiphytes, buttress roots, arboreal monkey tails, and bright camouflaged tree frogs.',
          'Grassland / Savanna: Grazing herds (antelope), burrowing rodents, deep grass roots that regrow quickly after dry-season fires.',
          'Arid Desert: Scorching days & cold nights; camels store fat in humps, have broad cushioned feet, and produce concentrated urine; kangaroo rats survive without drinking liquid water.',
        ],
      },
    ],
    typesList: [
      {name: 'Marine Organisms', description: 'Live in high-salt ocean; face constant osmotic water loss out of body.', example: 'Shark, tuna, whale, red seaweed, starfish.'},
      {name: 'Estuarine Organisms', description: 'Tolerate wide fluctuating brackish salinity & shifting tides.', example: 'Mudskipper, periwinkle, mangrove crab, red mangrove.'},
      {name: 'Hydrophytes', description: 'Aquatic plants with spongy buoyancy tissue (aerenchyma) & upper-surface stomata.', example: 'Water lily (Nymphaea), water hyacinth, hornwort.'},
      {name: 'Xerophytes', description: 'Desert plants minimizing transpiration via spines, thick cuticle & sunken stomata.', example: 'Prickly pear cactus, agave, acacia.'},
    ],
    characteristics: [
      'Light fades rapidly with ocean depth; photosynthesis occurs only in the top sunlit euphotic zone (~0–200 m).',
      'Cold water dissolves MORE oxygen than warm water; fast churning streams hold richer O₂ than stagnant ponds.',
      'Marine bony fish drink seawater constantly and actively pump excess salt OUT through gill chloride cells.',
    ],
    advantages: [
      'Aquatic habitats offer buoyant support, stable temperatures, and abundant dissolved mineral salts.',
      'Terrestrial habitats provide far higher oxygen concentration (~21% in air vs <1% in water) and abundant bright sunlight.',
    ],
    disadvantages: [
      'Aquatic life faces limited light in deep/muddy water and rapidly dropping dissolved oxygen when water warms or gets polluted.',
      'Terrestrial life risks rapid dehydration, harsh temperature swings, and heavy gravity stress.',
    ],
    table: {
      title: 'Adaptive Comparison: Hydrophytes vs Mesophytes vs Xerophytes',
      headers: ['Structural Feature', 'Hydrophyte (Water)', 'Mesophyte (Normal Land)', 'Xerophyte (Desert)'],
      rows: [
        ['Waxy Cuticle', 'Very thin or absent', 'Moderate thickness', 'Very thick & shiny (waterproof)'],
        ['Stomata Position', 'Upper surface only (floating) or absent', 'Mostly lower surface', 'Deeply sunken in hairy pits'],
        ['Leaves', 'Broad floating OR finely dissected', 'Broad flat green blades', 'Reduced to tiny needles/spines'],
        ['Root System', 'Weak / reduced (anchorage only)', 'Well-branched moderate depth', 'Very deep taproot OR wide shallow'],
        ['Support / Air Tissue', 'Rich spongy aerenchyma (floats)', 'Normal xylem & collenchyma', 'Swollen water-storing parenchyma'],
      ],
    },
    diagram: {
      title: 'Comparison of Major Water Habitats by Salinity',
      ascii:
        '  [ FRESHWATER ]  -------->  [ ESTUARY / BRACKISH ]  -------->  [ MARINE / OCEAN ]\n' +
        '    < 0.5 g/L                  0.5 - 30 g/L (varies)               ~35 g/L salt\n' +
        '   River, Pond, Lake         Niger Delta, Lagos Lagoon            Atlantic Ocean',
      description: 'Salt concentration climbs sharply from inland freshwater rivers through tidal brackish estuaries into the open ocean.',
    },
    workedExamples: [
      {
        problem: 'Why are stomata located on the UPPER leaf surface of a floating water lily, absent on submerged pondweed, and buried inside hairy pits in a desert cactus?',
        steps: [
          'Water lily floats flat on water: lower surface touches liquid, so stomata sit on the UPPER air-exposed surface for gas exchange.',
          'Submerged pondweed exchanges dissolved O₂/CO₂ directly across its thin outer epidermis—no air pores needed.',
          'Desert cactus faces fierce drying winds: sunken hairy stomata trap a calm humid pocket around pores, slashing transpiration loss.',
        ],
        answer: 'Stomata placement matches exact air exposure and water conservation: upper-surface on floating lilies, absent on submerged plants, and deeply sunken on desert xerophytes.',
      },
    ],
    keyPoints: [
      'Lotic = running water (rivers); Lentic = standing water (ponds/lakes).',
      'Marine salinity ≈ 35 g/L; Freshwater < 0.5 g/L; Estuary = fluctuating brackish.',
      'Hydrophytes use aerenchyma to float; Xerophytes use spines/thick cuticles/sunken stomata to save water.',
      'Freshwater fish pass LOTS of dilute urine; Marine bony fish drink seawater & excrete salt via gills.',
      'Plankton drives almost every open aquatic food chain.',
    ],
    topicSummary:
      'Life thrives across marine, estuarine, freshwater, marsh, forest, grassland, and desert habitats through precise physiological and structural adaptations. Hydrophytes, mesophytes, and xerophytes illustrate how water supply sculpts leaf shape, cuticle thickness, root architecture, and stomata placement.',
    practiceQuestions: [
      {question: 'Distinguish between lotic and lentic freshwater habitats, giving two examples of each.', answer: 'Lotic habitats are flowing waters (rivers, streams, brooks); lentic habitats are standing calm waters (ponds, lakes, puddles).'},
      {question: 'State three special environmental challenges faced by organisms living inside an estuary such as Lagos Lagoon.', answer: 'Rapidly fluctuating salinity with tides, shifting muddy turbidity cutting sunlight, periodic drying/exposure at low tide, and strong wave/current action.'},
      {question: 'Give four structural adaptations of a desert xerophyte like cactus to minimize water loss.', answer: 'Leaves reduced to spines, very thick waxy cuticle, deeply sunken stomata in hairy pits, and swollen fleshy green stem for water storage and photosynthesis.'},
      {question: 'How does osmoregulation in a freshwater tilapia differ from that in a marine bony fish?', answer: 'Tilapia gains water constantly by osmosis so it rarely drinks and excretes large volumes of dilute urine; a marine fish loses water constantly so it drinks seawater and actively pumps excess salts out through its gills.'},
      {question: 'What is aerenchyma tissue, and why is it crucial for plants like water hyacinth?', answer: 'Spongy air-filled parenchyma tissue giving buoyancy so leaves float near sunlight and supplying oxygen down to submerged roots.'},
      {question: 'Explain why photosynthesis ceases below roughly 200 metres depth in the ocean.', answer: 'Water absorbs and scatters sunlight rapidly, so below the euphotic zone there is insufficient light energy to power photosynthesis.'},
    ],
  },
];
