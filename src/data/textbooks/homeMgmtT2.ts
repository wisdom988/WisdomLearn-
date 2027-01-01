import type { ExtraSubjectTopic } from '../../types';

export const HOME_MGMT_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-home-mgmt-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'Second Term',
    order: 9,
    title: 'Laundering & Home Care',
    summary: 'Complete Scientific Laundry Cycle (Sorting, Steep/Soak, Wash, Rinse, Blue/Starch, Dry, Dampen, Iron & Air), Daily vs Weekly Home Maintenance & Bed-Making Hygiene.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Crisp, fresh-smelling clothes and spotless, inviting rooms do NOT happen by throwing everything into one soapy bucket and scrubbing blindly! True **Laundering & Home Care** combines textile chemistry with structured daily habits—protecting cotton collars from turning grey, keeping colourful Ankara vibrant, and holding dust and germs smoothly at bay all week.',
    definitions: [
      { term: 'Laundry Cycle', meaning: 'Orderly sequence of garment cleaning: Mending -> Sorting -> Steeping -> Washing -> Rinsing -> Finishing (Blue/Starch) -> Drying -> Ironing -> Airing & Storage.' },
      { term: 'Sorting', meaning: 'Separating dirty laundry BEFORE wetting by colour (whites vs fast colours vs bleeding colours), fabric type (delicate silk vs heavy denim), and soil level.' },
      { term: 'Steeping (Soaking)', meaning: 'Submerging heavily soiled whites or cottons briefly in cool/warm water (sometimes mildly soapy) to loosen dried dirt before rubbing.' },
      { term: 'Bluing & Starching', meaning: 'Post-rinse finishing steps: ultramarine Blue neutralizes yellowing in aged whites; Starch stiffens crisp cotton collars and repels surface dirt slightly.' },
      { term: 'Daily vs Weekly Home Care', meaning: 'Daily care removes surface clutter, sweeping, dishwashing, and aired beds; Weekly care tackles deep cobwebs, window louvers, fridge defrosting, and thorough floor mopping.' },
    ],
    formulas: [
      { label: 'Complete 9-Step Professional Laundry Order', expression: 'Mend Holes ─▶ Sort ─▶ Steep ─▶ Wash ─▶ Clear Rinse ─▶ Blue/Starch ─▶ Dry ─▶ Dampen/Iron ─▶ Air & Fold!', notes: 'Wait: ALWAYS mend torn seams BEFORE washing so agitation never rips a tiny tear into a giant hole!' },
      { label: 'Weekly Cleaning Rule: Top-Down & Dry-First', expression: 'Cobwebs (Ceiling) ─▶ Walls/Louvers ─▶ Furniture Dusting ─▶ Floor Sweep ─▶ Final Mop (Dry -> Wet!)', notes: 'Sweeping first prevents dust mud; cleaning ceiling-down avoids spoiling freshly mopped floors!' },
    ],
    sections: [
      {
        heading: 'Mastering Every Step of the Laundering Process',
        paragraphs: [
          'Why do white school shirts look dull grey after three washes? Almost always two mistakes: skipping **Sorting** (letting dark or red dyes bleed faintly into whites) and poor **Rinsing** (leaving trapped grey soap scum baked inside fabric fibres!). Sort carefully first, empty all pockets (pens and tissues destroy entire loads!), and mend loose buttons before water touches cloth.',
          'Wash using gentle kneading-and-squeezing for delicates or firm friction ONLY on tough cotton collars/cuffs—never twisting/wringing knitted woolens out of shape! Rinse 2–3 times until rinse water runs sparkling clear, dry **whites** in bright sanitizing sunshine while hanging **bright Ankara/dyed colours inside-out in shade** so harsh UV rays never fade vibrant patterns! Finally, **air** freshly pressed garments briefly on hangers before folding into drawers so lingering steam never breeds musty mildew!',
        ],
      },
      {
        heading: 'Structured Daily, Weekly & Seasonal Home Cleaning Routines',
        paragraphs: [
          'Maintain effortless domestic freshness by spreading care rationally: **Daily Care** (15–20 mins) covers pulling back bedsheets to air morning sweat before making crisp beds, sweeping floors, emptying bins, wiping toilet seats, and washing dishes cleanly immediately after dinner. **Weekly Care** schedules one room zone per Saturday—stripping pillowcases, brushing ceiling corners top-to-bottom, wiping louver glass, and disinfecting sinks and drains.',
          '**Seasonal / Periodic Care** once a term airs mattresses outdoors in sunshine, polishes wooden wardrobes, cleans pantry shelves thoroughly, and washes window curtains.',
        ],
      },
    ],
    typesList: [
      { name: 'Friction Washing (Cottons & Linens)', description: 'Firm rubbing/agitation tolerated safely by strong plant cellulose fibres.', example: 'Scrubbing dusty school socks and white cotton uniform collars.' },
      { name: 'Kneading & Squeezing (Wool & Silks)', description: 'Gentle pressing inside cool soapy suds—zero twisting, boiling, or harsh rubbing.', example: 'Hand-washing delicate cardigans or lace blouses.' },
      { name: 'Layered Home Care Schedule', description: 'Dividing quick daily tidying from thorough weekly & seasonal sanitation.', example: 'Daily sweeping + Saturday louver/fridge deep clean + Termly mattress airing.' },
    ],
    characteristics: [
      'Always repairs loose tears BEFORE wetting to stop water damage.',
      'Separates colours, soil grades, and fibre heat sensitivity cleanly.',
      'Uses top-down, dry-before-wet home cleaning direction for maximum efficiency.',
      'Airs damp steam out of ironed garments completely prior to wardrobe storage.',
    ],
    advantages: [
      'Doubles garment lifespan—saving families huge annual uniform and clothing replacement bills.',
      'Prevents fungal skin rashes, body odour, dust allergies, and cockroach breeding.',
      'Spreading chores evenly across daily/weekly grids prevents chaotic Saturday marathons.',
    ],
    disadvantages: [
      'Using excessive laundry bleach weakens cotton threads prematurely until shirts tear like tissue!',
      'Dumping hot water onto protein stains (blood, milk, egg) cooks stains permanently into cloth!',
      'Storing warm freshly ironed clothes straight into tight trunks invites grey mildew spots.',
    ],
    table: {
      title: 'Care Differences Across Fabrics & Cleaning Frequencies',
      headers: ['Garment / Home Task', 'Recommended Method', 'Water / Heat Setting', 'Common Pitfall to Avoid'],
      rows: [
        ['White Cotton Shirts', 'Sort separate, mend, soak, friction-wash, sun-dry', 'Warm/Hot soapy water; hot crisp iron', 'Mixing with dyed socks or over-bleaching!'],
        ['Bright Printed Ankara', 'Inside-out mild wash, fast colour check, shade-dry', 'Cool water; moderate iron inside-out', 'Harsh sun bleaching patterns fast'],
        ['Wool Sweaters', 'Gentle knead & squeeze; dry flat on towel', 'Cool water strictly; warm press cloth', 'Hanging wet (stretches) or boiling (shrinks!)'],
        ['Daily Home Routine', 'Air beds, sweep, dishes, bathroom quick wipe, bin out', 'Daily 20-min rhythm', 'Piling dirty unwashed plates overnight'],
        ['Weekly Home Routine', 'Cobwebs down, dust surfaces, strip sheets, wet mop', 'Top-down, dry-then-wet sequence', 'Mopping before brushing dusty ceiling!'],
      ],
    },
    diagram: {
      title: 'Complete 9-Step Laundry Workflow',
      ascii:
        '  1. MEND & EMPTY POCKETS ─▶ 2. SORT ─▶ 3. STEEP (Soak)\n' +
        '                                              │\n' +
        '  6. BLUE/STARCH ◀─ 5. CLEAR RINSE ◀─ 4. WASH ┘\n' +
        '         │\n' +
        '         ▼\n' +
        '  7. DRY (Sun Whites / Shade Colours) ─▶ 8. DAMPEN & IRON ─▶ 9. AIR & STORE',
      description: 'Never skip mending first, thorough rinsing, or post-ironing airing!',
    },
    workedExamples: [
      {
        problem: 'Tobi threw his muddy football shorts, a brand-new red cotton T-shirt, and his white school collar shirt together into hot water, then folded them straight off the ironing board into a sealed box. Identify THREE critical laundry errors.',
        steps: [
          '1. Zero Sorting: Mixing mud, bleeding red dye, and whites turns school shirts pink and gritty!',
          '2. Hot water on new bright red garment accelerates colour bleeding and fading.',
          '3. Skipping Airing: Trapping warm residual iron steam inside a sealed box encourages mildew smell & yellowing.',
        ],
        answer: 'Errors: (1) No sorting by colour/soil; (2) Hot water fading bright new dye; (3) Folding straight from iron without airing first.',
      },
      {
        problem: 'Plan the exact logical cleaning order for a dusty bedroom containing cobwebs on the fan, dusty window blinds, unmade bed, and tile floor.',
        steps: [
          '1. Strip soiled sheets & air pillows first (avoids resettling dust onto clean linens later!).',
          '2. Brush ceiling corners & fan blades FIRST (top-down!).',
          '3. Wipe window louvers & bedside wood, then sweep loose dust.',
          '4. Mop floor LAST with clean disinfectant water, then remake bed with crisp fresh sheets!',
        ],
        answer: 'Strip/air bed -> Ceiling/Fan -> Louvers/Furniture -> Sweep -> Mop floor -> Remake bed cleanly.',
      },
    ],
    keyPoints: [
      'Follow the 9-step laundry cycle cleanly: Mend -> Sort -> Steep -> Wash -> Rinse -> Blue/Starch -> Dry -> Dampen/Iron -> Air & Store.',
      'Dry whites in sanitizing direct sunlight, but dry bright dyed/Ankara fabrics inside-out in shade.',
      'Always air freshly ironed clothing briefly on racks before folding so trapped moisture cannot breed mildew.',
      'Clean rooms strictly TOP-TO-BOTTOM and DRY-BEFORE-WET so falling dust never ruins wet floors.',
      'Daily quick tidying, weekly deep scrubs, and termly airing keep homes spotless with minimal stress.',
    ],
    topicSummary:
      'Disciplined laundering techniques and structured top-down daily/weekly home care routines protect garments from fading or tearing while sustaining hygienic, welcoming living spaces.',
    practiceQuestions: [
      { question: 'Why must clothes always be inspected and mended BEFORE washing?', answer: 'Water agitation widens small split seams and snag holes into costly tears.', explanation: 'A stitch in time saves nine!' },
      { question: 'Compare how white cottons and dark/bright dyed fabrics should be dried outdoors.', answer: 'Whites dry crisp and naturally bleached in sunny breezes; bright/dark clothes dry inside-out in shade to prevent UV fading.', explanation: 'Sunlight strips dyes over time.' },
      { question: 'State two purposes of final "Airing" after ironing clothes.', answer: 'Allows residual steam moisture to evaporate completely, preventing musty smell, mildew stains, and wrinkles inside drawers.', explanation: 'Cool crisp storage.' },
      { question: 'Why should rooms always be swept and cobwebbed BEFORE mopping the floor?', answer: 'Dust falling onto a wet floor turns into streaky mud, wasting mopping effort.', explanation: 'Top-down, dry-then-wet.' },
      { question: 'Explain the specific roles of Laundry Blue and Starch.', answer: 'Laundry Blue counteracts dull yellowing on white fabrics; Starch gives crisp body/shine and keeps dirt slightly above fibres.', explanation: 'Traditional finishing aids.' },
      { question: 'Differentiate between daily and weekly bedroom maintenance tasks.', answer: 'Daily: airing sheets, making bed, light sweeping/tidying; Weekly: changing sheets/pillowcases, dusting louvers/fan blades, thorough wet mopping.', explanation: 'Layered maintenance.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'Second Term',
    order: 10,
    title: 'Housing Selection & Space Planning',
    summary: 'Factors Governing Housing Choice (Location, Budget, Tenure, Safety), Nigerian Housing Types (Bungalow, Storey, Duplex, Traditional Compound), Functional Zoning & Room Flow.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Shelter provides far more than four walls stopping rain—your house shapes health, study quietness, daily commute bills, and even family warmth! Choosing wisely between renting a duplex near workplaces versus building a spacious bungalow in a developing suburb requires balancing **Housing Selection Factors** with smart **Functional Space Zoning** so crowded hallways never turn home life into obstacle courses.',
    definitions: [
      { term: 'Housing Selection', meaning: 'Evaluating location, monthly rent/mortgage ceiling, drainage safety, family size, and neighbourhood amenities carefully before renting or building.' },
      { term: 'Tenure (Renting vs Ownership)', meaning: 'Legal status under which a family occupies shelter—Tenant Renting (flexible, lower upfront cash) vs Homeownership/Mortgage (long-term wealth, permanent security).' },
      { term: 'Functional Zoning', meaning: 'Dividing house floorplans smartly into three quiet-to-active zones: Social/Living Zone, Work/Service Zone (Kitchen/Laundry), and Private/Sleeping Zone.' },
      { term: 'Traffic Pattern / Flow', meaning: 'Natural walking lanes connecting room doors—kept short and unobstructed so diners never cross messy cooking paths or sleeping corners!' },
      { term: 'Building Orientation', meaning: 'Positioning windows and bedrooms relative to sunrise/sunset & prevailing breezes so living spaces stay cool naturally without heavy air-conditioning.' },
    ],
    formulas: [
      { label: 'Prudent Housing Affordability Rule', expression: 'Annual Rent / Housing Payment  ≤  25%–30% of Net Household Income (+ Utility/Transport Check!)', notes: 'Wait: "Cheap rent" far outside town can cost DOUBLE in daily transport fares and lost hours!' },
      { label: 'Three-Zone House Blueprint', expression: '[ SOCIAL ZONE (Parlour/Dining) ]  ◀──▶  [ SERVICE ZONE (Kitchen/Store/Bath) ]   |   [ PRIVATE ZONE (Bedrooms) ]', notes: 'Visitors enter the Social Zone cleanly without walking past unmade beds or greasy pots!' },
    ],
    sections: [
      {
        heading: 'Evaluating Housing Location, Structure & Rent vs Ownership',
        paragraphs: [
          'Before signing any tenancy or buying land, inspect six non-negotiable site factors: **1. Elevation & Flood Drainage** (visit during heavy rain if possible—never rent damp floodplains!), **2. Access & Commute Cost** (near schools, clinics, markets, paved roads), **3. Water & Power Reliability**, **4. Structural Integrity** (check damp wall blisters, cracked foundations, secure burglary proofs, cross-ventilation windows), **5. Neighbourhood Security**, and **6. Total True Cost** (rent + security levy + transport).',
          'Deciding between **Renting** vs **Owning** ties straight into your Family Life Cycle: young mobile workers benefit from renting flexibly while building savings; growing families seeking permanence build or mortgage homes tailored neatly to future rooms!',
        ],
      },
      {
        heading: 'Smart Space Planning, Zoning & Traffic Flow',
        paragraphs: [
          'Great interiors need neither mansions nor giant budgets—they require disciplined **Functional Zoning**! Place noisy public **Social Zones** (verandah, sitting room, guest toilet, dining corner) near the front entrance; tuck **Work Zones** (kitchen, pantry store, laundry yard) directly beside dining with a back service door for muddy market bags and cooking gas tanks; shield **Private Zones** (bedrooms, study desks, family bath) quietly away down a side corridor!',
          'Even in a single studio or two-room flat, apply clever multi-use space hacks: vertical wall shelving, fold-away study desks, under-bed storage trunks, and light room dividers separate sleeping privacy cleanly from study spaces!',
        ],
      },
    ],
    typesList: [
      { name: 'Detached Bungalow / Compound', description: 'Single-floor ground housing—safe for toddlers & elderly, easy roof upkeep, wider land footprint.', example: '3-bedroom family bungalow with kitchen veranda.' },
      { name: 'Duplex / Storey Building', description: 'Two-level design keeping parlour/kitchen downstairs and private bedrooms upstairs—ideal on tight urban plots.', example: 'Urban terrace duplex in Abuja or Lagos.' },
      { name: 'Flat / Multi-Family Apartment', description: 'Self-contained floor unit sharing stairs/compound facilities—affordable with shared security.', example: '2-bedroom block of flats.' },
    ],
    characteristics: [
      'True housing cost blends rent/mortgage PLUS commuting fares, security fees, and water/power expenses.',
      'Smart floorplans separate public parlour traffic cleanly from kitchen work triangles and private bedrooms.',
      'Cross-ventilation (opposite windows aligned with cool breezes) lowers cooling electricity bills drastically.',
      'Storage built into vertical walls prevents cramped floor clutter.',
    ],
    advantages: [
      'Strategic zoning grants quiet study & sleep comfort even when guests visit the parlour.',
      'Inspecting drainage, roof leaks, and transport fares beforehand avoids costly emergency relocations.',
      'Flexible multi-functional furniture doubles usable space inside compact urban apartments.',
    ],
    disadvantages: [
      'Multi-storey duplex stairs pose climbing hazards for frail elderly relatives and curious toddlers unless gated.',
      'Chasing ultra-cheap outskirts housing often triggers painful 3-hour commutes and exhaustion.',
      'Poorly ventilated rooms breed damp wall mould, asthma triggers, and restless sleep.',
    ],
    table: {
      title: 'Renting vs Building/Buying + Functional Zone Matrix',
      headers: ['Comparison / Zone', 'Key Advantage / Focus', 'Drawback / Design Caution'],
      rows: [
        ['Renting (Tenancy)', 'Low upfront cash, easy job relocation, landlord fixes major roof/pipe faults', 'Zero equity asset; risk of sudden annual rent hikes'],
        ['Homeownership', 'Long-term wealth security, full freedom to remodel walls/gardens', 'Heavy capital/land-title verification & full repair costs'],
        ['Social Zone (Parlour/Dining)', 'Welcoming light, seating flow, easy guest access near door', 'Keep entry rugs tidy so mud doesn’t track indoors'],
        ['Work Zone (Kitchen/Laundry)', 'Washable tile floors, bright task light, exhaust/vent near back door', 'Isolate cooking smells & gas safely from bedrooms'],
        ['Private Zone (Bedrooms)', 'Cross-breeze quietness, study desk lighting, closet storage', 'Never route kitchen traffic through bedrooms!'],
      ],
    },
    diagram: {
      title: 'Functional Zoning & Clean Traffic Flow Plan',
      ascii:
        '   [ FRONT DOOR ] ──▶ [ SOCIAL ZONE: Parlour / Dining ] ──▶ [ WORK: Kitchen / Store ]\n' +
        '                              │                                       │\n' +
        '                              ▼ (Quiet Hallway)                     [ Back Door ]\n' +
        '                     [ PRIVATE ZONE: Bedrooms + Bath ]',
      description: 'Guests and messy grocery bags never cross private sleeping corridors.',
    },
    workedExamples: [
      {
        problem: 'A family earns ₦300,000 monthly Net. House A near school/work costs ₦1,200,000/year rent (₦100k/mo) with ₦15,000 monthly bus fares. House B far away costs ₦720,000/year rent (₦60k/mo) PLUS ₦70,000/month transport and 2.5 hrs daily traffic. Compare TRUE monthly cost!',
        steps: [
          '1. House A True Monthly Cost = ₦100,000 rent + ₦15,000 transport = ₦115,000/month (+ extra 2 hrs daily family/study time!).',
          '2. House B True Monthly Cost = ₦60,000 rent + ₦70,000 transport = ₦130,000/month (+ extreme fatigue!).',
        ],
        answer: 'House A is actually ₦15,000/month CHEAPER overall and saves over 50 hours monthly despite higher sticker rent!',
      },
      {
        problem: 'Suggest TWO zero-renovation space improvements for two siblings sharing one small cramped bedroom.',
        steps: [
          '1. Use a sturdy double-deck bunk bed (or under-bed rolling drawers) to reclaim central walking floor space.',
          '2. Mount vertical wall bookshelves and folding wall-desk instead of bulky wide floor tables.',
        ],
        answer: 'Vertical storage + bunk sleeping frees walkable floor space immediately without breaking walls.',
      },
    ],
    keyPoints: [
      'Evaluate housing holistically: drainage, commute cost, water/power access, ventilation, security, and total affordability.',
      'Aim for housing costs (rent/mortgage) around 25–30% of Net household income, checking hidden transport bills too.',
      'Separate every well-planned home into Social, Work/Service, and Private Zones with smooth Traffic Flow.',
      'Renting gives job mobility and low upfront cash; homeownership builds lasting family equity.',
      'Vertical shelving, multipurpose furniture, and cross-ventilation maximize comfort even in compact rooms.',
    ],
    topicSummary:
      'Smart housing selection balances true all-in affordability, safety, and environmental hygiene alongside functional three-zone space planning for harmonious family living.',
    practiceQuestions: [
      { question: 'Name the three functional zones of a well-designed family house.', answer: 'Social/Living Zone, Work/Service Zone, and Private/Sleeping Zone.', explanation: 'Organizes privacy and chores cleanly.' },
      { question: 'State three crucial physical defects to inspect BEFORE paying rent on any Nigerian flat.', answer: 'Sign of seasonal flooding/water stains on lower walls, faulty electrical sockets/wiring, and poor cross-ventilation or leaky roof stains.', explanation: 'Saves post-payment misery.' },
      { question: 'Why might a cheaper apartment far from town prove more expensive than a central one?', answer: 'High daily commuting transport fares, generator fuel, and lost productive hours can exceed the rent savings.', explanation: 'Calculate total housing + transport cost.' },
      { question: 'Compare one major advantage of a Single-Floor Bungalow over a Two-Storey Duplex.', answer: 'Zero staircases make bungalows far safer and easier for toddlers, pregnant mothers, and elderly grandparents.', explanation: 'Universal accessibility.' },
      { question: 'What is "Traffic Flow" inside a home, and why should dining paths avoid cutting straight across kitchen cooking stoves?', answer: 'Natural walking routes linking rooms; separating diners from stove paths prevents accidental scalds, spills, and crowded prep bottlenecks.', explanation: 'Safety & efficiency.' },
      { question: 'How can vertical walls improve tiny bedrooms cleanly?', answer: 'Wall-mounted bookshelves, peg racks, and high cupboards store belongings upward without stealing precious floor area.', explanation: 'Vertical space optimization.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'Second Term',
    order: 11,
    title: 'Interior Decoration & Colour Schemes',
    summary: 'Elements & Principles of Interior Design (Line, Texture, Balance, Rhythm, Proportion, Emphasis), 12-Hue Colour Wheel (Warm vs Cool) & Harmonious Schemes (Monochromatic, Analogous, Complementary).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Step into two identically sized parlours painted with the same modest budget: one feels cramped, loud, and restless, while the other radiates spacious calm the moment you cross the doorstep! The magic wand isn’t pricey marble—it’s **Interior Design Principles & Colour Psychology**! Knowing how cool blues expand hot rooms and how the **60-30-10 Colour Rule** tames cushions and curtains transforms any home effortlessly.',
    definitions: [
      { term: 'Elements of Design', meaning: 'The visual building tools used inside every room: Space, Line (vertical/horizontal), Shape/Form, Texture (smooth vs rough), Pattern, Light, and Colour.' },
      { term: 'Principles of Design', meaning: 'Artistic rules arranging design elements smoothly: Proportion/Scale, Balance (Symmetrical vs Asymmetrical), Rhythm, Harmony, and Emphasis (Focal Point).' },
      { term: 'Warm vs Cool Colours', meaning: 'Warm colours (Red, Orange, Yellow) create cosy energy & visually advance walls closer; Cool colours (Blue, Green, Soft Violet) calm tropical heat & visually expand small spaces!' },
      { term: 'Monochromatic / Analogous / Complementary', meaning: 'Monochromatic = tints/shades of ONE hue; Analogous = 2–3 neighbours beside each other on the colour wheel; Complementary = opposite wheel hues sparking bold contrast!' },
      { term: 'Focal Point (Emphasis)', meaning: 'Single eye-catching anchor feature in a room (e.g., vibrant Nigerian wall art, carved mirror, accent sofa) around which secondary items stay quieter.' },
    ],
    formulas: [
      { label: 'Classic 60–30–10 Room Colour Formula', expression: '60% Dominant Base (Walls/Ceiling Cream)  +  30% Secondary (Sofas/Curtains Teal)  +  10% Accent Pop (Throw Pillows Gold!)', notes: 'Keeps rooms cohesive without looking either sterile-plain or chaotic like a circus!' },
      { label: 'Hue + White = Tint  |  Hue + Black = Shade', expression: 'Red + White = Pink (Soft Tint)   |   Blue + Black = Navy (Deep Shade)   |   Neutral Anchors: White, Cream, Grey, Wood Brown', notes: 'Wait: Light Tints reflect daylight and make cramped bedrooms feel noticeably taller and airier!' },
    ],
    sections: [
      {
        heading: 'Design Principles: Scale, Balance & Focal Rhythm',
        paragraphs: [
          'Start with **Proportion & Scale**: squeezing an oversized royal sectional sofa into a tiny studio blocks doors and makes guests feel boxed in—pick sleek raised-leg chairs exposing floor tiles underneath! Next pick **Balance**: *Symmetrical (Formal) Balance* places identical bedside lamps either side of a bed for calm order, whereas *Asymmetrical (Informal) Balance* pairs one tall standing plant against a low gallery frame cluster on the opposite wall for lively modern warmth!',
          'Create gentle **Rhythm** so the eye glides calmly across matching curtain tones or patterned cushion piping—anchored cleanly onto ONE **Emphasis / Focal Point** (such as woven raffia wall art or an accent painted wall) rather than five loud competing patterns clashing together!',
        ],
      },
      {
        heading: 'Using the Colour Wheel & Texture Smartly in Tropical Nigeria',
        paragraphs: [
          'In Nigeria’s warm bright climate, light **Cool Colours** (soft sage green, pale sky blue, cool cream) soak up visual warmth and stretch cramped rooms backward effortlessly. Reserve bold **Warm Hues** (terracotta, burnt orange, mustard gold) for shaded rooms or small **10% accent pieces** like throw cushions, dining runners, and lampshades!',
          'Mix **Textures** thoughtfully too: cool glazed ceramic tiles feel richer alongside soft woven cotton rugs and natural cane baskets—even inside a neutral monochromatic white-and-beige palette!',
        ],
      },
    ],
    typesList: [
      { name: 'Monochromatic Colour Scheme', description: 'Tints, tones, and shades of ONE single hue plus neutrals.', example: 'Cream walls + soft sage curtains + deep forest emerald pillows.' },
      { name: 'Analogous Colour Scheme', description: '2–3 adjacent neighbours touching smoothly on the colour wheel.', example: 'Soft blue + blue-green turquoise + fresh mint green.' },
      { name: 'Complementary Colour Scheme', description: 'Opposite wheel partners giving vibrant focal contrast (keep one soft, one vivid!).', example: 'Calm slate-blue sofa accented with warm burnt-orange Adire cushions.' },
    ],
    characteristics: [
      'Vertical stripes/curtains hung near ceiling height visually lift low rooms taller.',
      'Horizontal lines visually widen narrow corridors calmly.',
      'Smooth shiny textures bounce daylight brightly; rough woven textures absorb glare and add cosy intimacy.',
      'Every cohesive room limits bold patterns to 1–2 spots anchored by calm solid neutrals.',
    ],
    advantages: [
      'Light cool paints reflect sunlight cleanly, slashing daytime bulb usage.',
      'Zero-cost visual upgrades (rearranging balance, removing excess clutter) refresh tired rooms instantly.',
      'Harmonious bedroom hues calm nerves and promote deeper restful sleep.',
    ],
    disadvantages: [
      'Painting all four walls dark crimson or pure black shrinks room size feeling, traps heat, and darkens study tasks.',
      'Combining four clashing loud florals on curtains, carpets, walls, and chairs causes visual headache!',
      'Ultra-delicate white shag carpets stain fast in dusty dry-season towns.',
    ],
    table: {
      title: 'Interior Colour Schemes & Emotional Effects Chart',
      headers: ['Colour / Scheme', 'Wheel Relationship', 'Mood & Visual Effect', 'Best Room Fit'],
      rows: [
        ['Light Cool Blue / Sage', 'Cool Tints', 'Calm, airy, visually enlarges tight space', 'Bedrooms, hot sunny west rooms'],
        ['Warm Coral / Gold', 'Warm Accents', 'Cheerful, welcoming appetite & conversation', 'Dining area, shaded parlour cushions'],
        ['Monochromatic', '1 Hue (Light to Dark)', 'Serene, spacious, easiest zero-clash blend', 'Small apartments & minimalist studies'],
        ['Analogous', '3 Neighbouring Hues', 'Harmonious natural flow without jarring jump', 'Living rooms & serene verandas'],
        ['Complementary', 'Direct Wheel Opposites', 'Energetic lively contrast (Blue + Orange)', 'Youth rooms & vibrant social parlours'],
      ],
    },
    diagram: {
      title: '60–30–10 Interior Balance Pyramid',
      ascii:
        '   ┌─────────────────────────────────────────────┐\n' +
        '   │ 60% DOMINANT (Walls, Ceiling, Main Rug)     │ -> Light Neutral / Calm Tint\n' +
        '   │ 30% SECONDARY (Sofas, Curtains, Bedding)    │ -> Medium Harmony Hue\n' +
        '   │ 10% ACCENT POP (Art, Pillows, Flower Vase)  │ -> Bold Warm/Complementary Pop!\n' +
        '   └─────────────────────────────────────────────┘',
      description: 'Proportional colour ratios prevent clutter while adding distinctive personal flair.',
    },
    workedExamples: [
      {
        problem: 'A student’s small west-facing bedroom gets baking hot every afternoon and has dark maroon curtains making it feel like a cave. Recommend a colour & curtain fix.',
        steps: [
          '1. Repaint walls soft cool off-white or pale mint tint to reflect light and visually expand tight corners.',
          '2. Swap dark heavy maroon curtains for light cream/sky-blue double-layer cotton (light net + pale drape) hung high near ceiling track to bounce cool air and light.',
        ],
        answer: 'Switch to pale cool wall tints + breezy light-coloured ceiling-hung cotton curtains for visual coolness and perceived height.',
      },
      {
        problem: 'Apply the 60–30–10 formula to design a lively Complementary living room using Royal Blue and Warm Terracotta Orange.',
        steps: [
          '1. 60% Base Neutral: Soft warm ivory/off-white walls & floor.',
          '2. 30% Secondary Hue: Deep slate/royal blue sofa & curtains.',
          '3. 10% Complementary Pop: Terracotta orange woven throw pillows + small framed art!',
        ],
        answer: '60% soft ivory + 30% blue upholstery + 10% terracotta accents delivers balanced vibrant contrast.',
      },
    ],
    keyPoints: [
      'Elements of design (line, space, texture, light, colour) combine under Principles (scale, balance, rhythm, harmony, emphasis).',
      'Cool light tints visually expand cramped warm rooms; warm bold colours energize and bring walls visually closer.',
      'Master the 3 core schemes: Monochromatic (1 hue), Analogous (neighbours), and Complementary (opposites).',
      'Follow the 60-30-10 colour rule (60% base, 30% secondary, 10% accent) to avoid visual clutter.',
      'Establish ONE clear Focal Point per room and match furniture scale proportionally to room size.',
    ],
    topicSummary:
      'Interior decoration harnesses the colour wheel, design proportions, balanced furniture scale, and rich textures to turn modest shelters into spacious, restful, expressive homes.',
    practiceQuestions: [
      { question: 'Name five Principles of Interior Design.', answer: 'Proportion/Scale, Balance, Rhythm, Harmony, and Emphasis (Focal Point).', explanation: 'Governing artistic arrangement.' },
      { question: 'Why are cool light tints better than dark warm shades for painting a tiny sunny bedroom?', answer: 'Light cool tints (pale blue, mint, cream) reflect glare, calm heat perception, and make walls visually recede so the room feels larger.', explanation: 'Optical space expansion.' },
      { question: 'Distinguish between Analogous and Complementary colour schemes with examples.', answer: 'Analogous pairs adjacent wheel neighbours (e.g., green & blue-green); Complementary pairs wheel opposites (e.g., blue & orange).', explanation: 'Harmony vs contrast.' },
      { question: 'Explain the 60-30-10 interior colour rule.', answer: 'Use 60% calm dominant base (walls/floor), 30% secondary furniture/curtain colour, and 10% bold accent accessories.', explanation: 'Balances visual variety.' },
      { question: 'Differentiate Symmetrical and Asymmetrical balance in placing living-room decor.', answer: 'Symmetrical puts identical pairs equally around a centre (formal calm); Asymmetrical balances unequal visual weights (e.g., tall plant opposite a low art cluster) for relaxed style.', explanation: 'Both achieve visual stability.' },
      { question: 'How does curtain hanging height affect perceived ceiling height?', answer: 'Mounting curtain rods close to the ceiling with vertical folds draws eyes upward, making ceilings look taller.', explanation: 'Vertical line illusion.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'Second Term',
    order: 12,
    title: 'Cleaning Agents & Surface Care',
    summary: 'Soap vs Synthetic Detergents (Hard Water Chemistry), Scourers, Solvents, Bleaches & Polishes, Safe Mixing Warnings, and Caring for Wood, Tile, Stainless Steel, Glass & Marble.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Pouring raw acid cleaner onto smooth marble tiles etches ugly permanent dull craters overnight—and mixing household **bleach with toilet acid** releases **deadly toxic chlorine gas** right in a closed bathroom! Smart Home Management treats **Cleaning Agents & Surface Care** as applied household science: matching exact chemistry gently to wood, glass, ceramics, and metals without poisoning lungs or ruining costly finishes.',
    definitions: [
      { term: 'Soaps vs Synthetic Detergents', meaning: 'Soaps come from natural fats/oils + alkali (great gently, yet form grey "scum" in hard water!); Synthetic detergents (petrochemical/plant surfactants) lather cleanly even in hard mineral water.' },
      { term: 'Abrasives (Scourers)', meaning: 'Gritty friction powders/pads (sandpaper, wood ash, baking soda, wire sponge) rubbing baked crust—must match surface hardness so glass/teflon never scratches!' },
      { term: 'Bleaches (Oxidizing / Reducing)', meaning: 'Chemical whiteners/disinfectants (e.g., sodium hypochlorite Jik) stripping dye stains and killing microbes on whites ONLY—NEVER mix with acids/ammonia!' },
      { term: 'Solvents & Grease Cutters', meaning: 'Liquids dissolving oil, tar, paint, or candle wax cleanly (turpentine, methylated spirit, warm citrus/vinegar grease cutters).' },
      { term: 'Polishes & Sealers', meaning: 'Wax or silicone creams filling micro-pores to shine, feed wood moisture, and repel water/tarnish (beeswax wood polish, metal brasso).' },
    ],
    formulas: [
      { label: 'DEADLY CHEMICAL MIX WARNING (NEVER COMBINE!)', expression: 'BLEACH (Hypochlorite)  +  TOILET ACID (HCl) or AMMONIA  ───▶  TOXIC CHLORINE / CHLORAMINE GAS!', notes: 'Always rinse one cleaner completely away with plain water BEFORE using another!' },
      { label: 'Natural Gentle Eco-Cleaner Pairings', expression: 'Baking Soda Paste = Gentle Non-Scratch Sink Scrub   |   Dilute White Vinegar = Glass Shine & Kettle Descaler (Keep OFF Marble!)', notes: 'Vinegar acid dissolves calcium carbonate in marble/terrazzo—use pH-neutral soap there instead!' },
    ],
    sections: [
      {
        heading: 'How Cleaning Agents Work (and Hard Water Chemistry)',
        paragraphs: [
          'Plain water beads awkwardly off oily plates because oil and water repel each other! **Soaps and Detergents** act like double-ended bridges—one tail grabs grease while the other head loves water, lifting dirt cleanly away when rinsed! Notice why borehole/well **hard water** (rich in calcium & magnesium) forms sticky grey curds with traditional bar soap, dulling laundry—whereas **synthetic powder/liquid detergents** dodge mineral precipitation and rinse clean!',
          'Add specialty helpers carefully: **Fine Abrasives** (baking soda, commercial scouring cream) lift burnt rice gently without scratching ceramic sinks (reserve coarse steel wool STRICTLY for bare heavy cast-iron/uncoated aluminium pots—NEVER non-stick Teflon or glass!). **Disinfectants** (Dettol/Izal/hypochlorite) kill bacteria on floors/drains ONLY AFTER loose dirt gets scrubbed away first!',
        ],
      },
      {
        heading: 'Surface-by-Surface Preservation Guide',
        paragraphs: [
          'Treat every home material by its nature: **Unsealed / Polished Wood** (tables, doors) hates soaking puddles (swells grain!)—dust along the grain dry, wipe slightly damp only when sticky, dry immediately, and buff tiny amounts of beeswax polish cleanly along wood lines! **Glazed Ceramic Tiles** love neutral soapy mops and clean rinsing (excess soap leaves slippery dull films).',
          '**Marble, Limestone & Terrazzo** are calcium stones—acids like lemon juice or vinegar etch chalky dull scars permanently; stick strictly to neutral pH liquid soap! **Stainless Steel** shines streak-free wiped WITH its brushed grain using mild soapy microfiber, whereas **Glass Mirrors** sparkle best with diluted methylated spirit/vinegar dried vertically inside and horizontally outside so streaks show which side needs wiping!',
        ],
      },
    ],
    typesList: [
      { name: 'Surfactants (Soap & Detergents)', description: 'Everyday grease & soil lifters for dishes, fabrics, and painted surfaces.', example: 'Liquid dish soap & synthetic laundry powder.' },
      { name: 'Abrasives & Polishes', description: 'Fine friction creams + protective waxes restoring surface glow.', example: 'Cream scourer on enamel sink; wood wax polish on mahogany tables.' },
      { name: 'Disinfectants & Bleaches', description: 'Germ-killing and stain-stripping solutions demanding ventilation & gloves.', example: 'Dilute sodium hypochlorite (1 part to 30+ water) for white drain/toilet sanitation.' },
    ],
    characteristics: [
      'Effective cleaning ALWAYS moves from mildest effective agent upward before grabbing harsh chemicals.',
      'Acid cleaners attack calcareous stone (marble/terrazzo/cement) and unsealed grout.',
      'Wood grain swells and warps if drenched in pools of water.',
      'Labeling every homemade spray bottle clearly prevents accidental child poisoning.',
    ],
    advantages: [
      'Matching exact surface chemistry prevents irreversible scratches, dull acid burns, and rust.',
      'Home-made baking soda & citrus scrubs save household money while lowering toxic fumes.',
      'Regular light wiping prevents baked grime buildup needing brutal scraping later.',
    ],
    disadvantages: [
      'Mixing incompatible cleaners (bleach + toilet acid/ammonia) causes severe respiratory chemical burns!',
      'Using coarse sand or wire pads strips delicate porcelain glaze permanently until stains stick forever.',
      'Failing to rinse alkaline/acid cleaners cleanly causes skin dermatitis and surface corrosion.',
    ],
    table: {
      title: 'Surface-Safe Care Matrix Across Common Household Materials',
      headers: ['Surface Material', 'Safe Cleaner to Use', 'STRICTLY AVOID!', 'Smart Technique'],
      rows: [
        ['Polished Wood', 'Dry microfiber + tiny wax polish', 'Soaking wet mops, bleach, rough pads', 'Wipe & buff strictly WITH wood grain'],
        ['Marble / Terrazzo', 'pH-neutral mild dish soap + soft mop', 'Vinegar, lemon, acid toilet cleaners!', 'Wipe spills promptly to prevent stain etch'],
        ['Glazed Ceramic Tile', 'Mild detergent + warm water + disinfectant', 'Excess sticky soap or coarse grit', 'Rinse clean with plain water to avoid film'],
        ['Non-Stick Cookware', 'Soft sponge + warm soapy soak', 'Steel wool, metal spoons, scouring grit!', 'Wooden/silicone spatulas protect coating'],
        ['Glass & Mirrors', 'Dilute methylated spirit / vinegar spray', 'Ammonia near wood frames or paper lint', 'Newspaper/microfiber wipe in two cross directions'],
        ['Stainless Steel', 'Mild soap + baking soda paste if stuck', 'Bleach pools (pits steel!) & steel wool', 'Dry dry right away to stop water spots'],
      ],
    },
    diagram: {
      title: 'Safe Household Cleaner Decision Ladder (Mildest First!)',
      ascii:
        '   Level 1: Plain Warm Water + Microfiber Cloth (Dust/Light Marks)\n' +
        '      ▼ (If greasy)\n' +
        '   Level 2: Mild Soap / Synthetic Detergent (Grease & Daily Soil)\n' +
        '      ▼ (If stubborn crust)\n' +
        '   Level 3: Gentle Baking Soda / Cream Abrasive (Non-Scratch Lift)\n' +
        '      ▼ (Strictly targeted with gloves & open window!)\n' +
        '   Level 4: Disinfectant / Dilute Bleach (NEVER MIX WITH ACIDS!)',
      description: 'Escalating slowly saves surfaces, skin, lungs, and cash.',
    },
    workedExamples: [
      {
        problem: 'Chika poured strong acidic toilet bowl cleaner straight onto a marble vanity sink AND added a splash of Jik bleach for extra whiteness. Identify the TWO serious hazards she created.',
        steps: [
          '1. Chemical Explosion/Gas Hazard: Mixing Acid + Hypochlorite Bleach instantaneously generates toxic Chlorine gas damaging eyes and lungs!',
          '2. Surface Damage: Acid etches marble’s calcium carbonate chemically, leaving permanent chalky dull marks.',
        ],
        answer: 'Hazard 1: Deadly chlorine gas inhalation from acid + bleach. Hazard 2: Permanent acid-etching corrosion of marble.',
      },
      {
        problem: 'Why does local borehole hard water leave dingy soap rings around bathroom tiles when using natural bar soap, whereas synthetic washing gel stays cleaner?',
        steps: [
          '1. Natural soap reacts with dissolved calcium/magnesium ions in hard water to precipitate insoluble sticky curds ("soap scum").',
          '2. Synthetic detergents bind minerals safely without precipitating scum, rinsing spotless!',
        ],
        answer: 'Hard-water minerals turn traditional fatty soaps into insoluble scum; synthetic detergents remain soluble and free-rinsing.',
      },
    ],
    keyPoints: [
      'NEVER mix chlorine bleach with acids (toilet cleaners/vinegar) or ammonia—toxic gas results immediately!',
      'Synthetic detergents perform far cleaner than traditional soaps inside mineral-rich hard water.',
      'Protect marble, terrazzo, and polished wood from acidic cleaners, soaking puddles, and rough abrasives.',
      'Always scrub visible grime away cleanly BEFORE applying disinfectants, and ventilate bathrooms well.',
      'Store all chemical cleaners strictly locked away in original labeled bottles out of young children’s reach.',
    ],
    topicSummary:
      'Safe surface maintenance pairs chemical awareness—knowing detergents, abrasives, solvents, and bleaches—with non-negotiable hazard separation and gentle material-matched wiping.',
    practiceQuestions: [
      { question: 'Explain chemically why natural soap struggles in hard water compared to synthetic detergents.', answer: 'Natural soaps react with calcium/magnesium minerals in hard water to form insoluble grey soap scum, whereas synthetic detergents stay soluble and lather freely.', explanation: 'Hard water ion interaction.' },
      { question: 'Why is mixing household bleach and acid toilet cleaner strictly forbidden?', answer: 'It triggers an instant chemical reaction releasing hazardous toxic chlorine gas.', explanation: 'Open windows & rinse separately.' },
      { question: 'Which common kitchen "eco-cleaner" must NEVER touch real marble or terrazzo countertops, and why?', answer: 'Vinegar or lemon juice—their acids chemically react with calcium carbonate, permanently etching dull pits.', explanation: 'Use neutral soap on stone.' },
      { question: 'Describe how to care properly for a polished mahogany dining table.', answer: 'Dust gently along the wood grain, wipe damp spills dry immediately without soaking, and buff thin layers of beeswax/wood polish along the grain.', explanation: 'Prevents swelling & water rings.' },
      { question: 'Why must non-stick Teflon pans never be scrubbed with wire steel wool?', answer: 'Coarse metal scratches and peels off the protective non-stick coating permanently.', explanation: 'Soak warm + soft sponge only.' },
      { question: 'State one quick trick for spotting which side of a glass window holds leftover streaks.', answer: 'Wipe the indoor pane vertically and the outdoor pane horizontally—streak direction tells you immediately which side needs buffing!', explanation: 'Classic housekeeping technique.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'Second Term',
    order: 13,
    title: 'Laundry Equipment & Stain Removal',
    summary: 'Selecting & Maintaining Washers, Pressing Irons, Drying Lines & Pegs, Plus Systematic Chemical Classification of Stains (Protein, Grease, Tannin, Ink, Rust) & Safe Lift Sequence.',
    readMinutes: 17,
    notes: [],
    introduction:
      'A single spill of palm oil stew or fountain pen ink does NOT have to ruin a brand-new Sunday white outfit! Success in **Stain Removal** obeys one golden scientific rule: **Treat fresh stains IMMEDIATELY with the exact opposite chemistry—and NEVER iron or boil an unremoved stain!** Combine smart stain lifters with cared-for irons and sorting baskets for spotless wardrobe longevity.',
    definitions: [
      { term: 'Laundry Equipment', meaning: 'Tools assisting washing, drying, finishing, and storage—sorting hampers, buckets, washing machines, drying lines/pegs, padded ironing boards, and thermostat steam irons.' },
      { term: 'Protein Stains', meaning: 'Nitrogenous animal/body stains (blood, egg, milk, meat juice) that COAGULATE (cook permanently into fibres!) if touched with hot water first!' },
      { term: 'Grease / Lipid Stains', meaning: 'Oily spots (palm oil, butter, candle wax, tar) insoluble in water alone—needing detergent emulsifiers, talcum absorption, or solvents.' },
      { term: 'Tannin / Vegetable Stains', meaning: 'Plant-pigment marks (tea, coffee, fruit juice, red wine, mud) lifted via cold flushing, glycerin softening, or mild acidic lemon/oxidizer where fabric permits.' },
      { term: 'Mordant / Setting Agent', meaning: 'Mistaken heat (hot dryer, boiling water, hot iron) or wrong soap that locks a fresh stain permanently inside threads.' },
    ],
    formulas: [
      { label: 'GOLDEN STAIN RULE #1: Test Hidden Hem & Go Cold First!', expression: 'Blot (Never Scrub Hard!)  ─▶  Work OUTSIDE Edge Toward Centre  ─▶  COLD Water First on Unknown Stains!', notes: 'Working outside-in stops spreading a small spot into a huge ugly halo!' },
      { label: 'Temperature Danger Law for Stains', expression: 'Blood / Egg / Milk  +  HOT WATER  =  Cooked Permanent Stain!   (ALWAYS Use COLD Water First!)', notes: 'Only after protein lifts completely may cotton shirts see warm wash water!' },
    ],
    sections: [
      {
        heading: 'Maintaining Core Laundry Tools (Machines, Irons & Lines)',
        paragraphs: [
          'Take care of every equipment partner along the laundry chain: rinse and wipe **plastic buckets & hampers** dry so stagnant dirt rings never stain fresh loads; scrub **wooden/plastic clothes pegs** clean occasionally and store pegs indoors out of brittle sun; wipe **galvanized or coated drying lines** with a damp rag BEFORE hanging wet white shirts so accumulated dust streaks never print straight across shoulders!',
          'Maintain **Steam/Dry Pressing Irons** carefully: empty tap water out after use (leaving only distilled/rain water during steam sessions to prevent chalky mineral scale clogs!), let soleplates cool before winding cords loosely, and clean burnt starch off cool soleplates gently with mild baking-soda paste—NEVER scrape soleplates with knives!',
        ],
      },
      {
        heading: 'Chemistry of Five Common Household Stains & How to Lift Them',
        paragraphs: [
          'Match the stain villain smoothly to its true antidote: **1. Protein (Blood, Egg, Milk)** — flush immediately from the BACK of fabric with **ICE-COLD water** + pinch of salt or biological enzyme detergent; **2. Oil & Palm Oil Stew** — blot excess immediately with tissue/talcum powder or chalk (absorbs oil!), rub neat **liquid dish detergent** straight into dry spot for 10 mins, then wash warm; **3. Tea / Coffee / Fruit Juice** — stretch fabric tightly over a clean bowl and pour boiling water ONLY after checking colourfastness, or dab mild lemon/white vinegar safely on cotton.',
          '**4. Ballpoint Ink & Paint** — place folded paper towel *underneath* spot so dissolved ink drains downward, dab **methylated spirit / rubbing alcohol** cleanly without smearing; **5. Iron Rust Stains** — treat carefully with **fresh lemon juice + table salt** in warm sun (acid dissolves ferric oxide!) followed by thorough plain rinsing so natural acid never weakens cotton!',
        ],
      },
    ],
    typesList: [
      { name: 'Absorbents (Talcum, Chalk, Cornstarch)', description: 'Fine dry powders blotting fresh wet oil stains out before washing.', example: 'Sprinkling powdered chalk straight onto a fresh palm-oil splash.' },
      { name: 'Solvents (Methylated Spirit, Turpentine)', description: 'Volatile cleaners dissolving non-water-soluble ink, nail polish, and oil paint.', example: 'Dabbing rubbing alcohol onto leaked pen ink.' },
      { name: 'Mild Acidic & Oxygen Bleaches', description: 'Lemon juice + salt (for rust) and colour-safe sodium percarbonate for stubborn fruit/tea spots.', example: 'Lemon-salt lift on metal hanger rust dots.' },
    ],
    characteristics: [
      'Promptness multiplies removal odds—fresh stains lift cleanly in 5 minutes; dried aged stains bind deep.',
      'Always pad *underneath* a stain with clean white absorbent rag during solvent dabbing.',
      'Working from the stain perimeter inward keeps rings contained neatly.',
      'Checking colourfastness on an inside seam prevents ugly pale spots from harsh bleaches.',
    ],
    advantages: [
      'Rescues favourite school uniforms, lace blouses, and family tablecloths from early trash.',
      'Proper iron & drying-line maintenance eliminates scorch burns and mysterious rust marks.',
      'Biological enzyme and neat-dish-soap lifts replace pricey commercial dry-cleaning trips.',
    ],
    disadvantages: [
      'Scrubbing delicate silk/rayon vigorously causes permanent fuzzy pilling and pale worn patches!',
      'Using acetone nail-polish remover on **acetate/synthetic silk** literally MELTS holes straight through cloth!',
      'Leaving dirty wet ironing cloths or rusty metal lines outdoors prints brand-new stains right onto clean wash.',
    ],
    table: {
      title: 'Quick Stain Removal & Equipment Maintenance Reference',
      headers: ['Stain Villain', 'Immediate Action / Remedy', 'CRITICAL "DO NOT!"'],
      rows: [
        ['Blood / Milk / Egg', 'Soak/flush COLD water immediately + enzyme soap', 'NEVER use hot water first (cooks protein!)'],
        ['Palm Oil / Grease', 'Dust talcum/chalk; work neat liquid dish soap in warm water', 'Never iron before greasy halo disappears'],
        ['Ballpoint Ink', 'Put paper towel under; dab methylated spirit outside-in', 'Never scrub broadly—spreads ink wide!'],
        ['Iron Rust Marks', 'Dab fresh lemon juice + salt, warm sun briefly, rinse well', 'Never use chlorine bleach (darkens rust permanently!)'],
        ['Candle Wax', 'Chill firm with ice cube, scrape gently, press warm iron over brown paper', 'Never melt straight onto bare iron face'],
        ['Chewing Gum', 'Rub ice cube until brittle solid, peel gently off', 'Never pull soft warm gum deep into weave'],
      ],
    },
    diagram: {
      title: 'Five-Point Safe Stain Extraction Target',
      ascii:
        '       [ Back-Side Flush / Clean Cloth Pad Underneath! ]\n' +
        '                          │\n' +
        '       Dab Outside Edge ──▶ ( ● ) ◀── Dab Outside Edge\n' +
        '                          │\n' +
        '       [ Rinse Thoroughly & Inspect BEFORE Pressing Iron! ]',
      description: 'Push stains OUT through the back onto absorbent toweling instead of rubbing deeper IN.',
    },
    workedExamples: [
      {
        problem: 'Ngozi accidentally got fresh palm-oil stew on her white cotton blouse AND cut her finger leaving two small drops of blood on her collar. Give the EXACT safe sequence to save the blouse.',
        steps: [
          '1. DO NOT drop into hot water first (hot water cooks blood permanently!).',
          '2. Flush the collar blood FIRST under COLD running water from behind until clear.',
          '3. Dust the stew palm-oil spot with chalk/talcum briefly, brush off, rub neat liquid dish soap into the grease, let sit 10 mins, then wash whole blouse normally in warm soapy water!',
          '4. Inspect completely stain-free BEFORE ever touching an iron!',
        ],
        answer: 'Treat blood cold first -> pre-treat palm oil with liquid detergent -> wash warm -> confirm clean before ironing.',
      },
      {
        problem: 'Why did chlorine bleach make an orange rust mark from a metal safety pin turn DARKER and stubborn instead of disappearing?',
        steps: [
          '1. Oxidizing chlorine bleach reacts with metallic iron stains to oxidize iron compounds even more stubbornly into cloth!',
          '2. Rust needs a mild reducing acid (fresh lemon juice + salt) followed by thorough rinsing.',
        ],
        answer: 'Oxidizing bleach sets rust marks deeper; acid reduction (lemon juice + salt) safely dissolves ferric oxide.',
      },
    ],
    keyPoints: [
      'Always test stain removers on a hidden seam, pad underneath with clean cloth, and dab from outside edge inward.',
      'NEVER apply hot water or a hot iron to protein stains (blood, milk, egg) or unverified stains.',
      'Treat palm oil/grease with talcum absorption + concentrated liquid dish detergent; treat ink with methylated spirit.',
      'Use lemon juice + salt on metal rust—NEVER chlorine bleach on rust!',
      'Keep clotheslines wiped clean, store pegs dry, and empty/cool steam irons properly.',
    ],
    topicSummary:
      'Understanding stain chemistry and caring systematically for washers, lines, and irons protects household wardrobes against permanent stains, scorch burns, and equipment decay.',
    practiceQuestions: [
      { question: 'Why must fresh blood or egg stains ALWAYS be treated with COLD water rather than hot water?', answer: 'Hot water coagulates ("cooks") animal proteins permanently inside textile fibres.', explanation: 'Heat locks protein stains.' },
      { question: 'Describe the safe 3-step method to lift fresh palm-oil soup off cotton.', answer: 'Blot/absorb excess with talcum or paper, rub neat liquid dish detergent into the spot for 10 mins, then wash in warm soapy water.', explanation: 'Surfactant cuts lipid oil.' },
      { question: 'Why should you place folded white kitchen paper *underneath* an ink stain before dabbing methylated spirit?', answer: 'So dissolved ink drains cleanly downward into the waste pad instead of transferring across the other layer of cloth.', explanation: 'Prevents bleed-through.' },
      { question: 'How do you safely lift solid candle wax off a tablecloth?', answer: 'Harden wax with an ice cube, scrape off excess gently, then sandwich remaining wax between brown paper/blotting sheets and press lightly with a warm iron.', explanation: 'Paper wicks melted wax upward.' },
      { question: 'State two essential care practices for extending the life of a steam iron.', answer: 'Use distilled/clean water (empty tank after use to avoid scale) and wipe soleplates gently after cooling without scratching metal.', explanation: 'Protects steam vents & glide.' },
      { question: 'Why should unknown stains ALWAYS be checked thoroughly before ironing?', answer: 'Iron heat permanently sets invisible sugar, grease, or protein traces into baked yellow-brown marks.', explanation: 'Inspect dry prior to pressing.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'Second Term',
    order: 14,
    title: 'Household Pests & Vector Control',
    summary: 'Biology, Health Hazards & Integrated Control of Key Nigerian Household Pests (Mosquitoes, Cockroaches, Houseflies, Rats/Mice, Bedbugs, Termites & Food Weevils) Safely.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Think spraying toxic insecticide cans wildly into bedroom air solves cockroaches or mosquitoes for good? Watch them bounce right back next Monday—because **spraying bugs without starving their food, water, and hiding cracks cures ONLY symptoms, never the root!** **Integrated Pest Management (IPM)** unites clean sanitation, window screening, sealed food jars, and targeted safe control to protect families cleanly from malaria, typhoid, Lassa fever, and property ruin.',
    definitions: [
      { term: 'Household Pests & Vectors', meaning: 'Insects, rodents, or mites that contaminate stored food, chew structures/clothes, bite skin, or transmit deadly pathogens (vectors).' },
      { term: 'Vector Transmission', meaning: 'Transfer of disease germs via living carriers—e.g., female *Anopheles* mosquito carrying Malaria parasites, or housefly legs depositing Cholera/Typhoid onto open food!' },
      { term: 'Integrated Pest Management (IPM)', meaning: 'Safe, multi-layered pest control combining 1. Prevention (screening & sealing), 2. Sanitation (denying food/water), 3. Mechanical Traps, and 4. Careful Chemical Action as last resort.' },
      { term: 'Stagnant Breeding Sites', meaning: 'Standing rainwater in old tyres, clogged roof gutters, discarded tins, and uncovered flowerpots where mosquito larvae hatch rapidly.' },
      { term: 'Rodent-Proofing (Lassa Prevention)', meaning: 'Sealing floor holes, trimming wall weeds, and keeping dried garri/rice inside tight lidded metal/glass jars so wild multi-mammate rats never urinate near human food!' },
    ],
    formulas: [
      { label: 'Pest Survival Triangle (Break ANY Leg to Stop Them!)', expression: 'FOOD (Open Crumbs/Spills)  +  WATER (Leaking Pipes/Puddles)  +  HARBOURAGE (Cracks/Clutter)', notes: 'Depriving pests of food, dampness, and dark cardboard piles collapses infestations naturally!' },
      { label: 'High-Priority Nigerian Disease-Vector Links', expression: 'Female Anopheles -> Malaria  |  Aedes -> Yellow Fever/Dengue  |  Housefly -> Cholera/Typhoid  |  Mastomys Rat -> Lassa Fever!', notes: 'Protecting food and nets literally saves thousands of lives nationwide!' },
    ],
    sections: [
      {
        heading: 'Profiling Nigeria’s Major Household Pests & Disease Risks',
        paragraphs: [
          'Know your home’s stealthy invaders by habit: **Mosquitoes** breed silently in thimble-sized rainwater pockets—female *Anopheles* transmit devastating **Malaria**, while *Aedes* spreads **Yellow Fever**. **Houseflies** feed on sewage/refuse before vomiting digestive enzymes straight onto uncovered suya or rice, spreading **Typhoid, Dysentery, and Cholera**! **Cockroaches** lurk inside dark damp sink drains and cardboard boxes by day, tracking germs across cutlery by night.',
          '**Rats & Mice** gnaw electrical insulation (sparking house fires!) and spread **Lassa Fever** through urine/droppings on open grains like garri or beans. Meanwhile, **Bedbugs** hide in warm mattress seams feeding painfully on blood at night, **Silverfish** devour damp book bindings/linen, and **Subterranean Termites** hollow out wooden roof trusses invisibly from moist soil!',
        ],
      },
      {
        heading: 'Safe Integrated Pest Control Without Poisoning Your Family',
        paragraphs: [
          'Apply the **4-Tier IPM Defence**: First **Exclude**—install intact fine **mosquito netting** on all windows, fix door-bottom weather strips, seal wall cracks with putty/cement, and sleep inside **LLINs (Long-Lasting Insecticidal Nets)**! Second **Sanitize**—wipe dining crumbs nightly, cover dustbins tightly, store rice/garri/beans cleanly inside rigid screw-top jars (never thin plastic bags chewed through in 30 seconds!), clear stagnant puddles, and discard damp stacked cardboard cartons (cockroach paradise!).',
          'Third **Use Physical Traps & Natural Heat**—snap traps for rodents, boiling-water/steam treatment for bedbug seams, sun-drying dry beans with dried pepper/cloves against weevils. Fourth, ONLY when needed, apply targeted **low-toxicity baits/sprays** strictly AWAY from plates, infants, and pets—opening windows cleanly after spraying!',
        ],
      },
    ],
    typesList: [
      { name: 'Disease Vectors (Mosquitoes, Flies, Rats)', description: 'Directly carry deadly parasites, bacteria, and haemorrhagic viruses.', example: 'Mosquito nets + drainage clearing + rat-proof grain bins.' },
      { name: 'Structural & Wardrobe Destroyers', description: 'Termites chewing roof timber; clothes moths & silverfish eating fabrics/books.', example: 'Dry airy closets, cedar/camphor balls (safely caged), termite soil barriers.' },
      { name: 'Comfort & Stored-Food Pests', description: 'Bedbugs, ants, and bean/rice weevils lowering sleep comfort and food quality.', example: 'Airtight metal/glass silos and regular mattress seam vacuum/steam.' },
    ],
    characteristics: [
      'Nearly all household pests thrive strictly in darkness, moisture, warmth, and exposed food waste.',
      'Chemical sprays alone fail long-term when puddles, cracked walls, and open bins remain active.',
      'Rodents flatten cleanly through tiny holes sized smaller than a bottle cap—requiring wire-mesh seals.',
      'Early detection (tiny faecal specks, mud termite tubes, musty bedbug odour) stops minor issues becoming full outbreaks.',
    ],
    advantages: [
      'IPM cuts deadly vector-borne clinic bills (malaria, typhoid, Lassa fever) dramatically.',
      'Minimizes toxic chemical pesticide exposure for toddlers, asthmatics, and pregnant mothers.',
      'Protects wooden roof trusses, wiring insulation, and stored food stocks from silent financial loss.',
    ],
    disadvantages: [
      'Reckless spraying of banned farm pesticides ("Sniper"/organophosphates) on stored beans or inside bedrooms kills human beings!',
      'Using uncovered scatter rat poison risks accidental toddler or domestic pet poisoning.',
      'Poor community coordination allows clogged street gutters next door to keep breeding mosquitoes despite spotless indoor sinks.',
    ],
    table: {
      title: 'Nigerian Household Pests, Hazards & Safe IPM Control Matrix',
      headers: ['Pest / Vector', 'Primary Threat / Disease', 'Harbourage / Breeding Spot', 'Safest Effective IPM Solution'],
      rows: [
        ['Mosquitoes', 'Malaria, Yellow Fever', 'Stagnant puddles, choked gutters, old tyres', 'Window nets, LLIN bed nets, clear standing water weekly'],
        ['Houseflies', 'Typhoid, Cholera, Diarrhoea', 'Open refuse heaps, uncovered food/faeces', 'Covered pedal bins, food mesh domes, clean toilets'],
        ['Cockroaches', 'Asthma triggers, germs on utensils', 'Cardboard piles, sink cracks, greasy stoves', 'De-clutter cardboard, seal cracks, targeted gel baits'],
        ['Rats & Mice', 'Lassa Fever, gnawed cables/fires', 'Floor gaps, roof voids, open grain sacks', 'Seal holes with mesh/cement, airtight rigid food tins'],
        ['Bedbugs', 'Painful bites, sleeplessness', 'Mattress piping, wooden bed joints, wall cracks', 'High-heat steam/hot wash sheets, expose bed to hot sun'],
        ['Termites', 'Collapsed wooden roofs & wardrobes', 'Damp soil contact, dark leaky timber', 'Fix roof leaks, soil barrier treatment, metal legs'],
      ],
    },
    diagram: {
      title: 'Four-Tier Integrated Pest Management Pyramid',
      ascii:
        '            /\\       Tier 4: Targeted Baits / Safe Sprays (Last Resort)\n' +
        '           /──\\      Tier 3: Mechanical Traps, Steam Heat, Nets\n' +
        '          /────\\     Tier 2: Rigid Jars, Clean Crumbs, Drain Water\n' +
        '         /──────\\    Tier 1: Screen Windows & Seal Cracks (Foundation!)',
      description: 'Never jump straight to Tier 4 chemicals without locking Tiers 1–3 cleanly first!',
    },
    workedExamples: [
      {
        problem: 'Buhari’s family keeps spraying insecticide fumes every night, yet cockroaches still swarm their kitchen cupboard every morning and rats nibble stored garri sacks. Identify why chemicals failed and design an IPM upgrade.',
        steps: [
          '1. Why sprays failed: Heavy damp cardboard boxes stacked beside the stove offer protected breeding nests, while unsealed sacks of garri feed rats effortlessly nightly.',
          '2. IPM Upgrade: (a) Trash damp cardboard boxes cleanly and seal sink/wall cracks; (b) Transfer ALL garri, beans, and rice into rigid lidded plastic/metal drums; (c) Sweep crumbs nightly & dry sinks; (d) Place sealed cockroach gel spots in dark hinges rather than saturating air.',
        ],
        answer: 'Starve pests via rigid airtight food storage, remove cardboard nesting clutter, seal structural gaps, and swap aerosol misting for targeted sanitation.',
      },
      {
        problem: 'Why is mixing raw agricultural insecticide powders into stored beans or cowpeas strictly dangerous and illegal?',
        steps: [
          '1. Field organophosphate pesticides bind onto porous bean coats and cause severe acute organ failure or neurological poisoning even after cooking!',
          '2. Safe non-toxic bean preservation relies on triple-layer airtight PICS bags (suffocating weevils cleanly without oxygen!), clean sun-drying, or food-grade sealed glass jars.',
        ],
        answer: 'Agricultural poisons contaminate human food lethally; airtight oxygen-free PICS bags kill weevils cleanly with zero poison.',
      },
    ],
    keyPoints: [
      'Pests need Food, Water, and Shelter—breaking any pillar stops infestations sustainably.',
      'Key health vectors include Mosquitoes (Malaria), Houseflies (Cholera/Typhoid), and Rats (Lassa fever).',
      'Integrated Pest Management (IPM) prioritizes screening, crack sealing, sanitation, airtight rigid storage, and nets BEFORE sprays.',
      'NEVER use agricultural/unapproved toxic chemicals on stored grains or near infant sleeping quarters.',
      'Empty stagnant standing water around compounds weekly to interrupt mosquito larval breeding cycles.',
    ],
    topicSummary:
      'Understanding pest life cycles and applying 4-tier Integrated Pest Management shields households sustainably against deadly infectious diseases and expensive structural damage.',
    practiceQuestions: [
      { question: 'What does IPM stand for, and why is it superior to routine aerosol spraying?', answer: 'Integrated Pest Management; it permanently blocks pests through screening, sanitation, and traps rather than temporarily poisoning indoor air.', explanation: 'Sustainable & child-safe.' },
      { question: 'Link three common Nigerian pests to the specific diseases they spread.', answer: 'Female Anopheles mosquito -> Malaria; Housefly -> Cholera/Typhoid; Mastomys rat -> Lassa Fever.', explanation: 'Vector awareness saves lives.' },
      { question: 'State two ways to protect dry garri and rice safely from rat contamination.', answer: 'Store inside rigid thick-lidded metal or glass/hard-plastic drums off the floor, and seal wall/floor entry holes with wire mesh.', explanation: 'Prevents Lassa contamination.' },
      { question: 'Why should stagnant water in old tyres or blocked roof gutters be cleared weekly?', answer: 'Mosquito eggs hatch through water larvae into biting adults within roughly 7 days—weekly draining breaks their life cycle.', explanation: 'Interrupts breeding.' },
      { question: 'Suggest one safe non-spray intervention for bedbugs hiding inside wooden bed frames.', answer: 'Dismantle & sun-bake wooden joints outdoors, wash all sheets in hot >60°C water, and steam-treat seams thoroughly.', explanation: 'High heat kills eggs safely.' },
      { question: 'Why do cardboard cartons encourage cockroach infestations behind kitchen stoves?', answer: 'Cardboard glue feeds roaches while layered corrugated flutes offer warm, dark hiding nests.', explanation: 'Swap cartons for wipeable plastic/metal bins.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'Second Term',
    order: 15,
    title: 'Home Lighting, Water & Ventilation',
    summary: 'Natural vs Artificial Lighting (Task, Ambient, Accent) & Eye Strain Control; Safe Household Water Sources, Purification & Storage; Cross-Ventilation & Indoor Air Quality.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Good lighting, crisp fresh breezes, and clean drinking water are the invisible lifelines keeping every household healthy! Without **Cross-Ventilation**, cooking fumes linger indoors irritating lungs; without balanced **Task Lighting**, students strain their eyes over blurred textbooks; and without safe **Water Purification**, microscopic waterborne germs turn clear well water into silent typhoid traps.',
    definitions: [
      { term: 'Ambient vs Task vs Accent Lighting', meaning: 'Ambient = soft overall room glow (ceiling fixture); Task = bright focused beam over desks/chopping boards; Accent = small highlight on wall art or hallways.' },
      { term: 'Glare Control', meaning: 'Shading bare blinding lightbulbs cleanly and placing desk lamps slightly behind/sideways of your writing hand so shadows and harsh screen reflections vanish.' },
      { term: 'Cross-Ventilation', meaning: 'Arranging operable windows on OPPOSITE or adjacent walls so cool outdoor air pushes warm stale air out continuously without needing high electric bills!' },
      { term: 'Potable Water', meaning: 'Clean, sparkling water free from pathogens, toxic chemicals, and unpleasant odour/taste—100% safe for drinking and cooking.' },
      { term: 'Stack Effect (Thermal Chimney)', meaning: 'Natural air physics where heated stale indoor air rises and exits out high louver vents while cooler fresh breeze enters gently below.' },
    ],
    formulas: [
      { label: 'Three Household Purification Guardrails', expression: 'Sedimentation/Filtration (Remove Mud)  +  Boiling Rolling 1–3 Mins (Kill All Microbes!)  +  Safe Covered Pour-Tap Storage', notes: 'Wait: NEVER dip dirty hand cups straight into clean stored drinking pots—use a tap dispenser or clean long ladle!' },
      { label: 'LED Energy-Saving Swap Fact', expression: 'Modern Cool LED Bulb (9 W)  ≈  Brightness of Old Hot Incandescent (60 W) — Cuts Lighting Heat & Cost by 85%!', notes: 'LEDs keep Nigerian tropical bedrooms cooler while running vastly longer on solar/inverters!' },
    ],
    sections: [
      {
        heading: 'Lighting Design: Combining Natural Sunlight with Safe LEDs',
        paragraphs: [
          'Harvest **Natural Daylight** first: north/east windows and clean pale interior walls bounce gentle daylight deep inside rooms free of charge! After dusk, avoid relying solely on ONE blazing bare overhead bulb (creates harsh shadows and squinting fatigue!). Pair gentle **Ambient LED ceiling light** with angled **Task Lamps** positioned on the LEFT side for right-handed writers (or RIGHT side for left-handed writers) so your writing hand never casts shadows across your exam notes!',
          'Always switch outdated yellow filament bulbs to cool-running **LED bulbs**: they slash electricity/generator fuel costs over 80%, eliminate extra radiant room heat, and deliver crisp brightness across kitchen knives and study tables.',
        ],
      },
      {
        heading: 'Water Purity & Indoor Ventilation for Disease Prevention',
        paragraphs: [
          'Nigeria’s homes draw water from boreholes, treated municipal taps, rainwater harvesting, or wells—yet **water clear to the naked eye can still harbour invisible cholera or typhoid bacteria!** If supply safety is ever uncertain, first settle & filter visible grit through clean sand/ceramic filters, then bring to a **rolling boil for 1–3 minutes** (and aerate gently by pouring between clean jugs if flat tasting), or treat strictly per safe dosage with **WaterGuard chlorine drops**. Store potable water exclusively inside scrubbed, tightly covered food-grade containers equipped with a clean tap!',
          'Equally vital is **Ventilation**: stagnant damp air breeds mould spores, concentrates toxic generator carbon monoxide (**CO**—NEVER run generators inside garages, hallways, or right beneath bedroom windows!!), and traps kitchen smoke. Open opposite windows daily for natural **Cross-Ventilation**, use clean **extractors/hoods** over gas stoves, and keep damp bathroom fans/windows unobstructed.',
        ],
      },
    ],
    typesList: [
      { name: 'Natural & Artificial Lighting', description: 'Sunlit windows paired with layered Ambient + Task LED fixtures.', example: 'Warm-white 4000K study lamp mounted beside left shoulder.' },
      { name: 'Water Purification Methods', description: 'Filtration (solids), Boiling (microbes), Chlorination / UV (disinfection).', example: 'Ceramic candle filter + rolling boil for infant drinking water.' },
      { name: 'Natural & Mechanical Ventilation', description: 'Cross-breeze windows, high ceiling louvers, and mechanical ceiling fans / kitchen hoods.', example: 'High-open louvers exhausting hot kitchen steam smoothly.' },
    ],
    characteristics: [
      'Effective lighting matches brightness cleanly to task precision (brightest over stoves & study desks).',
      'Safe water storage prevents hand re-contamination via narrow necks or clean dispensing taps.',
      'Cross-ventilation demands TWO openings (inlet + outlet)—one tiny window dead-ends air movement!',
      'Keeping generator exhaust strictly outside downwind avoids lethal invisible carbon monoxide poisoning.',
    ],
    advantages: [
      'Proper lighting prevents chronic headaches, eye strain, and kitchen knife accidents.',
      'Clean boiling/filtration + tap storage prevents expensive waterborne hospitalizations.',
      'Natural cross-ventilation dries damp walls, stops black mould, and lowers cooling fan/AC electricity bills.',
    ],
    disadvantages: [
      'Dipping hands/cups into wide-mouth drinking buckets silently re-contaminates purified boiled water!',
      'Keeping all windows permanently bolted shut against dust turns rooms stale, humid, and bacteria-rich.',
      'Placing study desks facing bare blinding windows causes severe screen/paper glare.',
    ],
    table: {
      title: 'Lighting, Water & Ventilation Standards Guide',
      headers: ['System', 'Best Practice Standard', 'Hazard if Neglected'],
      rows: [
        ['Study Lighting', 'Ambient + glare-free left/right task LED lamp', 'Squinting, headaches, hand-shadow blur'],
        ['Kitchen Lighting', 'Bright overhead + shadow-free counter light', 'Knife slips, burnt/undercooked food checks'],
        ['Water Purification', 'Filter sediment + rolling boil 1–3 mins / WaterGuard', 'Typhoid, cholera, diarrhoea outbreaks'],
        ['Water Storage', 'Scrubbed covered food-grade tank with spigot tap', 'Mosquito larvae + cup-dip recontamination'],
        ['Cross-Ventilation', 'Opposite mesh-screened windows + high exhaust vents', 'Mould growth, asthma, stuffy sleepless nights'],
        ['Fuel Exhaust', 'Generators outdoors ≥ 6 m downwind of open windows!', 'Lethal silent Carbon Monoxide (CO) asphyxiation'],
      ],
    },
    diagram: {
      title: 'Natural Cross-Ventilation & Stack Cooling Physics',
      ascii:
        '   COOL INLET ─▶ [ Low Screened Window ] ──▶ Room Breeze\n' +
        '                                               │ (Heats & Rises)\n' +
        '                                               ▼\n' +
        '   WARM EXIT  ◀─ [ Opposite / High Louver ] ◀──┘',
      description: 'Low intake + opposite/high outlet pulls hot indoor fumes cleanly outdoors passively.',
    },
    workedExamples: [
      {
        problem: 'Left-handed Musa keeps complaining that his desk lamp casts a dark ink shadow right across his notebook whenever he writes. How should he reposition his lamp cleanly?',
        steps: [
          '1. For right-handed writers, place the lamp on the LEFT so the hand draws away from light; for LEFT-handed Musa, placing it on the left puts his own hand directly between bulb and paper!',
          '2. Move Musa’s desk lamp cleanly onto his RIGHT side (opposite writing hand) with a shade shielding bare bulb glare.',
        ],
        answer: 'Place the shaded task lamp on the RIGHT side for a left-handed student so the writing hand casts zero shadow over text.',
      },
      {
        problem: 'A family boiled borehole water thoroughly for 3 minutes, let it cool in an open bucket on the kitchen floor, and used a shared communal tin cup dipped straight inside all afternoon. Identify the hygiene flaw.',
        steps: [
          '1. Boiling killed initial germs cleanly, BUT leaving the bucket uncovered welcomes settling dust and flies.',
          '2. Dipping unwashed fingers holding a communal cup directly into the cooled water transfers microbes instantaneously back into the entire supply!',
        ],
        answer: 'Uncovered storage + hand-dipped cups recontaminate boiled water; transfer cleanly into a lidded tap dispenser.',
      },
    ],
    keyPoints: [
      'Layer Ambient room light with properly angled Task lamps and glare-free shades to protect eyesight.',
      'Upgrade hot incandescent bulbs to energy-saving LEDs to save money and reduce indoor room heat.',
      'Purify doubtful water via settling/filtration + boiling (or approved chlorination) and dispense via lidded tap jars.',
      'Design Cross-Ventilation across opposite screened windows to exhaust moisture, dust, and cooking fumes naturally.',
      'NEVER run charcoal braziers or petrol generators indoors or right beneath open windows (deadly Carbon Monoxide risk!).',
    ],
    topicSummary:
      'Harmonizing shadow-free lighting, uncontaminated potable water storage, and natural cross-ventilation creates healthy, energy-efficient homes free from avoidable eye strain and airborne or waterborne illness.',
    practiceQuestions: [
      { question: 'Distinguish between Ambient Lighting and Task Lighting with one room example.', answer: 'Ambient lighting fills an entire room evenly (ceiling fixture); Task lighting focuses strong glare-free light onto precision zones (study lamp or kitchen counter).', explanation: 'Layered lighting prevents strain.' },
      { question: 'Why is natural cross-ventilation impossible inside a room with only one small window on one wall?', answer: 'Air needs BOTH an intake inlet and an opposite/high exhaust outlet so breezes circulate smoothly rather than stagnating.', explanation: 'Two-opening airflow rule.' },
      { question: 'Outline the safe 3-step purification and storage routine for muddy borehole water.', answer: '1. Settle/filter out dirt; 2. Boil vigorously for 1–3 mins (or dose approved purifier); 3. Store in a clean covered container equipped with a tap.', explanation: 'Blocks recontamination.' },
      { question: 'Why must petrol generators NEVER run inside indoor corridors or enclosed garages during rain?', answer: 'Exhaust releases invisible, odourless Carbon Monoxide (CO) gas that silently causes fatal asphyxiation.', explanation: 'Deadly household hazard.' },
      { question: 'Which side should a desk lamp sit for a right-handed student, and why?', answer: 'On the LEFT side—so the right writing hand casts no shadow over words being written.', explanation: 'Reverse cleanly for left-handers.' },
      { question: 'Give two benefits of switching household bulbs from old tungsten filaments to modern LEDs.', answer: 'Uses roughly 80–85% less electrical power (cheaper bills/longer solar runtime) and radiates far less heat into tropical rooms.', explanation: 'Efficient cool light.' },
    ],
  },
  {
    id: 'sss-home-mgmt-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-home-mgmt',
    term: 'Second Term',
    order: 16,
    title: 'Electrical & Gas Safety at Home',
    summary: 'Safe Operation of Irons, Kettles, Blenders & Extension Cords; Preventing Overloads, Water-Shock Hazards & LPG Gas Cylinder Leaks; Emergency Fire-Class Action (Never Pour Water on Oil/Live Fires!).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Modern blenders, microwave ovens, electric irons, and LPG cooking gas cylinders transform tiring kitchen labour into effortless minutes—yet **one frayed cord**, **one wet hand**, or **one unsmelled gas leak near a light switch** can trigger catastrophic fire or electrocution! Safety isn’t luck; it’s knowing the invisible physics protecting every plug, fuse, and gas regulator.',
    definitions: [
      { term: 'Circuit Overload', meaning: 'Plugging too many high-wattage heaters (iron + kettle + toaster) into ONE cheap multi-socket strip until wires overheat and melt insulation into fire!' },
      { term: 'Earthing / Grounding & Fuses', meaning: 'Built-in protective pathways: a Fuse/Circuit Breaker cuts excessive surge power instantaneously, while the top 3rd Earth Pin channels stray casing metal current harmlessly into ground!' },
      { term: 'LPG Gas Leak Protocol', meaning: 'Emergency steps upon smelling garlic/rotten-egg mercaptan gas odour: ZERO sparks (don’t flip light switches or strike matches!), shut cylinder valve, fling ALL doors/windows wide, evacuate outside!' },
      { term: 'Cooking Oil Fire Rule', meaning: 'CRITICAL RULE: NEVER pour water onto burning pot oil! Water flashes instantly into steam exploding blazing oil across the ceiling—smother gently with a metal pot lid or fire blanket instead!' },
      { term: 'Appliance Rating Plate', meaning: 'Manufacturer metal/printed label showing safe Voltage (220–240 V in Nigeria) and Wattage power draw so households never overload cords.' },
    ],
    formulas: [
      { label: 'Water + Live Electricity Hazard Law', expression: 'Wet Hands / Standing Water  +  Live Socket / Damaged Iron Cord  =  SEVERE ELECTROCUTION!', notes: 'Always dry hands cleanly AND wear dry rubber/insulated slippers when operating irons or refrigerators!' },
      { label: 'Fire Triangle Extinguishment Rule', expression: 'Fire Needs:  HEAT + FUEL + OXYGEN   ───▶   Smother Oxygen (Metal Lid!) + Turn Off Gas Valve = Fire Dies!', notes: 'Wait: Water cools wood/paper Class A fires ONLY—NEVER electric fires or cooking grease fires!' },
    ],
    sections: [
      {
        heading: 'Electrical Cord Discipline, Plugs & High-Wattage Appliances',
        paragraphs: [
          'Every heating appliance—**electric irons, kettles, ring-boilers, pressing plates, microwaves**—draws massive current (1,000–2,200 Watts!). Plug heavy heaters directly into dedicated wall sockets fitted with **3-pin earthed plugs**, NEVER daisy-chained cheap plastic extension strips! Pull plugs firmly by the **solid plastic plug body**, NEVER yank cords by their wires (yanking pulls internal copper loose into sparks!).',
          'Inspect flexible braided cables monthly for cracked rubber, loose flickering plugs, or hot plastic smells—unplug faulty irons immediately for qualified repair! Teach small children early: **keep metal forks/hairpins OUT of sockets** (fit safety socket covers in toddler homes), and never drape damp towels over space heaters or live irons.',
        ],
      },
      {
        heading: 'LPG Gas Cylinder Safety & Fire Emergency Reflexes',
        paragraphs: [
          'Liquefied Petroleum Gas (LPG) is heavier than normal air—leaking silently downward across kitchen floors! Place your gas cylinder **upright outdoors in a ventilated cage or beside a lower wall vent** (never sealed inside dark airtight kitchen cupboards!), check orange gas hoses regularly for brittle cracks using **soapy bubble water** (NEVER a lit match—bubbles expand if leaking!), and switch **both burner AND cylinder regulator OFF** every night!',
          'Memorize TWO life-saving fire reflexes cleanly: **1. If you smell gas:** DO NOT switch ON/OFF ANY electrical light or fridge (tiny internal switch sparks ignite trapped gas instantly!)—hold breath, shut valve, throw open all windows/doors, exit outside! **2. If frying oil catches flame:** DO NOT throw water or run with the burning pan! Slide a tight flat **metal lid** gently across the rim to starve oxygen, cut burner/gas valve, and let cool untouched!',
        ],
      },
    ],
    typesList: [
      { name: 'Class A Fires (Wood, Paper, Cloth)', description: 'Solid combustibles safely cooled using clean water or Class A/ABC extinguishers.', example: 'Curtain edge or paper bin catching small spark.' },
      { name: 'Class B / F Fires (Cooking Oil & Petrol)', description: 'Flammable liquids/grease—NEVER use water! Smother oxygen with lid/blanket/dry powder.', example: 'Overheated groundnut oil erupting inside frying pan.' },
      { name: 'Electrical Fires (Live Appliances)', description: 'Cut main breaker/unplug FIRST if safe, then use CO2 or Dry Powder extinguisher—NEVER water!', example: 'Smoking stabilizer or overloaded wall strip.' },
    ],
    characteristics: [
      'Safety begins BEFORE buying—choose genuine certified 3-pin plugs and heavy-gauge copper extension cords.',
      'LPG gas settles low near floors because it is denser than room air.',
      'Mercaptan additive gives odourless natural/LPG gas its distinct rotten-egg warning smell.',
      'Every kitchen benefits hugely from keeping baking soda, a tight metal pot lid, and a small ABC dry-powder extinguisher within easy reach.',
    ],
    advantages: [
      'Routine hose soapy-checks and earthing prevent catastrophic home fires and fatal shocks.',
      'Dedicated wall sockets preserve costly appliances from low-voltage burnout and cord fires.',
      'Prepared families handle small pan flare-ups calmly in 5 seconds with zero injury.',
    ],
    disadvantages: [
      'Panicked pouring of water onto burning oil transforms minor stove flare-ups into ceiling-high explosions!',
      'Using cheap counterfeit two-pin plugs without earth wires turns metal refrigerator frames dangerously live.',
      'Failing to replace stiff cracked orange gas hoses leaks invisible vapour right near pilot burners.',
    ],
    table: {
      title: 'Home Appliance & Emergency Safety Protocol Chart',
      headers: ['Hazard / Appliance', 'Safe Prevention Habit', 'Immediate Wrong Action to AVOID!'],
      rows: [
        ['Electric Iron / Kettle', 'Plug straight into wall socket; dry hands; stand iron upright', 'Leaving heated iron flat on clothes or yanking cord'],
        ['Extension Strips', 'Check Wattage sum; keep dry off kitchen floors', 'Chaining Iron + Kettle + Freezer onto one cheap strip'],
        ['LPG Gas Cylinder', 'Upright ventilated spot; test hose with soapy water', 'Checking leaks with lit match/candle!'],
        ['Gas Leak Smelled', 'Open ALL doors/windows wide; shut regulator; step out', 'Flipping electrical wall switches ON or OFF!'],
        ['Hot Pan Oil Fire', 'Turn burner OFF; slide tight metal lid sideways to smother', 'Pouring water or tossing burning pan across room!'],
        ['Live Electric Shock', 'Switch OFF main circuit breaker FIRST; push free via dry wood', 'Grabbing shocked victim with bare wet hands!'],
      ],
    },
    diagram: {
      title: 'Why Water + Burning Oil = Explosion (Wait & Smother!)',
      ascii:
        '   BURNING OIL (>300°C) + COLD WATER ─▶ Instant Steam Flash ─▶ FIREBALL!\n\n' +
        '   SAFE FIX:  [ Slide Flat Metal Lid Across Rim ] ─▶ Cuts O₂ ─▶ OFF!',
      description: 'Never pour water onto hot grease or live electrical fires; starve oxygen calmly instead.',
    },
    workedExamples: [
      {
        problem: 'Returning home at 8 P.M., Tunde opens the front door into a dark kitchen and smells a strong garlicky gas odour. Why should his VERY FIRST impulse NOT be reaching for the kitchen light switch?',
        steps: [
          '1. Flicking any wall switch (on OR off) creates a microscopic tiny electric spark inside the switch plate!',
          '2. Inside a room pooled with leaked LPG gas, that tiny spark instantly ignites a violent gas explosion!',
          '3. Correct action: Leave switches untouched, open doors/windows wide quietly, turn gas valve off, exit outdoors safely.',
        ],
        answer: 'Internal wall-switch sparks ignite explosive pooled gas; keep ALL switches untouched, ventilate wide, cut valve, and step outdoors.',
      },
      {
        problem: 'List the exact emergency order if a family member touches a faulty metal fridge casing and remains stuck gripping it via electric shock.',
        steps: [
          '1. NEVER touch the person directly with bare hands (current flows right through you too!).',
          '2. Turn OFF the main wall distribution breaker/switch immediately (or yank plug out safely).',
          '3. Only if switch unreachable, push them clear standing on dry rubber mats using a completely DRY wooden broom handle, then call emergency medical help!',
        ],
        answer: 'Break power at main breaker first (or insulate with dry wood)—never grab victim directly—then seek prompt medical care.',
      },
    ],
    keyPoints: [
      'Never overload extension strips with high-wattage heaters (irons, kettles, microwaves); use dedicated 3-pin earthed sockets.',
      'Handle plugs and appliances strictly with dry hands and intact unfrayed insulation.',
      'Check LPG gas hoses for leaks strictly with soapy bubble water—NEVER flames—and keep cylinders upright in ventilated areas.',
      'If gas leak is smelled, NEVER touch electrical switches—open windows/doors wide, shut regulator, and evacuate outside.',
      'NEVER throw water on burning cooking oil or live electrical fires; smother pan flames cleanly with a tight metal lid!',
    ],
    topicSummary:
      'Disciplined cord/wattage habits, ventilated LPG maintenance, and trained fire/shock reflexes shield households completely from preventable electrical burns, gas blasts, and scalds.',
    practiceQuestions: [
      { question: 'Why is pouring water onto a blazing pot of frying oil extremely dangerous?', answer: 'Water sinks beneath hotter burning oil and flashes instantaneously into expanding steam, blasting flaming grease outward.', explanation: 'Smother with tight metal lid instead.' },
      { question: 'State the safe, zero-spark test for checking if an LPG cooking gas hose is leaking.', answer: 'Brush thick soapy water cleanly onto joints and hose—expanding soap bubbles pinpoint leaks visibly without fire.', explanation: 'Bubble leak check.' },
      { question: 'What exact action must NEVER be taken inside a dark kitchen smelling strongly of leaked gas?', answer: 'Turning light switches or appliances ON/OFF or lighting flames—internal switch sparks ignite explosive gas.', explanation: 'Ventilate & exit immediately.' },
      { question: 'Explain the safety job of (a) the Earth Pin and (b) the Fuse inside a 3-pin electrical plug.', answer: '(a) Earth pin drains dangerous stray metal-casing fault current harmlessly into ground; (b) Fuse melts to break excessive overload current before cords catch fire.', explanation: 'Twin shock/fire shields.' },
      { question: 'Why should an electric iron ALWAYS be unplugged by holding the solid plug head rather than pulling the cable?', answer: 'Yanking the flexible cord loosens internal copper clamps, causing loose live strands, overheating, and shock risks.', explanation: 'Protects cord anchor.' },
      { question: 'How should you safely free someone experiencing active electrocution from a faulty metal appliance?', answer: 'Cut power at the main breaker/socket switch first—never touch them bare-handed; use dry non-conductive wood/rubber only if needed.', explanation: 'Protects rescuer life too.' },
    ],
  },
];
