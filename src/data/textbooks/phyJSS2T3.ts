import type {LessonTopic} from '../../types';

export const PHY_JSS2_T3_TOPICS: LessonTopic[] = [
  {
    id: 'jss2-physics-t3-s1',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'physics',
    order: 1,
    title: 'Refraction & Lenses Intro',
    summary: 'Explain why light bends across glass and water, distinguish converging and diverging lenses, and link lenses to spectacles and cameras.',
    readMinutes: 12,
    notes: [
      'Refraction is the bending of light when it passes obliquely from one transparent medium into another of different optical density.',
      'Light slows down and bends TOWARD the normal entering glass/water from air; speeds up and bends AWAY from the normal leaving glass into air.',
      'Convex (converging) lenses are thick in the middle and bring parallel rays to a real principal focus.',
      'Concave (diverging) lenses are thin in the middle and spread parallel rays outward from a virtual focus.',
      'Long sight (hypermetropia) is corrected with convex lenses; short sight (myopia) is corrected with concave lenses.',
    ],
    introduction:
      'Dip a straight pencil halfway into a tumbler of clean water and it looks broken at the surface! A swimming pool always looks shallower than it truly is. Both illusions happen because light changes speed—and bends—whenever it crosses between air, water, and glass.',
    definitions: [
      { term: 'Refraction', meaning: 'The bending of a light ray as it passes obliquely between two transparent media of different optical densities.' },
      { term: 'Refractive Index (n)', meaning: 'The ratio of the speed of light in vacuum/air to its speed in a given medium (n = c / v).' },
      { term: 'Principal Focus (F)', meaning: 'The point where parallel rays parallel to the principal axis meet (convex lens) or appear to diverge from (concave lens).' },
      { term: 'Focal Length (f)', meaning: 'The distance from the optical centre of a lens to its principal focus.' },
      { term: 'Normal Line', meaning: 'An imaginary line drawn perpendicular (90°) to the boundary surface at the point where light hits.' },
    ],
    formulas: [
      { label: 'Refractive index', expression: 'n = sin i / sin r = c / v', notes: 'Snell’s law; i = angle of incidence, r = angle of refraction (measured from the normal!).' },
      { label: 'Real vs apparent depth', expression: 'n = real depth / apparent depth', notes: 'Water has n ≈ 1.33, so pools look about 3/4 as deep as they really are.' },
      { label: 'Lens optical centre rule', expression: 'Ray through optical centre passes straight through', notes: 'Used alongside parallel-to-focus rays in simple ray diagrams.' },
    ],
    sections: [
      {
        heading: 'How Light Bends Across Boundaries',
        paragraphs: [
          'Light travels fastest in air/vacuum (~3 × 10⁸ m/s), slower in water (~2.25 × 10⁸ m/s), and slower still in glass (~2 × 10⁸ m/s). Entering a denser medium at an angle makes the light ray bend TOWARD the normal (r < i). Leaving back into air speeds the ray up and bends it AWAY from the normal (r > i).',
          'If a ray strikes the surface straight on along the normal (i = 0°), it slows down or speeds up WITHOUT bending at all (r = 0°).'
        ],
      },
      {
        heading: 'Convex vs Concave Lenses in Daily Life',
        paragraphs: [
          'A convex (converging) lens bulges outward at the centre. Hold one up to sunlight over a dry leaf and it gathers the parallel rays to a bright hot spot—the focal point. Cameras, magnifying glasses, microscopes, and spectacles for long-sightedness all rely on convex lenses.',
          'A concave (diverging) lens curves inward at the centre and spreads incoming rays apart, always producing upright, smaller virtual images. Door peepholes and spectacles for short-sightedness (where distant objects look blurry) use concave lenses.'
        ],
      },
    ],
    typesList: [
      { name: 'Convex (Converging) Lens', description: 'Thick middle, thin edges; bends parallel rays inward to a real focus.', example: 'Magnifying glass, camera lens, human eye lens, long-sight glasses' },
      { name: 'Concave (Diverging) Lens', description: 'Thin middle, thick edges; spreads parallel rays outward.', example: 'Short-sight spectacles, security door peepholes' },
      { name: 'Total Internal Reflection', description: 'When light in glass hits air beyond the critical angle and reflects completely.', example: 'Optical fibres for high-speed internet and sparkling diamonds' },
    ],
    characteristics: [
      'Always measure angles i and r from the NORMAL, never from the glass surface.',
      'Refraction is caused by a change in light speed between media.',
      'Frequency of light never changes during refraction; only speed and wavelength change.',
      'Convex lenses form real inverted images (when object > f) or magnified virtual images (when object < f).',
      'Concave lenses always form upright, diminished, virtual images.',
    ],
    advantages: [
      'Corrective lenses restore clear vision to millions of short-sighted and long-sighted people.',
      'Refraction enables cameras, telescopes, microscopes, and medical endoscopes.',
      'Total internal reflection carries global internet traffic through thin glass fibres.',
    ],
    disadvantages: [
      'Apparent depth illusions can mislead non-swimmers about how deep a river or pool actually is.',
      'Cheap lenses suffer slight colour fringes (chromatic aberration).',
      'Staring at the Sun through a magnifying glass causes instant eye damage or starts fires.',
    ],
    table: {
      title: 'Convex vs Concave Lenses',
      headers: ['Feature', 'Convex (Converging)', 'Concave (Diverging)'],
      rows: [
        ['Shape', 'Thicker in centre than edges', 'Thinner in centre than edges'],
        ['Effect on parallel rays', 'Converges rays to a real focus F', 'Diverges rays from a virtual focus F'],
        ['Image types', 'Real inverted (far) or virtual magnified (close)', 'Always virtual, upright, and smaller'],
        ['Eye defect corrected', 'Long sight (hypermetropia)', 'Short sight (myopia)'],
      ],
    },
    diagram: {
      title: 'Convex vs Concave Lens Ray Paths',
      ascii:
`   Convex (Converging)          Concave (Diverging)
   ----> /\\                     ----> \\  /  ^ (spreads out)
   ---->|  |---> F (focus)      ---->  ||  --->
   ----> \\/                     ----> /  \\  v`,
      description: 'A convex lens bends parallel rays together to meet at the principal focus F; a concave lens bends them outward as if coming from a focus behind the lens.',
    },
    workedExamples: [
      {
        problem: 'A swimming pool has a real depth of 2.0 m. If water has refractive index n = 1.33, calculate the apparent depth seen from straight above.',
        steps: [
          'Formula: n = real depth / apparent depth.',
          'Rearrange: apparent depth = real depth / n = 2.0 / 1.33.',
          'Compute: ≈ 1.50 m.',
        ],
        answer: '1.50 m (it looks 0.50 m shallower than it truly is!).',
      },
      {
        problem: 'Light passes from air into glass at an angle of incidence i = 45° and bends to r = 28°. Which way did it bend and why?',
        steps: [
          'Compare angles: r (28°) is smaller than i (45°).',
          'So the ray bent TOWARD the normal.',
          'Reason: glass is optically denser than air, so light slows down inside glass.',
        ],
        answer: 'Toward the normal, because light slows down entering the optically denser glass.',
      },
      {
        problem: 'State which lens corrects (a) short-sightedness and (b) long-sightedness, explaining why in one line each.',
        steps: [
          'Short-sighted eye focuses distant rays IN FRONT of the retina → needs diverging (concave) lens to push focus back onto retina.',
          'Long-sighted eye focuses near rays BEHIND the retina → needs converging (convex) lens to pull focus forward onto retina.',
        ],
        answer: '(a) Concave (diverging) lens; (b) Convex (converging) lens.',
      },
    ],
    keyPoints: [
      'Air → Glass/Water: bends TOWARD normal (slows down). Glass/Water → Air: bends AWAY from normal (speeds up).',
      'Refractive index n = real depth / apparent depth = c / v.',
      'Convex = converging (magnifying, long sight); Concave = diverging (peepholes, short sight).',
      'A ray entering along the normal (i = 0°) does not bend.',
    ],
    topicSummary: 'Refraction bends light rays whenever they cross between media at different speeds, creating apparent depth illusions and making lenses work. Convex lenses converge rays while concave lenses diverge them to power cameras, microscopes, and corrective spectacles.',
    practiceQuestions: [
      { question: 'Define refraction of light.', answer: 'Refraction is the bending of light as it passes obliquely from one transparent medium into another of different optical density.' },
      { question: 'Why does a straight stick partially dipped in water appear bent?', answer: 'Light rays coming from the submerged part bend away from the normal as they leave water into air, making the submerged end appear shallower and shifted.' },
      { question: 'What happens to a light ray travelling straight along the normal (i = 0°) from air into glass?', answer: 'It slows down inside the glass but passes straight through without bending (r = 0°).' },
      { question: 'A pond is 1.6 m deep and water has refractive index 1.33. Find its apparent depth.', answer: 'Apparent depth = 1.6 / 1.33 ≈ 1.20 m.' },
      { question: 'Distinguish between a convex lens and a concave lens in shape and action.', answer: 'A convex lens is thicker in the middle and converges parallel light rays to a focus; a concave lens is thinner in the middle and diverges parallel light rays.' },
      { question: 'Which type of lens is used in spectacles to correct short-sightedness (myopia)?', answer: 'A concave (diverging) lens.' },
    ],
  },
  {
    id: 'jss2-physics-t3-s2',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'physics',
    order: 2,
    title: 'Dispersion & Colour Spectrum',
    summary: 'See how a triangular prism splits white light into ROYGBIV, understand colour addition/subtraction, and explain why objects show colour.',
    readMinutes: 10,
    notes: [
      'White light is a mixture of seven main spectrum colours: Red, Orange, Yellow, Green, Blue, Indigo, Violet (ROYGBIV).',
      'Dispersion is the splitting of white light into its component colours by a triangular glass prism.',
      'Red bends (deviates) the LEAST; Violet bends the MOST because violet light slows down most in glass.',
      'Primary colours of LIGHT are Red, Green, and Blue (RGB); mixing all three gives WHITE light.',
      'An object’s colour in white light is the colour it REFLECTS—all other colours are absorbed.',
    ],
    introduction:
      'Every rainbow arching across the Nigerian sky after an afternoon rainstorm proves that ordinary white sunlight is secretly a bundle of seven vivid colours travelling together. A simple glass triangular prism unlocks that hidden spectrum right inside the classroom.',
    definitions: [
      { term: 'Dispersion', meaning: 'The separation of white light into its constituent colours when refracted through a prism.' },
      { term: 'Spectrum', meaning: 'The band of seven visible colours (ROYGBIV) formed when white light is dispersed.' },
      { term: 'Primary Colours of Light', meaning: 'Red, Green, and Blue (RGB) — three light colours that combine to make white and other colours.' },
      { term: 'Secondary Colours of Light', meaning: 'Colours made by mixing two primary lights: Yellow (R+G), Cyan (G+B), and Magenta (R+B).' },
      { term: 'Monochromatic Light', meaning: 'Light consisting of a single pure colour/wavelength (e.g., laser light).' },
    ],
    formulas: [
      { label: 'Order of bending in prism', expression: 'Red (least deviated) < O < Y < G < B < I < Violet (most deviated)', notes: 'Red has the longest wavelength; violet has the shortest wavelength.' },
      { label: 'Additive light mixing', expression: 'R + G = Yellow | G + B = Cyan | R + B = Magenta | R + G + B = White', notes: 'Applies to light beams (TV/phone screens), NOT paint pigments!' },
    ],
    sections: [
      {
        heading: 'How a Glass Prism Splits White Light',
        paragraphs: [
          'Inside vacuum or air, all seven colours of white light travel together at the exact same speed. Inside glass, however, violet light slows down slightly more than red light, so violet bends sharply downward while red bends gently.',
          'Placing a second identical prism upside-down beside the first recombines the spread-out ROYGBIV beam back into pure white light—Sir Isaac Newton’s famous proof that the prism does NOT "dye" the light, it merely separates what was already inside.'
        ],
      },
      {
        heading: 'Colour Filters and Why Objects Look Coloured',
        paragraphs: [
          'A green leaf looks green in daylight because its chlorophyll absorbs red, blue, orange, and violet light while REFLECTING green light to your eyes. A pure red shirt illuminated ONLY by pure green light appears BLACK because there is no red light to reflect—the shirt absorbs the green light completely!',
          'Coloured glass filters work by transmission: a blue filter transmits only blue light and absorbs all other colours. White objects reflect all colours; black objects absorb all colours (which is why black clothing feels hottest in strong sun).'
        ],
      },
    ],
    typesList: [
      { name: 'Visible Spectrum (ROYGBIV)', description: 'Seven colours revealed by dispersing white light through a prism or raindrops.', example: 'Rainbow formed opposite the Sun after rainfall' },
      { name: 'Primary Light Colours (RGB)', description: 'Red, Green, and Blue beams emitted by phone and TV pixels.', example: 'White pixel produced when R, G, and B sub-pixels glow equally' },
      { name: 'Secondary Light Colours', description: 'Formed by combining any two primary lights.', example: 'Yellow = Red + Green; Cyan = Green + Blue; Magenta = Red + Blue' },
      { name: 'Colour Filter', description: 'Transparent sheet transmitting only its own colour and absorbing the rest.', example: 'Red cellophane filter passing red light only' },
    ],
    characteristics: [
      'Red light has the longest visible wavelength and refracts least.',
      'Violet light has the shortest visible wavelength and refracts most.',
      'A natural rainbow forms by refraction, dispersion, and internal reflection inside raindrops.',
      'Additive mixing applies to light (RGB → White); subtractive mixing applies to paints.',
      'Pure black surfaces absorb all visible light and convert it to heat.',
    ],
    advantages: [
      'Explains how colour televisions, phone screens, and LED stage lighting generate millions of shades using only RGB.',
      'Light spectra allow astronomers to identify chemical elements inside distant stars.',
      'White-painted roofs reflect sunlight to keep tropical homes noticeably cooler.',
    ],
    disadvantages: [
      'Mixing red, green, and blue paints makes muddy dark brown instead of white (common confusion with light!).',
      'Dark clothing absorbs excess solar heat in hot weather.',
    ],
    table: {
      title: 'Object Appearance Under Different Coloured Lights',
      headers: ['Object Colour', 'Under White Light', 'Under Pure Red Light', 'Under Pure Blue Light'],
      rows: [
        ['White cloth', 'White', 'Red', 'Blue'],
        ['Red shirt', 'Red', 'Red', 'Black (absorbs blue)'],
        ['Green leaf', 'Green', 'Black (absorbs red)', 'Black (absorbs blue)'],
        ['Black shoe', 'Black', 'Black', 'Black'],
      ],
    },
    diagram: {
      title: 'White Light Dispersion Through a Glass Prism',
      ascii:
`                    /\\
   White light     /  \\-----> Red (least bent)
   -------------> /    \\----> Orange / Yellow / Green
                 /______\\---> Blue / Indigo / Violet (most bent)`,
      description: 'Violet rays bend the most while red rays bend the least inside glass, fanning white light out into the continuous ROYGBIV spectrum.',
    },
    workedExamples: [
      {
        problem: 'A yellow banana is viewed inside a darkroom lit ONLY by a pure blue lamp. What colour does the banana appear, and why?',
        steps: [
          'A yellow object reflects red and green light (making yellow) and absorbs blue light.',
          'The room supplies ONLY blue light—no red or green light is present.',
          'Therefore the banana absorbs all incoming blue light and reflects nothing.',
        ],
        answer: 'Black, because it absorbs blue light and has no yellow (or red/green) light to reflect.',
      },
      {
        problem: 'Two spotlight beams—red and green—shine onto the same white screen. What colour appears where they overlap?',
        steps: [
          'A white screen reflects all light colours equally.',
          'Additive light mixing rule: Red + Green = Yellow.',
        ],
        answer: 'Yellow.',
      },
      {
        problem: 'Why does a glass prism bend violet light more than red light?',
        steps: [
          'Different colours have different wavelengths.',
          'Inside glass, violet light slows down slightly more than red light.',
          'Greater speed reduction causes greater bending (deviation).',
        ],
        answer: 'Violet has a shorter wavelength and slows down more in glass than red, so it refracts more strongly.',
      },
    ],
    keyPoints: [
      'Spectrum order: ROYGBIV — Red bends LEAST, Violet bends MOST.',
      'Primary colours of light: Red, Green, Blue (R + G + B = White).',
      'Secondary lights: R+G = Yellow, G+B = Cyan, R+B = Magenta.',
      'Objects look coloured by reflecting their own colour and absorbing the rest.',
    ],
    topicSummary: 'White light is a blend of ROYGBIV colours separated by dispersion in prisms and raindrops. RGB additive mixing explains digital displays, while reflection and absorption explain why objects change appearance under coloured lights.',
    practiceQuestions: [
      { question: 'Define dispersion of light.', answer: 'The splitting of white light into its seven component colours (the visible spectrum) when passing through a triangular glass prism.' },
      { question: 'List the seven colours of the visible spectrum in order from least bent to most bent.', answer: 'Red, Orange, Yellow, Green, Blue, Indigo, Violet.' },
      { question: 'Name the three primary colours of light and state what they produce when combined equally.', answer: 'Red, Green, and Blue; together they produce white light.' },
      { question: 'What colour does a pure red cap appear when illuminated only by pure green light? Explain.', answer: 'Black, because the red cap absorbs green light and has no red light to reflect.' },
      { question: 'What colour is formed when red and blue spotlights overlap on a white wall?', answer: 'Magenta.' },
      { question: 'Why is a white roof cooler than a black roof on a sunny afternoon in Nigeria?', answer: 'White surfaces reflect most incoming sunlight colours, whereas black surfaces absorb nearly all light and convert it into heat.' },
    ],
  },
  {
    id: 'jss2-physics-t3-s3',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'physics',
    order: 3,
    title: 'Sound Speed, Pitch & Ultrasound',
    summary: 'Measure speed of sound using echoes, link pitch to frequency and loudness to amplitude, and describe medical and sonar uses of ultrasound.',
    readMinutes: 12,
    notes: [
      'Sound is a longitudinal mechanical wave produced by vibrating objects; it CANNOT travel in a vacuum.',
      'Approximate speed of sound: air ≈ 340 m/s, water ≈ 1,500 m/s, steel ≈ 5,000 m/s (fastest in solids!).',
      'Echo formula (round trip to wall/seabed and back!): v = 2d / t  ⇒  d = (v × t) / 2.',
      'Pitch depends on frequency (high f = shrill note); loudness depends on amplitude (big A = loud sound).',
      'Human hearing range: 20 Hz to 20,000 Hz. Ultrasound is sound above 20,000 Hz (used in scans and sonar).',
    ],
    introduction:
      'During a thunderstorm you always see the bright lightning flash seconds before hearing the booming thunder—even though both happened at the same instant! Sound travels far slower than light, relies on vibrating particles to spread, and bounces off distant walls or seabeds to produce useful echoes.',
    definitions: [
      { term: 'Echo', meaning: 'A distinct reflected sound heard after the original sound bounces off a hard, distant surface.' },
      { term: 'Pitch', meaning: 'How high or low a musical note sounds; determined by its frequency (Hz).' },
      { term: 'Loudness', meaning: 'The intensity/strength of sound heard; determined by the wave’s amplitude.' },
      { term: 'Ultrasound', meaning: 'Sound waves with frequency above the upper human hearing limit of 20,000 Hz (20 kHz).' },
      { term: 'Reverberation', meaning: 'Multiple prolonged echoes blending together inside an enclosed hall with hard walls.' },
    ],
    formulas: [
      { label: 'Echo distance (round trip)', expression: 'd = (v × t) / 2', notes: 'Divide by 2 because sound travels to the wall AND back to your ears!' },
      { label: 'Lightning distance (approx)', expression: 'd ≈ 340 × t', notes: 'Light arrives nearly instantly, so thunder delay t gives direct one-way distance.' },
      { label: 'Echo speed', expression: 'v = 2d / t', notes: 'Used in school clap-echo experiments facing a flat building wall.' },
    ],
    sections: [
      {
        heading: 'Speed of Sound Across States of Matter',
        paragraphs: [
          'Sound passes fastest through solids (such as steel at ~5,000 m/s) because tightly packed particles bump into their neighbours almost instantaneously. It travels more slowly in liquids (~1,500 m/s in water) and slowest in gases (~340 m/s in warm air) because gas molecules sit far apart.',
          'Soft, porous materials like curtains, carpets, and acoustic foam absorb sound energy and prevent unwanted echoes (reverberation) in recording studios and cinema halls.'
        ],
      },
      {
        heading: 'Pitch, Loudness, and Ultrasound Applications',
        paragraphs: [
          'On an oscilloscope screen, a high-pitched whistle displays tightly packed tall or short waves (high frequency), whereas a deep bass drum displays stretched-out waves (low frequency). Turning up the speaker volume makes the wave crests taller (larger amplitude) without changing frequency.',
          'Humans hear only from 20 Hz to 20,000 Hz. Ultrasound above 20 kHz is harmlessly reflected off internal organs—allowing doctors to image unborn babies safely without X-rays, ships to measure ocean depth using SONAR, and bats to navigate in pitch darkness.'
        ],
      },
    ],
    typesList: [
      { name: 'Infrasound (< 20 Hz)', description: 'Below human hearing range.', example: 'Elephant rumbles and earthquake tremors' },
      { name: 'Audible Sound (20 Hz – 20 kHz)', description: 'Frequency range heard by a healthy human ear.', example: 'Speech, guitar music, traffic horns' },
      { name: 'Ultrasound (> 20 kHz)', description: 'Above human hearing range; creates sharp echoes.', example: 'Prenatal hospital scans, ship SONAR, bat echolocation' },
    ],
    characteristics: [
      'Needs a material medium (solid, liquid, or gas) — silent in a vacuum.',
      'Travels fastest in solids, medium in liquids, slowest in gases.',
      'Echo problems ALWAYS involve a round trip (2d).',
      'Pitch ↔ frequency; Loudness ↔ amplitude; Quality (timbre) ↔ waveform shape.',
      'Minimum wall distance for a distinct echo in air is about 17 m (0.1 s delay).',
    ],
    advantages: [
      'Medical ultrasound scans are safe and non-ionising (no harmful X-ray radiation).',
      'SONAR maps seabeds and detects fish shoals accurately.',
      'Acoustics design uses soft panels to make lecture halls clear and echo-free.',
    ],
    disadvantages: [
      'Very loud sounds damage delicate eardrums and cause noise-induced hearing loss.',
      'Excess reverberation makes speech muddy inside bare concrete auditoriums.',
      'Forgetting the factor of 2 in echo calculations doubles the answer wrongly.',
    ],
    table: {
      title: 'Sound Properties vs Wave Features',
      headers: ['Heard Property', 'Controlled By', 'Effect of Increasing It'],
      rows: [
        ['Pitch', 'Frequency (Hz)', 'Note becomes higher / shriller'],
        ['Loudness', 'Amplitude (A)', 'Sound becomes louder / stronger'],
        ['Quality (Timbre)', 'Waveform shape', 'Distinguishes violin from trumpet on same note'],
        ['Echo clarity', 'Hard flat wall ≥ 17 m', 'Produces clear separate repeat sound'],
      ],
    },
    diagram: {
      title: 'SONAR Depth Measurement (Round Trip = 2d)',
      ascii:
`       [=== Ship ===]
          |      ^
     ping |      | echo
    (down)|  d   |(up)
          v      |
   //////////////////////  Seabed
   Total distance = 2d = v × t   =>   d = (v × t) / 2`,
      description: 'An ultrasound pulse travels downward to the seabed and reflects back to the ship; dividing total travel distance (v × t) by 2 gives the exact ocean depth d.',
    },
    workedExamples: [
      {
        problem: 'A boy claps loudly facing a cliff wall and hears the echo 1.4 s later. If speed of sound in air is 340 m/s, find the distance to the cliff.',
        steps: [
          'Sound travels to the cliff and back (round trip = 2d).',
          'Formula: d = (v × t) / 2 = (340 × 1.4) / 2.',
          'Compute: 476 / 2 = 238 m.',
        ],
        answer: '238 m.',
      },
      {
        problem: 'A fishing boat sends a SONAR pulse down into seawater (v = 1,500 m/s) and receives the echo 0.6 s later. Calculate the water depth.',
        steps: [
          'd = (v × t) / 2 = (1,500 × 0.6) / 2.',
          'Compute: 900 / 2 = 450 m.',
        ],
        answer: '450 m.',
      },
      {
        problem: 'You see a lightning flash and hear thunder 4 s later. How far away is the storm? (v_sound = 340 m/s).',
        steps: [
          'Light arrives virtually instantly, so this is a ONE-WAY journey (do NOT divide by 2!).',
          'd = v × t = 340 × 4 = 1,360 m (1.36 km).',
        ],
        answer: '1,360 m (1.36 km).',
      },
    ],
    keyPoints: [
      'Speed order: solids (~5,000 m/s) > liquids (~1,500 m/s) > gases (~340 m/s); vacuum = 0.',
      'Echo = ROUND TRIP: d = (v × t) / 2. Lightning = ONE WAY: d = v × t.',
      'Pitch = frequency; Loudness = amplitude.',
      'Human hearing = 20 Hz to 20 kHz; ultrasound > 20 kHz.',
    ],
    topicSummary: 'Sound requires a material medium and travels fastest in solids. Pitch and loudness correspond to frequency and amplitude, while ultrasound echoes power safe hospital scanning and maritime SONAR depth finding.',
    practiceQuestions: [
      { question: 'Why does sound travel much faster in steel than in air?', answer: 'Steel particles are tightly packed and vibrate strongly together, passing the longitudinal vibration far faster than widely spaced air molecules.' },
      { question: 'Which wave property controls (a) pitch and (b) loudness of sound?', answer: '(a) Frequency controls pitch; (b) Amplitude controls loudness.' },
      { question: 'State the normal human hearing range and define ultrasound.', answer: 'Human hearing ranges from 20 Hz to 20,000 Hz (20 kHz). Ultrasound is sound above 20,000 Hz.' },
      { question: 'Give two practical applications of ultrasound.', answer: 'Prenatal medical scanning (imaging unborn babies safely) and SONAR (measuring ocean depth or locating submarines).' },
      { question: 'A hiker shouts near a mountain and hears an echo 2.0 s later. Taking speed of sound as 340 m/s, find the distance to the mountain.', answer: 'd = (340 × 2.0) / 2 = 340 m.' },
      { question: 'Why do recording studios cover their walls with thick foam and curtains?', answer: 'Soft porous surfaces absorb sound waves to stop unwanted echoes and reverberation, keeping recordings crisp.' },
    ],
  },
  {
    id: 'jss2-physics-t3-s4',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'physics',
    order: 4,
    title: 'Static Electricity & Lightning',
    summary: 'Understand electron transfer by friction, like/unlike charge forces, the gold-leaf electroscope, and how lightning conductors protect buildings.',
    readMinutes: 11,
    notes: [
      'Static electricity is electric charge resting on an insulating surface, usually built up by friction (rubbing).',
      'ONLY negatively charged electrons move during rubbing—protons remain fixed inside nuclei!',
      'Losing electrons leaves an object positively charged (+); gaining electrons makes it negatively charged (−).',
      'Law of charges: LIKE charges REPEL (+ and +, or − and −); UNLIKE charges ATTRACT (+ and −).',
      'Lightning is a giant spark between charged thunderclouds and the Earth; lightning conductors safely route charge to ground.',
    ],
    introduction:
      'Comb dry hair quickly during the Harmattan and tiny crackles leap out as the plastic comb lifts loose bits of paper! That harmless spark is the exact same physics—on a gigantic scale—that lights up the stormy night sky with lightning bolts.',
    definitions: [
      { term: 'Static Electricity', meaning: 'Stationary electric charges built up on the surface of insulators (often through friction).' },
      { term: 'Insulator', meaning: 'A material (plastic, glass, rubber, dry wood) that does not allow electrons to flow freely through it.' },
      { term: 'Conductor', meaning: 'A material (copper, aluminium, wet skin, earth) that allows electric charges to move freely.' },
      { term: 'Earthing (Grounding)', meaning: 'Connecting a charged object directly to the Earth via a thick conductor so excess charge drains safely away.' },
      { term: 'Gold-Leaf Electroscope', meaning: 'A sensitive instrument used to detect the presence and sign of an electric charge.' },
    ],
    formulas: [
      { label: 'Fundamental charge rule', expression: 'Like repel (+/+ or −/−); Unlike attract (+/−)', notes: 'Charged objects also attract tiny neutral insulators (like paper bits) via induction.' },
      { label: 'Net charge from electron transfer', expression: 'Lost e⁻ ⇒ (+) charge; Gained e⁻ ⇒ (−) charge', notes: 'Protons never jump from object to object during rubbing.' },
    ],
    sections: [
      {
        heading: 'How Friction Charges Insulators',
        paragraphs: [
          'Every neutral atom contains equal numbers of positive protons and negative electrons. When you rub a polythene rod with a dry woollen cloth, friction transfers electrons FROM the cloth TO the polythene rod. The polythene gains negative electrons (becomes −) while the cloth loses electrons (becomes +).',
          'Because plastic is an insulator, the extra charge stays stuck right where you rubbed it. On dry Harmattan days, charges linger long enough to cause small door-handle shocks; in humid rainy weather, moisture leaks charge away rapidly.'
        ],
      },
      {
        heading: 'Thunderstorms, Lightning & Lightning Conductors',
        paragraphs: [
          'Violent upward and downward air currents inside tall thunderclouds rub ice crystals together, separating positive charges near the cloud top and massive negative charges at the cloud base. This negative base repels electrons deep into the ground beneath, making buildings and tall trees strongly positive.',
          'When electric tension grows huge, electrons leap through air in a blinding flash—lightning—heating air violently to create thunder. A tall copper lightning conductor bolted to a roof and buried in damp earth catches the discharge cleanly and routes electrons straight underground without burning the building.'
        ],
      },
    ],
    typesList: [
      { name: 'Charging by Friction', description: 'Rubbing two insulators transfers electrons from one surface to the other.', example: 'Polythene rubbed with wool becomes negatively charged' },
      { name: 'Charging by Induction', description: 'Bringing a charged rod near a conductor shifts charges without touching.', example: 'Charged comb pulling up neutral bits of tissue paper' },
      { name: 'Lightning Conductor', description: 'Sharp-tipped thick copper strip joining roof apex to buried earth plate.', example: 'Installed on tall churches, mosques, schools, and radio masts' },
    ],
    characteristics: [
      'Only electrons move during static charging; protons stay locked inside nuclei.',
      'Repulsion is the only SURE test that an object is charged (charged objects also attract neutral ones).',
      'Dry air preserves static charges; damp/humid air discharges them.',
      'A gold-leaf electroscope’s leaf diverges (rises) whenever a charged rod approaches its cap.',
      'Sharp metal points concentrate charge and discharge quietly into the air.',
    ],
    advantages: [
      'Used beneficially in photocopiers, laser printers, chimney smoke precipitators, and spray painting.',
      'Lightning conductors safely protect tall buildings and telecom towers from fire and structural damage.',
    ],
    disadvantages: [
      'Sparks from static charge can ignite petrol fumes while refuelling aircraft or tankers (earthing straps required!).',
      'Lightning strikes kill people standing under isolated trees or open fields during storms.',
      'Static shocks can ruin sensitive computer microchips if technicians are not earthed.',
    ],
    table: {
      title: 'Common Rubbing Pairs & Resulting Charges',
      headers: ['Rod Material', 'Rubbed With', 'Rod Becomes', 'Cloth Becomes'],
      rows: [
        ['Polythene / Plastic', 'Dry wool / cloth', 'Negative (−) (gains e⁻)', 'Positive (+) (loses e⁻)'],
        ['Glass rod', 'Silk cloth', 'Positive (+) (loses e⁻)', 'Negative (−) (gains e⁻)'],
        ['Ebonite rod', 'Fur', 'Negative (−) (gains e⁻)', 'Positive (+) (loses e⁻)'],
      ],
    },
    diagram: {
      title: 'Lightning Conductor Protecting a Building',
      ascii:
`      ( - - - - Thundercloud - - - - )
                     |
                    \\/  (electrons discharged safely)
                    ▲   sharp copper spike
                   /|\\
                  / | \\  thick copper strip
                 |  |  |  down outside wall
                 |__|__|
               =====+=====  buried metal earth plate`,
      description: 'The pointed copper rod provides the easiest low-resistance path straight down to the damp Earth plate, sparing the building from fire or explosion.',
    },
    workedExamples: [
      {
        problem: 'A glass rod rubbed with silk acquires a positive charge. Explain this in terms of electrons.',
        steps: [
          'Protons never move during rubbing; only outer electrons transfer.',
          'Since the glass rod ends up positively charged, it LOST electrons.',
          'Those electrons moved onto the silk cloth, making the silk negatively charged.',
        ],
        answer: 'Electrons moved from the glass rod to the silk cloth, leaving the glass with more protons than electrons (+).',
      },
      {
        problem: 'Why is repulsion—not attraction—considered the only certain test that an unknown object carries a static charge?',
        steps: [
          'A charged rod attracts BOTH oppositely charged objects AND neutral objects (via induction).',
          'However, only two objects carrying the SAME sign of charge can repel each other.',
        ],
        answer: 'Because a charged object attracts neutral objects too; only repulsion proves both objects carry like electric charges.',
      },
      {
        problem: 'Give two safety rules to follow outdoors during a heavy thunderstorm.',
        steps: [
          'Avoid tall isolated trees, metal poles, and open wet fields where lightning is most likely to strike.',
          'Stay inside a grounded building or metal-bodied car with windows closed, away from wired electronics.',
        ],
        answer: 'Never shelter under tall lone trees or open metal masts; take shelter inside a solid building away from plumbing and wired appliances.',
      },
    ],
    keyPoints: [
      'Static charge transfers ELECTRONS only — protons stay put.',
      'Like charges repel; unlike charges attract; repulsion is the sure test for charge.',
      'Polythene + wool ⇒ polythene (−); Glass + silk ⇒ glass (+).',
      'Lightning conductors safely earth thundercloud discharges away from buildings.',
    ],
    topicSummary: 'Static electricity arises when friction moves electrons between insulators. Understanding attraction, repulsion, and earthing explains both classroom electroscopes and life-saving lightning conductors on tall structures.',
    practiceQuestions: [
      { question: 'Which subatomic particle moves when charging an object by rubbing?', answer: 'Only electrons (negatively charged) move; protons stay fixed inside atomic nuclei.' },
      { question: 'State the basic law of electrostatic charges.', answer: 'Like charges repel each other and unlike charges attract each other.' },
      { question: 'What happens to the leaves of a neutral gold-leaf electroscope when a positively charged rod touches its brass cap?', answer: 'The gold leaf diverges (rises) because electrons flow onto the rod, leaving both the stem and leaf positively charged so they repel.' },
      { question: 'Why is static electricity more noticeable during the dry Harmattan than during the rainy season?', answer: 'Dry air is a good insulator so charge stays trapped on surfaces, whereas humid air leaks charges away quickly.' },
      { question: 'Explain how a lightning conductor protects a tall school block.', answer: 'Its sharp copper point captures/neutralises cloud charge and its thick copper strip safely directs any lightning current straight into a buried earth plate.' },
      { question: 'Why must fuel tankers trail a metal grounding chain or connect an earthing strap before refuelling?', answer: 'To drain away static charge built up by road friction and flowing fuel so no spark can ignite flammable petrol vapour.' },
    ],
  },
  {
    id: 'jss2-physics-t3-s5',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'physics',
    order: 5,
    title: 'Current, Voltage & Resistance',
    summary: 'Master charge flow (I = Q/t), voltage, Ohm’s law (V = IR), and proper connection of ammeters and voltmeters in circuits.',
    readMinutes: 12,
    notes: [
      'Electric current (I) is the rate of flow of electric charge: I = Q / t (unit: ampere, A; 1 A = 1 C/s).',
      'Voltage / potential difference (V) is the energy transferred per unit charge (unit: volt, V).',
      'Resistance (R) opposes current flow (unit: ohm, Ω).',
      'Ohm’s Law: V = I × R (at constant temperature, current is directly proportional to voltage).',
      'Ammeters are ALWAYS connected in SERIES; voltmeters are ALWAYS connected in PARALLEL across a component.',
    ],
    introduction:
      'Picture water flowing through a narrow pipe from a high overhead tank: water flow speed is like current, water height push is like voltage, and a tight kink slowing the water down is like resistance. These three quantities—I, V, and R—govern every flashlight, phone charger, and electric fan on Earth.',
    definitions: [
      { term: 'Electric Current (I)', meaning: 'The rate of flow of electric charge past a point in a circuit, measured in amperes (A).' },
      { term: 'Voltage (Potential Difference, V)', meaning: 'The electrical energy transferred per coulomb of charge moving between two points, measured in volts (V).' },
      { term: 'Resistance (R)', meaning: 'The opposition offered by a conductor to the flow of electric current, measured in ohms (Ω).' },
      { term: 'Ohm’s Law', meaning: 'At constant temperature, the current through a metallic conductor is directly proportional to the potential difference across it (V = IR).' },
      { term: 'Coulomb (C)', meaning: 'The SI unit of electric charge (1 C = 1 A × 1 s).' },
    ],
    formulas: [
      { label: 'Ohm’s Law', expression: 'V = I × R', notes: 'Rearrange as I = V / R or R = V / I.' },
      { label: 'Current & charge', expression: 'I = Q / t   (or Q = I × t)', notes: 'Q in coulombs (C), I in amperes (A), t in seconds (s).' },
      { label: 'Energy from voltage', expression: 'E = Q × V', notes: '1 volt = 1 joule per coulomb (1 J/C).' },
    ],
    sections: [
      {
        heading: 'Conventional Current vs Electron Flow',
        paragraphs: [
          'In metal wires, mobile electrons actually drift from the NEGATIVE (−) terminal of a battery around the circuit to the POSITIVE (+) terminal. However, scientists historically defined conventional current arrows as pointing from (+) to (−)—always follow conventional (+ → −) arrows in circuit diagrams unless asked specifically about electron flow.'
        ],
      },
      {
        heading: 'Connecting Ammeters & Voltmeters Correctly',
        paragraphs: [
          'An ammeter measures current flowing THROUGH a wire, so you must break the circuit and connect the ammeter IN SERIES. It has very low resistance so it does not choke the current.',
          'A voltmeter measures voltage ACROSS two points of a bulb or resistor, so connect it IN PARALLEL across the component. It has very high resistance so almost no current leaks through the meter.'
        ],
        bullets: [
          'Long thin wires have MORE resistance than short thick wires of the same metal.',
          'Heating a metal filament raises its resistance slightly (why light bulb graphs curve gently).',
        ],
      },
    ],
    typesList: [
      { name: 'Ammeter (A)', description: 'Measures electric current in amps; very low resistance.', example: 'Connected directly in series with a lamp' },
      { name: 'Voltmeter (V)', description: 'Measures potential difference in volts; very high resistance.', example: 'Connected in parallel across a resistor' },
      { name: 'Ohmic Conductor', description: 'Follows V = IR with a straight line through the origin.', example: 'Nichrome or copper wire at steady temperature' },
      { name: 'Non-ohmic Device', description: 'Resistance changes with current/temperature (curved V–I graph).', example: 'Filament lamp and LED diode' },
    ],
    characteristics: [
      'Higher voltage pushes MORE current (for fixed R).',
      'Higher resistance allows LESS current (for fixed V).',
      'SI units: current = A, voltage = V, resistance = Ω, charge = C.',
      'For an ohmic resistor, the gradient of a V–I graph equals resistance R.',
      'Convert minutes to seconds before applying Q = I × t.',
    ],
    advantages: [
      'Ohm’s Law predicts safe wire sizes and resistor values in every electronic device.',
      'Standardised symbols make international circuit diagrams readable anywhere.',
    ],
    disadvantages: [
      'Wiring a voltmeter in series accidentally blocks current across the whole circuit.',
      'Wiring an ammeter in parallel creates a dangerous short circuit that blows its fuse.',
    ],
    table: {
      title: 'Current, Voltage & Resistance Summary',
      headers: ['Quantity', 'Symbol', 'SI Unit', 'Meter & Connection'],
      rows: [
        ['Current', 'I', 'Ampere (A)', 'Ammeter — in SERIES'],
        ['Voltage (p.d.)', 'V', 'Volt (V)', 'Voltmeter — in PARALLEL'],
        ['Resistance', 'R', 'Ohm (Ω)', 'Ohmmeter (or V ÷ I)'],
        ['Charge', 'Q', 'Coulomb (C)', 'Computed from Q = I × t'],
      ],
    },
    diagram: {
      title: 'Correct Ammeter & Voltmeter Connections',
      ascii:
`         +------[ Cell (12 V) ]------+
         |                           |
        (A)  <-- Ammeter in SERIES   |
         |                           |
         +------[ Resistor R ]-------+
                 |          |
                 +---(V)----+  <-- Voltmeter in PARALLEL`,
      description: 'Current passes right through the series ammeter (A) and resistor R, while the voltmeter (V) bridges across R in parallel to measure the voltage drop.',
    },
    workedExamples: [
      {
        problem: 'A torch bulb has a resistance of 6 Ω and is connected to a 9 V battery. Calculate the current flowing through it.',
        steps: [
          'Formula: I = V / R.',
          'Substitute: I = 9 V / 6 Ω = 1.5 A.',
        ],
        answer: '1.5 A.',
      },
      {
        problem: 'A current of 2 A flows through a kettle for 3 minutes. How much electric charge passes through it?',
        steps: [
          'Convert time to seconds: 3 min × 60 = 180 s.',
          'Formula: Q = I × t = 2 A × 180 s = 360 C.',
        ],
        answer: '360 C.',
      },
      {
        problem: 'A voltmeter across a heater reads 24 V while an ammeter reads 4 A. Calculate the heater’s resistance.',
        steps: [
          'Formula: R = V / I.',
          'Substitute: R = 24 / 4 = 6 Ω.',
        ],
        answer: '6 Ω.',
      },
    ],
    keyPoints: [
      'Ohm’s law: V = I × R (I = V/R, R = V/I).',
      'Charge: Q = I × t (remember t in seconds!).',
      'Ammeter = SERIES (low resistance); Voltmeter = PARALLEL (high resistance).',
      'Longer/thinner wire = higher resistance.',
    ],
    topicSummary: 'Voltage drives electric current through resistance according to Ohm’s law (V = IR). Connecting ammeters in series and voltmeters in parallel allows safe, accurate measurement of any practical electric circuit.',
    practiceQuestions: [
      { question: 'State Ohm’s Law in words and as a formula.', answer: 'At constant temperature, the current through a metallic conductor is directly proportional to the potential difference across it: V = I × R.' },
      { question: 'How must (a) an ammeter and (b) a voltmeter be connected in a circuit?', answer: '(a) An ammeter is connected in series. (b) A voltmeter is connected in parallel across the component.' },
      { question: 'Calculate the voltage needed to drive 0.5 A through a 24 Ω resistor.', answer: 'V = I × R = 0.5 × 24 = 12 V.' },
      { question: 'A steady current of 3 A flows for 2 minutes. Calculate the total charge passed.', answer: 't = 2 × 60 = 120 s; Q = 3 × 120 = 360 C.' },
      { question: 'Name two factors that increase the electrical resistance of a metal wire.', answer: 'Increasing the wire’s length and decreasing its thickness (cross-sectional area), or raising its temperature.' },
      { question: 'A 12 V car lamp draws 2 A. What is its working resistance?', answer: 'R = V / I = 12 / 2 = 6 Ω.' },
    ],
  },
  {
    id: 'jss2-physics-t3-s6',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'physics',
    order: 6,
    title: 'Series & Parallel Circuits',
    summary: 'Calculate total resistance, current, and voltage in series and parallel circuits, and explain why homes are wired in parallel.',
    readMinutes: 12,
    notes: [
      'Series circuit: ONE single loop — same current everywhere; voltage splits; R_T = R₁ + R₂.',
      'Parallel circuit: MULTIPLE branches — voltage is equal across every branch; current splits; 1/R_T = 1/R₁ + 1/R₂.',
      'Adding resistors in series INCREASES total resistance; adding resistors in parallel DECREASES total resistance.',
      'Nigerian homes are wired in PARALLEL so every bulb/socket gets full 230 V mains and works independently.',
      'If one bulb blows in series, ALL bulbs go out; in parallel, all other bulbs stay lit!',
    ],
    introduction:
      'If you switch off your bedroom light, why do the refrigerator and television in the parlour stay running happily? Because every room in a house sits on its own independent parallel branch! Knowing the exact rules for series and parallel circuits lets you solve resistor puzzles effortlessly.',
    definitions: [
      { term: 'Series Circuit', meaning: 'A circuit with only one single path for current, so components are connected end-to-end.' },
      { term: 'Parallel Circuit', meaning: 'A circuit containing two or more separate branches sharing the same two end junctions.' },
      { term: 'Equivalent (Total) Resistance (R_T)', meaning: 'A single resistor value that produces the exact same current as a group of resistors.' },
      { term: 'Short Circuit', meaning: 'An unintended low-resistance path bypassing a load, causing dangerously high current.' },
    ],
    formulas: [
      { label: 'Series total resistance', expression: 'R_T = R₁ + R₂ + ...', notes: 'Total resistance is ALWAYS larger than the largest single resistor.' },
      { label: 'Parallel total resistance', expression: '1/R_T = 1/R₁ + 1/R₂', notes: 'Product-over-sum shortcut for 2 resistors: R_T = (R₁ × R₂) / (R₁ + R₂).' },
      { label: 'Series I and V rules', expression: 'I_total = I₁ = I₂  |  V_total = V₁ + V₂', notes: 'Same current flows through every component in a single loop.' },
      { label: 'Parallel I and V rules', expression: 'V_total = V₁ = V₂  |  I_total = I₁ + I₂', notes: 'Every branch gets the full supply voltage.' },
    ],
    sections: [
      {
        heading: 'How Series Circuits Behave',
        paragraphs: [
          'In a series circuit, charge has only one track to travel, so the exact same current passes through every lamp and resistor. However, the battery’s voltage is shared among the components (larger resistors take a bigger share of voltage). Adding extra lamps in series increases total resistance, making every lamp dimmer.',
          'Series wiring is useful for putting a switch or safety fuse right inline with an appliance so opening the switch or melting the fuse cuts power completely.'
        ],
      },
      {
        heading: 'Why Homes Use Parallel Wiring',
        paragraphs: [
          'In parallel wiring, every lamp, socket, fan, and fridge connects directly across the full 230 V mains supply. Each appliance operates independently with its own switch—switching off the ceiling fan or losing one blown bulb leaves every other device operating normally at full brightness.',
          'Because parallel branches provide extra lanes for electrons to flow, adding a second resistor in parallel always REDUCES the overall resistance below even the smallest branch resistor.'
        ],
      },
    ],
    typesList: [
      { name: 'Series Connection', description: 'End-to-end single loop; same I, shared V, higher R_T.', example: 'Safety fuse in series with an electric kettle; cheap string lights' },
      { name: 'Parallel Connection', description: 'Side-by-side branches; equal V, shared I, lower R_T.', example: 'House lighting, wall sockets, car headlamps' },
    ],
    characteristics: [
      'Series: R_T adds straight up (always bigger).',
      'Parallel: 1/R_T adds reciprocals (always smaller than smallest single R!).',
      'Two identical resistors R in parallel give exactly R / 2.',
      'Series break stops EVERYTHING; parallel break affects ONLY that single branch.',
      'Total current leaving a battery always equals total current returning to it.',
    ],
    advantages: [
      'Parallel: full mains voltage to every room, independent switching, blown bulb doesn’t darken house.',
      'Series: ideal for switches, fuses, and ammeters that must control or read the full current.',
    ],
    disadvantages: [
      'Series: one broken lamp turns off the whole chain; bulbs dim when more are added.',
      'Parallel: plugging too many high-power appliances into one extension draws excessive total current and overheats wires.',
    ],
    table: {
      title: 'Series vs Parallel Circuits Comparison',
      headers: ['Rule', 'Series Circuit', 'Parallel Circuit'],
      rows: [
        ['Number of paths', '1 single loop', '2 or more branches'],
        ['Current (I)', 'Same everywhere (I = I₁ = I₂)', 'Splits across branches (I = I₁ + I₂)'],
        ['Voltage (V)', 'Splits across loads (V = V₁ + V₂)', 'Same across each branch (V = V₁ = V₂)'],
        ['Total Resistance', 'R_T = R₁ + R₂ (increases)', '1/R_T = 1/R₁ + 1/R₂ (decreases)'],
        ['If 1 bulb blows', 'ALL bulbs go out', 'Other bulbs stay brightly lit'],
      ],
    },
    diagram: {
      title: 'Series vs Parallel Resistors',
      ascii:
`   SERIES:      +---[ 4 Ω ]---[ 6 Ω ]---+     R_T = 4 + 6 = 10 Ω

   PARALLEL:    +---[ 6 Ω ]---+
                |             |               R_T = (6×3)/(6+3) = 2 Ω
                +---[ 3 Ω ]---+`,
      description: 'In series, resistances add directly (10 Ω). In parallel, extra paths lower total resistance to 2 Ω—less than either individual branch.',
    },
    workedExamples: [
      {
        problem: 'Two resistors of 4 Ω and 8 Ω are connected in series across a 24 V battery. Find (a) total resistance and (b) circuit current.',
        steps: [
          '(a) Series: R_T = 4 + 8 = 12 Ω.',
          '(b) Current I = V / R_T = 24 / 12 = 2 A (same through both resistors).',
        ],
        answer: '(a) 12 Ω; (b) 2 A.',
      },
      {
        problem: 'A 6 Ω resistor and a 12 Ω resistor are wired in parallel across a 12 V supply. Find (a) total resistance and (b) total current drawn.',
        steps: [
          '(a) Product-over-sum: R_T = (6 × 12) / (6 + 12) = 72 / 18 = 4 Ω.',
          '(b) Total current I = V / R_T = 12 / 4 = 3 A. (Check: 12/6 = 2 A + 12/12 = 1 A ⇒ 3 A!)',
        ],
        answer: '(a) 4 Ω; (b) 3 A.',
      },
      {
        problem: 'Give two identical 10 Ω resistors. What is their combined resistance in (a) series and (b) parallel?',
        steps: [
          '(a) Series: 10 + 10 = 20 Ω.',
          '(b) Parallel: R_T = R / 2 = 10 / 2 = 5 Ω.',
        ],
        answer: '(a) 20 Ω; (b) 5 Ω.',
      },
    ],
    keyPoints: [
      'Series: same I, shared V, R_T = R₁ + R₂.',
      'Parallel: same V, split I, R_T = (R₁R₂)/(R₁+R₂) — always smaller than smallest branch!',
      'Homes are wired in parallel for independent control and full voltage.',
      'Fuses and switches are always connected in series on the live wire.',
    ],
    topicSummary: 'Series circuits keep current equal along one path and raise total resistance; parallel circuits keep voltage equal across branches, lower total resistance, and allow independent appliance control in every home.',
    practiceQuestions: [
      { question: 'Give two reasons why household lights are connected in parallel rather than in series.', answer: 'Each light receives the full mains voltage (full brightness), and if one bulb blows or is switched off, all other lights keep working independently.' },
      { question: 'Calculate the total resistance of 3 Ω, 5 Ω, and 7 Ω resistors connected in series.', answer: 'R_T = 3 + 5 + 7 = 15 Ω.' },
      { question: 'Find the effective resistance of a 4 Ω and a 4 Ω resistor connected in parallel.', answer: 'R_T = 4 / 2 = 2 Ω.' },
      { question: 'In a series circuit containing a 2 Ω and a 4 Ω resistor across 12 V, find the current through each resistor.', answer: 'R_T = 2 + 4 = 6 Ω. I = 12 / 6 = 2 A through both resistors.' },
      { question: 'Why is a safety fuse always wired in series with an appliance?', answer: 'So that if excess current flows, the fuse melts and breaks the single path, cutting off all current to the appliance immediately.' },
      { question: 'A 6 Ω resistor and a 3 Ω resistor sit in parallel across 6 V. Find the current in each branch and the total current.', answer: 'I₁ = 6/6 = 1 A; I₂ = 6/3 = 2 A; total current = 1 + 2 = 3 A.' },
    ],
  },
  {
    id: 'jss2-physics-t3-s7',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'physics',
    order: 7,
    title: 'Electrical Power & Energy Bills',
    summary: 'Use P = IV and E = P × t to calculate kilowatt-hours (kWh), compute electricity bills, and pick safe fuse ratings.',
    readMinutes: 12,
    notes: [
      'Electrical power P = V × I (also P = I²R or V²/R), measured in watts (W) or kilowatts (kW).',
      'Electrical energy in joules: E = P × t (W × seconds); energy for utility billing: E = kW × hours (kWh).',
      '1 unit on a prepaid electricity meter = 1 kilowatt-hour (1 kWh) = 3.6 × 10⁶ J.',
      'Electricity cost = energy used (kWh) × cost per unit (₦/kWh).',
      'Always choose a fuse slightly ABOVE an appliance’s normal working current (e.g., 3 A fuse for a 2.2 A fan).',
    ],
    introduction:
      'Every time you recharge a prepaid electricity meter in Nigeria, you are buying units of electrical energy—kilowatt-hours (kWh). Knowing how power ratings convert into running costs helps you spot which appliances drain units fastest and how to pick safe fuses that prevent electrical fires.',
    definitions: [
      { term: 'Electrical Power (P)', meaning: 'The rate at which an appliance converts electrical energy into heat, light, or motion (P = VI, unit: W).' },
      { term: 'Kilowatt-hour (kWh)', meaning: 'The commercial unit of electrical energy used when a 1 kW (1,000 W) appliance runs for 1 full hour.' },
      { term: 'Fuse', meaning: 'A thin metal wire designed to melt and break the circuit safely when current exceeds a safe limit.' },
      { term: 'Live, Neutral & Earth Wires', meaning: 'Live (brown) carries high voltage; Neutral (blue) completes return path; Earth (green/yellow) safely grounds metal casings.' },
    ],
    formulas: [
      { label: 'Electrical power', expression: 'P = V × I', notes: 'Also P = I²R and P = V² / R; 1 kW = 1,000 W.' },
      { label: 'Billing energy (kWh)', expression: 'E (kWh) = P (kW) × t (hours)', notes: 'Always divide watts by 1,000 and minutes by 60!' },
      { label: 'Electricity bill cost', expression: 'Cost = E (kWh) × tariff per kWh', notes: '1 kWh = 1 prepaid meter unit = 3,600,000 J.' },
      { label: 'Safe fuse current', expression: 'I_normal = P / V', notes: 'Pick the next standard fuse rating above I_normal (e.g., 3 A, 5 A, or 13 A).' },
    ],
    sections: [
      {
        heading: 'Computing Electricity Bills in kWh',
        paragraphs: [
          'Because a single joule is tiny, electricity companies measure energy in kilowatt-hours (kWh). A 2,000 W (2 kW) electric iron used for 3 hours consumes 2 × 3 = 6 kWh (6 units). At ₦70 per kWh, that ironing session costs 6 × ₦70 = ₦420.',
          'Heating appliances (irons, water heaters, kettles, AC units) have massive power ratings (1,000–3,000 W) compared to LED bulbs (10–15 W), so swapping incandescent bulbs for LEDs and unplugging heaters saves huge amounts on monthly bills.'
        ],
      },
      {
        heading: 'Fuses, Earthing & Safe Plug Wiring',
        paragraphs: [
          'Inside a standard three-pin plug, the LIVE wire carries the fuse and switch so breaking the circuit removes dangerous voltage from the appliance. The EARTH wire bolts directly to the metal casing of kettles or pressing irons: if a loose live wire touches the casing, huge current rushes straight down the earth wire, immediately blowing the fuse instead of electrocuting the user.'
        ],
      },
    ],
    typesList: [
      { name: 'Low-Power Devices (5–100 W)', description: 'Cheap to run even for many hours.', example: 'LED lamps, phone chargers, standing fans, laptops' },
      { name: 'High-Power Heaters (1–3 kW)', description: 'Consume prepaid units rapidly.', example: 'Electric irons, boiling rings, ovens, air conditioners' },
      { name: 'Safety Fuse / MCB', description: 'Cuts power automatically during overload or short circuit.', example: '3 A, 5 A, 13 A plug fuses and distribution board breakers' },
    ],
    characteristics: [
      '1 kW = 1,000 W; 1 kWh = 3.6 × 10⁶ J.',
      'Heating elements use far more power than lighting/electronics.',
      'Fuses and switches ALWAYS go on the LIVE wire.',
      'Standard UK/Nigerian plug fuse ratings: 3 A, 5 A, and 13 A.',
      'A fuse rated too low blows immediately; rated too high fails to protect against fire.',
    ],
    advantages: [
      'Helps households budget prepaid electricity units accurately.',
      'Correct fuses and earthing dramatically reduce house fires and electrocution.',
      'LED technology cuts lighting energy costs by up to 80%.',
    ],
    disadvantages: [
      'Overloading one wall socket with multiple heaters trips breakers or melts insulation.',
      'Damaged bare wires touching damp floors create fatal shock hazards.',
    ],
    table: {
      title: 'Typical Appliance Power & Running Energy (5 Hours)',
      headers: ['Appliance', 'Power Rating', 'kW Value', 'Energy in 5 h (kWh)'],
      rows: [
        ['LED bulb', '10 W', '0.01 kW', '0.05 kWh'],
        ['Ceiling fan', '75 W', '0.075 kW', '0.375 kWh'],
        ['Television', '100 W', '0.10 kW', '0.50 kWh'],
        ['Electric iron', '2,000 W', '2.00 kW', '10.0 kWh'],
      ],
    },
    diagram: {
      title: 'Three-Pin Plug Wiring Safety Check',
      ascii:
`            [ Earth (Green/Yellow) ]
                     |
   [ Neutral (Blue) ]    [ Fuse ]---[ Live (Brown) ]
       (return)           (always on LIVE wire!)`,
      description: 'The fuse protects the live wire before current enters the appliance; the earth pin guards metal casings against accidental live faults.',
    },
    workedExamples: [
      {
        problem: 'An electric kettle rated 2,000 W is used for 30 minutes each day for 10 days. At ₦60 per kWh, find the total electricity cost.',
        steps: [
          'Convert power to kW: 2,000 W ÷ 1,000 = 2 kW.',
          'Total time in hours: (30 / 60) h/day × 10 days = 0.5 × 10 = 5 hours.',
          'Energy E = 2 kW × 5 h = 10 kWh (units).',
          'Cost = 10 × ₦60 = ₦600.',
        ],
        answer: '10 kWh costing ₦600.',
      },
      {
        problem: 'A 1,200 W pressing iron runs on 240 V mains. Calculate its normal current and choose a safe fuse from 3 A, 5 A, or 13 A.',
        steps: [
          'Normal current I = P / V = 1,200 / 240 = 5 A.',
          'A 5 A fuse sits right on the edge and may nuisance-blow on start-up.',
          'Pick the next standard rating above 5 A: 13 A.',
        ],
        answer: '5 A normal current; use a 13 A fuse.',
      },
      {
        problem: 'Four 15 W LED bulbs stay on for 6 hours. Calculate energy used in (a) kWh and (b) joules.',
        steps: [
          'Total power = 4 × 15 W = 60 W = 0.06 kW.',
          '(a) E = 0.06 kW × 6 h = 0.36 kWh.',
          '(b) In joules: 60 W × (6 × 3,600 s) = 60 × 21,600 = 1,296,000 J.',
        ],
        answer: '(a) 0.36 kWh; (b) 1,296,000 J.',
      },
    ],
    keyPoints: [
      'P = V × I; convert W → kW (÷1,000) and min → h (÷60) for bills.',
      '1 meter unit = 1 kWh = 3.6 × 10⁶ J.',
      'Fuses and switches belong on the LIVE (brown) wire.',
      'Earth wire prevents shocks from faulty metal-cased appliances.',
    ],
    topicSummary: 'Electrical power (P = VI) tells you how quickly devices use energy, while kilowatt-hours (kWh) calculate real electricity bills. Proper fuse ratings and three-pin earthing keep every household installation safe.',
    practiceQuestions: [
      { question: 'Write the formula linking electrical power, voltage, and current, and state the SI unit of power.', answer: 'P = V × I; the SI unit of power is the watt (W).' },
      { question: 'Define one kilowatt-hour (1 kWh).', answer: 'The electrical energy transferred by a 1 kW (1,000 W) appliance operating continuously for 1 hour (equal to 3.6 × 10⁶ J).' },
      { question: 'A 1,500 W boiling ring runs for 2 hours. At ₦80 per kWh, calculate the cost.', answer: 'P = 1.5 kW; E = 1.5 × 2 = 3 kWh; Cost = 3 × ₦80 = ₦240.' },
      { question: 'A 480 W fan operates on 240 V mains. Find its working current and suitable fuse (3 A, 5 A, or 13 A).', answer: 'I = 480 / 240 = 2 A; choose a 3 A fuse (next rating above 2 A).' },
      { question: 'On which wire must a safety fuse always be connected, and why?', answer: 'On the live wire, so that blowing the fuse disconnects the dangerous high-voltage supply completely from the appliance.' },
      { question: 'Explain the safety role of the earth wire on an electric kettle.', answer: 'If a live wire touches the metal body, the earth wire provides a low-resistance route to ground, drawing a surge that melts the fuse immediately and prevents electric shock.' },
    ],
  },
  {
    id: 'jss2-physics-t3-s8',
    classLevel: 'JSS2',
    term: 'Third Term',
    subject: 'physics',
    order: 8,
    title: 'Magnetic Fields & Electromagnetism',
    summary: 'Map bar-magnet field lines (North → South), build electromagnets with coils and soft iron, and see how doorbells and cranes work.',
    readMinutes: 12,
    notes: [
      'Like magnetic poles repel (N–N, S–S); unlike poles attract (N–S).',
      'Magnetic field lines run OUTSIDE a magnet from North (N) to South (S) and never cross each other.',
      'Only magnetic materials (iron, steel, nickel, cobalt) are attracted by magnets — NOT copper, aluminium, or wood.',
      'Passing electric current through a solenoid coil creates a magnetic field; inserting a soft iron core makes a strong temporary electromagnet.',
      'Make an electromagnet stronger by: increasing current, adding more turns of wire, or inserting a soft iron core.',
    ],
    introduction:
      'Without magnetism and electromagnetism there would be no electric bells, loudspeakers, scrapyard car cranes, or electric motors! Passing ordinary current through a coiled wire turns electricity into controllable magnetism you can switch ON and OFF in an instant.',
    definitions: [
      { term: 'Magnetic Field', meaning: 'The region around a magnet or current-carrying conductor where a magnetic force is experienced.' },
      { term: 'Solenoid', meaning: 'A long cylindrical coil of insulated copper wire carrying an electric current.' },
      { term: 'Electromagnet', meaning: 'A temporary magnet formed by placing a soft iron core inside a current-carrying solenoid.' },
      { term: 'Soft Magnetic Material', meaning: 'Material (like soft iron) that magnetises quickly and loses magnetism immediately when current stops.' },
      { term: 'Hard Magnetic Material', meaning: 'Material (like steel) that is harder to magnetise but keeps magnetism permanently.' },
    ],
    formulas: [
      { label: 'Field-line direction rule', expression: 'Arrows point N → S outside the magnet', notes: 'Closely packed lines near the poles indicate the strongest magnetic force.' },
      { label: 'Strength factors', expression: 'More turns + Higher current + Soft iron core = Stronger magnet', notes: 'Switching off current demagnetises a soft iron electromagnet immediately.' },
    ],
    sections: [
      {
        heading: 'Magnetic Field Patterns Around Bar Magnets',
        paragraphs: [
          'Sprinkle iron filings over a sheet of paper resting on a bar magnet and tap gently: the filings curve gracefully from the North pole around to the South pole, bunching thickest right at the ends where the field is strongest. Field lines NEVER cross each other.',
          'Earth itself acts like a giant tilted bar magnet, which is why the North-seeking needle of a hiker’s compass points toward geographic North.'
        ],
      },
      {
        heading: 'Building & Strengthening an Electromagnet',
        paragraphs: [
          'Wrap insulated copper wire tightly around a soft iron nail and connect the ends to a battery: the nail suddenly picks up paper clips! Disconnect one wire and the clips drop instantly because soft iron loses its magnetism the moment current stops.',
          'Scrapyard cranes drop tons of steel cars cleanly by switching off current; electric doorbells, relays, and loudspeakers all rely on switching electromagnetic pull rapidly on and off.'
        ],
      },
    ],
    typesList: [
      { name: 'Permanent Magnet (Steel)', description: 'Keeps magnetism long-term without electricity.', example: 'Compass needles, fridge magnets, speaker rings' },
      { name: 'Electromagnet (Soft Iron)', description: 'Temporary magnetism switched ON/OFF by electric current.', example: 'Scrapyard cranes, electric doorbells, relay switches' },
      { name: 'Non-magnetic Materials', description: 'Show no attraction to magnets whatsoever.', example: 'Copper, aluminium, brass, glass, plastic, wood' },
    ],
    characteristics: [
      'Every magnet always has both a North and a South pole (no isolated monopole).',
      'Repulsion is the only SURE test that an object is itself a magnet (magnets attract unmagnetised iron too!).',
      'Field lines point N → S outside, are closest at the poles, and never cross.',
      'Soft iron is used for electromagnets; steel is used for permanent magnets.',
      'Reversing battery terminals reverses the N and S poles of an electromagnet.',
    ],
    advantages: [
      'Electromagnets can be turned ON/OFF instantly and adjusted in strength via current.',
      'Enables heavy scrapyards, circuit breakers, electric bells, relays, and MRI medical scanners.',
    ],
    disadvantages: [
      'Requires continuous electrical current to maintain magnetic lift.',
      'Heating occurs in coils carrying very high currents.',
      'Dropping or heating permanent magnets strongly weakens their alignment.',
    ],
    table: {
      title: 'Soft Iron vs Steel in Magnetism',
      headers: ['Property', 'Soft Iron', 'Steel'],
      rows: [
        ['Ease of magnetising', 'Magnetises very easily', 'Harder to magnetise'],
        ['Retains magnetism?', 'No (loses it immediately)', 'Yes (stays permanent)'],
        ['Best used for', 'Electromagnets, relays, transformers', 'Compass needles, permanent bar magnets'],
      ],
    },
    diagram: {
      title: 'Bar Magnet Field Lines & Soft-Iron Electromagnet',
      ascii:
`   Bar Magnet:                    Electromagnet:
         , - - - - ,              +----(((((((((----+
       /             \\            |   [soft iron]   |
     [  N  =======  S  ]          |                 |
       \\             /            +-----[Battery]---+
         ' - - - - '
     (Arrows: N ---> S outside)   (Pick up clips while ON!)`,
      description: 'Magnetic field lines arch smoothly from N to S outside a bar magnet; wrapping a current-carrying coil around soft iron produces a strong switchable electromagnet.',
    },
    workedExamples: [
      {
        problem: 'A student tests a shiny metal nail with the North pole of a magnet and sees it pull together. Does this prove the nail is a magnet?',
        steps: [
          'A magnet attracts BOTH an opposite magnetic pole (S) AND any unmagnetised magnetic metal (iron/steel).',
          'To test properly, turn the nail around and bring its other end near the North pole.',
          'Only if one end is REPELLED is the nail definitely a magnet.',
        ],
        answer: 'No — attraction could mean it is simply unmagnetised iron. Repulsion is the only sure test of a magnet.',
      },
      {
        problem: 'State three ways to make a homemade nail electromagnet pick up more paper clips.',
        steps: [
          'Increase the electric current (use more batteries in series).',
          'Wind more turns of insulated copper wire tightly around the nail.',
          'Ensure the core is soft iron rather than wood or plastic.',
        ],
        answer: '(1) Increase current, (2) add more coil turns, (3) use a soft iron core.',
      },
      {
        problem: 'Why is soft iron—not steel—used as the core of a scrapyard lifting electromagnet?',
        steps: [
          'A scrapyard crane must pick up steel cars and then DROP them cleanly into a crusher.',
          'Soft iron loses magnetism immediately when the current is switched off, releasing the load.',
          'Steel would stay magnetised and refuse to drop the scrap metal!',
        ],
        answer: 'Soft iron magnetises quickly when current is ON and demagnetises immediately when switched OFF so scrap drops cleanly.',
      },
    ],
    keyPoints: [
      'Magnetic field lines run N → S outside the magnet and never cross.',
      'Only iron, steel, nickel, and cobalt are strongly magnetic.',
      'Strengthen electromagnet: more current, more turns, soft iron core.',
      'Soft iron = temporary (electromagnets); Steel = permanent (bar magnets/compasses).',
    ],
    topicSummary: 'Magnetic fields extend from North to South poles around magnets and current-carrying coils. Pairing a coiled solenoid with a soft iron core produces controllable electromagnets vital to doorbells, relays, and industrial lifting cranes.',
    practiceQuestions: [
      { question: 'State the direction of magnetic field lines outside a bar magnet.', answer: 'From the North (N) pole to the South (S) pole.' },
      { question: 'List three magnetic metals and two non-magnetic metals.', answer: 'Magnetic: iron, steel, nickel (or cobalt). Non-magnetic: copper, aluminium (or gold, brass).' },
      { question: 'Why is repulsion the only certain test that an object is a permanent magnet?', answer: 'Because a magnet also attracts unmagnetised iron or steel; only two like magnetic poles repel each other.' },
      { question: 'Give three ways to increase the strength of an electromagnet.', answer: 'Increase the current, increase the number of coil turns, and insert a soft iron core inside the coil.' },
      { question: 'Explain why soft iron is preferred to steel in electric doorbells and scrapyard cranes.', answer: 'Soft iron gains magnetism rapidly when current flows and loses it immediately when current stops, allowing the bell hammer or crane to release cleanly.' },
      { question: 'What happens to the poles of an electromagnet if you reverse the battery connections?', answer: 'The current reverses direction, so the North and South poles swap places.' },
    ],
  },
];
