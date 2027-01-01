import type {LessonTopic} from '../../types';

export const CHEM_SS3_T2B_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-chemistry-t2-s2',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 13,
    title: 'Carbohydrates, Proteins & Amino Acids',
    summary:
      'α-amino acid zwitterions, isoelectric point, optical isomerism (chiral carbon), peptide sequencing, protein denaturation, monosaccharide chemistry (glucose vs fructose), and chromatographic separation.',
    readMinutes: 18,
    notes: [],
    introduction:
      'How can a single molecule act as BOTH an acid and a base? Why does frying an egg turn liquid clear albumen permanently white? Behind every bite of bread, spoonful of beans, and living enzyme sit amino acids, zwitterions, chiral sugars, and delicately folded protein chains!',
    definitions: [
      {term: 'α-Amino Acid', meaning: 'A bifunctional organic molecule containing both a basic amine (–NH₂) group and an acidic carboxyl (–COOH) group attached to the same central α-carbon atom.'},
      {term: 'Zwitterion', meaning: 'A dipolar neutral ion formed inside an amino acid when the acidic –COOH donates a proton (H⁺) to the basic –NH₂ group (⁺H₃N–CHR–COO⁻).'},
      {term: 'Isoelectric Point (pI)', meaning: 'The specific pH at which an amino acid or protein carries zero net electrical charge and shows minimal solubility / zero migration in electrophoresis.'},
      {term: 'Chiral Carbon (Asymmetric)', meaning: 'A tetrahedral carbon atom bonded to four DIFFERENT atoms or groups, making the molecule optically active (exists as non-superimposable mirror-image enantiomers).'},
      {term: 'Protein Denaturation', meaning: 'Irreversible unfolding of a protein’s 3D folded shape by heat, extreme pH, alcohol, or heavy-metal ions—breaking weak H-bonds/disulphide bridges without splitting strong peptide bonds.'},
      {term: 'Reducing Sugar', meaning: 'A sugar with a free aldehyde/ketone group (e.g., glucose, fructose, maltose) that reduces blue Cu²⁺ in Fehling’s/Benedict’s reagent to brick-red Cu₂O.'},
      {term: 'Glycosidic Linkage', meaning: 'The C–O–C ether bond joining two monosaccharide ring units together inside a disaccharide or polysaccharide via condensation.'},
      {term: 'Ninhydrin Reagent', meaning: 'Locating chemical sprayed onto colourless amino-acid chromatograms to turn spots visible purple/blue upon warming.'},
    ],
    formulas: [
      {label: 'Zwitterion Structure', expression: '⁺H₃N–CH(R)–COO⁻', notes: 'High melting point crystalline solid.'},
      {label: 'Sucrose Hydrolysis (Inversion)', expression: 'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆(glucose) + C₆H₁₂O₆(fructose)', notes: 'Dilute HCl or invertase enzyme.'},
      {label: 'Optical Activity (No. of Enantiomers)', expression: 'Max stereoisomers = 2ⁿ', notes: 'n = number of chiral carbons.'},
    ],
    sections: [
      {
        heading: 'Zwitterions, Amphoteric Amino Acids & Melting Points',
        paragraphs: [
          'Unlike ordinary amines or carboxylic acids of similar mass (which are volatile liquids), amino acids are HIGH-MELTING white crystalline solids (often >200 °C) soluble in water and insoluble in benzene! Why? Because they exist as doubly charged zwitterions held together by strong ionic lattice attractions.',
          'In acidic solution (excess H⁺): the –COO⁻ accepts H⁺ → ⁺H₃N–CHR–COOH (positive cation, migrates to cathode). In alkaline solution (excess OH⁻): –NH₃⁺ donates H⁺ → H₂N–CHR–COO⁻ (negative anion, migrates to anode). That is why amino acids act as natural pH buffers in blood!',
        ],
        bullets: [
          'All naturally occurring amino acids EXCEPT glycine (R = H) have a chiral α-carbon and rotate plane-polarized light!',
          'Paper chromatography separates hydrolyzed protein amino acids using Rf = (distance travelled by spot) ÷ (distance travelled by solvent front), revealed with ninhydrin.',
        ],
      },
      {
        heading: 'Carbohydrate Reactivity & Protein Structure Levels',
        paragraphs: [
          'Glucose is an aldohexose (contains –CHO), while fructose is a ketohexose (contains C=O ketone). Although ketones normally resist Fehling’s solution, fructose rearranges under alkaline conditions to give a positive brick-red precipitate! Sucrose (glucose + fructose joined across both reactive carbons) has NO free reducing end—it is non-reducing until hydrolyzed.',
          'Starch is a storage polysaccharide in plants (α-glucose helical chains coiled to trap blue-black iodine molecules); cellulose is a rigid structural fibre in plant cell walls (β-glucose straight chains cross-linked tightly by H-bonds—humans lack cellulase enzyme to digest grass!).',
        ],
        bullets: [
          'Primary structure: exact linear sequence of amino acids along the peptide chain.',
          'Secondary / Tertiary structure: α-helix coils / 3D folding stabilized by H-bonds, ionic salt bridges, and –S–S– cysteine disulphide links.',
        ],
      },
    ],
    typesList: [
      {name: 'Monosaccharides (C₆H₁₂O₆)', description: 'Sweet, soluble single-ring reducing sugars.', example: 'Glucose, fructose, galactose.'},
      {name: 'Disaccharides (C₁₂H₂₂O₁₁)', description: 'Two rings joined by one glycosidic bond.', example: 'Maltose & lactose (reducing); sucrose (non-reducing).'},
      {name: 'Polysaccharides (C₆H₁₀O₅)ₙ', description: 'Tasteless, insoluble giant chains.', example: 'Starch (energy store), glycogen (animal), cellulose (cell wall).'},
    ],
    characteristics: [
      'Two different amino acids (A and B) can form TWO distinct dipeptides (A–B vs B–A) depending on which end provides –COOH and which provides –NH₂!',
      'Denaturation (boiling egg white, curdling milk with lemon acid) destroys enzyme catalytic power permanently because the active site loses its shape.',
      'Glycine (NH₂CH₂COOH) is the simplest amino acid and the ONLY one that is optically inactive.',
    ],
    advantages: [
      'Zwitterionic amino acids act as natural buffers keeping blood pH steady near 7.4.',
      'Chromatography with ninhydrin lets food scientists and forensic labs identify trace proteins accurately.',
    ],
    disadvantages: [
      'Excessive heat, fever, or heavy-metal poisoning (Hg²⁺, Pb²⁺) denatures vital body enzymes and can be fatal.',
      'Excess dietary sucrose drives tooth decay and metabolic disorders.',
    ],
    table: {
      title: 'Summary of Diagnostic Tests for Carbohydrates & Proteins',
      headers: ['Biomolecule', 'Reagent Used', 'Positive Result', 'Notes'],
      rows: [
        ['Starch', 'Iodine in KI solution', 'Deep blue-black', 'I₂ fits inside starch helix'],
        ['Reducing Sugar (glucose)', 'Fehling’s / Benedict’s + heat', 'Blue → brick-red ppt (Cu₂O)', 'Negative for sucrose!'],
        ['Protein (peptide bonds)', 'Biuret (NaOH + dil. CuSO₄)', 'Violet / purple colour', 'Needs ≥2 peptide bonds'],
        ['Protein (aromatic rings)', 'Warm conc. HNO₃', 'Yellow (→ orange w/ NH₃)', 'Xanthoproteic test'],
        ['Amino Acid Spots', 'Ninhydrin spray + warm', 'Purple / violet spots', 'Paper chromatography locator'],
      ],
    },
    diagram: {
      title: 'Amphoteric Behaviour of an Amino Acid Across pH',
      ascii:
        '     LOW pH (Acidic)          NEUTRAL (Isoelectric pI)       HIGH pH (Alkaline)\n' +
        '   +H3N - CH(R) - COOH   <===>   +H3N - CH(R) - COO-   <===>   H2N - CH(R) - COO-\n' +
        '    (Net +1 cation)               (Zwitterion, net 0)           (Net -1 anion)\n' +
        '    moves to CATHODE              does NOT migrate              moves to ANODE',
      description: 'An amino acid shifts charge with solution pH: positively charged in strong acid, neutral zwitterion at its isoelectric point, and negatively charged in strong base.',
    },
    workedExamples: [
      {
        problem: 'In a paper chromatography run of hydrolyzed egg albumin, the solvent front moved 12.0 cm while an amino acid spot moved 7.2 cm. Calculate its Rf value.',
        steps: [
          'Use formula: Rf = (distance moved by solute spot) ÷ (distance moved by solvent front).',
          'Rf = 7.2 cm ÷ 12.0 cm = 0.60.',
          'Note: Rf is always dimensionless and strictly ≤ 1.0.',
        ],
        answer: 'Rf = 0.60.',
      },
      {
        problem: 'How many different tripeptides can be made using glycine (Gly), alanine (Ala), and serine (Ser) if each is used exactly once?',
        steps: [
          'Order matters because N-terminal (–NH₂) and C-terminal (–COOH) ends differ chemically.',
          'Number of permutations = 3! = 3 × 2 × 1 = 6.',
          'List: Gly-Ala-Ser, Gly-Ser-Ala, Ala-Gly-Ser, Ala-Ser-Gly, Ser-Gly-Ala, Ser-Ala-Gly.',
        ],
        answer: '6 distinct tripeptides.',
      },
    ],
    keyPoints: [
      'Zwitterions (⁺H₃N–CHR–COO⁻) explain why amino acids are high-melting, water-soluble solids and natural pH buffers.',
      'Glycine is the ONLY naturally occurring amino acid without a chiral carbon (optically inactive).',
      'Denaturation breaks weak folding bonds (H-bonds/S–S) while keeping strong covalent peptide bonds intact.',
      'Sucrose is non-reducing; acid hydrolysis splits it into reducing glucose + fructose.',
      'Ninhydrin reveals colourless amino-acid spots on paper chromatograms.',
    ],
    topicSummary:
      'Amino acids form zwitterions giving proteins buffering power, high melting points, and chiral specificity, while denaturation alters 3D shape without hydrolyzing peptide bonds. Simple sugar and starch linkages determine digestibility and laboratory redox tests.',
    practiceQuestions: [
      {question: 'Explain why alanine has a melting point near 297 °C whereas propanoic acid (similar molar mass) melts at −21 °C.', answer: 'Alanine forms dipolar zwitterions (⁺H₃N–CH(CH₃)–COO⁻) held by strong electrostatic ionic attractions in the crystal lattice, requiring far more heat to melt.'},
      {question: 'Which natural amino acid is optically inactive, and why?', answer: 'Glycine (H₂N–CH₂–COOH), because its α-carbon is attached to two identical hydrogen atoms—so it is NOT chiral.'},
      {question: 'Draw the structure of glycine in (a) strongly acidic solution, (b) neutral pH, and (c) strongly alkaline solution.', answer: '(a) ⁺H₃N–CH₂–COOH; (b) ⁺H₃N–CH₂–COO⁻; (c) H₂N–CH₂–COO⁻.'},
      {question: 'Why does frying an egg permanently harden the egg white even after cooling?', answer: 'Heat causes irreversible protein denaturation, unfolding tertiary chains so they tangle and coagulate permanently—without breaking peptide bonds.'},
      {question: 'Explain why starch gives a blue-black colour with iodine solution whereas cellulose does not.', answer: 'Starch forms hollow helical coils that trap iodine molecules inside producing a blue-black complex; cellulose forms straight rigid chains cross-linked by H-bonds that cannot trap iodine.'},
      {question: 'Name the chemical sprayed onto a chromatogram to locate colourless amino-acid spots.', answer: 'Ninhydrin reagent.'},
    ],
  },
  {
    id: 'ss3-chemistry-t2-s3',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 14,
    title: 'Giant Molecules & Synthetic Polymers',
    summary:
      'Chain-growth vs step-growth engineering, LDPE vs HDPE structure/density, vulcanized rubber & synthetic elastomers (neoprene), copolymerization, plastic recycling resin codes, and biodegradable polymers.',
    readMinutes: 18,
    notes: [],
    introduction:
      'How can the exact same gas—ethene—become BOTH a flimsy, stretchy grocery bag (LDPE) AND a rock-hard drainage pipe or milk jug (HDPE)? Polymer scientists engineer density, heat resistance, elasticity, and biodegradability simply by controlling chain branching, cross-linking, and catalyst choice!',
    definitions: [
      {term: 'LDPE (Low-Density Polyethene)', meaning: 'Polyethene made under very high pressure (~1,500 atm) containing many side branches that stop chains packing tightly → soft, flexible, lower melting point.'},
      {term: 'HDPE (High-Density Polyethene)', meaning: 'Polyethene made with Ziegler–Natta catalyst at low pressure → straight unbranched chains pack tightly → rigid, dense, higher melting point.'},
      {term: 'Copolymer', meaning: 'A polymer synthesized from TWO or more different monomer species to combine desirable properties (e.g., SBR synthetic rubber from styrene + butadiene).'},
      {term: 'Elastomer', meaning: 'A lightly cross-linked polymer capable of stretching several times its length and snapping rapidly back to its original shape (e.g., vulcanized rubber, neoprene).'},
      {term: 'Vulcanization', meaning: 'Heating raw polyisoprene rubber with 1–5% sulphur to create –S–S– covalent bridges between chains, boosting strength, elasticity, and wear resistance.'},
      {term: 'Plasticizer', meaning: 'Small oily additive blended into stiff polymers (like PVC) to slip between chains and make them soft and flexible (e.g., raincoat sheets, hoses).'},
      {term: 'Biodegradable Polymer', meaning: 'A polymer (e.g., PLA from corn starch, PHB) whose ester or amide links can be safely broken down by soil microbes into CO₂, H₂O, and biomass.'},
      {term: 'Ziegler–Natta Catalyst', meaning: 'Organometallic titanium–aluminium catalyst (TiCl₄ + Al(C₂H₅)₃) enabling low-pressure stereospecific synthesis of linear HDPE and polypropene.'},
    ],
    formulas: [
      {label: 'Natural Rubber Monomer (Isoprene)', expression: 'CH₂=C(CH₃)–CH=CH₂', notes: '2-methylbuta-1,3-diene.'},
      {label: 'PTFE / Teflon Repeat Unit', expression: '–[CF₂–CF₂]ₙ–', notes: 'Strong C–F bonds = ultra non-stick & heat-proof.'},
      {label: 'Polystyrene Repeat Unit', expression: '–[CH₂–CH(C₆H₅)]ₙ–', notes: 'Expanded foam insulates heat & cushions parcels.'},
    ],
    sections: [
      {
        heading: 'How Microstructure Controls Polymer Properties',
        paragraphs: [
          'Polymer properties depend on THREE structural levers: chain length (longer = stronger), branching (less branching = closer packing = higher density/melting point), and inter-chain cross-linking (few links = elastic rubber; heavy links = rigid thermoset Bakelite!).',
          'Adding a plasticizer spaces PVC chains apart so weak Van der Waals attractions drop—turning rigid PVC window pipes into flexible blood-bag tubing and imitation leather!',
        ],
        bullets: [
          'LDPE: branched chains, soft, ~110 °C m.p., cling wrap & shopping bags.',
          'HDPE: linear chains, rigid, ~135 °C m.p., Jerry cans, crates, fuel tanks, water pipes.',
          'Neoprene (polychloroprene): synthetic oil-resistant rubber for diver wetsuits & gaskets.',
          'Resin recycling ID codes: #1 PET (bottles), #2 HDPE (jugs), #3 PVC (pipes), #4 LDPE (bags), #5 PP (containers), #6 PS (foam).',
        ],
      },
      {
        heading: 'Sustainable Solutions to Plastic Waste',
        paragraphs: [
          'To cut ocean and drain plastic pollution, chemists apply the 4 Rs (Reduce, Reuse, Recycle, Replace): mechanical recycling melts clean sorted thermoplastics (#1 PET, #2 HDPE) into fleece jackets and park benches; feedstock/pyrolysis cracking converts mixed wastes back into hydrocarbon fuel oils; and bio-derived polyesters like PLA (polylactic acid from fermented starch) compost safely in industrial digesters.',
        ],
      },
    ],
    typesList: [
      {name: 'Homopolymers', description: 'Built from one single monomer type.', example: 'Polyethene, PVC, PTFE.'},
      {name: 'Copolymers', description: 'Built from two different monomers.', example: 'Nylon-6,6, Terylene (PET), SBR tyre rubber.'},
      {name: 'Bioplastics (Degradable)', description: 'Microbially hydrolyzable ester backbones.', example: 'PLA (polylactic acid), starch-based carrier bags.'},
    ],
    characteristics: [
      'Higher crystallinity (tightly aligned linear chains) boosts tensile strength, stiffness, and melting temperature.',
      'Polymers containing fluorine (PTFE) resist nearly all acids, bases, and solvents because C–F bonds are extraordinarily strong.',
      'Thermosets cannot be melted and recycled mechanically; only thermoplastics remelt cleanly.',
    ],
    advantages: [
      'Engineered plastics lower vehicle weight (saving petrol), prevent food spoilage, and protect delicate electronics.',
      'Biodegradable PLA cuts landfill persistence while using renewable crop starches.',
    ],
    disadvantages: [
      'Mixed plastic sorting is expensive, and plasticizers (e.g., certain phthalates) can leach out over time.',
      'Improper disposal traps wildlife and sheds microscopic plastic fibres into water supplies.',
    ],
    table: {
      title: 'Structural & Property Comparison: LDPE vs HDPE vs Vulcanized Rubber',
      headers: ['Polymer', 'Chain Architecture', 'Key Property', 'Typical Uses'],
      rows: [
        ['LDPE', 'Heavily branched linear chains', 'Low density, soft, flexible', 'Sachet water film, carrier bags'],
        ['HDPE', 'Unbranched packed linear chains', 'High density, stiff, tougher', 'Water tanks, crates, Jerry cans'],
        ['Raw Natural Rubber', 'Uncross-linked polyisoprene', 'Sticky when hot, brittle cold', 'Weak adhesives, erasers'],
        ['Vulcanized Rubber', 'Sulphur (–S–S–) cross-linked', 'Elastic, hard, heat-stable', 'Vehicle tyres, conveyor belts'],
        ['Bakelite (Thermoset)', 'Dense 3D covalent network', 'Rigid, chars instead of melting', 'Plug sockets, saucepan handles'],
      ],
    },
    diagram: {
      title: 'Chain Packing & Cross-Linking Effect on Plastics',
      ascii:
        '   LDPE (branched)        HDPE (linear)         Vulcanized Rubber\n' +
        '    \\/  \\/                 ===========            ===|===|===\n' +
        '   ---  ---                ===========               S   S\n' +
        '     /\\  /\\                ===========            ===|===|===\n' +
        '   (loose, soft)         (packed, rigid)        (elastic snap-back)',
      description: 'Side branches hold LDPE chains apart (soft/low density); Ziegler–Natta HDPE stacks tightly (stiff/dense); sparse sulphur bridges pull rubber chains back after stretching.',
    },
    workedExamples: [
      {
        problem: 'Explain structurally why HDPE makes strong motor-oil Jerry cans while LDPE is used for flexible squeezable sachet films.',
        steps: [
          'HDPE chains are straight and unbranched, allowing close packing and stronger cumulative Van der Waals forces.',
          'Close packing creates high density, high rigidity, and chemical resistance.',
          'LDPE has frequent side branches holding chains apart → weaker attractions, lower density, softer flexibility.',
        ],
        answer: 'Linear unbranched HDPE packs tightly for rigidity and strength; branched LDPE packs loosely for flexibility and softness.',
      },
    ],
    keyPoints: [
      'LDPE (high pressure, branched) is flexible; HDPE (Ziegler–Natta, linear) is rigid and denser.',
      'Vulcanization uses sulphur bridges (–S–S–) to harden and stabilize natural rubber.',
      'Plasticizers turn rigid PVC into flexible tubing/raincoats.',
      'Only thermoplastics (#1 PET, #2 HDPE, #5 PP) can be melt-recycled mechanically.',
      'Biodegradable polyesters (PLA) allow microbes to break ester linkages cleanly.',
    ],
    topicSummary:
      'Controlling branching, cross-linking, copolymer mix, and plasticizers turns simple petrochemical monomers into everything from cling film and tyres to Teflon pans and rigid tanks—while recycling codes and bioplastics address modern plastic waste.',
    practiceQuestions: [
      {question: 'Compare the reaction conditions and structural difference between LDPE and HDPE.', answer: 'LDPE uses very high pressure (~1,500 atm) giving branched, loosely packed chains. HDPE uses a Ziegler–Natta catalyst at low pressure giving linear, tightly packed chains.'},
      {question: 'Name the monomer of natural rubber and explain what vulcanization does to it.', answer: 'Isoprene (2-methylbuta-1,3-diene). Vulcanization heats rubber with sulphur to add –S–S– cross-links between chains, increasing strength, elasticity, and heat stability.'},
      {question: 'Why does adding a plasticizer make PVC soft and flexible?', answer: 'Small plasticizer molecules slip between long PVC chains, spacing them apart and weakening intermolecular attractions so chains slide easily past each other.'},
      {question: 'Give one reason why PTFE (Teflon) works brilliantly as a non-stick frying-pan coating.', answer: 'Its C–F bonds are extremely strong and non-polar, making Teflon chemically inert, heat-resistant, and exceptionally slippery.'},
      {question: 'State two methods for managing plastic waste sustainably besides landfill dumping.', answer: 'Mechanical recycling of clean thermoplastics (e.g., #1 PET/#2 HDPE) and thermal pyrolysis/cracking to fuels (plus replacing single-use items with biodegradable PLA).'},
      {question: 'What is a copolymer? Give one everyday example.', answer: 'A polymer made from two or more different monomers, such as Nylon-6,6, Terylene (PET), or SBR synthetic tyre rubber.'},
    ],
  },
  {
    id: 'ss3-chemistry-t2-s4',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 15,
    title: 'Petroleum, Petrochemicals & Economy',
    summary:
      'Origin & composition of Nigerian crude oil, fractional distillation tower, thermal vs catalytic cracking, catalytic reforming, octane number & knocking, petrochemicals, and environmental remediation.',
    readMinutes: 19,
    notes: [],
    introduction:
      'Deep beneath the Niger Delta sediments lie ancient compressed plankton transformed over millions of years into dark, complex crude oil (petroleum). Raw crude oil is nearly useless in a car tank—only chemical engineering (fractional distillation, cracking, and reforming) turns it into jet fuel, petrol, cooking gas, medicines, fertilizers, and plastics!',
    definitions: [
      {term: 'Crude Oil (Petroleum)', meaning: 'A dark viscous natural mixture of liquid, dissolved gaseous, and solid hydrocarbons formed from ancient buried marine organisms.'},
      {term: 'Fractional Distillation', meaning: 'Industrial separation of crude oil inside a tall fractionating tower based on differences in boiling-point ranges of its fractions.'},
      {term: 'Cracking', meaning: 'Breaking large, heavy, low-demand long-chain alkanes into smaller, more valuable petrol-range alkanes and useful alkenes (like ethene).'},
      {term: 'Catalytic Reforming', meaning: 'Converting straight-chain alkanes into branched alkanes, cycloalkanes, and aromatic hydrocarbons (using Pt catalyst) to boost petrol octane rating.'},
      {term: 'Octane Number', meaning: 'Scale measuring petrol’s resistance to premature engine knocking (auto-ignition): heptane = 0 (knocks badly), isooctane (2,2,4-trimethylpentane) = 100 (smooth!).'},
      {term: 'Engine Knocking', meaning: 'Violent uncontrolled premature explosion of fuel–air vapour in a cylinder before spark-plug ignition, damaging pistons and wasting power.'},
      {term: 'Petrochemical', meaning: 'A high-value industrial chemical manufactured from crude-oil or natural-gas feedstocks (e.g., ethene, polythene, detergents, ammonia, dyes).'},
      {term: 'Synthetic Petrol (Fischer–Tropsch)', meaning: 'Liquid fuel engineered chemically from coal/natural-gas syngas (CO + H₂) using iron/cobalt catalysts.'},
    ],
    formulas: [
      {label: 'Thermal Cracking Example', expression: 'C₁₂H₂₆ → C₈H₁₈ + 2C₂H₄', notes: 'Long alkane → shorter alkane (petrol) + alkene!'},
      {label: 'Isomerization / Reforming', expression: 'Hexane → Cyclohexane + H₂ → Benzene + 3H₂', notes: 'Boosts octane rating & produces H₂.'},
      {label: 'LPG Main Components', expression: 'Propane (C₃H₈) + Butane (C₄H₁₀)', notes: 'Liquefied Petroleum Gas (cooking gas).'},
    ],
    sections: [
      {
        heading: 'Fractional Distillation Tower & Key Fractions',
        paragraphs: [
          'Crude oil is heated to ~350–400 °C and piped into the bottom of a tall fractionating tower fitted with bubble caps. The tower is HOTTEST at the bottom and COOLEST at the top! Lighter, shorter hydrocarbons have lower boiling points and rise highest before condensing; heavier long-chain residues condense near the bottom.',
          'Nigerian crude ("Bonny Light") is internationally prized as a "light, sweet" crude because it has low density (rich in valuable petrol/kerosene fractions) and very low sulphur content (cuts acid-rain SO₂ and refinery corrosion!).',
        ],
      },
      {
        heading: 'Upgrading Petrol: Cracking, Reforming & Octane Boosters',
        paragraphs: [
          'Natural crude never contains enough petrol fraction to satisfy traffic demand—cracking bridges the gap by chopping heavy diesel/gas oil molecules into petrol + alkenes (for plastics!). Thermal cracking uses high heat (~700 °C) and pressure; catalytic cracking uses zeolite/silica-alumina catalysts at lower ~500 °C and lower pressure—cheaper AND producing higher-octane branched fuel!',
          'Historically, toxic tetraethyllead (TEL, Pb(C₂H₅)₄) was added as an anti-knock agent, causing severe lead poisoning and ruining catalytic converters. Today modern refineries use catalytic reforming and oxygenates like MTBE or ethanol instead.',
        ],
      },
    ],
    typesList: [
      {name: 'Thermal Cracking', description: 'High heat (700 °C) & high pressure, no catalyst.', example: 'Generates lots of ethene/propene for plastics.'},
      {name: 'Catalytic Cracking', description: 'Zeolite/Al₂O₃-SiO₂ catalyst, ~500 °C, low pressure.', example: 'Produces high-octane branched petrol cheaply.'},
      {name: 'Catalytic Reforming', description: 'Straight chains → branched/ring aromatics + H₂.', example: 'Boosts octane rating without toxic lead.'},
    ],
    characteristics: [
      'Moving UP the distillation tower: chain length ↓, boiling point ↓, viscosity ↓, flammability ↑, colour becomes paler.',
      'Sweet crude = low sulphur (< 0.5%); sour crude = high sulphur (toxic H₂S/SO₂ corrosion).',
      'Branched and aromatic hydrocarbons resist knocking far better than straight-chain alkanes.',
    ],
    advantages: [
      'Drives Nigeria’s export revenue, transport fuels, domestic LPG cooking, power generation, and petrochemical manufacturing.',
      'Refining locally (value-addition) yields far more jobs and wealth than exporting raw unrefined crude.',
    ],
    disadvantages: [
      'Oil spills devastate mangrove ecosystems, fisheries, and drinking water across producing regions.',
      'Gas flaring wastes valuable natural gas while pumping greenhouse CO₂ and soot into the atmosphere.',
    ],
    causes: [
      'Pipeline corrosion, vandalism, tanker accidents, and over-reliance on crude oil exports without economic diversification.',
    ],
    effects: [
      'Soil infertility, loss of biodiversity, acid rain from flaring, and "resource curse" volatility when global oil prices swing.',
    ],
    table: {
      title: 'Main Crude-Oil Fractions (Top/Coolest to Bottom/Hottest)',
      headers: ['Fraction', 'Carbon Chain', 'Approx. B.P. (°C)', 'Primary Use'],
      rows: [
        ['Refinery Gas / LPG', 'C₁ – C₄', '< 40 °C', 'Cooking gas, heating, chemical feedstock'],
        ['Petrol (Gasoline)', 'C₅ – C₁₀', '40 – 180 °C', 'Motor vehicle internal-combustion fuel'],
        ['Naphtha', 'C₆ – C₁₂', '100 – 180 °C', 'Cracking feedstock for petrochemicals'],
        ['Kerosene / Paraffin', 'C₁₀ – C₁₆', '180 – 250 °C', 'Aviation jet fuel, lamps/stoves'],
        ['Diesel (Gas Oil)', 'C₁₄ – C₂₀', '250 – 350 °C', 'Heavy trucks, buses, generators'],
        ['Lubricating Oil / Wax', 'C₂₀ – C₅₀', '350 – 500 °C', 'Engine oils, grease, candles, Vaseline'],
        ['Bitumen (Asphalt)', '> C₅₀', 'Residue (> 500 °C)', 'Road tarmac paving & waterproof roofing'],
      ],
    },
    diagram: {
      title: 'Industrial Crude-Oil Fractionating Column',
      ascii:
        '      [coolest ~25°C]  ---> LPG / Refinery Gas (C1-C4)\n' +
        '      [  40-180 °C  ]  ---> Petrol / Gasoline  (C5-C10)\n' +
        '      [ 180-250 °C  ]  ---> Kerosene / Jet Fuel (C10-C16)\n' +
        '      [ 250-350 °C  ]  ---> Diesel / Gas Oil   (C14-C20)\n' +
        '   Crude ===> [380°C]  ---> Lubricating Oil    (C20-C50)\n' +
        '      [hottest >500°C] ---> Bitumen Residue    (roads)',
      description: 'Preheated crude enters near the bottom; short volatile molecules condense high up in cooler trays while heavy waxy and bituminous fractions exit near the hot base.',
    },
    workedExamples: [
      {
        problem: 'A petrol sample gives the same knocking behaviour in a test engine as a mixture containing 92% isooctane and 8% heptane. State its octane number and suggest two refinery methods to raise it to 98.',
        steps: [
          'By definition, octane number = % by volume of isooctane in the matching reference blend → 92.',
          'To raise octane rating without toxic lead: (1) blend in branched/aromatic reformate made by catalytic reforming; (2) add clean oxygenates like ethanol.',
        ],
        answer: 'Octane number = 92. Upgrade via catalytic reforming (isomerization/aromatization) or blending with ethanol.',
      },
    ],
    keyPoints: [
      'Fractional distillation separates by boiling point; hottest at base (bitumen), coolest at top (LPG).',
      'Bonny Light (Nigerian crude) is "light and sweet" (low density, low sulphur).',
      'Cracking converts heavy low-demand fractions into petrol + useful alkenes (e.g., ethene).',
      'Octane scale: heptane = 0, isooctane = 100; branched/aromatic fuels knock less!',
      'Lead-free anti-knock substitutes replaced toxic TEL (tetraethyllead).',
    ],
    topicSummary:
      'Refining turns complex crude oil into targeted energy and chemical feedstocks via fractional distillation, cracking, and reforming. Mastering octane chemistry, Bonny Light properties, and spill/flaring pollution connects petroleum science directly to Nigeria’s economy and environment.',
    practiceQuestions: [
      {question: 'Why is Nigerian "Bonny Light" crude oil classified as "light" and "sweet"?', answer: 'Light means low density with a high proportion of petrol/kerosene fractions; sweet means very low sulphur content (reducing acid rain and refinery corrosion).'},
      {question: 'State two key economic reasons why oil refineries perform catalytic cracking.', answer: 'Increases supply of high-demand petrol from less-useful heavy fractions, and produces valuable unsaturated alkenes (like ethene) for making plastics and petrochemicals.'},
      {question: 'Explain why tetraethyllead (TEL) was phased out of modern petrol.', answer: 'Lead exhaust causes severe neurotoxicity (especially in children) and poisons noble-metal catalytic converters fitted to vehicle exhausts.'},
      {question: 'Compare the fractionating column tray where kerosene condenses with the tray for bitumen.', answer: 'Kerosene (lower b.p., 180–250 °C) condenses much higher up in a cooler zone; bitumen (highest b.p. >500 °C) drains off as residue at the very hottest base.'},
      {question: 'Define "octane number" and state the two reference hydrocarbons used.', answer: 'A measure of a petrol’s resistance to engine knocking, using heptane (rating 0) and 2,2,4-trimethylpentane / isooctane (rating 100).'},
      {question: 'State two serious environmental consequences of unchecked oil spills and gas flaring.', answer: 'Oil spills suffocate mangrove/marine life and poison drinking water; gas flaring wastes natural gas while releasing greenhouse CO₂, SO₂ (acid rain), and soot.'},
    ],
  },
  {
    id: 'ss3-chemistry-t2-s5',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 16,
    title: 'Nuclear Chemistry & Radiotracers',
    summary:
      'Applications of radioisotopes: medical diagnosis & radiotherapy (I-131, Co-60, Tc-99m), carbon-14 archaeological dating, agricultural P-32 tracers, industrial leak/thickness gauges, and radiation safety (ALARA).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Radioactivity is NOT just bombs and warning signs! Every single day, hospitals trace thyroid disease with iodine-131, cancer wards shrink tumours with cobalt-60 beams, archaeologists date ancient Benin bronzes and scrolls using carbon-14, and factories catch microscopic cracks inside jet engines with gamma rays!',
    definitions: [
      {term: 'Radiotracer', meaning: 'A tiny safe amount of a radioactive isotope chemically identical to its stable sibling, tracked by radiation detectors as it moves through a body, plant, pipe, or reaction mechanism.'},
      {term: 'Radiocarbon Dating', meaning: 'Calculating the age of dead organic remains (wood, bone, parchment) by comparing remaining Carbon-14 (t½ = 5,730 years) with living atmospheric levels.'},
      {term: 'Radiotherapy', meaning: 'Medical treatment firing focused ionizing radiation (e.g., Co-60 γ-rays) to destroy rapidly dividing cancerous tumour cells.'},
      {term: 'Geiger–Müller (GM) Counter', meaning: 'Electronic tube instrument detecting and counting ionizing radiation particles via pulses of electrical discharge through argon gas.'},
      {term: 'Irradiation (Food Sterilization)', meaning: 'Exposing packaged foods or surgical syringes to controlled γ-rays to kill bacteria and insects without making the item itself radioactive!'},
      {term: 'ALARA Principle', meaning: 'Radiation safety guideline ("As Low As Reasonably Achievable") combining minimum Time, maximum Distance, and proper Shielding.'},
      {term: 'Isotope Dilution / Mechanism Probe', meaning: 'Using heavy or radioactive isotopes (e.g., O-18) to prove which exact bond breaks during a chemical reaction like esterification.'},
      {term: 'Vitrification', meaning: 'Locking high-level liquid nuclear waste permanently inside solid glass blocks sealed inside corrosion-proof steel canisters for deep burial.'},
    ],
    formulas: [
      {label: 'Carbon-14 Decay', expression: '¹⁴₆C → ¹⁴₇N + ⁰₋₁e', notes: 'Half-life t½ = 5,730 years.'},
      {label: 'Inverse-Square Safety Rule', expression: 'Intensity ∝ 1 / d²', notes: 'Doubling distance cuts radiation dose to ¼!'},
      {label: 'Uranium-238 Dating Link', expression: '²³⁸U → ²⁰⁶Pb (series)', notes: 'Rocks/Earth age (t½ = 4.5 × 10⁹ years).'},
    ],
    sections: [
      {
        heading: 'Choosing the Right Radioisotope for Each Job',
        paragraphs: [
          'Medical and industrial engineers pick isotopes strictly by TWO rules: (1) half-life length, and (2) radiation type! Diagnostic tracers injected INSIDE a patient MUST have short half-lives (hours to days) and emit weakly ionizing γ-rays that escape the body to hit the scanner without scorching tissues (e.g., Technetium-99m, t½ = 6 hours!).',
          'External industrial thickness gauges monitoring plastic sheets or steel foil use long-lived β-emitters (e.g., Sr-90) or γ-emitters so machines stay calibrated for years!',
        ],
        bullets: [
          'Medicine: Iodine-131 (thyroid uptake/cancer, t½ = 8 d); Cobalt-60 (external γ cancer radiotherapy, t½ = 5.3 yr); Technetium-99m (organ/bone imaging, t½ = 6 hr).',
          'Agriculture: Phosphorus-32 (tracks fertilizer uptake from soil into crops); sterile-insect technique (controls pest populations).',
          'Industry: Detecting underground water/oil pipeline leaks (short-lived tracer + GM counter above ground), checking steel welds for air bubbles, smoke detectors (Am-241 α-source!).',
          'Chemistry proof: Using H₂¹⁸O or CH₃¹⁸OH in esterification proved that the ester oxygen comes from the ALCOHOL, NOT the carboxylic acid!',
        ],
      },
      {
        heading: 'Radiation Safety & Managing Nuclear Waste',
        paragraphs: [
          'Follow the three golden rules of ALARA: (1) minimize TIME spent near sources; (2) maximize DISTANCE (use long tongs—doubling distance drops exposure 4×!); (3) use proper SHIELDING (lead aprons, concrete walls). Workers wear film badges measuring cumulative exposure dose.',
          'Low-level waste (gloves, lab wipes) decays briefly before controlled disposal; high-level spent fuel rods are cooled under water pools, vitrified into glass cylinders, and stored in stable deep geological repositories.',
        ],
      },
    ],
    typesList: [
      {name: 'Medical Diagnostic Tracers', description: 'Short t½, low-ionizing γ-rays.', example: 'Tc-99m (6 h), Na-24 (blood-clot check, 15 h).'},
      {name: 'External Therapy & Gauges', description: 'Longer t½, steady penetrating beam.', example: 'Co-60 (radiotherapy), Sr-90 (paper/plastic thickness).'},
      {name: 'Geological & Archaeological Clocks', description: 'Very long t½ matching sample age.', example: 'C-14 (5,730 yr, organics up to ~50,000 yr); U-238 (4.5 Gyr, rocks).'},
    ],
    characteristics: [
      'A radiotracer behaves CHEMICALLY identically to its stable isotope, so living cells and reaction flasks cannot tell them apart!',
      'Food/syringe gamma irradiation kills 100% of pathogens while leaving ZERO induced radioactivity behind.',
      'Carbon-14 works only on formerly LIVING organic matter (< ~50,000 years old); older igneous rocks require Uranium-238 or Potassium-40 dating.',
    ],
    advantages: [
      'Non-invasive early detection of tumours, blocked arteries, thyroid disorders, and underground pipe leaks saves lives and billions.',
      'Carbon-14 revolutionizes archaeology, anthropology, and climate history.',
    ],
    disadvantages: [
      'High-cost isotope production and strict licensing/transport security.',
      'Accidental mishandling causes severe radiation burns, DNA damage, and long-lived soil contamination.',
    ],
    table: {
      title: 'Key Radioisotopes, Half-Lives & Practical Uses',
      headers: ['Radioisotope', 'Emission', 'Half-Life (t½)', 'Major Application'],
      rows: [
        ['Technetium-99m', 'Gamma (γ)', '6 hours', 'Safe medical organ & bone imaging'],
        ['Iodine-131', 'Beta & Gamma', '8 days', 'Thyroid disorder diagnosis & therapy'],
        ['Phosphorus-32', 'Beta (β)', '14.3 days', 'Tracking fertilizer uptake in crops'],
        ['Cobalt-60', 'Gamma (γ)', '5.3 years', 'Cancer radiotherapy & syringe sterilization'],
        ['Carbon-14', 'Beta (β)', '5,730 years', 'Dating ancient organic wood/bones'],
        ['Uranium-238', 'Alpha (α)', '4.5 × 10⁹ years', 'Determining age of ancient Earth rocks'],
      ],
    },
    diagram: {
      title: 'Industrial Sheet-Thickness Control Using Beta Gauge',
      ascii:
        '   [ Sr-90 Beta Source ] --->  ================  ---> [ GM Detector ]\n' +
        '                               rolling sheet            |\n' +
        '   Sheet TOO THICK  -> fewer β hit detector -> rollers tighten!\n' +
        '   Sheet TOO THIN   -> more  β hit detector -> rollers loosen!',
      description: 'Automated feedback couples a beta source and Geiger–Müller detector across a production line so sheet thickness stays uniform within micrometres.',
    },
    workedExamples: [
      {
        problem: 'An ancient wooden carving contains only 25% of the Carbon-14 found in a living tree of the same species. Estimate the age of the carving. (t½ of C-14 = 5,730 years).',
        steps: [
          '100% → (1 half-life) 50% → (2 half-lives) 25%.',
          'So n = 2 half-lives elapsed since the tree was cut down.',
          'Age = 2 × 5,730 = 11,460 years.',
        ],
        answer: 'Approximately 11,460 years old.',
      },
    ],
    keyPoints: [
      'Internal medical tracers need SHORT half-lives and weakly ionizing γ-rays (e.g., Tc-99m, 6 hr).',
      'C-14 dates dead organic matter up to ~50,000 years; U-238 dates billion-year-old rocks.',
      'Doubling distance from a radiation source cuts intensity to one-quarter (1/d²).',
      'Gamma sterilization kills germs on food/syringes WITHOUT making them radioactive.',
      'Safety triad (ALARA): reduce Time, increase Distance, add Shielding.',
    ],
    topicSummary:
      'Matching half-life and emission type transforms radioisotopes into precision tools for medical imaging, cancer therapy, fertilizer tracing, leak detection, thickness gauging, and archaeological dating—managed safely under ALARA and vitrification protocols.',
    practiceQuestions: [
      {question: 'Give two reasons why Technetium-99m (t½ = 6 h, γ-emitter) is preferred over Plutonium-239 for hospital organ scans.', answer: 'Its short 6-hour half-life clears rapidly from the patient’s body, and weakly ionizing gamma rays pass cleanly out to the scanner without severe tissue damage.'},
      {question: 'Why cannot Carbon-14 dating be used to find the age of a 200-million-year-old granite rock?', answer: 'First, granite is inorganic (never absorbed atmospheric C-14); second, with t½ = 5,730 yr, virtually zero C-14 remains after ~50,000 years. Use U-238/K-40 instead.'},
      {question: 'Explain why workers use long tongs to handle radioactive pellets inside school demonstrations.', answer: 'Following the inverse-square law (I ∝ 1/d²), even a small extra distance dramatically slashes radiation intensity reaching the body.'},
      {question: 'Does eating gamma-irradiated packaged food make a person radioactive? Explain.', answer: 'No. Gamma rays kill bacteria and moulds by ionizing their DNA, then pass right through—they never alter food atomic nuclei into radioactive isotopes.'},
      {question: 'Name the radioisotope commonly used to check for underground pipeline leaks and state why a short half-life is chosen.', answer: 'Short-lived γ-emitting tracer (e.g., Na-24). A short half-life ensures soil/water radiation drops back to safe background levels within days.'},
      {question: 'A bone sample has 1/8th of the normal living C-14 ratio. Calculate its approximate age.', answer: '1/8 = (½)³ → 3 half-lives. Age = 3 × 5,730 = 17,190 years.'},
    ],
  },
];
