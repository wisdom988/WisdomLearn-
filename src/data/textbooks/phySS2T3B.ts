import type {LessonTopic} from '../../types';

export const PHY_SS2_T3B_TOPICS: LessonTopic[] = [
  {
    id: 'ss2-physics-t3-s2',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'physics',
    order: 21,
    title: 'Optical Instruments (Microscope/Eye)',
    summary:
      'Human eye anatomy & accommodation, myopia (short-sight) vs hypermetropia (long-sight) corrections, simple magnifier, compound microscope, astronomical telescope, and camera comparison.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Your own eyes focus automatically from a textbook page 25 cm away to a blazing star light-years across in a blink—pure biological genius! Pairing the human eye with microscopes, telescopes, and eyeglasses extends human sight from living cells to distant galaxies!',
    definitions: [
      {term: 'Accommodation', meaning: 'Ability of the eye’s ciliary muscles to flex the flexible eye lens, changing focal length so both near and distant objects focus sharply on the retina.'},
      {term: 'Near Point & Far Point', meaning: 'Normal human eye: near point D = 25 cm (least distance of distinct vision); far point = infinity (∞).'},
      {term: 'Myopia (Short-Sightedness)', meaning: 'Can see NEAR objects clearly, distant objects blur (eyeball too long / lens too strong → image falls IN FRONT of retina); corrected with CONCAVE (diverging) lens!'},
      {term: 'Hypermetropia (Long-Sightedness)', meaning: 'Can see FAR objects clearly, near objects blur (eyeball too short / lens too weak → image falls BEHIND retina); corrected with CONVEX (converging) lens!'},
      {term: 'Astigmatism & Presbyopia', meaning: 'Astigmatism = uneven cornea curvature (cylindrical lens); Presbyopia = age-stiffened lens (bifocal convex reading glasses).'},
      {term: 'Astronomical Telescope (Normal Adjustment)', meaning: 'Two convex lenses spaced by f_o + f_e (final image at infinity); angular magnification M = f_o / f_e!'},
    ],
    formulas: [
      {label: 'Simple Magnifier (Image at 25 cm)', expression: 'M = 1 + (D / f)', notes: 'D = 25 cm near point.'},
      {label: 'Telescope (Normal Adjustment)', expression: 'L = f_o + f_e,   M = f_o / f_e', notes: 'Objective has LONG f_o; eyepiece short f_e!'},
      {label: 'Compound Microscope', expression: 'M = m_o × m_e', notes: 'Objective has VERY SHORT f_o!'},
    ],
    sections: [
      {
        heading: 'Eye Defects: Spot & Correct in One Second',
        paragraphs: ['Remember the instant clinical trick:'],
        bullets: [
          'Myopia (short-sight): rays cross TOO EARLY (in front of retina) → needs DIVERGING (concave, −D) lens to spread rays slightly back onto the retina!',
          'Hypermetropia (long-sight): rays cross TOO LATE (behind retina) → needs CONVERGING (convex, +D) lens to bend rays tighter onto the retina!',
        ],
      },
      {
        heading: 'Comparing the Human Eye With a Photographic Camera',
        paragraphs: ['Both form real, inverted, diminished images: Eye lens ↔ Camera glass lens; Iris/Pupil ↔ Diaphragm/Aperture; Retina ↔ Film/CMOS sensor; Eyelids ↔ Shutter! Key difference: a camera focuses by shifting lens distance; your eye changes LENS THICKNESS (focal length) via ciliary muscles!'],
      },
    ],
    typesList: [
      {name: 'Simple Microscope', description: 'One convex lens (u < f).', example: 'Jeweller’s loupe / reading magnifier.'},
      {name: 'Compound Microscope', description: 'Short-f objective + eyepiece; inverted enlarged virtual.', example: 'Biology lab cell viewing.'},
      {name: 'Astronomical Telescope', description: 'Long-f objective + short-f eyepiece.', example: 'Observing Moon craters & Jupiter.'},
    ],
    characteristics: [
      'A telescope needs a wide-aperture long-f_o objective to gather faint starlight AND maximize M = f_o/f_e.',
      'Terrestrial telescopes add an extra erecting lens (or binoculars use Porro prisms) so landscapes appear RIGHT-SIDE UP instead of upside down!',
    ],
    advantages: [
      'Corrective lenses restore crisp 20/20 vision safely; telescopes and microscopes unlock both macro-cosmos and micro-cosmos.',
    ],
    disadvantages: [
      'Astronomical telescopes produce inverted images (harmless for stars, awkward for football games!).',
    ],
    table: {
      title: 'Myopia vs Hypermetropia Correction Summary',
      headers: ['Defect', 'Where Rays Meet', 'Cause', 'Corrective Lens'],
      rows: [
        ['Myopia (Short-sight)', 'IN FRONT of retina', 'Eyeball too long / lens too curved', 'Concave (diverging, −D)'],
        ['Hypermetropia (Long-sight)', 'BEHIND retina', 'Eyeball too short / lens too flat', 'Convex (converging, +D)'],
        ['Astigmatism', 'Uneven focus lines', 'Irregular cornea curve', 'Cylindrical lens'],
      ],
    },
    diagram: {
      title: 'Myopia Correction Using a Diverging (Concave) Lens',
      ascii:
        '   Uncorrected Myopia:   =====> (lens) -> X  | Retina   (too early!)\n' +
        '   With Concave Lens:    ===)(=> (lens) --->| Retina   (sharp focus!)',
      description: 'A diverging concave spectacle lens slightly spreads incoming parallel rays so the over-strong eye lens brings them sharply onto the retina.',
    },
    workedExamples: [
      {
        problem: 'An astronomical telescope has an objective lens of focal length 120 cm and an eyepiece of focal length 4 cm. In normal adjustment, find: (a) angular magnification and (b) tube length.',
        steps: [
          '(a) M = f_o ÷ f_e = 120 ÷ 4 = 30×.',
          '(b) Tube length L = f_o + f_e = 120 + 4 = 124 cm.',
        ],
        answer: '(a) Magnification = 30×; (b) Length = 124 cm.',
      },
      {
        problem: 'A short-sighted student can only see objects clearly up to 1.0 m away (far point = 1.0 m). Calculate the focal length and power of spectacle lens needed to view distant stars (∞) clearly.',
        steps: [
          'u = ∞, v = −1.0 m (virtual image at student’s far point!).',
          '1/f = 1/∞ + 1/(−1.0) = −1.0 → f = −1.0 m.',
          'Power P = 1/f = −1.0 D (concave/diverging!).',
        ],
        answer: 'f = −1.0 m; Power = −1.0 D (diverging lens).',
      },
    ],
    keyPoints: [
      'Myopia = front of retina → CONCAVE (−D) lens!',
      'Hypermetropia = behind retina → CONVEX (+D) lens!',
      'Telescope (normal adjustment): L = f_o + f_e; M = f_o / f_e.',
      'Eye focuses by altering lens thickness (accommodation); camera moves lens distance.',
    ],
    topicSummary:
      'Optical instruments reshape focal paths cleanly—ciliary accommodation and eyeglasses fix eye defects, while compound microscopes and telescopes multiply angular magnification across lab and astronomical scales.',
    practiceQuestions: [
      {question: 'State the far point and near point of a normal healthy human eye.', answer: 'Near point = 25 cm; far point = infinity (∞).'},
      {question: 'How does the focusing mechanism of the human eye differ from that of a camera?', answer: 'The eye alters its lens focal length (via ciliary muscles); a camera shifts its rigid lens distance forward/back from the sensor.'},
      {question: 'Which lens corrects (a) myopia, (b) hypermetropia, and (c) astigmatism?', answer: '(a) Concave/diverging; (b) Convex/converging; (c) Cylindrical.'},
      {question: 'An astronomical telescope has tube length 65 cm and magnification 12 in normal adjustment. Find f_o and f_e.', answer: 'f_o + f_e = 65 and f_o = 12 f_e → 13 f_e = 65 → f_e = 5 cm, f_o = 60 cm.'},
      {question: 'Find the magnifying power of a simple lens of focal length 5 cm when the image sits at 25 cm.', answer: 'M = 1 + (25/5) = 6×.'},
      {question: 'Why does a binocular use Porro prisms inside its compact body?', answer: 'To fold the light path shorter AND flip the inverted image right-side up.'},
    ],
  },
  {
    id: 'ss2-physics-t3-s3',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'physics',
    order: 22,
    title: 'Dispersion, Filters & Additive Colours',
    summary:
      'White-light prism dispersion (ROYGBIV), pure spectrum formation, additive RGB light mixing vs subtractive pigment mixing, colour filters, and why objects appear coloured in different lights.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Sir Isaac Newton darkened his bedroom, poked one tiny hole in the shutter, aimed a glass prism at the sunbeam—and out splashed a dazzling rainbow! White light isn’t pure at all: it hides ALL seven colours racing together until a prism slows violet down more than red!',
    definitions: [
      {term: 'Dispersion', meaning: 'Splitting of white light into its seven constituent spectral colours (ROYGBIV) by a prism because each wavelength travels at slightly different speed inside glass.'},
      {term: 'Pure Spectrum', meaning: 'Sharp spectrum where every single colour focuses cleanly without overlapping neighbours (produced using a narrow slit + convex collimating/focusing lenses!).'},
      {term: 'Primary Colours of Light (Additive)', meaning: 'RED, GREEN, and BLUE (R + G + B = WHITE light!) — used in TVs, smartphones, and stage lighting.'},
      {term: 'Complementary Colours', meaning: 'Any pair of colours (one primary + one secondary) that add together to form WHITE light (e.g., Red + Cyan = White; Blue + Yellow = White!).'},
      {term: 'Colour Filter', meaning: 'Transparent sheet transmitting ONLY its own colour wavelength(s) while absorbing all others.'},
    ],
    formulas: [
      {label: 'Additive Light Mixing', expression: 'R + G = Yellow | G + B = Cyan | R + B = Magenta | R+G+B = White', notes: 'TV/phone pixel rule!'},
      {label: 'Deviation Order', expression: 'Violet bends MOST (shortest λ, highest n)  >  Red bends LEAST (longest λ)', notes: 'Mnemonic: ROYGBIV.'},
    ],
    sections: [
      {
        heading: 'Seeing Objects Through Coloured Lights & Filters',
        paragraphs: ['An opaque shirt reflects ONLY the light colours it matches—and absorbs everything else! If zero matching light lands on it, it looks pitch BLACK!'],
        bullets: [
          'Red shirt in white light → reflects Red (looks RED!).',
          'Red shirt in pure GREEN or BLUE light → absorbs all light → looks jet BLACK!',
          'Yellow shirt (reflects R + G!) in pure RED light → looks RED! In pure BLUE light → looks BLACK!',
          'Blue sky: short blue wavelengths scatter strongly off atmospheric gas molecules (Rayleigh scattering!); red sunsets travel longest path straight through without scattering out!',
        ],
      },
      {
        heading: 'Additive Light Mixing vs Subtractive Paint Mixing',
        paragraphs: ['Shining Red + Green stage spotlights onto a white wall produces bright YELLOW light (additive!). Mixing blue + yellow paint on paper absorbs red and violet, leaving only GREEN reflected (subtractive!).'],
      },
    ],
    typesList: [
      {name: 'Primary Light Colours', description: 'Cannot be made by mixing other lights.', example: 'Red, Green, Blue (RGB screens).'},
      {name: 'Secondary Light Colours', description: 'Pairs of primaries mixed equally.', example: 'Yellow (R+G), Cyan (G+B), Magenta (R+B).'},
      {name: 'Primary Pigments / Inks', description: 'Subtractive printing inks.', example: 'Cyan, Magenta, Yellow (+ Black = CMYK!).'},
    ],
    characteristics: [
      'In vacuum ALL colours travel at the exact same speed (3.0×10⁸ m/s); ONLY inside glass/water does violet slow more than red!',
      'Notice rainbows form by double refraction + internal reflection inside falling spherical water droplets!',
    ],
    advantages: [
      'Just three microscopic RGB sub-pixels generate over 16 million crisp colours on every phone and TV screen.',
    ],
    disadvantages: [
      'Colour filters absorb unwanted wavelengths, dimming overall transmitted light intensity.',
    ],
    table: {
      title: 'Appearance of Coloured Surfaces Under Coloured Stage Lights',
      headers: ['Object Colour', 'Under Red Light', 'Under Green Light', 'Under Blue Light'],
      rows: [
        ['White', 'Red', 'Green', 'Blue'],
        ['Red', 'Red', 'BLACK', 'BLACK'],
        ['Yellow (R+G)', 'Red', 'Green', 'BLACK'],
        ['Cyan (G+B)', 'BLACK', 'Green', 'Blue'],
        ['Black', 'BLACK', 'BLACK', 'BLACK'],
      ],
    },
    diagram: {
      title: 'Additive RGB Light Mixing Triangle & Prism Dispersion',
      ascii:
        '       R                    White Light ---> /\\ ---> Red (least bent)\n' +
        '      / \\                                   /  \\ ---> Orange/Yellow/Green\n' +
        '   Y / W \\ M                               /____\\ ---> Violet (MOST bent!)\n' +
        '    /     \\\n' +
        '   G---C---B   (R+G=Yellow, G+B=Cyan, R+B=Magenta, R+G+B=WHITE!)',
      description: 'Red, green, and blue light combine additively to produce yellow, cyan, magenta, and pure white; violet refracts most steeply inside a prism.',
    },
    workedExamples: [
      {
        problem: 'A cyan filter is placed in front of a white spotlight shining onto a pure magenta flower. What colour does the flower appear, and why?',
        steps: [
          'White light (R+G+B) passes through CYAN filter (transmits G + B only; absorbs R!).',
          'Light hitting the flower = Green + Blue.',
          'Magenta flower reflects ONLY Red + Blue (absorbs Green!).',
          'Only BLUE is both transmitted by filter AND reflected by flower!',
        ],
        answer: 'The magenta flower appears BLUE.',
      },
    ],
    keyPoints: [
      'Violet bends MOST (shortest λ); Red bends LEAST (longest λ).',
      'Primary lights: Red, Green, Blue (RGB → White!).',
      'R+G = Yellow; G+B = Cyan; R+B = Magenta.',
      'No matching colour reflected → object appears BLACK!',
    ],
    topicSummary:
      'Dispersion splits white light by wavelength speed inside glass, while additive RGB light mixing, secondary combinations, and subtractive absorption filters explain stage lighting, TV pixels, and perceived surface colour.',
    practiceQuestions: [
      {question: 'Which colour in white light is deviated MOST and which LEAST by a glass prism? Explain why.', answer: 'Violet bends most (shortest λ, slowest in glass, highest n); Red bends least (longest λ, fastest in glass).'},
      {question: 'State the three primary colours of light and the colour formed by mixing red and green light.', answer: 'Red, Green, Blue. Red + Green = Yellow.'},
      {question: 'What colour does a pure red rose appear when viewed under pure green light? Explain.', answer: 'Black—the red petals absorb green light and have no red light to reflect.'},
      {question: 'Name the complementary colour of (a) Red, (b) Green, and (c) Blue.', answer: '(a) Cyan; (b) Magenta; (c) Yellow.'},
      {question: 'Explain why a yellow shirt appears green when illuminated by pure cyan light.', answer: 'Cyan light = G + B. Yellow reflects R + G. The shared colour reflected is GREEN.'},
      {question: 'Why does the daytime sky look blue?', answer: 'Air molecules scatter shorter blue wavelengths far more strongly than longer red wavelengths (Rayleigh scattering).'},
    ],
  },
  {
    id: 'ss2-physics-t3-s4',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'physics',
    order: 23,
    title: 'Gravitational Fields & Satellite Orbit',
    summary:
      'Newton’s universal law of gravitation (F = Gm₁m₂/r²), g vs altitude, gravitational potential (V = −GM/r), escape velocity (v_e = √(2gR)), and geostationary vs low-Earth satellite orbits.',
    readMinutes: 19,
    notes: [],
    introduction:
      'What keeps communication satellites like Nigeria’s NigComSat-1R hovering steadily over the EXACT same patch of sky 24 hours a day? A razor-precise balance between Earth’s inverse-square gravity pull and orbital speed—where falling forever misses Earth completely!',
    definitions: [
      {term: 'Newton’s Law of Universal Gravitation', meaning: 'Every two point masses attract each other with force proportional to m₁m₂ and inversely proportional to r²: F = Gm₁m₂ / r² (G = 6.67 × 10⁻¹¹ N·m²/kg²).'},
      {term: 'Gravitational Potential (V)', meaning: 'Work done per unit mass bringing a test mass from infinity to a point in the field: V = −GM/r (always NEGATIVE — gravity is attractive!).'},
      {term: 'Escape Velocity (v_e)', meaning: 'Minimum launch speed needed to escape a planet’s gravity permanently to infinity: v_e = √(2gR) = √(2GM/R) (~11.2 km/s from Earth!).'},
      {term: 'Orbital Velocity (v_o)', meaning: 'Speed needed for a stable circular orbit at radius r: v_o = √(GM/r) (~7.9 km/s just above Earth!).'},
      {term: 'Geostationary (Parking) Orbit', meaning: 'Equatorial circular orbit matching Earth’s 24-hour rotation period so the satellite stays fixed directly above one spot (~35,800 km altitude!).'},
    ],
    formulas: [
      {label: 'Universal Gravitation', expression: 'F = G m₁ m₂ / r²', notes: 'G = 6.67 × 10⁻¹¹ N·m² kg⁻².'},
      {label: 'Surface Gravity g', expression: 'g = G M / R²', notes: 'Drops with altitude: g ∝ 1/(R+h)².'},
      {label: 'Orbital vs Escape Speed', expression: 'v_o = √(GM/r)   |   v_e = √(2GM/R) = √2 · v_o', notes: 'Independent of satellite MASS!'},
      {label: 'Kepler’s Third Law', expression: 'T² ∝ r³', notes: 'Wider orbit → much longer period!'},
    ],
    sections: [
      {
        heading: 'Three Features of a Geostationary (Parking) Satellite',
        paragraphs: ['Always state all three on WAEC/JAMB essays:'],
        bullets: [
          '1. Orbital period = EXACTLY 24 hours (matches Earth’s spin!).',
          '2. Moves West → East directly above the EQUATOR!',
          '3. Remains seemingly fixed overhead (~35,800 km height) — why DSTV/TV satellite dishes point permanently at one spot!',
        ],
      },
      {
        heading: 'Why Astronauts Float "Weightless" Inside Orbiting Stations',
        paragraphs: ['Gravity IS NOT ZERO inside the Space Station (it’s still ~90% of ground g!)! Astronauts float because BOTH the station AND astronaut are in continuous FREE FALL together around Earth—normal reaction force against the floor drops to ZERO (apparent weightlessness!).'],
      },
    ],
    typesList: [
      {name: 'Geostationary Satellite', description: '24 h period, equatorial, ~35,800 km.', example: 'TV broadcast, telecoms (NigComSat-1R).'},
      {name: 'Low-Earth / Polar Satellite', description: '~90 min period, 400–800 km altitude.', example: 'Weather imaging, spy mapping, ISS.'},
    ],
    characteristics: [
      'Escape velocity (√(2gR)) does NOT depend on rocket mass—a tiny pebble and giant spaceship need the exact same 11.2 km/s!',
      'Notice the negative sign in V = −GM/r means gravitational potential is ZERO at infinity (highest!) and negative closer to Earth.',
    ],
    advantages: [
      'Just three geostationary satellites spaced 120° apart provide worldwide continuous radio, TV, and phone coverage.',
    ],
    disadvantages: [
      'High altitude adds ~0.25 s radio signal delay and makes launch/repair far more expensive than low-Earth orbits.',
    ],
    table: {
      title: 'Orbital Velocity vs Escape Velocity (Earth Surface)',
      headers: ['Quantity', 'Formula', 'Earth Value', 'Depends on Launch Mass?'],
      rows: [
        ['Orbital Velocity (v_o)', '√(gR)', '≈ 7.9 km/s', 'NO'],
        ['Escape Velocity (v_e)', '√(2gR) = √2 v_o', '≈ 11.2 km/s', 'NO'],
        ['Surface Gravity (g)', 'GM / R²', '≈ 9.8–10 m/s²', 'NO (depends on Earth M, R)'],
      ],
    },
    diagram: {
      title: 'Geostationary Orbit vs Earth Rotation (24 h Sync)',
      ascii:
        '            .---- Satellite (35,800 km, T = 24 h) ----.\n' +
        '           /                                           \\\n' +
        '          |         ( Earth: R = 6,400 km )             |\n' +
        '          |             spins W -> E (24 h)             |\n' +
        '           \\___________________________________________/',
      description: 'Because the satellite orbits West-to-East above the equator every 24 hours, it tracks permanently over the same ground dish.',
    },
    workedExamples: [
      {
        problem: 'Taking Earth’s radius R = 6.4 × 10⁶ m and surface g = 10 m/s², calculate the escape velocity from Earth’s surface.',
        steps: [
          'v_e = √(2 g R) = √(2 × 10 × 6.4 × 10⁶) = √(1.28 × 10⁸).',
          'v_e ≈ 1.13 × 10⁴ m/s = 11.3 km/s.',
        ],
        answer: 'Escape velocity ≈ 11.3 km/s.',
      },
      {
        problem: 'At what height above Earth’s surface (radius R) does gravitational acceleration drop to ¼ of its surface value g?',
        steps: [
          'g′/g = R² / (R + h)² = 1/4 → take square root: R/(R + h) = 1/2.',
          'R + h = 2R → h = R (6,400 km above the surface!).',
        ],
        answer: 'Height h = R (≈ 6,400 km above surface).',
      },
    ],
    keyPoints: [
      'F = Gm₁m₂/r²; g = GM/R² (drops as 1/r²!).',
      'v_e = √(2gR) ≈ 11.2 km/s (independent of mass!); v_e = √2 v_o.',
      'Geostationary: T = 24 h, equatorial, W → E, ~35,800 km high.',
      'Astronauts feel weightless because they free-fall alongside their spacecraft (NOT zero gravity!).',
    ],
    topicSummary:
      'Universal gravitation powers inverse-square orbits, escape velocity (√(2gR)), Kepler’s T² ∝ r³ scaling, apparent orbital weightlessness, and 24-hour geostationary communication satellites.',
    practiceQuestions: [
      {question: 'State Newton’s law of universal gravitation and give its formula.', answer: 'Every two masses attract with force proportional to product of masses and inversely proportional to square of distance: F = Gm₁m₂/r².'},
      {question: 'Why is gravitational potential always negative?', answer: 'Reference zero is taken at infinity; since gravity is attractive, work is done BY the field pulling mass inward, dropping energy below zero.'},
      {question: 'State three essential conditions for a geostationary parking orbit.', answer: 'Period = 24 hours; positioned above the equator; orbits West to East matching Earth’s rotation.'},
      {question: 'Explain why astronauts aboard an orbiting space station appear weightless.', answer: 'Both station and astronaut accelerate downward continuously in free fall around Earth, leaving zero normal support force.'},
      {question: 'If distance between two stars doubles, how does their gravitational force change?', answer: 'Drops to one-quarter (¼).'},
      {question: 'Calculate the ratio v_escape / v_orbital near a planet’s surface.', answer: '√2 (≈ 1.414).'},
    ],
  },
  {
    id: 'ss2-physics-t3-s5',
    classLevel: 'SS2',
    term: 'Third Term',
    subject: 'physics',
    order: 24,
    title: 'Electric Cells & Internal Resistance',
    summary:
      'Simple voltaic cell defects (polarization & local action), Leclanché dry cell, Daniell cell, lead-acid accumulator care, potentiometer/Wheatstone bridge intro, and cells in series vs parallel.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Build a simple battery from a lemon, a copper coin, and a zinc nail—it glows a tiny LED for moments before fading out! Understanding polarization, local action, and lead-acid rechargeability explains every battery from wristwatches to solar inverter banks!',
    definitions: [
      {term: 'Polarization', meaning: 'Cell defect where tiny hydrogen gas bubbles cling onto the positive copper plate, insulating it and dropping voltage rapidly (cured by depolarizer MnO₂!).'},
      {term: 'Local Action', meaning: 'Cell defect where impurities (e.g., iron/carbon) inside impure zinc react directly with acid forming mini-cells that eat away zinc even when switched OFF (cured by amalgamating zinc with mercury!).'},
      {term: 'Amalgamation', meaning: 'Coating zinc plates thinly with mercury to seal surface impurities and stop local action.'},
      {term: 'Lead-Acid Accumulator', meaning: 'Rechargeable secondary battery (2 V per cell; 6 cells = 12 V) using Pb (−), PbO₂ (+), and dilute H₂SO₄ electrolyte.'},
      {term: 'Wheatstone Bridge / Meter Bridge', meaning: 'Zero-deflection null bridge finding unknown resistance accurately: R₁/R₂ = l₁ / (100 − l₁).'},
      {term: 'Potentiometer', meaning: 'High-accuracy null-method slide-wire instrument comparing EMFs (E₁/E₂ = l₁/l₂) without drawing ANY current from the test cell!'},
    ],
    formulas: [
      {label: 'Series Identical Cells (n cells)', expression: 'E_total = n E,   r_total = n r', notes: 'Raises voltage AND total r.'},
      {label: 'Parallel Identical Cells (n cells)', expression: 'E_total = E,   r_total = r / n', notes: 'Same voltage; cuts r drastically!'},
      {label: 'Potentiometer & Meter Bridge', expression: 'E₁ / E₂ = l₁ / l₂   |   R₁ / R₂ = l₁ / (100 − l₁)', notes: 'Zero current at balance point!'},
    ],
    sections: [
      {
        heading: 'Curing Simple Cell Defects & Battery Maintenance',
        paragraphs: ['Simple voltaic cells (Cu +, Zn −, dil. H₂SO₄) suffer rapid drop-off from polarization and local action. Industrial cells fix both:'],
        bullets: [
          'Polarization → add oxidizing depolarizer (MnO₂ in Leclanché dry cell; CuSO₄ solution in Daniell cell!).',
          'Local action → use pure zinc or amalgamate zinc plate with mercury.',
          'Lead-acid accumulator care: check acid density with HYDROMETER (~1.25–1.28 full; drops ~1.15 when flat!), top up ONLY with distilled water (never acid unless spilled!), never short-circuit or leave discharged (causes permanent sulphation!).',
        ],
      },
      {
        heading: 'Why a Potentiometer Beats a Voltmeter for Measuring EMF',
        paragraphs: ['An ordinary voltmeter draws a tiny current, creating lost volts (Ir) inside the cell and reading slightly BELOW true EMF! At its balance null point, a potentiometer draws ZERO current (I = 0) — measuring 100% pure true EMF!'],
      },
    ],
    typesList: [
      {name: 'Leclanché Dry Cell (1.5 V)', description: 'Primary; carbon (+), Zn case (−), NH₄Cl paste + MnO₂.', example: 'Torches, wall clocks, remotes.'},
      {name: 'Daniell Cell (1.1 V)', description: 'Primary; steady EMF, Cu (+), Zn (−), porous pot.', example: 'Historical lab standard.'},
      {name: 'Lead-Acid Accumulator (12 V)', description: 'Secondary rechargeable; very low r.', example: 'Cars, motorcycles, solar backup banks.'},
    ],
    characteristics: [
      'A hydrometer floats HIGH in charged dense H₂SO₄ (~1.28 g/cm³) and sinks LOW in discharged weak acid (~1.12 g/cm³).',
    ],
    advantages: [
      'Rechargeable accumulators and lithium batteries handle hundreds of cycles at ultra-low internal resistance.',
    ],
    disadvantages: [
      'Lead-acid cells are heavy, contain corrosive H₂SO₄ and toxic lead, and emit explosive H₂ gas while charging (keep flames away!).',
    ],
    table: {
      title: 'Simple Cell Defects & Fixes vs Battery Types',
      headers: ['Defect / Device', 'Cause / Electrolyte', 'Fix / Key Advantage'],
      rows: [
        ['Polarization', 'H₂ bubbles coating (+) copper plate', 'Oxidizer depolarizer (MnO₂ / CuSO₄)'],
        ['Local Action', 'Impurities inside zinc reacting w/ acid', 'Amalgamate zinc with mercury'],
        ['Dry Cell (1.5 V)', 'NH₄Cl paste + MnO₂', 'Portable, leak-sealed, non-rechargeable'],
        ['Lead-Acid (2 V/cell)', 'Dilute H₂SO₄, Pb/PbO₂ plates', 'Rechargeable, tiny r, high cranking amps'],
      ],
    },
    diagram: {
      title: 'Null-Point Potentiometer Comparing E₁ vs E₂',
      ascii:
        '   +--------[ Driver Cell (2 V) ]--------+\n' +
        '   |                                     |\n' +
        '   A============= l₁ ===> J ============B  (100 cm wire)\n' +
        '   |                      |\n' +
        '   +---[ Test E₁ ]---(G)--+  (Galvanometer reads 0 at balance!)\n' +
        '      E₁ / E₂ = l₁ / l₂  (ZERO current drawn from E₁!)',
      description: 'Sliding jockey J until galvanometer reads zero guarantees zero current leaves the test cell—measuring exact open-circuit EMF cleanly.',
    },
    workedExamples: [
      {
        problem: 'In a meter-bridge experiment, an unknown resistor X in the left gap balances a 10 Ω standard resistor in the right gap at l₁ = 40.0 cm from the left end. Calculate X.',
        steps: [
          'Remaining wire length l₂ = 100.0 − 40.0 = 60.0 cm.',
          'Balance rule: X / 10 = l₁ / l₂ = 40 / 60.',
          'X = 10 × (40 ÷ 60) = 6.67 Ω.',
        ],
        answer: 'Unknown resistor X = 6.67 Ω.',
      },
      {
        problem: 'Four identical cells (each 1.5 V, r = 0.4 Ω) are wired in (a) series, and (b) parallel. State total EMF and internal resistance in each case.',
        steps: [
          '(a) Series: E_total = 4 × 1.5 = 6.0 V; r_total = 4 × 0.4 = 1.6 Ω.',
          '(b) Parallel: E_total = 1.5 V; r_total = 0.4 ÷ 4 = 0.10 Ω.',
        ],
        answer: '(a) 6.0 V, 1.6 Ω; (b) 1.5 V, 0.10 Ω.',
      },
    ],
    keyPoints: [
      'Polarization = H₂ bubbles (fix: MnO₂); Local action = zinc impurities (fix: mercury amalgamation).',
      'Potentiometer beats voltmeter because I = 0 at balance (true EMF!).',
      'Check lead-acid charge state using a hydrometer (density drops as discharged!).',
      'Series cells add E & r; identical parallel cells keep E and cut r to r/n.',
    ],
    topicSummary:
      'Curing polarization and local action enabled modern dry cells and rechargeable accumulators, while null-method potentiometers and meter bridges measure true EMF and resistance with zero loading error.',
    practiceQuestions: [
      {question: 'Name the two major defects of a simple voltaic cell and state how each is prevented.', answer: 'Polarization (cured by depolarizer like MnO₂) and local action (cured by pure zinc or mercury amalgamation).'},
      {question: 'Why does a potentiometer measure EMF more accurately than a standard moving-coil voltmeter?', answer: 'At balance point, a potentiometer draws zero current from the test cell, eliminating internal lost volts (Ir).'},
      {question: 'What instrument checks the state of charge of a car lead-acid battery, and what does it measure?', answer: 'A hydrometer, measuring the specific gravity (density) of the dilute H₂SO₄ electrolyte.'},
      {question: 'Why should you top up a car battery with distilled water rather than tap water or fresh acid?', answer: 'Only water evaporates during normal operation; tap-water minerals contaminate plates and extra acid upsets concentration.'},
      {question: 'Two cells give balance lengths 55 cm and 44 cm on a potentiometer. If E₁ = 1.5 V, find E₂.', answer: 'E₂ = 1.5 × (44/55) = 1.20 V.'},
      {question: 'State one advantage of wiring cells in parallel instead of series.', answer: 'Total internal resistance drops sharply (r/n) and battery delivers current for a much longer time at steady voltage.'},
    ],
  },
];
