import type { ExtraSubjectTopic } from '../../types';

export const GEO_SSS_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'geo-2',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'Second Term',
    order: 9,
    title: 'Earth Structure, Rocks, Weathering and Drainage',
    summary:
      'Consolidating internal geology, igneous/sedimentary rock cycles, weathering products, plus river Drainage Patterns (Dendritic, Trellis, Radial, Centripetal) and Watersheds.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Underlying rock layers, tectonic tilting, and tropical weathering together dictate exactly how rainwater collects into streams and rivers across Nigeria’s landscape. Whether streams branch randomly like tree twigs across uniform Jos granite (Dendritic) or spill symmetrically off volcanic domes like spokes on a wheel (Radial), Drainage Patterns let geographers deduce hidden underground geology from map sheets alone.',
    definitions: [
      { term: 'Drainage Basin (Catchment)', meaning: 'Entire land area drained by a main river and all its tributaries, bounded by an elevated rim called a Watershed.' },
      { term: 'Watershed (Water Divide)', meaning: 'Highland crest separating two adjacent river basins so rain falling on opposite slopes flows to completely different rivers.' },
      { term: 'Dendritic Drainage', meaning: 'Tree-branching tributary pattern meeting main streams at acute angles across homogeneous flat rock of uniform resistance.' },
      { term: 'Trellis (Rectangular) Drainage', meaning: 'Right-angled grid pattern where tributaries follow soft rock valleys parallel to alternating hard/soft sedimentary ridges.' },
      { term: 'Radial vs Centripetal Drainage', meaning: 'Radial streams flow OUTWARD in all directions from a central volcanic dome/cone; Centripetal streams flow INWARD into a central basin/lake.' },
    ],
    formulas: [
      { label: 'Drainage Density Formula', expression: 'Drainage Density (Dd) = Total Length of All Streams (km) ÷ Basin Area (km²)', notes: 'High density occurs over impermeable clay; low density occurs over porous limestone/sand!' },
      { label: 'River Capture Mechanics', expression: 'More Energetic Pirate Stream (Headward Erosion) -> Beheads Weak Stream at Elbow of Capture -> Dry Wind Gap below', notes: 'Wait: The shrunken downstream remnant is called a Misfit Stream!' },
    ],
    sections: [
      {
        heading: 'How Geology Dictates Drainage Geometry',
        paragraphs: [
          'Rocks govern water paths cleanly! Across uniform granite or flat horizontal clay with zero structural tilt, streams choose paths of least resistance freely—linking at acute <90° V-junctions in a Dendritic network (like tree branches).',
          'By contrast, where tectonic folding tilted alternating hard Sandstone and soft Shale ridges side by side, major Consequent rivers cut narrow gaps through hard ridges while Subsequent tributaries erode soft shale strips at sharp 90° angles—creating classic Trellis Drainage.',
        ],
      },
      {
        heading: 'River Capture (Piracy) and Drainage Density Controls',
        paragraphs: [
          'When two neighbouring rivers race down opposite sides of a ridge, the steeper river with heavier rainfall erodes backward through the watershed faster (Headward Erosion). Eventually it intersects and steals the neighbouring river’s headwaters!',
          'That dramatic junction forms a sharp 90° Elbow of Capture; the abandoned dry valley just below becomes a Wind Gap, and the starved downstream river winding inside a giant valley turns into a Misfit (Beheaded) Stream.',
        ],
      },
    ],
    typesList: [
      { name: 'Dendritic Pattern', description: 'Irregular tree-like branching across uniform crystalline or horizontal strata.', example: 'Upper River Niger and River Sokoto tributaries.' },
      { name: 'Trellis Pattern', description: 'Parallel main trunks fed at right angles along soft-rock strike valleys.', example: 'Streams crossing tilted Udi–Nsukka ridges.' },
      { name: 'Radial & Centripetal', description: 'Radial radiates outward from dome peaks (e.g., Jos / Mt. Cameroon); Centripetal drains inward into Lake Chad.', example: 'Lake Chad Basin receives inward flows from Shari, Logone, and Yobe.' },
    ],
    characteristics: [
      'Impermeable shales and dense granites trigger high surface runoff and dense stream networks.',
      'Porous chalk and limestone absorb rain underground leaving sparse surface streams.',
      'Tributaries in Dendritic basins join acutely pointing downstream.',
      'Radial peaks act as multi-direction hydrological watersheds.',
    ],
    advantages: [
      'Reveals hidden geological rock structure instantly from aerial photos and maps.',
      'Identifies concentrated watershed protection forests guarding downstream city water supplies.',
      'Helps engineers select tight valley gorges (gaps) for economical hydro dams.',
    ],
    disadvantages: [
      'High-density impermeable basins flash-flood dangerously during peak cloudbursts.',
      'River capture shifts water resources across state/national borders causing basin shortages.',
      'Deforestation along steep watersheds strips topsoil rapidly into downstream dams.',
    ],
    table: {
      title: 'Drainage Pattern vs Underlying Rock Structure',
      headers: ['Drainage Pattern', 'Visual Appearance', 'Underlying Relief / Geology', 'Example'],
      rows: [
        ['Dendritic', 'Tree branches (<90° junctions)', 'Uniform gentle rocks (no tilt)', 'Most Ogun / Osun / Niger tributaries'],
        ['Trellis', 'Grid-like 90° right-angle turns', 'Alternating hard & soft tilted strata', 'Folded sedimentary ridges'],
        ['Radial', 'Wheel spokes outward', 'Conical dome or volcanic peak', 'Jos Plateau / Mount Cameroon slopes'],
        ['Centripetal', 'Spokes converging inward', 'Inland structural depression / crater', 'Lake Chad Basin'],
      ],
    },
    diagram: {
      title: 'Radial Dome vs Centripetal Basin Flow',
      ascii: '   RADIAL (Outward Peak)           CENTRIPETAL (Inward Basin)\n         \\  |  /                         \\  |  /\n      --- (PEAK) ---                  --> (LAKE) <--\n         /  |  \\                         /  |  \\',
      description: 'Elevation gradients reverse completely: high central hills disperse water outward while low structural basins collect streams inward.',
    },
    workedExamples: [
      {
        problem: 'A catchment basin covering 120 km² contains 360 km of mapped streams in total. Compute its Drainage Density and state whether the bedrock is likely impermeable clay or porous limestone.',
        steps: [
          'Drainage Density = Total Stream Length ÷ Area = 360 km ÷ 120 km² = 3.0 km/km².',
          'A density of 3.0 km/km² shows abundant surface channels rather than subterranean infiltration.',
          'Therefore, the basin is predominantly Impermeable Clay / Crystalline Granite with high surface runoff.',
        ],
        answer: 'Drainage Density = 3.0 km/km² (High density -> impermeable bedrock)',
      },
      {
        problem: 'Name and locate the four signature features observed after a Pirate River captures a neighbour’s headwaters.',
        steps: [
          '1. Elbow of Capture: Sharp sudden bend where the stolen stream turns abruptly into the Pirate River.',
          '2. Wind Gap: Dry notch carved across the ridge where the captured river used to flow.',
          '3. Misfit (Beheaded) Stream: Tiny weakened trickle flowing downstream inside an oversized valley below the Wind Gap.',
          '4. Gorge / Knickpoint: Rapidly incised notch carved by the Pirate Stream’s sudden extra discharge.',
        ],
        answer: 'Elbow of Capture, Wind Gap, Misfit Stream, and Incised Gorge',
      },
    ],
    keyPoints: [
      'A Watershed separates neighbouring drainage basins along high ground.',
      'Dendritic = uniform flat geology; Trellis = alternating hard/soft folded ridges.',
      'Radial radiates outward from volcanic peaks; Centripetal converges into Lake Chad-style basins.',
      'Drainage Density = Total Stream Length ÷ Basin Area.',
      'River Capture leaves an Elbow of Capture, dry Wind Gap, and Misfit Stream.',
    ],
    topicSummary:
      'Crustal rocks, weathering debris, and slope tilt determine drainage density and pattern geometry across catchments from highland watersheds down to enclosed lakes.',
    practiceQuestions: [
      { question: 'Define a Watershed cleanly.', answer: 'Elevated ridge or highland boundary separating two neighbouring river drainage basins', explanation: 'Directs precipitation down opposite sides into distinct river networks.' },
      { question: 'Which drainage pattern describes Lake Chad receiving rivers from Cameroon, Chad, and Northern Nigeria?', answer: 'Centripetal Drainage', explanation: 'Inward slopes guide all surrounding rivers toward the central depression.' },
      { question: 'Why is Drainage Density much lower over Limestone terrain than over Shale/Clay?', answer: 'Limestone cracks and joints let rainwater sink underground rather than flowing on the surface', explanation: 'Shale is impermeable, forcing heavy surface stream networks.' },
      { question: 'What is a Misfit Stream?', answer: 'A diminished downstream river flowing inside an oversized valley after losing its headwaters to River Capture', explanation: 'Its tiny discharge cannot match the large valley carved earlier.' },
      { question: 'Where do Dendritic drainage tributaries typically join the main trunk stream?', answer: 'At acute angles (<90°) pointing downstream', explanation: 'Uniform rock resistance allows efficient diagonal confluences.' },
      { question: 'Calculate Drainage Density if 450 km of streams drain a 150 km² basin.', answer: '3.0 km/km²', explanation: '450 ÷ 150 = 3.0 km/km².' },
    ],
  },
  {
    id: 'sss-geography-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'Second Term',
    order: 10,
    title: 'Elements of Weather and Climate',
    summary:
      'Measuring Weather Elements (Temperature, Pressure, Humidity, Wind, Rainfall) with standard instruments, Stevenson Screen design, and Lapse Rate calculations.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every morning’s forecast tells traders whether to cover yam heaps against sudden rain, airlines whether Harmattan dust limits airport visibility, and farmers when planting seasons begin. While Weather shifts hour by hour, Climate averages those patterns across 30 to 35 years—measured precisely using calibrated weather-station instruments inside a louvered white Stevenson Screen.',
    definitions: [
      { term: 'Weather vs Climate', meaning: 'Weather is the daily temporary atmospheric condition of a place; Climate is the long-term average weather pattern observed over 30–35 years.' },
      { term: 'Stevenson Screen', meaning: 'White, louvered wooden box mounted 1.2 m above grass housing thermometers safely away from direct sunshine and ground heat.' },
      { term: 'Relative Humidity', meaning: 'Percentage ratio comparing actual water vapour in air against maximum moisture that air can hold at the exact same temperature.' },
      { term: 'Atmospheric Pressure', meaning: 'Weight of the overlying air column pressing down on Earth’s surface, measured in millibars (mb) or hectopascals (hPa) using a Barometer.' },
      { term: 'Environmental Lapse Rate', meaning: 'Average rate at which air temperature drops with rising altitude—approximately 6.5°C per 1,000 metres climbed!' },
    ],
    formulas: [
      { label: 'Temperature Summary Metrics', expression: 'Mean Daily Temp = (Max + Min) ÷ 2;   Diurnal Range = Max − Min;   Annual Range = Hottest Month − Coldest Month', notes: 'Wait: Six’s Thermometer records BOTH Daily Maximum and Minimum cleanly!' },
      { label: 'Altitude Lapse Rate Formula', expression: 'Temperature Drop ≈ 6.5°C per 1,000 m   (or 0.65°C per 100 m climbed)', notes: 'Explains why Jos (1,280 m) stays cool while Makurdi lowland swelters!' },
    ],
    sections: [
      {
        heading: 'Weather Instruments and the Stevenson Screen',
        paragraphs: [
          'Every element pairs with a specific instrument: Six’s Maximum & Minimum Thermometer (Temperature), Mercury/Aneroid Barometer (Pressure), Wet-and-Dry Bulb Hygrometer (Relative Humidity), Cup Anemometer (Wind Speed), Wind Vane (Wind Direction—named by WHERE wind blows FROM!), and Rain Gauge (Rainfall sunk 30 cm into open grass away from trees/roofs).',
          'Why is the Stevenson Screen painted WHITE, louvered, double-roofed, and raised 1.2 m? White reflects scorching sunshine; louvers let outside air circulate freely; double wood roofs trap insulating dead air; and mounting 1.2 m above turf avoids intense ground re-radiation!',
        ],
      },
      {
        heading: 'Types of Rainfall (Convectional, Relief, Frontal)',
        paragraphs: [
          'Rain always requires moist air rising, expanding, cooling past its Dew Point, and condensing onto dust/salt nuclei. In tropical Nigeria, intense afternoon ground heating sends warm moist air towering into thunderstorms—Convectional Rainfall (common in Benin, Port Harcourt, and summer Kano).',
          'Where humid trade winds slam against highlands (like Jos Plateau or Mount Cameroon), rising air dumps heavy rain on the WINDWARD side while descending dry warm air creates an arid RAIN SHADOW on the LEEWARD side—Relief (Orographic) Rainfall! Frontal (Cyclonic) rainfall dominates temperate latitudes where warm air rides over dense cold fronts.',
        ],
      },
    ],
    typesList: [
      { name: 'Thermometer & Hygrometer (Inside Screen)', description: 'Measure dry air temperature and wet-bulb evaporation cooling for Relative Humidity.', example: 'Equal dry and wet bulbs = 100% saturated air!' },
      { name: 'Wind Vane & Cup Anemometer (Open Mast)', description: 'Wind Vane points INTO incoming wind direction; spinning cups measure knots/km/h.', example: 'South-West Monsoon blows FROM Atlantic TOWARD North-East.' },
      { name: 'Three Rain Mechanisms', description: 'Convectional (thermal uplift), Orographic/Relief (mountain barrier), and Cyclonic/Frontal (air mass clash).', example: 'Debundscha at Cameroon Mt base gets >10,000 mm Relief rain.' },
    ],
    characteristics: [
      'A Wind Vane arrow always points toward the direction wind comes FROM.',
      'Isobars join equal pressure; Isotherms join equal temperature; Isohyets join equal rainfall.',
      'Stevenson Screen doors open northward in the Southern Hemisphere and away from direct afternoon Sun.',
      'Barometer pressure falling sharply predicts approaching storms and rain.',
    ],
    advantages: [
      'Accurate aviation forecasts prevent storm turbulence and Harmattan crashes.',
      'Rainfall tracking schedules exact maize, rice, and cocoa planting dates.',
      'Long-term climatic records guide dam spillway sizing and flood urban planning.',
    ],
    disadvantages: [
      'Rural African stations still suffer sparse maintenance and broken rain-gauge networks.',
      'Urban heat-island buildings skew poorly sited city thermometers.',
      'Climate change invalidates old 30-year stationary flood projections.',
    ],
    table: {
      title: 'Standard Weather Elements, Instruments & Isolines',
      headers: ['Element', 'Measuring Instrument', 'Unit / Isoline'],
      rows: [
        ['Temperature', 'Maximum & Minimum Thermometer', '°C / Isotherm'],
        ['Atmospheric Pressure', 'Mercury or Aneroid Barometer', 'mb (hPa) / Isobar'],
        ['Relative Humidity', 'Wet & Dry Bulb Hygrometer', 'Percentage (%)'],
        ['Wind Speed & Direction', 'Cup Anemometer & Wind Vane', 'km/h (knots) / Compass dir.'],
        ['Rainfall', 'Standard Copper Rain Gauge', 'mm / Isohyet'],
      ],
    },
    diagram: {
      title: 'Orographic (Relief) Rainfall & Rain Shadow Effect',
      ascii: 'Wet Ocean Wind --->  /\\ Mountain Peak /\\\n   (Cools & Rains) /  \\  (Dry Sinking Air -> Rain Shadow)\nWindward Wet Zone /    \\ Leeward Arid Basin',
      description: 'Forced mountain ascent triggers heavy windward rain, leaving descending leeward air dry and warm.',
    },
    workedExamples: [
      {
        problem: 'At Makurdi Airport (altitude 100 m above sea level), air temperature reads 34.0°C. Calculate expected temperature at the summit of Shere Hills near Jos (altitude 1,700 m) using the standard 6.5°C/1,000 m lapse rate.',
        steps: [
          'Height difference climbed = 1,700 m − 100 m = 1,600 m = 1.6 km.',
          'Temperature drop = 1.6 × 6.5°C = 10.4°C.',
          'Summit temperature = 34.0°C − 10.4°C = 23.6°C.',
        ],
        answer: 'Expected temperature at Shere Hills = 23.6°C',
      },
      {
        problem: 'Over 24 hours, a thermometer reads Max = 35°C and Min = 21°C. Find the Mean Daily Temperature and Diurnal Range.',
        steps: [
          'Mean Daily Temperature = (35 + 21) ÷ 2 = 56 ÷ 2 = 28°C.',
          'Diurnal Temperature Range = 35 − 21 = 14°C.',
        ],
        answer: 'Mean Daily Temp = 28°C; Diurnal Range = 14°C',
      },
    ],
    keyPoints: [
      'Weather is daily atmospheric state; Climate is the 30–35 year statistical average.',
      'Stevenson Screen keeps thermometers shaded, ventilated, white, and 1.2 m above grass.',
      'Environmental Lapse Rate drops temperature ~6.5°C per 1,000 m elevation.',
      'Rain Gauge sits in open grass away from buildings/trees.',
      'Isohyets link equal rainfall; Isobars link equal pressure; Isotherms link equal temperature.',
    ],
    topicSummary:
      'Meteorological stations standardize temperature, pressure, humidity, wind, and rainfall measurements to track daily storms and multi-decade climatic shifts.',
    practiceQuestions: [
      { question: 'Why is a Stevenson Screen painted gloss white and fitted with louvered sides?', answer: 'White reflects solar heat while louvers permit free air ventilation around instruments', explanation: 'Measures true shade air temperature without solar radiation error.' },
      { question: 'Match the isoline names for Pressure, Rainfall, and Sunshine.', answer: 'Isobar (Pressure), Isohyet (Rainfall), Isohel (Sunshine)', explanation: 'Isolines connect identical values cleanly across weather maps.' },
      { question: 'If wind blows continuously from South-West toward North-East, what does a Wind Vane call this wind?', answer: 'South-West Wind', explanation: 'Winds are always named by the compass direction they blow FROM.' },
      { question: 'Town P at sea level is 30°C. Estimate temperature on a mountain peak 2,000 m high.', answer: '17°C', explanation: 'Drop = 2 × 6.5°C = 13°C; 30 − 13 = 17°C.' },
      { question: 'Name the three primary types of rainfall.', answer: 'Convectional, Relief (Orographic), and Cyclonic (Frontal)', explanation: 'Each differs by the physical trigger forcing moist air upward.' },
      { question: 'Why must a Rain Gauge be placed at least twice its height away from trees and walls?', answer: 'To prevent shelter rain-shadow blocking or splash-in droplets from skewing catch readings', explanation: 'Sinking 30 cm vertically prevents tipping and reduces evaporation.' },
    ],
  },
  {
    id: 'sss-geography-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'Second Term',
    order: 11,
    title: 'Climatic Regions and Koppen Classification',
    summary:
      'Koppen’s 5 major climate letters (A, B, C, D, E) and sub-types (Af, Aw, BWh, Cs), Tropical Rainy vs Arid vs Mediterranean belts, and global latitudinal controls.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Earth’s sunshine hits vertically at the Equator yet skims obliquely across frozen Arctic poles—while cold ocean currents, mountain heights, and continent interiors bend temperature belts dramatically. Wladimir Koppen unified world vegetation and climate data into an elegant alphabetical system (A, B, C, D, E) still used by climatologists everywhere today.',
    definitions: [
      { term: 'Koppen Climate Classification', meaning: 'Empirical system grouping world climates into five primary letter belts (A Tropical, B Dry, C Temperate, D Continental, E Polar) defined by monthly temperature and rainfall thresholds.' },
      { term: 'Tropical Rainforest (Af)', meaning: 'Equatorial climate hot all year (>18°C every month) with heavy year-round rain (>60 mm even in the driest month) and zero winter.' },
      { term: 'Tropical Savanna (Aw)', meaning: 'Wet-and-dry tropical climate featuring intense summer monsoon rains followed by a harsh dry Harmattan/trade-wind winter.' },
      { term: 'Hot Desert (BWh)', meaning: 'Arid climate centered near 15°–30° Subtropical High belts where potential evaporation hugely exceeds rare rainfall (<250 mm/yr).' },
      { term: 'Mediterranean Climate (Cs)', meaning: 'Warm temperate western-margin belt uniquely famous for dry hot summers and mild wet winters (shift of Westerlies vs Trade winds).' },
    ],
    formulas: [
      { label: 'Koppen Primary 5 Codes (Mnemonic: A Big Cold Dry Earth)', expression: 'A = Tropical Moist (>18°C all months);  B = Dry/Arid;  C = Warm Temperate;  D = Cold Continental Snow;  E = Polar (<10°C warmest month)', notes: 'Only Group B is defined by Moisture Deficit rather than temperature alone!' },
      { label: 'Key Subscript Letters', expression: 'f = no dry season (rain all year);   w = winter dry (Savanna);   s = summer dry (Mediterranean);   W = Desert, S = Steppe', notes: 'Wait: Nigeria exhibits Af (South), Am (Coast Monsoon), Aw (Middle/North Savanna), and BSh (Sahel fringe)!' },
    ],
    sections: [
      {
        heading: 'Comparing Equatorial (Af), Savanna (Aw), and Desert (BWh)',
        paragraphs: [
          'In Equatorial Af stations (e.g., Libreville, Port Harcourt edge), annual temperature stays monotonously around 26°–28°C with a tiny Annual Range (~2°–3°C) and two peak Equinoctial rainfall maxima! Towering rainforest canopies lock humidity high.',
          'Moving poleward into Tropical Savanna Aw (Abuja, Kano, Nairobi), wet-season South-West monsoons clash dramatically with desiccating North-East Harmattan winds—creating single summer rainfall peaks and wide seasonal swings between green grass and parched dust.',
        ],
      },
      {
        heading: 'Mediterranean (Cs) and Factors Controlling Global Climates',
        paragraphs: [
          'Unlike Savanna (wet summer/dry winter), Mediterranean Cs zones (Cape Town, Algiers, California, Italy) enjoy sunny bone-dry summers under sinking Subtropical Highs and mild rainy winters when westerly storm tracks shift equatorward—ideal for olives, citrus, and vineyards!',
          'Five master controls govern every station globally: Latitude (solar angle), Altitude (lapse rate cooling), Continentality (distance from moderating seas), Prevailing Winds/ITCZ shifts, and Ocean Currents (warm currents moisten coasts; cold Benguela/Canary currents create coastal fog deserts!).',
        ],
      },
    ],
    typesList: [
      { name: 'Group A (Tropical Humid)', description: 'Af (Equatorial), Am (Monsoon), Aw (Savanna Wet/Dry).', example: 'Calabar (Am/Af) and Kaduna (Aw).' },
      { name: 'Group B (Dry Arid & Semi-Arid)', description: 'BW (True Desert <250 mm) and BS (Semi-Arid Steppe 250–500 mm).', example: 'Sahara (BWh) and Sahel Nguru/Maiduguri fringe (BSh).' },
      { name: 'Group C & E (Temperate & Polar)', description: 'Cs (Mediterranean winter rain), Cf (Marine West Coast), ET (Tundra), EF (Ice Cap).', example: 'Western Cape South Africa (Cs) vs Greenland (EF).' },
    ],
    characteristics: [
      'Equatorial Af climates have tiny Annual Temperature Ranges (~2°C) yet larger Diurnal ranges (~8°C).',
      'Group B is the ONLY Koppen class defined primarily by Aridity (Evaporation > Precipitation).',
      'Cold ocean currents (Canary, Benguela, Peru) chill coastal air, suppressing rainfall to form western coastal deserts (Namib, Atacama).',
      'ITCZ (Inter-Tropical Convergence Zone) migration drives Nigeria’s wet/dry seasonality.',
    ],
    advantages: [
      'Koppen codes tie directly into observable world vegetation boundaries (rainforest, savanna, steppe).',
      'Simple temperature/precipitation formulas enable standardized comparison worldwide.',
      'Highlights crop suitability belts clearly across Africa and Europe.',
    ],
    disadvantages: [
      'Ignores daily wind extremes, sunshine hours, and cloud frequency.',
      'Rigid mathematical thresholds split nearly identical transitional cities sharply.',
      'Does not display soil quality or human microclimate irrigation.',
    ],
    table: {
      title: 'Koppen Climate Groups Summary',
      headers: ['Koppen Letter', 'Climate Group', 'Defining Criterion', 'Signature Sub-Types & Regions'],
      rows: [
        ['A', 'Tropical Rainy', 'Coldest month ≥ 18°C', 'Af (Amazon/Congo), Aw (Savanna Nigeria)'],
        ['B', 'Dry / Arid', 'Potential Evaporation > Rainfall', 'BWh (Sahara Desert), BSh (Sahel Steppe)'],
        ['C', 'Warm Temperate', 'Coldest month −3°C to 18°C', 'Cs (Mediterranean Cape), Cfb (UK/Western Europe)'],
        ['D', 'Continental Boreal', 'Coldest < −3°C; Warmest > 10°C', 'Dfb / Dfc (Canada, Siberia Taiga)'],
        ['E', 'Polar / Alpine', 'Warmest month < 10°C', 'ET (Arctic Tundra), EF (Antarctica Ice Sheet)'],
      ],
    },
    diagram: {
      title: 'West African Latitudinal Belt Progression (South -> North)',
      ascii: 'Equator / Coast (4°N): Af/Am Evergreen Rainforest (>2,000 mm, tiny dry season)\nMiddle Belt (8°–10°N): Aw Guinea Savanna (1,200 mm, 4–5 dry months)\nFar North (12°–14°N): Aw/BSh Sudan/Sahel (<600 mm, 7–8 dry months)\nSahara (18°N+): BWh Hot Desert (<100 mm, extreme heat/cold nights)',
      description: 'As you travel northward away from Atlantic moisture, total rainfall drops while dry-season length grows steadily.',
    },
    workedExamples: [
      {
        problem: 'A station records Mean Temperature > 25°C every single month, Annual Rainfall 480 mm concentrated strictly in July–August, and 9 bone-dry months. Assign its Koppen Group and explain.',
        steps: [
          'Check Moisture Deficit vs Temperature: <500 mm annual rain under scorching >25°C tropical evaporation classifies under Dry Group B rather than Tropical A.',
          'Since 480 mm supports sparse drought grasses rather than barren dune desert (BWh), it is Semi-Arid Hot Steppe.',
          'Exact Koppen Code: BSh (Dry Semi-Arid Steppe, Low-latitude Hot) — typical of northern Sahel towns like Nguru or Zinder.',
        ],
        answer: 'Koppen Code BSh (Hot Semi-Arid Steppe / Sahel)',
      },
      {
        problem: 'Compare climatic graphs of Lagos (Aw/Am) and Cape Town (Cs) noting seasonal rainfall timing.',
        steps: [
          'Lagos (6.5°N) receives peak rains from May to October (Northern summer monsoon) and turns dry Dec–Feb during Harmattan.',
          'Cape Town (34°S) experiences a Southern-hemisphere Mediterranean Cs regime: wet cool winters (June–August) and sunny bone-dry summers (Dec–Feb).',
        ],
        answer: 'Lagos = Summer Monsoon rains; Cape Town = Winter Mediterranean rains',
      },
    ],
    keyPoints: [
      'Koppen’s 5 groups: A (Tropical), B (Dry), C (Temperate), D (Continental), E (Polar).',
      'B is defined by excess evaporation over rainfall, not low temperatures.',
      'Af = year-round rain; Aw = dry winter (Savanna); Cs = dry summer (Mediterranean).',
      'Cold ocean currents stabilize coastal air and contribute to deserts like the Namib.',
      'ITCZ seasonal migration governs West African rainfall belts.',
    ],
    topicSummary:
      'Koppen’s classification organizes global climates by temperature, moisture balance, and seasonality, showing how latitude, wind belts, and ocean currents shape ecosystems.',
    practiceQuestions: [
      { question: 'Which Koppen primary group is the ONLY one defined by moisture deficiency instead of temperature?', answer: 'Group B (Dry Climates: BW Desert and BS Steppe)', explanation: 'High potential evapotranspiration outstrips rainfall.' },
      { question: 'What do the small letters "f", "w", and "s" indicate in Koppen symbols?', answer: 'f = no dry season; w = dry winter; s = dry summer', explanation: 'Paired with A or C (e.g., Af rainforest, Aw savanna, Cs Mediterranean).' },
      { question: 'Why is the Annual Temperature Range very small near the Equator (~2°C) compared with the Sahara (>20°C)?', answer: 'Constant high overhead Sun angles, dense cloud cover, and oceanic humidity stabilize tropical temperatures', explanation: 'Deserts heat rapidly under clear skies and cool sharply at night.' },
      { question: 'Explain how the cold Benguela Current affects southwestern African coastal climate.', answer: 'Chills onshore sea breezes, preventing thermal uplift and moisture condensation -> forms coastal fog and the Namib Desert', explanation: 'Cold currents suppress convective storm clouds.' },
      { question: 'Name two African countries featuring Mediterranean (Cs) winter-rain climates.', answer: 'South Africa (Western Cape) and Morocco / Algeria / Tunisia along the Maghreb coast', explanation: 'Both lie near 30°–38° poleward margins.' },
      { question: 'Why does Jos Plateau feel much cooler than lowland Lokoja despite lying at a similar latitude?', answer: 'Higher Altitude (~1,280 m) cools air via the Environmental Lapse Rate', explanation: 'Roughly 6.5°C cooler per 1,000 m altitude.' },
    ],
  },
  {
    id: 'sss-geography-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'Second Term',
    order: 12,
    title: 'Vegetation Zones of Nigeria',
    summary:
      'Nigeria’s vegetation progression from Coastal Mangrove & Tropical Rainforest across Derived, Guinea, Sudan, and Sahel Savannas plus Montane ecosystems.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Fly north from Port Harcourt creeks to Maiduguri sand dunes and you watch Nigeria’s green carpet transform dramatically step by step: tangled stilt-rooted mangroves give way to towering 50-metre mahogany rainforests, open tall-grass Guinea Savanna, thorny baobab Sudan plains, and dry Sahel scrub. Nigeria’s vegetation belts mirror rainfall duration almost pixel for pixel!',
    definitions: [
      { term: 'Mangrove & Freshwater Swamp Forest', meaning: 'Coastal belt (Niger Delta/Lagos) of salt-tolerant red/white mangroves on breathing stilt roots plus inland raffia palms.' },
      { term: 'Tropical Rainforest', meaning: 'Multi-layered evergreen hardwood forest (Iroko, Mahogany, Obeche, Oil Palm) spanning Southern Nigeria where rainfall exceeds 1,500–2,000 mm.' },
      { term: 'Guinea Savanna (Southern & Northern)', meaning: 'Nigeria’s largest central vegetation zone combining tall elephant grass (2–3 m) with deciduous parkland trees like Locust Bean and Shea Butter.' },
      { term: 'Sudan & Sahel Savanna', meaning: 'Drier northern plains: Sudan has shorter grass with fire-resistant Baobab/Acacia trees; Sahel is sparse thorny scrub and desert tufts (<500 mm rain).' },
      { term: 'Montane Vegetation', meaning: 'Highland cool-climate grassland and bamboo-forest belt above 1,200 m on Jos, Biu, and Mambilla Plateaus.' },
    ],
    formulas: [
      { label: 'South-to-North Ecological Sequence', expression: 'Mangrove Swamp -> Tropical Rainforest -> Derived Savanna -> Guinea Savanna -> Sudan Savanna -> Sahel Savanna', notes: 'Wait: Montane pockets rise vertically like ecological islands on Mambilla & Jos!' },
      { label: 'Rainforest Canopy Stratification', expression: 'Emergents (40–60 m) -> Middle Closed Canopy (20–35 m) -> Understory Shrubs -> Sparse Forest Floor (little grass due to shade)', notes: 'Lianas (climbers) and Epiphytes race upward for sunlight!' },
    ],
    sections: [
      {
        heading: 'Forest Belts of Southern Nigeria and Derived Savanna',
        paragraphs: [
          'Along salty tidal mudflats, Mangroves grow arched stilt roots to prop trunks above soft mud and breathe oxygen via vertical pneumatophores! Just inland, Tropical Rainforest packs three dense evergreen strata of broad-leaved hardwoods (Mahogany, Sapele, Iroko) alongside cash-crop Cocoa, Rubber, and Oil Palm.',
          'Crucially, human bush-burning, shifting yam cultivation, and logging along the northern edge of the Rainforest (Oyo, Osun, Enugu, Benue borders) converted original forest into open grassy Derived Savanna!',
        ],
      },
      {
        heading: 'Savanna Adaptations and Desertification Threat',
        paragraphs: [
          'Savanna plants survive 5–8 months of scorching Harmattan drought and dry-season bushfires using brilliant adaptations: thick corky fireproof bark (Shea, Locust Bean), swollen moisture-storing trunks (Baobab), tiny waxy/thorny leaves curbing transpiration (Acacia), and deep taproots reaching water tables.',
          'Overgrazing, fuelwood clearing, and erratic rains accelerate Sahara encroachment into Sahel/Sudan states (Yobe, Borno, Sokoto, Katsina)—fought via Nigeria’s Great Green Wall shelterbelts and orchard afforestation.',
        ],
      },
    ],
    typesList: [
      { name: 'Swamp & Rainforest Zones', description: 'Coastal mangrove creeks, raffia wetlands, and multi-tiered timber/cocoa forests.', example: 'Bayelsa creeks and Cross River National Park.' },
      { name: 'Guinea & Sudan Savannas', description: 'Middle Belt yam/maize/shea parkland transitioning into northern millet/groundnut/cotton grasslands.', example: 'Benue, Niger, Kaduna (Guinea); Kano, Sokoto (Sudan).' },
      { name: 'Sahel & Montane Zones', description: 'Thorny northern gum-arabic/date belt (Borno/Yobe) vs lush cool highland pastures (Mambilla Plateau).', example: 'Obudu and Mambilla cattle ranches.' },
    ],
    characteristics: [
      'Rainforest trees have broad evergreen leaves, thin smooth bark, buttress roots, and zero distinct autumn leaf fall.',
      'Guinea Savanna occupies ~50% of Nigeria’s land surface.',
      'Savanna trees shed leaves in dry season to cut water loss and grow umbrella crowns.',
      'Montane zones experience cooler temperatures supporting temperate crops like tea, potatoes, and strawberries.',
    ],
    advantages: [
      'Hardwood timber (Iroko, Mahogany) and non-timber goods (Shea butter, Gum Arabic, Raffia) generate export earnings.',
      'Savannas support Nigeria’s national cattle, sheep, goat, millet, sorghum, and yam production.',
      'Mangroves shield coastal towns from storm waves and nurse commercial marine fish/shrimp.',
    ],
    disadvantages: [
      'Dense rainforest tsetse flies transmit sleeping sickness (trypanosomiasis) limiting large cattle herds in the South.',
      'Annual dry-season bushfires destroy young saplings across savannas.',
      'Illegal charcoal felling fuels desert encroachment and gully erosion.',
    ],
    table: {
      title: 'Nigeria’s Vegetation Zones Quick Matrix',
      headers: ['Vegetation Zone', 'Annual Rainfall', 'Signature Trees / Flora', 'Main States / Region'],
      rows: [
        ['Mangrove & Freshwater Swamp', '> 2,500 mm', 'Red/White Mangrove, Raffia Palm', 'Delta, Bayelsa, Rivers, Lagos coast'],
        ['Tropical Rainforest', '1,500–2,500 mm', 'Iroko, Mahogany, Obeche, Oil Palm', 'Ogun, Ondo, Edo, Cross River, Imo'],
        ['Guinea Savanna', '1,000–1,500 mm', 'Locust Bean, Shea Butter, Elephant Grass', 'Kogi, Benue, Kwara, FCT, Kaduna'],
        ['Sudan Savanna', '600–1,000 mm', 'Baobab, Silk Cotton, Acacia, Short Grass', 'Kano, Katsina, Bauchi, Sokoto'],
        ['Sahel Savanna', '< 500 mm', 'Thorny Acacia, Gum Arabic, Scrub Tufts', 'Borno, Yobe, northern Jigawa'],
      ],
    },
    diagram: {
      title: 'Rainforest Buttress & Canopy Profile vs Savanna Baobab',
      ascii: 'RAINFOREST (Layered Shade)                SAVANNA (Drought Adapted)\n [50m Emergent Crown]                      [Umbrella Crown / Tiny Leaves]\n [30m Closed Canopy]                              | (Thick Cork Bark)\n   |  (Tall Straight Trunk)                       | (Swollen Water Trunk)\n  /|\\ Buttress Roots (shallow soil)              /|\\ Deep Taproots',
      description: 'Rainforest plants race vertically for light and brace tall trunks with buttresses; Savanna trees conserve water underground and inside thick trunks.',
    },
    workedExamples: [
      {
        problem: 'Explain three distinct structural adaptations enabling Baobab and Acacia trees to survive 7-month dry seasons in Sudan/Sahel Savanna.',
        steps: [
          '1. Deep Taproots: Penetrate several metres below parched topsoil to tap deep dry-season groundwater.',
          '2. Water Storage & Tiny/Thorny Leaves: Baobab stores water inside massive spongy trunks, while Acacia replaces broad leaves with tiny leaflets or sharp thorns to slash transpiration loss.',
          '3. Thick Corky Bark & Deciduous Leaf Fall: Fire-resistant bark shields living cambium from dry grass fires, while shedding leaves halts moisture loss completely.',
        ],
        answer: 'Deep taproots, tiny/thorny leaves or water-storing trunks, and thick fireproof cork bark',
      },
      {
        problem: 'What is "Derived Savanna" and why is it expanding southward in Nigeria?',
        steps: [
          'Derived Savanna is artificial open grassland occupying what was once climax Tropical Rainforest along Oyo, Osun, Enugu, and Kogi fringes.',
          'Repeated slash-and-burn farming, commercial logging, cattle grazing, and firewood extraction suppress slow forest tree regrowth, letting invasive grasses take over permanently.',
        ],
        answer: 'Secondary savanna replacing cleared Tropical Rainforest via burning, farming, and logging',
      },
    ],
    keyPoints: [
      'Nigeria progresses northward: Mangrove -> Rainforest -> Derived -> Guinea -> Sudan -> Sahel.',
      'Guinea Savanna is Nigeria’s widest ecological zone.',
      'Montane zones (Mambilla, Obudu, Jos) support highland pastures and tea/potatoes.',
      'Rainforests feature buttress roots, evergreen tiers, and sparse grass; Savannas feature deep taproots, thick bark, and dry-season leaf drop.',
      'Great Green Wall tree-planting combats Sahel desertification.',
    ],
    topicSummary:
      'Nigeria’s diverse vegetation zones align tightly with Atlantic moisture gradients and altitude, driving timber, crops, livestock belts, and anti-desertification priorities.',
    practiceQuestions: [
      { question: 'Why is there very little grass growing on the floor of an untouched Tropical Rainforest?', answer: 'Dense upper tree canopies block sunlight from reaching the forest floor', explanation: 'Shade prevents light-hungry grasses from establishing until trees fall.' },
      { question: 'Name two economic savanna trees famous in Nigeria’s Middle Belt and North.', answer: 'Shea Butter tree and Locust Bean (Dorowa) / Baobab / Gum Arabic', explanation: 'Both resist periodic bushfires and provide food, cosmetics, and export gums.' },
      { question: 'Why do mangrove trees develop stilt roots and vertical breathing roots (pneumatophores)?', answer: 'To anchor firmly in shifting tidal mud and absorb oxygen above waterlogged anaerobic silt', explanation: 'Salty tidal mud lacks dissolved oxygen.' },
      { question: 'Which vegetation belt covers the largest land area of Nigeria?', answer: 'Guinea Savanna', explanation: 'Spans across the broad Middle Belt from Oyo/Kwara through Niger, Benue, and southern Kaduna.' },
      { question: 'How did Derived Savanna originate?', answer: 'Human deforestation, annual bush burning, and intensive shifting cultivation along rainforest borders', explanation: 'Clears forest canopy and favours fire-tolerant grasses.' },
      { question: 'Name Nigeria’s high-altitude Montane grassland zones.', answer: 'Mambilla Plateau (Taraba), Obudu Plateau (Cross River), and Jos Plateau heights', explanation: 'Altitude cooling creates lush cattle pasture free of lowland tsetse flies.' },
    ],
  },
  {
    id: 'sss-geography-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'Second Term',
    order: 13,
    title: 'Nigeria: Relief, Drainage and Rivers',
    summary:
      'Nigeria’s physical relief regions (Coastal Plains, Eastern Scarplands, North-Central Jos/Bauchi Highlands, Adamawa/Mambilla), River Niger–Benue Y-confluence, and dams.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Seen from space, Nigeria tilts gently like two open wings meeting down a giant green Y-shaped groove: rivers flow southward off the North-Central Plateau, westward from the Adamawa Highlands, and eastward off Western Uplands to unite dramatically at Lokoja before pouring through the Niger Delta into the Gulf of Guinea. Relief and drainage dictate every dam, highway, and crop belt in Nigeria.',
    definitions: [
      { term: 'Lokoja Confluence', meaning: 'Strategic meeting point in Kogi State where Nigeria’s two largest rivers—the River Niger and River Benue—merge into one mighty trunk.' },
      { term: 'North-Central Highlands', meaning: 'Vast ancient granite plateau region spanning Kaduna, Kano, Bauchi, and capped by the Jos Plateau (over 1,200 m above sea level).' },
      { term: 'Eastern Highlands (Adamawa–Mambilla–Obudu)', meaning: 'Nigeria’s tallest eastern border mountains rising above 2,400 m at Chappal Waddi on the Mambilla Plateau.' },
      { term: 'Western Uplands (Idanre / Yoruba Hills)', meaning: 'Gently undulating basement complex plateau reaching ~600–1,000 m across Oyo, Ondo, and Ekiti, forming the watershed between Atlantic coastal rivers and the Niger.' },
      { term: 'Inland Chad Drainage Basin', meaning: 'Northern endorheic lowland around Borno/Yobe whose rivers (Hadejia, Jama’are, Komadugu Yobe) drain northeast into Lake Chad rather than the ocean.' },
    ],
    formulas: [
      { label: 'Highest & Lowest Points in Nigeria', expression: 'Highest Peak = Chappal Waddi (2,419 m, Mambilla Plateau, Taraba);   Lowest = Atlantic Coast (0 m)', notes: 'Jos Plateau averages 1,200–1,800 m (Shere Hills ~1,829 m).' },
      { label: 'Niger–Benue Hydroelectric Triad', expression: 'Kainji Dam + Jebba Dam (River Niger)  &  Shiroro Dam (River Kaduna)  &  Zungeru / Mambilla Projects', notes: 'Built at narrow granite gorges / rapids!' },
    ],
    sections: [
      {
        heading: 'Four Major Relief Regions of Nigeria',
        paragraphs: [
          'Nigeria divides neatly into Lowlands (<300 m) and Highlands (>300 m). Lowlands cover the Sokoto Plains, Chad Basin, Coastal/Niger Delta sedimentary plains, and the sweeping Niger–Benue Trough slicing straight across the middle of the country.',
          'Highlands anchor four rugged regions: the Western Uplands (Oke-Imesi, Idanre Hills — drained southward by Ogun, Osun, Osse), the North-Central Highlands topped by flat-topped Jos Plateau (watershed feeding Sokoto, Kaduna, Gongola, and Hadejia rivers!), the Eastern Scarplands (Udi–Nsukka Cuesta), and the towering Eastern Highlands (Mandara, Adamawa, Mambilla, Obudu).',
        ],
      },
      {
        heading: 'Characteristics and Economic Value of Nigerian Rivers',
        paragraphs: [
          'Nigerian rivers exhibit sharp seasonal volume swings: overflowing banks during August–October peaks yet shrinking to braided sandbars by March (especially northern seasonal rivers!). Rapidity and sandbars along Jebba/Lokoja historically blocked large ocean ships from reaching Northern Nigeria.',
          'Yet rivers supply Hydroelectric power (Kainji, Jebba, Shiroro, Dadin Kowa), large-scale irrigation schemes (Bakolori on Sokoto, Tiga/Challawa on Hadejia-Jama’are, Lower Anambra), freshwater fisheries (Argungu), and urban water works.',
        ],
      },
    ],
    typesList: [
      { name: 'Atlantic Ocean Drainage', description: 'River Niger, River Benue, Cross River, Ogun, Osun, Imo, and Kwa Iboe emptying into the Gulf of Guinea.', example: 'Niger enters Nigeria near Kebbi from Guinea/Mali/Niger Republic.' },
      { name: 'Lake Chad Inland Drainage', description: 'Hadejia, Jama’are, Komadugu Yobe, and Yedseram rivers flowing northeast without ocean outlet.', example: 'Supports Kano/Jigawa/Yobe irrigated wheat & rice floodplains.' },
      { name: 'Major Nigerian Hydro & Irrigation Dams', description: 'Kainji & Jebba (Niger State), Shiroro (Kaduna R.), Bakolori (Sokoto), Tiga (Kano), Dadin Kowa (Gongola).', example: 'Supply national grid electricity and dry-season irrigation.' },
    ],
    characteristics: [
      'Jos Plateau acts as Nigeria’s primary radial watershed feeding rivers toward Niger, Benue, and Lake Chad.',
      'Nigerian rivers show marked high-water (wet) vs low-water (dry Harmattan) seasonal regimes.',
      'Upper/middle courses contain rapids and waterfalls hindering continuous navigation.',
      'Lagos, Cross, and Niger Delta mouths carry muddy silt requiring regular port dredging.',
    ],
    advantages: [
      'Low river troughs carry affordable highways, rail lines, and bridge crossings.',
      'Gorge waterfalls generate clean hydroelectricity at Kainji, Jebba, and Shiroro.',
      'Dam reservoirs enable year-round dry-season tomato, onion, rice, and wheat farming.',
    ],
    disadvantages: [
      'Waterfalls, sandbars, and low dry-season depths restrict continuous barge transport inland.',
      'Floating Water Hyacinth weeds clog creeks and boat propellers across southern waterways.',
      'Severe seasonal floods (2012, 2022) inundate Benue–Niger towns when dam releases coincide with peak rains.',
    ],
    table: {
      title: 'Nigeria’s Major Relief & Drainage Match-Up',
      headers: ['Highland / Basin', 'Location States', 'Key Rivers Originating / Flowing'],
      rows: [
        ['Jos Plateau (North-Central)', 'Plateau, Kaduna, Bauchi', 'Kaduna, Gongola, Hadejia, Delimi (Radial)'],
        ['Western Uplands', 'Oyo, Ondo, Ekiti, Ogun', 'Ogun, Osun, Oni, Osse (to Atlantic Lagoons)'],
        ['Eastern Highlands', 'Taraba, Adamawa, Borno, Cross River', 'Katsina-Ala, Donga, Taraba, Cross River'],
        ['Chad Basin (Lowland)', 'Borno, Yobe, Jigawa, Kano', 'Hadejia, Jama’are, Komadugu Yobe (Inland)'],
        ['Niger–Benue Trough', 'Kebbi, Niger, Benue, Kogi', 'River Niger & River Benue joining at Lokoja'],
      ],
    },
    diagram: {
      title: 'Nigeria’s Great Y-Drainage Confluence',
      ascii: '  [Kebbi/Kainji] \\                     / [Yola / Makurdi]\n    River Niger   \\                   /   River Benue\n                   \\---> LOKOJA <---/\n                            |\n                            v\n                      [NIGER DELTA] ---> Atlantic Ocean',
      description: 'The Niger enters from the northwest and the Benue from the east, uniting at Lokoja before flowing straight south into the Delta.',
    },
    workedExamples: [
      {
        problem: 'Explain four physical factors that make Jos Plateau a major "Hydrological Centre" (watershed) of Northern Nigeria.',
        steps: [
          '1. High Elevation (1,200–1,800 m): Forces moist South-West winds upward, generating heavier Orographic Rainfall than surrounding plains.',
          '2. Radial Dome Geometry: Steep slopes drop down evenly toward North, South, East, and West—sending rivers outward like wheel spokes.',
          '3. Hard Impermeable Granite Bedrock: Prevents deep soaking, directing abundant runoff cleanly into surface streams.',
          '4. Feeds Three Separate Major Systems: Streams feed River Kaduna (to Niger), River Gongola (to Benue), and River Hadejia (to Lake Chad).',
        ],
        answer: 'High altitude rain + dome slopes + impermeable granite disperse water toward Niger, Benue, and Lake Chad',
      },
      {
        problem: 'State three obstacles limiting year-round heavy ship navigation along the River Niger and River Benue.',
        steps: [
          '1. Extreme Seasonal Fluctuation: Water levels drop sharply between November and April, exposing broad sandbars.',
          '2. Rapids and Waterfalls: Rocky granite ledges (formerly Bussa/Kainji) break smooth river gradients.',
          '3. Heavy Siltation & Water Hyacinth: Shifting muddy bars in the Delta and floating weeds choke channels.',
        ],
        answer: 'Seasonal dry-season low water/sandbars, rocky rapids/falls, and delta siltation/weeds',
      },
    ],
    keyPoints: [
      'River Niger and River Benue meet at Lokoja in Kogi State.',
      'Chappal Waddi (2,419 m, Mambilla Plateau) is Nigeria’s highest summit.',
      'Jos Plateau is Nigeria’s chief radial watershed feeding Niger, Benue, and Chad basins.',
      'Rivers Hadejia and Komadugu Yobe drain inward into Lake Chad.',
      'Kainji, Jebba, and Shiroro generate Nigeria’s flagship hydroelectric power.',
    ],
    topicSummary:
      'Nigeria’s highlands and sedimentary troughs steer rivers symmetrically into the Y-shaped Niger–Benue system and Lake Chad basin, shaping power dams, irrigation, and transport.',
    practiceQuestions: [
      { question: 'Where do the River Niger and River Benue meet?', answer: 'At Lokoja in Kogi State', explanation: 'Forms Nigeria’s central inland waterway confluence.' },
      { question: 'Name Nigeria’s highest mountain peak and its plateau region.', answer: 'Chappal Waddi (2,419 m) on the Mambilla Plateau, Taraba State', explanation: 'Sits along the Cameroon highland border.' },
      { question: 'Which Nigerian river drains into an inland lake rather than the Atlantic Ocean?', answer: 'River Hadejia / Komadugu Yobe (draining into Lake Chad)', explanation: 'Lake Chad is an enclosed inland depression.' },
      { question: 'Name Nigeria’s three largest hydroelectric dams and their rivers.', answer: 'Kainji & Jebba (River Niger) and Shiroro (River Kaduna)', explanation: 'Provide base-load hydroelectricity to the national grid.' },
      { question: 'Why is Jos Plateau described as Nigeria’s primary watershed?', answer: 'Rivers radiate outward from its high dome toward Niger, Benue, and Lake Chad basins', explanation: 'Hard granite and relief rainfall sustain headwaters year-round.' },
      { question: 'What river drains southeastern Udi–Nsukka hills eastward past Calabar?', answer: 'Cross River', explanation: 'Enters the Atlantic via the broad Cross River estuary.' },
    ],
  },
  {
    id: 'sss-geography-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'Second Term',
    order: 14,
    title: 'Agriculture and Minerals in Nigeria',
    summary:
      'Cash vs Food crop belts across Nigeria, Nomadism vs Ranching, and distribution, mining methods, and economic issues of Crude Oil, Coal, Tin, Limestone, and Iron Ore.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Before crude oil surged in the 1970s, Nigeria’s economy stood firmly on groundnut pyramids in Kano, cocoa groves in Ondo, and palm oil barrels in Aba—alongside tin smelted in Jos and coal railed out of Enugu. Geography explains exactly why crops and minerals cluster in specific belts, and why balancing non-renewable oil with modern agro-processing defines Nigeria’s future.',
    definitions: [
      { term: 'Subsistence vs Commercial Agriculture', meaning: 'Subsistence grows mixed food crops manually for family survival; Commercial specializes at scale for cash, factory raw materials, and exports.' },
      { term: 'Cash Crop Specialization Belts', meaning: 'Zonal pairing of Cocoa/Rubber/Oil Palm in humid South, Yam/Sesame/Soya in Middle Belt, and Groundnut/Cotton/Millet in dry North.' },
      { term: 'Open-Cast (Opencast) Mining', meaning: 'Surface extraction stripping topsoil to quarry shallow horizontal deposits such as Jos alluvial Tin, Ewekoro Limestone, and Itakpe Iron Ore.' },
      { term: 'Fractional Distillation / Liquefied Natural Gas (LNG)', meaning: 'Refining crude petroleum into petrol, diesel, kerosene, and bitumen while liquefying flared gas at Bonny Island.' },
      { term: 'Dutch Disease / Resource Curse', meaning: 'Economic distortion where booming oil revenues appreciate currency and cause neglect of farming and manufacturing.' },
    ],
    formulas: [
      { label: 'Core Southern vs Northern Crop Pairs', expression: 'South = Cocoa (Ondo/Osun), Oil Palm (Imo/Cross River), Rubber (Edo/Delta)\nNorth = Groundnut (Kano/Jigawa), Cotton (Katsina/Zamfara), Millet/Sorghum', notes: 'Middle Belt (Benue/Niger/Nasarawa) = Nigeria’s "Food Basket" (Yam, Rice, Maize, Soybeans)!' },
      { label: 'Extraction Method Match', expression: 'Deep Seams -> Shaft Mining (Enugu Coal);  Shallow Surface -> Opencast (Jos Tin/Limestone);  Fluids -> Drilling (Niger Delta Oil)', notes: 'Match mineral depth directly to mining technique!' },
    ],
    sections: [
      {
        heading: 'Agricultural Systems and Constraints in Nigeria',
        paragraphs: [
          'Traditional Bush Fallowing and Shifting Cultivation regenerate fertility naturally where land is plentiful, yet rapid population growth shortens fallow recovery—demanding irrigated Basin Projects (Hadejia-Jama’are, Sokoto-Rima), mechanization, and drought-tolerant seeds.',
          'Nomadic Fulani pastoralists move cattle south seasonally (Transhumance) chasing green dry-season pastures and escaping rainy-season northern insects, yet farmer–herder land clashes push modern policy toward enclosed grazing reserves and highland ranches on Mambilla and Obudu.',
        ],
      },
      {
        heading: 'Nigeria’s Strategic Mineral Map and Environmental Costs',
        paragraphs: [
          'Crude Oil & Natural Gas dominate Niger Delta onshore/offshore basins (Warri, Bonny, Port Harcourt, Escravos), mined by deep rotary drilling. Limestone anchors huge cement plants (Obajana Kogi, Sagamu/Ewekoro Ogun, Ashaka Gombe, Calabar). Itakpe (Kogi) feeds Iron Ore toward Ajaokuta; Enugu holds deep sub-bituminous Coal; Jos Plateau yielded alluvial Tin & Columbite via opencast draglines.',
          'Unfortunately, mining leaves scarred landscapes: open Jos mine ponds endanger villagers, Niger Delta oil spills/gas flares poison creeks and acidify rain, and artisanal illegal gold pits cause lead poisoning (Zamfara) unless strictly rehabilitated.',
        ],
      },
    ],
    typesList: [
      { name: 'Food Crop & Agro-Pastoral Systems', description: 'Yam, cassava, plantain, rice, sorghum, millet, plus nomadic & ranch cattle.', example: 'Abakaliki/Kebbi rice and Benue yams.' },
      { name: 'Drilled Energy Hydrocarbons', description: 'Sweet light Bonny Light Crude Oil and Associated/Non-Associated Natural Gas.', example: 'Nigeria LNG plant at Bonny Island.' },
      { name: 'Solid Industrial Minerals', description: 'Limestone, Iron Ore (Itakpe), Coal (Enugu/Okaba), Tin/Columbite (Jos), Bitumen (Ondo), Gold (Ilesa/Kebbi).', example: 'Obajana & Sagamu Limestone cement corridors.' },
    ],
    characteristics: [
      'Agricultural zones align strictly with rainfall length and tsetse-fly distribution.',
      'Nigerian Crude Oil is prized globally for low sulphur content ("Sweet Crude").',
      'Open-cast mining works cheap near-surface minerals; Shaft mining extracts deep coal seams.',
      'Agriculture remains Nigeria’s largest single employer despite oil dominating export earnings.',
    ],
    advantages: [
      'Oil and LNG fund national roads, budgets, and foreign exchange reserves.',
      'Domestic limestone deposits make Nigeria self-sufficient in cement.',
      'Diverse North–South climates enable rich domestic trade in yams, onions, tomatoes, cocoa, and palm oil.',
    ],
    disadvantages: [
      'Oil spills, pipeline vandalism, and gas flaring degrade Niger Delta farms and fisheries.',
      'Post-harvest agricultural spoilage wastes 30–40% of tomatoes and fruits without cold storage.',
      'Over-dependence on crude oil leaves national budgets vulnerable whenever global oil prices crash.',
    ],
    table: {
      title: 'Key Nigerian Minerals, Locations & Mining Methods',
      headers: ['Mineral', 'Major Nigerian Locations', 'Mining Method', 'Primary Industrial Use'],
      rows: [
        ['Crude Oil & Natural Gas', 'Rivers, Bayelsa, Delta, Akwa Ibom, Offshore', 'Deep Rotary Drilling', 'Refined fuels, LNG export, petrochemicals'],
        ['Limestone', 'Ewekoro/Sagamu, Obajana, Nkalagu, Ashaka, Sokoto', 'Opencast Quarrying', 'Portland cement manufacture & lime'],
        ['Coal', 'Enugu (Udi), Okaba (Kogi), Lafia-Obi', 'Underground Adit / Shaft', 'Thermal power, cement kilns, coke'],
        ['Tin & Columbite', 'Jos Plateau (Bukuru, Jos)', 'Opencast / Gravel Pumping', 'Tin-plating alloys; columbite heat steel'],
        ['Iron Ore', 'Itakpe, Agbaja (Kogi)', 'Opencast Mining', 'Blast-furnace steel smelting (Ajaokuta/Aladja)'],
      ],
    },
    diagram: {
      title: 'North–South Complementary Agro-Mineral Exchange',
      ascii: 'NORTH (Dry): Groundnut, Cotton, Millet, Onion, Cattle, Hides\n                  ||  (Rail & Trunk Highway Trade)  ||\nSOUTH (Humid): Cocoa, Palm Oil, Timber, Crude Oil, Cement, Kola',
      description: 'Climatic diversity encourages vigorous internal rail and road trade linking northern livestock/grains with southern tree crops and fuel.',
    },
    workedExamples: [
      {
        problem: 'Match three physical and human reasons why Cocoa thrives in Ondo/Osun States rather than Kano State.',
        steps: [
          '1. Moisture & Zero Harsh Drought: Cocoa demands 1,500–2,000 mm well-distributed annual rainfall; Kano suffers 7–8 dry Harmattan months.',
          '2. Shade & Calm Air: Young cocoa pods require forest canopy shade and protection against fierce drying winds.',
          '3. Deep Well-Drained Clay-Loam Forest Soils plus dense experienced rural harvesting labour.',
        ],
        answer: 'High humid forest rainfall (1,500+ mm), shade canopy, calm winds, and loamy soils',
      },
      {
        problem: 'State four major problems confronting Nigerian Crude Oil exploitation and three practical remedies.',
        steps: [
          'Problems: (1) Pipeline vandalism/oil theft; (2) Environmental oil spills destroying fishing creeks; (3) Gas flaring wasting energy; (4) Limited domestic refining capacity historically.',
          'Remedies: (1) Modular & world-scale local refineries (Port Harcourt, Warri, Dangote) to end fuel imports; (2) Enforce strict Gas-Flare-Out LNG & CNG power conversion; (3) Community surveillance & strict environmental remediation.',
        ],
        answer: 'Spills, flaring, theft & refining gaps — solved by local refining, LNG/CNG capture, and pipeline security',
      },
    ],
    keyPoints: [
      'Cocoa, Rubber, and Oil Palm anchor southern tree-crop belts; Groundnut, Cotton, and Millet anchor northern plains.',
      'Middle Belt (Benue/Niger) is Nigeria’s Yam, Rice, and Soya Food Basket.',
      'Drilling extracts Delta Oil; Opencast mines Jos Tin & Ewekoro Limestone; Shaft mines Enugu Coal.',
      'Itakpe Iron Ore and Obajana Limestone supply domestic heavy industry.',
      'Gas flaring waste and delta spills require urgent clean LNG capture and remediation.',
    ],
    topicSummary:
      'Nigeria pairs rich latitudinal agricultural belts with world-class hydrocarbons and industrial minerals, demanding diversification, local refining, and environmental cleanup.',
    practiceQuestions: [
      { question: 'Why is the Middle Belt often called Nigeria’s Food Basket?', answer: 'Transitional 1,000–1,400 mm rainfall and vast gentle plains grow Yams, Rice, Maize, Cassava, and Soybeans abundantly', explanation: 'Supports both southern root crops and northern grains simultaneously.' },
      { question: 'Which mining method extracts Limestone at Ewekoro and Tin on the Jos Plateau?', answer: 'Opencast (Open-pit) Surface Mining', explanation: 'Minerals lie close to surface after stripping thin overburden soil.' },
      { question: 'Name two states famous for Cocoa production and two for Groundnut production.', answer: 'Cocoa: Ondo and Osun; Groundnut: Kano and Jigawa', explanation: 'Reflects humid forest vs light sandy savanna soils.' },
      { question: 'What environmental harm results from Gas Flaring in the Niger Delta?', answer: 'Greenhouse warming, acid rain corroding roofs, crop scorching, and wasted electricity fuel', explanation: 'Converting flared gas into LNG or CNG turns waste into power.' },
      { question: 'Identify the primary raw mineral smelted from Itakpe deposits in Kogi State.', answer: 'Iron Ore', explanation: 'Feeds steel production facilities at Ajaokuta and Aladja.' },
      { question: 'State two ways Nigeria can curb post-harvest crop losses.', answer: 'Build solar cold-storage silos, rural feeder roads, and local fruit/tomato canning factories', explanation: 'Reduces spoilage and stabilizes farmer incomes.' },
    ],
  },
  {
    id: 'sss-geography-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'Second Term',
    order: 15,
    title: 'Soil Types and Environmental Hazards',
    summary:
      'Soil Horizons (A, B, C, D), Nigerian soil classes (Laterite, Sandy, Loamy, Alluvial), Leaching vs Eluviation, and hazards: Gully Erosion, Desertification, Flooding, and Oil Spills.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every slice of yam and grain of rice begins inside a fragile metre-thick skin covering Earth’s bedrock—Soil. Yet across Nigeria, ferocious August downpours slice catastrophic chasms through Anambra’s soft sandy hills (Gully Erosion), Sahara winds swallow northern Sahel farms (Desertification), and swollen rivers submerge floodplains (Flooding). Protecting topsoil means understanding soil profiles and stopping environmental hazards early.',
    definitions: [
      { term: 'Soil Profile & Horizons', meaning: 'Vertical cross-section exposing four distinct soil layers from surface downward: A (Topsoil/Humus), B (Subsoil), C (Weathered Regolith), and D/R (Solid Bedrock).' },
      { term: 'Leaching', meaning: 'Downward washing of soluble nutrients (Nitrates, Calcium, Potassium) from topsoil down into deep subsoil by heavy percolating rainwater—leaving red acidic Laterite.' },
      { term: 'Gully Erosion', meaning: 'Severe water erosion carving deep, steep-sided ravines across bare sandy hillsides—notorious in Anambra, Imo, Enugu, and Abia States.' },
      { term: 'Desertification', meaning: 'Progressive degradation of fertile dryland into barren desert margins across northern Sahel/Sudan states driven by drought, overgrazing, and tree cutting.' },
      { term: 'Soil Conservation', meaning: 'Sustainable farming practices—Terracing, Contour Ploughing, Cover Cropping, Afforestation, and Mulching—shielding topsoil against raindrop impact and wind.' },
    ],
    formulas: [
      { label: 'Five Soil-Forming Factors (CLORPT)', expression: 'Soil = f (Climate, Organisms/Biota, Relief/Slope, Parent Rock, Time)', notes: 'Climate (Rain + Heat) usually exerts the strongest influence!' },
      { label: 'Gully Control Strategy', expression: 'Contour Ploughing + Vetiver Grass Strips + Concrete Check-Dams + Afforestation', notes: 'Slows storm runoff velocity BEFORE gullies widen!' },
    ],
    sections: [
      {
        heading: 'Soil Horizons and Major Soil Zones of Nigeria',
        paragraphs: [
          'A standard Soil Profile descends cleanly: O/A-Horizon (dark fertile Topsoil rich in decaying Humus and plant roots), B-Horizon (dense reddish Subsoil accumulating washed clay and iron oxides via Illuviation), C-Horizon (coarse fragmented Parent Material), and D-Horizon (solid unweathered Bedrock).',
          'Across Nigeria, heavy humid South rains heavily leach nutrients leaving red acidic Ferralitic/Laterite Soils (though rich forest humus sustains cocoa while vegetation remains standing!). Central Nigeria rests on richer Ferruginous Tropical Soils, Northern Chad/Sokoto carry light Sandy Loams, and coastal Deltas/valleys hold dark fertile Hydromorphic Alluvial Soils!',
        ],
      },
      {
        heading: 'Nigeria’s Big Four Environmental Hazards & Remedies',
        paragraphs: [
          '1. Gully Erosion (Southeast Nigeria): Loose sandy Nanka/Benin formations stripped of tree roots collapse under intense tropical thunderstorms—fought with Gabion check-dams, Vetiver grass contour bands, and concrete storm channels.',
          '2. Desertification (Sahel North): Combated with Great Green Wall shelterbelts, rotational grazing, and clean LPG cooking fuel replacing firewood. 3. Urban/River Flooding: Prevented by clearing blocked gutters, stopping illegal wetland buildings, and controlled dam releases. 4. Oil Spills/Drought: Addressed via sensor leak containment and irrigation.',
        ],
      },
    ],
    typesList: [
      { name: 'Ferralitic (Humid Red Laterite)', description: 'Deep red iron/aluminium-rich southern soils heavily leached once forest canopy is cleared.', example: 'Ogun, Edo, Imo upland soils.' },
      { name: 'Ferruginous & Sandy Savanna Soils', description: 'Moderately leached red-brown loams in Middle Belt and light wind-drifted sandy soils in Kano/Sokoto.', example: 'Ideal for groundnut, millet, and yam mounds.' },
      { name: 'Alluvial & Hydromorphic Soils', description: 'Dark silt-rich periodically flooded soils along Niger–Benue floodplains and Delta swamps.', example: 'High-yield rice and sugarcane fadama valleys.' },
    ],
    characteristics: [
      'A-Horizon holds highest organic humus; B-Horizon holds accumulated leached clay/iron.',
      'Loam soil blends ideal ~40% Sand, 40% Silt, 20% Clay for drainage AND nutrient holding.',
      'Sheet erosion removes thin topsoil evenly invisibly; Gully erosion scars roads and houses.',
      'Laterite hardens like brick when baked exposed under tropical sun.',
    ],
    advantages: [
      'Contour ploughing and terracing cut runoff speed by >70% on hillsides.',
      'Afforestation windbreaks trap fertile silt and reverse Sahel dune advance.',
      'Fadama alluvial soils yield multiple dry-season irrigated vegetable harvests.',
    ],
    disadvantages: [
      'Unchecked Nanka/Agulu gullies swallow churches, roads, and ancestral compounds.',
      'Heavy leaching forces continuous compost or NPK fertilization on exposed tropical farms.',
      'Urban refuse dumped inside city drains causes recurring flash floods in Lagos, Ibadan, and Aba.',
    ],
    table: {
      title: 'Soil Conservation Methods Matched to Hazard',
      headers: ['Conservation Technique', 'How It Works', 'Hazard Prevented'],
      rows: [
        ['Contour Ploughing', 'Ploughing horizontally across slopes rather than straight downhill', 'Sheet & Rill Water Erosion'],
        ['Terracing', 'Carving flat stepped benches into steep mountainsides', 'Highland Gully Erosion & Landslides'],
        ['Shelterbelts (Windbreaks)', 'Planting dense rows of Neem/Acacia trees perpendicular to Harmattan', 'Wind Erosion & Desertification'],
        ['Cover Cropping & Mulching', 'Keeping soil shaded under melon/cowpea vines or dry straw', 'Raindrop Splash, Leaching & Moisture Loss'],
        ['Check-Dams & Gabions', 'Wire-stone barriers inside gullies to trap silt & slow floodwater', 'Deep Gully Expansion'],
      ],
    },
    diagram: {
      title: 'Standard Vertical Soil Profile (Horizons A to D)',
      ascii: ' [A-HORIZON] Dark Humus Topsoil + Roots (Zone of Eluviation / Leaching)\n [B-HORIZON] Reddish Clay/Iron Subsoil (Zone of Illuviation)\n [C-HORIZON] Coarse Shattered Weathered Rock Fragments\n [D-HORIZON] Solid Unbroken Parent Bedrock',
      description: 'Rain washes fine clay and minerals downward from A (Eluviation) to accumulate inside B (Illuviation).',
    },
    workedExamples: [
      {
        problem: 'Explain why clearing a Southern Nigerian Tropical Rainforest completely for open-field maize causes soil fertility to collapse within 3–4 years.',
        steps: [
          '1. Nutrient Location: In humid tropics, most nutrients sit inside living plants and thin decaying leaf humus (A-horizon), NOT deep bedrock.',
          '2. Intense Leaching & Baking: Removing canopy shade lets heavy 2,000 mm rains wash dissolved nitrates below crop root depth while fierce sun bakes exposed clay into hard Laterite.',
          '3. Sheet Erosion: Bare soil washes rapidly down gentle slopes.',
        ],
        answer: 'Canopy loss triggers rapid nutrient leaching, laterite baking, and sheet erosion',
      },
      {
        problem: 'Propose four integrated measures to halt advancing Desertification in Yobe and Katsina States.',
        steps: [
          '1. Afforestation & Shelterbelts: Plant drought-hardy Neem, Acacia, and Eucalyptus rows blocking Harmattan wind.',
          '2. Alternative Clean Fuel: Subsidize cooking gas (LPG) and solar stoves to replace rural firewood felling.',
          '3. Controlled Grazing & Ranches: End overgrazing trampling fragile grass roots.',
          '4. Drip Irrigation & Drought-Tolerant Mulching: Keep soil surface anchored year-round.',
        ],
        answer: 'Shelterbelt tree planting, clean LPG replacing fuelwood, controlled grazing, and mulching',
      },
    ],
    keyPoints: [
      'Four Soil Horizons: A (Topsoil/Humus), B (Subsoil), C (Weathered Rock), D (Bedrock).',
      'Leaching washes dissolved nutrients downward in high-rainfall zones, leaving acidic Laterite.',
      'Southeast Nigeria (Anambra/Imo) battles severe Gully Erosion; Sahel North battles Desertification.',
      'Contour ploughing, terracing, mulching, and shelterbelts conserve soil sustainably.',
      'Loam provides the best agricultural balance of drainage, aeration, and water retention.',
    ],
    topicSummary:
      'Understanding soil horizons, leaching, and Nigerian soil zones guides practical conservation engineering against gully erosion, desertification, floods, and spills.',
    practiceQuestions: [
      { question: 'Which Soil Horizon contains the richest humus and plant feeder roots?', answer: 'A-Horizon (Topsoil)', explanation: 'Decaying organic litter mixes continuously with weathered mineral grains near the surface.' },
      { question: 'Distinguish Eluviation from Illuviation inside a soil profile.', answer: 'Eluviation is washing OUT of fine clay/minerals from Horizon A; Illuviation is their accumulation IN Horizon B', explanation: 'Water moves particles downward between horizons.' },
      { question: 'Name two Nigerian states heavily impacted by devastating Gully Erosion.', answer: 'Anambra and Imo (also Enugu and Abia)', explanation: 'Loose sandy geological formations + intense rainstorms + hillside clearing trigger deep gullies.' },
      { question: 'How does Strip Cropping or Cover Cropping reduce water erosion?', answer: 'Dense ground leaves cushion raindrop impact and slow surface water runoff speed', explanation: 'Prevents splash detachment and traps loose silt.' },
      { question: 'What is Soil Texture?', answer: 'Relative proportion of Sand, Silt, and Clay mineral particles inside a soil sample', explanation: 'Balanced Sand-Silt-Clay mixtures form fertile Loams.' },
      { question: 'Identify two major human causes of Urban Flooding in cities like Lagos or Ibadan.', answer: 'Dumping solid refuse inside drainage gutters and building houses directly across natural river floodplains/wetlands', explanation: 'Blocks storm discharge corridors.' },
    ],
  },
  {
    id: 'sss-geography-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'Second Term',
    order: 16,
    title: 'Population Density and Urbanization',
    summary:
      'Computing Population Density, Birth/Death/Growth rates, Population Pyramids, Migration push-pull factors, Urbanization trends in Lagos/Kano, and Second Term review.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Over 220 million people call Nigeria home—making it Africa’s demographic giant! Yet people do not spread evenly across every square kilometre: Lagos squeezes thousands into compact high-rises while vast stretches of Borno or Niger lie sparsely settled. Population geography measures growth speeds, age pyramids, rural-to-urban migration, and the urgent housing/traffic strains of megacities.',
    definitions: [
      { term: 'Population Density', meaning: 'Average number of inhabitants living per square kilometre of land area (Total Population ÷ Land Area in km²).' },
      { term: 'Natural Increase Rate', meaning: 'Birth Rate minus Death Rate (usually expressed per 1,000 people or as a percentage) excluding migration.' },
      { term: 'Optimum vs Overpopulation', meaning: 'Optimum Population yields maximum income per head given available resources/technology; Overpopulation lowers living standards when people exceed resource capacity.' },
      { term: 'Push vs Pull Migration Factors', meaning: 'Push factors drive migrants out of villages (poverty, poor schools, banditry, soil exhaustion); Pull factors attract them to cities (factory jobs, universities, hospitals).' },
      { term: 'Urbanization & Megacity', meaning: 'Rising proportion of a nation’s population residing in towns and cities (a Megacity exceeds 10 million residents, such as Lagos!).' },
    ],
    formulas: [
      { label: 'Core Demographic Equations', expression: 'Density = Population ÷ Area (km²);   Natural Increase (/1000) = Crude Birth Rate − Crude Death Rate;   Net Migration = Immigrants − Emigrants', notes: 'Total Population Change = Natural Increase + Net Migration!' },
      { label: 'Dependency Ratio', expression: 'Dependency Ratio = [(Population 0–14 + Population 65+) ÷ Working Population 15–64] × 100', notes: 'Broad-base youth pyramids carry heavy school & healthcare dependency!' },
    ],
    sections: [
      {
        heading: 'Factors Explaining Uneven Population Distribution in Nigeria',
        paragraphs: [
          'Three dense Nigerian clusters stand out: Southwest (Lagos–Ibadan–Abeokuta commercial/cocoa core), Southeast (Onitsha–Owerri–Aba–Enugu trading & palm belt), and Central-North (Kano–Zaria–Sokoto historic irrigated emirate & cotton plains).',
          'Sparsely populated zones—like parts of the Niger Delta creeks, steep Mambilla slopes, the Middle Belt (historically hit by slave raids and river-blindness/tsetse belts), and arid Lake Chad fringes—lack flat fertile land, reliable roads, or healthy climates.',
        ],
      },
      {
        heading: 'Population Pyramids and Urbanization Pressures',
        paragraphs: [
          'Nigeria’s Population Pyramid forms a wide triangular base and narrow pointed top—signalling high birth rates and a huge youthful under-15 share requiring massive investments in schools, clinics, and future jobs! Contrast that with Japan or Germany’s bulging-middle / shrinking-base pyramid facing an ageing pension burden.',
          'Meanwhile, unchecked rural-to-urban drift packs millions into Lagos, Abuja, Port Harcourt, and Kano—generating urban sprawl, traffic gridlock, slums, housing deficits, and waste crises alongside vibrant markets and innovation. Countermeasures include rural electrification, agro-industrial hubs, and satellite new towns.',
        ],
      },
    ],
    typesList: [
      { name: 'Expansive Youth Pyramid (Developing)', description: 'Broad bottom (<15 yrs), rapid taper upward, rapid population growth.', example: 'Nigeria, Kenya, Ethiopia.' },
      { name: 'Stationary / Constrictive Pyramid (Developed)', description: 'Narrow base, rectangular middle, wider elderly cohorts above 65.', example: 'Germany, Japan, UK.' },
      { name: 'Types of Human Migration', description: 'Rural–Urban drift, Urban–Rural retirement, Seasonal nomadism, and International Brain Drain ("Japa").', example: 'Young graduates moving from rural towns to Lagos/Abuja or abroad.' },
    ],
    characteristics: [
      'Natural Increase excludes immigration/emigration; Population Growth includes both.',
      'High Population Density does NOT automatically mean Overpopulation (e.g., dense rich Netherlands vs poorer less-dense drylands!).',
      'Rural-urban migration often strips villages of young able-bodied farm workers.',
      'Censuses every 10 years provide vital baseline counts for hospital and school planning.',
    ],
    advantages: [
      'Large youthful labour force supplies huge domestic markets and digital workforce potential if educated.',
      'Cities concentrate specialized hospitals, universities, banks, and economies of scale.',
      'Remittances from urban/diaspora workers boost rural family incomes.',
    ],
    disadvantages: [
      'Megacity overcrowding creates traffic gridlock, slums, high rents, and waste crises.',
      'Excessive youth growth outpaces classroom, clinic, and formal job creation.',
      'Rural depopulation leaves elderly farmers struggling to plant food crops.',
    ],
    table: {
      title: 'Rural–Urban Migration: Push vs Pull Factors',
      headers: ['Push Factors (Leaving Rural Areas)', 'Pull Factors (Attracting to Cities)'],
      rows: [
        ['Lack of non-farm salaried jobs', 'Factories, banks, offices & higher wages'],
        ['Poor electricity, internet & bad roads', 'Reliable power hubs, bright lights & broadband'],
        ['Few secondary schools or specialist clinics', 'Universities, teaching hospitals & modern malls'],
        ['Soil exhaustion, drought & farmland disputes', 'Diverse trade opportunities & social freedom'],
      ],
    },
    diagram: {
      title: 'Expansive Youth Pyramid vs Ageing Constrictive Pyramid',
      ascii: '   NIGERIA (Expansive)               JAPAN (Ageing)\n         /\\                              [80+]\n        /  \\  65+                      [ 50-79 ]\n       /    \\  15-64                  [  25-49  ]\n      /______\\  0-14 (Broad Base)      [ 0-14 ] (Narrow Base)',
      description: 'Base width signals current birth rate; upper shoulder height reflects life expectancy.',
    },
    workedExamples: [
      {
        problem: 'Country X has population 45,000,000 across area 150,000 km². Crude Birth Rate = 38 per 1,000; Crude Death Rate = 12 per 1,000; Net Migration = −4 per 1,000. Compute Population Density, Natural Increase Rate, and Total Annual Growth Rate (%).',
        steps: [
          'Population Density = 45,000,000 ÷ 150,000 = 300 persons/km².',
          'Natural Increase Rate = 38 − 12 = 26 per 1,000 = 2.6% per year.',
          'Total Growth Rate = Natural Increase (26/1000) + Net Migration (−4/1000) = 22 per 1,000 = 2.2% per year.',
        ],
        answer: 'Density = 300 persons/km²; Natural Increase = 2.6%; Net Growth = 2.2%',
      },
      {
        problem: 'Explain four practical measures Nigerian State Governments can take to slow chaotic Rural-to-Urban migration into Lagos and Abuja.',
        steps: [
          '1. Rural Infrastructure: Extend reliable solar/grid power, tarred feeder roads, and clean water to rural LGAs.',
          '2. Agro-Processing Zones: Build cassava, rice, and tomato factories directly in rural producing areas to create local salaried jobs.',
          '3. Decentralize Universities & Hospitals: Site campuses and specialist clinics across medium towns.',
          '4. Improve Rural Farm Credit & Internet Access so youths build modern agribusinesses locally.',
        ],
        answer: 'Rural electrification/roads, rural agro-factories, decentralized campuses/hospitals, and modern farm credit',
      },
    ],
    keyPoints: [
      'Population Density = Total Population ÷ Land Area (km²).',
      'Natural Increase = Birth Rate − Death Rate; Total Growth adds Net Migration.',
      'Nigeria’s densely populated zones cluster in SW Lagos-Ibadan, SE Onitsha-Owerri, and North Kano.',
      'Expansive pyramids indicate rapid youth growth; constrictive pyramids show ageing societies.',
      'Rural development (power, roads, agro-factories) relieves megacity congestion.',
    ],
    topicSummary:
      'Demographic metrics, migration drivers, and age-sex pyramids reveal why populations concentrate unevenly and how rural investment balances megacity urban growth.',
    practiceQuestions: [
      { question: 'Calculate Population Density if 6,000,000 people inhabit a state measuring 20,000 km².', answer: '300 persons/km²', explanation: '6,000,000 ÷ 20,000 = 300 persons/km².' },
      { question: 'Why is Kano densely settled even though it lies inside Northern Nigeria’s dry Sudan Savanna?', answer: 'Fertile windblown loess plains, shallow groundwater irrigation, ancient trans-Saharan trade hub, and cottage industries', explanation: 'Human commerce and water management sustain high densities.' },
      { question: 'Give two Push factors driving young Nigerians out of rural villages.', answer: 'Lack of salaried industrial jobs and poor rural electricity/healthcare/roads', explanation: 'Push factors originate inside the home settlement.' },
      { question: 'What does a very wide bottom bar on a country’s Population Pyramid indicate?', answer: 'High Birth Rate creating a large dependent child population (0–14 years)', explanation: 'Requires heavy expansion of primary schools and pediatric healthcare.' },
      { question: 'Distinguish Optimum Population from Overpopulation.', answer: 'Optimum maximizes output/income per head for available resources; Overpopulation strains resources causing falling living standards', explanation: 'Depends on technology and resource productivity, not headcount alone.' },
      { question: 'Name three serious urban challenges facing Lagos as a West African megacity.', answer: 'Traffic congestion, housing deficits/slums, and storm drainage flooding / waste management', explanation: 'Rapid migration outpaces municipal infrastructure.' },
    ],
  },
];
