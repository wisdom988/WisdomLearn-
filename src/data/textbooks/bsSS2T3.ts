import type {LessonTopic} from '../../types';

export const BS_SS2_T3_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-basic-science-t3-s1',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'basic-science',
    order: 1,
    title: 'Environmental Monitoring & Conservation',
    summary: 'Measuring air/water pollution indicators, biochemical oxygen demand (BOD), conservation strategies, wildlife reserves, and sustainable resource use.',
    readMinutes: 14,
    notes: [
      '**High BOD (Biochemical Oxygen Demand)** signals heavy organic/sewage pollution because microbes consume oxygen rapidly.',
      'Conservation balances **biodiversity protection** with **sustainable human livelihoods** (e.g., Yankari, Cross River National Park).',
    ],
    introduction:
      'Industrial effluents, oil spills, plastics, and illegal logging degrade Nigeria’s rivers, forests, and air quality. **Environmental monitoring** uses chemical and biological indicators to measure pollution early, while **conservation science** protects ecosystems for future generations.',
    definitions: [
      {term: 'Conservation', meaning: 'Planned protection, sustainable management, and wise use of natural resources (soil, forests, wildlife, water, minerals) to prevent depletion.'},
      {term: 'Biochemical Oxygen Demand (BOD)', meaning: 'Amount of dissolved oxygen consumed by aerobic bacteria breaking down organic matter in water over 5 days at 20 °C.'},
      {term: 'Eutrophication', meaning: 'Excess nutrient enrichment (nitrates/phosphates from fertilisers) triggering algae blooms, shading underwater plants, and depleting dissolved oxygen.'},
      {term: 'Bioindicator Species', meaning: 'Organisms whose presence or absence flags environmental health (e.g., lichens indicate clean air; tubifex worms indicate polluted low-O₂ water).'},
      {term: 'Refuse/Afforestation', meaning: 'Replanting cleared land (**reforestation**) or creating new forests where none existed (**afforestation**).'},
    ],
    formulas: [
      {label: 'BOD Drop Calculation', expression: 'BOD (mg/L) = Dissolved O₂ (Day 1) − Dissolved O₂ (Day 5)', notes: 'Clean river: < 3 mg/L. Heavily polluted sewage water: > 10–30 mg/L.'},
      {label: 'Waste Hierarchy (3Rs + R)', expression: 'Reduce → Reuse → Recycle → Recover', notes: 'Preventing waste at the source always beats landfill disposal.'},
    ],
    sections: [
      {
        heading: 'Water Pollution & Eutrophication Cascade',
        paragraphs: [
          'Agricultural runoff washes fertiliser **nitrates and phosphates** into rivers → massive **algal bloom** covers the surface → submerged plants die without sunlight → bacterial decomposers multiply and consume dissolved oxygen (**spiking BOD**) → fish suffocate!',
        ],
      },
      {
        heading: 'Nigerian Conservation Reserves & Policies',
        paragraphs: [
          'Protected sites include **Yankari Game Reserve** (Bauchi), **Cross River National Park**, **Gashaka-Gumti**, and **Okomu National Park** (Edo). Agencies such as **NESREA** and **NOSDRA** enforce environmental standards against factory dumping, gas flaring, and Niger Delta oil spills.',
        ],
      },
    ],
    typesList: [
      {name: 'In-situ Conservation', description: 'Protecting species inside their natural habitat.', example: 'National parks, game reserves, marine sanctuaries.'},
      {name: 'Ex-situ Conservation', description: 'Protecting endangered species outside wild habitats.', example: 'Seed banks, botanical gardens, zoos.'},
      {name: 'Renewable Resources', description: 'Replenished naturally if harvested responsibly.', example: 'Solar, wind, timber, fish stocks.'},
      {name: 'Non-Renewable Resources', description: 'Finite geological reserves depleted on use.', example: 'Crude oil, coal, tin, uranium.'},
    ],
    characteristics: [
      'Air quality monitors track PM₂.₅/PM₁₀ soot, SO₂, NOₓ, CO, and ground-level ozone.',
      'Water monitoring checks pH (healthy: 6.5–8.5), turbidity, dissolved O₂, coliform bacteria, and heavy metals (Pb, Hg).',
      'Crop rotation, contour ploughing, and cover crops conserve fertile topsoil.',
    ],
    advantages: [
      'Preserves genetic biodiversity, medicines, climate regulation, and eco-tourism income.',
      'Early pollution alerts stop public waterborne disease outbreaks (cholera, typhoid).',
    ],
    disadvantages: [
      'Weak enforcement and poverty can drive poaching, deforestation, and artisanal oil refining pollution.',
    ],
    table: {
      title: 'Water Quality Bioindicator Organisms',
      headers: ['Water Status', 'Dissolved O₂', 'BOD', 'Typical Bioindicators'],
      rows: [
        ['Clean Unpolluted', 'High (>7 mg/L)', 'Low (<3 mg/L)', 'Mayfly larvae, stonefly, trout'],
        ['Moderately Polluted', 'Medium (4–6 mg/L)', 'Medium (4–8 mg/L)', 'Water louse, bloodworm'],
        ['Heavily Polluted', 'Very Low (<2 mg/L)', 'High (>10 mg/L)', 'Rat-tailed maggot, sludge/tubifex worm'],
      ],
    },
    diagram: {
      title: 'Eutrophication Oxygen Depletion Chain',
      ascii: '  Fertiliser Runoff -> [Algal Bloom] -> Submerged Plants Die\n                                                |\n  Fish Suffocate <--- Low Dissolved O2 <--- Bacteria Surge (High BOD)',
      description: 'Excess nutrients starve deeper aquatic ecosystems of sunlight first, then dissolved oxygen.',
    },
    workedExamples: [
      {
        problem: 'A river sample upstream of a factory holds 9.2 mg/L dissolved oxygen on Day 1 and 7.8 mg/L on Day 5. Downstream, Day 1 is 6.0 mg/L and Day 5 is 0.4 mg/L. Compute both BOD values and interpret the difference.',
        steps: [
          'Upstream BOD = `9.2 − 7.8 = 1.4 mg/L` (**clean unpolluted water**).',
          'Downstream BOD = `6.0 − 0.4 = 5.6 mg/L` (**moderately polluted** with high organic waste).',
          'Factory discharge raises microbial oxygen demand fourfold, threatening fish downstream.',
        ],
        answer: 'Upstream BOD = 1.4 mg/L (clean); Downstream BOD = 5.6 mg/L (polluted by effluent).',
      },
    ],
    keyPoints: [
      'Clean air hosts sensitive lichens; polluted low-O₂ rivers host tubifex/sludge worms.',
      'Higher BOD indicates worse organic/sewage pollution.',
      'Eutrophication kills fish indirectly through bacterial oxygen depletion.',
      'In-situ reserves (national parks) conserve whole ecosystems rather than isolated individuals.',
    ],
    topicSummary: 'Monitoring tools like BOD and bioindicators diagnose pollution swiftly so conservation reserves and sustainable policies can protect ecosystems.',
    practiceQuestions: [
      {question: 'Explain why a river with a very high BOD usually contains very few fish.', answer: 'Decomposer bacteria multiply rapidly on organic waste and consume dissolved oxygen faster than it replenishes, suffocating fish.'},
      {question: 'Name two biological indicators used respectively for clean air and heavily polluted water.', answer: 'Clean air: leafy/bushy lichens. Heavily polluted water: tubifex/sludge worms or rat-tailed maggots.'},
      {question: 'Distinguish between in-situ and ex-situ conservation with one example of each.', answer: 'In-situ protects species in their wild habitat (e.g., Yankari Game Reserve). Ex-situ maintains them artificially elsewhere (e.g., seed banks, botanical gardens).'},
      {question: 'State three agricultural practices that conserve topsoil against erosion.', answer: 'Contour ploughing, terracing slopes, crop rotation, mulching, and planting cover crops/windbreaks.'},
      {question: 'Outline the sequence of events connecting fertiliser runoff to fish kills in a lake.', answer: 'Nutrient runoff triggers surface algal bloom → blocks light → submerged plants die → decomposers boom and drain dissolved oxygen → aquatic animals suffocate.'},
      {question: 'State the full names/roles of any two Nigerian environmental regulatory bodies.', answer: 'NESREA (National Environmental Standards and Regulations Enforcement Agency — industrial/air/water standards) and NOSDRA (National Oil Spill Detection and Response Agency — oil spill response).'},
    ],
  },
  {
    id: 'ss2-basic-science-t3-s2',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'basic-science',
    order: 2,
    title: 'Industrial Chemistry in Nigeria',
    summary: 'Connecting raw materials to finished goods: petrochemicals, cement (Ewekoro/Obajana), fertiliser/Haber process, soaps, plastics, and environmental controls.',
    readMinutes: 14,
    notes: [
      'Nigeria’s major industrial raw materials include **crude oil & natural gas, limestone (`CaCO₃`), iron ore, cocoa, palm oil, and cotton**.',
      'The **Haber Process** uses **iron catalyst, 450 °C, 200 atm** to synthesise ammonia (`NH₃`) for fertilisers.',
    ],
    introduction:
      'Chemistry stops being just glassware equations once scaled into steel towers producing **cement, fuels, fertilisers, detergents, and plastics**. Studying **industrial chemistry in Nigeria** shows how local raw materials fuel agriculture, construction, and economic growth—while managing waste responsibly.',
    definitions: [
      {term: 'Petrochemicals', meaning: 'Chemical feedstocks (ethene, propene, benzene) derived by cracking crude oil/natural gas fractions to make plastics, paints, and synthetic fibres.'},
      {term: 'Haber Process', meaning: 'Reversible industrial synthesis of ammonia from nitrogen and hydrogen (**N₂ + 3H₂ ⇌ 2NH₃**) over an iron catalyst.'},
      {term: 'Contact Process', meaning: 'Industrial production of sulphuric acid (`H₂SO₄`) oxidising `SO₂ → SO₃` over **`V₂O₅` catalyst**.'},
      {term: 'Saponification', meaning: 'Alkaline hydrolysis of vegetable oil/animal fat with `NaOH` (hard bar soap) or `KOH` (soft liquid soap) plus glycerol.'},
      {term: 'Cement Clinker', meaning: 'Hard nodules formed by roasting crushed limestone (`CaCO₃`) and clay at ~1,450 °C inside a rotary kiln.'},
    ],
    formulas: [
      {label: 'Haber Process Equilibrium', expression: 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)   ΔH = −92 kJ/mol', notes: 'Iron catalyst, ~450 °C, ~200 atm compromises high yield with fast reaction rate.'},
      {label: 'Saponification Reaction', expression: 'Fat/Oil (ester) + 3NaOH --[heat]--> Glycerol + 3 Soap (RCOONa)', notes: 'Soap molecules carry a hydrophilic ionic head and hydrophobic hydrocarbon tail.'},
    ],
    sections: [
      {
        heading: 'Key Industrial Plants & Locations in Nigeria',
        paragraphs: [
          '**Cement**: Ewekoro, Sagamu (Ogun), Obajana (Kogi), Gboko (Benue) — rich limestone deposits. **Refining & Petrochemicals**: Port Harcourt, Warri, Kaduna, Dangote Refinery (Lekki). **Fertiliser**: Indorama Eleme (Rivers), Dangote Fertiliser (Lekki), Notore (Onne). **Food & Agro-processing**: Palm oil mills, breweries, flour/sugar plants.',
        ],
      },
      {
        heading: 'Why Siting Industries Near Raw Materials Matters',
        paragraphs: [
          'Factories weigh raw-material proximity, power/water availability, road/rail/port transport, labour, market demand, and waste disposal. Cement kilns sit right next to limestone quarries because raw stone is heavy and costly to haul.',
        ],
      },
    ],
    typesList: [
      {name: 'Heavy Chemicals', description: 'Produced in massive tonnage as inputs for other industries.', example: 'H₂SO₄, NH₃, NaOH, cement.'},
      {name: 'Fine Chemicals', description: 'High-purity specialised batches sold in small quantities.', example: 'Pharmaceuticals, reagents, perfumes.'},
      {name: 'Thermoplastics', description: 'Soften on heating and can be remoulded/recycled.', example: 'Polythene, PVC, PET bottles.'},
      {name: 'Thermosetting Plastics', description: 'Cross-linked chains harden permanently once moulded.', example: 'Bakelite switches, melamine plates.'},
    ],
    characteristics: [
      'Catalysts speed up industrial yields without shifting equilibrium position or raising fuel bills.',
      'Gas flaring wastes valuable methane while emitting CO₂ and soot.',
      'Effluent treatment neutralises acidic/alkaline wastewater before river discharge.',
    ],
    advantages: [
      'Local value addition creates jobs, cuts import bills, and supplies domestic farms and roads.',
    ],
    disadvantages: [
      'Unregulated cement dust, NOₓ/SO₂ emissions, and plastic litter threaten respiratory and aquatic health.',
    ],
    table: {
      title: 'Summary of Major Industrial Processes',
      headers: ['Industry', 'Raw Materials', 'Catalyst / Temp', 'Key Product'],
      rows: [
        ['Haber Process', 'N₂ (air) + H₂ (natural gas)', 'Fe, 450 °C, 200 atm', 'Ammonia (NH₃) → Urea/NPK'],
        ['Contact Process', 'Sulphur + O₂ + H₂O', 'V₂O₅, 450 °C', 'Sulphuric acid (H₂SO₄)'],
        ['Cement Kiln', 'Limestone + Clay + Gypsum', '~1,450 °C rotary kiln', 'Portland cement'],
        ['Soap Making', 'Palm/coconut oil + NaOH', 'Boil / heat', 'Bar soap + glycerol'],
      ],
    },
    diagram: {
      title: 'Fractional Distillation to Petrochemicals Value Chain',
      ascii: '  [Crude Oil] -> Refinery -> Petrol / Diesel / Kerosene (Fuels)\n                          \\-> Naphtha -> Cracking -> Ethene/Propene -> Plastics/Fibres',
      description: 'Thermal/catalytic cracking splits heavy fractions into reactive alkenes for modern manufacturing.',
    },
    workedExamples: [
      {
        problem: 'Explain why the Haber process operates at 450 °C instead of 100 °C even though the forward reaction (`N₂ + 3H₂ ⇌ 2NH₃`) is exothermic and lower temperature gives higher equilibrium yield.',
        steps: [
          'At 100 °C, equilibrium favours ammonia, **but molecules collide too slowly**, yielding almost nothing per hour.',
          'At 450 °C with an **iron catalyst**, the **reaction rate becomes fast and economical**.',
          'Unreacted `N₂` and `H₂` are recycled after cooling/liquefying `NH₃`, maximising total conversion.',
        ],
        answer: '450 °C is an economic compromise balancing fast reaction rate against reasonable equilibrium yield, with unreacted gases recycled.',
      },
    ],
    keyPoints: [
      'Nigeria’s raw materials include crude oil, natural gas, limestone, iron ore, and palm oil.',
      'Haber process makes NH₃ (Fe catalyst); Contact process makes H₂SO₄ (V₂O₅ catalyst).',
      'Saponification converts fats/oils + alkali into soap and glycerol.',
      'Cement plants locate directly beside limestone quarries to slash transport costs.',
    ],
    topicSummary: 'Chemical industries transform raw local minerals, oil, and agro-crops into cement, fertilisers, soaps, acids, and polymers.',
    practiceQuestions: [
      {question: 'Name the catalyst and approximate operating temperature/pressure used in the Haber process.', answer: 'Finely divided iron (Fe) catalyst, ~450 °C, and ~200 atm.'},
      {question: 'State the chemical name of the main raw material mined at Ewekoro and Obajana for cement production.', answer: 'Limestone (calcium carbonate, CaCO₃).'},
      {question: 'Differentiate between thermoplastics and thermosetting plastics with one example each.', answer: 'Thermoplastics soften when heated and can be reshaped/recycled (e.g., polythene, PVC). Thermosets harden irreversibly via cross-links (e.g., Bakelite, plug casings).'},
      {question: 'What is saponification and which alkali yields soft/liquid soap instead of hard bar soap?', answer: 'Alkaline hydrolysis of fats/oils to form soap and glycerol. Potassium hydroxide (KOH) yields soft/liquid soap; NaOH yields hard bar soap.'},
      {question: 'Give two factors considered when choosing a location for a large manufacturing plant.', answer: 'Proximity to raw materials, reliable power/water supply, transport links (roads/rail/ports), labour, market access, and waste-disposal facilities.'},
      {question: 'State two environmental problems linked to industrial emissions and suggest one mitigation measure for each.', answer: '1) SO₂/acid rain → install flue-gas scrubbers. 2) Untreated chemical wastewater → neutralisation and effluent treatment plants before release.'},
    ],
  },
  {
    id: 'ss2-basic-science-t3-s3',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'basic-science',
    order: 3,
    title: 'Renewable Energy Engineering Intro',
    summary: 'Sizing solar PV arrays, battery banks, inverters, wind/hydro power calculations, energy storage, and sustainable microgrid design for Nigeria.',
    readMinutes: 15,
    notes: [
      'Hydro/Wind/Solar generate electricity with **zero operational greenhouse gas emissions**.',
      'Simple solar daily formula: **`Panel Watts ≈ Daily Load (Wh) / (Peak Sun Hours × System Efficiency)`**.',
    ],
    introduction:
      'Abundant sunshine across all 36 Nigerian states, fast coastal/northern winds, and powerful rivers (Kainji, Jebba, Shiroro) give **renewable energy engineering** tremendous potential to power homes, clinics, and schools cleanly without diesel fumes or grid outages.',
    definitions: [
      {term: 'Solar Photovoltaic (PV) Cell', meaning: 'Semiconductor silicon device converting sunlight photons directly into **DC electricity** via the photovoltaic effect.'},
      {term: 'Inverter', meaning: 'Power-electronic converter turning stored **DC battery voltage** into standard **230 V AC** household electricity.'},
      {term: 'Charge Controller (MPPT/PWM)', meaning: 'Device preventing solar panels from overcharging or deeply damaging battery banks.'},
      {term: 'Peak Sun Hours (PSH)', meaning: 'Equivalent daily hours of full 1,000 W/m² sunlight (typically **4.5–6.0 hrs/day** across Nigeria).'},
      {term: 'Hydroelectric Head (H)', meaning: 'Vertical height drop of stored water behind a dam driving gravitational potential power **`P = ηρgQH`**.'},
    ],
    formulas: [
      {label: 'Solar Array Sizing', expression: 'Required Solar Wp = Daily Energy (Wh) / (PSH × 0.75)', notes: 'Factor 0.75 accounts for inverter, wiring, dust, and battery charge losses.'},
      {label: 'Battery Capacity (Ah)', expression: 'Battery Ah = (Daily Load Wh × Days Autonomy) / (System V × DoD)', notes: 'Depth of Discharge (DoD): ~0.5 for lead-acid, ~0.8 for lithium iron phosphate (LiFePO₄).'},
    ],
    sections: [
      {
        heading: 'How a Home Solar System Connects',
        paragraphs: [
          '**Solar Panels (DC)** → **Charge Controller** → **Battery Bank (DC storage)** → **Inverter (DC → 230 V AC)** → **Distribution Board & Appliances**. Clean dust off panels periodically and tilt facing slightly **South** (Nigeria sits north of the equator) for optimum annual capture.',
        ],
      },
      {
        heading: 'Comparing Renewable Sources',
        paragraphs: [
          '**Hydro (Kainji/Shiroro)**: steady baseload, low running cost, high initial dam capital. **Solar PV**: scalable from single lanterns to mini-grids, zero moving parts, needs night-time storage. **Wind**: power scales with cube of wind speed (`P ∝ v³`). **Biogas**: converts farm/kitchen waste into cooking methane.',
        ],
      },
    ],
    typesList: [
      {name: 'Solar PV', description: 'Sunlight → DC electricity via silicon wafers.', example: 'Rooftop solar home systems.'},
      {name: 'Hydroelectric Power', description: 'Gravitational water head spins turbines.', example: 'Kainji & Shiroro Dams.'},
      {name: 'Wind Turbine', description: 'Kinetic air energy rotates blades & alternator.', example: 'Katsina Wind Farm.'},
      {name: 'Biomass / Biogas', description: 'Anaerobic digestion of animal dung/food waste → CH₄.', example: 'Rural farm digesters.'},
    ],
    characteristics: [
      'Renewable systems trade **high upfront installation cost** for **minimal fuel/running cost**.',
      'Intermittency (night/calm days) requires battery storage or hybrid grid backup.',
      'Energy efficiency (LED bulbs, inverter AC) dramatically cuts required solar system size.',
    ],
    advantages: [
      'Quiet, smokeless operation with zero recurring diesel expense.',
      'Brings clean electricity to off-grid rural schools, farms, and primary healthcare centres.',
    ],
    disadvantages: [
      'Upfront capital cost for quality LiFePO₄ batteries remains steep.',
      'Improper disposal of spent lead-acid batteries pollutes soil with toxic lead.',
    ],
    table: {
      title: 'Battery Chemistries for Solar Storage',
      headers: ['Feature', 'Lead-Acid (Tubular/AGM)', 'Lithium Iron Phosphate (LiFePO₄)'],
      rows: [
        ['Safe Depth of Discharge', '~50%', '~80–90%'],
        ['Typical Cycle Life', '500–1,200 cycles', '3,000–6,000 cycles'],
        ['Weight & Maintenance', 'Heavy; distilled water needed (flooded)', 'Light; maintenance-free'],
        ['Upfront Price', 'Lower', 'Higher (cheaper per year!)'],
      ],
    },
    diagram: {
      title: 'Off-Grid Solar Home System Block Diagram',
      ascii: '  [Solar PV Panels] --(DC)--> [Charge Controller] <--> [Battery Bank]\n                                      |\n                                      v\n                                  [Inverter] --(230 V AC)--> [Lights/TV/Fans]',
      description: 'Charge controllers shield batteries while inverters deliver AC sine waves to home loads.',
    },
    workedExamples: [
      {
        problem: 'A rural health clinic needs 1,800 Wh/day. Assuming 5 Peak Sun Hours/day and 0.75 overall efficiency, calculate (a) minimum solar panel wattage, and (b) minimum 12 V LiFePO₄ battery Ah for 1 day autonomy (DoD = 0.8).',
        steps: [
          '(a) `Panel Wp = 1800 / (5 × 0.75) = 1800 / 3.75 = 480 W` (e.g., two 300 W panels = 600 W).',
          '(b) `Battery Ah = 1800 / (12 × 0.8) = 1800 / 9.6 = 187.5 Ah` (select **200 Ah LiFePO₄**).',
        ],
        answer: '(a) Minimum 480 Wp panels (choose 600 Wp); (b) Minimum 187.5 Ah (choose 200 Ah, 12 V).',
      },
    ],
    keyPoints: [
      'PV arrays generate DC; inverters convert DC to 230 V AC.',
      'Tilt solar panels slightly South in Nigeria and clean Harmattan dust regularly.',
      'Battery DoD determines safe usable stored energy.',
      'Wind power scales sharply with wind velocity (`P ∝ v³`).',
    ],
    topicSummary: 'Combining properly sized PV panels, charge controllers, safe storage batteries, and efficient loads enables reliable clean electricity.',
    practiceQuestions: [
      {question: 'State the specific role of an inverter and a charge controller in a solar home system.', answer: 'The charge controller regulates charging voltage/current to protect batteries from overcharge/deep discharge; the inverter converts DC battery power to 230 V AC for household appliances.'},
      {question: 'Why does Nigeria’s Harmattan season slightly reduce solar panel output if panels are neglected?', answer: 'Fine dust settles on panel glass, blocking/scattering sunlight photons and cutting solar irradiance until washed clean.'},
      {question: 'Calculate the hydroelectric power from water falling 20 m at 50 kg/s assuming 80% efficiency (g = 10 m/s²).', answer: 'P = η × m/t × g × h = 0.8 × 50 × 10 × 20 = 8,000 W (8 kW).'},
      {question: 'Give two advantages of LiFePO₄ batteries over traditional lead-acid solar batteries.', answer: 'Higher usable depth of discharge (~80–90% vs 50%), much longer cycle life (3,000–6,000 cycles), lighter weight, and zero topping-up maintenance.'},
      {question: 'Why should household appliances be upgraded to LED bulbs before purchasing a solar system?', answer: 'Lower daily Wh load dramatically shrinks required solar panel wattage, battery capacity, and total installation cost.'},
      {question: 'How does biogas production benefit rural farming communities environmentally?', answer: 'Anaerobic digestion converts dung/crop waste into clean methane cooking fuel (cutting firewood deforestation) plus nutrient-rich organic fertiliser slurry.'},
    ],
  },
  {
    id: 'ss2-basic-science-t3-s4',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'basic-science',
    order: 4,
    title: 'Biotechnology & Modern Medicine',
    summary: 'Applications of genetic engineering, recombinant insulin, vaccines, antibiotics, PCR diagnostics, fermentation, and bioethics.',
    readMinutes: 14,
    notes: [
      '**Antibiotics kill bacteria ONLY**—they have zero effect against viruses (colds, flu, COVID-19, HIV)!',
      'Genetic engineering inserts human insulin genes into **bacterial plasmids** for safe, mass-produced medicine.',
    ],
    introduction:
      'From **life-saving vaccines and yoghurt fermentation** to **DNA fingerprinting and CRISPR gene editing**, **biotechnology** harnesses living cells and biomolecules to solve medical, agricultural, and industrial problems worldwide.',
    definitions: [
      {term: 'Biotechnology', meaning: 'Controlled use of living organisms, cells, or enzymes to make useful products and medical technologies.'},
      {term: 'Genetic Engineering (rDNA)', meaning: 'Transferring a specific gene from one organism into another using **restriction enzymes** and **DNA ligase**.'},
      {term: 'Plasmid', meaning: 'Small circular DNA ring inside bacteria used as a **vector** to carry inserted genes.'},
      {term: 'Vaccine', meaning: 'Harmless preparation of weakened, killed, or subunit/mRNA antigens stimulating active **memory-cell immunity**.'},
      {term: 'Antibiotic Resistance', meaning: 'Evolution of bacterial strains unaffected by antibiotics due to misuse, incomplete doses, or overuse.'},
      {term: 'PCR (Polymerase Chain Reaction)', meaning: 'Rapid lab technique amplifying tiny DNA traces millions of times for disease testing or forensics.'},
    ],
    formulas: [
      {label: 'Fermentation Equation (Yeast)', expression: 'C₆H₁₂O₆ --[zymase]--> 2C₂H₅OH (Ethanol) + 2CO₂(g) + Small ATP', notes: 'Anaerobic fermentation powers bread rising, brewing, and biofuel ethanol.'},
      {label: 'Recombinant Insulin Steps', expression: 'Cut Gene + Cut Plasmid (Restriction Enzyme) → Join (Ligase) → Transform Bacteria → Ferment & Purify', notes: 'Eliminates allergic reactions once triggered by animal-extracted insulin.'},
    ],
    sections: [
      {
        heading: 'Modern Medical Breakthroughs',
        paragraphs: [
          '1. **Vaccination**: Eliminated smallpox and slashed polio/measles mortality globally. 2. **Antibiotics**: Treat bacterial infections safely—always finish the entire prescribed course! 3. **Monoclonal Antibodies & PCR**: Deliver ultra-accurate cancer targeting and rapid viral diagnostics. 4. **Organ Transplants & IVF**: Restore life and fertility.',
        ],
      },
      {
        heading: 'Agricultural Biotechnology & Bioethics',
        paragraphs: [
          'Biotech produces **vitamin-A-enriched Golden Rice**, pest-resistant cowpea (PBR Cowpea developed in Nigeria!), and drought-tolerant maize. Bioethical debates balance **food security and curing inherited diseases** against **biosafety, consent, equity, and ecological impact**.',
        ],
      },
    ],
    typesList: [
      {name: 'Traditional Biotech', description: 'Ancient controlled fermentation using yeasts and bacteria.', example: 'Yoghurt, bread, garri fermentation, ogi.'},
      {name: 'Medical Biotech', description: 'Recombinant proteins, vaccines, PCR, gene therapy.', example: 'Human insulin, malaria vaccine.'},
      {name: 'Forensic Biotech', description: 'DNA profiling matching unique STR bands.', example: 'Paternity testing, crime solving.'},
    ],
    characteristics: [
      'Restriction enzymes act as **molecular scissors** slicing DNA at exact base sequences.',
      'DNA ligase acts as **molecular glue** sealing recombinant plasmids cleanly.',
      'Bacterial fermenters operate with controlled temperature, pH, sterility, and oxygen.',
    ],
    advantages: [
      'Mass-produces pure affordable human insulin, vaccines, and disease-resistant crops.',
      'Enables precise early disease diagnosis before severe symptoms appear.',
    ],
    disadvantages: [
      'Antibiotic misuse breeds deadly superbugs (e.g., MRSA, drug-resistant TB).',
      'Ethical concerns surround human embryo editing and GM patent monopolies.',
    ],
    table: {
      title: 'Vaccines vs Antibiotics',
      headers: ['Feature', 'Vaccines', 'Antibiotics'],
      rows: [
        ['Purpose', 'Prevention (before infection)', 'Treatment (after bacterial infection)'],
        ['Effective Against', 'Viruses & bacteria (antigen specific)', 'Bacteria ONLY (useless on viruses)'],
        ['Mechanism', 'Trains immune memory cells', 'Destroys cell walls / blocks bacterial growth'],
      ],
    },
    diagram: {
      title: 'Recombinant Human Insulin Production',
      ascii: '  [Human DNA] --cut--> (Insulin Gene)\n                                     + --[DNA Ligase]--> [Recombinant Plasmid]\n  [Bacteria]  --cut--> (Open Plasmid)                           |\n                                                       Insert into E. coli\n                                                                |\n                                                       [Industrial Fermenter]\n                                                                v\n                                                       Pure Human Insulin!',
      description: 'Engineered bacteria divide rapidly inside sterile tanks, producing pure human insulin cheaply.',
    },
    workedExamples: [
      {
        problem: 'Explain why stopping a 7-day antibiotic course on Day 3 as soon as a fever drops fuels antibiotic resistance.',
        steps: [
          'By Day 3, weaker bacteria are dead, **making you feel better**, while **partially resistant mutants still survive**.',
          'Stopping early removes the drug before killing the survivors.',
          'Surviving resistant bacteria multiply freely, producing a **harder-to-treat resistant infection**.',
        ],
        answer: 'Early stoppage leaves mutated survivors alive to multiply into a drug-resistant strain.',
      },
    ],
    keyPoints: [
      'Restriction enzymes cut DNA; DNA ligase pastes DNA.',
      'Vaccines prevent viral and bacterial illnesses via immune memory; antibiotics treat bacteria only.',
      'Always complete full prescribed antibiotic courses to limit superbug evolution.',
      'Local Nigerian fermentation (garri, ogi, yoghurt) is classic traditional biotechnology.',
    ],
    topicSummary: 'Biotechnology blends microbiology and genetics to manufacture medicines, vaccines, resilient crops, and rapid diagnostics ethically.',
    practiceQuestions: [
      {question: 'Name the two key enzymes required to build a recombinant plasmid and state each function.', answer: 'Restriction enzyme (cuts DNA/plasmid at specific sequences) and DNA ligase (joins the target gene into the cut plasmid).'},
      {question: 'Why should a doctor refuse to prescribe antibiotics for a common cold?', answer: 'The common cold is caused by a virus, which lacks bacterial cell walls/machinery; antibiotics cannot kill viruses and misuse accelerates resistance.'},
      {question: 'State two advantages of genetically engineered human insulin over insulin extracted from pig or cow pancreases.', answer: '1) Identical to natural human insulin so far fewer allergic reactions occur; 2) Pure, ethical, and rapidly mass-produced in fermenters.'},
      {question: 'Explain why fermenters must be sterilised before adding yeast or engineered bacteria.', answer: 'To prevent competing wild bacteria or moulds from consuming nutrients, spoiling the product, or secreting harmful toxins.'},
      {question: 'Give one example of agricultural biotechnology relevant to Nigeria.', answer: 'Pod-borer-resistant (PBR) cowpea or drought-tolerant/vitamin-fortified staple crops boosting yields and nutrition while lowering pesticide spraying.'},
      {question: 'State two ethical concerns commonly debated about modern genetic engineering.', answer: 'Safety/unintended ecological spread of GM traits, fairness/cost of patented seeds or gene therapies, informed consent, and limits on editing human germline DNA.'},
    ],
  },
  {
    id: 'ss2-basic-science-t3-s5',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'basic-science',
    order: 5,
    title: 'Data Analysis & Experimental Errors',
    summary: 'Distinguishing precision vs accuracy, random vs systematic errors, significant figures, uncertainties, line-of-best-fit gradients, and intercepts.',
    readMinutes: 14,
    notes: [
      '**Accuracy** = closeness to the **true value**; **Precision** = closeness of **repeated readings to each other**.',
      'Calculate graph gradients using a **large triangle spanning >50% of the drawn line**—NEVER raw table points off the line!',
    ],
    introduction:
      'Every real laboratory reading carries unavoidable limits. Whether timing a pendulum, measuring burette titres, or plotting Ohm’s law graphs, **error analysis** quantifies how trustworthy your result is and turns raw scattered numbers into crisp physical laws.',
    definitions: [
      {term: 'Accuracy', meaning: 'How close a measured value is to the **accepted true value** (improved by eliminating systematic errors).'},
      {term: 'Precision', meaning: 'How tightly repeated measurements cluster together (improved by reducing random errors and using finer scales).'},
      {term: 'Systematic Error', meaning: 'Consistent repeatable bias pushing readings in **one direction** (e.g., zero error on a balance or uncalibrated thermometer).'},
      {term: 'Random Error', meaning: 'Unpredictable scatter fluctuating above and below the mean (e.g., human reaction time on stopwatch).'},
      {term: 'Percentage Error', meaning: 'Relative size of error expressed out of 100%: **`(|Measured − True| / True) × 100%`**.'},
      {term: 'Outlier (Anomaly)', meaning: 'A wild data point sitting far away from the clear trend; re-check and exclude when drawing a line of best fit.'},
    ],
    formulas: [
      {label: 'Percentage Error & Uncertainty', expression: '% Error = (|Experimental − True| / True) × 100%   |   % Uncert = (±Δx / x) × 100%', notes: 'Half of the smallest scale division gives typical reading uncertainty (`±0.5 mm` on a metre rule).'},
      {label: 'Line of Best Fit Gradient', expression: 'm = (y₂ − y₁) / (x₂ − x₁)   [use points ON the drawn line!]', notes: 'Always state the physical unit of gradient (`unit of y / unit of x`).'},
    ],
    sections: [
      {
        heading: 'Reducing Errors in WAEC Practical Exams',
        paragraphs: [
          'Cut **random errors** by taking **3+ repeat trials**, averaging, timing **20 pendulum swings** instead of 1, and reading scales perpendicularly (no parallax). Cut **systematic errors** by checking/correcting **zero error** on micrometers, ammeters, and triple-beam balances before starting.',
        ],
      },
      {
        heading: 'Significant Figures & Table Consistency',
        paragraphs: [
          'Record every raw column to the **exact same decimal places** matching the instrument precision (e.g., `24.10`, `24.20`, `24.00` cm³ on a burette—NOT `24.1`, `24.2`, `24`). Plot graphs covering at least **⅔ of the graph sheet** using convenient scales (`1, 2, 5` per cm).',
        ],
      },
    ],
    typesList: [
      {name: 'Zero Error (Systematic)', description: 'Pointer does not rest on zero before measuring.', example: 'Micrometer showing +0.02 mm closed.'},
      {name: 'Parallax Error', description: 'Reading scale from an angled viewpoint.', example: 'Meniscus read from above.'},
      {name: 'Human Reaction Error (Random)', description: 'Slight millisecond timing inconsistency.', example: 'Starting/stopping stopwatch.'},
    ],
    characteristics: [
      'A straight line passing **through the origin `(0,0)`** proves direct proportionality (`y ∝ x`).',
      'Line of best fit balances roughly equal points above and below the line while ignoring clear outliers.',
      'Repeating measurements **cannot** remove systematic zero errors.',
    ],
    advantages: [
      'Graphical best-fit averaging cancels random scatter across all trials simultaneously.',
    ],
    disadvantages: [
      'Plotting cramped graphs or picking adjacent raw points inflates gradient error heavily.',
    ],
    table: {
      title: 'Precision vs Accuracy Matrix',
      headers: ['Pattern', 'Description', 'Likely Cause'],
      rows: [
        ['High Accuracy + High Precision', 'Tight cluster dead on target', 'Good calibration + careful technique'],
        ['Low Accuracy + High Precision', 'Tight cluster shifted off target', 'Systematic / zero error!'],
        ['Low Accuracy + Low Precision', 'Widely scattered everywhere', 'Poor technique / big random error'],
      ],
    },
    diagram: {
      title: 'Large Gradient Triangle on Best-Fit Line',
      ascii: '   y |\n     |              * (x2, y2)\n     |            / |\n     |       *  /   |  Δy = y2 - y1\n     |        /     |\n     |   *  /_______|\n     |    (x1, y1)  Δx = x2 - x1\n     +----------------------> x',
      description: 'Points `(x₁, y₁)` and `(x₂, y₂)` lie directly ON the best-fit line and span most of the plotted axis.',
    },
    workedExamples: [
      {
        problem: 'A student measures acceleration due to gravity `g` as `9.4 m/s²` (true value `9.8 m/s²`). Calculate (a) absolute error and (b) percentage error.',
        steps: [
          '(a) Absolute error = `|9.4 − 9.8| = 0.4 m/s²`.',
          '(b) `% Error = (0.4 / 9.8) × 100% = 4.08% ≈ 4.1%`.',
        ],
        answer: '(a) Absolute error = 0.4 m/s²; (b) Percentage error ≈ 4.1%.',
      },
    ],
    keyPoints: [
      'Repeats and averaging cut random errors; calibration removes systematic zero errors.',
      'Always read burettes to 2 d.p. and metre rules to 1 d.p. (cm).',
      'Use a wide triangle ON the best-fit line to calculate gradients and quote units.',
      'Exclude obvious outliers after double-checking measurements.',
    ],
    topicSummary: 'Systematic error control, consistent precision, and graphical gradient analysis turn raw lab trials into trustworthy science.',
    practiceQuestions: [
      {question: 'State the difference between accuracy and precision using a dartboard analogy.', answer: 'Accuracy means darts land near the bullseye (true value). Precision means darts land tightly clustered near each other, whether on the bullseye or not.'},
      {question: 'Why does timing 20 complete oscillations of a pendulum give a much more accurate period T than timing 1 oscillation?', answer: 'Human stopwatch reaction error (~0.2 s) gets divided by 20 (~0.01 s per period), drastically cutting percentage random error.'},
      {question: 'A micrometer screw gauge has a zero error of +0.03 mm and reads 4.65 mm on a wire. What is the true diameter?', answer: 'True reading = Observed − Zero error = 4.65 − 0.03 = 4.62 mm.'},
      {question: 'Why must gradient calculations never use two data points sitting close together off the line of best fit?', answer: 'Small measurement scatter between close points produces huge slope error and ignores the averaging benefit of the full line of best fit.'},
      {question: 'Classify "uncalibrated thermometer reading always 2 °C too high" as systematic or random error and explain how to fix it.', answer: 'Systematic error. Averaging repeats will NOT fix it; subtract 2 °C or calibrate/replace the thermometer using melting ice (0 °C) and boiling water (100 °C).'},
      {question: 'A titration yields 0.096 mol/dm³ against a true concentration of 0.100 mol/dm³. Find the percentage error.', answer: '(|0.096 − 0.100| / 0.100) × 100% = (0.004 / 0.100) × 100% = 4.0%.'},
    ],
  },
  {
    id: 'ss2-basic-science-t3-s6',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'basic-science',
    order: 6,
    title: 'Science Communication & Lab Reports',
    summary: 'Structuring professional IMRaD lab reports, writing clear hypotheses, objective past-passive tone, tables/graphs, biological drawings, and citations.',
    readMinutes: 13,
    notes: [
      'A classic science report follows: **Title → Aim → Hypothesis → Apparatus → Method (past passive) → Results → Discussion → Conclusion**.',
      'Biological diagrams use **continuous sharp pencil lines, NO shading, NO arrowheads on straight ruler label lines**!',
    ],
    introduction:
      'Brilliant lab discoveries achieve nothing if other scientists cannot understand, verify, or repeat them. Clear **science communication** transforms messy laboratory bench notes into structured, objective **lab reports** worthy of full WAEC marks and future university research.',
    definitions: [
      {term: 'Hypothesis', meaning: 'A specific, **testable prediction** relating independent and dependent variables before running an experiment.'},
      {term: 'Independent Variable (IV)', meaning: 'Factor **deliberately changed** by the experimenter (plotted on the **x-axis**).'},
      {term: 'Dependent Variable (DV)', meaning: 'Factor **measured as the outcome** (plotted on the **y-axis**).'},
      {term: 'Controlled Variables', meaning: 'Factors held strictly constant to ensure a **fair test**.'},
      {term: 'Objective Scientific Tone', meaning: 'Formal, concise, **third-person past passive** phrasing (e.g., *"25 cm³ of NaOH was pipetted"*, NOT *"I poured some base"*).'},
      {term: 'Citation / Reference', meaning: 'Credit given to textbooks, papers, or websites whose facts, constants, or methods were used, avoiding **plagiarism**.'},
    ],
    formulas: [
      {label: 'Biological Drawing Magnification', expression: 'Magnification = Size of Drawing (mm) / Actual Size of Specimen (mm)', notes: 'Always write magnification as `×2`, `×0.5`, etc., beside the full descriptive title!'},
      {label: 'Axis & Column Header Format', expression: 'Quantity Name / Unit   (e.g., Time / s,  Temperature / °C)', notes: 'Write units ONLY in column headers—never repeat `s` or `°C` beside every number inside cells.'},
    ],
    sections: [
      {
        heading: 'Rules for High-Scoring Biological Diagrams',
        paragraphs: [
          'Use a sharp **HB pencil**, draw **large** (at least ⅓ to ½ page), keep outlines **smooth and continuous** (no sketchy feathery strokes), apply **zero artistic shading/colouring**, draw **straight horizontal ruler label lines without arrowheads**, and add a **title + view/section + magnification**.',
        ],
      },
      {
        heading: 'Honest Discussion & Sources of Error',
        paragraphs: [
          'In the **Discussion**, explain **why** results fit or deviated from theory using science principles. Never fudge bad readings to look pretty! Suggest specific realistic improvements (e.g., *"lagging the calorimeter reduces heat loss to air"* rather than vague *"be more careful"*).',
        ],
      },
    ],
    typesList: [
      {name: 'Title & Aim', description: 'Crisp statement of what the investigation determines.', example: '"To determine the focal length of a convex lens."'},
      {name: 'Results Table & Graph', description: 'Raw measurements cleanly ordered with units in headers.', example: 'IV column left, DV column right.'},
      {name: 'Conclusion', description: 'One concise answer directly addressing the Aim using final numeric result.', example: '"The focal length was found to be 15.2 ± 0.3 cm."'},
    ],
    characteristics: [
      'Results report *what happened*; Discussion explains *why it happened*.',
      'Always define symbols and attach SI units to final answers.',
      'Reproducibility requires another student reading only your Method to repeat the exact experiment.',
    ],
    advantages: [
      'Structured reports earn maximum practical marks and enable peer verification worldwide.',
    ],
    disadvantages: [
      'Informal slang, missing units, and falsified data undermine credibility completely.',
    ],
    table: {
      title: 'Personal Draft vs Scientific Report Phrasing',
      headers: ['Avoid (Informal)', 'Write Instead (Scientific)'],
      rows: [
        ['"I heated the liquid till it changed."', '"The solution was heated until a permanent pink endpoint appeared."'],
        ['"We made some human errors."', '"Heat loss to the surroundings lowered the measured ΔT by ~6%."'],
        ['"Length: 10 cm, 20 cm, 30 cm" (in cells)', 'Header: "Length / cm" → Cells: 10.0, 20.0, 30.0'],
      ],
    },
    diagram: {
      title: 'Anatomy of a Formal Lab Report (IMRaD)',
      ascii: '  [Title & Aim] -> [Hypothesis & Variables] -> [Apparatus]\n       -> [Method (Past Passive)] -> [Results: Tables/Graphs]\n       -> [Discussion & Error Analysis] -> [Conclusion & References]',
      description: 'Each section serves a strict role separating objective raw evidence from interpretation.',
    },
    workedExamples: [
      {
        problem: 'A student sketches a hibiscus leaf that actually measures 60 mm long. On paper the drawing measures 120 mm long. Calculate magnification and write a complete diagram caption.',
        steps: [
          'Ensure both measurements share identical units (`120 mm` and `60 mm`).',
          '`Magnification = Drawing / Actual = 120 / 60 = 2`.',
          'Include title, view, and magnification.',
        ],
        answer: 'Caption: "Diagram of dorsal view of a hibiscus leaf (×2)".',
      },
    ],
    keyPoints: [
      'Put IV on x-axis / left column; DV on y-axis / right column.',
      'Put units once inside column headers, never crammed inside every cell.',
      'Write Methods in third-person past passive voice so others can reproduce your work.',
      'Biological drawings forbid shading, sketchy lines, and arrowheads on label lines.',
    ],
    topicSummary: 'Clear structure, objective tone, crisp units, and honest error analysis make scientific reports reproducible and trustworthy.',
    practiceQuestions: [
      {question: 'Identify the independent, dependent, and two controlled variables in testing how temperature affects enzyme starch digestion.', answer: 'IV: temperature. DV: time taken for starch to disappear (iodine test). Controlled: enzyme concentration, starch volume/concentration, pH.'},
      {question: 'Rewrite "Next I poured 20 mL of acid into the flask and watched it fizz" in proper scientific report style.', answer: '"Twenty cubic centimetres (20 cm³) of dilute acid was added to the conical flask, and effervescence was observed."'},
      {question: 'State four rules for drawing an exam-standard biological specimen diagram.', answer: 'Use sharp HB pencil; large clear continuous outlines (no sketchy strokes); no shading or colouring; straight ruler label lines without arrowheads; include full title and magnification.'},
      {question: 'Distinguish between the Results section and the Discussion section of a lab report.', answer: 'Results objectively present observations, tables, and graphs with zero interpretation. Discussion explains trends using theory, evaluates errors, and suggests improvements.'},
      {question: 'Why must a student always include references/citations when writing a research project?', answer: 'To credit original authors, avoid plagiarism, and allow readers to verify borrowed facts, formulas, or constants.'},
      {question: 'A cell drawn at 80 mm width represents an actual specimen width of 0.04 mm. Calculate its magnification.', answer: 'Magnification = 80 / 0.04 = ×2,000.'},
    ],
  },
  {
    id: 'ss2-basic-science-t3-s7',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'basic-science',
    order: 7,
    title: 'WAEC Cross-Subject Practical Prep',
    summary: 'Integrating Physics mechanics/optics/electricity, Chemistry titration/salt analysis, and Biology specimen/food tests under WAEC practical rules.',
    readMinutes: 15,
    notes: [
      'WAEC rewards **units, decimal-place consistency, labelled axes, exact colour observations, and crisp biological diagrams**.',
      'Never leave a blank table cell—even **"no visible reaction"** earns crucial Chemistry marks!',
    ],
    introduction:
      'Practical exams test whether you can actually *do* science safely and accurately under timed conditions. This capstone drill brings together the top recurring **Physics, Chemistry, and Biology practical skills** every SSS student needs before entering SS3.',
    definitions: [
      {term: 'Food Test (Starch / Reducing Sugar)', meaning: '**Iodine** turns starch **blue-black**; **Benedict’s + heat** turns reducing sugar **green → yellow → brick-red**.'},
      {term: 'Food Test (Protein / Fats)', meaning: '**Biuret** turns protein **violet/purple**; **Ethanol emulsion** turns fats **milky white** (or translucent grease spot on paper).'},
      {term: 'Alternative to Practical', meaning: 'Written exam paper presenting real apparatus photos, dial readings, and tables testing practical analysis skills.'},
      {term: 'Least Count', meaning: 'Smallest increment an instrument reads accurately (metre rule 1 mm, vernier calliper 0.1 mm, micrometer 0.01 mm).'},
    ],
    formulas: [
      {label: 'Physics Graph Check', expression: 'Axes Labelled w/ Units + Scale ≥ ⅔ Sheet + Sharp × Plot + Fine Best-Fit Line + Wide Δy/Δx Triangle', notes: 'Following this 5-point checklist secures nearly full plotting marks automatically!'},
      {label: 'Vernier & Micrometer Reading', expression: 'Total = Main Scale Reading + (Coinciding Vernier/Thimble Div × Least Count)', notes: 'Always check and subtract any initial **zero error**!'},
    ],
    sections: [
      {
        heading: 'Three-Subject Practical Time-Saving Habits',
        paragraphs: [
          '**Physics**: Record all 5–6 data rows immediately to consistent d.p., plot straight away, and compute `slope = Δy/Δx` with units. **Chemistry**: Split test-tube tests into neat `Test | Observation | Inference` columns; heat tubes gently pointing away from everyone. **Biology**: Compare specimens strictly **feature-by-feature** in a table (colour, symmetry, legs, venation, fruit type).',
        ],
      },
      {
        heading: 'Top Food & Osmosis Lab Expectations',
        paragraphs: [
          'Remember **non-reducing sugar (sucrose)** test: negative with Benedict’s directly → boil with dilute HCl → neutralise with `NaHCO₃` → retest with Benedict’s + heat → brick-red ppt! For **potato/yam osmosis strips**, hypertonic salt shrinks and softens strips; pure water swells and stiffens them.',
        ],
      },
    ],
    typesList: [
      {name: 'Physics Practical Stations', description: 'Pendulum, metre-rule moments, concave mirror/convex lens, potentiometer/metre bridge.', example: 'Verify Ohm’s law V vs I.'},
      {name: 'Chemistry Practical Stations', description: 'Acid–base titration + inorganic salt qualitative identification.', example: 'HCl vs Na₂CO₃ + cation test.'},
      {name: 'Biology Practical Stations', description: 'Specimen classification, dissection/drawings, food tests, germination/osmosis.', example: 'Monocot vs dicot seed comparison.'},
    ],
    characteristics: [
      'Every biological comparison states **both sides explicitly** (e.g., *"A has wings; B lacks wings"* — never *"A has wings; B does not"* loosely!).',
      'Always state **two practical precautions** written in past-passive *safety/accuracy* language.',
      'Re-check units: grams vs kilograms, cm vs m, cm³ vs dm³.',
    ],
    advantages: [
      'Mastering cross-subject lab conventions converts practical papers into your highest-scoring exam component.',
    ],
    disadvantages: [
      'Careless unit omission or sloppy pencil sketching throws away easy marks.',
    ],
    table: {
      title: 'Standard Biology Food Tests Quick Sheet',
      headers: ['Food Nutrient', 'Reagent & Treatment', 'Positive Colour / Result'],
      rows: [
        ['Starch', 'Iodine solution (cold)', 'Blue-black'],
        ['Reducing Sugar', 'Benedict’s solution + heat', 'Green → Yellow → Brick-red ppt'],
        ['Protein', 'Biuret (NaOH + dilute CuSO₄)', 'Violet / Purple'],
        ['Lipid (Fat/Oil)', 'Ethanol + water / white paper', 'Milky emulsion / translucent spot'],
      ],
    },
    diagram: {
      title: 'Reading a Chemistry Test Table Cleanly',
      ascii: '  +---------------------+-----------------------+------------------+\n  | Test Performed      | Observation           | Inference        |\n  +---------------------+-----------------------+------------------+\n  | Sample + NaOH(aq)   | Dirty green ppt,      | Fe2+ suspected   |\n  | dropwise & excess   | insoluble in excess   |                  |\n  +---------------------+-----------------------+------------------+',
      description: 'Never mix inference (chemical name/formula) inside the observation column (what eyes/nose detect).',
    },
    workedExamples: [
      {
        problem: 'A yam cylinder originally 5.0 cm long sits in concentrated sucrose solution for 45 minutes. Predict its new length, texture, and explain the cellular process.',
        steps: [
          'Concentrated sucrose solution is **hypertonic** (lower water potential) than yam cell sap.',
          'Water leaves yam cells through semi-permeable membranes by **osmosis**.',
          'Cells lose turgor and become **flaccid/plasmolysed** → cylinder **shortens (<5.0 cm)** and turns **soft/flexible**.',
        ],
        answer: 'Length decreases below 5.0 cm; texture becomes soft/flaccid due to water loss by osmosis.',
      },
    ],
    keyPoints: [
      'Memorise all four food tests plus the sucrose non-reducing sugar acid-hydrolysis step.',
      'Separate Test, Observation, and Inference strictly in Chemistry practicals.',
      'Check least count (rule 1 mm, vernier 0.1 mm, micrometer 0.01 mm) in Physics.',
      'State both organisms’ contrasting features in every Biology comparison table.',
    ],
    topicSummary: 'Combining sharp observation, consistent units, clean tables, and disciplined diagram rules secures top WAEC practical scores.',
    practiceQuestions: [
      {question: 'State the reagent and positive result for detecting (a) starch and (b) protein.', answer: '(a) Iodine solution → blue-black colour. (b) Biuret reagent (NaOH + CuSO₄) → violet/purple colour.'},
      {question: 'Why must you write "no visible reaction" instead of leaving a Chemistry observation blank?', answer: 'A negative test eliminates candidate ions (e.g., rules out CO₃²⁻ or Cu²⁺) and earns explicit examiner credit.'},
      {question: 'Name the two instruments you would use to measure the diameter of a thin copper wire vs the length of a lab bench.', answer: 'Micrometer screw gauge (0.01 mm least count) for thin wire; metre rule or tape rule for the lab bench.'},
      {question: 'How do you test a sample for a non-reducing sugar such as sucrose after Benedict’s test gives blue?', answer: 'Boil a fresh sample with dilute HCl to hydrolyse sucrose into glucose/fructose, cool and neutralise with NaHCO₃, then heat with Benedict’s solution → brick-red ppt.'},
      {question: 'State two valid precautions taken during a convex lens focal-length practical.', answer: '1) Ensure object, lens, and screen centres are aligned horizontally on the same axis; 2) Read metre-rule marks perpendicularly to avoid parallax error.'},
      {question: 'Why do crisp raw cucumber slices turn limp and bendy when sprinkled heavily with table salt?', answer: 'Salt creates an external hypertonic film; water moves out of cucumber cells by osmosis, causing loss of turgor pressure.'},
    ],
  },
  {
    id: 'ss2-basic-science-t3-s8',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'basic-science',
    order: 8,
    title: 'SS2 Integrated Science Review',
    summary: 'Cross-term synthesis uniting mechanics, optics, gas laws, fields, circuits, excretion, genetics, ecology, titration, and industrial chemistry.',
    readMinutes: 15,
    notes: [
      'True mastery links concepts across Biology, Chemistry, and Physics (**energy, equilibrium, conservation, structure→function**).',
      'Use this final SS2 checkpoint to seal weak formulas and definitions before stepping into SS3 WAEC/JAMB preparation!',
    ],
    introduction:
      'You have completed an entire year of senior integrated science spanning **projectiles, lenses, gas laws, nephrons, DNA genetics, ecosystems, electric fields, household safety, qualitative tests, titrations, renewables, and industrial chemistry**. This final synthesis cements how those core laws interlock into one coherent picture of nature.',
    definitions: [
      {term: 'Conservation Principles', meaning: 'Total **mass**, **energy**, **momentum**, and **electric charge** remain constant inside isolated systems.'},
      {term: 'Equilibrium', meaning: 'Balanced opposing rates or forces: static torque balance (Physics), dynamic `N₂ + 3H₂ ⇌ 2NH₃` (Chemistry), and homeostatic osmoregulation (Biology).'},
      {term: 'Gradient-Driven Flow', meaning: 'Nature flows down gradients: heat (hot→cold), charge (high→low V), water (high→low water potential), gases (high→low P).'},
      {term: 'Stoichiometry', meaning: 'Exact whole-number mole relationships linking reactants to products in balanced equations and titrations.'},
    ],
    formulas: [
      {label: 'SS2 Physics Rapid Bank', expression: 'R = u²sin2θ/g  |  1/f = 1/u + 1/v  |  P₁V₁/T₁ = P₂V₂/T₂  |  F = BIL sinθ  |  P = VI', notes: 'Convert °C → K (+273) for gas laws; Watts → kW (÷1000) for kWh billing!'},
      {label: 'SS2 Chemistry & Bio Bank', expression: '(C_A V_A)/(C_B V_B) = n_A/n_B  |  BOD = DO₁ − DO₅  |  N = (n₁n₂)/m  |  Tt × Tt → 3:1', notes: 'Double-check balanced coefficients before every titration ratio.'},
    ],
    sections: [
      {
        heading: 'Three Grand Themes Connecting Every SS2 Topic',
        paragraphs: [
          '1. **Energy & Power**: Solar PV, hydroelectric dams, household billing, metabolic ATP, and elastic/inelastic collisions all track energy transformation and efficiency. 2. **Information & Control**: ADH water feedback, menstrual hormones, DNA alleles, and electrical circuit breakers/RCDs all maintain safe boundaries. 3. **Analysis & Precision**: Titration endpoints, qualitative excess-alkali tests, quadrat sampling, and best-fit graph triangles convert messy observations into exact knowledge.',
        ],
      },
      {
        heading: 'Readiness Plan Entering SS3',
        paragraphs: [
          'Focus weekly on: (1) past WAEC structured calculations with full SI units, (2) drawing neat labelled biology/physics diagrams from memory, and (3) reviewing common examiner pitfalls (Live-wire fuses, Kelvin temperatures, `AS × AS` carrier ratios, excess alkali cation tests).',
        ],
      },
    ],
    typesList: [
      {name: 'Physics Pillars', description: 'Momentum, Optics/TIR, Gas Laws, Fields, Parallel Circuits.', example: 'P = VI, V = IR, 1/f = 1/u + 1/v.'},
      {name: 'Chemistry Pillars', description: 'Qualitative Salt Tests, Titrations, Industrial Chemistry.', example: 'Haber, Contact, Saponification.'},
      {name: 'Biology Pillars', description: 'Excretion/ADH, Reproduction, Genetics, Biomes/Succession, Biotech.', example: 'Nephron, Punnett squares, BOD.'},
    ],
    characteristics: [
      'Always state units alongside every numerical final answer.',
      'Sketch quick free-body, ray, circuit, or Punnett diagrams before starting multi-step calculations.',
      'Link structure directly to function in every Biology essay.',
    ],
    advantages: [
      'Strong SS2 fundamentals make SS3 revision fast, calm, and high-scoring.',
    ],
    disadvantages: [
      'Rote memorising formulas without practicing word problems leads to unit and sign mistakes under exam stress.',
    ],
    table: {
      title: 'Top 5 Classic SS2 Exam Traps & How to Beat Them',
      headers: ['Topic', 'Common Trap', 'Correct Rule'],
      rows: [
        ['Gas Laws', 'Using °C directly in formulas', 'ALWAYS convert to Kelvin: T = t + 273'],
        ['Household Plug', 'Putting fuse on Neutral wire', 'ALWAYS put switch & fuse on Live (Brown)'],
        ['Titration', 'Forgetting mole ratio n_A/n_B', 'Write balanced equation first!'],
        ['Kidney Urine', 'Saying glucose is normally excreted', '0% glucose in healthy urine (100% reabsorbed)'],
        ['Genetics', 'Thinking 1 SS child protects next 3', 'Each birth is independent (25% every time)'],
      ],
    },
    diagram: {
      title: 'SS2 Integrated Science Concept Map',
      ascii: '       [Energy & Fields] -----> Solar / Motors / Optics / Gas Laws\n               |\n       [Analysis & Matter] ---> Titrations / Salt Tests / Industries\n               |\n       [Life & Environment] --> Nephron / DNA Genetics / Ecology & BOD',
      description: 'Conservation laws, equilibrium, and quantitative evidence unify every branch of senior science.',
    },
    workedExamples: [
      {
        problem: 'Mixed Review: (a) Find V₂ when 3.0 L of gas at 27 °C expands isobarically to 127 °C. (b) State the cation giving a deep blue solution in excess NH₃. (c) State the genotype ratio of `Tt × Tt`.',
        steps: [
          '(a) Charles’ Law: `T₁ = 300 K`, `T₂ = 400 K` → `V₂ = 3.0 × (400/300) = 4.0 L`.',
          '(b) Copper(II) ion (**`Cu²⁺`**).',
          '(c) `Tt × Tt` → **`1 TT : 2 Tt : 1 tt`** (phenotype `3 tall : 1 short`).',
        ],
        answer: '(a) 4.0 L; (b) Cu²⁺; (c) 1 TT : 2 Tt : 1 tt.',
      },
    ],
    keyPoints: [
      'Convert temperatures to Kelvin and Watts to kW before substituting.',
      'Separate observation from inference in salt tests and never skip negative rows.',
      'Check mole ratios in titrations and Punnett squares for every genetics cross.',
      'Conserve ecosystems by keeping BOD low and relying on clean renewable power.',
    ],
    topicSummary: 'SS2 Basic Science connects physical laws, chemical analysis, industrial craft, and living systems into a complete toolkit for SS3 mastery.',
    practiceQuestions: [
      {question: 'Calculate the energy cost of running a 1,500 W heater for 4 hours at ₦100/kWh.', answer: '1.5 kW × 4 h = 6.0 kWh → 6.0 × ₦100 = ₦600.'},
      {question: 'A 2 kg mass travelling at 5 m/s strikes and sticks to a stationary 3 kg mass. Find their common final speed.', answer: 'Momentum before = 2×5 = 10 kg·m/s; combined mass = 5 kg → v = 10/5 = 2 m/s.'},
      {question: 'Identify the anion that forms a white precipitate with acidified BaCl₂ and the gas that relights a glowing splint.', answer: 'Sulphate ion (SO₄²⁻); Oxygen gas (O₂).'},
      {question: 'Which corrective lens fixes myopia (short sight) and where does the uncorrected image form?', answer: 'Concave (diverging) lens; uncorrected distant image focuses in front of the retina.'},
      {question: 'State the probability of two AS carrier parents having a child with sickle-cell trait (AS).', answer: '50% (2 out of 4 boxes: AA, AS, AS, SS).'},
      {question: 'Write one equation showing the Haber process and state the catalyst used.', answer: 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g), using an iron (Fe) catalyst (~450 °C, ~200 atm).'},
    ],
  },
];
