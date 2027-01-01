import type {ExtraSubjectTopic} from '../../types';

export const PHOTOGRAPHY_T1_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-photography-t1-s1',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'First Term',
    order: 1,
    title: 'Introduction to Photography and History of Cameras',
    summary: 'Evolution of photography from camera obscura to digital sensors, pinhole cameras, and basic photographic principles.',
    readMinutes: 12,
    definitions: [
      { term: 'Photography', meaning: 'The art, application, and practice of creating durable images by recording light or other electromagnetic radiation.' },
      { term: 'Camera Obscura', meaning: 'An optical device consisting of a darkened box or room with a small hole that projects an inverted image of the outside scene.' },
      { term: 'Sensor', meaning: 'An electronic chip (CCD or CMOS) in digital cameras containing millions of light-sensitive pixels.' },
      { term: 'Aperture', meaning: 'An adjustable opening inside a lens through which light travels to the camera body.' },
      { term: 'Shutter', meaning: 'A mechanical or electronic curtain that opens to allow light to strike the film or sensor for a specified duration.' }
    ],
    notes: [
      'Photography comes from Greek roots meaning "drawing with light".',
      'The transition from chemical film to digital imaging revolutionized speed and accessibility in modern media.'
    ],
    sections: [
      {
        heading: 'History and Evolution of Photographic Technology',
        paragraphs: [
          'The concept of the camera obscura dates back to ancient Chinese and Greek philosophers. In the early 19th century, inventors like Nicéphore Niépce and Louis Daguerre captured permanent photographic images using bitumen and silver plates (daguerreotypes).',
          'George Eastman popularized roll film and portable cameras through Kodak. Today, digital sensors and smartphone cameras dominate visual communication.'
        ]
      },
      {
        heading: 'Basic Principles of Image Formation',
        paragraphs: [
          'Every photograph requires light passing through an optical lens onto a light-sensitive medium (film or digital sensor). Controlling exposure via aperture, shutter speed, and ISO determines image brightness and sharpness.'
        ]
      }
    ],
    typesList: [
      { name: 'Pinhole Camera', description: 'Simplest camera without a lens, using a tiny pinhole aperture.' },
      { name: 'DSLR (Digital Single-Lens Reflex)', description: 'Camera using a mirror and prism system for optical viewfinder viewing.' },
      { name: 'Mirrorless Camera', description: 'Compact digital camera without reflex mirrors, using electronic viewfinders.' },
      { name: 'Smartphone Camera', description: 'Pocket-sized computational photography device.' }
    ],
    characteristics: [
      'Captures fractional moments in time permanently.',
      'Combines artistic expression with technical optical physics.',
      'Essential for journalism, documentation, advertising, and personal art.'
    ],
    advantages: [
      'Preserves memories and historical documentation accurately.',
      'Powerful medium for storytelling and social advocacy.',
      'Instant digital feedback and review.'
    ],
    disadvantages: [
      'High cost for professional-grade lenses and camera bodies.',
      'Requires technical mastery of lighting and exposure.'
    ],
    table: {
      title: 'Milestones in Photographic History',
      headers: ['Year / Era', 'Inventor / Milestone', 'Significance'],
      rows: [
        ['1826', 'Nicéphore Niépce', 'Captured the first permanent photographic image'],
        ['1839', 'Louis Daguerre', 'Introduced the Daguerreotype silver plate process'],
        ['1888', 'George Eastman', 'Introduced Kodak roll film and portable cameras'],
        ['1990s', 'Digital Sensor Revolution', 'Transition from chemical film to electronic sensors']
      ]
    },
    diagram: {
      title: 'Camera Obscura Principle',
      ascii:
        '   [Outside Light] ──► (Pinhole) ──► [Inverted Projected Image on Rear Wall]',
      description: 'Basic optical projection inside a darkened chamber.'
    },
    workedExamples: [
      {
        problem: 'If a digital camera sensor has 24 megapixels (24 million pixels), and each pixel records RGB color data (3 bytes per pixel), calculate the raw uncompressed file size in megabytes (MB).',
        steps: [
          'Identify formula: File Size (bytes) = Pixel Count × Bytes per Pixel.',
          'Calculate bytes: 24,000,000 pixels × 3 bytes = 72,000,000 bytes.',
          'Convert bytes to megabytes (divide by 1,000,000): 72 MB.'
        ],
        answer: '72 MB uncompressed file size.'
      }
    ],
    keyPoints: [
      'Photography literally means "drawing with light".',
      'Early cameras evolved from the optical camera obscura to chemical film and modern digital sensors.',
      'Exposure is controlled by aperture, shutter speed, and ISO.'
    ],
    topicSummary: 'Introduction to photographic history, camera obscura principles, and the evolution of digital sensors.',
    practiceQuestions: [
      {
        question: 'What does the word "photography" translate to literally?',
        options: ['Drawing with light', 'Writing with chemicals', 'Capturing motion', 'Recording sound'],
        answer: 'Drawing with light',
        explanation: 'Photography comes from Greek words photos (light) and graphē (drawing).'
      },
      {
        question: 'Who captured the world’s first permanent photographic image in 1826?',
        options: ['George Eastman', 'Nicéphore Niépce', 'Louis Daguerre', 'William Fox Talbot'],
        answer: 'Nicéphore Niépce',
        explanation: 'Niépce captured the first permanent photo using bitumen on pewter.'
      },
      {
        question: 'What is a camera obscura?',
        options: ['A high-speed digital camera', 'A darkened box or room projecting an inverted image through a small hole', 'A chemical developing bath', 'An optical flash unit'],
        answer: 'A darkened box or room projecting an inverted image through a small hole',
        explanation: 'Camera obscura is an optical device projecting inverted light images.'
      },
      {
        question: 'What replaced chemical film in modern digital cameras?',
        options: ['A magnetic tape', 'A digital image sensor (CCD/CMOS)', 'A glass prism only', 'A selenium plate'],
        answer: 'Digital image sensor (CCD/CMOS)',
        explanation: 'Digital sensors convert optical light into electronic pixel data.'
      },
      {
        question: 'What does DSLR stand for?',
        options: ['Digital Single-Lens Reflex', 'Digital Shutter Light Reader', 'Direct Standard Lens Resolution', 'Darkroom Silver Light Receiver'],
        answer: 'Digital Single-Lens Reflex',
        explanation: 'DSLR stands for Digital Single-Lens Reflex.'
      },
      {
        question: 'Who popularized roll film and portable box cameras with the Kodak brand?',
        options: ['Louis Daguerre', 'George Eastman', 'Edwin Land', 'Ansel Adams'],
        answer: 'George Eastman',
        explanation: 'George Eastman founded Kodak and democratized roll film photography.'
      }
    ]
  },
  {
    id: 'sss-photography-t1-s2',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'First Term',
    order: 2,
    title: 'Camera Anatomy and Working Mechanism',
    summary: 'Body, lens elements, optical viewfinder, mirror box, shutter mechanism, memory cards, and battery systems.',
    readMinutes: 14,
    definitions: [
      { term: 'Camera Body', meaning: 'The light-tight housing enclosing the sensor, shutter, electronics, and battery.' },
      { term: 'Lens', meaning: 'An assembly of glass optical elements focusing light onto the camera sensor.' },
      { term: 'Pentaprimsm', meaning: 'An optical glass prism reflecting light from the mirror into the optical viewfinder.' },
      { term: 'Hot Shoe', meaning: 'A mounting bracket on top of a camera with electrical contacts to attach external flashes.' },
      { term: 'Shutter Release', meaning: 'The button pressed by the photographer to take a photograph.' }
    ],
    notes: [
      'Lenses are classified by focal length (prime vs zoom lenses).',
      'The camera body protects internal electronics and houses the exposure controls.'
    ],
    sections: [
      {
        heading: 'Anatomy of a DSLR and Mirrorless Camera',
        paragraphs: [
          'A camera comprises the camera body, interchangeable lens, image sensor, reflex mirror (in DSLRs), shutter mechanism, processor, and control dials (mode dial, command dial).',
          'In DSLRs, light enters the lens, hits a reflex mirror reflecting up to the pentaprism and viewfinder. When the shutter is pressed, the mirror flips up, exposing the sensor.'
        ]
      },
      {
        heading: 'Camera Controls and Ergonomics',
        paragraphs: [
          'The mode dial selects exposure modes (Auto, Program, Aperture Priority, Shutter Priority, Manual). Command dials adjust aperture size and shutter speed. Ergonomic grips ensure steady handheld shooting.'
        ]
      }
    ],
    typesList: [
      { name: 'Prime Lenses', description: 'Fixed focal length lenses offering wide maximum apertures and high optical sharpness.' },
      { name: 'Zoom Lenses', description: 'Variable focal length lenses providing versatile framing flexibility.' },
      { name: 'Macro Lenses', description: 'Specialized lenses for extreme close-up photography of small subjects.' }
    ],
    characteristics: [
      'Robust weather-sealed construction for professional field use.',
      'Intuitive ergonomic placement of dials and buttons.',
      'Interchangeable lens mount system.'
    ],
    advantages: [
      'Allows complete manual creative control over focus and exposure.',
      'Interchangeable lenses adapt to portraits, sports, and landscapes.',
      'High durability and repairability.'
    ],
    disadvantages: [
      'Heavy and bulky compared to smartphones.',
      'Requires carrying multiple lenses and accessories.'
    ],
    table: {
      title: 'Major Camera Body Components and Functions',
      headers: ['Component', 'Primary Function'],
      rows: [
        ['Image Sensor', 'Converts optical light into digital electronic image data'],
        ['Reflex Mirror', 'Reflects light into optical viewfinder (DSLR only)'],
        ['Shutter Curtain', 'Controls exact duration light strikes sensor'],
        ['Hot Shoe', 'Mounts and synchronizes external electronic flash units']
      ]
    },
    diagram: {
      title: 'DSLR Optical Path Cross-Section',
      ascii:
        '   [Lens] ──► [Reflex Mirror (Up when shooting)] ──► [Shutter] ──► [Sensor]\n' +
        '                └─► [Pentaprism] ──► [Optical Viewfinder]',
      description: 'Path of light through a DSLR camera body during viewing and exposure.'
    },
    workedExamples: [
      {
        problem: 'If a photographer uses a 50mm prime lens on a crop-sensor camera with a 1.5x crop factor, calculate the effective 35mm equivalent focal length.',
        steps: [
          'Identify formula: Equivalent Focal Length = Lens Focal Length × Crop Factor.',
          'Substitute values: 50mm × 1.5.',
          'Calculate: 75mm.'
        ],
        answer: '75mm equivalent focal length.'
      }
    ],
    keyPoints: [
      'DSLRs use a mirror and pentaprism; mirrorless cameras view directly through electronic screens.',
      'Interchangeable lenses include prime, zoom, and macro varieties.',
      'The hot shoe mounts external flash units.'
    ],
    topicSummary: 'Detailed examination of camera body anatomy, lens optics, viewfinders, and control interfaces.',
    practiceQuestions: [
      {
        question: 'What is the function of the reflex mirror in a DSLR camera?',
        options: ['To store digital photos', 'To reflect light up into the optical viewfinder', 'To cool down the image sensor', 'To flash light in the dark'],
        answer: 'To reflect light up into the optical viewfinder',
        explanation: 'The mirror reflects lens light into the viewfinder so the photographer can preview the scene.'
      },
      {
        question: 'What is a "prime lens"?',
        options: ['A lens with variable zoom capability', 'A lens with a fixed focal length', 'A broken lens needing repair', 'A lens made of plastic only'],
        answer: 'A lens with a fixed focal length',
        explanation: 'Prime lenses do not zoom; they have a single fixed focal length.'
      },
      {
        question: 'What is the purpose of the camera "hot shoe"?',
        options: ['To keep camera batteries warm', 'To mount and connect external electronic flash units', 'To attach tripod legs securely', 'To store memory cards'],
        answer: 'To mount and connect external electronic flash units',
        explanation: 'The hot shoe provides a physical mount and electrical trigger for external flashes.'
      },
      {
        question: 'What component converts optical light into digital image files in modern cameras?',
        options: ['The lens element', 'The image sensor (CCD/CMOS)', 'The shutter curtain', 'The battery pack'],
        answer: 'The image sensor (CCD/CMOS)',
        explanation: 'The sensor captures light photons and converts them into digital pixels.'
      },
      {
        question: 'Mirrorless cameras differ from DSLRs because mirrorless cameras lack:',
        options: ['A lens mount', 'A reflex mirror and optical viewfinder box', 'An image sensor', 'Batteries'],
        answer: 'A reflex mirror and optical viewfinder box',
        explanation: 'Mirrorless cameras omit the bulky mirror box, feeding sensor data directly to electronic viewfinders.'
      },
      {
        question: 'What does a crop factor of 1.5x do to a 50mm lens focal length?',
        options: ['Makes it wider (33mm equivalent)', 'Makes it act like a 75mm lens equivalent', 'Has zero effect', 'Halves the aperture'],
        answer: 'Makes it act like a 75mm lens equivalent',
        explanation: 'Multiplying 50mm by 1.5 crop factor yields a 75mm field of view equivalent.'
      }
    ]
  },
  {
    id: 'sss-photography-t1-s3',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'First Term',
    order: 3,
    title: 'The Exposure Triangle: Aperture, Shutter Speed and ISO',
    summary: 'Understanding exposure, f-stops, shutter speed fractions, ISO amplification, and reciprocal exposure settings.',
    readMinutes: 14,
    definitions: [
      { term: 'Exposure', meaning: 'The total amount of light that reaches the camera sensor when taking a photograph.' },
      { term: 'Aperture', meaning: 'The size of the opening in the lens diaphragm measured in f-numbers.' },
      { term: 'Shutter Speed', meaning: 'The duration of time the camera shutter remains open exposing the sensor.' },
      { term: 'ISO', meaning: 'The sensitivity of the camera sensor to light.' },
      { term: 'Reciprocity', meaning: 'The inverse relationship between aperture, shutter speed, and ISO in achieving correct exposure.' }
    ],
    notes: [
      'The Exposure Triangle is the foundational pillar of all manual photography.',
      'Changing one element requires adjusting another to maintain balanced exposure.'
    ],
    sections: [
      {
        heading: 'The Three Elements of Exposure',
        paragraphs: [
          'Aperture controls depth of field (background blur). A low f-number (f/1.8) gives a wide opening and blurry background; a high f-number (f/16) gives a small opening and sharp overall focus.',
          'Shutter speed controls motion blur. Fast speeds (1/1000s) freeze fast action; slow speeds (1/2s) create motion blur (waterfalls, light trails).',
          'ISO controls sensor light amplification. Low ISO (100) yields clean images; high ISO (6400) brightens dark scenes but introduces digital noise.'
        ]
      },
      {
        heading: 'Balancing the Exposure Triangle',
        paragraphs: [
          'A correct exposure balances light volume. If you double shutter speed time, you must halve aperture light (or lower ISO) to prevent overexposure.'
        ]
      }
    ],
    typesList: [
      { name: 'Aperture Priority (A / Av)', description: 'Photographer sets aperture; camera automatically selects shutter speed.' },
      { name: 'Shutter Priority (S / Tv)', description: 'Photographer sets shutter speed; camera selects aperture.' },
      { name: 'Manual Mode (M)', description: 'Photographer manually controls aperture, shutter speed, and ISO.' }
    ],
    characteristics: [
      'Interdependent balance determining image brightness and artistic effects.',
      'Measured in stops (doubling or halving light).',
      'Essential for creative control over motion and depth of field.'
    ],
    advantages: [
      'Empowers complete artistic control over lighting, sharpness, and motion.',
      'Guarantees correct exposure in challenging lighting environments.',
      'Eliminates guesswork in professional photography.'
    ],
    disadvantages: [
      'Requires practice and technical understanding to master manually.',
      'High ISO settings introduce digital grain / noise.'
    ],
    table: {
      title: 'The Exposure Triangle Summary',
      headers: ['Element', 'Controls', 'Visual Effect of Increasing Value'],
      rows: [
        ['Aperture (f-stop)', 'Size of lens opening', 'Smaller opening (higher f-number) = greater depth of field'],
        ['Shutter Speed', 'Duration light hits sensor', 'Faster speed = freezes motion; slower speed = motion blur'],
        ['ISO', 'Sensor light sensitivity', 'Higher ISO = brighter image in low light, but more digital noise']
      ]
    },
    diagram: {
      title: 'The Exposure Triangle Balance',
      ascii:
        '            [APERTURE]\n' +
        '             /        \\\n' +
        '           /            \\\n' +
        ' [SHUTTER SPEED] ──── [ISO]',
      description: 'The interconnected exposure triangle of aperture, shutter speed, and ISO.'
    },
    workedExamples: [
      {
        problem: 'If current exposure settings are f/8, 1/125s, ISO 200, and you change the aperture to f/11 (losing 1 stop of light), what shutter speed adjustment is required to maintain correct exposure?',
        steps: [
          'Moving from f/8 to f/11 decreases light by 1 full stop (smaller opening).',
          'To compensate, you must add 1 stop of light by slowing shutter speed by 1 stop.',
          'Slowing 1/125s by 1 stop gives 1/60s.'
        ],
        answer: '1/60s shutter speed.'
      }
    ],
    keyPoints: [
      'Aperture controls depth of field; lower f-numbers give background blur.',
      'Shutter speed controls motion; fast speeds freeze motion, slow speeds blur motion.',
      'ISO controls sensor sensitivity; higher ISO increases digital noise.'
    ],
    topicSummary: 'Comprehensive mastery of the Exposure Triangle (Aperture, Shutter Speed, ISO) and reciprocal exposure settings.',
    practiceQuestions: [
      {
        question: 'Which camera setting controls depth of field (background blur)?',
        options: ['ISO', 'Shutter speed', 'Aperture', 'White balance'],
        answer: 'Aperture',
        explanation: 'Aperture size determines the depth of field and background blur.'
      },
      {
        question: 'To freeze a fast-moving athlete, which shutter speed is most appropriate?',
        options: ['1/2 second', '1/30 second', '1/1000 second', '2 seconds'],
        answer: '1/1000 second',
        explanation: 'A fast shutter speed like 1/1000s freezes rapid motion instantly.'
      },
      {
        question: 'What is a drawback of using a very high ISO setting (e.g., ISO 12,800)?',
        options: ['Blurry motion', 'Excessive digital noise / grain', 'Extremely shallow depth of field', 'Underexposed black images'],
        answer: 'Excessive digital noise / grain',
        explanation: 'High ISO amplifies sensor signals, resulting in grainy digital noise.'
      },
      {
        question: 'Which f-number represents the largest aperture opening?',
        options: ['f/22', 'f/16', 'f/8', 'f/1.4'],
        answer: 'f/1.4',
        explanation: 'Lower f-numbers represent larger physical lens openings.'
      },
      {
        question: 'If you decrease shutter speed exposure time from 1/60s to 1/250s, what happens to light?',
        options: ['Light is doubled (+2 stops)', 'Light is reduced (-2 stops)', 'Light remains unchanged', 'ISO increases automatically'],
        answer: 'Light is reduced (-2 stops)',
        explanation: 'Faster shutter speed lets in less light, reducing exposure by 2 stops.'
      },
      {
        question: 'In Aperture Priority mode, what does the photographer control?',
        options: ['Only shutter speed', 'Only aperture; camera selects shutter speed', 'Only flash power', 'Nothing (fully automatic)'],
        answer: 'Only aperture; camera selects shutter speed',
        explanation: 'Aperture Priority (Av) allows the photographer to set aperture while the camera calculates shutter speed.'
      }
    ]
  },
  {
    id: 'sss-photography-t1-s4',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'First Term',
    order: 4,
    title: 'Lenses and Focal Lengths',
    summary: 'Wide-angle, standard, telephoto, and macro lenses, focal length effects, perspective distortion, and crop sensors.',
    readMinutes: 14,
    definitions: [
      { term: 'Focal Length', meaning: 'The distance from the optical center of the lens to the sensor when focused at infinity, measured in millimeters.' },
      { term: 'Wide-Angle Lens', meaning: 'A lens with a short focal length (under 35mm) capturing a broad field of view.' },
      { term: 'Telephoto Lens', meaning: 'A lens with a long focal length (over 85mm) magnifying distant subjects.' },
      { term: 'Perspective Distortion', meaning: 'The exaggeration or compression of relative sizes of objects caused by shooting distance and focal length.' },
      { term: 'Bokeh', meaning: 'The aesthetic quality of the blur in out-of-focus areas produced by a lens.' }
    ],
    notes: [
      'Focal length determines the angle of view and magnification of a scene.',
      'Wide lenses exaggerate space; telephoto lenses compress space.'
    ],
    sections: [
      {
        heading: 'Classification of Lenses by Focal Length',
        paragraphs: [
          'Ultra-wide lenses (10-24mm) capture vast landscapes and dramatic architecture. Standard lenses (35-50mm) mimic human eye perspective. Telephoto lenses (85-600mm+) magnify distant wildlife and sports action.',
          'Macro lenses provide 1:1 life-size magnification for close-up insects and flowers.'
        ]
      },
      {
        heading: 'Perspective Compression and Spatial Distortion',
        paragraphs: [
          'Wide lenses exaggerate foreground elements, making noses look larger in close portraits. Telephoto lenses compress background elements, making distant mountains appear closer to foreground subjects.'
        ]
      }
    ],
    typesList: [
      { name: 'Wide-Angle (10-35mm)', description: 'Landscapes, architecture, cramped interiors.' },
      { name: 'Standard (50mm)', description: 'Street photography, natural human perspective portraits.' },
      { name: 'Telephoto (85-300mm+)', description: 'Wildlife, sports, compressed headshot portraits.' },
      { name: 'Macro Lens', description: 'Close-up flower and insect photography.' }
    ],
    characteristics: [
      'Optical glass construction with internal focusing elements.',
      'Varying maximum aperture limits (e.g., f/1.4 vs f/5.6).',
      'Distinct field of view characteristics.'
    ],
    advantages: [
      'Specialized lenses excel in specific photographic genres.',
      'Fast prime lenses create beautiful creamy background blur (bokeh).',
      'Telephoto lenses allow safe capture of dangerous wildlife.'
    ],
    disadvantages: [
      'Telephoto lenses are heavy, large, and expensive.',
      'Wide lenses suffer from edge barrel distortion.'
    ],
    table: {
      title: 'Focal Length Categories and Typical Applications',
      headers: ['Focal Length Category', 'Millimeter Range', 'Primary Subject Application'],
      rows: [
        ['Ultra-Wide', '10 - 24 mm', 'Landscapes, real estate interiors, astrophotography'],
        ['Standard', '35 - 50 mm', 'Street photography, general travel, casual portraits'],
        ['Short Telephoto', '85 - 135 mm', 'Stunning headshot portraits with soft bokeh'],
        ['Super Telephoto', '200 - 600 mm+', 'Wildlife safari, sports stadiums, bird watching']
      ]
    },
    diagram: {
      title: 'Field of View Comparison by Focal Length',
      ascii:
        '   24mm Wide:    [========= Wide Panorama Scene =========]\n' +
        '   50mm Normal:  [==== Natural Human Perspective ====\n' +
        '   300mm Tele:   [== Tight Subject Zoom ==]',
      description: 'Comparison of camera coverage angles across different focal lengths.'
    },
    workedExamples: [
      {
        problem: 'If a photographer wants to isolate a distant football player 50 meters away, which lens category is appropriate: 24mm wide or 300mm telephoto?',
        steps: [
          'Distant subjects require high magnification.',
          'Wide lenses (24mm) make subjects appear tiny in the frame.',
          'Telephoto lenses (300mm) magnify distant subjects.'
        ],
        answer: '300mm telephoto lens.'
      }
    ],
    keyPoints: [
      'Focal length dictates field of view and subject magnification.',
      'Wide-angle lenses (<35mm) exaggerate space; telephoto lenses (>85mm) compress space.',
      'Fast prime lenses produce beautiful background bokeh.'
    ],
    topicSummary: 'Comprehensive study of lens focal lengths, perspective distortion, field of view, and lens types.',
    practiceQuestions: [
      {
        question: 'Which lens focal length is best suited for expansive landscape photography?',
        options: ['300mm telephoto', '16mm wide-angle', '50mm standard', '100mm macro'],
        answer: '16mm wide-angle',
        explanation: 'Wide-angle lenses capture broad expanses of scenery in landscapes.'
      },
      {
        question: 'What visual effect does a telephoto lens have on background elements in a portrait?',
        options: ['Makes backgrounds look far away and tiny', 'Compresses background elements closer to the subject', 'Adds extreme barrel distortion', 'Has zero effect'],
        answer: 'Compresses background elements closer to the subject',
        explanation: 'Telephoto compression makes distant background elements appear larger and closer.'
      },
      {
        question: 'What is "bokeh"?',
        options: ['A type of camera flash', 'The aesthetic quality of out-of-focus background blur', 'A camera cleaning kit', 'A wide-angle lens hood'],
        answer: 'The aesthetic quality of out-of-focus background blur',
        explanation: 'Bokeh refers to the pleasing quality of soft background blur produced by lenses.'
      },
      {
        question: 'Which lens category offers 1:1 life-size magnification for tiny objects?',
        options: ['Macro lens', 'Fish-eye lens', 'Telephoto zoom', 'Wide prime'],
        answer: 'Macro lens',
        explanation: 'Macro lenses focus extremely close for life-size reproduction of small items.'
      },
      {
        question: 'A standard 50mm lens on a full-frame camera mimics what perspective?',
        options: ['Human eye perspective', 'Bird’s eye view telescope', 'Microscopic cell view', 'Fish-eye distortion'],
        answer: 'Human eye perspective',
        explanation: 'A 50mm lens yields a natural perspective closely matching human eye view.'
      },
      {
        question: 'Using an ultra-wide lens too close to a person’s face causes:',
        options: ['Natural compression', 'Exaggerated nose and facial distortion', 'Complete darkness', 'Perfect focus everywhere'],
        answer: 'Exaggerated nose and facial distortion',
        explanation: 'Close wide-angle shooting exaggerates foreground features disproportionately.'
      }
    ]
  },
  {
    id: 'sss-photography-t1-s5',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'First Term',
    order: 5,
    title: 'Lighting and Illumination in Photography',
    summary: 'Natural vs artificial light, direction of light (front, side, back, top, bottom), golden hour, and light quality (hard vs soft).',
    readMinutes: 14,
    definitions: [
      { term: 'Lighting', meaning: 'The deliberate use of natural or artificial light sources to illuminate subjects in photography.' },
      { term: 'Golden Hour', meaning: 'The period shortly after sunrise or before sunset when daylight is softer and warmer.' },
      { term: 'Hard Light', meaning: 'Direct, un-diffused light producing harsh shadows and high contrast.' },
      { term: 'Soft Light', meaning: 'Diffused light wrapping around subjects, producing gentle, soft-edged shadows.' },
      { term: 'Backlighting', meaning: 'Lighting placed behind the subject, creating a bright silhouette or rim light.' }
    ],
    notes: [
      'Light is the absolute medium of photography; understanding lighting direction is paramount.',
      'Soft light flatters portraits, while hard light emphasizes rugged textures.'
    ],
    sections: [
      {
        heading: 'Direction of Light and Shadow Control',
        paragraphs: [
          'Front lighting illuminates subjects evenly with minimal shadows, flattening facial features. Side lighting creates dramatic contrast, revealing texture and depth (good for portraits and landscapes).',
          'Backlighting creates striking silhouettes or glowing rim light around hair and shoulders. Top lighting creates harsh raccoon eyes under brows.'
        ]
      },
      {
        heading: 'Light Quality: Hard vs. Soft Light',
        paragraphs: [
          'Hard light comes from small intense sources (direct midday sun, bare flashbulbs) creating sharp-edged shadows. Soft light comes from large diffused sources (overcast skies, softboxes) wrapping gently around curves.'
        ]
      }
    ],
    typesList: [
      { name: 'Natural Light', description: 'Sunlight, window light, overcast ambient daylight.' },
      { name: 'Artificial Light', description: 'Studio strobes, LED panels, continuous tungsten bulbs, speedlights.' },
      { name: 'Diffused Light', description: 'Light softened through umbrellas, softboxes, or cloud cover.' }
    ],
    characteristics: [
      'Determines mood, emotion, and dramatic impact of photographs.',
      'Controls texture visibility and shadow density.',
      'Varies in color temperature (Kelvin scale).'
    ],
    advantages: [
      'Mastering light elevates ordinary subjects into breathtaking art.',
      'Natural light is free and abundant outdoors.',
      'Studio lights provide absolute control over intensity and direction.'
    ],
    disadvantages: [
      'Natural sunlight changes rapidly with weather and time.',
      'Studio lighting equipment is expensive and bulky.'
    ],
    table: {
      title: 'Lighting Direction and Visual Effect',
      headers: ['Lighting Direction', 'Position Relative to Subject', 'Visual Effect'],
      rows: [
        ['Front Lighting', 'Behind photographer, facing subject', 'Even illumination, minimizes shadows and texture'],
        ['Side Lighting', 'At 90 degrees to left or right', 'Creates dramatic contrast, emphasizes texture and depth'],
        ['Backlighting', 'Behind the subject facing camera', 'Creates striking silhouettes and glowing rim/hair light'],
        ['Top Lighting', 'Directly overhead', 'Harsh shadows under nose and eyes (midday sun)']
      ]
    },
    diagram: {
      title: 'Lighting Direction Setup',
      ascii:
        '   [Subject] ◄── [Side Light (90°)]\n' +
        '       ▲\n' +
        '       │\n' +
        '   [Backlight] (Behind)\n' +
        '   [Front Light] (Camera position)',
      description: 'Spatial positions of lighting directions relative to the subject.'
    },
    workedExamples: [
      {
        problem: 'If daylight color temperature at noon is 5,500K (balanced daylight) and tungsten indoor bulb light is 3,200K, which light source appears warmer (yellower)?',
        steps: [
          'Lower Kelvin temperatures represent warmer, yellower light.',
          '3,200K is lower than 5,500K.',
          'Therefore, 3,200K tungsten light is warmer.'
        ],
        answer: '3,200K (tungsten indoor light is warmer/yellow).'
      }
    ],
    keyPoints: [
      'Light quality can be hard (sharp shadows) or soft (gentle diffused shadows).',
      'Side lighting emphasizes texture; backlighting creates silhouettes or rim light.',
      'The golden hour provides warm, soft natural lighting.'
    ],
    topicSummary: 'Comprehensive guide to lighting quality, direction, natural vs artificial sources, and color temperature.',
    practiceQuestions: [
      {
        question: 'What type of shadows does direct midday sunlight produce?',
        options: ['Soft, gentle shadows', 'Hard, sharp-edged shadows', 'Zero shadows', 'Colored rainbow shadows'],
        answer: 'Hard, sharp-edged shadows',
        explanation: 'Direct sun acts as a small, intense light source producing harsh, hard shadows.'
      },
      {
        question: 'Which lighting direction is best for creating dramatic texture and depth in a portrait?',
        options: ['Front lighting', 'Side lighting', 'Top lighting', 'No lighting'],
        answer: 'Side lighting',
        explanation: 'Side lighting skims across the subject, highlighting contours and texture with shadows.'
      },
      {
        question: 'When is the "golden hour" in outdoor photography?',
        options: ['Directly at 12:00 noon', 'Shortly after sunrise or before sunset', 'In the middle of a stormy night', 'Under indoor fluorescent bulbs'],
        answer: 'Shortly after sunrise or before sunset',
        explanation: 'Golden hour occurs when the sun is low, providing soft, warm, golden illumination.'
      },
      {
        question: 'What is backlighting used to create?',
        options: ['Flat, shadowless passports', 'Striking silhouettes and glowing rim lights', 'Harsh raccoon eye shadows', 'Blue monochrome images'],
        answer: 'Striking silhouettes and glowing rim lights',
        explanation: 'Backlighting places the primary light source behind the subject.'
      },
      {
        question: 'Which Kelvin temperature represents warmer (yellower) indoor lighting?',
        options: ['5,600K', '3,200K', '10,000K', '7,000K'],
        answer: '3,200K',
        explanation: 'Lower Kelvin numbers (3,200K) correspond to warm incandescent indoor light.'
      },
      {
        question: 'Soft light is characterized by:',
        options: ['Deep black harsh shadows', 'Gentle shadows wrapping smoothly around curves', 'Blinding intensity', 'Green color casts'],
        answer: 'Gentle shadows wrapping smoothly around curves',
        explanation: 'Soft diffused light wraps smoothly around subjects without harsh shadow lines.'
      }
    ]
  },
  {
    id: 'sss-photography-t1-s6',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'First Term',
    order: 6,
    title: 'Composition Rules and Framing Techniques',
    summary: 'Rule of thirds, leading lines, framing within frames, symmetry, negative space, and viewpoint angles.',
    readMinutes: 14,
    definitions: [
      { term: 'Composition', meaning: 'The arrangement of visual elements within the photographic frame.' },
      { term: 'Rule of Thirds', meaning: 'A composition guideline dividing the frame into a 3×3 grid, placing key subjects along intersection points.' },
      { term: 'Leading Lines', meaning: 'Natural lines in a scene that lead the viewer’s eye toward the main subject.' },
      { term: 'Negative Space', meaning: 'Empty or blank space around the primary subject that emphasizes its presence.' },
      { term: 'Framing', meaning: 'Using natural elements in the scene (doorways, branches) to enclose the subject.' }
    ],
    notes: [
      'Good composition transforms ordinary snapshots into compelling works of art.',
      'While rules like the Rule of Thirds guide composition, creative breaking of rules yields artistic impact.'
    ],
    sections: [
      {
        heading: 'Fundamental Composition Rules',
        paragraphs: [
          'The Rule of Thirds places subjects along grid intersections rather than dead center, creating dynamic balance. Leading lines (roads, rivers, fences) guide viewer eyes directly into the depth of the image.',
          'Framing within frames uses arches, windows, or tree branches to enclose the subject and add spatial depth.'
        ]
      },
      {
        heading: 'Viewpoint and Perspective Angles',
        paragraphs: [
          'Changing camera height alters psychological impact. Low-angle shots make subjects look powerful and heroic. High-angle shots make subjects look vulnerable or diminutive. Eye-level shots create intimate connection.'
        ]
      }
    ],
    typesList: [
      { name: 'Rule of Thirds', description: 'Placing focal points on grid line intersections.' },
      { name: 'Symmetry and Balance', description: 'Mirroring elements across central axes for formal harmony.' },
      { name: 'Leading Lines', description: 'Lines guiding viewer eyes into the depth of the frame.' },
      { name: 'Negative Space', description: 'Minimalist framing isolating the subject.' }
    ],
    characteristics: [
      'Guides viewer eye movement intentionally across the frame.',
      'Establishes visual balance and harmony.',
      'Creates emotional resonance and narrative depth.'
    ],
    advantages: [
      'Instantly improves visual appeal of photographs.',
      'Directs attention away from distracting background clutter.',
      'Provides creative flexibility in framing.'
    ],
    disadvantages: [
      'Over-reliance on rigid rules can stifle spontaneous creative intuition.',
      'Requires mindful field awareness.'
    ],
    table: {
      title: 'Composition Techniques and Visual Impact',
      headers: ['Composition Technique', 'Visual Description', 'Psychological Impact'],
      rows: [
        ['Rule of Thirds', 'Placing subject on 3x3 grid intersections', 'Creates dynamic visual balance and natural eye flow'],
        ['Leading Lines', 'Roads, rivers, fences pointing to subject', 'Draws viewer eye deep into the image composition'],
        ['Low Angle Shot', 'Camera positioned low looking up', 'Makes subject appear heroic, powerful, and monumental'],
        ['Negative Space', 'Large empty areas surrounding subject', 'Emphasizes solitude, minimalism, and subject isolation']
      ]
    },
    diagram: {
      title: 'Rule of Thirds Grid Lines',
      ascii:
        '       │       │\n' +
        '   ───┼───────┼───\n' +
        '       │   •   │   (• Intersection power points)\n' +
        '   ───┼───────┼───\n' +
        '       │       │',
      description: 'Grid layout of the Rule of Thirds with power intersection points.'
    },
    workedExamples: [
      {
        problem: 'If a photographer wants to photograph a horizon in a landscape, where should the horizon be placed according to the Rule of Thirds if emphasizing the dramatic sky?',
        steps: [
          'Rule of thirds divides frame into top, middle, and bottom thirds.',
          'To emphasize sky, place horizon along the lower grid line (taking up bottom third).',
          'To emphasize land, place horizon along the upper grid line.'
        ],
        answer: 'Along the lower horizontal third grid line.'
      }
    ],
    keyPoints: [
      'The Rule of Thirds places key subjects on grid intersection points.',
      'Leading lines draw the viewer’s eye into the depth of the image.',
      'Low-angle viewpoints make subjects look powerful and monumental.'
    ],
    topicSummary: 'Mastery of photographic composition rules, leading lines, framing, negative space, and viewpoint angles.',
    practiceQuestions: [
      {
        question: 'What is the primary purpose of the Rule of Thirds in composition?',
        options: ['To ensure pictures are dark', 'To create dynamic visual balance by placing subjects off-center', 'To measure camera shutter speed', 'To calculate lens focal length'],
        answer: 'To create dynamic visual balance by placing subjects off-center',
        explanation: 'Placing subjects on grid intersections creates pleasing visual balance.'
      },
      {
        question: 'What psychological effect does a low-angle shot have on a subject?',
        options: ['Makes the subject look weak', 'Makes the subject look heroic and powerful', 'Makes the subject look invisible', 'Has no psychological effect'],
        answer: 'Makes the subject look heroic and powerful',
        explanation: 'Shooting from below looking up elevates subject stature and authority.'
      },
      {
        question: 'What are "leading lines" in photography?',
        options: ['Electrical cables on camera bodies', 'Natural lines that guide the viewer’s eye toward the subject', 'Scratches on the camera lens', 'Grid lines in viewfinder'],
        answer: 'Natural lines that guide the viewer’s eye toward the subject',
        explanation: 'Roads, fences, and rivers act as leading lines drawing the eye inward.'
      },
      {
        question: 'What does "negative space" refer to?',
        options: ['Dark unexposed film', 'Empty or blank space surrounding the primary subject', 'Negative color filters', 'Underexposed shadows'],
        answer: 'Empty or blank space surrounding the primary subject',
        explanation: 'Negative space emphasizes the subject through minimalist isolation.'
      },
      {
        question: 'Framing within a frame involves using:',
        options: ['Picture frames bought from a store', 'Natural scene elements like doorways or branches to enclose the subject', 'Digital camera frames', 'Square crop ratios'],
        answer: 'Natural scene elements like doorways or branches to enclose the subject',
        explanation: 'Using arches or windows frames the subject naturally.'
      },
      {
        question: 'To emphasize a dramatic stormy sky in a landscape, where should the horizon be positioned?',
        options: ['Dead center', 'Along the lower third grid line', 'Outside the frame entirely', 'In the upper left corner'],
        answer: 'Along the lower third grid line',
        explanation: 'Placing the horizon on the lower third gives two-thirds of the frame to the sky.'
      }
    ]
  },
  {
    id: 'sss-photography-t1-s7',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'First Term',
    order: 7,
    title: 'Portrait and Studio Photography',
    summary: 'Portrait lighting patterns (Rembrandt, butterfly, loop, split), posing techniques, lens selection, and studio backdrops.',
    readMinutes: 14,
    definitions: [
      { term: 'Portraiture', meaning: 'Photography capturing the personality, identity, and likeness of an individual or group.' },
      { term: 'Rembrandt Lighting', meaning: 'Portrait lighting featuring a distinct triangle of light on the shadowed cheek.' },
      { term: 'Butterfly Lighting', meaning: 'Lighting creating a butterfly-shaped shadow directly under the nose.' },
      { term: 'Softbox', meaning: 'An enclosure around a lamp comprising a reflective side and front diffusing material creating soft light.' },
      { term: 'Reflector', meaning: 'A reflective surface used to bounce light onto a subject’s shadowed side.' }
    ],
    notes: [
      'Portraits require establishing psychological comfort and rapport with the model.',
      'Studio lighting patterns sculpt facial features and convey mood.'
    ],
    sections: [
      {
        heading: 'Classic Studio Portrait Lighting Patterns',
        paragraphs: [
          'Rembrandt lighting is characterized by a triangular patch of light on the shadowed cheek, creating a dramatic, artistic mood. Butterfly lighting places the main light directly above and in front of the face, casting a butterfly shadow under the nose.',
          'Loop lighting places the light slightly to the side and above eye level, casting a small shadow loop beside the nose.'
        ]
      },
      {
        heading: 'Lens Selection and Posing for Portraits',
        paragraphs: [
          'Short telephoto lenses (85mm to 135mm) are ideal for portraits because they offer flattering facial proportions and soft background bokeh without distortion.',
          'Posing requires attention to posture, jawline definition, hand placement, and natural relaxed expressions.'
        ]
      }
    ],
    typesList: [
      { name: 'Rembrandt Lighting', description: 'Dramatic lighting with cheek light triangle.' },
      { name: 'Butterfly Lighting', description: 'Glamour lighting with nose shadow.' },
      { name: 'Split Lighting', description: 'Lighting illuminating exactly one half of the face.' },
      { name: 'Loop Lighting', description: 'Flattering general portrait lighting.' }
    ],
    characteristics: [
      'Focuses sharpest on the model’s nearest eye.',
      'Controlled studio backgrounds and lighting ratios.',
      'Flatters facial bone structure.'
    ],
    advantages: [
      'Complete creative control over mood, lighting, and background.',
      'Professional headshots enhance personal and corporate branding.',
      'High client satisfaction and commercial profitability.'
    ],
    disadvantages: [
      'Requires expensive studio strobes, stands, and modifiers.',
      'Establishing rapport with camera-shy subjects takes interpersonal skill.'
    ],
    table: {
      title: 'Classic Portrait Lighting Patterns',
      headers: ['Lighting Pattern', 'Light Placement', 'Visual Characteristics'],
      rows: [
        ['Rembrandt', '45 degrees to side and above', 'Features distinctive light triangle on shadowed cheek'],
        ['Butterfly', 'Directly in front and above lens', 'Casts small butterfly shadow under nose (glamour style)'],
        ['Split Lighting', '90 degrees directly to side', 'Illuminates exactly half the face, half in shadow (dramatic)'],
        ['Loop Lighting', 'Slightly off-center above eye level', 'Casts small nose shadow looping down toward cheek']
      ]
    },
    diagram: {
      title: 'Rembrandt Lighting Triangle',
      ascii:
        '   [Light Source (45°)]\n' +
        '         \\\n' +
        '           [Model Face] ──► (Triangular patch of light on shadowed cheek)',
      description: 'Positioning for classic Rembrandt portrait lighting.'
    },
    workedExamples: [
      {
        problem: 'If a portrait photographer is shooting with an 85mm prime lens on a full-frame camera, what is the recommended focal length category for flattering portraits without distortion?',
        steps: [
          'Wide lenses (<35mm) distort facial features.',
          'Standard lenses (50mm) are neutral.',
          'Short telephoto lenses (85mm - 135mm) compress facial features flatteringly.'
        ],
        answer: '85mm to 135mm short telephoto.'
      }
    ],
    keyPoints: [
      'Rembrandt lighting features a distinct triangle of light on the shadowed cheek.',
      'Short telephoto lenses (85-135mm) provide the most flattering facial proportions.',
      'Focus must always be sharp on the model’s nearest eye.'
    ],
    topicSummary: 'Mastery of portrait lighting patterns, studio modifiers, posing techniques, and lens selection.',
    practiceQuestions: [
      {
        question: 'Which portrait lighting pattern features a distinct triangle of light on the shadowed cheek?',
        options: ['Butterfly lighting', 'Rembrandt lighting', 'Split lighting', 'Flat lighting'],
        answer: 'Rembrandt lighting',
        explanation: 'Rembrandt lighting is famous for the triangular highlight on the shadowed cheek.'
      },
      {
        question: 'What is the most flattering focal length range for head-and-shoulders portraits?',
        options: ['10mm ultra-wide', '24mm wide', '85mm to 135mm short telephoto', '600mm super telephoto'],
        answer: '85mm to 135mm short telephoto',
        explanation: 'Short telephoto lenses render natural facial proportions without distortion.'
      },
      {
        question: 'Butterfly lighting is characterized by a shadow resembling a butterfly placed directly under the:',
        options: ['Chin', 'Nose', 'Left ear', 'Eyebrow'],
        answer: 'Nose',
        explanation: 'Butterfly lighting places the light above the lens, casting a nose shadow resembling a butterfly.'
      },
      {
        question: 'Where should focus be locked when photographing a human portrait?',
        options: ['On the tip of the nose', 'On the model’s nearest eye', 'On the background wall', 'On the clothing buttons'],
        answer: 'On the model’s nearest eye',
        explanation: 'Viewers naturally look at eyes first; the nearest eye must be tack sharp.'
      },
      {
        question: 'What is the purpose of a photographic reflector in a portrait shoot?',
        options: ['To blind the model', 'To bounce light into shadowed areas of the face', 'To cool down studio temperature', 'To store image files'],
        answer: 'To bounce light into shadowed areas of the face',
        explanation: 'Reflectors bounce ambient or strobe light to fill in harsh shadows.'
      },
      {
        question: 'Split lighting illuminates:',
        options: ['The entire face evenly', 'Exactly one half of the face while the other half is in shadow', 'Only the forehead', 'Only the chin'],
        answer: 'Exactly one half of the face while the other half is in shadow',
        explanation: 'Split lighting places the light 90 degrees to the side, splitting the face in half.'
      }
    ]
  },
  {
    id: 'sss-photography-t1-s8',
    levelId: 'sss',
    subjectId: 'sss-photography',
    term: 'First Term',
    order: 8,
    title: 'Landscape and Nature Photography',
    summary: 'Landscape gear, tripod stabilization, deep depth of field (f/8 - f/16), polarizing filters, and sunrise/sunset capture.',
    readMinutes: 14,
    definitions: [
      { term: 'Landscape Photography', meaning: 'Showing spaces of the world, sometimes vast and unending, but other times microscopic.' },
      { term: 'Polarizing Filter (CPL)', meaning: 'An optical filter attached to a lens that reduces glare, reflection, and deepens blue skies.' },
      { term: 'Hyperfocal Distance', meaning: 'The focus distance that maximizes depth of field from near foreground to infinity.' },
      { term: 'ND Filter (Neutral Density)', meaning: 'A dark glass filter reducing light entering the lens without altering colors, enabling slow shutter speeds.' },
      { term: 'Golden Hour', meaning: 'Early morning or late afternoon hours yielding warm, directional landscape light.' }
    ],
    notes: [
      'Landscape photography requires patience, sturdy tripods, and small apertures for maximum sharpness.',
      'Polarizing filters are essential tools for eliminating water and foliage glare.'
    ],
    sections: [
      {
        heading: 'Techniques for Sharp Landscape Photography',
        paragraphs: [
          'Landscape photographers use sturdy tripods, low ISO (ISO 100) for maximum image clarity, mirror lock-up (or cable release) to prevent camera shake, and small apertures (f/8 to f/16) to ensure foreground-to-infinity sharpness.',
          'Shooting during the golden hour (sunrise and sunset) provides long dramatic shadows and warm glowing colors.'
        ]
      },
      {
        heading: 'Essential Landscape Filters',
        paragraphs: [
          'Circular Polarizers (CPL) cut reflections from water and wet leaves while making skies pop with rich blue hues. Neutral Density (ND) filters allow long exposure times during daylight to blur moving waterfalls and clouds.'
        ]
      }
    ],
    typesList: [
      { name: 'Vast Landscapes', description: 'Mountains, oceans, deserts using wide-angle lenses.' },
      { name: 'Seascapes', description: 'Coasts and waves captured using ND filters for silky water motion.' },
      { name: 'Forest and Woodland', description: 'Intimate forest scenes highlighting trees, moss, and dappled light.' }
    ],
    characteristics: [
      'Exceptional edge-to-edge sharpness across the entire frame.',
      'Vibrant natural colors and dramatic weather elements.',
      'Carefully planned timing around weather, light, and seasons.'
    ],
    advantages: [
      'Inspires deep appreciation for natural geography and environment.',
      'Rewarding outdoor travel and artistic exploration.',
      'High demand for prints, travel magazines, and calendars.'
    ],
    disadvantages: [
      'Requires waking up extremely early for sunrise shoots.',
      'Vulnerable to unpredictable weather conditions.'
    ],
    table: {
      title: 'Essential Landscape Photography Gear',
      headers: ['Gear Item', 'Primary Purpose'],
      rows: [
        ['Sturdy Tripod', 'Eliminates camera shake during slow shutter speeds and small apertures'],
        ['Circular Polarizer (CPL)', 'Removes glare from water/foliage and deepens blue skies'],
        ['Neutral Density (ND) Filter', 'Blocks light to allow silky long exposures of waterfalls in daylight'],
        ['Cable Release / Remote', 'Triggers shutter without touching camera body, preventing vibrations']
      ]
    },
    diagram: {
      title: 'Hyperfocal Distance Focusing Principle',
      ascii:
        '   [Foreground Object] ──► [Focused Distance] ──► [Infinity Background]\n' +
        '     (Maximized sharp depth of field from near to far)',
      description: 'Focusing at hyperfocal distance for edge-to-edge landscape sharpness.'
    },
    workedExamples: [
      {
        problem: 'If a landscape photographer wants to shoot a waterfall with silky motion blur in bright daylight, and shutter speed is currently 1/500s (too fast for motion blur), which filter should be attached to slow the shutter speed down?',
        steps: [
          'Silky water motion requires slow shutter speeds (e.g., 1/2 second).',
          'Bright daylight causes overexposure at slow shutter speeds.',
          'A Neutral Density (ND) filter blocks light, allowing slow shutter speeds in bright daylight.'
        ],
        answer: 'Neutral Density (ND) filter.'
      }
    ],
    keyPoints: [
      'Landscape photography requires sturdy tripods and small apertures (f/8 to f/16).',
      'Circular Polarizer (CPL) filters remove water glare and deepen blue skies.',
      'Sunrise and sunset (golden hour) provide the most dramatic natural lighting.'
    ],
    topicSummary: 'Comprehensive guide to landscape photography gear, filters, depth of field, and golden hour lighting.',
    practiceQuestions: [
      {
        question: 'Which aperture range is most commonly used in landscape photography for maximum sharpness?',
        options: ['f/1.4 to f/2', 'f/2.8 to f/4', 'f/8 to f/16', 'f/32 to f/64'],
        answer: 'f/8 to f/16',
        explanation: 'Apertures between f/8 and f/16 maximize depth of field sharpness from foreground to infinity.'
      },
      {
        question: 'What is the primary function of a Circular Polarizer (CPL) filter?',
        options: ['To make images pitch black', 'To remove glare from water/foliage and deepen blue skies', 'To increase ISO automatically', 'To act as a flash unit'],
        answer: 'To remove glare from water/foliage and deepen blue skies',
        explanation: 'CPL filters cut polarized reflections and enrich color saturation.'
      },
      {
        question: 'Why is a sturdy tripod essential for serious landscape photography?',
        options: ['To hold camera flash', 'To prevent camera shake during slow exposures and small apertures', 'To scare away animals', 'To make the camera look heavy'],
        answer: 'To prevent camera shake during slow exposures and small apertures',
        explanation: 'Tripods lock the camera completely still, preventing blurry photos.'
      },
      {
        question: 'Which filter is used to create silky motion blur in waterfalls during bright daylight?',
        options: ['UV filter', 'Neutral Density (ND) filter', 'Red color filter', 'Polarizing filter'],
        answer: 'Neutral Density (ND) filter',
        explanation: 'ND filters act like sunglasses for the lens, allowing slow shutter speeds in bright light.'
      },
      {
        question: 'What is the "golden hour" in landscape photography?',
        options: ['Midday at 12:00 PM', 'Shortly after sunrise or before sunset', 'Midnight under moonlight', 'Inside a photographic darkroom'],
        answer: 'Shortly after sunrise or before sunset',
        explanation: 'Golden hour provides warm, soft, directional landscape lighting.'
      },
      {
        question: 'What is hyperfocal distance?',
        options: ['The maximum zoom distance of a telephoto lens', 'The focus distance that maximizes depth of field from near foreground to infinity', 'The distance from flash to subject', 'The camera sensor pixel pitch'],
        answer: 'The focus distance that maximizes depth of field from near foreground to infinity',
        explanation: 'Hyperfocal focusing ensures acceptable sharpness from half the focus distance to infinity.'
      }
    ]
  }
];
