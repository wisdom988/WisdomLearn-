import type {ExtraSubjectTopic} from '../../types';

export const PHOTOGRAPHY_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-photography-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'Third Term',
    order: 1,
    title: 'Studio Lighting Setup and Multiple Strobes',
    summary: 'Three-point lighting (key, fill, backlight), hair lights, light meters, flash synchronization, and studio modifiers.',
    readMinutes: 14,
    definitions: [
      { term: 'Three-Point Lighting', meaning: 'A classic lighting setup using a key light, fill light, and back/rim light.' },
      { term: 'Key Light', meaning: 'The primary and strongest light source illuminating the subject.' },
      { term: 'Fill Light', meaning: 'A secondary light source used to soften and fill in shadows cast by the key light.' },
      { term: 'Rim / Hair Light', meaning: 'A light placed behind the subject to separate them from the background with a glowing edge.' },
      { term: 'Flash Meter', meaning: 'A handheld device measuring flash intensity to determine correct camera exposure.' }
    ],
    notes: [
      'Mastering multi-strobe studio lighting allows total creative control over shadows and highlights.',
      'The lighting ratio between key and fill lights determines the contrast mood.'
    ],
    sections: [
      {
        heading: 'The Three-Point Lighting System',
        paragraphs: [
          'The three-point lighting system is the foundation of professional studio work. The Key Light provides primary directional illumination (placed 45 degrees to the side and above). The Fill Light sits on the opposite side to control shadow darkness.',
          'The Backlight (Hair light) illuminates shoulders and hair from behind, creating separation from background walls.'
        ]
      },
      {
        heading: 'Studio Modifiers and Flash Meters',
        paragraphs: [
          'Modifiers shape the quality of light: softboxes and umbrellas diffuse light into soft glows; snoots and barndoors concentrate light into tight focused beams. Handheld flash meters ensure precise strobe power calibration.'
        ]
      }
    ],
    typesList: [
      { name: 'Key Light', description: 'Primary directional illumination casting main shadows.' },
      { name: 'Fill Light', description: 'Secondary soft light illuminating shadow areas.' },
      { name: 'Hair / Rim Light', description: 'Backlight separating subject from background.' },
      { name: 'Background Light', description: 'Light illuminating background sweep evenly.' }
    ],
    characteristics: [
      'Absolute control over contrast, mood, and illumination.',
      'Professional studio aesthetic without unpredictable ambient light.',
      'Synchronized wireless flash triggers.'
    ],
    advantages: [
      'Consistent results regardless of weather or time of day.',
      'Professional polish for portraits, fashion, and commercial work.',
      'Precise shadow sculpting.'
    ],
    disadvantages: [
      'High equipment cost for studio strobes, stands, and modifiers.',
      'Complex setup and cabling.'
    ],
    table: {
      title: 'Three-Point Lighting Roles and Placement',
      headers: ['Light Source', 'Position Relative to Subject', 'Primary Purpose'],
      rows: [
        ['Key Light', '45° angle to side, slightly above eye level', 'Provides primary illumination and defines facial contours'],
        ['Fill Light', 'Opposite side of key light', 'Fills in and softens shadows cast by key light'],
        ['Hair / Rim Light', 'Behind subject pointing toward shoulders/head', 'Creates glowing edge separation from background'],
        ['Background Light', 'Aimed at background sweep', 'Controls background brightness and color']
      ]
    },
    diagram: {
      title: 'Three-Point Studio Lighting Setup',
      ascii:
        '                   [Background]\n' +
        '         [Hair Light] ──► [Subject] ◄── [Fill Light]\n' +
        '                            │\n' +
        '                    [Key Light (Main)]\n' +
        '                            │\n' +
        '                        [Camera]',
      description: 'Overhead schematic of a classic three-point studio lighting setup.'
    },
    workedExamples: [
      {
        problem: 'If your key light meter reading is f/11 and your fill light meter reading is f/5.6 (a 2-stop difference), calculate the lighting ratio.',
        steps: [
          'Key light (f/11) is 2 stops brighter than fill light (f/5.6).',
          'In stop ratios, 1 stop = 2:1; 2 stops = 4:1 lighting ratio.'
        ],
        answer: '4:1 lighting ratio.'
      }
    ],
    keyPoints: [
      'Three-point lighting consists of key, fill, and hair/rim lights.',
      'The key light provides primary illumination; the fill light softens shadows.',
      'Studio modifiers like softboxes and umbrellas diffuse hard strobe light.'
    ],
    topicSummary: 'Comprehensive study of multi-strobe studio lighting setups, three-point lighting, and modifiers.',
    practiceQuestions: [
      {
        question: 'What is the primary light source in a three-point lighting setup called?',
        options: ['Fill light', 'Key light', 'Hair light', 'Background light'],
        answer: 'Key light',
        explanation: 'The key light is the primary, strongest light source defining the subject.'
      },
      {
        question: 'What is the function of the fill light in studio portraiture?',
        options: ['To blind the model', 'To soften and lighten shadows cast by the key light', 'To illuminate the background', 'To record audio sound'],
        answer: 'To soften and lighten shadows cast by the key light',
        explanation: 'Fill lights control contrast by filling in dark shadow areas.'
      },
      {
        question: 'Where is the hair or rim light positioned in a three-point setup?',
        options: ['Directly in front of the lens', 'Behind the subject pointing toward the shoulders and head', 'Underneath the subject’s feet', 'Inside a softbox'],
        answer: 'Behind the subject pointing toward the shoulders and head',
        explanation: 'Hair lights create glowing edge separation separating subject from background.'
      },
      {
        question: 'What is a "softbox" used for in studio photography?',
        options: ['To play music', 'To diffuse hard strobe light into soft, gentle illumination', 'To store camera lenses', 'To measure flash power'],
        answer: 'To diffuse hard strobe light into soft, gentle illumination',
        explanation: 'Softboxes scatter strobe light through diffusing material for soft shadows.'
      },
      {
        question: 'What device does a studio photographer use to measure flash strobe intensity accurately?',
        options: ['A thermometer', 'A flash meter (light meter)', 'A spirit level', 'A compass'],
        answer: 'A flash meter (light meter)',
        explanation: 'Flash meters measure incident flash output for exact f-stop settings.'
      },
      {
        question: 'A 4:1 lighting ratio means the key light is how many stops brighter than the fill light?',
        options: ['1 stop', '2 stops', '4 stops', '8 stops'],
        answer: '2 stops',
        explanation: 'Each stop doubles light intensity; a 4:1 ratio equals a 2-stop difference.'
      }
    ]
  },
  {
    id: 'sss-photography-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'Third Term',
    order: 2,
    title: 'Wedding and Event Photography',
    summary: 'Candid event documentation, group posing, ceremony timeline management, flash bounce techniques, and backup gear.',
    readMinutes: 14,
    definitions: [
      { term: 'Event Photography', meaning: 'The professional documentation of social gatherings, weddings, and corporate functions.' },
      { term: 'Bounce Flash', meaning: 'Directing flash head upward or sideways into a white wall or ceiling to create soft, flattering ambient light.' },
      { term: 'Group Posing', meaning: 'Arranging multiple people hierarchically for crisp, well-lit group photographs.' },
      { term: 'Redundancy', meaning: 'Carrying backup cameras, lenses, memory cards, and flashes to prevent equipment failure disasters.' },
      { term: 'Candid Shot', meaning: 'An unposed photograph captured spontaneously during an event.' }
    ],
    notes: [
      'Wedding photography combines portraiture, photojournalism, fashion, and extreme pressure management.',
      'Equipment redundancy is mandatory because weddings cannot be re-shot if gear fails.'
    ],
    sections: [
      {
        heading: 'Managing Wedding Timelines and Ceremonies',
        paragraphs: [
          'Successful wedding photographers coordinate closely with wedding planners and couples to establish detailed timelines (bridal prep, ceremony, couple portraits, family formals, reception speeches, and dancing).',
          'Anticipation is critical during fast-moving ceremonies (ring exchanges, first kiss) where missing the moment is irreversible.'
        ]
      },
      {
        heading: 'Bounce Flash and Lighting in Dark Venues',
        paragraphs: [
          'Wedding receptions often take place in dark hotel ballrooms or churches. Direct on-camera flash creates harsh, ugly shadows. Professional photographers bounce speedlight flashes off white ceilings or walls behind them to create large, soft, flattering overhead illumination.'
        ]
      }
    ],
    typesList: [
      { name: 'Bridal Preparation', description: 'Intimate candid moments of makeup, dress, and rings.' },
      { name: 'Ceremony Documentation', description: 'Unobtrusive capture of vows, rings, and exit.' },
      { name: 'Formal Family Formals', description: 'Structured, well-lit group portraits of family members.' },
      { name: 'Reception & Dancing', description: 'Dynamic flash-lit dance floor celebration coverage.' }
    ],
    characteristics: [
      'High-pressure, fast-paced environment requiring meticulous organization.',
      'Dual-card slot cameras backing up files instantly.',
      'Interpersonal grace handling emotional guests and families.'
    ],
    advantages: [
      'Extremely lucrative commercial photography sector.',
      'Immense emotional satisfaction preserving life’s most precious milestones.',
      'Varied creative challenges.'
    ],
    disadvantages: [
      'Extremely long, exhausting working hours (10-14 hours on foot).',
      'High-stress responsibility because moments cannot be repeated.'
    ],
    table: {
      title: 'Essential Wedding Photography Checklist',
      headers: ['Event Phase', 'Key Shots Required'],
      rows: [
        ['Bridal Prep', 'Dress details, rings, makeup application, mother helping veil'],
        ['Ceremony', 'Processional, altar exchange, ring exchange, first kiss, recessional'],
        ['Family Formals', 'Couple with parents, siblings, extended family (structured list)'],
        ['Reception', 'Grand entrance, first dance, speeches, cake cutting, dancing party']
      ]
    },
    diagram: {
      title: 'Bounce Flash Principle in Dark Venues',
      ascii:
        '   [Speedlight Flash] ──► Aimed at [White Ceiling]\n' +
        '                                  │\n' +
        '                       Soft ambient light washes down onto [Couple]',
      description: 'How bouncing flash off ceilings creates soft, flattering event lighting.'
    },
    workedExamples: [
      {
        problem: 'If a wedding photographer carries two camera bodies, each with dual SD card slots writing simultaneous backup copies, how many total memory cards are recording data at any moment?',
        steps: [
          'Camera 1 has 2 slots = 2 cards writing simultaneously.',
          'Camera 2 has 2 slots = 2 cards writing simultaneously.',
          'Total active recording cards = 2 + 2 = 4 cards.'
        ],
        answer: '4 simultaneous backup memory cards.'
      }
    ],
    keyPoints: [
      'Equipment redundancy (backup cameras, lenses, flashes) is mandatory for weddings.',
      'Bounce flash off white ceilings softens harsh on-camera flash in dark venues.',
      'Meticulous timeline planning ensures no key ceremony moment is missed.'
    ],
    topicSummary: 'Comprehensive study of wedding and event photography, bounce flash, timeline planning, and redundancy.',
    practiceQuestions: [
      {
        question: 'Why is equipment redundancy (carrying backup cameras and lenses) critical in wedding photography?',
        options: ['To look professional', 'Because wedding moments are irreversible and gear failure cannot be fixed by re-shooting', 'To make camera bags heavier', 'To satisfy insurance rules'],
        answer: 'Because wedding moments are irreversible and gear failure cannot be fixed by re-shooting',
        explanation: 'Weddings happen once; backup gear prevents total disaster if equipment fails.'
      },
      {
        question: 'What is the purpose of "bounce flash" in dark indoor event venues?',
        options: ['To blind guests', 'To redirect flash into ceilings or walls, creating soft, flattering ambient light', 'To drain batteries faster', 'To add green color casts'],
        answer: 'To redirect flash into ceilings or walls, creating soft, flattering ambient light',
        explanation: 'Bouncing flash creates large, soft overhead light sources instead of harsh direct flash.'
      },
      {
        question: 'What is a candid photograph at a wedding?',
        options: ['A heavily posed group portrait', 'An unposed, spontaneous photo capturing genuine moments', 'A photo shot in total darkness', 'A selfie of the photographer'],
        answer: 'An unposed, spontaneous photo capturing genuine moments',
        explanation: 'Candid photos capture unscripted, natural human emotions.'
      },
      {
        question: 'What is the function of dual-card slot cameras in professional event work?',
        options: ['To play music', 'To record simultaneous backup copies of image files to two cards at once', 'To double shutter speed', 'To connect to Wi-Fi'],
        answer: 'To record simultaneous backup copies of image files to two cards at once',
        explanation: 'Simultaneous dual recording prevents data loss if one memory card corrupts.'
      },
      {
        question: 'Which event phase requires the most rigorous structured checklist to ensure no family members are forgotten?',
        options: ['Cake cutting', 'Family formal portraits', 'Dancing party', 'Bridal shoe details'],
        answer: 'Family formal portraits',
        explanation: 'Formal group shots require a planned list to ensure all relatives are included.'
      },
      {
        question: 'How long do professional wedding photography assignments typically last on event day?',
        options: ['30 minutes', '1 to 2 hours', '10 to 14 hours', '3 days'],
        answer: '10 to 14 hours',
        explanation: 'Weddings span full days from early bridal prep to late night dancing.'
      }
    ]
  },
  {
    id: 'sss-photography-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'Third Term',
    order: 3,
    title: 'Drone and Aerial Photography',
    summary: 'UAV drone operation regulations, airspace safety, bird’s-eye perspective, aerial composition, and panorama stitching.',
    readMinutes: 14,
    definitions: [
      { term: 'Aerial Photography', meaning: 'Taking photographs from an elevated aircraft, helicopter, or unmanned aerial vehicle (drone).' },
      { term: 'UAV (Unmanned Aerial Vehicle)', meaning: 'An aircraft piloted by remote control or onboard computers (a drone).' },
      { term: 'Bird’s-Eye View', meaning: 'A top-down perspective looking straight down from the sky onto the earth.' },
      { term: 'Gimbal', meaning: 'A motorized stabilizing pivoting mount holding the drone camera steady against wind vibration.' },
      { term: 'Airspace', meaning: 'Portions of the atmosphere regulated by aviation authorities for flight safety.' }
    ],
    notes: [
      'Drone photography unlocks breathtaking top-down perspectives of landscapes and architecture.',
      'Pilot safety, weather awareness, and local aviation regulations are legally mandatory.'
    ],
    sections: [
      {
        heading: 'Aerial Perspective and Composition',
        paragraphs: [
          'Drones elevate cameras hundreds of feet into the air, revealing geometric patterns, winding roads, coastlines, and architectural layouts invisible from ground level. Straight-down (nadir) shots turn roads and rivers into abstract graphic art.',
          'Compositions rely on strong lines, shadows, and contrasting colors.'
        ]
      },
      {
        heading: 'Safety, Regulations and Technical Operation',
        paragraphs: [
          'Drone operators must obey aviation laws: avoiding airports, military zones, crowds, and flying within visual line of sight. Motorized gimbals stabilize cameras against wind turbulence, ensuring sharp photos and smooth 4K video.'
        ]
      }
    ],
    typesList: [
      { name: 'Nadir (Top-Down) Shots', description: 'Straight down perspective creating geometric patterns.' },
      { name: 'Oblique Aerials', description: 'Angled horizon shots combining sky and landscape elevation.' },
      { name: 'Aerial Panoramas', description: 'Stitching multiple drone frames into giant high-resolution maps.' }
    ],
    characteristics: [
      'Unique elevated perspective impossible from ground level.',
      'Motorized stabilization overcoming wind vibration.',
      'Advanced GPS and obstacle-avoidance safety systems.'
    ],
    advantages: [
      'Revolutionized real estate, landscape, and documentary storytelling.',
      'Affordable access to professional aerial views.',
      'High client impact and commercial demand.'
    ],
    disadvantages: [
      'Strict legal regulations and no-fly zones.',
      'Vulnerable to high winds, rain, and battery life limits.'
    ],
    table: {
      title: 'Aerial Perspective Comparison',
      headers: ['Perspective Type', 'Camera Angle', 'Visual Effect'],
      rows: [
        ['Nadir (Top-Down)', '90 degrees straight down', 'Turns landscapes and buildings into abstract geometric graphic art'],
        ['Oblique', '45 degrees angled view', 'Combines elevated horizon with subject topography'],
        ['Eye-Level Drone', 'Low hovering height', 'Smooth cinematic sweeping motion close to terrain']
      ]
    },
    diagram: {
      title: 'Drone Nadir vs Oblique Angles',
      ascii:
        '   Nadir (90° Straight Down):   [Drone] ──► ⬇ [Ground Map Art]\n' +
        '   Oblique (45° Angled View):   [Drone] ──► ↘ [Horizon + Landscape]',
      description: 'Comparison of nadir top-down and oblique aerial camera angles.'
    },
    workedExamples: [
      {
        problem: 'If a drone battery allows a maximum safe flight time of 25 minutes, and transit to the shooting location takes 4 minutes each way, calculate the remaining active shooting time.',
        steps: [
          'Calculate total transit time: 4 minutes outbound + 4 minutes return = 8 minutes.',
          'Subtract transit time from total battery time: 25 minutes - 8 minutes.',
          'Calculate: 17 minutes.'
        ],
        answer: '17 minutes of active shooting time.'
      }
    ],
    keyPoints: [
      'Drones unlock unique elevated perspectives and top-down (nadir) graphic compositions.',
      'Motorized gimbals stabilize drone cameras against wind vibration.',
      'Pilots must obey local aviation laws, no-fly zones, and airspace safety rules.'
    ],
    topicSummary: 'Comprehensive study of drone aerial photography, perspective composition, gimbals, and aviation safety.',
    practiceQuestions: [
      {
        question: 'What is a "nadir" shot in drone photography?',
        options: ['A low angle shot looking up', 'A straight-down 90-degree perspective looking directly at the earth', 'A selfie shot of the pilot', 'A blurry motion shot'],
        answer: 'A straight-down 90-degree perspective looking directly at the earth',
        explanation: 'Nadir shots point straight down, creating abstract geometric patterns from above.'
      },
      {
        question: 'What is the function of a motorized drone gimbal?',
        options: ['To make the drone fly faster', 'To stabilize the camera against wind turbulence and vibration', 'To recharge batteries in flight', 'To store memory cards'],
        answer: 'To stabilize the camera against wind turbulence and vibration',
        explanation: 'Gimbals keep drone cameras perfectly level and steady against wind movement.'
      },
      {
        question: 'Why must drone pilots obey local aviation authorities and no-fly zones?',
        options: ['To avoid expensive parking tickets', 'To ensure airspace safety and prevent collisions with manned aircraft', 'To improve camera shutter speed', 'To save battery power'],
        answer: 'To ensure airspace safety and prevent collisions with manned aircraft',
        explanation: 'Aviation regulations prevent drone crashes with airplanes and helicopters.'
      },
      {
        question: 'What visual effect does an oblique aerial perspective provide?',
        options: ['Only pitch black images', 'An angled view combining elevated horizon with landscape topography', 'Microscopic cell magnification', 'Underwater refraction'],
        answer: 'An angled view combining elevated horizon with landscape topography',
        explanation: 'Oblique shots angle the camera at 45 degrees, capturing sky and ground.'
      },
      {
        question: 'What is a major environmental limitation for drone flight operations?',
        options: ['High winds, rain, and extreme cold draining batteries', 'Too much sunshine', 'Absence of gravity', 'Loud bird noises'],
        answer: 'High winds, rain, and extreme cold draining batteries',
        explanation: 'Bad weather and wind turbulence make safe drone flight impossible.'
      },
      {
        question: 'Aerial photography differs from ground photography primarily because aerial photography provides:',
        options: ['Lower resolution', 'Elevated perspectives revealing patterns and layouts invisible from the ground', 'Only black and white colors', 'No focus control'],
        answer: 'Elevated perspectives revealing patterns and layouts invisible from the ground',
        explanation: 'Elevation provides expansive overviews and unique geographic layouts.'
      }
    ]
  },
  {
    id: 'sss-photography-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'Third Term',
    order: 4,
    title: 'Experimental and Creative Photography Techniques',
    summary: 'Long exposure water/stars, motion blur, intentional camera movement (ICM), macro abstracts, and double exposure.',
    readMinutes: 14,
    definitions: [
      { term: 'Intentional Camera Movement (ICM)', meaning: 'Moving the camera deliberately during a long exposure to create abstract impressionistic art.' },
      { term: 'Double Exposure', meaning: 'Superimposing two distinct images into a single photographic frame.' },
      { term: 'Light Painting', meaning: 'Drawing with handheld flashlights during long exposures in dark environments.' },
      { term: 'High-Speed Photography', meaning: 'Capturing split-second events (water droplets splashing, balloons bursting) using high-speed flash.' },
      { term: 'Abstract Photography', meaning: 'Focusing on color, texture, and form without emphasizing recognizable subjects.' }
    ],
    notes: [
      'Experimental photography pushes beyond documentary recording into pure artistic impressionism.',
      'Intentional Camera Movement (ICM) turns ordinary forests into painterly brushstrokes.'
    ],
    sections: [
      {
        heading: 'Intentional Camera Movement (ICM) and Abstract Art',
        paragraphs: [
          'ICM involves selecting a slow shutter speed (e.g., 1/2s) and panning, tilting, or zooming the camera deliberately while exposing the sensor. The resulting image resembles an impressionist oil painting rather than a sharp photograph.',
          'Abstract photography isolates shapes, colors, and textures from everyday objects.'
        ]
      },
      {
        heading: 'High-Speed Photography and Double Exposure',
        paragraphs: [
          'High-speed photography freezes micro-second events like milk drops splashing or bullets piercing fruit, utilizing high-speed flash durations (1/10,000s) or laser triggers. Double exposure blends portrait silhouettes with natural forest landscapes.'
        ]
      }
    ],
    typesList: [
      { name: 'Intentional Camera Movement (ICM)', description: 'Painterly motion blur created by moving the camera.' },
      { name: 'High-Speed Splash Photography', description: 'Freezing water droplets using high-speed strobe flash.' },
      { name: 'In-Camera Double Exposure', description: 'Blending two exposures into one surreal image.' }
    ],
    characteristics: [
      'Surreal, artistic, and impressionistic visual styles.',
      'Requires experimentation, trial, and creative vision.',
      'Breaks traditional technical rules deliberately for artistic effect.'
    ],
    advantages: [
      'Unleashes boundless personal creativity and artistic expression.',
      'Produces unique, gallery-worthy fine art images.',
      'Transforms mundane subjects into fascinating visual wonders.'
    ],
    disadvantages: [
      'High failure rate requiring many experimental test shots.',
      'Less commercial application compared to standard genres.'
    ],
    table: {
      title: 'Creative Techniques and Camera Settings',
      headers: ['Creative Technique', 'Key Camera Settings / Gear', 'Visual Result'],
      rows: [
        ['Intentional Camera Movement (ICM)', 'Slow shutter (1/2s), camera moved during exposure', 'Impressionist painting effect with vertical color streaks'],
        ['High-Speed Splash', 'Short flash duration (1/10,000s), macro lens', 'Tack-sharp crown splash frozen mid-air'],
        ['Double Exposure', 'In-camera multiple exposure mode', 'Surreal blend of portrait silhouette and landscape']
      ]
    },
    diagram: {
      title: 'Intentional Camera Movement (ICM) Motion',
      ascii:
        '   Camera dragged vertically downward during 1-second exposure\n' +
        '     [Tree trunks transform into vertical artistic brushstrokes]',
      description: 'Visual mechanics of Intentional Camera Movement (ICM).'
    },
    workedExamples: [
      {
        problem: 'If a high-speed flash has a duration of 1/12,000 of a second, calculate whether this is fast enough to freeze a high-speed water droplet splash.',
        steps: [
          'Freezing high-speed water splashes requires flash durations faster than 1/5,000s.',
          '1/12,000s is extremely fast.',
          'Therefore, it is more than fast enough to freeze the splash crisply.'
        ],
        answer: 'Yes, 1/12,000s easily freezes water splashes.'
      }
    ],
    keyPoints: [
      'Intentional Camera Movement (ICM) creates impressionist painterly motion blur.',
      'High-speed photography uses ultra-short flash durations to freeze micro-second events.',
      'Double exposure superimposes two images into a single frame.'
    ],
    topicSummary: 'Comprehensive exploration of experimental photography, ICM, high-speed splashes, and double exposures.',
    practiceQuestions: [
      {
        question: 'What is "Intentional Camera Movement" (ICM) in photography?',
        options: ['Using a shaky tripod', 'Moving the camera deliberately during a slow exposure to create abstract painterly art', 'Dropping the camera on the floor', 'Zooming in digital software'],
        answer: 'Moving the camera deliberate during a slow exposure to create abstract painterly art',
        explanation: 'ICM uses deliberate camera motion during slow shutter speeds to create impressionist art.'
      },
      {
        question: 'Which technique is used to freeze a milk crown splash in mid-air?',
        options: ['Long 30-second exposure', 'High-speed flash photography with ultra-short flash duration', 'Wide-angle lens distortion', 'Infrared night vision'],
        answer: 'High-speed flash photography with ultra-short flash duration',
        explanation: 'Short flash durations (1/10,000s) freeze micro-second splashes crisply.'
      },
      {
        question: 'What does an in-camera "double exposure" achieve?',
        options: ['Overexposes the film until white', 'Superimposes two separate images into a single frame', 'Takes two photos with two cameras', 'Doubles battery life'],
        answer: 'Superimposes two separate images into a single frame',
        explanation: 'Double exposure blends two images into one surreal photographic composition.'
      },
      {
        question: 'Abstract photography emphasizes:',
        options: ['Strict news reporting truth', 'Color, form, and texture without focusing on recognizable subject identity', 'Passport photo regulations', 'Architectural straight lines'],
        answer: 'Color, form, and texture without focusing on recognizable subject identity',
        explanation: 'Abstract photography explores pure visual elements like shapes and colors.'
      },
      {
        question: 'What shutter speed range is typically used for Intentional Camera Movement (ICM)?',
        options: ['1/4000 second', '1/2000 second', '1/2 to 2 seconds', '1/500 second'],
        answer: '1/2 to 2 seconds',
        explanation: 'Slow shutter speeds give time to move the camera during exposure.'
      },
      {
        question: 'What is the visual result of dragging a camera vertically during an ICM forest shot?',
        options: ['A pitch black photo', 'Tree trunks streaking into vertical impressionist brushstrokes', 'Perfect architectural straight lines', 'A sharp macro insect'],
        answer: 'Tree trunks streaking into vertical impressionist brushstrokes',
        explanation: 'Vertical camera motion turns trees into vertical artistic streaks.'
      }
    ]
  },
  {
    id: 'sss-photography-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'Third Term',
    order: 5,
    title: 'Business, Copyright and Legal Aspects of Photography',
    summary: 'Copyright law, model releases, property releases, licensing contracts, invoicing, and professional ethics.',
    readMinutes: 14,
    definitions: [
      { term: 'Copyright', meaning: 'The exclusive legal right granted to an author or creator to print, publish, and sell original artistic work.' },
      { term: 'Model Release', meaning: 'A signed legal contract where a person consents to having their photograph published or used commercially.' },
      { term: 'Property Release', meaning: 'A signed legal contract granting permission to photograph private property or buildings commercially.' },
      { term: 'Licensing', meaning: 'Granting permission for a client to use a copyrighted image under specific agreed terms and duration.' },
      { term: 'Watermark', meaning: 'A faint translucent logo overlaid on digital images to deter unauthorized theft.' }
    ],
    notes: [
      'Photographers automatically own the copyright to every image they capture the moment it is recorded.',
      'Commercial use of recognizable people or private property requires signed legal releases.'
    ],
    sections: [
      {
        heading: 'Copyright Ownership and Licensing',
        paragraphs: [
          'Under copyright law, the photographer is the original author and copyright holder. Clients hiring photographers typically purchase specific usage licenses (e.g., editorial use, 1-year advertising license) rather than transferring full copyright ownership, unless specified in a work-for-hire contract.',
          'Watermarking and low-resolution proofs protect digital images online.'
        ]
      },
      {
        heading: 'Model and Property Releases',
        paragraphs: [
          'Publishing recognizable people in commercial advertisements requires a signed Model Release protecting the photographer against lawsuits. Photographing private property or trademarked architecture commercially requires Property Releases.'
        ]
      }
    ],
    typesList: [
      { name: 'Editorial License', description: 'Permission for news, magazine, and educational publication.' },
      { name: 'Commercial License', description: 'Permission for product advertising and retail packaging.' },
      { name: 'Exclusive vs Non-Exclusive', description: 'Whether the client has sole usage rights or others can license it.' }
    ],
    characteristics: [
      'Legally binding contracts protecting creative assets.',
      'Clear invoicing, billing terms, and usage duration limits.',
      'Ethical respect for privacy and likeness rights.'
    ],
    advantages: [
      'Protects photographers from unauthorized image theft and copyright infringement.',
      'Ensures fair financial compensation through licensing fees.',
      'Professional business foundation.'
    ],
    disadvantages: [
      'Legal enforcement against international online piracy is difficult and costly.',
      'Requires administrative paperwork.'
    ],
    table: {
      title: 'Copyright vs Licensing vs Model Releases',
      headers: ['Legal Concept', 'Definition / Purpose'],
      rows: [
        ['Copyright', 'Automatic legal ownership of original creative work held by the photographer'],
        ['Image License', 'Contract granting specific usage rights (duration, medium, territory) to a client'],
        ['Model Release', 'Signed legal agreement allowing commercial use of a recognizable person’s likeness'],
        ['Property Release', 'Signed agreement permitting commercial photography of private property or buildings']
      ]
    },
    diagram: {
      title: 'Copyright Ownership Flow',
      ascii:
        '   [Photographer takes photo] ──► [Automatic Copyright Owned]\n' +
        '                                         ├──► Issues Usage License to Client\n' +
        '                                         └──► Retains Original Copyright',
      description: 'Copyright ownership and licensing relationship.'
    },
    workedExamples: [
      {
        problem: 'If a corporate client wants to use your photograph on billboards nationwide for 3 years, should you grant a basic editorial license or a commercial advertising license?',
        steps: [
          'Editorial licenses are restricted to news and education.',
          'Billboard advertising is commercial promotion.',
          'Therefore, a commercial advertising license with a 3-year term and fee is required.'
        ],
        answer: 'Commercial advertising license (3-year term).'
      }
    ],
    keyPoints: [
      'Photographers automatically own copyright upon capturing an image.',
      'Clients purchase usage licenses, not full copyright, unless agreed otherwise.',
      'Model releases are mandatory for commercial publication of recognizable people.'
    ],
    topicSummary: 'Comprehensive study of photography copyright law, model releases, licensing contracts, and business ethics.',
    practiceQuestions: [
      {
        question: 'Who automatically owns the copyright to a photograph when it is first captured?',
        options: ['The person who bought the camera', 'The photographer who pressed the shutter', 'The model in the photo', 'The website host'],
        answer: 'The photographer who pressed the shutter',
        explanation: 'Copyright vests automatically in the creator the moment the work is fixed in tangible form.'
      },
      {
        question: 'What is a "Model Release"?',
        options: ['A camera instruction manual', 'A signed legal contract giving permission to use a person’s likeness commercially', 'A lens cleaning cloth', 'A shutter speed setting'],
        answer: 'A signed legal contract giving permission to use a person’s likeness commercially',
        explanation: 'Model releases protect photographers from lawsuits when publishing people commercially.'
      },
      {
        question: 'When a client hires a photographer for a commercial ad campaign, what are they usually purchasing?',
        options: ['Full copyright ownership forever', 'A specific usage license defining where, when, and how the photo can be used', 'Only the camera memory card', 'Free prints for life'],
        answer: 'A specific usage license defining where, when, and how the photo can be used',
        explanation: 'Clients typically license usage rights while the photographer retains copyright.'
      },
      {
        question: 'What is the purpose of a "property release"?',
        options: ['To sell real estate properties', 'To grant legal permission to photograph private property commercially', 'To rent camera tripods', 'To transfer camera ownership'],
        answer: 'To grant legal permission to photograph private property commercially',
        explanation: 'Property releases permit commercial publishing of private buildings.'
      },
      {
        question: 'What is an "editorial license" restricted to?',
        options: ['Television commercials and billboards', 'News, magazine articles, and educational books without commercial endorsement', 'Private family albums', 'Product packaging ads'],
        answer: 'News, magazine articles, and educational books without commercial endorsement',
        explanation: 'Editorial licenses cover news and storytelling publication, not commercial ads.'
      },
      {
        question: 'What is a "watermark" used for on digital photos posted online?',
        options: ['To wash the camera clean', 'A translucent logo overlay deterring unauthorized image theft', 'To increase exposure brightness', 'To measure water resistance'],
        answer: 'A translucent logo overlay deterring unauthorized image theft',
        explanation: 'Watermarks discourage people from stealing digital photos online without permission.'
      }
    ]
  },
  {
    id: 'sss-photography-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'Third Term',
    order: 6,
    title: 'Mobile and Computational Photography',
    summary: 'Smartphone camera sensors, multi-lens arrays, HDR processing, computational bokeh, night mode algorithms, and mobile editing apps.',
    readMinutes: 12,
    definitions: [
      { term: 'Computational Photography', meaning: 'Digital image capture and processing techniques that use computer algorithms rather than optical processes.' },
      { term: 'Multi-Lens Array', meaning: 'Smartphones equipped with multiple cameras offering ultra-wide, wide, and telephoto focal lengths.' },
      { term: 'Night Mode', meaning: 'Computational algorithm merging multiple handheld frames into a bright, noise-free low-light image.' },
      { term: 'Portrait Mode', meaning: 'Computational depth sensing that blurs backgrounds artificially (simulated bokeh).' },
      { term: 'Smart HDR', meaning: 'Instantly merging multiple exposures of different brightness to balance highlights and shadows.' }
    ],
    notes: [
      'Computational photography has revolutionized mobile imaging, matching bulky cameras in everyday scenarios.',
      'Software algorithms compensate for tiny smartphone sensors through instant multi-frame stacking.'
    ],
    sections: [
      {
        heading: 'How Computational Photography Works',
        paragraphs: [
          'Smartphones combine tiny physical sensors with powerful multi-core processors. When you press the shutter, the phone captures a burst of bracketed exposures instantly, aligning and merging them via software algorithms to create perfect HDR and low-light night photos.',
          'Artificial intelligence distinguishes subjects from backgrounds for simulated portrait bokeh.'
        ]
      },
      {
        heading: 'Mobile Editing Apps and Pro Controls',
        paragraphs: [
          'Modern smartphones offer professional manual controls (ISO, shutter speed, manual focus, RAW capture). Mobile editing apps (Lightroom Mobile, Snapseed) empower professional retouching directly on handheld devices.'
        ]
      }
    ],
    typesList: [
      { name: 'Smart HDR', description: 'Instant multi-frame exposure balancing.' },
      { name: 'Computational Portrait Mode', description: 'AI-driven background blur.' },
      { name: 'Computational Night Mode', description: 'Handheld long-exposure noise reduction.' }
    ],
    characteristics: [
      'Pocket-sized convenience with instant social sharing.',
      'Advanced AI subject recognition and auto-enhancement.',
      'Multi-lens optical versatility.'
    ],
    advantages: [
      'Everyone carries a capable camera everywhere they go.',
      'Instant cloud backup and editing.',
      'Lower cost than professional DSLR kits.'
    ],
    disadvantages: [
      'Tiny physical sensors struggle in extreme low light compared to large full-frame sensors.',
      'Aggressive over-sharpening and noise reduction artifacts.'
    ],
    table: {
      title: 'Smartphone Computational Features vs Traditional Camera',
      headers: ['Feature', 'Smartphone Computational Approach', 'Traditional DSLR / Mirrorless'],
      rows: [
        ['HDR Processing', 'Instant multi-frame burst stacking via AI', 'Requires tripod bracketed shots & manual editing'],
        ['Background Blur', 'AI depth map isolation (Portrait Mode)', 'Optical aperture lens blur (bokeh)'],
        ['Low Light', 'Multi-frame hand-held stacking (Night Mode)', 'Large physical sensor & long tripod exposure']
      ]
    },
    diagram: {
      title: 'Smartphone Multi-Frame Merging',
      ascii:
        '   [Burst Frames 1, 2, 3, 4] ──► [AI Processor Stacking] ──► [Perfect HDR Photo]',
      description: 'Computational multi-frame stacking in smartphone photography.'
    },
    workedExamples: [
      {
        problem: 'If a smartphone captures a burst of 8 frames in 1 second during Night Mode, calculate how many milliseconds each frame’s exposure is approximately.',
        steps: [
          'Total time = 1 second = 1,000 milliseconds.',
          'Number of frames = 8.',
          'Milliseconds per frame = 1,000 / 8 = 125ms.'
        ],
        answer: '125 milliseconds per frame.'
      }
    ],
    keyPoints: [
      'Computational photography uses software algorithms to compensate for tiny smartphone sensors.',
      'Smart HDR merges multiple exposures instantly upon shutter release.',
      'Portrait mode uses AI depth maps to simulate professional lens bokeh.'
    ],
    topicSummary: 'Comprehensive overview of mobile computational photography, multi-frame stacking, and AI features.',
    practiceQuestions: [
      {
        question: 'What is "computational photography"?',
        options: ['Photography of computers', 'Digital image capture and processing using computer algorithms rather than purely optical means', 'Shooting film in a darkroom', 'Printing photos with computer printers'],
        answer: 'Digital image capture and processing using computer algorithms rather than purely optical means',
        explanation: 'Computational photography relies on software processing algorithms.'
      },
      {
        question: 'How does a smartphone achieve "Portrait Mode" background blur with a tiny sensor?',
        options: ['Using giant optical lenses', 'Using AI depth mapping to separate the subject and blur the background artificially', 'By turning off the camera flash', 'By overexposing highlights'],
        answer: 'Using AI depth mapping to separate the subject and blur the background artificially',
        explanation: 'AI algorithms generate depth maps to simulate professional lens bokeh.'
      },
      {
        question: 'What is the function of "Smart HDR" on mobile devices?',
        options: ['Shooting 4K video', 'Instantly capturing and merging multiple exposures to balance highlights and shadows', 'Deleting blurry photos automatically', 'Connecting to Bluetooth speakers'],
        answer: 'Instantly capturing and merging multiple exposures to balance highlights and shadows',
        explanation: 'Smart HDR merges bracketed exposures instantly for balanced dynamic range.'
      },
      {
        question: 'How does computational "Night Mode" work on handheld smartphones?',
        options: ['By turning on a blinding torch light', 'By capturing and stacking a burst of multiple frames to reduce noise and brighten shadows', 'By lowering shutter speed to 1/4000s', 'By using chemical film'],
        answer: 'By capturing and stacking a burst of multiple frames to reduce noise and brighten shadows',
        explanation: 'Night mode stacks multiple handheld frames to build a bright, clean low-light photo.'
      },
      {
        question: 'What is a primary limitation of tiny smartphone sensors compared to full-frame cameras?',
        options: ['Smartphones cannot take color photos', 'Physical sensor size limits light-gathering capability in extreme low light', 'Smartphones have no screens', 'Smartphones cannot connect to Wi-Fi'],
        answer: 'Physical sensor size limits light-gathering capability in extreme low light',
        explanation: 'Tiny sensors gather fewer photons than large physical sensors.'
      },
      {
        question: 'Which mobile app is widely used for professional RAW editing on smartphones?',
        options: ['Lightroom Mobile / Snapseed', 'Calculator app', 'Compass app', 'Weather app'],
        answer: 'Lightroom Mobile / Snapseed',
        explanation: 'Lightroom Mobile and Snapseed provide advanced mobile RAW editing tools.'
      }
    ]
  },
  {
    id: 'sss-photography-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'Third Term',
    order: 7,
    title: 'Portfolio Curation, Marketing and Freelance Business',
    summary: 'Building a photography portfolio, social media marketing, pricing strategies, client contracts, and workflow management.',
    readMinutes: 14,
    definitions: [
      { term: 'Portfolio Curation', meaning: 'The selective editing and organizing of a photographer’s absolute best work to show style and expertise.' },
      { term: 'Client Contract', meaning: 'A legally binding agreement outlining deliverables, timelines, pricing, and copyright terms.' },
      { term: 'Pricing Strategy', meaning: 'Calculating cost of doing business (CODB), equipment amortization, and target profit margins.' },
      { term: 'Social Media Marketing', meaning: 'Using online platforms (Instagram, TikTok, LinkedIn) to showcase work and attract clients.' },
      { term: 'Client Workflow', meaning: 'The streamlined process from initial inquiry to booking, shooting, editing, and final delivery.' }
    ],
    notes: [
      'A great portfolio shows only your absolute best work; quality trumps quantity every time.',
      'Successful freelancers must master both artistic photography and business management.'
    ],
    sections: [
      {
        heading: 'Curating a Professional Portfolio',
        paragraphs: [
          'A professional portfolio should feature 15 to 25 of your absolute strongest, most cohesive images reflecting your specialty (e.g., portraiture, architecture, weddings). Including weak photos dilutes your brand impact.',
          'Online portfolio websites and curated Instagram grids serve as digital business cards.'
        ]
      },
      {
        heading: 'Pricing, Contracts and Client Relations',
        paragraphs: [
          'Freelance pricing must account for Cost of Doing Business (CODB), gear wear-and-tear, insurance, taxes, editing time, and target profit. Never shoot a paid gig without a signed contract and non-refundable retainer deposit.'
        ]
      }
    ],
    typesList: [
      { name: 'Online Website Portfolio', description: 'Professional showcase domain (Squarespace, Format, Pixieset).' },
      { name: 'Social Media Channels', description: 'Instagram and TikTok visual marketing.' },
      { name: 'Printed Portfolio Book', description: 'Tangible physical book for high-end client meetings.' }
    ],
    characteristics: [
      'Cohesive artistic style and branding.',
      'Clear, transparent pricing and service packages.',
      'Professional communication and prompt delivery timelines.'
    ],
    advantages: [
      'Financial independence and entrepreneurial freedom as a freelance photographer.',
      'Flexibility in scheduling and creative project selection.',
      'Direct connection with clients and art directors.'
    ],
    disadvantages: [
      'Inconsistent seasonal income requiring careful financial budgeting.',
      'Must handle self-marketing, taxes, and customer service independently.'
    ],
    table: {
      title: 'Freelance Pricing Components (Cost of Doing Business)',
      headers: ['Cost Component', 'Description'],
      rows: [
        ['Equipment Amortization', 'Replacing camera bodies, lenses, and strobes over time'],
        ['Overhead Expenses', 'Studio rent, website hosting, insurance, and software subscriptions'],
        ['Labor Time', 'Shooting hours plus hours spent editing and retouching in digital darkroom'],
        ['Target Profit Margin', 'Business profit ensuring sustainable long-term enterprise growth']
      ]
    },
    diagram: {
      title: 'Client Workflow Stages',
      ascii:
        '   [Inquiry] ──► [Consultation] ──► [Signed Contract & Retainer] ──► [Shoot] ──► [Editing] ──► [Delivery]',
      description: 'Standard chronological workflow for freelance photography projects.'
    },
    workedExamples: [
      {
        problem: 'If your annual Cost of Doing Business (CODB) is ₦3,000,000, and you plan to shoot 50 paid client sessions per year, calculate the baseline break-even revenue per session.',
        steps: [
          'Identify formula: Baseline Revenue per Session = Annual CODB / Number of Sessions.',
          'Substitute values: ₦3,000,000 / 50.',
          'Calculate: ₦60,000 per session (before profit margin).'
        ],
        answer: '₦60,000 break-even per session.'
      }
    ],
    keyPoints: [
      'Portfolio curation requires showing only your absolute best, most cohesive work.',
      'Never shoot a paid client assignment without a signed contract and retainer deposit.',
      'Freelance pricing must cover Cost of Doing Business (CODB), gear replacement, and profit.'
    ],
    topicSummary: 'Comprehensive guide to photography portfolio curation, freelance business management, pricing, and contracts.',
    practiceQuestions: [
      {
        question: 'What is the golden rule of portfolio curation for a professional photographer?',
        options: ['Include every single photo you have ever taken', 'Show only your absolute best, most cohesive work (quality over quantity)', 'Only show blurry test shots', 'Keep your portfolio secret'],
        answer: 'Show only your absolute best, most cohesive work (quality over quantity)',
        explanation: 'Portfolios are defined by their weakest image; include only top-tier work.'
      },
      {
        question: 'Why should a freelance photographer never shoot a paid gig without a signed contract and retainer deposit?',
        options: ['Contracts are illegal for photography', 'Contracts and retainers secure commitment, define deliverables, and protect against cancellations', 'Clients hate contracts', 'It makes shooting harder'],
        answer: 'Contracts and retainers secure commitment, define deliverables, and protect against cancellations',
        explanation: 'Contracts and deposits protect both photographer and client legally and financially.'
      },
      {
        question: 'What does CODB stand for in freelance business management?',
        options: ['Cost of Digital Batteries', 'Cost of Doing Business', 'Camera Operating Database', 'Color Optimization Brightness'],
        answer: 'Cost of Doing Business',
        explanation: 'CODB calculates all overhead expenses, gear costs, and taxes required to run the business.'
      },
      {
        question: 'What is the chronological first step in a professional freelance client workflow?',
        options: ['Editing the photos', 'Initial client inquiry and consultation', 'Delivering the final album', 'Buying new camera lenses'],
        answer: 'Initial client inquiry and consultation',
        explanation: 'Workflows begin with client inquiries and needs consultations.'
      },
      {
        question: 'Which marketing platform is essential for visual photographers to showcase their portfolio online?',
        options: ['Audio-only podcasting apps', 'A dedicated professional portfolio website and curated social media presence', 'Printed telephone directories', 'Fax machine catalogues'],
        answer: 'A dedicated professional portfolio website and curated social media presence',
        explanation: 'Visual portfolios require clean web galleries and active social media.'
      },
      {
        question: 'Why must freelance pricing account for equipment amortization?',
        options: ['Cameras never break', 'Cameras and lenses wear out over time and must be replaced', 'Gear costs are reimbursed by government', 'Memory cards never fill up'],
        answer: 'Cameras and lenses wear out over time and must be replaced',
        explanation: 'Amortization sets aside funds to replace worn gear over its lifespan.'
      }
    ]
  },
  {
    id: 'sss-photography-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'Third Term',
    order: 8,
    title: 'Photography Practical Revision and WAEC/JAMB Examination Prep',
    summary: 'Comprehensive revision of photographic history, exposure triangle, lenses, lighting, composition, and past exam practice.',
    readMinutes: 14,
    definitions: [
      { term: 'Revision', meaning: 'The active review and consolidation of photographic theory and practical concepts.' },
      { term: 'Examination Strategy', meaning: 'Methodical approach to answering photography objective and essay questions accurately.' },
      { term: 'Practical Application', meaning: 'Demonstrating technical mastery of camera settings, lighting, and composition under exam conditions.' },
      { term: 'Reciprocity Calibration', meaning: 'Balancing aperture, shutter speed, and ISO for correct exposure.' },
      { term: 'Archival Standard', meaning: 'Upholding professional quality in digital capture, editing, and print preservation.' }
    ],
    notes: [
      'Thorough revision of all three terms prepares students for excellence in WAEC and JAMB examinations.',
      'Practice with past questions builds confidence and exam time management.'
    ],
    sections: [
      {
        heading: 'Summary of Key Photography Modules',
        paragraphs: [
          'Students have mastered camera history and anatomy, the Exposure Triangle (Aperture, Shutter Speed, ISO), lenses and focal lengths, lighting principles, composition rules, portraiture, landscapes, action sports, macro, architecture, astrophotography, photojournalism, commercial product photography, digital editing, and business management.',
          'Success in WAEC requires clear technical definitions, structured explanations, and accurate calculations.'
        ]
      },
      {
        heading: 'Examination Techniques and Tips',
        paragraphs: [
          'Read questions carefully. Allocate time wisely between objective items and structured essay prompts. Use precise technical terminology (e.g., depth of field, Kelvin color temperature, focal length, RAW, histogram) and illustrate answers with clear diagrams.'
        ]
      }
    ],
    typesList: [
      { name: 'Objective Questions', description: 'Multiple-choice testing technical knowledge across the entire syllabus.' },
      { name: 'Structured Essay Questions', description: 'In-depth questions requiring detailed technical explanations and calculations.' },
      { name: 'Practical Assessment', description: 'Examining camera operation, lighting setup, and image composition.' }
    ],
    characteristics: [
      'Comprehensive syllabus review.',
      'Rigorous analytical practice with past exam questions.',
      'Strong emphasis on technical optical science and artistic composition.'
    ],
    advantages: [
      'Ensures excellent grades in WAEC, NECO, and JAMB examinations.',
      'Builds professional technical confidence for entry into the creative media industry.',
      'Solidifies theoretical and practical mastery.'
    ],
    disadvantages: [
      'Requires dedicated study discipline and revision time.',
      'Pressure during examination periods.'
    ],
    table: {
      title: 'Photography Syllabus Revision Checklist',
      headers: ['Term', 'Core Focus Areas'],
      rows: [
        ['First Term', 'History, camera anatomy, exposure triangle, lenses/focal lengths, lighting, composition, portraiture, landscapes'],
        ['Second Term', 'Action sports, macro, architecture, astrophotography, photojournalism, commercial products, digital darkroom, printing'],
        ['Third Term', 'Studio multi-strobe lighting, wedding/events, drone aerials, experimental art, copyright law, mobile photo, business, exam prep']
      ]
    },
    diagram: {
      title: 'Examination Success Formula',
      ascii:
        '   [Technical Mastery] + [Syllabus Revision] + [Past Exam Practice] = [Distinction]',
      description: 'Formula for achieving excellence in photography examinations.'
    },
    workedExamples: [
      {
        problem: 'Review: If current exposure is f/8 and 1/250s, and you change aperture to f/4 (opening 2 stops wider), what shutter speed is required to maintain correct exposure?',
        steps: [
          'Opening aperture from f/8 to f/4 adds 2 stops of light.',
          'To compensate, decrease exposure time by 2 stops using shutter speed.',
          'Slowing 1/250s by 2 stops gives 1/60s.'
        ],
        answer: '1/60s shutter speed.'
      }
    ],
    keyPoints: [
      'Mastery of the Exposure Triangle, lenses, and lighting is essential for exams.',
      'Understand studio strobe setups, composition rules, and copyright law.',
      'Read exam questions thoroughly and structure answers with technical terms.'
    ],
    topicSummary: 'Comprehensive syllabus revision and examination preparation for WAEC and JAMB photography candidates.',
    practiceQuestions: [
      {
        question: 'Which three elements make up the Exposure Triangle?',
        options: ['Lens, Body, Sensor', 'Aperture, Shutter Speed, ISO', 'Key, Fill, Hair light', 'Red, Green, Blue'],
        answer: 'Aperture, Shutter Speed, ISO',
        explanation: 'The Exposure Triangle consists of aperture, shutter speed, and ISO.'
      },
      {
        question: 'What does a circular polarizing (CPL) filter accomplish in landscape photography?',
        options: ['Increases shutter speed infinitely', 'Removes glare from water/foliage and deepens blue skies', 'Adds artificial flash', 'Whitens overcast clouds'],
        answer: 'Removes glare from water/foliage and deepens blue skies',
        explanation: 'CPL filters cut reflections and enhance color saturation.'
      },
      {
        question: 'What is the function of the 500 Rule in astrophotography?',
        options: ['To calculate maximum shutter speed before stars blur into streaks', 'To measure lens focal length', 'To set camera white balance', 'To calculate battery discharge time'],
        answer: 'To calculate maximum shutter speed before stars blur into streaks',
        explanation: 'The 500 Rule calculates max shutter seconds for sharp star points.'
      },
      {
        question: 'Who automatically owns the copyright to a photograph upon creation?',
        options: ['The client commissioning the shoot', 'The photographer who pressed the shutter', 'The camera manufacturer', 'The web hosting platform'],
        answer: 'The photographer who pressed the shutter',
        explanation: 'Copyright vests automatically in the creator upon capture.'
      },
      {
        question: 'What is the primary advantage of shooting in RAW format?',
        options: ['Smaller file sizes', 'Uncompressed sensor data offering maximum editing latitude for exposure recovery', 'Faster burst shooting', 'No need for memory cards'],
        answer: 'Uncompressed sensor data offering maximum editing latitude for exposure recovery',
        explanation: 'RAW files preserve all sensor data for shadow and highlight recovery.'
      },
      {
        question: 'What lighting pattern features a distinct triangle of light on the shadowed cheek?',
        options: ['Butterfly lighting', 'Rembrandt lighting', 'Split lighting', 'Flat lighting'],
        answer: 'Rembrandt lighting',
        explanation: 'Rembrandt lighting is characterized by the triangular light patch on the cheek.'
      }
    ]
  }
];
