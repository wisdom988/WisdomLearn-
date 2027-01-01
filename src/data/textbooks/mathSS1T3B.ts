import type { LessonTopic } from '../../types';

export const MATH_SS1_T3B_TOPICS: LessonTopic[] = [
  {
    id: 'ss1-mathematics-t3-s2',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 21,
    title: 'Frustums & Spheres Calculations',
    summary:
      'Cutting top cones/pyramids using similar-triangle height ratios to compute frustum volume and curved surface area, plus sphere and hemisphere surface area and volume formulas.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Look at a tapered bucket, a plastic lampshade, or a highway bollard—none come to a sharp point; each is a FRUSTUM created by slicing the top tip off a full cone or pyramid parallel to its base. Meanwhile, footballs, ball bearings, and spherical storage tanks introduce curved geometry in all three dimensions simultaneously via spheres and hemispheres.',
    definitions: [
      {
        term: 'Frustum',
        meaning:
          'The lower portion remaining after cutting off the top small cone or pyramid cleanly parallel to the base.'
      },
      {
        term: 'Similar Triangles Ratio',
        meaning:
          'Because the top cut is parallel to the base, the small removed cone/pyramid is similar to the full original cone/pyramid: r_small / R_big = h_small / H_big = l_small / L_big.'
      },
      {
        term: 'Sphere',
        meaning:
          'A perfectly symmetrical 3D curved solid consisting of all points at constant radius r from its centre.'
      },
      {
        term: 'Hemisphere',
        meaning:
          'Half of a solid sphere sliced through a great circle; a closed solid hemisphere adds its flat circular base πr² to its curved dome 2πr².'
      },
      {
        term: 'Composite Solid (Cylinder + Hemisphere/Cone)',
        meaning:
          'An industrial tank, capsule, or bullet built by fusing spheres, cones, or cylinders at matching radii—volumes ADD, while shared hidden circular joins DROP from outer surface area.'
      }
    ],
    formulas: [
      {
        label: 'Frustum of Cone (Exact Subtraction)',
        expression: 'V_frustum = ⅓πR²H − ⅓πr²h_top = (1/3)πh_f(R² + Rr + r²)',
        notes: 'h_f = height of frustum = H − h_top; similar ratios give h_top / (h_top + h_f) = r / R.'
      },
      {
        label: 'Conical Frustum Surface Area',
        expression: 'CSA_frustum = πRL − πrl_top = π(R + r)l_f',
        notes: 'Slant length of frustum wall satisfies l_f² = h_f² + (R − r)²!'
      },
      {
        label: 'Sphere & Hemisphere Formulas',
        expression: 'Sphere: A = 4πr², V = (4/3)πr³   |   Closed Hemisphere: TSA = 3πr², V = (2/3)πr³',
        notes: 'An open hemispherical bowl has outer curved surface area 2πr² only.'
      }
    ],
    sections: [
      {
        heading: 'Solving Cone and Pyramid Frustums Without Memorising Messy Formulas',
        paragraphs: [
          'The safest WAEC method for ANY frustum—whether conical bucket or square-pyramid hopper—is "Big Minus Removed Top." Suppose a conical bucket has bottom radius r = 7 cm, top radius R = 14 cm, and frustum height h_f = 15 cm. Imagine extending the sloping sides downward until they meet at a hidden apex height x below the small base.',
          'By similar triangles, x / (x + 15) = 7 / 14 = 1 / 2 ⇒ 2x = x + 15 ⇒ x = 15 cm, making the full big cone height H = 15 + 15 = 30 cm! Now simply subtract: V = ⅓π(14²)(30) − ⅓π(7²)(15) = 1960π − 245π = 1715π cm³. Zero special-formula slips!'
        ]
      },
      {
        heading: 'Spheres, Closed Hemispheres, and Composite Tanks',
        paragraphs: [
          'A full sphere has total surface area 4πr² (equal to four flat circles of the same radius) and volume (4/3)πr³. Be extraordinarily careful with SOLID vs HOLLOW hemispheres: half of 4πr² gives only the curved dome 2πr². If the hemisphere is solid (like half a solid melon or wooden dome sitting flat), you MUST include the exposed flat circular base πr², making TSA = 3πr².',
          'For capsules or silos made of a cylinder topped by a hemisphere of the same radius r, total Volume = πr²h_cyl + (2/3)πr³, while outer Surface Area = πr² (bottom circle) + 2πrh_cyl (wall) + 2πr² (dome)—omitting the hidden circular seam between cylinder and dome!'
        ]
      }
    ],
    typesList: [
      {
        name: 'Conical Bucket Frustum',
        description: 'Circular top radius R, bottom radius r, vertical height h_f.',
        example: 'V = ⅓πh_f(R² + Rr + r²).'
      },
      {
        name: 'Pyramidal Hopper Frustum',
        description: 'Square top side B and base side b cut parallel.',
        example: 'V = ⅓h_f(B² + Bb + b²).'
      },
      {
        name: 'Sphere & Composite Capsules',
        description: 'Spherical ends glued cleanly to cylinders or recast into pellets.',
        example: 'Melting 1 sphere R=6 cm into r=2 cm spheres yields (6/2)³ = 27 balls.'
      }
    ],
    characteristics: [
      'Cutting parallel to base guarantees similarity between removed apex piece and whole original solid',
      'Slant wall length of conical frustum equals √(h_f² + (R − r)²)',
      'Solid closed hemisphere surface area is 3πr², NOT 2πr²',
      'Recasting a big sphere of radius R into identical spheres of radius r gives exact count N = (R/r)³'
    ],
    advantages: [
      'Big-minus-Small subtraction avoids memorising separate pyramid and cone frustum formulas',
      'Similarity ratio (R/r)³ calculates scaled spheres/balls instantly without π',
      'Clear seam tracking keeps composite grain silos and fuel tanks accurate'
    ],
    disadvantages: [
      'Using frustum height h_f directly inside ⅓π(R − r)²h_f (completely false!)',
      'Writing 2πr² for total surface area of a SOLID closed hemisphere',
      'Forgetting cube scaling when counting melted spherical bullets: (6/2)³ = 27, not 3!'
    ],
    table: {
      title: 'Sphere & Hemisphere Essential Formula Matrix',
      headers: ['Solid Type', 'Curved Surface Area', 'Total Surface Area', 'Volume'],
      rows: [
        ['Full Solid Sphere', '4πr²', '4πr²', '(4/3)πr³'],
        ['Open Hollow Hemisphere', '2πr²', '2πr² (exterior)', '(2/3)πr³ (capacity)'],
        ['Solid Closed Hemisphere', '2πr²', '3πr² (+ flat base)', '(2/3)πr³'],
        ['Conical Frustum', 'π(R + r)l_f', 'π(R + r)l_f + πR² + πr²', '⅓πh_f(R² + Rr + r²)']
      ]
    },
    diagram: {
      title: 'Similar-Triangle Reconstruction of a Conical Frustum',
      ascii: `         /\\  h_top
        /__\\ <--- small radius r
       /    \\
      / h_f  \\  Frustum height h_f
     /________\\ <--- big radius R
   Similarity:  h_top / (h_top + h_f) = r / R`,
      description: 'Restoring the missing top cone creates two nested similar right triangles so h_top follows immediately from r/R.'
    },
    workedExamples: [
      {
        problem: 'A conical frustum lampshade (open at both ends) has top radius 6 cm, bottom radius 12 cm, and vertical height 8 cm. Taking π = 3.142, find (a) its slant edge length l_f, (b) its curved surface area, and (c) its internal volume.',
        steps: [
          'Find slant length of frustum wall: horizontal difference = 12 − 6 = 6 cm; vertical height h_f = 8 cm.',
          'By Pythagoras: l_f = √(8² + 6²) = √100 = 10 cm.',
          'Curved Surface Area = π(R + r)l_f = 3.142 × (12 + 6) × 10 = 3.142 × 180 = 565.56 cm².',
          'Reconstruct big cone for volume: x / (x + 8) = 6 / 12 = 1/2 ⇒ x = 8 cm, so H_big = 16 cm.',
          'Volume = ⅓π(12²)(16) − ⅓π(6²)(8) = 768π − 96π = 672π = 672 × 3.142 ≈ 2,111.42 cm³.'
        ],
        answer: '(a) l_f = 10 cm; (b) CSA ≈ 565.6 cm²; (c) Volume ≈ 2,111.4 cm³.'
      },
      {
        problem: 'A cylindrical medicine bottle of radius 3.5 cm and cylindrical height 10 cm is topped by a solid hemispherical cap of the same radius. Taking π = 22/7, find (a) total volume and (b) total outer surface area.',
        steps: [
          'Cylinder volume = πr²h = (22/7) × 3.5 × 3.5 × 10 = 385 cm³.',
          'Hemisphere volume = (2/3)πr³ = (2/3) × (22/7) × 3.5³ ≈ 89.83 cm³.',
          'Total volume = 385 + 89.83 = 474.83 cm³.',
          'Outer surface area = Bottom circle (πr²) + Cylinder wall (2πrh) + Hemisphere dome (2πr²) = 3πr² + 2πrh.',
          'Compute: 3(22/7)(12.25) + 2(22/7)(3.5)(10) = 115.5 + 220 = 335.5 cm².'
        ],
        answer: '(a) Volume ≈ 474.83 cm³; (b) Outer TSA = 335.5 cm².'
      }
    ],
    keyPoints: [
      'Extend frustums to an imaginary apex and use r / R = h_top / H_big for Big-minus-Small subtraction.',
      'For conical frustum slant edge, use l_f² = h_f² + (R − r)².',
      'Sphere: Area = 4πr², Volume = (4/3)πr³.',
      'Solid closed hemisphere TSA = 3πr² (2πr² dome + πr² flat circle).',
      'Composite shapes add volumes cleanly, but NEVER count hidden glued faces in outer surface area.'
    ],
    topicSummary:
      'Frustums apply parallel similar-triangle scaling to subtract apex cones/pyramids cleanly, while spheres, hemispheres, and composite tanks track curved and flat surface boundaries alongside 4/3 and 2/3 cubic volume laws.',
    practiceQuestions: [
      {
        question: 'Find the surface area and volume of a sphere of radius 7 cm (π = 22/7).',
        answer: 'SA = 616 cm²; V = 1,437⅓ cm³',
        explanation: '4(22/7)(49) = 616 cm²; (4/3)(22/7)(343) = 4312/3 = 1437.33 cm³.'
      },
      {
        question: 'Calculate the total surface area of a SOLID hemisphere of radius 10 cm (π = 3.14).',
        answer: '942 cm²',
        explanation: 'TSA = 3πr² = 3 × 3.14 × 100 = 942 cm².'
      },
      {
        question: 'A solid lead sphere of radius 6 cm is melted and recast into small spheres of radius 1.5 cm. How many small spheres are formed?',
        answer: '64 small spheres',
        explanation: '(R/r)³ = (6 / 1.5)³ = 4³ = 64.'
      },
      {
        question: 'A square pyramid frustum has bottom square 12 cm, top square 6 cm, and height 10 cm. Find its volume.',
        answer: '840 cm³',
        explanation: 'V = ⅓ × 10 × (12² + 12×6 + 6²) = (10/3)(144 + 72 + 36) = (10/3)(252) = 840 cm³.'
      },
      {
        question: 'Find the slant wall length l_f of a frustum of height 12 cm with radii 9 cm and 4 cm.',
        answer: '13 cm',
        explanation: 'l_f = √(12² + (9 − 4)²) = √(144 + 25) = 13 cm.'
      },
      {
        question: 'Why does a capsule (cylinder + two hemisphere ends) have TSA = 2πrh + 4πr² rather than 2πrh + 6πr²?',
        answer: 'Because the two flat circular faces where the hemispheres meet the cylinder are inside the capsule, not on the exterior surface.'
      }
    ]
  },
  {
    id: 'ss1-mathematics-t3-s3',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 22,
    title: 'Grouped Data & Frequency Tables',
    summary:
      'Constructing continuous class intervals with class boundaries, midpoints (class marks), class widths, tally distributions, and computing estimated mean and modal class of grouped data.',
    readMinutes: 16,
    notes: [],
    introduction:
      'When a hospital logs the weights of 120 newborns or WAEC records the scores of 500 candidates, listing every single number ungrouped fills pages without showing any pattern. Grouping raw observations into tidy equal class intervals—together with true class boundaries and midpoints—turns messy lists into clean frequency tables ready for averages, histograms, and cumulative curves.',
    definitions: [
      {
        term: 'Class Interval (Class Limits)',
        meaning:
          'A numeric range such as 20–29, bounded by its Lower Class Limit (20) and Upper Class Limit (29).'
      },
      {
        term: 'Class Boundaries',
        meaning:
          'Continuous gapless dividers formed halfway between upper limit of one class and lower limit of the next (e.g., 19.5 and 29.5 for integer intervals 20–29).'
      },
      {
        term: 'Class Width (Size, c)',
        meaning:
          'The exact span of a class computed strictly as Upper Class Boundary − Lower Class Boundary (e.g., 29.5 − 19.5 = 10, NOT 29 − 20 = 9!).'
      },
      {
        term: 'Class Midpoint (Class Mark, x)',
        meaning:
          'The central representative value of an interval: x = (Lower Limit + Upper Limit) / 2 = (Lower Boundary + Upper Boundary) / 2.'
      },
      {
        term: 'Modal Class',
        meaning:
          'The class interval carrying the highest frequency (assuming equal class widths); the exact mode estimate uses adjacent frequency differences.'
      },
      {
        term: 'Assumed Mean (A)',
        meaning:
          'A convenient central class midpoint chosen to shrink deviation calculations via x̄ = A + (Σfd)/(Σf), where d = x − A.'
      }
    ],
    formulas: [
      {
        label: 'Class Midpoint & Class Width',
        expression: 'Midpoint x = (L + U)/2   |   Width c = UCB − LCB',
        notes: 'For integer classes 10–19, 20–29: LCB = 9.5, UCB = 19.5 ⇒ width c = 10.'
      },
      {
        label: 'Grouped Mean (Direct & Assumed Mean)',
        expression: 'x̄ = Σ(fx) / Σf   |   x̄ = A + [Σ(fd) / Σf]  (where d = x − A)',
        notes: 'Both methods yield the EXACT same decimal mean!'
      },
      {
        label: 'Grouped Mode Estimate',
        expression: 'Mode ≈ LCB + [Δ₁ / (Δ₁ + Δ₂)] × c',
        notes: 'Δ₁ = f_modal − f_prev; Δ₂ = f_modal − f_next; LCB = lower boundary of modal class.'
      }
    ],
    sections: [
      {
        heading: 'Limits vs Boundaries vs Width — The #1 Grouped-Data Mistake',
        paragraphs: [
          'Suppose test scores are grouped into 10–19, 20–29, 30–39. What is the class width? Many careless students subtract 19 − 10 = 9. That is WRONG because integer scores 10, 11, 12, 13, 14, 15, 16, 17, 18, 19 contain TEN distinct marks! Closing the 1-unit gap between 19 and 20 shifts limits by ±0.5 into true continuous boundaries: 9.5–19.5, 19.5–29.5, 29.5–39.5. Subtracting 19.5 − 9.5 gives the true class width c = 10.',
          'Always compute midpoints accurately: (10 + 19)/2 = 14.5, (20 + 29)/2 = 24.5, increasing steadily by width 10. Never change frequencies when shifting to boundaries!'
        ]
      },
      {
        heading: 'Computing Grouped Mean via Midpoints and Assumed Mean',
        paragraphs: [
          'Once data is grouped, individual raw scores vanish, so every score in 20–29 is represented by its midpoint x = 24.5. Multiply each midpoint x by its frequency f to fill the fx column, sum Σ(fx), and divide by total frequency N = Σf.',
          'To avoid massive arithmetic with large midpoints like 145.5, pick a central midpoint as Assumed Mean A (say A = 24.5), write d = x − A (yielding tidy steps −20, −10, 0, +10, +20), multiply f·d, sum Σ(fd), and add back A + Σ(fd)/N.'
        ]
      }
    ],
    typesList: [
      {
        name: 'Inclusive Integer Classes',
        description: 'Gaps of 1 between consecutive limits, e.g., 10–19, 20–29.',
        example: 'Subtract/add 0.5 to obtain continuous boundaries 9.5–19.5, 19.5–29.5.'
      },
      {
        name: 'Continuous Exclusive Classes',
        description: 'Already continuous, e.g., 10 ≤ x < 20, 20 ≤ x < 30.',
        example: 'Boundaries equal limits directly (10 and 20); width = 10.'
      },
      {
        name: 'Tally Sheet Construction',
        description: 'Grouping raw lists cleanly in bundles of five (|||| crossed).',
        example: 'Sum of all frequencies must always equal original sample size N.'
      }
    ],
    characteristics: [
      'True class width ALWAYS subtracts consecutive boundaries (UCB − LCB), never integer limits',
      'Equal-width classes keep midpoints evenly spaced by class width c',
      'Total frequency Σf acts as checksum against missing raw numbers during tallying',
      'Grouped mean is an ESTIMATE because individual observations are represented by midpoints'
    ],
    advantages: [
      'Condenses 500 raw figures into 5–7 crisp rows showing distribution peak and spread',
      'Assumed mean shrinks large multi-digit products into tiny signed integers',
      'Continuous boundaries anchor accurate histograms and ogives without gaps'
    ],
    disadvantages: [
      'Subtracting Upper Limit − Lower Limit (e.g., 29 − 20 = 9) undercounts width by 1',
      'Dividing Σ(fx) by the number of classes (say 5) instead of total frequency Σf!',
      'Using class upper limits instead of class midpoints inside Σ(fx)'
    ],
    table: {
      title: 'Step-by-Step Anatomy of a Grouped Frequency Table',
      headers: ['Class Interval', 'Class Boundaries', 'Midpoint (x)', 'Freq (f)', 'fx'],
      rows: [
        ['10 – 19', '9.5 – 19.5', '14.5', '4', '58.0'],
        ['20 – 29', '19.5 – 29.5', '24.5', '10', '245.0'],
        ['30 – 39', '29.5 – 39.5', '34.5', '6', '207.0'],
        ['Total', 'c = 10', '—', 'Σf = 20', 'Σfx = 510.0']
      ]
    },
    diagram: {
      title: 'Gap-Closing Rule: Limits → Continuous Boundaries',
      ascii: `  Integer Limits:   [ 10 ... 19 ]   (gap = 1)   [ 20 ... 29 ]
                                 \\     /
                                  \\   /  midpoint = 19.5!
  True Boundaries:  [9.5 ===== 19.5][19.5 ===== 29.5]
                    <-- width = 10 --><-- width = 10 -->`,
      description: 'Splitting the 1-unit gap halfway at 19.5 converts discrete integer classes into continuous abutting intervals of width 10.'
    },
    workedExamples: [
      {
        problem: 'The weights (in kg) of 40 parcels are grouped as: 1–5 (f=4), 6–10 (f=10), 11–15 (f=16), 16–20 (f=7), 21–25 (f=3). Using assumed mean A = 13, calculate (a) the estimated mean weight and (b) state the modal class and class boundaries of the third group.',
        steps: [
          'Midpoints x: (1+5)/2 = 3, then 8, 13, 18, 23 (since class width c = 5.5 − 0.5 = 5).',
          'Compute deviations d = x − 13: −10, −5, 0, +5, +10.',
          'Compute fd products: 4(−10) = −40; 10(−5) = −50; 16(0) = 0; 7(+5) = +35; 3(+10) = +30.',
          'Sum Σ(fd) = −40 − 50 + 0 + 35 + 30 = −25. Total Σf = 4 + 10 + 16 + 7 + 3 = 40.',
          'Mean x̄ = A + Σ(fd)/Σf = 13 + (−25)/40 = 13 − 0.625 = 12.375 kg.',
          'Modal class is 11–15 (highest frequency 16); its class boundaries are 10.5–15.5.'
        ],
        answer: '(a) Mean = 12.375 kg (12.4 kg to 1 d.p.); (b) Modal class = 11–15 (boundaries 10.5–15.5).'
      },
      {
        problem: 'For the same parcel distribution above (11–15 modal class, f=16, f_prev=10, f_next=7, width c=5), estimate the mode using the interpolation formula.',
        steps: [
          'LCB = 10.5; Δ₁ = 16 − 10 = 6; Δ₂ = 16 − 7 = 9.',
          'Mode ≈ 10.5 + [6 / (6 + 9)] × 5 = 10.5 + (6/15) × 5 = 10.5 + 2 = 12.5 kg.'
        ],
        answer: 'Estimated mode = 12.5 kg.'
      }
    ],
    keyPoints: [
      'True class width equals Upper Boundary − Lower Boundary (add/subtract half the gap between classes).',
      'Class midpoint x = (Lower Limit + Upper Limit) ÷ 2.',
      'Estimated Mean x̄ = Σ(fx) / Σf = A + Σ(fd) / Σf; NEVER divide by number of rows!',
      'Assumed mean reduces big calculations and always gives the exact same mean as Σ(fx)/Σf.',
      'Modal class has the greatest frequency (when widths are equal).'
    ],
    topicSummary:
      'Grouped frequency tables condense large raw datasets into continuous intervals, using midpoints, true boundaries, and assumed-mean deviations to estimate central averages reliably.',
    practiceQuestions: [
      {
        question: 'State the class boundaries, midpoint, and width of the class 31–40 in a score table 21–30, 31–40, 41–50.',
        answer: 'Boundaries: 30.5–40.5; Midpoint: 35.5; Width: 10',
        explanation: 'Half-gap = 0.5 ⇒ 30.5 to 40.5; midpoint (31+40)/2 = 35.5; width = 40.5 − 30.5 = 10.'
      },
      {
        question: 'A grouped table has midpoints x: 5, 15, 25 and frequencies f: 2, 5, 3. Find the mean.',
        answer: '16',
        explanation: 'Σfx = 2(5) + 5(15) + 3(25) = 10 + 75 + 75 = 160; Σf = 10; Mean = 160/10 = 16.'
      },
      {
        question: 'Why must Σf rather than the number of class intervals be used in the denominator of Σ(fx) / Σf?',
        answer: 'Because Σf equals the total number of individual observations weighted in the sum.'
      },
      {
        question: 'Using assumed mean A = 50, a dataset of 25 items yields Σ(fd) = −75. Calculate the actual mean.',
        answer: '47',
        explanation: 'x̄ = 50 + (−75)/25 = 50 − 3 = 47.'
      },
      {
        question: 'How many classes of width 5 span scores from 1 to 30?',
        answer: '6 classes',
        explanation: '1–5, 6–10, 11–15, 16–20, 21–25, 26–30.'
      },
      {
        question: 'If class intervals have decimals 2.1–3.0, 3.1–4.0, what are the boundaries of 3.1–4.0?',
        answer: '3.05 – 4.05',
        explanation: 'Gap is 0.1, so half-gap is 0.05 on either end.'
      }
    ]
  },
  {
    id: 'ss1-mathematics-t3-s4',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 23,
    title: 'Histograms, Bar & Pie Charts',
    summary:
      'Constructing bar charts and proportional pie chart sector angles (f/N × 360°), plotting gapless histograms against class boundaries, and extracting modal values graphically via intersecting diagonals.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Tables hold exact data, yet visual charts communicate trends in half a second—whether a budget pie chart shows 35% spent on education, a bar chart compares rice harvests across five Nigerian states, or a continuous histogram reveals the peak weight cluster in a factory batch and lets us drop an accurate mode straight onto the horizontal axis.',
    definitions: [
      {
        term: 'Bar Chart',
        meaning:
          'A discrete chart using equal-width rectangular bars separated by equal gaps, where bar height shows frequency for distinct categories.'
      },
      {
        term: 'Pie Chart',
        meaning:
          'A circular diagram divided into sectors whose central angles are proportional to each category’s fraction of the total: θ = (f / N) × 360°.'
      },
      {
        term: 'Histogram',
        meaning:
          'A continuous chart of touching (gapless) rectangles plotted strictly along Class Boundaries, where bar AREA (or height when widths are equal) represents frequency.'
      },
      {
        term: 'Frequency Polygon',
        meaning:
          'A broken-line graph joining the top midpoints of histogram bars and anchored down to zero frequency one class-width beyond both ends.'
      },
      {
        term: 'Graphical Mode (Cross-Diagonal Method)',
        meaning:
          'On an equal-width histogram, drawing two diagonal lines connecting the top corners of the tallest bar to the adjacent outer top corners of its left and right neighbours; dropping perpendicular from their intersection estimates the Mode.'
      }
    ],
    formulas: [
      {
        label: 'Pie Chart Sector Angle & Reverse Value',
        expression: 'θ = (Category Value / Total) × 360°   |   Value = (θ / 360°) × Total',
        notes: 'Check ALWAYS that all sector angles add up to exactly 360°!'
      },
      {
        label: 'Unequal-Width Histogram Height',
        expression: 'Frequency Density = Frequency ÷ Class Width',
        notes: 'When all class widths are identical, Frequency goes directly on the vertical axis.'
      }
    ],
    sections: [
      {
        heading: 'Bar Charts vs Histograms — Never Draw Gaps on a Histogram!',
        paragraphs: [
          'A Bar Chart displays categorical or discrete data (e.g., Yam, Maize, Rice, Beans)—it MUST have uniform gaps between bars, and bar width carries no numerical meaning. A Histogram displays continuous grouped intervals (e.g., 9.5–19.5, 19.5–29.5)—bars MUST touch edge-to-edge on continuous Class Boundaries!',
          'In WAEC, you are often asked to estimate the Mode directly from a histogram: identify the tallest modal rectangle, draw one diagonal from its top-left corner to the top-left corner of the right neighbour, draw a second diagonal from its top-right corner to the top-right corner of the left neighbour (forming an X inside the modal bar), and drop a dashed vertical line straight down from the X-crossing to read the Mode on the horizontal axis.'
        ]
      },
      {
        heading: 'Pie Chart Angle Ratios and Reverse Word Problems',
        paragraphs: [
          'Every pie chart converts category shares into degrees out of 360° (or percentages out of 100%). Check your table sum BEFORE drawing with a protractor: if you get 359° or 361°, find the rounding slip immediately!',
          'Reverse WAEC problems give one slice angle—for example, "If ₦18,000 spent on books covers 72° on a pie chart, find the total monthly income." Since 72° / 360° = 1/5, total income is simply 5 × ₦18,000 = ₦90,000!'
        ]
      }
    ],
    typesList: [
      {
        name: 'Simple & Compound Bar Charts',
        description: 'Gapped categorical bars; compound/multiple bars compare two groups side by side.',
        example: 'Comparing Boys vs Girls pass counts across 5 subjects.'
      },
      {
        name: 'Pie Chart (360° Circle)',
        description: 'Proportional sectors showing parts of a single whole.',
        example: 'School budget split into Tuition, Books, Food, Transport.'
      },
      {
        name: 'Continuous Histogram + Modal X',
        description: 'Abutting bars on class boundaries with diagonal X estimating mode.',
        example: 'Heights of 50 SS1 students grouped in 5 cm intervals.'
      }
    ],
    characteristics: [
      'Bar charts ALWAYS separate bars with gaps; Histograms NEVER have gaps between non-zero classes',
      'Histogram horizontal axes MUST be labelled with Class Boundaries (e.g., 9.5, 19.5, 29.5)',
      'Sum of all sector angles inside a pie chart ALWAYS equals 360°',
      'Percentage share equals (θ / 360°) × 100%'
    ],
    advantages: [
      'Pie charts display percentage shares effortlessly using one proportional rule',
      'Histograms locate the modal cluster visually and estimate exact mode via intersecting diagonals',
      'Frequency polygons allow multiple datasets to be overlaid cleanly on one grid'
    ],
    disadvantages: [
      'Plotting raw discrete limits (10, 19, 20, 29) instead of continuous boundaries leaves illegal gaps in a histogram',
      'Computing pie angles over 100% instead of 360° shrinks the whole chart into one small wedge',
      'Using raw frequency instead of frequency density when one histogram interval is twice as wide'
    ],
    table: {
      title: 'Bar Chart vs Histogram vs Pie Chart Distinctions',
      headers: ['Feature', 'Bar Chart', 'Histogram', 'Pie Chart'],
      rows: [
        ['Data Type', 'Discrete / Categorical', 'Continuous grouped', 'Parts of one whole'],
        ['Gaps Between Shapes', 'Yes (equal gaps)', 'No (touch on boundaries)', 'No (360° full circle)'],
        ['Axis Labelling', 'Category names', 'Class Boundaries vs Freq', 'Angles θ° / % inside slices'],
        ['Mode Extraction', 'Tallest discrete bar', 'Cross-diagonal X intersection', 'Largest sector angle']
      ]
    },
    diagram: {
      title: 'Estimating Mode on a Histogram via Cross-Diagonals',
      ascii: `  Freq
   ^       +-----+
   |       |\\   /|   Modal bar (tallest)
   |  +----+ \\ / +----+
   |  |    |  X  |    |
   |  |    | /:\\ |    |
   +--+----+/ : \\+----+---> Class Boundaries
            Mode`,
      description: 'An X connecting top modal corners to adjacent outer top corners drops a perpendicular straight down to the estimated mode.'
    },
    workedExamples: [
      {
        problem: 'A farmer’s harvest yields 180 bags of Maize, 120 bags of Yam, 90 bags of Cassava, and 60 bags of Beans. Compute each crop’s pie-chart sector angle and check the total.',
        steps: [
          'Total bags N = 180 + 120 + 90 + 60 = 450 bags.',
          'Scale multiplier per bag = 360° / 450 = 0.8° per bag (4/5 degree).',
          'Maize: 180 × 0.8° = 144°; Yam: 120 × 0.8° = 96°.',
          'Cassava: 90 × 0.8° = 72°; Beans: 60 × 0.8° = 48°.',
          'Checksum: 144° + 96° + 72° + 48° = 360° (exact!).'
        ],
        answer: 'Maize = 144°, Yam = 96°, Cassava = 72°, Beans = 48°.'
      },
      {
        problem: 'In a pie chart of a ₦144,000 household budget, Food occupies 135° and Rent occupies 90°. Find (a) the amount spent on Food and (b) the percentage of the budget spent on Rent.',
        steps: [
          'Food fraction = 135° / 360° = 3 / 8.',
          'Amount on Food = (3/8) × ₦144,000 = 3 × ₦18,000 = ₦54,000.',
          'Rent percentage = (90° / 360°) × 100% = (1/4) × 100% = 25%.'
        ],
        answer: '(a) ₦54,000 on Food; (b) 25% on Rent.'
      }
    ],
    keyPoints: [
      'Pie angle θ = (item / total) × 360°; always check angles sum to 360°.',
      'Histogram bars MUST touch along continuous Class Boundaries without gaps.',
      'Bar charts separate discrete categories cleanly with uniform gaps.',
      'Histogram modal estimate drops vertically from the X formed inside the tallest bar.',
      'For unequal class widths, plot Frequency Density = Frequency ÷ Class Width.'
    ],
    topicSummary:
      'Bar charts, pie charts, and continuous histograms translate tabular data into clear visual proportions and density patterns, enabling sector-angle conversions and graphical mode estimation.',
    practiceQuestions: [
      {
        question: 'In a survey of 60 students, 15 walk to school. What sector angle represents walkers on a pie chart?',
        answer: '90°',
        explanation: '(15 / 60) × 360° = ¼ × 360° = 90°.'
      },
      {
        question: 'If a sector angle of 54° represents 27 cars in a traffic count, how many cars were counted in total?',
        answer: '180 cars',
        explanation: '(54 / 360) × N = 27 ⇒ (3/20)N = 27 ⇒ N = 180.'
      },
      {
        question: 'What marks the horizontal boundaries of adjacent bars in a histogram?',
        answer: 'Class Boundaries (not discrete class limits).'
      },
      {
        question: 'In a pie chart, 30% of workers live in Abuja. Find the central angle for Abuja.',
        answer: '108°',
        explanation: '30% of 360° = 0.30 × 360° = 108°.'
      },
      {
        question: 'How do you convert a histogram directly into a frequency polygon?',
        answer: 'Join the top midpoints of each rectangle with straight lines and drop to the axis one class width past both ends.'
      },
      {
        question: 'A class interval of width 20 has frequency 50, while standard intervals have width 10. What height (frequency density × 10) should it take on the histogram?',
        answer: '25 (half of 50, i.e., density 2.5 per unit width)',
        explanation: 'Density = 50 / 20 = 2.5; relative to width-10 bars, height = 2.5 × 10 = 25.'
      }
    ]
  },
  {
    id: 'ss1-mathematics-t3-s5',
    classLevel: 'SS1',
    term: 'Third Term',
    subject: 'mathematics',
    order: 24,
    title: 'Probability Trees & Addition Law',
    summary:
      'Sample spaces, experimental vs theoretical probability, mutually exclusive Addition Law P(A ∪ B) = P(A) + P(B) − P(A ∩ B), independent events, and two-stage probability trees with and without replacement.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Whether predicting the chance of drawing two red marbles out of an urn without putting the first back, flipping three fair coins, or picking an honor student who takes either Maths or Biology, probability quantifies uncertainty strictly on a scale from 0 (impossible) to 1 (certain). Tree diagrams organise multi-stage outcomes cleanly so multiplication along branches and addition across winning paths never double-counts or misses a case.',
    definitions: [
      {
        term: 'Sample Space (S or ε)',
        meaning:
          'The complete set of all possible equally likely outcomes of a random experiment (e.g., S = {1, 2, 3, 4, 5, 6} for a fair die).'
      },
      {
        term: 'Theoretical Probability P(E)',
        meaning:
          'Ratio of favourable outcomes to total equally likely outcomes: P(E) = n(E) / n(S), always satisfying 0 ≤ P(E) ≤ 1.'
      },
      {
        term: 'Complementary Event (E′)',
        meaning:
          'The event that E does NOT occur, satisfying P(E) + P(E′) = 1 ⇒ P(not E) = 1 − P(E).'
      },
      {
        term: 'Mutually Exclusive Events',
        meaning:
          'Two events that CANNOT happen simultaneously (A ∩ B = ∅), so P(A or B) = P(A) + P(B).'
      },
      {
        term: 'Independent Events',
        meaning:
          'Events where the outcome of the first does NOT alter the probability of the second (e.g., coin tosses or drawing WITH replacement): P(A and B) = P(A) × P(B).'
      },
      {
        term: 'Probability Tree Diagram',
        meaning:
          'A branching diagram listing sequential stages left-to-right; probabilities from every single node MUST sum to 1, and branch paths multiply left-to-right.'
      }
    ],
    formulas: [
      {
        label: 'General Addition Law (OR)',
        expression: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
        notes: 'For mutually exclusive events, P(A ∩ B) = 0.'
      },
      {
        label: 'Multiplication Law (AND)',
        expression: 'P(A and B) = P(A) × P(B | A)   (= P(A) × P(B) if independent)',
        notes: 'Always reduce BOTH numerator (if same colour drawn) and denominator by 1 when drawing WITHOUT replacement!'
      },
      {
        label: 'At Least One Shortcut',
        expression: 'P(at least one) = 1 − P(none)',
        notes: 'Saves huge time on multi-draw "at least one" tree questions!'
      }
    ],
    sections: [
      {
        heading: 'Addition Law ("OR") vs Multiplication Law ("AND")',
        paragraphs: [
          'Notice the trigger words: "OR" adds probabilities (remembering to subtract any shared overlap P(A ∩ B) if both can occur together, such as drawing a card that is BOTH Red AND an Ace), whereas "AND" / "both" / "followed by" multiplies probabilities along consecutive stages.',
          'For example, picking a prime OR an even number on one fair 6-sided die: Prime = {2, 3, 5} (3/6), Even = {2, 4, 6} (3/6), Overlap = {2} (1/6). Applying P(A ∪ B) = 3/6 + 3/6 − 1/6 = 5/6 (matching {2, 3, 4, 5, 6}). Forgetting to subtract {2} would falsely claim 6/6 = 1!'
        ]
      },
      {
        heading: 'Probability Trees: With Replacement vs Without Replacement',
        paragraphs: [
          'Suppose a bag holds 5 blue and 3 yellow balls (8 total) and two balls are drawn one after another. WITH replacement: after putting the first ball back, the second stage still has denominator 8 and identical fractions 5/8 and 3/8—the draws are independent.',
          'WITHOUT replacement: once the first ball stays outside, ONLY 7 balls remain for the second stage! Along the "First = Blue (5/8)" branch, only 4 blues remain (4/7) while all 3 yellows remain (3/7). Along the "First = Yellow (3/8)" branch, all 5 blues remain (5/7) and 2 yellows remain (2/7). To find P(one of each colour), add BOTH winning branches: P(B then Y) + P(Y then B) = (5/8 × 3/7) + (3/8 × 5/7) = 15/56 + 15/56 = 30/56 = 15/28!'
        ]
      }
    ],
    typesList: [
      {
        name: 'Single-Trial Sample Space / Grid',
        description: '2D outcomes grid for throwing two dice (6 × 6 = 36 pairs).',
        example: 'Sum = 7 happens in 6 ways out of 36 ⇒ P = 1/6.'
      },
      {
        name: 'With-Replacement Tree',
        description: 'Constant denominators across all branch stages (independent).',
        example: 'Coin tossed 3 times: P(3 Heads) = (1/2)³ = 1/8.'
      },
      {
        name: 'Without-Replacement Tree',
        description: 'Denominator shrinks by 1 at stage 2; conditional numerator shifts if same type picked.',
        example: 'Two different colours = P(XY) + P(YX).'
      }
    ],
    characteristics: [
      'Every probability sits strictly inside [0, 1]—never negative and never above 1',
      'Branches leaving any single node ALWAYS add up to exactly 1',
      'Multiply along a path (left → right); Add separate winning paths (top + bottom)',
      '"At least one" is fastest via complement: 1 − P(none)'
    ],
    advantages: [
      'Tree diagrams make conditional "without replacement" numerators visually effortless',
      '1 − P(none) eliminates listing 7 out of 8 winning combinations on 3-coin problems',
      '2D outcome grids handle two-dice sum and product questions with 100% accuracy'
    ],
    disadvantages: [
      'Computing probabilities > 1 (e.g., 1.25) from forgetting to subtract P(A ∩ B)',
      'Leaving denominators unchanged during "without replacement" second draws',
      'Counting only P(Red then Blue) and forgetting P(Blue then Red) when order is unspecified'
    ],
    table: {
      title: 'Probability Operations Decision Matrix',
      headers: ['Question Phrase', 'Probability Operation', 'Formula'],
      rows: [
        ['Not E / Fails to occur', 'Complement', '1 − P(E)'],
        ['A or B (cannot overlap)', 'Simple Addition', 'P(A) + P(B)'],
        ['A or B (may overlap)', 'General Addition', 'P(A) + P(B) − P(A ∩ B)'],
        ['A and B (both / sequence)', 'Multiplication', 'P(A) × P(B | A)'],
        ['At least one success', 'Reverse Complement', '1 − P(all fail)']
      ]
    },
    diagram: {
      title: 'Two-Draw Tree Without Replacement (5 Blue, 3 Yellow = 8)',
      ascii: `                  +-- 4/7 Blue  => P(BB) = 20/56
        +-- 5/8 Blue
       /          +-- 3/7 Yellow => P(BY) = 15/56 *
  Start
       \\          +-- 5/7 Blue   => P(YB) = 15/56 *
        +-- 3/8 Yellow
                  +-- 2/7 Yellow => P(YY) =  6/56
  Check sum: (20 + 15 + 15 + 6)/56 = 56/56 = 1!`,
      description: 'Every branch pair sums to 1, path products multiply left-to-right, and starred paths add to give P(one of each colour) = 30/56.'
    },
    workedExamples: [
      {
        problem: 'A box contains 4 red pens and 6 black pens. Two pens are drawn at random one after the other WITHOUT replacement. Find the probability that (a) both pens are red, and (b) the two pens are of different colours.',
        steps: [
          'Total pens = 4 + 6 = 10.',
          '(a) First red = 4/10; after removing 1 red, 3 reds and 9 pens remain ⇒ Second red = 3/9.',
          'P(both red) = (4/10) × (3/9) = 12/90 = 2/15.',
          '(b) Different colours occur as (Red then Black) OR (Black then Red):',
          'P(RB) = (4/10) × (6/9) = 24/90; P(BR) = (6/10) × (4/9) = 24/90.',
          'Add both disjoint branches: P(different) = 24/90 + 24/90 = 48/90 = 8/15.'
        ],
        answer: '(a) 2/15; (b) 8/15.'
      },
      {
        problem: 'Two fair 6-sided dice are tossed together. Find the probability that the sum is either 7 or an even number greater than 8.',
        steps: [
          'Total outcomes = 6 × 6 = 36.',
          'Event A (sum = 7): {(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)} → 6 outcomes.',
          'Event B (even sum > 8 ⇒ sum is 10 or 12): sum 10 = {(4,6),(5,5),(6,4)} (3); sum 12 = {(6,6)} (1) → 4 outcomes.',
          'Notice 7 and even numbers are mutually exclusive (zero overlap!).',
          'P(A ∪ B) = 6/36 + 4/36 = 10/36 = 5/18.'
        ],
        answer: '5/18.'
      }
    ],
    keyPoints: [
      'Probability always lies between 0 and 1; P(not E) = 1 − P(E).',
      'Use P(A ∪ B) = P(A) + P(B) − P(A ∩ B) for "or" probabilities.',
      'Along a tree diagram, multiply branch probabilities; across separate branches, add them.',
      'Drawing without replacement reduces the remaining pool size by 1 at each step.',
      'When two different items are chosen without specified order, include BOTH orders (AB + BA).'
    ],
    topicSummary:
      'Probability trees and addition/multiplication laws quantify single and sequential uncertainty cleanly, balancing mutually exclusive unions, non-replacement conditional branches, and complement shortcuts.',
    practiceQuestions: [
      {
        question: 'If the probability that Ayo passes a test is 0.78, what is the probability that he does NOT pass?',
        answer: '0.22',
        explanation: '1 − 0.78 = 0.22.'
      },
      {
        question: 'One card is picked from a standard 52-card deck. Find the probability that it is a King OR a Heart.',
        answer: '4/13 (16/52)',
        explanation: '4 Kings + 13 Hearts − 1 King of Hearts = 16/52 = 4/13.'
      },
      {
        question: 'A fair coin is tossed 3 times. Find the probability of getting at least one Head.',
        answer: '7/8',
        explanation: '1 − P(TTT) = 1 − (1/2)³ = 1 − 1/8 = 7/8.'
      },
      {
        question: 'A bag has 3 green and 5 white marbles. Two are picked WITH replacement. Find P(both green).',
        answer: '9/64',
        explanation: '(3/8) × (3/8) = 9/64.'
      },
      {
        question: 'From the same bag (3 green, 5 white), two are picked WITHOUT replacement. Find P(both green).',
        answer: '3/28',
        explanation: '(3/8) × (2/7) = 6/56 = 3/28.'
      },
      {
        question: 'Why must all probabilities branching from a single node on a tree diagram sum to 1?',
        answer: 'Because the branches cover all mutually exclusive possible outcomes at that step.'
      }
    ]
  }
];
