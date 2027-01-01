import type {ExtraSubjectTopic} from '../../types';

export const PHOTOGRAPHY_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-photography-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'Second Term',
    order: 1,
    title: 'Action and Sports Photography',
    summary: 'Freezing fast motion, panning techniques, continuous autofocus (AI Servo/AF-C), high shutter speeds, and burst mode.',
    readMinutes: 12,
    definitions: [
      { term: 'Sports Photography', meaning: 'The specialized capture of fast-moving athletic events and sports action.' },
      { term: 'Panning', meaning: 'Tracking a moving subject with the camera while using a slow shutter speed, blurring the background while keeping the subject sharp.' },
      { term: 'Continuous Autofocus', meaning: 'Camera autofocus mode (AI Servo / AF-C) that continuously tracks moving subjects.' },
      { term: 'Burst Mode', meaning: 'Drive mode capturing multiple frames per second while the shutter button is held down.' },
      { term: 'Motion Blur', meaning: 'The streaking or blurring of rapidly moving objects across the image sensor.' }
    ],
    notes: [
      'Sports photography requires anticipation, fast telephoto lenses, and high shutter speeds.',
      'Panning creates a dynamic sense of high speed by blurring backgrounds.'
    ],
    sections: [
      {
        heading: 'Techniques for Freezing Fast Action',
        paragraphs: [
          'To freeze fast athletes or speeding cars, photographers use high shutter speeds (1/1000s to 1/4000s), continuous autofocus (AF-C), and high-speed burst drive modes. Fast telephoto lenses (70-200mm f/2.8) isolate players from distracting stadium backgrounds.',
          'Anticipation is vital: pressing the shutter slightly before the peak action moment occurs.'
        ]
      },
      {
        heading: 'Creative Panning Technique',
        paragraphs: [
          'Panning involves selecting a slower shutter speed (e.g., 1/30s), locking focus on the moving subject, tracking its movement smoothly in the viewfinder, and pressing the shutter while continuing the smooth panning motion. The result is a sharp subject with dramatic motion-blurred background streaks.'
        ]
      }
    ],
    typesList: [
      { name: 'Action Freezing', description: 'Using 1/2000s to freeze water splashes or leaping athletes.' },
      { name: 'Panning Motion', description: 'Using 1/30s with camera tracking to blur background motion.' },
      { name: 'Remote Camera Traps', description: 'Triggering cameras positioned behind goals or above tracks remotely.' }
    ],
    characteristics: [
      'Dynamic, high-energy emotional storytelling.',
      'Requires rapid reaction times and anticipation.',
      'Utilizes advanced autofocus tracking algorithms.'
    ],
    advantages: [
      'Captures thrilling moments invisible to the naked human eye.',
      'High commercial value in sports journalism and advertising.',
      'Creative use of motion blur via panning.'
    ],
    disadvantages: [
      'Requires expensive telephoto lenses with wide maximum apertures.',
      'High failure rate requiring thousands of practice frames.'
    ],
    table: {
      title: 'Action Photography Settings Comparison',
      headers: ['Technique', 'Target Shutter Speed', 'Autofocus Mode', 'Visual Effect'],
      rows: [
        ['Freezing Action', '1/1000s to 1/4000s', 'Continuous (AF-C / AI Servo)', 'Subject and background are completely tack sharp'],
        ['Panning Motion', '1/15s to 1/60s', 'Continuous (AF-C / AI Servo)', 'Subject is sharp; background streaked with motion blur'],
        ['Sports Stadium Low Light', '1/500s (with high ISO)', 'Continuous (AF-C)', 'Balanced exposure under stadium floodlights']
      ]
    },
    diagram: {
      title: 'Panning Technique Motion Flow',
      ascii:
        '   Camera pans smoothly along with moving car (1/30s)\n' +
        '     [Car = Sharp] ──► [Background = Horizontal Motion Blur Streaks]',
      description: 'Visual mechanics of the panning technique.'
    },
    workedExamples: [
      {
        problem: 'If a racing car is traveling at 120 km/h across your frame, and you want to ensure zero motion blur on the car, should you select 1/30s or 1/2000s shutter speed?',
        steps: [
          'High speed requires extremely fast shutter speeds to freeze motion.',
          '1/30s will produce severe motion blur.',
          '1/2000s will freeze the car cleanly.'
        ],
        answer: '1/2000s shutter speed.'
      }
    ],
    keyPoints: [
      'Freezing sports action requires high shutter speeds (1/1000s+) and continuous autofocus.',
      'Panning at slow shutter speeds (1/30s) creates dynamic background motion blur while keeping the subject sharp.',
      'Anticipation of peak action is more important than pure reaction time.'
    ],
    topicSummary: 'Comprehensive guide to sports and action photography, freezing motion, continuous autofocus, and panning.',
    practiceQuestions: [
      {
        question: 'What is the primary photographic technique used to create background motion blur while keeping a moving car sharp?',
        options: ['High shutter speed (1/4000s)', 'Panning', 'Macro focusing', 'High ISO amplification'],
        answer: 'Panning',
        explanation: 'Panning at a slow shutter speed while tracking a subject blurs the background dynamically.'
      },
      {
        question: 'Which autofocus mode should be used for tracking a running athlete toward the camera?',
        options: ['Single Autofocus (AF-S)', 'Continuous Autofocus (AF-C / AI Servo)', 'Manual focus locked at infinity', 'Macro focus'],
        answer: 'Continuous Autofocus (AF-C / AI Servo)',
        explanation: 'Continuous autofocus tracks moving subjects dynamically as distance changes.'
      },
      {
        question: 'What shutter speed is generally required to freeze the wings of a hummingbird in flight?',
        options: ['1/30 second', '1/125 second', '1/1000 to 1/4000 second', '2 seconds'],
        answer: '1/1000 to 1/4000 second',
        explanation: 'Extremely fast wing beats require ultra-fast shutter speeds to freeze.'
      },
      {
        question: 'What is the purpose of camera "burst mode" in sports photography?',
        options: ['To flash bright strobe light', 'To capture multiple continuous frames per second', 'To record 4K video', 'To clean the image sensor'],
        answer: 'To capture multiple continuous frames per second',
        explanation: 'Burst mode shoots rapid sequential frames to catch the exact peak action moment.'
      },
      {
        question: 'If you pan with a runner at 1/30s, what will the background look like?',
        options: ['Completely frozen and sharp', 'Streaked with horizontal motion blur', 'Pitch black', 'Completely white overexposed'],
        answer: 'Streaked with horizontal motion blur',
        explanation: 'Panning motion blurs stationary background elements into horizontal streaks.'
      },
      {
        question: 'Why are fast telephoto lenses (e.g., 70-200mm f/2.8) popular in sports photography?',
        options: ['They are extremely lightweight', 'They magnify distant action and blur distracting backgrounds', 'They are the cheapest lenses available', 'They require no batteries'],
        answer: 'They magnify distant action and blur distracting backgrounds',
        explanation: 'Telephoto reach brings action closer, and wide f/2.8 apertures isolate athletes with background blur.'
      }
    ]
  },
  {
    id: 'sss-photography-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'Second Term',
    order: 2,
    title: 'Macro and Close-Up Photography',
    summary: 'Macro reproduction ratios (1:1), macro lenses, extreme depth of field challenges, ring flashes, and focusing rails.',
    readMinutes: 14,
    definitions: [
      { term: 'Macro Photography', meaning: 'Extreme close-up photography where the subject is photographed at life-size (1:1 magnification) or greater.' },
      { term: 'Magnification Ratio', meaning: 'The ratio between the size of the projection on the sensor and the actual subject size (e.g., 1:1).' },
      { term: 'Ring Flash', meaning: 'A circular flash unit surrounding the lens providing shadowless close-up illumination.' },
      { term: 'Focus Stacking', meaning: 'Combining multiple images taken at different focus distances to achieve deep depth of field in macro shots.' },
      { term: 'Diffraction', meaning: 'Optical softening of an image caused by using excessively small apertures (e.g., f/22).' }
    ],
    notes: [
      'Macro photography reveals miniature worlds invisible to the naked eye (insects, flower stamens, textures).',
      'Depth of field in macro photography is extremely shallow, often measuring only millimeters.'
    ],
    sections: [
      {
        heading: 'Magnification Ratios and Macro Equipment',
        paragraphs: [
          'True macro lenses achieve a 1:1 magnification ratio, meaning the physical size of the subject on the camera sensor matches its real-world size in nature.',
          'Equipment includes macro lenses (60mm, 90mm, 105mm), extension tubes, macro bellows, and ring flashes for even illumination.'
        ]
      },
      {
        heading: 'Overcoming Shallow Depth of Field in Macro',
        paragraphs: [
          'At close macro distances, depth of field shrinks to a razor-thin plane (less than 1mm). Photographers use small apertures (f/11 to f/16), sturdy tripods, and advanced focus stacking software to composite sharp final images.'
        ]
      }
    ],
    typesList: [
      { name: 'True Macro (1:1)', description: 'Life-size sensor projection of small insects and flower parts.' },
      { name: 'Close-Up Photography', description: 'Magnification ratios below 1:1 using diopter filters or extension tubes.' },
      { name: 'Micro-Photography', description: 'Extreme magnification using microscope optics.' }
    ],
    characteristics: [
      'Exquisite microscopic detail and texture visibility.',
      'Razor-thin depth of field requiring precise manual or automated focusing.',
      'Utilizes specialized lighting modifiers like ring flashes.'
    ],
    advantages: [
      'Unveils fascinating hidden details of nature and everyday objects.',
      'High demand in scientific documentation and commercial product advertising.',
      'Can be practiced indoors on tabletop subjects.'
    ],
    disadvantages: [
      'Extremely shallow depth of field makes keeping subjects in focus difficult.',
      'Camera shake is magnified severely at high close-up ratios.'
    ],
    table: {
      title: 'Macro Accessories and Uses',
      headers: ['Accessory', 'Function / Purpose'],
      rows: [
        ['Extension Tubes', 'Spacers placed between lens and body to decrease minimum focus distance and increase magnification'],
        ['Ring Flash', 'Circular flash mounted around lens rim providing shadowless macro illumination'],
        ['Focus Rail', 'Mechanical slider mounting camera for precise millimeter-level focus adjustment'],
        ['Macro Bellows', 'Flexible accordion extension allowing variable high-magnification ratios']
      ]
    },
    diagram: {
      title: 'Extension Tube Magnification Principle',
      ascii:
        '   [Camera Body] ── [Extension Tube Spacer] ── [Lens] ──► (Closer focus / Higher magnification)',
      description: 'How extension tubes increase macro magnification by moving the lens further from the sensor.'
    },
    workedExamples: [
      {
        problem: 'If a 1:1 macro lens photographs an ant that is 5mm long, what is the exact size of the projection recorded on the digital camera sensor?',
        steps: [
          '1:1 magnification ratio means subject size equals sensor projection size.',
          'Subject size = 5mm.',
          'Sensor projection size = 5mm.'
        ],
        answer: '5mm projection on the sensor.'
      }
    ],
    keyPoints: [
      'True macro photography achieves a 1:1 life-size reproduction ratio on the sensor.',
      'Depth of field in macro photography is razor-thin, often less than a millimeter.',
      'Focus stacking combines multiple images at different focus distances for complete sharpness.'
    ],
    topicSummary: 'Comprehensive study of macro photography, magnification ratios, extension tubes, and focus stacking.',
    practiceQuestions: [
      {
        question: 'What does a 1:1 magnification ratio mean in macro photography?',
        options: ['The lens is 1 meter long', 'The image on the sensor is the exact same physical size as the real-world subject', 'The camera shoots 1 photo per second', 'The aperture is set to f/1'],
        answer: 'The image on the sensor is the exact same physical size as the real-world subject',
        explanation: '1:1 ratio indicates life-size projection of the subject onto the sensor.'
      },
      {
        question: 'Why is depth of field such a major challenge in macro photography?',
        options: ['Because it is too deep (everything is in focus)', 'Because it is razor-thin, often measuring only millimeters', 'Because cameras cannot focus closely', 'Because lighting is always too bright'],
        answer: 'Because it is razor-thin, often measuring only millimeters',
        explanation: 'Extreme close-up distance results in very shallow depth of field.'
      },
      {
        question: 'What is the purpose of "focus stacking"?',
        options: ['To store multiple cameras on top of each other', 'To combine multiple images shot at different focus planes into one sharp composite', 'To increase camera battery life', 'To clean macro lenses'],
        answer: 'To combine multiple images shot at different focus planes into one sharp composite',
        explanation: 'Focus stacking overcomes shallow macro depth of field by compositing sharp slices.'
      },
      {
        question: 'What is a ring flash used for in macro photography?',
        options: ['To illuminate close-up subjects shadowlessly from around the lens rim', 'To record audio sound', 'To cool down the camera', 'To mount the camera to a tripod'],
        answer: 'To illuminate close-up subjects shadowlessly from around the lens rim',
        explanation: 'Ring flashes provide even, shadowless frontal illumination for macro subjects.'
      },
      {
        question: 'What do extension tubes do when placed between the camera body and lens?',
        options: ['Increase focal length infinitely', 'Move the lens further from the sensor, decreasing focus distance and increasing magnification', 'Make the lens waterproof', 'Convert digital files to film'],
        answer: 'Move the lens further from the sensor, decreasing focus distance and increasing magnification',
        explanation: 'Extension tubes act as hollow spacers that increase macro magnification.'
      },
      {
        question: 'What optical issue arises if a macro photographer uses an excessively small aperture like f/32?',
        options: ['Extreme sharpness', 'Optical diffraction softening the image', 'Massive motion blur', 'Sensor overheating'],
        answer: 'Optical diffraction softening the image',
        explanation: 'Light bending (diffraction) through tiny apertures softens overall image sharpness.'
      }
    ]
  },
  {
    id: 'sss-photography-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'Second Term',
    order: 3,
    title: 'Architectural and Real Estate Photography',
    summary: 'Vertical converging lines, tilt-shift lenses, wide-angle distortion correction, interior ambient lighting, and HDR blending.',
    readMinutes: 14,
    definitions: [
      { term: 'Architectural Photography', meaning: 'The specialized photography of buildings, interiors, and structures emphasizing aesthetic design.' },
      { term: 'Tilt-Shift Lens', meaning: 'A specialized lens allowing optical correction of perspective convergence without digital cropping.' },
      { term: 'HDR (High Dynamic Range)', meaning: 'Blending multiple exposures of different brightness to capture shadow and highlight details.' },
      { term: 'Converging Lines', meaning: 'Vertical building lines that appear to lean inward when shooting upwards with a tilted camera.' },
      { term: 'Bracketed Exposures', meaning: 'Shooting a series of identical frames at different exposure levels (+2, 0, -2).' }
    ],
    notes: [
      'Architectural photography demands absolute vertical straightness and precise framing.',
      'Balancing bright window light with dim interior room lighting requires HDR or flash blending.'
    ],
    sections: [
      {
        heading: 'Correcting Perspective Convergence',
        paragraphs: [
          'When photographing tall buildings, tilting the camera upward causes parallel vertical walls to converge inward ("falling building effect"). Architectural photographers keep the camera sensor perfectly level and use wide-angle lenses or tilt-shift lenses to shift optics upward optically.',
          'Post-processing software also offers perspective correction transforms.'
        ]
      },
      {
        heading: 'Interior Real Estate Lighting and HDR Blending',
        paragraphs: [
          'Interiors suffer from extreme dynamic range: bright windows blindingly overexposed against dark interior corners. Photographers use bracketed exposures blended via HDR software or combine ambient room light with multiple wireless flashes (flash blending).'
        ]
      }
    ],
    typesList: [
      { name: 'Exterior Architecture', description: 'Showcasing building facades, structural forms, and contextual surroundings.' },
      { name: 'Interior Real Estate', description: 'Capturing spacious, brightly lit rooms for property marketing.' },
      { name: 'Night Architecture', description: 'Illuminated building exteriors shot during blue hour.' }
    ],
    characteristics: [
      'Absolute vertical and horizontal straightness.',
      'Balanced dynamic range showing both interior details and window views.',
      'Carefully staged, clean, clutter-free spaces.'
    ],
    advantages: [
      'Essential for real estate sales, architectural portfolios, and tourism marketing.',
      'Transforms ordinary rooms into luxurious, spacious environments.',
      'High commercial value.'
    ],
    disadvantages: [
      'Requires specialized wide tilt-shift lenses and sturdy leveling tripods.',
      'Complex post-processing and HDR blending time.'
    ],
    table: {
      title: 'Architectural Photography Challenges and Solutions',
      headers: ['Photographic Challenge', 'Root Cause', 'Professional Solution'],
      rows: [
        ['Converging Vertical Walls', 'Camera tilted upward at tall buildings', 'Keep camera level & use tilt-shift lens or software perspective correction'],
        ['Blown-out Window Views', 'Extreme dynamic range between outside and inside', 'HDR bracketed exposure blending or balanced flash fill'],
        ['Distorted Room Proportions', 'Using ultra-wide lenses too close to corners', 'Position camera at chest height and frame straight-on']
      ]
    },
    diagram: {
      title: 'Perspective Convergence vs. Corrected Verticals',
      ascii:
        '   Converging:    / \\   (Leaning inward when camera tilted up)\n' +
        '   Corrected:     ||    (Straight vertical parallel walls using level sensor)',
      description: 'Comparison of distorted converging lines vs optically corrected straight verticals.'
    },
    workedExamples: [
      {
        problem: 'If an interior room has dark corners measuring EV 4 and a bright window measuring EV 12, calculate the dynamic range in stops (EV difference).',
        steps: [
          'Subtract dark measurement from bright measurement: 12 - 4 = 8 EV stops.',
          'Standard camera sensors struggle to capture 8+ stops in a single shot without clipping highlights or shadows.',
          'Therefore, HDR bracketed blending is required.'
        ],
        answer: '8 stops dynamic range difference (requires HDR blending).'
      }
    ],
    keyPoints: [
      'Keep the camera sensor perfectly level to prevent vertical wall convergence.',
      'Tilt-shift lenses correct perspective distortion optically.',
      'HDR blending balances bright window views with dim interior room lighting.'
    ],
    topicSummary: 'Comprehensive guide to architectural and real estate photography, perspective correction, and HDR blending.',
    practiceQuestions: [
      {
        question: 'What causes vertical building walls to appear to lean inward ("falling building effect") in a photo?',
        options: ['Using a high shutter speed', 'Tilting the camera upward at a tall building', 'Using a macro lens', 'Shooting in black and white'],
        answer: 'Tilting the camera upward at a tall building',
        explanation: 'Tilting the camera upward causes parallel vertical lines to converge optically.'
      },
      {
        question: 'What is the function of a "tilt-shift lens" in architectural photography?',
        options: ['To zoom in 100x', 'To correct perspective convergence optically without digital cropping', 'To make indoor rooms look blurry', 'To record video sound'],
        answer: 'To correct perspective convergence optically without digital cropping',
        explanation: 'Tilt-shift lenses allow optical shifting of glass elements to keep verticals straight.'
      },
      {
        question: 'What does HDR stand for in real estate and architectural photography?',
        options: ['High Digital Resolution', 'High Dynamic Range', 'Heavy Dark Reduction', 'Horizontal Depth Ratio'],
        answer: 'High Dynamic Range',
        explanation: 'HDR combines multiple exposures to capture extreme shadow and highlight details.'
      },
      {
        question: 'Why is balancing window light and interior room light difficult in real estate photography?',
        options: ['Windows are made of glass', 'Extreme dynamic range causes windows to blow out white while rooms are dark', 'Rooms have no electricity', 'Cameras cannot focus on glass'],
        answer: 'Extreme dynamic range causes windows to blow out white while rooms are dark',
        explanation: 'Bright daylight outside exceeds the exposure range of dark interiors.'
      },
      {
        question: 'What camera accessory is mandatory for checking that camera alignment is perfectly level?',
        options: ['A spirit level (bubble level) or digital virtual horizon', 'A polarizing filter', 'An external flash', 'An extension tube'],
        answer: 'A spirit level (bubble level) or digital virtual horizon',
        explanation: 'Levels ensure the sensor is perfectly vertical, preventing converging lines.'
      },
      {
        question: 'At what approximate height should a tripod be positioned for standard interior real estate room shots?',
        options: ['Knee height looking up', 'Chest height (approx. 4 to 5 feet) for natural perspective', 'Ceiling height looking down', 'Floor level looking sideways'],
        answer: 'Chest height (approx. 4 to 5 feet) for natural perspective',
        explanation: 'Chest height yields a natural, balanced eye-level perspective of rooms.'
      }
    ]
  },
  {
    id: 'sss-photography-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'Second Term',
    order: 4,
    title: 'Night and Astrophotography',
    summary: 'Long exposures, star trails, Milky Way photography, 500 Rule for shutter speed, light painting, and tripod stability.',
    readMinutes: 14,
    definitions: [
      { term: 'Astrophotography', meaning: 'The specialized photography of astronomical objects, night skies, and stars.' },
      { term: 'Light Painting', meaning: 'A technique where long exposures are made by moving a hand-held light source to illuminate parts of the scene.' },
      { term: 'Star Trails', meaning: 'Circular streaks of stars captured during long exposures due to Earth’s rotation.' },
      { term: '500 Rule', meaning: 'A formula calculating maximum shutter speed before stars blur into streaks (500 divided by lens focal length).' },
      { term: 'Bulb Mode', meaning: 'A shutter setting where the shutter remains open as long as the shutter button is held down.' }
    ],
    notes: [
      'Night photography requires sturdy tripods, manual focus, and long exposure times.',
      'The Earth’s rotation causes stars to streak if shutter speeds are too slow.'
    ],
    sections: [
      {
        heading: 'Capturing the Milky Way and Star Fields',
        paragraphs: [
          'To photograph the Milky Way without star trailing, photographers use the 500 Rule (e.g., with a 24mm lens, 500 / 24 = ~20 seconds max shutter speed). Wide lenses with wide apertures (f/1.4 to f/2.8) and high ISO (3200-6400) capture faint starlight.',
          'Manual focus must be set precisely on a bright star using live view magnification.'
        ]
      },
      {
        heading: 'Light Painting and Star Trails',
        paragraphs: [
          'Light painting uses flashlights or colored LEDs during a 30-second exposure to illuminate dark foreground landscapes artistically. Star trails are captured by stacking hundreds of consecutive long exposures over several hours.'
        ]
      }
    ],
    typesList: [
      { name: 'Milky Way Landscape', description: 'Sharp starry skies paired with dark foreground silhouettes.' },
      { name: 'Star Trails', description: 'Concentric circular star streaks around Polaris (North Star).' },
      { name: 'Light Painting', description: 'Illuminating dark foreground subjects with handheld light sources.' }
    ],
    characteristics: [
      'Fascinating celestial documentation.',
      'Requires complete darkness away from urban light pollution.',
      'Long exposure durations.'
    ],
    advantages: [
      'Reveals celestial wonders invisible to the unaided human eye.',
      'Immense artistic and dramatic visual appeal.',
      'Explores advanced camera manual settings.'
    ],
    disadvantages: [
      'Requires traveling far from city light pollution.',
      'Long waiting times and chilly night working conditions.'
    ],
    table: {
      title: 'The 500 Rule for Star Sharpness Calculation',
      headers: ['Lens Focal Length', 'Calculation (500 / Focal Length)', 'Maximum Sharp Shutter Speed'],
      rows: [
        ['14 mm', '500 / 14', 'approx. 35 seconds'],
        ['24 mm', '500 / 24', 'approx. 20 seconds'],
        ['50 mm', '500 / 50', 'approx. 10 seconds'],
        ['85 mm', '500 / 85', 'approx. 5 seconds']
      ]
    },
    diagram: {
      title: 'Star Trail Rotation Around Celestial Pole',
      ascii:
        '        *   *   *\n' +
        '      *   (★)   *   ◄── [Polaris (North Star) Center Pivot]\n' +
        '        *   *   *',
      description: 'Concentric star trail rotation caused by Earth’s axis rotation.'
    },
    workedExamples: [
      {
        problem: 'Using the 500 Rule, calculate the maximum shutter speed in seconds to prevent star trailing when using a 20mm lens on a full-frame camera.',
        steps: [
          'Identify formula: Max Shutter Speed = 500 / Focal Length.',
          'Substitute Focal Length = 20mm.',
          'Calculate: 500 / 20 = 25 seconds.'
        ],
        answer: '25 seconds maximum shutter speed.'
      }
    ],
    keyPoints: [
      'The 500 Rule calculates maximum shutter speed before stars blur into streaks.',
      'Manual focus must be set precisely on a bright star using screen zoom.',
      'Sturdy tripods and remote cable releases are mandatory for long night exposures.'
    ],
    topicSummary: 'Comprehensive guide to astrophotography, Milky Way capture, the 500 Rule, and light painting.',
    practiceQuestions: [
      {
        question: 'What is the purpose of the "500 Rule" in astrophotography?',
        options: ['To calculate maximum ISO', 'To calculate maximum shutter speed before stars blur into trails', 'To measure lens aperture size', 'To calculate camera battery life'],
        answer: 'To calculate maximum shutter speed before stars blur into trails',
        explanation: 'The 500 Rule (500 divided by focal length) gives max shutter seconds for sharp stars.'
      },
      {
        question: 'Using the 500 Rule, what is the maximum shutter speed for a 50mm lens to keep stars sharp?',
        options: ['50 seconds', '10 seconds', '500 seconds', '1 second'],
        answer: '10 seconds',
        explanation: '500 / 50mm = 10 seconds maximum before stars streak.'
      },
      {
        question: 'How should focus be set when photographing the Milky Way at night?',
        options: ['Autofocus pointing at pitch black sky', 'Manual focus set precisely on a bright star using live view zoom', 'Focus locked at minimum distance', 'Focus set automatically by built-in flash'],
        answer: 'Manual focus set precisely on a bright star using live view zoom',
        explanation: 'Autofocus fails in dark night skies; manual focus on a bright star via live view is required.'
      },
      {
        question: 'What is "light painting"?',
        options: ['Painting real canvas with oil paint under sunlight', 'Using a handheld light source to illuminate dark foregrounds during a long exposure', 'Digital Photoshop brush editing', 'Using bright camera flash'],
        answer: 'Using a handheld light source to illuminate dark foregrounds during a long exposure',
        explanation: 'Light painting sweeps flashlights across dark foregrounds while the shutter is open.'
      },
      {
        question: 'What causes circular star trails in long-exposure night photography?',
        options: ['Camera shaking in the wind', 'The rotation of the Earth on its axis', 'Lens condensation', 'Sensor overheating'],
        answer: 'The rotation of the Earth on its axis',
        explanation: 'Earth’s rotation makes stars appear to rotate in concentric circles around the celestial poles.'
      },
      {
        question: 'Why is a sturdy tripod mandatory for astrophotography?',
        options: ['To hold heavy zoom lenses', 'To lock the camera completely still during 20-30 second exposures', 'To attract lightning', 'To store memory cards'],
        answer: 'To lock the camera completely still during 20-30 second exposures',
        explanation: 'Long exposures require total camera immobility to avoid blurry stars.'
      }
    ]
  },
  {
    id: 'sss-photography-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'Second Term',
    order: 5,
    title: 'Photojournalism and Documentary Photography',
    summary: 'Ethics in photojournalism, storytelling, decisive moment (Henri Cartier-Bresson), truthful representation, and captioning.',
    readMinutes: 12,
    definitions: [
      { term: 'Photojournalism', meaning: 'Journalism that tells a news story through compelling photographs.' },
      { term: 'Decisive Moment', meaning: 'A concept coined by Henri Cartier-Bresson capturing an event where visual and psychological elements coincide perfectly.' },
      { term: 'Ethics', meaning: 'Moral principles governing photojournalists to maintain absolute truth and avoid digital manipulation.' },
      { term: 'Caption', meaning: 'Accompanying text explaining who, what, where, when, and why of a published photograph.' },
      { term: 'Documentary Photography', meaning: 'Long-term photographic documentation of social issues, historical events, or human conditions.' }
    ],
    notes: [
      'Photojournalists have a sacred ethical duty never to alter or fabricate news images.',
      'A powerful documentary photograph can change public policy and awaken global conscience.'
    ],
    sections: [
      {
        heading: 'Ethics and Truth in Photojournalism',
        paragraphs: [
          'Photojournalism requires uncompromised truth. Digitally adding, removing, or altering core elements of a news photo is a severe ethical violation leading to dismissal and loss of professional credibility.',
          'Basic adjustments (exposure, contrast, cropping) are permitted as long as they reflect reality truthfully.'
        ]
      },
      {
        heading: 'The Decisive Moment and Visual Storytelling',
        paragraphs: [
          'Henri Cartier-Bresson defined the "decisive moment" as the fleeting instant when geometric lines, human emotion, and action align perfectly in time. Documentary photographers immerse themselves in communities to tell authentic human stories.'
        ]
      }
    ],
    typesList: [
      { name: 'Spot News Photography', description: 'Immediate capture of breaking news, disasters, and conflicts.' },
      { name: 'Feature Photography', description: 'Human interest stories reflecting everyday life and culture.' },
      { name: 'Documentary Essay', description: 'In-depth long-term visual investigations of social issues.' }
    ],
    characteristics: [
      'Absolute adherence to truth and reality.',
      'Unposed candid moments capturing genuine human emotion.',
      'Accurate, verifiable journalistic captions.'
    ],
    advantages: [
      'Provides powerful visual evidence of historical events and injustice.',
      'Transcends language barriers, communicating universally.',
      'Drives humanitarian aid and social reform.'
    ],
    disadvantages: [
      'Physically dangerous working conditions in war zones and disaster areas.',
      'Ethical dilemmas regarding privacy and exploitation.'
    ],
    table: {
      title: 'Rules of Ethical Photojournalism',
      headers: ['Ethical Guideline', 'Permitted vs. Prohibited'],
      rows: [
        ['Digital Manipulation', 'PERMITTED: Basic exposure & contrast. PROHIBITED: Adding/removing objects in Photoshop'],
        ['Staging News Events', 'PERMITTED: Candid observation. PROHIBITED: Directing or staging fake news scenes'],
        ['Journalistic Captions', 'PERMITTED: Accurate truthful facts. PROHIBITED: Misleading or fabricated descriptions']
      ]
    },
    diagram: {
      title: 'The Decisive Moment Timeline',
      ascii:
        '   Action Building ──► [The Decisive Moment (Click!)] ──► Action Dissolving',
      description: 'Capturing the fleeting intersection of action and emotion.'
    },
    workedExamples: [
      {
        problem: 'If a photojournalist writes a caption for a published news photo, what five core journalistic questions must be answered?',
        steps: [
          'Identify standard journalistic reporting pillars.',
          'The 5 Ws: Who, What, Where, When, and Why.'
        ],
        answer: 'Who, What, Where, When, and Why.'
      }
    ],
    keyPoints: [
      'Photojournalism demands absolute truth and forbids digital object manipulation.',
      'Henri Cartier-Bresson coined the term "decisive moment".',
      'Accurate captions are mandatory for all documentary and news photographs.'
    ],
    topicSummary: 'Comprehensive study of photojournalism ethics, storytelling, the decisive moment, and documentary photography.',
    practiceQuestions: [
      {
        question: 'Who coined the famous photographic concept of "The Decisive Moment"?',
        options: ['Ansel Adams', 'Henri Cartier-Bresson', 'George Eastman', 'Louis Daguerre'],
        answer: 'Henri Cartier-Bresson',
        explanation: 'Henri Cartier-Bresson defined the decisive moment as the fleeting intersection of form and content.'
      },
      {
        question: 'What is considered a severe ethical violation in photojournalism?',
        options: ['Adjusting exposure in post-processing', 'Digitally adding or removing objects from a news photo', 'Shooting in black and white', 'Using a fast shutter speed'],
        answer: 'Digitally adding or removing objects from a news photo',
        explanation: 'Photojournalism requires strict truth; fabricating or altering elements is prohibited.'
      },
      {
        question: 'What must every published news photograph include to provide context?',
        options: ['An artistic color filter', 'An accurate factual caption answering who, what, where, when', 'A price tag', 'A camera model watermark'],
        answer: 'An accurate factual caption answering who, what, where, when',
        explanation: 'Captions provide essential truthful journalistic context.'
      },
      {
        question: 'What is the primary goal of documentary photography?',
        options: ['To sell commercial products', 'To record and tell long-term stories about human conditions and social issues', 'To create fantasy art', 'To win fashion modeling contracts'],
        answer: 'To record and tell long-term stories about human conditions and social issues',
        explanation: 'Documentary photography investigates social realities and historical events.'
      },
      {
        question: 'Spot news photography focuses primarily on:',
        options: ['Studio portraits', 'Immediate breaking news, accidents, and sudden events', 'Macro flower close-ups', 'Underwater coral reefs'],
        answer: 'Immediate breaking news, accidents, and sudden events',
        explanation: 'Spot news covers unforeseen, immediate breaking news events.'
      },
      {
        question: 'Why is unposed candid photography valued in photojournalism?',
        options: ['It looks blurry', 'It captures genuine, unmanipulated human emotions and reactions', 'It requires no camera skill', 'It is cheaper to shoot'],
        answer: 'It captures genuine, unmanipulated human emotions and reactions',
        explanation: 'Candid photography preserves authentic reality without staged interference.'
      }
    ]
  },
  {
    id: 'sss-photography-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'Second Term',
    order: 6,
    title: 'Commercial, Product and Fashion Photography',
    summary: 'Lighting reflective products, sweep backdrops, fashion lighting, commercial styling, and color accuracy.',
    readMinutes: 14,
    definitions: [
      { term: 'Commercial Photography', meaning: 'Photography commissioned for business use in advertising, catalogs, and marketing.' },
      { term: 'Product Photography', meaning: 'The specialized capture of commercial goods for e-commerce and retail display.' },
      { term: 'Seamless Background (Sweep)', meaning: 'A curved paper or cloth backdrop eliminating the harsh line between floor and wall.' },
      { term: 'Specular Reflection', meaning: 'Mirror-like reflection of light off shiny, metallic, or glass product surfaces.' },
      { term: 'Color Checker', meaning: 'A standardized color target used in digital editing to ensure absolute color accuracy.' }
    ],
    notes: [
      'Commercial photography drives consumer sales by presenting products in the most flattering, desirable light.',
      'Reflective products (glass and metal) require specialized diffusion panels to control ugly glare.'
    ],
    sections: [
      {
        heading: 'Product Photography and Handling Reflections',
        paragraphs: [
          'Photographing shiny metal or glass products requires controlling specular reflections. Photographers use large diffusion tents or white cards placed around the product so that reflections appear clean and white rather than reflecting messy room objects.',
          'Seamless paper sweeps provide clean infinite backgrounds.'
        ]
      },
      {
        heading: 'Fashion and Editorial Photography',
        paragraphs: [
          'Fashion photography blends clothing, models, makeup, storytelling, and dramatic lighting. It can range from commercial catalog shoots on white backgrounds to high-concept artistic editorial spreads in magazines.'
        ]
      }
    ],
    typesList: [
      { name: 'E-Commerce Packshots', description: 'Clean product images on pure white backgrounds for online stores.' },
      { name: 'Lifestyle Product Photography', description: 'Products placed in realistic environments with props.' },
      { name: 'Fashion Editorial', description: 'Artistic storytelling shoots featuring models wearing designer clothes.' }
    ],
    characteristics: [
      'Immaculate product styling and dust-free preparation.',
      'Precise color accuracy matching real-world items.',
      'Flattering lighting eliminating distracting glare.'
    ],
    advantages: [
      'Directly drives retail sales and e-commerce conversions.',
      'Showcases product quality and brand prestige.',
      'Lucrative career path in advertising.'
    ],
    disadvantages: [
      'Requires meticulous attention to microscopic dust and scratches.',
      'Expensive studio strobes, light modifiers, and tethered capture gear.'
    ],
    table: {
      title: 'Commercial Lighting Techniques by Product Type',
      headers: ['Product Type', 'Optical Challenge', 'Studio Lighting Solution'],
      rows: [
        ['Glassware & Bottles', 'Transparent refraction and unwanted reflections', 'Backlighting through diffusing panels (dark-field lighting)'],
        ['Shiny Silver / Metal', 'Reflects everything in the room', 'Enclosing product in white diffusion tents or giant softboxes'],
        ['Fashion Models', 'Skin blemishes and clothing fit', 'Large softboxes for flattering skin, wind machines for motion']
      ]
    },
    diagram: {
      title: 'Product Light Tent Setup for Shiny Objects',
      ascii:
        '       [Softbox Left] ──► [White Diffusion Tent] ◄── [Softbox Right]\n' +
        '                                  │\n' +
        '                           [Shiny Product]\n' +
        '                                  │\n' +
        '                              [Camera]',
      description: 'Studio setup eliminating ugly reflections using a diffusion tent.'
    },
    workedExamples: [
      {
        problem: 'If an e-commerce website requires product photos on pure white backgrounds (RGB color value 255, 255, 255), and the background test reads RGB 240, 240, 240 (grey), what lighting adjustment is needed?',
        steps: [
          'The background is too dark (grey instead of pure white).',
          'To make the background pure white, increase background light power or add dedicated background lights behind the sweep.'
        ],
        answer: 'Increase background light power until background reads 255, 255, 255.'
      }
    ],
    keyPoints: [
      'Commercial product photography requires controlling ugly reflections on glass and metal.',
      'Seamless paper sweeps eliminate harsh floor-to-wall horizon lines.',
      'Color accuracy is paramount in retail e-commerce photography.'
    ],
    topicSummary: 'Comprehensive study of commercial product and fashion photography, lighting reflections, and sweeps.',
    practiceQuestions: [
      {
        question: 'What is a "seamless background sweep" used for in product photography?',
        options: ['To clean studio floors', 'To eliminate the harsh horizon line between floor and wall for a clean infinity background', 'To wrap fragile products', 'To reflect camera flash'],
        answer: 'To eliminate the harsh horizon line between floor and wall for a clean infinity background',
        explanation: 'Sweeps curve seamlessly from vertical to horizontal, removing corner lines.'
      },
      {
        question: 'What is the main challenge when photographing shiny metallic or glass products?',
        options: ['They are too heavy', 'Specular reflections mirroring messy room objects', 'They melt under studio lights', 'They absorb all light into pitch black'],
        answer: 'Specular reflections mirroring messy room objects',
        explanation: 'Shiny surfaces act like mirrors, reflecting everything in the surrounding room.'
      },
      {
        question: 'How do photographers eliminate ugly reflections when shooting glassware?',
        options: ['Using direct harsh on-camera flash', 'Using diffusion tents and backlighting (dark-field lighting)', 'Shooting in total pitch darkness', 'Spraying paint on the glass'],
        answer: 'Using diffusion tents and backlighting (dark-field lighting)',
        explanation: 'Diffusion tents soften light and create clean white reflection edges.'
      },
      {
        question: 'What is the primary goal of e-commerce product packshots?',
        options: ['To create abstract art', 'To present clean, accurate product representations on white backgrounds for online buyers', 'To hide product flaws', 'To test shutter speeds'],
        answer: 'To present clean, accurate product representations on white backgrounds for online buyers',
        explanation: 'Packshots provide clear, honest e-commerce retail previews.'
      },
      {
        question: 'What tool is used in digital editing to guarantee absolute color accuracy in commercial work?',
        options: ['A color checker target', 'A magnifying glass', 'A polarizing filter', 'A spirit level'],
        answer: 'A color checker target',
        explanation: 'Color checker targets calibrate digital raw files for exact color fidelity.'
      },
      {
        question: 'Fashion editorial photography differs from commercial catalog shoots because editorial focuses on:',
        options: ['Strictly technical measurement', 'Artistic storytelling, mood, and high-concept design', 'Passport identification', 'Macro insect details'],
        answer: 'Artistic storytelling, mood, and high-concept design',
        explanation: 'Editorial fashion emphasizes artistic storytelling and magazine style.'
      }
    ]
  },
  {
    id: 'sss-photography-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'Second Term',
    order: 7,
    title: 'Digital Darkroom and Image Editing',
    summary: 'RAW vs JPEG files, histogram interpretation, exposure adjustment, contrast curves, cropping, and retouching ethics.',
    readMinutes: 14,
    definitions: [
      { term: 'RAW File', meaning: 'An uncompressed digital image file capturing all unprocessed sensor data.' },
      { term: 'JPEG File', meaning: 'A compressed lossy image file format processed by the camera.' },
      { term: 'Histogram', meaning: 'A graphical bar chart showing the distribution of tones from pure black (left) to pure white (right).' },
      { term: 'Clipping', meaning: 'The loss of highlight or shadow detail where tones are clipped to pure white or pure black.' },
      { term: 'Tone Curve', meaning: 'An editing tool adjusting tonal brightness and contrast across shadows, midtones, and highlights.' }
    ],
    notes: [
      'Shooting in RAW format provides maximum dynamic range and latitude for post-processing recovery.',
      'Histograms are more reliable than camera screens for checking exposure accuracy.'
    ],
    sections: [
      {
        heading: 'RAW vs. JPEG and Histogram Interpretation',
        paragraphs: [
          'RAW files retain all uncompressed sensor data, allowing recovery of blown highlights and dark shadows in editing. JPEG files compress data into smaller 8-bit files with limited editing latitude.',
          'Histograms graph image tones: left represents shadows, middle midtones, right highlights. If a histogram touches the right wall, highlights are clipped (blown out).'
        ]
      },
      {
        heading: 'Fundamental Digital Darkroom Adjustments',
        paragraphs: [
          'Post-processing workflow includes cropping and straightening, white balance correction, exposure and contrast tuning using tone curves, shadow/highlight recovery, sharpening, and local retouching.'
        ]
      }
    ],
    typesList: [
      { name: 'RAW Formats', description: '.CR2/.CR3 (Canon), .NEF (Nikon), .ARW (Sony), .DNG (Universal).' },
      { name: 'Compressed Formats', description: '.JPEG, .PNG, .TIFF.' },
      { name: 'Editing Tools', description: 'Exposure sliders, tone curves, healing brushes, masks.' }
    ],
    characteristics: [
      'Non-destructive editing preserving original RAW files.',
      'Precise tonal control via histograms and curves.',
      'Professional color grading capabilities.'
    ],
    advantages: [
      'Rescues underexposed or overexposed digital shots.',
      'Unlocks creative artistic styling through color grading.',
      'Ensures optimal print and web presentation.'
    ],
    disadvantages: [
      'RAW files have large file sizes requiring massive memory card and hard drive storage.',
      'Requires computer software (Lightroom, Photoshop).'
    ],
    table: {
      title: 'Comparison of RAW vs JPEG Image Formats',
      headers: ['Feature', 'RAW Format', 'JPEG Format'],
      rows: [
        ['Data Compression', 'Uncompressed (contains all sensor data)', 'Compressed (lossy compression discards data)'],
        ['Color Depth', '12 to 14-bit (billions of colors)', '8-bit (16.7 million colors)'],
        ['Editing Latitude', 'Exceptional ability to recover shadows and highlights', 'Limited editing; causes banding and artifacting if pushed'],
        ['File Size', 'Very large file sizes', 'Small file sizes ready for instant sharing']
      ]
    },
    diagram: {
      title: 'Digital Image Histogram Anatomy',
      ascii:
        '   [Shadows] ── [Midtones] ── [Highlights]\n' +
        '     (Left)        (Center)        (Right ──► Clipped Highlights)',
      description: 'Tonal distribution across a camera exposure histogram.'
    },
    workedExamples: [
      {
        problem: 'If a histogram curve is crammed entirely against the far left wall with zero data in midtones and highlights, what is the exposure error?',
        steps: [
          'Left side of histogram represents pure black shadows.',
          'Data crammed against the left wall indicates severe underexposure (crushed blacks).',
          'The image is too dark.'
        ],
        answer: 'Severe underexposure (crushed shadows / blacks).'
      }
    ],
    keyPoints: [
      'RAW files store uncompressed sensor data, providing maximum editing latitude.',
      'Histograms graph image tones from shadows (left) to highlights (right).',
      'Highlight clipping occurs when image data bunches against the far right histogram wall.'
    ],
    topicSummary: 'Comprehensive study of digital darkroom editing, RAW vs JPEG, histograms, and tone curves.',
    practiceQuestions: [
      {
        question: 'What is the primary advantage of shooting in RAW format instead of JPEG?',
        options: ['Files are much smaller', 'RAW files store uncompressed sensor data, offering maximum dynamic range for editing recovery', 'RAW files require no editing', 'JPEG is higher quality than RAW'],
        answer: 'RAW files store uncompressed sensor data, offering maximum dynamic range for editing recovery',
        explanation: 'RAW files preserve all sensor data, allowing shadow and highlight recovery.'
      },
      {
        question: 'On an exposure histogram, what does the far right side represent?',
        options: ['Pure black shadows', 'Midtones', 'Pure white highlights', 'Color saturation'],
        answer: 'Pure white highlights',
        explanation: 'The right side of a histogram represents highlights and bright whites.'
      },
      {
        question: 'What does "clipping" mean on a digital histogram?',
        options: ['Cropping image dimensions', 'Loss of shadow or highlight detail where tones are crushed to pure black or blown to pure white', 'A fast shutter speed', 'A lens optical defect'],
        answer: 'Loss of shadow or highlight detail where tones are crushed to pure black or blown to pure white',
        explanation: 'Clipping occurs when exposure exceeds sensor limits, losing detail.'
      },
      {
        question: 'What is a "tone curve" used for in digital photo editing?',
        options: ['Adjusting lens distortion', 'Precise tonal brightness and contrast adjustments across shadows, midtones, and highlights', 'Sharpening blurry edges', 'Converting color to black and white'],
        answer: 'Precise tonal brightness and contrast adjustments across shadows, midtones, and highlights',
        explanation: 'Tone curves allow surgical control over brightness and contrast.'
      },
      {
        question: 'If a histogram is crammed against the far left wall, the image is:',
        options: ['Overexposed and blown out', 'Severely underexposed with crushed shadows', 'Perfectly balanced', 'Out of focus'],
        answer: 'Severely underexposed with crushed shadows',
        explanation: 'Data bunched on the far left indicates underexposure.'
      },
      {
        question: 'JPEG files differ from RAW files because JPEGs are:',
        options: ['Uncompressed 14-bit files', 'Compressed 8-bit files processed by the camera with limited editing latitude', 'Only readable in professional darkrooms', 'Larger in file size'],
        answer: 'Compressed 8-bit files processed by the camera with limited editing latitude',
        explanation: 'JPEGs are compressed camera-processed files with less recovery headroom.'
      }
    ]
  },
  {
    id: 'sss-photography-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'Second Term',
    order: 8,
    title: 'Exhibition, Printing and Portfolio Presentation',
    summary: 'Color spaces (sRGB vs Adobe RGB), printer profiles, paper types (glossy, matte, fine art), matting, framing, and portfolio curation.',
    readMinutes: 14,
    definitions: [
      { term: 'Color Space', meaning: 'A specific organization of colors (e.g., sRGB, Adobe RGB) ensuring consistent color reproduction.' },
      { term: 'Soft Proofing', meaning: 'Previewing on a calibrated monitor how an image will look when printed.' },
      { term: 'Fine Art Paper', meaning: 'Acid-free archival cotton or rag paper designed for museum-grade photographic printing.' },
      { term: 'Matting', meaning: 'Cardboard border framing a print inside a picture frame, preventing contact with glass.' },
      { term: 'Portfolio', meaning: 'A curated collection of a photographer’s best work showcasing style and professional competence.' }
    ],
    notes: [
      'Printing transforms digital pixels into tangible physical works of art.',
      'Color management (calibrated monitors and printer profiles) ensures printed colors match screen expectations.'
    ],
    sections: [
      {
        heading: 'Color Spaces and Soft Proofing',
        paragraphs: [
          'The sRGB color space is standard for web viewing and mobile screens, whereas Adobe RGB offers a wider color gamut for professional printing. Soft proofing simulates printer ink limits on calibrated monitors before sending files to printers.',
          'Color management prevents unexpected shifts in hue and brightness.'
        ]
      },
      {
        heading: 'Paper Types, Matting and Framing',
        paragraphs: [
          'Glossy papers offer high contrast and vibrant colors but reflect glare. Matte papers diffuse light, offering elegant, reflection-free viewing. Fine art cotton rag papers provide archival longevity lasting over 100 years.',
          'Matting separates prints physically from glass to prevent moisture condensation damage.'
        ]
      }
    ],
    typesList: [
      { name: 'Glossy & Lustre Paper', description: 'High contrast, shiny or semi-gloss finish.' },
      { name: 'Matte Paper', description: 'Smooth, reflection-free paper ideal for fine art.' },
      { name: 'Cotton Rag Fine Art Paper', description: 'Archival textured paper for museum exhibitions.' }
    ],
    characteristics: [
      'Museum-grade archival longevity.',
      'Carefully curated sequential narrative flow in portfolios.',
      'Immaculate matting, framing, and presentation.'
    ],
    advantages: [
      'Transfers digital files into tangible, sellable fine art prints.',
      'Professional portfolios open doors to galleries and commercial clients.',
      'Archival printing preserves memories for generations.'
    ],
    disadvantages: [
      'High cost for professional archival printers, inks, and papers.',
      'Requires meticulous color management calibration.'
    ],
    table: {
      title: 'Photographic Paper Types Comparison',
      headers: ['Paper Type', 'Surface Finish', 'Best Used For'],
      rows: [
        ['Glossy', 'Shiny, highly reflective', 'Vibrant color saturation, commercial snapshots'],
        ['Lustre / Semi-Gloss', 'Slight texture, minimal glare', 'Wedding and portrait photography'],
        ['Matte', 'Flat, non-reflective', 'Fine art moody prints, exhibition displays'],
        ['Cotton Rag Fine Art', 'Textured, heavy archival weight', 'Museum exhibitions, gallery sales']
      ]
    },
    diagram: {
      title: 'Print Framing Structure',
      ascii:
        '   [Glass] ──► [Window Mat (Spacer)] ──► [Fine Art Print] ──► [Backing Board]',
      description: 'Layered cross-section of archival print framing and matting.'
    },
    workedExamples: [
      {
        problem: 'If a photographer is preparing digital image files for a website banner, should they convert the color space to sRGB or Adobe RGB?',
        steps: [
          'Web browsers and mobile screens operate universally in the sRGB color space.',
          'Adobe RGB is intended for wide-gamut printing.',
          'Therefore, web images require sRGB.'
        ],
        answer: 'sRGB color space.'
      }
    ],
    keyPoints: [
      'sRGB is standard for web viewing; Adobe RGB is used for professional printing.',
      'Soft proofing previews how digital prints will look on physical paper.',
      'Archival cotton rag papers and proper matting protect prints for over 100 years.'
    ],
    topicSummary: 'Comprehensive study of color spaces, soft proofing, paper types, framing, and portfolio curation.',
    practiceQuestions: [
      {
        question: 'Which color space is the universal standard for web viewing and mobile screens?',
        options: ['Adobe RGB', 'sRGB', 'CMYK', 'ProPhoto RGB'],
        answer: 'sRGB',
        explanation: 'sRGB is the standard color space for web browsers and online display.'
      },
      {
        question: 'What is the purpose of "soft proofing" in photo printing?',
        options: ['To soften blurry edges', 'To preview on a calibrated monitor how an image will look when printed with specific inks and paper', 'To clean the printer head', 'To compress file size'],
        answer: 'To preview on a calibrated monitor how an image will look when printed with specific inks and paper',
        explanation: 'Soft proofing simulates printer limitations on screen before printing.'
      },
      {
        question: 'Why is a window mat used inside a picture frame for fine art prints?',
        options: ['To make the frame heavier', 'To physically separate the print from touching the glass and preventing moisture damage', 'To add color borders', 'To hold price tags'],
        answer: 'To physically separate the print from touching the glass and preventing moisture damage',
        explanation: 'Mats prevent prints from sticking or condensing against glass.'
      },
      {
        question: 'Which paper type is best known for creating deep, non-reflective fine art exhibition prints?',
        options: ['High gloss paper', 'Matte or cotton rag fine art paper', 'Newsprint paper', 'Plastic laminated paper'],
        answer: 'Matte or cotton rag fine art paper',
        explanation: 'Matte and cotton rag papers diffuse light without shiny glare.'
      },
      {
        question: 'What is a photographer’s portfolio used for?',
        options: ['To store camera batteries', 'To showcase a curated collection of their best work to clients and galleries', 'To clean camera sensors', 'To wrap fragile lenses'],
        answer: 'To showcase a curated collection of their best work to clients and galleries',
        explanation: 'Portfolios present a photographer’s professional style and skill.'
      },
      {
        question: 'What is the primary advantage of archival cotton rag paper?',
        options: ['It dissolves in water', 'Museum-grade longevity lasting over 100 years without yellowing', 'It is the cheapest paper available', 'It glows in the dark'],
        answer: 'Museum-grade longevity lasting over 100 years without yellowing',
        explanation: 'Acid-free cotton rag papers resist aging and yellowing for over a century.'
      }
    ]
  }
];
