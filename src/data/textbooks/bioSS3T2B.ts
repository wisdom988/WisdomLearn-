import type {LessonTopic} from '../../types';

export const BIO_SS3_T2B_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-biology-t2-s2',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'biology',
    order: 13,
    title: 'Sex Linkage, Blood Groups & Co-Dominance',
    summary:
      'XY sex determination, sex-linked recessive disorders (haemophilia, red-green colour blindness), sickle-cell co-dominance, heterozygote advantage against malaria, and lethal alleles.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Why are roughly 1 in 12 men red-green colour blind while fewer than 1 in 200 women are? And why does the sickle-cell allele (HbS) persist at high rates right across Nigeria’s malaria belt instead of vanishing? Sex-linked chromosomes, co-dominance, and heterozygote advantage hold the exact fascinating answers.',
    definitions: [
      {term: 'Autosome vs Sex Chromosome', meaning: 'Humans have 22 pairs of autosomes (body traits) plus 1 pair of sex chromosomes: XX (female) and XY (male).'},
      {term: 'Sex-Linked Gene', meaning: 'A gene located specifically on a sex chromosome (almost always the much larger X chromosome) showing unequal frequencies between males and females.'},
      {term: 'Carrier (Sex-Linked)', meaning: 'A healthy female heterozygous for an X-linked recessive allele (e.g. XᴴXʰ or XᴮXᵇ) who looks normal yet can pass the disorder to her sons.'},
      {term: 'Haemophilia', meaning: 'An X-linked recessive bleeding disorder where missing clotting factor VIII causes prolonged dangerous bleeding from minor cuts.'},
      {term: 'Colour Blindness', meaning: 'An X-linked recessive inability to distinguish red from green light due to defective retinal cone pigment.'},
      {term: 'Sickle-Cell Anaemia', meaning: 'An autosomal co-dominant blood disorder where mutated haemoglobin (HbS) bends red blood cells into brittle crescent shapes under low oxygen, blocking capillaries.'},
      {term: 'Heterozygote Advantage', meaning: 'When heterozygous carriers (AS) survive better than BOTH homozygotes (AA & SS)—AS resists severe Plasmodium falciparum malaria in West Africa!'},
      {term: 'Sex Determination', meaning: 'In humans, the FATHER’S sperm (carrying either X or Y) determines the baby’s biological sex (50:50 chance each pregnancy).'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Why Sons Inherit X-Linked Disorders Far More Often Than Daughters',
        paragraphs: ['The Y chromosome is tiny and carries almost NO counterpart alleles to X-linked genes:'],
        bullets: [
          'A male has only ONE X chromosome (XY) → if he inherits ONE defective recessive allele (XʰY), he has NO backup normal allele and MUST suffer haemophilia or colour blindness!',
          'A female has TWO X chromosomes (XX) → a healthy normal allele masks the defective copy (XᴴXʰ = normal carrier). To be affected, a girl must inherit TWO defective copies (XʰXʰ)—requiring BOTH a carrier mother AND an affected father!',
          'Crucial fact: A father passes his Y chromosome to sons and his X chromosome to daughters—so an affected father NEVER passes an X-linked disorder to his son!',
        ],
      },
      {
        heading: 'Co-Dominance & Malaria Selection in Sickle-Cell Trait (HbA / HbS)',
        paragraphs: ['Sickle-cell haemoglobin (HbS) differs from normal (HbA) by just ONE amino acid substitution (valine replacing glutamic acid):'],
        bullets: [
          'AA: Normal round red blood cells — vulnerable to fatal cerebral malaria.',
          'AS (Carrier / Co-dominant): Makes BOTH HbA and HbS; lives healthy normal life AND resists severe malaria multiplication (natural selection keeps HbS alive!).',
          'SS (Sickle-cell disease): Fragile sickle-shaped cells clog small blood vessels causing severe joint pain crises, jaundice, anaemia, and infections—managed with hydration, folic acid, malaria prevention, and specialist care.',
        ],
      },
    ],
    typesList: [
      {name: 'Human XY Sex System', description: 'XX = female; XY = male (male is heterogametic, 50:50).', example: 'Same in mammals & Drosophila fruit flies.'},
      {name: 'X-Linked Recessive', description: 'Carried on X chromosome; hits sons via carrier mothers.', example: 'Haemophilia, red-green colour blindness, Duchenne muscular dystrophy.'},
      {name: 'Co-Dominance', description: 'Both alleles show simultaneously without blending.', example: 'Blood group AB (IAIB); Roan cattle coat (red + white hairs); AS haemoglobin.'},
      {name: 'Lethal Allele Example', description: 'Double dose causes severe illness/early mortality without care.', example: 'HbSS sickle cell disease, yellow coat YY in mice.'},
    ],
    characteristics: [
      'Scientifically, it is biologically IMPOSSIBLE to blame a mother for only birthing girls—sperm carries the deciding X or Y chromosome!',
      'Every daughter of a colour-blind father (XᶜY) inherits his Xᶜ and becomes at least a carrier.',
      'In tropical Africa, AS carriers hold strong survival advantage against severe malaria, explaining why ~20–25% of Nigerians carry the AS genotype.',
    ],
    advantages: [
      'Knowing genotype (AA/AS/SS) BEFORE marriage prevents avoidable sickle-cell crises in children.',
      'AS heterozygote advantage historically saved millions of West Africans from fatal malaria.',
    ],
    disadvantages: [
      'Haemophilia risks fatal internal bleeding after dental extractions or sports injuries without clotting-factor therapy.',
      'Pre-marital ignorance of AS × AS cross risks brings immense family hardship and medical bills.',
    ],
    table: {
      title: 'Sex-Linked Cross Example: Carrier Mother (XᴴXʰ) × Normal Father (XᴴY)',
      headers: ['Gamete Cross', 'Genotype', 'Sex', 'Clinical Phenotype'],
      rows: [
        ['Xᴴ × Xᴴ', 'XᴴXᴴ', 'Female (25%)', 'Completely normal non-carrier daughter'],
        ['Xᴴ × Xʰ', 'XᴴXʰ', 'Female (25%)', 'Normal CARRIER daughter'],
        ['Y × Xᴴ', 'XᴴY', 'Male (25%)', 'Completely normal son'],
        ['Y × Xʰ', 'XʰY', 'Male (25%)', 'HAEMOPHILIAC son (affected!)'],
      ],
    },
    diagram: {
      title: 'Human Sex Determination Punnett Square (XX × XY)',
      ascii:
        '                Father (XY)\n' +
        '              +------+------+\n' +
        '              |  X   |  Y   |\n' +
        '    +---+-----+------+------+\n' +
        'Mom | X |     |  XX  |  XY  |   -> 50% Girl (XX)\n' +
        '(XX)+---+-----+------+------+   -> 50% Boy  (XY)\n' +
        '    | X |     |  XX  |  XY  |   [FATHER’S SPERM DECIDES!]\n' +
        '    +---+-----+------+------+',
      description: 'Eggs always carry X; half of sperm carry X and half carry Y, giving an independent 50% chance of boy or girl at every conception.',
    },
    workedExamples: [
      {
        problem: 'A woman with normal vision whose father was colour-blind marries a man with normal vision. Calculate the probability that: (a) a son is colour-blind, and (b) a daughter is colour-blind.',
        steps: [
          'Her father was colour-blind (XᶜY), so she MUST have inherited Xᶜ from him → she is a carrier (XᴺXᶜ).',
          'Her husband is normal (XᴺY).',
          'Cross XᴺXᶜ × XᴺY → XᴺXᴺ (normal girl), XᴺXᶜ (carrier girl), XᴺY (normal boy), XᶜY (colour-blind boy).',
          '(a) Among sons (XᴺY, XᶜY): 1/2 = 50% chance of colour-blind son. (b) Among daughters (XᴺXᴺ, XᴺXᶜ): 0% chance of colour-blind daughter.',
        ],
        answer: '(a) 50% chance a son is colour-blind; (b) 0% chance a daughter is colour-blind (though 50% chance she is a carrier).',
      },
    ],
    keyPoints: [
      'Father’s sperm (X or Y) ALWAYS determines the baby’s sex (50:50 independent chance).',
      'X-linked recessive traits hit males far more frequently because males have NO second X backup.',
      'An affected father passes X-linked traits to ALL daughters (carriers), NEVER to sons!',
      'Co-dominance: ABO group AB (IAIB), Roan cattle, and AS haemoglobin (HbA + HbS).',
      'Heterozygote advantage (AS resists malaria) maintains the sickle-cell gene in West Africa.',
    ],
    topicSummary:
      'Sex-linked inheritance explains why disorders like haemophilia and colour blindness strike males far more often via carrier mothers, while XY sperm segregation gives a 50:50 sex ratio determined by the father. Co-dominance and heterozygote advantage clarify ABO blood types and the persistence of AS sickle-cell trait across malaria zones.',
    practiceQuestions: [
      {question: 'Prove with a genetic cross why blaming a wife for having only daughters is scientifically wrong.', answer: 'A woman’s eggs are always X. A man’s sperm are 50% X and 50% Y. Crossing XX × XY yields 50% XX (girl) and 50% XY (boy)—the fertilizing sperm alone decides sex.'},
      {question: 'Why is haemophilia far more common in boys than in girls?', answer: 'It is X-linked recessive. Boys carry only one X chromosome, so a single recessive allele (XʰY) causes the disease; girls have two X chromosomes and usually stay normal carriers (XᴴXʰ).'},
      {question: 'Can a haemophiliac father pass haemophilia directly to his biological son? Explain.', answer: 'No. A father gives his Y chromosome—NOT his X chromosome—to every son. His defective Xʰ passes only to his daughters.'},
      {question: 'Why is the sickle-cell allele (HbS) still common in Nigeria despite SS disease being severe?', answer: 'Because AS heterozygotes enjoy strong natural protection against fatal malaria (heterozygote advantage), surviving and reproducing better than AA or SS in malaria-endemic zones.'},
      {question: 'Distinguish between X-linked inheritance and co-dominance with one example of each.', answer: 'X-linked genes sit on the X sex chromosome (haemophilia, colour blindness); co-dominance expresses two dominant alleles equally together (Blood Group AB or roan coat in cattle).'},
      {question: 'What exact single-base molecular defect turns normal haemoglobin (HbA) into sickle haemoglobin (HbS)?', answer: 'A point mutation substituting valine for glutamic acid inside the beta-globin protein chain, making red cells sickle under low oxygen.'},
    ],
  },
  {
    id: 'ss3-biology-t2-s3',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'biology',
    order: 14,
    title: 'DNA Structure, Replication & Mutation',
    summary:
      'Double helix Watson-Crick model, nucleotide subunits, Chargaff’s base-pairing rules (A=T, G≡C), semi-conservative DNA replication, protein synthesis (mRNA/tRNA), and mutations.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Packed inside the microscopic nucleus of almost every single cell in your body sits nearly two metres of coiled chemical ribbon—DNA—encoding every eye shade, enzyme, bone shape, and heartbeat instruction using just a four-letter alphabet: A, T, G, and C! Discover how this double helix copies itself faithfully, builds proteins, and occasionally mutates to spark either genetic disease or fresh evolution.',
    definitions: [
      {term: 'DNA (Deoxyribonucleic Acid)', meaning: 'The double-stranded helical nucleic acid carrying hereditary instructions for building and operating living organisms.'},
      {term: 'Nucleotide', meaning: 'The repeating monomer building block of DNA consisting of three parts: deoxyribose sugar, a phosphate group, and a nitrogenous base (A, T, G, or C).'},
      {term: 'Complementary Base Pairing', meaning: 'Strict hydrogen-bond matching holding DNA strands together: Adenine pairs strictly with Thymine (A = T), and Guanine pairs strictly with Cytosine (G ≡ C).'},
      {term: 'Semi-Conservative Replication', meaning: 'DNA copying process where each new double helix retains ONE original parent strand and ONE newly built complementary strand.'},
      {term: 'RNA (Ribonucleic Acid)', meaning: 'A single-stranded nucleic acid containing ribose sugar and Uracil (U) instead of Thymine (T), carrying code to build proteins.'},
      {term: 'Transcription & Translation', meaning: 'Transcription copies a DNA gene into messenger RNA (mRNA) inside the nucleus; Translation reads mRNA codons at ribosomes to chain amino acids into protein.'},
      {term: 'Mutation', meaning: 'A sudden random permanent change in DNA base sequence or chromosome structure/number.'},
      {term: 'Mutagen', meaning: 'Any physical or chemical agent increasing mutation rates—such as X-rays, UV sunlight, gamma radiation, benzene, or tobacco smoke.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'DNA vs RNA & Semi-Conservative Replication',
        paragraphs: ['During Interphase right before mitosis/meiosis, DNA unzips cleanly like a jacket zipper:'],
        bullets: [
          'Helicase enzyme breaks weak hydrogen bonds separating the two parent strands.',
          'DNA polymerase reads each exposed template strand and attaches matching free nucleotides (A↔T, G↔C).',
          'Result: Two identical double helices, each containing ONE old strand + ONE new strand (semi-conservative!).',
        ],
      },
      {
        heading: 'Gene Expression: From DNA Code to Living Protein',
        paragraphs: ['Every triplet of three DNA bases (codon) encodes one specific amino acid:'],
        bullets: [
          'Step 1 — Transcription (Nucleus): RNA polymerase builds single-stranded mRNA complementary to the DNA template (using Uracil U opposite Adenine A!).',
          'Step 2 — Translation (Ribosome in cytoplasm): mRNA codons slide across a ribosome; transfer RNA (tRNA) anticodons deliver exact matching amino acids linked by peptide bonds into a finished protein/enzyme!',
        ],
      },
      {
        heading: 'Types of Mutations: Gene vs Chromosomal',
        paragraphs: ['Most mutations are neutral or harmful, yet rare beneficial ones fuel evolution:'],
        bullets: [
          'Gene (Point) mutations: Change in ONE or few bases — substitution (e.g. sickle cell anaemia!), insertion, or deletion (frameshift scrambles every downstream amino acid!).',
          'Chromosomal mutations: Altered chromosome structure (deletion, inversion, translocation) OR abnormal chromosome count (aneuploidy e.g. Down syndrome = Trisomy 21, 47 chromosomes; polyploidy in crops like seedless watermelon & wheat!).',
        ],
      },
    ],
    typesList: [
      {name: 'Substitution (Point)', description: 'One base swapped for another; alters one codon.', example: 'Normal GAG → Mutant GTG triggers Sickle-Cell HbS.'},
      {name: 'Insertion / Deletion', description: 'Extra base added or dropped; causes devastating frameshift.', example: 'Shifts reading frame from mutation point onward.'},
      {name: 'Aneuploidy (Numerical)', description: 'Missing or extra single chromosome after non-disjunction.', example: 'Down syndrome (3 copies of chromosome 21 = 47 total).'},
      {name: 'Polyploidy', description: 'Whole extra complete chromosome sets (3n, 4n).', example: 'Giant high-yield bread wheat, seedless bananas & watermelons.'},
    ],
    characteristics: [
      'Chargaff’s Rule: In ANY double-stranded DNA, %A = %T and %G = %C (so %A + %G = 50%!).',
      'Adenine–Thymine holds 2 hydrogen bonds (A=T); Guanine–Cytosine holds 3 hydrogen bonds (G≡C).',
      'Only mutations in GAMETES (sperm/egg) pass to offspring; somatic skin mutations stay in that one person (e.g. skin cancer).',
    ],
    advantages: [
      'Beneficial mutations create raw new traits driving evolution, antibiotic discovery, and polyploid super-crops.',
      'DNA profiling accurately matches crime-scene samples, verifies paternity, and detects hereditary disorders early.',
    ],
    disadvantages: [
      'Harmful mutations trigger genetic diseases (sickle cell, haemophilia, albinism, Down syndrome) and uncontrolled cancers.',
      'Unprotected X-rays, ionizing radiation, and cigarette carcinogens damage DNA strands rapidly.',
    ],
    table: {
      title: 'Structural Comparison: DNA vs RNA',
      headers: ['Feature', 'DNA', 'RNA'],
      rows: [
        ['Number of Strands', 'Double-stranded helix', 'Single-stranded chain'],
        ['Five-Carbon Sugar', 'Deoxyribose', 'Ribose'],
        ['Nitrogenous Bases', 'A, T, G, C (Thymine!)', 'A, U, G, C (Uracil replaces T!)'],
        ['Main Cell Location', 'Nucleus (trace in mitochondria/chloroplast)', 'Made in nucleus; works in cytoplasm/ribosomes'],
        ['Primary Function', 'Long-term permanent genetic blueprint', 'Messenger & builder during protein synthesis'],
      ],
    },
    diagram: {
      title: 'DNA Base-Pairing Ladder & Transcription Flow',
      ascii:
        '  DNA:   A == T    -- (Transcription) -->   mRNA:  U - A - C - G ...\n' +
        '         G == C        (in nucleus)                 |\n' +
        '         T == A                             (Translation at Ribosome)\n' +
        '         C == G                                     v\n' +
        '  [Sugar-Phosphate Sides]                  [Amino Acid Chain -> PROTEIN]',
      description: 'DNA stores code permanently using A=T and G≡C pairs; mRNA copies the message using Uracil (U) to guide protein assembly at ribosomes.',
    },
    workedExamples: [
      {
        problem: 'A sample of double-stranded DNA contains 22% Cytosine (C). Calculate the exact percentage of Guanine (G), Adenine (A), and Thymine (T).',
        steps: [
          'By Chargaff’s base-pairing rule: %G = %C = 22%.',
          'Together, G + C = 22% + 22% = 44%.',
          'Remaining bases (A + T) = 100% − 44% = 56%.',
          'Since %A = %T → %A = 56% ÷ 2 = 28%, and %T = 28%.',
        ],
        answer: 'G = 22%, A = 28%, T = 28% (Check: 22 + 22 + 28 + 28 = 100%).',
      },
      {
        problem: 'Given a DNA template strand sequence: 3′-TAC GGA CCT-5′. Write both: (a) the complementary DNA strand, and (b) the transcribed mRNA strand.',
        steps: [
          'Complementary DNA uses A↔T, G↔C: ATG CCT GGA.',
          'mRNA substitutes U wherever DNA would place T: AUG CCU GGA.',
        ],
        answer: '(a) DNA: ATG CCT GGA; (b) mRNA: AUG CCU GGA.',
      },
    ],
    keyPoints: [
      'DNA pairing: A=T (2 H-bonds), G≡C (3 H-bonds). RNA replaces T with U!',
      'Chargaff’s Rule: %A = %T and %G = %C; total = 100%.',
      'Replication is SEMI-CONSERVATIVE (1 old + 1 new strand in each copy).',
      'Transcription (DNA→mRNA in nucleus) → Translation (mRNA→protein at ribosome).',
      'Only germline (gamete) mutations are inherited by future children.',
    ],
    topicSummary:
      'DNA’s double-helix code of A, T, G, and C replicates semi-conservatively and directs protein synthesis via mRNA transcription and ribosomal translation. Occasional gene or chromosomal mutations—triggered naturally or by mutagens—generate both genetic disorders and the raw variation powering evolution.',
    practiceQuestions: [
      {question: 'Name the three chemical subunits forming one single DNA nucleotide.', answer: 'A phosphate group, a 5-carbon deoxyribose sugar, and a nitrogenous base (Adenine, Thymine, Guanine, or Cytosine).'},
      {question: 'State four structural differences between DNA and RNA.', answer: 'Double vs single strand, deoxyribose vs ribose sugar, Thymine vs Uracil base, and permanent nuclear storage vs cytoplasmic protein synthesis roles.'},
      {question: 'If a double-stranded DNA molecule holds 18% Adenine, calculate the exact percentages of Thymine, Guanine, and Cytosine.', answer: 'T = 18%, A+T = 36%, so G+C = 64% → G = 32% and C = 32%.'},
      {question: 'Why is DNA replication described as "semi-conservative"?', answer: 'Because each newly formed double helix keeps one original conserved parent strand paired with one freshly synthesized complementary strand.'},
      {question: 'Transcribe the DNA template sequence ATG CGA TTC into its exact mRNA codon sequence.', answer: 'UAC GCU AAG.'},
      {question: 'Distinguish between a somatic mutation and a germline mutation.', answer: 'A somatic mutation happens in body cells (e.g. skin cancer) and dies with that individual; a germline mutation happens in gametes (sperm/egg) and passes to offspring.'},
    ],
  },
  {
    id: 'ss3-biology-t2-s4',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'biology',
    order: 15,
    title: 'Evolution, Natural Selection & Fossils',
    summary:
      'Five pillars of evidence supporting evolution: fossil record (palaeontology), comparative anatomy (homologous vs analogous, vestigial organs), embryology, biochemistry/DNA, and industrial melanism.',
    readMinutes: 17,
    notes: [],
    introduction:
      'How can biologists confidently trace whales back to ancient land-walking mammals or confirm that humans share ~98.8% of their DNA sequence with chimpanzees? Five independent lines of hard scientific evidence—buried fossils, matching bone blueprints, early embryos, shared molecular DNA, and real-time natural selection—all tell the exact same connected story.',
    definitions: [
      {term: 'Fossil', meaning: 'Preserved remains, cast, imprint, or hardened bones of ancient organisms buried inside sedimentary rock layers across geological eras.'},
      {term: 'Palaeontology', meaning: 'The scientific study of fossils to trace ancient life forms, extinct species, and evolutionary transitions over deep time.'},
      {term: 'Homologous Structures', meaning: 'Organs sharing the same basic ancestral bone plan yet adapted for DIFFERENT functions—proving divergent evolution (e.g. pentadactyl limb).'},
      {term: 'Analogous Structures', meaning: 'Organs serving a SIMILAR function with completely DIFFERENT evolutionary origins and internal structure—proving convergent evolution (e.g. bird wing vs insect wing).'},
      {term: 'Vestigial Organ', meaning: 'A tiny reduced remnant structure functional in ancient ancestors but largely useless in modern descendants (e.g. human appendix, coccyx tailbone, whale pelvic bone).'},
      {term: 'Divergent Evolution (Adaptive Radiation)', meaning: 'One ancestral species diversifying rapidly into multiple distinct shapes suited to different niches (e.g. Darwin’s Galápagos finches).'},
      {term: 'Convergent Evolution', meaning: 'Unrelated organisms independently evolving similar external shapes to solve the same environmental challenge (e.g. streamlined shark vs dolphin).'},
      {term: 'Industrial Melanism', meaning: 'Rapid rise of dark soot-camouflaged moths (Biston betularia) over pale forms inside soot-blackened industrial forests—natural selection caught live!'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Five Independent Lines of Evidence for Evolution',
        paragraphs: ['Each discipline confirms the same branching tree of life independently:'],
        bullets: [
          '1. Fossil Record (Stratigraphy): Deeper older rocks hold simple ancient organisms; shallower younger rocks hold complex modern forms. Transitional fossils like Archaeopteryx link feathered birds to toothed dinosaurs!',
          '2. Comparative Anatomy (Pentadactyl Limb): Human arm, bat wing, whale flipper, and horse leg ALL share the identical 5-digit bone pattern (humerus → radius/ulna → carpals → metacarpals → phalanges)!',
          '3. Comparative Embryology: Early fish, lizard, bird, and human embryos ALL exhibit temporary gill slits and tails before differentiating.',
          '4. Biochemistry & DNA Sequencing: Every organism uses the universal genetic code (DNA/ATP/ribosomes); closer relatives share far higher DNA/protein similarity (human vs chimp ≈ 98.8%).',
          '5. Biogeography & Live Examples: Isolated island species (Galápagos finches, Madagascar lemurs) radiate into unique niches; live bacteria evolve antibiotic resistance rapidly.',
        ],
      },
      {
        heading: 'Classic Case Study: Peppered Moth (Biston betularia)',
        paragraphs: ['One of the cleanest documented demonstrations of natural selection in action:'],
        bullets: [
          'Before Industrial Revolution: Pale speckled moths blended on clean lichen-covered bark; birds spotted & ate rare black mutants easily.',
          'During heavy coal soot pollution: Lichens died and trunks turned soot-black → pale moths stood out and got eaten → dark melanic moths survived and surged past 95%!',
          'After Clean Air laws returned lichens: Light pale moths surged right back again!',
        ],
      },
    ],
    typesList: [
      {name: 'Homologous (Divergent)', description: 'Same internal bone origin, different function.', example: 'Human hand (grasping), whale flipper (swimming), bat wing (flying).'},
      {name: 'Analogous (Convergent)', description: 'Different internal origin, same function.', example: 'Bird bony wing vs butterfly chitin wing.'},
      {name: 'Transitional Fossil', description: 'Holds mosaic traits linking two major animal groups.', example: 'Archaeopteryx (reptile teeth + bony tail AND bird feathers!).'},
      {name: 'Vestigial Organs', description: 'Shrunk ancestral leftovers.', example: 'Human coccyx (tailbone), wisdom teeth, appendix, python hind-leg spurs.'},
    ],
    characteristics: [
      'Sedimentary rocks stack chronologically: OLDEST fossils lie at the BOTTOM, youngest at the TOP (radiometric dating measures exact ages).',
      'Convergent evolution explains why dolphins (mammals) look outwardly like sharks (fish) despite totally separate ancestries.',
      'Darwin’s Galápagos finches illustrate adaptive radiation: varied beak shapes matching hard seeds, insects, cactus, or buds.',
    ],
    advantages: [
      'Fossil fuel exploration (petroleum geologists), vaccine updates (evolving flu/COVID strains), and biodiversity mapping all depend on evolutionary evidence.',
    ],
    disadvantages: [
      'Fossil records remain incomplete because soft-bodied organisms (worms, jellyfish) decay fast without fossilizing.',
    ],
    table: {
      title: 'Homologous Structures vs Analogous Structures',
      headers: ['Feature', 'Homologous Structures', 'Analogous Structures'],
      rows: [
        ['Ancestral Origin', 'SAME common ancestor', 'DIFFERENT unrelated ancestors'],
        ['Internal Structure', 'Identical bone/organ blueprint', 'Completely different anatomy'],
        ['External Function', 'Usually DIFFERENT jobs', 'SIMILAR job/function'],
        ['Evolution Type', 'Divergent evolution', 'Convergent evolution'],
        ['Examples', 'Bat wing, whale flipper, human arm', 'Bird wing vs insect wing; cactus vs euphorbia spines'],
      ],
    },
    diagram: {
      title: 'Pentadactyl Limb Divergence from One Ancestral Plan',
      ascii:
        '                 [ Common 5-Digit Vertebrate Ancestor ]\n' +
        '               /           |            |              \\\n' +
        '      [Human Arm]     [Bat Wing]   [Whale Flipper]  [Horse Leg]\n' +
        '      (grasping)       (flying)      (swimming)      (running)',
      description: 'Identical underlying bone patterns modified for radically different habitats confirm shared ancestry (divergent evolution).',
    },
    workedExamples: [
      {
        problem: 'Explain why Archaeopteryx is considered a crucial transitional fossil linking reptiles and birds.',
        steps: [
          'Reptilian traits: bony jaws armed with sharp teeth, long bony tail, clawed fingers on wings.',
          'Avian (bird) traits: true flight feathers, wishbone, and wings adapted for gliding/flying.',
          'Holding both features simultaneously shows birds evolved gradually from small feathered theropod dinosaurs.',
        ],
        answer: 'Archaeopteryx combines reptile teeth/claws/bony tail with true bird feathers—bridging ancient reptiles and modern birds.',
      },
    ],
    keyPoints: [
      'Homologous = SAME origin, different job (divergent); Analogous = DIFFERENT origin, same job (convergent).',
      'Pentadactyl limb (human, bat, whale, horse) is top evidence of shared ancestry.',
      'Archaeopteryx links reptiles and birds; Tiktaalik links fish and amphibians.',
      'Oldest fossils rest in the deepest sedimentary rock layers.',
      'Peppered moth & antibiotic resistance demonstrate natural selection live.',
    ],
    topicSummary:
      'Five converging evidence streams—fossils, homologous anatomy, shared early embryos, universal DNA biochemistry, and real-time examples like peppered moths—establish organic evolution as the unifying foundation of biology.',
    practiceQuestions: [
      {question: 'State four major independent sources of evidence supporting organic evolution.', answer: 'Fossil record (palaeontology), comparative anatomy (homologous & vestigial organs), comparative embryology, and biochemistry/DNA similarity (plus biogeography/live natural selection).'},
      {question: 'Distinguish between homologous and analogous structures, giving one clear example of each.', answer: 'Homologous share common origin/blueprint with different functions (human arm & bat wing); analogous perform the same job with different origins (bird wing & butterfly wing).'},
      {question: 'Define a vestigial organ and give three examples found in humans.', answer: 'A reduced ancestral remnant with little/no modern primary role—e.g. appendix, coccyx (tailbone), wisdom teeth, and tiny ear-moving muscles.'},
      {question: 'Why are sedimentary rock fossils generally arranged from simplest at the bottom to most complex near the top?', answer: 'Newer sediment layers continuously bury older layers below them, recording life’s gradual diversification from simpler ancient ancestors to modern complex organisms.'},
      {question: 'Explain how the Industrial Revolution changed peppered moth (Biston betularia) colour ratios in England.', answer: 'Coal soot killed pale bark lichens and blackened tree trunks, letting predators spot and eat pale moths while dark melanic moths stayed camouflaged and reproduced rapidly.'},
      {question: 'Why do soft-bodied animals like jellyfish rarely leave fossils behind?', answer: 'Soft flesh decomposes rapidly from bacteria and scavengers without hard bones, shells, or wood that mineralize slowly inside sediment.'},
    ],
  },
  {
    id: 'ss3-biology-t2-s5',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'biology',
    order: 16,
    title: 'Adaptation & Speciation Mechanisms',
    summary:
      'Allopatric vs sympatric speciation, geographic and reproductive isolating mechanisms (pre-zygotic & post-zygotic), stabilizing/directional/disruptive selection, and human evolution overview.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Start with one single squirrel population in a forest, carve a deep wide river canyon right down the middle for 50,000 years, and the two isolated groups drift so far apart in coat colour, diet, and mating calls that even if they meet again they can NEVER interbreed! That creative splitting of one species into two is speciation.',
    definitions: [
      {term: 'Species (Biological Concept)', meaning: 'A group of closely related organisms sharing similar features that can interbreed naturally to produce viable, FERTILE offspring.'},
      {term: 'Allopatric Speciation', meaning: 'Formation of new species after a physical geographic barrier (mountain, river, ocean, desert) splits one population into isolated halves.'},
      {term: 'Sympatric Speciation', meaning: 'Formation of new species INSIDE the exact same geographic area without physical barriers—often via polyploidy (plants) or mating preference shifts.'},
      {term: 'Reproductive Isolation', meaning: 'Biological barriers preventing two closely related populations from successfully interbreeding or producing fertile hybrid offspring.'},
      {term: 'Stabilizing Selection', meaning: 'Selection favouring the AVERAGE middle phenotype while weeding out extremes (e.g. average human birth weight ~3.2 kg).'},
      {term: 'Directional Selection', meaning: 'Selection pushing a population steadily toward ONE extreme phenotype as conditions shift (e.g. darker moths in soot, taller giraffes).'},
      {term: 'Disruptive Selection', meaning: 'Selection favouring BOTH opposite extremes while eliminating the average middle—often splitting a species in two!'},
      {term: 'Genetic Drift', meaning: 'Random chance shifts in allele frequencies inside very small isolated populations (founder effect or population bottleneck).'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Pre-Zygotic vs Post-Zygotic Isolating Mechanisms',
        paragraphs: ['Even when two emerging species live near each other, isolation guards keep their gene pools separate:'],
        bullets: [
          'Pre-zygotic (BEFORE fertilization): Behavioural isolation (different bird songs/mating dances), Temporal isolation (flowering in March vs July), Mechanical isolation (incompatible genitalia/flower shapes), Habitat isolation.',
          'Post-zygotic (AFTER fertilization): Hybrid inviability (embryo dies early), Hybrid sterility (e.g. Horse × Donkey → sterile MULE—so horse and donkey remain separate species!).',
        ],
      },
      {
        heading: 'How Allopatric Speciation Happens Step-by-Step',
        paragraphs: ['Geographic barriers kickstart new branches on the tree of life:'],
        bullets: [
          '1. One interbreeding population splits physically (flooded island, mountain rise, shrinking lake).',
          '2. Zero gene flow crosses the barrier.',
          '3. Different climates, predators, and random mutations act differently on each half.',
          '4. After thousands of generations, reproductive isolation evolves—two distinct species now exist even if the barrier disappears!',
        ],
      },
    ],
    typesList: [
      {name: 'Allopatric Speciation', description: 'Physical geographic separation stops gene flow.', example: 'Darwin’s Galápagos finches separated across ocean islands.'},
      {name: 'Sympatric Speciation', description: 'New species forms in SAME habitat via polyploidy or ecology.', example: 'Wheat & many flowering plants doubling chromosomes instantaneously.'},
      {name: 'Stabilizing Selection', description: 'Average middle survives best; narrows spread.', example: 'Human newborn birth weight (~3–3.5 kg survives far better than 1 kg or 6 kg).'},
      {name: 'Directional Selection', description: 'Shifts average cleanly toward one edge.', example: 'Bacteria shifting steadily toward higher antibiotic resistance.'},
    ],
    characteristics: [
      'A mule (horse × donkey) is strong and healthy yet STERILE—proving horses and donkeys are genuinely separate species!',
      'Small isolated founder populations experience strong genetic drift, speeding up differentiation.',
      'Polyploidy (instant chromosome doubling) generates brand-new plant species in just ONE single generation.',
    ],
    advantages: [
      'Speciation multiplies biodiversity, filling every ecological niche from deep oceans to snowy peaks.',
      'Reproductive barriers preserve finely tuned local adaptations from being diluted by mismatched hybrids.',
    ],
    disadvantages: [
      'Narrowly adapted endemic island species face catastrophic extinction risk when humans introduce cats, rats, or goats.',
    ],
    table: {
      title: 'Comparison of the Three Modes of Natural Selection',
      headers: ['Mode', 'Who Survives Best?', 'Effect on Bell Curve', 'Classic Example'],
      rows: [
        ['Stabilizing', 'Middle / Average form', 'Narrows tightly around peak', 'Human birth weight (~3.2 kg)'],
        ['Directional', 'One single extreme', 'Shifts whole curve left or right', 'Antibiotic resistance; dark moths'],
        ['Disruptive', 'BOTH extreme ends', 'Splits curve into TWO peaks', 'Finches with huge OR tiny beaks (no middle)'],
      ],
    },
    diagram: {
      title: 'Four-Step Allopatric Speciation Pathway',
      ascii:
        '  [One Population] --(River / Mountain Barrier)--> [Group A] | [Group B]\n' +
        '                                                   (adapt)   | (adapt)\n' +
        '                                                   (mutate)  | (mutate)\n' +
        '                                                       v     v\n' +
        '                        [No longer interbreed!] -> [Species 1]  [Species 2]',
      description: 'Physical isolation halts gene flow, letting mutation, drift, and distinct local selection forge two separate species.',
    },
    workedExamples: [
      {
        problem: 'A female horse (2n = 64) mates with a male donkey (2n = 62) to produce a strong, healthy mule (63 chromosomes). Explain why horses and donkeys are still classified as TWO separate species.',
        steps: [
          'The biological species concept requires hybrids to be BOTH viable AND fertile.',
          'The mule receives 32 horse + 31 donkey = 63 chromosomes (odd number!).',
          'During meiosis inside the mule, mismatched chromosomes cannot form neat homologous pairs, making viable gametes impossible → mule is STERILE (post-zygotic isolation).',
        ],
        answer: 'Although healthy, the 63-chromosome mule is sterile because unpaired chromosomes fail meiosis—confirming horse and donkey are separate species.',
      },
    ],
    keyPoints: [
      'Two organisms share a species ONLY if they naturally produce viable, FERTILE offspring.',
      'Allopatric = geographic barrier; Sympatric = SAME location (often polyploidy in plants).',
      'Mule sterility = classic post-zygotic reproductive isolation.',
      'Stabilizing (favours average), Directional (shifts one way), Disruptive (favours both extremes).',
      'Genetic drift alters allele ratios randomly inside tiny founder populations.',
    ],
    topicSummary:
      'Speciation splits unified populations into distinct species through geographic separation (allopatric), polyploidy/ecological shifts (sympatric), and pre-/post-zygotic reproductive barriers. Working alongside stabilizing, directional, and disruptive selection plus genetic drift, speciation drives Earth’s breathtaking biodiversity.',
    practiceQuestions: [
      {question: 'State the biological species definition and explain why a horse and donkey belong to different species.', answer: 'A species comprises organisms that interbreed naturally to yield viable, fertile offspring. Horse × donkey produces a sterile mule (63 chromosomes), proving post-zygotic reproductive isolation.'},
      {question: 'Distinguish between allopatric and sympatric speciation with one example each.', answer: 'Allopatric involves a physical geographic barrier (Galápagos finches on separate islands); sympatric occurs within the same area without physical separation (polyploid crop plants).'},
      {question: 'Give three examples of pre-zygotic reproductive isolating mechanisms.', answer: 'Behavioural isolation (different mating songs/dances), temporal isolation (breeding in different seasons), mechanical isolation (mismatched anatomy), and habitat isolation.'},
      {question: 'Contrast stabilizing selection and directional selection with one clear example each.', answer: 'Stabilizing favours the average intermediate (human birth weight ~3.2 kg); directional shifts toward one extreme (bacteria evolving antibiotic resistance or dark moths in soot).'},
      {question: 'What is genetic drift, and in what size population is its effect strongest?', answer: 'Random chance fluctuations in allele frequency unrelated to fitness—strongest inside very small isolated populations (founder effect/bottlenecks).'},
      {question: 'Explain why sudden polyploidy creates new species faster in plants than in mammals.', answer: 'Plants tolerate extra whole chromosome sets easily and can self-pollinate or propagate vegetatively to establish fertile new lines immediately.'},
    ],
  },
];
