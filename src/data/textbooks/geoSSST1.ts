import type { ExtraSubjectTopic } from '../../types';

export const GEO_SSS_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'geo-1',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'First Term',
    order: 1,
    title: 'Earth Rotation, Revolution, Latitudes, Longitudes and Nigerian Time',
    summary:
      'Spherical Earth motions (Rotation vs Revolution), Parallels of Latitude, Meridians of Longitude, Great Circles, and Local/Standard Time zone calculations.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Why does Lagos celebrate noon roughly 50 minutes after Accra, while London winter afternoons grow dark at 4:00 p.m. when Nigerian June days last over 12 hours? Everything traces back to Earth’s slightly flattened spherical geometry, its 23½° axial tilt, its daily spin around its axis (Rotation), and its yearly orbit around the Sun (Revolution). Geography coordinates every spot on Earth cleanly through Latitudes and Longitudes.',
    definitions: [
      { term: 'Rotation of the Earth', meaning: 'Spinning of Earth on its tilted axis (23½° from vertical) from West to East once every 24 hours, causing day and night.' },
      { term: 'Revolution of the Earth', meaning: 'Elliptical orbit of Earth around the Sun once every 365¼ days (creating leap years and changing seasons alongside axial tilt).' },
      { term: 'Latitude (Parallel)', meaning: 'Angular distance North or South of the Equator (0°), measured along meridians up to 90°N and 90°S.' },
      { term: 'Longitude (Meridian)', meaning: 'Angular distance East or West of the Prime (Greenwich) Meridian (0°), ranging up to 180°E and 180°W.' },
      { term: 'Great Circle', meaning: 'Any circle whose plane slices directly through the centre of the Earth—including the Equator and every pair of opposite Meridians—providing the shortest air/sea route.' },
    ],
    formulas: [
      { label: 'Time vs Longitude Conversion', expression: '360° ÷ 24 hours = 15° per hour   ⟺   1° = 4 minutes of time', notes: 'East adds time (E.G.A. — East Gain Add); West subtracts time (W.L.S. — West Lose Subtract)!' },
      { label: 'North-South Ground Distance', expression: '1° of Latitude ≈ 111 km   ==>   Distance = (Latitude Difference in degrees) × 111 km', notes: 'Add latitudes in opposite hemispheres (N + S); subtract in the same hemisphere (N − N or S − S).' },
    ],
    sections: [
      {
        heading: 'Effects of Earth Rotation vs Earth Revolution',
        paragraphs: [
          'Rotation from West to East creates continuous alternating Day and Night, causes the Sun and stars to appear rising in the East and setting in the West, triggers daily ocean tides alongside lunar pull, and bends winds/ocean currents via the Coriolis Effect (right in Northern Hemisphere, left in Southern Hemisphere).',
          'Revolution tilted at 66½° to the orbital plane causes varying day-lengths and four distinct astronomical milestones: March 21 & September 23 Equinoxes (Sun overhead at Equator 0° — equal 12h day/12h night everywhere), June 21 Solstice (Sun overhead Tropic of Cancer 23½°N — longest day in Nigeria/Northern Hemisphere), and December 22 Solstice (Sun overhead Tropic of Capricorn 23½°S).',
        ],
      },
      {
        heading: 'Nigerian Standard Time and Great Circle Navigation',
        paragraphs: [
          'Because Earth spins 15° East every hour, Nigeria adopted West Africa Time (WAT = GMT + 1 hour), anchored on Longitude 15°E even though Nigeria lies largely between 3°E and 15°E.',
          'Meanwhile, international airlines fly curved arcs called Great Circles (such as Lagos straight toward Beijing over the Sahara/Central Asia rather than east along Latitude 6°N) because a Great Circle always traces the shortest spherical surface distance between any two cities.',
        ],
      },
    ],
    typesList: [
      { name: 'Important Parallels of Latitude', description: 'Equator (0°), Tropic of Cancer (23½°N), Tropic of Capricorn (23½°S), Arctic Circle (66½°N), Antarctic Circle (66½°S).', example: 'Nigeria spans roughly 4°N to 14°N inside the Tropics.' },
      { name: 'Key Meridians & Date Line', description: 'Prime Meridian (0° Greenwich) and International Date Line (~180° Pacific zig-zag).', example: 'Crossing 180° traveling Westward gains/skips one calendar day.' },
      { name: 'Solstices & Equinoxes', description: 'Quarterly orbital positions marking overhead Sun migrations between 23½°N and 23½°S.', example: 'Equinoxes bring equal 12-hour days globally.' },
    ],
    characteristics: [
      'Parallels of Latitude run East–West and shrink in circumference from Equator toward the Poles.',
      'Meridians of Longitude run North–South, all share equal length, and converge at both Poles.',
      'Every Meridian pair forms a Great Circle; ONLY the Equator is a Great Circle among Latitudes.',
      'Crossing the International Date Line West-to-East repeats a calendar day; East-to-West loses one.',
    ],
    advantages: [
      'Latitudes and Longitudes pinpoint ships, aircraft, and GPS locations anywhere on Earth to the metre.',
      'Standard Time zones unify national banking, flights, and broadcasts inside countries.',
      'Great Circle navigation minimizes fuel burn and flight hours on long-haul routes.',
    ],
    disadvantages: [
      'Standard Time differs slightly from true solar noon at extreme western or eastern borders (e.g., Lagos at 3°E vs 15°E WAT).',
      'Flat world maps inevitably distort Polar distances compared with globes.',
      'Crossing multiple time zones triggers jet lag in travellers.',
    ],
    table: {
      title: 'Latitude vs Longitude Comparison',
      headers: ['Property', 'Latitude (Parallels)', 'Longitude (Meridians)'],
      rows: [
        ['Direction Drawn', 'East–West horizontal lines', 'North–South vertical semi-circles'],
        ['Zero Reference Line', 'Equator (0°)', 'Prime / Greenwich Meridian (0°)'],
        ['Angular Range', '0° to 90° N or S', '0° to 180° E or W'],
        ['Line Lengths', 'Longest at Equator; shrink to point at Poles', 'All meridians equal (~20,000 km pole-to-pole)'],
        ['Primary Geographical Use', 'Determines climate belts & North-South distance', 'Determines Local Time & Time Zones'],
      ],
    },
    diagram: {
      title: 'Earth’s Key Latitudes and Inclined Axis',
      ascii: '       N Pole (90°N)  / Axis 23.5° tilt\n      Arctic (66.5°N)\n    Cancer (23.5°N) --- June 21 Overhead Sun\n  === EQUATOR (0°) === Great Circle (Mar 21 / Sep 23)\n   Capricorn (23.5°S) -- Dec 22 Overhead Sun\n      S Pole (90°S)',
      description: 'Solar zenith migrates annually strictly between Tropic of Cancer (23½°N) and Tropic of Capricorn (23½°S).',
    },
    workedExamples: [
      {
        problem: 'If it is 10:00 a.m. in London (0°), what is the local solar time in Lagos (3°E) and in Maiduguri (13°E)? What is Nigerian Standard Time (WAT)?',
        steps: [
          'Lagos difference from 0° = 3° East. Time = 3 × 4 minutes = 12 minutes.',
          'East Gain Add: Lagos local time = 10:00 a.m. + 12 min = 10:12 a.m.',
          'Maiduguri difference = 13° East => 13 × 4 min = 52 minutes => 10:52 a.m. local time.',
          'Standard Time (WAT at 15°E = GMT + 1 hour) across ALL of Nigeria = 11:00 a.m.',
        ],
        answer: 'Lagos local = 10:12 a.m.; Maiduguri local = 10:52 a.m.; Standard WAT = 11:00 a.m.',
      },
      {
        problem: 'Find the approximate surface distance due North from Warri (Lat 5°N) to Kano (Lat 12°N), and from Durban (30°S) to Cairo (30°N) along the same meridian.',
        steps: [
          'Warri to Kano (same N hemisphere -> subtract): 12° − 5° = 7°.',
          'Distance = 7 × 111 km = 777 km.',
          'Durban to Cairo (opposite hemispheres -> add): 30° + 30° = 60°.',
          'Distance = 60 × 111 km = 6,660 km.',
        ],
        answer: 'Warri–Kano = 777 km; Durban–Cairo = 6,660 km',
      },
    ],
    keyPoints: [
      'Rotation (24 h, W→E) causes day/night, Coriolis deflection, and apparent sun motion.',
      'Revolution (365¼ d) with 23½° tilt causes seasons and unequal day lengths.',
      '15° Longitude = 1 hour; 1° Longitude = 4 minutes (East Add, West Subtract).',
      '1° Latitude ≈ 111 km everywhere on Earth.',
      'Only the Equator and paired opposite Meridians are Great Circles.',
    ],
    topicSummary:
      'Earth’s rotation, revolution, latitudes, and longitudes govern global timekeeping, seasonal insolation, and great-circle navigation.',
    practiceQuestions: [
      { question: 'What causes the deflection of prevailing winds to the right in the Northern Hemisphere?', answer: 'Coriolis Force caused by Earth’s West-to-East Rotation', explanation: 'Earth’s spin creates an apparent lateral drift on moving air and ocean water.' },
      { question: 'Calculate local time at Cairo (30°E) when Accra (0°) is 2:00 p.m.', answer: '4:00 p.m.', explanation: '30° ÷ 15°/hr = 2 hours ahead (East Gain Add): 2:00 p.m. + 2 h = 4:00 p.m.' },
      { question: 'On which two dates of the year does the Sun stand directly overhead at the Equator?', answer: '21 March (Spring Equinox) and 23 September (Autumn Equinox)', explanation: 'Produces equal 12-hour days and nights across every latitude.' },
      { question: 'A football match kicks off at 8:00 p.m. in New York (75°W). What is the GMT time in London (0°)?', answer: '1:00 a.m. the next day', explanation: 'London is 75° East of New York => 75 ÷ 15 = 5 hours ahead => 8:00 p.m. + 5 h = 1:00 a.m.' },
      { question: 'Why is Tropic of Cancer (23½°N) NOT a Great Circle?', answer: 'Its plane does not slice through the centre of the Earth', explanation: 'It lies parallel north of the Equator and has a smaller radius.' },
      { question: 'Compute straight N-S distance between Town A (10°S) and Town B (15°N) on the same meridian.', answer: '2,775 km', explanation: '(10 + 15) × 111 km = 25 × 111 = 2,775 km.' },
    ],
  },
  {
    id: 'sss-geography-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'First Term',
    order: 2,
    title: 'Map Reading, Scales and Direction',
    summary:
      'Representative Fractions, Linear and Statement scales, Map Enlargement and Reduction, Compass Bearings, and 4-/6-Figure Grid References.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every topographic survey map condenses kilometres of rivers, highways, ridges, and villages onto a sheet of paper you can spread across a desk. Reading WAEC Ordinance Survey sheets accurately demands instant fluency converting map scales (e.g., 1:50,000), locating farms with 6-figure grid coordinates, and measuring True Bearings and Magnetic Variation.',
    definitions: [
      { term: 'Map Scale', meaning: 'Fixed mathematical ratio linking distance measured on paper to actual ground distance across Earth’s surface.' },
      { term: 'Representative Fraction (RF)', meaning: 'Unit-free ratio scale expressed as 1 : n (e.g., 1:50,000 means 1 cm on map = 50,000 cm = 0.5 km on ground).' },
      { term: 'Bearing', meaning: 'Horizontal angle measured clockwise in degrees (000° to 360°) from True North around to a destination point.' },
      { term: 'Grid Reference', meaning: 'Eastings-then-Northings coordinate pinpointing features on a squared topographic map (4-figure for square, 6-figure for exact point).' },
      { term: 'Conventional Signs (Legend)', meaning: 'Standardized map symbols (blue lines for rivers, red lines for trunk roads, crosses for churches) explained in the key.' },
    ],
    formulas: [
      { label: 'Scale Conversion Rule', expression: '1 km = 100,000 cm   ==>   RF 1 : 50,000  ≡  2 cm represents 1 km (or 1 cm = 0.5 km)', notes: 'Multiply map cm by denominator ÷ 100,000 to obtain ground km!' },
      { label: 'Map Enlargement & Reduction', expression: 'New Scale Denominator = Old Denominator ÷ Enlargement Factor   (e.g., 1:50,000 enlarged 2× becomes 1:25,000!)', notes: 'Wait: LARGER scale has SMALLER denominator (1:25,000 > 1:50,000)!' },
    ],
    sections: [
      {
        heading: 'Three Types of Map Scales and Enlargement/Reduction Rules',
        paragraphs: [
          'Maps display scales in three interchangeable ways: Statement ("2 cm to 1 km"), Representative Fraction ("1:50,000"), and Linear Bar Scale (graduated ruler with primary km right of zero and secondary metres left of zero—useful because it stays accurate even when photocopied!).',
          'When reducing a 1:50,000 map by half (factor 1/2), ground per cm DOUBLES, producing 1:100,000, and map Area shrinks to (1/2)² = 1/4 of original area! Conversely, enlarging 2× turns 1:50,000 into 1:25,000 and expands Area by 2² = 4×.',
        ],
      },
      {
        heading: 'Grid References and Forward/Back Bearings',
        paragraphs: [
          'Read Grid References strictly "Eastings FIRST, Northings SECOND" (along the corridor, then up the stairs!). A 4-figure grid (e.g., 4218) identifies a 1 km × 1 km box; splitting each square into tenths produces a precise 6-figure coordinate (e.g., 426183).',
          'Measure Bearings clockwise from 000° North using a 360° protractor. Forward Bearing and Back Bearing ALWAYS differ by exactly 180° (add 180° if Forward < 180°; subtract 180° if Forward ≥ 180°).',
        ],
      },
    ],
    typesList: [
      { name: 'Statement Scale', description: 'Expressed directly in plain words comparing map units to ground units.', example: '"1 cm represents 2 km".' },
      { name: 'Representative Fraction (RF)', description: 'Universal dimensionless ratio workable in centimetres, millimetres, or inches.', example: '1 : 50,000 or 1/50,000.' },
      { name: 'Linear (Graphic) Scale', description: 'Drawn graduated bar divided into Primary and Secondary segments.', example: 'Remains valid even after zooming or photocopying maps.' },
    ],
    characteristics: [
      'A Large-Scale map (1:10,000) shows a small area in rich detail; a Small-Scale map (1:1,000,000) covers an entire country lightly.',
      'Eastings always precede Northings in grid coordinates.',
      'Bearings always read three digits clockwise from North (e.g., East = 090°, South = 180°, NW = 315°).',
      'Grid-square area scales as the SQUARE of linear scale factor.',
    ],
    advantages: [
      'Topographic sheets allow civil engineers to route roads, dams, and pipelines before visiting rough bush.',
      'Linear scales prevent distortion errors when printing or enlarging sheets.',
      '6-figure grid references guide rescue teams and surveyors to exact metre squares.',
    ],
    disadvantages: [
      'Maps quickly go outdated as urban sprawl and new highways expand rapidly.',
      'Curved roads require thread/string or dividers to measure accurately.',
      'Magnetic North drifts slightly every year (magnetic declination change).',
    ],
    table: {
      title: 'Compass Points to 3-Figure Bearings',
      headers: ['Cardinal / Intercardinal Direction', 'Whole-Circle Bearing', 'Exact Back Bearing (+/− 180°)'],
      rows: [
        ['North (N)', '000° / 360°', '180° (South)'],
        ['North-East (NE)', '045°', '225° (SW)'],
        ['East (E)', '090°', '270° (West)'],
        ['South-East (SE)', '135°', '315° (NW)'],
        ['South-West (SW)', '225°', '045° (NE)'],
      ],
    },
    diagram: {
      title: '6-Figure Grid Reference Reading (Eastings -> Northings)',
      ascii: 'Northings\n 19 +-----------+\n    |     *     |  --> 6 tenths East of 42, 3 tenths North of 18\n 18 +-----------+\n    42          43  Eastings   ==> 6-Fig Grid = 426183',
      description: 'Subdivide the 1 km grid square mentally into tenths horizontally (Eastings) first, then vertically (Northings).',
    },
    workedExamples: [
      {
        problem: 'On a 1:50,000 topographic map, a straight highway measures 14.4 cm. (a) Convert 1:50,000 into a Statement Scale in km. (b) Find actual ground distance. (c) If the map is enlarged 2 times, state the new RF scale.',
        steps: [
          '(a) 50,000 cm ÷ 100,000 cm/km = 0.5 km => Statement Scale: "1 cm represents 0.5 km" (or 2 cm to 1 km).',
          '(b) Ground distance = 14.4 cm × 0.5 km/cm = 7.2 km.',
          '(c) Enlarging 2 times halves the denominator: 50,000 ÷ 2 = 25,000 => New Scale = 1:25,000.',
        ],
        answer: '(a) 1 cm to 0.5 km; (b) 7.2 km; (c) New RF = 1:25,000',
      },
      {
        problem: 'A surveyor observes Point B from Town A on a Forward Bearing of 115°. Find the Back Bearing from Point B back to Town A.',
        steps: [
          'Since Forward Bearing 115° < 180°, add 180°.',
          'Back Bearing = 115° + 180° = 295° (roughly WNW).',
        ],
        answer: 'Back Bearing = 295°',
      },
    ],
    keyPoints: [
      'RF 1:50,000 means 1 cm equals 0.5 km (or 2 cm = 1 km).',
      'Smaller denominator = Larger scale = Greater ground detail.',
      'Always read Eastings FIRST, Northings SECOND.',
      'Linear bar scales stay accurate even when map pages are photocopied.',
      'Back Bearing = Forward Bearing ± 180°.',
    ],
    topicSummary:
      'Map reading converts paper measurements into true distances, precise grid locations, and compass bearings through standardized scales and legends.',
    practiceQuestions: [
      { question: 'Convert the Statement Scale "1 cm represents 3 km" into a Representative Fraction (RF).', answer: '1 : 300,000', explanation: '3 km × 100,000 cm/km = 300,000 cm.' },
      { question: 'Which map shows greater building detail: 1:25,000 or 1:250,000?', answer: '1:25,000', explanation: 'Smaller denominator means a larger scale zooming closer onto ground features.' },
      { question: 'On a 1:100,000 map, a farm plot measures 3 cm by 4 cm. Calculate its actual area in km².', answer: '12 km²', explanation: '1 cm = 1 km -> Ground plot is 3 km × 4 km = 12 km².' },
      { question: 'If a road bearing from A to B is 245°, find the Back Bearing from B to A.', answer: '065°', explanation: 'Since 245° > 180°, subtract 180°: 245° − 180° = 065°.' },
      { question: 'Why is a Linear Scale preferred over a Statement Scale when shrinking maps?', answer: 'The drawn bar shrinks proportionally alongside the map features automatically', explanation: 'Typed text like "1 cm = 1 km" becomes false once printed smaller.' },
      { question: 'What is the rule of thumb for reading 4-figure and 6-figure Grid References?', answer: 'Read Eastings (vertical lines numbered left-to-right) first, then Northings (bottom-to-top)', explanation: 'Standard "along the corridor, up the stairs" order prevents swapped coordinates.' },
    ],
  },
  {
    id: 'sss-geography-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'First Term',
    order: 3,
    title: 'Contours, Relief and Cross-Sections',
    summary:
      'Interpreting contour patterns (ridges, valleys, spurs, cols, escarpments), drawing cross-sectional profiles, intervisibility, and Gradient calculations.',
    readMinutes: 17,
    notes: [],
    introduction:
      'A map sheet is completely flat, yet Nigeria’s landscape rises across the Jos Plateau, plunges along river gorges, and sweeps across rolling escarpments around Enugu. Cartographers draw brown Contour Lines connecting points of equal elevation above mean sea level—turning flat paper into an exact three-dimensional terrain guide for roads, dams, and military visibility.',
    definitions: [
      { term: 'Contour Line', meaning: 'Imaginary brown line drawn on a map joining places of identical height (elevation) above sea level.' },
      { term: 'Vertical Interval (V.I.)', meaning: 'Constant elevation gap between two adjacent contour lines (commonly 50 ft or 20 m on WAEC maps).' },
      { term: 'Gradient', meaning: 'Steepness of slope expressed as ratio 1 : n = Vertical Interval (rise) divided by Horizontal Equivalent (run) in matching units.' },
      { term: 'Cross-Section (Profile)', meaning: 'Side-view silhouette slicing vertically between two map points A and B to reveal peaks, valleys, and intervisibility.' },
      { term: 'Intervisibility', meaning: 'Whether an observer standing at Point A can see Point B directly without a higher ridge or convex bulge blocking line-of-sight.' },
    ],
    formulas: [
      { label: 'Slope Gradient Formula', expression: 'Gradient = Vertical Interval (m) ÷ Horizontal Distance (m)   expressed as  1 : n', notes: 'Convert BOTH height difference and horizontal distance into METRES before dividing!' },
      { label: 'Horizontal Equivalent (HE)', expression: 'Closely packed contours = Small HE (Steep Slope);   Widely spaced contours = Large HE (Gentle Slope)', notes: 'Touching or merging contours indicate a Vertical Cliff or Waterfall!' },
    ],
    sections: [
      {
        heading: 'Recognizing Classic Relief Landforms from Contours',
        paragraphs: [
          'Distinguishing a Valley from a Spur is the #1 WAEC mapwork test! Both use V-shaped contour bends: a River Valley has the V pointing UPHILL toward HIGHER elevation values (often carrying a blue river inside), whereas a Spur (hillside projection) points DOWNHILL toward LOWER elevation values.',
          'Look closely at slope shapes too: Concave slopes space contours widely near the bottom and pack tightly near the top; Convex slopes pack tightly near the bottom and open gently near the summit; Scarps/Escarpments combine one steep scarp face with one long gentle dip slope!',
        ],
      },
      {
        heading: 'Drawing Cross-Sections and Vertical Exaggeration',
        paragraphs: [
          'Place a straight paper strip cleanly between Point A and Point B, tick every intersecting contour with its height, transfer ticks onto a vertical graph scaled evenly (e.g., 1 cm = 100 m), plot dots, and join with a smooth freehand hill/valley curve (never jagged straight rulers!).',
          'Check Intervisibility on the drawn profile by ruling a straight sightline connecting A to B: if NO hill crest protrudes above your sightline, A and B are Intervisible (even across concave slopes!). Convex slopes hide base-to-summit sightlines.',
        ],
      },
    ],
    typesList: [
      { name: 'Conical Hill & Plateau', description: 'Hill shows tight concentric rings rising to a small summit; Plateau shows concentric steep rims encircling a broad flat top.', example: 'Jos Plateau and Biu Plateau flat tablelands.' },
      { name: 'Col (Saddle) & Pass', description: 'Col is a high dip between two adjacent peaks; a Pass (Gap) is a deeper lowland corridor carrying roads/rail through mountain ranges.', example: 'Kano–Lagos rail corridors exploit low valleys/passes.' },
      { name: 'Escarpment (Cuesta)', description: 'Asymmetric ridge with steep tight contours on the scarp face and wide contours along the dip slope.', example: 'Udi–Nsukka Escarpment in Enugu State.' },
    ],
    characteristics: [
      'Contours NEVER cross each other except in rare overhanging cliffs.',
      'Closed loops rising inward mark hills; tick-marked inward loops mark depressions.',
      'Gradient 1:5 is far steeper than 1:40.',
      'Horizontal Equivalent shrinks as slopes steepen.',
    ],
    advantages: [
      'Delivers exact mathematical elevations unlike vague hachures or hill-shading.',
      'Identifies floodplains, ideal dam reservoir choke-points, and low-gradient rail alignments.',
      'Tests radio tower and lookout post Intervisibility before expensive construction.',
    ],
    disadvantages: [
      'Small bumps or gullies shorter than the Vertical Interval vanish unseen between contours.',
      'Steep crowded cliffs make tight contour numbers illegible.',
      'Requires practice to visualize Concave vs Convex slope direction quickly.',
    ],
    table: {
      title: 'Contour Pattern Identification Guide',
      headers: ['Landform', 'Contour Spacing & Shape', 'Elevation Clues'],
      rows: [
        ['Conical Hill', 'Even concentric circular loops', 'Values increase cleanly toward centre'],
        ['Valley vs Spur', 'V-shaped bends in contours', 'Valley V points to HIGHER heights; Spur V points to LOWER heights'],
        ['Cliff / Waterfall', 'Contours touch or merge into one line', 'Sudden huge drop across zero horizontal width'],
        ['Concave Slope', 'Wide at bottom, tight near top', 'Allows intervisibility between top and base'],
        ['Convex Slope', 'Tight at bottom, wide near top', 'Blocks intervisibility between top and base'],
      ],
    },
    diagram: {
      title: 'Concave vs Convex Slope Profiles',
      ascii: 'Concave Slope (Intervisible):      Convex Slope (Blocked Sight):\n  \\                                     ___\n   \\___                                    \\\n       \\______                              \\  (bulge hides base)',
      description: 'Concave curves dip inward allowing uninterrupted sightlines; convex bulges curve outward hiding lower slopes.',
    },
    workedExamples: [
      {
        problem: 'Point X sits on contour 150 m and Point Y sits on contour 450 m. On a 1:50,000 map, straight distance XY measures 6 cm. Calculate the average Gradient from X to Y.',
        steps: [
          'Vertical Interval (Rise) = 450 m − 150 m = 300 m.',
          'Horizontal Distance on 1:50,000 map (where 1 cm = 0.5 km): 6 cm × 0.5 km = 3 km.',
          'Convert Horizontal Distance to METRES: 3 km × 1,000 = 3,000 m.',
          'Gradient = 300 m ÷ 3,000 m = 1 / 10, written cleanly as 1 : 10.',
        ],
        answer: 'Gradient = 1 : 10 (rises 1 m vertically for every 10 m horizontally)',
      },
      {
        problem: 'On a cross-section, Horizon Scale is 1:50,000 (1 cm = 500 m) while Vertical Scale is 1 cm = 50 m. Compute the Vertical Exaggeration (VE).',
        steps: [
          'Vertical Exaggeration = Horizontal Scale Denominator ÷ Vertical Scale Denominator.',
          'Vertical Scale 1 cm = 50 m = 5,000 cm => RF 1:5,000.',
          'VE = 50,000 ÷ 5,000 = 10 times.',
        ],
        answer: 'Vertical Exaggeration = 10×',
      },
    ],
    keyPoints: [
      'Gradient MUST convert both Vertical Rise and Horizontal Run into matching units (metres).',
      'Valley contours bend toward HIGHER heights; Spur contours bend toward LOWER heights.',
      'Tight contours = Steep slope; Wide contours = Gentle slope.',
      'Convex slopes block Intervisibility; Concave slopes permit Intervisibility.',
      'Vertical Exaggeration = Horizontal Scale ÷ Vertical Scale.',
    ],
    topicSummary:
      'Contours express terrain height mathematically, enabling cross-sections, gradient calculations, landform reading, and intervisibility checks across topographic maps.',
    practiceQuestions: [
      { question: 'Calculate Gradient if elevation rises from 200 m to 600 m over a horizontal ground distance of 4 km.', answer: '1 : 10', explanation: 'Rise = 400 m; Run = 4,000 m => 400/4,000 = 1:10.' },
      { question: 'How do you distinguish a River Valley from a Spur on an unlabelled contour map?', answer: 'Valley V-bends point toward HIGHER contour values; Spur V-bends point toward LOWER values', explanation: 'Water flows downhill out of the V opening into lower elevations.' },
      { question: 'Which slope type normally blocks Intervisibility between its summit and valley floor?', answer: 'Convex slope', explanation: 'Its outward middle bulge interrupts the straight line of sight.' },
      { question: 'What landform is represented when three contour lines merge together across a blue river line?', answer: 'A Waterfall (or steep rapid / river cliff)', explanation: 'Contours touching signify near-vertical drop.' },
      { question: 'Which gradient is steeper for a lorry to climb: 1:8 or 1:25?', answer: '1 : 8', explanation: 'Rising 1 m in just 8 m forward distance is over three times steeper than 1 in 25.' },
      { question: 'State the difference between Spot Height and Bench Mark on a map.', answer: 'Spot Height is a dot showing exact ground elevation; Bench Mark (BM) is a surveyed mark cut into a wall/pillar', explanation: 'Trigonometrical stations (triangle) mark prominent hill peaks.' },
    ],
  },
  {
    id: 'sss-geography-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'First Term',
    order: 4,
    title: 'Rock Types (Igneous, Sedimentary, Metamorphic)',
    summary:
      'Origin, texture, crystal structure, economic importance, and rock-cycle transformation across Igneous, Sedimentary, and Metamorphic rock families.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Nigeria’s basement hills around Abeokuta and Jos, coal seams in Enugu, limestone quarries at Ewekoro and Obajana, and Niger Delta petroleum reservoirs all reflect three vast geological rock families. Rocks record billions of years of cooling magma, ancient ocean mud layers, and crushing tectonic pressure—cycling endlessly inside Earth’s Rock Cycle.',
    definitions: [
      { term: 'Rock', meaning: 'Naturally occurring solid aggregate composed of one or more mineral grains forming Earth’s outer crust.' },
      { term: 'Igneous Rock', meaning: 'Crystalline primary rock formed directly by cooling and solidification of molten magma underground (Plutonic) or lava at Earth’s surface (Volcanic).' },
      { term: 'Sedimentary Rock', meaning: 'Layered secondary rock created by deposition, compaction, and cementation of rock fragments, chemical salts, or organic shells.' },
      { term: 'Metamorphic Rock', meaning: 'Transformed rock formed when existing Igneous or Sedimentary rocks undergo intense subterranean heat and pressure without completely melting.' },
      { term: 'Stratification', meaning: 'Distinct horizontal bedding planes separating successive layers deposited inside Sedimentary rocks.' },
    ],
    formulas: [
      { label: 'Cooling Rate vs Crystal Size Rule', expression: 'Slow Underground Cooling (Intrusive/Plutonic) -> LARGE visible crystals (Granite)\nRapid Surface Cooling (Extrusive/Volcanic) -> TINY / Glassy crystals (Basalt, Obsidian)', notes: 'Always match cooling speed directly to crystal size!' },
      { label: 'Classic Metamorphic Pairings', expression: 'Limestone + Heat/Pressure -> Marble;   Sandstone -> Quartzite;   Shale/Clay -> Slate;   Granite -> Gneiss', notes: 'WAEC objective favourite!' },
    ],
    sections: [
      {
        heading: 'Igneous vs Sedimentary vs Metamorphic Characteristics',
        paragraphs: [
          'Igneous rocks are crystalline, hard, non-stratified, and totally devoid of fossils (molten heat destroys organic life). Granite forms huge intrusive batholiths (Olumo Rock, Zuma Rock inselbergs), while dark Basalt spreads across Biu Plateau lava flows.',
          'Sedimentary rocks (Sandstone, Shale, Limestone, Coal) are laid down horizontally in bedding planes, often preserve plant/animal fossils, hold porous oil/gas and groundwater aquifers, and form softer ridges eroded easily into valleys.',
        ],
      },
      {
        heading: 'The Rock Cycle and Economic Wealth of Rocks in Nigeria',
        paragraphs: [
          'Through the Rock Cycle, uplifted Granite weathers into sand carried to the sea, compresses into Sandstone, cooks deep underground into Quartzite, or melts completely back into Magma! No rock type is permanently static.',
          'Economically, Nigerian Sedimentary basins yield Crude Oil & Natural Gas (Niger Delta), Coal (Enugu), and Limestone for cement (Ewekoro, Sokoto, Gboko), while Igneous/Metamorphic Basement Complex belts yield Tin & Columbite (Jos), Gold (Ilesa/Zamfara), Marble (Jakura), and crushed road granite.',
        ],
      },
    ],
    typesList: [
      { name: 'Intrusive & Extrusive Igneous', description: 'Plutonic Granite (coarse crystals deep underground) vs Volcanic Basalt (fine-grained surface lava).', example: 'Olumo Rock granite vs Biu Plateau basalt.' },
      { name: 'Mechanically, Organically & Chemically Formed Sedimentary', description: 'Clastic Sandstone/Shale, Organic Coal/Chalk/Coral Limestone, Chemical Rock Salt/Gypsum.', example: 'Enugu sub-bituminous Coal and Niger Delta Shales.' },
      { name: 'Thermal & Regional Metamorphic', description: 'Foliated Slate/Schist/Gneiss and non-foliated Marble/Quartzite.', example: 'Jakura Marble used for tiles and cement.' },
    ],
    characteristics: [
      'Igneous rocks lack bedding planes and NEVER contain fossils.',
      'Sedimentary rocks exhibit clear strata (bedding planes) and frequently contain fossils.',
      'Metamorphic rocks become denser, harder, and more crystalline than their parent rock.',
      'Porous Sandstone and jointed Limestone act as prime groundwater and petroleum traps.',
    ],
    advantages: [
      'Supplies essential raw minerals: limestone for cement, coal/crude oil for energy, tin/iron ore for industry.',
      'Hard granite and basalt provide durable ballast and asphalt aggregate for highways.',
      'Weathering of dark basaltic lavas creates extraordinarily fertile volcanic soils.',
    ],
    disadvantages: [
      'Hard crystalline Basement rocks hinder deep railway cuts and borehole drilling.',
      'Unregulated rock blasting and quarry dust cause respiratory illness and vibrations.',
      'Limestone karst dissolution triggers sinkholes and underground roof collapses.',
    ],
    table: {
      title: 'Three Main Rock Classes Compared',
      headers: ['Feature', 'Igneous Rocks', 'Sedimentary Rocks', 'Metamorphic Rocks'],
      rows: [
        ['Origin', 'Solidified magma / lava', 'Compacted sediments / fossils / salts', 'Heat & pressure altered parent rocks'],
        ['Structure', 'Crystalline, massive, jointed', 'Stratified in clear bedding planes', 'Foliated bands or dense interlocked crystals'],
        ['Fossils Present?', 'NEVER', 'Frequently YES', 'Rarely (mostly destroyed by heat)'],
        ['Permeability', 'Impermeable (except joints)', 'Often porous & permeable', 'Generally very dense & impermeable'],
        ['Nigerian Examples', 'Granite, Basalt, Gabbro', 'Sandstone, Limestone, Coal, Shale', 'Marble, Gneiss, Slate, Quartzite'],
      ],
    },
    diagram: {
      title: 'The Continuous Rock Cycle',
      ascii: '   [MAGMA] ---(Cooling)---> [IGNEOUS ROCK]\n      ^                        |\n  (Melting)          (Weathering & Lithification)\n      |                        v\n[METAMORPHIC] <---(Heat/Press)--- [SEDIMENTARY ROCK]',
      description: 'Every rock class can transform into another across geological time through uplift, erosion, burial, pressure, or melting.',
    },
    workedExamples: [
      {
        problem: 'Explain why fossils and oil reservoirs occur commonly inside Sedimentary rocks of the Niger Delta rather than inside Granite outcrops of Northern/Western Nigeria.',
        steps: [
          'Granite crystallizes from molten magma exceeding 800°C—vaporizing any plants, shells, or marine plankton instantly.',
          'Sedimentary rocks accumulate gently under cool river deltas, swamps, and shallow seas where dead marine organisms get buried quickly under anoxic mud without oxygen decay.',
          'Over millions of years, deep pressure cooks organic matter gently into hydrocarbons trapped inside porous Sandstone reservoirs under impermeable Shale cap-rocks.',
        ],
        answer: 'Cool layered marine burial preserves organics and porosity; magma heat destroys them completely',
      },
      {
        problem: 'Match four parent rocks to their Metamorphic transformations: Limestone, Sandstone, Shale, Granite.',
        steps: [
          'Limestone recrystallizes under heat/pressure -> Marble.',
          'Sandstone fuses quartz grains tightly -> Quartzite.',
          'Shale / Mudstone compresses along parallel cleavage planes -> Slate.',
          'Granite minerals stretch into dark-and-light bands -> Gneiss.',
        ],
        answer: 'Limestone->Marble; Sandstone->Quartzite; Shale->Slate; Granite->Gneiss',
      },
    ],
    keyPoints: [
      'Igneous rocks form from magma/lava; slow cooling creates coarse Granite, fast cooling creates fine Basalt.',
      'Sedimentary rocks are stratified, non-crystalline, and host fossils, coal, limestone, and petroleum.',
      'Metamorphic rocks form from heat and pressure WITHOUT full melting.',
      'Limestone -> Marble; Sandstone -> Quartzite; Shale -> Slate; Granite -> Gneiss.',
      'The Rock Cycle links melting, weathering, compaction, and metamorphism continuously.',
    ],
    topicSummary:
      'Igneous, Sedimentary, and Metamorphic rocks reflect Earth’s internal fire and surface erosion, supplying Nigeria’s soils, minerals, energy reserves, and construction materials.',
    practiceQuestions: [
      { question: 'Why does Plutonic Granite possess larger mineral crystals than Volcanic Basalt?', answer: 'Granite cooled slowly deep underground giving crystals ample time to grow large', explanation: 'Extrusive basalt lava cools rapidly in cool air/water.' },
      { question: 'Which sedimentary rock is mined commercially at Enugu and at Ewekoro respectively?', answer: 'Coal at Enugu; Limestone at Ewekoro (Ogun State)', explanation: 'Enugu coal is organically formed; Ewekoro limestone supports cement manufacturing.' },
      { question: 'What metamorphic rock forms when Sandstone undergoes intense heat and pressure?', answer: 'Quartzite', explanation: 'Individual quartz sand grains fuse into ultra-hard crystalline rock.' },
      { question: 'State two visible characteristics separating Sedimentary rocks from Igneous rocks.', answer: 'Presence of horizontal layers (strata) and presence of fossils', explanation: 'Igneous rocks are massive crystalline structures without fossils.' },
      { question: 'Name the three modes of Sedimentary rock formation.', answer: 'Mechanical (Clastic), Organic, and Chemical formation', explanation: 'Examples: Sandstone (mechanical), Coal (organic), Rock Salt (chemical).' },
      { question: 'Why do oil companies drill primarily into Sedimentary basins rather than Igneous shields?', answer: 'Organic source plankton and porous reservoir traps form strictly inside sedimentary strata', explanation: 'Basement igneous rocks lack both hydrocarbon source matter and primary pore space.' },
    ],
  },
  {
    id: 'sss-geography-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'First Term',
    order: 5,
    title: 'Weathering and Mass Movement',
    summary:
      'Mechanical (Exfoliation, Frost Action), Chemical (Carbonation, Oxidation, Hydrolysis), and Biological Weathering vs Mass Wasting (Soil Creep, Mudflows, Landslides).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Even towering granite domes eventually crumble into sandy soil, and limestone caves dissolve mysteriously underground. Unlike Erosion—which requires moving water, wind, or ice to carry debris away—Weathering breaks rocks down IN SITU (right where they stand), preparing loose regolith that gravity later pulls downhill as Mass Movement.',
    definitions: [
      { term: 'Weathering', meaning: 'Physical disintegration and chemical decomposition of solid rocks in situ (without transportation) due to weather, water, and living organisms.' },
      { term: 'Mechanical (Physical) Weathering', meaning: 'Breaking rock into smaller fragments without altering its chemical mineral composition (e.g., thermal exfoliation, frost shattering).' },
      { term: 'Chemical Weathering', meaning: 'Mineral alteration where rainwater, weak carbonic acid, and oxygen dissolve or transform rock compounds into clay and soluble salts.' },
      { term: 'Exfoliation (Onion-Skin Peeling)', meaning: 'Mechanical peeling of curved outer granite shells in arid/savanna zones caused by repeated scorching daytime expansion and cold nighttime contraction.' },
      { term: 'Mass Movement (Mass Wasting)', meaning: 'Downslope sliding, creeping, or flowing of weathered soil and rock debris driven directly by Gravity, often lubricated by heavy rain.' },
    ],
    formulas: [
      { label: 'Carbonation Reaction (Limestone)', expression: 'H₂O + CO₂ -> H₂CO₃ (Carbonic Acid)  +  CaCO₃ (Limestone)  ==>  Ca(HCO₃)₂ (Soluble Calcium Bicarbonate)', notes: 'Explains sinkholes, limestone pavements, and stalactites!' },
      { label: 'Slope Stability Condition', expression: 'Gravity Downslope Force > Internal Soil Friction/Cohesion   ==>   Slope Failure (Landslide / Mudflow)', notes: 'Heavy rain increases soil weight AND reduces friction simultaneously!' },
    ],
    sections: [
      {
        heading: 'Weathering Processes Across Climate Belts',
        paragraphs: [
          'Mechanical weathering dominates hot deserts and high mountains lacking dense moisture: Exfoliation peels granite domes like onions in Kano/Bauchi outcrops, while Frost Action (Freeze-Thaw) widens cracks by expanding frozen water 9% inside alpine fissures.',
          'Chemical weathering peaks in hot, humid Equatorial rainforests (like Southern Nigeria) because warmth speeds up reactions and abundant rainfall supplies Carbonic Acid! Oxidation rusts iron-rich rocks red into tropical Laterite soils, Hydrolysis converts feldspar inside granite into soft kaolin clay, and Solution dissolves rock salt completely.',
        ],
      },
      {
        heading: 'Slow vs Rapid Mass Movement (Gravity Flows)',
        paragraphs: [
          'Even without sudden storms, Soil Creep pushes hilltop turf imperceptibly centimetre-by-centimetre downhill every wetting-drying cycle—tilting fence posts, curving tree trunks at their base, and bulging stone walls!',
          'Rapid failures—Rockfalls, Mudflows (wet volcanic/clay slurries), and Landslides/Slumps—strike after saturating monsoon rains, road undercutting, or hillside deforestation, destroying highways and burying settlements in seconds.',
        ],
      },
    ],
    typesList: [
      { name: 'Mechanical Processes', description: 'Thermal Exfoliation, Frost Action (Freeze-Thaw), Pressure Release Unloading, and Salt Crystallization.', example: 'Piles of angular scree at cliff bases.' },
      { name: 'Chemical Processes', description: 'Carbonation, Oxidation, Hydrolysis, Hydration, and Solution.', example: 'Red rust stains on exposed ironstone road cuts.' },
      { name: 'Mass Wasting Categories', description: 'Slow (Soil Creep, Solifluction) vs Rapid (Earthflow, Mudflow, Landslide, Rockfall).', example: 'Curved lower tree trunks indicate slow Soil Creep.' },
    ],
    characteristics: [
      'Weathering produces loose regolith IN SITU; Erosion adds transport.',
      'Chemical weathering accelerates with higher temperature AND higher rainfall.',
      'Biological weathering combines mechanical root-wedging with acidic humic secretions.',
      'Gravity is the universal driver of all Mass Movement.',
    ],
    advantages: [
      'Creates fertile agricultural topsoil from barren solid bedrock.',
      'Concentrates tropical bauxite and kaolin clays via chemical leaching.',
      'Forms dramatic granite inselbergs and limestone caves boosting tourism.',
    ],
    disadvantages: [
      'Landslides and mudflows bury villages and sever mountain highways.',
      'Chemical acid rain pits marble monuments and corrodes limestone foundations.',
      'Soil creep topples utility poles, fences, and hillside house walls.',
    ],
    table: {
      title: 'Mechanical Weathering vs Chemical Weathering',
      headers: ['Aspect', 'Mechanical Weathering', 'Chemical Weathering'],
      rows: [
        ['Chemical Composition', 'Unchanged (still same minerals)', 'Altered into new minerals (e.g., Clay, Rust)'],
        ['Dominant Climates', 'Hot Deserts & Cold High Mountains', 'Hot, Humid Tropical / Equatorial zones'],
        ['Key Agents', 'Temperature swings, Ice expansion, Plant roots', 'Rainwater, Carbonic Acid (CO₂), Oxygen'],
        ['Resulting Debris', 'Angular gravel, scree, exfoliated boulders', 'Fine clay, red laterite, dissolved ions'],
      ],
    },
    diagram: {
      title: 'Visible Evidence of Slow Soil Creep on a Hillside',
      ascii: '   Fence Tilted     Curved Tree Trunk      Wall Bulge\n       /                 ( )                  |\n      /                   |    Soil Slides    |--> Debris\n  ---/--------------------\\-------------------|-----\n  Slope Moves Downhill Year by Year',
      description: 'Slow downward drift bends fence posts, curves growing trees near ground level, and creates terracettes across pastures.',
    },
    workedExamples: [
      {
        problem: 'Why does Chemical Weathering proceed much faster in Calabar (Equatorial Rainforest) than in Sokoto (Semi-Arid Sudan Savanna)?',
        steps: [
          'Chemical reactions (Hydrolysis, Carbonation, Oxidation) require liquid WATER as a solvent and reactant.',
          'Calabar receives >2,500 mm annual rain plus high temperatures (>26°C year-round), whereas Sokoto stays dry for 7–8 months.',
          'Calabar’s lush decaying forest litter also adds abundant humic and carbonic acids into percolating groundwater.',
        ],
        answer: 'Abundant moisture, sustained heat, and organic acids accelerate chemical reactions continuously in Calabar',
      },
      {
        problem: 'Identify three human triggers that turn a stable forested hillside into a dangerous Landslide zone during August rains.',
        steps: [
          '1. Deforestation / bush clearing removes binding tree roots and eliminates leaf interception.',
          '2. Undercutting the slope toe during careless road/quarry excavation removes physical bottom support.',
          '3. Leaking septic/drainage pipes saturate clay layers, multiplying weight while eliminating friction.',
        ],
        answer: 'Deforestation, slope-toe road undercutting, and artificial water saturation',
      },
    ],
    keyPoints: [
      'Weathering breaks rock IN SITU; Mass Movement shifts weathered debris downhill under Gravity.',
      'Exfoliation dominates hot arid zones; Carbonation and Hydrolysis dominate humid tropics.',
      'Freeze-thaw frost action expands water by ~9% inside cold alpine cracks.',
      'Soil Creep tilts poles and curves tree bases slowly; Mudflows and Landslides strike rapidly.',
      'Limestone + Carbonic Acid dissolves into Calcium Bicarbonate.',
    ],
    topicSummary:
      'Physical, chemical, and biological weathering shatter solid crust into soils that gravity steadily reshapes across hillslopes via slow creep and sudden landslides.',
    practiceQuestions: [
      { question: 'How does Weathering differ fundamentally from Erosion?', answer: 'Weathering breaks down rock in situ without moving it away; Erosion involves active transport by water, wind, or ice', explanation: 'Movement separates erosion from stationary weathering.' },
      { question: 'Which chemical weathering process turns feldspar inside granite into soft kaolin clay?', answer: 'Hydrolysis', explanation: 'Hydrogen ions in water chemically react with silicate minerals to create clay.' },
      { question: 'Name three field signs confirming slow Soil Creep on a slope.', answer: 'Tilted fence posts/poles, curved lower tree trunks, and small turf terracettes', explanation: 'Surface soil moves slightly faster than deeper roots.' },
      { question: 'What exact climate favours Exfoliation (onion-skin weathering)?', answer: 'Hot arid / semi-arid climates with extreme day-to-night temperature swings', explanation: 'Repeated heating expansion and nighttime cooling stress outer granite shells.' },
      { question: 'Explain how rainwater weathers limestone rocks chemically.', answer: 'Rain absorbs atmospheric/soil CO₂ to form weak Carbonic Acid, dissolving Calcium Carbonate into soluble Calcium Bicarbonate', explanation: 'This process is called Carbonation.' },
      { question: 'Why should engineers avoid cutting vertically into the base of a wet clay hillside?', answer: 'Removing basal toe support triggers sudden rotational Slumps or Landslides', explanation: 'Steepening cuts lowers resisting friction below gravitational shear.' },
    ],
  },
  {
    id: 'sss-geography-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'First Term',
    order: 6,
    title: 'Landforms by Rivers and Erosion',
    summary:
      'Fluvial erosion processes (Hydraulic Action, Abrasion, Attrition, Solution), river transport, and landforms across Upper, Middle, and Lower river courses.',
    readMinutes: 18,
    notes: [],
    introduction:
      'From foaming highland rapids in the Upper Benue down to the vast fan-shaped mangrove creeks of the Niger Delta, rivers serve as Earth’s master sculptors. Understanding how river energy shifts from vertical gorge-cutting in steep mountains to lateral meandering and fertile floodplain building in lowlands explains both scenic waterfalls and seasonal river floods.',
    definitions: [
      { term: 'Hydraulic Action & Abrasion (Corrasion)', meaning: 'Hydraulic Action blasts cracks using pure water force; Abrasion grinds riverbeds and banks using carried pebbles like sandpaper.' },
      { term: 'Attrition & Solution (Corrosion)', meaning: 'Attrition bashes boulders against one another making them smaller and rounder; Solution dissolves soluble minerals quietly in water.' },
      { term: 'Meander & Ox-Bow Lake', meaning: 'Pronounced S-curve river bend whose tight neck eventually cuts straight across during flood, abandoning a crescent Ox-Bow Lake.' },
      { term: 'Floodplain & Levees', meaning: 'Flat alluvial valley floor built by repeated overbank silt deposits, bordered by natural raised embankments called Levees.' },
      { term: 'Delta', meaning: 'Fan- or bird’s-foot-shaped alluvial deposit built outward into a quiet sea/lake when river speed drops below sediment carrying capacity.' },
    ],
    formulas: [
      { label: 'Four Modes of River Transport', expression: 'Traction (rolling heavy boulders) + Saltation (bouncing pebbles) + Suspension (floating silt) + Solution (dissolved salts)', notes: 'Suspension carries the largest muddy sediment volume in tropical rivers like the Niger!' },
      { label: 'Three River Courses Dominated By', expression: 'Upper Course = Vertical Erosion;   Middle Course = Lateral Erosion + Transport;   Lower Course = Deposition', notes: 'Velocity depends on slope gradient, discharge, and channel friction.' },
    ],
    sections: [
      {
        heading: 'Upper Course Vertical Erosion Features',
        paragraphs: [
          'Near its steep mountain source, a river plunges downward cutting narrow V-shaped valleys, interlocking spurs, potholes, rapids, and Waterfalls. At waterfalls (like Erin-Ijesha or Gurara Falls), water spills over a horizontal cap of hard resistant rock onto softer underlying rock, swirling pebbles inside a deep circular Plunge Pool until the hard cap collapses and retreats upstream forming a steep Gorge!',
        ],
      },
      {
        heading: 'Middle Meanders and Lower Course Floodplains & Deltas',
        paragraphs: [
          'In gentler Middle and Lower plains, erosion swings sideways: fastest current hits the OUTER concave bank (creating a steep undercut River Cliff), while slowest water skims the INNER convex bank depositing sand into a gentle Slip-Off Slope. Over decades, narrow meander necks break through during floods, sealing a crescent Ox-Bow Lake.',
          'Finally, where the River Niger meets calm Atlantic tides without massive scouring waves, suspended clay flocculates in saltwater and clogs channels into branching Distributaries across an Arcuate Delta—provided heavy load, shallow shelf, and sheltered tides exist!',
        ],
      },
    ],
    typesList: [
      { name: 'Upper Course Landforms', description: 'V-Shaped Valleys, Interlocking Spurs, Potholes, Waterfalls, and Gorges.', example: 'Gurara Falls & Owu Falls in Nigeria.' },
      { name: 'Middle Course Landforms', description: 'Meanders, River Cliffs, Slip-Off Slopes, and widening Floodplains.', example: 'Middle Cross River and Kaduna River bends.' },
      { name: 'Lower Course Landforms', description: 'Ox-Bow Lakes, Natural Levees, Braided Channels, and Arcuate/Bird’s-Foot Deltas.', example: 'Niger Delta Arcuate Delta spanning Bayelsa, Rivers, and Delta States.' },
    ],
    characteristics: [
      'Outer meander bends erode steeply; inner meander bends deposit point-bar beaches.',
      'Deltas form ONLY where river silt supply exceeds coastal wave/current removal.',
      'Natural Levees rise slightly above surrounding back-swamps.',
      'River Rejuvenation (from land uplift or falling sea level) cuts River Terraces and Incised Meanders.',
    ],
    advantages: [
      'Alluvial floodplains and deltas create intensely fertile rice, yam, and sugarcane farmland.',
      'Waterfalls and gorges power Hydroelectric Dams (Kainji, Jebba, Shiroro) and ecotourism.',
      'Broad lower rivers carry cheap inland barge cargo and fresh fish.',
    ],
    disadvantages: [
      'Seasonal floodplain overflows displace towns and drown crops (e.g., Lokoja/Makurdi floods).',
      'Shifting meanders erode riverfront bridges and roads.',
      'Delta distributaries silt up continuously requiring costly dredging.',
    ],
    table: {
      title: 'River Stages, Processes, and Signature Landforms',
      headers: ['Course Stage', 'Valley Shape', 'Dominant Work', 'Key Landforms'],
      rows: [
        ['Upper (Youthful)', 'Narrow steep V-shape', 'Vertical down-cutting erosion', 'Waterfalls, Gorges, Potholes, Interlocking Spurs'],
        ['Middle (Mature)', 'Open U-flat floor', 'Lateral erosion & Transport', 'Meanders, River Cliffs, Slip-Off Slopes'],
        ['Lower (Old Age)', 'Vast flat alluvial plain', 'Deposition & Sediment sorting', 'Ox-Bow Lakes, Levees, Floodplains, Deltas'],
      ],
    },
    diagram: {
      title: 'Formation of an Ox-Bow Lake from a Tight Meander',
      ascii: 'Stage 1: Strong Meander      Stage 2: Flood Cuts Neck     Stage 3: Abandoned Ox-Bow\n    ___                          ___                          ___\n   /   \\  (outer erosion)       /   \\                        (   )  Ox-Bow Lake\n--/     \\--                ====/=====\\==== (straight cut)  ============ New River',
      description: 'Continuous erosion narrows the meander neck until peak floodwater slices straight across and seals off the old bend.',
    },
    workedExamples: [
      {
        problem: 'List and explain the three essential physical conditions required for a major river like the Niger to build an extensive Delta at its mouth.',
        steps: [
          '1. Heavy Sediment Supply: Large drainage basin generating abundant clay, silt, and sand carried in suspension.',
          '2. Shallow, Calm Coastal Shelf: Weak ocean tides and longshore currents so deposited silt is not swept rapidly out to deep sea.',
          '3. Absence of Large Upstream Lakes/Dams trapping all silt before reaching the coast (plus flocculation where salty seawater clumps fine clay particles).',
        ],
        answer: 'Abundant river sediment + shallow sheltered sea + weak coastal currents',
      },
      {
        problem: 'Distinguish Abrasion from Attrition during river erosion.',
        steps: [
          'Abrasion (Corrasion) uses carried stones as scraping tools against the fixed bedrock river floor and banks—carving potholes and deepening valleys.',
          'Attrition involves stones colliding ONLY against other stones inside turbulent water—shrinking and rounding pebbles downstream without directly cutting the banks.',
        ],
        answer: 'Abrasion scrapes bedrock banks/bed; Attrition bashes carried rocks against each other into smooth pebbles',
      },
    ],
    keyPoints: [
      'Upper Course cuts downward (Waterfalls, Gorges); Lower Course builds outward (Levees, Ox-Bow Lakes, Deltas).',
      'Four erosion mechanisms: Hydraulic Action, Abrasion, Attrition, Solution.',
      'Outer meander bank erodes (River Cliff); inner bank deposits (Slip-Off Slope).',
      'Deltas form where deposition outpaces wave removal along shallow sheltered coasts.',
      'Niger Delta is Nigeria’s classic Arcuate Delta.',
    ],
    topicSummary:
      'Rivers evolve systematically from energetic highland erosion down to lowland deposition, sculpting waterfalls, meanders, ox-bow lakes, floodplains, and deltas.',
    practiceQuestions: [
      { question: 'Why does a Waterfall gradually migrate upstream over thousands of years?', answer: 'Plunge-pool undercutting collapses the overhanging hard rock cap repeatedly upstream', explanation: 'Retreating falls leave a steep-sided Gorge behind.' },
      { question: 'Which side of a River Meander grows into a Slip-Off Slope?', answer: 'The inner (convex) bank', explanation: 'Water travels slower on the inside turn and drops sand and gravel.' },
      { question: 'Name the four ways a river transports its load.', answer: 'Traction, Saltation, Suspension, and Solution', explanation: 'Sorted strictly by particle size and solubility.' },
      { question: 'Give two examples of Delta shapes globally.', answer: 'Arcuate Delta (e.g., Niger, Nile) and Bird’s-Foot Delta (e.g., Mississippi)', explanation: 'Estuarine deltas fill submerged river valleys.' },
      { question: 'How do Natural Levees form alongside lower riverbanks?', answer: 'During floods, coarse heavy silt drops immediately along river edges as water spills onto slower banks', explanation: 'Repeated floods build twin raised embankments.' },
      { question: 'What is a Rejuvenated River?', answer: 'A river given renewed vertical erosive energy by land uplift or a drop in sea level', explanation: 'Often carves paired River Terraces and Incised Meanders.' },
    ],
  },
  {
    id: 'sss-geography-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'First Term',
    order: 7,
    title: 'Wind and Coastal Landforms',
    summary:
      'Aeolian desert erosion (Zeugen, Yardangs, Rock Pedestals) & deposition (Barchans, Seif dunes) alongside coastal Wave landforms (Cliffs, Stacks, Spits, Tombolos).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Where rain rarely falls across the Sahara—or along windswept Atlantic surf beating Victoria Island’s beaches—air and ocean waves replace rivers as dominant landscape carvers. Desert winds sandblast low rocks into mushroom-shaped pedestals and push migrating crescent Barchan dunes, while ocean waves carve coastal arches and sweep sand into spits and lagoons.',
    definitions: [
      { term: 'Deflation & Wind Abrasion', meaning: 'Deflation lifts and blows loose dry desert sand away lowering basins (Oases); Abrasion sandblasts rock bases using wind-borne quartz grains.' },
      { term: 'Rock Pedestal (Mushroom Rock)', meaning: 'Tapered desert rock pillar narrower near the ground because wind-blown sand concentrates within the lowest 1–2 metres.' },
      { term: 'Barchan vs Seif Dune', meaning: 'Barchan is a crescent sand dune with horns pointing DOWNWIND under constant single-direction winds; Seif is a long razor-edged longitudinal ridge parallel to wind.' },
      { term: 'Wave Refraction & Longshore Drift', meaning: 'Zig-zag coastal sand transport driven by oblique swash waves pushing diagonally ashore and gravity backwash pulling straight back out.' },
      { term: 'Spit & Tombolo', meaning: 'A Spit is a narrow sand ridge projecting outward across a bay/estuary; a Tombolo is a sand bar linking an offshore island completely to the mainland.' },
    ],
    formulas: [
      { label: 'Coastal Cliff-to-Stump Erosion Sequence', expression: 'Crack -> Sea Cave -> Sea Arch -> Collapsed Stack -> Low Stump', notes: 'Classic coastal headland sequence driven by hydraulic wave pounding!' },
      { label: 'Swash vs Backwash Wave Balance', expression: 'Constructive Waves (Strong Swash > Weak Backwash) -> Build Beaches\nDestructive Waves (Weak Swash < Strong Backwash) -> Erode Cliffs', notes: 'Gentle long-wavelength swells build sand; steep storm waves strip it away.' },
    ],
    sections: [
      {
        heading: 'Desert Wind Sculpting: Zeugen, Yardangs, and Dunes',
        paragraphs: [
          'Wind carries 90% of abrasive sand grains below 2 metres high—carving slender necks under broad Rock Pedestals! Where HORIZONTAL hard and soft rock layers alternate, wind carves flat-topped tabular ridges separated by trenches called Zeugen; where VERTICAL hard and soft beds stand side by side, wind etches streamlined parallel cockscomb ridges called Yardangs.',
          'When wind slows behind boulders or shrubs, sand settles into Dunes. Crescent Barchans advance across desert highways with steep concave leeward slip-faces and horns pointing WITH the wind; long sword-like Seif dunes stretch dozens of kilometres across Saharan ergs.',
        ],
      },
      {
        heading: 'Coastal Erosion Headlands and Depositional Spits & Lagoons',
        paragraphs: [
          'Along jagged headlands, storm waves blast cracks via hydraulic action and abrasion into dark Sea Caves. Caves cutting completely through both sides of a headland join as a natural Sea Arch; when the arch roof collapses under gravity, an isolated Sea Stack stands offshore until eroded down into a low submerged Stump.',
          'Meanwhile, Longshore Drift pushes sand obliquely along beaches; wherever the coastline bends abruptly at an estuary, sand keeps building forward into quiet water forming a hooked Spit—or seals a bay completely as a Sand Bar enclosing a Lagoon (just like Lagos Lagoon)!',
        ],
      },
    ],
    typesList: [
      { name: 'Desert Erosional Features', description: 'Rock Pedestals, Zeugen (horizontal beds), Yardangs (vertical beds), Deflation Hollows, and Mesas/Buttes.', example: 'Qattara Depression carved by intense wind deflation down to groundwater.' },
      { name: 'Desert Depositional Features', description: 'Crescent Barchan Dunes, Longitudinal Seif Dunes, and fertile windblown Loess plains.', example: 'Moving sand dunes along Sahel belts in Yobe/Borno.' },
      { name: 'Coastal Erosional & Depositional', description: 'Cliffs, Wave-Cut Platforms, Caves/Arches/Stacks (Erosional) vs Beaches, Spits, Bars, Tombolos, Lagoons (Depositional).', example: 'Lagos Lagoon protected behind Victoria Island/Lekki barrier beaches.' },
    ],
    characteristics: [
      'Zeugen have horizontal rock layers; Yardangs have vertical alternating hard/soft beds.',
      'Barchan dune horns ALWAYS point downwind away from incoming sand supply.',
      'Longshore Drift requires waves hitting the beach at an oblique angle (~30°–45°).',
      'Constructive waves build gentle wide sandy beaches; destructive waves scour steep shingle cliffs.',
    ],
    advantages: [
      'Windblown Loess deposits create extraordinarily deep, fertile agricultural plains (e.g., China, US Midwest).',
      'Coastal lagoons and sheltered spits provide natural harbours (Lagos Apapa Port) and calm fishing estuaries.',
      'Dramatic arches, stacks, and dunes attract coastal and desert tourism.',
    ],
    disadvantages: [
      'Advancing Barchan dunes swallow Sahel oases, highways, and villages (desertification).',
      'Rapid coastal cliff collapse and ocean surges threaten Victoria Island and Niger Delta towns.',
      'Shifting sandbars block harbour channels unless continuously dredged.',
    ],
    table: {
      title: 'Zeugen vs Yardangs & Barchan vs Seif Comparison',
      headers: ['Feature', 'Zeugen', 'Yardangs'],
      rows: [
        ['Rock Layer Arrangement', 'Horizontal alternating hard/soft strata', 'Vertical/steep alternating hard/soft bands'],
        ['Shape Appearance', 'Flat-topped ridge & furrow table blocks', 'Sharp streamlined parallel ridges beside deep grooves'],
        ['Sand Dune Counterpart', 'Barchan (Crescent, horns downwind, 1 wind direction)', 'Seif (Long narrow ridge parallel to wind corridor)'],
      ],
    },
    diagram: {
      title: 'Headland Cave -> Arch -> Stack -> Stump Sequence',
      ascii: '[Headland Cliff] -> [Cave] -> [Arch] -> [Isolated Stack] -> [Submerged Stump]',
      description: 'Persistent wave refraction focuses energy onto rocky headlands, breaking arches inward into standalone stacks.',
    },
    workedExamples: [
      {
        problem: 'Explain clearly why Rock Pedestals are always undercut right near ground level rather than 15 metres up a cliff face.',
        steps: [
          'Sand particles (typically 0.1–0.5 mm quartz) are too heavy for normal desert wind gusts to lift high into the atmosphere.',
          'Over 90% of saltating abrasive sand bounces within 0 to 2 metres of the desert floor.',
          'Therefore, wind sandblasts the bottom base furiously while leaving the upper rock cap wide and untouched.',
        ],
        answer: 'Heavy sand grains saltate below 2 m height, focusing intense abrasion at the rock base',
      },
      {
        problem: 'Describe step by step how Longshore Drift constructs a Coastal Spit like those sheltering West African lagoons.',
        steps: [
          '1. Prevailing winds drive waves onto the beach obliquely at an angle, pushing sand diagonally up the shore (Swash).',
          '2. Gravity pulls returning Backwash straight down the steepest beach slope perpendicular to shore—moving sand steadily sideways.',
          '3. Where coastline turns sharply inward at a river mouth or bay, Longshore Drift dumps sand outward into calmer deep water.',
          '4. Secondary waves curve the outer tip landward, creating a Hooked Spit enclosing calm lagoon/marsh water behind it.',
        ],
        answer: 'Oblique swash + straight backwash transport sand laterally past headland corners into sheltered bays',
      },
    ],
    keyPoints: [
      'Abrasion acts mostly below 2 metres height creating mushroom-shaped Rock Pedestals.',
      'Zeugen = horizontal alternating layers; Yardangs = vertical alternating layers.',
      'Barchan horns always point downwind.',
      'Coastal sequence: Crack -> Cave -> Arch -> Stack -> Stump.',
      'Longshore Drift builds Spits, Bars, Tombolos, and sheltered Lagoons.',
    ],
    topicSummary:
      'Wind erosion and dune migration sculpt arid basins, while ocean waves and longshore drift carve rugged headlands and weave protective beaches, spits, and lagoons.',
    practiceQuestions: [
      { question: 'How does the rock bedding structure of a Yardang differ from that of a Zeugen?', answer: 'Yardangs form in vertical rock bands; Zeugen form in horizontal rock strata', explanation: 'Wind trenches carve straight along the exposed soft layers.' },
      { question: 'Which way do the crescent horns of a Barchan sand dune point?', answer: 'Downwind (in the direction the wind is blowing)', explanation: 'Sand blows smoothly up the gentle windward slope and spills around the edges.' },
      { question: 'Name the four coastal landforms created sequentially as waves erode a headland.', answer: 'Cave, Arch, Stack, and Stump', explanation: 'Caves pierce through to arches; collapsed roofs leave stacks weathered to stumps.' },
      { question: 'Distinguish a Spit from a Tombolo.', answer: 'A Spit projects partly into open water/bay from mainland; a Tombolo connects an offshore island completely to the mainland', explanation: 'Tombolos are sand bridges linking islands ashore.' },
      { question: 'Why do Constructive Waves build wide beaches instead of eroding them?', answer: 'Their strong forward Swash pushes more sand onshore than their weak Backwash can pull back', explanation: 'Long low-energy swells dominate calm depositional coastlines.' },
      { question: 'Give one Nigerian example of a coastal depositional landform.', answer: 'Lagos Lagoon (enclosed behind barrier bars/beaches) or Victoria Island sandy bars', explanation: 'West African Gulf of Guinea longshore drift sweeps sand eastward across lagoons.' },
    ],
  },
  {
    id: 'sss-geography-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-geography',
    term: 'First Term',
    order: 8,
    title: 'Internal Structure of the Earth',
    summary:
      'Concentric Earth layers (Crust: SIAL & SIMA, Mantle, Outer & Inner Core), Plate Tectonics, Folding, Faulting, Earthquakes, and First Term review.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Standing on quiet soil, it feels as if the Earth beneath our feet is dead solid stone. Yet earthquake waves, oil drill cores, and blazing volcanoes reveal a fiercely dynamic layered planet: a paper-thin cracked Crust floating atop a churning semi-molten Mantle powered by heat radiating outward from an iron-nickel Core hotter than the Sun’s surface!',
    definitions: [
      { term: 'Lithosphere (Crust: SIAL & SIMA)', meaning: 'Outer rocky shell ~5–70 km thick split into light granitic Continental Crust (SIAL: Silica + Aluminium) and dense basaltic Oceanic Crust (SIMA: Silica + Magnesium).' },
      { term: 'Mantle (Mesosphere / Asthenosphere)', meaning: 'Thick ~2,900 km semi-plastic iron-magnesium silicate middle layer whose slow thermal convection cells drag tectonic plates across Earth.' },
      { term: 'Core (NIFE — Outer & Inner)', meaning: 'Dense Metallic centre (~3,470 km radius) composed of Nickel + Iron (NIFE): molten liquid Outer Core (generating Earth’s magnetic field) around a crushing solid Inner Core.' },
      { term: 'Mohorovicic (Moho) Discontinuity', meaning: 'Seismic boundary separating the brittle outer Crust from the denser underlying Mantle.' },
      { term: 'Plate Tectonics', meaning: 'Theory explaining that Earth’s outer shell consists of rigid Lithospheric Plates colliding, pulling apart, or sliding horizontally to build mountains, volcanoes, and earthquakes.' },
    ],
    formulas: [
      { label: 'Core & Crust Mnemonics', expression: 'SIAL = Silica + Aluminium (Light, 2.7 g/cm³);   SIMA = Silica + Magnesium (Dense, 3.0 g/cm³);   NIFE = Nickel + Iron (~11 g/cm³)', notes: 'Mohorovicic sits between Crust/Mantle; Gutenberg sits between Mantle/Core!' },
      { label: 'Seismic Wave Diagnostic Rule', expression: 'P-Waves (Primary) travel through SOLID & LIQUID;   S-Waves (Secondary) travel through SOLID ONLY (blocked by liquid Outer Core!)', notes: 'This S-wave shadow zone proved Earth’s Outer Core is liquid!' },
    ],
    sections: [
      {
        heading: 'Concentric Shells and Seismic Evidence',
        paragraphs: [
          'Since the deepest borehole ever drilled barely scratches 12 km into Earth’s 6,371 km radius, geophysicists map deep layers using Earthquake seismic waves! Because S-waves (shear waves) disappear abruptly at 2,900 km depth while P-waves refract sharply, scientists discovered the Mantle is solid rock while the Outer Core is churning liquid iron-nickel.',
          'Continental SIAL sits higher like thick wooden rafts floating over dense basaltic SIMA oceans (isostasy)—so continental mountains sink deep roots into the crust while ocean floors sit only 5–10 km thick!',
        ],
      },
      {
        heading: 'Plate Boundaries, Earthquakes, and Folding vs Faulting',
        paragraphs: [
          'Where convection currents force plates TOGETHER (Convergent boundaries), oceanic SIMA plunges underneath lighter SIAL creating deep Ocean Trenches, explosive Volcanoes, and towering Fold Mountains (Himalayas, Andes, Atlas). Where plates pull APART (Divergent), basalt wells up forming Mid-Atlantic Ridge and the East African Rift Valley.',
          'Compressional crust squeezing bends layers into Anticlines (upfolds) and Synclines (downfolds); brittle tensional snapping fractures Faults, dropping flat Graben Rift Valleys between raised Horst Block Mountains (e.g., East African Rift Valley).',
        ],
      },
    ],
    typesList: [
      { name: 'Constructive (Divergent) Boundary', description: 'Plates pull apart creating Rift Valleys, shield volcanoes, and Mid-Ocean Ridges.', example: 'East African Rift Valley & Mid-Atlantic Ridge.' },
      { name: 'Destructive (Convergent) Boundary', description: 'Plates collide subducting ocean floors into deep trenches and crumpling Fold Mountains.', example: 'Andes Mountains, Japan Trench, Himalayas.' },
      { name: 'Conservative (Transform) Boundary', description: 'Plates grind horizontally past each other causing severe earthquakes without volcanoes.', example: 'San Andreas Fault in California.' },
    ],
    characteristics: [
      'Temperature, pressure, and rock density all rise steadily from Crust inward toward Core.',
      'Liquid Outer Core convection generates Earth’s protective geomagnetic shield.',
      'Continental SIAL is older and lighter than constantly recycled oceanic SIMA.',
      'Earthquake intensity (damage) vs Magnitude (Richter/Moment energy at Focus/Epicentre).',
    ],
    advantages: [
      'Plate tectonics recycles atmospheric carbon and creates fertile volcanic ash soils.',
      'Hydrothermal vents and tectonic faults concentrate rich gold, copper, and diamond veins.',
      'Geothermal steam along active rifts (e.g., Kenya Rift) generates clean electricity.',
    ],
    disadvantages: [
      'Subduction and transform faults unleash catastrophic earthquakes and tsunamis.',
      'Explosive ash eruptions disrupt global aviation and bury surrounding towns.',
      'Steep fold mountains block railway construction and isolate highland communities.',
    ],
    table: {
      title: 'Earth’s Internal Layers Summarized',
      headers: ['Layer', 'Thickness / Depth', 'Composition (Mnemonic)', 'Physical State'],
      rows: [
        ['Continental Crust', '30–70 km', 'SIAL (Silica + Aluminium / Granite)', 'Light solid rock (~2.7 g/cm³)'],
        ['Oceanic Crust', '5–10 km', 'SIMA (Silica + Magnesium / Basalt)', 'Dense solid rock (~3.0 g/cm³)'],
        ['Mantle', '~2,900 km', 'Silicate compounds (Olivine/Iron/Mg)', 'Solid ductile plastic convecting rock'],
        ['Outer Core', '2,900–5,150 km', 'NIFE (Nickel + Iron)', 'Liquid molten metal (blocks S-waves)'],
        ['Inner Core', '5,150–6,371 km', 'NIFE (Nickel + Iron)', 'Super-hot SOLID crystal under extreme pressure'],
      ],
    },
    diagram: {
      title: 'Cross-Section of Earth’s Four Concentric Shells',
      ascii: '   [CRUST: SIAL/SIMA]  <-- Moho Boundary\n      [MANTLE: Convection Cells]  <-- Gutenberg Boundary\n         [OUTER CORE: Liquid NIFE]\n            (INNER CORE: Solid NIFE)',
      description: 'Seismic waves accelerate or bend sharply across the Moho and Gutenberg boundaries separating Earth’s concentric spheres.',
    },
    workedExamples: [
      {
        problem: 'Explain how seismic S-waves prove that Earth’s Outer Core is liquid while P-waves prove an Inner Core exists.',
        steps: [
          'Transverse Shear (S) waves require rigid atomic bonds to propagate—they CANNOT pass through fluids or gases.',
          'Geologists detect a complete S-wave shadow zone opposite Earth past 103° from an earthquake focus—proving the Outer Core at 2,900 km depth is liquid.',
          'Meanwhile, longitudinal compressional P-waves travel straight through the centre, bending sharply faster near 5,150 km depth—revealing a dense SOLID Inner Core!',
        ],
        answer: 'S-wave disappearance past 2,900 km proves liquid Outer Core; P-wave refraction reveals solid Inner Core',
      },
      {
        problem: 'Distinguish Focus (Hypocentre) from Epicentre during an earthquake, and contrast Horst vs Graben.',
        steps: [
          'Focus is the underground point deep inside a fault where rock abruptly snaps; Epicentre is the point directly above it on Earth’s surface suffering strongest shaking.',
          'During tensional crustal faulting, an uplifted flat-topped block between parallel faults is a Horst (Block Mountain, e.g., Ruwenzori), whereas the sunken valley floor between them is a Graben (Rift Valley).',
        ],
        answer: 'Focus = underground rupture origin; Epicentre = surface point directly overhead; Horst = raised block, Graben = sunken rift valley',
      },
    ],
    keyPoints: [
      'Crust splits into light continental SIAL and dense oceanic SIMA.',
      'Mantle thermal convection drives tectonic plates across Earth.',
      'Liquid Outer Core blocks S-waves and generates Earth’s magnetic field; Inner Core stays solid NIFE.',
      'Moho separates Crust/Mantle; Gutenberg separates Mantle/Core.',
      'Folding creates Anticlines/Synclines; Faulting creates Horsts and Rift Valleys.',
    ],
    topicSummary:
      'Earth’s layered SIAL/SIMA crust, convecting mantle, and iron-nickel core power plate tectonics, sculpting fold mountains, rift valleys, volcanoes, and earthquakes.',
    practiceQuestions: [
      { question: 'What elements do the acronyms SIAL, SIMA, and NIFE stand for?', answer: 'SIAL: Silica + Aluminium; SIMA: Silica + Magnesium; NIFE: Nickel + Iron', explanation: 'Each names the dominant rock-forming elements of that layer.' },
      { question: 'Name the discontinuity boundary lying between Earth’s Crust and the Mantle.', answer: 'Mohorovicic (Moho) Discontinuity', explanation: 'Seismic wave velocities jump sharply at the Moho.' },
      { question: 'Why does the Inner Core stay SOLID even though its temperature exceeds 5,000°C?', answer: 'Crushing overlying gravitational pressure prevents iron-nickel atoms from melting into liquid', explanation: 'Extreme pressure raises the melting point dramatically.' },
      { question: 'What type of plate boundary formed the East African Rift Valley?', answer: 'Divergent (Constructive) Plate Boundary pulling apart under tension', explanation: 'Crustal stretching drops parallel Graben fault blocks.' },
      { question: 'Distinguish a Rift Valley (Graben) from a Block Mountain (Horst).', answer: 'Graben is a sunken valley floor dropped between faults; Horst is an elevated upland block left standing high', explanation: 'Examples: Jordan/East African Rift (Graben) vs Ruwenzori / Vosges (Horst).' },
      { question: 'Which seismic wave travels faster and passes through both solids and liquids?', answer: 'P-wave (Primary compressional wave)', explanation: 'P-waves arrive first at seismic stations worldwide.' },
    ],
  },
];
