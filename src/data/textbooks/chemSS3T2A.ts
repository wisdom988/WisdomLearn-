import type {LessonTopic} from '../../types';

export const CHEM_SS3_T2A_TOPICS: LessonTopic[] = [
  {
    id: 'ss3-chem-4',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 9,
    title: 'Metals & Their Compounds (Extraction)',
    summary:
      'Physical/chemical trends of metal compounds (oxides, hydroxides, carbonates, chlorides, nitrates), amphoteric behaviour (Al, Zn, Pb), rusting of iron, cathodic/sacrificial protection, and ore concentration.',
    readMinutes: 18,
    notes: [],
    introduction:
      'After pure metals leave the furnace, most of their real chemistry happens through their compounds: white amphoteric zinc oxide in sunscreen, shiny anodized aluminium frames, galvanized iron roofs resisting tropical rain, and basic oxygen converters turning brittle pig iron into earthquake-resistant skyscrapers!',
    definitions: [
      {term: 'Amphoteric Oxide', meaning: 'A metal oxide (specifically ZnO, Al₂O₃, PbO) that reacts chemically with BOTH acids AND strong alkalis to produce salt and water.'},
      {term: 'Froth Flotation', meaning: 'Ore concentration method where powdered sulphide ore clings to soapy air bubbles rising to the surface while sandy gangue sinks.'},
      {term: 'Rusting', meaning: 'Electrochemical corrosion of iron in the simultaneous presence of oxygen (O₂) and water (H₂O), forming hydrated iron(III) oxide (Fe₂O₃·xH₂O).'},
      {term: 'Galvanizing', meaning: 'Coating iron or steel with a thin layer of zinc; zinc protects both by barrier action and sacrificial protection even if scratched.'},
      {term: 'Sacrificial Protection', meaning: 'Attaching a more reactive metal block (e.g., Mg or Zn) to iron pipes or ship hulls so the reactive metal corrodes first as the anode.'},
      {term: 'Anodizing', meaning: 'Electrolytic process that thickens the protective Al₂O₃ oxide coat on aluminium made the anode in dilute H₂SO₄.'},
      {term: 'Calcination', meaning: 'Heating a carbonate or hydrated ore strongly in limited air to drive off CO₂ or water of crystallization and form an oxide.'},
      {term: 'Steel', meaning: 'An alloy of iron containing carefully controlled carbon (0.1–1.5%) plus optional metals like Cr/Ni to enhance strength, elasticity, or rust resistance.'},
    ],
    formulas: [
      {label: 'Amphoteric Action (Al₂O₃ + Acid)', expression: 'Al₂O₃(s) + 6HCl(aq) → 2AlCl₃(aq) + 3H₂O(l)', notes: 'Acts as a base.'},
      {label: 'Amphoteric Action (Al₂O₃ + Alkali)', expression: 'Al₂O₃(s) + 2NaOH(aq) + 3H₂O → 2NaAl(OH)₄(aq)', notes: 'Acts as an acid (forms aluminate).'},
      {label: 'Rust Formation Summary', expression: '4Fe + 3O₂ + 2xH₂O → 2Fe₂O₃·xH₂O', notes: 'Reddish-brown flaky solid.'},
    ],
    sections: [
      {
        heading: 'Chemistry of Key Metal Compounds (Zn, Al, Pb, Fe, Cu)',
        paragraphs: [
          'Remember the ZAP trio (Zinc, Aluminium, Lead): their oxides and hydroxides are AMPHOTERIC—they dissolve in excess NaOH solution to form soluble zincates, aluminates, and plumbates!',
          'Most metal carbonates decompose on heating (except Na₂CO₃ and K₂CO₃). Remember the colour clue: ZnO is yellow when hot and white when cold; PbO is reddish-brown hot and yellow cold; CuO is permanently black; Fe₂O₃ is reddish-brown.',
        ],
        bullets: [
          'Concentration steps before smelting: crushing → gravity washing (SnO₂), magnetic separation (Fe₃O₄), or froth flotation (CuFeS₂, ZnS).',
          'Converting pig iron (~4% C) to steel: oxygen lancing in a Basic Oxygen Furnace burns off excess C (as CO/CO₂), S, P, and Si (trapped as basic slag with CaO).',
        ],
      },
      {
        heading: 'Rusting Conditions & Industrial Corrosion Prevention',
        paragraphs: [
          'Classic 3-test-tube proof: (A) Iron nail in ordinary air + tap water → RUSTS fast. (B) Nail in boiled water sealed with oil layer (no O₂) → NO rust. (C) Nail with dry anhydrous CaCl₂ (no H₂O) → NO rust! Electrolytes like seawater (NaCl) accelerate rusting dramatically by boosting ionic conductivity.',
        ],
        bullets: [
          'Barrier coating: painting, oiling/greasing, plastic coating, electroplating (Cr/Ni/Sn). Warning: scratching tin-plated steel speeds up iron rusting because Fe is more reactive than Sn!',
          'Sacrificial / Cathodic protection: galvanizing with Zn (even when scratched, Zn corrodes FIRST saving Fe!), or bolting Mg/Zn blocks onto buried oil pipelines and ocean ship hulls.',
        ],
      },
    ],
    typesList: [
      {name: 'Basic Oxides', description: 'React with acids only to give salt + water.', example: 'Na₂O, CaO, MgO, CuO, FeO.'},
      {name: 'Amphoteric Oxides (ZAP)', description: 'React with BOTH acids and strong alkalis.', example: 'ZnO, Al₂O₃, PbO.'},
      {name: 'Mild Steel vs Stainless Steel', description: 'Low-carbon structural vs Cr/Ni corrosion-proof steel.', example: 'Mild steel (car bodies/nails); Stainless steel (surgical tools/cutlery).'},
    ],
    characteristics: [
      'A metal oxide’s basicity decreases across a period from basic (Na₂O) → amphoteric (Al₂O₃) → acidic (SiO₂, SO₃).',
      'Iron exhibits two stable compound series: Iron(II) salts are pale green and oxidized easily to yellow-brown Iron(III) salts.',
      'Thermite welding uses aluminium powder to displace iron violently from Fe₂O₃ (2Al + Fe₂O₃ → Al₂O₃ + 2Fe + huge heat) to join railway tracks.',
    ],
    advantages: [
      'Sacrificial galvanizing and stainless steel alloying multiply the service lifespan of bridges, roofs, and marine pipelines.',
      'Amphoteric Bayer digestion cleanly separates bauxite Al₂O₃ from insoluble Fe₂O₃ red mud.',
    ],
    disadvantages: [
      'Rust is porous and flakes away, constantly exposing fresh iron until entire structures collapse.',
      'Scratched tin-plating accelerates underlying iron corrosion rather than preventing it.',
    ],
    table: {
      title: 'Action of Excess NaOH & Colour-on-Heating for Common Metal Oxides',
      headers: ['Metal Oxide', 'Colour Cold', 'Colour Hot', 'In Excess NaOH(aq)', 'Oxide Nature'],
      rows: [
        ['ZnO', 'White', 'Yellow', 'Dissolves (colourless zincate)', 'Amphoteric'],
        ['Al₂O₃', 'White', 'White', 'Dissolves (colourless aluminate)', 'Amphoteric'],
        ['PbO', 'Yellow', 'Reddish-brown', 'Dissolves (colourless plumbate)', 'Amphoteric'],
        ['CuO', 'Black', 'Black', 'Insoluble', 'Basic'],
        ['Fe₂O₃', 'Reddish-brown', 'Darker brown', 'Insoluble', 'Basic'],
      ],
    },
    diagram: {
      title: 'Sacrificial Protection (Zn vs Fe) vs Tin-Plate Scratch Effect',
      ascii:
        '   GALVANIZED STEEL (SCRATCHED)        TIN-PLATED STEEL (SCRATCHED)\n' +
        '    [ Zn ]   air/H2O   [ Zn ]           [ Sn ]   air/H2O   [ Sn ]\n' +
        '   ====|====  drop   ====|====         ====|====  drop   ====|====\n' +
        '   [    Iron (Fe) stays SAFE ]         [  Iron (Fe) RUSTS FAST!  ]\n' +
        '   Zn more reactive -> Zn corrodes!    Fe more reactive -> Fe corrodes!',
      description: 'When scratched in moist air, zinc (more reactive) becomes the sacrificial anode and spares iron; tin (less reactive) forces iron to become the anode and accelerates rusting.',
    },
    workedExamples: [
      {
        problem: 'Explain why underground steel oil pipelines in the Niger Delta often have magnesium blocks connected to them by thick copper cables.',
        steps: [
          'Damp saline soil acts as an electrolyte causing electrochemical rusting of iron pipes.',
          'Magnesium is more electropositive (reactive) than iron.',
          'Mg becomes the sacrificial anode (Mg → Mg²⁺ + 2e⁻), feeding electrons to the iron pipe so Fe remains the protected cathode.',
        ],
        answer: 'Magnesium provides sacrificial (cathodic) protection: it oxidizes preferentially instead of the iron pipeline and is cheaply replaced when consumed.',
      },
    ],
    keyPoints: [
      'ZAP (ZnO, Al₂O₃, PbO) oxides & hydroxides are amphoteric—dissolve in both acids and strong alkalis.',
      'ZnO turns yellow when hot and white when cold; PbO is yellow cold and reddish-brown hot.',
      'Rusting strictly requires BOTH O₂ AND H₂O; salt speeds it up.',
      'Galvanized steel (Zn) protects even when scratched; scratched tin-plate (Sn) speeds rusting!',
      'Froth flotation concentrates sulphide ores; Basic Oxygen Converter turns pig iron into steel.',
    ],
    topicSummary:
      'Beyond pure metal smelting, amphoteric ZAP compounds, thermal colour clues, steel refining, and electrochemical corrosion control (galvanizing, tin-plating, sacrificial anodes, anodizing) govern real-world metallurgy and infrastructure durability.',
    practiceQuestions: [
      {question: 'Write balanced chemical equations showing that zinc oxide (ZnO) is amphoteric.', answer: 'With acid: ZnO + 2HCl → ZnCl₂ + H₂O. With alkali: ZnO + 2NaOH + H₂O → Na₂Zn(OH)₄.'},
      {question: 'State the two substances essential for iron to rust, and explain why salt water makes cars rust faster.', answer: 'Oxygen (O₂) and water (H₂O). Salt dissolves into ions making water a strong electrolyte that speeds up electrochemical electron/ion transfer.'},
      {question: 'Why is zinc preferred over tin for coating iron roofing sheets exposed to rain and scratches?', answer: 'Zinc is more reactive than iron, so even if scratched it corrodes sacrificially to protect iron. Tin is less reactive, so scratching tin-plate accelerates iron rusting.'},
      {question: 'What is froth flotation, and for what type of ores is it used?', answer: 'An ore concentration method bubbling air through soapy water to float hydrophobic mineral particles off earthy gangue—used mainly for sulphide ores like CuFeS₂ and ZnS.'},
      {question: 'Explain why anhydrous calcium chloride is placed in one control tube in the rusting experiment.', answer: 'It acts as a drying agent to absorb all water vapour, proving that iron does not rust in dry air without moisture.'},
      {question: 'What are the alloying elements in stainless steel, and what practical property do they add?', answer: 'Iron (Fe) alloyed with Chromium (Cr) and Nickel (Ni) (plus small C), forming a self-healing chromium oxide skin that resists rusting and staining.'},
    ],
  },
  {
    id: 'ss3-chem-5',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 10,
    title: 'Electrochemical Cells & Electrode Potentials',
    summary:
      'Quantitative reduction-potential ranking (electrochemical series), predicting feasibility of redox & displacement reactions, Nernst concentration concept, ΔG° = −nFE°cell, and cell corrosion chemistry.',
    readMinutes: 19,
    notes: [],
    introduction:
      'A table of Standard Electrode Potentials (E°) is like a global leaderboard of electron greed! F₂ sits at the very top (+2.87 V) aggressively snatching electrons from everything else, while Li sits at the bottom (−3.04 V) gladly giving electrons away. Once you read that leaderboard, you can predict thousands of reactions in seconds!',
    definitions: [
      {term: 'Electrochemical Series (E° Table)', meaning: 'A ranked list of half-cells ordered by standard reduction potential (E°), from strongest reducing agents (most negative) to strongest oxidizing agents (most positive).'},
      {term: 'Reduction Half-Potential', meaning: 'Convention writing every E° equation as a reduction (gain of electrons), e.g., Cu²⁺ + 2e⁻ ⇌ Cu, E° = +0.34 V.'},
      {term: 'Anticlockwise Rule', meaning: 'When two half-equations are ranked with the more negative E° above the more positive E°, the spontaneous electron flow runs from upper-right (reducing agent) to lower-left (oxidizing agent).'},
      {term: 'Nernst Equation', meaning: 'Formula showing how non-standard concentrations or temperatures shift actual cell voltage (Ecell) away from E°cell.'},
      {term: 'Faraday Constant (F)', meaning: 'Total electric charge carried by one mole of electrons: F ≈ 96,500 C/mol (exact 96,485 C/mol).'},
      {term: 'Overpotential', meaning: 'Extra voltage beyond theoretical E° needed to drive a sluggish electrode reaction (commonly gas evolution like H₂ or O₂).'},
      {term: 'Disproportionation', meaning: 'A redox reaction where the same element simultaneously undergoes both oxidation and reduction (checked using E° values!).'},
      {term: 'Standard Free Energy (ΔG°)', meaning: 'Maximum useful non-PV electrical work obtainable from a cell: ΔG° = −nFE°cell (in joules).'},
    ],
    formulas: [
      {label: 'Gibbs Free Energy from EMF', expression: 'ΔG° = −nFE°cell', notes: 'Convert J to kJ by dividing by 1,000.'},
      {label: 'Nernst Equation (at 298 K)', expression: 'E = E° − (0.0592 / n) log₁₀ Q', notes: 'Q = [products]/[reactants] (omit pure solids).'},
      {label: 'Equilibrium Link', expression: 'E°cell = (0.0592 / n) log₁₀ Kc', notes: 'At equilibrium, Ecell = 0 and Q = Kc.'},
    ],
    sections: [
      {
        heading: 'Using E° Rankings to Predict Displacement & Reactivity',
        paragraphs: [
          'Compare two metals or non-metals directly: the species with the MORE NEGATIVE E° reduces the ion of the species with the MORE POSITIVE E°. For example, Fe (E° = −0.44 V) displaces Cu²⁺ (E° = +0.34 V) giving E°cell = +0.78 V, turning blue CuSO₄ pale green!',
          'Similarly, for halogens: Cl₂ (+1.36 V) oxidizes Br⁻ (+1.07 V) and I⁻ (+0.54 V), yielding brown Br₂ or violet/black I₂—but I₂ CANNOT oxidize Cl⁻!',
        ],
        bullets: [
          'Metals with E° < 0.00 V (Zn, Fe, Mg) displace H₂ gas from dilute acids; metals with E° > 0.00 V (Cu, Ag, Au) do NOT react with dilute HCl/H₂SO₄!',
          'Always check if a kinetic barrier (e.g., tough Al₂O₃ coat on aluminium) or insolubility (e.g., PbSO₄ coating) slows an otherwise spontaneous E° reaction.',
        ],
      },
      {
        heading: 'Concentration Effects (Nernst) & Corrosion as a Cell',
        paragraphs: [
          'Under non-standard conditions (say [Cu²⁺] drops from 1.0 M to 0.001 M), Le Chatelier shifts Cu²⁺ + 2e⁻ ⇌ Cu to the LEFT, dropping the actual voltage slightly! Increasing reactant ion concentration raises Ecell; increasing product ion concentration lowers Ecell.',
          'Rusting is simply a microscopic galvanic cell on wet iron: at an oxygen-poor spot (anode), Fe → Fe²⁺ + 2e⁻; electrons travel through the iron itself to an oxygen-rich droplet rim (cathode), where O₂ + 2H₂O + 4e⁻ → 4OH⁻. Then Fe²⁺ + 2OH⁻ → Fe(OH)₂ → oxidized by air to reddish Fe₂O₃·xH₂O!',
        ],
      },
    ],
    typesList: [
      {name: 'Metal–Metal Ion Half-Cell', description: 'Solid metal dipping in its salt solution.', example: 'Cu(s) | Cu²⁺(aq).'},
      {name: 'Gas–Ion Half-Cell', description: 'Gas bubbled over inert Pt wire in ion solution.', example: 'Pt | H₂(g) | H⁺(aq) or Pt | Cl₂(g) | Cl⁻(aq).'},
      {name: 'Ion–Ion Redox Half-Cell', description: 'Two soluble oxidation states with inert Pt electrode.', example: 'Pt | Fe³⁺(aq), Fe²⁺(aq) (E° = +0.77 V).'},
    ],
    characteristics: [
      'Higher positive E° → stronger oxidizing agent (accepts electrons easily); e.g., acidified MnO₄⁻ (+1.51 V) oxidizes Fe²⁺ (+0.77 V).',
      'Lower negative E° → stronger reducing agent (loses electrons easily); e.g., K (−2.93 V) and Mg (−2.37 V).',
      'Note: thermodynamic feasibility (E°cell > 0) does NOT guarantee fast reaction rate—high activation energy can keep a reaction frozen!',
    ],
    advantages: [
      'Linking ΔG°, E°cell, and Kc allows chemists to calculate huge equilibrium constants from a simple voltmeter reading.',
      'Identifies exact conditions needed to run selective electro-deposition and water-treatment sensors.',
    ],
    disadvantages: [
      'E° predictions assume 1 M, 1 atm, 298 K and ignore slow kinetics or protective surface oxide films.',
    ],
    table: {
      title: 'Selected Standard Reduction Potentials (298 K)',
      headers: ['Half-Reaction (Reduction)', 'E° (V)', 'Oxidizing Strength', 'Reducing Strength (Reverse)'],
      rows: [
        ['F₂(g) + 2e⁻ ⇌ 2F⁻(aq)', '+2.87', 'Strongest oxidizer', 'Weakest reducer (F⁻)'],
        ['Cl₂(g) + 2e⁻ ⇌ 2Cl⁻(aq)', '+1.36', 'Very strong', 'Weak'],
        ['Ag⁺(aq) + e⁻ ⇌ Ag(s)', '+0.80', 'Strong', 'Weak'],
        ['Fe³⁺(aq) + e⁻ ⇌ Fe²⁺(aq)', '+0.77', 'Strong', 'Moderate (Fe²⁺)'],
        ['Cu²⁺(aq) + 2e⁻ ⇌ Cu(s)', '+0.34', 'Moderate', 'Weak'],
        ['2H⁺(aq) + 2e⁻ ⇌ H₂(g)', '0.00', 'Reference (SHE)', 'Reference'],
        ['Fe²⁺(aq) + 2e⁻ ⇌ Fe(s)', '−0.44', 'Weak', 'Strong (Fe)'],
        ['Zn²⁺(aq) + 2e⁻ ⇌ Zn(s)', '−0.76', 'Very weak', 'Very strong (Zn)'],
      ],
    },
    diagram: {
      title: 'Reading E° Direction: Stronger Reducer vs Stronger Oxidizer',
      ascii:
        '   More Negative E°  [Zn2+ + 2e- <=> Zn]  (-0.76 V)  <-- loses e- (anode)\n' +
        '                                       \\\n' +
        '                                        v  e- drop spontaneously!\n' +
        '   More Positive E°  [Cu2+ + 2e- <=> Cu]  (+0.34 V)  <-- gains e- (cathode)\n' +
        '   --------------------------------------------------------------------\n' +
        '   Overall: Zn + Cu2+ -> Zn2+ + Cu   |   E°cell = +1.10 V   |   ΔG° < 0',
      description: 'Electrons always flow downhill thermodynamically from a more negative E° reducing species (Zn) toward a more positive E° oxidizing species (Cu²⁺).',
    },
    workedExamples: [
      {
        problem: 'Calculate the standard Gibbs free energy change (ΔG°) in kJ/mol for the Daniell cell: Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), given E°cell = +1.10 V and F = 96,500 C/mol.',
        steps: [
          'Count moles of electrons transferred (n): Zn → Zn²⁺ + 2e⁻, so n = 2.',
          'Apply ΔG° = −nFE°cell = −(2) × (96,500 C/mol) × (1.10 J/C).',
          'ΔG° = −212,300 J/mol.',
          'Convert to kJ/mol: −212,300 ÷ 1,000 = −212.3 kJ/mol.',
        ],
        answer: 'ΔG° = −212.3 kJ/mol (strongly spontaneous!).',
      },
      {
        problem: 'Use the table values (Fe³⁺/Fe²⁺ = +0.77 V; I₂/I⁻ = +0.54 V) to state whether Fe³⁺ can oxidize I⁻ ions in aqueous solution.',
        steps: [
          'Proposed cathode (reduction): Fe³⁺ + e⁻ → Fe²⁺ (+0.77 V).',
          'Proposed anode (oxidation): 2I⁻ → I₂ + 2e⁻ (reverse of +0.54 V).',
          'E°cell = +0.77 − (+0.54) = +0.23 V (> 0).',
        ],
        answer: 'Yes, spontaneous! 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂ (solution turns brown from liberated iodine).',
      },
    ],
    keyPoints: [
      'Higher positive E° = stronger oxidizing agent; more negative E° = stronger reducing agent.',
      'ΔG° = −nFE°cell links electrical voltage directly to chemical spontaneity.',
      'Only metals with E° < 0.00 V displace H₂ from dilute non-oxidizing acids.',
      'Lower product concentration or higher reactant concentration raises Ecell (Nernst/Le Chatelier).',
      'Positive E°cell guarantees thermodynamic feasibility, NOT fast kinetic rate!',
    ],
    topicSummary:
      'Standard reduction potentials rank oxidizing and reducing power across chemistry, letting us compute ΔG° and equilibrium constants, predict displacement and halogen reactions, adjust voltages for concentration via Nernst, and explain corrosion electrochemically.',
    practiceQuestions: [
      {question: 'Using E° values (Cu²⁺/Cu = +0.34 V; Zn²⁺/Zn = −0.76 V), explain why copper cannot displace H₂ from dilute HCl while zinc can.', answer: 'H⁺/H₂ is 0.00 V. For Zn + 2H⁺, E°cell = +0.76 V (spontaneous). For Cu + 2H⁺, E°cell = −0.34 V (non-spontaneous).'},
      {question: 'Calculate ΔG° in kJ/mol for Mg + 2Ag⁺ → Mg²⁺ + 2Ag if E°cell = +3.17 V (F = 96,500 C/mol).', answer: 'n = 2; ΔG° = −2 × 96,500 × 3.17 = −611,810 J/mol = −611.8 kJ/mol.'},
      {question: 'How does decreasing [Cu²⁺] from 1.0 M to 0.01 M affect the voltage of a Zn/Cu Daniell cell?', answer: 'It decreases Ecell slightly, shifting Cu²⁺ + 2e⁻ ⇌ Cu left (confirmed by Nernst equation since Q increases).'},
      {question: 'Identify the strongest oxidizing agent and strongest reducing agent among: F₂ (+2.87 V), Cl₂ (+1.36 V), Fe²⁺ (−0.44 V), Li (−3.04 V).', answer: 'Strongest oxidizer: F₂ (+2.87 V). Strongest reducer: Li metal (−3.04 V).'},
      {question: 'Give one reason why a predicted positive E°cell reaction may fail to happen noticeably at room temperature.', answer: 'A very high activation energy makes the reaction kinetically too slow, or an insoluble protective oxide layer coats the reactant metal.'},
      {question: 'Write the cathodic oxygen-reduction half-equation occurring during rusting of iron in neutral wet air.', answer: 'O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq).'},
    ],
  },
  {
    id: 'ss3-chem-6',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 11,
    title: 'Nuclear Chemistry & Radioactivity',
    summary:
      'Nuclear stability (n/p ratio), alpha/beta/gamma emissions, balancing nuclear equations, half-life decay calculations, nuclear fission vs fusion, and radiation penetrating power & shielding.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Ordinary chemical reactions only shuffle outer electrons—atoms NEVER change identity! Nuclear reactions rewrite the VERY HEART of the atom, turning uranium into thorium or fusing hydrogen into helium inside the Sun—releasing millions of times more energy per gram than burning petrol!',
    definitions: [
      {term: 'Radioactivity', meaning: 'Spontaneous, random disintegration of an unstable atomic nucleus accompanied by emission of ionizing radiation (α, β, or γ) and energy.'},
      {term: 'Alpha Particle (⁴₂He)', meaning: 'A heavy, doubly positive particle identical to a helium-4 nucleus (2 protons + 2 neutrons); weakly penetrating, strongly ionizing.'},
      {term: 'Beta Particle (⁰₋₁e)', meaning: 'A high-speed electron ejected from the nucleus when a neutron splits into a proton plus an electron (¹₀n → ¹₁p + ⁰₋₁e).'},
      {term: 'Gamma Ray (γ)', meaning: 'High-frequency, zero-mass, zero-charge electromagnetic wave emitted as an excited nucleus drops to a lower energy state.'},
      {term: 'Half-Life (t½)', meaning: 'The fixed time required for exactly half of the radioactive nuclei in a sample to decay; completely independent of temperature, pressure, or chemical bonding.'},
      {term: 'Nuclear Fission', meaning: 'Splitting a heavy nucleus (e.g., U-235) after neutron capture into two lighter nuclei, releasing extra neutrons (chain reaction) and massive energy.'},
      {term: 'Nuclear Fusion', meaning: 'Combining two light nuclei (e.g., deuterium + tritium) at ultra-high temperatures (~10⁷ K) into a heavier nucleus with vast energy release.'},
      {term: 'Mass Defect & Binding Energy', meaning: 'Tiny mass lost (Δm) when nucleons bind into a nucleus, converted directly into binding energy via Einstein’s E = mc².'},
    ],
    formulas: [
      {label: 'Alpha Decay Rule', expression: 'ᴬ_Z X → ᴬ⁻⁴_(Z-2) Y + ⁴₂He', notes: 'Mass −4, Atomic number −2.'},
      {label: 'Beta Decay Rule', expression: 'ᴬ_Z X → ᴬ_(Z+1) Y + ⁰₋₁e', notes: 'Mass unchanged, Atomic number +1.'},
      {label: 'Half-Life Remaining Mass', expression: 'N = N₀ × (½)ⁿ', notes: 'n = (total time t) ÷ t½.'},
      {label: 'Einstein Mass–Energy', expression: 'E = Δm · c²', notes: 'c = 3.0 × 10⁸ m/s.'},
    ],
    sections: [
      {
        heading: 'Balancing Nuclear Equations & Decay Properties',
        paragraphs: [
          'Two rock-solid conservation rules balance EVERY nuclear equation: (1) Sum of top mass numbers (A) on LHS = RHS; (2) Sum of bottom atomic/charge numbers (Z) on LHS = RHS!',
          'Note how nuclear reactions contrast sharply with chemical reactions: nuclear decays form NEW elements, involve 10⁶× more energy, and are COMPLETELY unaffected by heat, catalysts, pressure, or whether the atom is in a compound.',
        ],
        bullets: [
          'Alpha (α): heavy +2 charge → deflected slightly toward negative plate; stopped by paper or skin; highest ionizing power.',
          'Beta (β): light −1 charge → deflected sharply toward positive plate; stopped by ~5 mm aluminium sheet; moderate ionization.',
          'Gamma (γ): neutral wave → UNDEFLECTED in electric/magnetic fields; reduced only by thick lead or metres of concrete; lowest ionization.',
        ],
      },
      {
        heading: 'Nuclear Fission vs Nuclear Fusion',
        paragraphs: [
          'Nuclear power stations split Uranium-235 with slow (thermal) neutrons: ²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3¹₀n + energy. Boron/cadmium control rods absorb extra neutrons so the chain reaction stays steady rather than exploding like an atom bomb!',
          'Nuclear fusion powers the Sun and stars: ²₁H + ³₁H → ⁴₂He + ¹₀n + enormous energy. It yields far more energy per kg than fission with almost no long-lived radioactive waste, but requires overcoming huge electrostatic repulsion between positive nuclei (~100 million °C plasma!).',
        ],
      },
    ],
    typesList: [
      {name: 'Natural Radioactivity', description: 'Spontaneous decay of unstable isotopes (e.g., U-238, C-14, K-40).', example: '²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He.'},
      {name: 'Artificial Transmutation', description: 'Bombarding stable nuclei with neutrons/α-particles.', example: '¹⁴₇N + ⁴₂He → ¹⁷₈O + ¹₁H (Rutherford, 1919).'},
      {name: 'Fission vs Fusion', description: 'Heavy split vs light join.', example: 'Power plants (U-235 fission); Sun core (H fusion).'},
    ],
    characteristics: [
      'Nuclei with Z > 83 (beyond bismuth) are all naturally unstable and radioactive.',
      'Stable light nuclei have neutron:proton (n/p) ≈ 1:1; heavy stable nuclei need n/p ≈ 1.5:1 to offset proton–proton repulsion.',
      'Radioactive decay obeys first-order kinetics—half-life stays strictly constant regardless of starting mass.',
    ],
    advantages: [
      'Fission electricity produces zero CO₂ emissions during plant operation.',
      'Compact nuclear fuels supply megawatts of power for decades from kilograms of uranium.',
    ],
    disadvantages: [
      'Ionizing radiation damages DNA causing cancer, radiation sickness, and genetic mutations.',
      'High-level radioactive fission waste stays dangerous for thousands of years; meltdowns (e.g., Chernobyl) cause severe contamination.',
    ],
    table: {
      title: 'Comparison of Alpha (α), Beta (β), and Gamma (γ) Radiation',
      headers: ['Property', 'Alpha (α)', 'Beta (β)', 'Gamma (γ)'],
      rows: [
        ['Identity', 'Helium nucleus (⁴₂He)', 'Fast electron (⁰₋₁e)', 'EM wave (no mass)'],
        ['Charge / Mass', '+2 / 4 u', '−1 / ~1/1840 u', '0 / 0'],
        ['Speed', '~5–10% speed of light', 'Up to ~90% speed of light', '100% speed of light'],
        ['Ionizing Power', 'Very strong', 'Moderate', 'Weak'],
        ['Penetration / Shield', 'Few cm air / paper', 'Few mm aluminium', 'Thick lead / thick concrete'],
        ['In Electric Field', 'Toward (−) plate (slight)', 'Toward (+) plate (sharp)', 'No deflection'],
      ],
    },
    diagram: {
      title: 'Deflection & Penetration Power of α, β, and γ Rays',
      ascii:
        '     Source   |  Paper  |  5 mm Al  |  Thick Lead (Pb)\n' +
        '   alpha (α) ->|X (STOPPED)\n' +
        '   beta  (β) --------->|X (STOPPED)\n' +
        '   gamma (γ) --------------------->|~~ (greatly weakened)\n\n' +
        '   Electric Field:   (+) plate  <--- β- (strong bend)\n' +
        '                     neutral    ---- γ  (straight)\n' +
        '                     (-) plate  <--- α2+ (slight bend)',
      description: 'Heavy α-particles ionize intensely and stop at paper; light β-particles penetrate paper but stop at aluminium; neutral γ-rays require dense lead or thick concrete shielding.',
    },
    workedExamples: [
      {
        problem: 'A radioactive isotope has a half-life of 8 days. If a hospital starts with 64 g, how much remains undecayed after 32 days?',
        steps: [
          'Find number of half-lives: n = total time ÷ t½ = 32 ÷ 8 = 4 half-lives.',
          'Successive halving: 64 g → (8 d) 32 g → (16 d) 16 g → (24 d) 8 g → (32 d) 4 g.',
          'Check formula: N = 64 × (½)⁴ = 64 ÷ 16 = 4.0 g.',
        ],
        answer: '4.0 g remains undecayed (60 g has decayed).',
      },
      {
        problem: 'Identify particle/element X in: ²²⁶₈₈Ra → ²²²₈₆Rn + X and in ¹⁴₆C → X + ⁰₋₁e.',
        steps: [
          'First: A = 226 − 222 = 4; Z = 88 − 86 = 2 → X is ⁴₂He (alpha particle).',
          'Second: A = 14 − 0 = 14; Z = 6 − (−1) = 7 → element 7 is Nitrogen: ¹⁴₇N.',
        ],
        answer: 'First: ⁴₂He (α-particle); Second: ¹⁴₇N.',
      },
    ],
    keyPoints: [
      'Always conserve both mass number (A) and atomic number (Z) in nuclear equations.',
      'Alpha lowers A by 4 and Z by 2; beta keeps A unchanged and raises Z by 1; gamma changes neither.',
      'Half-life is completely unaffected by heat, pressure, catalysts, or chemical state.',
      'Shielding order: paper (α), aluminium (β), thick lead/concrete (γ).',
      'Fission splits heavy U-235 (needs control rods); fusion joins light H isotopes at ultra-high temperatures.',
    ],
    topicSummary:
      'Unstable nuclei achieve stability by emitting α, β, or γ radiation at fixed half-lives obeying first-order kinetics. Conserved nuclear equations, shielding behavior, fission chain reactions, and stellar fusion underpin modern nuclear chemistry.',
    practiceQuestions: [
      {question: 'State three key differences between nuclear reactions and ordinary chemical reactions.', answer: 'Nuclear reactions change the nucleus/element identity (chemical only rearrange outer electrons); release ~10⁶× more energy; and are unaffected by temperature, pressure, or catalysts.'},
      {question: 'Balance: ²¹⁴₈₃Bi → ²¹⁴₈₄Po + X, and name the emitted radiation.', answer: 'X = ⁰₋₁e (beta particle).'},
      {question: 'After 24 minutes, 12.5% of a radioactive sample remains undecayed. Calculate its half-life.', answer: '12.5% = 1/8 = (½)³ → 3 half-lives elapsed. t½ = 24 ÷ 3 = 8.0 minutes.'},
      {question: 'Explain the role of boron or cadmium control rods inside a nuclear fission reactor.', answer: 'They absorb excess free neutrons to keep the chain reaction steady at one fission per generation, preventing runaway explosions.'},
      {question: 'Why does nuclear fusion require temperatures around 10⁷–10⁸ K to start?', answer: 'Positively charged light nuclei repel each other strongly; extreme heat gives them enough kinetic energy to collide closely enough for the strong nuclear force to fuse them.'},
      {question: 'Which radiation is undeflected in both electric and magnetic fields, and why?', answer: 'Gamma (γ) radiation, because it consists of neutral electromagnetic waves carrying zero electrical charge and zero rest mass.'},
    ],
  },
  {
    id: 'ss3-chemistry-t2-s1',
    classLevel: 'SS3',
    term: 'Second Term',
    subject: 'chemistry',
    order: 12,
    title: 'Hydrocarbons: Benzene & Aromaticity',
    summary:
      'Kekulé structure vs delocalized π-electron cloud, three major proofs of resonance stability, electrophilic substitution reactions (nitration, halogenation, Friedel–Crafts), hydrogenation, and industrial uses.',
    readMinutes: 17,
    notes: [],
    introduction:
      'With formula C₆H₆, benzene looks wildly unsaturated—yet pour bromine water into benzene and NOTHING HAPPENS! That baffling chemical mystery forced Friedrich Kekulé (supposedly inspired by a dream of a snake biting its tail!) and later quantum chemists to discover aromatic delocalization!',
    definitions: [
      {term: 'Aromatic Hydrocarbon (Arene)', meaning: 'A planar cyclic hydrocarbon containing a delocalized conjugated π-electron ring system conferring exceptional chemical stability (e.g., benzene, toluene).'},
      {term: 'Delocalized π-Electrons', meaning: 'Six p-electrons spread evenly across all six carbon atoms above and below the flat hexagonal ring, instead of being fixed in three alternating double bonds.'},
      {term: 'Resonance Energy', meaning: 'Extra thermodynamic stability (~152 kJ/mol for benzene) gained because electrons are delocalized across the entire ring instead of localized.'},
      {term: 'Electrophile', meaning: 'An electron-deficient, positively charged or polarized species attracted to electron-rich regions like the benzene ring (e.g., NO₂⁺, Br⁺, CH₃⁺).'},
      {term: 'Electrophilic Substitution', meaning: 'Signature reaction of benzene where an electrophile replaces a ring hydrogen atom while PRESERVING the stable aromatic π-ring intact.'},
      {term: 'Kekulé Structure', meaning: 'Early hexagonal model of benzene showing three alternating single (C–C) and double (C=C) bonds—now replaced by the delocalized circle-in-hexagon model.'},
      {term: 'Phenyl Group (–C₆H₅)', meaning: 'The functional substituent formed when one hydrogen atom is removed from a benzene ring (e.g., phenylethene / styrene).'},
      {term: 'Halogen Carrier Catalyst', meaning: 'Lewis acid catalyst (e.g., FeBr₃, AlCl₃, FeCl₃) required to polarize halogens into strong electrophiles capable of attacking benzene.'},
    ],
    formulas: [
      {label: 'Benzene Formula', expression: 'C₆H₆', notes: 'Bond angle 120°; flat regular hexagon.'},
      {label: 'Nitration of Benzene', expression: 'C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O', notes: 'Conc. H₂SO₄ catalyst at 50–55 °C.'},
      {label: 'Bromination of Benzene', expression: 'C₆H₆ + Br₂ → C₆H₅Br + HBr', notes: 'Anhydrous FeBr₃ or AlBr₃ catalyst.'},
      {label: 'Complete Hydrogenation', expression: 'C₆H₆ + 3H₂ → C₆H₁₂', notes: 'Ni catalyst, ~180 °C, high pressure (cyclohexane).'},
    ],
    sections: [
      {
        heading: 'Three Textbook Proofs Against Kekulé’s Alternating Double Bonds',
        paragraphs: [
          'If benzene truly had three ordinary C=C bonds, it would behave like cyclohexene. Experimentally, THREE facts crush the simple Kekulé picture:',
        ],
        bullets: [
          '1. Equal bond lengths: X-ray diffraction proves ALL six C–C bonds in benzene have the exact same intermediate length (0.139 nm)—shorter than C–C single (0.154 nm) yet longer than C=C double (0.134 nm)!',
          '2. Enthalpy of hydrogenation stability: Hydrogenating 1 double bond (cyclohexene → cyclohexane) releases −120 kJ/mol, so 3 bonds SHOULD release 3 × (−120) = −360 kJ/mol. Actual benzene hydrogenation releases ONLY −208 kJ/mol—meaning benzene is 152 kJ/mol MORE stable (resonance energy)!',
          '3. Substitution instead of addition: Benzene does NOT decolourize Br₂/H₂O or KMnO₄ in the cold; it undergoes electrophilic substitution to keep its stable aromatic ring intact.',
        ],
      },
      {
        heading: 'Key Reactions & Safety of Benzene',
        paragraphs: [
          'In air, benzene burns with an extremely smoky, luminous yellow flame because of its massive carbon percentage (92.3% C—same as ethyne!). With chlorine in bright UV sunlight (no FeCl₃!), benzene DOES undergo addition to form hexachlorocyclohexane (C₆H₆Cl₆, BHC insecticide).',
          'Industrial derivatives include toluene (methylbenzene, TNT/solvents), nitrobenzene (aniline dyes), styrene/phenylethene (polystyrene foam), and phenol (antiseptics, Bakelite). NOTE: Benzene liquid/vapour is a confirmed human CARCINOGEN (causes leukaemia), so schools demonstrate methylbenzene (toluene) safely instead!',
        ],
      },
    ],
    typesList: [
      {name: 'Nitration', description: 'H₂SO₄ + HNO₃ generate nitronium ion NO₂⁺ electrophile.', example: 'Forms pale-yellow oily nitrobenzene (50–55 °C).'},
      {name: 'Halogenation (Substitution)', description: 'Requires FeCl₃ / FeBr₃ halogen carrier, dark/warm.', example: 'C₆H₆ + Cl₂ → C₆H₅Cl + HCl.'},
      {name: 'Friedel–Crafts Alkylation', description: 'Adds an alkyl chain using R–Cl + anhydrous AlCl₃.', example: 'C₆H₆ + CH₃Cl → C₆H₅CH₃ (toluene) + HCl.'},
    ],
    characteristics: [
      'Every carbon atom in benzene is sp² hybridized with 120° planar bond angles and one unhybridized p-orbital perpendicular to the ring.',
      'Benzene is a colourless, sweet-smelling, non-polar liquid insoluble in water but miscible with ethanol and petrol.',
      'High C:H ratio produces heavy black soot during combustion in air.',
    ],
    advantages: [
      'Benzene and toluene are essential petrochemical starting blocks for dyes, pharmaceuticals (aspirin, paracetamol), detergents, nylon, and polystyrene.',
    ],
    disadvantages: [
      'Benzene is highly flammable, volatile, and carcinogenic—chronic exposure damages bone marrow and causes leukaemia.',
    ],
    table: {
      title: 'Cyclohexene vs Benzene (Evidence for Aromaticity)',
      headers: ['Test / Property', 'Cyclohexene (1 C=C)', 'Benzene (Delocalized Ring)'],
      rows: [
        ['C–C Bond Lengths', 'Unequal (0.154 nm & 0.134 nm)', 'All 6 equal (0.139 nm)'],
        ['Bromine Water (room temp)', 'Decolourizes instantly (addition)', 'No colour change (needs FeBr₃)'],
        ['Acidified KMnO₄', 'Purple → colourless', 'No colour change'],
        ['Preferred Reaction', 'Electrophilic addition', 'Electrophilic substitution'],
        ['ΔH Hydrogenation', '−120 kJ/mol', '−208 kJ/mol (152 kJ/mol more stable!)'],
      ],
    },
    diagram: {
      title: 'Kekulé Resonance Forms vs Delocalized π-Ring Model',
      ascii:
        '      H                   H                   H\n' +
        '      |                   |                   |\n' +
        '    /==\\                /---\\               /---\\\n' +
        '  H-|   |-H   <--->   H-|   |-H    ===    H-| O |-H   (circle = 6 deloc. e-)\n' +
        '    \\--/                \\===/               \\---/\n' +
        '      |                   |                   |\n' +
        '      H                   H                   H\n' +
        '   Kekule I            Kekule II        Modern Delocalized (0.139 nm all)',
      description: 'Rather than flipping between alternating single and double bonds, benzene’s six π-electrons circulate symmetrically around all six carbons forming one continuous doughnut-shaped electron cloud.',
    },
    workedExamples: [
      {
        problem: 'Explain why a mixture of concentrated H₂SO₄ and concentrated HNO₃ (nitrating mixture) is required to nitrate benzene, rather than HNO₃ alone.',
        steps: [
          'Benzene’s delocalized π-cloud is unusually stable and requires a very strong electrophile to attack it.',
          'Stronger acid H₂SO₄ protonates weaker HNO₃: HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻.',
          'The generated nitronium ion (NO₂⁺) acts as the potent electrophile that substitutes a hydrogen on the benzene ring.',
        ],
        answer: 'Concentrated H₂SO₄ protonates HNO₃ to generate the strong electrophile nitronium ion (NO₂⁺).',
      },
    ],
    keyPoints: [
      'All six C–C bonds in benzene are equal (0.139 nm) and planar (120° bond angles).',
      'Delocalized π-cloud adds ~152 kJ/mol resonance stability over Kekulé’s hypothetical triene.',
      'Benzene resists cold Br₂/H₂O and KMnO₄—preferring electrophilic substitution to preserve aromaticity.',
      'UV light + Cl₂ forces addition (forming C₆H₆Cl₆); FeCl₃/AlCl₃ catalyst drives substitution.',
      'Benzene is carcinogenic; schools commonly substitute methylbenzene (toluene).',
    ],
    topicSummary:
      'Benzene’s delocalized six-electron π-ring produces equal intermediate bond lengths, 152 kJ/mol extra stability, and characteristic electrophilic substitution reactions—providing the chemical backbone of modern dyes, plastics, and pharmaceuticals.',
    practiceQuestions: [
      {question: 'State three pieces of experimental evidence against Kekulé’s alternating double-bond model of benzene.', answer: 'Equal C–C bond lengths (0.139 nm); enthalpy of hydrogenation is −208 kJ/mol instead of −360 kJ/mol (152 kJ/mol extra stability); undergoes substitution instead of addition with cold Br₂ water.'},
      {question: 'Name the electrophile involved in nitrating benzene and write the temperature condition used to avoid dinitrobenzene.', answer: 'Nitronium ion (NO₂⁺). Keep temperature around 50–55 °C.'},
      {question: 'Why does benzene burn with a very sooty flame in air?', answer: 'Very high carbon percentage by mass (92.3% C) causes incomplete combustion, leaving unburnt carbon soot.'},
      {question: 'Compare the reaction of chlorine with benzene (a) in the presence of anhydrous FeCl₃ in the dark, and (b) in bright UV sunlight.', answer: '(a) Substitution: C₆H₆ + Cl₂ → C₆H₅Cl + HCl (chlorobenzene). (b) Addition: C₆H₆ + 3Cl₂ → C₆H₆Cl₆ (hexachlorocyclohexane).'},
      {question: 'Why is benzene banned from most routine school laboratory practicals?', answer: 'It is a toxic carcinogen linked to bone-marrow damage and leukaemia; safer methylbenzene (toluene) is used instead.'},
      {question: 'Write the balanced equation for converting benzene to cyclohexane and state the catalyst.', answer: 'C₆H₆ + 3H₂ → C₆H₁₂, using nickel (Ni) catalyst at ~180 °C and high pressure.'},
    ],
  },
];
