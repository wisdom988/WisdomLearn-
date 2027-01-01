import type {LessonTopic} from '../../types';

export const BIO_SS3_T2A_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-bio-4',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'biology',
    order: 9,
    title: 'Theories of Evolution',
    summary:
      'Lamarck’s Theory of Use & Disuse (and why it failed), Darwin’s Theory of Natural Selection, Hugo de Vries’ Mutation Theory, and Modern Synthetic Theory (Neo-Darwinism).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Why does a giraffe stretch its neck effortlessly up to thorny acacia treetops while a whale retains tiny buried pelvic bones resembling ancient walking legs? For over two centuries, scientists proposed competing explanations for how simple ancient organisms diversified into today’s millions of species—culminating in Charles Darwin’s landmark discovery of natural selection and modern genetics.',
    definitions: [
      {term: 'Organic Evolution', meaning: 'The gradual, cumulative change in heritable traits of living populations across countless generations, giving rise to new better-adapted species.'},
      {term: 'Lamarckism (Use & Disuse)', meaning: 'Jean-Baptiste Lamarck’s disproved theory claiming organs used frequently enlarge and pass acquired improvements directly to offspring.'},
      {term: 'Natural Selection', meaning: 'Charles Darwin’s mechanism whereby individuals holding favourable heritable traits survive longer, reproduce more, and pass those winning traits to future generations.'},
      {term: 'Acquired Characteristic', meaning: 'A physical change developed during an individual’s lifetime via effort, diet, or injury (e.g. bodybuilder muscles, scarred skin)—NOT stored in gamete DNA.'},
      {term: 'Survival of the Fittest', meaning: 'Herbert Spencer’s phrase summarizing Darwinism: the best-adapted organisms (not necessarily the biggest or strongest) leave the most surviving offspring.'},
      {term: 'Mutation Theory', meaning: 'Hugo de Vries’ proposal that sudden random changes (mutations) inside DNA spark abrupt new heritable traits driving evolutionary leaps.'},
      {term: 'Neo-Darwinism (Modern Synthesis)', meaning: 'The modern unification of Darwin’s natural selection with Mendelian genetics, DNA mutations, meiosis, and population gene pools.'},
      {term: 'Speciation', meaning: 'The evolutionary splitting of one parent population into two distinct species unable to interbreed naturally.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Comparing Lamarck’s Giraffe vs Darwin’s Giraffe',
        paragraphs: ['The giraffe’s long neck is the classic textbook contrast between Lamarck and Darwin:'],
        bullets: [
          'Lamarck (1809) — Inheritance of Acquired Characteristics: Claimed ancient short-necked giraffes stretched their necks daily to reach tall leaves → necks grew slightly longer → stretched necks passed directly to babies. WHY IT FAILED: Weismann cut off mouse tails for 20+ generations and every baby mouse was still born with a normal long tail! Acquired somatic changes do NOT rewrite sperm/egg DNA.',
          'Darwin (1859) — Natural Selection: Ancestral giraffes already showed natural variation in neck length. During droughts when low bushes ran out, longer-necked giraffes reached higher leaves, survived, and left more offspring inheriting longer-neck genes. Short-necked giraffes starved more often. Over millennia, long necks dominated the species.',
        ],
      },
      {
        heading: 'Darwin’s Five Core Observations & Deductions',
        paragraphs: ['Sailing five years aboard HMS Beagle (especially around the Galápagos Islands), Darwin reasoned step by step:'],
        bullets: [
          '1. Overproduction: Species produce far more offspring than food or space can ever support.',
          '2. Struggle for Existence: Offspring compete fiercely for scarce food, water, mates, and safety.',
          '3. Variation: Every population carries natural differences (some faster, sharper-eyed, better camouflaged).',
          '4. Survival of the Fittest: Advantageous traits boost survival & reproduction odds.',
          '5. Descent with Modification: Over vast geological time, winning traits accumulate into new species.',
        ],
      },
    ],
    typesList: [
      {name: 'Lamarckism (1809)', description: 'Use/disuse + inheritance of acquired traits (scientifically disproved).', example: 'Claimed blacksmith’s muscles pass directly to his newborn son.'},
      {name: 'Darwinism (1859)', description: 'Natural selection acting on existing population variation over deep time.', example: 'Peppered moths darkening in soot-covered industrial towns.'},
      {name: 'Mutation Theory (1901)', description: 'Sudden random DNA mutations create abrupt new variants.', example: 'Short-legged Ancon sheep mutant breed; antibiotic-resistant bacteria.'},
      {name: 'Neo-Darwinism', description: 'Modern consensus blending natural selection + genetics + mutations + isolation.', example: 'Explains malaria-resistance spread of sickle-cell trait (AS) in West Africa.'},
    ],
    characteristics: [
      'Evolution acts on POPULATIONS over generations—an individual organism NEVER evolves during its own single lifetime!',
      'Natural selection only selects from heritable variation already present (or newly mutated) inside DNA.',
      'Darwin lacked knowledge of genes and DNA in 1859—Mendelian genetics later filled that gap to create Neo-Darwinism.',
    ],
    advantages: [
      'Modern synthetic evolutionary theory explains antibiotic resistance, insect resistance to DDT, and crop breeding with unmatched precision.',
      'Darwin’s framework unites fossil records, comparative anatomy, embryology, and DNA sequencing.',
    ],
    disadvantages: [
      'Lamarck’s theory misled early biology because somatic changes (like pierced ears or bodybuilding) never alter germline DNA.',
      'Misusing "survival of the fittest" to justify cruelty or discrimination ignores cooperation and symbiosis throughout nature.',
    ],
    table: {
      title: 'Side-by-Side Comparison: Lamarck vs Darwin vs Modern Synthesis',
      headers: ['Feature', 'Lamarck (1809)', 'Darwin (1859)', 'Neo-Darwinism'],
      rows: [
        ['Source of New Traits', 'Need, effort, use & disuse', 'Pre-existing natural variation', 'Mutations, crossing over & meiosis'],
        ['Role of Environment', 'Directly forces organs to adapt', 'Selects winners from random variety', 'Selects adaptive alleles from gene pool'],
        ['Inheritance Rule', 'Acquired traits passed to young', 'Heritable traits passed via parents', 'Passed strictly via gamete DNA'],
        ['Scientific Status', 'Disproved (Weismann test)', 'Core mechanism confirmed', 'Accepted modern biological theory'],
      ],
    },
    diagram: {
      title: 'Summary Flowchart of Darwin’s Natural Selection',
      ascii:
        '  [Overproduction] + [Limited Resources] -> [Competition / Struggle]\n' +
        '                                                     +\n' +
        '                                             [Heritable Variation]\n' +
        '                                                     |\n' +
        '                                                     v\n' +
        '  [Better-Adapted Survive & Reproduce] -> [Winning Alleles Spread] -> [New Species]',
      description: 'Competition filters existing heritable differences so adaptive alleles multiply steadily across generations.',
    },
    workedExamples: [
      {
        problem: 'Explain why Weismann’s famous mouse-tail experiment decisively disproved Lamarck’s Theory of Inheritance of Acquired Characteristics.',
        steps: [
          'August Weismann surgically removed the tails of laboratory mice generation after generation for over 20 consecutive generations.',
          'According to Lamarck, persistent loss/disuse of tails should have shrunk or eliminated tails in newborn mice.',
          'Every single newborn mouse still emerged with a completely normal full-length tail—proving somatic injuries/changes do NOT rewrite gamete DNA.',
        ],
        answer: 'Cutting mouse tails for 20+ generations still produced normal long-tailed babies, proving acquired body changes are NOT inherited.',
      },
    ],
    keyPoints: [
      'Lamarck = Use/Disuse + acquired traits (FALSE — disproved by Weismann & DNA).',
      'Darwin = Overproduction → Competition → Variation → Natural Selection → Speciation.',
      'Individuals do NOT evolve; POPULATIONS evolve across generations.',
      'Neo-Darwinism = Darwin’s natural selection + Mendel’s genes + DNA mutations.',
      'Classic example: antibiotic resistance in bacteria emerges when resistant mutants survive drugs.',
    ],
    topicSummary:
      'Competing evolutionary theories progressed from Lamarck’s disproved use-and-disuse hypothesis to Darwin’s natural selection and modern Neo-Darwinism uniting genetics, mutation, and meiosis. Natural selection explains how favourable heritable traits steadily accumulate inside populations across generations.',
    practiceQuestions: [
      {question: 'State the two main principles of Lamarck’s theory of evolution and explain why modern genetics rejects them.', answer: 'Law of use & disuse and inheritance of acquired characteristics. Rejected because somatic changes gained in life (muscles, scars, clipped tails) do not alter DNA inside gametes.'},
      {question: 'Contrast how Lamarck and Darwin each explained the origin of the giraffe’s long neck.', answer: 'Lamarck claimed giraffes stretched short necks reaching high trees and passed stretched necks to babies; Darwin showed varied populations already held longer-necked giraffes that survived droughts better and passed long-neck genes.'},
      {question: 'List the five major pillars of Darwin’s Theory of Natural Selection.', answer: 'Overproduction, limited resources/struggle for existence, heritable variation, survival of the fittest (differential reproduction), and descent with modification over long time.'},
      {question: 'What did Hugo de Vries add to evolutionary science, and what is Neo-Darwinism?', answer: 'De Vries showed sudden DNA mutations generate abrupt new heritable traits. Neo-Darwinism combines Darwin’s natural selection with Mendelian genetics, mutations, and population isolation.'},
      {question: 'Why does misusing antibiotics (stopping tablets early) quickly breed drug-resistant bacteria?', answer: 'Weak bacteria die first, leaving naturally mutated resistant bacteria to survive, multiply rapidly with no competition, and dominate future infections.'},
      {question: 'Describe one human example showing an acquired trait is never inherited.', answer: 'A champion boxer’s huge muscles, a pierced ear, a circumcision scar, or speaking fluent French are NEVER inherited at birth by children.'},
    ],
  },
  {
    id: 'ss3-bio-5',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'biology',
    order: 10,
    title: 'Sense Organs: The Eye & The Ear',
    summary:
      'High-detail WAEC SS3 mastery of ocular layers (sclera, choroid, retina), iris pupil reflex, binocular depth, cataracts/glaucoma, ear organ of Corti, and balance physics.',
    readMinutes: 17,
    notes: [],
    introduction:
      'A human eye can detect a single flickering candle flame kilometres away in darkness AND distinguish over 10 million vivid colour shades at noon—while beside it, the inner ear detects whisper-quiet vibrations AND spins with fluid inertia to tell you instantly whether you are standing straight, leaning, or riding round a sharp corner!',
    definitions: [
      {term: 'Sclera (Sclerotic Coat)', meaning: 'The tough, white, fibrous outer protective coat of the eyeball that maintains eye shape and anchors extra-ocular muscles.'},
      {term: 'Choroid Layer', meaning: 'The dark black pigmented middle eye coat packed with blood vessels that nourishes the retina and absorbs stray light to prevent internal reflections.'},
      {term: 'Iris Reflex (Pupil Reflex)', meaning: 'Automatic antagonistic adjustment of circular and radial iris muscles regulating pupil diameter to protect the retina from bright glare.'},
      {term: 'Fovea (Yellow Spot)', meaning: 'The tiny central depression on the retina densely packed purely with cone cells providing sharpest daylight colour vision.'},
      {term: 'Blind Spot', meaning: 'The point where the optic nerve exits the retina carrying zero rods or cones—any image landing here is completely invisible.'},
      {term: 'Cataract', meaning: 'Progressive clouding or yellowing of the normally crystal-clear eye lens (common in aging or diabetes), blocking light and treated by lens-replacement surgery.'},
      {term: 'Organ of Corti', meaning: 'The delicate sensory ridge inside the cochlea containing vibrating hair cells and basilar membrane that converts sound waves into auditory nerve signals.'},
      {term: 'Semicircular Canals', meaning: 'Three fluid-filled looped tubes arranged at right angles (x, y, z axes) inside the inner ear detecting rotational turning and dynamic balance.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Bright-Light vs Dim-Light Pupil Reflex',
        paragraphs: ['The iris protects sensitive rods and cones automatically using antagonistic smooth muscles:'],
        bullets: [
          'In BRIGHT sunlight: Circular iris muscles CONTRACT, radial muscles relax → pupil CONSTRICTS (shrinks) → limits glare protecting the retina.',
          'In DIM twilight: Radial iris muscles CONTRACT, circular muscles relax → pupil DILATES (widens) → gathers maximum faint light.',
        ],
      },
      {
        heading: 'Detailed Eye Defects & Clinical Conditions',
        paragraphs: ['Beyond myopia and hypermetropia, SS3 WAEC tests age- and pressure-related ocular disorders:'],
        bullets: [
          'Presbyopia: Age-related stiffening of the lens/ciliary muscles (>40 yrs) causing difficulty reading fine close print; corrected with bifocal or reading glasses.',
          'Cataract: Opaque milky lens scattering light; cured surgically by replacing the cloudy lens with a clear synthetic lens.',
          'Glaucoma: Blocked drainage of aqueous humour spikes internal eyeball pressure, crushing the optic nerve silently—preventable with regular eye-pressure checks and drops!',
          'Colour blindness: Sex-linked recessive lack of red/green cone pigments (far more common in males).',
        ],
      },
      {
        heading: 'Exact Hearing Pathway Through the Ear',
        paragraphs: ['Sound travels mechanically, then hydraulically, then electrically:'],
        bullets: [
          'Pinna → Auditory canal → Eardrum (tympanic membrane vibrates) → Ossicles (Malleus → Incus → Stapes amplify ~20×) → Oval window → Fluid waves in Cochlea → Basilar membrane & Organ of Corti hair cells bend → Auditory nerve → Cerebrum (temporal lobe) interprets sound!',
          'Note: The Round Window flexes outward to absorb spent cochlear pressure waves so fluid vibrates cleanly without echoing.',
          'Dynamic balance (spinning): Semicircular canals (endolymph inertia bends cupula). Static balance (tilting head): Utricle & saccule (calcium otolith crystals shift on hair cells).',
        ],
      },
    ],
    typesList: [
      {name: 'Rods (Retina)', description: 'High sensitivity, black/white night vision using rhodopsin (needs Vitamin A!).', example: 'Used when walking outdoors under faint starlight.'},
      {name: 'Cones (Retina)', description: 'High acuity bright-light red/green/blue colour vision using iodopsin.', example: 'Used reading coloured textbooks & traffic lights.'},
      {name: 'Static Balance', description: 'Detects head tilt and gravity when standing still (utricle + saccule otoliths).', example: 'Knowing immediately if you lean sideways with eyes shut.'},
      {name: 'Dynamic Balance', description: 'Detects spinning rotation and turning speed (three semicircular canals).', example: 'Feeling dizzy right after spinning in a chair.'},
    ],
    characteristics: [
      'Vitamin A deficiency damages rhodopsin regeneration, causing night blindness (nyctalopia).',
      'The eye forms a real, INVERTED, smaller image on the retina—the visual cortex flips it upright mentally.',
      'The stapes (stirrup) is the smallest bone in the entire human body.',
    ],
    advantages: [
      'Dark choroid lining cuts internal glare so retinal images stay razor sharp.',
      'Three orthogonal semicircular canals detect turning in ANY 3D direction instantly.',
    ],
    disadvantages: [
      'Continuous exposure to roaring loudspeakers (>85 dB) or sharp cotton swabs ruptures eardrums or destroys irreplaceable cochlear hair cells.',
      'Silent elevated eye pressure in glaucoma causes irreversible blindness if unchecked.',
    ],
    table: {
      title: 'Quick Comparison: Eye Conditions, Causes & Remedies',
      headers: ['Condition', 'Exact Cause', 'Key Symptom', 'Standard Correction / Prevention'],
      rows: [
        ['Myopia', 'Eyeball too long / lens too thick', 'Blurry distance; sharp near', 'Concave (diverging) lens'],
        ['Hypermetropia', 'Eyeball too short / lens too thin', 'Blurry near; sharp distance', 'Convex (converging) lens'],
        ['Astigmatism', 'Unevenly curved cornea/lens', 'Distorted / double-edge blur', 'Cylindrical lens'],
        ['Cataract', 'Cloudy opaque lens protein', 'Milky fog, glare at night', 'Surgical synthetic lens implant'],
        ['Night Blindness', 'Vitamin A lack (low rhodopsin)', 'Cannot see in dim twilight', 'Carrots, palm oil, leafy greens, Vitamin A'],
      ],
    },
    diagram: {
      title: 'Sound-to-Brain Transmission Pathway Through the Ear',
      ascii:
        '  Sound -> [Pinna] -> [Eardrum] -> [Malleus-Incus-Stapes] -> [Oval Window]\n' +
        '                                     (amplifies ~20x)              |\n' +
        '                                                                   v\n' +
        '  [Brain: Temporal Lobe] <-- [Auditory Nerve] <-- [Organ of Corti / Cochlea]',
      description: 'Airborne sound waves become amplified solid bone vibrations, then fluid waves inside the cochlea, then nerve impulses inside the brain.',
    },
    workedExamples: [
      {
        problem: 'Explain precisely why a person still feels dizzy for several seconds right AFTER stopping a fast merry-go-round spin.',
        steps: [
          'During spinning, endolymph fluid inside the semicircular canals moves smoothly along with your head.',
          'When your body stops suddenly, inertia keeps the liquid endolymph swirling forward inside the canals for a few seconds.',
          'Swirling fluid keeps bending balance hair cells, fooling the brain into falsely thinking you are still spinning while your eyes see a still room.',
        ],
        answer: 'Fluid inertia inside the semicircular canals continues bending balance hair cells briefly after stopping, sending conflicting motion signals to the brain.',
      },
    ],
    keyPoints: [
      'Bright light: Circular iris muscles CONTRACT → small pupil; Dim light: Radial CONTRACT → wide pupil.',
      'Rods = dim light (Vitamin A/rhodopsin); Cones = colour & sharp fovea vision.',
      'Cataract = cloudy lens; Glaucoma = high eye pressure damaging optic nerve.',
      'Static balance = utricle/saccule; Dynamic balance = 3 semicircular canals; Hearing = Organ of Corti.',
      'Never poke sharp objects or cotton buds deep inside the ear canal!',
    ],
    topicSummary:
      'Together, the layered eye (sclera, choroid, retina, iris, lens) and triple-chamber ear (outer funnel, amplifying ossicles, fluid cochlea + semicircular canals) convert external waves of light and pressure into razor-sharp vision, sound, and 3D balance.',
    practiceQuestions: [
      {question: 'State the exact function of the choroid, fovea, and blind spot in the mammalian eye.', answer: 'Choroid nourishes the eye and absorbs stray light to prevent internal glare; fovea packs pure cones for sharpest daylight colour vision; blind spot is where the optic nerve exits with zero photoreceptors.'},
      {question: 'Describe how iris muscles change pupil size when stepping from a dark cinema into bright noon sun.', answer: 'Circular iris muscles contract while radial muscles relax, constricting the pupil tightly to limit excess light and shield the delicate retina.'},
      {question: 'Why does severe Vitamin A deficiency cause night blindness?', answer: 'Vitamin A is required to synthesize rhodopsin (visual purple) pigment inside retinal rod cells used for dim-light vision.'},
      {question: 'Trace the exact sequence of structures vibrating sound waves pass through from pinna to auditory nerve.', answer: 'Pinna → auditory canal → eardrum (tympanic membrane) → malleus → incus → stapes → oval window → cochlear fluid → Organ of Corti hair cells → auditory nerve.'},
      {question: 'Distinguish between the roles of the cochlea, utricle/saccule, and semicircular canals.', answer: 'Cochlea converts sound into hearing impulses; utricle & saccule detect static gravity/head tilt; semicircular canals detect dynamic rotational turning.'},
      {question: 'Contrast cataract and glaucoma in terms of cause and treatment.', answer: 'Cataract is clouding of the lens treated by surgical lens replacement; glaucoma is excessive internal eye pressure from blocked aqueous humour drainage, treated early with pressure-lowering drops/surgery to save the optic nerve.'},
    ],
  },
  {
    id: 'ss3-bio-6',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'biology',
    order: 11,
    title: 'Regulation of Internal Environment & Skin',
    summary:
      'Detailed anatomy of mammalian skin (epidermis, dermis, Malpighian layer, melanin, sebaceous/sweat glands, erector pili) and integrated temperature + skin-care biology.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Spread your skin flat on a table and it covers roughly 2 square metres—making it the largest organ in your entire body! Far more than a waterproof wrapper, skin shields against germs and blazing UV rays, manufactures Vitamin D from morning sunshine, alerts your brain to a single mosquito landing, and cools your blood through millions of microscopic sweat pores.',
    definitions: [
      {term: 'Epidermis', meaning: 'The outer waterproof protective skin region made up of the dead cornified layer, granular layer, and dividing Malpighian layer.'},
      {term: 'Cornified Layer (Stratum Corneum)', meaning: 'Outermost sheet of flattened dead keratin-packed cells shedding constantly to block bacteria, friction, and water loss.'},
      {term: 'Malpighian Layer', meaning: 'Deepest living dividing layer of the epidermis containing melanin-producing cells (melanocytes) that renew worn skin upward.'},
      {term: 'Melanin', meaning: 'Dark brown protective pigment shielding underlying living skin DNA from burning and cancer-causing ultraviolet (UV) sunlight.'},
      {term: 'Dermis', meaning: 'Thick inner living connective tissue holding blood capillaries, sweat glands, hair follicles, sebaceous oil glands, nerves, and erector pili muscles.'},
      {term: 'Sebaceous Gland', meaning: 'An oil gland attached to hair follicles secreting waterproof sebum to keep skin and hair supple and lightly antiseptic.'},
      {term: 'Erector Pili Muscle', meaning: 'A tiny smooth muscle attached to a hair follicle that contracts in cold weather pulling hairs upright (goosebumps) to trap warm air.'},
      {term: 'Subcutaneous Fat Layer', meaning: 'Deep insulating cushion of adipose tissue underneath the dermis reducing heat loss, buffering knocks, and storing reserve energy.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Six Major Physiological Functions of Mammalian Skin',
        paragraphs: ['Skin integrates protection, sensation, excretion, and heat regulation simultaneously:'],
        bullets: [
          '1. Protection: Tough keratin blocks microbes, abrasion, UV rays (via melanin), and excessive dehydration.',
          '2. Thermoregulation: Sweating cools via latent heat of evaporation; vasodilation dumps excess heat; vasoconstriction & subcutaneous fat conserve core warmth.',
          '3. Sensation: Houses pain, touch, pressure, heat, and cold endings.',
          '4. Excretion: Sweat glands expel water, excess sodium chloride salt, and tiny traces of urea.',
          '5. Vitamin D synthesis: Morning sunlight converts skin lipids (ergosterol/7-dehydrocholesterol) into Vitamin D essential for strong bones.',
          '6. Storage & insulation: Subcutaneous fat insulates core organs and reserves energy.',
        ],
      },
      {
        heading: 'Albinism & Healthy Skin Care Principles',
        paragraphs: ['Understanding melanin explains why harsh bleaching creams and unprotected UV sun cause severe harm:'],
        bullets: [
          'Albinism: Genetic lack of tyrosinase enzyme preventing melanin manufacture → pale skin/hair, heightened sunburn & skin-cancer risk. Persons with albinism deserve sunscreen, wide hats, shade, and equal respect.',
          'Why skin-bleaching creams are dangerous: Mercury, hydroquinone, and harsh steroids thin the epidermis, destroy protective melanin, cause severe fungal infections, kidney damage, and permanent blotches.',
        ],
      },
    ],
    typesList: [
      {name: 'Cornified Layer (Epidermis)', description: 'Dead keratinized barrier resisting wear, water loss, and germs.', example: 'Thickest on palms and soles of feet.'},
      {name: 'Malpighian Layer (Epidermis)', description: 'Actively divides by mitosis; holds melanin shield.', example: 'Heals scraped knees rapidly outward.'},
      {name: 'Sweat Gland (Dermis)', description: 'Coiled tube absorbing water/salt/urea and evaporating on skin surface.', example: 'Lowers fever and sports overheating.'},
      {name: 'Sebaceous Gland (Dermis)', description: 'Secretes oily sebum; when blocked by dirt/bacteria causes acne pimples.', example: 'Keeps hair glossy and lightly waterproof.'},
    ],
    characteristics: [
      'Latent heat of vaporization makes sweating remarkably effective: even a few drops evaporating pull huge heat out of skin blood!',
      'Hair erector pili contraction works strongly in furry goats/dogs (trapping thick warm air), though only leaves tiny goosebumps on humans.',
      'Skin heals rapidly from shallow cuts thanks to fast mitosis inside the Malpighian layer.',
    ],
    advantages: [
      'Dark melanin shields naturally against harsh equatorial UV rays without blocking essential Vitamin D production.',
      'Waterproof keratin + oily sebum keep body fluids locked safely inside on blazing dry days.',
    ],
    disadvantages: [
      'Extensive third-degree burns destroying the Malpighian layer expose raw flesh to fatal fluid loss and bacterial sepsis.',
      'Blocked sebaceous glands during puberty foster painful acne infections if skin hygiene slips.',
    ],
    table: {
      title: 'Skin Responses During Hot vs Cold Weather',
      headers: ['Skin Structure', 'Hot Weather (> 37°C / Exercise)', 'Cold Weather (< 20°C / Harmattan)'],
      rows: [
        ['Skin Arterioles', 'Vasodilation (widen → more blood near surface)', 'Vasoconstriction (narrow → saves warm core blood)'],
        ['Sweat Glands', 'Very active (evaporation cools blood)', 'Inactive (no cooling loss)'],
        ['Erector Pili & Hair', 'Relax → hairs lie flat (air escapes)', 'Contract → hairs stand up (traps air coat)'],
        ['Subcutaneous Fat', 'Insulates slightly', 'Major barrier preventing deep heat escape'],
        ['Visible Skin Appearance', 'Flushed/warm & moist with sweat', 'Cooler/pale with tiny goosebumps'],
      ],
    },
    diagram: {
      title: 'Vertical Cross-Section Through Mammalian Skin',
      ascii:
        '  ---- Sweat pore ----\\   /---- Hair shaft ---- (OUTSIDE AIR)\n' +
        '  [ Cornified Layer ] (dead waterproof keratin)\n' +
        '  [ Malpighian Layer ] (dividing cells + MELANIN)\n' +
        '  =================[ DERMIS ]===================\n' +
        '    (Sweat Gland)  (Sebaceous oil)  [Capillaries]\n' +
        '    [Touch/Pain Nerves]   (Erector pili muscle)\n' +
        '  -----------[ Subcutaneous Fat Layer ]---------',
      description: 'Outer dead keratin and UV-blocking melanin shield the living dermis containing sweat/oil glands, capillaries, hair roots, and sensory nerves.',
    },
    workedExamples: [
      {
        problem: 'Explain why you feel noticeably COOLER standing in front of an electric fan while sweating than standing still in humid rain air at the exact same temperature.',
        steps: [
          'Sweating cools the body ONLY when liquid sweat EVAPORATES into vapour, absorbing latent heat from skin capillaries.',
          'A moving fan sweeps away moist air sitting right above your skin, accelerating evaporation rapidly.',
          'In still, heavily humid air, evaporation slows to a crawl, leaving hot sticky sweat dripping uselessly off skin.',
        ],
        answer: 'Moving air speeds evaporation of sweat from skin, pulling latent heat out of blood much faster than stagnant humid air.',
      },
    ],
    keyPoints: [
      'Skin = 3 main zones: Epidermis (dead cornified + Malpighian/melanin), Dermis, Subcutaneous fat.',
      'Melanin shields living DNA from UV damage; lack of melanin = albinism.',
      'Vasodilation + sweating cool the body; Vasoconstriction + shivering conserve/build warmth.',
      'Sebum (sebaceous gland) lubricates skin/hair; Sweat excretes water, salt, and trace urea.',
      'Morning sunlight triggers vital Vitamin D synthesis inside the skin.',
    ],
    topicSummary:
      'Mammalian skin unites barrier defence (keratin and melanin), Vitamin D manufacture, sensory alerts, light excretion, and dynamic thermoregulation (sweat evaporation, arteriolar dilation/constriction, hair posture, and fat insulation). Protecting skin from bleaching toxins and harsh UV keeps this vital organ healthy for life.',
    practiceQuestions: [
      {question: 'State the exact functions of: (a) cornified layer, (b) Malpighian layer, (c) sebaceous gland, and (d) subcutaneous fat.', answer: '(a) Blocks microbes, abrasion, and water loss; (b) Divides continuously to renew skin & contains UV-absorbing melanin; (c) Secretes oily waterproof sebum; (d) Insulates heat, cushions shocks, and stores energy.'},
      {question: 'Explain how sweat cools the body during hot afternoon football.', answer: 'Liquid sweat poured onto skin absorbs latent heat of vaporization from underlying warm blood capillaries as it evaporates into vapour, lowering skin and blood temperature.'},
      {question: 'Contrast vasodilation and vasoconstriction in skin blood vessels.', answer: 'Vasodilation widens surface arterioles during heat so more warm blood flows near skin to radiate heat away; vasoconstriction narrows surface arterioles during cold to trap warm blood safely inside core organs.'},
      {question: 'State two ways sweating serves an excretory function AND why skin is still mainly a homeostatic organ.', answer: 'Sweat removes water, excess NaCl salt, and small traces of urea; however, its primary life-saving role is rapid thermoregulation.'},
      {question: 'Why are harsh skin-bleaching creams medically dangerous?', answer: 'They destroy UV-blocking melanin, thin the protective epidermis inviting fungal/bacterial infection, and often contain toxic mercury/hydroquinone causing permanent skin scars and kidney injury.'},
      {question: 'Give two protective care steps essential for individuals living with albinism in tropical sunshine.', answer: 'Daily broad-spectrum sunscreen, wide-brimmed hats/sunglasses/long sleeves, and regular skin/eye checks (avoiding midday peak UV exposure).'},
    ],
  },
  {
    id: 'ss3-biology-t2-s1',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'biology',
    order: 12,
    title: 'Mendelian Genetics & Monohybrid/Dihybrid',
    summary:
      'Complete dihybrid crosses (9 : 3 : 3 : 1 ratio), 16-box Punnett square mastery, product rule of probability, pedigree chart analysis, and incomplete dominance (1 : 2 : 1).',
    readMinutes: 19,
    notes: [],
    introduction:
      'Tracking one trait at a time is great—yet real maize cobs vary simultaneously in kernel COLOUR AND kernel SHAPE, and parents pass down eye colour, height, and blood group all at once! Dihybrid crosses (4×4 Punnett squares) reveal Mendel’s Second Law in full glory, producing the iconic 9 : 3 : 3 : 1 ratio tested heavily in WAEC and JAMB.',
    definitions: [
      {term: 'Dihybrid Cross', meaning: 'A genetic cross studying the simultaneous inheritance of TWO independent pairs of contrasting traits (e.g. seed shape AND seed colour).'},
      {term: 'Independent Assortment', meaning: 'During meiosis, allele pairs located on DIFFERENT homologous chromosome pairs separate into gametes completely independently of one another.'},
      {term: 'Incomplete Dominance', meaning: 'A pattern where neither allele completely masks the other, producing an INTERMEDIATE blended phenotype in the heterozygote (e.g. Red × White → Pink snapdragon).'},
      {term: 'Pedigree Chart', meaning: 'A standardized family tree diagram using squares (males), circles (females), and shading (affected) to trace genetic disorders across generations.'},
      {term: 'FOIL Gamete Method', meaning: 'Systematic pairing (First, Outer, Inner, Last) yielding all 4 balanced gamete types from a double heterozygote (RrYy → RY, Ry, rY, ry).'},
      {term: 'Product Rule (Probability)', meaning: 'The probability of two independent traits happening together equals the product (multiplication) of their separate probabilities: P(A and B) = P(A) × P(B).'},
      {term: 'Locus (pl. Loci)', meaning: 'The exact fixed physical spot on a chromosome occupied by a specific gene.'},
      {term: 'Linked Genes', meaning: 'Genes located close together on the SAME chromosome that tend to travel together during meiosis—violating independent assortment unless separated by crossing over.'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Solving a Classic Dihybrid Cross (9 : 3 : 3 : 1)',
        paragraphs: ['In garden peas: Round (R) is dominant over Wrinkled (r); Yellow (Y) is dominant over Green (y). Cross pure Round Yellow (RRYY) × pure Wrinkled Green (rryy):'],
        bullets: [
          'Parental gametes: RY × ry → F₁ Generation = 100% RrYy (all Round Yellow!).',
          'F₁ Self-Cross (RrYy × RrYy): Each parent forms 4 equal gametes using FOIL: RY, Ry, rY, ry.',
          '4×4 Punnett square (16 boxes) yields F₂ Phenotypic Ratio: 9 Round Yellow : 3 Round Green : 3 Wrinkled Yellow : 1 Wrinkled Green!',
          'Shortcut using Product Rule: (3 Round : 1 Wrinkled) × (3 Yellow : 1 Green) = (3×3) : (3×1) : (1×3) : (1×1) = 9 : 3 : 3 : 1!',
        ],
      },
      {
        heading: 'Incomplete Dominance (1 : 2 : 1 Phenotypic Ratio)',
        paragraphs: ['In Four o’clock plants (Mirabilis jalapa) or Snapdragons, Red (RR) × White (WW) produces 100% PINK (RW) F₁ flowers!'],
        bullets: [
          'Selfing F₁ (RW × RW) gives: 1 RR (Red) : 2 RW (Pink) : 1 WW (White).',
          'Notice BOTH genotypic AND phenotypic ratios are identical (1 : 2 : 1)—NOT 3 : 1!',
        ],
      },
      {
        heading: 'Quick Rules for Reading Family Pedigree Charts',
        paragraphs: ['Spotting whether a family condition is dominant or recessive takes seconds:'],
        bullets: [
          'Two UNAFFECTED parents producing an AFFECTED child → MUST be RECESSIVE (both parents are hidden carriers!).',
          'Two AFFECTED parents producing an UNAFFECTED child → MUST be DOMINANT.',
          'Shows almost exclusively in males passed via healthy carrier mothers → X-linked recessive (e.g. haemophilia).',
        ],
      },
    ],
    typesList: [
      {name: 'Dihybrid Self-Cross', description: 'RrYy × RrYy yields 16 boxes and 4 distinct phenotypes.', example: 'Classic ratio = 9 : 3 : 3 : 1.'},
      {name: 'Dihybrid Test Cross', description: 'RrYy × rryy uncovers all 4 gamete combinations directly.', example: 'Yields equal ratio = 1 : 1 : 1 : 1 (25% each).'},
      {name: 'Incomplete Dominance', description: 'Heterozygote displays intermediate blended appearance.', example: 'Red × White → Pink (F₂ = 1 : 2 : 1).'},
      {name: 'Linked Genes', description: 'Sit close on same chromosome → deviate from 9:3:3:1.', example: 'Red hair + freckles frequently inherited together.'},
    ],
    characteristics: [
      'A double heterozygote (RrYy) creates 2² = 4 unique gamete types (RY, Ry, rY, ry).',
      'Always use the Product Rule for JAMB timed questions instead of drawing a slow 16-box grid!',
      '9/16 show both dominant traits; 3/16 show first dom + second rec; 3/16 show first rec + second dom; 1/16 shows both recessive traits.',
    ],
    advantages: [
      'Dihybrid crosses predict multi-trait agricultural hybrids (e.g. tall + disease-resistant maize combined in one variety).',
      'Pedigree charts track hidden carriers across families cleanly without DNA sequencing.',
    ],
    disadvantages: [
      'Large 16-box Punnett squares take exam time unless simplified with the mathematical Product Rule.',
      'Close gene linkage distorts expected 9:3:3:1 frequencies unless crossover distance is calculated.',
    ],
    table: {
      title: 'Standard Genetic Cross Ratios Cheat Sheet (WAEC / JAMB)',
      headers: ['Cross Type', 'Parental Genotypes', 'Expected Phenotypic Ratio', 'Total Parts'],
      rows: [
        ['Monohybrid F₂ (Complete Dom.)', 'Tt × Tt', '3 Dominant : 1 Recessive', '4'],
        ['Monohybrid Test Cross', 'Tt × tt', '1 Dominant : 1 Recessive', '2'],
        ['Incomplete Dominance F₂', 'RW × RW', '1 Red : 2 Pink : 1 White', '4'],
        ['Dihybrid F₂ (Independent)', 'RrYy × RrYy', '9 : 3 : 3 : 1', '16'],
        ['Dihybrid Test Cross', 'RrYy × rryy', '1 : 1 : 1 : 1', '4'],
      ],
    },
    diagram: {
      title: 'Classic 4×4 Dihybrid Punnett Summary (RrYy × RrYy)',
      ascii:
        '            RY       Ry       rY       ry\n' +
        '      RY [ RRYY ] [ RRYy ] [ RrYY ] [ RrYy ]   Summary (out of 16):\n' +
        '      Ry [ RRYy ] [ RRyy ] [ RrYy ] [ Rryy ]   9/16 Round Yellow (R_Y_)\n' +
        '      rY [ RrYY ] [ RrYy ] [ rrYY ] [ rrYy ]   3/16 Round Green  (R_yy)\n' +
        '      ry [ RrYy ] [ Rryy ] [ rrYy ] [ rryy ]   3/16 Wrink. Yel.  (rrY_)\n' +
        '                                               1/16 Wrink. Grn.  (rryy)',
      description: 'Independent assortment produces four equal gamete types per parent, creating the classic 9:3:3:1 phenotypic ratio.',
    },
    workedExamples: [
      {
        problem: 'Out of 320 F₂ pea seeds harvested from a dihybrid cross (RrYy × RrYy), how many seeds are expected to be: (a) Round Green, and (b) Wrinkled Green?',
        steps: [
          'Total parts in 9 : 3 : 3 : 1 = 16.',
          '(a) Round Green = 3/16 of 320 = (3 × 320) ÷ 16 = 60 seeds.',
          '(b) Wrinkled Green = 1/16 of 320 = 320 ÷ 16 = 20 seeds.',
        ],
        answer: '(a) 60 Round Green seeds; (b) 20 Wrinkled Green seeds.',
      },
      {
        problem: 'Using the Product Rule, find the exact probability that a cross of TtAa × TtAa yields a dwarf albino (ttaa) offspring.',
        steps: [
          'Trait 1 (Tt × Tt): P(tt) = 1/4.',
          'Trait 2 (Aa × Aa): P(aa) = 1/4.',
          'Multiply independent probabilities: P(ttaa) = (1/4) × (1/4) = 1/16 (6.25%).',
        ],
        answer: 'Probability of ttaa = 1/16 (6.25%).',
      },
    ],
    keyPoints: [
      'Dihybrid F₂ ratio = 9 : 3 : 3 : 1 (total 16). Dihybrid test cross = 1 : 1 : 1 : 1.',
      'Use FOIL to list all 4 gametes from RrYy → RY, Ry, rY, ry.',
      'Use the Product Rule: P(A and B) = P(A) × P(B) for super-fast JAMB solving!',
      'Incomplete dominance F₂ shows 1 : 2 : 1 phenotype (Red : Pink : White).',
      'Two normal parents having an affected child proves a RECESSIVE trait.',
    ],
    topicSummary:
      'Dihybrid crosses illustrate Mendel’s Second Law of Independent Assortment, combining two independent traits into the classic 9:3:3:1 ratio (or 1:1:1:1 test cross). Paired with incomplete dominance, linked-gene rules, probability multiplication, and pedigree analysis, these tools decode complex family and agricultural heredity.',
    practiceQuestions: [
      {question: 'State Mendel’s Second Law of Independent Assortment.', answer: 'Alleles of two or more different genes located on separate chromosomes assort independently into gametes during meiosis.'},
      {question: 'List the four distinct gametes formed by an organism with genotype BbTt.', answer: 'BT, Bt, bT, and bt (each occurring at 25% probability).'},
      {question: 'In a dihybrid cross (RrYy × RrYy) yielding 480 offspring, calculate expected numbers of Round Yellow and Wrinkled Green seeds.', answer: 'Round Yellow = (9/16) × 480 = 270; Wrinkled Green = (1/16) × 480 = 30.'},
      {question: 'Contrast incomplete dominance with co-dominance, giving one clear biological example of each.', answer: 'Incomplete dominance blends traits into an intermediate (Red × White snapdragon → Pink); co-dominance displays BOTH traits distinctly side by side (IAIB → both Antigen A and Antigen B in Blood Group AB).'},
      {question: 'In a pedigree chart, two healthy unaffected parents produce a daughter with cystic fibrosis. Is the allele dominant or recessive? Explain.', answer: 'Recessive—both healthy parents must be heterozygous carriers passing the hidden recessive allele to their daughter.'},
      {question: 'Why does crossing two linked genes located close together on the same chromosome fail to yield a 9:3:3:1 ratio?', answer: 'Because linked genes travel together on one chromosome instead of assorting independently into gametes unless rare crossing over splits them.'},
    ],
  },
];
