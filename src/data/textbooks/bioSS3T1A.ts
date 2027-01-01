import type {LessonTopic} from '../../types';

export const BIO_SS3_T1A_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-bio-1',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'biology',
    order: 1,
    title: 'Genetics & Mendelian Inheritance',
    summary:
      'Foundational genetics terms (gene, allele, genotype, phenotype, homozygous, heterozygous), Mendel’s two laws, test cross, back cross, and basic monohybrid genetic diagrams.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Why does one child inherit her father’s dimples and blood group while her brother has their mother’s curly hair and genotype? In the 1860s, an Austrian monk named Gregor Mendel counted thousands of pea plants in his monastery garden and unlocked the hidden mathematical rules governing heredity—proving that traits pass down in neat, predictable discrete units we now call genes.',
    definitions: [
      {term: 'Heredity', meaning: 'The transmission of biological characteristics and traits from parents to offspring through genes inside gametes.'},
      {term: 'Gene', meaning: 'A specific segment of DNA on a chromosome that codes for a particular protein or hereditary trait (such as tongue rolling or flower colour).'},
      {term: 'Allele', meaning: 'One of two or more alternative forms of the same gene occupying the exact same locus (position) on homologous chromosomes (e.g. T or t).'},
      {term: 'Genotype', meaning: 'The exact genetic constitution (pair of alleles) an organism carries for a trait—for example, TT, Tt, or tt.'},
      {term: 'Phenotype', meaning: 'The visible physical or biochemical expression of a genotype shaped by genes and environment (e.g. tall, dwarf, blood group O).'},
      {term: 'Homozygous vs Heterozygous', meaning: 'Homozygous means carrying two identical alleles (TT or tt); heterozygous means carrying two different alleles (Tt).'},
      {term: 'Dominant vs Recessive Allele', meaning: 'A dominant allele expresses itself in both homozygous and heterozygous states (TT, Tt); a recessive allele shows only when homozygous (tt).'},
      {term: 'Test Cross', meaning: 'Mating an organism showing a dominant phenotype (unknown TT or Tt) with a homozygous recessive partner (tt) to reveal its exact genotype.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Why Mendel Chose Garden Peas (Pisum sativum)',
        paragraphs: ['Mendel succeeded where earlier scientists failed because garden peas offered crisp experimental advantages:'],
        bullets: [
          'Clear contrasting traits with NO confusing blends: tall vs dwarf, round vs wrinkled seeds, yellow vs green cotyledons, purple vs white flowers.',
          'Fast life cycle producing large numbers of offspring for reliable statistical ratios.',
          'Easy control over self-pollination and deliberate cross-pollination using fine brushes and paper bags.',
        ],
      },
      {
        heading: 'Mendel’s First and Second Laws of Inheritance',
        paragraphs: ['These two foundational rules explain how genes travel inside meiosis:'],
        bullets: [
          'First Law — Law of Segregation: Every organism carries two alleles for each trait, which separate (segregate) cleanly during gamete formation so each gamete receives only ONE allele.',
          'Second Law — Law of Independent Assortment: Alleles of two or more different genes on separate chromosomes sort into gametes independently of one another during meiosis.',
        ],
      },
      {
        heading: 'Reading Standard F₁ and F₂ Monohybrid Ratios',
        paragraphs: ['Crossing pure-breeding tall (TT) × pure-breeding dwarf (tt):'],
        bullets: [
          'F₁ Generation: 100% heterozygous tall (Tt) — the recessive dwarf trait hides without disappearing.',
          'F₂ Generation (selfing Tt × Tt): Genotypic ratio = 1 TT : 2 Tt : 1 tt; Phenotypic ratio = 3 Tall : 1 Dwarf (75% tall, 25% dwarf).',
          'Carrier parents for a recessive disorder (like sickle cell trait AS × AS): 1 AA (25% normal) : 2 AS (50% carrier) : 1 SS (25% sickle cell disease).',
        ],
      },
    ],
    typesList: [
      {name: 'Complete Dominance', description: 'One allele completely masks the recessive allele inside the heterozygote.', example: 'Tall pea (Tt) looks identical to TT.'},
      {name: 'Monohybrid Cross', description: 'A genetic cross examining inheritance of ONE single trait at a time.', example: 'AA × SS or Tt × Tt.'},
      {name: 'Test Cross', description: 'Crossing unknown dominant phenotype with homozygous recessive (tt) to uncover hidden alleles.', example: 'If dwarf offspring appear, parent was Tt; if all tall, parent was likely TT.'},
      {name: 'Back Cross', description: 'Mating an F₁ hybrid back with one of its original parental genotypes.', example: 'Tt × TT or Tt × tt.'},
    ],
    characteristics: [
      'A homozygous parent (TT or tt) produces only ONE type of gamete (all T or all t).',
      'A heterozygous parent (Tt) produces TWO gamete types in equal 50:50 proportion (T and t).',
      'Every human child inherits half of its chromosomes (23) from the mother’s egg and half (23) from the father’s sperm.',
      'Recessive traits can skip an entire generation and reappear suddenly when two carriers marry.',
    ],
    advantages: [
      'Mendelian genetics enables accurate genetic counselling before marriage (e.g. AS + AS sickle cell screening).',
      'Selective breeding using Mendelian ratios lets farmers breed high-yielding, drought-tolerant maize and disease-resistant cattle.',
    ],
    disadvantages: [
      'Simple Mendelian laws do not directly fit traits controlled by many genes (polygenic height/skin tone) or strongly altered by nutrition.',
      'Close inbreeding to fix pure lines exposes harmful recessive genetic disorders.',
    ],
    table: {
      title: 'Summary of Standard Monohybrid Cross Outcomes',
      headers: ['Parental Cross', 'F₁ Genotypes', 'F₁ Phenotypic Ratio', 'Exam Significance'],
      rows: [
        ['TT × tt', '100% Tt', 'All Tall (4 : 0)', 'Pure-breeding parents; uniform F₁'],
        ['Tt × Tt', '1 TT : 2 Tt : 1 tt', '3 Tall : 1 Dwarf', 'Classic Mendelian F₂ ratio'],
        ['Tt × tt', '1 Tt : 1 tt', '1 Tall : 1 Dwarf (50:50)', 'Revealing test cross ratio'],
        ['AS × AS', '1 AA : 2 AS : 1 SS', '3 Normal : 1 Sickle Cell', '25% SS risk per pregnancy'],
        ['AA × AS', '1 AA : 1 AS', 'All healthy (0% SS)', 'Safe sickle-cell counselling'],
      ],
    },
    diagram: {
      title: 'Punnett Square: Sickle-Cell Carrier Cross (AS × AS)',
      ascii:
        '                 Mother (AS)\n' +
        '               +------+------+\n' +
        '               |  A   |  S   |\n' +
        '    +----+-----+------+------+\n' +
        '    |    |  A  |  AA  |  AS  |\n' +
        'Dad |    +-----+------+------+\n' +
        '(AS)|    |  S  |  AS  |  SS  |\n' +
        '    +----+-----+------+------+\n' +
        '    Outcome: 25% AA | 50% AS (carriers) | 25% SS',
      description: 'Each pregnancy between two sickle-cell carriers (AS × AS) carries an independent 1-in-4 (25%) chance of producing an SS child.',
    },
    workedExamples: [
      {
        problem: 'In humans, normal skin pigmentation (A) is dominant over albinism (a). Two normally pigmented parents have an albino child. Deduce the parents’ genotypes and calculate the probability that their next child will be albino.',
        steps: [
          'An albino child must be homozygous recessive (aa)—inheriting one (a) allele from the father and one (a) from the mother.',
          'Since both parents show normal skin yet carry (a), BOTH parents must be heterozygous carriers (Aa).',
          'Cross Aa × Aa → gametes (A, a) × (A, a) → offspring: AA, Aa, Aa, aa (1 : 2 : 1).',
          'Probability of next child being albino (aa) = 1 out of 4 = 25% (0.25).',
        ],
        answer: 'Both parents are heterozygous (Aa). Probability of next child being albino = 1/4 (25%).',
      },
    ],
    keyPoints: [
      'Genotype = internal allele letters (Tt); Phenotype = visible trait (Tall).',
      'Law of Segregation: allele pairs split cleanly into separate gametes during meiosis.',
      'Tt × Tt → Genotypic 1:2:1, Phenotypic 3:1.',
      'Test cross (unknown × tt): 1:1 split proves parent is heterozygous (Tt).',
      'Probability resets fresh with EVERY single pregnancy—having one SS child does not shield the next!',
    ],
    topicSummary:
      'Mendelian genetics explains how discrete genes and alleles segregate independently inside meiosis to shape visible phenotypes across generations. Mastering Punnett squares, test crosses, and ratios empowers accurate disease risk prediction (like sickle cell) and improved crop and livestock breeding.',
    practiceQuestions: [
      {question: 'Distinguish between genotype and phenotype, giving one human example.', answer: 'Genotype is the genetic makeup (e.g. AS or AA); phenotype is the observable trait produced (e.g. normal red blood cell shape or sickle cell anaemia).'},
      {question: 'State Mendel’s First Law of Inheritance (Law of Segregation).', answer: 'Genes occur in pairs controlling each trait, and these paired alleles separate cleanly during gamete formation so each gamete carries only one allele of each pair.'},
      {question: 'A pure black guinea pig (BB) is crossed with a white guinea pig (bb). Work out the F₁ and F₂ phenotypic and genotypic ratios.', answer: 'F₁: 100% Bb (all black). F₂ (Bb × Bb): Genotypic 1 BB : 2 Bb : 1 bb; Phenotypic 3 Black : 1 White.'},
      {question: 'What is a test cross and why is the recessive parent (tt) always used?', answer: 'Crossing a dominant-looking individual of unknown genotype with a homozygous recessive (tt). The recessive parent contributes only recessive alleles so any hidden recessive allele in the unknown parent shows up immediately in offspring.'},
      {question: 'Why should two AS genotype individuals understand the 25% SS probability before marriage?', answer: 'Because every single pregnancy carries an independent 1-in-4 chance of producing an SS child who faces painful sickle-cell crises and lifelong medical care.'},
      {question: 'Two tall pea plants produce 91 tall and 30 dwarf offspring. State the genotypes of both parents.', answer: 'Ratio is roughly 3 : 1 (91:30 ≈ 3:1), proving both parents are heterozygous tall (Tt × Tt).'},
    ],
  },
  {
    id: 'ss3-bio-2',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'biology',
    order: 2,
    title: 'Blood Groups & Rh Factor',
    summary:
      'ABO blood group genetics (multiple alleles IA, IB, IO), antigens and antibodies, transfusion compatibility table, Rhesus factor (Rh+/Rh−), and erythroblastosis foetalis.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Mixing two incompatible blood bags during emergency surgery can kill a patient within minutes as red blood cells clump solid and block vital brain and kidney vessels. Understanding the ABO blood group system and the Rhesus (Rh) factor turns life-or-death hospital matching and paternity testing into crystal-clear Mendelian science.',
    definitions: [
      {term: 'Antigen (Agglutinogen)', meaning: 'A specific protein/glycoprotein marker sitting on the outer membrane of red blood cells (e.g. Antigen A, Antigen B, or Rhesus D antigen).'},
      {term: 'Antibody (Agglutinin)', meaning: 'A defensive plasma protein that binds and clumps foreign antigens entering the blood (e.g. anti-A or anti-B antibodies).'},
      {term: 'Agglutination', meaning: 'The dangerous clumping together of mismatched red blood cells triggered when donor antigens react with recipient plasma antibodies.'},
      {term: 'Multiple Alleles', meaning: 'A gene with three or more distinct allele forms within a population—such as IA, IB, and IO controlling human ABO blood groups (any person still carries only two!).'},
      {term: 'Co-dominance', meaning: 'A condition where two dominant alleles (like IA and IB) express themselves equally and simultaneously inside the heterozygote (blood group AB).'},
      {term: 'Universal Donor (O−)', meaning: 'Blood group O Rh-negative carries NO A, B, or Rh antigens on its red cells, making emergency transfusion safer for nearly any recipient.'},
      {term: 'Universal Recipient (AB+)', meaning: 'Blood group AB Rh-positive contains NO anti-A, anti-B, or anti-Rh antibodies in plasma, letting it safely receive red cells from A, B, AB, or O.'},
      {term: 'Rhesus (Rh) Factor', meaning: 'An extra antigen (D antigen) present on red blood cells of Rh-positive (~85%) people and absent in Rh-negative (~15%) people.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Genetics of the ABO Blood Group System',
        paragraphs: [
          'Three alleles control human ABO blood type: IA and IB are co-dominant over each other, while both are completely dominant over IO:',
        ],
        bullets: [
          'Blood Group A: Genotypes IAIA or IAIO (has Antigen A; plasma carries anti-B antibody).',
          'Blood Group B: Genotypes IBIB or IBIO (has Antigen B; plasma carries anti-A antibody).',
          'Blood Group AB: Genotype IAIB (has BOTH Antigens A & B; plasma carries NO anti-A/B antibodies).',
          'Blood Group O: Genotype IOIO (has NO A or B antigens; plasma carries BOTH anti-A & anti-B antibodies).',
        ],
      },
      {
        heading: 'Rhesus Factor Incompatibility in Pregnancy (Erythroblastosis Foetalis)',
        paragraphs: [
          'Serious risk arises when an Rh-negative (rr) mother carries an Rh-positive (Rr) baby inherited from an Rh-positive father:',
        ],
        bullets: [
          'First pregnancy: Usually SAFE! During delivery, tiny drops of the baby’s Rh+ blood enter the mother’s bloodstream, sensitizing her immune system to manufacture anti-Rh antibodies.',
          'Second & later Rh+ pregnancies: Maternal anti-Rh antibodies cross the placenta and attack the unborn baby’s Rh+ red blood cells, causing haemolytic disease of the newborn (severe anaemia, jaundice, brain damage, or stillbirth).',
          'Modern prevention: Injecting the Rh− mother with Anti-D immunoglobulin (RhoGAM) right after birth or within 72 hours destroys stray foetal Rh+ cells BEFORE she forms permanent antibodies!',
        ],
      },
    ],
    typesList: [
      {name: 'Group A (IAIA / IAIO)', description: 'Surface Antigen A; plasma holds anti-B.', example: 'Can safely receive from A or O.'},
      {name: 'Group B (IBIB / IBIO)', description: 'Surface Antigen B; plasma holds anti-A.', example: 'Can safely receive from B or O.'},
      {name: 'Group AB (IAIB)', description: 'Both Antigens A & B; plasma holds NO A/B antibodies.', example: 'Universal recipient (AB+ can take red cells from all groups).'},
      {name: 'Group O (IOIO)', description: 'No A or B antigens; plasma holds BOTH anti-A & anti-B.', example: 'Universal donor (O− can donate red cells to all groups; can ONLY receive O!).'},
    ],
    characteristics: [
      'A blood group O baby (IOIO) can be born to a Group A mother (IAIO) and Group B father (IBIO) if both parents carry IO!',
      'During transfusions, ALWAYS match Donor ANTIGEN against Recipient ANTIBODY—never the reverse for packed red cells.',
      'Forensic/paternity testing can EXCLUDE a wrong father (e.g. AB father cannot have a Group O child), though it cannot prove paternity with 100% certainty alone (DNA testing does).',
    ],
    advantages: [
      'Safe blood grouping prevents fatal agglutination shocks during childbirth, trauma accidents, and surgery.',
      'Anti-D (RhoGAM) prophylaxis virtually eliminates Rhesus haemolytic disease in newborns.',
    ],
    disadvantages: [
      'Group O− individuals are precious universal donors yet can safely receive ONLY Group O− blood in emergencies.',
      'Unscreened transfusions risk transmitting HIV, Hepatitis B/C, and syphilis even when ABO groups match.',
    ],
    table: {
      title: 'ABO Blood Group Genetics & Transfusion Compatibility',
      headers: ['Blood Group', 'Possible Genotypes', 'RBC Antigen', 'Plasma Antibody', 'Can Receive From', 'Can Donate To'],
      rows: [
        ['A', 'IAIA, IAIO', 'Antigen A', 'Anti-B', 'A, O', 'A, AB'],
        ['B', 'IBIB, IBIO', 'Antigen B', 'Anti-A', 'B, O', 'B, AB'],
        ['AB', 'IAIB', 'Antigens A & B', 'NONE', 'A, B, AB, O', 'AB only'],
        ['O', 'IOIO', 'NONE', 'Anti-A & Anti-B', 'O only', 'A, B, AB, O'],
      ],
    },
    diagram: {
      title: 'Safe Red-Cell Transfusion Flow Arrow Map',
      ascii:
        '            +---[ Group O (Universal Donor) ]---+\n' +
        '            |                 |                 |\n' +
        '            v                 v                 v\n' +
        '       [ Group A ]       [ Group B ]            |\n' +
        '            \\                 /                 |\n' +
        '             v               v                  |\n' +
        '            [ Group AB (Universal Recipient) ]<-+',
      description: 'Arrows show safe donor → recipient flow. Every group can also safely donate to and receive from its own exact match (matching Rh factor too).',
    },
    workedExamples: [
      {
        problem: 'A man with blood group A marries a woman with blood group B. Their first child has blood group O. Prove how this is genetically possible and find the probability of their next child being blood group AB.',
        steps: [
          'Group O child has genotype IOIO → must inherit one IO allele from father and one IO allele from mother.',
          'Therefore, Father MUST be IAIO (heterozygous A) and Mother MUST be IBIO (heterozygous B).',
          'Cross IAIO × IBIO → gametes (IA, IO) × (IB, IO) → offspring: IAIB (AB), IAIO (A), IBIO (B), IOIO (O).',
          'Probability of blood group AB (IAIB) = 1/4 (25%).',
        ],
        answer: 'Both parents are heterozygous (IAIO × IBIO), allowing all four blood groups (A, B, AB, O) equally at 25% each. Probability of AB = 25%.',
      },
    ],
    keyPoints: [
      'IA and IB are CO-DOMINANT; IO is recessive to both.',
      'Universal Donor = O− (no A/B/Rh antigens); Universal Recipient = AB+ (no A/B/Rh antibodies).',
      'Matching rule: Donor’s RBC antigen must NEVER clash with Recipient’s plasma antibody.',
      'Rh− mother carrying second Rh+ baby risks erythroblastosis foetalis—prevented with Anti-D injection.',
      'An AB parent can NEVER have a biological Group O child.',
    ],
    topicSummary:
      'ABO blood groups illustrate multiple alleles and co-dominance, determining antigen-antibody compatibility essential for safe transfusions and paternity exclusion. Managing Rhesus (Rh) incompatibility with Anti-D immunoglobulin safeguards newborns from haemolytic disease.',
    practiceQuestions: [
      {question: 'Explain why blood group O is called the universal donor while blood group AB is called the universal recipient.', answer: 'Group O red cells lack both A and B antigens, so recipient anti-A/anti-B antibodies cannot clump them. Group AB plasma lacks both anti-A and anti-B antibodies, so it will not clump donor A, B, AB, or O red cells.'},
      {question: 'What happens if a blood group A patient accidentally receives a transfusion of blood group B?', answer: 'The patient’s anti-B plasma antibodies immediately attack and agglutinate (clump) the donor’s Antigen-B red blood cells, blocking capillaries and causing shock, kidney failure, or death.'},
      {question: 'Can a father of blood group AB and a mother of blood group O ever naturally produce a child of blood group AB or O? Prove with a genetic cross.', answer: 'Cross IAIB × IOIO → gametes (IA, IB) × (IO) → offspring are 50% IAIO (Group A) and 50% IBIO (Group B). Neither AB nor O is possible.'},
      {question: 'Why is the FIRST Rh-positive baby born to an Rh-negative mother usually completely healthy?', answer: 'Because the mother initially lacks anti-Rh antibodies; her blood only becomes sensitized when foetal Rh+ cells leak into her circulation during delivery—meaning antibodies attack only SUBSEQUENT Rh+ pregnancies.'},
      {question: 'How does Anti-D immunoglobulin (RhoGAM) protect future pregnancies for an Rh-negative mother?', answer: 'Given right after birth, Anti-D binds and clears any stray foetal Rh+ cells in the mother’s blood before her immune system builds permanent anti-Rh antibodies.'},
      {question: 'State two essential safety checks performed on donated blood besides ABO and Rh matching.', answer: 'Screening for blood-borne infections including HIV, Hepatitis B, Hepatitis C, and syphilis (plus cross-matching small serum/cell samples directly).'},
    ],
  },
  {
    id: 'ss3-bio-3',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'biology',
    order: 3,
    title: 'Variation & Adaptation',
    summary:
      'Morphological vs physiological variation, continuous vs discontinuous variation (with histogram examples), causes (genetic vs environment), and survival adaptations.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Look around your classroom: no two students—not even identical twins raised in the same home—are completely alike in every fingerprint, height, blood group, voice pitch, and ability to taste bitter chemicals! Those measurable differences within a species constitute biological variation—the essential raw material powering natural selection and survival adaptation.',
    definitions: [
      {term: 'Variation', meaning: 'The observable structural, physiological, or behavioural differences existing among individuals belonging to the exact same species.'},
      {term: 'Continuous Variation', meaning: 'Gradual measurable differences spanning an unbroken range between two extremes with many intermediate forms (e.g. human height, mass, skin shade).'},
      {term: 'Discontinuous Variation', meaning: 'Sharp distinct categories with NO intermediate forms between groups—usually controlled by a single gene (e.g. ABO blood group, tongue rolling, fingerprints).'},
      {term: 'Morphological Variation', meaning: 'Differences in external physical form, shape, size, or colour—such as height, foot length, ear lobe shape, or coat colour.'},
      {term: 'Physiological Variation', meaning: 'Differences in internal body chemistry, behaviour, or function—such as blood group, ability to roll tongue, PTC tasting, or metabolic rate.'},
      {term: 'Adaptation', meaning: 'An inherited structural, physiological, or behavioural trait enabling an organism to survive and reproduce successfully in its specific habitat.'},
      {term: 'Camouflage', meaning: 'Protective body colouration or pattern helping an animal blend seamlessly into its background to hide from predators or ambush prey.'},
      {term: 'Mimicry', meaning: 'A harmless species evolving to imitate the warning colours, shape, or sound of a dangerous/unpalatable species to scare away predators.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Sources of Variation: Genetics vs Environment',
        paragraphs: ['Differences arise from BOTH inherited DNA and lived environment:'],
        bullets: [
          'Genetic sources (heritable!): Crossing over during meiosis I, independent assortment of chromosomes, random fusion of sperm & egg, and sudden DNA mutation.',
          'Environmental sources (NOT heritable!): Nutrition (protein diet affects height), sunlight (darkens melanin), exercise (builds muscle), disease, and education.',
        ],
      },
      {
        heading: 'Types of Survival Adaptations Across Animals & Plants',
        paragraphs: ['Nature pairs clever structural, biochemical, and behavioural adaptations with every niche:'],
        bullets: [
          'Structural: Chameleon grasping feet & rotating eyes; eagle hooked beak & talons; cactus spines & thick cuticle; polar bear thick fat blubber.',
          'Physiological: Snakes producing venom; skunk foul spray; marine fish pumping out salt; camel kidney making super-concentrated urine.',
          'Behavioural: Nocturnal owls hunting cool nights; weaver birds weaving hanging nests; tilapia mouth-brooding fry; seasonal bird migration.',
          'Colour adaptations: Camouflage (stick insect, green mamba), warning/aposematic colouration (yellow-black wasp/dart frog), and countershading (fish dark on top, silver belly).',
        ],
      },
    ],
    typesList: [
      {name: 'Continuous Variation', description: 'Unbroken smooth range; bell-shaped normal distribution curve; strongly influenced by polygenes + environment.', example: 'Human height, body mass, leaf length, IQ score.'},
      {name: 'Discontinuous Variation', description: 'Clear discrete non-overlapping groups; bar chart; strictly genetic (not changed by diet).', example: 'Blood group (A/B/AB/O), sex (male/female), tongue rolling, detached vs attached earlobes.'},
      {name: 'Morphological Variation', description: 'Visible external body size, colour, or shape differences.', example: 'Fingerprints, skin colour, weight, nose shape.'},
      {name: 'Physiological Variation', description: 'Internal biochemical/functional/behavioural traits.', example: 'Blood clotting ability, haemophilia, PTC chemical taste sensitivity.'},
    ],
    characteristics: [
      'Even identical (monozygotic) twins share 100% identical DNA yet have DIFFERENT fingerprints formed randomly inside the womb!',
      'Continuous variation plots as a smooth bell-shaped normal curve; discontinuous variation plots as separate bars.',
      'Only genetic (heritable) variation passes to offspring—big biceps gained in a gym do NOT pass to your baby!',
    ],
    advantages: [
      'Variation ensures some individuals survive sudden plagues, droughts, or predators—preventing total extinction of the species.',
      'Unique human fingerprints, DNA profiles, and blood groups solve crimes, identify disaster victims, and verify paternity accurately.',
    ],
    disadvantages: [
      'Unfavourable genetic variations (e.g. sickle cell SS, albinism in intense UV sun, cystic fibrosis) reduce survival odds without medical support.',
    ],
    table: {
      title: 'Comparison: Continuous Variation vs Discontinuous Variation',
      headers: ['Feature', 'Continuous Variation', 'Discontinuous Variation'],
      rows: [
        ['Intermediates', 'Many smooth intermediate stages', 'NONE (sharp distinct categories)'],
        ['Genetic Control', 'Polygenic (many genes acting together)', 'Usually 1 single gene pair'],
        ['Effect of Environment', 'Strongly modified by diet/climate', 'Unchanged by environment'],
        ['Graph Shape', 'Smooth bell-shaped normal curve', 'Separate vertical bar chart'],
        ['Classic Examples', 'Height, body weight, leaf length', 'ABO blood group, sex, tongue rolling'],
      ],
    },
    diagram: {
      title: 'Normal Bell Curve (Continuous) vs Separate Bars (Discontinuous)',
      ascii:
        '   CONTINUOUS (Height)          DISCONTINUOUS (Blood Group)\n' +
        '          .--.                     |   |\n' +
        '        .´    `.                   |   |       |   |\n' +
        '      .´        `.                 |   |   |   |   |\n' +
        '   __´            `__            __+---+---+-+--+---+__\n' +
        '   Short   Avg   Tall              A   B   AB   O',
      description: 'Continuous traits cluster tightly around a middle average; discontinuous traits fall cleanly into separate groups with zero overlap.',
    },
    workedExamples: [
      {
        problem: 'Explain why human fingerprints are used by police and banks for biometric security, and classify whether fingerprint pattern is continuous or discontinuous variation.',
        steps: [
          'Every individual’s ridges (arches, loops, whorls) are formed uniquely by genetics + tiny womb micro-forces—even identical twins never share matching prints.',
          'Main fingerprint pattern classes (arch, loop, whorl) fall into distinct non-overlapping categories → discontinuous morphological variation.',
        ],
        answer: 'Fingerprints are unique, lifelong, and unforgeable. Their primary pattern classes represent discontinuous morphological variation.',
      },
    ],
    keyPoints: [
      'Continuous = smooth range, many genes + environment, bell curve (height, weight).',
      'Discontinuous = sharp categories, 1 gene, unaffected by environment, bar chart (blood group, sex).',
      'Fingerprints are unique even in identical twins!',
      'Camouflage hides; Warning colour advertises poison; Mimicry copies a dangerous species.',
      'Only genetic variation passes to offspring—environmentally acquired traits do not.',
    ],
    topicSummary:
      'Variation gives every species its vital diversity—expressed continuously (height, weight) or discontinuously (blood groups, sex) from genetic shuffling, mutation, and environment. Inherited structural, physiological, and behavioural adaptations match organisms precisely to their habitats and fuel evolutionary survival.',
    practiceQuestions: [
      {question: 'State four differences between continuous and discontinuous variation.', answer: 'Continuous has smooth intermediates, polygenic control, environmental influence, and a bell curve; discontinuous has no intermediates, usually single-gene control, no environmental change, and a bar chart.'},
      {question: 'Classify these human traits as continuous or discontinuous: (a) body mass, (b) ABO blood group, (c) tongue rolling, (d) foot length.', answer: '(a) Continuous, (b) Discontinuous, (c) Discontinuous, (d) Continuous.'},
      {question: 'State three genetic mechanisms that create variation during sexual reproduction.', answer: 'Crossing over in Prophase I of meiosis, independent assortment of homologous chromosomes, random fertilization of gametes (and spontaneous mutations).'},
      {question: 'Distinguish between camouflage and mimicry, giving one animal example for each.', answer: 'Camouflage blends body colour/shape into the surroundings (stick insect, chameleon); mimicry is a harmless organism copying the warning appearance of a harmful one (harmless hoverfly resembling a stinging wasp).'},
      {question: 'State two practical real-world uses of human variation in medicine and law enforcement.', answer: 'Blood typing matches safe transfusions; fingerprints and DNA profiling identify criminal suspects and verify paternity or disaster victims.'},
      {question: 'Why do identical twins raised in two different countries sometimes differ significantly in height and body weight?', answer: 'Although they share identical DNA, continuous traits like height and weight are strongly influenced by environmental factors such as nutrition, illness, and physical exercise.'},
    ],
  },
  {
    id: 'ss3-biology-t1-s1',
    classLevel: 'SS3',
    term: 'First Term',
    subject: 'biology',
    order: 4,
    title: 'Regulation of Internal Environment',
    summary:
      'Homeostasis, negative feedback loops, role of the liver (glycogenesis, deamination, detoxification), kidney water/pH balance, and thermoregulation by the hypothalamus.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Step from a chilly air-conditioned classroom out into blazing 38°C afternoon heat, eat a big plate of pounded yam, then sprint 400 metres—yet your blood temperature hovers right around 37°C, blood sugar stabilizes smoothly, and blood pH stays strictly near 7.4! Maintaining that steady inner ocean inside your body is homeostasis—your silent survival autopilot.',
    definitions: [
      {term: 'Homeostasis', meaning: 'The active maintenance of a nearly constant internal body environment (temperature, water, salt, glucose, pH) despite changing external conditions.'},
      {term: 'Negative Feedback', meaning: 'A self-correcting control loop where any rise or drop away from the normal set point triggers an opposite action returning the system to normal.'},
      {term: 'Deamination', meaning: 'Removal of the toxic nitrogen-containing amino group (–NH₂) from excess amino acids inside the liver to form ammonia, rapidly converted into safer urea.'},
      {term: 'Detoxification', meaning: 'Liver breakdown and neutralization of poisonous chemicals such as alcohol, excess drugs, and metabolic wastes into harmless forms excreted in urine.'},
      {term: 'Glycogenesis vs Glycogenolysis', meaning: 'Glycogenesis converts excess glucose → stored glycogen (driven by insulin); glycogenolysis breaks stored glycogen → glucose (driven by glucagon).'},
      {term: 'Ectotherm (Poikilotherm)', meaning: 'A cold-blooded animal (fish, frog, lizard, snake) whose internal temperature tracks surroundings; regulates heat behaviourally (basking/shade).'},
      {term: 'Endotherm (Homoiotherm)', meaning: 'A warm-blooded animal (birds, mammals) generating internal metabolic heat to hold a constant body temperature independent of weather.'},
      {term: 'Set Point', meaning: 'The ideal target value monitored by the brain/sensors—for example, 37°C core temperature or ~90 mg/dL fasting blood glucose.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'The Liver: Your Body’s Central Chemical Factory',
        paragraphs: ['Receiving nutrient-rich blood straight from the gut via the hepatic portal vein, the liver performs over 500 homeostatic jobs:'],
        bullets: [
          'Blood sugar regulation: Stores surplus glucose as insoluble glycogen; releases glucose back when fasting.',
          'Deamination & urea formation: Excess proteins cannot be stored! Liver strips amino groups → converts toxic ammonia + CO₂ → urea → carried by blood to kidneys for excretion.',
          'Detoxification: Breaks down alcohol, caffeine, toxins, and old prescription drugs.',
          'Bile manufacture & red-cell recycling: Breaks worn red cells into iron (reused) + bilirubin pigment (stored in gallbladder bile).',
          'Plasma protein & heat production: Synthesizes albumin, fibrinogen (clotting), and generates huge warmth sustaining 37°C.',
        ],
      },
      {
        heading: 'Hypothalamus Thermostat & Negative Feedback',
        paragraphs: ['If body temperature drifts even 1°C away from 37°C, the hypothalamus responds immediately:'],
        bullets: [
          'Too HOT: Vasodilation (surface blood vessels widen so blood radiates heat), heavy sweating (evaporation cools skin), hairs lie flat, reduced metabolic rate.',
          'Too COLD: Vasoconstriction (surface vessels narrow to save warm core blood), sweating stops, shivering (rapid muscle contractions generate heat), hairs stand upright trapping insulating air (goosebumps).',
        ],
      },
    ],
    typesList: [
      {name: 'Thermoregulation', description: 'Holding internal core temperature near 37°C via skin & hypothalamus.', example: 'Sweating under noon sun vs shivering in cold rain.'},
      {name: 'Glucoregulation', description: 'Keeping blood sugar stable using opposing pancreatic hormones (insulin & glucagon).', example: 'Insulin lowers spike after eating rice; glucagon rescues low fasting sugar.'},
      {name: 'Osmoregulation', description: 'Balancing blood water and dissolved salts using ADH and kidneys.', example: 'Dark concentrated urine when dehydrated vs clear dilute urine after drinking plenty.'},
      {name: 'Blood pH Buffering', description: 'Keeping blood strictly pH 7.35–7.45 via lungs (CO₂) and kidneys (H⁺/HCO₃⁻).', example: 'Fast breathing dumps acidic CO₂ after sprinting.'},
    ],
    characteristics: [
      'Negative feedback ALWAYS pushes a drifting condition back TOWARD normal—never further away.',
      'Deamination happens in the LIVER; urea filtration/excretion happens in the KIDNEY.',
      'Endotherms can stay active day and night across snow or desert—but burn far more food energy than ectotherms.',
    ],
    advantages: [
      'Stable 37°C temperature and pH 7.4 allow every enzyme in the body to run smoothly at peak efficiency without denaturing.',
      'Liver detoxification neutralizes daily dietary poisons before they reach sensitive brain tissue.',
    ],
    disadvantages: [
      'Maintaining constant internal heat forces mammals and birds to eat large daily food rations.',
      'Chronic alcohol abuse scars the liver (cirrhosis), wrecking detoxification and clotting control.',
    ],
    table: {
      title: 'Major Homeostatic Organs & Their Core Roles',
      headers: ['Organ', 'Variable Regulated', 'Main Correcting Mechanism'],
      rows: [
        ['Hypothalamus', 'Core temperature, thirst', 'Monitors blood; switches sweat, shiver & ADH'],
        ['Liver', 'Blood glucose, toxins, urea', 'Glycogenesis/glycogenolysis, deamination, detox'],
        ['Kidney', 'Water, salts (Na⁺/K⁺), pH', 'Ultrafiltration & ADH-guided reabsorption'],
        ['Pancreas', 'Blood glucose level', 'Secretes insulin (lowers) & glucagon (raises)'],
        ['Skin', 'Heat loss & protection', 'Vasodilation/constriction, sweat evaporation'],
        ['Lungs', 'Blood O₂, CO₂ & acidity', 'Alters breathing depth/rate via medulla'],
      ],
    },
    diagram: {
      title: 'Negative Feedback Loop: Body Temperature Control',
      ascii:
        '       Temp RISES >37°C -> [HYPOTHALAMUS] -> Vasodilation + Sweating -> Temp DROPS\n' +
        '                                ^                                           |\n' +
        '                                +------------ [37°C NORMAL] <---------------+\n' +
        '       Temp DROPS <37°C -> [HYPOTHALAMUS] -> Vasoconstriction + Shivering -> Temp RISES',
      description: 'Whenever blood temperature moves off the 37°C set point, opposing skin and muscle responses swiftly steer it back to normal.',
    },
    workedExamples: [
      {
        problem: 'Distinguish clearly between the exact role of the LIVER and the exact role of the KIDNEY in handling excess protein eaten in a suya dinner.',
        steps: [
          'The gut digests excess protein into amino acids absorbed to the liver via the hepatic portal vein.',
          'The BODY cannot store extra amino acids, so the LIVER performs deamination—converting toxic ammonia into urea.',
          'Blood carries dissolved urea to the KIDNEY, which filters and removes it from the body inside urine.',
        ],
        answer: 'The liver PRODUCES urea from excess amino acids (deamination); the kidney FILTERS and EXCRETES that urea in urine.',
      },
    ],
    keyPoints: [
      'Homeostasis keeps temperature (37°C), glucose, water, salts, and pH (7.4) constant.',
      'Liver MAKES urea (deamination); Kidney EXCRETES urea (ultrafiltration).',
      'Insulin LOWERS blood glucose (stores glycogen); Glucagon RAISES it.',
      'Too HOT = Vasodilation + Sweat; Too COLD = Vasoconstriction + Shiver.',
      'Ectotherms (lizards) bask in sun; Endotherms (humans) burn metabolic fuel.',
    ],
    topicSummary:
      'Homeostasis relies on negative feedback loops steered by the hypothalamus, liver, kidneys, pancreas, skin, and lungs. Holding temperature, blood sugar, water, salt, and pH tightly stable guarantees uninterrupted enzyme performance and survival.',
    practiceQuestions: [
      {question: 'Define homeostasis and explain the principle of negative feedback.', answer: 'Homeostasis is keeping the internal body environment constant despite external change. Negative feedback detects any drift away from normal and triggers an opposing response to restore the set point.'},
      {question: 'State five vital homeostatic functions performed by the mammalian liver.', answer: 'Blood sugar regulation (glycogen storage/release), deamination/urea formation, detoxification of alcohol/poisons, bile production, plasma protein synthesis, heat production, and red blood cell breakdown.'},
      {question: 'Describe three body responses coordinated by the hypothalamus when you jog in hot midday sun.', answer: 'Skin arterioles dilate (vasodilation) to radiate heat, sweat glands secrete sweat whose evaporation cools blood, and surface hairs lie flat against skin.'},
      {question: 'How do insulin and glucagon work antagonistically to control blood glucose after lunch and during fasting?', answer: 'After eating, insulin lowers high blood sugar by stimulating liver/muscles to absorb glucose and store glycogen; during fasting, glucagon raises low blood sugar by breaking glycogen back into glucose.'},
      {question: 'Distinguish between ectotherms and endotherms, giving two examples of each.', answer: 'Ectotherms rely on external environmental heat (lizards, tilapia, frogs); endotherms generate constant internal heat metabolically (humans, goats, chickens).'},
      {question: 'Why is ammonia immediately converted into urea by the liver before travelling to the kidneys?', answer: 'Ammonia is extremely poisonous to brain and body cells even in tiny amounts, whereas urea is far less toxic and can travel safely in blood plasma until filtered out.'},
    ],
  },
];
