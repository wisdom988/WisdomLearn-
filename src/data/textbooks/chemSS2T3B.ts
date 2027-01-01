import type {LessonTopic} from '../../types';

export const CHEM_SS2_T3B_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-chemistry-t3-s2',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 21,
    title: 'Alkanols & Oxidation Reactions',
    summary:
      'Alkanol functional group (–OH), primary/secondary/tertiary alcohols, fermentation vs hydration manufacturing of ethanol, Lucas/K₂Cr₂O₇ oxidation pathways, dehydration, and esterification intro.',
    readMinutes: 17,
    notes: [],
    introduction:
      'From hospital antiseptic hand sanitizers and palm-wine fermentation to clean biofuel and sweet-smelling perfume esters, alkanols (alcohols) are among the most versatile organic families! Spot the single –OH group attached to a carbon chain and unlock oxidation, dehydration, and fruity ester reactions immediately.',
    definitions: [
      {term: 'Alkanols (Alcohols)', meaning: 'Homologous series with general formula CₙH₂ₙ₊₁OH holding the hydroxyl (–OH) functional group bonded to a saturated carbon atom.'},
      {term: 'Primary (1°), Secondary (2°), Tertiary (3°) Alkanol', meaning: 'Classified by how many carbon atoms link directly to the –OH carbon: 1° (0 or 1 C, e.g. ethanol), 2° (2 C, propan-2-ol), 3° (3 C, 2-methylpropan-2-ol).'},
      {term: 'Fermentation', meaning: 'Anaerobic enzyme conversion of simple sugars (glucose) into ethanol + CO₂ by yeast zymase (~25–35°C): C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂↑.'},
      {term: 'Hydration of Ethene', meaning: 'Fast industrial synthesis adding steam to ethene over H₃PO₄ catalyst (300°C, 60 atm): C₂H₄ + H₂O → C₂H₅OH.'},
      {term: 'Dehydration of Alkanol', meaning: 'Removing H₂O molecule using excess conc. H₂SO₄ (~170°C) converting ethanol → ethene (alkene)!'},
      {term: 'Lucas / Oxidation Test', meaning: 'Warm acidified K₂Cr₂O₇ (orange → green!) oxidizes 1° and 2° alkanols cleanly, while 3° alkanols RESIST oxidation (stay orange!).'},
    ],
    formulas: [
      {label: 'General Alkanol Formula', expression: 'CₙH₂ₙ₊₁OH   (Methanol CH₃OH, Ethanol C₂H₅OH)'},
      {label: 'Fermentation Equation', expression: 'C₆H₁₂O₆ —(yeast zymase, 30°C)→ 2C₂H₅OH + 2CO₂↑'},
    ],
    sections: [
      {
        heading: 'Oxidation Staircase: 1° vs 2° vs 3° Alkanols',
        paragraphs: ['Reagent: Acidified K₂Cr₂O₇ (orange → GREEN) or KMnO₄ (purple → colourless)!'],
        bullets: [
          'Primary (1°) Alkanol (e.g. Ethanol) → gentle oxidation yields ALKANAL (Ethanal, CH₃CHO) → further oxidation yields ALKANOIC ACID (Ethanoic acid, CH₃COOH)!',
          'Secondary (2°) Alkanol (e.g. Propan-2-ol) → oxidizes strictly to ALKANONE (Ketone — Propanone/Acetone, CH₃COCH₃)!',
          'Tertiary (3°) Alkanol → NO oxidation at all under normal conditions (stays orange!).',
        ],
      },
      {
        heading: 'Other Key Reactions of Ethanol',
        paragraphs: ['Four classic reactions tested yearly on WAEC:'],
        bullets: [
          'Combustion (clean blue flame): C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O.',
          'With metallic sodium: 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑ (gentle effervescence!).',
          'Dehydration (excess conc. H₂SO₄, 170°C): C₂H₅OH → C₂H₄ (ethene) + H₂O.',
          'Esterification (+ alkanoic acid + conc. H₂SO₄ catalyst): sweet fruity ester + H₂O!',
        ],
      },
    ],
    typesList: [
      {name: 'Primary (1°) — Ethanol', description: '–CH₂OH end group; oxidizes → aldehyde → acid.', example: 'CH₃CH₂OH.'},
      {name: 'Secondary (2°) — Propan-2-ol', description: '–CH(OH)– middle; oxidizes → ketone.', example: 'Rubbing alcohol.'},
      {name: 'Tertiary (3°)', description: 'No H on –OH carbon; resists K₂Cr₂O₇.', example: '2-methylpropan-2-ol.'},
      {name: 'Polyhydric Alkanol', description: 'Multiple –OH groups!', example: 'Glycerol (propan-1,2,3-triol — makes soap & fats!).'},
    ],
    characteristics: [
      'Lower alkanols (methanol, ethanol, propanol) dissolve completely in water thanks to strong HYDROGEN BONDING!',
      'Solubility drops steadily as the hydrophobic carbon chain grows longer.',
      'Boiling points of alkanols sit FAR HIGHER than matching alkanes (ethanol 78°C vs ethane −89°C!) because of H-bonding.',
      'Note: Methanol is fatally poisonous (causes blindness & death); ethanol is regulated strictly.',
    ],
    advantages: [
      'Ethanol serves as clean biofuel, hospital disinfectant, laboratory solvent, and pharmaceutical base.',
    ],
    disadvantages: [
      'Heavy alcohol abuse damages liver (cirrhosis), slows reflexes causing road crashes, and fosters addiction.',
    ],
    table: {
      title: 'Ethanol Manufacture: Fermentation vs Catalytic Hydration of Ethene',
      headers: ['Feature', 'Fermentation (Sugar/Cassava)', 'Hydration of Ethene (Petrochemical)'],
      rows: [
        ['Raw Material', 'Renewable crops (cassava, molasses)', 'Non-renewable crude oil (ethene)'],
        ['Process Type', 'Batch (slow: 2–7 days)', 'Continuous (very fast!)'],
        ['Conditions', 'Yeast zymase, ~30°C, anaerobic', 'H₃PO₄ catalyst, 300°C, 60 atm'],
        ['Purity Obtained', 'Dilute (~10–15% — needs distillation!)', 'Pure concentrated (~95%+)'],
      ],
    },
    diagram: {
      title: 'Oxidation Pathway of Primary, Secondary & Tertiary Alkanols',
      ascii:
        '  1° Alkanol (Ethanol)  --[O]-->  Alkanal (Ethanal)  --[O]-->  Alkanoic Acid (Ethanoic)\n' +
        '  2° Alkanol (Propan-2-ol) --[O]--> Alkanone (Propanone / Ketone)\n' +
        '  3° Alkanol --[O]--> NO REACTION (orange K₂Cr₂O₇ stays orange!)',
      description: 'Acidified K₂Cr₂O₇ cleanly separates oxidizable 1°/2° alkanols from resistant 3° alkanols.',
    },
    workedExamples: [
      {
        problem: 'Distinguish chemically between: (a) Ethanol and Ethane, and (b) Propan-1-ol and 2-methylpropan-2-ol.',
        steps: [
          '(a) Drop a tiny dry piece of sodium metal into each: Ethanol fizzes briskly releasing H₂ gas; ethane does NOT react!',
          '(b) Warm each with orange acidified K₂Cr₂O₇: Propan-1-ol (1°) turns orange → GREEN; 2-methylpropan-2-ol (3°) stays ORANGE!',
        ],
        answer: '(a) Sodium test (H₂ bubbles for ethanol). (b) Acidified K₂Cr₂O₇ test (orange→green for 1°; stays orange for 3°).',
      },
    ],
    keyPoints: [
      'Alkanol functional group = –OH (CₙH₂ₙ₊₁OH); strong H-bonding → high b.p. & water solubility.',
      'Fermentation = renewable, slow, batch, dilute; Hydration = fast, continuous, crude oil, pure.',
      '1° → Alkanal → Acid; 2° → Alkanone; 3° → NO oxidation!',
      'Conc. H₂SO₄ at 170°C dehydrates ethanol → ethene + H₂O.',
      'Note: NaOH does NOT neutralize ethanol (alcohols are virtually neutral!).',
    ],
    topicSummary:
      'Alkanols carry the H-bonding –OH group produced sustainably by fermentation or industrially by ethene hydration. Clean oxidation pathways (1°→acid, 2°→ketone, 3°→inert), dehydration to alkenes, and sodium tests define their signature chemistry.',
    practiceQuestions: [
      {question: 'Name the functional group and general formula of alkanols.', answer: 'Hydroxyl group (–OH); CₙH₂ₙ₊₁OH.'},
      {question: 'Why does ethanol boil at +78°C while ethane (similar mass!) boils at −89°C?', answer: 'Ethanol forms strong intermolecular hydrogen bonds requiring far more thermal energy to break; ethane has only weak van der Waals forces.'},
      {question: 'State the two organic oxidation products formed sequentially when ethanol is refluxed with excess acidified K₂Cr₂O₇.', answer: 'First Ethanal (CH₃CHO), then Ethanoic acid (CH₃COOH) (orange → green!).'},
      {question: 'Compare fermentation and ethene hydration in terms of raw-material renewability, speed, and product purity.', answer: 'Fermentation: renewable, slow/batch, dilute. Hydration: non-renewable crude oil, fast/continuous, high purity.'},
      {question: 'Write the dehydration equation converting ethanol into ethene.', answer: 'C₂H₅OH —(excess conc. H₂SO₄, 170°C)→ C₂H₄ + H₂O.'},
      {question: 'Why must fermentation vessels exclude oxygen (anaerobic)?', answer: 'In open air, Acetobacter bacteria oxidize ethanol straight into sour vinegar (ethanoic acid)!'},
    ],
  },
  {
    id: 'ss2-chemistry-t3-s3',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 22,
    title: 'Alkanoic Acids & Esters',
    summary:
      'Carboxyl group (–COOH), weak-acid reactions (fizzing w/ NaHCO₃!), esterification reversible equilibrium (sweet-smelling esters), ester naming, and acid vs alkaline hydrolysis.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Why does a ripe pineapple smell so heavenly, vinegar taste so tangily sharp, and palm oil melt smoothly in a pan? Sweet fruits owe their perfume to ESTERS—formed simply by warming tangy ALKANOIC ACIDS (like ethanoic acid in vinegar!) together with alkanols plus a few drops of conc. H₂SO₄!',
    definitions: [
      {term: 'Alkanoic (Carboxylic) Acid', meaning: 'Weak organic acids carrying the carboxyl functional group –COOH (general formula CₙH₂ₙ₊₁COOH, e.g. ethanoic CH₃COOH).'},
      {term: 'Esterification', meaning: 'Reversible condensation reaction uniting an alkanoic acid and an alkanol with conc. H₂SO₄ catalyst to yield a sweet-smelling ester + water.'},
      {term: 'Ester', meaning: 'Pleasant fruity organic compound holding the ester linkage –COO– (named [alkyl from alcohol] + [alkanoate from acid], e.g. ethyl ethanoate!).'},
      {term: 'Hydrolysis of Esters', meaning: 'Splitting an ester back into alcohol + acid (using acid/water, reversible) OR alcohol + soap salt (using hot NaOH — saponification!).'},
      {term: 'Dimerization', meaning: 'Two carboxylic acid molecules linking tightly via DOUBLE hydrogen bonds in vapour/non-polar solvents, giving unexpectedly high boiling points!'},
    ],
    formulas: [
      {label: 'General Esterification Equation', expression: 'R–COOH + R′–OH ⇌ R–COOR′ (ester) + H₂O   (conc. H₂SO₄, heat!)'},
      {label: 'Classic Ethyl Ethanoate', expression: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O'},
    ],
    sections: [
      {
        heading: 'Naming Any Ester in Two Seconds!',
        paragraphs: ['Always name the ALCOHOL side FIRST (ends in "-yl"), then the ACID side SECOND (ends in "-oate")!'],
        bullets: [
          'Methanol + Ethanoic acid → METHYL ethanoate (CH₃COOCH₃).',
          'Ethanol + Propanoic acid → ETHYL propanoate (C₂H₅COOC₂H₅).',
          'Propan-1-ol + Methanoic acid → PROPYL methanoate.',
        ],
      },
      {
        heading: 'Role of Concentrated H₂SO₄ in Esterification',
        paragraphs: ['Two smart jobs inside ONE reagent:'],
        bullets: [
          '1. Acts as a CATALYST speeding up the slow reversible reaction.',
          '2. Acts as a DEHYDRATING AGENT absorbing produced H₂O — shifting equilibrium RIGHT (Le Chatelier!) to boost ester yield!',
        ],
      },
    ],
    typesList: [
      {name: 'Methanoic Acid (HCOOH)', description: 'Found in stinging ant & nettle venom.', example: 'Simplest alkanoic acid.'},
      {name: 'Ethanoic Acid (CH₃COOH)', description: 'Active acid in kitchen vinegar (~5%).', example: 'Monobasic weak acid.'},
      {name: 'Ethyl Ethanoate', description: 'Sweet pear-drop solvent for nail varnish & glues.', example: 'CH₃COOC₂H₅.'},
      {name: 'Alkaline Hydrolysis (Saponification)', description: 'Irreversible ester split using hot NaOH → soap salt + alcohol!', example: 'CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH.'},
    ],
    characteristics: [
      'Classic test separating Alkanoic Acids from Alkanols: add NaHCO₃ / Na₂CO₃! Acids fizz briskly liberating CO₂ (turns limewater milky); alkanols do NOT fizz!',
      'Lower alkanoic acids (C₁–C₄) dissolve freely in water forming weak acidic solutions (~pH 3–4).',
      'Ethanoic acid boils at 118°C—even higher than ethanol (78°C!) thanks to twin hydrogen-bond dimers.',
    ],
    advantages: [
      'Esters create safe food flavourings (banana, pineapple, orange), perfumes, biodegradable solvents, and polyester clothes.',
    ],
    disadvantages: [
      'Acidic esterification is reversible and never hits 100% completion unless water is continuously removed.',
    ],
    table: {
      title: 'Quick Test Distinction: Alkanol vs Alkanoic Acid vs Ester',
      headers: ['Compound Class', 'Functional Group', 'Litmus / NaHCO₃ Test', 'Characteristic Smell'],
      rows: [
        ['Alkanol (Ethanol)', '–OH', 'Neutral; NO fizz w/ NaHCO₃', 'Mild spirit / antiseptic'],
        ['Alkanoic Acid (Ethanoic)', '–COOH', 'Blue→Red; FIZZES (CO₂↑)!', 'Sharp sour vinegar'],
        ['Ester (Ethyl ethanoate)', '–COO–', 'Neutral; insoluble oily layer', 'Sweet fruity / pear-drop!'],
      ],
    },
    diagram: {
      title: 'Condensation Bond-Making During Esterification',
      ascii:
        '     O                              O\n' +
        '     ||                             ||\n' +
        '  R—C—[OH] + [H]—O—R′  --(-H₂O)--> R—C—O—R′  +  H₂O\n' +
        '    (Acid)   (Alcohol)             (Sweet Ester!)',
      description: 'The acid loses –OH and the alcohol loses –H to expel H₂O and link into the fruity –COO– ester bridge.',
    },
    workedExamples: [
      {
        problem: 'Name the ester formed when butan-1-ol reacts with ethanoic acid in the presence of warm concentrated H₂SO₄, and write its structural equation.',
        steps: [
          'Alcohol part ("butan-1-ol") → "Butyl" first.',
          'Acid part ("ethanoic acid") → "ethanoate" second.',
          'Equation: CH₃COOH + C₄H₉OH ⇌ CH₃COOC₄H₉ + H₂O.',
        ],
        answer: 'Butyl ethanoate (CH₃COOC₄H₉) + H₂O.',
      },
    ],
    keyPoints: [
      'Alkanoic acid group = –COOH; fizz with NaHCO₃ releasing CO₂ (distinguishes from alcohols!).',
      'Ester naming: [Alcohol -yl] + [Acid -oate] (e.g. ethyl ethanoate).',
      'Conc. H₂SO₄ plays BOTH catalyst AND dehydrating roles in esterification.',
      'Acid hydrolysis = reversible; Alkaline hydrolysis (NaOH) = irreversible saponification!',
      'Esters are sweet-smelling fruity liquids insoluble in water.',
    ],
    topicSummary:
      'Carboxylic (alkanoic) acids behave as weak acids fizzing with carbonates, uniting reversibly with alkanols via conc. H₂SO₄ into fruity esters—and splitting back cleanly through acid hydrolysis or irreversible alkaline saponification.',
    practiceQuestions: [
      {question: 'State ONE simple chemical test to distinguish ethanol from ethanoic acid.', answer: 'Add aqueous NaHCO₃ or Na₂CO₃: ethanoic acid fizzes briskly releasing CO₂ (turns limewater milky), while ethanol gives no reaction.'},
      {question: 'Name the ester formed from: (a) propan-1-ol + methanoic acid, (b) ethanol + butanoic acid.', answer: '(a) Propyl methanoate, (b) Ethyl butanoate.'},
      {question: 'State the TWO roles played by concentrated H₂SO₄ during esterification.', answer: '1. Catalyst (speeds up reaction); 2. Dehydrating agent (removes H₂O pushing equilibrium right to boost yield).'},
      {question: 'Why does ethanoic acid (b.p. 118°C) boil significantly higher than ethanol (b.p. 78°C)?', answer: 'Ethanoic acid molecules form strong paired dimers via TWO hydrogen bonds per pair.'},
      {question: 'Contrast acid hydrolysis with alkaline hydrolysis (saponification) of an ester.', answer: 'Acid hydrolysis (H₂O/H⁺) is reversible yielding acid + alcohol; alkaline hydrolysis (hot NaOH) is irreversible yielding sodium salt of acid + alcohol.'},
      {question: 'State three everyday commercial uses of esters.', answer: 'Perfumes & cosmetics, artificial food flavourings (banana/pineapple), paint/nail-polish solvents, and polyester textiles.'},
    ],
  },
  {
    id: 'ss2-chemistry-t3-s4',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 23,
    title: 'Fats, Oils, Soaps & Detergents',
    summary:
      'Triglyceride ester structure of fats vs oils, hydrogenation into margarine, saponification (boiling palm oil + caustic soda → soap + glycerol), salting out, micelle cleaning action, and soaps vs detergents.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Stir Nigerian palm oil or palm-kernel oil with caustic soda (NaOH) inside a warm iron pot, sprinkle table salt to float out solid chunks—and you just manufactured homemade bar SOAP! Discover the gorgeous ester chemistry linking cooking oils, margarine, scum-free detergents, and grease-busting micelles.',
    definitions: [
      {term: 'Fats & Oils (Triglycerides)', meaning: 'Natural triesters formed from ONE molecule of glycerol (propan-1,2,3-triol) linked to THREE long-chain fatty acid molecules.'},
      {term: 'Fat vs Oil', meaning: 'Fats = SATURATED single-bond solid triglycerides at room temp (butter, lard); Oils = UNSATURATED C=C double-bond liquids (palm oil, groundnut oil, olive oil).'},
      {term: 'Hydrogenation', meaning: 'Adding H₂ gas across C=C double bonds of liquid vegetable oils (Ni catalyst, ~180°C) converting them into solid margarine!'},
      {term: 'Saponification', meaning: 'Alkaline hydrolysis boiling fats/oils with strong NaOH (hard bar soap) or KOH (soft liquid soap) yielding SOAP + glycerol!'},
      {term: 'Salting Out', meaning: 'Adding concentrated brine (NaCl) after saponification to decrease soap solubility so solid soap floats cleanly for skimming off.'},
      {term: 'Micelle', meaning: 'Microscopic spherical cluster of soap ions where water-hating hydrocarbon tails dissolve INSIDE grease droplets while water-loving ionic heads face outward into water!'},
    ],
    formulas: [
      {label: 'Saponification Summary', expression: 'Fat / Oil (Triglyceride) + 3NaOH —heat→ 3 RCOONa (Soap) + Glycerol'},
    ],
    sections: [
      {
        heading: 'How Soap Removes Greasy Dirt (Hydrophilic vs Hydrophobic!)',
        paragraphs: ['Water alone bounces straight off oily stew stains—soap acts as a two-faced chemical bridge:'],
        bullets: [
          'Hydrophobic (water-hating, oil-loving) long carbon TAIL: plunges deep into oily grease!',
          'Hydrophilic (water-loving) ionic –COO⁻Na⁺ HEAD: stays anchored out inside the wash water!',
          'Scrubbing breaks grease into tiny suspended droplets (micelles) that rinse cleanly down the drain!',
        ],
      },
      {
        heading: 'Soap vs Soapless Synthetic Detergents (Hard Water Showdown!)',
        paragraphs: ['Why Omo/Ariel lathers effortlessly in tough borehole water while traditional bar soap fails:'],
        bullets: [
          'Soaps (RCOO⁻Na⁺ from natural palm/coconut oil): React with Ca²⁺/Mg²⁺ in hard water forming insoluble grey SCUM (wastes soap!). Biodegradable!',
          'Synthetic Detergents (alkyl benzene sulphonates, R–SO₃⁻Na⁺ from petroleum): Calcium/magnesium sulphonates STAY SOLUBLE → zero scum, rich lather even in hard/acidic water!',
        ],
      },
    ],
    typesList: [
      {name: 'Hard Bar Soap (NaOH)', description: 'Made boiling palm/coconut oil with caustic soda (NaOH).', example: 'Laundry & bathing bar soaps.'},
      {name: 'Soft / Liquid Soap (KOH)', description: 'Made boiling oil with caustic potash (KOH).', example: 'Traditional Nigerian black soap (ose dudu — wood ash KOH!).'},
      {name: 'Synthetic Detergent', description: 'Made from petroleum hydrocarbons + H₂SO₄ + NaOH.', example: 'Washing powders & dish liquids (scum-free!).'},
      {name: 'Margarine', description: 'Partially hydrogenated vegetable oil.', example: 'Ni catalyst + H₂ gas.'},
    ],
    characteristics: [
      'Traditional Nigerian black soap uses roasted cocoa-pod/plantain-skin ash holding natural potassium carbonate (KOH equivalent) — real African chemistry!',
      'Liquid oils decolourize reddish bromine water (proving C=C unsaturation!); solid saturated fats do not.',
      'Glycerol (propan-1,2,3-triol) is a valuable byproduct sold for hand lotions and explosives.',
    ],
    advantages: [
      'Soaps are 100% biodegradable, cheap, and gentle on skin; detergents clean fiercely in hard and cold water without scum.',
    ],
    disadvantages: [
      'Old branched synthetic detergents resist bacterial decay, piling ugly foam on rivers and killing aquatic life via phosphates.',
    ],
    table: {
      title: 'Comprehensive Comparison: Soap vs Soapless Detergent',
      headers: ['Feature', 'Soap', 'Soapless Synthetic Detergent'],
      rows: [
        ['Raw Materials', 'Natural vegetable oils / animal fats', 'Petroleum hydrocarbons (non-renewable)'],
        ['Active Group', 'Carboxylate (–COO⁻Na⁺)', 'Sulphonate (–SO₃⁻Na⁺)'],
        ['In Hard Water', 'Forms insoluble grey SCUM (wastes soap!)', 'Rich lather — ZERO scum!'],
        ['In Acidic Water', 'Precipitates insoluble fatty acid', 'Still lathers cleanly!'],
        ['Biodegradability', 'Always biodegradable (eco-friendly)', 'Linear types biodegradable; branched pollute!'],
      ],
    },
    diagram: {
      title: 'Soap Micelle Lifting Grease Off Fabric',
      ascii:
        '            (-)  (-)  (-)\n' +
        '         (-)  \\  |  /  (-)\n' +
        '      (-) --- [ OIL ] --- (-)    (Tail inside oil!)\n' +
        '         (-)  /  |  \\  (-)       (Ionic head in water!)\n' +
        '            (-)  (-)  (-)',
      description: 'Hydrophobic tails anchor inside oil droplets while negatively charged hydrophilic heads repel neighbours and keep grease suspended in rinse water.',
    },
    workedExamples: [
      {
        problem: 'Explain why soap fails to lather immediately in borehole water containing Ca(HCO₃)₂, whereas synthetic detergent powder foams instantaneously.',
        steps: [
          'Soap ions (RCOO⁻) react with Ca²⁺ forming insoluble calcium stearate precipitate (grey scum) until all Ca²⁺ ions are used up.',
          'Synthetic detergent ions (R–SO₃⁻) form SOLUBLE calcium salts—so zero scum precipitates and lather erupts immediately!',
        ],
        answer: 'Soap precipitates insoluble calcium scum; synthetic detergents form soluble calcium salts and lather instantly.',
      },
    ],
    keyPoints: [
      'Fats = saturated solids; Oils = unsaturated liquids (hydrogenation → margarine using Ni catalyst!).',
      'Saponification: Oil + NaOH (bar soap) OR KOH (soft liquid/black soap) → Soap + Glycerol.',
      'Salting out (adding NaCl brine) floats solid soap out cleanly.',
      'Hydrophobic tail loves oil; Hydrophilic ionic head loves water.',
      'Detergents never form scum in hard water!',
    ],
    topicSummary:
      'Triglyceride fats and oils undergo hydrogenation into margarine and alkaline saponification into soap + glycerol, lifted out via salting out. Micelle bridges dissolve grease cleanly, while synthetic sulphonate detergents outshine soap inside hard water.',
    practiceQuestions: [
      {question: 'Distinguish structurally between a fat and an oil at room temperature.', answer: 'Fats hold mainly saturated single C–C chains (solid at room temp); oils hold unsaturated C=C double bonds (liquid at room temp).'},
      {question: 'Name the exact catalyst and gas used to turn vegetable oil into margarine.', answer: 'Hydrogen gas (H₂) over finely divided Nickel (Ni) catalyst (~180°C).'},
      {question: 'Write a word equation for saponification and explain the role of adding common salt (salting out).', answer: 'Fat/Oil + Sodium hydroxide —heat→ Soap + Glycerol. Brine (NaCl) lowers soap solubility so solid soap precipitates and floats for skimming off.'},
      {question: 'Contrast NaOH soap with KOH soap.', answer: 'NaOH gives hard solid bar soap; KOH gives soft/liquid soap (like Nigerian black soap).'},
      {question: 'State two advantages of soap over detergents AND two advantages of detergents over soap.', answer: 'Soap: biodegradable & renewable raw materials. Detergent: no scum in hard water & works well in acidic/cold water.'},
      {question: 'Define the terms hydrophobic and hydrophilic inside a soap molecule.', answer: 'Hydrophobic = water-hating, oil-loving non-polar hydrocarbon tail; Hydrophilic = water-loving polar/ionic –COO⁻Na⁺ head.'},
    ],
  },
  {
    id: 'ss2-chemistry-t3-s5',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'chemistry',
    order: 24,
    title: 'Qualitative Analysis (Cations & Anions)',
    summary:
      'Master practical drill consolidating cation precipitates, anion confirmatory tests (CO₃²⁻, SO₃²⁻, SO₄²⁻, Cl⁻, Br⁻, I⁻, NO₃⁻), heat decomposition tests, and SS2 end-of-year salt identification.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Putting cations, anions, gases, and thermal heating all together turns you into a fearless detective inside WAEC Paper 3! Notice a sharp smell? Watch a white solid turn yellow when hot then white when cool (ZnO!)? That single clue solves the entire salt table in seconds!',
    definitions: [
      {term: 'Thermal Decomposition Colour Clues', meaning: 'Heating dry salts reveals classic metals: ZnO (yellow hot, white cool!); PbO (reddish-brown hot, yellow cool!); CuO (black!).'},
      {term: 'Sulphite (SO₃²⁻) vs Sulphate (SO₄²⁻)', meaning: 'Both give white ppt with BaCl₂—ONLY dil. HCl dissolves BaSO₃ (releasing SO₂ turning K₂Cr₂O₇ green!), while BaSO₄ stays INSOLUBLE!'},
      {term: 'Carbonate (CO₃²⁻) vs Hydrogencarbonate (HCO₃⁻)', meaning: 'Both fizz w/ acid → CO₂. Only CO₃²⁻ precipitates white MgCO₃ immediately with cold MgSO₄ (HCO₃⁻ needs heating!).'},
      {term: 'Brown Gas NO₂ Clue', meaning: 'Heating most metal nitrates (Pb(NO₃)₂, Cu(NO₃)₂) crackles releasing brown NO₂ fumes + O₂ relighting a glowing splint!'},
      {term: 'Decrepitation', meaning: 'Crackling sound emitted when crystalline salts like Pb(NO₃)₂ or NaCl are heated as trapped moisture escapes and shatters crystals.'},
      {term: 'Sublimation', meaning: 'Direct change from solid to vapour on heating and re-deposition on cool glass walls without melting (e.g., NH₄Cl, I₂).'},
    ],
    formulas: [],
    sections: [
      {
        heading: 'Dry Heating Clues That Instantly Identify Unknown Solids',
        paragraphs: ['Always look for vapour, colour shift, and gas clues while warming a dry solid gently:'],
        bullets: [
          'White solid turns YELLOW when hot, WHITE again when cool → ZINC OXIDE (ZnO)!',
          'White solid crackles ("decrepitates"), releases BROWN NO₂ + O₂, leaves yellow solid (orange hot) → Pb(NO₃)₂!',
          'Pale green solid (CuCO₃) turns BLACK (CuO) releasing CO₂ (turns limewater milky)!',
          'White solid sublimes cleanly up cooler tube walls with NO residue → NH₄Cl!',
        ],
      },
      {
        heading: 'Never Mix Up SO₃²⁻ and SO₄²⁻ (Classic Exam Pair!)',
        paragraphs: ['Add BaCl₂ FIRST, then add excess dilute HCl:'],
        bullets: [
          'White ppt persists completely in excess dil. HCl → SULPHATE (SO₄²⁻)!',
          'White ppt DISSOLVES cleanly in dil. HCl releasing choking SO₂ (green w/ K₂Cr₂O₇) → SULPHITE (SO₃²⁻)!',
        ],
      },
    ],
    typesList: [
      {name: 'CO₃²⁻ (Carbonate)', description: 'Fizzes w/ dil. acid → CO₂ (limewater milky).', example: 'White ppt w/ cold MgSO₄.'},
      {name: 'SO₄²⁻ (Sulphate)', description: 'White ppt w/ BaCl₂ INSOLUBLE in dil. HCl.', example: 'CuSO₄, Na₂SO₄.'},
      {name: 'SO₃²⁻ (Sulphite)', description: 'White ppt w/ BaCl₂ SOLUBLE in dil. HCl → SO₂!', example: 'Turns orange K₂Cr₂O₇ green.'},
      {name: 'NO₃⁻ (Nitrate)', description: 'Brown Ring Test (FeSO₄ + conc. H₂SO₄).', example: 'Also brown NO₂ fumes when heated w/ Cu + H₂SO₄.'},
    ],
    characteristics: [
      'Always note ALL three practical steps: (1) TEST, (2) OBSERVATION, (3) INFERENCE — never skip an empty cell!',
      'Write exact gas confirmation tests (e.g. "pungent gas turned damp blue litmus red & K₂Cr₂O₇ green → SO₂"!).',
    ],
    advantages: [
      'Systematic dry + wet testing eliminates guessing across all unknown WAEC salt samples A, B, and C.',
    ],
    disadvantages: [
      'Overheating organic compounds or using unwashed spatulas cross-contaminates flame and precipitate colours.',
    ],
    table: {
      title: 'Complete Anion Identification Master Table',
      headers: ['Anion', 'Reagent Added', 'Exact Positive Observation'],
      rows: [
        ['CO₃²⁻', 'Dil. HCl', 'Brisk fizz; CO₂ turns limewater milky'],
        ['SO₃²⁻', 'BaCl₂ then dil. HCl', 'White ppt DISSOLVES; SO₂ turns K₂Cr₂O₇ green'],
        ['SO₄²⁻', 'BaCl₂ then dil. HCl', 'White ppt stays INSOLUBLE in acid!'],
        ['Cl⁻', 'Dil. HNO₃ + AgNO₃', 'White ppt; dissolves in dil. NH₃'],
        ['Br⁻', 'Dil. HNO₃ + AgNO₃', 'Cream ppt; dissolves in conc. NH₃'],
        ['I⁻', 'Dil. HNO₃ + AgNO₃', 'Yellow ppt; insoluble in all NH₃'],
        ['NO₃⁻', 'Fresh FeSO₄ + conc. H₂SO₄', 'Sharp BROWN RING at liquid junction'],
      ],
    },
    diagram: {
      title: 'Heating Mystery Solids — Instant Colour Signals',
      ascii:
        '  [White solid] --(Heat)--> Yellow hot / White cool  ==>  ZnO (from ZnCO₃/Zn(NO₃)₂!)\n' +
        '  [Green solid] --(Heat)--> Black powder + CO₂↑      ==>  CuO (from CuCO₃!)\n' +
        '  [White solid] --(Heat)--> Sublimes up cool wall!   ==>  NH₄Cl!\n' +
        '  [White solid] --(Heat)--> Brown NO₂ + O₂ + Yellow  ==>  Pb(NO₃)₂!',
      description: 'Thermal colour clues speed up cation identification even before adding a single liquid drop.',
    },
    workedExamples: [
      {
        problem: 'A green crystalline solid C is heated strongly. It turns black and emits a gas turning limewater milky. Dissolving the black residue in warm dil. H₂SO₄ forms a blue solution giving a deep-blue colour in excess NH₃. Deduce C and name the black residue.',
        steps: [
          'Green solid → black powder + CO₂ (milky limewater) points to CuCO₃ → CuO + CO₂.',
          'Deep-blue complex in excess NH₃ confirms Cu²⁺.',
        ],
        answer: 'Solid C = Copper(II) trioxocarbonate(IV), CuCO₃. Black residue = Copper(II) oxide, CuO.',
      },
    ],
    keyPoints: [
      'ZnO = yellow hot, white cool! PbO = red-brown hot, yellow cool! CuO = black!',
      'BaSO₄ stays insoluble in HCl; BaSO₃ dissolves releasing SO₂.',
      'Heating Pb(NO₃)₂ crackles releasing brown NO₂ + O₂.',
      'CO₃²⁻ gives immediate white ppt with cold MgSO₄; HCO₃⁻ does not until heated.',
      'Congratulations on completing all 24 SS2 Chemistry chapters offline!',
    ],
    topicSummary:
      'Uniting dry-heating colour shifts, cation NaOH/NH₃ precipitates, flame colours, and confirmatory anion reagents equips students to unmask any unknown salt swiftly and accurately on WAEC Paper 3.',
    practiceQuestions: [
      {question: 'How do you distinguish cleanly between solid Na₂SO₄ and solid Na₂SO₃?', answer: 'Add BaCl₂ solution (both give white ppt), then add excess dil. HCl: BaSO₄ remains insoluble, whereas BaSO₃ dissolves releasing SO₂ (turns orange K₂Cr₂O₇ green).'},
      {question: 'Identify a white oxide that turns bright yellow when heated and white again upon cooling.', answer: 'Zinc oxide (ZnO).'},
      {question: 'Write a balanced equation for heating solid lead(II) nitrate, Pb(NO₃)₂.', answer: '2Pb(NO₃)₂(s) —heat→ 2PbO(s) + 4NO₂(g)↑ + O₂(g)↑.'},
      {question: 'Distinguish between aqueous Na₂CO₃ and NaHCO₃ without heating first.', answer: 'Add cold aqueous MgSO₄: Na₂CO₃ yields an immediate white precipitate (MgCO₃), while NaHCO₃ stays clear until boiled.'},
      {question: 'Name the two gases liberated when Cu(NO₃)₂ crystals are heated strongly.', answer: 'Brown nitrogen(IV) oxide (NO₂) and colourless oxygen (O₂, relights glowing splint).'},
      {question: 'State the three required column headings in a standard WAEC qualitative analysis table.', answer: 'TEST | OBSERVATION | INFERENCE.'},
    ],
  },
];
