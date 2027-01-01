import type {ExtraSubjectTopic} from '../../types';

export const METALWORK_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-metalwork-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'Third Term',
    order: 17,
    title: 'Heat Treatment & Finishing Overview',
    summary: 'Annealing, normalizing, hardening, tempering, and case hardening principles for carbon steels, plus quench media selection.',
    readMinutes: 14,
    introduction:
      'Heat treatment transforms the mechanical properties of steel without changing its outer shape. By carefully heating carbon steel past critical temperatures and controlling the cooling rate, a machinist can soften steel for easy filing or harden a chisel tip to slice cold iron.',
    definitions: [
      { term: 'Annealing', meaning: 'Heating steel above its upper critical temperature and cooling very slowly in a furnace or dry ashes to achieve maximum softness and relieve internal stresses.' },
      { term: 'Normalizing', meaning: 'Heating steel above the critical range and cooling in still air to refine grain size and restore uniform toughness.' },
      { term: 'Hardening (Quenching)', meaning: 'Heating medium/high-carbon steel to cherry red (~780–840 °C) and cooling rapidly in water, brine, or oil to trap hard martensite.' },
      { term: 'Tempering', meaning: 'Reheating hardened brittle steel to a lower temperature (200–350 °C) and quenching again to reduce brittleness while keeping useful hardness.' },
      { term: 'Case Hardening', meaning: 'Adding carbon to the outer skin of low-carbon mild steel (e.g., via carburizing powder) so the surface becomes wear-resistant while the core remains tough.' },
      { term: 'Critical Temperature', meaning: 'The temperature (~723 °C lower critical for carbon steel) where steel’s crystal structure shifts to austenite and becomes non-magnetic.' },
    ],
    formulas: [
      { label: 'Carbon Requirement Rule', expression: 'Hardening requires ≥ 0.35% C (typically 0.45–1.2% C)', notes: 'Mild steel (<0.25% C) cannot be directly through-hardened by quenching alone; it must be case hardened.' },
    ],
    notes: [
      'Always hold steel parts vertically when plunging into quench oil or water to minimize warping and distortion.',
    ],
    sections: [
      {
        heading: 'Temper Colours as a Visual Thermometer',
        paragraphs: [
          'After hardening, polish a bright strip on the tool steel with emery cloth. As heat travels from the thick shank toward the cutting edge, a thin oxide film shifts colour smoothly: pale straw (~230 °C) suits scribers and drills; dark straw (~245 °C) suits cold chisels; purple/blue (~290–310 °C) suits springs and screwdrivers. Quench instantly the moment the desired colour reaches the cutting edge.',
        ],
      },
      {
        heading: 'Choosing Quench Media',
        paragraphs: [
          'Cooling speed controls hardness and crack risk. Brine (saltwater) cools fastest and produces extreme hardness but carries high crack risk. Plain water is standard for plain carbon steels. Quenching oil cools slower, reducing cracking and warping in alloy or thin tool steels.',
        ],
      },
    ],
    typesList: [
      { name: 'Full Annealing', description: 'Slow furnace/ash cool; softens work-hardened stock for machining.' },
      { name: 'Normalizing', description: 'Still-air cool; refines coarse forged grain structure.' },
      { name: 'Quench & Temper', description: 'Two-stage hardening plus controlled reheating for edge tools.' },
      { name: 'Pack Carburizing (Case Hardening)', description: 'Surface carbon diffusion for mild steel gears, pins, and jaws.' },
    ],
    characteristics: [
      'Heat treatment alters internal crystal phases (austenite, martensite, pearlite) rather than chemical bulk.',
      'As hardness rises, ductility and shock toughness decrease unless tempered.',
    ],
    advantages: [
      'Extends tool life dramatically using low-cost carbon steel stock.',
      'Allows complex machining while soft followed by hardening before service.',
    ],
    disadvantages: [
      'Overheating burns grain boundaries permanently, making steel weak and crumbly.',
      'Uneven quenching cracks thin corners and warps long slender shafts.',
    ],
    table: {
      title: 'Typical Tempering Colours & Tool Applications',
      headers: ['Oxide Colour', 'Approx. Temp (°C)', 'Typical Metalwork Tool'],
      rows: [
        ['Pale Straw', '220 – 230', 'Scribers, lathe turning tools, scrapers'],
        ['Dark Straw', '240 – 250', 'Twist drills, taps, dies, reamers'],
        ['Brown / Purple', '260 – 280', 'Cold chisels, centre punches, axes'],
        ['Dark Blue', '295 – 315', 'Screwdrivers, springs, hacksaw backs'],
      ],
    },
    diagram: {
      title: 'Steel Heat Treatment Cooling Paths',
      ascii:
        'Temp\n' +
        '850°C |----* (Austenite)\n' +
        '      |   /|\\\n' +
        '      |  / | \\  Slow (Anneal) -> Soft\n' +
        '      | /  |  \\___\n' +
        '      |/   | Medium (Normalize) -> Tough\n' +
        '      |    |___\n' +
        '250°C |    Fast (Quench) -> Hard/Brittle -> Reheat (Temper)\n' +
        '      +--------------------------> Time',
      description: 'Cooling rate from austenite (~800 °C) decides final softness, toughness, or martensitic hardness.',
    },
    workedExamples: [
      {
        problem: 'A blacksmith tempers a newly hardened carbon-steel cold chisel. It shows pale straw at the tip first, then shifts to purple-brown. When should it be quenched?',
        steps: [
          'Cold chisels absorb heavy hammer shock and need a balance of hardness and toughness.',
          'Pale straw (230 °C) is too hard and brittle for chiselling impact.',
          'Purple-brown (260–280 °C) provides the right shock resistance for a chisel edge.',
          'Quench immediately when purple-brown reaches the bevel.',
        ],
        answer: 'Quench immediately when purple-brown reaches the cutting edge.',
      },
    ],
    keyPoints: [
      'Mild steel (<0.25% C) cannot be through-hardened by heating and water quenching.',
      'Always temper hardened tools to relieve glass-like brittleness.',
      'Polish steel bright before watching tempering oxide colours.',
    ],
    topicSummary: 'Controlled heating and cooling tailors steel hardness, grain toughness, and wear resistance for safe reliable tools.',
    practiceQuestions: [
      { question: 'Which process softens carbon steel by cooling it as slowly as possible in a furnace or dry ash?', options: ['Quenching', 'Annealing', 'Case hardening', 'Tempering'], answer: 'Annealing', explanation: 'Slow cooling yields soft coarse pearlite ideal for machining.' },
      { question: 'Why is tempering always performed immediately after quench-hardening a chisel?', options: ['To melt the tip', 'To reduce brittleness while keeping useful hardness', 'To make it magnetic', 'To add more carbon'], answer: 'To reduce brittleness while keeping useful hardness', explanation: 'Untempered martensite shatters on the first hammer blow.' },
      { question: 'Which steel type requires case hardening rather than direct quenching to gain a hard skin?', options: ['High-carbon tool steel (1.0% C)', 'Low-carbon mild steel (0.15% C)', 'Cast iron', 'Stainless cutlery steel'], answer: 'Low-carbon mild steel (0.15% C)', explanation: 'Mild steel lacks sufficient carbon to form hard martensite throughout.' },
      { question: 'Which oxide colour indicates ~295–315 °C suitable for springs and screwdrivers?', options: ['Pale straw', 'Silver', 'Dark blue', 'White'], answer: 'Dark blue', explanation: 'Blue oxide forms near 300 °C giving flexible spring toughness.' },
      { question: 'How does normalizing cool heated steel?', options: ['In brine', 'In still room air', 'In liquid oil', 'Under forced ice water'], answer: 'In still room air', explanation: 'Still-air cooling refines grain structure uniformly.' },
      { question: 'Which quench medium cools fastest and carries the highest crack risk?', options: ['Hot oil', 'Still air', 'Cold brine (saltwater)', 'Dry sand'], answer: 'Cold brine (saltwater)', explanation: 'Salt collapses the steam blanket immediately, accelerating cooling.' },
    ],
  },
  {
    id: 'sss-metalwork-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'Third Term',
    order: 18,
    title: 'Grinding & Surface Finishing',
    summary: 'Pedestal/bench grinders, wheel grades, safe wheel dressing, ring testing, emery cloth polishing, and buffing.',
    readMinutes: 12,
    introduction:
      'Grinding shapes hardened tools, removes weld spatter, and smooths sharp burrs using bonded abrasive wheels spinning at thousands of RPM. Proper inspection and wheel care prevent shattering hazards while surface polishing prepares metal for plating or clear coating.',
    definitions: [
      { term: 'Grinding Wheel', meaning: 'A rotating disc composed of abrasive grains (aluminium oxide or silicon carbide) held together by a vitrified or resinoid bond.' },
      { term: 'Ring Test', meaning: 'Tapping an unmounted grinding wheel lightly with a wooden handle; a clear musical ring confirms no hidden cracks, while a dull thud means reject.' },
      { term: 'Wheel Dressing', meaning: 'Using a star-wheel or diamond dresser across the wheel face to clear clogged metal pores (loading) and restore concentric trueness.' },
      { term: 'Glazing', meaning: 'When abrasive grains wear flat and shiny, causing excess heat and friction instead of crisp cutting.' },
      { term: 'Emery Cloth', meaning: 'Flexible abrasive-backed cloth graded from coarse (40–60 grit) to very fine (400–600 grit) for manual metal polishing.' },
      { term: 'Work Rest Gap', meaning: 'The safety clearance between the grinder work rest and spinning wheel face, kept strictly ≤ 2–3 mm.' },
    ],
    formulas: [
      { label: 'Wheel Peripheral Speed Check', expression: 'Never exceed wheel max RPM stamped on blotter', notes: 'Mounting a wheel rated below the grinder spindle RPM can burst the wheel catastrophically.' },
    ],
    notes: [
      'Always wear a full face shield over safety glasses and stand slightly to one side during the first 60 seconds after switching on a grinder.',
    ],
    sections: [
      {
        heading: 'Selecting Abrasive Type',
        paragraphs: [
          'Aluminium oxide (Al₂O₃, usually white/pink/grey) is tough and ideal for high-tensile ferrous metals like mild steel, carbon steel, and HSS tools. Silicon carbide (SiC, green/black) is harder and sharper, designed for brittle low-tensile materials such as cast iron, brass, and tungsten-carbide lathe tips.',
        ],
      },
      {
        heading: 'Progressive Polishing Sequence',
        paragraphs: [
          'Smooth finishing removes scratches step by step rather than jumping straight to fine grit. After draw-filing, sand crosswise with 120-grit emery, wipe clean, step to 240-grit perpendicular to prior marks, then 400-grit, finishing on a stitched cotton buffing mop with polishing compound (tripoli or rouge).',
        ],
      },
    ],
    typesList: [
      { name: 'Coarse Wheel (24–36 grit)', description: 'Rapid stock removal, chamfering weld beads, heavy deburring.' },
      { name: 'Medium Wheel (46–60 grit)', description: 'General workshop sharpening of cold chisels, drills, and punches.' },
      { name: 'Fine Wheel (80–120 grit)', description: 'Keen finish honing on HSS tool bits and delicate edges.' },
    ],
    characteristics: [
      'Grinding creates tiny high-velocity sparks; flammable rags and petrol must stay well clear.',
      'Soft metals (aluminium, lead) clog standard wheels rapidly and must not be ground on steel wheels.',
    ],
    advantages: [
      'Cuts hardened steel and carbide that no file or hacksaw can touch.',
      'Produces mirror-smooth reflective finishes ready for chrome plating or lacquering.',
    ],
    disadvantages: [
      'Improper side-grinding weakens thin flat wheel faces and risks shattering.',
      'Overheating tool tips turns temper blue and ruins edge hardness.',
    ],
    table: {
      title: 'Common Workshop Grinder Safety Faults & Remedies',
      headers: ['Fault Observed', 'Hazard Risk', 'Immediate Remedy'],
      rows: [
        ['Work rest gap > 3 mm', 'Workpiece drags into wheel & breaks hand/wheel', 'Switch off, unplug, reset gap to 2 mm'],
        ['Clogged shiny wheel face', 'Excess heat, burns steel temper', 'Dress wheel face with star/diamond dresser'],
        ['Dull thud in ring test', 'Internal hairline crack; explosive burst', 'Quarantine and destroy wheel immediately'],
        ['Grinding on side face', 'Thin wheel cracks laterally', 'Grind ONLY on the flat outer rim/periphery'],
      ],
    },
    diagram: {
      title: 'Bench Grinder Safety Clearances',
      ascii:
        '       [Eye Shield]\n' +
        '      ___  (Wheel)\n' +
        '     /   \\  <= 2–3 mm gap\n' +
        '    |  *  |--[Work Rest]\n' +
        '     \\___/  <= 6 mm tongue guard gap at top',
      description: 'Tight work-rest (2–3 mm) and spark-guard (6 mm) clearances prevent snagging and flying debris.',
    },
    workedExamples: [
      {
        problem: 'A student removes deep hacksaw marks from a mild steel paperweight before buffing. Which emery grit order works fastest?',
        steps: [
          'Start with coarse 80–120 grit to erase deep saw grooves.',
          'Clean swarf and move to 240 grit at 90° so previous scratches vanish completely.',
          'Step to 400 grit for satin lustre before moving to buffing mop with compound.',
        ],
        answer: 'Progress sequentially: 120 → 240 → 400 grit, then buffing compound.',
      },
    ],
    keyPoints: [
      'Always ring-test new wheels before mounting.',
      'Keep grinder work rest gap ≤ 2–3 mm and tongue guard ≤ 6 mm.',
      'Dip HSS tools regularly in water (not carbide!) while sharpening to avoid overheating.',
    ],
    topicSummary: 'Safe grinding practices and progressive grit polishing give hardened tools sharp edges and clean workshop finishes.',
    practiceQuestions: [
      { question: 'What is the maximum safe gap between a bench grinder work rest and the wheel face?', options: ['2–3 mm', '10 mm', '15 mm', '25 mm'], answer: '2–3 mm', explanation: 'Prevents thin workpieces from being sucked between rest and wheel.' },
      { question: 'Which abrasive wheel material is best for grinding mild steel and HSS tools?', options: ['Glass powder', 'Aluminium oxide', 'Chalk', 'Talc'], answer: 'Aluminium oxide', explanation: 'Tough grains suit high-tensile ferrous steels.' },
      { question: 'A dull thud during a ring test on an unmounted grinding wheel means:', options: ['The wheel is brand new', 'The wheel has an internal crack and must be rejected', 'It is silicon carbide', 'It runs quieter'], answer: 'The wheel has an internal crack and must be rejected', explanation: 'Intact vitrified wheels emit a clear ringing tone.' },
      { question: 'Which operation restores sharpness to a loaded, glazed grinding wheel?', options: ['Painting the rim', 'Wheel dressing', 'Soaking in oil', 'Side grinding'], answer: 'Wheel dressing', explanation: 'Dressing strips dull/clogged grains to expose fresh edges.' },
      { question: 'Why should soft aluminium NOT be ground on a standard steel bench grinder wheel?', options: ['It sparks too brightly', 'It loads/clogs wheel pores causing overheating and imbalance', 'It smells sweet', 'It cools the wheel'], answer: 'It loads/clogs wheel pores causing overheating and imbalance', explanation: 'Aluminium sticks between grains, risking burst stress.' },
      { question: 'Which emery cloth grit sequence gives a smooth polish on filed steel?', options: ['600 → 240 → 80', '80 only', '120 → 240 → 400', '40 → 60 → 40'], answer: '120 → 240 → 400', explanation: 'Stepping finer gradually removes previous grit scratches.' },
    ],
  },
  {
    id: 'sss-metalwork-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'Third Term',
    order: 19,
    title: 'Corrosion Control & Galvanizing',
    summary: 'Mechanism of rusting, barrier coatings, galvanizing, electroplating, anodizing, bluing, and sacrificial protection in coastal Nigeria.',
    readMinutes: 12,
    introduction:
      'In humid tropical and coastal environments like Lagos or Port Harcourt, bare mild steel rusts within hours. Corrosion weakens bridges, gates, roofs, and machine tools unless engineers block water/oxygen contact or apply sacrificial protective metals.',
    definitions: [
      { term: 'Corrosion (Rusting)', meaning: 'The electrochemical oxidation of iron/steel reacting with oxygen and moisture to form flaky hydrated iron(III) oxide (Fe₂O₃·xH₂O).' },
      { term: 'Galvanizing', meaning: 'Coating steel with a protective layer of zinc—typically hot-dip galvanizing—which both seals out air and sacrifices itself if scratched.' },
      { term: 'Sacrificial Protection', meaning: 'Attaching a more reactive metal (zinc, magnesium) to steel so the reactive metal corrodes first, keeping steel intact.' },
      { term: 'Electroplating', meaning: 'Depositing a thin metallic film (chromium, nickel, zinc) onto a workpiece using direct-current electrolysis inside a salt bath.' },
      { term: 'Anodizing', meaning: 'Electrolytically thickening the natural protective aluminium oxide layer on aluminium extrusions and window frames.' },
      { term: 'Oil Blacking (Bluing)', meaning: 'Heating polished steel gently (~300 °C) and dipping in light oil to form a dark magnetite oxide barrier.' },
    ],
    formulas: [
      { label: 'Rusting Chemical Condition', expression: '4Fe + 3O₂ + 2xH₂O → 2Fe₂O₃·xH₂O', notes: 'Removing either oxygen OR water halts rusting completely; salt accelerates electron flow strongly.' },
    ],
    notes: [
      'Surface preparation (degreasing, wire brushing, removing mill scale) accounts for over 70% of paint coating durability.',
    ],
    sections: [
      {
        heading: 'Why Zinc Protects Better Than Tin When Scratched',
        paragraphs: [
          'Both zinc (galvanized roofing sheets) and tin (food cans) act as barrier layers while undamaged. However, once scratched, tin is less reactive than iron, so iron becomes the anode and rusts even faster at the scratch. Zinc is more reactive than iron, so zinc corrodes sacrificially and protects the exposed steel edge.',
        ],
      },
      {
        heading: 'Workshop Barrier Coatings',
        paragraphs: [
          'For fabricated burglar-proof gates and steel frames in Nigeria, apply two coats of red-oxide or zinc-chromate primer right after wire brushing, followed by two gloss enamel topcoats. Machine tables and unused drill bits are wiped with light machine oil or grease before long breaks.',
        ],
      },
    ],
    typesList: [
      { name: 'Painting & Powder Coating', description: 'Economical colourful barrier for gates, cabinets, and machines.' },
      { name: 'Hot-Dip Galvanizing', description: 'Long-life zinc coat for roofing sheets, poles, and outdoor tanks.' },
      { name: 'Electroplating (Nickel/Chrome)', description: 'Bright hard wear-resistant coat for spanners and car bumpers.' },
      { name: 'Cathodic Sacrificial Anodes', description: 'Bolted zinc/magnesium blocks protecting ships and buried pipelines.' },
    ],
    characteristics: [
      'Flaky iron oxide does not stick tightly, exposing fresh steel beneath continuously.',
      'Marine salt spray increases electrolyte conductivity, speeding up coastal rusting dramatically.',
    ],
    advantages: [
      'Galvanized roofing sheets last decades without repainting in heavy tropical rain.',
      'Anodized aluminium resists peeling and accepts decorative colours permanently.',
    ],
    disadvantages: [
      'Painting over wet, oily, or rusty steel causes blistering and early peeling.',
      'Electroplating baths require strict ventilation and chemical waste treatment.',
    ],
    table: {
      title: 'Comparison of Common Corrosion Protection Methods',
      headers: ['Method', 'Coating Material', 'Best Workshop / Field Use'],
      rows: [
        ['Red-oxide + Enamel Paint', 'Alkyd / epoxy resin', 'Mild steel gates, trusses, frames'],
        ['Hot-Dip Galvanizing', 'Molten zinc', 'Roof sheets, water tank stands, poles'],
        ['Chromium Electroplating', 'Thin Cr over Ni', 'Spanners, bicycle rims, bathroom taps'],
        ['Oil / Grease Film', 'Mineral oil', 'Lathe beds, chisels, drill chucks in storage'],
      ],
    },
    diagram: {
      title: 'Scratched Galvanized Steel (Sacrificial Action)',
      ascii:
        '      Moisture / Rain (Electrolyte)\n' +
        '    ┌────────┐         ┌────────┐\n' +
        '    │  Zinc  │ (scratch) │ Zinc │  <- Zinc oxidizes first\n' +
        '    └────────┘    v    └────────┘\n' +
        '    ══════════════╪══════════════\n' +
        '           Mild Steel Base          <- Steel stays rust-free!',
      description: 'Because zinc is more reactive than iron, it sacrifices electrons to protect exposed steel at scratches.',
    },
    workedExamples: [
      {
        problem: 'A fabricator repairs a steel gate near Lekki beach (high salt humidity). Should he paint bare steel directly with gloss enamel, or use zinc-rich primer first?',
        steps: [
          'Gloss enamel alone lacks corrosion-inhibiting pigments and adhesion to bare steel.',
          'Wire-brush loose scale, degrease with thinner/spirit.',
          'Apply zinc-rich or zinc-phosphate primer to seal pores and add cathodic defence.',
          'Top with two coats of weatherproof gloss enamel.',
        ],
        answer: 'Apply zinc-rich primer after thorough degreasing/wire-brushing, then two gloss topcoats.',
      },
    ],
    keyPoints: [
      'Rusting requires both oxygen and water simultaneously.',
      'Zinc protects scratched steel sacrificially; tin accelerates rusting once scratched.',
      'Thorough cleaning and priming determine how long paint lasts.',
    ],
    topicSummary: 'Blocking moisture/oxygen with clean barrier coats or sacrificial zinc protects steel structures across Nigeria’s climate.',
    practiceQuestions: [
      { question: 'Which two elements/substances must BOTH contact iron for rusting to occur?', options: ['Oxygen and water', 'Nitrogen and oil', 'Carbon and heat', 'Air and dry sand'], answer: 'Oxygen and water', explanation: 'Eliminating either stops electrochemical oxidation.' },
      { question: 'Hot-dip galvanizing coats steel with which protective metal?', options: ['Copper', 'Zinc', 'Lead', 'Silver'], answer: 'Zinc', explanation: 'Zinc acts as both a sealed barrier and sacrificial anode.' },
      { question: 'What happens if a tin-plated steel can is deeply scratched and left in rain?', options: ['The tin heals the scratch', 'The exposed iron rusts faster than bare iron alone', 'Nothing happens', 'Both turn to brass'], answer: 'The exposed iron rusts faster than bare iron alone', explanation: 'Iron is more reactive than tin so iron becomes the corroding anode.' },
      { question: 'Which process thickens the protective oxide layer on aluminium window frames?', options: ['Anodizing', 'Bluing', 'Carburizing', 'Tinning'], answer: 'Anodizing', explanation: 'Electrolytic anodizing builds hard corrosion-proof aluminium oxide.' },
      { question: 'Why is coastal Lagos steel hardware more prone to rust than dry inland hardware?', options: ['Lower temperatures', 'Higher salt mist acts as a strong electrolyte', 'Less oxygen', 'Stronger winds polish paint'], answer: 'Higher salt mist acts as a strong electrolyte', explanation: 'Dissolved salts dramatically raise water conductivity.' },
      { question: 'How should shiny lathe beds and vernier calipers be protected during long school holidays?', options: ['Washed in soapy water', 'Coated with a thin film of light machine oil', 'Painted with bitumen', 'Wrapped in wet newspaper'], answer: 'Coated with a thin film of light machine oil', explanation: 'Oil film seals out humid air without altering precision dimensions.' },
    ],
  },
  {
    id: 'sss-metalwork-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'Third Term',
    order: 20,
    title: 'Forging & Blacksmithing Basics',
    summary: 'Hearth setup, anvil zones, forging tongs, drawing down, upsetting, bending, punching, and safe handling of hot steel.',
    readMinutes: 13,
    introduction:
      'Forging shapes heated steel by controlled hammering rather than cutting chips away. Compressing hot plastic metal realigns grain flow along the part contour, creating exceptionally strong brackets, chisels, agricultural hoes, and gate scrolls.',
    definitions: [
      { term: 'Anvil', meaning: 'A massive forged/cast steel block featuring a flat face, rounded beak (horn) for curves, hardy hole for tools, and pritchel hole for punching.' },
      { term: 'Drawing Down', meaning: 'Reducing the cross-section (thickness/width) of hot metal while increasing its length.' },
      { term: 'Upsetting (Jumping Up)', meaning: 'Increasing the cross-section (thickening) of a local zone of hot metal while shortening its overall length.' },
      { term: 'Bending', meaning: 'Shaping hot bars into curves, scrolls, or right angles over the anvil edge or horn.' },
      { term: 'Fuller', meaning: 'A rounded chisel-like smithing tool used to indent grooves and speed up drawing down operations.' },
      { term: 'Forging Tongs', meaning: 'Long-handled pivoted steel clamps sized specifically to grip flat, square, or round hot stock rigidly.' },
    ],
    formulas: [
      { label: 'Constant Volume Forging Rule', expression: 'V_before = V_after  (A₁ × L₁ = A₂ × L₂)', notes: 'Forging moves metal without losing volume: halving cross-section doubles bar length.' },
    ],
    notes: [
      'Treat EVERY piece of steel sitting near a forge hearth as dangerously hot—black hot steel (300–450 °C) burns skin instantly!',
    ],
    sections: [
      {
        heading: 'Parts of the Blacksmith’s Anvil',
        paragraphs: [
          'The flat hardened face supports straight drawing down and flattening. The tapered conical horn (beak) bends neat rings and eye hooks. The square hardy hole holds cutting/bending attachments (hardy chisel, bottom fuller) so they cannot spin, while the small round pritchel hole clears slugs during hot punching.',
        ],
      },
      {
        heading: 'Core Forging Operations & Heat Colours',
        paragraphs: [
          'Mild steel forges effortlessly at bright orange-yellow (~1,050–1,200 °C). Avoid sparking white heat (~1,400 °C), which burns steel irreversibly. When bending tight corners, work near the rounded step/edge to avoid sharp stress folds (cold shuts). Wear leather apron, boots, goggles, and never hold glowing steel with loose-fitting tongs.',
        ],
      },
    ],
    typesList: [
      { name: 'Drawing Down', description: 'Tapering a chisel shank or lengthening a square bar.' },
      { name: 'Upsetting', description: 'Thickening a bar end to forge a rivet or bolt head.' },
      { name: 'Hot Punching & Drifting', description: 'Piercing clean holes in glowing bar stock without drilling.' },
      { name: 'Scrolling & Twisting', description: 'Decorative wrought-iron curls for gates and railings.' },
    ],
    characteristics: [
      'Grain flow follows forged curves, yielding higher impact strength than machined corners.',
      'Requires minimal waste scrap compared to milling or lathe turning.',
    ],
    advantages: [
      'Fast shaping of agricultural tools (cutlasses, hoes, sickles) and custom brackets.',
      'Improves toughness through grain refinement and hot working.',
    ],
    disadvantages: [
      'Produces rough scale and lower dimensional precision than lathe machining.',
      'Severe burn, radiant eye-glare, and fume hazards demand strict discipline.',
    ],
    table: {
      title: 'Forging Temperature Colours for Mild Steel',
      headers: ['Glow Colour', 'Approx. Temp (°C)', 'Suitable Action'],
      rows: [
        ['Dull Red', '650 – 750', 'Stop forging (risk of internal cracks)'],
        ['Bright Cherry Red', '850 – 950', 'Light bending, normalizing, hardening'],
        ['Bright Orange–Yellow', '1,050 – 1,200', 'Ideal drawing down & heavy forging'],
        ['Dazzling Sparking White', '> 1,350', 'OVERHEATED / BURNT — scrap piece'],
      ],
    },
    diagram: {
      title: 'Standard Blacksmith Anvil Features',
      ascii:
        '            ┌──────────────────────┐\n' +
        '    Horn  <─┤  Face (Hardened)  [H][P]\n' +
        '   (Beak)   └──────┐      ┌────────┘\n' +
        '                   │ Waist│    [H]=Hardy hole (sq)\n' +
        '                 ┌─┴──────┴─┐  [P]=Pritchel (round)\n' +
        '                 └── Base ──┘',
      description: 'Each anvil zone supports a dedicated task: horn bends rings, face draws down, hardy holds stakes.',
    },
    workedExamples: [
      {
        problem: 'A 200 mm long steel bar of cross-section 100 mm² is drawn down uniformly to 50 mm². Find its new length assuming no scale loss.',
        steps: [
          'Use constant volume: A₁ × L₁ = A₂ × L₂.',
          '100 × 200 = 50 × L₂.',
          'L₂ = 20,000 / 50 = 400 mm.',
        ],
        answer: '400 mm.',
      },
    ],
    keyPoints: [
      'Choose tongs whose jaws close parallel onto the exact workpiece thickness.',
      'Drawing down lengthens and thins; upsetting shortens and thickens.',
      'Stop hammering steel once it fades below dull cherry red.',
    ],
    topicSummary: 'Forging leverages controlled heat and anvil geometry to shape tough grain-aligned metal tools efficiently.',
    practiceQuestions: [
      { question: 'Which anvil feature holds square-shanked bottom tools like hardy chisels from rotating?', options: ['Horn/Beak', 'Hardy hole', 'Pritchel hole', 'Waist'], answer: 'Hardy hole', explanation: 'Its square socket locks tool shanks firmly against twisting.' },
      { question: 'Increasing the cross-section of a hot bar while shortening its length is called:', options: ['Drawing down', 'Upsetting', 'Fullering', 'Scrolling'], answer: 'Upsetting', explanation: 'Upsetting compresses heated steel end-on to thicken it.' },
      { question: 'What is the ideal glowing colour for heavy forging of mild steel?', options: ['Black', 'Bright orange–yellow', 'Sparking white', 'Blue'], answer: 'Bright orange–yellow', explanation: 'Orange-yellow (~1,100 °C) keeps steel plastic without burning.' },
      { question: 'If a bar’s cross-section is halved by drawing down (constant volume), its length:', options: ['Halves', 'Stays the same', 'Doubles', 'Quadruples'], answer: 'Doubles', explanation: 'Volume A × L remains constant.' },
      { question: 'What happens if steel is hammered while cold or below dull red?', options: ['It gets softer', 'It risks internal cracking and work-hardening', 'It improves accuracy', 'It turns yellow'], answer: 'It risks internal cracking and work-hardening', explanation: 'Low ductility below critical heat causes fractures.' },
      { question: 'Why is the small round pritchel hole used on an anvil?', options: ['Pouring water', 'Clearing hot punched slugs', 'Cooling hammers', 'Holding oil'], answer: 'Clearing hot punched slugs', explanation: 'Lets the punched waste slug drop clear without denting the punch.' },
    ],
  },
  {
    id: 'sss-metalwork-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'Third Term',
    order: 21,
    title: 'Working Drawings & Tolerances',
    summary: 'Orthographic views, dimensioning standards, title blocks, scale ratios, tolerances, and fits (clearance, transition, interference).',
    readMinutes: 13,
    introduction:
      'Every precision shaft, gear, or bracket begins as an engineering working drawing. A machinist cannot manufacture parts reliably from vague sketches—drawings communicate exact geometry, surface roughness, material grades, and allowable dimensional error (tolerance).',
    definitions: [
      { term: 'Orthographic Projection', meaning: 'Representing a 3D metal part using flat 2D views (Front, End/Side, and Plan) aligned per First- or Third-Angle standard.' },
      { term: 'Tolerance', meaning: 'The total permissible variation between the upper limit and lower limit of a manufactured dimension.' },
      { term: 'Clearance Fit', meaning: 'A shaft-and-hole pairing where the shaft is always smaller than the hole, allowing free sliding or rotation.' },
      { term: 'Interference Fit', meaning: 'A pairing where the shaft is slightly larger than the hole, requiring press/shrink fitting for permanent rigid lock.' },
      { term: 'Transition Fit', meaning: 'A tight locating pairing that may produce either a tiny clearance or tiny interference depending on actual part sizes.' },
      { term: 'Hidden Detail Line', meaning: 'Short dashed lines indicating invisible internal holes, shoulders, or steps behind solid outer faces.' },
    ],
    formulas: [
      { label: 'Tolerance Calculation', expression: 'Tolerance = Upper Limit − Lower Limit', notes: 'Example: Ø20.00 ± 0.05 mm → Upper = 20.05 mm, Lower = 19.95 mm, Tolerance = 0.10 mm.' },
    ],
    notes: [
      'Always read the title block FIRST to confirm units (usually mm), projection symbol (1st or 3rd angle), scale, and material grade.',
    ],
    sections: [
      {
        heading: 'First-Angle vs. Third-Angle Symbols',
        paragraphs: [
          'In First-Angle projection (common in Nigeria/UK schools), the Plan sits BELOW the Front Elevation, and the Right End view sits on the LEFT. In Third-Angle projection (ISO/US), views sit on the side you look from—Plan ABOVE Front, Right End on the RIGHT. Never assume; check the truncated-cone symbol in the title block.',
        ],
      },
      {
        heading: 'Limits, Fits & Why Zero Error Is Impossible',
        paragraphs: [
          'No lathe or drill cuts to exact mathematical infinity. Specifying Ø25.000 ± 0.000 would cost millions and scrap every part. Assigning realistic tolerances (e.g., ±0.1 mm for non-critical brackets, ±0.02 mm for bearing seats) ensures parts interchange smoothly across batches without unnecessary machining cost.',
        ],
      },
    ],
    typesList: [
      { name: 'Centre Lines (chain-thin)', description: 'Mark symmetrical axes of round bores, bolts, and shafts.' },
      { name: 'Section / Hatching Lines (45°)', description: 'Expose internal walls, threaded bores, and oilways cleanly.' },
      { name: 'Leader & Balloon Callouts', description: 'Link part numbers, chamfers, and finishes (e.g., 2×Ø8 THRU) cleanly.' },
    ],
    characteristics: [
      'Standard engineering dimensions never repeat the same size across two different views.',
      'Scale ratios (1:2 reduced, 2:1 enlarged) alter drawing paper size—never the printed dimension number.',
    ],
    advantages: [
      'Eliminates costly workshop guesswork and scrapped steel stock.',
      'Guarantees spare parts made in different factories assemble identically.',
    ],
    disadvantages: [
      'Overly tight tolerances multiply grinding/inspection time and production cost.',
    ],
    table: {
      title: 'Shaft–Hole Fits Comparison',
      headers: ['Fit Type', 'Hole vs Shaft Size', 'Typical Metalwork Example'],
      rows: [
        ['Clearance Fit', 'Hole always > Shaft', 'Plain bronze bushing & rotating axle'],
        ['Transition Fit', 'Slight overlap possible', 'Locating dowel pin in jig plate'],
        ['Interference Fit', 'Shaft always > Hole', 'Ball bearing inner race pressed on shaft'],
      ],
    },
    diagram: {
      title: 'Tolerance Band Example: 25.00 +0.04 / −0.02 mm',
      ascii:
        '  Upper Limit : 25.04 mm  ─┬─\n' +
        '  Nominal     : 25.00 mm   │  Total Tolerance = 0.06 mm\n' +
        '  Lower Limit : 24.98 mm  ─┴─  (Accept any part inside band!)',
      description: 'Any measured part between 24.98 mm and 25.04 mm passes inspection; outside is scrap or rework.',
    },
    workedExamples: [
      {
        problem: 'A shaft is dimensioned Ø30.00 +0.02 / −0.05 mm. Find its Upper Limit, Lower Limit, and Total Tolerance.',
        steps: [
          'Upper Limit = 30.00 + 0.02 = 30.02 mm.',
          'Lower Limit = 30.00 − 0.05 = 29.95 mm.',
          'Tolerance = 30.02 − 29.95 = 0.07 mm.',
        ],
        answer: 'UL = 30.02 mm, LL = 29.95 mm, Tolerance = 0.07 mm.',
      },
    ],
    keyPoints: [
      'Always verify First- vs Third-Angle projection symbol before reading views.',
      'Hidden detail uses short dashed lines; axes use thin chain lines.',
      'A dimension number printed on a scaled drawing is always the REAL full size.',
    ],
    topicSummary: 'Clear orthographic standards, dimension rules, and realistic tolerances ensure accurate, interchangeable metalwork parts.',
    practiceQuestions: [
      { question: 'In First-Angle projection, where is the Plan (top view) drawn relative to the Front Elevation?', options: ['Directly above', 'Directly below', 'To the far right', 'On a separate sheet'], answer: 'Directly below', explanation: 'In 1st-angle projection you project past the object onto the plane behind/below.' },
      { question: 'Which line style shows an invisible internal drilled hole behind a solid face?', options: ['Thick continuous line', 'Short dashed hidden-detail line', 'Wavy freehand line', 'Zigzag break line'], answer: 'Short dashed hidden-detail line', explanation: 'Dashed lines depict obscured features cleanly.' },
      { question: 'Calculate the total tolerance for a shaft dimensioned 40.00 ± 0.04 mm.', options: ['0.02 mm', '0.04 mm', '0.08 mm', '40.04 mm'], answer: '0.08 mm', explanation: '40.04 − 39.96 = 0.08 mm.' },
      { question: 'Which fit requires pressing or heating because the shaft is always larger than the hole?', options: ['Clearance fit', 'Interference fit', 'Slip fit', 'Loose fit'], answer: 'Interference fit', explanation: 'Negative clearance grips parts permanently together.' },
      { question: 'If a drawing is drawn at scale 1:2, a real 120 mm steel plate measures how long on paper?', options: ['240 mm', '120 mm', '60 mm', '30 mm'], answer: '60 mm', explanation: '120 ÷ 2 = 60 mm on paper, though labelled "120".' },
      { question: 'Where do you check units, projection symbol, and material grade on a blueprint?', options: ['Bottom-right title block', 'Back margin', 'Dimension arrow head', 'Hidden line'], answer: 'Bottom-right title block', explanation: 'Title blocks consolidate key manufacturing metadata.' },
    ],
  },
  {
    id: 'sss-metalwork-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'Third Term',
    order: 22,
    title: 'Tool Care & Sharpening Angles',
    summary: 'Rake, clearance, and wedge angles on cold chisels, twist drills, scribes, and lathe tool bits plus safe preventive maintenance.',
    readMinutes: 12,
    introduction:
      'A sharp, properly angled cutter slices metal cleanly with minimal force, whereas a blunt tool rubs, overheats, ruins surface finish, and slips into the operator’s fingers. Learning standard sharpening angles keeps every workshop tool safe and reliable.',
    definitions: [
      { term: 'Wedge (Lip) Angle', meaning: 'The included angle between the cutting tool’s top face and flank; stronger when larger, keener when smaller.' },
      { term: 'Clearance Angle', meaning: 'The small relief angle (typically 5°–12°) behind the cutting edge preventing the heel from rubbing the workpiece.' },
      { term: 'Rake Angle', meaning: 'The slope of the top face guiding curling chips away; positive rake reduces cutting effort in soft ductile metals.' },
      { term: 'Point Angle', meaning: 'The total V-angle at the tip of a twist drill or centre punch (e.g., 118° standard drill).' },
      { term: 'Mushroomed Head', meaning: 'A splayed, cracked burr formed on hammered chisel/punch butts that can shoot sharp splinters if not ground clean.' },
      { term: 'File Card', meaning: 'A stiff short-wire brush used along file teeth to clear pinned metal chips (pinning).' },
    ],
    formulas: [
      { label: 'Fundamental Cutting Geometry', expression: 'Rake + Wedge + Clearance = 90°', notes: 'For orthogonal single-point tools, increasing wedge strength reduces rake or clearance within the 90° quadrant.' },
    ],
    notes: [
      'Grind off mushroomed heads on cold chisels and centre punches immediately with a slight 45° chamfer before hammering them.',
    ],
    sections: [
      {
        heading: 'Standard Workshop Point & Cutting Angles',
        paragraphs: [
          'Twist drills carry 118° included point angles for mild steel (12° lip clearance). For hard steel, widen to 135°–140°; for soft plastics or brass, narrow slightly or hone zero rake to prevent grabbing. Cold chisels use ~60° wedge angle for mild steel, ~65° for cast iron, and ~35°–40° for soft aluminium or copper.',
        ],
      },
      {
        heading: 'Preventive Care Routine',
        paragraphs: [
          'Store files flat in wooden racks so teeth never knock together—never drop a file into a crowded drawer. Wipe precision micrometers and squares with light oil and never over-tighten ratchets. Tension hacksaw blades firmly after fitting, then slacken slightly during long storage to relieve frame fatigue.',
        ],
      },
    ],
    typesList: [
      { name: 'Centre Punch (90°)', description: 'Creates steep divots preventing twist drill skidding.' },
      { name: 'Dot / Prick Punch (30°–60°)', description: 'Marks fine witness dots precisely along scribed lines.' },
      { name: 'Cold Chisel (60° mild steel)', description: 'Shears rivets, thin plates, and rough burrs cleanly.' },
    ],
    characteristics: [
      'Zero clearance causes instant rubbing, squealing, and heat buildup.',
      'Excessive clearance weakens the delicate tip so it chips immediately.',
    ],
    advantages: [
      'Sharp edges reduce muscular effort and raise student safety.',
      'Proper rack storage doubles file, caliper, and square service life.',
    ],
    disadvantages: [
      'Honing HSS cutters carelessly without coolant draws temper and softens the edge.',
    ],
    table: {
      title: 'Standard Workshop Sharpening Angles Reference',
      headers: ['Tool', 'Standard Angle', 'Application / Note'],
      rows: [
        ['HSS Twist Drill', '118° point / 12° lip clearance', 'General mild steel drilling'],
        ['Centre Punch', '90° point', 'Starting drill holes accurately'],
        ['Dot / Prick Punch', '60° (or 30°) point', 'Permanent layout witness marks'],
        ['Cold Chisel (Mild Steel)', '60° cutting edge', 'Balance of bite and impact strength'],
      ],
    },
    diagram: {
      title: 'Single-Point Tool Angle Sum (90°)',
      ascii:
        '            | Vertical Ref.\n' +
        '       Rake |\\  Tool Top Face\n' +
        '            | \\ Wedge\n' +
        '   ─────────┴──\\────── Workpiece Surface\n' +
        '        Clearance  (prevents rubbing!)',
      description: 'Rake + Wedge + Clearance always sum to 90° relative to the workpiece surface.',
    },
    workedExamples: [
      {
        problem: 'A lathe turning tool bit has a clearance angle of 8° and a rake angle of 14°. Calculate its wedge (lip) angle.',
        steps: [
          'Use Rake + Wedge + Clearance = 90°.',
          'Wedge = 90° − (14° + 8°) = 90° − 22° = 68°.',
        ],
        answer: '68°.',
      },
    ],
    keyPoints: [
      'Rake + Wedge + Clearance = 90°.',
      'Never use chisels or punches with mushroomed heads.',
      'Clean pinned files along the tooth angle with a file card; store separately.',
    ],
    topicSummary: 'Correctly ground angles and disciplined storage protect cutting performance and prevent brittle tool hazards.',
    practiceQuestions: [
      { question: 'For a single-point tool, if rake = 10° and clearance = 8°, what is the wedge angle?', options: ['18°', '72°', '80°', '90°'], answer: '72°', explanation: '90° − (10° + 8°) = 72°.' },
      { question: 'Which punch point angle is standard for marking drill starting divots?', options: ['30°', '60°', '90°', '140°'], answer: '90°', explanation: 'Centre punches use a stout 90° cone.' },
      { question: 'What happens if a cutting tool has 0° clearance angle?', options: ['It cuts extra smoothly', 'The heel rubs against the metal causing heat and poor finish', 'It lasts forever', 'It turns blue'], answer: 'The heel rubs against the metal causing heat and poor finish', explanation: 'Relief clearance prevents rear flank friction.' },
      { question: 'Which hazard makes a mushroomed chisel head dangerous to strike?', options: ['Low noise', 'Broken steel splinters can fly off like shrapnel', 'Excess weight', 'Soft cutting tip'], answer: 'Broken steel splinters can fly off like shrapnel', explanation: 'Work-hardened burrs shatter on hammer impact.' },
      { question: 'Which tool safely removes stuck metal chips (pinning) from file teeth?', options: ['Wire file card', 'Hammer', 'Centre punch', 'Water hose'], answer: 'Wire file card', explanation: 'Bristles brush smoothly along cut rows without dulling teeth.' },
      { question: 'What standard cutting edge angle suits a cold chisel for mild steel?', options: ['15°', '30°', '60°', '118°'], answer: '60°', explanation: '60° balances cutting penetration with shock strength.' },
    ],
  },
  {
    id: 'sss-metalwork-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'Third Term',
    order: 23,
    title: 'Fabrication Costing & Material Lists',
    summary: 'Taking off cutting lists from drawings, adding kerf/wastage allowance, pricing stock, consumables, labour, overhead, and profit margin.',
    readMinutes: 12,
    introduction:
      'A skilled fabricator who under-prices jobs loses money even when every weld looks spotless. Systematic costing extracts accurate steel lengths, electrodes, paint, labour hours, and fair overhead directly from the working drawing before quoting a client.',
    definitions: [
      { term: 'Cutting List (Material List)', meaning: 'A structured table listing every component’s name, material section, exact length/size, quantity, and finish.' },
      { term: 'Kerf & Wastage Allowance', meaning: 'Extra material (typically 5–10%) added for saw cuts, trimming ends, and offcuts.' },
      { term: 'Direct Costs', meaning: 'Costs tied straight to one job: raw steel bars, hinges, paint, welding rods, grinding discs, and direct workshop labour.' },
      { term: 'Overhead Costs', meaning: 'Ongoing shop costs shared across all jobs: rent, generator fuel/electricity, machine upkeep, and supervision.' },
      { term: 'Profit Margin / Markup', meaning: 'Planned percentage added above total cost to sustain savings, tool upgrades, and owner earnings.' },
      { term: 'Quotation', meaning: 'A formal written price offer detailing materials, scope, delivery timeline, deposit terms, and validity window.' },
    ],
    formulas: [
      { label: 'Total Selling Price Formula', expression: 'Price = (Materials + Labour + Overheads) × (1 + Profit %)', notes: 'Always verify full 6 m standard steel lengths needed—suppliers rarely sell odd 3.2 m stubs at bulk rate.' },
    ],
    notes: [
      'Nigerian structural steel bars (angle iron, square hollow section, flat bar) are commonly sold in standard 5.8 m or 6.0 m lengths.',
    ],
    sections: [
      {
        heading: 'Step-by-Step Job Take-Off',
        paragraphs: [
          'First, break the blueprint into parts (frame rails, vertical bars, gussets, hinges). Compute net length × quantity, add ~3–5 mm per saw cut plus ~5–10% scrap margin, then round UP to whole commercial stock lengths or sheets. Next list consumables: welding electrodes, cut-off discs, primer, enamel, thinner, bolts.',
        ],
      },
      {
        heading: 'Preventing Hidden Losses',
        paragraphs: [
          'Include transport delivery costs, generator diesel during power outages, and realistic workshop hours. Requesting a standard mobilization deposit (e.g., 60–70%) before cutting steel protects cash flow against raw-material price swings.',
        ],
      },
    ],
    typesList: [
      { name: 'Steel Bars & Sections', description: 'Round bar, square pipe (SHS), angle iron in 6 m lengths.' },
      { name: 'Consumables', description: 'Mild steel electrodes, cutting/grinding discs, paint, thinner.' },
      { name: 'Labour & Overhead', description: 'Fabricator/helper wages plus power, fuel, rent, and depreciation.' },
    ],
    characteristics: [
      'Good quotes separate material deposit, workmanship, and completion payment clearly.',
      'Rounding up to whole purchasable lengths avoids surprise cash shortfalls at the market.',
    ],
    advantages: [
      'Builds customer trust with transparent itemized specifications.',
      'Protects workshops from running at a loss during steel inflation.',
    ],
    disadvantages: [
      'Quoting verbal guesses without a cutting list almost always underestimates consumables and power.',
    ],
    table: {
      title: 'Sample Window Guard Costing Breakdown (Illustrative ₦)',
      headers: ['Cost Line', 'Basis / Qty', 'Amount (₦)'],
      rows: [
        ['16 mm Square Bar & Angle Frame', '2 lengths @ ₦14,000', '28,000'],
        ['Electrodes, Discs, Primer & Paint', 'Lump allowance', '7,500'],
        ['Labour & Power (Diesel/NEPA)', '6 hrs shop time', '10,500'],
        ['Overhead (10% of direct)', 'Rent/wear share', '4,600'],
        ['Total Cost / Quoted Price (+20%)', 'Cost ₦50,600 × 1.20', '60,720'],
      ],
    },
    diagram: {
      title: 'From Drawing to Final Customer Quote',
      ascii:
        '  Working Drawing\n' +
        '        │\n' +
        '        ▼\n' +
        '  Cutting List (+5–10% waste) -> Round to 6 m lengths\n' +
        '        │\n' +
        '        ▼\n' +
        '  + Consumables + Labour + Overhead = Total Cost\n' +
        '        │\n' +
        '        ▼\n' +
        '  + Profit Markup (%) = Written Quotation',
      description: 'Every reliable quotation flows step by step from verified quantities to margin.',
    },
    workedExamples: [
      {
        problem: 'A frame needs four pieces of angle iron, each 1.15 m long. How many standard 6.0 m lengths must be bought allowing 5 mm saw kerf per cut?',
        steps: [
          'Total net length = 4 × 1.15 m = 4.60 m.',
          'Add kerf for 4 cuts: 4 × 0.005 m = 0.02 m → total = 4.62 m.',
          'Since 4.62 m ≤ 6.0 m, one standard 6.0 m length is sufficient (1.38 m leftover for brackets).',
        ],
        answer: '1 standard 6.0 m length (with 1.38 m offcut).',
      },
    ],
    keyPoints: [
      'Always add kerf and 5–10% wastage before rounding UP to whole 6 m bars.',
      'Separate direct costs (steel, paint, discs) from overheads (power, rent).',
      'Issue written quotations with clear validity dates and deposit terms.',
    ],
    topicSummary: 'Structured cutting lists, wastage allowance, and full overhead accounting keep metalwork fabrication businesses profitable.',
    practiceQuestions: [
      { question: 'Standard structural mild steel bars in Nigerian markets are typically sold in lengths of:', options: ['1.5 m', '3.0 m', '5.8–6.0 m', '12.5 m'], answer: '5.8–6.0 m', explanation: 'Commercial steel stock is supplied in ~6 m lengths.' },
      { question: 'Why is 5–10% wastage added when preparing a metal cutting list?', options: ['To hide mistakes', 'To account for saw kerf, squaring ends, and unusable offcuts', 'To raise profit twice', 'To skip measuring'], answer: 'To account for saw kerf, squaring ends, and unusable offcuts', explanation: 'Cutting removes material and leaves odd short stubs.' },
      { question: 'Which item is a shop OVERHEAD rather than a direct material cost?', options: ['Angle iron bar', 'Welding electrodes', 'Workshop rent & electricity', 'Red-oxide primer'], answer: 'Workshop rent & electricity', explanation: 'Overheads are shared ongoing expenses across all jobs.' },
      { question: 'Direct material + labour + overhead = ₦40,000. At a 25% markup, what is the quoted price?', options: ['₦45,000', '₦48,000', '₦50,000', '₦65,000'], answer: '₦50,000', explanation: '40,000 × 1.25 = ₦50,000.' },
      { question: 'How many 2.2 m bars can be cut from a single 6.0 m length (allowing small kerf)?', options: ['1', '2', '3', '4'], answer: '2', explanation: '2 × 2.2 = 4.4 m (leaves 1.6 m offcut; 3 would require >6.6 m).' },
      { question: 'Which document formalizes price, scope, timeline, and deposit terms before fabrication starts?', options: ['Cutting gauge', 'Written quotation', 'Ring test sheet', 'Hardness chart'], answer: 'Written quotation', explanation: 'Protects both client and workshop legally and financially.' },
    ],
  },
  {
    id: 'sss-metalwork-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-metalwork',
    term: 'Third Term',
    order: 24,
    title: 'Metalwork Careers in Nigeria',
    summary: 'Pathways from WAEC/NABTEB metalwork into machining, CNC operation, fabrication, metallurgy, shipbuilding, and mechanical engineering.',
    readMinutes: 11,
    introduction:
      'Industrial growth across Nigeria—from automotive assembly and oil-and-gas pipelines to Lekki Port shipping, rail maintenance, and housing construction—depends on skilled metalworkers, machinists, toolmakers, and mechanical engineers.',
    definitions: [
      { term: 'Machinist / Turner', meaning: 'A specialist operating lathes, milling machines, and grinders to produce tight-tolerance metal components.' },
      { term: 'CNC Operator / Programmer', meaning: 'A modern technician running computer-numerical-control machine tools using G-code programs.' },
      { term: 'Sheet Metal Fabricator', meaning: 'Craftsman developing and folding ducting, tanks, enclosures, and roofing flashings from flat sheet.' },
      { term: 'NABTEB / Trade Test', meaning: 'Nationally recognized technical certification pathways qualifying artisans for industrial employment.' },
      { term: 'Metallurgist', meaning: 'An engineer/scientist studying metal crystal structures, alloy design, heat treatment, and failure testing.' },
      { term: 'CAD/CAM Designer', meaning: 'Technician drafting 3D solid models (CAD) and translating them into automated machining toolpaths (CAM).' },
    ],
    formulas: [
      { label: 'Core Employability Equation', expression: 'Safety + Blueprint Reading + Precision + Reliability = Top Tradesperson', notes: 'Employers promote artisans who arrive punctually, read drawings cleanly, and maintain machines.' },
    ],
    notes: [
      'Pairing hands-on WAEC/NABTEB metalwork skills with basic CAD/CNC literacy opens international certification opportunities (e.g., oil & marine sectors).',
    ],
    sections: [
      {
        heading: 'Direct Entrepreneurship vs. Industrial Careers',
        paragraphs: [
          'Graduates can enter formal apprenticeships in oil servicing, Dangote/steel rolling mills, shipyards, rail workshops, or manufacturing plants—or launch small fabrication workshops crafting security gates, water tank stands, commercial ovens, and agricultural threshers for local communities.',
        ],
      },
      {
        heading: 'Academic Progression Routes',
        paragraphs: [
          'SSS metalwork students combine Mathematics, Physics, Technical Drawing, and English to proceed into Polytechnics (ND/HND Mechanical, Production, or Metallurgical Engineering), Technical Colleges (NABTEB), or Universities (B.Eng Mechanical/Materials/Industrial Engineering) registered with COREN.',
        ],
      },
    ],
    typesList: [
      { name: 'Fabrication & Structural Steel', description: 'Warehouses, tank farms, roofing trusses, gates, and staircases.' },
      { name: 'Precision Machining & Toolmaking', description: 'Shafts, bushes, injection moulds, spares, and CNC production.' },
      { name: 'Marine, Oil & Gas Maintenance', description: 'Piping, offshore platforms, vessel hull repair, and NDT inspection.' },
      { name: 'Mechanical / Materials Engineering', description: 'Design, heat treatment R&D, failure analysis, and plant leadership.' },
    ],
    characteristics: [
      'High global portability: metric drawing, machining, and welding standards transfer worldwide.',
      'Combines practical spatial craftsmanship with solid math and science.',
    ],
    advantages: [
      'Strong demand across housing, energy, transport, and agriculture.',
      'Clear route to independent self-employment and workshop ownership.',
    ],
    disadvantages: [
      'Requires disciplined workshop safety, continuous upskilling in CNC/CAD, and initial tool investment.',
    ],
    table: {
      title: 'Metalwork Career & Qualification Pathways in Nigeria',
      headers: ['Pathway / Role', 'Entry Route', 'Key Industry Employers'],
      rows: [
        ['Precision Machinist / Fitter', 'WAEC / NABTEB / Trade Test', 'Manufacturing plants, bottling & rail firms'],
        ['Structural Fabricator / Entrepreneur', 'Apprenticeship + business skills', 'Construction, self-owned workshops'],
        ['ND / HND Mechanical Technologist', 'Polytechnic + SIWES', 'Automotive assembly, power stations'],
        ['B.Eng Mechanical / Metallurgical Eng.', 'University + COREN', 'Oil & gas, steel mills, aerospace, design'],
      ],
    },
    diagram: {
      title: 'SSS Metalwork Progression Ladder',
      ascii:
        '  SSS Metalwork + Math/Physics/TD\n' +
        '       ├──► Trade Test / NABTEB ──► Artisan / Shop Owner\n' +
        '       ├──► Polytechnic (ND/HND) ──► Technologist / CNC Lead\n' +
        '       └──► University (B.Eng)   ──► Chartered Engineer (COREN)',
      description: 'Students can branch directly into skilled trades, polytechnic technology, or degree engineering.',
    },
    workedExamples: [
      {
        problem: 'A student enjoys precision measuring, computer software, and turning metal parts. Which modern career blends all three?',
        steps: [
          'Precision measuring connects to metrology and tolerance inspection.',
          'Computer software connects to CAD/CAM 3D modelling.',
          'Turning metal parts connects directly to CNC machining.',
        ],
        answer: 'CNC Programmer / CAD-CAM Machinist.',
      },
    ],
    keyPoints: [
      'Combine Metalwork with Mathematics, Physics, and Technical Drawing for maximum options.',
      'CAD/CAM and CNC literacy multiplies career value globally.',
      'Safety discipline and blueprint accuracy define professional artisans.',
    ],
    topicSummary: 'Nigerian metalwork training leads straight to high-demand industrial trades, workshop ownership, and chartered engineering careers.',
    practiceQuestions: [
      { question: 'Which regulatory body registers professional engineers (B.Eng) in Nigeria?', options: ['COREN', 'NUC', 'WAEC', 'NAFDAC'], answer: 'COREN', explanation: 'Council for the Regulation of Engineering in Nigeria oversees chartered engineers.' },
      { question: 'What does CNC stand for in modern precision machining?', options: ['Computer Numerical Control', 'Carbon Nitrogen Cutting', 'Cold Nail Casting', 'Cast Nickel Core'], answer: 'Computer Numerical Control', explanation: 'Computers drive servo motors automatically from G-code programs.' },
      { question: 'Which subjects best support SSS Metalwork students aiming for Mechanical Engineering?', options: ['Math, Physics & Technical Drawing', 'Music & Fine Art only', 'History & Literature only', 'Food & Nutrition only'], answer: 'Math, Physics & Technical Drawing', explanation: 'Engineering degrees require core maths, physics, and drawing literacy.' },
      { question: 'Which exam body specializes in technical and vocational certifications in Nigeria?', options: ['NABTEB', 'JAMB only', 'NIM', 'ICAN'], answer: 'NABTEB', explanation: 'National Business and Technical Examinations Board awards NTC/NBC certs.' },
      { question: 'Which specialist studies alloy grain structure, heat treatment, and metal failure analysis?', options: ['Metallurgist', 'Sign writer', 'Tailor', 'Bookkeeper'], answer: 'Metallurgist', explanation: 'Metallurgists engineer internal alloy properties and durability.' },
      { question: 'Why is SIWES mandatory during Nigerian Polytechnic/University engineering training?', options: ['Holiday break', 'To provide real hands-on industrial workshop experience', 'To skip exams', 'To avoid theory'], answer: 'To provide real hands-on industrial workshop experience', explanation: 'Students Industrial Work Experience Scheme links class theory to industry.' },
    ],
  },
];
